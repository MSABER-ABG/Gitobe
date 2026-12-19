;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "cfe5f837-aaaf-23c3-d009-c2782bbe2536");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 227909, (e) => {
  "use strict";
  var t = e.i(391398);
  let i = (0, e.i(275561).f)({ viewBox: "0 0 14 14", path: (0, t.jsx)("g", { fill: "currentColor", children: (0, t.jsx)("polygon", { points: "5.5 11.9993304 14 3.49933039 12.5 2 5.5 8.99933039 1.5 4.9968652 0 6.49933039" }) }) });
  e.s(["f", 0, i]);
}, 514791, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(470645), a = e.i(724836), r = e.i(191788), s = e.i(216912), o = e.i(358003);
  let n = (0, s.f)(function(e2, s2) {
    let { ratio: n2 = 4 / 3, children: l, className: c, ...d } = e2, m = r.Children.only(l), u = (0, i.f)("chakra-aspect-ratio", c);
    return (0, t.jsx)(o.f.div, { ref: s2, position: "relative", className: u, _before: { height: 0, content: '""', display: "block", paddingBottom: (0, a.b)(n2, (e3) => `${1 / e3 * 100}%`) }, __css: { "& > *:not(style)": { overflow: "hidden", position: "absolute", top: "0", right: "0", bottom: "0", left: "0", display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }, "& > img, & > video": { objectFit: "cover" } }, ...d, children: m });
  });
  n.displayName = "AspectRatio", e.s(["f", 0, n]);
}, 81167, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(470645), a = e.i(965837), r = e.i(358003), s = e.i(216912);
  let o = { left: { marginEnd: "-1px", borderEndRadius: 0, borderEndColor: "transparent" }, right: { marginStart: "-1px", borderStartRadius: 0, borderStartColor: "transparent" } }, n = (0, r.f)("div", { baseStyle: { flex: "0 0 auto", width: "auto", display: "flex", alignItems: "center", whiteSpace: "nowrap" } }), l = (0, s.f)(function(e2, i2) {
    let { placement: r2 = "left", ...s2 } = e2, l2 = o[r2] ?? {}, c2 = (0, a.r)();
    return (0, t.jsx)(n, { ref: i2, ...s2, __css: { ...c2.addon, ...l2 } });
  });
  l.displayName = "InputAddon";
  let c = (0, s.f)(function(e2, a2) {
    return (0, t.jsx)(l, { ref: a2, placement: "left", ...e2, className: (0, i.f)("chakra-input__left-addon", e2.className) });
  });
  c.displayName = "InputLeftAddon", c.id = "InputLeftAddon";
  let d = (0, s.f)(function(e2, a2) {
    return (0, t.jsx)(l, { ref: a2, placement: "right", ...e2, className: (0, i.f)("chakra-input__right-addon", e2.className) });
  });
  d.displayName = "InputRightAddon", d.id = "InputRightAddon", e.s(["u", 0, c, "i", 0, d]);
}, 264333, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(470645), a = e.i(216912), r = e.i(358003);
  let s = (0, a.f)(function(e2, a2) {
    let { isExternal: s2, target: o2, rel: n, className: l, ...c } = e2;
    return (0, t.jsx)(r.f.a, { ...c, ref: a2, className: (0, i.f)("chakra-linkbox__overlay", l), rel: s2 ? "noopener noreferrer" : n, target: s2 ? "_blank" : o2, __css: { position: "static", "&::before": { content: "''", cursor: "inherit", display: "block", position: "absolute", top: 0, left: 0, zIndex: 0, width: "100%", height: "100%" } } });
  }), o = (0, a.f)(function(e2, a2) {
    let { className: s2, ...o2 } = e2;
    return (0, t.jsx)(r.f.div, { ref: a2, position: "relative", ...o2, className: (0, i.f)("chakra-linkbox", s2), __css: { "a[href]:not(.chakra-linkbox__overlay), abbr[title]": { position: "relative", zIndex: 1 } } });
  });
  e.s(["c", 0, o, "X", 0, s]);
}, 879913, (e) => {
  "use strict";
  var t = e.i(243521);
  e.s(["f", 0, function(e2) {
    let [i] = (0, t.f)("(prefers-reduced-motion: reduce)", e2);
    return i;
  }]);
}, 963912, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(66657), a = e.i(173899), r = e.i(470645), s = e.i(778268), o = e.i(216912), n = e.i(244180), l = e.i(358003);
  let c = ["h", "minH", "height", "minHeight"], d = (0, o.f)((e2, o2) => {
    let d2 = (0, n.y)("Textarea", e2), { className: m, rows: u, ...p } = (0, i.f)(e2), g = (0, s.R)(p), f = u ? (0, a.f)(d2, c) : d2;
    return (0, t.jsx)(l.f.textarea, { ref: o2, rows: u, ...g, className: (0, r.f)("chakra-textarea", m), __css: f });
  });
  d.displayName = "Textarea", e.s(["f", 0, d]);
}, 630619, (e) => {
  "use strict";
  var t = e.i(691567), i = e.i(191788), a = e.i(979021);
  function r() {
    return (r = Object.assign.bind()).apply(this, arguments);
  }
  var s = [], o = { width: 0, height: 0, top: 0, left: 0 }, n = ["className", "children", "debounceTime", "ignoreDimensions", "initialSize", "parentSizeStyles", "enableDebounceLeadingCall", "resizeObserverPolyfill"], l = ["parentRef", "resize"];
  function c() {
    return (c = Object.assign.bind()).apply(this, arguments);
  }
  function d(e2, t2) {
    if (null == e2) return {};
    var i2, a2, r2 = {}, s2 = Object.keys(e2);
    for (a2 = 0; a2 < s2.length; a2++) i2 = s2[a2], t2.indexOf(i2) >= 0 || (r2[i2] = e2[i2]);
    return r2;
  }
  var m = { width: "100%", height: "100%" };
  function u(e2) {
    var t2, u2, p, g, f, h, b, v, _, x, y, w, k, j, O, S, E = e2.className, C = e2.children, q = e2.debounceTime, R = e2.ignoreDimensions, I = e2.initialSize, A = e2.parentSizeStyles, T = e2.enableDebounceLeadingCall, L = e2.resizeObserverPolyfill, D = d(e2, n), P = (p = void 0 === (u2 = (t2 = { initialSize: I, debounceTime: q, ignoreDimensions: R, enableDebounceLeadingCall: void 0 === T || T, resizeObserverPolyfill: L }).initialSize) ? o : u2, f = void 0 === (g = t2.debounceTime) ? 300 : g, b = void 0 === (h = t2.ignoreDimensions) ? s : h, _ = void 0 === (v = t2.enableDebounceLeadingCall) || v, x = t2.resizeObserverPolyfill, y = (0, i.useRef)(null), w = (0, i.useRef)(0), j = (k = (0, i.useState)(r({}, o, p)))[0], O = k[1], S = (0, i.useMemo)(function() {
      var e3 = Array.isArray(b) ? b : [b];
      return (0, a.default)(function(t3) {
        O(function(i2) {
          return Object.keys(i2).filter(function(e4) {
            return i2[e4] !== t3[e4];
          }).every(function(t4) {
            return e3.includes(t4);
          }) ? i2 : t3;
        });
      }, f, { leading: _ });
    }, [f, _, b]), (0, i.useEffect)(function() {
      var e3 = new (x || window.ResizeObserver)(function(e4) {
        e4.forEach(function(e5) {
          var t3, i2 = null != (t3 = null == e5 ? void 0 : e5.contentRect) ? t3 : {}, a2 = i2.left, r2 = i2.top, s2 = i2.width, o2 = i2.height;
          w.current = window.requestAnimationFrame(function() {
            S({ width: s2, height: o2, top: r2, left: a2 });
          });
        });
      });
      return y.current && e3.observe(y.current), function() {
        window.cancelAnimationFrame(w.current), e3.disconnect(), S.cancel();
      };
    }, [S, x]), r({ parentRef: y, resize: S }, j)), $ = P.parentRef, N = P.resize, z = d(P, l);
    return i.default.createElement("div", c({ style: void 0 === A ? m : A, ref: $, className: E }, D), C(c({}, z, { ref: $.current, resize: N })));
  }
  u.propTypes = { className: t.default.string, children: t.default.func.isRequired }, e.s(["f", 0, u], 630619);
}, 104450, (e) => {
  "use strict";
  class t extends Error {
    constructor(e2, t2) {
      super(e2), this.name = "ParseError", this.type = t2.type, this.field = t2.field, this.value = t2.value, this.line = t2.line;
    }
  }
  function i(e2) {
  }
  e.s(["W", 0, t, "k", 0, function(e2) {
    if ("function" == typeof e2) throw TypeError("`callbacks` must be an object, got a function instead. Did you mean `{onEvent: fn}`?");
    let { onEvent: a = i, onError: r = i, onRetry: s = i, onComment: o } = e2, n = "", l = true, c, d = "", m = "";
    function u(e3) {
      if ("" === e3) return void (d.length > 0 && a({ id: c, event: m || void 0, data: d.endsWith(`
`) ? d.slice(0, -1) : d }), c = void 0, d = "", m = "");
      if (e3.startsWith(":")) {
        o && o(e3.slice(e3.startsWith(": ") ? 2 : 1));
        return;
      }
      let t2 = e3.indexOf(":");
      if (-1 !== t2) {
        let i2 = e3.slice(0, t2), a2 = " " === e3[t2 + 1] ? 2 : 1;
        p(i2, e3.slice(t2 + a2), e3);
        return;
      }
      p(e3, "", e3);
    }
    function p(e3, i2, a2) {
      switch (e3) {
        case "event":
          m = i2;
          break;
        case "data":
          d = `${d}${i2}
`;
          break;
        case "id":
          c = i2.includes("\0") ? void 0 : i2;
          break;
        case "retry":
          /^\d+$/.test(i2) ? s(parseInt(i2, 10)) : r(new t(`Invalid \`retry\` value: "${i2}"`, { type: "invalid-retry", value: i2, line: a2 }));
          break;
        default:
          r(new t(`Unknown field "${e3.length > 20 ? `${e3.slice(0, 20)}\u2026` : e3}"`, { type: "unknown-field", field: e3, value: i2, line: a2 }));
      }
    }
    return { feed: function(e3) {
      let t2 = l ? e3.replace(/^\xEF\xBB\xBF/, "") : e3, [i2, a2] = (function(e4) {
        let t3 = [], i3 = "", a3 = 0;
        for (; a3 < e4.length; ) {
          let r2 = e4.indexOf("\r", a3), s2 = e4.indexOf(`
`, a3), o2 = -1;
          if (-1 !== r2 && -1 !== s2 ? o2 = Math.min(r2, s2) : -1 !== r2 ? o2 = r2 === e4.length - 1 ? -1 : r2 : -1 !== s2 && (o2 = s2), -1 === o2) {
            i3 = e4.slice(a3);
            break;
          }
          {
            let i4 = e4.slice(a3, o2);
            t3.push(i4), "\r" === e4[(a3 = o2 + 1) - 1] && e4[a3] === `
` && a3++;
          }
        }
        return [t3, i3];
      })(`${n}${t2}`);
      for (let e4 of i2) u(e4);
      n = a2, l = false;
    }, reset: function(e3 = {}) {
      n && e3.consume && u(n), l = true, c = void 0, d = "", m = "", n = "";
    } };
  }]);
}, 38960, (e) => {
  "use strict";
  e.s(["default", 0, function(e2) {
    let t = e2.regex, i = t.concat(/[\p{L}_]/u, t.optional(/[\p{L}0-9_.-]*:/u), /[\p{L}0-9_.-]*/u), a = { className: "symbol", begin: /&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/ }, r = { begin: /\s/, contains: [{ className: "keyword", begin: /#?[a-z_][a-z1-9_-]+/, illegal: /\n/ }] }, s = e2.inherit(r, { begin: /\(/, end: /\)/ }), o = e2.inherit(e2.APOS_STRING_MODE, { className: "string" }), n = e2.inherit(e2.QUOTE_STRING_MODE, { className: "string" }), l = { endsWithParent: true, illegal: /</, relevance: 0, contains: [{ className: "attr", begin: /[\p{L}0-9._:-]+/u, relevance: 0 }, { begin: /=\s*/, relevance: 0, contains: [{ className: "string", endsParent: true, variants: [{ begin: /"/, end: /"/, contains: [a] }, { begin: /'/, end: /'/, contains: [a] }, { begin: /[^\s"'=<>`]+/ }] }] }] };
    return { name: "HTML, XML", aliases: ["html", "xhtml", "rss", "atom", "xjb", "xsd", "xsl", "plist", "wsf", "svg"], case_insensitive: true, unicodeRegex: true, contains: [{ className: "meta", begin: /<![a-z]/, end: />/, relevance: 10, contains: [r, n, o, s, { begin: /\[/, end: /\]/, contains: [{ className: "meta", begin: /<![a-z]/, end: />/, contains: [r, s, n, o] }] }] }, e2.COMMENT(/<!--/, /-->/, { relevance: 10 }), { begin: /<!\[CDATA\[/, end: /\]\]>/, relevance: 10 }, a, { className: "meta", end: /\?>/, variants: [{ begin: /<\?xml/, relevance: 10, contains: [n] }, { begin: /<\?[a-z][a-z0-9]+/ }] }, { className: "tag", begin: /<style(?=\s|>)/, end: />/, keywords: { name: "style" }, contains: [l], starts: { end: /<\/style>/, returnEnd: true, subLanguage: ["css", "xml"] } }, { className: "tag", begin: /<script(?=\s|>)/, end: />/, keywords: { name: "script" }, contains: [l], starts: { end: /<\/script>/, returnEnd: true, subLanguage: ["javascript", "handlebars", "xml"] } }, { className: "tag", begin: /<>|<\/>/ }, { className: "tag", begin: t.concat(/</, t.lookahead(t.concat(i, t.either(/\/>/, />/, /\s/)))), end: /\/?>/, contains: [{ className: "name", begin: i, relevance: 0, starts: l }] }, { className: "tag", begin: t.concat(/<\//, t.lookahead(t.concat(i, />/))), contains: [{ className: "name", begin: i, relevance: 0 }, { begin: />/, relevance: 0, endsParent: true }] }] };
  }]);
}, 262634, (e, t, i) => {
  t.exports = function(e2, t2, i2) {
    return e2 == e2 && (void 0 !== i2 && (e2 = e2 <= i2 ? e2 : i2), void 0 !== t2 && (e2 = e2 >= t2 ? e2 : t2)), e2;
  };
}, 413829, (e, t, i) => {
  var a = e.r(262634), r = e.r(292921);
  t.exports = function(e2, t2, i2) {
    return void 0 === i2 && (i2 = t2, t2 = void 0), void 0 !== i2 && (i2 = (i2 = r(i2)) == i2 ? i2 : 0), void 0 !== t2 && (t2 = (t2 = r(t2)) == t2 ? t2 : 0), a(r(e2), t2, i2);
  };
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
}, 299775, (e) => {
  "use strict";
  function t(e2, t2) {
    let i2;
    try {
      i2 = e2();
    } catch (e3) {
      return;
    }
    return { getItem: (e3) => {
      var a;
      let r = (e4) => null === e4 ? null : JSON.parse(e4, null == t2 ? void 0 : t2.reviver), s = null != (a = i2.getItem(e3)) ? a : null;
      return s instanceof Promise ? s.then(r) : r(s);
    }, setItem: (e3, a) => i2.setItem(e3, JSON.stringify(a, null == t2 ? void 0 : t2.replacer)), removeItem: (e3) => i2.removeItem(e3) };
  }
  let i = (e2) => (t2) => {
    try {
      let a = e2(t2);
      if (a instanceof Promise) return a;
      return { then: (e3) => i(e3)(a), catch(e3) {
        return this;
      } };
    } catch (e3) {
      return { then(e4) {
        return this;
      }, catch: (t3) => i(t3)(e3) };
    }
  };
  e.s(["j", 0, t, "V", 0, (e2, a) => (r, s, o) => {
    let n, l = { storage: t(() => localStorage), partialize: (e3) => e3, version: 0, merge: (e3, t2) => ({ ...t2, ...e3 }), ...a }, c = false, d = 0, m = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), p = l.storage;
    if (!p) return e2((...e3) => {
      console.warn(`[zustand persist middleware] Unable to update item '${l.name}', the given storage is currently unavailable.`), r(...e3);
    }, s, o);
    let g = () => {
      let e3 = l.partialize({ ...s() });
      return p.setItem(l.name, { state: e3, version: l.version });
    }, f = o.setState;
    o.setState = (e3, t2) => (f(e3, t2), g());
    let h = e2((...e3) => (r(...e3), g()), s, o);
    o.getInitialState = () => h;
    let b = () => {
      var e3, t2;
      if (!p) return;
      let a2 = ++d;
      c = false, m.forEach((e4) => {
        var t3;
        return e4(null != (t3 = s()) ? t3 : h);
      });
      let o2 = (null == (t2 = l.onRehydrateStorage) ? void 0 : t2.call(l, null != (e3 = s()) ? e3 : h)) || void 0;
      return i(p.getItem.bind(p))(l.name).then((e4) => {
        if (e4) if ("number" != typeof e4.version || e4.version === l.version) return [false, e4.state];
        else {
          if (l.migrate) {
            let t3 = l.migrate(e4.state, e4.version);
            return t3 instanceof Promise ? t3.then((e5) => [true, e5]) : [true, t3];
          }
          console.error("State loaded from storage couldn't be migrated since no migrate function was provided");
        }
        return [false, void 0];
      }).then((e4) => {
        var t3;
        if (a2 !== d) return;
        let [i2, o3] = e4;
        if (r(n = l.merge(o3, null != (t3 = s()) ? t3 : h), true), i2) return g();
      }).then(() => {
        a2 === d && (null == o2 || o2(n, void 0), n = s(), c = true, u.forEach((e4) => e4(n)));
      }).catch((e4) => {
        a2 === d && (null == o2 || o2(void 0, e4));
      });
    };
    return o.persist = { setOptions: (e3) => {
      l = { ...l, ...e3 }, e3.storage && (p = e3.storage);
    }, clearStorage: () => {
      null == p || p.removeItem(l.name);
    }, getOptions: () => l, rehydrate: () => b(), hasHydrated: () => c, onHydrate: (e3) => (m.add(e3), () => {
      m.delete(e3);
    }), onFinishHydration: (e3) => (u.add(e3), () => {
      u.delete(e3);
    }) }, l.skipHydration || b(), n || h;
  }]);
}, 623056, (e) => {
  e.q("/_next/static/immutable/media/Stars-2.428if8_5uz9hr.svg");
}, 334759, (e) => {
  e.q("/_next/static/immutable/media/Image-card.1-xtq2qlkr0eo.svg");
}, 963613, (e) => {
  e.q("/_next/static/immutable/media/Title-with-2-Column-Image-Left.2as1b9c5sbhzx.svg");
}, 412569, (e) => {
  e.q("/_next/static/immutable/media/Title-with-3-boxes.1zbrqsbt_t0_f.svg");
}, 494829, (e) => {
  e.q("/_next/static/immutable/media/Title-with-3-images.3kns3eirsd4cs.svg");
}, 725312, (e) => {
  e.q("/_next/static/immutable/media/Title-with-Bullets.18b9rkvmpw97c.svg");
}, 82618, (e) => {
  e.q("/_next/static/immutable/media/Title-with-text.2rln4lg-hl9g-.svg");
}, 387767, (e) => {
  e.q("/_next/static/immutable/media/transparent-background.2temh79w5vkvw.png");
}, 58124, 682917, 227929, 865594, 232278, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), a = e.i(402818), r = e.i(555145), s = e.i(721455), o = e.i(285042), n = e.i(704273), l = e.i(887527), c = e.i(935020), d = e.i(892194), m = e.i(524473), u = e.i(575084), p = e.i(541075), g = e.i(191788), f = e.i(325059);
  let h = { x: -1e3, y: -1e3 };
  function b(e2) {
    return "items" in e2;
  }
  function v(e2) {
    return "check" in e2;
  }
  function _(e2) {
    return "label" in e2;
  }
  function x(e2) {
    return "divider" in e2;
  }
  e.s(["f", 0, h], 682917);
  let y = 500;
  var w = e.i(979021);
  let k = ({ element: e2, position: t2, offset: i2 = { x: 0, y: 0 }, isRtl: a2 = false }) => {
    let [r2, s2] = (0, g.useState)({ width: window.innerWidth, height: window.innerHeight }), [o2, n2] = (0, g.useState)({ x: t2.x, y: t2.y });
    (0, g.useLayoutEffect)(() => {
      n2({ x: t2.x, y: t2.y });
    }, [t2.x, t2.y]);
    let l2 = (0, g.useCallback)((e3) => {
      let { width: s3, height: l3 } = r2;
      if (t2.x < 0 || t2.y < 0) return;
      let c2 = { x: 0, y: 0 };
      a2 ? (c2.x = -((e3.offsetWidth + i2.x) * 1), t2.x + c2.x <= 0 && (c2.x = 0)) : e3.offsetWidth + t2.x > s3 && (c2.x = -((e3.offsetWidth + i2.x) * 1));
      let d2 = t2.y + e3.offsetHeight, m2 = d2 > l3 - 8, u2 = t2.y - 8 >= e3.offsetHeight + i2.y;
      m2 && u2 ? c2.y = -((e3.offsetHeight + i2.y) * 1) : m2 && (c2.y = -Math.min(d2 - l3 + 8, t2.y - 8));
      let p2 = { x: Math.max(t2.x + c2.x, 8), y: t2.y + c2.y };
      (p2.x !== o2.x || p2.y !== o2.y) && n2(p2);
    }, [r2, t2.x, t2.y, a2, o2.x, o2.y, i2.x, i2.y]);
    return (0, g.useEffect)(() => {
      let e3 = (0, w.default)(() => {
        s2({ width: window.innerWidth, height: window.innerHeight });
      }, 150);
      return window.addEventListener("resize", e3), () => {
        window.removeEventListener("resize", e3);
      };
    }, []), (0, g.useEffect)(() => {
      e2 && l2(e2);
    }, [l2, e2]), { calculatePosition: l2, position: o2 };
  };
  e.s(["f", 0, k], 227929);
  let j = ({ isOpen: e2, onClose: c2, menuItems: u2, position: h2, parentOffset: y2 = { x: 0, y: 0 }, id: w2, activeElement: j2, size: S2 = "medium", inEditorContext: C, ref: q }) => {
    let R = (0, f.i)(), I = (0, g.useRef)(null), A = (0, d.W)("gray.300", "gray.600"), T = (0, d.W)("gray.500", "gray.400"), L = (0, d.W)("gray.50", "elevation.3"), { position: D, calculatePosition: P } = k({ element: I.current, position: h2, offset: y2, isRtl: R }), $ = () => {
      let e3 = I.current?.parentNode || null;
      "function" == typeof q ? q(e3) : q && (q.current = e3);
    };
    (0, g.useEffect)(() => {
      q && $();
    }, [q]);
    let N = u2.map((e3) => x(e3) ? "divider" : e3.key).join(",");
    (0, g.useEffect)(() => {
      I.current && P(I.current);
    }, [N, h2]);
    let z = (0, g.useMemo)(() => u2.filter((e3) => _(e3)), [u2]), M = !!z.find((e3) => v(e3)), W = !!z.find((e3) => e3.icon);
    return (0, t.jsx)(s.k, { isOpen: e2, onClose: c2, closeOnBlur: false, closeOnSelect: true, children: (0, t.jsx)(n.f, { "data-menu-id": w2, motionProps: { variants: { enter: { opacity: 1, scale: 1, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } }, exit: { opacity: 0, scale: 0.8, transition: { duration: 0.1, ease: "easeOut" } } } }, ...C ? { "data-in-editor-focus": true } : {}, zIndex: "tooltip", maxHeight: "90vh", overflowY: "auto", rootProps: { style: { top: D.y, left: D.x } }, ref: (e3) => {
      I.current = e3, $(), e3 && P(e3);
    }, fontSize: "xs" === S2 ? "xs" : "small" === S2 ? "sm" : "large" === S2 ? "lg" : "md", children: u2.map((e3, s2) => x(e3) ? (0, t.jsx)(a.f, { color: A, my: "xs" === S2 || "small" === S2 ? 1 : "large" === S2 ? 3 : 2 }, `divider-${s2}`) : "title" in e3 ? (0, t.jsx)(l.f, { color: T, ps: 3, children: e3.title }, e3.key) : "element" in e3 ? (0, t.jsx)(i.f, { children: e3.element(c2) }, e3.key) : (0, t.jsx)(o.f, { py: "xs" === S2 || "small" === S2 ? 1 : "large" === S2 ? 3 : 2, cursor: "pointer", icon: (0, t.jsx)(O, { item: e3, menuHasIcons: W, menuHasChecked: M }), background: (_(e3) ? e3.background : void 0) || (j2 === e3.key ? L : void 0), closeOnSelect: !b(e3), onClick: b(e3) ? void 0 : e3.onClick, isDisabled: e3.disabled, color: e3.color, "data-menu-item-key": e3.key, children: (0, t.jsxs)(r.f, { width: "100%", pointerEvents: "none", children: [(0, t.jsx)(i.f, { flexGrow: 2, children: e3.label }), e3.rightIcon && (0, t.jsx)(i.f, { flexGrow: 0, ps: 2, children: (0, t.jsx)(E, { icon: e3.rightIcon }) }), b(e3) && (0, t.jsx)(i.f, { flexGrow: 0, ps: 2, children: (0, t.jsx)(p.f, { icon: R ? m.i4 : m.Vl }) })] }) }, e3.key)) }) });
  }, O = ({ item: e2, menuHasIcons: i2, menuHasChecked: a2 }) => (0, t.jsx)(r.f, { justifyContent: "center", children: (0, t.jsxs)(t.Fragment, { children: [a2 && (0, t.jsx)(S, { item: e2 }), i2 && (0, t.jsx)(E, { icon: e2.icon })] }) }), S = ({ item: e2 }) => v(e2) && e2.check ? "multiple" === e2.check ? (0, t.jsx)(p.f, { icon: u.qw, width: "1em" }) : (0, t.jsx)(p.f, { icon: u.Le, width: "1em" }) : (0, t.jsx)(i.f, { width: "1em" }), E = ({ icon: e2 }) => e2 ? "icon" in e2 ? (0, t.jsx)(p.f, { icon: e2, width: "1em" }) : e2 : (0, t.jsx)(i.f, { width: "1em" });
  e.s(["f", 0, ({ onClose: e2, isOpen: i2, menuItems: a2, position: r2, size: s2 = "medium", inEditorContext: o2 }) => {
    let { setMenuRef: n2, openMenus: l2, getMenuItems: d2 } = (({ menuItems: e3, position: t2, isOpen: i3, onClose: a3 }) => {
      let r3, s3, o3, n3 = (0, g.useRef)(null), l3 = (0, g.useRef)(/* @__PURE__ */ new Map()), [c2, d3] = (0, g.useState)([]), { itemsIndex: m2, itemsHash: u2, getItemFromKey: p2 } = (r3 = /* @__PURE__ */ new Map(), (s3 = (e4, t3 = []) => {
        e4.forEach((e5, i4) => {
          if (!_(e5)) return;
          let a4 = e5.key;
          if (r3.has(a4)) throw console.log(r3.get(a4)), Error(`duplicated key=${a4}`);
          let o4 = [...t3, i4];
          r3.set(a4, o4), b(e5) && s3(e5.items, o4);
        });
      })(e3), o3 = [...r3.entries()].map(([e4, t3]) => `${e4}:${t3.join("|")}`).join(","), { itemsIndex: r3, itemsHash: o3, getItemFromKey: (e4, t3) => ((e5, t4) => {
        let i4 = null;
        for (let a4 of e5) {
          if (!(i4 = t4[a4])) throw console.log(e5, a4), Error("item not found");
          t4 = b(i4) ? i4.items : [];
        }
        if (!i4) throw console.log(e5), Error("item not found");
        return i4;
      })(r3.get(e4) || [], t3) }), f2 = (0, g.useCallback)((t3) => {
        let i4 = t3.target;
        if (!(i4 instanceof HTMLElement)) return;
        let a4 = i4?.closest("[data-menu-item-key]"), r4 = i4?.closest("[data-menu-id]");
        if (!(r4 instanceof HTMLElement) || !(a4 instanceof HTMLElement)) return;
        let s4 = r4?.getAttribute("data-menu-id") || "", o4 = a4?.getAttribute("data-menu-item-key") || "";
        if (!s4 || !o4) return;
        let u3 = l3.current.get(s4);
        if (!u3) return;
        let { trigger: g2, hideTimer: f3 } = u3, h2 = `${s4}:${o4}`, v2 = m2.get(o4)?.length, _2 = l3.current.get(v2 && c2[v2]?.key || "") ?? {}, { element: x2, key: w2, hideTimer: k2 } = _2 ?? {}, j2 = (e4 = y) => {
          _2.hideTimer = setTimeout(() => {
            d3((e5) => {
              let t4 = e5.splice(0, v2);
              return e5.forEach(({ key: e6 }) => {
                let t5 = l3.current.get(e6);
                t5 && (t5.hideTimer && clearTimeout(t5.hideTimer), l3.current.delete(e6));
              }), t4;
            });
          }, e4);
        };
        if (f3 && (clearTimeout(f3), u3.hideTimer = void 0), o4 === w2) {
          u3.trigger = { x: t3.clientX, y: t3.clientY }, k2 && (clearTimeout(k2), _2.hideTimer = void 0);
          return;
        }
        if (x2 && g2 && (function({ el: e4, initial: t4, currentCoords: i5 }) {
          if (!e4 || e4.offsetTop < 0 || e4.offsetLeft < 0 || e4.offsetLeft < t4.x && i5.x > t4.x || e4.offsetLeft > t4.x && i5.x < t4.x) return false;
          let a5 = { x: 0 };
          e4.offsetLeft < t4.x && (a5.x += e4.offsetWidth);
          let r5 = (({ initial: e5, top: t5, bottom: i6 }) => {
            let a6 = Math.abs(t5.x - e5.x), r6 = Math.abs(t5.y - e5.y), s6 = Math.abs(i6.y - e5.y);
            return 0 === a6 ? { alpha: 0, beta: 0 } : { alpha: Math.atan(r6 / a6), beta: Math.atan(s6 / a6) };
          })({ initial: t4, top: { y: e4.offsetTop, x: e4.offsetLeft + a5.x }, bottom: { y: e4.offsetTop + e4.offsetHeight, x: e4.offsetLeft + a5.x } }), s5 = Math.atan(Math.abs(t4.y - i5.y) / Math.abs(i5.x - t4.x));
          return i5.y < t4.y ? s5 < r5.alpha : s5 < r5.beta;
        })({ el: x2, initial: g2, currentCoords: { x: t3.clientX, y: t3.clientY } })) {
          k2 || j2();
          return;
        }
        if (n3.current === h2) return;
        if (n3.current = h2, !b(p2(o4, e3))) {
          v2 && c2[v2] && j2(0);
          return;
        }
        f3 && (clearTimeout(f3), u3.hideTimer = void 0);
        let O2 = c2.find(({ key: e4 }) => e4 === s4);
        if (!O2) return void console.error("menu not found", { openMenus: { ...c2 }, menuKey: s4 });
        let S2 = O2.position, E2 = r4?.scrollTop ?? 0, C = { x: (u3.element?.offsetLeft ?? S2.x) + (u3.element?.offsetWidth || 0), y: a4.offsetTop - E2 + (u3.element?.offsetTop ?? S2.y) };
        u3.trigger = { x: t3.clientX, y: t3.clientY }, d3((e4) => {
          let t4 = e4.slice(0, v2);
          return t4.push({ key: o4, position: C, offset: { x: u3.element?.offsetWidth || a4.offsetWidth, y: -1 * a4.offsetHeight } }), l3.current.has(o4) || l3.current.set(o4, {}), l3.current.get(o4).key = o4, t4;
        });
      }, [c2, u2]);
      return (0, g.useEffect)(() => (window.addEventListener("mousemove", f2), () => {
        window.removeEventListener("mousemove", f2);
      }), [f2]), (0, g.useEffect)(() => {
        false === i3 ? (d3([]), l3.current = /* @__PURE__ */ new Map()) : d3([{ key: "_root", position: t2, offset: { x: 0, y: 0 } }]);
        let e4 = (e5) => {
          !i3 || e5.target?.closest("[data-menu-id]") || a3();
        };
        return window.addEventListener("mousedown", e4), () => {
          window.removeEventListener("mousedown", e4);
        };
      }, [i3, a3]), (0, g.useEffect)(() => {
        d3((e4) => (e4.length && (e4[0].position = { x: t2.x, y: t2.y }), e4));
      }, [t2.x, t2.y]), { setMenuRef: (e4) => (t3) => {
        l3.current.has(e4) || l3.current.set(e4, {}), l3.current.get(e4).element = t3;
      }, openMenus: c2, getMenuItems: function(t3) {
        if ("_root" === t3) return e3;
        let i4 = p2(t3, e3);
        return b(i4) ? i4.items : [];
      } };
    })({ isOpen: i2, onClose: e2, menuItems: a2, position: r2 });
    return (0, t.jsx)(c.f, { appendToParentPortal: false, children: [...l2, null].map((i3, a3) => null === i3 ? (0, t.jsx)(j, { id: "placeholder", menuItems: [], position: h, isOpen: false, onClose: e2, size: s2, inEditorContext: o2 }, `menu-${a3}`) : (0, t.jsx)(j, { id: i3.key, activeElement: l2[a3 + 1]?.key ?? void 0, menuItems: d2(i3.key), position: i3.position, parentOffset: i3.offset, isOpen: true, onClose: e2, ref: n2(i3.key), size: s2, inEditorContext: o2 }, `menu-${a3}`)) });
  }], 865594), e.s(["G", 0, () => {
    let [e2, t2] = (0, g.useState)(h), [i2, a2] = (0, g.useState)(false);
    return { onContextMenu: (e3) => {
      e3.stopPropagation(), e3.preventDefault(), t2({ x: e3.clientX, y: e3.clientY }), a2(true);
    }, menuProps: { isOpen: i2, position: e2, onClose: () => {
      a2(false), t2(h);
    } } };
  }, "F", 0, (e2) => {
    let [t2, i2] = (0, g.useState)(false), [a2, r2] = (0, g.useState)(h);
    return { onContextMenu: (a3) => {
      if (a3.stopPropagation(), a3.preventDefault(), e2.current) {
        let t3 = e2.current.getBoundingClientRect();
        r2({ x: t3.left, y: t3.bottom });
      }
      i2(!t2);
    }, menuProps: { isOpen: t2, position: a2, onClose: () => {
      i2(false), r2(h);
    } } };
  }], 232278), e.s([], 58124);
}, 816270, (e) => {
  e.q("/_next/static/immutable/media/balloon.04_1268ilod2e.png");
}, 159004, (e) => {
  e.q("/_next/static/immutable/media/cloud.0x-uelhs_l3vr.png");
}, 818185, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(613616), a = e.i(818315), r = e.i(191788);
  let s = (e2, t2) => Math.abs(e2 - t2) / t2 > 0.15;
  e.s(["$", 0, ({ src: e2, fallbackSrc: o, alt: n = "", tileAspectRatio: l, pagePeek: c = false, onLoad: d, onError: m, loading: u }) => {
    let [p, g] = (0, r.useState)(false), [f, h] = (0, r.useState)(false), [b, v] = (0, r.useState)(false);
    return (0, t.jsxs)(i.f, { position: "relative", w: "100%", h: "100%", align: "center", justify: "center", overflow: "hidden", children: [p && (0, t.jsx)(a.f, { src: e2, fallbackSrc: o, alt: "", loading: u, position: "absolute", inset: 0, objectFit: "cover", w: "100%", h: "100%", filter: "blur(24px) brightness(80%)", transform: "scale(2)", "aria-hidden": true }), (0, t.jsx)(a.f, { src: e2, fallbackSrc: o, alt: n, loading: u, onLoad: (t2) => {
      d?.(t2);
      let { naturalWidth: i2, naturalHeight: a2, src: r2 } = t2.currentTarget;
      if (!i2 || !a2 || r2 !== e2) return;
      let o2 = i2 / a2;
      h(o2 > 1), v(o2 > l), g(s(o2, l));
    }, onError: m, ...p && c ? { position: "absolute", top: "7%", insetStart: `calc((100% - ${f ? "70%" : "45%"}) / 2)`, w: f ? "70%" : "45%", h: "auto", maxH: "none", borderRadius: "sm" } : p ? { objectFit: "contain", position: "relative", w: "100%", h: "100%" } : { objectFit: "cover", position: "relative", flexShrink: 0, ...b ? { w: "auto", h: "100%", minW: "100%", maxW: "none" } : { w: "100%", h: "auto", minH: "100%" } } })] });
  }, "X", 0, s]);
}, 527799, 127050, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(555145), a = e.i(887527), r = e.i(892194), s = e.i(707065), o = e.i(530521), n = e.i(191788);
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
`, c = ({ variant: e2 = "gradient", color: i2, isAnimated: a2 = true }) => {
    let s2 = (0, n.useId)(), c2 = (0, o.s)("colors", i2 || "blue.900"), d2 = (() => {
      switch (e2) {
        case "currentColor":
          return "currentColor";
        case "solid":
          return c2;
        default:
          return `url(#sparkle-gradient-${s2})`;
      }
    })(), m = (0, r.W)("var(--chakra-colors-blue-400)", "var(--chakra-colors-blue-300)"), u = (0, r.W)("var(--chakra-colors-blue-700)", "var(--chakra-colors-blue-500)");
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)("style", { children: l }), (0, t.jsxs)("svg", { width: 24, height: 24, viewBox: "-1 -1 26 26", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: ["gradient" === e2 && (0, t.jsx)("defs", { children: (0, t.jsxs)("linearGradient", { id: `sparkle-gradient-${s2}`, x1: "0%", y1: "0%", x2: "20", y2: "20", gradientUnits: "userSpaceOnUse", gradientTransform: "translate(0,0)", children: [(0, t.jsx)("stop", { offset: "0%", stopColor: m }), (0, t.jsx)("stop", { offset: "50%", stopColor: u }), (0, t.jsx)("stop", { offset: "100%", stopColor: m }), a2 && (0, t.jsx)("animateTransform", { attributeName: "gradientTransform", type: "translate", values: "-36 0; 36 0;", dur: "3s", repeatCount: "indefinite" })] }) }), (0, t.jsx)("path", { d: "M23.7371 14.4666C23.5971 14.6386 23.3914 14.738 23.1691 14.738C19.8643 14.738 17.185 17.4354 17.185 20.7521C17.185 20.9862 17.0862 21.1934 16.9154 21.3343C16.7837 21.442 16.6191 21.5 16.4503 21.5C16.4009 21.5 16.3516 21.4959 16.3001 21.4855C15.9626 21.4171 15.7177 21.1084 15.7177 20.7521C15.7177 17.4354 13.0385 14.738 9.7439 14.738C9.51137 14.738 9.30559 14.6386 9.16566 14.4666C9.02573 14.2947 8.97016 14.0689 9.01544 13.8493C9.08334 13.5095 9.38996 13.263 9.7439 13.263C13.0385 13.263 15.7177 10.5657 15.7177 7.2489C15.7177 7.00444 15.8289 6.78277 16.0161 6.64397C16.2055 6.50309 16.4462 6.46373 16.6767 6.53417C16.9751 6.62739 17.185 6.9195 17.185 7.2489C17.185 10.5657 19.8643 13.263 23.1588 13.263C23.5128 13.263 23.8194 13.5095 23.8873 13.8493C23.9305 14.0689 23.877 14.2947 23.7371 14.4666Z", fill: d2, style: { animation: a2 ? "sparkle-large 2s ease-in-out infinite" : "none", transformOrigin: "16.5px 14px" } }), (0, t.jsx)("path", { d: "M8.73882 9.18912C8.77194 9.35249 8.73054 9.52214 8.62706 9.6499V9.6478C8.52357 9.77766 8.36834 9.85096 8.20483 9.85096C6.46004 9.85096 5.04434 11.2836 5.04434 13.0429C5.04434 13.2167 4.96983 13.3717 4.84358 13.4764C4.7463 13.556 4.62418 13.6 4.5 13.6C4.46481 13.6 4.42756 13.5979 4.3903 13.5895C4.1378 13.5372 3.95566 13.3089 3.95566 13.0429C3.95566 11.2836 2.53996 9.85096 0.80138 9.85096C0.629592 9.85096 0.476431 9.77766 0.372945 9.6499C0.269458 9.52004 0.228063 9.35249 0.261179 9.18912C0.312922 8.9336 0.538524 8.74929 0.80138 8.74929C2.53996 8.74929 3.95566 7.3167 3.95566 5.55737C3.95566 5.37515 4.03845 5.20969 4.17712 5.10707C4.31786 5.00235 4.49586 4.97302 4.66558 5.02538C4.88911 5.0945 5.04434 5.31442 5.04434 5.55737C5.04434 7.3167 6.46004 8.74929 8.19862 8.74929C8.46148 8.74929 8.68708 8.9336 8.73882 9.18912Z", fill: d2, style: { animation: a2 ? "sparkle-small 2s ease-in-out infinite" : "none", transformOrigin: "4.5px 9.2px" } }), (0, t.jsx)("path", { d: "M13.1 4.10001C13.1 4.92721 12.4299 5.60001 11.6 5.60001C10.7728 5.60001 10.1 4.92721 10.1 4.10001C10.1 3.2728 10.7728 2.60001 11.6 2.60001C12.4272 2.60001 13.1 3.2728 13.1 4.10001Z", fill: d2, style: { animation: a2 ? "sparkle-dot-top 2s ease-in-out infinite" : "none", transformOrigin: "11.6px 4.1px" } }), (0, t.jsx)("path", { d: "M5.84998 19.1C5.84998 18.2728 6.52001 17.6 7.34998 17.6C8.17718 17.6 8.84998 18.2728 8.84998 19.1C8.84998 19.9272 8.17718 20.6 7.34998 20.6C6.52277 20.6 5.84998 19.9272 5.84998 19.1Z", fill: d2, style: { animation: a2 ? "sparkle-dot-bottom 2s ease-in-out infinite" : "none", transformOrigin: "7.35px 19.1px" } })] })] });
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
    let n2 = (0, r.W)("linear(to-r, blue.400 0%, blue.700 50%, blue.400 100%)", "linear(to-r, blue.300 0%, blue.500 50%, blue.300 100%)"), l2 = (0, t.jsx)(a.f, { ...o2, fontSize: o2.fontSize || "sm", fontWeight: "semibold", backgroundClip: "text", bgGradient: n2, backgroundSize: "200% 100%", animation: `${d} 3s linear infinite`, children: s2 });
    return e2 ? (0, t.jsxs)(i.f, { justify: "center", align: "center", children: [(0, t.jsx)(c, {}), l2] }) : l2;
  }], 527799);
}, 120022, (e) => {
  e.q("/_next/static/immutable/media/placeholderBackground.0_-1l0izqyvh8.svg");
}, 372966, (e) => {
  "use strict";
  let t = { src: e.i(120022).default, width: 600, height: 315, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, t]);
}, 457387, (e) => {
  e.q("/_next/static/immutable/media/placeholderBackgroundDark.2-ixt8uv_s63c.svg");
}, 945155, 754772, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), a = e.i(969641), r = e.i(555145), s = e.i(676828), o = e.i(775493), n = e.i(704077), l = e.i(112010), c = e.i(588183), d = e.i(75495), m = e.i(751827), u = e.i(918228), p = e.i(887527);
  e.i(828525);
  var g = e.i(661e3), f = e.i(358280), h = e.i(191788), b = e.i(82050), v = e.i(103104), _ = e.i(418755);
  e.i(734710);
  var x = e.i(468738), y = e.i(78387), w = e.i(335884), k = e.i(335799), j = e.i(970346), O = e.i(344233), S = e.i(575329), E = e.i(292750), C = e.i(189225), q = e.i(963912), R = e.i(406112), I = e.i(620020), A = e.i(575084), T = e.i(541075), L = e.i(896620), D = e.i(876533), P = e.i(408122), $ = e.i(727961), N = e.i(976154), z = e.i(792565), M = e.i(907839);
  let W = { [N.J.DeceptiveOrMisleading]: { title: (0, t.jsx)(f.O, { id: "Y5QK1F" }) }, [N.J.Explicit]: { title: (0, t.jsx)(f.O, { id: "Zeb01n" }) }, [N.J.Other]: { title: (0, t.jsx)(f.O, { id: "_IX_7x" }) }, [N.J.Spam]: { title: (0, t.jsx)(f.O, { id: "Y5QK1F" }) }, [N.J.Inappropriate]: { title: (0, t.jsx)(f.O, { id: "Zeb01n" }) } }, U = [N.J.DeceptiveOrMisleading, N.J.Explicit, N.J.Other], B = ({ docId: e2, buttonType: i2, onSubmitReport: r2, buttonProps: s2 }) => {
    let [o2] = (0, z.j)(M.f.abuseReports, []), [n2, l2] = (0, h.useState)(o2.includes(e2 || "")), { isOpen: c2, onOpen: d2, onClose: m2 } = (0, R.f)({ id: "report-page-modal" }), u2 = (0, h.useCallback)(() => {
      l2(true), m2(), r2?.();
    }, [m2, r2]);
    return n2 || !e2 ? null : (0, t.jsxs)(t.Fragment, { children: [c2 && (0, t.jsx)(F, { docId: e2, isOpen: true, onClose: m2, onSubmit: u2 }), "iconRight" === i2 ? (0, t.jsx)(L.f, { label: (0, t.jsx)(f.O, { id: "ch68HI" }), children: (0, t.jsx)(O.f, { "aria-label": P.X._({ id: "ch68HI" }), borderInlineStartWidth: "0px", variant: "plain", size: "sm", borderInlineStartRadius: 0, icon: (0, t.jsx)(T.f, { icon: A.OU, size: "sm" }), onClick: d2, ...s2 }) }) : "button" === i2 ? (0, t.jsx)(a.f, { marginX: "auto", colorScheme: "gray", color: "gray.500", size: "sm", variant: "ghost", leftIcon: (0, t.jsx)(T.f, { icon: A.OU }), onClick: d2, children: (0, t.jsx)(f.O, { id: "ch68HI" }) }) : null] });
  }, F = ({ docId: e2, isOpen: i2, onClose: r2, onSubmit: s2 }) => {
    let [g2, b2] = (0, z.j)(M.f.abuseReports, []), [v2, _2] = (0, h.useState)(), [x2] = (0, $.fY)(), [y2, w2] = (0, h.useState)(), O2 = (0, I.f)(), R2 = (0, h.useCallback)(() => {
      v2 && x2({ variables: { input: { docId: e2, reason: v2, description: y2 } } }).then(() => {
        b2([...g2, e2]), O2({ title: (0, t.jsx)(f.O, { id: "7sBcV9" }), description: (0, t.jsx)(f.O, { id: "m02YqD" }), status: "success", duration: 5e3, isClosable: true, position: "top" }), s2();
      });
    }, [v2, x2, e2, y2, b2, g2, O2, s2]);
    return (0, t.jsx)(D.f, { isDark: false, children: (0, t.jsxs)(o.n, { isOpen: i2, onClose: r2, trapFocus: false, children: [(0, t.jsx)(m.f, {}), (0, t.jsxs)(c.f, { children: [(0, t.jsx)(S.f, { children: (0, t.jsx)(f.O, { id: "ch68HI" }) }), (0, t.jsx)(l.f, {}), (0, t.jsx)(n.f, { children: (0, t.jsxs)(u.f, { spacing: 0, children: [(0, t.jsx)(p.f, { mb: 6, children: (0, t.jsx)(f.O, { id: "oNyQYO" }) }), (0, t.jsx)(C.x, { onChange: (e3) => {
      _2(e3);
    }, value: v2, children: (0, t.jsx)(u.f, { children: U.map((e3) => {
      let i3 = W[e3];
      return (0, t.jsx)(E.f, { value: e3, children: i3?.title }, e3);
    }) }) }), (0, t.jsx)(j.f, { in: v2 === N.J.Other, children: (0, t.jsx)(q.f, { onChange: (e3) => {
      w2(e3.target.value);
    }, maxLength: 200, placeholder: P.X._({ id: "1ULmtx" }), mt: 4 }) })] }) }), (0, t.jsx)(d.f, { children: (0, t.jsxs)(k.f, { children: [(0, t.jsx)(a.f, { colorScheme: "gray", onClick: r2, variant: "ghost", children: (0, t.jsx)(f.O, { id: "dEgA5A" }) }), (0, t.jsx)(L.f, { label: (0, t.jsx)(f.O, { id: "h7-4yF" }), placement: "top", isDisabled: !!v2, shouldWrapChildren: true, children: (0, t.jsx)(a.f, { onClick: R2, variant: "hazardous", isDisabled: !v2, children: (0, t.jsx)(f.O, { id: "ovTgfk" }) }) })] }) })] })] }) });
  };
  e.s(["f", 0, B], 754772), e.s(["f", 0, ({ link: e2, confirmFunction: k2, onClose: j2 }) => {
    let O2 = (0, _.g)(b.$), S2 = (0, x.T)(), E2 = (0, h.useRef)(false), C2 = (0, w.T)() ? "gamma.site" : "gamma.app";
    return (0, h.useEffect)(() => {
      E2.current || (E2.current = true, S2?.track(y.o.ABUSE_LINK_INTERCEPT_SHOWN, { docId: O2, link: e2 }));
    }, [S2, O2, e2]), (0, t.jsxs)(o.n, { isOpen: true, trapFocus: false, onClose: () => j2("cancel"), children: [(0, t.jsx)(m.f, {}), (0, t.jsxs)(c.f, { children: [(0, t.jsx)(l.f, {}), (0, t.jsx)(n.f, { alignItems: "center", textAlign: "center", children: (0, t.jsxs)(u.f, { mt: 8, spacing: 4, children: [(0, t.jsx)(i.f, { mx: "auto", children: (0, t.jsx)(g.f, { w: "16" }) }), (0, t.jsx)(s.f, { size: "lg", children: (0, t.jsx)(f.O, { id: "7kvRf4", values: { GAMMA_PROPER_NOUN: v.Wk } }) }), (0, t.jsx)(p.f, { children: (0, t.jsx)(f.O, { id: "wkyxjZ", values: { gammaProperty: C2 }, components: { 0: (0, t.jsx)("code", {}) } }) }), (0, t.jsx)(p.f, { fontSize: "sm", py: 1, borderRadius: "sm", color: "gray.600", fontFamily: "mono", bg: "blackAlpha.100", children: e2 }), (0, t.jsx)(u.f, { spacing: 2, mt: 2, children: (0, t.jsx)(a.f, { variant: "plain", onClick: () => {
      k2(e2), S2?.track(y.o.ABUSE_LINK_INTERCEPT_CONTINUE, { docId: O2, link: e2 }), j2("continue");
    }, children: (0, t.jsx)(f.O, { id: "xGVfLh" }) }) }), (0, t.jsx)(a.f, { onClick: () => {
      S2?.track(y.o.ABUSE_LINK_INTERCEPT_CANCEL, { docId: O2, link: e2 }), j2("cancel");
    }, variant: "solid", children: (0, t.jsx)(f.O, { id: "zx59ra" }) }), (0, t.jsx)(r.f, { pt: 2, flex: 1, children: (0, t.jsx)(B, { docId: O2, buttonType: "button", onSubmitReport: () => j2("report") }) })] }) }), (0, t.jsx)(d.f, {})] })] });
  }], 945155);
}, 479886, (e) => {
  "use strict";
  var t = e.i(921495), i = e.i(367792);
  let a = (e2, i2 = [], a2 = []) => {
    if (!e2 || e2.startsWith("#")) return "unknown";
    try {
      let r2 = new URL(e2), s2 = (0, t.removeWWWPrefix)(r2.hostname);
      if (a2.includes(s2)) return "trusted";
      let o = i2.find((t2) => t2.url === e2);
      if (!o) return "unknown";
      if (3 === o.status) return "untrusted";
      if (2 === o.status) return "unknown";
      if (1 === o.status) return "trusted";
      o.status;
    } catch (t2) {
      console.error("[getLinkTrustLevel] Error checking link", e2, t2);
    }
    return "unknown";
  }, r = "/[untrusted-url]", s = ["javascript:", "data:", "vbscript:"];
  e.s(["B", 0, r, "Q", 0, a, "z", 0, (e2, t2 = [], s2 = []) => {
    if (!e2) return "";
    let o = a(e2, t2, s2);
    return "trusted" === o ? e2 : "untrusted" === o ? `${i.S.FRONTEND_URL}${r}` : `${i.S.FRONTEND_URL}/external-link?url=[${encodeURIComponent(e2)}]`;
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
  var i = e.i(305524);
  let a = /\.(png|jpe?g|gif|webp|svg|avif|bmp)$/i, r = (e2) => /\.(pptx|potx)$/i.test(e2), s = (e2) => /\.pdf$/i.test(e2);
  async function o(e2) {
    try {
      let i2 = await fetch(`${t.S.API_HOST}/harness-sessions/${encodeURIComponent(e2)}/source-files`, { credentials: "include" });
      if (!i2.ok) return [];
      return (await i2.json()).files;
    } catch {
      return [];
    }
  }
  e.s(["F", 0, (e2) => e2.split("/").pop() ?? e2, "a", 0, (e2) => {
    let t2 = e2.lastIndexOf("/");
    return -1 === t2 ? "" : e2.slice(0, t2);
  }, "c", 0, (e2) => /\.html?$/i.test(e2), "i", 0, (e2) => a.test(e2), "J", 0, s, "Z", 0, r], 392182);
  let n = /* @__PURE__ */ new Map(), l = (e2) => r(e2.name) || s(e2.name);
  e.s(["u", 0, o, "w", 0, function(e2) {
    return n.get(e2) ?? [];
  }, "Q", 0, function(e2, a2, r2) {
    r2 && a2.filter(l).forEach((a3) => {
      (0, i.uploadFile)(a3, r2, { onUploadComplete: (t2) => {
        let i2 = n.get(e2) ?? [];
        for (n.delete(e2), n.set(e2, [...i2, { name: a3.name, url: t2.src }]); n.size > 20; ) {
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
  var t = e.i(391398), i = e.i(428683), a = e.i(892194), r = e.i(707065), s = e.i(191788);
  let o = 12 + 2 * Math.PI * 3.5, n = (e2, t2, i2 = false) => {
    let a2 = " a3.5,3.5 0 0 1 7,0 l0,6", r2 = " a3.5,3.5 0 0 0 7,0", s2 = " l0,-6" + a2 + r2;
    return i2 ? `M${t2},${14.5} l0,-9.5${a2}${r2}${s2.repeat(e2 - 1)}` : `M${t2},11${s2.repeat(e2)}`;
  }, l = "linear-gradient(to right, transparent, black 35%)", c = r.q`
  from {
    stroke-dashoffset: ${2 * o};
    transform: translateX(0);
  }
  to {
    stroke-dashoffset: ${o};
    transform: translateX(-${14}px);
  }
`, d = Math.floor(232 / 14), m = 2 + 14 * d + 6, u = Math.ceil(2 / 14), p = d * o + 3.5, g = n(d, 2, true), f = p / o * 0.4, h = r.q`
  from { stroke-dashoffset: ${p}; }
  to { stroke-dashoffset: 0; }
`, b = r.q`
  from { opacity: 0; }
  to { opacity: 0; }
`, v = r.q`
  from { opacity: 1; }
  to { opacity: 1; }
`, _ = "linear-gradient(to right, transparent, black 17.5%, black 100%)", x = r.q`
  from { mask-position: 100% 0; -webkit-mask-position: 100% 0; }
  to { mask-position: 0% 0; -webkit-mask-position: 0% 0; }
`, y = d + 2 + u, w = y * o, k = n(y, 2 - 14 * u), j = ({ id: e2, width: i2, animate: r2, repeat: s2 = false }) => {
    let o2 = (0, a.W)("var(--chakra-colors-blue-400)", "var(--chakra-colors-blue-300)"), n2 = (0, a.W)("var(--chakra-colors-blue-700)", "var(--chakra-colors-blue-500)");
    return (0, t.jsx)("defs", { children: (0, t.jsxs)("linearGradient", { id: e2, x1: "0", y1: "0", x2: i2, y2: "0", gradientUnits: "userSpaceOnUse", spreadMethod: s2 ? "repeat" : void 0, children: [(0, t.jsx)("stop", { offset: "0%", stopColor: o2 }), (0, t.jsx)("stop", { offset: "50%", stopColor: n2 }), (0, t.jsx)("stop", { offset: "100%", stopColor: o2 }), r2 && (0, t.jsx)("animateTransform", { attributeName: "gradientTransform", type: "translate", values: s2 ? `0 0; ${i2} 0` : `${-1.5 * i2} 0; ${1.5 * i2} 0`, dur: "3s", repeatCount: "indefinite" })] }) });
  }, O = 1.9;
  e.s(["s", 0, ({ variant: e2, size: a2 = 12, aspect: d2 = O }) => {
    let [u2] = (0, s.useState)(() => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false), y2 = (0, s.useId)(), S = `url(#squiggle-gradient-${y2})`, E = Math.ceil(a2 * m / 16), C = (0, s.useMemo)(() => {
      let e3, t2, i2;
      return i2 = 2 + Math.ceil(((t2 = (e3 = 16 * d2) - 2) + 3) / 14), { viewW: e3, len: i2 * o, d: n(i2, t2 - (i2 - 2) * 14), gradientW: 2 * e3 };
    }, [d2]), q = (0, s.useMemo)(() => r.q`
      from { width: ${8 * a2 / 16}px; }
      to { width: ${E}px; }
    `, [a2, E]);
    return "window" === e2 ? (0, t.jsxs)(i.f, { as: "svg", "data-squiggle": "window", w: `${a2 * d2}px`, h: `${a2}px`, flex: "none", viewBox: `0 0 ${C.viewW} 16`, sx: { maskImage: l, WebkitMaskImage: l, "& path": { animation: `${c} 0.8s linear infinite` } }, children: [(0, t.jsx)(j, { id: `squiggle-gradient-${y2}`, width: C.gradientW, animate: true }), (0, t.jsx)("mask", { id: `squiggle-snake-${y2}`, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: C.viewW, height: 16, children: (0, t.jsx)("path", { d: C.d, fill: "none", stroke: "#fff", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: `${C.len} ${C.len}`, strokeDashoffset: 2 * o }) }), (0, t.jsx)("rect", { x: "0", y: "0", width: C.viewW, height: 16, fill: S, mask: `url(#squiggle-snake-${y2})` })] }) : (0, t.jsxs)(i.f, { position: "relative", h: `${a2}px`, w: u2 ? `${E}px` : `${8 * a2 / 16}px`, flex: "none", overflow: "hidden", animation: u2 ? void 0 : `${q} ${f}s linear forwards`, children: [!u2 && (0, t.jsxs)(i.f, { as: "svg", "data-squiggle": "grow", position: "absolute", top: 0, insetStart: 0, w: `${E}px`, h: `${a2}px`, viewBox: `0 0 ${m} 16`, opacity: 0, sx: { animation: `${v} ${f}s linear`, "& path": { animation: `${h} ${f}s linear forwards` } }, children: [(0, t.jsx)(j, { id: `squiggle-gradient-${y2}`, width: m, animate: true, repeat: true }), (0, t.jsx)("path", { d: g, fill: "none", stroke: S, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: `${p} ${p}`, strokeDashoffset: p })] }), (0, t.jsxs)(i.f, { as: "svg", "data-squiggle": "grow-slither", position: "absolute", top: 0, insetStart: 0, w: `${E}px`, h: `${a2}px`, viewBox: `0 0 ${m} 16`, sx: { maskImage: _, WebkitMaskImage: _, maskSize: "200% 100%", WebkitMaskSize: "200% 100%", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", ...u2 ? { maskPosition: "0% 0", WebkitMaskPosition: "0% 0", "& path": { animation: `${c} 0.8s linear infinite` } } : { animation: `${b} ${f}s linear, ${x} 0.4s ease ${f}s both`, "& path": { animation: `${c} 0.8s linear ${f}s infinite` } } }, children: [(0, t.jsx)(j, { id: `squiggle-slither-gradient-${y2}`, width: m, animate: true, repeat: true }), (0, t.jsx)("mask", { id: `squiggle-slither-snake-${y2}`, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: m, height: 16, children: (0, t.jsx)("path", { d: k, fill: "none", stroke: "#fff", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: `${w} ${w}`, strokeDashoffset: 2 * o }) }), (0, t.jsx)("rect", { x: "0", y: "0", width: m, height: 16, fill: `url(#squiggle-slither-gradient-${y2})`, mask: `url(#squiggle-slither-snake-${y2})` })] })] });
  }, "o", 0, O, "e", 0, j]);
}, 20189, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), a = e.i(892194), r = e.i(879913), s = e.i(707065), o = e.i(191788), n = e.i(657389);
  let l = 1.4 / 0.75, c = "13.57 13.57", d = [34, 61.15, 88.3, 115.45, 142.6, 169.75], m = (e2) => {
    let t2 = e2.map((e3) => (128 - e3).toFixed(2)), i2 = d.map((e3) => e3.toFixed(2));
    return `M${i2[0]} 128.00 L${i2[0]} ${t2[0]} A${c} 0 0 1 ${i2[1]} ${t2[0]} L${i2[1]} 114.42 A${c} 0 0 0 ${i2[2]} 114.42 L${i2[2]} ${t2[1]} A${c} 0 0 1 ${i2[3]} ${t2[1]} L${i2[3]} 114.42 A${c} 0 0 0 ${i2[4]} 114.42 L${i2[4]} ${t2[2]} A${c} 0 0 1 ${i2[5]} ${t2[2]} L${i2[5]} 128.00`;
  }, u = (0, s.q)(Object.fromEntries(Array.from({ length: 33 }, (e2, t2) => {
    let i2 = t2 / 32;
    return [`${(100 * i2).toFixed(3)}%`, { d: `path('${m([0, 1, 2].map((e3) => 64.3 + 52.13 * Math.sin(2 * Math.PI * (i2 - 0.13 * e3))))}')` }];
  }))), p = m([0, 1, 2].map(() => 64.3));
  e.s(["f", 0, ({ size: e2 = 16, keepGradient: s2 = false }) => {
    let c2 = (0, r.f)(), d2 = (0, a.W)(false, true) && !s2, m2 = `squiggle-amplitude-${(0, o.useId)()}`, g = "number" == typeof e2 ? `${e2}px` : e2;
    return (0, t.jsxs)(i.f, { as: "svg", "aria-hidden": true, "data-squiggle": "wave", flex: "none", h: g, w: `calc(${g} * ${155.4 / 149.6})`, viewBox: "24.2 -11.8 155.4 149.6", sx: { "& path": { animation: `${u} ${l}s linear infinite` }, "@media (prefers-reduced-motion: reduce)": { "& path": { animation: "none" } } }, children: [!d2 && (0, t.jsx)(n.e, { id: m2, width: 155.4, animate: !c2, repeat: true }), (0, t.jsx)("path", { d: p, fill: "none", stroke: d2 ? "var(--chakra-colors-white)" : `url(#${m2})`, strokeWidth: 15.64, strokeLinecap: "round", strokeLinejoin: "round" })] });
  }]);
}, 341010, (e) => {
  "use strict";
  let t = "ai-generate", i = "ai-studio", a = "ai-generate-chat", r = [t, i, a];
  e.s(["t", 0, a, "L", 0, r, "w", 0, i, "$", 0, t, "Q", 0, 400, "r", 0, "mcp"]);
}, 786204, (e) => {
  "use strict";
  let t;
  var i, a, r = e.i(367792), s = e.i(980349), o = e.i(948408);
  let n = null, l = null;
  var c = ((i = {}).LOGIN_COMPLETE = "loginComplete", i.LOGIN_FAILURE = "loginFailure", i.SIGNUP_COMPLETE = "signupComplete", i), d = ((a = {}).ACCEPT_WORKSPACE_INVITATION = "accept-workspace-invitation", a.DOC_ACCESS_LINK = "doc-access-link", a.JOIN_WITH_CODE = "join-with-code", a.DEFAULT_LOGIN = "login", a.SIGNUP = "signup", a);
  let m = ["accept-workspace-invitation", "join-with-code"], u = { "accept-workspace-invitation": "workspaceInvitation", "doc-access-link": "docAccessLink", "join-with-code": "joinLink", login: "signup", signup: "signup" };
  e.s(["r", () => d, "$", 0, u, "d", () => c, "A", 0, m, "s", 0, ({ type: e2, params: i2, errorCallback: a2, redirectTo: c2, doneCallback: d2 }) => {
    let m2 = ((e3, t2) => {
      switch (e3) {
        case "join-with-code": {
          let { workspaceId: e4, inviteCode: i3, referredByUserId: a3, identity_provider: s2 } = t2, o2 = new URL(`${r.S.API_HOST || "https://gamma.app"}/organizations/${e4}/join/${i3}`);
          return a3 && o2.searchParams.set("referredByUserId", a3), s2 && o2.searchParams.set("identity_provider", s2), o2.toString();
        }
        case "accept-workspace-invitation": {
          let { workspaceId: e4, email: i3, inviteCode: a3, identity_provider: s2 } = t2, o2 = new URL(`${r.S.API_HOST}/invitations/workspaces/${e4}`);
          return a3 && o2.searchParams.set("inviteCode", a3), i3 && o2.searchParams.set("email", i3), s2 && o2.searchParams.set("identity_provider", s2), o2.toString();
        }
        case "doc-access-link": {
          let { docId: e4, shareToken: i3, identity_provider: a3 } = t2, s2 = new URL(`${r.S.API_HOST}/access-links/docs/${e4}/`);
          return i3 && s2.searchParams.set("token", i3), a3 && s2.searchParams.set("identity_provider", a3), s2.toString();
        }
        case "signup": {
          let { inviteCode: e4, referredByUserId: i3, partnerStackClickId: a3, partnerStackPartnerId: s2, identity_provider: o2 } = t2, n2 = new URL(`${r.S.API_HOST || "https://gamma.app"}/signup`);
          return e4 && n2.searchParams.set("inviteCode", e4), i3 && n2.searchParams.set("referredByUserId", i3), a3 && n2.searchParams.set("partnerStackClickId", a3), s2 && n2.searchParams.set("partnerStackPartnerId", s2), o2 && n2.searchParams.set("identity_provider", o2), n2.toString();
        }
        default: {
          let e4 = new URL(`${r.S.API_HOST}/login`);
          return t2?.identity_provider && e4.searchParams.set("identity_provider", t2.identity_provider), e4.toString();
        }
      }
    })(e2, i2), u2 = `gamma_${e2}`, p = "toolbar=no, menubar=no, width=600, height=700, top=100, left=100";
    return null === n || n.closed ? n = window.open(m2, u2, p) : l !== m2 ? null !== (n = window.open(m2, u2, p)) && n.focus() : n.focus(), t?.close(), (t = o.a.get()).addEventListener("message", (e3) => {
      (({ event: e4, errorCallback: t2, redirectTo: i3, doneCallback: a3 }) => {
        let { data: r2 } = e4;
        if ("loginComplete" === r2.type && (0, s.Y)({ data: r2?.payload?.data, redirectTo: i3, doneCallback: a3, shouldClientSideRedirect: true, googleMethod: "POPUP" }), "signupComplete" === r2.type && (0, s.d)({ data: r2?.payload?.data, redirectTo: i3, doneCallback: a3, shouldClientSideRedirect: true, googleMethod: "POPUP" }), "loginFailure" === r2.type) {
          let i4 = e4?.data?.payload?.code, a4 = e4?.data?.payload?.emailDomain;
          if (!t2) return console.error("No error callback defined");
          if (!i4) return console.error("No code defined");
          t2(i4, a4);
        }
      })({ event: e3, errorCallback: a2, redirectTo: c2, doneCallback: d2 });
    }), l = m2, null !== n;
  }, "b", 0, (e2) => m.find((t2) => u[t2] === e2)]);
}, 437217, (e) => {
  e.q("/_next/static/immutable/media/empty-state.1pp8yda1xg2lz.png");
}, 42122, 847475, (e) => {
  "use strict";
  let t, i, a, r = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap(), c = { get(e2, t2, i2) {
    if (e2 instanceof IDBTransaction) {
      if ("done" === t2) return s.get(e2);
      if ("objectStoreNames" === t2) return e2.objectStoreNames || o.get(e2);
      if ("store" === t2) return i2.objectStoreNames[1] ? void 0 : i2.objectStore(i2.objectStoreNames[0]);
    }
    return d(e2[t2]);
  }, set: (e2, t2, i2) => (e2[t2] = i2, true), has: (e2, t2) => e2 instanceof IDBTransaction && ("done" === t2 || "store" === t2) || t2 in e2 };
  function d(e2) {
    if (e2 instanceof IDBRequest) {
      let t3;
      return (t3 = new Promise((t4, i2) => {
        let a2 = () => {
          e2.removeEventListener("success", r2), e2.removeEventListener("error", s2);
        }, r2 = () => {
          t4(d(e2.result)), a2();
        }, s2 = () => {
          i2(e2.error), a2();
        };
        e2.addEventListener("success", r2), e2.addEventListener("error", s2);
      })).then((t4) => {
        t4 instanceof IDBCursor && r.set(t4, e2);
      }).catch(() => {
      }), l.set(t3, e2), t3;
    }
    if (n.has(e2)) return n.get(e2);
    let t2 = (function(e3) {
      if ("function" == typeof e3) return e3 !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (a || (a = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(e3) ? function(...t3) {
        return e3.apply(m(this), t3), d(r.get(this));
      } : function(...t3) {
        return d(e3.apply(m(this), t3));
      } : function(t3, ...i2) {
        let a2 = e3.call(m(this), t3, ...i2);
        return o.set(a2, t3.sort ? t3.sort() : [t3]), d(a2);
      };
      return e3 instanceof IDBTransaction && (function(e4) {
        if (s.has(e4)) return;
        let t3 = new Promise((t4, i2) => {
          let a2 = () => {
            e4.removeEventListener("complete", r2), e4.removeEventListener("error", s2), e4.removeEventListener("abort", s2);
          }, r2 = () => {
            t4(), a2();
          }, s2 = () => {
            i2(e4.error || new DOMException("AbortError", "AbortError")), a2();
          };
          e4.addEventListener("complete", r2), e4.addEventListener("error", s2), e4.addEventListener("abort", s2);
        });
        s.set(e4, t3);
      })(e3), (i || (i = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((t3) => e3 instanceof t3) ? new Proxy(e3, c) : e3;
    })(e2);
    return t2 !== e2 && (n.set(e2, t2), l.set(t2, e2)), t2;
  }
  let m = (e2) => l.get(e2);
  function u(e2, t2, { blocked: i2, upgrade: a2, blocking: r2, terminated: s2 } = {}) {
    let o2 = indexedDB.open(e2, t2), n2 = d(o2);
    return a2 && o2.addEventListener("upgradeneeded", (e3) => {
      a2(d(o2.result), e3.oldVersion, e3.newVersion, d(o2.transaction), e3);
    }), i2 && o2.addEventListener("blocked", (e3) => i2(e3.oldVersion, e3.newVersion, e3)), n2.then((e3) => {
      s2 && e3.addEventListener("close", () => s2()), r2 && e3.addEventListener("versionchange", (e4) => r2(e4.oldVersion, e4.newVersion, e4));
    }).catch(() => {
    }), n2;
  }
  let p = ["get", "getKey", "getAll", "getAllKeys", "count"], g = ["put", "add", "delete", "clear"], f = /* @__PURE__ */ new Map();
  function h(e2, t2) {
    if (!(e2 instanceof IDBDatabase && !(t2 in e2) && "string" == typeof t2)) return;
    if (f.get(t2)) return f.get(t2);
    let i2 = t2.replace(/FromIndex$/, ""), a2 = t2 !== i2, r2 = g.includes(i2);
    if (!(i2 in (a2 ? IDBIndex : IDBObjectStore).prototype) || !(r2 || p.includes(i2))) return;
    let s2 = async function(e3, ...t3) {
      let s3 = this.transaction(e3, r2 ? "readwrite" : "readonly"), o2 = s3.store;
      return a2 && (o2 = o2.index(t3.shift())), (await Promise.all([o2[i2](...t3), r2 && s3.done]))[0];
    };
    return f.set(t2, s2), s2;
  }
  c = { ...t = c, get: (e2, i2, a2) => h(e2, i2) || t.get(e2, i2, a2), has: (e2, i2) => !!h(e2, i2) || t.has(e2, i2) }, e.s(["N", 0, function(e2, { blocked: t2 } = {}) {
    let i2 = indexedDB.deleteDatabase(e2);
    return t2 && i2.addEventListener("blocked", (e3) => t2(e3.oldVersion, e3)), d(i2).then(() => void 0);
  }, "Z", 0, u], 847475), e.s(["f", 0, class {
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
        }), t2 = u(this.config.dbName, this.config.version, { upgrade: this.config.upgrade });
        return this.db = await Promise.race([t2, e2]), this.db;
      } catch (e2) {
        return console.error("[IndexedDBStore] Failed to initialize database:", e2), this.db = null, this.initPromise = null, null;
      }
    }
    async save(e2, t2) {
      let i2 = await this.getDb();
      if (!i2) return void console.warn("[IndexedDBStore] Database not available, skipping save");
      try {
        await i2.put(this.config.storeName, t2, e2);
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
        let i2 = t2.transaction(this.config.storeName, "readwrite"), a2 = i2.objectStore(this.config.storeName), r2 = await a2.openCursor(), s2 = 0;
        for (; r2; ) {
          let t3 = r2.value;
          e2(t3) && (await r2.delete(), s2++), r2 = await r2.continue();
        }
        return await i2.done, s2;
      } catch (e3) {
        return console.error("[IndexedDBStore] Failed to delete with predicate:", e3), 0;
      }
    }
    async deleteByIndex(e2, t2) {
      let i2 = await this.getDb();
      if (!i2) return 0;
      try {
        let a2 = i2.transaction(this.config.storeName, "readwrite"), r2 = a2.objectStore(this.config.storeName).index(e2), s2 = await r2.openCursor(IDBKeyRange.only(t2)), o2 = 0;
        for (; s2; ) await s2.delete(), o2++, s2 = await s2.continue();
        return await a2.done, o2;
      } catch (e3) {
        return console.error("[IndexedDBStore] Failed to delete by index:", e3), 0;
      }
    }
    async getUniqueIndexValues(e2) {
      let t2 = await this.getDb();
      if (!t2) return /* @__PURE__ */ new Set();
      try {
        let i2 = t2.transaction(this.config.storeName, "readonly"), a2 = i2.objectStore(this.config.storeName).index(e2), r2 = /* @__PURE__ */ new Set(), s2 = await a2.openKeyCursor();
        for (; s2; ) s2.key && r2.add(s2.key), s2 = await s2.continue();
        return await i2.done, r2;
      } catch (e3) {
        return console.error("[IndexedDBStore] Failed to get unique index values:", e3), /* @__PURE__ */ new Set();
      }
    }
  }], 42122);
}, 593893, (e) => {
  "use strict";
  var t = e.i(745725);
  e.s(["U", 0, function(e2, i = {}) {
    let a = i.id ?? (0, t.t)(), r = "auto" === i.dismissable ? new Date(Date.now() + 5e3) : i.dismissable;
    return { type: "addFeedback", payload: { id: a, message: e2, severity: i.severity || "info", dismissable: r } };
  }, "q", 0, function() {
    return { type: "closeContextMenu", payload: void 0 };
  }, "t", 0, function(e2) {
    return { type: "openContextMenu", payload: { position: e2 } };
  }, "Q", 0, function(...e2) {
    return { type: "removeFeedback", payload: e2 };
  }]);
}, 174119, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(191788), a = e.i(659321);
  let r = (e2, t2) => {
    switch (t2.type) {
      case "addFeedback": {
        let i2 = e2.feedback || [];
        if (i2.find(({ id: e3 }) => e3 === t2.payload.id)) return { ...e2, feedback: [...i2] };
        return { ...e2, feedback: [...i2, t2.payload] };
      }
      case "clearFeedback": {
        let { feedback: t3, ...i2 } = e2;
        return { ...i2 };
      }
      case "removeFeedback": {
        let i2 = e2.feedback || [];
        if (!t2.payload.length) return { ...e2 };
        return { ...e2, feedback: i2.filter((e3) => !t2.payload.includes(e3.id)) };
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
        (0, a.r)(t2);
    }
    return e2;
  }, s = { _inContext: false }, o = (0, i.createContext)({ state: s, dispatch: () => {
  } }), n = ({ children: e2 }) => {
    let [a2, n2] = (0, i.useReducer)(r, { ...s, _inContext: true });
    return (0, t.jsx)(o.Provider, { value: { state: a2, dispatch: n2 }, children: e2 });
  };
  e.s(["g", 0, o, "d", 0, (e2) => (i2) => (0, t.jsx)(n, { children: (0, t.jsx)(e2, { ...i2 }) })], 174119);
}, 997936, (e) => {
  "use strict";
  var t = e.i(707274);
  e.s(["f", 0, class {
    source;
    from;
    to;
    includesLabels;
    _data;
    constructor(e2, t2, i, a = false) {
      this.source = e2, this.from = t2, this.to = i, this.includesLabels = a, this._data = void 0;
    }
    get data() {
      if (this._data) return this._data;
      let e2 = this.findIndices();
      if (e2.labelsOnly) {
        let i2 = this.source.columns.slice(e2.from.column, e2.to.column + 1);
        return new t.f({ columns: i2, rows: [], cells: [] });
      }
      let i = this.source.rows.slice(e2.from.row, e2.to.row + 1), a = this.source.columns.slice(e2.from.column, e2.to.column + 1), r = i.flatMap((e3) => a.map((t2) => this.source.getCell({ row: e3.id, column: t2.id }))).filter((e3) => !!e3);
      return new t.f({ rows: i, columns: a, cells: r });
    }
    clear() {
      let e2 = this.findIndices(), { rows: t2, columns: i } = this.source;
      for (let a = e2.from.column; a <= e2.to.column; a++) {
        let r = i[a];
        if (this.includesLabels && (r.label = ""), !e2.labelsOnly) for (let i2 = e2.from.row; i2 <= e2.to.row; i2++) {
          let e3 = t2[i2], a2 = this.source.getCell({ row: e3.id, column: r.id });
          a2 ? a2.clear() : this.source.setEmptyCell(e3, r);
        }
      }
    }
    includes(e2) {
      if ("isLabel" in e2) return this.includesLabelCell(e2.column);
      let t2 = this.findIndices(), i = this.source.findCellIndex(e2);
      return !!i && !t2.labelsOnly && !!(t2.from.row <= i.row) && !!(t2.to.row >= i.row) && !!(t2.from.column <= i.column) && !!(t2.to.column >= i.column);
    }
    includesLabelCell(e2) {
      if (!this.includesLabels) return false;
      let t2 = this.source.columns.findIndex(({ id: t3 }) => t3 === e2);
      if (t2 < 0) return false;
      let i = this.findIndices();
      return i.from.column <= t2 && i.to.column >= t2;
    }
    findIndices() {
      let { rows: e2, columns: t2 } = this.source, i = t2.findIndex(({ id: e3 }) => e3 === this.from.column), a = t2.findIndex(({ id: e3 }) => e3 === this.to.column);
      if (!this.to.row) return { from: { column: i }, to: { column: a }, labelsOnly: true };
      let r = e2.findIndex(({ id: e3 }) => e3 === this.from.row), s = e2.findIndex(({ id: e3 }) => e3 === this.to.row);
      if (-1 !== [r, s, i, a].indexOf(-1)) throw Error("Invalid range");
      return { from: { row: r, column: i }, to: { row: s, column: a }, labelsOnly: false };
    }
    static nonEmpty(e2) {
      function t2(i2, a2 = false) {
        let r2 = e2.getLines(i2);
        for (let t3 = a2 ? r2.length - 1 : 0; t3 !== (a2 ? -1 : r2.length); a2 ? t3-- : t3++) {
          let i3 = r2[t3];
          if (!i3.isEmpty(e2)) return i3;
        }
        return null;
      }
      let i = t2("row"), a = t2("row", true), r = t2("column"), s = t2("column", true);
      return i && a && r && s ? new this(e2, { row: i.id, column: r.id }, { row: a.id, column: s.id }, true) : null;
    }
  }]);
}, 941529, (e) => {
  e.q("/_next/static/immutable/media/airtable-logo.3rg_nk19aoxw6.svg");
}, 835260, (e) => {
  e.q("/_next/static/immutable/media/amplitude-logo.2bw6j14wby_lp.png");
}, 711368, (e) => {
  e.q("/_next/static/immutable/media/asana-logo.2ptotud2iz0a2.svg");
}, 823908, (e) => {
  e.q("/_next/static/immutable/media/atlassian-logo.2fc67lp3tu_c6.svg");
}, 195682, (e) => {
  e.q("/_next/static/immutable/media/atlassian-rovo-logo.1kbqd-e16hvh9.svg");
}, 717813, (e) => {
  e.q("/_next/static/immutable/media/aws-logo.3o-akm2t-xhm4.svg");
}, 631718, (e) => {
  e.q("/_next/static/immutable/media/blinkfire-logo.1oyxoyv3useqd.png");
}, 673224, (e) => {
  e.q("/_next/static/immutable/media/box-logo.24m49upbddyij.svg");
}, 793014, (e) => {
  e.q("/_next/static/immutable/media/chatgpt-logo.0952l64hc6nbr.svg");
}, 388262, (e) => {
  e.q("/_next/static/immutable/media/claude-logo.1avni5qusyo07.svg");
}, 677905, (e) => {
  e.q("/_next/static/immutable/media/clay-logo.0ldfwd2xxlekj.png");
}, 567324, (e) => {
  e.q("/_next/static/immutable/media/clickup-logo.0_znw8d14mwpe.svg");
}, 48124, (e) => {
  e.q("/_next/static/immutable/media/dropbox-logo.09diedu41hcbu.svg");
}, 856767, (e) => {
  e.q("/_next/static/immutable/media/egnyte-logo.3j7gslnowr8f7.svg");
}, 744482, (e) => {
  e.q("/_next/static/immutable/media/fabric-logo.2c1yptzbcn91u.svg");
}, 70874, (e) => {
  e.q("/_next/static/immutable/media/fathom-logo.2yhl_e6cld-sl.svg");
}, 934752, (e) => {
  e.q("/_next/static/immutable/media/figma-logo.0yh-3sa44psgy.svg");
}, 474574, (e) => {
  e.q("/_next/static/immutable/media/fireflies-logo.2twwseihuhhjr.png");
}, 977863, (e) => {
  e.q("/_next/static/immutable/media/flora-logo.3-hboufg2pbpq.png");
}, 672676, (e) => {
  e.q("/_next/static/immutable/media/frontify-logo.3jqd2zk24mqrc.svg");
}, 406383, (e) => {
  e.q("/_next/static/immutable/media/glean-logo.3aqrrbf7gilq0.svg");
}, 634233, (e) => {
  e.q("/_next/static/immutable/media/gong-logo.30iy--_ehjl8h.svg");
}, 559206, (e) => {
  e.q("/_next/static/immutable/media/google-drive-logo.0m-cx-r1cyx_a.svg");
}, 410859, (e) => {
  e.q("/_next/static/immutable/media/granola-logo.0f5fr-vi2__4p.svg");
}, 516632, (e) => {
  e.q("/_next/static/immutable/media/hex-logo.2q986-x7_hv79.svg");
}, 615680, (e) => {
  e.q("/_next/static/immutable/media/highspot-logo.37lmmf1nx6t5h.png");
}, 875378, (e) => {
  e.q("/_next/static/immutable/media/hubspot-logo.0g-6vh72czj8e.svg");
}, 691987, (e) => {
  e.q("/_next/static/immutable/media/intercom-logo.0qopu33vbfxqz.svg");
}, 383428, (e) => {
  e.q("/_next/static/immutable/media/linear-logo.44k-3xla32nt7.svg");
}, 9749, (e) => {
  e.q("/_next/static/immutable/media/make-logo.083czmvov8x9w.png");
}, 954116, (e) => {
  e.q("/_next/static/immutable/media/microsoft-office-logo.0g67_lbq716id.svg");
}, 64052, (e) => {
  e.q("/_next/static/immutable/media/monday-logo.3p40__lcbgayv.svg");
}, 191494, (e) => {
  e.q("/_next/static/immutable/media/n8n-logo.03bc095f3gueo.png");
}, 833320, (e) => {
  e.q("/_next/static/immutable/media/notion-logo.2kix8nnlhtlc4.svg");
}, 550631, (e) => {
  e.q("/_next/static/immutable/media/orangelogic-logo.0g6qw21_73ujs.png");
}, 28990, (e) => {
  e.q("/_next/static/immutable/media/productnow-logo.3ruz6s-8hn47m.png");
}, 241483, (e) => {
  e.q("/_next/static/immutable/media/profound-logo.43kucbz1b7991.svg");
}, 953593, (e) => {
  e.q("/_next/static/immutable/media/quotient-logo.4121ze713dmx4.png");
}, 680156, (e) => {
  e.q("/_next/static/immutable/media/readai-logo.18e1kalp02csh.png");
}, 46190, (e) => {
  e.q("/_next/static/immutable/media/responsive-logo.23apldiv67mn-.svg");
}, 841340, (e) => {
  e.q("/_next/static/immutable/media/salesforce-logo.14hlzg8sdza09.svg");
}, 804114, (e) => {
  e.q("/_next/static/immutable/media/sentry-logo.007-_5tufmxms.svg");
}, 158675, (e) => {
  e.q("/_next/static/immutable/media/slack-logo.13ngvo-bljjwc.svg");
}, 446317, (e) => {
  e.q("/_next/static/immutable/media/stackone-logo.2y6qar-9lr870.svg");
}, 683655, (e) => {
  e.q("/_next/static/immutable/media/stripe-logo.0ultve8dvtsmq.svg");
}, 899590, (e) => {
  e.q("/_next/static/immutable/media/superhuman-go-logo.3zmb5xyn6aqtc.svg");
}, 537982, (e) => {
  e.q("/_next/static/immutable/media/town-logo.3x8mp_lmnvp18.png");
}, 515179, (e) => {
  e.q("/_next/static/immutable/media/userevidence-logo.2q5tjy7hgt9g2.svg");
}, 336983, (e) => {
  e.q("/_next/static/immutable/media/zapier-logo.2a527z91snbli.svg");
}, 297017, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(382167), a = e.i(620020), r = e.i(85583), s = e.i(131010), o = e.i(915161), n = e.i(263765), l = e.i(210738), c = e.i(99981), d = e.i(358280), m = e.i(203828), u = e.i(103104);
  let p = ({ children: e2 }) => {
    let o2 = (0, m.useRouter)(), n2 = (0, a.f)(), { query: l2 } = o2, c2 = (0, s.sanitizeRedirectUrl)(l2.redirect_to);
    return l2.redirect_to && !c2 && r.f.logger.warn(`Unsafe redirect URL detected, rejecting redirect_to: ${l2.redirect_to}`), (0, t.jsx)(i.f, { textDecoration: "underline", onClick: () => {
      let e3 = c2 ? `/sso?redirect_to=${encodeURIComponent(c2)}` : "/sso";
      o2.push(e3), n2.closeAll();
    }, cursor: "pointer", children: e2 });
  }, g = { [o.AccountAccessErrorCode.INVALID_SIGNUP_CODE]: { title: (0, t.jsx)(d.O, { id: "F6yt1L", values: { GAMMA_PROPER_NOUN: u.Wk } }), description: (0, t.jsx)(d.O, { id: "hVNvhu" }), message: (0, t.jsx)(d.O, { id: "gpu6pk" }) }, [o.AccountAccessErrorCode.INVALID_RESET_CODE]: { title: (0, t.jsx)(d.O, { id: "SvShcH" }), description: (0, t.jsx)(d.O, { id: "Vm3y4h" }) }, [o.AccountAccessErrorCode.ACCOUNT_PROTECTED]: { title: (0, t.jsx)(d.O, { id: "jatcdR" }), description: (0, t.jsx)(d.O, { id: "J3SvfF", components: { 0: (0, t.jsx)(i.f, { href: "/forgot", textDecoration: "underline" }) } }) }, [o.AccountAccessErrorCode.SIGNUP_ERROR]: { title: "", description: "", message: (0, t.jsx)(d.O, { id: "jgYgJi", values: { GAMMA_SUPPORT_EMAIL_ADDRESS: u.yW } }) }, [l.SSOErrorCode.SSO_REQUIRED]: { title: (0, t.jsx)(d.O, { id: "g4GJrR" }), description: (0, t.jsx)(d.O, { id: "ujLUuZ", components: { 0: (0, t.jsx)(p, {}) } }), message: (0, t.jsx)(d.O, { id: "hdccS0" }) }, [l.SSOErrorCode.SSO_REQUIRED_REDIRECT]: { title: "", description: "" }, [l.SSOErrorCode.SSO_REQUIRED_FOR_JOIN]: { title: (0, t.jsx)(d.O, { id: "hVMOTu" }), description: (0, t.jsx)(d.O, { id: "A1ClvG", components: { 0: (0, t.jsx)(p, {}) } }) }, [l.SSOErrorCode.SSO_REQUIRED__WORKSPACE_CAPTURE]: { title: (0, t.jsx)(d.O, { id: "pQRcbn" }), description: (0, t.jsx)(d.O, { id: "3itiTJ", components: { 0: (0, t.jsx)(p, {}) } }) }, [n.PasswordErrorCode.INCORRECT_PASSWORD_ENTERED]: { title: (0, t.jsx)(d.O, { id: "WOLn0C" }), description: (0, t.jsx)(d.O, { id: "d9sUlC" }) }, [n.PasswordErrorCode.PASSWORD_CHANGE_ERROR]: { title: (0, t.jsx)(d.O, { id: "WOLn0C" }), description: (0, t.jsx)(d.O, { id: "eHB0n7", values: { GAMMA_SUPPORT_EMAIL_ADDRESS: u.yW } }) }, [c.WorkspaceErrorCode.OTHER_WORKSPACE_MEMBER]: { title: (0, t.jsx)(d.O, { id: "J5F9Vo" }), description: (0, t.jsx)(d.O, { id: "KiZr3u", values: { GAMMA_PROPER_NOUN: u.Wk, GAMMA_SUPPORT_EMAIL_ADDRESS: u.yW } }) }, [c.WorkspaceErrorCode.PAID_WORKSPACE_JOIN_LINK_BLOCKED]: { title: (0, t.jsx)(d.O, { id: "HsMv0H" }), description: (0, t.jsx)(d.O, { id: "pqY17S" }) } };
  e.s(["f", 0, g]);
}, 312086, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(191788);
  e.i(261991);
  var a = e.i(305524);
  let r = { width: "0.1px", height: "0.1px", opacity: 0, overflow: "hidden", position: "absolute", zIndex: -1 };
  e.s(["f", 0, ({ handleFilesCallback: e2, handleError: s, multiple: o = false, accept: n = a.imageTypes.join(","), maxFiles: l }) => {
    let c = (0, i.useRef)(null);
    return { inputElement: (0, i.useMemo)(() => (0, t.jsx)("input", { ref: c, className: "gamma-FileInput-input", "data-testid": "hidden-file-input", style: r, type: "file", name: "gamma-file-input", multiple: o, accept: n, onChange: (t2) => {
      let i2 = t2.target;
      if (!i2 || !i2.files) return;
      let a2 = Array.from(i2.files);
      if ("number" == typeof l && a2.length > l) {
        s?.({ type: "maxFiles" }), i2.value = null;
        return;
      }
      e2(a2), i2.value = null;
    } }), [n, e2, s, l, o]), onClick: (0, i.useCallback)(() => {
      c.current?.click();
    }, []) };
  }]);
}, 330739, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(865799), a = e.i(428683), r = e.i(969641), s = e.i(613616), o = e.i(721455), n = e.i(148318), l = e.i(182895), c = e.i(704273), d = e.i(259658), m = e.i(864860), u = e.i(918228), p = e.i(887527), g = e.i(524473), f = e.i(541075), h = e.i(358280), b = e.i(191788);
  e.i(144786);
  var v = e.i(849187), _ = e.i(910175), x = e.i(661619), y = e.i(200456);
  e.s(["f", 0, ({ selectedLocale: e2, onLocaleSelect: w, buttonProps: k, menuListProps: j, matchWidth: O = true, hideLabel: S = false }) => {
    let E = (0, v.S)("i18nEnabled");
    (0, h.z)();
    let C = (0, b.useRef)(""), q = (0, b.useRef)(void 0), R = (0, x.O)();
    (0, b.useEffect)(() => () => {
      q.current && clearTimeout(q.current);
    }, []);
    let I = (0, b.useCallback)(() => {
      C.current = "", q.current && clearTimeout(q.current);
    }, []), A = (0, b.useCallback)((e3) => {
      if (1 !== e3.key.length || " " === e3.key || e3.ctrlKey || e3.altKey || e3.metaKey) return;
      e3.stopPropagation(), C.current += e3.key;
      let t2 = C.current.toLowerCase();
      q.current && clearTimeout(q.current), q.current = setTimeout(() => {
        C.current = "";
      }, 500);
      let i2 = R.find((e4) => e4.displayName.toLowerCase().startsWith(t2) || e4.displayNameLocalized().toLowerCase().startsWith(t2));
      if (i2) {
        let t3 = e3.currentTarget.querySelector(`[data-locale-key="${i2.key}"]`);
        t3 && (t3.focus(), t3.scrollIntoView({ block: "nearest" }));
      }
    }, [R]);
    return (0, t.jsx)(s.f, { direction: "column", children: (0, t.jsxs)(o.k, { matchWidth: O, onOpen: I, onClose: I, children: [(0, t.jsx)(n.f, { as: r.f, rightIcon: S ? null : (0, t.jsx)(f.f, { size: "xs", icon: g.dH }), textAlign: "start", w: "100%", ...k, children: S ? null : e2?.displayName || "Unknown" }), (0, t.jsx)(c.f, { minWidth: "240px", maxH: "500px", overflowY: "auto", overflowX: "hidden", ...j, children: (0, t.jsx)(a.f, { onKeyDown: A, children: (0, t.jsx)(d.f, { value: e2?.key || "unknown", type: "radio", onChange: (e3) => {
      w(e3);
    }, children: R.map((e3) => {
      let a2 = new Date(y.f[e3.key].launchDate), r2 = !E && "private_beta" === _.O[e3.key], o2 = E && "private_beta" === _.O[e3.key], n2 = "public_beta" === _.O[e3.key] && Date.now() - a2.getTime() < 2592e6;
      return (0, t.jsx)(l.f, { value: e3.key, "data-locale-key": e3.key, isDisabled: r2, children: (0, t.jsxs)(s.f, { flex: 1, alignItems: "center", children: [(0, t.jsxs)(u.f, { spacing: 0, children: [(0, t.jsx)(p.f, { fontWeight: "600", children: e3.displayName }), (0, t.jsx)(p.f, { fontSize: "xs", color: "gray.500", children: e3.displayNameLocalized() })] }), " ", (0, t.jsx)(m.f, {}), r2 ? (0, t.jsx)(i.f, { ms: 2, fontSize: "0.75em", colorScheme: "teal", children: (0, t.jsx)(h.O, { id: "VZeG_A" }) }) : o2 ? (0, t.jsx)(i.f, { ms: 2, fontSize: "0.75em", colorScheme: "purple", children: (0, t.jsx)(h.O, { id: "YBt9YP" }) }) : n2 ? (0, t.jsx)(i.f, { ms: 2, fontSize: "0.75em", colorScheme: "green", children: (0, t.jsx)(h.O, { id: "isRobC" }) }) : null] }) }, e3.key);
    }) }) }) })] }) });
  }]);
}, 292888, (e) => {
  e.q("/_next/static/immutable/media/animations-locked.1nz85cjuc1d3s.png");
}, 727178, (e) => {
  e.q("/_next/static/immutable/media/cat-sunglasses.27jertiqj5e9n.png");
}, 63899, (e) => {
  e.q("/_next/static/immutable/media/dall-e-3.1pbpw0c5thld4.jpg");
}, 199147, (e) => {
  e.q("/_next/static/immutable/media/flux-1-pro.2486yylxa-5qh.jpg");
}, 860963, (e) => {
  e.q("/_next/static/immutable/media/flux-1-quick.3yol5z8gvjzo-.jpg");
}, 697473, (e) => {
  e.q("/_next/static/immutable/media/flux-1-ultra.3ys1dz6037m78.jpg");
}, 502397, (e) => {
  e.q("/_next/static/immutable/media/flux-2-pro.0-sjkaaufunux.jpg");
}, 272771, (e) => {
  e.q("/_next/static/immutable/media/flux-kontext-fast.2g_zac087f0xh.jpg");
}, 91947, (e) => {
  e.q("/_next/static/immutable/media/flux-kontext-max.17y6m-frv8h3n.jpg");
}, 438021, (e) => {
  e.q("/_next/static/immutable/media/flux-kontext-pro.2q70ho5t8u9ds.jpg");
}, 513689, (e) => {
  e.q("/_next/static/immutable/media/gemini-2.5-flash-image.2tsz9ex6wmjrt.png");
}, 650424, (e) => {
  e.q("/_next/static/immutable/media/ideogram-v3-quality.0mopgmqypezr3.jpg");
}, 773436, (e) => {
  e.q("/_next/static/immutable/media/ideogram-v3-turbo.0iwlgge6o20_w.jpg");
}, 629181, (e) => {
  e.q("/_next/static/immutable/media/ideogram-v3.0oq0oj4cweth4.jpg");
}, 717072, (e) => {
  e.q("/_next/static/immutable/media/leonardo-phoenix.3qbqsoftes4b-.jpg");
}, 145810, (e) => {
  e.q("/_next/static/immutable/media/nano-banana-pro.3cy-txc9t4cl4.jpg");
}, 85363, (e) => {
  e.q("/_next/static/immutable/media/recraft-v3-svg.3e1ff4oga0z-m.svg");
}, 387134, (e) => {
  e.q("/_next/static/immutable/media/recraft-v3.06olm-n1pkx9a.jpg");
}, 762412, (e) => {
  e.q("/_next/static/immutable/media/polar-bear.27a2bs9jfb4ll.webp");
}, 383700, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), a = e.i(344233), r = e.i(818315), s = e.i(147349), o = e.i(524473), n = e.i(541075), l = e.i(408122);
  let c = e.i(198311).f.create(i.f);
  e.s(["f", 0, ({ src: e2, alt: d, onRemove: m, isLoading: u = false, isDisabled: p = false, skipEntryAnimation: g = false, boxSize: f = "72px", borderColor: h = "gray.200", borderWidth: b = "1px" }) => (0, t.jsxs)(c, { layout: true, initial: !g && { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.8 }, position: "relative", role: "group", flexShrink: 0, children: [(0, t.jsx)(r.f, { src: e2, alt: d, boxSize: f, objectFit: "cover", borderRadius: "md", border: `${b} solid`, borderColor: p ? "gray.300" : h, opacity: u || p ? 0.5 : 1, filter: p ? "grayscale(100%)" : void 0 }), u && (0, t.jsx)(i.f, { position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "center", children: (0, t.jsx)(s.f, { size: "sm", color: "blue.900" }) }), !p && (0, t.jsx)(a.f, { opacity: +!!u, _groupHover: { opacity: 1 }, transitionProperty: "common", transitionDuration: "normal", position: "absolute", top: "-6px", insetEnd: "-6px", size: "xs", borderRadius: "full", onClick: m, "aria-label": u ? l.X._({ id: "k99j0U" }) : l.X._({ id: "5ywtDz" }), icon: (0, t.jsx)(n.f, { icon: o.gP }) })] })]);
}, 376210, 733618, 512442, 236336, (e) => {
  "use strict";
  var t = e.i(25897), i = e.i(408122);
  let a = { abstract_waves: { name: () => i.X._({ id: "RZZsvO" }), previewImages: ["https://static.gamma.app/images/style-references-sm/abstract_waves--thumb--0-68ba27eb.jpg", "https://static.gamma.app/images/style-references-sm/abstract_waves--ref--0-cb3ac8dc.jpg", "https://static.gamma.app/images/style-references-sm/abstract_waves--ref--1-b89f7d16.jpg", "https://static.gamma.app/images/style-references-sm/abstract_waves--ref--2-b72754d2.jpg", "https://static.gamma.app/images/style-references-sm/abstract_waves--ref--3-220d0ab3.jpg"] }, abstract_liquid_glass: { name: () => i.X._({ id: "4a8XA8" }), previewImages: ["https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--thumb--0-8064adc1.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--0-90a1a905.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--1-73c2bace.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--2-9a1b3329.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--3-3e88b61b.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--4-6f2a8ba7.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--5-5e5344f9.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--6-55cec9cb.jpg", "https://static.gamma.app/images/style-references-sm/abstract_liquid_glass--ref--7-6f36f761.jpg"] }, abstract_mesh: { name: () => i.X._({ id: "TUrAyE" }), previewImages: ["https://static.gamma.app/images/style-references-sm/abstract_mesh--thumb--0-a5c5a00e.jpg", "https://static.gamma.app/images/style-references-sm/abstract_mesh--ref--0-ca461732.jpg", "https://static.gamma.app/images/style-references-sm/abstract_mesh--ref--1-cc68b311.jpg", "https://static.gamma.app/images/style-references-sm/abstract_mesh--ref--2-4fa1a29b.jpg", "https://static.gamma.app/images/style-references-sm/abstract_mesh--ref--3-4a6e64df.jpg", "https://static.gamma.app/images/style-references-sm/abstract_mesh--ref--4-09d1f451.jpg"] }, abstract_paint_swirl: { name: () => i.X._({ id: "DMWzw_" }), previewImages: ["https://static.gamma.app/images/style-references-sm/abstract_paint_swirl--thumb--0-68bb07ed.jpg", "https://static.gamma.app/images/style-references-sm/abstract_paint_swirl--ref--0-477a335a.jpg", "https://static.gamma.app/images/style-references-sm/abstract_paint_swirl--ref--1-b9b68c13.jpg", "https://static.gamma.app/images/style-references-sm/abstract_paint_swirl--ref--2-deeab4c9.jpg", "https://static.gamma.app/images/style-references-sm/abstract_paint_swirl--ref--3-6233d68d.jpg"] } }, r = new Set(Object.keys(a));
  e.s(["I", 0, a, "S", 0, r], 733618);
  var s = e.i(729865);
  let o = { cinematic_photo: { name: () => i.X._({ id: "SP2vYV" }), previewImages: ["https://static.gamma.app/images/style-references-sm/cinematic_photo--light--3-24670f6f.jpg", "https://static.gamma.app/images/style-references-sm/cinematic_photo--light--0-67ada91b.jpg", "https://static.gamma.app/images/style-references-sm/cinematic_photo--light--1-2eadd64d.jpg", "https://static.gamma.app/images/style-references-sm/cinematic_photo--light--2-bd6c3fc0.jpg", "https://static.gamma.app/images/style-references-sm/cinematic_photo--light--4-fc0f9af1.jpg"] }, lifestyle_photo: { name: () => i.X._({ id: "Th8A4r" }), previewImages: ["https://static.gamma.app/images/style-references-sm/lifestyle_photo--light--5-35b9a324.jpg", "https://static.gamma.app/images/style-references-sm/lifestyle_photo--light--0-0ebbc79b.jpg", "https://static.gamma.app/images/style-references-sm/lifestyle_photo--light--1-b1f45a62.jpg", "https://static.gamma.app/images/style-references-sm/lifestyle_photo--light--2-1a1cbc58.jpg", "https://static.gamma.app/images/style-references-sm/lifestyle_photo--light--3-b183587a.jpg", "https://static.gamma.app/images/style-references-sm/lifestyle_photo--light--4-283821c4.jpg"] }, editorial_photo: { name: () => i.X._({ id: "PN2px0" }), previewImages: ["https://static.gamma.app/images/style-references-sm/editorial_photo--light--4-ebf2ad71.jpg", "https://static.gamma.app/images/style-references-sm/editorial_photo--light--0-4ab0b708.jpg", "https://static.gamma.app/images/style-references-sm/editorial_photo--light--1-47e115fa.jpg", "https://static.gamma.app/images/style-references-sm/editorial_photo--light--2-05cb4b4e.jpg", "https://static.gamma.app/images/style-references-sm/editorial_photo--light--3-79075dad.jpg"] }, classic_photo: { name: () => i.X._({ id: "7xoMrX" }), previewImages: ["https://static.gamma.app/images/style-references-sm/classic_photo--light--0-373b6441.jpg", "https://static.gamma.app/images/style-references-sm/classic_photo--light--1-6968ceb4.jpg", "https://static.gamma.app/images/style-references-sm/classic_photo--light--2-9b9ed0ec.jpg", "https://static.gamma.app/images/style-references-sm/classic_photo--light--3-0cbd9d36.jpg", "https://static.gamma.app/images/style-references-sm/classic_photo--light--4-db9a0be6.jpg"] }, still_life_photo: { name: () => i.X._({ id: "uKI8JF" }), previewImages: ["https://static.gamma.app/images/style-references-sm/still_life_photo--thumb--0-aa97e271.jpg", "https://static.gamma.app/images/style-references-sm/still_life_photo--ref--0-42bf675d.jpg", "https://static.gamma.app/images/style-references-sm/still_life_photo--ref--1-cba0b7f4.jpg", "https://static.gamma.app/images/style-references-sm/still_life_photo--ref--2-8b6e18c2.jpg", "https://static.gamma.app/images/style-references-sm/still_life_photo--ref--3-3371636d.jpg"] } };
  function n(e2) {
    switch (e2) {
      case "Scenic":
        return i.X._({ id: "eqZcEI" });
      case "Realistic":
        return i.X._({ id: "_0TXZD" });
      case "Minimal":
        return i.X._({ id: "t-pD4s" });
      case "Playful":
        return i.X._({ id: "VAT8DE" });
      case "Bold":
        return i.X._({ id: "2IHRFf" });
      case "Abstract":
        return i.X._({ id: "Ur1IhO" });
    }
  }
  e.s(["f", 0, o], 512442);
  let l = { ...s.g, ...o, ...a }, c = Object.fromEntries(t.STYLE_REFERENCE_ENTRIES.map(({ key: e2, category: t2 }) => {
    let i2 = l[e2];
    if (!i2) throw Error(`allStyleReferences: missing client display data for style key "${e2}". Add it to illustrationStyleReferences, photoStyleReferences, or abstractStyleReferences.`);
    return [e2, { name: i2.name, previewImages: i2.previewImages, categoryLabel: t2 }];
  })), d = t.ALL_STYLE_KEYS, m = ["Scenic", "Realistic", "Minimal", "Playful", "Bold", "Abstract"], u = /* @__PURE__ */ new Set(["Realistic"]), p = /* @__PURE__ */ new Set(["Scenic", "Minimal", "Playful", "Bold"]), g = /* @__PURE__ */ new Set(["Abstract"]), f = ["classic_photo", "classic_illustration", "watercolor_neat", "continuous_line_art", "paper_cutout", "still_life_photo", "isometric"], h = ["narrative_illustration", "classic_photo", "still_life_photo", "spot_color_line_drawing", "isometric"], b = ["classic_photo", "cinematic_photo", "lifestyle_photo", "editorial_photo", "still_life_photo"], v = ["classic_illustration", "narrative_illustration", "spot_color_line_drawing", "isometric", "gouache_paint", "technical_line"], _ = ["abstract_waves", "abstract_liquid_glass", "abstract_mesh", "abstract_paint_swirl"];
  e.s(["l", 0, d, "r", 0, c, "q", 0, m, "v", 0, ["Suggested", "Photo", "Illustration", "Abstract"], "t", 0, h, "k", 0, f, "U", 0, function(e2, t2 = {}) {
    switch (e2) {
      case "Suggested":
        return t2.isPaid ? f : h;
      case "Photo":
        return b;
      case "Illustration":
        return v;
      case "Abstract":
        return _;
    }
  }, "o", 0, n, "w", 0, function(e2) {
    switch (e2) {
      case "Suggested":
        return i.X._({ id: "KcWAIg" });
      case "Photo":
        return i.X._({ id: "HwN4GR" });
      case "Illustration":
        return i.X._({ id: "j3Q6pj" });
      case "Abstract":
        return i.X._({ id: "BQopQW" });
    }
  }, "s", 0, function(e2) {
    let t2 = (function(e3) {
      switch (e3) {
        case "Suggested":
          return null;
        case "Photo":
          return u;
        case "Illustration":
          return p;
        case "Abstract":
          return g;
      }
    })(e2);
    return t2 ? d.filter((e3) => {
      let i2 = c[e3];
      return i2?.categoryLabel && t2.has(i2.categoryLabel);
    }) : [...d];
  }, "u", 0, function(e2) {
    let t2 = c[e2];
    if (!t2?.categoryLabel) return;
    let i2 = t2.categoryLabel;
    return u.has(i2) ? "Photo" : p.has(i2) ? "Illustration" : g.has(i2) ? "Abstract" : void 0;
  }, "S", 0, function(e2, t2, i2) {
    let a2 = e2.slice(0, t2);
    return !i2 || !c[i2] || a2.includes(i2) ? a2 : [i2, ...a2.slice(0, t2 - 1)];
  }], 376210);
  var x = e.i(391398), y = e.i(227909), w = e.i(428683), k = e.i(969641), j = e.i(613616), O = e.i(860686), S = e.i(555145), E = e.i(818315), C = e.i(865639), q = e.i(965837), R = e.i(774314), I = e.i(775493), A = e.i(704077), T = e.i(112010), L = e.i(588183), D = e.i(75495), P = e.i(575329), $ = e.i(751827), N = e.i(641099), z = e.i(156518), M = e.i(887527), W = e.i(654656), U = e.i(641295), B = e.i(524473), F = e.i(541075);
  e.i(828525);
  var G = e.i(876533), H = e.i(358280), K = e.i(191788);
  let X = ({ label: e2, isActive: t2, onClick: i2 }) => (0, x.jsx)(z.E, { size: "md", letterSpacing: "normal", cursor: "pointer", colorScheme: t2 ? "blue" : void 0, color: t2 ? void 0 : "gray.700", bg: t2 ? void 0 : "gray.200", onClick: i2, _hover: { bg: t2 ? "blue.200" : "gray.300" }, children: e2 }), V = ({ item: e2 }) => {
    let t2 = "function" == typeof e2.name ? e2.name() : e2.name, i2 = e2.previewImages || e2.urls || [];
    return (0, x.jsxs)(W.f, { w: "240px", minW: "240px", align: "center", justify: "center", spacing: 3, bg: "gray.50", p: 6, overflowY: "auto", children: [(0, x.jsx)(M.f, { fontSize: "lg", fontWeight: "semibold", color: "blue.950", textAlign: "center", children: t2 }), e2.categoryLabel && (0, x.jsx)(z.E, { size: "sm", letterSpacing: "normal", bg: "gray.200", color: "gray.700", children: n(e2.categoryLabel) }), (0, x.jsx)(N.f, { columns: 2, spacing: 2, pt: 3, w: "100%", children: i2.slice(0, 8).map((e3, i3) => (0, x.jsx)(w.f, { borderRadius: "md", overflow: "hidden", sx: { aspectRatio: "1" }, children: (0, x.jsx)(E.f, { src: e3, alt: `${t2} example ${i3 + 1}`, w: "100%", h: "100%", objectFit: "cover" }) }, i3)) })] });
  };
  e.s(["f", 0, ({ isOpen: e2, onClose: t2, selectedKey: a2, onSelect: r2, excludeCategories: s2 }) => {
    let [o2, l2] = (0, K.useState)(a2 ?? null), u2 = (0, K.useRef)(null), p2 = (0, K.useRef)(false), [g2, f2] = (0, K.useState)(""), [h2, b2] = (0, K.useState)("All");
    (0, K.useEffect)(() => {
      e2 && !p2.current && (u2.current = a2 ?? null, l2(a2 ?? null), f2(""), b2("All")), p2.current = e2;
    }, [e2, a2]);
    let v2 = (0, K.useMemo)(() => d.filter((e3) => {
      let t3 = c[e3];
      if (!t3 || s2 && t3.categoryLabel && s2.includes(t3.categoryLabel) || "All" !== h2 && t3.categoryLabel !== h2) return false;
      if (g2) {
        let i2 = "function" == typeof t3.name ? t3.name() : t3.name, a3 = g2.toLowerCase();
        return i2.toLowerCase().includes(a3) || e3.toLowerCase().includes(a3) || (t3.categoryLabel?.toLowerCase().includes(a3) ?? false);
      }
      return true;
    }), [h2, g2, s2]), _2 = o2 ? c[o2] : null, N2 = () => {
      r2(u2.current), t2();
    }, z2 = (0, U.f)({ base: true, md: false }) ?? false, Y = (0, U.f)({ base: 3, sm: 4, md: 6 }) ?? 6, J = (0, U.f)({ base: "full", md: "5xl" }) ?? "5xl";
    return (0, x.jsx)(G.f, { isDark: false, children: (0, x.jsxs)(I.n, { isOpen: e2, onClose: N2, size: J, scrollBehavior: "inside", children: [(0, x.jsx)($.f, {}), (0, x.jsxs)(L.f, { maxH: { base: "100dvh", md: "90vh" }, children: [(0, x.jsx)(T.f, {}), (0, x.jsx)(P.f, { borderBottom: "1px solid", borderColor: "gray.200", color: "blue.950", children: (0, x.jsx)(H.O, { id: "6FJHeM" }) }), (0, x.jsx)(A.f, { p: 0, overflowY: "hidden", display: "flex", flexDirection: "column", children: (0, x.jsxs)(j.f, { direction: { base: "column", md: "row" }, align: "stretch", flex: 1, minH: 0, children: [(0, x.jsxs)(j.f, { direction: "column", flex: 1, minW: 0, minH: 0, pe: 2, overflowY: "auto", children: [(0, x.jsxs)(w.f, { position: "sticky", top: 0, bg: "white", zIndex: 1, px: 6, pt: 4, pb: 6, children: [(0, x.jsxs)(q.H, { size: "sm", mb: 3, children: [(0, x.jsx)(R.K, { pointerEvents: "none", children: (0, x.jsx)(F.f, { icon: B.xq, color: "var(--chakra-colors-gray-400)", size: "sm" }) }), (0, x.jsx)(C.f, { placeholder: i.X._({ id: "azYSeI" }), value: g2, onChange: (e3) => f2(e3.target.value) })] }), (0, x.jsxs)(S.f, { spacing: 3, flexWrap: "wrap", children: [(0, x.jsx)(X, { label: i.X._({ id: "N40H-G" }), isActive: "All" === h2, onClick: () => b2("All") }), m.filter((e3) => !s2?.includes(e3)).map((e3) => (0, x.jsx)(X, { label: n(e3), isActive: h2 === e3, onClick: () => b2(e3) }, e3))] })] }), (0, x.jsx)(w.f, { px: 6, pb: 6, children: (0, x.jsx)(O.f, { templateColumns: `repeat(${Y}, 1fr)`, gap: { base: 2, md: 3 }, children: v2.map((e3) => {
      let t3 = c[e3];
      if (!t3) return null;
      let i2 = (t3.previewImages || t3.urls || [])[0], a3 = o2 === e3, s3 = "function" == typeof t3.name ? t3.name() : t3.name;
      return (0, x.jsxs)(W.f, { w: "100%", minW: 0, overflow: "hidden", spacing: 0, cursor: "pointer", onClick: () => {
        l2(e3), r2(e3);
      }, borderRadius: "xl", border: "1px solid", borderColor: a3 ? "blue.500" : "gray.200", bg: a3 ? "blue.50" : "white", p: 2, pb: 1.5, transition: "all 0.15s", _hover: { borderColor: a3 ? "blue.500" : "gray.400", shadow: "sm" }, children: [(0, x.jsx)(w.f, { w: "100%", position: "relative", sx: { aspectRatio: "1" }, borderRadius: "lg", overflow: "hidden", bg: "gray.100", children: i2 && (0, x.jsx)(E.f, { src: i2, alt: s3, position: "absolute", inset: 0, w: "100%", h: "100%", objectFit: "cover" }) }), (0, x.jsxs)(S.f, { spacing: 1.5, justify: "start", w: "100%", mt: 1.5, children: [a3 && (0, x.jsx)(y.f, { w: 2.5, h: "auto", color: "blue.600", flexShrink: 0 }), (0, x.jsx)(M.f, { fontSize: "xs", fontWeight: "medium", color: a3 ? "blue.600" : "gray.700", noOfLines: 1, textAlign: "start", children: s3 })] })] }, e3);
    }) }) })] }), !z2 && _2 && (0, x.jsx)(V, { item: _2 })] }) }), (0, x.jsxs)(D.f, { borderTop: "1px solid", borderColor: "gray.200", pb: { base: "max(env(safe-area-inset-bottom), var(--chakra-space-4))", md: 4 }, children: [(0, x.jsx)(k.f, { variant: "ghost", me: 3, onClick: N2, children: (0, x.jsx)(H.O, { id: "dEgA5A" }) }), (0, x.jsx)(k.f, { variant: "solid", onClick: () => {
      t2();
    }, isDisabled: !o2, children: (0, x.jsx)(H.O, { id: "y12XkV" }) })] })] })] }) });
  }], 236336);
}, 486470, 912960, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(261442);
  let a = "is-dragging-over";
  e.s(["n", 0, a, "f", 0, (e2, r2) => {
    let s = (0, t.useCallback)((t2) => {
      (!r2 || r2(t2)) && e2.current?.classList.add(a);
    }, [e2]), o = (0, t.useCallback)(() => e2.current?.classList.remove(a), [e2]);
    return { onDragOver: i.L, onDragEnter: s, onDragLeave: o, onDrop: o };
  }], 912960);
  let r = ["image/*", "application/pdf"];
  e.s(["f", 0, ({ uploadFiles: e2, acceptedMimeTypes: s = r, onDragStateChange: o }) => {
    let n = (0, t.useRef)(null), l = (0, t.useCallback)((e3) => e3.dataTransfer.items && Array.from(e3.dataTransfer.items).some((e4) => "file" === e4.kind && s.some((t2) => t2.endsWith("/*") ? e4.type.startsWith(t2.replace("/*", "/")) : e4.type === t2)), [s]), c = (0, t.useCallback)((t2) => {
      t2.preventDefault(), n.current?.classList.remove(a), o?.(false), e2(Array.from(t2.dataTransfer.files));
    }, [e2, o]), d = (0, t.useCallback)((e3) => {
      e3.preventDefault(), n.current?.classList.remove(a), o?.(false);
    }, [o]), m = (0, t.useCallback)((e3) => {
      l(e3) && ((0, i.L)(e3), n.current?.classList.add(a), o?.(true));
    }, [l, o]);
    return { ref: n, onDragLeave: d, onDragOver: m, onDrop: c };
  }], 486470);
}, 676314, (e) => {
  "use strict";
  var t = e.i(191788);
  e.s(["f", 0, ({ uploadFiles: e2, acceptedMimeTypes: i }) => {
    let a = (0, t.useCallback)((t2) => {
      let a2 = ((e3, t3) => {
        let i2 = e3?.items;
        if (!i2) return [];
        let a3 = Array.from(i2).some((e4) => "string" === e4.kind && "text/plain" === e4.type), r = a3 ? e3.getData("text/plain").trim() : "", s = [];
        return Array.from(i2).forEach((e4) => {
          if ("file" !== e4.kind) return;
          let i3 = e4.getAsFile();
          !i3 || a3 && e4.type.startsWith("image/") && r !== i3.name || (t3 ? t3.some((t4) => t4.startsWith(".") ? i3.name.toLowerCase().endsWith(t4.toLowerCase()) : t4.endsWith("/*") ? e4.type.startsWith(t4.replace("/*", "/")) : e4.type === t4) : e4.type.startsWith("image/")) && s.push(i3);
        }), s;
      })(t2, i);
      return 0 !== a2.length && (e2(a2), true);
    }, [e2, i]);
    return { onPaste: (0, t.useCallback)((e3) => {
      a(e3.clipboardData) && e3.preventDefault();
    }, [a]), uploadPastedFiles: a };
  }]);
}, 589470, (e) => {
  e.q("/_next/static/immutable/media/empty_state_cat.3uldtbfy_ao1u.png");
}, 936761, (e) => {
  e.q("/_next/static/immutable/media/error_state_cat.3o6_hapec5vy5.png");
}, 917509, (e) => {
  e.q("/_next/static/immutable/media/chevron.2o-ulwz4hkf56.svg");
}, 91180, (e) => {
  e.q("/_next/static/immutable/media/collage.1qo9ekgs2ayqa.svg");
}, 812359, (e) => {
  e.q("/_next/static/immutable/media/fishbone.22d_gz54xnpku.svg");
}, 928265, (e) => {
  e.q("/_next/static/immutable/media/flow.3rh03emp9epu6.svg");
}, 359062, (e) => {
  e.q("/_next/static/immutable/media/flywheel.3jpuh17yevqzi.svg");
}, 326486, (e) => {
  e.q("/_next/static/immutable/media/funnel.2z-zoic2b8zc5.svg");
}, 590291, (e) => {
  e.q("/_next/static/immutable/media/hub.04u_b2kswmh0e.svg");
}, 281280, (e) => {
  e.q("/_next/static/immutable/media/pie_chart.3bqq-2xwid760.svg");
}, 908484, (e) => {
  e.q("/_next/static/immutable/media/placeholder.2sssf63s5br4q.jpg");
}, 826557, (e) => {
  e.q("/_next/static/immutable/media/pyramid.1e0ov66641quy.svg");
}, 806980, (e) => {
  e.q("/_next/static/immutable/media/quadrant.0k76l3px3g3so.svg");
}, 438302, (e) => {
  e.q("/_next/static/immutable/media/road.1df5altqpl--1.svg");
}, 721476, (e) => {
  e.q("/_next/static/immutable/media/segmented.00kcfowdc74no.svg");
}, 423261, (e) => {
  e.q("/_next/static/immutable/media/split.25w3a7y8b66ly.svg");
}, 788083, (e) => {
  e.q("/_next/static/immutable/media/staircase.3roo_ks86utcm.svg");
}, 190588, (e) => {
  e.q("/_next/static/immutable/media/swimlanes.1umxp94hkc0j7.svg");
}, 616059, (e) => {
  e.q("/_next/static/immutable/media/tile.0wafc5buc773v.svg");
}, 664441, (e) => {
  e.q("/_next/static/immutable/media/timeline.0c99brsn73b3_.svg");
}, 712264, (e) => {
  e.q("/_next/static/immutable/media/tree.2m500-7s0hdt6.svg");
}, 413176, (e) => {
  e.q("/_next/static/immutable/media/venn.04hf5vmaeewk4.svg");
}, 989619, 332729, 61477, (e) => {
  "use strict";
  e.i(180939);
  var t = e.i(849187), i = e.i(994633), a = e.i(25747), r = e.i(842368);
  e.s(["f", 0, () => {
    let { user: e2 } = (0, a.G)(), s = i.O.createForUser(e2), o = (0, t.S)("userTrainingOptOut"), n = (e2?.workspaceMemberships ?? []).map((e3) => e3.workspace).filter((e3) => !!e3).filter(r.r);
    return e2 && "disabled" !== o ? 0 === n.length ? "allPlans" === o ? "editable" : "hidden" : n.every((e3) => s.can("training_control", e3)) ? "editable" : "opt-out-not-allowed" : "hidden";
  }], 332729), e.s([], 61477), e.s([], 989619);
}, 978010, (e) => {
  "use strict";
  let t;
  var i = e.i(413829), a = e.i(304521), r = e.i(379457), s = e.i(10736);
  let o = (e2) => {
    if (!(0, r.y)(e2) || e2.closest("[data-print-hidden]")) return false;
    for (let t2 = e2; t2 && t2 !== document.body; t2 = t2.parentElement) if (0 >= parseFloat(window.getComputedStyle(t2).getPropertyValue("opacity"))) return false;
    return true;
  }, n = (e2) => {
    let t2 = e2.closest("[data-export-pseudo]");
    return !!t2?.parentElement?.matches(".gml-bullet, .gml-numbered");
  }, l = ["color", "color-mix", "oklch", "oklab", "lch", "lab", "hwb"], c = /^color\(\s*srgb\s+([^)]+)\)$/i, d = "rgba(0, 0, 0, 0)", m = (e2) => {
    if ("none" === e2) return 0;
    let t2 = parseFloat(e2);
    return isFinite(t2) ? e2.endsWith("%") ? t2 / 100 : t2 : null;
  }, u = /* @__PURE__ */ new Map(), p = (e2) => {
    let a2, r2 = e2.trim();
    if (!r2.includes("(") || (a2 = r2.slice(0, r2.indexOf("(")).trim().toLowerCase(), !l.some((e3) => e3 === a2))) return e2;
    let s2 = u.get(r2);
    if (void 0 !== s2) return s2;
    let o2 = ((e3) => {
      let t2 = e3.match(c);
      if (!t2) return null;
      let [a3, r3] = t2[1].split("/"), s3 = a3.trim().split(/\s+/);
      if (3 !== s3.length) return null;
      let o3 = [];
      for (let e4 of s3) {
        let t3 = m(e4);
        if (null === t3) return null;
        o3.push((0, i.default)(Math.round(255 * t3), 0, 255));
      }
      let n3 = 1;
      if (void 0 !== r3) {
        let e4 = m(r3.trim());
        if (null === e4) return null;
        n3 = (0, i.default)(e4, 0, 1);
      }
      return 0 === n3 ? d : `rgba(${o3[0]}, ${o3[1]}, ${o3[2]}, ${n3})`;
    })(r2) ?? ((e3) => {
      let a3, r3 = (() => {
        if (void 0 === t) {
          let e4 = document.createElement("canvas");
          e4.width = 2, e4.height = 1, t = e4.getContext("2d", { willReadFrequently: true });
        }
        return t;
      })();
      if (!r3 || (r3.fillStyle = "#ff00ff", r3.fillStyle = e3, a3 = r3.fillStyle, r3.fillStyle = "#00ff00", r3.fillStyle = e3, a3 !== r3.fillStyle)) return null;
      r3.fillStyle = "#ffffff", r3.fillRect(0, 0, 1, 1), r3.fillStyle = "#000000", r3.fillRect(1, 0, 1, 1), r3.fillStyle = e3, r3.fillRect(0, 0, 2, 1);
      let [s3, o3, n3, , l2, c2, m2] = r3.getImageData(0, 0, 2, 1).data, u2 = (0, i.default)(1 - (s3 - l2 + (o3 - c2) + (n3 - m2)) / 765, 0, 1);
      if (0 === u2) return d;
      let p2 = [l2, c2, m2].map((e4) => (0, i.default)(Math.round(e4 / u2), 0, 255));
      return `rgba(${p2[0]}, ${p2[1]}, ${p2[2]}, ${Math.round(1e3 * u2) / 1e3})`;
    })(r2), n2 = null === o2 ? e2 : o2;
    return u.set(r2, n2), n2;
  }, g = (e2) => (0, a.default)(p(e2)), f = (e2) => !!e2.closest(".gml-card");
  e.s(["C", 0, d, "l", 0, (e2) => new Promise((t2, i2) => {
    let a2 = new FileReader();
    a2.onload = () => t2(a2.result), a2.onerror = i2, a2.readAsDataURL(e2);
  }), "r", 0, (e2, t2) => {
    let i2 = e2.getAlpha();
    if (i2 >= 1) return e2;
    let r2 = (0, a.default)(t2), s2 = r2.getAlpha(), o2 = i2 + s2 * (1 - i2);
    if (0 === o2) return (0, a.default)({ r: 0, g: 0, b: 0, a: 0 });
    let n2 = e2.toRgb(), l2 = r2.toRgb(), c2 = (e3, t3) => Math.round((e3 * i2 + t3 * s2 * (1 - i2)) / o2);
    return (0, a.default)({ r: c2(n2.r, l2.r), g: c2(n2.g, l2.g), b: c2(n2.b, l2.b), a: o2 });
  }, "S", 0, (e2) => e2.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), "n", 0, (e2) => g(e2).getAlpha(), "z", 0, (e2) => {
    let t2 = e2.currentCSSZoom;
    return "number" == typeof t2 && Number.isFinite(t2) && t2 > 0 ? t2 : 1;
  }, "h", 0, (e2) => {
    let t2 = e2.closest("foreignObject");
    if (!t2) return 1;
    let i2 = t2.closest("svg");
    if (!i2) return 1;
    let a2 = i2.getAttribute("viewBox");
    if (!a2) return 1;
    let r2 = a2.split(/\s+/).map(Number)[2];
    if (!r2 || isNaN(r2)) return 1;
    let s2 = i2.getBoundingClientRect();
    return 0 === s2.width ? 1 : s2.width / r2;
  }, "H", 0, (e2, t2) => {
    if (!f(e2) || !t2.contains(e2)) return 1;
    let a2 = 1, r2 = e2.parentElement;
    for (; r2 && r2 !== t2; ) {
      let e3 = parseFloat(window.getComputedStyle(r2).getPropertyValue("opacity"));
      a2 *= (0, i.default)(Number.isFinite(e3) ? e3 : 1, 0, 1), r2 = r2.parentElement;
    }
    return (0, i.default)(a2, 0, 1);
  }, "R", 0, (e2) => {
    let { width: t2, height: i2 } = e2.getBoundingClientRect();
    return { width: t2, height: i2 };
  }, "k", 0, (e2) => {
    let t2, i2;
    return o(e2) && !((t2 = e2).matches(s.R) || t2.parentElement?.closest(`img, svg, ${s.R}`) && !t2.closest("foreignObject")) && !((e3) => {
      if (e3.matches(s.S)) return true;
      let t3 = e3.parentElement?.closest(s.S);
      return !!(t3 && e3.matches(".themed-html-shape-fill, .themed-html-shape-background")) && e3 !== t3;
    })(e2) && !((i2 = e2).matches("mark.highlight") || i2.matches(s.j) || i2.closest(s.y) || i2.closest(".mention") || i2.closest(".gml-numbered__marker") || n(i2));
  }, "D", 0, f, "a", 0, (e2) => !(e2 instanceof SVGElement) && Array.from(e2.childNodes).some(({ nodeType: e3, textContent: t2 }) => e3 === Node.TEXT_NODE && t2 && t2.trim()), "x", 0, o, "y", 0, p, "p", 0, (e2) => {
    if (!e2 || "none" === e2) return [];
    let t2 = e2.match(/(?:[^,()]|\([^)]*\))+/g) ?? [], i2 = [];
    for (let e3 of t2) {
      let t3 = e3.trim().match(/\S+\([^)]+\)|\S+/g) ?? [], a2 = "inset" === t3[0], [r2, s2, o2, n2, l2] = a2 ? t3.slice(1) : t3;
      r2 && void 0 !== s2 && void 0 !== o2 && i2.push({ inset: a2, color: r2, offsetX: parseFloat(s2) || 0, offsetY: parseFloat(o2) || 0, blur: n2 && parseFloat(n2) || 0, spread: l2 && parseFloat(l2) || 0 });
    }
    return i2;
  }, "i", 0, g, "G", 0, (e2, t2) => Math.floor(e2 / t2) * t2, "E", 0, (e2, t2) => Math.round(e2 / t2) * t2, "g", 0, (e2) => "string" == typeof e2 ? g(e2).toHex() : (0, a.default)(e2).toHex()]);
}, 631742, (e) => {
  "use strict";
  let t;
  e.i(144786);
  var i = e.i(275316), a = e.i(650292);
  e.s(["D", 0, () => {
    if (a.K) return (0, a.O)()?.pptxBackgroundRasters ?? false;
    if (void 0 !== t) return t;
    let e2 = i.h.get("pptxBackgroundRasters");
    return i.h.hasInitialized && (t = e2), e2;
  }, "S", 0, () => a.K ? (0, a.O)()?.pptxBackgroundSourceBytes ?? false : i.h.get("pptxBackgroundSourceBytes")]);
}, 713200, (e) => {
  e.q("/_next/static/immutable/media/google-slides-icon.0qp2pr8b3cgjs.svg");
}, 265680, (e) => {
  e.q("/_next/static/immutable/media/linkedin-icon.1b1xnp6ssg2ne.svg");
}, 789045, (e) => {
  e.q("/_next/static/immutable/media/pdf-icon.2w1ka4yhecmgy.svg");
}, 978284, (e) => {
  e.q("/_next/static/immutable/media/png-icon.2ir5ms879i326.svg");
}, 725516, (e) => {
  e.q("/_next/static/immutable/media/powerpoint-icon.0py5yc42mlfe3.svg");
}, 592190, 268140, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(382167), a = e.i(887527), r = e.i(620020), s = e.i(85583), o = e.i(540791), n = e.i(358280), l = e.i(408122), c = e.i(275885), d = e.i(437994), m = e.i(191788), u = e.i(367792), p = e.i(918331), g = e.i(849187), f = e.i(103104), h = e.i(498682);
  e.i(734710);
  var b = e.i(78387), v = e.i(468738), _ = e.i(489340), x = e.i(743164);
  e.i(615835);
  var y = e.i(25747), w = e.i(256266), k = e.i(820555);
  class j extends Error {
    code;
    constructor(e2, t2) {
      super(e2), this.code = t2, this.name = "AccountStateError";
    }
  }
  e.s(["f", 0, j], 268140);
  class O extends Error {
    code;
    cardIds;
    constructor(e2, t2 = []) {
      super(`Voice-over export refused: ${e2}`), this.code = e2, this.cardIds = t2, this.name = "VoiceOverRefusedError";
    }
  }
  let S = async ({ docId: e2, docContent: t2, format: i2, isCardExport: a2, fileName: r2, cardIds: s2, cardRanges: o2, oauthToken: n2, socialPost: l2 = false, shareMessage: c2, socialPlatform: d2, quality: m2, zoomToFit: p2, pptxNativeCharts: g2, pptxNativeTables: f2, pptxRasterizeCharts: h2, expandToggles: b2, canvasBackdrops: v2, voiceOver: _2 }) => {
    let x2 = l2 ? `${u.S.API_HOST || ""}/share/docs/${e2}/${d2}` : "google_slides" === i2 ? `${u.S.API_HOST || ""}/export/docs/${e2}/${i2}` : `${u.S.API_HOST || ""}/export/docs/${e2}/${i2}/url`, y2 = new AbortController();
    return setTimeout(() => y2.abort(), 6e4), fetch(x2, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json", "share-token": u.S.SHARE_TOKEN || "" }, body: JSON.stringify({ docContent: t2, fileName: r2, cardIds: s2, cardRanges: o2, isCardExport: a2, shareMessage: c2, googleOauthToken: "google_slides" === i2 ? n2 : void 0, quality: m2, zoomToFit: p2, pptxNativeCharts: "pptx" === i2 ? g2 : void 0, pptxNativeTables: f2, pptxRasterizeCharts: h2, expandToggles: b2, canvasBackdrops: v2, voiceOver: _2 }), signal: y2.signal });
  };
  e.s(["a", 0, S, "u", 0, (e2) => (0, m.useMemo)(() => {
    let t2 = e2.fonts ? [...e2.fonts] : [];
    return (0, x.f)(t2, e2.headingFont) && (0, x.f)(t2, e2.bodyFont) || t2.push({ __typename: "ThemeFont", id: "Inter", name: "Inter", url: "https://fonts.googleapis.com/css2?family=Inter" }), (0, d.default)(t2, "id").filter((e3) => !(0, _._)(e3.url)).map((e3) => e3.url?.includes("fonts.googleapis.com") ? { name: e3.name, url: `https://fonts.google.com/specimen/${e3.name}` } : { name: e3.name }).filter((e3) => !!e3);
  }, [e2]), "z", 0, ({ doc: e2, source: d2, editor: u2, getDocContent: _2, format: x2 = "pdf", formatLabel: E, fileName: C, cardIds: q, cardRanges: R, socialPost: I = false, socialPlatform: A, shareMessage: T, interceptFileExport: L, quality: D, zoomToFit: P, pptxNativeCharts: $, pptxNativeTables: N, pptxRasterizeCharts: z, expandToggles: M, voiceOver: W, onExportSuccess: U, onExportQueued: B, analyticsProperties: F }) => {
    let G = (0, r.f)(), H = (0, m.useRef)(null), K = (0, v.T)(), { user: X } = (0, y.G)(), [V, Y] = (0, m.useState)(false), J = (0, g.S)("canvasBackdrops");
    if (I && !A) throw console.error("Unable to export since no social platform provided for the post"), Error("Unable to share post");
    let Q = (0, m.useCallback)(() => {
      H.current = null;
    }, []), Z = (0, m.useCallback)(() => {
      H.current = G({ id: `export-toast-${e2.id}-${x2}`, isClosable: false, position: "top", duration: null, status: "loading", colorScheme: "gray", onCloseComplete: Q, title: I ? (0, t.jsx)(n.O, { id: "jQGAZQ", values: { formatLabel: E } }) : (0, t.jsx)(n.O, { id: "eWt_TT", values: { formatLabel: E } }) });
    }, [e2.id, G, x2, E, Q, I]), ee = (0, m.useCallback)(() => {
      H.current && G.update(H.current, { status: "loading", colorScheme: "gray", title: I ? (0, t.jsx)(n.O, { id: "iPHeYN" }) : (0, t.jsx)(n.O, { id: "eJOEBy" }), description: (0, t.jsx)(n.O, { id: "3xBuWT" }), duration: 1e4, isClosable: true });
    }, [G, I]), et = (0, m.useCallback)(() => {
      H.current && G.update(H.current, { status: "info", colorScheme: "gray", title: (0, t.jsx)(n.O, { id: "eJOEBy" }), description: I ? (0, t.jsx)(n.O, { id: "c5plBG" }) : "google_slides" === x2 ? (0, t.jsx)(n.O, { id: "_CtF0l" }) : (0, t.jsx)(n.O, { id: "W4zgCP" }), duration: 1e4, isClosable: true });
    }, [G, I, x2]), ei = (0, m.useCallback)(() => {
      H.current && G.update(H.current, { status: "info", colorScheme: "gray", title: (0, t.jsx)(n.O, { id: "v9f_r1" }), description: (0, t.jsx)(n.O, { id: "xC2d30" }), duration: 1e4, isClosable: true });
    }, [G]), ea = (0, m.useCallback)((i2, a2) => {
      let r2, s2;
      if (I) r2 = "REVOKED_ACCESS_TOKEN" === i2 ? (0, t.jsx)(n.O, { id: "zK8Tsy", values: { formatLabel: E } }) : (0, t.jsx)(n.O, { id: "sBE71M", values: { formatLabel: E } });
      else switch (i2) {
        case "INSUFFICIENT_SPACE":
          r2 = (0, t.jsx)(n.O, { id: "HcLZqO", values: { formatLabel: E } }), s2 = (0, t.jsx)(n.O, { id: "sycKH4" });
          break;
        case "UPLOAD_TOO_LARGE":
          r2 = (0, t.jsx)(n.O, { id: "HcLZqO", values: { formatLabel: E } }), s2 = (0, t.jsx)(n.O, { id: "vslK0D", values: { GAMMA_ARTIFACT_PROPER_NOUN: f.rS, formatLabel: E } });
          break;
        case "AUTH_ERROR":
          r2 = (0, t.jsx)(n.O, { id: "67xl5J" }), s2 = (0, t.jsx)(n.O, { id: "LBaYEt", values: { GAMMA_PROPER_NOUN: f.Wk } });
          break;
        case "LAMBDA_TIMEOUT":
          r2 = (0, t.jsx)(n.O, { id: "TlK7lm" }), s2 = (0, t.jsx)(n.O, { id: "cjwDIW", values: { GAMMA_ARTIFACT_PROPER_NOUN: f.rS } });
          break;
        case "LAMBDA_OUT_OF_MEMORY":
        case "LAMBDA_DISK_FULL":
          r2 = (0, t.jsx)(n.O, { id: "-NcMX3" }), s2 = (0, t.jsx)(n.O, { id: "Hxx7tl", values: { GAMMA_ARTIFACT_PROPER_NOUN: f.rS } });
          break;
        case "LAMBDA_CARD_RENDER_FAILED":
          r2 = (0, t.jsx)(n.O, { id: "P_86YO" }), s2 = (0, t.jsx)(n.O, { id: "2RKl07" });
          break;
        case "LAMBDA_NETWORK_ERROR":
          r2 = (0, t.jsx)(n.O, { id: "lmRf69" }), s2 = (0, t.jsx)(n.O, { id: "huNf6e" });
          break;
        case "LAMBDA_INVOCATION_FAILED":
        case "LAMBDA_RUNTIME_EXITED":
        case "LAMBDA_UNKNOWN_ERROR":
          r2 = (0, t.jsx)(n.O, { id: "lpYill" }), s2 = (0, t.jsx)(n.O, { id: "wbeBXc" });
          break;
        case "voice_over_notes_too_long":
          r2 = (0, t.jsx)(n.O, { id: "VktkI0" }), s2 = (0, t.jsx)(n.O, { id: "y3PlJ4", values: { 0: a2 ?? 1 } });
          break;
        case "voice_over_too_many_cards":
          r2 = (0, t.jsx)(n.O, { id: "0lLsV5" }), s2 = (0, t.jsx)(n.O, { id: "PXQukl" });
          break;
        case "voice_over_unsupported_format":
        case "voice_over_unsupported_mode":
        case "voice_over_invalid_voice":
        case "voice_over_forbidden":
          r2 = (0, t.jsx)(n.O, { id: "U2Zqft" }), s2 = (0, t.jsx)(n.O, { id: "96Olgd" });
          break;
        default:
          r2 = (0, t.jsx)(n.O, { id: "walT1X" });
      }
      H.current && G.isActive(H.current) ? G.update(H.current, { title: r2, description: s2, status: "error", duration: null, isClosable: true }) : H.current = G({ id: `export-toast-${e2.id}-${x2}`, title: r2, description: s2, status: "error", duration: null, isClosable: true, position: "top", onCloseComplete: Q });
    }, [G, E, I, Q, e2.id, x2]), er = (0, m.useCallback)((r2, s2 = "download") => {
      let o2 = e2.title;
      if (H.current) {
        let e3, c2;
        switch (s2) {
          case "download":
            e3 = l.X._({ id: "aVmJex", values: { formatLabel: E } }), c2 = (0, t.jsx)(n.O, { id: "VkeGn4", components: { 0: (0, t.jsx)(i.f, { textDecoration: "underline", target: "_blank", href: r2 || void 0, onClick: () => H.current && G.close(H.current) }) } });
            break;
          case "social":
            e3 = l.X._({ id: "lZgste", values: { docTitle: o2, formatLabel: E } }), c2 = (0, t.jsx)(n.O, { id: "nManvG", components: { 0: (0, t.jsx)(i.f, { textDecoration: "underline", target: "_blank", href: r2 || void 0, onClick: () => H.current && G.close(H.current) }) } });
            break;
          case "web":
            e3 = l.X._({ id: "eLTtkg" }), c2 = (0, t.jsx)(n.O, { id: "8hY871", values: { formatLabel: E }, components: { 0: (0, t.jsx)(i.f, { textDecoration: "underline", target: "_blank", href: r2 || void 0 }) } });
        }
        G.update(H.current, { status: "success", title: e3, description: (0, t.jsx)(a.f, { children: c2 }), duration: "web" === s2 ? null : 5e3, isClosable: true });
      }
    }, [e2, E, G]);
    return { handleExport: (0, m.useCallback)(() => {
      let t2 = _2 ? _2() : u2?.getJSON(), i2 = (0, k.Q)();
      Y(true), Z();
      let a2 = setTimeout(ee, 3e4);
      L?.({ format: x2, formatLabel: E, exportWaitWarnTimeout: a2, showErrorToast: ea, showEmailToast: et, showSuccessToast: er, setExportInProgress: Y, onExportSuccess: U }) || S({ docId: e2.id, docContent: t2, format: x2, isCardExport: "card_export_menu" === d2, fileName: C, cardIds: q, cardRanges: R, socialPost: I, shareMessage: T, socialPlatform: A, quality: D, zoomToFit: P, pptxNativeCharts: $, pptxNativeTables: N, pptxRasterizeCharts: z, expandToggles: M, canvasBackdrops: J || void 0, voiceOver: W }).then(async (a3) => {
        if (!a3.ok) {
          let e3 = await a3.json();
          if (console.error("Export failed:", { status: a3.status, statusText: a3.statusText }), "REVOKED_ACCESS_TOKEN" === e3.error) throw new j("Posting to LinkedIn failed due to revoked access token", e3.error);
          if ("string" == typeof e3.code && e3.code.startsWith("voice_over_")) throw new O(e3.code, Array.isArray(e3.cardIds) ? e3.cardIds : []);
          if (W && 403 === a3.status) throw new O("voice_over_forbidden");
          throw Error(`Fetching export failed: ${a3.status} ${a3.statusText}`);
        }
        let r2 = "linkedin" === A ? b.o.LINKEDIN_POST : "pdf" === x2 ? b.o.PDF_EXPORTED : "pptx" === x2 ? b.o.PPTX_EXPORTED : "image" === x2 ? b.o.PNG_EXPORTED : "video" === x2 ? b.o.VIDEO_EXPORTED : void 0, s2 = async (i3) => {
          if (!r2) return;
          let a4 = u2 && "card_export_menu" !== d2 && !X?.trainingOptOutTime ? await (0, p.m)(u2) : void 0, s3 = t2 ? (0, o.getCardDimensions)(t2) ?? "fluid" : void 0;
          K?.track(r2, { doc_id: e2.id, source: d2, device: (0, w.R)(), cardDimensions: s3, documentHtmlZlib: a4, ...F, ...i3 });
        };
        if (202 === a3.status) {
          let e3 = await a3.json().catch(() => ({})), t3 = e3?.exportId || void 0;
          ei(), B?.(t3), await s2({ queued: true });
          return;
        }
        let n2 = decodeURIComponent(a3.headers.get("x-gamma-download-url") || "") || void 0, l2 = a3.headers.get("x-gamma-export-id") || void 0;
        if (I) {
          let e3 = await a3.json();
          n2 = e3.url, l2 = l2 || e3.exportId || void 0;
        } else if ("google_slides" !== x2) {
          let e3 = await a3.json();
          if (n2 = e3.url, l2 = l2 || e3.exportId || void 0, !n2) throw Error("Export URL endpoint returned no download URL");
        }
        if (await s2(I ? { postUrl: n2 } : {}), er(n2, I ? "social" : "download"), I) return void U?.(x2, E, n2, l2);
        if ("google_slides" !== x2 && n2) {
          if (i2) {
            (0, h.M)({ type: "export_download", url: n2, action: "share" }), U?.(x2, E, n2, l2);
            return;
          }
          let t3 = decodeURIComponent(n2.split("/").pop() || `${e2.id}.${x2}`), a4 = await fetch(n2);
          if (!a4.ok) throw Error(`Failed to download export file: ${a4.status} ${a4.statusText}`);
          let r3 = await a4.blob(), s3 = window.URL.createObjectURL(r3), o2 = document.createElement("a");
          o2.href = s3, o2.download = t3, o2.style.display = "none", document.body.appendChild(o2), o2.click(), o2.remove(), window.URL.revokeObjectURL(s3), U?.(x2, E, n2, l2);
          return;
        }
        let c2 = await a3.blob(), m2 = window.URL.createObjectURL(c2), g2 = document.createElement("a");
        g2.download = decodeURIComponent((a3.headers.get("Content-Disposition") || "").split(";").find((e3) => e3.includes("filename="))?.replace("filename=", "").trim() || `${e2.id}.${x2}`), g2.href = m2, g2.style.display = "none", document.body.appendChild(g2), g2.click(), g2.remove(), U?.(x2, E, n2, l2);
      }).catch((t3) => {
        "AbortError" === t3.name ? et() : (c.y(t3, { extra: { docId: e2.id, format: x2, source: d2 } }), s.f.logger.error("[useHandleExport] Error exporting doc", { docId: e2.id, format: x2, source: d2 }, t3), ea(t3?.code, t3 instanceof O ? t3.cardIds.length : void 0));
      }).finally(() => {
        Y(false), clearTimeout(a2);
      });
    }, [K, e2?.id, u2, _2, d2, x2, C, L, q, R, X?.trainingOptOutTime, D, $, N, z, M, J, W, T, ea, Z, ee, et, ei, er, A, I, P, U, B, F, E]), exportInProgress: V };
  }], 592190);
}, 335884, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(191788), a = e.i(940709);
  let r = i.default.createContext({ publishedVersionOverride: false }), s = { publishedVersionOverride: true };
  e.s(["L", 0, ({ children: e2 }) => (0, t.jsx)(r.Provider, { value: s, children: e2 }), "T", 0, function() {
    let { publishedVersionOverride: e2 } = (0, i.useContext)(r);
    return e2 || (0, a.F)();
  }]);
}, 575932, (e) => {
  e.q("/_next/static/immutable/media/accent_circle.3ezpe-nl9h8w3.svg");
}, 615715, (e) => {
  e.q("/_next/static/immutable/media/arch.43potruj1ylnh.svg");
}, 364122, (e) => {
  e.q("/_next/static/immutable/media/arrow_bars.28hzwb0_uw3r9.svg");
}, 428151, (e) => {
  e.q("/_next/static/immutable/media/bubble-steps.3pq101m1s0pc-.svg");
}, 875862, (e) => {
  e.q("/_next/static/immutable/media/bullseye.198h3gndbr-_q.svg");
}, 785808, (e) => {
  e.q("/_next/static/immutable/media/circle_hero.00m58yonixrq5.svg");
}, 550736, (e) => {
  e.q("/_next/static/immutable/media/concentric_circles.38fyjm8k34ufv.svg");
}, 80683, (e) => {
  e.q("/_next/static/immutable/media/connected_circles.1vktm5dku0em_.svg");
}, 827367, (e) => {
  e.q("/_next/static/immutable/media/diamonds.3qpf0c9u5bvuy.svg");
}, 604697, (e) => {
  e.q("/_next/static/immutable/media/funnel_3d.33skucxcezpr2.svg");
}, 617604, (e) => {
  e.q("/_next/static/immutable/media/gears.2qre0_hodq1j3.svg");
}, 748971, (e) => {
  e.q("/_next/static/immutable/media/hot_air_balloon.2y89oi_ux8hp6.svg");
}, 56078, (e) => {
  e.q("/_next/static/immutable/media/iceberg.0ipf9dz6c4d6c.svg");
}, 973417, (e) => {
  e.q("/_next/static/immutable/media/ideas.1uixg5ayfaryg.svg");
}, 321346, (e) => {
  e.q("/_next/static/immutable/media/image_arc.33eswfyngobmw.svg");
}, 277132, (e) => {
  e.q("/_next/static/immutable/media/impact.27175wyn5wpy0.svg");
}, 157628, (e) => {
  e.q("/_next/static/immutable/media/infinity.1_7qa1ifxd_5o.svg");
}, 319304, (e) => {
  e.q("/_next/static/immutable/media/inputs.1-k-havswei47.svg");
}, 889400, (e) => {
  e.q("/_next/static/immutable/media/isometric_building.2lh76httgg1l0.svg");
}, 982803, (e) => {
  e.q("/_next/static/immutable/media/isometric_dashed_squares.08mm8nok8y9rt.svg");
}, 554790, (e) => {
  e.q("/_next/static/immutable/media/isometric_globe.0gdazpw-x8jfb.svg");
}, 778774, (e) => {
  e.q("/_next/static/immutable/media/leaf.2y3t0gqksjb9y.svg");
}, 252299, (e) => {
  e.q("/_next/static/immutable/media/linear_venn.2mj0gs9n9k84a.svg");
}, 992471, (e) => {
  e.q("/_next/static/immutable/media/linear_venn_filled.2eayhe-twply6.svg");
}, 499601, (e) => {
  e.q("/_next/static/immutable/media/minimal_funnel.29zs48uy1pizs.svg");
}, 568884, (e) => {
  e.q("/_next/static/immutable/media/minimal_road.3a6j1fwvcqn7f.svg");
}, 437196, (e) => {
  e.q("/_next/static/immutable/media/nested_diamonds.0634vzrmx0-sy.svg");
}, 620312, (e) => {
  e.q("/_next/static/immutable/media/orbit.10uc0r-ei1xl4.svg");
}, 673407, (e) => {
  e.q("/_next/static/immutable/media/orbit_fill.3483rkrxy5kho.svg");
}, 561714, (e) => {
  e.q("/_next/static/immutable/media/oval.2_6esrc46wa4z.svg");
}, 808727, (e) => {
  e.q("/_next/static/immutable/media/packed-circles.09_i9y1ecw_ag.svg");
}, 14025, (e) => {
  e.q("/_next/static/immutable/media/parametric_branch_circuit.3tfueer_n_hf_.svg");
}, 437689, (e) => {
  e.q("/_next/static/immutable/media/parametric_branch_pipe.3ud50t67ebiin.svg");
}, 797490, (e) => {
  e.q("/_next/static/immutable/media/parametric_branch_stem.10s8zetsvakyl.svg");
}, 382550, (e) => {
  e.q("/_next/static/immutable/media/parametric_concentric_arc.3l5m6hxaxvj6j.svg");
}, 201933, (e) => {
  e.q("/_next/static/immutable/media/parametric_concentric_ring.43qobmulsutup.svg");
}, 301366, (e) => {
  e.q("/_next/static/immutable/media/parametric_concentric_square.44_ctkhqqexy5.svg");
}, 765179, (e) => {
  e.q("/_next/static/immutable/media/parametric_concentric_swoosh.31os_tm7qh_a9.svg");
}, 146713, (e) => {
  e.q("/_next/static/immutable/media/parametric_concentric_tangent.2f3aqfvfo6jcg.svg");
}, 881133, (e) => {
  e.q("/_next/static/immutable/media/parametric_fan_orb.3ad-caudgr8ff.svg");
}, 139351, (e) => {
  e.q("/_next/static/immutable/media/parametric_fan_petal.1a0h7udo0j8yz.svg");
}, 921987, (e) => {
  e.q("/_next/static/immutable/media/parametric_fan_wedge.3un_232cv84ri.svg");
}, 78690, (e) => {
  e.q("/_next/static/immutable/media/parametric_funnel_cone.0t3nkn677nz75.svg");
}, 741699, (e) => {
  e.q("/_next/static/immutable/media/parametric_funnel_conedown.2jpm0yjqz45p7.svg");
}, 992654, (e) => {
  e.q("/_next/static/immutable/media/parametric_funnel_coneleft.2s_dxyexeehvs.svg");
}, 945853, (e) => {
  e.q("/_next/static/immutable/media/parametric_isometric_block.2bewdu4hjw30w.svg");
}, 574596, (e) => {
  e.q("/_next/static/immutable/media/parametric_isometric_disc.3x3dkj5p9htwf.svg");
}, 497084, (e) => {
  e.q("/_next/static/immutable/media/parametric_isometric_plate.3fyyvyv_te7wf.svg");
}, 294045, (e) => {
  e.q("/_next/static/immutable/media/parametric_path_dot.1j_5oj1uwqtcf.svg");
}, 672162, (e) => {
  e.q("/_next/static/immutable/media/parametric_path_flag.3o6lbw-ujt533.svg");
}, 443812, (e) => {
  e.q("/_next/static/immutable/media/parametric_path_pin.1lxedord28-lx.svg");
}, 586043, (e) => {
  e.q("/_next/static/immutable/media/parametric_radial_orb.38iroxpnm-b1l.svg");
}, 437628, (e) => {
  e.q("/_next/static/immutable/media/parametric_radial_petal.2ovnecjvv3qc0.svg");
}, 800263, (e) => {
  e.q("/_next/static/immutable/media/parametric_radial_wedge.2ki7jntsnop45.svg");
}, 566759, (e) => {
  e.q("/_next/static/immutable/media/parametric_row_chevron.07f91banhb6ri.svg");
}, 973211, (e) => {
  e.q("/_next/static/immutable/media/parametric_row_circle.1ykpjwpy662yo.svg");
}, 785125, (e) => {
  e.q("/_next/static/immutable/media/parametric_row_hexagon.250e6hj2xdus7.svg");
}, 101035, (e) => {
  e.q("/_next/static/immutable/media/parametric_row_link.1xsys7brel905.svg");
}, 697975, (e) => {
  e.q("/_next/static/immutable/media/parametric_stack_balance.0am_-r3jvpft3.svg");
}, 161588, (e) => {
  e.q("/_next/static/immutable/media/parametric_stack_iceberg.3f1_0zjm80j-v.svg");
}, 478629, (e) => {
  e.q("/_next/static/immutable/media/parametric_stack_slab.29akgmu2_clps.svg");
}, 985639, (e) => {
  e.q("/_next/static/immutable/media/parametric_stack_steps.0_4hn4ujijl6v.svg");
}, 597751, (e) => {
  e.q("/_next/static/immutable/media/parametric_venn_circle.0simtt8uesq-v.svg");
}, 60011, (e) => {
  e.q("/_next/static/immutable/media/parametric_venn_linear.1i--qj7a0hknt.svg");
}, 858281, (e) => {
  e.q("/_next/static/immutable/media/parametric_venn_linearfilled.34qmxrm9uq0xv.svg");
}, 326247, (e) => {
  e.q("/_next/static/immutable/media/parametric_venn_ring.3vk22cbh53b55.svg");
}, 167557, (e) => {
  e.q("/_next/static/immutable/media/pillar.15oh3_j6jxub1.svg");
}, 460022, (e) => {
  e.q("/_next/static/immutable/media/pinwheel.0q2bvk0u5h_wl.svg");
}, 969361, (e) => {
  e.q("/_next/static/immutable/media/postit_collage.0l0__v-e52fq5.svg");
}, 647187, (e) => {
  e.q("/_next/static/immutable/media/puzzle.2la_ll5i9zmr6.svg");
}, 288711, (e) => {
  e.q("/_next/static/immutable/media/quadrant.32lg0j86w617c.svg");
}, 494280, (e) => {
  e.q("/_next/static/immutable/media/ribbon_arrows.1_ffjb7t9j0j-.svg");
}, 798352, (e) => {
  e.q("/_next/static/immutable/media/rings.366xzhcscd013.svg");
}, 940613, (e) => {
  e.q("/_next/static/immutable/media/road.0b3yjgd3am-nq.svg");
}, 692139, (e) => {
  e.q("/_next/static/immutable/media/semi-circle-road.1_9f3md5oxzu6.svg");
}, 590865, (e) => {
  e.q("/_next/static/immutable/media/semi_circle.03p7nrljui5gq.svg");
}, 708159, (e) => {
  e.q("/_next/static/immutable/media/signs.2rkx3txya2e1d.svg");
}, 723328, (e) => {
  e.q("/_next/static/immutable/media/slope.2id9x-7teeazk.svg");
}, 304078, (e) => {
  e.q("/_next/static/immutable/media/solar_system.1f0z6_jvvxde2.svg");
}, 547760, (e) => {
  e.q("/_next/static/immutable/media/square_arrows.1i-eeups954xk.svg");
}, 740406, (e) => {
  e.q("/_next/static/immutable/media/swoosh.22z6p_m9zolc0.svg");
}, 692695, (e) => {
  e.q("/_next/static/immutable/media/target.167_ke0a86mxb.svg");
}, 797092, (e) => {
  e.q("/_next/static/immutable/media/text_box_collage.0q5_jvitvda0g.svg");
}, 828188, (e) => {
  e.q("/_next/static/immutable/media/venn.449065jw0w75s.svg");
}, 826876, (e) => {
  e.q("/_next/static/immutable/media/versus.2xwtrqqfszy7o.svg");
}, 881258, (e, t, i) => {
  t.exports = [{ description: null, displayOrder: null, name: "Company", parentCategory: null, slug: "company", sys: { id: "4V8WTd779kxTTNn21Cf3Eh" } }, { description: null, displayOrder: null, name: "Creative", parentCategory: null, slug: "creative", sys: { id: "2CyZjx43UnoQqOzfDMUn7D" } }, { description: null, displayOrder: null, name: "Education", parentCategory: null, slug: "education", sys: { id: "1TTVotjsdCPuQZPGZ5mywJ" } }, { description: null, displayOrder: null, name: "Reporting", parentCategory: null, slug: "reporting", sys: { id: "4ACups7s0f3EqioBqItbYm" } }, { description: null, displayOrder: null, name: "Project Management", parentCategory: null, slug: "project-management", sys: { id: "1IsTaYgc14qs3sxwhMv26G" } }, { description: null, displayOrder: null, name: "Fundraising", parentCategory: null, slug: "fundraising", sys: { id: "q0ufgqCGUZAHDvjtXVMEH" } }, { description: null, displayOrder: null, name: "Sales", parentCategory: null, slug: "sales", sys: { id: "7KdUbA1RSc3AAIxujG4SQa" } }, { description: null, displayOrder: null, name: "Marketing", parentCategory: null, slug: "marketing", sys: { id: "6ppwsjPiTkPH9SLmUUIWoU" } }, { description: null, displayOrder: null, name: "Consulting", parentCategory: null, slug: "consulting", sys: { id: "GsavowyvbmQGWUmfTJN9K" } }, { description: null, displayOrder: null, name: "People", parentCategory: null, slug: "people", sys: { id: "6aKi5i2xbP99T1LCGwGohB" } }, { description: null, displayOrder: null, name: "Strategy", parentCategory: null, slug: "strategy", sys: { id: "6iX1gbweN9TPaAlHWVpe5s" } }];
}, 658952, (e) => {
  "use strict";
  let t = { "circle-inverted-left": [[0, 0], [0.9902, 0], [0.958, 0.0488], [0.9346, 0.0898], [0.9277, 0.1055], [0.9258, 0.1064], [0.9004, 0.1602], [0.8799, 0.2119], [0.8604, 0.2734], [0.8457, 0.335], [0.8359, 0.3955], [0.8301, 0.4697], [0.8301, 0.5303], [0.8359, 0.6045], [0.8496, 0.6836], [0.8672, 0.75], [0.8857, 0.8037], [0.917, 0.876], [0.9551, 0.9463], [0.9902, 1], [0, 1]], "circle-inverted-right": [[98e-4, 0], [1, 0], [1, 1], [98e-4, 1], [0.0371, 0.959], [0.0752, 0.8916], [0.0957, 0.8486], [0.1211, 0.7852], [0.1396, 0.7266], [0.1543, 0.665], [0.165, 0.5957], [0.1699, 0.5303], [0.1689, 0.4492], [0.1631, 0.3887], [0.1514, 0.3213], [0.1328, 0.25], [0.1143, 0.1963], [0.082, 0.1221], [0.0518, 0.0654]], "circle-inverted-top": [[0, 0], [1, 0], [1, 0.9902], [0.9512, 0.958], [0.9102, 0.9346], [0.8965, 0.9287], [0.8955, 0.9268], [0.8398, 0.9004], [0.7881, 0.8799], [0.7266, 0.8604], [0.6602, 0.8447], [0.6045, 0.8359], [0.5303, 0.8301], [0.4697, 0.8301], [0.3955, 0.8359], [0.3164, 0.8496], [0.25, 0.8672], [0.1963, 0.8857], [0.124, 0.917], [0.0537, 0.9551], [0, 0.9902]], "circle-left": [[0, 0], [0.9053, 1e-3], [0.9307, 0.0635], [0.9492, 0.1221], [0.9668, 0.1982], [0.9756, 0.2588], [0.9795, 0.3096], [0.9795, 0.3906], [0.9727, 0.4648], [0.9619, 0.5264], [0.9473, 0.585], [0.9248, 0.6523], [0.8955, 0.7207], [0.8682, 0.7734], [0.835, 0.8281], [0.792, 0.8887], [0.7588, 0.9277], [0.7588, 0.9297], [0.7451, 0.9434], [0.7451, 0.9453], [0.6924, 1], [0, 1]], "circle-right": [[0.0957, 0], [1, 0], [1, 1], [0.3076, 1], [0.2637, 0.9551], [0.2637, 0.9531], [0.2549, 0.9453], [0.2549, 0.9434], [0.2266, 0.9121], [0.1836, 0.8555], [0.1514, 0.8066], [0.1191, 0.75], [0.0928, 0.6953], [0.0684, 0.6338], [0.0479, 0.5674], [0.0332, 0.502], [0.0244, 0.4414], [0.0205, 0.3906], [0.0205, 0.3086], [0.0254, 0.25], [0.0332, 0.1982], [0.0488, 0.1289], [0.0693, 0.0635]], "circle-top": [[0, 0], [1, 0], [1, 0.8193], [0.9502, 0.8525], [0.9092, 0.876], [0.8896, 0.8848], [0.8887, 0.8867], [0.834, 0.9121], [0.7607, 0.9395], [0.6982, 0.957], [0.6348, 0.9697], [0.5713, 0.9775], [0.502, 0.9805], [0.4424, 0.9785], [0.3848, 0.9727], [0.3281, 0.9629], [0.252, 0.9434], [0.1953, 0.9238], [0.1396, 0.9004], [0.0732, 0.8662], [29e-4, 0.8223], [0, 0.8193]], "diagonal-left": [[0, 0], [1, 0], [0.75, 1], [0, 1]], "diagonal-right": [[0, 0], [1, 0], [1, 1], [0.25, 1]], "diagonal-top": [[0, 0], [1, 0], [1, 1], [0, 0.75]], "wiggle-left": [[0, 0], [0.9121, 0], [0.9209, 0.0264], [0.9307, 0.0703], [0.9365, 0.1133], [0.9385, 0.1475], [0.9346, 0.2197], [0.9199, 0.3115], [0.9141, 0.3652], [0.9121, 0.4004], [0.9131, 0.457], [0.9189, 0.4893], [0.9316, 0.5254], [0.9492, 0.5605], [0.9717, 0.5986], [0.9873, 0.6328], [0.998, 0.6729], [1, 0.7148], [0.9971, 0.7363], [0.9902, 0.7646], [0.9775, 0.8018], [0.9639, 0.834], [0.9189, 0.9199], [0.8945, 0.96], [0.8672, 1], [0, 1]], "wiggle-right": [[0.0879, 0], [1, 0], [1, 1], [0.1318, 0.999], [0.0811, 0.9199], [0.042, 0.8467], [0.0264, 0.8115], [0.0127, 0.7744], [49e-4, 0.7461], [0, 0.7148], [2e-3, 0.6729], [0.0127, 0.6328], [0.0283, 0.5986], [0.0508, 0.5605], [0.0684, 0.5254], [0.0791, 0.4961], [0.0869, 0.457], [0.0879, 0.4014], [0.0859, 0.3652], [0.0811, 0.3193], [0.0654, 0.2197], [0.0615, 0.1475], [0.0645, 0.1035], [0.0693, 0.0703], [0.0791, 0.0264]], "wiggle-top": [[0, 0], [1, 0], [1, 0.8672], [0.96, 0.8945], [0.9199, 0.9189], [0.8467, 0.958], [0.8115, 0.9736], [0.7715, 0.9883], [0.7461, 0.9951], [0.7148, 1], [0.6729, 0.998], [0.6328, 0.9873], [0.6006, 0.9727], [0.5605, 0.9492], [0.5254, 0.9316], [0.4854, 0.918], [0.457, 0.9131], [0.4004, 0.9121], [0.3652, 0.9141], [0.3115, 0.9199], [0.2197, 0.9346], [0.1475, 0.9385], [0.1133, 0.9365], [0.0703, 0.9307], [0.0264, 0.9209], [0, 0.9121]] };
  e.s(["P", 0, (e2) => `polygon(${e2.map(([e3, t2]) => `${Math.round(1e4 * e3) / 100}% ${Math.round(1e4 * t2) / 100}%`).join(", ")})`, "F", 0, (e2) => {
    let i = e2.split("?")[0].split("/").pop();
    if (!i) return null;
    let a = i.replace(/\.svg$/, "");
    return t[a] ? t[a] : t[a.replace(/\.[^.]+$/, "")] ?? null;
  }], 658952);
}, 24373, (e) => {
  e.q("/_next/static/immutable/media/circle-inverted-left.3b3hewhql158z.svg");
}, 115290, (e) => {
  e.q("/_next/static/immutable/media/circle-inverted-right.19m6vc7r7daxj.svg");
}, 47147, (e) => {
  e.q("/_next/static/immutable/media/circle-inverted-top.0doy80gvdch7l.svg");
}, 770575, (e) => {
  e.q("/_next/static/immutable/media/circle-left.0wrdk0ff467ie.svg");
}, 826283, (e) => {
  e.q("/_next/static/immutable/media/circle-right.0l1lfjyvlolnz.svg");
}, 888618, (e) => {
  e.q("/_next/static/immutable/media/circle-top.43g62nt4agivk.svg");
}, 897234, (e) => {
  e.q("/_next/static/immutable/media/diagonal-left.1n019ftii5xcf.svg");
}, 618975, (e) => {
  e.q("/_next/static/immutable/media/diagonal-right.3zq1w9nhqb7_6.svg");
}, 684533, (e) => {
  e.q("/_next/static/immutable/media/diagonal-top.1mjlvgngneav4.svg");
}, 597096, (e) => {
  e.q("/_next/static/immutable/media/gradient-left.06dxsfo35oh1g.svg");
}, 175197, (e) => {
  e.q("/_next/static/immutable/media/gradient-right.3ahrph3t165gp.svg");
}, 777616, (e) => {
  e.q("/_next/static/immutable/media/gradient-top.1kl9gm_5budfq.svg");
}, 170819, (e) => {
  e.q("/_next/static/immutable/media/wiggle-left.1bvn_s642vrqa.svg");
}, 124856, (e) => {
  e.q("/_next/static/immutable/media/wiggle-right.2k37x7vavw_0t.svg");
}, 629046, (e) => {
  e.q("/_next/static/immutable/media/wiggle-top.3c66v59izhiyd.svg");
}, 772177, 10736, (e) => {
  "use strict";
  let t = "is-pptx-exporting";
  e.s(["e", 0, "Consolas", "y", 0, "[data-custom-icon-tint]", "R", 0, '[data-export-as-image], div[data-node-type="math_display"] .math-render, span[data-node-type="math_inline"] .math-render', "p", 0, "data-export-as-svg", "S", 0, "[data-export-as-svg]", "q", 0, ".gml-html-block", "j", 0, ".gml-label__icon, .gml-icon__glyph, .gml-figure__glyph, .gml-positioned-image-box__glyph", "$", 0, t, "u", 0, "pptx-export-visible", "_", 0, ".table-wrapper, .gml-table"], 10736), e.i(841711);
  var i = e.i(997533);
  let a = "themed-heading", r = "themed-heading-no-gradient", s = { fontWeight: "var(--heading-font-weight)", fontFamily: "var(--heading-font)", color: "var(--heading-color)", background: "unset", backgroundClip: "unset", width: "fit-content", maxWidth: "100%", letterSpacing: "var(--letter-spacing-heading)", "--gml-role-letter-spacing": "var(--letter-spacing-heading)", textTransform: "var(--heading-transform)" }, o = { ...s, background: "var(--heading-gradient)", backgroundClip: "text", caretColor: "var(--heading-color)", color: "transparent", "span.textColor": { textShadow: "0px 0.25px 0px var(--text-color), -0px -0.25px 0px var(--text-color)", "@media print": { textShadow: "none" } } };
  e.s(["q", 0, o, "F", 0, a, "k", 0, r, "K", 0, s, "h", 0, (e2) => "linear-gradient" === (0, i.f)(e2).type ? { [`*:where(.${a}:not(.gml-heading):not(.gml-title))`]: o, [`.${r}`]: { [`.${a}`]: s }, "@media print": { [`.${a}`]: s, [`.${a}:where(:not(.${t} *))`]: { WebkitTextFillColor: "currentColor" } }, [`.${t}`]: { [`.${a}`]: s } } : { [`.${a}:where(:not(.gml-heading)):where(:not(.gml-title))`]: s }, "i", 0, (e2) => ({ [`.${a}`]: s, "--heading-color": e2 })], 772177);
}, 754851, 987869, 253759, 750526, 823113, 233365, 720044, (e) => {
  "use strict";
  e.i(871968);
  var t = e.i(481669), t = t, i = e.i(44274), a = t;
  e.s(["f", () => a.X], 987869);
  var a = t, r = e.i(393642), s = t;
  e.s(["f", () => s.Q], 253759);
  var s = t, o = e.i(747820), n = e.i(357424), l = e.i(807384), c = e.i(650292), d = e.i(662072), m = e.i(772177);
  let u = (e2) => ({ "svg.colorable-icon": { path: { fill: e2 }, "[stroke], [stroke] > *": { stroke: e2, fill: "none" } } });
  e.s(["G", 0, { borderRadius: "var(--box-border-radius)" }, "W", 0, u], 750526);
  var p = e.i(158417), g = t;
  e.s(["f", () => g.r], 823113);
  var g = t;
  let f = (e2, t2 = 1, a2 = "var(--card-color)") => {
    if (!e2) return {};
    let s2 = 0 == t2 ? e2 : (0, o.f)(e2) ? (0, i.f)(e2, 10) : (0, i.f)(e2, -10);
    return { "--shape-bg-color-override": 0 === t2 ? void 0 : 1 === t2 ? e2 : c.G ? (0, r.f)(e2, t2) : `color-mix(in oklab, ${e2} ${100 * t2}%, ${a2})`, "--shape-border-color-override": s2 };
  }, h = (e2) => {
    let t2;
    if (!e2) return { textColor: void 0, textColorVars: void 0 };
    let i2 = (0, g.r)(e2) ? (0, o.f)(e2) ? "#fff" : "#000" : "var(--body-color)" === (t2 = (0, p.dG)(e2)) ? "#fff" : t2.replace(", var(--body-color))", ", #fff)"), a2 = b(i2);
    return { textColor: i2, textColorVars: a2 };
  }, b = (e2) => {
    if (!e2) return;
    let t2 = (0, g.r)(e2);
    return { "--shape-text-color": e2, "--shape-fill-text-color": e2, "--body-color": e2, "--heading-color": e2, "--link-color": e2, "--link-color-inverted": t2 ? (0, o.f)(e2) ? "#fff" : "#000" : "var(--card-color)", "--link-color-hover": t2 ? (0, o.f)(e2) ? (0, l.f)(e2, 10) : (0, l.f)(e2, -10) : e2 };
  };
  e.s(["D", 0, (e2, t2 = 1) => {
    if (!e2) return;
    let i2 = f(e2, t2);
    if (0 === t2) return i2;
    let { textColor: a2, textColorVars: r2 } = h(e2), s2 = a2 ? (0, m.i)(a2) : void 0;
    return { ...i2, ...r2, ...s2 };
  }, "c", 0, f, "u", 0, b, "e", 0, h], 233365), e.i(841711);
  var v = e.i(448906), _ = e.i(55158), x = e.i(429623);
  e.s(["f", () => x.z], 720044);
  var x = x, y = x;
  let w = "themed-html-shape-background", k = "themed-html-shape-outline", j = "themed-svg-shape-outline", O = "themed-svg-shape-background", S = "themed-svg-shape-background-dim", E = "themed-svg-shape-background-light", C = "themed-svg-neutral-background", q = "themed-html-shape-fill", R = "themed-svg-shape-fill", I = "themed-svg-shape-fill-dim", A = "themed-svg-shape-fill-light", T = "themed-line", L = "themed-svg-line", D = "themed-svg-line-accent", P = "themed-svg-ink", $ = "themed-svg-ink-line", N = "themed-shape-outside-text", z = "themed-shape-text-over-background", M = "themed-shape-text-over-fill", W = "themed-svg-shape-background-rtl", U = "themed-svg-shape-fill-rtl", B = "themed-svg-shape-fill-dim-rtl", F = "themed-svg-shape-fill-light-rtl", G = "var(--shape-shadow-color, var(--shape-border-color-override, var(--shape-border-color)))", H = { borderRadius: "var(--box-border-radius)", boxShadow: `var(--shape-shadow, var(--shape-shadow-size) var(--shape-shadow-size) var(--shape-shadow-blur) ${G})`, border: "var(--shape-border-width) solid var(--shape-border-color-override, var(--shape-border-color))", background: "var(--shape-bg-color-override, var(--shape-bg-image, var(--shape-bg-color-alpha)))", backgroundColor: "var(--shape-bg-color-override, var(--shape-bg-color-alpha))", "--body-color": "var(--shape-text-color)", ...(0, m.i)("var(--shape-text-color)") }, K = { background: "var(--card-background-color)", border: "var(--line-thickness) solid var(--shape-border-color-override, var(--shape-border-color))", borderRadius: "var(--box-border-radius)", boxShadow: `var(--shape-shadow, var(--shape-shadow-size) var(--shape-shadow-size) var(--shape-shadow-blur) ${G})`, ...(0, m.i)("var(--body-color)") }, X = { stroke: "var(--shape-border-color-override, var(--shape-border-color))", strokeWidth: "var(--shape-border-width)", vectorEffect: "non-scaling-stroke", strokeLinejoin: "round", strokeLinecap: "round" }, V = { ...X, fill: "none" }, Y = { ...X, fill: "var(--shape-bg-color-override, var(--shape-bg-image-svg) var(--shape-bg-color-alpha))", filter: `var(--shape-filter, drop-shadow(var(--shape-shadow-size) var(--shape-shadow-size) var(--shape-shadow-blur) ${G}))` }, J = { ...X, fill: "var(--shape-bg-color-override, var(--shape-bg-color-alpha-dim))" }, Q = { ...X, fill: "var(--shape-bg-color-override, var(--shape-bg-color-alpha-light))" }, Z = { ...X, fill: "var(--neutral-background-color)" }, ee = { "--body-color": "var(--shape-text-color)", ...(0, m.i)("var(--shape-text-color)") }, et = { background: "var(--shape-bg-color-override, var(--shape-fill))" }, ei = { fill: "var(--shape-bg-color-override, var(--shape-fill-svg))" }, ea = { fill: "var(--shape-bg-color-override, var(--shape-fill-svg-dim))" }, er = { fill: "var(--shape-bg-color-override, var(--shape-fill-svg-light))" }, es = { "--body-color": "var(--shape-fill-text-color)", ...(0, m.i)("var(--shape-fill-text-color)"), ...u("var(--shape-fill-text-color)") }, eo = { backgroundColor: "var(--shape-border-color-override, var(--line-color))", borderRadius: "var(--box-border-radius)" }, en = { stroke: "var(--shape-border-color-override, var(--line-color))", fill: "none", strokeLinejoin: "round", strokeLinecap: "round" }, el = { stroke: "var(--shape-bg-color-override, var(--shape-fill-svg))", fill: "none", strokeLinejoin: "round", strokeLinecap: "round" }, ec = "var(--heading-color, var(--body-color))", ed = { fill: ec }, em = { stroke: ec, fill: "none", strokeLinejoin: "round", strokeLinecap: "round" }, eu = { ...(0, m.i)("var(--body-color)") }, ep = { ...X, fill: "var(--shape-bg-color-override, var(--shape-bg-image-svg-rtl, var(--shape-bg-image-svg)) var(--shape-bg-color-alpha))", filter: `var(--shape-filter, drop-shadow(calc(-1 * var(--shape-shadow-size)) var(--shape-shadow-size) var(--shape-shadow-blur) ${G}))` }, eg = { fill: "var(--shape-bg-color-override, var(--shape-fill-svg-rtl, var(--shape-fill-svg)))" }, ef = { fill: "var(--shape-bg-color-override, var(--shape-fill-svg-dim))" }, eh = { fill: "var(--shape-bg-color-override, var(--shape-fill-svg-light))" };
  e.s(["g", 0, w, "h", 0, q, "Q", 0, k, "u", 0, T, "Y", 0, N, "s", 0, z, "N", 0, M, "X", 0, P, "K", 0, $, "z", 0, D, "l", 0, L, "w", 0, C, "_", 0, O, "G", 0, S, "$", 0, E, "f", 0, W, "I", 0, R, "S", 0, I, "m", 0, B, "Z", 0, A, "r", 0, F, "o", 0, U, "q", 0, j, "v", 0, eu, "a", 0, ee, "t", 0, es, "b", 0, Y, "i", 0, () => ({ [`.${W}`]: ep, [`.${U}`]: eg, [`.${B}`]: ef, [`.${F}`]: eh }), "O", 0, ({ cardColor: e2, bodyColor: m2, config: u2, theme: p2 }) => {
    var g2;
    let f2, b2 = (0, v.f)(e2), w2 = (0, v.f)((0, x.z)(p2, u2.shapeColorScheme)), k2 = (0, y.V)(p2, u2.shapeColorScheme, u2.shapeFill), j2 = "custom" === u2.shapeColorScheme ? "var(--neutral-border-color)" : k2, O2 = d.e[u2.shapeFill].opacity, S2 = (0, t.J)(b2, w2, O2), E2 = (0, o.f)(b2), C2 = E2 ? (0, l.f)(S2, 3) : (0, l.f)(S2, -3), q2 = E2 ? (0, l.f)(S2, -3) : (0, l.f)(S2, 3), R2 = (0, v.f)(m2), I2 = O2 > 0 && !(0, n.f)(w2, R2) ? h(w2).textColor : R2, A2 = (0, v.f)((0, _.f)(p2)), T2 = h(A2).textColor, L2 = E2 ? (0, i.f)(A2, 10) : (0, i.f)(A2, -10), D2 = E2 ? (0, i.f)(A2, -10) : (0, i.f)(A2, 10), P2 = "none" !== u2.shapeShadow, $2 = (g2 = e2, f2 = (0, v.f)(g2), 0.35 > (0, s.Q)(f2) ? (0, r.f)("white", 0.25) : (0, r.f)((0, a.X)(f2, 0.2), 0.125)), N2 = !(0, n.f)(b2, S2), z2 = c.o && P2 && N2;
    return { shapeBackgroundAlpha: S2, shapeBackgroundAlphaDim: C2, shapeBackgroundAlphaLight: q2, shapeBackgroundColor: w2, finalShapeBorderColor: z2 ? $2 : k2, isOverridingBorder: z2, shapeTextColor: I2, lineColor: j2, fillOpacity: O2, shapeFillTextColor: T2, accentColorDim: L2, accentColorLight: D2 };
  }, "n", 0, () => ({ [`.${w}`]: H, [`.${k}`]: K, [`.${O}`]: Y, [`.${j}`]: V, [`.${S}`]: J, [`.${E}`]: Q, [`.${C}`]: Z, [`.${T}`]: eo, [`.${L}`]: en, [`.${D}`]: el, [`.${P}`]: ed, [`.${$}`]: em, [`.${q}`]: et, [`.${R}`]: ei, [`.${I}`]: ea, [`.${A}`]: er, [`.${N}`]: eu, [`.${z}`]: ee, [`.${M}`]: es })], 754851);
}, 572383, (e) => {
  "use strict";
  e.i(158417);
  var t = e.i(886273), i = e.i(429623), i = i, a = e.i(157888), r = e.i(871968), s = e.i(650292), o = e.i(825165);
  let n = (0, a.default)((e2, a2, n2 = false) => {
    let { isCardDark: l2 } = (0, i.a)(e2, a2);
    return { ...(0, t.f)(e2, a2, { isPptExport: s.G, isPdfExport: s.o }), ...n2 ? (0, o.Q)(e2) : {}, "--placeholder-button-bg-color": l2 ? (0, r.S)("gray.700") : (0, r.S)("gray.200"), "--placeholder-button-bg-hover-color": l2 ? (0, r.S)("gray.600") : (0, r.S)("gray.300"), "--placeholder-button-text-color": l2 ? (0, r.S)("gray.300") : (0, r.S)("gray.400"), "--placeholder-button-text-hover-color": l2 ? (0, r.S)("gray.200") : (0, r.S)("gray.700") };
  }), l = (0, a.default)(i.a);
  e.s(["A", 0, 3, "h", 0, n, "V", 0, l], 572383);
}, 477893, (e) => {
  "use strict";
  e.i(456160), e.s([]);
}, 619444, 691149, (e) => {
  "use strict";
  e.i(158417), e.s([], 619444);
  var t = e.i(429623);
  e.s(["f", () => t.et], 691149);
}, 592799, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), a = e.i(85583), r = e.i(275885), s = e.i(191788);
  class o extends s.Component {
    constructor(e2) {
      super(e2), this.state = { hasError: false, errMessage: "" };
    }
    static getDerivedStateFromError(e2) {
      return { hasError: true, errMessage: e2.message };
    }
    componentDidCatch(e2, t2) {
      console.error("BlockErrorBoundary caught an error:", e2, t2), a.f.logger.error("block.render.error", { errorMessage: e2.message, componentStack: t2?.componentStack, blockType: this.props.errorMessage }, e2), r.y(e2, { extra: { componentStack: t2?.componentStack, blockType: this.props.errorMessage } });
    }
    render() {
      return this.state.hasError ? (0, t.jsx)(i.f, { fontFamily: "monospace", p: "1em", bg: "red.500", color: "white", borderRadius: "var(--box-border-radius)", fontSize: "1em", children: "Error rendering block: " + this.state.errMessage }) : this.props.children;
    }
  }
  e.s(["f", 0, o]);
}, 995631, (e) => {
  e.q("/_next/static/immutable/media/layout-3-cols.275malwrn6ze8.svg");
}, 900077, (e) => {
  e.q("/_next/static/immutable/media/layout-30-70.07yk8lmvvbojy.svg");
}, 442329, (e) => {
  e.q("/_next/static/immutable/media/layout-4-cols.1rw6k3_dbcf8c.svg");
}, 242021, (e) => {
  e.q("/_next/static/immutable/media/layout-5-cols.3-3h6ij8l51ez.svg");
}, 966953, (e) => {
  e.q("/_next/static/immutable/media/layout-50-50.1ini92kq5g9zl.svg");
}, 625197, (e) => {
  e.q("/_next/static/immutable/media/layout-6-cols.27r9nd_rn-f0g.svg");
}, 253320, (e) => {
  e.q("/_next/static/immutable/media/layout-70-30.2-4hs71gvpszd.svg");
}, 725814, 342371, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(418755), a = e.i(731378), r = e.i(551880), s = e.i(650292), o = e.i(397394), n = e.i(195885);
  let l = (e2, t2) => `@scope (${e2}) { ${t2} }`, c = ({ css: e2, source: c2, scopeSelector: d }) => {
    let m = (0, i.g)(a.c), u = (0, i.g)(r.YB), p = (0, n.b)(e2, { animate: u && !s.K }), g = p ? l(d, p) : "";
    if (!g) return null;
    let f = m ? (0, o.D)(p, c2) : "";
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)("style", { contentEditable: false, "data-custom-css-source": c2, "data-custom-css-scope": d, children: g }), f && (0, t.jsx)("style", { contentEditable: false, children: l(d, f) })] });
  };
  e.s(["S", 0, c, "a", 0, l], 342371), e.s(["ThemeCustomStyle", 0, ({ scopeSelector: e2 = "#editor-core-root" }) => {
    let a2 = (0, i.g)(r.UK);
    return (0, t.jsx)(c, { css: a2?.config?.customCss, source: "theme", scopeSelector: e2 });
  }, "getScopedThemeCustomCss", 0, (e2, t2 = "#editor-core-root") => {
    let i2 = (0, n.b)(e2);
    return i2 ? l(t2, i2) : "";
  }], 725814);
}, 187248, (e) => {
  "use strict";
  function t(e2, i2, a2, r2 = 8) {
    let s = i2.filter((e3) => e3.direction === a2), o = null;
    for (let t2 of e2) for (let e3 of s) {
      let i3 = Math.abs(t2 - e3.position);
      i3 <= r2 && (!o || i3 < o.distance) && (o = { snappedEdge: t2, target: e3, distance: i3 });
    }
    return o ? { snappedEdge: o.snappedEdge, target: o.target } : null;
  }
  let i = (e2, t2) => "vertical" === t2 ? [e2.x, e2.x + e2.w, e2.x + e2.w / 2] : [e2.y, e2.y + e2.h, e2.y + e2.h / 2];
  function a(e2, t2, i2, r2 = 8) {
    let s = t2.filter((e3) => e3.direction === i2), o = null, n = 1 / 0;
    for (let t3 of s) {
      let i3 = Math.abs(e2 - t3.position);
      i3 <= r2 + Number.EPSILON * Math.max(1, Math.abs(e2), Math.abs(t3.position)) * 4 && i3 < n && (o = t3, n = i3);
    }
    return o;
  }
  function r(e2, t2, i2) {
    let a2 = null, r2 = 1 / 0;
    for (let s of t2) {
      if (s.axis !== i2) continue;
      let t3 = Math.abs(e2 - s.size);
      t3 <= (s.threshold ?? 8) && t3 < r2 && (a2 = s, r2 = t3);
    }
    return a2;
  }
  e.s(["r", 0, 2, "b", 0, 8, "R", 0, function(e2, a2) {
    let r2 = [], s = e2.x, o = e2.y, n = a2.filter((e3) => !e3.guideOnly), l = a2.filter((e3) => e3.guideOnly), c = t(i(e2, "vertical"), n, "vertical");
    if (c) {
      let t2 = c.target.position - c.snappedEdge;
      s = e2.x + t2, r2.push({ position: c.target.position, direction: "vertical" });
    }
    let d = t(i(e2, "horizontal"), n, "horizontal");
    if (d) {
      let t2 = d.target.position - d.snappedEdge;
      o = e2.y + t2, r2.push({ position: d.target.position, direction: "horizontal" });
    }
    if (l.length > 0) {
      let a3 = { ...e2, x: s, y: o };
      for (let e3 of ["vertical", "horizontal"]) {
        if (r2.some((t2) => t2.direction === e3)) continue;
        let s2 = t(i(a3, e3), l, e3, 2);
        s2 && r2.push({ position: s2.target.position, direction: e3, guideOnly: true });
      }
    }
    return { position: { x: s, y: o }, activeGuides: r2 };
  }, "u", 0, function(e2, t2, i2, s = []) {
    let o = [], n = [], { x: l, y: c, w: d, h: m } = e2, u = false, p = false, g = i2.filter((e3) => !e3.guideOnly), f = i2.filter((e3) => e3.guideOnly);
    if (t2.left) {
      let e3 = l, t3 = a(e3, g, "vertical");
      if (t3) {
        let i3 = t3.position - e3;
        l = t3.position, d -= i3, u = true, o.push({ position: t3.position, direction: "vertical" });
      }
    }
    if (t2.right) {
      let e3 = a(l + d, g, "vertical");
      e3 && (d = e3.position - l, u = true, o.push({ position: e3.position, direction: "vertical" }));
    }
    if (t2.top) {
      let e3 = c, t3 = a(e3, g, "horizontal");
      if (t3) {
        let i3 = t3.position - e3;
        c = t3.position, m -= i3, p = true, o.push({ position: t3.position, direction: "horizontal" });
      }
    }
    if (t2.bottom) {
      let e3 = a(c + m, g, "horizontal");
      e3 && (m = e3.position - c, p = true, o.push({ position: e3.position, direction: "horizontal" }));
    }
    if ((t2.left || t2.right) && !u) {
      let e3 = r(d, s, "width");
      e3 && (t2.left && (l = l + d - e3.size), d = e3.size, n.push({ axis: "width", size: e3.size }));
    }
    if ((t2.top || t2.bottom) && !p) {
      let e3 = r(m, s, "height");
      e3 && (t2.top && (c = c + m - e3.size), m = e3.size, n.push({ axis: "height", size: e3.size }));
    }
    if (f.length > 0) {
      if ((t2.left || t2.right) && !u) {
        let e3 = a(t2.left ? l : l + d, f, "vertical", 2);
        e3 && o.push({ position: e3.position, direction: "vertical", guideOnly: true });
      }
      if ((t2.top || t2.bottom) && !p) {
        let e3 = a(t2.top ? c : c + m, f, "horizontal", 2);
        e3 && o.push({ position: e3.position, direction: "horizontal", guideOnly: true });
      }
    }
    return { bounds: { x: l, y: c, w: d, h: m }, activeGuides: o, sizeMatches: n };
  }, "T", 0, a, "k", 0, r]);
}, 883811, (e) => {
  e.q("/_next/static/immutable/media/sealion.15mf3a0-_tzl2.png");
}, 772435, (e) => {
  "use strict";
  e.i(795399), e.s([]);
}, 131526, (e) => {
  "use strict";
  var t = e.i(878410), i = e.i(761657), a = e.i(714521);
  let r = (e2, i2) => {
    let { size: r2, mobileSize: s2 } = (0, a.A)(e2);
    if (e2 && (0, a.k)(e2)) {
      let e3 = (i2.config.headingFontSize ?? 1) / (i2.config.fontSize ?? 1), t2 = r2 * e3, a2 = s2 ? s2 * e3 : void 0;
      return { fontSize: a2 ? [`${a2}em`, `${t2}em`] : `${t2}em`, "@media print": { fontSize: `${t2}em` }, lineHeight: "var(--line-height-heading)" };
    }
    return { fontSize: s2 ? [`${s2}em`, `${r2}em`] : `${r2}em`, "@media print": { fontSize: `${r2}em` }, lineHeight: `var(--canvas-body-lh, ${(0, t.y)("var(--line-height-body)")})` };
  }, s = (e2, t2) => ({ [t2]: e2.fontSize, "@media print": { [t2]: e2["@media print"].fontSize } });
  e.s(["f", 0, r, "q", 0, (e2) => {
    let a2 = { ".gml-paragraph-wrapper": { "--paragraph-line-height": (0, t.y)("var(--line-height-body)") }, ".gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper": { "--list-line-height": (0, t.y)("var(--line-height-body)") }, ".gml-heading-wrapper": { "h1.heading": s(r("h1", e2), "--heading-font-size"), "h2.heading": s(r("h2", e2), "--heading-font-size"), "h3.heading": s(r("h3", e2), "--heading-font-size"), "h4.heading": s(r("h4", e2), "--heading-font-size") }, ".gml-title-wrapper": { ".title": s(r("title", e2), "--title-font-size"), '.title[data-size="md"]': s(r("title", e2), "--title-font-size"), '.title[data-size="lg"]': s(r("titleLg", e2), "--title-font-size"), '.title[data-size="xl"]': s(r("titleXl", e2), "--title-font-size") } };
    return Object.entries((0, i.u)()).forEach(([t2, i2]) => {
      let o = r(t2, e2);
      "subheading" === i2.role ? a2[`[data-role="${i2.role}"]`] = s(o, "--subheading-font-size") : i2.role || (a2["body" === i2.type ? `[data-font-size="${t2}"]:not(:where(.gml-paragraph, .gml-bullet, .gml-numbered, .gml-todo))` : `[data-font-size="${t2}"]`] = { ...o });
    }), a2;
  }]);
}, 192511, 810983, 122488, 389278, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(613616), a = e.i(168489), r = e.i(572383);
  e.i(477893);
  var s = e.i(249920), o = e.i(395478), n = e.i(754851), l = e.i(772177), c = e.i(131526);
  let d = { borderRadius: "0.125em", px: ".05em", mx: "-.05em", boxDecorationBreak: "clone" }, m = { default: { "mark.highlight": { color: "black", "--link-color": "black", backgroundColor: "var(--highlight-color)", ...d } } };
  e.s(["M", 0, m, "t", 0, d], 810983);
  let u = "var(--list-marker-text-color, var(--body-color))", p = { default: { ".block-numbered": { "li::before": { color: u } }, ".block-bullet": { "li::marker": { color: u } }, '[data-text-color="accent"]': { "--list-marker-text-color": "var(--accent-color-readable, var(--accent-color))" }, '[data-text-color="muted"]': { "--list-marker-text-color": "var(--body-color-muted, var(--body-color))" } } };
  e.s(["f", 0, p], 122488);
  let g = (e2) => {
    let t2, i2;
    return { "[data-shape=image]": { ".tl-inner-div": {} }, img: { '&[src^="blob:"]': { animation: "loading-pulse-animation 1.5s infinite" } }, ...{ text: { fill: "var(--body-color)" }, "[data-shape-type=geo]": { path: { ...n.b, fill: "var(--shape-bg-color-override, var(--shape-bg-image-svg) var(--shape-bg-color))", vectorEffect: "none", strokeWidth: "var(--stroke-width)" }, "&.tl-shape-background": { strokeWidth: 0 }, ".textbox": { padding: "12px" } }, "[data-shape-type=arrow]": { "g, path": { stroke: "var(--shape-border-color-override, var(--shape-border-color))", strokeWidth: "var(--stroke-width)" }, ".tl-arrow-label": { color: "var(--shape-border-color-override, var(--body-color)) !important" }, text: { fill: "var(--shape-border-color-override, var(--body-color))" } }, "[data-shape-type=line]": { path: { stroke: "var(--shape-border-color-override, var(--shape-border-color))", strokeWidth: "var(--stroke-width)" } }, "[data-shape-type=image]": { "[data-image-upload-status]": { ".tl-image-container": { backgroundImage: "var(--temp-url)", objectFit: "cover", backgroundSize: "cover" } } }, ...{ "div.textbox": { display: "flex", flexDirection: "column", alignItems: "var(--horizontal-align)", justifyContent: "var(--vertical-align)", textAlign: "var(--text-align)", "--flex-align": "var(--horizontal-align)", height: "100%", ...(0, l.h)(e2), fontSize: `${(e2.config.fontSize ?? 1) * 20}px`, color: "var(--body-color)", ".ProseMirror": { padding: "8px", ...(t2 = e2, { lineHeight: 1.4, letterSpacing: "var(--letter-spacing-body)", ".block": { my: "1rem" }, "> .first-block": { mt: "0rem" }, "> .last-block": { mb: "0rem" }, h1: (0, c.f)("h1", t2), h2: (0, c.f)("h2", t2), h3: (0, c.f)("h3", t2), h4: (0, c.f)("h4", t2), ...m.default, ...p.default, ...(0, c.q)(t2), ".block-heading": { mt: "1rem", mb: "1rem", "&.first-block": { mt: "0rem" }, "&.last-block": { mb: "0rem" } }, "a.link": { color: "var(--text-color, var(--link-color))", cursor: "pointer", fontWeight: "bold", textDecoration: "underline", "&:hover": { color: "var(--text-color, var(--link-color))" }, "&:active": { color: "var(--text-color, var(--link-color))" } }, code: { backgroundColor: "var(--accent-color-background-muted)", color: "var(--body-color)", ...d } }) } }, foreignObject: { overflow: "visible", "*": { wordWrap: "normal", whiteSpace: "pre-wrap" }, "[data-autosize].textbox": { "> .text": { width: "max-content" } }, "p.paragraph:empty::after": { content: '" "', whiteSpace: "pre", visibility: "hidden" }, ".textbox > .text": { padding: "8px", width: "100%", alignItems: "var(--flex-align)", display: "block", ...(i2 = e2, { lineHeight: 1.4, "> *": { my: "1rem", "&:first-child": { mt: "0rem" }, "&:last-child": { mb: "0rem" } }, h1: (0, c.f)("h1", i2), h2: (0, c.f)("h2", i2), h3: (0, c.f)("h3", i2), h4: (0, c.f)("h4", i2), "h1, h2, h3, h4": { mt: "1rem", mb: "1rem", width: "100% !important" } }), ".themed-heading": { position: "static" } } } } } };
  };
  e.s(["e", 0, g, "B", 0, (e2, t2) => (t2 && "none" === e2 && (e2 = "sm"), { none: 0, sm: 2, md: 4, lg: 6 }[e2])], 389278);
  let f = (0, a.default)(async () => (await e.A(535723)).Tldraw, { loadableGenerated: { modules: [172953] }, ssr: false });
  e.s(["f", 0, (e2) => {
    let { theme: a2 = o.f } = e2, n2 = (0, r.h)(a2), l2 = g(a2), c2 = (0, s.f)(a2), d2 = { fill: c2.shapeFill, strokeWidth: c2.shapeBorder };
    return (0, t.jsx)(i.f, { sx: { ...n2, "--tl-font-draw": "var(--body-font)", fontFamily: "var(--body-font)", fontWeight: "var(--body-font-weight)", ...l2, "--tl-text-outline": "transparent", "--color-background": "var(--card-color)" }, position: "relative", h: "100%", w: "100%", className: "highlight-mask", children: (0, t.jsx)(f, { ...e2, defaultStyles: d2 }) });
  }], 192511);
}, 292632, (e) => {
  "use strict";
  var t = e.i(476116), i = e.i(191788);
  class a {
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
      for (let i2 of e2) {
        let e3 = this.observedElements.get(i2.target);
        e3 && (t2 = true, this.nextTickCallbacks.set(i2.target, () => {
          e3(i2.contentRect);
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
  let r = (0, t.default)(() => new a()), s = { width: 1, height: 1, top: 0, left: 0, fontSize: 0 };
  e.s(["Q", 0, function(e2) {
    let t2 = (0, i.useRef)(null), [{ height: a2, width: o }, n] = (0, i.useState)(s);
    return (0, i.useEffect)(() => {
      let e3 = t2.current;
      return e3 && r().observe(e3, n), () => {
        e3 && r().unobserve(e3);
      };
    }, [e2]), { ref: t2, width: o, height: a2 };
  }, "U", 0, function(e2) {
    let t2 = (0, i.useRef)(null), [{ height: a2, width: o, top: n, left: l, fontSize: c }, d] = (0, i.useState)(s);
    return (0, i.useEffect)(() => {
      let e3 = t2.current;
      return e3 && r().observe(e3, (t3) => {
        d({ width: t3.width, height: t3.height, top: e3.offsetTop, left: e3.offsetLeft, fontSize: parseFloat(window.getComputedStyle(e3).fontSize) ?? 16 });
      }), () => {
        e3 && r().unobserve(e3);
      };
    }, [e2]), { ref: t2, width: o, height: a2, top: n, left: l, fontSize: c };
  }]);
}, 906959, (e) => {
  "use strict";
  var t = e.i(429623);
  e.s(["f", () => t.h]);
}, 886273, (e) => {
  "use strict";
  var t = e.i(429623);
  e.s(["f", () => t.i]);
}, 44274, (e) => {
  "use strict";
  var t = e.i(481669);
  e.s(["f", () => t.Y]);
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
}, 747820, (e) => {
  "use strict";
  var t = e.i(481669);
  e.s(["f", () => t.t]);
}, 5916, (e) => {
  "use strict";
  var t = e.i(583833);
  e.s(["f", () => t.Rt]);
}, 417313, (e) => {
  "use strict";
  var t = e.i(583833);
  e.s(["f", () => t.r]);
}, 304977, (e, t, i) => {
  "use strict";
  Object.defineProperty(i, "__esModule", { value: true }), i.KNOWN_BAD_HOSTNAMES = i.KNOWN_GOOD_HOSTNAMES = i.KNOWN_GOOD_TLDS = i.TRUSTED_WORKSPACE_IDS = i.GAMMA_WORKSPACE_ID_PRODUCTION = i.GAMMA_WORKSPACE_ID_STAGING = i.isTrustedTLD = i.removeWWWPrefix = void 0, i.removeWWWPrefix = (e2) => e2.replace(/^www\./, ""), i.isTrustedTLD = (e2) => i.KNOWN_GOOD_TLDS.some((t2) => e2 === t2 || e2.endsWith(`.${t2}`)), i.GAMMA_WORKSPACE_ID_STAGING = "QWjS6fBfpt", i.GAMMA_WORKSPACE_ID_PRODUCTION = "zc87vhr30n8uf3n", i.TRUSTED_WORKSPACE_IDS = ["acme", i.GAMMA_WORKSPACE_ID_STAGING, i.GAMMA_WORKSPACE_ID_PRODUCTION], i.KNOWN_GOOD_TLDS = ["gamma.app", "gamma.site", "gammastaging.site", "wikipedia.org"], i.KNOWN_GOOD_HOSTNAMES = ["gamma.app", "gamma.site", "cdn.gamma.app", "staging.gamma.app", "cdn-staging.gamma.app", "careers.gamma.app", "design.gamma.site", "orzo.gamma.site", "www.markdownguide.org", "www.youtube.com", "www.linkedin.com", "www.instagram.com", "twitter.com", "x.com", "www.tiktok.com", "help.gamma.app", "gamma.new", "join.slack.com", "www.google.com", "www.facebook.com", "groups.google.com", "en.wikipedia.org", "replit.com", "www.bea.gov", "doi.org", "es.wikipedia.org", "app.stotles.com", "docs.google.com", "www.figma.com", "www.ncbi.nlm.nih.gov", "github.com", "youtu.be", "tr.wikipedia.org", "uk.wikipedia.org", "ru.wikipedia.org", "ro.wikipedia.org", "pt.wikipedia.org", "example.com", "zh.wikipedia.org", "www.sciencedirect.com", "fr.wikipedia.org", "colab.research.google.com", "player.fm", "m.facebook.com", "www.britannica.com", "www.amazon.com", "www.podcasts.com", "ko.wikipedia.org", "www.example.com", "vi.wikipedia.org", "www.notion.so", "chat.openai.com", "calendly.com", "www.bing.com", "pubmed.ncbi.nlm.nih.gov", "open.spotify.com", "de.wikipedia.org", "id.wikipedia.org", "www.researchgate.net", "techcrunch.com", "www.cnn.com", "pl.wikipedia.org", "api.whatsapp.com", "youtube.com", "hbr.org", "podcasters.spotify.com", "ar.wikipedia.org", "th.wikipedia.org", "dictionary.cambridge.org", "www.kaggle.com", "es.surveymonkey.com", "www.canva.com", "www.forbes.com", "lookerstudio.google.com", "unsplash.com", "www.cdc.gov", "az.wikipedia.org", "it.wikipedia.org", "www.investopedia.com", "www.pinterest.com", "music.amazon.com", "kk.wikipedia.org", "scholar.google.com", "www.nature.com", "www.producthunt.com", "creativecommons.org", "www.masterclass.com", "fa.wikipedia.org", "www.bbc.com", "www.nytimes.com", "en.m.wikipedia.org", "sr.wikipedia.org", "uz.wikipedia.org", "ieeexplore.ieee.org", "play.google.com", "es.m.wikipedia.org", "cloud.google.com", "www.imdb.com", "www.mckinsey.com", "aws.amazon.com", "www.microsoft.com", "chrome.google.com", "www.businessinsider.com", "bing.com", "www.porsche.com", "www.apple.com"].map(i.removeWWWPrefix), i.KNOWN_BAD_HOSTNAMES = ["trixmovie.com", "luna-3d.com", "luna-3d.com:443", "kiladkoerm.com", "movie.geoflix.me", "wtach.club", "movstream.fun", "novelastv.me", "xzc.one", "srv1.iyxwfree.my.id", "followme.tribe.so", "xzc.icu", "marcolinks.click", "multilibb.cc", "exl-trk.com", "uk.ebookarea.xyz", "wemovietv.com", "123moviesdb.com", "www.realpdfdumps.com", "pede.4tv.live", "voxmovie.com", "stream.evmovies.com", "dmovie.fun", "pdfhost.io", "megavids.online", "www.pdfdumpspro.com", "gomovie.stream", "dmovie.fun:443", "go123.stream", "ca.ebookarea.xyz", "movie4you.online", "www.123movieslink.com", "moviedaily.site", "maxstream.site", "ftmovies.xyz", "moviescreen.biz", "moviesfox.site", "morthenfile.web.app"].map(i.removeWWWPrefix);
}, 921495, (e, t, i) => {
  "use strict";
  var a = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, i2, a2) {
    void 0 === a2 && (a2 = i2);
    var r2 = Object.getOwnPropertyDescriptor(t2, i2);
    (!r2 || ("get" in r2 ? !t2.__esModule : r2.writable || r2.configurable)) && (r2 = { enumerable: true, get: function() {
      return t2[i2];
    } }), Object.defineProperty(e2, a2, r2);
  } : function(e2, t2, i2, a2) {
    void 0 === a2 && (a2 = i2), e2[a2] = t2[i2];
  }), r = e.e && e.e.__exportStar || function(e2, t2) {
    for (var i2 in e2) "default" === i2 || Object.prototype.hasOwnProperty.call(t2, i2) || a(t2, e2, i2);
  };
  Object.defineProperty(i, "__esModule", { value: true }), r(e.r(304977), i), r(e.r(131010), i);
}, 131010, (e, t, i) => {
  "use strict";
  Object.defineProperty(i, "__esModule", { value: true }), i.sanitizeNavigationUrl = i.sanitizeRedirectUrl = void 0;
  let a = /[\u0000-\u001f\u007f]/, r = (e2) => e2.startsWith("/") && !e2.startsWith("//");
  i.sanitizeRedirectUrl = (e2) => {
    if (!("string" != typeof e2 || !e2 || ((e3) => {
      if (e3.includes("\\")) return true;
      try {
        if (decodeURIComponent(e3).includes("\\")) return true;
      } catch (e4) {
        return true;
      }
      return false;
    })(e2)) && !a.test(e2)) {
      if (r(e2)) return e2;
      try {
        let { protocol: t2, hostname: i2 } = new URL(e2);
        if ("https:" !== t2 && ("http:" !== t2 || "localhost" !== i2)) return;
        if ("gamma.app" === i2 || i2.endsWith(".gamma.app") || i2.endsWith("-gamma-app.vercel.app") || "localhost" === i2) return e2;
      } catch (e3) {
      }
    }
  }, i.sanitizeNavigationUrl = (e2) => {
    let t2 = (0, i.sanitizeRedirectUrl)(e2);
    if (t2) {
      if (r(t2)) return t2;
      try {
        let { protocol: e3, hostname: i2 } = new URL(t2);
        if ("https:" === e3 || "http:" === e3 && "localhost" === i2) return t2;
      } catch (e3) {
      }
    }
  };
}, 915161, (e, t, i) => {
  "use strict";
  var a, r;
  Object.defineProperty(i, "__esModule", { value: true }), i.AccountAccessErrorCode = void 0, (r = a || (i.AccountAccessErrorCode = a = {})).INVALID_SIGNUP_CODE = "invalid_signup_code", r.INVALID_RESET_CODE = "invalid_reset_code", r.SIGNUP_ERROR = "signup_error", r.ACCOUNT_PROTECTED = "account_protected";
}, 263765, (e, t, i) => {
  "use strict";
  var a, r, s, o;
  Object.defineProperty(i, "__esModule", { value: true }), i.PasswordErrorCode = i.validatePassword = i.PASSWORD_MAX_LENGTH = i.PasswordValidationError = void 0, (s = a || (i.PasswordValidationError = a = {})).TOO_SHORT = "password_too_short", s.NO_UPPERCASE = "password_no_uppercase", s.NO_LOWERCASE = "password_no_lowercase", s.NO_NUMBER = "password_no_number", s.NO_SYMBOL = "password_no_symbol", s.TOO_LONG = "password_too_long", s.LEADING_OR_TRAILING_WHITESPACE = "password_leading_or_trailing_whitespace", i.PASSWORD_MAX_LENGTH = 256;
  let n = /^\s|\s$/;
  i.validatePassword = (e2) => {
    let t2 = [];
    return e2.length < 8 && t2.push(a.TOO_SHORT), e2.length > i.PASSWORD_MAX_LENGTH && t2.push(a.TOO_LONG), n.test(e2) && t2.push(a.LEADING_OR_TRAILING_WHITESPACE), e2.match(/[A-Z]/) || t2.push(a.NO_UPPERCASE), e2.match(/[a-z]/) || t2.push(a.NO_LOWERCASE), e2.match(/[0-9]/) || t2.push(a.NO_NUMBER), e2.match(/[\^$*.[\]{}()?"!@#%&/\\,><':;|_~`=+-]/) || t2.push(a.NO_SYMBOL), t2;
  }, (o = r || (i.PasswordErrorCode = r = {})).INCORRECT_PASSWORD_ENTERED = "incorrect_password_entered", o.PASSWORD_CHANGE_ERROR = "password_change_error";
}, 210738, (e, t, i) => {
  "use strict";
  var a, r, s, o, n, l;
  Object.defineProperty(i, "__esModule", { value: true }), i.SSOPhase = i.SSOErrorCode = i.SSOStatus = void 0, (o = a || (i.SSOStatus = a = {})).SSO_ENABLED = "sso_enabled", o.SSO_NOT_FOUND = "sso_not_found", o.SSO_ERROR = "sso_error", o.SSO_PROVIDER_ERROR = "sso_provider_error", o.SSO_UNVERIFIED_DOMAIN = "sso_unverified_domain", o.SSO_JIT_DISABLED_SCIM_ACTIVE = "sso_jit_disabled_scim_active", o.SSO_NO_WORKSPACE = "sso_no_workspace", o.SSO_WORKSPACE_ARCHIVED = "sso_workspace_archived", o.SSO_WORKSPACE_PENDING_DELETION = "sso_workspace_pending_deletion", o.SSO_WORKSPACE_DISABLED = "sso_workspace_disabled", o.SSO_PORTAL_ERROR = "sso_portal_error", o.SSO_SCIM_PORTAL_ERROR = "sso_scim_portal_error", o.AUDIT_LOG_ERROR = "audit_log_error", (n = r || (i.SSOErrorCode = r = {})).SSO_REQUIRED = "sso_required", n.SSO_REQUIRED_REDIRECT = "sso_required_redirect", n.SSO_REQUIRED_FOR_JOIN = "sso_required_for_join", n.SSO_REQUIRED__WORKSPACE_CAPTURE = "sso_required__workspace_capture", (l = s || (i.SSOPhase = s = {})).SSO_NOT_STARTED = "NOT_STARTED", l.SSO_PENDING_VERIFICATION = "PENDING_VERIFICATION", l.SSO_ACTIVE = "ACTIVE";
}, 25897, (e, t, i) => {
  "use strict";
  var a = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, i2, a2) {
    void 0 === a2 && (a2 = i2);
    var r2 = Object.getOwnPropertyDescriptor(t2, i2);
    (!r2 || ("get" in r2 ? !t2.__esModule : r2.writable || r2.configurable)) && (r2 = { enumerable: true, get: function() {
      return t2[i2];
    } }), Object.defineProperty(e2, a2, r2);
  } : function(e2, t2, i2, a2) {
    void 0 === a2 && (a2 = i2), e2[a2] = t2[i2];
  }), r = e.e && e.e.__exportStar || function(e2, t2) {
    for (var i2 in e2) "default" === i2 || Object.prototype.hasOwnProperty.call(t2, i2) || a(t2, e2, i2);
  };
  Object.defineProperty(i, "__esModule", { value: true }), r(e.r(449068), i);
}, 449068, (e, t, i) => {
  "use strict";
  Object.defineProperty(i, "__esModule", { value: true }), i.STYLE_CATEGORY_MAP = i.ALL_STYLE_KEYS = i.STYLE_REFERENCE_ENTRIES = i.STYLE_CATEGORIES = void 0, i.isValidStyleReferenceKey = function(e2) {
    return e2 in i.STYLE_CATEGORY_MAP;
  }, i.renderStyleReferenceCatalog = function() {
    var e2;
    let t2 = /* @__PURE__ */ new Map();
    for (let { key: a2, category: r } of i.STYLE_REFERENCE_ENTRIES) {
      let i2 = null != (e2 = t2.get(r)) ? e2 : [];
      i2.push(a2), t2.set(r, i2);
    }
    let a = [];
    for (let e3 of i.STYLE_CATEGORIES) {
      let i2 = t2.get(e3);
      i2 && 0 !== i2.length && a.push(`- ${e3}: ${i2.join(", ")}`);
    }
    return a.join("\n");
  }, i.STYLE_CATEGORIES = ["Scenic", "Realistic", "Minimal", "Playful", "Bold", "Abstract"], i.STYLE_REFERENCE_ENTRIES = [{ key: "narrative_illustration", category: "Scenic" }, { key: "classic_illustration", category: "Scenic" }, { key: "flat-corporate", category: "Minimal" }, { key: "technical_line", category: "Minimal" }, { key: "modern_editorial", category: "Scenic" }, { key: "magazine_editorial_cutout", category: "Bold" }, { key: "digital_collage", category: "Bold" }, { key: "isometric", category: "Playful" }, { key: "gouache_paint", category: "Playful" }, { key: "painterly-collage", category: "Playful" }, { key: "spot_color_line_drawing", category: "Minimal" }, { key: "doodle", category: "Playful" }, { key: "bold_poster_design", category: "Bold" }, { key: "continuous_line_art", category: "Minimal" }, { key: "watercolor_neat", category: "Playful" }, { key: "cutout_collage", category: "Bold" }, { key: "bauhaus_photomontage", category: "Bold" }, { key: "paper_cutout", category: "Playful" }, { key: "felt_craft_illustration", category: "Playful" }, { key: "foam_board_models", category: "Playful" }, { key: "neon_glow", category: "Bold" }, { key: "classic_photo", category: "Realistic" }, { key: "cinematic_photo", category: "Realistic" }, { key: "lifestyle_photo", category: "Realistic" }, { key: "editorial_photo", category: "Realistic" }, { key: "still_life_photo", category: "Realistic" }, { key: "abstract_waves", category: "Abstract" }, { key: "abstract_liquid_glass", category: "Abstract" }, { key: "abstract_mesh", category: "Abstract" }, { key: "abstract_paint_swirl", category: "Abstract" }], i.ALL_STYLE_KEYS = i.STYLE_REFERENCE_ENTRIES.map((e2) => e2.key), i.STYLE_CATEGORY_MAP = Object.fromEntries(i.STYLE_REFERENCE_ENTRIES.map((e2) => [e2.key, e2.category]));
}, 99981, (e, t, i) => {
  "use strict";
  var a, r;
  Object.defineProperty(i, "__esModule", { value: true }), i.WorkspaceErrorCode = void 0, (r = a || (i.WorkspaceErrorCode = a = {})).OTHER_WORKSPACE_MEMBER = "other_workspace_member", r.PAID_WORKSPACE_JOIN_LINK_BLOCKED = "paid_workspace_join_link_blocked";
}]);
