import {
  g as G,
  u,
  b as J,
  d as j,
  a as l,
  M as N,
  j as m,
  f as B,
  e as M,
  S as V,
  R as x,
  l as _,
  B as q
} from "../8d6aa5e6289fd276/shared-runtime.js";
import {
  aP as D,
  b2 as K
} from "../02b22efa3a57bd0d/creation-core.js";
import "../5f91c019e07b96ed/vendor-gif-decoder.js";
import "../5095760aa7cb5981/vendor-gif-encoder.js";
import "../78079857a09f8701/preload-runtime.js";

function te({
  sources: b,
  initialId: P,
  initialOriginal: T,
  loadSource: y,
  onChoose: F,
  onClose: C
}) {
  const {
    t: r
  } = G(), [H, O] = u(P), [A, E] = u(T ? "original" : "cutout"), [g, v] = u(null), [U, R] = u(null), f = J(y);
  f.current = y;
  const [c, w] = u(null), [n, S] = u(!1), [k, p] = u(!1), a = b.find(e => e.id === H) || b[0], o = a?.cutoutUrl || a?.originalUrl ? a : U?.id === a?.id ? U : void 0, h = o && (A === "original" ? !!o.originalUrl : !o.cutoutUrl), s = o ? h ? o.originalUrl : o.cutoutUrl : "", d = o?.duration, $ = o ? h ? o.originalAnimationUrl : o.cutoutAnimationUrl : void 0, i = g?.url === s ? g.layout : null;
  j(() => {
    let e = !1;
    return R(null), a && !a.cutoutUrl && !a.originalUrl && f.current && f.current(a.id).then(t => {
      e || R(t)
    }).catch(() => {
      e || p(!0)
    }), () => {
      e = !0
    }
  }, [a?.id, a?.cutoutUrl, a?.originalUrl]), j(() => {
    let e = !1,
      t = "";
    return w(null), v(null), p(!1), s && d && (async () => {
      const L = await fetch(s);
      if (!L.ok) throw new Error("Source unavailable");
      const z = await L.blob();
      if (e) return;
      t = URL.createObjectURL(z);
      const W = await D(t, d, $);
      e || v({
        url: s,
        previewUrl: t,
        layout: W
      })
    })().catch(() => {
      e || p(!0)
    }), () => {
      e = !0, t && URL.revokeObjectURL(t)
    }
  }, [s, d, $]);
  const I = async () => {
    if (!(!i || c === null || !d || n)) {
      S(!0);
      try {
        const e = await K(s, d, c, i);
        await F(e) && C()
      } catch {
        p(!0)
      } finally {
        S(!1)
      }
    }
  };
  return l(N, {
    open: !0,
    title: r("pixelCreationContinue"),
    width: 840,
    onCancel: C,
    closable: !n,
    maskClosable: !n,
    keyboard: !n,
    footer: l(q, {
      type: "primary",
      loading: n,
      disabled: !i || c === null,
      onClick: () => {
        I()
      },
      children: r("pixelCreationUseFrame")
    }),
    children: m(B, {
      orientation: "vertical",
      size: 16,
      style: {
        width: "100%"
      },
      children: [l(M.Text, {
        type: "secondary",
        children: r("pixelCreationContinueHint")
      }), m(B, {
        wrap: !0,
        children: [l(V, {
          "aria-label": r("pixelCreationResultTitle"),
          value: a?.id,
          disabled: n,
          style: {
            minWidth: 160
          },
          options: b.map(e => ({
            value: e.id,
            label: e.label
          })),
          onChange: O
        }), m(x.Group, {
          disabled: n,
          value: h ? "original" : "cutout",
          onChange: e => E(e.target.value),
          children: [l(x.Button, {
            value: "cutout",
            disabled: !o?.cutoutUrl,
            children: r("pixelCreationCutoutResult")
          }), l(x.Button, {
            value: "original",
            disabled: !o?.originalUrl,
            children: r("pixelCreationOriginalResult")
          })]
        })]
      }), k && l(M.Text, {
        type: "danger",
        role: "alert",
        children: r("pixelCreationContinueFailed")
      }), i ? l("div", {
        style: {
          maxHeight: "55vh",
          overflow: "auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(88px, 1fr))",
          gap: 10
        },
        children: Array.from({
          length: i.frameCount
        }, (e, t) => l("button", {
          type: "button",
          "aria-label": r("pixelCreationFrameLabel", {
            index: t + 1
          }),
          "aria-pressed": c === t,
          disabled: n,
          onClick: () => w(t),
          style: {
            position: "relative",
            minHeight: 88,
            aspectRatio: `${i.frameWidth} / ${i.frameHeight}`,
            border: `3px solid ${c===t?"#b55233":"#c9bfb0"}`,
            borderRadius: 6,
            cursor: "pointer",
            backgroundColor: "#e4dbcf",
            backgroundImage: `url(${JSON.stringify(g?.previewUrl)})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: `${i.columns*100}% ${i.rows*100}%`,
            backgroundPosition: `${t%i.columns/Math.max(1,i.columns-1)*100}% ${Math.floor(t/i.columns)/Math.max(1,i.rows-1)*100}%`,
            imageRendering: "pixelated"
          },
          children: l("span", {
            style: {
              position: "absolute",
              bottom: 2,
              left: 2,
              background: "#fff",
              color: "#3d3428",
              padding: "0 4px",
              borderRadius: 3
            },
            children: t + 1
          })
        }, t))
      }) : !k && l(_, {})]
    })
  })
}
export {
  te as
  default
};