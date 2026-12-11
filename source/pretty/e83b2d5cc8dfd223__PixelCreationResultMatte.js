import {
  g as Z,
  j as P,
  f as R,
  a as M,
  B as W,
  e as I,
  a8 as U,
  U as Y,
  u as G,
  b as q,
  d as z,
  h as ee,
  F as $,
  a9 as te,
  l as ae
} from "../8d6aa5e6289fd276/shared-runtime.js";
import {
  u as ne,
  aT as re,
  ab as oe,
  a$ as ie
} from "../02b22efa3a57bd0d/creation-core.js";
import {
  c as ce,
  e as le
} from "../f0b08b733f2f8919/chromaKey.js";
import {
  D as se
} from "../2ffd552be7819e37/pixelCreationProcessingDefaults.js";
import "../5f91c019e07b96ed/vendor-gif-decoder.js";
import "../5095760aa7cb5981/vendor-gif-encoder.js";
import "../78079857a09f8701/preload-runtime.js";

function me(e, t, a, o) {
  if (!Number.isInteger(t) || !Number.isInteger(a) || t < 1 || a < 1 || e.length !== t * a * 4 || !Number.isFinite(o) || o < 40 || o > 255) throw new Error("Invalid green-screen frame.");
  const i = new Uint8ClampedArray(e.length),
    d = new Uint8Array(t * a);
  for (let s = 0; s < d.length; s++) {
    const n = s * 4;
    d[s] = e[n + 3] && e[n + 1] <= Math.max(e[n], e[n + 2]) + 3 ? 1 : 0
  }
  for (let s = 0; s < a; s++)
    for (let n = 0; n < t; n++) {
      const g = (s * t + n) * 4;
      if (!e[g + 3]) continue;
      const f = e[g],
        h = e[g + 1],
        C = e[g + 2],
        p = Math.max(f, C);
      let u = h <= p ? 1 : p / Math.max(1, h),
        y = Math.max(h, o);
      if (h > p) {
        y = h, u *= Math.max(0, Math.min(1, (p - 2) / 4));
        let m = !1;
        if (h < o * .75 && p < 40)
          for (let w = -1; w <= 1; w++)
            for (let k = -1; k <= 1; k++) n + k >= 0 && n + k < t && s + w >= 0 && s + w < a && d[(s + w) * t + n + k] && (m = !0);
        m && (u = Math.max(0, Math.min(1, 1 - (h - p) / o)), y = o)
      }
      if (Math.round(u * e[g + 3]) === 0) continue;
      const E = Math.max(u, 1 / 255);
      i[g] = Math.round(Math.max(0, Math.min(255, f / E))), i[g + 1] = Math.round(Math.max(0, Math.min(255, (h - (1 - u) * y) / E))), i[g + 2] = Math.round(Math.max(0, Math.min(255, C / E))), i[g + 3] = Math.round(u * e[g + 3])
    }
  const c = new Uint8Array(d.length),
    l = new Int32Array(d.length);
  for (let s = 0; s < d.length; s++) {
    if (c[s] || !i[s * 4 + 3]) continue;
    let n = 0,
      g = 1,
      f = 0;
    for (l[0] = s, c[s] = 1; n < g;) {
      const h = l[n++],
        C = h % t,
        p = Math.floor(h / t);
      f = Math.max(f, i[h * 4 + 3]);
      for (let u = -1; u <= 1; u++)
        for (let y = -1; y <= 1; y++) {
          const E = C + y,
            m = p + u,
            w = m * t + E;
          E >= 0 && E < t && m >= 0 && m < a && !c[w] && i[w * 4 + 3] && (c[w] = 1, l[g++] = w)
        }
    }
    if (f < 26)
      for (let h = 0; h < g; h++) i.fill(0, l[h] * 4, l[h] * 4 + 4)
  }
  return i
}

