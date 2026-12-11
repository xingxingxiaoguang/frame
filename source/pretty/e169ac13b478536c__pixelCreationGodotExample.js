import {
  J as p
} from "../c4cfec9706b692d6/vendor-archive.js";
import {
  b5 as f,
  b6 as m,
  b7 as c,
  b4 as d
} from "../02b22efa3a57bd0d/creation-core.js";
import "../53f5577791216043/vendor-runtime.js";
import "../447d0fc428614abf/_commonjs-dynamic-modules.js";
import "../8d6aa5e6289fd276/shared-runtime.js";
import "../5f91c019e07b96ed/vendor-gif-decoder.js";
import "../5095760aa7cb5981/vendor-gif-encoder.js";
import "../78079857a09f8701/preload-runtime.js";
const _ = `extends Node2D
## Runtime segment looping: one compact texture, one cursor, no duplicated frames.

@onready var sprite: Sprite2D = $Sprite2D
var config: Dictionary = {}
var frame_index: int = 0
var loop_pass: int = 0
var elapsed: float = 0.0
var playing: bool = true

func _ready() -> void:
	var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string("res://animation.json"))
	if not parsed is Dictionary:
		push_error("Cannot read animation.json")
		set_process(false)
		return
	config = parsed
	sprite.texture = load("res://sequence.png") as Texture2D
	sprite.hframes = int(config["columns"])
	sprite.vframes = int(config["rows"])
	sprite.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	get_viewport().size_changed.connect(_center_sprite)
	_center_sprite()
	restart()

func _center_sprite() -> void:
	var viewport_size: Vector2 = get_viewport_rect().size
	sprite.position = (viewport_size * 0.5).round()
	var fit: float = minf(viewport_size.x * 0.75 / float(config["frame_width"]), viewport_size.y * 0.7 / float(config["frame_height"]))
	var zoom: float = maxf(1.0, floorf(minf(fit, 4.0))) if fit >= 1.0 else fit
	sprite.scale = Vector2.ONE * zoom

func restart() -> void:
	frame_index = 0
	loop_pass = 0
	elapsed = 0.0
	sprite.frame = frame_index

func _process(delta: float) -> void:
	if not playing or config.is_empty():
		return
	elapsed += delta
	var steps: int = 0
	while steps < 256:
		var delay: float = maxf(0.02, float(config["frame_delays_ms"][frame_index]) / 1000.0)
		if elapsed < delay:
			break
		elapsed -= delay
		advance_frame()
		steps += 1
	sprite.frame = frame_index

func advance_frame() -> void:
	var interval: Variant = config.get("loop")
	if interval is Dictionary and frame_index == int(interval["end"]) and loop_pass < int(interval["count"]) - 1:
		frame_index = int(interval["start"])
		loop_pass += 1
	else:
		frame_index += 1
		if frame_index >= int(config["frame_count"]):
			frame_index = 0
			loop_pass = 0

func _unhandled_key_input(event: InputEvent) -> void:
	if event is InputEventKey and event.pressed and not event.echo:
		if event.keycode == KEY_SPACE:
			playing = not playing
		elif event.keycode == KEY_R:
			restart()
`;

function g({
  layout: t,
  selectedFrames: r,
  columns: e,
  duration: s,
  playbackRate: i = 1,
  loop: l
}) {
  const n = f(r, t.frameCount);
  if (!n.length) throw new Error("Select at least one frame.");
  const a = Math.min(n.length, Math.max(1, Math.min(32, Math.round(Number(e) || 1))));
  return {
    format: "pixelwork-godot-animation",
    version: 1,
    texture: "sequence.png",
    frame_count: n.length,
    columns: a,
    rows: Math.ceil(n.length / a),
    frame_width: t.frameWidth,
    frame_height: t.frameHeight,
    source_frame_numbers: n.map(o => o + 1),
    frame_delays_ms: n.map(o => t.frameDelays ? Math.max(20, c(t.frameDelays[o], i)) : d(s, i)),
    loop: m(n, l)
  }
}
async function D(t) {
  const r = g(t),
    e = new p;
  return e.file("sequence.png", await t.image.arrayBuffer()), e.file("animation.json", JSON.stringify(r, null, 2)), e.file("player.gd", _), e.file("project.godot", `config_version=5

[application]
config/name="Pixelwork Animation Example"
run/main_scene="res://main.tscn"

[display]
window/size/viewport_width=800
window/size/viewport_height=600

[rendering]
renderer/rendering_method="gl_compatibility"
renderer/rendering_method.mobile="gl_compatibility"
environment/defaults/default_clear_color=Color(0.12, 0.14, 0.18, 1)
`), e.file("main.tscn", `[gd_scene load_steps=2 format=3]

[ext_resource type="Script" path="res://player.gd" id="1"]

[node name="AnimationDemo" type="Node2D"]
script = ExtResource("1")

[node name="Sprite2D" type="Sprite2D" parent="."]

[node name="Help" type="Label" parent="."]
offset_left = 16.0
offset_top = 16.0
text = "Space: pause / play     R: restart"
`), e.file("README.txt", `Pixelwork / Godot 4 示例

使用方法：
1. 解压整个 ZIP，在 Godot 4 中导入 project.godot。
2. 等待纹理导入完成，按 F5 运行。空格暂停/继续，R 从头播放。
3. sequence.png 与“下载新序列图”相同，每个已选帧只有一份。

循环实现：
player.gd 使用帧游标和循环计数器在区间末尾跳回起始位置，达到次数后继续后续帧。
循环次数包含第一次播放。整段动画播放完毕后重新开始，循环计数也会重置。
未选择的原始帧不在图片中，循环不会把它们补回来。

animation.json 中 columns / rows 为图片列数 / 行数，frame_count 为有效基础帧数。
source_frame_numbers 对应原图从 1 开始的帧号。
loop.start / loop.end 对应导出图片从 0 开始的帧索引，含起止位置；loop=null 表示不重复片段。
frame_delays_ms 保留当前播放速率下每帧的时长，单位为毫秒。
PNG / GIF 只保存基础帧；局部循环由网页预览与 Godot 脚本执行，不向文件追加重复帧。

集成到自己的项目：
复制 sequence.png、animation.json、player.gd 和 main.tscn；按自己的目录调整 res:// 路径。
若导出 Godot 可执行程序，请在导出设置的非资源文件包含项中加入 *.json。

Godot 官方接口参考：
https://docs.godotengine.org/en/stable/classes/class_sprite2d.html
https://docs.godotengine.org/en/stable/classes/class_node.html
https://docs.godotengine.org/en/stable/classes/class_fileaccess.html
`), e.generateAsync({
    type: "blob",
    compression: "DEFLATE"
  })
}
export {
  D as createPixelCreationGodotExample, g as pixelCreationGodotConfig
};