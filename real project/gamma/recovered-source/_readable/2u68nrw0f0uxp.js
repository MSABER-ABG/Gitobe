;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "09c21fd4-c92e-6da5-e02b-b80bdd8c3d0e");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 441956, 191452, 208408, 865140, (e) => {
  "use strict";
  var i = e.i(391398), n = e.i(428683), t = e.i(887527), s = e.i(723844), l = e.i(488521), r = e.i(408122), a = e.i(191788), o = e.i(730943), c = e.i(973886), d = e.i(435465), u = e.i(215448), f = e.i(100623), p = e.i(498698), h = e.i(865201), x = e.i(282482), b = e.i(580537), g = e.i(56721), m = e.i(815408), S = e.i(957233), j = e.i(165106), v = e.i(421937), k = e.i(331943), C = e.i(652496), R = e.i(387157), w = e.i(245828), I = e.i(751104), A = e.i(594387), E = e.i(291702), _ = e.i(655942), y = e.i(158439), M = e.i(708848), O = e.i(654570);
  let H = ({ kbInset: e10, isCollapsed: s2, onExpand: H2, expandArrow: T2 = false, onSubmit: W2, isStreaming: P2 = false, onStop: F2, allowAttach: L2 = true, disabled: D2 = false, sendDisabled: z2 = false, resume: X2 = false, requireText: B2 = false, placeholder: U2, collapsedPlaceholder: N2, isHidden: V2 = false, queue: G2, creditWarning: q2 = null, hideCreditWarning: $2 = false, prefill: Y2, workspaceId: Z2, deepResearch: K2, sessionId: J2, notice: Q2, client: ee2, hintsPrewarm: ei2, onPrepareResume: en2 }) => {
    let { isEditing: et2 } = (0, g.l)(), es2 = (0, v.p)(), el2 = (0, M.F)(ee2, J2, (e11) => e11?.capabilities?.includes(l.f) ?? false), er2 = (0, a.useRef)(null), ea2 = (0, O.b)(), [eo2] = (0, a.useState)(() => {
      let e11 = ea2?.composerDraft;
      return e11 && (!J2 || e11.handoff) ? e11 : null;
    }), ec2 = (0, I.f)({ initialStaged: eo2?.attachments, allowAttach: L2, disabled: D2, client: ee2, sessionId: J2 }), { onBrowse: ed2, onViewAttachment: eu2, attachBrowserModal: ef2 } = (0, R.f)({ staged: ec2.staged, setStaged: ec2.setStaged, client: ee2, sessionId: J2 }), ep2 = { surface: "sessionAttachMenu", harnessSessionId: J2 }, eh2 = { surface: "attachmentCard", harnessSessionId: J2 }, ex2 = (0, h.f)(q2, "credits.gamma5Chat"), { creditWarning: eb2, handledByApp: eg2 } = (0, y.f)(q2), em2 = !$2 && (!!ex2 || !!q2 && !eg2), eS2 = (0, w.f)({ initialInput: eo2?.text, initialSelectedSkills: eo2?.selectedSkills, draftCarry: ea2, onSubmit: W2, isStreaming: P2, onStop: F2, disabled: D2, sendDisabled: z2, resume: X2, requireText: B2, files: ec2, queue: G2, creditWarning: eb2, client: ee2, sessionId: J2, hintsPrewarm: ei2, onPrepareResume: en2 }), { richRef: ej2, writeInput: ev2 } = eS2, { selectSkill: ek2 } = (0, b.f)({ workspaceId: Z2 ?? "", inputRef: ej2, addSelectedSkill: eS2.addSelectedSkill, allowSelection: !J2 || el2 }), eC2 = (0, u.f)({ enabled: true, surface: "agent_chat_sheet", isCollapsed: s2, getText: () => eS2.input, onTranscript: ev2, getScrollEl: (0, a.useCallback)(() => ej2.current?.getScrollEl() ?? null, [ej2]) }), { stop: eR2 } = eC2, ew2 = (0, a.useCallback)(() => {
      ej2.current?.focus();
    }, [ej2]);
    (0, a.useEffect)(() => {
      s2 && ej2.current?.blur();
    }, [s2, ej2]);
    let [eI2, eA2] = (0, a.useState)(false), eE2 = (0, a.useCallback)(() => eA2(true), []), e_2 = (0, A.L)(), ey2 = (0, a.useRef)(0);
    (0, a.useEffect)(() => {
      !Y2 || Y2.nonce === ey2.current || eI2 && (ey2.current = Y2.nonce, e_2?.consumeComposerPrefill(Y2.nonce), ej2.current?.setText(Y2.text), ej2.current?.focus());
    }, [e_2, Y2, eI2, ej2]);
    let eM2 = (0, a.useCallback)(() => {
      ej2.current?.focus();
    }, [ej2]), eO2 = (0, a.useCallback)((e11) => {
      s2 && (e11.stopPropagation(), (0, o.flushSync)(() => H2()));
    }, [s2, H2]), eH2 = r.X._({ id: "5O_cpx" });
    return (0, i.jsxs)(d.L, { kbInset: e10, isCollapsed: s2, onExpand: H2, expandArrow: T2, isHidden: V2 || et2, isInert: et2, bg: "transparent", focusInput: ew2, canSubmit: eS2.canSend && !eS2.submitting, isSubmitting: eS2.submitting, isProcessing: eS2.showStop, onSubmit: () => {
      eR2("composer_submit", true), eS2.canSend && !(0, _.s)(q2) && ej2.current?.blur(), eS2.send();
    }, onStop: () => {
      eR2("run_stop", true), eS2.abortRun();
    }, aboveComposer: Q2 || es2 || em2 ? (0, i.jsxs)(i.Fragment, { children: [Q2, es2 && (0, i.jsx)(n.f, { pb: 2, children: (0, i.jsx)(j.f, { attached: false, borderRadius: "2xl" }, es2.toolCallId) }), em2 && (0, i.jsx)(n.f, { pb: 2, children: ex2 ? (0, i.jsx)(p.f, { banner: ex2, borderRadius: "2xl" }) : q2 && (0, i.jsx)(c.v, { borderRadius: "2xl", status: q2.status, title: q2.title, subtitle: q2.showSubtitleInCompactView ? q2.subtitle : void 0, ...(0, f._)(q2.cta), onDismiss: q2.onDismiss, onSeen: q2.trackShown }) })] }) : void 0, input: (0, i.jsx)(n.f, { onInputCapture: eS2.prepareResume, w: "100%", pointerEvents: s2 ? "none" : "auto", onFocusCapture: () => {
      s2 && H2();
    }, onPointerDown: s2 ? void 0 : eM2, children: (0, i.jsx)(E.r, { children: (0, i.jsx)(C.f, { initialContent: eo2?.text, selectedSkills: eS2.selectedSkills, onSelectedSkillsChange: eS2.setSelectedSkills, allowSkillSelection: !J2 || el2, ref: ej2, onReady: eE2, fontSize: "md", singleLine: s2, autofocus: false, disabled: D2 || eC2.listening, placeholder: (s2 ? N2 : void 0) ?? U2 ?? eH2, onChange: eS2.setInput, onPasteFiles: L2 && !D2 ? ec2.handleClipboard : void 0, onStructuredPaste: (e11) => (0, x.g)({ surface: "session", harnessSessionId: J2, ...e11 }), onLongPaste: (e11) => (0, x.H)({ surface: "session", harnessSessionId: J2, ...e11 }) }) }) }), leadingAction: L2 ? (0, i.jsx)(S.f, { workspaceId: Z2, isDisabled: D2, loggingContext: { surface: "session", harnessSessionId: J2 }, onUploadClick: () => er2.current?.click(), onSelectSkill: Z2 && (!J2 || el2) ? (e11) => void ek2(e11) : void 0, onAddTemplate: () => ed2({ loggingContext: ep2, corpus: "template" }), onAddGamma: () => ed2({ loggingContext: ep2, corpus: "gamma" }), deepResearch: K2, size: "sm", onTriggerClick: eO2 }) : void 0, dictation: eC2, dictationDisabled: D2, attachments: ec2.staged.length > 0 || ec2.uploadError ? (0, i.jsxs)(n.f, { pb: 1, children: [ec2.staged.length > 0 && (0, i.jsx)(k.f, { attachments: ec2.staged, isDisabled: D2, onRemoveAttachment: ec2.removeStaged, onMoveToChat: eS2.moveStagedTextToInput, onViewAttachment: (e11) => eu2({ loggingContext: eh2, attachment: e11 }) }), ec2.uploadError && (0, i.jsx)(t.f, { fontSize: "xs", color: "red.500", children: ec2.uploadError })] }) : null, children: [L2 && (0, i.jsx)("input", { ref: er2, type: "file", multiple: true, hidden: true, disabled: D2, accept: m.R, onChange: (e11) => {
      ec2.addFiles(Array.from(e11.target.files ?? []), "picker"), e11.target.value = "";
    } }), L2 && ef2] });
  };
  e.s(["f", 0, H], 441956);
  var T = e.i(892194), W = e.i(620020), P = e.i(85583), F = e.i(626492), L = e.i(758781);
  e.i(709366);
  var D = e.i(592411), z = e.i(168489), X = e.i(41158), B = e.i(312074), U = e.i(282854), N = e.i(71015), V = e.i(26272), G = e.i(608141), q = e.i(103104), $ = e.i(498682);
  e.i(734710);
  var Y = e.i(78387), Z = e.i(468738);
  e.i(195305);
  var K = e.i(25747), J = e.i(820555), Q = e.i(723759), ee = e.i(342786), ei = e.i(951430), en = e.i(115346);
  let et = ({ form: e10, controls: i2 }) => {
    let n2 = (0, W.f)(), t2 = (0, ee.N)(e10), s2 = (0, en.e)((0, ee.E)(e10, t2)), l2 = (0, a.useRef)(/* @__PURE__ */ new Set()), o2 = e10.id, c2 = (0, a.useCallback)((e11) => {
      let i3 = `${o2}:${e11.id}`;
      l2.current.has(i3) || (l2.current.add(i3), n2({ title: r.X._({ id: "6M1v9d" }), description: r.X._({ id: "46_7ZF", values: { GAMMA_PROPER_NOUN: q.Wk } }), status: "warning", position: "top", duration: 6e3, isClosable: true }));
    }, [o2, n2]);
    return (0, ei.f)({ form: e10, questions: t2, templateEntries: s2, controls: i2, onRepaired: c2 }), null;
  };
  var es = e.i(969641), el = e.i(349904), er = e.i(402818), ea = e.i(555145), eo = e.i(306841), ec = e.i(891494), ed = e.i(882255), eu = e.i(50034), ef = e.i(406112), ep = e.i(654656), eh = e.i(524473), ex = e.i(541075), eb = e.i(358280), eg = e.i(82913), em = e.i(259644), eS = e.i(998296), ej = e.i(13929), ev = e.i(24951);
  let ek = (0, ev.u)("muted"), eC = (0, ev.u)("ink"), eR = (0, ev.u)("canvas2"), ew = ({ children: e10 }) => (0, i.jsx)(t.f, { px: 2, pt: 2, pb: 1, fontSize: "10.5px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: ek, children: e10 }), eI = ({ title: e10, hasContentAbove: n2, children: t2 }) => (0, i.jsxs)(ep.f, { align: "stretch", spacing: 1, children: [n2 && (0, i.jsx)(er.f, { borderColor: (0, ev.u)("border") }), (0, i.jsx)(ew, { children: e10 }), t2] }), eA = ({ item: e10, onPick: n2 }) => {
    let { title: s2, thumbnailUrl: l2 } = (0, ej.b)(e10.ref, e10.label);
    return (0, i.jsxs)(ea.f, { role: "button", tabIndex: 0, w: "100%", h: "52px", cursor: "pointer", textAlign: "start", spacing: 2, px: 2, borderRadius: "8px", _hover: { bg: eR }, onClick: n2, children: [(0, i.jsx)(eS.p, { view: e10.view, refValue: e10.ref, title: s2, thumbnailUrl: l2, docType: (0, eS.L)(e10.ref) }), (0, i.jsx)(t.f, { fontSize: "12.5px", fontWeight: 500, color: eC, lineHeight: "1.2", minW: 0, flex: 1, isTruncated: true, children: s2 })] });
  }, eE = ({ sources: e10, hasContentAbove: n2, onOpen: t2 }) => (0, i.jsx)(i.Fragment, { children: eg.H.map((i2) => ({ section: i2, rows: e10.filter((e11) => e11.section === i2) })).filter(({ rows: e11 }) => e11.length > 0).map(({ section: e11, rows: s2 }, l2) => (0, i.jsx)(eI, { title: (0, eg.a)(e11), hasContentAbove: n2 || l2 > 0, children: s2.map((e12) => (0, i.jsx)(eA, { item: e12, onPick: () => t2((0, em.w)(e12.ref, e12.label) ?? e12) }, e12.ref)) }, e11)) });
  var e_ = e.i(613616), ey = e.i(818315), eM = e.i(968909), eO = e.i(839929);
  let eH = (0, ev.u)("muted"), eT = (0, ev.u)("ink"), eW = (0, ev.u)("canvas2"), eP = (0, ev.u)("wash"), eF = ({ link: e10, onPick: n2 }) => {
    let s2 = (0, eM.G)(e10), l2 = (0, i.jsx)(el.V, { w: "full", h: "full", color: eS.M, fontSize: "11px", children: (0, i.jsx)(ex.f, { icon: (0, eM.X)(e10) }) });
    return (0, i.jsxs)(ea.f, { as: e10.url ? "a" : "div", ...e10.url ? { href: e10.url, target: "_blank", rel: "noreferrer", onClick: n2 } : {}, w: "100%", h: "52px", textAlign: "start", spacing: 2, px: 2, borderRadius: "8px", cursor: e10.url ? "pointer" : "default", _hover: e10.url ? { bg: eW, textDecoration: "none" } : void 0, children: [(0, i.jsx)(el.V, { w: eS.x, h: eS.l, flexShrink: 0, children: (0, i.jsx)(e_.f, { w: "24px", h: "24px", align: "center", justify: "center", borderRadius: "4px", bg: eP, overflow: "hidden", children: s2 ? (0, i.jsx)(ey.f, { src: s2, alt: "", w: "16px", h: "16px", fallback: l2 }) : l2 }) }), (0, i.jsxs)(ep.f, { align: "stretch", spacing: 0, minW: 0, flex: 1, children: [(0, i.jsx)(t.f, { fontSize: "12.5px", fontWeight: 500, color: eT, lineHeight: "1.2", isTruncated: true, children: e10.label }), e10.url && (0, i.jsx)(t.f, { fontSize: "11px", color: eH, lineHeight: "1.2", isTruncated: true, children: (0, eO.B)(e10.url) })] }), e10.url && (0, i.jsx)(el.V, { color: eS.M, fontSize: "11px", flexShrink: 0, children: (0, i.jsx)(ex.f, { icon: eh.MR }) })] });
  }, eL = ({ links: e10, hasConnectorSources: n2, hasContentAbove: t2, onPick: s2 }) => 0 === e10.length ? null : (0, i.jsx)(eI, { title: (0, eg.S)(n2), hasContentAbove: t2, children: e10.map((e11) => (0, i.jsx)(eF, { link: e11, onPick: s2 }, e11.sourceId)) });
  var eD = e.i(214445), ez = e.i(736161), eX = e.i(897839), eB = e.i(483595), eU = e.i(743806), eN = e.i(859169), eV = e.i(830021), eG = e.i(296343), eq = e.i(9765), e$ = e.i(686736), eY = e.i(565355);
  let eZ = (0, ev.u)("surface"), eK = (0, ev.u)("muted"), eJ = (0, ev.u)("ink"), eQ = ({ viewableFiles: e10, panes: n2, recentRefs: s2, onOpen: l2, onActivate: o2, onClose: c2 }) => {
    let { isOpen: d2, onOpen: u2, onClose: f2 } = (0, ef.f)(), { client: p2, harnessSessionId: h2, files: x2, filesManager: b2 } = (0, eD.j)(), g2 = (0, eN.f)(e10, b2), m2 = (0, eY.q)(p2), S2 = h2 ?? "", j2 = (0, eq.s)(h2), v2 = (0, a.useMemo)(() => (0, eV.Z)(e10), [e10]);
    S2 && eG.P.getState().resolve({ sessionId: S2, files: x2, publishRefs: v2, version: m2 });
    let k2 = (0, eG.P)((e11) => e11.bySession[S2] ?? null), C2 = (0, a.useMemo)(() => (0, eV.q)({ viewableFiles: e10, publishBySlug: (0, eG.S)(k2) }), [e10, k2]), R2 = (0, eU.f)({ viewableFiles: g2, panes: n2 }), w2 = (0, a.useMemo)(() => (0, eB.R)({ provenance: j2, viewableFiles: g2, panes: n2, paneIndex: 0, recentRefs: s2, generations: C2, gammaRefByHtmlPage: R2 }), [j2, n2, s2, C2, g2, R2]), I2 = (0, ez.f)({ client: p2, sessionId: h2, filesManager: b2, resolveTabView: e$.t }), A2 = (0, a.useMemo)(() => {
      let e11 = new Set(w2.map((e12) => e12.ref));
      return I2.items.filter((i2) => !e11.has(i2.ref));
    }, [w2, I2.items]), E2 = I2.links, _2 = w2.length + A2.length + E2.length, y2 = (0, T.W)((0, ev.u)("border"), "whiteAlpha.300"), M2 = (0, T.W)(eJ, "whiteAlpha.900"), O2 = (0, T.W)((0, ev.u)("wash"), "whiteAlpha.200"), H2 = (0, T.W)((0, ev.u)("link"), "whiteAlpha.900"), W2 = (e11) => {
      "activate" === (0, eB.E)(e11) && e11.tabId ? o2(e11.tabId) : l2(e11), f2();
    }, P2 = (e11) => {
      e11.tabId && c2(e11.tabId), f2();
    };
    return (0, i.jsxs)(eo.f, { isOpen: d2, onOpen: u2, onClose: f2, placement: "bottom-end", isLazy: true, children: [(0, i.jsx)(eu.f, { children: (0, i.jsx)(es.f, { "aria-label": _2 > 0 ? r.X._({ id: "VjJzsB", values: { fileCount: _2 } }) : r.X._({ id: "mFWtLg" }), variant: "ghost", h: "36px", minW: 0, px: 2.5, borderRadius: "full", border: "1px solid", borderColor: y2, color: M2, flexShrink: 0, children: (0, i.jsxs)(ea.f, { spacing: 1.5, children: [(0, i.jsx)(ex.f, { icon: eh.Aq }), _2 > 0 && (0, i.jsx)(el.V, { minW: "18px", h: "18px", px: 1, borderRadius: "full", bg: O2, fontSize: "11px", fontWeight: 600, lineHeight: 1, color: H2, children: _2 })] }) }) }), (0, i.jsx)(ed.f, { w: "min(320px, calc(100vw - 24px))", bg: eZ, border: "none", boxShadow: "lg", children: (0, i.jsx)(ec.f, { p: 0, children: (0, i.jsxs)(ep.f, { align: "stretch", spacing: 0, maxH: "min(60dvh, 480px)", overflowY: "auto", p: 1, children: [0 === _2 && (0, i.jsx)(t.f, { fontSize: "12px", color: eK, px: 2, py: 1, children: (0, i.jsx)(eb.O, { id: "WpXcBJ" }) }), eX.G.filter((e11) => w2.some((i2) => i2.section === e11)).map((e11, n3) => {
      let t2 = (0, eX.H)(e11), s3 = w2.filter((i2) => i2.section === e11);
      return (0, i.jsxs)(ep.f, { align: "stretch", spacing: 1, children: [n3 > 0 && (0, i.jsx)(er.f, { borderColor: (0, ev.u)("border") }), t2 && (0, i.jsx)(ew, { children: t2 }), s3.map((e12) => (0, i.jsx)(eX.r, { item: e12, onPick: W2, onClose: P2, showCurrent: false }, e12.ref))] }, e11);
    }), (0, i.jsx)(eE, { sources: A2, hasContentAbove: w2.length > 0, onOpen: (e11) => {
      l2(e11), f2();
    } }), (0, i.jsx)(eL, { links: E2, hasConnectorSources: I2.hasConnectorSources, hasContentAbove: w2.length + A2.length > 0, onPick: f2 })] }) }) })] });
  };
  var e0 = e.i(491210), e1 = e.i(707065), e2 = e.i(501312), e4 = e.i(344233);
  let e8 = () => (0, i.jsx)(es.f, { variant: "solid", size: "sm", h: "36px", px: 2.5, lineHeight: 1, flexShrink: 0, onClick: () => (0, $.M)({ type: "onboarding_finish" }), children: r.X._({ id: "nkNfb2" }) }), e5 = ({ onOpenSidebar: e10, leading: s2, title: l2, placeholder: a2, statusLine: o2, trailing: c2 }) => {
    let d2 = (0, T.W)((0, ev.u)("surface"), "gray.800"), u2 = (0, T.W)((0, ev.u)("muted"), "gray.400");
    return (0, i.jsxs)(e_.f, { align: "center", px: 2, h: "56px", flexShrink: 0, bg: d2, boxShadow: "sm", zIndex: 1, children: [s2 ?? (e10 && (0, i.jsx)(e4.f, { "aria-label": r.X._({ id: "70Nsmo" }), icon: (0, i.jsx)(ex.f, { icon: eh.t7 }), variant: "ghost", onClick: e10 })), (0, i.jsxs)(n.f, { flex: 1, minW: 0, px: 1, children: [(l2 || a2) && (0, i.jsx)(t.f, { fontWeight: "semibold", color: l2 ? void 0 : u2, noOfLines: 1, children: l2 || a2 }), o2 && (0, i.jsx)(t.f, { fontSize: "xs", color: u2, noOfLines: 1, children: o2 })] }), c2] });
  };
  e.s(["M", 0, e5, "b", 0, e8], 191452);
  var e6 = e.i(924426), e9 = e.i(487888), e3 = e.i(816536), e7 = e.i(340056), ie = e.i(54118), ii = e.i(741880), it = e.i(574178), is = e.i(924743), il = e.i(534181);
  let ir = (0, a.memo)(function({ tab: e10, describers: t2, replaceRef: s2, replaceLabel: l2, onBack: o2, hideHeader: c2 = false, onboardingGeneration: d2 = false, isAgentBusy: u2 = false, canOfferApp: f2 = false, bottomInsetPx: p2, onTap: h2 }) {
    let x2 = (0, T.W)((0, ev.u)("surface"), "gray.800"), b2 = (0, T.W)((0, ev.u)("surface"), "gray.900"), [g2, m2] = (0, a.useState)(null), [S2, j2] = (0, a.useState)(null), v2 = (0, a.useCallback)((e11) => j2(() => e11), []), k2 = (0, e$.t)(e10.ref), { fullBleed: C2 } = k2.layout, R2 = "doc" === k2.id, w2 = d2 && "doc" === k2.id, I2 = w2 || d2 && "imagine" === k2.id, A2 = (0, a.useMemo)(() => ({ actionsSlot: g2, registerBackInterceptor: v2, hideContents: w2 }), [g2, v2, w2]), E2 = R2 ? (0, em.s)(e10.ref) : null, _2 = 56 * !c2, [y2, M2] = (0, a.useState)(false);
    (0, a.useEffect)(() => {
      R2 && window.scrollTo(0, 0);
    }, [e10.id, R2]);
    let O2 = (0, i.jsx)(e3.f, { tab: e10, pane: 0, describers: t2, replaceRef: s2, replaceLabel: l2, closeTab: o2 });
    return (0, i.jsx)(e9.W.Provider, { value: A2, children: (0, i.jsxs)(it.h, { value: M2, children: [(0, i.jsxs)(e_.f, { direction: "column", h: R2 ? void 0 : "100dvh", minH: R2 ? "100dvh" : void 0, bg: b2, onClickCapture: h2, sx: { "--tab-bottom-inset": `${p2 + 16}px`, ...R2 && { "--agent-pane-height": `calc(100dvh - ${_2}px - var(--tab-bottom-inset))` } }, children: [!c2 && (0, i.jsxs)(e_.f, { align: "center", px: 2, h: "56px", flexShrink: 0, bg: x2, boxShadow: "sm", zIndex: 1, position: R2 ? "sticky" : void 0, top: R2 ? 0 : void 0, children: [!I2 && (0, i.jsx)(e4.f, { "aria-label": S2 ? r.X._({ id: "K2trqB" }) : r.X._({ id: "CSWE9Z" }), icon: (0, i.jsx)(ex.f, { icon: eh.GZ }), variant: "ghost", onClick: S2 ?? o2 }), (0, i.jsx)(n.f, { display: "flex", flex: 1, minW: 0, px: 1, children: (0, i.jsx)(e7.f, { refValue: e10.ref, label: e10.label, showArt: !w2 }) }), (0, e$.t)(e10.ref).offersDownload && (0, i.jsx)(is.Y, { refValue: e10.ref }), (0, i.jsxs)(ea.f, { spacing: 1, flexShrink: 0, children: [(0, i.jsx)(e_.f, { ref: m2, align: "center" }), I2 && (0, i.jsx)(e8, {})] })] }), y2 ? (0, i.jsx)(n.f, { position: "relative", zIndex: 1, flexShrink: 0, children: (0, i.jsx)(ii.f, {}) }) : null, (0, i.jsxs)(n.f, { flex: 1, minH: 0, position: "relative", display: "flex", flexDirection: "column", "data-agent-pane-content": true, children: [(0, i.jsx)(n.f, { position: "sticky", top: `${_2}px`, h: 0, zIndex: 2, pointerEvents: "none", children: (0, i.jsx)(n.f, { position: "absolute", top: 0, w: "100%", h: `calc(100dvh - ${_2}px)`, children: (0, i.jsx)(ie.v, { tabId: e10.id, tabRef: e10.ref }, e10.id) }) }), C2 ? (0, i.jsx)(n.f, { flex: 1, minH: 0, overflow: R2 ? void 0 : "hidden", position: "relative", sx: { "& [data-tab-scroller]": { pb: "var(--tab-bottom-inset)" } }, children: O2 }) : (0, i.jsx)(n.f, { flex: 1, minH: 0, overflowY: "auto", px: 4, pt: 4 * !y2, pb: "var(--tab-bottom-inset)", children: (0, i.jsx)(e_.f, { direction: "column", minH: "100%", children: O2 }) })] })] }), E2 && !d2 && (0, i.jsx)(ia, { tabId: e10.id, isAgentBusy: u2, canOfferApp: f2 }, E2)] }) });
  }), ia = (e10) => {
    let n2 = (0, eD.s)();
    return n2 ? (0, i.jsx)(io, { runtime: n2, ...e10 }) : null;
  }, io = ({ runtime: e10, tabId: n2, isAgentBusy: t2, canOfferApp: s2 }) => {
    let l2 = (0, il.f)(e10.client, e10.harnessSessionId, n2);
    return (0, i.jsx)(e6.j, { isAgentBusy: t2, isWorkingOnGamma: null !== l2, canOfferApp: s2 });
  };
  var ic = e.i(147349), id = e.i(148959), iu = e.i(910731), ip = e.i(552022), ih = e.i(626918);
  let ix = async ({ client: e10, sessionId: i2, controls: n2, blocked: t2 }) => {
    if (!i2) return;
    let s2 = e10.store.getState().uiSessions?.[i2]?.store.ui?.form;
    if (s2?.status === "open") return (0, ip.I)({ client: e10, sessionId: i2, controls: n2, form: s2, questions: (0, ee.N)(s2), deferRest: true, blocked: t2 });
  };
  var ib = e.i(229478);
  let ig = ({ session: e10 = null, ...n2 }) => e10 ? (0, i.jsx)(im, { session: e10, ...n2 }) : (0, i.jsx)(iS, { ...n2 }), im = ({ session: e10, ...n2 }) => {
    let { cta: t2, loading: s2 } = (({ fileRef: e11, session: i2 }) => {
      let n3 = (0, e$.t)(e11).id, t3 = (0, D.f)(e11), s3 = (0, A.H)((e12) => e12.uiReadOnly), l2 = (0, A.H)((e12) => e12.handle?.sessionId ?? null), a2 = (0, A.H)((e12) => e12.filesManager), o2 = "brief" === n3 && t3?.scheme === "file" ? t3.path : "", c2 = (0, ih.f)(o2 ? a2 : null, o2), d2 = (0, M.F)(i2.client, l2, (e12) => o2 ? (0, id.t)(e12?.messages ?? [], o2) : null), u2 = (0, il.f)(i2.client, l2, i2.indicatorTabId ?? ""), f2 = { client: i2.client, path: o2, clearCta: i2.clearCta, source: "mobile_recent_row" }, p2 = (0, iu.f)({ target: f2, content: c2.content ?? "", fileStreaming: c2.streaming, agentStreaming: i2.isStreaming }), { creditWarning: h2, handledByApp: x2 } = (0, y.f)((0, _.Z)()), b2 = (0, _.s)(h2), g2 = (0, G.f)(), m2 = b2 && !x2 || g2.blocksExistingSessions, S2 = null !== u2 || c2.streaming;
      return s3 ? { cta: void 0, loading: S2 } : "form" === n3 ? { loading: S2, cta: { label: r.X._({ id: "6Uau97" }), onClick: () => b2 && x2 ? h2?.cta.onClick?.() : ix({ client: i2.client, sessionId: l2, controls: i2.formControls, blocked: m2 }), disabled: m2 } } : "brief" !== n3 || (0, id.Z)(d2, i2.isStreaming) ? { cta: void 0, loading: S2 } : { loading: S2, cta: { label: r.X._({ id: "ziAjHi" }), onClick: () => p2.generate?.(), disabled: !p2.generate } };
    })({ fileRef: n2.fileRef, session: e10 });
    return (0, i.jsx)(iS, { ...n2, cta: t2, loading: s2 });
  }, iS = ({ fileRef: e10, titleHint: s2, bottomPx: l2, onOpen: a2, cta: o2, loading: c2 = false }) => {
    let d2 = (0, e$.t)(e10).id, { title: u2, displayTitle: f2, thumbnailUrl: p2, docType: h2, subline: x2 } = (0, eS.K)({ refValue: e10, labelHint: s2, view: d2 }), { cardBg: b2, cardBorder: g2, titleColor: m2, mutedColor: S2 } = (0, ib.Q)();
    return (0, i.jsx)(n.f, { position: "fixed", insetStart: 0, insetEnd: 0, bottom: `${l2 + 8}px`, px: 3, zIndex: 1100, children: (0, i.jsxs)(ea.f, { spacing: 2, align: "stretch", h: "48px", children: [(0, i.jsxs)(ea.f, { as: "button", type: "button", "aria-label": r.X._({ id: "mj9mJU", values: { displayTitle: f2 } }), onClick: () => a2(e10, u2), textAlign: "start", flex: 1, minW: 0, spacing: 2, ps: 1, bg: b2, border: "1px solid", borderColor: g2, borderRadius: "lg", boxShadow: "md", overflow: "hidden", children: [(0, i.jsx)(eS.p, { view: d2, refValue: e10, title: u2, thumbnailUrl: p2, docType: h2 }), (0, i.jsxs)(ep.f, { align: "stretch", spacing: 0, minW: 0, flex: 1, children: [(0, i.jsx)(t.f, { fontSize: "sm", fontWeight: "semibold", color: m2, noOfLines: 1, children: f2 }), x2 && (0, i.jsx)(t.f, { fontSize: "xs", color: S2, noOfLines: 1, children: x2 })] }), (0, i.jsx)(n.f, { color: S2, pe: 3, flexShrink: 0, children: c2 ? (0, i.jsx)(ic.f, { size: "sm", "aria-label": r.X._({ id: "0uESxc" }) }) : (0, i.jsx)(ex.f, { icon: eh.z1 }) })] }), o2 && (0, i.jsx)(es.f, { variant: "solid", size: "md", h: "auto", minW: "25%", flexShrink: 0, isDisabled: o2.disabled, onClick: o2.onClick, children: o2.label })] }) });
  };
  var ij = e.i(776656);
  let iv = ({ runtime: e10, shownFile: t2, describers: s2, replaceRef: l2, replaceLabel: a2, onBack: o2, hideFilePaneHeader: c2, sheetOpen: u2, onSheetClose: f2, sheetStyle: p2, chat: h2, onOpenSidebar: x2, headerLeading: b2, hideHeader: m2, onboardingGeneration: S2, isAgentBusy: j2 = false, canOfferApp: k2 = false, title: C2, statusLine: R2, headerTrailing: w2, rootChatRef: I2, recentFile: A2, composer: E2 }) => {
    let _2 = (0, V.L)(), { bottomInsetPx: y2, footerHeightPx: M2 } = (0, N.W)(), O2 = (M2 || d.c) + _2, H2 = !!A2 && 0 === _2, T2 = !!t2 && "doc" === (0, e$.t)(t2.ref).id, W2 = t2 && (0, i.jsxs)(i.Fragment, { children: [T2 && (0, i.jsx)(e1.B, { styles: { html: { overscrollBehaviorY: u2 ? "contain" : "auto" } } }), (0, i.jsx)(ir, { tab: t2, describers: s2, replaceRef: l2, replaceLabel: a2, onBack: o2, hideHeader: c2, onboardingGeneration: S2, isAgentBusy: j2, canOfferApp: k2, bottomInsetPx: Math.min(y2, O2), onTap: u2 ? f2 : void 0 }), (0, i.jsxs)(U.t, { kbInset: _2, isOpen: u2, binarySnap: true, disableScrollLocking: T2, onClose: f2, children: [(0, i.jsx)(e_.f, { direction: "column", flex: 1, minH: 0, style: p2, children: h2 }), (0, i.jsx)(n.f, { flexShrink: 0, h: `${O2}px` })] })] }), P2 = !t2 && (0, i.jsxs)(e_.f, { direction: "column", h: "100dvh", children: [!m2 && (0, i.jsx)(e5, { onOpenSidebar: x2, leading: b2, title: C2, placeholder: r.X._({ id: "Ds-arr" }), statusLine: R2, trailing: w2 }), (0, i.jsx)(e_.f, { ref: I2, direction: "column", flex: 1, minH: 0, pb: `${Math.max(y2, O2) + 56 * !!H2}px`, children: h2 }), H2 && (0, i.jsx)(ig, { fileRef: A2.fileRef, titleHint: A2.titleHint, bottomPx: M2 || d.c, onOpen: A2.onOpen, session: A2.session })] });
    return (0, i.jsx)(v.u, { client: e10.workspace?.client ?? null, sessionId: e10.workspace?.harnessSessionId ?? null, children: (0, i.jsx)(ij.w, { runtime: e10, children: (0, i.jsx)(g.Y, { children: (0, i.jsxs)(e2.O, { children: [W2, P2, E2] }) }) }) });
  }, ik = (0, a.createContext)(null), iC = (e10) => {
    let i2 = (0, a.useContext)(ik), n2 = (0, a.useMemo)(() => /* @__PURE__ */ Symbol("mobile-session-shell"), []);
    return (0, a.useLayoutEffect)(() => {
      i2?.register({ owner: n2, props: e10 });
    }, [i2, n2, e10]), (0, a.useLayoutEffect)(() => () => {
      i2?.unregister(n2);
    }, [i2, n2]), null !== i2;
  };
  e.s(["W", 0, ({ sessionless: e10, children: n2 }) => {
    let [t2, s2] = (0, a.useState)(null), l2 = (0, a.useCallback)((e11) => {
      s2(e11);
    }, []), r2 = (0, a.useCallback)((e11) => {
      s2((i2) => i2?.owner === e11 ? null : i2);
    }, []), o2 = (0, a.useMemo)(() => ({ register: l2, unregister: r2 }), [l2, r2]);
    return (0, i.jsxs)(ik.Provider, { value: o2, children: [(0, i.jsx)(iv, { ...t2?.props ?? e10 }), n2] });
  }, "S", 0, iC], 208408);
  var iR = e.i(862462), iw = e.i(437417), iI = e.i(491243), iA = e.i(90968), iE = e.i(514633), i_ = e.i(74989), iy = e.i(161411), iM = e.i(900515), iO = e.i(489107), iH = e.i(268498), iT = e.i(392182), iW = e.i(55683), iP = e.i(763175), iF = e.i(84178), iL = e.i(184727), iD = e.i(256049), iz = e.i(792958), iX = e.i(514511);
  let iB = (0, z.default)(() => e.A(2216).then((e10) => e10.ConnectorResolutionCard), { loadableGenerated: { modules: [887589] } }), iU = [], iN = () => {
  };
  e.s(["f", 0, ({ client: e10, handle: l2, files: o2, filesManager: c2, scaleLegacyCardsToFit: d2, title: u2, onOpenSidebar: f2, headerLeading: p2, onboardingGeneration: h2 = false, hostedSurface: x2, onPrimaryDocRef: b2, chatSheet: g2 }) => {
    let m2, S2 = l2.sessionId, j2 = (0, M.L)(e10, S2, ["messages", "isStreaming", "errorMessage", "deepResearch"]), v2 = j2?.messages ?? iU, k2 = j2?.isStreaming ?? false, C2 = j2?.deepResearch ?? false, { connStatus: R2, pendingMessage: w2, streamingWritePath: I2, formControlsWithWake: E2, miniFormOpen: O2, workspaceVersion: z2, tabs: ee2, cta: ei2, clearCta: en2 } = (0, iP.f)({ client: e10, handle: l2, filesManager: c2, maxPanes: 1 }), { panes: es2, viewableFiles: el2, form: er2, replaceRef: ea2, replaceLabel: eo2, closeTab: ec2, recentRefs: ed2, setTabIndicator: eu2, openTab: ef2, selectTab: ep2, moveTab: eh2 } = ee2;
    (0, eq.v)(S2, z2);
    let ex2 = (0, A.j)(), eb2 = (0, A.H)((e11) => e11.composerPrefill), eg2 = (0, A.H)((e11) => e11.uiReadOnly), eS2 = (0, A.H)((e11) => e11.previewReadOnly), ej2 = (0, A.H)((e11) => e11.sandboxDied), ek2 = (0, A.H)((e11) => e11.canSuggestClear), eC2 = "preview" === R2 && ek2, eR2 = (0, A.H)((e11) => e11.pendingDeepResearch), ew2 = C2;
    null !== eR2 && (ew2 = eR2);
    let { currentWorkspace: eI2 } = (0, K.G)(), eA2 = (0, Z.T)(), eE2 = (0, V.L)(), e_2 = (0, T.W)((0, ev.u)("muted"), "gray.400"), [ey2, eM2] = (0, a.useState)(null);
    (0, N.v)(ey2), (0, a.useEffect)(() => {
      if (0 === eE2 || !ey2) return;
      let e11 = document.activeElement;
      e11 instanceof HTMLElement && ey2.contains(e11) && e11.scrollIntoView({ block: "nearest" });
    }, [eE2, ey2]);
    let eO2 = (0, U.h)(), { isCollapsed: eH2, handleExpand: eT2, handleCollapse: eW2 } = g2 ?? eO2, eP2 = x2?.tab ?? null, eF2 = x2?.onSelect, eL2 = (0, a.useRef)(false);
    (0, a.useEffect)(() => {
      eP2 && !eL2.current && !eg2 && (eL2.current = true, eF2?.(), l2.ui.setMobileStackState("filePane"), w2 && eT2());
    }, [eP2, eF2, l2.ui, eT2, w2, eg2]), (0, a.useEffect)(() => {
      O2 && eT2();
    }, [O2, eT2]);
    let eD2 = er2 && "open" === er2.status && "tab" === er2.surface ? er2.id : null, ez2 = eD2 ? es2.flatMap((e11) => e11.tabs).find((e11) => (0, em.i)(e11.ref) === eD2) ?? null : null;
    (0, a.useEffect)(() => {
      eD2 && eW2();
    }, [eD2, eW2]);
    let { formHidden: eX2, hideForm: eB2, revealForm: eU2 } = (({ openFormId: e11, hiddenAtLoad: i10, client: n2, handle: t2 }) => {
      let s2 = (0, A.j)(), { handleCollapse: l3 } = (0, U.h)(), [r2, o3] = (0, a.useState)(i10), [c3, d3] = (0, a.useState)(e11);
      return e11 !== c3 && (d3(e11), o3(i10)), { formHidden: r2, hideForm: (0, a.useCallback)(() => {
        o3(true), s2.canEditUi(n2) && t2.ui.setMobileStackState("chat"), l3();
      }, [n2, s2, t2.ui, l3]), revealForm: (0, a.useCallback)(() => {
        o3(false), s2.canEditUi(n2) && t2.ui.setMobileStackState("filePane");
      }, [n2, s2, t2.ui]) };
    })({ openFormId: eD2, hiddenAtLoad: "filePane" !== ee2.mobileStackState, client: e10, handle: l2 }), eN2 = (0, a.useMemo)(() => ({ ...E2, dismissForm: () => {
      E2.dismissForm(), ez2 && ec2(0, ez2.id);
    }, hideForm: eB2 }), [E2, ez2, ec2, eB2]), eV2 = es2[0], eG2 = eV2?.tabs.find((e11) => e11.id === eV2.activeTabId) ?? null, eY2 = eP2 ? x2?.active ? eP2 : eG2 ?? eP2 : eG2, eZ2 = eP2 && !eL2.current ? "filePane" : ee2.mobileStackState, eK2 = eX2 ? null : ez2, eJ2 = eK2 ?? ("filePane" === eZ2 && eY2?.id !== ez2?.id ? eY2 : null), e12 = !!eP2 && eJ2?.id === eP2.id, e22 = (0, a.useRef)(eJ2);
    (0, a.useEffect)(() => {
      let e11 = eJ2 && eJ2.id !== e22.current?.id && !e12;
      e22.current = eJ2, e11 && eW2();
    }, [eJ2, e12, eW2]), (0, iO.N)({ sessionId: S2, panes: es2, host: x2, onPrimaryDocRef: b2 });
    let e42 = (0, a.useMemo)(() => eJ2 ? e12 && eP2 ? [{ tabs: [eP2], activeTabId: eP2.id }] : eV2 ? [{ ...eV2, activeTabId: eJ2.id }] : [] : [], [eV2, eJ2, e12, eP2]), { describers: e82, getPromptClientContext: e52 } = (0, iW.f)(e42, { layoutOverride: iF.K }), e62 = (0, a.useCallback)((e11) => eV2?.tabs.find((i10) => i10.id === e11)?.ref ?? null, [eV2]), e92 = (0, a.useMemo)(() => (0, iO.B)({ host: x2, openTab: ef2, selectTab: ep2, closeTab: ec2, moveTab: eh2, tabRefById: e62 }), [x2, ef2, ep2, ec2, eh2, e62]), e32 = (0, a.useCallback)((i10, n2) => {
      let t2 = (0, e$.b)(i10)?.recognized ? (0, em.w)(i10, n2) : null;
      if (t2) {
        if (eD2 && (0, em.i)(i10) === eD2) {
          eU2(), eW2();
          return;
        }
        e92.openTab(t2), ex2.canEditUi(e10) && (l2.ui.setMobileStackState("filePane"), eW2());
      }
    }, [eD2, e92, ex2, e10, l2.ui, eW2, eU2]), e72 = (0, a.useCallback)(({ ref: e11, label: n2, scheme: t2 }) => {
      let s2 = (0, e$.X)(e11)?.definition.id;
      return s2 ? "media" === s2 || "icon" === s2 || "skill" === s2 ? (0, i.jsx)(e0.W, { ariRef: e11, label: n2, draggable: false }) : (0, i.jsx)("a", { "data-file-path": e11, "data-ari-scheme": t2, role: "button", tabIndex: 0, onClick: (i10) => {
        i10.preventDefault(), e32(e11, n2 === e11 ? void 0 : n2);
      }, onKeyDown: (i10) => {
        ("Enter" === i10.key || " " === i10.key) && (i10.preventDefault(), e32(e11, n2 === e11 ? void 0 : n2));
      }, children: n2 }) : (0, i.jsx)(i.Fragment, { children: n2 });
    }, [e32]), ie2 = (0, a.useCallback)((i10) => {
      if (e92.openTab({ ref: i10.ref, label: i10.label }), eD2 && (0, em.i)(i10.ref) === eD2) {
        eU2(), eW2();
        return;
      }
      ex2.canEditUi(e10) && (l2.ui.setMobileStackState("filePane"), eW2());
    }, [e10, ex2, e92, l2.ui, eW2, eD2, eU2]), ii2 = (0, a.useCallback)((i10) => {
      if (e92.selectTab(0, i10), i10 === ez2?.id) {
        eU2(), eW2();
        return;
      }
      ex2.canEditUi(e10) && (l2.ui.setMobileStackState("filePane"), eW2());
    }, [e10, ex2, e92, l2.ui, eW2, ez2, eU2]), it2 = (0, a.useCallback)((i10) => {
      e92.closeTab(0, i10), ex2.canEditUi(e10) && (l2.ui.setMobileStackState("chat"), eW2());
    }, [e10, ex2, e92, l2.ui, eW2]), is2 = (0, A.O)(S2), { runs: il2 } = (0, iL.f)(o2, z2, is2), ir2 = (0, a.useCallback)((i10) => {
      e92.openTab((0, em.N)(i10)), ex2.canEditUi(e10) && (l2.ui.setMobileStackState("filePane"), eW2());
    }, [e10, ex2, e92, l2.ui, eW2]), ia2 = (0, a.useCallback)(() => {
      ex2.canEditUi(e10) && (l2.ui.setMobileStackState("chat"), eW2());
    }, [e10, ex2, l2.ui, eW2]), [io2, ic2] = (0, a.useState)(0), id2 = (0, a.useCallback)((e11, i10, n2, t2) => (ic2((e13) => e13 + 1), ex2.sendMessage(e11, i10, e52(), t2)), [ex2, e52]), iu2 = (0, a.useCallback)((e11) => id2(e11, []), [id2]), ip2 = (0, eq.s)(S2), ih2 = (0, a.useMemo)(() => {
      if (ez2 && eX2) return { ref: ez2.ref, titleHint: er2?.schema.title ?? ez2.label, onOpen: eU2 };
      let e11 = (0, eq.U)(ip2), i10 = e11 ? { ref: e11.ref, at: e11.updatedAt, titleHint: e11.title ?? void 0 } : null, n2 = new Set(ip2.filter((e13) => e13.archived).map((e13) => e13.fileId)), t2 = null;
      for (let e13 of ed2) {
        let s2 = (0, e$.t)(e13.ref).id, l3 = (0, D.f)(e13.ref);
        "doc" !== s2 || (0, L.f)(l3) && n2.has(l3.fileId) ? "brief" === s2 && (null === t2 || e13.at > t2.at) && (t2 = { ref: e13.ref, at: e13.at }) : (null === i10 || e13.at > i10.at) && (i10 = { ref: e13.ref, at: e13.at });
      }
      return null !== t2 && (null === i10 || t2.at > i10.at) ? t2 : i10;
    }, [ez2, eX2, er2, eU2, ip2, ed2]) ?? (eP2 ? { ref: eP2.ref, titleHint: eP2.label } : null), ix2 = ih2 ? es2.flatMap((e11) => e11.tabs).find((e11) => (0, F.f)(e11.ref) === (0, F.f)(ih2.ref))?.id ?? null : null, { creditWarning: ib2, isBlocking: ig2 } = (0, _.T)(), im2 = (0, G.f)(), iS2 = (0, A.U)(), ik2 = (0, W.f)(), iV = (0, iX.f)({ declinedConnectorOffers: ee2.declinedConnectorOffers, onDeclined: ee2.declineConnectorOffer, messages: v2, workspaceId: eI2?.id, onResolved: (e11) => {
      "error" !== ex2.store.getState().connStatus && iS2.enqueue({ content: (0, iz.D)(e11), attachments: [], clientContext: e52() });
    } }), { resolutions: iG, statuses: iq, performAction: i$, dismissResolution: iY } = iV, iZ = (0, iD.f)(v2), iK = (0, A.H)((e11) => e11.connectError), { retainedError: iJ, blockedReason: iQ, sendBlockedReason: i0 } = (0, Q.Y)(R2, iK), { creditWarning: i1, handledByApp: i2 } = (0, y.f)(ib2), i4 = i2 ? (0, _.F)(i1) : void 0, i8 = im2.blocksExistingSessions ? im2.blockedReason : void 0, i5 = i2 ? void 0 : (0, _.A)(ib2), { ctaLabel: i6, ctaDisabledReason: i9, onCtaClick: i3 } = (0, i_.f)({ client: e10, sessionId: S2, source: "mobile_chat_cta", cta: ei2, clearCta: en2, submit: id2, turnBusy: k2, blockedReason: iQ ?? i8 ?? i5 }), i7 = I2 ? (0, iT.F)(I2) : null, ne = k2 ? i7 ? r.X._({ id: "MsdLWS", values: { streamingWriteName: i7 } }) : r.X._({ id: "XklovM" }) : null, { pendingBubble: ni, showSettingUp: nn } = (0, iw.f)({ pending: w2, sessionId: S2, messages: v2, isStreaming: k2 }), nt = (0, a.useMemo)(() => {
      let e11 = iG.at(-1);
      if (e11) return { resolutionId: e11.resolutionId, card: (0, i.jsx)(n.f, { px: iR.C, py: 1, children: (0, i.jsx)(iB, { resolutions: iG, statuses: iq, onAction: i$, onDismiss: iY, isDismissDisabled: eg2 }) }) };
    }, [iG, iq, i$, iY, eg2]), ns = (0, a.useMemo)(() => ni || nn || O2 || iS2.pending.length > 0 ? (0, i.jsxs)(i.Fragment, { children: [ni && (0, i.jsx)(iI.S, { pending: ni, onOpenRef: e32 }), nn && w2 && (0, i.jsx)(iI.k, { line: w2.setupLine }), iS2.pending.length > 0 && (0, i.jsx)(iI.i, { rows: iS2.pending, onOpenRef: e32 }), O2 && er2 && (0, i.jsx)(iH.f, { client: e10, form: er2, controls: eN2, sessionId: S2, inline: true }, er2.id)] }) : void 0, [ni, w2, nn, O2, er2, eN2, e10, iS2.pending, S2, e32]), nl = (0, a.useCallback)((e11) => l2.files.url(e11), [l2]), nr = (0, a.useMemo)(() => (0, i.jsx)(t.f, { fontSize: "sm", color: e_2, textAlign: "center", pt: 12, children: r.X._({ id: "3R_s8Z", values: { GAMMA_ARTIFACT_PROPER_NOUN: q.rS } }) }), [e_2]), na = (0, i.jsx)(iE.f, { client: e10, sessionId: S2, researchRuns: il2, onOpenResearch: ir2, onOpenFile: e32, renderAriLink: e72, fileUrl: nl, files: l2.files, onSendMessage: iJ || (0, iM.d)(R2) ? void 0 : iu2, footer: ns, connectorResolution: nt, todos: iZ, sentCount: io2, ctaLabel: i6, ctaDisabledReason: i9, onCtaClick: i4 ?? i3, panes: es2, turnRatingSessionId: iS2.isFlushing || iS2.isAwaitingRun || iS2.pending.length > 0 || ig2 ? null : S2, emptyState: nr, topInset: iR.P }), no = (0, iy.f)({ client: e10, sessionId: S2 }), nc = (!eJ2 || !eH2) && !!no, nd = (0, i.jsx)(H, { kbInset: eE2, isCollapsed: eH2, expandArrow: !!eJ2 && "brief" !== eJ2.view, onExpand: eT2, onSubmit: (e11, i10, n2, t2) => id2(e11, i10, void 0, { selectedSkills: t2 }), isStreaming: k2, onStop: () => {
      ex2.connectorApprovalEvents.emit("interrupt", {}), iV.suppressInFlightWake(), iJ || l2.abort().catch((e11) => {
        P.f.logger.warn("agent.stop.failed", { harness_session_id: S2, surface: "mobile", status: e11 instanceof s.s ? e11.status : null }), ik2({ title: r.X._({ id: "2zXn4I" }), status: "error", position: "top", duration: 5e3, isClosable: true });
      });
    }, queue: { ...iS2, enqueue: (e11, i10, n2, t2) => iS2.enqueue({ content: e11, attachments: i10, selectedSkills: t2, clientContext: e52() }) }, sendDisabled: !!i0 || im2.blocksExistingSessions, resume: "preview" === R2, onPrepareResume: ex2.prepareResume, creditWarning: ib2, hideCreditWarning: eJ2?.view === "brief" && eH2, notice: iJ || nc || ej2 || eS2 || eC2 ? (0, i.jsxs)(i.Fragment, { children: [nc && no, (iJ || ej2 || eS2 || eC2) && (0, i.jsx)(iA.f, { sessionId: S2, onOpenFile: e32 })] }) : void 0, prefill: eb2, sessionId: S2, client: e10, workspaceId: eI2?.id, deepResearch: { enabled: ew2, onToggle: (e11) => {
      ex2.setDeepResearch(e11), eA2?.track(e11 ? Y.o.AGENT_ENTRY_DEEP_RESEARCH_ENABLED : Y.o.AGENT_ENTRY_DEEP_RESEARCH_DISABLED, { surface: Y.Q.SESSION });
    } }, collapsedPlaceholder: ne ?? void 0, isHidden: !!eK2 }), nu = (0, a.useMemo)(() => {
      if (!x2) return es2;
      let [e11, ...i10] = (0, iO.e)(es2, x2);
      return [{ ...e11, activeTabId: eJ2?.id ?? null }, ...i10];
    }, [es2, x2, eJ2]), nf = (0, i.jsx)(eQ, { viewableFiles: el2, panes: nu, recentRefs: ed2, onOpen: ie2, onActivate: ii2, onClose: it2 }), np = !eK2 && !eH2, nh = (0, ij.W)({ client: e10, sessionId: S2, files: o2, filesManager: c2, panes: nu, form: er2, formControls: eN2, setTabIndicator: eu2, scaleLegacyCardsToFit: d2, isHostAgentOpen: !eJ2 || !eH2, isChatOverlayOpen: np, onOpenHostAgent: eT2, openTab: e92.openTab, chatCreditWarning: ib2 }), nx = p2;
    x2 && (nx = (0, i.jsx)(X.default, { href: x2.homeHref, passHref: true, children: (0, i.jsx)(B.H, { iconButtonProps: { px: 2 } }) }));
    let nb = { runtime: nh, shownFile: eJ2, describers: e82, replaceRef: e12 ? iN : ea2, replaceLabel: e12 ? iN : eo2, onBack: ia2, hideFilePaneHeader: !!eK2, sheetOpen: np, onSheetClose: eW2, chat: na, onOpenSidebar: (0, J.Q)() ? () => (0, $.M)({ type: "agent_open_sidebar" }) : f2, headerLeading: nx, title: u2, statusLine: ne, headerTrailing: nf, onboardingGeneration: h2, isAgentBusy: k2 || iS2.isFlushing || iS2.isAwaitingRun || iS2.pending.length > 0, canOfferApp: (m2 = v2.findLast((e11) => "assistant" === e11.role), m2?.role === "assistant" && "stop" === m2.stopReason && !m2.errorMessage && !ig2 && !iJ && !ej2), rootChatRef: eM2, recentFile: ih2 ? { fileRef: ih2.ref, titleHint: ih2.titleHint, onOpen: ih2.onOpen ?? e32, session: { client: e10, clearCta: en2, formControls: E2, isStreaming: k2, indicatorTabId: ix2 } } : null, composer: nd }, ng = iC(nb), nm = er2 && eD2 && eX2 ? (0, i.jsx)(et, { form: er2, controls: E2 }) : null;
    return ng ? nm : (0, i.jsxs)(i.Fragment, { children: [nm, (0, i.jsx)(iv, { ...nb })] });
  }], 865140);
}]);
