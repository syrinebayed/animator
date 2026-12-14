//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
  ],
  listPrepend(
    [
      "square_spiral",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "string_art",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "tree",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "DNA Helix",
            "fn draw(shape_slider: Int) -> List(Path) {\n  // About one turn of the helix per 8 base pairs.\n  let pairs = 10 + shape_slider / 4\n  let turns = pairs / 8\n  [\n    Path(ColorWave(Point(-400, 0), Point(400, 0), 150, turns, 0, 275), 0, 20, 8),\n    Path(ColorWave(Point(-400, 0), Point(400, 0), 150, turns, 180, 190), 0, 20, 8),\n    ..rungs(0, pairs, turns)\n  ]\n}\n\n// Base pair i sits where the strands are at t = (2i + 1) / (2 * pairs), and is\n// drawn in two halves that meet on the center line, one per base.\nfn rungs(i: Int, pairs: Int, turns: Int) -> List(Path) {\n  case i >= pairs {\n    True -> []\n    False -> {\n      let x = -400 + 800 * { 2 * i + 1 } / { 2 * pairs }\n      let y = sin_deg(360 * turns * { 2 * i + 1 } / { 2 * pairs }, 150)\n      let base = { i * 7 + i / 3 } % 4\n      let start = 20 + 2 * i\n      let mid = Point(x, 0)\n      [\n        Path(ColorLine(Point(x, y), mid, hue(base)), start, start + 2, 6),\n        Path(ColorLine(mid, Point(x, 0 - y), hue(partner(base))), start, start + 2, 6),\n        ..rungs(i + 1, pairs, turns)\n      ]\n    }\n  }\n}\n\n// Bases 0 to 3 are A, T, G and C. A pairs with T, and G with C.\nfn partner(base: Int) -> Int {\n  case base {\n    0 -> 1\n    1 -> 0\n    2 -> 3\n    _ -> 2\n  }\n}\n\n// A is red, T yellow, G green and C blue.\nfn hue(base: Int) -> Int {\n  case base {\n    0 -> 0\n    1 -> 50\n    2 -> 130\n    _ -> 215\n  }\n}\n",
          ],
          $List$Empty$const,
        ),
      ),
    ),
  ),
);
