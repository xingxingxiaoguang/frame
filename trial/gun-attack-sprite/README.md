# 人物举枪射击 · 攻击序列帧（attack_shoot）

用你给的角色图做参考，按 frameronin「自由序列」的流程做的一套攻击动画：
**待机 → 转身拔枪 → 双手举枪瞄准（朝画面左）→ 开火（枪口火焰 + 抛壳）→ 后坐力 → 收枪**。

- 20 帧，每帧 64×64，透明背景，40 ms / 帧（25 fps，全长 0.8 s）
- 16 色：14 色原样取自参考图，新增 2 色（枪的钢灰、火焰/抛壳的橙黄）
- 角色高 42 px，与参考图一致；每帧脚底同一基线、身体居中

本目录是资料包 `frameronin-free-sequence/` 里的试做部分；网站流程的分析报告在 `../../docs/`。

> PNG / GIF 不进 git，所以刚克隆下来时这个目录里没有图。把 `reference/source_original.png` 和 `raw/sheet_v1.png` 放回原位，再按第 2 节跑 ① 和 ④–⑧，图片会重新生成（`work/` 里的检查用图和截图除外）。

![帧总览](export/attack_shoot_sheet_x4.png)

用浏览器打开 `export/attack_shoot_preview.html` 可以看动态播放（可暂停、逐帧拖动、切换缩放和背景）。

![网页播放器截图](work/preview_page_screenshot.png)

## 1. 流程（对应网站的「自由序列」）

| 步骤 | 网站里做了什么 | 这里对应的脚本 |
| --- | --- | --- |
| ① 参考图预处理 | 自动抠图、放大、扩展留白，做成版式模板 | `prepare_reference.py` → `work/reference_x8.png` |
| ② 提示词 | 把表单参数拼成「参数块 + 逐帧时间线」，`##T01` 由服务端展开 | `work/prompt.txt` + `generate.sh` 里的 subject / style / composition / palette / constraints / negative |
| ③ 生成 | 选「参考图生图 / 复杂序列帧图」，出一张 N 列 × M 行的大图 | `generate.sh` → `raw/sheet_v1.png`（1536×1024，6×4 格） |
| ④ 抠图去背 | 纯色背景色键抠图 + 容差 / 平滑 / 去溢色 | `postprocess.py` 第 1–3 步 |
| ⑤ 调色板量化 | 按调色板重新上色、二值透明、去杂点 | `postprocess.py` 第 4 步 |
| ⑥ 还原原生像素 | 网站交给服务端 / 「缩放」工具 | `postprocess.py` 第 0 步 re-grid（5.238 px 一个像素点，全图统一相位） |
| ⑦ 对齐 | 脚底对齐基线、水平居中 | `postprocess.py`（每帧脚底落到同一行；横向统一按第 1 帧的双脚中心摆放，角色不会左右漂移） |
| ⑧ 导出 | PNG 序列 / 精灵图 / GIF / JSON | `export/` |

模型一次就画对了版式和动作，所以没有走「局部重画 / 重新生成」那一步。

网站每一步的逐行分析在 `../../docs/`：参考图预处理见 `pipeline.md`，抠图到导出见 `post-process.md`。要注意网站的服务端部分（暗号展开、出图、切帧）是黑盒，这里的提示词是显式写出来的逐帧时间线，和网站实际用的并不相同；一致的是流程结构，以及本地后处理的参数和顺序。

## 2. 命令

```bash
cd frameronin-free-sequence/trial/gun-attack-sprite
PY=python3   # 任何装了 numpy、Pillow 的 Python 3 都可以
# 注意：本机 PATH 里的 python3（Homebrew 3.14）没有装 numpy，会报 ModuleNotFoundError。
# 当时用的是 DeepSeek Harness 自带的 Python，可以改成：
# PY=~/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/python/bin/python3

# ① 参考图预处理（已跑过，产物在 work/）：去洋红背景和脚下阴影 -> 放进 64x64 帧 -> 放大 8 倍
$PY prepare_reference.py --input reference/source_original.png --out work/reference_x8.png \
                      --out-1x work/reference_1x.png --drop-color 113,4,107

# ②③ 生成大图（已跑过，产物在 raw/；依赖 image-api skill 的脚本和可用额度）
./generate.sh v1

# ④–⑧ 后处理 + 导出（随时可重跑，不耗额度）
$PY postprocess.py --sheet raw/sheet_v1.png --reference work/reference_x8_cutout.png \
                   --name attack_shoot --out export --select 1-20
```

## 3. 产出文件（`export/`）

| 文件 | 说明 |
| --- | --- |
| `attack_shoot.png` | 精灵图 320×256，5 列 × 4 行，每格 64×64，RGBA 透明 |
| `attack_shoot.json` | Aseprite / TexturePacker 风格的帧数据（与网站导出的同格式），含 `frameTags` |
| `attack_shoot_frames/` | 单帧 PNG 序列 `attack_shoot_000.png` … `_019.png` |
| `attack_shoot.gif` | 原始尺寸 GIF（64×64，无限循环，透明） |
| `attack_shoot_preview_x4.gif` | 放大 4 倍的预览 GIF |
| `attack_shoot_sheet_x4.png` | 放大 4 倍的帧总览（棋盘格底），用于检查 |
| `attack_shoot_strip_x4.png` | 放大 4 倍的横向长条 |
| `attack_shoot_preview.html` | 自包含的网页播放器（双击即可打开） |
| `attack_shoot_report.json` | 每帧的位置、透明区域占比、裁切框等 |

