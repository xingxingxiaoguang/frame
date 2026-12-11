[assistant]
Let me read the rest of the small modules.

[assistant • read]
{"file_path":"/tmp/frameronin/pretty/e83b2d5cc8dfd223__PixelCreationResultMatte.js"}

[assistant • read]
{"file_path":"/tmp/frameronin/pretty/b0ded30f31b917e8__PixelCreationEdgeCleanup.js"}

[tool • read]
<acp tokens="6.0K" type="read" time="2026-12-10 21:33:36">m00023</acp>
<path>/private/tmp/frameronin/pretty/e83b2d5cc8dfd223__PixelCreationResultMatte.js</path>
<type>file</type>
<content>
1: import {
2:   g as Z,
3:   j as P,
4:   f as R,
5:   a as M,
6:   B as W,
7:   e as I,
8:   a8 as U,
9:   U as Y,
10:   u as G,
11:   b as q,
12:   d as z,
13:   h as ee,
14:   F as $,
15:   a9 as te,
16:   l as ae
17: } from "../8d6aa5e6289fd276/shared-runtime.js";
18: import {
19:   u as ne,
20:   aT as re,
21:   ab as oe,
22:   a$ as ie
23: } from "../02b22efa3a57bd0d/creation-core.js";
24: import {
25:   c as ce,
26:   e as le
27: } from "../f0b08b733f2f8919/chromaKey.js";
28: import {
29:   D as se
30: } from "../2ffd552be7819e37/pixelCreationProcessingDefaults.js";
31: import "../5f91c019e07b96ed/vendor-gif-decoder.js";
32: import "../5095760aa7cb5981/vendor-gif-encoder.js";
33: import "../78079857a09f8701/preload-runtime.js";
34: 
35: function me(e, t, a, o) {
36:   if (!Number.isInteger(t) || !Number.isInteger(a) || t < 1 || a < 1 || e.length !== t * a * 4 || !Number.isFinite(o) || o < 40 || o > 255) throw new Error("Invalid green-screen frame.");
37:   const i = new Uint8ClampedArray(e.length),
38:     d = new Uint8Array(t * a);
39:   for (let s = 0; s < d.length; s++) {
40:     const n = s * 4;
41:     d[s] = e[n + 3] && e[n + 1] <= Math.max(e[n], e[n + 2]) + 3 ? 1 : 0
42:   }
43:   for (let s = 0; s < a; s++)
44:     for (let n = 0; n < t; n++) {
45:       const g = (s * t + n) * 4;
46:       if (!e[g + 3]) continue;
47:       const f = e[g],
48:         h = e[g + 1],
49:         C = e[g + 2],
50:         p = Math.max(f, C);
51:       let u = h <= p ? 1 : p / Math.max(1, h),
52:         y = Math.max(h, o);
53:       if (h > p) {
54:         y = h, u *= Math.max(0, Math.min(1, (p - 2) / 4));
55:         let m = !1;
56:         if (h < o * .75 && p < 40)
57:           for (let w = -1; w <= 1; w++)
58:             for (let k = -1; k <= 1; k++) n + k >= 0 && n + k < t && s + w >= 0 && s + w < a && d[(s + w) * t + n + k] && (m = !0);
59:         m && (u = Math.max(0, Math.min(1, 1 - (h - p) / o)), y = o)
60:       }
61:       if (Math.round(u * e[g + 3]) === 0) continue;
62:       const E = Math.max(u, 1 / 255);
63:       i[g] = Math.round(Math.max(0, Math.min(255, f / E))), i[g + 1] = Math.round(Math.max(0, Math.min(255, (h - (1 - u) * y) / E))), i[g + 2] = Math.round(Math.max(0, Math.min(255, C / E))), i[g + 3] = Math.round(u * e[g + 3])
64:     }
65:   const c = new Uint8Array(d.length),
66:     l = new Int32Array(d.length);
67:   for (let s = 0; s < d.length; s++) {
68:     if (c[s] || !i[s * 4 + 3]) continue;
69:     let n = 0,
70:       g = 1,
71:       f = 0;
72:     for (l[0] = s, c[s] = 1; n < g;) {
73:       const h = l[n++],
74:         C = h % t,
75:         p = Math.floor(h / t);
76:       f = Math.max(f, i[h * 4 + 3]);
77:       for (let u = -1; u <= 1; u++)
78:         for (let y = -1; y <= 1; y++) {
79:           const E = C + y,
80:             m = p + u,
81:             w = m * t + E;
82:           E >= 0 && E < t && m >= 0 && m < a && !c[w] && i[w * 4 + 3] && (c[w] = 1, l[g++] = w)
83:         }
84:     }
85:     if (f < 26)
86:       for (let h = 0; h < g; h++) i.fill(0, l[h] * 4, l[h] * 4 + 4)
87:   }
88:   return i
89: }
90: 
91: function fe(e, t, a, o) {
92:   if (J(t, a, o), e.length !== t * a * 4) throw new Error("Invalid pixel buffer.");
93:   const i = new Uint32Array(256);
94:   let d = 0,
95:     c = 0;
96:   for (let s = 0; s < o.frameCount; s++) {
97:     const n = s % o.columns * o.frameWidth,
98:       g = Math.floor(s / o.columns) * o.frameHeight;
99:     for (let f = 0; f < o.frameHeight; f += 4)
100:       for (const h of [0, Math.min(1, o.frameWidth - 1), Math.max(0, o.frameWidth - 2), o.frameWidth - 1]) {
101:         const C = ((g + f) * t + n + h) * 4;
102:         if (e[C + 3] < 128) continue;
103:         d++;
104:         const p = e[C + 1];
105:         p >= 40 && Math.max(e[C], e[C + 2]) <= p * .2 && (i[p]++, c++)
106:       }
107:   }
108:   if (!d || c < d / 2) throw new Error("A green background could not be detected.");
109:   let l = 0;
110:   for (let s = 0; s < 256; s++)
111:     if (l += i[s], l > c / 2) return s;
112:   throw new Error("A green background could not be detected.")
113: }
114: 
115: function J(e, t, a) {
116:   if (![e, t, a.columns, a.rows, a.frameWidth, a.frameHeight, a.frameCount].every(o => Number.isInteger(o) && o > 0) || e !== a.columns * a.frameWidth || t !== a.rows * a.frameHeight || a.frameCount > a.columns * a.rows) throw new Error("Invalid frame layout.")
117: }
118: async function he(e, t, a) {
119:   const o = e.naturalWidth,
120:     i = e.naturalHeight;
121:   J(o, i, t), a?.throwIfAborted();
122:   const d = document.createElement("canvas");
123:   d.width = o, d.height = i;
124:   const c = d.getContext("2d");
125:   if (!c) throw new Error("Canvas is unavailable.");
126:   c.drawImage(e, 0, 0);
127:   const l = c.getImageData(0, 0, o, i).data,
128:     s = fe(l, o, i, t);
129:   c.clearRect(0, 0, o, i);
130:   for (let n = 0; n < t.frameCount; n++) {
131:     a?.throwIfAborted();
132:     const g = n % t.columns * t.frameWidth,
133:       f = Math.floor(n / t.columns) * t.frameHeight,
134:       h = new Uint8ClampedArray(t.frameWidth * t.frameHeight * 4);
135:     for (let u = 0; u < t.frameHeight; u++) {
136:       const y = ((f + u) * o + g) * 4;
137:       h.set(l.subarray(y, y + t.frameWidth * 4), u * t.frameWidth * 4)
138:     }
139:     const C = me(h, t.frameWidth, t.frameHeight, s),
140:       p = c.createImageData(t.frameWidth, t.frameHeight);
141:     p.data.set(C), c.putImageData(p, g, f), await new Promise(u => setTimeout(u, 0))
142:   }
143:   return a?.throwIfAborted(), d
144: }
145: const _ = {
146:     model: "color",
147:     blackPoint: 0,
148:     whitePoint: 100,
149:     density: 1,
150:     despill: 0
151:   },
152:   S = e => Math.max(0, Math.min(1, e));
153: 
154: function K(e) {
155:   return {
156:     ..._,
157:     background: e,
158:     model: e === "black" ? "black" : "color",
159:     blackPoint: e === "black" ? 0 : 1,
160:     colorTolerance: e === "black" ? 0 : 3,
161:     despill: ["blue", "green", "magenta"].includes(e) ? 20 : 0
162:   }
163: }
164: 
165: function de(e, t, a = _) {
166:   const o = a.model === "black",
167:     i = o ? [0, 0, 0] : t.map(m => S(m / 255)),
168:     d = i[1] > i[0] ? i[2] > i[1] ? 2 : 1 : i[2] > i[0] ? 2 : 0,
169:     c = (d + 1) % 3,
170:     l = (d + 2) % 3,
171:     s = i[d] - Math.max(i[c], i[l]),
172:     n = S(a.blackPoint / 100),
173:     g = Math.max(n + .001, S(a.whitePoint / 100)),
174:     f = Math.max(.2, Math.min(3, a.density)),
175:     h = S(a.despill / 100),
176:     C = Math.max(0, Math.min(20, a.colorTolerance ?? 0)),
177:     p = Math.min(...i),
178:     u = Math.max(...i),
179:     y = [0, 1, 2].filter(m => u - p > .05 && (i[m] - p) / (u - p) > .65),
180:     E = [0, 1, 2].filter(m => !y.includes(m));
181:   for (let m = 0; m < e.length; m += 4) {
182:     const w = e[m + 3] / 255;
183:     if (!w) {
184:       e.fill(0, m, m + 4);
185:       continue
186:     }
187:     let k = 0,
188:       D = 0;
189:     if (o) k = Math.max(e[m], e[m + 1], e[m + 2]) / 255;
190:     else
191:       for (let v = 0; v < 3; v++) {
192:         const A = e[m + v] / 255,
193:           r = i[v],
194:           x = A < r ? (r - A) / r : A > r ? (A - r) / (1 - r) : 0;
195:         k = Math.max(k, x);
196:         const b = A < r ? (r - A - .5 / 255) / r : A > r ? (A - r - .5 / 255) / (1 - r) : 0;
197:         D = Math.max(D, b)
198:       }
199:     if (a.model === "smoke" && s > .05) {
200:       const v = (e[m + d] - Math.max(e[m + c], e[m + l])) / 255;
201:       k = Math.max(D, S(1 - v / s))
202:     }
203:     const B = C > 0 ? Math.max(Math.abs(e[m] - i[0] * 255), Math.abs(e[m + 1] - i[1] * 255), Math.abs(e[m + 2] - i[2] * 255)) : 0,
204:       H = C > 0 ? S((B - C) / C) : 1,
205:       j = Math.pow(S((k - n) / (g - n)), 1 / f) * w * H;
206:     if (Math.round(j * 255) === 0 || k === 0) {
207:       e.fill(0, m, m + 4);
208:       continue
209:     }
210:     for (let v = 0; v < 3; v++) e[m + v] = 255 * S((e[m + v] / 255 - (1 - k) * i[v]) / k);
211:     if (h > 0 && y.length && E.length) {
212:       let v = 0,
213:         A = 255;
214:       for (const b of E) v = Math.max(v, e[m + b]);
215:       for (const b of y) A = Math.min(A, e[m + b]);
216:       const r = Math.max(0, A - v),
217:         x = h * (a.background ? 1 - k : 1);
218:       for (const b of y) e[m + b] -= r * x
219:     }
220:     e[m + 3] = Math.round(j * 255)
221:   }
222: }
223: 
224: function ge(e, t, a) {
225:   const o = document.createElement("canvas");
226:   o.width = e.naturalWidth, o.height = e.naturalHeight;
227:   const i = o.getContext("2d");
228:   i.drawImage(e, 0, 0);
229:   const d = i.getImageData(0, 0, o.width, o.height);
230:   return de(d.data, t, a), i.putImageData(d, 0, 0), o
231: }
232: const L = {
233:   blue: [0, 0, 255],
234:   green: [0, 255, 0],
235:   black: [0, 0, 0],
236:   white: [255, 255, 255],
237:   magenta: [255, 0, 255]
238: };
239: 
240: function ue(e) {
241:   return Object.keys(L).reduce((t, a) => {
242:     const o = i => L[i].reduce((d, c, l) => d + (c - e[l]) ** 2, 0);
243:     return o(a) < o(t) ? a : t
244:   }, "black")
245: }
246: 
247: function Me([e, t, a], o) {
248:   return o === "blue" ? a > e + 30 && a > t + 20 : o === "green" ? t > e + 30 && t > a + 20 : o === "magenta" ? e > t + 25 && a > t + 25 : o === "white" ? Math.min(e, t, a) > 210 && Math.max(e, t, a) - Math.min(e, t, a) < 25 : Math.max(e, t, a) < 32
249: }
250: 
251: function pe(e, t) {
252:   if (t === "black") return [0, 0, 0];
253:   const a = Math.max(1, Math.ceil(e.length / 4 / 2e4)),
254:     o = new Map;
255:   let i = 0;
256:   for (let c = 0; c < e.length; c += a * 4) {
257:     if (e[c + 3] < 240) continue;
258:     i++;
259:     const l = [e[c], e[c + 1], e[c + 2]];
260:     if (!Me(l, t)) continue;
261:     const s = l[0] >> 3 << 10 | l[1] >> 3 << 5 | l[2] >> 3,
262:       n = o.get(s) ?? [];
263:     n.push(l), o.set(s, n)
264:   }
265:   const d = [...o.values()].sort((c, l) => l.length - c.length)[0];
266:   return !d || d.length < Math.max(8, i * .05) ? null : [0, 1, 2].map(c => d.map(l => l[c]).sort((l, s) => l - s)[Math.floor(d.length / 2)])
267: }
268: 
269: function Q(e, t) {
270:   if (t === "black") return [0, 0, 0];
271:   const a = document.createElement("canvas"),
272:     o = Math.min(1, 512 / Math.max(e.naturalWidth, e.naturalHeight));
273:   a.width = Math.max(1, Math.round(e.naturalWidth * o)), a.height = Math.max(1, Math.round(e.naturalHeight * o));
274:   const i = a.getContext("2d");
275:   return i.imageSmoothingEnabled = !1, i.drawImage(e, 0, 0, a.width, a.height), pe(i.getImageData(0, 0, a.width, a.height).data, t)
276: }
277: 
278: function xe({
279:   value: e,
280:   onChange: t,
281:   onKeyColorChange: a,
282:   sourceImage: o,
283:   disabled: i = !1,
284:   showHints: d = !0,
285:   toolbar: c,
286:   translate: l
287: }) {
288:   const {
289:     t: s
290:   } = Z(), n = l ?? s, g = f => {
291:     let h = L[f];
292:     try {
293:       h = o ? Q(o, f) ?? h : h
294:     } catch {}
295:     a?.(h), t(K(f))
296:   };
297:   return P("div", {
298:     children: [P(R, {
299:       wrap: !0,
300:       style: {
301:         marginBottom: 10
302:       },
303:       children: [c, Object.keys(L).map(f => M(W, {
304:         disabled: i,
305:         type: e.background === f ? "primary" : "default",
306:         "aria-pressed": e.background === f,
307:         onClick: () => g(f),
308:         children: n(`effectMatteBackground_${f}`)
309:       }, f)), M(W, {
310:         disabled: i,
311:         onClick: () => t({
312:           ...e.background ? K(e.background) : _,
313:           model: e.model
314:         }),
315:         children: n("effectMatteReset")
316:       })]
317:     }), d && M(I.Text, {
318:       type: "secondary",
319:       style: {
320:         display: "block",
321:         marginBottom: 10
322:       },
323:       children: n("effectMatteBackgroundHint")
324:     }), e.model !== "black" && M("div", {
325:       children: M(U, {
326:         disabled: i,
327:         value: e.model,
328:         onChange: f => t({
329:           ...e,
330:           model: f
331:         }),
332:         options: [{
333:           label: n("effectMatteColor"),
334:           value: "color"
335:         }, {
336:           label: n("effectMatteSmoke"),
337:           value: "smoke"
338:         }]
339:       })
340:     }), d && M(I.Text, {
341:       type: "secondary",
342:       style: {
343:         display: "block",
344:         marginTop: 8
345:       },
346:       children: n(e.model === "black" ? "effectMatteBlackScreenHint" : e.model === "color" ? "effectMatteColorHint" : "effectMatteSmokeHint")
347:     }), M("div", {
348:       style: {
349:         marginTop: 12,
350:         display: "grid",
351:         gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
352:         gap: "12px 24px"
353:       },
354:       children: [
355:         ["colorTolerance", "effectMatteColorTolerance", 0, 20, 1],
356:         ["blackPoint", "effectMatteBlackPoint", 0, 20, .1],
357:         ["whitePoint", "effectMatteWhitePoint", 50, 100, 1],
358:         ["density", "effectMatteDensity", .2, 3, .05],
359:         ["despill", "effectMatteDespill", 0, 100, 1]
360:       ].filter(([f]) => (e.model !== "black" || !["despill", "colorTolerance"].includes(f)) && (e.background !== "white" || f !== "despill")).map(([f, h, C, p, u]) => P("div", {
361:         children: [P(I.Text, {
362:           children: [n(h), " · ", e[f] ?? 0]
363:         }), M(Y, {
364:           disabled: i,
365:           min: C,
366:           max: p,
367:           step: u,
368:           value: e[f] ?? 0,
369:           ariaLabelForHandle: n(h),
370:           onChange: y => t({
371:             ...e,
372:             [f]: y
373:           })
374:         })]
375:       }, f))
376:     })]
377:   })
378: }
379: 
380: function Ee({
381:   sequenceUrl: e,
382:   animationUrl: t,
383:   duration: a,
384:   backgroundColor: o,
385:   previewBackgroundStyle: i,
386:   onApply: d
387: }) {
388:   const {
389:     t: c
390:   } = ne(), [l, s] = G(null), [n, g] = G({
391:     color: o,
392:     ...se,
393:     mode: "chroma",
394:     effects: {
395:       ..._
396:     }
397:   }), [f, h] = G(null), [C, p] = G(!1), [u, y] = G(!1), E = q(null);
398:   z(() => () => E.current?.abort(), []), z(() => {
399:     E.current?.abort(), y(!1), s(null), h(null), p(!1);
400:     const r = new Image;
401:     return r.onload = () => s({
402:       image: r,
403:       url: e
404:     }), r.onerror = () => p(!0), r.src = e, () => {
405:       r.onload = null, r.onerror = null
406:     }
407:   }, [e]), z(() => {
408:     if (!l || l.url !== e) return;
409:     const r = new AbortController,
410:       x = window.setTimeout(async () => {
411:         try {
412:           const b = n.color.slice(1).match(/.{2}/g).map(F => parseInt(F, 16)),
413:             T = n.mode === "greenGlow" ? await he(l.image, (await re(e, a, t, r.signal)).layout, r.signal) : n.mode === "effects" ? ge(l.image, b, n.effects) : ce(l.image, b, n.tolerance, n.smoothness, n.spill);
414:           if (r.signal.aborted) return;
415:           n.mode === "chroma" && le(T, Math.min(5, Math.round(n.erosion / 10))), h({
416:             canvas: T,
417:             settings: n,
418:             source: l
419:           }), p(!1)
420:         } catch {
421:           r.signal.aborted || p(!0)
422:         }
423:       }, 160);
424:     return () => {
425:       window.clearTimeout(x), r.abort()
426:     }
427:   }, [l, n, e, a, t]);
428:   const m = f && f.source === l && l?.url === e ? f : null,
429:     w = m?.canvas,
430:     k = m?.settings === n && !C ? m : null,
431:     D = ee(r => {
432:       if (r) {
433:         if (!w) {
434:           r.replaceChildren();
435:           return
436:         }
437:         w.setAttribute("role", "img"), w.setAttribute("aria-label", c("pixelCreationCutoutResult")), Object.assign(w.style, {
438:           display: "block",
439:           width: "100%",
440:           height: "auto",
441:           imageRendering: "pixelated"
442:         }), r.firstChild !== w && r.replaceChildren(w)
443:       }
444:     }, [w, c]),
445:     B = n.mode === "effects" && n.effects.model === "black",
446:     H = n.mode === "greenGlow",
447:     j = () => {
448:       if (n.mode === "effects") {
449:         g(T => ({
450:           ...T,
451:           mode: "chroma"
452:         }));
453:         return
454:       }
455:       if (n.effects.background) {
456:         g(T => ({
457:           ...T,
458:           mode: "effects"
459:         }));
460:         return
461:       }
462:       let r = n.color.slice(1).match(/.{2}/g).map(T => parseInt(T, 16));
463:       const x = ue(r);
464:       try {
465:         l && (r = Q(l.image, x) ?? r)
466:       } catch {}
467:       const b = "#" + r.map(T => T.toString(16).padStart(2, "0")).join("");
468:       g(T => ({
469:         ...T,
470:         color: b,
471:         mode: "effects",
472:         effects: K(x)
473:       }))
474:     },
475:     v = async () => {
476:       if (!k || u) return;
477:       const r = new AbortController;
478:       E.current = r, y(!0);
479:       try {
480:         const x = await ie(k.canvas, a, r.signal, t);
481:         d(x)
482:       } catch {
483:         r.signal.aborted || p(!0)
484:       } finally {
485:         r.signal.aborted || y(!1)
486:       }
487:     }, A = P(R, {
488:       wrap: !0,
489:       children: [n.mode === "chroma" && P($, {
490:         children: [M(W, {
491:           disabled: u,
492:           onClick: () => g(r => ({
493:             ...r,
494:             color: "#00ff00"
495:           })),
496:           children: c("chromaGreen")
497:         }), M(W, {
498:           disabled: u,
499:           onClick: () => g(r => ({
500:             ...r,
501:             color: "#0000ff"
502:           })),
503:           children: c("chromaBlue")
504:         })]
505:       }), !H && P($, {
506:         children: [M(I.Text, {
507:           children: c("chromaColor")
508:         }), M(te, {
509:           disabled: u || B,
510:           disabledAlpha: !0,
511:           value: n.color,
512:           showText: !0,
513:           onChange: (r, x) => g(b => ({
514:             ...b,
515:             color: x
516:           }))
517:         })]
518:       }), M(W, {
519:         type: n.mode === "effects" ? "primary" : "default",
520:         "aria-pressed": n.mode === "effects",
521:         disabled: u,
522:         onClick: j,
523:         children: c("pixelCreationEffectMatte")
524:       }), M(W, {
525:         type: H ? "primary" : "default",
526:         "aria-pressed": H,
527:         disabled: u,
528:         onClick: () => g(r => ({
529:           ...r,
530:           mode: r.mode === "greenGlow" ? "chroma" : "greenGlow"
531:         })),
532:         children: c("pixelCreationGreenGlowMatte")
533:       })]
534:     });
535:   return P(R, {
536:     orientation: "vertical",
537:     size: 12,
538:     style: {
539:       width: "100%"
540:     },
541:     children: [n.mode === "chroma" && M(I.Text, {
542:       type: "secondary",
543:       children: c("chromaPreviewCheckHint")
544:     }), H && M(I.Text, {
545:       type: "secondary",
546:       children: c("pixelCreationGreenGlowHint")
547:     }), n.mode !== "effects" ? A : M(xe, {
548:       value: n.effects,
549:       disabled: u,
550:       showHints: !1,
551:       toolbar: A,
552:       sourceImage: l?.image,
553:       translate: c,
554:       onChange: r => g(x => ({
555:         ...x,
556:         effects: r
557:       })),
558:       onKeyColorChange: r => g(x => ({
559:         ...x,
560:         color: "#" + r.map(b => b.toString(16).padStart(2, "0")).join("")
561:       }))
562:     }), P("div", {
563:       style: {
564:         display: "grid",
565:         gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
566:         gap: 16
567:       },
568:       children: [P("div", {
569:         children: [M(I.Text, {
570:           strong: !0,
571:           children: c(B || H ? "imgOriginalPreview" : "chromaPickHint")
572:         }), M("div", {
573:           style: {
574:             maxHeight: 420,
575:             overflow: "auto"
576:           },
577:           children: M("img", {
578:             src: e,
579:             alt: c("imgOriginalPreview"),
580:             style: {
581:               display: "block",
582:               width: "100%",
583:               height: "auto",
584:               imageRendering: "pixelated",
585:               cursor: B || H ? "default" : "crosshair"
586:             },
587:             onClick: r => {
588:               if (!l || l.url !== e || u || B || H) return;
589:               const x = l.image,
590:                 b = r.currentTarget.getBoundingClientRect(),
591:                 T = Math.min(x.naturalWidth - 1, Math.max(0, Math.floor((r.clientX - b.left) * x.naturalWidth / b.width))),
592:                 F = Math.min(x.naturalHeight - 1, Math.max(0, Math.floor((r.clientY - b.top) * x.naturalHeight / b.height))),
593:                 O = document.createElement("canvas");
594:               O.width = O.height = 1;
595:               const X = O.getContext("2d");
596:               X.drawImage(x, T, F, 1, 1, 0, 0, 1, 1);
597:               const V = "#" + [...X.getImageData(0, 0, 1, 1).data.slice(0, 3)].map(N => N.toString(16).padStart(2, "0")).join("");
598:               g(N => ({
599:                 ...N,
600:                 color: V
601:               }))
602:             }
603:           })
604:         })]
605:       }), P("div", {
606:         children: [M(I.Text, {
607:           strong: !0,
608:           children: c("imgPreview")
609:         }), M("div", {
610:           ref: D,
611:           style: {
612:             maxHeight: 420,
613:             minHeight: 100,
614:             overflow: "auto",
615:             background: "repeating-conic-gradient(#c9bfb0 0% 25%, #e4dbcf 0% 50%) 50% / 16px 16px",
616:             ...i
617:           }
618:         })]
619:       })]
620:     }), n.mode === "chroma" && M("div", {
621:       style: {
622:         display: "grid",
623:         gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
624:         gap: "12px 24px"
625:       },
626:       children: [
627:         ["tolerance", "chromaTolerance", 5],
628:         ["smoothness", "chromaSmoothness", 5],
629:         ["spill", "chromaSpill", 5],
630:         ["erosion", "chromaErosion", 0]
631:       ].map(([r, x, b]) => P("div", {
632:         children: [P(I.Text, {
633:           children: [c(x), " · ", n[r]]
634:         }), M(Y, {
635:           ariaLabelForHandle: c(x),
636:           min: b,
637:           max: 100,
638:           value: n[r],
639:           disabled: u,
640:           onChange: T => g(F => ({
641:             ...F,
642:             [r]: T
643:           }))
644:         })]
645:       }, r))
646:     }), w && M(oe, {
647:       sequenceUrl: e,
648:       previewCanvas: w,
649:       animationUrl: t,
650:       duration: a,
651:       label: c("pixelCreationAnimationPreview"),
652:       previewBackgroundStyle: i
653:     }), P(R, {
654:       wrap: !0,
655:       children: [M(W, {
656:         type: "primary",
657:         disabled: !k,
658:         loading: u,
659:         onClick: () => {
660:           v()
661:         },
662:         children: c("pixelCreationApplyMatte")
663:       }), !k && !C && M(ae, {
664:         size: "small"
665:       }), C && M(I.Text, {
666:         type: "danger",
667:         role: "alert",
668:         children: c(H ? "pixelCreationGreenGlowFailed" : "chromaFailed")
669:       })]
670:     })]
671:   })
672: }
673: export {
674:   Ee as
675:   default
676: };

