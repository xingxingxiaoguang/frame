# 自由序列（`/pixel-creation`）生成结果的客户端后处理 —— 技术报告

> 分析对象：frameronin.com `/pixel-creation`（自由序列 / Free Sequence）页面加载的远程 ES 模块（已下载并 beautify，位于资料包的 `source/pretty/`；本文在 `docs/` 里，文中路径均相对于资料包根目录 `frameronin-free-sequence/`）。本文只讨论**生成结果返回之后在浏览器端做的后处理**：帧提取、抠图、边缘清理、量化、缩放、HSL、一键处理、抽帧/循环/续接、导出、归档。提示词预处理不在本文范围。
>
> 引用约定：`creation-core.js` = `source/pretty/creation-core.js`（10646 行），`free-sequence.js` = `source/pretty/free-sequence.js`（4470 行），其余小模块以 `哈希前缀__模块名.js` 表示，均位于资料包的 `source/pretty/`。行号为 beautify 后的行号。模块内变量名是压缩名（如 `ns`、`Fo`），保持原样以便 grep。界面文案取自 `creation-core.js` 内置 i18n（zh 块约 :5479–5754）与语言分包 `pixelCreationLanguage-*.js`。

---

## 1. 处理链总览（服务端已做 vs 客户端可做）

### 1.1 请求体：客户端把哪些“后处理开关”交给服务端

请求体由 `ll(e)`（`creation-core.js:4493-4563`，`POST /partner/v1/pixel-create`）组装，字段值来自主组件 `Pd(...)` 的状态（`free-sequence.js:1522-1560`）：

```js
// free-sequence.js:1543-1556
duration: ee,            // "half-second" | "one-second" | "one-half-seconds" | "two-seconds" | "astra-90" | "astra-126" | "astra-156" | "astra-192"
quality: m,              // "low" | "medium" | "high" | "astra" | "optus" | "optuslite" | "optusspark" | "fable" | "mythos" | "custom"
astraOrientation: Xt ? fe : void 0,
renderQuality: sn,       // "high" | "ultra"
backgroundColor: F,      // 颜色名或 "#rrggbb"
pixelStyle: qt,
internalBackgroundMinPixels: u.internalBackgroundMinPixels,   // u = preparedReference（已处理的参考图）
shrink: cn,
traditionalBackgroundRemoval: dn,
skipCutout: Bt,
generateAudio: ce.generateAudio === !0,
edgeProtection: un,
pixelGridAlign: pn,
```

```js
// creation-core.js:4525-4535（ll 内部，服务端实际收到的形状）
internalBackgroundMinPixels: e.internalBackgroundMinPixels,
shrink: e.shrink,
traditionalBackgroundRemoval: Jt(e.quality) ? !1 : e.traditionalBackgroundRemoval ?? !1,
...e.skipCutout ? { skipCutout: !0 } : {},
...e.generateAudio ? { generateAudio: !0 } : {},
edgeProtection: e.edgeProtection,
pixelGridAlign: e.pixelGridAlign,
```

> 注意：`skipCutout`、`generateAudio` **只在为 true 时才出现在请求体里**（展开条件对象），其余字段总是发送。

各字段含义、控件、取值与默认值（UI 在 `free-sequence.js:3104-3256`）：

| 字段 | 界面文案（zh） | 控件 / 位置 | 取值范围 | 默认值 | 服务端语义（据文案与客户端同类实现推断） |
|---|---|---|---|---|---|
| `backgroundColor` | 生成背景 | Select，`free-sequence.js:2603-2628`；色表 `Qr` :193-204 | `white #ffffff`、`green #00ff00`、`blue #0000ff`、`purple #800080`、`magenta #ff00ff`、`cyan #00ffff`、`black #000000`、`gray #808080`、`red #ff0000`、`yellow #ffff00`，或自定义 `#rrggbb` | `"white"`（:286 `o("white")`） | 生成时垫的底色；同时是服务端抠图与客户端“颜色抠图”的键色。`ur` 表（`creation-core.js:7249-7260`）标注了哪些颜色名是“色度色”（green→[1]、blue→[2]、purple/magenta→[0,2]、cyan→[1,2]、red→[0]、yellow→[0,1]），white/black/gray 没有键控通道，`Fl(e)` 为 false |
| `renderQuality` | 生成质量（high=高，ultra=极高） | Select，:3140-3151 | `"high"` / `"ultra"` | `"ultra"`（:300） | 纯生成参数，与后处理无关 |
| `pixelStyle` | 像素人物 | Checkbox，:3232-3238 | bool | `false`（:293） | 勾选时客户端强制 `si("strong")`（:3236） |
| `shrink` | 收缩 | InputNumber，:3122-3132，`onChange: gr(Math.max(0, Math.min(16, Math.round(Number(e) || 0))))` | 整数 0–16 | `qn[quality]` = 0（`qn` :181-192 所有档位均为 0；:300 `o(qn.low)`） | 轮廓向内收缩的像素量。官方提示（:6732）：“Edge protection, shrink and pixel-grid alignment affect outlines. Start shrink at 0 to preserve fine details.” |
| `traditionalBackgroundRemoval` | 传统去背 | Checkbox，:3116-3121，`checked: !mt(m) && dn`，`disabled: c \|\| p \|\| mt(m)`（`mt` = `Jt`，:74 `w as mt`） | bool | `false`（:300） | 服务端使用“传统”抠图算法（与默认的新抠图相对）。算法在服务端，客户端不可见 |
| `skipCutout` | 不返回抠图成果 | Checkbox，:3227-3231，仅当 `C.offer?.skipCutoutVersion === "original-only-v1"` 可用 | bool | `false`（:252） | 服务端只返回原背景版本（`originalImage`/`originalAnimation`），抠图改由客户端“自动后处理”完成（见 §8）。官方提示（:6732）：“Skip cutout results returns the original-background version for later processing.” |
| `generateAudio` | 添加效果音 | Checkbox，:3244-3249 | bool | `false`（:252） | 附带 `audio`（`audio/mpeg`） |
| `edgeProtection` | 硬边保护（off=关闭，light=轻度（推荐），strong=强力） | Select，:3176-3195，`disabled: c \|\| p \|\| mt(m)` | `"off"` / `"light"` / `"strong"` | `"strong"`（:300） | 生成阶段保护硬边（像素边缘不做抗锯齿/羽化） |
| `pixelGridAlign` | 像素网格对齐 | Checkbox，:3170-3175 | bool | `true`（:300） | 生成阶段把像素对齐到网格 |
| `internalBackgroundMinPixels` | 内部背景最小像素 | InputNumber，:2573-2600，`min: 0, max: 1e6`；位于**参考图**“去背与背景”面板（:2493-2664） | 整数 0–1000000 | 20（`Io`，`creation-core.js:10410`） | 抠图时“被主体包围的背景岛”少于 N 个像素也一并去掉。该值先用在对参考图（首/尾帧）的客户端抠图，再原样发给服务端用于生成结果抠图 |
| `paidMode` | 付费模式（跳过活动冷却） | Checkbox，:3222-3226 | bool | — | 计费 |

**哪些档位强制 `traditionalBackgroundRemoval=false`：**

```js
// creation-core.js:4214-4216
function Jt(e) {
  return e === "custom" || e === "astra" || Xt(e) || ar(e)
}
// :4149-4151
function Xt(e) { return e === "optus" || e === "optuslite" || e === "optusspark" }
// :4160-4162
function ar(e) { return e === "fable" || e === "mythos" }
```

即 `quality` ∈ {`custom`, `astra`, `optus`, `optuslite`, `optusspark`, `fable`, `mythos`} 时服务端收到的恒为 `false`（UI 复选框同时被禁用并取消勾选）；只有免费档 `low` / `medium` / `high` 可以开启“传统去背”。在这些档位上“收缩”输入框与“硬边保护”下拉也被禁用（值仍按默认 0 / `"strong"` 发送）。

### 1.2 `internalBackgroundMinPixels` 的精确语义（客户端对参考图的同名实现）

参考图（首帧/尾帧/多参考图）在发送前由 `ns()`（`creation-core.js:10420-10492`）在本地做一次“去背景 + 居中 + 留白”处理，默认值：

```js
// creation-core.js:10406-10413
const Io = {
  removeBackground: !0,
  backgroundTolerance: 24,          // “去背景容差” 0–100（_o(), :10504-10507）
  backgroundColor: "#ffffff",
  internalBackgroundMinPixels: 20,  // “内部背景最小像素” 0–1e6（Eo(), :10499-10502）
  offsetX: 0,
  offsetY: 0
};
```

若参考图自身已有透明像素（`Po()` :10415-10419 任一 alpha<255），则默认 `removeBackground: false`（“保留原背景”）。算法分三步：

1. **取键色** `To()`（:10544-10559）：沿四条边采样（上下边每 `max(1, floor(w/80))` 列、左右边每 `max(1, floor(h/40))` 行，忽略 alpha<128 的像素），按 4-4-4 位量化分桶取出现最多的桶，返回该桶 RGB 均值；无采样时回退 `[255,255,255]`。
2. **去背景** `Fo(data, w, h, keyColor, tolerance, minPixels)`（:10561-10602）：

```js
// :10566-10570  前景掩码：与键色的逐通道均方根距离 > 容差才算前景
const y = Math.sqrt(((e[x] - r[0]) ** 2 + (e[x + 1] - r[1]) ** 2 + (e[x + 2] - r[2]) ** 2) / 3);
l[m] = e[x + 3] === 0 || y <= a ? 0 : 255
// :10576-10582  从四边 4-邻域洪泛填充“连通到边界”的背景
// :10583-10596  g = floor(minPixels)；对剩余未访问的背景像素逐块洪泛，
//               若该块中 alpha>0 的像素数 x < g，则整块也标记为背景（去掉内部小岛）
if (x < g) for (let y = 0; y < f; y += 1) s[c[y]] = 2
// :10597-10601  所有被标记像素 RGBA 置 0
e[x] = 0, e[x + 1] = 0, e[x + 2] = 0, e[x + 3] = 0
```

3. **包围盒与留白**：`Ro()`（:10604-10621）求不透明像素包围盒；画布 = 参考尺寸 + 四周 `edgeExpansion × 32px`（`pe = 32`，:10320），主体居中，`offsetX/Y` 限 ±16384（`Fi()` :10494-10497），边缘档位限 −24～24（`So()` :10520-10534），超限抛 `PixelCreationReferenceLimitError`（`image_limit`）。

这正是服务端拿到 `internalBackgroundMinPixels` 后（推测）对每帧执行的同一种“边界洪泛 + 内部小岛清除”规则；生成结果在客户端的抠图模块里另有一套更复杂的实现（见 §3）。

### 1.3 服务端已经做了什么（客户端只能从响应契约反推）

响应结构（轮询 `ll()` → `creation-core.js:4599-4608`，或 `files-v1` 分片下载 `or()`）：

```js
// creation-core.js:4600 / :4430：至少要有抠图版或原背景版之一
if (!r.result?.image?.dataUrl && !r.result?.originalImage?.dataUrl) { ... throw new z("service") }
```

`result` 含 5 个资源，每个为 `{ dataUrl, filename, mimeType? }`：

| 键 | 内容 | 默认文件名（`free-sequence.js:576`） |
|---|---|---|
| `result.image` | **已抠图**（透明背景）的序列图 PNG | `pixel-creation-sequence.png` |
| `result.animation` | 已抠图版本的 GIF | `pixel-creation-animation.gif` |
| `result.originalImage` | **未处理**的原背景序列图 PNG | `pixel-creation-original-sequence.png` |
| `result.originalAnimation` | 原背景 GIF | `pixel-creation-original-animation.gif` |
| `result.audio` | 效果音（`audio/mpeg`，仅 `generateAudio`） | `pixel-creation-sound-effects.mp3` |

`files-v1` 分片交付的清单校验（`creation-core.js:3839`）限定：键只能是上述 5 个；图片 MIME 为 `image/png`、`image/jpeg`、`image/gif`；单文件 ≤ 512 MB；sha256 为 64 位十六进制，否则抛 `paid_result_integrity_failed`。

**因此服务端在客户端收到任何数据之前已经完成：**
- 在所选 `backgroundColor` 上生成动画，按网格排成序列图（列数：`astra-*` 时长 12 列，其余 6 列；行数 = `ceil(帧数/列数)`，见 `Se()` :7536-7552），并编码 GIF；
- `shrink`（收缩 0–16）、`edgeProtection`（硬边保护）、`pixelGridAlign`（像素网格对齐）作用于**生成阶段的轮廓**，客户端没有任何对应的后处理实现；
- 未勾选 `skipCutout` 时，服务端完成抠图（`traditionalBackgroundRemoval` 选择算法，`internalBackgroundMinPixels` 作为内部背景阈值），返回 `image` + `animation`；勾选时只返回 `originalImage` + `originalAnimation`；
- 生成结果只在服务端保留 12 小时（zh 文案 :5481：“自由序列成果仅可在生成完成后 12 小时内从服务器领取…”），所以客户端拿到后立即写入 IndexedDB（见 §11）。

**客户端后处理全部是“派生”：** 以 `originalImage` / `image`（及对应 GIF）为输入，在浏览器里算出新图像并**整体替换**当前成果的 `result.image/animation`（或生成“调整后的成果”新对象）。客户端不会把后处理结果回传服务端。

### 1.4 文字流程图

