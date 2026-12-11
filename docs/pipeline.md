# 自由序列（/pixel-creation）输入预处理与请求管线分析

> 分析对象：`source/pretty/creation-core.js`（下称 **core**）与 `source/pretty/free-sequence.js`（下称 **fs**），均为 beautify 后的远程 ES module。
> 不涉及提示词文本预处理与结果后处理算法（仅在与请求体交汇处引用）。
> 混淆名对照（fs 中别名 → core 原名）：`Vr`=ns（参考图预处理）、`cd`=as（超限压缩）、`dd`=is（jfif 修正）、`$n`（尾帧预处理，fs 内部）、`od`=ta（GIF 上传校验）、`Zc`=ll（提交）、`td`=an（轮询）、`nd`=sl（任务操作）、`ed`=ml（保存输入）、`gl`=cr（保存成果）、`rd`=Ft（回执）、`Xc`=es（自动中配线路）、`Jc`=ol（内部提示词）、`Gr`=nl（计价）、`na`=Jo（GIF 计价）、`Zo`=Yr（附加图数量校验）、`Qc`=Do（多图限额）、`Yc`=Qo（合计限额）、`mt`=Jt（仅付费档）、`jn`=ar（fable/mythos）、`fl`=Xt（optus 系）、`Nn`=Zr（支持 GIF 的档）、`il`=Xr（支持多图的档）、`pl`=Yt（档位尺寸）、`aa`=Xo（GIF 帧数→时长档）、`ea`=Yo（GIF 画布）、`Dc`=Zo（GIF 画布扩边）、`pl`=Yt、`la`=Co、`_c`=Xa（线路状态）、`Jo`=Jl（活动 id）、`lr`=z（ApiError）、`bl`（错误码→文案，fs:4273）、`Hr`（异常→文案，fs:4346）。

---

## 1. 整体时序（文字流程图）

```
[A. 选图]  fs:916 Or(file, asEndFrame=false)
  ├─ 类型校验 rs(file, [".png",".jpg",".jpeg",".jfif",".webp"])        core:10316  否则 "请选择 PNG、JPG 或 WebP 图片"
  ├─ is(file)：.jfif → File(type:"image/jpeg")                          core:10305
  ├─ as(file, quality, 15MB, askUser, switchLine)  超限判断              core:10349
  │     ├─ 未超限 → 原文件原样返回（不做任何重编码）
  │     ├─ 超限 → 弹窗 fs:871 "图片超限，请选择处理方式"
  │     │     ├─ "压缩并上传"：最长边等比缩到 ≤512（pixelated）→ canvas → PNG File
  │     │     └─ "切换到 Optus/Astra 并上传原图"：返回原文件，切换档位
  └─ ns(file, edgeExpansion, referenceOptions, endRef?, quality)        core:10420
        缩放倍数(×1/×2/×3 硬边) → 可选边缘泛洪去背 → 32 像素对齐画布 + 四周扩边 + 偏移
        → 背景色填充 → drawImage → toBlob("image/png") → FileReader data URL
  结果存入 state g(preparedReference) = {dataUrl,width,height,sourceWidth,sourceHeight,…,byteLength}

[B. 点击"开始创造"]  fs:1350 _s()
  1. 本地前置校验（fs:1356–1449）：Key、offer、冷却、仅付费档、后端版本标记、GIF/多图互斥、预设可用、FR4 模板…
  2. 任务管理器 re.current.begin(quality)（core:7063 Tl）→ AbortController
  3. 重新执行 ns() 生成最终 referenceImage / endReferenceImage（fs:1459）
     + Do()/Qo() 容量校验 + Yo() GIF 画布 + ja() L/H 校验 + 中配线路 768 限制
  4. expectedCampaignId = Jl(offer)（仅 free && eligible && active 时为 campaign.id）
  5. es()：high 档免费模式下若主线繁忙且中配线路可用 → 自动 fanBenefitLine=true
  6. 若勾选了"内部优化提示词"复选框（state `Yr`，fs:252/3251；任何提示词形态都生效，不限于 FR4）
     → POST /optimize-prompt {prompt: Xi(trimmed 原文), referenceMode: "gif"|"image", language}，
       返回 data.prompt 整段替换本次提交用的 prompt（fs:1503–1519，core:4475）；失败则不提交
  7. POST /partner/v1/pixel-create（core:4493）→ {id,status,queueAhead,cooldown,idleOnly,billing}
     ├─ 成功后 ml(taskId, input) 写 IDB "inputs"（fs:1562）
     └─ 若配置了下载加速域名且 id 形如 pc_<13位>_<…> → POST …/paid-history/{id}/prepare 登记 COS 提前上传（core:4076）
  8. an() 轮询 GET /partner/v1/jobs/{id}?statusOnly=1，每 2 s，上限 30 min（core:4576）
  9. succeeded：
     ├─ resultDelivery==="files-v1" 或 加速域名可用 → or(): /manifest → 分片 Range 下载 → SHA-256 校验 → data URL
     └─ 否则内联 result.*.dataUrl；缺失则再 GET /partner/v1/jobs/{id}
 10. cr() 写 IDB "results"（并删 "inputs"）→ Ft() POST …/receipt {digest}（core:4024）
 11. skipCutout && autoPostprocess → 本地"一键处理"（后处理，另见它文）
 12. "续接"（PixelCreationContinue）纯本地：从成果序列图裁一帧 → Or(blob, true) 作为新参考图，无网络请求

[C. 任务操作] 排队中（queued）可 POST /pixel-create/{id}/upgrade|cancel（core:4564）
```

---

## 2. 参考图预处理

### 2.1 入口与超限压缩（`as()` core:10349–10399，UI 在 fs:868–913 `Eo`）

- 大小常量：`$r = 15 * 1024 * 1024`（fs:175）；`pe = 32`（core:10320）；`zt = 16e6`（1600 万像素，core:10319）。
- 源图尺寸上限 `ht(w,h,quality)`（core:10327–10330）：`w <= Yt(q).sourceWidth`、`h <= Yt(q).sourceHeight`，custom 时 `w*h > 16e6` 抛 `Ue("image_limit")`。
- `as()` 判定逻辑：
  ```js
  const c = /* 尺寸超过 ht() 或 size > 15MB */;
  if (!c && e.size <= i) return e;              // 未超限：原文件直接进入 ns()
  const p = Math.min(1, 512 / Math.max(l, s)), f = Math.round(l*p), d = Math.round(s*p);  // 最长边 ≤ 512
  const g = (基础档 && 超尺寸) ? ko(...) : [];  // 可保留原图的付费线路
  ```
