import {
  b as y,
  u as s,
  a as b
} from "../ae4ad8b07dd9f131/vendor-palette.js";
const I = 65536,
  M = 32768;

function p(t, i) {
  for (let a = 0; a < t.length; a += 4) i.binaryAlpha && (t[a + 3] = t[a + 3] > 0 && t[a + 3] >= i.threshold ? 255 : 0), t[a + 3] === 0 && t.fill(0, a, a + 3)
}
async function x(t, i, a) {
  const l = t.getContext("2d", {
    willReadFrequently: !0
  });
  if (!l || !t.width || !t.height) throw new Error("Canvas unavailable");
  const h = Math.max(1, Math.floor(M / t.width)),
    f = t.width * t.height,
    m = Math.min(I, f),
    w = new Uint8ClampedArray(m * 4),
    c = async () => {
      await new Promise(e => setTimeout(e, 0)), a?.throwIfAborted()
    };
  let u = 0;
  for (let e = 0; e < t.height; e += h) {
    await c();
    const o = l.getImageData(0, e, t.width, Math.min(h, t.height - e)).data,
      n = e * t.width,
      r = n + o.length / 4;
    for (; u < m;) {
      const d = Math.floor((u + .5) * f / m);
      if (d >= r) break;
      w.set(o.subarray((d - n) * 4, (d - n) * 4 + 4), u * 4), u++
    }
  }
  p(w, i), await c();
  const g = y([s.PointContainer.fromImageData(new ImageData(w, m, 1))], {
    colors: Math.max(2, Math.min(4096, Math.round(i.colors))),
    colorDistanceFormula: "euclidean-bt709",
    paletteQuantization: "wuquant"
  });
  for (let e = 0; e < t.height; e += h) {
    await c();
    const o = l.getImageData(0, e, t.width, Math.min(h, t.height - e));
    p(o.data, i);
    const n = b(s.PointContainer.fromImageData(o), g, {
      colorDistanceFormula: "euclidean-bt709",
      imageQuantization: "nearest"
    }).toUint8Array();
    for (let r = 3; r < n.length; r += 4)(i.binaryAlpha || o.data[r] === 0) && (n[r] = o.data[r]);
    o.data.set(n), l.putImageData(o, 0, e)
  }
  a?.throwIfAborted()
}
export {
  x as quantizePixelCreationCanvas
};