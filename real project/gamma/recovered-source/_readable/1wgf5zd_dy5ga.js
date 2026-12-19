;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "05894431-b106-2ed3-4dc9-6e9ba8a8d845");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 514791, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(470645), i = e.i(724836), a = e.i(191788), s = e.i(216912), o = e.i(358003);
  let n = (0, s.f)(function(e2, s2) {
    let { ratio: n2 = 4 / 3, children: l, className: c, ...d } = e2, u = a.Children.only(l), p = (0, r.f)("chakra-aspect-ratio", c);
    return (0, t.jsx)(o.f.div, { ref: s2, position: "relative", className: p, _before: { height: 0, content: '""', display: "block", paddingBottom: (0, i.b)(n2, (e3) => `${1 / e3 * 100}%`) }, __css: { "& > *:not(style)": { overflow: "hidden", position: "absolute", top: "0", right: "0", bottom: "0", left: "0", display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }, "& > img, & > video": { objectFit: "cover" } }, ...d, children: u });
  });
  n.displayName = "AspectRatio", e.s(["f", 0, n]);
}, 81167, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(470645), i = e.i(965837), a = e.i(358003), s = e.i(216912);
  let o = { left: { marginEnd: "-1px", borderEndRadius: 0, borderEndColor: "transparent" }, right: { marginStart: "-1px", borderStartRadius: 0, borderStartColor: "transparent" } }, n = (0, a.f)("div", { baseStyle: { flex: "0 0 auto", width: "auto", display: "flex", alignItems: "center", whiteSpace: "nowrap" } }), l = (0, s.f)(function(e2, r2) {
    let { placement: a2 = "left", ...s2 } = e2, l2 = o[a2] ?? {}, c2 = (0, i.r)();
    return (0, t.jsx)(n, { ref: r2, ...s2, __css: { ...c2.addon, ...l2 } });
  });
  l.displayName = "InputAddon";
  let c = (0, s.f)(function(e2, i2) {
    return (0, t.jsx)(l, { ref: i2, placement: "left", ...e2, className: (0, r.f)("chakra-input__left-addon", e2.className) });
  });
  c.displayName = "InputLeftAddon", c.id = "InputLeftAddon";
  let d = (0, s.f)(function(e2, i2) {
    return (0, t.jsx)(l, { ref: i2, placement: "right", ...e2, className: (0, r.f)("chakra-input__right-addon", e2.className) });
  });
  d.displayName = "InputRightAddon", d.id = "InputRightAddon", e.s(["u", 0, c, "i", 0, d]);
}, 264333, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(470645), i = e.i(216912), a = e.i(358003);
  let s = (0, i.f)(function(e2, i2) {
    let { isExternal: s2, target: o2, rel: n, className: l, ...c } = e2;
    return (0, t.jsx)(a.f.a, { ...c, ref: i2, className: (0, r.f)("chakra-linkbox__overlay", l), rel: s2 ? "noopener noreferrer" : n, target: s2 ? "_blank" : o2, __css: { position: "static", "&::before": { content: "''", cursor: "inherit", display: "block", position: "absolute", top: 0, left: 0, zIndex: 0, width: "100%", height: "100%" } } });
  }), o = (0, i.f)(function(e2, i2) {
    let { className: s2, ...o2 } = e2;
    return (0, t.jsx)(a.f.div, { ref: i2, position: "relative", ...o2, className: (0, r.f)("chakra-linkbox", s2), __css: { "a[href]:not(.chakra-linkbox__overlay), abbr[title]": { position: "relative", zIndex: 1 } } });
  });
  e.s(["c", 0, o, "X", 0, s]);
}, 879913, (e) => {
  "use strict";
  var t = e.i(243521);
  e.s(["f", 0, function(e2) {
    let [r] = (0, t.f)("(prefers-reduced-motion: reduce)", e2);
    return r;
  }]);
}, 963912, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(66657), i = e.i(173899), a = e.i(470645), s = e.i(778268), o = e.i(216912), n = e.i(244180), l = e.i(358003);
  let c = ["h", "minH", "height", "minHeight"], d = (0, o.f)((e2, o2) => {
    let d2 = (0, n.y)("Textarea", e2), { className: u, rows: p, ...f } = (0, r.f)(e2), m = (0, s.R)(f), h = p ? (0, i.f)(d2, c) : d2;
    return (0, t.jsx)(l.f.textarea, { ref: o2, rows: p, ...m, className: (0, a.f)("chakra-textarea", u), __css: h });
  });
  d.displayName = "Textarea", e.s(["f", 0, d]);
}, 630619, (e) => {
  "use strict";
  var t = e.i(691567), r = e.i(191788), i = e.i(979021);
  function a() {
    return (a = Object.assign.bind()).apply(this, arguments);
  }
  var s = [], o = { width: 0, height: 0, top: 0, left: 0 }, n = ["className", "children", "debounceTime", "ignoreDimensions", "initialSize", "parentSizeStyles", "enableDebounceLeadingCall", "resizeObserverPolyfill"], l = ["parentRef", "resize"];
  function c() {
    return (c = Object.assign.bind()).apply(this, arguments);
  }
  function d(e2, t2) {
    if (null == e2) return {};
    var r2, i2, a2 = {}, s2 = Object.keys(e2);
    for (i2 = 0; i2 < s2.length; i2++) r2 = s2[i2], t2.indexOf(r2) >= 0 || (a2[r2] = e2[r2]);
    return a2;
  }
  var u = { width: "100%", height: "100%" };
  function p(e2) {
    var t2, p2, f, m, h, g, b, v, x, y, _, w, k, O, S, j, E = e2.className, C = e2.children, R = e2.debounceTime, I = e2.ignoreDimensions, A = e2.initialSize, T = e2.parentSizeStyles, L = e2.enableDebounceLeadingCall, D = e2.resizeObserverPolyfill, P = d(e2, n), $ = (f = void 0 === (p2 = (t2 = { initialSize: A, debounceTime: R, ignoreDimensions: I, enableDebounceLeadingCall: void 0 === L || L, resizeObserverPolyfill: D }).initialSize) ? o : p2, h = void 0 === (m = t2.debounceTime) ? 300 : m, b = void 0 === (g = t2.ignoreDimensions) ? s : g, x = void 0 === (v = t2.enableDebounceLeadingCall) || v, y = t2.resizeObserverPolyfill, _ = (0, r.useRef)(null), w = (0, r.useRef)(0), O = (k = (0, r.useState)(a({}, o, f)))[0], S = k[1], j = (0, r.useMemo)(function() {
      var e3 = Array.isArray(b) ? b : [b];
      return (0, i.default)(function(t3) {
        S(function(r2) {
          return Object.keys(r2).filter(function(e4) {
            return r2[e4] !== t3[e4];
          }).every(function(t4) {
            return e3.includes(t4);
          }) ? r2 : t3;
        });
      }, h, { leading: x });
    }, [h, x, b]), (0, r.useEffect)(function() {
      var e3 = new (y || window.ResizeObserver)(function(e4) {
        e4.forEach(function(e5) {
          var t3, r2 = null != (t3 = null == e5 ? void 0 : e5.contentRect) ? t3 : {}, i2 = r2.left, a2 = r2.top, s2 = r2.width, o2 = r2.height;
          w.current = window.requestAnimationFrame(function() {
            j({ width: s2, height: o2, top: a2, left: i2 });
          });
        });
      });
      return _.current && e3.observe(_.current), function() {
        window.cancelAnimationFrame(w.current), e3.disconnect(), j.cancel();
      };
    }, [j, y]), a({ parentRef: _, resize: j }, O)), N = $.parentRef, M = $.resize, z = d($, l);
    return r.default.createElement("div", c({ style: void 0 === T ? u : T, ref: N, className: E }, P), C(c({}, z, { ref: N.current, resize: M })));
  }
  p.propTypes = { className: t.default.string, children: t.default.func.isRequired }, e.s(["f", 0, p], 630619);
}, 104450, (e) => {
  "use strict";
  class t extends Error {
    constructor(e2, t2) {
      super(e2), this.name = "ParseError", this.type = t2.type, this.field = t2.field, this.value = t2.value, this.line = t2.line;
    }
  }
  function r(e2) {
  }
  e.s(["W", 0, t, "k", 0, function(e2) {
    if ("function" == typeof e2) throw TypeError("`callbacks` must be an object, got a function instead. Did you mean `{onEvent: fn}`?");
    let { onEvent: i = r, onError: a = r, onRetry: s = r, onComment: o } = e2, n = "", l = true, c, d = "", u = "";
    function p(e3) {
      if ("" === e3) return void (d.length > 0 && i({ id: c, event: u || void 0, data: d.endsWith(`
`) ? d.slice(0, -1) : d }), c = void 0, d = "", u = "");
      if (e3.startsWith(":")) {
        o && o(e3.slice(e3.startsWith(": ") ? 2 : 1));
        return;
      }
      let t2 = e3.indexOf(":");
      if (-1 !== t2) {
        let r2 = e3.slice(0, t2), i2 = " " === e3[t2 + 1] ? 2 : 1;
        f(r2, e3.slice(t2 + i2), e3);
        return;
      }
      f(e3, "", e3);
    }
    function f(e3, r2, i2) {
      switch (e3) {
        case "event":
          u = r2;
          break;
        case "data":
          d = `${d}${r2}
`;
          break;
        case "id":
          c = r2.includes("\0") ? void 0 : r2;
          break;
        case "retry":
          /^\d+$/.test(r2) ? s(parseInt(r2, 10)) : a(new t(`Invalid \`retry\` value: "${r2}"`, { type: "invalid-retry", value: r2, line: i2 }));
          break;
        default:
          a(new t(`Unknown field "${e3.length > 20 ? `${e3.slice(0, 20)}\u2026` : e3}"`, { type: "unknown-field", field: e3, value: r2, line: i2 }));
      }
    }
    return { feed: function(e3) {
      let t2 = l ? e3.replace(/^\xEF\xBB\xBF/, "") : e3, [r2, i2] = (function(e4) {
        let t3 = [], r3 = "", i3 = 0;
        for (; i3 < e4.length; ) {
          let a2 = e4.indexOf("\r", i3), s2 = e4.indexOf(`
`, i3), o2 = -1;
          if (-1 !== a2 && -1 !== s2 ? o2 = Math.min(a2, s2) : -1 !== a2 ? o2 = a2 === e4.length - 1 ? -1 : a2 : -1 !== s2 && (o2 = s2), -1 === o2) {
            r3 = e4.slice(i3);
            break;
          }
          {
            let r4 = e4.slice(i3, o2);
            t3.push(r4), "\r" === e4[(i3 = o2 + 1) - 1] && e4[i3] === `
` && i3++;
          }
        }
        return [t3, r3];
      })(`${n}${t2}`);
      for (let e4 of r2) p(e4);
      n = i2, l = false;
    }, reset: function(e3 = {}) {
      n && e3.consume && p(n), l = true, c = void 0, d = "", u = "", n = "";
    } };
  }]);
}, 38960, (e) => {
  "use strict";
  e.s(["default", 0, function(e2) {
    let t = e2.regex, r = t.concat(/[\p{L}_]/u, t.optional(/[\p{L}0-9_.-]*:/u), /[\p{L}0-9_.-]*/u), i = { className: "symbol", begin: /&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/ }, a = { begin: /\s/, contains: [{ className: "keyword", begin: /#?[a-z_][a-z1-9_-]+/, illegal: /\n/ }] }, s = e2.inherit(a, { begin: /\(/, end: /\)/ }), o = e2.inherit(e2.APOS_STRING_MODE, { className: "string" }), n = e2.inherit(e2.QUOTE_STRING_MODE, { className: "string" }), l = { endsWithParent: true, illegal: /</, relevance: 0, contains: [{ className: "attr", begin: /[\p{L}0-9._:-]+/u, relevance: 0 }, { begin: /=\s*/, relevance: 0, contains: [{ className: "string", endsParent: true, variants: [{ begin: /"/, end: /"/, contains: [i] }, { begin: /'/, end: /'/, contains: [i] }, { begin: /[^\s"'=<>`]+/ }] }] }] };
    return { name: "HTML, XML", aliases: ["html", "xhtml", "rss", "atom", "xjb", "xsd", "xsl", "plist", "wsf", "svg"], case_insensitive: true, unicodeRegex: true, contains: [{ className: "meta", begin: /<![a-z]/, end: />/, relevance: 10, contains: [a, n, o, s, { begin: /\[/, end: /\]/, contains: [{ className: "meta", begin: /<![a-z]/, end: />/, contains: [a, s, n, o] }] }] }, e2.COMMENT(/<!--/, /-->/, { relevance: 10 }), { begin: /<!\[CDATA\[/, end: /\]\]>/, relevance: 10 }, i, { className: "meta", end: /\?>/, variants: [{ begin: /<\?xml/, relevance: 10, contains: [n] }, { begin: /<\?[a-z][a-z0-9]+/ }] }, { className: "tag", begin: /<style(?=\s|>)/, end: />/, keywords: { name: "style" }, contains: [l], starts: { end: /<\/style>/, returnEnd: true, subLanguage: ["css", "xml"] } }, { className: "tag", begin: /<script(?=\s|>)/, end: />/, keywords: { name: "script" }, contains: [l], starts: { end: /<\/script>/, returnEnd: true, subLanguage: ["javascript", "handlebars", "xml"] } }, { className: "tag", begin: /<>|<\/>/ }, { className: "tag", begin: t.concat(/</, t.lookahead(t.concat(r, t.either(/\/>/, />/, /\s/)))), end: /\/?>/, contains: [{ className: "name", begin: r, relevance: 0, starts: l }] }, { className: "tag", begin: t.concat(/<\//, t.lookahead(t.concat(r, />/))), contains: [{ className: "name", begin: r, relevance: 0 }, { begin: />/, relevance: 0, endsParent: true }] }] };
  }]);
}, 308738, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 215231, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 439105, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 57900, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 813079, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 55409, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 301147, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 58124, 682917, 227929, 865594, 232278, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(402818), a = e.i(555145), s = e.i(721455), o = e.i(285042), n = e.i(704273), l = e.i(887527), c = e.i(935020), d = e.i(892194), u = e.i(524473), p = e.i(575084), f = e.i(541075), m = e.i(191788), h = e.i(325059);
  let g = { x: -1e3, y: -1e3 };
  function b(e2) {
    return "items" in e2;
  }
  function v(e2) {
    return "check" in e2;
  }
  function x(e2) {
    return "label" in e2;
  }
  function y(e2) {
    return "divider" in e2;
  }
  e.s(["f", 0, g], 682917);
  let _ = 500;
  var w = e.i(979021);
  let k = ({ element: e2, position: t2, offset: r2 = { x: 0, y: 0 }, isRtl: i2 = false }) => {
    let [a2, s2] = (0, m.useState)({ width: window.innerWidth, height: window.innerHeight }), [o2, n2] = (0, m.useState)({ x: t2.x, y: t2.y });
    (0, m.useLayoutEffect)(() => {
      n2({ x: t2.x, y: t2.y });
    }, [t2.x, t2.y]);
    let l2 = (0, m.useCallback)((e3) => {
      let { width: s3, height: l3 } = a2;
      if (t2.x < 0 || t2.y < 0) return;
      let c2 = { x: 0, y: 0 };
      i2 ? (c2.x = -((e3.offsetWidth + r2.x) * 1), t2.x + c2.x <= 0 && (c2.x = 0)) : e3.offsetWidth + t2.x > s3 && (c2.x = -((e3.offsetWidth + r2.x) * 1));
      let d2 = t2.y + e3.offsetHeight, u2 = d2 > l3 - 8, p2 = t2.y - 8 >= e3.offsetHeight + r2.y;
      u2 && p2 ? c2.y = -((e3.offsetHeight + r2.y) * 1) : u2 && (c2.y = -Math.min(d2 - l3 + 8, t2.y - 8));
      let f2 = { x: Math.max(t2.x + c2.x, 8), y: t2.y + c2.y };
      (f2.x !== o2.x || f2.y !== o2.y) && n2(f2);
    }, [a2, t2.x, t2.y, i2, o2.x, o2.y, r2.x, r2.y]);
    return (0, m.useEffect)(() => {
      let e3 = (0, w.default)(() => {
        s2({ width: window.innerWidth, height: window.innerHeight });
      }, 150);
      return window.addEventListener("resize", e3), () => {
        window.removeEventListener("resize", e3);
      };
    }, []), (0, m.useEffect)(() => {
      e2 && l2(e2);
    }, [l2, e2]), { calculatePosition: l2, position: o2 };
  };
  e.s(["f", 0, k], 227929);
  let O = ({ isOpen: e2, onClose: c2, menuItems: p2, position: g2, parentOffset: _2 = { x: 0, y: 0 }, id: w2, activeElement: O2, size: j2 = "medium", inEditorContext: C, ref: R }) => {
    let I = (0, h.i)(), A = (0, m.useRef)(null), T = (0, d.W)("gray.300", "gray.600"), L = (0, d.W)("gray.500", "gray.400"), D = (0, d.W)("gray.50", "elevation.3"), { position: P, calculatePosition: $ } = k({ element: A.current, position: g2, offset: _2, isRtl: I }), N = () => {
      let e3 = A.current?.parentNode || null;
      "function" == typeof R ? R(e3) : R && (R.current = e3);
    };
    (0, m.useEffect)(() => {
      R && N();
    }, [R]);
    let M = p2.map((e3) => y(e3) ? "divider" : e3.key).join(",");
    (0, m.useEffect)(() => {
      A.current && $(A.current);
    }, [M, g2]);
    let z = (0, m.useMemo)(() => p2.filter((e3) => x(e3)), [p2]), W = !!z.find((e3) => v(e3)), U = !!z.find((e3) => e3.icon);
    return (0, t.jsx)(s.k, { isOpen: e2, onClose: c2, closeOnBlur: false, closeOnSelect: true, children: (0, t.jsx)(n.f, { "data-menu-id": w2, motionProps: { variants: { enter: { opacity: 1, scale: 1, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } }, exit: { opacity: 0, scale: 0.8, transition: { duration: 0.1, ease: "easeOut" } } } }, ...C ? { "data-in-editor-focus": true } : {}, zIndex: "tooltip", maxHeight: "90vh", overflowY: "auto", rootProps: { style: { top: P.y, left: P.x } }, ref: (e3) => {
      A.current = e3, N(), e3 && $(e3);
    }, fontSize: "xs" === j2 ? "xs" : "small" === j2 ? "sm" : "large" === j2 ? "lg" : "md", children: p2.map((e3, s2) => y(e3) ? (0, t.jsx)(i.f, { color: T, my: "xs" === j2 || "small" === j2 ? 1 : "large" === j2 ? 3 : 2 }, `divider-${s2}`) : "title" in e3 ? (0, t.jsx)(l.f, { color: L, ps: 3, children: e3.title }, e3.key) : "element" in e3 ? (0, t.jsx)(r.f, { children: e3.element(c2) }, e3.key) : (0, t.jsx)(o.f, { py: "xs" === j2 || "small" === j2 ? 1 : "large" === j2 ? 3 : 2, cursor: "pointer", icon: (0, t.jsx)(S, { item: e3, menuHasIcons: U, menuHasChecked: W }), background: (x(e3) ? e3.background : void 0) || (O2 === e3.key ? D : void 0), closeOnSelect: !b(e3), onClick: b(e3) ? void 0 : e3.onClick, isDisabled: e3.disabled, color: e3.color, "data-menu-item-key": e3.key, children: (0, t.jsxs)(a.f, { width: "100%", pointerEvents: "none", children: [(0, t.jsx)(r.f, { flexGrow: 2, children: e3.label }), e3.rightIcon && (0, t.jsx)(r.f, { flexGrow: 0, ps: 2, children: (0, t.jsx)(E, { icon: e3.rightIcon }) }), b(e3) && (0, t.jsx)(r.f, { flexGrow: 0, ps: 2, children: (0, t.jsx)(f.f, { icon: I ? u.i4 : u.Vl }) })] }) }, e3.key)) }) });
  }, S = ({ item: e2, menuHasIcons: r2, menuHasChecked: i2 }) => (0, t.jsx)(a.f, { justifyContent: "center", children: (0, t.jsxs)(t.Fragment, { children: [i2 && (0, t.jsx)(j, { item: e2 }), r2 && (0, t.jsx)(E, { icon: e2.icon })] }) }), j = ({ item: e2 }) => v(e2) && e2.check ? "multiple" === e2.check ? (0, t.jsx)(f.f, { icon: p.qw, width: "1em" }) : (0, t.jsx)(f.f, { icon: p.Le, width: "1em" }) : (0, t.jsx)(r.f, { width: "1em" }), E = ({ icon: e2 }) => e2 ? "icon" in e2 ? (0, t.jsx)(f.f, { icon: e2, width: "1em" }) : e2 : (0, t.jsx)(r.f, { width: "1em" });
  e.s(["f", 0, ({ onClose: e2, isOpen: r2, menuItems: i2, position: a2, size: s2 = "medium", inEditorContext: o2 }) => {
    let { setMenuRef: n2, openMenus: l2, getMenuItems: d2 } = (({ menuItems: e3, position: t2, isOpen: r3, onClose: i3 }) => {
      let a3, s3, o3, n3 = (0, m.useRef)(null), l3 = (0, m.useRef)(/* @__PURE__ */ new Map()), [c2, d3] = (0, m.useState)([]), { itemsIndex: u2, itemsHash: p2, getItemFromKey: f2 } = (a3 = /* @__PURE__ */ new Map(), (s3 = (e4, t3 = []) => {
        e4.forEach((e5, r4) => {
          if (!x(e5)) return;
          let i4 = e5.key;
          if (a3.has(i4)) throw console.log(a3.get(i4)), Error(`duplicated key=${i4}`);
          let o4 = [...t3, r4];
          a3.set(i4, o4), b(e5) && s3(e5.items, o4);
        });
      })(e3), o3 = [...a3.entries()].map(([e4, t3]) => `${e4}:${t3.join("|")}`).join(","), { itemsIndex: a3, itemsHash: o3, getItemFromKey: (e4, t3) => ((e5, t4) => {
        let r4 = null;
        for (let i4 of e5) {
          if (!(r4 = t4[i4])) throw console.log(e5, i4), Error("item not found");
          t4 = b(r4) ? r4.items : [];
        }
        if (!r4) throw console.log(e5), Error("item not found");
        return r4;
      })(a3.get(e4) || [], t3) }), h2 = (0, m.useCallback)((t3) => {
        let r4 = t3.target;
        if (!(r4 instanceof HTMLElement)) return;
        let i4 = r4?.closest("[data-menu-item-key]"), a4 = r4?.closest("[data-menu-id]");
        if (!(a4 instanceof HTMLElement) || !(i4 instanceof HTMLElement)) return;
        let s4 = a4?.getAttribute("data-menu-id") || "", o4 = i4?.getAttribute("data-menu-item-key") || "";
        if (!s4 || !o4) return;
        let p3 = l3.current.get(s4);
        if (!p3) return;
        let { trigger: m2, hideTimer: h3 } = p3, g2 = `${s4}:${o4}`, v2 = u2.get(o4)?.length, x2 = l3.current.get(v2 && c2[v2]?.key || "") ?? {}, { element: y2, key: w2, hideTimer: k2 } = x2 ?? {}, O2 = (e4 = _) => {
          x2.hideTimer = setTimeout(() => {
            d3((e5) => {
              let t4 = e5.splice(0, v2);
              return e5.forEach(({ key: e6 }) => {
                let t5 = l3.current.get(e6);
                t5 && (t5.hideTimer && clearTimeout(t5.hideTimer), l3.current.delete(e6));
              }), t4;
            });
          }, e4);
        };
        if (h3 && (clearTimeout(h3), p3.hideTimer = void 0), o4 === w2) {
          p3.trigger = { x: t3.clientX, y: t3.clientY }, k2 && (clearTimeout(k2), x2.hideTimer = void 0);
          return;
        }
        if (y2 && m2 && (function({ el: e4, initial: t4, currentCoords: r5 }) {
          if (!e4 || e4.offsetTop < 0 || e4.offsetLeft < 0 || e4.offsetLeft < t4.x && r5.x > t4.x || e4.offsetLeft > t4.x && r5.x < t4.x) return false;
          let i5 = { x: 0 };
          e4.offsetLeft < t4.x && (i5.x += e4.offsetWidth);
          let a5 = (({ initial: e5, top: t5, bottom: r6 }) => {
            let i6 = Math.abs(t5.x - e5.x), a6 = Math.abs(t5.y - e5.y), s6 = Math.abs(r6.y - e5.y);
            return 0 === i6 ? { alpha: 0, beta: 0 } : { alpha: Math.atan(a6 / i6), beta: Math.atan(s6 / i6) };
          })({ initial: t4, top: { y: e4.offsetTop, x: e4.offsetLeft + i5.x }, bottom: { y: e4.offsetTop + e4.offsetHeight, x: e4.offsetLeft + i5.x } }), s5 = Math.atan(Math.abs(t4.y - r5.y) / Math.abs(r5.x - t4.x));
          return r5.y < t4.y ? s5 < a5.alpha : s5 < a5.beta;
        })({ el: y2, initial: m2, currentCoords: { x: t3.clientX, y: t3.clientY } })) {
          k2 || O2();
          return;
        }
        if (n3.current === g2) return;
        if (n3.current = g2, !b(f2(o4, e3))) {
          v2 && c2[v2] && O2(0);
          return;
        }
        h3 && (clearTimeout(h3), p3.hideTimer = void 0);
        let S2 = c2.find(({ key: e4 }) => e4 === s4);
        if (!S2) return void console.error("menu not found", { openMenus: { ...c2 }, menuKey: s4 });
        let j2 = S2.position, E2 = a4?.scrollTop ?? 0, C = { x: (p3.element?.offsetLeft ?? j2.x) + (p3.element?.offsetWidth || 0), y: i4.offsetTop - E2 + (p3.element?.offsetTop ?? j2.y) };
        p3.trigger = { x: t3.clientX, y: t3.clientY }, d3((e4) => {
          let t4 = e4.slice(0, v2);
          return t4.push({ key: o4, position: C, offset: { x: p3.element?.offsetWidth || i4.offsetWidth, y: -1 * i4.offsetHeight } }), l3.current.has(o4) || l3.current.set(o4, {}), l3.current.get(o4).key = o4, t4;
        });
      }, [c2, p2]);
      return (0, m.useEffect)(() => (window.addEventListener("mousemove", h2), () => {
        window.removeEventListener("mousemove", h2);
      }), [h2]), (0, m.useEffect)(() => {
        false === r3 ? (d3([]), l3.current = /* @__PURE__ */ new Map()) : d3([{ key: "_root", position: t2, offset: { x: 0, y: 0 } }]);
        let e4 = (e5) => {
          !r3 || e5.target?.closest("[data-menu-id]") || i3();
        };
        return window.addEventListener("mousedown", e4), () => {
          window.removeEventListener("mousedown", e4);
        };
      }, [r3, i3]), (0, m.useEffect)(() => {
        d3((e4) => (e4.length && (e4[0].position = { x: t2.x, y: t2.y }), e4));
      }, [t2.x, t2.y]), { setMenuRef: (e4) => (t3) => {
        l3.current.has(e4) || l3.current.set(e4, {}), l3.current.get(e4).element = t3;
      }, openMenus: c2, getMenuItems: function(t3) {
        if ("_root" === t3) return e3;
        let r4 = f2(t3, e3);
        return b(r4) ? r4.items : [];
      } };
    })({ isOpen: r2, onClose: e2, menuItems: i2, position: a2 });
    return (0, t.jsx)(c.f, { appendToParentPortal: false, children: [...l2, null].map((r3, i3) => null === r3 ? (0, t.jsx)(O, { id: "placeholder", menuItems: [], position: g, isOpen: false, onClose: e2, size: s2, inEditorContext: o2 }, `menu-${i3}`) : (0, t.jsx)(O, { id: r3.key, activeElement: l2[i3 + 1]?.key ?? void 0, menuItems: d2(r3.key), position: r3.position, parentOffset: r3.offset, isOpen: true, onClose: e2, ref: n2(r3.key), size: s2, inEditorContext: o2 }, `menu-${i3}`)) });
  }], 865594), e.s(["G", 0, () => {
    let [e2, t2] = (0, m.useState)(g), [r2, i2] = (0, m.useState)(false);
    return { onContextMenu: (e3) => {
      e3.stopPropagation(), e3.preventDefault(), t2({ x: e3.clientX, y: e3.clientY }), i2(true);
    }, menuProps: { isOpen: r2, position: e2, onClose: () => {
      i2(false), t2(g);
    } } };
  }, "F", 0, (e2) => {
    let [t2, r2] = (0, m.useState)(false), [i2, a2] = (0, m.useState)(g);
    return { onContextMenu: (i3) => {
      if (i3.stopPropagation(), i3.preventDefault(), e2.current) {
        let t3 = e2.current.getBoundingClientRect();
        a2({ x: t3.left, y: t3.bottom });
      }
      r2(!t2);
    }, menuProps: { isOpen: t2, position: i2, onClose: () => {
      r2(false), a2(g);
    } } };
  }], 232278), e.s([], 58124);
}, 818185, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(613616), i = e.i(818315), a = e.i(191788);
  let s = (e2, t2) => Math.abs(e2 - t2) / t2 > 0.15;
  e.s(["$", 0, ({ src: e2, fallbackSrc: o, alt: n = "", tileAspectRatio: l, pagePeek: c = false, onLoad: d, onError: u, loading: p }) => {
    let [f, m] = (0, a.useState)(false), [h, g] = (0, a.useState)(false), [b, v] = (0, a.useState)(false);
    return (0, t.jsxs)(r.f, { position: "relative", w: "100%", h: "100%", align: "center", justify: "center", overflow: "hidden", children: [f && (0, t.jsx)(i.f, { src: e2, fallbackSrc: o, alt: "", loading: p, position: "absolute", inset: 0, objectFit: "cover", w: "100%", h: "100%", filter: "blur(24px) brightness(80%)", transform: "scale(2)", "aria-hidden": true }), (0, t.jsx)(i.f, { src: e2, fallbackSrc: o, alt: n, loading: p, onLoad: (t2) => {
      d?.(t2);
      let { naturalWidth: r2, naturalHeight: i2, src: a2 } = t2.currentTarget;
      if (!r2 || !i2 || a2 !== e2) return;
      let o2 = r2 / i2;
      g(o2 > 1), v(o2 > l), m(s(o2, l));
    }, onError: u, ...f && c ? { position: "absolute", top: "7%", insetStart: `calc((100% - ${h ? "70%" : "45%"}) / 2)`, w: h ? "70%" : "45%", h: "auto", maxH: "none", borderRadius: "sm" } : f ? { objectFit: "contain", position: "relative", w: "100%", h: "100%" } : { objectFit: "cover", position: "relative", flexShrink: 0, ...b ? { w: "auto", h: "100%", minW: "100%", maxW: "none" } : { w: "100%", h: "auto", minH: "100%" } } })] });
  }, "X", 0, s]);
}, 527799, 127050, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(555145), i = e.i(887527), a = e.i(892194), s = e.i(707065), o = e.i(530521), n = e.i(191788);
  let l = `
  @keyframes sparkle-large {
    0%, 20%, 80%, 100% { 
      transform: scale(1.1);
    }
    50% { 
      transform: scale(0.9);
    }
  }

  @keyframes sparkle-small {
    0%, 20%, 80%, 100% { 
      transform: scale(1.2);
    }
    50% { 
      transform: scale(1);
    }
  }

  @keyframes sparkle-dot-top {
    0%, 20%, 80%, 100% { 
      transform: scale(1.1) translateX(0px);
    }
    50% { 
      transform: scale(0.9) translateX(0.5px);
    }
  }

  @keyframes sparkle-dot-bottom {
    0%, 20%, 80%, 100% { 
      transform: scale(1.1) translateX(0.5px);
    }
    50% { 
      transform: scale(0.9) translateX(0px);
    }
  }
`, c = ({ variant: e2 = "gradient", color: r2, isAnimated: i2 = true }) => {
    let s2 = (0, n.useId)(), c2 = (0, o.s)("colors", r2 || "blue.900"), d2 = (() => {
      switch (e2) {
        case "currentColor":
          return "currentColor";
        case "solid":
          return c2;
        default:
          return `url(#sparkle-gradient-${s2})`;
      }
    })(), u = (0, a.W)("var(--chakra-colors-blue-400)", "var(--chakra-colors-blue-300)"), p = (0, a.W)("var(--chakra-colors-blue-700)", "var(--chakra-colors-blue-500)");
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)("style", { children: l }), (0, t.jsxs)("svg", { width: 24, height: 24, viewBox: "-1 -1 26 26", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: ["gradient" === e2 && (0, t.jsx)("defs", { children: (0, t.jsxs)("linearGradient", { id: `sparkle-gradient-${s2}`, x1: "0%", y1: "0%", x2: "20", y2: "20", gradientUnits: "userSpaceOnUse", gradientTransform: "translate(0,0)", children: [(0, t.jsx)("stop", { offset: "0%", stopColor: u }), (0, t.jsx)("stop", { offset: "50%", stopColor: p }), (0, t.jsx)("stop", { offset: "100%", stopColor: u }), i2 && (0, t.jsx)("animateTransform", { attributeName: "gradientTransform", type: "translate", values: "-36 0; 36 0;", dur: "3s", repeatCount: "indefinite" })] }) }), (0, t.jsx)("path", { d: "M23.7371 14.4666C23.5971 14.6386 23.3914 14.738 23.1691 14.738C19.8643 14.738 17.185 17.4354 17.185 20.7521C17.185 20.9862 17.0862 21.1934 16.9154 21.3343C16.7837 21.442 16.6191 21.5 16.4503 21.5C16.4009 21.5 16.3516 21.4959 16.3001 21.4855C15.9626 21.4171 15.7177 21.1084 15.7177 20.7521C15.7177 17.4354 13.0385 14.738 9.7439 14.738C9.51137 14.738 9.30559 14.6386 9.16566 14.4666C9.02573 14.2947 8.97016 14.0689 9.01544 13.8493C9.08334 13.5095 9.38996 13.263 9.7439 13.263C13.0385 13.263 15.7177 10.5657 15.7177 7.2489C15.7177 7.00444 15.8289 6.78277 16.0161 6.64397C16.2055 6.50309 16.4462 6.46373 16.6767 6.53417C16.9751 6.62739 17.185 6.9195 17.185 7.2489C17.185 10.5657 19.8643 13.263 23.1588 13.263C23.5128 13.263 23.8194 13.5095 23.8873 13.8493C23.9305 14.0689 23.877 14.2947 23.7371 14.4666Z", fill: d2, style: { animation: i2 ? "sparkle-large 2s ease-in-out infinite" : "none", transformOrigin: "16.5px 14px" } }), (0, t.jsx)("path", { d: "M8.73882 9.18912C8.77194 9.35249 8.73054 9.52214 8.62706 9.6499V9.6478C8.52357 9.77766 8.36834 9.85096 8.20483 9.85096C6.46004 9.85096 5.04434 11.2836 5.04434 13.0429C5.04434 13.2167 4.96983 13.3717 4.84358 13.4764C4.7463 13.556 4.62418 13.6 4.5 13.6C4.46481 13.6 4.42756 13.5979 4.3903 13.5895C4.1378 13.5372 3.95566 13.3089 3.95566 13.0429C3.95566 11.2836 2.53996 9.85096 0.80138 9.85096C0.629592 9.85096 0.476431 9.77766 0.372945 9.6499C0.269458 9.52004 0.228063 9.35249 0.261179 9.18912C0.312922 8.9336 0.538524 8.74929 0.80138 8.74929C2.53996 8.74929 3.95566 7.3167 3.95566 5.55737C3.95566 5.37515 4.03845 5.20969 4.17712 5.10707C4.31786 5.00235 4.49586 4.97302 4.66558 5.02538C4.88911 5.0945 5.04434 5.31442 5.04434 5.55737C5.04434 7.3167 6.46004 8.74929 8.19862 8.74929C8.46148 8.74929 8.68708 8.9336 8.73882 9.18912Z", fill: d2, style: { animation: i2 ? "sparkle-small 2s ease-in-out infinite" : "none", transformOrigin: "4.5px 9.2px" } }), (0, t.jsx)("path", { d: "M13.1 4.10001C13.1 4.92721 12.4299 5.60001 11.6 5.60001C10.7728 5.60001 10.1 4.92721 10.1 4.10001C10.1 3.2728 10.7728 2.60001 11.6 2.60001C12.4272 2.60001 13.1 3.2728 13.1 4.10001Z", fill: d2, style: { animation: i2 ? "sparkle-dot-top 2s ease-in-out infinite" : "none", transformOrigin: "11.6px 4.1px" } }), (0, t.jsx)("path", { d: "M5.84998 19.1C5.84998 18.2728 6.52001 17.6 7.34998 17.6C8.17718 17.6 8.84998 18.2728 8.84998 19.1C8.84998 19.9272 8.17718 20.6 7.34998 20.6C6.52277 20.6 5.84998 19.9272 5.84998 19.1Z", fill: d2, style: { animation: i2 ? "sparkle-dot-bottom 2s ease-in-out infinite" : "none", transformOrigin: "7.35px 19.1px" } })] })] });
  };
  e.s(["f", 0, c], 127050);
  let d = s.q`
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
`;
  e.s(["f", 0, ({ showLoadingIcon: e2 = true, children: s2, ...o2 }) => {
    let n2 = (0, a.W)("linear(to-r, blue.400 0%, blue.700 50%, blue.400 100%)", "linear(to-r, blue.300 0%, blue.500 50%, blue.300 100%)"), l2 = (0, t.jsx)(i.f, { ...o2, fontSize: o2.fontSize || "sm", fontWeight: "semibold", backgroundClip: "text", bgGradient: n2, backgroundSize: "200% 100%", animation: `${d} 3s linear infinite`, children: s2 });
    return e2 ? (0, t.jsxs)(r.f, { justify: "center", align: "center", children: [(0, t.jsx)(c, {}), l2] }) : l2;
  }], 527799);
}, 372966, (e) => {
  "use strict";
  let t = { src: e.i(120022).default, width: 600, height: 315, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, t]);
}, 945155, 754772, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(969641), a = e.i(555145), s = e.i(676828), o = e.i(775493), n = e.i(704077), l = e.i(112010), c = e.i(588183), d = e.i(75495), u = e.i(751827), p = e.i(918228), f = e.i(887527);
  e.i(828525);
  var m = e.i(661e3), h = e.i(358280), g = e.i(191788), b = e.i(82050), v = e.i(103104), x = e.i(418755);
  e.i(734710);
  var y = e.i(468738), _ = e.i(78387), w = e.i(335884), k = e.i(335799), O = e.i(970346), S = e.i(344233), j = e.i(575329), E = e.i(292750), C = e.i(189225), R = e.i(963912), I = e.i(406112), A = e.i(620020), T = e.i(575084), L = e.i(541075), D = e.i(896620), P = e.i(876533), $ = e.i(408122), N = e.i(727961), M = e.i(976154), z = e.i(792565), W = e.i(907839);
  let U = { [M.J.DeceptiveOrMisleading]: { title: (0, t.jsx)(h.O, { id: "Y5QK1F" }) }, [M.J.Explicit]: { title: (0, t.jsx)(h.O, { id: "Zeb01n" }) }, [M.J.Other]: { title: (0, t.jsx)(h.O, { id: "_IX_7x" }) }, [M.J.Spam]: { title: (0, t.jsx)(h.O, { id: "Y5QK1F" }) }, [M.J.Inappropriate]: { title: (0, t.jsx)(h.O, { id: "Zeb01n" }) } }, B = [M.J.DeceptiveOrMisleading, M.J.Explicit, M.J.Other], F = ({ docId: e2, buttonType: r2, onSubmitReport: a2, buttonProps: s2 }) => {
    let [o2] = (0, z.j)(W.f.abuseReports, []), [n2, l2] = (0, g.useState)(o2.includes(e2 || "")), { isOpen: c2, onOpen: d2, onClose: u2 } = (0, I.f)({ id: "report-page-modal" }), p2 = (0, g.useCallback)(() => {
      l2(true), u2(), a2?.();
    }, [u2, a2]);
    return n2 || !e2 ? null : (0, t.jsxs)(t.Fragment, { children: [c2 && (0, t.jsx)(G, { docId: e2, isOpen: true, onClose: u2, onSubmit: p2 }), "iconRight" === r2 ? (0, t.jsx)(D.f, { label: (0, t.jsx)(h.O, { id: "ch68HI" }), children: (0, t.jsx)(S.f, { "aria-label": $.X._({ id: "ch68HI" }), borderInlineStartWidth: "0px", variant: "plain", size: "sm", borderInlineStartRadius: 0, icon: (0, t.jsx)(L.f, { icon: T.OU, size: "sm" }), onClick: d2, ...s2 }) }) : "button" === r2 ? (0, t.jsx)(i.f, { marginX: "auto", colorScheme: "gray", color: "gray.500", size: "sm", variant: "ghost", leftIcon: (0, t.jsx)(L.f, { icon: T.OU }), onClick: d2, children: (0, t.jsx)(h.O, { id: "ch68HI" }) }) : null] });
  }, G = ({ docId: e2, isOpen: r2, onClose: a2, onSubmit: s2 }) => {
    let [m2, b2] = (0, z.j)(W.f.abuseReports, []), [v2, x2] = (0, g.useState)(), [y2] = (0, N.fY)(), [_2, w2] = (0, g.useState)(), S2 = (0, A.f)(), I2 = (0, g.useCallback)(() => {
      v2 && y2({ variables: { input: { docId: e2, reason: v2, description: _2 } } }).then(() => {
        b2([...m2, e2]), S2({ title: (0, t.jsx)(h.O, { id: "7sBcV9" }), description: (0, t.jsx)(h.O, { id: "m02YqD" }), status: "success", duration: 5e3, isClosable: true, position: "top" }), s2();
      });
    }, [v2, y2, e2, _2, b2, m2, S2, s2]);
    return (0, t.jsx)(P.f, { isDark: false, children: (0, t.jsxs)(o.n, { isOpen: r2, onClose: a2, trapFocus: false, children: [(0, t.jsx)(u.f, {}), (0, t.jsxs)(c.f, { children: [(0, t.jsx)(j.f, { children: (0, t.jsx)(h.O, { id: "ch68HI" }) }), (0, t.jsx)(l.f, {}), (0, t.jsx)(n.f, { children: (0, t.jsxs)(p.f, { spacing: 0, children: [(0, t.jsx)(f.f, { mb: 6, children: (0, t.jsx)(h.O, { id: "oNyQYO" }) }), (0, t.jsx)(C.x, { onChange: (e3) => {
      x2(e3);
    }, value: v2, children: (0, t.jsx)(p.f, { children: B.map((e3) => {
      let r3 = U[e3];
      return (0, t.jsx)(E.f, { value: e3, children: r3?.title }, e3);
    }) }) }), (0, t.jsx)(O.f, { in: v2 === M.J.Other, children: (0, t.jsx)(R.f, { onChange: (e3) => {
      w2(e3.target.value);
    }, maxLength: 200, placeholder: $.X._({ id: "1ULmtx" }), mt: 4 }) })] }) }), (0, t.jsx)(d.f, { children: (0, t.jsxs)(k.f, { children: [(0, t.jsx)(i.f, { colorScheme: "gray", onClick: a2, variant: "ghost", children: (0, t.jsx)(h.O, { id: "dEgA5A" }) }), (0, t.jsx)(D.f, { label: (0, t.jsx)(h.O, { id: "h7-4yF" }), placement: "top", isDisabled: !!v2, shouldWrapChildren: true, children: (0, t.jsx)(i.f, { onClick: I2, variant: "hazardous", isDisabled: !v2, children: (0, t.jsx)(h.O, { id: "ovTgfk" }) }) })] }) })] })] }) });
  };
  e.s(["f", 0, F], 754772), e.s(["f", 0, ({ link: e2, confirmFunction: k2, onClose: O2 }) => {
    let S2 = (0, x.g)(b.$), j2 = (0, y.T)(), E2 = (0, g.useRef)(false), C2 = (0, w.T)() ? "gamma.site" : "gamma.app";
    return (0, g.useEffect)(() => {
      E2.current || (E2.current = true, j2?.track(_.o.ABUSE_LINK_INTERCEPT_SHOWN, { docId: S2, link: e2 }));
    }, [j2, S2, e2]), (0, t.jsxs)(o.n, { isOpen: true, trapFocus: false, onClose: () => O2("cancel"), children: [(0, t.jsx)(u.f, {}), (0, t.jsxs)(c.f, { children: [(0, t.jsx)(l.f, {}), (0, t.jsx)(n.f, { alignItems: "center", textAlign: "center", children: (0, t.jsxs)(p.f, { mt: 8, spacing: 4, children: [(0, t.jsx)(r.f, { mx: "auto", children: (0, t.jsx)(m.f, { w: "16" }) }), (0, t.jsx)(s.f, { size: "lg", children: (0, t.jsx)(h.O, { id: "7kvRf4", values: { GAMMA_PROPER_NOUN: v.Wk } }) }), (0, t.jsx)(f.f, { children: (0, t.jsx)(h.O, { id: "wkyxjZ", values: { gammaProperty: C2 }, components: { 0: (0, t.jsx)("code", {}) } }) }), (0, t.jsx)(f.f, { fontSize: "sm", py: 1, borderRadius: "sm", color: "gray.600", fontFamily: "mono", bg: "blackAlpha.100", children: e2 }), (0, t.jsx)(p.f, { spacing: 2, mt: 2, children: (0, t.jsx)(i.f, { variant: "plain", onClick: () => {
      k2(e2), j2?.track(_.o.ABUSE_LINK_INTERCEPT_CONTINUE, { docId: S2, link: e2 }), O2("continue");
    }, children: (0, t.jsx)(h.O, { id: "xGVfLh" }) }) }), (0, t.jsx)(i.f, { onClick: () => {
      j2?.track(_.o.ABUSE_LINK_INTERCEPT_CANCEL, { docId: S2, link: e2 }), O2("cancel");
    }, variant: "solid", children: (0, t.jsx)(h.O, { id: "zx59ra" }) }), (0, t.jsx)(a.f, { pt: 2, flex: 1, children: (0, t.jsx)(F, { docId: S2, buttonType: "button", onSubmitReport: () => O2("report") }) })] }) }), (0, t.jsx)(d.f, {})] })] });
  }], 945155);
}, 479886, (e) => {
  "use strict";
  var t = e.i(921495), r = e.i(367792);
  let i = (e2, r2 = [], i2 = []) => {
    if (!e2 || e2.startsWith("#")) return "unknown";
    try {
      let a2 = new URL(e2), s2 = (0, t.removeWWWPrefix)(a2.hostname);
      if (i2.includes(s2)) return "trusted";
      let o = r2.find((t2) => t2.url === e2);
      if (!o) return "unknown";
      if (3 === o.status) return "untrusted";
      if (2 === o.status) return "unknown";
      if (1 === o.status) return "trusted";
      o.status;
    } catch (t2) {
      console.error("[getLinkTrustLevel] Error checking link", e2, t2);
    }
    return "unknown";
  }, a = "/[untrusted-url]", s = ["javascript:", "data:", "vbscript:"];
  e.s(["B", 0, a, "Q", 0, i, "z", 0, (e2, t2 = [], s2 = []) => {
    if (!e2) return "";
    let o = i(e2, t2, s2);
    return "trusted" === o ? e2 : "untrusted" === o ? `${r.S.FRONTEND_URL}${a}` : `${r.S.FRONTEND_URL}/external-link?url=[${encodeURIComponent(e2)}]`;
  }, "u", 0, (e2) => {
    try {
      return s.includes(new URL(e2).protocol);
    } catch {
      return false;
    }
  }]);
}, 150536, 392182, (e) => {
  "use strict";
  var t = e.i(367792);
  e.i(261991);
  var r = e.i(305524);
  let i = /\.(png|jpe?g|gif|webp|svg|avif|bmp)$/i, a = (e2) => /\.(pptx|potx)$/i.test(e2), s = (e2) => /\.pdf$/i.test(e2);
  async function o(e2) {
    try {
      let r2 = await fetch(`${t.S.API_HOST}/harness-sessions/${encodeURIComponent(e2)}/source-files`, { credentials: "include" });
      if (!r2.ok) return [];
      return (await r2.json()).files;
    } catch {
      return [];
    }
  }
  e.s(["F", 0, (e2) => e2.split("/").pop() ?? e2, "a", 0, (e2) => {
    let t2 = e2.lastIndexOf("/");
    return -1 === t2 ? "" : e2.slice(0, t2);
  }, "c", 0, (e2) => /\.html?$/i.test(e2), "i", 0, (e2) => i.test(e2), "J", 0, s, "Z", 0, a], 392182);
  let n = /* @__PURE__ */ new Map(), l = (e2) => a(e2.name) || s(e2.name);
  e.s(["u", 0, o, "w", 0, function(e2) {
    return n.get(e2) ?? [];
  }, "Q", 0, function(e2, i2, a2) {
    a2 && i2.filter(l).forEach((i3) => {
      (0, r.uploadFile)(i3, a2, { onUploadComplete: (t2) => {
        let r2 = n.get(e2) ?? [];
        for (n.delete(e2), n.set(e2, [...r2, { name: i3.name, url: t2.src }]); n.size > 20; ) {
          let e3 = n.keys().next().value;
          if (void 0 === e3) break;
          n.delete(e3);
        }
      }, onUploadFailed: () => {
      } }, "node", "all", t.S.TRANSLOADIT_FILE_TEMPLATE_ID);
    });
  }], 150536);
}, 657389, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(892194), a = e.i(707065), s = e.i(191788);
  let o = 12 + 2 * Math.PI * 3.5, n = (e2, t2, r2 = false) => {
    let i2 = " a3.5,3.5 0 0 1 7,0 l0,6", a2 = " a3.5,3.5 0 0 0 7,0", s2 = " l0,-6" + i2 + a2;
    return r2 ? `M${t2},${14.5} l0,-9.5${i2}${a2}${s2.repeat(e2 - 1)}` : `M${t2},11${s2.repeat(e2)}`;
  }, l = "linear-gradient(to right, transparent, black 35%)", c = a.q`
  from {
    stroke-dashoffset: ${2 * o};
    transform: translateX(0);
  }
  to {
    stroke-dashoffset: ${o};
    transform: translateX(-${14}px);
  }
`, d = Math.floor(232 / 14), u = 2 + 14 * d + 6, p = Math.ceil(2 / 14), f = d * o + 3.5, m = n(d, 2, true), h = f / o * 0.4, g = a.q`
  from { stroke-dashoffset: ${f}; }
  to { stroke-dashoffset: 0; }
`, b = a.q`
  from { opacity: 0; }
  to { opacity: 0; }
`, v = a.q`
  from { opacity: 1; }
  to { opacity: 1; }
`, x = "linear-gradient(to right, transparent, black 17.5%, black 100%)", y = a.q`
  from { mask-position: 100% 0; -webkit-mask-position: 100% 0; }
  to { mask-position: 0% 0; -webkit-mask-position: 0% 0; }
`, _ = d + 2 + p, w = _ * o, k = n(_, 2 - 14 * p), O = ({ id: e2, width: r2, animate: a2, repeat: s2 = false }) => {
    let o2 = (0, i.W)("var(--chakra-colors-blue-400)", "var(--chakra-colors-blue-300)"), n2 = (0, i.W)("var(--chakra-colors-blue-700)", "var(--chakra-colors-blue-500)");
    return (0, t.jsx)("defs", { children: (0, t.jsxs)("linearGradient", { id: e2, x1: "0", y1: "0", x2: r2, y2: "0", gradientUnits: "userSpaceOnUse", spreadMethod: s2 ? "repeat" : void 0, children: [(0, t.jsx)("stop", { offset: "0%", stopColor: o2 }), (0, t.jsx)("stop", { offset: "50%", stopColor: n2 }), (0, t.jsx)("stop", { offset: "100%", stopColor: o2 }), a2 && (0, t.jsx)("animateTransform", { attributeName: "gradientTransform", type: "translate", values: s2 ? `0 0; ${r2} 0` : `${-1.5 * r2} 0; ${1.5 * r2} 0`, dur: "3s", repeatCount: "indefinite" })] }) });
  }, S = 1.9;
  e.s(["s", 0, ({ variant: e2, size: i2 = 12, aspect: d2 = S }) => {
    let [p2] = (0, s.useState)(() => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false), _2 = (0, s.useId)(), j = `url(#squiggle-gradient-${_2})`, E = Math.ceil(i2 * u / 16), C = (0, s.useMemo)(() => {
      let e3, t2, r2;
      return r2 = 2 + Math.ceil(((t2 = (e3 = 16 * d2) - 2) + 3) / 14), { viewW: e3, len: r2 * o, d: n(r2, t2 - (r2 - 2) * 14), gradientW: 2 * e3 };
    }, [d2]), R = (0, s.useMemo)(() => a.q`
      from { width: ${8 * i2 / 16}px; }
      to { width: ${E}px; }
    `, [i2, E]);
    return "window" === e2 ? (0, t.jsxs)(r.f, { as: "svg", "data-squiggle": "window", w: `${i2 * d2}px`, h: `${i2}px`, flex: "none", viewBox: `0 0 ${C.viewW} 16`, sx: { maskImage: l, WebkitMaskImage: l, "& path": { animation: `${c} 0.8s linear infinite` } }, children: [(0, t.jsx)(O, { id: `squiggle-gradient-${_2}`, width: C.gradientW, animate: true }), (0, t.jsx)("mask", { id: `squiggle-snake-${_2}`, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: C.viewW, height: 16, children: (0, t.jsx)("path", { d: C.d, fill: "none", stroke: "#fff", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: `${C.len} ${C.len}`, strokeDashoffset: 2 * o }) }), (0, t.jsx)("rect", { x: "0", y: "0", width: C.viewW, height: 16, fill: j, mask: `url(#squiggle-snake-${_2})` })] }) : (0, t.jsxs)(r.f, { position: "relative", h: `${i2}px`, w: p2 ? `${E}px` : `${8 * i2 / 16}px`, flex: "none", overflow: "hidden", animation: p2 ? void 0 : `${R} ${h}s linear forwards`, children: [!p2 && (0, t.jsxs)(r.f, { as: "svg", "data-squiggle": "grow", position: "absolute", top: 0, insetStart: 0, w: `${E}px`, h: `${i2}px`, viewBox: `0 0 ${u} 16`, opacity: 0, sx: { animation: `${v} ${h}s linear`, "& path": { animation: `${g} ${h}s linear forwards` } }, children: [(0, t.jsx)(O, { id: `squiggle-gradient-${_2}`, width: u, animate: true, repeat: true }), (0, t.jsx)("path", { d: m, fill: "none", stroke: j, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: `${f} ${f}`, strokeDashoffset: f })] }), (0, t.jsxs)(r.f, { as: "svg", "data-squiggle": "grow-slither", position: "absolute", top: 0, insetStart: 0, w: `${E}px`, h: `${i2}px`, viewBox: `0 0 ${u} 16`, sx: { maskImage: x, WebkitMaskImage: x, maskSize: "200% 100%", WebkitMaskSize: "200% 100%", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", ...p2 ? { maskPosition: "0% 0", WebkitMaskPosition: "0% 0", "& path": { animation: `${c} 0.8s linear infinite` } } : { animation: `${b} ${h}s linear, ${y} 0.4s ease ${h}s both`, "& path": { animation: `${c} 0.8s linear ${h}s infinite` } } }, children: [(0, t.jsx)(O, { id: `squiggle-slither-gradient-${_2}`, width: u, animate: true, repeat: true }), (0, t.jsx)("mask", { id: `squiggle-slither-snake-${_2}`, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: u, height: 16, children: (0, t.jsx)("path", { d: k, fill: "none", stroke: "#fff", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: `${w} ${w}`, strokeDashoffset: 2 * o }) }), (0, t.jsx)("rect", { x: "0", y: "0", width: u, height: 16, fill: `url(#squiggle-slither-gradient-${_2})`, mask: `url(#squiggle-slither-snake-${_2})` })] })] });
  }, "o", 0, S, "e", 0, O]);
}, 20189, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(892194), a = e.i(879913), s = e.i(707065), o = e.i(191788), n = e.i(657389);
  let l = 1.4 / 0.75, c = "13.57 13.57", d = [34, 61.15, 88.3, 115.45, 142.6, 169.75], u = (e2) => {
    let t2 = e2.map((e3) => (128 - e3).toFixed(2)), r2 = d.map((e3) => e3.toFixed(2));
    return `M${r2[0]} 128.00 L${r2[0]} ${t2[0]} A${c} 0 0 1 ${r2[1]} ${t2[0]} L${r2[1]} 114.42 A${c} 0 0 0 ${r2[2]} 114.42 L${r2[2]} ${t2[1]} A${c} 0 0 1 ${r2[3]} ${t2[1]} L${r2[3]} 114.42 A${c} 0 0 0 ${r2[4]} 114.42 L${r2[4]} ${t2[2]} A${c} 0 0 1 ${r2[5]} ${t2[2]} L${r2[5]} 128.00`;
  }, p = (0, s.q)(Object.fromEntries(Array.from({ length: 33 }, (e2, t2) => {
    let r2 = t2 / 32;
    return [`${(100 * r2).toFixed(3)}%`, { d: `path('${u([0, 1, 2].map((e3) => 64.3 + 52.13 * Math.sin(2 * Math.PI * (r2 - 0.13 * e3))))}')` }];
  }))), f = u([0, 1, 2].map(() => 64.3));
  e.s(["f", 0, ({ size: e2 = 16, keepGradient: s2 = false }) => {
    let c2 = (0, a.f)(), d2 = (0, i.W)(false, true) && !s2, u2 = `squiggle-amplitude-${(0, o.useId)()}`, m = "number" == typeof e2 ? `${e2}px` : e2;
    return (0, t.jsxs)(r.f, { as: "svg", "aria-hidden": true, "data-squiggle": "wave", flex: "none", h: m, w: `calc(${m} * ${155.4 / 149.6})`, viewBox: "24.2 -11.8 155.4 149.6", sx: { "& path": { animation: `${p} ${l}s linear infinite` }, "@media (prefers-reduced-motion: reduce)": { "& path": { animation: "none" } } }, children: [!d2 && (0, t.jsx)(n.e, { id: u2, width: 155.4, animate: !c2, repeat: true }), (0, t.jsx)("path", { d: f, fill: "none", stroke: d2 ? "var(--chakra-colors-white)" : `url(#${u2})`, strokeWidth: 15.64, strokeLinecap: "round", strokeLinejoin: "round" })] });
  }]);
}, 341010, (e) => {
  "use strict";
  let t = "ai-generate", r = "ai-studio", i = "ai-generate-chat", a = [t, r, i];
  e.s(["t", 0, i, "L", 0, a, "w", 0, r, "$", 0, t, "Q", 0, 400, "r", 0, "mcp"]);
}, 786204, (e) => {
  "use strict";
  let t;
  var r, i, a = e.i(367792), s = e.i(980349), o = e.i(948408);
  let n = null, l = null;
  var c = ((r = {}).LOGIN_COMPLETE = "loginComplete", r.LOGIN_FAILURE = "loginFailure", r.SIGNUP_COMPLETE = "signupComplete", r), d = ((i = {}).ACCEPT_WORKSPACE_INVITATION = "accept-workspace-invitation", i.DOC_ACCESS_LINK = "doc-access-link", i.JOIN_WITH_CODE = "join-with-code", i.DEFAULT_LOGIN = "login", i.SIGNUP = "signup", i);
  let u = ["accept-workspace-invitation", "join-with-code"], p = { "accept-workspace-invitation": "workspaceInvitation", "doc-access-link": "docAccessLink", "join-with-code": "joinLink", login: "signup", signup: "signup" };
  e.s(["r", () => d, "$", 0, p, "d", () => c, "A", 0, u, "s", 0, ({ type: e2, params: r2, errorCallback: i2, redirectTo: c2, doneCallback: d2 }) => {
    let u2 = ((e3, t2) => {
      switch (e3) {
        case "join-with-code": {
          let { workspaceId: e4, inviteCode: r3, referredByUserId: i3, identity_provider: s2 } = t2, o2 = new URL(`${a.S.API_HOST || "https://gamma.app"}/organizations/${e4}/join/${r3}`);
          return i3 && o2.searchParams.set("referredByUserId", i3), s2 && o2.searchParams.set("identity_provider", s2), o2.toString();
        }
        case "accept-workspace-invitation": {
          let { workspaceId: e4, email: r3, inviteCode: i3, identity_provider: s2 } = t2, o2 = new URL(`${a.S.API_HOST}/invitations/workspaces/${e4}`);
          return i3 && o2.searchParams.set("inviteCode", i3), r3 && o2.searchParams.set("email", r3), s2 && o2.searchParams.set("identity_provider", s2), o2.toString();
        }
        case "doc-access-link": {
          let { docId: e4, shareToken: r3, identity_provider: i3 } = t2, s2 = new URL(`${a.S.API_HOST}/access-links/docs/${e4}/`);
          return r3 && s2.searchParams.set("token", r3), i3 && s2.searchParams.set("identity_provider", i3), s2.toString();
        }
        case "signup": {
          let { inviteCode: e4, referredByUserId: r3, partnerStackClickId: i3, partnerStackPartnerId: s2, identity_provider: o2 } = t2, n2 = new URL(`${a.S.API_HOST || "https://gamma.app"}/signup`);
          return e4 && n2.searchParams.set("inviteCode", e4), r3 && n2.searchParams.set("referredByUserId", r3), i3 && n2.searchParams.set("partnerStackClickId", i3), s2 && n2.searchParams.set("partnerStackPartnerId", s2), o2 && n2.searchParams.set("identity_provider", o2), n2.toString();
        }
        default: {
          let e4 = new URL(`${a.S.API_HOST}/login`);
          return t2?.identity_provider && e4.searchParams.set("identity_provider", t2.identity_provider), e4.toString();
        }
      }
    })(e2, r2), p2 = `gamma_${e2}`, f = "toolbar=no, menubar=no, width=600, height=700, top=100, left=100";
    return null === n || n.closed ? n = window.open(u2, p2, f) : l !== u2 ? null !== (n = window.open(u2, p2, f)) && n.focus() : n.focus(), t?.close(), (t = o.a.get()).addEventListener("message", (e3) => {
      (({ event: e4, errorCallback: t2, redirectTo: r3, doneCallback: i3 }) => {
        let { data: a2 } = e4;
        if ("loginComplete" === a2.type && (0, s.Y)({ data: a2?.payload?.data, redirectTo: r3, doneCallback: i3, shouldClientSideRedirect: true, googleMethod: "POPUP" }), "signupComplete" === a2.type && (0, s.d)({ data: a2?.payload?.data, redirectTo: r3, doneCallback: i3, shouldClientSideRedirect: true, googleMethod: "POPUP" }), "loginFailure" === a2.type) {
          let r4 = e4?.data?.payload?.code, i4 = e4?.data?.payload?.emailDomain;
          if (!t2) return console.error("No error callback defined");
          if (!r4) return console.error("No code defined");
          t2(r4, i4);
        }
      })({ event: e3, errorCallback: i2, redirectTo: c2, doneCallback: d2 });
    }), l = u2, null !== n;
  }, "b", 0, (e2) => u.find((t2) => p[t2] === e2)]);
}, 42122, 847475, (e) => {
  "use strict";
  let t, r, i, a = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap(), c = { get(e2, t2, r2) {
    if (e2 instanceof IDBTransaction) {
      if ("done" === t2) return s.get(e2);
      if ("objectStoreNames" === t2) return e2.objectStoreNames || o.get(e2);
      if ("store" === t2) return r2.objectStoreNames[1] ? void 0 : r2.objectStore(r2.objectStoreNames[0]);
    }
    return d(e2[t2]);
  }, set: (e2, t2, r2) => (e2[t2] = r2, true), has: (e2, t2) => e2 instanceof IDBTransaction && ("done" === t2 || "store" === t2) || t2 in e2 };
  function d(e2) {
    if (e2 instanceof IDBRequest) {
      let t3;
      return (t3 = new Promise((t4, r2) => {
        let i2 = () => {
          e2.removeEventListener("success", a2), e2.removeEventListener("error", s2);
        }, a2 = () => {
          t4(d(e2.result)), i2();
        }, s2 = () => {
          r2(e2.error), i2();
        };
        e2.addEventListener("success", a2), e2.addEventListener("error", s2);
      })).then((t4) => {
        t4 instanceof IDBCursor && a.set(t4, e2);
      }).catch(() => {
      }), l.set(t3, e2), t3;
    }
    if (n.has(e2)) return n.get(e2);
    let t2 = (function(e3) {
      if ("function" == typeof e3) return e3 !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (i || (i = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(e3) ? function(...t3) {
        return e3.apply(u(this), t3), d(a.get(this));
      } : function(...t3) {
        return d(e3.apply(u(this), t3));
      } : function(t3, ...r2) {
        let i2 = e3.call(u(this), t3, ...r2);
        return o.set(i2, t3.sort ? t3.sort() : [t3]), d(i2);
      };
      return e3 instanceof IDBTransaction && (function(e4) {
        if (s.has(e4)) return;
        let t3 = new Promise((t4, r2) => {
          let i2 = () => {
            e4.removeEventListener("complete", a2), e4.removeEventListener("error", s2), e4.removeEventListener("abort", s2);
          }, a2 = () => {
            t4(), i2();
          }, s2 = () => {
            r2(e4.error || new DOMException("AbortError", "AbortError")), i2();
          };
          e4.addEventListener("complete", a2), e4.addEventListener("error", s2), e4.addEventListener("abort", s2);
        });
        s.set(e4, t3);
      })(e3), (r || (r = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((t3) => e3 instanceof t3) ? new Proxy(e3, c) : e3;
    })(e2);
    return t2 !== e2 && (n.set(e2, t2), l.set(t2, e2)), t2;
  }
  let u = (e2) => l.get(e2);
  function p(e2, t2, { blocked: r2, upgrade: i2, blocking: a2, terminated: s2 } = {}) {
    let o2 = indexedDB.open(e2, t2), n2 = d(o2);
    return i2 && o2.addEventListener("upgradeneeded", (e3) => {
      i2(d(o2.result), e3.oldVersion, e3.newVersion, d(o2.transaction), e3);
    }), r2 && o2.addEventListener("blocked", (e3) => r2(e3.oldVersion, e3.newVersion, e3)), n2.then((e3) => {
      s2 && e3.addEventListener("close", () => s2()), a2 && e3.addEventListener("versionchange", (e4) => a2(e4.oldVersion, e4.newVersion, e4));
    }).catch(() => {
    }), n2;
  }
  let f = ["get", "getKey", "getAll", "getAllKeys", "count"], m = ["put", "add", "delete", "clear"], h = /* @__PURE__ */ new Map();
  function g(e2, t2) {
    if (!(e2 instanceof IDBDatabase && !(t2 in e2) && "string" == typeof t2)) return;
    if (h.get(t2)) return h.get(t2);
    let r2 = t2.replace(/FromIndex$/, ""), i2 = t2 !== r2, a2 = m.includes(r2);
    if (!(r2 in (i2 ? IDBIndex : IDBObjectStore).prototype) || !(a2 || f.includes(r2))) return;
    let s2 = async function(e3, ...t3) {
      let s3 = this.transaction(e3, a2 ? "readwrite" : "readonly"), o2 = s3.store;
      return i2 && (o2 = o2.index(t3.shift())), (await Promise.all([o2[r2](...t3), a2 && s3.done]))[0];
    };
    return h.set(t2, s2), s2;
  }
  c = { ...t = c, get: (e2, r2, i2) => g(e2, r2) || t.get(e2, r2, i2), has: (e2, r2) => !!g(e2, r2) || t.has(e2, r2) }, e.s(["N", 0, function(e2, { blocked: t2 } = {}) {
    let r2 = indexedDB.deleteDatabase(e2);
    return t2 && r2.addEventListener("blocked", (e3) => t2(e3.oldVersion, e3)), d(r2).then(() => void 0);
  }, "Z", 0, p], 847475), e.s(["f", 0, class {
    config;
    db;
    initPromise;
    constructor(e2) {
      this.config = e2, this.db = null, this.initPromise = null;
    }
    async getDb() {
      return this.db ? this.db : this.initPromise ? this.initPromise : "indexedDB" in window ? (this.initPromise = this.initDB(), this.initPromise) : (console.warn("[IndexedDBStore] IndexedDB not available"), null);
    }
    async initDB() {
      try {
        let e2 = new Promise((e3, t3) => {
          setTimeout(() => t3(Error("Database initialization timeout")), 2e3);
        }), t2 = p(this.config.dbName, this.config.version, { upgrade: this.config.upgrade });
        return this.db = await Promise.race([t2, e2]), this.db;
      } catch (e2) {
        return console.error("[IndexedDBStore] Failed to initialize database:", e2), this.db = null, this.initPromise = null, null;
      }
    }
    async save(e2, t2) {
      let r2 = await this.getDb();
      if (!r2) return void console.warn("[IndexedDBStore] Database not available, skipping save");
      try {
        await r2.put(this.config.storeName, t2, e2);
      } catch (e3) {
        console.error("[IndexedDBStore] Failed to save data:", e3);
      }
    }
    async load(e2) {
      let t2 = await this.getDb();
      if (!t2) return console.error("[IndexedDBStore] Database not available"), null;
      try {
        return await t2.get(this.config.storeName, e2) || null;
      } catch (e3) {
        return console.error("[IndexedDBStore] Failed to load data:", e3), null;
      }
    }
    async delete(e2) {
      let t2 = await this.getDb();
      if (t2) try {
        await t2.delete(this.config.storeName, e2);
      } catch (e3) {
        console.error("[IndexedDBStore] Failed to delete data:", e3);
      }
    }
    async getAll() {
      let e2 = await this.getDb();
      if (!e2) return [];
      try {
        return await e2.getAll(this.config.storeName);
      } catch (e3) {
        return console.error("[IndexedDBStore] Failed to get all data:", e3), [];
      }
    }
    getConfig() {
      return this.config;
    }
    async getDatabase() {
      return this.getDb();
    }
    async deleteWhere(e2) {
      let t2 = await this.getDb();
      if (!t2) return 0;
      try {
        let r2 = t2.transaction(this.config.storeName, "readwrite"), i2 = r2.objectStore(this.config.storeName), a2 = await i2.openCursor(), s2 = 0;
        for (; a2; ) {
          let t3 = a2.value;
          e2(t3) && (await a2.delete(), s2++), a2 = await a2.continue();
        }
        return await r2.done, s2;
      } catch (e3) {
        return console.error("[IndexedDBStore] Failed to delete with predicate:", e3), 0;
      }
    }
    async deleteByIndex(e2, t2) {
      let r2 = await this.getDb();
      if (!r2) return 0;
      try {
        let i2 = r2.transaction(this.config.storeName, "readwrite"), a2 = i2.objectStore(this.config.storeName).index(e2), s2 = await a2.openCursor(IDBKeyRange.only(t2)), o2 = 0;
        for (; s2; ) await s2.delete(), o2++, s2 = await s2.continue();
        return await i2.done, o2;
      } catch (e3) {
        return console.error("[IndexedDBStore] Failed to delete by index:", e3), 0;
      }
    }
    async getUniqueIndexValues(e2) {
      let t2 = await this.getDb();
      if (!t2) return /* @__PURE__ */ new Set();
      try {
        let r2 = t2.transaction(this.config.storeName, "readonly"), i2 = r2.objectStore(this.config.storeName).index(e2), a2 = /* @__PURE__ */ new Set(), s2 = await i2.openKeyCursor();
        for (; s2; ) s2.key && a2.add(s2.key), s2 = await s2.continue();
        return await r2.done, a2;
      } catch (e3) {
        return console.error("[IndexedDBStore] Failed to get unique index values:", e3), /* @__PURE__ */ new Set();
      }
    }
  }], 42122);
}, 593893, (e) => {
  "use strict";
  var t = e.i(745725);
  e.s(["U", 0, function(e2, r = {}) {
    let i = r.id ?? (0, t.t)(), a = "auto" === r.dismissable ? new Date(Date.now() + 5e3) : r.dismissable;
    return { type: "addFeedback", payload: { id: i, message: e2, severity: r.severity || "info", dismissable: a } };
  }, "q", 0, function() {
    return { type: "closeContextMenu", payload: void 0 };
  }, "t", 0, function(e2) {
    return { type: "openContextMenu", payload: { position: e2 } };
  }, "Q", 0, function(...e2) {
    return { type: "removeFeedback", payload: e2 };
  }]);
}, 174119, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(191788), i = e.i(659321);
  let a = (e2, t2) => {
    switch (t2.type) {
      case "addFeedback": {
        let r2 = e2.feedback || [];
        if (r2.find(({ id: e3 }) => e3 === t2.payload.id)) return { ...e2, feedback: [...r2] };
        return { ...e2, feedback: [...r2, t2.payload] };
      }
      case "clearFeedback": {
        let { feedback: t3, ...r2 } = e2;
        return { ...r2 };
      }
      case "removeFeedback": {
        let r2 = e2.feedback || [];
        if (!t2.payload.length) return { ...e2 };
        return { ...e2, feedback: r2.filter((e3) => !t2.payload.includes(e3.id)) };
      }
      case "reportActiveColumnIds":
        return { ...e2, activeColumns: t2.payload ? [...t2.payload] : void 0 };
      case "openContextMenu":
        return { ...e2, contextMenu: { isOpen: true, position: t2.payload.position } };
      case "closeContextMenu":
        return { ...e2, contextMenu: { isOpen: false, position: { x: -1e3, y: -1e3 } } };
      case "setGridFunctions":
        return { ...e2, gridFunctions: t2.payload };
      default:
        (0, i.r)(t2);
    }
    return e2;
  }, s = { _inContext: false }, o = (0, r.createContext)({ state: s, dispatch: () => {
  } }), n = ({ children: e2 }) => {
    let [i2, n2] = (0, r.useReducer)(a, { ...s, _inContext: true });
    return (0, t.jsx)(o.Provider, { value: { state: i2, dispatch: n2 }, children: e2 });
  };
  e.s(["g", 0, o, "d", 0, (e2) => (r2) => (0, t.jsx)(n, { children: (0, t.jsx)(e2, { ...r2 }) })], 174119);
}, 997936, (e) => {
  "use strict";
  var t = e.i(707274);
  e.s(["f", 0, class {
    source;
    from;
    to;
    includesLabels;
    _data;
    constructor(e2, t2, r, i = false) {
      this.source = e2, this.from = t2, this.to = r, this.includesLabels = i, this._data = void 0;
    }
    get data() {
      if (this._data) return this._data;
      let e2 = this.findIndices();
      if (e2.labelsOnly) {
        let r2 = this.source.columns.slice(e2.from.column, e2.to.column + 1);
        return new t.f({ columns: r2, rows: [], cells: [] });
      }
      let r = this.source.rows.slice(e2.from.row, e2.to.row + 1), i = this.source.columns.slice(e2.from.column, e2.to.column + 1), a = r.flatMap((e3) => i.map((t2) => this.source.getCell({ row: e3.id, column: t2.id }))).filter((e3) => !!e3);
      return new t.f({ rows: r, columns: i, cells: a });
    }
    clear() {
      let e2 = this.findIndices(), { rows: t2, columns: r } = this.source;
      for (let i = e2.from.column; i <= e2.to.column; i++) {
        let a = r[i];
        if (this.includesLabels && (a.label = ""), !e2.labelsOnly) for (let r2 = e2.from.row; r2 <= e2.to.row; r2++) {
          let e3 = t2[r2], i2 = this.source.getCell({ row: e3.id, column: a.id });
          i2 ? i2.clear() : this.source.setEmptyCell(e3, a);
        }
      }
    }
    includes(e2) {
      if ("isLabel" in e2) return this.includesLabelCell(e2.column);
      let t2 = this.findIndices(), r = this.source.findCellIndex(e2);
      return !!r && !t2.labelsOnly && !!(t2.from.row <= r.row) && !!(t2.to.row >= r.row) && !!(t2.from.column <= r.column) && !!(t2.to.column >= r.column);
    }
    includesLabelCell(e2) {
      if (!this.includesLabels) return false;
      let t2 = this.source.columns.findIndex(({ id: t3 }) => t3 === e2);
      if (t2 < 0) return false;
      let r = this.findIndices();
      return r.from.column <= t2 && r.to.column >= t2;
    }
    findIndices() {
      let { rows: e2, columns: t2 } = this.source, r = t2.findIndex(({ id: e3 }) => e3 === this.from.column), i = t2.findIndex(({ id: e3 }) => e3 === this.to.column);
      if (!this.to.row) return { from: { column: r }, to: { column: i }, labelsOnly: true };
      let a = e2.findIndex(({ id: e3 }) => e3 === this.from.row), s = e2.findIndex(({ id: e3 }) => e3 === this.to.row);
      if (-1 !== [a, s, r, i].indexOf(-1)) throw Error("Invalid range");
      return { from: { row: a, column: r }, to: { row: s, column: i }, labelsOnly: false };
    }
    static nonEmpty(e2) {
      function t2(r2, i2 = false) {
        let a2 = e2.getLines(r2);
        for (let t3 = i2 ? a2.length - 1 : 0; t3 !== (i2 ? -1 : a2.length); i2 ? t3-- : t3++) {
          let r3 = a2[t3];
          if (!r3.isEmpty(e2)) return r3;
        }
        return null;
      }
      let r = t2("row"), i = t2("row", true), a = t2("column"), s = t2("column", true);
      return r && i && a && s ? new this(e2, { row: r.id, column: a.id }, { row: i.id, column: s.id }, true) : null;
    }
  }]);
}, 297017, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(382167), i = e.i(620020), a = e.i(85583), s = e.i(131010), o = e.i(915161), n = e.i(263765), l = e.i(210738), c = e.i(99981), d = e.i(358280), u = e.i(203828), p = e.i(103104);
  let f = ({ children: e2 }) => {
    let o2 = (0, u.useRouter)(), n2 = (0, i.f)(), { query: l2 } = o2, c2 = (0, s.sanitizeRedirectUrl)(l2.redirect_to);
    return l2.redirect_to && !c2 && a.f.logger.warn(`Unsafe redirect URL detected, rejecting redirect_to: ${l2.redirect_to}`), (0, t.jsx)(r.f, { textDecoration: "underline", onClick: () => {
      let e3 = c2 ? `/sso?redirect_to=${encodeURIComponent(c2)}` : "/sso";
      o2.push(e3), n2.closeAll();
    }, cursor: "pointer", children: e2 });
  }, m = { [o.AccountAccessErrorCode.INVALID_SIGNUP_CODE]: { title: (0, t.jsx)(d.O, { id: "F6yt1L", values: { GAMMA_PROPER_NOUN: p.Wk } }), description: (0, t.jsx)(d.O, { id: "hVNvhu" }), message: (0, t.jsx)(d.O, { id: "gpu6pk" }) }, [o.AccountAccessErrorCode.INVALID_RESET_CODE]: { title: (0, t.jsx)(d.O, { id: "SvShcH" }), description: (0, t.jsx)(d.O, { id: "Vm3y4h" }) }, [o.AccountAccessErrorCode.ACCOUNT_PROTECTED]: { title: (0, t.jsx)(d.O, { id: "jatcdR" }), description: (0, t.jsx)(d.O, { id: "J3SvfF", components: { 0: (0, t.jsx)(r.f, { href: "/forgot", textDecoration: "underline" }) } }) }, [o.AccountAccessErrorCode.SIGNUP_ERROR]: { title: "", description: "", message: (0, t.jsx)(d.O, { id: "jgYgJi", values: { GAMMA_SUPPORT_EMAIL_ADDRESS: p.yW } }) }, [l.SSOErrorCode.SSO_REQUIRED]: { title: (0, t.jsx)(d.O, { id: "g4GJrR" }), description: (0, t.jsx)(d.O, { id: "ujLUuZ", components: { 0: (0, t.jsx)(f, {}) } }), message: (0, t.jsx)(d.O, { id: "hdccS0" }) }, [l.SSOErrorCode.SSO_REQUIRED_REDIRECT]: { title: "", description: "" }, [l.SSOErrorCode.SSO_REQUIRED_FOR_JOIN]: { title: (0, t.jsx)(d.O, { id: "hVMOTu" }), description: (0, t.jsx)(d.O, { id: "A1ClvG", components: { 0: (0, t.jsx)(f, {}) } }) }, [l.SSOErrorCode.SSO_REQUIRED__WORKSPACE_CAPTURE]: { title: (0, t.jsx)(d.O, { id: "pQRcbn" }), description: (0, t.jsx)(d.O, { id: "3itiTJ", components: { 0: (0, t.jsx)(f, {}) } }) }, [n.PasswordErrorCode.INCORRECT_PASSWORD_ENTERED]: { title: (0, t.jsx)(d.O, { id: "WOLn0C" }), description: (0, t.jsx)(d.O, { id: "d9sUlC" }) }, [n.PasswordErrorCode.PASSWORD_CHANGE_ERROR]: { title: (0, t.jsx)(d.O, { id: "WOLn0C" }), description: (0, t.jsx)(d.O, { id: "eHB0n7", values: { GAMMA_SUPPORT_EMAIL_ADDRESS: p.yW } }) }, [c.WorkspaceErrorCode.OTHER_WORKSPACE_MEMBER]: { title: (0, t.jsx)(d.O, { id: "J5F9Vo" }), description: (0, t.jsx)(d.O, { id: "KiZr3u", values: { GAMMA_PROPER_NOUN: p.Wk, GAMMA_SUPPORT_EMAIL_ADDRESS: p.yW } }) }, [c.WorkspaceErrorCode.PAID_WORKSPACE_JOIN_LINK_BLOCKED]: { title: (0, t.jsx)(d.O, { id: "HsMv0H" }), description: (0, t.jsx)(d.O, { id: "pqY17S" }) } };
  e.s(["f", 0, m]);
}, 312086, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(191788);
  e.i(261991);
  var i = e.i(305524);
  let a = { width: "0.1px", height: "0.1px", opacity: 0, overflow: "hidden", position: "absolute", zIndex: -1 };
  e.s(["f", 0, ({ handleFilesCallback: e2, handleError: s, multiple: o = false, accept: n = i.imageTypes.join(","), maxFiles: l }) => {
    let c = (0, r.useRef)(null);
    return { inputElement: (0, r.useMemo)(() => (0, t.jsx)("input", { ref: c, className: "gamma-FileInput-input", "data-testid": "hidden-file-input", style: a, type: "file", name: "gamma-file-input", multiple: o, accept: n, onChange: (t2) => {
      let r2 = t2.target;
      if (!r2 || !r2.files) return;
      let i2 = Array.from(r2.files);
      if ("number" == typeof l && i2.length > l) {
        s?.({ type: "maxFiles" }), r2.value = null;
        return;
      }
      e2(i2), r2.value = null;
    } }), [n, e2, s, l, o]), onClick: (0, r.useCallback)(() => {
      c.current?.click();
    }, []) };
  }]);
}, 330739, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(865799), i = e.i(428683), a = e.i(969641), s = e.i(613616), o = e.i(721455), n = e.i(148318), l = e.i(182895), c = e.i(704273), d = e.i(259658), u = e.i(864860), p = e.i(918228), f = e.i(887527), m = e.i(524473), h = e.i(541075), g = e.i(358280), b = e.i(191788);
  e.i(144786);
  var v = e.i(849187), x = e.i(910175), y = e.i(661619), _ = e.i(200456);
  e.s(["f", 0, ({ selectedLocale: e2, onLocaleSelect: w, buttonProps: k, menuListProps: O, matchWidth: S = true, hideLabel: j = false }) => {
    let E = (0, v.S)("i18nEnabled");
    (0, g.z)();
    let C = (0, b.useRef)(""), R = (0, b.useRef)(void 0), I = (0, y.O)();
    (0, b.useEffect)(() => () => {
      R.current && clearTimeout(R.current);
    }, []);
    let A = (0, b.useCallback)(() => {
      C.current = "", R.current && clearTimeout(R.current);
    }, []), T = (0, b.useCallback)((e3) => {
      if (1 !== e3.key.length || " " === e3.key || e3.ctrlKey || e3.altKey || e3.metaKey) return;
      e3.stopPropagation(), C.current += e3.key;
      let t2 = C.current.toLowerCase();
      R.current && clearTimeout(R.current), R.current = setTimeout(() => {
        C.current = "";
      }, 500);
      let r2 = I.find((e4) => e4.displayName.toLowerCase().startsWith(t2) || e4.displayNameLocalized().toLowerCase().startsWith(t2));
      if (r2) {
        let t3 = e3.currentTarget.querySelector(`[data-locale-key="${r2.key}"]`);
        t3 && (t3.focus(), t3.scrollIntoView({ block: "nearest" }));
      }
    }, [I]);
    return (0, t.jsx)(s.f, { direction: "column", children: (0, t.jsxs)(o.k, { matchWidth: S, onOpen: A, onClose: A, children: [(0, t.jsx)(n.f, { as: a.f, rightIcon: j ? null : (0, t.jsx)(h.f, { size: "xs", icon: m.dH }), textAlign: "start", w: "100%", ...k, children: j ? null : e2?.displayName || "Unknown" }), (0, t.jsx)(c.f, { minWidth: "240px", maxH: "500px", overflowY: "auto", overflowX: "hidden", ...O, children: (0, t.jsx)(i.f, { onKeyDown: T, children: (0, t.jsx)(d.f, { value: e2?.key || "unknown", type: "radio", onChange: (e3) => {
      w(e3);
    }, children: I.map((e3) => {
      let i2 = new Date(_.f[e3.key].launchDate), a2 = !E && "private_beta" === x.O[e3.key], o2 = E && "private_beta" === x.O[e3.key], n2 = "public_beta" === x.O[e3.key] && Date.now() - i2.getTime() < 2592e6;
      return (0, t.jsx)(l.f, { value: e3.key, "data-locale-key": e3.key, isDisabled: a2, children: (0, t.jsxs)(s.f, { flex: 1, alignItems: "center", children: [(0, t.jsxs)(p.f, { spacing: 0, children: [(0, t.jsx)(f.f, { fontWeight: "600", children: e3.displayName }), (0, t.jsx)(f.f, { fontSize: "xs", color: "gray.500", children: e3.displayNameLocalized() })] }), " ", (0, t.jsx)(u.f, {}), a2 ? (0, t.jsx)(r.f, { ms: 2, fontSize: "0.75em", colorScheme: "teal", children: (0, t.jsx)(g.O, { id: "VZeG_A" }) }) : o2 ? (0, t.jsx)(r.f, { ms: 2, fontSize: "0.75em", colorScheme: "purple", children: (0, t.jsx)(g.O, { id: "YBt9YP" }) }) : n2 ? (0, t.jsx)(r.f, { ms: 2, fontSize: "0.75em", colorScheme: "green", children: (0, t.jsx)(g.O, { id: "isRobC" }) }) : null] }) }, e3.key);
    }) }) }) })] }) });
  }]);
}, 383700, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(344233), a = e.i(818315), s = e.i(147349), o = e.i(524473), n = e.i(541075), l = e.i(408122);
  let c = e.i(198311).f.create(r.f);
  e.s(["f", 0, ({ src: e2, alt: d, onRemove: u, isLoading: p = false, isDisabled: f = false, skipEntryAnimation: m = false, boxSize: h = "72px", borderColor: g = "gray.200", borderWidth: b = "1px" }) => (0, t.jsxs)(c, { layout: true, initial: !m && { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.8 }, position: "relative", role: "group", flexShrink: 0, children: [(0, t.jsx)(a.f, { src: e2, alt: d, boxSize: h, objectFit: "cover", borderRadius: "md", border: `${b} solid`, borderColor: f ? "gray.300" : g, opacity: p || f ? 0.5 : 1, filter: f ? "grayscale(100%)" : void 0 }), p && (0, t.jsx)(r.f, { position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "center", children: (0, t.jsx)(s.f, { size: "sm", color: "blue.900" }) }), !f && (0, t.jsx)(i.f, { opacity: +!!p, _groupHover: { opacity: 1 }, transitionProperty: "common", transitionDuration: "normal", position: "absolute", top: "-6px", insetEnd: "-6px", size: "xs", borderRadius: "full", onClick: u, "aria-label": p ? l.X._({ id: "k99j0U" }) : l.X._({ id: "5ywtDz" }), icon: (0, t.jsx)(n.f, { icon: o.gP }) })] })]);
}, 376210, 733618, 512442, 236336, (e) => {
  "use strict";
  var t = e.i(25897), r = e.i(408122);
  let i = { abstract_waves: { name: () => r.X._({ id: "RZZsvO" }), previewImages: ["https://static.gamma.app/images/style-references-sm/abstract_waves--thumb--0-68ba27eb.jpg", "https://static.gamma.app/images/style-references-sm/abstract_waves--ref--0-cb3ac8dc.jpg", "https://static.gamma.app/images/style-references-sm/abstract_waves--ref--1-b89f7d16.jpg", "https://static.gamma.app/images/style-references-sm/abstract_waves--ref--2-b72754d2.jpg", "https://static.gamma.app/images/style-references-sm/abstract_waves--ref--3-220d0ab3.jpg"] }, abstract_liquid_glass: { name: () => r.X._({ id: "4a8XA8" }), previewImages: ["https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--thumb--0-8064adc1.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--0-90a1a905.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--1-73c2bace.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--2-9a1b3329.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--3-3e88b61b.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--4-6f2a8ba7.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--5-5e5344f9.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--6-55cec9cb.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--7-6f36f761.jpg"] }, abstract_mesh: { name: () => r.X._({ id: "TUrAyE" }), previewImages: ["https://static.gamma.app/images/style-references-sm/abstract_mesh--thumb--0-a5c5a00e.jpg", "https://static.gamma.app/images/style-references-sm/abstract_mesh--ref--0-ca461732.jpg", "https://static.gamma.app/images/style-references-sm/abstract_mesh--ref--1-cc68b311.jpg", "https://static.gamma.app/images/style-references-sm/abstract_mesh--ref--2-4fa1a29b.jpg", "https://static.gamma.app/images/style-references-sm/abstract_mesh--ref--3-4a6e64df.jpg", "https://static.gamma.app/images/style-references-sm/abstract_mesh--ref--4-09d1f451.jpg"] }, abstract_paint_swirl: { name: () => r.X._({ id: "DMWzw_" }), previewImages: ["https://static.gamma.app/images/style-references-sm/abstract_paint_swirl--thumb--0-68bb07ed.jpg", "https://static.gamma.app/images/style-references-sm/abstract_paint_swirl--ref--0-477a335a.jpg", "https://static.gamma.app/images/style-references-sm/abstract_paint_swirl--ref--1-b9b68c13.jpg", "https://static.gamma.app/images/style-references-sm/abstract_paint_swirl--ref--2-deeab4c9.jpg", "https://static.gamma.app/images/style-references-sm/abstract_paint_swirl--ref--3-6233d68d.jpg"] } }, a = new Set(Object.keys(i));
  e.s(["I", 0, i, "S", 0, a], 733618);
  var s = e.i(729865);
  let o = { cinematic_photo: { name: () => r.X._({ id: "SP2vYV" }), previewImages: ["https://static.gamma.app/images/style-references-sm/cinematic_photo--light--3-24670f6f.jpg", "https://static.gamma.app/images/style-references-sm/cinematic_photo--light--0-67ada91b.jpg", "https://static.gamma.app/images/style-references-sm/cinematic_photo--light--1-2eadd64d.jpg", "https://static.gamma.app/images/style-references-sm/cinematic_photo--light--2-bd6c3fc0.jpg", "https://static.gamma.app/images/style-references-sm/cinematic_photo--light--4-fc0f9af1.jpg"] }, lifestyle_photo: { name: () => r.X._({ id: "Th8A4r" }), previewImages: ["https://static.gamma.app/images/style-references-sm/lifestyle_photo--light--5-35b9a324.jpg", "https://static.gamma.app/images/style-references-sm/lifestyle_photo--light--0-0ebbc79b.jpg", "https://static.gamma.app/images/style-references-sm/lifestyle_photo--light--1-b1f45a62.jpg", "https://static.gamma.app/images/style-references-sm/lifestyle_photo--light--2-1a1cbc58.jpg", "https://static.gamma.app/images/style-references-sm/lifestyle_photo--light--3-b183587a.jpg", "https://static.gamma.app/images/style-references-sm/lifestyle_photo--light--4-283821c4.jpg"] }, editorial_photo: { name: () => r.X._({ id: "PN2px0" }), previewImages: ["https://static.gamma.app/images/style-references-sm/editorial_photo--light--4-ebf2ad71.jpg", "https://static.gamma.app/images/style-references-sm/editorial_photo--light--0-4ab0b708.jpg", "https://static.gamma.app/images/style-references-sm/editorial_photo--light--1-47e115fa.jpg", "https://static.gamma.app/images/style-references-sm/editorial_photo--light--2-05cb4b4e.jpg", "https://static.gamma.app/images/style-references-sm/editorial_photo--light--3-79075dad.jpg"] }, classic_photo: { name: () => r.X._({ id: "7xoMrX" }), previewImages: ["https://static.gamma.app/images/style-references-sm/classic_photo--light--0-373b6441.jpg", "https://static.gamma.app/images/style-references-sm/classic_photo--light--1-6968ceb4.jpg", "https://static.gamma.app/images/style-references-sm/classic_photo--light--2-9b9ed0ec.jpg", "https://static.gamma.app/images/style-references-sm/classic_photo--light--3-0cbd9d36.jpg", "https://static.gamma.app/images/style-references-sm/classic_photo--light--4-db9a0be6.jpg"] }, still_life_photo: { name: () => r.X._({ id: "uKI8JF" }), previewImages: ["https://static.gamma.app/images/style-references-sm/still_life_photo--thumb--0-aa97e271.jpg", "https://static.gamma.app/images/style-references-sm/still_life_photo--ref--0-42bf675d.jpg", "https://static.gamma.app/images/style-references-sm/still_life_photo--ref--1-cba0b7f4.jpg", "https://static.gamma.app/images/style-references-sm/still_life_photo--ref--2-8b6e18c2.jpg", "https://static.gamma.app/images/style-references-sm/still_life_photo--ref--3-3371636d.jpg"] } };
  function n(e2) {
    switch (e2) {
      case "Scenic":
        return r.X._({ id: "eqZcEI" });
      case "Realistic":
        return r.X._({ id: "_0TXZD" });
      case "Minimal":
        return r.X._({ id: "t-pD4s" });
      case "Playful":
        return r.X._({ id: "VAT8DE" });
      case "Bold":
        return r.X._({ id: "2IHRFf" });
      case "Abstract":
        return r.X._({ id: "Ur1IhO" });
    }
  }
  e.s(["f", 0, o], 512442);
  let l = { ...s.g, ...o, ...i }, c = Object.fromEntries(t.STYLE_REFERENCE_ENTRIES.map(({ key: e2, category: t2 }) => {
    let r2 = l[e2];
    if (!r2) throw Error(`allStyleReferences: missing client display data for style key "${e2}". Add it to illustrationStyleReferences, photoStyleReferences, or abstractStyleReferences.`);
    return [e2, { name: r2.name, previewImages: r2.previewImages, categoryLabel: t2 }];
  })), d = t.ALL_STYLE_KEYS, u = ["Scenic", "Realistic", "Minimal", "Playful", "Bold", "Abstract"], p = /* @__PURE__ */ new Set(["Realistic"]), f = /* @__PURE__ */ new Set(["Scenic", "Minimal", "Playful", "Bold"]), m = /* @__PURE__ */ new Set(["Abstract"]), h = ["classic_photo", "classic_illustration", "watercolor_neat", "continuous_line_art", "paper_cutout", "still_life_photo", "isometric"], g = ["narrative_illustration", "classic_photo", "still_life_photo", "spot_color_line_drawing", "isometric"], b = ["classic_photo", "cinematic_photo", "lifestyle_photo", "editorial_photo", "still_life_photo"], v = ["classic_illustration", "narrative_illustration", "spot_color_line_drawing", "isometric", "gouache_paint", "technical_line"], x = ["abstract_waves", "abstract_liquid_glass", "abstract_mesh", "abstract_paint_swirl"];
  e.s(["l", 0, d, "r", 0, c, "q", 0, u, "v", 0, ["Suggested", "Photo", "Illustration", "Abstract"], "t", 0, g, "k", 0, h, "U", 0, function(e2, t2 = {}) {
    switch (e2) {
      case "Suggested":
        return t2.isPaid ? h : g;
      case "Photo":
        return b;
      case "Illustration":
        return v;
      case "Abstract":
        return x;
    }
  }, "o", 0, n, "w", 0, function(e2) {
    switch (e2) {
      case "Suggested":
        return r.X._({ id: "KcWAIg" });
      case "Photo":
        return r.X._({ id: "HwN4GR" });
      case "Illustration":
        return r.X._({ id: "j3Q6pj" });
      case "Abstract":
        return r.X._({ id: "BQopQW" });
    }
  }, "s", 0, function(e2) {
    let t2 = (function(e3) {
      switch (e3) {
        case "Suggested":
          return null;
        case "Photo":
          return p;
        case "Illustration":
          return f;
        case "Abstract":
          return m;
      }
    })(e2);
    return t2 ? d.filter((e3) => {
      let r2 = c[e3];
      return r2?.categoryLabel && t2.has(r2.categoryLabel);
    }) : [...d];
  }, "u", 0, function(e2) {
    let t2 = c[e2];
    if (!t2?.categoryLabel) return;
    let r2 = t2.categoryLabel;
    return p.has(r2) ? "Photo" : f.has(r2) ? "Illustration" : m.has(r2) ? "Abstract" : void 0;
  }, "S", 0, function(e2, t2, r2) {
    let i2 = e2.slice(0, t2);
    return !r2 || !c[r2] || i2.includes(r2) ? i2 : [r2, ...i2.slice(0, t2 - 1)];
  }], 376210);
  var y = e.i(391398), _ = e.i(227909), w = e.i(428683), k = e.i(969641), O = e.i(613616), S = e.i(860686), j = e.i(555145), E = e.i(818315), C = e.i(865639), R = e.i(965837), I = e.i(774314), A = e.i(775493), T = e.i(704077), L = e.i(112010), D = e.i(588183), P = e.i(75495), $ = e.i(575329), N = e.i(751827), M = e.i(641099), z = e.i(156518), W = e.i(887527), U = e.i(654656), B = e.i(641295), F = e.i(524473), G = e.i(541075);
  e.i(828525);
  var H = e.i(876533), K = e.i(358280), q = e.i(191788);
  let X = ({ label: e2, isActive: t2, onClick: r2 }) => (0, y.jsx)(z.E, { size: "md", letterSpacing: "normal", cursor: "pointer", colorScheme: t2 ? "blue" : void 0, color: t2 ? void 0 : "gray.700", bg: t2 ? void 0 : "gray.200", onClick: r2, _hover: { bg: t2 ? "blue.200" : "gray.300" }, children: e2 }), V = ({ item: e2 }) => {
    let t2 = "function" == typeof e2.name ? e2.name() : e2.name, r2 = e2.previewImages || e2.urls || [];
    return (0, y.jsxs)(U.f, { w: "240px", minW: "240px", align: "center", justify: "center", spacing: 3, bg: "gray.50", p: 6, overflowY: "auto", children: [(0, y.jsx)(W.f, { fontSize: "lg", fontWeight: "semibold", color: "blue.950", textAlign: "center", children: t2 }), e2.categoryLabel && (0, y.jsx)(z.E, { size: "sm", letterSpacing: "normal", bg: "gray.200", color: "gray.700", children: n(e2.categoryLabel) }), (0, y.jsx)(M.f, { columns: 2, spacing: 2, pt: 3, w: "100%", children: r2.slice(0, 8).map((e3, r3) => (0, y.jsx)(w.f, { borderRadius: "md", overflow: "hidden", sx: { aspectRatio: "1" }, children: (0, y.jsx)(E.f, { src: e3, alt: `${t2} example ${r3 + 1}`, w: "100%", h: "100%", objectFit: "cover" }) }, r3)) })] });
  };
  e.s(["f", 0, ({ isOpen: e2, onClose: t2, selectedKey: i2, onSelect: a2, excludeCategories: s2 }) => {
    let [o2, l2] = (0, q.useState)(i2 ?? null), p2 = (0, q.useRef)(null), f2 = (0, q.useRef)(false), [m2, h2] = (0, q.useState)(""), [g2, b2] = (0, q.useState)("All");
    (0, q.useEffect)(() => {
      e2 && !f2.current && (p2.current = i2 ?? null, l2(i2 ?? null), h2(""), b2("All")), f2.current = e2;
    }, [e2, i2]);
    let v2 = (0, q.useMemo)(() => d.filter((e3) => {
      let t3 = c[e3];
      if (!t3 || s2 && t3.categoryLabel && s2.includes(t3.categoryLabel) || "All" !== g2 && t3.categoryLabel !== g2) return false;
      if (m2) {
        let r2 = "function" == typeof t3.name ? t3.name() : t3.name, i3 = m2.toLowerCase();
        return r2.toLowerCase().includes(i3) || e3.toLowerCase().includes(i3) || (t3.categoryLabel?.toLowerCase().includes(i3) ?? false);
      }
      return true;
    }), [g2, m2, s2]), x2 = o2 ? c[o2] : null, M2 = () => {
      a2(p2.current), t2();
    }, z2 = (0, B.f)({ base: true, md: false }) ?? false, Y = (0, B.f)({ base: 3, sm: 4, md: 6 }) ?? 6, Q = (0, B.f)({ base: "full", md: "5xl" }) ?? "5xl";
    return (0, y.jsx)(H.f, { isDark: false, children: (0, y.jsxs)(A.n, { isOpen: e2, onClose: M2, size: Q, scrollBehavior: "inside", children: [(0, y.jsx)(N.f, {}), (0, y.jsxs)(D.f, { maxH: { base: "100dvh", md: "90vh" }, children: [(0, y.jsx)(L.f, {}), (0, y.jsx)($.f, { borderBottom: "1px solid", borderColor: "gray.200", color: "blue.950", children: (0, y.jsx)(K.O, { id: "6FJHeM" }) }), (0, y.jsx)(T.f, { p: 0, overflowY: "hidden", display: "flex", flexDirection: "column", children: (0, y.jsxs)(O.f, { direction: { base: "column", md: "row" }, align: "stretch", flex: 1, minH: 0, children: [(0, y.jsxs)(O.f, { direction: "column", flex: 1, minW: 0, minH: 0, pe: 2, overflowY: "auto", children: [(0, y.jsxs)(w.f, { position: "sticky", top: 0, bg: "white", zIndex: 1, px: 6, pt: 4, pb: 6, children: [(0, y.jsxs)(R.H, { size: "sm", mb: 3, children: [(0, y.jsx)(I.K, { pointerEvents: "none", children: (0, y.jsx)(G.f, { icon: F.xq, color: "var(--chakra-colors-gray-400)", size: "sm" }) }), (0, y.jsx)(C.f, { placeholder: r.X._({ id: "azYSeI" }), value: m2, onChange: (e3) => h2(e3.target.value) })] }), (0, y.jsxs)(j.f, { spacing: 3, flexWrap: "wrap", children: [(0, y.jsx)(X, { label: r.X._({ id: "N40H-G" }), isActive: "All" === g2, onClick: () => b2("All") }), u.filter((e3) => !s2?.includes(e3)).map((e3) => (0, y.jsx)(X, { label: n(e3), isActive: g2 === e3, onClick: () => b2(e3) }, e3))] })] }), (0, y.jsx)(w.f, { px: 6, pb: 6, children: (0, y.jsx)(S.f, { templateColumns: `repeat(${Y}, 1fr)`, gap: { base: 2, md: 3 }, children: v2.map((e3) => {
      let t3 = c[e3];
      if (!t3) return null;
      let r2 = (t3.previewImages || t3.urls || [])[0], i3 = o2 === e3, s3 = "function" == typeof t3.name ? t3.name() : t3.name;
      return (0, y.jsxs)(U.f, { w: "100%", minW: 0, overflow: "hidden", spacing: 0, cursor: "pointer", onClick: () => {
        l2(e3), a2(e3);
      }, borderRadius: "xl", border: "1px solid", borderColor: i3 ? "blue.500" : "gray.200", bg: i3 ? "blue.50" : "white", p: 2, pb: 1.5, transition: "all 0.15s", _hover: { borderColor: i3 ? "blue.500" : "gray.400", shadow: "sm" }, children: [(0, y.jsx)(w.f, { w: "100%", position: "relative", sx: { aspectRatio: "1" }, borderRadius: "lg", overflow: "hidden", bg: "gray.100", children: r2 && (0, y.jsx)(E.f, { src: r2, alt: s3, position: "absolute", inset: 0, w: "100%", h: "100%", objectFit: "cover" }) }), (0, y.jsxs)(j.f, { spacing: 1.5, justify: "start", w: "100%", mt: 1.5, children: [i3 && (0, y.jsx)(_.f, { w: 2.5, h: "auto", color: "blue.600", flexShrink: 0 }), (0, y.jsx)(W.f, { fontSize: "xs", fontWeight: "medium", color: i3 ? "blue.600" : "gray.700", noOfLines: 1, textAlign: "start", children: s3 })] })] }, e3);
    }) }) })] }), !z2 && x2 && (0, y.jsx)(V, { item: x2 })] }) }), (0, y.jsxs)(P.f, { borderTop: "1px solid", borderColor: "gray.200", pb: { base: "max(env(safe-area-inset-bottom), var(--chakra-space-4))", md: 4 }, children: [(0, y.jsx)(k.f, { variant: "ghost", me: 3, onClick: M2, children: (0, y.jsx)(K.O, { id: "dEgA5A" }) }), (0, y.jsx)(k.f, { variant: "solid", onClick: () => {
      t2();
    }, isDisabled: !o2, children: (0, y.jsx)(K.O, { id: "y12XkV" }) })] })] })] }) });
  }], 236336);
}, 486470, 912960, (e) => {
  "use strict";
  var t = e.i(191788), r = e.i(261442);
  let i = "is-dragging-over";
  e.s(["n", 0, i, "f", 0, (e2, a2) => {
    let s = (0, t.useCallback)((t2) => {
      (!a2 || a2(t2)) && e2.current?.classList.add(i);
    }, [e2]), o = (0, t.useCallback)(() => e2.current?.classList.remove(i), [e2]);
    return { onDragOver: r.L, onDragEnter: s, onDragLeave: o, onDrop: o };
  }], 912960);
  let a = ["image/*", "application/pdf"];
  e.s(["f", 0, ({ uploadFiles: e2, acceptedMimeTypes: s = a, onDragStateChange: o }) => {
    let n = (0, t.useRef)(null), l = (0, t.useCallback)((e3) => e3.dataTransfer.items && Array.from(e3.dataTransfer.items).some((e4) => "file" === e4.kind && s.some((t2) => t2.endsWith("/*") ? e4.type.startsWith(t2.replace("/*", "/")) : e4.type === t2)), [s]), c = (0, t.useCallback)((t2) => {
      t2.preventDefault(), n.current?.classList.remove(i), o?.(false), e2(Array.from(t2.dataTransfer.files));
    }, [e2, o]), d = (0, t.useCallback)((e3) => {
      e3.preventDefault(), n.current?.classList.remove(i), o?.(false);
    }, [o]), u = (0, t.useCallback)((e3) => {
      l(e3) && ((0, r.L)(e3), n.current?.classList.add(i), o?.(true));
    }, [l, o]);
    return { ref: n, onDragLeave: d, onDragOver: u, onDrop: c };
  }], 486470);
}, 676314, (e) => {
  "use strict";
  var t = e.i(191788);
  e.s(["f", 0, ({ uploadFiles: e2, acceptedMimeTypes: r }) => {
    let i = (0, t.useCallback)((t2) => {
      let i2 = ((e3, t3) => {
        let r2 = e3?.items;
        if (!r2) return [];
        let i3 = Array.from(r2).some((e4) => "string" === e4.kind && "text/plain" === e4.type), a = i3 ? e3.getData("text/plain").trim() : "", s = [];
        return Array.from(r2).forEach((e4) => {
          if ("file" !== e4.kind) return;
          let r3 = e4.getAsFile();
          !r3 || i3 && e4.type.startsWith("image/") && a !== r3.name || (t3 ? t3.some((t4) => t4.startsWith(".") ? r3.name.toLowerCase().endsWith(t4.toLowerCase()) : t4.endsWith("/*") ? e4.type.startsWith(t4.replace("/*", "/")) : e4.type === t4) : e4.type.startsWith("image/")) && s.push(r3);
        }), s;
      })(t2, r);
      return 0 !== i2.length && (e2(i2), true);
    }, [e2, r]);
    return { onPaste: (0, t.useCallback)((e3) => {
      i(e3.clipboardData) && e3.preventDefault();
    }, [i]), uploadPastedFiles: i };
  }]);
}, 989619, 332729, 61477, (e) => {
  "use strict";
  e.i(180939);
  var t = e.i(849187), r = e.i(994633), i = e.i(25747), a = e.i(842368);
  e.s(["f", 0, () => {
    let { user: e2 } = (0, i.G)(), s = r.O.createForUser(e2), o = (0, t.S)("userTrainingOptOut"), n = (e2?.workspaceMemberships ?? []).map((e3) => e3.workspace).filter((e3) => !!e3).filter(a.r);
    return e2 && "disabled" !== o ? 0 === n.length ? "allPlans" === o ? "editable" : "hidden" : n.every((e3) => s.can("training_control", e3)) ? "editable" : "opt-out-not-allowed" : "hidden";
  }], 332729), e.s([], 61477), e.s([], 989619);
}, 978010, (e) => {
  "use strict";
  let t;
  var r = e.i(413829), i = e.i(304521), a = e.i(379457), s = e.i(10736);
  let o = (e2) => {
    if (!(0, a.y)(e2) || e2.closest("[data-print-hidden]")) return false;
    for (let t2 = e2; t2 && t2 !== document.body; t2 = t2.parentElement) if (0 >= parseFloat(window.getComputedStyle(t2).getPropertyValue("opacity"))) return false;
    return true;
  }, n = (e2) => {
    let t2 = e2.closest("[data-export-pseudo]");
    return !!t2?.parentElement?.matches(".gml-bullet, .gml-numbered");
  }, l = ["color", "color-mix", "oklch", "oklab", "lch", "lab", "hwb"], c = /^color\(\s*srgb\s+([^)]+)\)$/i, d = "rgba(0, 0, 0, 0)", u = (e2) => {
    if ("none" === e2) return 0;
    let t2 = parseFloat(e2);
    return isFinite(t2) ? e2.endsWith("%") ? t2 / 100 : t2 : null;
  }, p = /* @__PURE__ */ new Map(), f = (e2) => {
    let i2, a2 = e2.trim();
    if (!a2.includes("(") || (i2 = a2.slice(0, a2.indexOf("(")).trim().toLowerCase(), !l.some((e3) => e3 === i2))) return e2;
    let s2 = p.get(a2);
    if (void 0 !== s2) return s2;
    let o2 = ((e3) => {
      let t2 = e3.match(c);
      if (!t2) return null;
      let [i3, a3] = t2[1].split("/"), s3 = i3.trim().split(/\s+/);
      if (3 !== s3.length) return null;
      let o3 = [];
      for (let e4 of s3) {
        let t3 = u(e4);
        if (null === t3) return null;
        o3.push((0, r.default)(Math.round(255 * t3), 0, 255));
      }
      let n3 = 1;
      if (void 0 !== a3) {
        let e4 = u(a3.trim());
        if (null === e4) return null;
        n3 = (0, r.default)(e4, 0, 1);
      }
      return 0 === n3 ? d : `rgba(${o3[0]}, ${o3[1]}, ${o3[2]}, ${n3})`;
    })(a2) ?? ((e3) => {
      let i3, a3 = (() => {
        if (void 0 === t) {
          let e4 = document.createElement("canvas");
          e4.width = 2, e4.height = 1, t = e4.getContext("2d", { willReadFrequently: true });
        }
        return t;
      })();
      if (!a3 || (a3.fillStyle = "#ff00ff", a3.fillStyle = e3, i3 = a3.fillStyle, a3.fillStyle = "#00ff00", a3.fillStyle = e3, i3 !== a3.fillStyle)) return null;
      a3.fillStyle = "#ffffff", a3.fillRect(0, 0, 1, 1), a3.fillStyle = "#000000", a3.fillRect(1, 0, 1, 1), a3.fillStyle = e3, a3.fillRect(0, 0, 2, 1);
      let [s3, o3, n3, , l2, c2, u2] = a3.getImageData(0, 0, 2, 1).data, p2 = (0, r.default)(1 - (s3 - l2 + (o3 - c2) + (n3 - u2)) / 765, 0, 1);
      if (0 === p2) return d;
      let f2 = [l2, c2, u2].map((e4) => (0, r.default)(Math.round(e4 / p2), 0, 255));
      return `rgba(${f2[0]}, ${f2[1]}, ${f2[2]}, ${Math.round(1e3 * p2) / 1e3})`;
    })(a2), n2 = null === o2 ? e2 : o2;
    return p.set(a2, n2), n2;
  }, m = (e2) => (0, i.default)(f(e2)), h = (e2) => !!e2.closest(".gml-card");
  e.s(["C", 0, d, "l", 0, (e2) => new Promise((t2, r2) => {
    let i2 = new FileReader();
    i2.onload = () => t2(i2.result), i2.onerror = r2, i2.readAsDataURL(e2);
  }), "r", 0, (e2, t2) => {
    let r2 = e2.getAlpha();
    if (r2 >= 1) return e2;
    let a2 = (0, i.default)(t2), s2 = a2.getAlpha(), o2 = r2 + s2 * (1 - r2);
    if (0 === o2) return (0, i.default)({ r: 0, g: 0, b: 0, a: 0 });
    let n2 = e2.toRgb(), l2 = a2.toRgb(), c2 = (e3, t3) => Math.round((e3 * r2 + t3 * s2 * (1 - r2)) / o2);
    return (0, i.default)({ r: c2(n2.r, l2.r), g: c2(n2.g, l2.g), b: c2(n2.b, l2.b), a: o2 });
  }, "S", 0, (e2) => e2.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), "n", 0, (e2) => m(e2).getAlpha(), "z", 0, (e2) => {
    let t2 = e2.currentCSSZoom;
    return "number" == typeof t2 && Number.isFinite(t2) && t2 > 0 ? t2 : 1;
  }, "h", 0, (e2) => {
    let t2 = e2.closest("foreignObject");
    if (!t2) return 1;
    let r2 = t2.closest("svg");
    if (!r2) return 1;
    let i2 = r2.getAttribute("viewBox");
    if (!i2) return 1;
    let a2 = i2.split(/\s+/).map(Number)[2];
    if (!a2 || isNaN(a2)) return 1;
    let s2 = r2.getBoundingClientRect();
    return 0 === s2.width ? 1 : s2.width / a2;
  }, "H", 0, (e2, t2) => {
    if (!h(e2) || !t2.contains(e2)) return 1;
    let i2 = 1, a2 = e2.parentElement;
    for (; a2 && a2 !== t2; ) {
      let e3 = parseFloat(window.getComputedStyle(a2).getPropertyValue("opacity"));
      i2 *= (0, r.default)(Number.isFinite(e3) ? e3 : 1, 0, 1), a2 = a2.parentElement;
    }
    return (0, r.default)(i2, 0, 1);
  }, "R", 0, (e2) => {
    let { width: t2, height: r2 } = e2.getBoundingClientRect();
    return { width: t2, height: r2 };
  }, "k", 0, (e2) => {
    let t2, r2;
    return o(e2) && !((t2 = e2).matches(s.R) || t2.parentElement?.closest(`img, svg, ${s.R}`) && !t2.closest("foreignObject")) && !((e3) => {
      if (e3.matches(s.S)) return true;
      let t3 = e3.parentElement?.closest(s.S);
      return !!(t3 && e3.matches(".themed-html-shape-fill, .themed-html-shape-background")) && e3 !== t3;
    })(e2) && !((r2 = e2).matches("mark.highlight") || r2.matches(s.j) || r2.closest(s.y) || r2.closest(".mention") || r2.closest(".gml-numbered__marker") || n(r2));
  }, "D", 0, h, "a", 0, (e2) => !(e2 instanceof SVGElement) && Array.from(e2.childNodes).some(({ nodeType: e3, textContent: t2 }) => e3 === Node.TEXT_NODE && t2 && t2.trim()), "x", 0, o, "y", 0, f, "p", 0, (e2) => {
    if (!e2 || "none" === e2) return [];
    let t2 = e2.match(/(?:[^,()]|\([^)]*\))+/g) ?? [], r2 = [];
    for (let e3 of t2) {
      let t3 = e3.trim().match(/\S+\([^)]+\)|\S+/g) ?? [], i2 = "inset" === t3[0], [a2, s2, o2, n2, l2] = i2 ? t3.slice(1) : t3;
      a2 && void 0 !== s2 && void 0 !== o2 && r2.push({ inset: i2, color: a2, offsetX: parseFloat(s2) || 0, offsetY: parseFloat(o2) || 0, blur: n2 && parseFloat(n2) || 0, spread: l2 && parseFloat(l2) || 0 });
    }
    return r2;
  }, "i", 0, m, "G", 0, (e2, t2) => Math.floor(e2 / t2) * t2, "E", 0, (e2, t2) => Math.round(e2 / t2) * t2, "g", 0, (e2) => "string" == typeof e2 ? m(e2).toHex() : (0, i.default)(e2).toHex()]);
}, 631742, (e) => {
  "use strict";
  let t;
  e.i(144786);
  var r = e.i(275316), i = e.i(650292);
  e.s(["D", 0, () => {
    if (i.K) return (0, i.O)()?.pptxBackgroundRasters ?? false;
    if (void 0 !== t) return t;
    let e2 = r.h.get("pptxBackgroundRasters");
    return r.h.hasInitialized && (t = e2), e2;
  }, "S", 0, () => i.K ? (0, i.O)()?.pptxBackgroundSourceBytes ?? false : r.h.get("pptxBackgroundSourceBytes")]);
}, 592190, 268140, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(382167), i = e.i(887527), a = e.i(620020), s = e.i(85583), o = e.i(540791), n = e.i(358280), l = e.i(408122), c = e.i(275885), d = e.i(437994), u = e.i(191788), p = e.i(367792), f = e.i(918331), m = e.i(849187), h = e.i(103104), g = e.i(498682);
  e.i(734710);
  var b = e.i(78387), v = e.i(468738), x = e.i(489340), y = e.i(743164);
  e.i(615835);
  var _ = e.i(25747), w = e.i(256266), k = e.i(820555);
  class O extends Error {
    code;
    constructor(e2, t2) {
      super(e2), this.code = t2, this.name = "AccountStateError";
    }
  }
  e.s(["f", 0, O], 268140);
  class S extends Error {
    code;
    cardIds;
    constructor(e2, t2 = []) {
      super(`Voice-over export refused: ${e2}`), this.code = e2, this.cardIds = t2, this.name = "VoiceOverRefusedError";
    }
  }
  let j = async ({ docId: e2, docContent: t2, format: r2, isCardExport: i2, fileName: a2, cardIds: s2, cardRanges: o2, oauthToken: n2, socialPost: l2 = false, shareMessage: c2, socialPlatform: d2, quality: u2, zoomToFit: f2, pptxNativeCharts: m2, pptxNativeTables: h2, pptxRasterizeCharts: g2, expandToggles: b2, canvasBackdrops: v2, voiceOver: x2 }) => {
    let y2 = l2 ? `${p.S.API_HOST || ""}/share/docs/${e2}/${d2}` : "google_slides" === r2 ? `${p.S.API_HOST || ""}/export/docs/${e2}/${r2}` : `${p.S.API_HOST || ""}/export/docs/${e2}/${r2}/url`, _2 = new AbortController();
    return setTimeout(() => _2.abort(), 6e4), fetch(y2, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json", "share-token": p.S.SHARE_TOKEN || "" }, body: JSON.stringify({ docContent: t2, fileName: a2, cardIds: s2, cardRanges: o2, isCardExport: i2, shareMessage: c2, googleOauthToken: "google_slides" === r2 ? n2 : void 0, quality: u2, zoomToFit: f2, pptxNativeCharts: "pptx" === r2 ? m2 : void 0, pptxNativeTables: h2, pptxRasterizeCharts: g2, expandToggles: b2, canvasBackdrops: v2, voiceOver: x2 }), signal: _2.signal });
  };
  e.s(["a", 0, j, "u", 0, (e2) => (0, u.useMemo)(() => {
    let t2 = e2.fonts ? [...e2.fonts] : [];
    return (0, y.f)(t2, e2.headingFont) && (0, y.f)(t2, e2.bodyFont) || t2.push({ __typename: "ThemeFont", id: "Inter", name: "Inter", url: "https://fonts.googleapis.com/css2?family=Inter" }), (0, d.default)(t2, "id").filter((e3) => !(0, x._)(e3.url)).map((e3) => e3.url?.includes("fonts.googleapis.com") ? { name: e3.name, url: `https://fonts.google.com/specimen/${e3.name}` } : { name: e3.name }).filter((e3) => !!e3);
  }, [e2]), "z", 0, ({ doc: e2, source: d2, editor: p2, getDocContent: x2, format: y2 = "pdf", formatLabel: E, fileName: C, cardIds: R, cardRanges: I, socialPost: A = false, socialPlatform: T, shareMessage: L, interceptFileExport: D, quality: P, zoomToFit: $, pptxNativeCharts: N, pptxNativeTables: M, pptxRasterizeCharts: z, expandToggles: W, voiceOver: U, onExportSuccess: B, onExportQueued: F, analyticsProperties: G }) => {
    let H = (0, a.f)(), K = (0, u.useRef)(null), q = (0, v.T)(), { user: X } = (0, _.G)(), [V, Y] = (0, u.useState)(false), Q = (0, m.S)("canvasBackdrops");
    if (A && !T) throw console.error("Unable to export since no social platform provided for the post"), Error("Unable to share post");
    let J = (0, u.useCallback)(() => {
      K.current = null;
    }, []), Z = (0, u.useCallback)(() => {
      K.current = H({ id: `export-toast-${e2.id}-${y2}`, isClosable: false, position: "top", duration: null, status: "loading", colorScheme: "gray", onCloseComplete: J, title: A ? (0, t.jsx)(n.O, { id: "jQGAZQ", values: { formatLabel: E } }) : (0, t.jsx)(n.O, { id: "eWt_TT", values: { formatLabel: E } }) });
    }, [e2.id, H, y2, E, J, A]), ee = (0, u.useCallback)(() => {
      K.current && H.update(K.current, { status: "loading", colorScheme: "gray", title: A ? (0, t.jsx)(n.O, { id: "iPHeYN" }) : (0, t.jsx)(n.O, { id: "eJOEBy" }), description: (0, t.jsx)(n.O, { id: "3xBuWT" }), duration: 1e4, isClosable: true });
    }, [H, A]), et = (0, u.useCallback)(() => {
      K.current && H.update(K.current, { status: "info", colorScheme: "gray", title: (0, t.jsx)(n.O, { id: "eJOEBy" }), description: A ? (0, t.jsx)(n.O, { id: "c5plBG" }) : "google_slides" === y2 ? (0, t.jsx)(n.O, { id: "_CtF0l" }) : (0, t.jsx)(n.O, { id: "W4zgCP" }), duration: 1e4, isClosable: true });
    }, [H, A, y2]), er = (0, u.useCallback)(() => {
      K.current && H.update(K.current, { status: "info", colorScheme: "gray", title: (0, t.jsx)(n.O, { id: "v9f_r1" }), description: (0, t.jsx)(n.O, { id: "xC2d30" }), duration: 1e4, isClosable: true });
    }, [H]), ei = (0, u.useCallback)((r2, i2) => {
      let a2, s2;
      if (A) a2 = "REVOKED_ACCESS_TOKEN" === r2 ? (0, t.jsx)(n.O, { id: "zK8Tsy", values: { formatLabel: E } }) : (0, t.jsx)(n.O, { id: "sBE71M", values: { formatLabel: E } });
      else switch (r2) {
        case "INSUFFICIENT_SPACE":
          a2 = (0, t.jsx)(n.O, { id: "HcLZqO", values: { formatLabel: E } }), s2 = (0, t.jsx)(n.O, { id: "sycKH4" });
          break;
        case "UPLOAD_TOO_LARGE":
          a2 = (0, t.jsx)(n.O, { id: "HcLZqO", values: { formatLabel: E } }), s2 = (0, t.jsx)(n.O, { id: "vslK0D", values: { GAMMA_ARTIFACT_PROPER_NOUN: h.rS, formatLabel: E } });
          break;
        case "AUTH_ERROR":
          a2 = (0, t.jsx)(n.O, { id: "67xl5J" }), s2 = (0, t.jsx)(n.O, { id: "LBaYEt", values: { GAMMA_PROPER_NOUN: h.Wk } });
          break;
        case "LAMBDA_TIMEOUT":
          a2 = (0, t.jsx)(n.O, { id: "TlK7lm" }), s2 = (0, t.jsx)(n.O, { id: "cjwDIW", values: { GAMMA_ARTIFACT_PROPER_NOUN: h.rS } });
          break;
        case "LAMBDA_OUT_OF_MEMORY":
        case "LAMBDA_DISK_FULL":
          a2 = (0, t.jsx)(n.O, { id: "-NcMX3" }), s2 = (0, t.jsx)(n.O, { id: "Hxx7tl", values: { GAMMA_ARTIFACT_PROPER_NOUN: h.rS } });
          break;
        case "LAMBDA_CARD_RENDER_FAILED":
          a2 = (0, t.jsx)(n.O, { id: "P_86YO" }), s2 = (0, t.jsx)(n.O, { id: "2RKl07" });
          break;
        case "LAMBDA_NETWORK_ERROR":
          a2 = (0, t.jsx)(n.O, { id: "lmRf69" }), s2 = (0, t.jsx)(n.O, { id: "huNf6e" });
          break;
        case "LAMBDA_INVOCATION_FAILED":
        case "LAMBDA_RUNTIME_EXITED":
        case "LAMBDA_UNKNOWN_ERROR":
          a2 = (0, t.jsx)(n.O, { id: "lpYill" }), s2 = (0, t.jsx)(n.O, { id: "wbeBXc" });
          break;
        case "voice_over_notes_too_long":
          a2 = (0, t.jsx)(n.O, { id: "VktkI0" }), s2 = (0, t.jsx)(n.O, { id: "y3PlJ4", values: { 0: i2 ?? 1 } });
          break;
        case "voice_over_too_many_cards":
          a2 = (0, t.jsx)(n.O, { id: "0lLsV5" }), s2 = (0, t.jsx)(n.O, { id: "PXQukl" });
          break;
        case "voice_over_unsupported_format":
        case "voice_over_unsupported_mode":
        case "voice_over_invalid_voice":
        case "voice_over_forbidden":
          a2 = (0, t.jsx)(n.O, { id: "U2Zqft" }), s2 = (0, t.jsx)(n.O, { id: "96Olgd" });
          break;
        default:
          a2 = (0, t.jsx)(n.O, { id: "walT1X" });
      }
      K.current && H.isActive(K.current) ? H.update(K.current, { title: a2, description: s2, status: "error", duration: null, isClosable: true }) : K.current = H({ id: `export-toast-${e2.id}-${y2}`, title: a2, description: s2, status: "error", duration: null, isClosable: true, position: "top", onCloseComplete: J });
    }, [H, E, A, J, e2.id, y2]), ea = (0, u.useCallback)((a2, s2 = "download") => {
      let o2 = e2.title;
      if (K.current) {
        let e3, c2;
        switch (s2) {
          case "download":
            e3 = l.X._({ id: "aVmJex", values: { formatLabel: E } }), c2 = (0, t.jsx)(n.O, { id: "VkeGn4", components: { 0: (0, t.jsx)(r.f, { textDecoration: "underline", target: "_blank", href: a2 || void 0, onClick: () => K.current && H.close(K.current) }) } });
            break;
          case "social":
            e3 = l.X._({ id: "lZgste", values: { docTitle: o2, formatLabel: E } }), c2 = (0, t.jsx)(n.O, { id: "nManvG", components: { 0: (0, t.jsx)(r.f, { textDecoration: "underline", target: "_blank", href: a2 || void 0, onClick: () => K.current && H.close(K.current) }) } });
            break;
          case "web":
            e3 = l.X._({ id: "eLTtkg" }), c2 = (0, t.jsx)(n.O, { id: "8hY871", values: { formatLabel: E }, components: { 0: (0, t.jsx)(r.f, { textDecoration: "underline", target: "_blank", href: a2 || void 0 }) } });
        }
        H.update(K.current, { status: "success", title: e3, description: (0, t.jsx)(i.f, { children: c2 }), duration: "web" === s2 ? null : 5e3, isClosable: true });
      }
    }, [e2, E, H]);
    return { handleExport: (0, u.useCallback)(() => {
      let t2 = x2 ? x2() : p2?.getJSON(), r2 = (0, k.Q)();
      Y(true), Z();
      let i2 = setTimeout(ee, 3e4);
      D?.({ format: y2, formatLabel: E, exportWaitWarnTimeout: i2, showErrorToast: ei, showEmailToast: et, showSuccessToast: ea, setExportInProgress: Y, onExportSuccess: B }) || j({ docId: e2.id, docContent: t2, format: y2, isCardExport: "card_export_menu" === d2, fileName: C, cardIds: R, cardRanges: I, socialPost: A, shareMessage: L, socialPlatform: T, quality: P, zoomToFit: $, pptxNativeCharts: N, pptxNativeTables: M, pptxRasterizeCharts: z, expandToggles: W, canvasBackdrops: Q || void 0, voiceOver: U }).then(async (i3) => {
        if (!i3.ok) {
          let e3 = await i3.json();
          if (console.error("Export failed:", { status: i3.status, statusText: i3.statusText }), "REVOKED_ACCESS_TOKEN" === e3.error) throw new O("Posting to LinkedIn failed due to revoked access token", e3.error);
          if ("string" == typeof e3.code && e3.code.startsWith("voice_over_")) throw new S(e3.code, Array.isArray(e3.cardIds) ? e3.cardIds : []);
          if (U && 403 === i3.status) throw new S("voice_over_forbidden");
          throw Error(`Fetching export failed: ${i3.status} ${i3.statusText}`);
        }
        let a2 = "linkedin" === T ? b.o.LINKEDIN_POST : "pdf" === y2 ? b.o.PDF_EXPORTED : "pptx" === y2 ? b.o.PPTX_EXPORTED : "image" === y2 ? b.o.PNG_EXPORTED : "video" === y2 ? b.o.VIDEO_EXPORTED : void 0, s2 = async (r3) => {
          if (!a2) return;
          let i4 = p2 && "card_export_menu" !== d2 && !X?.trainingOptOutTime ? await (0, f.m)(p2) : void 0, s3 = t2 ? (0, o.getCardDimensions)(t2) ?? "fluid" : void 0;
          q?.track(a2, { doc_id: e2.id, source: d2, device: (0, w.R)(), cardDimensions: s3, documentHtmlZlib: i4, ...G, ...r3 });
        };
        if (202 === i3.status) {
          let e3 = await i3.json().catch(() => ({})), t3 = e3?.exportId || void 0;
          er(), F?.(t3), await s2({ queued: true });
          return;
        }
        let n2 = decodeURIComponent(i3.headers.get("x-gamma-download-url") || "") || void 0, l2 = i3.headers.get("x-gamma-export-id") || void 0;
        if (A) {
          let e3 = await i3.json();
          n2 = e3.url, l2 = l2 || e3.exportId || void 0;
        } else if ("google_slides" !== y2) {
          let e3 = await i3.json();
          if (n2 = e3.url, l2 = l2 || e3.exportId || void 0, !n2) throw Error("Export URL endpoint returned no download URL");
        }
        if (await s2(A ? { postUrl: n2 } : {}), ea(n2, A ? "social" : "download"), A) return void B?.(y2, E, n2, l2);
        if ("google_slides" !== y2 && n2) {
          if (r2) {
            (0, g.M)({ type: "export_download", url: n2, action: "share" }), B?.(y2, E, n2, l2);
            return;
          }
          let t3 = decodeURIComponent(n2.split("/").pop() || `${e2.id}.${y2}`), i4 = await fetch(n2);
          if (!i4.ok) throw Error(`Failed to download export file: ${i4.status} ${i4.statusText}`);
          let a3 = await i4.blob(), s3 = window.URL.createObjectURL(a3), o2 = document.createElement("a");
          o2.href = s3, o2.download = t3, o2.style.display = "none", document.body.appendChild(o2), o2.click(), o2.remove(), window.URL.revokeObjectURL(s3), B?.(y2, E, n2, l2);
          return;
        }
        let c2 = await i3.blob(), u2 = window.URL.createObjectURL(c2), m2 = document.createElement("a");
        m2.download = decodeURIComponent((i3.headers.get("Content-Disposition") || "").split(";").find((e3) => e3.includes("filename="))?.replace("filename=", "").trim() || `${e2.id}.${y2}`), m2.href = u2, m2.style.display = "none", document.body.appendChild(m2), m2.click(), m2.remove(), B?.(y2, E, n2, l2);
      }).catch((t3) => {
        "AbortError" === t3.name ? et() : (c.y(t3, { extra: { docId: e2.id, format: y2, source: d2 } }), s.f.logger.error("[useHandleExport] Error exporting doc", { docId: e2.id, format: y2, source: d2 }, t3), ei(t3?.code, t3 instanceof S ? t3.cardIds.length : void 0));
      }).finally(() => {
        Y(false), clearTimeout(i2);
      });
    }, [q, e2?.id, p2, x2, d2, y2, C, D, R, I, X?.trainingOptOutTime, P, N, M, z, W, Q, U, L, ei, Z, ee, et, er, ea, T, A, $, B, F, G, E]), exportInProgress: V };
  }], 592190);
}, 335884, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(191788), i = e.i(940709);
  let a = r.default.createContext({ publishedVersionOverride: false }), s = { publishedVersionOverride: true };
  e.s(["L", 0, ({ children: e2 }) => (0, t.jsx)(a.Provider, { value: s, children: e2 }), "T", 0, function() {
    let { publishedVersionOverride: e2 } = (0, r.useContext)(a);
    return e2 || (0, i.F)();
  }]);
}, 881258, (e, t, r) => {
  t.exports = [{ description: null, displayOrder: null, name: "Company", parentCategory: null, slug: "company", sys: { id: "4V8WTd779kxTTNn21Cf3Eh" } }, { description: null, displayOrder: null, name: "Creative", parentCategory: null, slug: "creative", sys: { id: "2CyZjx43UnoQqOzfDMUn7D" } }, { description: null, displayOrder: null, name: "Education", parentCategory: null, slug: "education", sys: { id: "1TTVotjsdCPuQZPGZ5mywJ" } }, { description: null, displayOrder: null, name: "Reporting", parentCategory: null, slug: "reporting", sys: { id: "4ACups7s0f3EqioBqItbYm" } }, { description: null, displayOrder: null, name: "Project Management", parentCategory: null, slug: "project-management", sys: { id: "1IsTaYgc14qs3sxwhMv26G" } }, { description: null, displayOrder: null, name: "Fundraising", parentCategory: null, slug: "fundraising", sys: { id: "q0ufgqCGUZAHDvjtXVMEH" } }, { description: null, displayOrder: null, name: "Sales", parentCategory: null, slug: "sales", sys: { id: "7KdUbA1RSc3AAIxujG4SQa" } }, { description: null, displayOrder: null, name: "Marketing", parentCategory: null, slug: "marketing", sys: { id: "6ppwsjPiTkPH9SLmUUIWoU" } }, { description: null, displayOrder: null, name: "Consulting", parentCategory: null, slug: "consulting", sys: { id: "GsavowyvbmQGWUmfTJN9K" } }, { description: null, displayOrder: null, name: "People", parentCategory: null, slug: "people", sys: { id: "6aKi5i2xbP99T1LCGwGohB" } }, { description: null, displayOrder: null, name: "Strategy", parentCategory: null, slug: "strategy", sys: { id: "6iX1gbweN9TPaAlHWVpe5s" } }];
}, 658952, (e) => {
  "use strict";
  let t = { "circle-inverted-left": [[0, 0], [0.9902, 0], [0.958, 0.0488], [0.9346, 0.0898], [0.9277, 0.1055], [0.9258, 0.1064], [0.9004, 0.1602], [0.8799, 0.2119], [0.8604, 0.2734], [0.8457, 0.335], [0.8359, 0.3955], [0.8301, 0.4697], [0.8301, 0.5303], [0.8359, 0.6045], [0.8496, 0.6836], [0.8672, 0.75], [0.8857, 0.8037], [0.917, 0.876], [0.9551, 0.9463], [0.9902, 1], [0, 1]], "circle-inverted-right": [[98e-4, 0], [1, 0], [1, 1], [98e-4, 1], [0.0371, 0.959], [0.0752, 0.8916], [0.0957, 0.8486], [0.1211, 0.7852], [0.1396, 0.7266], [0.1543, 0.665], [0.165, 0.5957], [0.1699, 0.5303], [0.1689, 0.4492], [0.1631, 0.3887], [0.1514, 0.3213], [0.1328, 0.25], [0.1143, 0.1963], [0.082, 0.1221], [0.0518, 0.0654]], "circle-inverted-top": [[0, 0], [1, 0], [1, 0.9902], [0.9512, 0.958], [0.9102, 0.9346], [0.8965, 0.9287], [0.8955, 0.9268], [0.8398, 0.9004], [0.7881, 0.8799], [0.7266, 0.8604], [0.6602, 0.8447], [0.6045, 0.8359], [0.5303, 0.8301], [0.4697, 0.8301], [0.3955, 0.8359], [0.3164, 0.8496], [0.25, 0.8672], [0.1963, 0.8857], [0.124, 0.917], [0.0537, 0.9551], [0, 0.9902]], "circle-left": [[0, 0], [0.9053, 1e-3], [0.9307, 0.0635], [0.9492, 0.1221], [0.9668, 0.1982], [0.9756, 0.2588], [0.9795, 0.3096], [0.9795, 0.3906], [0.9727, 0.4648], [0.9619, 0.5264], [0.9473, 0.585], [0.9248, 0.6523], [0.8955, 0.7207], [0.8682, 0.7734], [0.835, 0.8281], [0.792, 0.8887], [0.7588, 0.9277], [0.7588, 0.9297], [0.7451, 0.9434], [0.7451, 0.9453], [0.6924, 1], [0, 1]], "circle-right": [[0.0957, 0], [1, 0], [1, 1], [0.3076, 1], [0.2637, 0.9551], [0.2637, 0.9531], [0.2549, 0.9453], [0.2549, 0.9434], [0.2266, 0.9121], [0.1836, 0.8555], [0.1514, 0.8066], [0.1191, 0.75], [0.0928, 0.6953], [0.0684, 0.6338], [0.0479, 0.5674], [0.0332, 0.502], [0.0244, 0.4414], [0.0205, 0.3906], [0.0205, 0.3086], [0.0254, 0.25], [0.0332, 0.1982], [0.0488, 0.1289], [0.0693, 0.0635]], "circle-top": [[0, 0], [1, 0], [1, 0.8193], [0.9502, 0.8525], [0.9092, 0.876], [0.8896, 0.8848], [0.8887, 0.8867], [0.834, 0.9121], [0.7607, 0.9395], [0.6982, 0.957], [0.6348, 0.9697], [0.5713, 0.9775], [0.502, 0.9805], [0.4424, 0.9785], [0.3848, 0.9727], [0.3281, 0.9629], [0.252, 0.9434], [0.1953, 0.9238], [0.1396, 0.9004], [0.0732, 0.8662], [29e-4, 0.8223], [0, 0.8193]], "diagonal-left": [[0, 0], [1, 0], [0.75, 1], [0, 1]], "diagonal-right": [[0, 0], [1, 0], [1, 1], [0.25, 1]], "diagonal-top": [[0, 0], [1, 0], [1, 1], [0, 0.75]], "wiggle-left": [[0, 0], [0.9121, 0], [0.9209, 0.0264], [0.9307, 0.0703], [0.9365, 0.1133], [0.9385, 0.1475], [0.9346, 0.2197], [0.9199, 0.3115], [0.9141, 0.3652], [0.9121, 0.4004], [0.9131, 0.457], [0.9189, 0.4893], [0.9316, 0.5254], [0.9492, 0.5605], [0.9717, 0.5986], [0.9873, 0.6328], [0.998, 0.6729], [1, 0.7148], [0.9971, 0.7363], [0.9902, 0.7646], [0.9775, 0.8018], [0.9639, 0.834], [0.9189, 0.9199], [0.8945, 0.96], [0.8672, 1], [0, 1]], "wiggle-right": [[0.0879, 0], [1, 0], [1, 1], [0.1318, 0.999], [0.0811, 0.9199], [0.042, 0.8467], [0.0264, 0.8115], [0.0127, 0.7744], [49e-4, 0.7461], [0, 0.7148], [2e-3, 0.6729], [0.0127, 0.6328], [0.0283, 0.5986], [0.0508, 0.5605], [0.0684, 0.5254], [0.0791, 0.4961], [0.0869, 0.457], [0.0879, 0.4014], [0.0859, 0.3652], [0.0811, 0.3193], [0.0654, 0.2197], [0.0615, 0.1475], [0.0645, 0.1035], [0.0693, 0.0703], [0.0791, 0.0264]], "wiggle-top": [[0, 0], [1, 0], [1, 0.8672], [0.96, 0.8945], [0.9199, 0.9189], [0.8467, 0.958], [0.8115, 0.9736], [0.7715, 0.9883], [0.7461, 0.9951], [0.7148, 1], [0.6729, 0.998], [0.6328, 0.9873], [0.6006, 0.9727], [0.5605, 0.9492], [0.5254, 0.9316], [0.4854, 0.918], [0.457, 0.9131], [0.4004, 0.9121], [0.3652, 0.9141], [0.3115, 0.9199], [0.2197, 0.9346], [0.1475, 0.9385], [0.1133, 0.9365], [0.0703, 0.9307], [0.0264, 0.9209], [0, 0.9121]] };
  e.s(["P", 0, (e2) => `polygon(${e2.map(([e3, t2]) => `${Math.round(1e4 * e3) / 100}% ${Math.round(1e4 * t2) / 100}%`).join(", ")})`, "F", 0, (e2) => {
    let r = e2.split("?")[0].split("/").pop();
    if (!r) return null;
    let i = r.replace(/\.svg$/, "");
    return t[i] ? t[i] : t[i.replace(/\.[^.]+$/, "")] ?? null;
  }], 658952);
}, 772177, 10736, (e) => {
  "use strict";
  let t = "is-pptx-exporting";
  e.s(["e", 0, "Consolas", "y", 0, "[data-custom-icon-tint]", "R", 0, '[data-export-as-image], div[data-node-type="math_display"] .math-render, span[data-node-type="math_inline"] .math-render', "p", 0, "data-export-as-svg", "S", 0, "[data-export-as-svg]", "q", 0, ".gml-html-block", "j", 0, ".gml-label__icon, .gml-icon__glyph, .gml-figure__glyph, .gml-positioned-image-box__glyph", "$", 0, t, "u", 0, "pptx-export-visible", "_", 0, ".table-wrapper, .gml-table"], 10736), e.i(841711);
  var r = e.i(997533);
  let i = "themed-heading", a = "themed-heading-no-gradient", s = { fontWeight: "var(--heading-font-weight)", fontFamily: "var(--heading-font)", color: "var(--heading-color)", background: "unset", backgroundClip: "unset", width: "fit-content", maxWidth: "100%", letterSpacing: "var(--letter-spacing-heading)", "--gml-role-letter-spacing": "var(--letter-spacing-heading)", textTransform: "var(--heading-transform)" }, o = { ...s, background: "var(--heading-gradient)", backgroundClip: "text", caretColor: "var(--heading-color)", color: "transparent", "span.textColor": { textShadow: "0px 0.25px 0px var(--text-color), -0px -0.25px 0px var(--text-color)", "@media print": { textShadow: "none" } } };
  e.s(["q", 0, o, "F", 0, i, "k", 0, a, "K", 0, s, "h", 0, (e2) => "linear-gradient" === (0, r.f)(e2).type ? { [`*:where(.${i}:not(.gml-heading):not(.gml-title))`]: o, [`.${a}`]: { [`.${i}`]: s }, "@media print": { [`.${i}`]: s, [`.${i}:where(:not(.${t} *))`]: { WebkitTextFillColor: "currentColor" } }, [`.${t}`]: { [`.${i}`]: s } } : { [`.${i}:where(:not(.gml-heading)):where(:not(.gml-title))`]: s }, "i", 0, (e2) => ({ [`.${i}`]: s, "--heading-color": e2 })], 772177);
}, 754851, 987869, 253759, 750526, 823113, 233365, 720044, (e) => {
  "use strict";
  e.i(871968);
  var t = e.i(481669), t = t, r = e.i(44274), i = t;
  e.s(["f", () => i.X], 987869);
  var i = t, a = e.i(393642), s = t;
  e.s(["f", () => s.Q], 253759);
  var s = t, o = e.i(747820), n = e.i(357424), l = e.i(807384), c = e.i(650292), d = e.i(662072), u = e.i(772177);
  let p = (e2) => ({ "svg.colorable-icon": { path: { fill: e2 }, "[stroke], [stroke] > *": { stroke: e2, fill: "none" } } });
  e.s(["G", 0, { borderRadius: "var(--box-border-radius)" }, "W", 0, p], 750526);
  var f = e.i(158417), m = t;
  e.s(["f", () => m.r], 823113);
  var m = t;
  let h = (e2, t2 = 1, i2 = "var(--card-color)") => {
    if (!e2) return {};
    let s2 = 0 == t2 ? e2 : (0, o.f)(e2) ? (0, r.f)(e2, 10) : (0, r.f)(e2, -10);
    return { "--shape-bg-color-override": 0 === t2 ? void 0 : 1 === t2 ? e2 : c.G ? (0, a.f)(e2, t2) : `color-mix(in oklab, ${e2} ${100 * t2}%, ${i2})`, "--shape-border-color-override": s2 };
  }, g = (e2) => {
    let t2;
    if (!e2) return { textColor: void 0, textColorVars: void 0 };
    let r2 = (0, m.r)(e2) ? (0, o.f)(e2) ? "#fff" : "#000" : "var(--body-color)" === (t2 = (0, f.dG)(e2)) ? "#fff" : t2.replace(", var(--body-color))", ", #fff)"), i2 = b(r2);
    return { textColor: r2, textColorVars: i2 };
  }, b = (e2) => {
    if (!e2) return;
    let t2 = (0, m.r)(e2);
    return { "--shape-text-color": e2, "--shape-fill-text-color": e2, "--body-color": e2, "--heading-color": e2, "--link-color": e2, "--link-color-inverted": t2 ? (0, o.f)(e2) ? "#fff" : "#000" : "var(--card-color)", "--link-color-hover": t2 ? (0, o.f)(e2) ? (0, l.f)(e2, 10) : (0, l.f)(e2, -10) : e2 };
  };
  e.s(["D", 0, (e2, t2 = 1) => {
    if (!e2) return;
    let r2 = h(e2, t2);
    if (0 === t2) return r2;
    let { textColor: i2, textColorVars: a2 } = g(e2), s2 = i2 ? (0, u.i)(i2) : void 0;
    return { ...r2, ...a2, ...s2 };
  }, "c", 0, h, "u", 0, b, "e", 0, g], 233365), e.i(841711);
  var v = e.i(448906), x = e.i(55158), y = e.i(429623);
  e.s(["f", () => y.z], 720044);
  var y = y, _ = y;
  let w = "themed-html-shape-background", k = "themed-html-shape-outline", O = "themed-svg-shape-outline", S = "themed-svg-shape-background", j = "themed-svg-shape-background-dim", E = "themed-svg-shape-background-light", C = "themed-svg-neutral-background", R = "themed-html-shape-fill", I = "themed-svg-shape-fill", A = "themed-svg-shape-fill-dim", T = "themed-svg-shape-fill-light", L = "themed-line", D = "themed-svg-line", P = "themed-svg-line-accent", $ = "themed-svg-ink", N = "themed-svg-ink-line", M = "themed-shape-outside-text", z = "themed-shape-text-over-background", W = "themed-shape-text-over-fill", U = "themed-svg-shape-background-rtl", B = "themed-svg-shape-fill-rtl", F = "themed-svg-shape-fill-dim-rtl", G = "themed-svg-shape-fill-light-rtl", H = "var(--shape-shadow-color, var(--shape-border-color-override, var(--shape-border-color)))", K = { borderRadius: "var(--box-border-radius)", boxShadow: `var(--shape-shadow, var(--shape-shadow-size) var(--shape-shadow-size) var(--shape-shadow-blur) ${H})`, border: "var(--shape-border-width) solid var(--shape-border-color-override, var(--shape-border-color))", background: "var(--shape-bg-color-override, var(--shape-bg-image, var(--shape-bg-color-alpha)))", backgroundColor: "var(--shape-bg-color-override, var(--shape-bg-color-alpha))", "--body-color": "var(--shape-text-color)", ...(0, u.i)("var(--shape-text-color)") }, q = { background: "var(--card-background-color)", border: "var(--line-thickness) solid var(--shape-border-color-override, var(--shape-border-color))", borderRadius: "var(--box-border-radius)", boxShadow: `var(--shape-shadow, var(--shape-shadow-size) var(--shape-shadow-size) var(--shape-shadow-blur) ${H})`, ...(0, u.i)("var(--body-color)") }, X = { stroke: "var(--shape-border-color-override, var(--shape-border-color))", strokeWidth: "var(--shape-border-width)", vectorEffect: "non-scaling-stroke", strokeLinejoin: "round", strokeLinecap: "round" }, V = { ...X, fill: "none" }, Y = { ...X, fill: "var(--shape-bg-color-override, var(--shape-bg-image-svg) var(--shape-bg-color-alpha))", filter: `var(--shape-filter, drop-shadow(var(--shape-shadow-size) var(--shape-shadow-size) var(--shape-shadow-blur) ${H}))` }, Q = { ...X, fill: "var(--shape-bg-color-override, var(--shape-bg-color-alpha-dim))" }, J = { ...X, fill: "var(--shape-bg-color-override, var(--shape-bg-color-alpha-light))" }, Z = { ...X, fill: "var(--neutral-background-color)" }, ee = { "--body-color": "var(--shape-text-color)", ...(0, u.i)("var(--shape-text-color)") }, et = { background: "var(--shape-bg-color-override, var(--shape-fill))" }, er = { fill: "var(--shape-bg-color-override, var(--shape-fill-svg))" }, ei = { fill: "var(--shape-bg-color-override, var(--shape-fill-svg-dim))" }, ea = { fill: "var(--shape-bg-color-override, var(--shape-fill-svg-light))" }, es = { "--body-color": "var(--shape-fill-text-color)", ...(0, u.i)("var(--shape-fill-text-color)"), ...p("var(--shape-fill-text-color)") }, eo = { backgroundColor: "var(--shape-border-color-override, var(--line-color))", borderRadius: "var(--box-border-radius)" }, en = { stroke: "var(--shape-border-color-override, var(--line-color))", fill: "none", strokeLinejoin: "round", strokeLinecap: "round" }, el = { stroke: "var(--shape-bg-color-override, var(--shape-fill-svg))", fill: "none", strokeLinejoin: "round", strokeLinecap: "round" }, ec = "var(--heading-color, var(--body-color))", ed = { fill: ec }, eu = { stroke: ec, fill: "none", strokeLinejoin: "round", strokeLinecap: "round" }, ep = { ...(0, u.i)("var(--body-color)") }, ef = { ...X, fill: "var(--shape-bg-color-override, var(--shape-bg-image-svg-rtl, var(--shape-bg-image-svg)) var(--shape-bg-color-alpha))", filter: `var(--shape-filter, drop-shadow(calc(-1 * var(--shape-shadow-size)) var(--shape-shadow-size) var(--shape-shadow-blur) ${H}))` }, em = { fill: "var(--shape-bg-color-override, var(--shape-fill-svg-rtl, var(--shape-fill-svg)))" }, eh = { fill: "var(--shape-bg-color-override, var(--shape-fill-svg-dim))" }, eg = { fill: "var(--shape-bg-color-override, var(--shape-fill-svg-light))" };
  e.s(["g", 0, w, "h", 0, R, "Q", 0, k, "u", 0, L, "Y", 0, M, "s", 0, z, "N", 0, W, "X", 0, $, "K", 0, N, "z", 0, P, "l", 0, D, "w", 0, C, "_", 0, S, "G", 0, j, "$", 0, E, "f", 0, U, "I", 0, I, "S", 0, A, "m", 0, F, "Z", 0, T, "r", 0, G, "o", 0, B, "q", 0, O, "v", 0, ep, "a", 0, ee, "t", 0, es, "b", 0, Y, "i", 0, () => ({ [`.${U}`]: ef, [`.${B}`]: em, [`.${F}`]: eh, [`.${G}`]: eg }), "O", 0, ({ cardColor: e2, bodyColor: u2, config: p2, theme: f2 }) => {
    var m2;
    let h2, b2 = (0, v.f)(e2), w2 = (0, v.f)((0, y.z)(f2, p2.shapeColorScheme)), k2 = (0, _.V)(f2, p2.shapeColorScheme, p2.shapeFill), O2 = "custom" === p2.shapeColorScheme ? "var(--neutral-border-color)" : k2, S2 = d.e[p2.shapeFill].opacity, j2 = (0, t.J)(b2, w2, S2), E2 = (0, o.f)(b2), C2 = E2 ? (0, l.f)(j2, 3) : (0, l.f)(j2, -3), R2 = E2 ? (0, l.f)(j2, -3) : (0, l.f)(j2, 3), I2 = (0, v.f)(u2), A2 = S2 > 0 && !(0, n.f)(w2, I2) ? g(w2).textColor : I2, T2 = (0, v.f)((0, x.f)(f2)), L2 = g(T2).textColor, D2 = E2 ? (0, r.f)(T2, 10) : (0, r.f)(T2, -10), P2 = E2 ? (0, r.f)(T2, -10) : (0, r.f)(T2, 10), $2 = "none" !== p2.shapeShadow, N2 = (m2 = e2, h2 = (0, v.f)(m2), 0.35 > (0, s.Q)(h2) ? (0, a.f)("white", 0.25) : (0, a.f)((0, i.X)(h2, 0.2), 0.125)), M2 = !(0, n.f)(b2, j2), z2 = c.o && $2 && M2;
    return { shapeBackgroundAlpha: j2, shapeBackgroundAlphaDim: C2, shapeBackgroundAlphaLight: R2, shapeBackgroundColor: w2, finalShapeBorderColor: z2 ? N2 : k2, isOverridingBorder: z2, shapeTextColor: A2, lineColor: O2, fillOpacity: S2, shapeFillTextColor: L2, accentColorDim: D2, accentColorLight: P2 };
  }, "n", 0, () => ({ [`.${w}`]: K, [`.${k}`]: q, [`.${S}`]: Y, [`.${O}`]: V, [`.${j}`]: Q, [`.${E}`]: J, [`.${C}`]: Z, [`.${L}`]: eo, [`.${D}`]: en, [`.${P}`]: el, [`.${$}`]: ed, [`.${N}`]: eu, [`.${R}`]: et, [`.${I}`]: er, [`.${A}`]: ei, [`.${T}`]: ea, [`.${M}`]: ep, [`.${z}`]: ee, [`.${W}`]: es })], 754851);
}, 572383, (e) => {
  "use strict";
  e.i(158417);
  var t = e.i(886273), r = e.i(429623), r = r, i = e.i(157888), a = e.i(871968), s = e.i(650292), o = e.i(825165);
  let n = (0, i.default)((e2, i2, n2 = false) => {
    let { isCardDark: l2 } = (0, r.a)(e2, i2);
    return { ...(0, t.f)(e2, i2, { isPptExport: s.G, isPdfExport: s.o }), ...n2 ? (0, o.Q)(e2) : {}, "--placeholder-button-bg-color": l2 ? (0, a.S)("gray.700") : (0, a.S)("gray.200"), "--placeholder-button-bg-hover-color": l2 ? (0, a.S)("gray.600") : (0, a.S)("gray.300"), "--placeholder-button-text-color": l2 ? (0, a.S)("gray.300") : (0, a.S)("gray.400"), "--placeholder-button-text-hover-color": l2 ? (0, a.S)("gray.200") : (0, a.S)("gray.700") };
  }), l = (0, i.default)(r.a);
  e.s(["A", 0, 3, "h", 0, n, "V", 0, l], 572383);
}, 477893, (e) => {
  "use strict";
  e.i(456160), e.s([]);
}, 592799, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(85583), a = e.i(275885), s = e.i(191788);
  class o extends s.Component {
    constructor(e2) {
      super(e2), this.state = { hasError: false, errMessage: "" };
    }
    static getDerivedStateFromError(e2) {
      return { hasError: true, errMessage: e2.message };
    }
    componentDidCatch(e2, t2) {
      console.error("BlockErrorBoundary caught an error:", e2, t2), i.f.logger.error("block.render.error", { errorMessage: e2.message, componentStack: t2?.componentStack, blockType: this.props.errorMessage }, e2), a.y(e2, { extra: { componentStack: t2?.componentStack, blockType: this.props.errorMessage } });
    }
    render() {
      return this.state.hasError ? (0, t.jsx)(r.f, { fontFamily: "monospace", p: "1em", bg: "red.500", color: "white", borderRadius: "var(--box-border-radius)", fontSize: "1em", children: "Error rendering block: " + this.state.errMessage }) : this.props.children;
    }
  }
  e.s(["f", 0, o]);
}, 725814, 342371, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(418755), i = e.i(731378), a = e.i(551880), s = e.i(650292), o = e.i(397394), n = e.i(195885);
  let l = (e2, t2) => `@scope (${e2}) { ${t2} }`, c = ({ css: e2, source: c2, scopeSelector: d }) => {
    let u = (0, r.g)(i.c), p = (0, r.g)(a.YB), f = (0, n.b)(e2, { animate: p && !s.K }), m = f ? l(d, f) : "";
    if (!m) return null;
    let h = u ? (0, o.D)(f, c2) : "";
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)("style", { contentEditable: false, "data-custom-css-source": c2, "data-custom-css-scope": d, children: m }), h && (0, t.jsx)("style", { contentEditable: false, children: l(d, h) })] });
  };
  e.s(["S", 0, c, "a", 0, l], 342371), e.s(["ThemeCustomStyle", 0, ({ scopeSelector: e2 = "#editor-core-root" }) => {
    let i2 = (0, r.g)(a.UK);
    return (0, t.jsx)(c, { css: i2?.config?.customCss, source: "theme", scopeSelector: e2 });
  }, "getScopedThemeCustomCss", 0, (e2, t2 = "#editor-core-root") => {
    let r2 = (0, n.b)(e2);
    return r2 ? l(t2, r2) : "";
  }], 725814);
}, 187248, (e) => {
  "use strict";
  function t(e2, r2, i2, a2 = 8) {
    let s = r2.filter((e3) => e3.direction === i2), o = null;
    for (let t2 of e2) for (let e3 of s) {
      let r3 = Math.abs(t2 - e3.position);
      r3 <= a2 && (!o || r3 < o.distance) && (o = { snappedEdge: t2, target: e3, distance: r3 });
    }
    return o ? { snappedEdge: o.snappedEdge, target: o.target } : null;
  }
  let r = (e2, t2) => "vertical" === t2 ? [e2.x, e2.x + e2.w, e2.x + e2.w / 2] : [e2.y, e2.y + e2.h, e2.y + e2.h / 2];
  function i(e2, t2, r2, a2 = 8) {
    let s = t2.filter((e3) => e3.direction === r2), o = null, n = 1 / 0;
    for (let t3 of s) {
      let r3 = Math.abs(e2 - t3.position);
      r3 <= a2 + Number.EPSILON * Math.max(1, Math.abs(e2), Math.abs(t3.position)) * 4 && r3 < n && (o = t3, n = r3);
    }
    return o;
  }
  function a(e2, t2, r2) {
    let i2 = null, a2 = 1 / 0;
    for (let s of t2) {
      if (s.axis !== r2) continue;
      let t3 = Math.abs(e2 - s.size);
      t3 <= (s.threshold ?? 8) && t3 < a2 && (i2 = s, a2 = t3);
    }
    return i2;
  }
  e.s(["r", 0, 2, "b", 0, 8, "R", 0, function(e2, i2) {
    let a2 = [], s = e2.x, o = e2.y, n = i2.filter((e3) => !e3.guideOnly), l = i2.filter((e3) => e3.guideOnly), c = t(r(e2, "vertical"), n, "vertical");
    if (c) {
      let t2 = c.target.position - c.snappedEdge;
      s = e2.x + t2, a2.push({ position: c.target.position, direction: "vertical" });
    }
    let d = t(r(e2, "horizontal"), n, "horizontal");
    if (d) {
      let t2 = d.target.position - d.snappedEdge;
      o = e2.y + t2, a2.push({ position: d.target.position, direction: "horizontal" });
    }
    if (l.length > 0) {
      let i3 = { ...e2, x: s, y: o };
      for (let e3 of ["vertical", "horizontal"]) {
        if (a2.some((t2) => t2.direction === e3)) continue;
        let s2 = t(r(i3, e3), l, e3, 2);
        s2 && a2.push({ position: s2.target.position, direction: e3, guideOnly: true });
      }
    }
    return { position: { x: s, y: o }, activeGuides: a2 };
  }, "u", 0, function(e2, t2, r2, s = []) {
    let o = [], n = [], { x: l, y: c, w: d, h: u } = e2, p = false, f = false, m = r2.filter((e3) => !e3.guideOnly), h = r2.filter((e3) => e3.guideOnly);
    if (t2.left) {
      let e3 = l, t3 = i(e3, m, "vertical");
      if (t3) {
        let r3 = t3.position - e3;
        l = t3.position, d -= r3, p = true, o.push({ position: t3.position, direction: "vertical" });
      }
    }
    if (t2.right) {
      let e3 = i(l + d, m, "vertical");
      e3 && (d = e3.position - l, p = true, o.push({ position: e3.position, direction: "vertical" }));
    }
    if (t2.top) {
      let e3 = c, t3 = i(e3, m, "horizontal");
      if (t3) {
        let r3 = t3.position - e3;
        c = t3.position, u -= r3, f = true, o.push({ position: t3.position, direction: "horizontal" });
      }
    }
    if (t2.bottom) {
      let e3 = i(c + u, m, "horizontal");
      e3 && (u = e3.position - c, f = true, o.push({ position: e3.position, direction: "horizontal" }));
    }
    if ((t2.left || t2.right) && !p) {
      let e3 = a(d, s, "width");
      e3 && (t2.left && (l = l + d - e3.size), d = e3.size, n.push({ axis: "width", size: e3.size }));
    }
    if ((t2.top || t2.bottom) && !f) {
      let e3 = a(u, s, "height");
      e3 && (t2.top && (c = c + u - e3.size), u = e3.size, n.push({ axis: "height", size: e3.size }));
    }
    if (h.length > 0) {
      if ((t2.left || t2.right) && !p) {
        let e3 = i(t2.left ? l : l + d, h, "vertical", 2);
        e3 && o.push({ position: e3.position, direction: "vertical", guideOnly: true });
      }
      if ((t2.top || t2.bottom) && !f) {
        let e3 = i(t2.top ? c : c + u, h, "horizontal", 2);
        e3 && o.push({ position: e3.position, direction: "horizontal", guideOnly: true });
      }
    }
    return { bounds: { x: l, y: c, w: d, h: u }, activeGuides: o, sizeMatches: n };
  }, "T", 0, i, "k", 0, a]);
}, 772435, (e) => {
  "use strict";
  e.i(795399), e.s([]);
}, 131526, (e) => {
  "use strict";
  var t = e.i(878410), r = e.i(761657), i = e.i(714521);
  let a = (e2, r2) => {
    let { size: a2, mobileSize: s2 } = (0, i.A)(e2);
    if (e2 && (0, i.k)(e2)) {
      let e3 = (r2.config.headingFontSize ?? 1) / (r2.config.fontSize ?? 1), t2 = a2 * e3, i2 = s2 ? s2 * e3 : void 0;
      return { fontSize: i2 ? [`${i2}em`, `${t2}em`] : `${t2}em`, "@media print": { fontSize: `${t2}em` }, lineHeight: "var(--line-height-heading)" };
    }
    return { fontSize: s2 ? [`${s2}em`, `${a2}em`] : `${a2}em`, "@media print": { fontSize: `${a2}em` }, lineHeight: `var(--canvas-body-lh, ${(0, t.y)("var(--line-height-body)")})` };
  }, s = (e2, t2) => ({ [t2]: e2.fontSize, "@media print": { [t2]: e2["@media print"].fontSize } });
  e.s(["f", 0, a, "q", 0, (e2) => {
    let i2 = { ".gml-paragraph-wrapper": { "--paragraph-line-height": (0, t.y)("var(--line-height-body)") }, ".gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper": { "--list-line-height": (0, t.y)("var(--line-height-body)") }, ".gml-heading-wrapper": { "h1.heading": s(a("h1", e2), "--heading-font-size"), "h2.heading": s(a("h2", e2), "--heading-font-size"), "h3.heading": s(a("h3", e2), "--heading-font-size"), "h4.heading": s(a("h4", e2), "--heading-font-size") }, ".gml-title-wrapper": { ".title": s(a("title", e2), "--title-font-size"), '.title[data-size="md"]': s(a("title", e2), "--title-font-size"), '.title[data-size="lg"]': s(a("titleLg", e2), "--title-font-size"), '.title[data-size="xl"]': s(a("titleXl", e2), "--title-font-size") } };
    return Object.entries((0, r.u)()).forEach(([t2, r2]) => {
      let o = a(t2, e2);
      "subheading" === r2.role ? i2[`[data-role="${r2.role}"]`] = s(o, "--subheading-font-size") : r2.role || (i2["body" === r2.type ? `[data-font-size="${t2}"]:not(:where(.gml-paragraph, .gml-bullet, .gml-numbered, .gml-todo))` : `[data-font-size="${t2}"]`] = { ...o });
    }), i2;
  }]);
}, 192511, 810983, 122488, 389278, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(613616), i = e.i(168489), a = e.i(572383);
  e.i(477893);
  var s = e.i(249920), o = e.i(395478), n = e.i(754851), l = e.i(772177), c = e.i(131526);
  let d = { borderRadius: "0.125em", px: ".05em", mx: "-.05em", boxDecorationBreak: "clone" }, u = { default: { "mark.highlight": { color: "black", "--link-color": "black", backgroundColor: "var(--highlight-color)", ...d } } };
  e.s(["M", 0, u, "t", 0, d], 810983);
  let p = "var(--list-marker-text-color, var(--body-color))", f = { default: { ".block-numbered": { "li::before": { color: p } }, ".block-bullet": { "li::marker": { color: p } }, '[data-text-color="accent"]': { "--list-marker-text-color": "var(--accent-color-readable, var(--accent-color))" }, '[data-text-color="muted"]': { "--list-marker-text-color": "var(--body-color-muted, var(--body-color))" } } };
  e.s(["f", 0, f], 122488);
  let m = (e2) => {
    let t2, r2;
    return { "[data-shape=image]": { ".tl-inner-div": {} }, img: { '&[src^="blob:"]': { animation: "loading-pulse-animation 1.5s infinite" } }, ...{ text: { fill: "var(--body-color)" }, "[data-shape-type=geo]": { path: { ...n.b, fill: "var(--shape-bg-color-override, var(--shape-bg-image-svg) var(--shape-bg-color))", vectorEffect: "none", strokeWidth: "var(--stroke-width)" }, "&.tl-shape-background": { strokeWidth: 0 }, ".textbox": { padding: "12px" } }, "[data-shape-type=arrow]": { "g, path": { stroke: "var(--shape-border-color-override, var(--shape-border-color))", strokeWidth: "var(--stroke-width)" }, ".tl-arrow-label": { color: "var(--shape-border-color-override, var(--body-color)) !important" }, text: { fill: "var(--shape-border-color-override, var(--body-color))" } }, "[data-shape-type=line]": { path: { stroke: "var(--shape-border-color-override, var(--shape-border-color))", strokeWidth: "var(--stroke-width)" } }, "[data-shape-type=image]": { "[data-image-upload-status]": { ".tl-image-container": { backgroundImage: "var(--temp-url)", objectFit: "cover", backgroundSize: "cover" } } }, ...{ "div.textbox": { display: "flex", flexDirection: "column", alignItems: "var(--horizontal-align)", justifyContent: "var(--vertical-align)", textAlign: "var(--text-align)", "--flex-align": "var(--horizontal-align)", height: "100%", ...(0, l.h)(e2), fontSize: `${(e2.config.fontSize ?? 1) * 20}px`, color: "var(--body-color)", ".ProseMirror": { padding: "8px", ...(t2 = e2, { lineHeight: 1.4, letterSpacing: "var(--letter-spacing-body)", ".block": { my: "1rem" }, "> .first-block": { mt: "0rem" }, "> .last-block": { mb: "0rem" }, h1: (0, c.f)("h1", t2), h2: (0, c.f)("h2", t2), h3: (0, c.f)("h3", t2), h4: (0, c.f)("h4", t2), ...u.default, ...f.default, ...(0, c.q)(t2), ".block-heading": { mt: "1rem", mb: "1rem", "&.first-block": { mt: "0rem" }, "&.last-block": { mb: "0rem" } }, "a.link": { color: "var(--text-color, var(--link-color))", cursor: "pointer", fontWeight: "bold", textDecoration: "underline", "&:hover": { color: "var(--text-color, var(--link-color))" }, "&:active": { color: "var(--text-color, var(--link-color))" } }, code: { backgroundColor: "var(--accent-color-background-muted)", color: "var(--body-color)", ...d } }) } }, foreignObject: { overflow: "visible", "*": { wordWrap: "normal", whiteSpace: "pre-wrap" }, "[data-autosize].textbox": { "> .text": { width: "max-content" } }, "p.paragraph:empty::after": { content: '" "', whiteSpace: "pre", visibility: "hidden" }, ".textbox > .text": { padding: "8px", width: "100%", alignItems: "var(--flex-align)", display: "block", ...(r2 = e2, { lineHeight: 1.4, "> *": { my: "1rem", "&:first-child": { mt: "0rem" }, "&:last-child": { mb: "0rem" } }, h1: (0, c.f)("h1", r2), h2: (0, c.f)("h2", r2), h3: (0, c.f)("h3", r2), h4: (0, c.f)("h4", r2), "h1, h2, h3, h4": { mt: "1rem", mb: "1rem", width: "100% !important" } }), ".themed-heading": { position: "static" } } } } } };
  };
  e.s(["e", 0, m, "B", 0, (e2, t2) => (t2 && "none" === e2 && (e2 = "sm"), { none: 0, sm: 2, md: 4, lg: 6 }[e2])], 389278);
  let h = (0, i.default)(async () => (await e.A(535723)).Tldraw, { loadableGenerated: { modules: [172953] }, ssr: false });
  e.s(["f", 0, (e2) => {
    let { theme: i2 = o.f } = e2, n2 = (0, a.h)(i2), l2 = m(i2), c2 = (0, s.f)(i2), d2 = { fill: c2.shapeFill, strokeWidth: c2.shapeBorder };
    return (0, t.jsx)(r.f, { sx: { ...n2, "--tl-font-draw": "var(--body-font)", fontFamily: "var(--body-font)", fontWeight: "var(--body-font-weight)", ...l2, "--tl-text-outline": "transparent", "--color-background": "var(--card-color)" }, position: "relative", h: "100%", w: "100%", className: "highlight-mask", children: (0, t.jsx)(h, { ...e2, defaultStyles: d2 }) });
  }], 192511);
}, 292632, (e) => {
  "use strict";
  var t = e.i(476116), r = e.i(191788);
  class i {
    observedElements = /* @__PURE__ */ new Map();
    nextTickCallbacks = /* @__PURE__ */ new Map();
    frameId = null;
    observer = null;
    constructor() {
      "u" > typeof ResizeObserver && (this.observer = new ResizeObserver((e2) => this.handleResize(e2)));
    }
    observe(e2, t2) {
      this.observer ? (this.observer.observe(e2), this.observedElements.set(e2, t2)) : t2(s);
    }
    unobserve(e2) {
      this.observer && (this.observer.unobserve(e2), this.observedElements.delete(e2), this.nextTickCallbacks.delete(e2));
    }
    handleResize(e2) {
      let t2 = false;
      for (let r2 of e2) {
        let e3 = this.observedElements.get(r2.target);
        e3 && (t2 = true, this.nextTickCallbacks.set(r2.target, () => {
          e3(r2.contentRect);
        }));
      }
      t2 && this.queueProcess();
    }
    queueProcess() {
      this.frameId && (cancelAnimationFrame(this.frameId), this.frameId = null), this.frameId = requestAnimationFrame(() => {
        for (let e2 of this.nextTickCallbacks.values()) e2();
        this.frameId = null;
      });
    }
  }
  let a = (0, t.default)(() => new i()), s = { width: 1, height: 1, top: 0, left: 0, fontSize: 0 };
  e.s(["Q", 0, function(e2) {
    let t2 = (0, r.useRef)(null), [{ height: i2, width: o }, n] = (0, r.useState)(s);
    return (0, r.useEffect)(() => {
      let e3 = t2.current;
      return e3 && a().observe(e3, n), () => {
        e3 && a().unobserve(e3);
      };
    }, [e2]), { ref: t2, width: o, height: i2 };
  }, "U", 0, function(e2) {
    let t2 = (0, r.useRef)(null), [{ height: i2, width: o, top: n, left: l, fontSize: c }, d] = (0, r.useState)(s);
    return (0, r.useEffect)(() => {
      let e3 = t2.current;
      return e3 && a().observe(e3, (t3) => {
        d({ width: t3.width, height: t3.height, top: e3.offsetTop, left: e3.offsetLeft, fontSize: parseFloat(window.getComputedStyle(e3).fontSize) ?? 16 });
      }), () => {
        e3 && a().unobserve(e3);
      };
    }, [e2]), { ref: t2, width: o, height: i2, top: n, left: l, fontSize: c };
  }]);
}, 906959, (e) => {
  "use strict";
  var t = e.i(429623);
  e.s(["f", () => t.h]);
}, 886273, (e) => {
  "use strict";
  var t = e.i(429623);
  e.s(["f", () => t.i]);
}, 393642, (e) => {
  "use strict";
  var t = e.i(481669);
  e.s(["f", () => t.Z]);
}, 807384, (e) => {
  "use strict";
  var t = e.i(481669);
  e.s(["f", () => t.e]);
}, 357424, (e) => {
  "use strict";
  var t = e.i(481669);
  e.s(["f", () => t.n]);
}, 5916, (e) => {
  "use strict";
  var t = e.i(583833);
  e.s(["f", () => t.Rt]);
}, 417313, (e) => {
  "use strict";
  var t = e.i(583833);
  e.s(["f", () => t.r]);
}, 304977, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.KNOWN_BAD_HOSTNAMES = r.KNOWN_GOOD_HOSTNAMES = r.KNOWN_GOOD_TLDS = r.TRUSTED_WORKSPACE_IDS = r.GAMMA_WORKSPACE_ID_PRODUCTION = r.GAMMA_WORKSPACE_ID_STAGING = r.isTrustedTLD = r.removeWWWPrefix = void 0, r.removeWWWPrefix = (e2) => e2.replace(/^www\./, ""), r.isTrustedTLD = (e2) => r.KNOWN_GOOD_TLDS.some((t2) => e2 === t2 || e2.endsWith(`.${t2}`)), r.GAMMA_WORKSPACE_ID_STAGING = "QWjS6fBfpt", r.GAMMA_WORKSPACE_ID_PRODUCTION = "zc87vhr30n8uf3n", r.TRUSTED_WORKSPACE_IDS = ["acme", r.GAMMA_WORKSPACE_ID_STAGING, r.GAMMA_WORKSPACE_ID_PRODUCTION], r.KNOWN_GOOD_TLDS = ["gamma.app", "gamma.site", "gammastaging.site", "wikipedia.org"], r.KNOWN_GOOD_HOSTNAMES = ["gamma.app", "gamma.site", "cdn.gamma.app", "staging.gamma.app", "cdn-staging.gamma.app", "careers.gamma.app", "design.gamma.site", "orzo.gamma.site", "www.markdownguide.org", "www.youtube.com", "www.linkedin.com", "www.instagram.com", "twitter.com", "x.com", "www.tiktok.com", "help.gamma.app", "gamma.new", "join.slack.com", "www.google.com", "www.facebook.com", "groups.google.com", "en.wikipedia.org", "replit.com", "www.bea.gov", "doi.org", "es.wikipedia.org", "app.stotles.com", "docs.google.com", "www.figma.com", "www.ncbi.nlm.nih.gov", "github.com", "youtu.be", "tr.wikipedia.org", "uk.wikipedia.org", "ru.wikipedia.org", "ro.wikipedia.org", "pt.wikipedia.org", "example.com", "zh.wikipedia.org", "www.sciencedirect.com", "fr.wikipedia.org", "colab.research.google.com", "player.fm", "m.facebook.com", "www.britannica.com", "www.amazon.com", "www.podcasts.com", "ko.wikipedia.org", "www.example.com", "vi.wikipedia.org", "www.notion.so", "chat.openai.com", "calendly.com", "www.bing.com", "pubmed.ncbi.nlm.nih.gov", "open.spotify.com", "de.wikipedia.org", "id.wikipedia.org", "www.researchgate.net", "techcrunch.com", "www.cnn.com", "pl.wikipedia.org", "api.whatsapp.com", "youtube.com", "hbr.org", "podcasters.spotify.com", "ar.wikipedia.org", "th.wikipedia.org", "dictionary.cambridge.org", "www.kaggle.com", "es.surveymonkey.com", "www.canva.com", "www.forbes.com", "lookerstudio.google.com", "unsplash.com", "www.cdc.gov", "az.wikipedia.org", "it.wikipedia.org", "www.investopedia.com", "www.pinterest.com", "music.amazon.com", "kk.wikipedia.org", "scholar.google.com", "www.nature.com", "www.producthunt.com", "creativecommons.org", "www.masterclass.com", "fa.wikipedia.org", "www.bbc.com", "www.nytimes.com", "en.m.wikipedia.org", "sr.wikipedia.org", "uz.wikipedia.org", "ieeexplore.ieee.org", "play.google.com", "es.m.wikipedia.org", "cloud.google.com", "www.imdb.com", "www.mckinsey.com", "aws.amazon.com", "www.microsoft.com", "chrome.google.com", "www.businessinsider.com", "bing.com", "www.porsche.com", "www.apple.com"].map(r.removeWWWPrefix), r.KNOWN_BAD_HOSTNAMES = ["trixmovie.com", "luna-3d.com", "luna-3d.com:443", "kiladkoerm.com", "movie.geoflix.me", "wtach.club", "movstream.fun", "novelastv.me", "xzc.one", "srv1.iyxwfree.my.id", "followme.tribe.so", "xzc.icu", "marcolinks.click", "multilibb.cc", "exl-trk.com", "uk.ebookarea.xyz", "wemovietv.com", "123moviesdb.com", "www.realpdfdumps.com", "pede.4tv.live", "voxmovie.com", "stream.evmovies.com", "dmovie.fun", "pdfhost.io", "megavids.online", "www.pdfdumpspro.com", "gomovie.stream", "dmovie.fun:443", "go123.stream", "ca.ebookarea.xyz", "movie4you.online", "www.123movieslink.com", "moviedaily.site", "maxstream.site", "ftmovies.xyz", "moviescreen.biz", "moviesfox.site", "morthenfile.web.app"].map(r.removeWWWPrefix);
}, 921495, (e, t, r) => {
  "use strict";
  var i = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, i2) {
    void 0 === i2 && (i2 = r2);
    var a2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!a2 || ("get" in a2 ? !t2.__esModule : a2.writable || a2.configurable)) && (a2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, i2, a2);
  } : function(e2, t2, r2, i2) {
    void 0 === i2 && (i2 = r2), e2[i2] = t2[r2];
  }), a = e.e && e.e.__exportStar || function(e2, t2) {
    for (var r2 in e2) "default" === r2 || Object.prototype.hasOwnProperty.call(t2, r2) || i(t2, e2, r2);
  };
  Object.defineProperty(r, "__esModule", { value: true }), a(e.r(304977), r), a(e.r(131010), r);
}, 131010, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.sanitizeNavigationUrl = r.sanitizeRedirectUrl = void 0;
  let i = /[\u0000-\u001f\u007f]/, a = (e2) => e2.startsWith("/") && !e2.startsWith("//");
  r.sanitizeRedirectUrl = (e2) => {
    if (!("string" != typeof e2 || !e2 || ((e3) => {
      if (e3.includes("\\")) return true;
      try {
        if (decodeURIComponent(e3).includes("\\")) return true;
      } catch (e4) {
        return true;
      }
      return false;
    })(e2)) && !i.test(e2)) {
      if (a(e2)) return e2;
      try {
        let { protocol: t2, hostname: r2 } = new URL(e2);
        if ("https:" !== t2 && ("http:" !== t2 || "localhost" !== r2)) return;
        if ("gamma.app" === r2 || r2.endsWith(".gamma.app") || r2.endsWith("-gamma-app.vercel.app") || "localhost" === r2) return e2;
      } catch (e3) {
      }
    }
  }, r.sanitizeNavigationUrl = (e2) => {
    let t2 = (0, r.sanitizeRedirectUrl)(e2);
    if (t2) {
      if (a(t2)) return t2;
      try {
        let { protocol: e3, hostname: r2 } = new URL(t2);
        if ("https:" === e3 || "http:" === e3 && "localhost" === r2) return t2;
      } catch (e3) {
      }
    }
  };
}, 915161, (e, t, r) => {
  "use strict";
  var i, a;
  Object.defineProperty(r, "__esModule", { value: true }), r.AccountAccessErrorCode = void 0, (a = i || (r.AccountAccessErrorCode = i = {})).INVALID_SIGNUP_CODE = "invalid_signup_code", a.INVALID_RESET_CODE = "invalid_reset_code", a.SIGNUP_ERROR = "signup_error", a.ACCOUNT_PROTECTED = "account_protected";
}, 263765, (e, t, r) => {
  "use strict";
  var i, a, s, o;
  Object.defineProperty(r, "__esModule", { value: true }), r.PasswordErrorCode = r.validatePassword = r.PASSWORD_MAX_LENGTH = r.PasswordValidationError = void 0, (s = i || (r.PasswordValidationError = i = {})).TOO_SHORT = "password_too_short", s.NO_UPPERCASE = "password_no_uppercase", s.NO_LOWERCASE = "password_no_lowercase", s.NO_NUMBER = "password_no_number", s.NO_SYMBOL = "password_no_symbol", s.TOO_LONG = "password_too_long", s.LEADING_OR_TRAILING_WHITESPACE = "password_leading_or_trailing_whitespace", r.PASSWORD_MAX_LENGTH = 256;
  let n = /^\s|\s$/;
  r.validatePassword = (e2) => {
    let t2 = [];
    return e2.length < 8 && t2.push(i.TOO_SHORT), e2.length > r.PASSWORD_MAX_LENGTH && t2.push(i.TOO_LONG), n.test(e2) && t2.push(i.LEADING_OR_TRAILING_WHITESPACE), e2.match(/[A-Z]/) || t2.push(i.NO_UPPERCASE), e2.match(/[a-z]/) || t2.push(i.NO_LOWERCASE), e2.match(/[0-9]/) || t2.push(i.NO_NUMBER), e2.match(/[\^$*.[\]{}()?"!@#%&/\\,><':;|_~`=+-]/) || t2.push(i.NO_SYMBOL), t2;
  }, (o = a || (r.PasswordErrorCode = a = {})).INCORRECT_PASSWORD_ENTERED = "incorrect_password_entered", o.PASSWORD_CHANGE_ERROR = "password_change_error";
}, 210738, (e, t, r) => {
  "use strict";
  var i, a, s, o, n, l;
  Object.defineProperty(r, "__esModule", { value: true }), r.SSOPhase = r.SSOErrorCode = r.SSOStatus = void 0, (o = i || (r.SSOStatus = i = {})).SSO_ENABLED = "sso_enabled", o.SSO_NOT_FOUND = "sso_not_found", o.SSO_ERROR = "sso_error", o.SSO_PROVIDER_ERROR = "sso_provider_error", o.SSO_UNVERIFIED_DOMAIN = "sso_unverified_domain", o.SSO_JIT_DISABLED_SCIM_ACTIVE = "sso_jit_disabled_scim_active", o.SSO_NO_WORKSPACE = "sso_no_workspace", o.SSO_WORKSPACE_ARCHIVED = "sso_workspace_archived", o.SSO_WORKSPACE_PENDING_DELETION = "sso_workspace_pending_deletion", o.SSO_WORKSPACE_DISABLED = "sso_workspace_disabled", o.SSO_PORTAL_ERROR = "sso_portal_error", o.SSO_SCIM_PORTAL_ERROR = "sso_scim_portal_error", o.AUDIT_LOG_ERROR = "audit_log_error", (n = a || (r.SSOErrorCode = a = {})).SSO_REQUIRED = "sso_required", n.SSO_REQUIRED_REDIRECT = "sso_required_redirect", n.SSO_REQUIRED_FOR_JOIN = "sso_required_for_join", n.SSO_REQUIRED__WORKSPACE_CAPTURE = "sso_required__workspace_capture", (l = s || (r.SSOPhase = s = {})).SSO_NOT_STARTED = "NOT_STARTED", l.SSO_PENDING_VERIFICATION = "PENDING_VERIFICATION", l.SSO_ACTIVE = "ACTIVE";
}, 25897, (e, t, r) => {
  "use strict";
  var i = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, i2) {
    void 0 === i2 && (i2 = r2);
    var a2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!a2 || ("get" in a2 ? !t2.__esModule : a2.writable || a2.configurable)) && (a2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, i2, a2);
  } : function(e2, t2, r2, i2) {
    void 0 === i2 && (i2 = r2), e2[i2] = t2[r2];
  }), a = e.e && e.e.__exportStar || function(e2, t2) {
    for (var r2 in e2) "default" === r2 || Object.prototype.hasOwnProperty.call(t2, r2) || i(t2, e2, r2);
  };
  Object.defineProperty(r, "__esModule", { value: true }), a(e.r(449068), r);
}, 449068, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.STYLE_CATEGORY_MAP = r.ALL_STYLE_KEYS = r.STYLE_REFERENCE_ENTRIES = r.STYLE_CATEGORIES = void 0, r.isValidStyleReferenceKey = function(e2) {
    return e2 in r.STYLE_CATEGORY_MAP;
  }, r.renderStyleReferenceCatalog = function() {
    var e2;
    let t2 = /* @__PURE__ */ new Map();
    for (let { key: i2, category: a } of r.STYLE_REFERENCE_ENTRIES) {
      let r2 = null != (e2 = t2.get(a)) ? e2 : [];
      r2.push(i2), t2.set(a, r2);
    }
    let i = [];
    for (let e3 of r.STYLE_CATEGORIES) {
      let r2 = t2.get(e3);
      r2 && 0 !== r2.length && i.push(`- ${e3}: ${r2.join(", ")}`);
    }
    return i.join("\n");
  }, r.STYLE_CATEGORIES = ["Scenic", "Realistic", "Minimal", "Playful", "Bold", "Abstract"], r.STYLE_REFERENCE_ENTRIES = [{ key: "narrative_illustration", category: "Scenic" }, { key: "classic_illustration", category: "Scenic" }, { key: "flat-corporate", category: "Minimal" }, { key: "technical_line", category: "Minimal" }, { key: "modern_editorial", category: "Scenic" }, { key: "magazine_editorial_cutout", category: "Bold" }, { key: "digital_collage", category: "Bold" }, { key: "isometric", category: "Playful" }, { key: "gouache_paint", category: "Playful" }, { key: "painterly-collage", category: "Playful" }, { key: "spot_color_line_drawing", category: "Minimal" }, { key: "doodle", category: "Playful" }, { key: "bold_poster_design", category: "Bold" }, { key: "continuous_line_art", category: "Minimal" }, { key: "watercolor_neat", category: "Playful" }, { key: "cutout_collage", category: "Bold" }, { key: "bauhaus_photomontage", category: "Bold" }, { key: "paper_cutout", category: "Playful" }, { key: "felt_craft_illustration", category: "Playful" }, { key: "foam_board_models", category: "Playful" }, { key: "neon_glow", category: "Bold" }, { key: "classic_photo", category: "Realistic" }, { key: "cinematic_photo", category: "Realistic" }, { key: "lifestyle_photo", category: "Realistic" }, { key: "editorial_photo", category: "Realistic" }, { key: "still_life_photo", category: "Realistic" }, { key: "abstract_waves", category: "Abstract" }, { key: "abstract_liquid_glass", category: "Abstract" }, { key: "abstract_mesh", category: "Abstract" }, { key: "abstract_paint_swirl", category: "Abstract" }], r.ALL_STYLE_KEYS = r.STYLE_REFERENCE_ENTRIES.map((e2) => e2.key), r.STYLE_CATEGORY_MAP = Object.fromEntries(r.STYLE_REFERENCE_ENTRIES.map((e2) => [e2.key, e2.category]));
}, 99981, (e, t, r) => {
  "use strict";
  var i, a;
  Object.defineProperty(r, "__esModule", { value: true }), r.WorkspaceErrorCode = void 0, (a = i || (r.WorkspaceErrorCode = i = {})).OTHER_WORKSPACE_MEMBER = "other_workspace_member", a.PAID_WORKSPACE_JOIN_LINK_BLOCKED = "paid_workspace_join_link_blocked";
}]);
