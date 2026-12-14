//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import { Library } from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, error, shape, speed, drawings, selected, menu_resets) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.shape = shape;
    this.speed = speed;
    this.drawings = drawings;
    this.selected = selected;
    this.menu_resets = menu_resets;
  }
}
export const Model$Model = (source, code_open, error, shape, speed, drawings, selected, menu_resets) =>
  new Model(source,
  code_open,
  error,
  shape,
  speed,
  drawings,
  selected,
  menu_resets);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$2 = (value) => value.error;
export const Model$Model$shape = (value) => value.shape;
export const Model$Model$3 = (value) => value.shape;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$5 = (value) => value.drawings;
export const Model$Model$selected = (value) => value.selected;
export const Model$Model$6 = (value) => value.selected;
export const Model$Model$menu_resets = (value) => value.menu_resets;
export const Model$Model$7 = (value) => value.menu_resets;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class OpenLibrary extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$OpenLibrary = ($0) => new OpenLibrary($0);
export const Msg$isOpenLibrary = (value) => value instanceof OpenLibrary;
export const Msg$OpenLibrary$0 = (value) => value[0];

export class PromptNewDrawing extends $CustomType {}
export const Msg$PromptNewDrawing$const = new PromptNewDrawing();
export const Msg$PromptNewDrawing = () => Msg$PromptNewDrawing$const;
export const Msg$isPromptNewDrawing = (value) =>
  value instanceof PromptNewDrawing;

export class CreateDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CreateDrawing = ($0) => new CreateDrawing($0);
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;
export const Msg$CreateDrawing$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class Replay extends $CustomType {}
export const Msg$Replay$const = new Replay();
export const Msg$Replay = () => Msg$Replay$const;
export const Msg$isReplay = (value) => value instanceof Replay;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const examples_library = /* @__PURE__ */ new Library($examples.all, "fan");

const path_color = "#cfe3ff";

const new_drawing_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const new_drawing_value = "";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://syrinebayed.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = true;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function with_new_examples(library) {
  let new$ = $list.filter(
    $examples.all,
    (example) => {
      let _pipe = $list.key_find(library.drawings, example[0]);
      return $result.is_error(_pipe);
    },
  );
  return new Library($list.append(library.drawings, new$), library.selected);
}

export function init(_) {
  return [
    new Model(
      "",
      true,
      Option$None$const,
      10,
      1.0,
      examples_library.drawings,
      examples_library.selected,
      0,
    ),
    $effect.from(
      (dispatch) => {
        let _block;
        let _pipe = $data.load();
        _block = $result.unwrap(_pipe, examples_library);
        let library = _block;
        return dispatch(new OpenLibrary(with_new_examples(library)));
      },
    ),
  ];
}

function show_code(source) {
  return $effect.batch(
    listPrepend(
      $editor.mount(source, (var0) => { return new SetCode(var0); }),
      listPrepend(
        $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
        $List$Empty$const,
      ),
    ),
  );
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function replay_effect() {
  return $effect.from((_) => { return $render.reset_clock(); });
}

function set_drawing(paths) {
  return $effect.from(
    (_) => {
      return $render.set_drawing(
        $list.map(
          paths,
          (_capture) => { return $render.render_path(_capture, path_color); },
        ),
      );
    },
  );
}

function redraw(model) {
  let $ = run_source(model.shape, model.source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        model.source,
        model.code_open,
        Option$None$const,
        model.shape,
        model.speed,
        model.drawings,
        model.selected,
        model.menu_resets,
      ),
      set_drawing(paths),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model.source,
        model.code_open,
        new Some(msg),
        model.shape,
        model.speed,
        model.drawings,
        model.selected,
        model.menu_resets,
      ),
      set_drawing($List$Empty$const),
    ];
  }
}

export function update(loop$model, loop$msg) {
  while (true) {
    let model = loop$model;
    let msg = loop$msg;
    if (msg instanceof SetCode) {
      let text = msg[0];
      let drawings = $list.key_set(model.drawings, model.selected, text);
      let $ = redraw(
        new Model(
          text,
          model.code_open,
          model.error,
          model.shape,
          model.speed,
          drawings,
          model.selected,
          model.menu_resets,
        ),
      );
      let model$1 = $[0];
      let redrawn = $[1];
      let library = new Library(model$1.drawings, model$1.selected);
      return [
        model$1,
        $effect.batch(
          listPrepend(
            redrawn,
            listPrepend(
              $effect.from((_) => { return $render.reset_clock(); }),
              listPrepend(
                $effect.from((_) => { return $data.save(library); }),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ];
    } else if (msg instanceof OpenLibrary) {
      let library = msg[0];
      let _block;
      let _pipe = $list.key_find(library.drawings, library.selected);
      _block = $result.unwrap(_pipe, "");
      let source = _block;
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape,
          model.speed,
          library.drawings,
          library.selected,
          model.menu_resets,
        ),
        show_code(source),
      ];
    } else if (msg instanceof PromptNewDrawing) {
      return [
        model,
        $effect.from(
          (dispatch) => {
            return dispatch(new CreateDrawing($data.prompt_drawing_name()));
          },
        ),
      ];
    } else if (msg instanceof CreateDrawing) {
      let name = msg[0];
      let $ = $string.trim(name);
      if ($ === "") {
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape,
            model.speed,
            model.drawings,
            model.selected,
            model.menu_resets + 1,
          ),
          $effect.none(),
        ];
      } else {
        let name$1 = $;
        let _block;
        let $1 = $list.key_find(model.drawings, name$1);
        if ($1 instanceof Ok) {
          _block = model.drawings;
        } else {
          _block = $list.append(
            model.drawings,
            listPrepend([name$1, new_drawing_code], $List$Empty$const),
          );
        }
        let drawings = _block;
        loop$model = new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape,
          model.speed,
          drawings,
          model.selected,
          model.menu_resets,
        );
        loop$msg = new SelectDrawing(name$1);
      }
    } else if (msg instanceof SelectDrawing) {
      let name = msg[0];
      let $ = $list.key_find(model.drawings, name);
      if ($ instanceof Ok) {
        let source = $[0];
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape,
            model.speed,
            model.drawings,
            name,
            model.menu_resets,
          ),
          show_code(source),
        ];
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof SetShape) {
      let shape = msg[0];
      let $ = redraw(
        new Model(
          model.source,
          model.code_open,
          model.error,
          shape,
          model.speed,
          model.drawings,
          model.selected,
          model.menu_resets,
        ),
      );
      let model$1 = $[0];
      let redrawn = $[1];
      return [
        model$1,
        $effect.batch(
          listPrepend(redrawn, listPrepend(replay_effect(), $List$Empty$const)),
        ),
      ];
    } else if (msg instanceof SetSpeed) {
      let speed = msg[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape,
          speed,
          model.drawings,
          model.selected,
          model.menu_resets,
        ),
        $effect.from((_) => { return $render.set_speed(speed); }),
      ];
    } else if (msg instanceof Replay) {
      return [model, replay_effect()];
    } else {
      return [
        new Model(
          model.source,
          !model.code_open,
          model.error,
          model.shape,
          model.speed,
          model.drawings,
          model.selected,
          model.menu_resets,
        ),
        $effect.none(),
      ];
    }
  }
}

