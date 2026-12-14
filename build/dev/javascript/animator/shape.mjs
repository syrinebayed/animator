//# sourceMappingURL=shape.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class Wave extends $CustomType {
  constructor(start, end, amplitude, turns, phase) {
    super();
    this.start = start;
    this.end = end;
    this.amplitude = amplitude;
    this.turns = turns;
    this.phase = phase;
  }
}
export const Shape$Wave = (start, end, amplitude, turns, phase) =>
  new Wave(start, end, amplitude, turns, phase);
export const Shape$isWave = (value) => value instanceof Wave;
export const Shape$Wave$start = (value) => value.start;
export const Shape$Wave$0 = (value) => value.start;
export const Shape$Wave$end = (value) => value.end;
export const Shape$Wave$1 = (value) => value.end;
export const Shape$Wave$amplitude = (value) => value.amplitude;
export const Shape$Wave$2 = (value) => value.amplitude;
export const Shape$Wave$turns = (value) => value.turns;
export const Shape$Wave$3 = (value) => value.turns;
export const Shape$Wave$phase = (value) => value.phase;
export const Shape$Wave$4 = (value) => value.phase;

export class ColorLine extends $CustomType {
  constructor(start, end, hue) {
    super();
    this.start = start;
    this.end = end;
    this.hue = hue;
  }
}
export const Shape$ColorLine = (start, end, hue) =>
  new ColorLine(start, end, hue);
export const Shape$isColorLine = (value) => value instanceof ColorLine;
export const Shape$ColorLine$start = (value) => value.start;
export const Shape$ColorLine$0 = (value) => value.start;
export const Shape$ColorLine$end = (value) => value.end;
export const Shape$ColorLine$1 = (value) => value.end;
export const Shape$ColorLine$hue = (value) => value.hue;
export const Shape$ColorLine$2 = (value) => value.hue;

export class ColorWave extends $CustomType {
  constructor(start, end, amplitude, turns, phase, hue) {
    super();
    this.start = start;
    this.end = end;
    this.amplitude = amplitude;
    this.turns = turns;
    this.phase = phase;
    this.hue = hue;
  }
}
export const Shape$ColorWave = (start, end, amplitude, turns, phase, hue) =>
  new ColorWave(start, end, amplitude, turns, phase, hue);
export const Shape$isColorWave = (value) => value instanceof ColorWave;
export const Shape$ColorWave$start = (value) => value.start;
export const Shape$ColorWave$0 = (value) => value.start;
export const Shape$ColorWave$end = (value) => value.end;
export const Shape$ColorWave$1 = (value) => value.end;
export const Shape$ColorWave$amplitude = (value) => value.amplitude;
export const Shape$ColorWave$2 = (value) => value.amplitude;
export const Shape$ColorWave$turns = (value) => value.turns;
export const Shape$ColorWave$3 = (value) => value.turns;
export const Shape$ColorWave$phase = (value) => value.phase;
export const Shape$ColorWave$4 = (value) => value.phase;
export const Shape$ColorWave$hue = (value) => value.hue;
export const Shape$ColorWave$5 = (value) => value.hue;

export const Shape$end = (value) => value.end;
export const Shape$start = (value) => value.start;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;