(End of file - total 676 lines)
</content>

[tool • read]
<acp tokens="3.1K" type="read" time="2026-12-10 21:33:36">m00024</acp>
<path>/private/tmp/frameronin/pretty/b0ded30f31b917e8__PixelCreationEdgeCleanup.js</path>
<type>file</type>
<content>
1: import {
2:   u as c,
3:   b as k,
4:   d as P,
5:   a as n,
6:   M as X,
7:   j as s,
8:   f as R,
9:   e as x,
10:   I as L,
11:   C as Y,
12:   U as ee,
13:   S as Z,
14:   l as te
15: } from "../8d6aa5e6289fd276/shared-runtime.js";
16: import {
17:   u as ae,
18:   aP as re,
19:   a$ as ne
20: } from "../02b22efa3a57bd0d/creation-core.js";
21: import {
22:   D as ie,
23:   c as oe
24: } from "../95181743f1f5ca37/pixelCreationEdgeCleanup.js";
25: import "../5f91c019e07b96ed/vendor-gif-decoder.js";
26: import "../5095760aa7cb5981/vendor-gif-encoder.js";
27: import "../78079857a09f8701/preload-runtime.js";
28: 
29: function he(i) {
30:   const {
31:     t: a
32:   } = ae(), {
33:     onClose: H
34:   } = i, f = "layerPixels" in i ? i.layerPixels : void 0, {
35:     sequenceUrl: b,
36:     animationUrl: z,
37:     duration: I
38:   } = "sequenceUrl" in i ? i : {
39:     sequenceUrl: void 0,
40:     animationUrl: void 0,
41:     duration: void 0
42:   }, F = "initialPreviewBackground" in i ? i.initialPreviewBackground : void 0, [D, M] = c(F?.mode ?? "checkerboard"), [W, N] = c(F?.color ?? "#e7ded2"), _ = D === "checkerboard" ? {
43:     backgroundColor: "#ffffff",
44:     backgroundImage: "conic-gradient(#d9d9d9 25%, #ffffff 0 50%, #d9d9d9 0 75%, #ffffff 0)",
45:     backgroundSize: "20px 20px"
46:   } : {
47:     backgroundColor: W
48:   }, [d, v] = c(ie), [o, j] = c(null), [u, $] = c(null), [T, G] = c(1), [A, J] = c(2), [S, y] = c(!1), [m, q] = c(!1), E = k(null), U = k(null), g = k(null), C = k(null);
49:   P(() => {
50:     const e = new AbortController;
51:     let t;
52:     return (async () => {
53:       if (f) {
54:         const {
55:           width: p,
56:           height: B,
57:           data: V
58:         } = f;
59:         t = document.createElement("canvas"), t.width = p, t.height = B;
60:         const O = t.getContext("2d", {
61:           willReadFrequently: !0
62:         });
63:         if (!O) throw new Error("Canvas unavailable");
64:         O.putImageData(new ImageData(new Uint8ClampedArray(V), p, B), 0, 0), j({
65:           canvas: t,
66:           layout: {
67:             frameCount: 1,
68:             columns: 1,
69:             rows: 1,
70:             frameWidth: p,
71:             frameHeight: B
72:           }
73:         });
74:         return
75:       }
76:       if (!b || I === void 0) throw new Error("Image unavailable");
77:       const r = await re(b, I, z);
78:       e.signal.throwIfAborted();
79:       const l = await fetch(b, {
80:         signal: e.signal
81:       });
82:       if (!l.ok) throw new Error("Image unavailable");
83:       const h = await createImageBitmap(await l.blob());
84:       try {
85:         e.signal.throwIfAborted(), t = document.createElement("canvas"), t.width = h.width, t.height = h.height;
86:         const p = t.getContext("2d");
87:         if (!p) throw new Error("Canvas unavailable");
88:         p.drawImage(h, 0, 0), j({
89:           canvas: t,
90:           layout: r
91:         })
92:       } finally {
93:         h.close()
94:       }
95:     })().catch(() => {
96:       e.signal.aborted || y(!0)
97:     }), () => {
98:       e.abort(), t && (t.width = t.height = 0)
99:     }
100:   }, [b, z, I, f]), P(() => {
101:     if (!o) return;
102:     const e = new AbortController,
103:       t = window.setTimeout(() => {
104:         const r = document.createElement("canvas");
105:         y(!1), oe(o.canvas, r, o.layout, d, e.signal).then(() => {
106:           e.signal.throwIfAborted(), g.current && (g.current.width = g.current.height = 0), g.current = r, $({
107:             canvas: r,
108:             settings: d
109:           })
110:         }).catch(() => {
111:           r.width = r.height = 0, e.signal.aborted || y(!0)
112:         })
113:       }, 180);
114:     return () => {
115:       window.clearTimeout(t), e.abort()
116:     }
117:   }, [o, d]), P(() => () => {
118:     C.current?.abort(), g.current && (g.current.width = g.current.height = 0)
119:   }, []);
120:   const w = !!o && !!u && u.settings === d && !S;
121:   P(() => {
122:     if (!o) return;
123:     const {
124:       layout: e
125:     } = o, t = Math.min(e.frameCount, T) - 1;
126:     for (const [r, l] of [
127:         [E.current, o.canvas],
128:         [U.current, w ? u?.canvas : null]
129:       ]) {
130:       if (!r) continue;
131:       r.width = e.frameWidth, r.height = e.frameHeight;
132:       const h = r.getContext("2d");
133:       !h || !l || h.drawImage(l, t % e.columns * e.frameWidth, Math.floor(t / e.columns) * e.frameHeight, e.frameWidth, e.frameHeight, 0, 0, e.frameWidth, e.frameHeight)
134:     }
135:   }, [o, u, w, T]);
136:   const K = async () => {
137:     if (!w || !u || C.current) return;
138:     const e = new AbortController;
139:     C.current = e, q(!0);
140:     try {
141:       if ("layerPixels" in i) {
142:         const {
143:           canvas: r
144:         } = u, l = r.getContext("2d");
145:         if (!l) throw new Error("Canvas unavailable");
146:         i.onApplyPixels(l.getImageData(0, 0, r.width, r.height)), H();
147:         return
148:       }
149:       const t = await ne(u.canvas, i.duration, e.signal, i.animationUrl);
150:       if (e.signal.aborted) {
151:         URL.revokeObjectURL(t.imageUrl), URL.revokeObjectURL(t.animationUrl);
152:         return
153:       }
154:       i.onApply(t)
155:     } catch {
156:       e.signal.aborted || y(!0)
157:     } finally {
158:       C.current = null, e.signal.aborted || q(!1)
159:     }
160:   }, Q = () => {
161:     C.current?.abort(), H()
162:   };
163:   return n(X, {
164:     open: !0,
165:     title: a("pixelCreationEdgeCleanup"),
166:     width: 1e3,
167:     zIndex: f ? 1200 : void 0,
168:     style: {
169:       top: 24
170:     },
171:     onCancel: Q,
172:     onOk: () => {
173:       K()
174:     },
175:     cancelText: a("pixelCreationEdgeCancel"),
176:     okText: a("pixelCreationEdgeApply"),
177:     confirmLoading: m,
178:     okButtonProps: {
179:       disabled: !w || m
180:     },
181:     children: s(R, {
182:       orientation: "vertical",
183:       size: 12,
184:       style: {
185:         width: "100%"
186:       },
187:       children: [n(x.Text, {
188:         type: "secondary",
189:         children: a(f ? "pixelCreationLayerEdgeHint" : "pixelCreationEdgeHint")
190:       }), s(R, {
191:         wrap: !0,
192:         children: [s("label", {
193:           children: [a("pixelCreationEdgeRadius"), " ", n(L, {
194:             "aria-label": a("pixelCreationEdgeRadius"),
195:             min: 1,
196:             max: 4,
197:             precision: 0,
198:             value: d.radius,
199:             disabled: m,
200:             onChange: e => {
201:               e != null && v(t => ({
202:                 ...t,
203:                 radius: e
204:               }))
205:             }
206:           }), " px"]
207:         }), s("label", {
208:           children: [a("pixelCreationEdgeAlpha"), " ", n(L, {
209:             "aria-label": a("pixelCreationEdgeAlpha"),
210:             min: 0,
211:             max: 128,
212:             precision: 0,
213:             value: d.alphaCutoff,
214:             disabled: m,
215:             onChange: e => {
216:               e != null && v(t => ({
217:                 ...t,
218:                 alphaCutoff: e
219:               }))
220:             }
221:           })]
222:         }), n(Y, {
223:           checked: d.removeIsolated,
224:           disabled: m,
225:           onChange: e => v(t => ({
226:             ...t,
227:             removeIsolated: e.target.checked
228:           })),
229:           children: a("pixelCreationEdgeIsolated")
230:         })]
231:       }), s("div", {
232:         children: [s(x.Text, {
233:           children: [a("pixelCreationEdgeStrength"), " · ", d.strength, "%"]
234:         }), n(ee, {
235:           ariaLabelForHandle: a("pixelCreationEdgeStrength"),
236:           min: 0,
237:           max: 100,
238:           value: d.strength,
239:           disabled: m,
240:           onChange: e => v(t => ({
241:             ...t,
242:             strength: e
243:           }))
244:         })]
245:       }), s(R, {
246:         wrap: !0,
247:         children: [!f && s("label", {
248:           children: [a("pixelCreationEdgeFrame"), " ", n(L, {
249:             "aria-label": a("pixelCreationEdgeFrame"),
250:             min: 1,
251:             max: o?.layout.frameCount || 1,
252:             precision: 0,
253:             value: T,
254:             onChange: e => {
255:               e != null && G(e)
256:             }
257:           })]
258:         }), n(x.Text, {
259:           children: a("pixelCreationPreviewZoom")
260:         }), n(Z, {
261:           "aria-label": a("pixelCreationPreviewZoom"),
262:           size: "small",
263:           value: A,
264:           onChange: J,
265:           style: {
266:             width: 80
267:           },
268:           options: [1, 2, 4, 8].map(e => ({
269:             value: e,
270:             label: `${e}×`
271:           }))
272:         }), n(x.Text, {
273:           children: a("pixelCreationPreviewBackground")
274:         }), n(Z, {
275:           "aria-label": a("pixelCreationPreviewBackground"),
276:           size: "small",
277:           value: D,
278:           onChange: M,
279:           style: {
280:             width: 140
281:           },
282:           options: [{
283:             value: "checkerboard",
284:             label: a("pixelCreationPreviewBackgroundCheckerboard")
285:           }, {
286:             value: "solid",
287:             label: a("pixelCreationPreviewBackgroundSolid")
288:           }]
289:         }), n("input", {
290:           type: "color",
291:           "aria-label": a("pixelCreationPreviewBackgroundColor"),
292:           title: a("pixelCreationPreviewBackgroundColor"),
293:           value: W,
294:           style: {
295:             width: 32,
296:             height: 24,
297:             padding: 2,
298:             border: "1px solid #d9d9d9",
299:             borderRadius: 4,
300:             background: "#fff",
301:             cursor: "pointer"
302:           },
303:           onInput: e => {
304:             N(e.currentTarget.value), M("solid")
305:           }
306:         }), !w && !S && n(te, {
307:           size: "small"
308:         })]
309:       }), n("div", {
310:         style: {
311:           display: "grid",
312:           gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
313:           gap: 12
314:         },
315:         children: [
316:           ["pixelCreationEdgeBefore", E],
317:           ["pixelCreationEdgeAfter", U]
318:         ].map(([e, t]) => s("div", {
319:           children: [n(x.Text, {
320:             strong: !0,
321:             children: a(e)
322:           }), n("div", {
323:             style: {
324:               ..._,
325:               marginTop: 6,
326:               height: "min(42vh, 420px)",
327:               overflow: "auto",
328:               border: "1px solid #d9d9d9",
329:               borderRadius: 6
330:             },
331:             onScroll: r => {
332:               const l = (t === E ? U : E).current?.parentElement;
333:               l && (l.scrollTop = r.currentTarget.scrollTop, l.scrollLeft = r.currentTarget.scrollLeft)
334:             },
335:             children: n("canvas", {
336:               ref: t,
337:               role: "img",
338:               "aria-label": a(e),
339:               style: {
340:                 display: "block",
341:                 margin: "auto",
342:                 width: (o?.layout.frameWidth || 1) * A,
343:                 height: (o?.layout.frameHeight || 1) * A,
344:                 imageRendering: "pixelated"
345:               }
346:             })
347:           })]
348:         }, e))
349:       }), S && n(x.Text, {
350:         type: "danger",
351:         role: "alert",
352:         children: a("pixelCreationEdgeFailed")
353:       })]
354:     })
355:   })
356: }
357: export {
358:   he as
359:   default
360: };