function view_replay_button() {
  return $html.button(
    listPrepend(
      $attr.class$("icon-btn"),
      listPrepend(
        $attr.attribute("data-test-id", "replay-button"),
        listPrepend(
          $attr.attribute("title", "Play this drawing again from the start"),
          listPrepend($event.on_click(Msg$Replay$const), $List$Empty$const),
        ),
      ),
    ),
    listPrepend($html.text("↻ Replay"), $List$Empty$const),
  );
}

function parse_number(s) {
  return $result.lazy_or(
    $float.parse(s),
    () => {
      let _pipe = $int.parse(s);
      return $result.map(_pipe, $int.to_float);
    },
  );
}

function view_slider(label, test_id, range, value, on_input) {
  let min = range[0];
  let max = range[1];
  let step = range[2];
  return $html.label(
    listPrepend($attr.class$("slider"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("slider-label"), $List$Empty$const),
        listPrepend($html.text(label), $List$Empty$const),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("range"),
            listPrepend(
              $attr.min(min),
              listPrepend(
                $attr.max(max),
                listPrepend(
                  $attr.step(step),
                  listPrepend(
                    $attr.value(value),
                    listPrepend(
                      $attr.attribute("data-test-id", test_id),
                      listPrepend($event.on_input(on_input), $List$Empty$const),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("slider-value"), $List$Empty$const),
            listPrepend($html.text(value), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_drawing_select(model) {
  return $keyed.element(
    "label",
    listPrepend($attr.class$("drawing-picker"), $List$Empty$const),
    listPrepend(
      [
        "label",
        $html.span(
          listPrepend($attr.class$("slider-label"), $List$Empty$const),
          listPrepend($html.text("Drawing"), $List$Empty$const),
        ),
      ],
      listPrepend(
        [
          "menu-" + $int.to_string(model.menu_resets),
          $html.select(
            listPrepend(
              $attr.attribute("data-test-id", "drawing-select"),
              listPrepend(
                $event.on_change(
                  (value) => {
                    let $ = value === new_drawing_value;
                    if ($) {
                      return Msg$PromptNewDrawing$const;
                    } else {
                      return new SelectDrawing(value);
                    }
                  },
                ),
                $List$Empty$const,
              ),
            ),
            $list.append(
              $list.map(
                model.drawings,
                (drawing) => {
                  let name = drawing[0];
                  return $html.option(
                    listPrepend(
                      $attr.value(name),
                      listPrepend(
                        $attr.selected(name === model.selected),
                        $List$Empty$const,
                      ),
                    ),
                    name,
                  );
                },
              ),
              listPrepend(
                $html.option(
                  listPrepend($attr.value(new_drawing_value), $List$Empty$const),
                  "New drawing…",
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      view_drawing_select(model),
      listPrepend(
        view_slider(
          "Shape",
          "shape-slider",
          ["0", "100", "1"],
          $int.to_string(model.shape),
          (s) => {
            return new SetShape(
              (() => {
                let _pipe = $int.parse(s);
                return $result.unwrap(_pipe, model.shape);
              })(),
            );
          },
        ),
        listPrepend(
          view_slider(
            "Speed",
            "speed-slider",
            ["-3", "3", "0.1"],
            $float.to_string(model.speed),
            (s) => {
              return new SetSpeed(
                (() => {
                  let _pipe = parse_number(s);
                  return $result.unwrap(_pipe, model.speed);
                })(),
              );
            },
          ),
          listPrepend(view_replay_button(), $List$Empty$const),
        ),
      ),
    ),
  );
}

function view_error(error) {
  if (error instanceof Some) {
    let msg = error[0];
    return $html.pre(
      listPrepend($attr.class$("output error"), $List$Empty$const),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  } else {
    return $element.none();
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.canvas(
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend($attr.class$("canvas"), $List$Empty$const),
          ),
        ),
        listPrepend(view_error(model.error), $List$Empty$const),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("anim-col"), $List$Empty$const),
          listPrepend(
            view_anim(model),
            listPrepend(view_controls(model), $List$Empty$const),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      402,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 13037,
        end: 13086,
        pattern_start: 13048,
        pattern_end: 13053
      }
    )
  }
  return undefined;
}
