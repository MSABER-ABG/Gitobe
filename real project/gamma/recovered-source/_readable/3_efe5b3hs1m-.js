;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "72ee28a2-0cd0-a6a2-b329-153d54dcfe9a");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 849959, 411977, 228409, 511951, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(794229), r = e.i(408500), n = e.i(713225), o = e.i(18296), l = e.i(865799), a = e.i(428683), s = e.i(555145), d = e.i(864860), c = e.i(147349), u = e.i(887527), f = e.i(809701), p = e.i(892194), h = e.i(879913), x = e.i(530521), m = e.i(654656), g = e.i(524473), b = e.i(541075);
  e.i(709366);
  var v = e.i(230565);
  e.i(574930);
  var y = e.i(358756), j = e.i(358280), w = e.i(408122), S = e.i(191788), k = e.i(856901), _ = e.i(527799), C = e.i(721145), A = e.i(208969), $ = e.i(139286);
  e.s(["f", () => $.F], 411977);
  var $ = $, z = $, W = e.i(37519);
  e.i(323641);
  var E = e.i(829789);
  let I = (e2) => {
    if (e2.name !== E.f.Bash) return { emphasis: e2.name };
    let t2 = (0, z.s)(e2);
    if (null !== t2 && (0, W.f)(t2.tool)) {
      let i3 = (0, $.F)(e2, t2.tool.bin);
      if (null !== i3) {
        let e3 = [i3.bin, i3.command].filter((e4) => e4.length > 0).join(" ");
        return { pill: E.f.Bash, ...e3.length > 0 ? { emphasis: e3 } : {} };
      }
    }
    let i2 = ((e3) => {
      if ("string" != typeof e3) return;
      let t3 = e3.trim().split(/\s+/)[0];
      return void 0 !== t3 && t3.length > 0 ? t3 : void 0;
    })((0, A.f)(e2).command);
    return { pill: E.f.Bash, ...void 0 !== i2 ? { emphasis: i2 } : {} };
  };
  e.s(["f", 0, I], 228409);
  var R = e.i(24951);
  let T = ({ children: e2 }) => {
    let i2 = (0, p.W)((0, R.u)("warm2"), "gray.500");
    return (0, t.jsx)(u.f, { fontSize: "10px", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "0.05em", color: i2, mb: 0.5, children: e2 });
  }, M = ({ label: e2, text: i2, nowrap: r2 = false }) => {
    let n2 = (0, p.W)((0, R.u)("warm2"), "gray.500"), o2 = (0, p.W)((0, R.u)("canvas2"), "elevation.2"), l2 = i2.length > 5e4, s2 = l2 ? i2.slice(0, 5e4) : i2, d2 = (0, S.useRef)(null), [c2, f2] = (0, S.useState)({ x: false, y: false });
    return (0, S.useEffect)(() => {
      let e3 = d2.current;
      if (!e3) return;
      let t2 = () => {
        let t3 = e3.scrollWidth > e3.clientWidth, i4 = e3.scrollHeight > e3.clientHeight;
        f2((e4) => e4.x === t3 && e4.y === i4 ? e4 : { x: t3, y: i4 });
      };
      if (t2(), "u" < typeof ResizeObserver) return;
      let i3 = new ResizeObserver(t2);
      return i3.observe(e3), () => i3.disconnect();
    }, [i2]), (0, t.jsxs)(a.f, { children: [(0, t.jsx)(T, { children: e2 }), (0, t.jsxs)(a.f, { ref: d2, p: 2, bg: o2, borderRadius: "md", fontSize: "xs", fontFamily: "mono", whiteSpace: r2 ? "pre" : "pre-wrap", maxH: "360px", overflowY: "auto", overflowX: r2 ? "auto" : void 0, sx: { overscrollBehaviorY: c2.y ? "contain" : "auto", overscrollBehaviorX: c2.x ? "contain" : "auto" }, children: [s2, l2 && (0, t.jsx)(u.f, { as: "span", color: n2, children: `
\u2026 truncated (${i2.length.toLocaleString()} chars total)` })] })] });
  };
  var F = e.i(862462), O = $;
  let P = /* @__PURE__ */ new Set(["SKILL.md", "README.md", "index.ts", "index.tsx", "index.js", "__init__.py"]);
  function H(e2) {
    if (!e2) return e2;
    let t2 = e2.replace(/\/+$/, "").split("/"), i2 = t2[t2.length - 1] || e2;
    return P.has(i2) && t2.length >= 2 ? `${t2[t2.length - 2]}/${i2}` : i2;
  }
  function L(...e2) {
    for (let t2 of e2) if ("string" == typeof t2 && t2.length > 0) return t2;
    return "";
  }
  var B = e.i(217128), X = e.i(752190), D = e.i(142981), K = e.i(963185), N = e.i(200685), q = e.i(163007);
  let U = "orange.600", Q = { unclaimed: void 0, started: "blue.500", startedAndEnded: "purple.500", ended: "pink.500", correlated: "green.500" }, V = ({ disposition: e2 }) => (0, t.jsx)(s.f, { spacing: 1, flexShrink: 0, children: ((e3) => {
    if ("unclaimed" === e3.kind) return [{ kind: "unclaimed", icon: g._j, label: w.X._({ id: "PADygT" }) }];
    let t2 = e3.activityType;
    if ("started" === e3.kind) return e3.ended ? [{ kind: "startedAndEnded", icon: g.op, label: w.X._({ id: "ay_Hm8", values: { activityType: t2 } }) }] : [{ kind: "started", icon: g.$E, label: w.X._({ id: "9Ic_CF", values: { activityType: t2 } }) }];
    let i2 = { kind: "correlated", icon: g.dl, label: w.X._({ id: "bRYiR-", values: { activityType: t2 } }) };
    return e3.ended ? [i2, { kind: "ended", icon: g.qw, label: w.X._({ id: "hBEQap", values: { activityType: t2 } }) }] : [i2];
  })(e2).map((e3) => (0, t.jsx)(f.f, { label: e3.label, openDelay: 300, children: (0, t.jsx)(a.f, { display: "inline-flex", color: Q[e3.kind], "aria-label": e3.label, "data-testid": `debug-tool-call-disposition-${e3.kind}`, children: (0, t.jsx)(b.f, { icon: e3.icon, fontSize: "11px" }) }) }, e3.kind)) }), Y = ({ isExpanded: e2 }) => {
    let i2 = (0, h.f)();
    return (0, t.jsx)(a.f, { flexShrink: 0, fontSize: "12px", color: (0, R.u)("warm2"), transition: (0, X.a)(i2), transform: e2 ? "rotate(180deg)" : "rotate(0deg)", children: (0, t.jsx)(b.f, { icon: g.dH }) });
  }, J = ({ entry: e2 }) => (0, t.jsx)(n.f, { border: "none", bg: "transparent", "data-testid": "debug-thinking-row", children: ({ isExpanded: i2 }) => (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(r.f, { px: "6px", mx: "-6px", w: "calc(100% + 12px)", h: `${D.j}px`, borderRadius: `${D.o}px`, fontSize: "13px", bg: "transparent", color: (0, R.u)("warm"), _hover: { bg: "transparent", color: (0, R.u)("ink") }, _expanded: { bg: "transparent" }, children: (0, t.jsxs)(s.f, { spacing: 2, w: "100%", minW: 0, align: "center", children: [(0, t.jsx)(a.f, { w: "12px", h: "12px", flex: "none", display: "grid", children: (0, t.jsx)(b.f, { icon: g.G9, fontSize: "12px" }) }), e2.streaming ? (0, t.jsx)(_.f, { as: "span", showLoadingIcon: false, fontFamily: "mono", fontSize: "12px", children: (0, t.jsx)(j.O, { id: "dIrFiA" }) }) : (0, t.jsx)(u.f, { as: "span", fontFamily: "mono", fontWeight: "medium", fontSize: "12px", children: (0, t.jsx)(j.O, { id: "dIrFiA" }) }), (0, t.jsx)(d.f, {}), (0, t.jsx)(Y, { isExpanded: i2 })] }) }), (0, t.jsx)(o.f, { px: 0, pt: 0, pb: 2, children: (0, t.jsx)(a.f, { ms: 6, fontSize: "sm", children: (0, t.jsx)(C.f, { content: e2.thinking }) }) })] }) }), G = ({ call: e2 }) => {
    var i2;
    let h2, { raw: x2, result: j2, disposition: k2 } = e2, { pill: _2, emphasis: C2 } = I(x2), A2 = (0, y.f)(x2.arguments), { detail: $2 } = (function(e3, t2) {
      let i3 = (0, O.P)(t2);
      switch (e3) {
        case "bash": {
          let e4 = "string" == typeof i3.command ? i3.command.slice(0, 80) : "";
          return { icon: g.xN, label: "Bash", detail: e4 || void 0 };
        }
        case "read": {
          let e4 = L(i3.file_path, i3.path), t3 = "number" == typeof i3.offset ? `:${i3.offset}${"number" == typeof i3.limit ? `-${i3.offset + i3.limit}` : ""}` : "";
          return { icon: g.rq, label: "Read", detail: e4 ? `${H(e4)}${t3}` : void 0 };
        }
        case "edit": {
          let e4 = L(i3.file_path, i3.path);
          return { icon: g.cm, label: "Edited", detail: e4 ? H(e4) : void 0 };
        }
        case "write": {
          let e4 = L(i3.file_path, i3.path);
          return { icon: g.qt, label: "Wrote", detail: e4 ? H(e4) : void 0 };
        }
        case "grep": {
          let e4 = i3.pattern;
          return { icon: g.CL, label: "Grep", detail: e4 ? String(e4) : void 0 };
        }
        case "find":
        case "ls": {
          let t3 = L(i3.path);
          return { icon: g.jG, label: "ls" === e3 ? "List" : "Find", detail: t3 ? (function(e4) {
            if (!e4) return e4;
            let t4 = e4.replace(/\/+$/, "").split("/");
            return t4[t4.length - 1] || e4;
          })(t3) : void 0 };
        }
        case "search_help_center":
          return { icon: g.CL, label: w.X._({ id: "K3jNeK" }), detail: L(i3.query)?.slice(0, 80) };
        case "icon_search":
        case "web_search": {
          let t3 = L(i3.query);
          return { icon: g.CL, label: "icon_search" === e3 ? "Search icons" : "Search", detail: t3 ? t3.slice(0, 80) : void 0 };
        }
        case "media_download": {
          let e4 = Array.isArray(i3.refs) ? i3.refs.length : 0;
          return { icon: g.zP, label: "Download library images", detail: e4 ? `${e4} image${1 === e4 ? "" : "s"}` : void 0 };
        }
        case "web_download": {
          let e4 = L(i3.url);
          return { icon: g.zP, label: "Download", detail: e4 ? e4.slice(0, 60) : void 0 };
        }
        case "show_file": {
          let e4 = L(i3.path, i3.file_path);
          return { icon: g.E2, label: "Show", detail: e4 ? H(e4) : void 0 };
        }
        case "render_card": {
          let e4 = L(i3.path, i3.file_path), t3 = i3.card ? ` ${String(i3.card)}` : "";
          return { icon: g.t$, label: "Render", detail: e4 ? `${H(e4)}${t3}` : void 0 };
        }
        case "render_html": {
          let e4 = L(i3.path), t3 = L(i3.sizing);
          return { icon: g.t$, label: "Render HTML", detail: e4 ? `${H(e4)}${t3 ? ` (${t3})` : ""}` : void 0 };
        }
        case "close_file": {
          let e4 = L(i3.path, i3.file_path);
          return { icon: g.gP, label: "Close", detail: e4 ? H(e4) : void 0 };
        }
        case "todo": {
          let e4 = Array.isArray(i3.todos) ? i3.todos : [], t3 = e4.filter((e5) => e5?.status === "completed").length;
          return { icon: g.u5, label: "Todo", detail: e4.length > 0 ? `${t3}/${e4.length}` : void 0 };
        }
        case "subagent": {
          let e4 = Array.isArray(i3.skills) ? i3.skills.join(", ") : void 0;
          return { icon: g.Qj, label: "Subagent", detail: e4 };
        }
        case "create_gamma":
          return { icon: g.qt, label: "Published the gamma" };
        default:
          return { icon: g.I_, label: e3 };
      }
    })(x2.name, x2.arguments), z2 = j2?.isError ?? false, W2 = void 0 === j2, E2 = j2 ? (0, v.f)(j2.content) : "", T2 = (i2 = x2.arguments, Object.keys(h2 = (0, O.P)(i2)).length > 0 ? JSON.stringify(h2, null, 2) : "string" == typeof i2 && i2.trim().length > 0 ? i2 : ""), F2 = (0, p.W)("red.500", "red.400"), P2 = (0, R.u)("warm2"), X2 = C2 ?? x2.name, K2 = (0, S.useRef)(null), N2 = (0, B.f)(K2, void 0 === A2 ? X2 : `${X2} \xB7 ${A2}`, void 0 !== A2);
    return (0, t.jsx)(n.f, { border: "none", bg: "transparent", "data-testid": "debug-tool-call-row", children: ({ isExpanded: i3 }) => (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(r.f, { px: "6px", mx: "-6px", w: "calc(100% + 12px)", h: `${D.j}px`, borderRadius: `${D.o}px`, fontSize: "13px", bg: "transparent", color: z2 ? F2 : (0, R.u)("warm"), _hover: { bg: "transparent", color: z2 ? F2 : (0, R.u)("ink") }, _expanded: { bg: "transparent" }, children: (0, t.jsxs)(s.f, { spacing: 2, w: "100%", minW: 0, align: "center", children: [(0, t.jsx)(a.f, { w: "12px", h: "12px", flex: "none", display: "grid", children: (0, t.jsx)(b.f, { icon: z2 ? g.nA : g.I_, fontSize: "12px" }) }), void 0 !== _2 && (0, t.jsx)(l.f, { bg: "black", color: "white", fontSize: "8px", children: _2 }), (0, t.jsx)(f.f, { label: A2, isDisabled: void 0 === A2 || !N2, openDelay: 500, children: (0, t.jsx)(a.f, { minW: 0, flexShrink: 1, display: "grid", children: (0, t.jsx)(a.f, { ref: K2, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", children: (0, t.jsxs)(u.f, { as: "span", fontSize: "12px", children: [(0, t.jsx)(u.f, { as: "span", fontFamily: "mono", fontWeight: "medium", children: X2 }), void 0 !== A2 && (0, t.jsx)(u.f, { ps: "4px", as: "span", fontStyle: "italic", fontSize: "10px", children: A2 })] }) }) }) }), (0, t.jsx)(d.f, {}), (0, t.jsxs)(s.f, { spacing: 2, flexShrink: 0, color: P2, children: [W2 && (0, t.jsx)(c.f, { size: "xs" }), (0, t.jsx)(q.f, { startedAt: e2.startedAt, endedAt: j2?.timestamp }), (0, t.jsx)(V, { disposition: k2 }), (0, t.jsx)(Y, { isExpanded: i3 })] })] }) }), (0, t.jsx)(o.f, { px: 0, pt: 0, pb: 2, children: (0, t.jsxs)(m.f, { align: "stretch", spacing: 1, ms: 6, children: [void 0 !== $2 && (0, t.jsx)(u.f, { color: P2, fontFamily: "mono", fontSize: "12px", whiteSpace: "pre", overflowX: "auto", pb: 1.5, children: $2 }), (0, t.jsx)(M, { label: "input", text: T2, nowrap: true }), E2 && (0, t.jsx)(M, { label: z2 ? w.X._({ id: "cs-QV-" }) : w.X._({ id: "vcXzXX" }), text: E2 })] }) })] }) });
  }, Z = (0, S.memo)(function({ part: e2, connectsToNext: r2 = false, connectsToNarration: n2 = false }) {
    let o2 = (0, N.f)({ live: false, keepOpen: false, toggleable: true }), l2 = (0, h.f)(), d2 = (0, x.s)("colors", D.E), c2 = e2.entries.filter((e3) => "tool" === e3.kind).length, f2 = e2.entries.filter((e3) => "thinking" === e3.kind).length, p2 = ((e3) => {
      let t2, i2, r3 = false;
      for (let n3 of e3) {
        if ("tool" !== n3.kind) continue;
        let e4 = n3.call.startedAt;
        void 0 !== e4 && (t2 = void 0 === t2 ? e4 : Math.min(t2, e4));
        let o3 = n3.call.result?.timestamp;
        if (void 0 === o3) {
          r3 = true;
          continue;
        }
        i2 = void 0 === i2 ? o3 : Math.max(i2, o3);
      }
      return { startedAt: t2, endedAt: r3 ? void 0 : i2 };
    })(e2.entries);
    return (0, t.jsx)(a.f, { "data-testid": "debug-tool-call-group", px: F.C, my: 1, children: (0, t.jsxs)(a.f, { className: "chakra-dont-set-collapse", position: "relative", overflow: "visible", _before: (0, K.d)({ connectsToNext: r2, connectsToNarration: n2, open: o2.open }), children: [(0, t.jsxs)(s.f, { as: "button", "data-testid": "debug-tool-call-group-header", onClick: o2.toggle, spacing: 2, w: "calc(100% + 12px)", align: "center", h: `${D.j}px`, borderRadius: `${D.o}px`, position: "relative", fontSize: "13px", mx: "-6px", px: "6px", color: U, cursor: "pointer", sx: { "&:focus-visible": { outline: "none", boxShadow: `0 0 0 2px ${d2}` } }, children: [(0, t.jsx)(a.f, { w: "12px", h: "12px", flex: "none", display: "grid", children: (0, t.jsx)(b.f, { icon: g.I_, fontSize: "12px" }) }), (0, t.jsxs)(s.f, { spacing: 1, minW: 0, align: "center", children: [(0, t.jsxs)(u.f, { as: "span", fontWeight: "medium", fontSize: "13px", isTruncated: true, children: [c2 > 0 && (0, t.jsx)(j.O, { id: "8C1NnQ", values: { toolCount: c2 } }), c2 > 0 && f2 > 0 && ", ", f2 > 0 && (0, t.jsx)(j.O, { id: "rgyZof", values: { thinkingCount: f2 } })] }), (0, t.jsx)(a.f, { w: "12px", h: "12px", flex: "none", display: "grid", children: (0, t.jsx)(k.f, {}) })] }), (0, t.jsx)(q.f, { startedAt: p2.startedAt, endedAt: p2.endedAt }), (0, t.jsx)(a.f, { flexShrink: 0, ms: "auto", fontSize: "12px", transition: (0, X.a)(l2), transform: o2.open ? "rotate(180deg)" : "rotate(0deg)", children: (0, t.jsx)(b.f, { icon: g.dH }) })] }), o2.open && (0, t.jsx)(i.f, { allowMultiple: true, ps: 5, bg: "transparent", children: e2.entries.map((e3) => "thinking" === e3.kind ? (0, t.jsx)(J, { entry: e3 }, e3.id) : (0, t.jsx)(G, { call: e3.call }, e3.call.raw.id)) })] }) });
  });
  e.s(["n", 0, U, "M", 0, Z], 849959);
  var ee = e.i(367792), et = e.i(339507);
  e.s(["f", 0, (e2, t2) => (0, et.F)(`${ee.S.AI_API_HOST}/ai/decisions`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(e2), signal: t2 }, { maxRetries: 0 })], 511951);
}, 53856, (e) => {
  "use strict";
  e.i(323641), e.s([]);
}, 252143, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(613616), n = e.i(555145), o = e.i(775493), l = e.i(588183), a = e.i(575329), s = e.i(751827), d = e.i(524473), c = e.i(541075);
  e.s(["$", 0, ({ isOpen: e2, onClose: i2, children: r2 }) => (0, t.jsxs)(o.n, { isOpen: e2, onClose: i2, size: "full", motionPreset: "none", children: [(0, t.jsx)(s.f, {}), r2] }), "E", 0, ({ children: e2 }) => (0, t.jsx)(l.f, { bg: "gray.50", children: (0, t.jsx)(r.f, { direction: "column", h: "100vh", children: e2 }) }), "y", 0, ({ menu: e2, title: r2, closeLabel: o2, onClose: l2 }) => (0, t.jsxs)(n.f, { px: 6, h: "56px", flexShrink: 0, bg: "white", borderBottomWidth: "1px", borderColor: "gray.200", justify: "space-between", children: [e2, (0, t.jsx)(a.f, { flex: e2 ? 1 : "0 1 auto", p: 0, fontSize: "md", fontWeight: "bold", color: "gray.800", children: r2 }), (0, t.jsx)(i.f, { variant: "ghost", size: "sm", color: "gray.500", onClick: l2, rightIcon: (0, t.jsx)(c.f, { icon: d.gP }), children: o2 })] })]);
}, 264561, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(349904), n = e.i(641099), o = e.i(147349), l = e.i(887527), a = e.i(654656);
  e.i(197071);
  var s = e.i(836675), d = e.i(358280), c = e.i(191788), u = e.i(418755), f = e.i(672887), p = e.i(927835), h = e.i(529232), x = e.i(550927), m = e.i(579210), g = e.i(145511), b = e.i(929362), v = e.i(583170), y = e.i(551880), j = e.i(292632), w = e.i(252143), S = e.i(793137), k = e.i(320437);
  let _ = (0, c.createContext)(null), C = { document: ({ children: e2, nodeProps: i2, ...r2 }) => {
    let n2 = (0, u.g)(y.UK), o2 = (0, c.useMemo)(() => (0, f.f)(n2, false), [n2]);
    return (0, t.jsx)(a.f, { ...r2, align: "stretch", spacing: 6, sx: o2, children: e2 });
  }, card: ({ children: e2, nodeProps: r2, ...n2 }) => {
    let o2 = (0, c.useContext)(_), a2 = (0, p.U)(), d2 = (0, s.f)((e3) => {
      let t2 = r2.getPos();
      return "number" == typeof t2 ? e3.doc.resolve(t2).index(1) + 1 : void 0;
    });
    if (a2) return (0, t.jsx)(h.S, { nodeProps: r2, children: e2 });
    if (null === o2) return null;
    let u2 = o2.cardAspectRatio ? o2.width / o2.cardAspectRatio : o2.width * p.J, f2 = { width: o2.width, height: u2 }, x2 = r2.node, b2 = o2.phaseById?.[x2.attrs.id] ?? null, v2 = o2.phaseById && (0, g.X)(x2);
    return (0, t.jsx)(i.f, { ...n2, children: (0, t.jsxs)(S.v, { compact: o2.compact, compactBorderColor: o2.compactBorderColor, children: [(0, t.jsx)(S.r, { dimensionsHint: f2, initiallyVisible: void 0 !== d2 && d2 <= 2, children: (0, t.jsx)(p.o, { maxH: "none", matchEditorFluidWidth: true, children: (0, t.jsx)(h.S, { nodeProps: r2, children: e2 }) }) }), o2.phaseById && (0, t.jsx)(m.f, { phase: b2 ?? (v2 ? "polishing" : null), isImageCardPainting: !!v2, imagesLoading: (0, g.a)(x2) }), void 0 !== d2 && (0, t.jsx)(l.f, { position: "absolute", bottom: o2.compact ? 2 : 4, insetEnd: o2.compact ? 2 : 5, px: o2.compact ? 2 : void 0, py: o2.compact ? 1 : void 0, borderRadius: o2.compact ? "sm" : void 0, bg: o2.compact ? "whiteAlpha.800" : void 0, fontSize: "xs", color: "gray.400", fontWeight: "semibold", pointerEvents: "none", children: d2 })] }) });
  } }, A = ({ deck: e2, compact: r2 = false, compactBorderColor: n2, contentStrategy: o2, phaseById: l2 }) => {
    let { ref: a2, width: s2 } = (0, j.Q)(), d2 = Math.max(0, s2 - (r2 ? 2 : 28)), u2 = (0, c.useMemo)(() => {
      let t2 = e2.content.content?.[0]?.attrs?.settings;
      return (0, b.f)(t2).aspectRatio;
    }, [e2.content]), f2 = (0, c.useMemo)(() => ({ width: d2, cardAspectRatio: u2, compact: r2, compactBorderColor: n2, phaseById: l2 }), [u2, r2, n2, l2, d2]);
    return (0, t.jsx)(i.f, { ref: a2, minW: 0, css: { "--editor-width": `${d2}px` }, children: d2 > 1 ? (0, t.jsx)(_.Provider, { value: f2, children: (0, t.jsx)(x.f, { content: e2.content, theme: e2.theme, isThumbnail: true, isFrozen: true, liveDocSettings: true, nodeViews: C, contentStrategy: o2 }) }) : null });
  };
  e.s(["I", 0, A, "Y", 0, ({ onClose: e2, details: i2, files: a2 }) => {
    let [s2, u2] = (0, c.useState)(null), [f2, p2] = (0, c.useState)(false), h2 = i2.before.path, x2 = i2.after.path;
    return (0, c.useEffect)(() => {
      if (s2) return;
      let e3 = false;
      return p2(false), Promise.all([(0, k.F)(a2, h2), (0, k.F)(a2, x2)]).then(([t2, i3]) => {
        if (!e3) {
          if (!t2 || !i3) return void p2(true);
          u2({ before: t2, after: i3 });
        }
      }).catch(() => {
        e3 || p2(true);
      }), () => {
        e3 = true;
      };
    }, [x2, h2, s2, a2]), (0, t.jsx)(w.$, { isOpen: true, onClose: e2, children: (0, t.jsxs)(w.E, { children: [(0, t.jsx)(w.y, { title: (0, t.jsx)(d.O, { id: "sW7foA" }), closeLabel: (0, t.jsx)(d.O, { id: "IqIP1K" }), onClose: e2 }), (0, t.jsx)(v.f, {}), (0, t.jsxs)(S.u, { children: [(0, t.jsx)(S.f, {}), s2 || f2 ? f2 ? (0, t.jsx)(r.V, { minH: "240px", children: (0, t.jsx)(l.f, { color: "gray.500", fontSize: "sm", children: (0, t.jsx)(d.O, { id: "v3Stn-" }) }) }) : s2 ? (0, t.jsxs)(n.f, { columns: 2, spacing: 6, alignItems: "start", children: [(0, t.jsx)(A, { deck: s2.before }), (0, t.jsx)(A, { deck: s2.after })] }) : null : (0, t.jsx)(r.V, { minH: "240px", children: (0, t.jsx)(o.f, {}) })] })] }) });
  }]);
}, 940174, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(555145);
  e.i(723844);
  var n = e.i(758781);
  e.i(709366);
  var o = e.i(592411), l = e.i(191788), a = e.i(248385), s = e.i(248640), d = e.i(749e3), c = e.i(653741), u = e.i(227020), f = e.i(82050), p = e.i(418755), h = e.i(237775), x = e.i(551880), m = e.i(549101), g = e.i(577593);
  e.s(["f", 0, ({ gammaRef: e2, title: b }) => {
    let [v, y] = (0, l.useState)(false), j = (0, p.g)(f.o), w = (0, p.g)(f.Q), S = e2 ? (0, o.f)(e2) : null, k = (0, n.f)(S) ? S.fileId : null, _ = k && j?.id === k ? j : void 0, C = (0, m.d)(!_ && (0, n.f)(S) ? S.pageId : void 0), A = _ ?? C, $ = (0, p.g)(x.U4), z = (0, u.f)(A && (0, n.f)(S) && w?.id === S.pageId ? w : void 0, { allowMissingCanvasCards: true, liveCanvasCards: $ }), W = (0, d.f)("edit", A), E = (0, c.y)(A), I = A ? (0, c.q)(A) : b;
    (0, l.useEffect)(() => {
      y(false);
    }, [e2]);
    let R = A && e2 && W ? (t2) => {
      y(false), t2.trim() === I || !t2.trim() && C && (0, c.f)(C) || E(t2).then(() => g.e.getState().invalidate(e2));
    } : void 0;
    return (0, t.jsxs)(r.f, { spacing: 2, minW: 0, children: [(0, t.jsx)(i.f, { minW: 0, cursor: R ? "text" : void 0, onClick: R ? (e3) => e3.stopPropagation() : void 0, children: (0, t.jsx)(s.f, { pageTitle: I, isSelected: true, isEditing: v, setIsEditing: y, onEditSubmit: R }) }), z && (0, t.jsx)(a.t, { labelFor: "file", flexShrink: 0, convertSurface: "agent_pane_title", convertFile: A ? { ...A, isTemplate: (0, h.C)(A) } : void 0, onClick: (e3) => e3.stopPropagation(), onKeyDown: (e3) => e3.stopPropagation() })] });
  }]);
}, 792958, (e) => {
  "use strict";
  var t = e.i(892578);
  e.i(53856);
  var i = e.i(829789);
  let r = "demo_owner_managed", n = (e2, t2) => {
    if (e2.name !== i.f.SearchConnectorTools && e2.name !== i.f.OfferConnector && e2.name !== i.f.CallConnectorTool || !t2 || t2.isError || "object" != typeof t2.details || null === t2.details || true === t2.details.refreshFailed) return [];
    let r2 = t2.details, n2 = Array.isArray(r2.resolvedProviders) ? r2.resolvedProviders.filter((e3) => "string" == typeof e3) : [];
    if (e2.name === i.f.CallConnectorTool || "failed" === r2.status || r2.connectorAvailability?.kind === "action" || r2.connectorOfferSuppressed) return n2;
    let o2 = e2.arguments;
    if ("string" == typeof o2) try {
      o2 = JSON.parse(o2);
    } catch {
      return n2;
    }
    if ("object" != typeof o2 || null === o2) return n2;
    let l = o2.provider;
    return "string" == typeof l && l.trim() ? [...n2, r2.connectorAvailability?.providerIdentifier ?? l.trim().toLowerCase()] : n2;
  }, o = (e2, n2) => {
    if (e2.name !== i.f.SearchConnectorTools && e2.name !== i.f.OfferConnector || "object" != typeof n2?.details || null === n2.details) return null;
    let o2 = n2.details.connectorResolution;
    if ("object" != typeof o2 || null === o2) return null;
    let { provider: l, providerIdentifier: a, displayName: s, kind: d, action: c, reason: u, discoveryFailed: f } = o2, p = "connect" === c || "reconnect" === c || "enable" === c;
    if ("string" != typeof l || "string" != typeof a || "string" != typeof s || "action" !== d && "blocked" !== d) return null;
    let h = "workspace_disabled" === u || u === r, x = { resolutionId: e2.id, providerIdentifier: a, displayName: s }, m = (0, t.p)(l);
    if (!m) return "action" === d && p || "blocked" === d && h ? { ...x, provider: l, kind: "unsupported" } : null;
    let g = { ...x, provider: m };
    return "action" === d && p ? { ...g, kind: d, action: c, ...true === f ? { discoveryFailed: true } : {} } : "blocked" === d && h ? { ...g, kind: d, reason: u } : null;
  };
  e.s(["J", 0, r, "D", 0, (e2) => {
    let t2 = { connect: "connected", reconnect: "reconnected", enable: "enabled" }[e2.action];
    return `<system-reminder>The user just ${t2} the ${e2.displayName} connector using the resolution action shown in chat. Rerun ${i.f.SearchConnectorTools}({ provider: "${e2.providerIdentifier}" }) and continue the task that was blocked on it. Do not wait for another user message.</system-reminder>`;
  }, "j", 0, (e2) => {
    let t2 = /* @__PURE__ */ new Map();
    for (let i3 of e2) "toolResult" === i3.role && t2.set(i3.toolCallId, i3);
    let i2 = /* @__PURE__ */ new Map(), r2 = /* @__PURE__ */ new Set();
    for (let l of e2) if ("assistant" === l.role) for (let e3 of l.content) {
      if ("toolCall" !== e3.type) continue;
      let l2 = t2.get(e3.id), a = o(e3, l2);
      if (a && l2?.details?.connectorSuggestion === true) {
        if ("action" !== a.kind) {
          i2.delete(a.providerIdentifier);
          continue;
        }
        if (r2.has(a.providerIdentifier)) {
          let e4 = i2.get(a.providerIdentifier);
          e4?.kind === "action" ? i2.set(a.providerIdentifier, { ...a, resolutionId: e4.resolutionId }) : i2.delete(a.providerIdentifier);
          continue;
        }
      }
      for (let t3 of n(e3, l2)) i2.delete(t3);
      a && (r2.add(a.providerIdentifier), i2.delete(a.providerIdentifier), i2.set(a.providerIdentifier, a));
    }
    return Array.from(i2.values());
  }]);
}, 833309, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(555145), n = e.i(887527), o = e.i(654656), l = e.i(892194), a = e.i(524473), s = e.i(575084), d = e.i(541075), c = e.i(358280), u = e.i(256266);
  let f = () => (0, u.B)() ? "md" : "sm", p = () => {
    let e2 = { content: '""', position: "absolute", insetStart: 3, insetEnd: 3, height: "1px", bg: (0, l.W)("blue.50", "whiteAlpha.200") };
    return { position: "relative", sx: { "&::after": { ...e2, bottom: 0 }, "&:first-child::before": { ...e2, top: 0 } } };
  }, h = ({ isSelected: e2, children: i2, as: n2 = "button", ...o2 }) => {
    let { hoverBg: a2 } = { hoverBg: (0, l.W)("blue.50", "blue.700") }, s2 = p(), d2 = "button" === n2;
    return (0, t.jsx)(r.f, { as: n2, type: d2 ? "button" : void 0, role: "group", w: "100%", px: 3, py: 3, align: "center", spacing: 3, cursor: d2 ? "pointer" : void 0, outline: "none", bg: e2 ? a2 : void 0, _hover: { bg: a2 }, _focus: { outline: "none", boxShadow: "none", bg: a2 }, _focusVisible: { outline: "none", boxShadow: "none", bg: a2 }, _active: d2 ? { bg: a2 } : void 0, _focusWithin: d2 ? void 0 : { bg: a2 }, borderRadius: "lg", ...s2, ...o2, children: i2 });
  }, x = ({ children: e2, isSelected: r2, variant: n2 = "filled" }) => {
    let o2, a2, s2, d2 = "outlined" === n2, c2 = "radio" === n2, u2 = (0, l.W)("gray.100", "whiteAlpha.200"), f2 = (0, l.W)("blue.100", "blue.800"), p2 = (0, l.W)("gray.300", "whiteAlpha.400");
    return (d2 || c2) && r2 ? (o2 = "blue.600", a2 = "none", s2 = void 0) : d2 ? (o2 = "transparent", a2 = "1px solid", s2 = p2) : (o2 = c2 ? u2 : r2 ? f2 : u2, a2 = "none", s2 = void 0), (0, t.jsx)(i.f, { flexShrink: 0, w: "24px", h: "24px", borderRadius: "md", bg: o2, border: a2, borderColor: s2, _groupHover: r2 ? void 0 : { bg: d2 ? "transparent" : f2, border: d2 ? "1px solid" : "none", borderColor: d2 ? p2 : void 0 }, _groupFocus: r2 ? void 0 : { bg: d2 ? "transparent" : f2, border: d2 ? "1px solid" : "none", borderColor: d2 ? p2 : void 0 }, display: "flex", alignItems: "center", justifyContent: "center", children: e2 });
  }, m = ({ isSelected: e2, emptyIcon: r2 }) => (0, t.jsx)(x, { isSelected: e2, variant: "outlined", children: e2 ? (0, t.jsx)(d.f, { icon: s.Le, color: "white", fontSize: 12 }) : r2 ? (0, t.jsx)(i.f, { color: "gray.500", _dark: { color: "gray.400" }, transform: "translateY(-1px)", children: (0, t.jsx)(d.f, { icon: r2, fontSize: 12 }) }) : null }), g = ({ index: e2, isSelected: r2, emptyIcon: o2 }) => (0, t.jsx)(x, { isSelected: r2, variant: "radio", children: o2 ? r2 ? (0, t.jsx)(d.f, { icon: o2, color: "white", fontSize: 12 }) : (0, t.jsx)(i.f, { color: "gray.500", _dark: { color: "gray.400" }, transform: "translateY(-1px)", children: (0, t.jsx)(d.f, { icon: o2, fontSize: 12 }) }) : (0, t.jsx)(n.f, { fontSize: "xs", fontWeight: "bold", fontFamily: "mono", color: r2 ? "white" : "gray.600", _dark: r2 ? void 0 : { color: "gray.300" }, lineHeight: 1, children: e2 + 1 }) });
  e.s(["a", 0, m, "T", 0, g, "m", 0, h, "K", 0, ({ children: e2 }) => (0, t.jsx)(i.f, { borderRadius: "lg", children: e2 }), "M", 0, ({ label: e2, description: i2, isSelected: r2, multi: a2, index: s2, onSelect: d2 }) => {
    let c2 = (0, l.W)("gray.500", "gray.400"), u2 = (0, l.W)("blue.600", "blue.300"), p2 = (0, l.W)("gray.800", "gray.200");
    return (0, t.jsxs)(h, { "data-option-index": s2, onClick: d2, isSelected: r2 && !a2, children: [a2 ? (0, t.jsx)(m, { isSelected: r2 }) : (0, t.jsx)(g, { index: s2, isSelected: r2 }), (0, t.jsxs)(o.f, { spacing: 0, align: "start", flex: 1, children: [(0, t.jsx)(n.f, { fontSize: f(), fontWeight: "medium", textAlign: "start", color: r2 ? u2 : p2, children: e2 }), i2 && (0, t.jsx)(n.f, { fontSize: "xs", color: c2, textAlign: "start", children: i2 })] })] });
  }, "r", 0, ({ onClick: e2 }) => (0, t.jsxs)(h, { onClick: e2, isSelected: false, children: [(0, t.jsx)(x, { children: (0, t.jsx)(i.f, { color: "gray.500", _dark: { color: "gray.400" }, children: (0, t.jsx)(d.f, { icon: a.$E, fontSize: 12 }) }) }), (0, t.jsx)(n.f, { fontSize: "sm", fontWeight: "medium", color: "gray.400", _dark: { color: "gray.500" }, children: (0, t.jsx)(c.O, { id: "4m3nxQ" }) })] }), "B", 0, f, "C", 0, p]);
}, 870213, (e) => {
  "use strict";
  var t = e.i(191788);
  e.s(["f", 0, (e2) => {
    let [i, r] = (0, t.useState)(false), [n, o] = (0, t.useState)(true), l = (0, t.useRef)(null), a = (0, t.useCallback)(() => {
      let t2 = e2.current;
      if (!t2) return;
      let i2 = t2.scrollHeight - t2.scrollTop - t2.clientHeight;
      r(t2.scrollHeight > t2.clientHeight && i2 >= 8), o(t2.scrollTop < 8);
    }, [e2]), s = (0, t.useCallback)(() => {
      null == l.current && (l.current = requestAnimationFrame(() => {
        l.current = null, a();
      }));
    }, [a]), d = (0, t.useCallback)(() => {
      let t2 = e2.current;
      t2 && t2.scrollTo({ top: t2.scrollHeight, behavior: "smooth" });
    }, [e2]);
    return (0, t.useEffect)(() => {
      let t2 = e2.current;
      if (!t2) return;
      a();
      let i2 = new ResizeObserver(s);
      i2.observe(t2);
      let r2 = new MutationObserver(s);
      return r2.observe(t2, { childList: true, subtree: true }), () => {
        null != l.current && cancelAnimationFrame(l.current), l.current = null, i2.disconnect(), r2.disconnect();
      };
    }, [e2, a, s]), { hasOverflow: i, isAtTop: n, onScroll: s, scrollToBottom: d };
  }]);
}, 195525, 819516, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(613616);
  e.s(["s", 0, 400, "j", 0, 16, "m", 0, 16, "X", 0, 4, "k", 0, 50], 819516), e.s(["f", 0, function({ gap: e2, isResizing: n, hidden: o, onMouseDown: l, onDoubleClick: a }) {
    return (0, t.jsx)(r.f, { h: "100%", borderRadius: "base", w: `${e2}px`, flexShrink: 0, justify: "center", align: "center", cursor: o ? "default" : "col-resize", bg: n ? "blackAlpha.200" : "transparent", _hover: o ? void 0 : { bg: "blackAlpha.100" }, transitionProperty: "background, opacity", transitionDuration: "normal", opacity: o ? 0 : void 0, pointerEvents: o ? "none" : void 0, style: null != o ? { transition: o ? "opacity 100ms ease-out" : "opacity 400ms ease-out 400ms" } : void 0, role: "group", onMouseDown: l, onDoubleClick: a, children: (0, t.jsx)(i.f, { bg: "gray.400", borderRadius: "full", w: "4px", h: 10, opacity: 0.8 * !!n, _groupHover: { opacity: 0.6 }, transitionProperty: "opacity", transitionDuration: "normal" }) });
  }], 195525);
}, 69939, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(792565);
  function r(e2, t2) {
    let i2, r2;
    return "number" == typeof e2 ? e2 : "function" == typeof e2 ? e2(t2) : (r2 = (i2 = [...e2].sort((e3, t3) => t3.above - e3.above)).find((e3) => t2 >= e3.above), r2?.width ?? i2[i2.length - 1].width);
  }
  function n(e2, t2, i2) {
    let r2 = Math.max(e2, t2);
    return null != i2 ? Math.min(r2, i2) : r2;
  }
  e.s(["O", 0, n, "b", 0, r, "n", 0, function({ storageKey: e2, paneId: o, defaultWidth: l, minWidth: a, maxWidth: s }) {
    let d = `${e2}-${o}-width`, [c, u] = (0, i.j)(d, null), [f, p] = (0, t.useState)(window.innerWidth);
    (0, t.useEffect)(() => {
      let e3 = () => p(window.innerWidth);
      return window.addEventListener("resize", e3), () => window.removeEventListener("resize", e3);
    }, []);
    let h = r(l, f), x = n(c ?? h, a, s);
    return { width: x, setWidth: (0, t.useCallback)((e3) => {
      u(n(e3, a, s));
    }, [u, a, s]), reset: (0, t.useCallback)(() => {
      u(null);
    }, [u]), hasUserOverride: null != c };
  }]);
}, 591165, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(819516);
  e.s(["f", 0, function({ currentWidth: e2, minWidth: r, maxWidth: n, direction: o, onResize: l, onResizeEnd: a, onSnapClose: s, onDoubleClick: d }) {
    let [c, u] = (0, t.useState)(false), f = (0, t.useRef)(0), p = (0, t.useRef)(0), h = (0, t.useRef)(l), x = (0, t.useRef)(a), m = (0, t.useRef)(s), g = (0, t.useRef)(r), b = (0, t.useRef)(n), v = (0, t.useRef)(o), y = (0, t.useRef)(false), j = (0, t.useRef)(false);
    h.current = l, x.current = a, m.current = s, g.current = r, b.current = n, v.current = o;
    let w = (0, t.useCallback)((t2, i2) => {
      t2.preventDefault(), u(true), f.current = t2.clientX, p.current = i2 ?? e2, y.current = false, j.current = false;
    }, [e2]), S = (0, t.useCallback)((e3) => {
      e3.preventDefault(), d?.();
    }, [d]);
    return (0, t.useEffect)(() => {
      if (!c) return;
      let e3 = null, t2 = (e4) => {
        let t3, r3, n3 = (t3 = e4 - f.current, r3 = "left" === v.current ? t3 : -t3, p.current + r3);
        if (n3 < i.k && m.current) return j.current || m.current(), j.current = true, u(false), null;
        let o2 = Math.min(Math.max(n3, g.current), b.current);
        return h.current(o2), o2;
      }, r2 = (i2) => {
        i2.preventDefault(), i2.clientX !== f.current && (y.current = true), y.current && null === e3 && (e3 = requestAnimationFrame(() => {
          t2(i2.clientX), e3 = null;
        }));
      }, n2 = (i2) => {
        if (null !== e3 && (cancelAnimationFrame(e3), e3 = null), !y.current || j.current) return void u(false);
        let r3 = t2(i2.clientX);
        null != r3 && x.current?.(r3), u(false);
      };
      return document.addEventListener("mousemove", r2), document.addEventListener("mouseup", n2), document.body.style.cursor = "col-resize", document.body.style.userSelect = "none", () => {
        null !== e3 && cancelAnimationFrame(e3), document.removeEventListener("mousemove", r2), document.removeEventListener("mouseup", n2), document.body.style.cursor = "", document.body.style.userSelect = "";
      };
    }, [c]), { isResizing: c, startResize: w, handleDoubleClick: S };
  }]);
}, 680993, 740323, 272594, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(361183), n = e.i(191788);
  e.i(197071);
  var o = e.i(772777), l = e.i(755453), a = e.i(388773), s = e.i(401191), d = e.i(308822), c = e.i(555145), u = e.i(887527), f = e.i(892194), p = e.i(541075);
  e.i(185340);
  var h = e.i(976154), x = e.i(524473);
  let m = (e2) => {
    switch (e2) {
      case h._I.Webpage:
        return x.U2;
      case h._I.Image:
        return x.t$;
      default:
        return x.vB;
    }
  };
  e.s(["f", 0, m], 740323);
  let g = ({ name: e2, sourceType: r2 }) => {
    let n2 = (0, f.W)("gray.100", "whiteAlpha.100"), o2 = (0, f.W)("gray.700", "gray.300"), l2 = m(r2 ?? h._I.Pdf);
    return (0, t.jsx)(i.f, { as: "span", display: "inline-flex", alignItems: "center", bg: n2, color: o2, borderRadius: "md", px: "0.3em", py: "0.05em", fontSize: "inherit", lineHeight: "normal", verticalAlign: "baseline", children: (0, t.jsxs)(c.f, { as: "span", display: "inline-flex", spacing: 0, children: [(0, t.jsx)(i.f, { as: "span", display: "inline-block", textAlign: "center", minWidth: 4, me: "0.2em", children: (0, t.jsx)(p.f, { icon: l2, fixedWidth: true, size: "sm" }) }), (0, t.jsx)(u.f, { as: "span", noOfLines: 1, wordBreak: "break-all", fontWeight: "medium", children: e2 })] }) });
  };
  e.s(["f", 0, g], 272594);
  let b = ({ node: e2 }) => {
    let { name: i2, sourceType: n2 } = e2.attrs;
    return (0, t.jsx)(r.O, { as: "span", children: (0, t.jsx)(g, { name: i2, sourceType: n2 }) });
  }, v = l.Node.create({ name: "sourceMention", group: "inline", inline: true, selectable: true, atom: true, addAttributes: () => ({ name: { default: null, parseHTML: (e2) => e2.getAttribute("data-name"), renderHTML: (e2) => e2.name ? { "data-name": e2.name } : {} }, sourceType: { default: null, parseHTML: (e2) => e2.getAttribute("data-source-type"), renderHTML: (e2) => e2.sourceType ? { "data-source-type": e2.sourceType } : {} } }), addCommands() {
    return { addSourceMention: ({ name: e2, sourceType: t2 }, i2) => ({ chain: r2, tr: n2 }) => {
      let o2 = n2.doc.resolve(i2.to).nodeAfter;
      o2?.text?.startsWith(" ") && (i2.to += 1);
      let { schema: l2 } = this.editor, a2 = d.y.fromArray([l2.nodeFromJSON({ type: this.name, attrs: { name: e2, sourceType: t2 } }), l2.text(" ")]);
      return r2().focus().command(({ tr: e3, dispatch: t3 }) => (t3 && e3.replaceWith(i2.from, i2.to, a2), true)).run(), true;
    } };
  }, parseHTML() {
    return [{ tag: `span[data-type="${this.name}"]` }];
  }, renderHTML({ node: e2, HTMLAttributes: t2 }) {
    return ["span", (0, l.mergeAttributes)({ "data-type": this.name }, t2), `@${e2.attrs.name ?? ""}`];
  }, renderText: ({ node: e2 }) => `@${e2.attrs.name ?? ""}`, addNodeView: () => (0, r.x)(b) });
  var y = e.i(175863);
  e.i(503117);
  var j = e.i(493731);
  e.i(828525);
  var w = e.i(525053), S = e.i(495676), k = e.i(261442);
  let _ = (0, n.forwardRef)(({ query: e2, command: r2 }, o2) => {
    let l2 = (0, f.W)("gray.200", "gray.600"), a2 = (0, S.t)("docGenerationSources"), s2 = (0, n.useMemo)(() => a2.filter((e3) => e3.extraction?.status === h.jt.Ready && !e3.hidden), [a2]), d2 = (0, n.useMemo)(() => {
      if (!e2) return s2;
      let t2 = e2.toLowerCase();
      return s2.filter((e3) => e3.name.toLowerCase().includes(t2));
    }, [s2, e2]), x2 = (e3) => {
      let t2 = d2[e3];
      t2 && r2({ source: t2 });
    }, { selectedIndex: g2, selectedItemEl: b2 } = (0, j.o)({ ref: o2, selectItem: x2, options: d2 });
    return 0 === d2.length ? null : (0, t.jsx)(w.U, { children: (0, t.jsx)(w.K, { maxH: "200px", w: "280px", border: "1px solid", borderColor: l2, children: d2.map((e3, r3) => (0, t.jsx)(w.S, { ref: r3 === g2 ? b2 : null, tabIndex: r3 === g2 ? 0 : -1, onClick: () => x2(r3), onMouseDown: k.E, children: (0, t.jsxs)(c.f, { spacing: 2, children: [(0, t.jsx)(i.f, { color: "gray.500", minW: 4, display: "flex", justifyContent: "center", children: (0, t.jsx)(p.f, { icon: m(e3.type), size: "sm" }) }), (0, t.jsx)(u.f, { fontSize: "sm", noOfLines: 1, children: e3.name })] }) }, e3.id)) }) });
  }), C = new y.p("SourceMentionSuggestion"), A = (0, j.l)({ name: "SourceMentionSuggestion", char: "@", pluginKey: C, allowSpaces: true, MenuComponent: _, priority: 1e3, command: ({ editor: e2, range: t2, props: i2 }) => {
    let { source: r2 } = i2;
    e2.commands.addSourceMention({ name: r2.name, sourceType: r2.type }, t2);
  }, addStorage: () => ({ sources: [] }) }), $ = l.Extension.create({ name: "submitOnEnter", priority: 100, addKeyboardShortcuts() {
    return { Enter: () => {
      let e2 = this.editor.view.dom.closest("form");
      return e2 && e2.requestSubmit(), true;
    } };
  } }), z = {};
  e.s(["f", 0, function({ onUpdate: e2, initialContent: d2, placeholder: c2, singleLine: u2 = false, autofocus: f2 = true, fontSize: p2 = "sm", extras: h2, editorProps: x2 = z, serialize: m2 }) {
    let g2 = (0, n.useMemo)(() => (({ extras: e3 = [v, A, $] } = {}) => [s.f.configure({ blockquote: false, bold: false, bulletList: false, code: false, codeBlock: false, dropcursor: false, gapcursor: false, heading: false, horizontalRule: false, italic: false, link: false, listItem: false, listKeymap: false, orderedList: false, strike: false, trailingNode: false, underline: false }), l.Extension.create({ name: "reactKeys", addProseMirrorPlugins: () => [(0, o.z)()] }), ...e3, a.W.configure({ placeholder: "" })])({ extras: h2 }), [h2]), b2 = (0, r.T)({ extensions: g2, content: d2, immediatelyRender: false, autofocus: f2, editorProps: x2, onUpdate: ({ editor: t2 }) => {
      e2?.(m2 ? m2(t2.state.doc) : t2.getText());
    } }), y2 = (0, n.useMemo)(() => b2 ? (0, t.jsxs)(i.f, { sx: { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", "& > *": { gridArea: "1 / 1", minWidth: 0 }, overflow: u2 ? "hidden" : void 0, ".placeholder-mirror": { color: "transparent", pointerEvents: "none", fontSize: p2, lineHeight: "short", margin: 0, ...u2 ? { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", wordBreak: "normal" } : { wordBreak: "break-word" } }, "&:has(.ProseMirror p.is-editor-empty) .placeholder-mirror": { color: "gray.400" }, ".ProseMirror": { outline: "none", minHeight: u2 ? "auto" : "30px", maxHeight: "16rem", overflowY: "auto", fontSize: p2, lineHeight: "short", wordBreak: u2 ? "normal" : "break-word" }, ...u2 && { ".ProseMirror > *": { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, ".ProseMirror > * ~ *": { display: "none" } } }, children: [(0, t.jsx)(i.f, { as: "p", className: "placeholder-mirror", "aria-hidden": true, children: c2 }), (0, t.jsx)(r.U, { editor: b2 })] }) : null, [b2, c2, u2, p2]);
    return { editor: b2, editorContent: y2 };
  }], 680993);
}, 589566, (e) => {
  "use strict";
  let t = `transparent 0px, rgba(0,0,0,0.2) ${0.3 * 24}px, rgba(0,0,0,0.5) ${0.55 * 24}px, rgba(0,0,0,0.8) 18px, black 24px`, i = `black calc(100% - 24px), rgba(0,0,0,0.8) calc(100% - 18px), rgba(0,0,0,0.5) calc(100% - ${0.55 * 24}px), rgba(0,0,0,0.2) calc(100% - ${0.3 * 24}px), transparent 100%`, r = "black 0px, black 24px", n = "black calc(100% - 24px), black 100%", o = (e2, t2) => {
    let i2 = `linear-gradient(to bottom, ${e2}, ${t2})`;
    return { maskImage: i2, WebkitMaskImage: i2 };
  }, l = { topFlat_bottomFlat: o(r, n), topFlat_bottomEased: o(r, i), topEased_bottomFlat: o(t, n), topEased_bottomEased: o(t, i) };
  e.s(["f", 0, ({ isAtTop: e2, hasOverflow: t2 }) => e2 ? t2 ? l.topFlat_bottomEased : l.topFlat_bottomFlat : t2 ? l.topEased_bottomEased : l.topEased_bottomFlat]);
}]);
