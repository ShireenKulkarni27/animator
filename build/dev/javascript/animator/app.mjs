//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";
import { Line, Path, Point } from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, shape_slider, speed, drawings, selected, symmetry, mirror, palette) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.drawings = drawings;
    this.selected = selected;
    this.symmetry = symmetry;
    this.mirror = mirror;
    this.palette = palette;
  }
}
export const Model$Model = (source, code_open, output, shape_slider, speed, drawings, selected, symmetry, mirror, palette) =>
  new Model(source,
  code_open,
  output,
  shape_slider,
  speed,
  drawings,
  selected,
  symmetry,
  mirror,
  palette);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$5 = (value) => value.drawings;
export const Model$Model$selected = (value) => value.selected;
export const Model$Model$6 = (value) => value.selected;
export const Model$Model$symmetry = (value) => value.symmetry;
export const Model$Model$7 = (value) => value.symmetry;
export const Model$Model$mirror = (value) => value.mirror;
export const Model$Model$8 = (value) => value.mirror;
export const Model$Model$palette = (value) => value.palette;
export const Model$Model$9 = (value) => value.palette;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class SetSymmetry extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSymmetry = ($0) => new SetSymmetry($0);
export const Msg$isSetSymmetry = (value) => value instanceof SetSymmetry;
export const Msg$SetSymmetry$0 = (value) => value[0];

export class ToggleMirror extends $CustomType {}
export const Msg$ToggleMirror$const = new ToggleMirror();
export const Msg$ToggleMirror = () => Msg$ToggleMirror$const;
export const Msg$isToggleMirror = (value) => value instanceof ToggleMirror;

export class SetPalette extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetPalette = ($0) => new SetPalette($0);
export const Msg$isSetPalette = (value) => value instanceof SetPalette;
export const Msg$SetPalette$0 = (value) => value[0];

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://shireenkulkarni27.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "https://drive.google.com/file/d/1Ya72RPqYFq5deyvyBsg0tFhRkUedJG6E/view?usp=sharing";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