- 可切换线路 `ko()`（core:10332–10348）：只对 **optus / astra** 计算，`s = astra ? 1024 : 768`，候选宽 `p = max(32, ceil32(round(n*s/o)))`，需 `p <= 16384 && p*s <= 1152*768*(s/768)**2`。
- 压缩实现：
  ```js
  createImageBitmap(e, { resizeWidth: f, resizeHeight: d, resizeQuality: "pixelated" })
  ctx.imageSmoothingEnabled = false; ctx.drawImage(...);
  canvas.toBlob(..., "image/png")
  new File([blob], `${e.name.replace(/\.[^.]+$/, "") || "reference"}.png`, { type: "image/png", lastModified })
  ```
  → **重编码为 PNG（无损），无 JPEG 质量参数**；再校验 `ht(f,d,q)` 与 `blob.size > 15MB` → `Ue`。
- 弹窗文案：标题 `pixelCreationCompressUploadTitle`「图片超限，请选择处理方式」；提示「当前图片 {width}×{height} 像素，超过当前档位的分辨率限制或 15 MB 大小限制。可以等比压缩至 {targetWidth}×{targetHeight} 像素（最长边不超过 512）后上传，或取消上传。」；线路按钮「切换到 {Optus|Astra} 并上传原图（生成消耗 {count} 次）」（count = `nl(duration, line)`）；「压缩并上传」/「不压缩，取消上传」。
- 选择切线路时 `Vi(line)`（fs:914）：`ln(quality)`、`astraOrientation="default"`、**`paidMode=true`**、`fanBenefitLine=false`、`shrink=qn[line]`。

### 2.2 核心预处理 `ns(file, t = Ao, i, r, a)`（core:10420–10492；`Ao = {top:0,right:0,bottom:0,left:0}`，`Io = {removeBackground:true, backgroundTolerance:24, backgroundColor:"#ffffff", internalBackgroundMinPixels:20, offsetX:0, offsetY:0}` core:10400–10413）

1. **缩放倍数**「原图缩放倍数」`sourceScale ∈ {1,2,3}`（fs:1222–1241，UI `×1/×2/×3`）：`o = i?.sourceScale ?? 1`，非法则抛「参考图缩放倍数无效」；`l = n.width*o, s = n.height*o`；`ht(l,s,a)` + `n.width*n.height > zt` → 「参考图尺寸过大，请使用不超过 1600 万像素的图片」。
2. **去背选项来源**：`d = i ?? {...Io, removeBackground: !Po(data)}`（`Po()` core:10415：任一像素 alpha<255 即视为含透明）。fs:948 调用 `Vr(h, R, (isEndFrame || solidMode) ? v : undefined, …)`：**普通模式不传 options → 自动判断：图片没有透明通道则去背，自带透明则不去背**；纯色模式传 `{solidColor:false, removeBackground:false, customBackground:<是否#自定义色>, backgroundColor}`；尾帧/续接传 `{removeBackground:false}`。首次预处理后 `Hn()`（fs:4364）把结果中的 `removeBackground/backgroundTolerance/backgroundColor/internalBackgroundMinPixels/offsetX/offsetY/sourceScale` 回写到 `k.current`，生成时（fs:1459）以 `k.current` 作为 options 重新预处理。
3. **背景色**：`g = Mo(bgColor) ?? [255,255,255]`（`Mo` 仅接受 `/^#([0-9a-f]{6})$/i`，core:10509）；UI 颜色名→hex 见 fs:193–214（white `#ffffff`、green `#00ff00`、blue `#0000ff`、purple `#800080`、magenta `#ff00ff`、cyan `#00ffff`、black `#000000`、gray `#808080`、red `#ff0000`、yellow `#ffff00`）；容差 `m = clamp(tolerance, 0, 100)`；`x = clamp(minPixels, 0, 1e6)`。
4. **去背算法**（removeBackground 时）：`To()` 取边框采样主色（步长 `floor(w/80)`、`floor(h/40)`，4-bit 直方图分桶）；`Fo()` 从四边泛洪，`sqrt((Δr²+Δg²+Δb²)/3) <= tolerance` 的连通像素置透明；封闭区域不透明像素 `< minPixels` 的孔洞也置透明；`Ro()` 求不透明包围盒；无可见主体且非 solidColor → 「参考图中没有可见主体，请更换图片」。
5. **画布尺寸（32 对齐 + 扩边 + 尾帧匹配）**：
   ```js
   const _ = Ke(r?.height ?? s), w = Ke(r?.width ?? l);   // Ke = max(32, ceil(e/32)*32)；r = 尾帧预处理结果
   b = So(t, w, _)            // 四周扩边档位 ∈ [-24, 24]（每档 32px），否则「边缘调整档位必须是 -24～24 之间的整数」
   R,S = Fi(offsetX/Y)        // 主体偏移 clamp ±16384
   A = _ + (top+bottom)*32;  G = w + (left+right)*32;
   L = Yt(a);  if (G > L.canvasWidth || A > L.canvasHeight || a==="custom" && G*A > zt) throw Ue
   ```
6. **绘制**：canvas `G×A`；`fillStyle = Ri(g)` 先整幅填充背景色（**输出 PNG 为不透明纯色底，透明区域被 backgroundColor 填平**）；`imageSmoothingEnabled = false`；`I = floor((w-l)/2) + left*32 + R`，`F = floor((_-s)/2) + top*32 + S`（主体居中后再按扩边与偏移移动）；主体完全出画 → 「主体不能完全移出画布」；`drawImage(c, I, F, l, s)`（按 sourceScale 最近邻放大，首尾帧同步）。
7. **输出**：`wr(canvas)` = `toBlob(…, "image/png")`（失败抛「参考图 PNG 生成失败」core:10632）→ `qo(blob)` = `FileReader.readAsDataURL` → **`data:image/png;base64,…`**。返回：
   `{subjectBounds, customBackground, solidColor, dataUrl, width:G, height:A, sourceWidth:l, sourceHeight:s, sourceScale:o, edgeExpansion, removeBackground, backgroundTolerance, backgroundColor, internalBackgroundMinPixels, offsetX, offsetY, byteLength: blob.size}`。
8. fs 二次校验：`_.byteLength > $r(15MB)` → 「参考图处理失败，请减少扩边或更换图片」（`pixelCreationPreparedTooLarge`，fs:954/1065/1469）。

**未发现显式 EXIF 方向处理代码**（无 `imageOrientation`/EXIF 解析），尺寸来自 `createImageBitmap(file)` 默认行为。

### 2.3 档位尺寸表 `Yt(q)`（core:4168–4195）

| quality | sourceWidth | sourceHeight | canvasWidth | canvasHeight |
|---|---|---|---|---|
| `custom` | 16384 | 16384 | 16384 | 16384（且 `w*h ≤ 16e6`） |
| `fable` | 1280 | 1280 | 1280 | 1280 |
| `mythos` | 1536 | 1536 | 1536 | 1536 |
| `astra` / `optus` / `optuslite` / `optusspark`（及 legacy `true`） | 1080 | 1280 | 1088 | 1280 |
| `low` / `medium` / `high` / `sample` | 768 | 768 | 16384 | 768 |

### 2.4 Astra/Fable 横竖版 `astraOrientation`（`ja()` core:4153；UI `ts()` core:10246；fs:3082）

