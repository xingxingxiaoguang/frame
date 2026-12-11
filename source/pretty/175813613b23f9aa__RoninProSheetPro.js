import {
  h as he,
  a as r,
  b as Ke,
  u as C,
  d as we,
  j as k,
  g as Ln,
  K as lr,
  f as se,
  B as Ie,
  N as cr,
  e as gt,
  I as ue,
  m as ne,
  c as Ze,
  C as at,
  F as bt,
  a0 as dr,
  D as Dt,
  T as Kn,
  _ as Vn,
  $ as qn,
  n as Zn,
  o as Jn,
  a1 as hr,
  r as ur,
  R as ut,
  w as fr,
  S as gr,
  a2 as Qn,
  a3 as pr,
  s as eo,
  a4 as mr,
  a5 as xr,
  U as wr,
  a6 as yr,
  a7 as br,
  a8 as Mr,
  a9 as vr,
  aa as Rr,
  ab as Pr,
} from "../8d6aa5e6289fd276/shared-runtime.js";
import { J as Cr } from "../c4cfec9706b692d6/vendor-archive.js";
import { r as kr } from "../943aacd11216b725/vendor-utils.js";
import { aW as En, ak as Ir } from "../02b22efa3a57bd0d/creation-core.js";
import { c as Sr, H as Er, n as Lr } from "../5095760aa7cb5981/vendor-gif-encoder.js";
import "../53f5577791216043/vendor-runtime.js";
import "../447d0fc428614abf/_commonjs-dynamic-modules.js";
import "../5f91c019e07b96ed/vendor-gif-decoder.js";
import "../78079857a09f8701/preload-runtime.js";
function Dr(n) {
  const { data: i, width: e, height: o } = n,
    l = [];
  for (let h = 0; h < o; h++) {
    let u = !0;
    for (let m = 0; m < e; m++)
      if (i[(h * e + m) * 4 + 3] !== 0) {
        u = !1;
        break;
      }
    u && l.push(h);
  }
  return l;
}
function Ar(n, i, e) {
  const { data: o, width: l } = n,
    h = [];
  for (let u = 0; u < l; u++) {
    let m = !0;
    for (let x = i; x < e; x++)
      if (o[(x * l + u) * 4 + 3] !== 0) {
        m = !1;
        break;
      }
    m && h.push(u);
  }
  return h;
}
function to(n, i) {
  if (n.length === 0) return [[0, i - 1]];
  const e = [];
  e.push([0, n[0][0] - 1]);
  for (let o = 0; o < n.length - 1; o++) e.push([n[o][1] + 1, n[o + 1][0] - 1]);
  return (e.push([n[n.length - 1][1] + 1, i - 1]), e.filter(([o, l]) => o <= l));
}
function no(n) {
  if (n.length === 0) return [];
  const i = [];
  let e = n[0],
    o = e;
  for (let l = 1; l < n.length; l++) n[l] === o + 1 ? (o = n[l]) : (i.push([e, o]), (e = n[l]), (o = e));
  return (i.push([e, o]), i);
}
async function zr(n, i) {
  const e = n.naturalWidth,
    o = n.naturalHeight,
    l = document.createElement("canvas");
  ((l.width = e), (l.height = o));
  const h = l.getContext("2d");
  h.drawImage(n, 0, 0);
  const u = h.getImageData(0, 0, e, o),
    m = Dr(u),
    x = no(m),
    p = to(x, o),
    w = [];
  for (const [R, d] of p) {
    const D = d - R + 1;
    if (D <= 0) continue;
    const _ = Ar(u, R, d + 1),
      T = no(_),
      K = to(T, e);
    for (const [G, I] of K) {
      const S = I - G + 1;
      S <= 0 || w.push({ x: G, y: R, w: S, h: D });
    }
  }
  if (w.length === 0) throw new Error("未找到可拆分区域");
  let y = 0,
    f = 0;
  for (const R of w) ((y = Math.max(y, R.w)), (f = Math.max(f, R.h)));
  const M = document.createElement("canvas");
  ((M.width = y), (M.height = f));
  const P = M.getContext("2d"),
    v = P.createImageData(y, f);
  v.data.fill(0);
  const A = [];
  let U = 0;
  for (const R of w) {
    v.data.fill(0);
    const d = f - R.h,
      D = Math.floor((y - R.w) / 2);
    for (let T = 0; T < R.h; T++)
      for (let K = 0; K < R.w; K++) {
        const G = ((R.y + T) * e + (R.x + K)) * 4,
          I = ((d + T) * y + (D + K)) * 4;
        ((v.data[I] = u.data[G]),
          (v.data[I + 1] = u.data[G + 1]),
          (v.data[I + 2] = u.data[G + 2]),
          (v.data[I + 3] = u.data[G + 3]));
      }
    P.putImageData(v, 0, 0);
    const _ = await new Promise((T, K) => {
      M.toBlob((G) => (G ? T(G) : K(new Error("canvas"))), "image/png");
    });
    (A.push(new File([_], `${i}_super_${U}.png`, { type: "image/png" })), U++);
  }
  return A;
}
async function Ur(n, i) {
  const { left: e, top: o, right: l, bottom: h } = i;
  if (e === 0 && o === 0 && l === 0 && h === 0) return n;
  const u = await (typeof createImageBitmap == "function"
      ? createImageBitmap(n)
      : new Promise((M, P) => {
          const v = new Image(),
            A = URL.createObjectURL(n);
          ((v.onload = () => {
            (URL.revokeObjectURL(A), M(v));
          }),
            (v.onerror = () => {
              (URL.revokeObjectURL(A), P(new Error("ERR_IMAGE_LOAD")));
            }),
            (v.src = A));
        })),
    m = u.width,
    x = u.height,
    p = Math.max(1, m - e - l),
    w = Math.max(1, x - o - h),
    y = document.createElement("canvas");
  ((y.width = p), (y.height = w));
  const f = y.getContext("2d");
  return f
    ? (f.drawImage(u, e, o, p, w, 0, 0, p, w),
      new Promise((M, P) => {
        y.toBlob((v) => (v ? M(v) : P(new Error("ERR_TOBLOB"))), "image/png", 0.95);
      }))
    : n;
}
async function Tr(n, i, e, o) {
  const l = await (typeof createImageBitmap == "function"
      ? createImageBitmap(n)
      : new Promise((R, d) => {
          const D = new Image(),
            _ = URL.createObjectURL(n);
          ((D.onload = () => {
            (URL.revokeObjectURL(_), R(D));
          }),
            (D.onerror = () => {
              (URL.revokeObjectURL(_), d(new Error("ERR_IMAGE_LOAD")));
            }),
            (D.src = _));
        })),
    h = l.width,
    u = l.height,
    m = document.createElement("canvas");
  ((m.width = h), (m.height = u));
  const x = m.getContext("2d");
  if (!x) return n;
  x.drawImage(l, 0, 0);
  const p = x.getImageData(0, 0, h, u).data;
  let w, y, f, M;
  if (o) {
    const R = Math.min(i / h, e / u);
    ((w = Math.max(1, Math.round(h * R))),
      (y = Math.max(1, Math.round(u * R))),
      (f = Math.round((i - w) / 2)),
      (M = Math.round((e - y) / 2)));
  } else ((w = i), (y = e), (f = 0), (M = 0));
  const P = document.createElement("canvas");
  ((P.width = i), (P.height = e));
  const v = P.getContext("2d");
  if (!v) return n;
  const A = v.createImageData(i, e),
    U = A.data;
  for (let R = 0; R < e; R++)
    for (let d = 0; d < i; d++) {
      const D = (R * i + d) * 4;
      if (d < f || d >= f + w || R < M || R >= M + y) {
        ((U[D] = 0), (U[D + 1] = 0), (U[D + 2] = 0), (U[D + 3] = 0));
        continue;
      }
      const _ = d - f,
        T = R - M,
        K = Math.min(h - 1, Math.max(0, Math.floor(((_ + 0.5) * h) / w))),
        I = (Math.min(u - 1, Math.max(0, Math.floor(((T + 0.5) * u) / y))) * h + K) * 4;
      ((U[D] = p[I]), (U[D + 1] = p[I + 1]), (U[D + 2] = p[I + 2]), (U[D + 3] = p[I + 3]));
    }
  return (
    v.putImageData(A, 0, 0),
    new Promise((R, d) => {
      P.toBlob((D) => (D ? R(D) : d(new Error("ERR_TOBLOB"))), "image/png", 0.95);
    })
  );
}
async function Br(n) {
  const i = await (typeof createImageBitmap == "function"
      ? createImageBitmap(n)
      : new Promise((h, u) => {
          const m = new Image(),
            x = URL.createObjectURL(n);
          ((m.onload = () => {
            (URL.revokeObjectURL(x), h(m));
          }),
            (m.onerror = () => {
              (URL.revokeObjectURL(x), u(new Error("ERR_IMAGE_LOAD")));
            }),
            (m.src = x));
        })),
    e = document.createElement("canvas");
  ((e.width = i.width), (e.height = i.height));
  const o = e.getContext("2d");
  if (!o) throw new Error("ERR_CANVAS_CREATE");
  o.drawImage(i, 0, 0);
  const l = o.getImageData(0, 0, 1, 1).data;
  return { r: l[0] ?? 0, g: l[1] ?? 0, b: l[2] ?? 0 };
}
function Fr(n, i, e, o, l, h) {
  return new Promise((u, m) => {
    const x = new Image();
    ((x.crossOrigin = "anonymous"),
      (x.onload = () => {
        const p = document.createElement("canvas");
        ((p.width = x.width), (p.height = x.height));
        const w = p.getContext("2d");
        if (!w) return m(new Error("ERR_CANVAS_CREATE"));
        w.drawImage(x, 0, 0);
        const y = w.getImageData(0, 0, p.width, p.height),
          f = y.data;
        for (let P = 0; P < f.length; P += 4) {
          const v = f[P],
            A = f[P + 1],
            U = f[P + 2],
            R = Math.sqrt((v - i) ** 2 + (A - e) ** 2 + (U - o) ** 2);
          if (R <= l) f[P + 3] = 0;
          else if (h > 0 && R < l + h) {
            const d = (R - l) / h;
            f[P + 3] = Math.round(255 * Math.min(1, d));
          }
        }
        w.putImageData(y, 0, 0);
        const M = p.toDataURL("image/png");
        p.toBlob((P) => (P ? u({ blob: P, dataUrl: M }) : m(new Error("ERR_EXPORT"))), "image/png", 0.95);
      }),
      (x.onerror = () => m(new Error("ERR_IMAGE_LOAD"))),
      (x.src = n));
  });
}
function jr(n, i, e, o, l, h) {
  return new Promise((u, m) => {
    const x = new Image();
    ((x.crossOrigin = "anonymous"),
      (x.onload = () => {
        const p = document.createElement("canvas");
        ((p.width = x.width), (p.height = x.height));
        const w = p.getContext("2d");
        if (!w) return m(new Error("ERR_CANVAS_CREATE"));
        w.drawImage(x, 0, 0);
        const y = w.getImageData(0, 0, p.width, p.height),
          f = y.data,
          M = p.width,
          P = p.height,
          v = (I, S) => (S * M + I) * 4,
          A = (I) => Math.sqrt((f[I] - i) ** 2 + (f[I + 1] - e) ** 2 + (f[I + 2] - o) ** 2),
          U = (I) => A(I) <= l,
          R = new Set(),
          d = v(0, 0);
        if (!U(d)) {
          (w.putImageData(y, 0, 0),
            p.toBlob(
              (I) => (I ? u({ blob: I, dataUrl: p.toDataURL("image/png") }) : m(new Error("ERR_EXPORT"))),
              "image/png",
              0.95,
            ));
          return;
        }
        const D = [[0, 0]];
        R.add(v(0, 0));
        const _ = new Set();
        _.add(v(0, 0));
        const T = [0, 1, 0, -1],
          K = [-1, 0, 1, 0];
        for (; D.length > 0;) {
          const [I, S] = D.pop();
          for (let O = 0; O < 4; O++) {
            const N = I + T[O],
              pe = S + K[O];
            if (N < 0 || N >= M || pe < 0 || pe >= P) continue;
            const V = v(N, pe);
            _.has(V) || (_.add(V), U(V) && (R.add(V), D.push([N, pe])));
          }
        }
        for (const I of R) f[I + 3] = 0;
        w.putImageData(y, 0, 0);
        const G = p.toDataURL("image/png");
        p.toBlob((I) => (I ? u({ blob: I, dataUrl: G }) : m(new Error("ERR_EXPORT"))), "image/png", 0.95);
      }),
      (x.onerror = () => m(new Error("ERR_IMAGE_LOAD"))),
      (x.src = n));
  });
}
const Wr = { adaptiveMode: "auto", maxPasses: 4 },
  oo = 6,
  Hr = 8,
  _r = 0.08,
  Or = 3.5,
  Nr = 5;