(End of file - total 360 lines)
</content>

[assistant • read]
{"file_path":"/tmp/frameronin/pretty/3e13a50e46fe5d4e__PixelCreationResultQuantize.js"}

[assistant • read]
{"file_path":"/tmp/frameronin/pretty/b035e61d7dd1ea9c__PixelCreationResultScale.js"}

[assistant • read]
{"file_path":"/tmp/frameronin/pretty/f7563371816f791d__PixelCreationResultHsl.js"}

[tool • read]
<acp tokens="1.3K" type="read" time="2026-12-10 21:33:39">m00028</acp>
<path>/private/tmp/frameronin/pretty/3e13a50e46fe5d4e__PixelCreationResultQuantize.js</path>
<type>file</type>
<content>
1: import {
2:   _ as E
3: } from "../78079857a09f8701/preload-runtime.js";
4: import {
5:   u as p,
6:   b as I,
7:   d as L,
8:   a as n,
9:   M as P,
10:   j as s,
11:   f as b,
12:   e as c,
13:   I as _,
14:   C as R,
15:   U
16: } from "../8d6aa5e6289fd276/shared-runtime.js";
17: import {
18:   u as j,
19:   a$ as M
20: } from "../02b22efa3a57bd0d/creation-core.js";
21: import {
22:   a as S
23: } from "../2ffd552be7819e37/pixelCreationProcessingDefaults.js";
24: import "../5f91c019e07b96ed/vendor-gif-decoder.js";
25: import "../5095760aa7cb5981/vendor-gif-encoder.js";
26: 
27: function N({
28:   sequenceUrl: g,
29:   animationUrl: w,
30:   duration: y,
31:   onApply: v,
32:   onClose: z
33: }) {
34:   const {
35:     t
36:   } = j(), [r, d] = p(S), [A, m] = p(!1), [o, x] = p(!1), l = I(null);
37:   L(() => () => l.current?.abort(), [g]);
38:   const Q = async () => {
39:     if (l.current) return;
40:     const e = new AbortController;
41:     l.current = e, x(!0), m(!1);
42:     let a, i;
43:     try {
44:       await new Promise(h => window.setTimeout(h, 0)), e.signal.throwIfAborted();
45:       const {
46:         quantizePixelCreationCanvas: k
47:       } = await E(async () => {
48:         const {
49:           quantizePixelCreationCanvas: h
50:         } = await import("../7c5d6dbee251c87c/pixelCreationQuantize.js");
51:         return {
52:           quantizePixelCreationCanvas: h
53:         }
54:       }, []), f = await fetch(g, {
55:         signal: e.signal
56:       });
57:       if (!f.ok) throw new Error("Image unavailable");
58:       i = await createImageBitmap(await f.blob()), e.signal.throwIfAborted(), a = document.createElement("canvas"), a.width = i.width, a.height = i.height;
59:       const C = a.getContext("2d", {
60:         willReadFrequently: !0
61:       });
62:       if (!C) throw new Error("Canvas unavailable");
63:       C.drawImage(i, 0, 0), i.close(), i = void 0, await k(a, r, e.signal);
64:       const u = await M(a, y, e.signal, w);
65:       if (e.signal.aborted) {
66:         URL.revokeObjectURL(u.imageUrl), URL.revokeObjectURL(u.animationUrl);
67:         return
68:       }
69:       v(u)
70:     } catch {
71:       e.signal.aborted || m(!0)
72:     } finally {
73:       i?.close(), a && (a.width = 0, a.height = 0), l.current = null, e.signal.aborted || x(!1)
74:     }
75:   }, T = () => {
76:     l.current?.abort(), z()
77:   };
78:   return n(P, {
79:     open: !0,
80:     title: t("pixelCreationQuantize"),
81:     width: 760,
82:     onCancel: T,
83:     okText: t("pixelCreationApplyQuantize"),
84:     onOk: () => {
85:       Q()
86:     },
87:     confirmLoading: o,
88:     okButtonProps: {
89:       disabled: o
90:     },
91:     children: s(b, {
92:       orientation: "vertical",
93:       size: 16,
94:       style: {
95:         width: "100%"
96:       },
97:       children: [n(c.Text, {
98:         type: "secondary",
99:         children: t("pixelCreationQuantizeHint")
100:       }), s(b, {
101:         wrap: !0,
102:         children: [s("label", {
103:           children: [t("pixelCreationQuantizeColors"), " ", n(_, {
104:             "aria-label": t("pixelCreationQuantizeColors"),
105:             min: 2,
106:             max: 4096,
107:             precision: 0,
108:             value: r.colors,
109:             disabled: o,
110:             onChange: e => {
111:               e != null && d(a => ({
112:                 ...a,
113:                 colors: Math.max(2, Math.min(4096, Math.round(e)))
114:               }))
115:             }
116:           })]
117:         }), n(R, {
118:           checked: r.binaryAlpha,
119:           disabled: o,
120:           onChange: e => d(a => ({
121:             ...a,
122:             binaryAlpha: e.target.checked
123:           })),
124:           children: t("pixelCreationQuantizeAlpha")
125:         })]
126:       }), s("div", {
127:         children: [s(c.Text, {
128:           children: [t("pixelCreationQuantizeThreshold"), " · ", r.threshold]
129:         }), n(U, {
130:           min: 0,
131:           max: 255,
132:           step: 1,
133:           value: r.threshold,
134:           disabled: !r.binaryAlpha || o,
135:           ariaLabelForHandle: t("pixelCreationQuantizeThreshold"),
136:           marks: {
137:             0: "0",
138:             128: "128",
139:             255: "255"
140:           },
141:           onChange: e => d(a => ({
142:             ...a,
143:             threshold: e
144:           }))
145:         }), n(c.Text, {
146:           type: "secondary",
147:           children: t("pixelCreationQuantizeAlphaHint")
148:         })]
149:       }), A && n(c.Text, {
150:         type: "danger",
151:         role: "alert",
152:         children: t("pixelCreationQuantizeFailed")
153:       })]
154:     })
155:   })
156: }
157: export {
158:   N as
159:   default
160: };

