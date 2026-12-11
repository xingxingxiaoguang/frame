import {
  _ as ve
} from "../78079857a09f8701/preload-runtime.js";
import {
  J as Ke,
  a as r,
  K as Ns,
  u as o,
  d as Q,
  b as P,
  h as qo,
  c as Gs,
  m as x,
  j as l,
  M as Br,
  e as b,
  f as A,
  I as zr,
  A as jr,
  B as y,
  L as Ve,
  l as te,
  n as Xi,
  N as Ji,
  p as Nr,
  q as Pe,
  O as Dn,
  F as Fe,
  Q as Ho,
  C as ae,
  U as Vo,
  S as $e,
  i as $o,
  w as qs,
  R as Hs,
  V as Vs,
  W as $s,
  X as Dt,
  v as Ws,
  o as Wo,
  Y as Ks,
  Z as Qs,
  _ as Ys,
  $ as Xs
} from "../8d6aa5e6289fd276/shared-runtime.js";
import {
  u as Js,
  a as Zs,
  b as ec,
  c as tc,
  r as Bn,
  p as Ko,
  P as Zi,
  d as Qo,
  E as ir,
  D as ar,
  e as rc,
  s as Yo,
  i as or,
  f as nc,
  g as oe,
  h as ea,
  j as zn,
  G as ic,
  k as ta,
  l as ac,
  M as ra,
  m as oc,
  n as Xo,
  o as Jo,
  q as na,
  t as Gr,
  v as Zo,
  w as mt,
  x as jn,
  y as ia,
  z as lc,
  A as sc,
  B as qr,
  C as cc,
  F as dc,
  H as el,
  I as uc,
  J as pc,
  K as fc,
  L as gc,
  N as mc,
  R as tl,
  O as hc,
  Q as rl,
  S as xc,
  T as Cc,
  U as bc,
  V as aa,
  W as nl,
  X as il,
  Y as Nn,
  Z as al,
  _ as oa,
  $ as ol,
  a0 as yc,
  a1 as wc,
  a2 as Rc,
  a3 as Pc,
  a4 as ll,
  a5 as la,
  a6 as kc,
  a7 as vc,
  a8 as Gn,
  a9 as sa,
  aa as Ac,
  ab as Sc,
  ac as Tc,
  ad as Ec,
  ae as Ic,
  af as _c,
  ag as Oc,
  ah as sl,
  ai as cl,
  aj as Lc,
  ak as dl,
  al as Vr,
  am as Fc,
  an as Uc,
  ao as Mc,
  ap as Dc,
  aq as Bc,
  ar as ul,
  as as zc,
  at as jc,
  au as Nc,
  av as Gc,
  aw as qc,
  ax as pl,
  ay as fl,
  az as Hc,
  aA as Vc,
  aB as $c,
  aC as Wc,
  aD as Kc,
  aE as Qc,
  aF as Yc,
  aG as Xc,
  aH as Jc,
  aI as Zc,
  aJ as ed,
  aK as td,
  aL as lr,
  aM as gl,
  aN as rd,
  aO as nd,
  aP as id,
  aQ as ml,
  aR as ad,
  aS as od,
  aT as ld,
  aU as sd,
  aV as cd,
  aW as dd,
  aX as yl,
  aY as ud,
  aZ as pd
} from "../02b22efa3a57bd0d/creation-core.js";
import "../5f91c019e07b96ed/vendor-gif-decoder.js";
import "../5095760aa7cb5981/vendor-gif-encoder.js";
const fd = Ke(() => ve(() => import("../175813613b23f9aa/RoninProSheetPro.js"), [])),
  gd = Ke(() => ve(() => import("../0bfdd5261967e86f/PixelCreationArchivedResults.js"), [])),
  md = Ke(() => ve(() => import("../e83b2d5cc8dfd223/PixelCreationResultMatte.js"), [])),
  hd = Ke(() => ve(() => import("../3e13a50e46fe5d4e/PixelCreationResultQuantize.js"), [])),
  xd = Ke(() => ve(() => import("../b035e61d7dd1ea9c/PixelCreationResultScale.js"), [])),
  Cd = Ke(() => ve(() => import("../f7563371816f791d/PixelCreationResultHsl.js"), [])),
  bd = Ke(() => ve(() => import("../b0ded30f31b917e8/PixelCreationEdgeCleanup.js"), [])),
  yd = Ke(() => ve(() => import("../da40197139924cfc/PixelCreationContinue.js"), [])),
  wd = Ke(() => ve(() => import("../e78c41cd7ad51696/PixelCreationNamedExport.js"), [])),
  $r = 15 * 1024 * 1024,
  Ce = "frameronin_pixel_creation_prompt",
  ca = "frameronin_pixel_creation_preview_background_mode",
  hl = "frameronin_pixel_creation_preview_background_color",
  We = "#637bd2",
  xl = 32,
  qn = {
    custom: 0,
    fable: 0,
    mythos: 0,
    astra: 0,
    optus: 0,
    optuslite: 0,
    optusspark: 0,
    high: 0,
    medium: 0,
    low: 0
  },
  Qr = {
    white: "#ffffff",
    green: "#00ff00",
    blue: "#0000ff",
    purple: "#800080",
    magenta: "#ff00ff",
    cyan: "#00ffff",
    black: "#000000",
    gray: "#808080",
    red: "#ff0000",
    yellow: "#ffff00"
  },
  Cl = {
    "#111111": "black",
    "#00b140": "green",
    "#1683ff": "blue",
    "#7b3fc6": "purple",
    "#ff00a8": "magenta",
    "#00cfd1": "cyan",
    "#e53935": "red",
    "#f3cf36": "yellow"
  };

function ke(d) {
  return d.startsWith("#") ? d : Qr[d]
}

