# frameronin.com「自由序列」研究资料包

分析对象、资料来源与研究方法：

- **分析对象**：`frameronin.com/api-image` → 创作工具 →「自由序列」（路由 `/pixel-creation`）。
- **代码快照**：页面动态加载的远程模块 `https://api.geminironin.com/modules/free-sequence/aa24c5d84c7c4a57/free-sequence.js`（`runtimeVersion` `b372dc7f1ff8211a`，见 `source/manifest.json`），抓取时间 2026-12-10。
- **方法**：把模块依赖图里的 JS 全部下载到本地并 beautify（`source/pretty/`），**纯静态阅读**。分析阶段没有调用站点接口、没有消耗额度。因此凡是"服务端"的行为（暗号展开、出图、切帧、抠图、GIF 编码）都只能从请求体字段、响应字段和界面文案**反推**，前端包里没有它们的实现。
- **试做**：`trial/` 里按整理出的流程在本地做了一遍（用的是本机的生图模型，同样没有调用 frameronin 的接口），用来验证对流程结构的理解，见下文「试做」一节。
- **引用约定**：三份报告里的 `cc:N` / `core:N` = `source/pretty/creation-core.js` 第 N 行；`fs:N` = `source/pretty/free-sequence.js` 第 N 行；`哈希__模块名.js:N` 同在 `source/pretty/`。变量名是线上压缩名（`Xi`、`ns`、`Se`…），保持原样以便 grep。`source/` 是站方前端代码，仅作取证用。
- **路径约定**：本文件和各报告里的相对路径，都相对于本资料包根目录（`frameronin-free-sequence/`）。

## 目录结构

```
frameronin-free-sequence/
├── README.md                 本文件：总览与索引
├── .gitignore                不入库的文件：图片、二进制、站点的压缩包
├── docs/                     分析文档
│   ├── prompt-pre.md           提示词预处理
│   ├── pipeline.md             输入预处理与请求管线
│   ├── post-process.md         结果后处理
│   └── notes/                  过程草稿（未校正，见其中的 README）
├── source/                   站点前端源码快照（2026-12-10）
│   ├── manifest.json           自由序列模块的 manifest（版本号）
│   ├── fetch_module.py         抓取脚本：远程模块依赖图
│   ├── page/                   页面入口：HTML、主包、样式、启动包、懒加载分包、抓取脚本（压缩包不在 git）
│   ├── module/                 自由序列模块及其依赖的远程模块（压缩原样；不在 git）
│   └── pretty/                 其中 23 个 JS 的 beautify 版本（阅读用）
└── trial/                    试做
    └── gun-attack-sprite/      人物举枪射击攻击序列：脚本、提示词、生成原图、导出结果（图片不在 git）
```

### 版本库里有什么

本目录是一个 git 仓库。文档、`source/pretty/`、抓取脚本、试做的脚本和提示词都在库里；`.gitignore` 排除了两类文件：

- **图片和二进制文件**（`*.png`、`*.gif` 等）：试做的参考图、生成原图、导出的帧 / 精灵图 / GIF 都不在库里。
- **站点压缩原样的打包代码**：`source/page/` 下的主包、样式、启动包和全部分包，以及整个 `source/module/`。报告引用的是 `source/pretty/` 里的阅读版；这些原始包是抓下来的站点文件，用下面「重新抓取站点代码」一节的方法可以再下载。

因此刚克隆下来时试做目录里没有图。要恢复，需要先把 `reference/source_original.png`（最初的角色图）和 `raw/sheet_v1.png`（模型生成的结果）放回原位，再跑一遍 `prepare_reference.py` 和 `postprocess.py`。这两张图只在本地有，后者重新生成要再花一次生图额度。

### 分析文档（`docs/`）

| 文件 | 内容 | 规模 |
|---|---|---|
| `docs/prompt-pre.md` | **提示词预处理**：5 种提示词形态、暗号协议、预设库结构、两套优化器、校验规则与错误文案、提交前 28 步检查、请求体逐字段 | 643 行 |
| `docs/pipeline.md` | **输入预处理与请求管线**：参考图/尾帧/多图/GIF 的本地处理、档位与价格、请求体全表、轮询与断点续传下载、任务限制、本地持久化、错误码 | 401 行 |
| `docs/post-process.md` | **结果后处理**：切帧、抠图三算法、边缘清理、量化、缩放、HSL、一键处理、抽帧/循环/续接、各类导出、归档与阈值总表 | 1343 行 |
| `docs/notes/` | 分析过程中的对话转储和报告分段草稿，只作留档 | 约 250 KB |