function fe(e, t, a, o) {
  if (J(t, a, o), e.length !== t * a * 4) throw new Error("Invalid pixel buffer.");
  const i = new Uint32Array(256);
  let d = 0,
    c = 0;
  for (let s = 0; s < o.frameCount; s++) {
    const n = s % o.columns * o.frameWidth,
      g = Math.floor(s / o.columns) * o.frameHeight;
    for (let f = 0; f < o.frameHeight; f += 4)
      for (const h of [0, Math.min(1, o.frameWidth - 1), Math.max(0, o.frameWidth - 2), o.frameWidth - 1]) {
        const C = ((g + f) * t + n + h) * 4;
        if (e[C + 3] < 128) continue;
        d++;
        const p = e[C + 1];
        p >= 40 && Math.max(e[C], e[C + 2]) <= p * .2 && (i[p]++, c++)
      }
  }
  if (!d || c < d / 2) throw new Error("A green background could not be detected.");
  let l = 0;
  for (let s = 0; s < 256; s++)
    if (l += i[s], l > c / 2) return s;
  throw new Error("A green background could not be detected.")
}

function J(e, t, a) {
  if (![e, t, a.columns, a.rows, a.frameWidth, a.frameHeight, a.frameCount].every(o => Number.isInteger(o) && o > 0) || e !== a.columns * a.frameWidth || t !== a.rows * a.frameHeight || a.frameCount > a.columns * a.rows) throw new Error("Invalid frame layout.")
}
async function he(e, t, a) {
  const o = e.naturalWidth,
    i = e.naturalHeight;
  J(o, i, t), a?.throwIfAborted();
  const d = document.createElement("canvas");
  d.width = o, d.height = i;
  const c = d.getContext("2d");
  if (!c) throw new Error("Canvas is unavailable.");
  c.drawImage(e, 0, 0);
  const l = c.getImageData(0, 0, o, i).data,
    s = fe(l, o, i, t);
  c.clearRect(0, 0, o, i);
  for (let n = 0; n < t.frameCount; n++) {
    a?.throwIfAborted();
    const g = n % t.columns * t.frameWidth,
      f = Math.floor(n / t.columns) * t.frameHeight,
      h = new Uint8ClampedArray(t.frameWidth * t.frameHeight * 4);
    for (let u = 0; u < t.frameHeight; u++) {
      const y = ((f + u) * o + g) * 4;
      h.set(l.subarray(y, y + t.frameWidth * 4), u * t.frameWidth * 4)
    }
    const C = me(h, t.frameWidth, t.frameHeight, s),
      p = c.createImageData(t.frameWidth, t.frameHeight);
    p.data.set(C), c.putImageData(p, g, f), await new Promise(u => setTimeout(u, 0))
  }
  return a?.throwIfAborted(), d
}
const _ = {
    model: "color",
    blackPoint: 0,
    whitePoint: 100,
    density: 1,
    despill: 0
  },
  S = e => Math.max(0, Math.min(1, e));

function K(e) {
  return {
    ..._,
    background: e,
    model: e === "black" ? "black" : "color",
    blackPoint: e === "black" ? 0 : 1,
    colorTolerance: e === "black" ? 0 : 3,
    despill: ["blue", "green", "magenta"].includes(e) ? 20 : 0
  }
}

