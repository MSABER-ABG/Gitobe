"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[70793], { 44020: (t, e, n) => {
  n.d(e, { BN: () => p, Ej: () => h, UU: () => m, cY: () => d, we: () => s });
  var r = n(53563), o = n(53239), i = n(37034), u = "undefined" != typeof document ? o.useLayoutEffect : function() {
  };
  function a(t2, e2) {
    let n2, r2, o2;
    if (t2 === e2) return true;
    if (typeof t2 != typeof e2) return false;
    if ("function" == typeof t2 && t2.toString() === e2.toString()) return true;
    if (t2 && e2 && "object" == typeof t2) {
      if (Array.isArray(t2)) {
        if ((n2 = t2.length) !== e2.length) return false;
        for (r2 = n2; 0 != r2--; ) if (!a(t2[r2], e2[r2])) return false;
        return true;
      }
      if ((n2 = (o2 = Object.keys(t2)).length) !== Object.keys(e2).length) return false;
      for (r2 = n2; 0 != r2--; ) if (!{}.hasOwnProperty.call(e2, o2[r2])) return false;
      for (r2 = n2; 0 != r2--; ) {
        let n3 = o2[r2];
        if (("_owner" !== n3 || !t2.$$typeof) && !a(t2[n3], e2[n3])) return false;
      }
      return true;
    }
    return t2 != t2 && e2 != e2;
  }
  function l(t2) {
    return "undefined" == typeof window ? 1 : (t2.ownerDocument.defaultView || window).devicePixelRatio || 1;
  }
  function c(t2, e2) {
    let n2 = l(t2);
    return Math.round(e2 * n2) / n2;
  }
  function f(t2) {
    let e2 = o.useRef(t2);
    return u(() => {
      e2.current = t2;
    }), e2;
  }
  function s(t2) {
    void 0 === t2 && (t2 = {});
    let { placement: e2 = "bottom", strategy: n2 = "absolute", middleware: s2 = [], platform: d2, elements: { reference: p2, floating: m2 } = {}, transform: h2 = true, whileElementsMounted: v, open: y } = t2, [g, b] = o.useState({ x: 0, y: 0, strategy: n2, placement: e2, middlewareData: {}, isPositioned: false }), [w, S] = o.useState(s2);
    a(w, s2) || S(s2);
    let [E, R] = o.useState(null), [N, x] = o.useState(null), A = o.useCallback((t3) => {
      t3 !== D.current && (D.current = t3, R(t3));
    }, []), C = o.useCallback((t3) => {
      t3 !== P.current && (P.current = t3, x(t3));
    }, []), T = p2 || E, k = m2 || N, D = o.useRef(null), P = o.useRef(null), L = o.useRef(g), I = null != v, O = f(v), M = f(d2), U = f(y), j = o.useCallback(() => {
      if (!D.current || !P.current) return;
      let t3 = { placement: e2, strategy: n2, middleware: w };
      M.current && (t3.platform = M.current), (0, r.rD)(D.current, P.current, t3).then((t4) => {
        let e3 = { ...t4, isPositioned: false !== U.current };
        F.current && !a(L.current, e3) && (L.current = e3, i.flushSync(() => {
          b(e3);
        }));
      });
    }, [w, e2, n2, M, U]);
    u(() => {
      false === y && L.current.isPositioned && (L.current.isPositioned = false, b((t3) => ({ ...t3, isPositioned: false })));
    }, [y]);
    let F = o.useRef(false);
    u(() => (F.current = true, () => {
      F.current = false;
    }), []), u(() => {
      if (T && (D.current = T), k && (P.current = k), T && k) {
        if (O.current) return O.current(T, k, j);
        j();
      }
    }, [T, k, j, O, I]);
    let _ = o.useMemo(() => ({ reference: D, floating: P, setReference: A, setFloating: C }), [A, C]), q = o.useMemo(() => ({ reference: T, floating: k }), [T, k]), $ = o.useMemo(() => {
      let t3 = { position: n2, left: 0, top: 0 };
      if (!q.floating) return t3;
      let e3 = c(q.floating, g.x), r2 = c(q.floating, g.y);
      return h2 ? { ...t3, transform: "translate(" + e3 + "px, " + r2 + "px)", ...l(q.floating) >= 1.5 && { willChange: "transform" } } : { position: n2, left: e3, top: r2 };
    }, [n2, h2, q.floating, g.x, g.y]);
    return o.useMemo(() => ({ ...g, update: j, refs: _, elements: q, floatingStyles: $ }), [g, j, _, q, $]);
  }
  let d = (t2, e2) => ({ ...(0, r.cY)(t2), options: [t2, e2] }), p = (t2, e2) => ({ ...(0, r.BN)(t2), options: [t2, e2] }), m = (t2, e2) => ({ ...(0, r.UU)(t2), options: [t2, e2] }), h = (t2, e2) => ({ ...(0, r.Ej)(t2), options: [t2, e2] });
}, 48995: (t, e, n) => {
  function r() {
    return "undefined" != typeof window;
  }
  function o(t2) {
    return a(t2) ? (t2.nodeName || "").toLowerCase() : "#document";
  }
  function i(t2) {
    var e2;
    return (null == t2 || null == (e2 = t2.ownerDocument) ? void 0 : e2.defaultView) || window;
  }
  function u(t2) {
    var e2;
    return null == (e2 = (a(t2) ? t2.ownerDocument : t2.document) || window.document) ? void 0 : e2.documentElement;
  }
  function a(t2) {
    return !!r() && (t2 instanceof Node || t2 instanceof i(t2).Node);
  }
  function l(t2) {
    return !!r() && (t2 instanceof Element || t2 instanceof i(t2).Element);
  }
  function c(t2) {
    return !!r() && (t2 instanceof HTMLElement || t2 instanceof i(t2).HTMLElement);
  }
  function f(t2) {
    return !!r() && "undefined" != typeof ShadowRoot && (t2 instanceof ShadowRoot || t2 instanceof i(t2).ShadowRoot);
  }
  n.d(e, { $4: () => C, CP: () => A, L9: () => x, Ll: () => a, Lv: () => m, Ng: () => f, Tc: () => E, Tf: () => v, ZU: () => d, _m: () => T, ep: () => u, eu: () => N, gJ: () => S, mq: () => o, sQ: () => w, sb: () => c, v9: () => function t2(e2, n2, r2) {
    var o2;
    void 0 === n2 && (n2 = []), void 0 === r2 && (r2 = true);
    let u2 = (function t3(e3) {
      let n3 = C(e3);
      return N(n3) ? e3.ownerDocument ? e3.ownerDocument.body : e3.body : c(n3) && d(n3) ? n3 : t3(n3);
    })(e2), a2 = u2 === (null == (o2 = e2.ownerDocument) ? void 0 : o2.body), l2 = i(u2);
    if (a2) {
      let e3 = T(l2);
      return n2.concat(l2, l2.visualViewport || [], d(u2) ? u2 : [], e3 && r2 ? t2(e3) : []);
    }
    return n2.concat(u2, t2(u2, [], r2));
  }, vq: () => l, zk: () => i });
  let s = /* @__PURE__ */ new Set(["inline", "contents"]);
  function d(t2) {
    let { overflow: e2, overflowX: n2, overflowY: r2, display: o2 } = x(t2);
    return /auto|scroll|overlay|hidden|clip/.test(e2 + r2 + n2) && !s.has(o2);
  }
  let p = /* @__PURE__ */ new Set(["table", "td", "th"]);
  function m(t2) {
    return p.has(o(t2));
  }
  let h = [":popover-open", ":modal"];
  function v(t2) {
    return h.some((e2) => {
      try {
        return t2.matches(e2);
      } catch (t3) {
        return false;
      }
    });
  }
  let y = ["transform", "translate", "scale", "rotate", "perspective"], g = ["transform", "translate", "scale", "rotate", "perspective", "filter"], b = ["paint", "layout", "strict", "content"];
  function w(t2) {
    let e2 = E(), n2 = l(t2) ? x(t2) : t2;
    return y.some((t3) => !!n2[t3] && "none" !== n2[t3]) || !!n2.containerType && "normal" !== n2.containerType || !e2 && !!n2.backdropFilter && "none" !== n2.backdropFilter || !e2 && !!n2.filter && "none" !== n2.filter || g.some((t3) => (n2.willChange || "").includes(t3)) || b.some((t3) => (n2.contain || "").includes(t3));
  }
  function S(t2) {
    let e2 = C(t2);
    for (; c(e2) && !N(e2); ) {
      if (w(e2)) return e2;
      if (v(e2)) break;
      e2 = C(e2);
    }
    return null;
  }
  function E() {
    return "undefined" != typeof CSS && !!CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
  }
  let R = /* @__PURE__ */ new Set(["html", "body", "#document"]);
  function N(t2) {
    return R.has(o(t2));
  }
  function x(t2) {
    return i(t2).getComputedStyle(t2);
  }
  function A(t2) {
    return l(t2) ? { scrollLeft: t2.scrollLeft, scrollTop: t2.scrollTop } : { scrollLeft: t2.scrollX, scrollTop: t2.scrollY };
  }
  function C(t2) {
    if ("html" === o(t2)) return t2;
    let e2 = t2.assignedSlot || t2.parentNode || f(t2) && t2.host || u(t2);
    return f(e2) ? e2.host : e2;
  }
  function T(t2) {
    return t2.parent && Object.getPrototypeOf(t2.parent) ? t2.frameElement : null;
  }
}, 81354: (t, e, n) => {
  n.d(e, { RS: () => U, gR: () => j, N: () => tn, yV: () => tr, YE: () => $, nd: () => z, vF: () => K, CM: () => function t2(e2, n2, r2) {
    return void 0 === r2 && (r2 = true), e2.filter((t3) => {
      var e3;
      return t3.parentId === n2 && (!r2 || (null == (e3 = t3.context) ? void 0 : e3.open));
    }).flatMap((n3) => [n3, ...t2(e2, n3.id, r2)]);
  }, XJ: () => tt, EW: () => F, F2: () => _, cX: () => O, Go: () => X, Qp: () => te, O_: () => B, tZ: () => q, nr: () => I, $u: () => V, em: () => Y, Jt: () => Q, SE: () => G, OS: () => J });
  var r = n(48995), o = n(53239), i = n.t(o, 2), u = 'input:not([inert]),select:not([inert]),textarea:not([inert]),a[href]:not([inert]),button:not([inert]),[tabindex]:not(slot):not([inert]),audio[controls]:not([inert]),video[controls]:not([inert]),[contenteditable]:not([contenteditable="false"]):not([inert]),details>summary:first-of-type:not([inert]),details:not([inert])', a = "undefined" == typeof Element, l = a ? function() {
  } : Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector, c = !a && Element.prototype.getRootNode ? function(t2) {
    var e2;
    return null == t2 || null == (e2 = t2.getRootNode) ? void 0 : e2.call(t2);
  } : function(t2) {
    return null == t2 ? void 0 : t2.ownerDocument;
  }, f = function t2(e2, n2) {
    void 0 === n2 && (n2 = true);
    var r2, o2 = null == e2 || null == (r2 = e2.getAttribute) ? void 0 : r2.call(e2, "inert");
    return "" === o2 || "true" === o2 || n2 && e2 && t2(e2.parentNode);
  }, s = function(t2) {
    var e2, n2 = null == t2 || null == (e2 = t2.getAttribute) ? void 0 : e2.call(t2, "contenteditable");
    return "" === n2 || "true" === n2;
  }, d = function(t2, e2, n2) {
    if (f(t2)) return [];
    var r2 = Array.prototype.slice.apply(t2.querySelectorAll(u));
    return e2 && l.call(t2, u) && r2.unshift(t2), r2 = r2.filter(n2);
  }, p = function t2(e2, n2, r2) {
    for (var o2 = [], i2 = Array.from(e2); i2.length; ) {
      var a2 = i2.shift();
      if (!f(a2, false)) if ("SLOT" === a2.tagName) {
        var c2 = a2.assignedElements(), s2 = t2(c2.length ? c2 : a2.children, true, r2);
        r2.flatten ? o2.push.apply(o2, s2) : o2.push({ scopeParent: a2, candidates: s2 });
      } else {
        l.call(a2, u) && r2.filter(a2) && (n2 || !e2.includes(a2)) && o2.push(a2);
        var d2 = a2.shadowRoot || "function" == typeof r2.getShadowRoot && r2.getShadowRoot(a2), p2 = !f(d2, false) && (!r2.shadowRootFilter || r2.shadowRootFilter(a2));
        if (d2 && p2) {
          var m2 = t2(true === d2 ? a2.children : d2.children, true, r2);
          r2.flatten ? o2.push.apply(o2, m2) : o2.push({ scopeParent: a2, candidates: m2 });
        } else i2.unshift.apply(i2, a2.children);
      }
    }
    return o2;
  }, m = function(t2) {
    return !isNaN(parseInt(t2.getAttribute("tabindex"), 10));
  }, h = function(t2) {
    if (!t2) throw Error("No node provided");
    return t2.tabIndex < 0 && (/^(AUDIO|VIDEO|DETAILS)$/.test(t2.tagName) || s(t2)) && !m(t2) ? 0 : t2.tabIndex;
  }, v = function(t2, e2) {
    var n2 = h(t2);
    return n2 < 0 && e2 && !m(t2) ? 0 : n2;
  }, y = function(t2, e2) {
    return t2.tabIndex === e2.tabIndex ? t2.documentOrder - e2.documentOrder : t2.tabIndex - e2.tabIndex;
  }, g = function(t2) {
    return "INPUT" === t2.tagName;
  }, b = function(t2, e2) {
    for (var n2 = 0; n2 < t2.length; n2++) if (t2[n2].checked && t2[n2].form === e2) return t2[n2];
  }, w = function(t2) {
    if (!t2.name) return true;
    var e2, n2 = t2.form || c(t2), r2 = function(t3) {
      return n2.querySelectorAll('input[type="radio"][name="' + t3 + '"]');
    };
    if ("undefined" != typeof window && void 0 !== window.CSS && "function" == typeof window.CSS.escape) e2 = r2(window.CSS.escape(t2.name));
    else try {
      e2 = r2(t2.name);
    } catch (t3) {
      return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s", t3.message), false;
    }
    var o2 = b(e2, t2.form);
    return !o2 || o2 === t2;
  }, S = function(t2) {
    return g(t2) && "radio" === t2.type && !w(t2);
  }, E = function(t2) {
    var e2, n2, r2, o2, i2, u2, a2, l2 = t2 && c(t2), f2 = null == (e2 = l2) ? void 0 : e2.host, s2 = false;
    if (l2 && l2 !== t2) for (s2 = !!(null != (n2 = f2) && null != (r2 = n2.ownerDocument) && r2.contains(f2) || null != t2 && null != (o2 = t2.ownerDocument) && o2.contains(t2)); !s2 && f2; ) s2 = !!(null != (u2 = f2 = null == (i2 = l2 = c(f2)) ? void 0 : i2.host) && null != (a2 = u2.ownerDocument) && a2.contains(f2));
    return s2;
  }, R = function(t2) {
    var e2 = t2.getBoundingClientRect(), n2 = e2.width, r2 = e2.height;
    return 0 === n2 && 0 === r2;
  }, N = function(t2, e2) {
    var n2 = e2.displayCheck, r2 = e2.getShadowRoot;
    if ("hidden" === getComputedStyle(t2).visibility) return true;
    var o2 = l.call(t2, "details>summary:first-of-type") ? t2.parentElement : t2;
    if (l.call(o2, "details:not([open]) *")) return true;
    if (n2 && "full" !== n2 && "legacy-full" !== n2) {
      if ("non-zero-area" === n2) return R(t2);
    } else {
      if ("function" == typeof r2) {
        for (var i2 = t2; t2; ) {
          var u2 = t2.parentElement, a2 = c(t2);
          if (u2 && !u2.shadowRoot && true === r2(u2)) return R(t2);
          t2 = t2.assignedSlot ? t2.assignedSlot : u2 || a2 === t2.ownerDocument ? u2 : a2.host;
        }
        t2 = i2;
      }
      if (E(t2)) return !t2.getClientRects().length;
      if ("legacy-full" !== n2) return true;
    }
    return false;
  }, x = function(t2) {
    if (/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(t2.tagName)) for (var e2 = t2.parentElement; e2; ) {
      if ("FIELDSET" === e2.tagName && e2.disabled) {
        for (var n2 = 0; n2 < e2.children.length; n2++) {
          var r2 = e2.children.item(n2);
          if ("LEGEND" === r2.tagName) return !!l.call(e2, "fieldset[disabled] *") || !r2.contains(t2);
        }
        return true;
      }
      e2 = e2.parentElement;
    }
    return false;
  }, A = function(t2, e2) {
    return !(e2.disabled || f(e2) || g(e2) && "hidden" === e2.type || N(e2, t2) || "DETAILS" === e2.tagName && Array.prototype.slice.apply(e2.children).some(function(t3) {
      return "SUMMARY" === t3.tagName;
    }) || x(e2));
  }, C = function(t2, e2) {
    return !(S(e2) || 0 > h(e2)) && !!A(t2, e2);
  }, T = function(t2) {
    var e2 = parseInt(t2.getAttribute("tabindex"), 10);
    return !!isNaN(e2) || !!(e2 >= 0);
  }, k = function t2(e2) {
    var n2 = [], r2 = [];
    return e2.forEach(function(e3, o2) {
      var i2 = !!e3.scopeParent, u2 = i2 ? e3.scopeParent : e3, a2 = v(u2, i2), l2 = i2 ? t2(e3.candidates) : u2;
      0 === a2 ? i2 ? n2.push.apply(n2, l2) : n2.push(u2) : r2.push({ documentOrder: o2, tabIndex: a2, item: e3, isScope: i2, content: l2 });
    }), r2.sort(y).reduce(function(t3, e3) {
      return e3.isScope ? t3.push.apply(t3, e3.content) : t3.push(e3.content), t3;
    }, []).concat(n2);
  }, D = function(t2, e2) {
    var n2;
    return k((e2 = e2 || {}).getShadowRoot ? p([t2], e2.includeContainer, { filter: C.bind(null, e2), flatten: false, getShadowRoot: e2.getShadowRoot, shadowRootFilter: T }) : d(t2, e2.includeContainer, C.bind(null, e2)));
  };
  function P() {
    let t2 = navigator.userAgentData;
    return null != t2 && t2.platform ? t2.platform : navigator.platform;
  }
  function L() {
    let t2 = navigator.userAgentData;
    return t2 && Array.isArray(t2.brands) ? t2.brands.map((t3) => {
      let { brand: e2, version: n2 } = t3;
      return e2 + "/" + n2;
    }).join(" ") : navigator.userAgent;
  }
  function I() {
    return /apple/i.test(navigator.vendor);
  }
  function O() {
    return P().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
  }
  let M = "data-floating-ui-focusable";
  function U(t2) {
    let e2 = t2.activeElement;
    for (; (null == (n2 = e2) || null == (n2 = n2.shadowRoot) ? void 0 : n2.activeElement) != null; ) {
      var n2;
      e2 = e2.shadowRoot.activeElement;
    }
    return e2;
  }
  function j(t2, e2) {
    if (!t2 || !e2) return false;
    let n2 = null == e2.getRootNode ? void 0 : e2.getRootNode();
    if (t2.contains(e2)) return true;
    if (n2 && (0, r.Ng)(n2)) {
      let n3 = e2;
      for (; n3; ) {
        if (t2 === n3) return true;
        n3 = n3.parentNode || n3.host;
      }
    }
    return false;
  }
  function F(t2) {
    return "composedPath" in t2 ? t2.composedPath()[0] : t2.target;
  }
  function _(t2, e2) {
    return null != e2 && ("composedPath" in t2 ? t2.composedPath().includes(e2) : null != t2.target && e2.contains(t2.target));
  }
  function q(t2) {
    return t2.matches("html,body");
  }
  function $(t2) {
    return (null == t2 ? void 0 : t2.ownerDocument) || document;
  }
  function V(t2) {
    return (0, r.sb)(t2) && t2.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
  }
  function Y(t2) {
    if (!t2 || L().includes("jsdom/")) return true;
    try {
      return t2.matches(":focus-visible");
    } catch (t3) {
      return true;
    }
  }
  function z(t2) {
    return t2 ? t2.hasAttribute(M) ? t2 : t2.querySelector("[" + M + "]") || t2 : null;
  }
  function B(t2) {
    return "nativeEvent" in t2;
  }
  function X(t2, e2) {
    let n2 = ["mouse", "pen"];
    return e2 || n2.push("", void 0), n2.includes(t2);
  }
  var J = "undefined" != typeof document ? o.useLayoutEffect : function() {
  };
  function G(t2) {
    let e2 = o.useRef(t2);
    return J(() => {
      e2.current = t2;
    }), e2;
  }
  let H = { ...i }.useInsertionEffect || ((t2) => t2());
  function Q(t2) {
    let e2 = o.useRef(() => {
    });
    return H(() => {
      e2.current = t2;
    }), o.useCallback(function() {
      for (var t3 = arguments.length, n2 = Array(t3), r2 = 0; r2 < t3; r2++) n2[r2] = arguments[r2];
      return null == e2.current ? void 0 : e2.current(...n2);
    }, []);
  }
  let W = () => ({ getShadowRoot: true, displayCheck: "function" == typeof ResizeObserver && ResizeObserver.toString().includes("[native code]") ? "full" : "none" });
  function Z(t2, e2) {
    let n2 = D(t2, W()), r2 = n2.length;
    if (0 === r2) return;
    let o2 = U($(t2)), i2 = n2.indexOf(o2);
    return n2[-1 === i2 ? 1 === e2 ? 0 : r2 - 1 : i2 + e2];
  }
  function K(t2) {
    return Z($(t2).body, 1) || t2;
  }
  function tt(t2) {
    return Z($(t2).body, -1) || t2;
  }
  function te(t2, e2) {
    let n2 = e2 || t2.currentTarget, r2 = t2.relatedTarget;
    return !r2 || !j(n2, r2);
  }
  function tn(t2) {
    D(t2, W()).forEach((t3) => {
      t3.dataset.tabindex = t3.getAttribute("tabindex") || "", t3.setAttribute("tabindex", "-1");
    });
  }
  function tr(t2) {
    t2.querySelectorAll("[data-tabindex]").forEach((t3) => {
      let e2 = t3.dataset.tabindex;
      delete t3.dataset.tabindex, e2 ? t3.setAttribute("tabindex", e2) : t3.removeAttribute("tabindex");
    });
  }
} }]);
