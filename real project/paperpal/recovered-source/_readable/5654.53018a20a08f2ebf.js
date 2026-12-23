"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[5654], { 5654: (e, l, a) => {
  a.r(l), a.d(l, { GlobalNavigationComponent: () => r });
  var n = a(80263), i = a(53239);
  let t = i.lazy(() => Promise.all([Promise.all([a.e(28012), a.e(50290)]).then(a.t.bind(a, 50290, 23)), a.e(97738).then(a.bind(a, 7903))]).then((e2) => {
    let [, l2] = e2;
    return { default: l2.GlobalSidenavLegacy };
  })), r = (e2) => {
    let { children: l2, enabled: a2, isMobileWeb: r2, user: s } = e2, o = (0, i.useMemo)(() => a2 && s ? (0, n.jsx)(t, { hideGlobalNav: !a2, isMobile: r2, user: { name: null == s ? void 0 : s.name, email: null == s ? void 0 : s.email, languagePreference: (null == s ? void 0 : s.partner) === "CHN" ? "cn" : "us" }, activeNavItem: "ai-writing-assistant", production: true, source: "ai-tools", children: l2 }) : (0, n.jsx)(n.Fragment, { children: l2 }), [a2, r2, l2, s]);
    return (0, n.jsx)(i.Suspense, { fallback: (0, n.jsx)(n.Fragment, { children: l2 }), children: o });
  };
} }]);
