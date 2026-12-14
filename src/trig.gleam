//// Trigonometry, which gleam/float doesn't provide.

/// The sine of an angle given in degrees.
pub fn sin_degrees(degrees: Float) -> Float {
  sin(degrees *. pi /. 180.0)
}

const pi = 3.141592653589793

@external(javascript, "./trig_ffi.mjs", "sin")
fn sin(radians: Float) -> Float
