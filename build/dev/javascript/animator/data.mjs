//# sourceMappingURL=data.mjs.map
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Drawing extends $CustomType {
  constructor(name, source) {
    super();
    this.name = name;
    this.source = source;
  }
}
export const Drawing$Drawing = (name, source) => new Drawing(name, source);
export const Drawing$isDrawing = (value) => value instanceof Drawing;
export const Drawing$Drawing$name = (value) => value.name;
export const Drawing$Drawing$0 = (value) => value.name;
export const Drawing$Drawing$source = (value) => value.source;
export const Drawing$Drawing$1 = (value) => value.source;

const name_split = "\n---SOURCE---\n";

const drawing_split = "\n---DRAWING---\n";

export const library_key = "animator-library";

export const selected_key = "animator-selected";

export function drawing_to_string(drawing) {
  return (drawing.name + name_split) + drawing.source;
}

export function drawing_from_string(text) {
  let $ = $string.split(text, name_split);
  if ($ instanceof $Empty) {
    return new Drawing("untitled", text);
  } else {
    let $1 = $.tail;
    if ($1 instanceof $Empty) {
      let name = $.head;
      let rest = $1;
      return new Drawing(name, $string.join(rest, name_split));
    } else if ($1.tail instanceof $Empty) {
      let name = $.head;
      let source = $1.head;
      return new Drawing(name, source);
    } else {
      let name = $.head;
      let rest = $1;
      return new Drawing(name, $string.join(rest, name_split));
    }
  }
}

export function library_to_string(drawings) {
  let _pipe = drawings;
  let _pipe$1 = $list.map(_pipe, drawing_to_string);
  return $string.join(_pipe$1, drawing_split);
}

export function library_from_string(text) {
  let $ = text === "";
  if ($) {
    return $List$Empty$const;
  } else {
    let _pipe = text;
    let _pipe$1 = $string.split(_pipe, drawing_split);
    return $list.map(_pipe$1, drawing_from_string);
  }
}

export function load_library(defaults) {
  let $ = storage_get(library_key);
  if ($ instanceof Ok) {
    let text = $[0];
    return library_from_string(text);
  } else {
    return defaults;
  }
}

export function save_library(drawings) {
  return storage_set(library_key, library_to_string(drawings));
}

export function load_selected(default_name) {
  let $ = storage_get(selected_key);
  if ($ instanceof Ok) {
    let name = $[0];
    return name;
  } else {
    return default_name;
  }
}

export function save_selected(name) {
  return storage_set(selected_key, name);
}

export function find_source(loop$drawings, loop$name) {
  while (true) {
    let drawings = loop$drawings;
    let name = loop$name;
    if (drawings instanceof $Empty) {
      return new Error(undefined);
    } else {
      let rest = drawings.tail;
      let n = drawings.head.name;
      let source = drawings.head.source;
      let $ = n === name;
      if ($) {
        return new Ok(source);
      } else {
        loop$drawings = rest;
        loop$name = name;
      }
    }
  }
}

export function replace_drawing(drawings, name, source) {
  if (drawings instanceof $Empty) {
    return listPrepend(new Drawing(name, source), $List$Empty$const);
  } else {
    let rest = drawings.tail;
    let n = drawings.head.name;
    let old_source = drawings.head.source;
    let $ = n === name;
    if ($) {
      return listPrepend(new Drawing(n, source), rest);
    } else {
      return listPrepend(
        new Drawing(n, old_source),
        replace_drawing(rest, name, source),
      );
    }
  }
}
