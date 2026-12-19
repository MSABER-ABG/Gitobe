;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "8f229cd7-cdde-c967-cd87-9d0bdbe56e41");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 470627, (e) => {
  "use strict";
  var i, t;
  let a = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  (t = i || (i = {})).Base32IncorrectEncoding = "B32_ENC_INVALID", t.DecodeTimeInvalidCharacter = "DEC_TIME_CHAR", t.DecodeTimeValueMalformed = "DEC_TIME_MALFORMED", t.EncodeTimeNegative = "ENC_TIME_NEG", t.EncodeTimeSizeExceeded = "ENC_TIME_SIZE_EXCEED", t.EncodeTimeValueMalformed = "ENC_TIME_MALFORMED", t.PRNGDetectFailure = "PRNG_DETECT", t.ULIDInvalid = "ULID_INVALID", t.Unexpected = "UNEXPECTED", t.UUIDInvalid = "UUID_INVALID";
  class r extends Error {
    constructor(e2, i2) {
      super(`${i2} (${e2})`), this.name = "ULIDError", this.code = e2;
    }
  }
  e.s(["f", 0, function(t2, n) {
    let s = n || (function() {
      let t3 = "u" > typeof WorkerGlobalScope && self instanceof WorkerGlobalScope ? self : "u" > typeof window ? window : e.g, a2 = t3 && (t3.crypto || t3.msCrypto) || null;
      if ("function" == typeof a2?.getRandomValues) return () => {
        let e2 = new Uint8Array(1);
        return a2.getRandomValues(e2), e2[0] / 256;
      };
      if ("function" == typeof a2?.randomBytes) return () => a2.randomBytes(1).readUInt8() / 256;
      throw new r(i.PRNGDetectFailure, "Failed to find a reliable PRNG");
    })();
    return (function(e2, t3 = 10) {
      if (isNaN(e2)) throw new r(i.EncodeTimeValueMalformed, `Time must be a number: ${e2}`);
      if (e2 > 281474976710655) throw new r(i.EncodeTimeSizeExceeded, `Cannot encode a time larger than 281474976710655: ${e2}`);
      if (e2 < 0) throw new r(i.EncodeTimeNegative, `Time must be positive: ${e2}`);
      if (false === Number.isInteger(e2)) throw new r(i.EncodeTimeValueMalformed, `Time must be an integer: ${e2}`);
      let n2, s2 = "";
      for (let i2 = t3; i2 > 0; i2--) n2 = e2 % 32, s2 = a.charAt(n2) + s2, e2 = (e2 - n2) / 32;
      return s2;
    })(!t2 || isNaN(t2) ? Date.now() : t2, 10) + (function(e2, i2) {
      let t3 = "";
      for (; e2 > 0; e2--) t3 = (function(e3) {
        let i3 = Math.floor(32 * e3()) % 32;
        return a.charAt(i3);
      })(i2) + t3;
      return t3;
    })(16, s);
  }]);
}, 409539, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(560226), a = e.i(555145), r = e.i(887527), n = e.i(892194), s = e.i(575084), l = e.i(541075);
  e.i(828525);
  var o = e.i(896620), c = e.i(358280);
  e.s(["f", 0, ({ charCount: e2, max: d, shouldShow: p, tooltipLabelExceeds: u, tooltipLabelDoesntExceed: m, units: f, ...g }) => {
    let h = (0, n.W)("gray.600", "gray.400"), y = (0, n.W)("blackAlpha.700", "whiteAlpha.700"), b = (0, n.W)("blackAlpha.200", "whiteAlpha.200"), x = "";
    return p && (x = e2 > d ? u ?? (0, i.jsx)(c.O, { id: "YEfcBv" }) : m ?? (0, i.jsx)(c.O, { id: "ZSr_Fa" })), (0, i.jsx)(o.f, { label: x, placement: "top", children: (0, i.jsxs)(a.f, { p: 1, px: 2, borderRadius: "md", display: "inline-flex", bg: e2 > d ? "red.200" : e2 >= 0.9 * d ? "orange.200" : "transparent", color: e2 > d ? "red.700" : e2 >= 0.9 * d ? "orange.700" : h, fontSize: "sm", cursor: "help", zIndex: 1, opacity: +!!p, transitionProperty: "common", transitionDuration: "normal", borderWidth: "1px", borderColor: e2 > d ? "red.300" : e2 >= 0.9 * d ? "orange.300" : "transparent", ...g, children: [e2 > d ? (0, i.jsx)(l.f, { icon: s.nA }) : (0, i.jsx)(t.f, { value: e2 / d * 100, color: y, trackColor: b, thickness: "12px", size: 4 }), (0, i.jsxs)(r.f, { children: [e2, "/", d, f ? ` ${f}` : ""] })] }) });
  }]);
}, 96889, (e) => {
  "use strict";
  var i = e.i(191788);
  let t = (0, i.createContext)(null);
  e.s(["S", 0, t, "T", 0, ["createWithAI", "createGenerate", "legacyGuidedMode", "createPaste", "createImport", "createStudio", "promptEditor", "home", "remixPromptEditor", "createFromTemplate", "createImportPpt"], "w", 0, () => {
    let e2 = (0, i.useContext)(t);
    if (!e2) throw Error("useAiGeneratorNavigationContext must be used within an AiGeneratorNavigationContext provider (RouterNavigation or ComponentNavigation).");
    return e2;
  }, "o", 0, () => (0, i.useContext)(t)]);
}, 956349, (e) => {
  "use strict";
  var i = e.i(408122), t = e.i(974994), a = e.i(400340);
  async function r(e2, i2) {
    let r2 = `${(0, t.i)()}/ai/design/image-generate`, n2 = { "Content-Type": "application/json" };
    e2.traceparent && (n2["aijsx-traceparent"] = e2.traceparent);
    let s2 = await fetch(r2, { signal: i2?.signal, method: "POST", headers: n2, body: JSON.stringify(e2), credentials: "include" });
    if (!s2.ok) throw await a.t.fromResponse(s2);
    return s2.json();
  }
  function n(e2) {
    return e2 instanceof a.t && e2.body?.code === "prohibited_input";
  }
  function s(e2) {
    return e2 instanceof a.t && e2.body?.code === "invalid_input_image";
  }
  e.s(["u", 0, function(e2) {
    return n(e2) ? i.X._({ id: "pL92_A" }) : s(e2) ? i.X._({ id: "uljc4M" }) : e2 instanceof Error && a.t.userFacingErrorDescription(e2) || i.X._({ id: "I4vdsJ" });
  }, "s", 0, r, "Y", 0, s, "t", 0, n]);
}, 166270, (e) => {
  "use strict";
  e.s(["C", () => O, "T", () => W]);
  var i = e.i(391398), t = e.i(794229), a = e.i(969641), r = e.i(970346), n = e.i(402818), s = e.i(555145), l = e.i(887527), o = e.i(654656), c = e.i(524473), d = e.i(541075), p = e.i(358280), u = e.i(745725), m = e.i(203828), f = e.i(191788);
  e.i(185340);
  var g = e.i(727961), h = e.i(523033), y = e.i(47490), b = e.i(640049), x = e.i(238687), j = e.i(270139), k = e.i(697686), v = e.i(986456), _ = e.i(816011), w = e.i(277404), S = e.i(270857), X = e.i(685313), I = e.i(82082), C = e.i(374649), R = e.i(701880), T = e.i(281155), D = e.i(399298), A = e.i(882726), z = e.i(312086), E = e.i(418755);
  e.i(615835);
  var L = e.i(195305);
  let W = 2;
  function $(e2) {
    return { messagesVersion: "v1", messages: e2 ? [{ id: `context-${(0, u.t)()}`, role: "user", parts: [{ type: "text", text: `The user's original request: ${e2}` }] }] : [] };
  }
  function O({ entryPoint: e2 }) {
    let u2 = (0, m.useRouter)(), M = (0, E.t)(), P = "string" == typeof u2.query.from ? u2.query.from : e2, U = (0, L.x)(), N = (0, C.l)(), [F] = (0, g.NP)(), { createBlankDesign: K, isCreating: V } = (0, S.f)({ entryPoint: e2 }), G = (0, f.useRef)(null), [B] = (0, f.useState)(() => (0, T.H)()), [H, q] = (0, f.useState)([]), Q = (0, f.useCallback)((e3) => {
      q((i2) => [...i2, e3]);
    }, []), { inFlight: Y, uploadFiles: J, removeInFlightUpload: Z, isUploading: ee } = (0, R.f)({ workspaceId: U, sessionId: B, context: "styleReference", maxCount: v.B, existingCount: H.length, onUploadComplete: Q }), ei = (0, f.useMemo)(() => [...H.map((e3) => ({ id: e3, src: e3, name: "Style reference", mimeType: "image/png", isUploading: false })), ...Y], [H, Y]), et = (0, f.useCallback)((e3) => {
      Y.some((i2) => i2.id === e3) ? Z(e3) : q((i2) => i2.filter((i3) => i3 !== e3));
    }, [Y, Z]), ea = (0, f.useCallback)((e3) => {
      q((i2) => [.../* @__PURE__ */ new Set([...i2, ...e3])]);
    }, []), { onMediaLibraryClick: er, isAtReferenceCap: en, mediaLibraryPicker: es } = (0, I.f)({ existingCount: ei.length, onAddUrls: ea }), { inputElement: el, onClick: eo } = (0, z.f)({ handleFilesCallback: J, multiple: true, accept: v.L }), ec = (0, f.useMemo)(() => H.filter((e3) => !e3.startsWith("blob:")), [H]), ed = (0, f.useRef)(false);
    (0, f.useEffect)(() => {
      ed.current || (ed.current = true, (0, A.r)({ sessionId: B, workspaceId: U ?? "", wizardVersion: W, entryPoint: e2 }));
    }, [B, U, e2]);
    let ep = (0, f.useRef)(null), eu = (0, f.useRef)(null), [em, ef] = (0, f.useState)(false), [eg, eh] = (0, f.useState)(null), ey = (0, E.g)(w.H), eb = (0, E.g)(w.G), ex = (0, E.g)(w.l), ej = (0, E.g)(w.V), ek = (0, E.g)(w.L), ev = (0, E.g)(w.u), e_ = (0, E.g)(w.g), ew = (0, E.g)(w.$), eS = (0, E.g)(w.R), eX = (0, E.g)(w.p), eI = (0, E.g)(w.c), eC = (0, E.g)(w.q), eR = (0, f.useCallback)((e3) => M((0, w.C)(e3)), [M]), { isGenerating: eT, isLoadingMore: eD, generatedImages: eA, suggestions: ez, currentSteering: eE, canGenerateMore: eL, generatedTitle: eW, handleGenerate: e$, handleGenerateMore: eO } = (0, X.f)({ workspaceId: U, sessionId: B, selectedType: ey, selectedLayoutKey: eb, selectedTheme: ex, selectedIllustrationStyle: ek, selectedStyleKey: ev, prompt: e_, count: eC, styleReferenceImages: ec, aspectRatio: eX, qualityTier: ej });
    (0, f.useEffect)(() => {
      if (!ey || !eb || !U) return;
      let e3 = eA.filter((e4) => e4.url && !e4.loading && !e4.error);
      if (0 === e3.length) return;
      let i2 = ex?.id ?? null, t2 = (0, T.I)(eA, { aspectRatio: eX, prompt: e_, qualityTier: ej, designType: ey, layoutType: eb, themeId: i2, styleReferenceImages: ec, imageStyleKey: ev, illustrationStyle: ek });
      F({ variables: { input: { id: B, workspaceId: U, previewImageUrl: e3[0].url ?? void 0, generatorSettings: { type: ey, layoutKey: eb, aspectRatio: eX, themeId: i2, qualityTier: ej, prompt: e_, enhancePrompt: true, styleReferenceUrls: [], illustrationStyle: "infographic" === ey && ek || void 0, imageStyleKey: "infographic" !== ey ? ev : void 0 }, imagesData: t2, chatData: $(e_) } } });
    }, [eA]);
    let eM = (e3) => {
      M((0, w.K)(e3)), ey && eb && M((0, w.k)(true));
    }, eP = !!(ey && eb && e_.trim() && !ee), eU = (0, f.useCallback)(async (i2) => {
      if (!ey || !eb || !U || !e_.trim()) return;
      let t2 = ex?.name ?? null;
      (0, A.i)({ sessionId: B, workspaceId: U, wizardVersion: W, entryPoint: e2, designType: ey, layout: eb, theme: t2, aspectRatio: eX, count: eC, qualityTier: ej, imageStyle: "infographic" === ey ? ek ?? null : ev ?? null, hasStyleReference: !ev && "infographic" !== ey && ec.length > 0, prompt: (0, A.T)(e_), promptLength: e_.length, steeringDirection: i2 ?? void 0, source: "wizard" });
      let a2 = Date.now(), r2 = await e$(i2);
      r2 && (0, A.c)({ sessionId: B, workspaceId: U, wizardVersion: W, entryPoint: e2, designType: ey, layout: eb, imageStyle: "infographic" === ey ? ek ?? null : ev ?? null, successCount: r2.successCount, failCount: r2.failCount, totalLatencyMs: Date.now() - a2 });
    }, [ey, eb, U, ex, B, eX, eC, ej, ek, ev, ec, e_, e$, e2]), eN = (0, f.useCallback)(async () => {
      if (!U || !e_.trim()) return;
      let i2 = "something-else", t2 = v.o;
      M((0, w.z)(i2)), M((0, w.I)(t2));
      let a2 = ex?.name ?? null;
      (0, A.i)({ sessionId: B, workspaceId: U, wizardVersion: W, entryPoint: e2, designType: i2, layout: t2, theme: a2, aspectRatio: eX, count: eC, qualityTier: ej, imageStyle: ev ?? null, hasStyleReference: !ev && ec.length > 0, prompt: (0, A.T)(e_), promptLength: e_.length, source: "quickPrompt" });
      let r2 = Date.now(), n2 = await e$(void 0, { type: i2, layoutKey: t2 });
      n2 && (0, A.c)({ sessionId: B, workspaceId: U, wizardVersion: W, entryPoint: e2, designType: i2, layout: t2, imageStyle: ev ?? null, successCount: n2.successCount, failCount: n2.failCount, totalLatencyMs: Date.now() - r2 });
    }, [U, e_, M, ex, ev, B, eX, eC, ej, ec, e$, e2]), eF = () => {
      ef(false), eh(null);
    }, eK = async (i2) => {
      if (!eb || !ey || !i2.url || !U) return;
      let t2 = ex?.id ?? null, a2 = (0, T.I)(eA, { aspectRatio: eX, prompt: e_, qualityTier: ej, designType: ey, layoutType: eb, themeId: t2, styleReferenceImages: ec, imageStyleKey: ev, illustrationStyle: ek, starredImageId: i2.id }), r2 = a2.find((e3) => e3.versions[0]?.imageUrl === i2.url), n2 = eA.findIndex((e3) => e3.id === i2.id);
      (0, A.s)({ sessionId: B, workspaceId: U, wizardVersion: W, entryPoint: e2, designType: ey, layout: eb, imageStyle: "infographic" === ey ? ek ?? null : ev ?? null, variationIndex: n2, imageId: r2?.id ?? "" }), await F({ variables: { input: { id: B, workspaceId: U, title: eW ?? void 0, previewImageUrl: i2.url, generatorSettings: { qualityTier: ej, type: ey, layoutKey: eb, aspectRatio: eX, themeId: t2, prompt: e_, enhancePrompt: true, styleReferenceUrls: [], illustrationStyle: "infographic" === ey && ek || void 0, imageStyleKey: "infographic" !== ey ? ev : void 0 }, imagesData: a2, chatData: $(e_) } } }), u2.push(`/design/${B}?from=${P}`);
    };
    return (0, i.jsxs)(o.f, { w: "100%", spacing: 0, align: "stretch", children: [(0, i.jsxs)(r.f, { in: !eI, animateOpacity: true, children: [(0, i.jsx)(b.f, { prompt: e_, selectedTheme: ex, selectedQualityTier: ej, aspectRatio: eX, count: eC, isGenerating: eT, promptInputRef: G, uploadedFiles: ei, uploadFiles: J, removeFile: et, onUploadClick: eo, onMediaLibraryClick: er, isAtReferenceCap: en, hasUploadingRefs: ee, onPromptChange: (e3) => M((0, w.D)(e3)), onThemeSelect: eM, onQualityTierChange: (e3) => {
      e3 !== ej && (0, A.M)({ workspaceId: U ?? "", sessionId: B, previousTier: ej, newTier: e3, source: "quickPrompt" }), M((0, w.x)(e3));
    }, onCountChange: eR, onAspectRatioChange: (e3) => M((0, w.T)(e3)), onGenerate: eN, selectedStyleKey: ev, onStyleKeyChange: (e3) => M((0, w.n)(e3)) }), (0, i.jsx)(r.f, { in: !eT && 0 === eA.length, animateOpacity: true, children: (0, i.jsxs)(s.f, { w: "100%", spacing: "3", alignItems: "center", my: 6, children: [(0, i.jsx)(n.f, { borderColor: "blackAlpha.400" }), (0, i.jsx)(l.f, { flexShrink: "0", color: "gray.600", children: (0, i.jsx)(p.O, { id: "PLWTTY" }) }), (0, i.jsx)(n.f, { borderColor: "blackAlpha.400" })] }) })] }), (0, i.jsxs)(r.f, { in: eI || 0 === eA.length && !eT, animateOpacity: true, children: [eI && (0, i.jsx)(a.f, { variant: "link", size: "sm", mt: 4, mb: 2, alignSelf: "flex-start", isDisabled: eT || eD, leftIcon: (0, i.jsx)(d.f, { icon: c.eI, fixedWidth: true }), onClick: () => {
      (0, A.w)({ sessionId: B, workspaceId: U ?? "", wizardVersion: W, entryPoint: e2, designType: ep.current, layout: eu.current, wizardStep: eu.current ? 2 : 1 }), ep.current = null, eu.current = null, M((0, w.y)(false)), M((0, w.d)([0]));
    }, color: "gray.500", fontWeight: "normal", children: (0, i.jsx)(p.O, { id: "hlLgyA" }) }), (0, i.jsxs)(t.f, { index: ew, onChange: (e3) => M((0, w.d)(e3)), allowMultiple: true, bg: "transparent", children: [(0, i.jsx)(j.f, { selectedType: ey, onTypeSelect: (i2) => {
      M((0, w.z)(i2)), M((0, w.I)(null)), M((0, w.y)(true)), ep.current = i2, eu.current = null, (0, A.h)({ sessionId: B, workspaceId: U ?? "", wizardVersion: W, entryPoint: e2, designType: i2 }), _.b[i2]?.freeform && M((0, w.I)(v.o)), eS ? M((0, w.d)(ew.includes(1) ? ew : [...ew, 1])) : M((0, w.d)([1]));
    } }), (0, i.jsx)(y.f, { selectedType: ey, selectedLayoutKey: eb, onLayoutSelect: (i2) => {
      if (M((0, w.I)(i2)), eu.current = i2, ey) {
        let e3 = (0, _.a)(ey, i2);
        e3 && M((0, w.T)((0, v.e)(e3.aspectRatio)));
      }
      (0, A.g)({ sessionId: B, workspaceId: U ?? "", wizardVersion: W, entryPoint: e2, designType: ey ?? "", layout: i2 }), eS || M((0, w.d)([2]));
    } }), (0, i.jsx)(x.f, { selectedType: ey, selectedLayoutKey: eb, selectedTheme: ex, selectedQualityTier: ej, prompt: e_, aspectRatio: eX, count: eC, isInfographic: "infographic" === ey, selectedIllustrationStyle: ek, onIllustrationStyleSelect: (e3) => M((0, w.r)(e3)), selectedStyleKey: ev, onStyleKeyChange: (e3) => M((0, w.n)(e3)), isGenerating: eT, canGenerate: eP, stepNumber: ey && _.b[ey]?.freeform ? 2 : 3, promptInputRef: G, uploadedFiles: ei, uploadFiles: J, removeFile: et, onUploadClick: eo, onMediaLibraryClick: er, isAtReferenceCap: en, onThemeSelect: eM, onQualityTierChange: (e3) => {
      e3 !== ej && (0, A.M)({ workspaceId: U ?? "", sessionId: B, previousTier: ej, newTier: e3, source: "wizard" }), M((0, w.x)(e3));
    }, onCountChange: eR, onPromptChange: (e3) => M((0, w.D)(e3)), onAspectRatioChange: (e3) => M((0, w.T)(e3)), onGenerate: () => eU() }), el] })] }), (0, i.jsx)(h.f, { generatedImages: eA, isGenerating: eT, isLoadingMore: eD, canGenerateMore: eL, suggestions: ez, currentSteering: eE, tierCost: (0, D.A)(ej, N).costs.generate, count: eC, onSelectVariation: (e3) => {
      eh(e3.id), ef(true);
    }, ratingContext: ey && eb ? { sessionId: B, designType: ey, layout: eb, imageStyle: "infographic" === ey ? ek ?? null : ev ?? null, theme: ex?.name ?? null } : void 0, onGenerateMore: () => {
      (0, A.Y)({ sessionId: B, workspaceId: U ?? "", wizardVersion: W, entryPoint: e2, designType: ey ?? "", layout: eb ?? "", imageStyle: "infographic" === ey ? ek ?? null : ev ?? null, existingImageCount: eA.length }), eO();
    }, onSteeringSelect: eU }), es, (0, i.jsx)(k.f, { isOpen: em, images: eA, selectedId: eg, modelName: "", onClose: eF, onSelectImage: eh, onUseDesign: (e3) => {
      eF(), eK(e3);
    } }), (0, i.jsx)(r.f, { in: !eT && !eD, animateOpacity: true, children: (0, i.jsx)(o.f, { textAlign: "center", mt: 12, pb: 8, children: (0, i.jsx)(a.f, { variant: "link", fontSize: "sm", isDisabled: eT || eD || V, onClick: () => K({ fromParam: P, sessionId: B }), rightIcon: (0, i.jsx)(d.f, { icon: c.t6, fixedWidth: true }), children: (0, i.jsx)(p.O, { id: "fLrACf" }) }) }) })] });
  }
}, 523033, 47490, 640049, 238687, 270139, 697686, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), a = e.i(969641), r = e.i(402818), n = e.i(676828), s = e.i(555145), l = e.i(818315), o = e.i(641099), c = e.i(147349), d = e.i(918228), p = e.i(887527), u = e.i(654656), m = e.i(575084), f = e.i(541075), g = e.i(358280), h = e.i(408122), y = e.i(191788), b = e.i(186003), x = e.i(973886), j = e.i(23917), k = e.i(413399), v = e.i(100623), _ = e.i(690310), w = e.i(274130), S = e.i(28710), X = e.i(882726);
  e.i(734710);
  var I = e.i(78387);
  function C({ image: e2, onSelect: a2, ratingContext: r2 }) {
    let [n2, o2] = (0, y.useState)(false), [d2, m2] = (0, y.useState)(null), [f2, g2] = (0, y.useState)(), x2 = e2.id + 1;
    (0, y.useEffect)(() => {
      e2.url !== d2 && o2(false);
    }, [e2.url, d2]);
    let j2 = e2.loading || e2.url && !n2, k2 = e2.url && n2, v2 = !!(r2 && n2 && e2.url && !e2.error), _2 = (0, y.useMemo)(() => (0, S.f)(r2?.designType ?? null, r2?.layout), [r2?.designType, r2?.layout]), I2 = (0, y.useCallback)((i2) => r2 && e2.url ? { source: "wizard", rating: i2, sessionId: r2.sessionId, imageId: null, versionId: null, versionIndex: null, totalVersions: null, operationType: "generate", prompt: e2.fullPrompt ?? null, model: null, targetAspectRatio: e2.aspectRatio ?? null, actualAspectRatio: null, imageWidth: null, imageHeight: null, designType: r2.designType, layoutType: r2.layout, imageStyle: r2.imageStyle, theme: r2.theme, parentVersionId: null, interactionId: e2.interactionId ?? null, imageUrl: e2.url } : null, [r2, e2]), R2 = (0, y.useCallback)((e3) => {
      g2(e3);
      let i2 = I2(e3);
      i2 && (0, X.v)(i2);
    }, [I2]), T2 = (0, y.useCallback)((e3, i2, t2) => {
      let a3 = e3 ?? f2;
      if (!a3) return;
      let r3 = I2(a3);
      r3 && (0, X.E)({ ...r3, feedback: i2, tags: t2 });
    }, [I2, f2]);
    return (0, i.jsxs)(u.f, { spacing: 2, align: "stretch", children: [(0, i.jsxs)(t.f, { borderRadius: "lg", overflow: "hidden", border: "1px solid", borderColor: "gray.200", bg: "gray.50", aspectRatio: (e2.aspectRatio || "1:1").replace(":", " / "), display: "flex", alignItems: "center", justifyContent: "center", cursor: k2 ? "pointer" : "default", transition: "all 0.15s", _hover: k2 ? { transform: "scale(1.02)", shadow: "md" } : {}, onClick: () => k2 && a2(), position: "relative", children: [j2 && !e2.error ? (0, i.jsxs)(u.f, { spacing: 2, px: 3, children: [(0, i.jsx)(c.f, { size: "sm", color: "purple.500" }), (0, i.jsx)(p.f, { fontSize: "xs", color: "gray.600", textAlign: "center", noOfLines: 2, fontWeight: "medium", children: e2.loading ? e2.variation?.title || h.X._({ id: "ZW9POg" }) : h.X._({ id: "WBEYnj" }) })] }) : e2.error ? (0, i.jsx)(p.f, { fontSize: "xs", color: "red.500", textAlign: "center", px: 2, children: e2.error }) : null, e2.url && (0, i.jsx)(l.f, { src: e2.url, alt: e2.variation?.title || h.X._({ id: "s97Qjc", values: { variationNumber: x2 } }), objectFit: "cover", w: "100%", h: "100%", position: "absolute", inset: 0, onLoad: () => {
      o2(true), m2(e2.url);
    }, opacity: +!!n2, transition: "opacity 0.2s ease-in" })] }), (e2.variation || v2) && (0, i.jsxs)(t.f, { px: 1, children: [(0, i.jsxs)(s.f, { align: "center", justify: "space-between", spacing: 2, minH: 6, children: [e2.variation ? (0, i.jsx)(p.f, { fontSize: "sm", fontWeight: "600", noOfLines: 1, flex: 1, minW: 0, children: e2.variation.title }) : (0, i.jsx)(t.f, { flex: 1 }), v2 && (0, i.jsx)(t.f, { flexShrink: 0, onClick: (e3) => e3.stopPropagation(), children: (0, i.jsx)(b.K, { rating: f2, setRating: R2, RatingButtons: w.f, trackFeedback: T2, feedbackTags: _2, size: "xs" }) })] }), e2.variation?.description && (0, i.jsx)(p.f, { fontSize: "xs", color: "gray.600", noOfLines: 2, children: e2.variation.description })] })] });
  }
  e.s(["f", 0, function({ generatedImages: e2, isGenerating: l2, isLoadingMore: c2, canGenerateMore: u2, suggestions: y2, currentSteering: b2, tierCost: w2, count: S2, onSelectVariation: X2, onGenerateMore: R2, onSteeringSelect: T2, ratingContext: D2 }) {
    let { creditWarning: A2 } = (0, _.f)({ surface: "design-anything", cost: w2 * S2, source: { segmentEvent: I.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_DESIGN_ANYTHING, upsellLocation: "credits.designAnythingWizard" } });
    return 0 === e2.length ? null : (0, i.jsxs)(t.f, { mt: 8, p: 6, bg: "white", borderRadius: "lg", border: "1px solid", borderColor: "gray.200", children: [(0, i.jsxs)(d.f, { spacing: 2, children: [(0, i.jsx)(s.f, { justify: "space-between", children: (0, i.jsx)(n.f, { size: "md", children: (0, i.jsx)(g.O, { id: "P7ynMN" }) }) }), (0, i.jsx)(p.f, { fontSize: "sm", color: "gray.600", mb: 4, children: (0, i.jsx)(g.O, { id: "dMnPzp" }) })] }), (0, i.jsx)(o.f, { columns: { base: 1, md: 3 }, spacing: 4, children: e2.map((e3) => (0, i.jsx)(C, { image: e3, onSelect: () => X2(e3), ratingContext: D2 }, e3.id)) }), !l2 && u2 && (0, i.jsxs)(t.f, { mt: 6, pt: 4, children: [A2 && (0, i.jsx)(t.f, { mb: 4, children: (0, i.jsx)(x.v, { status: A2.status, title: A2.title, subtitle: A2.subtitle, ...(0, v._)(A2.cta), onDismiss: A2.onDismiss }) }), (0, i.jsx)(s.f, { mb: 4, flex: 1, justify: "center", align: "center", children: (0, i.jsx)(k.f, { creditWarning: A2, children: (0, i.jsxs)(a.f, { size: "md", variant: "solid", position: "relative", w: { base: "100%", md: "auto" }, pe: c2 ? void 0 : 16, onClick: () => {
      A2?.isBlocking ? A2.cta.onClick?.() : R2();
    }, isLoading: c2, loadingText: h.X._({ id: "xBYP_D" }), isDisabled: c2, children: [(0, i.jsx)(g.O, { id: "ea7nHB" }), !c2 && (0, i.jsx)(j.E, { totalCredits: w2 * S2, position: "absolute", insetEnd: 4 })] }) }) }), (0, i.jsx)(r.f, {}), y2.length > 0 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(p.f, { fontSize: "sm", color: "gray.600", mb: 3, mt: 6, children: b2 ? h.X._({ id: "Zk7S8-", values: { currentSteering: b2 } }) : h.X._({ id: "4hrJu9" }) }), (0, i.jsx)(s.f, { spacing: 2, flexWrap: "wrap", gap: 2, children: y2.map((e3, t2) => (0, i.jsx)(k.f, { creditWarning: A2, children: (0, i.jsx)(a.f, { leftIcon: (0, i.jsx)(f.f, { icon: m.XZ }), onClick: () => {
      A2?.isBlocking ? A2.cta.onClick?.() : T2(e3);
    }, isDisabled: c2, borderRadius: "full", variant: "ghost", bg: "blackAlpha.100", color: "blue.950", size: "xs", flexShrink: 0, sx: { "&:hover": { bg: "blackAlpha.300" }, "&:disabled:hover": { bg: "blackAlpha.100" } }, children: e3 }) }, t2)) })] })] })] });
  }], 523033);
  var R = e.i(408500), T = e.i(75151), D = e.i(713225), A = e.i(18296), z = e.i(865799), E = e.i(816011);
  function L({ isSelected: e2, onClick: r2, title: n2, description: s2, imageUrl: l2, badge: o2 }) {
    return (0, i.jsx)(a.f, { variant: "ghost", onClick: r2, minH: "auto", h: "auto", minW: "auto", _hover: { bg: "transparent" }, w: "100%", p: 2, textAlign: "start", whiteSpace: "normal", alignItems: "flex-start", flexDir: "column", borderRadius: "md", role: "group", children: (0, i.jsxs)(u.f, { flex: 1, spacing: l2 ? 3 : 1, align: "stretch", w: "100%", children: [l2 && (0, i.jsx)(t.f, { aspectRatio: "1 / 1", borderColor: e2 ? "blue.500" : "gray.200", _groupHover: { borderColor: "blue.500", shadow: "base" }, transitionProperty: "common", transitionDuration: "normal", borderRadius: "md", borderWidth: "1px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative", bgImage: l2, bgSize: "cover", bgPosition: "center", bgRepeat: "no-repeat", children: o2 && (0, i.jsx)(z.f, { position: "absolute", top: 1, insetEnd: 1, fontSize: "2xs", bg: "blackAlpha.600", color: "white", children: o2 }) }), (0, i.jsxs)(u.f, { spacing: 0.5, align: l2 ? "start" : "center", children: [(0, i.jsx)(p.f, { fontSize: "sm", fontWeight: e2 ? "bold" : "normal", children: n2 }), s2 && (0, i.jsx)(p.f, { fontSize: "xs", color: "gray.500", fontWeight: "500", noOfLines: 2, children: s2 })] })] }) });
  }
  e.s(["f", 0, function({ selectedType: e2, selectedLayoutKey: t2, onLayoutSelect: a2 }) {
    let r2 = !!e2 && E.b[e2]?.freeform, n2 = e2 ? E.s[e2] : [], c2 = n2.find((e3) => e3.key === t2);
    return r2 ? null : (0, i.jsxs)(D.f, { border: "1px solid", borderColor: "gray.200", borderRadius: "lg", mb: 4, bg: "white", isDisabled: !e2, children: [(0, i.jsxs)(R.f, { py: 3, px: 6, children: [(0, i.jsxs)(s.f, { flex: 1, spacing: 3, children: [(0, i.jsx)(z.f, { colorScheme: "trueblue", borderRadius: "full", px: 2, children: "2" }), (0, i.jsx)(p.f, { fontWeight: "semibold", children: (0, i.jsx)(g.O, { id: "HgtNzO" }) }), e2 && c2 && (0, i.jsxs)(s.f, { spacing: 2, ms: 2, display: { base: "none", md: "flex" }, children: [(0, i.jsx)(l.f, { src: c2.thumbnail, alt: c2.label(), h: "32px", maxW: "56px", objectFit: "cover", borderRadius: "md" }), (0, i.jsx)(p.f, { fontSize: "sm", color: "gray.600", children: c2.label() })] })] }), (0, i.jsx)(T.f, {})] }), (0, i.jsx)(A.f, { pb: 6, px: 6, children: e2 && (0, i.jsx)(o.f, { columns: { base: 2, md: "infographic" === e2 ? 5 : 4 }, spacing: 2, children: n2.map((e3) => (0, i.jsx)(L, { isSelected: t2 === e3.key, onClick: () => a2(e3.key), title: e3.label(), description: e3.description(), imageUrl: e3.thumbnail, badge: e3.aspectRatio }, e3.key)) }) })] });
  }], 47490);
  var W = e.i(970346), $ = e.i(613616), O = e.i(721455), M = e.i(148318), P = e.i(182895), U = e.i(704273), N = e.i(259658), F = e.i(306841), K = e.i(50034), V = e.i(935020), G = e.i(406112), B = e.i(524473), H = e.i(512257), q = e.i(180313), Q = e.i(717436), Y = e.i(399298), J = e.i(374649);
  function Z({ selectedQualityTier: e2, count: i2, upsellLocation: t2, onGenerate: a2 }) {
    let r2 = (0, J.l)(), n2 = (0, J.g)(), { creditWarning: s2 } = (0, _.f)({ surface: "design-anything", cost: (0, Y.A)(e2, r2).costs.generate * i2, source: { segmentEvent: I.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_DESIGN_ANYTHING, upsellLocation: t2 } }), l2 = n2 ? s2 : null, o2 = (0, y.useCallback)(() => {
      l2?.isBlocking ? l2.cta.onClick?.() : a2();
    }, [l2, a2]);
    return { creditWarning: l2, handleGenerate: o2 };
  }
  var ee = e.i(95459), ei = e.i(651925), et = e.i(455385);
  e.s(["f", 0, function({ prompt: e2, selectedTheme: r2, selectedQualityTier: n2, aspectRatio: l2, count: o2, isGenerating: c2, promptInputRef: d2, uploadedFiles: b2, uploadFiles: _2, removeFile: w2, onUploadClick: S2, onMediaLibraryClick: X2, isAtReferenceCap: I2, hasUploadingRefs: C2, onPromptChange: R2, onThemeSelect: T2, onQualityTierChange: D2, onCountChange: A2, onAspectRatioChange: z2, onGenerate: E2, selectedStyleKey: L2, onStyleKeyChange: ea2 }) {
    let { isOpen: er2, onOpen: en2, onClose: es2 } = (0, G.f)(), el2 = (0, J.l)(), { canUsePremium: eo2, handleSelect: ec2 } = (0, Q.i)(D2), ed2 = !!e2.trim() && !C2, ep = (0, y.useCallback)((e3) => {
      T2(e3), es2();
    }, [T2, es2]), { creditWarning: eu, handleGenerate: em } = Z({ selectedQualityTier: n2, count: o2, upsellLocation: "credits.designAnythingQuickPrompt", onGenerate: E2 });
    return (0, i.jsxs)(u.f, { spacing: 4, align: "stretch", children: [(0, i.jsxs)(s.f, { mt: 4, maxW: "100%", overflowX: "hidden", flexWrap: "wrap", columnGap: 2, rowGap: 2, children: [(0, i.jsx)(t.f, { minW: "32", maxW: "44", flexShrink: 0, children: (0, i.jsxs)(F.f, { isOpen: er2, onOpen: en2, onClose: es2, placement: "bottom-start", isLazy: true, lazyBehavior: "keepMounted", autoFocus: false, children: [(0, i.jsx)(K.f, { children: (0, i.jsx)(a.f, { size: "sm", boxShadow: "none", w: "100%", textAlign: "start", justifyContent: "space-between", isDisabled: c2, rightIcon: (0, i.jsx)(f.f, { size: "xs", icon: B.dH }), children: (0, i.jsxs)(s.f, { spacing: 2, overflow: "hidden", minW: 0, children: [(0, i.jsx)($.f, { width: "20px", height: "20px", align: "center", justify: "center", flexShrink: 0, children: r2 ? (0, i.jsx)(et.f, { theme: r2, size: 16 }) : (0, i.jsx)(f.f, { icon: B.Js, fixedWidth: true }) }), (0, i.jsx)(p.f, { as: "span", noOfLines: 1, children: r2 ? r2.name : h.X._({ id: "6M3Z8r" }) })] }) }) }), (0, i.jsx)(q.f, { selectedThemeId: r2?.id ?? null, onSelect: ep })] }) }), (0, i.jsx)(t.f, { minW: "32", flexShrink: 0, children: (0, i.jsxs)(O.k, { isLazy: true, children: [(0, i.jsx)(M.f, { as: a.f, size: "sm", boxShadow: "none", w: "100%", textAlign: "start", justifyContent: "space-between", isDisabled: c2, rightIcon: (0, i.jsx)(f.f, { size: "xs", icon: B.dH }), children: (0, i.jsxs)(s.f, { spacing: 2, children: [(0, i.jsx)(f.f, { icon: H.k[l2], fixedWidth: true }), (0, i.jsx)(p.f, { as: "span", children: l2 })] }) }), (0, i.jsx)(V.f, { children: (0, i.jsx)(U.f, { minW: "0", zIndex: "popover", children: (0, i.jsx)(N.f, { value: l2, type: "radio", onChange: (e3) => z2(Array.isArray(e3) ? e3[0] : e3), children: H.Z.map((e3) => (0, i.jsx)(P.f, { value: e3, children: (0, i.jsxs)(s.f, { spacing: 2, children: [(0, i.jsx)($.f, { width: "20px", height: "20px", align: "center", justify: "center", children: (0, i.jsx)(f.f, { icon: H.k[e3], fixedWidth: true }) }), (0, i.jsx)(p.f, { as: "span", children: e3 })] }) }, e3)) }) }) })] }) }), (0, i.jsx)(t.f, { minW: "32", flexShrink: 0, children: (0, i.jsxs)(O.k, { isLazy: true, children: [(0, i.jsx)(M.f, { as: a.f, size: "sm", boxShadow: "none", w: "100%", textAlign: "start", justifyContent: "space-between", isDisabled: c2, rightIcon: (0, i.jsx)(f.f, { size: "xs", icon: B.dH }), children: (0, i.jsxs)(s.f, { spacing: 2, children: [(0, i.jsx)(f.f, { icon: B.aO, fixedWidth: true }), (0, i.jsx)(p.f, { as: "span", children: o2 })] }) }), (0, i.jsx)(V.f, { children: (0, i.jsx)(U.f, { minW: "0", zIndex: "popover", children: (0, i.jsx)(N.f, { value: String(o2), type: "radio", onChange: (e3) => A2(Number(Array.isArray(e3) ? e3[0] : e3)), children: [1, 2, 3].map((e3) => (0, i.jsx)(P.f, { value: String(e3), children: e3 }, e3)) }) }) })] }) }), (0, i.jsx)(t.f, { minW: "32", flexShrink: 0, children: (0, i.jsxs)(O.k, { isLazy: true, children: [(0, i.jsx)(M.f, { as: a.f, size: "sm", boxShadow: "none", w: "100%", textAlign: "start", justifyContent: "space-between", isDisabled: c2, rightIcon: (0, i.jsx)(f.f, { size: "xs", icon: B.dH }), children: (0, i.jsxs)(s.f, { spacing: 2, overflow: "hidden", minW: 0, children: [(0, i.jsx)(p.f, { as: "span", noOfLines: 1, children: (0, Y.A)(n2, el2).name }), (0, i.jsxs)(s.f, { spacing: 1, flexShrink: 0, children: [(0, i.jsx)(f.f, { icon: m.zz, size: "xs" }), (0, i.jsxs)(p.f, { fontSize: "xs", color: "gray.500", whiteSpace: "nowrap", children: [(0, Y.A)(n2, el2).costs.generate, " ", (0, i.jsx)(g.O, { id: "olwf-E" })] })] })] }) }), (0, i.jsx)(Q.F, { tiers: el2, selected: n2, onSelect: ec2, canUsePremium: eo2 })] }) })] }), (0, i.jsx)(ee.f, { inputRef: d2, value: e2, onChange: R2, placeholder: h.X._({ id: "BiLwIi" }), uploadedFiles: L2 ? [] : b2, uploadFiles: _2, removeFile: w2, onUploadClick: S2, onMediaLibraryClick: X2, isAtReferenceCap: I2, isDisabled: c2, textFontSize: { base: "md", md: "lg" }, textFontWeight: "500", inputPadding: { base: 2.5, md: 5 }, initialHeight: "60px", boxShadow: e2 ? "sm" : "lg", hideUploadButton: null !== L2 }), (0, i.jsx)(ei.f, { selectedStyleKey: L2, onStyleKeyChange: ea2, isDisabled: c2 }), eu && (0, i.jsx)(x.v, { status: eu.status, title: eu.title, subtitle: eu.subtitle, ...(0, v._)(eu.cta), onDismiss: eu.onDismiss }), (0, i.jsx)(W.f, { in: !!e2.trim() || c2, animateOpacity: true, children: (0, i.jsx)(k.f, { creditWarning: eu, children: (0, i.jsxs)(a.f, { variant: "solid", colorScheme: "trueblue", size: "md", w: "100%", borderRadius: "full", position: "relative", onClick: em, isLoading: c2, loadingText: h.X._({ id: "kl2u9W" }), isDisabled: !ed2, children: [(0, i.jsx)(g.O, { id: "CLIuao" }), (0, i.jsx)(j.E, { totalCredits: (0, Y.A)(n2, el2).costs.generate * o2, position: "absolute", insetEnd: 4 })] }) }) })] });
  }], 640049);
  var ea = e.i(316276), er = e.i(838825), en = e.i(562555), es = e.i(907839);
  e.s(["f", 0, function({ selectedType: e2, selectedLayoutKey: r2, selectedTheme: n2, selectedQualityTier: l2, prompt: o2, aspectRatio: c2, count: d2, isGenerating: m2, canGenerate: b2, stepNumber: _2 = 3, isInfographic: w2, selectedIllustrationStyle: S2, onIllustrationStyleSelect: X2, selectedStyleKey: I2, onStyleKeyChange: C2, promptInputRef: L2, uploadedFiles: W2, uploadFiles: O2, removeFile: M2, onUploadClick: P2, onMediaLibraryClick: U2, isAtReferenceCap: N2, onThemeSelect: V2, onQualityTierChange: el2, onCountChange: eo2, onPromptChange: ec2, onAspectRatioChange: ed2, onGenerate: ep }) {
    let eu, { isOpen: em, onOpen: ef, onClose: eg } = (0, G.f)(), eh = (0, J.l)(), { creditWarning: ey, handleGenerate: eb } = Z({ selectedQualityTier: l2, count: d2, upsellLocation: "credits.designAnythingWizard", onGenerate: ep }), ex = (0, y.useCallback)((e3) => {
      V2(e3), eg();
    }, [V2, eg]);
    return (0, i.jsxs)(D.f, { border: "1px solid", borderColor: "gray.200", borderRadius: "lg", mb: 4, bg: "white", isDisabled: !e2, children: [(0, i.jsxs)(R.f, { py: 4, px: 6, children: [(0, i.jsxs)(s.f, { flex: 1, spacing: 3, children: [(0, i.jsx)(z.f, { colorScheme: "trueblue", borderRadius: "full", px: 2, children: _2 }), (0, i.jsx)(p.f, { fontWeight: "semibold", children: (0, i.jsx)(g.O, { id: "oPbPKO" }) })] }), (0, i.jsx)(T.f, {})] }), (0, i.jsx)(A.f, { pb: 6, px: 6, children: (0, i.jsxs)(u.f, { spacing: 6, align: "stretch", children: [(0, i.jsx)(ee.f, { inputRef: L2, value: o2, onChange: ec2, placeholder: (eu = (e2 && E.b[e2]?.label())?.toLowerCase() || "design", h.X._({ id: "8La-rt", values: { typeName: eu } })), uploadedFiles: I2 || w2 ? [] : W2, uploadFiles: O2, removeFile: M2, onUploadClick: P2, onMediaLibraryClick: U2, isAtReferenceCap: N2, isDisabled: m2, hideUploadButton: !!I2 || !!w2 }), w2 && X2 && (0, i.jsx)(en.f, { selectedKey: S2, onSelect: X2, itemKeys: er.W, items: er.m, title: h.X._({ id: "V_y0Yv" }), showHoverPreview: true, modalType: "illustration", columns: 8, localStorageKey: es.f.recentlyUsedIllustrationStyles }), !w2 && C2 && (0, i.jsx)(ei.f, { selectedStyleKey: I2 ?? null, onStyleKeyChange: C2, isDisabled: m2 }), (0, i.jsxs)(s.f, { spacing: 4, align: "flex-start", flexDirection: { base: "column", md: "row" }, children: [(0, i.jsxs)(t.f, { flex: 1, minW: 0, w: { base: "100%", md: "auto" }, children: [(0, i.jsx)(p.f, { fontSize: "sm", fontWeight: "semibold", mb: 1, children: (0, i.jsx)(g.O, { id: "gOBRRv" }) }), (0, i.jsxs)(F.f, { isOpen: em, onOpen: ef, onClose: eg, placement: "bottom-start", isLazy: true, lazyBehavior: "keepMounted", autoFocus: false, children: [(0, i.jsx)(K.f, { children: (0, i.jsx)(a.f, { size: "sm", rightIcon: (0, i.jsx)(f.f, { icon: B.dH, fontSize: "12px" }), w: "100%", textAlign: "start", justifyContent: "space-between", fontWeight: "normal", isDisabled: m2, variant: "plain", boxShadow: "none", children: (0, i.jsxs)(s.f, { spacing: 2, overflow: "hidden", minW: 0, children: [(0, i.jsx)($.f, { width: "24px", height: "24px", align: "center", justify: "center", flexShrink: 0, children: n2 ? (0, i.jsx)(et.f, { theme: n2, size: 20 }) : (0, i.jsx)(f.f, { icon: B.Js, fixedWidth: true }) }), (0, i.jsx)(p.f, { as: "span", noOfLines: 1, children: n2 ? n2.name : h.X._({ id: "6M3Z8r" }) })] }) }) }), (0, i.jsx)(q.f, { selectedThemeId: n2?.id ?? null, onSelect: ex })] })] }), (0, i.jsxs)(t.f, { w: { base: "100%", md: "100px" }, flexShrink: 0, children: [(0, i.jsx)(p.f, { fontSize: "sm", fontWeight: "semibold", mb: 1, children: (0, i.jsx)(g.O, { id: "5a6IJI" }) }), (0, i.jsx)(H.g, { value: c2, onChange: ed2, isDisabled: m2, usePortal: true })] }), (0, i.jsxs)(t.f, { w: { base: "100%", md: "90px" }, flexShrink: 0, children: [(0, i.jsx)(p.f, { fontSize: "sm", fontWeight: "semibold", mb: 1, children: (0, i.jsx)(g.O, { id: "YpldIr" }) }), (0, i.jsx)(ea.f, { value: d2, setValue: eo2, isDisabled: m2, usePortal: true })] }), (0, i.jsxs)(t.f, { flex: 1, w: { base: "100%", md: "auto" }, children: [(0, i.jsx)(p.f, { fontSize: "sm", fontWeight: "semibold", mb: 1, children: (0, i.jsx)(g.O, { id: "485dQl" }) }), (0, i.jsx)(Q.o, { tiers: eh, value: l2, onChange: el2, isDisabled: m2 })] })] }), ey && (0, i.jsx)(x.v, { status: ey.status, title: ey.title, subtitle: ey.subtitle, ...(0, v._)(ey.cta), onDismiss: ey.onDismiss }), (0, i.jsx)(k.f, { creditWarning: ey, children: (0, i.jsxs)(a.f, { variant: "solid", size: "md", position: "relative", onClick: eb, isLoading: m2, loadingText: h.X._({ id: "kl2u9W" }), isDisabled: !b2, children: [(0, i.jsx)(g.O, { id: "CLIuao" }), (0, i.jsx)(j.E, { totalCredits: (0, Y.A)(l2, eh).costs.generate * d2, position: "absolute", insetEnd: 4 })] }) })] }) })] });
  }], 238687), e.s(["f", 0, function({ selectedType: e2, onTypeSelect: t2 }) {
    let a2 = e2 ? E.b[e2] : null;
    return (0, i.jsxs)(D.f, { border: "1px solid", borderColor: "gray.200", borderRadius: "lg", mb: 4, bg: "white", children: [(0, i.jsxs)(R.f, { py: 3, px: 6, children: [(0, i.jsxs)(s.f, { flex: 1, spacing: 3, children: [(0, i.jsx)(z.f, { colorScheme: "trueblue", borderRadius: "full", px: 2, children: "1" }), (0, i.jsx)(p.f, { fontWeight: "semibold", children: (0, i.jsx)(g.O, { id: "iV8s3k" }) }), a2 && (0, i.jsxs)(s.f, { spacing: 2, ms: 2, display: { base: "none", md: "flex" }, children: [(0, i.jsx)(l.f, { src: a2.sampleUrl, alt: a2.label(), boxSize: "32px", objectFit: "cover", borderRadius: "md" }), (0, i.jsx)(p.f, { fontSize: "sm", color: "gray.600", children: a2.label() })] })] }), (0, i.jsx)(T.f, {})] }), (0, i.jsx)(A.f, { pb: 6, px: 6, children: (0, i.jsx)(o.f, { columns: { base: 2, md: 4 }, spacing: 2, children: E.Q.map((a3) => (0, i.jsx)(L, { isSelected: e2 === a3.key, onClick: () => t2(a3.key), title: a3.label(), description: a3.description(), imageUrl: a3.sampleUrl }, a3.key)) }) })] });
  }], 270139);
  var el = e.i(344233), eo = e.i(775493), ec = e.i(588183), ed = e.i(751827);
  e.s(["f", 0, function({ isOpen: e2, images: r2, selectedId: n2, modelName: o2, onClose: c2, onSelectImage: d2, onUseDesign: u2 }) {
    let m2 = r2.filter((e3) => e3.url && !e3.loading && !e3.error), b2 = m2.findIndex((e3) => e3.id === n2), x2 = m2[b2], j2 = (0, y.useCallback)(() => {
      b2 > 0 && d2(m2[b2 - 1].id);
    }, [b2, m2, d2]), k2 = (0, y.useCallback)(() => {
      b2 < m2.length - 1 && d2(m2[b2 + 1].id);
    }, [b2, m2, d2]);
    return ((0, y.useEffect)(() => {
      if (!e2) return;
      let i2 = (e3) => {
        "ArrowLeft" === e3.key ? j2() : "ArrowRight" === e3.key ? k2() : "Escape" === e3.key ? c2() : "Enter" === e3.key && x2 && u2(x2);
      };
      return window.addEventListener("keydown", i2), () => window.removeEventListener("keydown", i2);
    }, [e2, j2, k2, c2, u2, x2]), x2) ? (0, i.jsxs)(eo.n, { isOpen: e2, onClose: c2, size: "full", children: [(0, i.jsx)(ed.f, { bg: "blackAlpha.900" }), (0, i.jsxs)(ec.f, { bg: "transparent", boxShadow: "none", m: 0, maxW: "100vw", maxH: "100vh", children: [(0, i.jsx)(el.f, { "aria-label": h.X._({ id: "fJGhA7" }), icon: (0, i.jsx)(f.f, { icon: B.gP, size: "lg" }), position: "absolute", top: 4, insetEnd: 4, zIndex: 10, variant: "ghost", color: "white", size: "lg", _hover: { bg: "whiteAlpha.200" }, onClick: c2 }), (0, i.jsxs)($.f, { direction: "column", h: "100vh", w: "100vw", children: [(0, i.jsxs)(t.f, { px: 8, pt: 6, pb: 2, children: [x2.variation && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(p.f, { color: "white", fontSize: "lg", fontWeight: "semibold", lineHeight: "short", children: x2.variation.title }), (0, i.jsx)(p.f, { color: "whiteAlpha.600", fontSize: "sm", children: x2.variation.description })] }), o2 && (0, i.jsx)(p.f, { color: "whiteAlpha.500", fontSize: "xs", mt: 1, children: o2 })] }), (0, i.jsxs)($.f, { flex: 1, w: "100%", alignItems: "center", justifyContent: "center", position: "relative", px: 16, children: [b2 > 0 && (0, i.jsx)(el.f, { "aria-label": h.X._({ id: "MHk-7g" }), icon: (0, i.jsx)(f.f, { icon: B.GZ, size: "lg" }), position: "absolute", insetStart: 4, variant: "ghost", color: "white", size: "lg", _hover: { bg: "whiteAlpha.200" }, onClick: j2 }), (0, i.jsx)(t.f, { maxH: "calc(100vh - 220px)", maxW: "calc(100vw - 160px)", children: (0, i.jsx)(l.f, { src: x2.url, alt: x2.variation?.title || h.X._({ id: "SVqTQQ" }), maxH: "calc(100vh - 220px)", maxW: "calc(100vw - 160px)", objectFit: "contain", borderRadius: "lg" }) }), b2 < m2.length - 1 && (0, i.jsx)(el.f, { "aria-label": h.X._({ id: "EatZYJ" }), icon: (0, i.jsx)(f.f, { icon: B.z1, size: "lg" }), position: "absolute", insetEnd: 4, variant: "ghost", color: "white", size: "lg", _hover: { bg: "whiteAlpha.200" }, onClick: k2 })] }), (0, i.jsxs)(t.f, { py: 4, w: "100%", position: "relative", children: [(0, i.jsx)(s.f, { spacing: 3, justifyContent: "center", overflowX: "auto", py: 2, px: 8, display: { base: "none", md: "flex" }, css: { "&::-webkit-scrollbar": { height: "6px" }, "&::-webkit-scrollbar-track": { background: "transparent" }, "&::-webkit-scrollbar-thumb": { background: "rgba(255,255,255,0.3)", borderRadius: "3px" } }, children: m2.map((e3) => {
      let a2 = e3.id + 1;
      return (0, i.jsx)(t.f, { flexShrink: 0, cursor: "pointer", onClick: () => d2(e3.id), borderRadius: "md", overflow: "hidden", borderWidth: "2px", borderColor: n2 === e3.id ? "white" : "transparent", opacity: n2 === e3.id ? 1 : 0.6, transition: "all 0.15s", _hover: { opacity: 1 }, children: (0, i.jsx)(l.f, { src: e3.url, alt: e3.variation?.title || h.X._({ id: "s97Qjc", values: { variationNumber: a2 } }), h: "80px", w: "auto", maxW: "120px", objectFit: "cover" }) }, e3.id);
    }) }), (0, i.jsx)(t.f, { position: { base: "static", md: "absolute" }, insetEnd: { md: 8 }, top: { md: 0 }, bottom: { md: 0 }, display: "flex", alignItems: "center", px: { base: 4, md: 0 }, children: (0, i.jsx)(a.f, { size: "lg", colorScheme: "blue", w: { base: "100%", md: "auto" }, rightIcon: (0, i.jsx)(f.f, { icon: B.t6 }), onClick: () => u2(x2), children: (0, i.jsx)(g.O, { id: "T61PPV" }) }) })] })] })] })] }) : null;
  }], 697686);
}, 816011, (e) => {
  "use strict";
  var i = e.i(408122), t = e.i(33237), a = e.i(156967), r = e.i(646726), n = e.i(791224), s = e.i(510505), l = e.i(866388), o = e.i(698776), c = e.i(681123), d = e.i(816468), p = e.i(893294), u = e.i(443233), m = e.i(213324), f = e.i(651064), g = e.i(854402), h = e.i(443457), y = e.i(234041), b = e.i(917168), x = e.i(52010), j = e.i(136813);
  let k = "https://static.gamma.app/images/imagine", v = [{ key: "infographic", label: () => i.X._({ id: "6Fr1Y7" }), description: () => i.X._({ id: "y2zv1S" }), prompt: "Infographic", sampleUrl: `${k}/types/infographic-b8bdb0f3.jpg` }, { key: "poster", label: () => i.X._({ id: "wyClRd" }), description: () => i.X._({ id: "YzJJrq" }), prompt: "Poster", sampleUrl: `${k}/types/poster-a915a032.jpg` }, { key: "team-structure", label: () => i.X._({ id: "MAeJ2B" }), description: () => i.X._({ id: "nxO6bq" }), prompt: "Team Structure", sampleUrl: `${k}/types/team-structure-0f72f24e.jpg` }, { key: "invite", label: () => i.X._({ id: "2VCdDg" }), description: () => i.X._({ id: "T_hko0" }), prompt: "Invite", sampleUrl: `${k}/types/invite-f6370aac.jpg` }, { key: "calendar-schedule", label: () => i.X._({ id: "UsKOe3" }), description: () => i.X._({ id: "wfQ97d" }), prompt: "Calendar & Schedule", sampleUrl: `${k}/types/calendar-schedule-b0d50748.jpg` }, { key: "diagram", label: () => i.X._({ id: "Mp9_6O" }), description: () => i.X._({ id: "rs7f4c" }), prompt: "Diagram", sampleUrl: `${k}/types/diagram-a08daac7.jpg` }, { key: "logo", label: () => i.X._({ id: "OQQ9-L" }), description: () => i.X._({ id: "MAiHhx" }), prompt: "Logo", sampleUrl: `${k}/types/logo-546c949d.jpg` }, { key: "social-media-post", label: () => i.X._({ id: "4hU24r" }), description: () => i.X._({ id: "LAAvLC" }), prompt: "Social Media Post", sampleUrl: `${k}/types/social-media-post-877d4bbf.jpg` }, { key: "something-else", label: () => i.X._({ id: "zJLMdW" }), description: () => i.X._({ id: "DO9O4V" }), prompt: "Something else", freeform: true, sampleUrl: `${k}/types/something-else-f8e5483d.jpg` }], _ = Object.fromEntries(v.map((e2) => [e2.key, e2])), w = { infographic: [{ key: "flywheel", label: () => i.X._({ id: "hwv4Z0" }), description: () => i.X._({ id: "_zlGyZ" }), prompt: "Flywheel", aspectRatio: "1:1", thumbnail: s.f.src }, { key: "pieChart", label: () => i.X._({ id: "Q7l0G3" }), description: () => i.X._({ id: "nP84xo" }), prompt: "Pie Chart", aspectRatio: "1:1", thumbnail: c.f.src }, { key: "pyramid", label: () => i.X._({ id: "Ap6Iex" }), description: () => i.X._({ id: "8OBQPi" }), prompt: "Pyramid", aspectRatio: "3:4", thumbnail: d.f.src }, { key: "road", label: () => i.X._({ id: "NVOlBF" }), description: () => i.X._({ id: "LyP8UP" }), prompt: "Road", aspectRatio: "3:4", thumbnail: u.f.src }, { key: "flow", label: () => i.X._({ id: "Yb1_X4" }), description: () => i.X._({ id: "SnXQv8" }), prompt: "Flow", aspectRatio: "16:9", thumbnail: n.f.src }, { key: "funnel", label: () => i.X._({ id: "i8JooS" }), description: () => i.X._({ id: "mIBQj1" }), prompt: "Funnel", aspectRatio: "3:4", thumbnail: l.f.src }, { key: "hub", label: () => i.X._({ id: "DYWjIj" }), description: () => i.X._({ id: "Btr_bA" }), prompt: "Hub and Spoke", aspectRatio: "1:1", thumbnail: o.f.src }, { key: "timeline", label: () => i.X._({ id: "7wt9ow" }), description: () => i.X._({ id: "IHyjKW" }), prompt: "Timeline", aspectRatio: "16:9", thumbnail: b.f.src }, { key: "collage", label: () => i.X._({ id: "Jz1DWj" }), description: () => i.X._({ id: "KG8pJ_" }), prompt: "Collage", aspectRatio: "1:1", thumbnail: a.f.src }, { key: "venn", label: () => i.X._({ id: "s2A0o7" }), description: () => i.X._({ id: "aroAQ3" }), prompt: "Venn Diagram", aspectRatio: "16:9", thumbnail: j.f.src }, { key: "tile", label: () => i.X._({ id: "ZQW09X" }), description: () => i.X._({ id: "yVvTAF" }), prompt: "Tile Grid", aspectRatio: "1:1", thumbnail: y.f.src }, { key: "tree", label: () => i.X._({ id: "bfc8wT" }), description: () => i.X._({ id: "ZuMjIC" }), prompt: "Tree Diagram", aspectRatio: "3:4", thumbnail: x.f.src }, { key: "split", label: () => i.X._({ id: "YcfwSX" }), description: () => i.X._({ id: "j4D9Ol" }), prompt: "Split Comparison", aspectRatio: "16:9", thumbnail: f.f.src }, { key: "staircase", label: () => i.X._({ id: "GouRhW" }), description: () => i.X._({ id: "ZPL4fD" }), prompt: "Staircase", aspectRatio: "16:9", thumbnail: g.f.src }, { key: "swot", label: () => i.X._({ id: "_qfPQK" }), description: () => i.X._({ id: "REvNxH" }), prompt: "Quadrant", aspectRatio: "1:1", thumbnail: p.f.src }, { key: "chevron", label: () => i.X._({ id: "6T9KRK" }), description: () => i.X._({ id: "iJj8kq" }), prompt: "Chevron", aspectRatio: "16:9", thumbnail: t.f.src }, { key: "segmented", label: () => i.X._({ id: "UIK7rt" }), description: () => i.X._({ id: "AzaWoN" }), prompt: "Segmented Bar", aspectRatio: "16:9", thumbnail: m.f.src }, { key: "swimlanes", label: () => i.X._({ id: "wEEFvl" }), description: () => i.X._({ id: "SNoSnX" }), prompt: "Swimlanes", aspectRatio: "16:9", thumbnail: h.f.src }, { key: "fishbone", label: () => i.X._({ id: "Oa0Xv2" }), description: () => i.X._({ id: "tqF_Sl" }), prompt: "Fishbone", aspectRatio: "16:9", thumbnail: r.f.src }], poster: [{ key: "hero-image-title", label: () => i.X._({ id: "jJhv-9" }), description: () => i.X._({ id: "tO8hvd" }), prompt: "Hero Image + Title", aspectRatio: "3:4", thumbnail: `${k}/layouts/poster-hero-image-title-fe9f7f81.jpg` }, { key: "typographic-poster", label: () => i.X._({ id: "UZB0EK" }), description: () => i.X._({ id: "3Zw1au" }), prompt: "Typographic Poster", aspectRatio: "3:4", thumbnail: `${k}/layouts/poster-typographic-poster-c8db5f7c.jpg` }, { key: "split-screen", label: () => i.X._({ id: "HNFni-" }), description: () => i.X._({ id: "v_LegR" }), prompt: "Split Screen", aspectRatio: "3:4", thumbnail: `${k}/layouts/poster-split-screen-aedf167f.jpg` }, { key: "centered-stack", label: () => i.X._({ id: "4o-LLv" }), description: () => i.X._({ id: "EYMSte" }), prompt: "Centered Stack", aspectRatio: "3:4", thumbnail: `${k}/layouts/poster-centered-stack-c406ed08.jpg` }, { key: "event-poster", label: () => i.X._({ id: "IpwpL2" }), description: () => i.X._({ id: "c0JrMg" }), prompt: "Event Poster", aspectRatio: "3:4", thumbnail: `${k}/layouts/poster-event-poster-b73fddb0.jpg` }, { key: "minimal-swiss", label: () => i.X._({ id: "rey0JY" }), description: () => i.X._({ id: "Y5uRh6" }), prompt: "Minimal / Swiss", aspectRatio: "3:4", thumbnail: `${k}/layouts/poster-minimal-swiss-6bbf4116.jpg` }], "team-structure": [{ key: "name-and-role", label: () => i.X._({ id: "imYSOM" }), description: () => i.X._({ id: "ILiaQF" }), prompt: "Name and Role", aspectRatio: "16:9", thumbnail: `${k}/layouts/team-structure-name-and-role-8968a5d9.jpg` }, { key: "name-role-and-icon", label: () => i.X._({ id: "q91RA-" }), description: () => i.X._({ id: "tMI766" }), prompt: "Name, Role, and Icon", aspectRatio: "16:9", thumbnail: `${k}/layouts/team-structure-name-role-and-icon-a29f4557.jpg` }, { key: "matrix", label: () => i.X._({ id: "Uc4x9g" }), description: () => i.X._({ id: "JNETeb" }), prompt: "Matrix", aspectRatio: "1:1", thumbnail: `${k}/layouts/team-structure-matrix-34417f2c.jpg` }, { key: "team-hierarchy", label: () => i.X._({ id: "tilD9W" }), description: () => i.X._({ id: "ZxxIuL" }), prompt: "Team Hierarchy", aspectRatio: "4:3", thumbnail: `${k}/layouts/team-structure-team-hierarchy-9651793f.jpg` }, { key: "creative-layout", label: () => i.X._({ id: "OJAzNm" }), description: () => i.X._({ id: "z0XpqX" }), prompt: "Creative Layout", aspectRatio: "1:1", thumbnail: `${k}/layouts/team-structure-creative-layout-ca2658cc.jpg` }], invite: [{ key: "elegant-formal", label: () => i.X._({ id: "dHqw4p" }), description: () => i.X._({ id: "687MDu" }), prompt: "Elegant Formal", aspectRatio: "3:4", thumbnail: `${k}/layouts/invite-elegant-formal-a9f82a55.jpg` }, { key: "modern-minimal", label: () => i.X._({ id: "pnjBT4" }), description: () => i.X._({ id: "4rR0X6" }), prompt: "Modern Minimal", aspectRatio: "1:1", thumbnail: `${k}/layouts/invite-modern-minimal-bff9bc6f.jpg` }, { key: "photo-background", label: () => i.X._({ id: "Rk8vxD" }), description: () => i.X._({ id: "wFe3Oe" }), prompt: "Photo Background", aspectRatio: "3:4", thumbnail: `${k}/layouts/invite-photo-background-367a4b8c.jpg` }, { key: "save-the-date", label: () => i.X._({ id: "SokLVG" }), description: () => i.X._({ id: "1bl9Yw" }), prompt: "Save the Date", aspectRatio: "1:1", thumbnail: `${k}/layouts/invite-save-the-date-c030885d.jpg` }, { key: "illustrated", label: () => i.X._({ id: "-I8H1M" }), description: () => i.X._({ id: "xSc3wF" }), prompt: "Illustrated", aspectRatio: "3:4", thumbnail: `${k}/layouts/invite-illustrated-80951bf4.jpg` }, { key: "digital-rsvp", label: () => i.X._({ id: "mBuVDy" }), description: () => i.X._({ id: "Yq52wc" }), prompt: "Digital RSVP", aspectRatio: "1:1", thumbnail: `${k}/layouts/invite-digital-rsvp-b33abcfd.jpg` }], "calendar-schedule": [{ key: "key-dates", label: () => i.X._({ id: "s-9DuB" }), description: () => i.X._({ id: "cIUKc4" }), prompt: "Key Dates", aspectRatio: "16:9", thumbnail: `${k}/layouts/calendar-schedule-key-dates-073cafc3.jpg` }, { key: "week", label: () => i.X._({ id: "GQ85Bk" }), description: () => i.X._({ id: "D6p6NA" }), prompt: "Week", aspectRatio: "16:9", thumbnail: `${k}/layouts/calendar-schedule-week-47192072.jpg` }, { key: "month", label: () => i.X._({ id: "FvKafg" }), description: () => i.X._({ id: "EEx8Pp" }), prompt: "Month", aspectRatio: "1:1", thumbnail: `${k}/layouts/calendar-schedule-month-ff9dc99d.jpg` }, { key: "quarter", label: () => i.X._({ id: "vi-E_O" }), description: () => i.X._({ id: "MQsuAw" }), prompt: "Quarter", aspectRatio: "16:9", thumbnail: `${k}/layouts/calendar-schedule-quarter-8630afcc.jpg` }, { key: "schedule", label: () => i.X._({ id: "fdZNvn" }), description: () => i.X._({ id: "X4KQ0T" }), prompt: "Schedule", aspectRatio: "3:4", thumbnail: `${k}/layouts/calendar-schedule-schedule-88e7f3d9.jpg` }, { key: "gantt-chart", label: () => i.X._({ id: "c2J1aY" }), description: () => i.X._({ id: "SXdp6O" }), prompt: "Gantt Chart", aspectRatio: "16:9", thumbnail: `${k}/layouts/calendar-schedule-gantt-chart-be2fc597.jpg` }], diagram: [{ key: "flowchart", label: () => i.X._({ id: "rb2_Sl" }), description: () => i.X._({ id: "VA-fIe" }), prompt: "Flowchart", aspectRatio: "4:3", thumbnail: `${k}/layouts/diagram-flowchart-93c4c5a2.jpg` }, { key: "decision-tree", label: () => i.X._({ id: "NfHWHf" }), description: () => i.X._({ id: "eAnm3i" }), prompt: "Decision Tree", aspectRatio: "3:4", thumbnail: `${k}/layouts/diagram-decision-tree-c812cca1.jpg` }, { key: "system-architecture", label: () => i.X._({ id: "Pyboz4" }), description: () => i.X._({ id: "6yAdqf" }), prompt: "System Architecture", aspectRatio: "16:9", thumbnail: `${k}/layouts/diagram-system-architecture-5e0eeb7f.jpg` }, { key: "mind-map", label: () => i.X._({ id: "hMYUbQ" }), description: () => i.X._({ id: "gzhD1B" }), prompt: "Mind Map", aspectRatio: "1:1", thumbnail: `${k}/layouts/diagram-mind-map-cb54766f.jpg` }, { key: "venn-diagram", label: () => i.X._({ id: "-ddXK3" }), description: () => i.X._({ id: "Rkwcq8" }), prompt: "Venn Diagram", aspectRatio: "1:1", thumbnail: `${k}/layouts/diagram-venn-diagram-f2a02924.jpg` }, { key: "cycle-loop", label: () => i.X._({ id: "co9yI1" }), description: () => i.X._({ id: "jGQ_xr" }), prompt: "Cycle / Loop", aspectRatio: "1:1", thumbnail: `${k}/layouts/diagram-cycle-loop-33c7c267.jpg` }], logo: [{ key: "wordmark-logotype", label: () => i.X._({ id: "Ut0sEQ" }), description: () => i.X._({ id: "osjkg1" }), prompt: "Wordmark / Logotype", aspectRatio: "4:3", thumbnail: `${k}/layouts/logo-wordmark-logotype-2d584f62.jpg` }, { key: "lettermark-monogram", label: () => i.X._({ id: "QkOBgw" }), description: () => i.X._({ id: "Vlmuvs" }), prompt: "Lettermark / Monogram", aspectRatio: "1:1", thumbnail: `${k}/layouts/logo-lettermark-monogram-abd31ee6.jpg` }, { key: "icon-symbol-only", label: () => i.X._({ id: "efSl9K" }), description: () => i.X._({ id: "LsvGvb" }), prompt: "Icon / Symbol-only", aspectRatio: "1:1", thumbnail: `${k}/layouts/logo-icon-symbol-only-8df8b2f4.jpg` }, { key: "combination-mark", label: () => i.X._({ id: "WaoTTi" }), description: () => i.X._({ id: "ZpHtw0" }), prompt: "Combination Mark", aspectRatio: "4:3", thumbnail: `${k}/layouts/logo-combination-mark-d24380e3.jpg` }, { key: "badge-seal-emblem", label: () => i.X._({ id: "LU3aDp" }), description: () => i.X._({ id: "q6W3ru" }), prompt: "Badge / Seal / Emblem", aspectRatio: "1:1", thumbnail: `${k}/layouts/logo-badge-seal-emblem-c2a51379.jpg` }, { key: "abstract-mark", label: () => i.X._({ id: "Lx3VDN" }), description: () => i.X._({ id: "laPeYV" }), prompt: "Abstract Mark", aspectRatio: "1:1", thumbnail: `${k}/layouts/logo-abstract-mark-e1816d23.jpg` }], "social-media-post": [{ key: "instagram-square", label: () => i.X._({ id: "-Op6P4" }), description: () => i.X._({ id: "QGE_1k" }), prompt: "Instagram Square", aspectRatio: "1:1", thumbnail: `${k}/layouts/social-media-post-instagram-square-0aeb8048.jpg` }, { key: "instagram-portrait", label: () => i.X._({ id: "xWn8OO" }), description: () => i.X._({ id: "zryiIm" }), prompt: "Instagram Portrait", aspectRatio: "4:5", thumbnail: `${k}/layouts/social-media-post-instagram-portrait-f35e99cb.jpg` }, { key: "instagram-story", label: () => i.X._({ id: "qwJ76n" }), description: () => i.X._({ id: "LgfHcu" }), prompt: "Instagram Story", aspectRatio: "9:16", thumbnail: `${k}/layouts/social-media-post-instagram-story-1416dd23.jpg` }, { key: "twitter-x-post", label: () => i.X._({ id: "DtrmKR" }), description: () => i.X._({ id: "LXkikg" }), prompt: "Twitter / X Post", aspectRatio: "16:9", thumbnail: `${k}/layouts/social-media-post-twitter-x-post-08f9bcd7.jpg` }, { key: "linkedin-post", label: () => i.X._({ id: "ERk_yB" }), description: () => i.X._({ id: "EtInvc" }), prompt: "LinkedIn Post", aspectRatio: "16:9", thumbnail: `${k}/layouts/social-media-post-linkedin-post-1a6586ba.jpg` }, { key: "pinterest-pin", label: () => i.X._({ id: "Wu26Xs" }), description: () => i.X._({ id: "x7t3-F" }), prompt: "Pinterest Pin", aspectRatio: "3:4", thumbnail: `${k}/layouts/social-media-post-pinterest-pin-9f51ef5f.jpg` }], "something-else": [] };
  e.s(["Q", 0, v, "b", 0, _, "s", 0, w, "c", 0, function(e2) {
    let i2 = _[e2];
    return i2 || console.error(`[Design] Design type "${e2}" is not configured`), i2 ?? null;
  }, "a", 0, function(e2, i2) {
    let t2 = w[e2];
    if (!t2) return console.error(`[Design] Design type "${e2}" has no layouts configured`), null;
    let a2 = t2.find((e3) => e3.key === i2);
    return a2 || console.error(`[Design] Layout "${i2}" is not configured for design type "${e2}"`), a2 ?? null;
  }]);
}, 270857, (e) => {
  "use strict";
  e.s(["f", () => p]);
  var i = e.i(620020), t = e.i(408122), a = e.i(203828), r = e.i(191788);
  e.i(185340);
  var n = e.i(727961), s = e.i(166270), l = e.i(281155), o = e.i(304059), c = e.i(882726);
  e.i(615835);
  var d = e.i(195305);
  let p = ({ entryPoint: e2 }) => {
    let p2 = (0, a.useRouter)(), u = (0, i.f)(), [m, { loading: f }] = (0, n.NP)();
    return { createBlankDesign: (0, r.useCallback)(async ({ fromParam: i2, sessionId: a2 } = {}) => {
      let r2 = (0, d.x)();
      if (!r2) return;
      (0, c.H)({ sessionId: a2 ?? "", workspaceId: r2, wizardVersion: s.T, entryPoint: e2 });
      let n2 = (0, l.H)();
      try {
        await m({ variables: { input: { id: n2, workspaceId: r2, generatorSettings: o.f.generatorSettings, imagesData: [], chatData: { messagesVersion: "v1", messages: [] } } } });
      } catch {
        u({ title: t.X._({ id: "SReLJy" }), status: "error", duration: 4e3, isClosable: true });
        return;
      }
      let f2 = i2 ? `/design/${n2}?from=${i2}` : `/design/${n2}`;
      p2.push(f2);
    }, [e2, p2, m, u]), isCreating: f };
  };
}, 685313, (e) => {
  "use strict";
  var i = e.i(98926), t = e.i(408122), a = e.i(191788), r = e.i(324886), n = e.i(853081), s = e.i(974994), l = e.i(689130), o = e.i(956349), c = e.i(986456), d = e.i(816011), p = e.i(399298), u = e.i(937696), m = e.i(514945), f = e.i(729865), g = e.i(828044), h = e.i(418755);
  function y(e2, i2, t2) {
    let a2 = i2?.id ?? "";
    return `${e2}\0${a2}\0${t2}`;
  }
  async function b(e2) {
    try {
      let i2 = (await (0, n.Y)({ promptKey: "DesignVariations", variables: { type: e2.type, layout: e2.layout, prompt: e2.prompt, steeringDirection: e2.steeringDirection, referenceImageUrls: e2.referenceImageUrls, count: e2.count, language: e2.language, imageStyleKey: e2.imageStyleKey, imageStyleDescription: e2.imageStyleDescription, localDate: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) }, workspaceId: e2.workspaceId, opts: { traceparent: e2.traceparent } })).match(/\{[\s\S]*\}/);
      if (i2) {
        let e3 = JSON.parse(i2[0]);
        return { variations: e3.variations || [], suggestions: e3.suggestions || [] };
      }
      return { variations: [], suggestions: [] };
    } catch (e3) {
      return console.error("[Design] Failed to get variations:", e3), { variations: [], suggestions: [] };
    }
  }
  e.s(["f", 0, function({ workspaceId: e2, sessionId: x, selectedType: j, selectedLayoutKey: k, selectedTheme: v, selectedIllustrationStyle: _, selectedStyleKey: w, prompt: S, count: X = 3, styleReferenceImages: I, aspectRatio: C, qualityTier: R }) {
    let T = C ?? "1:1", D = (0, i.f)(), A = (0, h.g)(m.I), z = (0, l.B)(A).englishName, E = "infographic" === j, L = E || !w ? void 0 : w, W = E && _ ? (0, f.r)(_) : void 0, $ = !!j && d.b[j]?.freeform, [O, M] = (0, a.useState)(false), [P, U] = (0, a.useState)(false), [N, F] = (0, a.useState)([]), [K, V] = (0, a.useState)([]), [G, B] = (0, a.useState)(null), [H, q] = (0, a.useState)(null), Q = (0, a.useRef)(0), Y = (0, a.useRef)(null), J = (0, r.f)("design-generation"), Z = (0, r.f)("design-generation-more"), ee = (0, a.useMemo)(() => v?.id, [v]), ei = (0, a.useCallback)(() => {
      F([]), V([]), B(null), q(null), Q.current = 0, Y.current = null;
    }, []), et = (0, a.useCallback)(async (i2, a2, r2, n2, l2, d2, u2, m2) => {
      if (!e2) return void F((e3) => e3.map((e4) => e4.id === i2 ? { ...e4, loading: false, error: t.X._({ id: "rPAZRd" }) } : e4));
      try {
        let t2, f2;
        if (m2 && _ && k) {
          let { data: i3 } = await D.mutate({ mutation: g.f, variables: { input: { workspaceId: e2, prompt: a2, styleReferenceKey: _, layout: k, themeId: l2, aspectRatio: (0, c.U)(r2), model: (0, p.A)(R ?? p.z).infographicDefaultModelId, count: 1, interactionId: J.current.id, language: z, designSessionId: x } }, context: { ...(0, s._)(), ...d2 ? { headers: { "aijsx-traceparent": d2 } } : void 0 } }), n3 = i3?.generateInfographic || [];
          if (0 === n3.length) throw Error("No images generated");
          t2 = n3[0].attrs?.src, f2 = n3[0].id;
        } else {
          let i3 = await (0, o.s)({ workspaceId: e2, sessionId: x, prompt: a2, aspectRatio: r2, styleReferenceImages: n2, themeId: l2, qualityTier: R, traceparent: d2, interactionId: u2, styleReferenceKey: w ?? void 0 });
          t2 = i3.imageUrl, f2 = i3.savedMediaId;
        }
        F((e3) => e3.map((e4) => e4.id === i2 ? { ...e4, url: t2, savedMediaId: f2, loading: false } : e4));
      } catch (e3) {
        throw F((t2) => t2.map((t3) => t3.id === i2 ? { ...t3, loading: false, error: (0, o.u)(e3) } : t3)), e3;
      }
    }, [e2, x, _, w, k, D, J, R, z]), ea = (0, a.useCallback)(async (i2, t2) => {
      let a2, r2 = t2?.type ?? j, s2 = t2?.layoutKey ?? k, l2 = "infographic" === r2, o2 = !!r2 && d.b[r2]?.freeform;
      if (!r2 || !s2 && !o2 || !S.trim() || !e2) return;
      let p2 = (0, d.c)(r2);
      if (!p2) return;
      let m2 = null;
      if (!p2.freeform && (!s2 || !(m2 = (0, d.a)(r2, s2)))) return;
      M(true), Y.current = y(S, v, T), i2 && B(i2);
      let f2 = S.trim(), g2 = (0, n.Y)({ promptKey: "DetermineDesignSessionTitle", variables: { prompt: f2, designType: r2, layout: m2 ? m2.prompt : "freeform", language: z }, workspaceId: e2 }).catch(() => null);
      J.current.start({ input: { prompt: f2, type: r2, layout: s2 ?? "freeform", themeId: v?.id ?? null, qualityTier: R, numImages: X, hasStyleReference: !L && !l2 && !!I?.length }, sessionId: x, workspaceId: e2 });
      let h2 = [];
      try {
        let t3 = (a2 = await J.current.trace("ai.design.fetchVariations", { attributes: { operationType: "generate", type: r2, layout: s2, count: X } }, async (t4) => await b({ type: p2.prompt, layout: m2 ? m2.prompt : "freeform", prompt: f2, steeringDirection: i2, referenceImageUrls: !l2 && !L && I?.length ? I : void 0, count: X, workspaceId: e2, traceparent: t4.traceparent, language: z, imageStyleKey: L, imageStyleDescription: W }))).variations.length > 0 ? a2.variations : c._.slice(0, X).map((e3) => ({ ...e3, title: e3.title(), description: e3.description() }));
        V(a2.suggestions);
        let n2 = t3.map((e3) => ({ variation: e3, fullPrompt: (0, u.f)(r2, p2, m2, f2, z, e3.promptAddition) })), o3 = Q.current;
        Q.current += t3.length;
        let d2 = J.current.id;
        F((e3) => [...e3, ...n2.map(({ variation: e4, fullPrompt: i3 }, t4) => ({ id: o3 + t4, url: null, loading: true, variation: e4, aspectRatio: T, fullPrompt: i3, interactionId: d2 }))]), h2 = await J.current.trace("ai.design.generateImages", { attributes: { operationType: "generate", numImages: t3.length, aspectRatio: T } }, async (e3) => (await Promise.allSettled(n2.map(({ fullPrompt: i3 }, t4) => et(o3 + t4, i3, T, L || l2 ? void 0 : I, ee, e3.traceparent, J.current.id, l2)))).map((e4) => ({ success: "fulfilled" === e4.status, error: "rejected" === e4.status ? String(e4.reason) : void 0 })));
        let y2 = await g2;
        if (y2) {
          let e3 = y2.trim();
          e3 && q(e3);
        }
        let x2 = h2.filter((e3) => e3.success).length, j2 = h2.filter((e3) => !e3.success).length;
        return J.current.complete({ finishReason: "stop", result: { numVariations: a2.variations.length, numImagesGenerated: x2, numImagesFailed: j2, suggestions: a2.suggestions } }), { successCount: x2, failCount: j2 };
      } catch (e3) {
        console.error("[Design] Generation failed:", e3), J.current.error(e3 instanceof Error ? e3 : Error(String(e3)));
        return;
      } finally {
        M(false);
      }
    }, [j, k, v, S, e2, T, J, R, X, I, x, et, ee, z, L, W]), er = (0, a.useCallback)(async () => {
      if (!j || !k && !$ || !e2) return;
      U(true), Y.current = y(S, v, T);
      let i2 = S.trim(), t2 = (0, d.c)(j);
      if (!t2) return;
      let a2 = null;
      if (t2.freeform || k && (a2 = (0, d.a)(j, k))) {
        Z.current.start({ input: { prompt: i2, type: j, layout: k ?? "freeform", themeId: v?.id ?? null, qualityTier: R, numImages: X, hasStyleReference: !L && !E && !!I?.length }, sessionId: x, workspaceId: e2 });
        try {
          let r2 = await Z.current.trace("ai.design.fetchVariations", { attributes: { operationType: "generate", type: j, layout: k, count: X } }, async (r3) => await b({ type: t2.prompt, layout: a2 ? a2.prompt : "freeform", prompt: i2, steeringDirection: G || void 0, referenceImageUrls: !E && !L && I?.length ? I : void 0, count: X, workspaceId: e2, traceparent: r3.traceparent, language: z, imageStyleKey: L, imageStyleDescription: W }));
          if (0 === r2.variations.length) {
            Z.current.complete({ finishReason: "stop", result: { numVariations: 0, numImagesGenerated: 0, numImagesFailed: 0 } }), U(false);
            return;
          }
          let n2 = r2.variations.map((e3) => ({ variation: e3, fullPrompt: (0, u.f)(j, t2, a2, i2, z, e3.promptAddition) })), s2 = Q.current;
          Q.current += r2.variations.length;
          let l2 = Z.current.id;
          F((e3) => [...e3, ...n2.map(({ variation: e4, fullPrompt: i3 }, t3) => ({ id: s2 + t3, url: null, loading: true, variation: e4, aspectRatio: T, fullPrompt: i3, interactionId: l2 }))]);
          let o2 = await Z.current.trace("ai.design.generateImages", { attributes: { operationType: "generate", numImages: r2.variations.length, aspectRatio: T } }, async (e3) => (await Promise.allSettled(n2.map(({ fullPrompt: i3 }, t3) => et(s2 + t3, i3, T, L || E ? void 0 : I, ee, e3.traceparent, Z.current.id, E)))).map((e4) => ({ success: "fulfilled" === e4.status, error: "rejected" === e4.status ? String(e4.reason) : void 0 }))), c2 = o2.filter((e3) => e3.success).length, d2 = o2.filter((e3) => !e3.success).length;
          Z.current.complete({ finishReason: "stop", result: { numVariations: r2.variations.length, numImagesGenerated: c2, numImagesFailed: d2 } });
        } catch (e3) {
          console.error("[Design] Generate more failed:", e3), Z.current.error(e3 instanceof Error ? e3 : Error(String(e3)));
        } finally {
          U(false);
        }
      }
    }, [j, k, E, $, v, S, X, T, I, ee, e2, x, G, et, Z, R, z, L, W]), en = N.length > 0 && !O && Y.current === y(S, v, T);
    return { isGenerating: O, isLoadingMore: P, generatedImages: N, generatedTitle: H, suggestions: K, currentSteering: G, canGenerateMore: en, handleGenerate: ea, handleGenerateMore: er, clearGenerated: ei };
  }]);
}, 281155, (e) => {
  "use strict";
  var i = e.i(745725), t = e.i(470627), a = e.i(850385), r = e.i(816011);
  e.s(["I", 0, function(e2, t2) {
    return e2.filter((e3) => e3.url && !e3.loading && !e3.error).map((e3) => {
      let n = (0, i.t)(), s = (0, i.t)(), l = { id: s, imageUrl: e3.url, status: "done", createdAt: Date.now(), parentVersionId: null, savedMediaId: e3.savedMediaId, rating: null, interactionId: e3.interactionId ?? null, imageMeta: { ...(0, a.L)(t2.aspectRatio), mimeType: null, transparency: false }, operationParams: { type: "generate", prompt: t2.prompt.trim(), aspectRatio: t2.aspectRatio, designType: t2.designType, layoutType: t2.layoutType, themeId: t2.themeId, referenceImageUrls: !t2.imageStyleKey && "infographic" !== t2.designType && t2.styleReferenceImages.length > 0 ? t2.styleReferenceImages : null, qualityTier: t2.qualityTier ?? void 0, imageStyleKey: "infographic" === t2.designType ? null : t2.imageStyleKey, illustrationStyle: "infographic" === t2.designType ? t2.illustrationStyle : null } };
      return { id: n, label: e3.variation?.title || `${r.b[t2.designType].label()} ${e3.id + 1}`, versions: [l], currentVersionId: s, baseVersionId: s, isStarred: e3.id === t2.starredImageId };
    });
  }, "H", 0, () => (0, t.f)()]);
}, 937696, (e) => {
  "use strict";
  e.s(["f", 0, function(e2, i, t, a, r, n) {
    let s = [];
    "something-else" !== e2 && s.push(`${i.prompt} design`), t && s.push(`a ${t.prompt} layout`), s.push(`Topic: ${a}`);
    let l = s.join(", "), o = [];
    return o.push(l), o.push(`Use ${r} for all visible text, labels, and cultural references`), o.push("Generate the actual design content only. No UI chrome, no device frames, no browser windows, no app mockups, no presentation software. No checkered transparency backgrounds or design tool artifacts. Always use a solid or natural background. Just the raw design asset itself, ready to use"), n && o.push(n), o.join(". ");
  }]);
}]);
