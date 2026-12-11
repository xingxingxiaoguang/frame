import {
  g as I,
  u as w,
  b as R,
  d as F,
  a as s,
  M as L,
  j as S,
  f as A,
  e as N,
  i as k,
  A as $,
  F as B
} from "../8d6aa5e6289fd276/shared-runtime.js";
import {
  aP as T,
  b3 as D,
  b4 as O,
  a8 as U
} from "../02b22efa3a57bd0d/creation-core.js";
import "../5f91c019e07b96ed/vendor-gif-decoder.js";
import "../5095760aa7cb5981/vendor-gif-encoder.js";
import "../78079857a09f8701/preload-runtime.js";

function b(e) {
  const a = e.trim();
  return a.length > 0 && a.length <= 80 && !/[<>:"/\\|?*\u0000-\u001f]/.test(a) && !/[. ]$/.test(a) && !/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(a)
}

function z(e, a, g) {
  if (e = e.trim(), !b(e)) throw new Error("Invalid action name");
  const {
    frameCount: c,
    frameWidth: t,
    frameHeight: n,
    columns: p,
    rows: i
  } = a;
  if (![c, t, n, p, i].every(m => Number.isSafeInteger(m) && m > 0) || c > p * i) throw new Error("Invalid frame grid");
  return {
    frames: Array.from({
      length: c
    }, (m, l) => {
      const o = D(a, l);
      return {
        filename: `${e}_${String(l).padStart(3,"0")}`,
        frame: {
          x: o.x,
          y: o.y,
          w: o.width,
          h: o.height
        },
        rotated: !1,
        trimmed: !1,
        spriteSourceSize: {
          x: 0,
          y: 0,
          w: t,
          h: n
        },
        sourceSize: {
          w: t,
          h: n
        },
        duration: a.frameDelays?.[l] ?? g
      }
    }),
    meta: {
      app: "FrameRonin",
      version: "1",
      image: `${e}.png`,
      format: "RGBA8888",
      size: {
        w: p * t,
        h: i * n
      },
      scale: "1",
      frameTags: [{
        name: e,
        from: 0,
        to: c - 1,
        direction: "forward"
      }]
    }
  }
}
async function M(e, a, g, c, t) {
  if (t?.(0), e = e.trim(), !b(e)) throw new Error("Invalid action name");
  const [n, p] = await Promise.all([fetch(a), T(a, c, g)]);
  if (!n.ok) throw new Error("Could not read the sequence image");
  let i = await n.blob();
  if (t?.(50), i.type !== "image/png") {
    const l = await createImageBitmap(i);
    try {
      const o = document.createElement("canvas");
      o.width = l.width, o.height = l.height;
      const y = o.getContext("2d");
      if (!y) throw new Error("Canvas unavailable");
      y.drawImage(l, 0, 0), i = await new Promise((u, d) => o.toBlob(f => f ? u(f) : d(new Error("PNG export failed")), "image/png"))
    } finally {
      l.close()
    }
  }
  const m = z(e, p, O(c));
  return t?.(100), {
    image: i,
    imageName: `${e}.png`,
    jsonName: `${e}.json`,
    json: new Blob([JSON.stringify(m, null, 2)], {
      type: "application/json;charset=utf-8"
    })
  }
}

function q({
  sequenceUrl: e,
  animationUrl: a,
  duration: g,
  onClose: c
}) {
  const {
    t
  } = I(), [n, p] = w(""), [i, m] = w(!1), [l, o] = w(!1), [y, u] = w(null), [d, f] = w([]), h = R(!0), E = R(!1);
  F(() => (h.current = !0, () => {
    h.current = !1
  }), []), F(() => () => d.forEach(r => URL.revokeObjectURL(r.url)), [d]);
  const v = b(n),
    P = async () => {
      if (!(!v || E.current)) {
        E.current = !0, m(!0), o(!1), f([]), u({
          percent: 0,
          phase: "preparing"
        });
        try {
          const r = await M(n, e, a, g, C => {
            h.current && u({
              percent: C,
              phase: "preparing"
            })
          });
          if (!h.current) return;
          const j = [{
            url: URL.createObjectURL(r.image),
            name: r.imageName
          }, {
            url: URL.createObjectURL(r.json),
            name: r.jsonName
          }];
          f(j);
          for (const C of j) {
            const x = document.createElement("a");
            x.href = C.url, x.download = C.name, document.body.appendChild(x), x.click(), x.remove()
          }
          u({
            percent: 100,
            phase: "ready"
          })
        } catch {
          h.current && (o(!0), u(r => ({
            percent: r?.percent ?? 0,
            phase: "failed"
          })))
        } finally {
          E.current = !1, h.current && m(!1)
        }
      }
    };
  return s(L, {
    open: !0,
    title: t("pixelCreationNamedExport"),
    onCancel: c,
    onOk: () => {
      P()
    },
    okText: t("pixelCreationNamedExportDownload"),
    confirmLoading: i,
    okButtonProps: {
      disabled: !v
    },
    children: S(A, {
      orientation: "vertical",
      style: {
        width: "100%"
      },
      children: [s(N.Text, {
        children: t("pixelCreationNamedExportHint")
      }), s("label", {
        htmlFor: "pixel-action-export-name",
        children: t("pixelCreationActionName")
      }), s(k, {
        id: "pixel-action-export-name",
        autoFocus: !0,
        maxLength: 80,
        value: n,
        disabled: i,
        placeholder: t("pixelCreationActionNamePlaceholder"),
        status: n && !v ? "error" : void 0,
        onChange: r => {
          p(r.target.value), f([]), o(!1), u(null)
        },
        onPressEnter: () => {
          P()
        }
      }), n && !v ? s(N.Text, {
        type: "danger",
        children: t("pixelCreationActionNameInvalid")
      }) : null, l ? s($, {
        type: "error",
        showIcon: !0,
        title: t("pixelCreationNamedExportFailed")
      }) : null, s(U, {
        value: y
      }), d.length > 0 ? S(B, {
        children: [s(N.Text, {
          type: "secondary",
          children: t("pixelCreationNamedExportReady")
        }), s(A, {
          wrap: !0,
          children: d.map(r => s("a", {
            href: r.url,
            download: r.name,
            children: r.name
          }, r.name))
        })]
      }) : null]
    })
  })
}
export {
  q as
  default
};