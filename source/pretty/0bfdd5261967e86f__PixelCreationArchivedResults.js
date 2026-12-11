import {
  x as we,
  u as b,
  b as M,
  d as z,
  j as u,
  M as Ae,
  a as r,
  F as de,
  f as ue,
  B as P,
  e as E,
  l as he,
  E as ke,
  i as Re,
  S as fe,
  I as Ne,
  D as Ue
} from "../8d6aa5e6289fd276/shared-runtime.js";
import {
  u as me,
  ab as Pe,
  a_ as Se
} from "../02b22efa3a57bd0d/creation-core.js";
import {
  J as ge
} from "../c4cfec9706b692d6/vendor-archive.js";
import "../5f91c019e07b96ed/vendor-gif-decoder.js";
import "../5095760aa7cb5981/vendor-gif-encoder.js";
import "../78079857a09f8701/preload-runtime.js";
import "../53f5577791216043/vendor-runtime.js";
import "../447d0fc428614abf/_commonjs-dynamic-modules.js";
const xe = "pixelwork-free-sequence-results",
  D = /^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=\r\n]+$/i,
  K = /^data:audio\/mpeg;base64,[a-z0-9+/=\r\n]+$/i,
  Oe = new Set(["astra-90", "astra-126", "astra-156", "astra-192", "half-second", "one-second", "one-half-seconds", "two-seconds"]),
  k = t => !!t && typeof t == "object" && !Array.isArray(t),
  g = () => {
    throw new Error("Invalid Pixelwork result backup")
  };
async function Ee(t, O, s) {
  const n = new ge,
    o = [];
  for (const [c, d] of t.entries()) {
    const h = await O(d);
    if (!h) throw new Error("Saved result unavailable");
    let R = 0;
    const N = new Map,
      e = async a => {
        if (a instanceof Blob) {
          const l = `assets/${c+1}/${++R}.bin`;
          return n.file(l, await a.arrayBuffer()), {
            $pixelCreationAsset: l,
            kind: "blob",
            mime: a.type
          }
        }
        if (typeof a == "string" && (D.test(a) || K.test(a))) {
          const l = N.get(a);
          if (l) return l;
          const p = a.slice(5, a.indexOf(";")),
            v = K.test(a),
            w = `assets/${c+1}/${++R}.${v?"mp3":p.slice(6)}`;
          n.file(w, a.slice(a.indexOf(",") + 1), {
            base64: !0
          });
          const S = {
            $pixelCreationAsset: w,
            kind: v ? "audio" : "image",
            mime: p
          };
          return N.set(a, S), S
        }
        if (Array.isArray(a)) return Promise.all(a.map(e));
        if (k(a)) {
          const l = {};
          for (const [p, v] of Object.entries(a)) l[p] = await e(v);
          return l
        }
        return a
      }, A = `results/${c+1}.json`;
    n.file(A, JSON.stringify(await e(h))), o.push(A), s?.(c + 1, t.length)
  }
  return n.file("manifest.json", JSON.stringify({
    format: xe,
    version: 1,
    exportedAt: Date.now(),
    results: o
  })), n.generateAsync({
    type: "blob",
    compression: "DEFLATE",
    compressionOptions: {
      level: 1
    },
    streamFiles: !0
  })
}

