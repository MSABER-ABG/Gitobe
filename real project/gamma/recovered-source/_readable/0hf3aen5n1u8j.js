;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "2a2db7d4-9bd0-ebb1-abc4-63231ce9379f");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 491243, 486634, 921610, 387157, 245828, 401628, 173252, 14506, 520763, 836500, 136683, 800685, 687415, 268498, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), n = e.i(613616), r = e.i(887527), s = e.i(358280), o = e.i(408122), a = e.i(355386), l = e.i(862462), d = e.i(555145), c = e.i(344233), u = e.i(963912), f = e.i(654656), p = e.i(406112), m = e.i(524473), h = e.i(575084), g = e.i(541075);
  e.i(723844);
  var x = e.i(488521);
  e.i(828525);
  var b = e.i(896620), v = e.i(191788), j = e.i(973886), k = e.i(769889), w = e.i(100623), y = e.i(498698), S = e.i(865201), C = e.i(848809);
  e.i(144786);
  var E = e.i(849187), O = e.i(282482), R = e.i(343159), D = e.i(580537), W = e.i(195305), A = e.i(25747), I = e.i(792565), _ = e.i(815408), F = e.i(957233), z = e.i(963061), T = e.i(331943), P = e.i(41086);
  let L = (0, v.createContext)(null), M = L.Provider, N = () => (0, v.useContext)(L);
  e.s(["k", 0, M, "P", 0, N], 486634);
  var q = e.i(278547), B = e.i(652496), U = e.i(306841), G = e.i(470020), V = e.i(977790), Y = e.i(891494), X = e.i(45646), $ = e.i(882255), H = e.i(935020), K = e.i(892194), Q = e.i(584710), J = e.i(812529), Z = e.i(89699), ee = e.i(602673), et = e.i(981842), ei = e.i(685142);
  let en = ({ children: e10, tip: n2 }) => {
    let a2 = n2?.isOpen ?? false, l2 = (0, K.W)("blue.200", "blue.700"), d2 = `var(--chakra-colors-${l2.replace(".", "-")})`, c2 = (0, K.W)("blue.50", "blue.900"), u2 = (0, K.W)("blue.800", "blue.100"), f2 = (0, K.W)("blue.950", "blue.100"), p2 = (0, K.W)("gray.600", "gray.400"), m2 = (0, K.W)("white", "elevation.1");
    return (0, t.jsxs)(U.f, { isOpen: a2, isLazy: true, autoFocus: false, returnFocusOnClose: false, placement: "top-start", closeOnBlur: false, closeOnEsc: false, arrowShadowColor: l2, arrowSize: 12, children: [(0, t.jsx)(G.f, { children: (0, t.jsx)(i.f, { display: "inline-flex", rounded: a2 ? "full" : void 0, boxShadow: a2 ? `0 0 0 3px ${d2}` : void 0, transition: "background-color 120ms ease, color 120ms ease, box-shadow 120ms ease", "data-testid": "onboarding-attach-tip-anchor", sx: a2 ? { "& > button": { bg: c2, color: u2 } } : void 0, children: e10 }) }), (0, t.jsx)(H.f, { children: (0, t.jsxs)($.f, { w: "320px", maxW: "calc(100vw - 24px)", borderColor: l2, p: 4, children: [(0, t.jsx)(V.f, { bg: m2, shadowColor: l2 }), (0, t.jsx)(X.f, { "aria-label": o.X._({ id: "a4LveR" }), onClick: n2?.onDismiss }), (0, t.jsxs)(Y.f, { p: 0, children: [(0, t.jsx)(r.f, { fontSize: "sm", fontWeight: "600", color: f2, pe: 8, children: (0, t.jsx)(s.O, { id: "ho5Wrr" }) }), (0, t.jsx)(r.f, { fontSize: "sm", color: p2, mt: 2, children: (0, t.jsx)(s.O, { id: "wdhYLU" }) })] })] }) })] });
  };
  e.s(["s", 0, en, "d", 0, ({ handle: e10, sessionId: t10, agentState: i2 }) => {
    let [n2, r2] = (0, v.useState)(false), [s2, o2] = (0, v.useState)(null), a2 = i2?.messages ?? [], l2 = a2.some(ee.C), d2 = a2.some((e11) => "toolResult" === e11.role && !e11.isError && null !== (0, ei.j)(e11));
    (0, v.useEffect)(() => {
      r2(null !== Z.k.getItem(et.f));
    }, []);
    let c2 = (0, v.useCallback)(() => {
      Z.k.removeItem(et.f), r2(false);
    }, []);
    (0, v.useEffect)(() => {
      d2 && c2();
    }, [c2, d2]);
    let u2 = !!e10 && !!t10 && l2 && !i2?.isStreaming;
    (0, v.useEffect)(() => {
      u2 && t10 && o2(t10);
    }, [u2, t10]);
    let f2 = s2 === t10 && null !== t10, p2 = n2 && !d2, { isVisible: m2, onDismiss: h2, onAction: g2 } = (0, J.f)({ guideKey: Q.M.gamma5_home_tour, location: Q.j.main_ui_popup, isLoading: false, isEligible: p2, trackShownWhen: f2 }), x2 = (0, v.useCallback)(() => {
      m2 && (h2(), c2());
    }, [c2, m2, h2]), b2 = (0, v.useCallback)(() => {
      m2 && (g2(), c2());
    }, [c2, m2, g2]);
    return { onboardingAttachTip: p2 && f2 ? { isOpen: m2, onDismiss: x2, onAction: b2 } : void 0, dismissOnboardingAttachTip: c2 };
  }], 921610);
  var er = e.i(654570);
  let es = () => {
    let e10, i2, n2 = (e10 = (0, E.S)("agentSelectArea"), i2 = (0, er.R)(), e10 && i2?.available ? i2 : null), s2 = n2?.active ? n2.label : n2?.passiveLabel;
    return s2 ? (0, t.jsxs)(d.f, { spacing: 2, px: 1, color: "gray.500", fontSize: "xs", "data-testid": "select-area-status", children: [(0, t.jsx)(g.f, { icon: h.zz, fontSize: "10px" }), (0, t.jsx)(r.f, { noOfLines: 1, children: s2 })] }) : null;
  };
  var eo = e.i(857105), ea = e.i(80741), el = e.i(36830), ed = e.i(631137), ec = e.i(440975), eu = e.i(322040);
  let ef = ({ staged: e10, setStaged: i2, client: n2, sessionId: r2 }) => {
    let { isOpen: s2, onOpen: o2, onClose: a2 } = (0, p.f)(), [l2, d2] = (0, v.useState)(null), c2 = (e11) => {
      d2(e11), o2();
    }, u2 = [...(0, ed.t)(e10, "template").map(({ template: e11 }) => e11.templateRef), ...(0, ed.t)(e10, "gamma").map(({ gamma: e11 }) => e11.gammaRef)];
    return { onBrowse: ({ loggingContext: e11, corpus: t10 }) => c2("gamma" === t10 ? { loggingContext: e11, category: "gamma" } : { loggingContext: e11 }), onViewAttachment: ({ loggingContext: e11, attachment: t10 }) => {
      if ("template" !== t10.kind && "gamma" !== t10.kind) return;
      let i3 = (0, ed.w)(t10);
      i3 && c2({ loggingContext: e11, category: "template" === t10.kind ? (0, ec.L)(i3) ?? "standard" : "gamma", detailRef: i3 });
    }, attachBrowserModal: l2 ? (0, t.jsx)(ea.f, { isOpen: s2, onClose: a2, onCloseComplete: () => {
      s2 || d2(null);
    }, loggingContext: l2.loggingContext, initialCategory: l2.category, initialDetailRef: l2.detailRef, initialFormat: l2.format, value: u2, selection: "gamma" === l2.category ? "multi" : "replace", gridSelection: "gamma" === l2.category, onUse: (t10, s3) => {
      let { removals: o3, additions: a3 } = (0, el.M)(e10, "gamma" === s3 ? "gamma" : "template", t10), l3 = new Set(o3.map(({ id: e11 }) => e11));
      if (i2([...e10.filter(({ id: e11 }) => !l3.has(e11)), ...a3.map(({ attachment: e11 }) => e11)]), a3.length > 0) for (let { attachment: e11, rank: t11 } of a3) {
        let i3 = (0, eu.W)(n2, r2), s4 = t11?.position ?? null, o4 = t11?.fromSearch ?? null;
        "gamma" === e11.kind ? (0, R.h)({ ...i3, kind: "gamma", surface: "browser", position: s4, fromSearch: o4 }) : "template" === e11.kind && (0, R.h)({ ...i3, kind: "template", templateType: (0, eo.g)(e11.template.templateRef), surface: "browser", position: s4, fromSearch: o4 });
      }
    } }) : null };
  };
  e.s(["f", 0, ef], 387157);
  var ep = e.i(519279), em = e.i(484772), eh = e.i(699383), eg = e.i(807912), ex = e.i(275316), eb = e.i(990820), ev = e.i(873709), ej = e.i(134939), ek = e.i(498402), ew = e.i(978431), ey = e.i(655942), eS = e.i(107749);
  let eC = ({ onSubmit: e10, isStreaming: t10 = false, onStop: i2, disabled: n2 = false, sendDisabled: r2 = false, resume: s2 = false, requireText: o2 = false, files: a2, queue: l2, creditWarning: d2 = null, client: c2, sessionId: u2, hintsPrewarm: f2 = false, initialInput: p2 = "", initialSelectedSkills: m2 = [], draftCarry: h2 = null, onPrepareResume: g2 }) => {
    let [x2, b2] = (0, v.useState)(p2), [j2, k2] = (0, v.useState)(m2), w2 = (0, v.useRef)({ input: x2, selectedSkills: j2, staged: a2.staged });
    w2.current = { input: x2, selectedSkills: j2, staged: a2.staged }, (0, v.useEffect)(() => {
      h2 && u2 && (h2.composerDraft = null);
    }, [h2, u2]), (0, v.useEffect)(() => {
      if (!h2 || u2) return;
      let e11 = h2.composerDraft;
      h2.composerDraft = x2.trim() || j2.length || a2.staged.length ? { text: x2, selectedSkills: j2, attachments: a2.staged, handoff: e11?.handoff === true && (true === e11.sticky || e11.text === x2), sticky: e11?.sticky } : null;
    }, [h2, u2, x2, j2, a2.staged]);
    let [y2, S2] = (0, v.useState)(false), C2 = (0, v.useRef)(null), { staged: E2, setStaged: O2, setUploadError: D2, removeStaged: A2 } = a2;
    (({ enabled: e11, prompt: t11, staged: i3 }) => {
      let n3 = (0, v.useRef)(null), { preset: r3 } = (0, ek.v)((0, ej.k)()), s3 = (0, v.useRef)(r3);
      s3.current = r3, (0, v.useEffect)(() => {
        let r4 = t11.trim().length > 0 || i3.length > 0, o3 = true === ex.h.get("harnessSandboxPrewarm");
        if (!e11 || !r4 || !o3) return;
        let a3 = Date.now(), l3 = n3.current;
        if (!(null === l3 || a3 - l3 >= ev.Q)) return;
        let d3 = (0, W.x)();
        if (!d3) return;
        n3.current = a3;
        let c3 = s3.current;
        (0, eb.K)(d3, (0, ej.M)(c3) ? { powerLevel: c3 } : {});
      }, [e11, t11, i3]);
    })({ enabled: f2, prompt: x2, staged: E2 });
    let I2 = (0, ey.F)(d2), _2 = !!x2.trim(), F2 = (0, v.useRef)(null), z2 = s2 || null !== u2 && F2.current === u2, T2 = (0, v.useRef)(_2);
    (0, v.useEffect)(() => {
      let e11 = _2 && !T2.current;
      T2.current = _2, e11 && z2 && (0, em.Y)({ resume: true, harnessSessionId: u2 });
    }, [_2, z2, u2]);
    let P2 = (_2 || j2.length > 0 || E2.length > 0 && !o2) && !(0, eS.O)(j2) && !a2.checking && !n2 && !r2 && (!(0, ey.s)(d2) || !!I2), L2 = t10 || !!l2?.isFlushing || !!l2?.isAwaitingRun, M2 = !!l2 && L2, N2 = 0 === E2.length && !a2.checking && !n2 && !r2 && !y2 && (!t10 || !!l2) && (!(0, ey.s)(d2) || !!I2), q2 = (e11, t11, i3 = _2, n3) => {
      (0, R.Y)({ ...(0, eu.W)(c2, u2), hasText: i3, quickEdit: n3, resume: z2, queued: t11, fileCount: (0, ed.t)(e11, "file").length, templateCount: (0, ed.t)(e11, "template").length, gammaCount: (0, ed.t)(e11, "gamma").length }), F2.current = null;
    }, B2 = (e11) => {
      C2.current ? C2.current.setText(e11) : b2(e11);
    }, U2 = async (i3) => {
      let n3 = void 0 !== i3;
      if (y2 || !(n3 ? N2 : P2)) return;
      let r3 = (i3?.prompt ?? x2).trim(), s3 = n3 ? [] : j2;
      if ((0, ey.s)(d2)) return void I2?.();
      let o3 = (0, eg.B)((0, ed.h)(E2));
      if (o3) return void D2(o3);
      if (l2 && M2) {
        s3.length ? l2.enqueue(r3, E2, i3?.id, s3) : l2.enqueue(r3, E2, i3?.id), q2(E2, true, !!r3, i3?.id), n3 || (B2(""), O2([]), k2([])), D2(null);
        return;
      }
      if (!t10) {
        S2(true), q2(E2, false, !!r3, i3?.id), n3 || (B2(""), O2([]), k2([]), w2.current = { input: "", staged: [], selectedSkills: [] }), D2(null), h2 && (h2.composerDraft = n3 && !u2 && (x2.trim() || j2.length) ? { text: x2, selectedSkills: j2, handoff: true } : null);
        try {
          s3.length ? await e10(r3, E2, i3?.id, s3) : await e10(r3, E2, i3?.id);
        } catch (e11) {
          if (n3) h2 && !u2 && (h2.composerDraft = x2.trim() || j2.length ? { text: x2, selectedSkills: j2, handoff: false } : null);
          else {
            T2.current = true;
            let e12 = w2.current, t11 = (0, ew.f)({ prompt: r3, attachments: E2, selectedSkills: s3 }, { prompt: e12.input, attachments: e12.staged, selectedSkills: e12.selectedSkills });
            B2(t11.prompt), O2(t11.attachments), k2(t11.selectedSkills ?? []);
          }
          D2((0, eh.o)(e11, (0, ey.j)(d2)));
        } finally {
          S2(false);
        }
      }
    };
    return { selectedSkills: j2, setSelectedSkills: k2, addSelectedSkill: (e11) => {
      let t11 = (0, eS.B)(w2.current.selectedSkills, [e11]), i3 = (0, eS.O)(t11);
      return i3 || (w2.current.selectedSkills = t11, k2(t11), null);
    }, richRef: C2, input: x2, setInput: b2, writeInput: B2, submitting: y2, hasText: _2, canSend: P2, canQuickEdit: N2, showStop: L2, moveStagedTextToInput: (e11, t11) => {
      B2(x2.trim() ? `${x2.trim()}

${t11}` : t11), A2(e11);
    }, send: U2, abortRun: () => {
      l2?.stop(), i2?.();
    }, prepareResume: () => {
      n2 || r2 || (0, ey.s)(d2) || (s2 && (F2.current = u2), g2?.());
    } };
  };
  e.s(["f", 0, eC], 245828);
  var eE = e.i(751104), eO = e.i(103279), eR = e.i(652474), eD = e.i(334437), eW = e.i(736386), eA = e.i(418755), eI = e.i(78387), e_ = e.i(35585), eF = e.i(98926), ez = e.i(969641), eT = e.i(818315), eP = e.i(382167), eL = e.i(550530), eM = e.i(191065), eN = e.i(803972), eq = e.i(153006), eB = e.i(103104), eU = e.i(432171);
  e.i(727961);
  var eG = e.i(976154);
  e.i(734710);
  var eV = e.i(468738);
  e.i(615835);
  var eY = e.i(256266);
  let eX = { claude: eB.Ld, chatgpt: eB.MC }, e$ = [eG.vp.NotionMcp, eG.vp.GranolaMcp, eG.vp.SlackMcp], eH = { [eG.vp.NotionMcp]: "notion", [eG.vp.GranolaMcp]: "granola", [eG.vp.SlackMcp]: "slack" }, eK = "mcp-welcome-impressions", eQ = Q.M.mcp_arrival_composer_welcome, eJ = () => ({ hiddenForVisit: false, impressionRecorded: false, connectingProvider: null, pickerOpened: false, connectedProvider: null });
  e.s(["x", 0, e$, "d", 0, eH, "z", 0, eJ, "T", 0, ({ arrivalClient: e10, workspaceId: t10, docId: i2, suppressed: n2 = false, entrySettled: r2 = true, visit: s2 }) => {
    let o2 = (0, v.useRef)(null), a2 = s2 ?? (o2.current ??= eJ()), l2 = (0, eV.T)(), d2 = e10 && Object.prototype.hasOwnProperty.call(eX, e10) ? e10 : null, { isGammaOrgUser: c2, isUserLoading: u2 } = (0, A.G)(), { hasInitialized: f2 } = (0, ex.Y)(), p2 = (0, E.S)("connectorGrowthEnabled"), m2 = (0, E.S)("connectorGrowthHoldout"), h2 = (0, E.S)("mcpEnabledConnectors"), g2 = !!d2 && f2 && p2 && !m2 && !(0, eY.r)(), x2 = (0, eU.t)(eN.B, { variables: { workspaceId: t10 }, skip: !g2 }), b2 = (0, eU.t)(eN.N, { variables: { workspaceId: t10 }, skip: !g2 }), j2 = !r2 || u2 || x2.loading && !x2.data || b2.loading && !b2.data, k2 = !!x2.error || !!b2.error, w2 = x2.data?.mcpIntegrations.some((e11) => e11.status === eG.eh.Connected) ?? false, y2 = (0, v.useMemo)(() => (({ accessSettings: e11, isGammaOrgUser: t11, enabledConnectors: i3 }) => {
      if (e11 && !e11.connectorsEnabled) return [];
      let n3 = new Map((e11?.providerEnabledOverrides ?? []).map((e12) => [e12.provider, e12.enabled]));
      return e$.filter((e12) => false !== n3.get(e12) && (0, eM.u)(e12, i3) && (0, eM.b)({ connectorId: eH[e12], isGammaOrgUser: t11, enabledConnectors: i3 }));
    })({ accessSettings: b2.data?.workspaceConnectorAccessSettings, isGammaOrgUser: c2, enabledConnectors: (0, eM.Y)(h2) }), [b2.data, h2, c2]), [S2] = (0, v.useState)(() => a2.impressionRecorded || ((0, I.A)(eK, {})[eQ] ?? 0) < 3), [C2, O2] = (0, v.useState)(null !== a2.connectingProvider), [R2, D2] = (0, v.useState)(C2 || a2.pickerOpened || null !== a2.connectedProvider), W2 = g2 && !j2 && !k2 && (!w2 || R2) && y2.length > 0 && S2, [_2, F2] = (0, v.useState)(null);
    (0, v.useEffect)(() => {
      W2 && null === _2 && F2(ex.h.get("guideMcpArrivalWelcomeExperiment"));
    }, [W2, _2]);
    let [z2, T2] = (0, v.useState)(a2.hiddenForVisit), P2 = (0, v.useCallback)(() => {
      a2.hiddenForVisit = true, T2(true);
    }, [a2]), [L2, M2] = (0, v.useState)(false), N2 = (0, v.useCallback)(() => M2(true), []), { isVisible: q2, onDismiss: B2, onAction: U2 } = (0, J.f)({ guideKey: eQ, location: "main_ui_popup", isLoading: g2 && (j2 || W2 && null === _2), isEligible: W2 && "composer_welcome" === _2 && !z2 && !n2, trackShownWhen: L2 }), G2 = (0, v.useMemo)(() => ({ host: d2, variation: _2, workspaceId: t10, docId: i2 }), [i2, d2, _2, t10]);
    (0, v.useEffect)(() => {
      if (q2 && L2 && !a2.impressionRecorded) {
        a2.impressionRecorded = true;
        try {
          let e11 = (0, I.A)(eK, {});
          Z.m.setItem(eK, JSON.stringify({ ...e11, [eQ]: (e11[eQ] ?? 0) + 1 }));
        } catch {
        }
        l2?.track(eI.o.MCP_WELCOME_CONNECTORS_OFFERED, { ...G2, providers: y2 });
      }
    }, [l2, G2, q2, y2, L2, a2]);
    let V2 = (0, v.useCallback)((e11) => {
      a2.connectingProvider = e11, O2(true), D2(true);
    }, [a2]), Y2 = (0, v.useCallback)(() => {
      a2.connectingProvider = null, O2(false), D2(a2.pickerOpened || null !== a2.connectedProvider);
    }, [a2]), X2 = (0, v.useCallback)(() => {
      a2.pickerOpened = true, D2(true);
    }, [a2]), $2 = (0, v.useCallback)((e11) => {
      a2.connectingProvider = null, a2.connectedProvider = e11, O2(false), D2(true), l2?.track(eI.o.MCP_WELCOME_CONNECTED, { ...G2, provider: e11 });
    }, [l2, G2, a2]), H2 = (0, v.useCallback)(() => {
      a2.hiddenForVisit || !q2 && !a2.impressionRecorded || (P2(), a2.impressionRecorded && (l2?.track(eI.o.MCP_WELCOME_SENT, { ...G2, connected_from_welcome: null !== a2.connectedProvider, connected_provider: a2.connectedProvider }), null !== a2.connectedProvider && U2({ ...G2, provider: a2.connectedProvider })));
    }, [l2, G2, P2, q2, U2, a2]), K2 = (0, v.useCallback)(() => {
      a2.connectingProvider = null, O2(false), B2();
    }, [B2, a2]);
    return { visible: q2 && !z2, hostName: d2 ? eX[d2] : null, providers: y2, connecting: C2, onSeen: N2, onConnectStart: V2, onConnectEnd: Y2, onConnected: $2, onPickerOpen: X2, onDismiss: K2, onSend: H2 };
  }], 401628);
  var eZ = e.i(24951), e0 = e.i(348978);
  let e1 = ({ hostName: e10, workspaceId: n2, providers: a2, onConnectStart: l2, onConnectEnd: u2, onConnected: h2, onPickerOpen: x2, onDismiss: b2, onSeen: k2 }) => {
    let w2 = (0, K.W)("linear(to-b, blue.100, blue.50)", void 0), y2 = (0, K.W)(void 0, "color-mix(in srgb, var(--chakra-colors-blue-400) 14%, transparent)"), S2 = (0, K.W)("blue.200", "color-mix(in srgb, var(--chakra-colors-blue-400) 40%, transparent)"), C2 = (0, K.W)("blue.900", "blue.200"), E2 = (0, K.W)("gray.700", "gray.300"), O2 = (0, K.W)("gray.500", "gray.400"), R2 = (0, K.W)((0, eZ.u)("surface"), "whiteAlpha.100"), D2 = (0, K.W)("blue.200", "whiteAlpha.300"), W2 = (0, eF.f)(), { runOAuthFlow: A2, cancelOAuthFlow: I2 } = (0, e0.b)({ workspaceId: n2, connectingLabel: o.X._({ id: "JrFTcr" }) }), [_2, F2] = (0, v.useState)({ kind: "idle" }), z2 = (0, p.f)(), T2 = (0, v.useRef)(null), P2 = (0, v.useCallback)(() => {
      x2(), z2.onOpen();
    }, [z2, x2]), L2 = (0, v.useRef)(0), M2 = (0, v.useCallback)(async (e11) => {
      let t10, i2 = ++L2.current;
      F2({ kind: "connecting", provider: e11 }), l2(e11);
      try {
        t10 = await A2({ kind: "provider", provider: e11 });
      } catch {
        if (i2 !== L2.current) return;
        F2({ kind: "failed", provider: e11 }), u2();
        return;
      }
      if (i2 === L2.current) {
        if ("ready" === t10) {
          F2({ kind: "connected", provider: e11 }), h2(e11), W2.refetchQueries({ include: [eN.B] });
          return;
        }
        u2(), "popupBlocked" === t10 ? F2({ kind: "popupBlocked", provider: e11 }) : "cancelled" === t10 ? F2({ kind: "failed", provider: e11 }) : F2({ kind: "idle" });
      }
    }, [W2, u2, l2, h2, A2]), N2 = (0, v.useCallback)(() => {
      L2.current += 1, I2(), F2({ kind: "idle" }), u2();
    }, [I2, u2]), q2 = (0, v.useCallback)(() => {
      N2(), b2();
    }, [N2, b2]), B2 = (e11) => eM.G.find(({ id: t10 }) => t10 === eH[e11]), U2 = "connected" === _2.kind ? B2(_2.provider)?.name : null, G2 = (0, eD.I)("info"), V2 = !!G2, Y2 = G2?.seen ?? true, X2 = (0, v.useRef)(k2);
    X2.current = k2, (0, v.useEffect)(() => {
      Y2 && X2.current?.();
    }, [Y2]);
    let $2 = (0, eD.X)(true).attached && !V2;
    return (0, t.jsxs)(f.f, { align: "stretch", spacing: 2, borderTopRadius: $2 ? "var(--composer-attached-radius, var(--chakra-radii-2xl))" : "xl", borderBottomRadius: $2 ? 0 : "xl", bg: y2, bgGradient: w2, borderWidth: "1px", borderBottomWidth: $2 ? 0 : "1px", borderColor: S2, color: E2, mx: +!V2, ps: 5, pe: 3.5, pt: 2, pb: $2 ? `${j.D + 10}px` : 2.5, mb: $2 ? `-${j.D}px` : 2 * !V2, flexShrink: 0, "data-testid": "mcp-arrival-welcome", children: [(0, t.jsxs)(d.f, { align: "center", spacing: 2, children: [(0, t.jsx)(r.f, { fontSize: "xs", fontWeight: "medium", color: O2, flex: 1, children: (0, t.jsx)(s.O, { id: "sIipZD", values: { hostName: e10 } }) }), (0, t.jsx)(c.f, { size: "xs", variant: "ghost", "aria-label": o.X._({ id: "1QfxQT" }), icon: (0, t.jsx)(g.f, { icon: m.gP, fontSize: "12px" }), onClick: q2 })] }), U2 ? (0, t.jsx)(r.f, { fontSize: "sm", fontWeight: "semibold", color: C2, children: (0, t.jsx)(s.O, { id: "LI_dFQ", values: { connectedName: U2, GAMMA_ARTIFACT_PROPER_NOUN: eB.rS } }) }) : (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(f.f, { align: "stretch", spacing: 0.5, pe: 2, children: [(0, t.jsx)(r.f, { fontSize: "sm", fontWeight: "semibold", color: C2, children: (0, t.jsx)(s.O, { id: "b69eMe" }) }), (0, t.jsx)(r.f, { fontSize: "xs", lineHeight: "1.4", children: (0, t.jsx)(s.O, { id: "GpTnw3", values: { GAMMA_ARTIFACT_PROPER_NOUN: eB.rS } }) }), "popupBlocked" === _2.kind && (0, t.jsx)(r.f, { fontSize: "xs", color: O2, children: (0, t.jsx)(s.O, { id: "_oqbAv" }) }), "failed" === _2.kind && (0, t.jsx)(r.f, { fontSize: "xs", color: O2, children: (0, t.jsx)(s.O, { id: "EGg4t-" }) })] }), (0, t.jsx)(eL.b, { spacing: 1.5, shouldWrapChildren: true, align: "center", pt: 0.5, children: a2.map((e11) => {
      let i2 = B2(e11);
      if (!i2) return null;
      let n3 = i2.name, r2 = "connecting" === _2.kind && _2.provider === e11;
      return (0, t.jsx)(ez.f, { size: "xs", variant: "plain", bg: R2, borderWidth: "1px", borderColor: D2, fontWeight: "medium", color: C2, isLoading: r2, isDisabled: "connecting" === _2.kind && !r2, leftIcon: i2.logoSrc ? (0, t.jsx)(eT.f, { src: i2.logoSrc.src, alt: "", boxSize: "14px", objectFit: "contain" }) : void 0, onClick: () => void M2(e11), "data-testid": `mcp-welcome-connect-${i2.id}`, children: (0, t.jsx)(s.O, { id: "9wz6Yl", values: { connectorName: n3 } }) }, e11);
    }) }), (0, t.jsx)(i.f, { children: "connecting" === _2.kind ? (0, t.jsx)(ez.f, { size: "xs", variant: "ghost", onClick: N2, "data-testid": "mcp-welcome-cancel-connect", children: (0, t.jsx)(s.O, { id: "dEgA5A" }) }) : (0, t.jsx)(eP.f, { ref: T2, as: "button", type: "button", fontSize: "xs", fontWeight: "medium", color: O2, onClick: P2, "data-testid": "mcp-welcome-more-sources", children: (0, t.jsx)(s.O, { id: "jWhX-3" }) }) })] }), (0, t.jsx)(eq.f, { isOpen: z2.isOpen, onClose: z2.onClose, finalFocusRef: T2 })] });
  };
  e.s(["f", 0, e1], 173252);
  let e2 = () => {
  }, e4 = () => {
    let e10 = (0, eA.g)(e_.m);
    return e10 ? (0, t.jsx)(e1, { hostName: "Claude", workspaceId: e10, providers: [...e$], onConnectStart: e2, onConnectEnd: e2, onConnected: e2, onPickerOpen: e2, onDismiss: e2 }) : null;
  }, e5 = () => {
    let { openUpsellModal: e10 } = (0, eW.l)();
    return { ...e8, cta: { label: "Upgrade", onClick: () => e10({ creditWarningLevel: "none", targetFeature: "unlimited_credits", segmentEvent: eI.o.GAMMA_UPSELL_CALLOUT_AI_GENERATE_LONGER, upsellLocation: "insufficientCredits" }) } };
  }, e8 = { level: "low", isBlocking: false, title: "You\u2019re running low on credits (sample)", subtitle: "Upgrade or add more credits to keep going.", showSubtitleInCompactView: false, status: "warning", cta: { label: "Upgrade", onClick: e2 }, upsellType: "upgrade", onDismiss: e2 }, e3 = { kind: "offer", amount: 100, claimStatus: null, onClaim: e2 };
  e.s(["N", 0, e3, "M", 0, () => {
    let { openUpsellModal: e10 } = (0, eW.l)();
    return (0, t.jsx)(j.v, { attached: true, status: "warning", title: "Upgrade for more cards", subtitle: "Created 10 of 40 slides. Upgrade to finish this gamma. (sample)", cta: "Upgrade", onClick: () => e10({ targetFeature: null, segmentEvent: eI.o.GAMMA_UPSELL_CALLOUT_AI_GENERATE_LONGER, upsellLocation: "aiGenerateLonger", cardCount: 40 }), upsell: true, onDismiss: e2 });
  }, "f", 0, e4, "n", 0, () => {
    let { openUpsellModal: e10 } = (0, eW.l)();
    return (0, t.jsx)(j.v, { status: "neutral", title: "Search your media library with Plus (sample)", subtitle: "Upgrade to find and reuse your saved images, or upload an image to this chat.", cta: "Upgrade to Plus", onClick: () => e10({ targetFeature: null, targetProduct: eR.PRODUCT_KEY_PLUS, segmentEvent: eI.o.GAMMA_UPSELL_CALLOUT_MEDIA_SEARCH, upsellLocation: "mediaSearch" }), upsell: true, onDismiss: e2 });
  }, "t", 0, () => {
    let e10 = !!(0, eD.U)();
    return (0, t.jsx)(i.f, { mx: +!e10, flexShrink: 0, children: (0, t.jsx)(j.v, { attached: true, status: "error", title: "The agent stopped unexpectedly (sample)", subtitle: "Resume to pick up where you left off", actions: [{ cta: "Resume", onClick: e2 }] }) });
  }, "D", 0, e5], 14506);
  var e6 = e.i(594387), e9 = e.i(267153), e7 = e.i(177380), te = e.i(180493);
  let tt = (0, v.createContext)(true), ti = () => (0, v.useContext)(tt);
  e.s(["R", 0, tt, "k", 0, ti], 520763);
  var tn = e.i(611489), tr = e.i(620020);
  let ts = () => {
    let e10 = (0, e6.H)((e11) => e11.selectedId);
    return e10 ? (0, t.jsx)(to, { harnessSessionId: e10 }) : null;
  }, to = ({ harnessSessionId: e10 }) => {
    let i2 = (0, tr.f)(), n2 = async () => {
      try {
        await (0, eb.u)(e10);
      } catch (e11) {
        i2({ title: "Could not download the transcript", description: e11 instanceof Error ? e11.message : String(e11), status: "error", position: "top", duration: 5e3, isClosable: true });
      }
    };
    return (0, t.jsx)(b.f, { placement: "top", label: "[EMPLOYEE ONLY] Download session transcript", children: (0, t.jsx)(c.f, { "aria-label": "Download session transcript", icon: (0, t.jsx)(g.f, { icon: m.zP, fixedWidth: true }), size: "xs", variant: "ghost", color: "orange.600", onClick: () => void n2() }) });
  };
  var ta = e.i(664630), tl = e.i(452162), td = e.i(124896), tc = e.i(299775);
  let tu = (0, td.$)()((0, tc.V)((e10) => ({ dismissed: false, dismiss: () => {
    try {
      e10({ dismissed: true });
    } catch {
    }
  } }), { name: "generationNotificationsOptIn", storage: (0, tc.j)(() => sessionStorage), partialize: ({ dismissed: e10 }) => ({ dismissed: e10 }) }));
  var tf = e.i(708848), tp = e.i(892845);
  let tm = /* @__PURE__ */ new Set(), th = ({ client: e10, sessionId: n2, hidden: r2 }) => {
    let a2 = (0, E.S)("generationNotifications"), { panes: l2 } = (0, tp.P)(e10, n2, ["panes"]), { permission: d2, requesting: c2, requestPermission: u2 } = (0, ta.T)(), { dismissed: f2, dismiss: p2 } = (() => {
      let { dismissed: e11, dismiss: t10 } = tu();
      return { dismissed: e11, dismiss: t10 };
    })(), h2 = (0, tf.L)(e10, n2, ["messages"])?.messages, g2 = (0, v.useMemo)(() => !!h2 && (0, tl.f)(h2).has("deck"), [h2]), x2 = (0, eO.p)("notificationOptIn");
    if (!(!r2 && "hide" !== x2 && ("show" === x2 || a2 && !f2 && !g2 && "default" === d2 && l2.some((e11) => e11.tabs.length > 0)))) return null;
    let b2 = async () => {
      let t10 = (0, eu.W)(e10, n2);
      try {
        let e11 = await u2();
        "granted" === e11 && (0, R.s)(t10), "denied" === e11 && (0, R.j)(t10);
      } catch {
      }
    };
    return (0, t.jsx)(i.f, { mx: 1, flexShrink: 0, children: (0, t.jsx)(j.v, { status: "neutral", attached: true, icon: m.h8, onSeen: () => {
      tm.has(n2) || (tm.add(n2), (0, R.d)((0, eu.W)(e10, n2)));
    }, title: (0, t.jsx)(s.O, { id: "Y8lM_V" }), actions: [{ cta: o.X._({ id: "9lsqPD" }), onClick: b2, isDisabled: c2 }], onDismiss: () => {
      p2(), (0, R.r)((0, eu.W)(e10, n2));
    } }) });
  };
  var tg = e.i(865080), tx = e.i(498817), tb = e.i(198311);
  let tv = { type: "spring", stiffness: 380, damping: 32 }, tj = { duration: 0.22, ease: [0.4, 0, 0.2, 1] }, tk = ({ slots: e10 }) => {
    let [n2, r2] = (0, v.useState)({}), [s2, a2] = (0, v.useState)(/* @__PURE__ */ new Set()), [l2, d2] = (0, v.useState)(false), [c2, u2] = (0, v.useState)(false), [f2, p2] = (0, v.useState)(false), [m2, h2] = (0, v.useState)(null), g2 = (0, v.useRef)(null), x2 = [...e10.filter(({ key: e11 }) => n2[e11] && !s2.has(e11)).map(({ key: e11, importance: t10 }) => ({ key: e11, importance: n2[e11].importance ?? t10 }))].sort((e11, t10) => eD.$.indexOf(e11.importance) - eD.$.indexOf(t10.importance)).map(({ key: e11 }) => e11), b2 = x2.length, j2 = l2 && b2 > 1, k2 = () => {
      p2(j2), d2(!j2);
    };
    (0, tg.f)({ ref: g2, handler: () => d2(false) }), (0, v.useEffect)(() => {
      b2 < 2 && d2(false);
    }, [b2]);
    let w2 = (0, v.useCallback)((e11, t10) => (r2((i2) => ({ ...i2, [e11]: t10 })), () => {
      r2(({ [e11]: t11, ...i2 }) => i2), a2((t11) => {
        if (!t11.has(e11)) return t11;
        let i2 = new Set(t11);
        return i2.delete(e11), i2;
      });
    }), []), y2 = (0, v.useCallback)((e11) => a2((t10) => new Set(t10).add(e11)), []), [S2, ...C2] = x2, E2 = C2.slice(0, 2), O2 = b2 > 1 && !j2, R2 = c2 && O2;
    return (0, t.jsxs)(i.f, { ref: g2, mx: 1, mb: 3 * (b2 > 0), position: "relative", zIndex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", flexShrink: 0, h: b2 > 1 && null !== m2 ? `${m2 + 8 * E2.length}px` : void 0, cursor: b2 > 1 ? "pointer" : void 0, onMouseEnter: () => u2(true), onMouseLeave: () => {
      u2(false), p2(false);
    }, onFocus: () => u2(true), onBlur: (e11) => {
      e11.currentTarget.contains(e11.relatedTarget) || u2(false);
    }, onClick: (e11) => {
      b2 < 2 || e11.target.closest("button, a, [data-alert-fan-primary]") || k2();
    }, children: [(0, t.jsx)(i.f, { order: -e10.length - 1, h: 0, flexShrink: 0, position: "relative", children: (0, t.jsx)(tx.f, { mode: "wait", children: c2 && b2 > 1 && (0, t.jsx)(tb.f.div, { initial: { opacity: 0, y: 4 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 4, transition: { duration: 0.1 * !j2 } }, transition: { ...tj, delay: f2 && !j2 ? 0.2 : 0 }, style: { position: "absolute", top: -12, insetInlineStart: 0, insetInlineEnd: 0, display: "flex", justifyContent: "center", pointerEvents: "none", zIndex: 2 }, children: (0, t.jsx)(ez.f, { size: "xs", variant: "plain", borderRadius: "full", pointerEvents: "auto", onClick: k2, children: j2 ? o.X._({ id: "6lGV3K" }) : o.X._({ id: "fMPkxb" }) }) }, j2 ? "fold" : "view-all") }) }), e10.map((e11) => {
      let i2 = x2.indexOf(e11.key), r3 = C2.length - i2;
      return (0, t.jsx)(tw, { slotKey: e11.key, role: 0 === i2 ? "front" : i2 > 0 && j2 ? "fanned" : i2 > 0 ? "folded" : "absent", index: i2, fromFront: r3, report: w2, dismiss: y2, onFrontHeight: h2, frontProps: e11.key === S2 ? { behind: E2, reported: n2, expanded: j2, lifted: R2 } : void 0, children: e11.node }, e11.key);
    })] });
  }, tw = ({ slotKey: e10, role: n2, index: r2, fromFront: s2, report: o2, dismiss: a2, onFrontHeight: l2, frontProps: d2, children: c2 }) => {
    let u2 = (0, v.useMemo)(() => ({ report: (t10, i2) => o2(e10, { status: t10, importance: i2 }), dismiss: () => a2(e10) }), [o2, a2, e10]), f2 = "front" === n2 || "fanned" === n2, p2 = (0, v.useMemo)(() => ({ ...u2, seen: f2 }), [u2, f2]), m2 = d2?.behind ?? [], h2 = d2?.expanded ?? false, g2 = d2?.lifted ?? false, x2 = (0, v.useRef)(n2), b2 = "folded" === x2.current && "front" === n2;
    (0, v.useEffect)(() => {
      x2.current = n2;
    }, [n2]);
    let j2 = (0, v.useRef)(null), k2 = "front" === n2;
    return (0, v.useLayoutEffect)(() => {
      let e11 = j2.current;
      if (!k2 || !e11) return;
      let t10 = () => {
        e11.offsetHeight > 0 && l2(e11.offsetHeight);
      };
      if (t10(), "u" < typeof ResizeObserver) return;
      let i2 = new ResizeObserver(t10);
      return i2.observe(e11), () => i2.disconnect();
    }, [k2, l2]), (0, t.jsx)(eD.W, { value: p2, children: (0, t.jsxs)(tb.f.div, { layout: true, initial: false, animate: n2, variants: { front: { display: "block", opacity: 1, y: 0, scale: 1, paddingTop: h2 ? 0 : 8 * m2.length, transition: b2 ? { duration: 0 } : tv }, fanned: { display: "block", opacity: 1, y: 0, scale: 1, paddingTop: 0, transition: { ...tv, delay: 0.04 * s2 } }, folded: { opacity: 0, y: 24 + 12 * s2, scale: 0.94, transition: { duration: 0.15 }, transitionEnd: { display: "none" } }, absent: { display: "none", opacity: 1, y: 0, scale: 1, transition: { duration: 0 } } }, style: { position: "relative", flexShrink: 0, paddingBottom: 8 * (r2 > 0), order: r2 > 0 ? -r2 : 0, transformOrigin: "front" === n2 ? void 0 : "bottom center" }, children: [m2.map((e11, t10) => ({ id: e11, depth: t10 + 1 })).reverse().map(({ id: e11, depth: i2 }) => (0, t.jsx)(tb.f.div, { initial: false, animate: { opacity: h2 ? 0 : (g2 ? 1.15 : 1) - 0.25 * i2, y: h2 ? 0 : -(8 * i2) - 10 * !!g2, scale: h2 ? 1 : 1 - 0.05 * i2 }, transition: h2 ? tv : tj, "aria-hidden": true, style: { position: "absolute", insetInlineStart: 0, insetInlineEnd: 0, top: 8 * m2.length, bottom: 0, overflow: "hidden", borderRadius: 12, pointerEvents: h2 ? "none" : "auto", transformOrigin: "top center" }, children: (0, t.jsx)(ty, { status: d2?.reported[e11]?.status ?? "neutral" }) }, e11)), (0, t.jsx)(tb.f.div, { ref: j2, initial: false, animate: { y: g2 ? -2 : 0 }, transition: tj, style: { position: "relative" }, children: (0, t.jsx)(i.f, { mx: 1, children: c2 }) })] }) });
  }, ty = ({ status: e10 }) => {
    let n2 = (0, K.W)("light", "dark"), r2 = (0, j.V)(e10, n2);
    return (0, t.jsx)(i.f, { mx: 1, h: "100%", borderRadius: "xl", borderWidth: "1px", borderColor: r2.border, bg: r2.bg, bgGradient: r2.bgGradient });
  };
  e.s(["f", 0, tk], 836500);
  var tS = e.i(599722), tC = e.i(858498), tE = e.i(707065), tO = e.i(462678), tR = e.i(457947);
  let tD = { day: "linear-gradient(300deg, var(--chakra-colors-white) 0%, var(--chakra-colors-deepocean-50) 100%)", sunset: "linear-gradient(180deg, var(--chakra-colors-periwinkle-200) 0%, var(--chakra-colors-flamingo-200) 55%, var(--chakra-colors-calamity-200) 100%)", night: "linear-gradient(180deg, #112446 -7.67%, #1B2C63 24.05%, #2E4192 43.3%, #558ED9 114.28%)" };
  function tW(e10) {
    let [t10, i2] = (0, v.useState)("day");
    return (0, v.useEffect)(() => {
      if (!e10) return;
      let t11 = "localhost" === window.location.hostname ? new URLSearchParams(window.location.search).get("quickEditSky") : null, n2 = () => {
        var e11;
        return i2("day" === t11 || "sunset" === t11 || "night" === t11 ? t11 : (e11 = (/* @__PURE__ */ new Date()).getHours()) >= 6 && e11 < 16 ? "day" : e11 >= 16 && e11 < 20 ? "sunset" : "night");
      };
      n2();
      let r2 = window.setInterval(n2, 6e4);
      return window.addEventListener("focus", n2), document.addEventListener("visibilitychange", n2), () => {
        window.clearInterval(r2), window.removeEventListener("focus", n2), document.removeEventListener("visibilitychange", n2);
      };
    }, [e10]), t10;
  }
  e.s(["Z", 0, tD, "F", 0, tW], 136683);
  let tA = tE.q`
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(32px, -6px); }
`, tI = tE.q`
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-38px, 7px); }
`;
  function t_({ period: e10 }) {
    let n2 = (0, tR.f)();
    return (0, t.jsx)(i.f, { position: "absolute", inset: 0, borderTopRadius: "2xl", overflow: "hidden", pointerEvents: "none", "aria-hidden": "true", children: (0, t.jsx)(tx.f, { initial: false, children: (0, t.jsxs)(tb.f.div, { style: { position: "absolute", inset: 0 }, initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.8 * !n2 }, children: [(0, t.jsx)(i.f, { position: "absolute", inset: 0, bg: tD[e10] }), ("sunset" === e10 || "day" === e10) && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(i.f, { as: "img", src: "day" === e10 ? "/images/rebrand/clouds2.png" : "https://static.gamma.app/images/homepage/cleaned-clouds-2.png", alt: "", draggable: false, position: "absolute", insetStart: "-12%", bottom: "-15%", w: "80%", h: "115%", objectFit: "contain", opacity: "day" === e10 ? 0.22 : 0.25, animation: n2 ? "none" : `${tA} 20s ease-in-out infinite` }), (0, t.jsx)(i.f, { as: "img", src: "day" === e10 ? "/images/rebrand/clouds1.png" : "https://static.gamma.app/images/homepage/cleaned-clouds-1.png", alt: "", draggable: false, position: "absolute", insetEnd: "-12%", bottom: "-25%", w: "85%", h: "125%", objectFit: "contain", opacity: 0.18, animation: n2 ? "none" : `${tI} 26s ease-in-out infinite` })] }), "night" === e10 && (n2 ? (0, t.jsx)(i.f, { position: "absolute", inset: 0, bgImage: "url(https://static.gamma.app/images/ui/nightsky-bg-0cbb9393.jpg)", bgSize: "cover", opacity: 0.35 }) : (0, t.jsx)(tO.f, { height: "100%", showShootingStars: false, sx: { pointerEvents: "none" } }))] }, e10) }) });
  }
  e.s(["f", 0, t_], 800685);
  var tF = e.i(911657);
  let tz = ({ onSubmit: e10, isStreaming: n2 = false, agentBusy: s2 = false, onStop: a2, allowAttach: l2 = true, disabled: W2 = false, sendDisabled: L2 = false, resume: M2 = false, sendDisabledReason: U2, requireText: G2 = false, placeholder: V2, focusOnMount: Y2 = false, sessionId: X2, feedbackSource: $2 = "agent-dashboard", feedbackDocId: H2, richInput: K2 = false, queue: Q2, creditWarning: J2 = null, prefill: Z2, attachRequest: ee2, onAttachRequestHandled: et2, onStagedRefsChange: ei2, deepResearch: eo2, client: ea2, hintsPrewarm: el2, onPrepareResume: ec2, onboardingAttachTip: em2, hostNoticeBlocked: eh2 = false, alerts: eg2 = [] }) => {
    let ex2 = V2 ?? o.X._({ id: "ZwN1PL" }), eb2 = (0, tf.F)(ea2, X2, (e11) => e11?.capabilities?.includes(x.f) ?? false), [ev2, ej2] = (0, v.useState)(false), ek2 = (0, q.G)(), ew2 = (0, v.useRef)(null), ey2 = (0, v.useRef)(null), eS2 = { surface: "session", harnessSessionId: X2 }, eR2 = (e11) => (0, O.g)({ ...eS2, ...e11 }), eD2 = (e11) => (0, O.H)({ ...eS2, ...e11 }), eW2 = (0, er.b)(), [eA2] = (0, v.useState)(() => {
      let e11 = eW2?.composerDraft;
      return e11 && (!X2 || e11.handoff) ? e11 : null;
    }), eI2 = (0, eE.f)({ initialStaged: eA2?.attachments, allowAttach: l2, disabled: W2, client: ea2, sessionId: X2 }), { staged: e_2, setStaged: eF2, uploadError: ez2, addFiles: eT2, removeStaged: eP2, onTextareaPaste: eL2, stagePastedText: eM2, handleClipboard: eN2 } = eI2, { onBrowse: eq2, onViewAttachment: eB2, attachBrowserModal: eU2 } = ef({ staged: e_2, setStaged: eF2, client: ea2, sessionId: X2 }), eG2 = { surface: "sessionAttachMenu", harnessSessionId: X2 }, eV2 = { surface: "attachmentCard", harnessSessionId: X2 }, eY2 = (0, er.R)(), eX2 = (0, e7.J)(), e$2 = eX2 && !eX2.isVideo ? eX2.path : void 0, eH2 = (0, E.S)("quickEditLayoutDrawer") ? eY2?.cardId : void 0, [eK2, eQ2] = (0, I.j)("agentSidecarSuggestions", true), eJ2 = (0, E.S)("agentQuickEdits"), eZ2 = (0, tC.a)(eY2?.available ? eY2.nodeType ?? (eY2.active ? void 0 : tS.v) : e$2 ? tS.P : void 0, { backgroundImage: eY2?.backgroundImage, imaginePath: e$2, layoutDrawer: !!eH2, surface: "chat", autoShow: eK2, busy: W2 || n2 || s2, contextKey: eY2?.available ? [eY2.active ? "target" : "selection", eY2.selectionKey ?? eY2.cardId ?? "", eY2.nodeType ?? tS.v].join(":") : e$2 ?? "none" });
    (0, tC.B)(eZ2.open && eZ2.available, eZ2.actions, (e11) => (0, R.N)({ ...(0, eu.W)(ea2, X2), surface: "chat", quickEdits: e11 }));
    let e02 = tW(eZ2.open && eZ2.available), e12 = tD[e02], e22 = "night" === e02 ? "sky.700" : "deepocean.100", e82 = N(), tt2 = e82?.onSent, tr2 = (0, v.useCallback)(async (...t10) => {
      await e10(...t10), tt2?.();
    }, [tt2, e10]), to2 = (0, v.useMemo)(() => Q2 && tt2 ? { ...Q2, enqueue: (...e11) => {
      Q2.enqueue(...e11), tt2();
    } } : Q2, [tt2, Q2]), { richRef: ta2, selectedSkills: tl2, setSelectedSkills: td2, addSelectedSkill: tc2, input: tu2, setInput: tp2, writeInput: tm2, submitting: tg2, canSend: tx2, canQuickEdit: tb2, showStop: tv2, moveStagedTextToInput: tj2, send: tw2, abortRun: ty2, prepareResume: tE2 } = eC({ initialInput: eA2?.text, initialSelectedSkills: eA2?.selectedSkills, draftCarry: eW2, onSubmit: tr2, isStreaming: n2, onStop: a2, disabled: W2, sendDisabled: L2 || !!e82?.node && !!e82.sendDisabled, resume: M2, requireText: G2, files: eI2, queue: to2, creditWarning: J2, client: ea2, sessionId: X2, hintsPrewarm: el2, onPrepareResume: ec2 }), tO2 = (0, v.useRef)(null);
    tO2.current = { getScrollEl: () => K2 ? ta2.current?.getScrollEl() ?? null : ey2.current };
    let tR2 = (0, C.f)({ enabled: true, surface: "agent_chat", getText: () => tu2, onTranscript: tm2, getScrollEl: (0, v.useCallback)(() => K2 ? ta2.current?.getScrollEl() ?? null : ey2.current, [K2, ta2]) }), { listening: tA2, stop: tI2, cancel: tz2 } = tR2, tT2 = () => {
      tI2("composer_submit", true), tw2();
    }, tP2 = () => {
      tI2("run_stop", true), ty2();
    };
    (0, v.useEffect)(() => eW2?.on("abort", tP2));
    let { currentWorkspace: tL2 } = (0, A.G)(), { selectSkill: tM2 } = (0, D.f)({ workspaceId: tL2?.id ?? "", inputRef: ta2, addSelectedSkill: tc2, allowSelection: !X2 || eb2 }), tN2 = (0, E.S)("agentSelectArea") && eY2?.available && eY2.active, tq2 = (0, e9.f)(), tB2 = (0, e9.f)({ allowPartnerWorkspaces: true }), { isOpen: tU2, onOpen: tG2, onClose: tV2 } = (0, p.f)(), tY2 = () => {
      W2 || tA2 || (K2 ? ta2.current?.focus() : ey2.current?.focus());
    };
    (0, v.useEffect)(() => {
      Y2 && !K2 && ey2.current?.focus();
    }, [Y2, K2]);
    let [tX2, t$2] = (0, v.useState)(false), tH2 = (0, v.useCallback)(() => t$2(true), []), tK2 = (0, e6.L)(), tQ2 = (0, v.useRef)(0);
    (0, v.useEffect)(() => {
      if (!Z2 || Z2.nonce === tQ2.current || K2 && !tX2) return;
      tQ2.current = Z2.nonce, tK2?.consumeComposerPrefill(Z2.nonce), !X2 && eW2 && (eW2.composerDraft = { text: Z2.text, handoff: true, sticky: true });
      let { text: e11, selection: t10 } = Z2;
      K2 ? t10 ? ta2.current?.setTextSelecting(e11, t10) : (ta2.current?.setText(e11), ta2.current?.focus()) : (tp2(e11), ey2.current?.focus());
    }, [tK2, Z2, K2, tX2, ta2, X2, tp2, eW2]);
    let tJ2 = (0, v.useRef)(0);
    (0, v.useEffect)(() => {
      if (!ee2 || ee2.nonce === tJ2.current || (tJ2.current = ee2.nonce, et2?.(ee2.nonce), !l2 || W2)) return;
      let e11 = new Set(e_2.map(ed.w)), t10 = ee2.attachments.filter((t11) => {
        let i2 = (0, ed.w)(t11);
        return null === i2 || !e11.has(i2);
      });
      if (0 !== t10.length) for (let e13 of (eF2([...e_2, ...t10]), t10)) "gamma" === e13.kind && (0, R.h)({ ...(0, eu.W)(ea2, X2), kind: "gamma", surface: ee2.surface });
    }, [ee2, et2, l2, W2, e_2, eF2, ea2, X2]);
    let tZ2 = e_2.map(ed.w).filter((e11) => null !== e11).join("\n");
    (0, v.useEffect)(() => {
      if (ei2) return ei2(tZ2 ? tZ2.split("\n") : []), () => ei2([]);
    }, [tZ2]);
    let t02 = (0, ep.f)(), t12 = (0, tF.f)(), t22 = (e11) => "Enter" !== e11.key || e11.shiftKey ? "Escape" === e11.key && !!tv2 && !!Q2 && (e11.preventDefault(), tP2(), true) : (e11.preventDefault(), tT2(), true), t42 = U2 ?? (e82?.node && e82.sendDisabled ? e82.sendDisabledReason : void 0), t52 = (0, S.f)(J2, "credits.gamma5Chat"), t82 = (0, eO.p)("creditWarning"), t32 = e5(), t62 = "hide" === t82 ? null : "show" === t82 ? J2 ?? t32 : J2, t92 = (0, eO.p)("outOfCreditsBonus"), t72 = "hide" === t92 ? null : "show" === t92 && t52?.kind !== "offer" ? e3 : t52, ie2 = (0, eO.p)("hostNotice"), it2 = "hide" === ie2 ? null : "show" !== ie2 || e82?.node ? e82?.node : (0, t.jsx)(e4, {}), ii2 = (0, E.S)("agentDetachedAlerts"), ir2 = ti() && !eh2 && !t72 && !t62, is2 = e82?.onSlotChange;
    (0, v.useEffect)(() => {
      if (is2) return is2(ir2), () => is2(false);
    }, [is2, ir2]);
    let io2 = (0, t.jsx)(k.Y, { dictation: tR2, isDisabled: W2, size: ek2 }), ia2 = (0, t.jsx)(P.o, { disabled: !tv2 && (!tx2 || tg2), children: (0, t.jsx)(b.f, { px: 2.5, py: 1, openDelay: 0, label: t42 ?? (tv2 ? o.X._({ id: "ygCKqB" }) : o.X._({ id: "JlFcis" })), placement: "top", isDisabled: !!t42 && n2, children: (0, t.jsx)(c.f, { size: ek2, variant: "solid", isRound: true, "aria-label": tv2 ? o.X._({ id: "ygCKqB" }) : o.X._({ id: "JlFcis" }), icon: (0, t.jsx)(g.f, { icon: tv2 ? h.Qy : h.F_ }), ...t12, isLoading: !n2 && tg2, isDisabled: !tv2 && !tx2, onClick: () => tv2 ? tP2() : tT2() }) }) });
    return (0, t.jsxs)(i.f, { display: "contents", sx: { "--composer-attached-radius": `${(0, q.F)(ek2)}px` }, children: [ii2 ? (0, t.jsx)(tk, { slots: [...eg2, (0, eO.e)("notificationOptIn", ea2 && X2 && (0, t.jsx)(th, { client: ea2, sessionId: X2, hidden: !!t62 || !!t72 })), (0, eO.e)("hostNotice", (ir2 || e82?.holdSlot) && it2), (0, eO.e)("outOfCreditsBonus", t72 && (0, t.jsx)(y.f, { banner: t72 })), (0, eO.e)("creditWarning", !t72 && t62 && (0, t.jsx)(j.v, { status: t62.status, importance: t62.isBlocking ? "blocking" : void 0, title: t62.title, subtitle: t62.showSubtitleInCompactView ? t62.subtitle : void 0, ...(0, w._)(t62.cta), upsell: (0, w.Y)(t62), onDismiss: t62.onDismiss, dismissible: !t62.isBlocking, onSeen: t62.trackShown }))] }) : (0, t.jsxs)(t.Fragment, { children: [ea2 && X2 && (0, t.jsx)(th, { client: ea2, sessionId: X2, hidden: !!t62 || !!t72 }), (ir2 || e82?.holdSlot) && it2, (t72 || t62) && (0, t.jsx)(i.f, { mx: 1, flexShrink: 0, children: t72 ? (0, t.jsx)(y.f, { banner: t72, attached: true }) : t62 && (0, t.jsx)(j.v, { attached: true, status: t62.status, title: t62.title, subtitle: t62.showSubtitleInCompactView ? t62.subtitle : void 0, ...(0, w._)(t62.cta), onDismiss: t62.onDismiss }) })] }), (0, t.jsxs)(i.f, { mx: 1, flexShrink: 0, minW: 0, borderRadius: "2xl", children: [(0, t.jsx)(i.f, { borderTopRadius: "2xl", position: "relative", _after: eZ2.open && eZ2.available ? { content: '""', position: "absolute", top: "100%", insetInline: 0, height: "var(--composer-attached-radius)", bg: "night" === e02 ? "#4d7fcb" : "sunset" === e02 ? "calamity.200" : e12, borderInline: "1px solid", borderColor: e22, pointerEvents: "none" } : void 0, boxShadow: eZ2.open && eZ2.available && !ii2 ? "0px 83.8503px 33.5401px rgba(71, 123, 245, 0.01), 0px 47.5152px 28.8818px rgba(71, 123, 245, 0.05), 0px 21.4284px 21.4284px rgba(71, 123, 245, 0.09), 0px 5.59002px 11.18px rgba(71, 123, 245, 0.1)" : "none", transition: "box-shadow 0.2s ease", sx: { "@media (prefers-reduced-motion: reduce)": { transition: "none" } }, _dark: { boxShadow: eZ2.open && eZ2.available && !ii2 ? "0 4px 12px var(--chakra-colors-blackAlpha-400), 0 0 20px var(--chakra-colors-deepocean-900)" : "none" }, children: (0, t.jsx)(tC.P, { open: eZ2.open && eZ2.available, children: (0, t.jsxs)(d.f, { align: "start", spacing: 2, ...ii2 ? { ps: 4, pe: "15px", py: 2.5 } : { p: 2 }, borderTopRadius: "2xl", borderBottomRadius: 0, borderWidth: "1px", borderBottomWidth: 0, borderColor: e22, position: "relative", isolation: "isolate", "data-time-of-day": e02, sx: { "& > :not([aria-hidden])": { position: "relative" } }, role: "region", "aria-label": o.X._({ id: "YQbNPp" }), children: [(0, t.jsx)(t_, { period: e02 }), (0, t.jsx)(i.f, { flex: 1, minW: 0, children: (0, t.jsx)(tC.U, { outlined: true, edits: eZ2, disabled: !tb2 || tA2, onSelect: (e11) => {
      let t10 = !!eH2 && "visual" === e11.id;
      (0, R.P)({ ...(0, eu.W)(ea2, X2), surface: "chat", quickEdits: eZ2.actions.map(({ id: e13 }) => e13), quickEdit: e11.id, result: t10 ? "openedLayoutDrawer" : "sent" }), eZ2.setOpen(false), eH2 && "visual" === e11.id ? eW2?.openLayoutDrawer(eH2) : tw2(e11);
    } }) }), (0, t.jsx)(c.f, { size: "xs", variant: "plain", isRound: true, "aria-label": o.X._({ id: "ybiLYr" }), ...ii2 ? { boxShadow: "none", boxSize: "22px", minW: "22px" } : { color: "deepocean.900", bg: "white" }, icon: (0, t.jsx)(g.f, { icon: m.gP }), onClick: () => {
      (0, R.L)({ ...(0, eu.W)(ea2, X2), surface: "chat", quickEdits: eZ2.actions.map((e11) => e11.id) }), eZ2.setOpen(false);
    } })] }) }) }), (0, t.jsxs)(q.Y, { borderRadius: (0, q.F)(ek2), disabled: W2 || tA2, dragging: ev2, hasText: !!tu2.trim(), inputRef: tO2, chrome: t02, onFocusInput: tY2, surfaceProps: { onDragOver: (e11) => {
      !W2 && l2 && e11.dataTransfer.types.includes("Files") && (e11.preventDefault(), ej2(true));
    }, onDragLeave: () => ej2(false), onDrop: (e11) => {
      !W2 && l2 && e11.dataTransfer.types.includes("Files") && (e11.preventDefault(), ej2(false), eT2(Array.from(e11.dataTransfer.files), "drop"));
    } }, input: (0, t.jsxs)(f.f, { align: "stretch", spacing: 1, onInputCapture: tE2, children: [(0, t.jsx)(es, {}), K2 ? (0, t.jsx)(i.f, { minH: tN2 ? 14 : void 0, children: (0, t.jsx)(B.f, { selectedSkills: tl2, onSelectedSkillsChange: td2, allowSkillSelection: !X2 || eb2, ref: ta2, onReady: tH2, initialContent: eA2?.text, fontSize: "md", placeholder: ex2, autofocus: Y2, disabled: W2 || tA2, onKeyDown: t22, onChange: tp2, onPasteFiles: l2 && !W2 ? eN2 : void 0, onStructuredPaste: eR2, onLongPaste: eD2 }) }) : (0, t.jsx)(u.f, { ref: ey2, variant: "unstyled", placeholder: ex2, fontSize: "md", rows: tN2 ? 4 : 2, resize: "none", isDisabled: W2, isReadOnly: tA2, value: tu2, onChange: (e11) => tp2(e11.target.value), onPaste: (e11) => {
      let t10 = (0, z.h)(e11.clipboardData);
      t10 && !tA2 && eR2(t10);
      let i2 = tA2 ? null : (0, z.H)(e11.clipboardData), n3 = l2 && !W2 && eM2(e11.clipboardData);
      if (i2 && eD2({ ...i2, pastedText: n3 }), l2 && !W2) {
        if (n3) return void e11.preventDefault();
        eL2(e11);
      }
    }, onKeyDown: t22 })] }), leadingControls: (0, t.jsxs)(t.Fragment, { children: [tA2 ? (0, t.jsx)(k.F, { size: ek2, onClick: tz2 }) : l2 && (0, t.jsx)(en, { tip: em2, children: (0, t.jsx)(F.f, { workspaceId: tL2?.id, isDisabled: W2, size: ek2, loggingContext: eS2, onUploadClick: () => ew2.current?.click(), onAddTemplate: () => eq2({ loggingContext: eG2, corpus: "template" }), onAddGamma: () => eq2({ loggingContext: eG2, corpus: "gamma" }), onTriggerClick: em2?.onAction, onSelectSkill: K2 && (!X2 || eb2) ? (e11) => void tM2(e11) : void 0, deepResearch: eo2, suggestions: eJ2 ? { enabled: eK2, onToggle: (e11) => {
      eQ2(e11), eZ2.setOpen(e11);
    } } : void 0 }) }), (X2 || H2) && tB2 || X2 && tq2 ? (0, t.jsxs)(d.f, { spacing: 0, flexShrink: 0, children: [(X2 || H2) && tB2 && (0, t.jsx)(b.f, { label: "[EMPLOYEE ONLY] Feedback and bugs", placement: "top", children: (0, t.jsx)(c.f, { size: "xs", variant: "ghost", "aria-label": "Report a bug or share feedback", color: "orange.600", icon: (0, t.jsx)(g.f, { icon: h.iZ }), onClick: tG2 }) }), X2 && tq2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(tn.f, {}), (0, t.jsx)(ts, {})] })] }) : null] }), actions: (0, t.jsxs)(t.Fragment, { children: [io2, ia2] }), children: [e_2.length > 0 && (0, t.jsx)(i.f, { pb: 2, onMouseDown: (e11) => {
      e11.target === e11.currentTarget && (e11.preventDefault(), tY2());
    }, children: (0, t.jsx)(T.f, { attachments: e_2, isDisabled: W2, onRemoveAttachment: eP2, onMoveToChat: tj2, onMouseDownOnEmptySpace: tY2, onViewAttachment: (e11) => eB2({ loggingContext: eV2, attachment: e11 }) }) }), ez2 && (0, t.jsx)(r.f, { "data-composer-selectable": "", fontSize: "xs", color: "red.500", mb: 1, children: ez2 }), l2 && (0, t.jsx)("input", { ref: ew2, type: "file", multiple: true, hidden: true, disabled: W2, accept: _.R, onChange: (e11) => {
      eT2(Array.from(e11.target.files ?? []), "picker"), e11.target.value = "";
    } })] })] }), tB2 && (0, t.jsx)(te.AgentFeedbackModal, { isOpen: tU2, onClose: tV2, source: $2, sessionId: X2 ?? void 0, docId: H2 }), l2 && eU2] });
  };
  e.s(["f", 0, tz], 687415);
  var tT = e.i(755518), tP = e.i(13929), tL = e.i(589123), tM = e.i(229478), tN = e.i(201313), tq = e.i(371691), tB = e.i(895243);
  let tU = ({ line: e10 }) => (0, t.jsx)(tL.f, { grow: true, animateOnMount: true, label: e10, px: l.C, pt: "13px", pb: 1 }), tG = ({ attachment: e10, size: i2, onOpenRef: n2 }) => {
    let [r2, s2] = "template" === e10.kind ? [e10.template, e10.template.templateRef] : [e10.gamma, e10.gamma.gammaRef], o2 = (0, tP.b)(s2), a2 = "resolved" === o2.source;
    return (0, t.jsx)(tN.m, { size: i2, title: a2 ? o2.title : r2.name, format: r2.format, thumbnailUrl: (a2 ? o2.thumbnailUrl : r2.thumbnailUrl) ?? void 0, isTemplate: "template" === e10.kind, onClick: n2 ? () => n2(s2) : void 0 });
  }, tV = ({ attachments: e10, onOpenRef: i2 }) => {
    let n2 = (0, tB.f)((0, ed.h)(e10)), r2 = (0, a.s)();
    return (0, t.jsx)(tM.n, { align: "end", children: e10.map((e11) => {
      if ("file" === e11.kind) {
        let { file: i3, id: s2 } = e11, o2 = (0, tT.g)(i3);
        return void 0 === o2 ? (0, t.jsx)(tM.F, { size: r2, name: i3.name, mimeType: i3.type, sizeBytes: i3.size, previewUrl: n2.get(i3) }, s2) : (0, t.jsx)(tq.f, { size: r2, text: o2, sizeBytes: i3.size }, s2);
      }
      return (0, t.jsx)(tG, { attachment: e11, size: r2, onOpenRef: i2 }, e11.id);
    }) });
  }, tY = ({ pending: e10, onOpenRef: i2 }) => (0, t.jsx)(tX, { content: e10.content.prompt, attachments: e10.content.attachments, selectedSkills: e10.content.selectedSkills, onOpenRef: i2 }), tX = ({ content: e10, attachments: i2, selectedSkills: n2, onOpenRef: r2 }) => (0, t.jsx)(a.W, { message: { content: e10 }, selectedSkills: n2, onOpenRef: r2, leadingAttachments: i2.length > 0 ? (0, t.jsx)(tV, { attachments: i2, onOpenRef: r2 }) : void 0 }), t$ = () => o.X._({ id: "O7rjNS" }), tH = async () => void 0;
  e.s(["V", 0, 672, "v", 0, ({ pending: e10 }) => (0, t.jsxs)(n.f, { direction: "column", h: "100%", w: "100%", minW: 0, ps: 3, pe: 0, pb: 4, children: [(0, t.jsx)(i.f, { flex: 1, minH: 32, minW: 0, overflowY: "auto", children: (0, t.jsxs)(i.f, { pt: 2, children: [(0, t.jsx)(tY, { pending: e10 }), (0, t.jsx)(tU, { line: e10.setupLine })] }) }), (0, t.jsx)(tz, { onSubmit: tH, disabled: true, sendDisabled: true, sendDisabledReason: t$(), sessionId: null, client: null, richInput: true })] }), "S", 0, tY, "i", 0, ({ rows: e10, onOpenRef: n2 }) => (0, t.jsx)(t.Fragment, { children: e10.map((e11) => (0, t.jsxs)(i.f, { children: [(0, t.jsx)(tX, { content: e11.content, attachments: e11.attachments, selectedSkills: e11.selectedSkills, onOpenRef: n2 }), ("failed" === e11.note || "unsent" === e11.note) && (0, t.jsx)(r.f, { as: "span", display: "block", textAlign: "end", fontSize: "xs", fontStyle: "italic", color: "failed" === e11.note ? "red.500" : "orange.500", px: l.C, pb: 1, role: "status", children: "failed" === e11.note ? (0, t.jsx)(s.O, { id: "FWFz62" }) : (0, t.jsx)(s.O, { id: "c1cdA7" }) })] }, e11.id)) }), "k", 0, tU, "H", 0, t$], 491243);
  var tK = e.i(583170), tQ = e.i(970346), tJ = e.i(402818), tZ = e.i(879913), t0 = e.i(342786);
  let t1 = (e10) => (0, t0.O)(e10) || void 0 === e10.preferredAnswer ? (0, t0.L)(e10) : { values: [e10.preferredAnswer], source: "picked" }, t2 = (e10, t10) => void 0 !== e10.answers[t10.id] ? e10.answers[t10.id]?.source === "deferred" ? e10.answers[t10.id] : (0, t0.f)(e10, t10) ?? e10.answers[t10.id] : t1(t10), t4 = (e10) => ({ ...e10, answers: (0, t0.z)(e10, t1) });
  var t5 = e.i(214445), t8 = e.i(470617), t3 = e.i(513107), t6 = e.i(526719), t9 = e.i(414389), t7 = e.i(401903), ie = e.i(484805), it = e.i(987680), ii = e.i(762035), ir = e.i(543285), is = e.i(538915), io = e.i(359713), ia = e.i(115346), il = e.i(114248);
  let id = { enter: { duration: 0 }, exit: { duration: 0 } }, ic = (e10) => "text" === e10.definition.kind || "number" === e10.definition.kind, iu = (e10, t10) => (0, ie.R)(e10.definition, t10, e10.allowEmpty) || (0, t0.q)(e10.definition) && 0 === (0, ie.x)(e10.definition, t10).values.length;
  function ip({ form: e10, sessionId: a2 = null, onAnswer: l2, onClear: c2, onSubmit: u2, readOnly: p2 = false, submitDisabled: h2 = false, embedded: x2 = false }) {
    let b2 = (function({ form: e11, onAnswer: t10, onClear: i2, onSubmit: n2 }) {
      let r2, s2, [o2, a3] = (0, v.useState)(null), [l3, d2] = (0, v.useState)({}), c3 = (0, it.G)(), u3 = (t11) => {
        let i3 = e11.schema.questions.find((e12) => e12.id === t11.questionId);
        return t11.formId === e11.id && void 0 !== i3 && t11.questionRevision === (0, t0.a)(i3) && t11.answerRevision === (0, t0.o)(e11.answers[i3.id]);
      }, f2 = { ...e11.answers };
      for (let { questionId: e12, answer: t11 } of Object.values(l3).filter(u3)) t11 ? f2[e12] = t11 : delete f2[e12];
      let p3 = t4({ ...e11, answers: f2 }), m2 = (0, t0.N)(p3).find((e12) => e12.id === o2?.id);
      (0, v.useEffect)(() => {
        o2 && !m2 && a3(null);
      }, [o2, m2]);
      let h3 = m2 && ic(m2) ? o2?.draft && u3(o2.draft) && o2.draft.questionId === m2.id ? o2.draft : (s2 = (r2 = t2(p3, m2)) && "deferred" !== r2.source ? (0, ie.S)(m2.definition, r2, m2.allowEmpty) : "number" === m2.definition.kind ? { kind: "number", selected: null, freeformText: "" } : { kind: "text", selected: [], freeformText: "" }, { formId: e11.id, questionId: m2.id, answerRevision: (0, t0.o)(e11.answers[m2.id]), questionRevision: (0, t0.a)(m2), draft: s2, initialValues: JSON.stringify((0, ie.x)(m2.definition, s2).values), touched: false }) : null, g2 = h3?.touched && m2 && ic(m2) && !iu(m2, h3.draft) ? m2.id : null, x3 = t4({ ...p3, answers: { ...p3.answers, ...m2 && ic(m2) && h3?.touched ? { [m2.id]: (0, ie.x)(m2.definition, h3.draft) } : {} } }), b3 = (0, t0.N)(x3), j3 = (n3, r3) => {
        d2((t11) => ({ ...t11, [n3.id]: { formId: e11.id, questionId: n3.id, answer: r3, answerRevision: (0, t0.o)(e11.answers[n3.id]), questionRevision: (0, t0.a)(n3) } })), r3 ? t10(n3.id, r3) : i2(n3.id);
      }, k3 = (e12, t11, i3 = false) => {
        if (!t11.touched && !i3 || !iu(e12, t11.draft)) return;
        let n3 = (0, ie.x)(e12.definition, t11.draft), r3 = JSON.stringify(n3.values), s3 = t2(p3, e12);
        if (r3 !== JSON.stringify(s3?.values) && (i3 || void 0 !== s3 || r3 !== t11.initialValues)) return j3(e12, n3), n3;
      }, w3 = () => m2 && ic(m2) && h3 ? k3(m2, h3) : void 0, y3 = (e12) => {
        o2 && h3 && a3({ ...o2, draft: { ...h3, draft: e12, touched: true } });
      };
      return { openId: m2?.id ?? null, activeDraft: h3, committedForm: p3, previewForm: x3, questions: b3, invalidId: g2, pending: c3, toggleQuestion: (e12) => {
        m2 && w3(), a3(m2?.id === e12 ? null : { id: e12 });
      }, changeDraft: y3, chooseOption: (e12) => {
        if (!h3 || !m2 || !ic(m2)) return;
        let { definition: t11 } = m2;
        if ("text" === t11.kind && "text" === h3.draft.kind) {
          let i3 = (0, ie.E)(t11, h3.draft, e12);
          if (!t11.multiple && (k3(m2, { ...h3, draft: i3, touched: true }, true), e12 !== ie.w)) return void a3(null);
          y3(i3);
        } else if ("number" === t11.kind && "number" === h3.draft.kind) {
          let t12 = (0, ie.f)(h3.draft, e12);
          k3(m2, { ...h3, draft: t12, touched: true }, true), a3(null);
        }
      }, focusFreeform: () => {
        m2?.definition.kind !== "text" || (0, t0.q)(m2.definition) || h3?.draft.kind !== "text" || h3.draft.selected.includes(ie.w) || y3((0, ie.E)(m2.definition, h3.draft, ie.w));
      }, finishEditing: () => {
        w3(), a3(null);
      }, continueForm: () => {
        let e12;
        if (null !== g2 || c3?.size) return;
        let t11 = w3(), i3 = t11 && m2 ? { ...x3, answers: { ...x3.answers, [m2.id]: t11 } } : x3, r3 = new Set(b3.map((e13) => e13.id)), s3 = (0, t0.N)(t4(i3)).find((e13) => !r3.has(e13.id));
        s3 ? a3({ id: s3.id }) : n2((e12 = t4(i3), Object.fromEntries((0, t0.N)(e12).map((t12) => [t12.id, e12.answers[t12.id]?.source === "deferred" ? e12.answers[t12.id] : (0, t0.f)(e12, t12) ?? { values: [], source: "deferred" }]))));
      }, recordAnswer: j3 };
    })({ form: e10, onAnswer: l2, onClear: c2, onSubmit: u2 }), j2 = (0, v.useId)(), k2 = (0, tZ.f)(), w2 = (0, K.W)("gray.200", "whiteAlpha.300"), y2 = (0, K.W)("white", "elevation.2"), S2 = (0, K.W)("gray.600", "gray.400"), C2 = (0, K.W)("gray.700", "gray.300"), E2 = (0, K.W)("gray.900", "gray.100"), O2 = (0, K.W)("gray.50", "whiteAlpha.50"), R2 = (0, t5.s)(), D2 = b2.questions.filter(t0._).flatMap((e11) => t2(b2.previewForm, e11)?.values ?? []), W2 = (0, ia.e)(D2), A2 = (0, t8.f)(R2?.files ?? null, R2?.client ?? null, D2.filter(io.f)), I2 = p2 || "open" !== e10.status;
    return (0, t.jsxs)(i.f, { borderWidth: x2 ? 0 : "1px", borderColor: w2, borderRadius: x2 ? void 0 : "xl", bg: x2 ? "transparent" : y2, minW: 0, children: [(0, t.jsxs)(f.f, { align: "stretch", spacing: 0, px: 3, pt: 4, children: [(0, t.jsx)(r.f, { as: "h2", px: 3, pe: x2 ? 9 : 3, pb: 2, fontSize: "md", fontWeight: "semibold", children: (0, t.jsx)(s.O, { id: "BoJBoF" }) }), e10.schema.intro && (0, t.jsx)(r.f, { px: 3, pb: 2, fontSize: "sm", children: e10.schema.intro }), b2.questions.map((n2, l3) => {
      let c3 = t2(b2.committedForm, n2), u3 = e10.answers[n2.id]?.source === "chat" ? void 0 : n2.preferredAnswer, h3 = !I2 && b2.openId === n2.id, x3 = `${j2}-${n2.id}`, v2 = `${x3}-editor`, y3 = (c3?.source === "deferred" ? void 0 : (0, t0.n)(b2.previewForm, n2, W2)) ?? ((0, t0._)(n2) && c3?.values[0] ? A2.find((e11) => (0, ec.m)(e11.ref, c3.values[0]))?.name : void 0) ?? ((0, t0.O)(n2) && c3?.values.length ? c3.displayValues?.join(", ") ?? o.X._({ id: "tgMuDm", values: { 0: c3.values.length } }) : (0, t0._)(n2) && c3?.values.length ? o.X._({ id: "YyOYhR" }) : void 0);
      return (0, t.jsxs)(i.f, { children: [l3 > 0 && (0, t.jsx)(tJ.f, { mx: 3, w: "auto", borderColor: w2 }), (0, t.jsx)(i.f, { as: "button", type: "button", id: x3, "aria-controls": v2, "aria-expanded": h3, disabled: I2, onClick: () => b2.toggleQuestion(n2.id), onKeyDown: (e11) => {
        if (!h3 || !["ArrowUp", "ArrowDown"].includes(e11.key)) return;
        let t10 = document.getElementById(v2)?.querySelectorAll("[data-option-index], [data-freeform-input]"), i2 = "ArrowDown" === e11.key ? t10?.[0] : t10?.[t10.length - 1];
        i2 && (e11.preventDefault(), i2.focus());
      }, w: "100%", textAlign: "start", px: 3, py: 4, borderRadius: "lg", _hover: I2 || h3 ? void 0 : { bg: O2 }, _focusVisible: { outline: "2px solid", outlineColor: "blue.400" }, children: (0, t.jsxs)(d.f, { align: "start", spacing: 3, children: [(0, t.jsxs)(f.f, { align: "stretch", spacing: 1, flex: 1, minW: 0, children: [(0, t.jsx)(r.f, { whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontSize: h3 ? "md" : "sm", lineHeight: h3 ? 6 : 5, fontWeight: h3 ? "semibold" : "normal", color: h3 ? E2 : C2, children: n2.prompt }), !h3 && (0, t.jsx)(r.f, { whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontWeight: "medium", children: y3 ?? (0, t.jsx)(s.O, { id: "JBj34g", values: { AGENT_PROPER_NOUN: eB.Hq } }) }), !h3 && void 0 !== n2.preferredAnswer && e10.answers[n2.id]?.source !== "chat" && e10.answers[n2.id]?.source !== "deferred" && 1 === (0, t0.d)(c3).length && (0, t0.d)(c3)[0] === n2.preferredAnswer && (0, t.jsx)(ii.f, {})] }), !I2 && (0, t.jsx)(i.f, { color: S2, pt: 1, "aria-hidden": true, children: (0, t.jsx)(g.f, { icon: h3 ? m.GM : m.dH }) })] }) }), (0, t.jsx)(tQ.f, { in: h3, transition: k2 ? id : void 0, children: (0, t.jsx)(i.f, { id: v2, role: "region", "aria-labelledby": x3, px: 3, pb: 4, children: h3 && (0, t.jsx)(im, { question: n2, answer: c3, proposedValue: u3, formId: e10.id, sessionId: a2, storedAnswerRevision: (0, t0.o)(e10.answers[n2.id]), draft: b2.activeDraft?.draft, onDraftChange: b2.changeDraft, onChooseOption: b2.chooseOption, onFocusFreeform: b2.focusFreeform, onAnswer: (e11) => b2.recordAnswer(n2, e11), onClear: () => {
        p2 || b2.recordAnswer(n2, void 0);
      }, onFinish: () => {
        b2.finishEditing(), requestAnimationFrame(() => document.getElementById(x3)?.focus());
      } }) }) })] }, n2.id);
    })] }), (0, t.jsx)(n.f, { justify: "end", px: 6, pt: 3, pb: 4, children: (0, t.jsx)(ez.f, { size: "sm", colorScheme: "blue", isDisabled: I2 || h2 || null !== b2.invalidId || !!b2.pending?.size, onClick: b2.continueForm, children: (0, t6.v)(e10.schema) ?? (0, t.jsx)(s.O, { id: "xGVfLh" }) }) })] });
  }
  function im({ question: e10, answer: i2, proposedValue: n2, formId: r2, sessionId: s2, storedAnswerRevision: o2, draft: a2, onAnswer: l2, onClear: d2, onDraftChange: c2, onChooseOption: u2, onFocusFreeform: f2, onFinish: p2 }) {
    let { definition: m2, ...h2 } = e10;
    switch (m2.kind) {
      case "text":
      case "number":
        return a2 ? (0, t.jsx)(ih, { question: { ...h2, definition: m2 }, draft: a2, proposedValue: n2, onDraftChange: c2, onChooseOption: u2, onFocusFreeform: f2, onFinish: p2 }, `${e10.id}:${(0, t0.a)(e10)}:${o2}`) : null;
      case "imageModel":
        return (0, t.jsx)(t9.f, { question: { ...h2, definition: m2 }, answer: i2 ?? { values: [], source: "deferred" }, hidePrompt: true, onSubmit: l2 });
      case "media":
        return (0, t.jsx)(is.f, { mini: true, onClear: d2, question: { ...h2, definition: m2 }, answer: i2, presentation: "expanded", bare: true, onSubmit: l2 });
      case "template":
        return (0, t.jsx)(il.f, { question: e10, answer: i2 ?? { values: [], source: "deferred" }, formId: r2, sessionId: s2, presentation: "expanded", hidePrompt: true, onCommit: l2 });
      default:
        return m2;
    }
  }
  function ih({ question: e10, draft: n2, proposedValue: r2, onDraftChange: s2, onChooseOption: o2, onFocusFreeform: a2, onFinish: l2 }) {
    let d2 = e10.definition;
    return (0, t.jsx)(i.f, { onKeyDown: (t10) => {
      if (t10.nativeEvent.isComposing) return;
      let i2 = t10.target;
      if (i2 instanceof HTMLElement) if ("ArrowUp" === t10.key || "ArrowDown" === t10.key) {
        let e11 = !!d2.freeform;
        if (0 === d2.options.length && !e11) return;
        t10.preventDefault();
        let r3 = t10.currentTarget, o3 = "ArrowDown" === t10.key ? 1 : -1;
        if ((0, t0.q)(d2)) (0, t3.m)(r3, "[data-option-index], [data-freeform-input]", i2, o3);
        else {
          let t11 = "number" === n2.kind ? n2.selected : n2.selected.at(0) ?? null, i3 = (0, t3.v)(d2.options.length, e11, t11, o3);
          "number" === d2.kind && "number" === n2.kind ? s2((0, ie.f)(n2, i3)) : "text" === d2.kind && "text" === n2.kind && s2((0, ie.E)(d2, n2, i3)), r3.querySelector(i3 === ie.w ? "[data-freeform-input]" : `[data-option-index="${i3}"]`)?.focus();
        }
      } else "Escape" === t10.key ? (t10.preventDefault(), l2()) : "Enter" === t10.key && i2.hasAttribute("data-freeform-input") && (0, ie.R)(d2, n2, e10.allowEmpty) && (t10.preventDefault(), l2());
    }, children: "text" === d2.kind && "text" === n2.kind ? (0, t.jsx)(ir.f, { definition: d2, draft: n2, proposedValue: r2, showEnterHint: true, onSelect: o2, onFreeformChange: (e11) => s2((0, ie.N)(d2, n2, e11)), onFreeformFocus: a2 }) : "number" === d2.kind && "number" === n2.kind ? (0, t.jsx)(t7.f, { definition: d2, draft: n2, proposedValue: r2, onSelect: o2, onFreeformChange: (e11) => s2((0, ie.c)(n2, e11)) }) : null });
  }
  var ig = e.i(552022);
  function ix({ form: e10, controls: i2, client: n2, sessionId: r2 }) {
    let { recordAnswer: s2, clearAnswer: o2, submitReview: a2, submitDisabled: l2 } = (0, ig.Z)({ form: t4(e10), controls: i2, client: n2, sessionId: r2, expanded: false });
    return (0, t.jsx)(ip, { form: e10, sessionId: r2, embedded: true, readOnly: i2.readOnly, submitDisabled: l2, onAnswer: s2, onClear: o2, onSubmit: a2 });
  }
  var ib = e.i(199564), iv = e.i(96095), ij = e.i(864860), ik = e.i(918228), iw = e.i(540926);
  let iy = ({ body: e10 }) => {
    let n2 = (0, K.W)((0, eZ.u)("body"), "gray.100"), s2 = (0, K.W)((0, eZ.u)("canvas"), "whiteAlpha.100");
    return (0, t.jsx)(i.f, { maxH: "10rem", overflowY: "auto", borderRadius: "md", bg: s2, px: 3, py: 2, children: (0, t.jsx)(r.f, { fontSize: "sm", color: n2, whiteSpace: "pre-wrap", children: e10 }) });
  }, iS = () => {
    let [e10, n2] = (0, v.useState)(false), { isLoading: o2, isUserError: a2, userInstructionsEnabled: l2, workspaceInstructionsEnabled: c2, user: u2, workspace: f2 } = (0, iw.f)(), p2 = (0, K.W)((0, eZ.u)("border"), "whiteAlpha.300"), h2 = (0, K.W)((0, eZ.u)("muted"), "gray.400");
    if (!l2 || a2) return null;
    let x2 = c2 && f2.body.length > 0;
    return (0, t.jsx)(i.f, { borderTopWidth: "1px", borderColor: p2, px: 3, py: 2, children: (0, t.jsxs)(ik.f, { spacing: 2, children: [(0, t.jsxs)(d.f, { spacing: 2, children: [(0, t.jsx)(ez.f, { variant: "ghost", size: "xs", leftIcon: (0, t.jsx)(g.f, { icon: m.sT }), rightIcon: (0, t.jsx)(g.f, { icon: e10 ? m.GM : m.dH }), onClick: () => n2((e11) => !e11), children: (0, t.jsx)(s.O, { id: "_xte1Q" }) }), (0, t.jsx)(ij.f, {})] }), (0, t.jsx)(tQ.f, { in: e10, animateOpacity: true, children: (0, t.jsxs)(ik.f, { spacing: 2, children: [(0, t.jsx)(r.f, { fontSize: "xs", fontWeight: "semibold", color: h2, textTransform: "uppercase", children: (0, t.jsx)(s.O, { id: "V8XrRW" }) }), o2 ? (0, t.jsx)(iv.f, { height: "4rem", borderRadius: "md" }) : u2.body.length > 0 ? (0, t.jsx)(iy, { body: u2.body }) : (0, t.jsx)(r.f, { fontSize: "sm", color: h2, children: (0, t.jsx)(s.O, { id: "NTKkCF" }) }), x2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(r.f, { fontSize: "xs", fontWeight: "semibold", color: h2, textTransform: "uppercase", children: (0, t.jsx)(s.O, { id: "x2KaVv" }) }), (0, t.jsx)(iy, { body: f2.body })] }), (0, t.jsx)(eP.f, { href: "/#instructions", isExternal: true, fontSize: "xs", color: h2, children: (0, t.jsxs)(d.f, { as: "span", spacing: 1, display: "inline-flex", children: [(0, t.jsx)(s.O, { id: "T9buKl" }), (0, t.jsx)(g.f, { icon: m.MR, fontSize: "0.7em" })] }) })] }) })] }) });
  };
  function iC({ form: e10, controls: i2, client: n2, sessionId: r2 }) {
    let s2 = (0, E.S)("summaryFirstMiniForm"), [o2] = (0, v.useState)(() => s2 && (0, t0.N)(t4(e10)).length >= 2);
    return o2 ? (0, t.jsx)(ix, { form: e10, controls: i2, client: n2, sessionId: r2 }) : (0, t.jsx)(ib.f, { form: e10, controls: i2, client: n2, sessionId: r2 });
  }
  e.s(["f", 0, ({ client: e10, form: n2, controls: r2, sessionId: s2, inline: a2 = false }) => {
    let d2 = (0, K.W)("white", "elevation.2"), u2 = (0, K.W)((0, eZ.u)("border"), "whiteAlpha.300"), f2 = n2.schema.questions.some((e11) => "template" === e11.definition.kind);
    return (0, t.jsxs)(i.f, { px: l.C, py: 1, [t3.O]: a2 ? "" : void 0, children: [f2 && (0, t.jsx)(tK.f, {}), (0, t.jsxs)(i.f, { position: "relative", borderWidth: "1px", borderColor: u2, borderRadius: "xl", bg: d2, children: ["open" === n2.status && (0, t.jsx)(c.f, { "aria-label": o.X._({ id: "VP_PXw" }), icon: (0, t.jsx)(g.f, { icon: m.gP }), variant: "ghost", size: "xs", position: "absolute", top: 4, insetEnd: 3, zIndex: 1, onClick: () => {
      r2.dismissForm(), r2.onFinished?.();
    } }), (0, t.jsx)(it.M, { children: (0, t.jsx)(iC, { form: n2, controls: r2, client: e10, sessionId: s2 }) }, n2.id), n2.customInstructionsConflict && (0, t.jsx)(iS, {})] })] });
  }], 268498);
}]);
