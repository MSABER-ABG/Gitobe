"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[45154], { 90802: (e, t, n) => {
  n.d(t, { DL: () => ed, It: () => es, Mk: () => T, SV: () => f, T3: () => W, XF: () => z, bv: () => el, iQ: () => eo, s9: () => et, we: () => en });
  var r, o = n(53239), u = n(81354), l = n(80263), i = n(48995), c = n(37034), s = n(57229), a = n(44020);
  function f(e2) {
    let t2 = o.useRef(void 0), n2 = o.useCallback((t3) => {
      let n3 = e2.map((e3) => {
        if (null != e3) {
          if ("function" == typeof e3) {
            let n4 = e3(t3);
            return "function" == typeof n4 ? n4 : () => {
              e3(null);
            };
          }
          return e3.current = t3, () => {
            e3.current = null;
          };
        }
      });
      return () => {
        n3.forEach((e3) => null == e3 ? void 0 : e3());
      };
    }, e2);
    return o.useMemo(() => e2.every((e3) => null == e3) ? null : (e3) => {
      t2.current && (t2.current(), t2.current = void 0), null != e3 && (t2.current = n2(e3));
    }, e2);
  }
  let d = "active", v = "selected", m = "ArrowLeft", p = "ArrowRight", E = "ArrowUp", g = "ArrowDown", y = { ...r || (r = n.t(o, 2)) }, R = false, h = 0, b = () => "floating-ui-" + Math.random().toString(36).slice(2, 6) + h++, w = y.useId || function() {
    let [e2, t2] = o.useState(() => R ? b() : void 0);
    return (0, u.OS)(() => {
      null == e2 && t2(b());
    }, []), o.useEffect(() => {
      R = true;
    }, []), e2;
  }, x = o.createContext(null), C = o.createContext(null), L = () => {
    var e2;
    return (null == (e2 = o.useContext(x)) ? void 0 : e2.id) || null;
  }, M = () => o.useContext(C);
  function k(e2) {
    return "data-floating-ui-" + e2;
  }
  function S(e2) {
    -1 !== e2.current && (clearTimeout(e2.current), e2.current = -1);
  }
  let P = k("safe-polygon");
  function O(e2, t2, n2) {
    if (n2 && !(0, u.Go)(n2)) return 0;
    if ("number" == typeof e2) return e2;
    if ("function" == typeof e2) {
      let n3 = e2();
      return "number" == typeof n3 ? n3 : null == n3 ? void 0 : n3[t2];
    }
    return null == e2 ? void 0 : e2[t2];
  }
  function I(e2) {
    return "function" == typeof e2 ? e2() : e2;
  }
  function T(e2, t2) {
    void 0 === t2 && (t2 = {});
    let { open: n2, onOpenChange: r2, dataRef: l2, events: c2, elements: s2 } = e2, { enabled: a2 = true, delay: f2 = 0, handleClose: d2 = null, mouseOnly: v2 = false, restMs: m2 = 0, move: p2 = true } = t2, E2 = M(), g2 = L(), y2 = (0, u.SE)(d2), R2 = (0, u.SE)(f2), h2 = (0, u.SE)(n2), b2 = (0, u.SE)(m2), w2 = o.useRef(), x2 = o.useRef(-1), C2 = o.useRef(), k2 = o.useRef(-1), T2 = o.useRef(true), q2 = o.useRef(false), A2 = o.useRef(() => {
    }), W2 = o.useRef(false), D2 = (0, u.Jt)(() => {
      var e3;
      let t3 = null == (e3 = l2.current.openEvent) ? void 0 : e3.type;
      return (null == t3 ? void 0 : t3.includes("mouse")) && "mousedown" !== t3;
    });
    o.useEffect(() => {
      if (a2) return c2.on("openchange", e3), () => {
        c2.off("openchange", e3);
      };
      function e3(e4) {
        let { open: t3 } = e4;
        t3 || (S(x2), S(k2), T2.current = true, W2.current = false);
      }
    }, [a2, c2]), o.useEffect(() => {
      if (!a2 || !y2.current || !n2) return;
      function e3(e4) {
        D2() && r2(false, e4, "hover");
      }
      let t3 = (0, u.YE)(s2.floating).documentElement;
      return t3.addEventListener("mouseleave", e3), () => {
        t3.removeEventListener("mouseleave", e3);
      };
    }, [s2.floating, n2, r2, a2, y2, D2]);
    let _2 = o.useCallback(function(e3, t3, n3) {
      void 0 === t3 && (t3 = true), void 0 === n3 && (n3 = "hover");
      let o2 = O(R2.current, "close", w2.current);
      o2 && !C2.current ? (S(x2), x2.current = window.setTimeout(() => r2(false, e3, n3), o2)) : t3 && (S(x2), r2(false, e3, n3));
    }, [R2, r2]), j2 = (0, u.Jt)(() => {
      A2.current(), C2.current = void 0;
    }), Y2 = (0, u.Jt)(() => {
      if (q2.current) {
        let e3 = (0, u.YE)(s2.floating).body;
        e3.style.pointerEvents = "", e3.removeAttribute(P), q2.current = false;
      }
    }), F2 = (0, u.Jt)(() => !!l2.current.openEvent && ["click", "mousedown"].includes(l2.current.openEvent.type));
    o.useEffect(() => {
      if (a2 && (0, i.vq)(s2.domReference)) {
        let r3 = s2.domReference, u2 = s2.floating;
        return n2 && r3.addEventListener("mouseleave", o2), p2 && r3.addEventListener("mousemove", e3, { once: true }), r3.addEventListener("mouseenter", e3), r3.addEventListener("mouseleave", t3), u2 && (u2.addEventListener("mouseleave", o2), u2.addEventListener("mouseenter", c3), u2.addEventListener("mouseleave", f3)), () => {
          n2 && r3.removeEventListener("mouseleave", o2), p2 && r3.removeEventListener("mousemove", e3), r3.removeEventListener("mouseenter", e3), r3.removeEventListener("mouseleave", t3), u2 && (u2.removeEventListener("mouseleave", o2), u2.removeEventListener("mouseenter", c3), u2.removeEventListener("mouseleave", f3));
        };
      }
      function e3(e4) {
        if (S(x2), T2.current = false, v2 && !(0, u.Go)(w2.current) || I(b2.current) > 0 && !O(R2.current, "open")) return;
        let t4 = O(R2.current, "open", w2.current);
        t4 ? x2.current = window.setTimeout(() => {
          h2.current || r2(true, e4, "hover");
        }, t4) : n2 || r2(true, e4, "hover");
      }
      function t3(e4) {
        if (F2()) return void Y2();
        A2.current();
        let t4 = (0, u.YE)(s2.floating);
        if (S(k2), W2.current = false, y2.current && l2.current.floatingContext) {
          n2 || S(x2), C2.current = y2.current({ ...l2.current.floatingContext, tree: E2, x: e4.clientX, y: e4.clientY, onClose() {
            Y2(), j2(), F2() || _2(e4, true, "safe-polygon");
          } });
          let r3 = C2.current;
          t4.addEventListener("mousemove", r3), A2.current = () => {
            t4.removeEventListener("mousemove", r3);
          };
          return;
        }
        "touch" === w2.current && (0, u.gR)(s2.floating, e4.relatedTarget) || _2(e4);
      }
      function o2(e4) {
        !F2() && l2.current.floatingContext && (null == y2.current || y2.current({ ...l2.current.floatingContext, tree: E2, x: e4.clientX, y: e4.clientY, onClose() {
          Y2(), j2(), F2() || _2(e4);
        } })(e4));
      }
      function c3() {
        S(x2);
      }
      function f3(e4) {
        F2() || _2(e4, false);
      }
    }, [s2, a2, e2, v2, p2, _2, j2, Y2, r2, n2, h2, E2, R2, y2, l2, F2, b2]), (0, u.OS)(() => {
      var e3, t3;
      if (a2 && n2 && null != (e3 = y2.current) && null != (e3 = e3.__options) && e3.blockPointerEvents && D2()) {
        q2.current = true;
        let e4 = s2.floating;
        if ((0, i.vq)(s2.domReference) && e4) {
          let n3 = (0, u.YE)(s2.floating).body;
          n3.setAttribute(P, "");
          let r3 = s2.domReference, o2 = null == E2 || null == (t3 = E2.nodesRef.current.find((e5) => e5.id === g2)) || null == (t3 = t3.context) ? void 0 : t3.elements.floating;
          return o2 && (o2.style.pointerEvents = ""), n3.style.pointerEvents = "none", r3.style.pointerEvents = "auto", e4.style.pointerEvents = "auto", () => {
            n3.style.pointerEvents = "", r3.style.pointerEvents = "", e4.style.pointerEvents = "";
          };
        }
      }
    }, [a2, n2, g2, s2, E2, y2, D2]), (0, u.OS)(() => {
      n2 || (w2.current = void 0, W2.current = false, j2(), Y2());
    }, [n2, j2, Y2]), o.useEffect(() => () => {
      j2(), S(x2), S(k2), Y2();
    }, [a2, s2.domReference, j2, Y2]);
    let J2 = o.useMemo(() => {
      function e3(e4) {
        w2.current = e4.pointerType;
      }
      return { onPointerDown: e3, onPointerEnter: e3, onMouseMove(e4) {
        let { nativeEvent: t3 } = e4;
        function o2() {
          T2.current || h2.current || r2(true, t3, "hover");
        }
        (!v2 || (0, u.Go)(w2.current)) && !n2 && 0 !== I(b2.current) && (W2.current && e4.movementX ** 2 + e4.movementY ** 2 < 2 || (S(k2), "touch" === w2.current ? o2() : (W2.current = true, k2.current = window.setTimeout(o2, I(b2.current)))));
      } };
    }, [v2, r2, n2, h2, b2]);
    return o.useMemo(() => a2 ? { reference: J2 } : {}, [a2, J2]);
  }
  let q = () => {
  }, A = o.createContext({ delay: 0, initialDelay: 0, timeoutMs: 0, currentId: null, setCurrentId: q, setState: q, isInstantPhase: false });
  function W(e2) {
    let { children: t2, delay: n2, timeoutMs: r2 = 0 } = e2, [i2, c2] = o.useReducer((e3, t3) => ({ ...e3, ...t3 }), { delay: n2, timeoutMs: r2, initialDelay: n2, currentId: null, isInstantPhase: false }), s2 = o.useRef(null), a2 = o.useCallback((e3) => {
      c2({ currentId: e3 });
    }, []);
    return (0, u.OS)(() => {
      i2.currentId ? null === s2.current ? s2.current = i2.currentId : i2.isInstantPhase || c2({ isInstantPhase: true }) : (i2.isInstantPhase && c2({ isInstantPhase: false }), s2.current = null);
    }, [i2.currentId, i2.isInstantPhase]), (0, l.jsx)(A.Provider, { value: o.useMemo(() => ({ ...i2, setState: c2, setCurrentId: a2 }), [i2, a2]), children: t2 });
  }
  let D = 0, _ = { inert: /* @__PURE__ */ new WeakMap(), "aria-hidden": /* @__PURE__ */ new WeakMap(), none: /* @__PURE__ */ new WeakMap() };
  function j(e2) {
    return "inert" === e2 ? _.inert : "aria-hidden" === e2 ? _["aria-hidden"] : _.none;
  }
  let Y = /* @__PURE__ */ new WeakSet(), F = {}, J = 0, X = (e2) => e2 && (e2.host || X(e2.parentNode)), B = (e2, t2) => t2.map((t3) => {
    if (e2.contains(t3)) return t3;
    let n2 = X(t3);
    return e2.contains(n2) ? n2 : null;
  }).filter((e3) => null != e3), K = { border: 0, clip: "rect(0 0 0 0)", height: "1px", margin: "-1px", overflow: "hidden", padding: 0, position: "fixed", whiteSpace: "nowrap", width: "1px", top: 0, left: 0 }, N = o.forwardRef(function(e2, t2) {
    let [n2, r2] = o.useState();
    (0, u.OS)(() => {
      (0, u.nr)() && r2("button");
    }, []);
    let i2 = { ref: t2, tabIndex: 0, role: n2, "aria-hidden": !n2 || void 0, [k("focus-guard")]: "", style: K };
    return (0, l.jsx)("span", { ...e2, ...i2 });
  }), V = { clipPath: "inset(50%)", position: "fixed", top: 0, left: 0 }, H = o.createContext(null), Q = k("portal");
  function z(e2) {
    let { children: t2, id: n2, root: r2, preserveTabOrder: s2 = true } = e2, a2 = (function(e3) {
      void 0 === e3 && (e3 = {});
      let { id: t3, root: n3 } = e3, r3 = w(), l2 = G(), [c2, s3] = o.useState(null), a3 = o.useRef(null);
      return (0, u.OS)(() => () => {
        null == c2 || c2.remove(), queueMicrotask(() => {
          a3.current = null;
        });
      }, [c2]), (0, u.OS)(() => {
        if (!r3 || a3.current) return;
        let e4 = t3 ? document.getElementById(t3) : null;
        if (!e4) return;
        let n4 = document.createElement("div");
        n4.id = r3, n4.setAttribute(Q, ""), e4.appendChild(n4), a3.current = n4, s3(n4);
      }, [t3, r3]), (0, u.OS)(() => {
        if (null === n3 || !r3 || a3.current) return;
        let e4 = n3 || (null == l2 ? void 0 : l2.portalNode);
        e4 && !(0, i.Ll)(e4) && (e4 = e4.current), e4 = e4 || document.body;
        let o2 = null;
        t3 && ((o2 = document.createElement("div")).id = t3, e4.appendChild(o2));
        let u2 = document.createElement("div");
        u2.id = r3, u2.setAttribute(Q, ""), (e4 = o2 || e4).appendChild(u2), a3.current = u2, s3(u2);
      }, [t3, n3, r3, l2]), c2;
    })({ id: n2, root: r2 }), [f2, d2] = o.useState(null), v2 = o.useRef(null), m2 = o.useRef(null), p2 = o.useRef(null), E2 = o.useRef(null), g2 = null == f2 ? void 0 : f2.modal, y2 = null == f2 ? void 0 : f2.open, R2 = !!f2 && !f2.modal && f2.open && s2 && !!(r2 || a2);
    return o.useEffect(() => {
      if (a2 && s2 && !g2) return a2.addEventListener("focusin", e3, true), a2.addEventListener("focusout", e3, true), () => {
        a2.removeEventListener("focusin", e3, true), a2.removeEventListener("focusout", e3, true);
      };
      function e3(e4) {
        a2 && (0, u.Qp)(e4) && ("focusin" === e4.type ? u.yV : u.N)(a2);
      }
    }, [a2, s2, g2]), o.useEffect(() => {
      a2 && (y2 || (0, u.yV)(a2));
    }, [y2, a2]), (0, l.jsxs)(H.Provider, { value: o.useMemo(() => ({ preserveTabOrder: s2, beforeOutsideRef: v2, afterOutsideRef: m2, beforeInsideRef: p2, afterInsideRef: E2, portalNode: a2, setFocusManagerState: d2 }), [s2, a2]), children: [R2 && a2 && (0, l.jsx)(N, { "data-type": "outside", ref: v2, onFocus: (e3) => {
      if ((0, u.Qp)(e3, a2)) {
        var t3;
        null == (t3 = p2.current) || t3.focus();
      } else {
        let e4 = f2 ? f2.domReference : null, t4 = (0, u.XJ)(e4);
        null == t4 || t4.focus();
      }
    } }), R2 && a2 && (0, l.jsx)("span", { "aria-owns": a2.id, style: V }), a2 && c.createPortal(t2, a2), R2 && a2 && (0, l.jsx)(N, { "data-type": "outside", ref: m2, onFocus: (e3) => {
      if ((0, u.Qp)(e3, a2)) {
        var t3;
        null == (t3 = E2.current) || t3.focus();
      } else {
        let t4 = f2 ? f2.domReference : null, n3 = (0, u.vF)(t4);
        null == n3 || n3.focus(), (null == f2 ? void 0 : f2.closeOnFocusOut) && (null == f2 || f2.onOpenChange(false, e3.nativeEvent, "focus-out"));
      }
    } })] });
  }
  let G = () => o.useContext(H), Z = null, U = { pointerdown: "onPointerDown", mousedown: "onMouseDown", click: "onClick" }, $ = { pointerdown: "onPointerDownCapture", mousedown: "onMouseDownCapture", click: "onClickCapture" }, ee = (e2) => {
    var t2, n2;
    return { escapeKey: "boolean" == typeof e2 ? e2 : null != (t2 = null == e2 ? void 0 : e2.escapeKey) && t2, outsidePress: "boolean" == typeof e2 ? e2 : null == (n2 = null == e2 ? void 0 : e2.outsidePress) || n2 };
  };
  function et(e2, t2) {
    void 0 === t2 && (t2 = {});
    let { open: n2, onOpenChange: r2, elements: l2, dataRef: c2 } = e2, { enabled: a2 = true, escapeKey: f2 = true, outsidePress: d2 = true, outsidePressEvent: v2 = "pointerdown", referencePress: m2 = false, referencePressEvent: p2 = "pointerdown", ancestorScroll: E2 = false, bubbles: g2, capture: y2 } = t2, R2 = M(), h2 = (0, u.Jt)("function" == typeof d2 ? d2 : () => false), b2 = "function" == typeof d2 ? h2 : d2, w2 = o.useRef(false), { escapeKey: x2, outsidePress: C2 } = ee(g2), { escapeKey: L2, outsidePress: S2 } = ee(y2), P2 = o.useRef(false), O2 = (0, u.Jt)((e3) => {
      var t3;
      if (!n2 || !a2 || !f2 || "Escape" !== e3.key || P2.current) return;
      let o2 = null == (t3 = c2.current.floatingContext) ? void 0 : t3.nodeId, l3 = R2 ? (0, u.CM)(R2.nodesRef.current, o2) : [];
      if (!x2 && (e3.stopPropagation(), l3.length > 0)) {
        let e4 = true;
        if (l3.forEach((t4) => {
          var n3;
          if (null != (n3 = t4.context) && n3.open && !t4.context.dataRef.current.__escapeKeyBubbles) {
            e4 = false;
            return;
          }
        }), !e4) return;
      }
      r2(false, (0, u.O_)(e3) ? e3.nativeEvent : e3, "escape-key");
    }), I2 = (0, u.Jt)((e3) => {
      var t3;
      let n3 = () => {
        var t4;
        O2(e3), null == (t4 = (0, u.EW)(e3)) || t4.removeEventListener("keydown", n3);
      };
      null == (t3 = (0, u.EW)(e3)) || t3.addEventListener("keydown", n3);
    }), T2 = (0, u.Jt)((e3) => {
      var t3;
      let n3 = c2.current.insideReactTree;
      c2.current.insideReactTree = false;
      let o2 = w2.current;
      if (w2.current = false, "click" === v2 && o2 || n3 || "function" == typeof b2 && !b2(e3)) return;
      let s2 = (0, u.EW)(e3), a3 = "[" + k("inert") + "]", f3 = (0, u.YE)(l2.floating).querySelectorAll(a3), d3 = (0, i.vq)(s2) ? s2 : null;
      for (; d3 && !(0, i.eu)(d3); ) {
        let e4 = (0, i.$4)(d3);
        if ((0, i.eu)(e4) || !(0, i.vq)(e4)) break;
        d3 = e4;
      }
      if (f3.length && (0, i.vq)(s2) && !(0, u.tZ)(s2) && !(0, u.gR)(s2, l2.floating) && Array.from(f3).every((e4) => !(0, u.gR)(d3, e4))) return;
      if ((0, i.sb)(s2) && W2) {
        let t4 = (0, i.eu)(s2), n4 = (0, i.L9)(s2), r3 = /auto|scroll/, o3 = t4 || r3.test(n4.overflowX), u2 = t4 || r3.test(n4.overflowY), l3 = o3 && s2.clientWidth > 0 && s2.scrollWidth > s2.clientWidth, c3 = u2 && s2.clientHeight > 0 && s2.scrollHeight > s2.clientHeight, a4 = "rtl" === n4.direction, f4 = c3 && (a4 ? e3.offsetX <= s2.offsetWidth - s2.clientWidth : e3.offsetX > s2.clientWidth), d4 = l3 && e3.offsetY > s2.clientHeight;
        if (f4 || d4) return;
      }
      let m3 = null == (t3 = c2.current.floatingContext) ? void 0 : t3.nodeId, p3 = R2 && (0, u.CM)(R2.nodesRef.current, m3).some((t4) => {
        var n4;
        return (0, u.F2)(e3, null == (n4 = t4.context) ? void 0 : n4.elements.floating);
      });
      if ((0, u.F2)(e3, l2.floating) || (0, u.F2)(e3, l2.domReference) || p3) return;
      let E3 = R2 ? (0, u.CM)(R2.nodesRef.current, m3) : [];
      if (E3.length > 0) {
        let e4 = true;
        if (E3.forEach((t4) => {
          var n4;
          if (null != (n4 = t4.context) && n4.open && !t4.context.dataRef.current.__outsidePressBubbles) {
            e4 = false;
            return;
          }
        }), !e4) return;
      }
      r2(false, e3, "outside-press");
    }), q2 = (0, u.Jt)((e3) => {
      var t3;
      let n3 = () => {
        var t4;
        T2(e3), null == (t4 = (0, u.EW)(e3)) || t4.removeEventListener(v2, n3);
      };
      null == (t3 = (0, u.EW)(e3)) || t3.addEventListener(v2, n3);
    });
    o.useEffect(() => {
      if (!n2 || !a2) return;
      c2.current.__escapeKeyBubbles = x2, c2.current.__outsidePressBubbles = C2;
      let e3 = -1;
      function t3(e4) {
        r2(false, e4, "ancestor-scroll");
      }
      function o2() {
        window.clearTimeout(e3), P2.current = true;
      }
      function d3() {
        e3 = window.setTimeout(() => {
          P2.current = false;
        }, 5 * !!(0, i.Tc)());
      }
      let m3 = (0, u.YE)(l2.floating);
      f2 && (m3.addEventListener("keydown", L2 ? I2 : O2, L2), m3.addEventListener("compositionstart", o2), m3.addEventListener("compositionend", d3)), b2 && m3.addEventListener(v2, S2 ? q2 : T2, S2);
      let p3 = [];
      return E2 && ((0, i.vq)(l2.domReference) && (p3 = (0, s.v9)(l2.domReference)), (0, i.vq)(l2.floating) && (p3 = p3.concat((0, s.v9)(l2.floating))), !(0, i.vq)(l2.reference) && l2.reference && l2.reference.contextElement && (p3 = p3.concat((0, s.v9)(l2.reference.contextElement)))), (p3 = p3.filter((e4) => {
        var t4;
        return e4 !== (null == (t4 = m3.defaultView) ? void 0 : t4.visualViewport);
      })).forEach((e4) => {
        e4.addEventListener("scroll", t3, { passive: true });
      }), () => {
        f2 && (m3.removeEventListener("keydown", L2 ? I2 : O2, L2), m3.removeEventListener("compositionstart", o2), m3.removeEventListener("compositionend", d3)), b2 && m3.removeEventListener(v2, S2 ? q2 : T2, S2), p3.forEach((e4) => {
          e4.removeEventListener("scroll", t3);
        }), window.clearTimeout(e3);
      };
    }, [c2, l2, f2, b2, v2, n2, r2, E2, a2, x2, C2, O2, L2, I2, T2, S2, q2]), o.useEffect(() => {
      c2.current.insideReactTree = false;
    }, [c2, b2, v2]);
    let A2 = o.useMemo(() => ({ onKeyDown: O2, ...m2 && { [U[p2]]: (e3) => {
      r2(false, e3.nativeEvent, "reference-press");
    }, ..."click" !== p2 && { onClick(e3) {
      r2(false, e3.nativeEvent, "reference-press");
    } } } }), [O2, r2, m2, p2]), W2 = o.useMemo(() => ({ onKeyDown: O2, onMouseDown() {
      w2.current = true;
    }, onMouseUp() {
      w2.current = true;
    }, [$[v2]]: () => {
      c2.current.insideReactTree = true;
    } }), [O2, v2, c2]);
    return o.useMemo(() => a2 ? { reference: A2, floating: W2 } : {}, [a2, A2, W2]);
  }
  function en(e2) {
    void 0 === e2 && (e2 = {});
    let { nodeId: t2 } = e2, n2 = (function(e3) {
      let { open: t3 = false, onOpenChange: n3, elements: r3 } = e3, l3 = w(), i2 = o.useRef({}), [c3] = o.useState(() => /* @__PURE__ */ (function() {
        let e4 = /* @__PURE__ */ new Map();
        return { emit(t4, n4) {
          var r4;
          null == (r4 = e4.get(t4)) || r4.forEach((e5) => e5(n4));
        }, on(t4, n4) {
          e4.has(t4) || e4.set(t4, /* @__PURE__ */ new Set()), e4.get(t4).add(n4);
        }, off(t4, n4) {
          var r4;
          null == (r4 = e4.get(t4)) || r4.delete(n4);
        } };
      })()), s3 = null != L(), [a2, f3] = o.useState(r3.reference), d3 = (0, u.Jt)((e4, t4, r4) => {
        i2.current.openEvent = e4 ? t4 : void 0, c3.emit("openchange", { open: e4, event: t4, reason: r4, nested: s3 }), null == n3 || n3(e4, t4, r4);
      }), v3 = o.useMemo(() => ({ setPositionReference: f3 }), []), m3 = o.useMemo(() => ({ reference: a2 || r3.reference || null, floating: r3.floating || null, domReference: r3.reference }), [a2, r3.reference, r3.floating]);
      return o.useMemo(() => ({ dataRef: i2, open: t3, onOpenChange: d3, elements: m3, events: c3, floatingId: l3, refs: v3 }), [t3, d3, m3, c3, l3, v3]);
    })({ ...e2, elements: { reference: null, floating: null, ...e2.elements } }), r2 = e2.rootContext || n2, l2 = r2.elements, [c2, s2] = o.useState(null), [f2, d2] = o.useState(null), v2 = (null == l2 ? void 0 : l2.domReference) || c2, m2 = o.useRef(null), p2 = M();
    (0, u.OS)(() => {
      v2 && (m2.current = v2);
    }, [v2]);
    let E2 = (0, a.we)({ ...e2, elements: { ...l2, ...f2 && { reference: f2 } } }), g2 = o.useCallback((e3) => {
      let t3 = (0, i.vq)(e3) ? { getBoundingClientRect: () => e3.getBoundingClientRect(), getClientRects: () => e3.getClientRects(), contextElement: e3 } : e3;
      d2(t3), E2.refs.setReference(t3);
    }, [E2.refs]), y2 = o.useCallback((e3) => {
      ((0, i.vq)(e3) || null === e3) && (m2.current = e3, s2(e3)), ((0, i.vq)(E2.refs.reference.current) || null === E2.refs.reference.current || null !== e3 && !(0, i.vq)(e3)) && E2.refs.setReference(e3);
    }, [E2.refs]), R2 = o.useMemo(() => ({ ...E2.refs, setReference: y2, setPositionReference: g2, domReference: m2 }), [E2.refs, y2, g2]), h2 = o.useMemo(() => ({ ...E2.elements, domReference: v2 }), [E2.elements, v2]), b2 = o.useMemo(() => ({ ...E2, ...r2, refs: R2, elements: h2, nodeId: t2 }), [E2, R2, h2, t2, r2]);
    return (0, u.OS)(() => {
      r2.dataRef.current.floatingContext = b2;
      let e3 = null == p2 ? void 0 : p2.nodesRef.current.find((e4) => e4.id === t2);
      e3 && (e3.context = b2);
    }), o.useMemo(() => ({ ...E2, context: b2, refs: R2, elements: h2 }), [E2, R2, h2, b2]);
  }
  function er() {
    return (0, u.cX)() && (0, u.nr)();
  }
  function eo(e2, t2) {
    void 0 === t2 && (t2 = {});
    let { open: n2, onOpenChange: r2, events: l2, dataRef: c2, elements: s2 } = e2, { enabled: a2 = true, visibleOnly: f2 = true } = t2, d2 = o.useRef(false), v2 = o.useRef(-1), m2 = o.useRef(true);
    o.useEffect(() => {
      if (!a2) return;
      let e3 = (0, i.zk)(s2.domReference);
      function t3() {
        !n2 && (0, i.sb)(s2.domReference) && s2.domReference === (0, u.RS)((0, u.YE)(s2.domReference)) && (d2.current = true);
      }
      function r3() {
        m2.current = true;
      }
      function o2() {
        m2.current = false;
      }
      return e3.addEventListener("blur", t3), er() && (e3.addEventListener("keydown", r3, true), e3.addEventListener("pointerdown", o2, true)), () => {
        e3.removeEventListener("blur", t3), er() && (e3.removeEventListener("keydown", r3, true), e3.removeEventListener("pointerdown", o2, true));
      };
    }, [s2.domReference, n2, a2]), o.useEffect(() => {
      if (a2) return l2.on("openchange", e3), () => {
        l2.off("openchange", e3);
      };
      function e3(e4) {
        let { reason: t3 } = e4;
        ("reference-press" === t3 || "escape-key" === t3) && (d2.current = true);
      }
    }, [l2, a2]), o.useEffect(() => () => {
      S(v2);
    }, []);
    let p2 = o.useMemo(() => ({ onMouseLeave() {
      d2.current = false;
    }, onFocus(e3) {
      if (d2.current) return;
      let t3 = (0, u.EW)(e3.nativeEvent);
      if (f2 && (0, i.vq)(t3)) {
        if (er() && !e3.relatedTarget) {
          if (!m2.current && !(0, u.$u)(t3)) return;
        } else if (!(0, u.em)(t3)) return;
      }
      r2(true, e3.nativeEvent, "focus");
    }, onBlur(e3) {
      d2.current = false;
      let t3 = e3.relatedTarget, n3 = e3.nativeEvent, o2 = (0, i.vq)(t3) && t3.hasAttribute(k("focus-guard")) && "outside" === t3.getAttribute("data-type");
      v2.current = window.setTimeout(() => {
        var e4;
        let l3 = (0, u.RS)(s2.domReference ? s2.domReference.ownerDocument : document);
        (t3 || l3 !== s2.domReference) && ((0, u.gR)(null == (e4 = c2.current.floatingContext) ? void 0 : e4.refs.floating.current, l3) || (0, u.gR)(s2.domReference, l3) || o2 || r2(false, n3, "focus"));
      });
    } }), [c2, s2.domReference, r2, f2]);
    return o.useMemo(() => a2 ? { reference: p2 } : {}, [a2, p2]);
  }
  function eu(e2, t2, n2) {
    let r2 = /* @__PURE__ */ new Map(), o2 = "item" === n2, u2 = e2;
    if (o2 && e2) {
      let { [d]: t3, [v]: n3, ...r3 } = e2;
      u2 = r3;
    }
    return { ..."floating" === n2 && { tabIndex: -1, "data-floating-ui-focusable": "" }, ...u2, ...t2.map((t3) => {
      let r3 = t3 ? t3[n2] : null;
      return "function" == typeof r3 ? e2 ? r3(e2) : null : r3;
    }).concat(e2).reduce((e3, t3) => (t3 && Object.entries(t3).forEach((t4) => {
      let [n3, u3] = t4;
      if (!(o2 && [d, v].includes(n3))) if (0 === n3.indexOf("on")) {
        if (r2.has(n3) || r2.set(n3, []), "function" == typeof u3) {
          var l2;
          null == (l2 = r2.get(n3)) || l2.push(u3), e3[n3] = function() {
            for (var e4, t5 = arguments.length, o3 = Array(t5), u4 = 0; u4 < t5; u4++) o3[u4] = arguments[u4];
            return null == (e4 = r2.get(n3)) ? void 0 : e4.map((e5) => e5(...o3)).find((e5) => void 0 !== e5);
          };
        }
      } else e3[n3] = u3;
    }), e3), {}) };
  }
  function el(e2) {
    void 0 === e2 && (e2 = []);
    let t2 = e2.map((e3) => null == e3 ? void 0 : e3.reference), n2 = e2.map((e3) => null == e3 ? void 0 : e3.floating), r2 = e2.map((e3) => null == e3 ? void 0 : e3.item), u2 = o.useCallback((t3) => eu(t3, e2, "reference"), t2), l2 = o.useCallback((t3) => eu(t3, e2, "floating"), n2), i2 = o.useCallback((t3) => eu(t3, e2, "item"), r2);
    return o.useMemo(() => ({ getReferenceProps: u2, getFloatingProps: l2, getItemProps: i2 }), [u2, l2, i2]);
  }
  function ei(e2, t2, n2) {
    switch (e2) {
      case "vertical":
        return t2;
      case "horizontal":
        return n2;
      default:
        return t2 || n2;
    }
  }
  let ec = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", false]]);
  function es(e2, t2) {
    var n2, r2;
    void 0 === t2 && (t2 = {});
    let { open: l2, elements: i2, floatingId: c2 } = e2, { enabled: s2 = true, role: a2 = "dialog" } = t2, f2 = w(), d2 = (null == (n2 = i2.domReference) ? void 0 : n2.id) || f2, v2 = o.useMemo(() => {
      var e3;
      return (null == (e3 = (0, u.nd)(i2.floating)) ? void 0 : e3.id) || c2;
    }, [i2.floating, c2]), m2 = null != (r2 = ec.get(a2)) ? r2 : a2, p2 = null != L(), E2 = o.useMemo(() => "tooltip" === m2 || "label" === a2 ? { ["aria-" + ("label" === a2 ? "labelledby" : "describedby")]: l2 ? v2 : void 0 } : { "aria-expanded": l2 ? "true" : "false", "aria-haspopup": "alertdialog" === m2 ? "dialog" : m2, "aria-controls": l2 ? v2 : void 0, ..."listbox" === m2 && { role: "combobox" }, ..."menu" === m2 && { id: d2 }, ..."menu" === m2 && p2 && { role: "menuitem" }, ..."select" === a2 && { "aria-autocomplete": "none" }, ..."combobox" === a2 && { "aria-autocomplete": "list" } }, [m2, v2, p2, l2, d2, a2]), g2 = o.useMemo(() => {
      let e3 = { id: v2, ...m2 && { role: m2 } };
      return "tooltip" === m2 || "label" === a2 ? e3 : { ...e3, ..."menu" === m2 && { "aria-labelledby": d2 } };
    }, [m2, v2, d2, a2]), y2 = o.useCallback((e3) => {
      let { active: t3, selected: n3 } = e3, r3 = { role: "option", ...t3 && { id: v2 + "-fui-option" } };
      switch (a2) {
        case "select":
        case "combobox":
          return { ...r3, "aria-selected": n3 };
      }
      return {};
    }, [v2, a2]);
    return o.useMemo(() => s2 ? { reference: E2, floating: g2, item: y2 } : {}, [s2, E2, g2, y2]);
  }
  let ea = (e2) => e2.replace(/[A-Z]+(?![a-z])|[A-Z]/g, (e3, t2) => (t2 ? "-" : "") + e3.toLowerCase());
  function ef(e2, t2) {
    return "function" == typeof e2 ? e2(t2) : e2;
  }
  function ed(e2, t2) {
    void 0 === t2 && (t2 = {});
    let { initial: n2 = { opacity: 0 }, open: r2, close: l2, common: i2, duration: s2 = 250 } = t2, a2 = e2.placement, f2 = a2.split("-")[0], d2 = o.useMemo(() => ({ side: f2, placement: a2 }), [f2, a2]), v2 = "number" == typeof s2, m2 = (v2 ? s2 : s2.open) || 0, p2 = (v2 ? s2 : s2.close) || 0, [E2, g2] = o.useState(() => ({ ...ef(i2, d2), ...ef(n2, d2) })), { isMounted: y2, status: R2 } = (function(e3, t3) {
      void 0 === t3 && (t3 = {});
      let { open: n3, elements: { floating: r3 } } = e3, { duration: l3 = 250 } = t3, i3 = ("number" == typeof l3 ? l3 : l3.close) || 0, [s3, a3] = o.useState("unmounted"), f3 = (function(e4, t4) {
        let [n4, r4] = o.useState(e4);
        return e4 && !n4 && r4(true), o.useEffect(() => {
          if (!e4 && n4) {
            let e5 = setTimeout(() => r4(false), t4);
            return () => clearTimeout(e5);
          }
        }, [e4, n4, t4]), n4;
      })(n3, i3);
      return f3 || "close" !== s3 || a3("unmounted"), (0, u.OS)(() => {
        if (r3) {
          if (n3) {
            a3("initial");
            let e4 = requestAnimationFrame(() => {
              c.flushSync(() => {
                a3("open");
              });
            });
            return () => {
              cancelAnimationFrame(e4);
            };
          }
          a3("close");
        }
      }, [n3, r3]), { isMounted: f3, status: s3 };
    })(e2, { duration: s2 }), h2 = (0, u.SE)(n2), b2 = (0, u.SE)(r2), w2 = (0, u.SE)(l2), x2 = (0, u.SE)(i2);
    return (0, u.OS)(() => {
      let e3 = ef(h2.current, d2), t3 = ef(w2.current, d2), n3 = ef(x2.current, d2), r3 = ef(b2.current, d2) || Object.keys(e3).reduce((e4, t4) => (e4[t4] = "", e4), {});
      if ("initial" === R2 && g2((t4) => ({ transitionProperty: t4.transitionProperty, ...n3, ...e3 })), "open" === R2 && g2({ transitionProperty: Object.keys(r3).map(ea).join(","), transitionDuration: m2 + "ms", ...n3, ...r3 }), "close" === R2) {
        let r4 = t3 || e3;
        g2({ transitionProperty: Object.keys(r4).map(ea).join(","), transitionDuration: p2 + "ms", ...n3, ...r4 });
      }
    }, [p2, w2, h2, b2, x2, m2, R2, d2]), { isMounted: y2, styles: E2 };
  }
} }]);