```
[提交] free-sequence.js:1522  Zc({..., shrink, traditionalBackgroundRemoval, skipCutout, edgeProtection, pixelGridAlign, internalBackgroundMinPixels})
   │  （服务端：生成 → shrink / 硬边保护 / 网格对齐 → 排版序列图 + GIF → 抠图（除非 skipCutout））
   ▼
[领取] creation-core.js:4599  JSON dataURL 或 files-v1 分片（IndexedDB "frameronin-pixel-result-transfers/parts" 断点续传, sha256 校验）
   ▼
[入库] free-sequence.js:1607  gl(de) → IndexedDB "frameronin-pixel-creation-results" / drafts(key="latest")
   ▼
[自动后处理?] free-sequence.js:1612
   if (input.skipCutout && input.autoPostprocess !== false)
        autoPostprocessPixelCreationResult(de, signal, onStage)   ← §8 的 5 步流水线，对 originalImage 执行
        进度文案 = t("pixelCreationOneClick_" + stage)  detect / matte / edges / quantize / encode
        再 gl(de) 覆盖草稿；失败仅 warning(pixelCreationOneClickFailed)，保留原成果
   ▼
[展示] free-sequence.js:1645 / :573-577  Ut(de)：默认显示抠图版（view = "cutout"），可切换“原背景版”
   ▼
[手动后处理（均以当前显示的序列图 + GIF 为输入，输出新的 result）]
   抠图（颜色键控 / 绿幕保留光晕 / 特效抠图）  §3
   边缘去杂色                                  §4
   量化颜色                                    §5
   缩放                                        §6
   色相变化（HSL）                              §7
   一键处理（detect → matte → edges → quantize → encode，永远从 originalImage 重算） §8
   ▼
[调节（选帧 / 抽帧 / 循环 / 每行图片数 / 播放速率 / 新 GIF 算法）] → 180ms 防抖后重新合成“调整后的成果”  §9
   ▼
[导出] 序列图 PNG / GIF（原样下载或重新编码）/ 命名导出（PNG + Aseprite JSON）/ Godot 示例 ZIP / 缓存框 / 单图调整 Pro  §10
[归档] IndexedDB 三张表 + 备份 ZIP 导入导出                                      §11
```


---

## 2. 帧提取（序列图 → 帧）

### 2.1 没有“网格检测”：列数是常量，行数由帧数推出

客户端**不做**透明留白裁剪（trim）、不做连通域/最小像素过滤，也不分析图像内容来猜行列。布局完全由 `Se(width, height, duration, gifBytes?)`（`creation-core.js:7536-7552`）算出：

```js
function Se(e, t, i, r) {
  const a = r ? jt(r) : void 0,                 // 解析 GIF 得到真实帧数与每帧延时
    n = a?.frames.length ?? dr[i],              // 没有 GIF 时查表
    o = i.startsWith("astra-") ? 12 : 6,        // 列数：astra-* 12 列，其余 6 列
    l = Math.ceil(n / o);                       // 行数
  if (!Number.isInteger(e) || !Number.isInteger(t) || e <= 0 || t <= 0 || e % o !== 0 || t % l !== 0 ||
      a && (e / o !== a.width || t / l !== a.height))
    throw new Error("Pixel Creation result has an invalid frame grid.");
  return {
    frameCount: n,
    ...a ? { frameDelays: a.frames.map(s => s.delay) } : {},
    columns: o,
    rows: l,
    frameWidth: e / o,
    frameHeight: t / l
  }
}
```

- 校验条件：图宽能被列数整除、图高能被行数整除；若有 GIF，则单帧尺寸必须与 GIF 逻辑屏尺寸一致，否则报 `Pixel Creation result has an invalid frame grid.`
- 帧尺寸下限 1 px，上限 65535（`bn()` :7124 `e > 65535 || t > 65535` → `Invalid animation dimensions.`）。
- 序列图尺寸读取：`qt()`（:7311-7335）先 `fetch` 图片，取前 33 字节，若是 PNG 签名 + `IHDR` 则直接从 IHDR 读宽高（:7318-7322），否则用 `createImageBitmap` 解码。

### 2.2 帧数 / 时长表（`dr`、`vn`，`creation-core.js:7229-7248`）

| `duration` | 帧数 `dr` | 总时长 ms `vn` | 列数 | 行数 | 无 GIF 时默认每帧延时 `round(vn/dr)` |
|---|---|---|---|---|---|
| `half-second` | 6 | 500 | 6 | 1 | 83 ms |
| `one-second` | 24 | 1000 | 6 | 4 | 42 ms |
| `one-half-seconds` | 36 | 1500 | 6 | 6 | 42 ms |
| `two-seconds`（默认） | 54 | 2000 | 6 | 9 | 37 ms |
| `astra-90` | 90 | 3333 | 12 | 8（最后一行 6 帧） | 37 ms |
| `astra-126` | 126 | 4667 | 12 | 11（最后一行 6 帧） | 37 ms |
| `astra-156` | 156 | 5778 | 12 | 13 | 37 ms |
| `astra-192` | 192 | 7111 | 12 | 16 | 37 ms |

> 注意区分：`creation-core.js:4248-4257` 的 `At` 表（`astra-90: 18, astra-126: 25, astra-156: 30, astra-192: 35, half-second: 1, one-second: 1, one-half-seconds: 2, two-seconds: 3`）是**计费权重（“次”）**，不是帧数；`expectedUses` 由 `Gr(duration, quality, line, …) + Zo(quality, 附加参考图数) + (generateAudio ? 1 : 0)` 得出（`free-sequence.js:1559`）。

### 2.3 GIF 解析与每帧延时

`Ye(url, signal)`（:7558-7566）把 `animation` 的 dataURL/URL 取成 `Uint8Array`，`jt()`（:155-208）解析 GIF 头与每个帧块，返回：

```js
{ width, height, frames: [{ imageOffset, delayOffset, delay }], repeat }
```

- `delay` = 图形控制扩展中的延时 × 10 ms；
- `repeat` 来自 `NETSCAPE2.0` / `ANIMEXTS1.0` 应用扩展（0 = 无限循环）。

只要 GIF 可读，`frameDelays` 就采用 GIF 的真实每帧延时；GIF 不可读时退回表中的均分延时（`Ve()`，:7266-7269）：

```js
function Ve(e, t = 1) {
  const i = Number.isFinite(t) ? Math.max(.25, Math.min(2, t)) : 1;   // 播放速率钳制 0.25×–2×
  return Math.max(20, Math.round(vn[e] / dr[e] / i))
}
```

### 2.4 延时 → GIF 延时的换算 `at()`

```js
// creation-core.js:210-213
function at(e, t) {
  const i = Number.isFinite(t) ? Math.max(.25, Math.min(2, t)) : 1;
  return i === 1 ? e : Math.min(655350, Math.max(20, Math.round(e / i / 10) * 10))
}
```

- 速率 1× 时原样返回；否则 `delay / rate` 四舍五入到 10 ms，钳制 20 ms–655350 ms。
- 写入 GIF 时再 `Math.round(u / 10)` 转成厘秒（`vendor-gif-encoder.js:376`），所以 GIF 中实际延时只能是以 10 ms 为单位的整数厘秒。

### 2.5 帧的读取方式

所有后处理模块都用同一个 2D canvas（`getContext("2d", { willReadFrequently: !0 })`，`Ee()` :7568-7574）整图 `getImageData`，然后按

```js
x = (frameIndex % columns) * frameWidth,  y = floor(frameIndex / columns) * frameHeight
```

取每帧像素（例：`Xe()` :7509-7512）。帧序 = 从左到右、从上到下（行优先）。输出序列图时同样按行列把帧 `putImageData` 回写（保持同样的网格规则），列数由用户在“调节”面板设置（默认 8，1–32，`free-sequence.js:3962-3975`；默认值 `o(8)` :394）。

**小结：** 客户端把服务端返回的序列图视为**严格等分网格**，不做任何内容相关的帧切分；帧数以 GIF 为准（否则查表）；`internalBackgroundMinPixels` 之类的最小像素过滤在结果帧提取阶段**不存在**，只出现在参考图去背（§1.2）与抠图算法内部（§3）。
## 3. 抠图 / Matte

客户端抠图共有 **三套互不相同的算法**，全部在浏览器内用 Canvas `getImageData` 完成。输入是服务端返回的整张序列图（PNG data URL），输出仍是整张序列图，随后经 §10.4 的 GIF 编码器重新生成 GIF。所有路径都 **不做任何连通域/最小像素过滤**（唯一例外是绿幕模式的“弱连通域清除”，见 3.4）。

| 模式 | UI 名称 | 实现文件 | 适用 |
|---|---|---|---|
| `chroma` | 普通去背（“抠图”） | `f0b08b733f2f8919__chromaKey.js` `q()` 色距键控 + `H()` 腐蚀 | 任意纯色背景 |
| `greenGlow` | 绿幕去背（保留光晕） | `e83b2d5cc8dfd223__PixelCreationResultMatte.js` `fe()` + `me()` | 绿幕，保留半透明光晕 |
| `effects` | 特效抠图 | `e83b2d5cc8dfd223__PixelCreationResultMatte.js` `de()` | 黑/白/蓝/绿/洋红底上的光效、烟雾 |

### 3.1 色距键控 `q(a, g, h, s, l)`

`f0b08b733f2f8919__chromaKey.js:1-32`。参数：`a` = RGBA 缓冲区（**原地修改**），`g` = 键色 `[r,g,b]`，`h` = tolerance，`s` = smoothness，`l` = spill（三者均 0–100）。

```js
const [t, n, c] = g, f = h / 100 * 100, x = 50 + s / 100 * 120, i = l / 100;
...
I = Math.sqrt(u * u + w * w + A * A);                       // 像素到键色的 RGB 欧氏距离
let m;
if (I <= f ? m = 0 : I < f + x ? (m = (I - f) / x, m = Math.min(1, m)) : m = 1, ...
a[o + 3] = Math.round(m * a[o + 3]);
```

- **硬阈值** `f = tolerance`：单位直接是 0–255 的 RGB 距离（`h / 100 * 100` 恒等于 `h`）。
- **软边带宽** `x = 50 + smoothness × 1.2`，取值 50–170。
- **alpha 因子 `m`**：`I ≤ tolerance` → 0；`tolerance < I < tolerance + x` → 线性 `(I − f) / x`；否则 1。新 alpha = `round(m × 原 alpha)`。半透明像素的 alpha 按比例缩小，不会被二值化。
- **溢色抑制（despill）**，仅当 `spill > 0 && m > 0`（`chromaKey.js:12-29`）：

```js
const p = Math.max(0, I - f),
  M = Math.pow(Math.min(1, p / Math.max(1, i * 120)), 1.5),   // 越接近键色 M 越小
  k = e * .2126 + d * .7152 + r * .0722,                      // Rec.709 亮度
  C = k * (1 - M) + e * M, y = k * (1 - M) + d * M, b = k * (1 - M) + r * M;
const K = Math.min(1, i * (1.2 - M * .4));
if (n >= t && n >= c && d > Math.max(e, r)) {           // 键色为绿主导
  const D = (C + b) / 2;
  y = y - K * (y - D)
}
if (c >= t && n >= c && r > Math.max(e, d)) {           // 键色为蓝主导
  const D = (C + y) / 2;
  b = b - K * (b - D)
}
a[o] = clamp255(Math.round(C)); a[o+1] = clamp255(Math.round(y)); a[o+2] = clamp255(Math.round(b))
```

  即两步：① 按 `M^1.5` 把 RGB 向亮度（灰度）方向混合——离键色越近越灰；② 若键色是绿（`G ≥ R 且 G ≥ B`）主导，则对 `G > max(R,B)` 的像素把 G 向 `(R'+B')/2` 压低 `K` 倍（蓝同理）。`K = min(1, spill × (1.2 − 0.4M))`。

- `E(a, g, h, s, l)`（`chromaKey.js:34-41`）：把 `<img>` 画到等尺寸 canvas → `getImageData` → `q()` → `putImageData`，返回 canvas。
- `H(a, g)` 腐蚀（`chromaKey.js:43-67`）：`g` 为迭代次数；`g <= 0` 直接返回；每次迭代对 **alpha 通道**做 3×3 最小值滤波（8 邻域取 `Math.min`），RGB 原样拷贝，双缓冲交替。调用处一律传 `Math.min(5, Math.round(erosion / 10))`，即 UI 的 erosion 滑块（0–100，步长 5）**每 10 = 1 px 腐蚀**。

### 3.2 抠图对话框（`chroma` 模式）

`e83b2d5cc8dfd223__PixelCreationResultMatte.js` 默认导出 `Ee({ sequenceUrl, animationUrl, duration, backgroundColor, previewBackgroundStyle, onApply })`（`:380-672`）。

- 初始设置（`:390-397`）：`{ color: <成果的生成背景色>, ...默认{tolerance:35, smoothness:34, spill:75, erosion:1}, mode: "chroma", effects: {..._} }`。默认值来自 `2ffd552be7819e37__pixelCreationProcessingDefaults.js:1-6`：

```js
const o = { tolerance: 35, smoothness: 34, spill: 75, erosion: 1 },   // 抠图默认值（导出名 D）
  s = { colors: 64, binaryAlpha: !0, threshold: 128 };               // 量化默认值（导出名 a）
```

- 键色预设按钮：`#00ff00`（“绿”）、`#0000ff`（“蓝”）（`:489-504`）；颜色选择器 `disabledAlpha: !0`（`:510`）；**点击原图任意位置取该 1×1 像素为键色**（`:587-602`，坐标换算 `floor((clientX − rect.left) × naturalWidth / rect.width)`，clamp 到图内）。
- 四个滑块（`:627-631`，上限均为 100）：`["tolerance", "chromaTolerance", 5]`、`["smoothness", "chromaSmoothness", 5]`、`["spill", "chromaSpill", 5]`、`["erosion", "chromaErosion", 0]`（第三项为 min）。
- 预览防抖 160 ms（`:423` `window.setTimeout(async () => {...}, 160)`），每次参数变化都会中止上一次（`AbortController`）。
- 处理分支（`:412-415`）：

```js
T = n.mode === "greenGlow" ? await he(l.image, (await re(e, a, t, r.signal)).layout, r.signal)
  : n.mode === "effects" ? ge(l.image, b, n.effects)
  : ce(l.image, b, n.tolerance, n.smoothness, n.spill);
if (r.signal.aborted) return;
n.mode === "chroma" && le(T, Math.min(5, Math.round(n.erosion / 10))), h({ canvas: T, settings: n, source: l })
```

