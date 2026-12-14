//// Convert each shape into a list of points called a RenderPath.

import gleam/float
import gleam/int
import gleam/result
import shape.{type Path, type Point, ColorLine, ColorWave, Line, Point, Wave}
import trig

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a second)
/// between which the reveal runs — so the renderer's clock needs no shape
/// knowledge.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start, where the canvas is empty.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

/// A path as a polyline. A colored shape uses its own hue instead of color.
pub fn render_path(path: Path, color: String) -> RenderPath {
  let #(points, color) = case path.shape {
    Line(a, b) -> #([a, b], color)
    Wave(a, b, amplitude, turns, phase) -> #(
      wave_points(a, b, amplitude, turns, phase),
      color,
    )
    ColorLine(a, b, hue) -> #([a, b], hue_color(hue))
    ColorWave(a, b, amplitude, turns, phase, hue) -> #(
      wave_points(a, b, amplitude, turns, phase),
      hue_color(hue),
    )
  }
  RenderPath(points, path.thickness, color, path.start, path.end)
}

// Enough points per turn for a smooth curve, capped so that a huge number of
// turns can't stall the page.
const points_per_turn = 32.0

const min_segments = 16

const max_segments = 2000

// Points along the sine curve described at shape.Wave.
fn wave_points(
  a: Point,
  b: Point,
  amplitude: Float,
  turns: Float,
  phase: Float,
) -> List(Point) {
  let dx = b.x -. a.x
  let dy = b.y -. a.y
  // The unit normal to the left of a -> b (0 for a zero-length wave, since
  // Gleam's float division by zero is 0).
  let length = float.square_root(dx *. dx +. dy *. dy) |> result.unwrap(0.0)
  let nx = 0.0 -. dy /. length
  let ny = dx /. length
  let segments =
    float.round(float.absolute_value(turns) *. points_per_turn)
    |> int.clamp(min_segments, max_segments)
  // Counting down while prepending leaves the points in order, from t = 0 to 1.
  int.range(from: segments, to: -1, with: [], run: fn(points, i) {
    let t = int.to_float(i) /. int.to_float(segments)
    let offset = amplitude *. trig.sin_degrees(phase +. 360.0 *. turns *. t)
    [
      Point(a.x +. dx *. t +. nx *. offset, a.y +. dy *. t +. ny *. offset),
      ..points
    ]
  })
}

// A hue in degrees as a CSS color; any Int wraps around the color wheel.
fn hue_color(hue: Int) -> String {
  let hue = int.modulo(hue, 360) |> result.unwrap(0)
  "hsl(" <> int.to_string(hue) <> ", 85%, 62%)"
}
