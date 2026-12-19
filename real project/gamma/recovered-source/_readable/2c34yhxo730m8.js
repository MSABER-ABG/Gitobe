;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "6943e288-5363-5bf3-2194-bb796b24ba3c");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 383646, (e, i, t) => {
  let n = "/agents";
  (window.__NEXT_P = window.__NEXT_P || []).push([n, () => e.r(99720)]), i.hot && i.hot.dispose(function() {
    window.__NEXT_P.push([n]);
  });
}, 805580, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(613616), n = e.i(147349);
  e.s(["f", 0, () => (0, i.jsx)(t.f, { className: "full-page-spinner", flex: "1", justifyContent: "center", alignItems: "center", children: (0, i.jsx)(n.f, {}) })]);
}, 849959, 411977, 228409, 511951, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(794229), n = e.i(408500), l = e.i(713225), r = e.i(18296), s = e.i(865799), o = e.i(428683), a = e.i(555145), d = e.i(864860), c = e.i(147349), f = e.i(887527), u = e.i(809701), h = e.i(892194), p = e.i(879913), x = e.i(530521), m = e.i(654656), g = e.i(524473), j = e.i(541075);
  e.i(709366);
  var v = e.i(230565);
  e.i(574930);
  var b = e.i(358756), y = e.i(358280), k = e.i(408122), w = e.i(191788), S = e.i(856901), C = e.i(527799), _ = e.i(721145), A = e.i(208969), O = e.i(139286);
  e.s(["f", () => O.F], 411977);
  var O = O, I = O, M = e.i(37519);
  e.i(323641);
  var T = e.i(829789);
  let R = (e2) => {
    if (e2.name !== T.f.Bash) return { emphasis: e2.name };
    let i2 = (0, I.s)(e2);
    if (null !== i2 && (0, M.f)(i2.tool)) {
      let t3 = (0, O.F)(e2, i2.tool.bin);
      if (null !== t3) {
        let e3 = [t3.bin, t3.command].filter((e4) => e4.length > 0).join(" ");
        return { pill: T.f.Bash, ...e3.length > 0 ? { emphasis: e3 } : {} };
      }
    }
    let t2 = ((e3) => {
      if ("string" != typeof e3) return;
      let i3 = e3.trim().split(/\s+/)[0];
      return void 0 !== i3 && i3.length > 0 ? i3 : void 0;
    })((0, A.f)(e2).command);
    return { pill: T.f.Bash, ...void 0 !== t2 ? { emphasis: t2 } : {} };
  };
  e.s(["f", 0, R], 228409);
  var W = e.i(24951);
  let z = ({ children: e2 }) => {
    let t2 = (0, h.W)((0, W.u)("warm2"), "gray.500");
    return (0, i.jsx)(f.f, { fontSize: "10px", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "0.05em", color: t2, mb: 0.5, children: e2 });
  }, $ = ({ label: e2, text: t2, nowrap: n2 = false }) => {
    let l2 = (0, h.W)((0, W.u)("warm2"), "gray.500"), r2 = (0, h.W)((0, W.u)("canvas2"), "elevation.2"), s2 = t2.length > 5e4, a2 = s2 ? t2.slice(0, 5e4) : t2, d2 = (0, w.useRef)(null), [c2, u2] = (0, w.useState)({ x: false, y: false });
    return (0, w.useEffect)(() => {
      let e3 = d2.current;
      if (!e3) return;
      let i2 = () => {
        let i3 = e3.scrollWidth > e3.clientWidth, t4 = e3.scrollHeight > e3.clientHeight;
        u2((e4) => e4.x === i3 && e4.y === t4 ? e4 : { x: i3, y: t4 });
      };
      if (i2(), "u" < typeof ResizeObserver) return;
      let t3 = new ResizeObserver(i2);
      return t3.observe(e3), () => t3.disconnect();
    }, [t2]), (0, i.jsxs)(o.f, { children: [(0, i.jsx)(z, { children: e2 }), (0, i.jsxs)(o.f, { ref: d2, p: 2, bg: r2, borderRadius: "md", fontSize: "xs", fontFamily: "mono", whiteSpace: n2 ? "pre" : "pre-wrap", maxH: "360px", overflowY: "auto", overflowX: n2 ? "auto" : void 0, sx: { overscrollBehaviorY: c2.y ? "contain" : "auto", overscrollBehaviorX: c2.x ? "contain" : "auto" }, children: [a2, s2 && (0, i.jsx)(f.f, { as: "span", color: l2, children: `
\u2026 truncated (${t2.length.toLocaleString()} chars total)` })] })] });
  };
  var E = e.i(862462), H = O;
  let F = /* @__PURE__ */ new Set(["SKILL.md", "README.md", "index.ts", "index.tsx", "index.js", "__init__.py"]);
  function P(e2) {
    if (!e2) return e2;
    let i2 = e2.replace(/\/+$/, "").split("/"), t2 = i2[i2.length - 1] || e2;
    return F.has(t2) && i2.length >= 2 ? `${i2[i2.length - 2]}/${t2}` : t2;
  }
  function L(...e2) {
    for (let i2 of e2) if ("string" == typeof i2 && i2.length > 0) return i2;
    return "";
  }
  var N = e.i(217128), D = e.i(752190), X = e.i(142981), G = e.i(963185), B = e.i(200685), q = e.i(163007);
  let Q = "orange.600", U = { unclaimed: void 0, started: "blue.500", startedAndEnded: "purple.500", ended: "pink.500", correlated: "green.500" }, K = ({ disposition: e2 }) => (0, i.jsx)(a.f, { spacing: 1, flexShrink: 0, children: ((e3) => {
    if ("unclaimed" === e3.kind) return [{ kind: "unclaimed", icon: g._j, label: k.X._({ id: "PADygT" }) }];
    let i2 = e3.activityType;
    if ("started" === e3.kind) return e3.ended ? [{ kind: "startedAndEnded", icon: g.op, label: k.X._({ id: "ay_Hm8", values: { activityType: i2 } }) }] : [{ kind: "started", icon: g.$E, label: k.X._({ id: "9Ic_CF", values: { activityType: i2 } }) }];
    let t2 = { kind: "correlated", icon: g.dl, label: k.X._({ id: "bRYiR-", values: { activityType: i2 } }) };
    return e3.ended ? [t2, { kind: "ended", icon: g.qw, label: k.X._({ id: "hBEQap", values: { activityType: i2 } }) }] : [t2];
  })(e2).map((e3) => (0, i.jsx)(u.f, { label: e3.label, openDelay: 300, children: (0, i.jsx)(o.f, { display: "inline-flex", color: U[e3.kind], "aria-label": e3.label, "data-testid": `debug-tool-call-disposition-${e3.kind}`, children: (0, i.jsx)(j.f, { icon: e3.icon, fontSize: "11px" }) }) }, e3.kind)) }), Y = ({ isExpanded: e2 }) => {
    let t2 = (0, p.f)();
    return (0, i.jsx)(o.f, { flexShrink: 0, fontSize: "12px", color: (0, W.u)("warm2"), transition: (0, D.a)(t2), transform: e2 ? "rotate(180deg)" : "rotate(0deg)", children: (0, i.jsx)(j.f, { icon: g.dH }) });
  }, V = ({ entry: e2 }) => (0, i.jsx)(l.f, { border: "none", bg: "transparent", "data-testid": "debug-thinking-row", children: ({ isExpanded: t2 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(n.f, { px: "6px", mx: "-6px", w: "calc(100% + 12px)", h: `${X.j}px`, borderRadius: `${X.o}px`, fontSize: "13px", bg: "transparent", color: (0, W.u)("warm"), _hover: { bg: "transparent", color: (0, W.u)("ink") }, _expanded: { bg: "transparent" }, children: (0, i.jsxs)(a.f, { spacing: 2, w: "100%", minW: 0, align: "center", children: [(0, i.jsx)(o.f, { w: "12px", h: "12px", flex: "none", display: "grid", children: (0, i.jsx)(j.f, { icon: g.G9, fontSize: "12px" }) }), e2.streaming ? (0, i.jsx)(C.f, { as: "span", showLoadingIcon: false, fontFamily: "mono", fontSize: "12px", children: (0, i.jsx)(y.O, { id: "dIrFiA" }) }) : (0, i.jsx)(f.f, { as: "span", fontFamily: "mono", fontWeight: "medium", fontSize: "12px", children: (0, i.jsx)(y.O, { id: "dIrFiA" }) }), (0, i.jsx)(d.f, {}), (0, i.jsx)(Y, { isExpanded: t2 })] }) }), (0, i.jsx)(r.f, { px: 0, pt: 0, pb: 2, children: (0, i.jsx)(o.f, { ms: 6, fontSize: "sm", children: (0, i.jsx)(_.f, { content: e2.thinking }) }) })] }) }), J = ({ call: e2 }) => {
    var t2;
    let p2, { raw: x2, result: y2, disposition: S2 } = e2, { pill: C2, emphasis: _2 } = R(x2), A2 = (0, b.f)(x2.arguments), { detail: O2 } = (function(e3, i2) {
      let t3 = (0, H.P)(i2);
      switch (e3) {
        case "bash": {
          let e4 = "string" == typeof t3.command ? t3.command.slice(0, 80) : "";
          return { icon: g.xN, label: "Bash", detail: e4 || void 0 };
        }
        case "read": {
          let e4 = L(t3.file_path, t3.path), i3 = "number" == typeof t3.offset ? `:${t3.offset}${"number" == typeof t3.limit ? `-${t3.offset + t3.limit}` : ""}` : "";
          return { icon: g.rq, label: "Read", detail: e4 ? `${P(e4)}${i3}` : void 0 };
        }
        case "edit": {
          let e4 = L(t3.file_path, t3.path);
          return { icon: g.cm, label: "Edited", detail: e4 ? P(e4) : void 0 };
        }
        case "write": {
          let e4 = L(t3.file_path, t3.path);
          return { icon: g.qt, label: "Wrote", detail: e4 ? P(e4) : void 0 };
        }
        case "grep": {
          let e4 = t3.pattern;
          return { icon: g.CL, label: "Grep", detail: e4 ? String(e4) : void 0 };
        }
        case "find":
        case "ls": {
          let i3 = L(t3.path);
          return { icon: g.jG, label: "ls" === e3 ? "List" : "Find", detail: i3 ? (function(e4) {
            if (!e4) return e4;
            let i4 = e4.replace(/\/+$/, "").split("/");
            return i4[i4.length - 1] || e4;
          })(i3) : void 0 };
        }
        case "search_help_center":
          return { icon: g.CL, label: k.X._({ id: "K3jNeK" }), detail: L(t3.query)?.slice(0, 80) };
        case "icon_search":
        case "web_search": {
          let i3 = L(t3.query);
          return { icon: g.CL, label: "icon_search" === e3 ? "Search icons" : "Search", detail: i3 ? i3.slice(0, 80) : void 0 };
        }
        case "media_download": {
          let e4 = Array.isArray(t3.refs) ? t3.refs.length : 0;
          return { icon: g.zP, label: "Download library images", detail: e4 ? `${e4} image${1 === e4 ? "" : "s"}` : void 0 };
        }
        case "web_download": {
          let e4 = L(t3.url);
          return { icon: g.zP, label: "Download", detail: e4 ? e4.slice(0, 60) : void 0 };
        }
        case "show_file": {
          let e4 = L(t3.path, t3.file_path);
          return { icon: g.E2, label: "Show", detail: e4 ? P(e4) : void 0 };
        }
        case "render_card": {
          let e4 = L(t3.path, t3.file_path), i3 = t3.card ? ` ${String(t3.card)}` : "";
          return { icon: g.t$, label: "Render", detail: e4 ? `${P(e4)}${i3}` : void 0 };
        }
        case "render_html": {
          let e4 = L(t3.path), i3 = L(t3.sizing);
          return { icon: g.t$, label: "Render HTML", detail: e4 ? `${P(e4)}${i3 ? ` (${i3})` : ""}` : void 0 };
        }
        case "close_file": {
          let e4 = L(t3.path, t3.file_path);
          return { icon: g.gP, label: "Close", detail: e4 ? P(e4) : void 0 };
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
    })(x2.name, x2.arguments), I2 = y2?.isError ?? false, M2 = void 0 === y2, T2 = y2 ? (0, v.f)(y2.content) : "", z2 = (t2 = x2.arguments, Object.keys(p2 = (0, H.P)(t2)).length > 0 ? JSON.stringify(p2, null, 2) : "string" == typeof t2 && t2.trim().length > 0 ? t2 : ""), E2 = (0, h.W)("red.500", "red.400"), F2 = (0, W.u)("warm2"), D2 = _2 ?? x2.name, G2 = (0, w.useRef)(null), B2 = (0, N.f)(G2, void 0 === A2 ? D2 : `${D2} \xB7 ${A2}`, void 0 !== A2);
    return (0, i.jsx)(l.f, { border: "none", bg: "transparent", "data-testid": "debug-tool-call-row", children: ({ isExpanded: t3 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(n.f, { px: "6px", mx: "-6px", w: "calc(100% + 12px)", h: `${X.j}px`, borderRadius: `${X.o}px`, fontSize: "13px", bg: "transparent", color: I2 ? E2 : (0, W.u)("warm"), _hover: { bg: "transparent", color: I2 ? E2 : (0, W.u)("ink") }, _expanded: { bg: "transparent" }, children: (0, i.jsxs)(a.f, { spacing: 2, w: "100%", minW: 0, align: "center", children: [(0, i.jsx)(o.f, { w: "12px", h: "12px", flex: "none", display: "grid", children: (0, i.jsx)(j.f, { icon: I2 ? g.nA : g.I_, fontSize: "12px" }) }), void 0 !== C2 && (0, i.jsx)(s.f, { bg: "black", color: "white", fontSize: "8px", children: C2 }), (0, i.jsx)(u.f, { label: A2, isDisabled: void 0 === A2 || !B2, openDelay: 500, children: (0, i.jsx)(o.f, { minW: 0, flexShrink: 1, display: "grid", children: (0, i.jsx)(o.f, { ref: G2, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", children: (0, i.jsxs)(f.f, { as: "span", fontSize: "12px", children: [(0, i.jsx)(f.f, { as: "span", fontFamily: "mono", fontWeight: "medium", children: D2 }), void 0 !== A2 && (0, i.jsx)(f.f, { ps: "4px", as: "span", fontStyle: "italic", fontSize: "10px", children: A2 })] }) }) }) }), (0, i.jsx)(d.f, {}), (0, i.jsxs)(a.f, { spacing: 2, flexShrink: 0, color: F2, children: [M2 && (0, i.jsx)(c.f, { size: "xs" }), (0, i.jsx)(q.f, { startedAt: e2.startedAt, endedAt: y2?.timestamp }), (0, i.jsx)(K, { disposition: S2 }), (0, i.jsx)(Y, { isExpanded: t3 })] })] }) }), (0, i.jsx)(r.f, { px: 0, pt: 0, pb: 2, children: (0, i.jsxs)(m.f, { align: "stretch", spacing: 1, ms: 6, children: [void 0 !== O2 && (0, i.jsx)(f.f, { color: F2, fontFamily: "mono", fontSize: "12px", whiteSpace: "pre", overflowX: "auto", pb: 1.5, children: O2 }), (0, i.jsx)($, { label: "input", text: z2, nowrap: true }), T2 && (0, i.jsx)($, { label: I2 ? k.X._({ id: "cs-QV-" }) : k.X._({ id: "vcXzXX" }), text: T2 })] }) })] }) });
  }, Z = (0, w.memo)(function({ part: e2, connectsToNext: n2 = false, connectsToNarration: l2 = false }) {
    let r2 = (0, B.f)({ live: false, keepOpen: false, toggleable: true }), s2 = (0, p.f)(), d2 = (0, x.s)("colors", X.E), c2 = e2.entries.filter((e3) => "tool" === e3.kind).length, u2 = e2.entries.filter((e3) => "thinking" === e3.kind).length, h2 = ((e3) => {
      let i2, t2, n3 = false;
      for (let l3 of e3) {
        if ("tool" !== l3.kind) continue;
        let e4 = l3.call.startedAt;
        void 0 !== e4 && (i2 = void 0 === i2 ? e4 : Math.min(i2, e4));
        let r3 = l3.call.result?.timestamp;
        if (void 0 === r3) {
          n3 = true;
          continue;
        }
        t2 = void 0 === t2 ? r3 : Math.max(t2, r3);
      }
      return { startedAt: i2, endedAt: n3 ? void 0 : t2 };
    })(e2.entries);
    return (0, i.jsx)(o.f, { "data-testid": "debug-tool-call-group", px: E.C, my: 1, children: (0, i.jsxs)(o.f, { className: "chakra-dont-set-collapse", position: "relative", overflow: "visible", _before: (0, G.d)({ connectsToNext: n2, connectsToNarration: l2, open: r2.open }), children: [(0, i.jsxs)(a.f, { as: "button", "data-testid": "debug-tool-call-group-header", onClick: r2.toggle, spacing: 2, w: "calc(100% + 12px)", align: "center", h: `${X.j}px`, borderRadius: `${X.o}px`, position: "relative", fontSize: "13px", mx: "-6px", px: "6px", color: Q, cursor: "pointer", sx: { "&:focus-visible": { outline: "none", boxShadow: `0 0 0 2px ${d2}` } }, children: [(0, i.jsx)(o.f, { w: "12px", h: "12px", flex: "none", display: "grid", children: (0, i.jsx)(j.f, { icon: g.I_, fontSize: "12px" }) }), (0, i.jsxs)(a.f, { spacing: 1, minW: 0, align: "center", children: [(0, i.jsxs)(f.f, { as: "span", fontWeight: "medium", fontSize: "13px", isTruncated: true, children: [c2 > 0 && (0, i.jsx)(y.O, { id: "8C1NnQ", values: { toolCount: c2 } }), c2 > 0 && u2 > 0 && ", ", u2 > 0 && (0, i.jsx)(y.O, { id: "rgyZof", values: { thinkingCount: u2 } })] }), (0, i.jsx)(o.f, { w: "12px", h: "12px", flex: "none", display: "grid", children: (0, i.jsx)(S.f, {}) })] }), (0, i.jsx)(q.f, { startedAt: h2.startedAt, endedAt: h2.endedAt }), (0, i.jsx)(o.f, { flexShrink: 0, ms: "auto", fontSize: "12px", transition: (0, D.a)(s2), transform: r2.open ? "rotate(180deg)" : "rotate(0deg)", children: (0, i.jsx)(j.f, { icon: g.dH }) })] }), r2.open && (0, i.jsx)(t.f, { allowMultiple: true, ps: 5, bg: "transparent", children: e2.entries.map((e3) => "thinking" === e3.kind ? (0, i.jsx)(V, { entry: e3 }, e3.id) : (0, i.jsx)(J, { call: e3.call }, e3.call.raw.id)) })] }) });
  });
  e.s(["n", 0, Q, "M", 0, Z], 849959);
  var ee = e.i(367792), ei = e.i(339507);
  e.s(["f", 0, (e2, i2) => (0, ei.F)(`${ee.S.AI_API_HOST}/ai/decisions`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(e2), signal: i2 }, { maxRetries: 0 })], 511951);
}, 53856, (e) => {
  "use strict";
  e.i(323641), e.s([]);
}, 919125, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(818315);
  e.i(828525);
  var n = e.i(896620), l = e.i(408122), r = e.i(859576), s = e.i(103104);
  e.s(["f", 0, ({ source: e2 }) => "slack" === e2 ? (0, i.jsx)(n.f, { label: l.X._({ id: "92KKeH", values: { SLACK_PROPER_NOUN: s.WK } }), children: (0, i.jsx)(t.f, { src: r.f.src, alt: l.X._({ id: "hpiMEu", values: { SLACK_PROPER_NOUN: s.WK } }), boxSize: 3.5, flexShrink: 0, position: "relative", zIndex: 1 }) }) : null]);
}, 940174, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), n = e.i(555145);
  e.i(723844);
  var l = e.i(758781);
  e.i(709366);
  var r = e.i(592411), s = e.i(191788), o = e.i(248385), a = e.i(248640), d = e.i(749e3), c = e.i(653741), f = e.i(227020), u = e.i(82050), h = e.i(418755), p = e.i(237775), x = e.i(551880), m = e.i(549101), g = e.i(577593);
  e.s(["f", 0, ({ gammaRef: e2, title: j }) => {
    let [v, b] = (0, s.useState)(false), y = (0, h.g)(u.o), k = (0, h.g)(u.Q), w = e2 ? (0, r.f)(e2) : null, S = (0, l.f)(w) ? w.fileId : null, C = S && y?.id === S ? y : void 0, _ = (0, m.d)(!C && (0, l.f)(w) ? w.pageId : void 0), A = C ?? _, O = (0, h.g)(x.U4), I = (0, f.f)(A && (0, l.f)(w) && k?.id === w.pageId ? k : void 0, { allowMissingCanvasCards: true, liveCanvasCards: O }), M = (0, d.f)("edit", A), T = (0, c.y)(A), R = A ? (0, c.q)(A) : j;
    (0, s.useEffect)(() => {
      b(false);
    }, [e2]);
    let W = A && e2 && M ? (i2) => {
      b(false), i2.trim() === R || !i2.trim() && _ && (0, c.f)(_) || T(i2).then(() => g.e.getState().invalidate(e2));
    } : void 0;
    return (0, i.jsxs)(n.f, { spacing: 2, minW: 0, children: [(0, i.jsx)(t.f, { minW: 0, cursor: W ? "text" : void 0, onClick: W ? (e3) => e3.stopPropagation() : void 0, children: (0, i.jsx)(a.f, { pageTitle: R, isSelected: true, isEditing: v, setIsEditing: b, onEditSubmit: W }) }), I && (0, i.jsx)(o.t, { labelFor: "file", flexShrink: 0, convertSurface: "agent_pane_title", convertFile: A ? { ...A, isTemplate: (0, p.C)(A) } : void 0, onClick: (e3) => e3.stopPropagation(), onKeyDown: (e3) => e3.stopPropagation() })] });
  }]);
}, 578560, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), n = e.i(613616), l = e.i(191788), r = e.i(328270), s = e.i(549673), o = e.i(146245), a = e.i(997854), d = e.i(594387);
  e.s(["f", 0, ({ workspaceId: e2, title: c, showTitleRow: f, children: u }) => {
    let h = (0, d.H)((e3) => e3.selectedId), p = (0, a.i)(h), x = (0, r.M)().canvas, m = (0, l.useMemo)(() => ({ workspaceId: e2 }), [e2]), g = p?.title;
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)("style", { id: "agentStageFrameStyleOverride", children: "body { overflow: hidden; }" }), (0, i.jsx)(n.f, { h: "100dvh", w: "100%", overflow: "clip", bg: x, position: "relative", children: (0, i.jsxs)(n.f, { direction: "column", flex: 1, minW: 0, children: [(0, i.jsx)(o.x, { title: c ?? g, showTitleRow: f }), (0, i.jsx)(t.f, { flex: 1, minH: 0, overflow: "hidden", children: (0, i.jsx)(s.u, { value: m, children: u }) })] }) })] });
  }]);
}, 754796, 600688, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), n = e.i(969641), l = e.i(613616), r = e.i(676828), s = e.i(555145), o = e.i(147349), a = e.i(918228), d = e.i(887527), c = e.i(892194), f = e.i(524473), u = e.i(541075), h = e.i(358280), p = e.i(408122), x = e.i(191788), m = e.i(601583);
  let g = (e2) => Date.now() - e2 < 6e4 ? p.X._({ id: "xOTzt5" }) : (0, m.$)(new Date(e2));
  e.s(["f", 0, g], 600688);
  var j = e.i(997854);
  e.s(["f", 0, ({ showHeader: e2 = true, emptyState: m2, flushContent: v = false, onDeleted: b }) => {
    let { chats: y, loading: k, error: w } = (0, j.G)(), { unarchiveChat: S, deleteChat: C } = (0, j.Q)(), [_, A] = (0, x.useState)(null), O = (0, c.W)("gray.500", "gray.400"), I = (0, c.W)("gray.100", "whiteAlpha.100"), M = (0, c.W)("gray.200", "whiteAlpha.200"), T = async (e3, i2, t2) => {
      A(e3);
      try {
        await i2(e3), t2?.();
      } catch {
      } finally {
        A(null);
      }
    };
    return (0, i.jsxs)(l.f, { direction: "column", h: "100%", children: [e2 && (0, i.jsx)(t.f, { px: 6, py: 4, borderBottomWidth: "1px", borderColor: M, children: (0, i.jsx)(r.f, { size: "md", children: (0, i.jsx)(h.O, { id: "s0Eafh" }) }) }), (0, i.jsx)(t.f, { flex: 1, minH: 0, overflowY: "auto", px: 6 * !v, py: 4 * !v, children: w ? (0, i.jsx)(d.f, { color: O, fontSize: "sm", children: (0, i.jsx)(h.O, { id: "ouI1qL" }) }) : k ? (0, i.jsx)(l.f, { justify: "center", py: 10, children: (0, i.jsx)(o.f, { color: "purple.500" }) }) : 0 === y.length ? m2 ?? (0, i.jsx)(l.f, { justify: "center", py: 10, children: (0, i.jsx)(d.f, { color: O, fontSize: "sm", children: (0, i.jsx)(h.O, { id: "1l1V5w" }) }) }) : (0, i.jsx)(a.f, { spacing: 1, children: y.map((e3) => (0, i.jsxs)(s.f, { justify: "space-between", spacing: 3, px: 3, py: 2, borderRadius: "md", _hover: { bg: I }, children: [(0, i.jsxs)(t.f, { minW: 0, children: [(0, i.jsx)(d.f, { fontSize: "sm", noOfLines: 1, children: e3.title || p.X._({ id: "Ds-arr" }) }), (0, i.jsx)(d.f, { fontSize: "xs", color: O, children: g(e3.lastActivity) })] }), (0, i.jsxs)(s.f, { spacing: 1, flexShrink: 0, children: [(0, i.jsx)(n.f, { size: "xs", variant: "ghost", leftIcon: (0, i.jsx)(u.f, { icon: f.nU }), isLoading: _ === e3.id, onClick: () => {
      T(e3.id, S);
    }, children: (0, i.jsx)(h.O, { id: "yKu_3Y" }) }), (0, i.jsx)(n.f, { size: "xs", variant: "ghost", colorScheme: "red", leftIcon: (0, i.jsx)(u.f, { icon: f.LT }), isDisabled: _ === e3.id, onClick: () => {
      var i2;
      T(i2 = e3.id, C, () => b?.(i2));
    }, children: (0, i.jsx)(h.O, { id: "cnGeoo" }) })] })] }, e3.id)) }) })] });
  }], 754796);
}, 792958, (e) => {
  "use strict";
  var i = e.i(892578);
  e.i(53856);
  var t = e.i(829789);
  let n = "demo_owner_managed", l = (e2, i2) => {
    if (e2.name !== t.f.SearchConnectorTools && e2.name !== t.f.OfferConnector && e2.name !== t.f.CallConnectorTool || !i2 || i2.isError || "object" != typeof i2.details || null === i2.details || true === i2.details.refreshFailed) return [];
    let n2 = i2.details, l2 = Array.isArray(n2.resolvedProviders) ? n2.resolvedProviders.filter((e3) => "string" == typeof e3) : [];
    if (e2.name === t.f.CallConnectorTool || "failed" === n2.status || n2.connectorAvailability?.kind === "action" || n2.connectorOfferSuppressed) return l2;
    let r2 = e2.arguments;
    if ("string" == typeof r2) try {
      r2 = JSON.parse(r2);
    } catch {
      return l2;
    }
    if ("object" != typeof r2 || null === r2) return l2;
    let s = r2.provider;
    return "string" == typeof s && s.trim() ? [...l2, n2.connectorAvailability?.providerIdentifier ?? s.trim().toLowerCase()] : l2;
  }, r = (e2, l2) => {
    if (e2.name !== t.f.SearchConnectorTools && e2.name !== t.f.OfferConnector || "object" != typeof l2?.details || null === l2.details) return null;
    let r2 = l2.details.connectorResolution;
    if ("object" != typeof r2 || null === r2) return null;
    let { provider: s, providerIdentifier: o, displayName: a, kind: d, action: c, reason: f, discoveryFailed: u } = r2, h = "connect" === c || "reconnect" === c || "enable" === c;
    if ("string" != typeof s || "string" != typeof o || "string" != typeof a || "action" !== d && "blocked" !== d) return null;
    let p = "workspace_disabled" === f || f === n, x = { resolutionId: e2.id, providerIdentifier: o, displayName: a }, m = (0, i.p)(s);
    if (!m) return "action" === d && h || "blocked" === d && p ? { ...x, provider: s, kind: "unsupported" } : null;
    let g = { ...x, provider: m };
    return "action" === d && h ? { ...g, kind: d, action: c, ...true === u ? { discoveryFailed: true } : {} } : "blocked" === d && p ? { ...g, kind: d, reason: f } : null;
  };
  e.s(["J", 0, n, "D", 0, (e2) => {
    let i2 = { connect: "connected", reconnect: "reconnected", enable: "enabled" }[e2.action];
    return `<system-reminder>The user just ${i2} the ${e2.displayName} connector using the resolution action shown in chat. Rerun ${t.f.SearchConnectorTools}({ provider: "${e2.providerIdentifier}" }) and continue the task that was blocked on it. Do not wait for another user message.</system-reminder>`;
  }, "j", 0, (e2) => {
    let i2 = /* @__PURE__ */ new Map();
    for (let t3 of e2) "toolResult" === t3.role && i2.set(t3.toolCallId, t3);
    let t2 = /* @__PURE__ */ new Map(), n2 = /* @__PURE__ */ new Set();
    for (let s of e2) if ("assistant" === s.role) for (let e3 of s.content) {
      if ("toolCall" !== e3.type) continue;
      let s2 = i2.get(e3.id), o = r(e3, s2);
      if (o && s2?.details?.connectorSuggestion === true) {
        if ("action" !== o.kind) {
          t2.delete(o.providerIdentifier);
          continue;
        }
        if (n2.has(o.providerIdentifier)) {
          let e4 = t2.get(o.providerIdentifier);
          e4?.kind === "action" ? t2.set(o.providerIdentifier, { ...o, resolutionId: e4.resolutionId }) : t2.delete(o.providerIdentifier);
          continue;
        }
      }
      for (let i3 of l(e3, s2)) t2.delete(i3);
      o && (n2.add(o.providerIdentifier), t2.delete(o.providerIdentifier), t2.set(o.providerIdentifier, o));
    }
    return Array.from(t2.values());
  }]);
}, 255522, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(418755), n = e.i(82050), l = e.i(202593);
  let r = (0, i.createContext)(null);
  e.s(["T", 0, r, "H", 0, () => {
    let e2 = (0, t.g)(n.o)?.id, i2 = (0, t.g)(l.V)?.id;
    return e2 && i2 === e2 ? e2 : void 0;
  }, "C", 0, () => (0, i.useContext)(r)]);
}, 924426, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(191788), n = e.i(584710), l = e.i(812529), r = e.i(969641), s = e.i(335799), o = e.i(52307), a = e.i(387451), d = e.i(281107), c = e.i(279920), f = e.i(285256), u = e.i(676828), h = e.i(887527), p = e.i(654656), x = e.i(358280), m = e.i(103104), g = e.i(489537);
  let j = () => {
  }, v = ({ isOpen: e2, variant: n2, onOpenApp: l2, onStayOnWeb: v2 }) => {
    let b2 = ((e3) => {
      switch (e3) {
        case "gamma":
          return { title: (0, i.jsx)(x.O, { id: "9gRLmQ", values: { GAMMA_ARTIFACT_PROPER_NOUN: m.rS } }), body: (0, i.jsx)(x.O, { id: "Y8Dj2d" }) };
        case "home":
          return { title: (0, i.jsx)(x.O, { id: "bFs3Lt", values: { GAMMA_ARTIFACT_PROPER_NOUN: m.rS } }), body: (0, i.jsx)(x.O, { id: "gBAmqS" }) };
      }
    })(n2);
    return (0, t.useEffect)(() => e2 ? (0, g.Y)() : void 0, [e2]), (0, i.jsxs)(o.S, { placement: "bottom", isOpen: e2, onClose: j, closeOnOverlayClick: false, closeOnEsc: false, children: [(0, i.jsx)(f.f, {}), (0, i.jsx)(d.f, { borderTopRadius: "xl", "data-testid": "app-chooser-sheet", children: (0, i.jsx)(a.f, { px: 5, pt: 6, pb: 6, children: (0, i.jsxs)(p.f, { spacing: 5, align: "stretch", maxW: "30rem", mx: "auto", children: [(0, i.jsxs)(p.f, { spacing: 2, align: "start", children: [(0, i.jsx)(c.f, { p: 0, children: (0, i.jsx)(u.f, { size: "md", children: b2.title }) }), (0, i.jsx)(h.f, { fontSize: "sm", color: "gray.600", _dark: { color: "gray.300" }, children: b2.body })] }), (0, i.jsxs)(s.f, { spacing: 3, w: "100%", children: [(0, i.jsx)(r.f, { variant: "plain", size: "lg", flex: 1, onClick: v2, children: (0, i.jsx)(x.O, { id: "mD4mHk" }) }), (0, i.jsx)(r.f, { variant: "solid", size: "lg", flex: 1, onClick: l2, children: (0, i.jsx)(x.O, { id: "ZYJ_HV" }) })] })] }) }) })] });
  };
  var b = e.i(370768), y = e.i(961260), k = e.i(813079), w = e.i(275316), S = e.i(102574), C = e.i(89699);
  let _ = "gammaMobileWebToAppDismissals", A = "gammaMobileWebToAppShown", O = y.z.object({ count: k.z.number().int().nonnegative(), lastAt: k.z.number() }), I = { count: 0, lastAt: 0 }, M = () => {
    let e2 = C.m.getItem(_);
    if (!e2) return I;
    try {
      return O.safeParse(JSON.parse(e2)).data ?? I;
    } catch {
      return I;
    }
  }, T = () => {
    let { count: e2 } = M();
    C.m.setItem(_, JSON.stringify({ count: e2 + 1, lastAt: Date.now() }));
  }, R = () => {
    let e2;
    if (C.k.getItem(A)) return true;
    let { count: i2, lastAt: t2 } = M();
    if (i2 >= 2) return true;
    let n2 = (Number.isInteger(e2 = w.h.get("mobileWebToAppCooldownDays")) && e2 >= 1 ? e2 : S.B.mobileWebToAppCooldownDays) * 864e5;
    return i2 > 0 && Date.now() - t2 < n2;
  };
  var W = e.i(342929);
  let z = ({ surface: e2, guideKey: i2, location: n2, isDue: r2, isForced: s2, canOpen: o2 }) => {
    let { os: a2, track: d2, trackWouldShow: c2 } = (0, W.d)(), f2 = (0, W.I)("mobileWebToAppTest", e2, r2, c2), [u2, h2] = (0, t.useState)(false), [p2, x2] = (0, t.useState)(false), m2 = (0, t.useMemo)(() => ({ surface: e2, os: a2 }), [e2, a2]), { isVisible: g2 } = (0, l.f)({ guideKey: i2, location: n2, isLoading: false, isEligible: "ready" === f2.status && (!p2 || u2), metadata: m2, trackShownWhen: u2 }), j2 = (0, t.useRef)(false);
    (0, t.useEffect)(() => {
      if (!j2.current) {
        if (s2) {
          j2.current = true, h2(true);
          return;
        }
        if (g2 && (j2.current = true, x2(true), o2())) {
          if (C.k.setItem(A, "1"), "ready" === f2.status && "treatment" === f2.arm) return void h2(true);
          T();
        }
      }
    }, [g2, s2, f2, o2]);
    let v2 = (0, t.useCallback)((i3) => {
      h2(false), s2 || (d2(i3, e2, { location: n2 }), T());
    }, [s2, n2, e2, d2]);
    return { isOpen: u2, stayOnWeb: (0, t.useCallback)(() => v2("dismissed"), [v2]), openApp: (0, t.useCallback)(() => {
      v2("clicked"), window.location.href = (0, b.U)(a2, e2);
    }, [v2, a2, e2]) };
  };
  e.s(["j", 0, ({ isAgentBusy: e2, isWorkingOnGamma: l2, canOfferApp: r2 }) => {
    let { canPrompt: s2, preview: o2 } = (0, W.d)(), a2 = "sheet-gamma" === o2, d2 = (0, t.useRef)(false);
    e2 && l2 && (d2.current = true);
    let [c2, f2] = (0, t.useState)(false), [u2, h2] = (0, t.useState)(false), p2 = (0, t.useCallback)(() => !e2 && r2 && !document.activeElement?.closest('input, textarea, [contenteditable="true"]') && !R(), [e2, r2]);
    (0, t.useEffect)(() => {
      if (e2) return;
      if (a2) {
        let e3 = setTimeout(() => h2(true), 2e3);
        return () => clearTimeout(e3);
      }
      if (o2 || !s2 || !d2.current) return;
      let i2 = setTimeout(() => {
        d2.current = false, p2() && f2(true);
      }, 2e3);
      return () => clearTimeout(i2);
    }, [e2, s2, a2, o2, p2]);
    let { isOpen: x2, stayOnWeb: m2, openApp: g2 } = z({ surface: "gammaSheet", guideKey: n.M.mobile_web_to_app_gamma_sheet, location: n.j.main_ui_popup, isDue: c2, isForced: u2, canOpen: p2 });
    return (0, i.jsx)(v, { isOpen: x2, variant: "gamma", onOpenApp: g2, onStayOnWeb: m2 });
  }, "B", 0, ({ isTyping: e2 }) => {
    let { isReturningUser: l2, preview: r2 } = (0, W.d)(), [s2, o2] = (0, t.useState)(null), a2 = (0, t.useCallback)(() => !e2 && !R(), [e2]);
    (0, t.useEffect)(() => {
      null === s2 && l2 && !r2 && o2(a2());
    }, [s2, l2, r2, a2]);
    let { isOpen: d2, stayOnWeb: c2, openApp: f2 } = z({ surface: "homeSheet", guideKey: n.M.mobile_web_to_app_home_sheet, location: n.j.dashboard_modal, isDue: true === s2, isForced: "sheet-home" === r2, canOpen: a2 });
    return (0, i.jsx)(v, { isOpen: d2, variant: "home", onOpenApp: f2, onStayOnWeb: c2 });
  }], 924426);
}, 143397, (e) => {
  "use strict";
  var i = e.i(926990), t = e.i(191788);
  e.i(615835);
  var n = e.i(25747);
  e.s(["f", 0, () => {
    let { push: e2 } = (0, i.useRouter)(), { userStatus: l } = (0, n.G)();
    return (0, t.useEffect)(() => {
      "loggedOut" === l && e2(`/signin?redirect_to=${encodeURIComponent(window.location.href)}`);
    }, [l, e2]), l;
  }]);
}, 99720, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(613616), n = e.i(892194), l = e.i(191788), r = e.i(985390), s = e.i(805580), o = e.i(997854), a = e.i(594387), d = e.i(203828), c = e.i(367792), f = e.i(267153), u = e.i(498402), h = e.i(620020);
  e.i(723844);
  var p = e.i(35335), x = e.i(408122), m = e.i(727961), g = e.i(418755), j = e.i(35585), v = e.i(939317), b = e.i(631137), y = e.i(852647), k = e.i(972716), w = e.i(440975), S = e.i(603844), C = e.i(115346), _ = e.i(636722), A = e.i(663048), O = e.i(961587), I = e.i(255522), M = e.i(202593), T = e.i(47735);
  let R = ({ children: e3 }) => {
    let t2 = (0, g.t)(), { isOpen: n2, onOpen: r2, onClose: s2 } = (0, T.f)({ id: "shareAndSettingsModalDisclosure" }), o2 = (0, l.useMemo)(() => ({ isOpen: n2, onOpen: r2, onClose: s2 }), [n2, r2, s2]), a2 = (0, I.H)();
    return (0, l.useEffect)(() => {
      t2((0, M._)(o2));
    }, [t2, o2]), (0, i.jsxs)(I.T.Provider, { value: o2, children: [!a2 && (0, i.jsx)(O.f, {}), e3] });
  };
  var W = e.i(578560), z = e.i(428683), $ = e.i(147349), E = e.i(328270), H = e.i(282854), F = e.i(71015), P = e.i(26272), L = e.i(498682), N = e.i(484772), D = e.i(820555), X = e.i(441956), G = e.i(865140), B = e.i(191452), q = e.i(969641), Q = e.i(555145), U = e.i(344233), K = e.i(864860), Y = e.i(918228), V = e.i(887527), J = e.i(524473), Z = e.i(541075), ee = e.i(358280), ei = e.i(41158), et = e.i(325059), en = e.i(919125), el = e.i(600688), er = e.i(593482), es = e.i(24951);
  let eo = ({ session: e3, active: t2, onSelect: l2 }) => {
    let r2 = (0, a.O)(e3.id), s2 = (0, n.W)((0, es.u)("canvas2"), "whiteAlpha.200"), o2 = (0, n.W)((0, es.u)("muted"), "gray.400"), d2 = (0, n.W)((0, es.u)("link"), "blue.200");
    return (0, i.jsxs)(Q.f, { as: "button", textAlign: "start", w: "100%", px: 3, py: 2, spacing: 3, borderRadius: "lg", bg: t2 ? s2 : "transparent", onClick: () => l2(e3.id), children: [r2 && (0, i.jsx)(z.f, { boxSize: 2, borderRadius: "full", bg: "green.400", flexShrink: 0 }), (0, i.jsxs)(z.f, { minW: 0, flex: 1, children: [(0, i.jsx)(V.f, { fontSize: "sm", fontWeight: "medium", noOfLines: 1, children: e3.title || x.X._({ id: "Ds-arr" }) }), (0, i.jsxs)(Q.f, { spacing: 1.5, children: [(0, i.jsx)(V.f, { fontSize: "xs", color: r2 ? d2 : o2, noOfLines: 1, children: r2 ? x.X._({ id: "XklovM" }) : (0, el.f)(e3.lastActivity) }), (0, i.jsx)(en.f, { source: e3.source })] })] })] });
  }, ea = ({ isOpen: e3, onClose: l2, sessions: r2, error: s2, selectedId: o2, onSelect: a2, onNewChat: d2, onOpenSettings: c2, onOpenArchived: f2 }) => {
    let u2 = (0, et.i)(), h2 = (0, E.M)().canvas, p2 = (0, n.W)("blackAlpha.600", "blackAlpha.800"), m2 = (0, n.W)((0, es.u)("muted"), "gray.400"), g2 = (0, n.W)((0, es.u)("link"), "blue.200"), j2 = (0, n.W)((0, es.u)("border"), "whiteAlpha.200");
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(z.f, { position: "fixed", inset: 0, bg: p2, zIndex: "overlay", opacity: +!!e3, transition: `opacity ${er.e}ms ${er.L}${e3 ? "" : `, visibility 0s linear ${er.e}ms`}`, visibility: e3 ? "visible" : "hidden", onClick: l2 }), (0, i.jsx)(t.f, { direction: "column", position: "fixed", top: 0, bottom: 0, insetStart: 0, w: "100%", maxW: "20rem", zIndex: "overlay", bg: h2, boxShadow: "lg", transform: e3 ? "translateX(0)" : `translateX(${u2 ? "" : "-"}100%)`, transition: `transform ${er.e}ms ${er.L}${e3 ? "" : `, visibility 0s linear ${er.e}ms`}`, visibility: e3 ? "visible" : "hidden", "aria-hidden": !e3, children: (0, i.jsxs)(t.f, { direction: "column", h: "100%", py: 2, children: [(0, i.jsxs)(Q.f, { spacing: 1, px: 2, flexShrink: 0, children: [(0, i.jsx)(q.f, { as: ei.default, href: "/", variant: "ghost", size: "sm", fontWeight: "medium", leftIcon: (0, i.jsx)(Z.f, { icon: J.As }), children: (0, i.jsx)(ee.O, { id: "XK8TYR" }) }), (0, i.jsx)(K.f, {}), (0, i.jsx)(U.f, { "aria-label": x.X._({ id: "UQyqYv" }), icon: (0, i.jsx)(Z.f, { icon: J.gP }), variant: "ghost", onClick: l2 })] }), (0, i.jsx)(z.f, { px: 2, flexShrink: 0, children: (0, i.jsx)(q.f, { w: "100%", justifyContent: "start", variant: "ghost", size: "sm", fontWeight: "medium", color: g2, leftIcon: (0, i.jsx)(Z.f, { icon: J.$E }), onClick: d2, children: (0, i.jsx)(ee.O, { id: "xpFvsG" }) }) }), (0, i.jsx)(V.f, { px: 5, pt: 4, pb: 2, fontSize: "2xs", fontWeight: "bold", letterSpacing: "wide", textTransform: "uppercase", color: m2, flexShrink: 0, children: (0, i.jsx)(ee.O, { id: "AQ-FyP" }) }), (0, i.jsxs)(Y.f, { spacing: 0.5, px: 2, flex: 1, minH: 0, overflowY: "auto", children: [s2 && (0, i.jsx)(V.f, { fontSize: "sm", color: m2, px: 3, py: 2, children: (0, i.jsx)(ee.O, { id: "4u-Gav" }) }), r2.map((e4) => (0, i.jsx)(eo, { session: e4, active: e4.id === o2, onSelect: a2 }, e4.id)), !s2 && 0 === r2.length && (0, i.jsx)(V.f, { fontSize: "sm", color: m2, px: 3, py: 2, children: (0, i.jsx)(ee.O, { id: "zjBQ-Z" }) })] }), (0, i.jsxs)(Y.f, { spacing: 0, px: 2, pt: 2, flexShrink: 0, borderTopWidth: "1px", borderColor: j2, children: [(0, i.jsx)(q.f, { justifyContent: "start", variant: "ghost", size: "sm", fontWeight: "medium", leftIcon: (0, i.jsx)(Z.f, { icon: J.Bf }), onClick: f2, children: (0, i.jsx)(ee.O, { id: "QMWU5M" }) }), (0, i.jsx)(q.f, { justifyContent: "start", variant: "ghost", size: "sm", fontWeight: "medium", leftIcon: (0, i.jsx)(Z.f, { icon: J.Vo }), onClick: c2, children: (0, i.jsx)(ee.O, { id: "jMeFHt" }) })] })] }) })] });
  };
  var ed = e.i(208408), ec = e.i(676828), ef = e.i(402818), eu = e.i(103104);
  e.i(58124);
  var eh = e.i(865594), ep = e.i(96265);
  let ex = (e3, i2) => e3.find((e4) => e4.value === i2)?.label, em = (0, l.memo)(function({ value: e3, onChange: t2, harnessModels: r2, isDisabled: s2 = false }) {
    let o2 = (0, l.useRef)(null), [a2, d2] = (0, l.useState)(false), [c2, f2] = (0, l.useState)({ x: 0, y: 0 }), u2 = (0, n.W)("gray.500", "gray.400"), h2 = r2.models, p2 = (0, l.useMemo)(() => (0, ep.s)(e3, r2), [e3, r2]), x2 = (0, l.useMemo)(() => (0, ep.A)(p2, r2), [p2, r2]);
    (0, l.useEffect)(() => {
      p2 !== e3 && t2(p2);
    }, [p2, t2, e3]);
    let m2 = x2.model ?? r2.defaultModel, g2 = ex(h2, m2) ?? m2, j2 = (0, l.useMemo)(() => {
      var e4;
      let n2, l2, s3, o3, a3 = (e6, t3) => (0, i.jsxs)(z.f, { children: [(0, i.jsx)(V.f, { fontSize: "2xs", color: u2, lineHeight: "short", children: e6 }), (0, i.jsx)(V.f, { fontSize: "sm", lineHeight: "short", children: t3 })] });
      return [...(0, ep.i)(h2).flatMap((e6) => [{ key: `model-group-${e6.provider}`, title: e6.label }, ...e6.options.map((e7) => ({ key: `model-${e7.value}`, label: e7.label, check: m2 === e7.value, onClick: () => t2({ ...p2, model: e7.value }) }))]), { divider: true }, { key: "compaction", label: a3("Compaction model", ex(h2, x2.supportModels?.compaction) ?? "Default"), items: (e4 = "compaction", n2 = x2.supportModels?.[e4], [{ key: `${e4}-default`, label: "Default (match main model)", check: !n2, onClick: () => t2((0, ep.G)(p2, e4, void 0)) }, ...(0, ep.i)(h2).flatMap((i2) => [{ key: `${e4}-group-${i2.provider}`, title: i2.label }, ...i2.options.map((i3) => ({ key: `${e4}-${i3.value}`, label: i3.label, check: n2 === i3.value, onClick: () => t2((0, ep.G)(p2, e4, i3.value)) }))])]) }, { divider: true }, { key: "writer", label: a3("Card writer", ex(h2, p2.subagentModels?.writer?.model) ?? "Default"), items: [{ key: "writer-default", label: "Default (match main model)", check: !(l2 = p2.subagentModels?.writer?.model), onClick: () => t2((0, ep.S)(p2, "writer", { model: void 0 })) }, ...(0, ep.i)(h2).flatMap((e6) => [{ key: `writer-group-${e6.provider}`, title: e6.label }, ...e6.options.map((e7) => ({ key: `writer-${e7.value}`, label: e7.label, check: l2 === e7.value, onClick: () => t2((0, ep.S)(p2, "writer", { model: e7.value })) }))])] }, { key: "writer-thinking", label: a3("Card writer thinking", (0, ep.h)(p2.subagentModels?.writer?.thinking) ?? "Model default"), items: [{ key: "writer-thinking-default", label: "Model default", check: !(s3 = p2.subagentModels?.writer?.thinking), onClick: () => t2((0, ep.S)(p2, "writer", { thinking: void 0 })) }, ...ep.f.map((e6) => ({ key: `writer-thinking-${e6}`, label: (0, ep.h)(e6) ?? e6, check: s3 === e6, onClick: () => t2((0, ep.S)(p2, "writer", { thinking: e6 })) }))] }, { key: "image", label: a3("Image model", (0, ep.$)(r2.imageModels, p2.imageModel) ?? (0, ep.r)(r2.defaultImageModel)), items: (o3 = p2.imageModel, [{ key: "image-default", label: (0, ep.r)(r2.defaultImageModel), check: !o3, onClick: () => t2((0, ep.O)(p2, void 0)) }, ...(0, ep.D)(r2.imageModels).map((e6) => ({ key: `image-${e6.value}`, label: e6.label, check: o3 === e6.value, onClick: () => t2((0, ep.O)(p2, e6.value)) }))]) }];
    }, [p2, x2, t2, u2, m2, h2, r2.imageModels, r2.defaultImageModel]);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(q.f, { ref: o2, size: "xs", variant: "ghost", fontWeight: "medium", color: "gray.500", isDisabled: s2, leftIcon: (0, i.jsx)(Z.f, { icon: J.$R }), rightIcon: (0, i.jsx)(Z.f, { icon: J.dH }), onClick: () => {
      let e4 = o2.current?.getBoundingClientRect();
      e4 && (f2({ x: e4.left, y: e4.top }), d2(true));
    }, children: g2 }), (0, i.jsx)(eh.f, { menuItems: j2, size: "xs", isOpen: a2, position: c2, onClose: () => d2(false) })] });
  }), eg = (0, l.memo)(function({ value: e3, onChange: t2, harnessModels: r2, isDisabled: s2 = false }) {
    let o2 = (0, l.useRef)(null), [a2, d2] = (0, l.useState)(false), [c2, f2] = (0, l.useState)({ x: 0, y: 0 }), u2 = (0, n.W)("gray.500", "gray.400"), h2 = (0, ep.s)(e3, r2), p2 = h2.thinkingLevel ?? (0, ep.E)(h2.model ?? r2.defaultModel, r2.models), x2 = (0, ep.h)(p2) ?? p2, m2 = (0, l.useMemo)(() => ep.v.map((e4) => ({ key: `thinking-${e4}`, label: (0, ep.h)(e4) ?? e4, check: p2 === e4, onClick: () => {
      t2({ ...h2, thinkingLevel: e4 });
    } })), [p2, e3, t2]);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(q.f, { ref: o2, size: "xs", variant: "ghost", fontWeight: "medium", color: u2, isDisabled: s2, leftIcon: (0, i.jsx)(Z.f, { icon: J.NO }), rightIcon: (0, i.jsx)(Z.f, { icon: J.dH }), onClick: () => {
      let e4 = o2.current?.getBoundingClientRect();
      e4 && (f2({ x: e4.left, y: e4.top }), d2(true));
    }, children: x2 }), (0, i.jsx)(eh.f, { menuItems: m2, size: "xs", isOpen: a2, position: c2, onClose: () => d2(false) })] });
  });
  var ej = e.i(134939), ev = e.i(599899);
  let eb = ({ title: e3, description: t2, children: l2 }) => {
    let r2 = (0, n.W)("gray.500", "gray.400");
    return (0, i.jsxs)(Q.f, { justify: "space-between", align: "center", spacing: 4, children: [(0, i.jsxs)(z.f, { minW: 0, children: [(0, i.jsx)(V.f, { fontSize: "sm", fontWeight: "medium", children: e3 }), (0, i.jsx)(V.f, { fontSize: "xs", color: r2, children: t2 })] }), (0, i.jsx)(z.f, { flexShrink: 0, children: l2 })] });
  }, ey = (0, l.memo)(() => {
    let e3 = (0, ej.k)(), [l2, r2] = (0, u.E)(), s2 = (0, ev.f)(e3), o2 = (0, n.W)("white", "gray.800"), a2 = (0, n.W)("gray.500", "gray.400"), d2 = (0, n.W)("gray.200", "whiteAlpha.200");
    return (0, i.jsx)(t.f, { align: "center", justify: "center", h: "100%", p: 6, children: (0, i.jsxs)(t.f, { direction: "column", w: "100%", maxW: "560px", p: 6, bg: o2, borderRadius: "2xl", borderWidth: "1px", borderColor: d2, boxShadow: "lg", children: [(0, i.jsxs)(Y.f, { spacing: 1, mb: 5, children: [(0, i.jsx)(ec.f, { size: "md", children: (0, i.jsx)(ee.O, { id: "IX6NtY", values: { AGENT_PROPER_NOUN: eu.Hq } }) }), (0, i.jsx)(V.f, { fontSize: "sm", color: a2, children: e3 ? "The models the Custom preset runs. Applies to your next new chat on this device when the composer is set to Custom." : (0, i.jsx)(ee.O, { id: "-ssGop" }) })] }), e3 && (0, i.jsxs)(Y.f, { spacing: 4, children: ["unavailable" === s2.status && (0, i.jsx)(V.f, { fontSize: "sm", color: "red.500", children: "Couldn't load models. Please try again later." }), "ready" === s2.status && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(eb, { title: "Model", description: "Primary model, plus optional compaction and card writer models.", children: (0, i.jsx)(em, { value: l2, onChange: r2, harnessModels: s2.models }) }), (0, i.jsx)(ef.f, { borderColor: d2 }), (0, i.jsx)(eb, { title: "Thinking level", description: "How much the agent reasons before responding.", children: (0, i.jsx)(eg, { value: l2, onChange: r2, harnessModels: s2.models }) })] })] })] }) });
  });
  ey.displayName = "AgentSettingsView";
  var ek = e.i(754796);
  let ew = ({ title: e3, onBack: l2, children: r2 }) => {
    let s2 = (0, n.W)((0, es.u)("surface"), "gray.800"), o2 = (0, E.M)().canvas;
    return (0, i.jsxs)(t.f, { direction: "column", position: "fixed", inset: 0, zIndex: 1200, bg: o2, children: [(0, i.jsxs)(t.f, { align: "center", px: 2, h: "56px", flexShrink: 0, bg: s2, boxShadow: "sm", children: [(0, i.jsx)(U.f, { "aria-label": x.X._({ id: "vDNvbY" }), icon: (0, i.jsx)(Z.f, { icon: J.GZ }), variant: "ghost", onClick: l2 }), (0, i.jsx)(ec.f, { size: "sm", px: 1, children: e3 })] }), (0, i.jsx)(z.f, { flex: 1, minH: 0, overflowY: "auto", children: r2 })] });
  }, eS = ({ view: e3, onBack: t2, onDeleted: n2 }) => "settings" === e3 ? (0, i.jsx)(ew, { title: x.X._({ id: "ow0Gkx" }), onBack: t2, children: (0, i.jsx)(ey, {}) }) : (0, i.jsx)(ew, { title: x.X._({ id: "Ck5DX5" }), onBack: t2, children: (0, i.jsx)(ek.f, { onDeleted: n2 }) });
  var eC = e.i(862462), e_ = e.i(491243), eA = e.i(352153), eO = e.i(900515), eI = e.i(633558), eM = e.i(549971), eT = e.i(84178);
  let eR = ({ onOpenSidebar: e3, connectError: n2 = null }) => {
    let l2 = (0, a.j)(), r2 = (0, y.h)(), s2 = async (e4) => {
      let i2 = await l2.startChat(e4.content, e4.modelConfig ?? void 0, (0, eT.Z)(eT.K), { powerLevel: e4.preset, destinationFolder: e4.destinationFolder ?? void 0, brandId: e4.sessionBrandId ?? void 0 });
      r2.resetSubmission(), (0, eM.f)(e4, i2);
    };
    return (0, i.jsxs)(t.f, { direction: "column", h: "100dvh", children: [(!(0, D.Q)() || n2) && (0, i.jsx)(B.M, { onOpenSidebar: (0, D.Q)() ? () => (0, L.M)({ type: "agent_open_sidebar" }) : e3, title: x.X._({ id: "IGwmVC" }) }), (0, i.jsx)(z.f, { flex: 1, minH: 0, overflowY: "auto", overflowX: "clip", px: 4, children: (0, i.jsx)(t.f, { direction: "column", minH: "100%", pb: 4, children: (0, i.jsx)(eI.f, { onSend: s2, route: N.i.Agents, connectError: n2 }) }) })] });
  }, eW = ({ scaleLegacyCardsToFit: e3 }) => {
    let n2, r2 = (0, a.j)(), s2 = (0, a.H)((e4) => e4.client), c2 = (0, a.H)((e4) => e4.handle), f2 = (0, a.H)((e4) => e4.filesClient), u2 = (0, a.H)((e4) => e4.filesManager), h2 = (0, a.H)((e4) => e4.connStatus), p2 = (0, a.H)((e4) => e4.connectError), x2 = (0, a.H)((e4) => e4.selectedId), { chats: m2, error: g2 } = (0, o.L)(), j2 = (0, o.M)(), v2 = (0, o.i)(x2), b2 = (0, a.H)((e4) => e4.routerReady), y2 = (0, a.H)((e4) => e4.pendingMessage), k2 = (n2 = (0, a.j)(), (0, l.useCallback)((e4) => {
      e4 === n2.store.getState().selectedId && n2.select(null);
    }, [n2])), { query: w2 } = (0, d.useRouter)(), S2 = (0, D.Q)() && "true" === w2.onboardingGeneration, [C2, _2] = (0, l.useState)(false), [O2, I2] = (0, l.useState)(null), M2 = () => {
      g2 && j2(eA.A.Active), _2(true);
    }, T2 = !b2 || !!x2 && (0, eO.G)(h2), R2 = c2 && s2 && f2 && u2 ? { handle: c2, client: s2, filesClient: f2, filesManager: u2 } : null, W2 = v2?.title, z2 = (0, A.c)(R2 ? R2.handle.sessionId : x2, y2?.sessionId ?? null), E2 = (e4) => {
      I2(e4), _2(false);
    };
    return (0, i.jsxs)(i.Fragment, { children: [R2 || y2 ? (0, i.jsx)(eE, { pending: R2 ? null : y2, scaleLegacyCardsToFit: e3, onOpenSidebar: M2, children: (t2) => R2 && (0, i.jsx)(G.f, { client: R2.client, handle: R2.handle, files: R2.filesClient, filesManager: R2.filesManager, scaleLegacyCardsToFit: e3, title: W2, onOpenSidebar: M2, onboardingGeneration: S2, chatSheet: t2 }) }, z2) : T2 ? (0, i.jsxs)(t.f, { direction: "column", h: "100dvh", children: [(0, i.jsx)(B.M, { onOpenSidebar: (0, D.Q)() ? () => (0, L.M)({ type: "agent_open_sidebar" }) : M2 }), (0, i.jsx)(t.f, { align: "center", justify: "center", flex: 1, minH: 0, children: (0, i.jsx)($.f, { color: "purple.500" }) })] }) : (0, i.jsx)(eR, { onOpenSidebar: M2, connectError: x2 ? p2 ?? { kind: "unknown", message: "" } : null }), O2 && (0, i.jsx)(eS, { view: O2, onBack: () => I2(null), onDeleted: k2 }), (0, i.jsx)(ea, { isOpen: C2, onClose: () => _2(false), sessions: m2, error: g2, selectedId: x2, onSelect: (e4) => {
      I2(null), r2.select(e4), _2(false);
    }, onNewChat: () => {
      I2(null), r2.select(null), _2(false);
    }, onOpenSettings: () => E2("settings"), onOpenArchived: () => E2("archived") })] });
  }, ez = () => void 0, e$ = async () => void 0, eE = ({ pending: e3, scaleLegacyCardsToFit: t2, onOpenSidebar: n2, children: r2 }) => {
    let s2 = (0, P.L)(), o2 = (0, H.h)(), { isCollapsed: a2, handleExpand: d2 } = o2, c2 = (0, l.useMemo)(() => /* @__PURE__ */ new Map(), []), f2 = { runtime: (0, l.useMemo)(() => ({ workspace: null, form: null, stage: { liveEditorPane: 0, scaleLegacyCardsToFit: t2, openTab: ez, isHostAgentOpen: true, onOpenHostAgent: d2 } }), [d2, t2]), shownFile: null, describers: c2, replaceRef: ez, replaceLabel: ez, onBack: ez, sheetOpen: false, onSheetClose: ez, chat: e3 ? (0, i.jsxs)(z.f, { pt: eC.P, children: [(0, i.jsx)(e_.S, { pending: e3 }), (0, i.jsx)(e_.k, { line: e3.setupLine })] }) : null, onOpenSidebar: n2, hideHeader: (0, D.Q)(), composer: (0, i.jsx)(X.f, { kbInset: s2, isCollapsed: a2, onExpand: d2, onSubmit: e$, disabled: true, sendDisabled: true, sessionId: null, client: null, placeholder: (0, e_.H)(), collapsedPlaceholder: (0, e_.H)() }) };
    return (0, i.jsx)(ed.W, { sessionless: f2, children: r2(o2) });
  }, eH = ({ scaleLegacyCardsToFit: e3 }) => {
    let t2 = (0, E.M)().canvas;
    return (0, i.jsx)(z.f, { h: "100dvh", bg: t2, overflowX: "clip", children: (0, i.jsx)(eW, { scaleLegacyCardsToFit: e3 }) });
  }, eF = ({ scaleLegacyCardsToFit: e3 }) => (0, i.jsx)(F.p, { children: (0, i.jsx)(eH, { scaleLegacyCardsToFit: e3 }) });
  var eP = e.i(958678);
  e.i(144786);
  var eL = e.i(849187), eN = e.i(201491), eD = e.i(329434), eX = e.i(708848);
  let eG = () => {
    let e3 = (0, eL.S)("browserTabTitleForAgentStatus"), t2 = (0, a.j)(), n2 = (0, a.H)((e4) => e4.client), r2 = (0, a.H)((e4) => e4.handle?.sessionId ?? null), s2 = (0, a.H)((e4) => e4.selectedId), d2 = (0, o.i)(s2)?.title || eu.Wk, c2 = (0, eX.L)(n2, r2, ["isStreaming"])?.isStreaming ?? false, [f2, u2] = (0, l.useState)(null);
    (0, eD.f)(t2.store, e3, (e4, i2, t3) => {
      "hidden" === document.visibilityState && u2({ sessionId: t3, kind: e4 });
    }), (0, l.useEffect)(() => {
      if (!f2) return;
      let e4 = () => {
        "visible" === document.visibilityState && u2(null);
      };
      return document.addEventListener("visibilitychange", e4), () => document.removeEventListener("visibilitychange", e4);
    }, [f2]);
    let h2 = f2?.sessionId === r2 ? f2.kind : null, p2 = null, m2 = null;
    if (h2 ? (p2 = ((e4) => {
      switch (e4) {
        case "outline":
          return x.X._({ id: "POViRH" });
        case "deck":
          return x.X._({ id: "cpMcat", values: { GAMMA_ARTIFACT_PROPER_NOUN: eu.rS } });
      }
    })(h2), m2 = "ready") : c2 && (p2 = x.X._({ id: "MR-IJu" }), m2 = "working"), !e3) return null;
    let g2 = m2 ? (0, eN.f)(m2) : null;
    return (0, i.jsxs)(eP.default, { children: [(0, i.jsx)("title", { children: p2 ? `${d2} \xB7 ${p2}` : d2 }), g2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)("link", { rel: "icon", type: "image/svg+xml", href: g2.light }, "favicon"), (0, i.jsx)("link", { rel: "icon", type: "image/svg+xml", href: g2.dark, media: "(prefers-color-scheme: dark)" }, "favicon-dark"), (0, i.jsx)("link", { rel: "icon", type: "image/svg+xml", href: g2.light, media: "(prefers-color-scheme: light)" }, "favicon-light")] })] });
  };
  var eB = e.i(105725), eq = e.i(944445), eQ = e.i(5e4), eU = e.i(655650), eK = e.i(143397), eY = e.i(480850), eV = e.i(942560), eJ = e.i(267222), eZ = e.i(256266);
  e.i(905506);
  var e0 = e.i(45652);
  let e1 = () => {
    let e3 = (0, a.H)((e4) => e4.handle), t2 = (0, a.H)((e4) => e4.pendingMessage), n2 = (0, g.g)(j.m);
    return (0, i.jsx)(W.f, { workspaceId: n2 ?? null, showTitleRow: !(e3 || t2), children: (0, i.jsx)(A.f, { scaleLegacyCardsToFit: eY.m }) });
  }, e2 = () => {
    let e3 = (0, n.W)("gray.50", "gray.900");
    return (0, i.jsx)(t.f, { h: "100dvh", w: "100%", bg: e3, children: (0, i.jsx)(s.f, {}) });
  }, e5 = ({ authLoading: e3 }) => {
    (0, eq.$)();
    let { loading: t2 } = (0, o.L)(), n2 = (0, a.H)((e4) => e4.routerReady), r2 = (0, a.H)((e4) => e4.pendingMessage), s2 = ((e4) => {
      let i2 = (0, d.useRouter)(), t3 = (0, g.g)(j.m), n3 = (0, y.h)(), r3 = (0, y.n)((e6) => e6.task?.key === "remix"), [s3] = (0, m.B7)(), o2 = (0, h.f)(), [a2, c2] = (0, l.useState)(null), f2 = "string" == typeof i2.query.template ? i2.query.template : null, u2 = e4 && i2.isReady && !!t3 && !i2.query.session;
      return (0, l.useEffect)(() => {
        if (!f2) return void c2(null);
        if (!u2 || a2 === f2) return;
        let e6 = false;
        return (async () => {
          try {
            let { base: i3, theme: t5 } = (0, S.f)(f2), l2 = (0, w.y)(i3).filter((e7) => null !== (0, w.L)(e7)), a3 = await Promise.all(l2.map((e7) => (0, C.L)(e7)));
            if (e6) return;
            let d2 = a3.find((e7) => null !== e7);
            if (!d2 && i3 && !i3.startsWith("gamma:")) {
              let { data: t6 } = await s3({ variables: { id: i3 } });
              if (e6) return;
              if (t6?.currentPage) {
                let { file: e7, page: i4 } = t6.currentPage;
                d2 = { id: e7.id, ari: e7.isTemplate ? (0, w.F)(e7.id) : (0, v.R)(e7.id, i4.id), name: e7.title ?? x.X._({ id: "wja8aL" }), previewUrl: e7.previewUrl, canvasCards: i4.canvasCards ?? void 0 };
              }
            }
            if (d2) if ("gamma" === (0, w.L)(d2.ari ?? d2.id)) n3.replaceGamma((0, b.G)((0, v.T)(d2))), n3.setTask({ key: "remix", subtask: null });
            else {
              let e7 = (0, k.f)(d2);
              n3.replaceDesign((0, b.V)({ ...e7, templateRef: (0, p.f)({ base: e7.templateRef, theme: t5 }) })), r3 && n3.setTask(null);
            }
            else o2({ status: "error", title: x.X._({ id: "NYV19H" }) });
          } catch {
            if (e6) return;
            o2({ status: "error", title: x.X._({ id: "Qk5SKm" }) });
          }
          c2(f2);
          let t4 = { ...i2.query };
          delete t4.template, i2.replace({ pathname: i2.pathname, query: t4 }, void 0, { shallow: true });
        })(), () => {
          e6 = true;
        };
      }, [n3, s3, u2, r3, i2, a2, f2, o2]), u2 && !!f2 && a2 !== f2;
    })(!e3);
    (() => {
      let e4 = (0, d.useRouter)(), i2 = (0, f.f)(), { sandboxTemplate: t3, sandboxSlot: n3, sandboxBuiltAt: r3 } = e4.query, s3 = "string" == typeof t3 ? t3 : null, o2 = "string" == typeof n3 ? n3 : null, a2 = "string" == typeof r3 ? r3 : null;
      (0, l.useEffect)(() => {
        if (null === s3 || !e4.isReady || !i2 || "production" === c.S.APPLICATION_ENVIRONMENT) return;
        if ("" === s3.trim()) u.w.set(null);
        else {
          let e6 = (0, u.q)({ template: s3.trim(), slot: o2?.trim(), expiresAt: (0, u.u)(a2?.trim()) });
          e6 && u.w.set(e6);
        }
        let t4 = { ...e4.query };
        delete t4.sandboxTemplate, delete t4.sandboxSlot, delete t4.sandboxBuiltAt, e4.replace({ pathname: e4.pathname, query: t4 }, void 0, { shallow: true });
      }, [a2, i2, e4, o2, s3]);
    })();
    let { getPassword: A2 } = (0, eQ.f)(), O2 = (0, l.useMemo)(() => (0, eJ.f)(A2), [A2]), [I2] = (0, l.useState)(() => (0, eZ.r)() || (0, D.Q)());
    return e3 || t2 && !r2 || !n2 || s2 ? (0, i.jsx)(e2, {}) : I2 ? (0, i.jsx)(_.t, { renderDoc: eV.I, renderHtmlFile: O2, children: (0, i.jsx)(eF, { scaleLegacyCardsToFit: eY.m }) }) : (0, i.jsx)(_.t, { renderDoc: eV.P, renderHtmlFile: O2, renderPagesNav: eV.d, children: (0, i.jsx)(R, { children: (0, i.jsx)(e1, {}) }) });
  }, e8 = ({ authLoading: e3 }) => (0, i.jsxs)(a.J, { clientSchemaVersion: eU.f, children: [(0, i.jsx)(eG, {}), (0, i.jsx)(e5, { authLoading: e3 })] });
  e.s(["default", 0, () => {
    let e3 = (0, e0.Q)(), t2 = (0, eK.f)(), n2 = (0, eB.$)();
    return e3 && n2 && "loggedOut" !== t2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(r.d, {}), (0, i.jsx)(e8, { authLoading: "loading" === t2 })] }) : null;
  }], 99720);
}, 942560, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), n = e.i(349904), l = e.i(918228), r = e.i(887527), s = e.i(358280), o = e.i(168489);
  let a = ({ error: e2, retry: o2 }) => e2 ? (0, i.jsx)(n.V, { flex: 1, w: "100%", h: "100%", minH: 0, p: 6, children: (0, i.jsxs)(l.f, { spacing: 3, textAlign: "center", children: [(0, i.jsx)(r.f, { fontWeight: "medium", children: (0, i.jsx)(s.O, { id: "rtTt0T" }) }), (0, i.jsx)(t.f, { type: "button", size: "sm", variant: "outline", onClick: o2, children: (0, i.jsx)(s.O, { id: "Fs4nt0" }) })] }) }) : null, d = (0, o.default)(() => e.A(787983).then((e2) => e2.EmbeddedDocEditor), { loadableGenerated: { modules: [903583] }, ssr: false, loading: a }), c = (0, o.default)(() => e.A(383967).then((e2) => e2.EmbeddedPagesNav), { loadableGenerated: { modules: [551763] }, ssr: false }), f = (0, o.default)(() => e.A(787983).then((e2) => e2.MinimalEmbeddedDocEditor), { loadableGenerated: { modules: [903583] }, ssr: false, loading: a });
  e.s(["P", 0, ({ fileId: e2, docId: t2, isHostAgentOpen: n2, onOpenHostAgent: l2, canPickCardForAgent: r2, canToggleAgentEditing: s2, canAddCardWithAgent: o2, canEditImageWithAgent: a2, exportRequestId: c2, onExportRequestHandled: f2, onEditorReady: u, onFileThemeReady: h, syncModeWithUrl: p = false }) => (0, i.jsx)(d, { fileId: e2, docId: t2, isHostAgentOpen: n2, onOpenHostAgent: l2, canPickCardForAgent: r2, canToggleAgentEditing: s2, canAddCardWithAgent: o2, canEditImageWithAgent: a2, exportRequestId: c2, onExportRequestHandled: f2, onEditorReady: u, onFileThemeReady: h, syncModeWithUrl: p }, t2), "d", 0, (e2) => (0, i.jsx)(c, { ...e2 }), "I", 0, ({ fileId: e2, docId: t2, exportRequestId: n2, onExportRequestHandled: l2, onEditorReady: r2, onFileThemeReady: s2, syncModeWithUrl: o2 = false }) => (0, i.jsx)(f, { fileId: e2, docId: t2, exportRequestId: n2, onExportRequestHandled: l2, onEditorReady: r2, onFileThemeReady: s2, syncModeWithUrl: o2 }, t2)]);
}, 267222, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), n = e.i(349904), l = e.i(147349), r = e.i(918228), s = e.i(887527), o = e.i(358280), a = e.i(168489), d = e.i(103104);
  let c = (0, a.default)(() => e.A(823727).then((e2) => e2.HtmlFilePane), { loadableGenerated: { modules: [176732] }, ssr: false, loading: ({ error: e2, retry: a2 }) => e2 ? (0, i.jsx)(n.V, { h: "100%", p: 6, children: (0, i.jsxs)(r.f, { spacing: 3, textAlign: "center", children: [(0, i.jsx)(s.f, { fontWeight: "medium", children: (0, i.jsx)(o.O, { id: "jTTNYN", values: { GAMMA_ARTIFACT_PROPER_NOUN: d.rS } }) }), (0, i.jsx)(t.f, { type: "button", size: "sm", variant: "outline", onClick: a2, children: (0, i.jsx)(o.O, { id: "NN719x" }) })] }) }) : (0, i.jsx)(n.V, { h: "100%", children: (0, i.jsx)(l.f, { size: "lg" }) }) });
  e.s(["f", 0, (e2) => function({ docId: t2, ownsDocumentActions: n2 }) {
    return (0, i.jsx)(c, { docId: t2, password: e2(t2), ownsDocumentActions: n2 }, t2);
  }]);
}]);
