;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "3770b366-ede2-a907-2990-d730a08fe398");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 787983, (e) => {
  e.v((d) => Promise.all(["static/immutable/chunks/1mgum9gfy1_96.js"].map((d2) => e.l(d2))).then(() => d(903583)));
}, 383967, (e) => {
  e.v((d) => Promise.all(["static/immutable/chunks/0ps1f4pvys96k.js"].map((d2) => e.l(d2))).then(() => d(551763)));
}, 942560, (e) => {
  "use strict";
  var d = e.i(391398), t = e.i(969641), i = e.i(349904), n = e.i(918228), s = e.i(887527), a = e.i(358280), o = e.i(168489);
  let l = ({ error: e2, retry: o2 }) => e2 ? (0, d.jsx)(i.V, { flex: 1, w: "100%", h: "100%", minH: 0, p: 6, children: (0, d.jsxs)(n.f, { spacing: 3, textAlign: "center", children: [(0, d.jsx)(s.f, { fontWeight: "medium", children: (0, d.jsx)(a.O, { id: "rtTt0T" }) }), (0, d.jsx)(t.f, { type: "button", size: "sm", variant: "outline", onClick: o2, children: (0, d.jsx)(a.O, { id: "Fs4nt0" }) })] }) }) : null, r = (0, o.default)(() => e.A(787983).then((e2) => e2.EmbeddedDocEditor), { loadableGenerated: { modules: [903583] }, ssr: false, loading: l }), c = (0, o.default)(() => e.A(383967).then((e2) => e2.EmbeddedPagesNav), { loadableGenerated: { modules: [551763] }, ssr: false }), m = (0, o.default)(() => e.A(787983).then((e2) => e2.MinimalEmbeddedDocEditor), { loadableGenerated: { modules: [903583] }, ssr: false, loading: l });
  e.s(["P", 0, ({ fileId: e2, docId: t2, isHostAgentOpen: i2, onOpenHostAgent: n2, canPickCardForAgent: s2, canToggleAgentEditing: a2, canAddCardWithAgent: o2, canEditImageWithAgent: l2, exportRequestId: c2, onExportRequestHandled: m2, onEditorReady: u, onFileThemeReady: g, syncModeWithUrl: h = false }) => (0, d.jsx)(r, { fileId: e2, docId: t2, isHostAgentOpen: i2, onOpenHostAgent: n2, canPickCardForAgent: s2, canToggleAgentEditing: a2, canAddCardWithAgent: o2, canEditImageWithAgent: l2, exportRequestId: c2, onExportRequestHandled: m2, onEditorReady: u, onFileThemeReady: g, syncModeWithUrl: h }, t2), "d", 0, (e2) => (0, d.jsx)(c, { ...e2 }), "I", 0, ({ fileId: e2, docId: t2, exportRequestId: i2, onExportRequestHandled: n2, onEditorReady: s2, onFileThemeReady: a2, syncModeWithUrl: o2 = false }) => (0, d.jsx)(m, { fileId: e2, docId: t2, exportRequestId: i2, onExportRequestHandled: n2, onEditorReady: s2, onFileThemeReady: a2, syncModeWithUrl: o2 }, t2)]);
}, 657447, (e) => {
  "use strict";
  var d = e.i(480850), t = e.i(942560);
  let i = { renderEmbeddedDoc: t.P, renderMinimalEmbeddedDoc: t.I, renderPagesNav: t.d, scaleLegacyCardsToFit: d.m };
  e.s(["hostedDocRendering", 0, i]);
}]);
