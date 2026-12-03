//// Animator -- an application for program-generated drawings.

import builtins
import data
import drawing
import editor
import errors
import examples
import gleam/float
import gleam/int
import gleam/list
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{
  type Path as DrawingPath, type Point as DrawingPoint, Line, Path, Point,
}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://shireenkulkarni27.github.io/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = "https://drive.google.com/file/d/1Ya72RPqYFq5deyvyBsg0tFhRkUedJG6E/view?usp=sharing"

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code =
  "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    output: String,
    shape_slider: Int,
    speed: Float,
    drawings: List(data.Drawing),
    selected: String,
    symmetry: Int,
    mirror: Bool,
    palette: String,
  )
}

pub type Msg {
  SetCode(String)

  // Layout controls
  ToggleCode

  SetShapeSlider(String)
  SetSpeed(String)
  SelectDrawing(String)

  SetSymmetry(String)
  ToggleMirror
  SetPalette(String)
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let default_drawings =
    list.map(examples.all, fn(pair) { data.Drawing(pair.0, pair.1) })

  let drawings = data.load_library(default_drawings)

  let first_name = case drawings {
    [data.Drawing(name, _), ..] -> name
    [] -> "default"
  }

  let saved_selected = data.load_selected(first_name)

  let selected = case data.find_source(drawings, saved_selected) {
    Ok(_) -> saved_selected
    Error(Nil) -> first_name
  }

  let source = case data.find_source(drawings, selected) {
    Ok(text) -> text
    Error(Nil) -> default_code
  }

  #(
    Model(
      source: source,
      code_open: True,
      output: "",
      shape_slider: 10,
      speed: 1.0,
      drawings: drawings,
      selected: selected,
      symmetry: 1,
      mirror: False,
      palette: "classic",
    ),
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
      effect.from(fn(_) { render.set_speed(1.0) }),
    ]),
  )
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(
  shape_slider: Int,
  source: String,
) -> Result(List(DrawingPath), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// ── Kaleidoscope extension ────────────────────────────────────────────────────

fn draw_paths(
  model: Model,
  paths: List(DrawingPath),
) -> List(render.RenderPath) {
  paths
  |> kaleidoscope(model.symmetry, model.mirror)
  |> render_with_palette(model.palette)
}

fn render_with_palette(
  paths: List(DrawingPath),
  palette: String,
) -> List(render.RenderPath) {
  render_with_palette_loop(paths, palette, 0)
}

fn render_with_palette_loop(
  paths: List(DrawingPath),
  palette: String,
  index: Int,
) -> List(render.RenderPath) {
  case paths {
    [] -> []
    [path, ..rest] -> [
      render.render_path(path, palette_color(palette, index)),
      ..render_with_palette_loop(rest, palette, index + 1)
    ]
  }
}

fn palette_color(palette: String, index: Int) -> String {
  case palette, index % 5 {
    "jewel", 0 -> "#ff4fd8"
    "jewel", 1 -> "#7c4dff"
    "jewel", 2 -> "#00e5ff"
    "jewel", 3 -> "#76ff03"
    "jewel", _ -> "#ffd600"

    "sunset", 0 -> "#ff1744"
    "sunset", 1 -> "#ff6d00"
    "sunset", 2 -> "#ffd600"
    "sunset", 3 -> "#ff80ab"
    "sunset", _ -> "#d500f9"

    "ocean", 0 -> "#00b0ff"
    "ocean", 1 -> "#00e5ff"
    "ocean", 2 -> "#1de9b6"
    "ocean", 3 -> "#2979ff"
    "ocean", _ -> "#b2ebf2"

    _, _ -> "black"
  }
}

fn kaleidoscope(
  paths: List(DrawingPath),
  symmetry: Int,
  mirror: Bool,
) -> List(DrawingPath) {
  paths
  |> list.map(fn(path) { copies_of_path(path, symmetry, mirror) })
  |> list.flatten
}

fn copies_of_path(
  path: DrawingPath,
  symmetry: Int,
  mirror: Bool,
) -> List(DrawingPath) {
  let copies = case symmetry {
    4 -> [
      transform_path(path, rotate_0),
      transform_path(path, rotate_90),
      transform_path(path, rotate_180),
      transform_path(path, rotate_270),
    ]

    2 -> [
      transform_path(path, rotate_0),
      transform_path(path, rotate_180),
    ]

    _ -> [
      transform_path(path, rotate_0),
    ]
  }

  case mirror {
    True -> list.append(copies, list.map(copies, mirror_path))
    False -> copies
  }
}

fn transform_path(
  path: DrawingPath,
  transform: fn(DrawingPoint) -> DrawingPoint,
) -> DrawingPath {
  case path.shape {
    Line(start, end) ->
      Path(
        Line(transform(start), transform(end)),
        path.start,
        path.end,
        path.thickness,
      )
  }
}

fn mirror_path(path: DrawingPath) -> DrawingPath {
  transform_path(path, mirror_point)
}

fn rotate_0(point: DrawingPoint) -> DrawingPoint {
  point
}

fn rotate_90(point: DrawingPoint) -> DrawingPoint {
  Point(0.0 -. point.y, point.x)
}

fn rotate_180(point: DrawingPoint) -> DrawingPoint {
  Point(0.0 -. point.x, 0.0 -. point.y)
}

fn rotate_270(point: DrawingPoint) -> DrawingPoint {
  Point(point.y, 0.0 -. point.x)
}

fn mirror_point(point: DrawingPoint) -> DrawingPoint {
  Point(0.0 -. point.x, point.y)
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, evaluate user code and report errors.
    SetCode(text) -> {
      let drawings = data.replace_drawing(model.drawings, model.selected, text)
      let _ = data.save_library(drawings)

      case run_source(model.shape_slider, text) {
        // Parsed and evaluated: show the result and animate it.
        Ok(paths) -> {
          let render_paths = draw_paths(model, paths)

          #(
            Model(
              ..model,
              output: string.inspect(paths),
              source: text,
              drawings: drawings,
            ),
            effect.batch([
              effect.from(fn(_) { render.reset_clock() }),
              effect.from(fn(_) { render.set_drawing(render_paths) }),
            ]),
          )
        }

        // Broken (parse or evaluation): show the error and draw nothing.
        Error(msg) -> #(
          Model(..model, output: msg, source: text, drawings: drawings),
          effect.from(fn(_) { render.set_drawing([]) }),
        )
      }
    }

    SetShapeSlider(value) -> {
      let shape_slider = result.unwrap(int.parse(value), model.shape_slider)

      case run_source(shape_slider, model.source) {
        Ok(paths) -> {
          let new_model = Model(..model, shape_slider: shape_slider)
          let render_paths = draw_paths(new_model, paths)

          #(
            Model(..new_model, output: string.inspect(paths)),
            effect.batch([
              effect.from(fn(_) { render.reset_clock() }),
              effect.from(fn(_) { render.set_drawing(render_paths) }),
            ]),
          )
        }

        Error(msg) -> #(
          Model(..model, shape_slider: shape_slider, output: msg),
          effect.from(fn(_) { render.set_drawing([]) }),
        )
      }
    }

    SetSpeed(value) -> {
      let speed = case value {
        "-3" -> -3.0
        "-2" -> -2.0
        "-1" -> -1.0
        "0" -> 0.0
        "1" -> 1.0
        "2" -> 2.0
        "3" -> 3.0
        _ -> model.speed
      }

      #(
        Model(..model, speed: speed),
        effect.from(fn(_) { render.set_speed(speed) }),
      )
    }

    SelectDrawing(name) -> {
      case name == "__new__" {
        True -> {
          let new_name = data.prompt_drawing_name()

          case new_name == "" {
            True -> #(model, effect.none())

            False -> {
              let source = default_code
              let drawings =
                data.replace_drawing(model.drawings, new_name, source)
              let _ = data.save_library(drawings)
              let _ = data.save_selected(new_name)

              #(
                Model(
                  ..model,
                  source: source,
                  selected: new_name,
                  drawings: drawings,
                  output: "",
                ),
                effect.batch([
                  editor.mount(source, SetCode),
                  effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
                ]),
              )
            }
          }
        }

        False -> {
          let source = case data.find_source(model.drawings, name) {
            Ok(text) -> text
            Error(Nil) -> default_code
          }

          let _ = data.save_selected(name)

          #(
            Model(..model, source: source, selected: name, output: ""),
            effect.batch([
              editor.mount(source, SetCode),
              effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
            ]),
          )
        }
      }
    }

    SetSymmetry(value) -> {
      let symmetry = result.unwrap(int.parse(value), model.symmetry)
      let new_model = Model(..model, symmetry: symmetry)

      case run_source(model.shape_slider, model.source) {
        Ok(paths) -> #(
          new_model,
          effect.batch([
            effect.from(fn(_) { render.reset_clock() }),
            effect.from(fn(_) {
              render.set_drawing(draw_paths(new_model, paths))
            }),
          ]),
        )

        Error(msg) -> #(
          Model(..new_model, output: msg),
          effect.from(fn(_) { render.set_drawing([]) }),
        )
      }
    }

    ToggleMirror -> {
      let new_model = Model(..model, mirror: !model.mirror)

      case run_source(model.shape_slider, model.source) {
        Ok(paths) -> #(
          new_model,
          effect.batch([
            effect.from(fn(_) { render.reset_clock() }),
            effect.from(fn(_) {
              render.set_drawing(draw_paths(new_model, paths))
            }),
          ]),
        )

        Error(msg) -> #(
          Model(..new_model, output: msg),
          effect.from(fn(_) { render.set_drawing([]) }),
        )
      }
    }

    SetPalette(palette) -> {
      let new_model = Model(..model, palette: palette)

      case run_source(model.shape_slider, model.source) {
        Ok(paths) -> #(
          new_model,
          effect.batch([
            effect.from(fn(_) { render.reset_clock() }),
            effect.from(fn(_) {
              render.set_drawing(draw_paths(new_model, paths))
            }),
          ]),
        )

        Error(msg) -> #(
          Model(..new_model, output: msg),
          effect.from(fn(_) { render.set_drawing([]) }),
        )
      }
    }
  }
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }

  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    view_controls(model),
    html.canvas([
      attr.id("animation-canvas"),
      attr.class("canvas"),
    ]),
    html.pre([attr.class("output")], [html.text(model.output)]),
  ])
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("controls")], [
    html.label([], [
      html.text("drawing "),
      html.select(
        [
          attr.attribute("data-test-id", "drawing-select"),
          event.on_input(SelectDrawing),
        ],
        list.append(
          list.map(model.drawings, fn(drawing) {
            html.option(
              [
                attr.value(drawing.name),
                attr.selected(drawing.name == model.selected),
              ],
              drawing.name,
            )
          }),
          [
            html.option([attr.value("__new__")], "new drawing"),
          ],
        ),
      ),
    ]),
    html.label([], [
      html.text(" shape "),
      html.input([
        attr.attribute("data-test-id", "shape-slider"),
        attr.type_("range"),
        attr.min("0"),
        attr.max("100"),
        attr.value(int.to_string(model.shape_slider)),
        event.on_input(SetShapeSlider),
      ]),
    ]),
    html.label([], [
      html.text(" speed "),
      html.input([
        attr.attribute("data-test-id", "speed-slider"),
        attr.type_("range"),
        attr.min("-3"),
        attr.max("3"),
        attr.attribute("step", "1"),
        attr.value(float.to_string(model.speed)),
        event.on_input(SetSpeed),
      ]),
    ]),
    html.label([], [
      html.text(" symmetry "),
      html.select([event.on_input(SetSymmetry)], [
        html.option([attr.value("1"), attr.selected(model.symmetry == 1)], "1"),
        html.option([attr.value("2"), attr.selected(model.symmetry == 2)], "2"),
        html.option([attr.value("4"), attr.selected(model.symmetry == 4)], "4"),
      ]),
    ]),
    html.label([], [
      html.text(" mirror "),
      html.input([
        attr.type_("checkbox"),
        attr.checked(model.mirror),
        event.on_click(ToggleMirror),
      ]),
    ]),
    html.label([], [
      html.text(" palette "),
      html.select([event.on_input(SetPalette)], [
        html.option(
          [attr.value("classic"), attr.selected(model.palette == "classic")],
          "classic",
        ),
        html.option(
          [attr.value("jewel"), attr.selected(model.palette == "jewel")],
          "jewel",
        ),
        html.option(
          [attr.value("sunset"), attr.selected(model.palette == "sunset")],
          "sunset",
        ),
        html.option(
          [attr.value("ocean"), attr.selected(model.palette == "ocean")],
          "ocean",
        ),
      ]),
    ]),
  ])
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