- 值：`"landscape"`（L）/ `"portrait"`（H）/ `"default"`（不发）。快捷键 `L` 切换（fs:294–299）。
- 校验：`r = portrait ? w : h`（短边），`a = portrait ? h : w`（长边）；要求整数、`≥32`、`%32===0`、**`a >= r && a <= r*2`（长宽比 ≤ 2:1）**。
- 文案：「横向参考图：1024×512 或 768×512。」「竖向参考图：512×1024 或 512×768。」「L 模式请使用横向参考图，画布宽高比不超过 2:1。」「H 模式请使用竖向参考图，画布宽高比不超过 2:1。」Fable：「横向扩展：画布宽高比不超过 2:1，最高支持 2 秒。」「竖向扩展：…最高支持 2 秒。」
- 仅 `quality ∈ {astra, fable}` 显示并发送（core:4519）；后端版本标记 `astraOrientationVersion==="lh-v1"`、`fableOrientationVersion==="l-v1"`、`fablePortraitVersion==="h-v1"`，否则生成前提示 `pixelCreationPricingPending`。

### 2.5 留白（扩边）与"一键加留白"

- 四周按钮每次 ±1 档 = **32 px**（fs:1302–1305 `Fo`：下限 `os()`（core:10623：`max(-24, 1 - ceil32(source)/32 - opposite)`），上限 24，且不超过 `Yt(m).canvasWidth/Height`）。
- 自动建议 `_l(preparedRef, endRef, quality, orientation, fanBenefitLine)`（core:6945）在 `Mi`（fs:434）计算，提示 `pixelPaddingRisk`「主体靠近{sides}边缘，动作展开时可能被裁掉。建议先增加四周留白。」、`pixelPaddingPreview`「一键扩为 {width} × {height}，保持角色像素大小，首尾帧同步。大幅动作仍需检查余白。」、`pixelPaddingLimit`「当前线路或画幅限制下无法直接加足留白。可换用更小的参考图，或手动调整画幅后检查预览。」。
- `pixelCreationTipsPadding`：「注意输入图片的大小，如果周边不留空，动作容易被裁，建议点击加号扩边」。

---

## 3. 尾帧 / 多图 / GIF 动作参考

### 3.1 尾帧 `endReferenceImage`

- 选择尾帧 `Io(file, keepOffset)`（fs:971–997）：同样走 `Eo()` 超限压缩；调用 `$n(endFile, mainPrepared, edgeExpansion, referenceOptions, endOffset, quality)`（fs:4390）：
  ```js
  const Ue = await Vr(d, j, {...Ae, solidColor:false, offsetX:ue.x, offsetY:ue.y},
                      { width: f.sourceWidth, height: f.sourceHeight }, t);  // 以主图 sourceWidth/Height 为画布基准
  if (Ue.byteLength > $r) throw new yl;   // image_limit
  ```
  → 尾帧画布与主图对齐（`Ke(sourceWidth)×Ke(sourceHeight)` + 相同扩边），`removeBackground` 继承主图结果（fs:949–952）。
- **互斥**：`Oe = I(gif 模式) || xe(多图模式)`；请求体仅当 `Se && !Oe` 才附带 `endReferenceImage`（fs:1459、1499、1526）。说明文案「尾帧不能与多图或 GIF 参考同时使用」。

### 3.2 多图模式 `referenceMode:"multiple"`（2～4 张）

- 开关条件（fs:2125）：`!g || c || p || H || !il(m) || offer.multiReferenceVersion !== "multi-4-plus1-v1" || (I && !vr)`；`Xr(m)`（core:316）= `["optus","optuslite","optusspark","astra","fable","mythos"]`；GIF 模式下另需 `gifMultiReferenceVersion === "gif-multi-plus1-v1"`。
- 辅助图预处理 `Jr(file)`（core:326–356）：
  ```js
  if (!["image/png","image/jpeg","image/webp"].includes(e.type) || e.size > 15*1024*1024) throw "pixelCreationMultiInvalid"
  const i = Math.min(1, 1536 / Math.max(t.width, t.height));         // 最长边 ≤ 1536
  r = Math.round(t.width*i), a = Math.round(t.height*i)
  canvas = ceil32(r) × ceil32(a); ctx.fillStyle = "#ffffff"; fillRect; imageSmoothingEnabled=false; drawImage(t,0,0,r,a)
  toBlob("image/png");  if (blob.size > 4*1024*1024) throw "pixelCreationMultiLimit"
  → { id: crypto.randomUUID(), name, image: dataURL("image/png"), width, height, byteLength, description: "" }
  ```
  → 辅助图**白底填平、无去背、PNG**。
- 数量校验 `Yr(q, n)`（core:318）：`n ∈ [0,3]`，`n>0` 需 `Xr(q)`；总容量 `Do(mainBytes, extras)`（core:323）：`1 ≤ extras.length ≤ 3` 且 `main + Σextras ≤ Wr = 14*1024*1024`。
- 文案：`pixelCreationMultiLimit`「请使用总计 2～4 张图；辅助图处理后每张不超过 4 MB，所有参考图合计不超过 14 MB。」；`pixelCreationMultiInvalid`「图片读取失败，请选择不超过 15 MB 的 PNG、JPEG 或 WebP 图片。」；`pixelCreationMultiPrice`「每次生成：基础 {base} 次 + 附加图片 {extra} 次；共 {count} 次生成，合计消耗 {total} 次。」；`pixelCreationMultiDescription`「用途说明，例如：用此武器替换角色原有武器」。
- 请求：`referenceMode:"multiple"`, `additionalReferenceImages: extras.map(({image, description}) => ({image, description}))`（core:4502–4505，fs:1527–1536）。计价 `Zo(m, extras.length)` = 每张 **+1**。

### 3.3 GIF 动作参考 `referenceMode:"gif"`

**上传校验 `ta(file)`（core:410–440）**：
```js
if (!e.size || e.size > Li /* 8*1024*1024 */) throw "pixelCreationGifInvalid";
TextDecoder 头必须是 "GIF87a"|"GIF89a"
je.parseGIF(buf); a = 含 image 的帧数; {width:n, height:o} = lsd
if (!n || !o || n > 1024 || o > 1024 || a < 2 || a > 240 || n*o*a > 32*1024*1024) throw "pixelCreationGifInvalid"
image = FileReader.readAsDataURL(new Blob([原始 ArrayBuffer], {type:"image/gif"}))   // ★ 原始字节，不重编码
→ { name, image:"data:image/gif;base64,…", width:n, height:o, frames:a, byteLength:e.size }
```
**结论：`motionGif` = 原始 GIF 字节的 data URL**（仅当用户在 UI 执行"一键适配画布/边缘 ±32"时才会被本地重编码，见 3.3.2）。客户端**不做采样、不改帧延时**；"均匀采样"由服务端完成，客户端只传帧数档 `duration`。文案 `pixelCreationGifHint`：「角色外观来自上方图片，动作来自 GIF。完整动作会均匀采样，暂不保留逐帧停留时间；可同时使用多图补充外观，不能使用尾帧。」

