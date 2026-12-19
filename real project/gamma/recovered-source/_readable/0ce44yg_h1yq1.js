;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "75da3233-77a3-38a6-38fc-4a7020c694d4");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 499240, (e) => {
  "use strict";
  let i = ["deck", "document", "webpage", "social"], t = (e2) => !!e2 && i.includes(e2);
  e.s(["N", 0, t, "w", 0, (e2) => "graphic" === e2 ? "social" : t(e2) ? e2 : "deck"]);
}, 421143, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(613616), r = e.i(191788), n = e.i(418755), a = e.i(957631), s = e.i(359227), o = e.i(583170), l = e.i(256266);
  e.i(905506);
  var d = e.i(45652), c = e.i(428683), u = e.i(969641), m = e.i(654656), g = e.i(707065), f = e.i(575084), p = e.i(541075), h = e.i(182535), x = e.i(358280), j = e.i(198311), b = e.i(501027), y = e.i(921679), v = e.i(497331), w = e.i(618867), C = e.i(48498);
  e.i(734710);
  var I = e.i(78387), k = e.i(468738), S = e.i(772177), D = e.i(219019), T = e.i(701782), E = e.i(550927);
  e.i(188970);
  var O = e.i(869557), P = e.i(188407), _ = e.i(160396), A = e.i(233385), R = e.i(236850), G = e.i(1989);
  let M = j.f.create(c.f), F = (e2) => {
    let { card: t2, theme: n2, ...a2 } = e2, s2 = (0, r.useMemo)(() => {
      if (t2) return (0, h.createDocWithCards)({}, [t2]);
    }, [t2]);
    return (0, i.jsx)(M, { pointerEvents: "none", sx: { "*": { backdropFilter: "none !important", transitionProperty: "background-color, color, border-color, padding, margin, width, maxWidth, fontSize", transitionDuration: ".15s", [`.button .${S.F}`]: { transitionProperty: "none" } }, ".doc-content-wrapper *[data-doc-background-element], .motion-present-mode-bg": { display: "none" }, ".card-wrapper,.card-body,.doc-content-wrapper": { padding: 0, margin: 0, minHeight: "auto" }, "[data-card-body]": { "--card-color-transparent": "var(--card-color)", "--card-background-color": "var(--card-color)", "--card-width": "60rem" }, ".logo": { display: "none" } }, ...a2, children: s2 && n2 && (0, i.jsx)(E.f, { content: s2, initialContent: s2, theme: n2 }) });
  }, L = (e2) => {
    e2 && requestAnimationFrame(() => document.querySelector(`[data-theme-id="${e2}"]`)?.scrollIntoView({ behavior: "smooth" }));
  }, z = ({ images: e2 }) => {
    let a2 = (0, n.t)(), o2 = (0, n.g)(s.L), d2 = (0, n.g)(s.C), c2 = (0, k.T)(), h2 = (0, O.f)(), [j2, S2] = (0, A.i)("themeId"), E2 = (0, n.g)(w.K), M2 = (0, r.useCallback)((e3) => {
      S2(e3), c2?.track(I.o.AI_DOC_CREATION_THEME_CLICKED, { themeId: e3 || "none", device: (0, l.R)(), generationType: E2 });
    }, [c2, S2, E2]), z2 = o2.find((e3) => j2 === e3.id);
    (0, r.useEffect)(() => {
      if (j2 || !o2?.length) return;
      a2((0, s.n)({ activeView: "standard" }));
      let e3 = (0, b.default)(d2), i2 = h2?.defaultThemeId || e3?.id;
      i2 && (S2(i2), L(i2));
    }, [a2, j2, d2, o2, S2, h2?.defaultThemeId]);
    let V2 = (0, r.useMemo)(() => {
      var i2, t2;
      let r2, n2;
      return (i2 = (0, y.default)((0, C.f)()), t2 = (0, y.default)(e2), r2 = 0, Object.assign({}, i2, { content: (n2 = (e3) => e3.content?.map((e4) => {
        let i3 = { ...e4, attrs: { ...e4.attrs } };
        if ("image" === e4.type) {
          let e5 = t2.shift();
          e5 && (i3.attrs.src = e5.imageUrl, i3.attrs.tempUrl = e5.imageUrl);
        }
        if ("cardAccentLayoutItem" === e4.type && e4.attrs?.background?.image?.src) {
          let e5 = z2?.config?.accentBackgrounds?.[r2];
          e5 && (r2++, i3.attrs.background = e5);
        }
        if ("smartLayoutCell" === e4.type && e4.attrs?.image?.src === "custom") {
          let e5 = t2.shift();
          e5 && (i3.attrs.image.src = e5.imageUrl, i3.attrs.image.tempUrl = e5.imageUrl);
        }
        return e4.content && (i3.content = n2(i3)), i3;
      }))(i2) })).content[0].content || [];
    }, [z2, e2]), W2 = (0, r.useCallback)(() => {
      if (!o2) return;
      let e3 = (0, b.default)(o2);
      e3 && (S2(e3.id), e3?.workspaceId ? a2((0, s.n)({ activeView: "custom" })) : a2((0, s.n)({ activeView: "standard" })), L(e3?.id));
    }, [a2, S2, o2]), N2 = (0, P.Z)({ base: 0, "4xl": 300 }) || 0, K2 = (0, P.Z)({ base: 600, xl: 250, "4xl": 0 }) || 0, $2 = (0, P.Z)({ base: 0, xl: 1 }) || 0, B2 = (0, P.Z)({ base: 0.5, lg: 0.6, xl: 0.7, "2xl": 0.85, "3xl": 1, "4xl": 1.125 });
    return (0, r.useEffect)(function() {
      o2 && 0 !== o2.length && Promise.all(o2.map((e3) => {
        e3.config.accentBackgrounds?.[0]?.image?.src && (0, _.S)(e3.config.accentBackgrounds?.[0].image?.src), e3.config.accentBackgrounds?.[1]?.image?.src && (0, _.S)(e3.config.accentBackgrounds?.[1].image?.src);
      }));
    }, [o2]), (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(G.f, { theme: z2 }), (0, i.jsxs)(t.f, { zIndex: 1, py: 0, px: 6, "data-theme-desktop-root": true, position: "relative", children: [(0, i.jsx)(g.B, { styles: { html: { overflowX: "hidden", overflowY: "auto" } } }), (0, i.jsxs)(t.f, { direction: "column", pos: "relative", flex: 1, h: "100%", transform: `scale(${B2})`, justifyContent: "center", alignItems: "center", ms: [40, 35, 30, 20, 0], "data-id": "theme-picker-desktop-cards", children: [(0, i.jsx)(F, { pos: "absolute", theme: z2, card: V2[2], initial: { opacity: 0 }, animate: { opacity: 1, translateX: 0, transition: { opacity: { duration: 0.5, delay: 0, ease: "easeOut" }, default: { duration: 2, ease: "easeOut" } } }, zIndex: 1 }), (0, i.jsx)(F, { pos: "absolute", theme: z2, card: V2[0], initial: { translateX: 0, opacity: 0 }, animate: { translateX: N2, translateY: K2, rotate: -$2, opacity: 1, transition: { default: { duration: 2, delay: 0.5, ease: "easeOut" } } } }), (0, i.jsx)(F, { pos: "absolute", theme: z2, card: V2[1], initial: { translateX: 0, opacity: 0 }, transformOrigin: "center", animate: { translateX: -N2, translateY: -K2, rotate: $2, opacity: 1, transition: { default: { duration: 2, delay: 0.5, ease: "easeOut" } } } })] }), (0, i.jsxs)(t.f, { w: "420px", p: 6, direction: "column", justifyContent: "center", bg: "whiteAlpha.900", borderRadius: "lg", h: "calc(100vh - var(--chakra-sizes-20))", minH: "700px", mb: 4, shadow: "md", pos: "relative", position: "sticky", mt: 6, children: [(0, i.jsx)(T.f, { title: (0, i.jsx)(x.O, { id: "cQGp8b" }), description: (0, i.jsxs)(m.f, { w: "100%", align: "center", justify: "center", children: [(0, i.jsx)(v.C, { children: (0, i.jsx)(R.f, { w: "100%", children: (0, i.jsx)(x.O, { id: "ziAjHi" }) }) }), (0, i.jsx)(u.f, { w: "100%", leftIcon: (0, i.jsx)(p.f, { icon: f.tK, color: "var(--chakra-colors-trueblue-800)" }), size: "md", onClick: W2, children: (0, i.jsx)(x.O, { id: "B8w15Q" }) })] }), stackProps: { pb: 4 }, currentTheme: z2, showCreateButtons: false }), (0, i.jsx)(D.d, { shouldScrollToCurrent: true, currentTheme: z2, setTheme: (e3) => {
      M2(e3?.id);
    }, flexProps: { overflowY: "auto", mx: -6, px: 3 }, disableEditing: true })] })] })] });
  };
  var V = e.i(335799), W = e.i(676828), N = e.i(555145), K = e.i(918228), $ = e.i(887527), B = e.i(524473), H = e.i(422276), U = e.i(856901);
  e.i(185340);
  var X = e.i(727961), q = e.i(470645), J = e.i(271047);
  e.i(841711);
  var Q = e.i(64730), Z = e.i(85547), Y = e.i(397068), ee = e.i(700652), ei = e.i(672887), et = e.i(97660), er = e.i(572383);
  let en = (0, r.memo)(({ theme: e2, isSelected: r2 = false }) => {
    let n2 = (0, Y.N)(e2), a2 = (0, Q.f)(e2), s2 = (0, er.h)(e2), o2 = (0, ei.f)(e2, false), l2 = (0, Y.u)(n2, a2, _.Q), { inViewport: d2, ref: u2 } = (0, ee.f)({ dimensions: { width: 350, height: 220 } });
    return false === d2 ? (0, i.jsx)(c.f, { ref: u2, "data-placeholder": true, "data-theme-mobile-preview": e2.id, w: "100%", children: (0, i.jsx)(t.f, { w: "calc(100vw - 5rem)", minH: "10em", sx: { "scroll-snap-align": "center" }, color: "transparent", bg: "whiteAlpha.100", children: e2.name }) }) : (0, i.jsx)(c.f, { css: s2, sx: o2, ref: u2, w: "100%", "data-theme-mobile-preview": e2.id, children: (0, i.jsxs)(t.f, { flexDir: "column", w: "calc(100vw - 5rem)", sx: { "scroll-snap-align": "center" }, borderRadius: "lg", shadow: r2 ? "outline" : "xl", overflow: "hidden", transitionProperty: "common", transitionDuration: "normal", transitionTimingFunction: "ease-out", pos: "relative", ...l2, children: [(0, i.jsx)(J.U, { theme: e2 }), (0, i.jsx)(c.f, { sx: et.P, borderRadius: "base", className: `${Z.P} ${a2 ? "is-dark" : ""}`, color: a2 ? "white" : "gray.800", flex: 1, pointerEvents: "none", children: (0, i.jsxs)(K.f, { p: 6, children: [(0, i.jsx)($.f, { className: "block-title", noOfLines: 1, wordBreak: "break-all", mt: "0 !important", mb: "var(--chakra-space-2) !important", children: (0, i.jsx)($.f, { as: "span", className: (0, q.f)("title", S.F), fontSize: "1.8em !important", paddingBottom: "0 !important", children: e2.name }) }), (0, i.jsxs)($.f, { fontSize: "sm", noOfLines: [4, 6], className: "block block-paragraph", my: "0 !important", children: ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi dapibus iaculis sagittis.", " ", (0, i.jsxs)($.f, { as: "a", className: "link", children: [" ", "Fusce pellentesque quam tortor,"] }), " ", "sit amet vulputate ligula sollicitudin nec. Etiam consectetur leo sed elit euismod, eget suscipit purus ullamcorper. Etiam id viverra purus. Nulla hendrerit sapien eget dui egestas posuere. Cras tristique condimentum tristique. Sed pellentesque felis sed justo ullamcorper molestie. Vestibulum et condimentum nibh, non pellentesque nisi."] })] }) })] }) });
  });
  en.displayName = "ThemePreviewThumbnailMobile", e.i(615835);
  var ea = e.i(25747);
  let es = () => {
    let e2 = (0, r.useRef)(false), a2 = (0, n.g)(s.X), o2 = (0, n.g)(s.C), d2 = (0, k.T)(), m2 = (0, n.g)(w.K), [f2, h2] = (0, A.i)("themeId", { debounce: 500 }), [j2, y2] = (0, r.useState)(() => a2.find((e3) => e3.id === f2)), C2 = (0, H.p)(), { currentWorkspace: S2 } = (0, ea.G)(), { data: D2 } = (0, X.wT)({ variables: { id: S2?.id }, skip: !S2?.id }), T2 = D2?.workspace, E2 = (0, n.g)(s.x), O2 = (0, n.g)(s.S), P2 = j2 ? (0, Q.f)(j2) : void 0;
    (0, r.useEffect)(() => {
      if (f2 || !o2?.length || e2.current) return;
      let i2 = (0, b.default)(o2), t2 = a2.find((e3) => e3.id === T2?.defaultThemeId) || i2;
      t2 && (C2((0, s.n)({ activeView: "standard" })), y2(t2), document.querySelector(`[data-theme-mobile-preview="${t2.id}"]`)?.scrollIntoView(), e2.current = true);
    }, [C2, o2, f2, a2, T2?.defaultThemeId]), (0, r.useEffect)(() => {
      !e2.current && f2 && j2 && (j2.workspaceId ? C2((0, s.n)({ activeView: "custom" })) : C2((0, s.n)({ activeView: "standard" })), document.querySelector(`[data-theme-mobile-preview="${j2.id}"]`)?.scrollIntoView(), e2.current = true);
    }, [C2, j2, f2]);
    let _2 = (0, r.useCallback)((e3) => {
      if (!(e3.target instanceof HTMLElement)) return;
      let { scrollLeft: i2, scrollWidth: t2, clientWidth: r2 } = e3.target, n2 = Math.round(i2 / (t2 - r2) * (a2.length - 1)), s2 = a2[n2];
      s2?.id !== j2?.id && y2(s2);
    }, [a2, j2?.id, y2]), M2 = (0, r.useCallback)(() => {
      j2?.id && (h2(j2.id), d2?.track(I.o.AI_DOC_CREATION_THEME_CLICKED, { themeId: j2.id, device: (0, l.R)(), generationType: m2 }));
    }, [d2, m2, j2?.id, h2]);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(G.f, { theme: j2 }), (0, i.jsxs)(K.f, { spacing: 0, h: "100%", w: "100%", children: [(0, i.jsx)(g.B, { styles: { html: { height: "100%" }, body: { height: "100%" } } }), (0, i.jsxs)(K.f, { spacing: 0, mx: "auto", zIndex: 1, px: 6, pt: 20, w: "100%", children: [(0, i.jsxs)(K.f, { align: "center", spacing: 1, children: [(0, i.jsx)(W.f, { letterSpacing: "-0.04em", fontWeight: "700", color: P2 ? "#FFFFFF" : "#0a1629", w: "100%", size: "2xl", transitionProperty: "common", transitionDuration: "normal", children: (0, i.jsx)(x.O, { id: "cQGp8b" }) }), (0, i.jsx)($.f, { fontSize: "lg", color: P2 ? "#FFFFFF" : "#0a1629", letterSpacing: "-0.04em", transitionProperty: "common", transitionDuration: "normal", children: (0, i.jsx)(x.O, { id: "950yV9" }) })] }), E2 && (0, i.jsxs)(V.f, { variant: "ghost", size: "sm", borderRadius: "full", w: "100%", pt: 2, justifyContent: "center", children: [(0, i.jsx)(u.f, { borderRadius: "full", leftIcon: (0, i.jsx)(p.f, { icon: B.$D, fixedWidth: true }), "data-theme-picker-active-view-button": "custom", colorScheme: "custom" === O2 ? void 0 : "gray", bg: "custom" === O2 ? "blue.100" : "gray.50", onClick: () => C2((0, s.n)({ activeView: "custom" })), children: (0, i.jsx)(x.O, { id: "8Tg_JR" }) }), (0, i.jsx)(u.f, { borderRadius: "full", leftIcon: (0, i.jsx)(c.f, { w: 3.5, children: (0, i.jsx)(U.f, {}) }), "data-theme-picker-active-view-button": "standard", colorScheme: "standard" === O2 ? void 0 : "gray", bg: "standard" === O2 ? "blue.100" : "gray.50", onClick: () => C2((0, s.n)({ activeView: "standard" })), children: (0, i.jsx)(x.O, { id: "TJBHlP" }) })] })] }), (0, i.jsx)(t.f, { zIndex: 1, pos: "relative", overflow: "auto", py: 8, mx: -4, sx: { "scroll-snap-type": "x mandatory" }, onScroll: _2, children: (0, i.jsx)(N.f, { flex: 1, spacing: 6, px: 12, pt: 1, children: a2.map((e3) => (0, i.jsx)(en, { isSelected: e3.id === j2?.id, theme: e3 }, e3.id)) }) }), (0, i.jsx)(t.f, { px: 6, py: 4, mb: 2, justify: "center", zIndex: 9, w: "100%", children: (0, i.jsx)(v.C, { children: (0, i.jsx)(R.f, { size: "lg", w: "100%", onClick: M2, children: (0, i.jsx)(x.O, { id: "ziAjHi" }) }) }) })] })] });
  }, eo = (0, r.memo)(({ images: e2 = [] }) => {
    (0, a.f)();
    let r2 = (0, n.g)(s.L);
    return (0, d.Q)() && r2?.length ? (0, i.jsxs)(t.f, { direction: "column", justifyContent: "flex-start", flex: 1, w: "100%", h: "100%", children: [(0, i.jsx)(o.f, {}), (0, l.r)() ? (0, i.jsx)(es, {}) : (0, i.jsx)(z, { images: e2 })] }) : null;
  });
  eo.displayName = "ThemeStep", e.s(["f", 0, eo], 421143);
}, 544290, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), r = e.i(996651), n = e.i(843946), a = e.i(641099), s = e.i(428683), o = e.i(613616), l = e.i(918228), d = e.i(887527), c = e.i(892194);
  e.i(828525);
  var u = e.i(896620), m = e.i(358280), g = e.i(607663), f = e.i(334784), p = e.i(233385);
  let h = "24px", x = { sm: { lines: 3, columns: 1 }, md: { lines: 4, columns: 1 }, lg: { lines: 8, columns: 2 }, xl: { lines: 15, columns: 3 } }, j = ({ isSelected: e2, delay: t2, isLastLine: r2 = false }) => {
    let n2 = (0, c.W)("gray.300", "gray.500");
    return (0, i.jsx)(s.f, { h: "2px", w: r2 ? "60%" : "100%", bg: e2 ? "blue.600" : n2, borderRadius: "sm", transitionProperty: "transform, background-color", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: e2 ? `${t2}ms` : "0ms" });
  }, b = ({ lineCount: e2, startDelay: t2, isSelected: r2, isLastColumn: n2 = false }) => (0, i.jsx)(l.f, { spacing: "2px", flex: 1, justifyContent: "flex-start", h: "100%", children: Array.from({ length: e2 }).map((a2, s2) => (0, i.jsx)(j, { isSelected: r2, delay: t2 + 35 * s2, isLastLine: n2 && s2 === e2 - 1 }, s2)) }), y = ({ textAmount: e2, isSelected: t2 }) => {
    let { lines: r2, columns: n2 } = x[e2];
    if (1 === n2) return (0, i.jsx)(l.f, { spacing: "2px", h, w: "100%", justify: "flex-start", align: "flex-start", children: Array.from({ length: r2 }).map((e3, n3) => (0, i.jsx)(j, { isSelected: t2, delay: 35 * n3, isLastLine: n3 === r2 - 1 }, n3)) });
    let a2 = Math.ceil(r2 / n2), s2 = r2 - (n2 - 1) * a2;
    return (0, i.jsx)(o.f, { h, w: "100%", justify: "flex-start", align: "flex-start", gap: "4px", children: Array.from({ length: n2 }).map((e3, r3) => {
      let o2 = r3 === n2 - 1;
      return (0, i.jsx)(b, { lineCount: o2 ? s2 : a2, startDelay: r3 * a2 * 35, isSelected: t2, isLastColumn: o2 }, r3);
    }) });
  }, v = ({ textAmount: e2, isSelected: t2 }) => {
    let r2 = (0, c.W)("gray.200", "gray.600"), n2 = (0, c.W)("gray.300", "gray.500"), a2 = t2 ? "trueblue.400" : r2, d2 = t2 ? "blue.600" : n2;
    return "sm" === e2 ? (0, i.jsx)(o.f, { h, w: "100%", align: "center", justify: "center", children: (0, i.jsx)(s.f, { h: "100%", w: "100%", bg: a2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: "0ms" }) }) : "md" === e2 ? (0, i.jsxs)(l.f, { h, w: "100%", spacing: "2px", children: [(0, i.jsx)(s.f, { flex: 1, bg: a2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: "0ms" }), (0, i.jsx)(s.f, { h: "2px", w: "40%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: t2 ? "140ms" : "0ms" })] }) : "lg" === e2 ? (0, i.jsxs)(o.f, { h, w: "100%", align: "stretch", gap: "4px", children: [(0, i.jsx)(s.f, { flex: "0 0 40%", bg: a2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: "0ms" }), (0, i.jsxs)(l.f, { flex: 1, spacing: "2px", justifyContent: "flex-start", children: [(0, i.jsx)(s.f, { h: "2px", w: "85%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: t2 ? "70ms" : "0ms" }), (0, i.jsx)(s.f, { h: "2px", w: "80%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: t2 ? "105ms" : "0ms" }), (0, i.jsx)(s.f, { h: "2px", w: "70%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: t2 ? "140ms" : "0ms" })] })] }) : (0, i.jsxs)(o.f, { h, w: "100%", align: "stretch", gap: "4px", children: [(0, i.jsx)(s.f, { flex: "0 0 28%", bg: a2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: t2 ? "210ms" : "0ms" }), (0, i.jsxs)(l.f, { flex: 1, spacing: "2px", justifyContent: "flex-start", children: [(0, i.jsx)(s.f, { h: "2px", w: "95%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: t2 ? "35ms" : "0ms" }), (0, i.jsx)(s.f, { h: "2px", w: "92%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: t2 ? "70ms" : "0ms" }), (0, i.jsx)(s.f, { h: "2px", w: "96%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: t2 ? "105ms" : "0ms" }), (0, i.jsx)(s.f, { h: "2px", w: "90%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: t2 ? "140ms" : "0ms" }), (0, i.jsx)(s.f, { h: "2px", w: "94%", bg: d2, borderRadius: "sm", transitionProperty: "transform, background-color, opacity", transitionDuration: "250ms", transitionTimingFunction: "ease", transitionDelay: t2 ? "175ms" : "0ms" })] })] });
  }, w = ({ textAmount: e2, isSelected: r2 = false, onClick: n2 = () => {
  } }) => {
    let [a2] = (0, p.i)("cardContentType"), s2 = "image" === a2, o2 = (s2 ? (0, f.J)() : (0, f.D)())[e2], m2 = (0, c.W)("gray.200", "gray.600"), g2 = (0, c.W)("gray.800", "gray.100"), h2 = (0, c.W)("blue.50", "blue.900"), x2 = (0, c.W)("trueblue.700", "blue.200"), j2 = (0, c.W)("trueblue.50", "trueblue.900");
    return (0, i.jsx)(u.f, { label: o2.description(), placement: "top", children: (0, i.jsxs)(l.f, { as: t.f, h: "auto", textShadow: "none", variant: "plain", p: 3, spacing: 2, w: "100%", cursor: "pointer", textAlign: "center", transition: "all 300ms ease", border: "1px solid", bg: r2 ? h2 : void 0, borderRadius: "md", boxShadow: "sm", borderColor: r2 ? "blue.600" : m2, color: r2 ? x2 : g2, onClick: n2, _hover: { bg: j2, borderColor: "trueblue.400" }, position: "relative", children: [(0, i.jsx)(l.f, { spacing: 1, w: "80%", maxW: "100px", children: s2 ? (0, i.jsx)(v, { textAmount: e2, isSelected: r2 }) : (0, i.jsx)(y, { textAmount: e2, isSelected: r2 }) }), (0, i.jsx)(d.f, { fontSize: "sm", fontWeight: "medium", children: o2.label() })] }) });
  };
  e.s(["f", 0, ({ columns: e2 = { base: 2, lg: 4 }, labelText: t2 }) => {
    let [s2] = (0, p.i)("cardContentType"), o2 = "image" === s2, [l2, d2] = (0, p.i)("textAmount"), c2 = (0, g.f)(o2 ? f.J : f.D);
    return (0, i.jsxs)(r.K, { children: [!o2 && (0, i.jsx)(n.f, { fontSize: "sm", fontWeight: "semibold", children: t2 ?? (0, i.jsx)(m.O, { id: "pi-Tez" }) }), (0, i.jsx)(a.f, { columns: e2, spacing: 2, children: Object.keys(c2).map((e3) => (0, i.jsx)(w, { textAmount: e3, isSelected: l2 === e3, onClick: () => d2(e3) }, e3)) })] });
  }]);
}, 107948, 885685, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), r = e.i(996651), n = e.i(843946), a = e.i(555145), s = e.i(918228), o = e.i(887527), l = e.i(892194), d = e.i(406112), c = e.i(654656), u = e.i(575084), m = e.i(541075), g = e.i(358280), f = e.i(191788), p = e.i(73951), h = e.i(467168), x = e.i(463518), j = e.i(233385);
  e.i(144786);
  var b = e.i(849187), y = e.i(97317), v = e.i(881231), w = e.i(204708), C = e.i(68779), I = e.i(408500), k = e.i(75151), S = e.i(713225), D = e.i(18296), T = e.i(428683), E = e.i(96095), O = e.i(864860), P = e.i(618867), _ = e.i(418755);
  let A = { _groupHover: { color: "purple.600" } }, R = (0, f.memo)(({ icon: e2, colorScheme: t2 = "gray", label: r2, values: n2 = [], children: d2, testId: c2 }) => {
    let u2 = !(0, _.g)(P.P), g2 = (0, l.W)(`${t2}.50`, `${t2}.900`);
    return (0, i.jsx)(S.f, { border: "none", children: ({ isExpanded: l2 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(I.f, { _focus: { boxShadow: "none", outline: "none" }, py: 2, p: 3, outline: "none", transitionProperty: "common", transitionDuration: "normal", bg: "transparent", _hover: { bg: g2 }, "data-testid": c2, children: (0, i.jsxs)(a.f, { width: "100%", spacing: "3", align: "start", children: [(0, i.jsx)(T.f, { ...A, display: "inline", fontSize: "sm", color: `${t2}.300`, children: (0, i.jsx)(m.f, { icon: e2, fixedWidth: true }) }), (0, i.jsxs)(s.f, { spacing: 0, align: "start", textAlign: "left", children: [(0, i.jsx)(o.f, { ...A, fontWeight: "700", children: r2 }), !l2 && (0, i.jsx)(o.f, { fontSize: "sm", fontWeight: "500", noOfLines: 2, ...A, children: n2.filter(Boolean).join(" \xB7 ") })] }), (0, i.jsx)(O.f, {}), (0, i.jsx)(k.f, { ...A })] }) }), (0, i.jsx)(D.f, { p: 4, pt: 3, pb: 6, children: u2 ? (0, i.jsxs)(s.f, { spacing: 4, pt: 2, align: "start", children: [(0, i.jsx)(E.f, { w: "100%", height: "30px" }), (0, i.jsx)(E.f, { w: "100%", height: "30px" }), (0, i.jsx)(E.f, { w: "100%", height: "30px" })] }) : d2 })] }) });
  });
  R.displayName = "SettingsGroup", e.s(["f", 0, R], 885685);
  var G = e.i(557680), M = e.i(359321);
  let F = (e2) => x.n[e2]?.isAiGenerated === true, L = (0, f.memo)(({ showThemePicker: e2, context: t2 }) => {
    let [r2] = (0, j.i)("imageProvider"), [n2] = (0, j.i)("imageLicense"), [a2] = (0, j.i)("themeId"), { allThemes: s2 } = (0, M.f)(), o2 = (0, f.useMemo)(() => {
      let e3 = s2.find((e4) => e4.id === a2);
      return (e3?.config?.accentBackgrounds?.length ?? 0) > 0;
    }, [s2, a2]), l2 = w.S[r2] || C.f, d2 = x.n[r2]?.label(o2) || l2?.label();
    return (0, i.jsx)(R, { label: (0, i.jsx)(g.O, { id: "1dt6zm" }), colorScheme: "blue", icon: u.t$, values: [d2, "web" === r2 && (0, y.U)(n2)], testId: "visuals-settings-group", children: (0, i.jsx)(z, { themePreviewHeightEm: 6, themePickerColumns: 2, themePickerMaxItems: 4, showThemePicker: e2, context: t2 }) });
  });
  L.displayName = "VisualsSettingsGroup";
  let z = ({ themePreviewHeightEm: e2, imageArtStyleColumns: t2, themePickerColumns: r2, themePickerMaxItems: n2, showThemePicker: a2, context: s2 }) => {
    let { settings: o2, modelFilter: l2 } = (0, G.f)(), [d2] = (0, j.i)("cardContentType");
    (0, j.i)("artStylePreset");
    let [u2, m2] = (0, j.i)("suggestedStyleReferenceKeys"), g2 = "image" === d2, p2 = (0, b.S)("deckStyledImages"), h2 = (0, b.S)("studioModeV2"), x2 = p2 && "aiAnimation" !== o2.provider.value && (!g2 || h2);
    return (0, f.useEffect)(() => {
      x2 && o2.themeStyle?.enabled && o2.themeStyle.onChange(false);
    }, [x2, o2.themeStyle]), (0, i.jsxs)(c.f, { spacing: 4, align: "stretch", children: [a2 && (0, i.jsx)(V, { previewHeightEm: e2, variant: "ghost-bordered", columns: r2, maxItems: n2 }), (0, i.jsx)(v.f, { settings: o2, providerFilter: g2 ? F : void 0, modelFilter: l2, imageArtStyleColumns: t2, context: s2, deckStyledMode: x2 ? { selectedStyleKey: o2.artStyle.styleReferenceKey, onStyleKeyChange: o2.artStyle.onStyleReferenceKeyChange, availableStyleKeys: u2, onAvailableStyleKeysChange: m2 } : void 0 })] });
  }, V = ({ previewHeightEm: e2, variant: c2, columns: f2, maxItems: x2 }) => {
    let [b2, y2] = (0, j.M)(), { isOpen: v2, onOpen: w2, onClose: C2 } = (0, d.f)(), I2 = (0, l.W)("gray.600", "gray.400");
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(r.K, { as: s.f, spacing: 2, children: [(0, i.jsxs)(s.f, { width: "100%", direction: "column", spacing: 0, mb: 1, children: [(0, i.jsxs)(a.f, { justifyContent: "space-between", w: "100%", children: [(0, i.jsx)(n.f, { fontSize: "sm", fontWeight: "semibold", mb: 0, children: (0, i.jsx)(g.O, { id: "FEr96N" }) }), (0, i.jsx)(t.f, { size: "xs", variant: "plain", leftIcon: (0, i.jsx)(m.f, { icon: u.Js, fixedWidth: true }), onClick: w2, children: (0, i.jsx)(g.O, { id: "4m3nxQ" }) })] }), (0, i.jsx)(o.f, { fontSize: "sm", color: I2, children: (0, i.jsx)(g.O, { id: "kuPFtR" }) })] }), (0, i.jsx)(h.f, { variant: c2, themeId: b2 || "", setThemeId: y2, previewHeightEm: e2, compact: true, columns: f2, maxItems: x2 })] }), v2 && (0, i.jsx)(p.ThemePickerModal, { themeId: b2 || "", setThemeId: y2, isOpen: v2, onClose: C2, images: [] })] });
  };
  e.s(["V", 0, z, "o", 0, L], 107948);
}, 37425, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), r = e.i(613616), n = e.i(541075);
  e.i(828525);
  var a = e.i(896620), s = e.i(358280), o = e.i(191788), l = e.i(389928), d = e.i(78387), c = e.i(893134);
  let u = (0, o.memo)(({ onClick: e2, arrowIcon: o2, isBlocked: u2 = false }) => {
    let { canGenerate: m, cantGenerateReason: g } = (0, c.f)(), { hasEnoughCreditsToGenerateDeck: f } = (0, l.k)(), p = (0, l.S)(e2, "generateV2", d.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_V2), h = !m || u2 || !f, x = h && !u2;
    return (0, i.jsx)(i.Fragment, { children: (0, i.jsx)(a.f, { label: f ? g : (0, i.jsx)(s.O, { id: "mTJ1YV" }), isDisabled: !x, children: (0, i.jsx)(r.f, { flex: "1", alignItems: "stretch", alignSelf: "stretch", justifyContent: "stretch", flexDirection: "column", children: (0, i.jsx)(t.f, { variant: "solid", w: "100%", rightIcon: (0, i.jsx)(n.f, { icon: o2 }), onClick: p, isDisabled: h, size: { base: "md", lg: "lg" }, children: (0, i.jsx)(s.O, { id: "xGVfLh" }) }) }) }) });
  });
  u.displayName = "ContinueToThemePickerButton", e.s(["f", 0, u]);
}, 236850, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), r = e.i(613616), n = e.i(620020), a = e.i(575084), s = e.i(541075);
  e.i(828525);
  var o = e.i(896620), l = e.i(408122), d = e.i(191788), c = e.i(690310), u = e.i(389928), m = e.i(297391);
  e.i(734710);
  var g = e.i(78387), f = e.i(497331), p = e.i(973483), h = e.i(893134);
  let x = (0, d.memo)(({ children: e2, onClick: x2, ...j }) => {
    let b = (0, n.f)(), { isGenerating: y, generate: v } = (0, f.u)(), { canGenerate: w, cantGenerateReason: C } = (0, h.f)(), { modelCost: I, cardContentType: k } = (0, p.f)(m.Z.GENERATOR), { creditWarning: S } = (0, c.f)({ modelCost: I, surface: "image" === k ? "studio" : "generator", source: { segmentEvent: g.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_V2, upsellLocation: "generatev2" } }), D = (0, d.useCallback)(async () => {
      if (S?.isBlocking) return void S.cta.onClick?.();
      x2?.();
      try {
        await v();
      } catch (e3) {
        console.error("Error generating doc", e3), b({ title: l.X._({ id: "lVr0qD" }), description: l.X._({ id: "P-gnB7" }), status: "error", duration: 5e3, isClosable: true });
      }
    }, [x2, v, b, S]), T = (0, u.S)(D, "generateV2", g.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_V2), E = S?.isBlocking && !S.cta.onClick ? S.cta.tooltip : C;
    return (0, i.jsx)(o.f, { label: E, isDisabled: w && !E, children: (0, i.jsx)(r.f, { flex: "1", alignSelf: "stretch", alignItems: "stretch", justifyContent: "stretch", flexDirection: "column", children: (0, i.jsx)(t.f, { leftIcon: (0, i.jsx)(s.f, { icon: a.zz }), variant: "solid", isLoading: y, loadingText: l.X._({ id: "NOdFZR" }), isDisabled: y || !w, onClick: T, size: { base: "md", lg: "lg" }, ...j, children: e2 }) }) });
  });
  x.displayName = "GenerateButton", e.s(["f", 0, x]);
}, 529511, 493855, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(613616), n = e.i(555145), a = e.i(918228), s = e.i(618867), o = e.i(400722), l = e.i(842368), d = e.i(418755), c = e.i(78387), u = e.i(25747), m = e.i(497331), g = e.i(96889), f = e.i(887527);
  e.i(828525);
  var p = e.i(896620), h = e.i(358280), x = e.i(191788), j = e.i(969641), b = e.i(335799), y = e.i(344233), v = e.i(721455), w = e.i(148318), C = e.i(182895), I = e.i(704273), k = e.i(259658), S = e.i(935020), D = e.i(892194), T = e.i(406112), E = e.i(524473), O = e.i(541075), P = e.i(408122), _ = e.i(534904), A = e.i(736386), R = e.i(214804);
  e.i(734710);
  var G = e.i(166179);
  let M = (0, x.memo)(({ onIncrement: e2, onDecrement: r2, maxCards: a2, cardCount: o2, ...l2 }) => {
    let c2 = (0, d.g)(s.J), u2 = { boxShadow: "sm", bg: (0, D.W)("white", "elevation.2") };
    return (0, i.jsxs)(b.f, { isAttached: true, flex: "1", ...l2, children: [null != o2 && (0, i.jsx)(y.f, { display: "flex", onClick: r2, icon: (0, i.jsx)(O.f, { icon: E.qw }), "aria-label": "slide" === c2 ? P.X._({ id: "3HHT-U" }) : P.X._({ id: "uXfxoE" }), width: 2, ...u2 }), (0, i.jsx)(j.f, { flex: "1", ...u2, _hover: { color: "inherit" }, cursor: "default", children: (0, i.jsx)(p.f, { label: "slide" === c2 ? (0, i.jsx)(h.O, { id: "4oJA-G" }) : (0, i.jsx)(h.O, { id: "GohFuJ" }), placement: "top", children: (0, i.jsx)(n.f, { spacing: 1, cursor: "help", children: (0, i.jsxs)(f.f, { children: [(0, i.jsx)(t.f, { as: "span", css: { fontVariantNumeric: "tabular-nums" }, children: o2 }), " ", "slide" === c2 ? (0, i.jsx)(h.O, { id: "LyW2tu", values: { 0: o2 ?? 0 } }) : (0, i.jsx)(h.O, { id: "Ig0HTM", values: { 0: o2 ?? 0 } })] }) }) }) }), null != o2 && (0, i.jsx)(y.f, { display: "flex", onClick: e2, icon: (0, i.jsx)(O.f, { icon: E.$E }), "aria-label": "slide" === c2 ? P.X._({ id: "lNISTF" }) : P.X._({ id: "RxFV0G" }), width: 2, isDisabled: o2 >= a2, ...u2 })] });
  });
  M.displayName = "CardCountStepper";
  let F = (0, x.memo)(({ hint: e2, cardCount: t2, maxCards: r2, onChange: a2 }) => {
    let o2 = (0, d.g)(s.J), l2 = (0, d.g)(s.D), { openUpsellModal: u2 } = (0, A.l)(), { getUpgradeForCardCount: m2 } = (0, G.v)({ generator: "legacyGenerators" }), g2 = (0, D.W)("white", "gray.800"), { isOpen: p2, onOpen: b2, onClose: y2 } = (0, T.f)(), P2 = null === t2 ? null : Math.min(t2, r2), { countOptions: M2, upsellOptions: F2 } = (0, x.useMemo)(() => ((e3) => {
      let i2 = Array.from({ length: Math.min(e3, 10) }, (e4, i3) => i3 + 1);
      for (let t3 = 15; t3 <= e3; t3 += 5) i2.push(t3);
      return i2.includes(e3) || i2.push(e3), { countOptions: i2, upsellOptions: [5, 10, 15, 20, 25, 30, 40, 50, 75, 100].filter((i3) => i3 > e3) };
    })(r2), [r2]), L2 = (0, R.f)(p2 && F2.includes(G.a) && m2(G.a)?.product === "plus", "cardCountPicker"), z2 = (0, x.useCallback)((e3) => {
      let i2 = m2(e3);
      i2 && u2({ segmentEvent: c.o.GAMMA_UPSELL_CALLOUT_AI_GENERATE_LONGER, targetFeature: i2.feature, upsellLocation: "aiGenerateLonger", cardCount: true === L2 && "plus" === i2.product ? void 0 : e3, docFormat: l2 });
    }, [m2, u2, l2, L2]);
    return (0, i.jsxs)(v.k, { isLazy: true, isOpen: p2, onOpen: b2, onClose: y2, modifiers: [{ name: "flip", options: { fallbackPlacements: ["bottom", "top", "right-start", "right-end", "right"] } }], children: [(0, i.jsx)(w.f, { size: "sm", boxShadow: "none", minW: "32", textAlign: "left", as: j.f, rightIcon: (0, i.jsx)(O.f, { size: "xs", icon: E.dH }), children: "slide" === o2 ? (0, i.jsx)(h.O, { id: "OnmK_m", values: { 0: P2 ?? 0 } }) : (0, i.jsx)(h.O, { id: "HQ4eFx", values: { 0: P2 ?? 0 } }) }), (0, i.jsx)(S.f, { children: (0, i.jsx)(I.f, { zIndex: "tooltip", maxH: "90vh", overflow: "auto", children: (0, i.jsxs)(k.f, { maxW: "200px", title: e2, onChange: (e3) => {
      let i2 = Number(e3);
      i2 > r2 ? z2(i2) : a2(i2);
    }, value: `${P2}`, children: [M2.map((e3) => (0, i.jsx)(C.f, { value: `${e3}`, children: "slide" === o2 ? (0, i.jsx)(h.O, { id: "_ycI7v", values: { count: e3 } }) : (0, i.jsx)(h.O, { id: "wjhC4s", values: { count: e3 } }) }, e3)), F2.map((e3) => {
      let t3 = m2(e3), a3 = t3?.product === "plus", s2 = true === L2 && a3;
      return !t3 || "pending" === L2 && a3 || s2 && e3 !== G.a ? null : (0, i.jsx)(C.f, { bg: "trueblue.50", border: "1px solid", borderColor: g2, _hover: { bg: "trueblue.50", borderColor: "trueblue.200" }, value: `${e3}`, children: (0, i.jsxs)(n.f, { spacing: "3", children: [(0, i.jsx)(f.f, { w: "100%", children: s2 ? "slide" === o2 ? (0, i.jsx)(h.O, { id: "YT3vVe" }) : (0, i.jsx)(h.O, { id: "MoE8SQ" }) : "slide" === o2 ? (0, i.jsx)(h.O, { id: "_ycI7v", values: { count: e3 } }) : (0, i.jsx)(h.O, { id: "wjhC4s", values: { count: e3 } }) }), e3 > r2 && (0, i.jsx)(_.D, { product: t3.product })] }) }, e3);
    })] }) }) })] });
  });
  F.displayName = "CardCountDropdown", e.s(["B", 0, F, "Q", 0, M], 493855);
  var L = e.i(802312), z = e.i(233385);
  let V = (0, x.memo)(({ ...e2 }) => {
    let t2 = (0, d.g)(s.j), r2 = (0, d.g)(s.J), n2 = (0, d.g)((0, s.z)("aiSplitCardCount")), [o2, l2] = (0, z.i)("numCards"), [c2] = (0, z.i)("editorMode"), { maxCards: u2, maxCardsForMaxPlan: m2 } = (0, G.v)({ generator: "legacyGenerators", isStructuredEditorMode: "structured" === c2, aiSplitCardCount: n2 }), g2 = m2 + L._, j2 = (0, x.useCallback)(() => {
      if (!t2) return;
      let e3 = t2 >= L.P && t2 % L._ == 0 ? L._ : 1;
      l2(Math.min(t2 + e3, g2));
    }, [t2, l2, g2]), b2 = (0, x.useCallback)(() => {
      if (!t2 || 1 === t2) return;
      let e3 = t2 >= L.P + L._ && t2 % L._ == 0 ? L._ : 1;
      l2(Math.max(t2 - e3, 1));
    }, [t2, l2]), y2 = t2 > u2, v2 = Math.min(t2, u2);
    return "structured" === c2 ? (0, i.jsx)(p.f, { label: "slide" === r2 ? (0, i.jsx)(h.O, { id: "17sqlc" }) : (0, i.jsx)(h.O, { id: "iicC-u" }), placement: "top", children: (0, i.jsxs)(a.f, { spacing: { base: 0.5, sm: 2 }, flex: "1", justifyContent: "center", alignItems: "center", direction: { base: "column-reverse", sm: "row" }, children: [(0, i.jsx)(f.f, { cursor: "help", fontSize: y2 ? "xs" : "lg", fontWeight: y2 ? void 0 : "600", textDecoration: y2 ? "line-through" : void 0, color: y2 ? "gray.500" : void 0, css: { textWrap: "nowrap" }, textAlign: "center", children: "slide" === r2 ? (0, i.jsx)(h.O, { id: "RjoPUL", values: { cardCount: t2 } }) : (0, i.jsx)(h.O, { id: "AIG04_", values: { cardCount: t2 } }) }), y2 && (0, i.jsx)(f.f, { fontSize: { base: "md", sm: "lg" }, fontWeight: "600", lineHeight: "1", children: "slide" === r2 ? (0, i.jsx)(h.O, { id: "yEtqsA", values: { adjustedCardCount: v2 } }) : (0, i.jsx)(h.O, { id: "mg_vZD", values: { adjustedCardCount: v2 } }) })] }) }) : (0, i.jsx)(M, { maxCards: g2, cardCount: t2, onIncrement: j2, onDecrement: b2, ...e2 });
  });
  V.displayName = "CardCountSettings";
  var W = e.i(149994), N = e.i(491462), K = e.i(189885);
  e.s(["f", 0, ({ cta: e2 }) => {
    let { themeSelectionMode: f2 } = (0, g.w)(), { isGenerating: p2, promptKey: h2 } = (0, m.u)(), { currentWorkspace: x2 } = (0, u.G)(), j2 = (0, l.v)(x2), b2 = (0, l.M)(j2), y2 = (0, d.g)(s.o);
    if ((0, d.g)(s.a)) return null;
    let v2 = (0, i.jsx)(o.f, { modalId: "ai-credits-modal-generate-v2", variant: "ghost", justify: "flex-end", segmentEvent: c.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_V2, upsellLocation: "credits.generatev2", alignSelf: "center", showForPaidPlans: b2 }), w2 = p2 && "fullPage" !== f2 && "GenerateDeckWithImageRewrite" === h2;
    return (0, i.jsxs)(i.Fragment, { children: [w2 && (0, i.jsx)(t.f, { position: "fixed", top: 0, insetStart: 0, insetEnd: 0, bottom: 0, zIndex: 10, bg: "blackAlpha.300", pointerEvents: "none" }), (0, i.jsxs)(N.f, { children: [w2 && (0, i.jsx)(K.f, {}), (0, i.jsx)(t.f, { position: "absolute", bottom: "100%", insetStart: 0, insetEnd: 0, px: { base: 3, md: 4 }, pb: 2, display: "flex", justifyContent: "center", children: (0, i.jsxs)(a.f, { w: "2xl", maxW: "100%", spacing: 2, children: [(0, i.jsx)(W.k, {}), (0, i.jsx)(W.Z, {}), (0, i.jsx)(W.b, {})] }) }), (0, i.jsxs)(a.f, { w: "100%", direction: { base: "column-reverse", md: "row" }, spacing: { base: 2, md: 4 }, alignItems: "center", children: [(0, i.jsx)(r.f, { flex: "1", children: v2 }), (0, i.jsx)(a.f, { w: "2xl", maxW: "100%", overflow: "hidden", children: (0, i.jsxs)(n.f, { spacing: { base: 2, md: 3 }, opacity: y2 ? 0.75 : 1, pointerEvents: y2 ? "none" : "inherit", cursor: y2 ? "not-allowed" : "default", children: [(0, i.jsx)(V, { size: { base: "md", lg: "lg" } }), (0, i.jsx)(r.f, { flex: "1", alignItems: "stretch", flexDirection: "column", children: e2 })] }) }), (0, i.jsx)(r.f, { flex: "1", display: { base: "none", md: "flex" } })] })] })] });
  }], 529511);
}, 497331, 536429, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(191788);
  e.i(615835);
  var r = e.i(25747), n = e.i(96889), a = e.i(501027), s = e.i(745725), o = e.i(203828), l = e.i(802312), d = e.i(650914), c = e.i(820786), u = e.i(185718), m = e.i(922716), g = e.i(339507), f = e.i(687321), p = e.i(909189), h = e.i(341010);
  e.i(185340);
  var x = e.i(976154), j = e.i(727961), b = e.i(482239);
  e.i(144786);
  var y = e.i(275316), v = e.i(849187), w = e.i(82050), C = e.i(180939), I = e.i(418755);
  e.i(734710);
  var k = e.i(78387), S = e.i(468738), D = e.i(989568), T = e.i(349324), E = e.i(662072), O = e.i(549158), P = e.i(979928);
  e.i(624994);
  var _ = e.i(655650), A = e.i(395478), R = e.i(195305), G = e.i(256266), M = e.i(689130), F = e.i(88543);
  let L = (e2, i2) => {
    let t2 = y.h.get("aiSearchMode");
    return "disabled" !== t2 && "generate" === e2 && ("always" === t2 || "optional" === t2 && i2) ? { search: true, searchInGenerate: y.h.get("aiSearchInGenerate"), searchProvider: y.h.get("aiSearchProvider") } : { search: false };
  };
  e.s(["f", 0, L], 536429);
  var z = e.i(618867), V = e.i(844290), W = e.i(583891), N = e.i(123529), K = e.i(746918), $ = e.i(272191), B = e.i(853081), H = e.i(576897), U = e.i(51355), X = e.i(233385), q = e.i(166179), J = e.i(449166);
  let Q = ({ cardContentType: e2, textAmount: i2, textMode: t2, generationType: r2 }) => "image" === e2 || "code" === e2 ? { promptKey: "GenerateDeckWithLayout" } : y.h.get("generateExtensiveAutoTemplateMapping") && "generate" === r2 && "xl" === i2 && "preserve" !== t2 ? { promptKey: "GenerateDeckFromTemplate" } : { promptKey: y.h.get("generateDeckPrompt") }, Z = (0, t.createContext)(void 0);
  e.s(["C", 0, ({ children: e2 }) => {
    let { onGenerateSuccess: Y } = (0, n.w)(), { user: ee } = (0, r.G)(), { isGenerating: ei, generate: et, promptKey: er } = (({ onSuccess: e3, options: i2 }) => {
      let r2 = (0, S.T)(), { push: n2, query: Z2 } = (0, o.useRouter)();
      Z2.channelId;
      let Y2 = Z2.folderId, ee2 = (0, I.Q)(), ei2 = (0, I.g)(T.Q), et2 = (0, I.g)(w.o), er2 = (0, C.C)(), en = (() => {
        let { push: e4 } = (0, o.useRouter)(), [i3] = (0, j.gy)(), { generate: r3 } = (0, B.C)("DetermineSiteMetadata", {}), [n3] = (0, j.kc)(), [a2] = (0, j.al)();
        return (0, t.useCallback)(async ({ workspaceId: t2, docId: s2, fileId: o2, generateVars: l2, firstCards: d2 }) => {
          let { data: c2 } = await i3({ variables: { id: o2 } }), u2 = c2?.enablePublishing;
          if (!u2?.site) {
            console.error("[createSiteWithAI] Failed to enable publishing, no site returned"), e4(`/docs/${s2}?source=${h.$}`);
            return;
          }
          let m2 = u2.site;
          try {
            let e5 = d2.map((e6) => e6.raw).join("\n"), { language: i4, topic: s3, input: c3 } = l2, { promise: u3 } = r3({ workspaceId: t2, variables: { topic: s3 || "", input: c3, language: i4, pageHtml: e5 } }), g2 = await u3, { title: f2, subdomain: p2 } = (0, U.n)(g2);
            p2 = (0, $.slugifyLowercase)(p2);
            let h2 = "string" == typeof p2 && p2.length <= 60 && /^[a-z0-9-]+$/.test(p2.toLowerCase()), x2 = [];
            h2 && x2.push(n3({ variables: { input: { siteId: m2.id, name: p2 } } })), f2 && x2.push(a2({ variables: { id: o2, title: f2 } })), await Promise.all(x2);
          } catch (e5) {
            console.error(`(caught) useGenerateSite error: ${e5}`);
          }
          e4((0, H.K)({ docId: s2, params: { source: h.$ } }));
        }, [i3, e4, r3, n3, a2]);
      })(), [ea, es] = (0, X.i)("themeId"), [eo] = (0, X.i)("cardContentType"), el = (0, t.useMemo)(() => {
        let { promptKey: e4 } = Q({ cardContentType: eo });
        return e4;
      }, [eo]), { setPageMetadataWithAIAndRedirect: ed } = (0, J.f)(), [ec] = (0, j.ac)(), [eu] = (0, j.jo)(), [em] = (0, j.xV)(), eg = (0, I.g)(z.L), ef = (0, v.S)("streamResumingEnabled"), [ep] = (0, X.E)(), [eh] = (0, X.i)("editorMode"), ex = (0, I.g)((0, z.z)("aiSplitCardCount")), { maxCards: ej } = (0, q.v)({ generator: "legacyGenerators", isStructuredEditorMode: "structured" === eh, aiSplitCardCount: ex }), { addToLocalThemeHistory: eb } = (0, c.e)(), ey = (0, b.f)(j.ia);
      return { generate: (0, t.useCallback)(async () => {
        let t2 = ee2.getState(), o2 = (0, z.P)(t2), c2 = (0, z.F)(t2);
        if (!c2) throw Error("Cannot generate with no docGenerateInputId");
        let j2 = (0, z.E)(ee2.dispatch);
        try {
          let b2, v2, w2 = (0, R.M)(), C2 = (0, R.L)(), I2 = (0, z.s)(t2), S2 = (0, z.k)(t2), T2 = (0, z.r)(t2), $2 = (0, z.K)(t2), B2 = (0, M.B)((0, z.z)("locale")(t2)), H2 = (0, z.z)("textAmount")(t2), U2 = (0, z.z)("audience")(t2), X2 = (0, z.z)("tone")(t2), q2 = (0, z.D)(t2), J2 = (0, z.j)(t2), { imageStyle: Z3, ...ea2 } = (0, N.f)(t2), el2 = ea2.imageProvider, eg2 = ea2.imageModelAutoselect, eh2 = (0, z.z)("styleTemplate")(t2), ex2 = (0, z.z)("textMode")(t2), ev = (0, z.z)("editorMode")(t2), ew = (0, F.G)((0, z.g)(t2), ev), eC = (0, V.s)(ew), eI = "structured" === ev ? (0, V.x)(ew).slice(0, ej).join("\n---\n") : ew, ek = "generate" !== $2, eS = (0, z.z)("searchRequested")(t2), eD = (0, z.z)("themeId")(t2), { search: eT, searchProvider: eE, searchInGenerate: eO } = L($2, eS), eP = y.h.get("growthSkipThemePickerOnFirstDeck") && "generate" === $2, e_ = (0, O.l)(et2?.theme?.id), eA = e_ ? et2?.theme ?? void 0 : void 0, eR = e_ ? void 0 : et2?.theme?.id ?? void 0, eG = eD || (eP ? (0, a.default)(E.V) : eR);
          eG && eb(eG), !eD && eP && (await es(eG), r2?.track(k.o.SKIPPED_THEME_RANDOM_THEME_PICKED, { themeId: eG || "none" }));
          let eM = eG ? (await ey({ id: eG })).data.theme : eA, eF = eM ? (0, p.t)(eM) : void 0, eL = y.h.get("deckStyledImages") || y.h.get("studioModeV2") && "image" === eo, ez = (0, W.f)({ ...ea2, imageModel: ep, styleReferenceKey: eL ? ea2.styleReferenceKey : void 0, styledImageModelOverride: y.h.get("deckStyledImages") ? ea2.styledImageModelOverride : void 0, theme: eM, cardContentType: eo, generationType: $2 }), { imageModel: eV, artStylePreset: eW, artStylePrompt: eN, styleReferenceKey: eK, styleReferenceImages: e$ } = ez, eB = "webpage" === q2 && !et2?.id && false !== er2, { promptKey: eH } = Q({ cardContentType: eo, textAmount: H2, textMode: ex2, generationType: $2 }), eU = (({ textMode: e10, cardContentType: i3 }) => "code" === i3 ? "GenerateDeckCodeCards" : "image" === i3 ? y.h.get("studioModeV2") ? "GenerateDeckImageCardsV2" : "GenerateDeckImageCards3" : "preserve" === e10 ? y.h.get("generateDeckPreserveBasePrompt") : y.h.get("generateDeckBasePrompt"))({ textMode: ex2, generationType: $2, format: q2, language: B2.englishName, cardContentType: eo }), { model: eX, reasoningEffort: eq } = (0, K.f)({ numCards: J2, editorMode: ev, textMode: ex2, generationType: $2, promptKey: eH, tokenLength: I2 }), eJ = eh2;
          eJ || "social" !== q2 || (eJ = "social_portrait");
          let eQ = (eJ ? { ...P.$[eJ].docSettings() } : {}) || {};
          ("lg" === H2 || "xl" === H2) && "document" !== q2 && (eQ.fontSize = "sm"), eQ.locale = (0, z.z)("locale")(ee2.getState());
          let eZ = { topic: "generate" === $2 ? S2 : "", additionalInstructions: "generate" === $2 ? T2 : S2, input: eI, language: B2.englishName, numCards: Math.min(J2, ej), maxCards: ej, format: q2, imageOptions: ez.serverImageOptions, textAmount: H2, audience: U2, tone: X2, textMode: ex2, editorMode: ev, imageProvider: el2, search: eO, searchProvider: eE, cardDimensions: eQ.cardDimensions, theme: eF, basePromptKey: eU, blockFlags: (0, V.N)() }, eY = { docFormatKey: q2, imageOptions: ez.transformImageOptions, theme: eM, preserveLayouts: false, cardDimensions: eQ.cardDimensions, promptKey: eH }, e0 = et2?.id, { styleReferenceImages: e1, ...e22 } = eY.imageOptions, e8 = { preserveLayouts: eY.preserveLayouts, imageOptions: e1?.length ? eY.imageOptions : e22, cardContentType: eo };
          if (et2?.id) {
            let e10 = await eu({ variables: { docGenerateInputId: c2, fileId: et2.id, options: { pageSettings: eQ, aiOptions: e8, schemaVersion: _.f }, path: `/untitled-${(0, s.t)(5)}` } });
            b2 = e10.data?.generatePage;
          } else {
            let e10 = await ec({ variables: { docGenerateInputId: c2, fileId: et2?.id, options: { themeId: eG || A.f.id, docSettings: eQ, aiOptions: e8, folderId: Y2 || void 0, schemaVersion: _.f } } }), i3 = e10.data?.generateDoc;
            e0 = i3?.file?.id, b2 = i3;
          }
          let e5 = b2?.docGenerateInput.id;
          if (!e5) throw Error("No docGenerateInput.id to use as interactionId");
          if (!b2) throw Error("Could not create doc");
          "image" === eo && eC && em({ variables: { id: b2.id, title: eC, titleEdited: true } }).catch((e10) => {
            console.error("Failed to set title from studio outline:", e10);
          }), (0, l.e)({ artStylePreset: eW, artStylePrompt: eN, styleReferenceKey: eK, styleReferenceImages: e$, imageProvider: el2, imageModelAutoselect: eg2, imageModel: eV }), eK && (0, l.a)(eK);
          let { input: e32, topic: e4, additionalInstructions: e9, ...e6 } = eZ;
          f.f.trackRequestSent(ee2, { interface: "wizard", streaming: true, generatorVersion: d.C.Gen2, interactionId: e5, inputContent: eZ.input, inputMessage: eZ.topic || eZ.additionalInstructions, inputData: { options: { ...eY, theme: eG, imageModelAutoselect: eg2 }, isGenerateV2: true, isAdvancedMode: ek, generationType: $2, ...e6, promptKey: eH, tokenLength: I2, docSettings: eQ, search: eT, searchInGenerate: eO, reasoningEffort: eq, iconProvider: y.h.get("aiIconProvider"), autoOpenBuddyPanelOnGenerate: y.h.get("autoOpenBuddyPanelOnGenerate"), deckStyledImagesEnabled: y.h.get("deckStyledImages"), viewportWidth: window.innerWidth }, docId: b2.id, docGenerationId: o2, docGenerateInputId: e5 });
          let e7 = u.f.start(e5, "generate-deck", { docId: b2.id, workspaceId: w2.id, input: { topic: eZ.topic, numCards: eZ.numCards, generationType: $2, isAdvancedMode: ek, format: q2, editorMode: ev, textMode: ex2, imageProvider: el2, imageOptions: eY.imageOptions, cardDimensions: eQ.cardDimensions, promptKey: eH, basePromptKey: eU, model: eX, docFormatKey: q2, cardContentType: eo } }), { stream: ie, cancel: ii } = (0, g.O)({ promptKey: eH, interactionId: e5, variables: { ...eZ, docId: b2.id, model: eX, reasoningEffort: eq }, workspaceId: w2.id }, { streamId: b2.id, streamResumingEnabled: ef, traceparent: e7.traceparent, retries: 3 });
          try {
            v2 = await (0, m.S)({ stream: ie, onCancel: ii, interactionId: e5, traceparent: e7.traceparent, options: eY, bufferCards: 1, store: ee2, docId: b2.id }).promise;
          } catch (e10) {
            throw e7.error(e10), e10;
          }
          if (j2(), (0, D.y)({ doc_id: b2.id, source: x.Wg.AiGenerated, extra: "v2", generatorVersion: d.C.Gen2 }), !ei2 && eB) {
            if (!e0) {
              console.error("[generateDocFromInput] Cannot enable publishing: no file ID from generateDoc"), n2(`/docs/${b2.id}?source=${h.$}`);
              return;
            }
            await en({ workspaceId: C2.id, docId: b2.id, fileId: e0, generateVars: eZ, themeId: eG, firstCards: v2.cards });
          } else if (ei2) await ed({ docId: b2.id, workspaceId: w2.id, generateVars: eZ, firstCards: v2.cards });
          else {
            let e10 = !!i2?.mobileDocGenerated, t3 = (0, G.r)() && !e10, r3 = "image" === eo ? h.w : h.$;
            n2(`/docs/${b2.id}?source=${r3}${t3 ? "&isFirstMobileDocGeneration=true" : ""}`);
          }
          e3?.();
        } finally {
          j2();
        }
      }, [ee2, ej, ei2, ey, ec, eu, Y2, ef, es, r2, en, ed, em, e3, i2?.mobileDocGenerated, n2, et2, er2, ep, eb, eo]), isGenerating: eg, promptKey: el };
    })({ onSuccess: Y, options: { mobileDocGenerated: !!ee?.settings?.mobileDocGenerated } });
    return (0, i.jsx)(Z.Provider, { value: { isGenerating: ei, generate: et, promptKey: er }, children: e2 });
  }, "u", 0, () => {
    let e2 = (0, t.useContext)(Z);
    if (!e2) throw Error("useGeneratorButtonContext must be used within a GeneratorButtonProvider");
    return e2;
  }], 497331);
}, 893134, (e) => {
  "use strict";
  var i = e.i(408122), t = e.i(418755), r = e.i(618867), n = e.i(583513);
  e.s(["f", 0, () => {
    let { maxTokens: e2 } = (0, n.p)(), a = (0, t.g)((0, r.Y)(e2));
    return void 0 === a ? { canGenerate: true, cantGenerateReason: void 0 } : { canGenerate: false, validationError: a, cantGenerateReason: ((e3, t2) => {
      switch (e3) {
        case "invalid-empty":
          return i.X._({ id: "9IxKHJ" });
        case "invalid-long":
          return i.X._({ id: "ZcJO3k", values: { maxTokens: t2 } });
      }
    })(a, e2) };
  }]);
}]);