function Wr(d) {
  const f = d.trim().replace(/^#/, "");
  return /^[0-9a-f]{6}$/i.test(f) ? `#${f.toLowerCase()}` : null
}
const Rd = {
  position: "absolute",
  inset: 0,
  borderRadius: 8,
  background: "rgba(239, 242, 252, 0.7)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

function Pd({
  initialReference: d,
  initialEffectTemplate: f,
  onBack: j,
  embedded: Ae = !1,
  onBusyChange: ue
}) {
  const {
    t,
    lang: Ue
  } = Js();
  Zs();
  const {
    addImage: pe
  } = Ns(), [be, Qe] = o(!1), [Rl, Pl] = o(!0);
  Q(() => (sa(!0), () => {
    sa(!1)
  }), []);
  const [Bt, ua] = o(!1), [zt, Wn] = o(!1), [Yr, kl] = o(!1), [Kn, pa] = o(!0), C = ec(be), [S, Qn] = o(f), Xr = P(null), w = tc({
    launch: S,
    activity: C,
    paidMode: be,
    onResult: (e, n) => {
      if (O) {
        Xr.current = {
          entry: e,
          persisted: n
        };
        return
      }
      n || je.current.set(e.id, e), it(i => [...i.filter(a => a.id !== e.id), qr(e)]), Ut(e, !1)
    }
  }), [vl, fa] = o(), [E, ye] = o(() => Bn(Ce, "")), Ye = P({
    free: "",
    modular: ""
  }), [jt, Al] = o(!1), ga = P(!1), ma = qo(e => {
    ga.current = e, Al(e)
  }, []), [Sl, Yn] = o(null), [Tl, El] = o(!0), Il = Ko(E), Jr = Zi.find(e => Il.includes(e.token)), [Zr, ha] = o("lightning"), ht = P(null), xt = async e => {
    if (!e.trim()) return !1;
    try {
      return await Uc(e), !0
    } catch {
      return x.warning(t("pixelCreationLibrarySaveFailed")), !1
    }
  }, [Me, Nt] = o(null), [g, De] = o(null), [xa, Xe] = o(!1), [_l, Xn] = o(Qo), [Jn, sr] = o(null), Zn = P(!1), [Ct, cr] = o(!1), Gt = P(null), [ei, en] = o(!1), [ti, dr] = o(!1), [ur, Ca] = o(!1), [ri, ba] = o(!1), [Y, ni] = o(null), [Je, ya] = o([]), [H, wa] = o(!1), [Se, bt] = o(null), [L, Be] = o(null), [ii, Ze] = o({
    x: 0,
    y: 0
  }), Z = P({
    x: 0,
    y: 0
  }), [p, le] = o(!1), et = P(!1), [tn, yt] = o({
    ...ir
  }), [rn, wt] = o(!0), [ai, tt] = o(ar.backgroundTolerance), [Ra, rt] = o(ar.internalBackgroundMinPixels), [F, ze] = o("white"), [oi, nn] = o("#ffffff"), pr = F.startsWith("#"), an = pr && !Wr(oi);
  Q(() => {
    F.startsWith("#") && nn(F)
  }, [F]);
  const [li, Ee] = o({
    x: 0,
    y: 0
  }), Pa = !0, [qt, on] = o(!1), [ee, nt] = o("two-seconds"), [m, ln] = o("low"), [Ol, Ll] = o(!1);
  Q(() => {
    const e = n => {
      n.key.toLowerCase() !== "a" || n.repeat || n.isComposing || n.ctrlKey || n.altKey || n.metaKey || n.target instanceof Element && n.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]') || Ll(!0)
    };
    return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e)
  }, []);
  const [fe, fr] = o("default"), [sn, ka] = o("ultra"), [we, Rt] = o(!1), [cn, gr] = o(qn.low), [dn, va] = o(!1), [un, si] = o("strong"), [pn, Aa] = o(!0), [mr, Fl] = o([]), re = P(null);
  re.current || (re.current = new rc(Fl));
  const fn = mr.some(e => !e.submitted),
    c = w.busy || fn || mr.length > 0 && !Yo(m),
    Ht = w.busy || mr.length > 0,
    ci = P(!1);
  Q(() => {
    ue?.(Ht || p || jt)
  }, [Ht, p, jt, ue]), Q(() => () => {
    ue?.(!1)
  }, [ue]);
  const hr = 1,
    [Ul, Ml] = o(0),
    [ge, it] = o([]),
    [Sa, gn] = o(!1),
    xr = P(0),
    je = P(new Map),
    [V, Dl] = o(""),
    [O, mn] = o(!0),
    [hn, Bl] = o(!1),
    Cr = P(null),
    Ta = P(!1),
    [zl, di] = o(!1),
    [Te, Ea] = o(!1),
    [jl, Nl] = o(!1),
    Pt = P(!1),
    [Ia, Gl] = o(!1),
    [xn, Cn] = o(null),
    [ql, ui] = o(null),
    [Ie, pi] = o(null),
    [_a, Oa] = o(!1),
    fi = P(!1),
    bn = P(0),
    La = (e, n) => {
      (n.updatedAt ?? 0) < bn.current || (bn.current = n.updatedAt ?? 0, pi({
        apiKey: e,
        task: n
      }), Cn(n.status === "queued" ? Math.max(0, n.queueAhead ?? 0) : null), fa(n.billing?.campaignId || void 0), D(da(n, t)))
    },
    Fa = e => {
      if (!Ie || fi.current) return;
      const n = Ie,
        i = ct.current;
      fi.current = !0, Oa(!0);
      const a = () => {
        fi.current = !1, Oa(!1)
      };
      Br.confirm({
        title: t(e === "cancel" ? "pixelCreationCancelQueue" : "pixelCreationUpgradeQueue", {
          count: n.task.upgradeUses ?? 0
        }),
        content: t(e === "cancel" ? n.task.idleOnly ? "pixelCreationCancelIdleQueueHint" : "pixelCreationCancelQueueHint" : "pixelCreationUpgradeQueueHint", {
          count: n.task.upgradeUses ?? 0
        }),
        onCancel: a,
        onOk: async () => {
          try {
            const s = await nd({
              apiKey: n.apiKey,
              taskId: n.task.id,
              action: e,
              expectedUses: n.task.upgradeUses
            });
            ct.current === i && La(n.apiKey, s), e === "cancel" ? (i?.abort(), x.info(t("pixelCreationQueueCancelled"))) : (ct.current === i && Qe(!0), x.success(t("pixelCreationQueueUpgraded")))
          } catch (s) {
            x.error(bl(s, t))
          } finally {
            a()
          }
        }
      })
    },
    [Ua, D] = o(""),
    [br, Hl] = o(""),
    [Ma, Vl] = o("pixel-create.png"),
    [yn, $l] = o(""),
    [Vt, Da] = o(!1),
    [gi, yr] = o(null),
    [Wl, mi] = o(null);
  Q(() => {
    wr.current || yr(null)
  }, [V]);
  const wr = P(null);
  Q(() => () => wr.current?.abort(), []);
  const [Ba, Kl] = o("pixel-creation-animation.gif"), [me, Ql] = o(""), [za, Yl] = o("pixel-creation-original-sequence.png"), [at, Xl] = o(""), [wn, Jl] = o(""), [Zl, es] = o("pixel-creation-sound-effects.mp3"), [ja, ts] = o("pixel-creation-original-animation.gif"), [Na, _e] = o("cutout"), [X, rs] = o("two-seconds"), [Rn, ns] = o("white"), [hi, Ga] = o(() => Bn(ca, "solid") === "checkerboard" ? "checkerboard" : "solid"), [xi, is] = o(() => {
    const e = Bn(hl, "#e7ded2");
    return /^#[\da-f]{6}$/i.test(e) ? e : "#e7ded2"
  }), kt = hi === "checkerboard" ? {
    backgroundColor: "#ffffff",
    backgroundImage: "conic-gradient(#d9d9d9 25%, #ffffff 0 50%, #d9d9d9 0 75%, #ffffff 0)",
    backgroundSize: "20px 20px"
  } : {
    backgroundColor: xi,
    backgroundImage: "none"
  }, [qa, ot] = o(0), [he, Ci] = o(!1), [Ha, Va] = o(null), [Pn, vt] = o(null), ne = P(null), [At, Ne] = o(!1), [as, St] = o(!1), [os, Tt] = o(!1), [ls, $t] = o(!1), [ss, Et] = o(!1), [Re, kn] = o(""), lt = P(null), [$a, Wa] = o(!1), [Ka, Qa] = o(null), [cs, bi] = o(!1), [Ya, Xa] = o(!1), yi = P(!1), [ds, Ja] = o(!1), wi = P(null), [st, Za] = o(!1), Ri = P(null), [Ge, vn] = o(!1), [us, Pi] = o(0), [N, ki] = o(null), [Rr, vi] = o(""), [Ai, Si] = o(), [U, Ti] = o([]), [eo, to] = o("3:1"), [It, Ei] = o(8), [G, Pr] = o(null), [ps, Wt] = o(!1), [fs, An] = o(null), [Kt, ro] = o({
    start: 0,
    end: 1,
    count: 2
  }), gs = U.filter(e => e >= Kt.start && e <= Kt.end).length, Sn = U.length, Ii = Math.min(Sn, It), no = Math.ceil(Sn / Math.max(1, Ii)), io = !!N && (Sn > 2048 || Ii * N.frameWidth > 32767 || no * N.frameHeight > 32767 || Ii * no * N.frameWidth * N.frameHeight > 64e6), ao = Kt.start <= Kt.end && gs > 0 && !io, [kr, oo] = o(1), [_i, lo] = o(!1), [qe, Qt] = o(!1), [Oi, so] = o(!1), [se, co] = o(null), [Li, Fi] = o(0), I = ti && Nn(m), Yt = I && or(E), Tn = (e = Y, n = ke(F)) => t("pixelCreationGifDefaultPrompt", zc(e || {
    frames: 56
  }, n)), ms = () => {
    let e;
    Yt ? (Ye.current.modular = E, e = Ye.current.free || jc(E) || Tn()) : (Ye.current.free = E, e = Ye.current.modular || Nc(["", "", "", ""])), ye(e), oe(Ce, e)
  }, uo = e => {
    or(e) && !or(E) && (Ye.current.free = E), ye(e), oe(Ce, e), xt(e)
  };
  Q(() => {
    if (!I || !Y || or(E)) return;
    const e = nc(E, ke(F));
    e !== E && (ye(e), oe(Ce, e))
  }, [I, Y, E, F]);
  const po = I ? ea(Y, g, ur) : g,
    En = ["one-second", "one-half-seconds", "two-seconds"].includes(ee),
    fo = I && (!zn(C.offer?.gifReferenceVersion, m) || !En),
    go = C.offer?.gifFrameRateOptimizationVersion === ic,
    xe = ei && il(m),
    Oe = I || xe,
    _t = xe ? Je : [],
    mo = Gs(() => [...g ? [{
      image: g.dataUrl,
      role: "subject"
    }] : [], ...!Oe && L ? [{
      image: L.dataUrl,
      role: "end"
    }] : [], ...xe ? Je.map(e => ({
      image: e.image,
      role: "additional",
      description: e.description
    })) : []], [g, L, Oe, xe, Je]),
    ho = zt && !ta(C.offer?.soundEffectsVersion, m),
    Ui = C.offer?.internalPromptVersion === "text-v1",
    vr = C.offer?.gifMultiReferenceVersion === ac,
    xo = xe && (C.offer?.multiReferenceVersion !== ra || I && !vr),
    Xt = m === "astra" || m === "fable",
    Mi = xa && !_l && !Ct && !I ? oc(g, Oe ? null : L, m, Xt ? fe : "default", we) : null,
    Co = xa && !Ct && !I && !!Jn && g === Jn.after,
    hs = Xt && [po, Oe ? null : L].some(e => e && !Xo(e.width, e.height, fe)),
    xs = m !== "custom" && !(Xt && fe !== "default") && [g, Oe ? null : L].some(e => e && (e.sourceWidth > 300 || e.sourceHeight > 300)),
    Cs = Jo(C.offer),
    Di = C.offer?.mediumPricingVersion ?? "legacy",
    bo = ((I ? En ? na(ee, m, _t.length) : 0 : Gr(ee, m, we, Di) + Zo(m, _t.length)) + (zt ? 1 : 0)) * hr,
    In = mt(m) && !be,
    Bi = mt(m) && (C.offer?.pricingVersion !== "rh-pricing-v2" || m === "custom" && C.offer?.customModeVersion !== "native-size-50-v1" || jn(m) && C.offer?.experimentalModesVersion !== "fable-mythos-v1" || m === "astra" && fe !== "default" && C.offer?.astraOrientationVersion !== "lh-v1" || m === "fable" && fe === "landscape" && C.offer?.fableOrientationVersion !== "l-v1" || m === "fable" && fe === "portrait" && C.offer?.fablePortraitVersion !== "h-v1"),
    yo = m === "high" && !we && !c && !!C.offer,
    wo = c ? xn : ql,
    bs = Hc(m, we, wo),
    Ro = m === "custom" ? "pixelCreationCustomPaidOnly" : jn(m) ? "pixelCreationExperimentalPaidOnlyHint" : fl(m) ? "pixelCreationOptusPaidOnlyHint" : "pixelCreationAstraPaidOnlyHint",
    ys = m === "custom" ? "pixelCreationCustomPaidOnly" : jn(m) ? "pixelCreationExperimentalPaidOnlyHint" : fl(m) ? "pixelCreationOptusFreeMaintenance" : "pixelCreationAstraFreeMaintenance",
    ct = P(null),
    zi = P(""),
    ji = P(!1),
    Ot = P(null),
    Ar = P(null),
    Sr = P(null),
    M = P(0),
    Jt = P(0),
    Tr = P(null),
    dt = P(0),
    Er = P(null),
    Ni = P(null),
    Zt = P(""),
    ut = P(null),
    _n = P(null),
    Lt = P(null),
    Ir = P(!1),
    $ = P({
      ...ir
    }),
    k = P({
      ...ar
    }),
    er = P(null),
    tr = P(!1);
  Q(() => {
    if (ui(null), !yo || !C.apiKey) return;
    const e = new AbortController;
    let n;
    const i = async () => {
      try {
        if (document.visibilityState === "visible") {
          const a = await _c(C.apiKey, e.signal);
          e.signal.aborted || ui(a?.main.queued ?? null)
        }
      } catch {
        e.signal.aborted || ui(null)
      }
      e.signal.aborted || (n = window.setTimeout(i, 3e4))
    };
    return i(), () => {
      e.abort(), window.clearTimeout(n)
    }
  }, [yo, C.apiKey]), Q(() => () => {
    re.current?.abortAll(), xr.current += 1, dt.current += 1, Ni.current?.abort(), lt.current?.abort(), J(Tr.current), J(ne.current), J(Er.current), Zt.current && URL.revokeObjectURL(Zt.current)
  }, []);
  const _r = (e = !1) => {
      vn(!1), Pi(0), Ni.current?.abort(), dt.current += 1, e || (J(Er.current), Er.current = null, co(null)), Qt(e)
    },
    Ft = () => {
      _r(), Zt.current && URL.revokeObjectURL(Zt.current), Zt.current = "", Za(!1), ki(null), vi(""), Si(void 0), Ti([]), to("3:1"), Ei(8), Pr(null), Wt(!1), oo(1), lo(!1), ut.current = null, Lt.current = null, An(null)
    },
    pt = () => {
      Ft(), Jt.current += 1, J(Tr.current), Tr.current = null, Va(null), Ci(!1)
    },
    On = () => ({
      gifPromptEditorVersion: 1,
      gifFreePrompt: or(E) ? Ye.current.free : E,
      gifModularPrompt: or(E) ? E : Ye.current.modular,
      version: 1,
      solidReference: Ct,
      multiReference: ei,
      additionalReferences: Je,
      gifReference: ti,
      gifUseImageSize: ur,
      gifFrameRateOptimization: ri,
      motionGif: Y,
      prompt: E,
      reference: cl(Me),
      endReference: cl(Se),
      preparedReference: g,
      preparedEndReference: L,
      edgeExpansion: {
        ...$.current
      },
      referenceOptions: {
        ...k.current
      },
      endSubjectPosition: {
        ...Z.current
      },
      showReferenceGrid: Pa,
      attackElement: Zr,
      duration: ee,
      quality: m,
      astraOrientation: fe,
      renderQuality: sn,
      backgroundColor: F,
      pixelStyle: qt,
      pixelCharacterDefaultVersion: 1,
      shrink: cn,
      traditionalBackgroundRemoval: dn,
      skipCutout: Bt,
      generateAudio: zt,
      autoPostprocess: Kn,
      edgeProtection: un,
      pixelGridAlign: pn,
      fanBenefitLine: we,
      paidMode: be
    }),
    Gi = e => {
      Xe(!1), sr(null), M.current += 1, cr(e.solidReference === !0), Gt.current = null, k.current = {
        ...e.referenceOptions
      }, $.current = {
        ...e.edgeExpansion
      }, Z.current = {
        ...e.endSubjectPosition
      };
      const n = e.gifReference ? Oc(e, Tn(e.motionGif || null, ke(e.backgroundColor))) : {
        prompt: e.prompt,
        free: e.gifFreePrompt || e.prompt,
        modular: e.gifModularPrompt || ""
      };
      Ye.current = {
        free: n.free,
        modular: n.modular
      }, ye(n.prompt), oe(Ce, n.prompt), Nt(sl(e.reference)), bt(sl(e.endReference)), en(e.multiReference === !0), ya(e.additionalReferences || []), dr(e.gifReference === !0), ni(e.motionGif || null), Ca(e.gifUseImageSize === !0), ba(e.gifFrameRateOptimization === !0), De(e.preparedReference), Be(e.preparedEndReference), yt({
        ...e.edgeExpansion
      }), Ze({
        ...e.endSubjectPosition
      }), wt(e.referenceOptions.removeBackground), tt(e.referenceOptions.backgroundTolerance), rt(e.referenceOptions.internalBackgroundMinPixels), Ee({
        x: e.referenceOptions.offsetX,
        y: e.referenceOptions.offsetY
      }), ha(e.attackElement), nt(e.duration), ln(e.quality), fr(e.astraOrientation), ka(e.renderQuality), ze(e.backgroundColor), on(e.pixelStyle), gr(e.shrink), va(e.traditionalBackgroundRemoval), ua(e.skipCutout), Wn(e.generateAudio === !0), pa(e.autoPostprocess ?? !0), si(e.edgeProtection), Aa(e.pixelGridAlign), Rt(e.fanBenefitLine), Qe(e.paidMode)
    },
    Ut = (e, n = !0) => {
      lt.current?.abort(), lt.current = null, kn(""), xr.current += 1, n && e && (Qn(e.effectTemplate), e.input ? Gi(e.input) : (ye(e.prompt ?? ""), oe(Ce, e.prompt ?? ""), nt(e.duration), ze(e.backgroundColor))), pt(), J(ne.current), ne.current = null, vt(null), Ne(!1), St(!1), Tt(!1), $t(!1), Et(!1), ot(0), Dl(e?.id || ""), zi.current = e?.id || "", _e("cutout"), rs(e?.duration || "two-seconds"), ns(e?.backgroundColor || "white");
      const i = e?.result;
      Hl(i?.image?.dataUrl || ""), Vl(i?.image?.filename || "pixel-creation-sequence.png"), $l(i?.animation?.dataUrl || ""), Kl(i?.animation?.filename || "pixel-creation-animation.gif"), Ql(i?.originalImage?.dataUrl || ""), Yl(i?.originalImage?.filename || "pixel-creation-original-sequence.png"), Xl(i?.originalAnimation?.dataUrl || ""), Jl(i?.audio?.dataUrl || ""), es(i?.audio?.filename || "pixel-creation-sound-effects.mp3"), ts(i?.originalAnimation?.filename || "pixel-creation-original-animation.gif")
    },
    Po = qo(async e => je.current.get(e) ?? await ia(e), []),
    qi = async e => {
      const n = ++xr.current;
      mn(!0);
      try {
        const i = e ? await Po(e.id) : void 0;
        if (n !== xr.current) return;
        if (e && !i) throw new Error("Saved result unavailable");
        return Ut(i), mn(!1), !0
      } catch {
        return n === xr.current && (mn(!1), x.warning(t("pixelCreationCacheLoadFailed"))), !1
      }
    };
  Q(() => {
    let e = !0;
    return Promise.all([lc(), sc()]).then(async ([n, i]) => {
      if (!e) return;
      const a = n.slice(-6),
        s = a.find(u => u.id === i?.activeResultId) ?? a.at(-1),
        h = s ? await ia(s.id) : void 0;
      if (e && (it(n), Ut(h, !1), !d)) {
        const u = i?.input ?? h?.input;
        u && Gi({
          ...u,
          pixelStyle: u.pixelCharacterDefaultVersion === 1 ? u.pixelStyle : !1
        })
      }
    }).catch(() => {
      e && x.warning(t("pixelCreationCacheLoadFailed"))
    }).finally(() => {
      e && (mn(!1), Bl(!0))
    }), () => {
      e = !1
    }
  }, []), Q(() => {
    if (O || !Xr.current) return;
    const {
      entry: e,
      persisted: n
    } = Xr.current;
    Xr.current = null, n || je.current.set(e.id, e), it(i => [...i.filter(a => a.id !== e.id), qr(e)]), Ut(e, !1)
  }, [O]);
  const Hi = e => {
    Pt.current || Lc(e).catch(() => {
      Ta.current || (Ta.current = !0, x.warning(t("pixelCreationCacheFailed")))
    })
  };
  Q(() => {
    if (S || Pt.current || !hn || p || d && !ci.current) return;
    const e = cc({
        input: On(),
        activeResultId: V
      }),
      n = e.assetsKey !== Cr.current?.assetsKey;
    if (Cr.current = e, n) {
      Hi(e);
      return
    }
    const i = window.setTimeout(() => Hi(e), 250);
    return () => window.clearTimeout(i)
  }, [S, hn, Ct, ei, Je, ti, ur, ri, Y, H, p, Me, Se, g, L, E, V, tn, rn, ai, Ra, F, li, ii, Pa, Zr, ee, m, fe, sn, qt, cn, dn, Bt, zt, Kn, un, pn, we, be]), Q(() => {
    const e = () => {
      Cr.current && Hi(Cr.current)
    };
    return window.addEventListener("pagehide", e), () => {
      window.removeEventListener("pagehide", e), e()
    }
  }, []);
  const ko = async e => {
    if (!ji.current) {
      ji.current = !0;
      try {
        if (await Mc(e), je.current.delete(e), it(n => n.filter(i => i.id !== e)), zi.current === e) {
          const n = ge.findIndex(i => i.id === e);
          await qi(ge[n - 1] || ge[n + 1])
        }
      } catch {
        x.error(t("pixelCreationCacheDeleteFailed"))
      } finally {
        ji.current = !1
      }
    }
  }, ws = async e => {
    Ft();
    const n = Pn?.imageUrl || br;
    if (!n || e <= 0 || !el(Rn)) {
      pt();
      return
    }
    const i = Jt.current + 1;
    Jt.current = i, Ci(!0);
    try {
      const a = await sd({
        sequenceUrl: n,
        sourceAnimation: Pn?.animationUrl || yn,
        backgroundColor: Rn,
        strength: e,
        duration: X
      });
      if (Jt.current !== i) {
        J(a);
        return
      }
      J(Tr.current), Tr.current = a, Va(a)
    } catch (a) {
      Jt.current === i && x.error(a instanceof Error ? a.message : String(a))
    } finally {
      Jt.current === i && Ci(!1)
    }
  }, vo = async (e, n, i = !1) => {
    if (st && !i) {
      Ft();
      return
    }
    if (!e) return;
    Ft();
    const a = dt.current + 1;
    dt.current = a, Za(!0), ki(null), Si(void 0), vi(""), Qt(!0);
    let s = "";
    try {
      const h = await fetch(e);
      if (!h.ok) throw new Error(t("pixelCreationPreviewFailed"));
      if (s = URL.createObjectURL(await h.blob()), dt.current !== a) return;
      let u;
      if (n) {
        const v = await fetch(n);
        if (!v.ok) throw new Error(t("pixelCreationPreviewFailed"));
        u = new Uint8Array(await v.arrayBuffer())
      }
      const R = await id(s, X, u);
      if (dt.current !== a) return;
      Zt.current = s, vi(s), s = "", Si(u), ki(R), Ti(Array.from({
        length: R.frameCount
      }, (v, _) => _)), Ei(Math.min(8, R.frameCount))
    } catch {
      if (dt.current !== a) return;
      vn(!0)
    } finally {
      s && URL.revokeObjectURL(s), dt.current === a && Qt(!1)
    }
  }, Mt = e => {
    _r(!0), Ti(n => e(n))
  };
  Q(() => {
    if (!st) return;
    const e = requestAnimationFrame(() => {
      Ri.current?.scrollIntoView({
        block: "start",
        behavior: "instant"
      }), Ri.current?.focus({
        preventScroll: !0
      })
    });
    return () => cancelAnimationFrame(e)
  }, [st, N]), Q(() => {
    if (!st || !Rr || !N) return;
    if (!U.length) {
      Qt(!1);
      return
    }
    const e = new AbortController;
    Ni.current = e, Qt(!0), vn(!1), Pi(0);
    const n = window.setTimeout(() => {
      dc({
        sequenceUrl: Rr,
        duration: X,
        sourceAnimation: Ai,
        useNewGifAlgorithm: _i,
        selectedFrames: U,
        columns: It,
        playbackRate: kr,
        signal: e.signal,
        onProgress: i => {
          e.signal.aborted || Pi(i)
        }
      }).then(i => {
        if (e.signal.aborted) {
          J(i);
          return
        }
        J(Er.current), Er.current = i, co(i)
      }).catch(() => {
        e.signal.aborted || vn(!0)
      }).finally(() => {
        e.signal.aborted || Qt(!1)
      })
    }, 180);
    return () => {
      window.clearTimeout(n), e.abort()
    }
  }, [st, Rr, Ai, N, U, It, kr, _i, X]);
  const Ao = (e, n) => {
      Pr(i => {
        if (!i) return i;
        const a = U.filter(h => e === "start" ? h <= i.end : h >= i.start);
        if (!a.length) return i;
        const s = a.reduce((h, u) => Math.abs(u - n) < Math.abs(h - n) ? u : h);
        return s === i[e] ? i : {
          ...i,
          [e]: s
        }
      })
    },
    Rs = (e, n) => {
      e.button !== 0 || !G || !_n.current || (e.stopPropagation(), e.preventDefault(), ut.current = null, Ir.current = !0, Lt.current = {
        pointerId: e.pointerId,
        boundary: n,
        original: {
          ...G
        }
      }, An(n), _n.current.setPointerCapture(e.pointerId))
    },
    Ps = (e, n) => {
      if (!G || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
      e.preventDefault(), e.stopPropagation();
      const i = G[n],
        a = e.key === "Home" ? U[0] : e.key === "End" ? U.at(-1) : e.key === "ArrowLeft" || e.key === "ArrowUp" ? [...U].reverse().find(s => s < i) ?? i : U.find(s => s > i) ?? i;
      Ao(n, a), requestAnimationFrame(() => _n.current?.querySelector(`[data-loop-handle="${n}"]`)?.focus({
        preventScroll: !0
      }))
    },
    ks = e => {
      if (Ir.current = !1, e.target.closest("[data-loop-handle]") || e.button !== 0 || e.pointerType === "touch") return;
      const n = e.target.closest("[data-frame-index]");
      if (!n) return;
      e.preventDefault(), n.focus({
        preventScroll: !0
      });
      const i = Number(n.dataset.frameIndex),
        a = !U.includes(i);
      ut.current = {
        pointerId: e.pointerId,
        select: a,
        visited: new Set([i]),
        x: e.clientX,
        y: e.clientY
      }, Ir.current = !0, e.currentTarget.setPointerCapture(e.pointerId), Mt(s => a ? [...new Set([...s, i])].sort((h, u) => h - u) : s.filter(h => h !== i))
    },
    vs = e => {
      const n = Lt.current;
      if (n?.pointerId === e.pointerId) {
        const u = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-frame-cell-index]");
        u && e.currentTarget.contains(u) && Ao(n.boundary, Number(u.dataset.frameCellIndex));
        return
      }
      const i = ut.current;
      if (!i || i.pointerId !== e.pointerId) return;
      if (!(e.buttons & 1)) {
        ut.current = null;
        return
      }
      const a = Math.max(Math.abs(e.clientX - i.x), Math.abs(e.clientY - i.y)),
        s = Math.max(1, Math.ceil(a / 6)),
        h = [];
      for (let u = 1; u <= s; u++) {
        const R = document.elementFromPoint(i.x + (e.clientX - i.x) * u / s, i.y + (e.clientY - i.y) * u / s)?.closest("[data-frame-index]");
        if (!R || !e.currentTarget.contains(R)) continue;
        const v = Number(R.dataset.frameIndex);
        i.visited.has(v) || (i.visited.add(v), h.push(v))
      }
      i.x = e.clientX, i.y = e.clientY, h.length && Mt(u => i.select ? [...new Set([...u, ...h])].sort((R, v) => R - v) : u.filter(R => !h.includes(R)))
    },
    So = e => {
      if (Lt.current?.pointerId === e.pointerId) {
        e.type === "pointercancel" && Pr(Lt.current.original), Lt.current = null, An(null), e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId);
        return
      }
      ut.current?.pointerId === e.pointerId && (ut.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId))
    },
    To = async e => {
      const n = e.filter(i => i.url);
      if (n.length !== 0) try {
        for (const i of n) {
          const a = await kd(i.url);
          await Promise.resolve(pe(a, i.name))
        }
        x.success(t("pixelCreationSendToStashSuccess"))
      } catch {
        x.error(t("pixelCreationSendToStashFailed"))
      }
    };
  Q(() => {
    if (!Ht || Ot.current === null) return;
    const e = () => {
      Ot.current !== null && Fi(Math.max(0, Math.floor((Date.now() - Ot.current) / 1e3)))
    };
    e();
    const n = window.setInterval(e, 1e3);
    return () => window.clearInterval(n)
  }, [Ht]);
  const Eo = async (e, n) => {
    let i = m;
    const a = await cd(dd(e), m, $r, s => new Promise(h => {
      const u = Br.confirm({
        title: t("pixelCreationCompressUploadTitle"),
        content: l(A, {
          orientation: "vertical",
          children: [r(b.Text, {
            children: t("pixelCreationCompressUploadHint", {
              width: s.width,
              height: s.height,
              targetWidth: s.targetWidth,
              targetHeight: s.targetHeight
            })
          }), s.eligibleLines.length > 0 ? l(Fe, {
            children: [r(b.Text, {
              type: "warning",
              children: t("pixelCreationUploadLineRecommendation")
            }), r(A, {
              wrap: !0,
              children: s.eligibleLines.map(R => r(y, {
                onClick: () => {
                  h(R), u.destroy()
                },
                children: t("pixelCreationSwitchUploadLine", {
                  mode: R === "optus" ? "Optus" : "Astra",
                  count: Gr(ee, R)
                })
              }, R))
            })]
          }) : null]
        }),
        okText: t("pixelCreationCompressUploadAccept"),
        cancelText: t("pixelCreationCompressUploadDecline"),
        closable: !0,
        onOk: () => h(!0),
        onCancel: () => h(!1),
        afterClose: () => h(!1)
      })
    }), s => {
      i = s
    }, n);
    return a ? {
      file: a,
      quality: i
    } : null
  }, Vi = e => {
    e !== m && (ln(e), fr("default"), Qe(!0), Rt(!1), gr(qn[e]))
  }, Or = async (e, n = !1) => {
    if (!e || c || p || et.current) return !1;
    if (!dl(e, [".png", ".jpg", ".jpeg", ".jfif", ".webp"])) return x.warning(t("pixelCreationInvalidImage")), !1;
    const i = M.current + 1;
    M.current = i, et.current = !0, le(!0);
    let a = !1;
    try {
      const s = await Eo(e);
      if (!s || M.current !== i) return !1;
      const h = s.file;
      Qn(void 0), a = !0;
      const u = Ct && !n;
      cr(u), Gt.current = null, Nt(h);
      const R = {
          ...ir
        },
        v = {
          ...ar,
          ...u ? {
            solidColor: !1,
            removeBackground: !1,
            customBackground: pr,
            backgroundColor: ke(F)
          } : {},
          ...n ? {
            removeBackground: !1
          } : {}
        };
      $.current = R, k.current = v, yt(R), wt(v.removeBackground), tt(v.backgroundTolerance), rt(v.internalBackgroundMinPixels), u || ze("white"), Ee({
        x: 0,
        y: 0
      }), De(null), D(t("pixelCreationPreparingReference"));
      const _ = await Vr(h, R, n || u ? v : void 0, void 0, s.quality),
        W = Se && !n ? await $n(Se, _, R, {
          ...v,
          removeBackground: _.removeBackground
        }, Z.current, s.quality) : null;
      if (M.current !== i) return !1;
      if (_.byteLength > $r) throw new Error(t("pixelCreationPreparedTooLarge"));
      return De(_), Be(W), Vi(s.quality), Xe(!n), sr(null), Xn(Qo()), n && (bt(null), Z.current = {
        x: 0,
        y: 0
      }, Ze({
        x: 0,
        y: 0
      })), Hn(_, k, wt, tt, rt, ze, Ee), D(t("pixelCreationReferenceReady")), !0
    } catch (s) {
      return M.current !== i || (a && (Nt(null), De(null), D("")), x.error(Hr(s, t))), !1
    } finally {
      et.current = !1, M.current === i && le(!1)
    }
  };
  Q(() => {
    O || !d || ci.current || (ci.current = !0, Or(d, !0))
  });
  const Io = async (e, n = !1) => {
    if (!e || !g || p || c || et.current) return;
    if (!dl(e, [".png", ".jpg", ".jpeg", ".jfif", ".webp"])) {
      x.warning(t("pixelCreationInvalidImage"));
      return
    }
    const i = ++M.current;
    et.current = !0, le(!0);
    try {
      const a = await Eo(e, g);
      if (!a || M.current !== i) return;
      const s = a.file,
        h = n ? {
          x: g.offsetX,
          y: g.offsetY
        } : {
          x: 0,
          y: 0
        },
        u = await $n(s, g, $.current, k.current, h, a.quality);
      if (M.current !== i) return;
      bt(s), Be(u), Vi(a.quality), Z.current = h, Ze(h)
    } catch (a) {
      M.current === i && x.error(Hr(a, t))
    } finally {
      et.current = !1, M.current === i && le(!1)
    }
  }, As = async e => {
    if (c || p || H || et.current) return;
    if (!e) {
      if (g && !g.solidColor || Se) {
        cr(!1), Gt.current = null;
        return
      }
      const a = Gt.current;
      Gi({
        ...On(),
        solidReference: !1,
        reference: a?.reference ?? null,
        preparedReference: a?.preparedReference ?? null,
        endReference: a?.endReference ?? null,
        preparedEndReference: a?.preparedEndReference ?? null,
        edgeExpansion: a?.edgeExpansion ?? {
          ...ir
        },
        referenceOptions: a?.referenceOptions ?? {
          ...ar
        },
        endSubjectPosition: a?.endSubjectPosition ?? {
          x: 0,
          y: 0
        },
        backgroundColor: a?.backgroundColor ?? F,
        multiReference: a?.multiReference ?? !1,
        gifReference: a?.gifReference ?? !1
      });
      return
    }
    const n = On(),
      i = ++M.current;
    le(!0);
    try {
      const a = document.createElement("canvas");
      a.width = 128, a.height = 128;
      const s = await new Promise((_, W) => a.toBlob(ce => ce ? _(ce) : W(new Error("image_encode_failed")), "image/png")),
        h = new File([s], "solid-reference.png", {
          type: "image/png"
        }),
        u = {
          ...ir
        },
        R = {
          ...ar,
          solidColor: !0,
          removeBackground: !1,
          customBackground: pr,
          backgroundColor: ke(F)
        },
        v = await Vr(h, u, R, void 0, m);
      if (M.current !== i) return;
      Gt.current = n, cr(!0), en(!1), dr(!1), Nt(h), De(v), bt(null), Be(null), $.current = u, yt(u), Hn(v, k, wt, tt, rt, ze, Ee), D(t("pixelCreationReferenceReady"))
    } catch (a) {
      M.current === i && x.error(Hr(a, t))
    } finally {
      M.current === i && le(!1)
    }
  }, ft = async (e, n = k.current) => {
    if (!Me || p) return;
    const i = M.current + 1;
    M.current = i, le(!0), D(t("pixelCreationPreparingReference"));
    try {
      const a = await Vr(Me, e, n, void 0, m),
        s = Se ? await $n(Se, a, e, n, Z.current, m) : null;
      if (M.current !== i) return;
      if (a.byteLength > $r) throw new Error(t("pixelCreationPreparedTooLarge"));
      return De(a), Be(s), Hn(a, k, wt, tt, rt, ze, Ee), D(t("pixelCreationReferenceReady")), $.current = {
        ...e
      }, yt({
        ...e
      }), a
    } catch (a) {
      if (M.current !== i) return;
      if (L) {
        const s = {
          x: L.offsetX,
          y: L.offsetY
        };
        Z.current = s, Ze(s)
      }
      if (g) {
        const s = {
          ...g.edgeExpansion
        };
        $.current = s, yt(s), Hn(g, k, wt, tt, rt, ze, Ee)
      }
      x.error(Hr(a, t))
    } finally {
      M.current === i && le(!1)
    }
  }, Lr = e => {
    (e.sourceScale !== k.current.sourceScale || e.offsetX !== k.current.offsetX || e.offsetY !== k.current.offsetY) && Xe(!1), k.current = e, wt(e.removeBackground), tt(e.backgroundTolerance), rt(e.internalBackgroundMinPixels), ze(e.customBackground ? Wr(e.backgroundColor || "") || "#ffffff" : wl(e.backgroundColor)), Ee({
      x: e.offsetX,
      y: e.offsetY
    }), ft($.current, e)
  };
  Q(() => {
    !hn || O || p || c || !Me || !g || k.current.backgroundColor?.toLowerCase() !== ke(F) && Lr({
      ...k.current,
      backgroundColor: ke(F)
    })
  }, [hn, O, p, c, Me, g, F]);
  const Fr = () => {
      tr.current && (tr.current = !1, ft($.current, k.current))
    },
    _o = (e, n, i, a = !0) => {
      if (!(!g || i && !L || p || c || er.current)) {
        if (Xe(!1), i) {
          const s = Z.current,
            h = {
              x: s.x + e,
              y: s.y + n
            };
          Z.current = h, Ze(h)
        } else {
          const s = k.current,
            h = {
              x: s.offsetX + e,
              y: s.offsetY + n
            };
          k.current = {
            ...s,
            offsetX: h.x,
            offsetY: h.y
          }, Ee(h)
        }
        tr.current = !0, a && Fr()
      }
    },
    $i = (e, n) => {
      if (g?.solidColor && !n || e.defaultPrevented || e.nativeEvent.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
      const a = {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0]
      } [e.key];
      if (!a) return;
      e.preventDefault();
      const s = e.shiftKey ? 10 : 1;
      _o(a[0] * s, a[1] * s, n, !1)
    },
    Wi = e => {
      ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) && Fr()
    },
    Ss = () => {
      if (c || p || H || O || Pt.current || et.current) return;
      M.current += 1, tr.current = !1, er.current = null, Gt.current = null, cr(!1), Nt(null), De(null), bt(null), Be(null), Xe(!1), sr(null);
      const e = {
        ...ir
      };
      $.current = e, yt(e), k.current = {
        ...k.current,
        sourceScale: 1,
        offsetX: 0,
        offsetY: 0
      }, Ee({
        x: 0,
        y: 0
      }), Z.current = {
        x: 0,
        y: 0
      }, Ze({
        x: 0,
        y: 0
      }), Ar.current && (Ar.current.value = ""), Sr.current && (Sr.current.value = ""), D("")
    },
    Oo = (e = !1) => r("div", {
      role: "group",
      "aria-label": `${t(e?"pixelCreationEndFrame":"pixelCreationReferenceTitle")} · ${t("pixelCreationMoveSubject")}`,
      onKeyDown: n => $i(n, e),
      onKeyUp: Wi,
      onBlur: n => {
        n.currentTarget.contains(n.relatedTarget) || Fr()
      },
      style: {
        marginTop: 8
      },
      children: l(A, {
        wrap: !0,
        size: 6,
        children: [r(b.Text, {
          children: t("pixelCreationMoveSubject")
        }), [{
          key: "pixelCreationMoveUp",
          dx: 0,
          dy: -1,
          icon: r(Ys, {})
        }, {
          key: "pixelCreationMoveDown",
          dx: 0,
          dy: 1,
          icon: r(Xs, {})
        }, {
          key: "pixelCreationMoveLeft",
          dx: -1,
          dy: 0,
          icon: r(Xi, {})
        }, {
          key: "pixelCreationMoveRight",
          dx: 1,
          dy: 0,
          icon: r(Wo, {})
        }].map(({
          key: n,
          dx: i,
          dy: a,
          icon: s
        }) => r(y, {
          size: "small",
          icon: s,
          "aria-label": t(n),
          title: t(n),
          disabled: c,
          "aria-disabled": p || c,
          onClick: h => {
            h.currentTarget.focus({
              preventScroll: !0
            });
            const u = h.shiftKey ? 10 : 1;
            _o(i * u, a * u, e)
          }
        }, n)), !e && r($e, {
          size: "small",
          "aria-label": t("pixelCreationSourceScale"),
          title: t("pixelCreationSourceScaleHint"),
          value: g?.sourceScale ?? 1,
          options: [1, 2, 3].map(n => ({
            value: n,
            label: `×${n}`
          })),
          style: {
            width: 70
          },
          disabled: p || c,
          onKeyDown: n => n.stopPropagation(),
          onKeyUp: n => n.stopPropagation(),
          onChange: n => Lr({
            ...k.current,
            sourceScale: n
          })
        })]
      })
    }),
    Lo = (e, n = !1) => {
      if (g?.solidColor && !n || e.button !== 0 || !g || p || c) return;
      Xe(!1), e.preventDefault(), e.currentTarget.focus({
        preventScroll: !0
      }), e.currentTarget.setPointerCapture(e.pointerId);
      const i = e.currentTarget.getBoundingClientRect(),
        a = n ? L : g;
      a && (er.current = {
        endFrame: n,
        pointerId: e.pointerId,
        startClientX: e.clientX,
        startClientY: e.clientY,
        startOffsetX: n ? Z.current.x : k.current.offsetX,
        startOffsetY: n ? Z.current.y : k.current.offsetY,
        sourcePerDisplayX: a.width / Math.max(i.width, 1),
        sourcePerDisplayY: a.height / Math.max(i.height, 1)
      })
    },
    Ki = e => {
      const n = er.current;
      if (!n || n.pointerId !== e.pointerId) return;
      e.preventDefault();
      const i = {
        x: n.startOffsetX + Math.round((e.clientX - n.startClientX) * n.sourcePerDisplayX),
        y: n.startOffsetY + Math.round((e.clientY - n.startClientY) * n.sourcePerDisplayY)
      };
      if (n.endFrame) {
        Z.current = i, Ze(i);
        return
      }
      k.current = {
        ...k.current,
        offsetX: i.x,
        offsetY: i.y
      }, Ee(i)
    },
    Ln = e => {
      const n = er.current;
      if (!n || n.pointerId !== e.pointerId) return;
      Ki(e), er.current = null;
      const i = n.endFrame ? L : g,
        a = n.endFrame ? Z.current : {
          x: k.current.offsetX,
          y: k.current.offsetY
        },
        s = tr.current || a.x !== i?.offsetX || a.y !== i?.offsetY;
      tr.current = !1, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), s && ft($.current, k.current)
    },
    Fo = (e, n) => {
      if (!g || p || c) return !1;
      const i = {
          top: "bottom",
          right: "left",
          bottom: "top",
          left: "right"
        },
        a = e === "left" || e === "right",
        s = a ? g.sourceWidth : g.sourceHeight,
        h = Bc(s, $.current[i[e]]),
        u = $.current[e] + n,
        R = pl(m);
      return u >= h && u <= 24 && (a ? g.width + n * xl <= R.canvasWidth : g.height + n * xl <= R.canvasHeight)
    },
    Ts = (e, n) => {
      if (!Fo(e, n)) return;
      Xe(!1);
      const i = {
        ...$.current,
        [e]: $.current[e] + n
      };
      $.current = i, yt(i), ft(i)
    },
    Es = async () => {
      if (!(!g || !Y || p || c)) try {
        const {
          expansion: e,
          offset: n
        } = Dc(g, Y);
        await ft(e, {
          ...k.current,
          offsetX: n.x,
          offsetY: n.y
        }) && Xe(!1)
      } catch (e) {
        x.error(t(e instanceof Error ? e.message : "pixelCreationGifInvalid"))
      }
    }, Is = e => {
      ul(e), Xn(!0), sr(null)
    }, Uo = async (e = !1) => {
      if (Zn.current || p || c || !g) return;
      const n = e && Co ? Jn.before : e ? null : Mi?.expansion;
      if (!n) return;
      const i = {
        ...$.current
      };
      Zn.current = !0;
      try {
        const a = await ft(n);
        if (!a) return;
        ul(), Xn(!0), sr(e ? null : {
          before: i,
          after: a
        })
      } finally {
        Zn.current = !1
      }
    }, _s = async () => {
      if (ga.current) return;
      if (S) {
        await w.generate();
        return
      }
      if (an) {
        x.warning(t("pixelCreationCustomBackgroundInvalid"));
        return
      }
      if (!re.current.canStart(m) || p || O) return;
      if (ho) {
        x.warning(t("pixelCreationAudioUnavailable")), C.refresh();
        return
      }
      if (Bt && C.offer?.skipCutoutVersion !== "original-only-v1") {
        x.warning(t("pixelCreationSkipCutoutPending")), C.refresh();
        return
      }
      if (Bi) {
        x.warning(t(m === "custom" ? "pixelCreationCustomPending" : "pixelCreationPricingPending")), C.refresh();
        return
      }
      if (In) {
        x.warning(t(Ro));
        return
      }
      if (C.cooldownSeconds > 0) {
        x.warning(t("pixelCreationCooldownRemaining", {
          time: Kr(C.cooldownSeconds)
        }));
        return
      }
      const e = Bn(Vc, "").trim(),
        n = E.trim();
      if (!e) {
        x.warning(t("pixelCreationKeyRequired"));
        return
      }
      if (C.loading || !C.offer || C.apiKey !== e) {
        x.warning(t("pixelCreationOfferUnavailable")), C.refresh();
        return
      }
      if (Yr && !Ui) {
        x.warning(t("pixelCreationInternalPromptUnavailable"));
        return
      }
      if (H) return;
      if (fo) {
        x.warning(t("pixelCreationGifPending"));
        return
      }
      if (I && ur && C.offer?.gifImageSizeVersion !== "image-canvas-v1") {
        x.warning(t("pixelCreationGifPending"));
        return
      }
      if (I && !Y) {
        x.warning(t("pixelCreationGifRequired"));
        return
      }
      if (xo) {
        x.warning(t("pixelCreationMultiPending"));
        return
      }
      if (xe && !Je.length) {
        x.warning(t("pixelCreationMultiLimit"));
        return
      }
      const i = Ko(n);
      if (i.some(B => !Zi.some(Le => Le.token === B))) {
        x.warning(t("pixelCreationPresetRemoved"));
        return
      }
      if (/^\s*##FR4(?:\s|$)/u.test(n) && (!I || C.offer.fourFieldPromptVersion !== $c)) {
        x.warning("四项参考模板需要 GIF 参考模式及支持该模板的后台。");
        return
      }
      const a = Wc(n);
      if (a) {
        x.warning(a);
        return
      }
      const s = Kc(C.offer.promptPresets);
      if (i.some(B => !Array.isArray(s) || !s.includes(B))) {
        x.warning(t("pixelCreationPresetUnavailable"));
        return
      }
      const h = Jo(C.offer);
      if (!Me || !g) {
        x.warning(t("pixelCreationImageRequired"));
        return
      }
      if (!Sd(g, tn, k.current)) {
        x.warning(t("pixelCreationReferenceLayoutPending"));
        return
      }
      if (!n) {
        x.warning(t("pixelCreationPromptRequired"));
        return
      }
      let u, R = null;
      const v = re.current.begin(m, t("pixelCreationPreparingReference"));
      if (!v) return;
      const _ = v.controller;
      ct.current = _, pi(null), bn.current = 0;
      const W = () => re.current.isLatest(v),
        ce = On();
      le(!0), D(t("pixelCreationPreparingReference"));
      try {
        if (await xt(n), u = await Vr(Me, tn, k.current, void 0, m), Se && !Oe && (R = await $n(Se, u, tn, k.current, Z.current, m), Be(R)), xe) try {
          Qc(u.byteLength, _t)
        } catch {
          throw new Error(t("pixelCreationMultiLimit"))
        }
        if (I && Y) try {
          Yc(u.byteLength, Y, _t)
        } catch {
          throw new Error(t("pixelCreationGifTotal"))
        }
        if (u.byteLength > $r) throw new Error(t("pixelCreationPreparedTooLarge"));
        const B = I ? ea(ce.motionGif ?? null, u, ce.gifUseImageSize) : u;
        if (Xt && !Xo(B.width, B.height, fe)) throw new Error(t(fe === "portrait" ? "pixelCreationAstraPortraitLimit" : "pixelCreationAstraLandscapeLimit"));
        if (we && m === "high" && la(u.width, u.height, 768) > 768) throw new Error(t("pixelCreationFanBenefitHighLimit"));
        De(u)
      } catch (B) {
        re.current.finish(v), ct.current === _ && (ct.current = null), D(""), x.error(Hr(B, t));
        return
      } finally {
        le(!1)
      }
      if (!_.signal.aborted) {
        fa(h), Cn(null), Fi(0), Ot.current = Date.now(), D(t("pixelCreationStageGenerating")), mi(null);
        try {
          const B = I ? ea(ce.motionGif ?? null, u, ce.gifUseImageSize) : u,
            Le = await Xc({
              apiKey: e,
              fanBenefitLine: we,
              expectedCampaignId: h,
              paidMode: be,
              quality: m,
              width: B.width,
              height: B.height,
              signal: _.signal
            });
          Le && !we && (Rt(!0), x.info(t("pixelCreationAutoMediumLine")));
          const He = {
            ...ce,
            prompt: n,
            preparedReference: u,
            preparedEndReference: Oe ? ce.preparedEndReference : R,
            fanBenefitLine: Le
          };
          let jo = n;
          if (Yr) {
            if (_.signal.aborted) return;
            const nr = t("pixelCreationInternalPromptProgress");
            re.current.update(v, {
              progress: nr
            }), W() && D(nr), jo = await Jc({
              apiKey: e,
              prompt: n,
              referenceMode: I ? "gif" : "image",
              language: Ue,
              signal: _.signal
            });
            const ie = t("pixelCreationStageGenerating");
            re.current.update(v, {
              progress: ie
            }), W() && D(ie)
          }
          for (let nr = 0; nr < hr && !_.signal.aborted; nr += 1) {
            Ml(nr + 1);
            const ie = await Zc({
              apiKey: e,
              prompt: jo,
              referenceImage: u.dataUrl,
              endReferenceImage: R?.dataUrl,
              ...xe ? {
                referenceMode: "multiple",
                additionalReferenceImages: _t.map(({
                  image: K,
                  description: gt
                }) => ({
                  image: K,
                  description: gt
                }))
              } : {},
              ...I ? {
                referenceMode: "gif",
                motionGif: ce.motionGif?.image,
                gifUseImageSize: ce.gifUseImageSize === !0,
                gifFrameRateOptimization: go && ce.gifFrameRateOptimization === !0
              } : {},
              duration: ee,
              quality: m,
              astraOrientation: Xt ? fe : void 0,
              renderQuality: sn,
              backgroundColor: F,
              pixelStyle: qt,
              internalBackgroundMinPixels: u.internalBackgroundMinPixels,
              shrink: cn,
              traditionalBackgroundRemoval: dn,
              skipCutout: Bt,
              generateAudio: ce.generateAudio === !0,
              edgeProtection: un,
              pixelGridAlign: pn,
              fanBenefitLine: Le,
              expectedCampaignId: h,
              paidMode: be,
              expectedUses: (I ? na(ee, m, _t.length) : Gr(ee, m, Le, Di) + Zo(m, _t.length)) + (ce.generateAudio ? 1 : 0)
            });
            try {
              await ed(ie.id, He)
            } catch {
              x.warning(t("pixelCreationCacheFailed"))
            }
            if (_.signal.aborted) return;
            const No = da(ie, t);
            re.current.update(v, {
              submitted: !0,
              taskId: ie.id,
              progress: ie.status === "queued" && !ie.idleOnly ? t("pixelCreationQueueAhead", {
                count: ie.queueAhead
              }) : No
            }), C.recordCooldown(e, ie.cooldown), bn.current = 0, Cn(ie.status === "queued" ? ie.queueAhead : null), D(No);
            const Dr = await td({
              apiKey: e,
              taskId: ie.id,
              signal: _.signal,
              onProgress: K => {
                _.signal.aborted || (re.current.update(v, {
                  progress: da(K, t)
                }), W() && La(e, K))
              },
              onDownloadProgress: K => {
                _.signal.aborted || (re.current.update(v, {
                  progress: t("pixelCreationStageDownloading"),
                  percent: K
                }), W() && (D(t("pixelCreationStageDownloading")), mi(gt => gt?.percent === K ? gt : {
                  percent: K,
                  phase: K === 100 ? "received" : "receiving"
                })))
              }
            });
            if (W() && D(t("pixelCreationStageDownloading")), await vd(), _.signal.throwIfAborted(), !Dr.result || !Object.values(Dr.result).some(K => K?.dataUrl)) throw new lr("service");
            let de = {
              id: ie.id,
              createdAt: Date.now(),
              prompt: n,
              duration: ee,
              backgroundColor: F,
              result: Dr.result,
              billing: Dr.billing ?? ie.billing,
              deliveryDigest: Dr.deliveryDigest,
              input: He
            };
            try {
              await gl(de), rd(e, de.id, de.deliveryDigest)
            } catch {
              je.current.set(de.id, de), it(K => [...K, qr(de)]), W() && Ut(de, !1), W() && D(""), x.warning(t("pixelCreationCacheFailed"));
              return
            }
            if (He.skipCutout && He.autoPostprocess !== !1) {
              re.current.update(v, {
                progress: t("pixelCreationAutoPostprocessing")
              }), W() && D(t("pixelCreationAutoPostprocessing"));
              try {
                const {
                  autoPostprocessPixelCreationResult: K
                } = await ve(async () => {
                  const {
                    autoPostprocessPixelCreationResult: gt
                  } = await import("../3566130f566d4419/pixelCreationAutoPostprocess.js");
                  return {
                    autoPostprocessPixelCreationResult: gt
                  }
                }, []);
                de = await K(de, _.signal, gt => {
                  if (!_.signal.aborted) {
                    const Go = t(`pixelCreationOneClick_${gt}`);
                    re.current.update(v, {
                      progress: Go
                    }), W() && D(Go)
                  }
                });
                try {
                  await gl(de)
                } catch {
                  je.current.set(de.id, de), x.warning(t("pixelCreationCacheFailed"))
                }
              } catch (K) {
                if (_.signal.aborted) throw K;
                x.warning(t("pixelCreationOneClickFailed"))
              }
            }
            _.signal.throwIfAborted(), it(K => [...K, qr(de)]), W() && Ut(de, !1)
          }
          if (_.signal.aborted) return;
          W() && D(t("pixelCreationCompleted")), x.success(t("pixelCreationCompleted"))
        } catch (B) {
          if (B?.name !== "AbortError") {
            W() && mi(He => He && He.phase !== "received" ? {
              ...He,
              phase: "failed"
            } : He), B instanceof lr && C.recordCooldown(e, B.cooldown), B instanceof lr && ["campaign_changed", "unauthorized", "campaign_balance", "campaign_verification_failed"].includes(B.code) && C.refresh();
            const Le = bl(B, t);
            W() && D(""), B instanceof lr && B.code === "cancelled" ? x.info(Le) : B instanceof lr && B.code === "generation_line_maintenance" ? x.warning(Le, 8) : x.error(Le)
          }
        } finally {
          W() && Ot.current !== null && (Fi(Math.max(0, Math.floor((Date.now() - Ot.current) / 1e3))), Ot.current = null), ct.current === _ && (ct.current = null), W() && (Cn(null), pi(null)), re.current.finish(v), C.refresh()
        }
      }
    }, Fn = Ha?.imageUrl || Pn?.imageUrl || br;

  function rr(e, n) {
    const i = Zi.find(s => s.token === e);
    if (!i || c || p) return;
    let a;
    try {
      a = n ? Gc(E, e, n) : qc(E, e)
    } catch (s) {
      x.warning(s instanceof Error ? s.message : t("pixelCreationPresetSingleAction"));
      return
    }
    if (a.length > ol) {
      x.warning(t("pixelCreationTurnaroundPromptLimit"));
      return
    }
    ye(a), oe(Ce, a), xt(a), i.fixedDuration && nt(i.duration), Yn(null), i.showFrameRecommendation !== !1 && x.info(t("pixelCreationPresetFrameReminder", {
      name: i.name[Ue],
      frames: i.frames
    }), 7), ht.current?.focus({
      cursor: "end"
    }), ht.current?.resizableTextArea?.textArea.scrollIntoView({
      behavior: "smooth",
      block: "center"
    })
  }
  const Un = ge.find(e => e.id === V)?.prompt,
    Qi = Math.max(0, ge.length - 6),
    Os = ge.slice(Qi),
    Yi = ge.slice(0, Qi).findIndex(e => e.id === V),
    Ls = async () => {
      if (Un) try {
        await navigator.clipboard.writeText(Un), x.success(t("pixelCreationPromptCopied"))
      } catch {
        x.error(t("pixelCreationPromptCopyFailed"))
      }
    }, Mn = Ha?.animationUrl || Pn?.animationUrl || yn, Mo = !!(Fn || Mn), Do = !!(me || at), z = Do && (Na === "original" || !Mo), T = z ? me : Fn, q = z ? at : Mn, Bo = z ? za : Ma, zo = z ? ja : Ba, Fs = el(Rn), Us = async () => {
      if (yi.current || c || p || H || he || !q && !T) return;
      const e = Nn(m) ? m : "optus";
      if (!zn(C.offer?.gifReferenceVersion, e)) {
        x.warning(t("pixelCreationGifPending"));
        return
      }
      yi.current = !0, Xa(!0), le(!0);
      try {
        const n = q ? await fetch(q) : null;
        if (n && !n.ok) throw new Error("Animation could not be read");
        const i = q ? await n.blob() : await ml(T, X),
          a = await od(new File([i], zo, {
            type: "image/gif"
          }));
        Qn(void 0), M.current += 1, Nt(null), De(null), bt(null), Be(null), Z.current = {
          x: 0,
          y: 0
        }, Ze({
          x: 0,
          y: 0
        }), en(!1), dr(!0), on(!1), ni(a), Vi(e), Qe(!0), Rt(!1), ze("white"), nt(aa(a.frames));
        const s = nl(E, Tn(a, "#ffffff"));
        ye(s), oe(Ce, s), bi(!1), D(t("pixelCreationReskinChooseImage")), x.success(t("pixelCreationReskinReady")), wi.current?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        })
      } catch (n) {
        x.error(n instanceof Error && n.message === "pixelCreationGifInvalid" ? t("pixelCreationGifInvalid") : t("pixelCreationReskinFailed"))
      } finally {
        yi.current = !1, Xa(!1), le(!1)
      }
    }, Ur = async (e, n, i = !1) => {
      if (wr.current) return;
      const a = new AbortController;
      wr.current = a, Da(!0), yr({
        percent: 0,
        phase: "preparing"
      });
      const s = h => {
        a.signal.aborted || yr(u => u?.percent === h ? u : {
          percent: h,
          phase: "preparing"
        })
      };
      try {
        await new Promise(v => window.setTimeout(v, 0));
        let h;
        i && T ? h = await ml(T, X, q, a.signal, s) : h = await ad(e, a.signal, s), a.signal.throwIfAborted();
        const u = URL.createObjectURL(h),
          R = document.createElement("a");
        R.href = u, R.download = n, document.body.appendChild(R), R.click(), R.remove(), window.setTimeout(() => URL.revokeObjectURL(u), 6e4), yr({
          percent: 100,
          phase: "ready"
        })
      } catch {
        a.signal.aborted || (yr(h => ({
          percent: h?.percent ?? 0,
          phase: "failed"
        })), x.error(t("exportFailed")))
      } finally {
        wr.current = null, a.signal.aborted || Da(!1)
      }
    }, Ms = async () => {
      if (!(!T || $a)) {
        Wa(!0);
        try {
          const {
            blob: e,
            layout: n
          } = await ld(T, X, q);
          Qa({
            file: new File([e], Bo, {
              type: e.type || "image/png"
            }),
            columns: n.columns,
            rows: n.rows
          })
        } catch {
          x.error(t("pixelCreationSendToSheetProFailed"))
        } finally {
          Wa(!1)
        }
      }
    }, Ds = () => {
      $t(!1), Tt(!1), Ft(), Ne(!1), St(!1), _e(e => e === "cutout" ? "original" : "cutout"), Et(!1)
    }, Bs = async () => {
      if (!me || lt.current || he || c || p || O) return;
      const e = new AbortController;
      lt.current = e;
      const n = Na,
        i = V;
      _e("original"), Ne(!1), Et(!1), St(!1), Tt(!1), $t(!1), Ft(), kn("detect");
      try {
        const {
          processPixelCreationOneClick: a
        } = await ve(async () => {
          const {
            processPixelCreationOneClick: h
          } = await import("../ace15b37bdf8422a/pixelCreationOneClick.js");
          return {
            processPixelCreationOneClick: h
          }
        }, []), s = await a(me, at, X, e.signal, h => {
          lt.current === e && kn(h)
        });
        if (e.signal.aborted || zi.current !== i) {
          J(s);
          return
        }
        pt(), J(ne.current), ne.current = s, vt(s), ot(0), _e("cutout"), x.success(t("pixelCreationOneClickDone"))
      } catch {
        e.signal.aborted || (_e(n), x.error(t("pixelCreationOneClickFailed")))
      } finally {
        lt.current === e && (lt.current = null, kn(""))
      }
    }, Mr = jt || Ht || p || H || O || Ia || he || Vt || Oi || !!Re || Ya || jl, zs = async () => {
      if (!(!se || !N || qe || Ge || !U.length || Oi)) {
        so(!0);
        try {
          const e = await fetch(se.imageUrl);
          if (!e.ok) throw new Error("Sequence unavailable");
          const {
            createPixelCreationGodotExample: n
          } = await ve(async () => {
            const {
              createPixelCreationGodotExample: h
            } = await import("../e169ac13b478536c/pixelCreationGodotExample.js");
            return {
              createPixelCreationGodotExample: h
            }
          }, []), i = await n({
            image: await e.blob(),
            layout: N,
            selectedFrames: U,
            columns: It,
            duration: X,
            playbackRate: kr,
            loop: G
          }), a = URL.createObjectURL(i), s = document.createElement("a");
          s.href = a, s.download = "pixelwork-godot-example.zip", document.body.appendChild(s), s.click(), s.remove(), setTimeout(() => URL.revokeObjectURL(a), 6e4), x.success(t("pixelCreationGodotExampleDownloaded"))
        } catch {
          x.error(t("pixelCreationGodotExampleFailed"))
        } finally {
          so(!1)
        }
      }
    }, js = async () => {
      if (!(Mr || Pt.current)) {
        Pt.current = !0, Ea(!0);
        try {
          await Fc(), Cr.current = null, window.location.reload()
        } catch {
          Pt.current = !1, Ea(!1), x.error(t("pixelCreationClearCacheFailed"))
        }
      }
    };
  return l("div", {
    className: `pixel-creation-layout${S?" pixel-creation-layout-no-presets":""}`,
    inert: Te || jt,
    children: [l("div", {
      inert: Te || jt,
      className: `pixel-creation-studio${Ae?" pixel-creation-studio-embedded":""}`,
      style: {
        padding: Ae ? 12 : "12px 20px 32px",
        boxSizing: "border-box"
      },
      children: [r(Br, {
        open: zl,
        title: t("pixelCreationClearCacheTitle"),
        okText: t("pixelCreationClearCacheConfirm"),
        cancelText: t("pixelCreationClearCacheCancel"),
        okButtonProps: {
          danger: !0,
          disabled: Mr
        },
        confirmLoading: Te,
        cancelButtonProps: {
          disabled: Te
        },
        closable: !Te,
        maskClosable: !Te,
        keyboard: !Te,
        onCancel: () => {
          Pt.current || di(!1)
        },
        onOk: () => {
          js()
        },
        children: r(b.Paragraph, {
          children: t("pixelCreationClearCacheDescription")
        })
      }), l(Br, {
        open: ps && st,
        title: t("pixelCreationFrameLoop"),
        onCancel: () => Wt(!1),
        footer: l(A, {
          wrap: !0,
          children: [r(y, {
            disabled: !G,
            onClick: () => {
              Pr(null), Wt(!1)
            },
            children: t("pixelCreationFrameLoopRemove")
          }), r(y, {
            onClick: () => Wt(!1),
            children: t("pixelCreationFrameLoopCancel")
          }), r(y, {
            type: "primary",
            disabled: !ao,
            onClick: () => {
              Pr({
                ...Kt
              }), Wt(!1)
            },
            children: t("pixelCreationFrameLoopApply")
          })]
        }),
        children: [r(b.Paragraph, {
          type: "secondary",
          children: t("pixelCreationFrameLoopHint")
        }), r(A, {
          wrap: !0,
          size: 16,
          align: "start",
          children: ["start", "end", "count"].map(e => l(A, {
            orientation: "vertical",
            size: 4,
            children: [r(b.Text, {
              children: t(`pixelCreationFrameLoop_${e}`)
            }), r(zr, {
              "aria-label": t(`pixelCreationFrameLoop_${e}`),
              min: 1,
              max: e === "count" ? 100 : N?.frameCount || 1,
              precision: 0,
              value: Kt[e] + (e === "count" ? 0 : 1),
              style: {
                width: 110
              },
              onChange: n => {
                n != null && ro(i => ({
                  ...i,
                  [e]: Math.max(1, Math.min(e === "count" ? 100 : N?.frameCount || 1, Math.round(n))) - (e === "count" ? 0 : 1)
                }))
              }
            })]
          }, e))
        }), r(b.Paragraph, {
          style: {
            marginTop: 16
          },
          children: t("pixelCreationFrameLoopOutput", {
            count: Sn
          })
        }), !ao && r(jr, {
          type: "warning",
          title: t(io ? "pixelCreationFrameLoopTooLarge" : "pixelCreationFrameLoopInvalid")
        })]
      }), Ka && r(Br, {
        open: !0,
        title: t("roninProSheetPro"),
        width: 1200,
        footer: null,
        onCancel: () => Qa(null),
        styles: {
          body: {
            maxHeight: "75vh",
            overflowY: "auto"
          }
        },
        children: r(Ve, {
          fallback: r(te, {}),
          children: r(fd, {
            initialImage: Ka
          })
        })
      }), l("header", {
        className: "pixel-studio-header",
        children: [l("div", {
          className: "pixel-studio-identity",
          children: [r("span", {
            className: "pixel-studio-spark",
            "aria-hidden": "true",
            children: "✦"
          }), r(b.Title, {
            level: 4,
            className: "pixel-studio-title",
            children: t("pixelCreationTitle")
          })]
        }), l(A, {
          wrap: !0,
          className: "pixel-studio-toolbar",
          children: [r(y, {
            size: "small",
            danger: !0,
            disabled: Mr || Te,
            onClick: () => di(!0),
            children: t("pixelCreationClearCache")
          }), !Ae && (S ? r(y, {
            type: "text",
            size: "small",
            disabled: c,
            icon: r(Xi, {}),
            onClick: j,
            children: "返回特效库"
          }) : r(y, {
            type: "text",
            size: "small",
            icon: r(Xi, {}),
            href: "/",
            children: t("backToHome")
          })), r(b.Text, {
            className: "pixel-studio-support",
            children: t("pixelCreationResultFailureContact")
          })]
        }), l("div", {
          className: "pixel-studio-header-actions",
          children: [!S && r(uc, {
            toolbar: !0,
            open: Sl === "library",
            onOpenChange: e => Yn(e ? "library" : null),
            prompt: E,
            busy: c || p,
            onSave: () => xt(E),
            onApply: e => {
              ye(e), oe(Ce, e), xt(e), ht.current?.focus({
                cursor: "end"
              }), ht.current?.resizableTextArea?.textArea.scrollIntoView({
                behavior: "smooth",
                block: "center"
              })
            }
          }), l(y, {
            className: "pixel-archive-toggle",
            icon: r(Ji, {}),
            "aria-label": t("pixelCreationArchive"),
            "aria-expanded": Sa,
            disabled: Mr || Te,
            onClick: () => gn(!0),
            children: [t("pixelCreationArchive"), ge.length > 0 ? ` (${ge.length})` : ""]
          }), r(pc, {
            className: "pixel-paid-history-toggle",
            onBusyChange: Gl,
            disabled: c || p || O || Te,
            onRestore: (e, n) => {
              n === !1 ? je.current.set(e.id, e) : je.current.delete(e.id), it(i => [...i.filter(a => a.id !== e.id), qr(e)].sort((a, s) => a.createdAt - s.createdAt)), Ut(e)
            }
          }), r(fc, {}), l("div", {
            className: "pixel-studio-theme",
            title: t("pixelStudioTheme"),
            children: [r("img", {
              src: gc,
              width: 20,
              height: 20,
              alt: "Gemini"
            }), r("span", {
              children: "Gemini"
            })]
          })]
        })]
      }), Sa && r(Ve, {
        fallback: null,
        children: r(gd, {
          entries: ge,
          activeId: V,
          loadResult: Po,
          disabled: Mr || Te,
          onClose: () => gn(!1),
          onRemove: ko,
          onBusyChange: Nl,
          onImported: e => it(n => [...n, ...e.filter(i => !n.some(a => a.id === i.id))].sort((i, a) => i.createdAt - a.createdAt)),
          onClearCache: () => {
            gn(!1), di(!0)
          },
          onSelect: async e => {
            await qi(e) && gn(!1)
          }
        })
      }), C.loading || C.error ? r("div", {
        className: "pixel-creation-campaign-status",
        role: "status",
        children: C.loading ? t("pixelCreationOfferLoading") : l(A, {
          wrap: !0,
          children: [r("span", {
            children: t(C.error === "unauthorized" ? "pixelCreationErrorUnauthorized" : C.error === "campaign_balance" ? "pixelCreationCampaignBalance" : "pixelCreationOfferUnavailable")
          }), r(y, {
            size: "small",
            onClick: C.refresh,
            children: t("pixelCreationAccessRetry")
          })]
        })
      }) : null, l(Nr, {
        gutter: [18, 18],
        align: "stretch",
        inert: O,
        children: [r(Pe, {
          xs: 24,
          lg: 11,
          style: {
            display: "flex"
          },
          children: r(Dn, {
            ref: wi,
            className: "pixel-studio-card pixel-studio-reference",
            title: l("div", {
              className: "pixel-studio-reference-heading",
              children: [l("span", {
                className: "pixel-studio-section-title",
                children: [r("span", {
                  className: "pixel-studio-step",
                  "aria-hidden": "true",
                  children: "01"
                }), t("pixelCreationReferenceTitle")]
              }), !S && l("div", {
                className: "pixel-studio-reference-modes",
                children: [r(ae, {
                  checked: Ct,
                  disabled: c || p || H,
                  onChange: e => {
                    As(e.target.checked)
                  },
                  children: t("pixelCreationSolidMode")
                }), r("span", {
                  title: C.offer?.multiReferenceVersion === ra && (!I || vr) ? t("pixelCreationMultiMode") : t("pixelCreationMultiPending"),
                  children: l(ae, {
                    "aria-label": t("pixelCreationMultiMode"),
                    checked: xe,
                    disabled: !g || c || p || H || !il(m) || C.offer?.multiReferenceVersion !== ra || I && !vr,
                    onChange: e => en(e.target.checked),
                    children: [r("span", {
                      className: "pixel-reference-mode-full",
                      children: t("pixelCreationMultiMode")
                    }), r("span", {
                      className: "pixel-reference-mode-short",
                      children: t("pixelCreationMultiShort")
                    })]
                  })
                }), r("span", {
                  title: Nn(m) ? !zn(C.offer?.gifReferenceVersion, m) || xe && !vr ? t("pixelCreationGifPending") : t("pixelCreationGifMode") : t("pixelCreationGifTier"),
                  children: l(ae, {
                    "aria-label": t("pixelCreationGifMode"),
                    checked: I,
                    disabled: !g && !I || c || p || H || !I && (!zn(C.offer?.gifReferenceVersion, m) || xe && !vr),
                    onChange: e => {
                      const n = e.target.checked;
                      dr(n), n && (on(!1), En || nt(Y ? aa(Y.frames) : "two-seconds"))
                    },
                    children: [r("span", {
                      className: "pixel-reference-mode-full",
                      children: t("pixelCreationGifMode")
                    }), r("span", {
                      className: "pixel-reference-mode-short",
                      children: "GIF"
                    })]
                  })
                })]
              }), !S && xs ? r("span", {
                role: "status",
                title: t("pixelCreationOversizedReferenceWarning"),
                style: {
                  color: "#d4b106",
                  fontSize: 12,
                  fontWeight: 400,
                  minWidth: 0,
                  flexBasis: "100%",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap"
                },
                children: t("pixelCreationOversizedReferenceWarning")
              }) : null]
            }),
            style: {
              width: "100%",
              borderColor: "#9a8b78"
            },
            children: S ? l(A, {
              orientation: "vertical",
              size: 14,
              style: {
                width: "100%"
              },
              children: [r("div", {
                style: {
                  display: "grid",
                  placeItems: "center",
                  minHeight: 300,
                  borderRadius: 8,
                  background: "#171d26"
                },
                children: r("img", {
                  src: mc(S.reference.gif),
                  alt: `${S.title}定稿参考`,
                  width: 256,
                  height: 256,
                  style: {
                    maxWidth: "100%",
                    objectFit: "contain",
                    imageRendering: "pixelated"
                  }
                })
              }), r(b.Text, {
                strong: !0,
                children: S.title
              })]
            }) : l(Fe, {
              children: [l("section", {
                className: "pixel-reference-section pixel-reference-main",
                children: [l("div", {
                  className: "pixel-reference-section-heading",
                  children: [l("div", {
                    className: "pixel-reference-section-title",
                    children: [r("span", {
                      children: t("pixelCreationMainReference")
                    }), g && l("span", {
                      className: "pixel-reference-dimensions",
                      children: [g.width, " × ", g.height, "px"]
                    })]
                  }), g && l("div", {
                    className: "pixel-reference-actions",
                    children: [r(y, {
                      size: "small",
                      icon: r(Ho, {}),
                      onClick: () => Ar.current?.click(),
                      disabled: p || c,
                      children: t(g.solidColor ? "pixelCreationAddImage" : "pixelCreationReplaceImage")
                    }), !Oe && !Se && r(y, {
                      size: "small",
                      disabled: p || c,
                      onClick: () => g.solidColor ? Sr.current?.click() : void Io(Me ?? void 0, !0),
                      children: t("pixelCreationAddEndFrame")
                    }), I && Y && r(y, {
                      size: "small",
                      disabled: p || c || H,
                      onClick: () => {
                        Es()
                      },
                      children: t("pixelCreationFitImageToGif")
                    }), r(y, {
                      size: "small",
                      type: "text",
                      danger: !0,
                      className: "pixel-reference-remove",
                      disabled: p || H || c || O,
                      onClick: Ss,
                      children: t("pixelCreationRemoveImage")
                    })]
                  })]
                }), r("input", {
                  ref: Ar,
                  type: "file",
                  accept: "image/png,image/jpeg,image/webp,.jfif",
                  hidden: !0,
                  onChange: e => {
                    Or(e.target.files?.[0]), e.currentTarget.value = ""
                  }
                }), g ? l("div", {
                  className: "pixel-studio-reference-canvas",
                  onDragOver: e => e.preventDefault(),
                  onDrop: e => {
                    e.preventDefault(), Or(e.dataTransfer.files?.[0])
                  },
                  style: {
                    width: "100%",
                    minHeight: 300,
                    padding: 40,
                    border: "2px dashed #ad9b87",
                    borderRadius: 10,
                    background: "#eee7dd",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    boxSizing: "border-box"
                  },
                  children: [l("div", {
                    style: {
                      position: "relative",
                      display: "inline-flex",
                      width: rl(g),
                      maxWidth: "100%",
                      border: `2px solid ${We}`,
                      boxShadow: "0 0 0 1px rgba(255,255,255,0.85)",
                      background: ke(F),
                      boxSizing: "border-box"
                    },
                    children: [l("div", {
                      style: {
                        position: "relative",
                        width: "100%",
                        overflow: "hidden"
                      },
                      children: [r("img", {
                        src: g.dataUrl,
                        alt: t("pixelCreationReferenceTitle"),
                        tabIndex: 0,
                        "aria-label": `${t("pixelCreationReferenceTitle")} · ${t("pixelCreationMoveSubjectHint")}`,
                        onKeyDown: e => $i(e, !1),
                        onKeyUp: Wi,
                        onBlur: Fr,
                        draggable: !1,
                        onPointerDown: e => Lo(e),
                        onPointerMove: Ki,
                        onPointerUp: Ln,
                        onPointerCancel: Ln,
                        style: {
                          display: "block",
                          width: "100%",
                          height: "auto",
                          objectFit: "contain",
                          imageRendering: "pixelated",
                          userSelect: "none",
                          cursor: g.solidColor || p || c ? "default" : "move",
                          touchAction: "none",
                          transform: `translate(${(li.x-g.offsetX)/g.width*100}%, ${(li.y-g.offsetY)/g.height*100}%)`
                        }
                      }), r(tl, {
                        width: g.width,
                        height: g.height
                      })]
                    }), ["top", "right", "bottom", "left"].map(e => r("div", {
                      style: hc(e),
                      children: [1, -1].map(n => r(y, {
                        size: "small",
                        className: n > 0 && Mi ? "pixel-padding-highlight" : void 0,
                        "aria-label": t(n > 0 ? "pixelCreationExpandEdge" : "pixelCreationCropEdge", {
                          edge: t(`pixelCreationEdge${Vn(e)}`)
                        }),
                        title: t(n > 0 ? "pixelCreationExpandEdge" : "pixelCreationCropEdge", {
                          edge: t(`pixelCreationEdge${Vn(e)}`)
                        }),
                        disabled: !Fo(e, n),
                        onClick: () => Ts(e, n),
                        style: {
                          width: 30,
                          height: 30,
                          padding: 0,
                          fontSize: 20,
                          fontWeight: 700
                        },
                        children: n > 0 ? "+" : "−"
                      }, n))
                    }, e))]
                  }), p ? r("div", {
                    style: Rd,
                    children: r(te, {})
                  }) : null]
                }) : r("button", {
                  type: "button",
                  className: "pixel-studio-reference-canvas",
                  "aria-label": t("pixelCreationChooseImage"),
                  onClick: () => Ar.current?.click(),
                  onDragOver: e => e.preventDefault(),
                  onDrop: e => {
                    e.preventDefault(), Or(e.dataTransfer.files?.[0])
                  },
                  style: {
                    width: "100%",
                    minHeight: 300,
                    padding: 16,
                    border: "2px dashed #ad9b87",
                    borderRadius: 10,
                    background: "#eee7dd",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden"
                  },
                  children: p ? l(A, {
                    orientation: "vertical",
                    align: "center",
                    size: 8,
                    children: [r(te, {}), r(b.Text, {
                      strong: !0,
                      children: t("pixelCreationPreparingReference")
                    })]
                  }) : l(A, {
                    orientation: "vertical",
                    align: "center",
                    size: 8,
                    children: [r(Ho, {
                      style: {
                        fontSize: 44,
                        color: We
                      }
                    }), r(b.Text, {
                      strong: !0,
                      children: t(I && Y ? "pixelCreationReskinChooseImage" : "pixelCreationChooseImage")
                    }), r(b.Text, {
                      type: "secondary",
                      children: t("pixelCreationImageHint")
                    }), r(b.Text, {
                      style: {
                        display: "block",
                        color: "#cf1322",
                        fontWeight: 600,
                        lineHeight: 1.65,
                        textAlign: "center",
                        maxWidth: 460
                      },
                      children: t("pixelCreationSingleFrameHint")
                    }), l("span", {
                      className: "pixel-studio-tips",
                      role: "note",
                      "aria-label": t("pixelCreationTipsTitle"),
                      children: [r("span", {
                        className: "pixel-studio-tips-title",
                        children: t("pixelCreationTipsTitle")
                      }), l("span", {
                        className: "pixel-studio-tips-item",
                        children: ["1、", t("pixelCreationTipsPadding")]
                      }), l("span", {
                        className: "pixel-studio-tips-item",
                        children: ["2、", t("pixelCreationTipsFrames")]
                      })]
                    })]
                  })
                }), r(xc, {
                  advice: Mi,
                  undo: Co,
                  busy: p || c || H,
                  onApply: () => {
                    Uo()
                  },
                  onUndo: () => {
                    Uo(!0)
                  },
                  onDismiss: Is
                }), g && xe && r(Cc, {
                  references: Je,
                  disabled: c || p || H,
                  baseUses: I ? En ? na(ee, m) : 0 : Gr(ee, m, we, Di),
                  generationCount: hr,
                  onChange: ya,
                  onPreparing: e => {
                    wa(e), le(e)
                  }
                }), g ? l("div", {
                  className: "pixel-reference-controls",
                  children: [Ct && r(b.Text, {
                    type: "secondary",
                    children: t("pixelCreationSolidHint")
                  }), !g.solidColor && r("div", {
                    className: "pixel-reference-position-row",
                    children: Oo()
                  }), r("input", {
                    ref: Sr,
                    type: "file",
                    accept: "image/png,image/jpeg,image/webp,.jfif",
                    hidden: !0,
                    onChange: e => {
                      Io(e.target.files?.[0]), e.currentTarget.value = ""
                    }
                  }), !Oe && Se && L && l("div", {
                    style: {
                      marginTop: 8,
                      padding: 12,
                      border: "1px solid #ad9b87",
                      borderRadius: 8
                    },
                    children: [l(A, {
                      wrap: !0,
                      style: {
                        marginBottom: 8
                      },
                      children: [r(b.Text, {
                        strong: !0,
                        children: t("pixelCreationEndFrame")
                      }), r(y, {
                        size: "small",
                        disabled: p || c,
                        onClick: () => Sr.current?.click(),
                        children: t("pixelCreationReplaceEndFrame")
                      }), r(y, {
                        size: "small",
                        disabled: p || c,
                        onClick: () => {
                          bt(null), Be(null)
                        },
                        children: t("pixelCreationRemoveEndFrame")
                      })]
                    }), r("div", {
                      style: {
                        display: "flex",
                        justifyContent: "center",
                        background: "#eee7dd",
                        padding: 12
                      },
                      children: l("div", {
                        style: {
                          position: "relative",
                          width: rl(L),
                          maxWidth: "100%",
                          overflow: "hidden",
                          background: ke(F),
                          border: `2px solid ${We}`
                        },
                        children: [r("img", {
                          src: L.dataUrl,
                          alt: t("pixelCreationEndFrame"),
                          tabIndex: 0,
                          "aria-label": `${t("pixelCreationEndFrame")} · ${t("pixelCreationMoveSubjectHint")}`,
                          onKeyDown: e => $i(e, !0),
                          onKeyUp: Wi,
                          onBlur: Fr,
                          draggable: !1,
                          onPointerDown: e => Lo(e, !0),
                          onPointerMove: Ki,
                          onPointerUp: Ln,
                          onPointerCancel: Ln,
                          style: {
                            display: "block",
                            width: "100%",
                            imageRendering: "pixelated",
                            touchAction: "none",
                            userSelect: "none",
                            cursor: p || c ? "default" : "move",
                            transform: `translate(${(ii.x-L.offsetX)/L.width*100}%, ${(ii.y-L.offsetY)/L.height*100}%)`
                          }
                        }), r(tl, {
                          width: L.width,
                          height: L.height
                        })]
                      })
                    }), Oo(!0), r(b.Text, {
                      type: "secondary",
                      children: t("pixelCreationEndFrameSettings")
                    })]
                  }), r("div", {
                    className: "pixel-reference-background-row",
                    children: l("div", {
                      className: "pixel-reference-fields",
                      children: [r("div", {
                        className: "pixel-reference-field pixel-reference-field-toggle",
                        children: r(ae, {
                          checked: rn,
                          disabled: g.solidColor || p || c,
                          onChange: e => Lr({
                            ...k.current,
                            removeBackground: e.target.checked
                          }),
                          children: t("pixelCreationRemoveBackground")
                        })
                      }), l("div", {
                        className: "pixel-reference-field",
                        children: [r(b.Text, {
                          title: t("pixelCreationBackgroundTolerance"),
                          children: t("pixelCreationToleranceShort")
                        }), r(Vo, {
                          min: 0,
                          max: 100,
                          step: 1,
                          value: ai,
                          disabled: !rn || p || c,
                          onChange: e => {
                            const n = Math.max(0, Math.min(100, Math.round(e)));
                            k.current = {
                              ...k.current,
                              backgroundTolerance: n
                            }, tt(n)
                          },
                          onChangeComplete: () => {
                            ft($.current, k.current)
                          },
                          style: {
                            width: 120,
                            margin: "0 4px"
                          }
                        }), r(b.Text, {
                          style: {
                            width: 28
                          },
                          children: ai
                        })]
                      }), l("div", {
                        className: "pixel-reference-field",
                        children: [r(b.Text, {
                          title: t("pixelCreationInternalBackgroundMinPixels"),
                          children: t("pixelCreationMinimumPixelsShort")
                        }), r(zr, {
                          "aria-label": t("pixelCreationInternalBackgroundMinPixels"),
                          size: "small",
                          min: 0,
                          max: 1e6,
                          precision: 0,
                          value: Ra,
                          disabled: !rn || p || c,
                          onChange: e => {
                            const n = Math.max(0, Math.min(1e6, Math.round(Number(e) || 0)));
                            k.current = {
                              ...k.current,
                              internalBackgroundMinPixels: n
                            }, rt(n)
                          },
                          onBlur: () => {
                            ft($.current, k.current)
                          },
                          onPressEnter: e => e.currentTarget.blur(),
                          style: {
                            width: 54
                          }
                        })]
                      }), l("div", {
                        className: "pixel-reference-field",
                        children: [r(b.Text, {
                          title: t("pixelCreationBackgroundColor"),
                          children: t("pixelCreationBackgroundShort")
                        }), r($e, {
                          value: pr ? "custom" : F,
                          disabled: p || c,
                          onChange: e => {
                            const n = e === "custom" ? ke(F) : Qr[e];
                            nn(n), Lr({
                              ...k.current,
                              customBackground: e === "custom",
                              backgroundColor: n
                            })
                          },
                          options: [...Object.keys(Qr).map(e => ({
                            value: e,
                            label: t(`pixelCreationBackgroundColor${Vn(e)}`)
                          })), {
                            value: "custom",
                            label: t("pixelCreationCustomBackground")
                          }],
                          size: "small",
                          style: {
                            width: 76
                          }
                        })]
                      }), pr && l(A, {
                        orientation: "vertical",
                        size: 2,
                        children: [r($o, {
                          "aria-label": t("pixelCreationCustomBackgroundHex"),
                          placeholder: "#12ABCD",
                          value: oi,
                          maxLength: 7,
                          style: {
                            width: 132
                          },
                          disabled: p || c,
                          status: an ? "error" : void 0,
                          onChange: e => {
                            const n = e.target.value;
                            nn(n);
                            const i = Wr(n);
                            i && i !== F && Lr({
                              ...k.current,
                              customBackground: !0,
                              backgroundColor: i
                            })
                          },
                          onBlur: () => {
                            const e = Wr(oi);
                            e && nn(e)
                          },
                          onPressEnter: e => e.currentTarget.blur()
                        }), an && r(b.Text, {
                          type: "danger",
                          style: {
                            fontSize: 12
                          },
                          children: t("pixelCreationCustomBackgroundInvalid")
                        })]
                      })]
                    })
                  })]
                }) : null]
              }), (g || Y) && I && r(bc, {
                background: ke(F),
                generationSize: po,
                useImageSize: ur,
                onUseImageSizeChange: Ca,
                imageSizeAvailable: C.offer?.gifImageSizeVersion === "image-canvas-v1",
                optimizeFrameRate: ri,
                onOptimizeFrameRateChange: ba,
                frameRateOptimizationAvailable: go,
                disabled: c || p || H,
                gif: Y,
                onChange: (e, n) => {
                  if (ni(e), e && !n) {
                    nt(aa(e.frames));
                    const i = nl(E, Tn(e));
                    ye(i), oe(Ce, i)
                  }
                },
                onPreparing: e => {
                  wa(e), le(e)
                }
              })]
            })
          })
        }), r(Pe, {
          xs: 24,
          lg: 13,
          style: {
            display: "flex"
          },
          children: r(Dn, {
            className: "pixel-studio-card pixel-studio-settings",
            title: l("div", {
              style: {
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 16
              },
              children: [l("span", {
                className: "pixel-studio-section-title",
                children: [r("span", {
                  className: "pixel-studio-step",
                  "aria-hidden": "true",
                  children: "02"
                }), t("pixelCreationSettingsTitle")]
              }), !S && r(Hs.Group, {
                "aria-label": t("pixelCreationLine"),
                optionType: "button",
                buttonStyle: "solid",
                size: "small",
                value: we ? "medium" : "default",
                disabled: c || p || mt(m),
                options: [{
                  value: "default",
                  label: t("pixelCreationDefaultLine")
                }, {
                  value: "medium",
                  label: t("pixelCreationFanBenefitLine")
                }],
                onChange: e => {
                  const n = e.target.value === "medium";
                  if (n && m === "high" && g && la(g.width, g.height, 768) > 768) {
                    x.warning(t("pixelCreationFanBenefitHighLimit"));
                    return
                  }
                  Rt(n)
                }
              }), r(ae, {
                checked: Rl,
                style: {
                  marginInlineStart: "auto",
                  flexShrink: 0
                },
                disabled: Ia || gi?.phase === "receiving",
                title: Ac() ? "成果通过腾讯云 COS 下载，不可用时自动使用原通道" : "当前未配置腾讯云下载通道",
                onChange: e => {
                  Pl(e.target.checked), sa(e.target.checked)
                },
                children: "腾讯云加速"
              })]
            }),
            styles: {
              header: {
                paddingTop: 12,
                paddingBottom: 12
              }
            },
            style: {
              width: "100%",
              borderColor: "#9a8b78"
            },
            children: l(A, {
              orientation: "vertical",
              size: 14,
              style: {
                width: "100%"
              },
              children: [l("div", {
                children: [l("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 8
                  },
                  children: [l(A, {
                    size: 8,
                    wrap: !0,
                    children: [r(b.Text, {
                      strong: !0,
                      children: t("pixelCreationPrompt")
                    }), !S && !Yt && r(al, {
                      prompt: E,
                      references: mo,
                      pixelStyle: qt,
                      disabled: c || p || H || O,
                      onBusyChange: ma,
                      onApply: uo
                    }), !S && I && l(Fe, {
                      children: [r(y, {
                        size: "small",
                        type: Yt ? "primary" : "default",
                        "aria-pressed": Yt,
                        disabled: c || p || H || O,
                        onClick: ms,
                        children: t("pixelCreationModularPrompt")
                      }), r(al, {
                        outputFormat: "modular",
                        prompt: E,
                        references: mo,
                        pixelStyle: qt,
                        disabled: c || p || H || O,
                        onBusyChange: ma,
                        onApply: uo
                      })]
                    })]
                  }), !S && !I && l(A, {
                    wrap: !0,
                    size: 6,
                    children: [r(oa, {
                      prompt: E,
                      action: "idle",
                      busy: c || p,
                      onApply: e => rr("##待机", {
                        direction: e
                      }),
                      children: r(y, {
                        size: "small",
                        disabled: c || p,
                        children: t("pixelCreationPresetCategoryIdle")
                      })
                    }), r(y, {
                      size: "small",
                      disabled: c || p,
                      onClick: () => rr(ud),
                      children: t("pixelCreationTurnaround")
                    }), r(oa, {
                      prompt: E,
                      busy: c || p,
                      onApply: e => rr("##双足行走", {
                        direction: e
                      }),
                      children: r(y, {
                        size: "small",
                        disabled: c || p,
                        children: t("pixelCreationBipedWalk")
                      })
                    }), r(oa, {
                      prompt: E,
                      action: "run",
                      busy: c || p,
                      onApply: e => rr("##双足奔跑", {
                        direction: e
                      }),
                      children: r(y, {
                        size: "small",
                        disabled: c || p,
                        children: t("pixelCreationBipedRun")
                      })
                    })]
                  })]
                }), r($o.TextArea, {
                  ref: ht,
                  "aria-label": t("pixelCreationPrompt"),
                  value: S ? w.schema ? `${w.schema.token}
${w.request?.supplement??""}` : "" : E,
                  disabled: !!S && (!w.schema || w.busy),
                  onBlur: e => {
                    S || xt(e.target.value)
                  },
                  onChange: e => {
                    const n = e.target.value;
                    if (S) {
                      const {
                        schema: i,
                        request: a
                      } = w;
                      if (!i || !a) return;
                      if (n !== i.token && !n.startsWith(`${i.token}
`)) {
                        x.warning("请保留特效暗号，在下一行填写补充描述。");
                        return
                      }
                      w.setRequest({
                        ...a,
                        supplement: n.slice(i.token.length).replace(/^\n/, "")
                      });
                      return
                    }
                    ye(n), oe(Ce, n)
                  },
                  placeholder: t("pixelCreationPromptPlaceholder"),
                  maxLength: S ? (w.schema?.token.length ?? 0) + 1001 : ol,
                  showCount: !0,
                  autoSize: {
                    minRows: 7,
                    maxRows: 12
                  },
                  style: {
                    marginTop: 6,
                    display: !S && Yt && yc(E) ? "none" : void 0
                  }
                }), !S && Yt && r(wc, {
                  prompt: E,
                  disabled: c || p || O,
                  onApply: e => {
                    ye(e), oe(Ce, e)
                  }
                }), !S && Jr && Jr.showFrameRecommendation !== !1 && ee !== Jr.duration ? r(b.Text, {
                  type: "warning",
                  style: {
                    display: "block",
                    marginTop: 7,
                    fontSize: 12
                  },
                  children: t("pixelCreationPresetFrameMismatch", {
                    frames: Jr.frames
                  })
                }) : null]
              }), S ? l(Fe, {
                children: [w.schemaError && r(jr, {
                  showIcon: !0,
                  type: "warning",
                  title: w.schemaError,
                  action: r(y, {
                    size: "small",
                    onClick: w.refreshSchema,
                    children: "重试"
                  })
                }), !w.schema && !w.schemaError && r(te, {}), w.schema && w.request && l(Fe, {
                  children: [r(Rc, {
                    schema: w.schema,
                    model: w.request.model,
                    duration: w.request.duration,
                    disabled: w.busy,
                    onChange: e => w.setRequest({
                      ...w.request,
                      ...e,
                      line: "sample"
                    })
                  }), !w.schema.modelOptions && w.schema.lineOptions && r($e, {
                    "aria-label": "生成线路",
                    value: w.request.line ?? w.schema.defaultLine,
                    options: w.schema.lineOptions,
                    disabled: w.busy,
                    onChange: e => w.setRequest({
                      ...w.request,
                      line: e
                    })
                  }), r(Pc, {
                    session: w
                  })]
                }), r(ae, {
                  checked: be,
                  onChange: e => Qe(e.target.checked),
                  disabled: c,
                  children: t("pixelCreationPaidMode")
                }), r(b.Text, {
                  children: w.quote ? `本次消耗：${w.quote.usesConsumed} 次${w.quote.campaignId?"（当前免费活动）":""}` : w.quoteError || "正在核对费用…"
                })]
              }) : l(Fe, {
                children: [l(Nr, {
                  gutter: [12, 12],
                  children: [l(Pe, {
                    xs: 24,
                    sm: 12,
                    children: [r(b.Text, {
                      strong: !0,
                      children: t("pixelCreationFrames")
                    }), r($e, {
                      "aria-label": t("pixelCreationFrames"),
                      value: ee,
                      onChange: e => nt(e),
                      options: [{
                        value: "one-second",
                        label: t("pixelCreationDurationOne")
                      }, {
                        value: "one-half-seconds",
                        label: t("pixelCreationDurationOneHalf")
                      }, {
                        value: "two-seconds",
                        label: t("pixelCreationDurationTwo")
                      }, ...ll(m) && !I ? [{
                        value: "astra-90",
                        label: t("pixelCreationDurationAstra90")
                      }, {
                        value: "astra-126",
                        label: t("pixelCreationDurationAstra126")
                      }, {
                        value: "astra-156",
                        label: t("pixelCreationDurationAstra156")
                      }, {
                        value: "astra-192",
                        label: t("pixelCreationDurationAstra192")
                      }] : []],
                      style: {
                        width: "100%",
                        marginTop: 6
                      }
                    })]
                  }), l(Pe, {
                    xs: 24,
                    sm: 12,
                    children: [l(A, {
                      wrap: !0,
                      size: 8,
                      style: {
                        width: "100%"
                      },
                      children: [r(b.Text, {
                        strong: !0,
                        children: t("pixelCreationQuality")
                      }), r($e, {
                        "aria-label": t("pixelCreationQuality"),
                        value: m,
                        onChange: e => {
                          const n = pl(e);
                          if ([g, Oe ? null : L].some(i => i && (i.sourceWidth > n.sourceWidth || i.sourceHeight > n.sourceHeight || i.width > n.canvasWidth || i.height > n.canvasHeight))) {
                            x.warning(t("pixelCreationImageLimit"));
                            return
                          }
                          mt(e) && (Rt(!1), Qe(!0)), !ll(e) && ee.startsWith("astra-") && nt("two-seconds"), ln(e), Nn(e) || dr(!1), kc(e) || Wn(!1), fr("default"), gr(qn[e])
                        },
                        disabled: fn || p,
                        options: [{
                          value: "custom",
                          label: "Custom",
                          title: "Custom"
                        }, {
                          value: "mythos",
                          label: l("span", {
                            children: ["Mythos ", r("span", {
                              style: {
                                color: "#cf1322"
                              },
                              children: t("pixelCreationTesting")
                            })]
                          }),
                          title: "Mythos"
                        }, {
                          value: "fable",
                          label: l("span", {
                            children: ["Fable ", r("span", {
                              style: {
                                color: "#cf1322"
                              },
                              children: t("pixelCreationTesting")
                            })]
                          }),
                          title: "Fable"
                        }, {
                          value: "astra",
                          label: t("pixelCreationQualityAstra"),
                          title: t("pixelCreationQualityAstra")
                        }, {
                          value: "optus",
                          label: t("pixelCreationQualityOptus"),
                          title: t("pixelCreationQualityOptus")
                        }, ...Ol ? [{
                          value: "optuslite",
                          label: "optuslite",
                          title: "optuslite"
                        }, {
                          value: "optusspark",
                          label: "optusspark",
                          title: "optusspark"
                        }] : [], {
                          value: "high",
                          label: t("pixelCreationQualityHigh"),
                          disabled: we && g ? la(g.width, g.height, 768) > 768 : !1
                        }, {
                          value: "medium",
                          label: t("pixelCreationQualityMedium")
                        }, {
                          value: "low",
                          label: t("pixelCreationQualityLow")
                        }],
                        style: {
                          width: 180,
                          maxWidth: "100%"
                        }
                      })]
                    }), m === "custom" ? r(b.Text, {
                      type: "secondary",
                      style: {
                        display: "block",
                        marginTop: 4,
                        fontSize: 12
                      },
                      children: t("pixelCreationCustomSize", {
                        size: g ? `${g.width} × ${g.height}` : "—"
                      })
                    }) : null, r(vc, {
                      active: Xt,
                      fable: m === "fable",
                      value: fe,
                      disabled: c || p,
                      onChange: fr
                    }), hs ? r(b.Text, {
                      type: "danger",
                      style: {
                        display: "block",
                        marginTop: 4
                      },
                      children: t(fe === "portrait" ? "pixelCreationAstraPortraitLimit" : "pixelCreationAstraLandscapeLimit")
                    }) : null]
                  })]
                }), jn(m) ? r(jr, {
                  type: "warning",
                  showIcon: !0,
                  title: t("pixelCreationExperimentalWarning"),
                  description: t("pixelCreationExperimentalDetails", {
                    multiplier: m === "fable" ? 1.5 : 2
                  })
                }) : null, l(Nr, {
                  gutter: [12, 12],
                  align: "middle",
                  children: [l(Pe, {
                    xs: 24,
                    sm: 12,
                    children: [l(A, {
                      wrap: !0,
                      size: 12,
                      children: [r(b.Text, {
                        strong: !0,
                        children: t("pixelCreationShrink")
                      }), r(ae, {
                        checked: !mt(m) && dn,
                        disabled: c || p || mt(m),
                        onChange: e => va(e.target.checked),
                        children: t("pixelCreationTraditionalBackgroundRemoval")
                      })]
                    }), r(zr, {
                      min: 0,
                      max: 16,
                      precision: 0,
                      value: cn,
                      disabled: c || mt(m),
                      onChange: e => gr(Math.max(0, Math.min(16, Math.round(Number(e) || 0)))),
                      style: {
                        width: "100%",
                        marginTop: 6
                      }
                    })]
                  }), l(Pe, {
                    xs: 24,
                    sm: 12,
                    children: [r(b.Text, {
                      strong: !0,
                      children: t("pixelCreationRenderQuality")
                    }), r($e, {
                      "aria-label": t("pixelCreationRenderQuality"),
                      value: sn,
                      onChange: ka,
                      disabled: c,
                      options: [{
                        value: "high",
                        label: t("pixelCreationRenderQualityHigh")
                      }, {
                        value: "ultra",
                        label: t("pixelCreationRenderQualityUltra")
                      }],
                      style: {
                        width: "100%",
                        marginTop: 6
                      }
                    })]
                  })]
                }), l(Nr, {
                  gutter: [12, 12],
                  align: "middle",
                  children: [l(Pe, {
                    xs: 24,
                    sm: 12,
                    children: [l(A, {
                      wrap: !0,
                      size: 12,
                      children: [r(b.Text, {
                        strong: !0,
                        children: t("pixelCreationEdgeProtection")
                      }), r(ae, {
                        checked: pn,
                        disabled: c || p,
                        onChange: e => Aa(e.target.checked),
                        children: t("pixelCreationPixelGridAlign")
                      })]
                    }), r($e, {
                      "aria-label": t("pixelCreationEdgeProtection"),
                      value: un,
                      onChange: si,
                      disabled: c || p || mt(m),
                      options: [{
                        value: "off",
                        label: t("pixelCreationEdgeProtectionOff")
                      }, {
                        value: "light",
                        label: t("pixelCreationEdgeProtectionLight")
                      }, {
                        value: "strong",
                        label: t("pixelCreationEdgeProtectionStrong")
                      }],
                      style: {
                        width: "100%",
                        marginTop: 6
                      }
                    })]
                  }), l(Pe, {
                    xs: 24,
                    sm: 12,
                    children: [r(b.Text, {
                      strong: !0,
                      children: t("pixelCreationGenerationCount")
                    }), r(zr, {
                      "aria-label": t("pixelCreationGenerationCount"),
                      min: 1,
                      max: 1,
                      precision: 0,
                      value: hr,
                      disabled: !0,
                      style: {
                        width: "100%",
                        marginTop: 6
                      }
                    }), c ? r(b.Text, {
                      children: t("pixelCreationBatchProgress", {
                        current: Ul,
                        total: hr
                      })
                    }) : null]
                  })]
                }), l("div", {
                  className: "pixel-studio-generation-options",
                  children: [r(ae, {
                    checked: be,
                    onChange: e => Qe(e.target.checked),
                    disabled: c || p,
                    children: t("pixelCreationPaidMode")
                  }), r(ae, {
                    checked: Bt,
                    onChange: e => ua(e.target.checked),
                    disabled: c || p || C.offer?.skipCutoutVersion !== "original-only-v1",
                    children: t("pixelCreationSkipCutout")
                  }), r(ae, {
                    checked: qt,
                    disabled: c || p,
                    onChange: e => {
                      on(e.target.checked), e.target.checked && si("strong")
                    },
                    children: t("pixelCreationPixelStyle")
                  }), r(ae, {
                    checked: Kn,
                    onChange: e => pa(e.target.checked),
                    disabled: c || p || !Bt,
                    children: t("pixelCreationAutoPostprocess")
                  }), !S && r(ae, {
                    checked: zt,
                    onChange: e => Wn(e.target.checked),
                    disabled: c || p || !zt && !ta(C.offer?.soundEffectsVersion, m),
                    title: t(ta(C.offer?.soundEffectsVersion, m) ? "pixelCreationAudioHint" : "pixelCreationAudioUnavailable"),
                    children: t("pixelCreationAddAudio")
                  }), !S && r(ae, {
                    checked: Yr,
                    onChange: e => kl(e.target.checked),
                    disabled: c || p || !Yr && !Ui,
                    title: t(Ui ? "pixelCreationInternalPromptHint" : "pixelCreationInternalPromptUnavailable"),
                    children: t("pixelCreationInternalPrompt")
                  })]
                }), In ? r(b.Text, {
                  type: "danger",
                  style: {
                    fontSize: 12
                  },
                  children: t(Ro)
                }) : null, be ? r(b.Text, {
                  type: "secondary",
                  style: {
                    fontSize: 12
                  },
                  children: t("pixelCreationPaidModeHint", {
                    count: bo
                  })
                }) : null, Bi && !C.loading ? r(b.Text, {
                  type: "warning",
                  children: t(m === "custom" ? "pixelCreationCustomPending" : "pixelCreationPricingPending")
                }) : null, bs ? l("div", {
                  style: {
                    padding: 12,
                    borderRadius: 8,
                    background: "#fff7e6",
                    border: "1px solid #ffd591"
                  },
                  children: [r(b.Text, {
                    children: t("pixelCreationPaidLineRecommendation", {
                      optus: Gr(ee, "optus"),
                      queued: wo ?? 0
                    })
                  }), r(A, {
                    wrap: !0,
                    style: {
                      marginTop: 8
                    },
                    children: r(y, {
                      disabled: p || fn,
                      onClick: () => {
                        ln("optus"), fr("default"), Qe(!0), Rt(!1), gr(qn.optus)
                      },
                      children: t("pixelCreationChoosePaidLine", {
                        mode: "Optus"
                      })
                    })
                  })]
                }) : null]
              }), r(y, {
                className: "pixel-studio-generate",
                type: "primary",
                size: "large",
                block: !0,
                icon: r(qs, {}),
                loading: S ? w.submitting || w.polling : c,
                disabled: S ? O || C.loading || !C.offer || C.cooldownSeconds > 0 || !w.quote || w.busy : jt || an || ho || fo || I && !Y || xo || H || xe && !Je.length || Bi || In || p || O || !g || C.loading || !C.offer || C.cooldownSeconds > 0,
                onClick: _s,
                children: S ? C.cooldownSeconds > 0 ? t("pixelCreationCooldownRemaining", {
                  time: Kr(C.cooldownSeconds)
                }) : w.quote ? t(w.quote.campaignId ? w.busy ? "pixelCreationGeneratingFree" : "pixelCreationGenerateFree" : w.busy ? "pixelCreationGeneratingWithCost" : "pixelCreationGenerateWithCost", {
                  count: w.quote.usesConsumed
                }) : t("pixelCreationGenerate") : !c && In ? t(ys) : !c && C.cooldownSeconds > 0 ? t("pixelCreationCooldownRemaining", {
                  time: Kr(C.cooldownSeconds)
                }) : c && Ie?.task.status === "queued" && Ie.task.idleOnly ? t("pixelCreationWaitingForIdle") : c && xn !== null && xn > 0 ? t("pixelCreationWaitingButton", {
                  count: xn
                }) : (c ? vl : Cs) ? t(c ? "pixelCreationGeneratingFree" : "pixelCreationGenerateFree") : t(c ? "pixelCreationGeneratingWithCost" : "pixelCreationGenerateWithCost", {
                  count: bo
                })
              }), S && l(Fe, {
                children: [w.submitError && r(jr, {
                  showIcon: !0,
                  type: "warning",
                  title: "暂时无法提交",
                  description: w.submitError
                }), w.progress && r(b.Text, {
                  role: "status",
                  children: w.progress
                }), w.pending && !w.polling && r(y, {
                  onClick: w.resume,
                  children: "恢复任务"
                })]
              }), !S && l(Fe, {
                children: [c && Ie?.task.status === "queued" && (Ie.task.canCancel || Ie.task.canUpgrade) ? l(A, {
                  wrap: !0,
                  children: [Ie.task.canCancel ? r(y, {
                    disabled: _a,
                    onClick: () => Fa("cancel"),
                    children: t("pixelCreationCancelQueue")
                  }) : null, Ie.task.canUpgrade ? r(y, {
                    disabled: _a,
                    onClick: () => Fa("upgrade"),
                    children: t("pixelCreationUpgradeQueue", {
                      count: Ie.task.upgradeUses ?? 0
                    })
                  }) : null]
                }) : null, Ht && l(A, {
                  orientation: "vertical",
                  style: {
                    width: "100%"
                  },
                  children: [r(b.Text, {
                    strong: !0,
                    children: t("pixelCreationActiveTasks", {
                      count: mr.length
                    })
                  }), Yo(m) && !fn && r(b.Text, {
                    type: "secondary",
                    children: t("pixelCreationParallelHint")
                  }), mr.map(e => l("div", {
                    style: {
                      border: "1px solid #e0d8cc",
                      borderRadius: 6,
                      padding: "8px 12px"
                    },
                    children: [r(b.Text, {
                      strong: !0,
                      children: ["low", "medium", "high"].includes(e.quality) ? t(`pixelCreationQuality${Vn(e.quality)}`) : e.quality.toUpperCase()
                    }), " · ", r(b.Text, {
                      children: e.progress
                    }), e.taskId && r("div", {
                      style: {
                        fontSize: 11,
                        overflowWrap: "anywhere"
                      },
                      children: e.taskId
                    }), e.percent !== void 0 && r(Gn, {
                      value: {
                        percent: e.percent,
                        phase: e.percent === 100 ? "received" : "receiving"
                      }
                    })]
                  }, e.token))]
                }), c || Ua || Li > 0 ? l(A, {
                  wrap: !0,
                  children: [c ? r(te, {
                    size: "small"
                  }) : null, r(b.Text, {
                    type: "secondary",
                    children: Ua
                  }), r(Gn, {
                    value: Wl
                  }), c || Li > 0 ? r(b.Text, {
                    strong: !0,
                    style: {
                      color: We
                    },
                    children: t(c ? "pixelCreationTimerRunning" : "pixelCreationTimerFinished", {
                      time: Kr(Li)
                    })
                  }) : null]
                }) : null]
              })]
            })
          })
        }), r(Pe, {
          span: 24,
          children: l(Dn, {
            className: "pixel-studio-card pixel-studio-results",
            title: l("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 16,
                minWidth: 0
              },
              children: [l("span", {
                className: "pixel-studio-section-title",
                children: [r("span", {
                  className: "pixel-studio-step",
                  "aria-hidden": "true",
                  children: "03"
                }), t("pixelCreationResultTitle")]
              }), O ? r(te, {
                size: "small"
              }) : null, r(Qs, {
                type: "editable-card",
                hideAdd: !0,
                size: "small",
                activeKey: Yi < 0 ? V : "",
                style: {
                  flex: 1,
                  minWidth: 0
                },
                items: Os.map((e, n) => ({
                  key: e.id,
                  label: t("pixelCreationResultTab", {
                    count: Qi + n + 1
                  }),
                  disabled: c || p || O,
                  closable: !c && !p && !O
                })),
                onChange: e => {
                  !c && !p && !O && qi(ge.find(n => n.id === e))
                },
                onEdit: (e, n) => {
                  n === "remove" && !c && !p && !O && ko(String(e))
                }
              })]
            }),
            style: {
              borderColor: "#9a8b78"
            },
            children: [Yi >= 0 && r(b.Paragraph, {
              type: "secondary",
              role: "status",
              children: t("pixelCreationArchiveViewing", {
                count: Yi + 1
              })
            }), br || yn || me || at ? l(A, {
              wrap: !0,
              style: {
                marginBottom: 16
              },
              children: [Mo && Do ? r(y, {
                icon: r(Vs, {}),
                disabled: !!Re,
                onClick: Ds,
                children: t(z ? "pixelCreationSwitchToCutout" : "pixelCreationSwitchToOriginal")
              }) : null, r(y, {
                icon: r(Ji, {}),
                onClick: () => {
                  To([{
                    url: Fn,
                    name: Ma
                  }, {
                    url: Mn,
                    name: Ba
                  }, {
                    url: me,
                    name: za
                  }, {
                    url: at,
                    name: ja
                  }])
                },
                children: t("pixelCreationSendToStash")
              }), T ? r(y, {
                type: st ? "primary" : "default",
                icon: r($s, {}),
                onClick: () => {
                  vo(T, q)
                },
                children: t("pixelCreationAdjustFrames")
              }) : null, q ? r(y, {
                icon: r(Dt, {}),
                loading: Vt,
                onClick: () => {
                  Ur(q, zo, !0)
                },
                children: t(z ? "pixelCreationDownloadOriginalAnimation" : "pixelCreationDownloadCutoutAnimation")
              }) : null, T ? r(y, {
                icon: r(Dt, {}),
                disabled: Vt,
                onClick: () => {
                  Ur(T, Bo)
                },
                children: t(z ? "pixelCreationDownloadOriginalSequence" : "pixelCreationDownloadCutoutSequence")
              }) : null, r(y, {
                icon: r(Ws, {}),
                disabled: !Un,
                title: Un ? void 0 : t("pixelCreationPromptUnavailable"),
                onClick: () => {
                  Ls()
                },
                children: t("pixelCreationCopyPrompt")
              }), r(y, {
                disabled: !!Re || c || p || O || !ge.some(e => e.hasCutout || e.hasOriginal),
                onClick: () => bi(!0),
                children: t("pixelCreationContinue")
              }), r(y, {
                loading: Ya,
                disabled: !!Re || c || p || H || O || he || !q && !T,
                onClick: () => {
                  Us()
                },
                children: t("pixelCreationFreeReskin")
              }), r(y, {
                icon: r(Dt, {}),
                disabled: !!Re || !T || he,
                onClick: () => Ja(!0),
                children: t("pixelCreationNamedExport")
              }), wn && r(y, {
                icon: r(Dt, {}),
                disabled: Vt,
                onClick: () => {
                  Ur(wn, Zl)
                },
                children: t("pixelCreationDownloadAudio")
              })]
            }) : null, wn && l("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginTop: 12
              },
              children: [r(b.Text, {
                children: t("pixelCreationAudioPreview")
              }), r("audio", {
                controls: !0,
                preload: "metadata",
                src: wn,
                "aria-label": t("pixelCreationAudioPreview")
              }, V)]
            }), r(Gn, {
              value: gi
            }), br || yn || me || at ? l(A, {
              orientation: "vertical",
              size: 16,
              style: {
                width: "100%"
              },
              children: [r(b.Title, {
                level: 5,
                style: {
                  margin: 0
                },
                children: t(z ? "pixelCreationOriginalResult" : "pixelCreationCutoutResult")
              }), T && l(A, {
                wrap: !0,
                children: [z && me && r(y, {
                  disabled: !!Re,
                  type: At ? "primary" : "default",
                  onClick: () => Ne(e => !e),
                  children: t("pixelCreationColorMatte")
                }), !z && !At && l(Fe, {
                  children: [r(y, {
                    disabled: he,
                    onClick: () => Et(!0),
                    children: t("pixelCreationEdgeCleanup")
                  }), r(y, {
                    disabled: he,
                    onClick: () => St(!0),
                    children: t("pixelCreationQuantize")
                  }), r(y, {
                    disabled: he,
                    onClick: () => Tt(!0),
                    children: t("pixelCreationResultScale")
                  })]
                }), r(y, {
                  loading: !!Re,
                  disabled: !me || !!Re || he || c || p || O,
                  onClick: () => {
                    Bs()
                  },
                  children: t("pixelCreationOneClick")
                }), r(y, {
                  icon: r(Wo, {}),
                  disabled: !!Re || he,
                  loading: $a,
                  onClick: () => {
                    Ms()
                  },
                  children: t("pixelCreationSendToSheetPro")
                }), r(y, {
                  disabled: !!Re || he,
                  onClick: () => {
                    Tt(!1), St(!1), Et(!1), $t(!0)
                  },
                  children: t("pixelCreationHsl")
                })]
              }), ls && T && r(Ve, {
                fallback: r(te, {}),
                children: r(Cd, {
                  sequenceUrl: T,
                  animationUrl: q,
                  duration: X,
                  previewBackgroundStyle: kt,
                  onClose: () => $t(!1),
                  onApply: e => {
                    pt(), J(ne.current), ne.current = e, vt(e), ot(0), Ne(!1), $t(!1), _e("cutout")
                  }
                }, V + T)
              }), Re && r(b.Text, {
                role: "status",
                type: "secondary",
                children: t(`pixelCreationOneClick_${Re}`)
              }), os && !z && !At && T && r(Ve, {
                fallback: r(te, {}),
                children: r(xd, {
                  sequenceUrl: T,
                  animationUrl: q,
                  duration: X,
                  onClose: () => Tt(!1),
                  onApply: e => {
                    pt(), J(ne.current), ne.current = e, vt(e), ot(0), Ne(!1), Tt(!1), _e("cutout")
                  }
                }, V + T)
              }), ss && !z && !At && T && r(Ve, {
                fallback: r(te, {}),
                children: r(bd, {
                  sequenceUrl: T,
                  animationUrl: q,
                  duration: X,
                  initialPreviewBackground: {
                    mode: hi,
                    color: xi
                  },
                  onClose: () => Et(!1),
                  onApply: e => {
                    pt(), J(ne.current), ne.current = e, vt(e), ot(0), Ne(!1), Et(!1), _e("cutout")
                  }
                }, V + T)
              }), as && !z && !At && T && r(Ve, {
                fallback: r(te, {}),
                children: r(hd, {
                  sequenceUrl: T,
                  animationUrl: q,
                  duration: X,
                  onClose: () => St(!1),
                  onApply: e => {
                    pt(), J(ne.current), ne.current = e, vt(e), ot(0), Ne(!1), St(!1), _e("cutout")
                  }
                }, V + T)
              }), z && me && r(Fe, {
                children: At && r(Ve, {
                  fallback: r(te, {}),
                  children: r(md, {
                    sequenceUrl: me,
                    animationUrl: at,
                    duration: X,
                    backgroundColor: ke(Rn),
                    previewBackgroundStyle: kt,
                    onApply: e => {
                      pt(), J(ne.current), ne.current = e, vt(e), ot(0), Ne(!1), _e("cutout")
                    }
                  }, V + me.slice(0, 80))
                })
              }), l("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "8px 20px",
                  width: "100%"
                },
                children: [!z && br ? l("div", {
                  style: {
                    display: "grid",
                    gridTemplateColumns: "max-content minmax(60px, 1fr) 48px",
                    gap: 8,
                    alignItems: "center",
                    width: "min(100%, 560px)"
                  },
                  children: [r(b.Text, {
                    strong: !0,
                    children: t("pixelCreationBackgroundSuppression")
                  }), r(Vo, {
                    min: 0,
                    max: 100,
                    step: 1,
                    value: qa,
                    disabled: !Fs || he,
                    tooltip: {
                      formatter: e => `${e??0}%`
                    },
                    onChange: ot,
                    onChangeComplete: e => {
                      ws(e)
                    }
                  }), l(A, {
                    size: 6,
                    children: [l(b.Text, {
                      children: [qa, "%"]
                    }), he ? r(te, {
                      size: "small"
                    }) : null]
                  })]
                }) : null, l(A, {
                  wrap: !0,
                  size: 8,
                  children: [r(b.Text, {
                    strong: !0,
                    children: t("pixelCreationPreviewBackground")
                  }), r($e, {
                    "aria-label": t("pixelCreationPreviewBackground"),
                    size: "small",
                    value: hi,
                    style: {
                      width: 140
                    },
                    options: [{
                      value: "solid",
                      label: t("pixelCreationPreviewBackgroundSolid")
                    }, {
                      value: "checkerboard",
                      label: t("pixelCreationPreviewBackgroundCheckerboard")
                    }],
                    onChange: e => {
                      Ga(e), oe(ca, e)
                    }
                  }), r("input", {
                    type: "color",
                    "aria-label": t("pixelCreationPreviewBackgroundColor"),
                    title: t("pixelCreationPreviewBackgroundColor"),
                    value: xi,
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
                      const n = e.currentTarget.value;
                      is(n), Ga("solid"), oe(hl, n), oe(ca, "solid")
                    }
                  })]
                })]
              }), !At && l(Nr, {
                gutter: [16, 16],
                style: {
                  width: "100%"
                },
                children: [q ? l(Pe, {
                  xs: 24,
                  lg: 10,
                  children: [r(b.Text, {
                    strong: !0,
                    style: {
                      display: "block",
                      marginBottom: 8
                    },
                    children: t(z ? "pixelCreationOriginalAnimationPreview" : "pixelCreationAnimationPreview")
                  }), T ? r(Sc, {
                    sequenceUrl: T,
                    animationUrl: q,
                    duration: X,
                    label: t(z ? "pixelCreationOriginalAnimationPreview" : "pixelCreationAnimationPreview"),
                    previewBackgroundStyle: kt
                  }, T) : r("div", {
                    style: {
                      height: 280,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      ...kt,
                      borderRadius: 8,
                      overflow: "hidden"
                    },
                    children: r("img", {
                      src: q,
                      alt: t(z ? "pixelCreationOriginalAnimationPreview" : "pixelCreationAnimationPreview"),
                      style: {
                        display: "block",
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                        imageRendering: "pixelated"
                      }
                    })
                  })]
                }) : null, T ? l(Pe, {
                  xs: 24,
                  lg: q ? 14 : 24,
                  children: [r(b.Text, {
                    strong: !0,
                    style: {
                      display: "block",
                      marginBottom: 8
                    },
                    children: t(z ? "pixelCreationOriginalSequencePreview" : "pixelCreationSequencePreview")
                  }), r("div", {
                    style: {
                      minHeight: 260,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      ...kt,
                      borderRadius: 8,
                      overflow: "auto"
                    },
                    children: r("img", {
                      src: T,
                      alt: t(z ? "pixelCreationOriginalSequencePreview" : "pixelCreationSequencePreview"),
                      style: {
                        display: "block",
                        maxWidth: "100%",
                        maxHeight: 680,
                        objectFit: "contain",
                        imageRendering: "pixelated"
                      }
                    })
                  })]
                }) : null]
              })]
            }) : r("div", {
              style: {
                minHeight: 260,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#e7ded2",
                borderRadius: 8,
                overflow: "auto"
              },
              children: l(A, {
                orientation: "vertical",
                align: "center",
                children: [r(Ks, {
                  style: {
                    fontSize: 42,
                    color: "#9a8b78"
                  }
                }), r(b.Text, {
                  type: "secondary",
                  children: t("pixelCreationResultEmpty")
                })]
              })
            })]
          })
        }), st ? r(Pe, {
          span: 24,
          children: l(Dn, {
            ref: Ri,
            tabIndex: -1,
            "data-testid": "pixel-frame-adjustment",
            title: t("pixelCreationFrameAdjustTitle"),
            extra: r(y, {
              onClick: Ft,
              children: t("pixelCreationAdjustClose")
            }),
            style: {
              borderColor: We,
              scrollMarginTop: 16
            },
            children: [Ge && r(jr, {
              type: "error",
              showIcon: !0,
              title: t("pixelCreationAdjustFailed"),
              style: {
                marginBottom: 16
              },
              action: r(y, {
                onClick: () => {
                  N ? Mt(e => [...e]) : vo(T, q, !0)
                },
                children: t("pixelCreationAdjustRetry")
              })
            }), N ? l(A, {
              orientation: "vertical",
              size: 16,
              style: {
                width: "100%"
              },
              children: [r(b.Text, {
                type: "secondary",
                children: t("pixelCreationFrameAdjustHint")
              }), l(A, {
                wrap: !0,
                size: 10,
                children: [r(b.Text, {
                  strong: !0,
                  className: "pixel-frame-adjustment-count",
                  style: {
                    color: We
                  },
                  children: t("pixelCreationSelectedFrames", {
                    selected: U.length,
                    total: N.frameCount
                  })
                }), r(y, {
                  size: "small",
                  onClick: () => Mt(() => Array.from({
                    length: N.frameCount
                  }, (e, n) => n)),
                  children: t("pixelCreationSelectAll")
                }), r(y, {
                  size: "small",
                  onClick: () => Mt(() => []),
                  children: t("pixelCreationClearSelection")
                }), l(A, {
                  size: 6,
                  children: [r($e, {
                    size: "small",
                    "aria-label": t("pixelCreationFrameSamplingRatio"),
                    value: eo,
                    onChange: to,
                    style: {
                      width: 100
                    },
                    options: [
                      [3, 1],
                      [2, 1],
                      [4, 1],
                      [3, 2]
                    ].map(([e, n]) => ({
                      value: `${e}:${n}`,
                      label: t("pixelCreationFrameSamplingOption", {
                        group: e,
                        remove: n
                      })
                    }))
                  }), r(y, {
                    size: "small",
                    title: t("pixelCreationFrameSamplingHint"),
                    onClick: () => {
                      const [e, n] = eo.split(":").map(Number);
                      Mt(i => pd(i, e, n))
                    },
                    children: t("pixelCreationApplyFrameSampling")
                  })]
                }), l(A, {
                  size: 6,
                  children: [r(b.Text, {
                    children: t("pixelCreationFramesPerRow")
                  }), r(zr, {
                    "aria-label": t("pixelCreationFramesPerRow"),
                    min: 1,
                    max: 32,
                    precision: 0,
                    value: It,
                    onChange: e => {
                      const n = Math.max(1, Math.min(32, Math.round(Number(e) || 1)));
                      n !== It && (_r(!0), Ei(n))
                    },
                    style: {
                      width: 76
                    }
                  })]
                }), r(y, {
                  size: "small",
                  type: G ? "primary" : "default",
                  disabled: U.length === 0,
                  title: G ? t("pixelCreationFrameLoopActive", {
                    start: G.start + 1,
                    end: G.end + 1,
                    count: G.count
                  }) : void 0,
                  onClick: () => {
                    ro(G ?? {
                      start: U[0],
                      end: U.at(-1),
                      count: 2
                    }), Wt(!0)
                  },
                  children: t("pixelCreationFrameLoop")
                }), r(ae, {
                  checked: _i,
                  disabled: !Ai,
                  onChange: e => {
                    _r(!0), lo(e.target.checked)
                  },
                  children: t("pixelCreationUseNewGifAlgorithm")
                }), l("span", {
                  className: "pixel-frame-adjustment-status",
                  children: [r("span", {
                    style: {
                      visibility: qe ? "visible" : "hidden"
                    },
                    "aria-hidden": !qe,
                    children: r(te, {
                      size: "small"
                    })
                  }), l("span", {
                    className: "pixel-frame-adjustment-status-text",
                    children: [r("span", {
                      className: "pixel-frame-adjustment-status-size",
                      "aria-hidden": "true",
                      children: t("pixelCreationAdjustProgress", {
                        percent: 100
                      })
                    }), r(b.Text, {
                      type: "secondary",
                      role: "status",
                      children: qe ? t("pixelCreationAdjustProgress", {
                        percent: us
                      }) : Ge ? "" : t("pixelCreationAutoPreview")
                    })]
                  })]
                })]
              }), r("div", {
                ref: _n,
                "data-testid": "pixel-frame-selection",
                onPointerDown: ks,
                onPointerMove: vs,
                onPointerUp: So,
                onPointerCancel: So,
                onLostPointerCapture: () => {
                  ut.current = null, Lt.current = null, An(null)
                },
                style: {
                  userSelect: "none",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(82px, 1fr))",
                  gap: 10
                },
                children: Array.from({
                  length: N.frameCount
                }, (e, n) => {
                  const i = U.includes(n),
                    a = G?.start === n,
                    s = G?.end === n,
                    h = !!G && i && n >= G.start && n <= G.end;
                  return l("div", {
                    "data-frame-cell-index": n,
                    className: `pixel-frame-cell${h?" is-loop-range":""}${a?" is-loop-start":""}${s?" is-loop-end":""}`,
                    children: [l("button", {
                      "data-frame-index": n,
                      type: "button",
                      "aria-pressed": i,
                      "aria-label": t("pixelCreationFrameLabel", {
                        index: n + 1
                      }),
                      title: t("pixelCreationFrameLabel", {
                        index: n + 1
                      }),
                      onClick: u => {
                        if (u.detail > 0 && Ir.current) {
                          Ir.current = !1;
                          return
                        }
                        Mt(R => R.includes(n) ? R.filter(v => v !== n) : [...R, n].sort((v, _) => v - _))
                      },
                      style: Td(Rr, N, n, i, kt),
                      children: [r("span", {
                        style: Ed(i),
                        children: n + 1
                      }), r("span", {
                        style: Id(i),
                        children: i ? "✓" : ""
                      })]
                    }), ["start", "end"].filter(u => u === "start" ? a : s).map(u => l("button", {
                      type: "button",
                      role: "slider",
                      "data-loop-handle": u,
                      className: `pixel-frame-loop-handle is-${u}${fs===u?" is-dragging":""}`,
                      "aria-label": t(u === "start" ? "pixelCreationLoopStartMarker" : "pixelCreationLoopEndMarker"),
                      "aria-valuemin": u === "start" ? 1 : G.start + 1,
                      "aria-valuemax": u === "end" ? N.frameCount : G.end + 1,
                      "aria-valuenow": n + 1,
                      "aria-valuetext": t("pixelCreationFrameLabel", {
                        index: n + 1
                      }),
                      title: t("pixelCreationLoopMarkerHint"),
                      onPointerDown: R => Rs(R, u),
                      onKeyDown: R => Ps(R, u),
                      onClick: R => {
                        R.preventDefault(), R.stopPropagation()
                      },
                      children: [r("span", {
                        "aria-hidden": "true",
                        children: "↔"
                      }), t(u === "start" ? "pixelCreationLoopStartBadge" : "pixelCreationLoopEndBadge")]
                    }, u))]
                  }, n)
                })
              }), l(A, {
                wrap: !0,
                "data-testid": "pixel-frame-adjustment-actions",
                children: [r(b.Text, {
                  strong: !0,
                  children: t("pixelCreationAdjustedResult")
                }), r(y, {
                  icon: r(Ji, {}),
                  disabled: !se || qe || Ge || !U.length,
                  onClick: () => {
                    se && To([{
                      url: se.imageUrl,
                      name: "pixel-creation-selected.png"
                    }, {
                      url: se.animationUrl,
                      name: "pixel-creation-selected.gif"
                    }])
                  },
                  children: t("pixelCreationSendToStash")
                }), r(y, {
                  icon: r(Dt, {}),
                  disabled: !se || qe || Ge || !U.length || Vt,
                  onClick: () => {
                    se && Ur(se.animationUrl, "pixel-creation-selected.gif")
                  },
                  children: t("pixelCreationDownloadAdjustedAnimation")
                }), r(y, {
                  icon: r(Dt, {}),
                  disabled: !se || qe || Ge || !U.length || Vt,
                  onClick: () => {
                    se && Ur(se.imageUrl, "pixel-creation-selected.png")
                  },
                  children: t("pixelCreationDownloadAdjustedSequence")
                }), r(y, {
                  icon: r(Dt, {}),
                  loading: Oi,
                  disabled: !se || qe || Ge || !U.length,
                  onClick: () => {
                    zs()
                  },
                  children: t("pixelCreationDownloadGodotExample")
                })]
              }), r(Gn, {
                value: gi
              }), r(Tc, {
                sequenceUrl: Rr,
                duration: X,
                layout: N,
                selectedFrames: U,
                loop: G,
                columns: It,
                playbackRate: kr,
                onPlaybackRateChange: e => {
                  e !== kr && (_r(!0), oo(e))
                },
                resultUrl: se?.imageUrl,
                adjusting: qe,
                failed: Ge,
                previewBackgroundStyle: kt
              })]
            }) : Ge ? null : r("div", {
              style: {
                minHeight: 180,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              },
              children: l(A, {
                children: [r(te, {}), r(b.Text, {
                  role: "status",
                  children: t("pixelCreationAdjustLoading")
                })]
              })
            })]
          })
        }) : null]
      }), ds && T && r(Ve, {
        fallback: r(te, {}),
        children: r(wd, {
          sequenceUrl: T,
          animationUrl: q,
          duration: X,
          onClose: () => Ja(!1)
        }, T)
      }), cs && r(Ve, {
        fallback: r(te, {}),
        children: r(yd, {
          initialId: V,
          initialOriginal: z,
          sources: ge.filter(e => e.hasCutout || e.hasOriginal).map((e, n) => ({
            id: e.id,
            label: t("pixelCreationResultTab", {
              count: n + 1
            }),
            duration: e.duration,
            cutoutUrl: e.id === V ? Fn : "",
            originalUrl: e.id === V ? me : "",
            cutoutAnimationUrl: e.id === V ? Mn : "",
            originalAnimationUrl: e.id === V ? at : ""
          })),
          loadSource: async e => {
            const n = je.current.get(e) ?? await ia(e);
            if (!n) throw new Error("Saved result unavailable");
            return {
              id: e,
              label: e,
              duration: n.duration,
              cutoutUrl: n.result.image?.dataUrl || "",
              originalUrl: n.result.originalImage?.dataUrl || "",
              cutoutAnimationUrl: n.result.animation?.dataUrl,
              originalAnimationUrl: n.result.originalAnimation?.dataUrl
            }
          },
          onClose: () => bi(!1),
          onChoose: async e => {
            const n = await Or(e, !0);
            return n && wi.current?.scrollIntoView({
              behavior: "smooth",
              block: "start"
            }), n
          }
        })
      })]
    }), !S && r("aside", {
      className: "pixel-studio-preset-sidebar",
      children: r(Ec, {
        inline: !0,
        prompt: E,
        onApplyTemplate: rr,
        open: Tl,
        onOpenChange: El,
        busy: c || p,
        onApply: rr,
        attackElement: Zr,
        onAttackElementChange: ha,
        onApplyAttack: () => {
          if (c || p) return;
          const e = Ic(Zr);
          ye(e), oe(Ce, e), xt(e), Yn(null), ht.current?.focus({
            cursor: "end"
          }), ht.current?.resizableTextArea?.textArea.scrollIntoView({
            behavior: "smooth",
            block: "center"
          })
        }
      })
    })]
  })
}

