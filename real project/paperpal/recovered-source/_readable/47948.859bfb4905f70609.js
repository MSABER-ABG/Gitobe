"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[47948], { 47948: (e, t, i) => {
  i.r(t), i.d(t, { EditorLanguageFixModal: () => l });
  var r = i(80263), a = i(84392), o = i(85753), s = i(16669), n = i(9995);
  let l = () => {
    let e2 = (0, n.useRouter)(), { query: t2 } = e2;
    if (t2.openFixGrammarIssueDialog) return (0, r.jsx)(d, { children: (0, r.jsxs)(g, { children: [(0, r.jsx)(a.P, { children: "Fix grammar issues in your document." }), (0, r.jsxs)(a.H4, { children: ["Start by pasting the text and reviewing the", (0, r.jsx)("br", {}), "language suggestions in the sidebar."] }), (0, r.jsx)(o.$, { onClick: () => {
      let i2 = { ...t2 };
      delete i2.openFixGrammarIssueDialog, e2.push({ pathname: e2.pathname, query: i2 }, void 0, { shallow: true });
    }, size: "large", trackingProperties: { CTALabel: "Let's go" }, dataId: "Let's go", children: "Let's go !" })] }) });
  }, d = (0, s.I4)("div", { position: "fixed", left: "0", top: "0", width: "100%", height: "100%", zIndex: "1001", background: "rgba(0, 0, 0, 0.5)", backdropFilter: "blur(2px)", display: "flex", alignItems: "center", justifyContent: "center" }), g = (0, s.I4)("div", { maxWidth: "325px", width: "100%", margin: "0 auto", background: s.w4.colors.white, borderRadius: "10px", height: "auto", padding: "22px 22px 24px", position: "relative", zIndex: "9999", pointerEvents: "all", "& > P": { color: s.w4.colors.blue12, fontWeight: "500", marginBottom: "12px" }, "& > H4": { color: s.w4.colors.gray11 }, "& > Button": { width: "100%", marginTop: "16px", position: "relative" } });
} }]);
