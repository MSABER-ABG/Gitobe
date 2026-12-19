;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "6099d699-526f-8e89-d339-dc786896d251");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 449726, (e) => {
  e.v((t) => Promise.all(["static/immutable/chunks/0q5fx8la208jt.js", "static/immutable/chunks/3p11igvd_hy08.js", "static/immutable/chunks/439jf7tm0s6p1.js", "static/immutable/chunks/12c9ytqdaeu1u.js"].map((t2) => e.l(t2))).then(() => t(275162)));
}, 794309, (e) => {
  e.v((t) => Promise.all(["static/immutable/chunks/0h6iaj3uefd0k.js"].map((t2) => e.l(t2))).then(() => t(523247)));
}, 819934, (e) => {
  e.v((t) => Promise.all(["static/immutable/chunks/0uljksyc_6e1e.js"].map((t2) => e.l(t2))).then(() => t(676877)));
}, 706831, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), i = e.i(613616), l = e.i(147349), r = e.i(887527), s = e.i(892194), o = e.i(358280), c = e.i(408122), a = e.i(755453), d = e.i(191788), u = e.i(723759), f = e.i(491243), m = e.i(997854), h = e.i(687415), p = e.i(486634), I = e.i(173252), b = e.i(401628), v = e.i(741079), w = e.i(594387), g = e.i(636722), j = e.i(977202), k = e.i(940174), x = e.i(816536), y = e.i(494922), S = e.i(663048), R = e.i(578560), H = e.i(655942), P = e.i(55683), T = e.i(610285), C = e.i(13929), E = e.i(498402), D = e.i(872563), M = e.i(24951), F = e.i(849187), _ = e.i(608141), A = e.i(944445), O = e.i(103104);
  e.i(312434);
  var U = e.i(151345), N = e.i(926970), W = e.i(655650), q = e.i(58538), L = e.i(654570);
  let $ = ({ surface: e2, onSend: t2, heldReason: n2 }) => {
    let i2 = (0, L.b)(), { creditWarning: l2 } = (0, H.T)(), r2 = (0, _.f)(), s2 = (0, d.useRef)(async () => {
    });
    s2.current = async (s3, o3, a2 = [], d2) => {
      if (!i2) return;
      if (n2) throw Error(n2);
      if ("pending" === e2 || "connecting" === e2) throw Error(c.X._({ id: "v_IlxH" }));
      if ("error" === e2) throw Error(c.X._({ id: "oIWhse" }));
      let u2 = (r2.blocksNewSessions ? r2.blockedReason : void 0) ?? (0, H.A)(l2);
      if (u2) throw Error(u2);
      let f2 = i2.beginInlineTracking(o3);
      i2.setInlineEditPending(true);
      try {
        await t2(s3, a2, d2);
      } catch (e3) {
        throw i2.rejectInlineTracking(f2), i2.setInlineEditPending(false), e3;
      }
      i2.startInlineRun();
    };
    let o2 = "connected" !== e2;
    return (0, d.useEffect)(() => {
      if (!i2 || !o2) return;
      let e3 = (...e4) => s2.current(...e4);
      return i2.setInlineSubmit(e3), () => i2.clearInlineSubmit(e3);
    }, [o2, i2]), null;
  };
  var z = e.i(385239), K = e.i(580222);
  let X = () => {
  }, V = ({ anchor: e2, onSend: l2, pending: a2 }) => {
    let d2 = (0, s.W)((0, M.u)("muted"), "gray.400"), u2 = e2.isHtmlFile, { creditWarning: m2 } = (0, H.T)(), p2 = (0, _.f)(), I2 = (0, w.H)(v.f), b2 = (0, w.H)((e3) => e3.composerPrefill);
    return (0, t.jsxs)(i.f, { direction: "column", flex: 1, minH: 0, px: 3, pb: 3, children: [a2 ? (0, t.jsxs)(n.f, { flex: 1, minH: 0, minW: 0, overflowY: "auto", px: 2, children: [(0, t.jsx)(f.S, { pending: a2 }), (0, t.jsx)(f.k, { line: a2.setupLine })] }) : (0, t.jsx)(i.f, { direction: "column", flex: 1, minH: 0, justify: "center", px: 2, children: (0, t.jsx)(r.f, { fontSize: "sm", color: d2, textAlign: "center", children: u2 ? (0, t.jsx)(o.O, { id: "IXd0cu" }) : (0, t.jsx)(o.O, { id: "RUUOsU", values: { GAMMA_ARTIFACT_PROPER_NOUN: O.rS } }) }) }), (0, t.jsx)(h.f, { onSubmit: l2, richInput: true, sessionId: null, client: null, requireText: true, disabled: !!a2, sendDisabled: !!a2 || p2.blocksNewSessions, sendDisabledReason: a2 ? (0, f.H)() : p2.blockedReason, placeholder: u2 ? c.X._({ id: "0MM_M2" }) : c.X._({ id: "3fLswA", values: { GAMMA_ARTIFACT_PROPER_NOUN: O.rS } }), focusOnMount: true, creditWarning: m2, feedbackDocId: e2.docId, hintsPrewarm: I2, prefill: b2 })] });
  }, B = () => (0, t.jsx)(i.f, { align: "center", justify: "center", flex: 1, minH: 0, children: (0, t.jsx)(l.f, { color: "purple.500", size: "sm" }) }), G = ({ gammaRef: e2, title: n2 }) => (0, t.jsx)(i.f, { h: "36px", maxW: "420px", align: "center", px: 3, minW: 0, fontSize: "md", fontWeight: "semibold", children: (0, t.jsx)(k.f, { gammaRef: e2, title: n2 }) }), J = ({ anchor: e2, routeState: n2, chatHiddenSetting: l2, mcpArrivalClient: r2, mcpWelcomeVisit: s2, entrySettled: o2, scaleLegacyCardsToFit: a2 }) => {
    var f2, h2, v2;
    let g2, k2, R2, C2, E2 = (0, w.j)(), D2 = (0, w.H)((e3) => e3.selectedId), M2 = (0, w.H)((e3) => e3.handle), _2 = (0, w.H)((e3) => e3.connStatus), A2 = (0, w.H)((e3) => e3.pendingMessage), U2 = (0, w.H)((e3) => e3.connectError), N2 = (0, m.i)(D2), W2 = (0, z.K)(n2.entryHint);
    f2 = n2.sessionId, h2 = n2.entryHint, v2 = () => l2.update((t2) => ({ ...t2, [e2.workspaceId]: false })), k2 = (0, d.useRef)(null), (0, d.useEffect)(() => {
      W2 && (k2.current = h2);
    }, [W2, h2]), (R2 = (0, d.useRef)(v2)).current = v2, C2 = (0, d.useRef)(f2), (0, d.useEffect)(() => {
      let e3 = C2.current;
      C2.current = f2, e3 && !f2 && e3 !== k2.current && R2.current();
    }, [f2]);
    let { focus: L2 } = n2, { hostTab: K2, hostPanes: J2 } = (0, q.w)(n2.visibleDocument), { describers: Q2, getPromptClientContext: Y } = (0, P.f)(J2), Z = (0, d.useCallback)((e3, n3, i2) => (0, t.jsx)(y.f, { children: (0, t.jsx)(x.f, { tab: e3, pane: n3, describers: i2, replaceRef: X, replaceLabel: X, closeTab: X }) }, e3.id), []), ee = (0, F.S)("harnessMultipage"), et = (0, d.useMemo)(() => ({ tab: K2, renderTab: Z, sessionlessDescribers: Q2, sessionlessSwitcher: ee ? (0, t.jsx)(j.y, { tab: K2 }) : (0, t.jsx)(G, { gammaRef: K2.ref, title: K2.label }), active: "host" === L2, onSelect: n2.selectHost, onSessionSelect: n2.selectSession }), [Q2, L2, K2, ee, Z, n2.selectHost, n2.selectSession]), en = (0, d.useCallback)((e3, t2, n3, i2) => E2.sendMessage(e3, t2, (0, T.f)(Y(), n3), { selectedSkills: i2 }), [E2, Y]), ei = W2 ? "sessionless" : (0, S.a)({ routerReady: true, selectedId: D2, hasHandle: !!M2, connStatus: _2, hasPendingMessage: !!A2 }), { creditWarning: el } = (0, H.T)(), er = "sessionless" === ei || "connected" === ei, [es, eo] = (0, d.useState)(false), ec = null !== s2.connectingProvider || null !== s2.connectedProvider, ea = ((e3, t2) => {
      let [n3, i2] = (0, d.useState)(t2);
      return t2 && !n3 && i2(true), e3 || t2 || n3;
    })(o2, "connected" === ei), ed = (0, b.T)({ arrivalClient: r2, workspaceId: e2.workspaceId, docId: e2.docId, suppressed: !er || !ec && (!!el || !es), entrySettled: ea, visit: s2 }), eu = ed.connecting ? c.X._({ id: "botCUt" }) : void 0, ef = (0, d.useMemo)(() => null === r2 ? null : { node: ed.visible && ed.hostName ? (0, t.jsx)(I.f, { hostName: ed.hostName, workspaceId: e2.workspaceId, providers: ed.providers, onConnectStart: ed.onConnectStart, onConnectEnd: ed.onConnectEnd, onConnected: ed.onConnected, onPickerOpen: ed.onPickerOpen, onDismiss: ed.onDismiss, onSeen: ed.onSeen }) : null, sendDisabled: ed.connecting, sendDisabledReason: eu, onSent: ed.onSend, onSlotChange: eo, holdSlot: ec }, [e2.workspaceId, r2, ed, ec, eu]);
    g2 = "error" === ei ? (0, t.jsx)(i.f, { align: "center", justify: "center", flex: 1, minH: 0, p: 6, children: (0, t.jsx)(u.E, { connectError: U2 ?? { kind: "unknown", message: "" } }) }) : "connecting" === ei || "connected" === ei ? (0, t.jsx)(B, {}) : (0, t.jsx)(V, { anchor: e2, onSend: en, pending: "pending" === ei ? A2 : null });
    let em = (0, d.useMemo)(() => ({ title: N2?.title ?? O.Hq, workspaceId: e2.workspaceId, sessionId: W2 ? null : n2.sessionId, runtime: { workspace: null, form: null, stage: { scaleLegacyCardsToFit: a2, openTab: () => void 0 } }, chat: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)($, { surface: ei, onSend: en, heldReason: eu }), g2] }), chatHiddenSetting: l2 }), [e2.workspaceId, g2, l2, ei, en, eu, W2, n2.sessionId, N2?.title, a2]);
    return (0, t.jsx)(p.k, { value: ef, children: (0, t.jsx)(S.f, { scaleLegacyCardsToFit: a2, hostedSurface: { sessionless: em, hostPane: et, onPrimaryDocRef: n2.reportPrimaryDocument } }) });
  }, Q = ({ anchor: e2, entryAnchor: n2, routeState: i2, chatHiddenSetting: l2, mcpArrivalClient: r2, mcpWelcomeVisit: s2, renderHtmlFile: o2, renderEmbeddedDoc: c2, renderPagesNav: a2, scaleLegacyCardsToFit: u2 }) => {
    let f2 = (0, q._)(i2, c2), m2 = (0, q.h)(i2, o2), [h2, p2] = (0, d.useState)(false), I2 = (0, d.useCallback)(() => p2(true), []);
    return (0, t.jsxs)(g.t, { renderDoc: f2, renderHtmlFile: m2, renderPagesNav: a2, children: [(0, t.jsx)(z.i, { anchor: n2, entryHint: i2.entryHint, onSettled: I2 }), (0, t.jsx)(R.f, { workspaceId: e2.workspaceId, showTitleRow: false, children: (0, t.jsx)(J, { anchor: e2, routeState: i2, chatHiddenSetting: l2, mcpArrivalClient: r2, mcpWelcomeVisit: s2, entrySettled: h2, scaleLegacyCardsToFit: u2 }) })] });
  };
  e.s(["DesktopDocumentHost", 0, ({ anchor: e2, mcpArrival: n2 = null, renderHtmlFile: i2, renderEmbeddedDoc: l2, renderPagesNav: r2, scaleLegacyCardsToFit: s2 }) => {
    (0, A.$)();
    let o2 = (0, K.f)(e2), [c2] = (0, d.useState)(() => !!n2 && n2.docId === e2.docId), [u2] = (0, d.useState)(() => c2 ? n2?.client ?? null : null), f2 = (0, d.useRef)((0, b.z)()).current, [m2] = (0, d.useState)(() => (0, D.V)(c2 ? {} : { [e2.workspaceId]: true })), h2 = (0, C.b)(o2.visibleDocument.ref, o2.visibleDocument.docTitle), p2 = (0, d.useMemo)(() => ({ ...e2, docId: o2.visibleDocument.docId, fileId: o2.visibleDocument.fileId, docTitle: h2.title }), [e2, o2.visibleDocument, h2.title]);
    return (0, d.useEffect)(() => U.f.on("keydown", "buddy-chat", (t2) => {
      if (!(((0, a.isMacOS)() ? t2.metaKey : t2.ctrlKey) && "e" === t2.key)) return false;
      t2.preventDefault();
      let n3 = o2.sessionId;
      return n3 ? E.r.update((e3) => (0, E.Q)(e3, n3, !e3[n3])) : m2.update((t3) => ({ ...t3, [e2.workspaceId]: !t3[e2.workspaceId] })), true;
    }), [e2.workspaceId, m2, o2.sessionId]), (0, t.jsxs)(w.J, { clientSchemaVersion: W.f, route: o2.route, anchor: { docId: p2.docId, fileId: p2.fileId, docTitle: p2.docTitle, isHtmlFile: o2.visibleDocument.isHtmlFile }, children: [(0, t.jsx)(Q, { anchor: p2, entryAnchor: e2, routeState: o2, chatHiddenSetting: m2, mcpArrivalClient: u2, mcpWelcomeVisit: f2, renderHtmlFile: i2, renderEmbeddedDoc: l2, renderPagesNav: r2, scaleLegacyCardsToFit: s2 }), (0, t.jsx)(N.f, {})] });
  }], 706831);
}, 447229, function(e) {
  e.n(e.i(706831));
}, 58538, 385239, 580222, (e) => {
  "use strict";
  var t = e.i(191788), n = e.i(13929), i = e.i(686736);
  let l = ({ docId: e2, onOpen: n2, children: i2 }) => ((0, t.useEffect)(() => n2(e2), [e2, n2]), (0, t.createElement)(t.Fragment, null, i2));
  e.s(["w", 0, (e2) => {
    let l2 = (0, n.b)(e2.ref, e2.docTitle), r2 = (0, t.useMemo)(() => ({ id: "doc-harness-anchor", ref: e2.ref, label: l2.title, view: (0, i.t)(e2.ref).id }), [l2.title, e2.ref]), s2 = (0, t.useMemo)(() => [{ tabs: [r2], activeTabId: r2.id }], [r2]);
    return { hostTab: r2, hostPanes: s2 };
  }, "_", 0, ({ confirmDocumentOpen: e2, routedDocId: n2 }, i2) => (0, t.useCallback)((t2) => i2({ ...t2, syncModeWithUrl: t2.docId === n2, onEditorReady: (n3) => {
    t2.onEditorReady?.(n3), n3 && e2(t2.docId);
  } }), [i2, e2, n2]), "h", 0, ({ confirmDocumentOpen: e2 }, n2) => (0, t.useCallback)((i2) => (0, t.createElement)(l, { key: i2.docId, docId: i2.docId, onOpen: e2 }, n2(i2)), [n2, e2])], 58538);
  var r = e.i(203828), s = e.i(594387), o = e.i(584465), c = e.i(990820), a = e.i(126406), d = e.i(620498);
  let u = /* @__PURE__ */ new Set(["notFound", "unauthorized", "archived"]), f = () => (0, a.h)(window.location.href), m = (e2) => {
    let t2 = (0, s.H)((e3) => e3.selectedId), n2 = (0, s.H)((e3) => e3.connStatus), i2 = (0, s.H)((e3) => e3.connectError?.kind ?? null), l2 = null !== e2 && t2 === e2;
    return { selectedId: t2, hintConnected: l2 && ("connected" === n2 || "preview" === n2), hintFailedTerminally: l2 && "error" === n2 && null !== i2 && u.has(i2) };
  };
  e.s(["i", 0, ({ anchor: e2, entryHint: n2, onSettled: i2 }) => ((({ anchor: e3, entryHint: n3, onSettled: i3 }) => {
    let l2 = (0, r.useRouter)(), a2 = (0, t.useRef)(l2);
    a2.current = l2;
    let u2 = (0, t.useRef)(i3);
    u2.current = i3;
    let h2 = (0, s.j)(), { selectedId: p2, hintConnected: I2, hintFailedTerminally: b2 } = m(n3), v2 = (0, s.H)((e4) => e4.pendingMessage), w2 = (0, d.f)(e3), g2 = (0, t.useRef)(false), j2 = (0, t.useRef)(false);
    (0, t.useEffect)(() => (j2.current = true, () => {
      j2.current = false;
    }), []), (0, t.useEffect)(() => {
      I2 && (g2.current = true);
    }, [I2]), (0, t.useEffect)(() => {
      if (!l2.isReady || g2.current || v2 || (null !== n3 || null !== p2) && !b2) return;
      g2.current = true;
      let t2 = (t3) => {
        let n4 = `${window.location.pathname}${window.location.search}${window.location.hash}`, i5 = (0, o.a)({ host: { kind: "doc", docId: f() ?? e3.docId }, selection: t3, primaryDoc: null, currentUrl: n4 });
        a2.current.replace(i5, void 0, { shallow: true });
      };
      if (!w2) {
        b2 && t2(null), u2.current?.();
        return;
      }
      let i4 = f() ?? e3.docId, r2 = (e4) => {
        if (!j2.current) return;
        if (h2.store.getState().pendingMessage) return void u2.current?.();
        let l3 = f();
        if (l3 && l3 === i4 && new URL(window.location.href).searchParams.get("agent") === n3) {
          if (e4) return void t2(e4);
          b2 && t2(null), u2.current?.();
        }
      };
      (0, c.g)(e3.fileId).then((e4) => r2(e4?.id ?? null)).catch((e4) => {
        console.warn("[docEntryResolution] for-file lookup failed", e4), r2(null);
      });
    }, [e3.docId, e3.fileId, h2, n3, w2, b2, v2, l2.isReady, p2]);
  })({ anchor: e2, entryHint: n2, onSettled: i2 }), null), "K", 0, (e2) => {
    let { hintConnected: n2, hintFailedTerminally: i2 } = m(e2), [l2, r2] = (0, t.useState)(false);
    return (0, t.useEffect)(() => {
      n2 && r2(true);
    }, [n2]), i2 && !l2;
  }], 385239), e.i(723844);
  var h = e.i(294608), p = e.i(227350), I = e.i(758781);
  e.i(709366);
  var b = e.i(592411);
  e.i(185340);
  var v = e.i(727961), w = e.i(976154);
  let g = () => `${window.location.pathname}${window.location.search}${window.location.hash}`, j = (e2, t2) => (0, h.f)((0, p.f)({ fileId: e2, pageId: t2 })), k = (e2) => {
    let t2 = (0, b.f)(e2);
    return null !== t2 && (0, I.f)(t2) && t2.pageId && t2.fileId ? { docId: t2.pageId, fileId: t2.fileId } : null;
  };
  e.s(["f", 0, (e2) => {
    let n2 = (0, r.useRouter)(), i2 = (0, t.useRef)(n2);
    i2.current = n2;
    let l2 = "string" == typeof n2.query.agent ? n2.query.agent : null, s2 = (0, t.useMemo)(() => (0, a.h)(n2.asPath) ?? e2.docId, [e2.docId, n2.asPath]), { data: c2 } = (0, v.BA)({ variables: { id: s2 }, fetchPolicy: "cache-first" }), [d2, u2] = (0, t.useState)(null), [f2, m2] = (0, t.useState)("host"), h2 = (0, t.useRef)(null), p2 = (0, t.useRef)(null), I2 = (0, t.useRef)(null), [b2] = (0, t.useState)(() => new URL(window.location.href).searchParams.get("agent")), x = c2?.currentPage?.file, y = (0, t.useMemo)(() => x ? { docId: s2, fileId: x.id, docTitle: x.title || "Untitled", ref: j(x.id, s2), isHtmlFile: x.contentType === w.xF.Html } : null, [s2, x]), S = (0, t.useMemo)(() => ({ docId: e2.docId, fileId: e2.fileId, docTitle: e2.docTitle, ref: j(e2.fileId, e2.docId), isHtmlFile: e2.isHtmlFile }), [e2.docId, e2.docTitle, e2.fileId, e2.isHtmlFile]), R = (0, t.useRef)(S);
    y && (R.current = y);
    let H = d2 ?? y ?? R.current, P = (0, t.useRef)(l2);
    P.current = l2;
    let T = (0, t.useRef)(s2);
    T.current = s2;
    let C = (0, t.useRef)(H.docId);
    C.current = H.docId;
    let E = (0, t.useRef)(d2);
    E.current = d2;
    let D = (0, t.useRef)(s2);
    (0, t.useEffect)(() => {
      D.current !== s2 && (D.current = s2, I2.current = null, u2(null));
    }, [s2]);
    let M = (0, t.useCallback)((e3, t2) => {
      let n3 = e3.session ?? null;
      n3 && t2?.created && (p2.current = n3), n3 || (I2.current = P.current);
      let l3 = !n3 || n3 === P.current || n3 === p2.current || n3 === I2.current;
      if (n3 && (I2.current = null), !l3) return i2.current.push({ pathname: "/agents", query: { session: n3 } }), false;
      let r2 = (0, o.a)({ host: { kind: "doc", docId: T.current }, selection: n3, primaryDoc: null, currentUrl: g() });
      return t2?.replace ? i2.current.replace(r2, void 0, { shallow: true }) : i2.current.push(r2, void 0, { shallow: true }), true;
    }, []), F = (0, t.useMemo)(() => ({ selectedId: l2, ready: n2.isReady, navigate: M }), [M, n2.isReady, l2]), _ = (0, t.useCallback)(() => {
      m2("host");
    }, []), A = (0, t.useCallback)((e3, t2) => {
      let n3 = k(e3);
      return !!n3 && (n3.docId === C.current ? m2("host") : (u2({ ...n3, docTitle: "", ref: e3, via: t2 }), m2("host"), h2.current && (h2.current = { ...h2.current, follow: { baseline: n3.docId } })), true);
    }, []), O = (0, t.useCallback)((e3) => {
      e3 && A(e3, "user") || m2("session");
    }, [A]);
    return { route: F, sessionId: l2, routedDocId: s2, visibleDocument: H, focus: f2, entryHint: b2, selectHost: _, selectSession: O, reportPrimaryDocument: (0, t.useCallback)((e3) => {
      var t2;
      let n3 = P.current;
      if (!n3) return;
      h2.current?.sessionId !== n3 && (h2.current = { sessionId: n3, follow: (({ createdHere: e4, anchorDocId: t3 }) => ({ baseline: e4 ? t3 : null }))({ createdHere: n3 === p2.current, anchorDocId: C.current }) });
      let i3 = e3 ? k(e3)?.docId ?? null : null, { follow: l3, adopt: r2 } = (t2 = h2.current.follow, null === i3 ? { follow: t2, adopt: null } : null === t2.baseline ? { follow: { baseline: i3 }, adopt: null } : i3 === t2.baseline ? { follow: t2, adopt: null } : { follow: { baseline: i3 }, adopt: i3 });
      h2.current = { sessionId: n3, follow: l3 }, r2 && e3 && A(e3, "agent");
    }, [A]), confirmDocumentOpen: (0, t.useCallback)((e3) => {
      let t2 = E.current;
      if (!t2 || t2.docId !== e3) return;
      let n3 = (0, o.a)({ host: { kind: "doc", docId: e3 }, selection: P.current, primaryDoc: null, currentUrl: g() });
      "user" === t2.via ? i2.current.push(n3, void 0, { shallow: true }) : i2.current.replace(n3, void 0, { shallow: true });
    }, []) };
  }], 580222);
}, 552885, (e) => {
  e.v((t) => Promise.all(["static/immutable/chunks/0dbxp5hfo2o-9.js"].map((t2) => e.l(t2))).then(() => t(846180)));
}, 578560, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), i = e.i(613616), l = e.i(191788), r = e.i(328270), s = e.i(549673), o = e.i(146245), c = e.i(997854), a = e.i(594387);
  e.s(["f", 0, ({ workspaceId: e2, title: d, showTitleRow: u, children: f }) => {
    let m = (0, a.H)((e3) => e3.selectedId), h = (0, c.i)(m), p = (0, r.M)().canvas, I = (0, l.useMemo)(() => ({ workspaceId: e2 }), [e2]), b = h?.title;
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)("style", { id: "agentStageFrameStyleOverride", children: "body { overflow: hidden; }" }), (0, t.jsx)(i.f, { h: "100dvh", w: "100%", overflow: "clip", bg: p, position: "relative", children: (0, t.jsxs)(i.f, { direction: "column", flex: 1, minW: 0, children: [(0, t.jsx)(o.x, { title: d ?? b, showTitleRow: u }), (0, t.jsx)(n.f, { flex: 1, minH: 0, overflow: "hidden", children: (0, t.jsx)(s.u, { value: I, children: f }) })] }) })] });
  }]);
}, 2216, (e) => {
  e.v((t) => Promise.all(["static/immutable/chunks/321vzk_ss5lt9.js"].map((t2) => e.l(t2))).then(() => t(887589)));
}, 694095, (e) => {
  e.v((t) => Promise.all(["static/immutable/chunks/40_gb3fa30-1d.js"].map((t2) => e.l(t2))).then(() => t(636818)));
}, 653069, (e) => {
  e.v((t) => Promise.all(["static/immutable/chunks/2pv_ovv-2_9mo.js"].map((t2) => e.l(t2))).then(() => t(410386)));
}, 703917, (e) => {
  e.v((t) => Promise.all(["static/immutable/chunks/1mt36jqgtmair.js", "static/immutable/chunks/1hbqesfd9syw7.js"].map((t2) => e.l(t2))).then(() => t(445833)));
}, 296439, (e) => {
  e.v((t) => Promise.all(["static/immutable/chunks/1hbqesfd9syw7.js"].map((t2) => e.l(t2))).then(() => t(841362)));
}, 684225, (e) => {
  e.v((e2) => Promise.resolve().then(() => e2(725814)));
}]);
