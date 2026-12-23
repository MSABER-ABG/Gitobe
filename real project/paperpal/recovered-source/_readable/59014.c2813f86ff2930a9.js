"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[59014], { 59014: (e, n, o) => {
  o.r(n), o.d(n, { EditorPromotions: () => h });
  var s = o(80263), a = o(26204), t = o(81215), i = o.n(t), l = o(53239);
  let d = i()(() => Promise.all([o.e(14349), o.e(42920)]).then(o.bind(o, 42920)).then((e2) => e2.EditorInfoCardAndModal), { loadableGenerated: { webpack: () => [42920] } }), r = i()(() => o.e(73260).then(o.bind(o, 73260)).then((e2) => e2.ReadOnlyDialog), { loadableGenerated: { webpack: () => [73260] } }), b = i()(() => o.e(47237).then(o.bind(o, 47237)).then((e2) => e2.EditorExtensionBanner), { loadableGenerated: { webpack: () => [47237] } }), h = (0, l.memo)((e2) => {
    let { activeTab: n2, isBannerTriggered: o2, isWordFileDownloaded: t2, setCloseExtensionBanner: i2, setIsDocUploaded: l2, sessionId: h2, apiClient: c, documentId: k, isMobileWeb: m, isReadOnlyAccess: p, openReadOnlyDialog: u, toggleReadOnlyDialog: C, showOutlinesChecklist: w, setshowOutlinesChecklist: E, documentController: g } = e2, x = (0, a.e)();
    return (0, s.jsxs)(s.Fragment, { children: [!x && (0, s.jsx)(b, { activeTab: n2, isBannerTriggered: o2, isWordFileDownloaded: t2, setCloseExtensionBanner: i2 }), (0, s.jsx)(d, { sessionId: h2, apiClient: c, documentId: k, isMobileWeb: m, setIsDocUploaded: l2, isBannerTriggered: o2, showOutlinesChecklist: w, setshowOutlinesChecklist: E, documentController: g }), p && u && (0, s.jsx)(r, { onClose: C })] });
  });
  h.displayName = "PromotionalBanners";
} }]);
