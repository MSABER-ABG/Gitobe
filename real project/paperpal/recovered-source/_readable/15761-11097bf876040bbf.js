"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[15761], { 15761: (e, t, r) => {
  r.d(t, { Mz: () => ev, bm: () => eC, UC: () => eg, ZL: () => em, bL: () => ep, l9: () => eh });
  var n = r(53239), o = r(41375), a = r(5079), l = r(99363), c = r(56830), i = r(10692), u = r(75728), s = r(45034), d = r(52192), f = r(6902), p = r(12372), v = r(28073), h = r(98469), m = r(69722), g = r(48993), C = r(80594), w = r(99015), b = r(87346), y = (0, r(91845).f)(), R = function() {
  }, E = n.forwardRef(function(e2, t2) {
    var r2 = n.useRef(null), o2 = n.useState({ onScrollCapture: R, onWheelCapture: R, onTouchMoveCapture: R }), a2 = o2[0], l2 = o2[1], c2 = e2.forwardProps, i2 = e2.children, u2 = e2.className, s2 = e2.removeScrollBar, d2 = e2.enabled, f2 = e2.shards, p2 = e2.sideCar, v2 = e2.noIsolation, h2 = e2.inert, m2 = e2.allowPinchZoom, g2 = e2.as, w2 = e2.gapMode, E2 = (0, C.Tt)(e2, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), P2 = (0, b.S)([r2, t2]), k2 = (0, C.Cl)((0, C.Cl)({}, E2), a2);
    return n.createElement(n.Fragment, null, d2 && n.createElement(p2, { sideCar: y, removeScrollBar: s2, shards: f2, noIsolation: v2, inert: h2, setCallbacks: l2, allowPinchZoom: !!m2, lockRef: r2, gapMode: w2 }), c2 ? n.cloneElement(n.Children.only(i2), (0, C.Cl)((0, C.Cl)({}, k2), { ref: P2 })) : n.createElement(void 0 === g2 ? "div" : g2, (0, C.Cl)({}, k2, { className: u2, ref: P2 }), i2));
  });
  E.defaultProps = { enabled: true, removeScrollBar: true, inert: false }, E.classNames = { fullWidth: w.pN, zeroRight: w.Mi };
  var P = r(53909), k = r(90585), x = r(38711), j = false;
  if ("undefined" != typeof window) try {
    var N = Object.defineProperty({}, "passive", { get: function() {
      return j = true, true;
    } });
    window.addEventListener("test", N, N), window.removeEventListener("test", N, N);
  } catch (e2) {
    j = false;
  }
  var S = !!j && { passive: false }, M = function(e2, t2) {
    if (!(e2 instanceof Element)) return false;
    var r2 = window.getComputedStyle(e2);
    return "hidden" !== r2[t2] && (r2.overflowY !== r2.overflowX || "TEXTAREA" === e2.tagName || "visible" !== r2[t2]);
  }, L = function(e2, t2) {
    var r2 = t2.ownerDocument, n2 = t2;
    do {
      if ("undefined" != typeof ShadowRoot && n2 instanceof ShadowRoot && (n2 = n2.host), T(e2, n2)) {
        var o2 = A(e2, n2);
        if (o2[1] > o2[2]) return true;
      }
      n2 = n2.parentNode;
    } while (n2 && n2 !== r2.body);
    return false;
  }, T = function(e2, t2) {
    return "v" === e2 ? M(t2, "overflowY") : M(t2, "overflowX");
  }, A = function(e2, t2) {
    return "v" === e2 ? [t2.scrollTop, t2.scrollHeight, t2.clientHeight] : [t2.scrollLeft, t2.scrollWidth, t2.clientWidth];
  }, O = function(e2, t2, r2, n2, o2) {
    var a2, l2 = (a2 = window.getComputedStyle(t2).direction, "h" === e2 && "rtl" === a2 ? -1 : 1), c2 = l2 * n2, i2 = r2.target, u2 = t2.contains(i2), s2 = false, d2 = c2 > 0, f2 = 0, p2 = 0;
    do {
      var v2 = A(e2, i2), h2 = v2[0], m2 = v2[1] - v2[2] - l2 * h2;
      (h2 || m2) && T(e2, i2) && (f2 += m2, p2 += h2), i2 = i2 instanceof ShadowRoot ? i2.host : i2.parentNode;
    } while (!u2 && i2 !== document.body || u2 && (t2.contains(i2) || t2 === i2));
    return d2 && (o2 && 1 > Math.abs(f2) || !o2 && c2 > f2) ? s2 = true : !d2 && (o2 && 1 > Math.abs(p2) || !o2 && -c2 > p2) && (s2 = true), s2;
  }, F = function(e2) {
    return "changedTouches" in e2 ? [e2.changedTouches[0].clientX, e2.changedTouches[0].clientY] : [0, 0];
  }, D = function(e2) {
    return [e2.deltaX, e2.deltaY];
  }, _ = function(e2) {
    return e2 && "current" in e2 ? e2.current : e2;
  }, B = 0, I = [];
  let X = (0, P.m)(y, function(e2) {
    var t2 = n.useRef([]), r2 = n.useRef([0, 0]), o2 = n.useRef(), a2 = n.useState(B++)[0], l2 = n.useState(x.T0)[0], c2 = n.useRef(e2);
    n.useEffect(function() {
      c2.current = e2;
    }, [e2]), n.useEffect(function() {
      if (e2.inert) {
        document.body.classList.add("block-interactivity-".concat(a2));
        var t3 = (0, C.fX)([e2.lockRef.current], (e2.shards || []).map(_), true).filter(Boolean);
        return t3.forEach(function(e3) {
          return e3.classList.add("allow-interactivity-".concat(a2));
        }), function() {
          document.body.classList.remove("block-interactivity-".concat(a2)), t3.forEach(function(e3) {
            return e3.classList.remove("allow-interactivity-".concat(a2));
          });
        };
      }
    }, [e2.inert, e2.lockRef.current, e2.shards]);
    var i2 = n.useCallback(function(e3, t3) {
      if ("touches" in e3 && 2 === e3.touches.length || "wheel" === e3.type && e3.ctrlKey) return !c2.current.allowPinchZoom;
      var n2, a3 = F(e3), l3 = r2.current, i3 = "deltaX" in e3 ? e3.deltaX : l3[0] - a3[0], u3 = "deltaY" in e3 ? e3.deltaY : l3[1] - a3[1], s3 = e3.target, d3 = Math.abs(i3) > Math.abs(u3) ? "h" : "v";
      if ("touches" in e3 && "h" === d3 && "range" === s3.type) return false;
      var f3 = L(d3, s3);
      if (!f3) return true;
      if (f3 ? n2 = d3 : (n2 = "v" === d3 ? "h" : "v", f3 = L(d3, s3)), !f3) return false;
      if (!o2.current && "changedTouches" in e3 && (i3 || u3) && (o2.current = n2), !n2) return true;
      var p3 = o2.current || n2;
      return O(p3, t3, e3, "h" === p3 ? i3 : u3, true);
    }, []), u2 = n.useCallback(function(e3) {
      if (I.length && I[I.length - 1] === l2) {
        var r3 = "deltaY" in e3 ? D(e3) : F(e3), n2 = t2.current.filter(function(t3) {
          var n3;
          return t3.name === e3.type && (t3.target === e3.target || e3.target === t3.shadowParent) && (n3 = t3.delta, n3[0] === r3[0] && n3[1] === r3[1]);
        })[0];
        if (n2 && n2.should) {
          e3.cancelable && e3.preventDefault();
          return;
        }
        if (!n2) {
          var o3 = (c2.current.shards || []).map(_).filter(Boolean).filter(function(t3) {
            return t3.contains(e3.target);
          });
          (o3.length > 0 ? i2(e3, o3[0]) : !c2.current.noIsolation) && e3.cancelable && e3.preventDefault();
        }
      }
    }, []), s2 = n.useCallback(function(e3, r3, n2, o3) {
      var a3 = { name: e3, delta: r3, target: n2, should: o3, shadowParent: (function(e4) {
        for (var t3 = null; null !== e4; ) e4 instanceof ShadowRoot && (t3 = e4.host, e4 = e4.host), e4 = e4.parentNode;
        return t3;
      })(n2) };
      t2.current.push(a3), setTimeout(function() {
        t2.current = t2.current.filter(function(e4) {
          return e4 !== a3;
        });
      }, 1);
    }, []), d2 = n.useCallback(function(e3) {
      r2.current = F(e3), o2.current = void 0;
    }, []), f2 = n.useCallback(function(t3) {
      s2(t3.type, D(t3), t3.target, i2(t3, e2.lockRef.current));
    }, []), p2 = n.useCallback(function(t3) {
      s2(t3.type, F(t3), t3.target, i2(t3, e2.lockRef.current));
    }, []);
    n.useEffect(function() {
      return I.push(l2), e2.setCallbacks({ onScrollCapture: f2, onWheelCapture: f2, onTouchMoveCapture: p2 }), document.addEventListener("wheel", u2, S), document.addEventListener("touchmove", u2, S), document.addEventListener("touchstart", d2, S), function() {
        I = I.filter(function(e3) {
          return e3 !== l2;
        }), document.removeEventListener("wheel", u2, S), document.removeEventListener("touchmove", u2, S), document.removeEventListener("touchstart", d2, S);
      };
    }, []);
    var v2 = e2.removeScrollBar, h2 = e2.inert;
    return n.createElement(n.Fragment, null, h2 ? n.createElement(l2, { styles: "\n  .block-interactivity-".concat(a2, " {pointer-events: none;}\n  .allow-interactivity-").concat(a2, " {pointer-events: all;}\n") }) : null, v2 ? n.createElement(k.jp, { gapMode: e2.gapMode }) : null);
  });
  var K = n.forwardRef(function(e2, t2) {
    return n.createElement(E, (0, C.Cl)({}, e2, { ref: t2, sideCar: X }));
  });
  K.classNames = E.classNames;
  var Y = r(80263), Z = "Popover", [W, z] = (0, l.A)(Z, [d.Bk]), U = (0, d.Bk)(), [q, G] = W(Z), H = (e2) => {
    let { __scopePopover: t2, children: r2, open: o2, defaultOpen: a2, onOpenChange: l2, modal: c2 = false } = e2, i2 = U(t2), u2 = n.useRef(null), [f2, p2] = n.useState(false), [v2, h2] = (0, m.i)({ prop: o2, defaultProp: a2 ?? false, onChange: l2, caller: Z });
    return (0, Y.jsx)(d.bL, { ...i2, children: (0, Y.jsx)(q, { scope: t2, contentId: (0, s.B)(), triggerRef: u2, open: v2, onOpenChange: h2, onOpenToggle: n.useCallback(() => h2((e3) => !e3), [h2]), hasCustomAnchor: f2, onCustomAnchorAdd: n.useCallback(() => p2(true), []), onCustomAnchorRemove: n.useCallback(() => p2(false), []), modal: c2, children: r2 }) });
  };
  H.displayName = Z;
  var J = "PopoverAnchor", Q = n.forwardRef((e2, t2) => {
    let { __scopePopover: r2, ...o2 } = e2, a2 = G(J, r2), l2 = U(r2), { onCustomAnchorAdd: c2, onCustomAnchorRemove: i2 } = a2;
    return n.useEffect(() => (c2(), () => i2()), [c2, i2]), (0, Y.jsx)(d.Mz, { ...l2, ...o2, ref: t2 });
  });
  Q.displayName = J;
  var V = "PopoverTrigger", $ = n.forwardRef((e2, t2) => {
    let { __scopePopover: r2, ...n2 } = e2, l2 = G(V, r2), c2 = U(r2), i2 = (0, a.s)(t2, l2.triggerRef), u2 = (0, Y.jsx)(v.sG.button, { type: "button", "aria-haspopup": "dialog", "aria-expanded": l2.open, "aria-controls": l2.contentId, "data-state": ef(l2.open), ...n2, ref: i2, onClick: (0, o.mK)(e2.onClick, l2.onOpenToggle) });
    return l2.hasCustomAnchor ? u2 : (0, Y.jsx)(d.Mz, { asChild: true, ...c2, children: u2 });
  });
  $.displayName = V;
  var ee = "PopoverPortal", [et, er] = W(ee, { forceMount: void 0 }), en = (e2) => {
    let { __scopePopover: t2, forceMount: r2, children: n2, container: o2 } = e2, a2 = G(ee, t2);
    return (0, Y.jsx)(et, { scope: t2, forceMount: r2, children: (0, Y.jsx)(p.C, { present: r2 || a2.open, children: (0, Y.jsx)(f.Z, { asChild: true, container: o2, children: n2 }) }) });
  };
  en.displayName = ee;
  var eo = "PopoverContent", ea = n.forwardRef((e2, t2) => {
    let r2 = er(eo, e2.__scopePopover), { forceMount: n2 = r2.forceMount, ...o2 } = e2, a2 = G(eo, e2.__scopePopover);
    return (0, Y.jsx)(p.C, { present: n2 || a2.open, children: a2.modal ? (0, Y.jsx)(ec, { ...o2, ref: t2 }) : (0, Y.jsx)(ei, { ...o2, ref: t2 }) });
  });
  ea.displayName = eo;
  var el = (0, h.TL)("PopoverContent.RemoveScroll"), ec = n.forwardRef((e2, t2) => {
    let r2 = G(eo, e2.__scopePopover), l2 = n.useRef(null), c2 = (0, a.s)(t2, l2), i2 = n.useRef(false);
    return n.useEffect(() => {
      let e3 = l2.current;
      if (e3) return (0, g.Eq)(e3);
    }, []), (0, Y.jsx)(K, { as: el, allowPinchZoom: true, children: (0, Y.jsx)(eu, { ...e2, ref: c2, trapFocus: r2.open, disableOutsidePointerEvents: true, onCloseAutoFocus: (0, o.mK)(e2.onCloseAutoFocus, (e3) => {
      e3.preventDefault(), i2.current || r2.triggerRef.current?.focus();
    }), onPointerDownOutside: (0, o.mK)(e2.onPointerDownOutside, (e3) => {
      let t3 = e3.detail.originalEvent, r3 = 0 === t3.button && true === t3.ctrlKey;
      i2.current = 2 === t3.button || r3;
    }, { checkForDefaultPrevented: false }), onFocusOutside: (0, o.mK)(e2.onFocusOutside, (e3) => e3.preventDefault(), { checkForDefaultPrevented: false }) }) });
  }), ei = n.forwardRef((e2, t2) => {
    let r2 = G(eo, e2.__scopePopover), o2 = n.useRef(false), a2 = n.useRef(false);
    return (0, Y.jsx)(eu, { ...e2, ref: t2, trapFocus: false, disableOutsidePointerEvents: false, onCloseAutoFocus: (t3) => {
      e2.onCloseAutoFocus?.(t3), t3.defaultPrevented || (o2.current || r2.triggerRef.current?.focus(), t3.preventDefault()), o2.current = false, a2.current = false;
    }, onInteractOutside: (t3) => {
      e2.onInteractOutside?.(t3), t3.defaultPrevented || (o2.current = true, "pointerdown" === t3.detail.originalEvent.type && (a2.current = true));
      let n2 = t3.target;
      r2.triggerRef.current?.contains(n2) && t3.preventDefault(), "focusin" === t3.detail.originalEvent.type && a2.current && t3.preventDefault();
    } });
  }), eu = n.forwardRef((e2, t2) => {
    let { __scopePopover: r2, trapFocus: n2, onOpenAutoFocus: o2, onCloseAutoFocus: a2, disableOutsidePointerEvents: l2, onEscapeKeyDown: s2, onPointerDownOutside: f2, onFocusOutside: p2, onInteractOutside: v2, ...h2 } = e2, m2 = G(eo, r2), g2 = U(r2);
    return (0, i.Oh)(), (0, Y.jsx)(u.n, { asChild: true, loop: true, trapped: n2, onMountAutoFocus: o2, onUnmountAutoFocus: a2, children: (0, Y.jsx)(c.qW, { asChild: true, disableOutsidePointerEvents: l2, onInteractOutside: v2, onEscapeKeyDown: s2, onPointerDownOutside: f2, onFocusOutside: p2, onDismiss: () => m2.onOpenChange(false), children: (0, Y.jsx)(d.UC, { "data-state": ef(m2.open), role: "dialog", id: m2.contentId, ...g2, ...h2, ref: t2, style: { ...h2.style, "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-popover-content-available-width": "var(--radix-popper-available-width)", "--radix-popover-content-available-height": "var(--radix-popper-available-height)", "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)", "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)" } }) }) });
  }), es = "PopoverClose", ed = n.forwardRef((e2, t2) => {
    let { __scopePopover: r2, ...n2 } = e2, a2 = G(es, r2);
    return (0, Y.jsx)(v.sG.button, { type: "button", ...n2, ref: t2, onClick: (0, o.mK)(e2.onClick, () => a2.onOpenChange(false)) });
  });
  function ef(e2) {
    return e2 ? "open" : "closed";
  }
  ed.displayName = es, n.forwardRef((e2, t2) => {
    let { __scopePopover: r2, ...n2 } = e2, o2 = U(r2);
    return (0, Y.jsx)(d.i3, { ...o2, ...n2, ref: t2 });
  }).displayName = "PopoverArrow";
  var ep = H, ev = Q, eh = $, em = en, eg = ea, eC = ed;
} }]);