### 站点源码（`source/`）

| 路径 | 内容 |
|---|---|
| `source/manifest.json` | 自由序列远程模块的 manifest：`version` `aa24c5d84c7c4a57`、`runtimeVersion` `b372dc7f1ff8211a`、入口 JS 与 CSS |
| `source/page/api-image.html` | `https://frameronin.com/api-image` 的页面 HTML，指向下面几个入口文件 |
| `source/page/index-wduQtaPK.js`、`index-GEfm-mMI.css` | 主包（路由、接口地址等）与主样式 |
| `source/page/startup-vendor-Cf2paLf9.js`、`startup-locales-CZvc-yI1.js` | 启动时预加载的 vendor 包与语言包 |
| `source/page/chunks/` | 从主包出发递归抓到的 60 个分包（压缩原样）：46 个页面 / 功能模块、6 个公共组件、5 个图标，以及被重复抓下来的 3 个入口文件。与自由序列直接相关的三个：`PixelCreationPage-BHZACpIS.js`（`/pixel-creation` 路由页：权限校验、本地结果存储键）、`RemotePixelCreation-vm01YNhd.js`（加载远程模块并渲染的包装组件，失败时显示「模块加载失败 / 重试」）、`pixelCreationApi-D6pDGkZU.js`（接口客户端，含 `/partner/v1/pixel-create/validate`、`/paid-history`） |
| `source/page/chunks.txt` | 最初从主包里提取出的 43 个分包名（抓取分包时的种子列表，递归抓取后共 60 个） |
| `source/page/fetch_deps.sh` | 抓取分包的脚本：从给定的分包名出发，递归抓取 `import "./xxx.js"` 依赖 |
| `source/module/` | 远程模块依赖闭包，共 27 个 JS 模块 + 1 个 CSS，压缩原样；文件名是 `版本目录__原文件名`。入口是 `aa24c5d84c7c4a57__free-sequence.js`（`free-sequence.js` 是它的同内容副本），核心逻辑在 `02b22efa3a57bd0d__creation-core.js` |
| `source/fetch_module.py` | 抓取远程模块的脚本：从入口出发沿 `import` 递归下载 |
| `source/pretty/` | `source/module/` 里 23 个 JS 的 beautify 版本，报告里的行号都基于这里。未 beautify 的 4 个是与分析无关的 vendor 包（`vendor-utils`、`vendor-archive`、`vendor-runtime`、`__commonjs-dynamic-modules`） |

### 试做（`trial/gun-attack-sprite/`）

用一张 87×86 的像素角色图做参考，按上面整理出的流程做了一套「举枪射击」攻击动画，用来验证对流程的理解。脚本、提示词、参数和结果的详细说明见 [trial/gun-attack-sprite/README.md](trial/gun-attack-sprite/README.md)。

| 网站的步骤 | 试做里的对应 |
|---|---|
| 参考图预处理 `ns()`（`cc:10420`） | `prepare_reference.py`：泛洪去底 → 放进 64×64 帧（脚底落在基线）→ ×8 最近邻放大 |
| 提示词 + 服务端出图 | `work/prompt.txt`（逐帧时间线 + 角色 / 风格 / 版式 / 调色板约束）+ `generate.sh`（参考图生图，1536×1024，6×4 格） |
| 切帧 + 抠图 / 清边 / 量化 | `postprocess.py`：色键抠图（容差 35 / 平滑 34 / 去溢色 75）→ 按参考调色板重新上色 → 还原原生像素（网站交给服务端或「缩放」工具）→ 脚底对齐 |
| 导出 | PNG 序列 / 精灵图 / GIF / JSON / 网页播放器，在 `export/` |

结果：模型出图 24 帧，导出前 20 帧（64×64，40 ms/帧，16 色，其中 14 色取自参考图）。

**它验证的不是网站的实际提示词。** 服务端部分（暗号展开、出图模型、服务端切帧）是黑盒，试做里用一段显式的逐帧时间线提示词和本机的生图模型替代；和网站一致的是流程结构，以及本地后处理那一段的参数与顺序。

### 重新抓取站点代码

