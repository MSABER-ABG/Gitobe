;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "fccf563b-2a06-ea5a-d00f-a539ca184b37");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 957233, 832924, 357295, 105389, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(555145), n = e.i(344233), s = e.i(721455), l = e.i(148318), a = e.i(826480), o = e.i(285042), c = e.i(182895), d = e.i(704273), u = e.i(259658), f = e.i(887527), p = e.i(935020), h = e.i(306841), m = e.i(470020), x = e.i(882255), g = e.i(7820), b = e.i(406112), v = e.i(865080), j = e.i(524473), k = e.i(541075);
  e.i(828525);
  var w = e.i(896620), y = e.i(358280), S = e.i(408122), C = e.i(191788), E = e.i(512998), _ = e.i(778829), O = e.i(272794), R = e.i(153006), M = e.i(103104), W = e.i(534904), L = e.i(736386), A = e.i(180939);
  e.i(734710);
  var T = e.i(78387), D = e.i(282482), I = e.i(147349), z = e.i(892194), P = e.i(243521), $ = e.i(41158), F = e.i(727961), H = e.i(25747), X = e.i(436634), G = e.i(792565);
  let N = [], B = ({ userId: e2, workspaceId: t2 }) => {
    let [i2, r2] = (0, G.j)(`pinnedSkills:${e2}:${t2}`, N), n2 = (0, C.useMemo)(() => Array.isArray(i2) ? i2.filter((e3) => "string" == typeof e3) : N, [i2]), s2 = (0, C.useCallback)((e3, t3) => {
      let i3 = n2.filter((t4) => t4 !== e3);
      r2(t3 ? [e3, ...i3] : i3);
    }, [n2, r2]);
    return { pinnedIds: n2, setPinned: s2 };
  };
  e.s(["f", 0, B], 832924);
  let U = ({ isParentOpen: e2, onSelect: n2, onDone: l2 }) => {
    let { currentWorkspace: c2, user: d2 } = (0, H.G)(), [u2, f2] = (0, C.useState)(false), g2 = (0, z.W)("white", "gray.950"), b2 = (0, z.W)("gray.800", "gray.200"), v2 = (0, C.useRef)(void 0), w2 = () => {
      clearTimeout(v2.current), f2(true);
    }, S2 = () => {
      clearTimeout(v2.current), v2.current = setTimeout(() => f2(false), 150);
    };
    (0, C.useEffect)(() => () => clearTimeout(v2.current), []), (0, C.useEffect)(() => {
      e2 || f2(false);
    }, [e2]);
    let [E2] = (0, P.f)("(hover: hover)", { ssr: false });
    if (!c2 || !d2) return null;
    let _2 = (0, t.jsxs)(r.f, { justify: "space-between", spacing: 4, w: "100%", children: [(0, t.jsx)(y.O, { id: "PCSkw2" }), (0, t.jsx)(k.f, { icon: j.z1, rotation: !E2 && u2 ? 90 : void 0 })] }), O2 = (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(q, { workspaceId: c2.id, userId: d2.id, onSelect: (e3) => {
      n2(e3), l2();
    } }), (0, t.jsx)(a.f, {}), (0, t.jsx)(o.f, { as: $.default, href: X.K, icon: (0, t.jsx)(k.f, { icon: j.Vo, fixedWidth: true }), onClick: l2, children: (0, t.jsx)(y.O, { id: "xzH02Y" }) })] });
    return E2 ? (0, t.jsxs)(h.f, { isOpen: e2 && u2, placement: "right-start", gutter: -4, isLazy: true, autoFocus: false, returnFocusOnClose: false, closeOnBlur: false, children: [(0, t.jsx)(m.f, { children: (0, t.jsx)(o.f, { "data-testid": "agent-chat-add-skills-menu-item", closeOnSelect: false, "aria-haspopup": "menu", "aria-expanded": u2, icon: (0, t.jsx)(k.f, { icon: j.hE, fixedWidth: true }), onClick: (e3) => {
      e3.preventDefault(), w2();
    }, onMouseEnter: w2, onMouseLeave: S2, children: _2 }) }), (0, t.jsx)(p.f, { children: (0, t.jsx)(x.f, { rootProps: { zIndex: 1700 }, minW: "14rem", maxW: "20rem", p: 0, bg: g2, color: b2, border: "none", borderRadius: "2xl", boxShadow: "0px 8px 16px rgba(0, 0, 0, 0.15)", _focus: { outline: "none" }, onMouseEnter: w2, onMouseLeave: S2, children: (0, t.jsx)(i.f, { role: "menu", px: 2, py: 2, maxH: "24rem", overflowY: "auto", children: (0, t.jsx)(s.k, { isOpen: true, autoSelect: false, closeOnBlur: false, closeOnSelect: false, children: O2 }) }) }) })] }) : (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(o.f, { "data-testid": "agent-chat-add-skills-menu-item", closeOnSelect: false, "aria-expanded": u2, icon: (0, t.jsx)(k.f, { icon: j.hE, fixedWidth: true }), onClick: (e3) => {
      e3.preventDefault(), f2((e4) => !e4);
    }, children: _2 }), u2 && (0, t.jsx)(i.f, { ps: 4, maxH: "16rem", overflowY: "auto", children: O2 })] });
  }, q = ({ workspaceId: e2, userId: i2, onSelect: n2 }) => {
    let { pinnedIds: s2 } = B({ userId: i2, workspaceId: e2 }), [l2] = (0, P.f)("(hover: hover)", { ssr: false }), [a2, c2] = (0, C.useState)(null), d2 = (0, C.useRef)(void 0);
    (0, C.useEffect)(() => () => clearTimeout(d2.current), []);
    let { data: u2, loading: p2, error: h2 } = (0, F.qE)({ variables: { workspaceId: e2 }, fetchPolicy: "cache-and-network" }), m2 = h2 ? [] : (u2?.skills ?? []).filter((t2) => t2.workspaceId === e2), x2 = new Set(s2), g2 = [...s2.flatMap((e3) => m2.find((t2) => t2.id === e3) ?? []), ...m2.filter((e3) => !x2.has(e3.id))];
    return p2 && 0 === g2.length ? (0, t.jsxs)(r.f, { px: 3, py: 2, role: "status", children: [(0, t.jsx)(I.f, { size: "xs" }), (0, t.jsx)(f.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(y.O, { id: "UgC40k" }) })] }) : h2 ? (0, t.jsx)(f.f, { px: 3, py: 2, fontSize: "sm", color: "gray.500", role: "alert", children: (0, t.jsx)(y.O, { id: "mJ4z7P" }) }) : 0 === g2.length ? (0, t.jsx)(f.f, { px: 3, py: 2, fontSize: "sm", color: "gray.500", children: (0, t.jsx)(y.O, { id: "l9hqdu" }) }) : (0, t.jsx)(t.Fragment, { children: g2.map((e3) => (0, t.jsx)(w.f, { label: e3.description ? (0, t.jsx)(f.f, { noOfLines: 6, children: e3.description }) : void 0, isOpen: l2 && a2 === e3.id, placement: "right", maxW: "20rem", children: (0, t.jsx)(o.f, { icon: (0, t.jsx)(k.f, { icon: j.hE, fixedWidth: true }), onClick: () => n2(e3), onMouseEnter: () => {
      var t2;
      return t2 = e3.id, void (clearTimeout(d2.current), d2.current = setTimeout(() => c2(t2), 400));
    }, onMouseLeave: () => {
      var t2;
      return t2 = e3.id, void (clearTimeout(d2.current), c2((e4) => e4 === t2 ? null : e4));
    }, children: (0, t.jsx)(f.f, { noOfLines: 1, children: e3.name }) }) }, e3.id)) });
  };
  var Q = e.i(277513);
  e.i(615835);
  var K = e.i(820555), V = e.i(432171), Y = e.i(976154), J = e.i(191065), Z = e.i(803972), ee = e.i(849187);
  let et = (e2, t2) => {
    let { isGammaOrgUser: i2 } = (0, H.G)(), r2 = (0, ee.S)("mcpEnabledConnectors"), n2 = (0, V.t)(Z.B, { variables: { workspaceId: e2 ?? "" }, skip: !t2 || !e2, fetchPolicy: "cache-and-network" }), s2 = (0, V.t)(Z.N, { variables: { workspaceId: e2 ?? "" }, skip: !t2 || !e2, fetchPolicy: "cache-and-network" }), { connectors: l2, hasConnectedConnector: a2 } = (0, C.useMemo)(() => {
      let l3 = s2.data?.workspaceConnectorAccessSettings;
      if (!t2 || s2.error || n2.error || !l3?.connectorsEnabled || !n2.data) return { connectors: [], hasConnectedConnector: false };
      let a3 = n2.data.mcpIntegrations.filter((e3) => e3.status === Y.eh.Connected && e3.enabled), o2 = (0, J.Y)(r2), c2 = O.V.filter(({ connectorId: e3, provider: t3 }) => {
        let r3;
        return (0, J.b)({ connectorId: e3, isGammaOrgUser: i2, enabledConnectors: o2 }) && (r3 = { kind: "provider", provider: t3 }, l3.connectorsEnabled && ("custom" === r3.kind || !l3.providerEnabledOverrides.some((e4) => e4.provider === r3.provider && !e4.enabled)));
      }).map(({ provider: e3, properName: t3 }) => ({ provider: e3, displayName: t3, connected: a3.some((t4) => t4.provider === e3) }));
      return { connectors: c2, hasConnectedConnector: c2.some((e3) => e3.connected) || !!e2 && !s2.loading && !n2.loading && a3.some((e3) => !e3.provider && !!e3.customMcpServerId) };
    }, [s2.data, s2.error, s2.loading, n2.data, n2.error, n2.loading, e2, t2, r2, i2]);
    return { connectors: l2, hasConnectedConnector: a2, hasAnyConnection: !!n2.data?.mcpIntegrations.some((e3) => e3.status === Y.eh.Connected), hasData: (!!s2.data || !!s2.error) && (!!n2.data || !!n2.error), ready: !t2 || (!s2.loading || !!s2.error) && (!n2.loading || !!n2.error) };
  };
  e.s(["f", 0, et], 357295);
  var ei = e.i(584710), er = e.i(203906), en = e.i(544212);
  let es = /* @__PURE__ */ new Set([Y.T7.Eligible, Y.T7.Seen]);
  var el = e.i(812529), ea = e.i(729032);
  e.i(832019);
  var eo = e.i(418755), ec = e.i(911562), ed = e.i(256266), eu = e.i(969641), ef = e.i(977790), ep = e.i(891494), eh = e.i(45646), em = e.i(325059);
  let ex = "connector-incentive-tip", eg = [{ name: "flip", options: { fallbackPlacements: ["bottom-start"] } }], eb = [{ name: "flip", options: { fallbackPlacements: ["bottom-end"] } }], ev = ({ amount: e2, expirationTime: i2 }) => {
    var r2;
    let n2 = S.X.number(e2), s2 = (r2 = Date.now(), i2 ? Math.max(1, Math.ceil((new Date(i2).getTime() - r2) / 36e5)) : 24);
    return (0, t.jsx)(y.O, { id: "PneguR", values: { GAMMA_ARTIFACT_PROPER_NOUN: M.rS, hours: s2, credits: n2 }, components: { 0: (0, t.jsx)("strong", {}) } });
  }, ej = ({ children: e2, tip: r2, onOpenConnectors: n2 }) => {
    let s2 = r2?.isOpen ?? false, l2 = (0, z.W)("blue.950", "blue.100"), a2 = (0, z.W)("gray.700", "gray.300"), o2 = (0, z.W)("white", "elevation.1"), c2 = r2?.offer, d2 = (0, em.i)();
    return (0, t.jsxs)(h.f, { isOpen: s2, isLazy: true, autoFocus: false, returnFocusOnClose: false, placement: d2 ? "right" : "left", modifiers: d2 ? eb : eg, closeOnBlur: false, closeOnEsc: false, arrowSize: 12, gutter: 16, arrowShadowColor: "transparent", children: [(0, t.jsx)(m.f, { children: (0, t.jsx)(i.f, { display: "inline-flex", "data-testid": "connector-incentive-tip-anchor", children: e2 }) }), (0, t.jsx)(p.f, { children: (0, t.jsxs)(x.f, { w: "340px", maxW: "calc(100vw - 24px)", p: 5, rootProps: { zIndex: "calc(var(--chakra-zIndices-dropdown) + 1)" }, "data-testid": ex, children: [(0, t.jsx)(ef.f, { bg: o2, shadowColor: "transparent" }), (0, t.jsx)(eh.f, { "aria-label": S.X._({ id: "pSq3Hq" }), onClick: r2?.onDismiss }), (0, t.jsxs)(ep.f, { p: 0, children: [(0, t.jsx)(f.f, { fontSize: "lg", fontWeight: "600", color: l2, pe: 8, children: (0, t.jsx)(y.O, { id: "DRNn50" }) }), (0, t.jsx)(f.f, { fontSize: "sm", color: a2, mt: 2, children: c2 ? (0, t.jsx)(ev, { amount: c2.amount, expirationTime: c2.expirationTime }) : (0, t.jsx)(y.O, { id: "q40xR_", values: { GAMMA_ARTIFACT_PROPER_NOUN: M.rS } }) }), c2 && (0, t.jsx)(eu.f, { mt: 4, w: "100%", variant: "solid", onClick: n2, children: (0, t.jsx)(y.O, { id: "pzNRJO" }) })] })] }) })] });
  }, ek = Date.now(), ew = "agent-chat-add-button";
  e.s(["f", 0, ew], 105389), e.s(["f", 0, ({ workspaceId: e2, preferredConnectorProviders: I2, isDisabled: z2, size: P2 = "xs", onUploadClick: $2, onAddTemplate: F2, onAddGamma: X2, deepResearch: G2, suggestions: N2, loggingContext: B2, onTriggerClick: q2, showConnectorIncentiveTip: V2 = false, onMenuOpenChange: J2, hideTooltip: Z2, onConnectorsOpened: ee2, onSelectSkill: eu2 }) => {
    let ef2 = (0, Q.f)(), ep2 = !!eu2 && ef2, eh2 = (0, b.f)(), [em2, eg2] = (0, C.useState)(false), [eb2, ev2] = (0, C.useState)(false), { isOpen: ey, onOpen: eS, onClose: eC } = (0, b.f)({ onOpen: () => J2?.(true), onClose: () => {
      eg2(false), ev2(false), eh2.onClose(), J2?.(false);
    } }), { isOpen: eE, onOpen: e_, onClose: eO } = (0, b.f)(), [eR, eM] = (0, C.useState)(), eW = "entry" === B2.surface ? { draftId: B2.draftId } : {}, eL = (0, _.f)({ workspaceId: e2, loggingContext: { source: O._.ComposeMenu, menuSource: E.r.AgentComposeMenu, ...eW } }), eA = (0, C.useRef)(null), eT = (0, C.useRef)(null), eD = (0, C.useRef)(null), eI = (0, A.m)("deep_research"), { currentWorkspace: ez } = (0, H.G)(), eP = G2 && ez?.workspaceSettings?.agent_web_search_allowed !== false && !(0, K.Q)(), { openUpsellModal: e$ } = (0, L.l)(), eF = (({ workspaceId: e3, isEnabled: t2 }) => {
      let i2, r2 = t2 && !!e3 && !(0, ed.r)() && !(0, K.Q)(), { notification: n2, isLoading: s2 } = (0, en.t)(ei.M.connector), { user: l2, isUserLoading: a2 } = (0, H.G)(), { isUpsellModalOpen: o2 } = (0, L.l)(), c2 = (i2 = n2?.status) === Y.T7.Eligible || i2 === Y.T7.Seen, d2 = et(e3, r2 && c2), u2 = (0, eo.g)((0, ea.h)(ei.j.dashboard_modal)), f2 = (0, eo.g)((e4) => (0, ea.a)(e4)[ei.M.gamma5_home_tour]?.seenAt), p2 = void 0 !== f2 && new Date(f2).getTime() >= ek, h2 = r2 && "free" === u2 && !p2 && !a2 && (0, ec.f)(l2) && !o2 && c2 && d2.hasData && d2.connectors.length > 0 && !d2.hasConnectedConnector && !d2.hasAnyConnection, m2 = r2 && (s2 || c2 && (a2 || "loading" === u2 || !d2.hasData)), x2 = (({ isCandidate: e4 = true, ...t3 }) => {
        let { isLoading: i3, isEligible: r3, notification: n3, lifecycle: s3, historyKey: l3 } = ((e5) => {
          let t4, { isLoading: i4, notification: r4 } = (0, en.t)(e5), n4 = (0, en.X)(e5), { currentWorkspace: s4 } = (0, H.G)(), l4 = (0, C.useMemo)(() => ({ onShown: () => n4(Y.T7.Seen), onDismiss: () => n4(Y.T7.Dismissed), onAction: () => n4(Y.T7.Engaged) }), [n4]), a3 = !!r4 && es.has(r4.status), o3 = (t4 = s4?.id, r4?.scope === Y.ju.UserWorkspace && t4 ? (0, er.B)(e5, t4) : e5);
          return { isLoading: i4, isEligible: a3, notification: r4, lifecycle: l4, historyKey: o3 };
        })(t3.guideKey);
        return { ...(0, el.f)({ ...t3, isLoading: t3.isLoading || e4 && i3, isEligible: e4 && t3.isEligible && r3, lifecycle: s3, historyKey: l3 }), notification: n3 };
      })({ guideKey: ei.M.connector, location: ei.j.main_ui_popup, isCandidate: r2, isLoading: m2, isEligible: h2 });
      if (!r2) return;
      let g2 = x2.isVisible ? x2.notification?.reward : void 0;
      return { isOpen: x2.isVisible, offer: g2 ? { amount: g2.amount, expirationTime: g2.expirationTime ?? null } : void 0, onDismiss: x2.onDismiss, onEngage: x2.onAction };
    })({ workspaceId: e2, isEnabled: V2 && !z2 && !I2?.length }), eH = eF?.isOpen ?? false, [eX, eG] = (0, C.useState)(false), eN = (0, C.useRef)(eF?.onEngage);
    return eN.current = eF?.onEngage, (0, C.useEffect)(() => {
      if (!eb2 || !eH) return;
      let e3 = setTimeout(() => eN.current?.(), 1e3);
      return () => clearTimeout(e3);
    }, [eb2, eH]), (0, C.useEffect)(() => {
      em2 && ey && eX && (eg2(false), ev2(true));
    }, [em2, ey, eX]), (0, v.f)({ enabled: ey, ref: eT, handler: (e3) => {
      let t2 = e3.target;
      t2 instanceof Node && eA.current?.contains(t2) || t2 instanceof Element && t2.closest(`[role="menu"], [role="status"], [role="alert"], [data-testid="${ex}"]`) || eC();
    } }), (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(s.k, { placement: "top-start", isLazy: true, autoSelect: false, closeOnBlur: false, closeOnSelect: false, isOpen: ey, onOpen: eS, onClose: eC, children: [(0, t.jsx)(ej, { tip: eF, onOpenConnectors: () => {
      (eF?.onEngage(), ey && eX) ? ev2(true) : (eg2(true), ey || eS());
    }, children: (0, t.jsx)(w.f, { label: (0, t.jsx)(y.O, { id: "NJGGnE" }), isDisabled: z2 || ey || Z2 || eH, placement: "bottom", openDelay: 500, children: (0, t.jsx)(l.f, { ref: eA, as: n.f, size: P2, variant: "plain", isRound: true, "aria-label": S.X._({ id: "v0wK-M" }), "data-testid": ew, icon: (0, t.jsx)(i.f, { as: "span", display: "inline-flex", transform: ey ? "rotate(45deg)" : void 0, transition: "transform 0.2s ease", children: (0, t.jsx)(k.f, { icon: j.$E }) }), isDisabled: z2, onClick: q2 }) }) }), (0, t.jsx)(p.f, { children: (0, t.jsxs)(d.f, { ref: eT, minW: "16rem", onAnimationComplete: (e3) => eG("enter" === e3), children: [(0, t.jsx)(o.f, { "data-testid": "agent-chat-upload-menu-item", icon: (0, t.jsx)(k.f, { icon: j.lA, fixedWidth: true }), onClick: () => {
      $2(), eC();
    }, children: (0, t.jsx)(y.O, { id: "9wZ3fY" }) }), N2 && (0, t.jsxs)(h.f, { placement: "right-start", isLazy: true, isOpen: ey && eh2.isOpen, onClose: eh2.onClose, returnFocusOnClose: false, closeOnBlur: false, autoFocus: false, children: [(0, t.jsx)(m.f, { children: (0, t.jsx)(o.f, { closeOnSelect: false, "aria-haspopup": "menu", onClick: eh2.onOpen, onMouseEnter: eh2.onOpen, icon: (0, t.jsx)(k.f, { icon: j.zz, fixedWidth: true }), children: (0, t.jsxs)(r.f, { justify: "space-between", spacing: 4, w: "100%", children: [(0, t.jsx)(y.O, { id: "8J32PY" }), (0, t.jsxs)(r.f, { spacing: 2, children: [(0, t.jsx)(f.f, { color: "gray.500", children: N2.enabled ? S.X._({ id: "r1ebjx" }) : S.X._({ id: "4Gbb4-" }) }), (0, t.jsx)(k.f, { icon: j.z1 })] })] }) }) }), (0, t.jsx)(p.f, { children: (0, t.jsx)(x.f, { w: "auto", children: (0, t.jsx)(s.k, { isOpen: true, closeOnBlur: false, children: (0, t.jsx)(d.f, { minW: "8rem", children: (0, t.jsxs)(u.f, { type: "radio", value: N2.enabled ? "on" : "off", onChange: (e3) => {
      N2.onToggle("on" === e3), eh2.onClose(), eC();
    }, children: [(0, t.jsx)(c.f, { value: "on", children: (0, t.jsx)(y.O, { id: "r1ebjx" }) }), (0, t.jsx)(c.f, { value: "off", children: (0, t.jsx)(y.O, { id: "4Gbb4-" }) })] }) }) }) }) })] }), (F2 || X2) && (0, t.jsx)(a.f, {}), F2 && (0, t.jsx)(o.f, { "data-testid": "agent-chat-add-template-menu-item", icon: (0, t.jsx)(k.f, { icon: j.j4, fixedWidth: true }), onClick: () => {
      F2(), eC();
    }, children: (0, t.jsx)(y.O, { id: "ByfjMk" }) }), X2 && (0, t.jsx)(o.f, { "data-testid": "agent-chat-add-gamma-menu-item", icon: (0, t.jsx)(k.f, { icon: j.Ng, fixedWidth: true }), onClick: () => {
      X2(), eC();
    }, children: (0, t.jsx)(y.O, { id: "E_qjf9", values: { GAMMA_ARTIFACT_PROPER_NOUN: M.rS } }) }), ep2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(a.f, {}), (0, t.jsx)(U, { isParentOpen: ey, onSelect: eu2, onDone: eC })] }), e2 && !(0, K.Q)() && (0, t.jsxs)(t.Fragment, { children: [!ep2 && (0, t.jsx)(a.f, {}), (0, t.jsx)(E.J, { workspaceId: e2, preferredProviders: I2, isDisabled: z2, triggerRef: eD, source: E.r.AgentComposeMenu, connectFlow: eL, isSubmenuOpen: eb2, onSubmenuOpen: () => ev2(true), onSubmenuClose: () => ev2(false), onTriggerClick: () => {
      eH && eF?.onEngage();
    }, onSubmenuOpened: (e3) => {
      ee2?.(), (0, D.q)({ ...B2, opener: "attachMenu", target: "submenu", ...void 0 === e3 ? {} : { enabledCount: e3 } });
    }, onManageConnectorsClick: (e3, t2) => {
      eM(t2), eC(), e_(), (0, D.q)({ ...B2, target: "manageModal", ...e3 });
    } }), eP && (0, t.jsx)(a.f, {})] }), eP && (0, t.jsx)(t.Fragment, { children: (0, t.jsx)(c.f, { type: "checkbox", isChecked: G2.enabled, isDisabled: G2.isDisabled, icon: null, iconSpacing: 0, closeOnSelect: false, "data-testid": "agent-chat-research-menu-item", onClick: () => {
      if (!eI) {
        eC(), e$({ segmentEvent: T.o.GAMMA_PRO_UPSELL_DEEP_RESEARCH, upsellLocation: "agentDeepResearch", targetFeature: "deep_research" });
        return;
      }
      G2.onToggle(!G2.enabled);
    }, children: (0, t.jsxs)(r.f, { spacing: 3, justify: "space-between", w: "100%", children: [(0, t.jsxs)(r.f, { spacing: 3, children: [(0, t.jsx)(k.f, { icon: j.CL, fixedWidth: true }), (0, t.jsx)(y.O, { id: "5qWwNy" })] }), eI ? (0, t.jsx)(g.f, { size: "sm", isChecked: G2.enabled, isReadOnly: true, pointerEvents: "none", "aria-hidden": true }) : (0, t.jsx)(W.L, { productFeature: "deep_research", canUseFeature: eI })] }) }) })] }) })] }), (0, t.jsx)(R.f, { isOpen: eE, onClose: eO, loggingContext: { source: O._.ComposeModal, ...eW }, initialProvider: eR, finalFocusRef: eA })] });
  }], 957233);
}, 66691, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(969641), n = e.i(358003), s = e.i(555145), l = e.i(721455), a = e.i(148318), o = e.i(826480), c = e.i(932786), d = e.i(285042), u = e.i(182895), f = e.i(704273), p = e.i(935020), h = e.i(7820), m = e.i(887527), x = e.i(892194), g = e.i(406112), b = e.i(865080), v = e.i(654656), j = e.i(524473), k = e.i(575084), w = e.i(541075);
  e.i(828525);
  var y = e.i(896620), S = e.i(358280), C = e.i(408122), E = e.i(191788);
  e.i(144786);
  var _ = e.i(849187), O = e.i(534904), R = e.i(736386), M = e.i(180939);
  e.i(734710);
  var W = e.i(78387), L = e.i(282482);
  e.i(615835);
  var A = e.i(25747), T = e.i(188407), D = e.i(256266), I = e.i(820555), z = e.i(96265), P = e.i(134939), $ = e.i(498402), F = e.i(24951);
  let H = { express: { regular: j.A_, solid: k.A_ }, plan: { regular: j.pm, solid: k.pl }, relaxed: { regular: j.uY, solid: k.uX } }, X = [[false, true, false], [true, true, true], [false, true, false]], G = { low: { colorScheme: "blue", filled: [[null, null, false], [null, false, false], [true, false, false]] }, medium: { colorScheme: "purple", filled: [[null, null, false], [null, true, false], [true, true, false]] }, high: { colorScheme: "pink", filled: [[null, null, true], [null, true, true], [true, true, true]] } }, N = "orange.500", B = (e2) => `${e2}.${"blue" === e2 ? "500" : "600"}`, U = ({ filled: e2, boxSize: i2 = "14px" }) => {
    let r2 = (0, x.W)("blackAlpha.300", "whiteAlpha.400");
    return (0, t.jsx)(n.f.svg, { viewBox: "0 0 12.5 12.5", boxSize: i2, flexShrink: 0, display: "block", "aria-hidden": true, children: e2.flatMap((e3, i3) => e3.flatMap((e4, s2) => null == e4 ? [] : [(0, t.jsx)(n.f.circle, { cx: 4.5 * s2 + 1.75, cy: 4.5 * i3 + 1.75, r: 1.75, fill: e4 ? "currentColor" : r2 }, `${s2}-${i3}`)])) });
  }, q = (e2, t2) => e2.find((e3) => e3.value === t2)?.label, Q = () => (0, D.r)() ? "bottom-end" : "right-start", K = "calc(100vw - 16px)", V = ({ title: e2, valueLabel: i2, groups: r2 }) => {
    let n2 = (0, x.W)("gray.600", "gray.400"), o2 = (0, x.W)((0, F.u)("wash"), "whiteAlpha.100");
    return (0, t.jsxs)(l.k, { placement: Q(), gutter: 4, isLazy: true, children: [(0, t.jsx)(a.f, { as: d.f, closeOnSelect: false, _hover: { bg: o2 }, _focus: { bg: o2 }, children: (0, t.jsxs)(s.f, { justify: "space-between", spacing: 6, children: [(0, t.jsxs)(v.f, { align: "start", spacing: 0, children: [(0, t.jsx)(m.f, { fontSize: "2xs", color: n2, lineHeight: "short", children: e2 }), (0, t.jsx)(m.f, { fontSize: "sm", lineHeight: "short", children: i2 })] }), (0, t.jsx)(w.f, { icon: j.z1, size: "xs" })] }) }), (0, t.jsx)(p.f, { children: (0, t.jsx)(f.f, { maxH: "320px", overflowY: "auto", maxW: K, children: r2.map((e3) => (0, t.jsxs)(v.f, { align: "stretch", spacing: 0, children: [e3.title && (0, t.jsx)(m.f, { fontSize: "2xs", fontWeight: "semibold", color: n2, textTransform: "uppercase", px: 3, py: 1, children: e3.title }), e3.options.map((e4) => (0, t.jsx)(d.f, { onClick: e4.onClick, children: (0, t.jsxs)(s.f, { justify: "space-between", spacing: 4, w: "100%", children: [(0, t.jsx)(m.f, { fontSize: "sm", children: e4.label }), e4.isSelected && (0, t.jsx)(w.f, { icon: j.Ld, size: "xs" })] }) }, e4.key))] }, e3.key)) }) })] });
  }, Y = ({ colorScheme: e2 = "blue", isChecked: i2, isDisabled: r2, onClick: n2, children: s2 }) => {
    let l2 = (0, x.W)("blackAlpha.50", "whiteAlpha.100"), a2 = (0, x.W)(`${e2}.50`, `${e2}.900`), o2 = (0, x.W)(`${e2}.200`, `${e2}.400`);
    return (0, t.jsx)(u.f, { type: "radio", isChecked: i2, isDisabled: r2, closeOnSelect: false, icon: null, iconSpacing: 0, onClick: n2, borderWidth: "1px", borderRadius: "lg", borderColor: i2 ? o2 : "transparent", bg: i2 ? a2 : void 0, px: 3, py: 2.5, _hover: { bg: i2 ? a2 : l2 }, _focus: { bg: i2 ? a2 : l2 }, _focusVisible: { boxShadow: "outline" }, _disabled: { opacity: 0.4, cursor: "not-allowed", _hover: { bg: "transparent" } }, children: s2 });
  }, J = (0, E.memo)(function({ value: e2, onChange: n2, showCustomPreset: k2, harnessModels: F2, customConfig: J2, onCustomConfigChange: Z, draftId: ee, isDisabled: et = false, togglesDisabled: ei = false, size: er = "sm", tiersDisabled: en = false, deepResearch: es, fastMode: el, relaxedPace: ea, onMenuOpenChange: eo }) {
    let ec, { i18n: ed } = (0, S.z)(), eu = (0, g.f)({ onOpen: () => eo?.(true), onClose: () => eo?.(false) }), ef = (0, g.f)(), ep = (0, E.useRef)(null), eh = (0, E.useRef)(null), em = (0, E.useRef)(null), ex = (0, E.useRef)(null), [eg, eb] = (0, E.useState)(null), ev = () => {
      ef.onClose(), eu.onClose();
    };
    (0, b.f)({ enabled: eu.isOpen, ref: eh, handler: (e3) => {
      let t2 = e3.target;
      t2 instanceof Node && ep.current?.contains(t2) || t2 instanceof Element && t2.closest('[role="menu"]') || ev();
    } }), (0, b.f)({ enabled: ef.isOpen, ref: ex, handler: (e3) => {
      let t2 = e3.target;
      t2 instanceof Node && em.current?.contains(t2) || (!(t2 instanceof Element && t2.closest('[role="menu"]')) || t2 instanceof Node && eh.current?.contains(t2)) && ef.onClose();
    } });
    let ej = (0, T.Z)({ base: "bottom-end", md: "top-end" }) ?? "top-end", ek = (0, x.W)("gray.600", "gray.400"), ew = (0, x.W)("blackAlpha.100", "whiteAlpha.100"), ey = (0, x.W)("blackAlpha.50", "whiteAlpha.50"), eS = (0, x.W)("deepocean.100", "elevation.6"), eC = (0, x.W)("white", "elevation.2"), eE = (0, x.W)("deepocean.100", "elevation.5"), e_ = (0, x.W)("deepocean.50", "elevation.4"), eO = (0, x.W)("orange.50", "orange.900"), eR = (0, x.W)("orange.200", "orange.400"), eM = "custom" === e2 ? void 0 : G[e2], eW = eM ? B(eM.colorScheme) : N, eL = eM ? (ec = eM.colorScheme, `${ec}.600`) : N, eA = (0, _.S)("agentFullModelPicker"), eT = (0, $.d)(), { openUpsellModal: eD } = (0, R.l)(), { currentWorkspace: eI } = (0, A.G)(), ez = (0, M.m)("deep_research"), eP = (0, I.Q)() || eI?.workspaceSettings?.agent_web_search_allowed === false ? void 0 : es, e$ = el?.enabled ? "express" : ea?.enabled ? "relaxed" : "plan", eF = [...el ? ["express"] : [], "plan", ...ea ? ["relaxed"] : []], eH = (e3) => "express" === e3 ? C.X._({ id: "OHkW6o" }) : "relaxed" === e3 ? C.X._({ id: "JyNHbf" }) : C.X._({ id: "c85hee" }), eX = "express" === e$ ? C.X._({ id: "50D5aS" }) : "relaxed" === e$ ? C.X._({ id: "fVpPw8" }) : C.X._({ id: "MQCPdi" }), eG = "express" === e$ ? C.X._({ id: "9c5Tuw" }) : "relaxed" === e$ ? C.X._({ id: "mzTI2C" }) : null, eN = P.J.filter((e3) => !(0, I.Q)() || !(0, P.g)(e3) || eT[e3]), eB = (0, z.s)(J2, F2), eU = (0, z.A)(eB, F2), eq = F2.models, eQ = q(eq, eU.model) ?? eU.model ?? "Default", eK = (0, z.h)(eU.thinkingLevel) ?? eU.thinkingLevel ?? "Model default", eV = "custom" === e2 ? eQ : ed._(P.d[e2]), eY = (0, t.jsx)(i.f, { as: "span", color: eW, display: "inline-flex", children: (0, t.jsx)(U, { filled: eM?.filled ?? X, boxSize: "12px" }) }), eJ = (t2) => {
      Z(t2), "custom" !== e2 && ((0, L.L)({ draftId: ee, from: e2, to: "custom" }), n2("custom"));
    }, eZ = (e3, t2, i2, { defaultLabel: r2 }) => [{ key: `${t2}-default`, options: [{ key: `${t2}-default`, label: r2, isSelected: !e3, onClick: () => i2(void 0) }] }, ...(0, z.i)(eq).map((r3) => ({ key: `${t2}-${r3.provider}`, title: r3.label, options: r3.options.map((r4) => ({ key: `${t2}-${r4.value}`, label: r4.label, isSelected: e3 === r4.value, onClick: () => i2(r4.value) })) }))];
    return (0, t.jsxs)(l.k, { placement: ej, closeOnSelect: false, closeOnBlur: false, isOpen: eu.isOpen, onOpen: () => {
      let t2 = ep.current?.getBoundingClientRect();
      t2 && eb(Math.max(160, Math.floor(Math.max(t2.top, window.innerHeight - t2.bottom) - 24))), eu.onOpen(), (0, L.v)({ draftId: ee, current: e2 });
    }, onClose: ev, children: [(0, t.jsxs)(a.f, { ref: ep, as: r.f, variant: "ghost", colorScheme: "alpha", size: er, borderRadius: "full", fontWeight: "medium", minW: 0, flexShrink: 1, isDisabled: et, _expanded: { bg: ew }, leftIcon: eY, children: [(0, t.jsx)(i.f, { as: "span", color: eL, isTruncated: true, children: eV }), eG && (0, t.jsx)(i.f, { as: "span", color: ek, ms: 1.5, flexShrink: 0, children: eG })] }), (0, t.jsx)(p.f, { children: (0, t.jsxs)(f.f, { ref: eh, w: "300px", minW: "300px", maxW: "300px", maxH: null === eg ? "30rem" : `min(30rem, ${eg}px)`, overflowY: "auto", borderRadius: "2xl", p: 2, children: [(0, t.jsx)(c.f, { title: C.X._({ id: "H0u7Je" }), children: (0, t.jsx)(v.f, { align: "stretch", spacing: 1, children: eN.map((r2) => {
      let l2 = G[r2];
      return (0, t.jsx)(Y, { colorScheme: l2.colorScheme, isChecked: e2 === r2, isDisabled: en, onClick: () => ((t2) => {
        if ((0, P.g)(t2) && !eT[t2]) {
          eu.onClose(), eD({ segmentEvent: W.o.GAMMA_UPSELL_CALLOUT_AGENT_MODEL_PRESETS, eventProperties: { preset: t2 }, upsellLocation: "agentModelPresets", targetFeature: P.B[t2] });
          return;
        }
        t2 !== e2 && (0, L.L)({ draftId: ee, from: e2, to: t2 }), n2(t2);
      })(r2), children: (0, t.jsxs)(s.f, { align: "start", spacing: 2.5, children: [(0, t.jsx)(i.f, { as: "span", display: "inline-flex", color: B(l2.colorScheme), flexShrink: 0, mt: 0.5, children: (0, t.jsx)(U, { filled: l2.filled }) }), (0, t.jsxs)(i.f, { minW: 0, flex: 1, children: [(0, t.jsx)(m.f, { fontWeight: "semibold", lineHeight: "short", children: ed._(P.d[r2]) }), (0, t.jsx)(m.f, { fontSize: "xs", color: ek, mt: 0.5, children: ed._(P.S[r2]) })] }), (0, P.g)(r2) && (0, t.jsx)(O.L, { canUseFeature: eT[r2], productFeature: P.B[r2], fontSize: "xxs", px: 1.5, py: 0.5, flexShrink: 0, alignSelf: "flex-start" })] }) }, r2);
    }) }) }), k2 && (0, t.jsx)(t.Fragment, { children: (0, t.jsxs)(l.k, { placement: Q(), gutter: 4, isLazy: true, closeOnBlur: false, isOpen: ef.isOpen, onOpen: ef.onOpen, onClose: ef.onClose, children: [(0, t.jsx)(a.f, { ref: em, as: d.f, closeOnSelect: false, borderRadius: "lg", borderWidth: "1px", borderColor: "custom" === e2 ? eR : "transparent", bg: "custom" === e2 ? eO : void 0, px: 3, py: 2.5, ..."custom" === e2 && { _hover: { bg: eO }, _focus: { bg: eO }, _active: { bg: eO } }, children: (0, t.jsxs)(s.f, { align: "center", spacing: 2.5, children: [(0, t.jsx)(i.f, { as: "span", color: N, display: "inline-flex", flexShrink: 0, children: (0, t.jsx)(U, { filled: X }) }), (0, t.jsxs)(s.f, { minW: 0, flex: 1, spacing: 4, align: "baseline", justify: "space-between", children: [(0, t.jsx)(m.f, { fontWeight: "semibold", lineHeight: "short", flexShrink: 0, children: ed._(P.d.custom) }), (0, t.jsx)(m.f, { fontSize: "xs", color: ek, isTruncated: true, textAlign: "end", children: `${eQ} \xB7 ${eK}` })] }), (0, t.jsx)(i.f, { as: "span", color: ek, display: "inline-flex", flexShrink: 0, alignSelf: "center", children: (0, t.jsx)(w.f, { icon: j.z1, size: "xs" }) })] }) }), (0, t.jsx)(p.f, { children: (0, t.jsxs)(f.f, { ref: ex, maxW: K, children: [(0, t.jsx)(V, { title: "Model", valueLabel: q(eq, eB.model) ?? `Default (${q(eq, F2.defaultModel) ?? F2.defaultModel})`, groups: eZ(eB.model, "model", (e3) => eJ({ ...eB, model: e3 }), { defaultLabel: "Default" }) }), (0, t.jsx)(V, { title: "Thinking level", valueLabel: (0, z.h)(eU.thinkingLevel) ?? "Default", groups: [{ key: "thinking", options: z.v.map((e3) => ({ key: `thinking-${e3}`, label: (0, z.h)(e3) ?? e3, isSelected: eU.thinkingLevel === e3, onClick: () => eJ({ ...eB, thinkingLevel: e3 }) })) }] }), eA && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(V, { title: "Compaction model", valueLabel: q(eq, eU.supportModels?.compaction) ?? "Default", groups: eZ(eU.supportModels?.compaction, "compaction", (e3) => eJ((0, z.G)(eB, "compaction", e3)), { defaultLabel: "Default (match main model)" }) }), (0, t.jsx)(V, { title: "Card writer", valueLabel: q(eq, eB.subagentModels?.writer?.model) ?? "Default", groups: eZ(eB.subagentModels?.writer?.model, "writer", (e3) => eJ((0, z.S)(eB, "writer", { model: e3 })), { defaultLabel: "Default (match main model)" }) }), (0, t.jsx)(V, { title: "Card writer thinking", valueLabel: (0, z.h)(eB.subagentModels?.writer?.thinking) ?? "Model default", groups: [{ key: "writer-thinking", options: [{ key: "writer-thinking-default", label: "Model default", isSelected: !eB.subagentModels?.writer?.thinking, onClick: () => eJ((0, z.S)(eB, "writer", { thinking: void 0 })) }, ...z.f.map((e3) => ({ key: `writer-thinking-${e3}`, label: (0, z.h)(e3) ?? e3, isSelected: eB.subagentModels?.writer?.thinking === e3, onClick: () => eJ((0, z.S)(eB, "writer", { thinking: e3 })) }))] }] }), (0, t.jsx)(V, { title: "Image model", valueLabel: (0, z.$)(F2.imageModels, eB.imageModel) ?? (0, z.r)(F2.defaultImageModel), groups: [{ key: "image", options: [{ key: "image-default", label: (0, z.r)(F2.defaultImageModel), isSelected: !eB.imageModel, onClick: () => eJ((0, z.O)(eB, void 0)) }, ...(0, z.D)(F2.imageModels).map((e3) => ({ key: `image-${e3.value}`, label: e3.label, isSelected: eB.imageModel === e3.value, onClick: () => eJ((0, z.O)(eB, e3.value)) }))] }] })] })] }) })] }) }), (el || ea) && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(o.f, {}), (0, t.jsx)(c.f, { title: C.X._({ id: "hHQe6O" }), children: (0, t.jsxs)(v.f, { spacing: 1.5, px: 1.5, align: "stretch", children: [(0, t.jsx)(s.f, { spacing: 0, w: "100%", align: "stretch", children: eF.map((e3) => (0, t.jsx)(y.f, { label: eH(e3), placement: "top", isDisabled: e3 === e$ || (0, D.r)(), children: (0, t.jsx)(u.f, { type: "radio", isChecked: e3 === e$, isDisabled: ei, closeOnSelect: false, icon: null, iconSpacing: 0, "aria-label": eH(e3), "data-testid": `agent-preset-speed-${e3}`, onClick: () => ((e4) => {
      if (e4 !== e$) {
        if ("express" === e4) {
          el?.onToggle(true), eP?.enabled && eP.onToggle(false), ea?.enabled && ea.onToggle(false);
          return;
        }
        el?.enabled && el.onToggle(false), "relaxed" === e4 ? ea && !ea.enabled && ea.onToggle(true) : ea?.enabled && ea.onToggle(false);
      }
    })(e3), w: "auto", flexBasis: "auto", flexGrow: 1, minW: 0, h: 8, px: 3, justifyContent: "center", fontSize: "sm", fontWeight: 600, borderWidth: "1px", borderColor: eS, bg: e3 === e$ ? eE : eC, _hover: { bg: e3 === e$ ? eE : e_ }, _focus: { bg: e3 === e$ ? eE : eC }, _focusVisible: { boxShadow: "outline", zIndex: 1 }, _active: { bg: e3 === e$ ? eE : e_ }, transitionProperty: "flex-grow, background-color, border-color", transitionDuration: "0.25s", transitionTimingFunction: "ease", sx: { borderRadius: 0, "&:first-of-type": { borderStartRadius: "lg" }, "&:last-of-type": { borderEndRadius: "lg" }, "&:not(:first-of-type)": { marginInlineStart: "-1px" }, "@media (prefers-reduced-motion: reduce)": { transition: "none" } }, children: (0, t.jsxs)(s.f, { as: "span", spacing: 0, overflow: "hidden", justify: "center", w: "100%", children: [(0, t.jsx)(w.f, { icon: H[e3][e3 === e$ ? "solid" : "regular"] }), (0, t.jsx)(i.f, { as: "span", display: "grid", gridTemplateColumns: e3 === e$ ? "1fr" : "0fr", transition: "grid-template-columns 0.25s ease", sx: { "@media (prefers-reduced-motion: reduce)": { transition: "none" } }, children: (0, t.jsx)(i.f, { as: "span", overflow: "hidden", whiteSpace: "nowrap", minW: 0, ps: 1.5 * (e3 === e$), opacity: +(e3 === e$), transition: "opacity 0.25s ease, padding-inline-start 0.25s ease", children: eH(e3) }) })] }) }) }, e3)) }), (0, t.jsx)(m.f, { fontSize: "xs", color: ek, px: 0.5, children: eX })] }) })] }), eP && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(o.f, {}), (0, t.jsx)(u.f, { type: "checkbox", isChecked: eP.enabled, isDisabled: ei, icon: null, iconSpacing: 0, closeOnSelect: false, "data-testid": "agent-preset-research", onClick: () => {
      if (!ez) return void eD({ segmentEvent: W.o.GAMMA_PRO_UPSELL_DEEP_RESEARCH, upsellLocation: "agentDeepResearch", targetFeature: "deep_research" });
      let e3 = !eP.enabled;
      e3 && el?.enabled && el.onToggle(false), eP.onToggle(e3);
    }, children: (0, t.jsxs)(s.f, { spacing: 3, justify: "space-between", w: "100%", children: [(0, t.jsxs)(s.f, { spacing: 3, children: [(0, t.jsx)(w.f, { icon: j.CL, fixedWidth: true }), (0, t.jsx)(S.O, { id: "5BedCS" })] }), ez ? (0, t.jsx)(h.f, { size: "sm", isChecked: eP.enabled, isReadOnly: true, pointerEvents: "none", "aria-hidden": true }) : (0, t.jsx)(O.L, { productFeature: "deep_research", canUseFeature: ez })] }) })] }), (0, t.jsx)(s.f, { spacing: 2, mt: 2, mx: -2, mb: -2, px: 4, py: 3, bg: ey, borderBottomRadius: "2xl", color: ek, children: (0, t.jsx)(m.f, { fontSize: "xs", lineHeight: "short", ps: 1, children: (0, t.jsx)(S.O, { id: "cuDWC_" }) }) })] }) })] });
  });
  e.s(["a", 0, J, "y", 0, (e2) => "custom" === e2 ? N : B(G[e2].colorScheme)]);
}, 278547, 938689, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(860686), n = e.i(555145), s = e.i(892194), l = e.i(654656), a = e.i(191788), o = e.i(188407), c = e.i(930528);
  let d = [[136, 209, 255], [117, 222, 151], [255, 178, 219]];
  function u({ glow: e2 = true, glowHidden: i2 = false, borderRadius: r2, glowColors: n2, surfaceColor: s2, children: l2 }) {
    let o2 = (0, a.useMemo)(() => {
      var t2;
      let i3;
      return e2 ? (i3 = [...t2 = n2 ?? d, t2[0]].map((e3) => `rgb(${e3.join(" ")})`), `conic-gradient(${i3.join(", ")})`) : void 0;
    }, [e2, n2]);
    return (0, t.jsxs)("div", { className: c.default.frame, "data-composer-glow": e2 ? "" : void 0, "data-glow-hidden": i2 ? "" : void 0, style: { "--composer-border-radius": void 0 === r2 ? "var(--chakra-radii-2xl)" : `${r2}px`, "--glow-surface": s2 }, children: [o2 && (0, t.jsx)("div", { className: c.default.glow, "aria-hidden": "true", children: (0, t.jsx)("div", { className: c.default.spin, style: { backgroundImage: o2 } }) }), l2] });
  }
  e.s(["f", 0, u], 938689);
  var f = e.i(24951), p = e.i(153394);
  let h = { "@media (prefers-reduced-motion: reduce)": { transition: "none" } };
  e.s(["Y", 0, function({ glow: e2 = false, glowHidden: o2 = false, borderRadius: c2, glowColors: d2, disabled: m = false, dragging: x = false, hasText: g, inputRef: b, chrome: v, onFocusInput: j, surfaceProps: k, inputProps: w, input: y, leadingControls: S, pills: C, planControls: E, settings: _, actions: O, children: R }) {
    let M = (0, s.W)("deepocean.100", "elevation.6"), W = void 0 === c2 ? "2xl" : `${c2}px`, L = ((e3) => {
      let [t2, i2] = (0, a.useState)(false);
      (0, a.useEffect)(() => i2("u" > typeof ResizeObserver), []);
      let r2 = (0, a.useRef)(null), n2 = (0, a.useRef)(null), s2 = (0, a.useRef)(null), l2 = (0, a.useRef)(null), o3 = (0, a.useRef)(null), c3 = (0, a.useRef)(null), d3 = (0, a.useRef)(null);
      return (0, a.useLayoutEffect)(() => {
        if (!t2) return;
        if (!e3) {
          let e4 = n2.current;
          e4 && (e4.style.height = "0px");
          return;
        }
        let i3 = true, a2 = (e4 = false) => {
          let t3 = r2.current, a3 = n2.current, u3 = s2.current, f3 = l2.current, p2 = d3.current, h2 = o3.current, m2 = c3.current;
          if (!t3 || !a3 || !u3 || !f3 || !p2 || !h2 || !m2) return;
          let x2 = Math.max(0, ...Array.from(h2.querySelectorAll("li"), (e5) => e5.offsetHeight)) || 32, g2 = !e4 && (h2.offsetHeight > 1.5 * x2 || m2.offsetWidth > u3.offsetWidth + 24);
          i3 && (a3.style.transition = "none", p2.style.transition = "none"), a3.style.height = g2 ? `${m2.offsetHeight + 8}px` : "0px";
          let b2 = g2 ? a3.offsetTop : a3.offsetTop + Math.max(0, (f3.offsetHeight - x2) / 2);
          p2.style.transform = `translate(${g2 ? 0 : u3.offsetLeft}px, ${b2}px)`, p2.style.width = `${g2 ? t3.clientWidth : u3.offsetWidth}px`, p2.style.height = `${g2 ? m2.offsetHeight : x2}px`, i3 && (i3 = false, p2.offsetHeight, a3.style.transition = "", p2.style.transition = "");
        }, u2 = new ResizeObserver(() => a2());
        for (let e4 of [r2, l2, o3, c3]) e4.current && u2.observe(e4.current);
        a2(true);
        let f2 = requestAnimationFrame(() => a2());
        return () => {
          cancelAnimationFrame(f2), u2.disconnect();
        };
      }, [t2, e3]), { measuring: t2, gridRef: r2, bandRef: n2, dockRef: s2, controlsRef: l2, dockMeasureRef: o3, bandMeasureRef: c3, flyerRef: d3 };
    })(!!C), A = (0, t.jsxs)(i.f, { "data-composer-surface": "", position: "relative", cursor: m ? "default" : "pointer", borderRadius: W, border: "1px solid transparent", borderColor: M, p: 3, sx: { "& [contenteditable]": { cursor: "inherit" }, '& [contenteditable="true"] p': { cursor: "text" }, outline: "1.5px solid transparent", outlineOffset: "-1.5px", transition: "outline-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease", "&:focus-within": { borderColor: v.focusRingColor }, '&:has([data-ari-drag-over="true"])': { outline: `2px solid ${(0, f.u)("primary")}`, outlineOffset: "-2px" }, ...x && { borderColor: (0, f.u)("primary"), "&:focus-within": { outline: "none" } } }, onMouseDown: (e3) => {
      if (0 !== e3.button || e3.defaultPrevented || m || !(e3.target instanceof Element) || !e3.currentTarget.contains(e3.target)) return;
      let t2 = e3.target.closest('button, input, textarea, select, a[href], label, [contenteditable], [role="textbox"], [role="button"], [role="checkbox"], [role="switch"], [role="radio"], [tabindex], [data-composer-selectable]'), i2 = b.current?.getScrollEl(), r2 = !g && t2 === i2 && document.activeElement !== i2;
      (!(t2 && e3.currentTarget.contains(t2)) || r2) && (e3.preventDefault(), j());
    }, ...k, children: [x && (0, t.jsx)(p.f, { borderRadius: W }), (0, t.jsxs)(l.f, { spacing: 0, align: "stretch", children: [R, (0, t.jsxs)(r.f, { ref: L.gridRef, position: "relative", templateAreas: '"input input input input" "pills pills pills pills" "attach dock plan controls"', templateColumns: "auto minmax(0, 1fr) auto auto", columnGap: 1.5, rowGap: 0, alignItems: "center", children: [(0, t.jsx)(i.f, { gridArea: "input", minW: 0, p: 2, pb: 4, alignSelf: "center", ...w, children: y }), (0, t.jsx)(i.f, { gridArea: "pills", position: "relative", minW: 0, ref: L.bandRef, sx: { transition: "height 0.25s ease", ...h }, children: C && L.measuring && (0, t.jsx)(i.f, { ref: L.bandMeasureRef, "aria-hidden": true, position: "absolute", top: 0, left: 0, w: "max-content", maxW: "100%", sx: { visibility: "hidden", pointerEvents: "none" }, children: C }) }), (0, t.jsx)(n.f, { gridArea: "attach", spacing: 1, minW: 0, children: S }), C && L.measuring && (0, t.jsx)(i.f, { ref: L.flyerRef, position: "absolute", top: 0, left: 0, overflow: "hidden", sx: { transition: "transform 0.25s ease, width 0.25s ease, height 0.25s ease", willChange: "transform", ...h }, children: C }), (0, t.jsx)(i.f, { gridArea: "dock", ref: L.dockRef, minW: 0, maxH: 8, overflow: "hidden", children: C && (L.measuring ? (0, t.jsx)(i.f, { ref: L.dockMeasureRef, "aria-hidden": true, sx: { visibility: "hidden", pointerEvents: "none" }, children: C }) : C) }), E, (0, t.jsxs)(n.f, { ref: L.controlsRef, gridArea: "controls", spacing: 1.5, align: "center", justify: "end", minW: 0, children: [_, O] })] })] })] });
    return (0, t.jsx)(u, { glow: e2, glowHidden: o2, borderRadius: c2, glowColors: d2, surfaceColor: v.bgCss, children: A });
  }, "F", 0, (e2) => ("sm" === e2 ? 32 : 40) / 2 + 12 + 2 - 2, "G", 0, () => (0, o.Z)({ base: "sm", md: "md" }) ?? "md"], 278547);
}, 652496, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(887527), n = e.i(59295), s = e.i(408122), l = e.i(308822), a = e.i(191788), o = e.i(680993), c = e.i(277513);
  e.i(195305);
  var d = e.i(25747), u = e.i(212874), f = e.i(963061), p = e.i(755518), h = e.i(138583), m = e.i(291702), x = e.i(784339), g = e.i(750207), b = e.i(107749);
  let v = [u.v], j = [], k = (0, a.forwardRef)(function({ placeholder: e2, initialContent: k2, autofocus: w, disabled: y, fontSize: S, singleLine: C, onKeyDown: E, onChange: _, selectedSkills: O = j, onSelectedSkillsChange: R, allowSkillSelection: M = true, onPasteFiles: W, onStructuredPaste: L, onLongPaste: A, onReady: T }, D) {
    let I = (0, a.useRef)(E);
    I.current = E;
    let z = (0, a.useRef)(_);
    z.current = _;
    let P = (0, a.useRef)(W);
    P.current = W;
    let $ = (0, a.useRef)(L);
    $.current = L;
    let F = (0, a.useRef)(A);
    F.current = A;
    let H = (0, c.f)(), { currentWorkspace: X } = (0, d.G)(), G = H && M && !!R && !y, N = (0, a.useRef)(null), [B, U] = (0, a.useState)(null), q = (0, a.useRef)(null), Q = (0, a.useRef)(() => {
    });
    Q.current = () => {
      q.current = B ? `${B.from}:${B.query}` : null, U(null);
    };
    let K = (0, a.useMemo)(() => ({ attributes: { id: "message-input", role: "textbox", "aria-label": s.X._({ id: "H45qpt" }) }, handleDrop: (e3, t2) => (t2.dataTransfer?.types ?? []).includes("Files"), handlePaste: (e3, t2) => {
      let i2 = (0, f.h)(t2.clipboardData);
      i2 && $.current?.(i2);
      let r2 = (0, f.H)(t2.clipboardData), n2 = P.current?.(t2.clipboardData) ?? false;
      if (r2 && F.current?.({ ...r2, pastedText: n2 && r2.length >= p.O }), n2) return true;
      let s2 = (0, f.o)(t2.clipboardData);
      if (null === s2) return false;
      let { schema: a2 } = e3.state, o2 = s2.split("\n").flatMap((e4, t3) => [...t3 > 0 ? [a2.nodes.hardBreak.create()] : [], ...e4 ? [a2.text(e4)] : []]);
      return e3.dispatch(e3.state.tr.replaceSelection(new l.k(l.y.from(o2), 0, 0)).scrollIntoView().setMeta("paste", true).setMeta("uiEvent", "paste")), true;
    }, handleKeyDown: (e3, t2) => !t2.isComposing && 229 !== t2.keyCode && ("Escape" === t2.key && N.current ? (Q.current(), true) : !!N.current?.(t2) || (I.current?.(t2) ?? false)) }), []), { editor: V, editorContent: Y } = (0, o.f)({ placeholder: e2, fontSize: S, singleLine: C, initialContent: k2 ? (0, u.u)(k2) : void 0, autofocus: w && k2 ? "end" : w, extras: v, editorProps: K, serialize: u.Z, onUpdate: (e3) => z.current(e3) });
    (0, a.useEffect)(() => {
      if (!V || !G) return void U(null);
      let e3 = () => {
        let e4 = V.isFocused ? ((e5) => {
          let { $from: t3, empty: i2 } = e5.selection;
          if (!i2) return null;
          let r2 = t3.parent.textBetween(0, t3.parentOffset, "\n", (e6) => "hardBreak" === e6.type.name ? "\n" : "\uFFFC"), n2 = /(?:^|\s)\/(\S[^/\n]*|)$/.exec(r2);
          if (!n2) return null;
          let s2 = n2[1];
          return { query: s2, from: t3.pos - s2.length - 1, to: t3.pos };
        })(V.state) : null, t2 = e4 ? `${e4.from}:${e4.query}` : null;
        q.current && q.current !== t2 && (q.current = null), U(t2 === q.current ? null : e4);
      };
      return V.on("transaction", e3).on("focus", e3).on("blur", e3), e3(), () => {
        V.off("transaction", e3).off("focus", e3).off("blur", e3);
      };
    }, [V, G]);
    let J = (0, a.useRef)(null);
    (0, a.useEffect)(() => {
      if (!V || !J.current) return;
      let e3 = J.current;
      J.current = null, V.commands.setContent((0, u.u)(e3.text)), e3.selection && V.commands.setTextSelection({ from: (0, u.R)(e3.text, e3.selection.from), to: (0, u.R)(e3.text, e3.selection.to) });
    }, [V]), (0, a.useEffect)(() => {
      V && T?.();
    }, [V, T]), (0, a.useEffect)(() => {
      V?.setEditable(!y, false);
    }, [V, y]), (0, a.useImperativeHandle)(D, () => ({ setText: (e3) => {
      if (!V) {
        J.current = { text: e3 }, z.current(e3);
        return;
      }
      e3 ? V.commands.setContent((0, u.u)(e3)) : V.commands.clearContent(true);
    }, setTextSelecting: (e3, t2) => {
      if (!V) {
        J.current = { text: e3, selection: t2 }, z.current(e3);
        return;
      }
      V.chain().setContent((0, u.u)(e3)).setTextSelection({ from: (0, u.R)(e3, t2.from), to: (0, u.R)(e3, t2.to) }).run(), V.view.focus();
    }, focus: () => {
      !V || V.view.hasFocus() || V.commands.focus("end", { scrollIntoView: false });
    }, blur: () => {
      V?.commands.blur();
    }, getScrollEl: () => V?.view.dom ?? null, isEditable: () => V?.isEditable ?? false }), [V]);
    let Z = (0, a.useId)(), { isOver: ee, setNodeRef: et } = (0, n.g)({ id: Z, data: { depth: m.H.composer, label: s.X._({ id: "SGfd5Z" }), accepts: [x.u], onDrop: (e3, t2) => {
      V && (0, u.M)(V, e3.ref, e3.label, t2 ?? null);
    } } });
    return (0, t.jsxs)(i.f, { ref: et, "data-ari-drag-over": ee, children: [(0, t.jsx)(g.f, { skills: O, onRemove: !y && R ? (e3) => R(O.filter((t2) => t2.skillId !== e3)) : void 0 }), (0, b.O)(O) && (0, t.jsx)(r.f, { role: "alert", color: "red.500", fontSize: "sm", children: (0, b.O)(O) }), Y, G && B && V && X?.id && (0, t.jsx)(h.f, { workspaceId: X.id, query: B.query, selected: O, editorDom: V.view.dom, anchorEl: V.view.dom.closest("[data-composer-surface]") ?? V.view.dom, keyHandlerRef: N, onSelect: (e3) => {
      let t2 = (0, b.B)(O, [e3]);
      (0, b.O)(t2) || (V.chain().focus().deleteRange({ from: B.from, to: B.to }).run(), R?.(t2), U(null));
    } })] });
  });
  e.s(["f", 0, k]);
}, 138583, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(555145), n = e.i(935020), s = e.i(147349), l = e.i(887527), a = e.i(467868), o = e.i(654656);
  e.i(723844);
  var c = e.i(724656), d = e.i(358280), u = e.i(408122), f = e.i(745725), p = e.i(191788), h = e.i(727961), m = e.i(430378), x = e.i(78387), g = e.i(629783);
  e.s(["f", 0, ({ workspaceId: e2, query: b, anchorEl: v, editorDom: j, selected: k, keyHandlerRef: w, onSelect: y }) => {
    let S = new Set(k.map((e3) => e3.skillId)).size >= c.f, { data: C, loading: E, error: _ } = (0, h.qE)({ variables: { workspaceId: e2 }, skip: S }), O = b.toLowerCase(), R = S || E || _ ? [] : (C?.skills ?? []).filter((t2) => t2.workspaceId === e2 && !k.some(({ skillId: e3 }) => e3 === t2.id) && `${t2.name}
${t2.description}`.toLowerCase().includes(O)), [M, W] = (0, p.useState)({ query: b, index: 0 }), L = Math.min(M.query === b ? M.index : 0, Math.max(0, R.length - 1)), [A] = (0, p.useState)(() => (0, f.t)()), T = (e3, t2) => {
      let i2 = R[e3];
      i2 && (m.f?.track(x.o.AGENT_SKILL_MENU_SELECTED, { menuOpenId: A, skillId: i2.id, method: t2, position: e3, resultCount: R.length, queryLength: b.length }), y({ skillId: i2.id, name: i2.name }));
    };
    (0, p.useEffect)(() => {
      m.f?.track(x.o.AGENT_SKILL_MENU_OPENED, { menuOpenId: A });
    }, [A]);
    let D = !S && !E && !_, I = R.length;
    (0, p.useEffect)(() => {
      if (!D || !b) return;
      let e3 = setTimeout(() => {
        m.f?.track(x.o.AGENT_SKILL_MENU_SEARCHED, { menuOpenId: A, queryLength: b.length, resultCount: I });
      }, 1e3);
      return () => clearTimeout(e3);
    }, [A, D, b, I]), (0, p.useEffect)(() => (w.current = (e3) => !e3.shiftKey && !e3.isComposing && 229 !== e3.keyCode && ("Enter" === e3.key && !!E || !!R.length && ("Enter" === e3.key ? (T(L, "keyboard"), true) : ("ArrowDown" === e3.key || "ArrowUp" === e3.key) && (W({ query: b, index: Math.max(0, Math.min(R.length - 1, L + ("ArrowDown" === e3.key ? 1 : -1))) }), true))), () => {
      w.current = null;
    }));
    let z = (0, p.useId)();
    (0, p.useEffect)(() => {
      document.getElementById(`${z}-${L}`)?.scrollIntoView({ block: "nearest" });
    }, [z, L]), (0, p.useEffect)(() => (j?.setAttribute("aria-controls", z), R.length ? j?.setAttribute("aria-activedescendant", `${z}-${L}`) : j?.removeAttribute("aria-activedescendant"), () => {
      j?.removeAttribute("aria-controls"), j?.removeAttribute("aria-activedescendant");
    }), [j, z, L, R.length]);
    let { referenceRef: P, popperRef: $ } = (0, a.f)({ placement: "top-start", gutter: 8, matchWidth: true });
    return (0, p.useEffect)(() => (P(v), () => P(null)), [v, P]), (0, t.jsx)(n.f, { children: (0, t.jsx)(i.f, { ref: $, zIndex: "popover", "data-testid": "skill-picker", bg: "chakra-body-bg", borderWidth: "1px", borderRadius: "md", boxShadow: "lg", maxW: "calc(100vw - 1rem)", children: (0, t.jsxs)(o.f, { id: z, role: "listbox", "aria-label": u.X._({ id: "Wiyvck" }), align: "stretch", spacing: 0, maxH: "14rem", overflowY: "auto", p: 1, children: [R.map((e3, n2) => (0, t.jsxs)(r.f, { id: `${z}-${n2}`, role: "option", "aria-selected": n2 === L, bg: n2 === L ? "blackAlpha.100" : void 0, p: 2, cursor: "pointer", onMouseEnter: () => W({ query: b, index: n2 }), onMouseDown: (e4) => {
      e4.preventDefault(), T(n2, "pointer");
    }, children: [(0, t.jsxs)(i.f, { flex: 1, minW: 0, children: [(0, t.jsx)(l.f, { fontSize: "sm", fontWeight: "semibold", isTruncated: true, children: e3.name }), (0, t.jsx)(l.f, { fontSize: "xs", isTruncated: true, children: e3.description })] }), (0, t.jsx)(l.f, { fontSize: "xs", children: (0, g.f)(e3.visibility) })] }, e3.id)), !R.length && (0, t.jsx)(i.f, { role: "status", p: 3, children: E ? (0, t.jsx)(s.f, { size: "sm" }) : (0, t.jsx)(l.f, { fontSize: "sm", children: S ? (0, t.jsx)(d.O, { id: "EaNrWf", values: { MAX_SELECTED_SKILLS: c.f } }) : _ ? (0, t.jsx)(d.O, { id: "pAEmKp" }) : (0, t.jsx)(d.O, { id: "ux_D3g" }) }) })] }) }) });
  }]);
}, 212874, (e) => {
  "use strict";
  var t = e.i(391398);
  e.i(709366);
  var i = e.i(683275), r = e.i(403642), n = e.i(940828), s = e.i(755453), l = e.i(361183), a = e.i(491210);
  let o = ({ node: e2 }) => (0, t.jsx)(l.O, { as: "span", children: (0, t.jsx)(a.W, { ariRef: e2.attrs.ref, label: e2.attrs.label, draggable: false }) }), c = s.Node.create({ name: "ariPill", group: "inline", inline: true, atom: true, selectable: true, draggable: false, addAttributes: () => ({ ref: { default: "", parseHTML: (e2) => e2.getAttribute("data-ref"), renderHTML: (e2) => e2.ref ? { "data-ref": e2.ref } : {} }, label: { default: "", parseHTML: (e2) => e2.getAttribute("data-label"), renderHTML: (e2) => e2.label ? { "data-label": e2.label } : {} } }), parseHTML: () => [{ tag: "span[data-ari-pill]" }], renderHTML: ({ HTMLAttributes: e2 }) => ["span", (0, s.mergeAttributes)({ "data-ari-pill": "" }, e2)], renderText: ({ node: e2 }) => (0, r.f)(e2.attrs.ref, e2.attrs.label), addNodeView: () => (0, l.x)(o) });
  e.s(["v", 0, c, "u", 0, (e2) => {
    let t2 = [];
    return (0, n.f)(e2).forEach((e3) => {
      "ari" === e3.kind ? t2.push({ type: "ariPill", attrs: { ref: e3.ref, label: e3.label } }) : e3.text.split("\n").forEach((e4, i2) => {
        i2 > 0 && t2.push({ type: "hardBreak" }), e4 && t2.push({ type: "text", text: e4 });
      });
    }), { type: "doc", content: [{ type: "paragraph", content: t2 }] };
  }, "R", 0, (e2, t2) => {
    let r2 = t2;
    for (let { start: n2, end: s2 } of (0, i.f)(e2)) {
      if (n2 >= t2) break;
      r2 -= Math.min(t2, s2) - n2 - (t2 >= s2);
    }
    return r2 + 1;
  }, "M", 0, (e2, t2, i2, r2) => {
    let n2 = r2 ? e2.view.posAtCoords({ left: r2.x, top: r2.y })?.pos ?? e2.state.selection.to : e2.state.selection.to;
    e2.chain().focus().insertContentAt(n2, [{ type: "ariPill", attrs: { ref: t2, label: i2 } }, { type: "text", text: " " }]).run();
  }, "Z", 0, (e2) => {
    let t2 = [];
    return e2.forEach((e3) => {
      let i2 = "";
      e3.forEach((e4) => {
        "ariPill" === e4.type.name ? i2 += (0, r.f)(e4.attrs.ref, e4.attrs.label) : "hardBreak" === e4.type.name ? i2 += "\n" : e4.isText && (i2 += e4.text ?? "");
      }), t2.push(i2);
    }), t2.join("\n");
  }]);
}, 519279, (e) => {
  "use strict";
  var t = e.i(892194), i = e.i(66691), r = e.i(134939), n = e.i(498402);
  e.s(["f", 0, (e2) => {
    let { preset: s } = (0, n.v)((0, r.k)()), l = (0, t.W)("var(--chakra-colors-white)", "var(--chakra-colors-elevation-2)"), a = `var(--chakra-colors-${(0, i.y)(e2 ?? s).replace(".", "-")})`, o = `color-mix(in srgb, ${a} 40%, ${l})`;
    return { bgCss: l, focusRingColor: o };
  }]);
}, 36830, (e) => {
  "use strict";
  var t = e.i(857105), i = e.i(939317), r = e.i(631137), n = e.i(972716);
  let s = (e2, t2, s2) => {
    let l = (e3) => "gamma" === e3.kind ? e3.gamma.gammaRef : "template" === e3.kind ? e3.template.templateRef : null, a = s2.map(({ ref: e3 }) => e3), o = (0, r.t)(e2, t2), c = o.map(l).filter((e3) => null !== e3);
    return { removals: o.flatMap((e3) => {
      let t3 = l(e3);
      return null === t3 || a.includes(t3) ? [] : [{ id: e3.id, ref: t3 }];
    }), additions: s2.flatMap(({ ref: e3, entry: t3, rank: s3 }) => null === t3 || c.includes(e3) ? [] : [{ attachment: (0, i.m)(e3) ? (0, r.G)((0, i.T)(t3)) : (0, r.V)((0, n.f)(t3)), rank: s3 }]) };
  };
  e.s(["F", 0, ({ draftId: e2, category: i2, picks: r2, actions: n2, taskKey: l }) => {
    let a = "gamma" === i2 ? "gamma" : "template", { removals: o, additions: c } = s(n2.peek().attachments, a, r2), d = c.some(({ attachment: e3 }) => "template" === e3.kind);
    for (let { id: i3, ref: r3 } of o) n2.removeAttachment(i3), "template" === a && (0, t._)({ kind: "template", draftId: e2, templateType: (0, t.g)(r3), reason: d ? "replaced" : "removed" });
    for (let { attachment: i3, rank: r3 } of (c.length > 0 && n2.addAttachments(c.map(({ attachment: e3 }) => e3)), c)) "gamma" === i3.kind ? (0, t.k)({ kind: "gamma", draftId: e2, task: l, surface: "browser", position: r3?.position ?? null, fromSearch: r3?.fromSearch ?? null }) : "template" === i3.kind && (0, t.k)({ kind: "template", draftId: e2, templateType: (0, t.g)(i3.template.templateRef), surface: "browser", position: r3?.position ?? null, fromSearch: r3?.fromSearch ?? null });
  }, "M", 0, s]);
}, 930528, (e) => {
  e.v({ frame: "WxSQha_frame", glow: "WxSQha_glow", spin: "WxSQha_spin" });
}, 291702, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(887527), n = e.i(654656), s = e.i(892194), l = e.i(59295), a = e.i(408122), o = e.i(358280), c = e.i(191788);
  let d = (e2) => e2.data?.droppableContainer?.data?.current ?? null, u = (e2) => d(e2)?.depth ?? 0, f = (e2) => {
    let t2 = e2.active.data.current?.kind;
    return (0, l.I)(e2).filter((e3) => {
      let i2;
      return null == (i2 = d(e3)?.accepts) || null != t2 && i2.includes(t2);
    }).sort((e3, t3) => u(t3) - u(e3));
  }, p = { activationConstraint: { distance: 4 } }, h = (e2) => e2.data.current?.label ?? "", m = (e2) => e2?.data.current?.label, x = () => {
    let e2 = (0, s.W)("white", "gray.800"), a2 = (0, s.W)("gray.200", "whiteAlpha.200"), [o2, d2] = (0, c.useState)(void 0);
    return (0, l.d)((0, c.useMemo)(() => ({ onDragStart: (e3) => d2(e3.active.data.current), onDragEnd: () => d2(void 0), onDragCancel: () => d2(void 0) }), [])), (0, t.jsx)(l.N, { dropAnimation: null, style: { width: "200px", height: "auto", zIndex: 1500 }, children: o2 ? (0, t.jsxs)(i.f, { transform: "rotate(-1.5deg)", pointerEvents: "none", bg: e2, borderRadius: "lg", boxShadow: "2xl", border: "1px solid", borderColor: a2, overflow: "hidden", opacity: 0.95, children: [(0, t.jsx)(i.f, { px: 3, py: 2, borderBottom: "1px solid", borderColor: a2, children: (0, t.jsx)(r.f, { fontSize: "xs", fontWeight: "semibold", noOfLines: 1, children: o2.label }) }), (0, t.jsx)(n.f, { spacing: 1.5, align: "stretch", p: 3, children: ["80%", "95%", "60%"].map((e3) => (0, t.jsx)(i.f, { h: "6px", borderRadius: "full", bg: "blackAlpha.200", w: e3 }, e3)) })] }) : null });
  };
  e.s(["r", 0, ({ children: e2 }) => {
    let i2 = (0, l.n)((0, l.J)(l.k, p)), r2 = (0, o.z)(), n2 = (0, c.useMemo)(() => ({ screenReaderInstructions: { draggable: a.X._({ id: "NiNWL5" }) }, announcements: { onDragStart: ({ active: e3 }) => {
      let t2 = h(e3);
      return a.X._({ id: "HPJMPb", values: { item: t2 } });
    }, onDragOver: ({ active: e3, over: t2 }) => {
      let i3 = h(e3), r3 = m(t2);
      return r3 ? a.X._({ id: "fuGA42", values: { item: i3, target: r3 } }) : a.X._({ id: "XZGYRG", values: { item: i3 } });
    }, onDragEnd: ({ active: e3, over: t2 }) => {
      let i3 = h(e3), r3 = m(t2);
      return r3 ? a.X._({ id: "UnkE1k", values: { item: i3, target: r3 } }) : a.X._({ id: "wIrfo_", values: { item: i3 } });
    }, onDragCancel: ({ active: e3 }) => {
      let t2 = h(e3);
      return a.X._({ id: "PXLO30", values: { item: t2 } });
    } } }), [r2]), s2 = (0, c.useRef)(void 0), d2 = (0, c.useCallback)((e3) => {
      s2.current = { x: e3.clientX, y: e3.clientY };
    }, []);
    return (0, c.useEffect)(() => () => window.removeEventListener("pointermove", d2), [d2]), (0, c.useEffect)(() => {
      let e3 = (e4) => {
        !e4.defaultPrevented && (e4.preventDefault(), e4.dataTransfer && (e4.dataTransfer.dropEffect = "none"));
      }, t2 = (e4) => {
        e4.defaultPrevented || e4.preventDefault();
      };
      return window.addEventListener("dragover", e3), window.addEventListener("drop", t2), () => {
        window.removeEventListener("dragover", e3), window.removeEventListener("drop", t2);
      };
    }, []), (0, t.jsxs)(l.H, { sensors: i2, collisionDetection: f, onDragStart: (e3) => {
      let t2;
      s2.current = (t2 = e3.activatorEvent) instanceof MouseEvent ? { x: t2.clientX, y: t2.clientY } : void 0, window.addEventListener("pointermove", d2, { passive: true });
    }, onDragMove: (e3) => {
      let t2 = e3.active.data.current;
      if (!t2) return;
      let i3 = e3.over?.data.current;
      i3?.onHover?.(t2, s2.current?.x);
    }, onDragEnd: (e3) => {
      window.removeEventListener("pointermove", d2);
      let t2 = e3.active.data.current;
      if (!t2) return;
      let i3 = e3.over?.data.current;
      i3?.onDrop?.(t2, s2.current);
    }, onDragCancel: () => {
      window.removeEventListener("pointermove", d2);
    }, accessibility: n2, children: [e2, (0, t.jsx)(x, {})] });
  }, "H", 0, { composer: 0 }]);
}, 972716, (e) => {
  "use strict";
  var t = e.i(48142), i = e.i(440975);
  e.s(["f", 0, function(e2) {
    let r = (0, i.M)(e2);
    return { templateRef: r, name: e2.name ?? e2.id, thumbnailUrl: e2.previewUrl ?? e2.thumbnail ?? null, format: (0, t.Q)(e2.format), classicFileId: "workspace" !== (0, i.L)(r) || e2.canvasCards ? void 0 : e2.id };
  }]);
}, 911657, (e) => {
  "use strict";
  var t = e.i(892194);
  e.s(["f", 0, () => {
    let e2 = (0, t.W)("gray.200", "gray.700"), i = (0, t.W)("gray.500", "gray.400");
    return { _disabled: { bg: e2, color: i, opacity: 1, cursor: "not-allowed" }, _hover: { _disabled: { bg: e2, color: i } } };
  }]);
}, 540926, (e) => {
  "use strict";
  var t = e.i(620020), i = e.i(408122), r = e.i(275885), n = e.i(191788);
  e.i(185340);
  var s = e.i(727961);
  e.i(615835);
  var l = e.i(25747), a = e.i(248130);
  e.s(["f", 0, () => {
    let e2 = (0, t.f)(), { currentWorkspace: o } = (0, l.G)(), c = o?.id, { userInstructionsEnabled: d, workspaceInstructionsEnabled: u } = (0, a.f)(), { data: f, loading: p, error: h } = (0, s.WF)({ variables: { workspaceId: c }, skip: !c }), { data: m, loading: x, error: g } = (0, s.ke)({ variables: { workspaceId: c }, skip: !c || !d }), [b] = (0, s.bO)(), [v] = (0, s.Zg)(), j = f?.workspaceCustomInstructions, k = m?.userCustomInstructions, w = { body: j?.body ?? "" }, y = { body: k?.body ?? "" }, S = (0, n.useCallback)((t2) => {
      r.y(t2), e2({ title: i.X._({ id: "dZ1VGC" }), status: "error", duration: 5e3, isClosable: true, position: "top" });
    }, [e2]), C = (0, n.useCallback)(() => {
      e2({ title: i.X._({ id: "Fn2_5h" }), status: "success", duration: 5e3, isClosable: true, position: "top" });
    }, [e2]), E = (0, n.useCallback)(async (e3) => {
      if (!c) return false;
      try {
        return await b({ variables: { input: { workspaceId: c, body: e3.body } }, refetchQueries: ["GetWorkspaceCustomInstructions", "GetWorkspaceCustomInstructionsHistory"], awaitRefetchQueries: true }), C(), true;
      } catch (e4) {
        return S(e4), false;
      }
    }, [S, C, b, c]), _ = (0, n.useCallback)(async (e3) => {
      if (!c) return false;
      try {
        return await v({ variables: { input: { workspaceId: c, body: e3.body } }, refetchQueries: ["GetUserCustomInstructions", "GetUserCustomInstructionsHistory"], awaitRefetchQueries: true }), C(), true;
      } catch (e4) {
        return S(e4), false;
      }
    }, [S, C, v, c]);
    return { isLoading: !c || p || x, isError: !!(h || g), isUserError: !!g, userInstructionsEnabled: d, workspaceInstructionsEnabled: u, workspace: w, saveWorkspace: E, user: y, saveUser: _ };
  }]);
}, 248130, (e) => {
  "use strict";
  e.i(144786);
  var t = e.i(849187), i = e.i(105725), r = e.i(180939);
  e.s(["f", 0, () => {
    let e2 = (0, i.$)(), n = (0, r.m)("workspace_custom_instructions"), s = (0, t.S)("workspaceCustomInstructions"), l = e2 && (n || s);
    return { userInstructionsEnabled: e2, workspaceInstructionsEnabled: l, anyInstructionsEnabled: e2 || l };
  }]);
}, 436634, (e) => {
  "use strict";
  e.i(727961);
  var t = e.i(976154);
  let i = "/skills", r = ["mine", "workspace", "trash"];
  e.s(["K", 0, i, "E", 0, (e2, i2, r2, n) => {
    let s = i2.trim().toLocaleLowerCase();
    return e2.filter((e3) => ("mine" !== r2 || e3.createdByUserId === n) && ("workspace" !== r2 || e3.visibility === t.dv.Workspace) && (!s || e3.name.toLocaleLowerCase().includes(s) || e3.description.toLocaleLowerCase().includes(s)));
  }, "F", 0, (e2) => {
    let t2 = new URL(e2, "http://localhost");
    return "/" === t2.pathname && "#skills" === t2.hash.split("?")[0] ? i : null;
  }, "l", 0, ({ skillId: e2, filter: t2 = "all" } = {}) => i + (e2 ? `/${encodeURIComponent(e2)}` : "") + ("all" === t2 ? "" : `?filter=${t2}`), "w", 0, (e2) => {
    let { pathname: t2 } = new URL(e2, "http://localhost");
    return t2 === i || t2.startsWith(`${i}/`);
  }, "y", 0, (e2) => {
    let t2 = Array.isArray(e2.skillId) ? e2.skillId[0] : e2.skillId, i2 = Array.isArray(e2.filter) ? e2.filter[0] : e2.filter;
    return { skillId: t2 || null, filter: i2 && r.includes(i2) ? i2 : "all" };
  }]);
}, 629783, (e) => {
  "use strict";
  var t = e.i(408122);
  e.i(727961);
  var i = e.i(976154);
  e.s(["f", 0, (e2) => {
    switch (e2) {
      case i.dv.Private:
        return t.X._({ id: "j0oP4a" });
      case i.dv.SpecificPeople:
        return t.X._({ id: "F9MltL" });
      case i.dv.Workspace:
        return t.X._({ id: "P-viGy" });
      case i.dv.Public:
        return t.X._({ id: "vH4v1l" });
      case i.dv.PasswordProtected:
        return t.X._({ id: "WRPwWy" });
    }
  }]);
}, 580537, (e) => {
  "use strict";
  var t = e.i(620020), i = e.i(408122), r = e.i(191788), n = e.i(107749), s = e.i(482239), l = e.i(727961);
  e.s(["f", 0, ({ workspaceId: e2, inputRef: a, addSelectedSkill: o, allowSelection: c = true, onUnavailable: d }) => {
    let u = (0, t.f)(), [f, p] = (0, r.useState)(null), h = (0, s.f)(l.Lf, { fetchPolicy: "no-cache" }), m = (0, r.useRef)(o);
    m.current = o;
    let x = (0, r.useRef)(c);
    x.current = c;
    let g = (0, r.useRef)(e2);
    g.current = e2;
    let b = (0, r.useRef)(true);
    (0, r.useEffect)(() => (b.current = true, () => {
      b.current = false;
    }), []);
    let v = (e3) => u({ title: e3, status: "error", position: "top", isClosable: true }), j = (e3) => {
      if (!x.current) return v((0, n.C)("skills_unsupported")), false;
      let t2 = a.current;
      if (!t2?.isEditable()) return v(i.X._({ id: "FcDqWr" })), false;
      let r2 = m.current(e3);
      return r2 ? (v(r2), false) : (t2.focus(), true);
    }, k = async (t2) => {
      if (!f) {
        p(t2.id);
        try {
          let { data: r2 } = await h({ id: t2.id });
          if (!b.current || g.current !== e2) return;
          let n2 = r2?.skill;
          if (!n2 || n2.workspaceId !== e2 || n2.archivedTime) {
            v(i.X._({ id: "PQvXlt" })), d?.();
            return;
          }
          j({ skillId: n2.id, name: n2.name });
        } catch {
          if (!b.current || g.current !== e2) return;
          v(i.X._({ id: "PsVF9u" })), d?.();
        } finally {
          b.current && p(null);
        }
      }
    };
    return { selectingId: f, selectSkill: k, selectInComposer: j };
  }]);
}]);
