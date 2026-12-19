;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "348b31d8-27b8-8ce7-4ce2-b3d2e6b1a9fd");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 169802, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(470645), r = e.i(96095), n = e.i(641295), a = e.i(358003);
  let s = (e2) => {
    let { noOfLines: s2 = 3, spacing: o = "0.5rem", skeletonHeight: l = "0.5rem", className: c, startColor: d, endColor: u, isLoaded: f, fadeDuration: p, speed: h, variant: m, size: g, colorScheme: x, children: b, ...v } = e2, j = (0, n.f)("number" == typeof s2 ? [s2] : s2) || 3, y = Array(j).fill(1).map((e3, i2) => i2 + 1), k = (0, t.f)("chakra-skeleton__group", c);
    return (0, i.jsx)(a.f.div, { className: k, ...v, children: y.map((e3, t2) => {
      if (f && t2 > 0) return null;
      let n2 = f ? null : { mb: e3 === y.length ? "0" : o, width: j > 1 && e3 === y.length ? "80%" : "100%", height: l };
      return (0, i.jsx)(r.f, { startColor: d, endColor: u, isLoaded: f, fadeDuration: p, speed: h, variant: m, size: g, colorScheme: x, ...n2, children: 0 === t2 ? b : void 0 }, y.length.toString() + e3);
    }) });
  };
  s.displayName = "SkeletonText", e.s(["f", 0, s]);
}, 683275, (e) => {
  "use strict";
  var i = e.i(114178);
  e.s(["f", () => i._]);
}, 403642, (e) => {
  "use strict";
  var i = e.i(114178);
  e.s(["f", () => i.x]);
}, 312074, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(892194), n = e.i(408122), a = e.i(191788), s = e.i(299166), o = e.i(577754);
  let l = (e2) => ({ separatorColor: (0, r.W)(e2 ? "whiteAlpha.600" : "gray.200", "whiteAlpha.600"), borderHoverColor: (0, r.W)(e2 ? void 0 : "blue.200", void 0), textColor: (0, r.W)(e2 ? "gray.50" : "gray.800", "gray.50"), secondaryTextColor: (0, r.W)(e2 ? "gray.400" : "gray.600", "gray.400"), editedTextColor: (0, r.W)(e2 ? "gray.200" : "gray.950", "gray.200"), lastItemColor: (0, r.W)(e2 ? "gray.500" : "gray.400", "gray.500") }), c = (0, a.memo)(({ isDark: e2, iconButtonProps: r2, boxProps: a2 }) => {
    let { separatorColor: c2, borderHoverColor: d } = l(e2);
    return (0, i.jsx)(o.n, { "aria-label": n.X._({ id: "i0qMbr" }), role: "group", borderRadius: "md", border: "none", icon: (0, i.jsx)(t.f, { boxSize: 8, border: "1px solid", borderColor: c2, p: "0.3rem", transitionProperty: "border-color", transitionDuration: "normal", _groupHover: { borderColor: d }, borderRadius: "md", ...a2, children: (0, i.jsx)(s.f, {}) }), ...r2 });
  });
  c.displayName = "GammaHomeButton", e.s(["H", 0, c, "N", 0, l]);
}, 9072, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(743373), r = e.i(612748), n = e.i(428683), a = e.i(969641), s = e.i(555145), o = e.i(721455), l = e.i(148318), c = e.i(826480), d = e.i(932786), u = e.i(285042), f = e.i(704273), p = e.i(935020), h = e.i(918228), m = e.i(887527), g = e.i(892194), x = e.i(406112), b = e.i(481539), v = e.i(524473), j = e.i(541075);
  e.i(828525);
  var y = e.i(896620), k = e.i(358280), _ = e.i(191788), C = e.i(367792), S = e.i(606004), w = e.i(613616), E = e.i(435586);
  e.i(144786);
  var W = e.i(849187);
  e.i(832019);
  var O = e.i(736386), I = e.i(180078), D = e.i(399839), R = e.i(164190);
  let L = (0, I.f)(({ modalId: e2 = "ai-credits-modal", segmentEvent: t2, upsellLocation: r2, isDark: n2, ...a2 }) => {
    let { credits: s2, lowCreditStatus: o2, onAICreditsModalOpen: l2, onAICreditsModalClose: c2, isAICreditsModalOpen: d2 } = (0, E.f)(e2), { product: u2 } = (0, O.l)(), f2 = (0, W.S)("planCreditsLaunch"), p2 = (0, g.W)("gray.50", "elevation.2");
    return u2 && !f2 ? null : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(w.f, { bg: p2, p: 2, mx: -2, mb: -2, borderBottomRadius: "xl", alignItems: "center", justifyContent: "center", ...a2, children: (0, i.jsx)(R.f, { credits: s2, onClick: l2, lowCreditStatus: o2, isDark: n2 }) }), (0, i.jsx)(D.f, { isOpen: d2, onOpen: l2, onClose: c2, segmentEvent: t2, upsellLocation: r2 })] });
  });
  var P = e.i(951986), A = e.i(816350), T = e.i(325059), z = e.i(200456);
  e.i(734710);
  var M = e.i(78387), U = e.i(625126);
  e.i(615835);
  var $ = e.i(25747), F = e.i(839395), N = e.i(460108), B = e.i(726261), H = e.i(188407);
  let G = { maxWidth: "sm", whiteSpace: "break-spaces" }, K = (0, _.memo)(({ showRing: e2 }) => {
    let _2 = (0, g.W)("gray.500", "gray.400"), w2 = (0, g.W)("var(--chakra-colors-gray-300)", "var(--chakra-colors-gray-600)"), { isInOfflineMode: E2 } = (0, S.f)(), { user: W2, anonymousUser: I2, isUserLoading: D2, color: R2, currentWorkspace: K2 } = (0, $.G)(), X = (W2?.organizations?.length ?? 0) > 1, q = K2?.name ? (0, b.d)({ string: K2.name }) : void 0, { product: V, openUpsellModal: Q } = (0, O.l)(), { isOpen: Z, onOpen: Y, onClose: J } = (0, x.f)({ id: "locale-modal-profile-menu" }), ee = (0, A.d)(), ei = (0, T.i)(), et = (0, H.Z)(["xs", "sm"]), er = { ...I2 }, { displayName: en, profileImageUrl: ea } = W2 || er, { isOpen: es, onOpen: eo, onClose: el } = (0, x.f)({ id: "user-settings-modal" }), { isOpen: ec, onOpen: ed, onClose: eu } = (0, x.f)({ id: "account-delete-modal" }), ef = K2?.name;
    return (0, i.jsxs)(o.k, { placement: "bottom-end", children: [(0, i.jsx)(y.f, { maxWidth: "320px", wordBreak: "break-word", label: E2 ? (0, i.jsx)(k.O, { id: "ysdDIA" }) : W2 ? (0, i.jsxs)(h.f, { spacing: 0, className: U.f, children: [(0, i.jsx)(m.f, { fontWeight: "bold", children: en }), X && ef && (0, i.jsx)(m.f, { color: "gray.300", fontWeight: "500", fontSize: "xs", children: ef })] }) : (0, i.jsx)(n.f, { className: U.f, children: en }), placement: "bottom-end", children: (0, i.jsx)(l.f, { tabIndex: 0, as: a.f, variant: "unstyled", h: "fit-content", className: `profile-menu-avatar ${U.f}`, borderRadius: "full", minW: "auto", _hover: { shadow: `0 0 0 3px ${w2}` }, onDragStart: (e3) => e3.preventDefault(), children: (0, i.jsx)(t.E, { bg: R2.value, color: R2.isDark ? "white" : "black", border: e2 ? `solid 2px ${R2.value}` : "solid 2px var(--chakra-colors-gray-50)", shadow: e2 ? "base" : void 0, outline: "none", name: D2 ? void 0 : en, src: ea, size: et, transition: "box-shadow 150ms ease-out", children: X && K2 && (0, i.jsx)(r.f, { boxSize: "1.3em", border: "1.5px solid white", borderRadius: "full", bg: q || "gray.400", zIndex: 1e3, transform: ei ? "translate(-25%, 25%)" : void 0, children: (0, i.jsx)(t.E, { name: K2.name || void 0, src: K2.logoUrl || void 0, bg: K2.logoUrl ? "transparent" : q, size: "full", w: "100%", fontSize: "1.3em", h: "100%", pointerEvents: "all" }) }) }) }) }), (0, i.jsx)(p.f, { children: (0, i.jsx)(f.f, { className: U.f, zIndex: "popover", maxW: "320px", children: W2 ? (0, i.jsx)(i.Fragment, { children: (0, i.jsxs)(d.f, { sx: G, children: [(0, i.jsxs)(s.f, { spacing: 3, px: 2, py: 1, alignItems: "center", children: [(0, i.jsx)(t.E, { name: D2 ? void 0 : en, src: ea, size: "sm", bg: R2.value, color: R2.isDark ? "white" : "black" }), (0, i.jsxs)(h.f, { spacing: 0, children: [(0, i.jsx)(m.f, { fontWeight: "bold", noOfLines: 1, wordBreak: "break-all", children: en }), (0, i.jsx)(m.f, { fontSize: "sm", color: _2, noOfLines: 1, wordBreak: "break-all", children: W2.email })] })] }), (0, i.jsx)(c.f, {}), (0, i.jsx)(u.f, { icon: (0, i.jsx)(j.f, { icon: v.Vo, fixedWidth: true }), onClick: eo, isDisabled: E2, children: (0, i.jsx)(k.O, { id: "LpPf_O" }) }), (0, i.jsx)(u.f, { icon: (0, i.jsx)(j.f, { fixedWidth: true, icon: v.U2 }), onClick: Y, children: z.f[ee]?.displayName || "Unknown" }), !V && (0, i.jsx)(u.f, { icon: (0, i.jsx)(j.f, { fixedWidth: true, icon: v.XZ }), onClick: () => {
      Q({ segmentEvent: M.o.GAMMA_PRO_UPSELL_CALLOUT_PROFILE_MENU, eventProperties: { source: "profile_menu" }, upsellLocation: "profileMenu", targetFeature: null });
    }, children: (0, i.jsx)(k.O, { id: "kwkhPe" }) }), (0, i.jsx)(u.f, { color: "red.500", icon: (0, i.jsx)(j.f, { icon: v._G, fixedWidth: true }), onClick: () => {
      (0, F.F)(), window.location.href = `${C.S.API_HOST}/logout`;
    }, isDisabled: E2, mb: 2, children: (0, i.jsx)(k.O, { id: "fcWrnU" }) }), (0, i.jsx)(L, { modalId: "ai-credits-modal-profile-menu", segmentEvent: M.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_PROFILE_MENU, upsellLocation: "credits.profileMenu" })] }) }) : (0, i.jsx)(u.f, { icon: (0, i.jsx)(j.f, { icon: v.ei, fixedWidth: true }), onClick: () => {
      window.location.href = "/signin";
    }, isDisabled: E2, children: (0, i.jsx)(k.O, { id: "n1ekoW" }) }) }) }), es && W2 && (0, i.jsx)(B.f, { orgId: K2?.id || "", isOpen: es, onClose: el, onAccountDeleteModalOpen: ed }), ec && W2 && (0, i.jsx)(N.f, { user: W2, isOpen: ec, onClose: eu }), Z && (0, i.jsx)(P.f, { onClose: J })] });
  });
  K.displayName = "ProfileMenu", e.s(["f", 0, K], 9072);
}, 577754, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), r = e.i(344233), n = e.i(216912), a = e.i(188407);
  let s = (0, n.f)(({ children: e2, icon: r2, onClick: n2, rightIcon: s2, variant: o2, isSelected: l, ...c }, d) => {
    let u = (0, a.Z)(["xs", "sm"]), f = "ghost";
    return l ? f = "plainSelected" : "solid" === o2 && (f = "solid"), (0, i.jsx)(t.f, { ref: d, variant: f, size: u, leftIcon: r2, onClick: n2, rightIcon: s2, fontWeight: "normal", ...c, children: e2 });
  }), o = (0, n.f)(({ icon: e2, variant: t2, isSelected: n2, ...a2 }, s2) => {
    let o2 = "ghost";
    return n2 ? o2 = "plainSelected" : "solid" === t2 && (o2 = "solid"), (0, i.jsx)(r.f, { ref: s2, variant: o2, fontWeight: "normal", size: "sm", icon: e2, ...a2 });
  });
  e.s(["B", 0, s, "n", 0, o]);
}, 981842, (e) => {
  "use strict";
  e.s(["f", 0, "gamma.cameFromOnboardingAgentStep"]);
}, 337798, 867373, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(701997);
  e.i(144786);
  var r = e.i(275316);
  e.i(734710);
  var n = e.i(430378), a = e.i(78387);
  let s = () => r.h.all().agentPlanMode;
  e.s(["n", 0, (e2) => {
    let i2 = parseInt((0, t.f)(`${e2}:exposure-order-v1`), 16) >>> 31 == 0 ? "ab_first" : "aa_first";
    for (let e3 of "ab_first" === i2 ? ["agentPlanMode", "dummyExposureCheck"] : ["dummyExposureCheck", "agentPlanMode"]) r.h.get(e3);
    n.f?.track(a.o.EXPERIMENT_EXPOSURE_ORDER, { exposure_order: i2 });
  }, "T", 0, () => {
    let [e2, t2] = (0, i.useState)(s);
    return (0, i.useEffect)(() => (t2(s()), r.h.hasInitialized || r.h.initializePromise.then(() => t2(s())), r.h.subscribe("agentPlanMode", (e3) => t2(e3))), []), e2;
  }], 337798);
  var o = e.i(212757), l = e.i(107749);
  let c = (e2) => ({ prompt: e2.prompt, ...e2.selectedSkills?.length ? { selectedSkills: e2.selectedSkills } : {}, attachments: e2.attachments, task: e2.task, imageMode: e2.imageMode }), d = (e2) => "" !== (0, o.H)(c(e2)) || !!e2.selectedSkills?.length;
  e.s(["M", 0, (e2) => !(0, l.O)(e2.selectedSkills ?? []) && d(e2), "W", 0, d, "K", 0, (e2) => null !== e2.submission, "i", 0, c, "S", 0, (e2, i2) => e2.route ?? i2], 867373);
}, 195697, (e) => {
  "use strict";
  e.i(709366);
  var i = e.i(683275);
  e.s(["f", 0, (e2) => {
    let t = e2.indexOf("[");
    for (let r2 of (0, i.f)(e2)) {
      if (-1 === t || t < r2.start) break;
      t < r2.end && (t = e2.indexOf("[", r2.end));
    }
    if (-1 === t) return null;
    let r = e2.indexOf("]", t + 1);
    return -1 === r || r === t + 1 ? null : { from: t, to: r + 1 };
  }]);
}, 435465, 884302, 305078, 215448, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(613616), n = e.i(555145), a = e.i(344233), s = e.i(147349), o = e.i(654656), l = e.i(892194), c = e.i(524473), d = e.i(575084), u = e.i(541075), f = e.i(408122), p = e.i(498817), h = e.i(198311), m = e.i(191788), g = e.i(730943), x = e.i(820555), b = e.i(769889);
  let v = [0, 0, 0.2, 1], j = `cubic-bezier(${v.join(", ")})`, y = `300ms ${j}`, k = `border-color ${y}`, _ = `border-color ${y} 80ms`;
  e.s(["v", 0, 80, "C", 0, k, "k", 0, _, "$", 0, y, "s", 0, 300, "K", 0, j, "e", 0, v], 884302);
  let C = ({ isCollapsed: e2, ...t2 }) => {
    let r2 = (0, l.W)("blue.200", "blue.800"), n2 = (0, l.W)("gray.500", "gray.400");
    return (0, i.jsx)(a.f, { size: "sm", variant: "outline", borderRadius: "full", color: n2, borderColor: e2 ? "transparent" : r2, _active: e2 ? { bg: "transparent" } : void 0, _hover: e2 ? { bg: "transparent" } : void 0, ...t2, sx: { ...t2.sx, transition: e2 ? k : _ } });
  };
  e.s(["f", 0, C], 305078);
  let S = ({ listening: e2, subscribeToVolume: t2, onClick: r2, isDisabled: n2 }) => e2 ? (0, i.jsx)(b.N, { size: "sm", subscribeToVolume: t2, onClick: r2 }) : (0, i.jsx)(C, { isCollapsed: false, icon: (0, i.jsx)(u.f, { icon: c.i$ }), "aria-label": f.X._({ id: "5rlLx5" }), "data-testid": "buddy-chat-dictation-button", isDisabled: n2, onClick: r2 }), w = ({ onClick: e2 }) => (0, i.jsx)(C, { isCollapsed: false, icon: (0, i.jsx)(u.f, { icon: c.gP }), "aria-label": f.X._({ id: "seSesk" }), "data-testid": "buddy-chat-dictation-discard-button", onClick: e2 });
  var E = e.i(71015);
  let W = (e2) => {
    let i2 = `${e2}ms`;
    return `background-color ${y} ${i2},padding ${y} ${i2},border-radius ${y} ${i2},box-shadow ${y} ${i2},border-color ${y} ${i2},margin ${y} ${i2}`;
  }, O = W(0), I = W(80), D = { duration: 0.3, ease: v }, R = { ...D, delay: 0.08 }, L = "28px", P = ({ children: e2 }) => (0, i.jsx)(h.f.div, { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1, transition: R }, exit: { height: 0, opacity: 0, transition: D }, style: { overflow: "hidden", width: "100%" }, children: e2 });
  e.s(["c", 0, 112, "L", 0, ({ kbInset: e2, isCollapsed: b2, onExpand: v2, expandArrow: j2 = false, isHidden: y2 = false, isInert: C2 = false, focusInput: W2, input: A2, inputOnly: T = false, bg: z, leadingAction: M, collapsedCallout: U, collapsedCalloutBg: $, aboveComposer: F, chips: N, secondaryAction: B, dictation: H, dictationDisabled: G, attachments: K, canSubmit: X, isSubmitting: q = false, isProcessing: V, onSubmit: Q, onStop: Z, children: Y }) => {
    let J, ee = (0, l.W)("white", "gray.800"), ei = z ?? ee, et = (0, l.W)("blue.100", "blue.900"), er = (0, l.W)("blue.900", "blue.300"), en = (0, l.W)("blue.300", "blue.700"), ea = (0, l.W)("blue.200", "blue.800"), es = (0, l.W)("blue.950", "blue.300"), eo = (0, l.W)("gray.500", "gray.400"), el = (0, l.W)("blue.700", "blue.300"), { setFooterHeightPx: ec, setBottomInsetPx: ed } = (0, E.W)(), [eu, ef] = (0, m.useState)(null), ep = (0, x.Q)() && !T && 0 === e2, eh = 0 === e2 ? "env(safe-area-inset-bottom, 0px)" : "0px";
    J = ep ? `max(calc(${eh} + var(--chakra-space-3)), var(--chakra-space-8))` : b2 ? `calc(${eh} + var(--chakra-space-3))` : eh, (0, m.useEffect)(() => {
      if (!eu) return;
      let e3 = () => {
        if (ec(eu.offsetHeight), b2) {
          let e4 = eu.getBoundingClientRect();
          ed(Math.max(0, window.innerHeight - e4.top));
        }
      };
      e3();
      let i2 = new ResizeObserver(e3);
      return i2.observe(eu, { box: "border-box" }), window.addEventListener("resize", e3), () => {
        i2.disconnect(), window.removeEventListener("resize", e3), ec(0), b2 && ed(0);
      };
    }, [eu, b2, e2, ec, ed]), (0, E.v)(eu);
    let em = b2 ? O : I, eg = b2 ? D : R, ex = { borderColor: b2 ? "transparent" : ea, sx: { transition: b2 ? k : _ } }, eb = b2 && !!U && !!$;
    return (0, g.createPortal)((0, i.jsx)(o.f, { ref: ef, position: "fixed", bottom: `${e2}px`, insetStart: 0, insetEnd: 0, opacity: y2 ? 0 : void 0, inert: C2 || void 0, pointerEvents: y2 ? "none" : void 0, zIndex: 1101, bg: b2 ? "transparent" : ei, px: 3 * !!b2, pb: J, spacing: 0, align: "stretch", transition: em, children: (0, i.jsx)(t.f, { transition: em, children: T ? (0, i.jsxs)(i.Fragment, { children: [Y, (0, i.jsx)(t.f, { w: "100%", px: 2, py: 2, children: A2 })] }) : (0, i.jsxs)(i.Fragment, { children: [j2 && b2 && !F && !U && (0, i.jsx)(r.f, { justify: "center", pb: 1.5, children: (0, i.jsx)(a.f, { "aria-label": f.X._({ id: "CL_NaF" }), icon: (0, i.jsx)(u.f, { icon: c.GM, fontSize: "12px" }), size: "xs", variant: "unstyled", display: "flex", w: "44px", h: "24px", minW: 0, bg: ee, color: eo, border: "2px solid", borderColor: et, borderRadius: "full", boxShadow: "md", onClick: () => v2() }) }), F && (0, i.jsx)(t.f, { px: 2 * !b2, transition: em, children: F }), b2 && U && (0, i.jsx)(t.f, { bg: $, mx: 4 * !!$, borderTopRadius: $ ? L : void 0, mb: $ ? -3 : 0, px: 3, pt: $ ? 3 : 2, pb: $ ? 5 : 2, boxShadow: $ ? "0 -2px 8px rgba(0, 0, 0, 0.08)" : void 0, transition: em, children: U }), (0, i.jsx)(p.f, { initial: false, children: !b2 && N && (0, i.jsx)(P, { children: N }, "chips") }), Y, (0, i.jsxs)(t.f, { display: "grid", gridTemplateAreas: b2 ? '"plus ta send"' : K ? '"attachments attachments attachments" "ta ta ta" "plus quick send"' : '"ta ta ta" "plus quick send"', gridTemplateColumns: "auto 1fr auto", alignItems: "center", rowGap: +!b2, columnGap: 2, mx: 2 * !b2, mb: 2 * !b2, px: b2 ? 2 : 3, py: b2 ? 2 : 3, bg: ee, borderRadius: L, border: "2px solid", borderColor: eb ? er : et, boxShadow: b2 ? "md" : "0 2px 4px rgba(0, 0, 0, 0.08)", cursor: b2 ? "text" : "auto", onClick: b2 ? () => {
      b2 && ((0, g.flushSync)(() => v2()), W2());
    } : void 0, transition: em, _focusWithin: b2 ? void 0 : { borderColor: en }, children: [!b2 && K && (0, i.jsx)(h.f.div, { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1, transition: R }, style: { gridArea: "attachments", overflow: "hidden", width: "100%" }, children: K }), (0, i.jsx)(h.f.div, { layout: true, layoutDependency: b2, transition: eg, style: { gridArea: "plus" }, children: H?.listening ? (0, i.jsx)(w, { onClick: H.cancel }) : M }), (0, i.jsx)(t.f, { gridArea: "ta", p: 1.5 * !b2, pb: 2 * !b2, transition: em, children: A2 }), !b2 && B && (0, i.jsx)(h.f.div, { initial: { opacity: 0, scale: 0.92 }, animate: { opacity: 1, scale: 1, transition: R }, style: { gridArea: "quick", justifySelf: "start" }, children: B }), (0, i.jsx)(h.f.div, { layout: true, layoutDependency: b2, transition: eg, style: { gridArea: "send" }, children: (0, i.jsxs)(n.f, { spacing: 2, children: [H && (H.available || H.listening) && (0, i.jsx)(S, { listening: H.listening, subscribeToVolume: H.subscribeToVolume, onClick: H.toggle, isDisabled: G }), V && (0, i.jsxs)(t.f, { position: "relative", boxSize: "32px", userSelect: "none", children: [(0, i.jsx)(a.f, { "aria-label": f.X._({ id: "jlxoSQ" }), icon: (0, i.jsx)(u.f, { icon: d.Qy }), size: "sm", variant: "outline", color: eo, ...ex, _active: { bg: "transparent" }, _hover: { bg: "transparent" }, onClick: (e3) => {
      e3.stopPropagation(), Z();
    }, borderRadius: "full", position: "absolute", inset: 0 }), (0, i.jsx)(s.f, { position: "absolute", inset: 0, boxSize: "32px", thickness: "2px", emptyColor: "transparent", color: es, speed: "0.8s", pointerEvents: "none" })] }), (!V || X && !b2) && (0, i.jsx)(a.f, { "aria-label": f.X._({ id: "U4Ud9_" }), icon: (0, i.jsx)(u.f, { icon: d.wW }), size: "sm", variant: "outline", color: X ? el : eo, ...ex, _active: { bg: "transparent" }, _hover: { bg: "transparent" }, isDisabled: !X, isLoading: q, onClick: Q, borderRadius: "full", pointerEvents: b2 ? "none" : void 0 })] }) })] })] }) }) }), document.body);
  }], 435465);
  var A = e.i(848809);
  e.s(["f", 0, ({ isCollapsed: e2, ...i2 }) => {
    let t2 = (0, A.f)(i2), { stop: r2 } = t2;
    return (0, m.useEffect)(() => {
      e2 && r2("sheet_collapse");
    }, [e2, r2]), t2;
  }], 215448);
}, 282854, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(892194), r = e.i(530521), n = e.i(408122), a = e.i(191788), s = e.i(492391), o = e.i(71015);
  let l = { duration: 0.3, ease: [0, 0, 0.2, 1] }, c = (e2) => 4 >= e2.y.get();
  e.s(["t", 0, ({ children: e2, kbInset: d, isOpen: u, onClose: f, binarySnap: p, disableScrollLocking: h }) => {
    let [m, g] = (0, r.s)("colors", ["white", "gray.800"]), x = (0, t.W)(m, g), b = (0, a.useRef)(null), v = (0, a.useRef)(null), j = (0, a.useRef)(null), [y, k] = (0, a.useState)(null), { setBottomInsetPx: _, footerHeightPx: C, focusInChat: S } = (0, o.W)();
    (0, o.v)(y);
    let w = (0, a.useRef)(u);
    (0, a.useEffect)(() => {
      w.current = u;
    }, [u]);
    let E = (0, a.useCallback)(() => {
      if (!w.current) return;
      let e3 = j.current;
      if (!e3) return;
      let i2 = e3.getBoundingClientRect();
      _(Math.max(0, window.innerHeight - i2.top));
    }, [_]), W = (0, a.useCallback)((e3) => {
      j.current = e3, k(e3), e3 && E();
    }, [E]), O = (0, a.useRef)(false);
    (0, a.useEffect)(() => {
      if (!u) {
        O.current && _(0), O.current = false;
        return;
      }
      return O.current = true, window.addEventListener("resize", E), () => {
        window.removeEventListener("resize", E);
      };
    }, [u, E, _]), (0, a.useEffect)(() => () => {
      w.current && _(0);
    }, [_]);
    let I = (0, a.useRef)(null), D = (0, a.useCallback)(() => {
      I.current && clearTimeout(I.current), requestAnimationFrame(E), I.current = setTimeout(E, 350);
    }, [E]);
    (0, a.useEffect)(() => () => {
      I.current && (clearTimeout(I.current), I.current = null);
    }, [u]);
    let R = d > 0, L = S || R, P = (0, a.useMemo)(() => ((e3, i2, t2 = false) => e3 || t2 ? [0, 1] : [0, i2 + 40, 1])(R, C, p), [R, C, p]), A = (0, a.useRef)(false), T = (0, a.useCallback)(() => {
      A.current = true;
    }, []);
    (0, a.useEffect)(() => {
      u || (A.current = false);
    }, [u]), (0, a.useEffect)(() => {
      if (!u || !A.current) return;
      let e3 = b.current, i2 = e3?.currentSnap;
      if (!e3 || void 0 === i2 || 0 === i2 || i2 === e3.snapPoints.length - 1) return;
      let t2 = e3.snapPoints[i2]?.snapValueY;
      void 0 !== t2 && Math.abs(e3.y.get() - t2) > 4 && e3.snapTo(i2);
    }, [C, u]), (0, a.useEffect)(() => {
      if (!u || d <= 0) return;
      let e3 = b.current;
      !e3 || void 0 === e3.currentSnap || c(e3) || e3.snapTo(e3.snapPoints.length - 1);
    }, [u, d]), (0, a.useEffect)(() => {
      if (!u) return;
      let e3 = b.current;
      if (!e3) return;
      let i2 = e3.snapPoints.length - 1;
      c(e3) && e3.currentSnap !== i2 && e3.snapTo(i2);
    }, [R, u]);
    let z = (0, a.useCallback)(() => {
      document.activeElement instanceof HTMLElement && document.activeElement.blur(), f();
    }, [f]);
    return (0, i.jsxs)(s.j, { ref: b, isOpen: u, onClose: z, onSnap: D, snapPoints: P, initialSnap: P.length - 1, avoidKeyboard: false, disableScrollLocking: h && !L, onOpenEnd: T, tweenConfig: l, style: { zIndex: 20 }, children: [(0, i.jsxs)(s.j.Container, { ref: W, role: "dialog", "aria-modal": false, "aria-label": n.X._({ id: "VFnqSd" }), style: { backgroundColor: x, maxHeight: "calc(100% - 100px - env(safe-area-inset-top))", overflow: "hidden", boxShadow: "0 -4px 24px rgba(0, 0, 0, 0.12)" }, children: [(0, i.jsx)("div", { onPointerDown: (e3) => {
      v.current || (v.current = { id: e3.pointerId, x: e3.clientX, y: e3.clientY });
    }, onPointerUp: (e3) => {
      let i2 = v.current;
      !i2 || i2.id !== e3.pointerId || (v.current = null, 8 >= Math.hypot(e3.clientX - i2.x, e3.clientY - i2.y) && z());
    }, children: (0, i.jsx)(s.j.Header, {}) }), (0, i.jsx)(s.j.Content, { disableDrag: true, scrollStyle: { display: "flex", flexDirection: "column" }, children: e2 })] }), (0, i.jsx)(s.j.Backdrop, { style: { backgroundColor: "transparent", pointerEvents: "none" } })] });
  }, "h", 0, () => {
    let [e2, i2] = (0, a.useState)(true), t2 = (0, a.useRef)(null), r2 = (0, a.useCallback)(() => {
      i2(false);
    }, []), n2 = (0, a.useCallback)(() => {
      t2.current?.blur(), i2(true);
    }, []);
    return { isCollapsed: e2, inputRef: t2, handleExpand: r2, handleCollapse: n2 };
  }]);
}, 248640, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(865639), r = e.i(918228), n = e.i(887527), a = e.i(571838), s = e.i(358003), o = e.i(892194), l = e.i(358280), c = e.i(408122), d = e.i(191788), u = e.i(361108), f = e.i(613616);
  e.i(828525);
  var p = e.i(896620);
  let h = ({ isDirty: e2, ...t2 }) => e2 ? (0, i.jsx)(p.f, { label: (0, i.jsxs)(r.f, { spacing: 1, children: [(0, i.jsx)(n.f, { children: (0, i.jsx)(l.O, { id: "cFW7WD" }) }), (0, i.jsx)(n.f, { fontSize: "xs", color: "whiteAlpha.700", children: (0, i.jsx)(l.O, { id: "qliBJ3" }) })] }), placement: "top", children: (0, i.jsx)(f.f, { bg: "gray.500", as: "span", display: "inline-flex", minW: 1.5, minH: 1.5, borderRadius: "full", cursor: "help", verticalAlign: "calc(var(--chakra-sizes-1-5) / 4)", ...t2 }) }) : null, m = ({ text: e2 = "", dontRenderEmpty: t2 = false }) => {
    let r2 = [...e2.matchAll(/\s/g)].map((e3) => e3.index);
    r2.push(e2.length);
    let n2 = -1;
    return 0 === e2.length ? t2 ? null : (0, i.jsx)(i.Fragment, { children: "\xA0" }) : (0, i.jsx)(i.Fragment, { children: r2.map((t3) => {
      let r3 = n2;
      return n2 = t3, (0, i.jsxs)(d.Fragment, { children: [r3 >= 0 && (0, i.jsx)(i.Fragment, { children: "\xA0" }), e2.slice(r3 + 1, t3)] }, t3);
    }) });
  };
  e.s(["f", 0, ({ pageTitle: e2, path: f2, onEditSubmit: p2, setIsEditing: g, isEditing: x, isSelected: b, isDirty: v, ...j }) => {
    let [y, k] = (0, d.useState)(e2 || ""), [_, C] = (0, d.useState)(void 0), [S, w] = (0, d.useState)(void 0), E = p2 && g, W = b && !x && E, O = (0, o.W)("gray.600", "gray.500"), I = (0, d.useRef)(null), D = (0, d.useRef)(null), R = (0, d.useRef)(false), L = (0, d.useRef)(false), P = (0, d.useRef)(false), A = (0, d.useId)();
    return (0, d.useEffect)(() => {
      x || k(e2 ?? "");
    }, [x, e2]), (0, d.useEffect)(() => {
      x && I.current && I.current.focus(), !x && L.current && (L.current = false, D.current?.focus());
    }, [x]), (0, d.useLayoutEffect)(() => {
      x && C(D.current?.offsetWidth);
    }, [y, x]), (0, d.useLayoutEffect)(() => {
      w(x ? D.current?.offsetHeight : void 0), C(x ? D.current?.offsetWidth : void 0);
    }, [x]), (0, i.jsxs)(r.f, { spacing: 0, alignItems: "flex-start", justifyContent: "flex-start", position: "relative", ...j, children: [x && E && (0, i.jsx)(t.f, { ref: I, value: y, variant: "outline", type: "text", name: "fileTitle", autoComplete: "off", size: "xs", ps: 1, bg: "inherit", position: "absolute", insetInlineStart: "-1px", _focus: { bg: "inherit" }, _hover: { bg: "inherit" }, maxLength: u.D, minW: "6em", w: _ ? `calc(${_}px + var(--input-padding) + var(--chakra-space-1))` : "100%", h: S ? `${S}px` : void 0, fontFamily: "inherit", fontWeight: "inherit", fontSize: "inherit", onBlur: (e3) => p2?.(e3.target.value), onChange: (e3) => {
      k(e3.target.value);
    }, onKeyDown: (i2) => {
      if (i2.stopPropagation(), "Escape" === i2.key) {
        L.current = R.current, g(false), k(e2 || "");
        return;
      }
      "Enter" !== i2.key || i2.shiftKey || i2.metaKey || i2.repeat || (i2.preventDefault(), L.current = R.current, p2(y), g(false));
    }, onFocus: () => {
      let e3 = I.current;
      e3 && (e3.select(), e3.scrollLeft = 0);
    } }), (0, i.jsx)(n.f, { textAlign: "start", ps: 1, noOfLines: 1, width: "100%", maxW: "100%", whiteSpace: "normal", wordBreak: "break-all", opacity: +!x, ref: D, onClick: W ? () => {
      R.current = false, g(true);
    } : void 0, role: W ? "button" : void 0, tabIndex: W ? 0 : void 0, "aria-describedby": W ? A : void 0, onBlur: () => {
      P.current = false;
    }, onKeyDown: W ? (e3) => {
      let i2 = e3.metaKey || e3.ctrlKey || e3.altKey || e3.shiftKey;
      "Enter" !== e3.key && " " !== e3.key || i2 || (e3.preventDefault(), e3.stopPropagation(), e3.repeat || ("Enter" === e3.key ? (R.current = true, g(true)) : P.current = true));
    } : void 0, onKeyUp: W ? (e3) => {
      " " === e3.key && P.current && (P.current = false, e3.preventDefault(), e3.stopPropagation(), R.current = true, g(true));
    } : void 0, pointerEvents: x ? "none" : "unset", "aria-hidden": x || void 0, zIndex: x ? -1 : void 0, children: x ? (0, i.jsx)(m, { text: y }) : e2 || (0, i.jsx)(l.O, { id: "kveQAJ" }) }), W && (0, i.jsx)(a.F, { id: A, children: c.X._({ id: "ZBdbv9" }) }), f2 && (0, i.jsxs)(n.f, { ps: 1, color: O, textAlign: "start", noOfLines: 1, fontFamily: "mono", fontSize: "xs", whiteSpace: "normal", wordBreak: "break-all", children: [(0, i.jsx)(h, { isDirty: !!v, bg: O, me: 1 }), (0, i.jsx)(s.f.span, { dir: "ltr", children: f2 })] })] });
  }], 248640);
}, 653741, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(189938), r = e.i(418755), n = e.i(176130), a = e.i(48142), s = e.i(103492), o = e.i(379575);
  let l = (e2) => 1 === e2.pages.length && false === e2.titleEdited, c = (e2) => l(e2) ? e2.pages[0].title : e2.title;
  e.s(["f", 0, l, "q", 0, (e2) => (0, n.J)(c(e2)), "M", 0, (e2, i2) => (e2?.pages.length === 1 && e2.pages[0].id === i2?.id ? c(e2) : i2?.title) ?? void 0, "y", 0, (e2) => {
    let c2 = e2?.pages[0]?.id, d = (0, r.Q)(), u = (0, i.useCallback)(() => (0, n.x)((0, t.H)(c2)(d.getState())), [d, c2]), [f] = (0, o.f)(u), [p] = (0, s.f)();
    return (0, i.useCallback)(async (i2) => {
      e2 && ((0, a.g)(e2) ? await p(e2, i2, true) : l(e2) ? await f(e2.pages[0], i2) : await p(e2, i2));
    }, [e2, f, p]);
  }]);
}, 812529, 59314, (e) => {
  "use strict";
  var i = e.i(191788);
  e.i(144786);
  var t = e.i(275316), r = e.i(724376), n = e.i(729032), a = e.i(418755);
  e.i(734710);
  var s = e.i(78387), o = e.i(468738);
  let l = (e2, { lifecycle: t2, historyKey: n2 = e2 } = {}) => {
    let a2 = (0, o.T)(), l2 = t2?.onShown, c = t2?.onDismiss, d = t2?.onAction, u = (0, i.useCallback)((i2) => {
      a2?.track(s.o.GUIDE_VIEWED, { guide_key: e2, ...i2 }), (0, r.m)(n2, { seenAt: /* @__PURE__ */ new Date() }), l2?.(i2);
    }, [a2, e2, n2, l2]);
    return { onShown: u, onDismiss: (0, i.useCallback)((i2) => {
      a2?.track(s.o.GUIDE_DISMISSED, { guide_key: e2, ...i2 }), (0, r.m)(n2, { archivedAt: /* @__PURE__ */ new Date() }), c?.(i2);
    }, [a2, e2, n2, c]), onAction: (0, i.useCallback)((i2) => {
      a2?.track(s.o.GUIDE_ACTION_CLICKED, { guide_key: e2, ...i2 }), (0, r.m)(n2, { interactedAt: /* @__PURE__ */ new Date() }), d?.(i2);
    }, [a2, e2, n2, d]) };
  };
  e.s(["f", 0, l], 59314), e.s(["f", 0, ({ guideKey: e2, location: s2, isLoading: o2, isEligible: c, trackShownWhen: d = true, experimentFlag: u, delayMs: f, cooldownMs: p, historyKey: h, metadata: m, lifecycle: g }) => {
    let { onShown: x, onDismiss: b, onAction: v } = l(e2, { lifecycle: g, historyKey: h }), [j, y] = (0, i.useState)(void 0 === f), k = (0, i.useRef)(f);
    (0, i.useEffect)(() => {
      let e3 = k.current;
      if (void 0 === e3) return;
      let i2 = setTimeout(() => y(true), e3);
      return () => clearTimeout(i2);
    }, []);
    let _ = o2 || !j, { hasInitialized: C } = (0, t.Y)(), S = !_ && c && (void 0 === u || C);
    (0, i.useEffect)(() => {
      (0, r.r)(s2, e2, { isLoading: _, isEligible: S, experimentFlag: u, cooldownMs: p, historyKey: h });
    }, [s2, e2, _, S, u, p, h]), (0, i.useEffect)(() => () => (0, r.d)(s2, e2), [s2, e2]);
    let w = (0, a.g)((0, n.q)(s2, e2)), E = (0, a.g)(n.d), W = w && (E === e2 || S), O = (0, i.useRef)(false);
    return (0, i.useEffect)(() => {
      W && d && !O.current && (O.current = true, x({ location: s2, ...m }));
    }, [W, d, x, s2, m]), { isVisible: W, onDismiss: (0, i.useCallback)(() => {
      b({ location: s2, ...m });
    }, [b, s2, m]), onAction: (0, i.useCallback)((e3) => {
      v({ location: s2, ...e3 });
    }, [v, s2]) };
  }], 812529);
}, 196885, (e) => {
  "use strict";
  var i = e.i(367792);
  let t = "https://apps.apple.com/us/app/gamma-app/id6768404578", r = "https://play.google.com/store/apps/details?id=app.gamma.mobile";
  e.s(["O", 0, t, "g", 0, r, "I", 0, { ios: t, android: r }, "s", 0, (e2) => {
    let t2 = new URL("/mobile-app", i.S.FRONTEND_URL);
    return Object.entries(e2 ?? {}).forEach(([e3, i2]) => t2.searchParams.set(e3, i2)), t2.toString();
  }]);
}, 370768, (e) => {
  "use strict";
  var i = e.i(196885), t = e.i(256266), r = e.i(820555);
  e.s(["o", 0, () => (0, r.Q)() || (0, t.C)() ? null : (0, t.S)(), "U", 0, (e2, t2) => {
    let r2 = new URL("ios" === e2 ? i.O : i.g), n = { utm_source: "gamma_web", utm_medium: "mobile_web_to_app", utm_campaign: t2 };
    return Object.entries(n).forEach(([e3, i2]) => r2.searchParams.set(e3, i2)), "android" === e2 && r2.searchParams.set("referrer", new URLSearchParams(n).toString()), r2.toString();
  }]);
}, 342929, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(275316), r = e.i(584710), n = e.i(736386), a = e.i(430378), s = e.i(78387), o = e.i(25747), l = e.i(911562), c = e.i(45652), d = e.i(370768), u = e.i(367792), f = e.i(89699);
  let p = ["sheet-home", "sheet-gamma", "header", "onboarding", "onboarding-dark", "login-sheet"], h = "gammaMobileWebToAppPreview", m = (e2) => p.some((i2) => i2 === e2), g = { onboardingStep: "20261201_mobile_web_to_app_onboarding_step", homeSheet: r.M.mobile_web_to_app_home_sheet, homeHeader: "20261201_mobile_web_to_app_home_header", gammaSheet: r.M.mobile_web_to_app_gamma_sheet, loginSheet: "20261201_mobile_web_to_app_login_sheet" }, x = { viewed: s.o.GUIDE_VIEWED, clicked: s.o.GUIDE_ACTION_CLICKED, dismissed: s.o.GUIDE_DISMISSED }, b = { status: "pending" }, v = { status: "unavailable" };
  e.s(["d", 0, () => {
    let e2, { user: t2, isUserLoading: r2 } = (0, o.G)(), { product: p2, isProductLoading: b2 } = (0, n.l)(), v2 = (0, c.Q)(), j = (0, i.useMemo)(() => v2 ? (() => {
      if ("production" === u.S.APPLICATION_ENVIRONMENT) return null;
      let e3 = new URLSearchParams(window.location.search).get("m2a");
      if ("off" === e3) return f.k.removeItem(h), null;
      if (m(e3)) return f.k.setItem(h, e3), e3;
      let i2 = f.k.getItem(h);
      return m(i2) ? i2 : null;
    })() : null, [v2]), y = (0, i.useMemo)(() => v2 ? (0, d.o)() : null, [v2]), k = y ?? "ios", _ = null !== y, C = !r2 && !!t2 && !b2 && null === p2, S = !!(t2 && (0, l.f)(t2) && (e2 = t2.createdTime, Date.now() - new Date(e2).getTime() >= 864e5)), w = (0, i.useCallback)((e3, i2, t3) => {
      a.f.track(x[e3], { guide_key: g[i2], surface: i2, os: k, ...t3 });
    }, [k]), E = (0, i.useCallback)((e3, i2, t3) => {
      a.f.track(s.o.MOBILE_WEB_TO_APP_WOULD_SHOW, { surface: e3, flag: i2, arm: t3, os: k });
    }, [k]);
    return { os: k, preview: j, canPrompt: _ && C, isReturningUser: _ && C && S, track: w, trackWouldShow: E };
  }, "I", 0, (e2, r2, n2, a2, { giveUpAfterMs: s2 } = {}) => {
    let { currentWorkspace: l2 } = (0, o.G)(), c2 = (0, t.Z)(l2?.id), d2 = (0, i.useSyncExternalStore)((e3) => t.h.onChange(e3), () => t.h.isUnavailable, () => false), [u2, f2] = (0, i.useState)(b), p2 = "pending" === u2.status;
    return (0, i.useEffect)(() => {
      if (!p2 || !n2) return;
      if (d2) return void f2(v);
      if (!c2 || !l2?.id) return;
      let i2 = t.h.get(e2);
      a2(r2, e2, String(i2)), f2({ status: "ready", arm: i2 });
    }, [p2, n2, d2, c2, l2?.id, e2, r2, a2]), (0, i.useEffect)(() => {
      if (void 0 === s2 || !p2 || !n2) return;
      let e3 = setTimeout(() => f2(v), s2);
      return () => clearTimeout(e3);
    }, [s2, p2, n2]), u2;
  }], 342929);
}, 350040, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(422276), r = e.i(262099), n = e.i(29704);
  e.s(["f", 0, ({ ...e2 }) => {
    let { reduxData: a, ...s } = e2, o = (0, r.f)(a, { isFrozen: true });
    return (0, i.jsx)(t.g, { store: o, children: (0, i.jsx)(n.f, { ...s, readOnly: true, isFrozen: true, animationsEnabled: false }) });
  }]);
}]);