**档位自动匹配「上传时自动向上匹配」**（fs:2679–2684；`Xo(frames)` core:376–380）：
```js
const t = Math.min(e, Oi /* 56 */);
return t <= 22 ? "one-second" : t <= 39 ? "one-half-seconds" : "two-seconds";   // ≤22→24帧, 23–39→36帧, 40–56→54帧
```
仅在新上传文件时触发（`onChange(e, n)` 的 `n` 为 false；画布编辑后 `n=true` 不改档位）。`pixelCreationGifFrameMatch`：「GIF 共 {source} 帧；当前生成档为 {selected} 帧，上限 56 帧。上传时自动向上匹配，也可手动切换；返回补帧规则不变。」支持的档位 `Zr(q)`（core:360）= optus/optuslite/optusspark/astra/fable/mythos（文案「GIF 参考支持 Optus、Astra、Fable、Mythos 的 24／36／54 帧档。」，`pixelCreationGifTier`）。GIF 模式下时长下拉仅有 3 个基础档（fs:2972 `ll(m) && !I`）。

**默认 GIF 提示词** `pixelCreationGifDefaultPrompt`（core:5628，占位 `{frames}` = `min(gif.frames, 56)`、`{backgroundColor}`）：「## 主体定义\n<主体 1>：参考图 < 图片 1 > 目标角色。严格锁定角色为XXXXX\n< 图片 1 > 仅作为角色外观身份参考，不作为目标gif首帧。\n<gif 1>：原始gif，**仅取前 {frames} 帧作为动作、姿态、手脚运动、身体转向、动作节奏、停顿、镜头运动、切镜、变焦、构图透视的唯一主参考，禁止改动动作**。\n摘要：[动作迁移 + 参考生成] …100% 复刻原gif全部动作、运镜…背景颜色为{backgroundColor}…」（上传后 `nl(E, Tn(gif))` = `Wo()` core:372 仅替换其中色号）。

**GIF 画布尺寸**：`Yo(gif, preparedImage, gifUseImageSize)`（core:389）= `gifUseImageSize ? preparedImage : gif ? ceil32(gif.width)×ceil32(gif.height) : null`。UI「生成画布：跟随 GIF / 跟随主图」（`pixelCreationUseGifCanvas`/`pixelCreationUseMainCanvas`，"跟随主图"需 `offer.gifImageSizeVersion === "image-canvas-v1"`，fs:2673、fs:1402）。

**GIF 画布与主图对齐 `Zo(prepared, gifCanvas)`（core:565–590，版本 `gif-canvas-plus3-v4`）**：把主图画布扩到 GIF 画布大小，`left/right/top/bottom` 档位 `|…| > 24` 或主体大于画布 → `pixelCreationGifImageTooLarge`；并按主体包围盒重新居中偏移（`x = offsetX + floor((W - subjectW)/2) - left - (o.left - edgeExpansion.left)*32`）。仅 `gifReferenceVersion === "gif-canvas-plus3-v4"` 且基础档时长时启用（fs:413 `fo`），否则提示 `pixelCreationGifPending`。

**3.3.2 本地重编码（仅画布编辑）** `ra(gif, op)` → `ia(bytes, op)`（core:449–563）：
- `op.kind==="fit"`「一键适配画布」：遍历全部帧求非透明像素并集包围盒，扩到 32 的倍数并居中（`pixelCreationGifFitHint`「裁剪所有帧共有的透明外边缘，补透明边至 32 的倍数；边缘 ± 每次调整 32 像素，全程不缩放。」）；
- `op.kind==="edge"`：`edge ∈ left|right|top|bottom`，`delta=±1` → 该边 ±32 px（最小 32、最大 1024，core:6605 按钮 disabled 条件）。
- 实现：`jt(bytes)`（core:155–208，轻量 GIF 头/帧解析：返回 `{width,height,frames:[{imageOffset,delayOffset,delay}],repeat}`）→ `li()` 限额复检 → gif-decoder 逐帧合成（处理 disposal 1/2/3，首帧无透明则用全局背景色填充）→ 每帧建 ≤256 色调色板（超出抛 `pixelCreationGifPaletteLimit`，索引 0 为透明）→ gif-encoder `writeFrame(..., {transparent:true, transparentIndex:0, dispose:2, delay: 原帧延时, repeat})` → 字节 > 8 MB 抛 invalid → `data:image/gif;base64,…`。撤销保留原 `x`。

**3.3.3 帧率优化开关** `gifFrameRateOptimization`：仅当 `offer.gifFrameRateOptimizationVersion === "repeat-short-gif-v1"`（core:359）可用（fs:414），为 true 时请求体附带 `gifFrameRateOptimization: true`（core:4510）。处理在服务端。

**3.3.4 `at(delay, speed)`（core:210–213）**：`i = clamp(speed, .25, 2)`；`i===1 ? delay : min(655350, max(20, round(delay / i / 10) * 10))`。仅用于**本地** GIF 再编码 `Kr()`（core:238–312：选帧 + 变速，全部帧且有序时直接拷贝原字节仅改 GCE 延时；否则用 gif-decoder 合成后重编码，`$r()` core:215 做 RGBA→≤256 色索引化）——服务导出/换皮用，**不在上传路径**。

**合计限额** `Qo(mainBytes, gif, extras)`（core:442）：`main + gif.byteLength + Σextras ≤ 14 MB` 否则 `pixelCreationGifTotal`「所有参考图片与 GIF 合计不能超过 14 MB。」。`pixelCreationGifInvalid`：「请上传有效动态 GIF：不超过 8 MB、2～240 帧、边长不超过 1024 像素、总像素不超过 3200 万。」

---

## 4. 档位 · 时长 · 帧数 · 价格总表

### 4.1 常量
- 时长 → 帧数（UI 标签，startup-locales）：`one-second`=「24 帧」、`one-half-seconds`=「36 帧」、`two-seconds`=「54 帧」、`astra-90`=「90 帧」、`astra-126`=「126 帧」、`astra-156`=「156 帧」、`astra-192`=「192 帧」。默认 `duration="two-seconds"`、`quality="low"`（fs:293）。
- `At`（core:4248）：`{"astra-90":18, "astra-126":25, "astra-156":30, "astra-192":35, "half-second":1, "one-second":1, "one-half-seconds":2, "two-seconds":3}`
- `Ya`（core:4258）：`{custom:50, low:1, medium:2, high:3, astra:3, optus:3, optuslite:3, optusspark:3, fable:4.5, mythos:6}`
- 长档位仅 `al(q)`（core:4164）= `astra | optus* | custom` 可选（fs:2972）。
- 仅付费档 `Jt(q)`（core:4214）= `custom | astra | optus* | fable | mythos`；未勾付费时提示 `pixelCreationCustomPaidOnly`「Custom 仅支持付费生成，每个任务固定消耗 50 次。」/ `pixelCreationExperimentalPaidOnlyHint`「Fable / Mythos 测试模式仅支持付费生成，请勾选付费模式。」/ `pixelCreationOptusPaidOnlyHint`「Optus 免费通道维护中，目前仅支持付费生成，请勾选付费模式。」/ `pixelCreationAstraPaidOnlyHint`「Astra 免费通道维护中…」。
- 档位 UI 标签：low「中（luna）」、medium「大（terra）」、high「超大（sol）」、astra「超清（astra）」、optus「超清（optus）」、optuslite/optusspark（仅 `Ol` 开启时显示）、fable/mythos 带「测试」角标；`sample`/`sol`/`terra`/`luna` 仅存在于特效库旧枚举 `N`（pixelCreationApi chunk：`["sample","sol","terra","luna","astra","optus","fable","mythos","custom"]`）。