function $r(n) {
  n.naturalWidth > 0 && ((n.width = n.naturalWidth), (n.height = n.naturalHeight));
}
function Gr(n) {
  const i = n.width,
    e = n.height,
    o = document.createElement("canvas");
  ((o.width = i), (o.height = e));
  const l = o.getContext("2d", { willReadFrequently: !0 });
  if (!l) throw new Error("ERR_CANVAS_2D");
  return (l.drawImage(n, 0, 0), o);
}
function Xr(n, i, e) {
  let { x: o, y: l, width: h, height: u } = n;
  return (
    (o = Math.max(0, Math.min(Math.floor(o), i - 1))),
    (l = Math.max(0, Math.min(Math.floor(l), e - 1))),
    (h = Math.max(1, Math.min(Math.floor(h), i - o))),
    (u = Math.max(1, Math.min(Math.floor(u), e - l))),
    { x: o, y: l, width: h, height: u }
  );
}
function Yr(n) {
  const i = [...n].filter((h, u) => u % 3 === 0).sort((h, u) => h - u),
    e = [...n].filter((h, u) => u % 3 === 1).sort((h, u) => h - u),
    o = [...n].filter((h, u) => u % 3 === 2).sort((h, u) => h - u),
    l = (h) => h[Math.floor(h.length / 2)] ?? 0;
  return [l(i), l(e), l(o)];
}
function Kr(n, i, e) {
  return Math.max(n, i, e) - Math.min(n, i, e);
}
function Vr(n, i, e) {
  if (Kr(n, i, e) >= 160) return !0;
  const l = Math.max(n, i, e),
    h = Math.min(n, i, e);
  return l >= 198 && h <= 58 && l - h >= 115;
}
function qr(n, i, e, o) {
  const u = Math.max(0, o.x - 4),
    m = Math.min(i, o.x + o.width + 4),
    x = [],
    p = o.y - 10,
    w = o.y - 1;
  if (p >= 0 && w >= p)
    for (let y = p; y <= w; y++)
      for (let f = u; f < m; f++) {
        const M = (y * i + f) * 4;
        x.push(n[M], n[M + 1], n[M + 2]);
      }
  if (x.length < 24) {
    const y = o.x - 10,
      f = o.x - 1,
      M = Math.max(0, o.y - 4),
      P = Math.min(e, o.y + o.height + 4);
    if (y >= 0 && f >= y)
      for (let v = M; v < P; v++)
        for (let A = y; A <= f; A++) {
          const U = (v * i + A) * 4;
          x.push(n[U], n[U + 1], n[U + 2]);
        }
  }
  return x.length >= 12 ? x : null;
}
function Zr(n) {
  const i = n.length / 3;
  if (i < 4) return 99;
  let e = 0,
    o = 0,
    l = 0;
  for (let x = 0; x < n.length; x += 3) ((e += n[x]), (o += n[x + 1]), (l += n[x + 2]));
  ((e /= i), (o /= i), (l /= i));
  let h = 0,
    u = 0,
    m = 0;
  for (let x = 0; x < n.length; x += 3) {
    const p = n[x] - e,
      w = n[x + 1] - o,
      y = n[x + 2] - l;
    ((h += p * p), (u += w * w), (m += y * y));
  }
  return Math.max(Math.sqrt(h / i), Math.sqrt(u / i), Math.sqrt(m / i));
}
function Jr(n, i, e, o, l) {
  const h = Xr(l, e, o),
    u = qr(i, e, o, h);
  if (!u || Zr(u) > oo) return !1;
  const [x, p, w] = Yr(u);
  if (!Vr(x, p, w)) return !1;
  let y = 0,
    f = 0,
    M = 0,
    P = 0,
    v = 0;
  const { x: A, y: U, width: R, height: d } = h;
  for (let q = 0; q < d; q++)
    for (let Z = 0; Z < R; Z++) {
      const J = ((U + q) * e + (A + Z)) * 4,
        X = n[J],
        le = n[J + 1],
        Me = n[J + 2];
      ((M += X), (P += le), (v += Me), f++, Math.max(Math.abs(X - x), Math.abs(le - p), Math.abs(Me - w)) > Hr && y++);
    }
  if (f === 0) return !1;
  const D = M / f,
    _ = P / f,
    T = v / f;
  let K = 0,
    G = 0,
    I = 0;
  for (let q = 0; q < d; q++)
    for (let Z = 0; Z < R; Z++) {
      const J = ((U + q) * e + (A + Z)) * 4,
        X = n[J],
        le = n[J + 1],
        Me = n[J + 2];
      ((K += (X - D) ** 2), (G += (le - _) ** 2), (I += (Me - T) ** 2));
    }
  const S = Math.max(Math.sqrt(K / f), Math.sqrt(G / f), Math.sqrt(I / f)),
    N = y / f >= _r,
    pe = S > Math.max(oo * Or, Nr);
  if (!N && !pe) return !1;
  const V = Math.round(Math.max(0, Math.min(255, x))),
    F = Math.round(Math.max(0, Math.min(255, p))),
    oe = Math.round(Math.max(0, Math.min(255, w)));
  for (let q = 0; q < d; q++)
    for (let Z = 0; Z < R; Z++) {
      const J = ((U + q) * e + (A + Z)) * 4;
      ((n[J] = V), (n[J + 1] = F), (n[J + 2] = oe));
    }
  return !0;
}
async function Qr(n, i) {
  $r(n);
  const { canvas: e, meta: o } = await kr(n, { ...Wr, ...i }),
    l = Gr(e),
    h = l.width,
    u = l.height;
  if (o?.applied && o.position) {
    const m = document.createElement("canvas");
    ((m.width = h), (m.height = u));
    const x = m.getContext("2d", { willReadFrequently: !0 });
    if (!x) throw new Error("ERR_CANVAS_2D");
    x.drawImage(n, 0, 0);
    const p = x.getImageData(0, 0, h, u).data,
      w = l.getContext("2d", { willReadFrequently: !0 });
    if (!w) throw new Error("ERR_CANVAS_2D");
    const y = w.getImageData(0, 0, h, u);
    Jr(y.data, p, h, u, o.position) && w.putImageData(y, 0, 0);
  }
  return new Promise((m, x) => {
    l.toBlob((p) => (p ? m(p) : x(new Error("ERR_TOBLOB"))), "image/png", 0.95);
  });
}
async function ea(n) {
  const i = URL.createObjectURL(n);
  try {
    const e = await new Promise((o, l) => {
      const h = new Image();
      ((h.decoding = "async"),
        (h.onload = () => o(h)),
        (h.onerror = () => l(new Error("ERR_IMAGE_LOAD"))),
        (h.src = i));
    });
    return await Qr(e);
  } finally {
    URL.revokeObjectURL(i);
  }
}
async function ta(n) {
  return new Promise((i, e) => {
    const o = URL.createObjectURL(n),
      l = new Image();
    ((l.onload = () => {
      (URL.revokeObjectURL(o), i(l));
    }),
      (l.onerror = () => {
        (URL.revokeObjectURL(o), e(new Error("ERR_IMAGE_LOAD")));
      }),
      (l.src = o));
  });
}
function na(n) {
  return new Promise((i, e) => {
    n.toBlob((o) => (o ? i(o) : e(new Error("ERR_EXPORT"))), "image/png", 0.95);
  });
}
async function oa(n, i, e, o, l) {
  const h = await ta(n),
    u = h.naturalWidth,
    m = h.naturalHeight,
    x = Math.max(0, Math.round(i)),
    p = Math.max(0, Math.round(e)),
    w = Math.max(0, Math.round(o)),
    y = Math.max(0, Math.round(l)),
    f = u + y + p,
    M = m + x + w,
    P = document.createElement("canvas");
  ((P.width = f), (P.height = M));
  const v = P.getContext("2d");
  if (!v) throw new Error("ERR_CANVAS");
  return (v.drawImage(h, y, x), na(P));
}
function ra(n) {
  const i = n instanceof File ? En(n) : n;
  return new Promise((e, o) => {
    const l = new FileReader();
    ((l.onload = () => e(l.result)), (l.onerror = () => o(new Error("ERR_READ"))), l.readAsDataURL(i));
  });
}
function ft(n) {
  return !(
    n.watermark ||
    n.resizeEnabled ||
    n.matteMode !== "none" ||
    n.cropTop + n.cropBottom + n.cropLeft + n.cropRight > 0 ||
    n.padTop + n.padRight + n.padBottom + n.padLeft > 0
  );
}
async function aa(n, i) {
  if (ft(i)) return n;
  let e = n;
  i.watermark && (e = await ea(e));
  const o = Math.max(0, Math.round(i.cropTop)),
    l = Math.max(0, Math.round(i.cropBottom)),
    h = Math.max(0, Math.round(i.cropLeft)),
    u = Math.max(0, Math.round(i.cropRight));
  o + l + h + u > 0 && (e = await Ur(e, { top: o, bottom: l, left: h, right: u }));
  const m = Math.max(0, Math.round(i.padTop)),
    x = Math.max(0, Math.round(i.padRight)),
    p = Math.max(0, Math.round(i.padBottom)),
    w = Math.max(0, Math.round(i.padLeft));
  if ((m + x + p + w > 0 && (e = await oa(e, m, x, p, w)), i.resizeEnabled)) {
    const y = Math.max(1, Math.round(i.resizeW)),
      f = Math.max(1, Math.round(i.resizeH));
    e = await Tr(e, y, f, i.resizeKeepAspect);
  }
  if (i.matteMode === "contiguous" || i.matteMode === "global") {
    const { r: y, g: f, b: M } = await Br(e),
      P = await ra(e),
      v = Math.max(0, i.matteTolerance),
      A = Math.max(0, i.matteFeather);
    e = (i.matteMode === "contiguous" ? await jr(P, y, f, M, v) : await Fr(P, y, f, M, v, A)).blob;
  }
  return e;
}
function fo(n, i) {
  if (n.length !== i.length) return !1;
  for (let e = 0; e < n.length; e++) if (n[e] !== i[e]) return !1;
  return !0;
}
function sa(n, i) {
  if (n.length !== i.length) return !1;
  for (let e = 0; e < n.length; e++) if (n[e] !== i[e]) return !1;
  return !0;
}
function ia(n) {
  let i = 2166136261;
  for (let e = 0; e < n.length; e++) ((i ^= n[e]), (i = Math.imul(i, 16777619)));
  return i >>> 0;
}
function la(n) {
  const i = new Uint8Array(n.width * n.height);
  let e = !0;
  for (let o = 3, l = 0; o < n.data.length; o += 4, l++) n.data[o] > 0 && ((i[l] = 1), (e = !1));
  return { blank: e, mask: i };
}
function ca(n, i) {
  const e = new Map();
  for (let o = 0; o < n.length; o++) {
    if (i.has(o)) continue;
    const l = n[o],
      h = `${l.width}x${l.height}`,
      u = e.get(h) ?? [];
    (u.push(o), e.set(h, u));
  }
  return e;
}
function ro(n, i, e) {
  const o = n.length,
    l = new Uint32Array(o);
  for (let w = 0; w < o; w++) l[w] = w;
  const h = (w) => {
      let y = l[w];
      for (; y !== l[y];) y = l[y];
      for (; w !== y;) {
        const f = l[w];
        ((l[w] = y), (w = f));
      }
      return y;
    },
    u = (w, y) => {
      const f = h(w),
        M = h(y);
      f !== M && (l[f] = M);
    },
    m = new Map();
  for (let w = 0; w < o; w++) {
    const y = ia(i(w)),
      f = m.get(y) ?? [];
    (f.push(w), m.set(y, f));
  }
  for (const w of m.values())
    if (!(w.length < 2))
      for (let y = 0; y < w.length; y++)
        for (let f = y + 1; f < w.length; f++) {
          const M = w[y],
            P = w[f];
          e(M, P) && u(M, P);
        }
  const x = new Map();
  for (let w = 0; w < o; w++) {
    const y = h(w),
      f = x.get(y) ?? [];
    (f.push(w), x.set(y, f));
  }
  const p = [];
  for (const w of x.values()) w.length < 2 || p.push(w.map((y) => n[y]).sort((y, f) => y - f));
  return p;
}
function da(n, i) {
  const e = i[n[0]].data;
  for (let o = 1; o < n.length; o++) if (!fo(e, i[n[o]].data)) return !0;
  return !1;
}
function ha(n) {
  const i = n.map((x) => x.getContext("2d").getImageData(0, 0, x.width, x.height)),
    e = i.map(la),
    o = e.map((x, p) => (x.blank ? p : -1)).filter((x) => x >= 0),
    l = new Set(o),
    h = ca(i, l),
    u = [],
    m = [];
  for (const x of h.values()) {
    if (x.length < 2) continue;
    const p = (f) => i[x[f]].data,
      w = (f) => new Uint8Array(p(f).buffer, p(f).byteOffset, p(f).byteLength),
      y = (f) => e[x[f]].mask;
    (u.push(...ro(x, w, (f, M) => fo(p(f), p(M)))),
      m.push(...ro(x, y, (f, M) => sa(y(f), y(M))).filter((f) => da(f, i))));
  }
  return (
    u.sort((x, p) => x[0] - p[0]),
    m.sort((x, p) => x[0] - p[0]),
    { exactGroups: u, silhouetteGroups: m, blankIndexes: o }
  );
}
function ua(n) {
  return ha(n).exactGroups;
}
const ao = "application/x-frameronin-stash-url";
function fa({ children: n, onStashDrop: i, maxSizeMB: e = 30, onSizeError: o }) {
  const l = he(
      async (u) => {
        const m = u.dataTransfer.getData(ao);
        if (m) {
          (u.preventDefault(), u.stopPropagation());
          try {
            const w = await (await fetch(m)).blob();
            if (e > 0 && w.size > e * 1024 * 1024) {
              o?.();
              return;
            }
            const y =
                w.type === "image/jpeg"
                  ? "jpg"
                  : w.type === "image/webp"
                    ? "webp"
                    : w.type === "image/gif"
                      ? "gif"
                      : "png",
              f = u.dataTransfer.getData("application/x-frameronin-stash-name"),
              M = En(new File([w], f || `stash_${Date.now()}.${y}`, { type: w.type }));
            i(M);
          } catch {}
          return;
        }
        const x = u.dataTransfer.files;
        if (x?.length) {
          (u.preventDefault(), u.stopPropagation());
          for (let p = 0; p < x.length; p++) {
            const w = x[p];
            if (!w || !Ir(w)) continue;
            const y = En(w);
            if (e > 0 && y.size > e * 1024 * 1024) {
              o?.();
              continue;
            }
            i(y);
          }
        }
      },
      [i, e, o],
    ),
    h = he((u) => {
      const m = u.dataTransfer.types.includes(ao),
        x = u.dataTransfer.types.includes("Files");
      (m || x) && (u.preventDefault(), u.stopPropagation(), (u.dataTransfer.dropEffect = "copy"));
    }, []);
  return r("div", { onDropCapture: l, onDragOver: h, style: { display: "inline-block", width: "100%" }, children: n });
}
const Kt = 480,
  ga = 12,
  Fe = 4;
function pa({
  imageUrl: n,
  cropTop: i,
  cropBottom: e,
  cropLeft: o,
  cropRight: l,
  onChange: h,
  onImageSize: u,
  loadingText: m = "Loading...",
  allowNegative: x = !1,
}) {
  const p = Ke(null),
    w = Ke(u);
  w.current = u;
  const y = Ke(h);
  y.current = h;
  const [f, M] = C(null),
    [P, v] = C(null);
  we(() => {
    let F = !1;
    const oe = new Image();
    return (
      (oe.onload = () => {
        if (F) return;
        const q = { w: oe.naturalWidth, h: oe.naturalHeight };
        (M(q), w.current?.(q.w, q.h));
      }),
      (oe.onerror = () => {
        F || M(null);
      }),
      (oe.src = n),
      () => {
        ((F = !0), (oe.onload = null), (oe.onerror = null), (oe.src = ""));
      }
    );
  }, [n]);
  const A = he(() => {
      if (!f) return null;
      const F = Math.min(1, Kt / Math.max(f.w, f.h)),
        oe = f.w * F,
        q = f.h * F;
      return { dx: 0, dy: 0, dw: oe, dh: q, scale: F, cw: oe, ch: q };
    }, [f]),
    U = x && (o < 0 || l < 0 || i < 0 || e < 0),
    R = he(
      (F, oe) => {
        if ((F.preventDefault(), U)) return;
        const q = A();
        if (!q || !f) return;
        const { scale: Z } = q;
        v({
          handle: oe,
          startX: F.clientX,
          startY: F.clientY,
          startTop: i,
          startBottom: e,
          startLeft: o,
          startRight: l,
          scale: Z,
        });
      },
      [i, e, o, l, A, f, U],
    );
  if (
    (we(() => {
      if (!P) return;
      const F = (q) => {
          const Z = (q.clientX - P.startX) / P.scale,
            J = (q.clientY - P.startY) / P.scale,
            { handle: X, startTop: le, startBottom: Me, startLeft: ve, startRight: Re } = P;
          if (!f) return;
          const { w: Se, h: ee } = f;
          let ce = le,
            Ee = Me,
            fe = ve,
            De = Re;
          switch (X) {
            case "top":
              ce = Math.max(0, Math.min(ee - Ee - Fe, le + J));
              break;
            case "bottom":
              Ee = Math.max(0, Math.min(ee - ce - Fe, Me - J));
              break;
            case "left":
              fe = Math.max(0, Math.min(Se - De - Fe, ve + Z));
              break;
            case "right":
              De = Math.max(0, Math.min(Se - fe - Fe, Re - Z));
              break;
            case "tl":
              ((ce = Math.max(0, Math.min(ee - Ee - Fe, le + J))), (fe = Math.max(0, Math.min(Se - De - Fe, ve + Z))));
              break;
            case "tr":
              ((ce = Math.max(0, Math.min(ee - Ee - Fe, le + J))), (De = Math.max(0, Math.min(Se - fe - Fe, Re - Z))));
              break;
            case "bl":
              ((Ee = Math.max(0, Math.min(ee - ce - Fe, Me - J))), (fe = Math.max(0, Math.min(Se - De - Fe, ve + Z))));
              break;
            case "br":
              ((Ee = Math.max(0, Math.min(ee - ce - Fe, Me - J))), (De = Math.max(0, Math.min(Se - fe - Fe, Re - Z))));
              break;
            case "move": {
              const At = Se - ve - Re,
                We = ee - le - Me,
                Te = Se - At - 0,
                Zt = ee - We - 0,
                zt = Math.max(0, Math.min(Te, ve + Z)),
                Mt = Math.max(0, Math.min(Zt, le + J));
              ((fe = zt), (ce = Mt), (De = Se - fe - At), (Ee = ee - ce - We));
              break;
            }
          }
          y.current({ top: ce, bottom: Ee, left: fe, right: De });
        },
        oe = () => v(null);
      return (
        window.addEventListener("mousemove", F),
        window.addEventListener("mouseup", oe),
        () => {
          (window.removeEventListener("mousemove", F), window.removeEventListener("mouseup", oe));
        }
      );
    }, [P, f]),
    !f)
  )
    return r("div", {
      ref: p,
      style: {
        width: Kt,
        height: Kt,
        background: "repeating-conic-gradient(#c9bfb0 0% 25%, #e4dbcf 0% 50%) 50% / 16px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#888",
        borderRadius: 8,
      },
      children: m,
    });
  const d = A();
  if (!d) return null;
  const { scale: D, cw: _, ch: T } = d,
    K = _,
    G = T,
    I = o * D,
    S = i * D,
    O = (f.w - o - l) * D,
    N = (f.h - i - e) * D;
  if (U) {
    const F = Math.min(0, I),
      oe = Math.min(0, S),
      q = Math.max(_, I + O),
      Z = Math.max(T, S + N),
      J = q - F,
      X = Z - oe,
      le = -F,
      Me = -oe,
      ve = le,
      Re = Me,
      Se = I + le,
      ee = S + Me,
      ce = Math.min(1, Kt / Math.max(J, X)),
      Ee = J * ce,
      fe = X * ce;
    return r("div", {
      ref: p,
      style: {
        position: "relative",
        width: Ee,
        height: fe,
        minWidth: 120,
        minHeight: 120,
        flexShrink: 0,
        overflow: "hidden",
        borderRadius: 8,
        border: "1px solid #9a8b78",
        background: "repeating-conic-gradient(#c9bfb0 0% 25%, #e4dbcf 0% 50%) 50% / 16px 16px",
      },
      children: k("div", {
        style: {
          position: "absolute",
          left: 0,
          top: 0,
          width: J,
          height: X,
          transform: `scale(${ce})`,
          transformOrigin: "top left",
        },
        children: [
          r("img", {
            src: n,
            alt: "",
            style: {
              position: "absolute",
              left: ve,
              top: Re,
              width: K,
              height: G,
              objectFit: "none",
              objectPosition: "0 0",
              pointerEvents: "none",
            },
          }),
          I < 0 &&
            r("div", {
              style: {
                position: "absolute",
                left: Se,
                top: ee,
                width: -I,
                height: N,
                background: "rgba(0, 100, 255, 0.2)",
                pointerEvents: "none",
              },
            }),
          I + O > _ &&
            r("div", {
              style: {
                position: "absolute",
                left: ve + _,
                top: ee,
                width: I + O - _,
                height: N,
                background: "rgba(0, 100, 255, 0.2)",
                pointerEvents: "none",
              },
            }),
          S < 0 &&
            r("div", {
              style: {
                position: "absolute",
                left: Se,
                top: ee,
                width: O,
                height: -S,
                background: "rgba(0, 100, 255, 0.2)",
                pointerEvents: "none",
              },
            }),
          S + N > T &&
            r("div", {
              style: {
                position: "absolute",
                left: Se,
                top: Re + T,
                width: O,
                height: S + N - T,
                background: "rgba(0, 100, 255, 0.2)",
                pointerEvents: "none",
              },
            }),
          I > 0 &&
            r("div", {
              style: {
                position: "absolute",
                left: ve,
                top: Re,
                width: I,
                height: G,
                background: "rgba(0,0,0,0.5)",
                pointerEvents: "none",
              },
            }),
          I + O < _ &&
            r("div", {
              style: {
                position: "absolute",
                left: ve + I + O,
                top: Re,
                width: _ - I - O,
                height: G,
                background: "rgba(0,0,0,0.5)",
                pointerEvents: "none",
              },
            }),
          S > 0 &&
            r("div", {
              style: {
                position: "absolute",
                left: ve,
                top: Re,
                width: K,
                height: S,
                background: "rgba(0,0,0,0.5)",
                pointerEvents: "none",
              },
            }),
          S + N < T &&
            r("div", {
              style: {
                position: "absolute",
                left: ve,
                top: Re + S + N,
                width: K,
                height: T - S - N,
                background: "rgba(0,0,0,0.5)",
                pointerEvents: "none",
              },
            }),
          r("div", {
            style: {
              position: "absolute",
              left: Se,
              top: ee,
              width: O,
              height: N,
              border: "1px dashed rgba(255,255,255,0.95)",
              boxSizing: "border-box",
              boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.25)",
              pointerEvents: "none",
              zIndex: 5,
            },
          }),
          r("div", {
            style: {
              position: "absolute",
              left: ve,
              top: Re,
              width: K,
              height: G,
              border: "1px solid rgba(255,165,0,0.8)",
              boxSizing: "border-box",
              pointerEvents: "none",
              zIndex: 4,
            },
          }),
        ],
      }),
    });
  }
  const pe = {
      position: "absolute",
      width: 6,
      height: 6,
      background: "#fff",
      border: "1px solid rgba(0,0,0,0.35)",
      borderRadius: "50%",
      cursor: "pointer",
      zIndex: 10,
      boxShadow: "0 0 0 1px rgba(255,255,255,0.8)",
    },
    V = Math.min(ga, Math.max(6, O / 4), Math.max(6, N / 4));
  return k("div", {
    ref: p,
    style: {
      position: "relative",
      width: `${_}px`,
      height: `${T}px`,
      minWidth: `${_}px`,
      minHeight: `${T}px`,
      flexShrink: 0,
      overflow: "hidden",
      borderRadius: 8,
      border: "1px solid #9a8b78",
      background: "repeating-conic-gradient(#c9bfb0 0% 25%, #e4dbcf 0% 50%) 50% / 16px 16px",
    },
    children: [
      r("img", {
        src: n,
        alt: "",
        style: {
          position: "absolute",
          left: 0,
          top: 0,
          width: `${K}px`,
          height: `${G}px`,
          objectFit: "none",
          objectPosition: "0 0",
          pointerEvents: "none",
        },
      }),
      k("div", {
        style: { position: "absolute", left: 0, top: 0, right: 0, bottom: 0, pointerEvents: "none" },
        children: [
          r("div", {
            style: { position: "absolute", left: 0, top: 0, right: 0, height: S, background: "rgba(0,0,0,0.5)" },
          }),
          r("div", {
            style: { position: "absolute", left: 0, top: S + N, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)" },
          }),
          r("div", {
            style: { position: "absolute", left: 0, top: S, width: I - 0, height: N, background: "rgba(0,0,0,0.5)" },
          }),
          r("div", {
            style: { position: "absolute", left: I + O, top: S, right: 0, height: N, background: "rgba(0,0,0,0.5)" },
          }),
        ],
      }),
      r("div", {
        onMouseDown: (F) => R(F, "move"),
        style: {
          position: "absolute",
          left: I,
          top: S,
          width: O,
          height: N,
          border: "1px dashed rgba(255,255,255,0.95)",
          boxSizing: "border-box",
          boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.25)",
          cursor: "move",
          zIndex: 5,
        },
      }),
      r("div", {
        onMouseDown: (F) => R(F, "top"),
        style: {
          position: "absolute",
          left: I + V,
          top: S - 3,
          width: O - V * 2,
          height: 6,
          cursor: "n-resize",
          zIndex: 10,
        },
      }),
      r("div", {
        onMouseDown: (F) => R(F, "bottom"),
        style: {
          position: "absolute",
          left: I + V,
          top: S + N - 3,
          width: O - V * 2,
          height: 6,
          cursor: "s-resize",
          zIndex: 10,
        },
      }),
      r("div", {
        onMouseDown: (F) => R(F, "left"),
        style: {
          position: "absolute",
          left: I - 3,
          top: S + V,
          width: 6,
          height: N - V * 2,
          cursor: "w-resize",
          zIndex: 10,
        },
      }),
      r("div", {
        onMouseDown: (F) => R(F, "right"),
        style: {
          position: "absolute",
          left: I + O - 3,
          top: S + V,
          width: 6,
          height: N - V * 2,
          cursor: "e-resize",
          zIndex: 10,
        },
      }),
      r("div", { onMouseDown: (F) => R(F, "tl"), style: { ...pe, left: I - 3, top: S - 3, cursor: "nwse-resize" } }),
      r("div", {
        onMouseDown: (F) => R(F, "tr"),
        style: { ...pe, left: I + O - 3, top: S - 3, cursor: "nesw-resize" },
      }),
      r("div", {
        onMouseDown: (F) => R(F, "bl"),
        style: { ...pe, left: I - 3, top: S + N - 3, cursor: "nesw-resize" },
      }),
      r("div", {
        onMouseDown: (F) => R(F, "br"),
        style: { ...pe, left: I + O - 3, top: S + N - 3, cursor: "nwse-resize" },
      }),
    ],
  });
}
const so = () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  io = ["top", "bottom", "left", "right"],
  lo = { top: "batchCropTop", bottom: "batchCropBottom", left: "batchCropLeft", right: "batchCropRight" };