function J(d) {
  d && (URL.revokeObjectURL(d.imageUrl), URL.revokeObjectURL(d.animationUrl))
}
async function kd(d) {
  if (!d.startsWith("blob:")) return d;
  const f = await fetch(d);
  if (!f.ok) throw new Error("Result could not be copied to the stash.");
  return URL.createObjectURL(await f.blob())
}

function da(d, f) {
  return d.status === "cancelled" ? f("pixelCreationQueueCancelled") : d.status === "queued" && d.idleOnly ? f("pixelCreationWaitingForIdle") : d.status === "queued" && (d.queueAhead ?? 0) > 0 ? f("pixelCreationQueueAhead", {
    count: d.queueAhead ?? 0
  }) : d.status === "succeeded" || d.detail === "Downloading" ? f("pixelCreationStageDownloading") : d.detail === "Processing" ? f("pixelCreationStageProcessing") : f("pixelCreationStageGenerating")
}

function vd() {
  return new Promise(d => window.setTimeout(d, 150))
}

function bl(d, f) {
  if (!(d instanceof lr)) return f("pixelCreationErrorUnexpected");
  switch (d.code) {
    case "paid_result_not_found":
    case "paid_result_not_ready":
    case "paid_result_download_busy":
    case "paid_result_download_limit":
    case "paid_result_expired":
    case "paid_result_transfer_failed":
    case "paid_result_timeout":
    case "paid_result_cooldown":
    case "paid_result_integrity_failed":
    case "paid_result_changed":
    case "paid_result_unavailable":
      return f(d.code);
    case "backend_maintenance":
      return f("backendMaintenance");
    case "generation_line_maintenance":
      return f("pixelCreationLineMaintenance");
    case "pixel_creation_idle_local_only":
      return f("pixelCreationIdleLocalOnly");
    case "pixel_creation_idle_timeout":
      return f("pixelCreationIdleTimeout");
    case "cancelled":
      return f("pixelCreationQueueCancelled");
    case "queue_task_not_waiting":
      return f("pixelCreationQueueNotWaiting");
    case "large_reference_paid_only":
      return f("pixelCreationLargeReferencePaidOnly");
    case "reference_price_changed":
      return f("pixelCreationReferencePriceChanged");
    case "internal_prompt_failed":
      return f("pixelCreationInternalPromptFailed");
    case "billing_confirmation_required":
      return f("pixelCreationBillingConfirmationRequired");
    case "optus_free_maintenance":
      return f("pixelCreationOptusPaidOnlyHint");
    case "astra_free_maintenance":
      return f("pixelCreationAstraPaidOnlyHint");
    case "custom_free_maintenance":
      return f("pixelCreationCustomPaidOnly");
    case "fable_free_maintenance":
    case "mythos_free_maintenance":
      return f("pixelCreationExperimentalPaidOnlyHint");
    case "key_task_busy":
      return f("pixelCreationKeyTaskBusy");
    case "cooldown":
      return f("pixelCreationCooldownRemaining", {
        time: Kr(d.cooldown?.retryAfterSeconds ?? 600)
      });
    case "campaign_balance":
      return f("pixelCreationCampaignBalance");
    case "campaign_verification_failed":
      return f("pixelCreationCampaignVerificationFailed");
    case "campaign_changed":
      return f("pixelCreationCampaignChanged");
    case "image_limit":
      return f("pixelCreationImageLimit");
    case "unauthorized":
      return f("pixelCreationErrorUnauthorized");
    case "quota":
      return f("pixelCreationErrorQuota");
    case "busy":
      return f("pixelCreationErrorBusy");
    case "request":
      return f("pixelCreationErrorRequest");
    case "timeout":
      return f("pixelCreationErrorTimeout");
    default:
      return f("pixelCreationErrorService")
  }
}