### 4.2 计价函数 `nl(duration, quality, fanBenefitLine=false, mediumPricingVersion="duration-123-v1")`（core:4271–4288）
```js
if (t === "custom") return 50;
if (ar(t)) {                                   // fable / mythos
  const a = {"one-second":4, "one-half-seconds":8, "two-seconds":12}[e];
  if (!a || i) throw new Error("Experimental modes support only paid 24/36/54-frame tiers");
  return a * (t === "fable" ? 1.5 : 2);
}
if (t === "astra") { if (e==="one-second") return 4; if (e==="one-half-seconds") return 8; if (e==="two-seconds") return 12; }
return e.startsWith("astra-") ? At[e] : i ? (r === "duration-123-v1" ? At[e] : 1) : At[e] * Ya[t];
```

### 4.3 总表（单位：次）

| quality | 24 帧 | 36 帧 | 54 帧 | 90 | 126 | 156 | 192 | 免费模式 |
|---|---|---|---|---|---|---|---|---|
| low 中（luna） | 1 | 2 | 3 | – | – | – | – | 可用 |
| medium 大（terra） | 2 | 4 | 6 | – | – | – | – | 可用 |
| high 超大（sol） | 3 | 6 | 9 | – | – | – | – | 可用（超大图可能 `large_reference_paid_only`） |
| 中配线路（fanBenefitLine，仅 low/medium/high） | 1 | 2 | 3 | – | – | – | – | 主线繁忙时自动切换 |
| optus / optuslite / optusspark | 3 | 6 | 9 | 18 | 25 | 30 | 35 | 仅付费（免费通道维护） |
| astra | 4 | 8 | 12 | 18 | 25 | 30 | 35 | 仅付费 |
| fable（测试） | 6 | 12 | 18 | – | – | – | – | 仅付费 |
| mythos（测试） | 8 | 16 | 24 | – | – | – | – | 仅付费 |
| custom | 50（任意时长） | 50 | 50 | 50 | 50 | 50 | 50 | 仅付费 |

**GIF 模式计价 `Jo(duration, tier, extras)`（core:393–409）**：`r = {24帧:1, 36帧:2, 54帧:3}`，`a = {optus:3, optuslite:3, optusspark:3, astra:4, fable:6, mythos:8}`，**`r*a + 3 + extras`**（不支持档位抛 `pixelCreationGifTier`）：

| tier | 24 帧 | 36 帧 | 54 帧 |
|---|---|---|---|
| optus 系 | 6 | 9 | 12 |
| astra | 7 | 11 | 15 |
| fable | 9 | 15 | 21 |
| mythos | 11 | 19 | 27 |

附加项：每张辅助图 **+1**；效果音 `generateAudio` **+1**（需 `offer.soundEffectsVersion === "sound-effects-plus1-v2"` 且档位支持，否则 `pixelCreationAudioUnavailable`「当前档位或服务暂不支持效果音，请切换档位或稍后刷新。」）。
页面显示价与 `expectedUses`（fs:440、fs:1559）：
```js
bo = ((I ? (En ? Jo(ee, m, extras) : 0) : nl(ee, m, we, Di) + extras) + (zt ? 1 : 0)) * hr /* hr = 1 */
```
`Di = offer.mediumPricingVersion ?? "legacy"`。

### 4.4 其他生成设置（请求体来源）
| UI | state | 取值 | 默认 | 备注 |
|---|---|---|---|---|
| 生成质量 `renderQuality` | `sn` | `"high"` / `"ultra"` | `"ultra"` | fs:3142–3152 |
| 收缩 `shrink` | `cn` | 0–16 整数 | `qn[tier]`=0 | 仅付费档禁用（`mt(m)`），切档时重置 |
| 传统去背 `traditionalBackgroundRemoval` | `dn` | bool | false | 仅付费档禁用；请求中对 `Jt(quality)` 强制 false |
| 硬边保护 `edgeProtection` | `un` | `"off"`/`"light"`/`"strong"` | `"strong"` | 勾选"像素人物"时自动设为 strong；仅付费档禁用 |
| 像素网格对齐 `pixelGridAlign` | `pn` | bool | true | |
| 像素人物 `pixelStyle` | `qt` | bool（草稿里可能为 0/1/false） | false(0) | 「双足行走」「双足奔跑」是提示词预设按钮，不是 pixelStyle 取值 |
| 不返回抠图成果 `skipCutout` | `Bt` | bool | false | 需 `offer.skipCutoutVersion === "original-only-v1"`，否则「此选项需要更新后端后使用。」 |
| 生成背景 `backgroundColor` | `F` | 颜色名或 `#rrggbb`（≤7 字符输入） | `"white"` | 自定义色非法 → `pixelCreationCustomBackgroundInvalid` |
| 生成线路 | `we` | 默认线路 / 中配线路 | 默认 | 仅付费档禁用 |

---

## 5. 请求体字段全表 — `POST https://api.geminironin.com/partner/v1/pixel-create`

Base：`$a = "https://api.geminironin.com"`（core:4196），`ne(path) = ("".trim().replace(/\/+$/,"") || $a) + path`（core:4633）。Headers `fe(apiKey)`（core:4637–4644）：
```js
const t = e.trim(); if (!t.startsWith("sk")) throw new z("unauthorized");
return { Authorization: `Bearer ${t}`, "Content-Type": "application/json" };
```
Key 来源：`qe("pixelwork.global.nanoBanana.apiKey", "")`（localStorage，core:691/733）。**当前代码不再调用 `/validate`**（仅 401/403 时 `Ka.forget(key, "/partner/v1/pixel-create/validate")` 清缓存，core:4674；实际 validate 调用只存在于旧 `pixelCreationApi-D6pDGkZU.js`：`POST /partner/v1/pixel-create/validate` 并把结果缓存在 localStorage `pixelwork.featureAccess.pixelCreation.v2`）。Key 有效性实际由 `offer`/`line-status`/提交接口隐式校验。