function ma({ src: n, filename: i, allowStash: e = !1 }) {
  const { t: o } = Ln(),
    { addImage: l } = lr(),
    [h, u] = C(!1),
    [m, x] = C(so),
    [p, w] = C(null),
    [y, f] = C(!1),
    [M, P] = C(null),
    [v, A] = C(null),
    U = p ? p.naturalWidth - m.left - m.right : 0,
    R = p ? p.naturalHeight - m.top - m.bottom : 0,
    d = io.every((S) => m[S] === 0),
    D =
      !!p &&
      (U < 1 ||
        R < 1 ||
        Math.max(0, m.left) + Math.max(0, m.right) >= p.naturalWidth ||
        Math.max(0, m.top) + Math.max(0, m.bottom) >= p.naturalHeight ||
        (!d && (U > 16384 || R > 16384 || U * R > 67108864))),
    _ = p && !D ? (d ? n : M?.edges === m ? M.url : null) : null,
    T = d ? n : M?.url || n,
    K = d ? p?.naturalWidth : (M?.width ?? p?.naturalWidth),
    G = y || v === m,
    I = async () => {
      if (!(!_ || h)) {
        u(!0);
        try {
          const S = await fetch(_);
          if (!S.ok) throw new Error("Could not read the combined image");
          const O = await S.blob(),
            N = await new Promise((pe, V) => {
              const F = new FileReader();
              ((F.onload = () => pe(F.result)), (F.onerror = () => V(F.error)), F.readAsDataURL(O));
            });
          (await l(N, `${i}_${U}x${R}.png`), ne.success(o("sheetProAddToStashSuccess")));
        } catch {
          ne.error(o("sheetProAddToStashFailed"));
        } finally {
          u(!1);
        }
      }
    };
  return (
    we(
      () => () => {
        M && URL.revokeObjectURL(M.url);
      },
      [M],
    ),
    we(() => {
      const S = new Image();
      return (
        (S.onload = () => w(S)),
        (S.onerror = () => f(!0)),
        (S.src = n),
        () => {
          ((S.onload = null), (S.onerror = null));
        }
      );
    }, [n]),
    we(() => {
      if (!p || D || d) return;
      let S = !1,
        O = null;
      const N = window.setTimeout(() => {
        try {
          const pe = document.createElement("canvas");
          ((pe.width = U), (pe.height = R));
          const V = pe.getContext("2d");
          if (!V) throw new Error("canvas");
          V.imageSmoothingEnabled = !1;
          const F = Math.max(0, m.left),
            oe = Math.max(0, m.top),
            q = p.naturalWidth - F - Math.max(0, m.right),
            Z = p.naturalHeight - oe - Math.max(0, m.bottom);
          (V.drawImage(p, F, oe, q, Z, Math.max(0, -m.left), Math.max(0, -m.top), q, Z),
            pe.toBlob((J) => {
              if (S) return;
              if (!J) {
                A(m);
                return;
              }
              const X = URL.createObjectURL(J);
              O = X;
              const le = new Image();
              ((le.src = X),
                le
                  .decode()
                  .then(() => {
                    S || ((O = null), P({ edges: m, url: X, width: U }));
                  })
                  .catch(() => {
                    S || (URL.revokeObjectURL(X), (O = null), A(m));
                  }));
            }, "image/png"));
        } catch {
          S || A(m);
        }
      }, 100);
      return () => {
        ((S = !0), window.clearTimeout(N), O && URL.revokeObjectURL(O));
      };
    }, [p, m, U, R, D, d]),
    k("div", {
      style: { marginTop: 12 },
      children: [
        k(se, {
          wrap: !0,
          style: { marginBottom: 12 },
          children: [
            r(Ie, {
              href: _ || void 0,
              download: `${i}_${U}x${R}.png`,
              disabled: !_,
              children: o("spriteAdjustDownloadRecombined"),
            }),
            e &&
              r(Ie, {
                icon: r(cr, {}),
                disabled: !_,
                loading: h,
                onClick: () => {
                  I();
                },
                children: o("sheetProAddToStash"),
              }),
            p && !D && k(gt.Text, { children: [U, " × ", R, " px"] }),
          ],
        }),
        k("div", {
          style: { padding: 12, border: "1px solid rgba(154,139,120,0.5)", borderRadius: 6, marginBottom: 12 },
          children: [
            r(gt.Text, { strong: !0, children: o("spriteAdjustSheetEdges") }),
            r(gt.Text, {
              type: "secondary",
              style: { display: "block", margin: "4px 0 10px" },
              children: o("spriteAdjustSheetEdgesHint"),
            }),
            k(se, {
              wrap: !0,
              children: [
                io.map((S) =>
                  k(
                    "label",
                    {
                      style: { display: "inline-flex", alignItems: "center", gap: 6 },
                      children: [
                        o(lo[S]),
                        r(ue, {
                          "aria-label": `${o("spriteAdjustSheetEdges")} ${o(lo[S])}`,
                          value: m[S],
                          precision: 0,
                          step: 1,
                          min: -16384,
                          max: p ? (S === "top" || S === "bottom" ? p.naturalHeight : p.naturalWidth) - 1 : 0,
                          disabled: !p,
                          onChange: (O) => x((N) => ({ ...N, [S]: O ?? 0 })),
                          style: { width: 100 },
                        }),
                      ],
                    },
                    S,
                  ),
                ),
                r(Ie, { onClick: () => x(so()), disabled: d, children: o("resetCrop") }),
              ],
            }),
          ],
        }),
        D || G
          ? r(gt.Text, {
              type: "danger",
              children: o(D ? "spriteAdjustSheetEdgesInvalid" : "spriteAdjustSheetEdgesFailed"),
            })
          : _
            ? null
            : r(gt.Text, { type: "secondary", children: o("spriteAdjustRecombining") }),
        r("img", {
          src: T,
          alt: o("spriteAdjustRecombine"),
          style: {
            maxWidth: "100%",
            width: K ? Math.min(K, 480) : void 0,
            display: "block",
            borderRadius: 6,
            border: "1px solid #9a8b78",
            imageRendering: "pixelated",
            backgroundColor: "#eee",
            backgroundImage: "conic-gradient(#ccc 25%, transparent 0 50%, #ccc 0 75%, transparent 0)",
            backgroundSize: "16px 16px",
          },
        }),
      ],
    })
  );
}
const { Dragger: xa } = hr,
  { Text: $ } = gt,
  wa = [".png", ".jpg", ".jpeg", ".jfif", ".webp"],
  ya = 30,
  co = 640,
  ba = 120,
  ho = [9, 15, 4, 6, 32],
  st = {
    padding: 2,
    minWidth: 20,
    border: "1px solid #9a8b78",
    borderRadius: 2,
    background: "#e4dbcf",
    color: "#3d3428",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
  };