function Hr(d, f) {
  return d instanceof yl ? f("pixelCreationImageLimit") : d instanceof Error ? d.message : String(d)
}

function Kr(d) {
  const f = Math.floor(d / 60),
    j = d % 60;
  return `${String(f).padStart(2,"0")}:${String(j).padStart(2,"0")}`
}

function Ad(d, f) {
  return !!(d && d.top === f.top && d.right === f.right && d.bottom === f.bottom && d.left === f.left)
}

function Sd(d, f, j) {
  return Ad(d.edgeExpansion, f) && (d.sourceScale ?? 1) === (j.sourceScale ?? 1) && d.removeBackground === j.removeBackground && d.backgroundTolerance === j.backgroundTolerance && d.backgroundColor.toLowerCase() === (j.backgroundColor || "#ffffff").toLowerCase() && d.internalBackgroundMinPixels === j.internalBackgroundMinPixels && d.offsetX === j.offsetX && d.offsetY === j.offsetY
}

function Hn(d, f, j, Ae, ue, t, Ue) {
  const pe = {
    customBackground: d.customBackground,
    solidColor: d.solidColor,
    sourceScale: d.sourceScale ?? 1,
    removeBackground: d.removeBackground,
    backgroundTolerance: d.backgroundTolerance,
    backgroundColor: d.backgroundColor,
    internalBackgroundMinPixels: d.internalBackgroundMinPixels,
    offsetX: d.offsetX,
    offsetY: d.offsetY
  };
  f.current = pe, j(pe.removeBackground), Ae(pe.backgroundTolerance), ue(pe.internalBackgroundMinPixels), t(pe.customBackground ? Wr(pe.backgroundColor || "") || "#ffffff" : wl(pe.backgroundColor)), Ue({
    x: pe.offsetX,
    y: pe.offsetY
  })
}