| 字段 | 类型 | 来源 | 默认/缺省 | 说明（core:4498–4542） |
|---|---|---|---|---|
| `prompt` | string | `Xi(prompt, de)`（展开【预设参数】） | 必填 | 勾选"内部优化提示词"时为 `/optimize-prompt` 返回文本（fs:1508，任何形态均可）；归档 `He.prompt` 仍是用户原文 |
| `referenceImage` | string(data URL) | `preparedReference.dataUrl` | 必填 | `data:image/png;base64,…`，见 §2 |
| `endReferenceImage` | string \| undefined | `preparedEndReference?.dataUrl` | 不带 | 仅非 GIF/多图模式 |
| `referenceMode` | `"multiple"` \| `"gif"` | 模式开关 | 不带 | |
| `additionalReferenceImages` | `[{image, description}]` | 辅助图 `Je` | 不带 | multiple：全部；gif：仅当有辅助图 |
| `motionGif` | string(data URL) | `motionGif.image` | – | `data:image/gif;base64,…` 原始字节 |
| `gifUseImageSize` | boolean | `gifUseImageSize === true` | false | |
| `gifFrameRateOptimization` | `true` | 开关 && 版本匹配 | 不带 | |
| `duration` | string | 时长下拉 | `"two-seconds"` | 见 §4.1 |
| `quality` | string | 精度下拉 | `"low"` | |
| `astraOrientation` | `"landscape"`\|`"portrait"` | L/H 控件 | 不带 | 仅 astra/fable 且 ≠ default |
| `renderQuality` | string | | `"ultra"` | |
| `backgroundColor` | string | | `"white"` | |
| `pixelStyle` | bool | | false | |
| `internalBackgroundMinPixels` | number | `preparedReference.internalBackgroundMinPixels` | 20 | 0–1e6 |
| `shrink` | number | | 0 | 0–16 |
| `traditionalBackgroundRemoval` | boolean | `Jt(quality) ? false : (值 ?? false)` | false | |
| `skipCutout` | `true` | | 不带 | |
| `generateAudio` | `true` | | 不带 | +1 次 |
| `edgeProtection` | string | | `"strong"` | |
| `pixelGridAlign` | boolean | | true | |
| `fanBenefitLine` | boolean | `es()` 结果 | false | 中配线路 |
| `expectedCampaignId` | string \| undefined | `Jl(offer)`：`free && eligible && campaign.state==="active"` → `campaign.id` | 不带 | 服务端据此判 `campaign_changed` |
| `expectedUses` | number | §4.3 公式 | 必填 | 不符时服务端返回 `reference_price_changed` |
| `paidMode` | `true` | 「付费模式」勾选 | 不带 | |

提交响应 `data`：`{id, status("queued"|"processing"), queueAhead, cooldown?, idleOnly?, billing?}`；`id` 空则 `z("service")`。成功后 `Da(downloadHost, apiKey, id)` 登记 COS 提前上传（需 `Wt` 标志 + host + id 匹配 `/^pc_\d{13}_[a-zA-Z0-9]{1,40}$/`）。

---

## 6. 轮询与结果下载

### 6.1 轮询 `an()`（core:4576–4620）
- 常量：`vt = 2e3`（间隔）、`kt = 1800*1e3`（30 分钟）。
- `GET /partner/v1/jobs/{id}?statusOnly=1`（Headers `fe`，`cache:"no-store"`）；`$e()` 校验 `data.id` 为字符串且 `status ∈ queued|processing|succeeded|failed|cancelled`。
- 网络异常：`AbortError` 抛出；`code ∈ {busy, service}` 吞掉后 `sleep(2s)` 重试；其它抛出。
- **空闲队列**：`idleOnly && queued` 首次出现 → 截止时间改为 `now + kt + vt*2`（30 min + 4 s）；恢复 processing 后重置为 `now + kt`。超时 → `z("timeout")`「本次制作等待时间较长，请稍后重试」。
- 进度文案 `da()`（fs:4263）：cancelled「已取消排队」/ queued+idleOnly `pixelCreationWaitingForIdle` / queued「等待中，前方还有 {count} 人」/ succeeded 或 detail=Downloading「下载中」/ Processing「处理中」/ 其它「生成中 稍后」。
- succeeded：`resultDelivery === "files-v1" || rr(taskId)` → `or()` 分片下载；否则用内联 `result.image|originalImage.dataUrl`，缺失再 `GET /partner/v1/jobs/{id}`（校验 id）。
- failed：`errorCode ∈ {billing_confirmation_required, campaign_balance, campaign_changed, campaign_verification_failed, backend_maintenance, pixel_creation_idle_timeout}` 原样；`quota|insufficient_balance → "quota"`；其它 → `"service"`。cancelled → `z("cancelled")`。

### 6.2 `offer` / `line-status`
- `tn(apiKey, paid)`（core:4440–4469）：`POST /partner/v1/pixel-create/offer`（付费模式 body `{paidMode:true}`）；免费且 404 → 占位 campaign `{id:"not-configured", state:"disabled", eligible:false, free:false}`；校验 campaign `{id,title,startsAt,endsAt,timeZone,permanent?,state ∈ scheduled|active|ended|disabled, serverTime}`，付费须 `paidMode===true && !free`，免费须 `eligible && state==="active"`。Hook `Ql()`（core:10139）在 key/paid/refresh 变化时拉取，冷却错误本地倒计时 `cooldownSeconds`。
- `Xa(apiKey)`（core:4217–4246）：`POST /partner/v1/pixel-create/line-status`（4 s 超时）→ `data.main|medium = {available, busy, queued}`；high 档非中配非付费时每 30 s 轮询（fs:473–491）显示 `main.queued`。
- 自动中配 `es()`（core:10232–10244）：非仅付费档；`fanBenefitLine || paidMode || !expectedCampaignId` → 保持；`target = {high:768, medium:512, low:384}`，`r = Co(w,h,target)`；`r*h > 1152*768 || (high && r > 768)` → 不切；`main.busy===true && medium.available===true` → 切，提示「主线繁忙，已自动切换到中配线路。」。high+中配需 `Co(w,h,768) <= 768` 否则「当前图片尺寸不适合该线路的超大档位，请调整画布后重试。」。
- **"持续免费/限时免费"**：`campaign.permanent === true` → 徽标「持续免费」（`pixelCreationCampaignBadge`，标题 `pixelCreationCampaignTitle`「人民ai为人民，自由序列持续免费」、`CampaignSummary`「自由序列普通线路持续免费」）；否则按 `startsAt/endsAt` 倒计时（`wo()` core:10129）。`eligible`=该 Key 是否具备资格（否则 `CampaignIneligible`「当前账户不适用免费…」），`free`=本次是否免费；免费仍需「1 积分扣款验证」（`CampaignVerificationFailed`「1 积分扣款验证未确认成功，本次生成未开始。请先核对积分余额。」、`CampaignBalance`「余额不足 1 积分，无法参加本次活动，请充值后重试。」）。`PaidModeHint`「本次消耗 {count} 次，可在活动冷却或封禁期间生成；切回免费…」。免费排队为空闲队列（`idleOnly`）。

