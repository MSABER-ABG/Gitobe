"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[84363], { 5079: (e, t, n) => {
  n.d(t, { s: () => u, t: () => i });
  var r = n(53239);
  function o(e2, t2) {
    if ("function" == typeof e2) return e2(t2);
    null != e2 && (e2.current = t2);
  }
  function i(...e2) {
    return (t2) => {
      let n2 = false, r2 = e2.map((e3) => {
        let r3 = o(e3, t2);
        return n2 || "function" != typeof r3 || (n2 = true), r3;
      });
      if (n2) return () => {
        for (let t3 = 0; t3 < r2.length; t3++) {
          let n3 = r2[t3];
          "function" == typeof n3 ? n3() : o(e2[t3], null);
        }
      };
    };
  }
  function u(...e2) {
    return r.useCallback(i(...e2), e2);
  }
}, 6902: (e, t, n) => {
  n.d(t, { Z: () => l });
  var r = n(53239), o = n(37034), i = n(28073), u = n(33494), a = n(80263), l = r.forwardRef((e2, t2) => {
    let { container: n2, ...l2 } = e2, [s, d] = r.useState(false);
    (0, u.N)(() => d(true), []);
    let c = n2 || s && globalThis?.document?.body;
    return c ? o.createPortal((0, a.jsx)(i.sG.div, { ...l2, ref: t2 }), c) : null;
  });
  l.displayName = "Portal";
}, 10692: (e, t, n) => {
  n.d(t, { Oh: () => i });
  var r = n(53239), o = 0;
  function i() {
    r.useEffect(() => {
      let e2 = document.querySelectorAll("[data-radix-focus-guard]");
      return document.body.insertAdjacentElement("afterbegin", e2[0] ?? u()), document.body.insertAdjacentElement("beforeend", e2[1] ?? u()), o++, () => {
        1 === o && document.querySelectorAll("[data-radix-focus-guard]").forEach((e3) => e3.remove()), o--;
      };
    }, []);
  }
  function u() {
    let e2 = document.createElement("span");
    return e2.setAttribute("data-radix-focus-guard", ""), e2.tabIndex = 0, e2.style.outline = "none", e2.style.opacity = "0", e2.style.position = "fixed", e2.style.pointerEvents = "none", e2;
  }
}, 12372: (e, t, n) => {
  n.d(t, { C: () => u });
  var r = n(53239), o = n(5079), i = n(33494), u = (e2) => {
    let { present: t2, children: n2 } = e2, u2 = (function(e3) {
      var t3, n3;
      let [o2, u3] = r.useState(), l2 = r.useRef(null), s2 = r.useRef(e3), d = r.useRef("none"), [c, f] = (t3 = e3 ? "mounted" : "unmounted", n3 = { mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" }, unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" }, unmounted: { MOUNT: "mounted" } }, r.useReducer((e4, t4) => n3[e4][t4] ?? e4, t3));
      return r.useEffect(() => {
        let e4 = a(l2.current);
        d.current = "mounted" === c ? e4 : "none";
      }, [c]), (0, i.N)(() => {
        let t4 = l2.current, n4 = s2.current;
        if (n4 !== e3) {
          let r2 = d.current, o3 = a(t4);
          e3 ? f("MOUNT") : "none" === o3 || t4?.display === "none" ? f("UNMOUNT") : n4 && r2 !== o3 ? f("ANIMATION_OUT") : f("UNMOUNT"), s2.current = e3;
        }
      }, [e3, f]), (0, i.N)(() => {
        if (o2) {
          let e4, t4 = o2.ownerDocument.defaultView ?? window, n4 = (n5) => {
            let r3 = a(l2.current).includes(CSS.escape(n5.animationName));
            if (n5.target === o2 && r3 && (f("ANIMATION_END"), !s2.current)) {
              let n6 = o2.style.animationFillMode;
              o2.style.animationFillMode = "forwards", e4 = t4.setTimeout(() => {
                "forwards" === o2.style.animationFillMode && (o2.style.animationFillMode = n6);
              });
            }
          }, r2 = (e5) => {
            e5.target === o2 && (d.current = a(l2.current));
          };
          return o2.addEventListener("animationstart", r2), o2.addEventListener("animationcancel", n4), o2.addEventListener("animationend", n4), () => {
            t4.clearTimeout(e4), o2.removeEventListener("animationstart", r2), o2.removeEventListener("animationcancel", n4), o2.removeEventListener("animationend", n4);
          };
        }
        f("ANIMATION_END");
      }, [o2, f]), { isPresent: ["mounted", "unmountSuspended"].includes(c), ref: r.useCallback((e4) => {
        l2.current = e4 ? getComputedStyle(e4) : null, u3(e4);
      }, []) };
    })(t2), l = "function" == typeof n2 ? n2({ present: u2.isPresent }) : r.Children.only(n2), s = (0, o.s)(u2.ref, (function(e3) {
      let t3 = Object.getOwnPropertyDescriptor(e3.props, "ref")?.get, n3 = t3 && "isReactWarning" in t3 && t3.isReactWarning;
      return n3 ? e3.ref : (n3 = (t3 = Object.getOwnPropertyDescriptor(e3, "ref")?.get) && "isReactWarning" in t3 && t3.isReactWarning) ? e3.props.ref : e3.props.ref || e3.ref;
    })(l));
    return "function" == typeof n2 || u2.isPresent ? r.cloneElement(l, { ref: s }) : null;
  };
  function a(e2) {
    return e2?.animationName || "none";
  }
  u.displayName = "Presence";
}, 28073: (e, t, n) => {
  n.d(t, { hO: () => l, sG: () => a });
  var r = n(53239), o = n(37034), i = n(98469), u = n(80263), a = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e2, t2) => {
    let n2 = (0, i.TL)(`Primitive.${t2}`), o2 = r.forwardRef((e3, r2) => {
      let { asChild: o3, ...i2 } = e3;
      return "undefined" != typeof window && (window[/* @__PURE__ */ Symbol.for("radix-ui")] = true), (0, u.jsx)(o3 ? n2 : t2, { ...i2, ref: r2 });
    });
    return o2.displayName = `Primitive.${t2}`, { ...e2, [t2]: o2 };
  }, {});
  function l(e2, t2) {
    e2 && o.flushSync(() => e2.dispatchEvent(t2));
  }
}, 33494: (e, t, n) => {
  n.d(t, { N: () => o });
  var r = n(53239), o = globalThis?.document ? r.useLayoutEffect : () => {
  };
}, 41375: (e, t, n) => {
  n.d(t, { mK: () => o });
  var r = !!("undefined" != typeof window && window.document && window.document.createElement);
  function o(e2, t2, { checkForDefaultPrevented: n2 = true } = {}) {
    return function(r2) {
      if (e2?.(r2), false === n2 || !r2.defaultPrevented) return t2?.(r2);
    };
  }
}, 45034: (e, t, n) => {
  n.d(t, { B: () => l });
  var r, o = n(53239), i = n(33494), u = (r || (r = n.t(o, 2)))[" useId ".trim().toString()] || (() => void 0), a = 0;
  function l(e2) {
    let [t2, n2] = o.useState(u());
    return (0, i.N)(() => {
      e2 || n2((e3) => e3 ?? String(a++));
    }, [e2]), e2 || (t2 ? `radix-${t2}` : "");
  }
}, 50310: (e, t, n) => {
  n.d(t, { X: () => i });
  var r = n(53239), o = n(33494);
  function i(e2) {
    let [t2, n2] = r.useState(void 0);
    return (0, o.N)(() => {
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
}, 52192: (e, t, n) => {
  n.d(t, { Mz: () => j, i3: () => $, UC: () => I, bL: () => D, Bk: () => y });
  var r = n(53239), o = n(72206), i = n(53563), u = n(28073), a = n(80263), l = r.forwardRef((e2, t2) => {
    let { children: n2, width: r2 = 10, height: o2 = 5, ...i2 } = e2;
    return (0, a.jsx)(u.sG.svg, { ...i2, ref: t2, width: r2, height: o2, viewBox: "0 0 30 10", preserveAspectRatio: "none", children: e2.asChild ? n2 : (0, a.jsx)("polygon", { points: "0,0 30,0 15,10" }) });
  });
  l.displayName = "Arrow";
  var s = n(5079), d = n(99363), c = n(97962), f = n(33494), p = n(50310), m = "Popper", [v, y] = (0, d.A)(m), [h, E] = v(m), g = (e2) => {
    let { __scopePopper: t2, children: n2 } = e2, [o2, i2] = r.useState(null);
    return (0, a.jsx)(h, { scope: t2, anchor: o2, onAnchorChange: i2, children: n2 });
  };
  g.displayName = m;
  var b = "PopperAnchor", w = r.forwardRef((e2, t2) => {
    let { __scopePopper: n2, virtualRef: o2, ...i2 } = e2, l2 = E(b, n2), d2 = r.useRef(null), c2 = (0, s.s)(t2, d2), f2 = r.useRef(null);
    return r.useEffect(() => {
      let e3 = f2.current;
      f2.current = o2?.current || d2.current, e3 !== f2.current && l2.onAnchorChange(f2.current);
    }), o2 ? null : (0, a.jsx)(u.sG.div, { ...i2, ref: c2 });
  });
  w.displayName = b;
  var x = "PopperContent", [N, C] = v(x), S = r.forwardRef((e2, t2) => {
    let { __scopePopper: n2, side: l2 = "bottom", sideOffset: d2 = 0, align: m2 = "center", alignOffset: v2 = 0, arrowPadding: y2 = 0, avoidCollisions: h2 = true, collisionBoundary: g2 = [], collisionPadding: b2 = 0, sticky: w2 = "partial", hideWhenDetached: C2 = false, updatePositionStrategy: S2 = "optimized", onPlaced: O2, ...A2 } = e2, P2 = E(x, n2), [D2, j2] = r.useState(null), I2 = (0, s.s)(t2, (e3) => j2(e3)), [$2, M] = r.useState(null), _ = (0, p.X)($2), F = _?.width ?? 0, W = _?.height ?? 0, k = "number" == typeof b2 ? b2 : { top: 0, right: 0, bottom: 0, left: 0, ...b2 }, U = Array.isArray(g2) ? g2 : [g2], z = U.length > 0, B = { padding: k, boundary: U.filter(L), altBoundary: z }, { refs: K, floatingStyles: H, placement: G, isPositioned: X, middlewareData: Y } = (0, o.we)({ strategy: "fixed", placement: l2 + ("center" !== m2 ? "-" + m2 : ""), whileElementsMounted: (...e3) => (0, i.ll)(...e3, { animationFrame: "always" === S2 }), elements: { reference: P2.anchor }, middleware: [(0, o.cY)({ mainAxis: d2 + W, alignmentAxis: v2 }), h2 && (0, o.BN)({ mainAxis: true, crossAxis: false, limiter: "partial" === w2 ? (0, o.ER)() : void 0, ...B }), h2 && (0, o.UU)({ ...B }), (0, o.Ej)({ ...B, apply: ({ elements: e3, rects: t3, availableWidth: n3, availableHeight: r2 }) => {
      let { width: o2, height: i2 } = t3.reference, u2 = e3.floating.style;
      u2.setProperty("--radix-popper-available-width", `${n3}px`), u2.setProperty("--radix-popper-available-height", `${r2}px`), u2.setProperty("--radix-popper-anchor-width", `${o2}px`), u2.setProperty("--radix-popper-anchor-height", `${i2}px`);
    } }), $2 && (0, o.UE)({ element: $2, padding: y2 }), R({ arrowWidth: F, arrowHeight: W }), C2 && (0, o.jD)({ strategy: "referenceHidden", ...B })] }), [V, q] = T(G), Z = (0, c.c)(O2);
    (0, f.N)(() => {
      X && Z?.();
    }, [X, Z]);
    let J = Y.arrow?.x, Q = Y.arrow?.y, ee = Y.arrow?.centerOffset !== 0, [et, en] = r.useState();
    return (0, f.N)(() => {
      D2 && en(window.getComputedStyle(D2).zIndex);
    }, [D2]), (0, a.jsx)("div", { ref: K.setFloating, "data-radix-popper-content-wrapper": "", style: { ...H, transform: X ? H.transform : "translate(0, -200%)", minWidth: "max-content", zIndex: et, "--radix-popper-transform-origin": [Y.transformOrigin?.x, Y.transformOrigin?.y].join(" "), ...Y.hide?.referenceHidden && { visibility: "hidden", pointerEvents: "none" } }, dir: e2.dir, children: (0, a.jsx)(N, { scope: n2, placedSide: V, onArrowChange: M, arrowX: J, arrowY: Q, shouldHideArrow: ee, children: (0, a.jsx)(u.sG.div, { "data-side": V, "data-align": q, ...A2, ref: I2, style: { ...A2.style, animation: X ? void 0 : "none" } }) }) });
  });
  S.displayName = x;
  var O = "PopperArrow", A = { top: "bottom", right: "left", bottom: "top", left: "right" }, P = r.forwardRef(function(e2, t2) {
    let { __scopePopper: n2, ...r2 } = e2, o2 = C(O, n2), i2 = A[o2.placedSide];
    return (0, a.jsx)("span", { ref: o2.onArrowChange, style: { position: "absolute", left: o2.arrowX, top: o2.arrowY, [i2]: 0, transformOrigin: { top: "", right: "0 0", bottom: "center 0", left: "100% 0" }[o2.placedSide], transform: { top: "translateY(100%)", right: "translateY(50%) rotate(90deg) translateX(-50%)", bottom: "rotate(180deg)", left: "translateY(50%) rotate(-90deg) translateX(50%)" }[o2.placedSide], visibility: o2.shouldHideArrow ? "hidden" : void 0 }, children: (0, a.jsx)(l, { ...r2, ref: t2, style: { ...r2.style, display: "block" } }) });
  });
  function L(e2) {
    return null !== e2;
  }
  P.displayName = O;
  var R = (e2) => ({ name: "transformOrigin", options: e2, fn(t2) {
    let { placement: n2, rects: r2, middlewareData: o2 } = t2, i2 = o2.arrow?.centerOffset !== 0, u2 = i2 ? 0 : e2.arrowWidth, a2 = i2 ? 0 : e2.arrowHeight, [l2, s2] = T(n2), d2 = { start: "0%", center: "50%", end: "100%" }[s2], c2 = (o2.arrow?.x ?? 0) + u2 / 2, f2 = (o2.arrow?.y ?? 0) + a2 / 2, p2 = "", m2 = "";
    return "bottom" === l2 ? (p2 = i2 ? d2 : `${c2}px`, m2 = `${-a2}px`) : "top" === l2 ? (p2 = i2 ? d2 : `${c2}px`, m2 = `${r2.floating.height + a2}px`) : "right" === l2 ? (p2 = `${-a2}px`, m2 = i2 ? d2 : `${f2}px`) : "left" === l2 && (p2 = `${r2.floating.width + a2}px`, m2 = i2 ? d2 : `${f2}px`), { data: { x: p2, y: m2 } };
  } });
  function T(e2) {
    let [t2, n2 = "center"] = e2.split("-");
    return [t2, n2];
  }
  var D = g, j = w, I = S, $ = P;
}, 56830: (e, t, n) => {
  n.d(t, { qW: () => f });
  var r, o = n(53239), i = n(41375), u = n(28073), a = n(5079), l = n(97962), s = n(80263), d = "dismissableLayer.update", c = o.createContext({ layers: /* @__PURE__ */ new Set(), layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(), branches: /* @__PURE__ */ new Set() }), f = o.forwardRef((e2, t2) => {
    let { disableOutsidePointerEvents: n2 = false, onEscapeKeyDown: f2, onPointerDownOutside: v, onFocusOutside: y, onInteractOutside: h, onDismiss: E, ...g } = e2, b = o.useContext(c), [w, x] = o.useState(null), N = w?.ownerDocument ?? globalThis?.document, [, C] = o.useState({}), S = (0, a.s)(t2, (e3) => x(e3)), O = Array.from(b.layers), [A] = [...b.layersWithOutsidePointerEventsDisabled].slice(-1), P = O.indexOf(A), L = w ? O.indexOf(w) : -1, R = b.layersWithOutsidePointerEventsDisabled.size > 0, T = L >= P, D = (function(e3, t3 = globalThis?.document) {
      let n3 = (0, l.c)(e3), r2 = o.useRef(false), i2 = o.useRef(() => {
      });
      return o.useEffect(() => {
        let e4 = (e5) => {
          if (e5.target && !r2.current) {
            let r3 = function() {
              m("dismissableLayer.pointerDownOutside", n3, o3, { discrete: true });
            }, o3 = { originalEvent: e5 };
            "touch" === e5.pointerType ? (t3.removeEventListener("click", i2.current), i2.current = r3, t3.addEventListener("click", i2.current, { once: true })) : r3();
          } else t3.removeEventListener("click", i2.current);
          r2.current = false;
        }, o2 = window.setTimeout(() => {
          t3.addEventListener("pointerdown", e4);
        }, 0);
        return () => {
          window.clearTimeout(o2), t3.removeEventListener("pointerdown", e4), t3.removeEventListener("click", i2.current);
        };
      }, [t3, n3]), { onPointerDownCapture: () => r2.current = true };
    })((e3) => {
      let t3 = e3.target, n3 = [...b.branches].some((e4) => e4.contains(t3));
      T && !n3 && (v?.(e3), h?.(e3), e3.defaultPrevented || E?.());
    }, N), j = (function(e3, t3 = globalThis?.document) {
      let n3 = (0, l.c)(e3), r2 = o.useRef(false);
      return o.useEffect(() => {
        let e4 = (e5) => {
          e5.target && !r2.current && m("dismissableLayer.focusOutside", n3, { originalEvent: e5 }, { discrete: false });
        };
        return t3.addEventListener("focusin", e4), () => t3.removeEventListener("focusin", e4);
      }, [t3, n3]), { onFocusCapture: () => r2.current = true, onBlurCapture: () => r2.current = false };
    })((e3) => {
      let t3 = e3.target;
      ![...b.branches].some((e4) => e4.contains(t3)) && (y?.(e3), h?.(e3), e3.defaultPrevented || E?.());
    }, N);
    return !(function(e3, t3 = globalThis?.document) {
      let n3 = (0, l.c)(e3);
      o.useEffect(() => {
        let e4 = (e5) => {
          "Escape" === e5.key && n3(e5);
        };
        return t3.addEventListener("keydown", e4, { capture: true }), () => t3.removeEventListener("keydown", e4, { capture: true });
      }, [n3, t3]);
    })((e3) => {
      L === b.layers.size - 1 && (f2?.(e3), !e3.defaultPrevented && E && (e3.preventDefault(), E()));
    }, N), o.useEffect(() => {
      if (w) return n2 && (0 === b.layersWithOutsidePointerEventsDisabled.size && (r = N.body.style.pointerEvents, N.body.style.pointerEvents = "none"), b.layersWithOutsidePointerEventsDisabled.add(w)), b.layers.add(w), p(), () => {
        n2 && 1 === b.layersWithOutsidePointerEventsDisabled.size && (N.body.style.pointerEvents = r);
      };
    }, [w, N, n2, b]), o.useEffect(() => () => {
      w && (b.layers.delete(w), b.layersWithOutsidePointerEventsDisabled.delete(w), p());
    }, [w, b]), o.useEffect(() => {
      let e3 = () => C({});
      return document.addEventListener(d, e3), () => document.removeEventListener(d, e3);
    }, []), (0, s.jsx)(u.sG.div, { ...g, ref: S, style: { pointerEvents: R ? T ? "auto" : "none" : void 0, ...e2.style }, onFocusCapture: (0, i.mK)(e2.onFocusCapture, j.onFocusCapture), onBlurCapture: (0, i.mK)(e2.onBlurCapture, j.onBlurCapture), onPointerDownCapture: (0, i.mK)(e2.onPointerDownCapture, D.onPointerDownCapture) });
  });
  function p() {
    let e2 = new CustomEvent(d);
    document.dispatchEvent(e2);
  }
  function m(e2, t2, n2, { discrete: r2 }) {
    let o2 = n2.originalEvent.target, i2 = new CustomEvent(e2, { bubbles: false, cancelable: true, detail: n2 });
    t2 && o2.addEventListener(e2, t2, { once: true }), r2 ? (0, u.hO)(o2, i2) : o2.dispatchEvent(i2);
  }
  f.displayName = "DismissableLayer", o.forwardRef((e2, t2) => {
    let n2 = o.useContext(c), r2 = o.useRef(null), i2 = (0, a.s)(t2, r2);
    return o.useEffect(() => {
      let e3 = r2.current;
      if (e3) return n2.branches.add(e3), () => {
        n2.branches.delete(e3);
      };
    }, [n2.branches]), (0, s.jsx)(u.sG.div, { ...e2, ref: i2 });
  }).displayName = "DismissableLayerBranch";
}, 69722: (e, t, n) => {
  n.d(t, { i: () => a });
  var r, o = n(53239), i = n(33494), u = (r || (r = n.t(o, 2)))[" useInsertionEffect ".trim().toString()] || i.N;
  function a({ prop: e2, defaultProp: t2, onChange: n2 = () => {
  }, caller: r2 }) {
    let [i2, a2, l] = (function({ defaultProp: e3, onChange: t3 }) {
      let [n3, r3] = o.useState(e3), i3 = o.useRef(n3), a3 = o.useRef(t3);
      return u(() => {
        a3.current = t3;
      }, [t3]), o.useEffect(() => {
        i3.current !== n3 && (a3.current?.(n3), i3.current = n3);
      }, [n3, i3]), [n3, r3, a3];
    })({ defaultProp: t2, onChange: n2 }), s = void 0 !== e2, d = s ? e2 : i2;
    {
      let t3 = o.useRef(void 0 !== e2);
      o.useEffect(() => {
        let e3 = t3.current;
        if (e3 !== s) {
          let t4 = s ? "controlled" : "uncontrolled";
          console.warn(`${r2} is changing from ${e3 ? "controlled" : "uncontrolled"} to ${t4}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`);
        }
        t3.current = s;
      }, [s, r2]);
    }
    return [d, o.useCallback((t3) => {
      if (s) {
        let n3 = "function" == typeof t3 ? t3(e2) : t3;
        n3 !== e2 && l.current?.(n3);
      } else a2(t3);
    }, [s, e2, a2, l])];
  }
  /* @__PURE__ */ Symbol("RADIX:SYNC_STATE");
}, 75728: (e, t, n) => {
  n.d(t, { n: () => c });
  var r = n(53239), o = n(5079), i = n(28073), u = n(97962), a = n(80263), l = "focusScope.autoFocusOnMount", s = "focusScope.autoFocusOnUnmount", d = { bubbles: false, cancelable: true }, c = r.forwardRef((e2, t2) => {
    let { loop: n2 = false, trapped: c2 = false, onMountAutoFocus: y2, onUnmountAutoFocus: h, ...E } = e2, [g, b] = r.useState(null), w = (0, u.c)(y2), x = (0, u.c)(h), N = r.useRef(null), C = (0, o.s)(t2, (e3) => b(e3)), S = r.useRef({ paused: false, pause() {
      this.paused = true;
    }, resume() {
      this.paused = false;
    } }).current;
    r.useEffect(() => {
      if (c2) {
        let e3 = function(e4) {
          if (S.paused || !g) return;
          let t4 = e4.target;
          g.contains(t4) ? N.current = t4 : m(N.current, { select: true });
        }, t3 = function(e4) {
          if (S.paused || !g) return;
          let t4 = e4.relatedTarget;
          null !== t4 && (g.contains(t4) || m(N.current, { select: true }));
        };
        document.addEventListener("focusin", e3), document.addEventListener("focusout", t3);
        let n3 = new MutationObserver(function(e4) {
          if (document.activeElement === document.body) for (let t4 of e4) t4.removedNodes.length > 0 && m(g);
        });
        return g && n3.observe(g, { childList: true, subtree: true }), () => {
          document.removeEventListener("focusin", e3), document.removeEventListener("focusout", t3), n3.disconnect();
        };
      }
    }, [c2, g, S.paused]), r.useEffect(() => {
      if (g) {
        v.add(S);
        let e3 = document.activeElement;
        if (!g.contains(e3)) {
          let t3 = new CustomEvent(l, d);
          g.addEventListener(l, w), g.dispatchEvent(t3), t3.defaultPrevented || ((function(e4, { select: t4 = false } = {}) {
            let n3 = document.activeElement;
            for (let r2 of e4) if (m(r2, { select: t4 }), document.activeElement !== n3) return;
          })(f(g).filter((e4) => "A" !== e4.tagName), { select: true }), document.activeElement === e3 && m(g));
        }
        return () => {
          g.removeEventListener(l, w), setTimeout(() => {
            let t3 = new CustomEvent(s, d);
            g.addEventListener(s, x), g.dispatchEvent(t3), t3.defaultPrevented || m(e3 ?? document.body, { select: true }), g.removeEventListener(s, x), v.remove(S);
          }, 0);
        };
      }
    }, [g, w, x, S]);
    let O = r.useCallback((e3) => {
      if (!n2 && !c2 || S.paused) return;
      let t3 = "Tab" === e3.key && !e3.altKey && !e3.ctrlKey && !e3.metaKey, r2 = document.activeElement;
      if (t3 && r2) {
        let t4 = e3.currentTarget, [o2, i2] = (function(e4) {
          let t5 = f(e4);
          return [p(t5, e4), p(t5.reverse(), e4)];
        })(t4);
        o2 && i2 ? e3.shiftKey || r2 !== i2 ? e3.shiftKey && r2 === o2 && (e3.preventDefault(), n2 && m(i2, { select: true })) : (e3.preventDefault(), n2 && m(o2, { select: true })) : r2 === t4 && e3.preventDefault();
      }
    }, [n2, c2, S.paused]);
    return (0, a.jsx)(i.sG.div, { tabIndex: -1, ...E, ref: C, onKeyDown: O });
  });
  function f(e2) {
    let t2 = [], n2 = document.createTreeWalker(e2, NodeFilter.SHOW_ELEMENT, { acceptNode: (e3) => {
      let t3 = "INPUT" === e3.tagName && "hidden" === e3.type;
      return e3.disabled || e3.hidden || t3 ? NodeFilter.FILTER_SKIP : e3.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    } });
    for (; n2.nextNode(); ) t2.push(n2.currentNode);
    return t2;
  }
  function p(e2, t2) {
    for (let n2 of e2) if (!(function(e3, { upTo: t3 }) {
      if ("hidden" === getComputedStyle(e3).visibility) return true;
      for (; e3 && (void 0 === t3 || e3 !== t3); ) {
        if ("none" === getComputedStyle(e3).display) return true;
        e3 = e3.parentElement;
      }
      return false;
    })(n2, { upTo: t2 })) return n2;
  }
  function m(e2, { select: t2 = false } = {}) {
    if (e2 && e2.focus) {
      var n2;
      let r2 = document.activeElement;
      e2.focus({ preventScroll: true }), e2 !== r2 && (n2 = e2) instanceof HTMLInputElement && "select" in n2 && t2 && e2.select();
    }
  }
  c.displayName = "FocusScope";
  var v = /* @__PURE__ */ (function() {
    let e2 = [];
    return { add(t2) {
      let n2 = e2[0];
      t2 !== n2 && n2?.pause(), (e2 = y(e2, t2)).unshift(t2);
    }, remove(t2) {
      e2 = y(e2, t2), e2[0]?.resume();
    } };
  })();
  function y(e2, t2) {
    let n2 = [...e2], r2 = n2.indexOf(t2);
    return -1 !== r2 && n2.splice(r2, 1), n2;
  }
}, 97962: (e, t, n) => {
  n.d(t, { c: () => o });
  var r = n(53239);
  function o(e2) {
    let t2 = r.useRef(e2);
    return r.useEffect(() => {
      t2.current = e2;
    }), r.useMemo(() => (...e3) => t2.current?.(...e3), []);
  }
}, 98469: (e, t, n) => {
  n.d(t, { Dc: () => l, TL: () => u });
  var r = n(53239), o = n(5079), i = n(80263);
  function u(e2) {
    let t2 = (function(e3) {
      let t3 = r.forwardRef((e4, t4) => {
        let { children: n3, ...i2 } = e4;
        if (r.isValidElement(n3)) {
          var u2;
          let e5, a2, l2 = (u2 = n3, (a2 = (e5 = Object.getOwnPropertyDescriptor(u2.props, "ref")?.get) && "isReactWarning" in e5 && e5.isReactWarning) ? u2.ref : (a2 = (e5 = Object.getOwnPropertyDescriptor(u2, "ref")?.get) && "isReactWarning" in e5 && e5.isReactWarning) ? u2.props.ref : u2.props.ref || u2.ref), s2 = (function(e6, t5) {
            let n4 = { ...t5 };
            for (let r2 in t5) {
              let o2 = e6[r2], i3 = t5[r2];
              /^on[A-Z]/.test(r2) ? o2 && i3 ? n4[r2] = (...e7) => {
                let t6 = i3(...e7);
                return o2(...e7), t6;
              } : o2 && (n4[r2] = o2) : "style" === r2 ? n4[r2] = { ...o2, ...i3 } : "className" === r2 && (n4[r2] = [o2, i3].filter(Boolean).join(" "));
            }
            return { ...e6, ...n4 };
          })(i2, n3.props);
          return n3.type !== r.Fragment && (s2.ref = t4 ? (0, o.t)(t4, l2) : l2), r.cloneElement(n3, s2);
        }
        return r.Children.count(n3) > 1 ? r.Children.only(null) : null;
      });
      return t3.displayName = `${e3}.SlotClone`, t3;
    })(e2), n2 = r.forwardRef((e3, n3) => {
      let { children: o2, ...u2 } = e3, a2 = r.Children.toArray(o2), l2 = a2.find(s);
      if (l2) {
        let e4 = l2.props.children, o3 = a2.map((t3) => t3 !== l2 ? t3 : r.Children.count(e4) > 1 ? r.Children.only(null) : r.isValidElement(e4) ? e4.props.children : null);
        return (0, i.jsx)(t2, { ...u2, ref: n3, children: r.isValidElement(e4) ? r.cloneElement(e4, void 0, o3) : null });
      }
      return (0, i.jsx)(t2, { ...u2, ref: n3, children: o2 });
    });
    return n2.displayName = `${e2}.Slot`, n2;
  }
  var a = /* @__PURE__ */ Symbol("radix.slottable");
  function l(e2) {
    let t2 = ({ children: e3 }) => (0, i.jsx)(i.Fragment, { children: e3 });
    return t2.displayName = `${e2}.Slottable`, t2.__radixId = a, t2;
  }
  function s(e2) {
    return r.isValidElement(e2) && "function" == typeof e2.type && "__radixId" in e2.type && e2.type.__radixId === a;
  }
}, 99363: (e, t, n) => {
  n.d(t, { A: () => u, q: () => i });
  var r = n(53239), o = n(80263);
  function i(e2, t2) {
    let n2 = r.createContext(t2), i2 = (e3) => {
      let { children: t3, ...i3 } = e3, u2 = r.useMemo(() => i3, Object.values(i3));
      return (0, o.jsx)(n2.Provider, { value: u2, children: t3 });
    };
    return i2.displayName = e2 + "Provider", [i2, function(o2) {
      let i3 = r.useContext(n2);
      if (i3) return i3;
      if (void 0 !== t2) return t2;
      throw Error(`\`${o2}\` must be used within \`${e2}\``);
    }];
  }
  function u(e2, t2 = []) {
    let n2 = [], i2 = () => {
      let t3 = n2.map((e3) => r.createContext(e3));
      return function(n3) {
        let o2 = n3?.[e2] || t3;
        return r.useMemo(() => ({ [`__scope${e2}`]: { ...n3, [e2]: o2 } }), [n3, o2]);
      };
    };
    return i2.scopeName = e2, [function(t3, i3) {
      let u2 = r.createContext(i3), a = n2.length;
      n2 = [...n2, i3];
      let l = (t4) => {
        let { scope: n3, children: i4, ...l2 } = t4, s = n3?.[e2]?.[a] || u2, d = r.useMemo(() => l2, Object.values(l2));
        return (0, o.jsx)(s.Provider, { value: d, children: i4 });
      };
      return l.displayName = t3 + "Provider", [l, function(n3, o2) {
        let l2 = o2?.[e2]?.[a] || u2, s = r.useContext(l2);
        if (s) return s;
        if (void 0 !== i3) return i3;
        throw Error(`\`${n3}\` must be used within \`${t3}\``);
      }];
    }, (function(...e3) {
      let t3 = e3[0];
      if (1 === e3.length) return t3;
      let n3 = () => {
        let n4 = e3.map((e4) => ({ useScope: e4(), scopeName: e4.scopeName }));
        return function(e4) {
          let o2 = n4.reduce((t4, { useScope: n5, scopeName: r2 }) => {
            let o3 = n5(e4)[`__scope${r2}`];
            return { ...t4, ...o3 };
          }, {});
          return r.useMemo(() => ({ [`__scope${t3.scopeName}`]: o2 }), [o2]);
        };
      };
      return n3.scopeName = t3.scopeName, n3;
    })(i2, ...t2)];
  }
} }]);