function $e(t) {
  if (!k(t) || typeof t.id != "string" || !t.id.trim() || t.id.length > 512 || typeof t.createdAt != "number" || !Number.isFinite(t.createdAt) || !Oe.has(String(t.duration)) || typeof t.backgroundColor != "string" || t.prompt !== void 0 && typeof t.prompt != "string" || !k(t.result)) return g();
  let O = !1;
  const s = t.result.audio;
  if (s !== void 0 && (!k(s) || typeof s.dataUrl != "string" || !K.test(s.dataUrl) || s.filename !== void 0 && typeof s.filename != "string")) return g();
  for (const n of ["image", "animation", "originalImage", "originalAnimation"]) {
    const o = t.result[n];
    if (o !== void 0) {
      if (!k(o) || o.dataUrl !== void 0 && (typeof o.dataUrl != "string" || !D.test(o.dataUrl)) || o.filename !== void 0 && typeof o.filename != "string" || o.mimeType !== void 0 && typeof o.mimeType != "string") return g();
      o.dataUrl && (O = !0)
    }
  }
  if (!O) return g();
  if (t.input != null) {
    const n = t.input;
    if (!k(n) || n.version !== 1 || typeof n.prompt != "string") return g();
    for (const c of ["gifFreePrompt", "gifModularPrompt"])
      if (n[c] !== void 0 && (typeof n[c] != "string" || n[c].length > 8e3)) return g();
    for (const c of ["edgeExpansion", "referenceOptions", "endSubjectPosition"])
      if (!k(n[c])) return g();
    for (const c of ["reference", "endReference"]) {
      const d = n[c];
      if (d != null && (!k(d) || !(d.blob instanceof Blob) || typeof d.name != "string" || typeof d.lastModified != "number")) return g()
    }
    for (const c of ["preparedReference", "preparedEndReference"]) {
      const d = n[c];
      if (d != null && (!k(d) || typeof d.dataUrl != "string" || !D.test(d.dataUrl))) return g()
    }
    const o = n.motionGif;
    if (o != null && (!k(o) || typeof o.image != "string" || !D.test(o.image)) || n.additionalReferences !== void 0 && (!Array.isArray(n.additionalReferences) || n.additionalReferences.some(c => !k(c) || typeof c.image != "string" || !D.test(c.image)))) return g()
  }
  return t
}
async function Le(t, O) {
  const s = await ge.loadAsync(await t.arrayBuffer()),
    n = JSON.parse(await (s.file("manifest.json") ?? g()).async("string"));
  if (!k(n) || n.format !== xe || n.version !== 1 || !Array.isArray(n.results) || n.results.length === 0 || n.results.some(d => typeof d != "string" || !/^results\/\d+\.json$/.test(d)) || new Set(n.results).size !== n.results.length) return g();
  const o = [],
    c = new Set;
  for (const d of n.results) {
    const h = new Map,
      R = async (e, A = 0) => {
        if (A > 30) return g();
        if (Array.isArray(e)) return Promise.all(e.map(l => R(l, A + 1)));
        if (!k(e)) return e;
        if ("$pixelCreationAsset" in e) {
          const {
            $pixelCreationAsset: l,
            kind: p,
            mime: v
          } = e;
          if (typeof l != "string" || !/^assets\/\d+\/\d+\.(?:[a-z]+|mp3)$/.test(l) || p !== "blob" && p !== "image" && p !== "audio" || typeof v != "string" || p === "image" && !/^image\/(png|jpeg|webp|gif)$/.test(v) || p === "audio" && v !== "audio/mpeg") return g();
          const w = `${l}:${p}:${v}`;
          if (h.has(w)) return h.get(w);
          const S = s.file(l) ?? g(),
            C = p === "blob" ? new Blob([await S.async("arraybuffer")], {
              type: v
            }) : `data:${v};base64,${await S.async("base64")}`;
          return h.set(w, C), C
        }
        const a = {};
        for (const [l, p] of Object.entries(e)) {
          if (["__proto__", "constructor", "prototype"].includes(l)) return g();
          a[l] = await R(p, A + 1)
        }
        return a
      }, N = $e(await R(JSON.parse(await (s.file(d) ?? g()).async("string"))));
    if (c.has(N.id)) return g();
    c.add(N.id), o.push(N), O?.(o.length, n.results.length)
  }
  return o
}
const H = 12;

function Te(t) {
  return {
    reference: t.input?.preparedReference?.dataUrl || "",
    sequence: t.result.image?.dataUrl || t.result.originalImage?.dataUrl || "",
    animation: t.result.animation?.dataUrl || t.result.originalAnimation?.dataUrl || ""
  }
}