function wl(d) {
  const f = (d || "").toLowerCase();
  return Cl[f] ? Cl[f] : Object.keys(Qr).find(j => Qr[j] === f) || "white"
}

function Vn(d) {
  return d.charAt(0).toUpperCase() + d.slice(1)
}
async function $n(d, f, j, Ae, ue, t = !1) {
  const Ue = await Vr(d, j, {
    ...Ae,
    solidColor: !1,
    offsetX: ue.x,
    offsetY: ue.y
  }, {
    width: f.sourceWidth,
    height: f.sourceHeight
  }, t);
  if (Ue.byteLength > $r) throw new yl;
  return Ue
}

function Td(d, f, j, Ae, ue) {
  const t = j % f.columns,
    Ue = Math.floor(j / f.columns),
    pe = f.columns <= 1 ? 0 : t / (f.columns - 1) * 100,
    be = f.rows <= 1 ? 0 : Ue / (f.rows - 1) * 100;
  return {
    position: "relative",
    width: "100%",
    minHeight: 72,
    aspectRatio: `${f.frameWidth} / ${f.frameHeight}`,
    padding: 0,
    border: `3px solid ${Ae?We:"#b9aa98"}`,
    borderRadius: 8,
    backgroundColor: ue.backgroundColor,
    backgroundImage: `url(${JSON.stringify(d)}), ${ue.backgroundImage}`,
    backgroundRepeat: "no-repeat, repeat",
    backgroundSize: `${f.columns*100}% ${f.rows*100}%, ${ue.backgroundSize||"auto"}`,
    backgroundPosition: `${pe}% ${be}%, 0 0`,
    cursor: "pointer",
    opacity: Ae ? 1 : .48,
    imageRendering: "pixelated",
    overflow: "hidden",
    boxShadow: Ae ? "0 0 0 1px rgba(181,82,51,0.24)" : "none"
  }
}

function Ed(d) {
  return {
    position: "absolute",
    left: 4,
    bottom: 4,
    minWidth: 22,
    padding: "1px 5px",
    borderRadius: 10,
    background: d ? We : "rgba(55,48,42,0.75)",
    color: "#fff",
    fontSize: 12,
    lineHeight: "18px"
  }
}

function Id(d) {
  return {
    position: "absolute",
    top: 4,
    right: 4,
    width: 22,
    height: 22,
    borderRadius: "50%",
    border: `2px solid ${d?"#fff":"#7f7162"}`,
    background: d ? We : "rgba(255,255,255,0.75)",
    color: "#fff",
    fontSize: 14,
    fontWeight: 700,
    lineHeight: "18px"
  }
}

function Bd(d) {
  return r(Pd, {
    ...d
  })
}
export {
  Bd as
  default
};