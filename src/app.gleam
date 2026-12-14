//// Animator -- an application for program-generated drawings.

import builtins
import data.{type Library, Library}
import drawing
import editor
import errors
import examples
import gleam/float
import gleam/int
import gleam/list
import gleam/option.{type Option, None, Some}
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/element/keyed
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://syrinebayed.github.io/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = True

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const path_color = "#cfe3ff"

// The code a new drawing starts with.
const new_drawing_code =
  "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// The menu value of "New drawing…". No drawing can be named "", because an
// empty name means the prompt was cancelled.
const new_drawing_value = ""

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // Why the code failed to parse or run, or None if it drew successfully.
    error: Option(String),
    // The number passed to draw.
    shape: Int,
    // The animation's playback rate: 1.0 is normal, negative plays backward.
    speed: Float,
    // Each drawing's name and source, in menu order.
    drawings: List(#(String, String)),
    // The name of the drawing chosen in the menu.
    selected: String,
    // Counts cancelled new-drawing prompts. The menu is keyed on it, so each
    // cancel rebuilds the menu, which then shows `selected` again instead of
    // "New drawing…".
    menu_resets: Int,
  )
}

pub type Msg {
  SetCode(String)

  // The drawing library
  OpenLibrary(Library)
  PromptNewDrawing
  // The name typed into the new-drawing prompt; "" if it was cancelled.
  CreateDrawing(String)

  // Control panel
  SelectDrawing(String)
  SetShape(Int)
  SetSpeed(Float)
  // Play the current drawing again from its start, without re-evaluating it.
  Replay

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

const examples_library = Library(examples.all, "fan")

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  #(
    Model(
      source: "",
      code_open: True,
      error: None,
      shape: 10,
      speed: 1.0,
      drawings: examples_library.drawings,
      selected: examples_library.selected,
      menu_resets: 0,
    ),
    // Reading localStorage is an effect, so init itself stays pure.
    effect.from(fn(dispatch) {
      let library = data.load() |> result.unwrap(examples_library)
      dispatch(OpenLibrary(with_new_examples(library)))
    }),
  )
}

// Append any example that a saved library doesn't have yet, such as one added
// after it was saved. A saved drawing with the same name is kept.
fn with_new_examples(library: Library) -> Library {
  let new =
    list.filter(examples.all, fn(example) {
      list.key_find(library.drawings, example.0) |> result.is_error
    })
  Library(..library, drawings: list.append(library.drawings, new))
}

// Put source in a fresh editor and draw it. Mounting alone doesn't run the code,
// so this also sends SetCode.
fn show_code(source: String) -> Effect(Msg) {
  effect.batch([
    editor.mount(source, SetCode),
    effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
  ])
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, redraw and replay from the start.
    // The edit is also stored in the open drawing and saved, along with
    // which drawing is open.
    SetCode(text) -> {
      let drawings = list.key_set(model.drawings, model.selected, text)
      let #(model, redrawn) =
        redraw(Model(..model, source: text, drawings: drawings))
      let library = Library(model.drawings, model.selected)
      #(
        model,
        effect.batch([
          redrawn,
          effect.from(fn(_) { render.reset_clock() }),
          effect.from(fn(_) { data.save(library) }),
        ]),
      )
    }

    OpenLibrary(library) -> {
      let source =
        list.key_find(library.drawings, library.selected) |> result.unwrap("")
      #(
        Model(..model, drawings: library.drawings, selected: library.selected),
        show_code(source),
      )
    }

    PromptNewDrawing -> #(
      model,
      effect.from(fn(dispatch) {
        dispatch(CreateDrawing(data.prompt_drawing_name()))
      }),
    )

    CreateDrawing(name) ->
      case string.trim(name) {
        "" -> #(
          Model(..model, menu_resets: model.menu_resets + 1),
          effect.none(),
        )
        name -> {
          let drawings = case list.key_find(model.drawings, name) {
            Ok(_) -> model.drawings
            Error(Nil) ->
              list.append(model.drawings, [#(name, new_drawing_code)])
          }
          update(Model(..model, drawings:), SelectDrawing(name))
        }
      }

    SelectDrawing(name) ->
      case list.key_find(model.drawings, name) {
        Ok(source) -> #(Model(..model, selected: name), show_code(source))
        Error(Nil) -> #(model, effect.none())
      }

    // Keeps the clock, so a finished drawing reshapes live while dragging.
    // A new shape value is a new drawing, so show it from the start.
    SetShape(shape) -> {
      let #(model, redrawn) = redraw(Model(..model, shape:))
      #(model, effect.batch([redrawn, replay_effect()]))
    }

    SetSpeed(speed) -> #(
      Model(..model, speed:),
      effect.from(fn(_) { render.set_speed(speed) }),
    )

    // The canvas keeps the paths it was last given, so rewinding its clock
    // replays them: draw never runs again.
    Replay -> #(model, replay_effect())
  }
}