function je({
  item: t,
  activeId: O,
  disabled: s,
  loadResult: n,
  onDetail: o,
  onSelect: c,
  onRemove: d
}) {
  const {
    t: h,
    lang: R
  } = me(), N = M(null), [e, A] = b(!1), [a, l] = b(null), [p, v] = b(!1), [w, S] = b(!1);
  return z(() => {
    const C = new IntersectionObserver(U => {
      U.some(x => x.isIntersecting) && (A(!0), C.disconnect())
    }, {
      rootMargin: "160px"
    });
    return N.current && C.observe(N.current), () => C.disconnect()
  }, []), z(() => {
    if (!e) return;
    let C = !1,
      U = "";
    return n(t.entry.id).then(x => {
      if (C) return;
      if (!x) throw new Error("Result unavailable");
      const $ = Te(x);
      !$.reference && x.input?.reference?.blob && (U = URL.createObjectURL(x.input.reference.blob), $.reference = U), l($)
    }).catch(() => {
      C || v(!0)
    }), () => {
      C = !0, U && URL.revokeObjectURL(U)
    }
  }, [e, t.entry.id, n]), u("article", {
    ref: N,
    className: `pixel-archive-card${O===t.entry.id?" is-active":""}`,
    children: [u("div", {
      className: "pixel-archive-card-heading",
      children: [r("strong", {
        children: h("pixelCreationResultTab", {
          count: t.number
        })
      }), r("time", {
        children: new Date(t.entry.createdAt).toLocaleString(R === "zh" ? "zh-CN" : R === "ja" ? "ja-JP" : "en-US")
      }), r("span", {
        className: `pixel-archive-badge${t.recent?" is-recent":""}`,
        children: h(t.recent ? "pixelCreationArchiveRecentBadge" : "pixelCreationArchiveOlderBadge")
      }), u("div", {
        className: "pixel-archive-card-actions-top",
        children: [r(P, {
          size: "small",
          disabled: s,
          onClick: o,
          children: h("pixelCreationArchiveViewDetails")
        }), r(P, {
          size: "small",
          type: "primary",
          disabled: s,
          onClick: c,
          children: h("pixelCreationArchiveOpenEditor")
        })]
      })]
    }), r("button", {
      type: "button",
      className: "pixel-archive-media-pair",
      disabled: s,
      "aria-label": h("pixelCreationArchiveDetails", {
        count: t.number
      }),
      onClick: o,
      children: [
        [a?.reference, "pixelCreationReferenceTitle"],
        [a?.animation || a?.sequence, a?.animation ? "pixelCreationAnimationPreview" : "pixelCreationResultTitle"]
      ].map(([C, U], x) => u("span", {
        className: "pixel-archive-media",
        children: [r("span", {
          className: "pixel-archive-media-label",
          children: h(U)
        }), r("span", {
          className: "pixel-archive-checker",
          children: C ? r("img", {
            src: C,
            loading: "lazy",
            decoding: "async",
            alt: h(U)
          }) : !a && !p ? r(he, {
            size: "small"
          }) : r("span", {
            className: "pixel-archive-placeholder",
            children: h(p ? "pixelCreationCacheLoadFailed" : x ? "pixelCreationResultEmpty" : "pixelCreationArchiveNoReference")
          })
        })]
      }, x))
    }), u("div", {
      className: "pixel-archive-card-body",
      children: [r(E.Paragraph, {
        ellipsis: {
          rows: 2
        },
        className: "pixel-archive-prompt",
        children: t.entry.prompt || h("pixelCreationArchiveNoPrompt")
      }), r("div", {
        className: "pixel-archive-card-actions",
        children: r(P, {
          type: "text",
          danger: !0,
          icon: r(Ue, {}),
          loading: w,
          disabled: s || w,
          "aria-label": h("pixelCreationArchiveDelete", {
            count: t.number
          }),
          onClick: () => {
            S(!0), d().finally(() => S(!1))
          }
        })
      })]
    })]
  })
}

