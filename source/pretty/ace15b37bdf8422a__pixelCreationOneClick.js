import {
  a as C,
  e as b
} from "../f0b08b733f2f8919/chromaKey.js";
import {
  c as P,
  D as E
} from "../95181743f1f5ca37/pixelCreationEdgeCleanup.js";
import {
  D as p,
  a as M
} from "../2ffd552be7819e37/pixelCreationProcessingDefaults.js";
import {
  quantizePixelCreationCanvas as A
} from "../7c5d6dbee251c87c/pixelCreationQuantize.js";
import {
  aP as D,
  a$ as v
} from "../02b22efa3a57bd0d/creation-core.js";
import "../ae4ad8b07dd9f131/vendor-palette.js";
import "../8d6aa5e6289fd276/shared-runtime.js";
import "../5f91c019e07b96ed/vendor-gif-decoder.js";
import "../5095760aa7cb5981/vendor-gif-encoder.js";
import "../78079857a09f8701/preload-runtime.js";

function T(c, t) {
  const h = c.getContext("2d", {
    willReadFrequently: !0
  });
  if (!h || t.columns * t.frameWidth !== c.width || t.rows * t.frameHeight !== c.height) throw new Error("Invalid frame layout");
  const r = new Map,
    f = o => {
      const a = o.length / 4,
        n = Math.min(32, a);
      for (let m = 0; m < n; m++) {
        const e = Math.min(a - 1, Math.floor(m * a / n)) * 4;
        if (o[e + 3] < 240) continue;
        const w = o[e],
          d = o[e + 1],
          l = o[e + 2],
          g = w >> 3 << 10 | d >> 3 << 5 | l >> 3,
          s = r.get(g) ?? {
            count: 0,
            r: 0,
            g: 0,
            b: 0
          };
        s.count++, s.r += w, s.g += d, s.b += l, r.set(g, s)
      }
    };
  for (let o = 0; o < t.frameCount; o++) {
    const a = o % t.columns * t.frameWidth,
      n = Math.floor(o / t.columns) * t.frameHeight;
    f(h.getImageData(a, n, t.frameWidth, 1).data), f(h.getImageData(a, n + t.frameHeight - 1, t.frameWidth, 1).data), f(h.getImageData(a, n, 1, t.frameHeight).data), f(h.getImageData(a + t.frameWidth - 1, n, 1, t.frameHeight).data)
  }
  const i = [...r.values()].sort((o, a) => a.count - o.count)[0];
  return i ? [Math.round(i.r / i.count), Math.round(i.g / i.count), Math.round(i.b / i.count)] : null
}
let I = Promise.resolve();

function N(...c) {
  const t = I.then(() => (c[3].throwIfAborted(), L(...c)));
  return I = t.then(() => {}, () => {}), t
}
async function L(c, t, h, r, f) {
  const i = [],
    o = async a => {
      r.throwIfAborted(), f(a), await new Promise(n => setTimeout(n, 0)), r.throwIfAborted()
    };
  try {
    await o("detect");
    const a = await D(c, h, t);
    r.throwIfAborted();
    const n = await fetch(c, {
      signal: r
    });
    if (!n.ok) throw new Error("Image unavailable");
    const m = await createImageBitmap(await n.blob()),
      e = document.createElement("canvas");
    i.push(e);
    try {
      r.throwIfAborted(), e.width = m.width, e.height = m.height, e.getContext("2d").drawImage(m, 0, 0)
    } finally {
      m.close()
    }
    const w = T(e, a);
    if (await o("matte"), w) {
      const l = e.getContext("2d", {
          willReadFrequently: !0
        }),
        g = Math.max(1, Math.floor(32768 / e.width));
      for (let s = 0; s < e.height; s += g) {
        await new Promise(x => setTimeout(x, 0)), r.throwIfAborted();
        const u = l.getImageData(0, s, e.width, Math.min(g, e.height - s));
        C(u.data, w, p.tolerance, p.smoothness, p.spill), l.putImageData(u, 0, s)
      }
      b(e, Math.min(5, Math.round(p.erosion / 10)))
    }
    await o("edges");
    const d = document.createElement("canvas");
    return i.push(d), await P(e, d, a, E, r), e.width = e.height = 0, await o("quantize"), await A(d, M, r), await o("encode"), await v(d, h, r, t)
  } finally {
    for (const a of i) a.width = a.height = 0
  }
}
export {
  T as detectPixelCreationBackground, N as processPixelCreationOneClick
};