(End of file - total 160 lines)
</content>

[tool • read]
<acp tokens="893" type="read" time="2026-12-10 21:33:39">m00029</acp>
<path>/private/tmp/frameronin/pretty/b035e61d7dd1ea9c__PixelCreationResultScale.js</path>
<type>file</type>
<content>
1: import {
2:   u as c,
3:   b as T,
4:   d as v,
5:   a as r,
6:   M as w,
7:   j as s,
8:   f as C,
9:   e as n,
10:   S as P,
11:   F as j,
12:   l as k
13: } from "../8d6aa5e6289fd276/shared-runtime.js";
14: import {
15:   u as H,
16:   aP as F,
17:   b0 as W,
18:   b1 as A
19: } from "../02b22efa3a57bd0d/creation-core.js";
20: import "../5f91c019e07b96ed/vendor-gif-decoder.js";
21: import "../5095760aa7cb5981/vendor-gif-encoder.js";
22: import "../78079857a09f8701/preload-runtime.js";
23: 
24: function B({
25:   sequenceUrl: u,
26:   animationUrl: p,
27:   duration: d,
28:   onApply: R,
29:   onClose: y
30: }) {
31:   const {
32:     t: a
33:   } = H(), [f, S] = c(2), [t, b] = c(null), [m, h] = c(!1), [x, g] = c(!1), i = T(null);
34:   v(() => {
35:     let e = !1;
36:     return F(u, d, p).then(o => {
37:       e || b(o)
38:     }).catch(() => {
39:       e || h(!0)
40:     }), () => {
41:       e = !0, i.current?.abort()
42:     }
43:   }, [u, p, d]);
44:   const l = t && W(t, f),
45:     L = async () => {
46:       if (!t || i.current) return;
47:       const e = new AbortController;
48:       i.current = e, g(!0), h(!1);
49:       try {
50:         const o = await A(u, d, f, e.signal, p);
51:         e.signal.aborted ? (URL.revokeObjectURL(o.imageUrl), URL.revokeObjectURL(o.animationUrl)) : R(o)
52:       } catch {
53:         e.signal.aborted || h(!0)
54:       } finally {
55:         i.current = null, e.signal.aborted || g(!1)
56:       }
57:     };
58:   return r(w, {
59:     open: !0,
60:     title: a("pixelCreationResultScale"),
61:     width: 560,
62:     onCancel: () => {
63:       i.current?.abort(), y()
64:     },
65:     onOk: () => {
66:       L()
67:     },
68:     okText: a("pixelCreationResultScaleApply"),
69:     cancelText: a("pixelCreationEdgeCancel"),
70:     confirmLoading: x,
71:     okButtonProps: {
72:       disabled: !t || x
73:     },
74:     children: s(C, {
75:       orientation: "vertical",
76:       size: 12,
77:       style: {
78:         width: "100%"
79:       },
80:       children: [r(n.Text, {
81:         type: "secondary",
82:         children: a("pixelCreationResultScaleHint")
83:       }), s(C, {
84:         children: [r(n.Text, {
85:           children: a("pixelCreationResultScaleRatio")
86:         }), r(P, {
87:           "aria-label": a("pixelCreationResultScaleRatio"),
88:           value: f,
89:           onChange: S,
90:           disabled: x,
91:           style: {
92:             width: 100
93:           },
94:           options: [2, 3, 4, 5, 6, 8].map(e => ({
95:             value: e,
96:             label: `1/${e}`
97:           }))
98:         })]
99:       }), t && l ? s(j, {
100:         children: [s(n.Text, {
101:           children: [a("pixelCreationResultScaleFrame"), ": ", t.frameWidth, " × ", t.frameHeight, " → ", l.frameWidth, " × ", l.frameHeight, " px"]
102:         }), s(n.Text, {
103:           children: [a("pixelCreationResultScaleSheet"), ": ", t.columns * t.frameWidth, " × ", t.rows * t.frameHeight, " → ", l.columns * l.frameWidth, " × ", l.rows * l.frameHeight, " px"]
104:         })]
105:       }) : !m && r(k, {
106:         size: "small"
107:       }), m && r(n.Text, {
108:         type: "danger",
109:         role: "alert",
110:         children: a("pixelCreationResultScaleFailed")
111:       })]
112:     })
113:   })
114: }
115: export {
116:   B as
117:   default
118: };