function de(e, t, a = _) {
  const o = a.model === "black",
    i = o ? [0, 0, 0] : t.map(m => S(m / 255)),
    d = i[1] > i[0] ? i[2] > i[1] ? 2 : 1 : i[2] > i[0] ? 2 : 0,
    c = (d + 1) % 3,
    l = (d + 2) % 3,
    s = i[d] - Math.max(i[c], i[l]),
    n = S(a.blackPoint / 100),
    g = Math.max(n + .001, S(a.whitePoint / 100)),
    f = Math.max(.2, Math.min(3, a.density)),
    h = S(a.despill / 100),
    C = Math.max(0, Math.min(20, a.colorTolerance ?? 0)),
    p = Math.min(...i),
    u = Math.max(...i),
    y = [0, 1, 2].filter(m => u - p > .05 && (i[m] - p) / (u - p) > .65),
    E = [0, 1, 2].filter(m => !y.includes(m));
  for (let m = 0; m < e.length; m += 4) {
    const w = e[m + 3] / 255;
    if (!w) {
      e.fill(0, m, m + 4);
      continue
    }
    let k = 0,
      D = 0;
    if (o) k = Math.max(e[m], e[m + 1], e[m + 2]) / 255;
    else
      for (let v = 0; v < 3; v++) {
        const A = e[m + v] / 255,
          r = i[v],
          x = A < r ? (r - A) / r : A > r ? (A - r) / (1 - r) : 0;
        k = Math.max(k, x);
        const b = A < r ? (r - A - .5 / 255) / r : A > r ? (A - r - .5 / 255) / (1 - r) : 0;
        D = Math.max(D, b)
      }
    if (a.model === "smoke" && s > .05) {
      const v = (e[m + d] - Math.max(e[m + c], e[m + l])) / 255;
      k = Math.max(D, S(1 - v / s))
    }
    const B = C > 0 ? Math.max(Math.abs(e[m] - i[0] * 255), Math.abs(e[m + 1] - i[1] * 255), Math.abs(e[m + 2] - i[2] * 255)) : 0,
      H = C > 0 ? S((B - C) / C) : 1,
      j = Math.pow(S((k - n) / (g - n)), 1 / f) * w * H;
    if (Math.round(j * 255) === 0 || k === 0) {
      e.fill(0, m, m + 4);
      continue
    }
    for (let v = 0; v < 3; v++) e[m + v] = 255 * S((e[m + v] / 255 - (1 - k) * i[v]) / k);
    if (h > 0 && y.length && E.length) {
      let v = 0,
        A = 255;
      for (const b of E) v = Math.max(v, e[m + b]);
      for (const b of y) A = Math.min(A, e[m + b]);
      const r = Math.max(0, A - v),
        x = h * (a.background ? 1 - k : 1);
      for (const b of y) e[m + b] -= r * x
    }
    e[m + 3] = Math.round(j * 255)
  }
}

function ge(e, t, a) {
  const o = document.createElement("canvas");
  o.width = e.naturalWidth, o.height = e.naturalHeight;
  const i = o.getContext("2d");
  i.drawImage(e, 0, 0);
  const d = i.getImageData(0, 0, o.width, o.height);
  return de(d.data, t, a), i.putImageData(d, 0, 0), o
}
const L = {
  blue: [0, 0, 255],
  green: [0, 255, 0],
  black: [0, 0, 0],
  white: [255, 255, 255],
  magenta: [255, 0, 255]
};

function ue(e) {
  return Object.keys(L).reduce((t, a) => {
    const o = i => L[i].reduce((d, c, l) => d + (c - e[l]) ** 2, 0);
    return o(a) < o(t) ? a : t
  }, "black")
}

function Me([e, t, a], o) {
  return o === "blue" ? a > e + 30 && a > t + 20 : o === "green" ? t > e + 30 && t > a + 20 : o === "magenta" ? e > t + 25 && a > t + 25 : o === "white" ? Math.min(e, t, a) > 210 && Math.max(e, t, a) - Math.min(e, t, a) < 25 : Math.max(e, t, a) < 32
}

function pe(e, t) {
  if (t === "black") return [0, 0, 0];
  const a = Math.max(1, Math.ceil(e.length / 4 / 2e4)),
    o = new Map;
  let i = 0;
  for (let c = 0; c < e.length; c += a * 4) {
    if (e[c + 3] < 240) continue;
    i++;
    const l = [e[c], e[c + 1], e[c + 2]];
    if (!Me(l, t)) continue;
    const s = l[0] >> 3 << 10 | l[1] >> 3 << 5 | l[2] >> 3,
      n = o.get(s) ?? [];
    n.push(l), o.set(s, n)
  }
  const d = [...o.values()].sort((c, l) => l.length - c.length)[0];
  return !d || d.length < Math.max(8, i * .05) ? null : [0, 1, 2].map(c => d.map(l => l[c]).sort((l, s) => l - s)[Math.floor(d.length / 2)])
}

