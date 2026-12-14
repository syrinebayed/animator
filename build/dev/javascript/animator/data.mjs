//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  storageSet as storage_set,
  storageGet as storage_get,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(drawings, selected) {
    super();
    this.drawings = drawings;
    this.selected = selected;
  }
}
export const Library$Library = (drawings, selected) =>
  new Library(drawings, selected);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$selected = (value) => value.selected;
export const Library$Library$1 = (value) => value.selected;

const storage_key = "animator-library";

function to_json(library) {
  return $json.object(
    listPrepend(
      ["selected", $json.string(library.selected)],
      listPrepend(
        [
          "drawings",
          $json.array(
            library.drawings,
            (drawing) => {
              let name = drawing[0];
              let source = drawing[1];
              return $json.object(
                listPrepend(
                  ["name", $json.string(name)],
                  listPrepend(
                    ["source", $json.string(source)],
                    $List$Empty$const,
                  ),
                ),
              );
            },
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
}

/**
 * Save library to localStorage, replacing the one saved before.
 */
export function save(library) {
  return storage_set(storage_key, $json.to_string(to_json(library)));
}

function drawing_decoder() {
  return $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
}

function library_decoder() {
  return $decode.field(
    "selected",
    $decode.string,
    (selected) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing_decoder()),
        (drawings) => {
          let $ = $list.key_find(drawings, selected);
          if ($ instanceof Ok) {
            return $decode.success(new Library(drawings, selected));
          } else {
            return $decode.failure(new Library(drawings, selected), "Library");
          }
        },
      );
    },
  );
}

/**
 * The library saved in localStorage, or an Error if there isn't a usable one.
 */
export function load() {
  return $result.try$(
    storage_get(storage_key),
    (text) => {
      let _pipe = $json.parse(text, library_decoder());
      return $result.replace_error(_pipe, undefined);
    },
  );
}
