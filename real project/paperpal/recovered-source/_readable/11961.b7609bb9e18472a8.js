"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[11961], { 11961: (t, e, l) => {
  l.r(e), l.d(e, { FeatureColumnSection: () => k });
  var i = l(80263), o = l(22102), n = l(23400), r = l(16669), a = l(57414), s = l(23965), d = l(64202), c = l(85753), x = l(80621);
  let u = (0, r.I4)("div", { display: "flex", padding: "20px 18px 0 18px", alignItems: "center", flexDirection: "column", textAlign: "center", fontWeight: "normal", color: "rgb(0, 31, 91)", fontSize: "18px", lineHeight: "25px", justifyContent: "space-between", "& > a": { fontWeight: 700 }, variants: { size: { small: { marginBottom: "40px" } }, textAlign: { left: { alignItems: "flex-start", textAlign: "left" }, right: { alignItems: "flex-end", textAlign: "right" }, center: { alignItems: "center", textAlign: "center" } } } }), p = (0, r.I4)("span", { fontSize: "24px", color: r.w4.colors.blue12, display: "block", margin: "25px 0", fontWeight: "bold", fontFamily: r.w4.fonts.serif, lineHeight: "32px", variants: { color: { light: { color: r.w4.colors.gray1 }, dark: { color: r.w4.colors.blue12 } } } }), m = (0, r.I4)("p", { color: r.w4.colors.blue12, fontSize: "18px", variants: { color: { light: { color: r.w4.colors.gray7 }, dark: { color: r.w4.colors.blue12 } } } }), h = (0, r.I4)("div", { width: "100%" });
  function g(t2) {
    var e2;
    return (0, i.jsxs)(u, { textAlign: t2.textAlign, children: [(0, i.jsxs)(h, { children: [t2.imageUrl && (0, i.jsx)(x.p, { src: t2.imageUrl, alt: t2.imageAltText || "feature image", width: t2.imageWidth || 50, height: 50, style: { width: t2.imageWidth || "auto", height: "auto", maxWidth: "100%" } }), t2.title && (0, i.jsx)(p, { color: t2.textColor, dangerouslySetInnerHTML: (0, n.Y)(t2.title) }), t2.description && (0, i.jsx)(m, { color: t2.textColor, dangerouslySetInnerHTML: (0, n.Y)(t2.description) })] }), (null == (e2 = t2.button) ? void 0 : e2.text) && (0, i.jsx)(c.$, { ...t2.button, children: t2.button.text })] });
  }
  let f = (0, r.I4)("h2", { fontSize: "38px", fontWeight: "bold", margin: "auto", textAlign: "center", color: r.w4.colors.blue12, maxWidth: "650px", variants: { color: { light: { color: r.w4.colors.gray1 }, dark: { color: r.w4.colors.blue12 } }, size: { small: { fontSize: "24px", lineHeight: "32px" }, medium: { fontSize: "24px", lineHeight: "32px" } }, maxWidth: { full: { maxWidth: "100%" }, medium: { maxWidth: "80%" }, default: { maxWidth: "650px" } } }, "& mark": { backgroundColor: "transparent" } }), w = (0, r.I4)("div", { fontSize: "18px", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px 0", color: r.w4.colors.blue12, variants: { color: { light: { color: r.w4.colors.gray7 }, dark: { color: r.w4.colors.blue12 } } }, "& img": { marginLeft: "10px" } }), b = (0, r.I4)("p", { maxWidth: "725px", textAlign: "center", color: r.w4.colors.blue12, fontSize: "25px", margin: "0px auto 40px", variants: { color: { light: { color: r.w4.colors.gray1 }, dark: { color: r.w4.colors.blue12 } }, size: { small: { fontSize: "18px", lineHeight: "28px" }, medium: { fontSize: "18px", lineHeight: "28px" } } } }), v = (0, r.I4)("div", { display: "flex", width: "100%", flexWrap: "wrap", justifyContent: "flex-start", "& > *": { width: "100%" }, variants: { cardsInRow: { 1: { "& > *": { width: "100%" } }, 2: { "& > *": { width: "48.5%", "@sm": { width: "100%" } } }, 3: { "& > *": { width: "31.33%", "@md": { width: "48.5%" }, "@sm": { width: "100%" } } }, 4: { "& > *": { width: "22.75%", "@md": { width: "48.5%" }, "@sm": { width: "100%" } } } }, defautCard: { true: { "@lg": { "& > *": { flex: 1 } }, "@sm": { flexWrap: "wrap" } }, false: {} }, fixWidthCard: { true: { "@lg": { "& > *": { flex: "0 0 33.33% !important" } } } } } }), I = (0, r.I4)("div", { marginTop: "60px", display: "flex", justifyContent: "center", alignItems: "center", gap: "20px", variants: { size: { small: { flexDirection: "column", "& > *": { width: "100%" } } } } }), j = (0, r.I4)("p", { display: "flex", justifyContent: "center", alignItems: "center", variants: { color: { light: { color: r.w4.colors.white }, dark: { color: r.w4.colors.blue12 } } } });
  function k(t2) {
    var e2;
    let l2 = (0, i.jsxs)(a.wn, { background: t2.bgColor, padding: "md", children: [t2.title && (0, i.jsx)(f, { maxWidth: t2.maxWidth, size: { "@sm": "small" }, color: t2.textColor, css: { "& mark": { color: t2.titleMarkColor } }, dangerouslySetInnerHTML: (0, n.Y)(t2.title) }), t2.subTitle ? (0, i.jsx)(w, { color: t2.textColor, dangerouslySetInnerHTML: (0, n.Y)(t2.subTitle) }) : (0, i.jsx)(s.h, { height: 40 }), t2.description && (0, i.jsx)(b, { size: { "@sm": "small", "@md": "medium" }, dangerouslySetInnerHTML: (0, n.Y)(t2.description) }), t2.features && (0, i.jsx)(v, { cardsInRow: null == t2 ? void 0 : t2.cardsInRow, fixWidthCard: !t2.cardsInRow && t2.features.length >= 5, defautCard: !t2.cardsInRow && !(t2.features.length >= 5), children: null == (e2 = t2.features) ? void 0 : e2.map((e3) => (0, i.jsx)(g, { textColor: t2.textColor, ...e3, textAlign: t2.textAlign }, e3.id)) }), (null == t2 ? void 0 : t2.button) && t2.button.length > 0 && (0, i.jsx)(I, { size: { "@sm": "small" }, children: t2.button.map((t3, e3) => t3.text ? (0, i.jsx)(d.y, { buttonData: t3 }, e3) : null) }), t2.subText && (0, i.jsx)(j, { color: null == t2 ? void 0 : t2.textColor, children: null == t2 ? void 0 : t2.subText })] });
    return t2.sectionId ? (0, i.jsx)("div", { id: t2.sectionId, children: (0, i.jsx)(o.o, { sectionName: t2.sectionId, children: l2 }) }) : l2;
  }
}, 57414: (t, e, l) => {
  l.d(e, { wn: () => a });
  var i = l(80263), o = l(16669);
  let n = (0, o.I4)("div", { width: "100%", maxWidth: "1140px", margin: "0px auto" }), r = (0, o.I4)("div", { width: "100%" }), a = (t2) => {
    let e2;
    switch (t2.padding) {
      case "lg":
        e2 = "80px 24px";
        break;
      case "md":
        e2 = "60px 24px";
        break;
      case "sm":
        e2 = "40px 24px";
        break;
      case "xs":
        e2 = "20px 24px";
        break;
      default:
        e2 = "0";
    }
    return (0, i.jsx)(r, { style: { background: t2.background, padding: e2 }, css: { ...t2.customCss }, children: (0, i.jsx)(n, { children: t2.children }) });
  };
}, 64202: (t, e, l) => {
  l.d(e, { y: () => h });
  var i = l(80263), o = l(23400), n = l(16669), r = l(85753), a = l(77651), s = l(53239), d = l(81215), c = l.n(d);
  let x = c()(() => l.e(98073).then(l.bind(l, 98073)).then((t2) => t2.WhitepaperForm), { loadableGenerated: { webpack: () => [98073] } }), u = c()(() => l.e(44603).then(l.bind(l, 44603)).then((t2) => t2.ModalFormSection), { loadableGenerated: { webpack: () => [44603] } }), p = (t2) => {
    switch (t2) {
      case "preflight-form.whitepaper-form":
        return x;
      case "modal-form.modal-form-section":
        return u;
      default:
        return () => null;
    }
  }, m = (0, n.I4)("p", { display: "inline-block", margin: "0" }), h = (t2) => {
    var e2, l2;
    let { buttonData: n2, onClick: d2 = () => {
    } } = t2, [c2, x2] = (0, s.useState)(false), u2 = (0, s.useCallback)(() => {
      x2(true);
    }, [x2]), h2 = n2 && (null == n2 ? void 0 : n2.modal) && (null == n2 || null == (e2 = n2.modal) ? void 0 : e2.data), g = h2 && (null == h2 ? void 0 : h2.attributes) && (null == h2 || null == (l2 = h2.attributes) ? void 0 : l2.content[0]), f = p(null == g ? void 0 : g.__component), w = (t3) => {
      var e3;
      n2 && (null == n2 ? void 0 : n2.modal) && (null == n2 || null == (e3 = n2.modal) ? void 0 : e3.data) && (t3.preventDefault(), u2(), d2());
    };
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(r.$, { ...n2.onClick ? n2 : { ...n2, onClick: (t3) => {
      w(t3);
    } }, children: [(0, i.jsx)(m, { dangerouslySetInnerHTML: (0, o.Y)(null == n2 ? void 0 : n2.text) }), (null == n2 ? void 0 : n2.icon) && (0, i.jsx)("span", { className: "relative top-[2px] ml-0.5", children: (0, i.jsx)(a.I, { size: "xs", name: n2.icon, variant: "solid" }) })] }), c2 && g && (0, i.jsx)(f, { data: g, isOpen: c2, setOpen: x2 })] });
  };
}, 80621: (t, e, l) => {
  l.d(e, { p: () => r });
  var i = l(80263), o = l(83931), n = l.n(o);
  l(53239);
  let r = (t2) => {
    let e2 = n();
    return "default" in e2 && (e2 = e2.default), (0, i.jsx)(e2, { ...t2 });
  };
} }]);