// Rewind the animation to its start, where the canvas is empty.
fn replay_effect() -> Effect(Msg) {
  effect.from(fn(_) { render.reset_clock() })
}

// Run the model's draw function at its shape value and show the result on the
// canvas. A broken program draws nothing, so the canvas is cleared.
fn redraw(model: Model) -> #(Model, Effect(Msg)) {
  case run_source(model.shape, model.source) {
    Ok(paths) -> #(Model(..model, error: None), set_drawing(paths))
    Error(msg) -> #(Model(..model, error: Some(msg)), set_drawing([]))
  }
}

fn set_drawing(paths: List(Path)) -> Effect(Msg) {
  use _dispatch <- effect.from
  render.set_drawing(list.map(paths, render.render_path(_, path_color)))
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    html.div([attr.class("anim-col")], [
      view_anim(model),
      view_controls(model),
    ]),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    html.canvas([attr.id("animation-canvas"), attr.class("canvas")]),
    view_error(model.error),
  ])
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("controls")], [
    view_drawing_select(model),
    view_slider(
      "Shape",
      "shape-slider",
      #("0", "100", "1"),
      int.to_string(model.shape),
      fn(s) { SetShape(int.parse(s) |> result.unwrap(model.shape)) },
    ),
    view_slider(
      "Speed",
      "speed-slider",
      #("-3", "3", "0.1"),
      float.to_string(model.speed),
      fn(s) { SetSpeed(parse_number(s) |> result.unwrap(model.speed)) },
    ),
    view_replay_button(),
  ])
}

fn view_replay_button() -> Element(Msg) {
  html.button(
    [
      attr.class("icon-btn"),
      attr.attribute("data-test-id", "replay-button"),
      attr.attribute("title", "Play this drawing again from the start"),
      event.on_click(Replay),
    ],
    [html.text("↻ Replay")],
  )
}

fn view_drawing_select(model: Model) -> Element(Msg) {
  keyed.element("label", [attr.class("drawing-picker")], [
    #("label", html.span([attr.class("slider-label")], [html.text("Drawing")])),
    #(
      "menu-" <> int.to_string(model.menu_resets),
      html.select(
        [
          attr.attribute("data-test-id", "drawing-select"),
          event.on_change(fn(value) {
            case value == new_drawing_value {
              True -> PromptNewDrawing
              False -> SelectDrawing(value)
            }
          }),
        ],
        list.append(
          list.map(model.drawings, fn(drawing) {
            let #(name, _source) = drawing
            html.option(
              [attr.value(name), attr.selected(name == model.selected)],
              name,
            )
          }),
          [html.option([attr.value(new_drawing_value)], "New drawing…")],
        ),
      ),
    ),
  ])
}

// A labelled range input that shows its current value beside it.
fn view_slider(
  label: String,
  test_id: String,
  range: #(String, String, String),
  value: String,
  on_input: fn(String) -> Msg,
) -> Element(Msg) {
  let #(min, max, step) = range
  html.label([attr.class("slider")], [
    html.span([attr.class("slider-label")], [html.text(label)]),
    html.input([
      attr.type_("range"),
      attr.min(min),
      attr.max(max),
      attr.step(step),
      attr.value(value),
      attr.attribute("data-test-id", test_id),
      event.on_input(on_input),
    ]),
    html.span([attr.class("slider-value")], [html.text(value)]),
  ])
}

// A range input reports whole values without a decimal point ("1", "-3"),
// which float.parse rejects.
fn parse_number(s: String) -> Result(Float, Nil) {
  use <- result.lazy_or(float.parse(s))
  int.parse(s) |> result.map(int.to_float)
}

fn view_error(error: Option(String)) -> Element(Msg) {
  case error {
    None -> element.none()
    Some(msg) -> html.pre([attr.class("output error")], [html.text(msg)])
  }
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
