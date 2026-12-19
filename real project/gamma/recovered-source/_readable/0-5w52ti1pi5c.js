;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "99410bac-820e-da36-50ee-feef62b010ad");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 409539, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(560226), r = e.i(555145), n = e.i(887527), s = e.i(892194), a = e.i(575084), o = e.i(541075);
  e.i(828525);
  var l = e.i(896620), d = e.i(358280);
  e.s(["f", 0, ({ charCount: e2, max: c, shouldShow: u, tooltipLabelExceeds: f, tooltipLabelDoesntExceed: m, units: h, ...x }) => {
    let p = (0, s.W)("gray.600", "gray.400"), g = (0, s.W)("blackAlpha.700", "whiteAlpha.700"), b = (0, s.W)("blackAlpha.200", "whiteAlpha.200"), j = "";
    return u && (j = e2 > c ? f ?? (0, i.jsx)(d.O, { id: "YEfcBv" }) : m ?? (0, i.jsx)(d.O, { id: "ZSr_Fa" })), (0, i.jsx)(l.f, { label: j, placement: "top", children: (0, i.jsxs)(r.f, { p: 1, px: 2, borderRadius: "md", display: "inline-flex", bg: e2 > c ? "red.200" : e2 >= 0.9 * c ? "orange.200" : "transparent", color: e2 > c ? "red.700" : e2 >= 0.9 * c ? "orange.700" : p, fontSize: "sm", cursor: "help", zIndex: 1, opacity: +!!u, transitionProperty: "common", transitionDuration: "normal", borderWidth: "1px", borderColor: e2 > c ? "red.300" : e2 >= 0.9 * c ? "orange.300" : "transparent", ...x, children: [e2 > c ? (0, i.jsx)(o.f, { icon: a.nA }) : (0, i.jsx)(t.f, { value: e2 / c * 100, color: g, trackColor: b, thickness: "12px", size: 4 }), (0, i.jsxs)(n.f, { children: [e2, "/", c, h ? ` ${h}` : ""] })] }) });
  }]);
}, 355602, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), r = e.i(613616), n = e.i(96095), s = e.i(654656), a = e.i(524473), o = e.i(541075);
  e.i(314572);
  var l = e.i(133350), d = e.i(636339), c = e.i(955312), u = e.i(835128), f = e.i(717834), m = e.i(358280), h = e.i(521689), x = e.i(191788), p = e.i(418755), g = e.i(52714), b = e.i(579367), j = e.i(863216), v = e.i(378776), A = e.i(981721), w = e.i(298620), C = e.i(88543), S = e.i(457128), y = e.i(618867);
  let k = { ...b.f, ...w.f, ...j.l }, I = (0, x.memo)(({ ...e2 }) => {
    let t2 = (0, p.g)(y.a), r2 = (0, x.useMemo)(() => (0, v.f)({ hideSectionBreaks: false }), []), n2 = (0, c.f)({ ...e2, extensions: C.W, editorProps: { attributes: { "data-testid": "ai-content-editor" } }, immediatelyRender: true });
    return n2.editorId = A.f, (0, g.f)(n2), (0, i.jsx)(d.f, { editor: n2, nodeViewComponents: r2, children: (0, i.jsx)(R, { editor: n2, isGenerating: t2 }) });
  });
  I.displayName = "AICardEditor";
  let R = ({ editor: e2, isGenerating: n2 }) => {
    let d2 = (0, p.g)(y.i), c2 = (0, p.g)(y.j), x2 = (0, p.g)(y.J);
    (0, S.f)(), (0, u.f)((e3) => {
      e3.setEditable(!n2), e3.view.dispatch(e3.state.tr);
    }, [n2]);
    let g2 = (0, f.f)((e3) => {
      e3.chain().insertContentAt(e3.state.doc.content.size, { type: "card", content: [{ type: "paragraph" }] }).selectInsertedNode().run();
    });
    return (0, i.jsxs)(r.f, { flex: "1", direction: "column", sx: k, p: { base: 2, md: 3 }, children: [(0, i.jsx)("div", { style: { wordBreak: "break-word", display: "flex", flexDirection: "column" }, children: (0, i.jsx)(l.f, { editor: e2 }) }), n2 && (0, i.jsx)(s.f, { children: (0, h.default)(d2 - c2).map((e3) => (0, i.jsx)(T, {}, e3)) }), !n2 && (0, i.jsx)(t.f, { boxShadow: "none", leftIcon: (0, i.jsx)(o.f, { icon: a.$E, fixedWidth: true }), onClick: g2, children: "slide" === x2 ? (0, i.jsx)(m.O, { id: "lNISTF" }) : (0, i.jsx)(m.O, { id: "RxFV0G" }) })] });
  }, T = () => (0, i.jsx)(n.f, { height: 14, width: "100%", borderRadius: "md" });
  e.s(["f", 0, I]);
}, 507718, 551369, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(969641), n = e.i(335799), s = e.i(613616), a = e.i(555145), o = e.i(222625), l = e.i(864860), d = e.i(887527), c = e.i(892194), u = e.i(654656), f = e.i(524473), m = e.i(541075);
  e.i(828525);
  var h = e.i(896620), x = e.i(315261), p = e.i(358280), g = e.i(191788), b = e.i(409539), j = e.i(444827), v = e.i(722401), A = e.i(418755), w = e.i(305463), C = e.i(355602), S = e.i(836864), y = e.i(88543), k = e.i(287239), I = e.i(233385), R = e.i(166179), T = e.i(583513), O = e.i(618867), _ = e.i(720668);
  let D = (0, g.memo)(({ showAddBreaks: e2, showTopbar: D2 = false, hideFooter: z2 = false, containerProps: W2, onEditorUpdate: E2, showContentTip: X2, onAddClick: P2, isAdding: F2, hideSectionBreaks: H2 = false, isAddingBreaks: V2, canAddBreaks: L2, canRemoveBreaks: N, removeSectionBreaks: G, addSectionBreaks: q, onChangeMode: J }) => {
    let U = (0, A.g)(O.o), M = (0, A.g)(O.a), { setEditorInstance: B } = (0, v.l)(), K = (0, I.H)({ debounce: 500 }), Y = (0, A.Q)(), Q = (0, c.W)("white", "elevation.2"), $ = (0, c.W)("gray.200", "gray.700"), Z = (0, c.W)("gray.500", "gray.400"), [ee] = (0, I.i)("editorMode"), ei = (0, g.useRef)(false), et = (0, g.useCallback)(({ editor: e3, transaction: i2 }) => {
      ei.current && i2.docChanged && (E2?.({ editor: e3 }), K({ content: (0, k.V)(e3.state.doc, ee) }));
    }, [E2, K, ee]), er = (0, A.g)(O.s), en = (0, g.useCallback)(({ editor: e3 }) => {
      B(e3);
      let i2 = (0, O.g)(Y.getState()), t2 = (0, w.H)(i2), r2 = (0, y.N)(t2, ee).content.toJSON();
      e3.commands.setContent(r2, { emitUpdate: false }), ei.current = true;
    }, [B, Y, ee]), es = "structured" === ee, ea = (0, A.g)(O.g), eo = (0, A.g)(O.j), el = (0, A.g)(O.J), ed = (0, A.g)((0, O.z)("aiSplitCardCount")), { maxCards: ec } = (0, R.v)({ generator: "legacyGenerators", isStructuredEditorMode: es, aiSplitCardCount: ed }), { maxTokens: eu } = (0, T.p)(), ef = es && eo > ec;
    return (0, i.jsxs)(u.f, { borderRadius: "md", spacing: 3, align: "start", opacity: U ? 0.75 : 1, pointerEvents: U ? "none" : "inherit", cursor: U ? "not-allowed" : void 0, h: "100%", children: [X2 && (0, i.jsxs)(t.f, { fontSize: "sm", pos: "relative", w: "100%", children: [(0, i.jsx)(p.O, { id: "4b3oEV" }), " ", (0, i.jsx)(x.f, { label: (0, i.jsx)(p.O, { id: "tztPjl" }) })] }), (0, i.jsxs)(s.f, { flex: "1", w: "100%", bg: Q, borderRadius: "lg", boxShadow: "sm", direction: "column", children: [D2 && (0, i.jsxs)(a.f, { position: "relative", py: 2, mx: 4, borderBottom: "1px", borderColor: $, children: [(0, i.jsx)(l.f, {}), (0, i.jsx)(_.I, { onChangeMode: J }), (0, i.jsx)(l.f, {}), e2 && (0, i.jsxs)(n.f, { size: "sm", pos: { base: "static", lg: "absolute" }, insetEnd: 0, children: [N && (0, i.jsx)(h.f, { label: (0, i.jsx)(p.O, { id: "SAXakl" }), placement: "top", children: (0, i.jsx)(r.f, { onClick: G, boxShadow: "none", children: (0, i.jsx)(m.f, { icon: f.AR }) }) }), L2 && (0, i.jsx)(h.f, { label: "slide" === el ? (0, i.jsx)(p.O, { id: "uEXf2H" }) : (0, i.jsx)(p.O, { id: "gQ11yF" }), placement: "top", children: (0, i.jsx)(r.f, { boxShadow: "none", isLoading: V2, onClick: () => q?.(ea), children: (0, i.jsx)(m.f, { icon: f.Bq, fixedWidth: true }) }) })] })] }), "freeform" === ee ? (0, i.jsx)(S.f, { onUpdate: et, onCreate: en, hideSectionBreaks: H2, editorPadding: 6, containerProps: W2, placeholder: !M && (0, i.jsx)(p.O, { id: "xafDnF" }) }) : (0, i.jsx)(s.f, { fontSize: "sm", direction: "column", flex: "1", pos: "relative", ...W2, children: (0, i.jsx)(C.f, { onUpdate: et, onCreate: en }) }), !z2 && (0, i.jsxs)(a.f, { fontSize: "sm", px: 4, py: 3, alignItems: "center", color: Z, children: [es ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(s.f, { flex: "1", gap: 2, alignItems: "center", children: ef ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(d.f, { color: Z, children: "slide" === el ? (0, i.jsx)(p.O, { id: "RjoPUL", values: { cardCount: eo } }) : (0, i.jsx)(p.O, { id: "AIG04_", values: { cardCount: eo } }) }), (0, i.jsx)(d.f, { fontWeight: "semibold", children: "slide" === el ? (0, i.jsx)(p.O, { id: "ikCDjF", values: { maxCards: ec } }) : (0, i.jsx)(p.O, { id: "FHwsoV", values: { maxCards: ec } }) })] }) : (0, i.jsx)(d.f, { children: "slide" === el ? (0, i.jsx)(p.O, { id: "RjoPUL", values: { cardCount: eo } }) : (0, i.jsx)(p.O, { id: "AIG04_", values: { cardCount: eo } }) }) }), (0, i.jsx)(s.f, { flex: "2", justifyContent: "center", display: { base: "none", md: "flex" }, children: (0, i.jsx)(d.f, { children: "slide" === el ? (0, i.jsx)(p.O, { id: "ejY_Cb", components: { 0: (0, i.jsx)(o.f, {}) } }) : (0, i.jsx)(p.O, { id: "wLLdhd", components: { 0: (0, i.jsx)(o.f, {}) } }) }) }), (0, i.jsx)(s.f, { flex: "1", justifyContent: "flex-end", children: (0, i.jsx)(b.f, { charCount: er, max: eu, shouldShow: true, bg: Q, borderColor: Q, fontFamily: "mono" }) })] }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(l.f, { flex: "1" }), (0, i.jsx)(s.f, { flex: "2", justifyContent: "center", children: (0, i.jsx)(j.f, {}) }), (0, i.jsx)(s.f, { flex: "1", justifyContent: "flex-end", children: (0, i.jsx)(b.f, { charCount: er, max: eu, shouldShow: true, bg: Q, borderColor: Q, fontFamily: "mono" }) })] }), P2 && (0, i.jsx)(r.f, { variant: "solid", size: "sm", onClick: P2, isLoading: F2, leftIcon: (0, i.jsx)(m.f, { icon: f.zz }), children: "slide" === el ? (0, i.jsx)(p.O, { id: "lNISTF" }) : (0, i.jsx)(p.O, { id: "RxFV0G" }) })] })] })] });
  });
  D.displayName = "AIGeneratorContent", e.s(["f", 0, D], 507718);
  var z = e.i(721455), W = e.i(148318), E = e.i(704273), X = e.i(259658), P = e.i(935020), F = e.i(408122), H = e.i(730396), V = e.i(979928), L = e.i(372764);
  e.s(["f", 0, ({ docFormatType: e2, onSelectStyleTemplate: t2, selectedStyleTemplate: n2 }) => {
    if ("webpage" === e2) return null;
    let s2 = (0, L.e)(e2), a2 = V.$[n2];
    return (0, i.jsxs)(z.k, { children: [(0, i.jsx)(W.f, { as: r.f, rightIcon: (0, i.jsx)(m.f, { size: "xs", icon: f.dH }), leftIcon: (0, i.jsx)(m.f, { size: "xs", icon: a2.icon }), variant: "plain", boxShadow: "none", size: "sm", minW: "150px", textAlign: "start", w: "100%", flex: 1, children: a2.label() }), (0, i.jsx)(P.f, { children: (0, i.jsx)(E.f, { maxH: "50vh", overflowY: "scroll", zIndex: "tooltip", children: (0, i.jsx)(X.f, { title: "slide" === (0, V.h)(e2) ? F.X._({ id: "-tcsMM" }) : F.X._({ id: "HMpfdQ" }), textAlign: "start", children: (0, i.jsx)(H.f, { docFormatCategory: s2, onSelectStyleTemplate: t2, selectedStyleTemplate: n2 }) }) }) })] });
  }], 551369);
}, 287239, (e) => {
  "use strict";
  var i = e.i(305463), t = e.i(572943);
  let r = () => (0, i.B)().addRule("keepImagesAsHtml", { filter: "img", replacement: function(e2, i2) {
    return i2.getAttribute("src") ? i2.outerHTML : "";
  } }).addRule("keepLinksAsHtml", { filter: "a", replacement: function(e2, i2) {
    let t2 = i2.getAttribute("href");
    return t2 ? `<a href="${t2}">${e2}</a>` : e2;
  } });
  e.s(["V", 0, (e2, t2) => {
    if ("structured" !== t2) return (0, i.J)(e2, false, r());
    {
      let t3 = [];
      return e2.forEach((e3) => {
        let n = (0, i.J)(e3, false, r());
        t3.push(n);
      }), t3.join("\n\n---\n\n");
    }
  }, "N", 0, (e2) => {
    if (("PptxUpload" === e2.source || "GoogleSlides" === e2.source) && e2.slideHtml) {
      let n2 = r();
      return e2.slideHtml.map(t.f).map((e3) => (0, i.a)(e3, void 0, n2)).join("\n\n---\n\n");
    }
    if (e2.markdown) {
      let t2 = (0, i.H)(e2.markdown);
      return (0, i.a)(t2, void 0, r());
    }
    let n = (0, t.f)(e2.html);
    return (0, i.a)(n, void 0, r());
  }]);
}, 205602, 782457, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(865799), r = e.i(428683), n = e.i(969641), s = e.i(641099), a = e.i(918228), o = e.i(887527), l = e.i(892194), d = e.i(500425), c = e.i(524473), u = e.i(575084), f = e.i(541075);
  e.i(828525);
  var m = e.i(896620), h = e.i(408122), x = e.i(191788);
  e.i(144786);
  var p = e.i(275316), g = e.i(607663), b = e.i(979928), j = e.i(610078), v = e.i(256266), A = e.i(233385), w = e.i(721455), C = e.i(148318), S = e.i(704273), y = e.i(259658), k = e.i(182895), I = e.i(935020), R = e.i(555145), T = e.i(654656), O = e.i(349904), _ = e.i(268236), D = e.i(849187), z = e.i(534904), W = e.i(736386), E = e.i(418755);
  e.i(734710);
  var X = e.i(78387), P = e.i(334784), F = e.i(618867);
  let H = { src: e.i(287029).default, width: 386, height: 291, blurWidth: 8, blurHeight: 6, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAYAAAD+Bd/7AAAA0UlEQVR42gHGADn/ADmd0/8smNH/KJbQ/yWWz/8jltD/KZnR/y2a0v83ndL8AKXI3v98t9T/b7O+/2iuxf92tNf/k8Db/5rD3P+kx9z8AFaRsP+SuLX/eLR4/1qciP9Vka3/T5Kt/1GTqv9Yl6r8AFF7ff+Xu5T/VKNj/0iUZv8+c3n/QHZ5/0d4c/9OfG78AH6UhP9/t33/RZ1f/0aVYf9Rdmj/YHho/2V7af9ieWr8ANivqfyfqY38cpd7/HGKfvyDe4n8qY2W/NGko/zSpaT5W1B97YeoYRcAAAAASUVORK5CYII=" }, V = { src: e.i(624331).default, width: 471, height: 292, blurWidth: 8, blurHeight: 5, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAYAAAB4ka1VAAAAnklEQVR42h3KPQ7BcABA8U5Gg9EVXEi4gAWDUeIWkjqAxSARaZow6JeqViNSbWmihEaDQzz/dvhN70mVzpJCfaDSkk3awnDm0Bxr1PoKUrWn0Bitmax8sseFLI14pyGe5dGVdSRZBDcI+bwSvkJ+i4h3PtZii6PtkfJ7XMZfJobnVQwhiXvAWFgcrXKIKKTnE4Hh4qs29sxgM9XR5iZ/cKd+w4DglbEAAAAASUVORK5CYII=" }, L = [{ value: "responsive", label: () => h.X._({ id: "1gUYFw" }), description: () => "slide" === (0, F.J)((0, E.R)().getState()) ? h.X._({ id: "m0GcAS" }) : h.X._({ id: "UAdoKl" }), image: V, icon: u.PQ }, { value: "image", label: () => h.X._({ id: "qvQog4" }), description: () => "slide" === (0, F.J)((0, E.R)().getState()) ? h.X._({ id: "RHTxFq" }) : h.X._({ id: "ig9qPY" }), image: H, icon: u.aO }, { value: "code", label: () => h.X._({ id: "EWPtMO" }), description: () => "slide" === (0, F.J)((0, E.R)().getState()) ? h.X._({ id: "g7Ic1u" }) : h.X._({ id: "7W6i_i" }), image: V, icon: u.dL, badge: "beta", featureFlag: "codeCards" }], N = ["deck", "social"];
  function G() {
    let e2 = (0, D.S)("codeCards");
    return (0, x.useMemo)(() => L.filter((i2) => !i2.featureFlag || "codeCards" === i2.featureFlag && e2), [e2]);
  }
  let q = (0, x.memo)(({ canUseStudioMode: e2 }) => {
    let [t2, r2] = (0, A.i)("cardContentType"), { openUpsellModal: s2 } = (0, W.l)(), a2 = (0, l.W)("gray.50", "elevation.3"), d2 = (0, l.W)("gray.600", "gray.400"), u2 = G(), m2 = (0, E.g)(F.J), p2 = u2.find((e3) => e3.value === t2) || u2[0], g2 = (0, x.useCallback)((i2) => {
      "image" !== i2 || e2 ? r2(i2) : s2({ segmentEvent: X.o.GAMMA_PRO_UPSELL_CALLOUT_STUDIO_MODE, upsellLocation: "studioMode", targetFeature: P.j });
    }, [r2, e2, s2]);
    return (0, i.jsxs)(w.k, { children: [(0, i.jsx)(C.f, { as: n.f, rightIcon: (0, i.jsx)(f.f, { size: "xs", icon: c.dH }), variant: "plain", boxShadow: "none", size: "sm", textAlign: "start", w: "100%", minW: "fit-content", flex: 1, children: (0, i.jsxs)(R.f, { spacing: 2, minW: "fit-content", children: [(0, i.jsx)(O.V, { backgroundImage: p2.image.src, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", minW: "2em", h: "1.25em", borderRadius: "md", color: "white", children: (0, i.jsx)(f.f, { icon: p2.icon, size: "xs", style: { filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.55))" } }) }), (0, i.jsx)(o.f, { children: p2.label() }), (0, i.jsx)(_.f, { badge: p2.badge, size: "xs" })] }) }), (0, i.jsx)(I.f, { children: (0, i.jsx)(S.f, { maxH: "50vh", overflowY: "scroll", zIndex: "tooltip", children: (0, i.jsx)(y.f, { type: "radio", value: t2 ?? "responsive", onChange: (e3) => g2(e3), title: "slide" === m2 ? h.X._({ id: "r2Z848" }) : h.X._({ id: "zl4csD" }), textAlign: "start", children: u2.map((t3) => (0, i.jsx)(k.f, { value: t3.value, px: 3, py: 3, borderRadius: "md", _hover: { bg: a2 }, children: (0, i.jsxs)(R.f, { spacing: 3, align: "stretch", w: "100%", children: [(0, i.jsx)(O.V, { backgroundImage: t3.image.src, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", w: "3em", borderRadius: "md", color: "white", children: (0, i.jsx)(f.f, { icon: t3.icon, size: "sm", style: { filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.55))" } }) }), (0, i.jsxs)(T.f, { align: "start", spacing: 0.5, flex: 1, children: [(0, i.jsxs)(R.f, { spacing: 2, children: [(0, i.jsx)(o.f, { fontWeight: "semibold", fontSize: "md", children: t3.label() }), (0, i.jsx)(_.f, { badge: t3.badge, size: "xs" }), "image" === t3.value && !e2 && (0, i.jsx)(z.D, { product: "pro" })] }), (0, i.jsx)(o.f, { fontSize: "sm", color: d2, children: t3.description() })] })] }) }, t3.value)) }) }) })] });
  });
  q.displayName = "CardContentTypeDropdown", e.s(["j", 0, L, "h", 0, q, "m", 0, N, "a", 0, G], 782457);
  let J = () => ({ deck: { label: b.m.deck.name, selectedIcon: u.Ng, icon: d.Ng, description: b.m.deck.description }, webpage: { label: b.m.webpage.name, selectedIcon: u.b9, icon: d.b9, description: b.m.webpage.description }, document: { label: b.m.document.name, selectedIcon: u.Qr, icon: d.Qr, description: b.m.document.description }, social: { label: b.m.social.name, selectedIcon: u.ek, icon: d.ek, description: b.m.social.description, featureFlag: "aiSocialFormat" } }), U = { label: () => h.X._({ id: "SL8jyD" }), selectedIcon: u.aO, icon: d.aO, description: () => h.X._({ id: "R4bi14" }), badge: () => h.X._({ id: "FWfAqS" }) }, M = ({ label: e2, icon: s2, description: d2, selectedIcon: m2, isSelected: h2, onClick: x2, hideCheckbox: p2, badge: g2 }) => {
    let b2 = "blue.600", j2 = (0, l.W)("gray.200", "gray.700"), A2 = (0, l.W)("gray.700", "gray.300"), w2 = (0, l.W)("gray.200", "gray.600"), C2 = (0, l.W)("blue.50", "blue.900"), S2 = (0, l.W)("trueblue.700", "blue.200"), y2 = (0, l.W)("trueblue.50", "trueblue.900"), k2 = (0, l.W)("trueblue.600", "blue.300"), I2 = (0, l.W)("trueblue.300", "trueblue.500");
    return (0, i.jsxs)(a.f, { as: n.f, h: "auto", textShadow: "none", variant: "plain", p: { base: 2, sm: 3 }, minW: "7rem", spacing: 1, w: "100%", cursor: "pointer", textAlign: "center", transition: "all 300ms ease", border: "1px solid", bg: h2 ? C2 : void 0, borderRadius: "md", boxShadow: "sm", borderColor: h2 ? b2 : j2, color: h2 ? S2 : A2, onClick: x2, _hover: (0, v.r)() ? { color: A2 } : { bg: y2, borderColor: "trueblue.400" }, position: "relative", children: [!p2 && (0, i.jsx)(r.f, { fontSize: "md", position: "absolute", insetStart: 1.5, top: 1.5, color: h2 ? b2 : w2, children: (0, i.jsx)(f.f, { icon: h2 ? u.JT : c.YH }) }), (0, i.jsx)(r.f, { fontSize: { base: "lg", sm: "xl" }, color: h2 ? k2 : I2, children: (0, i.jsx)(f.f, { icon: h2 ? m2 : s2 }) }), (0, i.jsx)(o.f, { fontSize: { base: "xs", md: "sm" }, fontWeight: "500", noOfLines: 1, children: e2 }), d2 && (0, i.jsx)(o.f, { mt: 2, fontSize: "xs", fontWeight: "500", whiteSpace: "normal", children: d2 }), g2 && (0, i.jsx)(t.f, { position: "absolute", top: 1, insetEnd: 1, colorScheme: "green", size: "xs", children: g2 })] });
  }, B = (0, x.memo)(({ hideCheckbox: e2, onSetFormat: t2, wrap: r2, allowedFormats: n2, showGraphicsFormat: a2, isGraphicsSelected: o2, onSelectGraphicsFormat: l2 }) => {
    let d2, { format: c2, setFormat: u2 } = (0, A.J)(), { updateUserSettings: f2 } = (0, j.f)(), [h2] = (0, A.i)("cardContentType"), x2 = (0, g.f)(J);
    d2 = n2 || ("image" === h2 ? N : Object.keys(x2));
    let b2 = Object.fromEntries(Object.entries(x2).filter(([e3]) => d2.includes(e3))), v2 = Object.keys(b2).length + +!!a2;
    return (0, i.jsxs)(s.f, { flex: 1, columns: { base: 2, md: r2 ? 2 : v2 }, spacing: 2, mb: 4, children: [Object.entries(b2).map(([r3, { label: n3, icon: s2, selectedIcon: a3, description: d3, featureFlag: h3, badge: x3 }]) => h3 && !p.h.get(h3) ? null : (0, i.jsx)(m.f, { placement: "top", label: d3(), children: (0, i.jsx)(M, { label: n3(), icon: s2, selectedIcon: a3, hideCheckbox: e2, onClick: () => {
      u2(r3), t2?.(r3), l2?.(false), f2({ set: { generationPreferredFormat: r3 } });
    }, isSelected: !o2 && r3 === c2, badge: x3 && x3() }) }, r3)), a2 && (0, i.jsx)(m.f, { placement: "top", label: U.description(), children: (0, i.jsx)(M, { label: U.label(), icon: U.icon, selectedIcon: U.selectedIcon, hideCheckbox: e2, onClick: () => {
      l2?.(true);
    }, isSelected: o2, badge: U.badge?.() }) })] });
  });
  B.displayName = "FormatPickerComponent", e.s(["F", 0, J, "a", 0, M, "D", 0, B], 205602);
}, 987111, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), r = e.i(613616), n = e.i(676828), s = e.i(555145), a = e.i(524473), o = e.i(541075), l = e.i(358280), d = e.i(203828), c = e.i(159859), u = e.i(325059), f = e.i(820555), m = e.i(96889);
  e.s(["f", 0, ({ pageTitle: e2, pageIcon: h, rightItem: x, centerItem: p, onClick: g, isBackButtonLoading: b, navIconOverride: j, navLabelOverride: v, styleProps: A, onDarkBackground: w = false }) => {
    (0, c.R)("ref", "channelId");
    let C = (0, u.i)(), { query: S } = (0, d.useRouter)(), y = S.ref, { goToScreen: k, navEnabled: I, isInModal: R } = (0, m.w)(), T = m.T.includes(y), O = C ? a.t6 : a.eI;
    if ((0, f.Q)()) return null;
    let _ = T || R, D = j || (_ ? O : a.jK), z = v || (_ ? (0, i.jsx)(l.O, { id: "iH8pgl" }) : (0, i.jsx)(l.O, { id: "i0qMbr" })), W = T ? y : R ? "createWithAI" : "home";
    return (0, i.jsxs)(s.f, { px: 4, pe: R ? 10 : void 0, position: "relative", zIndex: "10", width: "100%", spacing: 3, alignItems: "flex", ...A, children: [(0, i.jsx)(r.f, { flex: "1", children: I && (0, i.jsx)(t.f, { size: "sm", leftIcon: (0, i.jsx)(o.f, { icon: D, fixedWidth: true }), variant: w ? "outline" : "plain", color: w ? "white" : void 0, borderColor: w ? "white" : void 0, _hover: w ? { bg: "whiteAlpha.200" } : void 0, _active: w ? { bg: "whiteAlpha.300" } : void 0, isLoading: b, onClick: () => {
      g ? g() : k(W);
    }, children: z }) }), (0, i.jsx)(r.f, { flex: "3", align: "center", justify: "center", children: p || (0, i.jsxs)(s.f, { justifyContent: "center", w: "100%", children: [h, e2 && (0, i.jsx)(n.f, { size: { base: "sm", md: "md" }, children: e2 })] }) }), (0, i.jsx)(r.f, { flex: "1", justifyContent: "flex-end", alignItems: "center", children: x })] });
  }]);
}, 720668, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), r = e.i(335799), n = e.i(524473), s = e.i(541075);
  e.i(828525);
  var a = e.i(896620), o = e.i(408122), l = e.i(191788), d = e.i(618867), c = e.i(607663), u = e.i(418755), f = e.i(188407), m = e.i(233385);
  let h = (e2) => ({ freeform: { label: () => o.X._({ id: "Jn5DbR" }), icon: n.nD, description: () => "slide" === e2 ? o.X._({ id: "1j7Kzr" }) : o.X._({ id: "70R0Rw" }), tip: () => o.X._({ id: "y8DgoV" }) }, structured: { label: () => "slide" === e2 ? o.X._({ id: "nNreEI" }) : o.X._({ id: "MYvKjt" }), icon: n.Ng, description: () => "slide" === e2 ? o.X._({ id: "Zkv99d" }) : o.X._({ id: "B3Iw18" }), tip: () => o.X._({ id: "G7ngQL" }) } }), x = (0, l.memo)(({ onChangeMode: e2 }) => {
    let [n2, o2] = (0, m.i)("editorMode"), l2 = (0, u.g)(d.o), x2 = (0, f.Z)({ base: false, sm: true }), p = (0, u.g)(d.J), g = (0, c.f)(() => h(p), [p]);
    return (0, i.jsx)(r.f, { isAttached: true, isDisabled: l2, children: Object.entries(g).map(([r2, { label: l3, description: d2, icon: c2 }]) => {
      let u2 = r2 === n2;
      return (0, i.jsx)(a.f, { label: d2(), placement: "top", children: (0, i.jsx)(t.f, { size: "sm", leftIcon: x2 ? (0, i.jsx)(s.f, { icon: c2, fixedWidth: true }) : void 0, variant: u2 ? "plainSelected" : "plain", onClick: () => {
        o2(r2), e2?.();
      }, boxShadow: "none", children: l3() }) }, r2);
    }) });
  });
  x.displayName = "ModeSwitcher", e.s(["I", 0, x, "d", 0, h]);
}, 51355, 10289, (e) => {
  "use strict";
  var i = e.i(620020), t = e.i(408122), r = e.i(275885), n = e.i(203828), s = e.i(191788), a = e.i(802312), o = e.i(61143);
  e.i(929508);
  var l = e.i(402261), d = e.i(341010);
  e.i(185340);
  var c = e.i(727961);
  e.i(144786);
  var u = e.i(275316), f = e.i(195305), m = e.i(853081), h = e.i(689130), x = e.i(96889), p = e.i(849187);
  let g = () => (0, p.S)("aiCardCountDefault");
  e.s(["f", 0, g], 10289);
  let b = (e2) => {
    let i2 = e2.split("\n"), t2 = {};
    return i2.forEach((e3) => {
      let [i3, r2] = e3.split(": ");
      i3 && r2 && (t2[i3.trim().toLowerCase()] = r2.trim());
    }), t2;
  };
  e.s(["n", 0, b, "B", 0, ({ ref: e2 }) => {
    let { query: p2 } = (0, n.useRouter)(), j = g(), v = p2.channelId, [A, w] = (0, s.useState)(false), [C] = (0, c.Y1)(), { generate: S } = (0, m.C)("DetermineGenerateSettings", {}), { goToScreen: y } = (0, x.w)(), k = (0, i.f)();
    return { guessSettings: (0, s.useCallback)(async (i2, n2, s2) => {
      let c2 = s2?.id || (0, l.f)();
      try {
        w(true);
        let t2 = (0, o.Y)(n2.content, d.Q), r2 = await S({ variables: { input: t2 }, workspaceId: (0, f.x)(), interactionId: c2, traceparent: s2?.traceparent }).promise, l2 = ((e3) => {
          let i3, t3;
          if (!e3) throw Error("Response is undefined");
          let r3 = b(e3), n3 = (0, h.B)(r3.locale);
          return { settings: { tone: r3.tone, audience: r3.audience, locale: n3.key, textAmount: (i3 = r3.text_amount, t3 = ["sm", "md", "lg"], i3 && (!t3 || t3.includes(i3)) ? i3 : "md") } };
        })(r2), { settings: m2, format: x2, ...p3 } = n2, g2 = await C({ variables: { input: { workspaceId: (0, f.x)(), generationType: i2, input: { interactionId: c2, settings: { ...(0, a.d)(), numCards: j, ...l2.settings, textAmount: u.h.get("generatorDefaultTextAmount"), ...m2 }, ...p3, format: x2 } } } });
        s2?.complete({ result: { docGenerationId: g2.data?.createDocGeneration.id || "", guessedSettings: { tone: l2.settings?.tone, audience: l2.settings?.audience, textAmount: l2.settings?.textAmount, language: l2.settings?.locale }, contentProcessed: true } }), w(false), y("promptEditor", { ref: e2, generateId: g2.data?.createDocGeneration.id, channelId: v });
      } catch (e3) {
        console.error(`[caught] useGuessSettings error: ${e3}`), r.w("importData", { interactionId: c2 }), r.y(e3), s2?.error(e3), w(false), k({ status: "error", title: t.X._({ id: "SlfejT" }), description: t.X._({ id: "lIW942" }), duration: 5e3, isClosable: true });
      }
    }, [S, C, j, y, e2, v, k]), isLoading: A };
  }], 51355);
}, 185718, 922716, (e) => {
  "use strict";
  var i = e.i(586044);
  let t = { traceparent(e2) {
    let t2 = i.f.load(e2);
    if (t2) return t2.traceparent;
  }, start(e2, t2, r2) {
    let n2 = i.f.create(t2, e2);
    return n2.start({ ...r2, startTime: Date.now() }), n2;
  }, firstToken(e2, t2) {
    let r2 = i.f.load(e2);
    if (!r2) return;
    let n2 = r2.span.attributes;
    r2.setAttributes({ ...t2 }), n2.startTime && "number" == typeof n2.startTime && r2.setAttributes({ timeToFirstToken: Date.now() - n2.startTime });
  }, onEagerStreamComplete(e2) {
    let t2 = i.f.load(e2);
    if (!t2) return;
    let r2 = t2.span.attributes;
    r2.startTime && "number" == typeof r2.startTime && t2.setAttributes({ streamPromptDuration: Date.now() - r2.startTime });
  }, firstCardComplete(e2) {
    let t2 = i.f.load(e2);
    if (!t2) return;
    let r2 = t2.span.attributes;
    r2.startTime && "number" == typeof r2.startTime && t2.setAttributes({ timeToFirstCard: Date.now() - r2.startTime });
  }, resume(e2) {
    let t2 = i.f.load(e2);
    t2 && t2.setAttributes({ isResumed: true });
  }, finish(e2, t2) {
    let r2 = i.f.load(e2);
    if (!r2) return;
    let n2 = r2.span.attributes;
    if ("object" == typeof n2.input && "number" == typeof n2.input.numCards && n2.input.numCards > 0 && r2.setAttributes({ percentCardsFulfilled: Math.round(100 * t2.numCards / n2.input.numCards) }), n2.startTime && n2.streamPromptDuration) {
      let e3 = Date.now() - n2.startTime;
      r2.setAttributes({ streamEdgingRatio: e3 / n2.streamPromptDuration, streamTotalDuration: e3 });
    }
    r2.setAttributes({ result: { numCards: t2.numCards } }), r2.complete();
  }, abort(e2, t2) {
    let r2 = i.f.load(e2);
    r2 && (r2.setAttributes({ abortReason: t2 }), r2.abort());
  }, error(e2, t2) {
    let r2 = i.f.load(e2);
    r2 && r2.error(t2);
  } };
  e.s(["f", 0, t], 185718);
  var r = e.i(167062), n = e.i(44850), s = e.i(687321), a = e.i(85583);
  e.i(795399);
  var o = e.i(583833), o = o, l = e.i(275885), d = r, c = e.i(643940);
  class u extends d.J {
    index = 0;
    constructor(e2, i2) {
      super({ transform: async (i3, t2) => {
        if ("data" !== i3.event) return void t2.enqueue(i3);
        let { data: r2 } = i3;
        if ((0, o.m)(r2)) return void t2.enqueue({ id: i3.id, event: "data", data: { type: "headTag", raw: r2 } });
        try {
          let e3 = (0, c.w)(r2), n2 = { type: "card", index: this.index, cardComplete: true, content: e3, id: e3.attrs.id, raw: r2 };
          t2.enqueue({ id: i3.id, event: "data", data: n2 });
        } catch (i4) {
          console.error(`[aiHtmlToCard] Skipping card ${this.index} due to error:
`, i4, "\n", r2), l.w("aiHtml", r2), l.w("transformOptions", e2), l.y(i4), a.f.logger.error("[aiHtmlToCard] Skipping card ${this.index} due to error", { sectionHtml: r2, transformOptions: e2 }, i4);
        }
        this.index++;
      } }), null != i2 && (this.index = i2 + 1);
    }
  }
  var f = r;
  class m extends f.J {
    index = 0;
    startTime = performance.now();
    constructor(e2) {
      super({ transform: async (i2, t2) => {
        if ("data" !== i2.event) return void t2.enqueue(i2);
        let r2 = i2.data, n2 = performance.now() - this.startTime, s2 = ((e3) => {
          let i3 = e3.match(/(<[^>]+>|<\/[^>]+>)|\S+/g);
          if (!i3) throw Error("Could not parse tokens");
          return i3;
        })(r2.raw);
        e2({ index: this.index, duration: n2, numTokens: s2.length }), this.index++, this.startTime = performance.now(), t2.enqueue(i2);
      } });
    }
  }
  var h = r;
  class x extends h.J {
    content = "";
    constructor() {
      super({ transform: async (e2, i2) => {
        "done" === e2.event || "cancel" === e2.event ? i2.enqueue({ ...e2, content: this.content }) : (this.content += e2.data.raw || "", i2.enqueue(e2));
      } });
    }
  }
  var p = r;
  class g extends p.J {
    _buffer = "";
    lastId;
    constructor() {
      let e2 = (e3, i2) => {
        let t2;
        for (; null !== (t2 = this.extractNextCompleteSection()); ) {
          let r2 = t2 + "\n\n";
          e3.enqueue({ id: i2, event: "data", data: r2 });
        }
      };
      super({ transform: async (i2, t2) => {
        if ("data" === i2.event) {
          if (!i2.data) return;
          this._buffer += i2.data, e2(t2, i2.id);
          return;
        }
        this.lastId = i2.id, t2.enqueue(i2);
      }, flush: async (i2) => {
        e2(i2, this.lastId);
      } });
    }
    extractNextCompleteSection() {
      let e2 = this.extractCompleteTag("HEAD");
      return null !== e2 ? e2 : this.extractCompleteTag("SECTION");
    }
    extractCompleteTag(e2) {
      let i2 = e2.toLowerCase(), t2 = RegExp(`<${i2}(?:\\s[^>]*)?>`, "i"), r2 = this._buffer.match(t2);
      if (!r2 || void 0 === r2.index) return null;
      let n2 = r2.index, s2 = [...this._buffer.matchAll(RegExp(`<${i2}(?:\\s[^>]*)?>`, "gi"))], a2 = [...this._buffer.matchAll(RegExp(`<\\/${i2}(?:\\s[^>]*)?>`, "gi"))];
      if (0 === s2.length || 0 === a2.length) return null;
      let o2 = [...s2.map((e3) => ({ pos: e3.index, type: "open", length: e3[0].length })), ...a2.map((e3) => ({ pos: e3.index, type: "close", length: e3[0].length }))].sort((e3, i3) => e3.pos - i3.pos), l2 = 0;
      for (let e3 of o2) if (!(e3.pos < n2)) {
        if ("open" === e3.type) l2++;
        else if (0 == --l2) {
          let i3 = e3.pos + e3.length, t3 = this._buffer.slice(n2, i3);
          return this._buffer = this._buffer.slice(i3), t3;
        }
      }
      return null;
    }
  }
  var b = r;
  class j extends b.J {
    constructor() {
      super({ transform(e2, i2) {
        "done" === e2.event ? i2.enqueue({ id: e2.id, event: "done", finishReason: e2.data, content: "" }) : "cancel" === e2.event ? i2.enqueue({ id: e2.id, event: "cancel", content: "" }) : "content" === e2.event ? i2.enqueue({ id: e2.id, event: "data", data: e2.data }) : console.error("[StreamMessageEventParser] unknown event type", e2);
      } });
    }
  }
  var v = e.i(544865);
  let A = "CANCEL", w = (e2) => new r.J({ transform(i2, t2) {
    e2(i2), t2.enqueue(i2);
  } }), C = (e2, i2, t2) => e2.pipeThrough(new j()).pipeThrough(new g()).pipeThrough(new u(i2, t2)).pipeThrough(w((e3) => {
    "data" === e3.event && "card" === e3.data.type && console.log(`[AIStream] processed card ${e3.data.index + 1}`);
  })).pipeThrough(new x()).pipeThrough(w((e3) => {
    "done" === e3.event && console.log(`[AIStream] done (${e3.finishReason})`), "cancel" === e3.event && console.log("[AIStream] cancelled");
  }));
  e.s(["P", 0, ({ stream: e2, docId: i2, lastCompletedCardId: t2, lastCompletedCardIndex: r2, interactionId: a2, traceparent: o2, options: l2, store: d2 }) => {
    let [c2, u2] = C(e2, l2, r2).tee(), f2 = c2.pipeThrough(w((e3) => {
      d2.dispatch((0, n.X)({ id: a2 })), "done" === e3.event && s.f.trackStreamResponse(d2, { interactionId: a2, outputContent: e3.content });
    }));
    (0, v.V)(f2, {}), d2.dispatch((0, n.$)({ stream: { id: a2, traceparent: o2, status: "running", stream: u2, docId: i2, isResuming: true, lastCompletedCardId: t2 } }));
    let m2 = (0, n.z)(i2)(d2.getState());
    if (!m2) throw Error("Expected valid StreamResponse when resuming from stream");
    return m2;
  }, "S", 0, ({ stream: e2, onCancel: i2, interactionId: r2, traceparent: a2, options: o2, bufferCards: l2 = 2, docId: d2, store: c2 }) => {
    let u2, [f2, h2] = C(e2, o2).tee(), x2 = f2.pipeThrough(new m((e3) => {
      c2.dispatch((0, n.E)({ interactionId: r2, data: e3 }));
    })).pipeThrough(w((e3) => {
      "done" === e3.event && (s.f.trackStreamResponse(c2, { interactionId: r2, outputContent: e3.content }), t.onEagerStreamComplete(r2));
    }));
    c2.dispatch((0, n.$)({ stream: { id: r2, traceparent: a2, status: "running", stream: h2, isResuming: false, docId: d2 } }));
    let p2 = new Promise((e3, i3) => {
      u2 = i3;
      let t2 = [];
      (0, v.V)(x2, { onError: (e4) => {
        i3(e4);
      }, onMessage(i4) {
        if ("done" === i4.event) return void e3({ status: "READY", cards: t2 });
        if ("data" === i4.event) {
          let r3 = i4.data.index + 1;
          t2.push(i4.data), r3 >= l2 && e3({ status: "READY", cards: t2 });
        }
      } });
    }).catch((e3) => {
      if (e3 === A) return { status: "CANCELED", cards: [] };
      throw e3;
    }), g2 = false;
    return { promise: p2, cancel: () => {
      g2 || (console.log("[AIStream] cancelling..."), g2 = true, i2(), u2?.(A));
    } };
  }, "I", 0, w], 922716);
}, 730396, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(227909), r = e.i(555145), n = e.i(215880), s = e.i(285042), a = e.i(864860), o = e.i(887527), l = e.i(541075), d = e.i(191788), c = e.i(979928), u = e.i(610078);
  let f = { deck: "generationPreferredDeckStyle", document: "generationPreferredDocumentStyle", social: "generationPreferredSocialStyle" };
  e.s(["f", 0, ({ onSelectStyleTemplate: e2, docFormatCategory: m, selectedStyleTemplate: h }) => {
    let { updateUserSettings: x } = (0, u.f)(), p = (0, d.useCallback)((e3, i2) => {
      let t2 = f[e3];
      t2 && x({ set: { [t2]: i2 } });
    }, [x]);
    return (0, i.jsx)(i.Fragment, { children: m.styleTemplates.map((d2) => {
      let u2 = c.$[d2];
      return (0, i.jsx)(s.f, { id: d2, role: "group", transition: "none", onClick: () => {
        p(m.formatType, d2), e2(d2);
      }, children: (0, i.jsxs)(r.f, { cursor: "pointer", spacing: "2", w: "100%", children: [h && (0, i.jsx)(n.f, { fontSize: "0.8em", opacity: +(h === d2), children: (0, i.jsx)(t.f, {}) }), (0, i.jsx)(l.f, { fixedWidth: true, icon: u2.icon }), (0, i.jsx)(o.f, { children: u2.label() }), (0, i.jsx)(a.f, {}), (0, i.jsx)(o.f, { color: "gray.500", fontSize: "sm", children: u2.cardDimensionsDesc() })] }) }, d2);
    }) });
  }]);
}, 701782, (e) => {
  "use strict";
  var i = e.i(391398);
  let t = (0, e.i(275561).f)({ d: "M23.414,20.591l-4.645-4.645a10.256,10.256,0,1,0-2.828,2.829l4.645,4.644a2.025,2.025,0,0,0,2.828,0A2,2,0,0,0,23.414,20.591ZM10.25,3.005A7.25,7.25,0,1,1,3,10.255,7.258,7.258,0,0,1,10.25,3.005Z", displayName: "Search2Icon" });
  var r = e.i(428683), n = e.i(969641), s = e.i(335799), a = e.i(24790), o = e.i(970346), l = e.i(613616), d = e.i(676828), c = e.i(344233), u = e.i(865639), f = e.i(864860), m = e.i(918228), h = e.i(550530), x = e.i(524473), p = e.i(541075);
  e.i(828525);
  var g = e.i(896620), b = e.i(358280), j = e.i(408122), v = e.i(191788), A = e.i(856901);
  e.i(144786);
  var w = e.i(849187), C = e.i(82050), S = e.i(325059), y = e.i(241908), k = e.i(282279), I = e.i(853361), R = e.i(418755), T = e.i(283591), O = e.i(549158), _ = e.i(80192), D = e.i(698719), z = e.i(359227);
  e.i(615835);
  var W = e.i(25747);
  e.i(905506);
  var E = e.i(84723), X = e.i(267158), P = e.i(177408), F = e.i(299312);
  let H = (0, v.memo)(({ title: e2, description: H2, closePanel: V, stackProps: L, currentTheme: N, showCreateButtons: G = true, usePanelHeading: q = false, defaultActiveView: J = "standard" }) => {
    let U = (0, S.i)(), M = (0, R.t)(), B = (0, R.g)(z.S), K = (0, R.g)(z.B), Y = (0, v.useRef)(null), { currentWorkspace: Q } = (0, W.G)(), [$, Z] = (0, v.useState)(""), ee = (0, R.g)(z.x), ei = (0, v.useRef)("custom" !== J), { crossWorkspaceSourceTheme: et } = (0, P.f)(), er = (0, O.z)(), en = ee || !!et || (0, O.l)(N?.id), { toggleButtonColor: es, selectedButtonBg: ea, selectedButtonHoverBg: eo, unselectedButtonHoverBg: el } = (0, F.f)(), ed = (0, R.g)((0, I.X)("right")), ec = (0, k.G)(ed), eu = (0, v.useCallback)(() => {
      M((0, z.n)({ activeView: "search" })), setTimeout(() => {
        Y.current?.focus();
      }, 200);
    }, [M]), ef = (0, v.useCallback)((e3) => {
      M((0, z.P)({ searchQuery: e3 }));
    }, [M]), em = (0, E.C)(ef, 500), eh = (0, v.useCallback)((e3) => {
      Z(e3), em(e3);
    }, [em]), ex = (0, v.useCallback)((e3) => {
      let i2 = [...K];
      K.includes(e3) ? i2 = i2.filter((i3) => i3 !== e3) : i2.push(e3), M((0, z.F)({ filterKeywords: i2 }));
    }, [K, M]);
    (0, X.f)(() => {
      if ("search" === B) return;
      let e3 = (0, O.l)(N?.id) || et && et.id === N?.id || N && N.workspaceId === Q?.id, i2 = !ei.current && ee;
      i2 && (ei.current = true), e3 || i2 ? M((0, z.n)({ activeView: "custom" })) : M((0, z.n)({ activeView: "standard" }));
    }, [M, N, B, Q, et, J, ee], [N, et, ee]);
    let ep = (0, v.useCallback)(() => {
      (0, _.Z)();
    }, []);
    (0, v.useEffect)(() => () => {
      M((0, z.O)());
    }, [M]);
    let eg = (0, T.j)(), eb = (0, w.S)("themeImportAi"), ej = (0, R.g)(C.o), ev = eg || er && !!ej, eA = { base: "column", sm: "column", md: "row", lg: "row" };
    return (0, i.jsxs)(m.f, { spacing: 4, ...L, children: [(0, i.jsxs)(m.f, { spacing: 4, children: [(e2 || H2 || V || G) && (0, i.jsxs)(m.f, { spacing: 4, children: [(0, i.jsxs)(m.f, { direction: ec ? eA[ec] : eA.sm, width: "100%", paddingInlineEnd: V ? 8 : void 0, children: [e2 && (q ? (0, i.jsx)(y.f, { children: e2 }) : (0, i.jsx)(d.f, { size: "md", children: e2 })), (0, i.jsx)(f.f, {}), (0, i.jsxs)(l.f, { gap: 2, children: [Q && G && (0, i.jsx)(g.f, { label: ev ? (0, i.jsx)(b.O, { id: "LPcaN9" }) : (0, i.jsx)(b.O, { id: "--LceA" }), placement: "top", children: (0, i.jsx)(n.f, { size: "sm", variant: "plain", shadow: "none", leftIcon: (0, i.jsx)(p.f, { icon: x.$E }), onClick: ev ? ep : void 0, isDisabled: !ev, "data-testid": "new-theme-button", children: (0, i.jsx)(b.O, { id: "FiwgR9" }) }) }), eb && G && (0, i.jsx)(g.f, { label: ev ? (0, i.jsx)(b.O, { id: "OPW4Wb" }) : (0, i.jsx)(b.O, { id: "--LceA" }), placement: "top", children: (0, i.jsx)(n.f, { size: "sm", boxShadow: "none", variant: "plain", leftIcon: (0, i.jsx)(p.f, { icon: x.$Q }), onClick: ev ? _.E : void 0, isDisabled: !ev, children: (0, i.jsx)(b.O, { id: "l3s5ri" }) }) })] }), V && (0, i.jsx)(a.f, { position: "absolute", top: 2, right: U ? void 0 : 2, left: U ? 2 : void 0, onClick: V })] }), H2 ? (0, i.jsx)(r.f, { children: H2 }) : (0, i.jsx)(i.Fragment, {})] }), en && (0, i.jsxs)(s.f, { variant: "ghost", size: "sm", borderRadius: "full", w: "100%", children: [(0, i.jsx)(n.f, { borderRadius: "md", w: "50%", leftIcon: (0, i.jsx)(p.f, { icon: x.$D, fixedWidth: true }), "data-theme-picker-active-view-button": "custom", variant: "ghost", bg: "custom" === B ? ea : void 0, color: es, _hover: { bg: "custom" === B ? eo : el }, onClick: () => {
      ei.current = true, M((0, z.n)({ activeView: "custom" }));
    }, children: (0, i.jsx)(b.O, { id: "8Tg_JR" }) }), (0, i.jsx)(n.f, { borderRadius: "md", w: "50%", leftIcon: (0, i.jsx)(r.f, { w: 3.5, children: (0, i.jsx)(A.f, {}) }), "data-theme-picker-active-view-button": "standard", variant: "ghost", bg: "standard" === B ? ea : void 0, color: es, _hover: { bg: "standard" === B ? eo : el }, onClick: () => {
      ei.current = true, M((0, z.n)({ activeView: "standard" }));
    }, children: (0, i.jsx)(b.O, { id: "TJBHlP" }) }), (0, i.jsx)(c.f, { icon: (0, i.jsx)(t, {}), isRound: true, "data-theme-picker-active-view-button": "search", "aria-label": j.X._({ id: "A1taO8" }), variant: "ghost", bg: "search" === B ? ea : void 0, color: es, _hover: { bg: "search" === B ? eo : el }, onClick: eu })] })] }), (0, i.jsx)(o.f, { in: "standard" === B, children: (0, i.jsxs)(m.f, { direction: "row", children: [(0, i.jsx)(h.b, { children: Object.keys(D.R).map((e3) => (0, i.jsx)(D.Z, { filterKey: e3, isActive: K.includes(e3), onClick: () => ex(e3) }, e3)) }), !en && (0, i.jsx)(c.f, { icon: (0, i.jsx)(t, {}), borderRadius: "md", variant: "ghost", size: "xs", "data-theme-picker-active-view-button": "search", "aria-label": j.X._({ id: "A1taO8" }), bg: "search" === B ? ea : void 0, color: es, _hover: { bgColor: "search" === B ? eo : el }, onClick: eu })] }) }), (0, i.jsx)(o.f, { in: "search" === B, children: (0, i.jsxs)(m.f, { direction: "row", children: [!en && (0, i.jsx)(c.f, { variant: "ghost", icon: (0, i.jsx)(p.f, { icon: x.GZ, fixedWidth: true }), onClick: () => M((0, z.n)({ activeView: "standard" })), "aria-label": j.X._({ id: "iH8pgl" }) }), (0, i.jsx)(u.f, { ref: Y, w: "100%", mb: 1, placeholder: j.X._({ id: "L0fOnm" }), value: $, onChange: (e3) => {
      eh(e3.target.value);
    } })] }) })] });
  });
  H.displayName = "ThemePickerHeader", e.s(["f", 0, H], 701782);
}]);