站点会持续更新（主包和模块的文件名都带哈希），下面的命令可以重抓；`fetch_module.py` 里的入口路径要换成页面上新的版本目录，主包等入口文件要从页面 HTML 里取新的文件名。

```bash
cd frameronin-free-sequence/source
python3 fetch_module.py                               # 远程模块依赖图 -> module/
cd page && bash fetch_deps.sh $(cat chunks.txt)       # 懒加载分包      -> page/chunks/
```

---

## 端到端流程

```
参考图 ──► [本地预处理 ns() cc:10420]
            格式/大小校验 → 超限则弹窗：压缩到最长边≤512 或切换付费档传原图
            → ×1/×2/×3 最近邻放大 → 无 alpha 的图自动沿边泛洪去底(容差24, 孔洞≥20px保留)
            → 画布=主体尺寸向上取整到32的倍数 + 四周可选留白(每档32px, 默认0)
            → 整幅填充生成背景色(输出不透明) → PNG data URL
GIF ──────► 原始字节 data:image/gif（≤8MB, 2–240帧, ≤1024px），不重编码
提示词 ───► E.trim() ──(可选)内部优化 /optimize-prompt──► Xi(): 仅展开 ##单次斩击【a，b】
                                                        │
               POST /partner/v1/pixel-create ◄───────────┘   {prompt, referenceImage, duration, quality,
               Bearer sk…                                           backgroundColor, edgeProtection, pixelGridAlign, …}
                     │
                     ▼  每 2 s 轮询 jobs/{id}，最长 30 min
               服务端：出图 → 切帧 → 抠图(可跳过) → 序列图 + GIF (+音效)，保留 12 h
                     │
                     ▼  分片断点续传 + SHA-256 校验
               浏览器本地后处理（全部不回传）
                 切帧(固定网格 6 列 / astra 12 列) → 抠图(色键/绿幕去溢色/特效) → 边缘清理
                 → 量化(Wu, 64 色) → 整数倍缩小 → HSL → 抽帧/循环(仅播放元数据)
                 → 导出 GIF / 序列图 PNG / 命名 PNG+JSON / Godot 示例 / 单图调整
                 → IndexedDB 归档 + 备份 ZIP
```

---

## 三阶段核心结论

### 1. 提示词预处理（`docs/prompt-pre.md`）

1. **客户端几乎不"写"提示词**。整条链路上唯一的机械变换只有四个：`E.trim()`、`Xi()`（把 `##单次斩击【横斩，向左】` 展开成标准参数块）、`Wo()`（替换 GIF 模板里的背景色号）、GIF 默认模板的 `{frames}`/`{backgroundColor}` 插值。
2. **暗号就是协议**。发给服务端的是带暗号的文本：`##FR4`+`##A0–##A3` 四项模板、`##T01…##T30`/`##U01…##U20` + `【预设参数】…【参数结束】`、20 个无参数中文暗号（`##待机`、`##双足行走`、`##原地扑咬`…）、`##单次斩击【…】`、`##潜行`。暗号对应的提示词正文**不在前端包里**（唯一例外是 GIF 默认模板和"多段攻击"样板）。
3. 预设库 52 条只有**元数据**（标题、分组、帧数、表单字段），`T/U` 编号预设默认隐藏，按 **M 键**才显示；预设库每 **5 秒**从 `GET /partner/v1/pixel-create/prompt-presets` 热更新，后台可整体替换或禁用某个暗号。
4. **FR4 四项模板只能在 GIF 参考模式用**（且后台需声明 `fr4-v2`），始终原文发送，四项都必填、总长 ≤5500 字、不能混任何暗号。
5. 字段值禁用 `[ ] { } ##` 与两个参数标记，单字段 ≤500 字；编辑器上限 8000 字。未知的 `##xxx` 会被当普通文本直接发出。
6. 有**两套互不相同的优化器**：① "内部优化提示词"复选框 → 服务端黑盒 `/optimize-prompt`，结果整段替换、无任何保护、每批一次、按文本模型计费；② "优化提示词 / AI 模块优化"按钮 → 客户端编排，走站方 `/chat/completions` 代理（模型不可用时依次回退 `gpt-6.2-sol → gemini-3.5-flash-lite → gemini-3.1-flash-lite → gpt-6.1-sol`），系统提示全文在前端包里，且**强制校验所有暗号和参数块原样保留**。
7. 归档保存的永远是**用户原文**，优化结果只作用于当次提交。