- “应用抠图”按钮：`v()`（`:475-486`）调用 `ie(k.canvas, a, r.signal, t)` = `creation-core.js` 的 `Ll(canvas, duration, signal, animationUrl)` 重新输出 PNG + GIF（见 §10.4）。只有当前预览与当前设置一致（`k = m?.settings === n && !C`）时才可点。
- UI 提示原文（zh，`creation-core.js:5568`）：“PNG 序列图保留半透明；GIF 仅支持全透明或不透明。”——与 §10.4 编码器的 alpha cutoff 行为一致。

### 3.3 绿幕去背（保留光晕）`greenGlow`

开关文案（`creation-core.js:5484-5486`）：`pixelCreationGreenGlowMatte: "绿幕去背（保留光晕）"`，`pixelCreationGreenGlowHint: "自动分析绿背景，保留半透明光晕。适合主体不含绿色的角色；会清理极弱的孤立噪点，也可能去掉极弱粒子。PNG 保留半透明，GIF 不支持。再次点击可返回普通去背。"`

**(a) 绿色电平检测 `fe(e, t, a, o)`**（`PixelCreationResultMatte.js:91-113`）：对每一帧，每隔 4 行（`f += 4`）采样 4 列 `[0, 1, frameWidth−2, frameWidth−1]`（即左右边缘各 2 列）：

```js
if (e[C + 3] < 128) continue;
d++;
const p = e[C + 1];
p >= 40 && Math.max(e[C], e[C + 2]) <= p * .2 && (i[p]++, c++)
...
if (!d || c < d / 2) throw new Error("A green background could not be detected.");
let l = 0;
for (let s = 0; s < 256; s++) if (l += i[s], l > c / 2) return s;   // 绿色电平 = G 通道直方图中位数
```

“绿像素”判定：`G ≥ 40 && max(R,B) ≤ 0.2 × G`；若不透明边缘采样中绿像素不足一半则报错 `pixelCreationGreenGlowFailed`。返回值 `o` = 绿背景的 G 值（40–255）。

**(b) 逐帧抠像 `me(e, t, a, o)`**（`:35-89`），入参校验 `o < 40 || o > 255` → `throw new Error("Invalid green-screen frame.")`：

```js
d[s] = e[n + 3] && e[n + 1] <= Math.max(e[n], e[n + 2]) + 3 ? 1 : 0;      // 非绿像素掩码 (G <= max(R,B)+3)
...
const p = Math.max(f, C);                     // max(R,B)
let u = h <= p ? 1 : p / Math.max(1, h),      // 覆盖度 u = max(R,B)/G
  y = Math.max(h, o);                         // y = 背景绿电平
if (h > p) {
  y = h, u *= Math.max(0, Math.min(1, (p - 2) / 4));          // max(R,B)<2 → alpha 0；>=6 → 不衰减
  let m = !1;
  if (h < o * .75 && p < 40)                                  // 比背景暗得多的像素
    for (let w = -1; w <= 1; w++) for (let k = -1; k <= 1; k++) ... d[(s + w) * t + n + k] && (m = !0);
  m && (u = Math.max(0, Math.min(1, 1 - (h - p) / o)), y = o)  // 3×3 内有主体像素 → u = 1 − (G−max(R,B))/level
}
if (Math.round(u * e[g + 3]) === 0) continue;
const E = Math.max(u, 1 / 255);
i[g] = clamp255(Math.round(f / E)), i[g+1] = clamp255(Math.round((h - (1 - u) * y) / E)), i[g+2] = clamp255(Math.round(C / E)),
i[g + 3] = Math.round(u * e[g + 3]);
```

- 覆盖度 `u`：像素不含绿（`G ≤ max(R,B)`）时为 1；否则 `u = max(R,B)/G`（绿色越纯越透明），再乘以暗部保护因子 `clamp((max(R,B) − 2)/4)`。
- **去溢色 = 反预乘**：`G' = (G − (1 − u) × level) / u`，`R' = R/u`、`B' = B/u`——把“背景绿贡献”从像素中减掉后还原前景色，因此光晕可保留半透明而不是变灰。
- **弱连通域清除**（`:65-87`）：对 alpha′ > 0 的像素做 8 连通洪泛，若整个连通域内 **最大 alpha `< 26`** 则整域清零（“会清理极弱的孤立噪点，也可能去掉极弱粒子”）。不限制像素数量，只看 alpha。

**(c) 调度 `he(e, t, a)`**（`:118-144`）：整图取像素 → `fe()` 求绿色电平 → `clearRect` → 按布局逐帧裁出 `frameWidth × frameHeight` 缓冲 → `me()` → `putImageData` 写回原位置，每帧 `setTimeout(0)` 让出主线程。

### 3.4 特效抠图 `effects`

按钮 `pixelCreationEffectMatte: "特效抠图"`（`creation-core.js:5567`）。底色表 `L`（`PixelCreationResultMatte.js:232-238`）：

```js
const L = { blue: [0, 0, 255], green: [0, 255, 0], black: [0, 0, 0], white: [255, 255, 255], magenta: [255, 0, 255] };
```

- **默认参数 `_`**（`:145-151`）：`{ model: "color", blackPoint: 0, whitePoint: 100, density: 1, despill: 0 }`。
- **按底色预设 `K(e)`**（`:154-163`）：`blackPoint = black ? 0 : 1`；`colorTolerance = black ? 0 : 3`；`despill = ["blue","green","magenta"].includes(e) ? 20 : 0`；`model = black ? "black" : "color"`。
- **自动取色 `pe` / `Q`**（`:251-276`）：`Q` 先把原图等比缩到最长边 ≤ 512（`imageSmoothingEnabled = !1`），再 `pe`：步长 `max(1, ceil(npix / 20000))` 采样，仅 alpha ≥ 240 的像素，按 5-6-5 量化分桶取 **最大桶**，要求桶内样本数 `≥ max(8, 不透明样本 × 5%)`，否则返回 `null`（回退到表中的标准色）；返回桶内各通道的 **中位数**。底色符合性判定 `Me([r,g,b], t)`（`:247-249`）：蓝 `b > r+30 && b > g+20`；绿 `g > r+30 && g > b+20`；洋红 `r > g+25 && b > g+25`；白 `min > 210 && max − min < 25`；黑 `max < 32`。
- **核心算法 `de(e, t, a = _)`**（`:165-222`），`t` = 键色，`a` = 参数：

```js
const o = a.model === "black",
  i = o ? [0, 0, 0] : t.map(m => S(m / 255)),
  d = i[1] > i[0] ? i[2] > i[1] ? 2 : 1 : i[2] > i[0] ? 2 : 0,      // 键色主导通道
  c = (d + 1) % 3, l = (d + 2) % 3,
  s = i[d] - Math.max(i[c], i[l]),                                   // 键色饱和度
  n = S(a.blackPoint / 100), g = Math.max(n + .001, S(a.whitePoint / 100)),
  f = Math.max(.2, Math.min(3, a.density)), h = S(a.despill / 100),
  C = Math.max(0, Math.min(20, a.colorTolerance ?? 0)),
  y = [0, 1, 2].filter(m => u - p > .05 && (i[m] - p) / (u - p) > .65),  // 键色的“主导通道”
  E = [0, 1, 2].filter(m => !y.includes(m));
```

  每像素（alpha 为 0 直接清零）：
  1. **覆盖度 k**：`model === "black"` → `k = max(R,G,B)/255`（亮度即覆盖度）；`color` → 每个通道计算相对键色的归一化偏差 `x = A < r ? (r − A)/r : A > r ? (A − r)/(1 − r) : 0`，`k = max(x)`，同时得到半级偏差 `D`；`smoke` 且 `s > .05` → `v = (px[d] − max(px[c], px[l]))/255`，`k = max(D, S(1 − v / s))`（按“缺少键色饱和度”的程度估算烟雾覆盖度）。
  2. **容差衰减 H**：`B = max(|px − key × 255|)`，`H = C > 0 ? S((B − C)/C) : 1`——与键色偏差 ≤ C 的像素 alpha 直接归零，`2C` 以外不衰减。
  3. **alpha**：`j = pow(S((k − n)/(g − n)), 1/f) × w × H`（`blackPoint` 以下全透明，`whitePoint` 以上全不透明，中间按 `density` 做 gamma）；`round(j × 255) === 0 || k === 0` → 整像素清零。
  4. **反混合**：`px[v] = 255 × S((px/255 − (1 − k) × key[v]) / k)`。
  5. **溢色抑制**（`h > 0`）：`v = max(非主导通道)`、`A = min(主导通道)`，把主导通道减去 `(A − v)⁺ × h × (a.background ? 1 − k : 1)`。
  6. `alpha = round(j × 255)`。
- UI 滑块（`:355-359`）：`colorTolerance` 0–20 步长 1、`blackPoint` 0–20 步长 0.1、`whitePoint` 50–100、`density` 0.2–3 步长 0.05、`despill` 0–100；黑底隐藏 `despill`/`colorTolerance`，白底隐藏 `despill`（`:360`）。模式选择 `color`（彩色光效）/ `smoke`（烟雾／薄纱）（`:332-338`）。

### 3.5 与“最小像素”的关系

请求参数 `internalBackgroundMinPixels`（最小像素）只作用于 **服务端** 抠图（见 §1.2）；客户端三套抠图算法均无“最小连通域像素数”这一参数。
## 4. 边缘清理 / Edge cleanup

UI 名称 `pixelCreationEdgeCleanup: "边缘去杂色"`（`creation-core.js:5727`）。算法在 `95181743f1f5ca37__pixelCreationEdgeCleanup.js`（导出 `D` = 默认值，`c` = 异步入口），对话框在 `b0ded30f31b917e8__PixelCreationEdgeCleanup.js`。

### 4.1 参数与 UI

默认值（`95181743f1f5ca37__pixelCreationEdgeCleanup.js:1-6`）：

```js
const u = { radius: 2, strength: 80, alphaCutoff: 24, removeIsolated: !0 };
```

| 参数 | 中文标签 | UI 范围（`b0ded30f31b917e8__PixelCreationEdgeCleanup.js:193-243`） | 代码内 clamp |
|---|---|---|---|
| `radius` | 边缘范围 | InputNumber 1–4 px | `A = Math.max(1, Math.min(4, Math.round(b.radius)))` |
| `alphaCutoff` | 残边透明度阈值 | InputNumber 0–128 | `D = Math.max(0, Math.min(128, Math.round(b.alphaCutoff)))` |
| `strength` | 处理强度 | Slider 0–100 % | `s = clamp(round(strength), 0, 100) / 100`；`s === 0` 直接返回拷贝 |
| `removeIsolated` | 清理孤立杂点（1–2 像素） | Checkbox | — |

提示原文（`creation-core.js:5730`）：“仅处理透明轮廓附近的杂色、绿边和低透明度残边。先逐帧对比，再应用到全部帧；范围越大，细节变化越明显。取消不会改变成果。”对话框还提供：查看帧 1..frameCount、缩放 `1×/2×/4×/8×`、预览背景（棋盘格 / 纯色 + 取色）。预览防抖 180 ms（`b0ded30f31b917e8__PixelCreationEdgeCleanup.js:113`）。同一组件支持 `layerPixels` 模式：对 RoninPro 图层的单张像素做同样处理，经 `onApplyPixels(ImageData)` 回传（`:53-74`, `:141-147`）。

### 4.2 距离变换（透明距离场）

`_(n, e, o, b)`（`95181743f1f5ca37__pixelCreationEdgeCleanup.js:55-137`）：`n` = RGBA，`e` = 宽，`o` = 高，`b` = 设置。先构造 **到最近全透明像素的距离**（上限 `I = radius + 2`）：

```js
for (let r = 0; r < o; r++) for (let f = 0; f < e; f++) {
  const t = r * e + f;
  a[t] = n[t * 4 + 3] ? Math.min(I, f + 1, r + 1, e - f, o - r) : 0;      // 全透明像素 = 0
  f && (a[t] = Math.min(a[t], a[t - 1] + 1)), r && (a[t] = Math.min(a[t], a[t - e] + 1),
    f && (a[t] = Math.min(a[t], a[t - e - 1] + 1)), f + 1 < e && (a[t] = Math.min(a[t], a[t - e + 1] + 1)))
}
// 反向再扫一遍（右、下、右下、左下）
```

这是标准两遍 8 邻域倒角变换，结果即 **Chebyshev 距离**。`a[t] = 1` 表示紧贴透明区的轮廓像素。只有 `alpha > 0 && a[t] <= radius` 的像素会被处理（`:94` `if (!h || a[t] > A) continue;`），即“只动透明轮廓附近 radius 像素以内”。

### 4.3 孤立点判定

`l(r)`（`:74-88`）：从像素 `r` 出发对 **不透明像素做 8 连通洪泛**，一旦连通域大小 `> 2` 立即返回 `false`；遍历完返回 `true`。即 **连通域内不透明像素 ≤ 2（1–2 px）即视为孤立杂点**。

### 4.4 主循环（无键色分支）

```js
if (h <= D || b.removeIsolated && l(t)) {
  x[m + 3] = b.style === "pixel" ? 0 : Math.round(h * (1 - s)), x[m + 3] || x.fill(0, m, m + 3);
  continue;
}
```

- alpha ≤ `alphaCutoff`（默认 24）或为孤立 1–2 px 杂点：alpha 乘 `(1 − strength)`（默认 × 0.2）；`style === "pixel"` 时直接置 0；alpha 归零则 RGB 清零。
- 其余像素在 `I = radius + 2` 的方形窗口内挑选“替换色”邻居（`:110-125`）：

