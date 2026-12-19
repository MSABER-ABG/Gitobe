;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "ee289a0b-4583-87d2-54fd-4cdedc3a217e");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 109718, 126724, 742203, (e) => {
  "use strict";
  var r = e.i(391398), t = e.i(66657), a = e.i(628996), s = e.i(470645), i = e.i(191788);
  let [n, l] = (0, e.i(233924).f)({ name: "BreadcrumbStylesContext", errorMessage: `useBreadcrumbStyles returned is 'undefined'. Seems you forgot to wrap the components in "<Breadcrumb />" ` });
  var c = e.i(216912), o = e.i(244180), m = e.i(358003);
  let d = (0, c.f)(function(e2, l2) {
    let c2 = (0, o.T)("Breadcrumb", e2), { children: d2, spacing: u2 = "0.5rem", separator: p2 = "/", className: f2, listProps: b2, ...h } = (0, t.f)(e2), _ = (0, a.f)(d2), g = _.length, y = _.map((e3, r2) => (0, i.cloneElement)(e3, { separator: p2, spacing: u2, isLastChild: g === r2 + 1 })), v = (0, s.f)("chakra-breadcrumb", f2);
    return (0, r.jsx)(m.f.nav, { ref: l2, "aria-label": "breadcrumb", className: v, __css: c2.container, ...h, children: (0, r.jsx)(n, { value: c2, children: (0, r.jsx)(m.f.ol, { className: "chakra-breadcrumb__list", ...b2, __css: { display: "flex", alignItems: "center", ...c2.list }, children: y }) }) });
  });
  d.displayName = "Breadcrumb", e.s(["f", 0, d], 109718);
  var u = e.i(616726);
  let p = (0, c.f)(function(e2, t2) {
    let { isCurrentPage: a2, as: i2, className: n2, href: c2, ...o2 } = e2, d2 = l(), u2 = { ref: t2, as: i2, className: (0, s.f)("chakra-breadcrumb__link", n2), ...o2 };
    return a2 ? (0, r.jsx)(m.f.span, { "aria-current": "page", __css: d2.link, ...u2 }) : (0, r.jsx)(m.f.a, { __css: d2.link, href: c2, ...u2 });
  });
  p.displayName = "BreadcrumbLink", e.s(["f", 0, p], 126724);
  let f = (0, c.f)(function(e2, t2) {
    let { spacing: a2, ...s2 } = e2, i2 = l(), n2 = (0, u.h)({ mx: a2, ...i2.separator });
    return (0, r.jsx)(m.f.span, { ref: t2, role: "presentation", ...s2, __css: n2 });
  });
  f.displayName = "BreadcrumbSeparator";
  let b = (0, c.f)(function(e2, t2) {
    let { isCurrentPage: n2, separator: c2, isLastChild: o2, spacing: d2, children: b2, className: h, ..._ } = e2, g = (0, a.f)(b2).map((e3) => e3.type === p ? (0, i.cloneElement)(e3, { isCurrentPage: n2 }) : e3.type === f ? (0, i.cloneElement)(e3, { spacing: d2, children: e3.props.children || c2 }) : e3), y = l(), v = (0, u.h)({ display: "inline-flex", alignItems: "center", ...y.item }), x = (0, s.f)("chakra-breadcrumb__list-item", h);
    return (0, r.jsxs)(m.f.li, { ref: t2, className: x, ..._, __css: v, children: [g, !o2 && (0, r.jsx)(f, { spacing: d2, children: c2 })] });
  });
  b.displayName = "BreadcrumbItem", e.s(["f", 0, b], 742203);
}, 222461, (e) => {
  e.v((r) => Promise.all(["static/immutable/chunks/2z-bq793vfoiy.js"].map((r2) => e.l(r2))).then(() => r(905543)));
}, 819376, (e) => {
  "use strict";
  var r = e.i(176636);
  let t = "gridCellColorPopoverWrite";
  e.s(["f", 0, (e2, r2) => e2.every((e3) => {
    if (!e3.docChanged || e3.getMeta(t)) return true;
    let { pos: a, deleted: s } = e3.mapping.mapResult(r2);
    return !s && a === r2 && e3.doc.nodeAt(r2)?.type.name === "gridItem";
  }), "B", 0, (e2, a, s) => {
    let i = e2.state.doc.nodeAt(a), n = i?.type.name === "gridItem" ? (0, r.$)(i, { backgroundColor: s }) : void 0;
    e2.chain().setMeta(t, true).updateAttributesAtPos(a, { backgroundColor: s, ...n ? { options: { ...i?.attrs.options ?? {}, ...n } } : {} }).run();
  }]);
}]);