### 2. 输入预处理与请求管线（`docs/pipeline.md`）

1. 参考图永远在浏览器里重新绘制成 **PNG**（从不 JPEG）：尺寸取 32 的倍数、四周留白每档 32 px（默认 0 档）、**整幅填充生成背景色后再画主体（所以发出去的是不透明图，透明区域被底色填平）**、关闭平滑以保像素。只有图片本身没有 alpha 通道时才自动去底；自带透明的图不去底。
2. 三种参考模式：单图（可加尾帧）、多图（2–4 张附加图，仅付费档）、GIF 动作参考（原字节上传，提示词里只引用前 `min(帧数, 56)` 帧）。GIF 模式不能用尾帧。
3. 请求体字段全部是**开关式参数**（`duration` 24/36/54 帧及 astra 90/126/156/192、`quality` 档位、`backgroundColor`、`edgeProtection`、`pixelGridAlign`、`shrink`、`skipCutout`、`generateAudio`…），不含任何"如何切帧/如何抠图"的指令——这些都由服务端按固定规则执行。
4. 价格（单位：次）按 24/36/54 帧计：low 1/2/3、medium 2/4/6、high 3/6/9；中配线路 1/2/3；optus 系 3/6/9（+长档 18/25/30/35）、astra 4/8/12、fable 6/12/18、mythos 8/16/24、custom 固定 50；GIF 模式 `帧数权重×档位系数 + 3`（如 optus 24 帧 = 6）；附加图、音效各 +1。"持续免费"仍要求账户通过 **1 积分扣款验证**，且免费任务走空闲队列。
5. 结果领取：12 小时内、同一任务每 3 分钟可重领；下载走腾讯 COS 分片（256 KiB、断点续传、SHA-256 校验），失败回退到后端 `/assets/{key}`。
6. "继续操作/续接"是**纯本地**功能（裁一帧当新参考图），没有补帧接口。

### 3. 结果后处理（`docs/post-process.md`）

1. **切帧没有网格检测**：按 `列数 = astra ? 12 : 6`、`行数 = ceil(帧数/列数)` 硬切，帧数来自时长表（24/36/54/90/126/156/192）或 GIF 自带帧数，宽高整除校验失败直接报错。
2. 抠图三种算法都在本地整张序列图上做：**色键**（RGB 距离阈值 35、软边带、去溢色、默认不腐蚀）、**绿幕去溢色 greenGlow**（边缘采样判定 ≥50% 绿、按中位亮度反预乘、清掉最大 alpha<26 的连通块）、**特效**（按四边采样自动识别蓝/绿/黑/白/品红底色）。
3. 边缘清理只动"透明轮廓附近 ≤2 px"的像素：低 alpha 与 ≤2 px 孤立点按强度衰减，再用更内侧、更不绿的不透明邻居替换杂色；干净像素不动。
4. 量化用 image-q 的 **WuQuant，最近邻映射、无抖动，默认 64 色、alpha 阈值 128**；缩放只支持 **整数倍最近邻缩小**（1/2–1/8）。
5. **一键处理**（识别底色 → 抠图 → 清边 → 量化 → 重编码）是固定流程、参数不可调；只在"不返回抠图成果"(`skipCutout`) 开启且服务器没给抠图版时**自动触发**，失败保留原图。
6. 抽帧比（3:1、2:1…）与循环段（起止帧、次数）**只是播放元数据**：PNG/GIF 只存基础帧，循环效果要靠导出的 Godot 示例（`player.gd` 游标回放）还原。
7. 导出全部本地重编码：GIF（≤256 色，超了走 gifenc rgb565 量化，透明索引 0、无限循环）、序列图 PNG 原样下载、`<动作名>.png + .json`（Aseprite/TexturePacker 格式）、Godot 示例 ZIP、发送到"单图调整"。"免费换肤"直接复用结果 GIF 作新参考。

---

## 局限与提醒

- 服务端是黑盒：暗号展开文本、出图模型、服务端切帧/抠图/GIF 编码规则均未见到实现，报告中标"服务端"的条目是从接口形状推断的。
- 代码会持续更新（预设库甚至每 5 秒热更新），结论对应上述快照版本。
- 报告行号基于 `source/pretty/` 里的 beautify 文件，变量名为压缩名。
- `docs/notes/` 是未校正的过程草稿，其中 `_notes_b8.md` 关于暗号的结论有已知错误，不要引用。