function _e({
  entries: t,
  activeId: O,
  disabled: s,
  loadResult: n,
  onSelect: o,
  onRemove: c,
  onClose: d,
  onImported: h,
  onBusyChange: R,
  onClearCache: N
}) {
  const {
    t: e
  } = me(), {
    message: A
  } = we.useApp(), [a, l] = b(!1), [p, v] = b(!1), w = M(!1), S = M(null), C = M(null), [U, x] = b(1), [$, X] = b(""), [F, Y] = b("all"), [G, ee] = b("newest"), [f, te] = b(null), [Q, re] = b(!1), [ye, ie] = b(!1), [V, ne] = b(!1), [ae, ve] = b(""), I = M(0), oe = M(null);
  z(() => {
    if (!a) return;
    const i = y => {
        S.current?.contains(y.target) || l(!1)
      },
      m = y => {
        y.key === "Escape" && (y.stopPropagation(), l(!1))
      };
    return document.addEventListener("pointerdown", i), document.addEventListener("keydown", m, !0), () => {
      document.removeEventListener("pointerdown", i), document.removeEventListener("keydown", m, !0)
    }
  }, [a]), z(() => () => {
    I.current++
  }, []), z(() => {
    let i = "",
      m = f?.data.input?.preparedReference?.dataUrl || "";
    const y = f?.data.input?.reference?.blob;
    return !m && y && (i = URL.createObjectURL(y), m = i), ve(m), () => {
      i && URL.revokeObjectURL(i)
    }
  }, [f]), z(() => {
    oe.current?.scrollTo(0, 0)
  }, [U, $, F, G, f?.item.entry.id]);
  const le = Math.max(0, t.length - 6),
    se = $.trim().toLowerCase(),
    q = t.map((i, m) => ({
      entry: i,
      number: m + 1,
      recent: m >= le
    })).filter(i => (F === "all" || (F === "recent" ? i.recent : !i.recent)) && (!se || `${i.entry.id} ${i.entry.prompt||""} ${e("pixelCreationResultTab",{count:i.number})}`.toLowerCase().includes(se)));
  G === "newest" && q.reverse();
  const J = Math.max(1, Math.ceil(q.length / H)),
    T = Math.max(1, Math.min(Math.round(U), J)),
    ce = q.slice((T - 1) * H, T * H),
    pe = async (i, m) => {
      if (s || w.current) return;
      w.current = !0, v(!0), R(!0), l(!1);
      const y = "pixel-archive-transfer",
        W = (B, L) => A.loading({
          key: y,
          duration: 0,
          content: e(i === "export" ? "pixelCreationBackupExporting" : "pixelCreationBackupImporting", {
            current: B,
            total: L
          })
        });
      W(0, i === "export" ? t.length : 0);
      try {
        if (i === "export") {
          const B = await Ee(t.map(be => be.id), n, W),
            L = URL.createObjectURL(B),
            j = document.createElement("a");
          j.href = L, j.download = `pixelwork-results-${new Date().toISOString().replace(/[:.]/g,"-")}.zip`, document.body.appendChild(j), j.click(), j.remove(), setTimeout(() => URL.revokeObjectURL(L), 6e4), A.success({
            key: y,
            content: e("pixelCreationBackupExported", {
              count: t.length
            })
          })
        } else if (m) {
          const B = await Le(m, W),
            L = await Se(B, new Set(t.map(j => j.id)));
          h(L), X(""), Y("all"), ee("newest"), x(1), A.success({
            key: y,
            content: e("pixelCreationBackupImported", {
              count: L.length,
              skipped: B.length - L.length
            })
          })
        }
      } catch {
        A.error({
          key: y,
          content: e(i === "export" ? "pixelCreationBackupExportFailed" : "pixelCreationBackupImportFailed")
        })
      } finally {
        w.current = !1, v(!1), R(!1)
      }
    }, Ce = async i => {
      const m = ++I.current;
      re(!0), ie(!1);
      try {
        const y = await n(i.entry.id);
        if (m !== I.current) return;
        if (!y) throw new Error("Result unavailable");
        te({
          item: i,
          data: y
        }), ne(!y.result.image?.dataUrl && !y.result.animation?.dataUrl)
      } catch {
        m === I.current && ie(!0)
      } finally {
        m === I.current && re(!1)
      }
    }, _ = f && (V ? f.data.result.originalImage?.dataUrl : f.data.result.image?.dataUrl), Z = f && (V ? f.data.result.originalAnimation?.dataUrl : f.data.result.animation?.dataUrl);
  return u(Ae, {
    open: !0,
    title: u("div", {
      className: "pixel-archive-header",
      children: [u("div", {
        className: "pixel-archive-header-title",
        children: [f && r(P, {
          onClick: () => te(null),
          children: e("pixelCreationArchiveBack")
        }), u("span", {
          children: [e("pixelCreationArchive"), " · ", f ? e("pixelCreationResultTab", {
            count: f.item.number
          }) : e("pixelCreationArchiveTotal", {
            count: t.length
          })]
        })]
      }), !f && u("div", {
        className: "pixel-archive-header-controls",
        children: [r(Re.Search, {
          allowClear: !0,
          "aria-label": e("pixelCreationArchiveSearch"),
          placeholder: e("pixelCreationArchiveSearch"),
          value: $,
          onChange: i => {
            X(i.target.value), x(1)
          }
        }), r(fe, {
          "aria-label": e("pixelCreationArchiveScope"),
          value: F,
          onChange: i => {
            Y(i), x(1)
          },
          options: [{
            value: "all",
            label: e("pixelCreationArchiveAll", {
              count: t.length
            })
          }, {
            value: "recent",
            label: e("pixelCreationArchiveRecent", {
              count: Math.min(6, t.length)
            })
          }, {
            value: "older",
            label: e("pixelCreationArchiveOlder", {
              count: le
            })
          }]
        }), r(fe, {
          "aria-label": e("pixelCreationArchiveSort"),
          value: G,
          onChange: i => {
            ee(i), x(1)
          },
          options: [{
            value: "newest",
            label: e("pixelCreationArchiveNewest")
          }, {
            value: "oldest",
            label: e("pixelCreationArchiveOldest")
          }]
        }), r(E.Text, {
          className: "pixel-archive-total",
          type: "secondary",
          children: e("pixelCreationArchiveTotal", {
            count: q.length
          })
        }), u(ue, {
          className: "pixel-archive-pagination",
          children: [r(P, {
            "aria-label": e("pixelCreationArchivePrevious"),
            disabled: T <= 1,
            onClick: () => x(T - 1),
            children: "←"
          }), r(Ne, {
            "aria-label": e("pixelCreationArchivePage"),
            min: 1,
            max: J,
            precision: 0,
            value: T,
            style: {
              width: 64
            },
            onChange: i => {
              i != null && x(i)
            }
          }), u(E.Text, {
            children: ["/ ", J]
          }), r(P, {
            "aria-label": e("pixelCreationArchiveNext"),
            disabled: T >= J,
            onClick: () => x(T + 1),
            children: "→"
          })]
        }), u("div", {
          className: "pixel-archive-more",
          ref: S,
          children: [r(P, {
            "aria-label": e("pixelCreationArchiveMore"),
            "aria-haspopup": "menu",
            "aria-expanded": a,
            disabled: s || Q,
            loading: p,
            onClick: () => l(i => !i),
            children: "…"
          }), a && u("div", {
            className: "pixel-archive-more-menu",
            role: "menu",
            "aria-label": e("pixelCreationArchiveMore"),
            children: [r(P, {
              role: "menuitem",
              type: "text",
              block: !0,
              disabled: s || t.length === 0,
              onClick: () => {
                pe("export")
              },
              children: e("pixelCreationBackupExport")
            }), r(P, {
              role: "menuitem",
              type: "text",
              block: !0,
              disabled: s,
              onClick: () => {
                l(!1), C.current?.click()
              },
              children: e("pixelCreationBackupImport")
            }), r(P, {
              role: "menuitem",
              type: "text",
              danger: !0,
              block: !0,
              disabled: s,
              onClick: () => {
                l(!1), N()
              },
              children: e("pixelCreationArchiveClearCache")
            })]
          })]
        })]
      })]
    }),
    className: "pixel-archive-modal",
    width: "100vw",
    style: {
      top: 0,
      paddingBottom: 0,
      maxWidth: "100vw"
    },
    footer: null,
    closable: !p,
    maskClosable: !p,
    keyboard: !p,
    onCancel: () => {
      w.current || d()
    },
    children: [r("input", {
      ref: C,
      hidden: !0,
      type: "file",
      accept: ".zip,application/zip",
      onChange: i => {
        const m = i.target.files?.[0];
        i.target.value = "", m && pe("import", m)
      }
    }), r("div", {
      className: "pixel-archive-content",
      ref: oe,
      children: f ? u(de, {
        children: [r("div", {
          className: "pixel-archive-detail-actions",
          children: u(ue, {
            wrap: !0,
            children: [r(P, {
              type: "primary",
              disabled: s,
              onClick: () => {
                o(f.item.entry)
              },
              children: e("pixelCreationArchiveOpenEditor")
            }), f.data.result.image?.dataUrl && f.data.result.originalImage?.dataUrl && r(P, {
              onClick: () => ne(i => !i),
              children: e(V ? "pixelCreationSwitchToCutout" : "pixelCreationSwitchToOriginal")
            })]
          })
        }), u("div", {
          className: "pixel-archive-detail-grid",
          children: [ae && u("section", {
            children: [r(E.Title, {
              level: 5,
              children: e("pixelCreationReferenceTitle")
            }), r("div", {
              className: "pixel-archive-detail-reference pixel-archive-checker",
              children: r("img", {
                src: ae,
                alt: e("pixelCreationReferenceTitle")
              })
            })]
          }), u("section", {
            children: [r(E.Title, {
              level: 5,
              children: e("pixelCreationAnimationPreview")
            }), _ ? r(Pe, {
              sequenceUrl: _,
              animationUrl: Z || void 0,
              duration: f.data.duration,
              label: e("pixelCreationAnimationPreview")
            }) : Z && r("img", {
              src: Z,
              alt: e("pixelCreationAnimationPreview")
            })]
          }), _ && u("section", {
            children: [r(E.Title, {
              level: 5,
              children: e("pixelCreationSequencePreview")
            }), r("div", {
              className: "pixel-archive-detail-sheet pixel-archive-checker",
              children: r("img", {
                src: _,
                alt: e("pixelCreationSequencePreview")
              })
            })]
          })]
        }), r(E.Title, {
          level: 5,
          children: e("pixelCreationPrompt")
        }), r(E.Paragraph, {
          className: "pixel-archive-detail-prompt",
          children: f.data.prompt || e("pixelCreationArchiveNoPrompt")
        })]
      }) : u(de, {
        children: [Q && r(he, {
          size: "small"
        }), ye && r(E.Paragraph, {
          role: "alert",
          type: "danger",
          children: e("pixelCreationCacheLoadFailed")
        }), ce.length ? r("div", {
          className: "pixel-archive-gallery",
          children: ce.map(i => r(je, {
            item: i,
            activeId: O,
            disabled: s || Q,
            loadResult: n,
            onDetail: () => {
              Ce(i)
            },
            onSelect: () => {
              o(i.entry)
            },
            onRemove: () => c(i.entry.id)
          }, i.entry.id))
        }) : r(ke, {
          description: e($ ? "pixelCreationArchiveNoMatches" : "pixelCreationArchiveEmpty")
        })]
      })
    })]
  })
}
export {
  _e as
  default
};