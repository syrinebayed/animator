//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import gleam/dynamic/decode.{type Decoder}
import gleam/json.{type Json}
import gleam/list
import gleam/result

/// Every drawing's name and source, in menu order, and the name of the one
/// that's open.
pub type Library {
  Library(drawings: List(#(String, String)), selected: String)
}

const storage_key = "animator-library"

/// Save library to localStorage, replacing the one saved before.
pub fn save(library: Library) -> Nil {
  storage_set(storage_key, json.to_string(to_json(library)))
}

/// The library saved in localStorage, or an Error if there isn't a usable one.
pub fn load() -> Result(Library, Nil) {
  use text <- result.try(storage_get(storage_key))
  json.parse(text, library_decoder()) |> result.replace_error(Nil)
}

fn to_json(library: Library) -> Json {
  json.object([
    #("selected", json.string(library.selected)),
    #(
      "drawings",
      json.array(library.drawings, fn(drawing) {
        let #(name, source) = drawing
        json.object([
          #("name", json.string(name)),
          #("source", json.string(source)),
        ])
      }),
    ),
  ])
}

// Rejects a library whose selected drawing isn't in it, so a loaded library
// always has a drawing to open.
fn library_decoder() -> Decoder(Library) {
  use selected <- decode.field("selected", decode.string)
  use drawings <- decode.field("drawings", decode.list(drawing_decoder()))
  case list.key_find(drawings, selected) {
    Ok(_) -> decode.success(Library(drawings:, selected:))
    Error(Nil) -> decode.failure(Library(drawings:, selected:), "Library")
  }
}

fn drawing_decoder() -> Decoder(#(String, String)) {
  use name <- decode.field("name", decode.string)
  use source <- decode.field("source", decode.string)
  decode.success(#(name, source))
}

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String
