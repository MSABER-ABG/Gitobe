;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "23f31a0d-9817-3a48-1280-2eb6a0f693c3");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 312074, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(892194), s = e.i(408122), n = e.i(191788), l = e.i(299166), a = e.i(577754);
  let o = (e2) => ({ separatorColor: (0, r.W)(e2 ? "whiteAlpha.600" : "gray.200", "whiteAlpha.600"), borderHoverColor: (0, r.W)(e2 ? void 0 : "blue.200", void 0), textColor: (0, r.W)(e2 ? "gray.50" : "gray.800", "gray.50"), secondaryTextColor: (0, r.W)(e2 ? "gray.400" : "gray.600", "gray.400"), editedTextColor: (0, r.W)(e2 ? "gray.200" : "gray.950", "gray.200"), lastItemColor: (0, r.W)(e2 ? "gray.500" : "gray.400", "gray.500") }), d = (0, n.memo)(({ isDark: e2, iconButtonProps: r2, boxProps: n2 }) => {
    let { separatorColor: d2, borderHoverColor: c } = o(e2);
    return (0, i.jsx)(a.n, { "aria-label": s.X._({ id: "i0qMbr" }), role: "group", borderRadius: "md", border: "none", icon: (0, i.jsx)(t.f, { boxSize: 8, border: "1px solid", borderColor: d2, p: "0.3rem", transitionProperty: "border-color", transitionDuration: "normal", _groupHover: { borderColor: c }, borderRadius: "md", ...n2, children: (0, i.jsx)(l.f, {}) }), ...r2 });
  });
  d.displayName = "GammaHomeButton", e.s(["H", 0, d, "N", 0, o]);
}, 9072, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(743373), r = e.i(612748), s = e.i(428683), n = e.i(969641), l = e.i(555145), a = e.i(721455), o = e.i(148318), d = e.i(826480), c = e.i(932786), f = e.i(285042), x = e.i(704273), h = e.i(935020), u = e.i(918228), j = e.i(887527), m = e.i(892194), g = e.i(406112), p = e.i(481539), v = e.i(524473), b = e.i(541075);
  e.i(828525);
  var y = e.i(896620), C = e.i(358280), O = e.i(191788), w = e.i(367792), k = e.i(606004), S = e.i(613616), A = e.i(435586);
  e.i(144786);
  var _ = e.i(849187);
  e.i(832019);
  var I = e.i(736386), P = e.i(180078), M = e.i(399839), L = e.i(164190);
  let T = (0, P.f)(({ modalId: e2 = "ai-credits-modal", segmentEvent: t2, upsellLocation: r2, isDark: s2, ...n2 }) => {
    let { credits: l2, lowCreditStatus: a2, onAICreditsModalOpen: o2, onAICreditsModalClose: d2, isAICreditsModalOpen: c2 } = (0, A.f)(e2), { product: f2 } = (0, I.l)(), x2 = (0, _.S)("planCreditsLaunch"), h2 = (0, m.W)("gray.50", "elevation.2");
    return f2 && !x2 ? null : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(S.f, { bg: h2, p: 2, mx: -2, mb: -2, borderBottomRadius: "xl", alignItems: "center", justifyContent: "center", ...n2, children: (0, i.jsx)(L.f, { credits: l2, onClick: o2, lowCreditStatus: a2, isDark: s2 }) }), (0, i.jsx)(M.f, { isOpen: c2, onOpen: o2, onClose: d2, segmentEvent: t2, upsellLocation: r2 })] });
  });
  var W = e.i(951986), R = e.i(816350), z = e.i(325059), D = e.i(200456);
  e.i(734710);
  var E = e.i(78387), F = e.i(625126);
  e.i(615835);
  var N = e.i(25747), V = e.i(839395), U = e.i(460108), B = e.i(726261), G = e.i(188407);
  let H = { maxWidth: "sm", whiteSpace: "break-spaces" }, K = (0, O.memo)(({ showRing: e2 }) => {
    let O2 = (0, m.W)("gray.500", "gray.400"), S2 = (0, m.W)("var(--chakra-colors-gray-300)", "var(--chakra-colors-gray-600)"), { isInOfflineMode: A2 } = (0, k.f)(), { user: _2, anonymousUser: P2, isUserLoading: M2, color: L2, currentWorkspace: K2 } = (0, N.G)(), X = (_2?.organizations?.length ?? 0) > 1, $ = K2?.name ? (0, p.d)({ string: K2.name }) : void 0, { product: Z, openUpsellModal: q } = (0, I.l)(), { isOpen: J, onOpen: Q, onClose: Y } = (0, g.f)({ id: "locale-modal-profile-menu" }), ee = (0, R.d)(), ei = (0, z.i)(), et = (0, G.Z)(["xs", "sm"]), er = { ...P2 }, { displayName: es, profileImageUrl: en } = _2 || er, { isOpen: el, onOpen: ea, onClose: eo } = (0, g.f)({ id: "user-settings-modal" }), { isOpen: ed, onOpen: ec, onClose: ef } = (0, g.f)({ id: "account-delete-modal" }), ex = K2?.name;
    return (0, i.jsxs)(a.k, { placement: "bottom-end", children: [(0, i.jsx)(y.f, { maxWidth: "320px", wordBreak: "break-word", label: A2 ? (0, i.jsx)(C.O, { id: "ysdDIA" }) : _2 ? (0, i.jsxs)(u.f, { spacing: 0, className: F.f, children: [(0, i.jsx)(j.f, { fontWeight: "bold", children: es }), X && ex && (0, i.jsx)(j.f, { color: "gray.300", fontWeight: "500", fontSize: "xs", children: ex })] }) : (0, i.jsx)(s.f, { className: F.f, children: es }), placement: "bottom-end", children: (0, i.jsx)(o.f, { tabIndex: 0, as: n.f, variant: "unstyled", h: "fit-content", className: `profile-menu-avatar ${F.f}`, borderRadius: "full", minW: "auto", _hover: { shadow: `0 0 0 3px ${S2}` }, onDragStart: (e3) => e3.preventDefault(), children: (0, i.jsx)(t.E, { bg: L2.value, color: L2.isDark ? "white" : "black", border: e2 ? `solid 2px ${L2.value}` : "solid 2px var(--chakra-colors-gray-50)", shadow: e2 ? "base" : void 0, outline: "none", name: M2 ? void 0 : es, src: en, size: et, transition: "box-shadow 150ms ease-out", children: X && K2 && (0, i.jsx)(r.f, { boxSize: "1.3em", border: "1.5px solid white", borderRadius: "full", bg: $ || "gray.400", zIndex: 1e3, transform: ei ? "translate(-25%, 25%)" : void 0, children: (0, i.jsx)(t.E, { name: K2.name || void 0, src: K2.logoUrl || void 0, bg: K2.logoUrl ? "transparent" : $, size: "full", w: "100%", fontSize: "1.3em", h: "100%", pointerEvents: "all" }) }) }) }) }), (0, i.jsx)(h.f, { children: (0, i.jsx)(x.f, { className: F.f, zIndex: "popover", maxW: "320px", children: _2 ? (0, i.jsx)(i.Fragment, { children: (0, i.jsxs)(c.f, { sx: H, children: [(0, i.jsxs)(l.f, { spacing: 3, px: 2, py: 1, alignItems: "center", children: [(0, i.jsx)(t.E, { name: M2 ? void 0 : es, src: en, size: "sm", bg: L2.value, color: L2.isDark ? "white" : "black" }), (0, i.jsxs)(u.f, { spacing: 0, children: [(0, i.jsx)(j.f, { fontWeight: "bold", noOfLines: 1, wordBreak: "break-all", children: es }), (0, i.jsx)(j.f, { fontSize: "sm", color: O2, noOfLines: 1, wordBreak: "break-all", children: _2.email })] })] }), (0, i.jsx)(d.f, {}), (0, i.jsx)(f.f, { icon: (0, i.jsx)(b.f, { icon: v.Vo, fixedWidth: true }), onClick: ea, isDisabled: A2, children: (0, i.jsx)(C.O, { id: "LpPf_O" }) }), (0, i.jsx)(f.f, { icon: (0, i.jsx)(b.f, { fixedWidth: true, icon: v.U2 }), onClick: Q, children: D.f[ee]?.displayName || "Unknown" }), !Z && (0, i.jsx)(f.f, { icon: (0, i.jsx)(b.f, { fixedWidth: true, icon: v.XZ }), onClick: () => {
      q({ segmentEvent: E.o.GAMMA_PRO_UPSELL_CALLOUT_PROFILE_MENU, eventProperties: { source: "profile_menu" }, upsellLocation: "profileMenu", targetFeature: null });
    }, children: (0, i.jsx)(C.O, { id: "kwkhPe" }) }), (0, i.jsx)(f.f, { color: "red.500", icon: (0, i.jsx)(b.f, { icon: v._G, fixedWidth: true }), onClick: () => {
      (0, V.F)(), window.location.href = `${w.S.API_HOST}/logout`;
    }, isDisabled: A2, mb: 2, children: (0, i.jsx)(C.O, { id: "fcWrnU" }) }), (0, i.jsx)(T, { modalId: "ai-credits-modal-profile-menu", segmentEvent: E.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_PROFILE_MENU, upsellLocation: "credits.profileMenu" })] }) }) : (0, i.jsx)(f.f, { icon: (0, i.jsx)(b.f, { icon: v.ei, fixedWidth: true }), onClick: () => {
      window.location.href = "/signin";
    }, isDisabled: A2, children: (0, i.jsx)(C.O, { id: "n1ekoW" }) }) }) }), el && _2 && (0, i.jsx)(B.f, { orgId: K2?.id || "", isOpen: el, onClose: eo, onAccountDeleteModalOpen: ec }), ed && _2 && (0, i.jsx)(U.f, { user: _2, isOpen: ed, onClose: ef }), J && (0, i.jsx)(W.f, { onClose: Y })] });
  });
  K.displayName = "ProfileMenu", e.s(["f", 0, K], 9072);
}, 577754, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), r = e.i(344233), s = e.i(216912), n = e.i(188407);
  let l = (0, s.f)(({ children: e2, icon: r2, onClick: s2, rightIcon: l2, variant: a2, isSelected: o, ...d }, c) => {
    let f = (0, n.Z)(["xs", "sm"]), x = "ghost";
    return o ? x = "plainSelected" : "solid" === a2 && (x = "solid"), (0, i.jsx)(t.f, { ref: c, variant: x, size: f, leftIcon: r2, onClick: s2, rightIcon: l2, fontWeight: "normal", ...d, children: e2 });
  }), a = (0, s.f)(({ icon: e2, variant: t2, isSelected: s2, ...n2 }, l2) => {
    let a2 = "ghost";
    return s2 ? a2 = "plainSelected" : "solid" === t2 && (a2 = "solid"), (0, i.jsx)(r.f, { ref: l2, variant: a2, fontWeight: "normal", size: "sm", icon: e2, ...n2 });
  });
  e.s(["B", 0, l, "n", 0, a]);
}, 248640, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(865639), r = e.i(918228), s = e.i(887527), n = e.i(571838), l = e.i(358003), a = e.i(892194), o = e.i(358280), d = e.i(408122), c = e.i(191788), f = e.i(361108), x = e.i(613616);
  e.i(828525);
  var h = e.i(896620);
  let u = ({ isDirty: e2, ...t2 }) => e2 ? (0, i.jsx)(h.f, { label: (0, i.jsxs)(r.f, { spacing: 1, children: [(0, i.jsx)(s.f, { children: (0, i.jsx)(o.O, { id: "cFW7WD" }) }), (0, i.jsx)(s.f, { fontSize: "xs", color: "whiteAlpha.700", children: (0, i.jsx)(o.O, { id: "qliBJ3" }) })] }), placement: "top", children: (0, i.jsx)(x.f, { bg: "gray.500", as: "span", display: "inline-flex", minW: 1.5, minH: 1.5, borderRadius: "full", cursor: "help", verticalAlign: "calc(var(--chakra-sizes-1-5) / 4)", ...t2 }) }) : null, j = ({ text: e2 = "", dontRenderEmpty: t2 = false }) => {
    let r2 = [...e2.matchAll(/\s/g)].map((e3) => e3.index);
    r2.push(e2.length);
    let s2 = -1;
    return 0 === e2.length ? t2 ? null : (0, i.jsx)(i.Fragment, { children: "\xA0" }) : (0, i.jsx)(i.Fragment, { children: r2.map((t3) => {
      let r3 = s2;
      return s2 = t3, (0, i.jsxs)(c.Fragment, { children: [r3 >= 0 && (0, i.jsx)(i.Fragment, { children: "\xA0" }), e2.slice(r3 + 1, t3)] }, t3);
    }) });
  };
  e.s(["f", 0, ({ pageTitle: e2, path: x2, onEditSubmit: h2, setIsEditing: m, isEditing: g, isSelected: p, isDirty: v, ...b }) => {
    let [y, C] = (0, c.useState)(e2 || ""), [O, w] = (0, c.useState)(void 0), [k, S] = (0, c.useState)(void 0), A = h2 && m, _ = p && !g && A, I = (0, a.W)("gray.600", "gray.500"), P = (0, c.useRef)(null), M = (0, c.useRef)(null), L = (0, c.useRef)(false), T = (0, c.useRef)(false), W = (0, c.useRef)(false), R = (0, c.useId)();
    return (0, c.useEffect)(() => {
      g || C(e2 ?? "");
    }, [g, e2]), (0, c.useEffect)(() => {
      g && P.current && P.current.focus(), !g && T.current && (T.current = false, M.current?.focus());
    }, [g]), (0, c.useLayoutEffect)(() => {
      g && w(M.current?.offsetWidth);
    }, [y, g]), (0, c.useLayoutEffect)(() => {
      S(g ? M.current?.offsetHeight : void 0), w(g ? M.current?.offsetWidth : void 0);
    }, [g]), (0, i.jsxs)(r.f, { spacing: 0, alignItems: "flex-start", justifyContent: "flex-start", position: "relative", ...b, children: [g && A && (0, i.jsx)(t.f, { ref: P, value: y, variant: "outline", type: "text", name: "fileTitle", autoComplete: "off", size: "xs", ps: 1, bg: "inherit", position: "absolute", insetInlineStart: "-1px", _focus: { bg: "inherit" }, _hover: { bg: "inherit" }, maxLength: f.D, minW: "6em", w: O ? `calc(${O}px + var(--input-padding) + var(--chakra-space-1))` : "100%", h: k ? `${k}px` : void 0, fontFamily: "inherit", fontWeight: "inherit", fontSize: "inherit", onBlur: (e3) => h2?.(e3.target.value), onChange: (e3) => {
      C(e3.target.value);
    }, onKeyDown: (i2) => {
      if (i2.stopPropagation(), "Escape" === i2.key) {
        T.current = L.current, m(false), C(e2 || "");
        return;
      }
      "Enter" !== i2.key || i2.shiftKey || i2.metaKey || i2.repeat || (i2.preventDefault(), T.current = L.current, h2(y), m(false));
    }, onFocus: () => {
      let e3 = P.current;
      e3 && (e3.select(), e3.scrollLeft = 0);
    } }), (0, i.jsx)(s.f, { textAlign: "start", ps: 1, noOfLines: 1, width: "100%", maxW: "100%", whiteSpace: "normal", wordBreak: "break-all", opacity: +!g, ref: M, onClick: _ ? () => {
      L.current = false, m(true);
    } : void 0, role: _ ? "button" : void 0, tabIndex: _ ? 0 : void 0, "aria-describedby": _ ? R : void 0, onBlur: () => {
      W.current = false;
    }, onKeyDown: _ ? (e3) => {
      let i2 = e3.metaKey || e3.ctrlKey || e3.altKey || e3.shiftKey;
      "Enter" !== e3.key && " " !== e3.key || i2 || (e3.preventDefault(), e3.stopPropagation(), e3.repeat || ("Enter" === e3.key ? (L.current = true, m(true)) : W.current = true));
    } : void 0, onKeyUp: _ ? (e3) => {
      " " === e3.key && W.current && (W.current = false, e3.preventDefault(), e3.stopPropagation(), L.current = true, m(true));
    } : void 0, pointerEvents: g ? "none" : "unset", "aria-hidden": g || void 0, zIndex: g ? -1 : void 0, children: g ? (0, i.jsx)(j, { text: y }) : e2 || (0, i.jsx)(o.O, { id: "kveQAJ" }) }), _ && (0, i.jsx)(n.F, { id: R, children: d.X._({ id: "ZBdbv9" }) }), x2 && (0, i.jsxs)(s.f, { ps: 1, color: I, textAlign: "start", noOfLines: 1, fontFamily: "mono", fontSize: "xs", whiteSpace: "normal", wordBreak: "break-all", children: [(0, i.jsx)(u, { isDirty: !!v, bg: I, me: 1 }), (0, i.jsx)(l.f.span, { dir: "ltr", children: x2 })] })] });
  }], 248640);
}, 393451, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(865799), r = e.i(428683), s = e.i(969641), n = e.i(613616), l = e.i(96095), a = e.i(865786), o = e.i(878726), d = e.i(887527);
  e.i(828525);
  var c = e.i(896620), f = e.i(78608), x = e.i(358280), h = e.i(408122), u = e.i(788411), j = e.i(191788), m = e.i(185038);
  e.i(734710);
  var g = e.i(78387), p = e.i(644315);
  let v = ["today", "thisWeek", "earlier"], b = ({ createdTime: e2, editors: s2, hideWithoutEditors: l2, isLatest: o2, badge: f2, onClick: h2, showPaywall: j2, paywallCount: v2 }) => {
    if (l2 && (!s2 || !s2.length)) return (0, i.jsx)(i.Fragment, {});
    let b2 = j2 ? "linear-gradient(rgb(0, 0, 0) 15%, transparent 100%)" : "", y = (0, i.jsxs)(a.f, { flexDirection: "row", borderRadius: "base", style: { WebkitMaskImage: b2, maskImage: b2 }, border: "none", isDisabled: j2, opacity: "1 !important", onClick: h2, alignItems: "flex-start", width: "100%", textAlign: "start", children: [(0, i.jsxs)(n.f, { w: "100%", direction: "column", children: [(0, i.jsx)(d.f, { fontSize: "sm", children: (0, u.default)((0, p.d)(e2)) }), (0, i.jsx)(d.f, { fontSize: "xs", flex: 1, children: s2[0]?.displayName })] }), o2 && (0, i.jsx)(t.f, { colorScheme: "green", fontSize: "0.65em", children: (0, i.jsx)(x.O, { id: "wL3cK8" }) }), f2] });
    return j2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(c.f, { placement: "top", isDisabled: !j2, label: j2 ? (0, i.jsx)(x.O, { id: "PYTBm5", values: { paywallCount: v2 } }) : void 0, children: (0, i.jsx)(r.f, { mb: 4, children: y }) }), (0, i.jsx)(m.f, { isNarrow: true, segmentEvent: g.o.GAMMA_PRO_UPSELL_CALLOUT_CHANGE_HISTORY, description: (0, i.jsx)(x.O, { id: "mVKYtH" }), targetFeature: "change_history_unlimited", upsellLocation: "changeHistory" })] }) : y;
  };
  e.s(["h", 0, () => (0, i.jsxs)(o.f, { w: "100%", children: [(0, i.jsx)(l.f, { h: 16 }), (0, i.jsx)(l.f, { h: 16, mt: 2 }), (0, i.jsx)(l.f, { h: 16, mt: 2 }), (0, i.jsx)(l.f, { h: 16, mt: 2 }), (0, i.jsx)(l.f, { h: 16, mt: 2 }), (0, i.jsx)(l.f, { h: 16, mt: 2 }), (0, i.jsx)(l.f, { h: 16, mt: 2 }), (0, i.jsx)(l.f, { h: 16, mt: 2 })] }), "Q", 0, ({ groupedSnapshots: e2, earlierGroupTitle: t2, hideWithoutEditors: r2 = true, paywalledSnapshotId: n2, paywallCount: l2, renderBadge: a2, onClick: d2, showFetchMore: c2, onFetchMoreClick: u2, isFetchingMore: m2 }) => {
    let g2 = { today: h.X._({ id: "ecUA8p" }), thisWeek: h.X._({ id: "yByRxz" }), earlier: h.X._({ id: "HGg4T_" }) }, p2 = t2 ? { ...g2, earlier: t2 } : g2, y = v.map((i2) => [i2, e2[i2]]).filter(([, e3]) => e3.length > 0);
    return (0, i.jsxs)(o.f, { w: "100%", children: [y.map(([e3, t3], s2) => (0, i.jsxs)(j.default.Fragment, { children: [(0, i.jsx)(f.f, { px: 4, py: 2, mx: 0, mt: 2, children: p2[e3] }), t3.map((e4, t4) => (0, i.jsx)(b, { onClick: () => d2(e4.id), isLatest: 0 === s2 && 0 === t4, createdTime: e4.createdTime, editors: e4.editors, hideWithoutEditors: r2, badge: a2?.(e4), showPaywall: n2 === e4.id, paywallCount: l2 }, e4.id))] }, e3)), c2 && (0, i.jsx)(s.f, { isLoading: m2, onClick: u2, children: (0, i.jsx)(x.O, { id: "yQ2kGp" }) })] });
  }, "_", 0, (e2) => (0, j.useMemo)(() => (0, p.T)({ items: e2, sortBy: "createdTime" }), [e2])]);
}, 544159, 9563, 25162, 733226, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(285042), r = e.i(524473), s = e.i(541075), n = e.i(358280), l = e.i(191788);
  e.i(185340);
  var a = e.i(727961), o = e.i(103104), d = e.i(237775);
  e.s(["f", 0, ({ doc: e2, file: c2 }) => {
    let f2 = (0, d.C)(c2), [x2] = (0, a._2)(), [h2] = (0, a.Qe)(), u2 = (0, l.useCallback)((i2) => () => {
      if (!e2.id || !c2?.id) return;
      let t2 = { id: c2.id };
      i2 ? x2({ variables: t2, optimisticResponse: { archiveFile: { ...t2, archived: i2, __typename: "File" } } }) : h2({ variables: t2, optimisticResponse: { unarchiveFile: { ...t2, archived: i2, __typename: "File" } } });
    }, [x2, e2.id, c2?.id, h2]);
    return c2?.archived ?? e2.archived ? (0, i.jsx)(t.f, { icon: (0, i.jsx)(s.f, { icon: r.cJ, fixedWidth: true }), onClick: u2(false), children: (0, i.jsx)(n.O, { id: "yKu_3Y" }) }) : (0, i.jsx)(t.f, { "data-testid": "doc-menu-trash-button", color: "red.500", icon: (0, i.jsx)(s.f, { icon: f2 ? r._q : r.LT, fixedWidth: true }), onClick: u2(true), children: f2 ? (0, i.jsx)(n.O, { id: "BgVrTo" }) : (0, i.jsx)(n.O, { id: "NOLglc", values: { GAMMA_ARTIFACT_PROPER_NOUN: o.rS } }) });
  }], 544159), e.i(828525);
  var c = e.i(896620), f = e.i(741902), x = e.i(48142), h = e.i(256266);
  e.s(["f", 0, ({ file: e2, disabledMessage: a2, isViewer: d2 }) => {
    let { duplicate: u2, getDisabledMessage: j2, opensPicker: m2, modal: g2 } = (0, f.f)(), p2 = a2 ?? j2(e2), v2 = !!p2, b2 = (0, x.g)(e2), y2 = (0, l.useCallback)(() => {
      u2(e2, { fileId: e2.id, fileTitle: e2.title ?? void 0, source: b2 ? "html_toolbar_menu_duplicate" : "editor_toolbar_doc_menu_duplicate", newWindow: !(0, h.O)(), sourceWorkspaceId: e2.workspace?.id, contentType: e2.contentType, isViewer: d2 });
    }, [u2, e2, b2, d2]);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(c.f, { label: p2, placement: "left", children: (0, i.jsx)(t.f, { icon: (0, i.jsx)(s.f, { icon: r.vf, fixedWidth: true }), onClick: v2 ? void 0 : y2, isDisabled: v2, children: m2 ? (0, i.jsx)(n.O, { id: "kIM8CY", values: { GAMMA_ARTIFACT_PROPER_NOUN: o.rS } }) : (0, i.jsx)(n.O, { id: "0Fcoqv", values: { GAMMA_ARTIFACT_PROPER_NOUN: o.rS } }) }) }), g2] });
  }], 9563);
  var u = e.i(428683), j = e.i(620020), m = e.i(575084), g = e.i(408122);
  e.s(["f", 0, ({ file: e2, onFavoritedChange: l2 }) => {
    let a2 = (0, j.f)();
    if ((0, d.C)(e2)) return null;
    let o2 = async (e3) => {
      await l2(e3), a2({ title: e3 ? g.X._({ id: "pL78ec" }) : g.X._({ id: "Qh7QmR" }), status: "success", duration: 2e3, position: "top", isClosable: false });
    };
    return e2.favorited ? (0, i.jsx)(t.f, { icon: (0, i.jsx)(u.f, { color: "yellow.400", children: (0, i.jsx)(s.f, { fixedWidth: true, icon: m._b }) }), onClick: () => o2(null), children: (0, i.jsx)(n.O, { id: "T_pF0Z" }) }) : (0, i.jsx)(t.f, { icon: (0, i.jsx)(s.f, { fixedWidth: true, icon: r._b }), onClick: () => o2(/* @__PURE__ */ new Date()), children: (0, i.jsx)(n.O, { id: "pBsoKL" }) });
  }], 25162);
  var p = e.i(887527), v = e.i(792042), b = e.i(653741), y = e.i(269419), C = e.i(176130);
  e.s(["f", 0, ({ doc: e2, file: t2 }) => {
    let r2 = e2.createdTime, s2 = e2?.createdTime && (0, v.f)(r2, "PPP"), l2 = t2?.pages.length === 1 ? (0, b.q)(t2) : (0, C.J)(e2?.title), a2 = t2?.createdBy?.email, o2 = (0, y.C)(t2?.createdBy);
    return (0, i.jsxs)(u.f, { px: 4, py: 2, maxW: "300px", children: [(0, i.jsx)(p.f, { noOfLines: 6, children: l2 }), (0, i.jsx)(p.f, { fontSize: "xs", color: "gray.500", noOfLines: 1, children: (0, i.jsx)(n.O, { id: "jlWdji", values: { createdTime: s2 } }) }), t2?.createdBy && (0, i.jsx)(c.f, { label: a2, children: (0, i.jsx)(p.f, { display: "inline-block", fontSize: "xs", color: "gray.500", noOfLines: 1, children: (0, i.jsx)(n.O, { id: "4xMAwk", values: { creatorName: o2 } }) }) })] });
  }], 733226);
}, 664183, 135761, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(918228), s = e.i(887527), n = e.i(641295), l = e.i(408122), a = e.i(41158), o = e.i(191788), d = e.i(312074), c = e.i(577754), f = e.i(44850), x = e.i(248640), h = e.i(690443), u = e.i(749e3), j = e.i(653741), m = e.i(418755), g = e.i(176130), p = e.i(576897);
  e.s(["f", 0, ({ file: e2, currentPageId: v2, showLongTitle: b2, showTitleStack: y2, onRename: C2 }) => {
    let O2 = v2 ?? e2.mainPageId, w = e2.pages.find((e3) => e3.id === O2), k = w?.title, S = (0, j.q)(e2), A = y2 ? (0, g.x)(k) : S, { textColor: _, secondaryTextColor: I } = (0, d.N)(), P = (0, n.f)({ base: false, sm: true }) && y2, [M, L] = (0, o.useState)(false), T = (0, u.f)("edit", e2), W = (0, j.y)(e2), R = (0, o.useMemo)(() => T && w ? async (e3) => {
      L(false), C2 ? C2(e3) : W(e3);
    } : void 0, [T, w, W, C2]), z = (0, m.g)((0, f.Z)(v2));
    return w ? P ? (0, i.jsx)(t.f, { as: "span", display: "inline-flex", flexShrink: 1, minW: 0, cursor: z ? "not-allowed" : void 0, children: (0, i.jsx)(h.f, { "aria-label": l.X._({ id: "KW_hgV" }), flexGrow: 0, flexShrink: 1, minW: 0, maxWidth: b2 ? 500 : 300, maxHeight: "90vh", borderRadius: "md", px: 2, as: c.B, leftIcon: null, textAlign: "start", file: e2, matchWidth: false, selectedPageId: v2 ?? e2.mainPageId, onPageSelected: () => {
    }, isDisabled: z, pointerEvents: z ? "none" : void 0, getMenuItemProps: (e3) => ({ as: a.default, shallow: true, href: (0, p.K)({ docId: e3.id }) }), children: (0, i.jsxs)(r.f, { spacing: "1px", children: [(0, i.jsx)(s.f, { noOfLines: 1, fontSize: "2xs", color: I, children: S }), (0, i.jsx)(s.f, { noOfLines: 1, fontSize: P ? "sm" : ["xs", "sm"], color: _, fontWeight: "500", children: A })] }) }) }) : (0, i.jsx)(t.f, { flexGrow: 0, flexShrink: 1, minW: 0, maxWidth: b2 ? 500 : 300, fontSize: P ? "xs" : ["xs", "sm"], color: _, children: (0, i.jsx)(x.f, { pageTitle: A, isSelected: true, isEditing: M, setIsEditing: L, onEditSubmit: R }) }) : (console.error("Could not find selected page"), null);
  }], 664183);
  var v = e.i(524473), b = e.i(541075), y = e.i(325059), C = e.i(664e3), O = e.i(907839);
  e.s(["f", 0, ({ onClick: e2 }) => {
    let r2 = (0, y.i)(), [s2] = (0, C.f)(O.f.lastHomeUrl, "/"), { separatorColor: n2 } = (0, d.N)(), l2 = s2 || "/";
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(t.f, { as: a.default, href: l2, passHref: true, "data-testid": "toolbar-home-link", onClick: e2 ? (i2) => e2(i2, l2) : void 0, marginInlineStart: [-2, -3], children: (0, i.jsx)(d.H, { boxProps: { boxSize: [6, 8], p: ["0.2rem", "0.3rem"] } }) }), (0, i.jsx)(t.f, { as: b.f, icon: r2 ? v.GZ : v.z1, color: n2, fontSize: ["xs", "sm"], mt: ["0.2rem", "0.125rem"] })] });
  }], 135761);
}, 430978, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(382167), r = e.i(887527), s = e.i(620020), n = e.i(358280), l = e.i(191788), a = e.i(9765);
  e.i(185340);
  var o = e.i(727961);
  let d = "doc_archived_warning";
  e.s(["f", 0, (e2, c, f) => {
    let x = (0, s.f)(), [h] = (0, o.Qe)(), [u] = (0, o.LV)();
    (0, l.useEffect)(() => () => {
      x.close(d);
    }, []);
    let j = (0, l.useRef)(null);
    (0, l.useEffect)(() => {
      if (c && !c.archived && !e2?.archived) {
        x.close(d), j.current = null;
        return;
      }
    }, [c, e2, x]);
    let m = (0, l.useCallback)(async () => {
      c?.archived ? (await h({ variables: { id: c.id }, optimisticResponse: { unarchiveFile: { id: c.id, archived: false, __typename: "File" } } }), (0, a.O)(c.id)) : e2?.archived && await u({ variables: { id: e2.id }, refetchQueries: ["GetDoc"] }), x({ title: (0, i.jsx)(n.O, { id: "o8va6N" }), status: "success", position: "top", isClosable: true, duration: 5e3 });
    }, [e2?.id, x, h, u, c?.id, e2?.archived, c?.archived]);
    (0, l.useEffect)(() => {
      let s2;
      if (!c || !(c.archived || e2?.archived)) return;
      let l2 = f ? "manager" : "non-manager", a2 = e2?.archived && !c.archived;
      if (f) {
        let e3 = a2 ? (0, i.jsx)(n.O, { id: "QSbHIQ" }) : (0, i.jsx)(n.O, { id: "fkHPZu" });
        s2 = (0, i.jsxs)(r.f, { "data-testid": "trash-confirmation-toast", children: [e3, " ", (0, i.jsx)(t.f, { textDecoration: "underline", onClick: m, children: (0, i.jsx)(n.O, { id: "7wfwc0" }) })] });
      } else {
        let e3 = a2 ? (0, i.jsx)(n.O, { id: "-SraDc" }) : (0, i.jsx)(n.O, { id: "6aI80K" });
        s2 = (0, i.jsx)(r.f, { "data-testid": "trash-confirmation-toast", children: e3 });
      }
      let o2 = { title: s2, status: "warning", position: "top", isClosable: false, duration: null };
      x.isActive(d) ? j.current !== l2 && (x.update(d, o2), j.current = l2) : (x({ id: d, ...o2 }), j.current = l2);
    }, [e2, f, m, x, c]);
  }]);
}, 653741, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(189938), r = e.i(418755), s = e.i(176130), n = e.i(48142), l = e.i(103492), a = e.i(379575);
  let o = (e2) => 1 === e2.pages.length && false === e2.titleEdited, d = (e2) => o(e2) ? e2.pages[0].title : e2.title;
  e.s(["f", 0, o, "q", 0, (e2) => (0, s.J)(d(e2)), "M", 0, (e2, i2) => (e2?.pages.length === 1 && e2.pages[0].id === i2?.id ? d(e2) : i2?.title) ?? void 0, "y", 0, (e2) => {
    let d2 = e2?.pages[0]?.id, c = (0, r.Q)(), f = (0, i.useCallback)(() => (0, s.x)((0, t.H)(d2)(c.getState())), [c, d2]), [x] = (0, a.f)(f), [h] = (0, l.f)();
    return (0, i.useCallback)(async (i2) => {
      e2 && ((0, n.g)(e2) ? await h(e2, i2, true) : o(e2) ? await x(e2.pages[0], i2) : await h(e2, i2));
    }, [e2, x, h]);
  }]);
}, 255522, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(418755), r = e.i(82050), s = e.i(202593);
  let n = (0, i.createContext)(null);
  e.s(["T", 0, n, "H", 0, () => {
    let e2 = (0, t.g)(r.o)?.id, i2 = (0, t.g)(s.V)?.id;
    return e2 && i2 === e2 ? e2 : void 0;
  }, "C", 0, () => (0, i.useContext)(n)]);
}, 791935, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(285042), r = e.i(406112), s = e.i(499210), n = e.i(524473), l = e.i(541075);
  e.i(828525);
  var a = e.i(896620), o = e.i(358280);
  e.i(185340);
  var d = e.i(727961), c = e.i(749e3), f = e.i(588882), x = e.i(222655), h = e.i(854097), u = e.i(237775), j = e.i(25747);
  let m = ({ file: e2 }) => {
    let { isOpen: c2 } = (0, s.h)(), { isOpen: h2, onOpen: u2, onClose: j2 } = (0, r.f)(), { data: m2 } = (0, d.eg)({ variables: { id: e2.id }, skip: !c2 && !h2 }), g = m2?.file?.hasFolder !== void 0 && void 0 !== m2.file.folder ? m2.file : void 0, p = e2.workspace, v = g ? (0, x._)(g, true, void 0) : void 0;
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(a.f, { placement: "right", label: v, isDisabled: !v, children: (0, i.jsx)(t.f, { icon: (0, i.jsx)(l.f, { fixedWidth: true, icon: n.Aq }), isDisabled: !g || !!v, onClick: u2, children: (0, i.jsx)(o.O, { id: "LpN1AW" }) }) }), h2 && g && p?.id && (0, i.jsx)(f.f, { files: [{ id: e2.id, workspace: p, hasFolder: g.hasFolder, folder: g.folder }], fileTitle: e2.title ?? "", workspaceId: p.id, isOpen: true, onClose: j2 })] });
  };
  e.s(["f", 0, ({ file: e2 }) => ((e3) => {
    let { currentWorkspace: i2 } = (0, j.G)();
    return (0, c.f)("manage", e3) && !(0, u.C)(e3) && !!e3.workspace?.id && !(0, h.K)(e3, i2);
  })(e2) ? (0, i.jsx)(m, { file: e2 }) : null]);
}, 369457, 430976, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(555145), s = e.i(887527);
  e.i(828525);
  var n = e.i(896620), l = e.i(358280), a = e.i(408122), o = e.i(203828), d = e.i(191788), c = e.i(577754), f = e.i(969641), x = e.i(402818), h = e.i(613616), u = e.i(775493), j = e.i(588183), m = e.i(75495), g = e.i(751827), p = e.i(524473), v = e.i(541075), b = e.i(876533), y = e.i(103104), C = e.i(180078), O = e.i(283591), w = e.i(188407), k = e.i(40317), S = e.i(404529), A = e.i(131669), _ = e.i(53158), I = e.i(676828), P = e.i(704077), M = e.i(96095), L = e.i(918228), T = e.i(654656), W = e.i(575084);
  e.i(185340);
  var R = e.i(727961), z = e.i(601583);
  e.i(989619);
  var D = e.i(180939), E = e.i(185038);
  e.i(832019);
  var F = e.i(736386);
  e.i(734710);
  var N = e.i(78387);
  e.i(615835);
  var V = e.i(25747), U = e.i(531768);
  let B = ({ error: e10, refetch: r2, ...s2 }) => (0, i.jsx)(t.f, { px: 6, py: 4, ...s2, children: (0, i.jsxs)(k.f, { p: 6, status: "error", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", children: [(0, i.jsx)(U.f, { mr: 0, boxSize: "30px", alignSelf: "center" }), (0, i.jsx)(A.f, { mt: 4, mb: 2, fontSize: "md", children: (0, i.jsx)(l.O, { id: "uNQm3r" }) }), (0, i.jsx)(S.f, { maxWidth: "md", children: e10.message }), (0, i.jsx)(f.f, { mt: 4, onClick: () => r2(), children: (0, i.jsx)(l.O, { id: "6gRgw8" }) })] }) });
  var G = e.i(112010), H = e.i(575329), K = e.i(550530), X = e.i(892194), $ = e.i(418755), Z = e.i(551880), q = e.i(690443), J = e.i(82050), Q = e.i(182535), Y = e.i(189938);
  let ee = (0, d.createContext)({ isLoading: false, loadPage: () => {
    throw Error("Context not initialized");
  } }), ei = (e10, i2, t2 = {}) => {
    let r2 = "card" === e10.type, s2 = e10.attrs?.id;
    if (!["doc", "document", "card", "cardLayoutItem"].includes(e10.type ?? "")) return t2;
    if (r2) {
      if (!s2) return t2;
      let r3 = i2[s2];
      if (t2[s2] = (0, Q.getCardTitle)(e10), !r3 || !Object.values(r3).length) return t2;
      i2 = r3;
    }
    return e10.content?.forEach((e11) => {
      ei(e11, i2, t2);
    }), t2;
  }, et = ({ initialDoc: e10, file: t2, children: r2 }) => {
    let [s2, n2] = (0, d.useState)(), [l2, a2] = (0, d.useState)(), [o2, { data: c2, loading: f2 }] = (0, R.an)({ nextFetchPolicy: "cache-only" }), [x2, { loading: h2 }] = (0, R.$h)(), u2 = c2 ? c2.currentPage.page : e10, j2 = (0, $.Q)();
    (0, d.useEffect)(() => {
      var e11;
      let i2;
      if (!u2?.id) return;
      let t3 = j2.getState();
      if (e11 = u2.id, (i2 = (0, J.Q)(t3)) && i2.id === e11) {
        let e12 = (0, Y.u)(t3).reduce((e13, i3) => (e13[i3.id] = i3.title, e13), {});
        n2((0, Z.WM)(t3)), a2(e12);
        return;
      }
      x2({ variables: { id: u2.id } }).then(({ data: e12 }) => {
        let i3 = e12?.doc?.currentSnapshot?.content?.default;
        if (!i3) return;
        let t4 = (0, Q.generateCardIdMapFromJSONContent)(i3), r3 = ei(i3, t4.cardIdMap.tree);
        n2(t4.cardIdMap), a2(r3);
      });
    }, [u2?.id, x2, j2]);
    let m2 = (0, d.useCallback)((e11) => {
      o2({ variables: { id: e11.id } });
    }, [o2]);
    return (0, i.jsx)(ee.Provider, { value: { loadPage: m2, doc: u2, file: t2, isLoading: f2 || h2, cardIdMap: s2, cardTitleMap: l2 }, children: r2 });
  }, er = () => {
    let { doc: e10, file: t2, loadPage: r2 } = (0, d.useContext)(ee), s2 = (0, $.g)(J.u);
    return t2 && e10 && s2 ? (0, i.jsx)(q.f, { maxW: "md", file: t2, animation: "slide", selectedPageId: e10.id, onPageSelected: r2 }) : null;
  }, es = () => a.X._({ id: "QbrUIo" }), en = () => "slide" === (0, Z.CM)((0, $.R)().getState()) ? a.X._({ id: "GxphM8" }) : a.X._({ id: "G4F_v3" }), el = ({ isAnalyticsLoading: e10, hasError: t2, view: r2, setView: n2, description: a2 }) => {
    let o2 = (0, X.W)("gray.600", "gray.300");
    return t2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(H.f, { children: (0, i.jsx)(l.O, { id: "ZlwDi6" }) }), (0, i.jsx)(G.f, {})] }) : (0, i.jsxs)(h.f, { direction: "column", flexShrink: 0, children: [(0, i.jsx)(H.f, { children: e10 ? (0, i.jsx)(ea, {}) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(l.O, { id: "ZlwDi6" }), (0, i.jsxs)(T.f, { align: "stretch", spacing: 4, children: [(0, i.jsx)(s.f, { color: o2, fontSize: "sm", fontWeight: "normal", letterSpacing: "normal", children: a2 }), (0, i.jsx)(er, {}), (0, i.jsxs)(K.b, { children: [(0, i.jsx)(K.Z, { children: (0, i.jsx)(f.f, { leftIcon: (0, i.jsx)(v.f, { icon: W.UP, "aria-label": es() }), variant: "ghost", fontWeight: "600", isActive: "deckView" === r2, onClick: () => n2("deckView"), children: es() }) }), (0, i.jsx)(K.Z, { children: (0, i.jsx)(f.f, { leftIcon: (0, i.jsx)(v.f, { icon: W.jJ, "aria-label": en() }), variant: "ghost", fontWeight: "600", isActive: "cardEngagement" === r2, onClick: () => n2("cardEngagement"), children: en() }) })] })] })] }) }), (0, i.jsx)(G.f, {})] });
  }, ea = () => (0, i.jsxs)(T.f, { align: "stretch", spacing: 4, children: [(0, i.jsx)(M.f, { h: 12, width: "30%" }), (0, i.jsx)(M.f, { h: 4, width: "80%" })] });
  e.i(144786);
  var eo = e.i(849187), ed = e.i(304521), ec = e.i(803433);
  let ef = ({ degree: e10, alpha: i2 = 1, startColor: t2 = "#ECC94B", endColor: r2 = "#38A169" }) => {
    if (Number.isNaN(e10)) return (0, ed.default)("#e5e0df").toHex8String();
    let s2 = (0, ed.default)(t2).toHsl(), n2 = (0, ed.default)(r2).toHsl();
    return (0, ed.default)({ h: (0, ec.h)(s2.h, n2.h, e10), s: (0, ec.h)(s2.s, n2.s, e10), l: (0, ec.h)(s2.l, n2.l, e10), a: i2 }).toHex8String();
  }, ex = (e10, i2) => e10.reduce((e11, t2) => (e11[t2.cardId] = t2[i2], e11), {}), eh = (e10, i2) => {
    let t2 = 0;
    for (let r2 in e10) t2 += i2[r2] ?? 0, t2 += eh(e10[r2], i2);
    return t2;
  };
  var eu = e.i(970346), ej = e.i(344233), em = e.i(864860), eg = e.i(78608), ep = e.i(775274), ev = e.i(117914);
  let eb = ({ cardsViewed: e10, totalCards: t2 }) => {
    let n2 = ef({ degree: e10 / t2 }), a2 = (0, X.W)("gray.200", "gray.600"), o2 = t2 > 0;
    return (0, i.jsxs)(r.f, { spacing: 3, children: [(0, i.jsxs)(h.f, { flex: 1, position: "relative", children: [(0, i.jsx)(ep.f, { h: 4, flex: 1, borderRadius: "sm", value: e10, max: o2 ? t2 : void 0, bg: a2, sx: { "> div": { bg: n2 } } }), o2 && e10 === t2 && (0, i.jsx)(eC, { top: 0, right: 0, transform: "translate(50%,-50%)", position: "absolute" })] }), (0, i.jsx)(s.f, { w: { base: 10, lg: 12 }, fontSize: "sm", whiteSpace: "nowrap", textAlign: "left", children: o2 ? `${e10}/${t2}` : (0, i.jsx)(l.O, { id: "8Va3Pt" }) })] });
  }, ey = ({ cardCount: e10 }) => {
    let t2 = (0, d.useMemo)(() => (0, ev.default)(1, e10), [e10]);
    return (0, i.jsxs)(r.f, { spacing: 3, filter: "blur(3px)", children: [(0, i.jsx)(h.f, { flex: 1, position: "relative", children: (0, i.jsx)(ep.f, { h: 4, flex: 1, borderRadius: "sm", value: t2, max: e10, bg: "gray.300", sx: { "> div": { bg: "gray.300" } } }) }), (0, i.jsxs)(s.f, { w: { base: 10, lg: 12 }, fontSize: "sm", whiteSpace: "nowrap", textAlign: "left", color: "gray.600", children: [t2, "/", e10] })] });
  }, eC = ({ ...e10 }) => (0, i.jsx)(_.f, { bg: "green.500", size: "18px", border: "2px solid white", color: "white", ...e10, children: (0, i.jsx)(v.f, { icon: W.Le, "aria-label": a.X._({ id: "y886Ns" }), size: "xs" }) }), eO = ({ cards: e10, isColorized: s2 = false, scaleToMax: l2 = false, includeChildren: a2, showViewersPercent: o2 = false, leftLabel: c2, rightLabel: f2, tooltipLabel: x2, cardLookupTable: h2, onAnalyticsPanelClose: u2 }) => {
    let j2, m2 = (j2 = a2 ? ((e11, i2) => {
      let t2 = 0;
      for (let r2 in e11) t2 = Math.max((i2[r2] ?? 0) + eh(e11[r2], i2), t2);
      return t2;
    })(e10, h2) : Math.max(...Object.values(h2)), (e11) => (0, ec.h)(0, 100, e11 / j2)), g2 = (0, d.useCallback)((e11) => m2(e11), [m2]);
    return (0, i.jsxs)(t.f, { mt: 6, mb: 4, children: [(0, i.jsxs)(r.f, { mb: 3, children: [(0, i.jsx)(r.f, { children: (0, i.jsx)(eg.f, { children: c2 }) }), (0, i.jsx)(em.f, {}), (0, i.jsx)(r.f, { children: (0, i.jsx)(n.f, { placement: "top", label: x2, children: (0, i.jsx)(r.f, { children: (0, i.jsx)(eg.f, { borderBottom: "0.125em dashed", borderBottomColor: "gray.400", children: f2 }) }) }) })] }), (0, i.jsx)(t.f, { width: "100%", children: Object.entries(e10).map(([e11, t2]) => (0, i.jsx)(ew, { id: e11, childCards: t2, percentage: h2[e11] ?? 0, calculatePercentageScale: g2, isColorized: s2, cardLookupTable: h2, scaleToMax: l2, includeChildren: a2, showViewersPercent: o2, onAnalyticsPanelClose: u2 }, e11)) })] });
  }, ew = ({ id: e10, cardLookupTable: a2, childCards: o2, percentage: c2, calculatePercentageScale: f2, isColorized: x2, scaleToMax: u2, includeChildren: j2, showViewersPercent: m2, onAnalyticsPanelClose: g2 }) => {
    let b2 = (0, X.W)("gray.50", "gray.700"), y2 = (0, X.W)("purple.50", "purple.300"), C2 = (0, X.W)("purple.200", "purple.300"), O2 = (0, X.W)(void 0, "gray.800"), w2 = (0, X.W)("blackAlpha.500", "gray.200"), [k2, S2] = (0, d.useState)(false), A2 = (0, d.useCallback)(() => {
      S2(!k2);
    }, [k2]), { cardTitleMap: _2 } = (0, d.useContext)(ee), I2 = _2?.[e10], P2 = Object.values(o2).length > 0, M2 = 0 === c2, T2 = (0, $.g)(Z.CM), R2 = j2 ? c2 + eh(o2, a2) : c2, z2 = k2 ? R2 : 0, D2 = u2 ? f2(R2) : Math.min(100, z2), E2 = k2 ? c2 : R2, F2 = u2 ? f2(E2) : Math.min(100, E2), N2 = { startColor: "#F6AD55", endColor: "#68D391" }, V2 = x2 ? ef({ degree: D2 / 100, ...N2 }) : y2, U2 = x2 ? ef({ degree: F2 / 100, ...N2 }) : C2;
    return (0, i.jsxs)(L.f, { children: [(0, i.jsx)(h.f, { direction: "column", children: (0, i.jsxs)(h.f, { h: 8, px: 2, bg: b2, borderRadius: "md", position: "relative", overflow: "hidden", alignItems: "center", _focusWithin: { shadow: "outline" }, children: [(0, i.jsxs)(r.f, { pos: "absolute", zIndex: 1, children: [P2 && (0, i.jsx)(ej.f, { "aria-label": "expand-card", size: "xs", variant: "ghost", isRound: true, colorScheme: "blackAlpha", icon: (0, i.jsx)(v.f, { icon: p.z1 }), transform: k2 ? "rotate(90deg)" : "", onClick: A2, _focus: { shadow: "none" } }), !P2 && (0, i.jsx)(h.f, { w: 6, justifyContent: "center", alignItems: "center", children: M2 ? (0, i.jsx)(n.f, { label: "slide" === T2 ? (0, i.jsx)(l.O, { id: "fLn8Nw" }) : (0, i.jsx)(l.O, { id: "dsZOA_" }), children: (0, i.jsx)(t.f, { color: w2, children: (0, i.jsx)(v.f, { icon: W.uu, size: "sm" }) }) }) : (0, i.jsx)(t.f, { color: O2, fontSize: "xx-small", children: (0, i.jsx)(v.f, { icon: W.iz, size: "sm" }) }) }), (0, i.jsx)(s.f, { color: M2 ? w2 : O2, noOfLines: 1, children: I2 || (0, i.jsx)(l.O, { id: "wja8aL" }) })] }), (0, i.jsxs)(t.f, { position: "absolute", w: "100%", height: "100%", top: 0, left: 0, pointerEvents: "none", children: [(0, i.jsx)(t.f, { position: "absolute", h: "100%", bg: M2 ? "blackAlpha.200" : V2, w: `${D2}%` }), (0, i.jsx)(t.f, { transitionProperty: "all", transitionDuration: "normal", position: "absolute", h: "100%", bg: M2 ? "blackAlpha.300" : U2, w: `${F2}%` })] }), x2 && 100 === c2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(em.f, {}), (0, i.jsx)(eC, { alignSelf: "center", zIndex: 1 })] })] }) }), (0, i.jsx)(t.f, { pl: 8, children: P2 && Object.entries(o2).map(([e11, t2]) => (0, i.jsx)(eu.f, { in: k2, children: (0, i.jsx)(ew, { id: e11, childCards: t2, percentage: a2[e11] ?? 0, cardLookupTable: a2, calculatePercentageScale: f2, scaleToMax: u2, isColorized: x2, includeChildren: j2, showViewersPercent: m2, onAnalyticsPanelClose: g2 }) }, e11)) })] });
  }, ek = () => {
    let e10 = (0, $.g)(Z.CM);
    return (0, i.jsx)(L.f, { spacing: 2, children: "slide" === e10 ? (0, i.jsx)(l.O, { id: "ej92h6", components: { 0: (0, i.jsx)(s.f, {}), 1: (0, i.jsx)(s.f, {}), 2: (0, i.jsx)(s.f, {}) } }) : (0, i.jsx)(l.O, { id: "U8gFgE", components: { 0: (0, i.jsx)(s.f, {}), 1: (0, i.jsx)(s.f, {}), 2: (0, i.jsx)(s.f, {}) } }) });
  }, eS = ({ timeInMS: e10 }) => {
    let t2 = (0, $.g)(Z.CM);
    if (void 0 === e10) return (0, i.jsx)(i.Fragment, {});
    let r2 = e10 / 1e3;
    return "slide" === t2 ? (0, i.jsx)(l.O, { id: "SVKbH5", values: { timeInSeconds: r2 } }) : (0, i.jsx)(l.O, { id: "5yUVvJ", values: { timeInSeconds: r2 } });
  }, eA = ({ docId: e10, viewerFilter: s2, currentViewerFilterCount: n2, onAnalyticsPanelClose: a2 }) => {
    let { cardIdMap: o2 } = (0, d.useContext)(ee), { data: c2, error: x2, loading: h2, refetch: u2 } = (0, R.ym)({ variables: { docId: e10 } }), [j2, m2] = (0, d.useState)("viewTimePercent"), g2 = (0, $.g)(Z.CM), { chartDescription: b2, rightLabel: y2, leftLabel: C2 } = "viewTimePercent" === j2 ? { chartDescription: "slide" === g2 ? (0, i.jsx)(l.O, { id: "qL1msA", values: { viewerCount: n2 } }) : (0, i.jsx)(l.O, { id: "wnkPMy", values: { viewerCount: n2 } }), leftLabel: (0, i.jsx)(l.O, { id: "ml51m3" }), rightLabel: (0, i.jsx)(l.O, { id: "8R7bfR" }) } : { chartDescription: "slide" === g2 ? (0, i.jsx)(l.O, { id: "WAxyGd", values: { viewerCount: n2 } }) : (0, i.jsx)(l.O, { id: "K1G9gV", values: { viewerCount: n2 } }), leftLabel: "slide" === g2 ? (0, i.jsx)(l.O, { id: "AeZkO2" }) : (0, i.jsx)(l.O, { id: "6IeyPj" }), rightLabel: "slide" === g2 ? (0, i.jsx)(l.O, { id: "DbQXN6" }) : (0, i.jsx)(l.O, { id: "mTPptL" }) }, O2 = "viewersOnly" === s2 ? "viewers" : "everyone", w2 = (0, eo.S)("cardViewedThreshold"), k2 = (0, d.useMemo)(() => c2?.docCardsStats?.[O2] || [], [c2?.docCardsStats, O2]), S2 = (0, d.useMemo)(() => ex(k2, j2), [k2, j2]), A2 = (0, d.useCallback)(() => m2("viewTimePercent"), []), _2 = (0, d.useCallback)(() => m2("viewersPercent"), []);
    return (0, i.jsxs)(t.f, { children: [(0, i.jsxs)(r.f, { my: 4, children: [(0, i.jsx)(f.f, { leftIcon: (0, i.jsx)(v.f, { icon: p.FB, "aria-label": "Time spend" }), variant: "ghost", fontWeight: "600", isActive: "viewTimePercent" === j2, onClick: A2, children: (0, i.jsx)(l.O, { id: "XyvAeS" }) }), (0, i.jsx)(f.f, { leftIcon: (0, i.jsx)(v.f, { icon: W.oL, "aria-label": "Percent viewed" }), variant: "ghost", fontWeight: "600", isActive: "viewersPercent" === j2, onClick: _2, children: (0, i.jsx)(l.O, { id: "vXtpAZ" }) })] }), (0, i.jsx)(eI, { description: b2 }), x2 && (0, i.jsx)(B, { error: x2, refetch: u2 }), (h2 || !o2) && !x2 && (0, i.jsx)(e_, {}), !h2 && !x2 && o2 && (0, i.jsx)(eO, { cards: o2.tree, cardLookupTable: S2, scaleToMax: "viewTimePercent" === j2, isColorized: "viewersPercent" === j2, includeChildren: "viewTimePercent" === j2, showViewersPercent: "viewersPercent" === j2, rightLabel: y2, leftLabel: C2, tooltipLabel: "viewTimePercent" === j2 ? (0, i.jsx)(ek, {}) : (0, i.jsx)(eS, { timeInMS: w2 }), onAnalyticsPanelClose: a2 })] });
  }, e_ = ({ includeDescription: e10 = false }) => (0, i.jsx)(h.f, { direction: "column", mt: 6, mb: 4, children: (0, i.jsxs)(T.f, { align: "stretch", children: [e10 && (0, i.jsx)(M.f, { h: 5, mb: 3, w: "70%" }), [void 0, void 0, void 0, void 0, void 0].map((e11, t2) => (0, i.jsx)(M.f, { h: 8 }, t2))] }) }), eI = ({ description: e10 }) => {
    let t2 = (0, X.W)("gray.600", "gray.300");
    return (0, i.jsx)(s.f, { color: t2, children: e10 });
  };
  var eP = e.i(119763), eM = e.i(743373), eL = e.i(280318), eT = e.i(991154), eW = e.i(156518), eR = e.i(4751), ez = e.i(400506), eD = e.i(616315), eE = e.i(715056), eF = e.i(576750), eN = e.i(315261), eV = e.i(788411), eU = e.i(148908), eB = e.i(644315);
  let eG = ({ uniqueViewers: e10, docCreatedDate: t2 }) => {
    let r2 = (0, eo.S)("cardViewedThreshold"), s2 = (0, $.g)(Z.CM);
    return (0, i.jsx)(eE.f, { children: (0, i.jsxs)(eF.f, { children: [(0, i.jsx)(eH, { label: (0, i.jsx)(l.O, { id: "LZHJAq", values: { uniqueViewers: e10 } }), tooltip: (0, i.jsx)(l.O, { id: "aaiIlJ", values: { docCreatedDate: t2 } }), width: "40%" }), (0, i.jsx)(eH, { label: (0, i.jsx)(l.O, { id: "pRGfP3" }), width: "35%" }), (0, i.jsx)(eH, { label: "slide" === s2 ? (0, i.jsx)(l.O, { id: "g-ECfI" }) : (0, i.jsx)(l.O, { id: "MUTVyO" }), tooltip: (0, i.jsx)(eS, { timeInMS: r2 }), width: "25%" })] }) });
  }, eH = ({ label: e10, width: t2, tooltip: r2 }) => {
    let l2 = (0, X.W)("gray.400", "gray.600");
    return (0, i.jsx)(eD.f, { w: t2, children: (0, i.jsx)(n.f, { placement: "top", label: r2, isDisabled: !r2, children: (0, i.jsx)(s.f, { display: "inline", borderBottom: r2 ? "0.125em dashed" : void 0, borderBottomColor: r2 ? l2 : void 0, children: e10 }) }) });
  }, eK = ["Yesterday at 11:02 am", "Today at 12:55 pm", "Dec 12, 2020, 10:19 pm", "Apr 14, 2023, 4:30 pm", "Jan 1, 2021, 12:03 am", "Dec 7, 1984, 12:03 am", "May 14, 2002, 3:56 pm"], eX = ({ viewers: e10, currentViewerFilterCount: t2, docCreatedDate: r2, creatorId: n2, contributors: l2, cardCount: o2, handleTableRowClick: d2, hasIndividualAnalytics: c2 }) => {
    let { user: f2 } = (0, V.G)(), x2 = (0, X.W)("blackAlpha", "whiteAlpha"), h2 = (0, X.W)("blackAlpha.50", "whiteAlpha.100"), u2 = c2 ? e10 : (0, eU.default)(e10, (e11) => [+(e11.user?.id !== f2?.id), -e11.lastOpened]).slice(0, 3);
    return (0, i.jsx)(eT.f, { children: (0, i.jsxs)(eL.s, { colorScheme: x2, children: [(0, i.jsx)(eG, { uniqueViewers: t2, docCreatedDate: r2 }), (0, i.jsx)(eR.f, { children: u2.map((t3, r3) => {
      let { user: x3, lastOpened: u3, visitorId: j2 } = t3, m2 = x3?.id === n2, g2 = l2.some((e11) => e11.user.id === x3?.id), p2 = x3 ? x3.displayName + (x3.id === f2?.id ? " " + a.X._({ id: "dDUgzP" }) : "") || "" : a.X._({ id: "VmjbJY" }), v2 = u3 ? (0, eV.default)((0, eB.d)(u3)) : a.X._({ id: "_JO3xr" }), b2 = { name: p2, id: x3?.id || j2 || "", email: x3?.email, isCreator: m2, isContributor: g2, profileImg: x3?.profileImageUrl, lastOpened: v2 }, y2 = r3 === e10.length - 1, C2 = x3?.id === f2?.id, O2 = !c2 && !C2;
      return (0, i.jsxs)(eF.f, { cursor: "pointer", onClick: () => d2(b2), _hover: { bg: h2 }, borderBottom: "none", children: [(0, i.jsx)(ez.f, { borderBottom: y2 ? "0 none" : void 0, children: (0, i.jsx)(e$, { name: p2, email: x3?.email, profileImg: x3?.profileImageUrl, isContributor: g2, isCreator: m2, isAnonymous: !x3 }) }), (0, i.jsx)(ez.f, { borderBottom: y2 ? "0 none" : void 0, children: O2 ? (0, i.jsx)(s.f, { fontSize: "sm", filter: "blur(3px)", color: "gray.600", children: eK[r3 % eK.length] }) : (0, i.jsx)(s.f, { fontSize: "sm", children: v2 }) }), (0, i.jsx)(ez.f, { borderBottom: y2 ? "0 none" : void 0, children: O2 ? (0, i.jsx)(ey, { cardCount: o2 }) : (0, i.jsx)(eb, { cardsViewed: t3.cardsViewed || 0, totalCards: o2 || 0 }) })] }, x3?.id || j2);
    }) })] }) });
  }, e$ = ({ name: e10, profileImg: t2, email: n2 = "", isCreator: a2 = false, isContributor: o2 = false, isAnonymous: d2 = false, ...c2 }) => (0, i.jsxs)(r.f, { ...c2, children: [(0, i.jsx)(eM.E, { size: "sm", name: e10, src: t2 }), (0, i.jsxs)(L.f, { spacing: 0.5, children: [(0, i.jsxs)(s.f, { children: [e10, d2 && (0, i.jsx)(eN.f, { label: (0, i.jsx)(l.O, { id: "VHgG8W", values: { GAMMA_ARTIFACT_PROPER_NOUN: y.rS } }), ml: 2 })] }), (0, i.jsxs)(r.f, { mt: 1, children: [(0, i.jsx)(s.f, { fontSize: "sm", color: "gray.500", children: n2 }), (a2 || o2) && (0, i.jsx)(eW.E, { size: "sm", transform: "translate(0, 1.5px)", children: a2 ? (0, i.jsx)(l.O, { id: "UE2beD" }) : (0, i.jsx)(l.O, { id: "3L51iw" }) })] })] })] }), eZ = ({ user: e10, onBackClick: r2, docId: s2, onAnalyticsPanelClose: n2 }) => {
    let { cardIdMap: a2 } = (0, d.useContext)(ee), o2 = (0, $.g)(Z.CM), { data: c2, error: h2, loading: u2, refetch: j2 } = (0, R.ym)({ variables: { docId: s2, userId: e10.id }, skip: !s2 || !e10.id, pollInterval: 9e5, notifyOnNetworkStatusChange: true }), m2 = c2?.docCardsStats?.everyone?.length ?? 0, g2 = c2?.docCardsStats?.cardCount, p2 = (0, d.useMemo)(() => c2?.docCardsStats?.everyone || [], [c2?.docCardsStats]), v2 = (0, d.useMemo)(() => ex(p2, "viewTimePercent"), [p2]);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(H.f, { children: (0, i.jsx)(f.f, { "aria-label": "Back", leftIcon: (0, i.jsx)(eP.f, {}), variant: "outline", onClick: r2, children: (0, i.jsx)(l.O, { id: "iH8pgl" }) }) }), (0, i.jsx)(G.f, {}), (0, i.jsx)(x.f, {}), (0, i.jsx)(P.f, { children: (0, i.jsxs)(t.f, { children: [(0, i.jsx)(eq, { user: e10, showLastOpened: true }), g2 && (0, i.jsx)(eI, { description: "slide" === o2 ? (0, i.jsx)(l.O, { id: "FltG30", values: { cardsViewed: m2, totalCards: g2 } }) : (0, i.jsx)(l.O, { id: "DPmmJn", values: { cardsViewed: m2, totalCards: g2 } }) }), u2 && !h2 && (0, i.jsx)(e_, { includeDescription: true }), h2 && (0, i.jsx)(B, { error: h2, refetch: j2 }), !h2 && !u2 && a2 && (0, i.jsx)(eO, { cards: a2.tree, scaleToMax: true, includeChildren: true, leftLabel: (0, i.jsx)(l.O, { id: "ml51m3" }), rightLabel: (0, i.jsx)(l.O, { id: "8R7bfR" }), cardLookupTable: v2, tooltipLabel: (0, i.jsx)(ek, {}), onAnalyticsPanelClose: n2 })] }) })] });
  }, eq = ({ user: e10, showLastOpened: t2 }) => (0, i.jsxs)(r.f, { align: "center", my: 6, children: [(0, i.jsx)(e$, { name: e10.name, profileImg: e10.profileImg, email: e10.email, isCreator: e10.isCreator, isContributor: e10.isContributor, width: t2 ? "50%" : void 0 }), t2 && (0, i.jsxs)(T.f, { align: "flex-start", spacing: 0, children: [(0, i.jsx)(eg.f, { children: (0, i.jsx)(l.O, { id: "pRGfP3" }) }), (0, i.jsx)(s.f, { children: e10.lastOpened })] })] });
  var eJ = e.i(721455), eQ = e.i(148318), eY = e.i(182895), e0 = e.i(704273), e1 = e.i(259658);
  let e8 = (e10, i2, t2) => "everyone" === e10 ? a.X._({ id: "1IE7uf", values: { everyone: i2 } }) : "viewersOnly" === e10 ? a.X._({ id: "r_tA4Y", values: { viewersOnly: t2 } }) : a.X._({ id: "V9JX7d" }), e2 = { everyone: W._, viewersOnly: W.E2, accessLinkOnly: W.uc }, e5 = ({ selected: e10, handleMenuItemChange: r2, everyoneCount: n2, viewersOnlyCount: a2 }) => (0, i.jsxs)(eJ.k, { children: [(0, i.jsx)(eQ.f, { leftIcon: (0, i.jsx)(v.f, { size: "xs", icon: e2[e10] }), as: f.f, size: "md", rightIcon: (0, i.jsx)(v.f, { size: "xs", icon: p.dH }), children: e8(e10, n2, a2) }), (0, i.jsx)(e0.f, { zIndex: 2, maxW: "380px", children: (0, i.jsxs)(e1.f, { defaultValue: e10, value: e10, onChange: (e11) => {
    Array.isArray(e11) || r2(e11);
  }, children: [(0, i.jsx)(eY.f, { value: "everyone", isDisabled: 0 === n2, children: (0, i.jsxs)(h.f, { align: "center", children: [(0, i.jsx)(v.f, { icon: e2.everyone, size: "xs" }), (0, i.jsxs)(t.f, { ms: 3, children: [(0, i.jsx)(s.f, { children: e8("everyone", n2, a2) }), (0, i.jsx)(s.f, { fontSize: "sm", color: "gray.500", children: (0, i.jsx)(l.O, { id: "c5ESvc", values: { GAMMA_ARTIFACT_PROPER_NOUN: y.rS } }) })] })] }) }), (0, i.jsx)(eY.f, { value: "viewersOnly", isDisabled: 0 === a2, children: (0, i.jsxs)(h.f, { align: "center", children: [(0, i.jsx)(v.f, { icon: e2.viewersOnly, size: "xs" }), (0, i.jsxs)(t.f, { ms: 3, children: [(0, i.jsx)(s.f, { children: e8("viewersOnly", n2, a2) }), (0, i.jsx)(s.f, { fontSize: "sm", color: "gray.500", children: (0, i.jsx)(l.O, { id: "5hKO48", values: { GAMMA_ARTIFACT_PROPER_NOUN: y.rS } }) })] })] }) }), false] }) })] });
  var e3 = e.i(614160), e6 = e.i(635113), e4 = e.i(604911), e7 = e.i(121893), e9 = e.i(489436), ie = e.i(241791), ii = e.i(630619), it = e.i(226787), ir = e.i(809980), is = e.i(353360), il = e.i(823646), ia = e.i(81391), io = e.i(920440), id = e.i(256725), ic = e.i(28843);
  let ix = { top: 55, right: 20, bottom: 40, left: 24 }, ih = (e10) => Math.round(e10).toString(), iu = { backgroundColor: "var(--chakra-colors-blackAlpha-800)", color: "var(--chakra-colors-gray-50)", fontFamily: "var(--chakra-fonts-body)", boxShadow: "var(--chakra-shadows-4)", fontSize: "var(--chakra-fontSizes-xs)", borderRadius: "var(--chakra-radii-sm)", fontWeight: "var(--chakra-fontWeights-semibold)", borderWidth: "1px", borderColor: "black", paddingRight: "var(--chakra-space-1-5)", paddingLeft: "var(--chakra-space-1-5)", paddingTop: "var(--chakra-space-0-5)", paddingBottom: "var(--chakra-space-0-5)", zIndex: "var(--chakra-zIndex-tooltip)", minWidth: "60px", lineHeight: "var(--chakra-lineHeights-base)" }, ij = ({ width: e10, height: r2, margin: s2 = ix, chartData: n2, TooltipInner: l2, showZero: a2, shouldRoundYValues: o2, showMaxAndMiddle: c2, barColor: f2, chartLabelColor: x2, customTooltipStyles: h2, onClick: u2 = () => {
  } }) => {
    let j2 = (0, X.W)("var(--chakra-colors-gray-50)", "var(--chakra-colors-gray-800)"), m2 = (0, X.W)("var(--chakra-colors-gray-200)", "var(--chakra-colors-gray-600)"), { showTooltip: g2, tooltipOpen: p2, tooltipLeft: v2, tooltipTop: b2, tooltipData: y2, hideTooltip: C2 } = (0, ic.f)(), O2 = (0, d.useRef)(void 0), w2 = (0, d.useRef)(void 0);
    (0, d.useEffect)(() => () => {
      O2.current && clearTimeout(O2.current), w2.current && clearTimeout(w2.current);
    }, []);
    let k2 = n2.map((e11) => e11.y), S2 = Math.max(...k2), A2 = [S2, Math.round(S2 / 2)], _2 = Math.max(...(c2 ? A2 : k2).map((e11) => (0, ia.f)(e11.toString(), { fontFamily: "body", fontSize: "var(--chakra-fontSizes-sm)", fontWeight: "600" }) || 0)), I2 = s2.left + _2, P2 = e10 - I2 - s2.right, M2 = r2 - s2.top - s2.bottom, L2 = { ...io.j, ...iu, ...h2 }, T2 = (0, d.useMemo)(() => (0, it.f)({ range: [0, P2], domain: n2.map((e11) => e11.x), padding: 0.3 }), [P2, n2]), W2 = (0, d.useMemo)(() => (0, ir.f)({ range: [M2, 0], round: true, domain: [0, S2] }), [M2, S2]), R2 = a2 ? W2(Math.min(...k2.filter((e11) => 0 !== e11))) : M2, z2 = a2 && M2 - R2 > 6;
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(t.f, { children: (0, i.jsxs)("svg", { width: e10, height: r2, children: [(0, i.jsx)("rect", { x: 0, y: 0, rx: 4, width: e10, height: r2, fill: j2 }), (0, i.jsx)(ie.f, { top: s2.top, left: I2, children: n2.map((e11) => {
      let t2 = e11.y, r3 = e11.x, s3 = `bar-${r3}-${t2}`, n3 = T2.bandwidth(), l3 = M2 - (W2(t2) ?? 0), o3 = z2 && 0 === l3 ? 6 : l3, d2 = T2(r3) ?? 0, c3 = M2 - o3;
      return (0, i.jsxs)(ie.f, { children: [(0, i.jsx)(il.f, { x: d2, y: c3, width: n3, height: o3, radius: 5, topLeft: true, topRight: true, fill: a2 && 0 === t2 ? m2 : f2, onMouseLeave: () => {
        O2.current = window.setTimeout(() => {
          C2();
        }, 300);
      }, onMouseMove: (i2) => {
        O2.current && clearTimeout(O2.current);
        let t3 = (0, e9.f)(i2);
        g2({ tooltipData: e11, tooltipTop: t3?.y, tooltipLeft: t3?.x });
      }, onClick: (i2) => u2(i2, e11) }), (0, i.jsx)(is.f, { x: d2, y: 0, width: n3, height: Math.max(0, M2 - o3), opacity: 0, onMouseLeave: () => {
        w2.current = window.setTimeout(() => {
          C2();
        }, 300);
      }, onMouseMove: (i2) => {
        w2.current && clearTimeout(w2.current);
        let t3 = (0, e9.f)(i2);
        g2({ tooltipData: e11, tooltipTop: t3?.y, tooltipLeft: t3?.x });
      } })] }, s3);
    }) }), (0, i.jsx)(e7.f, { top: s2.top, left: I2, scale: W2, stroke: m2, strokeWidth: 2, tickValues: c2 ? A2 : void 0, numTicks: c2 ? void 0 : 2, hideZero: true, tickFormat: o2 ? ih : void 0, tickLength: 6, tickStroke: m2, tickLabelProps: () => ({ fill: x2, textAnchor: "end", fontFamily: "var(--chakra-fonts-body)", fontSize: "var(--chakra-fontSizes-sm)", fontWeight: "600", dy: "0.33em", dx: -4 }) }), (0, i.jsx)(e4.f, { top: M2 + s2.top, left: I2, scale: T2, stroke: m2, numTicks: 4, tickStroke: m2, tickLabelProps: () => ({ fill: x2, textAnchor: "middle", fontFamily: "var(--chakra-fonts-body)", fontSize: "var(--chakra-fontSizes-sm)", fontWeight: "600", dy: 4 }), strokeWidth: 2, tickLength: 6 })] }) }), p2 && y2 && (0, i.jsx)(id.f, { top: b2, left: v2, style: L2, children: (0, i.jsx)(l2, { x: y2.x, y: y2.y }) })] });
  }, im = ({ chartTitle: e10, TooltipInner: r2, showZero: n2 = true, shouldRoundYValues: l2 = true, showMaxAndMiddle: a2 = true, data: o2, barColor: d2 = "var(--chakra-colors-trueblue-200)", customTooltipStyles: c2, onClick: f2 = () => {
  }, ...x2 }) => {
    let h2 = (0, X.W)("gray.700", "gray.300");
    return (0, i.jsxs)(t.f, { position: "relative", height: "300px", ...x2, children: [(0, i.jsx)(s.f, { size: "xs", color: h2, fontWeight: "600", position: "absolute", top: 3, left: "50%", transform: "translateX(-50%)", children: e10 }), (0, i.jsx)(ii.f, { children: ({ width: e11, height: t2 }) => e11 < 10 ? null : (0, i.jsx)(ij, { width: e11, height: t2, showZero: n2, chartData: o2, barColor: d2, chartLabelColor: `var(--chakra-colors-${h2.replace(".", "-")})`, customTooltipStyles: c2, onClick: f2, TooltipInner: r2, shouldRoundYValues: l2, showMaxAndMiddle: a2 }) })] });
  }, ig = ({ viewData: e10, dayCount: t2 }) => {
    let r2 = ((e11, i2) => {
      let t3 = "LLL d", r3 = /* @__PURE__ */ new Date();
      r3.setDate(r3.getDate() - i2 + 1);
      let s2 = [];
      for (let n2 = 0; n2 < i2; n2++) {
        let i3 = new Date(r3);
        i3.setDate(i3.getDate() + n2);
        let l2 = (function(e12, i4) {
          let t4 = (0, e6.f)(e12, i4?.in);
          if (isNaN(+t4)) throw RangeError("Invalid time value");
          let r4 = i4?.format ?? "extended", s3 = i4?.representation ?? "complete", n3 = "", l3 = "", a3 = "extended" === r4 ? "-" : "";
          if ("time" !== s3) {
            let e13 = (0, e3.f)(t4.getDate(), 2), i5 = (0, e3.f)(t4.getMonth() + 1, 2), r5 = (0, e3.f)(t4.getFullYear(), 4);
            n3 = `${r5}${a3}${i5}${a3}${e13}`;
          }
          if ("date" !== s3) {
            let e13 = t4.getTimezoneOffset();
            if (0 !== e13) {
              let i6 = Math.abs(e13), t5 = (0, e3.f)(Math.trunc(i6 / 60), 2), r5 = (0, e3.f)(i6 % 60, 2);
              l3 = `${e13 < 0 ? "+" : "-"}${t5}:${r5}`;
            } else l3 = "Z";
            let i5 = (0, e3.f)(t4.getHours(), 2), s4 = (0, e3.f)(t4.getMinutes(), 2), a4 = (0, e3.f)(t4.getSeconds(), 2), o2 = "" === n3 ? "" : "T", d2 = [i5, s4, a4].join("extended" === r4 ? ":" : "");
            n3 = `${n3}${o2}${d2}${l3}`;
          }
          return n3;
        })(i3, { representation: "date" }), a2 = e11.find((e12) => e12.date === l2);
        a2 ? s2.push({ x: (0, z.C)(a2.date, t3), y: a2.uniqueVisitors ? a2.uniqueVisitors : 0 }) : s2.push({ x: (0, z.C)(l2, t3), y: 0 });
      }
      return s2;
    })(e10, t2);
    return (0, i.jsx)(im, { data: r2, my: 3, chartTitle: (0, i.jsx)(l.O, { id: "mSEibf" }), TooltipInner: ip });
  }, ip = ({ x: e10, y: t2 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(s.f, { children: e10 }), (0, i.jsx)(s.f, { children: (0, i.jsx)(l.O, { id: "6MKtHx", values: { y: t2 } }) })] }), iv = (e10, i2, t2) => {
    if (!t2) return 0;
    let r2 = t2.uniqueViewers ?? 0, s2 = e10.editors?.length ?? 0;
    return "everyone" === i2 ? r2 : "viewersOnly" === i2 ? Math.max(0, r2 - s2) : 0;
  }, ib = ({ doc: e10, file: t2, handleSharePanelOpen: r2, onAnalyticsPanelClose: s2, canShare: n2 }) => {
    var o2;
    let { loading: c2, data: u2, error: j2, refetch: m2 } = (0, R.RK)({ variables: { memoId: e10.id }, skip: !e10.id, pollInterval: 9e5, notifyOnNetworkStatusChange: true }), { user: g2 } = (0, V.G)(), [p2, v2] = (0, d.useState)("deckView"), [b2, y2] = (0, d.useState)(null), [C2, O2] = (0, d.useState)("everyone"), w2 = (0, z.C)(e10.createdTime, "PPP"), k2 = e10.title || (0, i.jsx)(l.O, { id: "wja8aL" }), S2 = u2?.memoStats.viewers || [], A2 = u2?.memoStats.dailyViews?.dayCount || 0, _2 = (o2 = u2?.memoStats) && o2.dailyViews ? "everyone" === C2 ? o2.dailyViews.everyone ? o2.dailyViews.everyone : [] : "viewersOnly" === C2 && o2.dailyViews.viewers ? o2.dailyViews.viewers : [] : [], M2 = (0, D.m)("individual_analytics", t2.workspace), { openUpsellModal: T2 } = (0, F.l)(), W2 = _2.every((e11) => 0 === e11.uniqueVisitors), U2 = S2.filter((i2) => "everyone" === C2 || !e10.editors?.some((e11) => i2.user?.id === e11.user?.id)), G2 = iv(e10, C2, u2?.memoStats), H2 = (0, d.useCallback)((e11) => {
      O2(e11);
    }, []), K2 = (0, d.useCallback)((e11) => {
      v2(e11);
    }, []), X2 = (0, d.useCallback)((e11) => {
      M2 || e11.id === g2?.id ? y2(e11) : T2({ segmentEvent: N.o.GAMMA_PRO_UPSELL_SUBSCRIPTION_INDIVIDUAL_ANALYTICS, upsellLocation: "individualAnalytics", targetFeature: "individual_analytics" });
    }, [T2, M2, g2]), $2 = (0, d.useCallback)(() => {
      y2(null);
    }, []), Z2 = void 0 !== j2;
    return (0, i.jsxs)(i.Fragment, { children: [b2 && (0, i.jsx)(eZ, { user: b2, onBackClick: $2, docId: e10.id, onAnalyticsPanelClose: s2 }), !b2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(el, { hasError: Z2, isAnalyticsLoading: c2, setView: K2, view: p2, description: (0, i.jsx)(l.O, { id: "uEtUah", values: { docTitle: k2, docCreatedDate: w2 } }) }), Z2 && (0, i.jsx)(B, { error: j2, refetch: m2 }), !Z2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(x.f, {}), (0, i.jsxs)(P.f, { children: [c2 && (0, i.jsx)(iy, {}), !c2 && S2.length <= 1 && n2 && (0, i.jsx)(iC, { handleSharePanelOpen: r2 }), !c2 && (0, i.jsxs)(L.f, { direction: "column", mt: 4, spacing: 4, children: [(0, i.jsxs)(h.f, { direction: "row", justify: "space-between", align: "center", children: [(0, i.jsx)(I.f, { as: "h2", size: "md", children: "cardEngagement" === p2 ? en() : es() }), (0, i.jsx)(e5, { selected: C2, handleMenuItemChange: H2, everyoneCount: iv(e10, "everyone", u2?.memoStats), viewersOnlyCount: iv(e10, "viewersOnly", u2?.memoStats) })] }), "deckView" === p2 && W2 && (0, i.jsx)(iO, { handleSharePanelOpen: r2, dayCount: A2 }), "deckView" === p2 && !W2 && (0, i.jsx)(ig, { viewData: _2, dayCount: A2 }), "cardEngagement" === p2 && (0, i.jsx)(eA, { docId: e10.id, viewerFilter: C2, currentViewerFilterCount: G2, onAnalyticsPanelClose: s2 }), (0, i.jsx)(eX, { creatorId: e10.createdBy?.id || "", viewers: U2, currentViewerFilterCount: G2, docCreatedDate: w2, contributors: e10.editors || [], cardCount: u2?.memoStats.cardCount || 0, handleTableRowClick: X2, hasIndividualAnalytics: M2 }), U2.length > 3 && !M2 && (0, i.jsx)(f.f, { variant: "ghost", size: "sm", colorScheme: "gray", onClick: () => T2({ segmentEvent: N.o.GAMMA_PRO_UPSELL_SUBSCRIPTION_INDIVIDUAL_ANALYTICS, upsellLocation: "individualAnalytics", targetFeature: "individual_analytics" }), children: (0, i.jsx)(l.O, { id: "BKBX4n", values: { 0: U2.length - 3 } }) }), !M2 && (0, i.jsx)(E.f, { title: (0, i.jsx)(l.O, { id: "h5AmZ4" }), segmentEvent: N.o.GAMMA_PRO_UPSELL_SUBSCRIPTION_INDIVIDUAL_ANALYTICS, description: a.X._({ id: "GYgPBy" }), targetFeature: "individual_analytics", upsellLocation: "individualAnalytics" })] })] })] })] })] });
  }, iy = () => (0, i.jsxs)(h.f, { direction: "column", py: 2, children: [(0, i.jsx)(M.f, { h: 10, width: "40%", mb: 4 }), (0, i.jsx)(M.f, { h: 40, mb: 4 }), (0, i.jsx)(T.f, { align: "stretch", children: [void 0, void 0, void 0].map((e10, t2) => (0, i.jsx)(M.f, { h: 12 }, t2)) })] }), iC = ({ handleSharePanelOpen: e10 }) => (0, i.jsx)(k.f, { variant: "subtle", mt: "3", children: (0, i.jsxs)(h.f, { align: "baseline", fontSize: "sm", children: [(0, i.jsx)(t.f, { pe: 2, children: (0, i.jsx)(v.f, { icon: W.R6, "aria-label": "user-icon", size: "sm" }) }), (0, i.jsx)(s.f, { children: (0, i.jsx)(l.O, { id: "FNMh4I", components: { 0: (0, i.jsx)(s.f, { as: "button", onClick: e10, textDecoration: "underline", fontWeight: "600" }) } }) })] }) }), iO = ({ handleSharePanelOpen: e10, dayCount: t2 }) => (0, i.jsxs)(k.f, { my: 4, p: 6, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", colorScheme: "gray", children: [(0, i.jsx)(_.f, { size: "30px", bg: "gray.500", children: (0, i.jsx)(v.f, { icon: W.UB, color: "white" }) }), (0, i.jsx)(A.f, { mt: 4, mb: 2, fontSize: "md", children: (0, i.jsx)(l.O, { id: "2OzAI5" }) }), t2 > 0 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(S.f, { maxWidth: "sm", children: (0, i.jsx)(l.O, { id: "qQLmo7", values: { dayCount: t2 } }) }), (0, i.jsx)(f.f, { mt: 4, onClick: e10, children: (0, i.jsx)(l.O, { id: "6Jkfdh", values: { GAMMA_ARTIFACT_PROPER_NOUN: y.rS } }) })] })] }), iw = ({ doc: e10, onAnalyticsPanelClose: r2 }) => {
    let { cardIdMap: n2 } = (0, d.useContext)(ee), a2 = (0, $.g)(Z.CM), { user: o2 } = (0, V.G)(), { data: c2, error: f2, loading: h2, refetch: u2 } = (0, R.ym)({ variables: { docId: e10.id, userId: o2?.id }, skip: !o2?.id, pollInterval: 9e5, notifyOnNetworkStatusChange: true }), j2 = c2?.docCardsStats?.everyone?.length ?? 0, m2 = c2?.docCardsStats?.cardCount, g2 = (0, d.useMemo)(() => c2?.docCardsStats?.everyone || [], [c2?.docCardsStats]), p2 = (0, d.useMemo)(() => ex(g2, "viewTimePercent"), [g2]);
    if (!o2) return null;
    let v2 = o2.id === e10.createdBy?.id, b2 = e10.editors?.some((e11) => e11.user.id === o2.id), C2 = { name: o2.displayName, id: o2.id, profileImg: o2.profileImageUrl, email: o2.email, isContributor: b2, isCreator: v2 };
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(H.f, { children: [(0, i.jsx)(l.O, { id: "ZlwDi6" }), (0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "normal", letterSpacing: "normal", color: "gray.500", noOfLines: 1, children: e10.title || (0, i.jsx)(l.O, { id: "wja8aL" }) }), (0, i.jsx)(er, {})] }), (0, i.jsx)(G.f, {}), (0, i.jsx)(x.f, {}), (0, i.jsx)(P.f, { children: (0, i.jsxs)(t.f, { children: [(0, i.jsx)(eq, { user: C2 }), void 0 !== m2 && (0, i.jsx)(eI, { description: "slide" === a2 ? (0, i.jsx)(l.O, { id: "FltG30", values: { cardsViewed: j2, totalCards: m2 } }) : (0, i.jsx)(l.O, { id: "DPmmJn", values: { cardsViewed: j2, totalCards: m2 } }) }), h2 && !f2 && (0, i.jsx)(e_, { includeDescription: true }), f2 && (0, i.jsx)(B, { error: f2, refetch: u2, px: 0 }), !f2 && !h2 && n2 && (0, i.jsx)(eO, { cards: n2.tree, scaleToMax: true, includeChildren: true, leftLabel: (0, i.jsx)(l.O, { id: "ml51m3" }), rightLabel: (0, i.jsx)(l.O, { id: "8R7bfR" }), cardLookupTable: p2, tooltipLabel: (0, i.jsx)(ek, {}), onAnalyticsPanelClose: r2 }), (0, i.jsxs)(k.f, { children: [(0, i.jsx)(U.f, {}), "slide" === a2 ? (0, i.jsx)(l.O, { id: "qxmCE2", values: { GAMMA_PROPER_NOUN: y.Wk, GAMMA_ARTIFACT_PROPER_NOUN: y.rS } }) : (0, i.jsx)(l.O, { id: "QYYf4K", values: { GAMMA_PROPER_NOUN: y.Wk, GAMMA_ARTIFACT_PROPER_NOUN: y.rS } })] })] }) })] });
  }, ik = ({ mode: e10, isAnalyticsPanelOpen: t2, onAnalyticsPanelClose: r2, onSharePanelOpen: s2, isMobileSheet: n2 = false }) => {
    let a2 = (0, w.Z)({ base: "sm", md: "2xl", lg: "4xl" }), o2 = !!s2 && "full" == e10, c2 = (0, O.N)(), { doc: C2, file: k2 } = (0, d.useContext)(ee), S2 = (0, d.useCallback)(() => {
      s2 && (s2(), r2());
    }, [s2, r2]);
    return C2 && k2 ? (0, i.jsx)(b.f, { isDark: c2, children: (0, i.jsxs)(u.n, { onClose: r2, isOpen: t2, size: n2 ? "full" : a2, motionPreset: n2 ? "slideInBottom" : "scale", scrollBehavior: n2 ? "inside" : "outside", blockScrollOnMount: false, children: [(0, i.jsx)(g.f, {}), (0, i.jsxs)(j.f, { mx: 2 * !n2, minW: 0, ...n2 && { mt: 12, mb: 0, minH: 0, h: "calc(100% - var(--chakra-space-12))", maxH: "calc(100% - var(--chakra-space-12))", borderTopRadius: "xl", borderBottomRadius: 0 }, children: ["full" === e10 ? (0, i.jsx)(ib, { doc: C2, file: k2, handleSharePanelOpen: S2, onAnalyticsPanelClose: r2, canShare: o2 }) : (0, i.jsx)(iw, { doc: C2, onAnalyticsPanelClose: r2 }), !n2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(x.f, { my: 0 }), (0, i.jsx)(m.f, { children: (0, i.jsxs)(h.f, { justifyContent: o2 ? "space-between" : "flex-end", flex: 1, children: [o2 && (0, i.jsx)(f.f, { leftIcon: (0, i.jsx)(v.f, { icon: p.MU }), variant: "ghost", onClick: S2, children: (0, i.jsx)(l.O, { id: "6Jkfdh", values: { GAMMA_ARTIFACT_PROPER_NOUN: y.rS } }) }), (0, i.jsx)(f.f, { variant: "solid", onClick: r2, children: (0, i.jsx)(l.O, { id: "DPfwMq" }) })] }) })] })] })] }) }) : null;
  }, iS = (0, C.f)(({ doc: e10, file: t2, ...r2 }) => (0, i.jsx)(et, { initialDoc: e10, file: t2, children: (0, i.jsx)(ik, { ...r2 }) }));
  e.s(["f", 0, iS], 430976);
  var iA = e.i(961587), i_ = e.i(749e3), iI = e.i(255522), iP = e.i(202593), iM = e.i(159859), iL = e.i(47735), iT = e.i(468738), iW = e.i(933278), iR = e.i(921220), iz = e.i(388419), iD = e.i(673707), iE = e.i(854097), iF = e.i(681151), iN = e.i(465836), iV = e.i(326384), iU = e.i(218945);
  e.i(195305);
  var iB = e.i(256266), iG = e.i(261442);
  e.s(["f", 0, ({ file: e10, currentPage: f2, currentPageId: x2 = f2?.id, showButton: h2, showRequestAccess: u2 = h2, shareIconOnly: j2 = false, editorCtx: m2 }) => {
    let { query: g2 } = (0, o.useRouter)(), p2 = (0, iI.C)(), v2 = (0, iL.f)({ id: p2 ? "" : "shareAndSettingsModalDisclosure" }), b2 = (0, $.g)(iP.V)?.id, C2 = (0, iI.H)(), O2 = p2 ?? v2, { onOpen: w2, isOpen: k2 } = O2, { isOpen: S2, onClose: A2, onOpen: _2 } = (0, iL.f)({ id: "analyticsModalDisclosure" }), { canView: I2, canOpenSharePanel: P2 } = (0, iN.f)(e10), M2 = (0, i_.f)("comment", e10), L2 = (0, i_.f)("manage", e10), T2 = (0, iW.T)(e10), { pendingRequests: W2, hasMore: R2 } = (0, iR.F)(e10?.id, { skip: !L2 }), z2 = W2.length, D2 = (0, iR.J)({ count: z2, hasMore: R2 }), { user: E2, currentWorkspace: F2, userStatus: U2, isGammaAdminUser: B2 } = (0, V.G)(), G2 = (0, iU.C)(), H2 = (0, $.t)(), K2 = (0, iT.T)();
    (0, iM.R)("showAnalytics", "openSharePanel");
    let X2 = (0, d.useCallback)(() => {
      K2?.track(N.o.DOC_ANALYTICS_VIEWED, { docId: f2?.id, source: "true" === g2.showAnalytics ? "query_param" : "share_panel", type: L2 ? "full" : "personal", device: (0, iB.R)() }), _2();
    }, [K2, g2, L2, f2?.id, _2]);
    (0, d.useEffect)(() => {
      "true" === g2.showAnalytics && M2 && X2();
    }, [g2, M2, X2]), (0, d.useEffect)(() => {
      k2 && b2 === e10.id && H2((0, iP.K)(e10));
    }, [e10, k2, b2, H2]), (0, d.useEffect)(() => {
      p2 || H2((0, iP._)(O2));
    }, [H2, O2, p2]);
    let Z2 = (0, d.useCallback)(() => {
      H2((0, iP.W)({ file: e10, pageId: x2, panel: "sharing", source: "toolbarShare" }));
    }, [H2, e10, x2]), q2 = (0, d.useRef)(false);
    if ((0, d.useEffect)(() => {
      !q2.current && "true" === g2.openSharePanel && P2 && (q2.current = true, Z2());
    }, [g2.openSharePanel, P2, Z2]), !e10) return null;
    let J2 = !u2 || P2 || B2 ? null : (0, i.jsx)(iD.s, { file: e10, currentPermission: T2, source: "toolbar", buttonProps: { onMouseDown: iG.E } });
    if ("loggedOut" === U2) return J2;
    if (!I2 || !E2) return null;
    let Q2 = (0, iV.z)(e10, E2), Y2 = Q2 ? (0, iV.W)()[Q2] : null, ee2 = (0, iE.K)(e10, F2);
    if (null === Y2) return console.error("[ShareAndSettings] Unknown VisibilityValue for file", e10), null;
    let ei2 = z2 > 0 ? (0, i.jsx)(iz.f, { label: D2, placement: j2 ? "corner" : "inline", "aria-label": a.X._({ id: "T5FY3N", values: { pendingRequestLabel: D2 } }) }) : null;
    return (0, i.jsxs)(i.Fragment, { children: [J2, h2 && P2 && (0, i.jsx)(n.f, { label: (0, i.jsxs)(i.Fragment, { children: [ee2 && (0, i.jsx)(s.f, { fontWeight: "bold", children: (0, i.jsx)(l.O, { id: "OS9x6e", values: { GAMMA_ARTIFACT_PROPER_NOUN: y.rS } }) }), Y2.title(e10?.workspace?.name) ? (0, i.jsx)(s.f, { children: Y2.title(e10?.workspace?.name) }) : null, (0, i.jsx)(s.f, { fontSize: "xs", children: Y2.subtitle ? Y2.subtitle() : "" })] }), children: (0, i.jsxs)(t.f, { position: "relative", children: [j2 ? (0, i.jsx)(c.n, { "data-guider-highlight": "share-button", size: "sm", "aria-label": a.X._({ id: "Z8lGw6" }), onMouseDown: iG.E, icon: (0, i.jsx)(t.f, { children: (0, i.jsx)(iF.f, { visibility: Y2, isFromOtherOrg: ee2 }) }), onClick: Z2 }) : (0, i.jsx)(c.B, { "data-guider-highlight": "share-button", onMouseDown: iG.E, icon: (0, i.jsx)(t.f, { children: (0, i.jsx)(iF.f, { visibility: Y2, isFromOtherOrg: ee2 }) }), onClick: Z2, children: ei2 ? (0, i.jsxs)(r.f, { spacing: 1, children: [(0, i.jsx)(l.O, { id: "Z8lGw6" }), ei2] }) : (0, i.jsx)(l.O, { id: "Z8lGw6" }) }), j2 && ei2] }) }), (!p2 || C2 === e10.id) && (0, i.jsx)(iA.f, { onAnalyticsPanelOpen: _2, isDark: G2, editorCtx: m2 }), S2 && f2 && (0, i.jsx)(iS, { doc: f2, file: e10, onSharePanelOpen: w2, onAnalyticsPanelClose: A2, isAnalyticsPanelOpen: S2, mode: L2 ? "full" : "personal" })] });
  }], 369457);
}]);
