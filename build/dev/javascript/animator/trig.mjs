//# sourceMappingURL=trig.mjs.map
import { sin } from "./trig_ffi.mjs";

const pi = 3.141592653589793;

/**
 * The sine of an angle given in degrees.
 */
export function sin_degrees(degrees) {
  return sin(((degrees * pi)) / 180.0);
}
