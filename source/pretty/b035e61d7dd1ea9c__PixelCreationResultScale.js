import {
  u as c,
  b as T,
  d as v,
  a as r,
  M as w,
  j as s,
  f as C,
  e as n,
  S as P,
  F as j,
  l as k
} from "../8d6aa5e6289fd276/shared-runtime.js";
import {
  u as H,
  aP as F,
  b0 as W,
  b1 as A
} from "../02b22efa3a57bd0d/creation-core.js";
import "../5f91c019e07b96ed/vendor-gif-decoder.js";
import "../5095760aa7cb5981/vendor-gif-encoder.js";
import "../78079857a09f8701/preload-runtime.js";

function B({
  sequenceUrl: u,
  animationUrl: p,
  duration: d,
  onApply: R,
  onClose: y
}) {
  const {
    t: a
  } = H(), [f, S] = c(2), [t, b] = c(null), [m, h] = c(!1), [x, g] = c(!1), i = T(null);
  v(() => {
    let e = !1;
    return F(u, d, p).then(o => {
      e || b(o)
    }).catch(() => {
      e || h(!0)
    }), () => {
      e = !0, i.current?.abort()
    }
  }, [u, p, d]);
  const l = t && W(t, f),
    L = async () => {
      if (!t || i.current) return;
      const e = new AbortController;
      i.current = e, g(!0), h(!1);
      try {
        const o = await A(u, d, f, e.signal, p);
        e.signal.aborted ? (URL.revokeObjectURL(o.imageUrl), URL.revokeObjectURL(o.animationUrl)) : R(o)
      } catch {
        e.signal.aborted || h(!0)
      } finally {
        i.current = null, e.signal.aborted || g(!1)
      }
    };
  return r(w, {
    open: !0,
    title: a("pixelCreationResultScale"),
    width: 560,
    onCancel: () => {
      i.current?.abort(), y()
    },
    onOk: () => {
      L()
    },
    okText: a("pixelCreationResultScaleApply"),
    cancelText: a("pixelCreationEdgeCancel"),
    confirmLoading: x,
    okButtonProps: {
      disabled: !t || x
    },
    children: s(C, {
      orientation: "vertical",
      size: 12,
      style: {
        width: "100%"
      },
      children: [r(n.Text, {
        type: "secondary",
        children: a("pixelCreationResultScaleHint")
      }), s(C, {
        children: [r(n.Text, {
          children: a("pixelCreationResultScaleRatio")
        }), r(P, {
          "aria-label": a("pixelCreationResultScaleRatio"),
          value: f,
          onChange: S,
          disabled: x,
          style: {
            width: 100
          },
          options: [2, 3, 4, 5, 6, 8].map(e => ({
            value: e,
            label: `1/${e}`
          }))
        })]
      }), t && l ? s(j, {
        children: [s(n.Text, {
          children: [a("pixelCreationResultScaleFrame"), ": ", t.frameWidth, " × ", t.frameHeight, " → ", l.frameWidth, " × ", l.frameHeight, " px"]
        }), s(n.Text, {
          children: [a("pixelCreationResultScaleSheet"), ": ", t.columns * t.frameWidth, " × ", t.rows * t.frameHeight, " → ", l.columns * l.frameWidth, " × ", l.rows * l.frameHeight, " px"]
        })]
      }) : !m && r(k, {
        size: "small"
      }), m && r(n.Text, {
        type: "danger",
        role: "alert",
        children: a("pixelCreationResultScaleFailed")
      })]
    })
  })
}
export {
  B as
  default
};