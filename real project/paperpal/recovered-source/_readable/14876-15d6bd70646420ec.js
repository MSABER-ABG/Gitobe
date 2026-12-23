"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[14876], { 5795: (e, t, n) => {
  n.d(t, { I: () => u });
  var r = n(53239), o = n(92214), i = n(34589);
  function u() {
    i.r.current || (0, o.U)();
    let [e2] = (0, r.useState)(i.O.current);
    return e2;
  }
}, 6823: (e, t, n) => {
  n.d(t, { A: () => d });
  var r = n(61706), o = n(66744), i = n(78999), u = n(4713), a = n(93451), l = { ceil: Math.ceil, round: Math.round, floor: Math.floor, trunc: function(e2) {
    return e2 < 0 ? Math.ceil(e2) : Math.floor(e2);
  } }, c = n(65121);
  function s(e2, t2) {
    if (null == e2) throw TypeError("assign requires that input parameter not be null or undefined");
    for (var n2 in t2) Object.prototype.hasOwnProperty.call(t2, n2) && (e2[n2] = t2[n2]);
    return e2;
  }
  var f = n(55234);
  function d(e2, t2) {
    return (0, a.A)(1, arguments), (function(e3, t3, n2) {
      (0, a.A)(2, arguments);
      var d2, p, m, v, h, y = (0, r.q)(), b = null != (d2 = null != (p = null == n2 ? void 0 : n2.locale) ? p : y.locale) ? d2 : c.A;
      if (!b.formatDistance) throw RangeError("locale must contain formatDistance property");
      var g = (0, o.A)(e3, t3);
      if (isNaN(g)) throw RangeError("Invalid time value");
      var E = s(s({}, n2), { addSuffix: !!(null == n2 ? void 0 : n2.addSuffix), comparison: g });
      g > 0 ? (m = (0, u.A)(t3), v = (0, u.A)(e3)) : (m = (0, u.A)(e3), v = (0, u.A)(t3));
      var C = (function(e4, t4, n3) {
        (0, a.A)(2, arguments);
        var r2, o2 = (function(e5, t5) {
          return (0, a.A)(2, arguments), (0, u.A)(e5).getTime() - (0, u.A)(t5).getTime();
        })(e4, t4) / 1e3;
        return ((r2 = null == n3 ? void 0 : n3.roundingMethod) ? l[r2] : l.trunc)(o2);
      })(v, m), S = Math.round((C - ((0, f.A)(v) - (0, f.A)(m)) / 1e3) / 60);
      if (S < 2) if (null != n2 && n2.includeSeconds) if (C < 5) return b.formatDistance("lessThanXSeconds", 5, E);
      else if (C < 10) return b.formatDistance("lessThanXSeconds", 10, E);
      else if (C < 20) return b.formatDistance("lessThanXSeconds", 20, E);
      else if (C < 40) return b.formatDistance("halfAMinute", 0, E);
      else if (C < 60) return b.formatDistance("lessThanXMinutes", 1, E);
      else return b.formatDistance("xMinutes", 1, E);
      else if (0 === S) return b.formatDistance("lessThanXMinutes", 1, E);
      else return b.formatDistance("xMinutes", S, E);
      if (S < 45) return b.formatDistance("xMinutes", S, E);
      if (S < 90) return b.formatDistance("aboutXHours", 1, E);
      if (S < 1440) {
        var w = Math.round(S / 60);
        return b.formatDistance("aboutXHours", w, E);
      }
      if (S < 2520) return b.formatDistance("xDays", 1, E);
      else if (S < 43200) {
        var x = Math.round(S / 1440);
        return b.formatDistance("xDays", x, E);
      } else if (S < 86400) return h = Math.round(S / 43200), b.formatDistance("aboutXMonths", h, E);
      if ((h = (0, i.A)(v, m)) < 12) {
        var D = Math.round(S / 43200);
        return b.formatDistance("xMonths", D, E);
      }
      var O = h % 12, R = Math.floor(h / 12);
      return O < 3 ? b.formatDistance("aboutXYears", R, E) : O < 9 ? b.formatDistance("overXYears", R, E) : b.formatDistance("almostXYears", R + 1, E);
    })(e2, Date.now(), t2);
  }
}, 16880: (e, t, n) => {
  n.d(t, { A: () => r });
  function r() {
    return (r = Object.assign ? Object.assign.bind() : function(e2) {
      for (var t2 = 1; t2 < arguments.length; t2++) {
        var n2 = arguments[t2];
        for (var r2 in n2) ({}).hasOwnProperty.call(n2, r2) && (e2[r2] = n2[r2]);
      }
      return e2;
    }).apply(null, arguments);
  }
}, 19136: (e, t, n) => {
  n.d(t, { f: () => o });
  var r = n(56650);
  function o() {
    return (0, r.T)(i, arguments);
  }
  var i = function(e2, t2) {
    return e2.join(t2);
  };
}, 46087: (e, t, n) => {
  n.d(t, { T: () => o });
  var r = n(53239);
  function o(e2) {
    let [t2, n2] = (function(e3, t3, n3) {
      let [o3, i2] = (0, r.useState)(e3 || t3), u2 = (0, r.useRef)(void 0 !== e3), a = void 0 !== e3;
      (0, r.useEffect)(() => {
        let e4 = u2.current;
        e4 !== a && console.warn(`WARN: A component changed from ${e4 ? "controlled" : "uncontrolled"} to ${a ? "controlled" : "uncontrolled"}.`), u2.current = a;
      }, [a]);
      let l = a ? e3 : o3, c = (0, r.useCallback)((e4, ...t4) => {
        let r2 = (e5, ...t5) => {
          n3 && !Object.is(l, e5) && n3(e5, ...t5), a || (l = e5);
        };
        "function" == typeof e4 ? (console.warn("We can not support a function callback. See Github Issues for details https://github.com/adobe/react-spectrum/issues/2320"), i2((n4, ...o4) => {
          let i3 = e4(a ? l : n4, ...o4);
          return (r2(i3, ...t4), a) ? n4 : i3;
        })) : (a || i2(e4), r2(e4, ...t4));
      }, [a, l, n3]);
      return [l, c];
    })(e2.isOpen, e2.defaultOpen || false, e2.onOpenChange), o2 = (0, r.useCallback)(() => {
      n2(true);
    }, [n2]), i = (0, r.useCallback)(() => {
      n2(false);
    }, [n2]), u = (0, r.useCallback)(() => {
      n2(!t2);
    }, [n2, t2]);
    return { isOpen: t2, setOpen: n2, open: o2, close: i, toggle: u };
  }
}, 51049: (e, t, n) => {
  n.d(t, { C1: () => eb, bL: () => ey });
  var r = n(53239), o = n.t(r, 2), i = Object.defineProperty, u = (e2, t2) => i(e2, "name", { value: t2, configurable: true });
  function a(e2, t2) {
    if ("function" == typeof e2) return e2(t2);
    null != e2 && (e2.current = t2);
  }
  function l(...e2) {
    return (t2) => {
      let n2 = false, r2 = e2.map((e3) => {
        let r3 = a(e3, t2);
        return n2 || "function" != typeof r3 || (n2 = true), r3;
      });
      if (n2) return () => {
        for (let t3 = 0; t3 < r2.length; t3++) {
          let n3 = r2[t3];
          "function" == typeof n3 ? n3() : a(e2[t3], null);
        }
      };
    };
  }
  function c(...e2) {
    return r.useCallback(l(...e2), e2);
  }
  u(a, "setRef"), u(l, "composeRefs"), u(c, "useComposedRefs");
  var s = n(80263), f = Object.defineProperty, d = (e2, t2) => f(e2, "name", { value: t2, configurable: true });
  function p(e2, t2 = []) {
    let n2 = [];
    function o2(t3, o3) {
      let i3 = r.createContext(o3);
      i3.displayName = t3 + "Context";
      let u2 = n2.length;
      n2 = [...n2, o3];
      let a2 = d((t4) => {
        let { scope: n3, children: o4, ...a3 } = t4, l3 = n3?.[e2]?.[u2] || i3, c2 = r.useMemo(() => a3, Object.values(a3));
        return (0, s.jsx)(l3.Provider, { value: c2, children: o4 });
      }, "Provider");
      function l2(n3, a3, c2 = {}) {
        let { optional: s2 = false } = c2, f2 = a3?.[e2]?.[u2] || i3, d2 = r.useContext(f2);
        if (d2) return d2;
        if (void 0 !== o3) return o3;
        if (!s2) throw Error(`\`${n3}\` must be used within \`${t3}\``);
      }
      return a2.displayName = t3 + "Provider", d(l2, "useContext"), [a2, l2];
    }
    d(o2, "createContext");
    let i2 = d(() => {
      let t3 = n2.map((e3) => r.createContext(e3));
      return d(function(n3) {
        let o3 = n3?.[e2] || t3;
        return r.useMemo(() => ({ [`__scope${e2}`]: { ...n3, [e2]: o3 } }), [n3, o3]);
      }, "useScope");
    }, "createScope");
    return i2.scopeName = e2, [o2, m(i2, ...t2)];
  }
  function m(...e2) {
    let t2 = e2[0];
    if (1 === e2.length) return t2;
    let n2 = d(() => {
      let n3 = e2.map((e3) => ({ useScope: e3(), scopeName: e3.scopeName }));
      return d(function(e3) {
        let o2 = n3.reduce((t3, { useScope: n4, scopeName: r2 }) => {
          let o3 = n4(e3)[`__scope${r2}`];
          return { ...t3, ...o3 };
        }, {});
        return r.useMemo(() => ({ [`__scope${t2.scopeName}`]: o2 }), [o2]);
      }, "useComposedScopes");
    }, "createScope");
    return n2.scopeName = t2.scopeName, n2;
  }
  d(function(e2, t2) {
    let n2 = r.createContext(t2);
    n2.displayName = e2 + "Context";
    let o2 = d((e3) => {
      let { children: t3, ...o3 } = e3, i3 = r.useMemo(() => o3, Object.values(o3));
      return (0, s.jsx)(n2.Provider, { value: i3, children: t3 });
    }, "Provider");
    function i2(o3, u2 = {}) {
      let { optional: a2 = false } = u2, l2 = r.useContext(n2);
      if (l2) return l2;
      if (void 0 !== t2) return t2;
      if (!a2) throw Error(`\`${o3}\` must be used within \`${e2}\``);
    }
    return o2.displayName = e2 + "Provider", d(i2, "useContext"), [o2, i2];
  }, "createContext"), d(p, "createContextScope"), d(m, "composeContextScopes");
  var v = Object.defineProperty, h = (e2, t2) => v(e2, "name", { value: t2, configurable: true }), y = !!("undefined" != typeof window && window.document && window.document.createElement);
  function b(e2, t2, { checkForDefaultPrevented: n2 = true } = {}) {
    return h(function(r2) {
      if (e2?.(r2), false === n2 || !r2 || !r2.defaultPrevented) return t2?.(r2);
    }, "handleEvent");
  }
  function g(e2) {
    if (!y) throw Error("Cannot access document outside of the DOM");
    return e2?.ownerDocument ?? document;
  }
  function E(e2) {
    return "IFRAME" === e2.tagName;
  }
  h(b, "composeEventHandlers"), h(function(e2) {
    if (!y) throw Error("Cannot access window outside of the DOM");
    return e2?.ownerDocument?.defaultView ?? window;
  }, "getOwnerWindow"), h(g, "getOwnerDocument"), h(function e2(t2, n2 = false) {
    let { activeElement: r2 } = g(t2);
    if (!r2?.nodeName) return null;
    if (E(r2) && r2.contentDocument) return e2(r2.contentDocument.body, n2);
    if (n2) {
      let e3 = r2.getAttribute("aria-activedescendant");
      if (e3) {
        let t3 = g(r2).getElementById(e3);
        if (t3) return t3;
      }
    }
    return r2;
  }, "getActiveElement"), h(E, "isFrame");
  var C = globalThis?.document ? r.useLayoutEffect : () => {
  }, S = Object.defineProperty, w = o[" useEffectEvent ".trim().toString()], x = o[" useInsertionEffect ".trim().toString()];
  function D(e2) {
    if ("function" == typeof w) return w(e2);
    let t2 = r.useRef(() => {
      throw Error("Cannot call an event handler while rendering.");
    });
    return "function" == typeof x ? x(() => {
      t2.current = e2;
    }) : C(() => {
      t2.current = e2;
    }), r.useMemo(() => (...e3) => t2.current?.(...e3), []);
  }
  S(D, "name", { value: "useEffectEvent", configurable: true });
  var O = Object.defineProperty, R = (e2, t2) => O(e2, "name", { value: t2, configurable: true }), k = o[" useInsertionEffect ".trim().toString()] || C;
  function N({ prop: e2, defaultProp: t2, onChange: n2 = R(() => {
  }, "onChange"), caller: o2 }) {
    let [i2, u2, a2] = A({ defaultProp: t2, onChange: n2 }), l2 = void 0 !== e2, c2 = l2 ? e2 : i2;
    return [c2, r.useCallback((t3) => {
      if (l2) {
        let n3 = M(t3) ? t3(e2) : t3;
        n3 !== e2 && a2.current?.(n3);
      } else u2(t3);
    }, [l2, e2, u2, a2])];
  }
  function A({ defaultProp: e2, onChange: t2 }) {
    let [n2, o2] = r.useState(e2), i2 = r.useRef(n2), u2 = r.useRef(t2);
    return k(() => {
      u2.current = t2;
    }, [t2]), r.useEffect(() => {
      i2.current !== n2 && (u2.current?.(n2), i2.current = n2);
    }, [n2, i2]), [n2, o2, u2];
  }
  function M(e2) {
    return "function" == typeof e2;
  }
  R(N, "useControllableState"), R(A, "useUncontrolledState"), R(M, "isFunction");
  var P = /* @__PURE__ */ Symbol("RADIX:SYNC_STATE");
  function j(e2) {
    let [t2, n2] = r.useState(void 0);
    return C(() => {
      if (e2) {
        n2({ width: e2.offsetWidth, height: e2.offsetHeight });
        let t3 = new ResizeObserver((t4) => {
          let r2, o2;
          if (!Array.isArray(t4) || !t4.length) return;
          let i2 = t4[0];
          if ("borderBoxSize" in i2) {
            let e3 = i2.borderBoxSize, t5 = Array.isArray(e3) ? e3[0] : e3;
            r2 = t5.inlineSize, o2 = t5.blockSize;
          } else r2 = e2.offsetWidth, o2 = e2.offsetHeight;
          n2({ width: r2, height: o2 });
        });
        return t3.observe(e2, { box: "border-box" }), () => t3.unobserve(e2);
      }
      n2(void 0);
    }, [e2]), t2;
  }
  R(function(e2, t2, n2, o2) {
    let { prop: i2, defaultProp: u2, onChange: a2, caller: l2 } = t2, c2 = void 0 !== i2, s2 = D(a2), f2 = [{ ...n2, state: u2 }];
    o2 && f2.push(o2);
    let [d2, p2] = r.useReducer((t3, n3) => {
      if (n3.type === P) return { ...t3, state: n3.state };
      let r2 = e2(t3, n3);
      return c2 && !Object.is(r2.state, t3.state) && s2(r2.state), r2;
    }, ...f2), m2 = d2.state, v2 = r.useRef(m2);
    r.useEffect(() => {
      v2.current !== m2 && (v2.current = m2, c2 || s2(m2));
    }, [m2, v2, c2]);
    let h2 = r.useMemo(() => void 0 !== i2 ? { ...d2, state: i2 } : d2, [d2, i2]);
    return r.useEffect(() => {
      c2 && !Object.is(i2, d2.state) && p2({ type: P, state: i2 });
    }, [i2, d2.state, c2]), [h2, p2];
  }, "useControllableStateReducer"), (0, Object.defineProperty)(j, "name", { value: "useSize", configurable: true });
  var I = Object.defineProperty, T = (e2, t2) => I(e2, "name", { value: t2, configurable: true });
  function _(e2, t2) {
    return r.useReducer((e3, n2) => t2[e3][n2] ?? e3, e2);
  }
  T(_, "useStateMachine");
  var $ = T((e2) => {
    let { present: t2, children: n2 } = e2, o2 = L(t2), i2 = "function" == typeof n2 ? n2({ present: o2.isPresent }) : r.Children.only(n2), u2 = U(o2.ref, X(i2));
    return "function" == typeof n2 || o2.isPresent ? r.cloneElement(i2, { ref: u2 }) : null;
  }, "Presence");
  function L(e2) {
    let [t2, n2] = r.useState(), o2 = r.useRef(null), i2 = r.useRef(e2), u2 = r.useRef("none"), a2 = r.useRef(void 0), [l2, c2] = _(e2 ? "mounted" : "unmounted", { mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" }, unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" }, unmounted: { MOUNT: "mounted" } });
    return r.useEffect(() => {
      "mounted" === l2 ? (u2.current = a2.current ?? W(o2.current), a2.current = void 0) : u2.current = "none";
    }, [l2]), C(() => {
      let t3 = o2.current, n3 = i2.current;
      if (n3 !== e2) {
        let r2 = u2.current, o3 = W(t3);
        e2 ? (a2.current = o3, c2("MOUNT")) : "none" === o3 || t3?.display === "none" ? c2("UNMOUNT") : n3 && r2 !== o3 ? c2("ANIMATION_OUT") : c2("UNMOUNT"), i2.current = e2;
      }
    }, [e2, c2]), C(() => {
      if (t2) {
        let e3, n3 = t2.ownerDocument.defaultView ?? window, r2 = T((r3) => {
          let u3 = W(o2.current).includes(CSS.escape(r3.animationName));
          if (r3.target === t2 && u3 && (c2("ANIMATION_END"), !i2.current)) {
            let r4 = t2.style.animationFillMode;
            t2.style.animationFillMode = "forwards", e3 = n3.setTimeout(() => {
              "forwards" === t2.style.animationFillMode && (t2.style.animationFillMode = r4);
            });
          }
        }, "handleAnimationEnd"), a3 = T((e4) => {
          e4.target === t2 && (u2.current = W(o2.current));
        }, "handleAnimationStart");
        return t2.addEventListener("animationstart", a3), t2.addEventListener("animationcancel", r2), t2.addEventListener("animationend", r2), () => {
          n3.clearTimeout(e3), t2.removeEventListener("animationstart", a3), t2.removeEventListener("animationcancel", r2), t2.removeEventListener("animationend", r2);
        };
      }
      c2("ANIMATION_END");
    }, [t2, c2]), { isPresent: ["mounted", "unmountSuspended"].includes(l2), ref: r.useCallback((e3) => {
      if (e3) {
        let t3 = getComputedStyle(e3);
        o2.current = t3, a2.current = W(t3);
      } else o2.current = null;
      n2(e3);
    }, []) };
  }
  function F(e2, t2) {
    if ("function" == typeof e2) return e2(t2);
    null != e2 && (e2.current = t2);
  }
  function U(...e2) {
    let t2 = r.useRef(e2);
    return t2.current = e2, r.useCallback((e3) => {
      let n2 = t2.current, r2 = false, o2 = n2.map((t3) => {
        let n3 = F(t3, e3);
        return r2 || "function" != typeof n3 || (r2 = true), n3;
      });
      if (r2) return () => {
        for (let e4 = 0; e4 < o2.length; e4++) {
          let t3 = o2[e4];
          "function" == typeof t3 ? t3() : F(n2[e4], null);
        }
      };
    }, []);
  }
  function W(e2) {
    return e2?.animationName || "none";
  }
  function X(e2) {
    let t2 = Object.getOwnPropertyDescriptor(e2.props, "ref")?.get, n2 = t2 && "isReactWarning" in t2 && t2.isReactWarning;
    return n2 ? e2.ref : (n2 = (t2 = Object.getOwnPropertyDescriptor(e2, "ref")?.get) && "isReactWarning" in t2 && t2.isReactWarning) ? e2.props.ref : e2.props.ref || e2.ref;
  }
  T(L, "usePresence"), T(F, "setRef"), T(U, "useStableComposedRefs"), T(W, "getAnimationName"), T(X, "getElementRef");
  var z = n(37034), B = Object.defineProperty, V = (e2, t2) => B(e2, "name", { value: t2, configurable: true }), H = V((e2, t2) => {
    let n2 = { ...t2 };
    for (let r2 in t2) {
      let o2 = e2[r2], i2 = t2[r2];
      if (/^on[A-Z]/.test(r2)) if (o2 && i2) {
        let e3 = "function" == typeof o2, t3 = "function" == typeof i2;
        n2[r2] = (...n3) => {
          let r3 = t3 ? i2(...n3) : void 0;
          return e3 && o2(...n3), r3;
        };
      } else o2 && (n2[r2] = o2);
      else "style" === r2 ? n2[r2] = { ..."object" == typeof o2 ? o2 : null, ..."object" == typeof i2 ? i2 : null } : "className" === r2 ? n2[r2] = [o2, i2].filter(Boolean).join(" ") : "aria-describedby" === r2 && (n2[r2] = Y(i2, o2));
    }
    return { ...e2, ...n2 };
  }, "mergeProps");
  function Y(...e2) {
    let t2 = /* @__PURE__ */ new Set();
    for (let n2 of e2) if ("string" == typeof n2) for (let e3 of String(n2).trim().split(/\s+/)) e3 && t2.add(e3);
    return t2.size > 0 ? Array.from(t2).join(" ") : void 0;
  }
  V(Y, "concatAriaDescribedby");
  var q = r.createContext(H);
  function K(e2) {
    let t2 = r.forwardRef((t3, n2) => {
      let o2 = r.useContext(q), { children: i2, mergeProps: u2 = o2, ...a2 } = t3, l2 = null, s2 = false, f2 = [];
      et(i2) && "function" == typeof ei && (i2 = ei(i2._payload)), r.Children.forEach(i2, (e3) => {
        if (Q(e3)) {
          s2 = true;
          let t4 = "child" in e3.props ? e3.props.child : e3.props.children;
          et(t4) && "function" == typeof ei && (t4 = ei(t4._payload)), l2 = Z(e3, t4), f2.push(l2?.props?.children);
        } else f2.push(e3);
      }), l2 ? l2 = r.cloneElement(l2, void 0, f2) : !s2 && 1 === r.Children.count(i2) && r.isValidElement(i2) && (l2 = i2);
      let d2 = l2 ? J(l2) : void 0, p2 = c(n2, d2);
      if (!l2) {
        if (i2 || 0 === i2) throw Error(s2 ? eo(e2) : er(e2));
        return i2;
      }
      let m2 = u2(a2, l2.props ?? {});
      return l2.type !== r.Fragment && (m2.ref = n2 ? p2 : d2), r.cloneElement(l2, m2);
    });
    return t2.displayName = `${e2}.Slot`, t2;
  }
  q.displayName = "SlotContext", V(K, "createSlot");
  var G = /* @__PURE__ */ Symbol.for("radix.slottable");
  V(function(e2) {
    let t2 = V((e3) => "child" in e3 ? e3.children(e3.child) : e3.children, "Slottable");
    return t2.displayName = `${e2}.Slottable`, t2.__radixId = G, t2;
  }, "createSlottable");
  var Z = V((e2, t2) => {
    if ("child" in e2.props) {
      let t3 = e2.props.child;
      return r.isValidElement(t3) ? r.cloneElement(t3, void 0, e2.props.children(t3.props.children)) : null;
    }
    return r.isValidElement(t2) ? t2 : null;
  }, "getSlottableElementFromSlottable");
  function J(e2) {
    let t2 = Object.getOwnPropertyDescriptor(e2.props, "ref")?.get, n2 = t2 && "isReactWarning" in t2 && t2.isReactWarning;
    return n2 ? e2.ref : (n2 = (t2 = Object.getOwnPropertyDescriptor(e2, "ref")?.get) && "isReactWarning" in t2 && t2.isReactWarning) ? e2.props.ref : e2.props.ref || e2.ref;
  }
  function Q(e2) {
    return r.isValidElement(e2) && "function" == typeof e2.type && "__radixId" in e2.type && e2.type.__radixId === G;
  }
  V(J, "getElementRef"), V(Q, "isSlottable");
  var ee = /* @__PURE__ */ Symbol.for("react.lazy");
  function et(e2) {
    return null != e2 && "object" == typeof e2 && "$$typeof" in e2 && e2.$$typeof === ee && "_payload" in e2 && en(e2._payload);
  }
  function en(e2) {
    return "object" == typeof e2 && null !== e2 && "then" in e2;
  }
  V(et, "isLazyComponent"), V(en, "isPromiseLike");
  var er = V((e2) => `${e2} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), eo = V((e2) => `${e2} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), ei = o[" use ".trim().toString()], eu = Object.defineProperty, ea = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e2, t2) => {
    let n2 = K(`Primitive.${t2}`), o2 = r.forwardRef((e3, r2) => {
      let { asChild: o3, ...i2 } = e3;
      return "undefined" != typeof window && (window[/* @__PURE__ */ Symbol.for("radix-ui")] = true), (0, s.jsx)(o3 ? n2 : t2, { ...i2, ref: r2 });
    });
    return o2.displayName = `Primitive.${t2}`, { ...e2, [t2]: o2 };
  }, {});
  eu(function(e2, t2) {
    e2 && z.flushSync(() => e2.dispatchEvent(t2));
  }, "name", { value: "dispatchDiscreteCustomEvent", configurable: true });
  var el = Object.defineProperty, ec = (e2, t2) => el(e2, "name", { value: t2, configurable: true }), es = "Checkbox", [ef, ed] = p(es), [ep, em] = ef(es);
  function ev(e2) {
    let { __scopeCheckbox: t2, checked: n2, children: o2, defaultChecked: i2, disabled: u2, form: a2, name: l2, onCheckedChange: c2, required: f2, value: d2 = "on", internal_do_not_use_render: p2 } = e2, [m2, v2] = N({ prop: n2, defaultProp: i2 ?? false, onChange: c2, caller: es }), [h2, y2] = r.useState(null), [b2, g2] = r.useState(null), E2 = r.useRef(false), [C2, S2] = r.useReducer((e3) => e3 + 1, 0), w2 = !h2 || !!a2 || !!h2.closest("form"), x2 = { checked: m2, disabled: u2, setChecked: v2, control: h2, setControl: y2, name: l2, form: a2, value: d2, hasConsumerStoppedPropagationRef: E2, userInteractionCount: C2, onUserInteraction: S2, required: f2, defaultChecked: !eC(i2) && i2, isFormControl: w2, bubbleInput: b2, setBubbleInput: g2 };
    return (0, s.jsx)(ep, { scope: t2, ...x2, children: eE(p2) ? p2(x2) : o2 });
  }
  ec(ev, "CheckboxProvider");
  var eh = r.forwardRef(ec(function({ __scopeCheckbox: e2, onKeyDown: t2, onClick: n2, ...o2 }, i2) {
    let { control: u2, value: a2, disabled: l2, checked: f2, required: d2, setControl: p2, setChecked: m2, hasConsumerStoppedPropagationRef: v2, onUserInteraction: h2, isFormControl: y2, bubbleInput: g2 } = em("CheckboxTrigger", e2), E2 = c(i2, p2), C2 = r.useRef(f2);
    return r.useEffect(() => {
      let e3 = u2?.form;
      if (e3) {
        let t3 = ec(() => m2(C2.current), "reset");
        return e3.addEventListener("reset", t3), () => e3.removeEventListener("reset", t3);
      }
    }, [u2, m2]), (0, s.jsx)(ea.button, { type: "button", role: "checkbox", "aria-checked": eC(f2) ? "mixed" : f2, "aria-required": d2, "data-state": eS(f2), "data-disabled": l2 ? "" : void 0, disabled: l2, value: a2, ...o2, ref: E2, onKeyDown: b(t2, (e3) => {
      "Enter" === e3.key && e3.preventDefault();
    }), onClick: b(n2, (e3) => {
      h2(), m2((e4) => !!eC(e4) || !e4), g2 && y2 && (v2.current = e3.isPropagationStopped(), v2.current || e3.stopPropagation());
    }) });
  }, "CheckboxTrigger")), ey = r.forwardRef(ec(function(e2, t2) {
    let { __scopeCheckbox: n2, name: r2, checked: o2, defaultChecked: i2, required: u2, disabled: a2, value: l2, onCheckedChange: c2, form: f2, ...d2 } = e2;
    return (0, s.jsx)(ev, { __scopeCheckbox: n2, checked: o2, defaultChecked: i2, disabled: a2, required: u2, onCheckedChange: c2, name: r2, form: f2, value: l2, internal_do_not_use_render: ({ isFormControl: e3 }) => (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(eh, { ...d2, ref: t2, __scopeCheckbox: n2 }), e3 && (0, s.jsx)(eg, { __scopeCheckbox: n2 })] }) });
  }, "Checkbox")), eb = r.forwardRef(ec(function(e2, t2) {
    let { __scopeCheckbox: n2, forceMount: r2, ...o2 } = e2, i2 = em("CheckboxIndicator", n2);
    return (0, s.jsx)($, { present: r2 || eC(i2.checked) || true === i2.checked, children: (0, s.jsx)(ea.span, { "data-state": eS(i2.checked), "data-disabled": i2.disabled ? "" : void 0, ...o2, ref: t2, style: { pointerEvents: "none", ...e2.style } }) });
  }, "CheckboxIndicator")), eg = r.forwardRef(ec(function({ __scopeCheckbox: e2, onClick: t2, ...n2 }, o2) {
    let { control: i2, hasConsumerStoppedPropagationRef: u2, userInteractionCount: a2, checked: l2, defaultChecked: f2, required: d2, disabled: p2, name: m2, value: v2, form: h2, bubbleInput: y2, setBubbleInput: g2 } = em("CheckboxBubbleInput", e2), E2 = c(o2, g2), C2 = j(i2), S2 = r.useRef(false), w2 = r.useRef(l2), x2 = r.useRef(a2);
    r.useEffect(() => {
      if (!y2) return;
      let e3 = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "checked").set, t3 = a2 !== x2.current;
      x2.current = a2;
      let n3 = w2.current !== l2;
      w2.current = l2;
      let r2 = !(t3 && u2.current);
      if (n3 && e3) {
        S2.current = !t3;
        let n4 = new Event("click", { bubbles: r2 });
        y2.indeterminate = eC(l2), e3.call(y2, !eC(l2) && l2), y2.dispatchEvent(n4), S2.current = false;
      }
    }, [y2, l2, u2, a2]);
    let D2 = r.useRef(!eC(l2) && l2);
    return (0, s.jsx)(ea.input, { type: "checkbox", "aria-hidden": true, defaultChecked: f2 ?? D2.current, required: d2, disabled: p2, name: m2, value: v2, form: h2, ...n2, tabIndex: -1, ref: E2, onClick: b(t2, (e3) => {
      S2.current && e3.stopPropagation();
    }), style: { ...n2.style, ...C2, position: "absolute", pointerEvents: "none", opacity: 0, margin: 0, transform: "translateX(-100%)" } });
  }, "CheckboxBubbleInput"));
  function eE(e2) {
    return "function" == typeof e2;
  }
  function eC(e2) {
    return "indeterminate" === e2;
  }
  function eS(e2) {
    return eC(e2) ? "indeterminate" : e2 ? "checked" : "unchecked";
  }
  ec(eE, "isFunction"), ec(eC, "isIndeterminate"), ec(eS, "getState");
}, 95982: (e, t, n) => {
  n.d(t, { V: () => u });
  var r = "uppy-dropzone-file-input", o = n(53239), i = n(9628);
  function u(e2) {
    var t2 = (0, i.v1)();
    return (0, o.useMemo)(function() {
      return (function(e3) {
        var t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = function(n3) {
          n3.preventDefault(), n3.stopPropagation();
          var r2, o3, i3, u3 = Array.from(null != (r2 = null == (o3 = n3.dataTransfer) ? void 0 : o3.files) ? r2 : []);
          u3.length && (null == (i3 = t3.onDrop) || i3.call(t3, u3), e3.uppy.addFiles(u3.map(function(e4) {
            return { name: e4.name, type: e4.type, data: e4 };
          })));
        }, o2 = function(e4) {
          var n3;
          e4.preventDefault(), e4.stopPropagation(), null == (n3 = t3.onDragOver) || n3.call(t3, e4);
        }, i2 = function(e4) {
          var n3;
          e4.preventDefault(), e4.stopPropagation(), null == (n3 = t3.onDragEnter) || n3.call(t3, e4);
        }, u2 = function(e4) {
          var n3;
          e4.preventDefault(), e4.stopPropagation(), null == (n3 = t3.onDragLeave) || n3.call(t3, e4);
        }, a = function() {
          if (!t3.noClick) {
            var e4 = document.getElementById(r);
            null == e4 || e4.click();
          }
        }, l = function(e4) {
          (" " === e4.key || "Enter" === e4.key || 32 === e4.keyCode || 13 === e4.keyCode) && a();
        }, c = function(n3) {
          var r2, o3, i3 = n3.target, u3 = Array.from(null != (r2 = i3.files) ? r2 : []);
          u3.length && (null == (o3 = t3.onFileInputChange) || o3.call(t3, u3), e3.uppy.addFiles(u3.map(function(e4) {
            return { source: "drag-drop", name: e4.name, type: e4.type, data: e4 };
          })), i3.value = "");
        };
        return { getRootProps: function() {
          return { onDragEnter: i2, onDragOver: o2, onDragLeave: u2, onDrop: n2, onClick: a, onKeyPress: l };
        }, getInputProps: function() {
          return { id: r, type: "file", multiple: true, onChange: c };
        } };
      })(t2, e2);
    }, [t2, null == e2 ? void 0 : e2.noClick, null == e2 ? void 0 : e2.onDragOver, null == e2 ? void 0 : e2.onDragEnter, null == e2 ? void 0 : e2.onDragLeave, null == e2 ? void 0 : e2.onDrop, null == e2 ? void 0 : e2.onFileInputChange, e2]);
  }
} }]);
