import {
  u as y,
  b as D,
  d as j,
  a as d,
  M as F,
  j as L,
  f as O,
  e as T,
  I as B,
  U as W,
  B as _,
  l as z
} from "../8d6aa5e6289fd276/shared-runtime.js";
import {
  u as $,
  a$ as k
} from "../02b22efa3a57bd0d/creation-core.js";
import "../5f91c019e07b96ed/vendor-gif-decoder.js";
import "../5095760aa7cb5981/vendor-gif-encoder.js";
import "../78079857a09f8701/preload-runtime.js";
const S = {
  hue: 0,
  lightness: 0,
  saturation: 0
};

function N(i, b) {
  const w = (b.hue % 360 + 360) % 360 / 60,
    f = Math.max(0, 1 + b.saturation / 100),
    u = Math.max(-1, Math.min(1, b.lightness / 100));
  if (!(!w && f === 1 && !u))
    for (let r = 0; r < i.length; r += 4) {
      if (!i[r + 3]) continue;
      const o = i[r] / 255,
        s = i[r + 1] / 255,
        x = i[r + 2] / 255,
        l = Math.max(o, s, x),
        H = Math.min(o, s, x),
        h = l - H;
      let g = (l + H) / 2;
      const v = h ? Math.min(1, h / (1 - Math.abs(2 * g - 1)) * f) : 0;
      let a = h ? l === o ? (s - x) / h : l === s ? (x - o) / h + 2 : (o - s) / h + 4 : 0;
      a = (a + w + 6) % 6, g = u < 0 ? g * (1 + u) : g + (1 - g) * u;
      const c = (1 - Math.abs(2 * g - 1)) * v,
        m = c * (1 - Math.abs(a % 2 - 1)),
        p = g - c / 2,
        R = a < 1 ? c : a < 2 ? m : a < 4 ? 0 : a < 5 ? m : c,
        I = a < 1 ? m : a < 3 ? c : a < 4 ? m : 0,
        P = a < 2 ? 0 : a < 3 ? m : a < 5 ? c : m;
      i[r] = Math.round((R + p) * 255), i[r + 1] = Math.round((I + p) * 255), i[r + 2] = Math.round((P + p) * 255)
    }
}
async function E(i, b, w) {
  const f = i.getContext("2d", {
    willReadFrequently: !0
  });
  if (!f) throw new Error("Canvas unavailable");
  const u = Math.max(1, Math.floor(65536 / i.width));
  for (let r = 0; r < i.height; r += u) {
    w?.throwIfAborted();
    const o = f.getImageData(0, r, i.width, Math.min(u, i.height - r));
    N(o.data, b), f.putImageData(o, 0, r), await new Promise(s => setTimeout(s, 0))
  }
  w?.throwIfAborted()
}

function Q({
  sequenceUrl: i,
  animationUrl: b,
  duration: w,
  previewBackgroundStyle: f,
  onApply: u,
  onClose: r
}) {
  const {
    t: o
  } = $(), [s, x] = y(S), [l, H] = y(null), [h, g] = y(null), [v, a] = y(!1), [c, m] = y(!1), p = D(null);
  j(() => {
    let t = !1;
    const e = new Image;
    return e.onload = () => {
      t || H(e)
    }, e.onerror = () => {
      t || a(!0)
    }, e.src = i, () => {
      t = !0, p.current?.abort()
    }
  }, [i]), j(() => {
    if (!l) return;
    const t = new AbortController,
      e = window.setTimeout(() => {
        (async () => {
          const n = document.createElement("canvas");
          try {
            const M = Math.min(1, 1024 / Math.max(l.naturalWidth, l.naturalHeight));
            n.width = Math.max(1, Math.round(l.naturalWidth * M)), n.height = Math.max(1, Math.round(l.naturalHeight * M));
            const C = n.getContext("2d");
            C.imageSmoothingEnabled = !1, C.drawImage(l, 0, 0, n.width, n.height);
            const U = n.toDataURL("image/png");
            await E(n, s, t.signal);
            const A = n.toDataURL("image/png");
            t.signal.aborted || (g({
              original: U,
              adjusted: A,
              settings: s
            }), a(!1))
          } catch {
            t.signal.aborted || a(!0)
          } finally {
            n.width = n.height = 0
          }
        })()
      }, 120);
    return () => {
      window.clearTimeout(e), t.abort()
    }
  }, [l, s]);
  const R = async () => {
    if (!l || p.current) return;
    const t = new AbortController;
    p.current = t, m(!0), a(!1);
    const e = document.createElement("canvas");
    try {
      e.width = l.naturalWidth, e.height = l.naturalHeight, e.getContext("2d").drawImage(l, 0, 0), await E(e, s, t.signal);
      const n = await k(e, w, t.signal, b);
      t.signal.aborted ? (URL.revokeObjectURL(n.imageUrl), URL.revokeObjectURL(n.animationUrl)) : u(n)
    } catch {
      t.signal.aborted || a(!0)
    } finally {
      e.width = e.height = 0, p.current = null, t.signal.aborted || m(!1)
    }
  }, I = () => {
    p.current?.abort(), r()
  }, P = {
    maxHeight: 360,
    overflow: "auto",
    background: "repeating-conic-gradient(#c9bfb0 0% 25%, #e4dbcf 0% 50%) 50% / 16px 16px",
    ...f
  };
  return d(F, {
    open: !0,
    title: o("pixelCreationHsl"),
    width: 780,
    onCancel: I,
    onOk: () => {
      R()
    },
    okText: o("pixelCreationHslApply"),
    cancelText: o("pixelCreationEdgeCancel"),
    confirmLoading: c,
    okButtonProps: {
      disabled: !l || !h || h.settings !== s || v || c
    },
    children: L(O, {
      orientation: "vertical",
      size: 14,
      style: {
        width: "100%"
      },
      children: [
        ["hue", "lightness", "saturation"].map(t => {
          const e = t === "hue" ? 180 : 100,
            n = o(`pixelCreationHsl_${t}`);
          return L("div", {
            children: [L("label", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              },
              children: [d(T.Text, {
                children: n
              }), d(B, {
                "aria-label": n,
                min: -e,
                max: e,
                precision: 0,
                value: s[t],
                disabled: c,
                onChange: M => {
                  M != null && x(C => ({
                    ...C,
                    [t]: Math.max(-e, Math.min(e, M))
                  }))
                }
              })]
            }), d(W, {
              min: -e,
              max: e,
              value: s[t],
              disabled: c,
              ariaLabelForHandle: n,
              onChange: M => x(C => ({
                ...C,
                [t]: M
              }))
            })]
          }, t)
        }), d(_, {
          disabled: c,
          onClick: () => x({
            ...S
          }),
          children: o("effectMatteReset")
        }), h ? d("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
            gap: 12
          },
          children: [
            ["original", "imgOriginalPreview"],
            ["adjusted", "imgPreview"]
          ].map(([t, e]) => L("div", {
            children: [d(T.Text, {
              strong: !0,
              children: o(e)
            }), d("div", {
              style: P,
              children: d("img", {
                src: h[t],
                alt: o(e),
                style: {
                  display: "block",
                  width: "100%",
                  imageRendering: "pixelated"
                }
              })
            })]
          }, t))
        }) : !v && d(z, {
          size: "small"
        }), v && d(T.Text, {
          type: "danger",
          role: "alert",
          children: o("pixelCreationHslFailed")
        })
      ]
    })
  })
}
export {
  Q as
  default
};