function je() {
  return { top: 0, bottom: 0, left: 0, right: 0 };
}
function qt(n, i, e) {
  const o = e.top,
    l = e.bottom,
    h = e.left,
    u = e.right,
    m = Math.max(1, n - h - u),
    x = Math.max(1, i - o - l),
    p = Math.max(0, h),
    w = Math.max(0, o),
    y = Math.max(1, n - Math.max(0, h) - Math.max(0, u)),
    f = Math.max(1, i - Math.max(0, o) - Math.max(0, l)),
    M = Math.max(0, -h),
    P = Math.max(0, -o);
  return { sw: m, sh: x, sx: p, sy: w, srcW: y, srcH: f, padX: M, padY: P };
}
const kn = Pr(function (
  {
    src: i,
    dx: e,
    dy: o,
    displayWidth: l,
    displayHeight: h,
    onSize: u,
    crop: m,
    layoutCellW: x,
    layoutCellH: p,
    onContentSize: w,
    style: y,
  },
  f,
) {
  const M = Ke(null),
    P = (v) => {
      ((M.current = v), typeof f == "function" ? f(v) : f && (f.current = v));
    };
  return (
    we(() => {
      const v = new Image();
      return (
        (v.onload = () => {
          const A = M.current;
          if (!A || !v.naturalWidth || !v.naturalHeight) return;
          const U = v.naturalWidth,
            R = v.naturalHeight,
            d = m ?? je(),
            D = A.getContext("2d");
          if (D)
            if (x != null && p != null && x > 0 && p > 0) {
              const { sw: _, sh: T, sx: K, sy: G, srcW: I, srcH: S, padX: O, padY: N } = qt(U, R, d);
              ((A.width = x),
                (A.height = p),
                D.clearRect(0, 0, x, p),
                D.drawImage(v, K, G, I, S, e + O, o + N, I, S),
                u?.(x, p),
                w?.(_, T));
            } else
              ((A.width = U),
                (A.height = R),
                D.clearRect(0, 0, U, R),
                D.drawImage(v, 0, 0, U, R, e, o, U, R),
                u?.(U, R));
        }),
        (v.src = i),
        () => {
          v.src = "";
        }
      );
    }, [i, e, o, u, w, m?.top, m?.bottom, m?.left, m?.right, x, p]),
    r("canvas", {
      ref: P,
      style: {
        width: l ? `${l}px` : "100%",
        height: h ? `${h}px` : "100%",
        maxWidth: "100%",
        maxHeight: "100%",
        minWidth: 0,
        minHeight: 0,
        objectFit: "contain",
        imageRendering: "pixelated",
        display: "block",
        ...y,
      },
    })
  );
});
function Ma(n, i, e) {
  const o = n.naturalWidth,
    l = n.naturalHeight,
    h = Math.max(1, Math.floor(i)),
    u = Math.max(1, Math.floor(e)),
    m = [];
  for (let x = 0; x < u; x++)
    for (let p = 0; p < h; p++) {
      const w = Math.floor((p * o) / h),
        y = Math.floor(((p + 1) * o) / h),
        f = Math.floor((x * l) / u),
        M = Math.floor(((x + 1) * l) / u),
        P = Math.max(1, y - w),
        v = Math.max(1, M - f),
        A = document.createElement("canvas");
      ((A.width = P), (A.height = v), A.getContext("2d").drawImage(n, w, f, P, v, 0, 0, P, v), m.push(A));
    }
  return m;
}
async function va(n, i, e, o, l) {
  if (n.length === 0) throw new Error("No frames");
  const h = await Promise.all(
    n.map(
      (f) =>
        new Promise((M, P) => {
          const v = new Image();
          ((v.onload = () => M(v)), (v.onerror = () => P(new Error("Failed to load frame"))), (v.src = f));
        }),
    ),
  );
  let u = 1,
    m = 1;
  for (let f = 0; f < h.length; f++) {
    const M = e[f] ?? je(),
      P = h[f],
      v = Math.max(1, P.naturalWidth - M.left - M.right),
      A = Math.max(1, P.naturalHeight - M.top - M.bottom);
    ((u = Math.max(u, v)), (m = Math.max(m, A)));
  }
  const x = u * o,
    p = m * l,
    w = document.createElement("canvas");
  ((w.width = x), (w.height = p));
  const y = w.getContext("2d");
  for (let f = 0; f < n.length; f++) {
    const M = h[f],
      P = e[f] ?? je(),
      { sx: v, sy: A, srcW: U, srcH: R, padX: d, padY: D } = qt(M.naturalWidth, M.naturalHeight, P),
      _ = Math.floor(f / o),
      T = f % o,
      K = i[f]?.dx ?? 0,
      G = i[f]?.dy ?? 0,
      I = document.createElement("canvas");
    ((I.width = u), (I.height = m));
    const S = I.getContext("2d");
    (S.clearRect(0, 0, u, m),
      S.drawImage(M, v, A, U, R, K + d, G + D, U, R),
      y.drawImage(I, 0, 0, u, m, T * u, _ * m, u, m));
  }
  return new Promise((f, M) => {
    w.toBlob((P) => {
      P ? f({ url: URL.createObjectURL(P), cellW: u, cellH: m }) : M(new Error("toBlob failed"));
    }, "image/png");
  });
}
function it(n) {
  return new Promise((i, e) => {
    const o = new Image();
    ((o.onload = () => i(o)), (o.onerror = () => e(new Error("load"))), (o.src = n));
  });
}
async function Ra(n) {
  const i = await it(n),
    e = i.naturalWidth,
    o = i.naturalHeight;
  if (e <= 0 || o <= 0) return !0;
  const l = document.createElement("canvas");
  ((l.width = e), (l.height = o));
  const h = l.getContext("2d");
  if (!h) return !1;
  (h.clearRect(0, 0, e, o), h.drawImage(i, 0, 0));
  const { data: u } = h.getImageData(0, 0, e, o);
  for (let m = 3; m < u.length; m += 4) if (u[m] !== 0) return !1;
  return !0;
}
async function Pa(n) {
  const i = await it(n),
    e = document.createElement("canvas");
  ((e.width = Math.max(1, i.naturalWidth)), (e.height = Math.max(1, i.naturalHeight)));
  const o = e.getContext("2d");
  if (!o) throw new Error("canvas");
  return (o.clearRect(0, 0, e.width, e.height), o.drawImage(i, 0, 0), e);
}
function In(n) {
  if (n.length === 0) return [];
  const i = [];
  let e = n[0],
    o = e;
  for (let l = 1; l < n.length; l++) {
    const h = n[l];
    (h === o + 1 || (i.push([e, o]), (e = h)), (o = h));
  }
  return (i.push([e, o]), i);
}
function Sn(n, i) {
  if (n.length === 0) return [[0, i - 1]];
  const e = [];
  e.push([0, n[0][0] - 1]);
  for (let o = 0; o < n.length - 1; o++) e.push([n[o][1] + 1, n[o + 1][0] - 1]);
  return (e.push([n[n.length - 1][1] + 1, i - 1]), e.filter(([o, l]) => o <= l));
}
function Ca(n, i, e) {
  const o = [];
  for (let l = 0; l < e; l++) {
    let h = !0;
    for (let u = 0; u < i; u++)
      if (n[(l * i + u) * 4 + 3] !== 0) {
        h = !1;
        break;
      }
    h && o.push(l);
  }
  return o;
}
function uo(n, i, e, o) {
  const l = [];
  for (let h = 0; h < i; h++) {
    let u = !0;
    for (let m = e; m < o; m++)
      if (n[(m * i + h) * 4 + 3] !== 0) {
        u = !1;
        break;
      }
    u && l.push(h);
  }
  return l;
}
function ka(n) {
  const { data: i, width: e, height: o } = n,
    l = Sn(In(Ca(i, e, o)), o);
  if (l.length === 0) return null;
  const h = l
      .map(([p, w]) => {
        const y = uo(i, e, p, w + 1);
        return Sn(In(y), e).length;
      })
      .filter((p) => p > 0),
    u = Sn(In(uo(i, e, 0, o)), e).length,
    m = Math.max(1, Math.min(64, Math.max(u, ...h))),
    x = Math.max(1, Math.min(64, l.length));
  return { cols: m, rows: x };
}
function Ia(n, i) {
  const e = document.createElement("canvas");
  return (
    (e.width = Math.max(1, Math.floor(n))),
    (e.height = Math.max(1, Math.floor(i))),
    e.getContext("2d")?.clearRect(0, 0, e.width, e.height),
    new Promise((l, h) => {
      e.toBlob((u) => {
        u ? l(URL.createObjectURL(u)) : h(new Error("canvas"));
      }, "image/png");
    })
  );
}
const Vt = !1;
function Sa({ integratedSplit: n = !1, initialImage: i } = {}) {
  const { t: e } = Ln(),
    [o, l] = C(() => i?.file ?? null),
    [h, u] = C(null),
    [m, x] = C(8),
    [p, w] = C(4),
    [y, f] = C(8),
    [M, P] = C(4),
    [v, A] = C(8),
    [U, R] = C(4),
    [d, D] = C([]),
    [_, T] = C([]),
    K = 100,
    [G, I] = C(!1),
    [S, O] = C(0),
    [N, pe] = C(1),
    [V, F] = C(4),
    [oe, q] = C(!1),
    [Z, J] = C(!1),
    [X, le] = C(null),
    [Me, ve] = C("#e4dbcf"),
    [Re, Se] = C("#e4dbcf"),
    [ee, ce] = C([]),
    [Ee, fe] = C(!1),
    [De, At] = C(1),
    [We, Te] = C([]),
    [Zt, zt] = C(!1),
    [Mt, Dn] = C(null),
    [go, An] = C(!1),
    [Jt, po] = C(1),
    [Le, Qt] = C("whole"),
    [zn, La] = C(2),
    [Un, Da] = C(2),
    [Ut, Tt] = C(!1),
    [en, Tn] = C(4),
    [Ue, mo] = C(!1),
    [tn, xo] = C(!1),
    [pt, wo] = C(!1),
    [nn, yo] = C(256),
    [on, bo] = C(256),
    [rn, Mo] = C(!1),
    [Bt, vo] = C("none"),
    [an, Ro] = C(80),
    [sn, Po] = C(5),
    [ln, Co] = C(0),
    [cn, ko] = C(0),
    [dn, Io] = C(0),
    [hn, So] = C(0),
    [un, Eo] = C(0),
    [fn, Lo] = C(0),
    [gn, Do] = C(0),
    [pn, Ao] = C(0),
    [vt, Ft] = C(null),
    [lt, jt] = C(!1),
    [mn, xn] = C(null),
    [Bn, Je] = C([]),
    [Ae, mt] = C(() => je()),
    [zo, ct] = C(0),
    [Wt, Qe] = C(null),
    [me, He] = C([]),
    [wn, Rt] = C(null),
    $e = Ke(null),
    et = Ke(""),
    yn = Ke([]),
    bn = Ke(null),
    Ht = Ke(null),
    [Pe, _e] = C([]),
    [Mn, Pt] = C(null),
    [Ct, kt] = C(null),
    [_t, Fn] = C(!1),
    [Ve, vn] = C(null),
    [Ot, jn] = C(!1),
    [dt, Nt] = C(!1),
    [ht, Wn] = C(!1),
    [Uo, Hn] = C(!1),
    Ce = n ? v : m,
    Ge = n ? U : p,
    tt = n && oe,
    Rn = tt ? ba : 56,
    ze = he((t, a, s) => {
      (ce((g) => {
        const c = [...g];
        return (
          c[t] || (c[t] = { dx: 0, dy: 0 }),
          (c[t] = { dx: (c[t].dx ?? 0) + (a.dx ?? 0), dy: (c[t].dy ?? 0) + (a.dy ?? 0) }),
          c
        );
      }),
        _e((g) => {
          const c = [...g];
          return (
            c[t] || (c[t] = { up: 0, down: 0, left: 0, right: 0 }),
            (c[t] = { ...c[t], [s]: (c[t][s] ?? 0) + 1 }),
            c
          );
        }));
    }, []);
  (we(() => {
    if (o) {
      const t = URL.createObjectURL(o);
      if ((u(t), n)) {
        (Qt("whole"), mt(je()));
        const a = o === i?.file ? i : void 0;
        (f(a?.columns ?? 8), P(a?.rows ?? 4), A(a?.columns ?? 8), R(a?.rows ?? 4));
      }
      return ((et.current = ""), () => URL.revokeObjectURL(t));
    }
    (u(null), D([]), T([]), (et.current = ""));
  }, [o, n, i]),
    we(() => {
      n && !Vt && Le === "grid" && Qt("whole");
    }, [n, Le]));
  const Oe = Ze(
      () => ({
        watermark: tn,
        cropTop: ln,
        cropBottom: cn,
        cropLeft: dn,
        cropRight: hn,
        padTop: un,
        padRight: fn,
        padBottom: gn,
        padLeft: pn,
        resizeEnabled: pt,
        resizeW: nn,
        resizeH: on,
        resizeKeepAspect: rn,
        matteMode: Bt,
        matteTolerance: an,
        matteFeather: sn,
      }),
      [tn, ln, cn, dn, hn, un, fn, gn, pn, pt, nn, on, rn, Bt, an, sn],
    ),
    ke = Ze(() => (!n || !Ue || ft(Oe) ? h : lt || !vt ? null : vt), [n, Ue, Oe, lt, vt, h]);
  (we(() => {
    if (!n || !o || !h) {
      xn(null);
      return;
    }
    const t = ke ?? h;
    let a = !1;
    const s = new Image();
    return (
      (s.onload = () => {
        a || xn({ w: s.naturalWidth, h: s.naturalHeight });
      }),
      (s.onerror = () => {
        a || xn(null);
      }),
      (s.src = t),
      () => {
        ((a = !0), (s.onload = null), (s.onerror = null), (s.src = ""));
      }
    );
  }, [n, o, h, ke]),
    we(() => {
      if (!n || !Ue || !o) {
        (Ft((a) => (a && URL.revokeObjectURL(a), null)), jt(!1));
        return;
      }
      if (ft(Oe)) {
        (Ft((a) => (a && URL.revokeObjectURL(a), null)), jt(!1));
        return;
      }
      let t = !1;
      return (
        jt(!0),
        (async () => {
          try {
            const a = await aa(o, Oe),
              s = URL.createObjectURL(a);
            t ? URL.revokeObjectURL(s) : Ft((g) => (g && URL.revokeObjectURL(g), s));
          } catch (a) {
            t || (ne.error(e("sheetPreFailed") + ": " + String(a)), Ft((s) => (s && URL.revokeObjectURL(s), null)));
          } finally {
            t || jt(!1);
          }
        })(),
        () => {
          t = !0;
        }
      );
    }, [n, Ue, o, Oe, e]),
    we(() => {
      const t = yn.current;
      for (const a of t) d.includes(a) || URL.revokeObjectURL(a);
      yn.current = d.slice();
    }, [d]),
    we(
      () => () => {
        yn.current.forEach(URL.revokeObjectURL);
      },
      [],
    ),
    we(() => {
      (Je((t) => {
        const a = d.length;
        return t.length === a ? t : d.map(() => je());
      }),
        ct((t) => {
          const a = d.length;
          return a === 0 ? 0 : Math.min(t, a - 1);
        }));
    }, [d]));
  const Be = Ze(() => (n ? d.map(() => Ae) : Bn), [n, d, Ae, Bn]);
  we(() => {
    let t = !1;
    if (d.length === 0) {
      (($e.current = null), He([]));
      return;
    }
    const a = $e.current;
    if (a && a.length === d.length) {
      (($e.current = null), He(a));
      return;
    }
    return (
      Promise.all(
        d.map(
          (s) =>
            new Promise((g, c) => {
              const b = new Image();
              ((b.onload = () => g({ w: b.naturalWidth, h: b.naturalHeight })),
                (b.onerror = () => c(new Error("load"))),
                (b.src = s));
            }),
        ),
      )
        .then((s) => {
          t || He(s);
        })
        .catch(() => {
          t || He([]);
        }),
      () => {
        t = !0;
      }
    );
  }, [d]);
  const {
      cellW: nt,
      cellH: ot,
      composedW: _n,
      composedH: On,
    } = Ze(() => {
      if (d.length === 0 || me.length !== d.length) return { cellW: 0, cellH: 0, composedW: 0, composedH: 0 };
      let t = 1,
        a = 1;
      for (let s = 0; s < me.length; s++) {
        const g = Be[s] ?? je(),
          c = me[s].w,
          b = me[s].h,
          E = Math.max(1, c - g.left - g.right),
          j = Math.max(1, b - g.top - g.bottom);
        ((t = Math.max(t, E)), (a = Math.max(a, j)));
      }
      return { cellW: t, cellH: a, composedW: t * Ce, composedH: a * Ge };
    }, [me, Be, d.length, Ce, Ge]),
    xt = nt > 0 && ot > 0 && me.length === d.length && d.length > 0,
    To = Ze(
      () =>
        Be.some((t) => (t?.top ?? 0) !== 0 || (t?.bottom ?? 0) !== 0 || (t?.left ?? 0) !== 0 || (t?.right ?? 0) !== 0),
      [Be],
    ),
    wt = xt && n && To;
  he(async () => {
    const t = ke;
    if (!(!t || !o)) {
      Tt(!0);
      try {
        const a = await it(t),
          s = a.naturalWidth,
          g = a.naturalHeight,
          c = Math.max(1, Math.floor(zn)),
          b = Math.max(1, Math.floor(Un)),
          E = Math.floor(s / b),
          j = Math.floor(g / c);
        if (E <= 0 || j <= 0) throw new Error("split");
        const Y = 32,
          L = [];
        for (let B = 0; B < c; B++) for (let z = 0; z < b; z++) L.push({ r: B, c: z });
        const H = [];
        for (let B = 0; B < L.length; B += Y) {
          const z = L.slice(B, B + Y),
            W = await Promise.all(
              z.map(
                ({ r: Q, c: re }) =>
                  new Promise((ae, de) => {
                    const ie = document.createElement("canvas");
                    ((ie.width = E),
                      (ie.height = j),
                      ie.getContext("2d").drawImage(a, re * E, Q * j, E, j, 0, 0, E, j),
                      ie.toBlob((be) => (be ? ae(URL.createObjectURL(be)) : de(new Error("canvas"))), "image/png"));
                  }),
              ),
            );
          H.push(...W);
        }
        (($e.current = H.map(() => ({ w: E, h: j }))),
          n ? (f(b), P(c), A(b), R(c)) : (x(b), w(c)),
          le(null),
          Rt(null),
          ce([]),
          _e([]),
          Pt((B) => (B && URL.revokeObjectURL(B), null)),
          kt(null),
          fe(!1),
          Te([]),
          (et.current = ""),
          D(H),
          T(H.map(() => !0)),
          O(0),
          ne.success(e("imagesToSingleSplitSuccess", { n: H.length })));
      } catch (a) {
        ne.error(e("imagesToSingleSplitFailed") + ": " + String(a));
      } finally {
        Tt(!1);
      }
    }
  }, [ke, o, zn, Un, e, n]);
  const Bo = he(async () => {
      const t = ke;
      if (!t || !o) {
        n && Ue && !ft(Oe) && (lt || !vt) && ne.warning(e("sheetPreWait"));
        return;
      }
      Tt(!0);
      try {
        const a = await it(t),
          s = o.name.replace(/\.[^.]+$/, ""),
          g = await zr(a, s),
          c = g.map((Y) => URL.createObjectURL(Y));
        if (g.length > 0) {
          const Y = URL.createObjectURL(g[0]);
          try {
            const L = await it(Y),
              H = L.naturalWidth,
              B = L.naturalHeight;
            $e.current = g.map(() => ({ w: H, h: B }));
          } finally {
            URL.revokeObjectURL(Y);
          }
        }
        const b = c.length,
          E = Math.max(1, Math.floor(en) || Math.ceil(Math.sqrt(b))),
          j = Math.max(1, Math.ceil(b / E));
        (n ? (A(E), R(j), f(E), P(j)) : (x(E), w(j)),
          le(null),
          Rt(null),
          ce([]),
          _e([]),
          Pt((Y) => (Y && URL.revokeObjectURL(Y), null)),
          kt(null),
          fe(!1),
          Te([]),
          (et.current = ""),
          D(c),
          T(c.map(() => !0)),
          O(0),
          ne.success(e("imagesToSingleSuperSplitSuccess", { n: c.length })));
      } catch (a) {
        ne.error(e("imagesToSingleSuperSplitFailed") + ": " + String(a));
      } finally {
        Tt(!1);
      }
    }, [ke, o, en, e, n, Ue, Oe, lt, vt]),
    Fo = he(async () => {
      if (d.length !== 0)
        try {
          const t = new Cr(),
            a = o?.name.replace(/\.[^.]+$/, "").replace(/[^\w\-]+/g, "_") || "frames";
          for (let b = 0; b < d.length; b++) {
            const E = await fetch(d[b]).then((j) => j.blob());
            t.file(`frame_${String(b).padStart(3, "0")}.png`, E);
          }
          const s = await t.generateAsync({ type: "blob" }),
            g = URL.createObjectURL(s),
            c = document.createElement("a");
          ((c.href = g),
            (c.download = `${a}_frames.zip`),
            c.click(),
            URL.revokeObjectURL(g),
            ne.success(e("roninProSheetProZipSuccess")));
        } catch (t) {
          ne.error(String(t));
        }
    }, [d, o?.name, e]);
  (we(() => {
    if (!o || (n && Le !== "whole")) return;
    if (n && Ue && !ft(Oe) && !ke) {
      (D([]), T([]));
      return;
    }
    if (!ke) return;
    const t = n ? y : m,
      a = n ? M : p,
      s = n && Le === "whole" ? `${ke}|${y}|${M}` : "";
    if (n && Le === "whole" && d.length > 0 && s === et.current) return;
    const g = new Image();
    ((g.onload = async () => {
      const c = Ma(g, t, a),
        b = c.map(
          (j) =>
            new Promise((Y, L) => {
              j.toBlob((H) => {
                H ? Y(URL.createObjectURL(H)) : L(new Error("blob"));
              }, "image/png");
            }),
        ),
        E = await Promise.all(b);
      (($e.current = c.map((j) => ({ w: j.width, h: j.height }))),
        le(null),
        ce([]),
        _e([]),
        Pt((j) => (j && URL.revokeObjectURL(j), null)),
        kt(null),
        fe(!1),
        Te([]),
        D(E),
        T(E.map(() => !0)),
        O(0),
        n && Le === "whole" && ((et.current = s), A(y), R(M)));
    }),
      (g.src = ke));
  }, [ke, o, m, p, y, M, n, Le, Ue, Oe, d.length]),
    we(() => {
      if (!(n && d.length > 0)) return;
      const t = d.length,
        a = Math.max(1, Math.ceil(t / Math.max(1, v)));
      R((s) => (s === a ? s : a));
    }, [n, d.length, v]));
  const jo = async () => {
      if (d.length !== 0) {
        (Fn(!0), Pt((t) => (t && URL.revokeObjectURL(t), null)), kt(null));
        try {
          const { url: t, cellW: a, cellH: s } = await va(d, ee, Be, Ce, Ge);
          (Pt(t), kt({ cellW: a, cellH: s, cols: Ce, rows: Ge }));
        } finally {
          Fn(!1);
        }
      }
    },
    te = Ze(() => d.map((t, a) => a).filter((t) => _[t]), [d, _]),
    It = te.length > 0 ? S % te.length : 0,
    ge = te.length > 0 ? (te[It] ?? 0) : 0,
    Wo = It > 0 ? (te[It - 1] ?? null) : null,
    Ho = It < te.length - 1 ? (te[It + 1] ?? null) : null,
    $t = d[ge],
    Gt = d.length > 0 ? Math.min(zo, d.length - 1) : 0,
    Pn = d[Gt],
    Nn = Math.max(50, K / N),
    Xe = Ze(() => (!X || !tt ? V : Math.min(1, co / Math.max(1, X.w), co / Math.max(1, X.h)) * V), [tt, X, V]),
    St = me[ge] ?? (!wt && X ? X : null),
    _o = wt ? (Be[ge] ?? je()) : je(),
    yt = St ? { ...qt(St.w, St.h, _o), sourceW: St.w, sourceH: St.h, dx: ee[ge]?.dx ?? 0, dy: ee[ge]?.dy ?? 0 } : null,
    Oo = yt
      ? We.flatMap((t, a) => {
          const { sx: s, sy: g, srcW: c, srcH: b, padX: E, padY: j, dx: Y, dy: L } = yt,
            H = Math.max(t.imgX, s),
            B = Math.max(t.imgY, g),
            z = Math.min(t.imgX + t.range, s + c),
            W = Math.min(t.imgY + t.range, g + b);
          return z <= H || W <= B
            ? []
            : [
                {
                  key: a,
                  left: Math.round((Y + E + H - s) * Xe),
                  top: Math.round((L + j + B - g) * Xe),
                  width: Math.max(1, Math.round((z - H) * Xe)),
                  height: Math.max(1, Math.round((W - B) * Xe)),
                },
              ];
        })
      : [],
    No = async () => {
      if (We.length === 0 || te.length === 0) return;
      vn(0);
      const t = [],
        a = d.length;
      try {
        for (let s = 0; s < a; s++) {
          if (_[s]) {
            const g = await new Promise((L, H) => {
                const B = new Image();
                ((B.onload = () => L(B)), (B.onerror = () => H(new Error("Failed to load frame"))), (B.src = d[s]));
              }),
              c = document.createElement("canvas");
            ((c.width = g.naturalWidth), (c.height = g.naturalHeight));
            const b = g.naturalWidth,
              E = g.naturalHeight;
            if (b <= 0 || E <= 0) {
              t.push(d[s]);
              continue;
            }
            const j = c.getContext("2d");
            if ((j.drawImage(g, 0, 0), We.length > 0)) {
              const L = j.getImageData(0, 0, b, E),
                H = new Uint8Array(b * E);
              for (let B = We.length - 1; B >= 0; B--) {
                const z = We[B],
                  W = z.data;
                for (let Q = 0; Q < z.range; Q++)
                  for (let re = 0; re < z.range; re++) {
                    const ae = z.imgX + re,
                      de = z.imgY + Q;
                    if (ae < 0 || de < 0 || ae >= b || de >= E || H[de * b + ae]) continue;
                    H[de * b + ae] = 1;
                    const ie = (Q * z.range + re) * 4,
                      ye = (de * b + ae) * 4;
                    ((L.data[ye] = W[ie]),
                      (L.data[ye + 1] = W[ie + 1]),
                      (L.data[ye + 2] = W[ie + 2]),
                      (L.data[ye + 3] = W[ie + 3]));
                  }
              }
              j.putImageData(L, 0, 0);
            }
            const Y = await new Promise((L) => c.toBlob(L, "image/png"));
            Y ? t.push(URL.createObjectURL(Y)) : t.push(d[s]);
          } else {
            const c = await (await fetch(d[s])).blob();
            t.push(URL.createObjectURL(c));
          }
          vn(Math.round(((s + 1) / a) * 100));
        }
        (D(t), Te([]), fe(!1));
      } finally {
        vn(null);
      }
    },
    $o = () => {
      (Te([]), fe(!1));
    },
    Go = (t) => {
      if (!Ee || !bn.current || !X || !$t || !yt) return;
      const a = bn.current,
        s = a.getBoundingClientRect(),
        { sx: g, sy: c, srcW: b, srcH: E, padX: j, padY: Y, dx: L, dy: H } = yt,
        B = Math.max(1, Math.floor(De)),
        z = Math.max(0, Math.ceil(g)),
        W = Math.max(0, Math.ceil(c)),
        Q = Math.min(yt.sourceW, Math.floor(g + b)),
        re = Math.min(yt.sourceH, Math.floor(c + E));
      if (Q - z < B || re - W < B) return;
      const ae = (t.clientX - s.left) / s.width,
        de = (t.clientY - s.top) / s.height,
        ie = Math.floor(ae * a.width),
        ye = Math.floor(de * a.height),
        be = ie - L - j + g,
        Ne = ye - H - Y + c,
        xe = Math.max(z, Math.min(Q - B, Math.floor(be - Math.floor(B / 2)))),
        rt = Math.max(W, Math.min(re - B, Math.floor(Ne - Math.floor(B / 2)))),
        Ye = Math.round(L + j + xe - g),
        Et = Math.round(H + Y + rt - c);
      if (!(Ye < 0 || Et < 0 || Ye + B > a.width || Et + B > a.height))
        try {
          const Lt = a.getContext("2d").getImageData(Ye, Et, B, B);
          Te((Yt) => [...Yt, { imgX: xe, imgY: rt, range: B, data: new Uint8ClampedArray(Lt.data) }]);
        } catch {}
    },
    Xo = he((t, a) => {
      le((s) => (s?.w === t && s.h === a ? s : { w: t, h: a }));
    }, []),
    Yo = he((t, a) => {
      Rt((s) => (s?.w === t && s.h === a ? s : { w: t, h: a }));
    }, []),
    qe = Ze(() => {
      if (!X) return null;
      const t = Xe,
        a = Math.max(1, Math.round(X.w * t)),
        s = Math.max(1, Math.round(X.h * t)),
        g = Math.max(1, Math.round(2 * t));
      return { dispW: a, dispH: s, gridStep: g, scale: t };
    }, [Xe, X]);
  we(() => {
    const t = Ht.current;
    if (!t || te.length === 0) return;
    const a = (s) => {
      if (s.ctrlKey || s.metaKey) return;
      s.preventDefault();
      const g = s.deltaY;
      F((c) => (g > 0 ? Math.max(1, c - 1) : Math.min(8, c + 1)));
    };
    return (t.addEventListener("wheel", a, { passive: !1 }), () => t.removeEventListener("wheel", a));
  }, [te.length, $t]);
  const Ko = he(async () => {
      const t = d.map((a, s) => s).filter((a) => _[a]);
      if (t.length === 0) {
        ne.warning(e("spriteAdjustExportGifNoFrames"));
        return;
      }
      An(!0);
      try {
        const a = Math.round(Math.max(50, K / N)),
          s = [];
        for (const W of t) {
          const Q = await it(d[W]),
            re = Be[W] ?? je(),
            ae = Math.max(1, Q.naturalWidth - re.left - re.right),
            de = Math.max(1, Q.naturalHeight - re.top - re.bottom),
            ie = ee[W]?.dx ?? 0,
            ye = ee[W]?.dy ?? 0,
            be = xt ? nt : ae,
            Ne = xt ? ot : de,
            xe = document.createElement("canvas");
          ((xe.width = be), (xe.height = Ne));
          const rt = xe.getContext("2d");
          rt.clearRect(0, 0, be, Ne);
          const { sx: Ye, sy: Et, srcW: Lt, srcH: Yt, padX: sr, padY: ir } = qt(Q.naturalWidth, Q.naturalHeight, re);
          (rt.drawImage(Q, Ye, Et, Lt, Yt, ie + sr, ye + ir, Lt, Yt), s.push(rt.getImageData(0, 0, be, Ne)));
        }
        const g = Math.max(...s.map((W) => W.width)),
          c = Math.max(...s.map((W) => W.height)),
          b = Math.max(1, Math.min(8, Math.floor(Jt) || 1)),
          E = (W) => {
            if (W.width === g && W.height === c) return W;
            const Q = new ImageData(g, c);
            Q.data.fill(0);
            for (let re = 0; re < W.height; re++)
              for (let ae = 0; ae < W.width; ae++) {
                const de = (re * W.width + ae) * 4,
                  ie = (re * g + ae) * 4;
                ((Q.data[ie] = W.data[de]),
                  (Q.data[ie + 1] = W.data[de + 1]),
                  (Q.data[ie + 2] = W.data[de + 2]),
                  (Q.data[ie + 3] = W.data[de + 3]));
              }
            return Q;
          },
          j = (W) => {
            if (b === 1) return W;
            const Q = W.width * b,
              re = W.height * b,
              ae = new ImageData(Q, re);
            for (let de = 0; de < W.height; de++)
              for (let ie = 0; ie < W.width; ie++) {
                const ye = (de * W.width + ie) * 4;
                for (let be = 0; be < b; be++) {
                  const Ne = de * b + be;
                  for (let xe = 0; xe < b; xe++) {
                    const rt = ie * b + xe,
                      Ye = (Ne * Q + rt) * 4;
                    ((ae.data[Ye] = W.data[ye]),
                      (ae.data[Ye + 1] = W.data[ye + 1]),
                      (ae.data[Ye + 2] = W.data[ye + 2]),
                      (ae.data[Ye + 3] = W.data[ye + 3]));
                  }
                }
              }
            return ae;
          },
          Y = Sr();
        for (let W = 0; W < s.length; W++) {
          const Q = j(E(s[W])),
            { data: re } = Q,
            ae = Er(re, 255, { format: "rgba4444", oneBitAlpha: 128, clearAlpha: !0, clearAlphaThreshold: 128 }),
            de = Lr(re, ae, "rgba4444"),
            ie = ae.findIndex((xe) => xe[3] === 0);
          let ye, be, Ne;
          if (ie >= 0) ((ye = [...ae]), (be = de), (Ne = ie));
          else {
            ((ye = [[0, 0, 0, 0], ...ae]), (be = new Uint8Array(de.length)));
            for (let xe = 0; xe < re.length; xe += 4)
              re[xe + 3] < 128 ? (be[xe / 4] = 0) : (be[xe / 4] = de[xe / 4] + 1);
            Ne = 0;
          }
          Y.writeFrame(be, Q.width, Q.height, { palette: ye, delay: a, transparent: !0, transparentIndex: Ne });
        }
        Y.finish();
        const L = new Blob([Y.bytes()], { type: "image/gif" }),
          H = URL.createObjectURL(L),
          B = document.createElement("a");
        B.href = H;
        const z = o?.name?.replace(/\.[^.]+$/, "") ?? "sprite_adjust";
        ((B.download = `${z}_frames.gif`), B.click(), URL.revokeObjectURL(H), ne.success(e("gifEncodeSuccess")));
      } catch (a) {
        ne.error(e("gifEncodeFailed") + ": " + String(a));
      } finally {
        An(!1);
      }
    }, [d, _, ee, Be, K, N, Jt, o?.name, xt, nt, ot, e]),
    Vo = te.length > 0 ? Math.min(...te) : 0,
    qo = te.length > 0 ? Math.max(...te) : 0,
    $n = Ke({ displayIdx: 0, selectedLen: 0, selMin: 0, selMax: 0 });
  (($n.current = { displayIdx: ge, selectedLen: te.length, selMin: Vo, selMax: qo }),
    we(() => {
      if (!G || te.length === 0) return;
      const t = setInterval(() => {
        O((a) => (a + 1) % te.length);
      }, Nn);
      return () => clearInterval(t);
    }, [G, te.length, Nn]),
    we(() => {
      const t = d.length,
        a = (c) => (c <= 0 ? null : c - 1),
        s = (c) => (c >= t - 1 ? null : c + 1),
        g = (c) => {
          const b = document.activeElement?.tagName?.toLowerCase();
          if (b === "input" || b === "textarea" || document.activeElement?.isContentEditable || d.length === 0) return;
          const { displayIdx: E, selectedLen: j, selMin: Y, selMax: L } = $n.current;
          if (c.code === "KeyQ") {
            if (j === 0) return;
            if (c.shiftKey) {
              (c.preventDefault(),
                T((B) => {
                  const z = [...B];
                  return ((z[Y] = !1), z);
                }));
              return;
            }
            const H = a(Y);
            if (H == null) return;
            (c.preventDefault(),
              T((B) => {
                const z = [...B];
                return ((z[H] = !0), z);
              }));
            return;
          }
          if (c.code === "KeyE") {
            if (j === 0) return;
            if (c.shiftKey) {
              (c.preventDefault(),
                T((B) => {
                  const z = [...B];
                  return ((z[L] = !1), z);
                }));
              return;
            }
            const H = s(L);
            if (H == null) return;
            (c.preventDefault(),
              T((B) => {
                const z = [...B];
                return ((z[H] = !0), z);
              }));
            return;
          }
          if (j !== 0) {
            if (c.code === "KeyA") {
              (c.preventDefault(), O((H) => (H - 1 + j) % j));
              return;
            }
            if (c.code === "KeyD") {
              (c.preventDefault(), O((H) => (H + 1) % j));
              return;
            }
            if (c.code === "ArrowUp") {
              (c.preventDefault(), ze(E, { dy: -1 }, "up"));
              return;
            }
            if (c.code === "ArrowDown") {
              (c.preventDefault(), ze(E, { dy: 1 }, "down"));
              return;
            }
            if (c.code === "ArrowLeft") {
              (c.preventDefault(), ze(E, { dx: -1 }, "left"));
              return;
            }
            if (c.code === "ArrowRight") {
              (c.preventDefault(), ze(E, { dx: 1 }, "right"));
              return;
            }
          }
        };
      return (window.addEventListener("keydown", g), () => window.removeEventListener("keydown", g));
    }, [ze, d.length]));
  const Cn = he((t, a, s) => {
      if (t === a) return s;
      if (a < s) {
        if (t > a && t <= s) return t - 1;
      } else if (a > s && t >= s && t < a) return t + 1;
      return t;
    }, []),
    Gn = he(
      (t, a) => {
        !n ||
          t === a ||
          (Qe(null),
          D((s) => {
            if (t >= s.length || a >= s.length) return s;
            const g = [...s],
              [c] = g.splice(t, 1);
            return (g.splice(a, 0, c), g);
          }),
          ce((s) => {
            if (t >= s.length || a >= s.length) return s;
            const g = [...s],
              [c] = g.splice(t, 1);
            return (g.splice(a, 0, c ?? { dx: 0, dy: 0 }), g);
          }),
          Je((s) => {
            if (t >= s.length || a >= s.length) return s;
            const g = [...s],
              [c] = g.splice(t, 1);
            return (g.splice(a, 0, c ?? je()), g);
          }),
          T((s) => {
            if (t >= s.length || a >= s.length) return s;
            const g = [...s],
              [c] = g.splice(t, 1);
            return (g.splice(a, 0, c ?? !1), g);
          }),
          _e((s) => {
            if (t >= s.length || a >= s.length) return s;
            const g = [...s],
              c = { up: 0, down: 0, left: 0, right: 0 },
              [b] = g.splice(t, 1);
            return (g.splice(a, 0, b ?? c), g);
          }),
          He((s) => {
            if (t >= s.length || a >= s.length) return s;
            const g = [...s],
              [c] = g.splice(t, 1);
            return (g.splice(a, 0, c ?? { w: 1, h: 1 }), g);
          }),
          O((s) => Cn(s, t, a)),
          ct((s) => Cn(s, t, a)));
      },
      [n, Cn],
    ),
    Xn = he(
      (t) => {
        !n ||
          t < 0 ||
          (Qe(null),
          D((a) => (t >= a.length ? a : a.filter((s, g) => g !== t))),
          ce((a) => a.filter((s, g) => g !== t)),
          Je((a) => a.filter((s, g) => g !== t)),
          T((a) => a.filter((s, g) => g !== t)),
          _e((a) => a.filter((s, g) => g !== t)),
          He((a) => a.filter((s, g) => g !== t)));
      },
      [n],
    ),
    Yn = he(
      (t) => {
        if (!n) return;
        Qe(null);
        const a = (s) => Math.floor(s / v) === t;
        (D((s) => s.filter((g, c) => !a(c))),
          ce((s) => s.filter((g, c) => !a(c))),
          Je((s) => s.filter((g, c) => !a(c))),
          T((s) => s.filter((g, c) => !a(c))),
          _e((s) => s.filter((g, c) => !a(c))),
          He((s) => s.filter((g, c) => !a(c))));
      },
      [n, v],
    ),
    Zo = he(
      (t) => {
        const a = Math.max(1, Math.min(64, Math.floor(Number(t) || 1))),
          s = d.length;
        (A(a), R(Math.max(1, Math.ceil(s / a))), Le === "transparent" && Tn(a));
      },
      [d.length, Le],
    ),
    Jo = he(async () => {
      if (!(!n || d.length === 0)) {
        jn(!0);
        try {
          const t =
              me[0] ??
              (await (async () => {
                const s = await it(d[0]);
                return { w: s.naturalWidth, h: s.naturalHeight };
              })()),
            a = await Ia(t.w, t.h);
          (($e.current = me.length === d.length ? [...me, t] : null),
            D((s) => [...s, a]),
            ce((s) => [...s, { dx: 0, dy: 0 }]),
            Je((s) => [...s, je()]),
            T((s) => [...s, !0]),
            _e((s) => [...s, { up: 0, down: 0, left: 0, right: 0 }]),
            He((s) => (s.length === d.length ? [...s, t] : s)));
        } catch (t) {
          ne.error(e("imagesToSingleAddBlankFailed") + ": " + String(t));
        } finally {
          jn(!1);
        }
      }
    }, [n, d, me, e]),
    Xt = he(async () => {
      const t = [];
      for (let a = 0; a < d.length; a++) (await Ra(d[a])) && t.push(a);
      return t;
    }, [d]),
    Qo = he(() => {
      !n || d.length === 0 || (T(d.map(() => !0)), ne.success(e("sheetProSelectedAllFrames", { n: d.length })));
    }, [n, d, e]),
    er = he(async () => {
      if (!(!n || d.length === 0)) {
        Nt(!0);
        try {
          const t = await Xt();
          if (t.length === 0) {
            ne.info(e("sheetProNoBlankFrames"));
            return;
          }
          const a = new Set(t);
          (T((s) => d.map((g, c) => (a.has(c) ? !1 : !!s[c]))),
            ne.success(e("sheetProExcludedBlankFrames", { n: t.length })));
        } catch (t) {
          ne.error(e("sheetProBlankScanFailed") + ": " + String(t));
        } finally {
          Nt(!1);
        }
      }
    }, [Xt, d, n, e]),
    tr = he(() => {
      if (!n || dt || ht || Ot || Ut) return;
      const t = d.map((g, c) => !!_[c]),
        a = t.filter((g) => !g).length;
      if (a === 0) return;
      const s = (g) => g.filter((c, b) => t[b]);
      (($e.current = me.length === d.length ? s(me) : null),
        Qe(null),
        D((g) => s(g)),
        ce((g) => s(g)),
        Je((g) => s(g)),
        T(t.filter(Boolean)),
        _e((g) => s(g)),
        He((g) => s(g)),
        O(0),
        ct(0),
        fe(!1),
        Te([]),
        a === d.length && (le(null), Rt(null), R(1)),
        ne.success(e("sheetProDeletedUnselectedFrames", { n: a })));
    }, [n, dt, ht, Ot, Ut, d, _, me, e]),
    nr = he(async () => {
      if (!(!n || d.length === 0)) {
        Nt(!0);
        try {
          const t = await Xt();
          if (t.length === 0) {
            ne.info(e("sheetProNoBlankFrames"));
            return;
          }
          const a = new Set(t),
            s = d.map((c, b) => !a.has(b)),
            g = (c) => c.filter((b, E) => s[E]);
          (($e.current = me.length === d.length ? g(me) : null),
            Qe(null),
            D((c) => g(c)),
            ce((c) => g(c)),
            Je((c) => g(c)),
            T((c) => g(c)),
            _e((c) => g(c)),
            He((c) => g(c)),
            O(0),
            ct(0),
            fe(!1),
            Te([]),
            s.every((c) => !c) && (le(null), Rt(null), R(1)),
            ne.success(e("sheetProDeletedBlankFrames", { n: t.length })));
        } catch (t) {
          ne.error(e("sheetProBlankScanFailed") + ": " + String(t));
        } finally {
          Nt(!1);
        }
      }
    }, [Xt, d, n, me, e]),
    or = he(async () => {
      if (!(!n || d.length === 0)) {
        Wn(!0);
        try {
          const t = [];
          for (const b of d) t.push(await Pa(b));
          const a = ua(t).flatMap((b) => b.slice(1));
          if (a.length === 0) {
            ne.info(e("sheetProNoDuplicateFrames"));
            return;
          }
          const s = new Set(a),
            g = d.map((b, E) => !s.has(E)),
            c = (b) => b.filter((E, j) => g[j]);
          (($e.current = me.length === d.length ? c(me) : null),
            Qe(null),
            D((b) => c(b)),
            ce((b) => c(b)),
            Je((b) => c(b)),
            T((b) => c(b)),
            _e((b) => c(b)),
            He((b) => c(b)),
            O(0),
            ct(0),
            fe(!1),
            Te([]),
            ne.success(e("sheetProDeletedDuplicateFrames", { n: a.length })));
        } catch (t) {
          ne.error(e("sheetProDuplicateScanFailed") + ": " + String(t));
        } finally {
          Wn(!1);
        }
      }
    }, [d, n, me, e]),
    rr = he(async () => {
      if (!(!n || Le !== "whole" || !ke)) {
        Hn(!0);
        try {
          const t = await it(ke),
            a = document.createElement("canvas");
          ((a.width = t.naturalWidth), (a.height = t.naturalHeight));
          const s = a.getContext("2d");
          if (!s) throw new Error("canvas");
          s.drawImage(t, 0, 0);
          const g = ka(s.getImageData(0, 0, a.width, a.height));
          if (!g) {
            ne.warning(e("sheetProAutoDetectGridFailed"));
            return;
          }
          (f(g.cols),
            P(g.rows),
            A(g.cols),
            R(g.rows),
            (et.current = ""),
            ne.success(e("sheetProAutoDetectGridSuccess", { cols: g.cols, rows: g.rows })));
        } catch (t) {
          ne.error(e("sheetProAutoDetectGridFailed") + ": " + String(t));
        } finally {
          Hn(!1);
        }
      }
    }, [n, Le, ke, e]),
    ar = Ze(() => {
      const t = (b) => {
          T((E) => {
            const j = [...E];
            return ((j[b] = !j[b]), j);
          });
        },
        a = (b) => {
          for (let E = 0; E < Ce; E++) if (!_[b * Ce + E]) return !1;
          return !0;
        },
        s = (b) => {
          for (let E = 0; E < Ge; E++) if (!_[E * Ce + b]) return !1;
          return !0;
        },
        g = (b) => {
          const E = Math.max(0, Math.min(b, Ge - 1)),
            j = a(E);
          T((Y) => {
            const L = [...Y];
            for (let H = 0; H < Ce; H++) L[E * Ce + H] = !j;
            return L;
          });
        },
        c = (b) => {
          const E = Math.max(0, Math.min(b, Ce - 1)),
            j = s(E);
          T((Y) => {
            const L = [...Y];
            for (let H = 0; H < Ge; H++) L[H * Ce + E] = !j;
            return L;
          });
        };
      return k("div", {
        className: "sprite-adjust-grid sprite-adjust-grid-with-headers",
        style: {
          display: "grid",
          gridTemplateColumns: `22px repeat(${Ce}, minmax(${Rn}px, 1fr))`,
          gridTemplateRows: `22px repeat(${Ge}, minmax(${Rn}px, 1fr))`,
          gap: 8,
          overflow: "auto",
          maxHeight: tt ? 720 : void 0,
          alignItems: "stretch",
          justifyItems: "stretch",
        },
        children: [
          r("div", { className: "sprite-adjust-corner" }, "corner"),
          Array.from({ length: Ce }, (b, E) =>
            r(
              "div",
              {
                className: "sprite-adjust-header-cell",
                children: r(at, { checked: s(E), onChange: () => c(E), title: e("spriteAdjustSelectCol") }),
              },
              `col-wrap-${E}`,
            ),
          ),
          Array.from({ length: Ge }, (b, E) => [
            r(
              "div",
              {
                className: "sprite-adjust-header-cell",
                children: r(at, { checked: a(E), onChange: () => g(E), title: e("spriteAdjustSelectRow") }),
              },
              `row-wrap-${E}`,
            ),
            ...Array.from({ length: Ce }, (j, Y) => {
              const L = E * Ce + Y,
                H = L < d.length,
                B = E * Ce < d.length;
              return r(
                "div",
                {
                  className: "sprite-adjust-cell",
                  style: {
                    position: "relative",
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    maxHeight: "100%",
                    minHeight: 0,
                    aspectRatio: "1",
                    border:
                      H && _[L] ? "2px solid #b55233" : Wt === L ? "2px dashed #b55233" : "1px solid rgba(0,0,0,0.1)",
                    borderRadius: 6,
                    overflow: "hidden",
                    background: H
                      ? "#e4dbcf"
                      : "repeating-conic-gradient(#d4cbbf 0% 25%, #e8dfd2 0% 50%) 50% / 12px 12px",
                    boxSizing: "border-box",
                    opacity: n && H && Wt === L ? 0.65 : 1,
                  },
                  onDragOver:
                    n && H
                      ? (z) => {
                          (z.preventDefault(), z.stopPropagation(), (z.dataTransfer.dropEffect = "move"));
                        }
                      : void 0,
                  onDrop:
                    n && H
                      ? (z) => {
                          (z.preventDefault(), z.stopPropagation());
                          const W = Wt;
                          W === null || W === L || Gn(W, L);
                        }
                      : void 0,
                  children: H
                    ? k(bt, {
                        children: [
                          r(at, {
                            checked: !!_[L],
                            onChange: () => t(L),
                            style: { position: "absolute", top: 2, left: 2, zIndex: 1 },
                          }),
                          n &&
                            k(bt, {
                              children: [
                                r("span", {
                                  draggable: d.length > 1,
                                  onDragStart: (z) => {
                                    d.length <= 1 ||
                                      (z.stopPropagation(),
                                      (z.dataTransfer.effectAllowed = "move"),
                                      z.dataTransfer.setData("text/plain", String(L)),
                                      Qe(L));
                                  },
                                  onDragEnd: () => Qe(null),
                                  style: {
                                    position: "absolute",
                                    top: 2,
                                    left: 22,
                                    width: 18,
                                    height: 18,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "rgba(0,0,0,0.5)",
                                    cursor: d.length <= 1 ? "not-allowed" : "grab",
                                    background: "rgba(255,255,255,0.85)",
                                    borderRadius: 2,
                                    zIndex: 2,
                                  },
                                  children: r(dr, { style: { fontSize: 12 } }),
                                }),
                                r(Ie, {
                                  type: "primary",
                                  danger: !0,
                                  size: "small",
                                  icon: r(Dt, {}),
                                  disabled: d.length <= 1,
                                  onClick: (z) => {
                                    (z.stopPropagation(), Xn(L));
                                  },
                                  style: {
                                    position: "absolute",
                                    top: 2,
                                    right: 32,
                                    width: 18,
                                    height: 18,
                                    minWidth: 18,
                                    padding: 0,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    opacity: 0.92,
                                    fontSize: 10,
                                    zIndex: 2,
                                  },
                                }),
                                Y === 0 &&
                                  B &&
                                  r(Kn, {
                                    title: e("imagesToSingleDeleteRow"),
                                    children: r(Ie, {
                                      type: "primary",
                                      danger: !0,
                                      size: "small",
                                      icon: r(Dt, {}),
                                      onClick: (z) => {
                                        (z.stopPropagation(), Yn(E));
                                      },
                                      style: {
                                        position: "absolute",
                                        bottom: 2,
                                        left: 2,
                                        width: 18,
                                        height: 18,
                                        minWidth: 18,
                                        padding: 0,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        opacity: 0.92,
                                        fontSize: 10,
                                        zIndex: 2,
                                      },
                                    }),
                                  }),
                              ],
                            }),
                          r("div", {
                            style: {
                              flex: 1,
                              minWidth: 0,
                              minHeight: 0,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              overflow: "hidden",
                            },
                            children: r(kn, {
                              src: d[L],
                              dx: ee[L]?.dx ?? 0,
                              dy: ee[L]?.dy ?? 0,
                              crop: Be[L],
                              ...(wt ? { layoutCellW: nt, layoutCellH: ot } : {}),
                              style: { width: "100%", height: "100%", objectFit: "contain" },
                            }),
                          }),
                          k("div", {
                            style: {
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "center",
                              gap: 2,
                              padding: 2,
                              flexShrink: 0,
                            },
                            children: [
                              r("button", {
                                type: "button",
                                onClick: (z) => {
                                  (z.stopPropagation(), ze(L, { dy: -1 }, "up"));
                                },
                                title: e("spriteAdjustShiftUp"),
                                style: st,
                                children:
                                  (Pe[L]?.up ?? 0) === 0 ? r(Vn, { style: { fontSize: 10 } }) : (Pe[L]?.up ?? 0),
                              }),
                              r("button", {
                                type: "button",
                                onClick: (z) => {
                                  (z.stopPropagation(), ze(L, { dy: 1 }, "down"));
                                },
                                title: e("spriteAdjustShiftDown"),
                                style: st,
                                children:
                                  (Pe[L]?.down ?? 0) === 0 ? r(qn, { style: { fontSize: 10 } }) : (Pe[L]?.down ?? 0),
                              }),
                              r("button", {
                                type: "button",
                                onClick: (z) => {
                                  (z.stopPropagation(), ze(L, { dx: -1 }, "left"));
                                },
                                title: e("spriteAdjustShiftLeft"),
                                style: st,
                                children:
                                  (Pe[L]?.left ?? 0) === 0 ? r(Zn, { style: { fontSize: 10 } }) : (Pe[L]?.left ?? 0),
                              }),
                              r("button", {
                                type: "button",
                                onClick: (z) => {
                                  (z.stopPropagation(), ze(L, { dx: 1 }, "right"));
                                },
                                title: e("spriteAdjustShiftRight"),
                                style: st,
                                children:
                                  (Pe[L]?.right ?? 0) === 0 ? r(Jn, { style: { fontSize: 10 } }) : (Pe[L]?.right ?? 0),
                              }),
                            ],
                          }),
                        ],
                      })
                    : null,
                },
                L,
              );
            }),
          ]),
        ],
      });
    }, [Ce, Ge, Rn, tt, d, _, Wt, n, ee, Be, wt, nt, ot, Pe, e, Gn, Xn, Yn, ze]);
  return r("div", {
    className: "sprite-adjust-module",
    children: k(se, {
      direction: "vertical",
      size: "large",
      style: { width: "100%" },
      children: [
        r($, { type: "secondary", children: e("spriteAdjustHint") }),
        r(fa, {
          onStashDrop: (t) => l(t),
          maxSizeMB: ya,
          children: k(xa, {
            accept: wa.join(","),
            maxCount: 1,
            fileList: o ? [{ uid: "1", name: o.name }] : [],
            beforeUpload: (t) => (l(t), !1),
            onRemove: () => l(null),
            children: [
              r("p", { className: "ant-upload-text", children: e("imageUploadHint") }),
              r("p", { className: "ant-upload-hint", children: e("imageFormats") }),
            ],
          }),
        }),
        o &&
          h &&
          n &&
          k("div", {
            style: { display: "flex", alignItems: "flex-start", gap: 12, flexWrap: "wrap" },
            children: [
              r($, {
                type: "secondary",
                style: { fontSize: 12, alignSelf: "center" },
                children: e("sheetProUploadThumbCaption"),
              }),
              k("div", {
                style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 6 },
                children: [
                  r("div", {
                    style: {
                      width: 96,
                      height: 96,
                      borderRadius: 8,
                      border: "1px solid rgba(154,139,120,0.6)",
                      background: "repeating-conic-gradient(#c9bfb0 0% 25%, #e4dbcf 0% 50%) 50% / 12px 12px",
                      overflow: "hidden",
                      flexShrink: 0,
                      boxSizing: "border-box",
                    },
                    children: r("img", {
                      src: ke ?? h,
                      alt: "",
                      style: {
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        display: "block",
                        imageRendering: "pixelated",
                      },
                    }),
                  }),
                  mn &&
                    r($, {
                      type: "secondary",
                      style: { fontSize: 12, textAlign: "center", whiteSpace: "nowrap" },
                      children: e("sheetProUploadThumbSize", { w: mn.w, h: mn.h }),
                    }),
                ],
              }),
              Ue &&
                !ft(Oe) &&
                lt &&
                r($, { type: "secondary", style: { fontSize: 11, alignSelf: "center" }, children: e("sheetPreBusy") }),
            ],
          }),
        o &&
          h &&
          k(bt, {
            children: [
              n &&
                k(se, {
                  direction: "vertical",
                  size: 12,
                  style: { width: "100%" },
                  children: [
                    r($, {
                      type: "secondary",
                      style: { maxWidth: 720, lineHeight: 1.65 },
                      children: e("sheetProWorkflowHint"),
                    }),
                    r("div", {
                      style: {
                        border: "1px solid rgba(154,139,120,0.35)",
                        borderRadius: 8,
                        padding: 12,
                        background: "rgba(228,219,207,0.35)",
                      },
                      children: k(se, {
                        direction: "vertical",
                        size: 10,
                        style: { width: "100%" },
                        children: [
                          k(se, {
                            wrap: !0,
                            align: "center",
                            children: [
                              r(ur, { checked: Ue, onChange: mo }),
                              r($, { strong: !0, children: e("sheetPreTitle") }),
                              Ue &&
                                lt &&
                                r($, { type: "secondary", style: { fontSize: 12 }, children: e("sheetPreBusy") }),
                            ],
                          }),
                          r($, {
                            type: "secondary",
                            style: { fontSize: 12, display: "block", maxWidth: 720, lineHeight: 1.6 },
                            children: e("sheetPreHint"),
                          }),
                          Ue &&
                            k(se, {
                              direction: "vertical",
                              size: 8,
                              style: { width: "100%" },
                              children: [
                                r(at, {
                                  checked: tn,
                                  onChange: (t) => xo(t.target.checked),
                                  children: e("sheetPreWatermark"),
                                }),
                                k(se, {
                                  wrap: !0,
                                  align: "center",
                                  children: [
                                    r(at, {
                                      checked: pt,
                                      onChange: (t) => wo(t.target.checked),
                                      children: e("sheetPreResize"),
                                    }),
                                    r(ue, {
                                      min: 1,
                                      max: 8192,
                                      disabled: !pt,
                                      value: nn,
                                      onChange: (t) => yo(t ?? 256),
                                      style: { width: 72 },
                                      addonBefore: e("sheetPreResizeW"),
                                    }),
                                    r(ue, {
                                      min: 1,
                                      max: 8192,
                                      disabled: !pt,
                                      value: on,
                                      onChange: (t) => bo(t ?? 256),
                                      style: { width: 72 },
                                      addonBefore: e("sheetPreResizeH"),
                                    }),
                                    r(at, {
                                      disabled: !pt,
                                      checked: rn,
                                      onChange: (t) => Mo(t.target.checked),
                                      children: e("sheetPreResizeKeepAspect"),
                                    }),
                                  ],
                                }),
                                k("div", {
                                  children: [
                                    r($, {
                                      type: "secondary",
                                      style: { fontSize: 12, display: "block", marginBottom: 6 },
                                      children: e("sheetPreMatte"),
                                    }),
                                    k(ut.Group, {
                                      size: "small",
                                      value: Bt,
                                      onChange: (t) => vo(t.target.value),
                                      children: [
                                        r(ut.Button, { value: "none", children: e("sheetPreMatteNone") }),
                                        r(ut.Button, { value: "contiguous", children: e("sheetPreMatteContiguous") }),
                                        r(ut.Button, { value: "global", children: e("sheetPreMatteGlobal") }),
                                      ],
                                    }),
                                    Bt !== "none" &&
                                      k(se, {
                                        wrap: !0,
                                        style: { marginTop: 8 },
                                        children: [
                                          r(ue, {
                                            min: 0,
                                            max: 441,
                                            value: an,
                                            onChange: (t) => Ro(t ?? 80),
                                            style: { width: 88 },
                                            addonBefore: e("sheetPreTolerance"),
                                          }),
                                          r(ue, {
                                            min: 0,
                                            max: 64,
                                            value: sn,
                                            onChange: (t) => Po(t ?? 5),
                                            style: { width: 88 },
                                            addonBefore: e("sheetPreFeather"),
                                          }),
                                        ],
                                      }),
                                  ],
                                }),
                                r($, {
                                  type: "secondary",
                                  style: { fontSize: 12 },
                                  children: e("sheetPreCropSection"),
                                }),
                                k(se, {
                                  wrap: !0,
                                  align: "center",
                                  children: [
                                    r(ue, {
                                      min: 0,
                                      max: 4096,
                                      value: ln,
                                      onChange: (t) => Co(t ?? 0),
                                      style: { width: 72 },
                                      addonBefore: e("batchCropTop"),
                                    }),
                                    r(ue, {
                                      min: 0,
                                      max: 4096,
                                      value: cn,
                                      onChange: (t) => ko(t ?? 0),
                                      style: { width: 72 },
                                      addonBefore: e("batchCropBottom"),
                                    }),
                                    r(ue, {
                                      min: 0,
                                      max: 4096,
                                      value: dn,
                                      onChange: (t) => Io(t ?? 0),
                                      style: { width: 72 },
                                      addonBefore: e("batchCropLeft"),
                                    }),
                                    r(ue, {
                                      min: 0,
                                      max: 4096,
                                      value: hn,
                                      onChange: (t) => So(t ?? 0),
                                      style: { width: 72 },
                                      addonBefore: e("batchCropRight"),
                                    }),
                                  ],
                                }),
                                r($, { type: "secondary", style: { fontSize: 12 }, children: e("sheetPrePadSection") }),
                                k(se, {
                                  wrap: !0,
                                  align: "center",
                                  children: [
                                    r(ue, {
                                      min: 0,
                                      max: 4096,
                                      value: un,
                                      onChange: (t) => Eo(t ?? 0),
                                      style: { width: 80 },
                                      addonBefore: e("sheetPrePadTop"),
                                    }),
                                    r(ue, {
                                      min: 0,
                                      max: 4096,
                                      value: gn,
                                      onChange: (t) => Do(t ?? 0),
                                      style: { width: 80 },
                                      addonBefore: e("sheetPrePadBottom"),
                                    }),
                                    r(ue, {
                                      min: 0,
                                      max: 4096,
                                      value: pn,
                                      onChange: (t) => Ao(t ?? 0),
                                      style: { width: 80 },
                                      addonBefore: e("sheetPrePadLeft"),
                                    }),
                                    r(ue, {
                                      min: 0,
                                      max: 4096,
                                      value: fn,
                                      onChange: (t) => Lo(t ?? 0),
                                      style: { width: 80 },
                                      addonBefore: e("sheetPrePadRight"),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                        ],
                      }),
                    }),
                    k(ut.Group, {
                      value: Le,
                      onChange: (t) => Qt(t.target.value),
                      optionType: "button",
                      size: "small",
                      children: [
                        r(ut.Button, { value: "whole", children: e("sheetProInputModeWhole") }),
                        Vt,
                        r(ut.Button, { value: "transparent", children: e("sheetProInputModeTransparent") }),
                      ],
                    }),
                    r($, {
                      type: "secondary",
                      style: { fontSize: 12, display: "block", maxWidth: 720, lineHeight: 1.6 },
                      children: e("sheetProWholeVsGridHint"),
                    }),
                    Vt,
                    Le === "transparent" &&
                      k(se, {
                        wrap: !0,
                        align: "center",
                        children: [
                          k($, { type: "secondary", children: [e("sheetProTransparentLayoutCols"), ":"] }),
                          r(ue, { min: 1, max: 64, value: en, onChange: (t) => Tn(t ?? 4), style: { width: 64 } }),
                          r(Ie, {
                            type: "primary",
                            loading: Ut,
                            disabled: Ue && !ft(Oe) && (lt || !ke),
                            onClick: Bo,
                            children: e("sheetProSplitExecTransparent"),
                          }),
                        ],
                      }),
                  ],
                }),
              (!n || Le === "whole") &&
                k(se, {
                  direction: "vertical",
                  size: 4,
                  children: [
                    k(se, {
                      wrap: !0,
                      align: "center",
                      children: [
                        k($, { type: "secondary", children: [e("spriteColumns"), " N:"] }),
                        r(ue, {
                          min: 1,
                          max: 64,
                          value: n ? y : m,
                          onChange: (t) => (n ? f(t ?? 8) : x(t ?? 8)),
                          style: { width: 72 },
                        }),
                        k($, { type: "secondary", children: [e("spriteRows"), " M:"] }),
                        r(ue, {
                          min: 1,
                          max: 64,
                          value: n ? M : p,
                          onChange: (t) => (n ? P(t ?? 4) : w(t ?? 4)),
                          style: { width: 72 },
                        }),
                        n &&
                          Le === "whole" &&
                          r(Ie, {
                            icon: r(fr, {}),
                            loading: Uo,
                            disabled: !ke,
                            onClick: rr,
                            children: e("sheetProAutoDetectGrid"),
                          }),
                        n &&
                          Le === "whole" &&
                          r(gr, {
                            "aria-label": e("sheetProGridPreset"),
                            placeholder: e("sheetProGridPreset"),
                            style: { width: 170 },
                            value: y === 6 && ho.includes(M) ? M : void 0,
                            options: ho.map((t) => ({ value: t, label: `6 × ${t}` })),
                            onChange: (t) => {
                              (f(6), P(t), A(6), R(t), (et.current = ""));
                            },
                          }),
                      ],
                    }),
                    n &&
                      r($, {
                        type: "secondary",
                        style: { fontSize: 12, maxWidth: 720, lineHeight: 1.55 },
                        children: e("sheetProSplitVsLayoutHint"),
                      }),
                  ],
                }),
              n && Vt,
              d.length > 0 &&
                k(bt, {
                  children: [
                    k(se, {
                      align: "center",
                      size: 16,
                      style: { display: "flex", marginBottom: 8 },
                      children: [
                        r($, { strong: !0, children: e("spriteAdjustPreview") }),
                        n &&
                          r(at, {
                            checked: oe,
                            onChange: (t) => {
                              const a = t.target.checked;
                              (q(a), F(a ? 1 : 4));
                            },
                            children: e("sheetProHighResolutionMode"),
                          }),
                      ],
                    }),
                    n &&
                      k(se, {
                        direction: "vertical",
                        size: 4,
                        style: { marginBottom: 12 },
                        children: [
                          k(se, {
                            wrap: !0,
                            align: "center",
                            children: [
                              k($, { type: "secondary", children: [e("imagesToSingleCols"), ":"] }),
                              r(ue, { min: 1, max: 64, value: v, onChange: (t) => Zo(t ?? v), style: { width: 72 } }),
                              r(Ie, {
                                icon: r(Qn, {}),
                                onClick: Jo,
                                loading: Ot,
                                children: e("imagesToSingleAddBlank"),
                              }),
                              r(Ie, {
                                icon: r(pr, {}),
                                onClick: Qo,
                                disabled: dt || ht || d.length === 0,
                                children: e("sheetProSelectAllFrames"),
                              }),
                              r(Ie, {
                                icon: r(eo, {}),
                                onClick: er,
                                loading: dt,
                                disabled: ht || d.length === 0,
                                children: e("sheetProExcludeBlankFrames"),
                              }),
                              r(Ie, {
                                danger: !0,
                                icon: r(Dt, {}),
                                onClick: tr,
                                disabled: dt || ht || Ot || Ut || te.length === d.length,
                                children: e("sheetProDeleteUnselectedFrames"),
                              }),
                              r(Ie, {
                                danger: !0,
                                icon: r(Dt, {}),
                                onClick: nr,
                                loading: dt,
                                disabled: ht || d.length === 0,
                                children: e("sheetProDeleteBlankFrames"),
                              }),
                              r(Ie, {
                                danger: !0,
                                icon: r(Dt, {}),
                                onClick: or,
                                loading: ht,
                                disabled: dt || d.length === 0,
                                children: e("sheetProDeleteDuplicateFrames"),
                              }),
                              r($, { type: "secondary", children: e("sheetProRowsAuto", { rows: U, n: d.length }) }),
                            ],
                          }),
                          r($, {
                            type: "secondary",
                            style: { fontSize: 12 },
                            children: e("sheetProSplitPreviewManageHint"),
                          }),
                        ],
                      }),
                    ar,
                    te.length > 0 &&
                      k("div", {
                        className: "sprite-adjust-anim",
                        style: { marginTop: 24 },
                        children: [
                          n &&
                            xt &&
                            Pn &&
                            k(se, {
                              direction: "vertical",
                              size: 8,
                              style: { width: "100%", marginBottom: 12 },
                              children: [
                                r($, {
                                  type: "secondary",
                                  style: { fontSize: 12 },
                                  children: e("imagesToSingleCropHint"),
                                }),
                                k("div", {
                                  style: {
                                    display: "flex",
                                    flexWrap: "nowrap",
                                    gap: 16,
                                    alignItems: "flex-start",
                                    overflowX: "auto",
                                  },
                                  children: [
                                    k("div", {
                                      style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 8 },
                                      children: [
                                        k("div", {
                                          style: { display: "flex", alignItems: "center", gap: 8 },
                                          children: [
                                            r(Ie, {
                                              type: "text",
                                              size: "small",
                                              icon: r(mr, {}),
                                              disabled: d.length <= 1 || Gt <= 0,
                                              onClick: () => ct((t) => Math.max(0, t - 1)),
                                            }),
                                            r(
                                              pa,
                                              {
                                                imageUrl: Pn,
                                                cropTop: Ae.top,
                                                cropBottom: Ae.bottom,
                                                cropLeft: Ae.left,
                                                cropRight: Ae.right,
                                                onChange: ({ top: t, bottom: a, left: s, right: g }) =>
                                                  mt({ top: t, bottom: a, left: s, right: g }),
                                                loadingText: e("cropPreviewLoading"),
                                                allowNegative: !0,
                                              },
                                              Pn,
                                            ),
                                            r(Ie, {
                                              type: "text",
                                              size: "small",
                                              icon: r(xr, {}),
                                              disabled: d.length <= 1 || Gt >= d.length - 1,
                                              onClick: () => ct((t) => Math.min(d.length - 1, t + 1)),
                                            }),
                                          ],
                                        }),
                                        d.length > 1 &&
                                          r($, {
                                            type: "secondary",
                                            style: { fontSize: 12 },
                                            children: e("imagesToSingleCropPreviewN", {
                                              current: Gt + 1,
                                              total: d.length,
                                            }),
                                          }),
                                        (Ae.top < 0 || Ae.bottom < 0 || Ae.left < 0 || Ae.right < 0) &&
                                          r($, {
                                            type: "secondary",
                                            style: { fontSize: 12 },
                                            children: e("imagesToSingleCropNegativeHint"),
                                          }),
                                      ],
                                    }),
                                    k("div", {
                                      style: {
                                        alignSelf: "flex-start",
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 8,
                                      },
                                      children: [
                                        r("div", {
                                          style: {
                                            border: "1px solid rgba(0,0,0,0.12)",
                                            borderRadius: 6,
                                            padding: "6px 8px",
                                            background: "rgba(255,255,255,0.65)",
                                          },
                                          children: k(se, {
                                            size: 12,
                                            wrap: !0,
                                            children: [
                                              k($, {
                                                type: "secondary",
                                                style: { fontSize: 12, whiteSpace: "nowrap" },
                                                children: [e("sheetProCellRes"), ": ", nt, " × ", ot],
                                              }),
                                              k($, {
                                                type: "secondary",
                                                style: { fontSize: 12, whiteSpace: "nowrap" },
                                                children: [e("sheetProComposedRes"), ": ", _n, " × ", On],
                                              }),
                                            ],
                                          }),
                                        }),
                                        k(se, {
                                          wrap: !0,
                                          align: "center",
                                          children: [
                                            r(ue, {
                                              min: -999,
                                              value: Ae.top,
                                              onChange: (t) => mt((a) => ({ ...a, top: t ?? 0 })),
                                              style: { width: 72 },
                                              addonBefore: e("batchCropTop"),
                                            }),
                                            r(ue, {
                                              min: -999,
                                              value: Ae.bottom,
                                              onChange: (t) => mt((a) => ({ ...a, bottom: t ?? 0 })),
                                              style: { width: 72 },
                                              addonBefore: e("batchCropBottom"),
                                            }),
                                            r(ue, {
                                              min: -999,
                                              value: Ae.left,
                                              onChange: (t) => mt((a) => ({ ...a, left: t ?? 0 })),
                                              style: { width: 72 },
                                              addonBefore: e("batchCropLeft"),
                                            }),
                                            r(ue, {
                                              min: -999,
                                              value: Ae.right,
                                              onChange: (t) => mt((a) => ({ ...a, right: t ?? 0 })),
                                              style: { width: 72 },
                                              addonBefore: e("batchCropRight"),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          k("div", {
                            style: { display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" },
                            children: [
                              k("div", {
                                style: { display: "flex", flexDirection: "row", alignItems: "stretch", gap: 8 },
                                children: [
                                  k("div", {
                                    ref: Ht,
                                    className: "sprite-adjust-anim-display",
                                    title: e("spriteAdjustPreviewWheelHint"),
                                    style: {
                                      padding: 16,
                                      background:
                                        Me === "checkered"
                                          ? "repeating-conic-gradient(#c9bfb0 0% 25%, #e4dbcf 0% 50%) 50% / 16px 16px"
                                          : Re,
                                      borderRadius: 8,
                                      border: "1px solid #9a8b78",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      width: "100%",
                                      maxWidth: tt ? 680 : 480,
                                      minHeight: tt ? 360 : 240,
                                      maxHeight: tt ? 680 : void 0,
                                      overflow: "auto",
                                      position: "relative",
                                      cursor: Ee ? "crosshair" : void 0,
                                    },
                                    onMouseEnter: () => zt(!0),
                                    onMouseLeave: () => {
                                      (zt(!1), Dn(null));
                                    },
                                    onMouseMove: (t) => {
                                      if (!Ee || !Ht.current) return;
                                      const a = Ht.current.getBoundingClientRect();
                                      Dn({ x: t.clientX - a.left, y: t.clientY - a.top });
                                    },
                                    onClick: Go,
                                    children: [
                                      $t &&
                                        r("div", {
                                          style: {
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            minWidth: "100%",
                                            minHeight: "100%",
                                          },
                                          children: k("div", {
                                            style: {
                                              position: "relative",
                                              display: "inline-block",
                                              width: qe?.dispW,
                                              height: qe?.dispH,
                                              border: "1px solid rgba(154,139,120,0.9)",
                                              boxSizing: "border-box",
                                            },
                                            children: [
                                              Z &&
                                                [
                                                  {
                                                    key: "previous",
                                                    idx: Wo,
                                                    filter:
                                                      "brightness(0) saturate(100%) invert(21%) sepia(93%) saturate(4304%) hue-rotate(350deg) brightness(95%) contrast(92%)",
                                                  },
                                                  {
                                                    key: "next",
                                                    idx: Ho,
                                                    filter:
                                                      "brightness(0) saturate(100%) invert(42%) sepia(96%) saturate(1812%) hue-rotate(183deg) brightness(94%) contrast(96%)",
                                                  },
                                                ].map((t) =>
                                                  t.idx == null
                                                    ? null
                                                    : r(
                                                        kn,
                                                        {
                                                          src: d[t.idx],
                                                          dx: ee[t.idx]?.dx ?? 0,
                                                          dy: ee[t.idx]?.dy ?? 0,
                                                          crop: Be[t.idx],
                                                          ...(wt ? { layoutCellW: nt, layoutCellH: ot } : {}),
                                                          displayWidth: qe?.dispW,
                                                          displayHeight: qe?.dispH,
                                                          style: {
                                                            display: "block",
                                                            position: "absolute",
                                                            inset: 0,
                                                            zIndex: t.key === "previous" ? 1 : 2,
                                                            opacity: 0.32,
                                                            filter: t.filter,
                                                            pointerEvents: "none",
                                                          },
                                                        },
                                                        t.key,
                                                      ),
                                                ),
                                              r(kn, {
                                                ref: bn,
                                                src: $t,
                                                dx: ee[ge]?.dx ?? 0,
                                                dy: ee[ge]?.dy ?? 0,
                                                crop: Be[ge],
                                                ...(wt ? { layoutCellW: nt, layoutCellH: ot } : {}),
                                                displayWidth: qe?.dispW,
                                                displayHeight: qe?.dispH,
                                                onSize: Xo,
                                                onContentSize: Yo,
                                                style: { display: "block", position: "relative", zIndex: 3 },
                                              }),
                                              qe &&
                                                r("div", {
                                                  role: "presentation",
                                                  "aria-hidden": !0,
                                                  style: {
                                                    position: "absolute",
                                                    inset: 0,
                                                    backgroundImage: `
                                    linear-gradient(to right, rgba(0,0,0,0.06) 1px, transparent 1px),
                                    linear-gradient(to bottom, rgba(0,0,0,0.06) 1px, transparent 1px)
                                  `,
                                                    backgroundSize: `${qe.gridStep}px ${qe.gridStep}px`,
                                                    backgroundPosition: "0 0",
                                                    pointerEvents: "none",
                                                    zIndex: 4,
                                                  },
                                                }),
                                              X &&
                                                k(bt, {
                                                  children: [
                                                    r("div", {
                                                      style: {
                                                        position: "absolute",
                                                        left: 0,
                                                        right: 0,
                                                        top: "50%",
                                                        height: 1,
                                                        background: "rgba(181,82,51,0.75)",
                                                        transform: "translateY(-50%)",
                                                        pointerEvents: "none",
                                                        zIndex: 5,
                                                      },
                                                    }),
                                                    r("div", {
                                                      style: {
                                                        position: "absolute",
                                                        left: "50%",
                                                        top: 0,
                                                        bottom: 0,
                                                        width: 1,
                                                        background: "rgba(181,82,51,0.75)",
                                                        transform: "translateX(-50%)",
                                                        pointerEvents: "none",
                                                        zIndex: 5,
                                                      },
                                                    }),
                                                  ],
                                                }),
                                              Oo.map((t) =>
                                                r(
                                                  "div",
                                                  {
                                                    style: {
                                                      position: "absolute",
                                                      left: t.left,
                                                      top: t.top,
                                                      width: t.width,
                                                      height: t.height,
                                                      backgroundColor: "rgba(181,82,51,0.35)",
                                                      border: "2px solid #b55233",
                                                      boxSizing: "border-box",
                                                      pointerEvents: "none",
                                                      zIndex: 6,
                                                    },
                                                  },
                                                  t.key,
                                                ),
                                              ),
                                            ],
                                          }),
                                        }),
                                      Ee &&
                                        Zt &&
                                        Mt &&
                                        X &&
                                        r("div", {
                                          style: {
                                            position: "absolute",
                                            left: Mt.x - (De * Xe) / 2,
                                            top: Mt.y - (De * Xe) / 2,
                                            width: De * Xe,
                                            height: De * Xe,
                                            border: "2px solid #b55233",
                                            borderRadius: 2,
                                            pointerEvents: "none",
                                            boxSizing: "border-box",
                                          },
                                        }),
                                    ],
                                  }),
                                  k("div", {
                                    style: {
                                      display: "flex",
                                      flexDirection: "column",
                                      justifyContent: "center",
                                      gap: 2,
                                      padding: 2,
                                      flexShrink: 0,
                                    },
                                    children: [
                                      X &&
                                        r("div", {
                                          style: {
                                            marginBottom: 6,
                                            padding: "6px 8px",
                                            border: "1px solid rgba(0,0,0,0.12)",
                                            borderRadius: 6,
                                            background: "rgba(255,255,255,0.72)",
                                            maxWidth: 220,
                                            lineHeight: 1.35,
                                          },
                                          children: r($, {
                                            type: "secondary",
                                            style: { fontSize: 11 },
                                            children:
                                              n && xt && wn
                                                ? `${e("sheetProFrameContentRes")}: ${wn.w}×${wn.h} · ${e("sheetProCellRes")}: ${X.w}×${X.h} · ${e("sheetProComposedRes")}: ${_n}×${On}`
                                                : `${X.w} × ${X.h}`,
                                          }),
                                        }),
                                      r("button", {
                                        type: "button",
                                        onClick: (t) => {
                                          (t.stopPropagation(), ze(ge, { dy: -1 }, "up"));
                                        },
                                        title: e("spriteAdjustShiftUp"),
                                        style: st,
                                        children:
                                          (Pe[ge]?.up ?? 0) === 0
                                            ? r(Vn, { style: { fontSize: 10 } })
                                            : (Pe[ge]?.up ?? 0),
                                      }),
                                      r("button", {
                                        type: "button",
                                        onClick: (t) => {
                                          (t.stopPropagation(), ze(ge, { dy: 1 }, "down"));
                                        },
                                        title: e("spriteAdjustShiftDown"),
                                        style: st,
                                        children:
                                          (Pe[ge]?.down ?? 0) === 0
                                            ? r(qn, { style: { fontSize: 10 } })
                                            : (Pe[ge]?.down ?? 0),
                                      }),
                                      r("button", {
                                        type: "button",
                                        onClick: (t) => {
                                          (t.stopPropagation(), ze(ge, { dx: -1 }, "left"));
                                        },
                                        title: e("spriteAdjustShiftLeft"),
                                        style: st,
                                        children:
                                          (Pe[ge]?.left ?? 0) === 0
                                            ? r(Zn, { style: { fontSize: 10 } })
                                            : (Pe[ge]?.left ?? 0),
                                      }),
                                      r("button", {
                                        type: "button",
                                        onClick: (t) => {
                                          (t.stopPropagation(), ze(ge, { dx: 1 }, "right"));
                                        },
                                        title: e("spriteAdjustShiftRight"),
                                        style: st,
                                        children:
                                          (Pe[ge]?.right ?? 0) === 0
                                            ? r(Jn, { style: { fontSize: 10 } })
                                            : (Pe[ge]?.right ?? 0),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              k("div", {
                                style: {
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: 12,
                                  minWidth: 260,
                                  maxWidth: 320,
                                },
                                children: [
                                  k(se, {
                                    wrap: !0,
                                    size: [10, 6],
                                    align: "center",
                                    children: [
                                      r(Kn, {
                                        title: e("spriteAdjustOnionSkinHint"),
                                        children: r(at, {
                                          checked: Z,
                                          disabled: te.length < 2,
                                          onChange: (t) => J(t.target.checked),
                                          children: e("spriteAdjustOnionSkin"),
                                        }),
                                      }),
                                      r($, {
                                        style: { color: "#cf1322", fontSize: 12, fontWeight: 600 },
                                        children: e("spriteAdjustOnionPrevious"),
                                      }),
                                      r($, {
                                        style: { color: "#1677ff", fontSize: 12, fontWeight: 600 },
                                        children: e("spriteAdjustOnionNext"),
                                      }),
                                    ],
                                  }),
                                  k(se, {
                                    wrap: !0,
                                    align: "center",
                                    size: [8, 8],
                                    children: [
                                      r(wr, {
                                        min: 0.25,
                                        max: 4,
                                        step: 0.25,
                                        value: N,
                                        onChange: pe,
                                        style: { width: 120 },
                                        tooltip: { formatter: (t) => `${t}×` },
                                      }),
                                      k($, { type: "secondary", style: { fontSize: 12 }, children: [N, "×"] }),
                                      k("span", {
                                        style: {
                                          display: "inline-flex",
                                          alignItems: "center",
                                          gap: 6,
                                          flexWrap: "nowrap",
                                        },
                                        children: [
                                          r("button", {
                                            type: "button",
                                            onClick: () => I((t) => !t),
                                            style: {
                                              padding: "6px 16px",
                                              border: "1px solid #9a8b78",
                                              borderRadius: 4,
                                              background: G ? "#b55233" : "#e4dbcf",
                                              color: G ? "#fff" : "#3d3428",
                                              cursor: "pointer",
                                              fontSize: 13,
                                              fontWeight: 500,
                                              whiteSpace: "nowrap",
                                            },
                                            children: e(G ? "pause" : "play"),
                                          }),
                                          r("button", {
                                            type: "button",
                                            title: e("prevFrame"),
                                            onClick: () =>
                                              O((t) => (te.length > 0 ? (t - 1 + te.length) % te.length : 0)),
                                            style: {
                                              padding: "6px 10px",
                                              border: "1px solid #9a8b78",
                                              borderRadius: 4,
                                              background: "#e4dbcf",
                                              color: "#3d3428",
                                              cursor: "pointer",
                                              fontSize: 13,
                                              flex: "0 0 auto",
                                            },
                                            children: r(yr, {}),
                                          }),
                                          r("button", {
                                            type: "button",
                                            title: e("nextFrame"),
                                            onClick: () => O((t) => (t + 1) % te.length),
                                            style: {
                                              padding: "6px 10px",
                                              border: "1px solid #9a8b78",
                                              borderRadius: 4,
                                              background: "#e4dbcf",
                                              color: "#3d3428",
                                              cursor: "pointer",
                                              fontSize: 13,
                                              flex: "0 0 auto",
                                            },
                                            children: r(br, {}),
                                          }),
                                        ],
                                      }),
                                      k("span", {
                                        style: { display: "inline-flex", alignItems: "center", gap: 4 },
                                        children: [
                                          r("button", {
                                            type: "button",
                                            title: e("spriteAdjustPreviewZoomOut"),
                                            onClick: () => F((t) => Math.max(1, t - 1)),
                                            disabled: V <= 1,
                                            style: {
                                              padding: "4px 8px",
                                              border: "1px solid #9a8b78",
                                              borderRadius: 4,
                                              background: "#e4dbcf",
                                              color: "#3d3428",
                                              cursor: V <= 1 ? "not-allowed" : "pointer",
                                              opacity: V <= 1 ? 0.5 : 1,
                                            },
                                            children: r(eo, {}),
                                          }),
                                          k($, {
                                            type: "secondary",
                                            style: { fontSize: 12, minWidth: 32, textAlign: "center" },
                                            children: [V, "×"],
                                          }),
                                          r("button", {
                                            type: "button",
                                            title: e("spriteAdjustPreviewZoomIn"),
                                            onClick: () => F((t) => Math.min(8, t + 1)),
                                            disabled: V >= 8,
                                            style: {
                                              padding: "4px 8px",
                                              border: "1px solid #9a8b78",
                                              borderRadius: 4,
                                              background: "#e4dbcf",
                                              color: "#3d3428",
                                              cursor: V >= 8 ? "not-allowed" : "pointer",
                                              opacity: V >= 8 ? 0.5 : 1,
                                            },
                                            children: r(Qn, {}),
                                          }),
                                        ],
                                      }),
                                      k("span", {
                                        style: { display: "inline-flex", alignItems: "center", gap: 8 },
                                        children: [
                                          k($, {
                                            type: "secondary",
                                            style: { fontSize: 12 },
                                            children: [e("spriteAdjustPreviewBg"), ":"],
                                          }),
                                          r(Mr, {
                                            size: "small",
                                            value: Me === "checkered" ? "checkered" : "solid",
                                            onChange: (t) => ve(t === "solid" ? Re : "checkered"),
                                            options: [
                                              { label: e("spriteAdjustPreviewBgCheckered"), value: "checkered" },
                                              { label: e("spriteAdjustPreviewBgSolid"), value: "solid" },
                                            ],
                                          }),
                                          Me === "solid" &&
                                            r(vr, {
                                              value: Re,
                                              onChange: (t, a) => Se(a ?? "#e4dbcf"),
                                              showText: !0,
                                              size: "small",
                                              presets: [
                                                {
                                                  label: "",
                                                  colors: [
                                                    "#ffffff",
                                                    "#e4dbcf",
                                                    "#c9bfb0",
                                                    "#808080",
                                                    "#404040",
                                                    "#000000",
                                                  ],
                                                },
                                              ],
                                            }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  k("div", {
                                    style: { display: "flex", alignItems: "center", gap: 8, width: "100%" },
                                    children: [
                                      r(Ie, {
                                        type: "primary",
                                        loading: go,
                                        disabled: te.length === 0,
                                        onClick: Ko,
                                        style: { flex: 1 },
                                        children: e("spriteAdjustExportGif"),
                                      }),
                                      n &&
                                        k(se, {
                                          size: 4,
                                          align: "center",
                                          children: [
                                            r($, {
                                              type: "secondary",
                                              style: { fontSize: 12, whiteSpace: "nowrap" },
                                              children: e("spriteAdjustGifExportScale"),
                                            }),
                                            r(ue, {
                                              min: 1,
                                              max: 8,
                                              value: Jt,
                                              onChange: (t) => po(Math.max(1, Math.min(8, Math.floor(Number(t) || 1)))),
                                              addonAfter: "x",
                                              style: { width: 82 },
                                            }),
                                          ],
                                        }),
                                    ],
                                  }),
                                  Ee
                                    ? k(bt, {
                                        children: [
                                          r($, {
                                            type: "secondary",
                                            style: { fontSize: 12 },
                                            children: e("spriteAdjustFixedPixelHint"),
                                          }),
                                          k("div", {
                                            children: [
                                              r($, {
                                                type: "secondary",
                                                style: { fontSize: 12, display: "block", marginBottom: 4 },
                                                children: e("spriteAdjustFixedPixelRange"),
                                              }),
                                              r(ue, {
                                                min: 1,
                                                max: 8,
                                                value: De,
                                                onChange: (t) => At(Math.max(1, Math.min(8, t ?? 1))),
                                                style: { width: 64 },
                                              }),
                                            ],
                                          }),
                                          We.length > 0 &&
                                            k(se, {
                                              direction: "vertical",
                                              size: 8,
                                              style: { width: "100%" },
                                              children: [
                                                k(se, {
                                                  children: [
                                                    r("button", {
                                                      type: "button",
                                                      disabled: Ve !== null,
                                                      onClick: No,
                                                      style: {
                                                        padding: "6px 14px",
                                                        border: "1px solid #9a8b78",
                                                        borderRadius: 4,
                                                        background: "#b55233",
                                                        color: "#fff",
                                                        cursor: Ve !== null ? "not-allowed" : "pointer",
                                                        fontSize: 13,
                                                        fontWeight: 500,
                                                        opacity: Ve !== null ? 0.7 : 1,
                                                      },
                                                      children: e(
                                                        Ve !== null
                                                          ? "spriteAdjustFixedPixelApplying"
                                                          : "spriteAdjustFixedPixelApply",
                                                      ),
                                                    }),
                                                    r("button", {
                                                      type: "button",
                                                      disabled: Ve !== null,
                                                      onClick: $o,
                                                      style: {
                                                        padding: "6px 14px",
                                                        border: "1px solid #9a8b78",
                                                        borderRadius: 4,
                                                        background: "#e4dbcf",
                                                        color: "#3d3428",
                                                        cursor: Ve !== null ? "not-allowed" : "pointer",
                                                        fontSize: 13,
                                                        opacity: Ve !== null ? 0.7 : 1,
                                                      },
                                                      children: e("spriteAdjustFixedPixelCancel"),
                                                    }),
                                                  ],
                                                }),
                                                Ve !== null && r(Rr, { percent: Ve, size: "small", status: "active" }),
                                              ],
                                            }),
                                          r("button", {
                                            type: "button",
                                            onClick: () => {
                                              (fe(!1), Te([]));
                                            },
                                            style: {
                                              padding: "6px 14px",
                                              border: "1px solid #9a8b78",
                                              borderRadius: 4,
                                              background: "#e4dbcf",
                                              color: "#3d3428",
                                              cursor: "pointer",
                                              fontSize: 12,
                                            },
                                            children: e("spriteAdjustFixedPixelExit"),
                                          }),
                                        ],
                                      })
                                    : r("button", {
                                        type: "button",
                                        disabled: G,
                                        onClick: () => {
                                          (I(!1), fe(!0));
                                        },
                                        style: {
                                          padding: "8px 16px",
                                          border: "1px solid #9a8b78",
                                          borderRadius: 4,
                                          background: "#e4dbcf",
                                          color: "#3d3428",
                                          cursor: G ? "not-allowed" : "pointer",
                                          fontSize: 13,
                                          fontWeight: 500,
                                          opacity: G ? 0.6 : 1,
                                        },
                                        children: e("spriteAdjustFixedPixel"),
                                      }),
                                  We.length > 0 &&
                                    r($, {
                                      type: "secondary",
                                      style: { fontSize: 11 },
                                      children: e("spriteAdjustFixedPixelCount", { n: We.length }),
                                    }),
                                  k($, {
                                    style: {
                                      padding: "10px 12px",
                                      border: "1px solid rgba(181,82,51,0.38)",
                                      borderRadius: 6,
                                      background: "rgba(181,82,51,0.08)",
                                      color: "#3d3428",
                                      fontSize: 13,
                                      fontWeight: 500,
                                      lineHeight: 1.65,
                                      display: "block",
                                      maxWidth: 320,
                                    },
                                    children: [
                                      e("frameAnimPreviewHintPrefix"),
                                      r("span", { style: { color: "#cf1322", fontWeight: 700 }, children: te.length }),
                                      e("frameAnimPreviewHintBetween"),
                                      r("span", {
                                        style: { color: "#cf1322", fontWeight: 700 },
                                        children: (S % te.length) + 1,
                                      }),
                                      e("frameAnimPreviewHintSuffix"),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    d.length > 0 &&
                      k("div", {
                        className: "sprite-adjust-recombine",
                        style: { marginTop: 32, paddingTop: 24, borderTop: "1px solid rgba(154,139,120,0.5)" },
                        children: [
                          r($, {
                            strong: !0,
                            style: { display: "block", marginBottom: 4 },
                            children: e("spriteAdjustRecombine"),
                          }),
                          r($, {
                            type: "secondary",
                            style: { fontSize: 12, display: "block", marginBottom: 12 },
                            children: e("spriteAdjustRecombineHint"),
                          }),
                          k(se, {
                            wrap: !0,
                            children: [
                              n && r(Ie, { onClick: Fo, children: e("roninProSheetProDownloadZip") }),
                              r("button", {
                                type: "button",
                                onClick: jo,
                                disabled: _t,
                                style: {
                                  padding: "8px 20px",
                                  border: "1px solid #9a8b78",
                                  borderRadius: 4,
                                  background: "#b55233",
                                  color: "#fff",
                                  cursor: _t ? "not-allowed" : "pointer",
                                  fontSize: 14,
                                  fontWeight: 500,
                                  opacity: _t ? 0.7 : 1,
                                },
                                children: e(_t ? "spriteAdjustRecombining" : "spriteAdjustRecombineBtn"),
                              }),
                            ],
                          }),
                          Mn &&
                            r(
                              ma,
                              {
                                allowStash: n,
                                src: Mn,
                                filename: Ct
                                  ? `recombined_${Ct.cols}x${Ct.rows}_${Ct.cellW}x${Ct.cellH}`
                                  : "recombined-sprite",
                              },
                              Mn,
                            ),
                        ],
                      }),
                  ],
                }),
            ],
          }),
      ],
    }),
  });
}
const { Text: Ea } = gt;
function _a({ initialImage: n } = {}) {
  const { t: i } = Ln();
  return k(se, {
    direction: "vertical",
    size: 16,
    style: { width: "100%" },
    children: [
      r(Ea, {
        type: "secondary",
        style: { display: "block", maxWidth: 800, lineHeight: 1.65 },
        children: i("roninProSheetProIntro"),
      }),
      r(Sa, { integratedSplit: !0, initialImage: n }),
    ],
  });
}
export { _a as default };