### 6.3 `files-v1` 分片下载 `or()` / `za()`（core:4398–4432、3886–4023）
- 入口条件：`resultDelivery === "files-v1"` 或 `rr(taskId)`（下载加速已启用）。加速域名 `ir()`（core:4055）：构建常量 `""` 为空 → `frameronin.com` → `https://download-api.frameronin.com`；`localhost/127.0.0.1/[::1]` → `http://localhost:5189`；其它 undefined。`Wt` 由 fs:249 `sa(true)` 与「腾讯云加速」勾选框控制（fs:2736–2748，默认开）。
- 若有加速域名：先 `Ua()` 等待 COS 提前上传 `state === "ready"`（每 2.5 s GET `…/prepare`，最长 45 s，状态 `waiting|uploading|ready`，日志「[腾讯云加速] 提前上传就绪」）。
- `endpoint = /partner/v1/pixel-create/paid-history/{id}`，`manifestEndpoint = 加速域名 + 同路径`。
- **manifest**：`GET /manifest?requestId=<uuid>`，先走加速域名（18 s 超时、0 重试），失败回退后端（除 `unauthorized|paid_result_not_found|paid_result_expired|paid_result_cooldown|paid_result_changed`）；`data.id === taskId && status === "succeeded"`。
- **manifest 校验 `ui()`**（core:3834）：`version===1`、`digest` 64 位 hex、`assets` 1–5 个、key ∈ `image|animation|originalImage|originalAnimation|audio`（唯一；audio 需 `audio/mpeg`，其余 `image/png|jpeg|gif`）、filename 无 `/ \`、`bytes ∈ (0, 512 MiB]`、`sha256` hex；必须含 `image` 或 `originalImage`。
- **分片**：`chunkSize = 256*1024`；part 键 `${sha256(apiKey.trim())}:${taskId}:${assetKey}:${sha256}`；先从 IDB `frameronin-pixel-result-transfers`（store `parts`, keyPath `id`, `{id,blob,updatedAt}`）恢复已下载 Blob（大于目标则丢弃）；每片：优先 **COS** `fi()`（`download.transport==="cos"` && origin `https://pixelwork-results-1257209630.cos.ap-shanghai.myqcloud.com` && path `/results/` && `expiresAt > now+1s`；`Range: bytes=a-b`，`credentials:"omit"`，`referrerPolicy:"no-referrer"`，`redirect:"error"`，10 s 超时），失败则重新取 manifest（digest 必须一致否则 `paid_result_changed`）再试一次 COS，仍失败回退 **后端** `GET /assets/{key}?sha256=…` + `Range`；每片须 `206` 且 `content-range === bytes a-b/total` 且长度一致；每片追加后立即持久化；进度 `min(99, floor(done/total*100))`。
- **整件校验**：`SHA-256(整件) === asset.sha256`，不符则删 part；若有 download 地址重试一次，否则 `paid_result_integrity_failed`。结果 `result[key] = { dataUrl: "data:<mime>;base64,…", mimeType, filename }`。
- 失败上报 `POST {endpoint}/failure {code, asset, offset}`（仅 timeout/transfer_failed/integrity_failed/changed）。
- 通用重试 `et()`（core:3797）：最多 3 次，退避 `max(retryAfter, 1000*2^n)`；`retryable = code!=="paid_result_cooldown" && (429 || >=500)`；`retry-after` 上限 60 s；单请求 45 s 超时。
- 完成后日志「[腾讯云加速] 下载校验通过：COS ${c} 段，原通道 ${p} 段」。
- **回执** `Ft()` → `Ba()`（core:4024）：`POST …/receipt {digest}`，响应 `data.id === taskId && isFinite(clientSavedAt)`；随后删除该任务前缀的内存/IDB parts。
- **领取（paid-history）**：`GET /partner/v1/pixel-create/paid-history`（core:4375）→ `xo()`（core:9862）在 `navigator.locks.request("frameronin-paid-result-"+id)` 下领取、`cr()` 落库、`Ft()` 回执；去重键 `${apiKey}:${taskId}`；IDB 写失败 → `paid_result_local_cache_failed`。窗口：**生成完成后 12 小时内可领取，同一任务每 3 分钟一次**（`claimIntervalMs === 18e4` → `paidPixelHistoryRetainedHint`；`resultDelivery === "files-v1"` → `ResumableHint`；文案均为「自由序列成果仅可在生成完成后 12 小时内从服务器领取，免费和付费任务均适用。使用同一 API Key 领取，不会重新生成或扣费；同一任务每 3 分钟可重新领取一次。已下载的分段可继续使用，已保存到本机的成果不受领取期限影响。」）。

---

## 7. 任务操作与限制

- `sl({apiKey, taskId, action, expectedUses})`（core:4564–4575）：`POST /partner/v1/pixel-create/{taskId}/{action}`，body 仅 `upgrade` 时 `{expectedUses}`，否则 `{}`；返回任务对象。
- UI `Fa(action)`（fs:339–371）：仅对 `queued` 任务显示。`upgrade`「转付费生成（{count} 次）」→ 确认「确认扣除 {count} 次，将原任务转为付费优先排队？不会打断正在生成的任务。」→ 成功「已转为付费优先排队」并自动勾选付费模式；`cancel`「取消排队」→「取消此免费排队任务？原有活动冷却及次数记录保留。已经开始生成的任务无法取消。」（idleOnly 用 `pixelCreationCancelIdleQueueHint`）→ 中止本地轮询，提示「已取消排队」。
- 错误：409 `queue_task_not_waiting` →「任务已开始、正在操作或前方无人，无法修改排队。」；400 `pixel_creation_idle_local_only`；409 `key_task_busy` →「同一 API Key 有尚未完成的生成任务，请等待完成后再提交。本次未扣费。」。
- 并行限制 `Tl`（core:7063）：`canStart(q) = 无未提交任务 && (无进行中任务 || xn(q))`，`xn = Jt`（仅付费档：custom/astra/optus*/fable/mythos）；fs:303 `c = busy || 有未提交 || (有任务 && !Yo(m))` 锁定 UI。文案 `pixelCreationParallelHint`「Optus 及以上线路支持继续操作和提交新任务，已提交的任务会继续运行并保存成果。」，`pixelCreationActiveTasks`「进行中的任务（{count}）」。
- 冷却：429 + `pixel_creation_cooldown` → `cooldown{serverTime,cooldownUntil,retryAfterSeconds}` → 「冷却中，{time} 后可再次生成」（默认 600 s）；`Ql.recordCooldown` 本地倒计时，期间禁止提交；付费模式可绕过活动冷却。
- **续接 `PixelCreationContinue`**（`da40197139924cfc__PixelCreationContinue.js`）：选择某条本地成果（抠图/原背景序列图），用 `Gt(url, duration, frameIndex, layout)` 裁出单帧 Blob → `onChoose: async e => Or(e, true)`（fs:4217–4218）作为新主参考图（`n=true`：不去背、不进纯色模式）。**无网络请求、无"补帧"接口**；文案 `pixelCreationContinueHint`「选择任意成果中的一帧作为新的参考图。载入后可调整参考图和提示词，再点击开始创造。」