## 4. 动作节奏

| 帧 | 内容 |
| --- | --- |
| 1–2 | 待机（与参考图相同的站姿，空手） |
| 3–5 | 身体转向画面左，右手拔枪 |
| 6–8 | 双手举枪到眼前，伸臂瞄准（蓄势） |
| 9 | **开火**：白色星形枪口火焰，弹壳向右上抛出，上身后仰 |
| 10–11 | 后坐力最大：手臂上跳，火焰缩小成橙色火花 + 一缕烟 |
| 12–16 | 后坐力恢复，枪口余烟上升 |
| 17–20 | 放下枪，回到放松站姿 |

原始大图一共 24 帧，第 21–24 帧是静止的收尾，交给引擎的待机状态处理更合适，所以导出时用 `--select 1-20` 去掉了；需要全部 24 帧时改成 `--select all`。

## 5. 常用参数

| 参数 | 默认 | 作用 |
| --- | --- | --- |
| `--select 1-20` | `all` | 导出哪些帧 |
| `--delay-ms 40` | 40 | 每帧时长（网站默认也是 40） |
| `--frame 64x64` | 64x64 | 游戏内每帧的像素尺寸 |
| `--art-cell 48.87` | 48.87 | 每格（256 px）里角色实际占了多少个「美术像素」，256 / 48.87 ≈ 5.238 px 一个点 |
| `--baseline 52` | 52 | 脚底落在第几行（与参考图预处理的结果一致） |
| `--anchor-x 31.5` | 31.5 | 双脚中心对齐到哪一列（默认只在第 1 帧上量一次，所有帧共用） |
| `--hysteresis 0.25` | 0.25 | 时间稳定性：一个像素点除非新颜色的占比明显超过上一帧，否则沿用上一帧，消除逐帧闪烁 |
| `--tolerance 35` / `--smoothness 34` / `--spill 75` | 网站默认 | 色键抠图的容差 / 边缘平滑 / 去溢色 |
| `--colors 64` | 64 | 调色板颜色数上限（本次实际得到 16 色） |
| `--threshold 128` | 128 | 透明阈值（低于视为全透明） |

## 6. 与参考图的差异 / 注意

- **这是「按参考图重画」而不是逐像素复刻。** 模型保持了参考图的角色设定、配色、比例和描边，但站姿略有不同；第 1 帧与参考图的轮廓重合约 91%。
- **护目镜的位置变了**：参考图里推在额头/头发上，生成的帧里盖在眼睛上（蓝色镜片对着眼睛）。如果要求严格一致，需要在提示词里更明确地写 "goggles pushed up on the forehead, eyes visible"，或者重新生成。
- 结尾帧手里**仍然握着枪**（垂在身侧），而待机帧是空手。动画结束回到引擎的待机图时会有一次「枪消失」的跳变，属于正常现象（收枪动作通常由引擎切状态处理）。
- 模型出的大图没有严格的像素网格（像素块大小 5–6 px 不等），所以还原时统一按 5.238 px 一个点采样，个别位置的像素会有一点手绘感，而不是完全规整的网格。
- `generate.sh` 依赖本机 `~/.codex/skills/image-api/` 下的 image-api 脚本和可用额度；`raw/sheet_v1.png` 已经有了，重跑后处理不需要额度。

## 7. 目录里的其他文件

| 路径 | 说明 |
| --- | --- |
| `reference/source_original.png` | 最初的角色图（87×86，洋红底） |
| `raw/sheet_v1.png` | 模型出的原始大图（1536×1024，6×4 格，洋红底） |
| `raw/sheet_v1.log` | 成功那一次的生成日志 |
| `raw/sheet_v1_attempt1_failed_input_fidelity.log` | 第一次提交失败的日志（接口不支持 `input_fidelity` 参数，去掉后成功） |
| `work/prompt.txt` | 完整提示词（逐帧时间线 + 各项约束） |
| `work/reference_1x.png`、`reference_x8.png`、`reference_x8_cutout.png` | 参考图预处理的产物，三个文件：`reference_1x.png` 是 1 倍帧（64×64，不透明，带底色）；`reference_x8.png` 是它的 8 倍放大图（512×512，发给模型的版式模板）；`reference_x8_cutout.png` 是主体部分的 1 倍透明抠图（21×42，预处理时顺带输出，后处理用它取调色板和对齐位置；文件名里的 x8 只是沿用了输出名，实际是 1 倍） |
| `work/compare_reference_vs_result.png`、`inspect_*.png`、`zoom_*.png`、`ref_x10.png`、`raw_zoom.png` | 检查用的放大图和对比图 |
| `work/preview_page_screenshot.png` | 网页播放器在浏览器里的截图 |
| `work/repro_check.log` | 重跑一遍后处理的日志，当时用来确认两次导出逐字节一致 |
| `diffstat.py` | 小工具：统计相邻两帧之间变化的像素数，`python3 diffstat.py attack_shoot export` |