(End of file - total 118 lines)
</content>

[tool • read]
<acp tokens="2.1K" type="read" time="2026-12-10 21:33:39">m00030</acp>
<path>/private/tmp/frameronin/pretty/f7563371816f791d__PixelCreationResultHsl.js</path>
<type>file</type>
<content>
1: import {
2:   u as y,
3:   b as D,
4:   d as j,
5:   a as d,
6:   M as F,
7:   j as L,
8:   f as O,
9:   e as T,
10:   I as B,
11:   U as W,
12:   B as _,
13:   l as z
14: } from "../8d6aa5e6289fd276/shared-runtime.js";
15: import {
16:   u as $,
17:   a$ as k
18: } from "../02b22efa3a57bd0d/creation-core.js";
19: import "../5f91c019e07b96ed/vendor-gif-decoder.js";
20: import "../5095760aa7cb5981/vendor-gif-encoder.js";
21: import "../78079857a09f8701/preload-runtime.js";
22: const S = {
23:   hue: 0,
24:   lightness: 0,
25:   saturation: 0
26: };
27: 
28: function N(i, b) {
29:   const w = (b.hue % 360 + 360) % 360 / 60,
30:     f = Math.max(0, 1 + b.saturation / 100),
31:     u = Math.max(-1, Math.min(1, b.lightness / 100));
32:   if (!(!w && f === 1 && !u))
33:     for (let r = 0; r < i.length; r += 4) {
34:       if (!i[r + 3]) continue;
35:       const o = i[r] / 255,
36:         s = i[r + 1] / 255,
37:         x = i[r + 2] / 255,
38:         l = Math.max(o, s, x),
39:         H = Math.min(o, s, x),
40:         h = l - H;
41:       let g = (l + H) / 2;
42:       const v = h ? Math.min(1, h / (1 - Math.abs(2 * g - 1)) * f) : 0;
43:       let a = h ? l === o ? (s - x) / h : l === s ? (x - o) / h + 2 : (o - s) / h + 4 : 0;
44:       a = (a + w + 6) % 6, g = u < 0 ? g * (1 + u) : g + (1 - g) * u;
45:       const c = (1 - Math.abs(2 * g - 1)) * v,
46:         m = c * (1 - Math.abs(a % 2 - 1)),
47:         p = g - c / 2,
48:         R = a < 1 ? c : a < 2 ? m : a < 4 ? 0 : a < 5 ? m : c,
49:         I = a < 1 ? m : a < 3 ? c : a < 4 ? m : 0,
50:         P = a < 2 ? 0 : a < 3 ? m : a < 5 ? c : m;
51:       i[r] = Math.round((R + p) * 255), i[r + 1] = Math.round((I + p) * 255), i[r + 2] = Math.round((P + p) * 255)
52:     }
53: }
54: async function E(i, b, w) {
55:   const f = i.getContext("2d", {
56:     willReadFrequently: !0
57:   });
58:   if (!f) throw new Error("Canvas unavailable");
59:   const u = Math.max(1, Math.floor(65536 / i.width));
60:   for (let r = 0; r < i.height; r += u) {
61:     w?.throwIfAborted();
62:     const o = f.getImageData(0, r, i.width, Math.min(u, i.height - r));
63:     N(o.data, b), f.putImageData(o, 0, r), await new Promise(s => setTimeout(s, 0))
64:   }
65:   w?.throwIfAborted()
66: }
67: 
68: function Q({
69:   sequenceUrl: i,
70:   animationUrl: b,
71:   duration: w,
72:   previewBackgroundStyle: f,
73:   onApply: u,
74:   onClose: r
75: }) {
76:   const {
77:     t: o
78:   } = $(), [s, x] = y(S), [l, H] = y(null), [h, g] = y(null), [v, a] = y(!1), [c, m] = y(!1), p = D(null);
79:   j(() => {
80:     let t = !1;
81:     const e = new Image;
82:     return e.onload = () => {
83:       t || H(e)
84:     }, e.onerror = () => {
85:       t || a(!0)
86:     }, e.src = i, () => {
87:       t = !0, p.current?.abort()
88:     }
89:   }, [i]), j(() => {
90:     if (!l) return;
91:     const t = new AbortController,
92:       e = window.setTimeout(() => {
93:         (async () => {
94:           const n = document.createElement("canvas");
95:           try {
96:             const M = Math.min(1, 1024 / Math.max(l.naturalWidth, l.naturalHeight));
97:             n.width = Math.max(1, Math.round(l.naturalWidth * M)), n.height = Math.max(1, Math.round(l.naturalHeight * M));
98:             const C = n.getContext("2d");
99:             C.imageSmoothingEnabled = !1, C.drawImage(l, 0, 0, n.width, n.height);
100:             const U = n.toDataURL("image/png");
101:             await E(n, s, t.signal);
102:             const A = n.toDataURL("image/png");
103:             t.signal.aborted || (g({
104:               original: U,
105:               adjusted: A,
106:               settings: s
107:             }), a(!1))
108:           } catch {
109:             t.signal.aborted || a(!0)
110:           } finally {
111:             n.width = n.height = 0
112:           }
113:         })()
114:       }, 120);
115:     return () => {
116:       window.clearTimeout(e), t.abort()
117:     }
118:   }, [l, s]);
119:   const R = async () => {
120:     if (!l || p.current) return;
121:     const t = new AbortController;
122:     p.current = t, m(!0), a(!1);
123:     const e = document.createElement("canvas");
124:     try {
125:       e.width = l.naturalWidth, e.height = l.naturalHeight, e.getContext("2d").drawImage(l, 0, 0), await E(e, s, t.signal);
126:       const n = await k(e, w, t.signal, b);
127:       t.signal.aborted ? (URL.revokeObjectURL(n.imageUrl), URL.revokeObjectURL(n.animationUrl)) : u(n)
128:     } catch {
129:       t.signal.aborted || a(!0)
130:     } finally {
131:       e.width = e.height = 0, p.current = null, t.signal.aborted || m(!1)
132:     }
133:   }, I = () => {
134:     p.current?.abort(), r()
135:   }, P = {
136:     maxHeight: 360,
137:     overflow: "auto",
138:     background: "repeating-conic-gradient(#c9bfb0 0% 25%, #e4dbcf 0% 50%) 50% / 16px 16px",
139:     ...f
140:   };
141:   return d(F, {
142:     open: !0,
143:     title: o("pixelCreationHsl"),
144:     width: 780,
145:     onCancel: I,
146:     onOk: () => {
147:       R()
148:     },
149:     okText: o("pixelCreationHslApply"),
150:     cancelText: o("pixelCreationEdgeCancel"),
151:     confirmLoading: c,
152:     okButtonProps: {
153:       disabled: !l || !h || h.settings !== s || v || c
154:     },
155:     children: L(O, {
156:       orientation: "vertical",
157:       size: 14,
158:       style: {
159:         width: "100%"
160:       },
161:       children: [
162:         ["hue", "lightness", "saturation"].map(t => {
163:           const e = t === "hue" ? 180 : 100,
164:             n = o(`pixelCreationHsl_${t}`);
165:           return L("div", {
166:             children: [L("label", {
167:               style: {
168:                 display: "flex",
169:                 justifyContent: "space-between",
170:                 alignItems: "center"
171:               },
172:               children: [d(T.Text, {
173:                 children: n
174:               }), d(B, {
175:                 "aria-label": n,
176:                 min: -e,
177:                 max: e,
178:                 precision: 0,
179:                 value: s[t],
180:                 disabled: c,
181:                 onChange: M => {
182:                   M != null && x(C => ({
183:                     ...C,
184:                     [t]: Math.max(-e, Math.min(e, M))
185:                   }))
186:                 }
187:               })]
188:             }), d(W, {
189:               min: -e,
190:               max: e,
191:               value: s[t],
192:               disabled: c,
193:               ariaLabelForHandle: n,
194:               onChange: M => x(C => ({
195:                 ...C,
196:                 [t]: M
197:               }))
198:             })]
199:           }, t)
200:         }), d(_, {
201:           disabled: c,
202:           onClick: () => x({
203:             ...S
204:           }),
205:           children: o("effectMatteReset")
206:         }), h ? d("div", {
207:           style: {
208:             display: "grid",
209:             gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
210:             gap: 12
211:           },
212:           children: [
213:             ["original", "imgOriginalPreview"],
214:             ["adjusted", "imgPreview"]
215:           ].map(([t, e]) => L("div", {
216:             children: [d(T.Text, {
217:               strong: !0,
218:               children: o(e)
219:             }), d("div", {
220:               style: P,
221:               children: d("img", {
222:                 src: h[t],
223:                 alt: o(e),
224:                 style: {
225:                   display: "block",
226:                   width: "100%",
227:                   imageRendering: "pixelated"
228:                 }
229:               })
230:             })]
231:           }, t))
232:         }) : !v && d(z, {
233:           size: "small"
234:         }), v && d(T.Text, {
235:           type: "danger",
236:           role: "alert",
237:           children: o("pixelCreationHslFailed")
238:         })
239:       ]
240:     })
241:   })
242: }
243: export {
244:   Q as
245:   default
246: };

