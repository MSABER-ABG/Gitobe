;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "8787a5fc-f570-79c9-c0e6-d06a9b45064a");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 836864, 378776, 298620, 457128, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(613616), o = e.i(892194);
  e.i(314572);
  var a = e.i(133350), n = e.i(636339), s = e.i(955312), d = e.i(191788), l = e.i(52714), c = e.i(579863), f = e.i(863216), u = e.i(723641), m = e.i(516813);
  e.i(795399);
  var p = e.i(675741);
  e.i(838054);
  var h = e.i(432247), g = e.i(194552), x = e.i(576826), y = e.i(864935);
  let b = (e2) => {
    let { node: t2, decorations: r2, editor: o2 } = e2, { fontSize: a2, placeholder: n2 } = t2.attrs, s2 = (0, x.l)(o2.state.doc).canvasCards && (0, p.f)(a2) ? { "--gml-font-size": a2 } : void 0;
    return (0, i.jsx)(g.f, { dir: (0, y.O)(r2), ...e2, children: (0, i.jsx)(h.f, { as: "li", "data-testid": "bullet-list-item", "data-font-size": a2, "data-placeholder": n2, style: s2 }) });
  };
  var C = e.i(457370), j = e.i(158417), v = e.i(994768);
  let _ = [(e2) => e2.toString(), (e2) => e2 < 1 ? e2.toString() : String.fromCharCode(96 + e2), (e2) => e2 < 1 ? e2.toString() : (function(e3) {
    let i2 = { M: 1e3, CM: 900, D: 500, CD: 400, C: 100, XC: 90, L: 50, XL: 40, X: 10, IX: 9, V: 5, IV: 4, I: 1 }, t2 = "";
    for (let r2 of Object.keys(i2)) {
      let o2 = Math.floor(e3 / i2[r2]);
      e3 -= o2 * i2[r2], t2 += r2.repeat(o2);
    }
    return t2;
  })(e2).toLowerCase()], X = (e2) => {
    let { decorations: t2, node: r2, editor: o2 } = e2, { indent: a2, fontSize: n2, placeholder: s2 } = r2.attrs, d2 = t2.find((e3) => void 0 !== e3.spec.listNumber)?.spec.listNumber, l2 = (_[a2 % _.length] || _[0])(d2), c2 = (0, x.l)(o2.state.doc).canvasCards, f2 = c2 && (0, p.f)(n2) ? { "--gml-font-size": n2 } : void 0, u2 = c2 ? (0, j.PM)(r2.attrs.style, v.f.numbered.reservedCssProps) : void 0;
    return (0, i.jsx)(g.f, { dir: (0, y.O)(t2), ...e2, children: (0, i.jsx)(h.f, { as: "li", className: (0, j.uh)(r2.attrs.class), "data-list-counter": l2, "data-font-size": n2, "data-placeholder": s2, style: f2 || u2 ? { ...f2, ...u2 } : void 0 }) });
  };
  var S = e.i(70146), w = e.i(423409), k = e.i(498494), I = e.i(959022);
  let A = () => null, O = ({ selected: e2 }) => (0, i.jsx)(I.f, { children: (0, i.jsx)(t.f, { pos: "relative", draggable: "true", "data-drag-handle": true, cursor: "grab", contentEditable: "false", position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", height: "1.25rem", color: e2 ? "trueblue.400" : "gray.400", lineHeight: "1rem", fontWeight: "800", children: "---" }) });
  var R = e.i(483880), P = e.i(969641), E = e.i(335799), M = e.i(402818), W = e.i(555145), z = e.i(344233), N = e.i(721455), D = e.i(148318), T = e.i(826480), F = e.i(285042), K = e.i(704273), L = e.i(306841), B = e.i(470020), U = e.i(891494), V = e.i(882255), G = e.i(50034), H = e.i(935020), Q = e.i(864860), Y = e.i(887527), J = e.i(406112), Z = e.i(620020), $ = e.i(654656), q = e.i(524473), ee = e.i(541075);
  e.i(828525);
  var ei = e.i(896620), et = e.i(358280), er = e.i(166179), eo = e.i(618867), ea = e.i(325059), en = e.i(418755);
  e.i(734710);
  var es = e.i(78387), ed = e.i(468738), el = e.i(296690), ec = e.i(940126), ef = e.i(343902), eu = e.i(196444), em = e.i(899611), ep = e.i(256266), eh = e.i(261442), eg = e.i(619668), ex = e.i(662360);
  let ey = (e2) => {
    let { decorations: a2, editor: n2, getPos: s2 } = e2, l2 = (0, d.useRef)(null), c2 = (0, ed.T)(), f2 = (0, Z.f)(), { number: u2 } = (0, ex.l)(a2), m2 = (0, en.g)(eo.j), p2 = (0, en.g)(eo.J), g2 = (0, en.g)((0, eo.z)("aiSplitCardCount")), { maxCards: x2, getUpgradeForCardCount: y2 } = (0, er.v)({ generator: "legacyGenerators", isStructuredEditorMode: true, aiSplitCardCount: g2 }), b2 = (0, o.W)("white", "elevation.2"), C2 = (0, o.W)("blackAlpha.100", "whiteAlpha.100"), j2 = (0, o.W)("gray.600", "gray.400"), v2 = (0, o.W)("gray.400", "gray.500"), _2 = y2(u2), X2 = u2 > x2, S2 = u2 === x2 + 1, w2 = u2 === m2, k2 = (0, eg.s)(u2, m2, x2, X2), A2 = (0, d.useCallback)((e3) => {
      let i2 = s2();
      if ("number" != typeof i2) return;
      let t2 = n2.view.state.doc.nodeAt(i2);
      if (!t2) return void console.error("[SectionCardView] Cannot append card. Node unknown");
      let r2 = i2 + t2.nodeSize;
      n2.chain().insertContentAt(r2, { type: "card", content: [{ type: "paragraph" }] }).focus().selectInsertedNode().run(), c2?.track(es.o.OUTLINE_CARD_ADDED, { source: e3 });
    }, [n2, s2, c2]), O2 = (0, d.useCallback)(() => {
      let e3 = s2();
      "number" == typeof e3 && n2.commands.selectNodeAtPos(e3);
    }, [n2, s2]), R2 = (0, d.useCallback)((e3) => {
      let t2 = f2({ description: (0, i.jsxs)(W.f, { fontSize: "md", children: [(0, i.jsx)(Y.f, { children: e3 }), (0, i.jsx)(Q.f, {}), (0, i.jsx)(P.f, { fontSize: "md", variant: "link", onClick: () => {
        n2.commands.undo(), f2.close(t2);
      }, children: (0, i.jsx)(et.O, { id: "9uI_rE" }) })] }), status: "info", variant: "subtle", duration: 3e3, isClosable: false, position: "top" });
    }, [f2, n2]), E2 = (0, d.useCallback)((e3) => {
      let t2 = s2();
      if ("number" != typeof t2) return;
      let r2 = n2.view.state.doc.nodeAt(t2);
      r2 ? (n2.chain().deleteRange({ from: t2, to: t2 + r2.nodeSize }).selectInsideNodeAtPos(t2).focus().run(), c2?.track(es.o.OUTLINE_CARD_DELETED, { source: e3 }), R2("slide" === p2 ? (0, i.jsx)(et.O, { id: "oooo53" }) : (0, i.jsx)(et.O, { id: "31JlIa" }))) : console.error("[SectionCardView] Cannot delete card. Node unknown");
    }, [n2, s2, c2, R2, p2]), z2 = (0, d.useCallback)(() => {
      let e3 = s2();
      "number" != typeof e3 || (n2.view.state.doc.nodeAt(e3) ? n2.chain().selectInsideNodeAtPos(e3).focus().run() : console.error("[SectionCardView] Cannot focus card. Node unknown"));
    }, [n2, s2]), N2 = (0, d.useCallback)((e3) => {
      let t2 = s2();
      "number" == typeof t2 && (n2.chain().mergeCardWithCardAbove(t2).selectInsideNodeAtPos(t2).focus().run(), c2?.track(es.o.OUTLINE_CARD_MERGED, { source: e3 }), R2("slide" === p2 ? (0, i.jsx)(et.O, { id: "7KAW4v" }) : (0, i.jsx)(et.O, { id: "TtRNg4" })));
    }, [n2, s2, c2, R2, p2]), D2 = (0, eu.p)(a2), T2 = (0, d.useCallback)((e3) => {
      let i2 = s2();
      if ("number" != typeof i2) return;
      let t2 = l2.current || void 0;
      (0, em.f)(n2, e3.nativeEvent, i2, t2), e3.stopPropagation();
    }, [n2, s2]), F2 = (0, o.W)("orange.200", "orange.700"), K2 = (0, o.W)("orange.600", "orange.300");
    return (0, i.jsxs)(I.f, { onDragOver: eh.L, ref: l2, role: "group", children: [S2 && (0, i.jsxs)(W.f, { "data-max-cards-divider": true, spacing: 3, py: 2, my: 1, contentEditable: false, userSelect: "none", children: [(0, i.jsx)(M.f, { borderColor: F2 }), (0, i.jsxs)(W.f, { spacing: 1.5, flexShrink: 0, color: K2, fontSize: "xs", fontWeight: "medium", children: [(0, i.jsx)(ee.f, { icon: q.yG, size: "sm" }), (0, i.jsx)(Y.f, { whiteSpace: "nowrap", children: "slide" === p2 ? (0, i.jsx)(et.O, { id: "8nvQHF" }) : (0, i.jsx)(et.O, { id: "U2OtAU" }) })] }), (0, i.jsx)(M.f, { borderColor: F2 })] }), (0, i.jsxs)(W.f, { className: "card", border: "1px solid", borderColor: D2 ? "var(--chakra-ring-color)" : C2, shadow: X2 ? "none" : "sm", _hover: { shadow: X2 ? "none" : "md" }, transitionProperty: "box-shadow, opacity", transitionDuration: "normal", bg: b2, borderRadius: "md", spacing: 0, align: "stretch", "data-selection-ring": true, pos: "relative", my: 3, mt: 1 === u2 || S2 ? 0 : void 0, role: "group", opacity: X2 ? 0.5 : 1, children: [!(0, ep.r)() && (0, i.jsx)(ev, { isFirstCard: 1 === u2, mergeCardWithCardAbove: N2, nodeViewProps: e2, addCard: A2, focusCard: z2, selectCard: O2, deleteCard: E2 }), (0, i.jsx)(ei.f, { label: X2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(Y.f, { children: ["slide" === p2 ? (0, i.jsx)(et.O, { id: "a-QvfZ" }) : (0, i.jsx)(et.O, { id: "h0LpSC" }), " "] }), (0, i.jsx)(Y.f, { color: v2, children: _2 ? "slide" === p2 ? (0, i.jsx)(et.O, { id: "haITpe" }) : (0, i.jsx)(et.O, { id: "kGXSkw" }) : (0, i.jsx)(et.O, { id: "yLG7qf" }) })] }), placement: "top", children: (0, i.jsx)(r.f, { dir: "column", align: "start", justify: "center", pe: 1, ps: 2, py: { base: 3.5, md: 4 }, w: 12, cursor: X2 ? "help" : "grab", draggable: true, onDragStart: T2, contentEditable: false, onClick: O2, fontSize: u2 >= 100 ? "xs" : "sm", fontFamily: "mono", fontWeight: "600", borderStartRadius: "inherit", userSelect: "none", transitionProperty: "filter", transitionDuration: "normal", _hover: { filter: "brightness(0.95)" }, bg: k2.bg, color: k2.text, children: u2 }) }), (0, i.jsx)(t.f, { p: { base: "0.75em", md: "1em" }, flex: 1, color: X2 ? j2 : void 0, position: "relative", children: (0, i.jsx)(h.f, {}) }), (0, i.jsx)(ej, { isFirstCard: 1 === u2, mergeCardWithCardAbove: N2, addCard: A2, focusCard: z2, deleteCard: E2 })] }), !(0, ep.r)() && !w2 && (0, i.jsx)(eb, { addCard: () => A2("hover_button") })] });
  }, eb = (0, d.memo)(({ addCard: e2 }) => {
    let o2 = (0, en.g)(eo.J);
    return (0, i.jsxs)(r.f, { w: "100%", h: 1, borderRadius: "md", bg: "trueblue.200", transitionProperty: "opacity", transitionDuration: "slow", opacity: 0, _hover: { opacity: 1 }, _focusWithin: { opacity: 1 }, contentEditable: false, my: 1, dir: "column", align: "center", justify: "center", pos: "absolute", transform: "translateY(-0.75rem)", zIndex: 1, children: [(0, i.jsx)(t.f, { pos: "absolute", top: -2, bottom: -2, insetStart: 0, insetEnd: 0 }), (0, i.jsx)(ei.f, { placement: "top", label: "slide" === o2 ? (0, i.jsx)(et.O, { id: "lNISTF" }) : (0, i.jsx)(et.O, { id: "RxFV0G" }), shortcut: "---", children: (0, i.jsx)(z.f, { pos: "absolute", variant: "solid", icon: (0, i.jsx)(ee.f, { icon: q.$E }), "aria-label": "Add card", isRound: true, size: "xs", onClick: e2, tabIndex: -1 }) })] });
  });
  eb.displayName = "CardDivider";
  let eC = { addCard: { label: (0, i.jsx)(et.O, { id: "L_4wuW" }), icon: q.$E }, mergeCardWithCardAbove: { label: (0, i.jsx)(et.O, { id: "oyNB19" }), icon: q.F_ }, deleteCard: { label: (0, i.jsx)(et.O, { id: "cnGeoo" }), icon: q.ff, color: "red.600" } }, ej = (0, d.memo)(({ isFirstCard: e2, addCard: t2, deleteCard: r2, focusCard: o2, mergeCardWithCardAbove: a2 }) => (0, i.jsx)(W.f, { pe: { base: 2, md: 2.5 }, pt: { base: 2, md: 3 }, alignSelf: "start", children: (0, ep.r)() && (0, i.jsx)(N.k, { children: ({ onClose: n2 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(D.f, { onClick: o2, as: z.f, colorScheme: "gray", variant: "ghost", size: "sm", icon: (0, i.jsx)(ee.f, { icon: q.vm, fixedWidth: true }) }), (0, i.jsx)(H.f, { children: (0, i.jsxs)(K.f, { zIndex: "tooltip", children: [(0, i.jsx)(F.f, { onClick: () => {
    n2(), t2("mobile_menu");
  }, icon: (0, i.jsx)(ee.f, { icon: eC.addCard.icon, fixedWidth: true }), children: eC.addCard.label }), !e2 && (0, i.jsx)(F.f, { onClick: () => {
    a2("mobile_menu"), n2();
  }, icon: (0, i.jsx)(ee.f, { icon: eC.mergeCardWithCardAbove.icon, fixedWidth: true }), children: eC.mergeCardWithCardAbove.label }), (0, i.jsx)(T.f, {}), (0, i.jsx)(F.f, { onClick: () => {
    r2("mobile_menu"), n2();
  }, color: eC.deleteCard.color, icon: (0, i.jsx)(ee.f, { icon: eC.deleteCard.icon, fixedWidth: true }), children: eC.deleteCard.label })] }) })] }) }) }));
  ej.displayName = "CardActions";
  let ev = (0, d.memo)(({ nodeViewProps: e2, addCard: r2, selectCard: a2, mergeCardWithCardAbove: n2, deleteCard: s2, isFirstCard: l2 }) => {
    let { isOpen: c2, onOpen: f2, onClose: u2 } = (0, J.f)(), m2 = (0, ea.i)(), p2 = (0, o.W)("gray.400", "gray.500"), h2 = (0, d.useCallback)(() => {
      f2(), a2();
    }, [f2, a2]);
    return (0, i.jsxs)(L.f, { returnFocusOnClose: false, isOpen: c2, onClose: u2, placement: "top", closeOnBlur: true, autoFocus: false, children: [(0, i.jsx)(B.f, { children: (0, i.jsx)(t.f, { position: "absolute", width: ec.E.width, height: ec.E.height, ...(0, ef.$)(m2).outside }) }), (0, i.jsx)(G.f, { children: (0, i.jsx)(t.f, { position: "relative", children: (0, i.jsx)(ef.P, { ...e2, onClick: h2, opacity: +!!c2, _groupHover: { opacity: 1 }, handlePlacement: "outside", label: (0, i.jsxs)($.f, { spacing: 0, children: [(0, i.jsx)(Y.f, { color: p2, children: (0, i.jsx)(et.O, { id: "63lY3K", components: { 0: (0, i.jsx)(Y.f, { color: "white", as: "span" }) } }) }), (0, i.jsx)(Y.f, { color: p2, children: (0, i.jsx)(et.O, { id: "COhrZ5", components: { 0: (0, i.jsx)(Y.f, { color: "white", as: "span" }) } }) })] }) }) }) }), (0, i.jsx)(H.f, { children: (0, i.jsx)(V.f, { p: "0", w: "fit-content", children: (0, i.jsx)(U.f, { p: "1", children: (0, i.jsxs)(W.f, { spacing: 1, children: [(0, i.jsxs)(E.f, { spacing: 0, children: [(0, i.jsx)(el.B, { label: eC.addCard.label, testId: "add-card", onClick: () => {
      u2(), r2("menu");
    }, icon: eC.addCard.icon }), !l2 && (0, i.jsx)(el.B, { label: eC.mergeCardWithCardAbove.label, testId: "merge-card", onClick: () => {
      n2("menu"), u2();
    }, icon: eC.mergeCardWithCardAbove.icon })] }), (0, i.jsx)(M.f, { h: "8", orientation: "vertical" }), (0, i.jsx)(el.B, { label: eC.deleteCard.label, testId: "delete-card", onClick: () => {
      s2("menu"), u2();
    }, icon: eC.deleteCard.icon, color: eC.deleteCard.color })] }) }) }) })] });
  });
  ev.displayName = "CardActionsPopover";
  let e_ = (e2) => ({ card: (0, u.f)({ component: ey, extension: R.f }), sectionBreak: (0, u.f)({ component: e2.hideSectionBreaks ? A : O, extension: k.f }), image: (0, u.f)({ component: w.f, extension: S.f }), bullet: (0, u.f)({ component: b, extension: m.f, as: "ul", attrs: ({ node: e3 }) => ({ indent: String(e3.attrs.indent) }) }), numbered: (0, u.f)({ component: X, extension: C.f, as: "ol", attrs: ({ node: e3 }) => ({ indent: String(e3.attrs.indent) }) }) });
  e.s(["f", 0, e_], 378776);
  var eX = e.i(156058), eS = e.i(848315);
  let ew = { ".ProseMirror": { flex: 1, ...eX.f, ...eS.l }, ".block": { my: "0.5rem", "&.first-block": { mt: "0px !important" }, "&.last-block": { mb: "0px !important" } }, ".block-heading": { fontWeight: "bold", lineHeight: "1.125", _first: { mt: 0 } }, h1: { fontSize: "1.4em" }, h2: { fontSize: "1.2em" }, h3: { fontSize: "1.1em" }, "a[href]": { color: "var(--chakra-colors-trueblue-600)", textDecoration: "underline" } };
  e.s(["f", 0, ew], 298620);
  var ek = e.i(88543), eI = e.i(835128);
  e.i(615835);
  var eA = e.i(25747);
  let eO = () => {
    let { currentWorkspace: e2 } = (0, eA.G)(), i2 = e2?.id;
    (0, eI.f)((e3) => {
      !e3.isDestroyed && i2 && e3.commands.initializeUploadExtension?.(i2);
    }, [i2]);
  };
  e.s(["f", 0, eO], 457128);
  let eR = { ...ew, ...f.l }, eP = (0, d.memo)(d.default.forwardRef(({ hideSectionBreaks: e2, containerProps: c2, editorPadding: f2, placeholder: u2, content: m2, handleKeyDown: p2, extensions: h2, ...g2 }, x2) => {
    let y2 = (0, d.useRef)(p2), b2 = (0, o.W)("gray.500", "gray.400");
    (0, d.useEffect)(() => {
      y2.current = p2;
    }, [p2]);
    let [C2, j2] = (0, d.useState)(true), v2 = (0, d.useMemo)(() => h2 ?? (0, ek.E)({ hideSectionBreaks: e2 }), [h2, e2]), _2 = (0, d.useMemo)(() => e_({ hideSectionBreaks: e2 }), [e2]), X2 = (0, s.f)({ ...g2, content: m2, onCreate: ({ editor: e3 }) => {
      e3.setEditable(g2.editable ?? true, false), g2.onCreate?.({ editor: e3 }), j2(e3?.isEmpty);
    }, onUpdate: ({ editor: e3, transaction: i2, appendedTransactions: t2 }) => {
      g2.onUpdate?.({ editor: e3, transaction: i2, appendedTransactions: t2 }), j2(e3?.isEmpty);
    }, extensions: v2, editorProps: { handleKeyDown: (e3, i2) => y2.current?.(e3, i2), attributes: { "data-testid": "ai-content-editor" } }, immediatelyRender: true });
    return (0, l.f)(X2), (0, d.useImperativeHandle)(x2, () => ({ setContent: (e3) => {
      X2.commands.setContent(e3, { emitUpdate: false }), j2(0 === e3.length);
    }, focus: (e3) => {
      X2.commands.focus(e3);
    } }), [X2]), (0, i.jsxs)(r.f, { fontSize: "sm", direction: "column", flex: "1", pos: "relative", sx: { ".ProseMirror": { padding: f2 } }, ...c2, children: [(0, i.jsx)(r.f, { flex: "1", direction: "column", sx: eR, children: (0, i.jsxs)(n.f, { editor: X2, nodeViewComponents: _2, children: [(0, i.jsx)(eE, {}), (0, i.jsx)("div", { style: { wordBreak: "break-word", flex: 1, display: "flex", flexDirection: "column" }, children: (0, i.jsx)(a.f, { editor: X2 }) })] }) }), u2 && C2 && (0, i.jsx)(t.f, { pos: "absolute", top: f2, insetStart: f2, insetEnd: f2, pointerEvents: "none", color: b2, children: u2 })] });
  }));
  eP.displayName = "AIFreeformEditor";
  let eE = () => ((0, c.f)(), eO(), null);
  e.s(["f", 0, eP], 836864);
}, 189885, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(613616), o = e.i(892194), a = e.i(191788), n = e.i(527799), s = e.i(408122);
  let d = (e2) => {
    let i2 = [...e2];
    for (let e3 = i2.length - 1; e3 > 0; e3--) {
      let t2 = Math.floor(Math.random() * (e3 + 1));
      [i2[e3], i2[t2]] = [i2[t2], i2[e3]];
    }
    return i2;
  };
  e.s(["f", 0, () => {
    let [e2, l] = (0, a.useState)(0), [c, f] = (0, a.useState)(0), u = (0, a.useRef)(null), m = (0, o.W)("white", "elevation.3"), p = (0, o.W)("gray.200", "gray.700"), h = (0, a.useMemo)(() => ({ early: d([s.X._({ id: "oYowxU" }), s.X._({ id: "iNEclt" }), s.X._({ id: "JoFUp2" }), s.X._({ id: "_PZM6A" }), s.X._({ id: "2iYIb_" }), s.X._({ id: "FaSr6e" }), s.X._({ id: "U53QLo" }), s.X._({ id: "WoXyOp" }), s.X._({ id: "SVwan_" }), s.X._({ id: "1nfAq4" }), s.X._({ id: "JIww3u" }), s.X._({ id: "Tl8pZp" }), s.X._({ id: "P4BYIR" }), s.X._({ id: "nUF7ac" }), s.X._({ id: "s1LwXB" }), s.X._({ id: "KrP-Cg" }), s.X._({ id: "MMmc24" }), s.X._({ id: "x6Q4j0" }), s.X._({ id: "JdJt45" }), s.X._({ id: "lsh2bB" })]), middle: d([s.X._({ id: "uc8vYu" }), s.X._({ id: "zarBhc" }), s.X._({ id: "xkF8ir" }), s.X._({ id: "oQbf0Y" }), s.X._({ id: "WokXzH" }), s.X._({ id: "RoWkai" }), s.X._({ id: "Z7OwA8" }), s.X._({ id: "n-YsmU" }), s.X._({ id: "q3-cZc" }), s.X._({ id: "7_PHTT" }), s.X._({ id: "_rOOtp" }), s.X._({ id: "tq_9Ap" }), s.X._({ id: "W8gsLR" }), s.X._({ id: "eLXIyo" }), s.X._({ id: "_hNWVQ" }), s.X._({ id: "rFn8_2" }), s.X._({ id: "AmYQgw" }), s.X._({ id: "9T_Q_F" }), s.X._({ id: "9E4yOv" }), s.X._({ id: "sVZUrG" }), s.X._({ id: "V2BeCa" }), s.X._({ id: "xy38Ci" }), s.X._({ id: "KcMrNI" }), s.X._({ id: "Wg8NdQ" }), s.X._({ id: "ekGre8" })]), late: d([s.X._({ id: "5wA2Gt" }), s.X._({ id: "9fa2bs" }), s.X._({ id: "WbbmND" }), s.X._({ id: "i4VIEc" }), s.X._({ id: "bhzIDr" }), s.X._({ id: "ys4BXu" }), s.X._({ id: "xZtvIa" }), s.X._({ id: "YxHX-N" }), s.X._({ id: "yHF8am" }), s.X._({ id: "7xDL9R" }), s.X._({ id: "aFw9uh" }), s.X._({ id: "KPG_iQ" }), s.X._({ id: "6_3jLX" }), s.X._({ id: "_TUTk_" }), s.X._({ id: "1TtTVC" }), s.X._({ id: "0IEwSe" }), s.X._({ id: "RqaRsL" }), s.X._({ id: "GVuyOS" }), s.X._({ id: "8ANH-2" }), s.X._({ id: "NiEJlu" }), s.X._({ id: "Iylknq" }), s.X._({ id: "7AuA7N" })]) }), []), g = (0, a.useMemo)(() => ((e3, i2, t2 = 3500) => {
      let r2 = Math.floor(e3 / t2);
      return r2 < 2 ? i2.early : r2 < 7 ? [...i2.middle, ...i2.early.slice(0, 3)] : [...i2.late, ...i2.middle.slice(0, 3)];
    })(c, h, 4e3), [h, c]);
    return (0, a.useEffect)(() => {
      u.current = Date.now();
      let e3 = 0, i2 = setInterval(() => {
        u.current && (f(Date.now() - u.current), ++e3 % 4 == 0 && l((e4) => (e4 + 1) % g.length));
      }, 1e3);
      return () => clearInterval(i2);
    }, [g.length]), (0, i.jsx)(t.f, { position: "absolute", bottom: "calc(100% + 10px)", pointerEvents: "none", maxW: "90vw", children: (0, i.jsx)(t.f, { bg: m, borderRadius: "lg", px: 2.5, py: 2, boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.1)", border: "1px solid", borderColor: p, w: { base: "auto", md: "412px" }, minW: { base: "280px", md: "412px" }, children: (0, i.jsx)(r.f, { alignItems: "center", gap: 3, children: (0, i.jsx)(n.f, { fontSize: "md", children: g[e2] }, e2) }) }) });
  }], 189885);
}, 444827, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(918228), r = e.i(887527), o = e.i(892194), a = e.i(277395), n = e.i(541075);
  e.i(828525);
  var s = e.i(896620), d = e.i(358280);
  let l = (0, e.i(191788).memo)(() => {
    let e2 = (0, o.W)("gray.400", "gray.500");
    return (0, i.jsx)(s.f, { placement: "top", label: (0, i.jsxs)(t.f, { spacing: 1, fontFamily: "mono", children: [(0, i.jsx)(r.f, { children: "# Heading 1" }), (0, i.jsx)(r.f, { children: "## Heading 1" }), (0, i.jsx)(r.f, { children: "### Heading 3" }), (0, i.jsx)(r.f, { children: "- Item 1" }), (0, i.jsx)(r.f, { children: "- Item 2" }), (0, i.jsx)(r.f, { children: "- Item 3" })] }), children: (0, i.jsxs)(r.f, { cursor: "help", children: [(0, i.jsx)(r.f, { as: "span", color: e2, me: 1, children: (0, i.jsx)(n.f, { icon: a.S }) }), (0, i.jsx)(d.O, { id: "u6Hp4N" })] }) });
  });
  l.displayName = "MarkdownTip", e.s(["f", 0, l]);
}, 583891, 123529, 449166, (e) => {
  "use strict";
  var i = e.i(169039), t = e.i(794251), r = e.i(161334), o = e.i(158046), a = e.i(530280);
  e.s(["f", 0, function(e2) {
    let n2, { imageProvider: s2, imageModelAutoselect: d2, imageLicense: l2, useThemeStyleForImages: c2, theme: f2, cardContentType: u2, generationType: m2, styleReferenceKey: p2, styledImageModelOverride: h2 } = e2, g2 = e2.artStylePreset ?? (0, a.f)(), x2 = e2.artStylePrompt ?? t.k[g2]?.prompt ?? "", y2 = "custom" === g2 ? e2.styleReferenceImages ?? [] : [];
    e2.artStyleAdditionalKeywords && (x2 = `${x2}. ${e2.artStyleAdditionalKeywords}`);
    let b2 = e2.imageModel;
    d2 && (b2 = (0, i.f)({ cardContentType: u2, imageProvider: s2, imageOptions: { artStylePreset: g2, styleReferenceImages: y2 } }));
    let C = "None";
    "aiGenerated" === s2 && f2 && false !== c2 && (C = "Theme", n2 = (0, o.f)(f2));
    let j = p2 === r.f, v = p2 && !j;
    (v || j) && (g2 = void 0), v && (x2 = void 0);
    let _ = v ? p2 : void 0, X = _ ? h2 : void 0;
    return { imageModel: b2, stylePreset: C, imageStyle: n2, artStylePreset: g2, artStylePrompt: x2, styleReferenceImages: y2, styleReferenceKey: _, styledImageModelOverride: X, serverImageOptions: { model: b2, stylePrompt: n2, stylePreset: C, license: l2, artStylePreset: g2, artStylePrompt: x2, styleReferenceKey: _, modelOverride: X, styleReferenceImages: y2, visualsMenuEnabled: true }, transformImageOptions: { license: l2, provider: s2, generateStyle: n2, model: b2, stylePreset: C, artStylePreset: g2, artStylePrompt: x2, styleReferenceKey: _, modelOverride: X, styleReferenceImages: y2, visualsMenuEnabled: true, modelAutoselect: d2 } };
  }], 583891);
  var n = e.i(618867);
  e.s(["f", 0, (e2) => ({ imageProvider: (0, n.z)("imageProvider")(e2), imageModel: (0, n.z)("imageModel")(e2), imageModelAutoselect: (0, n.z)("imageModelAutoselect")(e2) ?? false, artStylePreset: (0, n.z)("artStylePreset")(e2), artStylePrompt: (0, n.z)("artStylePrompt")(e2), artStyleAdditionalKeywords: (0, n.z)("artStyleAdditionalKeywords")(e2), styleReferenceKey: (0, n.z)("styleReferenceKey")(e2), styledImageModelOverride: (0, n.z)("styledImageModelOverride")(e2), styleReferenceImages: (0, n.z)("styleReferenceImages")(e2), imageLicense: (0, n.z)("imageLicense")(e2), useThemeStyleForImages: (0, n.z)("useThemeStyleForImages")(e2), imageStyle: (0, n.z)("imageStyle")(e2) })], 123529);
  var s = e.i(182535), d = e.i(272191), l = e.i(745725), c = e.i(203828), f = e.i(191788), u = e.i(853081), m = e.i(341010);
  e.i(185340);
  var p = e.i(727961), h = e.i(82050), g = e.i(418755), x = e.i(609589), y = e.i(576897), b = e.i(51355);
  e.s(["f", 0, () => {
    let { push: e2 } = (0, c.useRouter)(), { generate: i2 } = (0, u.C)("DeterminePageMetadata", {}), [t2] = (0, p.xV)(), r2 = (0, g.g)(h.o);
    return { setPageMetadataWithAIAndRedirect: (0, f.useCallback)(async ({ docId: o2, workspaceId: a2, generateVars: n2, firstCards: c2 }) => {
      try {
        let { language: e3, topic: f2, input: u2 } = n2, m2 = (r2?.pages || []).map((e4) => ({ title: e4.title, path: e4.path })), p2 = c2.map((e4) => e4.raw).join("\n"), h2 = c2[0] ? (0, s.getCardTitle)(c2[0].content) : void 0, g2 = true, { promise: y2 } = i2({ workspaceId: a2, variables: { topic: f2 || "", input: u2, language: e3, otherPages: m2, pageHtml: p2 } }), C = await y2, { path: j, title: v } = (0, b.n)(C);
        v || (v = h2 || "Untitled page", g2 = false), j || (j = (0, d.slugifyLowercase)(v)), j = (0, d.slugifyLowercase)(j), (r2?.pages || []).some((e4) => e4.path === j) && (j = `${j}-${(0, l.t)(6)}`), await t2({ variables: { id: o2, title: v, titleEdited: g2, path: (0, x.b)(j) } });
      } catch (e3) {
        console.error(`(caught) useSetPageMetadataWithAI error: ${e3}`);
      }
      e2((0, y.K)({ docId: o2, params: { source: m.$ } }));
    }, [i2, e2, r2, t2]) };
  }], 449166);
}, 557680, (e) => {
  "use strict";
  e.i(795399);
  var i = e.i(933979), t = e.i(191788), r = e.i(463518), o = e.i(853081), a = e.i(689130), n = e.i(482920), s = e.i(297391), d = e.i(169039), l = e.i(794251), c = e.i(357294), f = e.i(418755), u = e.i(158046), m = e.i(929362), p = e.i(395478), h = e.i(618867), g = e.i(233385), x = e.i(359321);
  e.s(["f", 0, () => {
    let [e2, y] = (0, g.i)("imageProvider"), [b, C] = (0, g.E)({ debounce: 500 }), [j, v] = (0, g.i)("imageModelAutoselect", { debounce: 500 }), [_] = (0, g.i)("cardContentType"), { styleTemplate: X } = (0, g.J)(), S = (0, t.useMemo)(() => (({ imageProviderKey: e3, cardContentType: t2, styleTemplate: o2 }) => (a2) => {
      let n2 = r.n[e3]?.modelPickerFilter;
      if (n2 && !n2(a2)) return false;
      if ("image" !== t2) return true;
      if (!(0, s.I)(a2.model)) return false;
      let d2 = ((e4) => {
        if (!e4) return;
        let t3 = i.f[e4];
        if (!t3?.cardDimensions) return;
        let r2 = t3.cardDimensions;
        if ("fluid" !== r2) return m.e[r2]?.targetImageAspectRatio;
      })(o2);
      return !d2 || !!(0, s.e)(a2.model, d2);
    })({ imageProviderKey: e2, cardContentType: _, styleTemplate: X }), [e2, _, X]), w = (0, t.useCallback)((e3) => {
      v(false), C(e3);
    }, [v, C]), k = (0, t.useCallback)((e3) => {
      y(e3), "aiAnimation" === e3 != !!s.G[b]?.isVideoModel && v(true);
    }, [y, b, v]), [I, A] = (0, g.i)("artStylePreset", { debounce: 500 }), O = I ?? "photorealistic", [R, P] = (0, g.i)("artStylePrompt", { debounce: 500 }), E = R ?? l.k[O].prompt, [M, W] = (0, g.i)("styleReferenceImages"), z = (0, t.useMemo)(() => M ?? [], [M]), N = (0, t.useRef)("custom" === O ? E : ""), D = (0, t.useRef)("custom" === O ? z : []);
    (0, t.useEffect)(() => {
      "custom" === O && (N.current = E, D.current = z);
    }, [O, E, z]);
    let T = (0, t.useCallback)((e3) => {
      A(e3), "custom" === e3 ? (P(N.current), W(D.current)) : P(l.k[e3].prompt);
    }, [A, P, W]), F = (0, f.Q)(), K = (0, t.useCallback)((e3) => {
      "function" == typeof e3 ? W(e3((0, h.z)("styleReferenceImages")(F.getState()) ?? [])) : W(e3);
    }, [W, F]), L = (0, t.useCallback)(() => {
      v(true);
    }, [v]), B = (0, c.f)({ styleReferenceImages: z, setStyleReferenceImages: K, model: b, enableModelAutoselect: L, isAutoselectEnabled: j ?? false }), [U, V] = (0, g.i)("styleReferenceKey"), [G, H] = (0, g.i)("styledImageModelOverride"), [Q, Y] = (0, g.i)("artStyleAdditionalKeywords", { debounce: 500 }), J = Q ?? "", [Z] = (0, g.i)("imageStyle", { debounce: 500 }), [$] = (0, g.M)(), { allThemes: q } = (0, x.f)(), [ee, ei] = (0, t.useState)([]), et = (0, t.useRef)(void 0), er = (0, t.useRef)(true);
    (0, t.useEffect)(() => {
      if (er.current = true, "custom" === O) return;
      let e3 = (0, a.B)((0, n.Z)()).englishName, i2 = q.find((e4) => e4.id === $), t2 = i2 ? (0, u.f)(i2) : void 0;
      return et.current && clearTimeout(et.current), et.current = setTimeout(async () => {
        let i3 = await (0, o.Y)({ promptKey: "SuggestExtraKeywords", variables: { artStylePrompt: E ?? "", themePrompt: t2 ?? "", numKeywords: 10, language: e3 } });
        er.current && ei(i3.split("\n").map((e4) => e4.trim()).filter(Boolean));
      }, 500), () => {
        er.current = false, et.current && clearTimeout(et.current);
      };
    }, [E, Z, $, q, O]);
    let [eo, ea] = (0, g.i)("useThemeStyleForImages", { debounce: 500 }), en = q.find((e3) => e3.id === $), es = en ? (0, u.f)(en) : void 0, ed = (0, t.useMemo)(() => $ ? { enabled: false !== eo, onChange: (e3) => ea(e3), description: es } : null, [$, eo, ea, es]), [el, ec] = (0, g.i)("imageLicense"), ef = (0, t.useMemo)(() => q.find((e3) => e3.id === $) || p.f, [q, $]), eu = (0, t.useMemo)(() => ef?.config?.accentBackgrounds?.length > 0, [ef]);
    return { settings: (0, t.useMemo)(() => ({ provider: { value: e2, onChange: k }, hasAccentImages: eu, model: { value: b, onChange: w, autoselect: { isActive: j ?? false, onChooseAutoselect: () => v(true), model: (0, d.f)({ cardContentType: _, imageProvider: e2, imageOptions: { artStylePreset: O, styleReferenceImages: z } }) } }, artStyle: { preset: O, prompt: E, onPresetChange: T, onPromptChange: "custom" === O ? P : void 0, styleReferences: B, styleReferenceKey: U, onStyleReferenceKeyChange: V, styledImageModelOverride: G, onStyledImageModelOverrideChange: H }, keywords: { value: J, onChange: Y, suggestions: ee }, themeStyle: ed, license: { value: el, onChange: ec } }), [e2, k, eu, b, w, j, _, O, z, E, T, P, B, J, Y, ee, ed, el, ec, v, U, V, G, H]), modelFilter: S };
  }]);
}]);
