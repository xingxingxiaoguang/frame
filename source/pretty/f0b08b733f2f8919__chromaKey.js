function q(a, g, h, s, l) {
  const [t, n, c] = g, f = h / 100 * 100, x = 50 + s / 100 * 120, i = l / 100;
  for (let o = 0; o < a.length; o += 4) {
    const e = a[o],
      d = a[o + 1],
      r = a[o + 2],
      u = e - t,
      w = d - n,
      A = r - c,
      I = Math.sqrt(u * u + w * w + A * A);
    let m;
    if (I <= f ? m = 0 : I < f + x ? (m = (I - f) / x, m = Math.min(1, m)) : m = 1, i > 0 && m > 0) {
      const p = Math.max(0, I - f),
        M = Math.pow(Math.min(1, p / Math.max(1, i * 120)), 1.5),
        k = e * .2126 + d * .7152 + r * .0722,
        C = k * (1 - M) + e * M;
      let y = k * (1 - M) + d * M,
        b = k * (1 - M) + r * M;
      const K = Math.min(1, i * (1.2 - M * .4));
      if (n >= t && n >= c && d > Math.max(e, r)) {
        const D = (C + b) / 2;
        y = y - K * (y - D)
      }
      if (c >= t && c >= n && r > Math.max(e, d)) {
        const D = (C + y) / 2;
        b = b - K * (b - D)
      }
      a[o] = Math.round(Math.max(0, Math.min(255, C))), a[o + 1] = Math.round(Math.max(0, Math.min(255, y))), a[o + 2] = Math.round(Math.max(0, Math.min(255, b)))
    }
    a[o + 3] = Math.round(m * a[o + 3])
  }
}

function E(a, g, h, s, l) {
  const t = document.createElement("canvas");
  t.width = a.naturalWidth, t.height = a.naturalHeight;
  const n = t.getContext("2d");
  n.drawImage(a, 0, 0);
  const c = n.getImageData(0, 0, t.width, t.height);
  return q(c.data, g, h, s, l), n.putImageData(c, 0, 0), t
}

function H(a, g) {
  if (g <= 0) return a;
  const h = a.width,
    s = a.height,
    l = a.getContext("2d");
  let t = l.getImageData(0, 0, h, s),
    n = new ImageData(new Uint8ClampedArray(t.data), h, s);
  const c = [-1, -1, -1, 0, 0, 1, 1, 1],
    f = [-1, 0, 1, -1, 1, -1, 0, 1];
  for (let x = 0; x < g; x++) {
    for (let i = 0; i < s; i++)
      for (let o = 0; o < h; o++) {
        const e = (i * h + o) * 4;
        n.data[e] = t.data[e], n.data[e + 1] = t.data[e + 1], n.data[e + 2] = t.data[e + 2];
        let d = t.data[e + 3];
        for (let r = 0; r < 8; r++) {
          const u = o + c[r],
            w = i + f[r];
          u >= 0 && u < h && w >= 0 && w < s && (d = Math.min(d, t.data[(w * h + u) * 4 + 3]))
        }
        n.data[e + 3] = d
      } [t, n] = [n, t]
  }
  return l.putImageData(t, 0, 0), a
}
export {
  q as a, E as c, H as e
};