(End of file - total 246 lines)
</content>

[assistant • read]
{"file_path":"/tmp/frameronin/pretty/da40197139924cfc__PixelCreationContinue.js"}

[assistant • read]
{"file_path":"/tmp/frameronin/pretty/e78c41cd7ad51696__PixelCreationNamedExport.js"}

[assistant • read]
{"file_path":"/tmp/frameronin/pretty/e169ac13b478536c__pixelCreationGodotExample.js"}

[tool • read]
<acp tokens="1.5K" type="read" time="2026-12-10 21:33:44">m00034</acp>
<path>/private/tmp/frameronin/pretty/da40197139924cfc__PixelCreationContinue.js</path>
<type>file</type>
<content>
1: import {
2:   g as G,
3:   u,
4:   b as J,
5:   d as j,
6:   a as l,
7:   M as N,
8:   j as m,
9:   f as B,
10:   e as M,
11:   S as V,
12:   R as x,
13:   l as _,
14:   B as q
15: } from "../8d6aa5e6289fd276/shared-runtime.js";
16: import {
17:   aP as D,
18:   b2 as K
19: } from "../02b22efa3a57bd0d/creation-core.js";
20: import "../5f91c019e07b96ed/vendor-gif-decoder.js";
21: import "../5095760aa7cb5981/vendor-gif-encoder.js";
22: import "../78079857a09f8701/preload-runtime.js";
23: 
24: function te({
25:   sources: b,
26:   initialId: P,
27:   initialOriginal: T,
28:   loadSource: y,
29:   onChoose: F,
30:   onClose: C
31: }) {
32:   const {
33:     t: r
34:   } = G(), [H, O] = u(P), [A, E] = u(T ? "original" : "cutout"), [g, v] = u(null), [U, R] = u(null), f = J(y);
35:   f.current = y;
36:   const [c, w] = u(null), [n, S] = u(!1), [k, p] = u(!1), a = b.find(e => e.id === H) || b[0], o = a?.cutoutUrl || a?.originalUrl ? a : U?.id === a?.id ? U : void 0, h = o && (A === "original" ? !!o.originalUrl : !o.cutoutUrl), s = o ? h ? o.originalUrl : o.cutoutUrl : "", d = o?.duration, $ = o ? h ? o.originalAnimationUrl : o.cutoutAnimationUrl : void 0, i = g?.url === s ? g.layout : null;
37:   j(() => {
38:     let e = !1;
39:     return R(null), a && !a.cutoutUrl && !a.originalUrl && f.current && f.current(a.id).then(t => {
40:       e || R(t)
41:     }).catch(() => {
42:       e || p(!0)
43:     }), () => {
44:       e = !0
45:     }
46:   }, [a?.id, a?.cutoutUrl, a?.originalUrl]), j(() => {
47:     let e = !1,
48:       t = "";
49:     return w(null), v(null), p(!1), s && d && (async () => {
50:       const L = await fetch(s);
51:       if (!L.ok) throw new Error("Source unavailable");
52:       const z = await L.blob();
53:       if (e) return;
54:       t = URL.createObjectURL(z);
55:       const W = await D(t, d, $);
56:       e || v({
57:         url: s,
58:         previewUrl: t,
59:         layout: W
60:       })
61:     })().catch(() => {
62:       e || p(!0)
63:     }), () => {
64:       e = !0, t && URL.revokeObjectURL(t)
65:     }
66:   }, [s, d, $]);
67:   const I = async () => {
68:     if (!(!i || c === null || !d || n)) {
69:       S(!0);
70:       try {
71:         const e = await K(s, d, c, i);
72:         await F(e) && C()
73:       } catch {
74:         p(!0)
75:       } finally {
76:         S(!1)
77:       }
78:     }
79:   };
80:   return l(N, {
81:     open: !0,
82:     title: r("pixelCreationContinue"),
83:     width: 840,
84:     onCancel: C,
85:     closable: !n,
86:     maskClosable: !n,
87:     keyboard: !n,
88:     footer: l(q, {
89:       type: "primary",
90:       loading: n,
91:       disabled: !i || c === null,
92:       onClick: () => {
93:         I()
94:       },
95:       children: r("pixelCreationUseFrame")
96:     }),
97:     children: m(B, {
98:       orientation: "vertical",
99:       size: 16,
100:       style: {
101:         width: "100%"
102:       },
103:       children: [l(M.Text, {
104:         type: "secondary",
105:         children: r("pixelCreationContinueHint")
106:       }), m(B, {
107:         wrap: !0,
108:         children: [l(V, {
109:           "aria-label": r("pixelCreationResultTitle"),
110:           value: a?.id,
111:           disabled: n,
112:           style: {
113:             minWidth: 160
114:           },
115:           options: b.map(e => ({
116:             value: e.id,
117:             label: e.label
118:           })),
119:           onChange: O
120:         }), m(x.Group, {
121:           disabled: n,
122:           value: h ? "original" : "cutout",
123:           onChange: e => E(e.target.value),
124:           children: [l(x.Button, {
125:             value: "cutout",
126:             disabled: !o?.cutoutUrl,
127:             children: r("pixelCreationCutoutResult")
128:           }), l(x.Button, {
129:             value: "original",
130:             disabled: !o?.originalUrl,
131:             children: r("pixelCreationOriginalResult")
132:           })]
133:         })]
134:       }), k && l(M.Text, {
135:         type: "danger",
136:         role: "alert",
137:         children: r("pixelCreationContinueFailed")
138:       }), i ? l("div", {
139:         style: {
140:           maxHeight: "55vh",
141:           overflow: "auto",
142:           display: "grid",
143:           gridTemplateColumns: "repeat(auto-fill, minmax(88px, 1fr))",
144:           gap: 10
145:         },
146:         children: Array.from({
147:           length: i.frameCount
148:         }, (e, t) => l("button", {
149:           type: "button",
150:           "aria-label": r("pixelCreationFrameLabel", {
151:             index: t + 1
152:           }),
153:           "aria-pressed": c === t,
154:           disabled: n,
155:           onClick: () => w(t),
156:           style: {
157:             position: "relative",
158:             minHeight: 88,
159:             aspectRatio: `${i.frameWidth} / ${i.frameHeight}`,
160:             border: `3px solid ${c===t?"#b55233":"#c9bfb0"}`,
161:             borderRadius: 6,
162:             cursor: "pointer",
163:             backgroundColor: "#e4dbcf",
164:             backgroundImage: `url(${JSON.stringify(g?.previewUrl)})`,
165:             backgroundRepeat: "no-repeat",
166:             backgroundSize: `${i.columns*100}% ${i.rows*100}%`,
167:             backgroundPosition: `${t%i.columns/Math.max(1,i.columns-1)*100}% ${Math.floor(t/i.columns)/Math.max(1,i.rows-1)*100}%`,
168:             imageRendering: "pixelated"
169:           },
170:           children: l("span", {
171:             style: {
172:               position: "absolute",
173:               bottom: 2,
174:               left: 2,
175:               background: "#fff",
176:               color: "#3d3428",
177:               padding: "0 4px",
178:               borderRadius: 3
179:             },
180:             children: t + 1
181:           })
182:         }, t))
183:       }) : !k && l(_, {})]
184:     })
185:   })
186: }
187: export {
188:   te as
189:   default
190: };

