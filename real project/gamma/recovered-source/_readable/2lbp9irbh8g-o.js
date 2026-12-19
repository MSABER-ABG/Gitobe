;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "29498a19-8996-7cd6-7f22-5e8c4eedd519");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 73951, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), s = e.i(969641), r = e.i(613616), a = e.i(775493), l = e.i(112010), n = e.i(588183), o = e.i(751827), d = e.i(892194), c = e.i(707065), m = e.i(182535), h = e.i(358280), g = e.i(198311), u = e.i(501027), f = e.i(921679), x = e.i(191788), p = e.i(618867), b = e.i(48498), v = e.i(418755);
  e.i(734710);
  var j = e.i(78387), y = e.i(468738), w = e.i(276137), C = e.i(772177), S = e.i(219019), k = e.i(335799), O = e.i(970346), T = e.i(676828), I = e.i(344233), E = e.i(865639), R = e.i(965837), A = e.i(774314), P = e.i(918228), K = e.i(550530), D = e.i(524473), z = e.i(541075), F = e.i(408122), _ = e.i(856901), W = e.i(282279), M = e.i(853361), V = e.i(549158), H = e.i(698719), G = e.i(359227);
  e.i(615835);
  var X = e.i(25747);
  e.i(905506);
  var B = e.i(84723), U = e.i(267158), L = e.i(177408), N = e.i(299312);
  let $ = (0, x.memo)(({ title: e2, description: s2, closePanel: r2, stackProps: a2, currentTheme: l2, onShuffleClick: n2, isViewportTallEnough: o2 }) => {
    let c2 = (0, d.W)("gray.600", "gray.400"), m2 = (0, d.W)("gray.400", "gray.500"), h2 = (0, v.t)(), g2 = (0, v.g)(G.S), u2 = (0, v.g)(G.B), f2 = (0, x.useRef)(null), { currentWorkspace: p2 } = (0, X.G)(), [b2, j2] = (0, x.useState)(""), { user: y2 } = (0, X.G)(), w2 = y2?.settings?.needsEditorOnboarding, C2 = (0, v.g)(G.x), { crossWorkspaceSourceTheme: S2 } = (0, L.f)(), k2 = C2 || !!S2 || (0, V.l)(l2?.id), K2 = (0, v.g)((0, M.X)("right")), _2 = (0, W.G)(K2), H2 = (0, x.useCallback)((e3) => {
      h2((0, G.P)({ searchQuery: e3 }));
    }, [h2]), N2 = (0, B.C)(H2, 500), $2 = (0, x.useCallback)((e3) => {
      "search" !== g2 && h2((0, G.n)({ activeView: "search" })), j2(e3), N2(e3);
    }, [N2, h2, g2]), Y2 = (0, x.useCallback)(() => {
      b2.length > 0 && h2((0, G.n)({ activeView: "search" }));
    }, [h2, b2]), J2 = (0, x.useCallback)(() => {
      0 === b2.length && h2((0, G.n)({ activeView: "standard" }));
    }, [h2, b2]), Q2 = (0, x.useCallback)((e3) => {
      let i2 = [...u2];
      u2.includes(e3) ? i2 = i2.filter((i3) => i3 !== e3) : i2.push(e3), h2((0, G.F)({ filterKeywords: i2 }));
    }, [u2, h2]);
    (0, U.f)(() => {
      "search" === g2 || ((0, V.l)(l2?.id) || S2 && S2.id === l2?.id || l2 && l2.workspaceId === p2?.id ? h2((0, G.n)({ activeView: "custom" })) : h2((0, G.n)({ activeView: "standard" })));
    }, [h2, l2, g2, p2, S2], [l2, S2]), (0, x.useEffect)(() => () => {
      h2((0, G.O)());
    }, [h2]);
    let ee2 = { base: "column", md: "row" };
    return (0, i.jsxs)(P.f, { spacing: 4, ...a2, children: [(0, i.jsxs)(P.f, { spacing: 4, children: [(0, i.jsx)(P.f, { spacing: 4, children: (0, i.jsxs)(P.f, { direction: _2 ? ee2[_2] : ee2.base, width: "100%", paddingInlineEnd: r2 ? 8 : void 0, children: [(0, i.jsx)(T.f, { size: "md", mt: "-2", children: e2 }), s2 && (0, i.jsx)(t.f, { display: o2 ? "block" : "none", color: c2, children: s2 })] }) }), (0, i.jsxs)(P.f, { direction: "row", children: [(0, i.jsxs)(R.H, { children: [(0, i.jsx)(A.K, { color: m2, children: (0, i.jsx)(z.f, { icon: D.xq, fixedWidth: true }) }), (0, i.jsx)(E.f, { ref: f2, w: "100%", placeholder: F.X._({ id: "z2C2dv" }), borderRadius: "xl", value: b2, onChange: (e3) => {
      $2(e3.target.value);
    }, onFocus: Y2, onBlur: J2 })] }), (0, i.jsx)(I.f, { icon: (0, i.jsx)(z.f, { icon: D.gU, fixedWidth: true }), onClick: n2, "aria-label": F.X._({ id: "ofUcbc" }) })] }), !w2 && (0, i.jsx)(Z, { activeView: g2 || "", dispatch: h2, showToggle: k2 })] }), (0, i.jsx)(O.f, { in: "standard" === g2, children: (0, i.jsx)(q, { filterKeywords: u2, onTagClick: Q2, isViewportTallEnough: o2 }) })] });
  }), q = (0, x.memo)(({ filterKeywords: e2, onTagClick: t2, isViewportTallEnough: s2 }) => (0, i.jsx)(P.f, { direction: "row", children: (0, i.jsx)(K.b, { children: s2 && Object.keys(H.R).map((s3) => (0, i.jsx)(H.Z, { filterKey: s3, isActive: e2.includes(s3), onClick: () => t2(s3) }, s3)) }) })), Z = (0, x.memo)(({ activeView: e2, dispatch: r2, showToggle: a2 }) => {
    let { toggleButtonColor: l2, selectedButtonBg: n2, selectedButtonHoverBg: o2, unselectedButtonHoverBg: d2 } = (0, N.f)();
    return (0, i.jsx)(i.Fragment, { children: a2 && (0, i.jsxs)(k.f, { variant: "ghost", size: "sm", borderRadius: "full", w: "100%", children: [(0, i.jsx)(s.f, { borderRadius: "md", w: "50%", leftIcon: (0, i.jsx)(z.f, { icon: D.$D, fixedWidth: true }), "data-theme-picker-active-view-button": "custom", variant: "ghost", bg: "custom" === e2 ? n2 : "transparent", color: l2, _hover: { bg: "custom" === e2 ? o2 : d2 }, onClick: () => r2((0, G.n)({ activeView: "custom" })), children: (0, i.jsx)(h.O, { id: "8Tg_JR" }) }), (0, i.jsx)(s.f, { borderRadius: "md", w: "50%", leftIcon: (0, i.jsx)(t.f, { w: 3.5, children: (0, i.jsx)(_.f, {}) }), "data-theme-picker-active-view-button": "standard", variant: "ghost", bg: "standard" === e2 ? n2 : "transparent", color: l2, _hover: { bg: "standard" === e2 ? o2 : d2 }, onClick: () => r2((0, G.n)({ activeView: "standard" })), children: (0, i.jsx)(h.O, { id: "TJBHlP" }) })] }) });
  });
  Z.displayName = "StandardCustomViewToggle", $.displayName = "ThemePickerModalHeader", q.displayName = "ThemePickerFilterTags";
  var Y = e.i(957631);
  e.i(841711);
  var J = e.i(64730), Q = e.i(995324), ee = e.i(550927), ei = e.i(583170), et = e.i(397068), es = e.i(188407), er = e.i(256266), ea = e.i(160396);
  let el = g.f.create(t.f), en = (e2) => {
    let { card: t2, theme: s2, ...r2 } = e2, a2 = (0, x.useMemo)(() => {
      if (t2) return (0, m.createDocWithCards)({}, [t2]);
    }, [t2]);
    return (0, i.jsx)(el, { pointerEvents: "none", shadow: "lg", sx: { "*": { backdropFilter: "none !important", transitionProperty: "background-color, color, border-color, padding, margin, width, maxWidth, fontSize", transitionDuration: ".15s", [`.button .${C.F}`]: { transitionProperty: "none" } }, ".doc-content-wrapper *[data-doc-background-element], .motion-present-mode-bg": { display: "none" }, ".card-wrapper,.card-body,.doc-content-wrapper": { padding: 0, margin: 0, minHeight: "auto" }, "[data-card-body]": { "--card-color-transparent": "var(--card-color)", "--card-background-color": "var(--card-color)", "--card-width": "60rem" }, ".logo": { display: "none" } }, ...r2, children: a2 && s2 && (0, i.jsx)(ee.f, { content: a2, initialContent: a2, theme: s2 }) });
  }, eo = (e2, i2, t2) => {
    let s2 = 0, r2 = (e3) => e3.content?.map((e4) => {
      let a2 = { ...e4, attrs: { ...e4.attrs } };
      if ("image" === e4.type) {
        let e5 = i2.shift();
        e5 && (a2.attrs.src = e5.imageUrl, a2.attrs.tempUrl = e5.imageUrl);
      }
      if ("cardAccentLayoutItem" === e4.type && e4.attrs?.background?.image?.src) {
        let e5 = t2?.config?.accentBackgrounds?.[s2];
        e5 && (s2++, a2.attrs.background = e5);
      }
      if ("smartLayoutCell" === e4.type && e4.attrs?.image?.src === "custom") {
        let e5 = i2.shift();
        e5 && (a2.attrs.image.src = e5.imageUrl, a2.attrs.image.tempUrl = e5.imageUrl);
      }
      return e4.content && (a2.content = r2(a2)), a2;
    });
    return Object.assign({}, e2, { content: r2(e2) });
  }, ed = ({ lightweightPreview: e2, previewingTheme: s2, images: a2, onShuffleClick: l2, onConfirmTheme: n2, onClose: o2, setPreviewingThemeId: d2, isViewportTallEnough: m2, shouldReduceCardRotation: h2 }) => (0, i.jsxs)(i.Fragment, { children: [!e2 && (0, i.jsx)(ei.f, {}), (0, i.jsxs)(r.f, { direction: "column", flex: 1, minH: { base: 0, sm: "auto" }, children: [(0, i.jsxs)(r.f, { zIndex: 1, py: 0, "data-theme-desktop-root": true, position: "relative", flex: { base: 1, sm: "initial" }, minH: { base: 0, sm: "auto" }, overflow: { base: "hidden", sm: "visible" }, children: [(0, i.jsx)(c.B, { styles: { html: { overflowX: "hidden", overflowY: "auto" } } }), (0, i.jsx)(ec, { previewingTheme: s2, onShuffleClick: l2, setPreviewingThemeId: d2, isViewportTallEnough: m2 }), (0, i.jsx)(r.f, { overflow: "hidden", py: 2, flex: 1, display: { base: "none", lg: "flex" }, children: s2 && (e2 ? (0, i.jsx)(t.f, { alignSelf: "center", w: "full", minW: 0, p: 8, children: (0, i.jsx)(w.f, { theme: s2, heightEm: 12 }) }) : (0, i.jsx)(eh, { images: a2, selectedTheme: s2, isViewportTallEnough: m2, shouldReduceCardRotation: h2 })) })] }), (0, i.jsx)(em, { canConfirm: !!s2, onConfirmTheme: n2, onClose: o2, isViewportTallEnough: m2 })] })] }), ec = ({ previewingTheme: e2, onShuffleClick: t2, setPreviewingThemeId: s2, isViewportTallEnough: a2 }) => {
    let l2 = (0, d.W)("rgba(255, 255, 255, 0.84)", "elevation.2");
    return (0, i.jsxs)(r.f, { w: { base: "100%", lg: "420px" }, p: 6, pb: 0, direction: "column", justifyContent: { base: "flex-start", sm: "center" }, bg: l2, h: { base: "auto", sm: "calc(100vh - var(--chakra-sizes-20))" }, borderStartStartRadius: "lg", borderStartEndRadius: { base: "lg", lg: "none" }, maxH: { base: "none", sm: "80vh" }, position: "sticky", _after: { content: '""', position: "absolute", top: 0, right: "-8px", bottom: 0, width: "8px", bg: "linear-gradient(to right, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0))", pointerEvents: "none" }, children: [(0, i.jsx)($, { title: (0, i.jsx)(h.O, { id: "G_BErF" }), description: (0, i.jsx)(h.O, { id: "iFxdr1" }), stackProps: { pb: a2 ? 4 : 2 }, currentTheme: e2, onShuffleClick: t2, isViewportTallEnough: a2 }), (0, i.jsx)(S.d, { shouldScrollToCurrent: true, currentTheme: e2, setTheme: (e3) => s2(e3?.id), flexProps: { mx: -6, px: 3, overflowY: "scroll", overflowX: "hidden" }, disableEditing: true })] });
  }, em = ({ canConfirm: e2, onConfirmTheme: t2, onClose: a2, isViewportTallEnough: l2 }) => {
    let n2 = (0, d.W)("white", "elevation.2"), o2 = (0, d.W)("gray.200", "gray.700");
    return (0, i.jsxs)(r.f, { direction: { base: "column-reverse", lg: "row" }, justifyContent: "flex-end", borderTop: "1px solid", borderColor: o2, bg: n2, p: l2 ? 4 : 2, pb: { base: "max(env(safe-area-inset-bottom), var(--chakra-space-4))", sm: l2 ? 4 : 2 }, gap: 2, borderBottomRadius: "lg", children: [(0, i.jsx)(s.f, { w: { base: "100%", lg: "200px" }, onClick: a2, size: l2 ? "md" : "sm", children: (0, i.jsx)(h.O, { id: "dEgA5A" }) }), (0, i.jsx)(s.f, { w: { base: "100%", lg: "200px" }, onClick: t2, isDisabled: !e2, variant: "solid", size: l2 ? "md" : "sm", children: (0, i.jsx)(h.O, { id: "9KqPc-" }) })] });
  }, eh = ({ images: e2, selectedTheme: t2, isViewportTallEnough: s2, shouldReduceCardRotation: a2 }) => {
    let l2 = (0, es.Z)({ base: 175, "4xl": 400 }) || 0, n2 = (0, x.useMemo)(() => eo((0, f.default)((0, b.f)()), (0, f.default)(e2), t2).content[0].content || [], [t2, e2]), o2 = (0, es.Z)({ base: 1, xl: 2 }) || 0, d2 = (0, es.Z)({ base: 0.3, sm: 0.4, md: 0.5, lg: 0.56, xl: 0.66 });
    return (0, i.jsxs)(r.f, { direction: "column", pos: "relative", flex: 1, transform: `scale(${d2})`, transition: "transform 0.3s ease-in-out", justifyContent: "center", alignItems: "center", "data-id": "theme-picker-desktop-cards", children: [(0, i.jsx)(en, { pos: "absolute", theme: t2, card: n2[2], initial: { opacity: 0 }, animate: { opacity: 1, translateX: 0, transition: { opacity: { duration: 0.5, delay: 0, ease: "easeOut" }, default: { duration: 2, ease: "easeOut" } } }, zIndex: 1 }), (0, i.jsx)(en, { pos: "absolute", theme: t2, card: n2[0], initial: { translateX: 0, opacity: 0 }, animate: { translateX: 0, translateY: a2 ? l2 / 1.5 : l2, rotate: a2 ? -o2 / 1.5 : -o2, opacity: +!!s2, transition: { default: { duration: 2, delay: 0.5, ease: "easeOut" }, opacity: { duration: 0.5, ease: "easeOut" } } } }), (0, i.jsx)(en, { pos: "absolute", theme: t2, card: n2[1], initial: { translateX: 0, opacity: 0 }, transformOrigin: "center", animate: { translateX: -0, translateY: a2 ? -l2 / 2.5 : -l2, rotate: a2 ? o2 / 2.5 : o2, opacity: +!!s2, transition: { default: { duration: 2, delay: 0.5, ease: "easeOut" }, opacity: { duration: 0.5, ease: "easeOut" } } } })] });
  };
  e.s(["ANIMATED_CARDS_ROTATION_THRESHOLD", 0, 850, "THEME_PICKER_MODAL_MIN_HEIGHT", 0, 700, "ThemePickerModal", 0, ({ lightweightPreview: e2 = false, autoSelectFirstTheme: t2 = true, themeId: s2, setThemeId: r2, isOpen: c2, onClose: m2, images: h2 }) => {
    let g2 = (0, y.T)();
    (0, Y.f)();
    let f2 = (0, v.g)(G.L), b2 = (0, v.g)(p.K), w2 = (0, d.W)("white", "elevation.3"), [C2, k2] = (0, x.useState)(s2), O2 = C2 ? f2?.find((e3) => e3.id === C2) : t2 ? f2?.[0] : void 0, T2 = (0, et.N)(O2 || (0, Q.e)()), I2 = (0, J.f)(O2 || (0, Q.e)()), E2 = (0, et.u)(T2, I2), [R2, A2] = (0, x.useState)(true), [P2, K2] = (0, x.useState)(false), D2 = (0, x.useCallback)(() => {
      let e3 = window.innerHeight;
      e3 <= 700 ? A2(false) : A2(true), e3 <= 850 ? K2(true) : K2(false);
    }, [A2, K2]), z2 = (0, B.m)(D2, 100);
    (0, x.useEffect)(() => (D2(), window.addEventListener("resize", z2), () => {
      window.removeEventListener("resize", z2);
    }), [D2, z2]);
    let F2 = (0, x.useCallback)(() => {
      O2 && (r2(O2.id), g2?.track(j.o.AI_DOC_CREATION_THEME_CLICKED, { themeId: O2.id, device: (0, er.R)(), generationType: b2, source: "theme-picker-modal" }), m2());
    }, [O2, r2, g2, b2, m2]), _2 = (0, x.useCallback)(() => {
      if (!f2?.length) return;
      let e3 = (0, u.default)(f2);
      if (e3) {
        var i2;
        k2(e3.id), (i2 = e3.id) && requestAnimationFrame(() => document.querySelector(`${S.Z} [data-theme-id="${i2}"]`)?.scrollIntoView({ behavior: "smooth" }));
      }
    }, [f2]);
    return (0, x.useEffect)(function() {
      !e2 && f2 && 0 !== f2.length && Promise.all(f2.map((e3) => {
        e3.config.accentBackgrounds?.[0]?.image?.src && (0, ea.S)(e3.config.accentBackgrounds?.[0].image?.src), e3.config.accentBackgrounds?.[1]?.image?.src && (0, ea.S)(e3.config.accentBackgrounds?.[1].image?.src);
      }));
    }, [f2, e2]), (0, i.jsxs)(a.n, { isOpen: c2, onClose: m2, size: { base: "full", sm: "lg", lg: "6xl" }, scrollBehavior: "inside", "data-theme-picker-modal": true, trapFocus: false, children: [(0, i.jsx)(o.f, {}), (0, i.jsxs)(n.f, { position: "relative", maxH: { base: "100dvh", sm: "96vh" }, transitionProperty: "background-color, background-image", transitionDuration: "1s", inset: "0px", ...E2, children: [(0, i.jsx)(l.f, { zIndex: 2, bg: w2, m: 2, mt: { base: "max(env(safe-area-inset-top), var(--chakra-space-3))", sm: 2 } }), (0, i.jsx)(ed, { lightweightPreview: e2, previewingTheme: O2, images: h2, onShuffleClick: _2, onConfirmTheme: F2, onClose: m2, setPreviewingThemeId: k2, isViewportTallEnough: R2, shouldReduceCardRotation: P2 })] })] });
  }, "assignImages", 0, eo], 73951);
}, 467168, 341093, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(860686), s = e.i(96095), r = e.i(191788), a = e.i(820786);
  e.i(144786);
  var l = e.i(275316), n = e.i(418755);
  e.i(734710);
  var o = e.i(78387), d = e.i(468738), c = e.i(818104), m = e.i(957631), h = e.i(359227);
  e.i(615835);
  var g = e.i(25747), u = e.i(256266), f = e.i(802312), x = e.i(618867);
  e.s(["s", 0, 2, "c", 0, 4, "F", 0, 5, "w", 0, 4, "u", 0, 4, "Q", 0, 2], 341093);
  let p = ({ themes: e2, selectedThemeHistory: s2, themeId: r2, onThemeClick: a2, previewHeightEm: l2 = 8, variant: n2 = "ghost", compact: o2, columns: d2 }) => (0, i.jsx)(t.f, { templateColumns: { base: "repeat(2, 1fr)", md: `repeat(${d2 ?? 3}, 1fr)` }, gap: l2 / 2, children: s2.map((t2) => {
    let s3 = e2.find((e3) => e3.id === t2);
    return s3 ? (0, i.jsx)(c.f, { theme: s3, isChecked: r2 === t2, onThemeClicked: (e3) => a2(e3.id), variant: n2, disableEditing: true, previewHeightEm: l2, compact: o2 }, t2) : null;
  }) }), b = () => (0, i.jsx)(t.f, { templateColumns: { base: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: 2, children: Array.from({ length: 6 }).map((e2, t2) => (0, i.jsx)(s.f, { height: "160px" }, t2)) });
  e.s(["f", 0, ({ themeId: e2, setThemeId: t2, previewHeightEm: s2, variant: c2 = "ghost", compact: v = false, columns: j, maxItems: y }) => {
    let w = (0, d.T)(), C = (0, n.t)(), S = (0, n.g)(x.K), { hasInitialized: k } = (0, l.Y)(), { isLoadingThemes: O } = (0, m.f)(), T = (0, n.g)(h.L), I = (0, n.g)(x.m), { localThemeHistory: E } = (0, a.e)(), [R, A] = (0, r.useState)(false), P = (0, g.G)().currentWorkspace?.defaultThemeId;
    (0, r.useEffect)(() => {
      if (0 === T.length || O || !k || R) return;
      let i2 = (0, a.U)(T.map((e3) => e3.id), { currentThemeId: e2 || P, recentThemeIds: E.filter((e3) => T.some((i3) => i3.id === e3)).slice(0, 3), count: f.k });
      C((0, x.x)(i2)), e2 || t2(i2[0]), A(true);
    }, [P, C, t2, e2, T, O, k, R, E]);
    let K = (0, r.useCallback)((e3) => {
      t2(e3), w?.track(o.o.AI_DOC_CREATION_THEME_CLICKED, { themeId: e3 || "none", device: (0, u.R)(), generationType: S, source: "condensed-theme-picker" });
    }, [w, S, t2]);
    return O ? (0, i.jsx)(b, {}) : (0, i.jsx)(p, { variant: c2, themes: T, selectedThemeHistory: y ? I.slice(0, y) : I, themeId: e2 || "", onThemeClick: K, previewHeightEm: s2, compact: v, columns: j });
  }], 467168);
}, 881231, (e) => {
  "use strict";
  e.s(["f", () => L], 881231);
  var i = e.i(391398), t = e.i(613616), s = e.i(996651), r = e.i(843946), a = e.i(918228), l = e.i(156518), n = e.i(887527), o = e.i(963912), d = e.i(654656), c = e.i(550530), m = e.i(892194), h = e.i(707065), g = e.i(575084), u = e.i(541075), f = e.i(358280), x = e.i(408122), p = e.i(191788), b = e.i(227909), v = e.i(428683), j = e.i(555145), y = e.i(818315), w = e.i(641295), C = e.i(406112), S = e.i(524473), k = e.i(802312);
  e.i(144786);
  var O = e.i(849187), T = e.i(297391), I = e.i(639243), E = e.i(495693), R = e.i(161334), A = e.i(376210), P = e.i(236336), K = e.i(444572), D = e.i(204708);
  e.i(832019);
  var z = e.i(736386), F = e.i(418755), _ = e.i(35585), W = e.i(824109), M = e.i(643382);
  let V = ({ settings: e2, modelFilter: t2, imageArtStyleColumns: a2, context: l2, isDisabled: n2 }) => {
    let o2 = (0, p.useId)();
    return (0, i.jsxs)(d.f, { spacing: 4, align: "stretch", children: [(0, i.jsxs)(s.K, { children: [(0, i.jsx)(r.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(f.O, { id: "hAcO3j" }) }), (0, i.jsx)(W.f, { preset: "custom", onPresetChange: e2.artStyle.onPresetChange, prompt: e2.artStyle.prompt, onArtStylePromptChange: e2.artStyle.onPromptChange, columns: a2, styleReferences: e2.artStyle.styleReferences, hidePresetSelector: true, isDisabled: n2 })] }), (0, i.jsxs)(s.K, { children: [(0, i.jsx)(r.f, { fontSize: "sm", fontWeight: "semibold", id: o2, children: (0, i.jsx)(f.O, { id: "GVuOrw" }) }), (0, i.jsx)(M.f, { value: e2.model.value, setValue: e2.model.onChange, autoselect: e2.model.autoselect, hasStyleReferences: !!e2.artStyle.styleReferences?.entries.length, labelId: o2, modelFilter: t2, context: l2, isDisabled: n2 })] })] });
  };
  var H = e.i(463518);
  let G = ({ settings: e2, modelFilter: s2, isAiImages: r2, providerFilter: a2, selectedStyleKey: l2, setSelectedStyleKey: o2, availableStyleKeys: c2, setAvailableStyleKeys: m2, imageArtStyleColumns: h2, context: g2, isDisabled: u2 }) => {
    let b2 = l2 === R.f, [v2, j2] = (0, p.useState)("Suggested"), y2 = (0, O.S)("chargeGeneratorCredits"), { product: W2 } = (0, z.l)(), M2 = g2 !== T.Z.GENERATOR || y2, G2 = (0, F.g)(_.m), { result: B2 } = (0, I.E)({ workspaceId: G2 ?? void 0, styleReferenceKey: r2 && !b2 ? l2 : void 0 }), U2 = (0, p.useMemo)(() => {
      if (!B2) return;
      let i2 = e2.artStyle.styledImageModelOverride;
      return i2 ? B2.models.find((e3) => e3.id === i2) : B2.models.find((e3) => e3.id === B2.autoModelId);
    }, [B2, e2.artStyle.styledImageModelOverride]), N2 = U2?.creditsPerImage, $2 = M2 || null != U2 && (0, T.a)(U2.id, W2), q2 = (0, w.f)({ base: 3, md: 4 }) ?? 4, Z = null !== W2, Y = (0, p.useMemo)(() => (0, k.i)()[0], []), J = (0, p.useMemo)(() => (0, A.U)(v2, { isPaid: Z }), [v2, Z]), Q = (0, p.useMemo)(() => (0, A.S)(J, q2, l2 ?? Y), [J, q2, l2, Y]), { isOpen: ee, onOpen: ei, onClose: et } = (0, C.f)(), es = (0, p.useCallback)((i2) => {
      o2?.(i2), e2.artStyle.onStyledImageModelOverrideChange(void 0), i2 === R.f && e2.artStyle.onPresetChange("custom");
    }, [o2, e2.artStyle]), er = (0, p.useCallback)((i2) => {
      if (o2?.(i2), e2.artStyle.onStyledImageModelOverrideChange(void 0), "Suggested" !== v2) {
        let e3 = (0, A.u)(i2);
        e3 && j2(e3);
      }
    }, [o2, v2, e2.artStyle]);
    return (0, p.useEffect)(() => {
      if (r2 && !b2 && Q.length && !u2 && !l2) {
        let e3 = Y && A.r[Y] && J.includes(Y) ? Y : Q[0];
        o2?.(e3);
      }
    }, [r2, o2, b2, l2, Q, Y, J, u2]), (0, i.jsxs)(d.f, { align: "stretch", spacing: 3, children: [(0, i.jsx)(n.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(f.O, { id: "qA0pmh" }) }), (0, i.jsx)(H.k, { providerKey: e2.provider.value, provider: D.S[e2.provider.value] || D.S.aiGenerated, setProvider: e2.provider.onChange, providerFilter: a2, hasAccentImages: e2.hasAccentImages, isDisabled: u2, creditsPerImage: "aiGenerated" === e2.provider.value && !b2 && $2 ? N2 : void 0 }), r2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(n.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(f.O, { id: "xdTFGw" }) }), (0, i.jsx)(K.f, { activeTab: v2, onTabChange: j2, isDisabled: u2 }), (0, i.jsxs)(t.f, { gap: 2, overflowX: "auto", sx: { "&::-webkit-scrollbar": { display: "none" } }, children: [Q.map((e3) => {
      let t2 = A.r[e3], s3 = t2?.previewImages?.[0], r3 = !b2 && l2 === e3;
      return (0, i.jsx)(X, { imageUrl: s3, label: t2.name(), isSelected: r3, onClick: () => es(e3), isDisabled: u2 }, e3);
    }), (0, i.jsx)(X, { icon: S.ux, label: x.X._({ id: "E5JYrJ" }), isSelected: b2, onClick: () => es(R.f), isDisabled: u2 }, R.f), (0, i.jsx)(X, { imageUrl: "/images/view-more-styles.png", imageBg: "white", imageObjectFit: "contain", label: x.X._({ id: "mbtXQV" }), isSelected: false, onClick: ei, isDisabled: u2 }, "view-more")] }), b2 ? (0, i.jsx)(V, { settings: e2, modelFilter: s2, imageArtStyleColumns: h2, context: g2, isDisabled: u2 }) : "aiGenerated" === e2.provider.value ? (0, i.jsxs)(d.f, { align: "stretch", spacing: 2, children: [(0, i.jsx)(n.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(f.O, { id: "GVuOrw" }) }), (0, i.jsx)(E.f, { workspaceId: G2 ?? void 0, styleReferenceKey: l2, selectedModelId: e2.artStyle.styledImageModelOverride, onSelectModel: e2.artStyle.onStyledImageModelOverrideChange, showCost: M2, isDisabled: u2 })] }) : null, (0, i.jsx)(P.f, { isOpen: ee, onClose: et, selectedKey: l2, onSelect: er })] }) : (0, i.jsx)(L, { settings: e2, providerFilter: a2, modelFilter: s2, imageArtStyleColumns: h2, context: g2, hideProvider: true, isDisabled: u2 })] });
  }, X = ({ imageUrl: e2, icon: t2, label: s2, isSelected: r2, onClick: a2, imageBg: l2, imageObjectFit: o2, isDisabled: c2 }) => (0, i.jsxs)(d.f, { spacing: 0, cursor: c2 ? "not-allowed" : "pointer", onClick: c2 ? void 0 : a2, borderRadius: "lg", border: "1px solid", borderColor: r2 ? "blue.500" : "gray.200", bg: r2 ? "blue.50" : "white", p: 2, pb: s2 ? 1.5 : 2, transition: "all 0.15s", flex: "1 0 0", minW: "56px", opacity: c2 ? 0.6 : 1, _hover: c2 ? void 0 : { borderColor: r2 ? "blue.500" : "gray.400", shadow: "sm" }, children: [(0, i.jsx)(v.f, { w: "100%", position: "relative", sx: { aspectRatio: "1" }, borderRadius: "md", overflow: "hidden", bg: l2 ?? "gray.100", display: "flex", alignItems: "center", justifyContent: "center", children: e2 ? (0, i.jsx)(y.f, { src: e2, alt: s2 ?? "", position: "absolute", inset: 0, w: "100%", h: "100%", objectFit: o2 ?? "cover" }) : t2 ? (0, i.jsx)(u.f, { icon: t2, size: "lg", color: "var(--chakra-colors-gray-500)" }) : null }), s2 && (0, i.jsxs)(j.f, { spacing: 1.5, justify: "start", w: "100%", mt: 1.5, ps: 0.5, children: [r2 && (0, i.jsx)(b.f, { w: 2.5, h: "auto", color: "blue.600", flexShrink: 0 }), (0, i.jsx)(n.f, { fontSize: "xs", fontWeight: "medium", color: r2 ? "blue.600" : "gray.700", noOfLines: 1, textAlign: "start", children: s2 })] })] });
  var B = e.i(97317);
  let U = h.q`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`, L = ({ settings: e2, providerFilter: t2, modelFilter: a2, imageArtStyleColumns: l2, context: n2, hideProvider: o2 = false, deckStyledMode: c2, onMediaLibraryReferenceClick: m2, isDisabled: h2 }) => {
    let g2 = e2.provider.value, u2 = H.n[g2]?.isAiGenerated, x2 = D.S[g2] || D.S.aiGenerated, p2 = a2 ?? H.n[g2]?.modelPickerFilter;
    return c2 ? (0, i.jsx)(G, { settings: e2, modelFilter: p2, isAiImages: !!u2, providerFilter: t2, selectedStyleKey: c2.selectedStyleKey, setSelectedStyleKey: c2.onStyleKeyChange, availableStyleKeys: c2.availableStyleKeys, setAvailableStyleKeys: c2.onAvailableStyleKeysChange, imageArtStyleColumns: l2, context: n2, isDisabled: h2 }) : (0, i.jsxs)(d.f, { spacing: 4, align: "stretch", children: [!o2 && (0, i.jsxs)(s.K, { children: [(0, i.jsx)(r.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(f.O, { id: "qA0pmh" }) }), (0, i.jsx)(H.k, { providerKey: g2, provider: x2, setProvider: e2.provider.onChange, providerFilter: t2, hasAccentImages: e2.hasAccentImages, isDisabled: h2 })] }), e2.license && "web" === g2 && (0, i.jsxs)(s.K, { children: [(0, i.jsx)(r.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(f.O, { id: "6TSHCF" }) }), (0, i.jsx)(B.T, { value: e2.license.value, onChange: e2.license.onChange, isDisabled: h2 })] }), u2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(N, { settings: e2, modelFilter: p2, context: n2, isDisabled: h2 }), (0, i.jsxs)(s.K, { children: [(0, i.jsx)(r.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(f.O, { id: "hAcO3j" }) }), (0, i.jsx)(W.f, { preset: e2.artStyle.preset, onPresetChange: e2.artStyle.onPresetChange, prompt: e2.artStyle.prompt, onArtStylePromptChange: e2.artStyle.onPromptChange, columns: l2, styleReferences: e2.artStyle.styleReferences, onMediaLibraryReferenceClick: m2, isDisabled: h2 })] }), e2.keywords && (0, i.jsx)($, { settings: { ...e2, keywords: e2.keywords }, isDisabled: h2 })] })] });
  }, N = ({ settings: e2, modelFilter: t2, context: a2, isDisabled: l2 }) => {
    let n2 = (0, p.useId)();
    return (0, i.jsxs)(s.K, { children: [(0, i.jsx)(r.f, { fontSize: "sm", fontWeight: "semibold", id: n2, children: (0, i.jsx)(f.O, { id: "GVuOrw" }) }), (0, i.jsx)(M.f, { value: e2.model.value, setValue: e2.model.onChange, autoselect: e2.model.autoselect, hasStyleReferences: "custom" === e2.artStyle.preset && !!e2.artStyle.styleReferences?.entries.length, labelId: n2, modelFilter: t2, context: a2, isDisabled: l2 })] });
  }, $ = ({ settings: e2, isDisabled: t2 }) => {
    let l2 = (0, m.W)("gray.600", "gray.400"), { value: d2, onChange: h2 } = e2.keywords, g2 = (e2.keywords.suggestions ?? []).filter((e3) => !d2.includes(e3)).slice(0, 4);
    return (0, i.jsxs)(s.K, { children: [(0, i.jsx)(r.f, { fontSize: "sm", fontWeight: "semibold", mb: 0, children: (0, i.jsx)(f.O, { id: "3BIxra" }) }), (0, i.jsxs)(a.f, { direction: "column", gap: 1.5, children: [(0, i.jsx)(n.f, { fontSize: "sm", color: l2, children: (0, i.jsx)(f.O, { id: "U6_XPk" }) }), (0, i.jsx)(o.f, { onChange: (e3) => h2(e3.target.value), value: d2, placeholder: x.X._({ id: "LLAa_9" }), resize: "none", fontSize: "sm", rows: 1, isDisabled: t2 }), (0, i.jsx)(c.b, { mt: 1, children: g2.map((e3) => (0, i.jsx)(q, { keyword: e3, onClick: () => {
      h2(d2 ? `${d2}, ${e3}` : e3);
    }, isDisabled: t2 }, e3)) })] })] });
  }, q = (0, p.memo)(({ keyword: e2, onClick: s2, isDisabled: r2 }) => {
    let a2 = (0, m.W)("gray.600", "gray.500");
    return (0, i.jsx)(l.E, { cursor: r2 ? "not-allowed" : "pointer", colorScheme: "gray", boxShadow: "sm", borderRadius: 16, animation: `${U} .7s ease-in-out`, _hover: r2 ? void 0 : { color: "white", bg: a2 }, onClick: r2 ? void 0 : s2, opacity: r2 ? 0.6 : 1, children: (0, i.jsxs)(t.f, { align: "center", gap: 1, children: [(0, i.jsx)(u.f, { icon: g.XZ, size: "xs" }), e2] }) });
  });
  q.displayName = "ExtraKeywordsTag";
}]);
