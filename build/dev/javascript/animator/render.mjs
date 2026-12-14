//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { ColorLine, ColorWave, Line, Point, Wave } from "./shape.mjs";
import * as $trig from "./trig.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

const max_segments = 2000;

const min_segments = 16;

const points_per_turn = 32.0;

function hue_color(hue) {
  let _block;
  let _pipe = $int.modulo(hue, 360);
  _block = $result.unwrap(_pipe, 0);
  let hue$1 = _block;
  return ("hsl(" + $int.to_string(hue$1)) + ", 85%, 62%)";
}

function wave_points(a, b, amplitude, turns, phase) {
  let dx = b.x - a.x;
  let dy = b.y - a.y;
  let _block;
  let _pipe = $float.square_root((dx * dx) + (dy * dy));
  _block = $result.unwrap(_pipe, 0.0);
  let length = _block;
  let nx = 0.0 - (divideFloat(dy, length));
  let ny = divideFloat(dx, length);
  let _block$1;
  let _pipe$1 = $float.round($float.absolute_value(turns) * points_per_turn);
  _block$1 = $int.clamp(_pipe$1, min_segments, max_segments);
  let segments = _block$1;
  return $int.range(
    segments,
    -1,
    $List$Empty$const,
    (points, i) => {
      let t = divideFloat($int.to_float(i), $int.to_float(segments));
      let offset = amplitude * $trig.sin_degrees(phase + ((360.0 * turns) * t));
      return listPrepend(
        new Point(
          (a.x + (dx * t)) + (nx * offset),
          (a.y + (dy * t)) + (ny * offset),
        ),
        points,
      );
    },
  );
}

/**
 * A path as a polyline. A colored shape uses its own hue instead of color.
 */
export function render_path(path, color) {
  let _block;
  let $1 = path.shape;
  if ($1 instanceof Line) {
    let a = $1.start;
    let b = $1.end;
    _block = [listPrepend(a, listPrepend(b, $List$Empty$const)), color];
  } else if ($1 instanceof Wave) {
    let a = $1.start;
    let b = $1.end;
    let amplitude = $1.amplitude;
    let turns = $1.turns;
    let phase = $1.phase;
    _block = [wave_points(a, b, amplitude, turns, phase), color];
  } else if ($1 instanceof ColorLine) {
    let a = $1.start;
    let b = $1.end;
    let hue = $1.hue;
    _block = [listPrepend(a, listPrepend(b, $List$Empty$const)), hue_color(hue)];
  } else {
    let a = $1.start;
    let b = $1.end;
    let amplitude = $1.amplitude;
    let turns = $1.turns;
    let phase = $1.phase;
    let hue = $1.hue;
    _block = [wave_points(a, b, amplitude, turns, phase), hue_color(hue)];
  }
  let $ = _block;
  let points = $[0];
  let color$1 = $[1];
  return new RenderPath(points, path.thickness, color$1, path.start, path.end);
}
