;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "74b24721-5090-e3fb-4a04-5efa9e9f4c74");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 499240, (e) => {
  "use strict";
  let t = ["deck", "document", "webpage", "social"], i = (e2) => !!e2 && t.includes(e2);
  e.s(["N", 0, i, "w", 0, (e2) => "graphic" === e2 ? "social" : i(e2) ? e2 : "deck"]);
}, 96889, (e) => {
  "use strict";
  var t = e.i(191788);
  let i = (0, t.createContext)(null);
  e.s(["S", 0, i, "T", 0, ["createWithAI", "createGenerate", "legacyGuidedMode", "createPaste", "createImport", "createStudio", "promptEditor", "home", "remixPromptEditor", "createFromTemplate", "createImportPpt"], "w", 0, () => {
    let e2 = (0, t.useContext)(i);
    if (!e2) throw Error("useAiGeneratorNavigationContext must be used within an AiGeneratorNavigationContext provider (RouterNavigation or ComponentNavigation).");
    return e2;
  }, "o", 0, () => (0, t.useContext)(i)]);
}, 1989, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(957631);
  e.i(841711);
  var a = e.i(64730), n = e.i(995324), s = e.i(397068);
  e.s(["f", 0, ({ theme: e2 }) => {
    let o = (0, n.e)(), l = e2 || o, { isLoadingThemes: d } = (0, r.f)(), c = (0, s.N)(l), u = (0, a.f)(l), m = (0, s.u)(c, u);
    return (0, t.jsx)(i.f, { ...d ? {} : m, w: "100vw", h: "100%", position: "fixed", zIndex: -1, opacity: 1, "data-theme-picker-background": true, transitionProperty: "background-color, background-image", transitionDuration: "1s", inset: "0px" });
  }]);
}, 421143, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(613616), r = e.i(191788), a = e.i(418755), n = e.i(957631), s = e.i(359227), o = e.i(583170), l = e.i(256266);
  e.i(905506);
  var d = e.i(45652), c = e.i(428683), u = e.i(969641), m = e.i(654656), g = e.i(707065), f = e.i(575084), p = e.i(541075), x = e.i(182535), h = e.i(358280), b = e.i(198311), j = e.i(501027), y = e.i(921679), v = e.i(497331), C = e.i(618867), w = e.i(48498);
  e.i(734710);
  var k = e.i(78387), I = e.i(468738), S = e.i(772177), E = e.i(219019), T = e.i(701782), D = e.i(550927);
  e.i(188970);
  var O = e.i(869557), A = e.i(188407), _ = e.i(160396), P = e.i(233385), M = e.i(236850), R = e.i(1989);
  let L = b.f.create(c.f), G = (e2) => {
    let { card: i2, theme: a2, ...n2 } = e2, s2 = (0, r.useMemo)(() => {
      if (i2) return (0, x.createDocWithCards)({}, [i2]);
    }, [i2]);
    return (0, t.jsx)(L, { pointerEvents: "none", sx: { "*": { backdropFilter: "none !important", transitionProperty: "background-color, color, border-color, padding, margin, width, maxWidth, fontSize", transitionDuration: ".15s", [`.button .${S.F}`]: { transitionProperty: "none" } }, ".doc-content-wrapper *[data-doc-background-element], .motion-present-mode-bg": { display: "none" }, ".card-wrapper,.card-body,.doc-content-wrapper": { padding: 0, margin: 0, minHeight: "auto" }, "[data-card-body]": { "--card-color-transparent": "var(--card-color)", "--card-background-color": "var(--card-color)", "--card-width": "60rem" }, ".logo": { display: "none" } }, ...n2, children: s2 && a2 && (0, t.jsx)(D.f, { content: s2, initialContent: s2, theme: a2 }) });
  }, N = (e2) => {
    e2 && requestAnimationFrame(() => document.querySelector(`[data-theme-id="${e2}"]`)?.scrollIntoView({ behavior: "smooth" }));
  }, F = ({ images: e2 }) => {
    let n2 = (0, a.t)(), o2 = (0, a.g)(s.L), d2 = (0, a.g)(s.C), c2 = (0, I.T)(), x2 = (0, O.f)(), [b2, S2] = (0, P.i)("themeId"), D2 = (0, a.g)(C.K), L2 = (0, r.useCallback)((e3) => {
      S2(e3), c2?.track(k.o.AI_DOC_CREATION_THEME_CLICKED, { themeId: e3 || "none", device: (0, l.R)(), generationType: D2 });
    }, [c2, S2, D2]), F2 = o2.find((e3) => b2 === e3.id);
    (0, r.useEffect)(() => {
      if (b2 || !o2?.length) return;
      n2((0, s.n)({ activeView: "standard" }));
      let e3 = (0, j.default)(d2), t2 = x2?.defaultThemeId || e3?.id;
      t2 && (S2(t2), N(t2));
    }, [n2, b2, d2, o2, S2, x2?.defaultThemeId]);
    let z2 = (0, r.useMemo)(() => {
      var t2, i2;
      let r2, a2;
      return (t2 = (0, y.default)((0, w.f)()), i2 = (0, y.default)(e2), r2 = 0, Object.assign({}, t2, { content: (a2 = (e3) => e3.content?.map((e4) => {
        let t3 = { ...e4, attrs: { ...e4.attrs } };
        if ("image" === e4.type) {
          let e5 = i2.shift();
          e5 && (t3.attrs.src = e5.imageUrl, t3.attrs.tempUrl = e5.imageUrl);
        }
        if ("cardAccentLayoutItem" === e4.type && e4.attrs?.background?.image?.src) {
          let e5 = F2?.config?.accentBackgrounds?.[r2];
          e5 && (r2++, t3.attrs.background = e5);
        }
        if ("smartLayoutCell" === e4.type && e4.attrs?.image?.src === "custom") {
          let e5 = i2.shift();
          e5 && (t3.attrs.image.src = e5.imageUrl, t3.attrs.image.tempUrl = e5.imageUrl);
        }
        return e4.content && (t3.content = a2(t3)), t3;
      }))(t2) })).content[0].content || [];
    }, [F2, e2]), V2 = (0, r.useCallback)(() => {
      if (!o2) return;
      let e3 = (0, j.default)(o2);
      e3 && (S2(e3.id), e3?.workspaceId ? n2((0, s.n)({ activeView: "custom" })) : n2((0, s.n)({ activeView: "standard" })), N(e3?.id));
    }, [n2, S2, o2]), W2 = (0, A.Z)({ base: 0, "4xl": 300 }) || 0, U2 = (0, A.Z)({ base: 600, xl: 250, "4xl": 0 }) || 0, K2 = (0, A.Z)({ base: 0, xl: 1 }) || 0, B2 = (0, A.Z)({ base: 0.5, lg: 0.6, xl: 0.7, "2xl": 0.85, "3xl": 1, "4xl": 1.125 });
    return (0, r.useEffect)(function() {
      o2 && 0 !== o2.length && Promise.all(o2.map((e3) => {
        e3.config.accentBackgrounds?.[0]?.image?.src && (0, _.S)(e3.config.accentBackgrounds?.[0].image?.src), e3.config.accentBackgrounds?.[1]?.image?.src && (0, _.S)(e3.config.accentBackgrounds?.[1].image?.src);
      }));
    }, [o2]), (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(R.f, { theme: F2 }), (0, t.jsxs)(i.f, { zIndex: 1, py: 0, px: 6, "data-theme-desktop-root": true, position: "relative", children: [(0, t.jsx)(g.B, { styles: { html: { overflowX: "hidden", overflowY: "auto" } } }), (0, t.jsxs)(i.f, { direction: "column", pos: "relative", flex: 1, h: "100%", transform: `scale(${B2})`, justifyContent: "center", alignItems: "center", ms: [40, 35, 30, 20, 0], "data-id": "theme-picker-desktop-cards", children: [(0, t.jsx)(G, { pos: "absolute", theme: F2, card: z2[2], initial: { opacity: 0 }, animate: { opacity: 1, translateX: 0, transition: { opacity: { duration: 0.5, delay: 0, ease: "easeOut" }, default: { duration: 2, ease: "easeOut" } } }, zIndex: 1 }), (0, t.jsx)(G, { pos: "absolute", theme: F2, card: z2[0], initial: { translateX: 0, opacity: 0 }, animate: { translateX: W2, translateY: U2, rotate: -K2, opacity: 1, transition: { default: { duration: 2, delay: 0.5, ease: "easeOut" } } } }), (0, t.jsx)(G, { pos: "absolute", theme: F2, card: z2[1], initial: { translateX: 0, opacity: 0 }, transformOrigin: "center", animate: { translateX: -W2, translateY: -U2, rotate: K2, opacity: 1, transition: { default: { duration: 2, delay: 0.5, ease: "easeOut" } } } })] }), (0, t.jsxs)(i.f, { w: "420px", p: 6, direction: "column", justifyContent: "center", bg: "whiteAlpha.900", borderRadius: "lg", h: "calc(100vh - var(--chakra-sizes-20))", minH: "700px", mb: 4, shadow: "md", pos: "relative", position: "sticky", mt: 6, children: [(0, t.jsx)(T.f, { title: (0, t.jsx)(h.O, { id: "cQGp8b" }), description: (0, t.jsxs)(m.f, { w: "100%", align: "center", justify: "center", children: [(0, t.jsx)(v.C, { children: (0, t.jsx)(M.f, { w: "100%", children: (0, t.jsx)(h.O, { id: "ziAjHi" }) }) }), (0, t.jsx)(u.f, { w: "100%", leftIcon: (0, t.jsx)(p.f, { icon: f.tK, color: "var(--chakra-colors-trueblue-800)" }), size: "md", onClick: V2, children: (0, t.jsx)(h.O, { id: "B8w15Q" }) })] }), stackProps: { pb: 4 }, currentTheme: F2, showCreateButtons: false }), (0, t.jsx)(E.d, { shouldScrollToCurrent: true, currentTheme: F2, setTheme: (e3) => {
      L2(e3?.id);
    }, flexProps: { overflowY: "auto", mx: -6, px: 3 }, disableEditing: true })] })] })] });
  };
  var z = e.i(335799), V = e.i(676828), W = e.i(555145), U = e.i(918228), K = e.i(887527), B = e.i(524473), $ = e.i(422276), H = e.i(856901);
  e.i(185340);
  var q = e.i(727961), X = e.i(470645), J = e.i(271047);
  e.i(841711);
  var Q = e.i(64730), Z = e.i(85547), Y = e.i(397068), ee = e.i(700652), et = e.i(672887), ei = e.i(97660), er = e.i(572383);
  let ea = (0, r.memo)(({ theme: e2, isSelected: r2 = false }) => {
    let a2 = (0, Y.N)(e2), n2 = (0, Q.f)(e2), s2 = (0, er.h)(e2), o2 = (0, et.f)(e2, false), l2 = (0, Y.u)(a2, n2, _.Q), { inViewport: d2, ref: u2 } = (0, ee.f)({ dimensions: { width: 350, height: 220 } });
    return false === d2 ? (0, t.jsx)(c.f, { ref: u2, "data-placeholder": true, "data-theme-mobile-preview": e2.id, w: "100%", children: (0, t.jsx)(i.f, { w: "calc(100vw - 5rem)", minH: "10em", sx: { "scroll-snap-align": "center" }, color: "transparent", bg: "whiteAlpha.100", children: e2.name }) }) : (0, t.jsx)(c.f, { css: s2, sx: o2, ref: u2, w: "100%", "data-theme-mobile-preview": e2.id, children: (0, t.jsxs)(i.f, { flexDir: "column", w: "calc(100vw - 5rem)", sx: { "scroll-snap-align": "center" }, borderRadius: "lg", shadow: r2 ? "outline" : "xl", overflow: "hidden", transitionProperty: "common", transitionDuration: "normal", transitionTimingFunction: "ease-out", pos: "relative", ...l2, children: [(0, t.jsx)(J.U, { theme: e2 }), (0, t.jsx)(c.f, { sx: ei.P, borderRadius: "base", className: `${Z.P} ${n2 ? "is-dark" : ""}`, color: n2 ? "white" : "gray.800", flex: 1, pointerEvents: "none", children: (0, t.jsxs)(U.f, { p: 6, children: [(0, t.jsx)(K.f, { className: "block-title", noOfLines: 1, wordBreak: "break-all", mt: "0 !important", mb: "var(--chakra-space-2) !important", children: (0, t.jsx)(K.f, { as: "span", className: (0, X.f)("title", S.F), fontSize: "1.8em !important", paddingBottom: "0 !important", children: e2.name }) }), (0, t.jsxs)(K.f, { fontSize: "sm", noOfLines: [4, 6], className: "block block-paragraph", my: "0 !important", children: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi dapibus iaculis sagittis.", " ", (0, t.jsxs)(K.f, { as: "a", className: "link", children: [" ", "Fusce pellentesque quam tortor,"] }), " ", "sit amet vulputate ligula sollicitudin nec. Etiam consectetur leo sed elit euismod, eget suscipit purus ullamcorper. Etiam id viverra purus. Nulla hendrerit sapien eget dui egestas posuere. Cras tristique condimentum tristique. Sed pellentesque felis sed justo ullamcorper molestie. Vestibulum et condimentum nibh, non pellentesque nisi."] })] }) })] }) });
  });
  ea.displayName = "ThemePreviewThumbnailMobile", e.i(615835);
  var en = e.i(25747);
  let es = () => {
    let e2 = (0, r.useRef)(false), n2 = (0, a.g)(s.X), o2 = (0, a.g)(s.C), d2 = (0, I.T)(), m2 = (0, a.g)(C.K), [f2, x2] = (0, P.i)("themeId", { debounce: 500 }), [b2, y2] = (0, r.useState)(() => n2.find((e3) => e3.id === f2)), w2 = (0, $.p)(), { currentWorkspace: S2 } = (0, en.G)(), { data: E2 } = (0, q.wT)({ variables: { id: S2?.id }, skip: !S2?.id }), T2 = E2?.workspace, D2 = (0, a.g)(s.x), O2 = (0, a.g)(s.S), A2 = b2 ? (0, Q.f)(b2) : void 0;
    (0, r.useEffect)(() => {
      if (f2 || !o2?.length || e2.current) return;
      let t2 = (0, j.default)(o2), i2 = n2.find((e3) => e3.id === T2?.defaultThemeId) || t2;
      i2 && (w2((0, s.n)({ activeView: "standard" })), y2(i2), document.querySelector(`[data-theme-mobile-preview="${i2.id}"]`)?.scrollIntoView(), e2.current = true);
    }, [w2, o2, f2, n2, T2?.defaultThemeId]), (0, r.useEffect)(() => {
      !e2.current && f2 && b2 && (b2.workspaceId ? w2((0, s.n)({ activeView: "custom" })) : w2((0, s.n)({ activeView: "standard" })), document.querySelector(`[data-theme-mobile-preview="${b2.id}"]`)?.scrollIntoView(), e2.current = true);
    }, [w2, b2, f2]);
    let _2 = (0, r.useCallback)((e3) => {
      if (!(e3.target instanceof HTMLElement)) return;
      let { scrollLeft: t2, scrollWidth: i2, clientWidth: r2 } = e3.target, a2 = Math.round(t2 / (i2 - r2) * (n2.length - 1)), s2 = n2[a2];
      s2?.id !== b2?.id && y2(s2);
    }, [n2, b2?.id, y2]), L2 = (0, r.useCallback)(() => {
      b2?.id && (x2(b2.id), d2?.track(k.o.AI_DOC_CREATION_THEME_CLICKED, { themeId: b2.id, device: (0, l.R)(), generationType: m2 }));
    }, [d2, m2, b2?.id, x2]);
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(R.f, { theme: b2 }), (0, t.jsxs)(U.f, { spacing: 0, h: "100%", w: "100%", children: [(0, t.jsx)(g.B, { styles: { html: { height: "100%" }, body: { height: "100%" } } }), (0, t.jsxs)(U.f, { spacing: 0, mx: "auto", zIndex: 1, px: 6, pt: 20, w: "100%", children: [(0, t.jsxs)(U.f, { align: "center", spacing: 1, children: [(0, t.jsx)(V.f, { letterSpacing: "-0.04em", fontWeight: "700", color: A2 ? "#FFFFFF" : "#0a1629", w: "100%", size: "2xl", transitionProperty: "common", transitionDuration: "normal", children: (0, t.jsx)(h.O, { id: "cQGp8b" }) }), (0, t.jsx)(K.f, { fontSize: "lg", color: A2 ? "#FFFFFF" : "#0a1629", letterSpacing: "-0.04em", transitionProperty: "common", transitionDuration: "normal", children: (0, t.jsx)(h.O, { id: "950yV9" }) })] }), D2 && (0, t.jsxs)(z.f, { variant: "ghost", size: "sm", borderRadius: "full", w: "100%", pt: 2, justifyContent: "center", children: [(0, t.jsx)(u.f, { borderRadius: "full", leftIcon: (0, t.jsx)(p.f, { icon: B.$D, fixedWidth: true }), "data-theme-picker-active-view-button": "custom", colorScheme: "custom" === O2 ? void 0 : "gray", bg: "custom" === O2 ? "blue.100" : "gray.50", onClick: () => w2((0, s.n)({ activeView: "custom" })), children: (0, t.jsx)(h.O, { id: "8Tg_JR" }) }), (0, t.jsx)(u.f, { borderRadius: "full", leftIcon: (0, t.jsx)(c.f, { w: 3.5, children: (0, t.jsx)(H.f, {}) }), "data-theme-picker-active-view-button": "standard", colorScheme: "standard" === O2 ? void 0 : "gray", bg: "standard" === O2 ? "blue.100" : "gray.50", onClick: () => w2((0, s.n)({ activeView: "standard" })), children: (0, t.jsx)(h.O, { id: "TJBHlP" }) })] })] }), (0, t.jsx)(i.f, { zIndex: 1, pos: "relative", overflow: "auto", py: 8, mx: -4, sx: { "scroll-snap-type": "x mandatory" }, onScroll: _2, children: (0, t.jsx)(W.f, { flex: 1, spacing: 6, px: 12, pt: 1, children: n2.map((e3) => (0, t.jsx)(ea, { isSelected: e3.id === b2?.id, theme: e3 }, e3.id)) }) }), (0, t.jsx)(i.f, { px: 6, py: 4, mb: 2, justify: "center", zIndex: 9, w: "100%", children: (0, t.jsx)(v.C, { children: (0, t.jsx)(M.f, { size: "lg", w: "100%", onClick: L2, children: (0, t.jsx)(h.O, { id: "ziAjHi" }) }) }) })] })] });
  }, eo = (0, r.memo)(({ images: e2 = [] }) => {
    (0, n.f)();
    let r2 = (0, a.g)(s.L);
    return (0, d.Q)() && r2?.length ? (0, t.jsxs)(i.f, { direction: "column", justifyContent: "flex-start", flex: 1, w: "100%", h: "100%", children: [(0, t.jsx)(o.f, {}), (0, l.r)() ? (0, t.jsx)(es, {}) : (0, t.jsx)(F, { images: e2 })] }) : null;
  });
  eo.displayName = "ThemeStep", e.s(["f", 0, eo], 421143);
}, 505807, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(358280), r = e.i(493735), a = e.i(973886), n = e.i(334437), s = e.i(711359);
  e.s(["f", 0, ({ cardCount: e2, maxCards: o, maxCardsForCurrentPlan: l, getUpgradeForCardCount: d, cardTerm: c, docFormat: u, generator: m, onShowMeClick: g, stacked: f, extraTrackingProps: p }) => {
    let x = (0, n.U)(), { upgrade: h, isOverMaxCards: b, showNeutralUpgradeCopy: j, onUpgradeClick: y } = (0, s.f)({ cardCount: e2, maxCards: o, maxCardsForCurrentPlan: l, getUpgradeForCardCount: d, generator: m, surface: "generatorCardLimitWarning", extraTrackingProps: p, docFormat: u, isOfferVisible: x?.seen ?? true }), v = !!h;
    return b ? (0, t.jsx)(a.v, { ...v ? { status: "neutral", title: ((e3, a2, n2) => {
      if (n2) return "slide" === a2 ? (0, t.jsx)(i.O, { id: "YT3vVe" }) : (0, t.jsx)(i.O, { id: "MoE8SQ" });
      let { product: s2, maxCards: o2 } = e3, l2 = r.H[s2]?.name;
      return l2 ? "slide" === a2 ? (0, t.jsx)(i.O, { id: "s5kAic", values: { productName: l2, maxCards: o2 } }) : (0, t.jsx)(i.O, { id: "8xlzxe", values: { productName: l2, maxCards: o2 } }) : "slide" === a2 ? (0, t.jsx)(i.O, { id: "UwZZdo", values: { maxCards: o2 } }) : (0, t.jsx)(i.O, { id: "QEtal3", values: { maxCards: o2 } });
    })(h, c, j), subtitle: "slide" === c ? (0, t.jsx)(i.O, { id: "aKNPiD", values: { maxCards: o } }) : (0, t.jsx)(i.O, { id: "8LH2kT", values: { maxCards: o } }) } : { status: "error", title: "slide" === c ? (0, t.jsx)(i.O, { id: "N2u6p8" }) : (0, t.jsx)(i.O, { id: "uOGK8p" }), subtitle: "slide" === c ? (0, t.jsx)(i.O, { id: "JOVGMf", values: { maxCards: o } }) : (0, t.jsx)(i.O, { id: "zxQTSi", values: { maxCards: o } }) }, actions: [...g ? [{ cta: (0, t.jsx)(i.O, { id: "1K069f" }), onClick: g }] : [], ...v ? [{ cta: (0, t.jsx)(i.O, { id: "kwkhPe" }), onClick: y }] : []], stacked: f }) : null;
  }]);
}, 544290, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(996651), a = e.i(843946), n = e.i(641099), s = e.i(428683), o = e.i(613616), l = e.i(918228), d = e.i(887527), c = e.i(892194);
  e.i(828525);
  var u = e.i(896620), m = e.i(358280), g = e.i(607663), f = e.i(334784), p = e.i(233385);
  let x = "24px", h = { sm: { lines: 3, columns: 1 }, md: { lines: 4, columns: 1 }, lg: { lines: 8, columns: 2 }, xl: { lines: 15, columns: 3 } }, b = ({ isSelected: e2, delay: i2, isLastLine: r2 = false }) => {
    let a2 = (0, c.W)("gray.300", "gray.500");
    return (0, t.jsx)(s.f, { h: "2px", w: r2 ? "60%" : "100%", bg: e2 ? "blue.600" : a2, borderRadius: "sm", transitionProperty: "transform, background-color", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: e2 ? `${i2}ms` : "0ms" });
  }, j = ({ lineCount: e2, startDelay: i2, isSelected: r2, isLastColumn: a2 = false }) => (0, t.jsx)(l.f, { spacing: "2px", flex: 1, justifyContent: "flex-start", h: "100%", children: Array.from({ length: e2 }).map((n2, s2) => (0, t.jsx)(b, { isSelected: r2, delay: i2 + 35 * s2, isLastLine: a2 && s2 === e2 - 1 }, s2)) }), y = ({ textAmount: e2, isSelected: i2 }) => {
    let { lines: r2, columns: a2 } = h[e2];
    if (1 === a2) return (0, t.jsx)(l.f, { spacing: "2px", h: x, w: "100%", justify: "flex-start", align: "flex-start", children: Array.from({ length: r2 }).map((e3, a3) => (0, t.jsx)(b, { isSelected: i2, delay: 35 * a3, isLastLine: a3 === r2 - 1 }, a3)) });
    let n2 = Math.ceil(r2 / a2), s2 = r2 - (a2 - 1) * n2;
    return (0, t.jsx)(o.f, { h: x, w: "100%", justify: "flex-start", align: "flex-start", gap: "4px", children: Array.from({ length: a2 }).map((e3, r3) => {
      let o2 = r3 === a2 - 1;
      return (0, t.jsx)(j, { lineCount: o2 ? s2 : n2, startDelay: r3 * n2 * 35, isSelected: i2, isLastColumn: o2 }, r3);
    }) });
  }, v = ({ textAmount: e2, isSelected: i2 }) => {
    let r2 = (0, c.W)("gray.200", "gray.600"), a2 = (0, c.W)("gray.300", "gray.500"), n2 = i2 ? "trueblue.400" : r2, d2 = i2 ? "blue.600" : a2;
    return "sm" === e2 ? (0, t.jsx)(o.f, { h: x, w: "100%", align: "center", justify: "center", children: (0, t.jsx)(s.f, { h: "100%", w: "100%", bg: n2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: "0ms" }) }) : "md" === e2 ? (0, t.jsxs)(l.f, { h: x, w: "100%", spacing: "2px", children: [(0, t.jsx)(s.f, { flex: 1, bg: n2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: "0ms" }), (0, t.jsx)(s.f, { h: "2px", w: "40%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: i2 ? "140ms" : "0ms" })] }) : "lg" === e2 ? (0, t.jsxs)(o.f, { h: x, w: "100%", align: "stretch", gap: "4px", children: [(0, t.jsx)(s.f, { flex: "0 0 40%", bg: n2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: "0ms" }), (0, t.jsxs)(l.f, { flex: 1, spacing: "2px", justifyContent: "flex-start", children: [(0, t.jsx)(s.f, { h: "2px", w: "85%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: i2 ? "70ms" : "0ms" }), (0, t.jsx)(s.f, { h: "2px", w: "80%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: i2 ? "105ms" : "0ms" }), (0, t.jsx)(s.f, { h: "2px", w: "70%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: i2 ? "140ms" : "0ms" })] })] }) : (0, t.jsxs)(o.f, { h: x, w: "100%", align: "stretch", gap: "4px", children: [(0, t.jsx)(s.f, { flex: "0 0 28%", bg: n2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: i2 ? "210ms" : "0ms" }), (0, t.jsxs)(l.f, { flex: 1, spacing: "2px", justifyContent: "flex-start", children: [(0, t.jsx)(s.f, { h: "2px", w: "95%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: i2 ? "35ms" : "0ms" }), (0, t.jsx)(s.f, { h: "2px", w: "92%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: i2 ? "70ms" : "0ms" }), (0, t.jsx)(s.f, { h: "2px", w: "96%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: i2 ? "105ms" : "0ms" }), (0, t.jsx)(s.f, { h: "2px", w: "90%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: i2 ? "140ms" : "0ms" }), (0, t.jsx)(s.f, { h: "2px", w: "94%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: i2 ? "175ms" : "0ms" })] })] });
  }, C = ({ textAmount: e2, isSelected: r2 = false, onClick: a2 = () => {
  } }) => {
    let [n2] = (0, p.i)("cardContentType"), s2 = "image" === n2, o2 = (s2 ? (0, f.J)() : (0, f.D)())[e2], m2 = (0, c.W)("gray.200", "gray.600"), g2 = (0, c.W)("gray.800", "gray.100"), x2 = (0, c.W)("blue.50", "blue.900"), h2 = (0, c.W)("trueblue.700", "blue.200"), b2 = (0, c.W)("trueblue.50", "trueblue.900");
    return (0, t.jsx)(u.f, { label: o2.description(), placement: "top", children: (0, t.jsxs)(l.f, { as: i.f, h: "auto", textShadow: "none", variant: "plain", p: 3, spacing: 2, w: "100%", cursor: "pointer", textAlign: "center", transition: "all 300ms ease", border: "1px solid", bg: r2 ? x2 : void 0, borderRadius: "md", boxShadow: "sm", borderColor: r2 ? "blue.600" : m2, color: r2 ? h2 : g2, onClick: a2, _hover: { bg: b2, borderColor: "trueblue.400" }, position: "relative", children: [(0, t.jsx)(l.f, { spacing: 1, w: "80%", maxW: "100px", children: s2 ? (0, t.jsx)(v, { textAmount: e2, isSelected: r2 }) : (0, t.jsx)(y, { textAmount: e2, isSelected: r2 }) }), (0, t.jsx)(d.f, { fontSize: "sm", fontWeight: "medium", children: o2.label() })] }) });
  };
  e.s(["f", 0, ({ columns: e2 = { base: 2, lg: 4 }, labelText: i2 }) => {
    let [s2] = (0, p.i)("cardContentType"), o2 = "image" === s2, [l2, d2] = (0, p.i)("textAmount"), c2 = (0, g.f)(o2 ? f.J : f.D);
    return (0, t.jsxs)(r.K, { children: [!o2 && (0, t.jsx)(a.f, { fontSize: "sm", fontWeight: "semibold", children: i2 ?? (0, t.jsx)(m.O, { id: "pi-Tez" }) }), (0, t.jsx)(n.f, { columns: e2, spacing: 2, children: Object.keys(c2).map((e3) => (0, t.jsx)(C, { textAmount: e3, isSelected: l2 === e3, onClick: () => d2(e3) }, e3)) })] });
  }]);
}, 149994, 973483, 491462, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(358280), r = e.i(191788), a = e.i(618867), n = e.i(398285), s = e.i(100623), o = e.i(690310), l = e.i(297391), d = e.i(736386), c = e.i(418755);
  e.i(734710);
  var u = e.i(78387), m = e.i(505807), g = e.i(973886), f = e.i(660632), p = e.i(233385), x = e.i(166179), h = e.i(583513), b = e.i(169039), j = e.i(844290);
  function y(e2) {
    let [t2] = (0, p.i)("imageProvider"), [i2] = (0, p.i)("cardContentType"), [a2] = (0, p.i)("imageModelAutoselect"), [n2] = (0, p.i)("styleReferenceImages"), [s2] = (0, p.i)("artStylePreset"), [o2] = (0, p.E)(), { product: c2 } = (0, d.l)(), u2 = (0, r.useMemo)(() => a2 ? (0, b.f)({ cardContentType: i2, imageProvider: t2, imageOptions: { artStylePreset: s2, styleReferenceImages: n2 } }) : o2 || (0, l.x)(), [a2, i2, t2, s2, n2, o2]), m2 = (0, r.useMemo)(() => (0, j.U)(t2) && (0, l.a)(u2, c2, e2) ? (0, l.o)(u2).cost : 0, [t2, u2, c2, e2]);
    return { resolvedModel: u2, imageProvider: t2, cardContentType: i2, modelCost: m2 };
  }
  e.s(["f", 0, y], 973483);
  let v = (0, r.memo)(({ surface: e2 } = {}) => {
    let { modelCost: i2, cardContentType: r2 } = y("remix" === e2 ? l.Z.REMIX : l.Z.GENERATOR), a2 = e2 ?? ("image" === r2 ? "studio" : "generator"), { creditWarning: n2 } = (0, o.f)({ modelCost: i2, surface: a2, source: { segmentEvent: "remix" === a2 ? u.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_REMIX : u.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_V2, upsellLocation: "remix" === a2 ? "credits.remix" : "generatev2" } });
    return n2 ? (0, t.jsx)(g.v, { status: n2.status, title: n2.title, subtitle: n2.subtitle, ...(0, s._)(n2.cta), onDismiss: n2.onDismiss }) : null;
  });
  v.displayName = "NotEnoughCreditsUpsellWarning";
  let C = (0, r.memo)(() => {
    let e2 = (0, c.g)(a.s), { maxTokens: r2, canUpgrade: n2 } = (0, h.p)(), { openUpsellModal: s2 } = (0, d.l)(), o2 = h.N.toLocaleString();
    return !e2 || e2 < r2 ? null : e2 >= r2 && n2 ? (0, t.jsx)(g.v, { status: "warning", productBadgeLabel: "pro", onClick: () => s2({ segmentEvent: u.o.GAMMA_UPSELL_CALLOUT_AI_GENERATE_MORE_TOKENS, upsellLocation: "aiGenerateMoreTokens", targetFeature: "ai_tokens_pro" }), title: (0, t.jsx)(i.O, { id: "265FwR" }), subtitle: (0, t.jsx)(i.O, { id: "AqfXYW", values: { maxTokensFormatted: o2 } }), cta: (0, t.jsx)(i.O, { id: "kwkhPe" }) }) : (0, t.jsx)(g.v, { status: "warning", title: (0, t.jsx)(i.O, { id: "mWVxkj" }), subtitle: (0, t.jsx)(i.O, { id: "ZgV6db", values: { maxTokensFormatted: o2 } }) });
  });
  C.displayName = "MaxTokensUpsellWarning";
  let w = (0, r.memo)(({ maxSlides: e2, numSlides: r2 }) => !r2 || r2 < e2 ? null : (0, t.jsx)(g.v, { status: "warning", title: (0, t.jsx)(i.O, { id: "PbeHU2", values: { MAX_IMPORT_SLIDES: n.w } }) }));
  w.displayName = "MaxImportSlidesWarning";
  let k = (0, r.memo)(() => {
    let e2 = (0, c.g)(a.j), i2 = (0, c.g)(a.J), n2 = (0, c.g)(a.D), s2 = (0, c.g)((0, a.z)("aiSplitCardCount")), [o2] = (0, p.i)("editorMode"), l2 = "structured" === o2, { maxCards: d2, maxCardsForCurrentPlan: u2, getUpgradeForCardCount: g2 } = (0, x.v)({ generator: "legacyGenerators", isStructuredEditorMode: l2, aiSplitCardCount: s2 });
    (0, f.f)({ cardCount: e2, maxCards: d2, generator: "gen2" });
    let h2 = (0, r.useCallback)(() => {
      document.querySelector("[data-max-cards-divider]")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, []);
    return (0, t.jsx)(m.f, { cardCount: e2, maxCards: d2, maxCardsForCurrentPlan: u2, getUpgradeForCardCount: g2, cardTerm: i2, docFormat: n2, generator: "gen2", onShowMeClick: l2 ? h2 : void 0, extraTrackingProps: { mode: o2, aiSplitCardCount: s2 ?? null } });
  });
  k.displayName = "CardCountUpsellWarning", e.s(["Z", 0, k, "l", 0, w, "b", 0, C, "k", 0, v], 149994);
  var I = e.i(613616), S = e.i(892194);
  let E = e.i(198311).f.create(I.f), T = (0, r.memo)(({ children: e2 }) => {
    let i2 = (0, S.W)("gray.700", "white"), r2 = (0, S.W)("white", "gray.700"), a2 = (0, S.W)("blackAlpha.200", "whiteAlpha.200");
    return (0, t.jsx)(E, { "data-testid": "sticky-bottom-bar", bg: r2, color: i2, py: 3, position: "fixed", zIndex: "10", initial: { opacity: 0, bottom: -10 }, animate: { opacity: 1, bottom: 0 }, exit: { opacity: 0, bottom: 0 }, borderTop: "1px solid", borderColor: a2, px: { base: 3, md: 4 }, direction: "column", align: "center", w: "100%", children: e2 });
  });
  T.displayName = "StickyBottomBar", e.s(["f", 0, T], 491462);
}, 107948, 885685, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(996651), a = e.i(843946), n = e.i(555145), s = e.i(918228), o = e.i(887527), l = e.i(892194), d = e.i(406112), c = e.i(654656), u = e.i(575084), m = e.i(541075), g = e.i(358280), f = e.i(191788), p = e.i(73951), x = e.i(467168), h = e.i(463518), b = e.i(233385);
  e.i(144786);
  var j = e.i(849187), y = e.i(97317), v = e.i(881231), C = e.i(204708), w = e.i(68779), k = e.i(408500), I = e.i(75151), S = e.i(713225), E = e.i(18296), T = e.i(428683), D = e.i(96095), O = e.i(864860), A = e.i(618867), _ = e.i(418755);
  let P = { _groupHover: { color: "purple.600" } }, M = (0, f.memo)(({ icon: e2, colorScheme: i2 = "gray", label: r2, values: a2 = [], children: d2, testId: c2 }) => {
    let u2 = !(0, _.g)(A.P), g2 = (0, l.W)(`${i2}.50`, `${i2}.900`);
    return (0, t.jsx)(S.f, { border: "none", children: ({ isExpanded: l2 }) => (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(k.f, { _focus: { boxShadow: "none", outline: "none" }, py: 2, p: 3, outline: "none", transitionProperty: "common", transitionDuration: "normal", bg: "transparent", _hover: { bg: g2 }, "data-testid": c2, children: (0, t.jsxs)(n.f, { width: "100%", spacing: "3", align: "start", children: [(0, t.jsx)(T.f, { ...P, display: "inline", fontSize: "sm", color: `${i2}.300`, children: (0, t.jsx)(m.f, { icon: e2, fixedWidth: true }) }), (0, t.jsxs)(s.f, { spacing: 0, align: "start", textAlign: "left", children: [(0, t.jsx)(o.f, { ...P, fontWeight: "700", children: r2 }), !l2 && (0, t.jsx)(o.f, { fontSize: "sm", fontWeight: "500", noOfLines: 2, ...P, children: a2.filter(Boolean).join(" \xB7 ") })] }), (0, t.jsx)(O.f, {}), (0, t.jsx)(I.f, { ...P })] }) }), (0, t.jsx)(E.f, { p: 4, pt: 3, pb: 6, children: u2 ? (0, t.jsxs)(s.f, { spacing: 4, pt: 2, align: "start", children: [(0, t.jsx)(D.f, { w: "100%", height: "30px" }), (0, t.jsx)(D.f, { w: "100%", height: "30px" }), (0, t.jsx)(D.f, { w: "100%", height: "30px" })] }) : d2 })] }) });
  });
  M.displayName = "SettingsGroup", e.s(["f", 0, M], 885685);
  var R = e.i(557680), L = e.i(359321);
  let G = (e2) => h.n[e2]?.isAiGenerated === true, N = (0, f.memo)(({ showThemePicker: e2, context: i2 }) => {
    let [r2] = (0, b.i)("imageProvider"), [a2] = (0, b.i)("imageLicense"), [n2] = (0, b.i)("themeId"), { allThemes: s2 } = (0, L.f)(), o2 = (0, f.useMemo)(() => {
      let e3 = s2.find((e4) => e4.id === n2);
      return (e3?.config?.accentBackgrounds?.length ?? 0) > 0;
    }, [s2, n2]), l2 = C.S[r2] || w.f, d2 = h.n[r2]?.label(o2) || l2?.label();
    return (0, t.jsx)(M, { label: (0, t.jsx)(g.O, { id: "1dt6zm" }), colorScheme: "blue", icon: u.t$, values: [d2, "web" === r2 && (0, y.U)(a2)], testId: "visuals-settings-group", children: (0, t.jsx)(F, { themePreviewHeightEm: 6, themePickerColumns: 2, themePickerMaxItems: 4, showThemePicker: e2, context: i2 }) });
  });
  N.displayName = "VisualsSettingsGroup";
  let F = ({ themePreviewHeightEm: e2, imageArtStyleColumns: i2, themePickerColumns: r2, themePickerMaxItems: a2, showThemePicker: n2, context: s2 }) => {
    let { settings: o2, modelFilter: l2 } = (0, R.f)(), [d2] = (0, b.i)("cardContentType");
    (0, b.i)("artStylePreset");
    let [u2, m2] = (0, b.i)("suggestedStyleReferenceKeys"), g2 = "image" === d2, p2 = (0, j.S)("deckStyledImages"), x2 = (0, j.S)("studioModeV2"), h2 = p2 && "aiAnimation" !== o2.provider.value && (!g2 || x2);
    return (0, f.useEffect)(() => {
      h2 && o2.themeStyle?.enabled && o2.themeStyle.onChange(false);
    }, [h2, o2.themeStyle]), (0, t.jsxs)(c.f, { spacing: 4, align: "stretch", children: [n2 && (0, t.jsx)(z, { previewHeightEm: e2, variant: "ghost-bordered", columns: r2, maxItems: a2 }), (0, t.jsx)(v.f, { settings: o2, providerFilter: g2 ? G : void 0, modelFilter: l2, imageArtStyleColumns: i2, context: s2, deckStyledMode: h2 ? { selectedStyleKey: o2.artStyle.styleReferenceKey, onStyleKeyChange: o2.artStyle.onStyleReferenceKeyChange, availableStyleKeys: u2, onAvailableStyleKeysChange: m2 } : void 0 })] });
  }, z = ({ previewHeightEm: e2, variant: c2, columns: f2, maxItems: h2 }) => {
    let [j2, y2] = (0, b.M)(), { isOpen: v2, onOpen: C2, onClose: w2 } = (0, d.f)(), k2 = (0, l.W)("gray.600", "gray.400");
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(r.K, { as: s.f, spacing: 2, children: [(0, t.jsxs)(s.f, { width: "100%", direction: "column", spacing: 0, mb: 1, children: [(0, t.jsxs)(n.f, { justifyContent: "space-between", w: "100%", children: [(0, t.jsx)(a.f, { fontSize: "sm", fontWeight: "semibold", mb: 0, children: (0, t.jsx)(g.O, { id: "FEr96N" }) }), (0, t.jsx)(i.f, { size: "xs", variant: "plain", leftIcon: (0, t.jsx)(m.f, { icon: u.Js, fixedWidth: true }), onClick: C2, children: (0, t.jsx)(g.O, { id: "4m3nxQ" }) })] }), (0, t.jsx)(o.f, { fontSize: "sm", color: k2, children: (0, t.jsx)(g.O, { id: "kuPFtR" }) })] }), (0, t.jsx)(x.f, { variant: c2, themeId: j2 || "", setThemeId: y2, previewHeightEm: e2, compact: true, columns: f2, maxItems: h2 })] }), v2 && (0, t.jsx)(p.ThemePickerModal, { themeId: j2 || "", setThemeId: y2, isOpen: v2, onClose: w2, images: [] })] });
  };
  e.s(["V", 0, F, "o", 0, N], 107948);
}, 37425, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(613616), a = e.i(541075);
  e.i(828525);
  var n = e.i(896620), s = e.i(358280), o = e.i(191788), l = e.i(389928), d = e.i(78387), c = e.i(893134);
  let u = (0, o.memo)(({ onClick: e2, arrowIcon: o2, isBlocked: u2 = false }) => {
    let { canGenerate: m, cantGenerateReason: g } = (0, c.f)(), { hasEnoughCreditsToGenerateDeck: f } = (0, l.k)(), p = (0, l.S)(e2, "generateV2", d.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_V2), x = !m || u2 || !f, h = x && !u2;
    return (0, t.jsx)(t.Fragment, { children: (0, t.jsx)(n.f, { label: f ? g : (0, t.jsx)(s.O, { id: "mTJ1YV" }), isDisabled: !h, children: (0, t.jsx)(r.f, { flex: "1", alignItems: "stretch", alignSelf: "stretch", justifyContent: "stretch", flexDirection: "column", children: (0, t.jsx)(i.f, { variant: "solid", w: "100%", rightIcon: (0, t.jsx)(a.f, { icon: o2 }), onClick: p, isDisabled: x, size: { base: "md", lg: "lg" }, children: (0, t.jsx)(s.O, { id: "xGVfLh" }) }) }) }) });
  });
  u.displayName = "ContinueToThemePickerButton", e.s(["f", 0, u]);
}, 236850, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(613616), a = e.i(620020), n = e.i(575084), s = e.i(541075);
  e.i(828525);
  var o = e.i(896620), l = e.i(408122), d = e.i(191788), c = e.i(690310), u = e.i(389928), m = e.i(297391);
  e.i(734710);
  var g = e.i(78387), f = e.i(497331), p = e.i(973483), x = e.i(893134);
  let h = (0, d.memo)(({ children: e2, onClick: h2, ...b }) => {
    let j = (0, a.f)(), { isGenerating: y, generate: v } = (0, f.u)(), { canGenerate: C, cantGenerateReason: w } = (0, x.f)(), { modelCost: k, cardContentType: I } = (0, p.f)(m.Z.GENERATOR), { creditWarning: S } = (0, c.f)({ modelCost: k, surface: "image" === I ? "studio" : "generator", source: { segmentEvent: g.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_V2, upsellLocation: "generatev2" } }), E = (0, d.useCallback)(async () => {
      if (S?.isBlocking) return void S.cta.onClick?.();
      h2?.();
      try {
        await v();
      } catch (e3) {
        console.error("Error generating doc", e3), j({ title: l.X._({ id: "lVr0qD" }), description: l.X._({ id: "P-gnB7" }), status: "error", duration: 5e3, isClosable: true });
      }
    }, [h2, v, j, S]), T = (0, u.S)(E, "generateV2", g.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_V2), D = S?.isBlocking && !S.cta.onClick ? S.cta.tooltip : w;
    return (0, t.jsx)(o.f, { label: D, isDisabled: C && !D, children: (0, t.jsx)(r.f, { flex: "1", alignSelf: "stretch", alignItems: "stretch", justifyContent: "stretch", flexDirection: "column", children: (0, t.jsx)(i.f, { leftIcon: (0, t.jsx)(s.f, { icon: n.zz }), variant: "solid", isLoading: y, loadingText: l.X._({ id: "NOdFZR" }), isDisabled: y || !C, onClick: T, size: { base: "md", lg: "lg" }, ...b, children: e2 }) }) });
  });
  h.displayName = "GenerateButton", e.s(["f", 0, h]);
}, 529511, 493855, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(613616), a = e.i(555145), n = e.i(918228), s = e.i(618867), o = e.i(400722), l = e.i(842368), d = e.i(418755), c = e.i(78387), u = e.i(25747), m = e.i(497331), g = e.i(96889), f = e.i(887527);
  e.i(828525);
  var p = e.i(896620), x = e.i(358280), h = e.i(191788), b = e.i(969641), j = e.i(335799), y = e.i(344233), v = e.i(721455), C = e.i(148318), w = e.i(182895), k = e.i(704273), I = e.i(259658), S = e.i(935020), E = e.i(892194), T = e.i(406112), D = e.i(524473), O = e.i(541075), A = e.i(408122), _ = e.i(534904), P = e.i(736386), M = e.i(214804);
  e.i(734710);
  var R = e.i(166179);
  let L = (0, h.memo)(({ onIncrement: e2, onDecrement: r2, maxCards: n2, cardCount: o2, ...l2 }) => {
    let c2 = (0, d.g)(s.J), u2 = { boxShadow: "sm", bg: (0, E.W)("white", "elevation.2") };
    return (0, t.jsxs)(j.f, { isAttached: true, flex: "1", ...l2, children: [null != o2 && (0, t.jsx)(y.f, { display: "flex", onClick: r2, icon: (0, t.jsx)(O.f, { icon: D.qw }), "aria-label": "slide" === c2 ? A.X._({ id: "3HHT-U" }) : A.X._({ id: "uXfxoE" }), width: 2, ...u2 }), (0, t.jsx)(b.f, { flex: "1", ...u2, _hover: { color: "inherit" }, cursor: "default", children: (0, t.jsx)(p.f, { label: "slide" === c2 ? (0, t.jsx)(x.O, { id: "4oJA-G" }) : (0, t.jsx)(x.O, { id: "GohFuJ" }), placement: "top", children: (0, t.jsx)(a.f, { spacing: 1, cursor: "help", children: (0, t.jsxs)(f.f, { children: [(0, t.jsx)(i.f, { as: "span", css: { fontVariantNumeric: "tabular-nums" }, children: o2 }), " ", "slide" === c2 ? (0, t.jsx)(x.O, { id: "LyW2tu", values: { 0: o2 ?? 0 } }) : (0, t.jsx)(x.O, { id: "Ig0HTM", values: { 0: o2 ?? 0 } })] }) }) }) }), null != o2 && (0, t.jsx)(y.f, { display: "flex", onClick: e2, icon: (0, t.jsx)(O.f, { icon: D.$E }), "aria-label": "slide" === c2 ? A.X._({ id: "lNISTF" }) : A.X._({ id: "RxFV0G" }), width: 2, isDisabled: o2 >= n2, ...u2 })] });
  });
  L.displayName = "CardCountStepper";
  let G = (0, h.memo)(({ hint: e2, cardCount: i2, maxCards: r2, onChange: n2 }) => {
    let o2 = (0, d.g)(s.J), l2 = (0, d.g)(s.D), { openUpsellModal: u2 } = (0, P.l)(), { getUpgradeForCardCount: m2 } = (0, R.v)({ generator: "legacyGenerators" }), g2 = (0, E.W)("white", "gray.800"), { isOpen: p2, onOpen: j2, onClose: y2 } = (0, T.f)(), A2 = null === i2 ? null : Math.min(i2, r2), { countOptions: L2, upsellOptions: G2 } = (0, h.useMemo)(() => ((e3) => {
      let t2 = Array.from({ length: Math.min(e3, 10) }, (e4, t3) => t3 + 1);
      for (let i3 = 15; i3 <= e3; i3 += 5) t2.push(i3);
      return t2.includes(e3) || t2.push(e3), { countOptions: t2, upsellOptions: [5, 10, 15, 20, 25, 30, 40, 50, 75, 100].filter((t3) => t3 > e3) };
    })(r2), [r2]), N2 = (0, M.f)(p2 && G2.includes(R.a) && m2(R.a)?.product === "plus", "cardCountPicker"), F2 = (0, h.useCallback)((e3) => {
      let t2 = m2(e3);
      t2 && u2({ segmentEvent: c.o.GAMMA_UPSELL_CALLOUT_AI_GENERATE_LONGER, targetFeature: t2.feature, upsellLocation: "aiGenerateLonger", cardCount: true === N2 && "plus" === t2.product ? void 0 : e3, docFormat: l2 });
    }, [m2, u2, l2, N2]);
    return (0, t.jsxs)(v.k, { isLazy: true, isOpen: p2, onOpen: j2, onClose: y2, modifiers: [{ name: "flip", options: { fallbackPlacements: ["bottom", "top", "right-start", "right-end", "right"] } }], children: [(0, t.jsx)(C.f, { size: "sm", boxShadow: "none", minW: "32", textAlign: "left", as: b.f, rightIcon: (0, t.jsx)(O.f, { size: "xs", icon: D.dH }), children: "slide" === o2 ? (0, t.jsx)(x.O, { id: "OnmK_m", values: { 0: A2 ?? 0 } }) : (0, t.jsx)(x.O, { id: "HQ4eFx", values: { 0: A2 ?? 0 } }) }), (0, t.jsx)(S.f, { children: (0, t.jsx)(k.f, { zIndex: "tooltip", maxH: "90vh", overflow: "auto", children: (0, t.jsxs)(I.f, { maxW: "200px", title: e2, onChange: (e3) => {
      let t2 = Number(e3);
      t2 > r2 ? F2(t2) : n2(t2);
    }, value: `${A2}`, children: [L2.map((e3) => (0, t.jsx)(w.f, { value: `${e3}`, children: "slide" === o2 ? (0, t.jsx)(x.O, { id: "_ycI7v", values: { count: e3 } }) : (0, t.jsx)(x.O, { id: "wjhC4s", values: { count: e3 } }) }, e3)), G2.map((e3) => {
      let i3 = m2(e3), n3 = i3?.product === "plus", s2 = true === N2 && n3;
      return !i3 || "pending" === N2 && n3 || s2 && e3 !== R.a ? null : (0, t.jsx)(w.f, { bg: "trueblue.50", border: "1px solid", borderColor: g2, _hover: { bg: "trueblue.50", borderColor: "trueblue.200" }, value: `${e3}`, children: (0, t.jsxs)(a.f, { spacing: "3", children: [(0, t.jsx)(f.f, { w: "100%", children: s2 ? "slide" === o2 ? (0, t.jsx)(x.O, { id: "YT3vVe" }) : (0, t.jsx)(x.O, { id: "MoE8SQ" }) : "slide" === o2 ? (0, t.jsx)(x.O, { id: "_ycI7v", values: { count: e3 } }) : (0, t.jsx)(x.O, { id: "wjhC4s", values: { count: e3 } }) }), e3 > r2 && (0, t.jsx)(_.D, { product: i3.product })] }) }, e3);
    })] }) }) })] });
  });
  G.displayName = "CardCountDropdown", e.s(["B", 0, G, "Q", 0, L], 493855);
  var N = e.i(802312), F = e.i(233385);
  let z = (0, h.memo)(({ ...e2 }) => {
    let i2 = (0, d.g)(s.j), r2 = (0, d.g)(s.J), a2 = (0, d.g)((0, s.z)("aiSplitCardCount")), [o2, l2] = (0, F.i)("numCards"), [c2] = (0, F.i)("editorMode"), { maxCards: u2, maxCardsForMaxPlan: m2 } = (0, R.v)({ generator: "legacyGenerators", isStructuredEditorMode: "structured" === c2, aiSplitCardCount: a2 }), g2 = m2 + N._, b2 = (0, h.useCallback)(() => {
      if (!i2) return;
      let e3 = i2 >= N.P && i2 % N._ == 0 ? N._ : 1;
      l2(Math.min(i2 + e3, g2));
    }, [i2, l2, g2]), j2 = (0, h.useCallback)(() => {
      if (!i2 || 1 === i2) return;
      let e3 = i2 >= N.P + N._ && i2 % N._ == 0 ? N._ : 1;
      l2(Math.max(i2 - e3, 1));
    }, [i2, l2]), y2 = i2 > u2, v2 = Math.min(i2, u2);
    return "structured" === c2 ? (0, t.jsx)(p.f, { label: "slide" === r2 ? (0, t.jsx)(x.O, { id: "17sqlc" }) : (0, t.jsx)(x.O, { id: "iicC-u" }), placement: "top", children: (0, t.jsxs)(n.f, { spacing: { base: 0.5, sm: 2 }, flex: "1", justifyContent: "center", alignItems: "center", direction: { base: "column-reverse", sm: "row" }, children: [(0, t.jsx)(f.f, { cursor: "help", fontSize: y2 ? "xs" : "lg", fontWeight: y2 ? void 0 : "600", textDecoration: y2 ? "line-through" : void 0, color: y2 ? "gray.500" : void 0, css: { textWrap: "nowrap" }, textAlign: "center", children: "slide" === r2 ? (0, t.jsx)(x.O, { id: "RjoPUL", values: { cardCount: i2 } }) : (0, t.jsx)(x.O, { id: "AIG04_", values: { cardCount: i2 } }) }), y2 && (0, t.jsx)(f.f, { fontSize: { base: "md", sm: "lg" }, fontWeight: "600", lineHeight: "1", children: "slide" === r2 ? (0, t.jsx)(x.O, { id: "yEtqsA", values: { adjustedCardCount: v2 } }) : (0, t.jsx)(x.O, { id: "mg_vZD", values: { adjustedCardCount: v2 } }) })] }) }) : (0, t.jsx)(L, { maxCards: g2, cardCount: i2, onIncrement: b2, onDecrement: j2, ...e2 });
  });
  z.displayName = "CardCountSettings";
  var V = e.i(149994), W = e.i(491462), U = e.i(189885);
  e.s(["f", 0, ({ cta: e2 }) => {
    let { themeSelectionMode: f2 } = (0, g.w)(), { isGenerating: p2, promptKey: x2 } = (0, m.u)(), { currentWorkspace: h2 } = (0, u.G)(), b2 = (0, l.v)(h2), j2 = (0, l.M)(b2), y2 = (0, d.g)(s.o);
    if ((0, d.g)(s.a)) return null;
    let v2 = (0, t.jsx)(o.f, { modalId: "ai-credits-modal-generate-v2", variant: "ghost", justify: "flex-end", segmentEvent: c.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_V2, upsellLocation: "credits.generatev2", alignSelf: "center", showForPaidPlans: j2 }), C2 = p2 && "fullPage" !== f2 && "GenerateDeckWithImageRewrite" === x2;
    return (0, t.jsxs)(t.Fragment, { children: [C2 && (0, t.jsx)(i.f, { position: "fixed", top: 0, insetStart: 0, insetEnd: 0, bottom: 0, zIndex: 10, bg: "blackAlpha.300", pointerEvents: "none" }), (0, t.jsxs)(W.f, { children: [C2 && (0, t.jsx)(U.f, {}), (0, t.jsx)(i.f, { position: "absolute", bottom: "100%", insetStart: 0, insetEnd: 0, px: { base: 3, md: 4 }, pb: 2, display: "flex", justifyContent: "center", children: (0, t.jsxs)(n.f, { w: "2xl", maxW: "100%", spacing: 2, children: [(0, t.jsx)(V.k, {}), (0, t.jsx)(V.Z, {}), (0, t.jsx)(V.b, {})] }) }), (0, t.jsxs)(n.f, { w: "100%", direction: { base: "column-reverse", md: "row" }, spacing: { base: 2, md: 4 }, alignItems: "center", children: [(0, t.jsx)(r.f, { flex: "1", children: v2 }), (0, t.jsx)(n.f, { w: "2xl", maxW: "100%", overflow: "hidden", children: (0, t.jsxs)(a.f, { spacing: { base: 2, md: 3 }, opacity: y2 ? 0.75 : 1, pointerEvents: y2 ? "none" : "inherit", cursor: y2 ? "not-allowed" : "default", children: [(0, t.jsx)(z, { size: { base: "md", lg: "lg" } }), (0, t.jsx)(r.f, { flex: "1", alignItems: "stretch", flexDirection: "column", children: e2 })] }) }), (0, t.jsx)(r.f, { flex: "1", display: { base: "none", md: "flex" } })] })] })] });
  }], 529511);
}, 497331, 536429, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(191788);
  e.i(615835);
  var r = e.i(25747), a = e.i(96889), n = e.i(501027), s = e.i(745725), o = e.i(203828), l = e.i(802312), d = e.i(650914), c = e.i(820786), u = e.i(185718), m = e.i(922716), g = e.i(339507), f = e.i(687321), p = e.i(909189), x = e.i(341010);
  e.i(185340);
  var h = e.i(976154), b = e.i(727961), j = e.i(482239);
  e.i(144786);
  var y = e.i(275316), v = e.i(849187), C = e.i(82050), w = e.i(180939), k = e.i(418755);
  e.i(734710);
  var I = e.i(78387), S = e.i(468738), E = e.i(989568), T = e.i(349324), D = e.i(662072), O = e.i(549158), A = e.i(979928);
  e.i(624994);
  var _ = e.i(655650), P = e.i(395478), M = e.i(195305), R = e.i(256266), L = e.i(689130), G = e.i(88543);
  let N = (e2, t2) => {
    let i2 = y.h.get("aiSearchMode");
    return "disabled" !== i2 && "generate" === e2 && ("always" === i2 || "optional" === i2 && t2) ? { search: true, searchInGenerate: y.h.get("aiSearchInGenerate"), searchProvider: y.h.get("aiSearchProvider") } : { search: false };
  };
  e.s(["f", 0, N], 536429);
  var F = e.i(618867), z = e.i(844290), V = e.i(583891), W = e.i(123529), U = e.i(746918), K = e.i(272191), B = e.i(853081), $ = e.i(576897), H = e.i(51355), q = e.i(233385), X = e.i(166179), J = e.i(449166);
  let Q = ({ cardContentType: e2, textAmount: t2, textMode: i2, generationType: r2 }) => "image" === e2 || "code" === e2 ? { promptKey: "GenerateDeckWithLayout" } : y.h.get("generateExtensiveAutoTemplateMapping") && "generate" === r2 && "xl" === t2 && "preserve" !== i2 ? { promptKey: "GenerateDeckFromTemplate" } : { promptKey: y.h.get("generateDeckPrompt") }, Z = (0, i.createContext)(void 0);
  e.s(["C", 0, ({ children: e2 }) => {
    let { onGenerateSuccess: Y } = (0, a.w)(), { user: ee } = (0, r.G)(), { isGenerating: et, generate: ei, promptKey: er } = (({ onSuccess: e3, options: t2 }) => {
      let r2 = (0, S.T)(), { push: a2, query: Z2 } = (0, o.useRouter)();
      Z2.channelId;
      let Y2 = Z2.folderId, ee2 = (0, k.Q)(), et2 = (0, k.g)(T.Q), ei2 = (0, k.g)(C.o), er2 = (0, w.C)(), ea = (() => {
        let { push: e4 } = (0, o.useRouter)(), [t3] = (0, b.gy)(), { generate: r3 } = (0, B.C)("DetermineSiteMetadata", {}), [a3] = (0, b.kc)(), [n2] = (0, b.al)();
        return (0, i.useCallback)(async ({ workspaceId: i2, docId: s2, fileId: o2, generateVars: l2, firstCards: d2 }) => {
          let { data: c2 } = await t3({ variables: { id: o2 } }), u2 = c2?.enablePublishing;
          if (!u2?.site) {
            console.error("[createSiteWithAI] Failed to enable publishing, no site returned"), e4(`/docs/${s2}?source=${x.$}`);
            return;
          }
          let m2 = u2.site;
          try {
            let e5 = d2.map((e6) => e6.raw).join("\n"), { language: t4, topic: s3, input: c3 } = l2, { promise: u3 } = r3({ workspaceId: i2, variables: { topic: s3 || "", input: c3, language: t4, pageHtml: e5 } }), g2 = await u3, { title: f2, subdomain: p2 } = (0, H.n)(g2);
            p2 = (0, K.slugifyLowercase)(p2);
            let x2 = "string" == typeof p2 && p2.length <= 60 && /^[a-z0-9-]+$/.test(p2.toLowerCase()), h2 = [];
            x2 && h2.push(a3({ variables: { input: { siteId: m2.id, name: p2 } } })), f2 && h2.push(n2({ variables: { id: o2, title: f2 } })), await Promise.all(h2);
          } catch (e5) {
            console.error(`(caught) useGenerateSite error: ${e5}`);
          }
          e4((0, $.K)({ docId: s2, params: { source: x.$ } }));
        }, [t3, e4, r3, a3, n2]);
      })(), [en, es] = (0, q.i)("themeId"), [eo] = (0, q.i)("cardContentType"), el = (0, i.useMemo)(() => {
        let { promptKey: e4 } = Q({ cardContentType: eo });
        return e4;
      }, [eo]), { setPageMetadataWithAIAndRedirect: ed } = (0, J.f)(), [ec] = (0, b.ac)(), [eu] = (0, b.jo)(), [em] = (0, b.xV)(), eg = (0, k.g)(F.L), ef = (0, v.S)("streamResumingEnabled"), [ep] = (0, q.E)(), [ex] = (0, q.i)("editorMode"), eh = (0, k.g)((0, F.z)("aiSplitCardCount")), { maxCards: eb } = (0, X.v)({ generator: "legacyGenerators", isStructuredEditorMode: "structured" === ex, aiSplitCardCount: eh }), { addToLocalThemeHistory: ej } = (0, c.e)(), ey = (0, j.f)(b.ia);
      return { generate: (0, i.useCallback)(async () => {
        let i2 = ee2.getState(), o2 = (0, F.P)(i2), c2 = (0, F.F)(i2);
        if (!c2) throw Error("Cannot generate with no docGenerateInputId");
        let b2 = (0, F.E)(ee2.dispatch);
        try {
          let j2, v2, C2 = (0, M.M)(), w2 = (0, M.L)(), k2 = (0, F.s)(i2), S2 = (0, F.k)(i2), T2 = (0, F.r)(i2), K2 = (0, F.K)(i2), B2 = (0, L.B)((0, F.z)("locale")(i2)), $2 = (0, F.z)("textAmount")(i2), H2 = (0, F.z)("audience")(i2), q2 = (0, F.z)("tone")(i2), X2 = (0, F.D)(i2), J2 = (0, F.j)(i2), { imageStyle: Z3, ...en2 } = (0, W.f)(i2), el2 = en2.imageProvider, eg2 = en2.imageModelAutoselect, ex2 = (0, F.z)("styleTemplate")(i2), eh2 = (0, F.z)("textMode")(i2), ev = (0, F.z)("editorMode")(i2), eC = (0, G.G)((0, F.g)(i2), ev), ew = (0, z.s)(eC), ek = "structured" === ev ? (0, z.x)(eC).slice(0, eb).join("\n---\n") : eC, eI = "generate" !== K2, eS = (0, F.z)("searchRequested")(i2), eE = (0, F.z)("themeId")(i2), { search: eT, searchProvider: eD, searchInGenerate: eO } = N(K2, eS), eA = y.h.get("growthSkipThemePickerOnFirstDeck") && "generate" === K2, e_ = (0, O.l)(ei2?.theme?.id), eP = e_ ? ei2?.theme ?? void 0 : void 0, eM = e_ ? void 0 : ei2?.theme?.id ?? void 0, eR = eE || (eA ? (0, n.default)(D.V) : eM);
          eR && ej(eR), !eE && eA && (await es(eR), r2?.track(I.o.SKIPPED_THEME_RANDOM_THEME_PICKED, { themeId: eR || "none" }));
          let eL = eR ? (await ey({ id: eR })).data.theme : eP, eG = eL ? (0, p.t)(eL) : void 0, eN = y.h.get("deckStyledImages") || y.h.get("studioModeV2") && "image" === eo, eF = (0, V.f)({ ...en2, imageModel: ep, styleReferenceKey: eN ? en2.styleReferenceKey : void 0, styledImageModelOverride: y.h.get("deckStyledImages") ? en2.styledImageModelOverride : void 0, theme: eL, cardContentType: eo, generationType: K2 }), { imageModel: ez, artStylePreset: eV, artStylePrompt: eW, styleReferenceKey: eU, styleReferenceImages: eK } = eF, eB = "webpage" === X2 && !ei2?.id && false !== er2, { promptKey: e$ } = Q({ cardContentType: eo, textAmount: $2, textMode: eh2, generationType: K2 }), eH = (({ textMode: e10, cardContentType: t3 }) => "code" === t3 ? "GenerateDeckCodeCards" : "image" === t3 ? y.h.get("studioModeV2") ? "GenerateDeckImageCardsV2" : "GenerateDeckImageCards3" : "preserve" === e10 ? y.h.get("generateDeckPreserveBasePrompt") : y.h.get("generateDeckBasePrompt"))({ textMode: eh2, generationType: K2, format: X2, language: B2.englishName, cardContentType: eo }), { model: eq, reasoningEffort: eX } = (0, U.f)({ numCards: J2, editorMode: ev, textMode: eh2, generationType: K2, promptKey: e$, tokenLength: k2 }), eJ = ex2;
          eJ || "social" !== X2 || (eJ = "social_portrait");
          let eQ = (eJ ? { ...A.$[eJ].docSettings() } : {}) || {};
          ("lg" === $2 || "xl" === $2) && "document" !== X2 && (eQ.fontSize = "sm"), eQ.locale = (0, F.z)("locale")(ee2.getState());
          let eZ = { topic: "generate" === K2 ? S2 : "", additionalInstructions: "generate" === K2 ? T2 : S2, input: ek, language: B2.englishName, numCards: Math.min(J2, eb), maxCards: eb, format: X2, imageOptions: eF.serverImageOptions, textAmount: $2, audience: H2, tone: q2, textMode: eh2, editorMode: ev, imageProvider: el2, search: eO, searchProvider: eD, cardDimensions: eQ.cardDimensions, theme: eG, basePromptKey: eH, blockFlags: (0, z.N)() }, eY = { docFormatKey: X2, imageOptions: eF.transformImageOptions, theme: eL, preserveLayouts: false, cardDimensions: eQ.cardDimensions, promptKey: e$ }, e0 = ei2?.id, { styleReferenceImages: e1, ...e8 } = eY.imageOptions, e5 = { preserveLayouts: eY.preserveLayouts, imageOptions: e1?.length ? eY.imageOptions : e8, cardContentType: eo };
          if (ei2?.id) {
            let e10 = await eu({ variables: { docGenerateInputId: c2, fileId: ei2.id, options: { pageSettings: eQ, aiOptions: e5, schemaVersion: _.f }, path: `/untitled-${(0, s.t)(5)}` } });
            j2 = e10.data?.generatePage;
          } else {
            let e10 = await ec({ variables: { docGenerateInputId: c2, fileId: ei2?.id, options: { themeId: eR || P.f.id, docSettings: eQ, aiOptions: e5, folderId: Y2 || void 0, schemaVersion: _.f } } }), t3 = e10.data?.generateDoc;
            e0 = t3?.file?.id, j2 = t3;
          }
          let e32 = j2?.docGenerateInput.id;
          if (!e32) throw Error("No docGenerateInput.id to use as interactionId");
          if (!j2) throw Error("Could not create doc");
          "image" === eo && ew && em({ variables: { id: j2.id, title: ew, titleEdited: true } }).catch((e10) => {
            console.error("Failed to set title from studio outline:", e10);
          }), (0, l.e)({ artStylePreset: eV, artStylePrompt: eW, styleReferenceKey: eU, styleReferenceImages: eK, imageProvider: el2, imageModelAutoselect: eg2, imageModel: ez }), eU && (0, l.a)(eU);
          let { input: e22, topic: e9, additionalInstructions: e6, ...e4 } = eZ;
          f.f.trackRequestSent(ee2, { interface: "wizard", streaming: true, generatorVersion: d.C.Gen2, interactionId: e32, inputContent: eZ.input, inputMessage: eZ.topic || eZ.additionalInstructions, inputData: { options: { ...eY, theme: eR, imageModelAutoselect: eg2 }, isGenerateV2: true, isAdvancedMode: eI, generationType: K2, ...e4, promptKey: e$, tokenLength: k2, docSettings: eQ, search: eT, searchInGenerate: eO, reasoningEffort: eX, iconProvider: y.h.get("aiIconProvider"), autoOpenBuddyPanelOnGenerate: y.h.get("autoOpenBuddyPanelOnGenerate"), deckStyledImagesEnabled: y.h.get("deckStyledImages"), viewportWidth: window.innerWidth }, docId: j2.id, docGenerationId: o2, docGenerateInputId: e32 });
          let e7 = u.f.start(e32, "generate-deck", { docId: j2.id, workspaceId: C2.id, input: { topic: eZ.topic, numCards: eZ.numCards, generationType: K2, isAdvancedMode: eI, format: X2, editorMode: ev, textMode: eh2, imageProvider: el2, imageOptions: eY.imageOptions, cardDimensions: eQ.cardDimensions, promptKey: e$, basePromptKey: eH, model: eq, docFormatKey: X2, cardContentType: eo } }), { stream: te, cancel: tt } = (0, g.O)({ promptKey: e$, interactionId: e32, variables: { ...eZ, docId: j2.id, model: eq, reasoningEffort: eX }, workspaceId: C2.id }, { streamId: j2.id, streamResumingEnabled: ef, traceparent: e7.traceparent, retries: 3 });
          try {
            v2 = await (0, m.S)({ stream: te, onCancel: tt, interactionId: e32, traceparent: e7.traceparent, options: eY, bufferCards: 1, store: ee2, docId: j2.id }).promise;
          } catch (e10) {
            throw e7.error(e10), e10;
          }
          if (b2(), (0, E.y)({ doc_id: j2.id, source: h.Wg.AiGenerated, extra: "v2", generatorVersion: d.C.Gen2 }), !et2 && eB) {
            if (!e0) {
              console.error("[generateDocFromInput] Cannot enable publishing: no file ID from generateDoc"), a2(`/docs/${j2.id}?source=${x.$}`);
              return;
            }
            await ea({ workspaceId: w2.id, docId: j2.id, fileId: e0, generateVars: eZ, themeId: eR, firstCards: v2.cards });
          } else if (et2) await ed({ docId: j2.id, workspaceId: C2.id, generateVars: eZ, firstCards: v2.cards });
          else {
            let e10 = !!t2?.mobileDocGenerated, i3 = (0, R.r)() && !e10, r3 = "image" === eo ? x.w : x.$;
            a2(`/docs/${j2.id}?source=${r3}${i3 ? "&isFirstMobileDocGeneration=true" : ""}`);
          }
          e3?.();
        } finally {
          b2();
        }
      }, [ee2, eb, et2, ey, ec, eu, Y2, ef, es, r2, ea, ed, em, e3, t2?.mobileDocGenerated, a2, ei2, er2, ep, ej, eo]), isGenerating: eg, promptKey: el };
    })({ onSuccess: Y, options: { mobileDocGenerated: !!ee?.settings?.mobileDocGenerated } });
    return (0, t.jsx)(Z.Provider, { value: { isGenerating: et, generate: ei, promptKey: er }, children: e2 });
  }, "u", 0, () => {
    let e2 = (0, i.useContext)(Z);
    if (!e2) throw Error("useGeneratorButtonContext must be used within a GeneratorButtonProvider");
    return e2;
  }], 497331);
}, 722401, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(191788);
  let r = i.default.createContext({});
  e.s(["Q", 0, ({ children: e2 }) => {
    let a = i.default.useRef(void 0);
    return (0, t.jsx)(r.Provider, { value: { setEditorInstance: (e3) => {
      a.current = e3;
    }, getEditorInstance: () => a.current }, children: e2 });
  }, "l", 0, function() {
    return (0, i.useContext)(r);
  }]);
}, 233385, 498494, 662360, 483880, 88543, (e) => {
  "use strict";
  e.i(795399);
  var t = e.i(132182), i = e.i(191788), r = e.i(96889), a = e.i(722401);
  e.i(185340);
  var n = e.i(727961), s = e.i(75572), o = e.i(418755), l = e.i(305463), d = e.i(35585), c = e.i(84723), u = e.i(981721), m = e.i(755453), g = e.i(8518), f = e.i(154258), p = e.i(399685), x = e.i(676095), h = e.i(952660), b = e.i(936265), j = e.i(383865), y = e.i(520100), v = e.i(388773);
  e.i(601019);
  var C = e.i(539106), w = e.i(13948), k = e.i(241507), I = e.i(950094), S = e.i(639014), E = e.i(516813), T = e.i(53237), D = e.i(457370), O = e.i(391736);
  e.i(988162);
  var A = e.i(391303), _ = e.i(196444), P = e.i(357128), M = e.i(70146), R = e.i(596523);
  let L = /^(---|___|—-)/, G = m.Node.create({ name: "sectionBreak", group: "block", atom: true, selectable: true, draggable: true, parseHTML: () => [{ tag: "hr" }], renderHTML: ({ HTMLAttributes: e2 }) => ["hr", (0, m.mergeAttributes)(e2)], addInputRules() {
    return [(0, R.m)({ find: L, type: this.type })];
  } });
  e.s(["f", 0, G], 498494), e.i(734710);
  var N = e.i(430378), F = e.i(78387), z = e.i(613037), V = e.i(332600), W = e.i(353865), U = e.i(175863), K = e.i(615505);
  let B = new U.x({ props: { decorations: ({ doc: e2 }) => {
    let t2 = [], i2 = 1;
    return e2.descendants((e3, r2) => {
      "card" === e3.type.name && (t2.push(K.G.node(r2, r2 + e3.nodeSize, {}, { number: i2, isSectionCardPluginDecoration: true })), i2++);
    }), 0 == t2.length ? K.q.empty : K.q.create(e2, t2);
  } } });
  e.s(["A", 0, B, "l", 0, (e2) => {
    let t2 = e2.find((e3) => e3.spec.isSectionCardPluginDecoration);
    return t2 ? t2.spec : { number: 0, isSectionCardPluginDecoration: true };
  }], 662360);
  let $ = /^(---|___|—-)$/, H = m.Node.create({ name: "card", content: "block+", selectable: true, draggable: true, isolating: true, parseHTML: () => [{ tag: "section" }], renderHTML: ({ HTMLAttributes: e2 }) => ["section", (0, m.mergeAttributes)(e2), 0], addProseMirrorPlugins: () => [B], addInputRules: () => [new m.InputRule({ find: $, handler: ({ state: e2, range: t2 }) => {
    let { tr: i2 } = e2;
    (0, z.S)({ tr: i2.deleteRange(t2.from, t2.to), dispatch: true }), N.f?.track(F.o.OUTLINE_CARD_ADDED, { source: "keyboard_shortcut" });
  } })], addKeyboardShortcuts() {
    return { Backspace: () => {
      let e2 = this.editor.commands.mergeCardsOnDelete(false);
      return e2 && N.f?.track(F.o.OUTLINE_CARD_MERGED, { source: "keyboard_shortcut" }), e2;
    }, Delete: () => {
      let e2 = this.editor.commands.mergeCardsOnDelete(true);
      return e2 && N.f?.track(F.o.OUTLINE_CARD_MERGED, { source: "keyboard_shortcut" }), e2;
    }, Tab: () => this.editor.commands.selectNextCard(true), "Shift-Tab": () => this.editor.commands.selectNextCard(false) };
  }, addCommands: () => ({ selectNextCard: (e2) => ({ state: t2, dispatch: i2, commands: r2 }) => {
    if (!i2) return true;
    let { selection: a2 } = t2, n2 = (0, m.findParentNode)(W.U)(a2);
    if (!n2 || !a2.empty) return false;
    let s2 = t2.doc.resolve(n2.pos), o2 = s2.index();
    if (e2) {
      if (o2 === s2.parent.childCount - 1) return false;
      r2.selectInsideNodeAtPos(n2.pos + n2.node.nodeSize);
    } else {
      if (0 === o2) return false;
      let e3 = s2.posAtIndex(o2 - 1);
      r2.selectInsideNodeAtPos(e3);
    }
    return true;
  }, mergeCardsOnDelete: (e2) => ({ tr: t2, state: i2, dispatch: r2 }) => {
    if (!r2) return true;
    let { selection: a2 } = i2, n2 = (0, m.findParentNode)(W.U)(a2);
    if (!n2 || !a2.empty) return false;
    try {
      if (!(0, V.V)(a2, e2)) return false;
      return e2 ? (0, V.R)(n2.pos, t2, i2) : (0, V.T)(n2.pos, t2);
    } catch (e3) {
      return console.debug("[CardCommands] mergeCardsOnDelete failed", e3), false;
    }
  }, mergeCardWithCardAbove: (e2) => ({ tr: t2, dispatch: i2 }) => !i2 || (0, V.T)(e2, t2) }) });
  e.s(["f", 0, H], 483880);
  let q = [m.Extension.create({ addCommands: () => ({ selectAllText: C.f }) }), v.Y, w.A, b.P, j.f, S.g, p.D, g.D, y.O, x.j, h.L.configure({ openOnClick: false }), T.S, E.f, D.f, P.o, k.f, v.F, v.I.configure({ color: "var(--chakra-colors-trueblue-200)", width: 3, class: "ProseMirror-dropcursor" }), _.J, M.f, A.f, O.q], X = (e2) => [...q, e2?.hideSectionBreaks ? G.extend({ addInputRules: () => [] }) : G, f.Y.extend({ content: "block+" })], J = [...q, H, f.Y.extend({ content: "card+" })], Q = (e2, t2) => {
    let i2 = (0, m.getSchema)("freeform" === t2 ? X({ hideSectionBreaks: false }) : J);
    return "structured" === t2 && (e2 = e2.split("<hr>").map((e3) => `<section>${e3}</section>`).join("\n")), (0, I.b)(e2, i2);
  };
  e.s(["W", 0, J, "G", 0, (e2, t2) => "freeform" == t2 ? e2.replaceAll("\n---\n", "") : e2, "E", 0, X, "N", 0, Q], 88543);
  var Z = e.i(618867);
  let Y = { deck: "generationPreferredDeckStyle", document: "generationPreferredDocumentStyle", social: "generationPreferredSocialStyle" }, ee = (e2) => {
    let t2 = (0, o.Q)(), r2 = (0, o.t)(), [a2] = (0, n.XU)(), s2 = (0, i.useCallback)(async (e3) => {
      let i2 = (0, Z.P)(t2.getState()), n2 = (0, Z.F)(t2.getState());
      if (!i2 || !n2) return;
      let { format: s3, generationType: o2, ...l3 } = e3, d2 = { format: s3, generationType: o2, ...l3 }, c2 = (0, Z.e)(t2.getState());
      d2.settings && (d2.settings = { ...c2, ...d2.settings });
      let u2 = (0, Z.F)(t2.getState()), m2 = await a2({ variables: { docGenerateInputId: n2, input: d2 } }), g2 = m2.data?.updateDocGenerationDraftInput;
      g2 && g2.draftInput && u2 !== g2.draftInput.id && r2((0, Z.d)(g2));
    }, [r2, t2, a2]), l2 = (0, c.C)(s2, e2?.debounce ?? 0);
    return (0, i.useCallback)((e3, t3 = true) => {
      Object.keys(e3).length > 0 && r2((0, Z.$)(e3)), t3 && l2(e3);
    }, [l2, r2]);
  }, et = (e2, t2) => {
    if ("imageModel" === e2) throw Error("the imageModel generatorSetting must be loaded with useGeneratorAiImageModel");
    return ei(e2, t2);
  }, ei = (e2, t2) => {
    let r2 = ee(t2), a2 = (0, i.useCallback)((t3, i2 = true) => {
      r2({ settings: { [e2]: t3 } }, i2);
    }, [e2, r2]);
    return [(0, o.g)((0, Z.z)(e2)), a2];
  };
  e.s(["G", 0, () => {
    let e2 = (0, o.Q)(), t2 = (0, o.t)(), [r2] = (0, n.XU)();
    return (0, i.useCallback)(async () => {
      let i2 = (0, Z.v)(e2.getState()).id, a2 = await r2({ variables: { docGenerateInputId: i2, input: {} } }), n2 = a2.data?.updateDocGenerationDraftInput;
      n2 && n2.draftInput && i2 !== n2.draftInput.id && t2((0, Z.d)(n2));
    }, [t2, e2, r2]);
  }, "E", 0, (e2) => {
    let [t2, r2] = ei("imageModel", e2), [a2, n2] = (0, s.M)();
    return [(0, s.o)(t2), (0, i.useCallback)((e3) => {
      r2(e3), n2(e3);
    }, [r2, n2])];
  }, "J", 0, () => {
    let e2 = ee(), a2 = (0, o.g)(Z.D), [n2, s2] = et("styleTemplate"), l2 = (0, o.Q)(), c2 = (0, i.useCallback)((i2, r2 = true) => {
      let a3 = (0, d.M)(l2.getState()), n3 = a3?.settings?.[Y[i2]] || t.f[i2];
      e2({ format: i2, settings: { styleTemplate: n3 } }, r2);
    }, [e2, l2]), { webpageOnly: u2, defaultFormat: m2 } = (0, r.w)(), g2 = (0, o.g)(Z.F);
    return (0, i.useEffect)(() => {
      u2 && "webpage" !== a2 && c2("webpage");
    }, [a2, u2, c2, n2, s2]), (0, i.useEffect)(() => {
      m2 && !g2 && c2(m2, false);
    }, [m2, g2]), { format: a2, styleTemplate: n2, setFormat: c2, setStyleTemplate: s2 };
  }, "$", 0, () => {
    let e2 = ee({ debounce: 500 }), t2 = (0, i.useCallback)((t3, i2 = true) => {
      e2({ prompt: t3 }, i2);
    }, [e2]);
    return [(0, o.g)(Z.k), t2];
  }, "i", 0, et, "u", 0, () => {
    let e2 = ee();
    return (0, i.useCallback)((t2) => {
      e2({ settings: t2 });
    }, [e2]);
  }, "p", 0, (e2) => {
    let t2 = ee(e2), { getEditorInstance: r2 } = (0, a.l)();
    return (0, i.useCallback)((e3, i2 = true, a2) => {
      let n2 = r2();
      if (n2 && !n2.isDestroyed) {
        let t3 = n2.editorId === u.f, i3 = Q((0, l.H)(e3), t3 ? "structured" : "freeform").content.toJSON(), r3 = n2.chain().setContent(i3, { emitUpdate: false });
        a2 && r3.focus(a2), r3.run();
      }
      t2({ content: e3 }, i2);
    }, [t2, r2]);
  }, "H", 0, ee, "M", 0, () => {
    let [e2, t2] = ei("themeId"), r2 = (0, o.g)(Z.m), a2 = (0, o.t)();
    return (0, i.useEffect)(() => {
      e2 && r2.length > 0 && !r2.includes(e2) && a2((0, Z.x)([e2, ...r2]));
    }, [e2, r2, a2]), [e2, t2];
  }], 233385);
}, 583513, (e) => {
  "use strict";
  var t = e.i(180939);
  e.s(["N", 0, 1e5, "p", 0, () => {
    let e2 = (0, t.m)("ai_tokens_pro"), i = (0, t.m)("ai_tokens_plus");
    return { maxTokens: e2 || i ? 1e5 : 5e4, canUpgrade: !e2 };
  }]);
}, 893134, (e) => {
  "use strict";
  var t = e.i(408122), i = e.i(418755), r = e.i(618867), a = e.i(583513);
  e.s(["f", 0, () => {
    let { maxTokens: e2 } = (0, a.p)(), n = (0, i.g)((0, r.Y)(e2));
    return void 0 === n ? { canGenerate: true, cantGenerateReason: void 0 } : { canGenerate: false, validationError: n, cantGenerateReason: ((e3, i2) => {
      switch (e3) {
        case "invalid-empty":
          return t.X._({ id: "9IxKHJ" });
        case "invalid-long":
          return t.X._({ id: "ZcJO3k", values: { maxTokens: i2 } });
      }
    })(n, e2) };
  }]);
}, 687321, (e) => {
  "use strict";
  var t = e.i(842368);
  e.i(615835);
  var i = e.i(195305), r = e.i(929508), a = e.i(44850);
  e.s(["f", 0, { trackRequestSent(e2, n) {
    console.log("[AIStream] EVENT: ai.request.sent"), n.product = (0, t.v)((0, i.L)()), (0, r.T)(n);
    let s = performance.now();
    e2.dispatch((0, a.q)({ ...n, startTime: s }));
  }, trackStreamError(e2, t2) {
    e2.dispatch((0, a.s)({ endTime: performance.now(), interactionId: t2.interactionId }));
    let i2 = (0, a.M)(t2.interactionId)(e2.getState());
    if (!i2) return;
    let { startTime: n, ...s } = i2, { errorName: o, errorMessage: l, errorCode: d } = t2, c = { ...s, errorName: o, errorMessage: l, errorCode: d, outputMessage: "", latency: performance.now() - n };
    console.log("[AIStream] EVENT: ai.request.error"), (0, r.J)(c);
  }, trackStreamAbort(e2, t2) {
    let i2 = (0, a.M)(t2.interactionId)(e2.getState());
    if (!i2) return;
    let { startTime: n, ...s } = i2, o = { ...s, abortReason: t2.abortReason, timeToAbort: performance.now() - n };
    console.log("[AIStream] EVENT: ai.request.abort"), (0, r.C)(o);
  }, trackStreamStart(e2, t2) {
    e2.dispatch((0, a.O)(t2));
    let i2 = (0, a.M)(t2.interactionId)(e2.getState());
    if (!i2) return;
    let { startTime: n, ...s } = i2, o = { ...s, timeToStart: performance.now() - n };
    console.log("[AIStream] EVENT: ai.request.streamStart"), (0, r.t)(o);
  }, trackStreamResponse(e2, t2) {
    e2.dispatch((0, a.s)({ endTime: performance.now(), ...t2 }));
    let i2 = (0, a.M)(t2.interactionId)(e2.getState());
    if (!i2) return;
    let { startTime: n, ...s } = i2;
    console.log("[AIStream] EVENT: ai.request.response"), (0, r.P)(s);
  }, trackStreamComplete(e2, t2, i2) {
    let n = (0, a.M)(t2)(e2.getState());
    if (!n) return;
    let { startTime: s, ...o } = n, l = { ...o, timeToComplete: performance.now() - s, ...i2 };
    console.log("[AIStream] EVENT: ai.request.complete"), (0, r._)(l);
  } }]);
}]);
