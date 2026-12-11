const u = {
  radius: 2,
  strength: 80,
  alphaCutoff: 24,
  removeIsolated: !0
};

function T(n, e, o, b, x, s, A, D, a, I) {
  const l = s * 4,
    r = n[l + 3],
    f = s % o,
    t = Math.floor(s / o),
    m = A + 2;
  if (r >= 224 && Math.max(n[l], n[l + 1], n[l + 2]) < 64) return;
  let h = -1,
    v = 1 / 0,
    C = 1;
  for (let i = -m; i <= m; i++)
    for (let M = -m; M <= m; M++) {
      const S = f + M,
        U = t + i;
      if (S < 0 || U < 0 || S >= o || U >= b || !M && !i) continue;
      const F = U * o + S,
        E = F * 4;
      if (x[F] <= x[s] || n[E + 3] < 224) continue;
      const d = [n[l] - n[E], n[l + 1] - n[E + 1], n[l + 2] - n[E + 2]];
      if (r >= 250 && x[F] > A && d.reduce((c, g) => c + g * g, 0) < 144) return;
      const y = Math.max(Math.abs(M), Math.abs(i));
      let j = !0;
      for (let c = 1; c < y; c++)
        if (!n[((t + Math.round(i * c / y)) * o + f + Math.round(M * c / y)) * 4 + 3]) {
          j = !1;
          break
        } if (!j) continue;
      const W = [n[E] - a[0], n[E + 1] - a[1], n[E + 2] - a[2]],
        L = W.reduce((c, g) => c + g * g, 0);
      if (L < 2304) continue;
      const p = Math.max(0, Math.min(1, W.reduce((c, g, P) => c + (n[l + P] - a[P]) * g, 0) / L));
      if (p >= .98) continue;
      const q = W.reduce((c, g, P) => c + (n[l + P] - (a[P] + p * g)) ** 2, 0);
      if (q > 1728) continue;
      const N = M * M + i * i + q / 300;
      N < v && (h = E, v = N, C = p)
    }
  if (h < 0) return;
  if (I) {
    for (let i = 0; i < 3; i++) e[l + i] = Math.round(n[l + i] + D * (n[h + i] - n[l + i]));
    return
  }
  const H = 1 - D + D * C;
  e[l + 3] = Math.round(r * H);
  for (let i = 0; i < 3; i++) e[l + i] = e[l + 3] ? Math.round(((1 - D) * n[l + i] + D * C * n[h + i]) / H) : 0
}