---

## 8. 本地持久化

**localStorage**
| key | 内容 | 位置 |
|---|---|---|
| `frameronin_pixel_creation_draft_settings` | `{assetsKey, activeResultId, settings}`（settings = 草稿去掉二进制字段，`version:1`；assetsKey 由各素材 blob 的 WeakMap uuid 拼接，用于判断素材是否变化） | core:4700、4711 `cl()` |
| `frameronin_pixel_creation_prompt` | 提示词文本（每次输入即写） | fs:176、404 |
| `frameronin_pixel_creation_preview_background_mode` | `"solid"` \| `"checkerboard"` | fs:177 |
| `frameronin_pixel_creation_preview_background_color` | `#rrggbb`，默认 `#e7ded2` | fs:178、385 |
| `pixelwork.global.nanoBanana.apiKey` | 全局 API Key（`qe/di`：localStorage 优先，sessionStorage 迁移） | core:691、733、767 |
| `pixelwork.featureAccess.pixelCreation.v2` | 旧版 validate 结果缓存 `JSON [url, key]` | core:790 |

「清空本模块缓存」`hl()`（core:4878）：清空 IDB 三表 + 上述 4 个 frameronin_* key 后刷新；保留 API Key、提示词库。

**IndexedDB**
| DB / store | 结构 | 用途 |
|---|---|---|
| `frameronin-pixel-creation-results` v2 / `results` | `{id, createdAt, prompt, duration, backgroundColor, result{image,animation,originalImage,originalAnimation,audio:{dataUrl,mimeType,filename}}, billing, deliveryDigest, input}` | 成果（含 data URL），`cr()` 写入并删 `inputs` |
| … / `drafts` | `{id:"latest", …input}` | 完整草稿（含 reference blob、preparedReference、additionalReferences、motionGif），`gl()` 串行写 |
| … / `inputs` | `{id: taskId, input}` | 提交成功即保存（`ml()`），用于恢复任务输入 |
| `frameronin-pixel-result-transfers` v1 / `parts` | `{id, blob, updatedAt}` | files-v1 可续传分片 |

自动保存：fs:625–638 监听所有设置变化 → `cc({input: On(), activeResultId})`，素材变化立即写、否则 250 ms 防抖；`pagehide` 再写一次。`On()` 字段（fs:503–547）：`gifPromptEditorVersion:1, gifFreePrompt, gifModularPrompt, version:1, solidReference, multiReference, additionalReferences, gifReference, gifUseImageSize, gifFrameRateOptimization, motionGif, prompt, reference, endReference, preparedReference, preparedEndReference, edgeExpansion, referenceOptions, endSubjectPosition, showReferenceGrid, attackElement, duration, quality, astraOrientation, renderQuality, backgroundColor, pixelStyle, pixelCharacterDefaultVersion:1, shrink, traditionalBackgroundRemoval, skipCutout, generateAudio, autoPostprocess, edgeProtection, pixelGridAlign, fanBenefitLine, paidMode`。恢复时 `pixelStyle: pixelCharacterDefaultVersion === 1 ? pixelStyle : false`（fs:602）。

---

## 9. 错误码对照

`ge(status, key, body)`（core:4660–4675）→ `z(code, cooldown)`；文案 fs:4273 `bl()`（自由序列）/ core:4923 `hi()`（特效库）。

| 触发 | code | 自由序列文案 |
|---|---|---|
| body.code ∈ paid_result_* | `paid_result_not_found` / `not_ready` / `download_busy` / `download_limit` / `expired` / `unavailable` / `cooldown` / `timeout` | 同名 i18n key（`paid_result_expired`：「已超过生成完成后的 12 小时领取期限。已保存到本机的成果仍可打开。」） |
| 传输层（`ee`） | `paid_result_transfer_failed` / `paid_result_integrity_failed` / `paid_result_changed` | 同名 i18n key |
| 409 `queue_task_not_waiting` | 同名 | 「任务已开始、正在操作或前方无人，无法修改排队。」 |
| 400 `pixel_creation_idle_local_only` | 同名 | `pixelCreationIdleLocalOnly` |
| 409 `large_reference_paid_only` | 同名 | 「大图不参加免费活动，请减少原图尺寸或开启付费模式」 |
| 409 `reference_price_changed` / `campaign_changed` | 同名 | 「费用已变化，请刷新页面核对扣费次数后再提交。」/「免费活动已结束或当前账户不适用。未提交的生成已停止，请确认正常消耗后重新生成。」 |
| 503 `billing_confirmation_required` | 同名 | 「上次扣费结果尚未确认，为避免重复扣费，已暂停此 Key 的后续提交。请联系管理员核对扣费记录。」 |
| 503 `backend_maintenance` | 同名 | `backendMaintenance`「后台正在更新，请稍后提交。本次未扣费。」 |
| 503 `generation_line_maintenance` | 同名 | `pixelCreationLineMaintenance`（warning 8 s） |
| 503 `*_free_maintenance` | `custom/astra/optus/fable/mythos_free_maintenance` | 对应「…免费通道维护中，目前仅支持付费生成，请勾选付费模式。」 |
| 429 `pixel_creation_cooldown` | `cooldown` | 「冷却中，{mm:ss} 后可再次生成」 |
| 402 `campaign_balance` | 同名 | 「余额不足 1 积分，无法参加本次活动，请充值后重试。」 |
| ≥500 `campaign_verification_failed` | 同名 | 「1 积分扣款验证未确认成功，本次生成未开始。请先核对积分余额。」 |
| 409 `key_task_busy` | 同名 | 「同一 API Key 有尚未完成的生成任务，请等待完成后再提交。本次未扣费。」 |
| 409 其它 | `campaign_changed` | 见上 |
| 413 | `image_limit` | 「图片超限」 |
| 401 / 403 | `unauthorized`（并 `Ka.forget`） | 「API Key 已过期、无效或暂未开通此功能，请更换有效 Key」 |
| 402 其它 | `quota` | 「API Key 可用次数不足，请补充次数后重试」 |
| 408 / 429 其它 | `busy` | 「当前使用人数较多，请稍后再试」 |
| 其它 4xx | `request` | 「提交内容有误，请检查后重试」 |
| 轮询超时 | `timeout` | 「本次制作等待时间较长，请稍后重试」 |
| 任务 failed 的 `errorCode` | `pixel_creation_idle_timeout` 等 | `pixelCreationIdleTimeout` |
| 用户取消 | `cancelled` | 「已取消排队」 |
| 内部提示词失败 | `internal_prompt_failed` | 「内部优化提示词未完成，本次未提交生成。」 |
| 其它 | `service` | 「制作未能完成，请稍后重试」 |
| 非 ApiError | – | 「操作未能完成，请稍后重试」 |
| 本地预处理 | `Ue("image_limit")` → `pixelCreationImageLimit` | 「图片超限」 |