```js
if (!n[p + 3]) continue;                                                  // 邻居必须不透明
const q = v - n[p], N = C - n[p + 1], c = H - n[p + 2];                    // 当前色 − 邻居色
if (Math.abs(y) <= 1 && Math.abs(d) <= 1 && q*q + N*N + c*c < 400 && U++,  // U = 1px 内色差<20 的相似邻居数
    a[L] <= a[t] || n[p + 3] < 224) continue;                              // 邻居必须“更靠内”且 alpha ≥ 224
const g = Math.max(0, n[p + 1] - Math.max(n[p], n[p + 2])),                // 邻居的“绿度”
  P = y * y + d * d + (q * q + (C - i - n[p + 1]) ** 2 + c * c) / 1600 + g / 12;
P < S && (S = P, M = p)
```

  代价 = `dy² + dx² + (ΔR² + ΔG′² + ΔB²)/1600 + 邻居绿度/12`，其中 `i = max(0, G − max(R,B))` 是当前像素的绿度，`ΔG′ = G − 绿度 − 邻居G`。即偏好 **近、颜色接近、且不绿** 的内侧像素。

```js
const F = h >= 224 && Math.max(v, C, H) < 64, E = Math.max(0, n[M + 1] - Math.max(n[M], n[M + 2]));
if (F) { i > E + 6 && (x[m + 1] = Math.round(C - (i - E) * s)); continue; }      // 深色不透明像素：只压绿
if (!(h >= 250 && U >= 2 && i <= E + 12))
  for (let d = 0; d < 3; d++) x[m + d] = Math.round(n[m + d] + (n[M + d] - n[m + d]) * s)   // 整体向邻居色混合
```

- **深色像素**（alpha ≥ 224 且 `max(R,G,B) < 64`）：仅当自身绿度比邻居高 6 以上时，把 G 减去 `(绿度差) × strength`——这是“去绿边”的专用分支。
- **其余像素**：RGB 向选中的邻居色线性混合 `strength`（默认 80%）。**例外**：完全“干净”的像素（alpha ≥ 250、1 px 内有 ≥ 2 个相似邻居、且不比邻居绿 12 以上）保持不变，避免把正常轮廓一起糊掉。alpha 不变。

### 4.5 键色分支 `T(...)`（仅当设置含 `keyColor` 时）

一键处理的默认设置不含 `keyColor`，此分支只在其它调用方（图层/指定键色）传入 `b.keyColor` 时启用（`:99-102`）。逻辑（`:8-53`）：

- 跳过“不透明且很暗”的像素（`r >= 224 && Math.max(r,g,b) < 64`）。
- 候选邻居须：更靠内（`x[F] > x[s]`）、alpha ≥ 224、与当前像素之间 **无透明像素阻挡**（沿连线逐点采样，`:29-34`）、与键色距离 `≥ 48`（`L < 2304` 则跳过，防止再取到一个被污染的颜色）、当前像素在“键色→邻居色”直线附近（残差 `q > 1728` 跳过，且投影 `p < .98`）。
- 代价 `N = dy² + dx² + q/300`，取最小。
- 输出：`pixel` 风格直接拷贝邻居色；否则按溢色比例 `C = p` 混合并按 `H = 1 − D + D × C` 缩小 alpha。

### 4.6 分帧分条执行 `G(n, e, o, b, x)`

`95181743f1f5ca37__pixelCreationEdgeCleanup.js:138-160`：`n` = 源 canvas，`e` = 目标 canvas（必须不同：`throw new Error("Cleanup requires an unchanged source canvas")`），`o` = 布局 `{columns, rows, frameWidth, frameHeight, frameCount}`，校验 `columns × frameWidth === width && rows × frameHeight === height`（否则 `throw new Error("Invalid source layout")`）。**逐帧**处理（帧间互不影响），每帧按 `max(1, floor(65536 / frameWidth))` 行分条，读取时上下各多取 `D = 2 × radius + 4` 行作为上下文，写回时只写中间的有效行；每条之间 `setTimeout(0)` 让出主线程并检查 `signal`。

### 4.7 应用

对话框“应用”→ `ne(u.canvas, i.duration, e.signal, i.animationUrl)`（`b0ded30f31b917e8__PixelCreationEdgeCleanup.js:149`）= `creation-core.js` `Ll()` 重新编码 PNG + GIF（§10.4）。
## 5. 量化 / Quantize

UI：`pixelCreationQuantize`（`creation-core.js:5750` 提示：“设好参数后点击‘应用量化结果’才开始处理，打开窗口和调整参数不会计算预览。应用后同步更新序列图和 GIF，保持帧顺序、尺寸与播放时长。”）。算法 `7c5d6dbee251c87c__pixelCreationQuantize.js`（导出 `quantizePixelCreationCanvas`），对话框 `3e13a50e46fe5d4e__PixelCreationResultQuantize.js`，调色板库 `ae4ad8b07dd9f131__vendor-palette.js`（image-q 风格：`y` = build palette、`b` = apply palette、`s.PointContainer`）。

### 5.1 参数

默认（`2ffd552be7819e37__pixelCreationProcessingDefaults.js:7-11`）：`{ colors: 64, binaryAlpha: true, threshold: 128 }`。

| 参数 | 中文标签 | UI（`3e13a50e46fe5d4e__PixelCreationResultQuantize.js:103-144`） | 代码内 clamp |
|---|---|---|---|
| `colors` | 颜色数 | InputNumber 2–4096 | `Math.max(2, Math.min(4096, Math.round(i.colors)))` |
| `binaryAlpha` | （二值透明） | Checkbox | 关闭后保留原始 alpha |
| `threshold` | alpha 阈值 | Slider 0–255 步长 1，刻度 0/128/255；`binaryAlpha` 关闭时禁用 | — |

**没有抖动（dither）选项**：图像量化固定用 `"nearest"`（最近色，无抖动）。预设档位没有 8/16/32 色的快捷选项，只有自由数值。

### 5.2 流程 `x(t, i, a)`（`7c5d6dbee251c87c__pixelCreationQuantize.js:12-54`）

1. **alpha 归一化 `p(t, i)`**（`:9-11`）：

```js
for (let a = 0; a < t.length; a += 4)
  i.binaryAlpha && (t[a + 3] = t[a + 3] > 0 && t[a + 3] >= i.threshold ? 255 : 0),
  t[a + 3] === 0 && t.fill(0, a, a + 3);
```

   `binaryAlpha` 开启时：`0 < alpha 且 alpha ≥ threshold` → 255，否则 0；alpha 为 0 的像素 RGB 清零（避免透明区颜色进入调色板）。注意 alpha 恰好等于 threshold 时保留（`>=`）。

2. **采样**（`:17-35`）：分条（条高 `max(1, floor(32768 / width))`）读取整张 **序列图**（不是逐帧），均匀抽取最多 **65536** 个像素（`m = Math.min(65536, width × height)`，索引 `floor((u + .5) × f / m)`）作为调色板样本。

3. **生成调色板**（`:37-41`）：

```js
const g = y([s.PointContainer.fromImageData(new ImageData(w, m, 1))], {
  colors: Math.max(2, Math.min(4096, Math.round(i.colors))),
  colorDistanceFormula: "euclidean-bt709",
  paletteQuantization: "wuquant"
});
```

   `paletteQuantization: "wuquant"` = **Xiaolin Wu 色彩量化**（image-q 的 `WuQuant`，`ae4ad8b07dd9f131__vendor-palette.js:405` 注册表 `WuQuant: () => Y`），不是中位切分也不是 k-means；距离公式 `euclidean-bt709` = 按 BT.709 亮度加权的欧氏距离。样本为单行 `ImageData(w, m, 1)`。

4. **逐条回贴**（`:42-52`）：

```js
p(o.data, i);
const n = b(s.PointContainer.fromImageData(o), g, { colorDistanceFormula: "euclidean-bt709", imageQuantization: "nearest" }).toUint8Array();
for (let r = 3; r < n.length; r += 4) (i.binaryAlpha || o.data[r] === 0) && (n[r] = o.data[r]);
o.data.set(n), l.putImageData(o, 0, e)
```

   每像素映射到最近调色板色（`imageQuantization: "nearest"`，无抖动）；之后 **把 alpha 从量化前的数据写回**：`binaryAlpha` 开启时写回全部二值化后的 alpha，关闭时只写回原本为 0 的 alpha（半透明保留，不透明像素的 alpha 沿用库输出 255）。

### 5.3 透明处理结论

- 调色板 **不含透明条目**：透明像素在建板前 RGB 已清零且不参与距离（`p()` 先于采样）；输出透明度完全由第 4 步写回的 alpha 决定。
- `binaryAlpha: true`（默认）→ 序列图所有像素 alpha ∈ {0, 255}，与 GIF 兼容；`false` → 保留半透明，PNG 保留，GIF 在编码时仍按 §10.4 的 cutoff 二值化。

### 5.4 应用

对话框“应用量化结果”→ 先 `quantizePixelCreationCanvas(canvas, r, signal)`，再 `M(a, y, e.signal, w)`（`3e13a50e46fe5d4e__PixelCreationResultQuantize.js:63-64`）= `creation-core.js` `Ll()` 重新编码 PNG + GIF。
## 6. 缩放 / Scale

UI：`pixelCreationResultScale: "缩放"`（`creation-core.js:5710`）。对话框 `b035e61d7dd1ea9c__PixelCreationResultScale.js`，算法 `Pn` / `Ol` 在 `creation-core.js`。

### 6.1 UI

- 比例下拉（`b035e61d7dd1ea9c__PixelCreationResultScale.js:94-97`）：`options: [2, 3, 4, 5, 6, 8].map(e => ({ value: e, label: \`1/${e}\` }))`，默认 `useState(2)`（`:33` `c(2)`）。**只能整数缩小，没有放大**。
- 尺寸预览：`l = W(t, f)`（`:44`，`W` = `Pn(layout, ratio)`），显示“单帧尺寸: 原 → 新 px”“序列图尺寸: 原 → 新 px”（`:101-103`）。
- 提示原文（`creation-core.js:5723`）：“按当前成果逐帧硬边缩小，同步更新序列图和 GIF，保留透明背景、帧顺序和播放时长。不能整除时，单帧尺寸向下取整，最小为 1 像素。点击应用才会修改成果。”
- 应用：`A(u, d, f, e.signal, p)`（`:50`）= `Ol(sequenceUrl, duration, ratio, signal, animationUrl)`。

### 6.2 新布局 `Pn(e, t)`

`creation-core.js:7375-7382`：

```js
function Pn(e, t) {
  if (!Number.isInteger(t) || t < 2 || t > 8) throw new Error("Invalid scale divisor.");
  return { ...e, frameWidth: Math.max(1, Math.floor(e.frameWidth / t)), frameHeight: Math.max(1, Math.floor(e.frameHeight / t)) };
}
```

除数必须是 2–8 的整数；单帧宽高各自 **`floor` 向下取整，最小 1 px**；`columns / rows / frameCount / frameDelays` 原样保留，因此帧顺序、行列数、每帧时长都不变。

### 6.3 逐帧最近邻缩小 `Ol(e, t, i, r, a)`

`creation-core.js:7383-7415`：

```js
const s = Se(o.width, o.height, t, await Ye(a, r)),   // 原布局（含 GIF 逐帧延时）
  c = Pn(s, i);
l = document.createElement("canvas"), l.width = c.columns * c.frameWidth, l.height = c.rows * c.frameHeight;
const p = Ee(l);
p.imageSmoothingEnabled = !1;                         // 关键：关闭插值 = 最近邻硬边
for (let g = 0; g < c.frameCount; g++) {
  const m = Gt(s, g), x = Gt(c, g);
  p.drawImage(o, m.x, m.y, m.width, m.height, x.x, x.y, x.width, x.height)
}
const f = await Je(l, "image/png"),
  d = await Xe(p, c, Array.from({ length: c.frameCount }, (g, m) => m), c.frameDelays ?? Ve(t), r);
return { imageUrl: URL.createObjectURL(f), animationUrl: URL.createObjectURL(d) };
```

- **逐帧** `drawImage` 源矩形 = 原帧，目标矩形 = 新帧，`imageSmoothingEnabled = false` ⇒ 最近邻采样（非盒式平均，因此不会产生新的中间色，透明通道也被硬采样）。
- 没有任何颜色量化或 alpha 阈值处理；缩小后 alpha 仍可为半透明。
- GIF 同步：用 `Xe()` 从新 canvas 逐帧读取并重新编码，延时沿用原 GIF 的 `frameDelays`（没有 GIF 时用 `Ve(duration)` 默认延时，§2.4）。
- **不是模板块**：若 `frameWidth` 不能被除数整除，余数像素被丢弃（右侧/下方的余量不会被拉伸回去），单帧尺寸最小 `1×1`。
## 7. HSL

UI：`pixelCreationHsl: "色相变化"`（`creation-core.js:5556`），三个滑块 `色相 / 明度 / 饱和度`（`:5557-5559`）。全部逻辑在 `f7563371816f791d__PixelCreationResultHsl.js`。

### 7.1 参数

```js
const S = { hue: 0, lightness: 0, saturation: 0 };      // f7563371816f791d__PixelCreationResultHsl.js:22-26
```

| 参数 | 范围（`:162-163`） | 含义 |
|---|---|---|
| `hue` | −180 … +180 | 色相旋转（度） |
| `lightness` | −100 … +100 | 明度：负值变暗、正值变亮 |
| `saturation` | −100 … +100 | 饱和度：`f = max(0, 1 + saturation/100)`（−100 → 0 灰度） |

### 7.2 算法 `N(i, b)`（`:28-53`）

对整张 **序列图**（不是逐帧）的 RGBA 缓冲区原地处理；每 4 字节一个像素：