function _(n, e, o, b) {
  if (e * o * 4 !== n.length) throw new Error("Invalid pixel dimensions");
  const x = n.slice(),
    s = Math.max(0, Math.min(100, b.strength)) / 100;
  if (!s) return x;
  const A = Math.max(1, Math.min(4, Math.round(b.radius))),
    D = Math.max(0, Math.min(128, Math.round(b.alphaCutoff))),
    a = new Uint8Array(e * o),
    I = A + 2;
  for (let r = 0; r < o; r++)
    for (let f = 0; f < e; f++) {
      const t = r * e + f;
      a[t] = n[t * 4 + 3] ? Math.min(I, f + 1, r + 1, e - f, o - r) : 0, f && (a[t] = Math.min(a[t], a[t - 1] + 1)), r && (a[t] = Math.min(a[t], a[t - e] + 1), f && (a[t] = Math.min(a[t], a[t - e - 1] + 1)), f + 1 < e && (a[t] = Math.min(a[t], a[t - e + 1] + 1)))
    }
  for (let r = o - 1; r >= 0; r--)
    for (let f = e - 1; f >= 0; f--) {
      const t = r * e + f;
      f + 1 < e && (a[t] = Math.min(a[t], a[t + 1] + 1)), r + 1 < o && (a[t] = Math.min(a[t], a[t + e] + 1), f && (a[t] = Math.min(a[t], a[t + e - 1] + 1)), f + 1 < e && (a[t] = Math.min(a[t], a[t + e + 1] + 1)))
    }
  const l = r => {
    const f = [r];
    for (let t = 0; t < f.length; t++) {
      const m = f[t] % e,
        h = Math.floor(f[t] / e);
      for (let v = -1; v <= 1; v++)
        for (let C = -1; C <= 1; C++) {
          const H = m + C,
            i = h + v,
            M = i * e + H;
          if (!(H < 0 || i < 0 || H >= e || i >= o || !n[M * 4 + 3] || f.includes(M)) && (f.push(M), f.length > 2)) return !1
        }
    }
    return !0
  };
  for (let r = 0; r < o; r++)
    for (let f = 0; f < e; f++) {
      const t = r * e + f,
        m = t * 4,
        h = n[m + 3];
      if (!h || a[t] > A) continue;
      if (h <= D || b.removeIsolated && l(t)) {
        x[m + 3] = b.style === "pixel" ? 0 : Math.round(h * (1 - s)), x[m + 3] || x.fill(0, m, m + 3);
        continue
      }
      if (b.keyColor) {
        T(n, x, e, o, a, t, A, s, b.keyColor, b.style === "pixel");
        continue
      }
      const v = n[m],
        C = n[m + 1],
        H = n[m + 2],
        i = Math.max(0, C - Math.max(v, H));
      let M = -1,
        S = 1 / 0,
        U = 0;
      for (let d = -I; d <= I; d++)
        for (let y = -I; y <= I; y++) {
          const j = f + y,
            W = r + d;
          if (j < 0 || W < 0 || j >= e || W >= o || !y && !d) continue;
          const L = W * e + j,
            p = L * 4;
          if (!n[p + 3]) continue;
          const q = v - n[p],
            N = C - n[p + 1],
            c = H - n[p + 2];
          if (Math.abs(y) <= 1 && Math.abs(d) <= 1 && q * q + N * N + c * c < 400 && U++, a[L] <= a[t] || n[p + 3] < 224) continue;
          const g = Math.max(0, n[p + 1] - Math.max(n[p], n[p + 2])),
            P = y * y + d * d + (q * q + (C - i - n[p + 1]) ** 2 + c * c) / 1600 + g / 12;
          P < S && (S = P, M = p)
        }
      if (M < 0) continue;
      const F = h >= 224 && Math.max(v, C, H) < 64,
        E = Math.max(0, n[M + 1] - Math.max(n[M], n[M + 2]));
      if (F) {
        i > E + 6 && (x[m + 1] = Math.round(C - (i - E) * s));
        continue
      }
      if (!(h >= 250 && U >= 2 && i <= E + 12))
        for (let d = 0; d < 3; d++) x[m + d] = Math.round(n[m + d] + (n[M + d] - n[m + d]) * s)
    }
  return x
}
async function G(n, e, o, b, x) {
  if (x?.throwIfAborted(), n === e) throw new Error("Cleanup requires an unchanged source canvas");
  const s = n.getContext("2d", {
      willReadFrequently: !0
    }),
    A = e.getContext("2d");
  if (!s || !A || o.columns * o.frameWidth !== n.width || o.rows * o.frameHeight !== n.height) throw new Error("Invalid source layout");
  e.width = n.width, e.height = n.height, A.drawImage(n, 0, 0);
  const D = 2 * Math.max(1, Math.min(4, Math.round(b.radius))) + 4,
    a = Math.max(1, Math.floor(65536 / o.frameWidth));
  for (let I = 0; I < o.frameCount; I++) {
    const l = I % o.columns * o.frameWidth,
      r = Math.floor(I / o.columns) * o.frameHeight;
    for (let f = 0; f < o.frameHeight; f += a) {
      await new Promise(v => setTimeout(v, 0)), x?.throwIfAborted();
      const t = Math.max(0, f - D),
        m = Math.min(o.frameHeight, f + a + D),
        h = s.getImageData(l, r + t, o.frameWidth, m - t);
      h.data.set(_(h.data, h.width, h.height, b)), A.putImageData(h, l, r + t, 0, f - t, o.frameWidth, Math.min(a, o.frameHeight - f))
    }
  }
  x?.throwIfAborted()
}
export {
  u as D, G as c
};