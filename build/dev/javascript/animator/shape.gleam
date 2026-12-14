//// The drawing Path types produced by the evaluator and rendered by the
//// animator.
////
//// The canvas maps a 1000-wide box centred on the origin onto its full size, and
//// x, y, and thickness are all in those units.

/// A point in world coordinates.
pub type Point {
  Point(x: Float, y: Float)
}

/// A wave runs from start toward end and bends sideways by
/// amplitude * sin(phase + 360 * turns * t) (in degrees) as t goes from 0 to 1,
/// toward the left of its direction of travel: downward for a wave that runs
/// left to right. A colored shape is drawn in its hue (0 to 359, around the
/// color wheel) instead of the default color.
pub type Shape {
  Line(start: Point, end: Point)
  Wave(start: Point, end: Point, amplitude: Float, turns: Float, phase: Float)
  ColorLine(start: Point, end: Point, hue: Int)
  ColorWave(
    start: Point,
    end: Point,
    amplitude: Float,
    turns: Float,
    phase: Float,
    hue: Int,
  )
}

pub type Path {
  // start and end are the times (in tenths of a second) between which the path is
  // drawn: the reveal runs linearly from nothing at start to the complete shape at
  // end. A path with end <= start appears complete the moment it starts.
  Path(shape: Shape, start: Float, end: Float, thickness: Float)
}