```js
const w = (b.hue % 360 + 360) % 360 / 60,        // 色相 → 六分区的 sector 数 (0..6)
  f = Math.max(0, 1 + b.saturation / 100),
  u = Math.max(-1, Math.min(1, b.lightness / 100));
if (!(!w && f === 1 && !u))                      // 三个值都是 0 → 整张图不动
  for (let r = 0; r < i.length; r += 4) {
    if (!i[r + 3]) continue;                     // 全透明像素跳过
    const o = i[r] / 255, s = i[r + 1] / 255, x = i[r + 2] / 255,
      l = Math.max(o, s, x), H = Math.min(o, s, x), h = l - H;
    let g = (l + H) / 2;                          // L
    const v = h ? Math.min(1, h / (1 - Math.abs(2 * g - 1)) * f) : 0;   // S（饱和度乘 f，上限 1）
    let a = h ? l === o ? (s - x) / h : l === s ? (x - o) / h + 2 : (o - s) / h + 4 : 0;   // H
    a = (a + w + 6) % 6, g = u < 0 ? g * (1 + u) : g + (1 - g) * u;     // 色相旋转；L 向 0/1 线性伸缩
    const c = (1 - Math.abs(2 * g - 1)) * v, m = c * (1 - Math.abs(a % 2 - 1)), p = g - c / 2, ...HSL→RGB
    i[r] = Math.round((R + p) * 255), i[r + 1] = Math.round((I + p) * 255), i[r + 2] = Math.round((P + p) * 255)
  }
```

- 标准 RGB → HSL → RGB 往返；色相按 sector 平移，饱和度是乘法 `S × f`（clamp 1），明度是 `L` 向黑/白两端线性拉伸。
- **alpha 通道 `i[r + 3]` 完全不读不写** → 半透明保持半透明，透明像素的 RGB 也不会被污染（跳过）。
- 没有逐帧差异：整张图作为一张位图统一处理（帧之间自然一致）。

### 7.3 预览与应用

- 预览（`:89-118`）：原图缩到最长边 ≤ 1024（`imageSmoothingEnabled = !1`），防抖 120 ms，输出“原图 / 预览”两张 PNG data URL。
- 应用（`:119-132`）：按原尺寸画 canvas → `E(e, s, t.signal)`（按 `floor(65536 / width)` 行分条 `getImageData`/`putImageData`，每条 `setTimeout(0)`）→ `k(e, w, t.signal, b)` = `creation-core.js` `Ll()` 重新编码 PNG + GIF（§10.4）。因此 GIF 的调色板会在 HSL 变换后的颜色上重新计算。
## 8. 一键处理 / One-click

UI 名称 `pixelCreationOneClick: "一键处理"`（`creation-core.js:5711`）。三个文件：

- `ace15b37bdf8422a__pixelCreationOneClick.js`：算法编排，导出 `T as detectPixelCreationBackground`、`N as processPixelCreationOneClick`。
- `2ffd552be7819e37__pixelCreationProcessingDefaults.js`：默认参数。
- `3566130f566d4419__pixelCreationAutoPostprocess.js`：新成果到达后的“自动后处理”包装，导出 `p as autoPostprocessPixelCreationResult`。

### 8.1 默认参数（`2ffd552be7819e37__pixelCreationProcessingDefaults.js:1-11`）

```js
const o = { tolerance: 35, smoothness: 34, spill: 75, erosion: 1 },   // 抠图 (D)
  s = { colors: 64, binaryAlpha: !0, threshold: 128 };               // 量化 (a)
```

边缘清理用 `95181743f1f5ca37__pixelCreationEdgeCleanup.js:1-6` 的 `u = { radius: 2, strength: 80, alphaCutoff: 24, removeIsolated: !0 }`（无 `keyColor`、无 `style`）。

### 8.2 流水线 `L(c, t, h, r, f)`（`ace15b37bdf8422a__pixelCreationOneClick.js:65-105`）

入参：`c` = 序列图 data URL，`t` = 动画 GIF data URL，`h` = duration，`r` = AbortSignal，`f` = 进度回调。**固定五步、参数不可调**，每步前先回调阶段名并 `setTimeout(0)` 让出主线程（`:67-69` `o = async a => { r.throwIfAborted(), f(a), await new Promise(n => setTimeout(n, 0)), r.throwIfAborted() }`）：

```js
await o("detect");
const a = await D(c, h, t);                       // ① ql() 解析帧布局
...
const w = T(e, a);                                //    T() 自动识别背景色
if (await o("matte"), w) {
  ...
  C(u.data, w, p.tolerance, p.smoothness, p.spill);   // ② chromaKey.q 色距键控 (35 / 34 / 75)
  l.putImageData(u, 0, s)
  ...
  b(e, Math.min(5, Math.round(p.erosion / 10)))       //    腐蚀：round(1/10)=0 → 实际不腐蚀
}
await o("edges");
const d = document.createElement("canvas");
return ..., await P(e, d, a, E, r), e.width = e.height = 0,     // ③ 边缘清理（默认 radius 2 / strength 80 / cutoff 24 / 去孤立点）
  await o("quantize"), await A(d, M, r),                       // ④ 量化（64 色 / 二值 alpha / 阈值 128）
  await o("encode"), await v(d, h, r, t)                       // ⑤ Ll() 重新编码 PNG + GIF
```

阶段名对应的 UI 文案（`creation-core.js:5712-5716`）：`detect`→“正在自动识别背景色…”、`matte`→“正在抠图…”、`edges`→“正在清理边缘杂色…”、`quantize`→“正在量化颜色…”、`encode`→“正在更新序列图和 GIF…”。

注意：**若 `T()` 返回 `null`（四条边都采不到不透明像素）则跳过抠图**，直接做边缘清理 + 量化；如果背景色识别错了（例如主体贴边），就会用错误的键色抠图。

### 8.3 自动识别背景色 `T(c, t)`（`:26-58`）

```js
if (!h || t.columns * t.frameWidth !== c.width || t.rows * t.frameHeight !== c.height)
  throw new Error("Invalid frame layout");
...
for (let o = 0; o < t.frameCount; o++) {
  const a = o % t.columns * t.frameWidth, n = Math.floor(o / t.columns) * t.frameHeight;
  f(h.getImageData(a, n, t.frameWidth, 1).data),                       // 帧顶行
  f(h.getImageData(a, n + t.frameHeight - 1, t.frameWidth, 1).data),   // 帧底行
  f(h.getImageData(a, n, 1, t.frameHeight).data),                      // 帧左列
  f(h.getImageData(a + t.frameWidth - 1, n, 1, t.frameHeight).data)    // 帧右列
}
const i = [...r.values()].sort((o, a) => a.count - o.count)[0];
return i ? [Math.round(i.r / i.count), Math.round(i.g / i.count), Math.round(i.b / i.count)] : null;
```

采样函数 `f(o)`（`:32-50`）：每条边最多均匀取 32 个点（`n = Math.min(32, a)`，索引 `floor(m × a / n)`），**跳过 alpha < 240 的像素**，按 5-6-5 量化（`r>>3<<10 | g>>3<<5 | b>>3`）分桶累计 RGB；最后取 **样本数最多的桶的平均色**。即“所有帧四条边上的众数颜色”，对透明背景 PNG 同样适用（透明点被忽略，若全是透明则返回 `null`）。

### 8.4 并发串行化

`N(...c)`（`:59-64`）用一条 Promise 链 `I` 串行化：`const t = I.then(() => (c[3].throwIfAborted(), L(...c))); return I = t.then(() => {}, () => {}), t`——多个一键处理请求会排队依次执行，前一个失败不影响后一个。

### 8.5 自动触发 `autoPostprocessPixelCreationResult`（`3566130f566d4419__pixelCreationAutoPostprocess.js:11-51`）

```js
if (!e.input?.skipCutout || e.input.autoPostprocess === !1 || e.result.image?.dataUrl || !e.result.originalImage?.dataUrl) return e;
```

即 **只有同时满足**：① 请求时勾选了“不返回抠图成果”（`skipCutout`），② 设置里 `autoPostprocess !== false`，③ 服务端没有返回处理图（`result.image.dataUrl` 为空），④ 有原始图 `result.originalImage.dataUrl` —— 才在客户端对 **原始序列图 + 原始 GIF** 跑一遍一键处理（`a(originalImage.dataUrl, originalAnimation?.dataUrl ?? "", duration, signal, onProgress)`），然后把结果写回：

```js
result: { ...e.result,
  image:     { dataUrl: s, mimeType: "image/png",     filename: "pixel-creation-sequence.png" },
  animation: { dataUrl: l, mimeType: "image/gif",     filename: "pixel-creation-animation.gif" } }
```

（blob URL 经 `fetch` → `FileReader.readAsDataURL` 转回 data URL，`finally` 里 `URL.revokeObjectURL`。）这就是“服务端不做抠图、由浏览器本地完成抠图”的替代路径：`originalImage/originalAnimation` 始终保留未处理版本。


---

## 9. 抽帧 / 循环 / 续接（“调节”面板与续接对话框）

### 9.1 入口与状态

成果工具栏“调节”按钮（`pixelCreationAdjustFrames` “调节”，`free-sequence.js:3490-3496`，`vo(T, q)`）打开帧调节面板（:3895-4162）。相关状态（:394-398）：

```js
[N, ki] = o(null),            // 当前成果布局 Se() 的结果
[Rr, vi] = o(""),             // 参与调节的序列图 URL
[Ai, Si] = o(),               // sourceAnimation：原 GIF 的 Uint8Array（有则可启用“新 GIF 算法”）
[U, Ti] = o([]),              // 已选帧（原始帧下标，升序）
[eo, to] = o("3:1"),          // 抽帧比例 "group:remove"
[It, Ei] = o(8),              // 每行图片数（列数）默认 8
[G, Pr] = o(null),            // 循环 { start, end, count }（已选帧下标空间）
...
// :398
gs = U.filter(e => e >= Kt.start && e <= Kt.end).length,  // 落在循环区间内的已选帧数
io = !!N && (Sn > 2048 || Ii * N.frameWidth > 32767 || no * N.frameHeight > 32767 ||
             Ii * no * N.frameWidth * N.frameHeight > 64e6),   // 输出过大 → 禁用
ao = Kt.start <= Kt.end && gs > 0 && !io,
[kr, oo] = o(1),              // 播放速率默认 1
[_i, lo] = o(!1),             // “使用新 GIF 算法（保留原色）”默认关
```

### 9.2 选帧

- 每帧一个按钮（`data-frame-index`），点击切换选中；按住左键拖动可批量选中/取消（`onPointerDown/Move/Up` :4030-4033）。提示文案 :3903：“点击或按住鼠标左键拖动选帧：从未选中帧开始可批量选中，从已选中帧开始可批量取消。预览自动更新，保持原始帧顺序。”
- “选择全部” / “清空选择”（:3917-3926）；计数 “已选择 {selected} / {total} 帧”。
- 选帧下标经 `kn()`（`creation-core.js:7271-7273`）去重、过滤越界并升序排列：

```js
function kn(e, t) {
  return [...new Set(e)].filter(i => Number.isInteger(i) && i >= 0 && i < t).sort((i, r) => i - r)
}
```

### 9.3 抽帧比例（“3 抽 1”）

下拉选项固定为 `[3,1] [2,1] [4,1] [3,2]`，默认 `"3:1"`（`free-sequence.js:3937-3948`）；点击“应用抽帧”执行 `pd(U, group, remove)` = `Rl()`：

```js
// creation-core.js:7275-7280
function Rl(e, t, i) {
  if (typeof e == "number" && (!Number.isInteger(e) || e < 0) || !Number.isInteger(t) || t < 2 ||
      !Number.isInteger(i) || i < 1 || i >= t) throw new Error("Invalid frame sampling ratio.");
  return (typeof e == "number" ? Array.from({ length: e }, (a, n) => n) : [...e])
         .filter((a, n) => n % t < t - i)
}
```

- 按**已选帧列表中的位置**分组，每组 `t` 帧去掉**最后** `i` 帧（`n % t < t - i` 保留）。
- 提示文案 :5686：“仅对当前已选帧分组，3 抽 1 表示每 3 帧去掉最后 1 帧，不会重新选中已取消的帧。”
- 只改变选帧集合，不重采样像素。

### 9.4 循环标记（起点 / 终点 / 次数）

- “循环帧”按钮默认 `{ start: U[0], end: U.at(-1), count: 2 }`（:3986-3990）；在帧格子上渲染可拖动的“起点/终点”手柄（`role="slider"`，支持方向键，:4078-4100），区间内帧加 `is-loop-range`。
- 归一化函数 `An(selected, loop)`（`creation-core.js:7282-7294`）：

```js
function An(e, t) {
  if (!t) return null;
  if (!Number.isInteger(t.start) || !Number.isInteger(t.end) || t.start < 0 || t.end < t.start ||
      !Number.isInteger(t.count) || t.count < 1 || t.count > 100) throw new Error("Invalid frame loop.");
  const i = e.findIndex(a => a >= t.start);
  if (i < 0 || e[i] > t.end || t.count === 1) return null;
  let r = i;
  for (; r < e.length && e[r] <= t.end;) r++;
  return { start: i, end: r - 1, count: t.count }     // 转成“已选帧列表下标空间”
}
```

- 次数范围 1–100，`count === 1` 视为不循环。提示文案 :（`pixelCreationFrameLoopHint`）：“通过播放代码循环区间内的已选帧，再继续后续帧。次数包含第一次播放，1 次表示不重复。PNG/GIF 只保存基础帧；下载 Godot 示例可还原循环效果。”
- 播放推进逻辑 `In()`（:7296-7307）：

```js
function In(e, t, i) {
  return i && e.index === i.end && e.loopPass < i.count - 1 ? { index: i.start, loopPass: e.loopPass + 1 }
       : e.index + 1 >= t ? { index: 0, loopPass: 0 }
       : { ...e, index: e.index + 1 }
}
```

**关键结论：循环只是“播放元数据”。** 导出的 PNG 序列图和 GIF 只含基础帧（每个已选帧一份），循环由网页预览或 Godot 示例的脚本在播放时执行（见 §10.4）。

