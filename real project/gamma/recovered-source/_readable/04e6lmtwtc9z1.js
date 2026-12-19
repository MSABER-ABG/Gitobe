;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "ad75144d-18e3-2d21-9de9-acdfba252819");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 816791, 123728, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(969641), i = e.i(202375), n = e.i(524473), a = e.i(541075), s = e.i(191788), l = e.i(834472), o = e.i(96889), d = e.i(1989), c = e.i(418755), p = e.i(359227);
  e.i(841711);
  var u = e.i(64730), m = e.i(583170), f = e.i(620020), x = e.i(408122), g = e.i(844290), h = e.i(324886), j = e.i(853081), b = e.i(687321), y = e.i(643940);
  e.i(185340);
  var w = e.i(727961), v = e.i(360137);
  e.i(144786);
  var S = e.i(275316), k = e.i(195305), I = e.i(398285), C = e.i(89626), O = e.i(974994), P = e.i(167062);
  class E extends P.J {
    constructor() {
      super({ transform: async (e2, t2) => {
        if ("pptx-parsed" === e2.event) try {
          let r2 = JSON.parse(e2.data);
          t2.enqueue({ id: e2.id, event: e2.event, thumbnails: r2.thumbnails, slidesUrl: r2.slidesUrl });
        } catch (r2) {
          t2.error(`Error parsing pptx-parsed data: ${e2.data}`);
          return;
        }
        if ("slide-error" === e2.event) try {
          let r2 = JSON.parse(e2.data);
          t2.enqueue({ id: e2.id, event: e2.event, slide: { index: r2.slideIndex, error: r2.error } });
        } catch (r2) {
          t2.error(`Error parsing slide-html data: ${e2.data}`);
          return;
        }
        if ("slide-generated-html" === e2.event) try {
          let r2 = JSON.parse(e2.data);
          t2.enqueue({ id: e2.id, event: e2.event, slide: { index: r2.slideIndex, html: r2.html } });
        } catch (r2) {
          t2.error(`Error parsing slide-html data: ${e2.data}`);
          return;
        }
        "cancel" === e2.event && t2.enqueue({ ...e2, event: "cancel", data: "" });
      } });
    }
  }
  var T = e.i(896768), N = e.i(555145), G = e.i(654656), U = e.i(613616), R = e.i(864860), F = e.i(918228), W = e.i(887527), B = e.i(575084);
  e.i(828525);
  var z = e.i(896620), H = e.i(358280), X = e.i(149994), A = e.i(491462), D = e.i(182535), M = e.i(203828), L = e.i(976154), _ = e.i(662072), Q = e.i(979928);
  e.i(624994);
  var $ = e.i(655650), K = e.i(25747);
  let V = (0, s.memo)(() => {
    let { status: e2, totalSlides: i2 } = (0, c.g)(T.S), n2 = Math.min(i2, I.w), l2 = (0, c.g)(T.g), { generate: o2, isGenerating: d2 } = (() => {
      let [e3] = (0, w.Li)(), t2 = (0, c.Q)(), { push: r2 } = (0, M.useRouter)(), { user: i3 } = (0, K.G)(), [n3, a2] = (0, s.useState)(false);
      return { generate: (0, s.useCallback)(async () => {
        let n4 = (0, T.y)(t2.getState()) || _.O, s2 = (0, T.K)(t2.getState()), l3 = (0, T.b)(t2.getState()), o3 = (0, T.n)(t2.getState());
        if (!o3) throw Error("No docGenerateInputId");
        let d3 = i3?.id, c2 = (0, k.x)();
        if (!d3 || !c2) throw Error("No user or workspaceId");
        a2(true);
        let p3 = Q.$.deck_traditional.docSettings(), u2 = (0, D.createDocWithCards)({ settings: { ...p3 }, generateInfo: { interactionId: s2 }, format: "deck" }, l3);
        await e3({ variables: { docGenerateInputId: o3, options: { themeId: n4, source: L.Wg.ImportPptx, content: u2, schemaVersion: $.f } } }).then((e4) => {
          let t3 = e4.data?.generateDocFromImport?.id;
          if (!t3) throw Error("Unable to create doc");
          return t3;
        }).then((e4) => {
          r2(`/docs/${e4}?source=${I.K}`);
        }).catch(() => {
          throw a2(false), Error("Unable to create doc");
        });
      }, [e3, r2, t2, i3?.id]), isGenerating: n3 };
    })(), p2 = "importing" !== e2 && !l2;
    return (0, t.jsx)(A.f, { children: (0, t.jsx)(F.f, { children: (0, t.jsxs)(F.f, { w: "100%", direction: { base: "column-reverse", md: "row" }, spacing: { base: 2, md: 4 }, alignItems: { base: "center", md: "flex-end" }, children: [(0, t.jsx)(R.f, {}), (0, t.jsxs)(F.f, { w: "2xl", maxW: "100%", overflow: "hidden", children: [(0, t.jsx)(X.l, { maxSlides: I.w, numSlides: n2 }), (0, t.jsxs)(N.f, { spacing: { base: 2, md: 3 }, opacity: p2 ? 1 : 0.75, pointerEvents: p2 ? "inherit" : "none", cursor: p2 ? "default" : "not-allowed", children: [(0, t.jsx)(q, { totalSlides: n2 }), (0, t.jsx)(U.f, { flex: "1", alignItems: "stretch", flexDirection: "column", children: (0, t.jsx)(r.f, { variant: "solid", w: "100%", rightIcon: (0, t.jsx)(a.f, { icon: B.t6 }), onClick: o2, isLoading: "importing" === e2 || d2, size: { base: "md", lg: "lg" }, children: (0, t.jsx)(H.O, { id: "xGVfLh" }) }) })] })] }), (0, t.jsx)(U.f, { flex: "1", display: { base: "none", md: "flex" } })] }) }) });
  }), q = (0, s.memo)(({ totalSlides: e2 }) => (0, t.jsx)(z.f, { label: (0, t.jsx)(H.O, { id: "0LMygx" }), placement: "top", children: (0, t.jsx)(F.f, { spacing: { base: 0.5, sm: 2 }, flex: "1", justifyContent: "center", alignItems: "center", direction: { base: "column-reverse", sm: "row" }, children: (0, t.jsx)(W.f, { cursor: "help", fontSize: "lg", fontWeight: "600", textDecoration: void 0, color: void 0, css: { textWrap: "nowrap" }, textAlign: "center", children: (0, t.jsx)(H.O, { id: "c3hBcV", values: { totalSlides: e2 } }) }) }) }));
  q.displayName = "SlideCount", V.displayName = "ImportPptFooter";
  var J = e.i(428683), Y = e.i(402818), Z = e.i(818315), ee = e.i(96095), et = e.i(963912), er = e.i(641295), ei = e.i(809298), en = e.i(849187), ea = e.i(274560), es = e.i(688798);
  let el = (0, e.i(926660).f)(2);
  var eo = e.i(514483), ed = e.i(335799), ec = e.i(344233), ep = e.i(892194), eu = e.i(186003), em = e.i(929508);
  let ef = (0, s.memo)(({ slide: e2 }) => {
    let i2 = (0, c.t)(), { useOriginalImage: l2, rating: o2, thumbnail: d2, cardContent: p2, aiHtml: u2, parsedHtml: m2, error: f2 } = e2, h2 = (0, c.g)(T.K), b2 = (0, c.g)(T.T), w2 = (0, c.g)(T.w), v2 = "done" === e2.status, { regenerateSlide: I2, isRegenerating: C2 } = (({ slidesUrl: e3, slide: t2 }) => {
      let [r2, i3] = (0, s.useState)(false), n2 = (0, c.t)(), { index: a2 } = t2, { generate: l3 } = (0, j.C)("RegenerateImportSlide", { timeout: 6e4 }), o3;
      return { regenerateSlide: (0, s.useCallback)(async () => {
        if (!e3) return;
        i3(true);
        let t3 = (0, k.x)();
        n2((0, T.u)({ index: a2, status: "generating" }));
        let { bigModel: r3, fastModel: s2, reasoningEffort: d3 } = S.h.get("importPptModels");
        try {
          let { promise: i4 } = l3({ variables: { slideIndex: a2, slidesUrl: e3, bigModel: r3, fastModel: s2, strategy: "enhance", imageProvider: o3, reasoningEffort: d3 }, workspaceId: t3 }), c2 = await i4, p3 = (0, g.t)(c2);
          p3.trim() || n2((0, T.G)({ index: a2, error: "No content found in slide-generated-html" }));
          let u3 = (0, y.w)(p3);
          n2((0, T.u)({ status: "done", index: a2, cardContent: u3, cardContentTime: performance.now() }));
        } catch (e4) {
          console.error("[useGeneratePptSlides] error", e4), n2((0, T.G)({ index: a2, error: e4 instanceof Error ? e4.message : "Error regenerating slide" }));
        } finally {
          i3(false);
        }
      }, [n2, l3, o3, a2, e3]), isRegenerating: r2 };
    })({ slidesUrl: w2, slide: e2 }), O2 = (0, s.useCallback)((t2) => {
      i2((0, T.u)({ index: e2.index, rating: t2 })), (0, em.K)({ rating: t2, interactionId: h2, slideIndex: e2.index, thumbnailUrl: d2?.url, htmlUrl: b2, parsedHtml: m2, aiHtml: u2, cardContent: p2 });
    }, [u2, p2, i2, b2, h2, m2, e2.index, d2?.url]), P2 = (0, s.useCallback)((t2, r2, i3) => {
      (0, em.r)({ feedback: r2, tags: i3, rating: t2, interactionId: h2, slideIndex: e2.index, thumbnailUrl: d2?.url, htmlUrl: b2, parsedHtml: m2, aiHtml: u2, cardContent: p2 });
    }, [u2, p2, b2, h2, m2, e2.index, d2?.url]), E2 = (0, s.useCallback)(() => {
      i2((0, T.u)({ index: e2.index, deleted: true }));
    }, [i2, e2.index]), { color: G2, bg: R2 } = (0, ea.s)(), F2 = (0, ea.C)(), W2 = (0, ep.W)("trueblue.500", "trueblue.100"), X2 = (0, ep.W)("trueblue.50", "gray.600"), A2 = (0, s.useCallback)((t2) => {
      i2((0, T.u)({ index: e2.index, useOriginalImage: t2 }));
    }, [i2, e2.index]);
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(N.f, { contentEditable: false, userSelect: "none", align: "center", position: "absolute", left: "50%", top: 4, transform: "translateX(-50%)", marginLeft: -3, pointerEvents: "auto", spacing: 2, zIndex: 2, transitionProperty: "common", transitionDuration: "normal", children: [(0, t.jsx)(z.f, { label: (0, t.jsx)(H.O, { id: "KDw4GX" }), placement: "top", children: (0, t.jsx)(ec.f, { ...F2, icon: (0, t.jsx)(a.f, { icon: n.Bp }), onClick: I2, isLoading: C2, "aria-label": x.X._({ id: "KDw4GX" }) }) }), (0, t.jsxs)(ed.f, { spacing: 0, p: 0, isAttached: true, children: [(0, t.jsx)(r.f, { ...F2, color: l2 ? W2 : G2, bg: l2 ? X2 : R2, variant: l2 ? "plainSelected" : "plain", onClick: () => A2(true), position: "relative", left: 0, children: (0, t.jsx)(H.O, { id: "8HI10O" }) }), p2 && (0, t.jsx)(r.f, { ...F2, color: l2 ? G2 : W2, bg: l2 ? R2 : X2, variant: l2 ? "plain" : "plainSelected", onClick: () => A2(false), position: "relative", left: "-1px", children: (0, t.jsx)(H.O, { id: "HvDfH_" }) })] }), f2 && (0, t.jsx)(z.f, { label: f2, placement: "top", children: (0, t.jsx)(U.f, { ...F2, "aria-label": x.X._({ id: "feaH40" }), justifyContent: "center", alignItems: "center", children: (0, t.jsx)(a.f, { icon: B.yQ }) }) }), v2 && (0, t.jsx)(eu.K, { rating: o2, setRating: O2, RatingButtons: eu.F, feedbackTags: ex, trackFeedback: P2 })] }), (0, t.jsx)(N.f, { contentEditable: false, userSelect: "none", align: "center", position: "absolute", right: "0", top: 4, transform: "translateX(-50%)", pointerEvents: "auto", spacing: 2, zIndex: 2, transitionProperty: "common", transitionDuration: "normal", children: (0, t.jsx)(z.f, { label: (0, t.jsx)(H.O, { id: "3HHT-U" }), placement: "top", children: (0, t.jsx)(ec.f, { ...F2, onClick: E2, icon: (0, t.jsx)(a.f, { icon: n.LT }), "aria-label": x.X._({ id: "3HHT-U" }) }) }) })] });
  });
  ef.displayName = "SlideActions";
  let ex = [{ key: "wrong-layout", label: (0, t.jsx)(H.O, { id: "cFBWg-" }) }, { key: "colors-fonts", label: (0, t.jsx)(H.O, { id: "nTZNkL" }) }, { key: "missing-images", label: (0, t.jsx)(H.O, { id: "CLDdsj" }) }, { key: "missing-text", label: (0, t.jsx)(H.O, { id: "n4zPFX" }) }, { key: "made-up-content", label: (0, t.jsx)(H.O, { id: "04mUQ2" }) }, { key: "too-similar", label: (0, t.jsx)(H.O, { id: "R5upbf" }) }, { key: "other", label: (0, t.jsx)(H.O, { id: "_IX_7x" }) }];
  var eg = e.i(473226), eh = e.i(550927);
  let ej = { "[data-thumbnail-hidden]": { display: "none !important" }, "*": { transition: "none !important", vectorEffect: "none" }, ".doc-content-wrapper": { pb: "0 !important", minH: "auto !important" }, "[data-doc-background-element], [data-doc-background-element-present-mode]": { display: "none !important" }, ".card2-background": { mt: 0 } }, eb = (0, s.memo)(({ cardContent: e2, theme: r2 }) => {
    let i2 = (0, D.createDocWithCards)({ settings: Q.$.deck_traditional.docSettings() }, e2 ? [e2] : []), n2 = (0, eg.default)(700 / 1150, 2);
    return (0, t.jsx)(U.f, { sx: ej, justifyContent: "center", p: 0, w: "700px", css: { "--editor-width": "700px", "--editor-font-size": `${n2}rem`, ".card-wrapper": { padding: "0 !important" } }, alignItems: "top", minW: 0, children: (0, t.jsx)(eh.f, { theme: r2, content: i2 }) });
  });
  eb.displayName = "SlidePreview";
  let ey = (0, s.memo)(({ slide: e2 }) => {
    let i2 = (0, c.t)(), { status: n2, index: a2, deleted: l2, useOriginalImage: o2, thumbnail: d2, cardContent: p2 } = e2, m2 = ((e3) => {
      let t2 = (0, c.Q)(), r2 = (0, c.g)(T.w), i3 = (0, c.g)((t3) => !!t3.ImportPPT.slides[e3]?.thumbnail), [n3] = (0, w.xJ)(), a3 = (0, s.useRef)(() => {
      });
      return (0, s.useEffect)(() => {
        let s2 = (0, k.x)();
        if (!r2 || !s2 || !i3) return;
        let l3 = false, o3 = false, d3 = false, c2 = async () => {
          if (o3 || l3) return;
          o3 = true;
          let { interactionId: i4, slides: a4 } = t2.getState().ImportPPT, d4 = a4[e3]?.thumbnail;
          try {
            let a5 = await el(() => l3 ? void 0 : n3({ variables: { input: { workspaceId: s2, slidesUrl: r2, slideIndex: e3 } } })), o4 = a5?.data, c3 = t2.getState().ImportPPT;
            if (l3 || !d4 || !o4 || c3.interactionId !== i4 || c3.settings?.slidesUrl !== r2 || c3.slides[e3]?.thumbnail?.url !== d4.url || (0, k.x)() !== s2) return;
            t2.dispatch((0, T.u)({ index: e3, thumbnail: { ...d4, url: o4.refreshImportPptSlideUrls.imageUrl } }));
          } catch (e4) {
            console.error("[ImportPpt] Thumbnail refresh failed", (0, es.redactSignedError)(e4));
          } finally {
            o3 = false;
          }
        };
        return c2(), a3.current = () => {
          d3 || o3 || (d3 = true, c2());
        }, () => {
          l3 = true, a3.current = () => {
          };
        };
      }, [i3, e3, n3, r2, t2]), (0, s.useCallback)(() => a3.current(), []);
    })(a2);
    (0, ei.o)({ src: d2?.url, onError: m2 });
    let f2 = (0, c.g)(T.L), x2 = false;
    f2 && (x2 = (0, u.f)(f2));
    let g2 = (0, s.useMemo)(() => (0, ea.q)(x2), [x2]), h2 = o2 && d2 ? (0, eo.f)(d2) : p2, j2 = "done" === n2 || "error" === n2, b2 = (0, s.useCallback)(() => {
      i2((0, T.u)({ index: e2.index, deleted: false }));
    }, [i2, e2.index]), y2 = (0, er.f)({ base: false, lg: true }) && d2, v2 = (0, en.S)("pptImportDebug");
    return l2 ? (0, t.jsxs)(N.f, { width: "700px", px: 3, py: 2, pl: 5, background: x2 ? "gray.800" : "gray.50", borderRadius: "md", borderWidth: 1, borderColor: x2 ? "gray.600" : "gray.200", children: [(0, t.jsx)(W.f, { color: x2 ? "gray.300" : "gray.600", fontSize: "sm", children: (0, t.jsx)(H.O, { id: "VgHnqh", values: { 0: a2 + 1 } }) }), (0, t.jsx)(R.f, {}), (0, t.jsx)(r.f, { variant: "ghost", colorScheme: x2 ? "whiteAlpha" : "blackAlpha", color: x2 ? "whiteAlpha.700" : void 0, size: "sm", onClick: b2, children: (0, t.jsx)(H.O, { id: "9uI_rE" }) })] }) : (0, t.jsxs)(F.f, { children: [(0, t.jsxs)(N.f, { spacing: 6, children: [(0, t.jsx)(W.f, { color: "gray.400", fontSize: "sm", whiteSpace: "nowrap", children: (0, t.jsx)(H.O, { id: "Be01p1", values: { 0: a2 + 1 } }) }), (0, t.jsx)(Y.f, {})] }), (0, t.jsxs)(N.f, { align: "stretch", spacing: 8, children: [y2 && (0, t.jsxs)(G.f, { spacing: 2, align: "start", flexShrink: "0", width: "280px", children: [(0, t.jsx)(J.f, { pos: "relative", children: (0, t.jsx)(Z.f, { src: d2.url, borderRadius: "md", aspectRatio: 16 / 9, boxShadow: "md" }) }), v2 && (0, t.jsx)(et.f, { value: e2.aiHtml, isReadOnly: true, fontSize: "sm", fontFamily: "monospace", bg: "white", flex: 1 })] }), (0, t.jsx)(G.f, { spacing: 2, align: "start", role: "group", children: (0, t.jsxs)(U.f, { position: "relative", sx: g2, children: [!j2 && (0, t.jsx)(ew, {}), j2 && h2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ef, { slide: e2 }), (0, t.jsx)(eb, { status: n2, theme: f2, cardContent: h2 })] })] }) })] })] });
  }), ew = (0, s.memo)(() => {
    let e2 = (0, c.g)(T.L), r2 = false;
    return e2 && (r2 = (0, u.f)(e2)), (0, t.jsxs)(G.f, { width: "700px", height: "393.75px", px: 10, py: 8, background: r2 ? "gray.700" : "#FEFAF7", borderRadius: "md", align: "start", spacing: 1, shadow: "md", justify: "center", children: [(0, t.jsx)(ee.f, { height: "48px", width: "40%", mb: 4 }), (0, t.jsx)(ee.f, { height: "24px", width: "100%" }), (0, t.jsx)(ee.f, { height: "24px", width: "100%" }), (0, t.jsx)(ee.f, { height: "24px", width: "100%" }), (0, t.jsx)(ee.f, { height: "24px", width: "80%" })] });
  });
  ew.displayName = "CardSkeleton", ey.displayName = "ImportPptSlide";
  var ev = e.i(676828), eS = e.i(103104);
  let ek = (0, s.memo)(({ status: e2, totalSlides: r2, numImportedSlides: i2 }) => {
    let n2 = (0, ep.W)("gray.700", "white"), a2 = (0, ep.W)("gray.600", "gray.400");
    return (0, t.jsxs)(G.f, { justifyContent: "center", w: "100%", py: 12, children: [(0, t.jsx)(ev.f, { fontWeight: "600", size: { base: "md", sm: "lg", md: "xl" }, letterSpacing: "tight", color: n2, children: "done" === e2 ? (0, t.jsx)(H.O, { id: "2MPcep" }) : (0, t.jsx)(H.O, { id: "S7M7RS", values: { GAMMA_ARTIFACT_PROPER_NOUN: eS.rS } }) }), (0, t.jsx)(W.f, { color: a2, fontSize: "sm", children: "done" === e2 || "error" === e2 ? (0, t.jsx)(H.O, { id: "yx93Qf", values: { GAMMA_PROPER_NOUN: eS.Wk } }) : 0 === i2 ? (0, t.jsx)(H.O, { id: "3bjTS-" }) : (0, t.jsx)(H.O, { id: "kVdWS2", values: { 0: Math.max(i2, 1), totalSlides: r2 } }) })] });
  });
  ek.displayName = "StatusDisplay", (0, s.memo)(({ children: e2, isDark: r2 }) => r2 ? (0, t.jsx)(i.B, { children: e2 }) : (0, t.jsx)(t.Fragment, { children: e2 })).displayName = "TopBarColorModeWrapper";
  let eI = (0, s.memo)(() => {
    let { status: e2, totalSlides: r2, numImportedSlides: i2 } = (0, c.g)(T.S);
    return (0, t.jsxs)(N.f, { px: 4, position: "relative", zIndex: "10", width: "100%", spacing: 3, alignItems: "flex", children: [(0, t.jsx)(U.f, { flex: "1" }), (0, t.jsx)(U.f, { flex: "3", align: "center", justify: "center", children: (0, t.jsx)(ek, { status: e2, numImportedSlides: i2, totalSlides: r2 }) }), (0, t.jsx)(U.f, { flex: "1", justifyContent: "flex-end", alignItems: "center", position: "relative" })] });
  });
  eI.displayName = "TopBar";
  let eC = (0, s.memo)(({ slides: e2 }) => {
    let r2 = (0, c.g)(T.g);
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(eI, {}), (0, t.jsx)(N.f, { alignItems: "flex-start", justifyContent: "center", children: !r2 && (0, t.jsx)(G.f, { spacing: 12, mb: 32, children: e2.map((e3, r3) => (0, t.jsx)(ey, { slide: e3 }, r3)) }) }), (0, t.jsx)(V, {})] });
  });
  eC.displayName = "PreviewSlidesStep";
  var eO = e.i(957631);
  e.i(905506);
  var eP = e.i(45652), eE = e.i(707065), eT = e.i(198311), eN = e.i(501027), eG = e.i(921679), eU = e.i(48498), eR = e.i(772177), eF = e.i(219019), eW = e.i(701782);
  e.i(188970);
  var eB = e.i(869557), ez = e.i(188407), eH = e.i(160396);
  let eX = eT.f.create(J.f), eA = (e2) => {
    let { card: r2, theme: i2, ...n2 } = e2, a2 = (0, s.useMemo)(() => {
      if (r2) return (0, D.createDocWithCards)({}, [r2]);
    }, [r2]);
    return (0, t.jsx)(eX, { pointerEvents: "none", sx: { "*": { backdropFilter: "none !important", transitionProperty: "background-color, color, border-color, padding, margin, width, maxWidth, fontSize", transitionDuration: ".15s", [`.button .${eR.F}`]: { transitionProperty: "none" } }, ".doc-content-wrapper *[data-doc-background-element], .motion-present-mode-bg": { display: "none" }, ".card-wrapper,.card-body,.doc-content-wrapper": { padding: 0, margin: 0, minHeight: "auto" }, "[data-card-body]": { "--card-color-transparent": "var(--card-color)", "--card-background-color": "var(--card-color)", "--card-width": "60rem" } }, ...n2, children: a2 && i2 && (0, t.jsx)(eh.f, { content: a2, initialContent: a2, theme: i2 }) });
  }, eD = (e2) => {
    e2 && requestAnimationFrame(() => document.querySelector(`[data-theme-id="${e2}"]`)?.scrollIntoView({ behavior: "smooth" }));
  }, eM = ({ images: e2, onContinueClick: i2 }) => {
    let n2 = (0, c.t)(), l2 = (0, c.g)(p.L), o2 = (0, c.g)(p.C), u2 = (0, eB.f)(), m2 = (0, c.g)(T.y), f2 = l2.find((e3) => m2 === e3.id), x2 = (0, s.useCallback)((e3) => {
      n2((0, T.e)({ themeId: e3 }));
    }, [n2]);
    (0, s.useEffect)(() => {
      if (m2 || !l2?.length) return;
      n2((0, p.n)({ activeView: "standard" }));
      let e3 = (0, eN.default)(o2), t2 = u2?.defaultThemeId || e3?.id;
      t2 && (x2(t2), eD(t2));
    }, [n2, m2, o2, l2, x2, u2?.defaultThemeId]);
    let g2 = (0, s.useMemo)(() => {
      var t2, r2;
      let i3, n3;
      return (t2 = (0, eG.default)((0, eU.f)()), r2 = (0, eG.default)(e2), i3 = 0, Object.assign({}, t2, { content: (n3 = (e3) => e3.content?.map((e4) => {
        let t3 = { ...e4, attrs: { ...e4.attrs } };
        if ("image" === e4.type) {
          let e5 = r2.shift();
          e5 && (t3.attrs.src = e5.imageUrl, t3.attrs.tempUrl = e5.imageUrl);
        }
        if ("cardAccentLayoutItem" === e4.type && e4.attrs?.background?.image?.src) {
          let e5 = f2?.config?.accentBackgrounds?.[i3];
          e5 && (i3++, t3.attrs.background = e5);
        }
        if ("smartLayoutCell" === e4.type && e4.attrs?.image?.src === "custom") {
          let e5 = r2.shift();
          e5 && (t3.attrs.image.src = e5.imageUrl, t3.attrs.image.tempUrl = e5.imageUrl);
        }
        return e4.content && (t3.content = n3(t3)), t3;
      }))(t2) })).content[0].content || [];
    }, [f2, e2]), h2 = (0, s.useCallback)(() => {
      if (!l2) return;
      let e3 = (0, eN.default)(l2);
      e3 && (x2(e3.id), e3?.workspaceId ? n2((0, p.n)({ activeView: "custom" })) : n2((0, p.n)({ activeView: "standard" })), eD(e3?.id));
    }, [n2, x2, l2]), j2 = (0, ez.Z)({ base: 0, "4xl": 300 }) || 0, b2 = (0, ez.Z)({ base: 600, xl: 250, "4xl": 0 }) || 0, y2 = (0, ez.Z)({ base: 0, xl: 1 }) || 0, w2 = (0, ez.Z)({ base: 0.5, lg: 0.6, xl: 0.7, "2xl": 0.85, "3xl": 1, "4xl": 1.125 });
    return (0, s.useEffect)(function() {
      l2 && 0 !== l2.length && Promise.all(l2.map((e3) => {
        e3.config.accentBackgrounds?.[0]?.image?.src && (0, eH.S)(e3.config.accentBackgrounds?.[0].image?.src), e3.config.accentBackgrounds?.[1]?.image?.src && (0, eH.S)(e3.config.accentBackgrounds?.[1].image?.src);
      }));
    }, [l2]), (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(d.f, { theme: f2 }), (0, t.jsxs)(U.f, { zIndex: 1, py: 0, px: 6, "data-theme-desktop-root": true, position: "relative", children: [(0, t.jsx)(eE.B, { styles: { html: { overflowX: "hidden", overflowY: "auto" } } }), (0, t.jsxs)(U.f, { direction: "column", pos: "relative", flex: 1, h: "100%", transform: `scale(${w2})`, justifyContent: "center", alignItems: "center", ml: [40, 35, 30, 20, 0], "data-id": "theme-picker-desktop-cards", children: [(0, t.jsx)(eA, { pos: "absolute", theme: f2, card: g2[2], initial: { opacity: 0 }, animate: { opacity: 1, translateX: 0, transition: { opacity: { duration: 0.5, delay: 0, ease: "easeOut" }, default: { duration: 2, ease: "easeOut" } } }, zIndex: 1 }), (0, t.jsx)(eA, { pos: "absolute", theme: f2, card: g2[0], initial: { translateX: 0, opacity: 0 }, animate: { translateX: j2, translateY: b2, rotate: -y2, opacity: 1, transition: { default: { duration: 2, delay: 0.5, ease: "easeOut" } } } }), (0, t.jsx)(eA, { pos: "absolute", theme: f2, card: g2[1], initial: { translateX: 0, opacity: 0 }, transformOrigin: "center", animate: { translateX: -j2, translateY: -b2, rotate: y2, opacity: 1, transition: { default: { duration: 2, delay: 0.5, ease: "easeOut" } } } })] }), (0, t.jsxs)(U.f, { w: "420px", p: 6, direction: "column", justifyContent: "center", bg: "whiteAlpha.900", borderRadius: "lg", h: "calc(100vh - var(--chakra-sizes-20))", minH: "700px", mb: 4, shadow: "md", pos: "relative", position: "sticky", mt: 6, children: [(0, t.jsx)(eW.f, { title: (0, t.jsx)(H.O, { id: "cQGp8b" }), description: (0, t.jsxs)(F.f, { w: "100%", align: "center", justify: "center", children: [(0, t.jsx)(r.f, { w: "100%", variant: "solid", onClick: i2, size: { base: "md", lg: "lg" }, rightIcon: (0, t.jsx)(a.f, { icon: B.t6 }), children: "Continue" }), (0, t.jsx)(r.f, { w: "100%", leftIcon: (0, t.jsx)(a.f, { icon: B.tK, color: "var(--chakra-colors-trueblue-800)" }), size: "md", onClick: h2, children: (0, t.jsx)(H.O, { id: "B8w15Q" }) })] }), stackProps: { pb: 4 }, currentTheme: f2, showCreateButtons: false }), (0, t.jsx)(eF.d, { shouldScrollToCurrent: true, currentTheme: f2, setTheme: (e3) => {
      x2(e3?.id);
    }, flexProps: { overflowY: "auto", mx: -6, px: 3 }, disableEditing: true })] })] })] });
  }, eL = (0, s.memo)(({ images: e2 = [], onContinueClick: r2 = () => {
  } }) => {
    (0, eO.f)();
    let n2 = (0, c.g)(p.L);
    return (0, eP.Q)() && n2?.length ? (0, t.jsx)(U.f, { direction: "column", justifyContent: "flex-start", flex: 1, w: "100vw", h: "100%", children: (0, t.jsx)(i.a, { children: (0, t.jsx)(eM, { images: e2, onContinueClick: r2 }) }) }) : null;
  });
  eL.displayName = "ThemeStep", window.getPptState = () => (0, c.R)().getState().ImportPPT;
  let e_ = (0, s.memo)(({ onClick: e2 }) => (0, t.jsx)(r.f, { size: "sm", leftIcon: (0, t.jsx)(a.f, { icon: n.eI, fixedWidth: true }), variant: "plain", onClick: e2, position: "fixed", zIndex: 10, top: 4, insetStart: 4, children: "Back" }));
  e_.displayName = "BackButton";
  let eQ = ({ children: e2, isDark: r2 }) => r2 ? (0, t.jsx)(i.B, { children: e2 }) : (0, t.jsx)(t.Fragment, { children: e2 }), e$ = (0, s.memo)(() => {
    let e2, r2, i2, n2, a2, j2, P2, N2, G2, U2, R2, F2, W2, { slides: B2, settings: z2 } = (0, c.g)(T.M), H2 = (0, c.t)(), X2 = (0, c.Q)(), A2 = (j2 = (0, c.t)(), P2 = (0, c.Q)(), e2 = (0, c.t)(), r2 = (0, c.Q)(), i2 = (() => {
      let [e3] = (0, w.XU)(), t2 = (0, c.t)(), r3 = (0, c.Q)();
      return (0, s.useCallback)((i3) => {
        let n3 = (0, T.n)(r3.getState());
        if (!n3) throw Error("No draftInputId");
        t2((0, T.d)({ interactionId: i3 })), e3({ variables: { docGenerateInputId: n3, input: { interactionId: i3 } } });
      }, [t2, r3, e3]);
    })(), n2 = (() => {
      let e3 = (0, c.Q)(), t2 = (0, c.t)(), [r3] = (0, w.XU)();
      return (0, s.useCallback)(async (i3) => {
        let n3 = (0, T.n)(e3.getState()), { settings: a3 } = (0, T.M)(e3.getState());
        if (!n3) throw Error("No draftInputId");
        if (!a3) throw Error("No settings");
        let s2 = { ...a3, ...i3 }, l2 = await r3({ variables: { docGenerateInputId: n3, input: { settings: s2 } } });
        if (!l2.data?.updateDocGenerationDraftInput) throw Error("Error updating draft input settings");
        t2((0, T.f)({ settings: s2 }));
      }, [t2, e3, r3]);
    })(), a2 = (0, h.f)("import-ppt-vision"), N2 = (0, s.useCallback)(async ({ htmlUrl: t2, fileUrl: s2, slidesUrl: l2, filename: o2, numSlides: d2 }) => {
      window.pptGenerationOutput = [], window.getSlideOutput = (e3) => window.pptGenerationOutput[e3 - 1];
      let c2 = (0, k.x)();
      if (!s2 || !c2) return;
      a2.current.start({ input: { filename: o2 || "unknown.pptx", numSlides: d2 || 0 } });
      let p2 = a2.current.id;
      i2(p2), b.f.trackRequestSent(r2, { interface: "import-ppt", interactionId: p2, docGenerationId: (0, T.Y)(r2.getState()), docGenerateInputId: (0, T.n)(r2.getState()) });
      let { bigModel: u2, fastModel: m2, reasoningEffort: f2 } = S.h.get("importPptModels"), { stream: x2 } = (function(e3, t3 = {}) {
        let r3 = (0, O.R)("import-ppt") + "/import-ppt/generate-cards/stream", i3 = { method: "POST", headers: { "Content-Type": "application/json", ...t3.traceparent && { "aijsx-traceparent": t3.traceparent } }, body: JSON.stringify(e3) }, { stream: n3, cancel: a3 } = (0, C.f)(r3, i3, t3);
        return { stream: n3.pipeThrough(new E()), cancel: a3 };
      })({ htmlUrl: t2, workspaceId: c2, interactionId: p2, strategy: "enhance", imageProvider: void 0, fileUrl: s2, slidesUrl: l2, bigModel: u2, fastModel: m2, maxSlides: I.w, reasoningEffort: f2 }, { traceparent: a2.current.traceparent });
      for await (let t3 of ((0, v.X)("pptImportV2", void 0, p2), x2)) {
        let { status: i3 } = r2.getState().ImportPPT;
        if ("importing" === i3) {
          if ("pptx-parsed" === t3.event) {
            let { slidesUrl: r3 } = t3;
            n2({ slidesUrl: r3 }), e2((0, T.l)({ event: t3 }));
          } else if ("slide-error" === t3.event) {
            let { index: r3, error: i4 } = t3.slide;
            e2((0, T.u)({ status: "error", index: r3, error: i4, useOriginalImage: true }));
          } else if ("slide-generated-html" === t3.event) {
            let { index: r3, html: i4 } = t3.slide;
            window.pptGenerationOutput && (window.pptGenerationOutput[r3] = i4), e2((0, T.u)({ status: "generating", index: t3.slide.index, aiHtml: t3.slide.html, aiHtmlTime: performance.now() }));
            let n3 = (0, g.t)(i4);
            if (!n3.trim()) {
              e2((0, T.G)({ index: t3.slide.index, error: "No content found in slide-generated-html" }));
              continue;
            }
            try {
              let r4 = (0, y.w)(n3);
              e2((0, T.u)({ status: "done", index: t3.slide.index, cardContent: r4, cardContentTime: performance.now() }));
            } catch (r4) {
              console.error("[useGeneratePptSlides] aiHtmlWithLayoutsToCardJSONContent error", r4), e2((0, T.G)({ index: t3.slide.index, error: r4 instanceof Error ? r4.message : "Error transforming slide content" }));
            }
          }
        }
      }
      let h2 = (0, T.b)(r2.getState());
      b.f.trackStreamResponse(r2, { interactionId: p2, outputContent: JSON.stringify(h2) }), a2.current.complete({ result: { docGenerationId: (0, T.Y)(r2.getState()), slidesProcessed: h2.length } });
    }, [i2, r2, n2, e2, a2]), G2 = (0, f.f)(), (0, s.useCallback)(async (e3) => {
      try {
        let t2 = null, r3 = new Promise((e4, r4) => {
          t2 = setTimeout(() => {
            r4(Error("Failed to import before timeout of 180000ms"));
          }, 18e4);
        }), i3 = N2(e3).finally(() => {
          t2 && (clearTimeout(t2), t2 = null);
        });
        await Promise.race([i3, r3]), j2((0, T.R)());
      } catch (e4) {
        console.error("[useGeneratePptSlides] error", e4), j2((0, T.x)({ error: e4.message })), (0, T.g)(P2.getState()) && G2({ title: x.X._({ id: "mFcdbb" }), description: x.X._({ id: "F6AxWt" }), position: "top", status: "error", duration: null, isClosable: true });
      }
    }, [j2, N2, P2, G2]));
    (0, s.useEffect)(() => {
      window.debugPptSlides = () => X2.getState().ImportPPT;
    }, [X2]), (0, s.useEffect)(() => {
      if (z2) return A2(z2), () => {
        H2((0, T.v)());
      };
    }, []);
    let { step: D2, onBack: M2, toSlidePreview: L2 } = (() => {
      let { goToScreen: e3 } = (0, o.w)(), t2 = (0, c.g)(T.g), [r3, i3] = (0, s.useState)("theme"), n3 = (0, s.useCallback)(() => {
        "preview" !== r3 || t2 ? e3("createImport") : i3("theme");
      }, [r3, t2, e3]);
      return { step: r3, onBack: n3, toSlidePreview: (0, s.useCallback)(() => {
        i3("preview");
      }, []) };
    })(), { selectedTheme: _2, isDark: Q2 } = (U2 = (0, c.g)(p.L), R2 = (0, c.g)(T.y), F2 = U2.find((e3) => R2 === e3.id), W2 = false, F2 && (W2 = (0, u.f)(F2)), { selectedTheme: F2, isDark: W2 });
    return (0, t.jsxs)(l.y, { children: [(0, t.jsx)(m.f, {}), (0, t.jsx)(d.f, { theme: _2 }), (0, t.jsxs)(eQ, { isDark: Q2, children: ["theme" === D2 && (0, t.jsx)(eL, { onContinueClick: L2 }), "preview" === D2 && (0, t.jsx)(eC, { slides: B2 }), (0, t.jsx)(e_, { onClick: M2 })] })] });
  });
  e$.displayName = "ImportPptPage", e.s(["f", 0, e$], 816791);
  var eK = e.i(147349);
  let eV = (0, s.memo)(({ children: e2, ...r2 }) => (0, eP.Q)() ? (0, t.jsx)(U.f, { w: "100%", minH: "100%", position: "relative", pt: 4, className: "ai-page-wrapper", flex: "1", flexDirection: "column", ...r2, children: e2 }) : null);
  eV.displayName = "ImportPptPageWrapper";
  let eq = (0, s.memo)(({ id: e2, children: r2 }) => {
    let { isLoading: i2 } = (({ id: e3 }) => {
      let t2 = (0, M.useRouter)(), r3 = (0, c.t)(), i3 = (0, c.Q)(), [n2, a2] = (0, s.useState)(true), [l2] = (0, w.TI)({ variables: { id: e3 } });
      return (0, s.useEffect)(() => {
        t2 && i3 && l2 && l2().then(({ data: e4 }) => {
          if (e4?.docGeneration) return e4.docGeneration;
          throw Error("Could not load docGeneration");
        }).then((e4) => {
          if (!e4.draftInput?.settings) throw Error("Could not load docGeneration");
          r3((0, T.c)({ docGeneration: e4 })), a2(false);
        }).catch(() => {
          t2.replace("/create/import");
        });
      }, [r3, l2, t2, i3]), { isLoading: n2 };
    })({ id: e2 });
    return i2 ? (0, t.jsx)(eV, { justify: "center", align: "center", children: (0, t.jsx)(eK.f, {}) }) : (0, t.jsx)(t.Fragment, { children: r2 });
  });
  eq.displayName = "LoadPptImportPage", e.s(["f", 0, eq], 123728);
}]);
