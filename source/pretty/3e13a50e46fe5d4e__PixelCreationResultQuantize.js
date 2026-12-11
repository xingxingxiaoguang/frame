import {
  _ as E
} from "../78079857a09f8701/preload-runtime.js";
import {
  u as p,
  b as I,
  d as L,
  a as n,
  M as P,
  j as s,
  f as b,
  e as c,
  I as _,
  C as R,
  U
} from "../8d6aa5e6289fd276/shared-runtime.js";
import {
  u as j,
  a$ as M
} from "../02b22efa3a57bd0d/creation-core.js";
import {
  a as S
} from "../2ffd552be7819e37/pixelCreationProcessingDefaults.js";
import "../5f91c019e07b96ed/vendor-gif-decoder.js";
import "../5095760aa7cb5981/vendor-gif-encoder.js";

function N({
  sequenceUrl: g,
  animationUrl: w,
  duration: y,
  onApply: v,
  onClose: z
}) {
  const {
    t
  } = j(), [r, d] = p(S), [A, m] = p(!1), [o, x] = p(!1), l = I(null);
  L(() => () => l.current?.abort(), [g]);
  const Q = async () => {
    if (l.current) return;
    const e = new AbortController;
    l.current = e, x(!0), m(!1);
    let a, i;
    try {
      await new Promise(h => window.setTimeout(h, 0)), e.signal.throwIfAborted();
      const {
        quantizePixelCreationCanvas: k
      } = await E(async () => {
        const {
          quantizePixelCreationCanvas: h
        } = await import("../7c5d6dbee251c87c/pixelCreationQuantize.js");
        return {
          quantizePixelCreationCanvas: h
        }
      }, []), f = await fetch(g, {
        signal: e.signal
      });
      if (!f.ok) throw new Error("Image unavailable");
      i = await createImageBitmap(await f.blob()), e.signal.throwIfAborted(), a = document.createElement("canvas"), a.width = i.width, a.height = i.height;
      const C = a.getContext("2d", {
        willReadFrequently: !0
      });
      if (!C) throw new Error("Canvas unavailable");
      C.drawImage(i, 0, 0), i.close(), i = void 0, await k(a, r, e.signal);
      const u = await M(a, y, e.signal, w);
      if (e.signal.aborted) {
        URL.revokeObjectURL(u.imageUrl), URL.revokeObjectURL(u.animationUrl);
        return
      }
      v(u)
    } catch {
      e.signal.aborted || m(!0)
    } finally {
      i?.close(), a && (a.width = 0, a.height = 0), l.current = null, e.signal.aborted || x(!1)
    }
  }, T = () => {
    l.current?.abort(), z()
  };
  return n(P, {
    open: !0,
    title: t("pixelCreationQuantize"),
    width: 760,
    onCancel: T,
    okText: t("pixelCreationApplyQuantize"),
    onOk: () => {
      Q()
    },
    confirmLoading: o,
    okButtonProps: {
      disabled: o
    },
    children: s(b, {
      orientation: "vertical",
      size: 16,
      style: {
        width: "100%"
      },
      children: [n(c.Text, {
        type: "secondary",
        children: t("pixelCreationQuantizeHint")
      }), s(b, {
        wrap: !0,
        children: [s("label", {
          children: [t("pixelCreationQuantizeColors"), " ", n(_, {
            "aria-label": t("pixelCreationQuantizeColors"),
            min: 2,
            max: 4096,
            precision: 0,
            value: r.colors,
            disabled: o,
            onChange: e => {
              e != null && d(a => ({
                ...a,
                colors: Math.max(2, Math.min(4096, Math.round(e)))
              }))
            }
          })]
        }), n(R, {
          checked: r.binaryAlpha,
          disabled: o,
          onChange: e => d(a => ({
            ...a,
            binaryAlpha: e.target.checked
          })),
          children: t("pixelCreationQuantizeAlpha")
        })]
      }), s("div", {
        children: [s(c.Text, {
          children: [t("pixelCreationQuantizeThreshold"), " · ", r.threshold]
        }), n(U, {
          min: 0,
          max: 255,
          step: 1,
          value: r.threshold,
          disabled: !r.binaryAlpha || o,
          ariaLabelForHandle: t("pixelCreationQuantizeThreshold"),
          marks: {
            0: "0",
            128: "128",
            255: "255"
          },
          onChange: e => d(a => ({
            ...a,
            threshold: e
          }))
        }), n(c.Text, {
          type: "secondary",
          children: t("pixelCreationQuantizeAlphaHint")
        })]
      }), A && n(c.Text, {
        type: "danger",
        role: "alert",
        children: t("pixelCreationQuantizeFailed")
      })]
    })
  })
}
export {
  N as
  default
};