### 9.5 每行图片数 / 播放速率

- 每行图片数（`pixelCreationFramesPerRow`）InputNumber 1–32，默认 8，改动会 `_r(!0)` 关闭调节面板后重算（:3962-3975）。
- 播放速率下拉 `[.25, .5, .75, 1, 1.5, 2]`（`creation-core.js:7730-7733`），仅影响 GIF 每帧延时（`at()`，见 §2.4），不丢帧/不补帧。

### 9.6 重新合成“调整后的成果”：`Nl()`

任何选帧/列数/速率/算法变化 → 180 ms 防抖（`free-sequence.js:740-764`）→ `dc(...)` = `Nl()`（`creation-core.js:7416-7455`）：

```js
const m = Math.min(g.length, Math.max(1, Math.min(32, Math.round(Number(a) || 1)))),  // 列数钳制 1–32 且不超过帧数
  x = Math.ceil(g.length / m);
if (g.length > 2048 || m * d.frameWidth > 32767 || x * d.frameHeight > 32767 ||
    m * x * d.frameWidth * d.frameHeight > 64e6) throw new Error("Too many output frames.");
// 序列图：按新列数逐帧 drawImage（imageSmoothingEnabled = false），toBlob("image/png")
// GIF：
const w = o && t ? new Blob([await Kr(t, g, n, l)], { type: "image/gif" })          // “新 GIF 算法”
                 : await Xe(y, d, g, d.frameDelays?.map(b => at(b, n)) ?? Ve(i, n), l, s);  // 默认：重新量化编码
```

- 输出上限：≤ 2048 帧、宽高 ≤ 32767 px、总像素 ≤ 64 M（UI 文案 `pixelCreationFrameLoopTooLarge` “序列图过大，请减少已选帧或调整每行图片数。”）。
- 产物 `{ imageUrl, animationUrl }`（object URL）存入 `se`（`co(i)`），面板下方给出“新序列图预览 / 新 GIF 预览”。
- 进度文案：“正在生成调节预览 {percent}% · 可继续选择帧”。

### 9.7 “使用新 GIF 算法（保留原色）”：`Kr()`

复选框（`free-sequence.js:3993-3999`）仅当存在源 GIF 字节（`Ai`）时可用。实现 `Kr(gifBytes, selected, rate, signal)`（`creation-core.js:238-312`）分三条路径：

1. **全选 + 速率 1×**：原样返回原 GIF 字节（零重编码）。
2. **全选 + 速率 ≠ 1×**：复制原字节，仅改写每帧图形控制扩展里的延时段（`delayOffset`），没有 GCE 的帧插入 `33, 249, 4, 0, lo, hi, 0, 0`（:245-258）。
3. **部分选帧**：用 omggif（`je.parseGIF` / `je.decompressFrame`）逐帧解码并按 disposal 2/3 合成（:279-308），单帧画布 > 16 M px 报 “GIF 单帧尺寸过大，无法在浏览器中安全处理。”；对每个选中帧用 `$r()`（:215-237）把合成后的 RGBA **精确**转成索引色（唯一色 ≤ 256，预留一个透明槽），再以 gifenc 写出：

```js
d.writeFrame(b.indexed, n.width, n.height, {
  palette: b.palette,
  transparent: b.transparentIndex >= 0,
  transparentIndex: Math.max(0, b.transparentIndex),
  dispose: 2,
  repeat: n.repeat,
  delay: at(n.frames[w].delay, l)
})
```

失败条件（不量化，所以叫“保留原色”）：某帧叠加后 > 256 色 → “该 GIF 的叠加帧超过 256 色，无法无损删帧；请保留全部帧，仅调整排列或速度。”；同一 GIF 内既有“满 256 色不透明帧”又有“透明帧” → “该 GIF 含满 256 色不透明帧及透明帧，无法无损删帧…”（:299）。

默认算法（未勾选）则走 `Xe()` → `bn()`：alpha ≥ 128 二值化 + 调色板量化（见 §10.3）。

### 9.8 续接（`PixelCreationContinue.js`，`da40197139924cfc__`）

“续接”按钮（`free-sequence.js:3519-3522`，需至少一个成果有抠图版或原背景版）打开对话框，列出所有成果（“成果 N”），可切换“抠图版 / 原背景版”，从**任一成果**中选一帧作为新的参考图：

- 提示文案：“选择任意成果中的一帧作为新的参考图。载入后可调整参考图和提示词，再点击开始创造。”
- 选定后调用 `Gl(sourceUrl, duration, frameIndex, layout)`（`b2` 导出）把该帧从序列图裁出，生成名为 `continuation-frame-<index+1>.png` 的 `File`，再经 `Or(file, !0)` 载入参考图流程（与上传图片同一路径，会走 §1.2 的去背/留白）。
- 它不是像素级后处理，而是“把某帧当作下一轮生成的参考图”；失败文案 “无法读取所选帧，请重新选择成果后重试。”


---

## 10. 导出

### 10.1 成果工具栏（`free-sequence.js:3462-3542`）

| 按钮 | 行为 | 文件名 |
|---|---|---|
| 切换到原背景版 / 抠图版（`Ds()` :1782-1783） | 在 `originalImage`/`image` 两套资源间切换视图（`Na` = `"original"` / `"cutout"`） | — |
| 发送到缓存框（`To([...])` :3474-3488） | 把 4 个资源（抠图序列图、抠图 GIF、原背景序列图、原背景 GIF）推入左上角“缓存框”暂存 | 各资源的 `filename` |
| 调节（:3490-3496） | 打开 §9 的帧调节面板 | — |
| 下载抠图版 GIF / 原背景 GIF（:3497-3503） | `Ur(q, zo, !0)`：第三参为 true 且有序列图 → **从序列图重新编码 GIF**（`ml` = `zl()`）；否则原样下载 | `zo` = 原背景 `pixel-creation-original-animation.gif` / 抠图 `pixel-creation-animation.gif`（:576、:1698） |
| 下载抠图版序列图 / 原背景序列图（:3504-3510） | `Ur(T, Bo)` → `ad` = `Sl()`：`fetch` → Blob → `<a download>`（流式进度），**不重编码** | `Bo` = `pixel-creation-original-sequence.png` / `pixel-creation-sequence.png` |
| 复制提示词 / 续接 / 免费换肤 / 命名导出 / 下载效果音 | 见各节 | `pixel-creation-sound-effects.mp3` |

`Ur(url, filename, repack = false)`（:1730-1760）：

```js
i && T ? h = await ml(T, X, q, a.signal, s) : h = await ad(e, a.signal, s)
// 之后 URL.createObjectURL(h) → <a download=filename> → 60 s 后 revokeObjectURL
```

`zl()`（`creation-core.js:7515-7534`）= “只重做 GIF”：取序列图位图 → `Se(width, height, duration, GIF 字节)` → 整图画到 canvas → `Xe(ctx, layout, [0..frameCount-1], frameDelays ?? Ve(duration))`，即**全部帧、原始布局、GIF 原始每帧延时**（速率 1×）重新编码。

### 10.2 调整后的成果下载（`free-sequence.js:4106-4144`）

- “下载新 GIF” → `Ur(se.animationUrl, "pixel-creation-selected.gif")`（直接下载 `Nl()` 已生成的 GIF blob，不再重编码）
- “下载新序列图” → `Ur(se.imageUrl, "pixel-creation-selected.png")`
- “发送到缓存框” → 两者一起入缓存框
- “下载示例” → Godot ZIP（见 §10.4）

### 10.3 默认 GIF 编码器 `bn()`（`creation-core.js:7113-7228`）

所有“从序列图重新生成 GIF”的路径（`Ll`、`zl`、`Nl` 默认分支、一键处理、抠图/边缘/量化/缩放/HSL 的输出）都经过 `bn({ width, height, frameCount, readFrame, delays, repeat = 0, alphaMode = "cutoff", signal, onProgress })`：

- **尺寸校验**：宽高 1–65535 的整数，否则 `Invalid animation dimensions.`；帧数据长度必须为 `w*h*4`。
- **Alpha**：默认 `cutoff` —— `alpha >= 128` 为不透明，否则全透明；`alphaMode === "dither"` 时用 8×8 Bayer 矩阵 `wn`（:7103）做有序抖动：`Cn(alpha, pixelIndex, width)` → `alpha * 64 >= (bayer[(y&7)*8 + (x&7)] + .5) * 255`（:7105-7110）。**没有半透明**。
- **调色板**：
  - 若所有帧的不透明像素唯一色数 ≤ 上限（有透明像素时 255，否则 256），直接用精确调色板（:7155-7161）；
  - 否则采样（rgb 5-6-5 分桶，最多 262144 个样本，:7163 起）送 gifenc `quantize(rgba, 255 | 256, { format: "rgb565" })`。
- **gifenc `quantize()`**（`vendor-gif-encoder.js:169-248`）：先按 `rgb565`（或 `rgb444` / `rgba4444`）分箱统计计数，再用**逐对合并**（反复合并“误差最小”的相邻颜色箱，计数取平方根加权，直到剩 `maxColors` 个）生成调色板；不是中位切分也不是 k-means。`applyPalette()`（:258-292）用 444/565 键的查找表做最近色映射。**无抖动选项**（Floyd–Steinberg 不存在）。
- **gifenc `writeFrame(indexed, w, h, opts)`**（:356-380）：

```js
let { transparent = !1, transparentIndex = 0, delay = 0, palette = null,
      repeat = 0, colorDepth = 8, dispose = -1 } = x;
...
const C = Math.round(u / 10);          // ms → 厘秒
at(n, b, C, s, p);                      // 写 GCE：transparent 时 disposal 默认 2（restore to background）
V >= 0 && lt(n, V);                     // repeat >= 0 → NETSCAPE2.0 循环扩展，0 = 无限循环
```

  LZW 最小码长 = `max(ceil(log2(palette.length)), 1)`（:397-403、:438-440）。`bn()` 的调用参数为 `{ palette（首帧）, delay, transparent: y, transparentIndex: 0, dispose: 2, repeat: n }`，`repeat` 默认 0（无限循环）。
- 输出格式固定 `GIF89a`；每 16 ms 让出一次事件循环并检查 `signal`（可取消）；进度 0–40% 统计像素，之后编码。

### 10.4 Godot 示例（`e169ac13b478536c__pixelCreationGodotExample.js`）

`createPixelCreationGodotExample({ image, layout, selectedFrames, columns, duration, playbackRate, loop })` 生成 ZIP（JSZip，`compression: "DEFLATE"`），文件名 `pixelwork-godot-example.zip`（`free-sequence.js:1838`），含 6 个文件：`sequence.png`（= 当前的调整后序列图原字节）、`animation.json`、`player.gd`、`project.godot`、`main.tscn`、`README.txt`。

配置（:87-111）：

```js
{
  format: "pixelwork-godot-animation",
  version: 1,
  texture: "sequence.png",
  frame_count: n.length,
  columns: a,                                   // 钳制 1–32
  rows: Math.ceil(n.length / a),
  frame_width: t.frameWidth,
  frame_height: t.frameHeight,
  source_frame_numbers: n.map(o => o + 1),      // 原图帧号（从 1 起）
  frame_delays_ms: n.map(o => t.frameDelays ? Math.max(20, c(t.frameDelays[o], i)) : d(s, i)),  // at() / Ve()
  loop: m(n, l)                                 // An()：{ start, end, count } 或 null
}
```

`player.gd` 全文（:16-85，逐字）：

```gdscript
extends Node2D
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
```

`project.godot`（:115-128）：`config_version=5`，`run/main_scene="res://main.tscn"`，窗口 800×600，`renderer/rendering_method="gl_compatibility"`，背景色 `Color(0.12, 0.14, 0.18, 1)`。`main.tscn`（:129-141）：`Node2D "AnimationDemo"`（挂 `player.gd`）+ 子节点 `Sprite2D` + `Label "Help"`（“Space: pause / play     R: restart”）。`README.txt`（:142-167）的关键说明（原文）：

> 3. sequence.png 与“下载新序列图”相同，每个已选帧只有一份。
> 循环实现：player.gd 使用帧游标和循环计数器在区间末尾跳回起始位置，达到次数后继续后续帧。循环次数包含第一次播放。整段动画播放完毕后重新开始，循环计数也会重置。未选择的原始帧不在图片中，循环不会把它们补回来。
> animation.json 中 columns / rows 为图片列数 / 行数，frame_count 为有效基础帧数。source_frame_numbers 对应原图从 1 开始的帧号。loop.start / loop.end 对应导出图片从 0 开始的帧索引，含起止位置；loop=null 表示不重复片段。frame_delays_ms 保留当前播放速率下每帧的时长，单位为毫秒。**PNG / GIF 只保存基础帧；局部循环由网页预览与 Godot 脚本执行，不向文件追加重复帧。**

### 10.5 命名导出（`e78c41cd7ad51696__PixelCreationNamedExport.js`）

“命名导出”对话框（`free-sequence.js:3523-3534`）输入“动作名称”，输出 **`<动作名>.png` + `<动作名>.json`**（Aseprite 兼容的 TexturePacker/hash JSON）：

- 名称校验 `b(e)`（:25-28）：trim 后长度 1–80，不含 `<>:"/\|?*` 与控制字符，不以 `.` 或空格结尾，不得是 `con|prn|aux|nul|com1-9|lpt1-9`（含带扩展名）。
- 布局来自 `T(sequenceUrl, duration, animationUrl)` = `qt()`（`Se()` 规则）；校验 `frameCount ≤ columns × rows`。
- JSON 结构 `z(name, layout, defaultDelay)`（:30-86）：

