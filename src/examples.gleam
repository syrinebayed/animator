//// The drawings that a browser with no saved library starts with: each one's
//// name and source.

pub const all = [
  #(
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {
  fan(30, Point(-200, -200))
}

fn fan(n: Int, start: Point) -> List(Path) {
  case n > 0 {
    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]
    False -> []
  }
}
",
  ),
  #(
    "square_spiral",
    "fn draw(shape_slider: Int) -> List(Path) {
  let turns = 20 + shape_slider / 4
  spiral(Point(0, 0), Point(1, 0), 0, turns)
}

fn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let len = { i / 2 + 1 } * 24
      let q = Point(p.x + d.x * len, p.y + d.y * len)
      [
        Path(Line(p, q), i * 3, i * 3 + 3, 3),
        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)
      ]
    }
  }
}
",
  ),
  #(
    "string_art",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 8 + shape_slider / 10
  list.flatten([
    quadrant(1, 1, n, 0),
    quadrant(-1, 1, n, n + 1),
    quadrant(-1, -1, n, { n + 1 } * 2),
    quadrant(1, -1, n, { n + 1 } * 3),
  ])
}

fn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  strings(0, sx, sy, n, base)
}

fn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let a = Point(sx * 420 * i / n, 0)
      let b = Point(0, sy * 420 * { n - i } / n)
      let t = { base + i } * 2
      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]
    }
  }
}
",
  ),
  #(
    "tree",
    "fn draw(shape_slider: Int) -> List(Path) {
  let depth = 4 + shape_slider / 20
  branch(Point(0, 420), Point(0, -220), 0, depth)
}

fn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {
  case level == depth {
    True -> []
    False -> {
      let q = Point(p.x + d.x, p.y + d.y)
      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)
      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)
      [
        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),
        ..list.append(
          branch(q, left, level + 1, depth),
          branch(q, right, level + 1, depth),
        )
      ]
    }
  }
}
",
  ),
  #(
    "DNA Helix",
    "fn draw(shape_slider: Int) -> List(Path) {
  // About one turn of the helix per 8 base pairs.
  let pairs = 10 + shape_slider / 4
  let turns = pairs / 8
  [
    Path(ColorWave(Point(-400, 0), Point(400, 0), 150, turns, 0, 275), 0, 20, 8),
    Path(ColorWave(Point(-400, 0), Point(400, 0), 150, turns, 180, 190), 0, 20, 8),
    ..rungs(0, pairs, turns)
  ]
}

// Base pair i sits where the strands are at t = (2i + 1) / (2 * pairs), and is
// drawn in two halves that meet on the center line, one per base.
fn rungs(i: Int, pairs: Int, turns: Int) -> List(Path) {
  case i >= pairs {
    True -> []
    False -> {
      let x = -400 + 800 * { 2 * i + 1 } / { 2 * pairs }
      let y = sin_deg(360 * turns * { 2 * i + 1 } / { 2 * pairs }, 150)
      let base = { i * 7 + i / 3 } % 4
      let start = 20 + 2 * i
      let mid = Point(x, 0)
      [
        Path(ColorLine(Point(x, y), mid, hue(base)), start, start + 2, 6),
        Path(ColorLine(mid, Point(x, 0 - y), hue(partner(base))), start, start + 2, 6),
        ..rungs(i + 1, pairs, turns)
      ]
    }
  }
}

// Bases 0 to 3 are A, T, G and C. A pairs with T, and G with C.
fn partner(base: Int) -> Int {
  case base {
    0 -> 1
    1 -> 0
    2 -> 3
    _ -> 2
  }
}

// A is red, T yellow, G green and C blue.
fn hue(base: Int) -> Int {
  case base {
    0 -> 0
    1 -> 50
    2 -> 130
    _ -> 215
  }
}
",
  ),
]
