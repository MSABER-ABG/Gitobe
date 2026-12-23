"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[68166], { 68166: (e, t, r) => {
  r.d(t, { i3: () => V, UC: () => Z, ZL: () => Y, Kq: () => U, bL: () => W, l9: () => X });
  var n = r(53239), o = r(41375), i = r(5079), l = r(99363), a = r(56830), s = r(45034), u = r(52192), c = r(6902), p = r(12372), d = r(28073), f = r(98469), h = r(69722), x = r(80263), g = Object.freeze({ position: "absolute", border: 0, width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", wordWrap: "normal" }), y = n.forwardRef((e2, t2) => (0, x.jsx)(d.sG.span, { ...e2, ref: t2, style: { ...g, ...e2.style } }));
  y.displayName = "VisuallyHidden";
  var [v, m] = (0, l.A)("Tooltip", [u.Bk]), b = (0, u.Bk)(), w = "TooltipProvider", C = "tooltip.open", [T, E] = v(w), k = (e2) => {
    let { __scopeTooltip: t2, delayDuration: r2 = 700, skipDelayDuration: o2 = 300, disableHoverableContent: i2 = false, children: l2 } = e2, a2 = n.useRef(true), s2 = n.useRef(false), u2 = n.useRef(0);
    return n.useEffect(() => {
      let e3 = u2.current;
      return () => window.clearTimeout(e3);
    }, []), (0, x.jsx)(T, { scope: t2, isOpenDelayedRef: a2, delayDuration: r2, onOpen: n.useCallback(() => {
      window.clearTimeout(u2.current), a2.current = false;
    }, []), onClose: n.useCallback(() => {
      window.clearTimeout(u2.current), u2.current = window.setTimeout(() => a2.current = true, o2);
    }, [o2]), isPointerInTransitRef: s2, onPointerInTransitChange: n.useCallback((e3) => {
      s2.current = e3;
    }, []), disableHoverableContent: i2, children: l2 });
  };
  k.displayName = w;
  var j = "Tooltip", [R, L] = v(j), _ = (e2) => {
    let { __scopeTooltip: t2, children: r2, open: o2, defaultOpen: i2, onOpenChange: l2, disableHoverableContent: a2, delayDuration: c2 } = e2, p2 = E(j, e2.__scopeTooltip), d2 = b(t2), [f2, g2] = n.useState(null), y2 = (0, s.B)(), v2 = n.useRef(0), m2 = a2 ?? p2.disableHoverableContent, w2 = c2 ?? p2.delayDuration, T2 = n.useRef(false), [k2, L2] = (0, h.i)({ prop: o2, defaultProp: i2 ?? false, onChange: (e3) => {
      e3 ? (p2.onOpen(), document.dispatchEvent(new CustomEvent(C))) : p2.onClose(), l2?.(e3);
    }, caller: j }), _2 = n.useMemo(() => k2 ? T2.current ? "delayed-open" : "instant-open" : "closed", [k2]), P2 = n.useCallback(() => {
      window.clearTimeout(v2.current), v2.current = 0, T2.current = false, L2(true);
    }, [L2]), M2 = n.useCallback(() => {
      window.clearTimeout(v2.current), v2.current = 0, L2(false);
    }, [L2]), D2 = n.useCallback(() => {
      window.clearTimeout(v2.current), v2.current = window.setTimeout(() => {
        T2.current = true, L2(true), v2.current = 0;
      }, w2);
    }, [w2, L2]);
    return n.useEffect(() => () => {
      v2.current && (window.clearTimeout(v2.current), v2.current = 0);
    }, []), (0, x.jsx)(u.bL, { ...d2, children: (0, x.jsx)(R, { scope: t2, contentId: y2, open: k2, stateAttribute: _2, trigger: f2, onTriggerChange: g2, onTriggerEnter: n.useCallback(() => {
      p2.isOpenDelayedRef.current ? D2() : P2();
    }, [p2.isOpenDelayedRef, D2, P2]), onTriggerLeave: n.useCallback(() => {
      m2 ? M2() : (window.clearTimeout(v2.current), v2.current = 0);
    }, [M2, m2]), onOpen: P2, onClose: M2, disableHoverableContent: m2, children: r2 }) });
  };
  _.displayName = j;
  var P = "TooltipTrigger", M = n.forwardRef((e2, t2) => {
    let { __scopeTooltip: r2, ...l2 } = e2, a2 = L(P, r2), s2 = E(P, r2), c2 = b(r2), p2 = n.useRef(null), f2 = (0, i.s)(t2, p2, a2.onTriggerChange), h2 = n.useRef(false), g2 = n.useRef(false), y2 = n.useCallback(() => h2.current = false, []);
    return n.useEffect(() => () => document.removeEventListener("pointerup", y2), [y2]), (0, x.jsx)(u.Mz, { asChild: true, ...c2, children: (0, x.jsx)(d.sG.button, { "aria-describedby": a2.open ? a2.contentId : void 0, "data-state": a2.stateAttribute, ...l2, ref: f2, onPointerMove: (0, o.mK)(e2.onPointerMove, (e3) => {
      "touch" !== e3.pointerType && (g2.current || s2.isPointerInTransitRef.current || (a2.onTriggerEnter(), g2.current = true));
    }), onPointerLeave: (0, o.mK)(e2.onPointerLeave, () => {
      a2.onTriggerLeave(), g2.current = false;
    }), onPointerDown: (0, o.mK)(e2.onPointerDown, () => {
      a2.open && a2.onClose(), h2.current = true, document.addEventListener("pointerup", y2, { once: true });
    }), onFocus: (0, o.mK)(e2.onFocus, () => {
      h2.current || a2.onOpen();
    }), onBlur: (0, o.mK)(e2.onBlur, a2.onClose), onClick: (0, o.mK)(e2.onClick, a2.onClose) }) });
  });
  M.displayName = P;
  var D = "TooltipPortal", [N, O] = v(D, { forceMount: void 0 }), B = (e2) => {
    let { __scopeTooltip: t2, forceMount: r2, children: n2, container: o2 } = e2, i2 = L(D, t2);
    return (0, x.jsx)(N, { scope: t2, forceMount: r2, children: (0, x.jsx)(p.C, { present: r2 || i2.open, children: (0, x.jsx)(c.Z, { asChild: true, container: o2, children: n2 }) }) });
  };
  B.displayName = D;
  var I = "TooltipContent", K = n.forwardRef((e2, t2) => {
    let r2 = O(I, e2.__scopeTooltip), { forceMount: n2 = r2.forceMount, side: o2 = "top", ...i2 } = e2, l2 = L(I, e2.__scopeTooltip);
    return (0, x.jsx)(p.C, { present: n2 || l2.open, children: l2.disableHoverableContent ? (0, x.jsx)(q, { side: o2, ...i2, ref: t2 }) : (0, x.jsx)(A, { side: o2, ...i2, ref: t2 }) });
  }), A = n.forwardRef((e2, t2) => {
    let r2 = L(I, e2.__scopeTooltip), o2 = E(I, e2.__scopeTooltip), l2 = n.useRef(null), a2 = (0, i.s)(t2, l2), [s2, u2] = n.useState(null), { trigger: c2, onClose: p2 } = r2, d2 = l2.current, { onPointerInTransitChange: f2 } = o2, h2 = n.useCallback(() => {
      u2(null), f2(false);
    }, [f2]), g2 = n.useCallback((e3, t3) => {
      let r3 = e3.currentTarget, n2 = { x: e3.clientX, y: e3.clientY }, o3 = (function(e4, t4) {
        let r4 = Math.abs(t4.top - e4.y), n3 = Math.abs(t4.bottom - e4.y), o4 = Math.abs(t4.right - e4.x), i2 = Math.abs(t4.left - e4.x);
        switch (Math.min(r4, n3, o4, i2)) {
          case i2:
            return "left";
          case o4:
            return "right";
          case r4:
            return "top";
          case n3:
            return "bottom";
          default:
            throw Error("unreachable");
        }
      })(n2, r3.getBoundingClientRect());
      u2((function(e4) {
        let t4 = e4.slice();
        return t4.sort((e5, t5) => e5.x < t5.x ? -1 : e5.x > t5.x ? 1 : e5.y < t5.y ? -1 : 1 * !!(e5.y > t5.y)), (function(e5) {
          if (e5.length <= 1) return e5.slice();
          let t5 = [];
          for (let r5 = 0; r5 < e5.length; r5++) {
            let n3 = e5[r5];
            for (; t5.length >= 2; ) {
              let e6 = t5[t5.length - 1], r6 = t5[t5.length - 2];
              if ((e6.x - r6.x) * (n3.y - r6.y) >= (e6.y - r6.y) * (n3.x - r6.x)) t5.pop();
              else break;
            }
            t5.push(n3);
          }
          t5.pop();
          let r4 = [];
          for (let t6 = e5.length - 1; t6 >= 0; t6--) {
            let n3 = e5[t6];
            for (; r4.length >= 2; ) {
              let e6 = r4[r4.length - 1], t7 = r4[r4.length - 2];
              if ((e6.x - t7.x) * (n3.y - t7.y) >= (e6.y - t7.y) * (n3.x - t7.x)) r4.pop();
              else break;
            }
            r4.push(n3);
          }
          return (r4.pop(), 1 === t5.length && 1 === r4.length && t5[0].x === r4[0].x && t5[0].y === r4[0].y) ? t5 : t5.concat(r4);
        })(t4);
      })([...(function(e4, t4, r4 = 5) {
        let n3 = [];
        switch (t4) {
          case "top":
            n3.push({ x: e4.x - r4, y: e4.y + r4 }, { x: e4.x + r4, y: e4.y + r4 });
            break;
          case "bottom":
            n3.push({ x: e4.x - r4, y: e4.y - r4 }, { x: e4.x + r4, y: e4.y - r4 });
            break;
          case "left":
            n3.push({ x: e4.x + r4, y: e4.y - r4 }, { x: e4.x + r4, y: e4.y + r4 });
            break;
          case "right":
            n3.push({ x: e4.x - r4, y: e4.y - r4 }, { x: e4.x - r4, y: e4.y + r4 });
        }
        return n3;
      })(n2, o3), ...(function(e4) {
        let { top: t4, right: r4, bottom: n3, left: o4 } = e4;
        return [{ x: o4, y: t4 }, { x: r4, y: t4 }, { x: r4, y: n3 }, { x: o4, y: n3 }];
      })(t3.getBoundingClientRect())])), f2(true);
    }, [f2]);
    return n.useEffect(() => () => h2(), [h2]), n.useEffect(() => {
      if (c2 && d2) {
        let e3 = (e4) => g2(e4, d2), t3 = (e4) => g2(e4, c2);
        return c2.addEventListener("pointerleave", e3), d2.addEventListener("pointerleave", t3), () => {
          c2.removeEventListener("pointerleave", e3), d2.removeEventListener("pointerleave", t3);
        };
      }
    }, [c2, d2, g2, h2]), n.useEffect(() => {
      if (s2) {
        let e3 = (e4) => {
          let t3 = e4.target, r3 = { x: e4.clientX, y: e4.clientY }, n2 = c2?.contains(t3) || d2?.contains(t3), o3 = !(function(e5, t4) {
            let { x: r4, y: n3 } = e5, o4 = false;
            for (let e6 = 0, i2 = t4.length - 1; e6 < t4.length; i2 = e6++) {
              let l3 = t4[e6], a3 = t4[i2], s3 = l3.x, u3 = l3.y, c3 = a3.x, p3 = a3.y;
              u3 > n3 != p3 > n3 && r4 < (c3 - s3) * (n3 - u3) / (p3 - u3) + s3 && (o4 = !o4);
            }
            return o4;
          })(r3, s2);
          n2 ? h2() : o3 && (h2(), p2());
        };
        return document.addEventListener("pointermove", e3), () => document.removeEventListener("pointermove", e3);
      }
    }, [c2, d2, s2, p2, h2]), (0, x.jsx)(q, { ...e2, ref: a2 });
  }), [H, F] = v(j, { isInside: false }), S = (0, f.Dc)("TooltipContent"), q = n.forwardRef((e2, t2) => {
    let { __scopeTooltip: r2, children: o2, "aria-label": i2, onEscapeKeyDown: l2, onPointerDownOutside: s2, ...c2 } = e2, p2 = L(I, r2), d2 = b(r2), { onClose: f2 } = p2;
    return n.useEffect(() => (document.addEventListener(C, f2), () => document.removeEventListener(C, f2)), [f2]), n.useEffect(() => {
      if (p2.trigger) {
        let e3 = (e4) => {
          let t3 = e4.target;
          t3?.contains(p2.trigger) && f2();
        };
        return window.addEventListener("scroll", e3, { capture: true }), () => window.removeEventListener("scroll", e3, { capture: true });
      }
    }, [p2.trigger, f2]), (0, x.jsx)(a.qW, { asChild: true, disableOutsidePointerEvents: false, onEscapeKeyDown: l2, onPointerDownOutside: s2, onFocusOutside: (e3) => e3.preventDefault(), onDismiss: f2, children: (0, x.jsxs)(u.UC, { "data-state": p2.stateAttribute, ...d2, ...c2, ref: t2, style: { ...c2.style, "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)", "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)", "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)", "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)" }, children: [(0, x.jsx)(S, { children: o2 }), (0, x.jsx)(H, { scope: r2, isInside: true, children: (0, x.jsx)(y, { id: p2.contentId, role: "tooltip", children: i2 || o2 }) })] }) });
  });
  K.displayName = I;
  var z = "TooltipArrow", G = n.forwardRef((e2, t2) => {
    let { __scopeTooltip: r2, ...n2 } = e2, o2 = b(r2);
    return F(z, r2).isInside ? null : (0, x.jsx)(u.i3, { ...o2, ...n2, ref: t2 });
  });
  G.displayName = z;
  var U = k, W = _, X = M, Y = B, Z = K, V = G;
} }]);