```js
{
  frames: Array.from({ length: frameCount }, (m, l) => ({
    filename: `${name}_${String(l).padStart(3, "0")}`,       // 例：idle_000（只是逻辑帧名，不切图）
    frame: { x, y, w: frameWidth, h: frameHeight },            // D(layout, l) = 帧矩形
    rotated: false, trimmed: false,
    spriteSourceSize: { x: 0, y: 0, w: frameWidth, h: frameHeight },
    sourceSize: { w: frameWidth, h: frameHeight },
    duration: layout.frameDelays?.[l] ?? defaultDelay          // Ve(duration)，毫秒
  })),
  meta: {
    app: "FrameRonin", version: "1", image: `${name}.png`, format: "RGBA8888",
    size: { w: columns * frameWidth, h: rows * frameHeight }, scale: "1",
    frameTags: [{ name, from: 0, to: frameCount - 1, direction: "forward" }]
  }
}
```

- 若序列图 blob 不是 `image/png`，先经 canvas `toBlob("image/png")` 转成 PNG（:92-103）。JSON 以 2 空格缩进、`application/json;charset=utf-8` 输出。提示：“导出当前显示的序列图及同名 JSON，包含动作名、图片文件名、每帧切分坐标和播放时长（毫秒）。请将两个文件放在同一目录。”

### 10.6 其它出口

- **发送到单图调整 Pro**（`pixelCreationSendToSheetPro` “发送到单图调整pro”，`free-sequence.js:3600-3607`、`Ms()` :1761-1781）：`ld(T, X, q)` = `qt()` 得到 `{ blob, layout }`，以 `File([blob], 当前序列图文件名, { type: "image/png" })` + `columns / rows` 交给 `RoninProSheetPro`（`175813613b23f9aa__`）。该模块内（仅 skim）：未给行列时默认 `columns ?? 8, rows ?? 4`（:1795）；输入模式含 `transparent`（透明棋盘格预览 :1409-1410、:3300）；导出 `<name>_frames.zip`（逐帧 PNG，:2071）与 `<name>_frames.gif`（:2367；gifenc `quantize(..., 255, { format: "rgba4444", oneBitAlpha: 128, clearAlpha: true, clearAlphaThreshold: 128 })` :2348，`writeFrame(..., { palette, delay, transparent: true, transparentIndex })` :2359，即 **alpha ≥ 128 二值化、每帧 255 色 + 1 透明色**）。它属于另一个工具页，不在本文详述。
- **免费换肤**（`Us()` :1698-1729）：把成果 GIF（或由序列图临时编码的 GIF）经 `od()` 校验后作为“GIF 参考”重新进入生成流程，不是导出。
- **付费记录取回 ZIP**（`Si()`，`creation-core.js:9903-9930`）：把某任务 `result` 下所有 dataURL 资源（正则 `^data:image/(png|gif|jpeg);base64,`）按各自 `filename` 打包为 `<taskId>.zip`（JSZip，`compression: "STORE"`）。这是**服务端成果的原样打包**，不含客户端后处理结果。


---

## 11. 归档（本地存储与“导出本地”）

所有归档都在浏览器本地（IndexedDB + localStorage），没有上传回服务端的逻辑。

### 11.1 IndexedDB：`frameronin-pixel-creation-results`（版本 2）

打开逻辑 `Oe()`（`creation-core.js:4810-4821`）：

```js
const i = indexedDB.open("frameronin-pixel-creation-results", 2);
i.onupgradeneeded = () => {
  for (const r of ["results", "drafts", "inputs"]) i.result.objectStoreNames.contains(r) || i.result.createObjectStore(r, { keyPath: "id" })
}, i.onsuccess = () => { i.result.onversionchange = () => i.result.close(), e(i.result) }
```

三个对象仓，主键都是 `id`：

| 仓 | 内容 | 写入 | 读取 |
|---|---|---|---|
| `results` | 一条完整成果记录 | `cr(e)`：`put(result)` 的同时删除同 id 的 `inputs`（`creation-core.js:4834-4845`，事务 `["results","inputs"]`）；导入时 `fl()`（:4846-4867）按 id 去重后批量 `put` | `dn(id)`（:4905-4907）取单条；`un(id)`（:4908-4910）判断存在；`pl()`（:4794-4809）游标遍历全部并按 `createdAt` 升序返回**摘要** |
| `drafts` | 表单草稿，固定键 `id = "latest"` | `gl(entry)`（:4893-4901），串行化（promise 链 `ct`）；在 `free-sequence.js:1607` 与 `:1636` 调用 | `xl()`（:4902-4904） |
| `inputs` | 尚未生成成功的输入（参考图 Blob 等） | `ml(id, input)`（:4868-4873）；失败时也保留 | `cn(id)`（:4874-4876）返回 `.input` |

通用事务封装 `Ne(mode, fn, store = "results")`（:4822-4833）；`hl()`（:4878-4891）一次事务清空三个仓。删除单条 `wl(id)`（:4911-4921，同时删 `results` 与 `inputs`）。

**摘要记录** `sr(e)`（:4781-4793）：

```js
{ id, createdAt, prompt, duration, backgroundColor, billing, deliveryDigest,
  hasCutout: !!e.result.image?.dataUrl, hasOriginal: !!e.result.originalImage?.dataUrl }
```

**完整记录**结构（由归档模块的校验函数 `$e()` 反推，`0bfdd5261967e86f__PixelCreationArchivedResults.js:99-131`）：

```js
{
  id: string(非空, ≤512), createdAt: number, duration ∈ Oe 集合, backgroundColor: string,
  prompt?: string,
  result: {
    image? / animation? / originalImage? / originalAnimation?: { dataUrl?: "data:image/(png|jpeg|webp|gif);base64,…", filename?, mimeType? },
    audio?: { dataUrl: "data:audio/mpeg;base64,…", filename? },
    motionGif?: { image: dataUrl }, additionalReferences?: [{ image: dataUrl }]
    // 四个图片资源至少一个带 dataUrl，否则视为无效
  },
  input?: { version: 1, prompt: string,
            gifFreePrompt? / gifModularPrompt?: string(≤ 8000),
            edgeExpansion: {}, referenceOptions: {}, endSubjectPosition: {},
            reference? / endReference?: { blob: Blob, name, lastModified },
            preparedReference? / preparedEndReference?: { dataUrl } }
}
```

其中 `Oe = new Set(["astra-90", "astra-126", "astra-156", "astra-192", "half-second", "one-second", "one-half-seconds", "two-seconds"])`（:36），即导入时只接受这 8 种时长。

**缓存回退**：IndexedDB 写入失败时，组件用内存 `Map`（`je.current`）兜底并提示 `pixelCreationCacheFailed`（`free-sequence.js:1609`）；读取为 `Po = id => je.current.get(id) ?? ia(id)`（:578）。页面“清模块缓存”调用 `js()` → `Fc()`（清三个仓）后 reload（:1845-1850）。

### 11.2 其它本地库

| 库 / 键 | 内容 | 位置 |
|---|---|---|
| IndexedDB `frameronin-pixel-result-transfers` v1，仓 `parts`（keyPath `id`，记录含 `blob`、`updatedAt`） | files-v1 分段下载的断点续传片段 | `creation-core.js:3722-3772` |
| IndexedDB `frameronin-pixel-creation-prompts` v1，仓 `prompts`（keyPath `prompt`） | 提示词库 | `creation-core.js:8022-8040` |
| localStorage `frameronin_pixel_creation_prompt` | 上次提示词 | `free-sequence.js:176` |
| localStorage `frameronin_pixel_creation_preview_background_mode` | 预览背景模式（棋盘格/纯色） | `free-sequence.js:177` |
| localStorage `frameronin_pixel_creation_preview_background_color` | 预览背景颜色 | `free-sequence.js:178` |

### 11.3 归档对话框 UI（`0bfdd5261967e86f__PixelCreationArchivedResults.js`）

- 每页 `H = 12` 条（:171），分页显示；缩略图取 `Te(t)`（:173-179）：参考图 = `input.preparedReference.dataUrl`，序列图 = `result.image.dataUrl || result.originalImage.dataUrl`，动图 = `result.animation.dataUrl || result.originalAnimation.dataUrl`。
- 支持：搜索提示词/任务 id、按最新/最旧排序、载入成果（回到表单）、删除单条、导入备份、导出本地。
- 仅“已有下载的成果”可导出：导出时逐条调用读取器 `O(d)`，取不到就抛 `"Saved result unavailable"`（:46）。

### 11.4 “导出本地”格式

导出函数 `Ee(results, reader, onProgress)`（:41-97），JSZip 打成一个 ZIP：

```
pixelwork-results-<ISO 时间，":" 与 "." 换成 "-">.zip
├── manifest.json
└── results/
    ├── 1.json
    ├── 2.json …
    └── assets/<成果序号>/<1,2,3…>.png|jpeg|webp|gif|mp3|bin
```

- 文件名（:372）：`` `pixelwork-results-${new Date().toISOString().replace(/[:.]/g,"-")}.zip` ``，`<a download>` 触发，60 s 后 `revokeObjectURL`。
- `manifest.json`（:84-88）：

```js
{ format: "pixelwork-free-sequence-results", version: 1, exportedAt: Date.now(), results: ["results/1.json", "results/2.json", …] }
```

- 每个 `results/N.json` = 完整成果记录的 JSON，其中**所有内嵌资源被外置**为引用对象（递归遍历 :49-80）：

```js
// Blob（参考图原图）
{ $pixelCreationAsset: "assets/1/1.bin", kind: "blob", mime: blob.type }
// dataURL 图片 / 音频（同一个 dataURL 只存一份，按内容去重 N = new Map）
{ $pixelCreationAsset: "assets/1/2.png", kind: "image" | "audio", mime: "image/png" | "audio/mpeg" }
```

  接受的 dataURL 正则：`D = /^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=\r\n]+$/i`，`K = /^data:audio\/mpeg;base64,…$/i`（:34-35）。
- ZIP 参数：`compression: "DEFLATE"`，`compressionOptions: { level: 1 }`，`streamFiles: true`（:89-96）——快速压缩、流式写出，适合大体积。

### 11.5 导入

`Le(file, onProgress)`（:132-170）：

1. `JSZip.loadAsync` → 读 `manifest.json`；校验 `format === "pixelwork-free-sequence-results"`、`version === 1`、`results` 为非空、无重复的 `results/\d+.json` 路径。
2. 逐个读 `results/N.json`，递归还原 `{$pixelCreationAsset, kind, mime}`：`kind: "blob"` → `new Blob([arraybuffer], { type })`；`image`/`audio` → 还原为 `data:<mime>;base64,…`。
3. 安全/合法性校验：嵌套深度 `> 30` 报错；键名为 `__proto__` / `constructor` / `prototype` 报错；资源路径须匹配 `^assets\/\d+\/\d+\.(?:[a-z]+|mp3)$`；最后过 `$e()` 结构校验。
4. 包内 id 重复 → 报错；与库中已有 id 重复的记录**跳过**（`fl()` 去重合并）。
5. 任何错误统一为 `Invalid Pixelwork result backup`（`g()`，:38-40）。

**注意：导出的只是服务端成果记录。** 客户端后处理产物（抠图/边缘清理/量化/缩放/HSL/一键处理/调节后的序列图与 GIF）只存在于内存 object URL，除非用户另行下载，否则不会进入归档。


---

## 12. 关键常量与阈值汇总表

> “位置”均指资料包 `source/pretty/` 下的 beautify 文件。标“服务端”的项表示参数由客户端发出、效果在服务端实现，客户端代码中无对应算法。

### 12.1 请求参数（服务端处理）

| 参数 | 取值 / 范围 | 默认 | 位置 | 备注 |
|---|---|---|---|---|
| `backgroundColor` | `white #ffffff` `green #00ff00` `blue #0000ff` `purple #800080` `magenta #ff00ff` `cyan #00ffff` `black #000000` `gray #808080` `red #ff0000` `yellow #ffff00`，或自定义 `#rrggbb` | `"white"` | `free-sequence.js:193-204`, `:286`, `:2603-2628` | 色表 `Qr` |
| `shrink`（收缩） | 整数 0–16 | 0 | `free-sequence.js:3122-3132`, `:181-192` | 钳制 `Math.max(0, Math.min(16, Math.round(v \|\| 0)))`；付费档位输入框禁用 |
| `traditionalBackgroundRemoval`（传统去背） | bool | `false` | `free-sequence.js:300`, `:3116-3121` | `quality ∈ {custom, astra, optus, optuslite, optusspark, fable, mythos}` 时恒为 `false`（`Jt()` `creation-core.js:4214`）；仅 low/medium/high 可开 |
| `skipCutout`（不返回抠图成果） | bool，仅 `offer.skipCutoutVersion === "original-only-v1"` 时显示 | `false` | `free-sequence.js:252`, `:3227-3231` | 为 true 时触发客户端自动后处理（§8.5） |
| `edgeProtection`（硬边保护） | `"off"` / `"light"` / `"strong"` | `"strong"` | `free-sequence.js:300`, `:3176-3195` | |
| `pixelGridAlign`（像素网格对齐） | bool | `true` | `free-sequence.js:300`, `:3170-3175` | |
| `internalBackgroundMinPixels`（内部背景最小像素） | 整数 0–1000000 | 20 | `free-sequence.js:2573-2600`；`Io` `creation-core.js:10410` | 先用于参考图本地抠图，再原样发给服务端 |
| `generateAudio`（添加效果音） | bool | `false` | `free-sequence.js:252`, `:3244-3249` | 返回 `result.audio`（`audio/mpeg`） |
| 成果保留 | 12 小时 | — | zh 文案 `creation-core.js:5481` | 客户端收到后立即写 IndexedDB |

参考图本地预处理（§1.2，`ns()` `creation-core.js:10420-10492`）：默认 `backgroundColor: "#ffffff"`、`internalBackgroundMinPixels: 20`；键色采样沿四条边（上下边每 `max(1, floor(w/80))` 列、左右边每 `max(1, floor(h/40))` 行），忽略 alpha < 128，按 4-4-4 位分桶取众数桶均值，无采样回退 `[255,255,255]`（`To()` :10544-10559）。