function Q(e, t) {
  if (t === "black") return [0, 0, 0];
  const a = document.createElement("canvas"),
    o = Math.min(1, 512 / Math.max(e.naturalWidth, e.naturalHeight));
  a.width = Math.max(1, Math.round(e.naturalWidth * o)), a.height = Math.max(1, Math.round(e.naturalHeight * o));
  const i = a.getContext("2d");
  return i.imageSmoothingEnabled = !1, i.drawImage(e, 0, 0, a.width, a.height), pe(i.getImageData(0, 0, a.width, a.height).data, t)
}

function xe({
  value: e,
  onChange: t,
  onKeyColorChange: a,
  sourceImage: o,
  disabled: i = !1,
  showHints: d = !0,
  toolbar: c,
  translate: l
}) {
  const {
    t: s
  } = Z(), n = l ?? s, g = f => {
    let h = L[f];
    try {
      h = o ? Q(o, f) ?? h : h
    } catch {}
    a?.(h), t(K(f))
  };
  return P("div", {
    children: [P(R, {
      wrap: !0,
      style: {
        marginBottom: 10
      },
      children: [c, Object.keys(L).map(f => M(W, {
        disabled: i,
        type: e.background === f ? "primary" : "default",
        "aria-pressed": e.background === f,
        onClick: () => g(f),
        children: n(`effectMatteBackground_${f}`)
      }, f)), M(W, {
        disabled: i,
        onClick: () => t({
          ...e.background ? K(e.background) : _,
          model: e.model
        }),
        children: n("effectMatteReset")
      })]
    }), d && M(I.Text, {
      type: "secondary",
      style: {
        display: "block",
        marginBottom: 10
      },
      children: n("effectMatteBackgroundHint")
    }), e.model !== "black" && M("div", {
      children: M(U, {
        disabled: i,
        value: e.model,
        onChange: f => t({
          ...e,
          model: f
        }),
        options: [{
          label: n("effectMatteColor"),
          value: "color"
        }, {
          label: n("effectMatteSmoke"),
          value: "smoke"
        }]
      })
    }), d && M(I.Text, {
      type: "secondary",
      style: {
        display: "block",
        marginTop: 8
      },
      children: n(e.model === "black" ? "effectMatteBlackScreenHint" : e.model === "color" ? "effectMatteColorHint" : "effectMatteSmokeHint")
    }), M("div", {
      style: {
        marginTop: 12,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
        gap: "12px 24px"
      },
      children: [
        ["colorTolerance", "effectMatteColorTolerance", 0, 20, 1],
        ["blackPoint", "effectMatteBlackPoint", 0, 20, .1],
        ["whitePoint", "effectMatteWhitePoint", 50, 100, 1],
        ["density", "effectMatteDensity", .2, 3, .05],
        ["despill", "effectMatteDespill", 0, 100, 1]
      ].filter(([f]) => (e.model !== "black" || !["despill", "colorTolerance"].includes(f)) && (e.background !== "white" || f !== "despill")).map(([f, h, C, p, u]) => P("div", {
        children: [P(I.Text, {
          children: [n(h), " · ", e[f] ?? 0]
        }), M(Y, {
          disabled: i,
          min: C,
          max: p,
          step: u,
          value: e[f] ?? 0,
          ariaLabelForHandle: n(h),
          onChange: y => t({
            ...e,
            [f]: y
          })
        })]
      }, f))
    })]
  })
}