export function init(_) {
  let default_drawings = $list.map(
    $examples.all,
    (pair) => { return new $data.Drawing(pair[0], pair[1]); },
  );
  let drawings = $data.load_library(default_drawings);
  let _block;
  if (drawings instanceof $Empty) {
    _block = "default";
  } else {
    let name = drawings.head.name;
    _block = name;
  }
  let first_name = _block;
  let saved_selected = $data.load_selected(first_name);
  let _block$1;
  let $ = $data.find_source(drawings, saved_selected);
  if ($ instanceof Ok) {
    _block$1 = saved_selected;
  } else {
    _block$1 = first_name;
  }
  let selected = _block$1;
  let _block$2;
  let $1 = $data.find_source(drawings, selected);
  if ($1 instanceof Ok) {
    let text = $1[0];
    _block$2 = text;
  } else {
    _block$2 = default_code;
  }
  let source = _block$2;
  return [
    new Model(
      source,
      true,
      "",
      10,
      1.0,
      drawings,
      selected,
      1,
      false,
      "classic",
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          listPrepend(
            $effect.from((_) => { return $render.set_speed(1.0); }),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function palette_color(palette, index) {
  let $ = index % 5;
  if (palette === "jewel") {
    if ($ === 0) {
      return "#ff4fd8";
    } else if ($ === 1) {
      return "#7c4dff";
    } else if ($ === 2) {
      return "#00e5ff";
    } else if ($ === 3) {
      return "#76ff03";
    } else {
      return "#ffd600";
    }
  } else if (palette === "sunset") {
    if ($ === 0) {
      return "#ff1744";
    } else if ($ === 1) {
      return "#ff6d00";
    } else if ($ === 2) {
      return "#ffd600";
    } else if ($ === 3) {
      return "#ff80ab";
    } else {
      return "#d500f9";
    }
  } else if (palette === "ocean") {
    if ($ === 0) {
      return "#00b0ff";
    } else if ($ === 1) {
      return "#00e5ff";
    } else if ($ === 2) {
      return "#1de9b6";
    } else if ($ === 3) {
      return "#2979ff";
    } else {
      return "#b2ebf2";
    }
  } else {
    return "black";
  }
}

function render_with_palette_loop(paths, palette, index) {
  if (paths instanceof $Empty) {
    return paths;
  } else {
    let path = paths.head;
    let rest = paths.tail;
    return listPrepend(
      $render.render_path(path, palette_color(palette, index)),
      render_with_palette_loop(rest, palette, index + 1),
    );
  }
}

function render_with_palette(paths, palette) {
  return render_with_palette_loop(paths, palette, 0);
}

function mirror_point(point) {
  return new Point(0.0 - point.x, point.y);
}

function transform_path(path, transform) {
  let $ = path.shape;
  let start = $.start;
  let end = $.end;
  return new Path(
    new Line(transform(start), transform(end)),
    path.start,
    path.end,
    path.thickness,
  );
}

function mirror_path(path) {
  return transform_path(path, mirror_point);
}

function rotate_0(point) {
  return point;
}

function rotate_180(point) {
  return new Point(0.0 - point.x, 0.0 - point.y);
}

function rotate_270(point) {
  return new Point(point.y, 0.0 - point.x);
}

function rotate_90(point) {
  return new Point(0.0 - point.y, point.x);
}

function copies_of_path(path, symmetry, mirror) {
  let _block;
  if (symmetry === 4) {
    _block = listPrepend(
      transform_path(path, rotate_0),
      listPrepend(
        transform_path(path, rotate_90),
        listPrepend(
          transform_path(path, rotate_180),
          listPrepend(transform_path(path, rotate_270), $List$Empty$const),
        ),
      ),
    );
  } else if (symmetry === 2) {
    _block = listPrepend(
      transform_path(path, rotate_0),
      listPrepend(transform_path(path, rotate_180), $List$Empty$const),
    );
  } else {
    _block = listPrepend(transform_path(path, rotate_0), $List$Empty$const);
  }
  let copies = _block;
  if (mirror) {
    return $list.append(copies, $list.map(copies, mirror_path));
  } else {
    return copies;
  }
}

function kaleidoscope(paths, symmetry, mirror) {
  let _pipe = paths;
  let _pipe$1 = $list.map(
    _pipe,
    (path) => { return copies_of_path(path, symmetry, mirror); },
  );
  return $list.flatten(_pipe$1);
}

function draw_paths(model, paths) {
  let _pipe = paths;
  let _pipe$1 = kaleidoscope(_pipe, model.symmetry, model.mirror);
  return render_with_palette(_pipe$1, model.palette);
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let drawings = $data.replace_drawing(model.drawings, model.selected, text);
    let $ = $data.save_library(drawings);
    
    let $1 = run_source(model.shape_slider, text);
    if ($1 instanceof Ok) {
      let paths = $1[0];
      let render_paths = draw_paths(model, paths);
      return [
        new Model(
          text,
          model.code_open,
          $string.inspect(paths),
          model.shape_slider,
          model.speed,
          drawings,
          model.selected,
          model.symmetry,
          model.mirror,
          model.palette,
        ),
        $effect.batch(
          listPrepend(
            $effect.from((_) => { return $render.reset_clock(); }),
            listPrepend(
              $effect.from((_) => { return $render.set_drawing(render_paths); }),
              $List$Empty$const,
            ),
          ),
        ),
      ];
    } else {
      let msg$1 = $1[0];
      return [
        new Model(
          text,
          model.code_open,
          msg$1,
          model.shape_slider,
          model.speed,
          drawings,
          model.selected,
          model.symmetry,
          model.mirror,
          model.palette,
        ),
        $effect.from((_) => { return $render.set_drawing($List$Empty$const); }),
      ];
    }
  } else if (msg instanceof ToggleCode) {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.selected,
        model.symmetry,
        model.mirror,
        model.palette,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetShapeSlider) {
    let value = msg[0];
    let shape_slider = $result.unwrap($int.parse(value), model.shape_slider);
    let $ = run_source(shape_slider, model.source);
    if ($ instanceof Ok) {
      let paths = $[0];
      let new_model = new Model(
        model.source,
        model.code_open,
        model.output,
        shape_slider,
        model.speed,
        model.drawings,
        model.selected,
        model.symmetry,
        model.mirror,
        model.palette,
      );
      let render_paths = draw_paths(new_model, paths);
      return [
        new Model(
          new_model.source,
          new_model.code_open,
          $string.inspect(paths),
          new_model.shape_slider,
          new_model.speed,
          new_model.drawings,
          new_model.selected,
          new_model.symmetry,
          new_model.mirror,
          new_model.palette,
        ),
        $effect.batch(
          listPrepend(
            $effect.from((_) => { return $render.reset_clock(); }),
            listPrepend(
              $effect.from((_) => { return $render.set_drawing(render_paths); }),
              $List$Empty$const,
            ),
          ),
        ),
      ];
    } else {
      let msg$1 = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          msg$1,
          shape_slider,
          model.speed,
          model.drawings,
          model.selected,
          model.symmetry,
          model.mirror,
          model.palette,
        ),
        $effect.from((_) => { return $render.set_drawing($List$Empty$const); }),
      ];
    }
  } else if (msg instanceof SetSpeed) {
    let value = msg[0];
    let _block;
    if (value === "-3") {
      _block = -3.0;
    } else if (value === "-2") {
      _block = -2.0;
    } else if (value === "-1") {
      _block = -1.0;
    } else if (value === "0") {
      _block = 0.0;
    } else if (value === "1") {
      _block = 1.0;
    } else if (value === "2") {
      _block = 2.0;
    } else if (value === "3") {
      _block = 3.0;
    } else {
      _block = model.speed;
    }
    let speed = _block;
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        speed,
        model.drawings,
        model.selected,
        model.symmetry,
        model.mirror,
        model.palette,
      ),
      $effect.from((_) => { return $render.set_speed(speed); }),
    ];
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    let $ = name === "__new__";
    if ($) {
      let new_name = $data.prompt_drawing_name();
      let $1 = new_name === "";
      if ($1) {
        return [model, $effect.none()];
      } else {
        let source = default_code;
        let drawings = $data.replace_drawing(model.drawings, new_name, source);
        let $2 = $data.save_library(drawings);
        
        let $3 = $data.save_selected(new_name);
        
        return [
          new Model(
            source,
            model.code_open,
            "",
            model.shape_slider,
            model.speed,
            drawings,
            new_name,
            model.symmetry,
            model.mirror,
            model.palette,
          ),
          $effect.batch(
            listPrepend(
              $editor.mount(source, (var0) => { return new SetCode(var0); }),
              listPrepend(
                $effect.from(
                  (dispatch) => { return dispatch(new SetCode(source)); },
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ];
      }
    } else {
      let _block;
      let $1 = $data.find_source(model.drawings, name);
      if ($1 instanceof Ok) {
        let text = $1[0];
        _block = text;
      } else {
        _block = default_code;
      }
      let source = _block;
      let $2 = $data.save_selected(name);
      
      return [
        new Model(
          source,
          model.code_open,
          "",
          model.shape_slider,
          model.speed,
          model.drawings,
          name,
          model.symmetry,
          model.mirror,
          model.palette,
        ),
        $effect.batch(
          listPrepend(
            $editor.mount(source, (var0) => { return new SetCode(var0); }),
            listPrepend(
              $effect.from(
                (dispatch) => { return dispatch(new SetCode(source)); },
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ];
    }
  } else if (msg instanceof SetSymmetry) {
    let value = msg[0];
    let symmetry = $result.unwrap($int.parse(value), model.symmetry);
    let new_model = new Model(
      model.source,
      model.code_open,
      model.output,
      model.shape_slider,
      model.speed,
      model.drawings,
      model.selected,
      symmetry,
      model.mirror,
      model.palette,
    );
    let $ = run_source(model.shape_slider, model.source);
    if ($ instanceof Ok) {
      let paths = $[0];
      return [
        new_model,
        $effect.batch(
          listPrepend(
            $effect.from((_) => { return $render.reset_clock(); }),
            listPrepend(
              $effect.from(
                (_) => {
                  return $render.set_drawing(draw_paths(new_model, paths));
                },
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ];
    } else {
      let msg$1 = $[0];
      return [
        new Model(
          new_model.source,
          new_model.code_open,
          msg$1,
          new_model.shape_slider,
          new_model.speed,
          new_model.drawings,
          new_model.selected,
          new_model.symmetry,
          new_model.mirror,
          new_model.palette,
        ),
        $effect.from((_) => { return $render.set_drawing($List$Empty$const); }),
      ];
    }
  } else if (msg instanceof ToggleMirror) {
    let new_model = new Model(
      model.source,
      model.code_open,
      model.output,
      model.shape_slider,
      model.speed,
      model.drawings,
      model.selected,
      model.symmetry,
      !model.mirror,
      model.palette,
    );
    let $ = run_source(model.shape_slider, model.source);
    if ($ instanceof Ok) {
      let paths = $[0];
      return [
        new_model,
        $effect.batch(
          listPrepend(
            $effect.from((_) => { return $render.reset_clock(); }),
            listPrepend(
              $effect.from(
                (_) => {
                  return $render.set_drawing(draw_paths(new_model, paths));
                },
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ];
    } else {
      let msg$1 = $[0];
      return [
        new Model(
          new_model.source,
          new_model.code_open,
          msg$1,
          new_model.shape_slider,
          new_model.speed,
          new_model.drawings,
          new_model.selected,
          new_model.symmetry,
          new_model.mirror,
          new_model.palette,
        ),
        $effect.from((_) => { return $render.set_drawing($List$Empty$const); }),
      ];
    }
  } else {
    let palette = msg[0];
    let new_model = new Model(
      model.source,
      model.code_open,
      model.output,
      model.shape_slider,
      model.speed,
      model.drawings,
      model.selected,
      model.symmetry,
      model.mirror,
      palette,
    );
    let $ = run_source(model.shape_slider, model.source);
    if ($ instanceof Ok) {
      let paths = $[0];
      return [
        new_model,
        $effect.batch(
          listPrepend(
            $effect.from((_) => { return $render.reset_clock(); }),
            listPrepend(
              $effect.from(
                (_) => {
                  return $render.set_drawing(draw_paths(new_model, paths));
                },
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ];
    } else {
      let msg$1 = $[0];
      return [
        new Model(
          new_model.source,
          new_model.code_open,
          msg$1,
          new_model.shape_slider,
          new_model.speed,
          new_model.drawings,
          new_model.selected,
          new_model.symmetry,
          new_model.mirror,
          new_model.palette,
        ),
        $effect.from((_) => { return $render.set_drawing($List$Empty$const); }),
      ];
    }
  }
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      $html.label(
        $List$Empty$const,
        listPrepend(
          $html.text("drawing "),
          listPrepend(
            $html.select(
              listPrepend(
                $attr.attribute("data-test-id", "drawing-select"),
                listPrepend(
                  $event.on_input((var0) => { return new SelectDrawing(var0); }),
                  $List$Empty$const,
                ),
              ),
              $list.append(
                $list.map(
                  model.drawings,
                  (drawing) => {
                    return $html.option(
                      listPrepend(
                        $attr.value(drawing.name),
                        listPrepend(
                          $attr.selected(drawing.name === model.selected),
                          $List$Empty$const,
                        ),
                      ),
                      drawing.name,
                    );
                  },
                ),
                listPrepend(
                  $html.option(
                    listPrepend($attr.value("__new__"), $List$Empty$const),
                    "new drawing",
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.label(
          $List$Empty$const,
          listPrepend(
            $html.text(" shape "),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.attribute("data-test-id", "shape-slider"),
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.min("0"),
                      listPrepend(
                        $attr.max("100"),
                        listPrepend(
                          $attr.value($int.to_string(model.shape_slider)),
                          listPrepend(
                            $event.on_input(
                              (var0) => { return new SetShapeSlider(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.label(
            $List$Empty$const,
            listPrepend(
              $html.text(" speed "),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.attribute("data-test-id", "speed-slider"),
                    listPrepend(
                      $attr.type_("range"),
                      listPrepend(
                        $attr.min("-3"),
                        listPrepend(
                          $attr.max("3"),
                          listPrepend(
                            $attr.attribute("step", "1"),
                            listPrepend(
                              $attr.value($float.to_string(model.speed)),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetSpeed(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.label(
              $List$Empty$const,
              listPrepend(
                $html.text(" symmetry "),
                listPrepend(
                  $html.select(
                    listPrepend(
                      $event.on_input(
                        (var0) => { return new SetSymmetry(var0); },
                      ),
                      $List$Empty$const,
                    ),
                    listPrepend(
                      $html.option(
                        listPrepend(
                          $attr.value("1"),
                          listPrepend(
                            $attr.selected(model.symmetry === 1),
                            $List$Empty$const,
                          ),
                        ),
                        "1",
                      ),
                      listPrepend(
                        $html.option(
                          listPrepend(
                            $attr.value("2"),
                            listPrepend(
                              $attr.selected(model.symmetry === 2),
                              $List$Empty$const,
                            ),
                          ),
                          "2",
                        ),
                        listPrepend(
                          $html.option(
                            listPrepend(
                              $attr.value("4"),
                              listPrepend(
                                $attr.selected(model.symmetry === 4),
                                $List$Empty$const,
                              ),
                            ),
                            "4",
                          ),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $html.label(
                $List$Empty$const,
                listPrepend(
                  $html.text(" mirror "),
                  listPrepend(
                    $html.input(
                      listPrepend(
                        $attr.type_("checkbox"),
                        listPrepend(
                          $attr.checked(model.mirror),
                          listPrepend(
                            $event.on_click(Msg$ToggleMirror$const),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend(
                $html.label(
                  $List$Empty$const,
                  listPrepend(
                    $html.text(" palette "),
                    listPrepend(
                      $html.select(
                        listPrepend(
                          $event.on_input(
                            (var0) => { return new SetPalette(var0); },
                          ),
                          $List$Empty$const,
                        ),
                        listPrepend(
                          $html.option(
                            listPrepend(
                              $attr.value("classic"),
                              listPrepend(
                                $attr.selected(model.palette === "classic"),
                                $List$Empty$const,
                              ),
                            ),
                            "classic",
                          ),
                          listPrepend(
                            $html.option(
                              listPrepend(
                                $attr.value("jewel"),
                                listPrepend(
                                  $attr.selected(model.palette === "jewel"),
                                  $List$Empty$const,
                                ),
                              ),
                              "jewel",
                            ),
                            listPrepend(
                              $html.option(
                                listPrepend(
                                  $attr.value("sunset"),
                                  listPrepend(
                                    $attr.selected(model.palette === "sunset"),
                                    $List$Empty$const,
                                  ),
                                ),
                                "sunset",
                              ),
                              listPrepend(
                                $html.option(
                                  listPrepend(
                                    $attr.value("ocean"),
                                    listPrepend(
                                      $attr.selected(model.palette === "ocean"),
                                      $List$Empty$const,
                                    ),
                                  ),
                                  "ocean",
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_controls(model),
        listPrepend(
          $html.canvas(
            listPrepend(
              $attr.id("animation-canvas"),
              listPrepend($attr.class$("canvas"), $List$Empty$const),
            ),
          ),
          listPrepend(
            $html.pre(
              listPrepend($attr.class$("output"), $List$Empty$const),
              listPrepend($html.text(model.output), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      611,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 16978,
        end: 17027,
        pattern_start: 16989,
        pattern_end: 16994
      }
    )
  }
  return undefined;
}
