"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[15429], { 15429: (o, l, e) => {
  e.r(l), e.d(l, { HowToUseSection: () => I });
  var t = e(80263), r = e(23400), i = e(16669), n = e(85753), a = e(78943), s = e(23965), d = e(64202), c = e(80621);
  let x = (0, i.I4)("div", { padding: "80px 125px", background: i.w4.colors.gray3, display: "flex", alignItems: "center", flexDirection: "column", variants: { size: { small: { padding: "80px 30px 110px" }, medium: { padding: "80px 60px 119px" } }, color: { light: { color: i.w4.colors.white }, dark: { color: i.w4.colors.blue12 } }, hideOnMobile: { true: { "@media (max-width: 768px), (hover: none) and (pointer: coarse)": { display: "none" } } } } }), h = (0, i.I4)("h2", { fontSize: "32px", fontWeight: "700", lineHeight: "44px", marginBlock: 0, color: i.w4.colors.blue12, textAlign: "center", "@lg": { fontSize: "40px", lineHeight: "56px" }, variants: { color: { light: { color: i.w4.colors.white }, dark: { color: i.w4.colors.blue12 } } } }), p = (0, i.I4)("div", { color: i.w4.colors.blue12, fontSize: "40px", fontWeight: "700", lineHeight: "48px", display: "flex", margin: "0", justifyContent: "center", variants: { size: { small: { fontSize: "32px", lineHeight: "43px" } }, color: { light: { color: i.w4.colors.white }, dark: { color: i.w4.colors.blue12 } } }, "& mark": { backgroundColor: "transparent" } }), g = (0, i.I4)("div", { textAlign: "center", fontSize: 24, lineHeight: "32px", maxWidth: "710px", margin: "16px auto 0", color: i.w4.colors.gray10, variants: { size: { small: { fontSize: 18, lineHeight: "28px", maxWidth: "330px", marginTop: "22px" } }, color: { light: { color: i.w4.colors.gray7 }, dark: { color: i.w4.colors.gray10 } } } }), u = (0, i.I4)("div", { display: "flex", flexDirection: "row", gap: "10px", width: "100%", maxWidth: "1170px", "@sm": { flexDirection: "column" }, variants: { size: { small: { padding: "10px" } }, fixWidthCard: { true: { flexWrap: "wrap", justifyContent: "flex-start" } }, cardsInRow: { Three: { gap: "20px", flexWrap: "wrap" }, Four: { gap: "20px", flexWrap: "wrap" } } } }), w = (0, i.I4)("div", { marginTop: "55px", display: "flex", flexDirection: "column", alignItems: "flex-start", paddingTop: "20px", borderRadius: "20px", background: i.w4.colors.gray1, position: "relative", border: "2px solid ".concat(i.w4.colors.white), justifyContent: "space-between", "&:hover": { border: "2px solid ".concat(i.w4.colors.gray8), boxShadow: "0px 17px 28px -12px rgba(46, 85, 158, 0.24)", "& > p": { color: "rgb(27, 77, 192)" } }, variants: { color: { light: { color: i.w4.colors.white }, dark: { color: i.w4.colors.blue12 } }, fixWidthCard: { true: { width: "23%", "@lg": { width: "23%" }, "@md": { width: "48%" }, "@sm": { width: "100%" } } }, cardsInRow: { Three: { width: "32%", "@md": { width: "48%" }, "@sm": { width: "100%" } }, Four: { width: "23%", "@lg": { width: "23%" }, "@md": { width: "48%" }, "@sm": { width: "100%" } } } } }), m = (0, i.I4)(c.p, { width: "84px", height: "84px", position: "absolute", left: "20px", top: "-50px", variants: { size: { large: { top: "-55px" } } } }), f = (0, i.I4)("div", { color: i.w4.colors.gray11, fontSize: "14px", fontWeight: "700", position: "absolute", top: "30px", right: "30px", variants: { color: { dark: { color: i.w4.colors.gray11 }, light: { color: i.w4.colors.gray7 } } } }), b = (0, i.I4)("p", { fontSize: "24px", fontWeight: "700", lineHeight: "27px", color: i.w4.colors.blue12, variants: { color: { light: { color: i.w4.colors.white }, dark: { color: i.w4.colors.blue12 } } } }), v = (0, i.I4)("div", { color: i.w4.colors.gray11, fontSize: "18px", fontWeight: "400", lineHeight: "25px", variants: { color: { dark: { color: i.w4.colors.blue12 }, light: { color: i.w4.colors.gray7 } } } }), j = (0, i.I4)(n.$, { fontWeight: "700", fontSize: "16px" }), y = (0, i.I4)("div", { color: i.w4.colors.gray11, paddingTop: "15px", fontSize: "16px", variants: { color: { dark: { color: i.w4.colors.blue12 }, light: { color: i.w4.colors.gray7 } } } }), k = (0, i.I4)(a.S, { textDecoration: "none" }), I = (o2) => {
    var l2;
    let e2 = o2.stepsCard.length > 0 && o2.stepsCard.map((l3) => {
      var e3, i2;
      let n2 = (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)("div", { style: { padding: "0 20px" }, children: [l3.iconUrl && (0, t.jsx)(m, { width: 70, height: 70, style: { height: "auto", width: "auto" }, src: l3.iconUrl, alt: null != (e3 = l3.altText) ? e3 : "icon img", loading: "lazy" }), l3.stepNumber && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(f, { color: o2.cardTextColor, children: l3.stepNumber }), (0, t.jsx)(s.h, { height: 30 })] }), l3.title && (0, t.jsx)(b, { color: o2.cardTextColor, children: l3.title }), l3.description && (0, t.jsx)(v, { color: o2.cardTextColor, dangerouslySetInnerHTML: (0, r.Y)(l3.description) }), (0, t.jsx)(s.h, { height: 16 }), l3.button && (0, t.jsx)(j, { ...l3.button, children: l3.button.text })] }), l3.imgURL && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(s.h, { height: 16 }), (0, t.jsx)(c.p, { src: l3.imgURL, width: 370, height: 240, alt: null != (i2 = l3.imgAltText) ? i2 : "card img", loading: "lazy", style: { maxWidth: "100%", height: "auto", width: "auto", alignSelf: "flex-end" } })] })] });
      return (0, t.jsx)(w, { fixWidthCard: o2.stepsCard.length >= 4 && !(null == o2 ? void 0 : o2.cardsInRow), style: { background: o2.cardBgColor }, cardsInRow: null == o2 ? void 0 : o2.cardsInRow, children: l3.href ? (0, t.jsx)(k, { href: l3.href, trackingName: l3.trackingName, children: n2 }) : n2 }, l3.id);
    });
    return (0, t.jsxs)(x, { style: { background: o2.bgColor }, size: { "@sm": "small", "@md": "medium" }, color: o2.textColor, hideOnMobile: !!(null == o2 ? void 0 : o2.hideOnMobile), ...(null == o2 ? void 0 : o2.sectionId) && { id: o2.sectionId }, children: [o2.title && (0, t.jsx)(p, { color: o2.textColor, size: { "@sm": "small" }, css: { mark: { color: "".concat(o2.titleMarkColor) } }, children: (0, t.jsx)(h, { color: o2.textColor, dangerouslySetInnerHTML: (0, r.Y)(o2.title) }) }), o2.description && (0, t.jsx)(g, { size: { "@sm": "small" }, color: o2.textColor, children: o2.description }), (o2.title || o2.description) && (0, t.jsx)(s.h, { height: 60 }), o2.stepsCard && (0, t.jsx)(u, { size: { "@sm": "small" }, fixWidthCard: o2.stepsCard.length >= 4 && !(null == o2 ? void 0 : o2.cardsInRow), cardsInRow: null == o2 ? void 0 : o2.cardsInRow, children: e2 }), (0, t.jsx)(s.h, { height: 40 }), o2 && (null == o2 ? void 0 : o2.button) && (null == o2 || null == (l2 = o2.button) ? void 0 : l2.text) && (0, t.jsx)(d.y, { buttonData: null == o2 ? void 0 : o2.button }), o2.subText && (0, t.jsx)(y, { color: o2.textColor, children: o2.subText })] });
  };
}, 64202: (o, l, e) => {
  e.d(l, { y: () => u });
  var t = e(80263), r = e(23400), i = e(16669), n = e(85753), a = e(77651), s = e(53239), d = e(81215), c = e.n(d);
  let x = c()(() => e.e(98073).then(e.bind(e, 98073)).then((o2) => o2.WhitepaperForm), { loadableGenerated: { webpack: () => [98073] } }), h = c()(() => e.e(44603).then(e.bind(e, 44603)).then((o2) => o2.ModalFormSection), { loadableGenerated: { webpack: () => [44603] } }), p = (o2) => {
    switch (o2) {
      case "preflight-form.whitepaper-form":
        return x;
      case "modal-form.modal-form-section":
        return h;
      default:
        return () => null;
    }
  }, g = (0, i.I4)("p", { display: "inline-block", margin: "0" }), u = (o2) => {
    var l2, e2;
    let { buttonData: i2, onClick: d2 = () => {
    } } = o2, [c2, x2] = (0, s.useState)(false), h2 = (0, s.useCallback)(() => {
      x2(true);
    }, [x2]), u2 = i2 && (null == i2 ? void 0 : i2.modal) && (null == i2 || null == (l2 = i2.modal) ? void 0 : l2.data), w = u2 && (null == u2 ? void 0 : u2.attributes) && (null == u2 || null == (e2 = u2.attributes) ? void 0 : e2.content[0]), m = p(null == w ? void 0 : w.__component), f = (o3) => {
      var l3;
      i2 && (null == i2 ? void 0 : i2.modal) && (null == i2 || null == (l3 = i2.modal) ? void 0 : l3.data) && (o3.preventDefault(), h2(), d2());
    };
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(n.$, { ...i2.onClick ? i2 : { ...i2, onClick: (o3) => {
      f(o3);
    } }, children: [(0, t.jsx)(g, { dangerouslySetInnerHTML: (0, r.Y)(null == i2 ? void 0 : i2.text) }), (null == i2 ? void 0 : i2.icon) && (0, t.jsx)("span", { className: "relative top-[2px] ml-0.5", children: (0, t.jsx)(a.I, { size: "xs", name: i2.icon, variant: "solid" }) })] }), c2 && w && (0, t.jsx)(m, { data: w, isOpen: c2, setOpen: x2 })] });
  };
}, 80621: (o, l, e) => {
  e.d(l, { p: () => n });
  var t = e(80263), r = e(83931), i = e.n(r);
  e(53239);
  let n = (o2) => {
    let l2 = i();
    return "default" in l2 && (l2 = l2.default), (0, t.jsx)(l2, { ...o2 });
  };
} }]);
