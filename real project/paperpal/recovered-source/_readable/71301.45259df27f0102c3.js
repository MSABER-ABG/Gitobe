"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[71301], { 71301: (e, i, t) => {
  t.r(i), t.d(i, { MobileMenu: () => k });
  var n = t(80263), d = t(16669), l = t(80264), o = t(28855), s = t(85753), r = t(67381), a = t(90425), h = t(81215), c = t.n(h), p = t(9995), x = t(48883), g = t(53239);
  let u = c()(() => Promise.resolve().then(t.bind(t, 65767)).then((e2) => e2.AppSidebar), { loadableGenerated: { webpack: () => [65767] } }), w = (0, d.I4)("div", { display: "flex", alignItems: "center", paddingLeft: "20px", background: d.w4.colors.gray1 }), b = (0, d.I4)("div", { "& > button": { color: d.w4.colors.blue12, padding: "10px", fontSize: "20px" } }), f = (0, d.I4)(a.P.div, { position: "fixed", zIndex: 2, top: 0, left: 0, width: "282px", overflow: "hidden", height: "100%" }), j = (0, d.I4)("div", { "& > svg": { height: "20px" } }), v = { open: { width: l.tw.floatingOpen }, closed: { width: 0 } }, k = () => {
    let [e2, i2] = (0, g.useState)(false), t2 = (0, p.useRouter)(), { authState: d2 } = (0, x.Z)(), l2 = "logged in" === d2.name;
    (0, g.useEffect)(() => {
      a2();
    }, [t2.asPath]);
    let a2 = () => {
      i2(false);
    };
    return l2 ? (0, n.jsxs)(n.Fragment, { children: [(0, n.jsxs)(w, { children: [(0, n.jsx)(j, { children: (0, n.jsx)(o.J, { width: 16, height: 20 }) }), (0, n.jsx)(b, { children: (0, n.jsx)(s.$, { onClick: () => {
      i2(true);
    }, color: "outlined", children: (0, n.jsx)(r.x7, { color: "dark", width: 24, state: "burger" }) }) })] }), (0, n.jsx)(f, { variants: v, initial: e2 ? "open" : "closed", animate: e2 ? "open" : "closed", children: (0, n.jsx)(u, { isSideBarOpen: true, toggleSideBar: a2 }) })] }) : null;
  };
} }]);
