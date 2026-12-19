;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "54df9d84-fa5a-4b71-80cc-fca2032d0700");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 854187, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(524473), r = e.i(358280), n = e.i(191788), s = e.i(834472), a = e.i(96889), o = e.i(722401), l = e.i(166179), c = e.i(618867), d = e.i(136458), m = e.i(325059), u = e.i(418755), f = e.i(256266), x = e.i(10289), h = e.i(233385), g = e.i(428683), p = e.i(970346), j = e.i(116734), b = e.i(575084), w = e.i(37425), y = e.i(236850), k = e.i(529511);
  e.i(734710);
  var C = e.i(78387), O = e.i(468738), S = e.i(497331), v = e.i(676828), T = e.i(918228), A = e.i(892194), P = e.i(341093);
  let G = () => {
    let e3 = (0, A.W)("gray.700", "gray.200"), t2 = (0, A.W)("blackAlpha.700", "whiteAlpha.700");
    return (0, i.jsx)(T.f, { alignContent: "center", my: P.s, w: "100%", children: (0, i.jsxs)(T.f, { spacing: { base: 2, md: 4 }, w: "100%", children: [(0, i.jsx)(v.f, { textAlign: "center", color: e3, fontWeight: "600", w: "100%", size: { base: "xl", md: "2xl" }, children: (0, i.jsx)(r.O, { id: "ziAjHi" }) }), (0, i.jsx)(v.f, { size: { base: "sm", md: "md" }, textAlign: "center", fontWeight: "500", color: t2, children: (0, i.jsx)(r.O, { id: "yMWCRe" }) })] }) });
  }, _ = ({ stepInfo: e3 }) => {
    let t2 = (0, O.T)(), s2 = (0, n.useCallback)(() => {
      t2?.track(C.o.AI_DOC_CREATION_OUTLINE_APPROVED, { device: (0, f.R)() });
    }, [t2]), a2 = "outline" == e3.current && null != e3.goToThemePicker ? e3.goToThemePicker : null, o2 = a2 ? (0, i.jsx)(w.f, { onClick: () => {
      a2(), s2();
    }, arrowIcon: b.t6 }) : (0, i.jsx)(y.f, { onClick: s2, children: (0, i.jsx)(r.O, { id: "ziAjHi" }) });
    return (0, i.jsx)(S.C, { children: (0, i.jsx)(k.f, { cta: o2 }) });
  }, E = (0, n.memo)(({ children: e3, stepInfo: t2 }) => {
    let r2 = (0, u.g)(c.P), n2 = r2 ? "existing" : "new";
    return (0, i.jsxs)(g.f, { children: [(0, i.jsx)(p.f, { in: "new" === n2, children: (0, i.jsx)(G, {}) }), (0, i.jsx)(j.f, { maxW: "3xl", width: "100%", pb: { base: "120px", md: "180px" }, children: e3 }), r2 && t2.showFooter && (0, i.jsx)(_, { stepInfo: t2 })] });
  });
  E.displayName = "CreateGenerateStepWrapper";
  var I = e.i(203828), z = e.i(205602), W = e.i(166270), R = e.i(277404);
  e.i(144786);
  var F = e.i(849187), N = e.i(654656), M = e.i(507718), D = e.i(969641), H = e.i(349904), V = e.i(402818), B = e.i(887527), X = e.i(406112), U = e.i(541075), $ = e.i(73951), K = e.i(107948), L = e.i(103104), Q = e.i(297391), Y = e.i(957631);
  e.i(615835);
  var q = e.i(25747), J = e.i(467168), Z = e.i(544290);
  let ee = (0, n.memo)(() => {
    let e3 = (0, u.g)(c.P), s2 = (0, u.g)(c.J), { goToScreen: o2, themeSelectionMode: l2 } = (0, a.w)(), { user: d2 } = (0, q.G)(), { isLoadingThemes: m2 } = (0, Y.f)(), f2 = d2?.settings?.needsEditorOnboarding, x2 = (0, A.W)("gray.700", "gray.300"), h2 = (0, A.W)("white", "elevation.2"), p2 = (0, A.W)("gray.200", "gray.700"), j2 = (0, n.useCallback)(async () => {
      o2("promptEditor", { generateId: e3, ref: "createWithAI" });
    }, [e3, o2]);
    return (0, i.jsxs)(T.f, { w: "100%", position: "relative", minH: { base: void 0, md: "430px" }, transitionProperty: "height", transitionDuration: "normal", children: [(0, i.jsx)(v.f, { size: "sm", fontWeight: "regular", color: x2, mt: P.u, children: (0, i.jsx)(r.O, { id: "AOXtOA", values: { GAMMA_ARTIFACT_PROPER_NOUN: L.rS } }) }), (0, i.jsx)(T.f, { border: "none", bg: h2, borderRadius: "md", boxShadow: "sm", display: "flex", flexDirection: "column", children: (0, i.jsxs)(T.f, { spacing: 4, p: { base: 3, md: P.w }, children: [(0, i.jsx)(v.f, { size: "sm", children: (0, i.jsxs)(T.f, { direction: "row", align: "center", spacing: 2, children: [(0, i.jsx)(g.f, { color: "blue.600", children: (0, i.jsx)(U.f, { icon: t.nD }) }), (0, i.jsx)(r.O, { id: "OuNFIM" })] }) }), (0, i.jsx)(Z.f, { labelText: "slide" === s2 ? (0, i.jsx)(r.O, { id: "cTrQuu" }) : (0, i.jsx)(r.O, { id: "GUMbUH" }) }), (0, i.jsx)(V.f, { color: p2, my: { base: 2, md: P.F } }), (0, i.jsx)(v.f, { size: "sm", children: (0, i.jsxs)(T.f, { direction: "row", align: "center", spacing: 2, children: [(0, i.jsx)(g.f, { color: "blue.600", children: (0, i.jsx)(U.f, { icon: t.t$ }) }), (0, i.jsx)(r.O, { id: "1dt6zm" })] }) }), !m2 && e3 && (0, i.jsx)(K.V, { imageArtStyleColumns: { base: 3, md: 7 }, themePreviewHeightEm: 8, showThemePicker: "condensed" === l2, context: Q.Z.GENERATOR })] }) }), e3 && !f2 && (0, i.jsx)(H.V, { children: (0, i.jsx)(D.f, { mt: 2, size: "sm", colorScheme: "gray", variant: "link", onClick: j2, rightIcon: (0, i.jsx)(U.f, { icon: b.Vo }), children: (0, i.jsx)(r.O, { id: "02C6JB" }) }) })] });
  });
  ee.displayName = "SimpleAIGeneratorSettings", (0, n.memo)(() => {
    let { isOpen: e3, onOpen: n2, onClose: s2 } = (0, X.f)(), [a2, o2] = (0, h.M)(), l2 = (0, A.W)("gray.600", "gray.400");
    return (0, i.jsxs)(g.f, { px: P.w, pt: P.w, children: [(0, i.jsxs)(T.f, { spacing: 4, children: [(0, i.jsxs)(T.f, { direction: "row", justify: "space-between", children: [(0, i.jsxs)(T.f, { direction: "column", children: [(0, i.jsx)(v.f, { size: "sm", children: (0, i.jsx)(r.O, { id: "fJ3EbT" }) }), (0, i.jsx)(B.f, { fontSize: "sm", color: l2, children: (0, f.r)() ? (0, i.jsx)(r.O, { id: "8mliCv" }) : (0, i.jsx)(r.O, { id: "kuPFtR" }) })] }), !(0, f.r)() && (0, i.jsx)(D.f, { size: "sm", variant: "ghost", leftIcon: (0, i.jsx)(U.f, { icon: t.Js }), colorScheme: "gray", fontWeight: "regular", display: { base: "none", md: "flex" }, onClick: n2, children: (0, i.jsx)(r.O, { id: "4m3nxQ" }) })] }), (0, i.jsx)(J.f, { themeId: a2 || "", setThemeId: o2 })] }), e3 && (0, i.jsx)($.ThemePickerModal, { themeId: a2 || "", setThemeId: o2, isOpen: e3, onClose: s2, images: [] })] });
  }).displayName = "SimpleThemePicker";
  let ei = () => {
    let e3 = (0, F.S)("generateOutlinePrompt"), [i2] = (0, h.i)("cardContentType");
    return "image" === i2 ? "GenerateOutlineStudio" : e3;
  }, et = (0, n.memo)(() => {
    let e3 = (0, u.g)(c.P), t2 = ei(), n2 = (0, A.W)("gray.700", "gray.300");
    return (0, i.jsx)(g.f, { w: "100%", children: (0, i.jsx)(p.f, { in: "existing" == (e3 ? "existing" : "new"), children: (0, i.jsxs)(N.f, { w: "100%", spacing: 4, children: [(0, i.jsxs)(T.f, { w: "100%", position: "relative", spacing: 2, children: [(0, i.jsx)(v.f, { size: "sm", fontWeight: "regular", color: n2, children: (0, i.jsx)(r.O, { id: "dD7NPy" }) }), (0, i.jsx)(M.f, { containerProps: { minH: { base: "30vh", lg: "30vh" }, w: "100%", fontSize: "GenerateOutlineSimple" !== t2 ? "12px" : "16px" }, showContentTip: false })] }), (0, i.jsx)(ee, {})] }) }) });
  });
  et.displayName = "OutlineEditor";
  var er = e.i(335799), en = e.i(613616), es = e.i(996651), ea = e.i(843946), eo = e.i(555145), el = e.i(344233), ec = e.i(965837), ed = e.i(81167), em = e.i(641099), eu = e.i(96095), ef = e.i(169802), ex = e.i(7820), eh = e.i(641295), eg = e.i(620020), ep = e.i(85583);
  e.i(828525);
  var ej = e.i(896620), eb = e.i(408122), ew = e.i(910656), ey = e.i(789830), ek = e.i(334784), eC = e.i(802312);
  e.i(185340);
  var eO = e.i(976154), eS = e.i(727961), ev = e.i(195305), eT = e.i(650914), eA = e.i(51355), eP = e.i(536429), eG = e.i(844290), e_ = e.i(324886), eE = e.i(853081), eI = e.i(929508), ez = e.i(689130), eW = e.i(65594), eR = e.i(275316), eF = e.i(607663), eN = e.i(514945), eM = e.i(180939), eD = e.i(484772), eH = e.i(979928), eV = e.i(576897), eB = e.i(836864), eX = e.i(287239), eU = e.i(782457), e$ = e.i(493855), eK = e.i(551369), eL = e.i(499240);
  let eQ = (e3) => e3.trim().split("\n").filter((e5) => "" !== e5.trim()).map((e5) => e5.replace(/^- /, "")).join("\n\n---\n\n"), eY = (e3) => {
    let i2 = (0, eG.t)(e3, true).replace(/^---\s+\d+\s?$/gm, "---\n\n").replace(/\[\d+\]/g, "").trim() || "";
    return i2.startsWith("---") && (i2 = i2.substring(3).trim()), i2;
  }, eq = ({ isGraphicsMode: e3 = false, setIsGraphicsMode: s2 }) => {
    let m2, w2 = (0, e_.f)("generate-outline"), y2 = (0, eg.f)(), { user: k2, isUserLoading: O2 } = (0, q.G)(), { hasInitialized: S2 } = (0, eR.Y)(), G2 = (0, u.t)(), _2 = (0, u.Q)(), E2 = (0, A.W)("gray.700", "gray.300"), I2 = (0, A.W)("white", "elevation.2"), W2 = (0, A.W)("gray.50", "elevation.3"), R2 = (0, A.W)("blackAlpha.400", "whiteAlpha.400"), M2 = (0, A.W)("gray.600", "gray.400"), { onDocGenerationLoaded: H2, webpageOnly: X2 } = (0, a.w)(), $2 = (() => {
      let [e10] = (0, eS.Y1)(), i2 = (0, x.f)();
      return (0, n.useCallback)(async ({ prompt: t2, format: r2, locale: n2, editorMode: s3, searchRequested: a2, docSettings: o2, styleTemplate: l2, generationType: c2 = eO.ee.Generate }) => {
        let d2 = { ...(0, eC.d)(), numCards: i2, ...(0, eC.m)(r2) }, m3 = o2?.cardContentType === "image" ? (0, eC.G)() : {}, u2 = await e10({ variables: { input: { workspaceId: (0, ev.x)(), generationType: c2, input: { format: r2, prompt: t2, settings: { ...d2, ...m3, ...o2, locale: n2, editorMode: s3, searchRequested: a2, styleTemplate: l2 } } } } });
        return u2.data?.createDocGeneration;
      }, [e10, i2]);
    })(), { guessSettings: K2 } = (0, eA.B)({ ref: "createGenerate" }), [L2, Q2] = (0, n.useState)(false), Y2 = (0, u.g)(c.P), J2 = Y2 ? "existing" : "new", { maxCards: ee2, maxCardsForMaxPlan: et2 } = (0, l.v)({ generator: "legacyGenerators" }), eu2 = ee2 < et2, ef2 = (0, u.g)(eN.l), [eD2, eq2] = (0, h.$)(), e02 = (0, n.useRef)(eD2), e12 = (0, n.useRef)(null), e22 = (0, n.useCallback)((e10) => {
      eq2(e10), e12.current?.setContent(e10);
    }, [eq2]), [e42, e82] = (0, h.i)("locale"), [, e32] = (0, d.z)(), e6 = (0, n.useCallback)((e10) => {
      e82(e10), e32(e10);
    }, [e82, e32]), e5 = Math.min((0, u.g)(c.i), ee2), e7 = (0, u.g)(c.a), e9 = (0, F.S)("aiSearchMode"), ie = (0, F.S)("aiStudioMode"), ii = (0, eM.m)(ek.j), [it, ir] = (0, h.i)("searchRequested"), is = (0, ez.B)(e42), ia = (0, h.p)(), { getEditorInstance: io } = (0, o.l)(), { format: il, styleTemplate: ic, setStyleTemplate: id } = (0, h.J)(), im = (0, u.g)(c.K), [iu] = (0, h.i)("cardContentType"), ix = (0, eV.X)().prompt, ih = eD2 && eD2.length > 500, ig = ic && eH.$[ic], ip = (0, eh.f)({ base: 4, md: 6, default: 4 }) || 6, ij = ei(), ib = "GenerateOutlineSimple" !== ij ? eY : eQ, { generate: iw } = (0, eE.C)(ij, { onStart() {
      G2((0, c.C)(true)), ia("", false, "start");
    }, onContent(e10) {
      ia(ib(e10), false, "end");
    }, onComplete(e10) {
      let i2 = ib(e10);
      ia(i2, true), setTimeout(() => {
        let e11 = io();
        e11 && !e11.isDestroyed && e11.commands.focus("start");
      }), G2((0, c.C)(false)), w2.current.complete({ result: { content: e10, numBullets: (0, eG.H)(i2) } });
    } }), iy = (0, n.useCallback)(({ interactionId: e10, docGenerationIdToTrack: i2, model: t2 }) => {
      (0, eI.Z)(C.o.AI_DOC_CREATION_OUTLINE_GENERATED, { generatorVersion: eT.C.Gen2, numBullets: e5, format: il, styleTemplate: ic, language: is.englishName || "English", model: t2, docGenerationId: i2, promptKey: ij, interactionId: e10 });
    }, [e5, il, ic, is.englishName, ij]), ik = (0, n.useCallback)(async (e10) => {
      let t2 = (0, ev.x)();
      if (t2) try {
        let { search: i2, searchProvider: r2 } = (0, eP.f)(eO.ee.Generate, it), n2 = "GenerateOutlineSearch" === ij ? eR.h.get("generateOutlineSearchModel") : ij.startsWith("GenerateOutlineStory") ? eR.h.get("generateOutlineStoryModel") : eR.h.get("generateOutlineModel");
        eR.h.hasInitialized || (0, eW.Q)(Error("Feature flag provider not yet initialized"), { customErrorType: "makeGenerateOutlineCall" });
        let s3 = w2.current.id;
        "" === eD2 && ep.f.logger.error("Generate outline called with empty prompt", { ERROR_TYPE: "ai.error.outline.emptyPrompt", userId: (0, ev.i)()?.id, interactionId: s3, workspaceId: (0, ev.x)() });
        let a2 = _2.getState(), o2 = (0, c.z)("textAmount")(a2), { promise: l2 } = iw({ variables: { topic: eD2, numBullets: e5, search: i2, searchProvider: r2, format: il, language: is.englishName || "English", model: n2, textAmount: o2 }, workspaceId: t2, interactionId: s3, traceparent: w2.current.traceparent });
        iy({ interactionId: s3, docGenerationIdToTrack: e10, model: n2 }), await l2;
      } catch (e11) {
        console.error(`[PromptAndOutlineSettings] error generating outline: ${e11.message}`), y2({ status: "error", title: (0, i.jsx)(r.O, { id: "RVmL-P" }), description: (0, i.jsx)(r.O, { id: "fuwKpE" }), duration: 5e3, isClosable: true, position: "top" });
      } finally {
        G2((0, c.C)(false));
      }
    }, [iw, eD2, e5, it, il, is.englishName, iy, y2, G2, w2, ij, _2]), iC = (0, n.useCallback)(async (e10) => {
      try {
        let i2 = _2.getState(), t2 = (0, c.z)("textAmount")(i2), r2 = (0, c.z)("cardContentType")(i2), n2 = (0, c.z)("themeId")(i2), s3 = { ...ig && ig.docSettings(), textAmount: t2 || ("social" === il ? "md" : eR.h.get("generatorDefaultTextAmount")), cardContentType: r2, themeId: n2 }, a2 = await $2({ prompt: eD2, format: il, locale: e42, editorMode: "structured", searchRequested: it, styleTemplate: ic, docSettings: s3, generationType: e10 });
        if (!a2) throw Error("doc generation failed to create");
        return a2;
      } catch (e11) {
        return console.error(`[PromptAndOutlineSettings]: Error in createOutlineGeneration: ${e11.message}`), y2({ title: (0, i.jsx)(r.O, { id: "SlfejT" }), description: (0, i.jsx)(r.O, { id: "c6YG3V" }), status: "error", duration: 5e3, isClosable: true }), null;
      }
    }, [$2, eD2, il, e42, it, ic, ig, y2, _2]), iO = (0, n.useCallback)(async () => {
      try {
        let e10 = _2.getState(), i2 = (0, c.z)("cardContentType")(e10), t2 = (0, c.z)("themeId")(e10);
        await K2(eO.ee.PasteText, { format: il, content: eD2, settings: { locale: e42, textMode: "generate", editorMode: "freeform", styleTemplate: ic, searchRequested: it, cardContentType: i2, themeId: t2, ...ig && ig.docSettings() } });
      } catch (e10) {
        console.error(`[PromptAndOutlineSettings]: Error in createPasteGeneration: ${e10.message}`), (0, eW.Q)(e10, { customErrorType: "createPasteGeneration" }), y2({ title: (0, i.jsx)(r.O, { id: "SlfejT" }), description: (0, i.jsx)(r.O, { id: "c6YG3V" }), status: "error", duration: 5e3, isClosable: true });
      }
    }, [K2, eD2, il, e42, it, ic, ig, y2, _2]), iS = (0, n.useCallback)(async () => {
      e7 || (w2.current.start({ input: { content: eD2, numBullets: e5, isRegenerate: true } }), ik(Y2), Q2(false));
    }, [e7, w2, eD2, e5, ik, Y2]), iv = (0, n.useCallback)(async () => {
      if (!e7) {
        if (ih) await iO();
        else {
          let e10 = await iC(im);
          e10 && (w2.current.start({ input: { content: eD2, numBullets: e5, isRegenerate: false } }), G2((0, c.d)(e10)), H2?.(e10.id), ik(e10.id));
        }
        Q2(false);
      }
    }, [e7, ih, iO, iC, w2, eD2, e5, G2, H2, ik, im]), iT = (0, eF.f)(() => (0, ey.f)(k2?.jobFunction)), iA = (0, n.useCallback)((e10, i2) => "Enter" === i2.key ? (i2.preventDefault(), i2.shiftKey) ? (e10.pasteText("\n"), true) : !!e7 || 0 === eD2.trim().length || (Y2 ? iS() : iv(), Q2(false), io()?.commands.blur(), true) : "Escape" === i2.key && !!L2 && (Q2(false), io()?.commands.blur(), true), [L2, e7, eD2, Y2, io, iS, iv]), iP = (0, n.useCallback)(() => {
      i_((0, ew.default)(iT[(0, eL.w)(il)]));
    }, [iT, il]), [iG, i_] = (0, n.useState)([]);
    return (0, n.useEffect)(() => {
      0 === iG.length && ef2 && S2 && !O2 && requestAnimationFrame(() => {
        i_((0, ew.default)((0, ey.f)(k2?.jobFunction || "other")[(0, eL.w)(il)]));
      });
    }, [iP, iG.length, il, ef2, S2, k2?.jobFunction, O2]), (0, i.jsxs)(g.f, { w: "100%", mt: { base: "2", md: "4" }, children: [false === X2 && (0, i.jsx)(p.f, { in: "new" === J2, children: (0, i.jsx)(j.f, { px: 0, children: (0, i.jsx)(z.D, { hideCheckbox: true, showGraphicsFormat: !!s2, isGraphicsSelected: e3, onSelectGraphicsFormat: s2, onSetFormat: (e10) => {
      iT[e10] && i_((0, ew.default)(iT[e10]));
    } }) }) }), (0, i.jsx)(T.f, { spacing: { base: 2, md: 4 }, w: "100%", children: (0, i.jsxs)(g.f, { w: "100%", children: [(0, i.jsxs)(T.f, { direction: { base: "column", sm: "row" }, alignItems: { base: "flex-start", sm: "center" }, mb: "2", my: P.c, children: ["existing" === J2 && (0, i.jsx)(v.f, { size: "sm", fontWeight: "regular", color: E2, textAlign: "start", children: (0, i.jsx)(r.O, { id: "W9uQXX" }) }), (0, i.jsx)(N.f, { children: (0, i.jsxs)(eo.f, { maxW: "100%", overflowX: "hidden", flexWrap: "wrap", columnGap: 2, rowGap: 2, children: [eu2 ? (0, i.jsx)(e$.B, { hint: (() => {
      switch (il) {
        case "webpage":
        case "document":
          return eb.X._({ id: "4zFjjH" });
        default:
          return eb.X._({ id: "lbEyhN" });
      }
    })(), cardCount: e5, maxCards: ee2, onChange: (e10) => {
      G2((0, c.q)(Number(e10)));
    } }) : (0, i.jsx)(e$.Q, { onIncrement: () => {
      e5 !== ee2 && G2((0, c._)());
    }, onDecrement: () => {
      G2((0, c.S)());
    }, maxCards: ee2, cardCount: e5, size: "sm" }), ie && !(0, f.r)() && eU.m.includes(il) && (0, i.jsx)(eU.h, { canUseStudioMode: ii }), ic && !(0, f.r)() && (0, i.jsx)(eK.f, { docFormatType: il, onSelectStyleTemplate: id, selectedStyleTemplate: ic }), (0, i.jsx)(d.V, { locale: is, setLocale: e6, buttonProps: { variant: "plain", size: "sm", textAlign: "left" } }), "optional" === e9 && (0, i.jsx)(ej.f, { label: (0, i.jsx)(r.O, { id: "AaVsFU" }), placement: "top", children: (0, i.jsxs)(es.K, { as: en.f, gap: 2, alignItems: "center", children: [(0, i.jsx)(ex.f, { size: "sm", isChecked: it, onChange: (e10) => ir(e10.target.checked) }), (0, i.jsx)(ea.f, { m: 0, cursor: "pointer", whiteSpace: "nowrap", children: (0, i.jsx)(r.O, { id: "A1taO8" }) })] }) })] }) })] }), (0, i.jsxs)(ec.H, { mb: { base: 3, md: "5" }, bg: I2, boxShadow: (m2 = `var(--chakra-shadows-${eD2 || "existing" === J2 ? "sm" : "lg"})`, L2 ? `${m2}, 0px 0px 0px 1px var(--chakra-colors-blue-500)` : m2), borderRadius: "md", display: "flex", alignItems: "end", gap: "0", children: [(0, i.jsx)(eB.f, { ref: e12, containerProps: { border: "none", fontSize: { base: "md", md: "lg" }, fontWeight: "500", overflowY: "auto", maxH: "2xl" }, editorPadding: { base: 2.5, md: 5 }, placeholder: !e7 && eZ(), content: eD2, autofocus: !!ix && "end", onUpdate: ({ editor: e10 }) => {
      eq2((0, eX.V)(e10.state.doc, "freeform"));
    }, onFocus: () => {
      e02.current = eD2, Q2(true);
    }, onBlur: () => {
      Q2(false);
    }, handleKeyDown: iA, hideSectionBreaks: false }), "existing" === J2 && !L2 && (0, i.jsx)(ed.i, { h: "100%", border: "none", bg: "none", p: { base: 2, md: 3 }, children: (0, i.jsx)(ej.f, { label: (0, i.jsx)(r.O, { id: "2b2I_9" }), placement: "top", children: (0, i.jsx)(el.f, { variant: "ghost", bg: W2, "aria-label": "Regenerate outline", isLoading: e7, icon: (0, i.jsx)(U.f, { fixedWidth: true, icon: b.tR }), onClick: iS, size: { base: "xs", md: "md" }, paddingStart: { base: 0, md: 0 }, paddingEnd: { base: 0, md: 0 } }) }) })] }), (0, i.jsx)(p.f, { in: !e7 && "existing" === J2 && L2, children: (0, i.jsx)(T.f, { onFocusCapture: () => {
      Q2(true);
    }, children: (0, i.jsxs)(er.f, { mx: "auto", size: { base: "sm", md: "md" }, mb: "4", children: [(0, i.jsx)(D.f, { variant: "plain", onClick: () => {
      Q2(false), e22(e02.current);
    }, children: (0, i.jsx)(r.O, { id: "dEgA5A" }) }), (0, i.jsx)(ej.f, { label: (0, i.jsx)(r.O, { id: "8inS__" }), placement: "top", children: ih ? (0, i.jsx)(D.f, { isDisabled: !eD2 || e7, onClick: iv, variant: "solid", leftIcon: (0, i.jsx)(U.f, { icon: b.XZ }), children: "Edit Prompt" }) : (0, i.jsx)(D.f, { variant: "solid", onClick: iS, children: (0, i.jsx)(r.O, { id: "4tE6l-" }) }) })] }) }) }), "image" === iu && "existing" !== J2 && (0, i.jsx)(g.f, { my: { base: 2, md: 4 }, mb: 12, children: (0, i.jsx)(Z.f, {}) }), (0, i.jsx)(p.f, { in: !!("new" === J2 && eD2), children: (0, i.jsx)(en.f, { w: "100%", justifyContent: "center", children: (0, i.jsx)(D.f, { isDisabled: !eD2 || e7, size: "lg", minW: { base: "100%", md: "16em" }, onClick: iv, variant: "solid", leftIcon: (0, i.jsx)(U.f, { icon: b.XZ }), children: ih ? (0, i.jsx)(r.O, { id: "uNZ3tY" }) : (0, i.jsx)(r.O, { id: "4tE6l-" }) }) }) })] }) }), (0, i.jsx)(p.f, { in: "new" === J2 && !eD2, children: (0, i.jsxs)(T.f, { width: "100%", spacing: 4, children: [(0, i.jsxs)(eo.f, { w: "100%", spacing: "3", alignItems: "center", h: "10", children: [(0, i.jsx)(V.f, { borderColor: R2 }), (0, i.jsx)(B.f, { flexShrink: "0", color: M2, children: (0, i.jsx)(r.O, { id: "hhefsV" }) }), (0, i.jsx)(V.f, { borderColor: R2 })] }), (0, i.jsx)(em.f, { columns: { base: 1, md: 3 }, spacing: { base: 2, md: 3 }, children: iG.length ? iG.slice(0, ip).map((e10, t2) => (0, i.jsx)(eJ, { examplePrompt: e10, setPrompt: e22 }, t2)) : Array.from({ length: ip }).map((e10, t2) => (0, i.jsx)(eJ, { isSkeleton: true, examplePrompt: iT[(0, eL.w)(il)][0], setPrompt: e22 }, t2)) }), (0, i.jsx)(en.f, { justify: "center", w: "100%", children: (0, i.jsx)(D.f, { variant: "plain", size: { base: "sm", md: "md" }, leftIcon: (0, i.jsx)(U.f, { icon: t.tK }), onClick: iP, children: (0, i.jsx)(r.O, { id: "gH5Gbn" }) }) })] }) })] });
  }, eJ = ({ setPrompt: e3, examplePrompt: r2, isSkeleton: s2 }) => {
    let a2 = (0, n.useCallback)(() => {
      s2 || ((0, eD.l)({ route: eD.i.Generate, generatorVersion: eT.C.Gen2 }), e3(r2?.prompt));
    }, [r2?.prompt, e3, s2]), o2 = (0, A.W)("gray.700", "gray.300"), l2 = (0, A.W)("blackAlpha.400", "whiteAlpha.400");
    return (0, i.jsx)(T.f, { as: D.f, direction: "row", alignItems: "flex-start", whiteSpace: "normal", textAlign: "start", display: "inline-flex", boxShadow: "sm", variant: "unstyled", h: "auto", p: 3, spacing: 3, bg: "whiteAlpha.700", border: "2px solid", borderColor: "transparent", borderRadius: "md", cursor: "pointer", _hover: { borderColor: "blue.600" }, onClick: a2, role: "group", minH: { base: "20", md: "24" }, children: s2 ? (0, i.jsxs)(eo.f, { w: "100%", align: "top", children: [(0, i.jsx)(eu.f, { boxSize: "4" }), (0, i.jsx)(ef.f, { noOfLines: 3, spacing: "2", skeletonHeight: "2", w: "100%" })] }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(B.f, { color: "blue.900", _groupHover: { color: "blue.950" }, children: (0, i.jsx)(U.f, { icon: r2.icon, fixedWidth: true }) }), (0, i.jsx)(B.f, { title: r2.prompt, fontSize: "sm", color: o2, fontWeight: "medium", flex: "1", children: r2.prompt }), (0, i.jsx)(B.f, { fontSize: "sm", color: l2, _groupHover: { color: "blue.950" }, children: (0, i.jsx)(U.f, { icon: t.$E, fixedWidth: true }) })] }) });
  }, eZ = () => eb.X._({ id: "BiLwIi" });
  function e0() {
    let [e3, t2] = (0, n.useState)(false), r2 = (0, u.t)(), s2 = (0, u.g)(c.P), { webpageOnly: o2, isInModal: l2 } = (0, a.w)(), d2 = (0, I.useRouter)(), m2 = (0, n.useRef)(false), f2 = (0, F.S)("designAnything");
    return ((0, n.useEffect)(() => {
      !d2.isReady || m2.current || (m2.current = true, f2 && "graphics" === d2.query.format && (t2(true), d2.replace("/create/generate", void 0, { shallow: true })));
    }, [d2.isReady, d2.query.format, d2, f2]), (0, n.useEffect)(() => {
      r2((0, R.Y)());
    }, []), e3) ? (0, i.jsxs)(g.f, { w: "100%", mt: { base: "2", md: "4" }, children: [false === o2 && (0, i.jsx)(p.f, { in: "new" == (s2 ? "existing" : "new"), children: (0, i.jsx)(j.f, { px: 0, children: (0, i.jsx)(z.D, { hideCheckbox: true, showGraphicsFormat: true, isGraphicsSelected: e3, onSelectGraphicsFormat: t2 }) }) }), (0, i.jsx)(W.C, { entryPoint: "generate" })] }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(eq, { isGraphicsMode: e3, setIsGraphicsMode: f2 && !l2 ? t2 : void 0 }), (0, i.jsx)(et, {})] });
  }
  var e1 = e.i(421143), e2 = e.i(987111);
  let e4 = ({ stepInfo: e3 }) => {
    let t2 = "outline" === e3.current ? (0, i.jsx)(e0, {}) : (0, i.jsx)(e1.f, {});
    return (0, i.jsx)(E, { stepInfo: e3, children: t2 });
  }, e8 = (0, n.memo)(({ autosetLocale: e3 }) => {
    let g2, [p2, j2] = (0, n.useState)("outline"), { goToScreen: b2, themeSelectionMode: w2, isInModal: y2 } = (0, a.w)(), k2 = (0, m.i)() ? t.t6 : t.eI, C2 = (0, u.g)(c.P), O2 = (0, u.g)(c.a), S2 = (0, u.g)(c.L), v2 = C2 ? "existing" : "new", T2 = (0, n.useRef)(v2), A2 = (0, u.t)(), P2 = (0, u.Q)(), [G2] = (0, d.z)(), [_2, E2] = (0, h.i)("locale"), I2 = (0, x.f)(), { maxCards: z2 } = (0, l.v)({ generator: "legacyGenerators" }), W2 = (0, n.useCallback)(() => {
      j2("theme");
    }, [j2]);
    (0, n.useEffect)(() => {
      e3 && E2(G2.key);
    }, [A2, E2, P2]), (0, n.useEffect)(() => {
      "new" === v2 && A2((0, c.q)(Math.min(I2, z2)));
    }, [A2, I2, z2, v2]), (0, n.useEffect)(() => () => {
      A2((0, c.X)());
    }, []);
    let R2 = (0, n.useCallback)(() => {
      if (!y2 || !O2 && !S2) if ("outline" === p2) {
        let e5 = "existing" === T2.current;
        "new" === v2 || y2 && e5 ? b2("createWithAI") : (A2((0, c.f)()), b2("createGenerate"));
      } else j2("outline");
    }, [y2, O2, S2, p2, v2, b2, A2]);
    g2 = "outline" === p2 ? "fullPage" === w2 ? { current: "outline", goToThemePicker: W2, showFooter: true } : { current: "outline", showFooter: true, goToThemePicker: null } : { current: "theme", showFooter: !(0, f.r)() };
    let F2 = "new" === v2 || "theme" === p2 ? void 0 : (0, i.jsx)(r.O, { id: "ziAjHi" }), N2 = (0, n.useMemo)(() => {
      let e5, t2, n2, s2 = {};
      return ("outline" === p2 || "theme" === p2) && (e5 = R2, t2 = k2, n2 = (0, i.jsx)(r.O, { id: "iH8pgl" })), "theme" === p2 && (s2 = { position: "absolute" }), { onClick: e5, isBackButtonLoading: y2 && (O2 || S2), styleProps: s2, navIconOverride: t2, navLabelOverride: n2 };
    }, [p2, y2, O2, S2, R2, k2]);
    return (0, n.useEffect)(() => {
      window.scrollTo(0, 0);
    }, [p2]), (0, i.jsx)(o.Q, { children: (0, i.jsxs)(s.y, { children: [(0, i.jsx)(e2.f, { ...N2, pageTitle: F2 }), (0, i.jsx)(e4, { stepInfo: g2 })] }) });
  });
  e8.displayName = "CreateGeneratePage", e.s(["f", 0, e8], 854187);
}, 789830, (e) => {
  "use strict";
  var i = e.i(515420), t = e.i(716990), r = e.i(40677), n = e.i(714888), s = e.i(155684), a = e.i(90855), o = e.i(123740), l = e.i(648066), c = e.i(820508), d = e.i(748697), m = e.i(132478), u = e.i(763169), f = e.i(468164), x = e.i(361982), h = e.i(633780), g = e.i(341944), p = e.i(73623), j = e.i(269989), b = e.i(25212), w = e.i(110022), y = e.i(588322);
  e.s(["f", 0, (e2) => ({ deck: e2 ? (({ jobFunction: e3, artifact: k }) => {
    let C = [];
    switch (e3) {
      case "education":
      case "education_student_primary":
      case "education_student_secondary":
        C = (0, h.f)()[k]();
        break;
      case "education_teacher_primary":
      case "education_teacher_secondary":
        C = (0, x.f)()[k]();
        break;
      case "education_student_university":
        C = (0, y.f)()[k]();
        break;
      case "education_teacher_university":
        C = (0, w.f)()[k]();
        break;
      case "education_administrator_university":
      case "education_administrator_primary":
      case "education_administrator_secondary":
      case "education_administrator_other":
        C = (0, a.f)()[k]();
        break;
      case "consulting":
        C = (0, i.f)()[k]();
        break;
      case "creator":
        C = (0, t.f)()[k]();
        break;
      case "customer_service":
        C = (0, r.f)()[k]();
        break;
      case "data":
        C = (0, n.f)()[k]();
        break;
      case "design":
        C = (0, s.f)()[k]();
        break;
      case "engineering":
        C = (0, o.f)()[k]();
        break;
      case "finance":
        C = (0, l.f)()[k]();
        break;
      case "human_resources":
        C = (0, c.f)()[k]();
        break;
      case "leadership":
        C = (0, d.f)()[k]();
        break;
      case "legal":
        C = (0, m.f)()[k]();
        break;
      case "marketing":
        C = (0, u.f)()[k]();
        break;
      case "operations":
        C = (0, f.f)()[k]();
        break;
      case "product":
        C = (0, g.f)()[k]();
        break;
      case "recruiting":
        C = (0, j.f)()[k]();
        break;
      case "sales":
        C = (0, b.f)()[k]();
        break;
      default:
        return (0, p.f)()[k]();
    }
    return [...C, ...(0, p.f)()[k]()];
  })({ jobFunction: e2, artifact: "deck" }) : (0, p.f)().deck(), document: (0, p.f)().document(), webpage: (0, p.f)().webpage(), social: (0, p.f)().social() })]);
}]);
