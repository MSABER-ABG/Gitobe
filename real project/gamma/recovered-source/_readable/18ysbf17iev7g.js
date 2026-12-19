;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "71a3c7eb-37ab-bf68-0753-24ce21cf1774");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 957233, 832924, 357295, 105389, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(555145), n = e.i(344233), s = e.i(721455), a = e.i(148318), l = e.i(826480), o = e.i(285042), d = e.i(182895), c = e.i(704273), u = e.i(259658), f = e.i(887527), p = e.i(935020), m = e.i(306841), h = e.i(470020), x = e.i(882255), g = e.i(7820), b = e.i(406112), v = e.i(865080), j = e.i(524473), y = e.i(541075);
  e.i(828525);
  var w = e.i(896620), k = e.i(358280), S = e.i(408122), C = e.i(191788), E = e.i(512998), M = e.i(778829), _ = e.i(272794), O = e.i(153006), R = e.i(103104), W = e.i(534904), L = e.i(736386), T = e.i(180939);
  e.i(734710);
  var A = e.i(78387), D = e.i(282482), I = e.i(147349), z = e.i(892194), P = e.i(243521), $ = e.i(41158), H = e.i(727961), F = e.i(25747), X = e.i(436634), N = e.i(792565);
  let G = [], B = ({ userId: e2, workspaceId: t2 }) => {
    let [r2, i2] = (0, N.j)(`pinnedSkills:${e2}:${t2}`, G), n2 = (0, C.useMemo)(() => Array.isArray(r2) ? r2.filter((e3) => "string" == typeof e3) : G, [r2]), s2 = (0, C.useCallback)((e3, t3) => {
      let r3 = n2.filter((t4) => t4 !== e3);
      i2(t3 ? [e3, ...r3] : r3);
    }, [n2, i2]);
    return { pinnedIds: n2, setPinned: s2 };
  };
  e.s(["f", 0, B], 832924);
  let U = ({ isParentOpen: e2, onSelect: n2, onDone: a2 }) => {
    let { currentWorkspace: d2, user: c2 } = (0, F.G)(), [u2, f2] = (0, C.useState)(false), g2 = (0, z.W)("white", "gray.950"), b2 = (0, z.W)("gray.800", "gray.200"), v2 = (0, C.useRef)(void 0), w2 = () => {
      clearTimeout(v2.current), f2(true);
    }, S2 = () => {
      clearTimeout(v2.current), v2.current = setTimeout(() => f2(false), 150);
    };
    (0, C.useEffect)(() => () => clearTimeout(v2.current), []), (0, C.useEffect)(() => {
      e2 || f2(false);
    }, [e2]);
    let [E2] = (0, P.f)("(hover: hover)", { ssr: false });
    if (!d2 || !c2) return null;
    let M2 = (0, t.jsxs)(i.f, { justify: "space-between", spacing: 4, w: "100%", children: [(0, t.jsx)(k.O, { id: "PCSkw2" }), (0, t.jsx)(y.f, { icon: j.z1, rotation: !E2 && u2 ? 90 : void 0 })] }), _2 = (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(q, { workspaceId: d2.id, userId: c2.id, onSelect: (e3) => {
      n2(e3), a2();
    } }), (0, t.jsx)(l.f, {}), (0, t.jsx)(o.f, { as: $.default, href: X.K, icon: (0, t.jsx)(y.f, { icon: j.Vo, fixedWidth: true }), onClick: a2, children: (0, t.jsx)(k.O, { id: "xzH02Y" }) })] });
    return E2 ? (0, t.jsxs)(m.f, { isOpen: e2 && u2, placement: "right-start", gutter: -4, isLazy: true, autoFocus: false, returnFocusOnClose: false, closeOnBlur: false, children: [(0, t.jsx)(h.f, { children: (0, t.jsx)(o.f, { "data-testid": "agent-chat-add-skills-menu-item", closeOnSelect: false, "aria-haspopup": "menu", "aria-expanded": u2, icon: (0, t.jsx)(y.f, { icon: j.hE, fixedWidth: true }), onClick: (e3) => {
      e3.preventDefault(), w2();
    }, onMouseEnter: w2, onMouseLeave: S2, children: M2 }) }), (0, t.jsx)(p.f, { children: (0, t.jsx)(x.f, { rootProps: { zIndex: 1700 }, minW: "14rem", maxW: "20rem", p: 0, bg: g2, color: b2, border: "none", borderRadius: "2xl", boxShadow: "0px 8px 16px rgba(0, 0, 0, 0.15)", _focus: { outline: "none" }, onMouseEnter: w2, onMouseLeave: S2, children: (0, t.jsx)(r.f, { role: "menu", px: 2, py: 2, maxH: "24rem", overflowY: "auto", children: (0, t.jsx)(s.k, { isOpen: true, autoSelect: false, closeOnBlur: false, closeOnSelect: false, children: _2 }) }) }) })] }) : (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(o.f, { "data-testid": "agent-chat-add-skills-menu-item", closeOnSelect: false, "aria-expanded": u2, icon: (0, t.jsx)(y.f, { icon: j.hE, fixedWidth: true }), onClick: (e3) => {
      e3.preventDefault(), f2((e4) => !e4);
    }, children: M2 }), u2 && (0, t.jsx)(r.f, { ps: 4, maxH: "16rem", overflowY: "auto", children: _2 })] });
  }, q = ({ workspaceId: e2, userId: r2, onSelect: n2 }) => {
    let { pinnedIds: s2 } = B({ userId: r2, workspaceId: e2 }), [a2] = (0, P.f)("(hover: hover)", { ssr: false }), [l2, d2] = (0, C.useState)(null), c2 = (0, C.useRef)(void 0);
    (0, C.useEffect)(() => () => clearTimeout(c2.current), []);
    let { data: u2, loading: p2, error: m2 } = (0, H.qE)({ variables: { workspaceId: e2 }, fetchPolicy: "cache-and-network" }), h2 = m2 ? [] : (u2?.skills ?? []).filter((t2) => t2.workspaceId === e2), x2 = new Set(s2), g2 = [...s2.flatMap((e3) => h2.find((t2) => t2.id === e3) ?? []), ...h2.filter((e3) => !x2.has(e3.id))];
    return p2 && 0 === g2.length ? (0, t.jsxs)(i.f, { px: 3, py: 2, role: "status", children: [(0, t.jsx)(I.f, { size: "xs" }), (0, t.jsx)(f.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(k.O, { id: "UgC40k" }) })] }) : m2 ? (0, t.jsx)(f.f, { px: 3, py: 2, fontSize: "sm", color: "gray.500", role: "alert", children: (0, t.jsx)(k.O, { id: "mJ4z7P" }) }) : 0 === g2.length ? (0, t.jsx)(f.f, { px: 3, py: 2, fontSize: "sm", color: "gray.500", children: (0, t.jsx)(k.O, { id: "l9hqdu" }) }) : (0, t.jsx)(t.Fragment, { children: g2.map((e3) => (0, t.jsx)(w.f, { label: e3.description ? (0, t.jsx)(f.f, { noOfLines: 6, children: e3.description }) : void 0, isOpen: a2 && l2 === e3.id, placement: "right", maxW: "20rem", children: (0, t.jsx)(o.f, { icon: (0, t.jsx)(y.f, { icon: j.hE, fixedWidth: true }), onClick: () => n2(e3), onMouseEnter: () => {
      var t2;
      return t2 = e3.id, void (clearTimeout(c2.current), c2.current = setTimeout(() => d2(t2), 400));
    }, onMouseLeave: () => {
      var t2;
      return t2 = e3.id, void (clearTimeout(c2.current), d2((e4) => e4 === t2 ? null : e4));
    }, children: (0, t.jsx)(f.f, { noOfLines: 1, children: e3.name }) }) }, e3.id)) });
  };
  var K = e.i(277513);
  e.i(615835);
  var Q = e.i(820555), V = e.i(432171), Y = e.i(976154), J = e.i(191065), Z = e.i(803972), ee = e.i(849187);
  let et = (e2, t2) => {
    let { isGammaOrgUser: r2 } = (0, F.G)(), i2 = (0, ee.S)("mcpEnabledConnectors"), n2 = (0, V.t)(Z.B, { variables: { workspaceId: e2 ?? "" }, skip: !t2 || !e2, fetchPolicy: "cache-and-network" }), s2 = (0, V.t)(Z.N, { variables: { workspaceId: e2 ?? "" }, skip: !t2 || !e2, fetchPolicy: "cache-and-network" }), { connectors: a2, hasConnectedConnector: l2 } = (0, C.useMemo)(() => {
      let a3 = s2.data?.workspaceConnectorAccessSettings;
      if (!t2 || s2.error || n2.error || !a3?.connectorsEnabled || !n2.data) return { connectors: [], hasConnectedConnector: false };
      let l3 = n2.data.mcpIntegrations.filter((e3) => e3.status === Y.eh.Connected && e3.enabled), o2 = (0, J.Y)(i2), d2 = _.V.filter(({ connectorId: e3, provider: t3 }) => {
        let i3;
        return (0, J.b)({ connectorId: e3, isGammaOrgUser: r2, enabledConnectors: o2 }) && (i3 = { kind: "provider", provider: t3 }, a3.connectorsEnabled && ("custom" === i3.kind || !a3.providerEnabledOverrides.some((e4) => e4.provider === i3.provider && !e4.enabled)));
      }).map(({ provider: e3, properName: t3 }) => ({ provider: e3, displayName: t3, connected: l3.some((t4) => t4.provider === e3) }));
      return { connectors: d2, hasConnectedConnector: d2.some((e3) => e3.connected) || !!e2 && !s2.loading && !n2.loading && l3.some((e3) => !e3.provider && !!e3.customMcpServerId) };
    }, [s2.data, s2.error, s2.loading, n2.data, n2.error, n2.loading, e2, t2, i2, r2]);
    return { connectors: a2, hasConnectedConnector: l2, hasAnyConnection: !!n2.data?.mcpIntegrations.some((e3) => e3.status === Y.eh.Connected), hasData: (!!s2.data || !!s2.error) && (!!n2.data || !!n2.error), ready: !t2 || (!s2.loading || !!s2.error) && (!n2.loading || !!n2.error) };
  };
  e.s(["f", 0, et], 357295);
  var er = e.i(584710), ei = e.i(203906), en = e.i(544212);
  let es = /* @__PURE__ */ new Set([Y.T7.Eligible, Y.T7.Seen]);
  var ea = e.i(812529), el = e.i(729032);
  e.i(832019);
  var eo = e.i(418755), ed = e.i(911562), ec = e.i(256266), eu = e.i(969641), ef = e.i(977790), ep = e.i(891494), em = e.i(45646), eh = e.i(325059);
  let ex = "connector-incentive-tip", eg = [{ name: "flip", options: { fallbackPlacements: ["bottom-start"] } }], eb = [{ name: "flip", options: { fallbackPlacements: ["bottom-end"] } }], ev = ({ amount: e2, expirationTime: r2 }) => {
    var i2;
    let n2 = S.X.number(e2), s2 = (i2 = Date.now(), r2 ? Math.max(1, Math.ceil((new Date(r2).getTime() - i2) / 36e5)) : 24);
    return (0, t.jsx)(k.O, { id: "PneguR", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS, hours: s2, credits: n2 }, components: { 0: (0, t.jsx)("strong", {}) } });
  }, ej = ({ children: e2, tip: i2, onOpenConnectors: n2 }) => {
    let s2 = i2?.isOpen ?? false, a2 = (0, z.W)("blue.950", "blue.100"), l2 = (0, z.W)("gray.700", "gray.300"), o2 = (0, z.W)("white", "elevation.1"), d2 = i2?.offer, c2 = (0, eh.i)();
    return (0, t.jsxs)(m.f, { isOpen: s2, isLazy: true, autoFocus: false, returnFocusOnClose: false, placement: c2 ? "right" : "left", modifiers: c2 ? eb : eg, closeOnBlur: false, closeOnEsc: false, arrowSize: 12, gutter: 16, arrowShadowColor: "transparent", children: [(0, t.jsx)(h.f, { children: (0, t.jsx)(r.f, { display: "inline-flex", "data-testid": "connector-incentive-tip-anchor", children: e2 }) }), (0, t.jsx)(p.f, { children: (0, t.jsxs)(x.f, { w: "340px", maxW: "calc(100vw - 24px)", p: 5, rootProps: { zIndex: "calc(var(--chakra-zIndices-dropdown) + 1)" }, "data-testid": ex, children: [(0, t.jsx)(ef.f, { bg: o2, shadowColor: "transparent" }), (0, t.jsx)(em.f, { "aria-label": S.X._({ id: "pSq3Hq" }), onClick: i2?.onDismiss }), (0, t.jsxs)(ep.f, { p: 0, children: [(0, t.jsx)(f.f, { fontSize: "lg", fontWeight: "600", color: a2, pe: 8, children: (0, t.jsx)(k.O, { id: "DRNn50" }) }), (0, t.jsx)(f.f, { fontSize: "sm", color: l2, mt: 2, children: d2 ? (0, t.jsx)(ev, { amount: d2.amount, expirationTime: d2.expirationTime }) : (0, t.jsx)(k.O, { id: "q40xR_", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }) }), d2 && (0, t.jsx)(eu.f, { mt: 4, w: "100%", variant: "solid", onClick: n2, children: (0, t.jsx)(k.O, { id: "pzNRJO" }) })] })] }) })] });
  }, ey = Date.now(), ew = "agent-chat-add-button";
  e.s(["f", 0, ew], 105389), e.s(["f", 0, ({ workspaceId: e2, preferredConnectorProviders: I2, isDisabled: z2, size: P2 = "xs", onUploadClick: $2, onAddTemplate: H2, onAddGamma: X2, deepResearch: N2, suggestions: G2, loggingContext: B2, onTriggerClick: q2, showConnectorIncentiveTip: V2 = false, onMenuOpenChange: J2, hideTooltip: Z2, onConnectorsOpened: ee2, onSelectSkill: eu2 }) => {
    let ef2 = (0, K.f)(), ep2 = !!eu2 && ef2, em2 = (0, b.f)(), [eh2, eg2] = (0, C.useState)(false), [eb2, ev2] = (0, C.useState)(false), { isOpen: ek, onOpen: eS, onClose: eC } = (0, b.f)({ onOpen: () => J2?.(true), onClose: () => {
      eg2(false), ev2(false), em2.onClose(), J2?.(false);
    } }), { isOpen: eE, onOpen: eM, onClose: e_ } = (0, b.f)(), [eO, eR] = (0, C.useState)(), eW = "entry" === B2.surface ? { draftId: B2.draftId } : {}, eL = (0, M.f)({ workspaceId: e2, loggingContext: { source: _._.ComposeMenu, menuSource: E.r.AgentComposeMenu, ...eW } }), eT = (0, C.useRef)(null), eA = (0, C.useRef)(null), eD = (0, C.useRef)(null), eI = (0, T.m)("deep_research"), { currentWorkspace: ez } = (0, F.G)(), eP = N2 && ez?.workspaceSettings?.agent_web_search_allowed !== false && !(0, Q.Q)(), { openUpsellModal: e$ } = (0, L.l)(), eH = (({ workspaceId: e3, isEnabled: t2 }) => {
      let r2, i2 = t2 && !!e3 && !(0, ec.r)() && !(0, Q.Q)(), { notification: n2, isLoading: s2 } = (0, en.t)(er.M.connector), { user: a2, isUserLoading: l2 } = (0, F.G)(), { isUpsellModalOpen: o2 } = (0, L.l)(), d2 = (r2 = n2?.status) === Y.T7.Eligible || r2 === Y.T7.Seen, c2 = et(e3, i2 && d2), u2 = (0, eo.g)((0, el.h)(er.j.dashboard_modal)), f2 = (0, eo.g)((e4) => (0, el.a)(e4)[er.M.gamma5_home_tour]?.seenAt), p2 = void 0 !== f2 && new Date(f2).getTime() >= ey, m2 = i2 && "free" === u2 && !p2 && !l2 && (0, ed.f)(a2) && !o2 && d2 && c2.hasData && c2.connectors.length > 0 && !c2.hasConnectedConnector && !c2.hasAnyConnection, h2 = i2 && (s2 || d2 && (l2 || "loading" === u2 || !c2.hasData)), x2 = (({ isCandidate: e4 = true, ...t3 }) => {
        let { isLoading: r3, isEligible: i3, notification: n3, lifecycle: s3, historyKey: a3 } = ((e5) => {
          let t4, { isLoading: r4, notification: i4 } = (0, en.t)(e5), n4 = (0, en.X)(e5), { currentWorkspace: s4 } = (0, F.G)(), a4 = (0, C.useMemo)(() => ({ onShown: () => n4(Y.T7.Seen), onDismiss: () => n4(Y.T7.Dismissed), onAction: () => n4(Y.T7.Engaged) }), [n4]), l3 = !!i4 && es.has(i4.status), o3 = (t4 = s4?.id, i4?.scope === Y.ju.UserWorkspace && t4 ? (0, ei.B)(e5, t4) : e5);
          return { isLoading: r4, isEligible: l3, notification: i4, lifecycle: a4, historyKey: o3 };
        })(t3.guideKey);
        return { ...(0, ea.f)({ ...t3, isLoading: t3.isLoading || e4 && r3, isEligible: e4 && t3.isEligible && i3, lifecycle: s3, historyKey: a3 }), notification: n3 };
      })({ guideKey: er.M.connector, location: er.j.main_ui_popup, isCandidate: i2, isLoading: h2, isEligible: m2 });
      if (!i2) return;
      let g2 = x2.isVisible ? x2.notification?.reward : void 0;
      return { isOpen: x2.isVisible, offer: g2 ? { amount: g2.amount, expirationTime: g2.expirationTime ?? null } : void 0, onDismiss: x2.onDismiss, onEngage: x2.onAction };
    })({ workspaceId: e2, isEnabled: V2 && !z2 && !I2?.length }), eF = eH?.isOpen ?? false, [eX, eN] = (0, C.useState)(false), eG = (0, C.useRef)(eH?.onEngage);
    return eG.current = eH?.onEngage, (0, C.useEffect)(() => {
      if (!eb2 || !eF) return;
      let e3 = setTimeout(() => eG.current?.(), 1e3);
      return () => clearTimeout(e3);
    }, [eb2, eF]), (0, C.useEffect)(() => {
      eh2 && ek && eX && (eg2(false), ev2(true));
    }, [eh2, ek, eX]), (0, v.f)({ enabled: ek, ref: eA, handler: (e3) => {
      let t2 = e3.target;
      t2 instanceof Node && eT.current?.contains(t2) || t2 instanceof Element && t2.closest(`[role="menu"], [role="status"], [role="alert"], [data-testid="${ex}"]`) || eC();
    } }), (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(s.k, { placement: "top-start", isLazy: true, autoSelect: false, closeOnBlur: false, closeOnSelect: false, isOpen: ek, onOpen: eS, onClose: eC, children: [(0, t.jsx)(ej, { tip: eH, onOpenConnectors: () => {
      (eH?.onEngage(), ek && eX) ? ev2(true) : (eg2(true), ek || eS());
    }, children: (0, t.jsx)(w.f, { label: (0, t.jsx)(k.O, { id: "NJGGnE" }), isDisabled: z2 || ek || Z2 || eF, placement: "bottom", openDelay: 500, children: (0, t.jsx)(a.f, { ref: eT, as: n.f, size: P2, variant: "plain", isRound: true, "aria-label": S.X._({ id: "v0wK-M" }), "data-testid": ew, icon: (0, t.jsx)(r.f, { as: "span", display: "inline-flex", transform: ek ? "rotate(45deg)" : void 0, transition: "transform 0.2s ease", children: (0, t.jsx)(y.f, { icon: j.$E }) }), isDisabled: z2, onClick: q2 }) }) }), (0, t.jsx)(p.f, { children: (0, t.jsxs)(c.f, { ref: eA, minW: "16rem", onAnimationComplete: (e3) => eN("enter" === e3), children: [(0, t.jsx)(o.f, { "data-testid": "agent-chat-upload-menu-item", icon: (0, t.jsx)(y.f, { icon: j.lA, fixedWidth: true }), onClick: () => {
      $2(), eC();
    }, children: (0, t.jsx)(k.O, { id: "9wZ3fY" }) }), G2 && (0, t.jsxs)(m.f, { placement: "right-start", isLazy: true, isOpen: ek && em2.isOpen, onClose: em2.onClose, returnFocusOnClose: false, closeOnBlur: false, autoFocus: false, children: [(0, t.jsx)(h.f, { children: (0, t.jsx)(o.f, { closeOnSelect: false, "aria-haspopup": "menu", onClick: em2.onOpen, onMouseEnter: em2.onOpen, icon: (0, t.jsx)(y.f, { icon: j.zz, fixedWidth: true }), children: (0, t.jsxs)(i.f, { justify: "space-between", spacing: 4, w: "100%", children: [(0, t.jsx)(k.O, { id: "8J32PY" }), (0, t.jsxs)(i.f, { spacing: 2, children: [(0, t.jsx)(f.f, { color: "gray.500", children: G2.enabled ? S.X._({ id: "r1ebjx" }) : S.X._({ id: "4Gbb4-" }) }), (0, t.jsx)(y.f, { icon: j.z1 })] })] }) }) }), (0, t.jsx)(p.f, { children: (0, t.jsx)(x.f, { w: "auto", children: (0, t.jsx)(s.k, { isOpen: true, closeOnBlur: false, children: (0, t.jsx)(c.f, { minW: "8rem", children: (0, t.jsxs)(u.f, { type: "radio", value: G2.enabled ? "on" : "off", onChange: (e3) => {
      G2.onToggle("on" === e3), em2.onClose(), eC();
    }, children: [(0, t.jsx)(d.f, { value: "on", children: (0, t.jsx)(k.O, { id: "r1ebjx" }) }), (0, t.jsx)(d.f, { value: "off", children: (0, t.jsx)(k.O, { id: "4Gbb4-" }) })] }) }) }) }) })] }), (H2 || X2) && (0, t.jsx)(l.f, {}), H2 && (0, t.jsx)(o.f, { "data-testid": "agent-chat-add-template-menu-item", icon: (0, t.jsx)(y.f, { icon: j.j4, fixedWidth: true }), onClick: () => {
      H2(), eC();
    }, children: (0, t.jsx)(k.O, { id: "ByfjMk" }) }), X2 && (0, t.jsx)(o.f, { "data-testid": "agent-chat-add-gamma-menu-item", icon: (0, t.jsx)(y.f, { icon: j.Ng, fixedWidth: true }), onClick: () => {
      X2(), eC();
    }, children: (0, t.jsx)(k.O, { id: "E_qjf9", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }) }), ep2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(l.f, {}), (0, t.jsx)(U, { isParentOpen: ek, onSelect: eu2, onDone: eC })] }), e2 && !(0, Q.Q)() && (0, t.jsxs)(t.Fragment, { children: [!ep2 && (0, t.jsx)(l.f, {}), (0, t.jsx)(E.J, { workspaceId: e2, preferredProviders: I2, isDisabled: z2, triggerRef: eD, source: E.r.AgentComposeMenu, connectFlow: eL, isSubmenuOpen: eb2, onSubmenuOpen: () => ev2(true), onSubmenuClose: () => ev2(false), onTriggerClick: () => {
      eF && eH?.onEngage();
    }, onSubmenuOpened: (e3) => {
      ee2?.(), (0, D.q)({ ...B2, opener: "attachMenu", target: "submenu", ...void 0 === e3 ? {} : { enabledCount: e3 } });
    }, onManageConnectorsClick: (e3, t2) => {
      eR(t2), eC(), eM(), (0, D.q)({ ...B2, target: "manageModal", ...e3 });
    } }), eP && (0, t.jsx)(l.f, {})] }), eP && (0, t.jsx)(t.Fragment, { children: (0, t.jsx)(d.f, { type: "checkbox", isChecked: N2.enabled, isDisabled: N2.isDisabled, icon: null, iconSpacing: 0, closeOnSelect: false, "data-testid": "agent-chat-research-menu-item", onClick: () => {
      if (!eI) {
        eC(), e$({ segmentEvent: A.o.GAMMA_PRO_UPSELL_DEEP_RESEARCH, upsellLocation: "agentDeepResearch", targetFeature: "deep_research" });
        return;
      }
      N2.onToggle(!N2.enabled);
    }, children: (0, t.jsxs)(i.f, { spacing: 3, justify: "space-between", w: "100%", children: [(0, t.jsxs)(i.f, { spacing: 3, children: [(0, t.jsx)(y.f, { icon: j.CL, fixedWidth: true }), (0, t.jsx)(k.O, { id: "5qWwNy" })] }), eI ? (0, t.jsx)(g.f, { size: "sm", isChecked: N2.enabled, isReadOnly: true, pointerEvents: "none", "aria-hidden": true }) : (0, t.jsx)(W.L, { productFeature: "deep_research", canUseFeature: eI })] }) }) })] }) })] }), (0, t.jsx)(O.f, { isOpen: eE, onClose: e_, loggingContext: { source: _._.ComposeModal, ...eW }, initialProvider: eO, finalFocusRef: eT })] });
  }], 957233);
}, 66691, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(969641), n = e.i(358003), s = e.i(555145), a = e.i(721455), l = e.i(148318), o = e.i(826480), d = e.i(932786), c = e.i(285042), u = e.i(182895), f = e.i(704273), p = e.i(935020), m = e.i(7820), h = e.i(887527), x = e.i(892194), g = e.i(406112), b = e.i(865080), v = e.i(654656), j = e.i(524473), y = e.i(575084), w = e.i(541075);
  e.i(828525);
  var k = e.i(896620), S = e.i(358280), C = e.i(408122), E = e.i(191788);
  e.i(144786);
  var M = e.i(849187), _ = e.i(534904), O = e.i(736386), R = e.i(180939);
  e.i(734710);
  var W = e.i(78387), L = e.i(282482);
  e.i(615835);
  var T = e.i(25747), A = e.i(188407), D = e.i(256266), I = e.i(820555), z = e.i(96265), P = e.i(134939), $ = e.i(498402), H = e.i(24951);
  let F = { express: { regular: j.A_, solid: y.A_ }, plan: { regular: j.pm, solid: y.pl }, relaxed: { regular: j.uY, solid: y.uX } }, X = [[false, true, false], [true, true, true], [false, true, false]], N = { low: { colorScheme: "blue", filled: [[null, null, false], [null, false, false], [true, false, false]] }, medium: { colorScheme: "purple", filled: [[null, null, false], [null, true, false], [true, true, false]] }, high: { colorScheme: "pink", filled: [[null, null, true], [null, true, true], [true, true, true]] } }, G = "orange.500", B = (e2) => `${e2}.${"blue" === e2 ? "500" : "600"}`, U = ({ filled: e2, boxSize: r2 = "14px" }) => {
    let i2 = (0, x.W)("blackAlpha.300", "whiteAlpha.400");
    return (0, t.jsx)(n.f.svg, { viewBox: "0 0 12.5 12.5", boxSize: r2, flexShrink: 0, display: "block", "aria-hidden": true, children: e2.flatMap((e3, r3) => e3.flatMap((e4, s2) => null == e4 ? [] : [(0, t.jsx)(n.f.circle, { cx: 4.5 * s2 + 1.75, cy: 4.5 * r3 + 1.75, r: 1.75, fill: e4 ? "currentColor" : i2 }, `${s2}-${r3}`)])) });
  }, q = (e2, t2) => e2.find((e3) => e3.value === t2)?.label, K = () => (0, D.r)() ? "bottom-end" : "right-start", Q = "calc(100vw - 16px)", V = ({ title: e2, valueLabel: r2, groups: i2 }) => {
    let n2 = (0, x.W)("gray.600", "gray.400"), o2 = (0, x.W)((0, H.u)("wash"), "whiteAlpha.100");
    return (0, t.jsxs)(a.k, { placement: K(), gutter: 4, isLazy: true, children: [(0, t.jsx)(l.f, { as: c.f, closeOnSelect: false, _hover: { bg: o2 }, _focus: { bg: o2 }, children: (0, t.jsxs)(s.f, { justify: "space-between", spacing: 6, children: [(0, t.jsxs)(v.f, { align: "start", spacing: 0, children: [(0, t.jsx)(h.f, { fontSize: "2xs", color: n2, lineHeight: "short", children: e2 }), (0, t.jsx)(h.f, { fontSize: "sm", lineHeight: "short", children: r2 })] }), (0, t.jsx)(w.f, { icon: j.z1, size: "xs" })] }) }), (0, t.jsx)(p.f, { children: (0, t.jsx)(f.f, { maxH: "320px", overflowY: "auto", maxW: Q, children: i2.map((e3) => (0, t.jsxs)(v.f, { align: "stretch", spacing: 0, children: [e3.title && (0, t.jsx)(h.f, { fontSize: "2xs", fontWeight: "semibold", color: n2, textTransform: "uppercase", px: 3, py: 1, children: e3.title }), e3.options.map((e4) => (0, t.jsx)(c.f, { onClick: e4.onClick, children: (0, t.jsxs)(s.f, { justify: "space-between", spacing: 4, w: "100%", children: [(0, t.jsx)(h.f, { fontSize: "sm", children: e4.label }), e4.isSelected && (0, t.jsx)(w.f, { icon: j.Ld, size: "xs" })] }) }, e4.key))] }, e3.key)) }) })] });
  }, Y = ({ colorScheme: e2 = "blue", isChecked: r2, isDisabled: i2, onClick: n2, children: s2 }) => {
    let a2 = (0, x.W)("blackAlpha.50", "whiteAlpha.100"), l2 = (0, x.W)(`${e2}.50`, `${e2}.900`), o2 = (0, x.W)(`${e2}.200`, `${e2}.400`);
    return (0, t.jsx)(u.f, { type: "radio", isChecked: r2, isDisabled: i2, closeOnSelect: false, icon: null, iconSpacing: 0, onClick: n2, borderWidth: "1px", borderRadius: "lg", borderColor: r2 ? o2 : "transparent", bg: r2 ? l2 : void 0, px: 3, py: 2.5, _hover: { bg: r2 ? l2 : a2 }, _focus: { bg: r2 ? l2 : a2 }, _focusVisible: { boxShadow: "outline" }, _disabled: { opacity: 0.4, cursor: "not-allowed", _hover: { bg: "transparent" } }, children: s2 });
  }, J = (0, E.memo)(function({ value: e2, onChange: n2, showCustomPreset: y2, harnessModels: H2, customConfig: J2, onCustomConfigChange: Z, draftId: ee, isDisabled: et = false, togglesDisabled: er = false, size: ei = "sm", tiersDisabled: en = false, deepResearch: es, fastMode: ea, relaxedPace: el, onMenuOpenChange: eo }) {
    let ed, { i18n: ec } = (0, S.z)(), eu = (0, g.f)({ onOpen: () => eo?.(true), onClose: () => eo?.(false) }), ef = (0, g.f)(), ep = (0, E.useRef)(null), em = (0, E.useRef)(null), eh = (0, E.useRef)(null), ex = (0, E.useRef)(null), [eg, eb] = (0, E.useState)(null), ev = () => {
      ef.onClose(), eu.onClose();
    };
    (0, b.f)({ enabled: eu.isOpen, ref: em, handler: (e3) => {
      let t2 = e3.target;
      t2 instanceof Node && ep.current?.contains(t2) || t2 instanceof Element && t2.closest('[role="menu"]') || ev();
    } }), (0, b.f)({ enabled: ef.isOpen, ref: ex, handler: (e3) => {
      let t2 = e3.target;
      t2 instanceof Node && eh.current?.contains(t2) || (!(t2 instanceof Element && t2.closest('[role="menu"]')) || t2 instanceof Node && em.current?.contains(t2)) && ef.onClose();
    } });
    let ej = (0, A.Z)({ base: "bottom-end", md: "top-end" }) ?? "top-end", ey = (0, x.W)("gray.600", "gray.400"), ew = (0, x.W)("blackAlpha.100", "whiteAlpha.100"), ek = (0, x.W)("blackAlpha.50", "whiteAlpha.50"), eS = (0, x.W)("deepocean.100", "elevation.6"), eC = (0, x.W)("white", "elevation.2"), eE = (0, x.W)("deepocean.100", "elevation.5"), eM = (0, x.W)("deepocean.50", "elevation.4"), e_ = (0, x.W)("orange.50", "orange.900"), eO = (0, x.W)("orange.200", "orange.400"), eR = "custom" === e2 ? void 0 : N[e2], eW = eR ? B(eR.colorScheme) : G, eL = eR ? (ed = eR.colorScheme, `${ed}.600`) : G, eT = (0, M.S)("agentFullModelPicker"), eA = (0, $.d)(), { openUpsellModal: eD } = (0, O.l)(), { currentWorkspace: eI } = (0, T.G)(), ez = (0, R.m)("deep_research"), eP = (0, I.Q)() || eI?.workspaceSettings?.agent_web_search_allowed === false ? void 0 : es, e$ = ea?.enabled ? "express" : el?.enabled ? "relaxed" : "plan", eH = [...ea ? ["express"] : [], "plan", ...el ? ["relaxed"] : []], eF = (e3) => "express" === e3 ? C.X._({ id: "OHkW6o" }) : "relaxed" === e3 ? C.X._({ id: "JyNHbf" }) : C.X._({ id: "c85hee" }), eX = "express" === e$ ? C.X._({ id: "50D5aS" }) : "relaxed" === e$ ? C.X._({ id: "fVpPw8" }) : C.X._({ id: "MQCPdi" }), eN = "express" === e$ ? C.X._({ id: "9c5Tuw" }) : "relaxed" === e$ ? C.X._({ id: "mzTI2C" }) : null, eG = P.J.filter((e3) => !(0, I.Q)() || !(0, P.g)(e3) || eA[e3]), eB = (0, z.s)(J2, H2), eU = (0, z.A)(eB, H2), eq = H2.models, eK = q(eq, eU.model) ?? eU.model ?? "Default", eQ = (0, z.h)(eU.thinkingLevel) ?? eU.thinkingLevel ?? "Model default", eV = "custom" === e2 ? eK : ec._(P.d[e2]), eY = (0, t.jsx)(r.f, { as: "span", color: eW, display: "inline-flex", children: (0, t.jsx)(U, { filled: eR?.filled ?? X, boxSize: "12px" }) }), eJ = (t2) => {
      Z(t2), "custom" !== e2 && ((0, L.L)({ draftId: ee, from: e2, to: "custom" }), n2("custom"));
    }, eZ = (e3, t2, r2, { defaultLabel: i2 }) => [{ key: `${t2}-default`, options: [{ key: `${t2}-default`, label: i2, isSelected: !e3, onClick: () => r2(void 0) }] }, ...(0, z.i)(eq).map((i3) => ({ key: `${t2}-${i3.provider}`, title: i3.label, options: i3.options.map((i4) => ({ key: `${t2}-${i4.value}`, label: i4.label, isSelected: e3 === i4.value, onClick: () => r2(i4.value) })) }))];
    return (0, t.jsxs)(a.k, { placement: ej, closeOnSelect: false, closeOnBlur: false, isOpen: eu.isOpen, onOpen: () => {
      let t2 = ep.current?.getBoundingClientRect();
      t2 && eb(Math.max(160, Math.floor(Math.max(t2.top, window.innerHeight - t2.bottom) - 24))), eu.onOpen(), (0, L.v)({ draftId: ee, current: e2 });
    }, onClose: ev, children: [(0, t.jsxs)(l.f, { ref: ep, as: i.f, variant: "ghost", colorScheme: "alpha", size: ei, borderRadius: "full", fontWeight: "medium", minW: 0, flexShrink: 1, isDisabled: et, _expanded: { bg: ew }, leftIcon: eY, children: [(0, t.jsx)(r.f, { as: "span", color: eL, isTruncated: true, children: eV }), eN && (0, t.jsx)(r.f, { as: "span", color: ey, ms: 1.5, flexShrink: 0, children: eN })] }), (0, t.jsx)(p.f, { children: (0, t.jsxs)(f.f, { ref: em, w: "300px", minW: "300px", maxW: "300px", maxH: null === eg ? "30rem" : `min(30rem, ${eg}px)`, overflowY: "auto", borderRadius: "2xl", p: 2, children: [(0, t.jsx)(d.f, { title: C.X._({ id: "H0u7Je" }), children: (0, t.jsx)(v.f, { align: "stretch", spacing: 1, children: eG.map((i2) => {
      let a2 = N[i2];
      return (0, t.jsx)(Y, { colorScheme: a2.colorScheme, isChecked: e2 === i2, isDisabled: en, onClick: () => ((t2) => {
        if ((0, P.g)(t2) && !eA[t2]) {
          eu.onClose(), eD({ segmentEvent: W.o.GAMMA_UPSELL_CALLOUT_AGENT_MODEL_PRESETS, eventProperties: { preset: t2 }, upsellLocation: "agentModelPresets", targetFeature: P.B[t2] });
          return;
        }
        t2 !== e2 && (0, L.L)({ draftId: ee, from: e2, to: t2 }), n2(t2);
      })(i2), children: (0, t.jsxs)(s.f, { align: "start", spacing: 2.5, children: [(0, t.jsx)(r.f, { as: "span", display: "inline-flex", color: B(a2.colorScheme), flexShrink: 0, mt: 0.5, children: (0, t.jsx)(U, { filled: a2.filled }) }), (0, t.jsxs)(r.f, { minW: 0, flex: 1, children: [(0, t.jsx)(h.f, { fontWeight: "semibold", lineHeight: "short", children: ec._(P.d[i2]) }), (0, t.jsx)(h.f, { fontSize: "xs", color: ey, mt: 0.5, children: ec._(P.S[i2]) })] }), (0, P.g)(i2) && (0, t.jsx)(_.L, { canUseFeature: eA[i2], productFeature: P.B[i2], fontSize: "xxs", px: 1.5, py: 0.5, flexShrink: 0, alignSelf: "flex-start" })] }) }, i2);
    }) }) }), y2 && (0, t.jsx)(t.Fragment, { children: (0, t.jsxs)(a.k, { placement: K(), gutter: 4, isLazy: true, closeOnBlur: false, isOpen: ef.isOpen, onOpen: ef.onOpen, onClose: ef.onClose, children: [(0, t.jsx)(l.f, { ref: eh, as: c.f, closeOnSelect: false, borderRadius: "lg", borderWidth: "1px", borderColor: "custom" === e2 ? eO : "transparent", bg: "custom" === e2 ? e_ : void 0, px: 3, py: 2.5, ..."custom" === e2 && { _hover: { bg: e_ }, _focus: { bg: e_ }, _active: { bg: e_ } }, children: (0, t.jsxs)(s.f, { align: "center", spacing: 2.5, children: [(0, t.jsx)(r.f, { as: "span", color: G, display: "inline-flex", flexShrink: 0, children: (0, t.jsx)(U, { filled: X }) }), (0, t.jsxs)(s.f, { minW: 0, flex: 1, spacing: 4, align: "baseline", justify: "space-between", children: [(0, t.jsx)(h.f, { fontWeight: "semibold", lineHeight: "short", flexShrink: 0, children: ec._(P.d.custom) }), (0, t.jsx)(h.f, { fontSize: "xs", color: ey, isTruncated: true, textAlign: "end", children: `${eK} \xB7 ${eQ}` })] }), (0, t.jsx)(r.f, { as: "span", color: ey, display: "inline-flex", flexShrink: 0, alignSelf: "center", children: (0, t.jsx)(w.f, { icon: j.z1, size: "xs" }) })] }) }), (0, t.jsx)(p.f, { children: (0, t.jsxs)(f.f, { ref: ex, maxW: Q, children: [(0, t.jsx)(V, { title: "Model", valueLabel: q(eq, eB.model) ?? `Default (${q(eq, H2.defaultModel) ?? H2.defaultModel})`, groups: eZ(eB.model, "model", (e3) => eJ({ ...eB, model: e3 }), { defaultLabel: "Default" }) }), (0, t.jsx)(V, { title: "Thinking level", valueLabel: (0, z.h)(eU.thinkingLevel) ?? "Default", groups: [{ key: "thinking", options: z.v.map((e3) => ({ key: `thinking-${e3}`, label: (0, z.h)(e3) ?? e3, isSelected: eU.thinkingLevel === e3, onClick: () => eJ({ ...eB, thinkingLevel: e3 }) })) }] }), eT && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(V, { title: "Compaction model", valueLabel: q(eq, eU.supportModels?.compaction) ?? "Default", groups: eZ(eU.supportModels?.compaction, "compaction", (e3) => eJ((0, z.G)(eB, "compaction", e3)), { defaultLabel: "Default (match main model)" }) }), (0, t.jsx)(V, { title: "Card writer", valueLabel: q(eq, eB.subagentModels?.writer?.model) ?? "Default", groups: eZ(eB.subagentModels?.writer?.model, "writer", (e3) => eJ((0, z.S)(eB, "writer", { model: e3 })), { defaultLabel: "Default (match main model)" }) }), (0, t.jsx)(V, { title: "Card writer thinking", valueLabel: (0, z.h)(eB.subagentModels?.writer?.thinking) ?? "Model default", groups: [{ key: "writer-thinking", options: [{ key: "writer-thinking-default", label: "Model default", isSelected: !eB.subagentModels?.writer?.thinking, onClick: () => eJ((0, z.S)(eB, "writer", { thinking: void 0 })) }, ...z.f.map((e3) => ({ key: `writer-thinking-${e3}`, label: (0, z.h)(e3) ?? e3, isSelected: eB.subagentModels?.writer?.thinking === e3, onClick: () => eJ((0, z.S)(eB, "writer", { thinking: e3 })) }))] }] }), (0, t.jsx)(V, { title: "Image model", valueLabel: (0, z.$)(H2.imageModels, eB.imageModel) ?? (0, z.r)(H2.defaultImageModel), groups: [{ key: "image", options: [{ key: "image-default", label: (0, z.r)(H2.defaultImageModel), isSelected: !eB.imageModel, onClick: () => eJ((0, z.O)(eB, void 0)) }, ...(0, z.D)(H2.imageModels).map((e3) => ({ key: `image-${e3.value}`, label: e3.label, isSelected: eB.imageModel === e3.value, onClick: () => eJ((0, z.O)(eB, e3.value)) }))] }] })] })] }) })] }) }), (ea || el) && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(o.f, {}), (0, t.jsx)(d.f, { title: C.X._({ id: "hHQe6O" }), children: (0, t.jsxs)(v.f, { spacing: 1.5, px: 1.5, align: "stretch", children: [(0, t.jsx)(s.f, { spacing: 0, w: "100%", align: "stretch", children: eH.map((e3) => (0, t.jsx)(k.f, { label: eF(e3), placement: "top", isDisabled: e3 === e$ || (0, D.r)(), children: (0, t.jsx)(u.f, { type: "radio", isChecked: e3 === e$, isDisabled: er, closeOnSelect: false, icon: null, iconSpacing: 0, "aria-label": eF(e3), "data-testid": `agent-preset-speed-${e3}`, onClick: () => ((e4) => {
      if (e4 !== e$) {
        if ("express" === e4) {
          ea?.onToggle(true), eP?.enabled && eP.onToggle(false), el?.enabled && el.onToggle(false);
          return;
        }
        ea?.enabled && ea.onToggle(false), "relaxed" === e4 ? el && !el.enabled && el.onToggle(true) : el?.enabled && el.onToggle(false);
      }
    })(e3), w: "auto", flexBasis: "auto", flexGrow: 1, minW: 0, h: 8, px: 3, justifyContent: "center", fontSize: "sm", fontWeight: 600, borderWidth: "1px", borderColor: eS, bg: e3 === e$ ? eE : eC, _hover: { bg: e3 === e$ ? eE : eM }, _focus: { bg: e3 === e$ ? eE : eC }, _focusVisible: { boxShadow: "outline", zIndex: 1 }, _active: { bg: e3 === e$ ? eE : eM }, transitionProperty: "flex-grow, background-color, border-color", transitionDuration: "0.25s", transitionTimingFunction: "ease", sx: { borderRadius: 0, "&:first-of-type": { borderStartRadius: "lg" }, "&:last-of-type": { borderEndRadius: "lg" }, "&:not(:first-of-type)": { marginInlineStart: "-1px" }, "@media (prefers-reduced-motion: reduce)": { transition: "none" } }, children: (0, t.jsxs)(s.f, { as: "span", spacing: 0, overflow: "hidden", justify: "center", w: "100%", children: [(0, t.jsx)(w.f, { icon: F[e3][e3 === e$ ? "solid" : "regular"] }), (0, t.jsx)(r.f, { as: "span", display: "grid", gridTemplateColumns: e3 === e$ ? "1fr" : "0fr", transition: "grid-template-columns 0.25s ease", sx: { "@media (prefers-reduced-motion: reduce)": { transition: "none" } }, children: (0, t.jsx)(r.f, { as: "span", overflow: "hidden", whiteSpace: "nowrap", minW: 0, ps: 1.5 * (e3 === e$), opacity: +(e3 === e$), transition: "opacity 0.25s ease, padding-inline-start 0.25s ease", children: eF(e3) }) })] }) }) }, e3)) }), (0, t.jsx)(h.f, { fontSize: "xs", color: ey, px: 0.5, children: eX })] }) })] }), eP && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(o.f, {}), (0, t.jsx)(u.f, { type: "checkbox", isChecked: eP.enabled, isDisabled: er, icon: null, iconSpacing: 0, closeOnSelect: false, "data-testid": "agent-preset-research", onClick: () => {
      if (!ez) return void eD({ segmentEvent: W.o.GAMMA_PRO_UPSELL_DEEP_RESEARCH, upsellLocation: "agentDeepResearch", targetFeature: "deep_research" });
      let e3 = !eP.enabled;
      e3 && ea?.enabled && ea.onToggle(false), eP.onToggle(e3);
    }, children: (0, t.jsxs)(s.f, { spacing: 3, justify: "space-between", w: "100%", children: [(0, t.jsxs)(s.f, { spacing: 3, children: [(0, t.jsx)(w.f, { icon: j.CL, fixedWidth: true }), (0, t.jsx)(S.O, { id: "5BedCS" })] }), ez ? (0, t.jsx)(m.f, { size: "sm", isChecked: eP.enabled, isReadOnly: true, pointerEvents: "none", "aria-hidden": true }) : (0, t.jsx)(_.L, { productFeature: "deep_research", canUseFeature: ez })] }) })] }), (0, t.jsx)(s.f, { spacing: 2, mt: 2, mx: -2, mb: -2, px: 4, py: 3, bg: ek, borderBottomRadius: "2xl", color: ey, children: (0, t.jsx)(h.f, { fontSize: "xs", lineHeight: "short", ps: 1, children: (0, t.jsx)(S.O, { id: "cuDWC_" }) }) })] }) })] });
  });
  e.s(["a", 0, J, "y", 0, (e2) => "custom" === e2 ? G : B(N[e2].colorScheme)]);
}, 278547, 938689, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(860686), n = e.i(555145), s = e.i(892194), a = e.i(654656), l = e.i(191788), o = e.i(188407), d = e.i(930528);
  let c = [[136, 209, 255], [117, 222, 151], [255, 178, 219]];
  function u({ glow: e2 = true, glowHidden: r2 = false, borderRadius: i2, glowColors: n2, surfaceColor: s2, children: a2 }) {
    let o2 = (0, l.useMemo)(() => {
      var t2;
      let r3;
      return e2 ? (r3 = [...t2 = n2 ?? c, t2[0]].map((e3) => `rgb(${e3.join(" ")})`), `conic-gradient(${r3.join(", ")})`) : void 0;
    }, [e2, n2]);
    return (0, t.jsxs)("div", { className: d.default.frame, "data-composer-glow": e2 ? "" : void 0, "data-glow-hidden": r2 ? "" : void 0, style: { "--composer-border-radius": void 0 === i2 ? "var(--chakra-radii-2xl)" : `${i2}px`, "--glow-surface": s2 }, children: [o2 && (0, t.jsx)("div", { className: d.default.glow, "aria-hidden": "true", children: (0, t.jsx)("div", { className: d.default.spin, style: { backgroundImage: o2 } }) }), a2] });
  }
  e.s(["f", 0, u], 938689);
  var f = e.i(24951), p = e.i(153394);
  let m = { "@media (prefers-reduced-motion: reduce)": { transition: "none" } };
  e.s(["Y", 0, function({ glow: e2 = false, glowHidden: o2 = false, borderRadius: d2, glowColors: c2, disabled: h = false, dragging: x = false, hasText: g, inputRef: b, chrome: v, onFocusInput: j, surfaceProps: y, inputProps: w, input: k, leadingControls: S, pills: C, planControls: E, settings: M, actions: _, children: O }) {
    let R = (0, s.W)("deepocean.100", "elevation.6"), W = void 0 === d2 ? "2xl" : `${d2}px`, L = ((e3) => {
      let [t2, r2] = (0, l.useState)(false);
      (0, l.useEffect)(() => r2("u" > typeof ResizeObserver), []);
      let i2 = (0, l.useRef)(null), n2 = (0, l.useRef)(null), s2 = (0, l.useRef)(null), a2 = (0, l.useRef)(null), o3 = (0, l.useRef)(null), d3 = (0, l.useRef)(null), c3 = (0, l.useRef)(null);
      return (0, l.useLayoutEffect)(() => {
        if (!t2) return;
        if (!e3) {
          let e4 = n2.current;
          e4 && (e4.style.height = "0px");
          return;
        }
        let r3 = true, l2 = (e4 = false) => {
          let t3 = i2.current, l3 = n2.current, u3 = s2.current, f3 = a2.current, p2 = c3.current, m2 = o3.current, h2 = d3.current;
          if (!t3 || !l3 || !u3 || !f3 || !p2 || !m2 || !h2) return;
          let x2 = Math.max(0, ...Array.from(m2.querySelectorAll("li"), (e5) => e5.offsetHeight)) || 32, g2 = !e4 && (m2.offsetHeight > 1.5 * x2 || h2.offsetWidth > u3.offsetWidth + 24);
          r3 && (l3.style.transition = "none", p2.style.transition = "none"), l3.style.height = g2 ? `${h2.offsetHeight + 8}px` : "0px";
          let b2 = g2 ? l3.offsetTop : l3.offsetTop + Math.max(0, (f3.offsetHeight - x2) / 2);
          p2.style.transform = `translate(${g2 ? 0 : u3.offsetLeft}px, ${b2}px)`, p2.style.width = `${g2 ? t3.clientWidth : u3.offsetWidth}px`, p2.style.height = `${g2 ? h2.offsetHeight : x2}px`, r3 && (r3 = false, p2.offsetHeight, l3.style.transition = "", p2.style.transition = "");
        }, u2 = new ResizeObserver(() => l2());
        for (let e4 of [i2, a2, o3, d3]) e4.current && u2.observe(e4.current);
        l2(true);
        let f2 = requestAnimationFrame(() => l2());
        return () => {
          cancelAnimationFrame(f2), u2.disconnect();
        };
      }, [t2, e3]), { measuring: t2, gridRef: i2, bandRef: n2, dockRef: s2, controlsRef: a2, dockMeasureRef: o3, bandMeasureRef: d3, flyerRef: c3 };
    })(!!C), T = (0, t.jsxs)(r.f, { "data-composer-surface": "", position: "relative", cursor: h ? "default" : "pointer", borderRadius: W, border: "1px solid transparent", borderColor: R, p: 3, sx: { "& [contenteditable]": { cursor: "inherit" }, '& [contenteditable="true"] p': { cursor: "text" }, outline: "1.5px solid transparent", outlineOffset: "-1.5px", transition: "outline-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease", "&:focus-within": { borderColor: v.focusRingColor }, '&:has([data-ari-drag-over="true"])': { outline: `2px solid ${(0, f.u)("primary")}`, outlineOffset: "-2px" }, ...x && { borderColor: (0, f.u)("primary"), "&:focus-within": { outline: "none" } } }, onMouseDown: (e3) => {
      if (0 !== e3.button || e3.defaultPrevented || h || !(e3.target instanceof Element) || !e3.currentTarget.contains(e3.target)) return;
      let t2 = e3.target.closest('button, input, textarea, select, a[href], label, [contenteditable], [role="textbox"], [role="button"], [role="checkbox"], [role="switch"], [role="radio"], [tabindex], [data-composer-selectable]'), r2 = b.current?.getScrollEl(), i2 = !g && t2 === r2 && document.activeElement !== r2;
      (!(t2 && e3.currentTarget.contains(t2)) || i2) && (e3.preventDefault(), j());
    }, ...y, children: [x && (0, t.jsx)(p.f, { borderRadius: W }), (0, t.jsxs)(a.f, { spacing: 0, align: "stretch", children: [O, (0, t.jsxs)(i.f, { ref: L.gridRef, position: "relative", templateAreas: '"input input input input" "pills pills pills pills" "attach dock plan controls"', templateColumns: "auto minmax(0, 1fr) auto auto", columnGap: 1.5, rowGap: 0, alignItems: "center", children: [(0, t.jsx)(r.f, { gridArea: "input", minW: 0, p: 2, pb: 4, alignSelf: "center", ...w, children: k }), (0, t.jsx)(r.f, { gridArea: "pills", position: "relative", minW: 0, ref: L.bandRef, sx: { transition: "height 0.25s ease", ...m }, children: C && L.measuring && (0, t.jsx)(r.f, { ref: L.bandMeasureRef, "aria-hidden": true, position: "absolute", top: 0, left: 0, w: "max-content", maxW: "100%", sx: { visibility: "hidden", pointerEvents: "none" }, children: C }) }), (0, t.jsx)(n.f, { gridArea: "attach", spacing: 1, minW: 0, children: S }), C && L.measuring && (0, t.jsx)(r.f, { ref: L.flyerRef, position: "absolute", top: 0, left: 0, overflow: "hidden", sx: { transition: "transform 0.25s ease, width 0.25s ease, height 0.25s ease", willChange: "transform", ...m }, children: C }), (0, t.jsx)(r.f, { gridArea: "dock", ref: L.dockRef, minW: 0, maxH: 8, overflow: "hidden", children: C && (L.measuring ? (0, t.jsx)(r.f, { ref: L.dockMeasureRef, "aria-hidden": true, sx: { visibility: "hidden", pointerEvents: "none" }, children: C }) : C) }), E, (0, t.jsxs)(n.f, { ref: L.controlsRef, gridArea: "controls", spacing: 1.5, align: "center", justify: "end", minW: 0, children: [M, _] })] })] })] });
    return (0, t.jsx)(u, { glow: e2, glowHidden: o2, borderRadius: d2, glowColors: c2, surfaceColor: v.bgCss, children: T });
  }, "F", 0, (e2) => ("sm" === e2 ? 32 : 40) / 2 + 12 + 2 - 2, "G", 0, () => (0, o.Z)({ base: "sm", md: "md" }) ?? "md"], 278547);
}, 652496, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(887527), n = e.i(59295), s = e.i(408122), a = e.i(308822), l = e.i(191788), o = e.i(680993), d = e.i(277513);
  e.i(195305);
  var c = e.i(25747), u = e.i(212874), f = e.i(963061), p = e.i(755518), m = e.i(138583), h = e.i(291702), x = e.i(784339), g = e.i(750207), b = e.i(107749);
  let v = [u.v], j = [], y = (0, l.forwardRef)(function({ placeholder: e2, initialContent: y2, autofocus: w, disabled: k, fontSize: S, singleLine: C, onKeyDown: E, onChange: M, selectedSkills: _ = j, onSelectedSkillsChange: O, allowSkillSelection: R = true, onPasteFiles: W, onStructuredPaste: L, onLongPaste: T, onReady: A }, D) {
    let I = (0, l.useRef)(E);
    I.current = E;
    let z = (0, l.useRef)(M);
    z.current = M;
    let P = (0, l.useRef)(W);
    P.current = W;
    let $ = (0, l.useRef)(L);
    $.current = L;
    let H = (0, l.useRef)(T);
    H.current = T;
    let F = (0, d.f)(), { currentWorkspace: X } = (0, c.G)(), N = F && R && !!O && !k, G = (0, l.useRef)(null), [B, U] = (0, l.useState)(null), q = (0, l.useRef)(null), K = (0, l.useRef)(() => {
    });
    K.current = () => {
      q.current = B ? `${B.from}:${B.query}` : null, U(null);
    };
    let Q = (0, l.useMemo)(() => ({ attributes: { id: "message-input", role: "textbox", "aria-label": s.X._({ id: "H45qpt" }) }, handleDrop: (e3, t2) => (t2.dataTransfer?.types ?? []).includes("Files"), handlePaste: (e3, t2) => {
      let r2 = (0, f.h)(t2.clipboardData);
      r2 && $.current?.(r2);
      let i2 = (0, f.H)(t2.clipboardData), n2 = P.current?.(t2.clipboardData) ?? false;
      if (i2 && H.current?.({ ...i2, pastedText: n2 && i2.length >= p.O }), n2) return true;
      let s2 = (0, f.o)(t2.clipboardData);
      if (null === s2) return false;
      let { schema: l2 } = e3.state, o2 = s2.split("\n").flatMap((e4, t3) => [...t3 > 0 ? [l2.nodes.hardBreak.create()] : [], ...e4 ? [l2.text(e4)] : []]);
      return e3.dispatch(e3.state.tr.replaceSelection(new a.k(a.y.from(o2), 0, 0)).scrollIntoView().setMeta("paste", true).setMeta("uiEvent", "paste")), true;
    }, handleKeyDown: (e3, t2) => !t2.isComposing && 229 !== t2.keyCode && ("Escape" === t2.key && G.current ? (K.current(), true) : !!G.current?.(t2) || (I.current?.(t2) ?? false)) }), []), { editor: V, editorContent: Y } = (0, o.f)({ placeholder: e2, fontSize: S, singleLine: C, initialContent: y2 ? (0, u.u)(y2) : void 0, autofocus: w && y2 ? "end" : w, extras: v, editorProps: Q, serialize: u.Z, onUpdate: (e3) => z.current(e3) });
    (0, l.useEffect)(() => {
      if (!V || !N) return void U(null);
      let e3 = () => {
        let e4 = V.isFocused ? ((e5) => {
          let { $from: t3, empty: r2 } = e5.selection;
          if (!r2) return null;
          let i2 = t3.parent.textBetween(0, t3.parentOffset, "\n", (e6) => "hardBreak" === e6.type.name ? "\n" : "\uFFFC"), n2 = /(?:^|\s)\/(\S[^/\n]*|)$/.exec(i2);
          if (!n2) return null;
          let s2 = n2[1];
          return { query: s2, from: t3.pos - s2.length - 1, to: t3.pos };
        })(V.state) : null, t2 = e4 ? `${e4.from}:${e4.query}` : null;
        q.current && q.current !== t2 && (q.current = null), U(t2 === q.current ? null : e4);
      };
      return V.on("transaction", e3).on("focus", e3).on("blur", e3), e3(), () => {
        V.off("transaction", e3).off("focus", e3).off("blur", e3);
      };
    }, [V, N]);
    let J = (0, l.useRef)(null);
    (0, l.useEffect)(() => {
      if (!V || !J.current) return;
      let e3 = J.current;
      J.current = null, V.commands.setContent((0, u.u)(e3.text)), e3.selection && V.commands.setTextSelection({ from: (0, u.R)(e3.text, e3.selection.from), to: (0, u.R)(e3.text, e3.selection.to) });
    }, [V]), (0, l.useEffect)(() => {
      V && A?.();
    }, [V, A]), (0, l.useEffect)(() => {
      V?.setEditable(!k, false);
    }, [V, k]), (0, l.useImperativeHandle)(D, () => ({ setText: (e3) => {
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
    let Z = (0, l.useId)(), { isOver: ee, setNodeRef: et } = (0, n.g)({ id: Z, data: { depth: h.H.composer, label: s.X._({ id: "SGfd5Z" }), accepts: [x.u], onDrop: (e3, t2) => {
      V && (0, u.M)(V, e3.ref, e3.label, t2 ?? null);
    } } });
    return (0, t.jsxs)(r.f, { ref: et, "data-ari-drag-over": ee, children: [(0, t.jsx)(g.f, { skills: _, onRemove: !k && O ? (e3) => O(_.filter((t2) => t2.skillId !== e3)) : void 0 }), (0, b.O)(_) && (0, t.jsx)(i.f, { role: "alert", color: "red.500", fontSize: "sm", children: (0, b.O)(_) }), Y, N && B && V && X?.id && (0, t.jsx)(m.f, { workspaceId: X.id, query: B.query, selected: _, editorDom: V.view.dom, anchorEl: V.view.dom.closest("[data-composer-surface]") ?? V.view.dom, keyHandlerRef: G, onSelect: (e3) => {
      let t2 = (0, b.B)(_, [e3]);
      (0, b.O)(t2) || (V.chain().focus().deleteRange({ from: B.from, to: B.to }).run(), O?.(t2), U(null));
    } })] });
  });
  e.s(["f", 0, y]);
}, 138583, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(555145), n = e.i(935020), s = e.i(147349), a = e.i(887527), l = e.i(467868), o = e.i(654656);
  e.i(723844);
  var d = e.i(724656), c = e.i(358280), u = e.i(408122), f = e.i(745725), p = e.i(191788), m = e.i(727961), h = e.i(430378), x = e.i(78387), g = e.i(629783);
  e.s(["f", 0, ({ workspaceId: e2, query: b, anchorEl: v, editorDom: j, selected: y, keyHandlerRef: w, onSelect: k }) => {
    let S = new Set(y.map((e3) => e3.skillId)).size >= d.f, { data: C, loading: E, error: M } = (0, m.qE)({ variables: { workspaceId: e2 }, skip: S }), _ = b.toLowerCase(), O = S || E || M ? [] : (C?.skills ?? []).filter((t2) => t2.workspaceId === e2 && !y.some(({ skillId: e3 }) => e3 === t2.id) && `${t2.name}
${t2.description}`.toLowerCase().includes(_)), [R, W] = (0, p.useState)({ query: b, index: 0 }), L = Math.min(R.query === b ? R.index : 0, Math.max(0, O.length - 1)), [T] = (0, p.useState)(() => (0, f.t)()), A = (e3, t2) => {
      let r2 = O[e3];
      r2 && (h.f?.track(x.o.AGENT_SKILL_MENU_SELECTED, { menuOpenId: T, skillId: r2.id, method: t2, position: e3, resultCount: O.length, queryLength: b.length }), k({ skillId: r2.id, name: r2.name }));
    };
    (0, p.useEffect)(() => {
      h.f?.track(x.o.AGENT_SKILL_MENU_OPENED, { menuOpenId: T });
    }, [T]);
    let D = !S && !E && !M, I = O.length;
    (0, p.useEffect)(() => {
      if (!D || !b) return;
      let e3 = setTimeout(() => {
        h.f?.track(x.o.AGENT_SKILL_MENU_SEARCHED, { menuOpenId: T, queryLength: b.length, resultCount: I });
      }, 1e3);
      return () => clearTimeout(e3);
    }, [T, D, b, I]), (0, p.useEffect)(() => (w.current = (e3) => !e3.shiftKey && !e3.isComposing && 229 !== e3.keyCode && ("Enter" === e3.key && !!E || !!O.length && ("Enter" === e3.key ? (A(L, "keyboard"), true) : ("ArrowDown" === e3.key || "ArrowUp" === e3.key) && (W({ query: b, index: Math.max(0, Math.min(O.length - 1, L + ("ArrowDown" === e3.key ? 1 : -1))) }), true))), () => {
      w.current = null;
    }));
    let z = (0, p.useId)();
    (0, p.useEffect)(() => {
      document.getElementById(`${z}-${L}`)?.scrollIntoView({ block: "nearest" });
    }, [z, L]), (0, p.useEffect)(() => (j?.setAttribute("aria-controls", z), O.length ? j?.setAttribute("aria-activedescendant", `${z}-${L}`) : j?.removeAttribute("aria-activedescendant"), () => {
      j?.removeAttribute("aria-controls"), j?.removeAttribute("aria-activedescendant");
    }), [j, z, L, O.length]);
    let { referenceRef: P, popperRef: $ } = (0, l.f)({ placement: "top-start", gutter: 8, matchWidth: true });
    return (0, p.useEffect)(() => (P(v), () => P(null)), [v, P]), (0, t.jsx)(n.f, { children: (0, t.jsx)(r.f, { ref: $, zIndex: "popover", "data-testid": "skill-picker", bg: "chakra-body-bg", borderWidth: "1px", borderRadius: "md", boxShadow: "lg", maxW: "calc(100vw - 1rem)", children: (0, t.jsxs)(o.f, { id: z, role: "listbox", "aria-label": u.X._({ id: "Wiyvck" }), align: "stretch", spacing: 0, maxH: "14rem", overflowY: "auto", p: 1, children: [O.map((e3, n2) => (0, t.jsxs)(i.f, { id: `${z}-${n2}`, role: "option", "aria-selected": n2 === L, bg: n2 === L ? "blackAlpha.100" : void 0, p: 2, cursor: "pointer", onMouseEnter: () => W({ query: b, index: n2 }), onMouseDown: (e4) => {
      e4.preventDefault(), A(n2, "pointer");
    }, children: [(0, t.jsxs)(r.f, { flex: 1, minW: 0, children: [(0, t.jsx)(a.f, { fontSize: "sm", fontWeight: "semibold", isTruncated: true, children: e3.name }), (0, t.jsx)(a.f, { fontSize: "xs", isTruncated: true, children: e3.description })] }), (0, t.jsx)(a.f, { fontSize: "xs", children: (0, g.f)(e3.visibility) })] }, e3.id)), !O.length && (0, t.jsx)(r.f, { role: "status", p: 3, children: E ? (0, t.jsx)(s.f, { size: "sm" }) : (0, t.jsx)(a.f, { fontSize: "sm", children: S ? (0, t.jsx)(c.O, { id: "EaNrWf", values: { MAX_SELECTED_SKILLS: d.f } }) : M ? (0, t.jsx)(c.O, { id: "pAEmKp" }) : (0, t.jsx)(c.O, { id: "ux_D3g" }) }) })] }) }) });
  }]);
}, 212874, (e) => {
  "use strict";
  var t = e.i(391398);
  e.i(709366);
  var r = e.i(683275), i = e.i(403642), n = e.i(940828), s = e.i(755453), a = e.i(361183), l = e.i(491210);
  let o = ({ node: e2 }) => (0, t.jsx)(a.O, { as: "span", children: (0, t.jsx)(l.W, { ariRef: e2.attrs.ref, label: e2.attrs.label, draggable: false }) }), d = s.Node.create({ name: "ariPill", group: "inline", inline: true, atom: true, selectable: true, draggable: false, addAttributes: () => ({ ref: { default: "", parseHTML: (e2) => e2.getAttribute("data-ref"), renderHTML: (e2) => e2.ref ? { "data-ref": e2.ref } : {} }, label: { default: "", parseHTML: (e2) => e2.getAttribute("data-label"), renderHTML: (e2) => e2.label ? { "data-label": e2.label } : {} } }), parseHTML: () => [{ tag: "span[data-ari-pill]" }], renderHTML: ({ HTMLAttributes: e2 }) => ["span", (0, s.mergeAttributes)({ "data-ari-pill": "" }, e2)], renderText: ({ node: e2 }) => (0, i.f)(e2.attrs.ref, e2.attrs.label), addNodeView: () => (0, a.x)(o) });
  e.s(["v", 0, d, "u", 0, (e2) => {
    let t2 = [];
    return (0, n.f)(e2).forEach((e3) => {
      "ari" === e3.kind ? t2.push({ type: "ariPill", attrs: { ref: e3.ref, label: e3.label } }) : e3.text.split("\n").forEach((e4, r2) => {
        r2 > 0 && t2.push({ type: "hardBreak" }), e4 && t2.push({ type: "text", text: e4 });
      });
    }), { type: "doc", content: [{ type: "paragraph", content: t2 }] };
  }, "R", 0, (e2, t2) => {
    let i2 = t2;
    for (let { start: n2, end: s2 } of (0, r.f)(e2)) {
      if (n2 >= t2) break;
      i2 -= Math.min(t2, s2) - n2 - (t2 >= s2);
    }
    return i2 + 1;
  }, "M", 0, (e2, t2, r2, i2) => {
    let n2 = i2 ? e2.view.posAtCoords({ left: i2.x, top: i2.y })?.pos ?? e2.state.selection.to : e2.state.selection.to;
    e2.chain().focus().insertContentAt(n2, [{ type: "ariPill", attrs: { ref: t2, label: r2 } }, { type: "text", text: " " }]).run();
  }, "Z", 0, (e2) => {
    let t2 = [];
    return e2.forEach((e3) => {
      let r2 = "";
      e3.forEach((e4) => {
        "ariPill" === e4.type.name ? r2 += (0, i.f)(e4.attrs.ref, e4.attrs.label) : "hardBreak" === e4.type.name ? r2 += "\n" : e4.isText && (r2 += e4.text ?? "");
      }), t2.push(r2);
    }), t2.join("\n");
  }]);
}, 519279, (e) => {
  "use strict";
  var t = e.i(892194), r = e.i(66691), i = e.i(134939), n = e.i(498402);
  e.s(["f", 0, (e2) => {
    let { preset: s } = (0, n.v)((0, i.k)()), a = (0, t.W)("var(--chakra-colors-white)", "var(--chakra-colors-elevation-2)"), l = `var(--chakra-colors-${(0, r.y)(e2 ?? s).replace(".", "-")})`, o = `color-mix(in srgb, ${l} 40%, ${a})`;
    return { bgCss: a, focusRingColor: o };
  }]);
}, 36830, (e) => {
  "use strict";
  var t = e.i(857105), r = e.i(939317), i = e.i(631137), n = e.i(972716);
  let s = (e2, t2, s2) => {
    let a = (e3) => "gamma" === e3.kind ? e3.gamma.gammaRef : "template" === e3.kind ? e3.template.templateRef : null, l = s2.map(({ ref: e3 }) => e3), o = (0, i.t)(e2, t2), d = o.map(a).filter((e3) => null !== e3);
    return { removals: o.flatMap((e3) => {
      let t3 = a(e3);
      return null === t3 || l.includes(t3) ? [] : [{ id: e3.id, ref: t3 }];
    }), additions: s2.flatMap(({ ref: e3, entry: t3, rank: s3 }) => null === t3 || d.includes(e3) ? [] : [{ attachment: (0, r.m)(e3) ? (0, i.G)((0, r.T)(t3)) : (0, i.V)((0, n.f)(t3)), rank: s3 }]) };
  };
  e.s(["F", 0, ({ draftId: e2, category: r2, picks: i2, actions: n2, taskKey: a }) => {
    let l = "gamma" === r2 ? "gamma" : "template", { removals: o, additions: d } = s(n2.peek().attachments, l, i2), c = d.some(({ attachment: e3 }) => "template" === e3.kind);
    for (let { id: r3, ref: i3 } of o) n2.removeAttachment(r3), "template" === l && (0, t._)({ kind: "template", draftId: e2, templateType: (0, t.g)(i3), reason: c ? "replaced" : "removed" });
    for (let { attachment: r3, rank: i3 } of (d.length > 0 && n2.addAttachments(d.map(({ attachment: e3 }) => e3)), d)) "gamma" === r3.kind ? (0, t.k)({ kind: "gamma", draftId: e2, task: a, surface: "browser", position: i3?.position ?? null, fromSearch: i3?.fromSearch ?? null }) : "template" === r3.kind && (0, t.k)({ kind: "template", draftId: e2, templateType: (0, t.g)(r3.template.templateRef), surface: "browser", position: i3?.position ?? null, fromSearch: i3?.fromSearch ?? null });
  }, "M", 0, s]);
}, 930528, (e) => {
  e.v({ frame: "WxSQha_frame", glow: "WxSQha_glow", spin: "WxSQha_spin" });
}, 291702, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(887527), n = e.i(654656), s = e.i(892194), a = e.i(59295), l = e.i(408122), o = e.i(358280), d = e.i(191788);
  let c = (e2) => e2.data?.droppableContainer?.data?.current ?? null, u = (e2) => c(e2)?.depth ?? 0, f = (e2) => {
    let t2 = e2.active.data.current?.kind;
    return (0, a.I)(e2).filter((e3) => {
      let r2;
      return null == (r2 = c(e3)?.accepts) || null != t2 && r2.includes(t2);
    }).sort((e3, t3) => u(t3) - u(e3));
  }, p = { activationConstraint: { distance: 4 } }, m = (e2) => e2.data.current?.label ?? "", h = (e2) => e2?.data.current?.label, x = () => {
    let e2 = (0, s.W)("white", "gray.800"), l2 = (0, s.W)("gray.200", "whiteAlpha.200"), [o2, c2] = (0, d.useState)(void 0);
    return (0, a.d)((0, d.useMemo)(() => ({ onDragStart: (e3) => c2(e3.active.data.current), onDragEnd: () => c2(void 0), onDragCancel: () => c2(void 0) }), [])), (0, t.jsx)(a.N, { dropAnimation: null, style: { width: "200px", height: "auto", zIndex: 1500 }, children: o2 ? (0, t.jsxs)(r.f, { transform: "rotate(-1.5deg)", pointerEvents: "none", bg: e2, borderRadius: "lg", boxShadow: "2xl", border: "1px solid", borderColor: l2, overflow: "hidden", opacity: 0.95, children: [(0, t.jsx)(r.f, { px: 3, py: 2, borderBottom: "1px solid", borderColor: l2, children: (0, t.jsx)(i.f, { fontSize: "xs", fontWeight: "semibold", noOfLines: 1, children: o2.label }) }), (0, t.jsx)(n.f, { spacing: 1.5, align: "stretch", p: 3, children: ["80%", "95%", "60%"].map((e3) => (0, t.jsx)(r.f, { h: "6px", borderRadius: "full", bg: "blackAlpha.200", w: e3 }, e3)) })] }) : null });
  };
  e.s(["r", 0, ({ children: e2 }) => {
    let r2 = (0, a.n)((0, a.J)(a.k, p)), i2 = (0, o.z)(), n2 = (0, d.useMemo)(() => ({ screenReaderInstructions: { draggable: l.X._({ id: "NiNWL5" }) }, announcements: { onDragStart: ({ active: e3 }) => {
      let t2 = m(e3);
      return l.X._({ id: "HPJMPb", values: { item: t2 } });
    }, onDragOver: ({ active: e3, over: t2 }) => {
      let r3 = m(e3), i3 = h(t2);
      return i3 ? l.X._({ id: "fuGA42", values: { item: r3, target: i3 } }) : l.X._({ id: "XZGYRG", values: { item: r3 } });
    }, onDragEnd: ({ active: e3, over: t2 }) => {
      let r3 = m(e3), i3 = h(t2);
      return i3 ? l.X._({ id: "UnkE1k", values: { item: r3, target: i3 } }) : l.X._({ id: "wIrfo_", values: { item: r3 } });
    }, onDragCancel: ({ active: e3 }) => {
      let t2 = m(e3);
      return l.X._({ id: "PXLO30", values: { item: t2 } });
    } } }), [i2]), s2 = (0, d.useRef)(void 0), c2 = (0, d.useCallback)((e3) => {
      s2.current = { x: e3.clientX, y: e3.clientY };
    }, []);
    return (0, d.useEffect)(() => () => window.removeEventListener("pointermove", c2), [c2]), (0, d.useEffect)(() => {
      let e3 = (e4) => {
        !e4.defaultPrevented && (e4.preventDefault(), e4.dataTransfer && (e4.dataTransfer.dropEffect = "none"));
      }, t2 = (e4) => {
        e4.defaultPrevented || e4.preventDefault();
      };
      return window.addEventListener("dragover", e3), window.addEventListener("drop", t2), () => {
        window.removeEventListener("dragover", e3), window.removeEventListener("drop", t2);
      };
    }, []), (0, t.jsxs)(a.H, { sensors: r2, collisionDetection: f, onDragStart: (e3) => {
      let t2;
      s2.current = (t2 = e3.activatorEvent) instanceof MouseEvent ? { x: t2.clientX, y: t2.clientY } : void 0, window.addEventListener("pointermove", c2, { passive: true });
    }, onDragMove: (e3) => {
      let t2 = e3.active.data.current;
      if (!t2) return;
      let r3 = e3.over?.data.current;
      r3?.onHover?.(t2, s2.current?.x);
    }, onDragEnd: (e3) => {
      window.removeEventListener("pointermove", c2);
      let t2 = e3.active.data.current;
      if (!t2) return;
      let r3 = e3.over?.data.current;
      r3?.onDrop?.(t2, s2.current);
    }, onDragCancel: () => {
      window.removeEventListener("pointermove", c2);
    }, accessibility: n2, children: [e2, (0, t.jsx)(x, {})] });
  }, "H", 0, { composer: 0 }]);
}, 972716, (e) => {
  "use strict";
  var t = e.i(48142), r = e.i(440975);
  e.s(["f", 0, function(e2) {
    let i = (0, r.M)(e2);
    return { templateRef: i, name: e2.name ?? e2.id, thumbnailUrl: e2.previewUrl ?? e2.thumbnail ?? null, format: (0, t.Q)(e2.format), classicFileId: "workspace" !== (0, r.L)(i) || e2.canvasCards ? void 0 : e2.id };
  }]);
}, 911657, (e) => {
  "use strict";
  var t = e.i(892194);
  e.s(["f", 0, () => {
    let e2 = (0, t.W)("gray.200", "gray.700"), r = (0, t.W)("gray.500", "gray.400");
    return { _disabled: { bg: e2, color: r, opacity: 1, cursor: "not-allowed" }, _hover: { _disabled: { bg: e2, color: r } } };
  }]);
}, 540926, (e) => {
  "use strict";
  var t = e.i(620020), r = e.i(408122), i = e.i(275885), n = e.i(191788);
  e.i(185340);
  var s = e.i(727961);
  e.i(615835);
  var a = e.i(25747), l = e.i(248130);
  e.s(["f", 0, () => {
    let e2 = (0, t.f)(), { currentWorkspace: o } = (0, a.G)(), d = o?.id, { userInstructionsEnabled: c, workspaceInstructionsEnabled: u } = (0, l.f)(), { data: f, loading: p, error: m } = (0, s.WF)({ variables: { workspaceId: d }, skip: !d }), { data: h, loading: x, error: g } = (0, s.ke)({ variables: { workspaceId: d }, skip: !d || !c }), [b] = (0, s.bO)(), [v] = (0, s.Zg)(), j = f?.workspaceCustomInstructions, y = h?.userCustomInstructions, w = { body: j?.body ?? "" }, k = { body: y?.body ?? "" }, S = (0, n.useCallback)((t2) => {
      i.y(t2), e2({ title: r.X._({ id: "dZ1VGC" }), status: "error", duration: 5e3, isClosable: true, position: "top" });
    }, [e2]), C = (0, n.useCallback)(() => {
      e2({ title: r.X._({ id: "Fn2_5h" }), status: "success", duration: 5e3, isClosable: true, position: "top" });
    }, [e2]), E = (0, n.useCallback)(async (e3) => {
      if (!d) return false;
      try {
        return await b({ variables: { input: { workspaceId: d, body: e3.body } }, refetchQueries: ["GetWorkspaceCustomInstructions", "GetWorkspaceCustomInstructionsHistory"], awaitRefetchQueries: true }), C(), true;
      } catch (e4) {
        return S(e4), false;
      }
    }, [S, C, b, d]), M = (0, n.useCallback)(async (e3) => {
      if (!d) return false;
      try {
        return await v({ variables: { input: { workspaceId: d, body: e3.body } }, refetchQueries: ["GetUserCustomInstructions", "GetUserCustomInstructionsHistory"], awaitRefetchQueries: true }), C(), true;
      } catch (e4) {
        return S(e4), false;
      }
    }, [S, C, v, d]);
    return { isLoading: !d || p || x, isError: !!(m || g), isUserError: !!g, userInstructionsEnabled: c, workspaceInstructionsEnabled: u, workspace: w, saveWorkspace: E, user: k, saveUser: M };
  }]);
}, 248130, (e) => {
  "use strict";
  e.i(144786);
  var t = e.i(849187), r = e.i(105725), i = e.i(180939);
  e.s(["f", 0, () => {
    let e2 = (0, r.$)(), n = (0, i.m)("workspace_custom_instructions"), s = (0, t.S)("workspaceCustomInstructions"), a = e2 && (n || s);
    return { userInstructionsEnabled: e2, workspaceInstructionsEnabled: a, anyInstructionsEnabled: e2 || a };
  }]);
}, 680993, 740323, 272594, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(361183), n = e.i(191788);
  e.i(197071);
  var s = e.i(772777), a = e.i(755453), l = e.i(388773), o = e.i(401191), d = e.i(308822), c = e.i(555145), u = e.i(887527), f = e.i(892194), p = e.i(541075);
  e.i(185340);
  var m = e.i(976154), h = e.i(524473);
  let x = (e2) => {
    switch (e2) {
      case m._I.Webpage:
        return h.U2;
      case m._I.Image:
        return h.t$;
      default:
        return h.vB;
    }
  };
  e.s(["f", 0, x], 740323);
  let g = ({ name: e2, sourceType: i2 }) => {
    let n2 = (0, f.W)("gray.100", "whiteAlpha.100"), s2 = (0, f.W)("gray.700", "gray.300"), a2 = x(i2 ?? m._I.Pdf);
    return (0, t.jsx)(r.f, { as: "span", display: "inline-flex", alignItems: "center", bg: n2, color: s2, borderRadius: "md", px: "0.3em", py: "0.05em", fontSize: "inherit", lineHeight: "normal", verticalAlign: "baseline", children: (0, t.jsxs)(c.f, { as: "span", display: "inline-flex", spacing: 0, children: [(0, t.jsx)(r.f, { as: "span", display: "inline-block", textAlign: "center", minWidth: 4, me: "0.2em", children: (0, t.jsx)(p.f, { icon: a2, fixedWidth: true, size: "sm" }) }), (0, t.jsx)(u.f, { as: "span", noOfLines: 1, wordBreak: "break-all", fontWeight: "medium", children: e2 })] }) });
  };
  e.s(["f", 0, g], 272594);
  let b = ({ node: e2 }) => {
    let { name: r2, sourceType: n2 } = e2.attrs;
    return (0, t.jsx)(i.O, { as: "span", children: (0, t.jsx)(g, { name: r2, sourceType: n2 }) });
  }, v = a.Node.create({ name: "sourceMention", group: "inline", inline: true, selectable: true, atom: true, addAttributes: () => ({ name: { default: null, parseHTML: (e2) => e2.getAttribute("data-name"), renderHTML: (e2) => e2.name ? { "data-name": e2.name } : {} }, sourceType: { default: null, parseHTML: (e2) => e2.getAttribute("data-source-type"), renderHTML: (e2) => e2.sourceType ? { "data-source-type": e2.sourceType } : {} } }), addCommands() {
    return { addSourceMention: ({ name: e2, sourceType: t2 }, r2) => ({ chain: i2, tr: n2 }) => {
      let s2 = n2.doc.resolve(r2.to).nodeAfter;
      s2?.text?.startsWith(" ") && (r2.to += 1);
      let { schema: a2 } = this.editor, l2 = d.y.fromArray([a2.nodeFromJSON({ type: this.name, attrs: { name: e2, sourceType: t2 } }), a2.text(" ")]);
      return i2().focus().command(({ tr: e3, dispatch: t3 }) => (t3 && e3.replaceWith(r2.from, r2.to, l2), true)).run(), true;
    } };
  }, parseHTML() {
    return [{ tag: `span[data-type="${this.name}"]` }];
  }, renderHTML({ node: e2, HTMLAttributes: t2 }) {
    return ["span", (0, a.mergeAttributes)({ "data-type": this.name }, t2), `@${e2.attrs.name ?? ""}`];
  }, renderText: ({ node: e2 }) => `@${e2.attrs.name ?? ""}`, addNodeView: () => (0, i.x)(b) });
  var j = e.i(175863);
  e.i(503117);
  var y = e.i(493731);
  e.i(828525);
  var w = e.i(525053), k = e.i(495676), S = e.i(261442);
  let C = (0, n.forwardRef)(({ query: e2, command: i2 }, s2) => {
    let a2 = (0, f.W)("gray.200", "gray.600"), l2 = (0, k.t)("docGenerationSources"), o2 = (0, n.useMemo)(() => l2.filter((e3) => e3.extraction?.status === m.jt.Ready && !e3.hidden), [l2]), d2 = (0, n.useMemo)(() => {
      if (!e2) return o2;
      let t2 = e2.toLowerCase();
      return o2.filter((e3) => e3.name.toLowerCase().includes(t2));
    }, [o2, e2]), h2 = (e3) => {
      let t2 = d2[e3];
      t2 && i2({ source: t2 });
    }, { selectedIndex: g2, selectedItemEl: b2 } = (0, y.o)({ ref: s2, selectItem: h2, options: d2 });
    return 0 === d2.length ? null : (0, t.jsx)(w.U, { children: (0, t.jsx)(w.K, { maxH: "200px", w: "280px", border: "1px solid", borderColor: a2, children: d2.map((e3, i3) => (0, t.jsx)(w.S, { ref: i3 === g2 ? b2 : null, tabIndex: i3 === g2 ? 0 : -1, onClick: () => h2(i3), onMouseDown: S.E, children: (0, t.jsxs)(c.f, { spacing: 2, children: [(0, t.jsx)(r.f, { color: "gray.500", minW: 4, display: "flex", justifyContent: "center", children: (0, t.jsx)(p.f, { icon: x(e3.type), size: "sm" }) }), (0, t.jsx)(u.f, { fontSize: "sm", noOfLines: 1, children: e3.name })] }) }, e3.id)) }) });
  }), E = new j.p("SourceMentionSuggestion"), M = (0, y.l)({ name: "SourceMentionSuggestion", char: "@", pluginKey: E, allowSpaces: true, MenuComponent: C, priority: 1e3, command: ({ editor: e2, range: t2, props: r2 }) => {
    let { source: i2 } = r2;
    e2.commands.addSourceMention({ name: i2.name, sourceType: i2.type }, t2);
  }, addStorage: () => ({ sources: [] }) }), _ = a.Extension.create({ name: "submitOnEnter", priority: 100, addKeyboardShortcuts() {
    return { Enter: () => {
      let e2 = this.editor.view.dom.closest("form");
      return e2 && e2.requestSubmit(), true;
    } };
  } }), O = {};
  e.s(["f", 0, function({ onUpdate: e2, initialContent: d2, placeholder: c2, singleLine: u2 = false, autofocus: f2 = true, fontSize: p2 = "sm", extras: m2, editorProps: h2 = O, serialize: x2 }) {
    let g2 = (0, n.useMemo)(() => (({ extras: e3 = [v, M, _] } = {}) => [o.f.configure({ blockquote: false, bold: false, bulletList: false, code: false, codeBlock: false, dropcursor: false, gapcursor: false, heading: false, horizontalRule: false, italic: false, link: false, listItem: false, listKeymap: false, orderedList: false, strike: false, trailingNode: false, underline: false }), a.Extension.create({ name: "reactKeys", addProseMirrorPlugins: () => [(0, s.z)()] }), ...e3, l.W.configure({ placeholder: "" })])({ extras: m2 }), [m2]), b2 = (0, i.T)({ extensions: g2, content: d2, immediatelyRender: false, autofocus: f2, editorProps: h2, onUpdate: ({ editor: t2 }) => {
      e2?.(x2 ? x2(t2.state.doc) : t2.getText());
    } }), j2 = (0, n.useMemo)(() => b2 ? (0, t.jsxs)(r.f, { sx: { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", "& > *": { gridArea: "1 / 1", minWidth: 0 }, overflow: u2 ? "hidden" : void 0, ".placeholder-mirror": { color: "transparent", pointerEvents: "none", fontSize: p2, lineHeight: "short", margin: 0, ...u2 ? { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", wordBreak: "normal" } : { wordBreak: "break-word" } }, "&:has(.ProseMirror p.is-editor-empty) .placeholder-mirror": { color: "gray.400" }, ".ProseMirror": { outline: "none", minHeight: u2 ? "auto" : "30px", maxHeight: "16rem", overflowY: "auto", fontSize: p2, lineHeight: "short", wordBreak: u2 ? "normal" : "break-word" }, ...u2 && { ".ProseMirror > *": { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, ".ProseMirror > * ~ *": { display: "none" } } }, children: [(0, t.jsx)(r.f, { as: "p", className: "placeholder-mirror", "aria-hidden": true, children: c2 }), (0, t.jsx)(i.U, { editor: b2 })] }) : null, [b2, c2, u2, p2]);
    return { editor: b2, editorContent: j2 };
  }], 680993);
}, 436634, (e) => {
  "use strict";
  e.i(727961);
  var t = e.i(976154);
  let r = "/skills", i = ["mine", "workspace", "trash"];
  e.s(["K", 0, r, "E", 0, (e2, r2, i2, n) => {
    let s = r2.trim().toLocaleLowerCase();
    return e2.filter((e3) => ("mine" !== i2 || e3.createdByUserId === n) && ("workspace" !== i2 || e3.visibility === t.dv.Workspace) && (!s || e3.name.toLocaleLowerCase().includes(s) || e3.description.toLocaleLowerCase().includes(s)));
  }, "F", 0, (e2) => {
    let t2 = new URL(e2, "http://localhost");
    return "/" === t2.pathname && "#skills" === t2.hash.split("?")[0] ? r : null;
  }, "l", 0, ({ skillId: e2, filter: t2 = "all" } = {}) => r + (e2 ? `/${encodeURIComponent(e2)}` : "") + ("all" === t2 ? "" : `?filter=${t2}`), "w", 0, (e2) => {
    let { pathname: t2 } = new URL(e2, "http://localhost");
    return t2 === r || t2.startsWith(`${r}/`);
  }, "y", 0, (e2) => {
    let t2 = Array.isArray(e2.skillId) ? e2.skillId[0] : e2.skillId, r2 = Array.isArray(e2.filter) ? e2.filter[0] : e2.filter;
    return { skillId: t2 || null, filter: r2 && i.includes(r2) ? r2 : "all" };
  }]);
}, 629783, (e) => {
  "use strict";
  var t = e.i(408122);
  e.i(727961);
  var r = e.i(976154);
  e.s(["f", 0, (e2) => {
    switch (e2) {
      case r.dv.Private:
        return t.X._({ id: "j0oP4a" });
      case r.dv.SpecificPeople:
        return t.X._({ id: "F9MltL" });
      case r.dv.Workspace:
        return t.X._({ id: "P-viGy" });
      case r.dv.Public:
        return t.X._({ id: "vH4v1l" });
      case r.dv.PasswordProtected:
        return t.X._({ id: "WRPwWy" });
    }
  }]);
}, 580537, (e) => {
  "use strict";
  var t = e.i(620020), r = e.i(408122), i = e.i(191788), n = e.i(107749), s = e.i(482239), a = e.i(727961);
  e.s(["f", 0, ({ workspaceId: e2, inputRef: l, addSelectedSkill: o, allowSelection: d = true, onUnavailable: c }) => {
    let u = (0, t.f)(), [f, p] = (0, i.useState)(null), m = (0, s.f)(a.Lf, { fetchPolicy: "no-cache" }), h = (0, i.useRef)(o);
    h.current = o;
    let x = (0, i.useRef)(d);
    x.current = d;
    let g = (0, i.useRef)(e2);
    g.current = e2;
    let b = (0, i.useRef)(true);
    (0, i.useEffect)(() => (b.current = true, () => {
      b.current = false;
    }), []);
    let v = (e3) => u({ title: e3, status: "error", position: "top", isClosable: true }), j = (e3) => {
      if (!x.current) return v((0, n.C)("skills_unsupported")), false;
      let t2 = l.current;
      if (!t2?.isEditable()) return v(r.X._({ id: "FcDqWr" })), false;
      let i2 = h.current(e3);
      return i2 ? (v(i2), false) : (t2.focus(), true);
    }, y = async (t2) => {
      if (!f) {
        p(t2.id);
        try {
          let { data: i2 } = await m({ id: t2.id });
          if (!b.current || g.current !== e2) return;
          let n2 = i2?.skill;
          if (!n2 || n2.workspaceId !== e2 || n2.archivedTime) {
            v(r.X._({ id: "PQvXlt" })), c?.();
            return;
          }
          j({ skillId: n2.id, name: n2.name });
        } catch {
          if (!b.current || g.current !== e2) return;
          v(r.X._({ id: "PsVF9u" })), c?.();
        } finally {
          b.current && p(null);
        }
      }
    };
    return { selectingId: f, selectSkill: y, selectInComposer: j };
  }]);
}]);
