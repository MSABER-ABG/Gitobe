;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "a6960fcc-b2b5-25c1-0e25-d2675d4a7637");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 227909, (e) => {
  "use strict";
  var t = e.i(391398);
  let r = (0, e.i(275561).f)({ viewBox: "0 0 14 14", path: (0, t.jsx)("g", { fill: "currentColor", children: (0, t.jsx)("polygon", { points: "5.5 11.9993304 14 3.49933039 12.5 2 5.5 8.99933039 1.5 4.9968652 0 6.49933039" }) }) });
  e.s(["f", 0, r]);
}, 812405, 610038, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(66657), l = e.i(233924), n = e.i(470645), i = e.i(836241), s = e.i(403379), o = e.i(191788);
  function a(e2) {
    let t2 = (0, o.useRef)(null);
    return t2.current = e2, t2;
  }
  var u = e.i(441224), c = e.i(601428);
  function d(e2, t2 = "page") {
    return e2.touches ? (function(e3, t3 = "page") {
      let r2 = e3.touches[0] || e3.changedTouches[0];
      return { x: r2[`${t3}X`], y: r2[`${t3}Y`] };
    })(e2, t2) : (function(e3, t3 = "page") {
      return { x: e3[`${t3}X`], y: e3[`${t3}Y`] };
    })(e2, t2);
  }
  function f(e2, t2, r2, l2) {
    var n2;
    return n2 = /* @__PURE__ */ (function(e3, t3 = false) {
      function r3(t4) {
        e3(t4, { point: d(t4) });
      }
      return t3 ? (e4) => {
        let t4, l3 = void 0 !== (t4 = (0, c.f)(e4)).PointerEvent && e4 instanceof t4.PointerEvent ? "mouse" === e4.pointerType : e4 instanceof t4.MouseEvent;
        (!l3 || l3 && 0 === e4.button) && r3(e4);
      } : r3;
    })(r2, "pointerdown" === t2), e2.addEventListener(t2, n2, l2), () => {
      e2.removeEventListener(t2, n2, l2);
    };
  }
  let h = 1 / 60 * 1e3, p = "u" > typeof performance ? () => performance.now() : () => Date.now(), x = "u" > typeof window ? (e2) => window.requestAnimationFrame(e2) : (e2) => setTimeout(() => e2(p()), h), m = true, v = false, b = false, g = { delta: 0, timestamp: 0 }, j = ["read", "update", "preRender", "render", "postRender"], y = j.reduce((e2, t2) => {
    var r2;
    let l2, n2, i2, s2, o2, a2, u2;
    return e2[t2] = (r2 = () => v = true, l2 = [], n2 = [], i2 = 0, s2 = false, o2 = false, a2 = /* @__PURE__ */ new WeakSet(), u2 = { schedule: (e3, t3 = false, r3 = false) => {
      let o3 = r3 && s2, u3 = o3 ? l2 : n2;
      return t3 && a2.add(e3), -1 === u3.indexOf(e3) && (u3.push(e3), o3 && s2 && (i2 = l2.length)), e3;
    }, cancel: (e3) => {
      let t3 = n2.indexOf(e3);
      -1 !== t3 && n2.splice(t3, 1), a2.delete(e3);
    }, process: (e3) => {
      if (s2) {
        o2 = true;
        return;
      }
      if (s2 = true, [l2, n2] = [n2, l2], n2.length = 0, i2 = l2.length) for (let t3 = 0; t3 < i2; t3++) {
        let n3 = l2[t3];
        n3(e3), a2.has(n3) && (u2.schedule(n3), r2());
      }
      s2 = false, o2 && (o2 = false, u2.process(e3));
    } }), e2;
  }, {}), C = j.reduce((e2, t2) => {
    let r2 = y[t2];
    return e2[t2] = (e3, t3 = false, l2 = false) => (v || E(), r2.schedule(e3, t3, l2)), e2;
  }, {}), w = j.reduce((e2, t2) => (e2[t2] = y[t2].cancel, e2), {});
  j.reduce((e2, t2) => (e2[t2] = () => y[t2].process(g), e2), {});
  let S = (e2) => y[e2].process(g), k = (e2) => {
    v = false, g.delta = m ? h : Math.max(Math.min(e2 - g.timestamp, 40), 1), g.timestamp = e2, b = true, j.forEach(S), b = false, v && (m = false, x(k));
  }, E = () => {
    v = true, m = true, b || x(k);
  };
  var R = Object.defineProperty, F = (e2, t2, r2) => {
    let l2;
    return (l2 = "symbol" != typeof t2 ? t2 + "" : t2) in e2 ? R(e2, l2, { enumerable: true, configurable: true, writable: true, value: r2 }) : e2[l2] = r2, r2;
  };
  class P {
    constructor(e2, t2, r2) {
      var l2;
      if (F(this, "history", []), F(this, "startEvent", null), F(this, "lastEvent", null), F(this, "lastEventInfo", null), F(this, "handlers", {}), F(this, "removeListeners", () => {
      }), F(this, "threshold", 3), F(this, "win"), F(this, "updatePoint", () => {
        var e3, t3;
        if (!(this.lastEvent && this.lastEventInfo)) return;
        let r3 = H(this.lastEventInfo, this.history), l3 = null !== this.startEvent, n3 = (e3 = r3.offset, t3 = { x: 0, y: 0 }, ("number" == typeof e3 && "number" == typeof t3 ? O(e3, t3) : _(e3) && _(t3) ? Math.sqrt(O(e3.x, t3.x) ** 2 + O(e3.y, t3.y) ** 2) : 0) >= this.threshold);
        if (!l3 && !n3) return;
        let { timestamp: i3 } = g;
        this.history.push({ ...r3.point, timestamp: i3 });
        let { onStart: s3, onMove: o2 } = this.handlers;
        l3 || (s3?.(this.lastEvent, r3), this.startEvent = this.lastEvent), o2?.(this.lastEvent, r3);
      }), F(this, "onPointerMove", (e3, t3) => {
        this.lastEvent = e3, this.lastEventInfo = t3, C.update(this.updatePoint, true);
      }), F(this, "onPointerUp", (e3, t3) => {
        let r3 = H(t3, this.history), { onEnd: l3, onSessionEnd: n3 } = this.handlers;
        n3?.(e3, r3), this.end(), l3 && this.startEvent && l3?.(e3, r3);
      }), this.win = e2.view ?? window, (l2 = e2).touches && l2.touches.length > 1) return;
      this.handlers = t2, r2 && (this.threshold = r2), e2.stopPropagation(), e2.preventDefault();
      let n2 = { point: d(e2) }, { timestamp: i2 } = g;
      this.history = [{ ...n2.point, timestamp: i2 }];
      let { onSessionStart: s2 } = t2;
      s2?.(e2, H(n2, this.history)), this.removeListeners = /* @__PURE__ */ (function(...e3) {
        return (t3) => e3.reduce((e4, t4) => t4(e4), t3);
      })(f(this.win, "pointermove", this.onPointerMove), f(this.win, "pointerup", this.onPointerUp), f(this.win, "pointercancel", this.onPointerUp));
    }
    updateHandlers(e2) {
      this.handlers = e2;
    }
    end() {
      this.removeListeners?.(), w.update(this.updatePoint);
    }
  }
  function z(e2, t2) {
    return { x: e2.x - t2.x, y: e2.y - t2.y };
  }
  function H(e2, t2) {
    return { point: e2.point, delta: z(e2.point, t2[t2.length - 1]), offset: z(e2.point, t2[0]), velocity: (function(e3) {
      if (e3.length < 2) return { x: 0, y: 0 };
      let t3 = e3.length - 1, r2 = null, l2 = e3[e3.length - 1];
      for (; t3 >= 0 && (r2 = e3[t3], !(l2.timestamp - r2.timestamp > M(0.1))); ) t3--;
      if (!r2) return { x: 0, y: 0 };
      let n2 = (l2.timestamp - r2.timestamp) / 1e3;
      if (0 === n2) return { x: 0, y: 0 };
      let i2 = { x: (l2.x - r2.x) / n2, y: (l2.y - r2.y) / n2 };
      return 1 / 0 === i2.x && (i2.x = 0), 1 / 0 === i2.y && (i2.y = 0), i2;
    })(t2) };
  }
  let M = (e2) => 1e3 * e2;
  function O(e2, t2) {
    return Math.abs(e2 - t2);
  }
  function _(e2) {
    return "x" in e2 && "y" in e2;
  }
  var D = e.i(897325), $ = e.i(315965), N = e.i(988082), W = e.i(455902);
  function T(e2) {
    let { orientation: t2, vertical: r2, horizontal: l2 } = e2;
    return "vertical" === t2 ? r2 : l2;
  }
  var I = e.i(16120), L = e.i(216912), U = e.i(244180), A = e.i(358003);
  let [X, B] = (0, l.f)({ name: "SliderContext", hookName: "useSliderContext", providerName: "<Slider />" }), [G, K] = (0, l.f)({ name: "SliderStylesContext", hookName: "useSliderStyles", providerName: "<Slider />" }), Y = (0, L.f)((e2, l2) => {
    let c2 = { ...e2, orientation: e2?.orientation ?? "horizontal" }, d2 = (0, U.T)("Slider", c2), h2 = (0, r.f)(c2), { direction: p2 } = (0, I.f)();
    h2.direction = p2;
    let { getInputProps: x2, getRootProps: m2, ...v2 } = (function(e3) {
      var t2, r2;
      let { min: l3 = 0, max: n2 = 100, onChange: c3, value: d3, defaultValue: h3, isReversed: p3, direction: x3 = "ltr", orientation: m3 = "horizontal", id: v3, isDisabled: b3, isReadOnly: g3, onChangeStart: j2, onChangeEnd: y2, step: C2 = 1, getAriaValueText: w2, "aria-valuetext": S2, "aria-label": k2, "aria-labelledby": E2, name: R2, focusThumbOnChange: F2 = true, ...z2 } = e3, H2 = (0, i.f)(j2), M2 = (0, i.f)(y2), O2 = (0, i.f)(w2), _2 = (function(e4) {
        let { isReversed: t3, direction: r3, orientation: l4 } = e4;
        return "ltr" === r3 || "vertical" === l4 ? t3 : !t3;
      })({ isReversed: p3, direction: x3, orientation: m3 }), [I2, L2] = (0, s.f)({ value: d3, defaultValue: h3 ?? (t2 = l3, (r2 = n2) < t2 ? t2 : t2 + (r2 - t2) / 2), onChange: c3 }), [U2, A2] = (0, o.useState)(false), [X2, B2] = (0, o.useState)(false), G2 = !(b3 || g3), K2 = (n2 - l3) / 10, Y2 = C2 || (n2 - l3) / 100, V2 = (0, $.a)(I2, l3, n2), J2 = n2 - V2 + l3, Q2 = _2 ? J2 : V2, q2 = (0, $.w)(Q2, l3, n2), Z2 = "vertical" === m3, ee = a({ min: l3, max: n2, step: C2, isDisabled: b3, value: V2, isInteractive: G2, isReversed: _2, isVertical: Z2, eventSource: null, focusThumbOnChange: F2, orientation: m3 }), et = (0, o.useRef)(null), er = (0, o.useRef)(null), el = (0, o.useRef)(null), en = (0, o.useId)(), ei = v3 ?? en, [es, eo] = [`slider-thumb-${ei}`, `slider-track-${ei}`], ea = (0, o.useCallback)((e4) => {
        if (!et.current) return;
        let t3 = ee.current;
        t3.eventSource = "pointer";
        let r3 = et.current.getBoundingClientRect(), { clientX: l4, clientY: n3 } = e4.touches?.[0] ?? e4, i2 = (Z2 ? r3.bottom - n3 : l4 - r3.left) / (Z2 ? r3.height : r3.width);
        _2 && (i2 = 1 - i2);
        let s2 = (0, $.p)(i2, t3.min, t3.max);
        return t3.step && (s2 = parseFloat((0, $.J)(s2, t3.min, t3.step))), s2 = (0, $.a)(s2, t3.min, t3.max);
      }, [Z2, _2, ee]), eu = (0, o.useCallback)((e4) => {
        let t3 = ee.current;
        t3.isInteractive && (e4 = parseFloat((0, $.J)(e4, t3.min, Y2)), L2(e4 = (0, $.a)(e4, t3.min, t3.max)));
      }, [Y2, L2, ee]), ec = (0, o.useMemo)(() => ({ stepUp(e4 = Y2) {
        eu(_2 ? V2 - e4 : V2 + e4);
      }, stepDown(e4 = Y2) {
        eu(_2 ? V2 + e4 : V2 - e4);
      }, reset() {
        eu(h3 || 0);
      }, stepTo(e4) {
        eu(e4);
      } }), [eu, _2, V2, Y2, h3]), ed = (0, o.useCallback)((e4) => {
        let t3 = ee.current, r3 = { ArrowRight: () => ec.stepUp(), ArrowUp: () => ec.stepUp(), ArrowLeft: () => ec.stepDown(), ArrowDown: () => ec.stepDown(), PageUp: () => ec.stepUp(K2), PageDown: () => ec.stepDown(K2), Home: () => eu(t3.min), End: () => eu(t3.max) }[e4.key];
        r3 && (e4.preventDefault(), e4.stopPropagation(), r3(e4), t3.eventSource = "keyboard");
      }, [ec, eu, K2, ee]), ef = O2?.(V2) ?? S2, { getThumbStyle: eh, rootStyle: ep, trackStyle: ex, innerTrackStyle: em } = (0, o.useMemo)(() => (function(e4) {
        let { orientation: t3, thumbPercents: r3, isReversed: l4 } = e4, n3 = { position: "absolute", ...T({ orientation: t3, vertical: { left: "50%", transform: "translateX(-50%)", height: "100%" }, horizontal: { top: "50%", transform: "translateY(-50%)", width: "100%" } }) }, i2 = 1 === r3.length, s2 = [0, l4 ? 100 - r3[0] : r3[0]], o2 = i2 ? s2 : r3, a2 = o2[0];
        !i2 && l4 && (a2 = 100 - a2);
        let u2 = Math.abs(o2[o2.length - 1] - o2[0]), c4 = { ...n3, ...T({ orientation: t3, vertical: l4 ? { height: `${u2}%`, top: `${a2}%` } : { height: `${u2}%`, bottom: `${a2}%` }, horizontal: l4 ? { width: `${u2}%`, right: `${a2}%` } : { width: `${u2}%`, left: `${a2}%` } }) };
        return { trackStyle: n3, innerTrackStyle: c4, rootStyle: { position: "relative", touchAction: "none", WebkitTapHighlightColor: "rgba(0,0,0,0)", userSelect: "none", outline: 0 }, getThumbStyle: (e5) => ({ position: "absolute", userSelect: "none", WebkitUserSelect: "none", MozUserSelect: "none", msUserSelect: "none", touchAction: "none", ...T({ orientation: t3, vertical: { bottom: `${r3[e5]}%`, transform: "translate(-50%, 50%) scale(var(--slider-thumb-scale, 1))" }, horizontal: { left: `${r3[e5]}%`, transform: "translate(-50%, -50%) scale(var(--slider-thumb-scale, 1))" } }) }) };
      })({ isReversed: _2, orientation: ee.current.orientation, thumbPercents: [q2] }), [_2, q2, ee]), ev = (0, o.useCallback)(() => {
        ee.current.focusThumbOnChange && setTimeout(() => er.current?.focus());
      }, [ee]);
      function eb(e4) {
        let t3 = ea(e4);
        null != t3 && t3 !== ee.current.value && L2(t3);
      }
      (0, u.f)(() => {
        let e4 = ee.current;
        ev(), "keyboard" === e4.eventSource && M2?.(e4.value);
      }, [V2, M2]), (function(e4, t3) {
        let { onPan: r3, onPanStart: l4, onPanEnd: n3, onPanSessionStart: i2, onPanSessionEnd: s2, threshold: u2 } = t3, c4 = !!(r3 || l4 || n3 || i2 || s2), d4 = (0, o.useRef)(null), h4 = a({ onSessionStart: i2, onSessionEnd: s2, onStart: l4, onMove: r3, onEnd(e5, t4) {
          d4.current = null, n3?.(e5, t4);
        } });
        (0, o.useEffect)(() => {
          d4.current?.updateHandlers(h4.current);
        }), (0, o.useEffect)(() => {
          let t4 = e4.current;
          if (t4 && c4) return f(t4, "pointerdown", function(e5) {
            d4.current = new P(e5, h4.current, u2);
          });
        }, [e4, c4, h4, u2]), (0, o.useEffect)(() => () => {
          d4.current?.end(), d4.current = null;
        }, []);
      })(el, { onPanSessionStart(e4) {
        let t3 = ee.current;
        t3.isInteractive && (A2(true), ev(), eb(e4), H2?.(t3.value));
      }, onPanSessionEnd() {
        let e4 = ee.current;
        e4.isInteractive && (A2(false), M2?.(e4.value));
      }, onPan(e4) {
        ee.current.isInteractive && eb(e4);
      } });
      let eg = (0, o.useCallback)((e4 = {}, t3 = null) => ({ ...e4, ...z2, ref: (0, D.Y)(t3, el), tabIndex: -1, "aria-disabled": (0, N.p)(b3), "data-focused": (0, N.b)(X2), style: { ...e4.style, ...ep } }), [z2, b3, X2, ep]), ej = (0, o.useCallback)((e4 = {}, t3 = null) => ({ ...e4, ref: (0, D.Y)(t3, et), id: eo, "data-disabled": (0, N.b)(b3), style: { ...e4.style, ...ex } }), [b3, eo, ex]), ey = (0, o.useCallback)((e4 = {}, t3 = null) => ({ ...e4, ref: t3, style: { ...e4.style, ...em } }), [em]), eC = (0, o.useCallback)((e4 = {}, t3 = null) => ({ ...e4, ref: (0, D.Y)(t3, er), role: "slider", tabIndex: G2 ? 0 : void 0, id: es, "data-active": (0, N.b)(U2), "aria-valuetext": ef, "aria-valuemin": l3, "aria-valuemax": n2, "aria-valuenow": V2, "aria-orientation": m3, "aria-disabled": (0, N.p)(b3), "aria-readonly": (0, N.p)(g3), "aria-label": k2, "aria-labelledby": k2 ? void 0 : E2, style: { ...e4.style, ...eh(0) }, onKeyDown: (0, W.c)(e4.onKeyDown, ed), onFocus: (0, W.c)(e4.onFocus, () => B2(true)), onBlur: (0, W.c)(e4.onBlur, () => B2(false)) }), [G2, es, U2, ef, l3, n2, V2, m3, b3, g3, k2, E2, eh, ed]), ew = (0, o.useCallback)((e4, t3 = null) => {
        let r3 = !(e4.value < l3 || e4.value > n2), i2 = V2 >= e4.value, s2 = (0, $.w)(e4.value, l3, n2), o2 = { position: "absolute", pointerEvents: "none", ...(function(e5) {
          let { orientation: t4, vertical: r4, horizontal: l4 } = e5;
          return "vertical" === t4 ? r4 : l4;
        })({ orientation: m3, vertical: { bottom: _2 ? `${100 - s2}%` : `${s2}%` }, horizontal: { left: _2 ? `${100 - s2}%` : `${s2}%` } }) };
        return { ...e4, ref: t3, role: "presentation", "aria-hidden": true, "data-disabled": (0, N.b)(b3), "data-invalid": (0, N.b)(!r3), "data-highlighted": (0, N.b)(i2), style: { ...e4.style, ...o2 } };
      }, [b3, _2, n2, l3, m3, V2]), eS = (0, o.useCallback)((e4 = {}, t3 = null) => ({ ...e4, ref: t3, type: "hidden", value: V2, name: R2 }), [R2, V2]);
      return { state: { value: V2, isFocused: X2, isDragging: U2 }, actions: ec, getRootProps: eg, getTrackProps: ej, getInnerTrackProps: ey, getThumbProps: eC, getMarkerProps: ew, getInputProps: eS };
    })(h2), b2 = m2(), g2 = x2({}, l2);
    return (0, t.jsx)(X, { value: v2, children: (0, t.jsx)(G, { value: d2, children: (0, t.jsxs)(A.f.div, { ...b2, className: (0, n.f)("chakra-slider", c2.className), __css: d2.container, children: [c2.children, (0, t.jsx)("input", { ...g2 })] }) }) });
  });
  Y.displayName = "Slider";
  let V = (0, L.f)((e2, r2) => {
    let { getThumbProps: l2 } = B(), i2 = K(), s2 = l2(e2, r2);
    return (0, t.jsx)(A.f.div, { ...s2, className: (0, n.f)("chakra-slider__thumb", e2.className), __css: i2.thumb });
  });
  V.displayName = "SliderThumb";
  let J = (0, L.f)((e2, r2) => {
    let { getTrackProps: l2 } = B(), i2 = K(), s2 = l2(e2, r2);
    return (0, t.jsx)(A.f.div, { ...s2, className: (0, n.f)("chakra-slider__track", e2.className), __css: i2.track });
  });
  J.displayName = "SliderTrack";
  let Q = (0, L.f)((e2, r2) => {
    let { getInnerTrackProps: l2 } = B(), i2 = K(), s2 = l2(e2, r2);
    return (0, t.jsx)(A.f.div, { ...s2, className: (0, n.f)("chakra-slider__filled-track", e2.className), __css: i2.filledTrack });
  });
  Q.displayName = "SliderFilledTrack";
  let q = (0, L.f)((e2, r2) => {
    let { getMarkerProps: l2 } = B(), i2 = K(), s2 = l2(e2, r2);
    return (0, t.jsx)(A.f.div, { ...s2, className: (0, n.f)("chakra-slider__marker", e2.className), __css: i2.mark });
  });
  q.displayName = "SliderMark", e.s(["k", 0, Y, "y", 0, Q, "_", 0, q, "n", 0, V, "p", 0, J], 812405);
  var Z = e.i(429623);
  e.s(["f", () => Z.M], 610038);
}, 262634, (e, t, r) => {
  t.exports = function(e2, t2, r2) {
    return e2 == e2 && (void 0 !== r2 && (e2 = e2 <= r2 ? e2 : r2), void 0 !== t2 && (e2 = e2 >= t2 ? e2 : t2)), e2;
  };
}, 413829, (e, t, r) => {
  var l = e.r(262634), n = e.r(292921);
  t.exports = function(e2, t2, r2) {
    return void 0 === r2 && (r2 = t2, t2 = void 0), void 0 !== r2 && (r2 = (r2 = n(r2)) == r2 ? r2 : 0), void 0 !== t2 && (t2 = (t2 = n(t2)) == t2 ? t2 : 0), l(n(e2), t2, r2);
  };
}, 102544, (e, t, r) => {
  var l = e.r(291037), n = e.r(372285), i = Math.max;
  t.exports = function(e2, t2, r2) {
    var s = null == e2 ? 0 : e2.length;
    if (!s) return -1;
    var o = null == r2 ? 0 : n(r2);
    return o < 0 && (o = i(s + o, 0)), l(e2, t2, o);
  };
}, 374713, 959111, 828443, 795356, 686240, (e) => {
  "use strict";
  e.s(["Z", () => em, "h", () => ej, "y", () => eb, "g", () => ey, "a", () => eC, "S", () => ev], 374713), e.s(["i", () => ea, "N", () => ec, "O", () => ed, "Q", () => eu, "u", () => ep, "w", () => ex], 686240), e.s(["G", () => et, "f", () => er], 828443);
  var t = e.i(391398), r = e.i(428683), l = e.i(555145), n = e.i(344233), i = e.i(865639), s = e.i(812405), o = e.i(654656), a = e.i(524473), u = e.i(541075), c = e.i(408122), d = e.i(413829), f = e.i(191788), h = e.i(304521), p = e.i(325059), x = e.i(841711), m = e.i(448906), v = e.i(871968), b = e.i(227909), g = e.i(969641), j = e.i(216912), y = e.i(892194);
  e.i(828525);
  var C = e.i(896620), w = e.i(610038), S = e.i(854753);
  let k = (0, j.f)(({ color: e2, name: r2, isActive: l2, size: n2 = 8, onClick: i2, buttonProps: s2 }, o2) => {
    let a2 = (0, y.W)("gray.200", "gray.600"), u2 = (0, S.f)(e2) ? "white" : "black";
    return (0, t.jsx)(C.f, { label: r2, placement: "top", isDisabled: !r2, children: (0, t.jsx)(g.f, { display: "inline-block", alignSelf: "center", boxSize: n2, borderRadius: "md", border: "1px solid", borderColor: a2, color: u2, css: (0, w.f)(e2), onClick: () => i2?.(e2), variant: "unstyled", minW: n2, fontSize: "xs", transitionProperty: "border", transitionDuration: "normal", ref: o2, ...s2, children: l2 && (0, t.jsx)(b.f, {}) }) });
  });
  k.displayName = "ThemeColorIcon";
  var E = e.i(721455), R = e.i(148318), F = e.i(704273), P = e.i(182895), z = e.i(259658);
  let H = ({ mode: e2, setMode: r2 }) => (0, t.jsxs)(E.k, { children: [(0, t.jsx)(R.f, { as: g.f, size: "sm", rightIcon: (0, t.jsx)(u.f, { icon: a.dH, size: "sm" }), minW: 24, textAlign: "start", children: e2 }), (0, t.jsx)(F.f, { children: (0, t.jsx)(z.f, { defaultValue: e2, value: e2, title: c.X._({ id: "YDWhuY" }), type: "radio", onChange: r2, children: ["HEX", "RGB", "HSL"].map((e3) => (0, t.jsx)(P.f, { value: e3, children: e3 }, e3)) }) })] });
  e.s(["f", 0, H], 959111);
  var M = e.i(965837), O = e.i(774314), _ = e.i(306841), D = e.i(891494), $ = e.i(882255), N = e.i(50034), W = e.i(935020), T = e.i(865786), I = e.i(878726), L = e.i(260241), U = e.i(480801), A = e.i(595995), X = e.i(887527), B = e.i(358280), G = e.i(744814), K = e.i(626903), Y = e.i(44274), V = e.i(747820), J = e.i(402818), Q = e.i(613616), q = e.i(641099), Z = e.i(102544);
  e.i(619444);
  var ee = e.i(691149);
  let et = 45, er = (e2) => {
    let [r2, n2] = (0, f.useState)("HEX"), { updateColor: i2, color: s2 } = e2, [a2, u2] = (0, f.useState)(0), c2 = s2.stops[a2], d2 = (0, f.useCallback)((e3, t2) => {
      let r3 = [...s2.stops];
      void 0 === t2 ? (r3.splice(e3, 1), u2(Math.min(e3, r3.length - 1))) : (r3[e3] = t2, u2(e3)), i2({ ...s2, stops: r3 });
    }, [s2, i2]), h2 = (0, f.useCallback)((e3) => {
      let t2 = [...s2.stops];
      t2.push(e3), t2.sort((e4, t3) => e4.position - t3.position), u2((0, Z.default)(t2, e3)), i2({ ...s2, stops: t2 });
    }, [s2, i2]), p2 = (0, f.useCallback)((e3) => {
      d2(a2, { ...c2, color: e3 });
    }, [c2, a2, d2]);
    return (0, t.jsxs)(o.f, { align: "start", spacing: 4, children: [(0, t.jsx)(el, { ...e2, addStop: h2, currentStop: c2, updateStop: d2, currentStopIndex: a2, setCurrentStopIndex: u2 }), (0, t.jsx)(ex, { ...e2, updateColor: (e3) => {
      "linear-gradient" === e3.type ? i2(e3) : p2(e3?.color);
    } }), (0, t.jsx)(J.f, {}), (0, t.jsxs)(o.f, { children: [(0, t.jsx)(eC, { color: c2.color, onChange: p2, swatchColor: s2 }, a2), (0, t.jsxs)(l.f, { flex: 1, w: "100%", children: [(0, t.jsx)(H, { mode: r2, setMode: n2 }), "HEX" === r2 && (0, t.jsx)(eb, { initialFocusRef: e2.initialFocusRef, color: c2.color, updateColor: p2, placeholder: em.color }), "HSL" === r2 && (0, t.jsx)(ej, { color: c2.color, updateColor: p2 }), "RGB" === r2 && (0, t.jsx)(ey, { color: c2.color, updateColor: p2 })] }), (0, t.jsx)(en, { ...e2 })] })] });
  }, el = ({ color: e2, updateStop: r2, currentStopIndex: i2, setCurrentStopIndex: o2, addStop: d2 }) => {
    let f2 = (0, y.W)("gray.200", "gray.600"), { stops: h2 } = e2, p2 = h2.length > 2, x2 = h2.length < 5;
    return (0, t.jsxs)(l.f, { w: "100%", spacing: 0, children: [(0, t.jsx)(Q.f, { borderRadius: "full", background: (0, ee.f)({ ...e2, angle: 90 }), pos: "relative", h: 3, border: "1px solid", borderColor: f2, flex: 1, me: 2, children: h2.map((e3, l2) => {
      let n2 = l2 === i2;
      return (0, t.jsx)(Q.f, { pos: "absolute", inset: 0, top: -1.5, children: (0, t.jsxs)(s.k, { size: "lg", value: e3.position, min: 0, max: 100, step: 1, onChange: (t2) => {
        r2(l2, { ...e3, position: t2 });
      }, onClick: () => o2(l2), children: [(0, t.jsx)(s.p, { bg: "transparent", h: 3 }), (0, t.jsx)(s.n, { borderWidth: 3, borderColor: "white", boxSize: "24px", shadow: "md", outline: n2 ? "2px solid" : "1px solid", outlineColor: n2 ? "trueblue.300" : "blackAlpha.200", bg: e3.color })] }) }, l2);
    }) }), (0, t.jsx)(C.f, { label: (0, t.jsx)(B.O, { id: "VztmP9" }), children: (0, t.jsx)(n.f, { icon: (0, t.jsx)(u.f, { icon: a.LT }), "aria-label": c.X._({ id: "VztmP9" }), onClick: () => r2(i2, void 0), size: "sm", variant: "ghost", isDisabled: !p2 }) }), (0, t.jsx)(C.f, { label: (0, t.jsx)(B.O, { id: "MKajKJ" }), children: (0, t.jsx)(n.f, { icon: (0, t.jsx)(u.f, { icon: a.$E }), "aria-label": c.X._({ id: "MKajKJ" }), onClick: () => {
      d2(ei(e2));
    }, size: "sm", variant: "ghost", isDisabled: !x2, "data-testid": "theme-add-item-button" }) })] });
  }, en = (e2) => {
    let r2 = (0, y.W)("gray.500", "gray.400"), { color: l2, updateColor: n2 } = e2;
    return (0, t.jsxs)(o.f, { align: "start", w: "100%", children: [(0, t.jsx)(X.f, { fontWeight: "600", fontSize: "sm", color: r2, children: (0, t.jsx)(B.O, { id: "YMybpT" }) }), (0, t.jsx)(q.f, { columns: 4, spacing: 2, w: "100%", children: es.map((e3) => {
      let r3 = l2.angle === e3.value;
      return (0, t.jsx)(k, { color: { ...l2, angle: e3.value }, onClick: () => n2({ ...l2, angle: e3.value }), isActive: r3, buttonProps: { w: "100%" }, name: e3.label }, e3.value);
    }) })] });
  }, ei = (e2) => {
    let t2 = e2.stops[0], r2 = e2.stops[1], l2 = e2.stops.reduce((l3, n2, i2) => {
      let s2 = e2.stops[i2 + 1];
      if (!s2) return l3;
      let o2 = s2.position - n2.position;
      return o2 > l3.distance ? (t2 = n2, r2 = s2, { distance: o2, position: n2.position + o2 / 2 }) : l3;
    }, { distance: 0, position: 0 });
    return { color: (0, v.C)(t2.color, r2.color, l2.position / 100), position: l2.position };
  }, es = [{ label: "0\xB0", value: 0 }, { label: "45\xB0", value: 45 }, { label: "90\xB0", value: 90 }, { label: "135\xB0", value: 135 }, { label: "180\xB0", value: 180 }, { label: "225\xB0", value: 225 }, { label: "270\xB0", value: 270 }, { label: "315\xB0", value: 315 }], eo = (0, j.f)(({ color: e2, updateColor: r2, defaultColor: l2 = { type: "solid", color: "#000000" }, onClick: s2, canReset: o2, dataTestId: d2, size: f2 = "md" }, h2) => {
    let p2 = (0, y.W)("white", "elevation.2");
    return (0, t.jsxs)(M.H, { size: f2, "data-testid": d2, children: [(0, t.jsx)(i.f, { type: "text", placeholder: l2 ? `${(0, x._)(l2)} ${c.X._({ id: "P9Cyl9" })}` : c.X._({ id: "ovBPCi" }), value: e2 ? (0, x._)(e2) : "", readOnly: true, fontFamily: "monospace", bg: p2, onFocus: s2 }), (0, t.jsx)(O.K, { children: (0, t.jsx)(k, { color: e2 || l2, ref: h2, onClick: s2, size: "sm" === f2 ? 6 : 7 }) }), o2 && (0, t.jsx)(O.w, { children: (0, t.jsx)(C.f, { label: (0, t.jsx)(B.O, { id: "L-rMC9" }), placement: "top", children: (0, t.jsx)(n.f, { "aria-label": c.X._({ id: "cnGeoo" }), variant: "ghost", onClick: () => r2(void 0), icon: (0, t.jsx)(u.f, { icon: a.ir }), size: "sm", colorScheme: "red" }) }) })] });
  });
  eo.displayName = "ThemeColorPickerInput", e.s(["f", 0, eo], 795356);
  let ea = (e2) => {
    let r2 = (0, f.useRef)(null);
    return (0, t.jsxs)(_.f, { isLazy: true, variant: "modal", strategy: "fixed", modifiers: [{ name: "preventOverflow", options: { altAxis: true } }], initialFocusRef: r2, children: [(0, t.jsx)(N.f, { children: (0, t.jsx)(eo, { ...e2, canReset: !!(e2.alwaysShowReset || e2.color && e2.defaultColor) }) }), (0, t.jsx)(W.f, { children: (0, t.jsx)($.f, { "data-in-editor-focus": true, zIndex: "modalPopover", border: "1px solid", borderColor: "gray.50", children: (0, t.jsx)(D.f, { children: (0, t.jsx)(eh, { ...e2, initialFocusRef: r2 }) }) }) })] });
  }, eu = (e2) => (0, t.jsx)(ea, { ...e2, solidOnly: true }), ec = (e2) => (0, t.jsx)(ea, { ...e2, gradientOnly: true }), ed = (e2) => (0, t.jsx)(ea, { ...e2 }), ef = ["solid", "linear-gradient"], eh = (e2) => {
    let { color: r2, updateColor: n2, gradientOnly: i2, solidOnly: s2 } = e2, o2 = r2?.type || "solid", c2 = ef.indexOf(o2), d2 = (0, f.useCallback)((e3) => {
      let t2 = ef[e3];
      if (o2 === t2) return;
      let l2 = (0, m.f)(r2 || em);
      "solid" === t2 ? n2({ color: l2, ...r2, type: "solid" }) : "linear-gradient" === t2 && n2({ stops: [{ color: l2, position: 0 }, { color: (0, Y.f)(l2, (0, V.f)(l2) ? 20 : -20), position: 100 }], angle: et, ...r2, type: "linear-gradient" });
    }, [o2, r2, n2]);
    return s2 ? (0, t.jsx)(ev, { ...e2 }) : i2 && r2?.type === "linear-gradient" ? (0, t.jsx)(er, { ...e2, color: r2, updateColor: n2 }) : (0, t.jsxs)(A.i, { variant: "soft-rounded", size: "sm", isFitted: true, isLazy: true, index: c2, onChange: d2, children: [(0, t.jsxs)(I.f, { children: [(0, t.jsx)(T.f, { children: (0, t.jsxs)(l.f, { children: [(0, t.jsx)(u.f, { icon: a.mw, fixedWidth: true }), (0, t.jsx)(B.O, { id: "5bi1la" })] }) }), (0, t.jsx)(T.f, { children: (0, t.jsxs)(l.f, { children: [(0, t.jsx)(u.f, { icon: a.g4, fixedWidth: true }), (0, t.jsx)(B.O, { id: "_S8bMP" })] }) })] }), (0, t.jsxs)(U.f, { children: [(0, t.jsx)(L.f, { p: 0, pt: 4, children: (0, t.jsx)(ev, { ...e2 }) }), (0, t.jsx)(L.f, { p: 0, pt: 4, children: (0, t.jsx)(er, { ...e2, color: r2 }) })] })] });
  }, ep = ({ colors: e2, updateColors: r2, buttonLabel: l2, maxColors: i2 = 10, minColors: s2 = 0, theme: o2, palette: d2, solidOnly: h2 }) => {
    let p2 = (0, f.useCallback)((t2) => {
      let l3 = [...e2];
      l3.splice(t2, 1), r2(l3);
    }, [e2, r2]), x2 = (0, f.useCallback)((t2, l3) => {
      if (!l3) return void p2(t2);
      let n2 = [...e2];
      n2[t2] = l3, r2(n2);
    }, [e2, r2, p2]), m2 = (0, f.useCallback)(() => {
      r2([...e2, em]);
    }, [e2, r2]);
    return (0, t.jsxs)(t.Fragment, { children: [e2.map((r3, l3) => (0, t.jsxs)(M.H, { mb: 2, css: { isolation: "unset" }, children: [(0, t.jsx)(ed, { theme: o2, color: r3, updateColor: (e3) => x2(l3, e3), palette: d2, solidOnly: h2 }), e2.length > s2 && (0, t.jsx)(O.w, { children: (0, t.jsx)(C.f, { label: (0, t.jsx)(B.O, { id: "DXNS21" }), placement: "top", children: (0, t.jsx)(n.f, { "aria-label": c.X._({ id: "cnGeoo" }), variant: "ghost", size: "sm", colorScheme: "red", onClick: () => p2(l3), icon: (0, t.jsx)(u.f, { icon: a.LT }) }) }) })] }, l3)), e2.length < i2 && (0, t.jsx)(g.f, { onClick: m2, variant: "plain", size: "sm", leftIcon: (0, t.jsx)(u.f, { icon: a.$E }), "data-testid": "theme-add-item-button", children: l2 || (0, t.jsx)(B.O, { id: "Fz6khn" }) })] });
  }, ex = ({ theme: e2, color: r2, updateColor: n2, solidOnly: i2 = false, palette: s2 = "theme" }) => {
    let a2 = [];
    return ("theme" === s2 ? a2 = (0, x.E)(e2, i2) : "accent" === s2 && (a2 = (0, G.f)(e2)), i2 && (a2 = a2.filter(K.f)), 0 === a2.length) ? null : (0, t.jsxs)(o.f, { align: "start", children: [(0, t.jsx)(X.f, { fontWeight: "600", fontSize: "sm", color: "gray.500", children: (0, t.jsx)(B.O, { id: "DNUgpN" }) }), (0, t.jsx)(l.f, { wrap: "wrap", children: a2.map((e3, l2) => (0, t.jsx)(k, { name: (0, K.f)(e3) ? (0, x._)(e3) : void 0, color: e3, onClick: n2, isActive: r2 && (0, x.P)(r2, e3) }, l2)) })] });
  }, em = { type: "solid", color: "#FF0000" }, ev = (e2) => {
    let [r2, n2] = (0, f.useState)("HEX"), i2 = e2.color || e2.defaultColor || em, s2 = (0, m.f)(i2), { updateColor: a2 } = e2, u2 = (0, f.useCallback)((e3) => {
      a2({ type: "solid", color: e3 });
    }, [a2]);
    return (0, t.jsxs)(o.f, { align: "start", spacing: 4, children: [(0, t.jsx)(ex, { ...e2 }), (0, t.jsxs)(o.f, { children: [(0, t.jsx)(eC, { color: s2, onChange: u2, swatchColor: i2 }), (0, t.jsxs)(l.f, { flex: 1, w: "100%", children: [(0, t.jsx)(H, { mode: r2, setMode: n2 }), "HEX" === r2 && (0, t.jsx)(eb, { initialFocusRef: e2.initialFocusRef, revertOnInvalid: e2.revertOnInvalidHex, color: s2, updateColor: u2, placeholder: em.color }), "HSL" === r2 && (0, t.jsx)(ej, { color: s2, updateColor: u2 }), "RGB" === r2 && (0, t.jsx)(ey, { color: s2, updateColor: u2 })] })] })] });
  }, eb = ({ color: e2, updateColor: r2, placeholder: l2, initialFocusRef: n2, revertOnInvalid: s2 = false, commitOnChange: o2 = true }) => {
    let [a2, u2] = (0, f.useState)(e2), [c2, d2] = (0, f.useState)(false), h2 = (0, f.useRef)(false);
    (0, f.useEffect)(() => {
      u2(e2.toUpperCase());
    }, [e2]);
    let p2 = (0, f.useCallback)((e3) => {
      let t2 = e3.target.value;
      h2.current = false, u2(t2), o2 && (0, v.Q)(t2) && r2(t2);
    }, [o2, r2]), x2 = (0, f.useCallback)((t2) => {
      let l3 = t2.target.value, n3 = (0, v.U)(l3);
      if (null !== n3) return void r2(n3);
      let i2 = (0, v.d)(l3);
      (0, v.Q)(i2) ? r2(i2) : s2 ? u2(e2.toUpperCase()) : r2("#000000");
    }, [e2, s2, r2]), m2 = (0, f.useCallback)((t2) => {
      if (h2.current) {
        h2.current = false;
        return;
      }
      t2.target.value.toUpperCase() !== e2.toUpperCase() && x2(t2);
    }, [e2, x2]), b2 = (0, f.useCallback)((e3) => {
      "Enter" === e3.key && (h2.current = true, x2(e3));
    }, [x2]);
    return (0, f.useEffect)(() => {
      n2 && !c2 && (n2.current?.select(), d2(true));
    }, [c2, n2]), (0, t.jsx)(i.f, { ref: n2, size: "sm", type: "text", flexGrow: 1, flexBasis: 20, minW: 0, value: a2, onChange: p2, onBlur: m2, onKeyDown: b2, fontFamily: "mono", placeholder: l2, "data-testid": "color-picker-text-input-hex" });
  }, eg = ({ value: e2, max: r2, onCommit: l2, commitOnChange: n2 }) => {
    let [s2, o2] = (0, f.useState)(String(e2)), a2 = (0, f.useRef)(false);
    (0, f.useEffect)(() => {
      o2(String(e2));
    }, [e2]);
    let u2 = (t2) => {
      let n3 = Number(t2);
      if ("" === t2.trim() || !Number.isFinite(n3)) return void o2(String(e2));
      let i2 = (0, d.default)(Math.round(n3), 0, r2);
      o2(String(i2)), i2 !== e2 && l2(i2);
    };
    return (0, t.jsx)(i.f, { size: "sm", type: "number", value: n2 ? e2 : s2, onChange: (e3) => {
      a2.current = false, n2 ? l2(Number(e3.target.value)) : o2(e3.target.value);
    }, onBlur: (e3) => {
      if (!n2) {
        if (a2.current) {
          a2.current = false;
          return;
        }
        u2(e3.target.value);
      }
    }, onKeyDown: (e3) => {
      n2 || "Enter" !== e3.key || (a2.current = true, u2(e3.currentTarget.value));
    }, min: 0, max: r2, step: 1, flex: 1, minW: 0 });
  }, ej = ({ color: e2, updateColor: r2, commitOnChange: n2 = true }) => {
    let i2 = (0, h.default)(e2).toHsl(), [s2, o2, a2] = [i2.h, 100 * i2.s, 100 * i2.l], u2 = (e3) => r2((0, h.default)({ h: e3.h, s: e3.s / 100, l: e3.l / 100 }).toHexString());
    return (0, t.jsxs)(l.f, { flexGrow: 1, flexBasis: 44, minW: 0, children: [(0, t.jsx)(eg, { value: Math.round(s2), max: 360, onCommit: (e3) => u2({ h: e3, s: o2, l: a2 }), commitOnChange: n2 }), (0, t.jsx)(eg, { value: Math.round(o2), max: 100, onCommit: (e3) => u2({ h: s2, s: e3, l: a2 }), commitOnChange: n2 }), (0, t.jsx)(eg, { value: Math.round(a2), max: 100, onCommit: (e3) => u2({ h: s2, s: o2, l: e3 }), commitOnChange: n2 })] });
  }, ey = ({ color: e2, updateColor: r2, commitOnChange: n2 = true }) => {
    let { r: i2, g: s2, b: o2 } = (0, h.default)(e2).toRgb(), a2 = (e3) => r2((0, h.default)(e3).toHexString());
    return (0, t.jsxs)(l.f, { flexGrow: 1, flexBasis: 44, minW: 0, children: [(0, t.jsx)(eg, { value: i2, max: 255, onCommit: (e3) => a2({ r: e3, g: s2, b: o2 }), commitOnChange: n2 }), (0, t.jsx)(eg, { value: s2, max: 255, onCommit: (e3) => a2({ r: i2, g: e3, b: o2 }), commitOnChange: n2 }), (0, t.jsx)(eg, { value: o2, max: 255, onCommit: (e3) => a2({ r: i2, g: s2, b: e3 }), commitOnChange: n2 })] });
  }, eC = ({ color: e2, onChange: r2, swatchColor: n2, onEyeDropperChange: i2 = r2 }) => {
    let [s2, a2] = ew(e2);
    return (0, t.jsxs)(o.f, { w: "100%", children: [(0, t.jsx)(eR, { color: e2, onChange: r2, hue: s2 }), (0, t.jsxs)(l.f, { w: "100%", spacing: 4, children: [(0, t.jsx)(k, { color: n2 }), (0, t.jsx)(eE, { color: e2, onChange: r2, hue: s2, onHueChange: a2 }), (0, t.jsx)(eF, { color: e2, onChange: i2 })] })] });
  }, ew = (e2) => {
    let t2 = (0, h.default)(e2).toHsv(), [r2, l2] = (0, f.useState)(t2.h), n2 = eS((0, h.default)({ h: r2, s: t2.s, v: t2.v }), (0, h.default)(e2)) ? r2 : t2.h;
    return (0, f.useEffect)(() => {
      n2 !== r2 && l2(n2);
    }, [n2, r2]), [n2, l2];
  }, eS = (e2, t2) => {
    let r2 = e2.toRgb(), l2 = t2.toRgb();
    return 1 >= Math.abs(r2.r - l2.r) && 1 >= Math.abs(r2.g - l2.g) && 1 >= Math.abs(r2.b - l2.b);
  }, ek = (e2) => {
    e2.currentTarget.setPointerCapture?.(e2.pointerId);
  }, eE = ({ color: e2, onChange: r2, hue: l2, onHueChange: n2 }) => {
    let i2 = (0, h.default)(e2).toHsv(), o2 = (0, p.i)();
    return (0, t.jsxs)(s.k, { min: 0, max: 360, value: l2, size: "lg", onChange: (e3) => {
      n2(e3), 0 !== i2.s && 0 !== i2.v && r2((0, h.default)({ h: e3, s: i2.s, v: i2.v }).toHexString());
    }, step: 0.1, focusThumbOnChange: false, onPointerDownCapture: ek, children: [(0, t.jsx)(s.p, { h: 3, borderRadius: "full", bgImage: `linear-gradient(to ${o2 ? "left" : "right"}, #FF0000, #FFFF00, #00FF00, #00FFFF, #0000FF, #FF00FF, #FF0000)` }), (0, t.jsx)(s.n, { borderWidth: 3, borderColor: "white", bg: `hsl(${l2}, 100%, 50%)`, boxSize: "24px", shadow: "md", outline: "1px solid", outlineColor: "blackAlpha.200" })] });
  }, eR = ({ color: e2, onChange: l2, hue: n2 }) => {
    let [i2, s2] = (0, f.useState)(false), o2 = (0, f.useRef)(null), a2 = (0, f.useRef)(null), u2 = (0, f.useRef)(null), c2 = (0, f.useRef)(null), p2 = (0, h.default)({ h: n2, s: 100, v: 100 }), x2 = (0, f.useCallback)((e3, t2) => {
      if (!o2.current) return;
      let r2 = e3 / o2.current.clientWidth, l3 = 1 - t2 / o2.current.clientHeight;
      return { h: n2, s: (0, d.default)(r2, 0, 1), v: (0, d.default)(l3, 0, 1) };
    }, [n2]), m2 = (0, f.useCallback)((e3) => {
      if (!o2.current) return { x: 0, y: 0 };
      let t2 = (0, h.default)(e3).toHsv(), r2 = t2.s, l3 = t2.v;
      return { x: r2 * o2.current.clientWidth, y: (1 - l3) * o2.current.clientHeight };
    }, []), v2 = (0, f.useCallback)(() => {
      let e3 = o2.current, t2 = e3?.getContext("2d");
      if (!e3 || !t2) return;
      let r2 = e3.width, l3 = e3.height, n3 = t2.createLinearGradient(0, 0, r2, 0);
      n3.addColorStop(0, "white"), n3.addColorStop(1, p2.toHexString()), t2.fillStyle = n3, t2.fillRect(0, 0, r2, l3);
      let i3 = t2.createLinearGradient(0, 0, 0, l3);
      i3.addColorStop(0, "rgba(0,0,0,0)"), i3.addColorStop(1, "black"), t2.fillStyle = i3, t2.fillRect(0, 0, r2, l3);
    }, [p2]), b2 = (0, f.useCallback)((e3, t2) => {
      if (!o2.current || !a2.current) return { x: 0, y: 0 };
      let r2 = o2.current.clientWidth, l3 = o2.current.clientHeight, n3 = (0, d.default)(e3, 0, r2), i3 = (0, d.default)(t2, 0, l3);
      return a2.current.style.left = `${n3}px`, a2.current.style.top = `${i3}px`, c2.current = { x: n3, y: i3 }, { x: n3, y: i3 };
    }, []);
    (0, f.useEffect)(() => {
      v2();
      let t2 = o2.current, r2 = c2.current;
      if (t2 && r2 && (0, h.default)({ h: n2, s: (0, d.default)(r2.x / t2.clientWidth, 0, 1), v: (0, d.default)(1 - r2.y / t2.clientHeight, 0, 1) }).toHexString() === (0, h.default)(e2).toHexString()) return;
      let { x: l3, y: i3 } = m2(e2);
      b2(l3, i3);
    }, [e2, n2, m2, v2, b2]);
    let g2 = (0, f.useCallback)((e3) => {
      if (!u2.current) return;
      let t2 = u2.current.getBoundingClientRect(), { x: r2, y: n3 } = b2(e3.clientX - t2.left, e3.clientY - t2.top), i3 = x2(r2, n3);
      i3 && (l2((0, h.default)(i3).toHexString()), e3.preventDefault());
    }, [l2, x2, b2]), j2 = (0, f.useCallback)((e3) => {
      s2(false), e3.preventDefault();
    }, []), y2 = (0, f.useCallback)((e3) => {
      s2(true), g2(e3), e3.preventDefault();
    }, [g2]);
    return (0, f.useEffect)(() => {
      if (i2) return document.addEventListener("mousemove", g2), document.addEventListener("mouseup", j2), () => {
        document.removeEventListener("mousemove", g2), document.removeEventListener("mouseup", j2);
      };
    }, [g2, j2, i2]), (0, t.jsxs)(r.f, { pos: "relative", w: "100%", ref: u2, onMouseDown: y2, onPointerDown: ek, children: [(0, t.jsx)(r.f, { ref: a2, pos: "absolute", w: 5, h: 5, border: "2px solid white", borderRadius: "full", transform: `translate(-50%, -50%) scale(${i2 ? 1.2 : 1})`, boxShadow: "md", transitionProperty: "transform", transitionDuration: "normal", bg: (0, h.default)(e2).toHexString(), outline: "1px solid", outlineColor: "blackAlpha.200" }), (0, t.jsx)(r.f, { as: "canvas", ref: o2, width: "100%", height: "150px", borderRadius: "md", shadow: "base", border: "1px solid", borderColor: "gray.200" })] });
  }, eF = ({ onChange: e2 }) => {
    let r2 = (0, f.useCallback)(() => {
      new window.EyeDropper().open().then((t2) => {
        e2(t2.sRGBHex);
      }).catch((e3) => {
        console.error("Eyedropper error:", e3);
      });
    }, [e2]);
    return "EyeDropper" in window ? (0, t.jsx)(n.f, { size: "sm", icon: (0, t.jsx)(u.f, { fixedWidth: true, icon: a.cM }), onClick: r2, variant: "ghost", "aria-label": c.X._({ id: "A94-Ww" }) }) : null;
  };
}, 619444, 691149, (e) => {
  "use strict";
  e.i(158417), e.s([], 619444);
  var t = e.i(429623);
  e.s(["f", () => t.et], 691149);
}, 854753, (e) => {
  "use strict";
  var t = e.i(429623);
  e.s(["f", () => t.W]);
}, 44274, (e) => {
  "use strict";
  var t = e.i(481669);
  e.s(["f", () => t.Y]);
}, 747820, (e) => {
  "use strict";
  var t = e.i(481669);
  e.s(["f", () => t.t]);
}]);
