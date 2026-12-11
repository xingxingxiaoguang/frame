[assistant • read]
{"file_path":"/tmp/frameronin/pretty/creation-core.js","limit":182,"offset":5576}

[tool • read]
<acp tokens="4.8K" type="read" time="2026-12-10 21:35:43">m00090</acp>
<path>/private/tmp/frameronin/pretty/creation-core.js</path>
<type>file</type>
<content>
5576:     effectMatteBackgroundHint: "按原图选择底色，会自动取样并重置对应参数。请检查取色色值；仍有残留时，点击原图空白背景取色或略提高底色容差。提高容差会减少微弱光晕。",
5577:     effectMatteBlackScreen: "黑底叠加",
5578:     effectMatteBlackScreenHint: "无需取色，自动把纯黑底转为透明，并补偿光效颜色，保留柔和光晕。适合闪光、火焰和能量特效；普通透明合成与加法叠加的效果可能不同。",
5579:     effectMatteSmoke: "烟雾／薄纱",
5580:     effectMatteReset: "重置参数",
5581:     effectMatteColorHint: "优先保留弱光与彩色渐变。单张图只能估算透明度；与底色同色的特效无法区分，黑底光效可先选“黑底”。",
5582:     effectMatteSmokeHint: "适合绿／蓝幕上的中性烟雾、灰白薄纱，保留其明暗层次；彩色火焰优先用“彩色光效”。灰度底色会使用光效估算。",
5583:     effectMatteBlackPoint: "背景清理",
5584:     effectMatteWhitePoint: "不透明白点",
5585:     effectMatteDensity: "透明度浓度",
5586:     effectMatteDespill: "残余溢色抑制",
5587:     effectMatteBlack: "黑底",
5588:     effectMatteWhite: "白底",
5589:     pixelCreationRemoveImage: "移除图片",
5590:     pixelCreationTipsTitle: "温馨提示",
5591:     pixelCreationTipsPadding: "注意输入图片的大小，如果周边不留空，动作容易被裁，建议点击加号扩边",
5592:     pixelCreationTipsFrames: "复杂动作建议选择更多的帧数，不然动作会不完整",
5593:     pixelPaddingRisk: "主体靠近{sides}边缘，动作展开时可能被裁掉。建议先增加四周留白。",
5594:     pixelPaddingPreview: "一键扩为 {width} × {height}，保持角色像素大小，首尾帧同步。大幅动作仍需检查余白。",
5595:     pixelPaddingLimit: "当前线路或画幅限制下无法直接加足留白。可换用更小的参考图，或手动调整画幅后检查预览。",
5596:     pixelPaddingApply: "一键加留白",
5597:     pixelPaddingKeep: "保持当前画幅",
5598:     pixelPaddingNever: "不再提醒",
5599:     pixelPaddingDone: "已增加四周留白，角色像素大小未改变。请检查新的预览；仍可用四周 ＋／− 微调。",
5600:     pixelPaddingUndo: "撤销加留白",
5601:     pixelPaddingClose: "收起",
5602:     pixelCreationCustomBackground: "自定义",
5603:     pixelCreationCustomBackgroundHex: "自定义背景色号",
5604:     pixelCreationCustomBackgroundInvalid: "请输入 6 位色号，例如 #12ABCD",
5605:     pixelCreationSolidMode: "纯色模式",
5606:     pixelCreationSolidHint: "画布使用“生成背景”填充，可添加图片和尾帧，也可用四周按钮调整尺寸。",
5607:     pixelCreationAddImage: "添加图片",
5608:     pixelCreationClearCache: "清模块缓存",
5609:     pixelCreationClearCacheTitle: "清空自由序列缓存？",
5610:     pixelCreationClearCacheDescription: "将删除本浏览器中自由序列的全部历史成果、上传图片、草稿和预览设置，并刷新页面。请先在归档成果的“…”菜单中使用“导出本地”保存备份，并关闭其他自由序列页面；未导出的本地成果无法恢复。API Key、提示词库、服务器任务和其他模块的数据会保留。",
5611:     pixelCreationClearCacheConfirm: "确认清空并刷新",
5612:     pixelCreationClearCacheCancel: "取消",
5613:     pixelCreationClearCacheFailed: "缓存未能全部清理，请关闭其他自由序列页面后重试。",
5614:     pixelCreationMultiShort: "多图",
5615:     pixelCreationAddAudio: "添加效果音",
5616:     pixelCreationAudioHint: "每次生成加收 1 次额度，根据动画动作生成效果音，完成后可试听并下载。",
5617:     pixelCreationAudioUnavailable: "当前档位或服务暂不支持效果音，请切换档位或稍后刷新。",
5618:     pixelCreationInternalPrompt: "内部优化提示词",
5619:     pixelCreationInternalPromptHint: "生成前只发送提示词进行一次文本优化。优化按文本模型计费，每批只优化一次。",
5620:     pixelCreationInternalPromptUnavailable: "当前服务暂不支持内部优化提示词。",
5621:     pixelCreationInternalPromptProgress: "正在内部优化提示词…",
5622:     pixelCreationInternalPromptFailed: "内部优化提示词未完成，本次未提交生成。",
5623:     pixelCreationDownloadAudio: "下载效果音",
5624:     pixelCreationAudioPreview: "效果音试听",
5625:     pixelCreationGifMode: "GIF 模式",
5626:     pixelCreationGifImageSize: "图片尺寸",
5627:     pixelCreationGifImageSizeHint: "勾选后按角色参考图片的画布尺寸生成；不勾选则按 GIF 尺寸生成。",
5628:     pixelCreationGifDefaultPrompt: `## 主体定义
5629: <主体 1>：参考图 < 图片 1 > 目标角色。严格锁定角色为XXXXX
5630: < 图片 1 > 仅作为角色外观身份参考，不作为目标gif首帧。
5631: <gif 1>：原始gif，**仅取前 {frames} 帧作为动作、姿态、手脚运动、身体转向、动作节奏、停顿、镜头运动、切镜、变焦、构图透视的唯一主参考，禁止改动动作**。
5632: 摘要：[动作迁移 + 参考生成] 目标gif基于 < gif 1 > 前{frames}帧做动作迁移，将原gif人物替换为 < 主体 1>，**100% 复刻原gif全部动作、运镜，禁止新增、删减、提前、延迟任何肢体动作。**
5633: 
5634: 只生成一个角色，全身完整可见，角色大小稳定，镜头固定，全程保持角色设计一致。使用纯色背景，颜色以界面设置为准。不添加文字、水印、分镜面板、网格、镜头切换或额外角色。生成连贯的逐帧角色动作，不直接绘制拼图；画面背景颜色为{backgroundColor}，背景保持纯净统一，不要出现复杂场景。`,
5635:     pixelCreationFreeReskin: "自由换皮",
5636:     pixelCreationReskinChooseImage: "上传新的角色参考图",
5637:     pixelCreationReskinReady: "已将当前 GIF 设为动作参考，请上传新的角色参考图。",
5638:     pixelCreationReskinFailed: "当前动作读取失败，请重试。",
5639:     pixelCreationGifTier: "GIF 参考支持 Optus、Astra、Fable、Mythos 的 24／36／54 帧档。",
5640:     pixelCreationGifPending: "GIF 参考服务尚未就绪，请更新后端或刷新页面。",
5641:     pixelCreationGifHint: "角色外观来自上方图片，动作来自 GIF。完整动作会均匀采样，暂不保留逐帧停留时间；可同时使用多图补充外观，不能使用尾帧。",
5642:     pixelCreationGifPrice: "GIF 参考在 {quality} 原档位费用上固定加 3 次：{prices} 次。本次合计 {total} 次。",
5643:     pixelCreationGifUpload: "上传／替换动作 GIF",
5644:     pixelCreationGifPreview: "动作 GIF 预览",
5645:     pixelCreationGifFrames: "帧",
5646:     pixelCreationGifFrameMatch: "GIF 共 {source} 帧；当前生成档为 {selected} 帧，上限 56 帧。上传时自动向上匹配，也可手动切换；返回补帧规则不变。",
5647:     pixelCreationGifRequired: "请上传动作 GIF。",
5648:     pixelCreationGifInvalid: "请上传有效动态 GIF：不超过 8 MB、2～240 帧、边长不超过 1024 像素、总像素不超过 3200 万。",
5649:     pixelCreationGifTotal: "所有参考图片与 GIF 合计不能超过 14 MB。",
5650:     pixelCreationAdjustLoading: "正在读取帧，请稍候…",
5651:     pixelCreationAdjustProgress: "正在生成调节预览 {percent}% · 可继续选择帧",
5652:     pixelCreationAdjustFailed: "调节预览未完成，请重试；仍然失败时，请刷新页面后从历史成果重新打开。原成果已保留。",
5653:     pixelCreationAdjustRetry: "重试调节",
5654:     pixelCreationAdjustClose: "关闭调节",
5655:     pixelCreationMultiMode: "多图参考（2～4 张）",
5656:     pixelCreationMultiPending: "多图参考暂未就绪，请稍后刷新重试。",
5657:     pixelCreationMultiHint: "上方主图为图 1；GIF 模式的画布由 GIF／图片尺寸选项决定。辅助图用于补充角色、武器或外观；换武器时请在用途说明中写明“替换原有武器”，不代表动作时间顺序。每增加一张图，加收 1 次额度。",
5658:     pixelCreationMultiPrice: "每次生成：基础 {base} 次 + 附加图片 {extra} 次；共 {count} 次生成，合计消耗 {total} 次。",
5659:     pixelCreationMultiImage: "图 {count}",
5660:     pixelCreationMultiDescription: "用途说明，例如：用此武器替换角色原有武器",
5661:     pixelCreationMultiEarlier: "前移",
5662:     pixelCreationMultiLater: "后移",
5663:     pixelCreationMultiRemove: "移除",
5664:     pixelCreationMultiAdd: "添加辅助参考图",
5665:     pixelCreationMultiLimit: "请使用总计 2～4 张图；辅助图处理后每张不超过 4 MB，所有参考图合计不超过 14 MB。",
5666:     pixelCreationMultiInvalid: "图片读取失败，请选择不超过 15 MB 的 PNG、JPEG 或 WebP 图片。",
5667:     pixelCreationPixelStyle: "像素人物",
5668:     pixelCreationBipedWalk: "双足行走",
5669:     pixelCreationBipedRun: "双足奔跑",
5670:     pixelStudioSubtitle: "从一张参考图，到一整段像素动画。",
5671:     pixelStudioThemeLabel: "灵感主题",
5672:     pixelStudioTheme: "Gemini 灵感视觉主题",
5673:     pixelCreationActiveTasks: "进行中的任务（{count}）",
5674:     pixelCreationParallelHint: "Optus 及以上线路支持继续操作和提交新任务，已提交的任务会继续运行并保存成果。",
5675:     pixelDownload_receiving: "正在下载成果",
5676:     pixelDownload_received: "成果下载完成",
5677:     pixelDownload_preparing: "正在准备下载文件",
5678:     pixelDownload_ready: "文件已准备好，请在浏览器下载列表中查看",
5679:     pixelDownload_failed: "下载失败，请重试",
5680:     pixelDownload_unknown: "正在读取…",
5681:     pixelCreationSkipCutout: "不返回抠图成果",
5682:     pixelCreationSkipCutoutPending: "此选项需要更新后端后使用。",
5683:     pixelCreationFrameSamplingRatio: "抽帧比例",
5684:     pixelCreationFrameSamplingOption: "{group} 抽 {remove}",
5685:     pixelCreationApplyFrameSampling: "应用抽帧",
5686:     pixelCreationFrameSamplingHint: "仅对当前已选帧分组，3 抽 1 表示每 3 帧去掉最后 1 帧，不会重新选中已取消的帧。",
5687:     pixelCreationFrameLoop: "循环帧",
5688:     pixelCreationLoopStartMarker: "循环起始帧",
5689:     pixelCreationLoopEndMarker: "循环结束帧",
5690:     pixelCreationLoopStartBadge: "起点",
5691:     pixelCreationLoopEndBadge: "终点",
5692:     pixelCreationLoopMarkerHint: "拖动标记到其他已选帧调整循环范围，也可用方向键移动。",
5693:     pixelCreationFrameLoop_start: "起始帧",
5694:     pixelCreationFrameLoop_end: "结束帧",
5695:     pixelCreationFrameLoop_count: "循环次数",
5696:     pixelCreationFrameLoopHint: "通过播放代码循环区间内的已选帧，再继续后续帧。次数包含第一次播放，1 次表示不重复。PNG/GIF 只保存基础帧；下载 Godot 示例可还原循环效果。",
5697:     pixelCreationFrameLoopOutput: "基础序列共 {count} 帧，循环不会追加图片",
5698:     pixelCreationFrameLoopInvalid: "请设置有效的起止帧，且区间内至少有一帧已被选中。",
5699:     pixelCreationFrameLoopTooLarge: "序列图过大，请减少已选帧或调整每行图片数。",
5700:     pixelCreationDownloadGodotExample: "下载示例",
5701:     pixelCreationGodotExampleDownloaded: "Godot 示例已下载，解压后导入 project.godot 即可运行。",
5702:     pixelCreationGodotExampleFailed: "示例下载失败，请重试。",
5703:     pixelCreationFrameLoopApply: "应用循环",
5704:     pixelCreationFrameLoopCancel: "取消",
5705:     pixelCreationFrameLoopRemove: "取消循环",
5706:     pixelCreationFrameLoopActive: "第 {start}–{end} 帧，共播放 {count} 次",
5707:     pixelCreationCustomSize: "{size} px · 消耗 50 次",
5708:     pixelCreationCustomPaidOnly: "Custom 仅支持付费生成，每个任务固定消耗 50 次。",
5709:     pixelCreationCustomPending: "Custom 模式暂未就绪，请稍后刷新页面再试。",
5710:     pixelCreationResultScale: "缩放",
5711:     pixelCreationOneClick: "一键处理",
5712:     pixelCreationOneClick_detect: "正在自动识别背景色…",
5713:     pixelCreationOneClick_matte: "正在抠图…",
5714:     pixelCreationOneClick_edges: "正在清理边缘杂色…",
5715:     pixelCreationOneClick_quantize: "正在量化颜色…",
5716:     pixelCreationOneClick_encode: "正在更新序列图和 GIF…",
5717:     pixelCreationOneClickDone: "一键处理完成。",
5718:     pixelCreationOneClickFailed: "一键处理未完成，原成果已保留，请重试或使用手动处理。",
5719:     pixelCreationResultScaleApply: "应用缩放",
5720:     pixelCreationResultScaleRatio: "缩小比例",
5721:     pixelCreationResultScaleFrame: "单帧尺寸",
5722:     pixelCreationResultScaleSheet: "序列图尺寸",
5723:     pixelCreationResultScaleHint: "按当前成果逐帧硬边缩小，同步更新序列图和 GIF，保留透明背景、帧顺序和播放时长。不能整除时，单帧尺寸向下取整，最小为 1 像素。点击应用才会修改成果。",
5724:     pixelCreationResultScaleFailed: "缩放失败，请关闭后重试。",
5725:     pixelCreationSourceScale: "原图缩放倍数",
5726:     pixelCreationSourceScaleHint: "按原图尺寸硬边缩放，首尾帧同步应用于预览和生成输入",
5727:     pixelCreationEdgeCleanup: "边缘去杂色",
5728:     pixelCreationEdgeApply: "应用去杂色结果",
5729:     pixelCreationEdgeCancel: "取消",
5730:     pixelCreationEdgeHint: "仅处理透明轮廓附近的杂色、绿边和低透明度残边。先逐帧对比，再应用到全部帧；范围越大，细节变化越明显。取消不会改变成果。",
5731:     pixelCreationLayerEdgeHint: "清理当前图层透明轮廓附近的杂色、绿边和低透明度残边。请先对比预览，再应用到图层。",
5732:     pixelCreationEdgeRadius: "边缘范围",
5733:     pixelCreationEdgeAlpha: "残边透明度阈值",
5734:     pixelCreationEdgeIsolated: "清理孤立杂点（1–2 像素）",
5735:     pixelCreationEdgeStrength: "处理强度",
5736:     pixelCreationEdgeFrame: "查看帧",
5737:     pixelCreationEdgeBefore: "处理前",
5738:     pixelCreationEdgeAfter: "处理后",
5739:     pixelCreationEdgeFailed: "边缘处理失败，请关闭后重试或减小图片尺寸。",
5740:     pixelCreationPreviewBackground: "预览背景",
5741:     pixelCreationPreviewBackgroundSolid: "纯色",
5742:     pixelCreationPreviewBackgroundCheckerboard: "透明棋盘格",
5743:     pixelCreationPreviewBackgroundColor: "选择预览背景颜色",
5744:     pixelCreationAstraLandscape: "横向参考图：1024×512 或 768×512。",
5745:     pixelCreationFableLandscape: "横向扩展：画布宽高比不超过 2:1，最高支持 2 秒。",
5746:     pixelCreationFablePortrait: "竖向扩展：画布高宽比不超过 2:1，最高支持 2 秒。",
5747:     pixelCreationAstraPortrait: "竖向参考图：512×1024 或 512×768。",
5748:     pixelCreationAstraLandscapeLimit: "L 模式请使用横向参考图，画布宽高比不超过 2:1。",
5749:     pixelCreationAstraPortraitLimit: "H 模式请使用竖向参考图，画布高宽比不超过 2:1。",
5750:     pixelCreationQuantizeHint: "设好参数后点击“应用量化结果”才开始处理，打开窗口和调整参数不会计算预览。应用后同步更新序列图和 GIF，保持帧顺序、尺寸与播放时长。",
5751:     pixelCreationExperimentalWarning: "非老玩家慎用",
5752:     pixelCreationExperimentalDetails: "测试模式，最高支持 54 帧档位。消耗次数为 Astra 同档位的 {multiplier} 倍。",
5753:     pixelCreationExperimentalPaidOnlyHint: "Fable / Mythos 测试模式仅支持付费生成，请勾选付费模式。"
5754:   },
5755:   en: {
5756:     paidPixelHistoryHint: "Free Sequence results can be claimed from the server within 12 hours after completion, for both free and paid tasks. Use the same API Key; claiming does not generate again or charge again. A new claim for the same task is available every 3 minutes. Saved download parts are reused, and results already saved locally remain accessible.",
5757:     paidPixelHistoryResumableHint: "Free Sequence results can be claimed from the server within 12 hours after completion, for both free and paid tasks. Use the same API Key; claiming does not generate again or charge again. A new claim for the same task is available every 3 minutes. Saved download parts are reused, and results already saved locally remain accessible.",

(Showing lines 5576-5757 of 10646. Use offset=5758 to continue.)
</content>

[assistant]
The nudge is advisory. The report must quote code/constants verbatim with file:line. The small modules I've read are the core of the deliverable. The best strategy: write the report sections for what I've fully analyzed to disk NOW (so the verbatim quotes are persisted in the report), then compress the consumed reads.

Since the report is the deliverable and I have everything needed for sections 3–8 (matte, edge cleanup, quantize, scale, HSL, one-click), I'll write those sections to the report file first. But I still need the main component (free-sequence.js) for section 1, 2, 9, 10, 11 — IndexedDB etc.

Given the per-summary character cap, I should split into several blocks. I need summaries dense enough to write the rest of the report without re-reading. Key is: write the report sections for the already-consumed modules into the file first, so the compression summaries only need to carry a pointer + the most critical constants.

Let me write the report in parts. Part A (now): sections 3 (抠图), 4 (边缘清理), 5 (量化), 6 (缩放), 7 (HSL), 8 (一键处理) — I have all the code visible. Then compress, then continue with free-sequence.js exploration for sections 1, 2, 9, 10, 11, 12.

Actually, wait. Is it more efficient to write the whole report at the end? The risk is context growth. I've got 72K now. The remaining exploration: free-sequence.js targeted reads (maybe 30-40K), RoninProSheetPro (10K), IndexedDB (5K), request defaults (3K), vendor encoder skim (5K). That'd put me at ~140K. That's fine in terms of context capacity probably, but nudges want compression. Writing the report sections now costs output tokens the same as later. Writing now lets me compress the reads. I think writing now is the right call: it's the "persist to disk" approach, and each section is final.

But there's a subtlety: section ordering. I'll write the report as separate part files then concatenate at the end: /tmp/frameronin/analysis/_part03.md etc. Or simply write one file with placeholders and edit later. Simpler: write parts to separate files and `cat` them into post-process.md at the end. 

Let me be careful and thorough about the analysis of each algorithm, since this is the deliverable's core value. Let me now carefully analyze each of the modules I've read.

### chromaKey.js (f0b08b733f2f8919__chromaKey.js)

Exports: `q` as `a` (apply chroma key to RGBA buffer), `E` as `c` (apply to an image → canvas), `H` as `e` (erode alpha).

```js
function q(a, g, h, s, l) {
  const [t, n, c] = g, f = h / 100 * 100, x = 50 + s / 100 * 120, i = l / 100;
  for (let o = 0; o < a.length; o += 4) {
    const e = a[o], d = a[o+1], r = a[o+2],
      u = e - t, w = d - n, A = r - c,
      I = Math.sqrt(u*u + w*w + A*A);
    let m;
    if (I <= f) m = 0; else if (I < f + x) { m = (I - f) / x; m = Math.min(1, m) } else m = 1;
    if (i > 0 && m > 0) {
      const p = Math.max(0, I - f),
        M = Math.pow(Math.min(1, p / Math.max(1, i * 120)), 1.5),
        k = e * .2126 + d * .7152 + r * .0722,   // luma
        C = k * (1 - M) + e * M,
        y = k * (1 - M) + d * M,
        b = k * (1 - M) + r * M;
      const K = Math.min(1, i * (1.2 - M * .4));
      if (n >= t && n >= c && d > Math.max(e, r)) {   // key is green-dominant
        const D = (C + b) / 2;
        y = y - K * (y - D)
      }
      if (c >= t && n >= c && r > Math.max(e, d)) {   // key is blue-dominant
        const D = (C + y) / 2;
        b = b - K * (b - D)
      }
      a[o] = clamp255(round(C)); ...
    }
    a[o+3] = Math.round(m * a[o+3]);
  }
}
```

Parameters: `g` = key color [r,g,b]; `h` = tolerance (0–100) → hard threshold distance `f = tolerance` (0–100 RGB units; `h/100*100` = h); `s` = smoothness (0–100) → soft band width `x = 50 + smoothness/100*120` → 50..170; `l` = spill (0–100) → `i = spill/100`.

Alpha: distance I in RGB Euclidean space; alpha factor m = 0 if I ≤ tol; linear ramp over [tol, tol+smoothBand]; 1 beyond.

Despill: for pixels with m > 0: `M = min(1, max(0, I - tol) / max(1, spill*120))^1.5` — mix factor between luma (k, Rec.709 luma) and original color: new = luma*(1-M) + orig*M. So pixels close to key color get desaturated toward luma; the further from the key, the more original color is kept. M^1.5. Then green/blue channel suppression: `K = min(1, spill * (1.2 - 0.4*M))`; if key color is green dominant (g channel ≥ r and ≥ b of key color) and the pixel's G > max(R,B): y(G) -= K*(G - (R'+B')/2). Similarly blue.

Erosion `H(a, g)`: `g` = iterations (0..5); for each iteration, for each pixel, alpha = min(alpha of itself and 8 neighbours) — a 3×3 min filter on alpha only (RGB copied unchanged). Uses double buffer. So erodes the alpha by 1px per iteration. In one-click: `b(e, Math.min(5, Math.round(p.erosion / 10)))` with erosion=1 → round(0.1)=0 → no erosion. In the Matte UI: `le(T, Math.min(5, Math.round(n.erosion / 10)))` → erosion slider 0..100 step 5 → iterations 0..5 (each 10 = 1px).

### pixelCreationOneClick.js

`T(c, t)` detectPixelCreationBackground(canvas, layout): 
- validates `columns*frameWidth === width` and `rows*frameHeight === height`.
- For each frame, samples 4 edge strips: top row (frameWidth×1), bottom row, left column (1×frameHeight), right column.
- `f(o)`: samples up to 32 points evenly (`n = Math.min(32, a)` where a = pixel count; index `Math.floor(m * a / n)`), skipping alpha < 240; buckets by 5-6-5 quantized color (`r>>3<<10 | g>>3<<5 | b>>3`), accumulates sum r,g,b and count.
- returns average color of the most frequent bucket (or null if no opaque sample).

`N(...c)` processPixelCreationOneClick: serialized via promise chain `I` (so only one runs at a time): `c[3].throwIfAborted()` then `L(...c)`.

`L(c, t, h, r, f)`: c = imageUrl (dataURL of originalImage), t = animationUrl (originalAnimation dataURL), h = duration, r = signal, f = onProgress.
1. `await o("detect")` → `a = await D(c, h, t)` (ql → layout).
2. fetch image, createImageBitmap, draw to canvas `e`.
3. `w = T(e, a)` → bg color.
4. `await o("matte")`; if w: for horizontal strips of `g = max(1, floor(32768 / width))` rows: `C(data, w, p.tolerance, p.smoothness, p.spill)` with defaults tolerance 35, smoothness 34, spill 75; then `b(e, min(5, round(erosion/10)))` erosion=1 → 0 iterations (no-op).
5. `await o("edges")`; `d` = new canvas; `P(e, d, a, E, r)` — edge cleanup with defaults E = {radius: 2, strength: 80, alphaCutoff: 24, removeIsolated: true} (no keyColor, no style).
6. `e.width = e.height = 0` (free).
7. `await o("quantize")`; `A(d, M, r)` — quantize with M = {colors: 64, binaryAlpha: true, threshold: 128}.
8. `await o("encode")`; `v(d, h, r, t)` → a$ = Ll(canvas, duration, signal, animationUrl) → {imageUrl, animationUrl}.

### pixelCreationProcessingDefaults.js
```
o = { tolerance: 35, smoothness: 34, spill: 75, erosion: 1 }  (as D)
s = { colors: 64, binaryAlpha: true, threshold: 128 }  (as a)
```

### pixelCreationQuantize.js

`x(t, i, a)` quantizePixelCreationCanvas(canvas, settings, signal):
- `h = max(1, floor(32768 / width))` strip height.
- Sample: `f = width*height`, `m = min(65536, f)`; `w` = Uint8ClampedArray(m*4); iterates strips; for each strip, for pixels whose index `d = floor((u + .5) * f / m)` falls within strip: copy the pixel. So a uniformly-sampled subset of up to 65536 pixels.
- `p(w, i)`: normalize alpha: if binaryAlpha: alpha = (alpha > 0 && alpha >= threshold) ? 255 : 0. If alpha === 0: zero out RGB (fill 0 for 3 bytes).
- Palette: `y([PointContainer.fromImageData(new ImageData(w, m, 1))], {colors: max(2, min(4096, round(colors))), colorDistanceFormula: "euclidean-bt709", paletteQuantization: "wuquant"})` → this is image-q library (vendor-palette): `y` = quantize (async), `b` = applyPalette (sync), `s` = PointContainer. "wuquant" = Xiaolin Wu's quantizer (not median cut). colorDistanceFormula "euclidean-bt709" — Euclidean distance with BT.709 weights (0.2126/0.7152/0.0722... in image-q: euclidean-bt709 uses r: 0.2126... squared weights). Let me verify in vendor-palette.js.
- Apply per strip: `p(o.data, i)`; `b(PointContainer.fromImageData(o), palette, {colorDistanceFormula: "euclidean-bt709", imageQuantization: "nearest"})` → nearest palette color (NO dithering — "nearest" = no dither); `toUint8Array()`; then for alpha bytes: `(i.binaryAlpha || o.data[r] === 0) && (n[r] = o.data[r])` — restores original alpha from the pre-quantized data (binary thresholded, or if not binaryAlpha, the original alpha when it's 0). Then put back.

Hmm, one subtle: image-q's applyPalette with an ImageData that has alpha — image-q's PointContainer.fromImageData reads RGBA, and quantize by default... The palette builder uses `PointContainer`; the image-q `quantize` has options `quantizer`/`paletteQuantization`; alpha is not used in the distance (image-q ignores alpha in distance unless using... Actually image-q `applyPalette` outputs RGBA with alpha preserved from input? In image-q, `NearestColor` returns `Point` whose alpha is... Let me check the vendor-palette for how alpha is handled). I'll skim vendor-palette.js for "euclidean-bt709", "wuquant", "alpha".

### pixelCreationEdgeCleanup.js (95181743f1f5ca37)

Defaults `u` (D): `{ radius: 2, strength: 80, alphaCutoff: 24, removeIsolated: true }`.

`T(n, e, o, b, x, s, A, D, a, I)` — per-pixel correction with keyColor (used only when `b.keyColor` is set, i.e. not in one-click defaults; used by other callers e.g. layer mode?). Parameters: n = source data, e = output data, o = width, b = height, x = distance transform, s = pixel index, A = radius, D = strength, a = keyColor [r,g,b], I = "pixel" style flag.
 - l = s*4; r = alpha; f = x coord; t = y coord; m = A + 2.
 - if alpha ≥ 224 and max(r,g,b) < 64 → return (opaque dark pixel left alone).
 - Search neighbours in Chebyshev radius m = radius+2: skip self, OOB, pixels with distance-transform value ≤ own (i.e., not closer to the interior/transparent boundary?), alpha < 224. Let me think: `x` is the distance-to-transparent transform (distance in pixels to nearest fully-transparent pixel, capped at radius+2). Condition `x[F] <= x[s]` → skip neighbours that are not farther from the transparent region than the current pixel. So the replacement colour comes from pixels that are more interior than the current pixel.
 - If alpha ≥ 250 and neighbour is more interior by > radius (`x[F] > A`) and colour distance² < 144 (≤12 RGB units) → return (already clean).
 - Line-of-sight check: Bresenham-ish sampling along the line from current pixel to neighbour for c in 1..y-1 (y = Chebyshev distance): if any intermediate pixel has alpha 0 → not visible → skip. So only neighbours visible through opaque pixels are used.
 - Colour difference from key colour: W = neighbour − keyColor; L = |W|²; if L < 2304 (48²) → skip (neighbour too close to key color — contaminated).
 - Projection p of (current − keyColor) onto W: `p = clamp(dot(n[l]−a, W)/L, 0, 1)`; if p ≥ .98 → current pixel is basically the neighbour colour → skip.
 - Residual q = |(current − keyColor) − p·W|²; if q > 1728 → skip (current pixel isn't on the line between key color and the neighbour colour).
 - Cost N = dx² + dy² + q/300; pick min.
 - Output: if pixel style I → copy neighbour colour fully (no alpha change); else `H = 1 − D + D·C` (C = p), `alpha_out = round(r * H)` and colour = ((1−D)·cur + D·C·neighbour)/H. So blends toward neighbour colour by the spill fraction and reduces alpha proportionally.

`_(n, e, o, b)` — main cleanup: n = data, e = width, o = height, b = settings.
 - `x = n.slice()`; `s = clamp(round(strength),0,100)/100`; if 0 → return copy.
 - `A = clamp(round(radius),1,4)`, `D = clamp(round(alphaCutoff),0,128)`.
 - distance transform `a` (two-pass chamfer, 8-connected, values capped at I = A+2): opaque pixel = min(I, x+1, y+1, w−x, h−y); transparent = 0. Forward pass: min(a[t], a[t−1]+1), a[t−e]+1, a[t−e−1]+1, a[t−e+1]+1; backward pass similarly. So `a[t]` = city-block/chebyshev approx distance to nearest fully transparent pixel (8-connected → Chebyshev distance, via the standard two-pass), capped at radius+2.
 - isolated component check `l(r)`: BFS/Flood fill over opaque 8-connected pixels; returns false if component size > 2 (i.e., `f.length > 2`), true if component has ≤ 2 opaque pixels.
 - Main loop for each pixel with alpha>0 and `a[t] <= A` (within radius of transparency):
   - if `alpha <= D` (cutoff) or (removeIsolated && isolated ≤2px): output alpha = style==="pixel" ? 0 : round(alpha*(1−s)); if 0, zero RGB.
   - if `b.keyColor` → T(...) (key colour path).
   - Else generic path: `v,C,H` = rgb; `i = max(0, G − max(R,B))` = greenness of current pixel. Search window I = A+2: neighbours opaque; count U: if within 1px and colour dist² < 400 (20) → U++ (similar-coloured near neighbours); skip if `a[L] <= a[t]` (not more interior) or alpha < 224. Score for candidates: `g = max(0, nG − max(nR,nB))` neighbour greenness; `P = dy² + dx² + (dr² + (G − greenness − nG)² + db²)/1600 + g/12`. Pick min → M. (This prefers close, non-green neighbours whose G matches the current pixel's non-green baseline.)
   - `F = alpha >= 224 && max(rgb) < 64` (dark opaque); `E` = neighbour greenness. If F (dark pixel): if own greenness > E + 6 → `G_out = round(G − (greenness − E) * s)` (only green reduction). Else (not dark): if not (`alpha >= 250 && U >= 2 && greenness <= E + 12`) → blend all channels toward neighbour by strength: `out = round(cur + (nb − cur) * s)`. I.e., skip the blend for fully opaque pixels that have ≥2 similar immediate neighbours and aren't greener than the neighbour by more than 12.

`G(n, e, o, b, x)` (c) — async wrapper: n = source canvas, e = dest canvas, o = layout, b = settings, x = signal. Validates `columns*frameWidth === width` etc. Copies source to dest; `D = 2*clamp(radius,1,4)+4` margin; `a = max(1, floor(65536/frameWidth))` strip rows; for each frame, for each strip: read a strip expanded by margin D above/below, run `_`, and write back only the inner `a` rows (so neighbours across strips are respected).

UI (b0ded30f31b917e8__PixelCreationEdgeCleanup.js): radius InputNumber min 1 max 4; alphaCutoff min 0 max 128; strength Slider 0–100; removeIsolated checkbox; frame preview selector 1..frameCount; zoom 1×,2×,4×,8×; preview bg checkerboard/solid with colour; debounce 180ms; apply → `a$(u.canvas, duration, signal, animationUrl)` re-encode PNG + GIF. Also "layerPixels" mode (for RoninPro layer composer): applies to a single layer's pixels via `onApplyPixels`.

### PixelCreationResultMatte.js

Three modes:
1. `chroma` (default): `ce(l.image, [r,g,b], tolerance, smoothness, spill)` → chromaKey `E` (draw image to canvas, apply `q`), then `le(T, min(5, round(erosion/10)))` erosion. Colour: `color` state default = backgroundColor prop; presets `#00ff00` (chromaGreen), `#0000ff` (chromaBlue); eyedropper via clicking on the original image (1×1 canvas). Sliders: tolerance min 5 step 5 max 100; smoothness min 5; spill min 5; erosion min 0 step 5 → max 100.
2. `greenGlow` ("绿幕去背（保留光晕）"): `he(l.image, (await re(e, a, t, r.signal)).layout, r.signal)` — `re` = qt = grid detect with GIF delays; `he`:
   - `fe(l, o, i, t)` detect green level: for each frame, for rows f = 0,4,8,... (step 4), for columns [0, 1, w−2, w−1]: if alpha < 128 skip; count d++; `p = G channel`; if `p >= 40 && max(R,B) <= p*.2` → `i[p]++` (histogram of G), c++. If `!d || c < d/2` throw "A green background could not be detected." → median of histogram → green level `s` (the G value at which cumulative > c/2).
   - `me(e, t, a, o)` per-frame: o = green level (40..255). 
     - `d[s] = alpha && G <= max(R,B)+3 ? 1 : 0` — mask of non-green pixels.
     - For each opaque pixel: f=R,h=G,C=B; `p = max(R,B)`; `u` (alpha factor) = 1 if `G <= p`, else `p / max(1,G)`; `y = max(G, o)`.
     - If G > p (greenish): `y = G`; `u *= clamp((p − 2)/4, 0, 1)` → pixels with max(R,B) < 2 → 0 alpha; ≥ 6 → 1. Then if `G < o*.75 && p < 40` (dark, darker than the green background): check 3×3 neighbourhood for non-green pixels; if found: `u = clamp(1 − (G − p)/o, 0, 1)`, `y = o`.
     - If round(u*alpha) === 0 → pixel stays fully transparent (zero).
     - `E = max(u, 1/255)`; un-premultiply colour: R' = clamp(f/E), G' = clamp((G − (1−u)*y)/E), B' = clamp(C/E); alpha' = round(u*alpha). So green contribution is removed: G_out = (G − (1−u)·level)/u — this subtracts the assumed background green contribution and divides by alpha (un premultiply).
     - Connected components (8-connected) over alpha' > 0: if max alpha in the component `f < 26` → component cleared (removes faint isolated noise ≤ 1–2 px? No: any component whose max alpha < 26).
   - Writes frames back onto the canvas; returns canvas.
3. `effects` ("特效抠图"): `ge(l.image, [r,g,b], n.effects)` → `de(data, t, a)`.
   - effects defaults `_ = { model: "color", blackPoint: 0, whitePoint: 100, density: 1, despill: 0 }`.
   - Presets `K(e)`: background e; model = e==="black" ? "black" : "color"; blackPoint = black ? 0 : 1; colorTolerance = black ? 0 : 3; despill = ["blue","green","magenta"].includes(e) ? 20 : 0.
   - Key colour table `L = { blue: [0,0,255], green: [0,255,0], black: [0,0,0], white: [255,255,255], magenta: [255,0,255] }`.
   - `ue(e)` nearest preset name by squared distance.
   - `Me([r,g,b], t)` test if a pixel is background-like: blue: `b > r+30 && b > g+20`; green: `g > r+30 && g > b+20`; magenta: `r > g+25 && b > g+25`; white: `min > 210 && max−min < 25`; (black): `max < 32`.
   - `pe(e, t)` sample key colour: step `a = max(1, ceil(npix/20000))`; alpha ≥ 240 only; bucket 5-6-5; largest bucket; require `len >= max(8, 5% of opaque)`; else null; return per-channel median of the bucket.
   - `Q(e, t)`: downscale to ≤512 max dimension with smoothing off, then `pe`.
   - `de(e, t, a)` — the effects matte algorithm:
     - `o = model==="black"`; `i = key/255` (or [0,0,0]); dominant channel `d` = argmax; `c,l` other two; `s = i[d] − max(i[c], i[l])` (key saturation).
     - `n = blackPoint/100` (clamped ≥0), `g = max(n+.001, whitePoint/100)`, `f = clamp(density, .2, 3)`, `h = despill/100`, `C = clamp(colorTolerance ?? 0, 0, 20)`.
     - `y` = channels where `(max−min > .05) && (i[ch] − min)/(max−min) > .65` (key's dominant channels); `E` = the rest.
     - Per pixel: `w = alpha/255`; if 0 → zero.
     - black model: `k = max(r,g,b)/255` (brightness as coverage).
     - color model: per channel normalized distance from key: `x = A<r ? (r−A)/r : A>r ? (A−r)/(1−r) : 0`; k = max over channels; and the same minus 0.5/255 → D = max.
     - smoke model: if key saturation s > .05: `v = (px[d] − max(px[c], px[l]))/255`; `k = max(D, clamp(1 − v/s))`.
     - colorTolerance: `B = max channel |px − key*255|`; `H = C > 0 ? clamp((B − C)/C) : 1` → pixels within C of the key colour get alpha scaled down linearly to 0 at B=0... (B ≤ C → H = 0; B = 2C → H = 1).
     - `j = pow(clamp((k − n)/(g − n)), 1/f) * w * H` → alpha.
     - if round(j*255)===0 or k===0 → zero.
     - un-mix: `out[v] = 255 * clamp((px/255 − (1−k)*key) / k)` — subtract background contribution and divide by coverage.
     - despill: `v` = max of non-dominant channels (E), `A` = min of dominant channels (y); `r = max(0, A − v)`; `x = h * (a.background ? 1 − k : 1)`; for dominant channels: `out −= r * x`. I.e., reduce the dominant channel(s) down toward the max of the others by the despill amount (scaled by (1−k) when a background preset is set).
     - alpha = round(j*255).
   - UI sliders: colorTolerance 0–20 step 1; blackPoint 0–20 step .1; whitePoint 50–100 step 1; density .2–3 step .05; despill 0–100 step 1. (Filtered: for black model hide despill & colorTolerance; for white background hide despill.)
   - debounce 160ms for preview. Apply: `ie(k.canvas, a, r.signal, t)` = a$ re-encode.

### PixelCreationResultHsl.js

- defaults `{ hue: 0, lightness: 0, saturation: 0 }`; ranges hue ±180, lightness ±100, saturation ±100.
- `N(i, b)` adjust RGBA in place: skip alpha 0 pixels; convert to HSL: `l = max, H = min, h = l − H`, `g = (l+H)/2` (lightness); saturation `v = h ? min(1, h/(1 − |2g − 1|) * f) : 0` where `f = max(0, 1 + saturation/100)`; hue `a` (sector 0..6) `+= hueShift/60`; lightness `g = u < 0 ? g*(1+u) : g + (1−g)*u` with `u = clamp(lightness/100, −1, 1)`; then HSL → RGB. Alpha untouched.
- Preview: downscale to ≤1024 max dim with imageSmoothingEnabled=false, apply, toDataURL (120ms debounce).
- Apply: full-res canvas → `E(e, s, signal)` → `k(e, w, t.signal, b)` = a$ (Ll) re-encode PNG + GIF.

### PixelCreationResultScale.js (UI)

- ratio options `[2, 3, 4, 5, 6, 8]` labelled `1/n`; default 2. Preview size via `W(t, f)` = `Pn(layout, ratio)`. Apply: `A(u, d, f, signal, p)` = `Ol(sequenceUrl, duration, ratio, signal, animationUrl)`.
- `Pn(e, t)`: divisor must be int 2..8; `frameWidth: max(1, floor(frameWidth / t))`.
- `Ol`: per frame `drawImage(src, sx, sy, sw, sh, dx, dy, dw, dh)` with `imageSmoothingEnabled = false` → nearest neighbour; frame delays preserved: `c.frameDelays ?? Ve(t)`; re-encode GIF via `Xe(p, c, indices, delays, r)`.

### PixelCreationResultQuantize.js (UI)
- settings from defaults; colors InputNumber 2..4096; binaryAlpha checkbox; threshold slider 0..255 step 1 with marks 0/128/255 (disabled if !binaryAlpha). No preview; apply runs quantize then `M(a, y, signal, w)` = a$ re-encode.

### PixelCreationContinue.js (UI)
- Lets the user pick a historical result (sources), choose "cutout" or "original" variant, pick any frame → `K(s, d, c, i)` = `Gl(sequenceUrl, duration, frameIndex, layout)` → returns a PNG File `continuation-frame-${i+1}.png` (single frame cropped by `Gt` rect, drawn with smoothing off) → `onChoose(file)` used as the end reference frame (尾帧) for continuing generation. So "续接" = use a frame of a previous result as the tail-frame reference.

### PixelCreationNamedExport.js
- name validation `b(e)`: trimmed, 1..80 chars, no `[<>:"/\\|?*\u0000-\u001f]`, no trailing `.` or space, not a reserved DOS device name (con, prn, aux, nul, com1-9, lpt1-9).
- `z(e, a, g)` builds Aseprite-format JSON hash: frames named `${name}_000`..; `frame: {x,y,w,h}`, `rotated: false`, `trimmed: false`, `spriteSourceSize {0,0,w,h}`, `sourceSize {w,h}`, `duration: layout.frameDelays?.[l] ?? g` (g = `O(c)` = `Ve(duration)` default ms/frame); meta: app "FrameRonin", version "1", image `${name}.png`, format RGBA8888, size {w: cols*fw, h: rows*fh}, scale "1", frameTags [{name, from 0, to count−1, direction forward}].
- `M`: fetches the sequence; converts to PNG if not image/png; returns `{image blob, imageName: name.png, jsonName: name.json, json}`. Downloads both via `<a download>`.

### pixelCreationGodotExample.js
- config `g({layout, selectedFrames, columns, duration, playbackRate=1, loop})`: `n = kn(selectedFrames, frameCount)`; columns clamp 1..32; `{format: "pixelwork-godot-animation", version: 1, texture: "sequence.png", frame_count, columns, rows: ceil(n.length/columns), frame_width, frame_height, source_frame_numbers: n.map(o => o+1), frame_delays_ms: n.map(o => layout.frameDelays ? max(20, at(frameDelays[o], playbackRate)) : Ve(duration, playbackRate)), loop: An(n, loop)}`.
- ZIP (JSZip, DEFLATE): sequence.png, animation.json, player.gd, project.godot, main.tscn, README.txt.

### PixelCreationArchivedResults.js
- `xe = "pixelwork-free-sequence-results"` backup format id, version 1.
- export: ZIP with `manifest.json` {format, version:1, exportedAt: Date.now(), results: ["results/1.json", ...]}, each result JSON has data-URL assets externalized to `assets/<i>/<n>.<ext>` (png/jpeg/webp/gif or mp3), with `{$pixelCreationAsset, kind: "blob"|"image"|"audio", mime}`; compression DEFLATE level 1, streamFiles true; filename `pixelwork-results-<ISO with : and . replaced by ->.zip`.
- allowed durations `Oe = astra-90, astra-126, astra-156, astra-192, half-second, one-second, one-half-seconds, two-seconds`.
- import: validates, max nesting depth 30, rejects `__proto__`, `constructor`, `prototype` keys; dedupes by id via `Se` = `fl(results, existingIds)`.
- UI: 12 per page (`H = 12`); "recent" = last 6; search; sort newest/oldest; detail view with switch between cutout/original.

Now let me also recall creation-core.js pieces I've read:

**GIF helpers (creation-core.js:155–312)**:
- `jt(e)` GIF header/frame parser: returns `{width, height, frames: [{imageOffset, delayOffset, delay}], repeat}`; delay = GCE delay × 10 ms; repeat from NETSCAPE2.0/ANIMEXTS1.0.
- `at(e, t)` (line 210): playback-rate delay scaling: rate clamped [.25, 2]; if 1 → unchanged; else `min(655350, max(20, round(e / rate / 10) * 10))` (10ms quantized, 20ms floor).
- `$r(e)` (line 215): RGBA composited frame → palette+indexed (exact colours, ≤256, transparent index −1 → maps to [0,0,0] with index) for lossless GIF re-timing/frame removal. Throws "该 GIF 的叠加帧超过 256 色，无法无损删帧；请保留全部帧，仅调整排列或速度。" if > 256 colours.
- `Kr(e, t, i = 1, r, a = false)` (line 238): re-encode GIF from original GIF bytes with selected frames `t` and rate `i`: if all frames in order → patch delay bytes in place (lossless) or insert GCEs; else decode each frame via `omggif`-like `je.parseGIF/decompressFrame` (vendor-gif-decoder), composite with disposal handling (2 → restore to bg/transparent, 3 → previous), for selected frames build exact palette via `$r`, write with `dispose: 2`, `repeat: n.repeat`, `delay: at(delay, rate)`. Guards: `n.width*n.height > 16*1024*1024` → "GIF 单帧尺寸过大，无法在浏览器中安全处理。" Mixed full-256-opaque + transparent frames → error.
- `ia(e, t)` (449): GIF canvas adjust ("一键适配画布" / edge expansion) — that's for the reference GIF pre-processing (not result). Skip mostly.
- `Jo(e, t, i)` (393): pricing. `Xo` (376): GIF frame count → duration tier: ≤22 → one-second; ≤39 → one-half-seconds; else two-seconds. `Oi = 56` max GIF frames.
- `Jr(e)` (326): additional reference image prep: ≤15MB, png/jpeg/webp; scaled to ≤1536 max side; canvas padded to multiples of 32; white background; PNG; ≤4MB.
- `Yt(e)` (4168): tier canvas sizes: custom 16384; fable 1280, mythos 1536; astra/optus 1080×1280 source, canvas 1088×1280; else 768×768, canvas 16384×768.
- `Jt(e)` (4214): `e === "custom" || e === "astra" || Xt(e) || ar(e)` where `Xt` = optus/optuslite/optusspark, `ar` = fable/mythos → returns true for all paid-capable tiers (custom, astra, optus, optuslite, optusspark, fable, mythos). In the request: `traditionalBackgroundRemoval: Jt(e.quality) ? !1 : e.traditionalBackgroundRemoval ?? !1` → forced false for those tiers; only for other tiers ("low"/"medium"/"high" sample tiers?) the user value is passed.
- `At` (4248): frames per duration: astra-90:18, astra-126:25, astra-156:30, astra-192:35, half-second:1, one-second:1, one-half-seconds:2, two-seconds:3 — these are *cost multipliers*? `nl(e, t, i, r)` uses `At[e] * Ya[t]` for pricing → `At` = base uses per duration; astra-* → At value directly. `Ya` = per-tier multipliers: custom 50, low 1, medium 2, high 3, astra 3, optus 3, optuslite 3, optusspark 3, fable 4.5, mythos 6.
- `dr` (7229): frame counts: astra-90: 90, astra-126: 126, astra-156: 156, astra-192: 192, half-second: 6, one-second: 24, one-half-seconds: 36, two-seconds: 54.
- `vn` (7239): total duration ms: astra-90: 3333, astra-126: 4667, astra-156: 5778, astra-192: 7111, half-second: 500, one-second: 1000, one-half-seconds: 1500, two-seconds: 2000.
- `Ve(e, t = 1)` (7266): default per-frame delay ms = `max(20, round(vn[e] / dr[e] / rate))`. E.g., one-second: 1000/24 = 41.67 → 42ms; two-seconds: 2000/54 = 37.04 → 37; astra-90: 3333/90 = 37.03 → 37.
- `Se(e, t, i, r)` (7536): layout from sheet dims: columns `o = duration.startsWith("astra-") ? 12 : 6`; frameCount = GIF frames (if animation bytes given) else `dr[duration]`; rows = ceil(n/o); validates `width % o === 0`, `height % rows === 0`, and if GIF given, `width/o === gif.width && height/rows === gif.height`; returns `{frameCount, frameDelays?, columns, rows, frameWidth: w/o, frameHeight: h/rows}`.
- `qt(e, t, i, r)` (7311): fetch image, read PNG IHDR from first 33 bytes for dims (fallback createImageBitmap), fetch animation bytes `Ye(i, r)`, → `{blob, layout: Se(...)}`. `ql` = `(await qt(...)).layout`.
- `Gt(e, t)` (7338): frame rect: `x = t % columns * frameWidth`, `y = floor(t/columns) * frameHeight`.
- `Gl` (7347): continue-frame extraction → PNG File `continuation-frame-${i+1}.png`.
- `Ll(e, t, i, r)` (7363): re-encode: layout from canvas dims + duration + GIF delays; PNG blob; GIF via `Xe(ctx, layout, [0..n-1], layout.frameDelays ?? Ve(t), signal)`; returns object URLs `{imageUrl, animationUrl}`.
- `Pn` (7375), `Ol` (7383): scale.
- `Nl({...})` (7416): export re-pack: selected frames → new sheet with `columns` clamp 1..32; limits `frames > 2048 || cols*fw > 32767 || rows*fh > 32767 || total > 64e6` → "Too many output frames."; GIF: `useNewGifAlgorithm && sourceAnimation` → `Kr` lossless path; else `Xe` (bn encoder) with delays `frameDelays.map(at(rate)) ?? Ve(duration, rate)`.
- `Rl(e, t, i)` (7275): frame sampling: `(n % t) < t − i` kept → for "3 抽 1": t=3, i=1 → keep indices where n%3 < 2, i.e. drop every 3rd.
- `An(e, t)` (7282): loop markers → `{start, end, count}` in selected-frame-index space; count 1..100; count 1 → null.
- `In(e, t, i)` (7296): playback advance with loop.
- `En(e, t, i)` (7457) + `Vl` (7473): colour fringe removal ("去色边"): `ur` map: white [], green [1], blue [2], purple [0,2], magenta [0,2], cyan [1,2], black [], gray [], red [0], yellow [0,1]; for each opaque pixel: `l = max(other channels)`; for each channel in list: `e[c] −= round(max(0, e[c] − l) * strength/100)`. Then re-encode PNG + GIF.
- `bn` (7113): GIF encoder: `alphaMode: "cutoff" | "dither"` (default cutoff: alpha ≥ 128 → opaque; else transparent). Two passes over all frames: histogram in 5-6-5 bins (r>>3, g>>2, b>>3), exact-colour set; progress 0–40%. If ≤ 255 (when transparent) or 256 unique colours → exact palette sorted; else builds a ≤262144-sample representative buffer and calls `Vr(F, R, {format: "rgb565"})` (gifenc quantize) for 255/256 colours. Transparent index 0 = [0,0,0] prepended when any transparency. Per frame: map each opaque pixel to nearest palette colour (Euclidean, cached map up to 65536 entries); `writeFrame(indexed, w, h, {palette (first frame only), delay, transparent, transparentIndex: 0, dispose: 2, repeat: 0 (infinite)})`. Bayer 8×8 matrix `wn` for dither mode.
- `Xe(e, t, i, r, a, n)` (7501): reads each frame's ImageData from the 2D context and calls `bn`.

Also `ur`/`Fl` (colour fringe), `rr`/`Da`/`Ua` (Tencent cloud COS accel for paid results), `or` (result download: "files-v1" segmented or JSON result).

**Request** `ll(e)` (4493): POST `/partner/v1/pixel-create` with body: prompt, referenceImage, endReferenceImage, referenceMode..., duration, quality, astraOrientation, renderQuality, backgroundColor, pixelStyle, internalBackgroundMinPixels, shrink, traditionalBackgroundRemoval (forced false for Jt tiers), skipCutout (only if true), generateAudio (only if true), edgeProtection, pixelGridAlign, fanBenefitLine, expectedCampaignId, expectedUses, paidMode.

Now I still need:
(a) creation-core.js 10300–10645 (`rs`, `ns` — the submit flow with defaults `Eo`, `Ri`): lines 10400–10500.
(b) IndexedDB functions 4700–4970.
(c) i18n for the request params (shrink, edgeProtection, pixelGridAlign, internalBackgroundMinPixels, traditionalBackgroundRemoval) — these may be in a different locale file (pixelCreationLanguage or the `Sa("pixelCreation")` dictionary elsewhere). Let me grep "pixelCreationShrink" etc. across files.
(d) free-sequence.js main component.
(e) RoninProSheetPro.js.
(f) vendor palette & encoder skim.

Before continuing, let me write the report parts for what I have (sections 3–8), then compress. Actually, to reduce the number of writes, I could write a single "notes" file with the verbatim code snippets I need... no — writing the actual report sections is the real work; do it now.

Let me write part files:
- `_p03_matte.md` (抠图)
- `_p04_edge.md`
- `_p05_quantize.md`
- `_p06_scale.md`
- `_p07_hsl.md`
- `_p08_oneclick.md`

I'll write them in Chinese with verbatim code quotes. Let me verify a few vendor details first (quick grep of vendor-palette for wuquant/euclidean-bt709 and alpha handling) since section 5 depends on it. Let me do that now, quickly, before writing section 5.

[assistant • bash]
{"command":"cd /tmp/frameronin/pretty && grep -nE \"wuquant|euclidean-bt709|WuQuant|function [A-Za-z]+\\(|class [A-Za-z]+|nearest|dither|alpha|transparent\" ae4ad8b07dd9f131__vendor-palette.js | cut -c1-200 | sed -n '1,90p'","description":"Skim vendor-palette.js for quantizer algorithms"}

[tool • bash]
<acp tokens="1.0K" type="bash" time="2026-12-10 21:38:23">m00093</acp>
42:function dt(t) {
45:function It(t, i, e) {
67:function F(t) {
70:function Ct(t, i, e) {
74:function Gt(t, i, e) {
78:function ni(t, i, e) {
81:function D(t) {
84:function G(t) {
87:function ft(t, i) {
103:function mt(t, i, e) {
122:function gt(t) {
125:function Nt(t, i, e) {
129:function nt(t, i, e) {
136:function Mt(t) {
139:function qt(t, i, e) {
145:function pt(t) {
148:function Dt(t, i, e) {
154:function ui(t, i, e) {
192:  Ht = class extends j {
208:  Lt = class extends Ht {
213:  Wt = class extends Ht {
218:  A = class extends j {
315:var Tt = class extends j {
327:  _t = class extends j {
336:  Qt = class extends _t {
341:  Ut = class extends _t {
346:  Ft = class extends _t {
351:  ut = class extends j {
366:  jt = class extends ut {
371:  Ot = class extends ut {
376:  Xt = class extends ut {
381:  $t = class extends j {
405:  WuQuant: () => Y,
570:function xt(t, i) {
598:    _nearestPointFromCache(t) {
602:      let e = this._nearestPointFromCache("" + i.uint32);
715:  w = class extends rt {
809:        const u = this._radPower[m++] / w._alphaRadBias;
859:l(B, "_alphaBiasShift", 10);
860:l(B, "_initAlpha", 1 << w._alphaBiasShift);
863:l(B, "_alphaRadBiasShift", w._alphaBiasShift + w._radBiasShift);
864:l(B, "_alphaRadBias", 1 << w._alphaRadBiasShift);
877:  S = class extends rt {
971:        const u = this._radPower[m++] / S._alphaRadBias;
1021:l(R, "_alphaBiasShift", 10);
1022:l(R, "_initAlpha", 1 << S._alphaBiasShift);
1025:l(R, "_alphaRadBiasShift", S._alphaBiasShift + S._radBiasShift);
1026:l(R, "_alphaRadBias", 1 << S._alphaRadBiasShift);
1137:  Vt = class extends rt {
1201:function J(t, i, e, s) {
1215:function Z(t, i, e) {
1226:function V(t, i, e, s, a) {
1235:function K(t, i, e) {
1247:        l(this, "alphaMinimum"),
1248:        l(this, "alphaMaximum"));
1251:  f = class extends rt {
1257:        l(this, "_alphas"),
1271:        l(this, "_alphaMaxSideIndex"),
1273:        l(this, "_alphaSideSize"),
1293:            n = this._alphas[i] / e,
1332:        (this._alphas = $(this._colors + 1)),
1349:          (this._alphas[m] += o.a),
1380:      const p = new Q(this._alphaMaxSideIndex * this._maxSideIndex, 99);
1381:      for (let x = 1; x <= this._alphaMaxSideIndex; ++x) {
1434:        i[t.alphaMaximum][t.redMaximum][t.greenMaximum][t.blueMaximum] -
1435:        i[t.alphaMaximum][t.redMaximum][t.greenMinimum][t.blueMaximum] -
1436:        i[t.alphaMaximum][t.redMinimum][t.greenMaximum][t.blueMaximum] +
1437:        i[t.alphaMaximum][t.redMinimum][t.greenMinimum][t.blueMaximum] -
1438:        i[t.alphaMinimum][t.redMaximum][t.greenMaximum][t.blueMaximum] +
1439:        i[t.alphaMinimum][t.redMaximum][t.greenMinimum][t.blueMaximum] +
1440:        i[t.alphaMinimum][t.redMinimum][t.greenMaximum][t.blueMaximum] -
1441:        i[t.alphaMinimum][t.redMinimum][t.greenMinimum][t.blueMaximum] -
1442:        (i[t.alphaMaximum][t.redMaximum][t.greenMaximum][t.blueMinimum] -
1443:          i[t.alphaMinimum][t.redMaximum][t.greenMaximum][t.blueMinimum] -
1444:          i[t.alphaMaximum][t.redMaximum][t.greenMinimum][t.blueMinimum] +
1445:          i[t.alphaMinimum][t.redMaximum][t.greenMinimum][t.blueMinimum] -
1446:          i[t.alphaMaximum][t.redMinimum][t.greenMaximum][t.blueMinimum] +
1447:          i[t.alphaMinimum][t.redMinimum][t.greenMaximum][t.blueMinimum] +
1448:          i[t.alphaMaximum][t.redMinimum][t.greenMinimum][t.blueMinimum] -
1449:          i[t.alphaMinimum][t.redMinimum][t.greenMinimum][t.blueMinimum])
1458:        case f._alpha:
1471:            s[t.alphaMaximum][e][t.greenMaximum][t.blueMaximum] -
1472:            s[t.alphaMaximum][e][t.greenMinimum][t.blueMaximum] -
1473:            s[t.alphaMinimum][e][t.greenMaximum][t.blueMaximum] +
1474:            s[t.alphaMinimum][e][t.greenMinimum][t.blueMaximum] -
1475:            (s[t.alphaMaximum][e][t.greenMaximum][t.blueMinimum] -
1476:              s[t.alphaMaximum][e][t.greenMinimum][t.blueMinimum] -
1477:              s[t.alphaMinimum][e][t.greenMaximum][t.blueMinimum] +
1478:              s[t.alphaMinimum][e][t.greenMinimum][t.blueMinimum]);
1482:            s[t.alphaMaximum][t.redMaximum][e][t.blueMaximum] -
