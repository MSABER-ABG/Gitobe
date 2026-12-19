;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "4f57e715-14e8-8f38-e9af-d702bbe85137");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 867577, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(191788);
  e.i(58124);
  var r = e.i(865594), o = e.i(350807), s = e.i(849187), n = e.i(613616), l = e.i(935020);
  e.i(828525);
  var a = e.i(876533), d = e.i(248606), c = e.i(283591), h = e.i(428624), f = e.i(872894), u = e.i(402818), x = e.i(918228), p = e.i(892194), m = e.i(865080);
  e.i(144786);
  var g = e.i(607663);
  e.i(734710);
  var j = e.i(78387), b = e.i(865799), v = e.i(428683), C = e.i(555145), y = e.i(344233), w = e.i(306841), k = e.i(882255), S = e.i(50034), O = e.i(887527), I = e.i(524473), W = e.i(541075), E = e.i(896620), T = e.i(78608), z = e.i(418588), L = e.i(358280), _ = e.i(275316), A = e.i(261442), B = e.i(632826), D = e.i(884139), P = e.i(968924), R = e.i(943862), M = e.i(204684);
  let F = { [R.T.Images]: "insert-widget-images", [R.T.Charts]: "insert-widget-charts" }, N = (0, i.memo)(({ categoryKey: e10, icon: r2, name: o2, subtitle: s2, itemGroups: a2, badge: d2, editor: c2, setOpenButton: h2, isOpen: f2, insertableCategories: u2, insertMethod: p2, placement: m2 = "start", panelLayout: g2 = "classic" }) => {
    let j2 = (0, i.useRef)(null), { GammaTooltipHiderContext: N2, hideTooltips: X2 } = (0, z.r)(), G2 = (0, M.f)(), H2 = (0, i.useCallback)(() => {
      h2(null);
    }, [h2]);
    return (0, i.useEffect)(() => {
      f2 && j2.current && j2.current.scrollTo({ top: 0 });
    }, [f2]), (0, t.jsxs)(w.f, { placement: m2, isOpen: f2, isLazy: true, lazyBehavior: "keepMounted", returnFocusOnClose: false, modifiers: [{ name: "preventOverflow", enabled: true, options: { padding: 20 } }], autoFocus: false, children: [(0, t.jsx)(E.f, { label: o2, modifiers: [{ name: "offset", options: { offset: [0, -2] } }], shouldWrapChildren: true, "aria-label": o2, placement: "start" === m2 ? "left" : "top", portalProps: { appendToParentPortal: true }, children: (0, t.jsx)(S.f, { children: (0, t.jsxs)(v.f, { position: "relative", "data-guider-highlight": F[e10], children: [(0, t.jsx)(y.f, { "aria-label": o2, "data-testid": `${o2.toLowerCase().split(" ").join("-")}-widget-inner-button`, size: "md", icon: (0, t.jsx)(W.f, { icon: r2 }), color: G2.iconColor, fontWeight: "500", borderRadius: "md", backdropFilter: "blur(20px)", variant: "undefined", bg: f2 ? G2.activeColor : void 0, _hover: { bg: f2 ? G2.activeColor : G2.hoverColor }, textShadow: B.B, onMouseDown: (e11) => (c2.isFocused && (0, A.E)(e11), h2((e12) => e12 === o2 ? null : o2), true) }), "new" === d2 && (0, t.jsx)(b.f, { position: "absolute", top: "-1", insetStart: "-3", colorScheme: "green", fontSize: "2xs", lineHeight: "1", px: "1", children: (0, t.jsx)(L.O, { id: "isRobC" }) })] }) }) }), (0, t.jsx)(l.f, { children: (0, t.jsxs)(k.f, { bg: G2.popoverBackgroundColor, borderRadius: "xl", borderColor: G2.popoverBorderColor, shadow: "xl", zIndex: "overlay", overflow: "hidden", maxH: "90vh", w: "sidebar" === g2 ? "560px" : "400px", p: 0, me: -0.5, className: B.q, position: "relative", "data-insert-widget-popover": true, children: [(0, t.jsx)(N2, { children: "sidebar" === g2 ? (0, t.jsx)(D.W, { icon: r2, name: o2, subtitle: s2, itemGroups: a2, editor: c2, isOpen: f2, closeFn: H2, hideTooltips: X2, insertMethod: p2 }) : (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(v.f, { as: "header", p: 2, borderBottom: "1px solid", borderColor: G2.searchInputBorderColor, children: (0, t.jsxs)(v.f, { flex: "1", textAlign: "start", ms: 1, children: [(0, t.jsxs)(C.f, { alignItems: "center", children: [(0, t.jsx)(W.f, { icon: r2 }), (0, t.jsx)(T.f, { as: "h2", children: o2 }), 1 === a2.length && (0, t.jsxs)(t.Fragment, { children: ["beta" === a2[0].badge && (0, t.jsx)(b.f, { colorScheme: "purple", children: (0, t.jsx)(L.O, { id: "YBt9YP" }) }), "new" === a2[0].badge && (0, t.jsx)(b.f, { colorScheme: "green", children: (0, t.jsx)(L.O, { id: "isRobC" }) })] })] }), (0, t.jsx)(O.f, { fontSize: "xs", children: s2 })] }) }), (0, t.jsx)(x.f, { ref: j2, overflow: "hidden auto", p: 2, pb: a2.length > 1 ? 8 : 2, spacing: 3, children: a2.map(({ subcategory: e11, items: i2, badge: r3, featureFlag: o3 }, s3) => o3 && !_.h.get(o3) ? null : (0, t.jsx)(P.i, { subcategory: e11, items: i2, badge: r3, editor: c2, itemGroupLength: a2.length, closeFn: H2, hideTooltips: X2, insertMethod: p2 }, s3)) })] }) }), "classic" === g2 && u2[R.T.Layouts].name === o2 && (0, t.jsxs)(n.f, { alignItems: "center", gap: 2, paddingX: 4, paddingY: 3, zIndex: 1, backgroundColor: G2.attentionColor, color: G2.attentionTextColor, children: [(0, t.jsx)(W.f, { "aria-label": "Tip", icon: I.Yy }), (0, t.jsx)(O.f, { fontSize: "xs", children: (0, t.jsx)(L.O, { id: "HVl8F3" }) })] }), "classic" === g2 && a2.length > 1 && (0, t.jsx)(v.f, { h: "12", w: "100%", position: "absolute", bottom: "0", bg: `linear-gradient(to bottom, ${G2.scrollGradientStart}, ${G2.scrollGradientEnd} 90%)`, pointerEvents: "none" })] }) })] });
  });
  N.displayName = "InsertWidgetButtons";
  var X = e.i(168578), G = e.i(370379), H = e.i(865639), K = e.i(965837), $ = e.i(774314), U = e.i(500425), q = e.i(408122), Z = e.i(72382);
  e.i(185340);
  var V = e.i(606004), Q = e.i(418755);
  e.i(601019);
  var J = e.i(985894), Y = e.i(551880);
  let ee = (0, i.memo)(({ isOpen: e10, setOpenButton: r2, editor: o2, insertableCategoriesListLocalized: s2, allFlags: a2 }) => {
    let d2 = (0, M.f)(), c2 = (0, Q.g)(Y.CM), h2 = (0, i.useMemo)(() => {
      let e11 = s2.flat().filter(({ featureFlag: e12 }) => !e12 || a2[e12]), t10 = e11.findIndex((e12) => e12.key === R.T.Cards);
      if (t10 > -1) {
        let [i2] = e11.splice(t10, 1);
        e11.push(i2);
      }
      return e11;
    }, [s2, a2]), f2 = (0, i.useCallback)(() => {
      r2(null);
    }, [r2]);
    return (0, t.jsxs)(w.f, { placement: "start", isOpen: e10, isLazy: true, lazyBehavior: "keepMounted", returnFocusOnClose: false, modifiers: [{ name: "preventOverflow", enabled: true, options: { padding: 20 } }], autoFocus: false, children: [(0, t.jsx)(E.f, { label: "Search", modifiers: [{ name: "offset", options: { offset: [0, -2] } }], shouldWrapChildren: true, "aria-label": q.X._({ id: "A1taO8" }), placement: "left", portalProps: { appendToParentPortal: true }, children: (0, t.jsx)(S.f, { children: (0, t.jsx)(y.f, { "aria-label": q.X._({ id: "A1taO8" }), "data-testid": `${R.Z}-widget-inner-button`, size: "md", icon: (0, t.jsx)(W.f, { icon: U.xq }), color: d2.iconColor, fontWeight: "500", borderRadius: "md", backdropFilter: "blur(20px)", variant: "undefined", bg: e10 ? d2.activeColor : void 0, _hover: { bg: e10 ? d2.activeColor : d2.hoverColor }, textShadow: B.B, onMouseDown: (e11) => (o2.isFocused && (0, A.E)(e11), r2((e12) => e12 === R.Z ? null : R.Z), true) }) }) }), (0, t.jsx)(l.f, { children: (0, t.jsxs)(k.f, { bg: d2.popoverBackgroundColor, borderRadius: "xl", borderColor: d2.popoverBorderColor, shadow: "xl", zIndex: "overlay", overflow: "hidden", maxH: "90vh", w: "400px", p: 0, me: -0.5, className: B.q, position: "relative", "data-insert-widget-popover": true, children: [(0, t.jsx)(ei, { editor: o2, closeFn: f2, isOpen: e10, insertableCategoriesForSearch: h2 }), (0, t.jsxs)(n.f, { alignItems: "center", gap: 2, paddingX: 4, paddingY: 3, zIndex: 1, backgroundColor: d2.attentionColor, color: d2.attentionTextColor, children: [(0, t.jsx)(W.f, { "aria-label": q.X._({ id: "rm2Cxd" }), icon: I.Yy }), (0, t.jsx)(O.f, { fontSize: "xs", children: "slide" === c2 ? (0, t.jsx)(L.O, { id: "1ryZKa", components: { 0: (0, t.jsx)(G.f, {}) } }) : (0, t.jsx)(L.O, { id: "ku9wpw", components: { 0: (0, t.jsx)(G.f, {}) } }) })] })] }) })] });
  });
  ee.displayName = "SearchAllWidgets";
  let et = (0, i.memo)(({ query: e10, onChange: r2, isOpen: o2 }) => {
    let s2 = (0, M.f)(), n2 = (0, i.useRef)(null);
    return (0, i.useEffect)(() => {
      o2 && n2.current && setTimeout(() => {
        n2?.current?.focus();
      });
    }, [o2]), (0, t.jsx)(v.f, { p: 4, borderBottom: "1px solid", borderColor: s2.searchInputBorderColor, children: (0, t.jsxs)(K.H, { size: "md", variant: "outline", children: [(0, t.jsx)($.K, { pointerEvents: "none", children: (0, t.jsx)(X.f, { color: s2.searchInputIconColor }) }), (0, t.jsx)(H.f, { ref: n2, placeholder: q.X._({ id: "W_TXwD" }), value: e10, onChange: r2, backgroundColor: s2.searchInputBackgroundColor, color: s2.searchInputTextColor }), e10 && (0, t.jsx)($.w, { p: 4, children: (0, t.jsx)(y.f, { variant: "ghost", colorScheme: s2.searchInputCloseColorScheme, size: "xs", "aria-label": q.X._({ id: "V8yTm6" }), icon: (0, t.jsx)(W.f, { icon: I.gP }), onClick: () => r2({ target: { value: "" } }) }) })] }) });
  });
  et.displayName = "SearchInput";
  let ei = (0, i.memo)(({ editor: e10, closeFn: r2, isOpen: o2, insertableCategoriesForSearch: s2 }) => {
    let { GammaTooltipHiderContext: n2, hideTooltips: l2 } = (0, z.r)(), { isInOfflineMode: a2 } = (0, V.f)(), d2 = (0, i.useRef)(null), [c2, h2] = (0, i.useState)(""), f2 = (0, i.useMemo)(() => s2.map(({ name: t10, itemGroups: i2, icon: r3, featureFlag: o3, subtitle: s3 }) => {
      let n3 = i2.map((t11) => ({ ...t11, items: t11.items.filter((t12) => {
        let { name: i3, keywords: r4 = [] } = t12;
        return (i3().toLowerCase().includes(c2.toLowerCase()) || r4.find((e11) => e11.startsWith(c2.toLowerCase()))) && !(0, J.i)(e10.state, t12, false, a2);
      }) })).filter((e11) => e11.items.length > 0);
      return n3.length > 0 ? { name: t10, subtitle: s3, icon: r3, featureFlag: o3, itemGroups: n3 } : null;
    }).filter(Boolean), [s2, c2, e10, a2]);
    return (0, i.useEffect)(() => {
      o2 && d2.current && d2.current.scrollTo({ top: 0 });
    }, [o2]), (0, i.useEffect)(() => {
      o2 || h2("");
    }, [o2]), (0, t.jsxs)(n2, { children: [(0, t.jsx)(et, { query: c2, onChange: (e11) => h2(e11.target.value), isOpen: o2 }), (0, t.jsxs)(x.f, { p: 2, pb: 8, spacing: 6, h: "100%", overflow: "hidden auto", ref: d2, children: [!f2.length && (0, t.jsx)(x.f, { alignItems: "center", justifyContent: "center", h: "100%", pt: 20, pb: 20, children: (0, t.jsx)(Z.f, { size: "xs", title: (0, t.jsx)(L.O, { id: "X-k8ml" }), description: (0, t.jsx)(L.O, { id: "BcZ5cE" }) }) }), f2.map(({ name: i2, itemGroups: o3, icon: s3, subtitle: n3 }) => (0, t.jsxs)(x.f, { as: "section", spacing: 2, children: [(0, t.jsxs)(v.f, { as: "header", flex: "1", textAlign: "start", ms: 1, children: [(0, t.jsxs)(C.f, { alignItems: "center", children: [(0, t.jsx)(W.f, { icon: s3 }), (0, t.jsx)(T.f, { children: i2 })] }), (0, t.jsx)(O.f, { fontSize: "xs", children: n3 })] }), o3.map(({ subcategory: i3, items: s4 }, n4) => (0, t.jsx)(P.i, { smallTitle: true, subcategory: i3, items: s4, editor: e10, itemGroupLength: o3.length, closeFn: r2, hideTooltips: l2, insertMethod: j._.INSERT_WIDGET }, n4))] }, i2))] })] });
  });
  ei.displayName = "SearchAllWidgetsContent";
  let er = ({ editor: e10 }) => {
    let r2 = (0, g.f)(R._), o2 = (0, s.R)(), [n2, l2] = i.default.useState(null), a2 = (0, i.useRef)(null), d2 = { bg: (0, p.W)("white", "elevation.3"), border: (0, p.W)("titanium.100", "titanium.900"), text: (0, p.W)("titanium.900", "titanium.300") }, c2 = (0, i.useMemo)(() => (0, R.F)(), []);
    return (0, m.f)({ ref: a2, handler: (e11) => {
      let t10 = e11.target;
      !(t10 instanceof Element) || t10.closest("[data-insert-widget-popover]") || l2(null);
    } }), (0, t.jsxs)(x.f, { bg: d2.bg, color: d2.text, p: 0.5, borderWidth: "1px", borderColor: d2.border, borderRadius: "md", shadow: "lg", ref: a2, spacing: 1, children: [(0, t.jsx)(ee, { setOpenButton: l2, isOpen: "search" === n2, editor: e10, insertableCategoriesListLocalized: r2, allFlags: o2 }), r2.map((r3, o3) => (0, t.jsxs)(i.default.Fragment, { children: [o3 > 0 && (0, t.jsx)(u.f, {}), r3.map(({ name: i2, shortName: r4, itemGroups: o4, icon: s2, subtitle: a3, key: d3, badge: h2 }) => (0, t.jsx)(N, { categoryKey: d3, itemGroups: o4, icon: s2, name: i2, shortName: r4, subtitle: a3, badge: h2, editor: e10, setOpenButton: l2, isOpen: n2 === i2, insertableCategories: c2, insertMethod: j._.INSERT_WIDGET }, d3))] }, o3))] });
  }, eo = ({ editor: e10 }) => (0, f.o)() ? (0, t.jsx)(n.f, { position: "fixed", w: "0%", h: "0%", insetInlineEnd: 4, top: "50%", alignItems: "center", zIndex: h.f.insertWidget, "data-testid": "insert-widget-wrapper", children: (0, t.jsx)(n.f, { position: "absolute", insetInlineEnd: 0, "data-guider-highlight": "insert-widget", direction: "column", className: "insert-widget", children: (0, t.jsx)(er, { editor: e10 }) }) }) : null, es = (0, i.memo)(({ editor: e10 }) => {
    let [r2, o2] = (0, i.useState)(false), s2 = (0, c.N)();
    return ((0, i.useEffect)(() => d.f.on("bringInsertWidgetToFront", ({ inFront: e11 }) => {
      o2(e11);
    }), []), r2) ? (0, t.jsx)(a.f, { isDark: s2, children: (0, t.jsx)(l.f, { children: (0, t.jsx)(eo, { editor: e10 }) }) }) : (0, t.jsx)(a.f, { isDark: s2, children: (0, t.jsx)(eo, { editor: e10 }) });
  });
  var en = e.i(853361), el = e.i(641295), ea = e.i(243521), ed = e.i(615393), ec = e.i(54302);
  let eh = "insert-widget-popover";
  var ef = e.i(969641);
  let eu = () => ({ textColor: (0, p.W)("gray.800", "gray.50"), iconColor: (0, p.W)("trueblue.600", "trueblue.200"), hoverColor: (0, p.W)("gray.50", "whiteAlpha.100"), activeColor: (0, p.W)("gray.200", "whiteAlpha.200"), popoverBackgroundColor: (0, p.W)("titanium.50", "titanium.900"), popoverBorderColor: (0, p.W)("gray.200", "whiteAlpha.300"), searchInputIconColor: (0, p.W)("gray.500", "gray.500"), searchInputBorderColor: (0, p.W)("gray.200", "whiteAlpha.200"), searchInputBackgroundColor: (0, p.W)("whiteAlpha.900", "blackAlpha.900"), searchInputTextColor: (0, p.W)("gray.800", "gray.50"), searchInputCloseColorScheme: (0, p.W)("blackAlpha", "gray"), scrollGradientStart: (0, p.W)("rgba(249, 246, 246, 0)", "rgba(0,0,0,0)"), scrollGradientEnd: (0, p.W)("rgba(249, 246, 246, 1)", "rgba(0,0,0,0.9)"), attentionColor: (0, p.W)("trueblue.200", "gray.800"), attentionTextColor: (0, p.W)("whiteAlpha.900", "gray.50"), bg: (0, p.W)("gray.50", "gray.800"), border: (0, p.W)("blackAlpha.100", "whiteAlpha.200"), dividerColor: (0, p.W)("blackAlpha.200", "whiteAlpha.200") }), ex = (0, i.forwardRef)(({ testId: e10, icon: i2, label: r2, onClick: o2, isOpen: s2, editor: n2 }, l2) => {
    let a2 = eu();
    return (0, t.jsxs)(ef.f, { ref: l2, "aria-label": r2, "data-testid": `${e10}-widget-inner-button`, size: "lg", color: a2.iconColor, fontWeight: "500", borderRadius: "md", variant: "undefined", bg: s2 ? a2.activeColor : void 0, _hover: { bg: s2 ? a2.activeColor : a2.hoverColor }, textShadow: "0px 1px 0px rgba(0,0,0,0)", onMouseDown: (e11) => (n2.isFocused && (0, A.E)(e11), o2(), true), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 2, width: 65, height: 65, transition: "height 0.2s ease-in-out", role: "button", children: [(0, t.jsx)(W.f, { icon: i2, size: "lg", "aria-hidden": "true" }), (0, t.jsx)(O.f, { fontSize: "xs", fontWeight: "medium", mt: 2, color: a2.textColor, textAlign: "center", maxW: "60px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxHeight: "20px", "aria-hidden": "true", children: r2 })] });
  });
  ex.displayName = "InsertWidgetButton";
  var ep = e.i(860686), em = e.i(818315), eg = e.i(575084), ej = e.i(607400), eb = e.i(173953);
  let ev = ({ item: e10 }) => {
    let { name: i2, image: r2, icon: o2, key: s2, previewImage: l2, shortcut: a2, badge: d2 } = e10, c2 = (0, ej.x)(), { colorMode: h2 } = (0, p.w)(), f2 = { iconColor: (0, p.W)("trueblue.600", "trueblue.100"), bgColor: (0, p.W)("white", "gray.800"), textColor: (0, p.W)("gray.700", "gray.50"), borderColor: (0, p.W)("gray.200", "gray.600"), invertFilter: (0, p.W)("invert(0)", "invert(.7) brightness(1.4) hue-rotate(180deg)"), iconBgColor: (0, p.W)("white", "gray.700"), gripDotsColor: (0, p.W)("gray.500", "gray.500") };
    return (0, t.jsxs)(x.f, { h: "100%", bg: f2.bgColor, p: 2.5, pt: 2, spacing: 1.5, alignItems: "center", justifyContent: "center", shadow: "sm", borderRadius: "xl", border: "1px", borderColor: f2.borderColor, role: "group", children: [(0, t.jsx)(n.f, { justifyContent: "center", alignItems: "center", minH: "7", w: "100%", children: "cardTemplate" === e10.type && c2[s2] ? (0, t.jsx)(eb.c, { templateContent: c2[s2].jsonContent, isDark: "dark" === h2 }) : l2 ? (0, t.jsx)(n.f, { bg: f2.iconBgColor, borderRadius: "md", children: (0, t.jsx)(em.f, { filter: f2.invertFilter, src: l2.src, w: "100%", maxW: "100%", alt: i2(), pointerEvents: "none" }) }) : r2 ? (0, t.jsx)(em.f, { src: r2.src, borderRadius: "sm", h: "1.5em", w: "1.5em", objectFit: "contain", pointerEvents: "none" }) : (0, t.jsx)(v.f, { color: f2.iconColor, fontSize: "xl", children: o2 && (0, t.jsx)(W.f, { icon: o2 }) }) }), d2 && (0, t.jsx)(b.f, { position: "absolute", top: "1", insetEnd: "2", colorScheme: "green", children: d2() }), (0, t.jsxs)(x.f, { spacing: 0, whiteSpace: "break-spaces", textAlign: "center", children: [(0, t.jsx)(O.f, { color: f2.textColor, fontWeight: "600", fontSize: "xs", lineHeight: 1.2, noOfLines: 2, children: i2() }), a2 && (0, t.jsx)(O.f, { fontSize: "xs", color: "gray.500", fontWeight: "500", children: a2 })] })] });
  }, eC = ({ item: e10, onDragStart: r2, onDragEnd: o2, onClick: s2 }) => {
    let { isDragging: n2, isMouseDown: l2, handleDragStart: a2, handleDragEnd: d2, handleClick: c2, onMouseDown: h2, onMouseUp: f2 } = ((e11, t10, r3) => {
      let [o3, s3] = (0, i.useState)(false), [n3, l3] = (0, i.useState)(false), a3 = (0, i.useRef)(void 0), d3 = (0, i.useCallback)((t11) => {
        s3(true), e11(t11);
      }, [e11]), c3 = (0, i.useCallback)((e12) => {
        s3(false), l3(false), t10(e12);
      }, [t10]), h3 = (0, i.useCallback)((e12) => {
        a3.current instanceof HTMLElement && a3.current.focus(), r3(e12);
      }, [r3]);
      return { isDragging: o3, isMouseDown: n3, handleDragStart: d3, handleDragEnd: c3, handleClick: h3, onMouseDown: (0, i.useCallback)(() => {
        l3(true), a3.current = document.activeElement || void 0;
      }, []), onMouseUp: (0, i.useCallback)(() => {
        l3(false);
      }, []) };
    })(r2, o2, s2), { key: u2, description: m2 } = e10, g2 = { gripDotsBg: (0, p.W)("white", "gray.800"), gripDotsColor: (0, p.W)("gray.500", "gray.500") };
    return (0, t.jsx)(E.f, { closeOnMouseDown: true, closeOnClick: true, isOpen: !n2 && void 0, label: (0, t.jsxs)(v.f, { as: "span", display: "inline", children: [(0, t.jsx)(W.f, { icon: I.OV }), " ", (0, t.jsx)(O.f, { display: "inline", children: (0, t.jsx)(L.O, { id: "Dd9uag" }) }), m2 && (0, t.jsx)(O.f, { textAlign: "start", color: "gray.300", maxW: "170px", children: m2() })] }), "aria-label": q.X._({ id: "Dd9uag" }), placement: "top", children: (0, t.jsxs)(x.f, { "data-testid": `${u2}-insert-button`, draggable: true, onDragStart: a2, onDragEnd: d2, onClick: c2, onMouseDown: h2, onMouseUp: f2, onMouseLeave: f2, cursor: "grab", _hover: { transform: "scale(1.05) rotate(-0.25deg)", shadow: "lg" }, transitionProperty: "common", transitionDuration: "normal", transform: `rotate(${l2 && !n2 ? -1 : 0}deg) translate(0, 0);`, role: "group", borderRadius: "xl", children: [(0, t.jsx)(ev, { item: e10 }), (0, t.jsx)(v.f, { opacity: 0, _groupHover: { opacity: 1 }, transitionProperty: "opacity", transitionDuration: "normal", position: "absolute", top: "0", insetStart: "1.5", bg: g2.gripDotsBg, color: g2.gripDotsColor, borderRadius: "sm", fontSize: "sm", children: (0, t.jsx)(W.f, { icon: eg.SR, fixedWidth: true }) })] }) });
  }, ey = (0, i.memo)(({ subcategory: e10, items: i2, editor: r2, itemGroupLength: o2, closeFn: s2, hideTooltips: n2 }) => {
    let { isInOfflineMode: l2 } = (0, V.f)(), a2 = i2.filter((e11) => !(0, J.i)(r2.state, e11, false, l2));
    return 0 === a2.length ? null : (0, t.jsxs)(x.f, { spacing: 2, children: [(0, t.jsx)(T.f, { flex: "1", textAlign: "start", ms: 1, fontSize: "xs", children: o2 > 1 && e10 }), (0, t.jsx)(ep.f, { gap: "1.5", gridTemplateColumns: "1fr 1fr 1fr 1fr", maxW: "100%", children: a2.map((e11) => (0, t.jsx)(eC, { item: e11, onDragStart: () => (0, P.A)(e11, r2, s2, n2), onDragEnd: (t10) => (0, P.G)(e11, r2, t10), onClick: () => (0, P.k)(e11, r2, s2, l2) }, e11.key)) })] });
  });
  ey.displayName = "InsertWidgetSubcategory";
  let ew = (0, i.memo)(({ icon: e10, name: r2, shortName: o2, subtitle: s2, itemGroups: a2, editor: d2, setOpenButton: c2, isOpen: h2, containerRef: f2 }) => {
    let [u2, p2] = (0, i.useState)(null), m2 = (0, i.useRef)(null), { GammaTooltipHiderContext: g2, hideTooltips: j2 } = (0, z.r)(), b2 = eu(), { styles: C2, attributes: y2 } = (0, ec.f)(f2.current, u2, { placement: "top-start", modifiers: [{ name: "offset", options: { offset: [0, 8] } }, { name: "preventOverflow", options: { padding: 20, boundary: document.body } }, { name: "flip", options: { fallbackPlacements: ["bottom-start", "right-start", "left-start"] } }] }), w2 = (0, i.useCallback)(() => {
      c2(null);
    }, [c2]);
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(E.f, { label: s2, shouldWrapChildren: true, "aria-label": s2, placement: "bottom", portalProps: { appendToParentPortal: true }, children: (0, t.jsx)("div", { ref: m2, children: (0, t.jsx)(ex, { testId: r2, icon: e10, label: o2, onClick: () => {
      h2 ? w2() : c2(r2);
    }, isOpen: h2, editor: d2 }) }) }), h2 && (0, t.jsx)(l.f, { children: (0, t.jsxs)(x.f, { ref: p2, style: { ...C2.popper }, backgroundColor: b2.popoverBackgroundColor, borderRadius: "var(--chakra-radii-xl)", borderColor: b2.popoverBorderColor, borderWidth: "1px", boxShadow: "var(--chakra-shadows-xl)", zIndex: "var(--chakra-zIndices-overlay)", overflow: "hidden", maxHeight: "50vh", width: "625px", padding: 0, marginEnd: "-0.5rem", position: "relative", className: eh, "data-insert-widget-popover": true, ...y2.popper, children: [(0, t.jsxs)(g2, { children: [(0, t.jsx)(v.f, { p: 2, borderBottom: "1px solid", borderColor: b2.searchInputBorderColor, children: (0, t.jsx)(v.f, { flex: "1", textAlign: "start", ms: 1, children: (0, t.jsxs)(n.f, { alignItems: "center", children: [(0, t.jsx)(W.f, { icon: e10 }), (0, t.jsxs)(T.f, { ms: 2, fontSize: "xs", children: [r2, "\xA0"] }), (0, t.jsxs)(O.f, { fontSize: "xxs", color: "gray.500", fontWeight: "600", children: ["| ", s2] })] }) }) }), (0, t.jsx)(x.f, { ref: (e11) => {
      e11 && h2 && setTimeout(() => {
        e11 && e11.scrollTo({ top: 0 });
      }, 0);
    }, overflow: "hidden auto", p: 2, pb: a2.length > 1 ? 8 : 2, spacing: 3, children: a2.map(({ subcategory: e11, items: i2 }, r3) => (0, t.jsx)(ey, { subcategory: e11, items: i2, editor: d2, itemGroupLength: a2.length, closeFn: w2, hideTooltips: j2 }, r3)) })] }), a2.length > 1 && (0, t.jsx)(v.f, { h: "12", w: "100%", position: "absolute", bottom: "0", bg: `linear-gradient(to bottom, ${b2.scrollGradientStart}, ${b2.scrollGradientEnd} 90%)`, pointerEvents: "none" })] }) })] });
  });
  ew.displayName = "InsertWidgetButtons";
  let ek = (0, i.memo)(({ isOpen: e10, setOpenButton: r2, editor: o2, insertableCategoriesListLocalized: s2, allFlags: n2, containerRef: a2 }) => {
    let d2 = eu(), c2 = (0, i.useRef)(null), [h2, f2] = (0, i.useState)(null), { styles: u2, attributes: p2 } = (0, ec.f)(a2.current, h2, { placement: "bottom-start", modifiers: [{ name: "offset", options: { offset: [0, 8] } }] }), m2 = (0, i.useMemo)(() => {
      let e11 = s2.flat().filter(({ featureFlag: e12 }) => !e12 || n2[e12]), t10 = e11.findIndex((e12) => e12.key === R.T.Cards);
      if (t10 > -1) {
        let [i2] = e11.splice(t10, 1);
        e11.push(i2);
      }
      return e11;
    }, [s2, n2]), g2 = (0, i.useCallback)(() => {
      r2(null);
    }, [r2]);
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(E.f, { label: "Search", shouldWrapChildren: true, "aria-label": q.X._({ id: "A1taO8" }), placement: "top", portalProps: { appendToParentPortal: true }, children: (0, t.jsx)("div", { ref: c2, children: (0, t.jsx)(ex, { testId: R.Z, icon: U.xq, label: q.X._({ id: "A1taO8" }), onClick: () => {
      e10 ? g2() : r2(R.Z);
    }, isOpen: e10, editor: o2 }) }) }), e10 && (0, t.jsx)(l.f, { children: (0, t.jsx)(x.f, { ref: f2, style: { ...u2.popper }, backgroundColor: d2.popoverBackgroundColor, borderRadius: "var(--chakra-radii-xl)", borderColor: d2.popoverBorderColor, borderWidth: "1px", boxShadow: "var(--chakra-shadows-xl)", zIndex: "var(--chakra-zIndices-overlay)", overflow: "hidden", maxHeight: "50vh", width: "625px", padding: 0, marginEnd: "-0.5rem", position: "relative", className: eh, "data-insert-widget-popover": true, ...p2.popper, children: (0, t.jsx)(eO, { editor: o2, closeFn: g2, isOpen: e10, insertableCategoriesForSearch: m2 }) }) })] });
  });
  ek.displayName = "SearchAllWidgets";
  let eS = (0, i.memo)(({ query: e10, onChange: r2, isOpen: o2 }) => {
    let s2 = eu(), n2 = (0, i.useRef)(null);
    return (0, i.useEffect)(() => {
      o2 && n2.current && setTimeout(() => {
        n2?.current?.focus();
      });
    }, [o2]), (0, t.jsx)(v.f, { p: 4, borderBottom: "1px solid", borderColor: s2.searchInputBorderColor, children: (0, t.jsxs)(K.H, { size: "md", variant: "outline", children: [(0, t.jsx)($.K, { pointerEvents: "none", children: (0, t.jsx)(X.f, { color: s2.searchInputIconColor }) }), (0, t.jsx)(H.f, { ref: n2, placeholder: q.X._({ id: "W_TXwD" }), value: e10, onChange: r2, backgroundColor: s2.searchInputBackgroundColor, color: s2.searchInputTextColor }), e10 && (0, t.jsx)($.w, { p: 4, children: (0, t.jsx)(y.f, { variant: "ghost", colorScheme: s2.searchInputCloseColorScheme, size: "xs", "aria-label": q.X._({ id: "V8yTm6" }), icon: (0, t.jsx)(W.f, { icon: I.gP }), onClick: () => r2({ target: { value: "" } }) }) })] }) });
  });
  eS.displayName = "SearchInput";
  let eO = (0, i.memo)(({ editor: e10, closeFn: r2, isOpen: o2, insertableCategoriesForSearch: s2 }) => {
    let { GammaTooltipHiderContext: l2, hideTooltips: a2 } = (0, z.r)(), { isInOfflineMode: d2 } = (0, V.f)(), c2 = eu(), h2 = (0, i.useRef)(null), [f2, u2] = (0, i.useState)(""), p2 = (0, i.useMemo)(() => s2.map(({ name: t10, itemGroups: i2, icon: r3, featureFlag: o3, subtitle: s3 }) => {
      let n2 = i2.map((t11) => ({ ...t11, items: t11.items.filter((t12) => {
        let { name: i3, keywords: r4 = [] } = t12;
        return (i3().toLowerCase().includes(f2.toLowerCase()) || r4.find((e11) => e11.startsWith(f2.toLowerCase()))) && !(0, J.i)(e10.state, t12, false, d2);
      }) })).filter((e11) => e11.items.length > 0);
      return n2.length > 0 ? { name: t10, subtitle: s3, icon: r3, featureFlag: o3, itemGroups: n2 } : null;
    }).filter(Boolean), [s2, f2, e10, d2]);
    return (0, i.useEffect)(() => {
      o2 && h2.current && h2.current.scrollTo({ top: 0 });
    }, [o2]), (0, i.useEffect)(() => {
      o2 || u2("");
    }, [o2]), (0, t.jsxs)(l2, { children: [(0, t.jsx)(eS, { query: f2, onChange: (e11) => u2(e11.target.value), isOpen: o2 }), (0, t.jsxs)(x.f, { ref: (e11) => {
      e11 && o2 && setTimeout(() => {
        e11 && e11.scrollTo({ top: 0 });
      }, 0);
    }, overflow: "hidden auto", p: 2, pb: 8, spacing: 3, children: [!p2.length && (0, t.jsx)(x.f, { alignItems: "center", justifyContent: "center", h: "100%", pt: 20, pb: 20, children: (0, t.jsx)(Z.f, { size: "xs", title: (0, t.jsx)(L.O, { id: "X-k8ml" }), description: (0, t.jsx)(L.O, { id: "kXnLEt" }) }) }), p2.map(({ name: i2, itemGroups: o3, icon: s3, subtitle: l3 }) => (0, t.jsxs)(x.f, { spacing: 2, children: [(0, t.jsx)(v.f, { flex: "1", textAlign: "start", ms: 1, children: (0, t.jsxs)(n.f, { alignItems: "center", children: [(0, t.jsx)(W.f, { icon: s3 }), (0, t.jsxs)(T.f, { ms: 2, fontSize: "xs", children: [i2, "\xA0"] }), (0, t.jsxs)(O.f, { fontSize: "xxs", color: "gray.500", fontWeight: "600", children: ["| ", l3] })] }) }), o3.map(({ subcategory: i3, items: s4 }, n2) => (0, t.jsx)(ey, { subcategory: i3, items: s4, editor: e10, itemGroupLength: o3.length, closeFn: r2, hideTooltips: a2 }, n2))] }, i2))] }), (0, t.jsx)(v.f, { h: "12", w: "100%", position: "absolute", bottom: "0", bg: `linear-gradient(to bottom, ${c2.scrollGradientStart}, ${c2.scrollGradientEnd} 90%)`, pointerEvents: "none" })] });
  });
  eO.displayName = "SearchAllWidgetsContent";
  let eI = ({ editor: e10 }) => {
    let r2 = (0, g.f)(R._), o2 = (0, s.R)(), [n2, l2] = i.default.useState(null), a2 = (0, i.useRef)(null), d2 = eu();
    return (0, m.f)({ ref: a2, handler: (e11) => {
      let t10 = e11.target;
      !(t10 instanceof Element) || t10.closest("[data-insert-widget-popover]") || l2(null);
    } }), (0, t.jsx)(t.Fragment, { children: (0, t.jsxs)(C.f, { bg: d2.bg, color: d2.iconColor, p: 0.5, borderWidth: "1px", borderColor: d2.border, borderRadius: "md", shadow: "lg", ref: a2, overflow: "hidden", spacing: 1, "data-testid": "insert-widget-inner", pointerEvents: "auto", children: [(0, t.jsx)(ek, { setOpenButton: l2, isOpen: "search" === n2, editor: e10, insertableCategoriesListLocalized: r2, allFlags: o2, containerRef: a2 }), r2.map((r3, s2) => (0, t.jsxs)(i.default.Fragment, { children: [s2 > 0 && (0, t.jsx)(u.f, { borderColor: d2.dividerColor }), r3.map(({ name: i2, shortName: r4, itemGroups: s3, icon: d3, featureFlag: c2, subtitle: h2, key: f2 }) => c2 && !o2[c2] ? null : (0, t.jsx)(ew, { itemGroups: s3, icon: d3, name: i2, shortName: r4, subtitle: h2, editor: e10, setOpenButton: l2, isOpen: n2 === i2, containerRef: a2 }, f2))] }, s2))] }) });
  }, eW = ({ editor: e10 }) => {
    let i2 = (() => {
      let [e11] = (0, ea.f)(["(max-height: 400px)", "(min-height: 401px"]), t10 = (0, Q.g)(Y.vN), i3 = (0, Q.g)(Y.x_), r3 = (0, el.f)({ base: false, lg: true }), o3 = (0, Q.g)(Y.C9);
      return t10 && !e11 && !i3 && r3 && o3 !== ed.f.SLIDE_VIEW;
    })(), r2 = (0, Q.g)((0, en.X)("left")), o2 = (0, Q.g)((0, en.X)("right"));
    return i2 ? (0, t.jsx)(n.f, { position: "fixed", paddingLeft: `calc(var(--doc-padding-left) + ${r2}px)`, paddingRight: `calc(var(--doc-padding-right) + ${o2}px)`, bottom: "30px", insetStart: 0, insetEnd: 0, align: "center", alignItems: "center", justifyContent: "center", zIndex: "sticky", "data-testid": "insert-widget-wrapper", pointerEvents: "none", children: (0, t.jsx)(n.f, { position: "relative", "data-guider-highlight": "insert-widget", direction: "row", className: "insert-widget", children: (0, t.jsx)(eI, { editor: e10 }) }) }) : null;
  }, eE = (0, i.memo)(({ editor: e10 }) => {
    let [r2, o2] = (0, i.useState)(false), s2 = (0, c.N)();
    return ((0, i.useEffect)(() => d.f.on("bringInsertWidgetToFront", ({ inFront: e11 }) => {
      o2(e11);
    }), []), r2) ? (0, t.jsx)(a.f, { isDark: s2, children: (0, t.jsx)(l.f, { children: (0, t.jsx)(eW, { editor: e10 }) }) }) : (0, t.jsx)(a.f, { isDark: s2, children: (0, t.jsx)(eW, { editor: e10 }) });
  });
  var eT = e.i(124896), ez = e.i(582276), eL = e.i(47735), e_ = e.i(954431), eA = e.i(82050), eB = e.i(792565), eD = e.i(44458), eP = e.i(151304), eR = e.i(405054);
  let eM = async (e10) => {
    let t10 = { heading: q.X._({ id: "MHrjPM" }), text: q.X._({ id: "xeiujy" }) };
    if (!e10 || !(0, eR.l)(e10)) return t10;
    let i2 = (0, eR._)(e10);
    if (i2 === q.X.locale) return t10;
    try {
      let e11 = await (0, eP.H)(i2), t11 = (0, q.M)({ locale: i2, messages: { [i2]: e11 } });
      return { heading: t11._({ id: "MHrjPM" }), text: t11._({ id: "xeiujy" }) };
    } catch {
      return t10;
    }
  };
  var eF = e.i(109718), eN = e.i(742203), eX = e.i(126724), eG = e.i(996651), eH = e.i(843946), eK = e.i(676828), e$ = e.i(775493), eU = e.i(704077), eq = e.i(112010), eZ = e.i(588183), eV = e.i(575329), eQ = e.i(751827), eJ = e.i(864860), eY = e.i(7820), e0 = e.i(865786), e1 = e.i(878726), e2 = e.i(595995), e5 = e.i(620020), e8 = e.i(315261), e4 = e.i(94596), e6 = e.i(727961), e3 = e.i(976403), e7 = e.i(389976), e9 = e.i(912986), te = e.i(113655), tt = e.i(784435), ti = e.i(401637), tr = e.i(995505), to = e.i(372764);
  let ts = [{ id: "current", icon: I.PO, label: (0, t.jsx)(L.O, { id: "Hp1l6f" }) }, { id: "standard", icon: I.Ng, label: (0, t.jsx)(L.O, { id: "TJBHlP" }) }, { id: "explore", icon: e3.H, label: (0, t.jsx)(L.O, { id: "8tjQCz" }) }], tn = ({ editor: e10, onClose: r2, onTemplateSelect: o2, recentlyUsedTemplates: s2, currentTemplateDocId: l2, keepTemplateContent: d2, onKeepTemplateContentChange: c2, dataAttribute: h2 }) => {
    let f2 = (0, e5.f)(), p2 = (0, Q.g)(Y.UK), m2 = ts.filter((e11) => "current" !== e11.id || l2), [g2, j2] = (0, i.useState)(m2[0].id), [b2, y2] = (0, i.useState)(""), w2 = b2.trim(), [k2, S2] = (0, i.useState)(null), { data: E2 } = (0, e6.Eb)({ variables: { id: l2 ?? "" }, skip: !l2 }), T2 = E2?.doc?.title, [z2, _2] = (0, i.useState)();
    (0, i.useEffect)(() => {
      let t10 = false;
      return eM((0, to.a)(e10.state.doc)).then((e11) => !t10 && _2(e11)), () => {
        t10 = true;
      };
    }, [e10]);
    let A2 = d2 ? void 0 : z2, B2 = async (e11) => {
      try {
        if (!await o2(e11)) return;
      } catch {
        f2({ status: "error", title: q.X._({ id: "pDkWNS" }) });
        return;
      }
      f2({ status: "success", title: (0, t.jsx)(L.O, { id: "QupJT6" }), duration: 1300, isClosable: false, position: "top" }), r2();
    }, D2 = (e11) => (t10, i2) => B2({ source: "workspaceTemplate", cardNode: t10, cardId: i2, templateId: e11 }), P2 = (e11) => {
      S2(e11), y2("");
    }, R2 = () => {
      S2(null), y2(""), j2("explore");
    }, { templates: M2 } = (0, e9.f)({}), F2 = (0, i.useMemo)(() => M2.flatMap((e11) => e11.mainPageId ? [{ sys: { id: e11.id, firstPublishedAt: e11.createdTime }, fileId: e11.id, docId: e11.mainPageId, title: e11.title ?? "", thumbnailImage: { url: e11.previewUrl ?? void 0 } }] : []), [M2]), N2 = (0, i.useMemo)(() => {
      let t10 = w2.toLowerCase();
      return (0, ej._)("modal").map((i2) => ({ ...i2, items: i2.items.filter((r3) => !(0, ej.n)(e10, r3) && !(0, eD.R)(r3.jsonContent) && [r3.name(), ...r3.keywords, i2.subcategory].join(" ").toLowerCase().includes(t10)) })).filter((e11) => e11.items.length > 0);
    }, [e10, w2]), X2 = s2.filter((t10) => !(0, ej.n)(e10, t10) && !(0, eD.R)(t10.jsonContent)).slice(0, tt.Q), G2 = (e11) => B2({ source: "gammaLayout", templateId: e11 }), H2 = N2.length > 0 ? N2.map(({ subcategory: i2, description: r3, items: o3 }) => (0, t.jsxs)(x.f, { children: [(0, t.jsxs)(C.f, { alignItems: "center", children: [(0, t.jsx)(eK.f, { size: "sm", as: "h3", children: i2 }), r3 && (0, t.jsx)(e8.f, { label: r3 })] }), (0, t.jsx)(ti.f, { previewEditor: e10, items: o3, onTemplateClick: G2, insertionMode: "add", placeholderLabels: A2 })] }, i2)) : (0, t.jsx)(O.f, { fontSize: "sm", color: "gray.600", children: (0, t.jsx)(L.O, { id: "y0SrFM" }) }), K2 = (0, t.jsxs)(eG.K, { display: "flex", alignItems: "center", w: "auto", flexShrink: 0, children: [(0, t.jsx)(eH.f, { htmlFor: "canvas-add-card-keep-content", mb: 0, fontSize: "sm", children: (0, t.jsx)(L.O, { id: "HM3QLL" }) }), (0, t.jsx)(eY.f, { id: "canvas-add-card-keep-content", isChecked: d2, onChange: (e11) => c2(e11.target.checked), "data-testid": "canvas-add-card-keep-content-toggle" })] }), $2 = (i2, r3) => (0, t.jsxs)(x.f, { spacing: 4, children: [(0, t.jsx)(te.m, { children: T2 ? (0, t.jsx)(L.O, { id: "GpzHDL", values: { currentTemplateTitle: T2 } }) : (0, t.jsx)(L.O, { id: "K8diuD" }) }), (0, t.jsx)(tr.P, { searchQuery: w2, docId: i2, headerAction: K2, previewEditor: e10, placeholderLabels: A2, theme: p2, onSelectCard: D2(i2), insertionMode: "add", emptyState: r3 })] }), U2 = (e11) => (0, t.jsx)(e7.k, { header: (0, t.jsx)(te.m, { children: e11 }), workspaceTemplates: F2, source: "editor_add_from_template", viewButtonSize: "sm", searchQuery: w2, onSelectTemplate: P2 });
    return (0, t.jsx)(a.f, { isDark: false, children: (0, t.jsxs)(e$.n, { isOpen: true, onClose: r2, size: { base: "5xl", "2xl": "6xl" }, returnFocusOnClose: false, children: [(0, t.jsx)(eQ.f, {}), (0, t.jsxs)(eZ.f, { ...h2, h: "min(800px, calc(100dvh - 80px))", overflow: "hidden", children: [(0, t.jsx)(eV.f, { flexShrink: 0, pe: 4, children: (0, t.jsxs)(C.f, { spacing: 3, align: "center", children: [(0, t.jsx)(O.f, { flex: 1, children: q.X._({ id: "UgOs5x" }) }), (0, t.jsx)(v.f, { flex: "0 1 320px", minW: 0, children: (0, t.jsx)(e4.f, { searchQuery: b2, onChange: (e11) => y2(e11.target.value), placeholder: q.X._({ id: "UQAp48" }) }) }), (0, t.jsx)(eq.f, { position: "static", flexShrink: 0 })] }) }), (0, t.jsx)(u.f, {}), (0, t.jsx)(eU.f, { p: 0, minH: 0, overflow: "hidden", children: (0, t.jsx)(e2.i, { orientation: "vertical", variant: "soft-rounded", index: m2.findIndex((e11) => e11.id === g2), onChange: (e11) => {
      j2(m2[e11].id), y2(""), S2(null);
    }, w: "100%", h: "full", minH: 0, children: (0, t.jsxs)(n.f, { w: "100%", h: "full", minH: 0, children: [(0, t.jsx)(e1.f, { borderInlineEndWidth: "1px", borderColor: "gray.100", w: "260px", flexShrink: 0, p: 4, display: "flex", flexDirection: "column", gap: 0.5, children: m2.map((e11) => (0, t.jsxs)(i.Fragment, { children: ["explore" === e11.id && (0, t.jsx)(u.f, { my: 2 }), (0, t.jsxs)(e0.f, { justifyContent: "flex-start", textAlign: "start", fontSize: "sm", children: [(0, t.jsx)(v.f, { as: "span", fontWeight: "semibold", me: 2, children: (0, t.jsx)(W.f, { icon: e11.icon, fixedWidth: true }) }), (0, t.jsx)(O.f, { noOfLines: 1, children: e11.label })] })] }, e11.id)) }), (0, t.jsx)(v.f, { flex: 1, minW: 0, minH: 0, overflowY: "auto", p: 4, children: (() => {
      if (w2) return (0, t.jsxs)(x.f, { spacing: 8, children: [l2 && $2(l2, (0, t.jsx)(O.f, { fontSize: "sm", color: "gray.600", children: (0, t.jsx)(L.O, { id: "HzDw44" }) })), (0, t.jsxs)(x.f, { spacing: 6, children: [(0, t.jsxs)(C.f, { justify: "space-between", spacing: 4, children: [(0, t.jsx)(te.m, { children: (0, t.jsx)(L.O, { id: "TJBHlP" }) }), !l2 && K2] }), H2] }), U2((0, t.jsx)(L.O, { id: "8tjQCz" }))] });
      if (k2) {
        let i2;
        return (0, t.jsx)(tr.P, { header: (i2 = k2.title, (0, t.jsxs)(eF.f, { size: "sm", separator: (0, t.jsx)(W.f, { icon: I.z1 }), children: [(0, t.jsx)(eN.f, { children: (0, t.jsx)(eX.f, { as: "button", onClick: R2, children: (0, t.jsx)(L.O, { id: "DA2Nma" }) }) }), (0, t.jsx)(eN.f, { isCurrentPage: true, children: (0, t.jsx)(eX.f, { isCurrentPage: true, noOfLines: 1, children: i2 }) })] })), headerAction: K2, previewEditor: e10, placeholderLabels: A2, docId: k2.docId ?? null, theme: p2, onSelectCard: D2(k2.fileId), insertionMode: "add" });
      }
      return "current" === g2 && l2 ? $2(l2) : "explore" === g2 ? U2((0, t.jsx)(L.O, { id: "DA2Nma" })) : (0, t.jsxs)(x.f, { spacing: 6, children: [(0, t.jsxs)(x.f, { children: [(0, t.jsxs)(C.f, { spacing: 4, children: [(0, t.jsx)(v.f, { display: { base: "none", sm: "block" }, children: (0, t.jsx)(te.m, { children: (0, t.jsx)(L.O, { id: "uabU9X" }) }) }), (0, t.jsx)(eJ.f, {}), K2] }), (0, t.jsx)(v.f, { display: { base: "none", sm: "block" }, children: X2.length > 0 ? (0, t.jsx)(ti.f, { previewEditor: e10, items: X2, onTemplateClick: G2, insertionMode: "add", placeholderLabels: A2 }) : (0, t.jsx)(te.k, { title: (0, t.jsx)(L.O, { id: "nUBsbk" }), message: (0, t.jsx)(L.O, { id: "O-q8M-" }) }) })] }), H2] });
    })() })] }) }) })] })] }) });
  };
  var tl = e.i(122985), ta = e.i(516456);
  let td = ({ editor: e10, onClose: r2, onSelect: o2, dataAttribute: s2 }) => {
    let n2 = (0, Q.g)(eA.Q), l2 = (0, Q.g)(Y.vN), a2 = (0, Q.g)(Y.UK), { recentlyUsedTemplates: d2, updateRecentlyUsedTemplateIds: c2 } = (0, ta.f)(), [h2, f2] = (0, eB.j)("canvasAddCardModal.keepTemplateContent", true), u2 = (0, i.useRef)(false), x2 = (0, i.useRef)(false);
    (0, i.useEffect)(() => (x2.current = false, () => {
      x2.current = true;
    }), []);
    let p2 = async (t10) => {
      if (u2.current || x2.current) return false;
      if (e10.isDestroyed || !e10.isEditable || !l2) throw Error("Editor unavailable");
      u2.current = true;
      try {
        let i2 = "gammaLayout" === t10.source ? (0, ej._)("modal").flatMap((e11) => e11.items).find((e11) => e11.id === t10.templateId) : void 0, r3 = "gammaLayout" === t10.source ? i2?.jsonContent && (h2 ? (0, tl.C)(i2.jsonContent, (0, tl.Y)(e10, a2)) : i2.jsonContent) : t10.cardNode;
        if (!r3) throw Error("Template unavailable");
        let s3 = (0, eD.x)(e10, r3);
        if ("workspaceTemplate" === t10.source && h2 ? s3 = (0, eD.I)(s3) : h2 || (s3 = (0, eD.o)(s3, await eM((0, to.a)(e10.state.doc)))), x2.current) return false;
        if (e10.isDestroyed || !e10.isEditable) throw Error("Editor unavailable");
        return o2({ source: "canvasLayout", templateId: t10.templateId, cardNode: s3.toJSON() }), c2(t10), true;
      } finally {
        u2.current = false;
      }
    };
    return (0, t.jsx)(tn, { editor: e10, onClose: () => {
      x2.current = true, r2(), requestAnimationFrame(() => {
        e10.isDestroyed || e10.commands.focus();
      });
    }, onTemplateSelect: p2, recentlyUsedTemplates: d2, currentTemplateDocId: n2?.generationTemplateDocId ?? null, keepTemplateContent: h2, onKeepTemplateContentChange: f2, dataAttribute: { ...s2, "data-testid": "canvas-add-card-modal" } });
  };
  var tc = e.i(217268), th = e.i(75524);
  let tf = ({ editor: e10 }) => {
    let r2 = (0, tc.S)(e10), o2 = (0, eT.f)(r2), { onClose: s2 } = (0, eL.f)({ id: "canvasAddCardModal", isOpen: !!o2, onClose: () => r2.setState(null, true) });
    if ((0, i.useEffect)(() => () => r2.setState(null, true), [r2]), !o2) return null;
    let n2 = o2.insertMethod === j._.FILMSTRIP_CARD_MENU;
    return (0, t.jsx)(td, { editor: e10, onClose: s2, dataAttribute: n2 ? { "data-filmstrip-modal": true } : void 0, onSelect: (t10) => {
      if (!(0, th.w)(e10, o2.anchorCardId)) throw Error("The insertion card was removed");
      if (!(n2 ? (0, ez.f)(e10, t10, o2.anchorCardId) : (0, e_.f)(e10, { ...o2, template: t10 }))) throw Error("Could not insert the card");
    } });
  };
  var tu = e.i(455129), tx = e.i(428037), tp = e.i(650277);
  let tm = ({ editor: e10, cardId: r2, openedFrom: o2, openerLayoutSessionId: s2, aiLayouts: n2, onClose: l2 }) => {
    let a2 = (0, i.useRef)(null), d2 = (0, p.W)("gray.200", "whiteAlpha.300"), c2 = (0, p.W)("gray.100", "whiteAlpha.200");
    return (0, t.jsxs)(e$.n, { isOpen: true, onClose: l2, size: "5xl", isCentered: true, motionPreset: "none", returnFocusOnClose: false, initialFocusRef: a2, children: [(0, t.jsx)(eQ.f, { bg: "blackAlpha.700" }), (0, t.jsxs)(eZ.f, { ref: a2, "data-in-editor-focus": "editor", "data-testid": "card-layouts-modal", borderWidth: "1px", borderColor: d2, overflow: "hidden", children: [(0, t.jsx)(eV.f, { ps: 4, py: 3, fontSize: "lg", fontWeight: "bold", lineHeight: "short", borderBottomWidth: "1px", borderColor: c2, children: q.X._({ id: "FQSZgX" }) }), (0, t.jsx)(eq.f, { insetEnd: 2 }), (0, t.jsx)(eU.f, { p: 0, children: (0, t.jsx)(tp.f, { editor: e10, cardId: r2, source: "cardModal", surface: "modal", openedFrom: o2, openerLayoutSessionId: s2, designedAiLayouts: n2, onSelect: l2 }) })] })] });
  }, tg = ({ editor: e10 }) => {
    let r2 = (0, tx.z)(e10), o2 = (0, eT.f)(r2), { onClose: s2 } = (0, eL.f)({ id: "cardLayoutsModal", isOpen: !!o2, onClose: () => {
      r2.setState(null, true), (0, tu.U)(e10);
    } });
    return ((0, i.useEffect)(() => (0, tx.T)(e10), [e10]), o2) ? (0, t.jsx)(tm, { editor: e10, cardId: o2.cardId, openedFrom: o2.openedFrom, openerLayoutSessionId: o2.openerLayoutSessionId, aiLayouts: o2.aiLayouts, onClose: s2 }) : null;
  };
  var tj = e.i(414935), tb = e.i(671111), tv = e.i(598401);
  e.i(314572);
  var tC = e.i(717834), ty = e.i(168489), tw = e.i(49202), tk = e.i(819376);
  let tS = (0, ty.default)(() => e.A(222461).then((e10) => e10.GridCellColorPopover), { loadableGenerated: { modules: [905543] }, ssr: false }), tO = () => {
    let [e10, r2] = (0, i.useState)(null), o2 = (0, i.useCallback)(() => r2(null), []);
    (0, i.useEffect)(() => tw.T.on(tw.X.OPEN_GRID_CELL_COLOR_POPOVER, r2), []);
    let s2 = e10?.cellPos, n2 = (0, tC.f)((e11, t10) => (e11.on("transaction", t10), () => {
      e11.off("transaction", t10);
    }));
    return ((0, i.useEffect)(() => {
      if (void 0 !== s2) return n2(({ transaction: e11, appendedTransactions: t10 }) => {
        (0, tk.f)([e11, ...t10], s2) || r2(null);
      });
    }, [n2, s2]), e10) ? (0, t.jsx)(tS, { target: e10, onDismiss: o2 }, `${e10.cellPos}-${e10.x}-${e10.y}`) : null;
  };
  var tI = e.i(40317), tW = e.i(404529), tE = e.i(52307), tT = e.i(387451), tz = e.i(96953), tL = e.i(281107), t_ = e.i(279920), tA = e.i(285256), tB = e.i(721455), tD = e.i(148318), tP = e.i(182895), tR = e.i(704273), tM = e.i(259658), tF = e.i(641099), tN = e.i(963912), tX = e.i(654656);
  e.i(197071);
  var tG = e.i(836675), tH = e.i(835128), tK = e.i(594387), t$ = e.i(134939), tU = e.i(498402), tq = e.i(973886), tZ = e.i(189938), tV = e.i(560787), tQ = e.i(100623), tJ = e.i(690310);
  e.i(312434);
  var tY = e.i(421112), t0 = e.i(897587), t1 = e.i(534904), t2 = e.i(736386), t5 = e.i(180939), t8 = e.i(572383);
  e.i(841711);
  var t4 = e.i(293857);
  e.i(615835);
  var t6 = e.i(25747), t3 = e.i(955123), t7 = e.i(152325), t9 = e.i(574493), ie = e.i(386870), it = e.i(383156), ii = e.i(930807), ir = e.i(62446);
  let io = { medium: 10, high: 50 }, is = ["auto", "on", "off"], il = (e10) => "auto" === e10 ? q.X._({ id: "62kcXd" }) : "on" === e10 ? q.X._({ id: "WdwzXc" }) : q.X._({ id: "HVGMkq" }), ia = ({ blockId: e10, mode: r2, initial: o2 }) => {
    let s2 = (0, it.f)(), n2 = (0, tG.f)((t10) => (0, t7.y)(t10.doc, e10)?.node.attrs ?? null), l2 = (0, tC.f)((e11, t10) => {
      (0, tY.u)(t10) && ((0, tY.d)(t10), t10.shiftKey ? e11.commands.redo() : e11.commands.undo());
    }), a2 = (0, eT.f)(ie.B, (t10) => t10.runs[e10]);
    (0, i.useEffect)(() => {
      n2 || (0, t7.q)();
    }, [n2]);
    let d2 = (0, tC.f)((t10) => {
      if ((0, t7.q)(), t10.isDestroyed) return;
      let i2 = (0, t7.y)(t10.state.doc, e10);
      i2 && t10.chain().selectNodeAtPos(i2.pos, false).focus().run();
    }), c2 = (0, tC.f)((t10, i2) => {
      if (t10.isDestroyed) return;
      let r3 = (0, t7.y)(t10.state.doc, e10);
      r3 && r3.node.attrs.html !== i2 && t10.view.dispatch(t10.state.tr.setNodeAttribute(r3.pos, "html", i2));
    }), h2 = a2?.status === "running", f2 = a2?.status === "error" ? { errorCode: a2.errorCode } : n2?.aiGenerateStatus !== "error" || n2.html ? void 0 : {}, u2 = (0, tC.f)((t10, i2) => {
      let r3 = (0, t7.y)(t10.state.doc, e10);
      r3 && t10.view.dispatch(t10.state.tr.setNodeAttribute(r3.pos, "interactive", i2));
    });
    return (0, t.jsxs)(tE.S, { isOpen: !!n2, onClose: d2, size: s2, trapFocus: false, blockScrollOnMount: false, children: [(0, t.jsx)(tA.f, { background: "none" }), (0, t.jsxs)(tL.f, { onKeyDown: l2, "data-in-editor-focus": true, "data-testid": "html-block-drawer", children: [(0, t.jsx)(t_.f, { fontSize: "x-large", children: (0, t.jsxs)(C.f, { me: 7, children: [(0, t.jsx)(L.O, { id: "nDt_PZ" }), (0, t.jsx)(eJ.f, {}), (0, t.jsxs)(eG.K, { display: "flex", alignItems: "center", width: "auto", children: [(0, t.jsx)(eH.f, { htmlFor: "html-block-edit-code", mb: 0, fontSize: "sm", fontWeight: "normal", children: (0, t.jsx)(L.O, { id: "iqPpT1" }) }), (0, t.jsx)(eY.f, { id: "html-block-edit-code", isChecked: "code" === r2, isDisabled: h2, onChange: (e11) => (0, t7.N)(e11.target.checked ? "code" : "prompt"), "data-testid": "html-block-edit-code-toggle" })] })] }) }), (0, t.jsx)(tT.f, { overflowX: "hidden", sx: { scrollbarGutter: "stable" }, display: "flex", flexDirection: "column", pt: 0, children: n2 && ("code" === r2 ? (0, t.jsxs)(tX.f, { spacing: 4, align: "stretch", children: [(0, t.jsx)(tV.f, { label: q.X._({ id: "uyG1Zq" }), initialValue: n2.html || "", updateValue: c2, language: "html", placeholder: q.X._({ id: "CvzgHC" }), height: "calc(var(--100vh) - 230px)" }), (0, t.jsxs)(eG.K, { display: "flex", alignItems: "center", children: [(0, t.jsx)(eY.f, { id: "html-block-interactive", isChecked: !!n2.interactive, onChange: (e11) => u2(e11.target.checked), me: 3 }), (0, t.jsx)(eH.f, { htmlFor: "html-block-interactive", mb: 0, children: (0, t.jsx)(L.O, { id: "CO0shV" }) })] })] }) : (0, t.jsx)(id, { blockId: e10, attrs: n2, initial: o2, isGenerating: h2, runError: f2 })) }), (0, t.jsx)(tz.f, { "data-testid": "html-block-drawer-close" })] })] });
  }, id = ({ blockId: e10, attrs: r2, initial: o2, isGenerating: n2, runError: l2 }) => {
    let a2 = (0, t0.f)(), { user: d2 } = (0, t6.G)(), c2 = d2?.organizations?.find((e11) => e11.id === a2), { openUpsellModal: h2 } = (0, t2.l)(), [f2, u2] = (0, i.useState)(o2.prompt), x2 = (0, t5.m)(t$.B.high, c2), { preset: p2 } = (0, tU.v)((0, t$.k)()), m2 = (0, tK.l)(), [g2, b2] = (0, i.useState)(null), v2 = g2 ?? ("high" === (void 0 === m2 ? p2 : m2) && x2 ? "high" : "medium"), { creditWarning: y2 } = (0, tJ.f)({ cost: io[v2], surface: "edit-card", source: { segmentEvent: j.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_CARD, upsellLocation: "credits.htmlBlock" } }), [w2, k2] = (0, i.useState)(false), S2 = f2.trim(), [E2, T2] = (0, i.useState)(r2.interactive ? "on" : "auto"), z2 = (0, s.S)("htmlBlockAnimations"), _2 = (0, ii.f)((0, Q.g)(Y.Fk)?.settings), [A2, B2] = (0, i.useState)(true), D2 = _2 && A2, P2 = (0, tC.f)((t10) => {
      if (!S2 || n2) return;
      if (y2?.isBlocking) return void y2.cta.onClick?.();
      let i2 = (0, t7.y)(t10.state.doc, e10), r3 = i2 && (0, t3.a)(t10, i2.pos, i2.node.attrs);
      if (!i2 || !r3 || !a2) return void k2(true);
      k2(false);
      let { cardId: s2, cardColorHex: l3, ...d3 } = (0, t3.R)(t10.state.doc, i2.pos), c3 = s2 ? (0, tZ.m)(s2)((0, Q.R)().getState()) : void 0, h3 = { ...d3, ...c3?.title && { heading: c3.title.slice(0, 500) }, ...c3?.text && { text: c3.text.slice(0, 4e3) } }, f3 = o2.language ?? (0, ie.C)(t10.state.doc);
      (0, ie.E)(t10, e10, { workspaceId: a2, prompt: S2, widthPt: r3.widthPt, heightPt: r3.heightPt, interactive: "on" === E2, ..."auto" === E2 && { autoInteractive: true }, ...z2 && { animated: D2 }, powerLevel: v2, language: f3, cardContext: h3 });
    }), { cardColorHex: R2 } = o2, M2 = n2 ? { ...r2, html: "", aiGenerateParams: { prompt: S2 }, aiGenerateStatus: "running" } : r2, F2 = n2 || !!r2.html;
    return (0, t.jsxs)(tX.f, { spacing: 4, align: "stretch", children: [(0, t.jsx)(ih, { blockId: e10, attrs: r2, previewAttrs: M2, showBlock: F2, cardColorHex: R2 }), (0, t.jsxs)(eG.K, { children: [(0, t.jsx)(eH.f, { htmlFor: "html-block-prompt", fontSize: "md", fontWeight: "semibold", mb: 1, children: (0, t.jsx)(L.O, { id: "l5SXrq" }) }), (0, t.jsx)(tN.f, { id: "html-block-prompt", value: f2, onChange: (e11) => u2(e11.target.value), onKeyDown: (e11) => {
      "Enter" === e11.key && (e11.metaKey || e11.ctrlKey) && (e11.preventDefault(), P2());
    }, placeholder: q.X._({ id: "-6qp85" }), rows: 6, isDisabled: n2, "data-testid": "html-block-prompt" }), (0, t.jsx)(eG.v, { children: (0, t.jsx)(L.O, { id: "DtJR8Q" }) })] }), (0, t.jsxs)(tF.f, { columns: z2 ? 2 : 1, spacing: 4, alignItems: "start", children: [(0, t.jsxs)(eG.K, { children: [(0, t.jsx)(eH.f, { id: "html-block-interactive-mode-label", fontSize: "md", fontWeight: "semibold", mb: 1, children: (0, t.jsx)(L.O, { id: "-bpdXv" }) }), (0, t.jsxs)(tB.k, { id: "html-block-interactive-mode", isLazy: true, matchWidth: true, children: [(0, t.jsx)(tD.f, { as: ef.f, variant: "plain", isDisabled: n2, w: "100%", textAlign: "start", justifyContent: "space-between", rightIcon: (0, t.jsx)(W.f, { icon: I.dH }), size: "sm", fontWeight: "normal", "data-testid": "html-block-interactive-mode", "aria-labelledby": "html-block-interactive-mode-label menu-button-html-block-interactive-mode", children: il(E2) }), (0, t.jsx)(tR.f, { minW: "0", children: (0, t.jsx)(tM.f, { type: "radio", value: E2, onChange: (e11) => T2(e11), children: is.map((e11) => (0, t.jsx)(tP.f, { value: e11, children: il(e11) }, e11)) }) })] }), (0, t.jsx)(eG.v, { children: (0, t.jsx)(L.O, { id: "W5Lt2Z" }) })] }), z2 && (0, t.jsxs)(eG.K, { isDisabled: n2 || !_2, children: [(0, t.jsx)(eH.f, { id: "html-block-animate-label", fontSize: "md", fontWeight: "semibold", mb: 1, children: (0, t.jsx)(L.O, { id: "QZhPiN" }) }), (0, t.jsxs)(tB.k, { id: "html-block-animate", isLazy: true, matchWidth: true, children: [(0, t.jsx)(tD.f, { as: ef.f, variant: "plain", isDisabled: n2 || !_2, w: "100%", textAlign: "start", justifyContent: "space-between", rightIcon: (0, t.jsx)(W.f, { icon: I.dH }), size: "sm", fontWeight: "normal", "data-testid": "html-block-animate", "aria-labelledby": "html-block-animate-label menu-button-html-block-animate", children: D2 ? (0, t.jsx)(L.O, { id: "vINBSC" }) : (0, t.jsx)(L.O, { id: "k0VJCT" }) }), (0, t.jsx)(tR.f, { minW: "0", children: (0, t.jsxs)(tM.f, { type: "radio", value: D2 ? "on" : "off", onChange: (e11) => B2("on" === e11), children: [(0, t.jsx)(tP.f, { value: "on", children: (0, t.jsx)(L.O, { id: "vINBSC" }) }), (0, t.jsx)(tP.f, { value: "off", children: (0, t.jsx)(L.O, { id: "k0VJCT" }) })] }) })] }), (0, t.jsx)(eG.v, { children: _2 ? (0, t.jsx)(L.O, { id: "QJgDBK" }) : (0, t.jsx)(L.O, { id: "mO_WR-" }) })] })] }), (0, t.jsxs)(eG.K, { children: [(0, t.jsx)(eH.f, { fontSize: "md", fontWeight: "semibold", mb: 1, children: (0, t.jsx)(L.O, { id: "7wfkXJ" }) }), (0, t.jsxs)(tB.k, { isLazy: true, matchWidth: true, children: [(0, t.jsx)(tD.f, { as: ef.f, variant: "plain", isDisabled: n2, w: "100%", textAlign: "start", justifyContent: "space-between", rightIcon: (0, t.jsx)(W.f, { icon: I.dH }), size: "sm", fontWeight: "normal", "data-testid": "html-block-quality", children: "high" === v2 ? (0, t.jsx)(L.O, { id: "4JBfT2" }) : (0, t.jsx)(L.O, { id: "GHOZfx" }) }), (0, t.jsx)(tR.f, { minW: "0", children: (0, t.jsxs)(tM.f, { type: "radio", value: v2, onChange: (e11) => {
      "high" !== e11 || x2 ? b2(e11) : h2({ segmentEvent: j.o.GAMMA_UPSELL_CALLOUT_AGENT_MODEL_PRESETS, eventProperties: { preset: e11, surface: "htmlBlock" }, upsellLocation: "agentModelPresets", targetFeature: t$.B.high });
    }, children: [(0, t.jsx)(tP.f, { value: "medium", children: (0, t.jsx)(L.O, { id: "GHOZfx" }) }), (0, t.jsx)(tP.f, { value: "high", children: (0, t.jsxs)(C.f, { spacing: 2, children: [(0, t.jsx)(O.f, { as: "span", children: (0, t.jsx)(L.O, { id: "4JBfT2" }) }), (0, t.jsx)(t1.L, { canUseFeature: x2, productFeature: t$.B.high })] }) })] }) })] })] }), y2 && (0, t.jsx)(tq.v, { status: y2.status, title: y2.title, ...(0, tQ._)(y2.cta) }), (0, t.jsx)(ef.f, { variant: "solid", size: "lg", w: "100%", leftIcon: (0, t.jsx)(W.f, { icon: I.zz }), onClick: P2, isDisabled: !S2, isLoading: n2, loadingText: q.X._({ id: "wmZ7Bb" }), "data-testid": "html-block-generate", children: r2.html ? (0, t.jsx)(L.O, { id: "Gems-R" }) : (0, t.jsx)(L.O, { id: "qxKfKB" }) }), (w2 || l2) && (0, t.jsx)(tI.f, { status: "error", children: (0, t.jsx)(tW.f, { fontSize: "sm", children: l2?.errorCode === "not_available" ? (0, t.jsx)(L.O, { id: "d_MtNG" }) : l2?.errorCode === "insufficient_credits" ? (0, t.jsx)(L.O, { id: "uv2c5P" }) : (0, t.jsx)(L.O, { id: "roiv47" }) }) })] });
  }, ic = 4 / 3, ih = ({ blockId: e10, attrs: r2, previewAttrs: o2, showBlock: s2, cardColorHex: n2 }) => {
    let l2 = (0, Q.g)(Y.UK), a2 = (0, Q.g)(Y.VA), d2 = (0, i.useRef)(null), [c2, h2] = (0, i.useState)(0), [f2, u2] = (0, i.useState)(null);
    (0, tH.f)((t10) => {
      if (t10.isDestroyed) return;
      let i2 = (0, t7.y)(t10.state.doc, e10);
      if (!i2) return;
      let o3 = (0, t3.a)(t10, i2.pos, r2);
      if (!o3) return;
      let s3 = t10.view.nodeDOM(i2.pos), n3 = {};
      if (s3 instanceof HTMLElement) {
        let e11 = getComputedStyle(s3);
        for (let t11 = 0; t11 < e11.length; t11++) {
          let i3 = e11.item(t11);
          i3.startsWith("--") && (n3[i3] = e11.getPropertyValue(i3).trim());
        }
        n3.fontSize = e11.fontSize, n3.color = e11.color;
      }
      u2({ widthPx: o3.widthPt * ic, heightPx: o3.heightPt * ic, style: n3 });
    }, [r2, e10]), (0, i.useLayoutEffect)(() => {
      let e11 = d2.current;
      if (!e11) return;
      let t10 = () => h2(e11.clientWidth);
      t10();
      let i2 = new ResizeObserver(t10);
      return i2.observe(e11), () => i2.disconnect();
    }, []);
    let x2 = f2 && c2 ? Math.min(1, c2 / f2.widthPx) : 1;
    return (0, t.jsxs)(v.f, { className: "html-block-drawer-preview", borderRadius: "md", overflow: "hidden", background: n2 ?? (0, t4.f)(l2), css: (0, t8.h)(l2, n2, a2), "data-testid": "html-block-preview", children: [(0, t.jsx)(ir.f, { scopeSelector: ".html-block-drawer-preview" }), (0, t.jsx)(v.f, { ref: d2, width: "100%", children: s2 && f2 ? (0, t.jsx)(v.f, { height: `${f2.heightPx * x2}px`, overflow: "hidden", children: (0, t.jsx)(v.f, { width: `${f2.widthPx}px`, height: `${f2.heightPx}px`, style: f2.style, transform: `scale(${x2})`, transformOrigin: "0 0", sx: { "& > .gml-html-block": { marginBlock: 0 } }, children: (0, t.jsx)(t9.f, { attrs: { ...o2, width: `${f2.widthPx / ic}pt`, height: `${f2.heightPx / ic}pt` }, fillBox: (0, t3.x)(o2) }) }) }) : (0, t.jsx)(v.f, { display: "flex", alignItems: "center", justifyContent: "center", sx: { aspectRatio: "16 / 9" }, bg: "blackAlpha.50", children: (0, t.jsx)(O.f, { fontSize: "sm", color: "gray.700", children: (0, t.jsx)(L.O, { id: "BVuXFt" }) }) }) })] });
  }, iu = () => {
    let e10 = (0, eT.f)(t7.c, (e11) => e11.open);
    return ((0, i.useEffect)(() => () => (0, t7.q)(), []), e10) ? (0, t.jsx)(ia, { blockId: e10.blockId, mode: e10.mode, initial: e10.initial }, e10.blockId) : null;
  };
  var ix = e.i(19654);
  let ip = (0, i.memo)(({ editor: e10, scrollingParentSelector: i2 }) => {
    let n2 = (0, ix.Z)(), l2 = (0, s.S)("insertWidgetBottom"), a2 = (0, s.S)("unifiedBlockSearch"), d2 = (0, tb.g)();
    return (0, t.jsxs)(t.Fragment, { children: [!d2 && (0, t.jsx)(tv.f, { editor: e10, scrollingParentSelector: i2 }), !a2 && !d2 && (l2 ? (0, t.jsx)(eE, { editor: e10 }) : (0, t.jsx)(es, { editor: e10 })), (0, t.jsx)(tf, { editor: e10 }), (0, t.jsx)(tg, { editor: e10 }), (0, t.jsx)(iu, {}), !(0, o.v)() && (0, t.jsx)(tj.f, { editor: e10 }), (0, t.jsx)(r.f, { ...n2, size: "small", inEditorContext: true }), (0, t.jsx)(tO, {})] });
  });
  e.s(["EditorMenus", 0, ip], 867577);
}, 509160, function(e) {
  e.n(e.i(867577));
}]);
