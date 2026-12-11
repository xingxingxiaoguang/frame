import {
  _ as m
} from "../78079857a09f8701/preload-runtime.js";

function u(e) {
  return new Promise((r, o) => {
    const a = new FileReader;
    a.onload = () => typeof a.result == "string" ? r(a.result) : o(new Error("Invalid processed image")), a.onerror = () => o(a.error ?? new Error("Processed image could not be saved")), a.readAsDataURL(e)
  })
}
async function p(e, r, o) {
  if (!e.input?.skipCutout || e.input.autoPostprocess === !1 || e.result.image?.dataUrl || !e.result.originalImage?.dataUrl) return e;
  r.throwIfAborted();
  const {
    processPixelCreationOneClick: a
  } = await m(async () => {
    const {
      processPixelCreationOneClick: t
    } = await import("../ace15b37bdf8422a/pixelCreationOneClick.js");
    return {
      processPixelCreationOneClick: t
    }
  }, []), i = await a(e.result.originalImage.dataUrl, e.result.originalAnimation?.dataUrl ?? "", e.duration, r, o);
  try {
    const t = async c => {
      const n = await fetch(c, {
        signal: r
      });
      if (!n.ok) throw new Error("Processed result could not be read");
      return u(await n.blob())
    }, [s, l] = await Promise.all([t(i.imageUrl), t(i.animationUrl)]);
    return r.throwIfAborted(), {
      ...e,
      result: {
        ...e.result,
        image: {
          dataUrl: s,
          mimeType: "image/png",
          filename: "pixel-creation-sequence.png"
        },
        animation: {
          dataUrl: l,
          mimeType: "image/gif",
          filename: "pixel-creation-animation.gif"
        }
      }
    }
  } finally {
    URL.revokeObjectURL(i.imageUrl), URL.revokeObjectURL(i.animationUrl)
  }
}
export {
  p as autoPostprocessPixelCreationResult
};