function Ee({
  sequenceUrl: e,
  animationUrl: t,
  duration: a,
  backgroundColor: o,
  previewBackgroundStyle: i,
  onApply: d
}) {
  const {
    t: c
  } = ne(), [l, s] = G(null), [n, g] = G({
    color: o,
    ...se,
    mode: "chroma",
    effects: {
      ..._
    }
  }), [f, h] = G(null), [C, p] = G(!1), [u, y] = G(!1), E = q(null);
  z(() => () => E.current?.abort(), []), z(() => {
    E.current?.abort(), y(!1), s(null), h(null), p(!1);
    const r = new Image;
    return r.onload = () => s({
      image: r,
      url: e
    }), r.onerror = () => p(!0), r.src = e, () => {
      r.onload = null, r.onerror = null
    }
  }, [e]), z(() => {
    if (!l || l.url !== e) return;
    const r = new AbortController,
      x = window.setTimeout(async () => {
        try {
          const b = n.color.slice(1).match(/.{2}/g).map(F => parseInt(F, 16)),
            T = n.mode === "greenGlow" ? await he(l.image, (await re(e, a, t, r.signal)).layout, r.signal) : n.mode === "effects" ? ge(l.image, b, n.effects) : ce(l.image, b, n.tolerance, n.smoothness, n.spill);
          if (r.signal.aborted) return;
          n.mode === "chroma" && le(T, Math.min(5, Math.round(n.erosion / 10))), h({
            canvas: T,
            settings: n,
            source: l
          }), p(!1)
        } catch {
          r.signal.aborted || p(!0)
        }
      }, 160);
    return () => {
      window.clearTimeout(x), r.abort()
    }
  }, [l, n, e, a, t]);
  const m = f && f.source === l && l?.url === e ? f : null,
    w = m?.canvas,
    k = m?.settings === n && !C ? m : null,
    D = ee(r => {
      if (r) {
        if (!w) {
          r.replaceChildren();
          return
        }
        w.setAttribute("role", "img"), w.setAttribute("aria-label", c("pixelCreationCutoutResult")), Object.assign(w.style, {
          display: "block",
          width: "100%",
          height: "auto",
          imageRendering: "pixelated"
        }), r.firstChild !== w && r.replaceChildren(w)
      }
    }, [w, c]),
    B = n.mode === "effects" && n.effects.model === "black",
    H = n.mode === "greenGlow",
    j = () => {
      if (n.mode === "effects") {
        g(T => ({
          ...T,
          mode: "chroma"
        }));
        return
      }
      if (n.effects.background) {
        g(T => ({
          ...T,
          mode: "effects"
        }));
        return
      }
      let r = n.color.slice(1).match(/.{2}/g).map(T => parseInt(T, 16));
      const x = ue(r);
      try {
        l && (r = Q(l.image, x) ?? r)
      } catch {}
      const b = "#" + r.map(T => T.toString(16).padStart(2, "0")).join("");
      g(T => ({
        ...T,
        color: b,
        mode: "effects",
        effects: K(x)
      }))
    },
    v = async () => {
      if (!k || u) return;
      const r = new AbortController;
      E.current = r, y(!0);
      try {
        const x = await ie(k.canvas, a, r.signal, t);
        d(x)
      } catch {
        r.signal.aborted || p(!0)
      } finally {
        r.signal.aborted || y(!1)
      }
    }, A = P(R, {
      wrap: !0,
      children: [n.mode === "chroma" && P($, {
        children: [M(W, {
          disabled: u,
          onClick: () => g(r => ({
            ...r,
            color: "#00ff00"
          })),
          children: c("chromaGreen")
        }), M(W, {
          disabled: u,
          onClick: () => g(r => ({
            ...r,
            color: "#0000ff"
          })),
          children: c("chromaBlue")
        })]
      }), !H && P($, {
        children: [M(I.Text, {
          children: c("chromaColor")
        }), M(te, {
          disabled: u || B,
          disabledAlpha: !0,
          value: n.color,
          showText: !0,
          onChange: (r, x) => g(b => ({
            ...b,
            color: x
          }))
        })]
      }), M(W, {
        type: n.mode === "effects" ? "primary" : "default",
        "aria-pressed": n.mode === "effects",
        disabled: u,
        onClick: j,
        children: c("pixelCreationEffectMatte")
      }), M(W, {
        type: H ? "primary" : "default",
        "aria-pressed": H,
        disabled: u,
        onClick: () => g(r => ({
          ...r,
          mode: r.mode === "greenGlow" ? "chroma" : "greenGlow"
        })),
        children: c("pixelCreationGreenGlowMatte")
      })]
    });
  return P(R, {
    orientation: "vertical",
    size: 12,
    style: {
      width: "100%"
    },
    children: [n.mode === "chroma" && M(I.Text, {
      type: "secondary",
      children: c("chromaPreviewCheckHint")
    }), H && M(I.Text, {
      type: "secondary",
      children: c("pixelCreationGreenGlowHint")
    }), n.mode !== "effects" ? A : M(xe, {
      value: n.effects,
      disabled: u,
      showHints: !1,
      toolbar: A,
      sourceImage: l?.image,
      translate: c,
      onChange: r => g(x => ({
        ...x,
        effects: r
      })),
      onKeyColorChange: r => g(x => ({
        ...x,
        color: "#" + r.map(b => b.toString(16).padStart(2, "0")).join("")
      }))
    }), P("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
        gap: 16
      },
      children: [P("div", {
        children: [M(I.Text, {
          strong: !0,
          children: c(B || H ? "imgOriginalPreview" : "chromaPickHint")
        }), M("div", {
          style: {
            maxHeight: 420,
            overflow: "auto"
          },
          children: M("img", {
            src: e,
            alt: c("imgOriginalPreview"),
            style: {
              display: "block",
              width: "100%",
              height: "auto",
              imageRendering: "pixelated",
              cursor: B || H ? "default" : "crosshair"
            },
            onClick: r => {
              if (!l || l.url !== e || u || B || H) return;
              const x = l.image,
                b = r.currentTarget.getBoundingClientRect(),
                T = Math.min(x.naturalWidth - 1, Math.max(0, Math.floor((r.clientX - b.left) * x.naturalWidth / b.width))),
                F = Math.min(x.naturalHeight - 1, Math.max(0, Math.floor((r.clientY - b.top) * x.naturalHeight / b.height))),
                O = document.createElement("canvas");
              O.width = O.height = 1;
              const X = O.getContext("2d");
              X.drawImage(x, T, F, 1, 1, 0, 0, 1, 1);
              const V = "#" + [...X.getImageData(0, 0, 1, 1).data.slice(0, 3)].map(N => N.toString(16).padStart(2, "0")).join("");
              g(N => ({
                ...N,
                color: V
              }))
            }
          })
        })]
      }), P("div", {
        children: [M(I.Text, {
          strong: !0,
          children: c("imgPreview")
        }), M("div", {
          ref: D,
          style: {
            maxHeight: 420,
            minHeight: 100,
            overflow: "auto",
            background: "repeating-conic-gradient(#c9bfb0 0% 25%, #e4dbcf 0% 50%) 50% / 16px 16px",
            ...i
          }
        })]
      })]
    }), n.mode === "chroma" && M("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
        gap: "12px 24px"
      },
      children: [
        ["tolerance", "chromaTolerance", 5],
        ["smoothness", "chromaSmoothness", 5],
        ["spill", "chromaSpill", 5],
        ["erosion", "chromaErosion", 0]
      ].map(([r, x, b]) => P("div", {
        children: [P(I.Text, {
          children: [c(x), " · ", n[r]]
        }), M(Y, {
          ariaLabelForHandle: c(x),
          min: b,
          max: 100,
          value: n[r],
          disabled: u,
          onChange: T => g(F => ({
            ...F,
            [r]: T
          }))
        })]
      }, r))
    }), w && M(oe, {
      sequenceUrl: e,
      previewCanvas: w,
      animationUrl: t,
      duration: a,
      label: c("pixelCreationAnimationPreview"),
      previewBackgroundStyle: i
    }), P(R, {
      wrap: !0,
      children: [M(W, {
        type: "primary",
        disabled: !k,
        loading: u,
        onClick: () => {
          v()
        },
        children: c("pixelCreationApplyMatte")
      }), !k && !C && M(ae, {
        size: "small"
      }), C && M(I.Text, {
        type: "danger",
        role: "alert",
        children: c(H ? "pixelCreationGreenGlowFailed" : "chromaFailed")
      })]
    })]
  })
}
export {
  Ee as
  default
};