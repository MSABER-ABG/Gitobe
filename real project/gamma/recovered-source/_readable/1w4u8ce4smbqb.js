;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "b2a708f8-7a54-9f84-fdd1-3d739e8b47b1");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 649773, (e) => {
  "use strict";
  var t = e.i(139286);
  e.s(["f", () => t.o]);
}, 498410, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(969641), i = e.i(892194), r = e.i(575084), o = e.i(541075);
  e.i(828525);
  var s = e.i(896620), l = e.i(24951);
  e.s(["n", 0, 24, "E", 0, ({ label: e2, disabledReason: a, onClick: c }) => {
    let d = (0, i.W)((0, l.u)("primary"), "blue.400"), u = (0, i.W)((0, l.u)("ink"), "blue.300"), f = { bg: d, color: "white", opacity: 0.45 };
    return (0, t.jsx)(s.f, { label: a ?? "", placement: "top", isDisabled: !a, shouldWrapChildren: true, isFocusable: false, children: (0, t.jsx)(n.f, { size: "xs", borderRadius: "full", display: "flex", h: "24px", minH: 0, px: 3, fontWeight: "semibold", lineHeight: 1, color: "white", bg: d, _disabled: f, _hover: { bg: u, _disabled: f }, _active: { bg: u }, leftIcon: (0, t.jsx)(o.f, { icon: r.XZ, fontSize: "11px" }), iconSpacing: 1.5, pointerEvents: "auto", isDisabled: !!a, onClick: (e3) => {
      e3.stopPropagation(), c?.();
    }, onKeyDown: (e3) => {
      ("Enter" === e3.key || " " === e3.key) && e3.stopPropagation();
    }, children: e2 }) });
  }]);
}, 252143, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(969641), i = e.i(613616), r = e.i(555145), o = e.i(775493), s = e.i(588183), l = e.i(575329), a = e.i(751827), c = e.i(524473), d = e.i(541075);
  e.s(["$", 0, ({ isOpen: e2, onClose: n2, children: i2 }) => (0, t.jsxs)(o.n, { isOpen: e2, onClose: n2, size: "full", motionPreset: "none", children: [(0, t.jsx)(a.f, {}), i2] }), "E", 0, ({ children: e2 }) => (0, t.jsx)(s.f, { bg: "gray.50", children: (0, t.jsx)(i.f, { direction: "column", h: "100vh", children: e2 }) }), "y", 0, ({ menu: e2, title: i2, closeLabel: o2, onClose: s2 }) => (0, t.jsxs)(r.f, { px: 6, h: "56px", flexShrink: 0, bg: "white", borderBottomWidth: "1px", borderColor: "gray.200", justify: "space-between", children: [e2, (0, t.jsx)(l.f, { flex: e2 ? 1 : "0 1 auto", p: 0, fontSize: "md", fontWeight: "bold", color: "gray.800", children: i2 }), (0, t.jsx)(n.f, { variant: "ghost", size: "sm", color: "gray.500", onClick: s2, rightIcon: (0, t.jsx)(d.f, { icon: c.gP }), children: o2 })] })]);
}, 264561, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), i = e.i(349904), r = e.i(641099), o = e.i(147349), s = e.i(887527), l = e.i(654656);
  e.i(197071);
  var a = e.i(836675), c = e.i(358280), d = e.i(191788), u = e.i(418755), f = e.i(672887), p = e.i(927835), x = e.i(529232), h = e.i(550927), m = e.i(579210), g = e.i(145511), j = e.i(929362), y = e.i(583170), b = e.i(551880), v = e.i(292632), k = e.i(252143), w = e.i(793137), S = e.i(320437);
  let C = (0, d.createContext)(null), O = { document: ({ children: e2, nodeProps: n2, ...i2 }) => {
    let r2 = (0, u.g)(b.UK), o2 = (0, d.useMemo)(() => (0, f.f)(r2, false), [r2]);
    return (0, t.jsx)(l.f, { ...i2, align: "stretch", spacing: 6, sx: o2, children: e2 });
  }, card: ({ children: e2, nodeProps: i2, ...r2 }) => {
    let o2 = (0, d.useContext)(C), l2 = (0, p.U)(), c2 = (0, a.f)((e3) => {
      let t2 = i2.getPos();
      return "number" == typeof t2 ? e3.doc.resolve(t2).index(1) + 1 : void 0;
    });
    if (l2) return (0, t.jsx)(x.S, { nodeProps: i2, children: e2 });
    if (null === o2) return null;
    let u2 = o2.cardAspectRatio ? o2.width / o2.cardAspectRatio : o2.width * p.J, f2 = { width: o2.width, height: u2 }, h2 = i2.node, j2 = o2.phaseById?.[h2.attrs.id] ?? null, y2 = o2.phaseById && (0, g.X)(h2);
    return (0, t.jsx)(n.f, { ...r2, children: (0, t.jsxs)(w.v, { compact: o2.compact, compactBorderColor: o2.compactBorderColor, children: [(0, t.jsx)(w.r, { dimensionsHint: f2, initiallyVisible: void 0 !== c2 && c2 <= 2, children: (0, t.jsx)(p.o, { maxH: "none", matchEditorFluidWidth: true, children: (0, t.jsx)(x.S, { nodeProps: i2, children: e2 }) }) }), o2.phaseById && (0, t.jsx)(m.f, { phase: j2 ?? (y2 ? "polishing" : null), isImageCardPainting: !!y2, imagesLoading: (0, g.a)(h2) }), void 0 !== c2 && (0, t.jsx)(s.f, { position: "absolute", bottom: o2.compact ? 2 : 4, insetEnd: o2.compact ? 2 : 5, px: o2.compact ? 2 : void 0, py: o2.compact ? 1 : void 0, borderRadius: o2.compact ? "sm" : void 0, bg: o2.compact ? "whiteAlpha.800" : void 0, fontSize: "xs", color: "gray.400", fontWeight: "semibold", pointerEvents: "none", children: c2 })] }) });
  } }, R = ({ deck: e2, compact: i2 = false, compactBorderColor: r2, contentStrategy: o2, phaseById: s2 }) => {
    let { ref: l2, width: a2 } = (0, v.Q)(), c2 = Math.max(0, a2 - (i2 ? 2 : 28)), u2 = (0, d.useMemo)(() => {
      let t2 = e2.content.content?.[0]?.attrs?.settings;
      return (0, j.f)(t2).aspectRatio;
    }, [e2.content]), f2 = (0, d.useMemo)(() => ({ width: c2, cardAspectRatio: u2, compact: i2, compactBorderColor: r2, phaseById: s2 }), [u2, i2, r2, s2, c2]);
    return (0, t.jsx)(n.f, { ref: l2, minW: 0, css: { "--editor-width": `${c2}px` }, children: c2 > 1 ? (0, t.jsx)(C.Provider, { value: f2, children: (0, t.jsx)(h.f, { content: e2.content, theme: e2.theme, isThumbnail: true, isFrozen: true, liveDocSettings: true, nodeViews: O, contentStrategy: o2 }) }) : null });
  };
  e.s(["I", 0, R, "Y", 0, ({ onClose: e2, details: n2, files: l2 }) => {
    let [a2, u2] = (0, d.useState)(null), [f2, p2] = (0, d.useState)(false), x2 = n2.before.path, h2 = n2.after.path;
    return (0, d.useEffect)(() => {
      if (a2) return;
      let e3 = false;
      return p2(false), Promise.all([(0, S.F)(l2, x2), (0, S.F)(l2, h2)]).then(([t2, n3]) => {
        if (!e3) {
          if (!t2 || !n3) return void p2(true);
          u2({ before: t2, after: n3 });
        }
      }).catch(() => {
        e3 || p2(true);
      }), () => {
        e3 = true;
      };
    }, [h2, x2, a2, l2]), (0, t.jsx)(k.$, { isOpen: true, onClose: e2, children: (0, t.jsxs)(k.E, { children: [(0, t.jsx)(k.y, { title: (0, t.jsx)(c.O, { id: "sW7foA" }), closeLabel: (0, t.jsx)(c.O, { id: "IqIP1K" }), onClose: e2 }), (0, t.jsx)(y.f, {}), (0, t.jsxs)(w.u, { children: [(0, t.jsx)(w.f, {}), a2 || f2 ? f2 ? (0, t.jsx)(i.V, { minH: "240px", children: (0, t.jsx)(s.f, { color: "gray.500", fontSize: "sm", children: (0, t.jsx)(c.O, { id: "v3Stn-" }) }) }) : a2 ? (0, t.jsxs)(r.f, { columns: 2, spacing: 6, alignItems: "start", children: [(0, t.jsx)(R, { deck: a2.before }), (0, t.jsx)(R, { deck: a2.after })] }) : null : (0, t.jsx)(i.V, { minH: "240px", children: (0, t.jsx)(o.f, {}) })] })] }) });
  }]);
}, 297669, 639918, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), i = e.i(613616), r = e.i(555145), o = e.i(887527), s = e.i(892194), l = e.i(575084), a = e.i(541075), c = e.i(819663);
  e.i(574930);
  var d = e.i(727409), u = e.i(191788), f = e.i(372845), p = e.i(589566), x = e.i(333195), h = e.i(63608), m = e.i(375980), g = e.i(692947), j = e.i(274501), y = e.i(652815), b = e.i(592336), v = e.i(940095), k = e.i(494922), w = e.i(105587), S = e.i(686736), C = e.i(498402), O = e.i(24951), R = e.i(344233), M = e.i(524473), z = e.i(408122), T = e.i(498817), W = e.i(198311), I = e.i(849187), E = e.i(498410), A = e.i(707065), _ = e.i(358280), L = e.i(929966);
  let F = A.q`
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
`, N = W.f.create(n.f), $ = { type: "spring", stiffness: 550, damping: 40 }, P = { duration: 0 }, H = (e2) => e2 ? 5 : 8, D = { completed: M.BV, cancelled: M.BV, in_progress: M.ow, pending: M.YH }, B = ({ status: e2 }) => {
    let { accent: i2 } = (0, O.t)(), r2 = (0, s.W)((0, O.u)("faint"), "gray.600");
    return (0, t.jsx)(n.f, { color: "completed" === e2 || "in_progress" === e2 ? i2 : r2, children: (0, t.jsx)(a.f, { icon: D[e2], fontSize: "14px" }) });
  }, K = ({ item: e2, headline: i2, transition: r2 }) => {
    let l2 = (0, s.W)((0, O.u)("body"), "gray.200"), a2 = (0, s.W)((0, O.u)("muted"), "gray.500"), c2 = "pending" === e2.status || "cancelled" === e2.status;
    return (0, t.jsxs)(W.f.div, { layout: true, transition: r2, style: { display: "flex", alignItems: "center", gap: "8px", width: "100%", minWidth: 0, paddingTop: 3 * !i2, paddingBottom: 3 * !i2 }, children: [(0, t.jsx)(n.f, { flexShrink: 0, lineHeight: 1, children: (0, t.jsx)(B, { status: e2.status }) }), (0, t.jsx)(W.f.div, { layout: "position", transition: r2, style: { minWidth: 0 }, children: (0, t.jsx)(o.f, { fontSize: "sm", lineHeight: "20px", fontWeight: i2 || "in_progress" !== e2.status ? "normal" : "bold", color: c2 ? a2 : l2, textDecoration: "cancelled" === e2.status ? "line-through" : void 0, noOfLines: i2 ? 1 : 2, overflowWrap: "anywhere", children: e2.label }) })] });
  }, X = ({ todos: e2, active: i2 = false, expanded: r2, onToggle: l2, ctaLabel: a2, ctaDisabledReason: c2, onCtaClick: d2 }) => {
    let [f2, p2] = (0, u.useState)(false), x2 = f2 ? $ : P, h2 = i2 || !!a2, { bg: m2, border: g2 } = (0, O.t)(), j2 = (0, s.W)((0, O.u)("a6"), "blue.400"), y2 = (0, s.W)((0, O.u)("link"), "blue.300"), b2 = (0, s.W)((0, O.u)("a2"), "blue.600"), v2 = (0, s.W)(h2 ? 0.7 : 0.45, h2 ? 0.4 : 0.2), k2 = (0, s.W)((0, O.u)("body"), "gray.200"), w2 = (0, s.W)((0, O.u)("muted"), "gray.500"), S2 = (0, u.useMemo)(() => ({ aspectRatio: "1", background: `conic-gradient(${g2} 0%, ${j2} 10%, ${g2} 20%, ${j2} 33%, ${y2} 38%, ${j2} 43%, ${g2} 55%, ${j2} 69%, ${g2} 82%, ${j2} 92%, ${g2} 100%)`, animation: `${F} 5s linear infinite`, "@media (prefers-reduced-motion: reduce)": { display: "none" } }), [g2, j2, y2]), { completed: C2, total: R2, current: M2 } = (0, L.A)(e2), z2 = r2 ? e2.items : M2 ? [M2] : [];
    return (0, t.jsxs)(W.f.div, { role: "button", tabIndex: 0, "aria-expanded": r2, layout: true, initial: false, animate: { borderRadius: r2 ? 16 : 999 }, transition: x2, onLayoutAnimationComplete: () => p2(false), onClick: () => {
      p2(true), l2();
    }, onKeyDown: (e3) => {
      ("Enter" === e3.key || " " === e3.key) && (e3.preventDefault(), p2(true), l2());
    }, style: { position: "relative", pointerEvents: "auto", cursor: "pointer", maxWidth: "calc(100% - 70px)", width: r2 ? "calc(100% - 70px)" : void 0, display: "block", padding: 0, border: "none", background: "none", textAlign: "start", font: "inherit" }, children: [(0, t.jsx)(n.f, { "aria-hidden": true, position: "absolute", inset: "-3px", borderRadius: "inherit", bg: b2, filter: "blur(10px)", opacity: v2, transition: "opacity 0.4s ease" }), (0, t.jsxs)(N, { layout: true, transition: x2, position: "relative", borderRadius: "inherit", p: "1.5px", bg: g2, boxShadow: "sm", overflow: "hidden", children: [h2 && (0, t.jsx)(n.f, { "aria-hidden": true, position: "absolute", top: "50%", insetStart: "50%", w: "180%", opacity: 0.65, sx: S2 }), (0, t.jsx)(N, { layout: true, transition: x2, position: "relative", borderRadius: "inherit", bg: m2, ps: r2 ? 5 : a2 ? 4 : 3, pe: r2 ? 5 : a2 ? "5px" : 3, py: r2 ? 4 : `${H(!!a2)}px`, children: (0, t.jsxs)(W.f.div, { layout: true, transition: x2, style: { display: "flex", flexDirection: r2 ? "column" : "row", alignItems: r2 ? "stretch" : "center", gap: r2 ? 0 : "8px", minWidth: 0 }, children: [(0, t.jsxs)(W.f.div, { layout: true, transition: x2, style: { display: "flex", alignItems: "center", justifyContent: r2 ? "space-between" : void 0, gap: "6px", flexShrink: 0, width: r2 ? "100%" : void 0, paddingBottom: 6 * !!r2 }, children: [(0, t.jsx)(W.f.div, { layout: "position", transition: x2, children: (0, t.jsx)(o.f, { fontSize: "sm", lineHeight: "20px", fontWeight: "bold", color: k2, children: (0, t.jsx)(_.O, { id: "-0ZWYC" }) }) }), (0, t.jsx)(W.f.div, { layout: "position", transition: x2, children: (0, t.jsxs)(o.f, { fontSize: "sm", lineHeight: "20px", color: w2, whiteSpace: "nowrap", children: [C2, "/", R2] }) })] }), (0, t.jsx)(W.f.div, { layout: true, transition: x2, style: { display: "flex", flexDirection: "column", flex: 1, minWidth: 0, maxHeight: r2 ? "40vh" : void 0, overflowY: r2 ? "auto" : void 0, marginBottom: r2 && a2 ? 10 : 0 }, children: (0, t.jsx)(T.f, { initial: false, mode: "popLayout", children: z2.map((e3, n2) => e3.id === M2?.id ? (0, t.jsx)(K, { item: e3, headline: !r2, transition: x2 }, e3.id) : (0, t.jsx)(W.f.div, { layout: true, initial: { opacity: 0, y: -4 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, transition: { duration: 0 } }, transition: { duration: 0.15, delay: 0.03 * n2 }, children: (0, t.jsx)(K, { item: e3, headline: false, transition: x2 }) }, e3.id)) }) }), a2 && (0, t.jsx)(W.f.div, { layout: true, transition: x2, style: { display: "flex", flexShrink: 0, alignSelf: r2 ? "flex-end" : "center" }, children: (0, t.jsx)(E.E, { label: a2, disabledReason: c2, onClick: d2 }) })] }) })] })] });
  }, U = { duration: 0.18, ease: "easeOut" }, G = (0, u.memo)(function({ todos: e2, active: r2 = false, jumpToBottom: o2, sentCount: s2 = 0, ctaLabel: l2, ctaDisabledReason: c2, onCtaClick: d2 }) {
    var f2;
    let [p2, x2] = (0, u.useState)(false), h2 = (0, u.useCallback)(() => x2((e3) => !e3), []), { accent: m2, bg: g2, hoverBg: j2, border: y2 } = (0, O.t)(), b2 = (0, I.S)("agentDetachedAlerts"), v2 = null !== e2, k2 = v2 || !!l2;
    (0, u.useEffect)(() => {
      v2 || x2(false);
    }, [v2]), (0, u.useEffect)(() => {
      x2(false);
    }, [s2]);
    let S2 = k2 ? { opacity: 0, width: 0 } : { opacity: 0 };
    return (0, t.jsx)(n.f, { [w.z]: "", position: "sticky", bottom: 0, mt: "auto", h: `${f2 = !!l2, (v2 ? (f2 ? E.n : 20) + 2 * H(f2) + 3 : f2 ? E.n : 24) + 8 + 14}px`, zIndex: 2, pointerEvents: "none", clipPath: "inset(-100vh 0)", children: (0, t.jsxs)(i.f, { position: "absolute", insetStart: 0, insetEnd: 0, bottom: "14px", justify: "center", align: "flex-end", children: [!e2 && l2 && (0, t.jsx)(n.f, { pointerEvents: "auto", children: (0, t.jsx)(E.E, { label: l2, disabledReason: c2, onClick: d2 }) }), e2 && (0, t.jsx)(X, { todos: e2, active: r2, expanded: p2, onToggle: h2, ctaLabel: l2, ctaDisabledReason: c2, onCtaClick: d2 }), (0, t.jsx)(T.f, { initial: false, children: o2 && !p2 && (0, t.jsx)(W.f.div, { initial: S2, animate: k2 ? { opacity: 1, width: 32 } : { opacity: 1 }, exit: S2, transition: U, style: { display: "flex", justifyContent: "flex-end", overflow: "hidden", flexShrink: 0, alignSelf: "center", y: b2 ? "-0.5rem" : 0 }, children: (0, t.jsx)(R.f, { "aria-label": z.X._({ id: "oOi11l" }), icon: (0, t.jsx)(a.f, { icon: M.FG }), size: "xs", variant: "plain", color: m2, bg: g2, borderColor: y2, _hover: { bg: j2 }, _active: { bg: j2 }, boxShadow: "sm", flexShrink: 0, pointerEvents: "auto", onClick: o2 }) }, "jump") })] }) });
  });
  var V = e.i(602673);
  let Y = [], q = (0, u.memo)(function({ messages: e2, streamingMessage: k2, toolUpdates: R2, isStreaming: M2, slowModelMessage: z2 = false, showThinking: T2 = false, errorMessage: W2, stopReason: I2, emptyState: E2, footer: A2, connectorResolution: _2, researchRuns: L2, onOpenResearch: F2, onOpenFile: N2, files: $2, fileUrl: P2, onSendMessage: H2, renderAriLink: D2, todos: B2 = null, sentCount: K2 = 0, ctaLabel: X2 = null, ctaDisabledReason: U2, onCtaClick: q2, toolResults: J2, panes: Q2, getPanes: Z, turnRatingSessionId: ee = null, topInset: et = 2 }) {
    var en;
    let ei, er, eo = (0, u.useRef)(null), es = (0, f.c)(), el = (0, u.useMemo)(() => es?.enabled ? es.entries.map((e3) => e3.approval) : [], [es?.enabled, es?.entries]), ea = (0, u.useRef)(false), ec = e2.length, { containerRef: ed, showJump: eu, isAtTop: ef, pin: ep } = (0, w.p)({ streaming: M2 ?? false, preserveBottom: true }), ex = (0, C.L)(), eh = eu ? ep : void 0;
    (0, u.useEffect)(() => {
      let e3 = eo.current;
      !e3 || 0 !== ec && (ea.current || (e3.scrollTop = e3.scrollHeight, ea.current = true));
    }, [ec]);
    let em = e2.reduce((e3, t2) => "user" === t2.role ? e3 + 1 : e3, 0), eg = (0, u.useRef)(null);
    (0, u.useEffect)(() => {
      let e3 = eg.current;
      eg.current = em, null != e3 && em > e3 && ep();
    }, [em, ep]);
    let ej = (0, u.useMemo)(() => (0, V.R)(e2, J2), [e2, J2]), ey = (0, y.f)(), eb = _2?.resolutionId, ev = (0, u.useMemo)(() => ({ debug: ex, showThinking: T2, slowModel: z2, canRenderBlock: S.r, shownConnectorResolutionId: eb }), [ex, T2, z2, eb]), ek = (0, u.useMemo)(() => (0, c.C)({ messages: e2, streamingMessage: k2 ?? void 0, isStreaming: M2 ?? false, toolResults: ej, toolUpdates: R2, connectorApprovals: el }, { gates: ey, collectDebugGroups: ex }), [e2, k2, M2, ej, R2, el, ey, ex]), ew = (en = (0, u.useMemo)(() => (0, h.f)(ek, ev), [ek, ev]), ei = (0, u.useRef)([]), er = en.map((e3, t2) => {
      let n2 = ei.current[t2];
      return null != n2 && (0, c.w)(n2, e3) ? n2 : e3;
    }), ei.current = er, er), eS = (0, u.useMemo)(() => new Set(ek.items.flatMap((e3) => "activity" === e3.type && e3.isError ? [e3.id] : [])), [ek]), eC = (0, u.useMemo)(() => ew.some((e3) => "activity" === e3.type && "connectorResearch" === e3.activityType && void 0 !== e3.customServerId || "connectorWrite" === e3.type && void 0 !== (0, d.f)(e3.toolName)), [ew]), eO = M2 ?? false, eR = (0, u.useMemo)(() => !ee || eO || W2 ? null : (0, v.k)(e2), [ee, eO, W2, e2]), eM = ew.findLastIndex((e3) => "user" === e3.type), ez = (0, s.W)((0, O.u)("body"), "inherit"), eT = (0, x.f)(ew);
    return (0, t.jsx)(n.f, { ref: (e3) => {
      eo.current = e3, ed(e3);
    }, flex: 1, minH: 32, minW: 0, overflowY: "auto", color: ez, sx: (0, p.f)({ isAtTop: ef, hasOverflow: eu }), children: (0, t.jsxs)(i.f, { direction: "column", minH: "100%", children: [(0, t.jsxs)(n.f, { pt: et, flex: "1 0 auto", children: [0 === e2.length && !k2 && !A2 && E2, (0, t.jsx)(j.x, { enabled: eC, children: ew.map((e3, n2) => {
      let i2 = ew[n2 + 1];
      return (0, t.jsx)(m.f, { part: e3, trailingMentions: "text" === e3.type && i2?.type === "blockMentions" ? i2.refs : null, hidden: "blockMentions" === e3.type && ew[n2 - 1]?.type === "text", debug: ex, onOpenFile: N2, files: $2, fileUrl: P2, onSendMessage: H2, renderAriLink: D2, researchRuns: L2 ?? Y, onOpenResearch: F2, connectsToNext: eT.connectsToNext[n2], connectsToNarration: eT.connectsToNarration[n2], connectsToPrevious: eT.connectsToPrevious[n2], getPanes: Z, superseded: "sidecars" === e3.type && n2 < eM, panes: "activity" !== e3.type || "createGamma" !== e3.activityType || e3.isCompleted || eS.has(e3.id) ? void 0 : Q2, connectorResolutionCard: "connectorResolution" === e3.type ? _2?.card : void 0 }, "connectorApproval" === e3.type ? e3.approval.id : `p-${n2}`);
    }) }), W2 && "aborted" !== I2 && !ew.slice(ew.findLastIndex((e3) => "user" === e3.type) + 1).some((e3) => "error" === e3.type && e3.text === W2) && (0, t.jsxs)(r.f, { justify: "center", color: "red.500", fontSize: "sm", py: 2, children: [(0, t.jsx)(a.f, { icon: l.nA, fontSize: "13px" }), (0, t.jsx)(o.f, { fontWeight: "semibold", children: (0, g.f)(W2, ex) })] }), eR && ee && (0, t.jsx)(b.f, { harnessSessionId: ee, turn: eR }, eR.turnKey), A2] }), (0, t.jsx)(G, { todos: B2, active: eO, jumpToBottom: eh, sentCount: K2, ctaLabel: X2, ctaDisabledReason: U2, onCtaClick: q2 })] }) });
  }), J = (0, u.memo)(function(e2) {
    return (0, t.jsx)(k.f, { children: (0, t.jsx)(q, { ...e2 }) });
  });
  e.s(["f", 0, J], 297669);
  var Q = e.i(852439);
  e.s(["f", () => Q.i], 639918);
}, 333195, 692947, 375980, 940095, 592336, (e) => {
  "use strict";
  let t = { activity: "runsThrough", debugToolCallGroup: "runsThrough", thinkingStep: "runsThrough", fallbackActivityNarration: "endsHere", user: "none", harnessInstruction: "none", text: "none", blockMentions: "none", research: "none", sidecars: "none", error: "none", stopped: "none", connectorApproval: "none", connectorWrite: "none", connectorResolution: "none" };
  e.s(["f", 0, (e2) => {
    let n2 = e2.map((e3) => t[e3.type]);
    return { connectsToNext: n2.map((e3, t2) => "runsThrough" === n2[t2 + 1]), connectsToPrevious: n2.map((e3, t2) => "runsThrough" === n2[t2 - 1]), connectsToNarration: n2.map((e3, t2) => "runsThrough" === e3 && "endsHere" === n2[t2 + 1]) };
  }], 333195);
  var n = e.i(391398), i = e.i(428683), r = e.i(555145), o = e.i(887527), s = e.i(524473), l = e.i(575084), a = e.i(541075), c = e.i(358280), d = e.i(191788), u = e.i(956783), f = e.i(966703), p = e.i(408122);
  let x = (e2, t2) => t2 ? e2 : /restarted before this turn completed/i.test(e2) ? p.X._({ id: "97jCFu" }) : p.X._({ id: "D2AZQg" });
  e.s(["f", 0, x], 692947);
  var h = e.i(980435), m = e.i(849959), g = e.i(970346), j = e.i(879913), y = e.i(530521), b = e.i(721145), v = e.i(889150), k = e.i(862462), w = e.i(24951), S = e.i(129165), C = e.i(589123), O = e.i(752190), R = e.i(142981), M = e.i(963185), z = e.i(200685), T = e.i(832680);
  let W = (0, d.memo)(function({ part: e2, connectsToNext: t2 = false, connectsToNarration: l2 = false, connectsToPrevious: c2 = false }) {
    let { live: u2, body: f2 } = e2, x2 = e2.title ?? p.X._({ id: "AUV-TY" }), h2 = "" !== f2, m2 = (0, z.f)({ live: u2, keepOpen: false, toggleable: h2 }), W2 = (0, j.f)(), I2 = (0, y.s)("colors", R.E), E2 = u2 ? "" : (0, T.W)(f2), A2 = (0, d.useRef)(null), [_2, L2] = (0, d.useState)(true);
    return (0, d.useLayoutEffect)(() => {
      let e3 = A2.current;
      u2 && _2 && e3 && (e3.scrollTop = e3.scrollHeight);
    }, [u2, _2, f2, m2.open]), (0, n.jsx)(i.f, { "data-testid": "thinking-step-row", px: k.C, my: 1, animation: u2 ? (0, O.F)(W2) : void 0, children: (0, n.jsxs)(i.f, { className: "chakra-dont-set-collapse", position: "relative", overflow: "visible", _before: (0, M.d)({ connectsToNext: t2, connectsToNarration: l2, open: m2.open }), children: [(0, n.jsx)(r.f, { as: h2 && !u2 ? "button" : void 0, type: h2 && !u2 ? "button" : void 0, onClick: h2 && !u2 ? m2.toggle : void 0, "aria-expanded": h2 ? m2.open : void 0, "data-group": true, w: "calc(100% + 12px)", mx: "-6px", px: "6px", h: `${R.j}px`, textAlign: "start", borderRadius: `${R.o}px`, cursor: h2 && !u2 ? "pointer" : "default", _focusVisible: { outline: "none", boxShadow: `0 0 0 2px ${I2}` }, children: (0, n.jsx)(C.f, { flex: "1", icon: S.k, status: u2 ? "live" : "done", containLiveMark: h2 || c2, overflowTooltip: false, labelKey: u2 ? `${x2}-live` : x2, label: u2 ? `${x2}...` : (0, n.jsxs)(n.Fragment, { children: [x2, "" !== E2 && (0, n.jsx)(o.f, { as: "span", fontWeight: "normal", color: (0, w.u)("muted"), children: ` \xB7 ${E2}` })] }), endElement: h2 && !u2 && (0, n.jsx)(i.f, { fontSize: "12px", transition: (0, O.a)(W2), transform: m2.open ? "rotate(180deg)" : "rotate(0deg)", children: (0, n.jsx)(a.f, { icon: s.dH }) }), _groupHover: u2 ? void 0 : { color: (0, w.u)("ink") } }) }), h2 && (0, n.jsx)(g.f, { in: m2.open, animateOpacity: true, unmountOnExit: true, children: (0, n.jsx)(i.f, { ps: "16px", pt: "2px", pb: "6px", children: (0, n.jsx)(i.f, { "data-testid": "thinking-step-body", fontSize: "12.5px", lineHeight: "1.5", color: (0, w.u)("muted"), px: "8px", ...u2 ? { ref: A2, maxH: "112px", overflowY: "auto", overscrollBehavior: "contain", onScroll: (e3) => {
      let t3 = e3.currentTarget;
      L2(t3.scrollHeight - t3.scrollTop - t3.clientHeight <= 8);
    }, sx: _2 ? { maskImage: "linear-gradient(to bottom, transparent 0, black 28px)" } : void 0 } : {}, children: (0, n.jsx)(b.f, { content: u2 ? (0, v.f)(f2) : f2 }) }) }) })] }) });
  });
  var I = e.i(892194), E = e.i(654656);
  e.i(709366);
  var A = e.i(114178), A = A, _ = e.i(686736);
  let L = ({ refs: e2, onOpen: t2, bare: r2 = false }) => {
    let o2 = (0, I.W)("white", "elevation.2"), s2 = (0, I.W)((0, w.u)("border"), "whiteAlpha.300"), l2 = (0, A.y)(e2).flatMap((e3) => {
      let t3, n2, i2 = (t3 = (0, _.X)(e3), n2 = t3?.definition.block, t3 && n2 ? { ref: e3, ari: t3.ari, Renderer: n2.renderer } : null);
      return i2 ? [i2] : [];
    });
    if (0 === l2.length) return null;
    let a2 = (0, n.jsx)(E.f, { spacing: 2, align: "stretch", children: l2.map(({ ref: e3, ari: l3, Renderer: a3 }) => {
      let c2 = (0, n.jsx)(a3, { ariRef: e3, ari: l3, compact: false, onOpen: t2 ? () => t2(e3) : void 0 });
      return r2 ? (0, n.jsx)(d.Fragment, { children: c2 }, e3) : (0, n.jsx)(i.f, { w: "100%", bg: o2, border: "1px solid", borderColor: s2, borderRadius: "xl", p: 2, children: c2 }, e3);
    }) });
    return r2 ? a2 : (0, n.jsx)(i.f, { px: k.C, pt: 3, pb: 1, children: a2 });
  };
  var F = e.i(147349);
  e.i(574930);
  var N = e.i(139286), N = N, $ = N;
  e.i(323641);
  var P = e.i(829789), H = e.i(961260), D = e.i(400468), B = e.i(829549), K = e.i(301147), X = e.i(357120);
  let U = H.z.object({ steps: D.z.array(H.z.object({ tool: B.z.string(), status: B.z.string(), args: K.z.unknown().optional(), result: K.z.unknown().optional() })) }), G = H.z.object({ content: D.z.array(H.z.object({ type: B.z.string(), text: B.z.string().optional() })) }), V = ({ block: e2, result: t2, update: l2, runs: u2, onOpenResearch: f2 }) => {
    let p2 = t2?.details ?? l2, x2 = "object" != typeof p2 || null === p2 || "string" != typeof p2.runId || "object" != typeof p2.researchRun || null === p2.researchRun ? null : { runId: p2.runId }, h2 = x2 ? u2.find((e3) => e3.runId === x2.runId) ?? null : null, m2 = (0, d.useMemo)(() => (function(e3) {
      let t3 = U.safeParse(e3);
      if (!t3.success) return 0;
      let n2 = /* @__PURE__ */ new Set();
      for (let e4 of t3.data.steps) if ("done" === e4.status) {
        if (e4.tool === P.f.WebFetch) {
          let t4 = N.c.safeParse(e4.args);
          t4.success && n2.add(t4.data.url);
        } else if (e4.tool === P.f.WebSearch) {
          let t4, i2 = G.safeParse(e4.result);
          if (!i2.success) continue;
          try {
            t4 = JSON.parse(i2.data.content.map((e5) => e5.text ?? "").join(""));
          } catch {
            continue;
          }
          let r2 = $.k.safeParse(t4);
          if (!r2.success) continue;
          for (let e5 of r2.data.results) n2.add(e5.url);
        }
      }
      return n2.size;
    })(p2), [p2]), g2 = void 0 !== t2, j2 = null == h2 ? null : "running" === h2.status && g2 ? "interrupted" : h2.status, y2 = "string" == typeof e2.arguments.title ? e2.arguments.title : "", b2 = (0, X.D)(h2?.title || y2 || "Research"), v2 = (0, I.W)("white", "elevation.2"), k2 = (0, I.W)((0, w.u)("border"), "whiteAlpha.300"), S2 = (0, I.W)((0, w.u)("muted"), "gray.400"), C2 = ((e3, t3, n2) => {
      let [i2, r2] = (0, d.useState)(() => Date.now());
      (0, d.useEffect)(() => {
        if (!n2) return;
        let e4 = setInterval(() => r2(Date.now()), 3e4);
        return () => clearInterval(e4);
      }, [n2]);
      let o2 = Date.parse(e3), s2 = n2 ? i2 : void 0 === t3 ? 0 / 0 : Date.parse(t3);
      if (Number.isNaN(o2) || Number.isNaN(s2)) return "";
      let l3 = Math.floor(Math.max(0, s2 - o2) / 6e4);
      return l3 < 1 ? "<1m" : l3 < 60 ? `${l3}m` : `${Math.floor(l3 / 60)}h ${l3 % 60}m`;
    })(h2?.startedAt ?? "", h2?.endedAt, "running" === j2), O2 = null != x2 && null != f2;
    return (0, n.jsx)(i.f, { as: O2 ? "button" : "div", onClick: O2 ? () => f2(x2.runId) : void 0, textAlign: "start", w: "100%", maxW: "360px", bg: v2, border: "1px solid", borderColor: k2, borderRadius: "xl", px: 4, py: 3, cursor: O2 ? "pointer" : "default", _hover: O2 ? { borderColor: "gray.300" } : void 0, children: (0, n.jsxs)(r.f, { spacing: 3, align: "center", children: [(0, n.jsxs)(E.f, { align: "stretch", spacing: 1, flex: 1, minW: 0, children: [(0, n.jsx)(o.f, { fontWeight: "semibold", fontSize: "sm", noOfLines: 1, children: b2 }), (0, n.jsx)(r.f, { spacing: 1.5, fontSize: "xs", color: S2, minW: 0, children: null != h2 || g2 ? null == h2 && t2?.isError ? (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(i.f, { color: "orange.500", children: (0, n.jsx)(a.f, { icon: s.nA, fontSize: "11px" }) }), (0, n.jsx)(o.f, { noOfLines: 1, children: (0, n.jsx)(c.O, { id: "1xiERO" }) })] }) : null == h2 ? (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(a.f, { icon: s.CL, fontSize: "11px" }), (0, n.jsx)(o.f, { noOfLines: 1, children: (0, n.jsx)(c.O, { id: "uMgCUs" }) })] }) : "running" === j2 ? (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(F.f, { size: "xs" }), (0, n.jsxs)(o.f, { noOfLines: 1, children: [(0, n.jsx)(c.O, { id: "hTI34t" }), " ", (0, n.jsx)(c.O, { id: "UgTYJg", values: { sourceCount: m2 } }), C2 && (0, n.jsxs)(n.Fragment, { children: [" \xB7 ", C2] })] })] }) : "done" === j2 ? (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(a.f, { icon: s.CL, fontSize: "11px" }), (0, n.jsxs)(o.f, { noOfLines: 1, children: [(0, n.jsx)(c.O, { id: "uMgCUs" }), " \xB7", " ", (0, n.jsx)(c.O, { id: "UgTYJg", values: { sourceCount: m2 } }), C2 && (0, n.jsxs)(n.Fragment, { children: [" \xB7 ", C2] })] })] }) : (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(i.f, { color: "orange.500", children: (0, n.jsx)(a.f, { icon: s.nA, fontSize: "11px" }) }), (0, n.jsxs)(o.f, { noOfLines: 1, children: [(0, n.jsx)(c.O, { id: "dxyEjQ" }), " \xB7", " ", (0, n.jsx)(c.O, { id: "UgTYJg", values: { sourceCount: m2 } }), C2 && (0, n.jsxs)(n.Fragment, { children: [" \xB7 ", C2] })] })] }) : (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(F.f, { size: "xs" }), (0, n.jsx)(o.f, { noOfLines: 1, children: (0, n.jsx)(c.O, { id: "2sLB_t" }) })] }) })] }), O2 && (0, n.jsx)(i.f, { color: S2, flexShrink: 0, children: (0, n.jsx)(a.f, { icon: s.z1, fontSize: "12px" }) })] }) });
  };
  var Y = e.i(372019), q = e.i(977811), J = e.i(355386), Q = e.i(438821), Z = e.i(818315), ee = e.i(864860), et = e.i(156518);
  e.i(828525);
  var en = e.i(896620), ei = e.i(503478), er = e.i(103104);
  let eo = ({ contexts: e2 }) => (0, n.jsxs)(r.f, { w: "100%", px: k.C, pb: 1, spacing: 1, children: [(0, n.jsx)(ee.f, {}), e2.map((e3, t2) => {
    let r2, o2 = (r2 = e3.source, Object.hasOwn(ei.b, r2) ? ei.b[r2].src : void 0);
    return (0, n.jsx)(en.f, { label: (0, n.jsx)(i.f, { whiteSpace: "pre-line", children: e3.text }), placement: "top", shouldWrapChildren: true, allowMobileTouch: true, children: (0, n.jsxs)(et.E, { size: "sm", variant: "subtle", "data-testid": "message-context-chip", children: [o2 && (0, n.jsx)(Z.f, { src: o2, alt: "", boxSize: 3, me: 1.5 }), "slack" === e3.source ? er.WK : e3.source] }) }, t2);
  })] });
  var es = e.i(265341), el = e.i(602673), ea = e.i(969641), ec = e.i(256266), ed = e.i(259644);
  let eu = (e2) => e2 && "object" == typeof e2 && "string" == typeof e2.path && e2.path.length > 0 ? { path: e2.path } : null;
  var ef = e.i(361653), ep = e.i(264561);
  let ex = { "edit-gml": e.i(396507).Q, "compare-gammas": { renderer: ({ details: e2, files: t2, onOpenFile: i2 }) => {
    let [r2, o2] = (0, d.useState)(false);
    return t2 ? (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(ef.f, { onClick: () => {
      e2.resultRef && i2?.(e2.resultRef, e2.title), o2(true);
    }, title: (0, n.jsx)(c.O, { id: "9Vihfn" }), subtitle: e2.title ?? (0, n.jsx)(c.O, { id: "mfXsh8" }) }), r2 && (0, n.jsx)(ep.Y, { onClose: () => o2(false), details: e2, files: t2 })] }) : null;
  }, label: (e2) => e2 ? p.X._({ id: "d4I1Ra", values: { num: e2 } }) : p.X._({ id: "6qvRu8" }), merge: (e2) => e2.flatMap((e3) => {
    let t2 = ((e4) => {
      if (!e4 || "object" != typeof e4) return null;
      let t3 = eu(e4.before), n2 = eu(e4.after);
      if (!t3 || !n2) return null;
      let i2 = "string" == typeof e4.resultRef && (0, ed.s)(e4.resultRef) ? e4.resultRef : void 0;
      return { before: t3, after: n2, ...i2 ? { resultRef: i2 } : {}, ..."string" == typeof e4.title && e4.title.length > 0 ? { title: e4.title } : {} };
    })(e3);
    return t2 ? [t2] : [];
  }), isAvailable: (e2, { hasFiles: t2 }) => t2 && !(0, ec.r)() } }, eh = ({ sidecars: e2, files: t2, fileUrl: o2, onOpenFile: s2, onSendMessage: l2, getPanes: a2, superseded: c2 }) => {
    let [u2, f2] = (0, d.useState)(0), p2 = ((e3, t3) => {
      let n2 = [], i2 = /* @__PURE__ */ new Map();
      for (let r2 of e3) {
        if (!t3[r2.type]?.merge) {
          n2.push({ views: [r2], mergeable: false });
          continue;
        }
        let e4 = i2.get(r2.type);
        if (void 0 === e4) {
          i2.set(r2.type, n2.length), n2.push({ views: [r2], mergeable: true });
          continue;
        }
        n2[e4].views.push(r2);
      }
      return n2.flatMap(({ views: e4, mergeable: n3 }) => {
        let i3 = n3 ? t3[e4[0].type].merge : void 0;
        return i3 ? i3(e4.map((e5) => e5.details)).map((t4, n4) => ({ ...e4[n4] ?? e4[0], details: t4 })) : e4;
      });
    })(e2.filter((e3) => ex[e3.type]), ex).filter((e3) => {
      let n2 = ex[e3.type];
      return n2.isAvailable?.(e3.details, { hasFiles: void 0 !== t2 }) ?? true;
    });
    if (0 === p2.length) return null;
    let x2 = Math.min(u2, p2.length - 1), h2 = p2[x2], m2 = ex[h2.type].renderer;
    return (0, n.jsx)(i.f, { px: k.C, py: 1, children: (0, n.jsxs)(i.f, { w: "100%", children: [p2.length > 1 && (0, n.jsx)(r.f, { spacing: 1, mb: 2, flexWrap: "wrap", children: ((e3) => {
      let t3 = /* @__PURE__ */ new Map();
      for (let n3 of e3) t3.set(n3.type, (t3.get(n3.type) ?? 0) + 1);
      let n2 = /* @__PURE__ */ new Map();
      return e3.map((e4) => {
        let i2 = ex[e4.type]?.label ?? ((t4) => t4 ? `${e4.type} ${t4}` : e4.type), r2 = (n2.get(e4.type) ?? 0) + 1;
        return n2.set(e4.type, r2), (t3.get(e4.type) ?? 0) > 1 ? i2(r2) : i2();
      });
    })(p2).map((e3, t3) => (0, n.jsx)(ea.f, { size: "xs", flexShrink: 0, variant: t3 === x2 ? "solid" : "ghost", onClick: () => f2(t3), children: e3 }, `${p2[t3].toolCallId}-${t3}`)) }), (0, n.jsx)(m2, { details: h2.details, files: t2, fileUrl: o2, onOpenFile: s2, onSendMessage: l2, getPanes: a2, superseded: c2 }, `${x2}-${h2.toolCallId}`)] }) });
  }, em = (0, d.memo)(function({ part: e2, trailingMentions: t2, hidden: d2, debug: p2, onOpenFile: g2, files: j2, fileUrl: y2, onSendMessage: b2, renderAriLink: v2, researchRuns: w2, onOpenResearch: S2, connectsToNext: C2, connectsToNarration: O2, connectsToPrevious: R2, panes: M2, getPanes: z2, superseded: T2, connectorResolutionCard: I2 }) {
    switch (e2.type) {
      case "connectorApproval":
        return (0, n.jsx)(i.f, { px: k.C, py: 1, children: (0, n.jsx)(u.f, { approval: e2.approval, isInAgentChat: true, resultLink: e2.resultLink }) });
      case "connectorWrite":
        return (0, n.jsx)(i.f, { px: k.C, py: 1, children: (0, n.jsx)(f.l, { toolName: e2.toolName, resultLink: e2.resultLink }) });
      case "connectorResolution":
        return (0, n.jsx)(n.Fragment, { children: I2 });
      case "harnessInstruction":
        return (0, n.jsx)(J.z, { message: e2.message });
      case "user":
        return (0, n.jsxs)(n.Fragment, { children: [e2.attachmentMessage && (0, n.jsx)(J.q, { attachmentMessage: e2.attachmentMessage }), (0, n.jsx)(es.f, { raw: (0, el.P)(e2), children: (0, n.jsx)(J.W, { message: e2.message, files: e2.files, attachmentMessage: e2.attachmentMessage, selectedSkills: e2.selectedSkillIds?.map((e3) => ({ skillId: e3 })), skillResults: e2.skillResults, fileUrl: y2, onOpenRef: g2, renderAriLink: v2 }) }), e2.contexts && (0, n.jsx)(eo, { contexts: e2.contexts })] });
      case "text": {
        let r2 = (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(Y.f, { content: e2.text, renderAriLink: v2, streaming: e2.streaming }), e2.streaming && (0, n.jsx)(o.f, { as: "span", opacity: 0.5, children: "\u258B" })] });
        return (0, n.jsx)(es.f, { raw: e2.text, children: (0, n.jsx)(i.f, { px: k.C, py: 1, children: (0, n.jsxs)(q.f, { children: [(0, n.jsx)(i.f, { children: r2 }), t2 && (0, n.jsx)(L, { refs: t2, onOpen: g2, bare: true })] }) }) });
      }
      case "blockMentions":
        if (d2) return null;
        return (0, n.jsx)(L, { refs: e2.refs, onOpen: g2 });
      case "activity":
        return (0, n.jsx)(h.f, { part: e2, connectsToNext: C2, connectsToNarration: O2, connectsToPrevious: R2, panes: M2, onOpenFile: g2, fileUrl: y2 });
      case "debugToolCallGroup":
        return (0, n.jsx)(m.M, { part: e2, connectsToNext: C2, connectsToNarration: O2 });
      case "thinkingStep":
        return (0, n.jsx)(W, { part: e2, connectsToNext: C2, connectsToNarration: O2, connectsToPrevious: R2 });
      case "fallbackActivityNarration":
        return (0, n.jsx)(Q.Y, { part: e2, connectsToPrevious: R2 });
      case "sidecars":
        return (0, n.jsx)(eh, { sidecars: e2.sidecars, files: j2, fileUrl: y2, onOpenFile: g2, onSendMessage: b2, getPanes: z2, superseded: T2 });
      case "research":
        return (0, n.jsx)(i.f, { px: k.C, py: 1, children: (0, n.jsx)(V, { block: e2.block, result: e2.result, update: e2.update, runs: w2, onOpenResearch: S2 }) });
      case "error":
        return (0, n.jsxs)(r.f, { color: "red.500", fontSize: "sm", px: k.C, py: 1, children: [(0, n.jsx)(a.f, { icon: l.nA, fontSize: "13px" }), (0, n.jsx)(o.f, { children: x(e2.text, p2) })] });
      case "stopped":
        return (0, n.jsxs)(r.f, { spacing: 2, color: "gray.500", fontSize: "13px", px: k.C, py: 1, children: [(0, n.jsx)(i.f, { flexShrink: 0, w: "16px", display: "flex", alignItems: "center", justifyContent: "center", children: (0, n.jsx)(a.f, { icon: s.OV, fontSize: "13px" }) }), (0, n.jsx)(o.f, { fontWeight: "medium", children: (0, n.jsx)(c.O, { id: "NnvXp5" }) })] });
    }
  });
  e.s(["f", 0, em], 375980);
  var eg = e.i(186003), ej = e.i(335799), ey = e.i(344233), eb = e.i(216912), ev = e.i(229478);
  let ek = (0, eb.f)(({ rating: e2, setRating: t2, size: i2 = "sm" }, r2) => {
    let { cardBorder: o2 } = (0, ev.Q)();
    return (0, n.jsxs)(ej.f, { size: i2, ref: r2, "data-rating-buttons": true, children: [(0, n.jsx)(en.f, { label: (0, n.jsx)(c.O, { id: "kR82DG" }), placement: "top", children: (0, n.jsx)(ey.f, { "aria-label": p.X._({ id: "kqV4i0" }), color: "poor" === e2 ? "red.600" : void 0, borderWidth: "1px", borderColor: "poor" === e2 ? "red.600" : o2, bg: "poor" === e2 ? "red.100" : void 0, boxShadow: "sm", _hover: { bg: "poor" === e2 ? "red.200" : "red.100", borderColor: "red.600" }, icon: (0, n.jsx)(a.f, { icon: s.Rp }), onClick: (e3) => {
      e3.stopPropagation(), t2("poor");
    } }) }), (0, n.jsx)(en.f, { label: (0, n.jsx)(c.O, { id: "y1GvbS" }), placement: "top", children: (0, n.jsx)(ey.f, { "aria-label": p.X._({ id: "nnIO9F" }), color: "good" === e2 ? "green.600" : void 0, borderWidth: "1px", borderColor: "good" === e2 ? "green.600" : o2, bg: "good" === e2 ? "green.100" : void 0, boxShadow: "sm", _hover: { bg: "good" === e2 ? "green.200" : "green.100", borderColor: "green.600" }, icon: (0, n.jsx)(a.f, { icon: s.OG }), onClick: (e3) => {
      e3.stopPropagation(), t2("good");
    } }) })] });
  });
  ek.displayName = "AgentTurnRatingButtons";
  var ew = e.i(965544);
  e.i(723844);
  var eS = e.i(852439), eS = eS, eC = e.i(455437), eO = e.i(230565), eR = e.i(411977), eM = N, ez = e.i(658580), ez = ez, eT = ez;
  let eW = /* @__PURE__ */ new Set(["generation_start", "generation_workflow", "create_gamma", "edit_workflow", "edit_restore", "write", "edit"]), eI = new Set(Object.values(ez.u)), eE = `bash:${eT.f.AiImages}`, eA = (e2, t2) => {
    if (eW.has(e2.toolName)) return e2.toolName;
    let n2 = t2.get(e2.toolCallId);
    if (void 0 === n2) return null;
    let i2 = (0, eR.f)(n2, eT.f.AiImages);
    return null !== i2 && eI.has(i2.command) ? eE : null;
  }, e_ = /* @__PURE__ */ new Set(["generation_start", "generation_workflow", "create_gamma"]), eL = ({ name: e2, result: t2 }) => "create_gamma" === e2 && void 0 !== t2 && "import" === (0, eM.z)(t2, "source"), eF = (e2) => "user" === e2.role && !(0, eC.f)((0, eO.f)(e2.content)), eN = /* @__PURE__ */ new Map(), e$ = (e2) => eN.get(e2), eP = (e2, t2) => {
    eN.set(e2, t2);
  };
  e.s(["k", 0, (e2) => {
    if (!e2 || 0 === e2.length) return null;
    let t2 = -1;
    for (let n3 = e2.length - 1; n3 >= 0; n3--) if (eF(e2[n3])) {
      t2 = n3;
      break;
    }
    if (-1 === t2) return null;
    let n2 = [], i2 = /* @__PURE__ */ new Map();
    for (let r3 = t2 + 1; r3 < e2.length; r3++) {
      let t3 = e2[r3];
      if ("custom" === t3.role && "gamma.instruction" === t3.customType && t3.display) {
        n2.length = 0, i2.clear();
        continue;
      }
      let o3 = (0, eS.s)(t3);
      if (o3?.activity === "updateGamma") {
        n2.push({ name: "action:layout-applied", id: o3.id, layoutSessionId: o3.layoutSessionId });
        continue;
      }
      if ("assistant" === t3.role) {
        for (let e3 of t3.content) "toolCall" === e3.type && i2.set(e3.id, e3);
        continue;
      }
      if ("toolResult" !== t3.role || t3.isError || void 0 !== (0, eM.z)(t3, "error")) continue;
      let s3 = eA(t3, i2);
      null !== s3 && n2.push({ name: s3, id: t3.toolCallId, result: t3 });
    }
    if (0 === n2.length) return null;
    let r2 = 0;
    for (let n3 = 0; n3 <= t2; n3++) eF(e2[n3]) && (r2 += 1);
    let o2 = n2.map(({ name: e3 }) => e3), s2 = { all: n2.length };
    for (let e3 of o2) s2[e3] = (s2[e3] ?? 0) + 1;
    return { turnKey: `turn:${n2[n2.length - 1].id}`, kind: n2.some(eL) ? "import" : n2.some(({ name: e3 }) => e_.has(e3)) ? "generation" : n2.some(({ name: e3 }) => e3 === eE) ? "image" : "edit", turnIndex: r2, toolCount: s2, toolNames: o2, layoutSessionId: n2.findLast(({ layoutSessionId: e3 }) => e3)?.layoutSessionId };
  }, "E", 0, e$, "s", 0, eP], 940095);
  var eH = e.i(511951), eD = e.i(402261);
  e.i(144786);
  var eB = e.i(849187);
  e.i(195305);
  var eK = e.i(25747), eX = e.i(803223), eU = e.i(594387), eG = e.i(650914), eV = e.i(929508);
  let eY = ({ harnessSessionId: e2, turn: t2 }) => ({ agentType: "Gamma5", generatorVersion: eG.C.Gamma5, harnessSessionId: e2, chatId: e2, messageId: t2.turnKey, interactionId: "", turnIndex: t2.turnIndex, turnKind: t2.kind, toolCount: t2.toolCount, toolNames: t2.toolNames, layoutSessionId: t2.layoutSessionId }), eq = { key: "didnt-follow-prompt", label: (0, n.jsx)(c.O, { id: "Tq32Jp" }) }, eJ = { generation: [eq, { key: "ignored-sources", label: (0, n.jsx)(c.O, { id: "H4M6cG" }) }, { key: "content_quality", label: (0, n.jsx)(c.O, { id: "geq9gH" }) }, { key: "layouts_and_templates", label: (0, n.jsx)(c.O, { id: "5yz5Kl" }) }, { key: "theme_styling", label: (0, n.jsx)(c.O, { id: "nTZNkL" }) }], edit: [eq, { key: "changed-wrong-thing", label: (0, n.jsx)(c.O, { id: "CKh5BG" }) }, { key: "changed-too-much", label: (0, n.jsx)(c.O, { id: "vqCZ4N" }) }, { key: "changed-too-little", label: (0, n.jsx)(c.O, { id: "yjwVyA" }) }, { key: "wrong-layout", label: (0, n.jsx)(c.O, { id: "moXJSM" }) }], image: [eq, { key: "bad-text", label: (0, n.jsx)(c.O, { id: "BNmAIN" }) }, { key: "wrong-style", label: (0, n.jsx)(c.O, { id: "HG712W" }) }, { key: "wrong-colors", label: (0, n.jsx)(c.O, { id: "Lx0mWG" }) }, { key: "bad-people", label: (0, n.jsx)(c.O, { id: "eft1Pc" }) }], import: [{ key: "missing_content", label: (0, n.jsx)(c.O, { id: "n4zPFX" }) }, { key: "inaccurate_content", label: (0, n.jsx)(c.O, { id: "04mUQ2" }) }, { key: "missing_images", label: (0, n.jsx)(c.O, { id: "CLDdsj" }) }, { key: "wrong-layout", label: (0, n.jsx)(c.O, { id: "x2M7iY" }) }, { key: "colors-fonts", label: (0, n.jsx)(c.O, { id: "nTZNkL" }) }] }, eQ = /* @__PURE__ */ new Set(), eZ = (0, d.memo)(function({ harnessSessionId: e2, turn: t2 }) {
    let r2, o2, s2, l2, [a2, c2] = (0, d.useState)(() => e$(t2.turnKey)), u2 = (0, ew.f)();
    (0, d.useEffect)(() => {
      u2 && void 0 === e$(t2.turnKey) && !eQ.has(t2.turnKey) && (eQ.add(t2.turnKey), (0, eV.Q)(eY({ harnessSessionId: e2, turn: t2 })));
    }, [u2, e2, t2]);
    let f2 = (0, d.useCallback)((n2) => {
      c2(n2), eP(t2.turnKey, n2), (0, eV.O)({ ...eY({ harnessSessionId: e2, turn: t2 }), rating: n2 });
    }, [e2, t2]), p2 = (r2 = (0, eB.S)("agentTurnFeedbackToAgent"), o2 = (0, eX.p)(), s2 = (0, eU.L)(), l2 = (0, eK.G)().currentWorkspace?.id, (0, d.useCallback)(async (e3, t3) => {
      let n2 = t3.trim();
      if (!r2 || !o2 || !s2 || !l2 || !n2) return false;
      let i2 = s2.store.getState().selectedId;
      try {
        let { result: t4 } = await (0, eH.f)({ decisionKey: "TurnFeedbackRequest", workspaceId: l2, interactionId: (0, eD.f)(), variables: { rating: e3, text: n2 } }, AbortSignal.timeout(4e3));
        if (!t4?.some((e4) => "predicate" === e4.type && "is_request" === e4.name && "yes" === e4.confidenceLevel) || s2.store.getState().selectedId !== i2) return false;
        return o2(n2), true;
      } catch {
        return false;
      }
    }, [r2, o2, s2, l2])), x2 = (0, d.useCallback)((n2, i2, r3, o3) => {
      let s3 = { harnessSessionId: e2, turn: t2 }, l3 = n2 ?? "poor";
      (0, eV.j)({ ...eY(s3), rating: l3, feedback: i2, tags: r3 }), p2(l3, o3).then((e3) => {
        e3 && (0, eV.Y)({ ...eY(s3), rating: l3 });
      });
    }, [e2, t2, p2]);
    return (0, n.jsx)(i.f, { px: k.C, py: 1, children: (0, n.jsx)(eg.K, { rating: a2, setRating: f2, RatingButtons: ek, size: "xs", trackFeedback: x2, feedbackTags: eJ[t2.kind] }) });
  });
  e.s(["f", 0, eZ], 592336);
}, 669817, (e) => {
  "use strict";
  e.i(723844);
  var t = e.i(885743), n = e.i(639918);
  e.i(574930);
  var i = e.i(649773), r = e.i(191788), o = e.i(594387);
  let s = (e2) => "compactionSummary" === e2.role || "custom" === e2.role && ((0, n.f)(e2) || "gamma.connectedMessageContext" === e2.customType) || (0, t.f)(e2);
  function l(e2) {
    if (!e2?.isStreaming || null !== e2.streamingMessage) return false;
    let t2 = ((e3) => {
      for (let t3 = e3.length - 1; t3 >= 0; t3--) {
        let n2 = e3[t3];
        if (!s(n2)) return n2;
      }
    })(e2.messages);
    return t2?.role === "user" || t2?.role === "toolResult";
  }
  function a(e2) {
    return e2?.role === "assistant" && ("aborted" === e2.stopReason || !!e2.errorMessage || e2.content.some((e3) => "text" === e3.type ? e3.text.trim().length > 0 : "toolCall" === e3.type && !(0, i.f)(e3)));
  }
  e.s(["z", 0, a, "_", 0, l, "H", 0, function(e2) {
    let t2 = (function(e3) {
      let [t3, n3] = (0, r.useState)(false);
      return (0, r.useEffect)(() => {
        if ("connected" !== e3) return void n3(false);
        let t4 = setTimeout(() => n3(true), 1e3);
        return () => clearTimeout(t4);
      }, [e3]), t3;
    })((0, o.H)((e3) => e3.connStatus)), n2 = l(e2), i2 = e2?.streamingMessage?.role === "assistant" && !a(e2.streamingMessage), [s2, c] = (0, r.useState)(false);
    return (0, r.useEffect)(() => {
      if (n2) {
        let e3 = setTimeout(() => c(true), 1e4);
        return () => clearTimeout(e3);
      }
      i2 || c(false);
    }, [n2, i2]), s2 && t2 && !!e2?.isStreaming && (n2 || i2);
  }]);
}, 216246, (e) => {
  "use strict";
  var t = e.i(69939);
  let n = ({ harnessWidth: e2, sidePanelMode: t2, sidePanelWidth: n2 }) => Math.max(0, Math.min(e2 - 16 - 16 - 560 - ("docked" === t2 ? n2 + 16 : 0), 560));
  e.s(["z", 0, 16, "v", 0, 560, "F", 0, 420, "I", 0, 560, "t", 0, 360, "u", 0, 420, "B", 0, 520, "x", 0, 360, "h", 0, n, "o", 0, ({ harnessWidth: e2, chatVisible: t2, chatWidth: n2 }) => Math.max(360, Math.min(e2 - (t2 ? n2 + 16 : 16) - 16 - 560 - 16, 520)), "f", 0, ({ harnessWidth: e2, chatRequested: i, centerOpen: r, sidePanelOpen: o, chatPreferredWidth: s, sidePanelPreferredWidth: l, hasUserResize: a, sidePanelPrefersDockOverDrawer: c = false }) => {
    let d = (0, t.O)(l, 360, 520), u = r ? n({ harnessWidth: e2, sidePanelMode: "closed", sidePanelWidth: d }) : Math.max(0, Math.min(e2 - 16 - 16 - (o ? d + 16 : 0), 560)), f = u >= 360, p = i && f, x = (0, t.O)(s, 360, Math.max(360, u)), h = p ? x + 16 : 16, m = e2 - h - 16 - d - 16, g = m >= 640 && m >= Math.max(x, d) + 64, j = o ? !r || g || (a || c) && m >= 560 ? "docked" : "drawer" : "closed";
    return { chatVisible: p, chatFits: f, chatWidth: x, centerWidth: Math.max(0, "docked" === j ? m : e2 - h - 16), sidePanelMode: j, sidePanelWidth: d };
  }]);
}, 494922, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(969641), i = e.i(349904), r = e.i(918228), o = e.i(887527), s = e.i(358280), l = e.i(275885), a = e.i(191788);
  class c extends a.Component {
    state = { hasError: false };
    static getDerivedStateFromError() {
      return { hasError: true };
    }
    componentDidCatch(e2, t2) {
      console.error("[AgentErrorBoundary]", e2, t2?.componentStack), l.y(e2, { extra: { componentStack: t2?.componentStack } });
    }
    render() {
      return this.state.hasError ? (0, t.jsx)(i.V, { flex: 1, w: "100%", h: "100%", minH: 0, p: 6, children: (0, t.jsxs)(r.f, { spacing: 3, textAlign: "center", children: [(0, t.jsx)(o.f, { fontWeight: "medium", children: (0, t.jsx)(s.O, { id: "uPqz3T" }) }), (0, t.jsx)(n.f, { type: "button", size: "sm", variant: "outline", onClick: () => this.setState({ hasError: false }), children: (0, t.jsx)(s.O, { id: "edeO5J" }) })] }) }) : this.props.children;
    }
  }
  e.s(["f", 0, c]);
}, 929966, (e) => {
  "use strict";
  let t = ["pending", "in_progress", "completed", "cancelled"], n = (e2) => "string" == typeof e2 && t.includes(e2), i = (e2, t2) => "string" == typeof e2 && e2.trim().length > 0 ? e2.trim() : "string" == typeof t2 ? t2.trim() : "", r = (e2) => {
    if ("object" != typeof e2 || null === e2) return null;
    let { revision: t2, todos: r2 } = e2;
    if ("number" != typeof t2 || !Number.isFinite(t2) || !Array.isArray(r2)) return null;
    let o = [];
    for (let e3 of r2) {
      if ("object" != typeof e3 || null === e3) return null;
      let { id: t3, content: r3, status: s, uiSummary: l } = e3;
      if ("string" != typeof t3 || !n(s)) return null;
      let a = i(l, r3);
      if (0 === a.length) return null;
      o.push({ id: t3, label: a, status: s });
    }
    return { revision: t2, items: o };
  };
  e.s(["C", 0, (e2) => {
    let t2 = ((e3) => {
      for (let t3 = e3.length - 1; t3 >= 0; t3--) {
        let n2 = e3[t3];
        if ("toolResult" !== n2.role || "todo" !== n2.toolName || n2.isError) continue;
        let i2 = r(n2.details);
        if (i2) return i2;
      }
      return null;
    })(e2);
    return t2 && t2.items.some((e3) => "completed" !== e3.status && "cancelled" !== e3.status) ? t2 : null;
  }, "A", 0, (e2) => {
    let { items: t2 } = e2, n2 = t2.find((e3) => "pending" === e3.status || "in_progress" === e3.status) ?? null;
    return { completed: t2.filter((e3) => "completed" === e3.status).length, total: t2.length, current: n2 };
  }]);
}, 195525, 819516, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), i = e.i(613616);
  e.s(["s", 0, 400, "j", 0, 16, "m", 0, 16, "X", 0, 4, "k", 0, 50], 819516), e.s(["f", 0, function({ gap: e2, isResizing: r, hidden: o, onMouseDown: s, onDoubleClick: l }) {
    return (0, t.jsx)(i.f, { h: "100%", borderRadius: "base", w: `${e2}px`, flexShrink: 0, justify: "center", align: "center", cursor: o ? "default" : "col-resize", bg: r ? "blackAlpha.200" : "transparent", _hover: o ? void 0 : { bg: "blackAlpha.100" }, transitionProperty: "background, opacity", transitionDuration: "normal", opacity: o ? 0 : void 0, pointerEvents: o ? "none" : void 0, style: null != o ? { transition: o ? "opacity 100ms ease-out" : "opacity 400ms ease-out 400ms" } : void 0, role: "group", onMouseDown: s, onDoubleClick: l, children: (0, t.jsx)(n.f, { bg: "gray.400", borderRadius: "full", w: "4px", h: 10, opacity: 0.8 * !!r, _groupHover: { opacity: 0.6 }, transitionProperty: "opacity", transitionDuration: "normal" }) });
  }], 195525);
}, 69939, (e) => {
  "use strict";
  var t = e.i(191788), n = e.i(792565);
  function i(e2, t2) {
    let n2, i2;
    return "number" == typeof e2 ? e2 : "function" == typeof e2 ? e2(t2) : (i2 = (n2 = [...e2].sort((e3, t3) => t3.above - e3.above)).find((e3) => t2 >= e3.above), i2?.width ?? n2[n2.length - 1].width);
  }
  function r(e2, t2, n2) {
    let i2 = Math.max(e2, t2);
    return null != n2 ? Math.min(i2, n2) : i2;
  }
  e.s(["O", 0, r, "b", 0, i, "n", 0, function({ storageKey: e2, paneId: o, defaultWidth: s, minWidth: l, maxWidth: a }) {
    let c = `${e2}-${o}-width`, [d, u] = (0, n.j)(c, null), [f, p] = (0, t.useState)(window.innerWidth);
    (0, t.useEffect)(() => {
      let e3 = () => p(window.innerWidth);
      return window.addEventListener("resize", e3), () => window.removeEventListener("resize", e3);
    }, []);
    let x = i(s, f), h = r(d ?? x, l, a);
    return { width: h, setWidth: (0, t.useCallback)((e3) => {
      u(r(e3, l, a));
    }, [u, l, a]), reset: (0, t.useCallback)(() => {
      u(null);
    }, [u]), hasUserOverride: null != d };
  }]);
}, 591165, (e) => {
  "use strict";
  var t = e.i(191788), n = e.i(819516);
  e.s(["f", 0, function({ currentWidth: e2, minWidth: i, maxWidth: r, direction: o, onResize: s, onResizeEnd: l, onSnapClose: a, onDoubleClick: c }) {
    let [d, u] = (0, t.useState)(false), f = (0, t.useRef)(0), p = (0, t.useRef)(0), x = (0, t.useRef)(s), h = (0, t.useRef)(l), m = (0, t.useRef)(a), g = (0, t.useRef)(i), j = (0, t.useRef)(r), y = (0, t.useRef)(o), b = (0, t.useRef)(false), v = (0, t.useRef)(false);
    x.current = s, h.current = l, m.current = a, g.current = i, j.current = r, y.current = o;
    let k = (0, t.useCallback)((t2, n2) => {
      t2.preventDefault(), u(true), f.current = t2.clientX, p.current = n2 ?? e2, b.current = false, v.current = false;
    }, [e2]), w = (0, t.useCallback)((e3) => {
      e3.preventDefault(), c?.();
    }, [c]);
    return (0, t.useEffect)(() => {
      if (!d) return;
      let e3 = null, t2 = (e4) => {
        let t3, i3, r3 = (t3 = e4 - f.current, i3 = "left" === y.current ? t3 : -t3, p.current + i3);
        if (r3 < n.k && m.current) return v.current || m.current(), v.current = true, u(false), null;
        let o2 = Math.min(Math.max(r3, g.current), j.current);
        return x.current(o2), o2;
      }, i2 = (n2) => {
        n2.preventDefault(), n2.clientX !== f.current && (b.current = true), b.current && null === e3 && (e3 = requestAnimationFrame(() => {
          t2(n2.clientX), e3 = null;
        }));
      }, r2 = (n2) => {
        if (null !== e3 && (cancelAnimationFrame(e3), e3 = null), !b.current || v.current) return void u(false);
        let i3 = t2(n2.clientX);
        null != i3 && h.current?.(i3), u(false);
      };
      return document.addEventListener("mousemove", i2), document.addEventListener("mouseup", r2), document.body.style.cursor = "col-resize", document.body.style.userSelect = "none", () => {
        null !== e3 && cancelAnimationFrame(e3), document.removeEventListener("mousemove", i2), document.removeEventListener("mouseup", r2), document.body.style.cursor = "", document.body.style.userSelect = "";
      };
    }, [d]), { isResizing: d, startResize: k, handleDoubleClick: w };
  }]);
}]);