### 12.2 帧布局与延时

| 项 | 值 | 位置 |
|---|---|---|
| 列数 | `astra-*` 时长 = 12，其余 = 6 | `creation-core.js:7539` |
| 行数 | `ceil(frameCount / columns)` | `creation-core.js:7540` |
| 网格校验 | 宽 % 列 = 0、高 % 行 = 0；有 GIF 时单帧尺寸 = GIF 逻辑屏尺寸；否则 `Pixel Creation result has an invalid frame grid.` | `creation-core.js:7541` |
| 帧数表 `dr` / 总时长 `vn` | half-second 6 帧/500 ms；one-second 24/1000；one-half-seconds 36/1500；two-seconds 54/2000；astra-90 90/3333；astra-126 126/4667；astra-156 156/5778；astra-192 192/7111 | `creation-core.js:7229-7246`（`dr` :7229，`vn` :7239） |
| 计费权重 `At` | astra-90 18、astra-126 25、astra-156 30、astra-192 35、half-second 1、one-second 1、one-half-seconds 2、two-seconds 3（**不是帧数**） | `creation-core.js:4248-4257` |
| 默认每帧延时（无 GIF） | `Ve(duration, rate = 1)`：`round(vn / dr)` ms：83 / 42 / 42 / 37 / 37 / 37 / 37 / 37 | `creation-core.js:7266-7269` |
| GIF 延时解析 | GCE 延时 × 10 ms | `jt()` `creation-core.js:155-208` |
| 速率 → 延时 `at(delay, rate)` | rate 钳制 0.25–2；`Math.min(655350, Math.max(20, Math.round(delay / rate / 10) * 10))` ms | `creation-core.js:210-213` |
| 写入 GIF | `Math.round(ms / 10)` 厘秒 | `vendor-gif-encoder.js:376` |
| 帧序 | 行优先（左→右、上→下） | — |

### 12.3 抠图

| 算法 | 常量 / 阈值 | 位置 |
|---|---|---|
| 色度键控（普通去背） | `tolerance` 35（0–100，步长 5；**单位 = 0–255 RGB 距离**，硬阈值 `f = tolerance`） | `chromaKey.js:1-32`；默认 `pixelCreationProcessingDefaults.js:1-6` |
| | `smoothness` 34（0–100）→ 软边带宽 `x = 50 + smoothness × 1.2`（50–170） | `chromaKey.js` |
| | alpha 因子：`I ≤ tolerance` → 0；`tolerance < I < tolerance + x` → `(I − f) / x`；否则 1 | 同上 |
| | `spill` 75（0–100）：`K = min(1, spill × (1.2 − 0.4M))`；仅 `spill > 0 && m > 0` | `chromaKey.js:12-29` |
| | `erosion` 1（0–100，步长 5）→ 迭代 `min(5, round(erosion / 10))`；每次对 alpha 做 3×3 最小值滤波（8 邻域） | `chromaKey.js:43-67` |
| 绿幕去背（保留光晕） | 绿像素判定 `G ≥ 40 && max(R,B) ≤ 0.2 × G`；电平 `level ∈ [40, 255]`，否则 `Invalid green-screen frame.` | `PixelCreationResultMatte.js:91-113`, `:35-89` |
| | 采样：每帧每隔 4 行、列 `[0, 1, frameWidth−2, frameWidth−1]`；不透明边缘采样中绿像素不足一半 → `pixelCreationGreenGlowFailed` | `:91-113` |
| | 弱像素衰减 `u *= clamp((max(R,B) − 2) / 4)`（max(R,B) < 2 → alpha 0，≥ 6 不衰减） | `:35-89` |
| | 3×3 内有主体像素时 `u = clamp(1 − (G − max(R,B)) / level)`；反预乘 `G' = (G − (1−u) × level) / u`、`R' = R/u`、`B' = B/u` | 同上 |
| 特效抠图（光效/烟雾） | 默认 `{ model: "color", blackPoint: 0, whitePoint: 100, density: 1, despill: 0 }` | `PixelCreationResultMatte.js:145-151` |
| | 预设：黑底 `blackPoint 0 / colorTolerance 0 / model "black"`；非黑底 `blackPoint 1 / colorTolerance 3`；blue/green/magenta `despill 20` | `:154-163` |
| | 钳制：`density` 0.2–3、`colorTolerance` 0–20、`blackPoint` 0–20（步长 0.1）、`whitePoint` 50–100、`despill` 0–100 | `:355-359` |
| | 自动取色：最长边 ≤ 512、步长 `max(1, ceil(npix / 20000))`、仅 alpha ≥ 240、5-6-5 分桶取最大桶、需 `≥ max(8, 不透明样本 × 5%)`、取桶内中位数 | `:251-276` |
| | 底色符合性 `Me()`：蓝 `b > r+30 && b > g+20`；绿 `g > r+30 && g > b+20`；洋红 `r > g+25 && b > g+25`；白 `min > 210 && max − min < 25`；黑 `max < 32` | `:247-249` |
| 一键处理背景识别 | 每帧四条边各均匀取 ≤ 32 点、跳过 alpha < 240、5-6-5 分桶、取样本最多的桶的平均色；全透明 → `null`（跳过抠图） | `pixelCreationOneClick.js:26-58` |

**没有任何一条抠图路径做连通域/最小像素过滤**（绿幕模式除外：弱连通噪点清除）。PNG 保留半透明；GIF 一律按 alpha ≥ 128 二值化。

### 12.4 边缘清理

| 项 | 值 | 位置 |
|---|---|---|
| `radius` | 1–4 px，默认 2 | `pixelCreationEdgeCleanup.js:1-6`；UI `PixelCreationEdgeCleanup.js:193-243` |
| `strength` | 0–100 %，默认 80（`s = clamp(round(strength), 0, 100) / 100`；0 → 原样返回） | 同上 |
| `alphaCutoff` | 0–128，默认 24 | 同上 |
| `removeIsolated` | 默认 true | 同上 |
| 距离场 | 到最近全透明像素的 Chebyshev 距离，上限 `radius + 2`，两遍 8 邻域倒角变换；只处理 `alpha > 0 && dist ≤ radius` | `95181743f1f5ca37__pixelCreationEdgeCleanup.js:55-137`, `:94` |
| 孤立点 | 8 连通不透明像素数 ≤ 2（1–2 px） | `95181743f1f5ca37__pixelCreationEdgeCleanup.js:74-88` |
| 低 alpha / 孤立点处理 | alpha × `(1 − strength)`（默认 × 0.2）；`style === "pixel"` 时直接置 0；alpha 归零则 RGB 清零 | `95181743f1f5ca37__pixelCreationEdgeCleanup.js` 主循环 |
| “干净”像素豁免 | alpha ≥ 250、1 px 内有 ≥ 2 个相似邻居（RGB 平方距离 < 400，即 < 20）、且不比邻居绿 ≥ 12 | `95181743f1f5ca37__pixelCreationEdgeCleanup.js` 主循环 |
| 候选邻居（键色分支，仅传 `keyColor` 时启用） | 更靠内、alpha ≥ 224、连线无透明像素、与键色距离 ≥ 48（`L < 2304` 跳过）、残差 `q ≤ 1728`、投影 `p < .98` | `95181743f1f5ca37__pixelCreationEdgeCleanup.js:8-53` |
| 预览防抖 | 180 ms | `PixelCreationEdgeCleanup.js:113` |

### 12.5 量化

| 项 | 值 | 位置 |
|---|---|---|
| `colors` | 2–4096，默认 64 | `pixelCreationProcessingDefaults.js:7-11`；UI `PixelCreationResultQuantize.js` |
| `binaryAlpha` / `threshold` | 默认 `true` / 128；`alpha >= threshold` → 255，否则 0；alpha 0 的像素 RGB 清零 | `pixelCreationQuantize.js` |
| 调色板算法 | `paletteQuantization: "wuquant"`（Xiaolin Wu），距离 `euclidean-bt709` | `vendor-palette.js:405` |
| 映射 | `imageQuantization: "nearest"` —— **无抖动选项** | 同上 |
| 透明 | 调色板不含透明条目；量化后把原 alpha 写回 | 同上 |

### 12.6 缩放 / HSL

| 项 | 值 | 位置 |
|---|---|---|
| 缩放比例 | `1/2`（默认）、`1/3`、`1/4`、`1/5`、`1/6`、`1/8`；只能整数缩小 | `PixelCreationResultScale.js:33`, `:94-97` |
| 缩放算法 | 最近邻，`imageSmoothingEnabled = false`，尺寸 `max(1, floor(w / d)) × max(1, floor(h / d))` | `creation-core.js:7374-7414` |
| HSL `hue` | −180 … +180 | `PixelCreationResultHsl.js:22-26`, `:162-163` |
| HSL `lightness` | −100 … +100（`L` 向 0/1 线性伸缩） | 同上 |
| HSL `saturation` | −100 … +100（`S × max(0, 1 + s/100)`，上限 1） | 同上 |
| HSL alpha | 不读不写；全透明像素跳过；整张序列图统一处理 | `:28-53` |
| HSL 分条 | 每条 `floor(65536 / width)` 行；预览最长边 ≤ 1024、防抖 120 ms | `creation-core.js:7363-7372`；`:89-118` |

### 12.7 一键处理

| 步 | 名称 | 算法 | 参数 |
|---|---|---|---|
| ① | `detect` 正在自动识别背景色… | `ql()` 解析布局 + `T()` 边缘众数取色 | ≤ 32 点/边，alpha ≥ 240 |
| ② | `matte` 正在抠图… | 色度键控 + 腐蚀 | tolerance 35 / smoothness 34 / spill 75 / erosion 1 → `round(1/10) = 0` 次腐蚀（**实际不腐蚀**） |
| ③ | `edges` 正在清理边缘杂色… | 边缘清理 | radius 2 / strength 80 / alphaCutoff 24 / removeIsolated true |
| ④ | `quantize` 正在量化颜色… | Wu 量化 | colors 64 / binaryAlpha true / threshold 128 |
| ⑤ | `encode` 正在更新序列图和 GIF… | `Ll()` 重编码 PNG + GIF | alpha ≥ 128 |

（`ace15b37bdf8422a__pixelCreationOneClick.js:65-105`；参数不可调；自动触发条件见 §8.5。）

### 12.8 调节 / 导出

| 项 | 值 | 位置 |
|---|---|---|
| 抽帧比例 | `3:1`（默认）、`2:1`、`4:1`、`3:2` | `free-sequence.js:3937-3948`；`Rl()` `creation-core.js:7275-7280` |
| 每行图片数 | 1–32，默认 8；且 ≤ 帧数 | `free-sequence.js:394`, `:3962-3975`；`creation-core.js:7416-7455` |
| 循环 | `count` 1–100，默认 `{ start: 首帧, end: 末帧, count: 2 }`；`count === 1` = 不循环 | `free-sequence.js:3986-3990`；`An()` `creation-core.js:7282-7294` |
| 播放速率 | `0.25 / 0.5 / 0.75 / 1 / 1.5 / 2`，默认 1 | `creation-core.js:7730-7733` |
| 调节输出上限 | ≤ 2048 帧、宽高 ≤ 32767 px、总像素 ≤ 64 000 000 | `creation-core.js:7420-7423` |
| 防抖 | 180 ms | `free-sequence.js:740-764` |
| 新 GIF 算法（保留原色） | 单帧 ≤ 16 M px；每帧唯一色 ≤ 256；禁混用“256 色不透明帧 + 透明帧”；`dispose: 2`；`repeat` 沿用原 GIF | `creation-core.js:238-312` |
| 默认 GIF 编码 | alpha ≥ 128 不透明（`cutoff`）；唯一色 ≤ 256（有透明时 255）用精确调色板，否则 gifenc `quantize(…, 255 \| 256, { format: "rgb565" })`；`dispose: 2`；`repeat: 0`（无限循环）；`GIF89a`；尺寸 1–65535 | `creation-core.js:7113-7228`；`vendor-gif-encoder.js:169-248`, `:356-440` |
| gifenc 调色板算法 | rgb565/444 分箱 + 逐对合并（非中位切分、非 k-means）；**无抖动** | `vendor-gif-encoder.js:169-292` |
| Godot 示例 | 列数 1–32；帧延时 `max(20, at(delay, rate))` ms；`player.gd` 最小 0.02 s；窗口 800×600；`TEXTURE_FILTER_NEAREST` | `pixelCreationGodotExample.js:16-167` |
| 命名导出 | 名称 1–80 字符；禁 `<>:"/\|?*`、控制字符、保留设备名（`con prn aux nul com1-9 lpt1-9`）；帧名 `<name>_000…`；`meta.app = "FrameRonin"` | `PixelCreationNamedExport.js:25-86` |

### 12.9 归档

| 项 | 值 | 位置 |
|---|---|---|
| IndexedDB | `frameronin-pixel-creation-results` v2；仓 `results` / `drafts` / `inputs`；`keyPath: "id"`；草稿键 `"latest"` | `creation-core.js:4810-4821` |
| 其它库 | `frameronin-pixel-result-transfers` v1（`parts`）；`frameronin-pixel-creation-prompts` v1（`prompts`） | `creation-core.js:3722-3772`, `:8022-8040` |
| localStorage | `frameronin_pixel_creation_prompt`、`…_preview_background_mode`、`…_preview_background_color` | `free-sequence.js:176-178` |
| 备份格式 | `format: "pixelwork-free-sequence-results"`，`version: 1`；JSZip `DEFLATE level 1`，`streamFiles: true`；文件名 `pixelwork-results-<ISO>.zip` | `PixelCreationArchivedResults.js:33`, `:84-96`, `:372` |
| 导入限制 | 嵌套深度 ≤ 30；禁 `__proto__` / `constructor` / `prototype`；时长白名单 8 种；按 id 去重 | `:36`, `:132-170` |
| 归档列表 | 每页 12 条 | `:171` |
