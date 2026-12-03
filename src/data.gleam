//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import gleam/list
import gleam/string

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

// ── Saved drawings ────────────────────────────────────────────────────────────

pub type Drawing {
  Drawing(name: String, source: String)
}

pub const library_key = "animator-library"
pub const selected_key = "animator-selected"

const drawing_split = "\n---DRAWING---\n"
const name_split = "\n---SOURCE---\n"

pub fn drawing_to_string(drawing: Drawing) -> String {
  drawing.name <> name_split <> drawing.source
}

pub fn drawing_from_string(text: String) -> Drawing {
  case string.split(text, name_split) {
    [name, source] -> Drawing(name, source)
    [name, ..rest] -> Drawing(name, string.join(rest, name_split))
    _ -> Drawing("untitled", text)
  }
}

pub fn library_to_string(drawings: List(Drawing)) -> String {
  drawings
  |> list.map(drawing_to_string)
  |> string.join(drawing_split)
}

pub fn library_from_string(text: String) -> List(Drawing) {
  case text == "" {
    True -> []
    False ->
      text
      |> string.split(drawing_split)
      |> list.map(drawing_from_string)
  }
}

pub fn load_library(defaults: List(Drawing)) -> List(Drawing) {
  case storage_get(library_key) {
    Ok(text) -> library_from_string(text)
    Error(Nil) -> defaults
  }
}

pub fn save_library(drawings: List(Drawing)) -> Nil {
  storage_set(library_key, library_to_string(drawings))
}

pub fn load_selected(default_name: String) -> String {
  case storage_get(selected_key) {
    Ok(name) -> name
    Error(Nil) -> default_name
  }
}

pub fn save_selected(name: String) -> Nil {
  storage_set(selected_key, name)
}

pub fn find_source(drawings: List(Drawing), name: String) -> Result(String, Nil) {
  case drawings {
    [] -> Error(Nil)
    [Drawing(n, source), ..rest] ->
      case n == name {
        True -> Ok(source)
        False -> find_source(rest, name)
      }
  }
}

pub fn replace_drawing(
  drawings: List(Drawing),
  name: String,
  source: String,
) -> List(Drawing) {
  case drawings {
    [] -> [Drawing(name, source)]
    [Drawing(n, old_source), ..rest] ->
      case n == name {
        True -> [Drawing(n, source), ..rest]
        False -> [Drawing(n, old_source), ..replace_drawing(rest, name, source)]
      }
  }
}