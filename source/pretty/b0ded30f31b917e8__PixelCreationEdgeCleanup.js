import {
  u as c,
  b as k,
  d as P,
  a as n,
  M as X,
  j as s,
  f as R,
  e as x,
  I as L,
  C as Y,
  U as ee,
  S as Z,
  l as te
} from "../8d6aa5e6289fd276/shared-runtime.js";
import {
  u as ae,
  aP as re,
  a$ as ne
} from "../02b22efa3a57bd0d/creation-core.js";
import {
  D as ie,
  c as oe
} from "../95181743f1f5ca37/pixelCreationEdgeCleanup.js";
import "../5f91c019e07b96ed/vendor-gif-decoder.js";
import "../5095760aa7cb5981/vendor-gif-encoder.js";
import "../78079857a09f8701/preload-runtime.js";

function he(i) {
  const {
    t: a
  } = ae(), {
    onClose: H
  } = i, f = "layerPixels" in i ? i.layerPixels : void 0, {
    sequenceUrl: b,
    animationUrl: z,
    duration: I
  } = "sequenceUrl" in i ? i : {
    sequenceUrl: void 0,
    animationUrl: void 0,
    duration: void 0
  }, F = "initialPreviewBackground" in i ? i.initialPreviewBackground : void 0, [D, M] = c(F?.mode ?? "checkerboard"), [W, N] = c(F?.color ?? "#e7ded2"), _ = D === "checkerboard" ? {
    backgroundColor: "#ffffff",
    backgroundImage: "conic-gradient(#d9d9d9 25%, #ffffff 0 50%, #d9d9d9 0 75%, #ffffff 0)",
    backgroundSize: "20px 20px"
  } : {
    backgroundColor: W
  }, [d, v] = c(ie), [o, j] = c(null), [u, $] = c(null), [T, G] = c(1), [A, J] = c(2), [S, y] = c(!1), [m, q] = c(!1), E = k(null), U = k(null), g = k(null), C = k(null);
  P(() => {
    const e = new AbortController;
    let t;
    return (async () => {
      if (f) {
        const {
          width: p,
          height: B,
          data: V
        } = f;
        t = document.createElement("canvas"), t.width = p, t.height = B;
        const O = t.getContext("2d", {
          willReadFrequently: !0
        });
        if (!O) throw new Error("Canvas unavailable");
        O.putImageData(new ImageData(new Uint8ClampedArray(V), p, B), 0, 0), j({
          canvas: t,
          layout: {
            frameCount: 1,
            columns: 1,
            rows: 1,
            frameWidth: p,
            frameHeight: B
          }
        });
        return
      }
      if (!b || I === void 0) throw new Error("Image unavailable");
      const r = await re(b, I, z);
      e.signal.throwIfAborted();
      const l = await fetch(b, {
        signal: e.signal
      });
      if (!l.ok) throw new Error("Image unavailable");
      const h = await createImageBitmap(await l.blob());
      try {
        e.signal.throwIfAborted(), t = document.createElement("canvas"), t.width = h.width, t.height = h.height;
        const p = t.getContext("2d");
        if (!p) throw new Error("Canvas unavailable");
        p.drawImage(h, 0, 0), j({
          canvas: t,
          layout: r
        })
      } finally {
        h.close()
      }
    })().catch(() => {
      e.signal.aborted || y(!0)
    }), () => {
      e.abort(), t && (t.width = t.height = 0)
    }
  }, [b, z, I, f]), P(() => {
    if (!o) return;
    const e = new AbortController,
      t = window.setTimeout(() => {
        const r = document.createElement("canvas");
        y(!1), oe(o.canvas, r, o.layout, d, e.signal).then(() => {
          e.signal.throwIfAborted(), g.current && (g.current.width = g.current.height = 0), g.current = r, $({
            canvas: r,
            settings: d
          })
        }).catch(() => {
          r.width = r.height = 0, e.signal.aborted || y(!0)
        })
      }, 180);
    return () => {
      window.clearTimeout(t), e.abort()
    }
  }, [o, d]), P(() => () => {
    C.current?.abort(), g.current && (g.current.width = g.current.height = 0)
  }, []);
  const w = !!o && !!u && u.settings === d && !S;
  P(() => {
    if (!o) return;
    const {
      layout: e
    } = o, t = Math.min(e.frameCount, T) - 1;
    for (const [r, l] of [
        [E.current, o.canvas],
        [U.current, w ? u?.canvas : null]
      ]) {
      if (!r) continue;
      r.width = e.frameWidth, r.height = e.frameHeight;
      const h = r.getContext("2d");
      !h || !l || h.drawImage(l, t % e.columns * e.frameWidth, Math.floor(t / e.columns) * e.frameHeight, e.frameWidth, e.frameHeight, 0, 0, e.frameWidth, e.frameHeight)
    }
  }, [o, u, w, T]);
  const K = async () => {
    if (!w || !u || C.current) return;
    const e = new AbortController;
    C.current = e, q(!0);
    try {
      if ("layerPixels" in i) {
        const {
          canvas: r
        } = u, l = r.getContext("2d");
        if (!l) throw new Error("Canvas unavailable");
        i.onApplyPixels(l.getImageData(0, 0, r.width, r.height)), H();
        return
      }
      const t = await ne(u.canvas, i.duration, e.signal, i.animationUrl);
      if (e.signal.aborted) {
        URL.revokeObjectURL(t.imageUrl), URL.revokeObjectURL(t.animationUrl);
        return
      }
      i.onApply(t)
    } catch {
      e.signal.aborted || y(!0)
    } finally {
      C.current = null, e.signal.aborted || q(!1)
    }
  }, Q = () => {
    C.current?.abort(), H()
  };
  return n(X, {
    open: !0,
    title: a("pixelCreationEdgeCleanup"),
    width: 1e3,
    zIndex: f ? 1200 : void 0,
    style: {
      top: 24
    },
    onCancel: Q,
    onOk: () => {
      K()
    },
    cancelText: a("pixelCreationEdgeCancel"),
    okText: a("pixelCreationEdgeApply"),
    confirmLoading: m,
    okButtonProps: {
      disabled: !w || m
    },
    children: s(R, {
      orientation: "vertical",
      size: 12,
      style: {
        width: "100%"
      },
      children: [n(x.Text, {
        type: "secondary",
        children: a(f ? "pixelCreationLayerEdgeHint" : "pixelCreationEdgeHint")
      }), s(R, {
        wrap: !0,
        children: [s("label", {
          children: [a("pixelCreationEdgeRadius"), " ", n(L, {
            "aria-label": a("pixelCreationEdgeRadius"),
            min: 1,
            max: 4,
            precision: 0,
            value: d.radius,
            disabled: m,
            onChange: e => {
              e != null && v(t => ({
                ...t,
                radius: e
              }))
            }
          }), " px"]
        }), s("label", {
          children: [a("pixelCreationEdgeAlpha"), " ", n(L, {
            "aria-label": a("pixelCreationEdgeAlpha"),
            min: 0,
            max: 128,
            precision: 0,
            value: d.alphaCutoff,
            disabled: m,
            onChange: e => {
              e != null && v(t => ({
                ...t,
                alphaCutoff: e
              }))
            }
          })]
        }), n(Y, {
          checked: d.removeIsolated,
          disabled: m,
          onChange: e => v(t => ({
            ...t,
            removeIsolated: e.target.checked
          })),
          children: a("pixelCreationEdgeIsolated")
        })]
      }), s("div", {
        children: [s(x.Text, {
          children: [a("pixelCreationEdgeStrength"), " · ", d.strength, "%"]
        }), n(ee, {
          ariaLabelForHandle: a("pixelCreationEdgeStrength"),
          min: 0,
          max: 100,
          value: d.strength,
          disabled: m,
          onChange: e => v(t => ({
            ...t,
            strength: e
          }))
        })]
      }), s(R, {
        wrap: !0,
        children: [!f && s("label", {
          children: [a("pixelCreationEdgeFrame"), " ", n(L, {
            "aria-label": a("pixelCreationEdgeFrame"),
            min: 1,
            max: o?.layout.frameCount || 1,
            precision: 0,
            value: T,
            onChange: e => {
              e != null && G(e)
            }
          })]
        }), n(x.Text, {
          children: a("pixelCreationPreviewZoom")
        }), n(Z, {
          "aria-label": a("pixelCreationPreviewZoom"),
          size: "small",
          value: A,
          onChange: J,
          style: {
            width: 80
          },
          options: [1, 2, 4, 8].map(e => ({
            value: e,
            label: `${e}×`
          }))
        }), n(x.Text, {
          children: a("pixelCreationPreviewBackground")
        }), n(Z, {
          "aria-label": a("pixelCreationPreviewBackground"),
          size: "small",
          value: D,
          onChange: M,
          style: {
            width: 140
          },
          options: [{
            value: "checkerboard",
            label: a("pixelCreationPreviewBackgroundCheckerboard")
          }, {
            value: "solid",
            label: a("pixelCreationPreviewBackgroundSolid")
          }]
        }), n("input", {
          type: "color",
          "aria-label": a("pixelCreationPreviewBackgroundColor"),
          title: a("pixelCreationPreviewBackgroundColor"),
          value: W,
          style: {
            width: 32,
            height: 24,
            padding: 2,
            border: "1px solid #d9d9d9",
            borderRadius: 4,
            background: "#fff",
            cursor: "pointer"
          },
          onInput: e => {
            N(e.currentTarget.value), M("solid")
          }
        }), !w && !S && n(te, {
          size: "small"
        })]
      }), n("div", {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          gap: 12
        },
        children: [
          ["pixelCreationEdgeBefore", E],
          ["pixelCreationEdgeAfter", U]
        ].map(([e, t]) => s("div", {
          children: [n(x.Text, {
            strong: !0,
            children: a(e)
          }), n("div", {
            style: {
              ..._,
              marginTop: 6,
              height: "min(42vh, 420px)",
              overflow: "auto",
              border: "1px solid #d9d9d9",
              borderRadius: 6
            },
            onScroll: r => {
              const l = (t === E ? U : E).current?.parentElement;
              l && (l.scrollTop = r.currentTarget.scrollTop, l.scrollLeft = r.currentTarget.scrollLeft)
            },
            children: n("canvas", {
              ref: t,
              role: "img",
              "aria-label": a(e),
              style: {
                display: "block",
                margin: "auto",
                width: (o?.layout.frameWidth || 1) * A,
                height: (o?.layout.frameHeight || 1) * A,
                imageRendering: "pixelated"
              }
            })
          })]
        }, e))
      }), S && n(x.Text, {
        type: "danger",
        role: "alert",
        children: a("pixelCreationEdgeFailed")
      })]
    })
  })
}
export {
  he as
  default
};