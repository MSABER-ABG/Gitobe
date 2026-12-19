;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "f265ed2a-a82b-0a29-1cbd-8dcc0fde32ac");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 355602, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(613616), n = e.i(96095), s = e.i(654656), a = e.i(524473), o = e.i(541075);
  e.i(314572);
  var l = e.i(133350), d = e.i(636339), c = e.i(955312), u = e.i(835128), f = e.i(717834), m = e.i(358280), p = e.i(521689), x = e.i(191788), h = e.i(418755), g = e.i(52714), b = e.i(579367), j = e.i(863216), v = e.i(378776), A = e.i(981721), C = e.i(298620), w = e.i(88543), S = e.i(457128), y = e.i(618867);
  let k = { ...b.f, ...C.f, ...j.l }, I = (0, x.memo)(({ ...e2 }) => {
    let i2 = (0, h.g)(y.a), r2 = (0, x.useMemo)(() => (0, v.f)({ hideSectionBreaks: false }), []), n2 = (0, c.f)({ ...e2, extensions: w.W, editorProps: { attributes: { "data-testid": "ai-content-editor" } }, immediatelyRender: true });
    return n2.editorId = A.f, (0, g.f)(n2), (0, t.jsx)(d.f, { editor: n2, nodeViewComponents: r2, children: (0, t.jsx)(R, { editor: n2, isGenerating: i2 }) });
  });
  I.displayName = "AICardEditor";
  let R = ({ editor: e2, isGenerating: n2 }) => {
    let d2 = (0, h.g)(y.i), c2 = (0, h.g)(y.j), x2 = (0, h.g)(y.J);
    (0, S.f)(), (0, u.f)((e3) => {
      e3.setEditable(!n2), e3.view.dispatch(e3.state.tr);
    }, [n2]);
    let g2 = (0, f.f)((e3) => {
      e3.chain().insertContentAt(e3.state.doc.content.size, { type: "card", content: [{ type: "paragraph" }] }).selectInsertedNode().run();
    });
    return (0, t.jsxs)(r.f, { flex: "1", direction: "column", sx: k, p: { base: 2, md: 3 }, children: [(0, t.jsx)("div", { style: { wordBreak: "break-word", display: "flex", flexDirection: "column" }, children: (0, t.jsx)(l.f, { editor: e2 }) }), n2 && (0, t.jsx)(s.f, { children: (0, p.default)(d2 - c2).map((e3) => (0, t.jsx)(T, {}, e3)) }), !n2 && (0, t.jsx)(i.f, { boxShadow: "none", leftIcon: (0, t.jsx)(o.f, { icon: a.$E, fixedWidth: true }), onClick: g2, children: "slide" === x2 ? (0, t.jsx)(m.O, { id: "lNISTF" }) : (0, t.jsx)(m.O, { id: "RxFV0G" }) })] });
  }, T = () => (0, t.jsx)(n.f, { height: 14, width: "100%", borderRadius: "md" });
  e.s(["f", 0, I]);
}, 507718, 551369, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(969641), n = e.i(335799), s = e.i(613616), a = e.i(555145), o = e.i(222625), l = e.i(864860), d = e.i(887527), c = e.i(892194), u = e.i(654656), f = e.i(524473), m = e.i(541075);
  e.i(828525);
  var p = e.i(896620), x = e.i(315261), h = e.i(358280), g = e.i(191788), b = e.i(409539), j = e.i(444827), v = e.i(722401), A = e.i(418755), C = e.i(305463), w = e.i(355602), S = e.i(836864), y = e.i(88543), k = e.i(287239), I = e.i(233385), R = e.i(166179), T = e.i(583513), D = e.i(618867), _ = e.i(720668);
  let E = (0, g.memo)(({ showAddBreaks: e2, showTopbar: E2 = false, hideFooter: O2 = false, containerProps: z2, onEditorUpdate: W2, showContentTip: X2, onAddClick: F2, isAdding: P2, hideSectionBreaks: H2 = false, isAddingBreaks: N2, canAddBreaks: L2, canRemoveBreaks: V, removeSectionBreaks: q, addSectionBreaks: G, onChangeMode: U }) => {
    let J = (0, A.g)(D.o), M = (0, A.g)(D.a), { setEditorInstance: K } = (0, v.l)(), Y = (0, I.H)({ debounce: 500 }), B = (0, A.Q)(), Q = (0, c.W)("white", "elevation.2"), $ = (0, c.W)("gray.200", "gray.700"), Z = (0, c.W)("gray.500", "gray.400"), [ee] = (0, I.i)("editorMode"), et = (0, g.useRef)(false), ei = (0, g.useCallback)(({ editor: e3, transaction: t2 }) => {
      et.current && t2.docChanged && (W2?.({ editor: e3 }), Y({ content: (0, k.V)(e3.state.doc, ee) }));
    }, [W2, Y, ee]), er = (0, A.g)(D.s), en = (0, g.useCallback)(({ editor: e3 }) => {
      K(e3);
      let t2 = (0, D.g)(B.getState()), i2 = (0, C.H)(t2), r2 = (0, y.N)(i2, ee).content.toJSON();
      e3.commands.setContent(r2, { emitUpdate: false }), et.current = true;
    }, [K, B, ee]), es = "structured" === ee, ea = (0, A.g)(D.g), eo = (0, A.g)(D.j), el = (0, A.g)(D.J), ed = (0, A.g)((0, D.z)("aiSplitCardCount")), { maxCards: ec } = (0, R.v)({ generator: "legacyGenerators", isStructuredEditorMode: es, aiSplitCardCount: ed }), { maxTokens: eu } = (0, T.p)(), ef = es && eo > ec;
    return (0, t.jsxs)(u.f, { borderRadius: "md", spacing: 3, align: "start", opacity: J ? 0.75 : 1, pointerEvents: J ? "none" : "inherit", cursor: J ? "not-allowed" : void 0, h: "100%", children: [X2 && (0, t.jsxs)(i.f, { fontSize: "sm", pos: "relative", w: "100%", children: [(0, t.jsx)(h.O, { id: "4b3oEV" }), " ", (0, t.jsx)(x.f, { label: (0, t.jsx)(h.O, { id: "tztPjl" }) })] }), (0, t.jsxs)(s.f, { flex: "1", w: "100%", bg: Q, borderRadius: "lg", boxShadow: "sm", direction: "column", children: [E2 && (0, t.jsxs)(a.f, { position: "relative", py: 2, mx: 4, borderBottom: "1px", borderColor: $, children: [(0, t.jsx)(l.f, {}), (0, t.jsx)(_.I, { onChangeMode: U }), (0, t.jsx)(l.f, {}), e2 && (0, t.jsxs)(n.f, { size: "sm", pos: { base: "static", lg: "absolute" }, insetEnd: 0, children: [V && (0, t.jsx)(p.f, { label: (0, t.jsx)(h.O, { id: "SAXakl" }), placement: "top", children: (0, t.jsx)(r.f, { onClick: q, boxShadow: "none", children: (0, t.jsx)(m.f, { icon: f.AR }) }) }), L2 && (0, t.jsx)(p.f, { label: "slide" === el ? (0, t.jsx)(h.O, { id: "uEXf2H" }) : (0, t.jsx)(h.O, { id: "gQ11yF" }), placement: "top", children: (0, t.jsx)(r.f, { boxShadow: "none", isLoading: N2, onClick: () => G?.(ea), children: (0, t.jsx)(m.f, { icon: f.Bq, fixedWidth: true }) }) })] })] }), "freeform" === ee ? (0, t.jsx)(S.f, { onUpdate: ei, onCreate: en, hideSectionBreaks: H2, editorPadding: 6, containerProps: z2, placeholder: !M && (0, t.jsx)(h.O, { id: "xafDnF" }) }) : (0, t.jsx)(s.f, { fontSize: "sm", direction: "column", flex: "1", pos: "relative", ...z2, children: (0, t.jsx)(w.f, { onUpdate: ei, onCreate: en }) }), !O2 && (0, t.jsxs)(a.f, { fontSize: "sm", px: 4, py: 3, alignItems: "center", color: Z, children: [es ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(s.f, { flex: "1", gap: 2, alignItems: "center", children: ef ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(d.f, { color: Z, children: "slide" === el ? (0, t.jsx)(h.O, { id: "RjoPUL", values: { cardCount: eo } }) : (0, t.jsx)(h.O, { id: "AIG04_", values: { cardCount: eo } }) }), (0, t.jsx)(d.f, { fontWeight: "semibold", children: "slide" === el ? (0, t.jsx)(h.O, { id: "ikCDjF", values: { maxCards: ec } }) : (0, t.jsx)(h.O, { id: "FHwsoV", values: { maxCards: ec } }) })] }) : (0, t.jsx)(d.f, { children: "slide" === el ? (0, t.jsx)(h.O, { id: "RjoPUL", values: { cardCount: eo } }) : (0, t.jsx)(h.O, { id: "AIG04_", values: { cardCount: eo } }) }) }), (0, t.jsx)(s.f, { flex: "2", justifyContent: "center", display: { base: "none", md: "flex" }, children: (0, t.jsx)(d.f, { children: "slide" === el ? (0, t.jsx)(h.O, { id: "ejY_Cb", components: { 0: (0, t.jsx)(o.f, {}) } }) : (0, t.jsx)(h.O, { id: "wLLdhd", components: { 0: (0, t.jsx)(o.f, {}) } }) }) }), (0, t.jsx)(s.f, { flex: "1", justifyContent: "flex-end", children: (0, t.jsx)(b.f, { charCount: er, max: eu, shouldShow: true, bg: Q, borderColor: Q, fontFamily: "mono" }) })] }) : (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(l.f, { flex: "1" }), (0, t.jsx)(s.f, { flex: "2", justifyContent: "center", children: (0, t.jsx)(j.f, {}) }), (0, t.jsx)(s.f, { flex: "1", justifyContent: "flex-end", children: (0, t.jsx)(b.f, { charCount: er, max: eu, shouldShow: true, bg: Q, borderColor: Q, fontFamily: "mono" }) })] }), F2 && (0, t.jsx)(r.f, { variant: "solid", size: "sm", onClick: F2, isLoading: P2, leftIcon: (0, t.jsx)(m.f, { icon: f.zz }), children: "slide" === el ? (0, t.jsx)(h.O, { id: "lNISTF" }) : (0, t.jsx)(h.O, { id: "RxFV0G" }) })] })] })] });
  });
  E.displayName = "AIGeneratorContent", e.s(["f", 0, E], 507718);
  var O = e.i(721455), z = e.i(148318), W = e.i(704273), X = e.i(259658), F = e.i(935020), P = e.i(408122), H = e.i(730396), N = e.i(979928), L = e.i(372764);
  e.s(["f", 0, ({ docFormatType: e2, onSelectStyleTemplate: i2, selectedStyleTemplate: n2 }) => {
    if ("webpage" === e2) return null;
    let s2 = (0, L.e)(e2), a2 = N.$[n2];
    return (0, t.jsxs)(O.k, { children: [(0, t.jsx)(z.f, { as: r.f, rightIcon: (0, t.jsx)(m.f, { size: "xs", icon: f.dH }), leftIcon: (0, t.jsx)(m.f, { size: "xs", icon: a2.icon }), variant: "plain", boxShadow: "none", size: "sm", minW: "150px", textAlign: "start", w: "100%", flex: 1, children: a2.label() }), (0, t.jsx)(F.f, { children: (0, t.jsx)(W.f, { maxH: "50vh", overflowY: "scroll", zIndex: "tooltip", children: (0, t.jsx)(X.f, { title: "slide" === (0, N.h)(e2) ? P.X._({ id: "-tcsMM" }) : P.X._({ id: "HMpfdQ" }), textAlign: "start", children: (0, t.jsx)(H.f, { docFormatCategory: s2, onSelectStyleTemplate: i2, selectedStyleTemplate: n2 }) }) }) })] });
  }], 551369);
}, 287239, (e) => {
  "use strict";
  var t = e.i(305463), i = e.i(572943);
  let r = () => (0, t.B)().addRule("keepImagesAsHtml", { filter: "img", replacement: function(e2, t2) {
    return t2.getAttribute("src") ? t2.outerHTML : "";
  } }).addRule("keepLinksAsHtml", { filter: "a", replacement: function(e2, t2) {
    let i2 = t2.getAttribute("href");
    return i2 ? `<a href="${i2}">${e2}</a>` : e2;
  } });
  e.s(["V", 0, (e2, i2) => {
    if ("structured" !== i2) return (0, t.J)(e2, false, r());
    {
      let i3 = [];
      return e2.forEach((e3) => {
        let n = (0, t.J)(e3, false, r());
        i3.push(n);
      }), i3.join("\n\n---\n\n");
    }
  }, "N", 0, (e2) => {
    if (("PptxUpload" === e2.source || "GoogleSlides" === e2.source) && e2.slideHtml) {
      let n2 = r();
      return e2.slideHtml.map(i.f).map((e3) => (0, t.a)(e3, void 0, n2)).join("\n\n---\n\n");
    }
    if (e2.markdown) {
      let i2 = (0, t.H)(e2.markdown);
      return (0, t.a)(i2, void 0, r());
    }
    let n = (0, i.f)(e2.html);
    return (0, t.a)(n, void 0, r());
  }]);
}, 205602, 782457, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(865799), r = e.i(428683), n = e.i(969641), s = e.i(641099), a = e.i(918228), o = e.i(887527), l = e.i(892194), d = e.i(500425), c = e.i(524473), u = e.i(575084), f = e.i(541075);
  e.i(828525);
  var m = e.i(896620), p = e.i(408122), x = e.i(191788);
  e.i(144786);
  var h = e.i(275316), g = e.i(607663), b = e.i(979928), j = e.i(610078), v = e.i(256266), A = e.i(233385), C = e.i(721455), w = e.i(148318), S = e.i(704273), y = e.i(259658), k = e.i(182895), I = e.i(935020), R = e.i(555145), T = e.i(654656), D = e.i(349904), _ = e.i(268236), E = e.i(849187), O = e.i(534904), z = e.i(736386), W = e.i(418755);
  e.i(734710);
  var X = e.i(78387), F = e.i(334784), P = e.i(618867);
  let H = { src: e.i(287029).default, width: 386, height: 291, blurWidth: 8, blurHeight: 6, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAYAAAD+Bd/7AAAA0UlEQVR42gHGADn/ADmd0/8smNH/KJbQ/yWWz/8jltD/KZnR/y2a0v83ndL8AKXI3v98t9T/b7O+/2iuxf92tNf/k8Db/5rD3P+kx9z8AFaRsP+SuLX/eLR4/1qciP9Vka3/T5Kt/1GTqv9Yl6r8AFF7ff+Xu5T/VKNj/0iUZv8+c3n/QHZ5/0d4c/9OfG78AH6UhP9/t33/RZ1f/0aVYf9Rdmj/YHho/2V7af9ieWr8ANivqfyfqY38cpd7/HGKfvyDe4n8qY2W/NGko/zSpaT5W1B97YeoYRcAAAAASUVORK5CYII=" }, N = { src: e.i(624331).default, width: 471, height: 292, blurWidth: 8, blurHeight: 5, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAYAAAB4ka1VAAAAnklEQVR42h3KPQ7BcABA8U5Gg9EVXEi4gAWDUeIWkjqAxSARaZow6JeqViNSbWmihEaDQzz/dvhN70mVzpJCfaDSkk3awnDm0Bxr1PoKUrWn0Bitmax8sseFLI14pyGe5dGVdSRZBDcI+bwSvkJ+i4h3PtZii6PtkfJ7XMZfJobnVQwhiXvAWFgcrXKIKKTnE4Hh4qs29sxgM9XR5iZ/cKd+w4DglbEAAAAASUVORK5CYII=" }, L = [{ value: "responsive", label: () => p.X._({ id: "1gUYFw" }), description: () => "slide" === (0, P.J)((0, W.R)().getState()) ? p.X._({ id: "m0GcAS" }) : p.X._({ id: "UAdoKl" }), image: N, icon: u.PQ }, { value: "image", label: () => p.X._({ id: "qvQog4" }), description: () => "slide" === (0, P.J)((0, W.R)().getState()) ? p.X._({ id: "RHTxFq" }) : p.X._({ id: "ig9qPY" }), image: H, icon: u.aO }, { value: "code", label: () => p.X._({ id: "EWPtMO" }), description: () => "slide" === (0, P.J)((0, W.R)().getState()) ? p.X._({ id: "g7Ic1u" }) : p.X._({ id: "7W6i_i" }), image: N, icon: u.dL, badge: "beta", featureFlag: "codeCards" }], V = ["deck", "social"];
  function q() {
    let e2 = (0, E.S)("codeCards");
    return (0, x.useMemo)(() => L.filter((t2) => !t2.featureFlag || "codeCards" === t2.featureFlag && e2), [e2]);
  }
  let G = (0, x.memo)(({ canUseStudioMode: e2 }) => {
    let [i2, r2] = (0, A.i)("cardContentType"), { openUpsellModal: s2 } = (0, z.l)(), a2 = (0, l.W)("gray.50", "elevation.3"), d2 = (0, l.W)("gray.600", "gray.400"), u2 = q(), m2 = (0, W.g)(P.J), h2 = u2.find((e3) => e3.value === i2) || u2[0], g2 = (0, x.useCallback)((t2) => {
      "image" !== t2 || e2 ? r2(t2) : s2({ segmentEvent: X.o.GAMMA_PRO_UPSELL_CALLOUT_STUDIO_MODE, upsellLocation: "studioMode", targetFeature: F.j });
    }, [r2, e2, s2]);
    return (0, t.jsxs)(C.k, { children: [(0, t.jsx)(w.f, { as: n.f, rightIcon: (0, t.jsx)(f.f, { size: "xs", icon: c.dH }), variant: "plain", boxShadow: "none", size: "sm", textAlign: "start", w: "100%", minW: "fit-content", flex: 1, children: (0, t.jsxs)(R.f, { spacing: 2, minW: "fit-content", children: [(0, t.jsx)(D.V, { backgroundImage: h2.image.src, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", minW: "2em", h: "1.25em", borderRadius: "md", color: "white", children: (0, t.jsx)(f.f, { icon: h2.icon, size: "xs", style: { filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.55))" } }) }), (0, t.jsx)(o.f, { children: h2.label() }), (0, t.jsx)(_.f, { badge: h2.badge, size: "xs" })] }) }), (0, t.jsx)(I.f, { children: (0, t.jsx)(S.f, { maxH: "50vh", overflowY: "scroll", zIndex: "tooltip", children: (0, t.jsx)(y.f, { type: "radio", value: i2 ?? "responsive", onChange: (e3) => g2(e3), title: "slide" === m2 ? p.X._({ id: "r2Z848" }) : p.X._({ id: "zl4csD" }), textAlign: "start", children: u2.map((i3) => (0, t.jsx)(k.f, { value: i3.value, px: 3, py: 3, borderRadius: "md", _hover: { bg: a2 }, children: (0, t.jsxs)(R.f, { spacing: 3, align: "stretch", w: "100%", children: [(0, t.jsx)(D.V, { backgroundImage: i3.image.src, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", w: "3em", borderRadius: "md", color: "white", children: (0, t.jsx)(f.f, { icon: i3.icon, size: "sm", style: { filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.55))" } }) }), (0, t.jsxs)(T.f, { align: "start", spacing: 0.5, flex: 1, children: [(0, t.jsxs)(R.f, { spacing: 2, children: [(0, t.jsx)(o.f, { fontWeight: "semibold", fontSize: "md", children: i3.label() }), (0, t.jsx)(_.f, { badge: i3.badge, size: "xs" }), "image" === i3.value && !e2 && (0, t.jsx)(O.D, { product: "pro" })] }), (0, t.jsx)(o.f, { fontSize: "sm", color: d2, children: i3.description() })] })] }) }, i3.value)) }) }) })] });
  });
  G.displayName = "CardContentTypeDropdown", e.s(["j", 0, L, "h", 0, G, "m", 0, V, "a", 0, q], 782457);
  let U = () => ({ deck: { label: b.m.deck.name, selectedIcon: u.Ng, icon: d.Ng, description: b.m.deck.description }, webpage: { label: b.m.webpage.name, selectedIcon: u.b9, icon: d.b9, description: b.m.webpage.description }, document: { label: b.m.document.name, selectedIcon: u.Qr, icon: d.Qr, description: b.m.document.description }, social: { label: b.m.social.name, selectedIcon: u.ek, icon: d.ek, description: b.m.social.description, featureFlag: "aiSocialFormat" } }), J = { label: () => p.X._({ id: "SL8jyD" }), selectedIcon: u.aO, icon: d.aO, description: () => p.X._({ id: "R4bi14" }), badge: () => p.X._({ id: "FWfAqS" }) }, M = ({ label: e2, icon: s2, description: d2, selectedIcon: m2, isSelected: p2, onClick: x2, hideCheckbox: h2, badge: g2 }) => {
    let b2 = "blue.600", j2 = (0, l.W)("gray.200", "gray.700"), A2 = (0, l.W)("gray.700", "gray.300"), C2 = (0, l.W)("gray.200", "gray.600"), w2 = (0, l.W)("blue.50", "blue.900"), S2 = (0, l.W)("trueblue.700", "blue.200"), y2 = (0, l.W)("trueblue.50", "trueblue.900"), k2 = (0, l.W)("trueblue.600", "blue.300"), I2 = (0, l.W)("trueblue.300", "trueblue.500");
    return (0, t.jsxs)(a.f, { as: n.f, h: "auto", textShadow: "none", variant: "plain", p: { base: 2, sm: 3 }, minW: "7rem", spacing: 1, w: "100%", cursor: "pointer", textAlign: "center", transition: "all 300ms ease", border: "1px solid", bg: p2 ? w2 : void 0, borderRadius: "md", boxShadow: "sm", borderColor: p2 ? b2 : j2, color: p2 ? S2 : A2, onClick: x2, _hover: (0, v.r)() ? { color: A2 } : { bg: y2, borderColor: "trueblue.400" }, position: "relative", children: [!h2 && (0, t.jsx)(r.f, { fontSize: "md", position: "absolute", insetStart: 1.5, top: 1.5, color: p2 ? b2 : C2, children: (0, t.jsx)(f.f, { icon: p2 ? u.JT : c.YH }) }), (0, t.jsx)(r.f, { fontSize: { base: "lg", sm: "xl" }, color: p2 ? k2 : I2, children: (0, t.jsx)(f.f, { icon: p2 ? m2 : s2 }) }), (0, t.jsx)(o.f, { fontSize: { base: "xs", md: "sm" }, fontWeight: "500", noOfLines: 1, children: e2 }), d2 && (0, t.jsx)(o.f, { mt: 2, fontSize: "xs", fontWeight: "500", whiteSpace: "normal", children: d2 }), g2 && (0, t.jsx)(i.f, { position: "absolute", top: 1, insetEnd: 1, colorScheme: "green", size: "xs", children: g2 })] });
  }, K = (0, x.memo)(({ hideCheckbox: e2, onSetFormat: i2, wrap: r2, allowedFormats: n2, showGraphicsFormat: a2, isGraphicsSelected: o2, onSelectGraphicsFormat: l2 }) => {
    let d2, { format: c2, setFormat: u2 } = (0, A.J)(), { updateUserSettings: f2 } = (0, j.f)(), [p2] = (0, A.i)("cardContentType"), x2 = (0, g.f)(U);
    d2 = n2 || ("image" === p2 ? V : Object.keys(x2));
    let b2 = Object.fromEntries(Object.entries(x2).filter(([e3]) => d2.includes(e3))), v2 = Object.keys(b2).length + +!!a2;
    return (0, t.jsxs)(s.f, { flex: 1, columns: { base: 2, md: r2 ? 2 : v2 }, spacing: 2, mb: 4, children: [Object.entries(b2).map(([r3, { label: n3, icon: s2, selectedIcon: a3, description: d3, featureFlag: p3, badge: x3 }]) => p3 && !h.h.get(p3) ? null : (0, t.jsx)(m.f, { placement: "top", label: d3(), children: (0, t.jsx)(M, { label: n3(), icon: s2, selectedIcon: a3, hideCheckbox: e2, onClick: () => {
      u2(r3), i2?.(r3), l2?.(false), f2({ set: { generationPreferredFormat: r3 } });
    }, isSelected: !o2 && r3 === c2, badge: x3 && x3() }) }, r3)), a2 && (0, t.jsx)(m.f, { placement: "top", label: J.description(), children: (0, t.jsx)(M, { label: J.label(), icon: J.icon, selectedIcon: J.selectedIcon, hideCheckbox: e2, onClick: () => {
      l2?.(true);
    }, isSelected: o2, badge: J.badge?.() }) })] });
  });
  K.displayName = "FormatPickerComponent", e.s(["F", 0, U, "a", 0, M, "D", 0, K], 205602);
}, 987111, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(613616), n = e.i(676828), s = e.i(555145), a = e.i(524473), o = e.i(541075), l = e.i(358280), d = e.i(203828), c = e.i(159859), u = e.i(325059), f = e.i(820555), m = e.i(96889);
  e.s(["f", 0, ({ pageTitle: e2, pageIcon: p, rightItem: x, centerItem: h, onClick: g, isBackButtonLoading: b, navIconOverride: j, navLabelOverride: v, styleProps: A, onDarkBackground: C = false }) => {
    (0, c.R)("ref", "channelId");
    let w = (0, u.i)(), { query: S } = (0, d.useRouter)(), y = S.ref, { goToScreen: k, navEnabled: I, isInModal: R } = (0, m.w)(), T = m.T.includes(y), D = w ? a.t6 : a.eI;
    if ((0, f.Q)()) return null;
    let _ = T || R, E = j || (_ ? D : a.jK), O = v || (_ ? (0, t.jsx)(l.O, { id: "iH8pgl" }) : (0, t.jsx)(l.O, { id: "i0qMbr" })), z = T ? y : R ? "createWithAI" : "home";
    return (0, t.jsxs)(s.f, { px: 4, pe: R ? 10 : void 0, position: "relative", zIndex: "10", width: "100%", spacing: 3, alignItems: "flex", ...A, children: [(0, t.jsx)(r.f, { flex: "1", children: I && (0, t.jsx)(i.f, { size: "sm", leftIcon: (0, t.jsx)(o.f, { icon: E, fixedWidth: true }), variant: C ? "outline" : "plain", color: C ? "white" : void 0, borderColor: C ? "white" : void 0, _hover: C ? { bg: "whiteAlpha.200" } : void 0, _active: C ? { bg: "whiteAlpha.300" } : void 0, isLoading: b, onClick: () => {
      g ? g() : k(z);
    }, children: O }) }), (0, t.jsx)(r.f, { flex: "3", align: "center", justify: "center", children: h || (0, t.jsxs)(s.f, { justifyContent: "center", w: "100%", children: [p, e2 && (0, t.jsx)(n.f, { size: { base: "sm", md: "md" }, children: e2 })] }) }), (0, t.jsx)(r.f, { flex: "1", justifyContent: "flex-end", alignItems: "center", children: x })] });
  }]);
}, 720668, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(335799), n = e.i(524473), s = e.i(541075);
  e.i(828525);
  var a = e.i(896620), o = e.i(408122), l = e.i(191788), d = e.i(618867), c = e.i(607663), u = e.i(418755), f = e.i(188407), m = e.i(233385);
  let p = (e2) => ({ freeform: { label: () => o.X._({ id: "Jn5DbR" }), icon: n.nD, description: () => "slide" === e2 ? o.X._({ id: "1j7Kzr" }) : o.X._({ id: "70R0Rw" }), tip: () => o.X._({ id: "y8DgoV" }) }, structured: { label: () => "slide" === e2 ? o.X._({ id: "nNreEI" }) : o.X._({ id: "MYvKjt" }), icon: n.Ng, description: () => "slide" === e2 ? o.X._({ id: "Zkv99d" }) : o.X._({ id: "B3Iw18" }), tip: () => o.X._({ id: "G7ngQL" }) } }), x = (0, l.memo)(({ onChangeMode: e2 }) => {
    let [n2, o2] = (0, m.i)("editorMode"), l2 = (0, u.g)(d.o), x2 = (0, f.Z)({ base: false, sm: true }), h = (0, u.g)(d.J), g = (0, c.f)(() => p(h), [h]);
    return (0, t.jsx)(r.f, { isAttached: true, isDisabled: l2, children: Object.entries(g).map(([r2, { label: l3, description: d2, icon: c2 }]) => {
      let u2 = r2 === n2;
      return (0, t.jsx)(a.f, { label: d2(), placement: "top", children: (0, t.jsx)(i.f, { size: "sm", leftIcon: x2 ? (0, t.jsx)(s.f, { icon: c2, fixedWidth: true }) : void 0, variant: u2 ? "plainSelected" : "plain", onClick: () => {
        o2(r2), e2?.();
      }, boxShadow: "none", children: l3() }) }, r2);
    }) });
  });
  x.displayName = "ModeSwitcher", e.s(["I", 0, x, "d", 0, p]);
}, 51355, 10289, (e) => {
  "use strict";
  var t = e.i(620020), i = e.i(408122), r = e.i(275885), n = e.i(203828), s = e.i(191788), a = e.i(802312), o = e.i(61143);
  e.i(929508);
  var l = e.i(402261), d = e.i(341010);
  e.i(185340);
  var c = e.i(727961);
  e.i(144786);
  var u = e.i(275316), f = e.i(195305), m = e.i(853081), p = e.i(689130), x = e.i(96889), h = e.i(849187);
  let g = () => (0, h.S)("aiCardCountDefault");
  e.s(["f", 0, g], 10289);
  let b = (e2) => {
    let t2 = e2.split("\n"), i2 = {};
    return t2.forEach((e3) => {
      let [t3, r2] = e3.split(": ");
      t3 && r2 && (i2[t3.trim().toLowerCase()] = r2.trim());
    }), i2;
  };
  e.s(["n", 0, b, "B", 0, ({ ref: e2 }) => {
    let { query: h2 } = (0, n.useRouter)(), j = g(), v = h2.channelId, [A, C] = (0, s.useState)(false), [w] = (0, c.Y1)(), { generate: S } = (0, m.C)("DetermineGenerateSettings", {}), { goToScreen: y } = (0, x.w)(), k = (0, t.f)();
    return { guessSettings: (0, s.useCallback)(async (t2, n2, s2) => {
      let c2 = s2?.id || (0, l.f)();
      try {
        C(true);
        let i2 = (0, o.Y)(n2.content, d.Q), r2 = await S({ variables: { input: i2 }, workspaceId: (0, f.x)(), interactionId: c2, traceparent: s2?.traceparent }).promise, l2 = ((e3) => {
          let t3, i3;
          if (!e3) throw Error("Response is undefined");
          let r3 = b(e3), n3 = (0, p.B)(r3.locale);
          return { settings: { tone: r3.tone, audience: r3.audience, locale: n3.key, textAmount: (t3 = r3.text_amount, i3 = ["sm", "md", "lg"], t3 && (!i3 || i3.includes(t3)) ? t3 : "md") } };
        })(r2), { settings: m2, format: x2, ...h3 } = n2, g2 = await w({ variables: { input: { workspaceId: (0, f.x)(), generationType: t2, input: { interactionId: c2, settings: { ...(0, a.d)(), numCards: j, ...l2.settings, textAmount: u.h.get("generatorDefaultTextAmount"), ...m2 }, ...h3, format: x2 } } } });
        s2?.complete({ result: { docGenerationId: g2.data?.createDocGeneration.id || "", guessedSettings: { tone: l2.settings?.tone, audience: l2.settings?.audience, textAmount: l2.settings?.textAmount, language: l2.settings?.locale }, contentProcessed: true } }), C(false), y("promptEditor", { ref: e2, generateId: g2.data?.createDocGeneration.id, channelId: v });
      } catch (e3) {
        console.error(`[caught] useGuessSettings error: ${e3}`), r.w("importData", { interactionId: c2 }), r.y(e3), s2?.error(e3), C(false), k({ status: "error", title: i.X._({ id: "SlfejT" }), description: i.X._({ id: "lIW942" }), duration: 5e3, isClosable: true });
      }
    }, [S, w, j, y, e2, v, k]), isLoading: A };
  }], 51355);
}, 185718, 922716, (e) => {
  "use strict";
  var t = e.i(586044);
  let i = { traceparent(e2) {
    let i2 = t.f.load(e2);
    if (i2) return i2.traceparent;
  }, start(e2, i2, r2) {
    let n2 = t.f.create(i2, e2);
    return n2.start({ ...r2, startTime: Date.now() }), n2;
  }, firstToken(e2, i2) {
    let r2 = t.f.load(e2);
    if (!r2) return;
    let n2 = r2.span.attributes;
    r2.setAttributes({ ...i2 }), n2.startTime && "number" == typeof n2.startTime && r2.setAttributes({ timeToFirstToken: Date.now() - n2.startTime });
  }, onEagerStreamComplete(e2) {
    let i2 = t.f.load(e2);
    if (!i2) return;
    let r2 = i2.span.attributes;
    r2.startTime && "number" == typeof r2.startTime && i2.setAttributes({ streamPromptDuration: Date.now() - r2.startTime });
  }, firstCardComplete(e2) {
    let i2 = t.f.load(e2);
    if (!i2) return;
    let r2 = i2.span.attributes;
    r2.startTime && "number" == typeof r2.startTime && i2.setAttributes({ timeToFirstCard: Date.now() - r2.startTime });
  }, resume(e2) {
    let i2 = t.f.load(e2);
    i2 && i2.setAttributes({ isResumed: true });
  }, finish(e2, i2) {
    let r2 = t.f.load(e2);
    if (!r2) return;
    let n2 = r2.span.attributes;
    if ("object" == typeof n2.input && "number" == typeof n2.input.numCards && n2.input.numCards > 0 && r2.setAttributes({ percentCardsFulfilled: Math.round(100 * i2.numCards / n2.input.numCards) }), n2.startTime && n2.streamPromptDuration) {
      let e3 = Date.now() - n2.startTime;
      r2.setAttributes({ streamEdgingRatio: e3 / n2.streamPromptDuration, streamTotalDuration: e3 });
    }
    r2.setAttributes({ result: { numCards: i2.numCards } }), r2.complete();
  }, abort(e2, i2) {
    let r2 = t.f.load(e2);
    r2 && (r2.setAttributes({ abortReason: i2 }), r2.abort());
  }, error(e2, i2) {
    let r2 = t.f.load(e2);
    r2 && r2.error(i2);
  } };
  e.s(["f", 0, i], 185718);
  var r = e.i(167062), n = e.i(44850), s = e.i(687321), a = e.i(85583);
  e.i(795399);
  var o = e.i(583833), o = o, l = e.i(275885), d = r, c = e.i(643940);
  class u extends d.J {
    index = 0;
    constructor(e2, t2) {
      super({ transform: async (t3, i2) => {
        if ("data" !== t3.event) return void i2.enqueue(t3);
        let { data: r2 } = t3;
        if ((0, o.m)(r2)) return void i2.enqueue({ id: t3.id, event: "data", data: { type: "headTag", raw: r2 } });
        try {
          let e3 = (0, c.w)(r2), n2 = { type: "card", index: this.index, cardComplete: true, content: e3, id: e3.attrs.id, raw: r2 };
          i2.enqueue({ id: t3.id, event: "data", data: n2 });
        } catch (t4) {
          console.error(`[aiHtmlToCard] Skipping card ${this.index} due to error:
`, t4, "\n", r2), l.w("aiHtml", r2), l.w("transformOptions", e2), l.y(t4), a.f.logger.error("[aiHtmlToCard] Skipping card ${this.index} due to error", { sectionHtml: r2, transformOptions: e2 }, t4);
        }
        this.index++;
      } }), null != t2 && (this.index = t2 + 1);
    }
  }
  var f = r;
  class m extends f.J {
    index = 0;
    startTime = performance.now();
    constructor(e2) {
      super({ transform: async (t2, i2) => {
        if ("data" !== t2.event) return void i2.enqueue(t2);
        let r2 = t2.data, n2 = performance.now() - this.startTime, s2 = ((e3) => {
          let t3 = e3.match(/(<[^>]+>|<\/[^>]+>)|\S+/g);
          if (!t3) throw Error("Could not parse tokens");
          return t3;
        })(r2.raw);
        e2({ index: this.index, duration: n2, numTokens: s2.length }), this.index++, this.startTime = performance.now(), i2.enqueue(t2);
      } });
    }
  }
  var p = r;
  class x extends p.J {
    content = "";
    constructor() {
      super({ transform: async (e2, t2) => {
        "done" === e2.event || "cancel" === e2.event ? t2.enqueue({ ...e2, content: this.content }) : (this.content += e2.data.raw || "", t2.enqueue(e2));
      } });
    }
  }
  var h = r;
  class g extends h.J {
    _buffer = "";
    lastId;
    constructor() {
      let e2 = (e3, t2) => {
        let i2;
        for (; null !== (i2 = this.extractNextCompleteSection()); ) {
          let r2 = i2 + "\n\n";
          e3.enqueue({ id: t2, event: "data", data: r2 });
        }
      };
      super({ transform: async (t2, i2) => {
        if ("data" === t2.event) {
          if (!t2.data) return;
          this._buffer += t2.data, e2(i2, t2.id);
          return;
        }
        this.lastId = t2.id, i2.enqueue(t2);
      }, flush: async (t2) => {
        e2(t2, this.lastId);
      } });
    }
    extractNextCompleteSection() {
      let e2 = this.extractCompleteTag("HEAD");
      return null !== e2 ? e2 : this.extractCompleteTag("SECTION");
    }
    extractCompleteTag(e2) {
      let t2 = e2.toLowerCase(), i2 = RegExp(`<${t2}(?:\\s[^>]*)?>`, "i"), r2 = this._buffer.match(i2);
      if (!r2 || void 0 === r2.index) return null;
      let n2 = r2.index, s2 = [...this._buffer.matchAll(RegExp(`<${t2}(?:\\s[^>]*)?>`, "gi"))], a2 = [...this._buffer.matchAll(RegExp(`<\\/${t2}(?:\\s[^>]*)?>`, "gi"))];
      if (0 === s2.length || 0 === a2.length) return null;
      let o2 = [...s2.map((e3) => ({ pos: e3.index, type: "open", length: e3[0].length })), ...a2.map((e3) => ({ pos: e3.index, type: "close", length: e3[0].length }))].sort((e3, t3) => e3.pos - t3.pos), l2 = 0;
      for (let e3 of o2) if (!(e3.pos < n2)) {
        if ("open" === e3.type) l2++;
        else if (0 == --l2) {
          let t3 = e3.pos + e3.length, i3 = this._buffer.slice(n2, t3);
          return this._buffer = this._buffer.slice(t3), i3;
        }
      }
      return null;
    }
  }
  var b = r;
  class j extends b.J {
    constructor() {
      super({ transform(e2, t2) {
        "done" === e2.event ? t2.enqueue({ id: e2.id, event: "done", finishReason: e2.data, content: "" }) : "cancel" === e2.event ? t2.enqueue({ id: e2.id, event: "cancel", content: "" }) : "content" === e2.event ? t2.enqueue({ id: e2.id, event: "data", data: e2.data }) : console.error("[StreamMessageEventParser] unknown event type", e2);
      } });
    }
  }
  var v = e.i(544865);
  let A = "CANCEL", C = (e2) => new r.J({ transform(t2, i2) {
    e2(t2), i2.enqueue(t2);
  } }), w = (e2, t2, i2) => e2.pipeThrough(new j()).pipeThrough(new g()).pipeThrough(new u(t2, i2)).pipeThrough(C((e3) => {
    "data" === e3.event && "card" === e3.data.type && console.log(`[AIStream] processed card ${e3.data.index + 1}`);
  })).pipeThrough(new x()).pipeThrough(C((e3) => {
    "done" === e3.event && console.log(`[AIStream] done (${e3.finishReason})`), "cancel" === e3.event && console.log("[AIStream] cancelled");
  }));
  e.s(["P", 0, ({ stream: e2, docId: t2, lastCompletedCardId: i2, lastCompletedCardIndex: r2, interactionId: a2, traceparent: o2, options: l2, store: d2 }) => {
    let [c2, u2] = w(e2, l2, r2).tee(), f2 = c2.pipeThrough(C((e3) => {
      d2.dispatch((0, n.X)({ id: a2 })), "done" === e3.event && s.f.trackStreamResponse(d2, { interactionId: a2, outputContent: e3.content });
    }));
    (0, v.V)(f2, {}), d2.dispatch((0, n.$)({ stream: { id: a2, traceparent: o2, status: "running", stream: u2, docId: t2, isResuming: true, lastCompletedCardId: i2 } }));
    let m2 = (0, n.z)(t2)(d2.getState());
    if (!m2) throw Error("Expected valid StreamResponse when resuming from stream");
    return m2;
  }, "S", 0, ({ stream: e2, onCancel: t2, interactionId: r2, traceparent: a2, options: o2, bufferCards: l2 = 2, docId: d2, store: c2 }) => {
    let u2, [f2, p2] = w(e2, o2).tee(), x2 = f2.pipeThrough(new m((e3) => {
      c2.dispatch((0, n.E)({ interactionId: r2, data: e3 }));
    })).pipeThrough(C((e3) => {
      "done" === e3.event && (s.f.trackStreamResponse(c2, { interactionId: r2, outputContent: e3.content }), i.onEagerStreamComplete(r2));
    }));
    c2.dispatch((0, n.$)({ stream: { id: r2, traceparent: a2, status: "running", stream: p2, isResuming: false, docId: d2 } }));
    let h2 = new Promise((e3, t3) => {
      u2 = t3;
      let i2 = [];
      (0, v.V)(x2, { onError: (e4) => {
        t3(e4);
      }, onMessage(t4) {
        if ("done" === t4.event) return void e3({ status: "READY", cards: i2 });
        if ("data" === t4.event) {
          let r3 = t4.data.index + 1;
          i2.push(t4.data), r3 >= l2 && e3({ status: "READY", cards: i2 });
        }
      } });
    }).catch((e3) => {
      if (e3 === A) return { status: "CANCELED", cards: [] };
      throw e3;
    }), g2 = false;
    return { promise: h2, cancel: () => {
      g2 || (console.log("[AIStream] cancelling..."), g2 = true, t2(), u2?.(A));
    } };
  }, "I", 0, C], 922716);
}, 730396, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(227909), r = e.i(555145), n = e.i(215880), s = e.i(285042), a = e.i(864860), o = e.i(887527), l = e.i(541075), d = e.i(191788), c = e.i(979928), u = e.i(610078);
  let f = { deck: "generationPreferredDeckStyle", document: "generationPreferredDocumentStyle", social: "generationPreferredSocialStyle" };
  e.s(["f", 0, ({ onSelectStyleTemplate: e2, docFormatCategory: m, selectedStyleTemplate: p }) => {
    let { updateUserSettings: x } = (0, u.f)(), h = (0, d.useCallback)((e3, t2) => {
      let i2 = f[e3];
      i2 && x({ set: { [i2]: t2 } });
    }, [x]);
    return (0, t.jsx)(t.Fragment, { children: m.styleTemplates.map((d2) => {
      let u2 = c.$[d2];
      return (0, t.jsx)(s.f, { id: d2, role: "group", transition: "none", onClick: () => {
        h(m.formatType, d2), e2(d2);
      }, children: (0, t.jsxs)(r.f, { cursor: "pointer", spacing: "2", w: "100%", children: [p && (0, t.jsx)(n.f, { fontSize: "0.8em", opacity: +(p === d2), children: (0, t.jsx)(i.f, {}) }), (0, t.jsx)(l.f, { fixedWidth: true, icon: u2.icon }), (0, t.jsx)(o.f, { children: u2.label() }), (0, t.jsx)(a.f, {}), (0, t.jsx)(o.f, { color: "gray.500", fontSize: "sm", children: u2.cardDimensionsDesc() })] }) }, d2);
    }) });
  }]);
}]);
