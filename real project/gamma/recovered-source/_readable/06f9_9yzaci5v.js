;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "6ef622fa-8425-5336-3570-e8019733407a");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 109718, 126724, 742203, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(66657), r = e.i(628996), s = e.i(470645), n = e.i(191788);
  let [a, l] = (0, e.i(233924).f)({ name: "BreadcrumbStylesContext", errorMessage: `useBreadcrumbStyles returned is 'undefined'. Seems you forgot to wrap the components in "<Breadcrumb />" ` });
  var o = e.i(216912), c = e.i(244180), d = e.i(358003);
  let u = (0, o.f)(function(e2, l2) {
    let o2 = (0, c.T)("Breadcrumb", e2), { children: u2, spacing: p2 = "0.5rem", separator: f2 = "/", className: h2, listProps: x2, ...m } = (0, t.f)(e2), g = (0, r.f)(u2), b = g.length, j = g.map((e3, i2) => (0, n.cloneElement)(e3, { separator: f2, spacing: p2, isLastChild: b === i2 + 1 })), v = (0, s.f)("chakra-breadcrumb", h2);
    return (0, i.jsx)(d.f.nav, { ref: l2, "aria-label": "breadcrumb", className: v, __css: o2.container, ...m, children: (0, i.jsx)(a, { value: o2, children: (0, i.jsx)(d.f.ol, { className: "chakra-breadcrumb__list", ...x2, __css: { display: "flex", alignItems: "center", ...o2.list }, children: j }) }) });
  });
  u.displayName = "Breadcrumb", e.s(["f", 0, u], 109718);
  var p = e.i(616726);
  let f = (0, o.f)(function(e2, t2) {
    let { isCurrentPage: r2, as: n2, className: a2, href: o2, ...c2 } = e2, u2 = l(), p2 = { ref: t2, as: n2, className: (0, s.f)("chakra-breadcrumb__link", a2), ...c2 };
    return r2 ? (0, i.jsx)(d.f.span, { "aria-current": "page", __css: u2.link, ...p2 }) : (0, i.jsx)(d.f.a, { __css: u2.link, href: o2, ...p2 });
  });
  f.displayName = "BreadcrumbLink", e.s(["f", 0, f], 126724);
  let h = (0, o.f)(function(e2, t2) {
    let { spacing: r2, ...s2 } = e2, n2 = l(), a2 = (0, p.h)({ mx: r2, ...n2.separator });
    return (0, i.jsx)(d.f.span, { ref: t2, role: "presentation", ...s2, __css: a2 });
  });
  h.displayName = "BreadcrumbSeparator";
  let x = (0, o.f)(function(e2, t2) {
    let { isCurrentPage: a2, separator: o2, isLastChild: c2, spacing: u2, children: x2, className: m, ...g } = e2, b = (0, r.f)(x2).map((e3) => e3.type === f ? (0, n.cloneElement)(e3, { isCurrentPage: a2 }) : e3.type === h ? (0, n.cloneElement)(e3, { spacing: u2, children: e3.props.children || o2 }) : e3), j = l(), v = (0, p.h)({ display: "inline-flex", alignItems: "center", ...j.item }), y = (0, s.f)("chakra-breadcrumb__list-item", m);
    return (0, i.jsxs)(d.f.li, { ref: t2, className: y, ...g, __css: v, children: [b, !c2 && (0, i.jsx)(h, { spacing: u2, children: o2 })] });
  });
  x.displayName = "BreadcrumbItem", e.s(["f", 0, x], 742203);
}, 190077, (e) => {
  "use strict";
  let i, t = "u" > typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto), r = new Uint8Array(16), s = [];
  for (let e2 = 0; e2 < 256; ++e2) s.push((e2 + 256).toString(16).slice(1));
  e.s(["f", 0, function(e2, n, a) {
    if (t && !n && !e2) return t();
    let l = (e2 = e2 || {}).random ?? e2.rng?.() ?? (function() {
      if (!i) {
        if ("u" < typeof crypto || !crypto.getRandomValues) throw Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
        i = crypto.getRandomValues.bind(crypto);
      }
      return i(r);
    })();
    if (l.length < 16) throw Error("Random bytes length must be >= 16");
    if (l[6] = 15 & l[6] | 64, l[8] = 63 & l[8] | 128, n) {
      if ((a = a || 0) < 0 || a + 16 > n.length) throw RangeError(`UUID byte range ${a}:${a + 15} is out of buffer bounds`);
      for (let e3 = 0; e3 < 16; ++e3) n[a + e3] = l[e3];
      return n;
    }
    return (function(e3, i2 = 0) {
      return (s[e3[i2 + 0]] + s[e3[i2 + 1]] + s[e3[i2 + 2]] + s[e3[i2 + 3]] + "-" + s[e3[i2 + 4]] + s[e3[i2 + 5]] + "-" + s[e3[i2 + 6]] + s[e3[i2 + 7]] + "-" + s[e3[i2 + 8]] + s[e3[i2 + 9]] + "-" + s[e3[i2 + 10]] + s[e3[i2 + 11]] + s[e3[i2 + 12]] + s[e3[i2 + 13]] + s[e3[i2 + 14]] + s[e3[i2 + 15]]).toLowerCase();
    })(l);
  }], 190077);
}, 849959, 411977, 228409, 511951, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(794229), r = e.i(408500), s = e.i(713225), n = e.i(18296), a = e.i(865799), l = e.i(428683), o = e.i(555145), c = e.i(864860), d = e.i(147349), u = e.i(887527), p = e.i(809701), f = e.i(892194), h = e.i(879913), x = e.i(530521), m = e.i(654656), g = e.i(524473), b = e.i(541075);
  e.i(709366);
  var j = e.i(230565);
  e.i(574930);
  var v = e.i(358756), y = e.i(358280), _ = e.i(408122), w = e.i(191788), O = e.i(856901), S = e.i(527799), A = e.i(721145), k = e.i(208969), C = e.i(139286);
  e.s(["f", () => C.F], 411977);
  var C = C, R = C, T = e.i(37519);
  e.i(323641);
  var P = e.i(829789);
  let E = (e2) => {
    if (e2.name !== P.f.Bash) return { emphasis: e2.name };
    let i2 = (0, R.s)(e2);
    if (null !== i2 && (0, T.f)(i2.tool)) {
      let t3 = (0, C.F)(e2, i2.tool.bin);
      if (null !== t3) {
        let e3 = [t3.bin, t3.command].filter((e4) => e4.length > 0).join(" ");
        return { pill: P.f.Bash, ...e3.length > 0 ? { emphasis: e3 } : {} };
      }
    }
    let t2 = ((e3) => {
      if ("string" != typeof e3) return;
      let i3 = e3.trim().split(/\s+/)[0];
      return void 0 !== i3 && i3.length > 0 ? i3 : void 0;
    })((0, k.f)(e2).command);
    return { pill: P.f.Bash, ...void 0 !== t2 ? { emphasis: t2 } : {} };
  };
  e.s(["f", 0, E], 228409);
  var I = e.i(24951);
  let z = ({ children: e2 }) => {
    let t2 = (0, f.W)((0, I.u)("warm2"), "gray.500");
    return (0, i.jsx)(u.f, { fontSize: "10px", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "0.05em", color: t2, mb: 0.5, children: e2 });
  }, F = ({ label: e2, text: t2, nowrap: r2 = false }) => {
    let s2 = (0, f.W)((0, I.u)("warm2"), "gray.500"), n2 = (0, f.W)((0, I.u)("canvas2"), "elevation.2"), a2 = t2.length > 5e4, o2 = a2 ? t2.slice(0, 5e4) : t2, c2 = (0, w.useRef)(null), [d2, p2] = (0, w.useState)({ x: false, y: false });
    return (0, w.useEffect)(() => {
      let e3 = c2.current;
      if (!e3) return;
      let i2 = () => {
        let i3 = e3.scrollWidth > e3.clientWidth, t4 = e3.scrollHeight > e3.clientHeight;
        p2((e4) => e4.x === i3 && e4.y === t4 ? e4 : { x: i3, y: t4 });
      };
      if (i2(), "u" < typeof ResizeObserver) return;
      let t3 = new ResizeObserver(i2);
      return t3.observe(e3), () => t3.disconnect();
    }, [t2]), (0, i.jsxs)(l.f, { children: [(0, i.jsx)(z, { children: e2 }), (0, i.jsxs)(l.f, { ref: c2, p: 2, bg: n2, borderRadius: "md", fontSize: "xs", fontFamily: "mono", whiteSpace: r2 ? "pre" : "pre-wrap", maxH: "360px", overflowY: "auto", overflowX: r2 ? "auto" : void 0, sx: { overscrollBehaviorY: d2.y ? "contain" : "auto", overscrollBehaviorX: d2.x ? "contain" : "auto" }, children: [o2, a2 && (0, i.jsx)(u.f, { as: "span", color: s2, children: `
\u2026 truncated (${t2.length.toLocaleString()} chars total)` })] })] });
  };
  var N = e.i(862462), M = C;
  let W = /* @__PURE__ */ new Set(["SKILL.md", "README.md", "index.ts", "index.tsx", "index.js", "__init__.py"]);
  function $(e2) {
    if (!e2) return e2;
    let i2 = e2.replace(/\/+$/, "").split("/"), t2 = i2[i2.length - 1] || e2;
    return W.has(t2) && i2.length >= 2 ? `${i2[i2.length - 2]}/${t2}` : t2;
  }
  function U(...e2) {
    for (let i2 of e2) if ("string" == typeof i2 && i2.length > 0) return i2;
    return "";
  }
  var D = e.i(217128), L = e.i(752190), B = e.i(142981), G = e.i(963185), X = e.i(200685), H = e.i(163007);
  let K = "orange.600", q = { unclaimed: void 0, started: "blue.500", startedAndEnded: "purple.500", ended: "pink.500", correlated: "green.500" }, Q = ({ disposition: e2 }) => (0, i.jsx)(o.f, { spacing: 1, flexShrink: 0, children: ((e3) => {
    if ("unclaimed" === e3.kind) return [{ kind: "unclaimed", icon: g._j, label: _.X._({ id: "PADygT" }) }];
    let i2 = e3.activityType;
    if ("started" === e3.kind) return e3.ended ? [{ kind: "startedAndEnded", icon: g.op, label: _.X._({ id: "ay_Hm8", values: { activityType: i2 } }) }] : [{ kind: "started", icon: g.$E, label: _.X._({ id: "9Ic_CF", values: { activityType: i2 } }) }];
    let t2 = { kind: "correlated", icon: g.dl, label: _.X._({ id: "bRYiR-", values: { activityType: i2 } }) };
    return e3.ended ? [t2, { kind: "ended", icon: g.qw, label: _.X._({ id: "hBEQap", values: { activityType: i2 } }) }] : [t2];
  })(e2).map((e3) => (0, i.jsx)(p.f, { label: e3.label, openDelay: 300, children: (0, i.jsx)(l.f, { display: "inline-flex", color: q[e3.kind], "aria-label": e3.label, "data-testid": `debug-tool-call-disposition-${e3.kind}`, children: (0, i.jsx)(b.f, { icon: e3.icon, fontSize: "11px" }) }) }, e3.kind)) }), Y = ({ isExpanded: e2 }) => {
    let t2 = (0, h.f)();
    return (0, i.jsx)(l.f, { flexShrink: 0, fontSize: "12px", color: (0, I.u)("warm2"), transition: (0, L.a)(t2), transform: e2 ? "rotate(180deg)" : "rotate(0deg)", children: (0, i.jsx)(b.f, { icon: g.dH }) });
  }, J = ({ entry: e2 }) => (0, i.jsx)(s.f, { border: "none", bg: "transparent", "data-testid": "debug-thinking-row", children: ({ isExpanded: t2 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(r.f, { px: "6px", mx: "-6px", w: "calc(100% + 12px)", h: `${B.j}px`, borderRadius: `${B.o}px`, fontSize: "13px", bg: "transparent", color: (0, I.u)("warm"), _hover: { bg: "transparent", color: (0, I.u)("ink") }, _expanded: { bg: "transparent" }, children: (0, i.jsxs)(o.f, { spacing: 2, w: "100%", minW: 0, align: "center", children: [(0, i.jsx)(l.f, { w: "12px", h: "12px", flex: "none", display: "grid", children: (0, i.jsx)(b.f, { icon: g.G9, fontSize: "12px" }) }), e2.streaming ? (0, i.jsx)(S.f, { as: "span", showLoadingIcon: false, fontFamily: "mono", fontSize: "12px", children: (0, i.jsx)(y.O, { id: "dIrFiA" }) }) : (0, i.jsx)(u.f, { as: "span", fontFamily: "mono", fontWeight: "medium", fontSize: "12px", children: (0, i.jsx)(y.O, { id: "dIrFiA" }) }), (0, i.jsx)(c.f, {}), (0, i.jsx)(Y, { isExpanded: t2 })] }) }), (0, i.jsx)(n.f, { px: 0, pt: 0, pb: 2, children: (0, i.jsx)(l.f, { ms: 6, fontSize: "sm", children: (0, i.jsx)(A.f, { content: e2.thinking }) }) })] }) }), V = ({ call: e2 }) => {
    var t2;
    let h2, { raw: x2, result: y2, disposition: O2 } = e2, { pill: S2, emphasis: A2 } = E(x2), k2 = (0, v.f)(x2.arguments), { detail: C2 } = (function(e3, i2) {
      let t3 = (0, M.P)(i2);
      switch (e3) {
        case "bash": {
          let e4 = "string" == typeof t3.command ? t3.command.slice(0, 80) : "";
          return { icon: g.xN, label: "Bash", detail: e4 || void 0 };
        }
        case "read": {
          let e4 = U(t3.file_path, t3.path), i3 = "number" == typeof t3.offset ? `:${t3.offset}${"number" == typeof t3.limit ? `-${t3.offset + t3.limit}` : ""}` : "";
          return { icon: g.rq, label: "Read", detail: e4 ? `${$(e4)}${i3}` : void 0 };
        }
        case "edit": {
          let e4 = U(t3.file_path, t3.path);
          return { icon: g.cm, label: "Edited", detail: e4 ? $(e4) : void 0 };
        }
        case "write": {
          let e4 = U(t3.file_path, t3.path);
          return { icon: g.qt, label: "Wrote", detail: e4 ? $(e4) : void 0 };
        }
        case "grep": {
          let e4 = t3.pattern;
          return { icon: g.CL, label: "Grep", detail: e4 ? String(e4) : void 0 };
        }
        case "find":
        case "ls": {
          let i3 = U(t3.path);
          return { icon: g.jG, label: "ls" === e3 ? "List" : "Find", detail: i3 ? (function(e4) {
            if (!e4) return e4;
            let i4 = e4.replace(/\/+$/, "").split("/");
            return i4[i4.length - 1] || e4;
          })(i3) : void 0 };
        }
        case "search_help_center":
          return { icon: g.CL, label: _.X._({ id: "K3jNeK" }), detail: U(t3.query)?.slice(0, 80) };
        case "icon_search":
        case "web_search": {
          let i3 = U(t3.query);
          return { icon: g.CL, label: "icon_search" === e3 ? "Search icons" : "Search", detail: i3 ? i3.slice(0, 80) : void 0 };
        }
        case "media_download": {
          let e4 = Array.isArray(t3.refs) ? t3.refs.length : 0;
          return { icon: g.zP, label: "Download library images", detail: e4 ? `${e4} image${1 === e4 ? "" : "s"}` : void 0 };
        }
        case "web_download": {
          let e4 = U(t3.url);
          return { icon: g.zP, label: "Download", detail: e4 ? e4.slice(0, 60) : void 0 };
        }
        case "show_file": {
          let e4 = U(t3.path, t3.file_path);
          return { icon: g.E2, label: "Show", detail: e4 ? $(e4) : void 0 };
        }
        case "render_card": {
          let e4 = U(t3.path, t3.file_path), i3 = t3.card ? ` ${String(t3.card)}` : "";
          return { icon: g.t$, label: "Render", detail: e4 ? `${$(e4)}${i3}` : void 0 };
        }
        case "render_html": {
          let e4 = U(t3.path), i3 = U(t3.sizing);
          return { icon: g.t$, label: "Render HTML", detail: e4 ? `${$(e4)}${i3 ? ` (${i3})` : ""}` : void 0 };
        }
        case "close_file": {
          let e4 = U(t3.path, t3.file_path);
          return { icon: g.gP, label: "Close", detail: e4 ? $(e4) : void 0 };
        }
        case "todo": {
          let e4 = Array.isArray(t3.todos) ? t3.todos : [], i3 = e4.filter((e5) => e5?.status === "completed").length;
          return { icon: g.u5, label: "Todo", detail: e4.length > 0 ? `${i3}/${e4.length}` : void 0 };
        }
        case "subagent": {
          let e4 = Array.isArray(t3.skills) ? t3.skills.join(", ") : void 0;
          return { icon: g.Qj, label: "Subagent", detail: e4 };
        }
        case "create_gamma":
          return { icon: g.qt, label: "Published the gamma" };
        default:
          return { icon: g.I_, label: e3 };
      }
    })(x2.name, x2.arguments), R2 = y2?.isError ?? false, T2 = void 0 === y2, P2 = y2 ? (0, j.f)(y2.content) : "", z2 = (t2 = x2.arguments, Object.keys(h2 = (0, M.P)(t2)).length > 0 ? JSON.stringify(h2, null, 2) : "string" == typeof t2 && t2.trim().length > 0 ? t2 : ""), N2 = (0, f.W)("red.500", "red.400"), W2 = (0, I.u)("warm2"), L2 = A2 ?? x2.name, G2 = (0, w.useRef)(null), X2 = (0, D.f)(G2, void 0 === k2 ? L2 : `${L2} \xB7 ${k2}`, void 0 !== k2);
    return (0, i.jsx)(s.f, { border: "none", bg: "transparent", "data-testid": "debug-tool-call-row", children: ({ isExpanded: t3 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(r.f, { px: "6px", mx: "-6px", w: "calc(100% + 12px)", h: `${B.j}px`, borderRadius: `${B.o}px`, fontSize: "13px", bg: "transparent", color: R2 ? N2 : (0, I.u)("warm"), _hover: { bg: "transparent", color: R2 ? N2 : (0, I.u)("ink") }, _expanded: { bg: "transparent" }, children: (0, i.jsxs)(o.f, { spacing: 2, w: "100%", minW: 0, align: "center", children: [(0, i.jsx)(l.f, { w: "12px", h: "12px", flex: "none", display: "grid", children: (0, i.jsx)(b.f, { icon: R2 ? g.nA : g.I_, fontSize: "12px" }) }), void 0 !== S2 && (0, i.jsx)(a.f, { bg: "black", color: "white", fontSize: "8px", children: S2 }), (0, i.jsx)(p.f, { label: k2, isDisabled: void 0 === k2 || !X2, openDelay: 500, children: (0, i.jsx)(l.f, { minW: 0, flexShrink: 1, display: "grid", children: (0, i.jsx)(l.f, { ref: G2, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", children: (0, i.jsxs)(u.f, { as: "span", fontSize: "12px", children: [(0, i.jsx)(u.f, { as: "span", fontFamily: "mono", fontWeight: "medium", children: L2 }), void 0 !== k2 && (0, i.jsx)(u.f, { ps: "4px", as: "span", fontStyle: "italic", fontSize: "10px", children: k2 })] }) }) }) }), (0, i.jsx)(c.f, {}), (0, i.jsxs)(o.f, { spacing: 2, flexShrink: 0, color: W2, children: [T2 && (0, i.jsx)(d.f, { size: "xs" }), (0, i.jsx)(H.f, { startedAt: e2.startedAt, endedAt: y2?.timestamp }), (0, i.jsx)(Q, { disposition: O2 }), (0, i.jsx)(Y, { isExpanded: t3 })] })] }) }), (0, i.jsx)(n.f, { px: 0, pt: 0, pb: 2, children: (0, i.jsxs)(m.f, { align: "stretch", spacing: 1, ms: 6, children: [void 0 !== C2 && (0, i.jsx)(u.f, { color: W2, fontFamily: "mono", fontSize: "12px", whiteSpace: "pre", overflowX: "auto", pb: 1.5, children: C2 }), (0, i.jsx)(F, { label: "input", text: z2, nowrap: true }), P2 && (0, i.jsx)(F, { label: R2 ? _.X._({ id: "cs-QV-" }) : _.X._({ id: "vcXzXX" }), text: P2 })] }) })] }) });
  }, Z = (0, w.memo)(function({ part: e2, connectsToNext: r2 = false, connectsToNarration: s2 = false }) {
    let n2 = (0, X.f)({ live: false, keepOpen: false, toggleable: true }), a2 = (0, h.f)(), c2 = (0, x.s)("colors", B.E), d2 = e2.entries.filter((e3) => "tool" === e3.kind).length, p2 = e2.entries.filter((e3) => "thinking" === e3.kind).length, f2 = ((e3) => {
      let i2, t2, r3 = false;
      for (let s3 of e3) {
        if ("tool" !== s3.kind) continue;
        let e4 = s3.call.startedAt;
        void 0 !== e4 && (i2 = void 0 === i2 ? e4 : Math.min(i2, e4));
        let n3 = s3.call.result?.timestamp;
        if (void 0 === n3) {
          r3 = true;
          continue;
        }
        t2 = void 0 === t2 ? n3 : Math.max(t2, n3);
      }
      return { startedAt: i2, endedAt: r3 ? void 0 : t2 };
    })(e2.entries);
    return (0, i.jsx)(l.f, { "data-testid": "debug-tool-call-group", px: N.C, my: 1, children: (0, i.jsxs)(l.f, { className: "chakra-dont-set-collapse", position: "relative", overflow: "visible", _before: (0, G.d)({ connectsToNext: r2, connectsToNarration: s2, open: n2.open }), children: [(0, i.jsxs)(o.f, { as: "button", "data-testid": "debug-tool-call-group-header", onClick: n2.toggle, spacing: 2, w: "calc(100% + 12px)", align: "center", h: `${B.j}px`, borderRadius: `${B.o}px`, position: "relative", fontSize: "13px", mx: "-6px", px: "6px", color: K, cursor: "pointer", sx: { "&:focus-visible": { outline: "none", boxShadow: `0 0 0 2px ${c2}` } }, children: [(0, i.jsx)(l.f, { w: "12px", h: "12px", flex: "none", display: "grid", children: (0, i.jsx)(b.f, { icon: g.I_, fontSize: "12px" }) }), (0, i.jsxs)(o.f, { spacing: 1, minW: 0, align: "center", children: [(0, i.jsxs)(u.f, { as: "span", fontWeight: "medium", fontSize: "13px", isTruncated: true, children: [d2 > 0 && (0, i.jsx)(y.O, { id: "8C1NnQ", values: { toolCount: d2 } }), d2 > 0 && p2 > 0 && ", ", p2 > 0 && (0, i.jsx)(y.O, { id: "rgyZof", values: { thinkingCount: p2 } })] }), (0, i.jsx)(l.f, { w: "12px", h: "12px", flex: "none", display: "grid", children: (0, i.jsx)(O.f, {}) })] }), (0, i.jsx)(H.f, { startedAt: f2.startedAt, endedAt: f2.endedAt }), (0, i.jsx)(l.f, { flexShrink: 0, ms: "auto", fontSize: "12px", transition: (0, L.a)(a2), transform: n2.open ? "rotate(180deg)" : "rotate(0deg)", children: (0, i.jsx)(b.f, { icon: g.dH }) })] }), n2.open && (0, i.jsx)(t.f, { allowMultiple: true, ps: 5, bg: "transparent", children: e2.entries.map((e3) => "thinking" === e3.kind ? (0, i.jsx)(J, { entry: e3 }, e3.id) : (0, i.jsx)(V, { call: e3.call }, e3.call.raw.id)) })] }) });
  });
  e.s(["n", 0, K, "M", 0, Z], 849959);
  var ee = e.i(367792), ei = e.i(339507);
  e.s(["f", 0, (e2, i2) => (0, ei.F)(`${ee.S.AI_API_HOST}/ai/decisions`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(e2), signal: i2 }, { maxRetries: 0 })], 511951);
}, 919125, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(818315);
  e.i(828525);
  var r = e.i(896620), s = e.i(408122), n = e.i(859576), a = e.i(103104);
  e.s(["f", 0, ({ source: e2 }) => "slack" === e2 ? (0, i.jsx)(r.f, { label: s.X._({ id: "92KKeH", values: { SLACK_PROPER_NOUN: a.WK } }), children: (0, i.jsx)(t.f, { src: n.f.src, alt: s.X._({ id: "hpiMEu", values: { SLACK_PROPER_NOUN: a.WK } }), boxSize: 3.5, flexShrink: 0, position: "relative", zIndex: 1 }) }) : null]);
}, 754796, 600688, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(969641), s = e.i(613616), n = e.i(676828), a = e.i(555145), l = e.i(147349), o = e.i(918228), c = e.i(887527), d = e.i(892194), u = e.i(524473), p = e.i(541075), f = e.i(358280), h = e.i(408122), x = e.i(191788), m = e.i(601583);
  let g = (e2) => Date.now() - e2 < 6e4 ? h.X._({ id: "xOTzt5" }) : (0, m.$)(new Date(e2));
  e.s(["f", 0, g], 600688);
  var b = e.i(997854);
  e.s(["f", 0, ({ showHeader: e2 = true, emptyState: m2, flushContent: j = false, onDeleted: v }) => {
    let { chats: y, loading: _, error: w } = (0, b.G)(), { unarchiveChat: O, deleteChat: S } = (0, b.Q)(), [A, k] = (0, x.useState)(null), C = (0, d.W)("gray.500", "gray.400"), R = (0, d.W)("gray.100", "whiteAlpha.100"), T = (0, d.W)("gray.200", "whiteAlpha.200"), P = async (e3, i2, t2) => {
      k(e3);
      try {
        await i2(e3), t2?.();
      } catch {
      } finally {
        k(null);
      }
    };
    return (0, i.jsxs)(s.f, { direction: "column", h: "100%", children: [e2 && (0, i.jsx)(t.f, { px: 6, py: 4, borderBottomWidth: "1px", borderColor: T, children: (0, i.jsx)(n.f, { size: "md", children: (0, i.jsx)(f.O, { id: "s0Eafh" }) }) }), (0, i.jsx)(t.f, { flex: 1, minH: 0, overflowY: "auto", px: 6 * !j, py: 4 * !j, children: w ? (0, i.jsx)(c.f, { color: C, fontSize: "sm", children: (0, i.jsx)(f.O, { id: "ouI1qL" }) }) : _ ? (0, i.jsx)(s.f, { justify: "center", py: 10, children: (0, i.jsx)(l.f, { color: "purple.500" }) }) : 0 === y.length ? m2 ?? (0, i.jsx)(s.f, { justify: "center", py: 10, children: (0, i.jsx)(c.f, { color: C, fontSize: "sm", children: (0, i.jsx)(f.O, { id: "1l1V5w" }) }) }) : (0, i.jsx)(o.f, { spacing: 1, children: y.map((e3) => (0, i.jsxs)(a.f, { justify: "space-between", spacing: 3, px: 3, py: 2, borderRadius: "md", _hover: { bg: R }, children: [(0, i.jsxs)(t.f, { minW: 0, children: [(0, i.jsx)(c.f, { fontSize: "sm", noOfLines: 1, children: e3.title || h.X._({ id: "Ds-arr" }) }), (0, i.jsx)(c.f, { fontSize: "xs", color: C, children: g(e3.lastActivity) })] }), (0, i.jsxs)(a.f, { spacing: 1, flexShrink: 0, children: [(0, i.jsx)(r.f, { size: "xs", variant: "ghost", leftIcon: (0, i.jsx)(p.f, { icon: u.nU }), isLoading: A === e3.id, onClick: () => {
      P(e3.id, O);
    }, children: (0, i.jsx)(f.O, { id: "yKu_3Y" }) }), (0, i.jsx)(r.f, { size: "xs", variant: "ghost", colorScheme: "red", leftIcon: (0, i.jsx)(p.f, { icon: u.LT }), isDisabled: A === e3.id, onClick: () => {
      var i2;
      P(i2 = e3.id, S, () => v?.(i2));
    }, children: (0, i.jsx)(f.O, { id: "cnGeoo" }) })] })] }, e3.id)) }) })] });
  }], 754796);
}, 573919, 196256, (e) => {
  "use strict";
  var i = e.i(203828), t = e.i(191788);
  e.i(734710);
  var r = e.i(78387), s = e.i(468738);
  e.s(["f", 0, ({ isPromptEmpty: e2, setPrompt: n2, generatorVersion: a2 }) => {
    let l2 = (0, s.T)(), o2 = (0, i.useRouter)(), c2 = (0, t.useRef)(false), [d2, u2] = (0, t.useState)(false), p2 = o2.query.prompt, f2 = Array.isArray(p2) ? p2.find((e3) => "string" == typeof e3) : p2;
    return (0, t.useEffect)(() => {
      o2.isReady && !c2.current && (c2.current = true, "string" == typeof f2 && e2 && (n2(f2), l2?.track(r.o.AI_DOC_CREATION_PROMPT_AUTOPOPULATED, a2 ? { generatorVersion: a2 } : {})), u2(true));
    }, [l2, e2, a2, f2, o2.isReady, n2]), d2;
  }], 573919);
  var n = e.i(391398), a = e.i(969641), l = e.i(335799), o = e.i(306841), c = e.i(470020), d = e.i(45646), u = e.i(882255), p = e.i(935020), f = e.i(918228), h = e.i(887527), x = e.i(550530), m = e.i(406112), g = e.i(358280), b = e.i(408122), j = e.i(277051), v = e.i(7301), y = e.i(83002), _ = e.i(792565);
  let w = c.f;
  e.s(["y", 0, ({ isOpen: e2, onClose: i2, onSkip: r2, onSubmit: s2, reasons: c2, title: m2, ariaLabel: j2, reasonsAriaLabel: _2, placement: w2 = "top", children: O }) => {
    let [S, A] = (0, t.useState)(""), [k, C] = (0, t.useState)(/* @__PURE__ */ new Set()), R = k.size > 0 || "" !== S.trim();
    return (0, n.jsxs)(o.f, { isOpen: e2, onClose: i2, placement: w2, closeOnBlur: true, isLazy: true, children: [O, (0, n.jsx)(p.f, { children: (0, n.jsxs)(u.f, { borderRadius: "lg", borderWidth: "1px", borderColor: "gray.200", shadow: "xl", p: 3, color: "gray.800", "aria-label": j2 ?? b.X._({ id: "9DJQF7" }), children: [(0, n.jsx)(d.f, {}), (0, n.jsxs)(f.f, { alignItems: "flex-end", children: [(0, n.jsx)(h.f, { alignSelf: "flex-start", fontSize: "sm", color: "gray.500", children: m2 ?? (0, n.jsx)(g.O, { id: "IocskC" }) }), (0, n.jsx)(x.b, { role: "group", "aria-label": _2 ?? b.X._({ id: "Tiefyn" }), children: c2.map((e3) => (0, n.jsx)(x.Z, { children: (0, n.jsx)(y.E, { label: e3.label, isSelected: k.has(e3.key), onClick: () => {
      var i3;
      return i3 = e3.key, void C((e4) => {
        let t2 = new Set(e4);
        return t2.has(i3) ? t2.delete(i3) : t2.add(i3), t2;
      });
    } }) }, e3.key)) }), (0, n.jsx)(v.f, { initialHeight: "4em", value: S, onChange: (e3) => A(e3.target.value), fontSize: "sm", "aria-label": b.X._({ id: "NKhOeU" }), placeholder: b.X._({ id: "NKhOeU" }), p: 1, px: 2, borderRadius: "0" }), (0, n.jsxs)(l.f, { size: "sm", children: [(0, n.jsx)(a.f, { variant: "ghost", onClick: r2, children: (0, n.jsx)(g.O, { id: "6Uau97" }) }), (0, n.jsx)(a.f, { variant: "solid", isDisabled: !R, onClick: () => s2(Array.from(k), S), children: (0, n.jsx)(g.O, { id: "1m41_U" }) })] })] })] }) })] });
  }, "z", 0, w, "u", 0, ({ storageKey: e2, onFallback: i2, onSubmit: t2 }) => {
    let { isOpen: r2, onOpen: s2, onClose: n2 } = (0, m.f)(), [a2, l2] = (0, _.j)(e2, false), o2 = () => {
      l2(true), n2(), i2();
    };
    return { isOpen: r2, onClose: n2, hasResponded: a2, openSurvey: s2, skip: o2, submit: (e3, i3) => {
      try {
        t2(e3, j.default.sanitize(i3));
      } finally {
        o2();
      }
    } };
  }], 196256);
}, 945316, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(98926), r = e.i(382167), s = e.i(887527), n = e.i(620020), a = e.i(358280), l = e.i(191788);
  e.i(185340);
  var o = e.i(727961), c = e.i(604486), d = e.i(151612), u = e.i(103104);
  e.i(615835);
  var p = e.i(25747);
  e.s(["f", 0, () => {
    let { user: e2 } = (0, p.G)(), f = (0, n.f)(), h = (0, t.f)(), x = (0, l.useCallback)(() => {
      h.refetchQueries({ include: ["GetFiles", "GetFolderFiles"] });
    }, [h]), [m] = (0, o._2)(), [g, { loading: b }] = (0, o.AL)(), [j] = (0, o.JA)(), [v] = (0, o.Qe)(), [y] = (0, o.Lj)(), [_] = (0, o.km)(), [w] = (0, o.MR)(), [O] = (0, o.Jr)(), S = (0, l.useCallback)((i2, t2) => () => {
      if (!e2 || !t2) return;
      let r2 = { input: { fileId: t2.id, userId: e2.id, favorited: i2 } }, s2 = (0, d.f)(t2, r2.input.favorited);
      return null !== i2 ? w({ variables: { id: t2.id }, update: (e3, { data: i3 }) => {
        e3.writeFragment({ id: `File:${t2.id}`, fragment: o.vC, data: { fileUser: i3?.favoriteFile } });
      }, optimisticResponse: s2 ? { favoriteFile: s2 } : void 0 }) : O({ variables: { id: t2.id }, update: (e3, { data: i3 }) => {
        e3.writeFragment({ id: `File:${t2.id}`, fragment: o.vC, data: { fileUser: i3?.unfavoriteFile } }), (0, c.o)(e3, [t2.id], { matches: c.I.favorited });
      }, optimisticResponse: s2 ? { unfavoriteFile: s2 } : void 0 });
    }, [w, O, e2]), A = (0, l.useCallback)((e3, t2) => {
      let r2 = { id: e3 };
      v({ variables: r2, optimisticResponse: { unarchiveFile: { ...r2, archived: false, __typename: "File" } }, update: (i2) => {
        (0, c.o)(i2, [e3], { matches: c.I.trashed }), t2 && (0, c.T)(i2, t2.positions);
      } }).then(() => {
        f({ title: (0, i.jsx)(a.O, { id: "nRyNMz" }), status: "success", duration: 1e4, position: "top" });
      });
    }, [v, f]), k = (0, l.useCallback)((e3) => {
      let t2 = { id: e3 }, n2 = (0, c._)(h.cache, [e3]);
      m({ variables: t2, optimisticResponse: { archiveFile: { ...t2, archived: true, __typename: "File" } }, update: (i2) => {
        (0, c.o)(i2, [e3], { matches: c.I.active });
      } }).then(() => {
        f({ title: (0, i.jsxs)(s.f, { children: [(0, i.jsx)(a.O, { id: "i3Wq9L", values: { GAMMA_ARTIFACT_PROPER_NOUN: u.rS } }), " ", (0, i.jsx)(r.f, { textDecoration: "underline", onClick: () => A(e3, { positions: n2 }), children: (0, i.jsx)(a.O, { id: "9uI_rE" }) })] }), status: "success", duration: 3e3, position: "top", isClosable: true });
      });
    }, [m, h, A, f]), C = (0, l.useCallback)(async (e3, t2) => {
      try {
        await _({ variables: { ids: e3 }, update: (i2) => {
          (0, c.o)(i2, e3, { matches: c.I.trashed }), t2 && (0, c.T)(i2, t2.positions);
        } });
      } catch {
        return x(), f({ title: (0, i.jsx)(a.O, { id: "SlfejT" }), description: (0, i.jsx)(a.O, { id: "fWsBTs" }), status: "error", duration: 3e3, position: "top", isClosable: true }), false;
      }
      return f({ title: (0, i.jsx)(a.O, { id: "0UwVH1", values: { 0: e3.length, GAMMA_ARTIFACT_PROPER_NOUN: u.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: u.H0 } }), status: "success", duration: 3e3, position: "top" }), true;
    }, [_, x, f]), R = (0, l.useCallback)(async (e3) => {
      let t2 = (0, c._)(h.cache, e3);
      try {
        await y({ variables: { ids: e3 }, update: (i2) => {
          (0, c.o)(i2, e3, { matches: c.I.active });
        } });
      } catch {
        return x(), f({ title: (0, i.jsx)(a.O, { id: "SlfejT" }), description: (0, i.jsx)(a.O, { id: "fWsBTs" }), status: "error", duration: 3e3, position: "top", isClosable: true }), false;
      }
      let n2 = f({ title: (0, i.jsxs)(s.f, { children: [(0, i.jsx)(a.O, { id: "D8GtuK", values: { 0: e3.length, GAMMA_ARTIFACT_PROPER_NOUN: u.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: u.H0 } }), " ", (0, i.jsx)(r.f, { textDecoration: "underline", onClick: () => {
        f.close(n2), C(e3, { positions: t2 });
      }, children: (0, i.jsx)(a.O, { id: "9uI_rE" }) })] }), status: "success", duration: 5e3, position: "top", isClosable: true });
      return true;
    }, [y, h, x, C, f]);
    return { favoriteFile: S, restoreFile: A, restoreFiles: C, trashFile: k, trashFiles: R, permanentlyDeleteFile: (0, l.useCallback)((e3) => g({ variables: { id: e3 }, update: (i2) => {
      i2.evict({ id: i2.identify({ __typename: "File", id: e3 }) }), i2.gc();
    }, optimisticResponse: { deleteFile: e3 } }).then(() => {
      f({ title: (0, i.jsx)(a.O, { id: "sOg7tZ", values: { GAMMA_ARTIFACT_PROPER_NOUN: u.rS } }), position: "top", status: "success", duration: 3e3 });
    }).catch(() => {
      f({ title: (0, i.jsx)(a.O, { id: "SlfejT" }), description: (0, i.jsx)(a.O, { id: "fWsBTs" }), status: "error", duration: 3e3, position: "top", isClosable: true });
    }), [g, f]), permanentlyDeleteFiles: (0, l.useCallback)(async (e3) => {
      try {
        await j({ variables: { ids: e3 }, update: (i2) => {
          e3.forEach((e4) => {
            i2.evict({ id: i2.identify({ __typename: "File", id: e4 }) });
          }), i2.gc();
        } });
      } catch {
        return x(), f({ title: (0, i.jsx)(a.O, { id: "SlfejT" }), description: (0, i.jsx)(a.O, { id: "fWsBTs" }), status: "error", duration: 3e3, position: "top", isClosable: true }), false;
      }
      return f({ title: (0, i.jsx)(a.O, { id: "ybMqT0", values: { 0: e3.length, GAMMA_ARTIFACT_PROPER_NOUN: u.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: u.H0 } }), status: "success", duration: 3e3, position: "top" }), true;
    }, [j, x, f]), isPermanentlyDeletingFile: b };
  }]);
}, 355650, (e) => {
  "use strict";
  e.s(["f", 0, { home: "/", pricing: "/pricing", help: "https://help.gamma.app", changeLog: "https://ideas.gamma.app/changelog", team: "https://team.gamma.app", terms: "/terms", terms_3_24_2023: "/terms/3-24-2023", termsArchive: "/terms/archive", privacy: "/privacy", cookieNotice: "/cookie-notice", login: "/signin", signup: "/signup", careers: "https://careers.gamma.app", acceptableUsePolicy: "/acceptable-use-policy", legal: "/legal", dpa: "/dpa", subprocessors: "/subprocessors", thirdPartyTerms: "/third-party-terms", integrations: "/integrations", aiPowerpoint: "/ai-powerpoint", aiPresentationMaker: "/ai-presentation-maker", aiPresentationGenerator: "/ai-presentation-generator", insights: "/insights", productsPresentations: "/products/presentations", productsWebsites: "/products/websites", productsSocialMedia: "/products/social-media", productsDocuments: "/products/documents", productsAPI: "/products/api", solutionsConsultants: "/solutions/consultants", solutionsMarketing: "/solutions/marketing", solutionsSales: "/solutions/sales", solutionsEducators: "/solutions/educators" }]);
}, 924426, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(191788), r = e.i(584710), s = e.i(812529), n = e.i(969641), a = e.i(335799), l = e.i(52307), o = e.i(387451), c = e.i(281107), d = e.i(279920), u = e.i(285256), p = e.i(676828), f = e.i(887527), h = e.i(654656), x = e.i(358280), m = e.i(103104), g = e.i(489537);
  let b = () => {
  }, j = ({ isOpen: e2, variant: r2, onOpenApp: s2, onStayOnWeb: j2 }) => {
    let v2 = ((e3) => {
      switch (e3) {
        case "gamma":
          return { title: (0, i.jsx)(x.O, { id: "9gRLmQ", values: { GAMMA_ARTIFACT_PROPER_NOUN: m.rS } }), body: (0, i.jsx)(x.O, { id: "Y8Dj2d" }) };
        case "home":
          return { title: (0, i.jsx)(x.O, { id: "bFs3Lt", values: { GAMMA_ARTIFACT_PROPER_NOUN: m.rS } }), body: (0, i.jsx)(x.O, { id: "gBAmqS" }) };
      }
    })(r2);
    return (0, t.useEffect)(() => e2 ? (0, g.Y)() : void 0, [e2]), (0, i.jsxs)(l.S, { placement: "bottom", isOpen: e2, onClose: b, closeOnOverlayClick: false, closeOnEsc: false, children: [(0, i.jsx)(u.f, {}), (0, i.jsx)(c.f, { borderTopRadius: "xl", "data-testid": "app-chooser-sheet", children: (0, i.jsx)(o.f, { px: 5, pt: 6, pb: 6, children: (0, i.jsxs)(h.f, { spacing: 5, align: "stretch", maxW: "30rem", mx: "auto", children: [(0, i.jsxs)(h.f, { spacing: 2, align: "start", children: [(0, i.jsx)(d.f, { p: 0, children: (0, i.jsx)(p.f, { size: "md", children: v2.title }) }), (0, i.jsx)(f.f, { fontSize: "sm", color: "gray.600", _dark: { color: "gray.300" }, children: v2.body })] }), (0, i.jsxs)(a.f, { spacing: 3, w: "100%", children: [(0, i.jsx)(n.f, { variant: "plain", size: "lg", flex: 1, onClick: j2, children: (0, i.jsx)(x.O, { id: "mD4mHk" }) }), (0, i.jsx)(n.f, { variant: "solid", size: "lg", flex: 1, onClick: s2, children: (0, i.jsx)(x.O, { id: "ZYJ_HV" }) })] })] }) }) })] });
  };
  var v = e.i(370768), y = e.i(961260), _ = e.i(813079), w = e.i(275316), O = e.i(102574), S = e.i(89699);
  let A = "gammaMobileWebToAppDismissals", k = "gammaMobileWebToAppShown", C = y.z.object({ count: _.z.number().int().nonnegative(), lastAt: _.z.number() }), R = { count: 0, lastAt: 0 }, T = () => {
    let e2 = S.m.getItem(A);
    if (!e2) return R;
    try {
      return C.safeParse(JSON.parse(e2)).data ?? R;
    } catch {
      return R;
    }
  }, P = () => {
    let { count: e2 } = T();
    S.m.setItem(A, JSON.stringify({ count: e2 + 1, lastAt: Date.now() }));
  }, E = () => {
    let e2;
    if (S.k.getItem(k)) return true;
    let { count: i2, lastAt: t2 } = T();
    if (i2 >= 2) return true;
    let r2 = (Number.isInteger(e2 = w.h.get("mobileWebToAppCooldownDays")) && e2 >= 1 ? e2 : O.B.mobileWebToAppCooldownDays) * 864e5;
    return i2 > 0 && Date.now() - t2 < r2;
  };
  var I = e.i(342929);
  let z = ({ surface: e2, guideKey: i2, location: r2, isDue: n2, isForced: a2, canOpen: l2 }) => {
    let { os: o2, track: c2, trackWouldShow: d2 } = (0, I.d)(), u2 = (0, I.I)("mobileWebToAppTest", e2, n2, d2), [p2, f2] = (0, t.useState)(false), [h2, x2] = (0, t.useState)(false), m2 = (0, t.useMemo)(() => ({ surface: e2, os: o2 }), [e2, o2]), { isVisible: g2 } = (0, s.f)({ guideKey: i2, location: r2, isLoading: false, isEligible: "ready" === u2.status && (!h2 || p2), metadata: m2, trackShownWhen: p2 }), b2 = (0, t.useRef)(false);
    (0, t.useEffect)(() => {
      if (!b2.current) {
        if (a2) {
          b2.current = true, f2(true);
          return;
        }
        if (g2 && (b2.current = true, x2(true), l2())) {
          if (S.k.setItem(k, "1"), "ready" === u2.status && "treatment" === u2.arm) return void f2(true);
          P();
        }
      }
    }, [g2, a2, u2, l2]);
    let j2 = (0, t.useCallback)((i3) => {
      f2(false), a2 || (c2(i3, e2, { location: r2 }), P());
    }, [a2, r2, e2, c2]);
    return { isOpen: p2, stayOnWeb: (0, t.useCallback)(() => j2("dismissed"), [j2]), openApp: (0, t.useCallback)(() => {
      j2("clicked"), window.location.href = (0, v.U)(o2, e2);
    }, [j2, o2, e2]) };
  };
  e.s(["j", 0, ({ isAgentBusy: e2, isWorkingOnGamma: s2, canOfferApp: n2 }) => {
    let { canPrompt: a2, preview: l2 } = (0, I.d)(), o2 = "sheet-gamma" === l2, c2 = (0, t.useRef)(false);
    e2 && s2 && (c2.current = true);
    let [d2, u2] = (0, t.useState)(false), [p2, f2] = (0, t.useState)(false), h2 = (0, t.useCallback)(() => !e2 && n2 && !document.activeElement?.closest('input, textarea, [contenteditable="true"]') && !E(), [e2, n2]);
    (0, t.useEffect)(() => {
      if (e2) return;
      if (o2) {
        let e3 = setTimeout(() => f2(true), 2e3);
        return () => clearTimeout(e3);
      }
      if (l2 || !a2 || !c2.current) return;
      let i2 = setTimeout(() => {
        c2.current = false, h2() && u2(true);
      }, 2e3);
      return () => clearTimeout(i2);
    }, [e2, a2, o2, l2, h2]);
    let { isOpen: x2, stayOnWeb: m2, openApp: g2 } = z({ surface: "gammaSheet", guideKey: r.M.mobile_web_to_app_gamma_sheet, location: r.j.main_ui_popup, isDue: d2, isForced: p2, canOpen: h2 });
    return (0, i.jsx)(j, { isOpen: x2, variant: "gamma", onOpenApp: g2, onStayOnWeb: m2 });
  }, "B", 0, ({ isTyping: e2 }) => {
    let { isReturningUser: s2, preview: n2 } = (0, I.d)(), [a2, l2] = (0, t.useState)(null), o2 = (0, t.useCallback)(() => !e2 && !E(), [e2]);
    (0, t.useEffect)(() => {
      null === a2 && s2 && !n2 && l2(o2());
    }, [a2, s2, n2, o2]);
    let { isOpen: c2, stayOnWeb: d2, openApp: u2 } = z({ surface: "homeSheet", guideKey: r.M.mobile_web_to_app_home_sheet, location: r.j.dashboard_modal, isDue: true === a2, isForced: "sheet-home" === n2, canOpen: o2 });
    return (0, i.jsx)(j, { isOpen: c2, variant: "home", onOpenApp: u2, onStayOnWeb: d2 });
  }], 924426);
}, 143397, (e) => {
  "use strict";
  var i = e.i(926990), t = e.i(191788);
  e.i(615835);
  var r = e.i(25747);
  e.s(["f", 0, () => {
    let { push: e2 } = (0, i.useRouter)(), { userStatus: s } = (0, r.G)();
    return (0, t.useEffect)(() => {
      "loggedOut" === s && e2(`/signin?redirect_to=${encodeURIComponent(window.location.href)}`);
    }, [s, e2]), s;
  }]);
}, 687268, (e) => {
  e.q("/_next/static/immutable/media/gamma5-welcome-hero.12wufwu7jsyz4.webp");
}, 797417, (e) => {
  e.q("/_next/static/immutable/media/blank-canvas-on-easel.0o9dx5w96rjrb.webp");
}, 784825, 61556, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(935020), r = e.i(17615), s = e.i(306841), n = e.i(891494), a = e.i(882255), l = e.i(50034), o = e.i(358003), c = e.i(18571), d = e.i(216912), u = e.i(244180), p = e.i(16120), f = e.i(571838), h = e.i(66657), x = e.i(95201), m = e.i(173899), g = e.i(172621), b = e.i(498817), j = e.i(198311), v = e.i(191788), y = e.i(783204);
  let _ = (e2) => {
    let i2 = /* @__PURE__ */ new Map();
    return () => {
      let t2 = w.getUA();
      return i2.has(t2) || i2.set(t2, e2()), i2.get(t2);
    };
  }, w = new y.default(), O = _(() => "Opera Mobi" === w.getBrowser().name && "Android" === w.getOS().name), S = _(() => "mobile" === w.getDevice().type || O()), A = w.getOS().name?.includes("Windows");
  var k = e.i(887527);
  let C = ({ shortcut: e2 }) => (0, i.jsx)(k.f, { display: "inline", as: "span", ms: 2, color: "gray.400", children: R(e2) }), R = (e2) => e2.replaceAll("Mod+", A ? "Ctrl+" : "\u2318+").replaceAll("Alt+", A ? "Alt+" : "Option+"), T = v.default.createContext(null);
  var P = e.i(406112), E = e.i(782652), I = e.i(966033), z = e.i(897325), F = e.i(467868), N = e.i(455902), M = e.i(981836);
  let W = { exit: { scale: 0.85, opacity: 0, transition: { opacity: { duration: 0.15, ease: "easeInOut" }, scale: { duration: 0.2, ease: "easeInOut" } } }, enter: { scale: 1, opacity: 1, transition: { opacity: { ease: "easeOut", duration: 0.2 }, scale: { duration: 0.2, ease: [0.175, 0.885, 0.4, 1.1] } } } }, $ = (0, o.f)(j.f.div), U = (0, d.f)((e2, d2) => {
    let j2, y2, _2 = (0, u.y)("Tooltip", e2), w2 = (0, h.f)(e2), O2 = (0, p.f)(), { children: A2, label: k2, shortcut: R2, shouldWrapChildren: U2, "aria-label": D, hasArrow: L, bg: B, portalProps: G, allowMobileTouch: X, isFocusable: H = true, ...K } = w2, q = S() && !X, Q = S() && X;
    B && (_2.bg = B, _2[r.f.arrowBg.var] = (0, c.f)(O2, "colors", B));
    let Y = (function(e3 = {}) {
      let { openDelay: i2 = 0, closeDelay: t2 = 0, closeOnClick: s2 = true, closeOnMouseDown: n2, closeOnPointerDown: a2 = n2, onOpen: l2, onClose: o2, placement: c2, id: d3, isOpen: u2, defaultIsOpen: p2, arrowSize: f2 = 10, arrowShadowColor: h2, arrowPadding: x2, modifiers: m2, isDisabled: g2, gutter: b2, offset: j3, direction: y3, ..._3 } = e3, { isOpen: w3, onOpen: O3, onClose: S2 } = (0, P.f)({ isOpen: u2, defaultIsOpen: p2, onOpen: l2, onClose: o2 }), { referenceRef: A3, getPopperProps: k3, getArrowInnerProps: C2, getArrowProps: R3 } = (0, F.f)({ enabled: w3, placement: c2, arrowPadding: x2, modifiers: m2, gutter: b2, offset: j3, direction: y3 }), T2 = (0, I.H)(d3, "tooltip"), W2 = v.useRef(null), $2 = v.useRef(void 0), U3 = v.useRef(void 0), D2 = v.useCallback(() => {
        g2 || ($2.current = window.setTimeout(O3, i2));
      }, [g2, O3, i2]), L2 = v.useCallback(() => {
        $2.current && clearTimeout($2.current), U3.current = window.setTimeout(S2, t2);
      }, [t2, S2]), B2 = v.useRef(S2);
      B2.current = S2, v.useEffect(() => {
        g2 && ($2.current && clearTimeout($2.current), w3 && B2.current());
      }, [g2, w3]);
      let G2 = v.useCallback(() => {
        s2 && L2();
      }, [s2, L2]), X2 = v.useCallback(() => {
        w3 && a2 && L2();
      }, [a2, L2]);
      v.useCallback((e4) => {
        w3 && "Escape" === e4.key && L2();
      }, [w3, L2]), v.useEffect(() => () => {
        clearTimeout($2.current), clearTimeout(U3.current);
      }, []), (0, E.f)(() => W2.current, "pointerleave", L2);
      let H2 = v.useCallback((e4 = {}, i3 = null) => ({ ...e4, ref: (0, z.Y)(W2, i3, A3), onPointerEnter: (0, N.c)(e4.onPointerEnter, (e5) => {
        "touch" !== e5.pointerType && D2();
      }), onClick: (0, N.c)(e4.onClick, G2), onPointerDown: (0, N.c)(e4.onPointerDown, X2), onFocus: (0, N.c)(e4.onFocus, D2), onBlur: (0, N.c)(e4.onBlur, L2), "aria-describedby": w3 ? T2 : void 0 }), [D2, L2, X2, w3, T2, G2, A3]), K2 = v.useCallback((e4 = {}, i3 = null) => k3({ ...e4, style: { ...e4.style, [r.f.arrowSize.var]: f2 ? (0, M.L)(f2) : void 0, [r.f.arrowShadowColor.var]: h2 } }, i3), [k3, f2, h2]);
      return { isOpen: w3, show: D2, hide: L2, getTriggerProps: H2, getTooltipProps: v.useCallback((e4 = {}, i3 = null) => ({ ref: i3, ..._3, ...e4, id: T2, role: "tooltip", style: { ...e4.style, position: "relative", transformOrigin: r.f.transformOrigin.varRef } }), [_3, T2]), getTooltipPositionerProps: K2, getArrowProps: R3, getArrowInnerProps: C2 };
    })({ ...K, direction: O2.direction });
    if (y2 = v.default.useContext(T), v.default.useEffect(() => {
      if (y2 && Y && Y.hide) return y2.subscribe(() => {
        Y.isOpen && Y.hide();
      });
    }, [y2, Y]), (0, x.Z)(A2) || U2) j2 = (0, i.jsx)(o.f.span, { tabIndex: H ? 0 : void 0, display: "inline-block", ...Y.getTriggerProps(), children: A2 });
    else {
      let e3 = v.Children.only(A2);
      j2 = v.cloneElement(e3, Y.getTriggerProps(e3.props, e3.ref));
    }
    let J = !!D, V = Y.getTooltipProps({}, d2), Z = J ? (0, m.f)(V, ["role", "id"]) : V, ee = (0, g.f)(V, ["role", "id"]);
    return !k2 || q ? (0, i.jsx)(i.Fragment, { children: A2 }) : Q ? (0, i.jsxs)(s.f, { variant: "tooltip", children: [(0, i.jsx)(l.f, { children: j2 }), (0, i.jsx)(t.f, { appendToParentPortal: false, children: (0, i.jsx)(a.f, { children: (0, i.jsx)(n.f, { children: k2 }) }) })] }) : (0, i.jsxs)(i.Fragment, { children: [j2, (0, i.jsx)(b.f, { children: Y.isOpen && (0, i.jsx)(t.f, { ...G, children: (0, i.jsx)(o.f.div, { ...Y.getTooltipPositionerProps(), __css: { zIndex: _2.zIndex, pointerEvents: "none" }, children: (0, i.jsxs)($, { variants: W, ...Z, initial: "exit", animate: "enter", exit: "exit", __css: _2, children: [k2, R2 && (0, i.jsx)(C, { shortcut: R2 }), J && (0, i.jsx)(f.F, { ...ee, children: D }), L && (0, i.jsx)(o.f.div, { "data-popper-arrow": true, className: "chakra-tooltip__arrow-wrapper", children: (0, i.jsx)(o.f.div, { "data-popper-arrow-inner": true, className: "chakra-tooltip__arrow", __css: { bg: _2.bg } }) })] }) }) }) })] });
  });
  U.displayName = "GammaTooltip", e.s(["f", 0, U], 61556), e.i(756812), e.i(989234), e.s([], 784825);
}]);