(End of file - total 190 lines)
</content>

[tool • read]
<acp tokens="1.8K" type="read" time="2026-12-10 21:33:44">m00035</acp>
<path>/private/tmp/frameronin/pretty/e78c41cd7ad51696__PixelCreationNamedExport.js</path>
<type>file</type>
<content>
1: import {
2:   g as I,
3:   u as w,
4:   b as R,
5:   d as F,
6:   a as s,
7:   M as L,
8:   j as S,
9:   f as A,
10:   e as N,
11:   i as k,
12:   A as $,
13:   F as B
14: } from "../8d6aa5e6289fd276/shared-runtime.js";
15: import {
16:   aP as T,
17:   b3 as D,
18:   b4 as O,
19:   a8 as U
20: } from "../02b22efa3a57bd0d/creation-core.js";
21: import "../5f91c019e07b96ed/vendor-gif-decoder.js";
22: import "../5095760aa7cb5981/vendor-gif-encoder.js";
23: import "../78079857a09f8701/preload-runtime.js";
24: 
25: function b(e) {
26:   const a = e.trim();
27:   return a.length > 0 && a.length <= 80 && !/[<>:"/\\|?*\u0000-\u001f]/.test(a) && !/[. ]$/.test(a) && !/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(a)
28: }
29: 
30: function z(e, a, g) {
31:   if (e = e.trim(), !b(e)) throw new Error("Invalid action name");
32:   const {
33:     frameCount: c,
34:     frameWidth: t,
35:     frameHeight: n,
36:     columns: p,
37:     rows: i
38:   } = a;
39:   if (![c, t, n, p, i].every(m => Number.isSafeInteger(m) && m > 0) || c > p * i) throw new Error("Invalid frame grid");
40:   return {
41:     frames: Array.from({
42:       length: c
43:     }, (m, l) => {
44:       const o = D(a, l);
45:       return {
46:         filename: `${e}_${String(l).padStart(3,"0")}`,
47:         frame: {
48:           x: o.x,
49:           y: o.y,
50:           w: o.width,
51:           h: o.height
52:         },
53:         rotated: !1,
54:         trimmed: !1,
55:         spriteSourceSize: {
56:           x: 0,
57:           y: 0,
58:           w: t,
59:           h: n
60:         },
61:         sourceSize: {
62:           w: t,
63:           h: n
64:         },
65:         duration: a.frameDelays?.[l] ?? g
66:       }
67:     }),
68:     meta: {
69:       app: "FrameRonin",
70:       version: "1",
71:       image: `${e}.png`,
72:       format: "RGBA8888",
73:       size: {
74:         w: p * t,
75:         h: i * n
76:       },
77:       scale: "1",
78:       frameTags: [{
79:         name: e,
80:         from: 0,
81:         to: c - 1,
82:         direction: "forward"
83:       }]
84:     }
85:   }
86: }
87: async function M(e, a, g, c, t) {
88:   if (t?.(0), e = e.trim(), !b(e)) throw new Error("Invalid action name");
89:   const [n, p] = await Promise.all([fetch(a), T(a, c, g)]);
90:   if (!n.ok) throw new Error("Could not read the sequence image");
91:   let i = await n.blob();
92:   if (t?.(50), i.type !== "image/png") {
93:     const l = await createImageBitmap(i);
94:     try {
95:       const o = document.createElement("canvas");
96:       o.width = l.width, o.height = l.height;
97:       const y = o.getContext("2d");
98:       if (!y) throw new Error("Canvas unavailable");
99:       y.drawImage(l, 0, 0), i = await new Promise((u, d) => o.toBlob(f => f ? u(f) : d(new Error("PNG export failed")), "image/png"))
100:     } finally {
101:       l.close()
102:     }
103:   }
104:   const m = z(e, p, O(c));
105:   return t?.(100), {
106:     image: i,
107:     imageName: `${e}.png`,
108:     jsonName: `${e}.json`,
109:     json: new Blob([JSON.stringify(m, null, 2)], {
110:       type: "application/json;charset=utf-8"
111:     })
112:   }
113: }
114: 
115: function q({
116:   sequenceUrl: e,
117:   animationUrl: a,
118:   duration: g,
119:   onClose: c
120: }) {
121:   const {
122:     t
123:   } = I(), [n, p] = w(""), [i, m] = w(!1), [l, o] = w(!1), [y, u] = w(null), [d, f] = w([]), h = R(!0), E = R(!1);
124:   F(() => (h.current = !0, () => {
125:     h.current = !1
126:   }), []), F(() => () => d.forEach(r => URL.revokeObjectURL(r.url)), [d]);
127:   const v = b(n),
128:     P = async () => {
129:       if (!(!v || E.current)) {
130:         E.current = !0, m(!0), o(!1), f([]), u({
131:           percent: 0,
132:           phase: "preparing"
133:         });
134:         try {
135:           const r = await M(n, e, a, g, C => {
136:             h.current && u({
137:               percent: C,
138:               phase: "preparing"
139:             })
140:           });
141:           if (!h.current) return;
142:           const j = [{
143:             url: URL.createObjectURL(r.image),
144:             name: r.imageName
145:           }, {
146:             url: URL.createObjectURL(r.json),
147:             name: r.jsonName
148:           }];
149:           f(j);
150:           for (const C of j) {
151:             const x = document.createElement("a");
152:             x.href = C.url, x.download = C.name, document.body.appendChild(x), x.click(), x.remove()
153:           }
154:           u({
155:             percent: 100,
156:             phase: "ready"
157:           })
158:         } catch {
159:           h.current && (o(!0), u(r => ({
160:             percent: r?.percent ?? 0,
161:             phase: "failed"
162:           })))
163:         } finally {
164:           E.current = !1, h.current && m(!1)
165:         }
166:       }
167:     };
168:   return s(L, {
169:     open: !0,
170:     title: t("pixelCreationNamedExport"),
171:     onCancel: c,
172:     onOk: () => {
173:       P()
174:     },
175:     okText: t("pixelCreationNamedExportDownload"),
176:     confirmLoading: i,
177:     okButtonProps: {
178:       disabled: !v
179:     },
180:     children: S(A, {
181:       orientation: "vertical",
182:       style: {
183:         width: "100%"
184:       },
185:       children: [s(N.Text, {
186:         children: t("pixelCreationNamedExportHint")
187:       }), s("label", {
188:         htmlFor: "pixel-action-export-name",
189:         children: t("pixelCreationActionName")
190:       }), s(k, {
191:         id: "pixel-action-export-name",
192:         autoFocus: !0,
193:         maxLength: 80,
194:         value: n,
195:         disabled: i,
196:         placeholder: t("pixelCreationActionNamePlaceholder"),
197:         status: n && !v ? "error" : void 0,
198:         onChange: r => {
199:           p(r.target.value), f([]), o(!1), u(null)
200:         },
201:         onPressEnter: () => {
202:           P()
203:         }
204:       }), n && !v ? s(N.Text, {
205:         type: "danger",
206:         children: t("pixelCreationActionNameInvalid")
207:       }) : null, l ? s($, {
208:         type: "error",
209:         showIcon: !0,
210:         title: t("pixelCreationNamedExportFailed")
211:       }) : null, s(U, {
212:         value: y
213:       }), d.length > 0 ? S(B, {
214:         children: [s(N.Text, {
215:           type: "secondary",
216:           children: t("pixelCreationNamedExportReady")
217:         }), s(A, {
218:           wrap: !0,
219:           children: d.map(r => s("a", {
220:             href: r.url,
221:             download: r.name,
222:             children: r.name
223:           }, r.name))
224:         })]
225:       }) : null]
226:     })
227:   })
228: }
229: export {
230:   q as
231:   default
232: };

(End of file - total 232 lines)
</content>

[tool • read]
<acp tokens="1.8K" type="read" time="2026-12-10 21:33:44">m00036</acp>
<path>/private/tmp/frameronin/pretty/e169ac13b478536c__pixelCreationGodotExample.js</path>
<type>file</type>
<content>
1: import {
2:   J as p
3: } from "../c4cfec9706b692d6/vendor-archive.js";
4: import {
5:   b5 as f,
6:   b6 as m,
7:   b7 as c,
8:   b4 as d
9: } from "../02b22efa3a57bd0d/creation-core.js";
10: import "../53f5577791216043/vendor-runtime.js";
11: import "../447d0fc428614abf/_commonjs-dynamic-modules.js";
12: import "../8d6aa5e6289fd276/shared-runtime.js";
13: import "../5f91c019e07b96ed/vendor-gif-decoder.js";
14: import "../5095760aa7cb5981/vendor-gif-encoder.js";
15: import "../78079857a09f8701/preload-runtime.js";
16: const _ = `extends Node2D
17: ## Runtime segment looping: one compact texture, one cursor, no duplicated frames.
18: 
19: @onready var sprite: Sprite2D = $Sprite2D
20: var config: Dictionary = {}
21: var frame_index: int = 0
22: var loop_pass: int = 0
23: var elapsed: float = 0.0
24: var playing: bool = true
25: 
26: func _ready() -> void:
27: 	var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string("res://animation.json"))
28: 	if not parsed is Dictionary:
29: 		push_error("Cannot read animation.json")
30: 		set_process(false)
31: 		return
32: 	config = parsed
33: 	sprite.texture = load("res://sequence.png") as Texture2D
34: 	sprite.hframes = int(config["columns"])
35: 	sprite.vframes = int(config["rows"])
36: 	sprite.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
37: 	get_viewport().size_changed.connect(_center_sprite)
38: 	_center_sprite()
39: 	restart()
40: 
41: func _center_sprite() -> void:
42: 	var viewport_size: Vector2 = get_viewport_rect().size
43: 	sprite.position = (viewport_size * 0.5).round()
44: 	var fit: float = minf(viewport_size.x * 0.75 / float(config["frame_width"]), viewport_size.y * 0.7 / float(config["frame_height"]))
45: 	var zoom: float = maxf(1.0, floorf(minf(fit, 4.0))) if fit >= 1.0 else fit
46: 	sprite.scale = Vector2.ONE * zoom
47: 
48: func restart() -> void:
49: 	frame_index = 0
50: 	loop_pass = 0
51: 	elapsed = 0.0
52: 	sprite.frame = frame_index
53: 
54: func _process(delta: float) -> void:
55: 	if not playing or config.is_empty():
56: 		return
57: 	elapsed += delta
58: 	var steps: int = 0
59: 	while steps < 256:
60: 		var delay: float = maxf(0.02, float(config["frame_delays_ms"][frame_index]) / 1000.0)
61: 		if elapsed < delay:
62: 			break
63: 		elapsed -= delay
64: 		advance_frame()
65: 		steps += 1
66: 	sprite.frame = frame_index
67: 
68: func advance_frame() -> void:
69: 	var interval: Variant = config.get("loop")
70: 	if interval is Dictionary and frame_index == int(interval["end"]) and loop_pass < int(interval["count"]) - 1:
71: 		frame_index = int(interval["start"])
72: 		loop_pass += 1
73: 	else:
74: 		frame_index += 1
75: 		if frame_index >= int(config["frame_count"]):
76: 			frame_index = 0
77: 			loop_pass = 0
78: 
79: func _unhandled_key_input(event: InputEvent) -> void:
80: 	if event is InputEventKey and event.pressed and not event.echo:
81: 		if event.keycode == KEY_SPACE:
82: 			playing = not playing
83: 		elif event.keycode == KEY_R:
84: 			restart()
85: `;
86: 
87: function g({
88:   layout: t,
89:   selectedFrames: r,
90:   columns: e,
91:   duration: s,
92:   playbackRate: i = 1,
93:   loop: l
94: }) {
95:   const n = f(r, t.frameCount);
96:   if (!n.length) throw new Error("Select at least one frame.");
97:   const a = Math.min(n.length, Math.max(1, Math.min(32, Math.round(Number(e) || 1))));
98:   return {
99:     format: "pixelwork-godot-animation",
100:     version: 1,
101:     texture: "sequence.png",
102:     frame_count: n.length,
103:     columns: a,
104:     rows: Math.ceil(n.length / a),
105:     frame_width: t.frameWidth,
106:     frame_height: t.frameHeight,
107:     source_frame_numbers: n.map(o => o + 1),
108:     frame_delays_ms: n.map(o => t.frameDelays ? Math.max(20, c(t.frameDelays[o], i)) : d(s, i)),
109:     loop: m(n, l)
110:   }
111: }
112: async function D(t) {
113:   const r = g(t),
114:     e = new p;
115:   return e.file("sequence.png", await t.image.arrayBuffer()), e.file("animation.json", JSON.stringify(r, null, 2)), e.file("player.gd", _), e.file("project.godot", `config_version=5
116: 
117: [application]
118: config/name="Pixelwork Animation Example"
119: run/main_scene="res://main.tscn"
120: 
121: [display]
122: window/size/viewport_width=800
123: window/size/viewport_height=600
124: 
125: [rendering]
126: renderer/rendering_method="gl_compatibility"
127: renderer/rendering_method.mobile="gl_compatibility"
128: environment/defaults/default_clear_color=Color(0.12, 0.14, 0.18, 1)
129: `), e.file("main.tscn", `[gd_scene load_steps=2 format=3]
130: 
131: [ext_resource type="Script" path="res://player.gd" id="1"]
132: 
133: [node name="AnimationDemo" type="Node2D"]
134: script = ExtResource("1")
135: 
136: [node name="Sprite2D" type="Sprite2D" parent="."]
137: 
138: [node name="Help" type="Label" parent="."]
139: offset_left = 16.0
140: offset_top = 16.0
141: text = "Space: pause / play     R: restart"
142: `), e.file("README.txt", `Pixelwork / Godot 4 示例
143: 
144: 使用方法：
145: 1. 解压整个 ZIP，在 Godot 4 中导入 project.godot。
146: 2. 等待纹理导入完成，按 F5 运行。空格暂停/继续，R 从头播放。
147: 3. sequence.png 与“下载新序列图”相同，每个已选帧只有一份。
148: 
149: 循环实现：
150: player.gd 使用帧游标和循环计数器在区间末尾跳回起始位置，达到次数后继续后续帧。
151: 循环次数包含第一次播放。整段动画播放完毕后重新开始，循环计数也会重置。
152: 未选择的原始帧不在图片中，循环不会把它们补回来。
153: 
154: animation.json 中 columns / rows 为图片列数 / 行数，frame_count 为有效基础帧数。
155: source_frame_numbers 对应原图从 1 开始的帧号。
156: loop.start / loop.end 对应导出图片从 0 开始的帧索引，含起止位置；loop=null 表示不重复片段。
157: frame_delays_ms 保留当前播放速率下每帧的时长，单位为毫秒。
158: PNG / GIF 只保存基础帧；局部循环由网页预览与 Godot 脚本执行，不向文件追加重复帧。
159: 
160: 集成到自己的项目：
161: 复制 sequence.png、animation.json、player.gd 和 main.tscn；按自己的目录调整 res:// 路径。
162: 若导出 Godot 可执行程序，请在导出设置的非资源文件包含项中加入 *.json。
163: 
164: Godot 官方接口参考：
165: https://docs.godotengine.org/en/stable/classes/class_sprite2d.html
166: https://docs.godotengine.org/en/stable/classes/class_node.html
167: https://docs.godotengine.org/en/stable/classes/class_fileaccess.html
168: `), e.generateAsync({
169:     type: "blob",
170:     compression: "DEFLATE"
171:   })
172: }
173: export {
174:   D as createPixelCreationGodotExample, g as pixelCreationGodotConfig
175: };

(End of file - total 175 lines)
</content>