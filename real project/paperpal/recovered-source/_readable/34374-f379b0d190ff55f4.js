"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[34374], { 5576: (e, r, n) => {
  n.d(r, { N: () => i });
  var t = n(53239), o = n(99363), a = n(5079), u = n(98469), l = n(80263);
  function i(e2) {
    let r2 = e2 + "CollectionProvider", [n2, i2] = (0, o.A)(r2), [s2, c2] = n2(r2, { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }), d2 = (e3) => {
      let { scope: r3, children: n3 } = e3, o2 = t.useRef(null), a2 = t.useRef(/* @__PURE__ */ new Map()).current;
      return (0, l.jsx)(s2, { scope: r3, itemMap: a2, collectionRef: o2, children: n3 });
    };
    d2.displayName = r2;
    let f = e2 + "CollectionSlot", p = (0, u.TL)(f), m = t.forwardRef((e3, r3) => {
      let { scope: n3, children: t2 } = e3, o2 = c2(f, n3), u2 = (0, a.s)(r3, o2.collectionRef);
      return (0, l.jsx)(p, { ref: u2, children: t2 });
    });
    m.displayName = f;
    let v = e2 + "CollectionItemSlot", h = "data-radix-collection-item", w = (0, u.TL)(v), g = t.forwardRef((e3, r3) => {
      let { scope: n3, children: o2, ...u2 } = e3, i3 = t.useRef(null), s3 = (0, a.s)(r3, i3), d3 = c2(v, n3);
      return t.useEffect(() => (d3.itemMap.set(i3, { ref: i3, ...u2 }), () => void d3.itemMap.delete(i3))), (0, l.jsx)(w, { ...{ [h]: "" }, ref: s3, children: o2 });
    });
    return g.displayName = v, [{ Provider: d2, Slot: m, ItemSlot: g }, function(r3) {
      let n3 = c2(e2 + "CollectionConsumer", r3);
      return t.useCallback(() => {
        let e3 = n3.collectionRef.current;
        if (!e3) return [];
        let r4 = Array.from(e3.querySelectorAll(`[${h}]`));
        return Array.from(n3.itemMap.values()).sort((e4, n4) => r4.indexOf(e4.ref.current) - r4.indexOf(n4.ref.current));
      }, [n3.collectionRef, n3.itemMap]);
    }, i2];
  }
  var s = /* @__PURE__ */ new WeakMap();
  function c(e2, r2) {
    if ("at" in Array.prototype) return Array.prototype.at.call(e2, r2);
    let n2 = (function(e3, r3) {
      let n3 = e3.length, t2 = d(r3), o2 = t2 >= 0 ? t2 : n3 + t2;
      return o2 < 0 || o2 >= n3 ? -1 : o2;
    })(e2, r2);
    return -1 === n2 ? void 0 : e2[n2];
  }
  function d(e2) {
    return e2 != e2 || 0 === e2 ? 0 : Math.trunc(e2);
  }
}, 20463: (e, r, n) => {
  n.d(r, { RG: () => C, bL: () => I, q7: () => P });
  var t = n(53239), o = n(41375), a = n(5576), u = n(5079), l = n(99363), i = n(45034), s = n(28073), c = n(97962), d = n(69722), f = n(59340), p = n(80263), m = "rovingFocusGroup.onEntryFocus", v = { bubbles: false, cancelable: true }, h = "RovingFocusGroup", [w, g, x] = (0, a.N)(h), [y, C] = (0, l.A)(h, [x]), [b, R] = y(h), M = t.forwardRef((e2, r2) => (0, p.jsx)(w.Provider, { scope: e2.__scopeRovingFocusGroup, children: (0, p.jsx)(w.Slot, { scope: e2.__scopeRovingFocusGroup, children: (0, p.jsx)(j, { ...e2, ref: r2 }) }) }));
  M.displayName = h;
  var j = t.forwardRef((e2, r2) => {
    let { __scopeRovingFocusGroup: n2, orientation: a2, loop: l2 = false, dir: i2, currentTabStopId: w2, defaultCurrentTabStopId: x2, onCurrentTabStopIdChange: y2, onEntryFocus: C2, preventScrollOnEntryFocus: R2 = false, ...M2 } = e2, j2 = t.useRef(null), D2 = (0, u.s)(r2, j2), k2 = (0, f.jH)(i2), [_2, I2] = (0, d.i)({ prop: w2, defaultProp: x2 ?? null, onChange: y2, caller: h }), [P2, E] = t.useState(false), T = (0, c.c)(C2), S = g(n2), N = t.useRef(false), [A, L] = t.useState(0);
    return t.useEffect(() => {
      let e3 = j2.current;
      if (e3) return e3.addEventListener(m, T), () => e3.removeEventListener(m, T);
    }, [T]), (0, p.jsx)(b, { scope: n2, orientation: a2, dir: k2, loop: l2, currentTabStopId: _2, onItemFocus: t.useCallback((e3) => I2(e3), [I2]), onItemShiftTab: t.useCallback(() => E(true), []), onFocusableItemAdd: t.useCallback(() => L((e3) => e3 + 1), []), onFocusableItemRemove: t.useCallback(() => L((e3) => e3 - 1), []), children: (0, p.jsx)(s.sG.div, { tabIndex: P2 || 0 === A ? -1 : 0, "data-orientation": a2, ...M2, ref: D2, style: { outline: "none", ...e2.style }, onMouseDown: (0, o.mK)(e2.onMouseDown, () => {
      N.current = true;
    }), onFocus: (0, o.mK)(e2.onFocus, (e3) => {
      let r3 = !N.current;
      if (e3.target === e3.currentTarget && r3 && !P2) {
        let r4 = new CustomEvent(m, v);
        if (e3.currentTarget.dispatchEvent(r4), !r4.defaultPrevented) {
          let e4 = S().filter((e5) => e5.focusable);
          K([e4.find((e5) => e5.active), e4.find((e5) => e5.id === _2), ...e4].filter(Boolean).map((e5) => e5.ref.current), R2);
        }
      }
      N.current = false;
    }), onBlur: (0, o.mK)(e2.onBlur, () => E(false)) }) });
  }), D = "RovingFocusGroupItem", k = t.forwardRef((e2, r2) => {
    let { __scopeRovingFocusGroup: n2, focusable: a2 = true, active: u2 = false, tabStopId: l2, children: c2, ...d2 } = e2, f2 = (0, i.B)(), m2 = l2 || f2, v2 = R(D, n2), h2 = v2.currentTabStopId === m2, x2 = g(n2), { onFocusableItemAdd: y2, onFocusableItemRemove: C2, currentTabStopId: b2 } = v2;
    return t.useEffect(() => {
      if (a2) return y2(), () => C2();
    }, [a2, y2, C2]), (0, p.jsx)(w.ItemSlot, { scope: n2, id: m2, focusable: a2, active: u2, children: (0, p.jsx)(s.sG.span, { tabIndex: h2 ? 0 : -1, "data-orientation": v2.orientation, ...d2, ref: r2, onMouseDown: (0, o.mK)(e2.onMouseDown, (e3) => {
      a2 ? v2.onItemFocus(m2) : e3.preventDefault();
    }), onFocus: (0, o.mK)(e2.onFocus, () => v2.onItemFocus(m2)), onKeyDown: (0, o.mK)(e2.onKeyDown, (e3) => {
      if ("Tab" === e3.key && e3.shiftKey) return void v2.onItemShiftTab();
      if (e3.target !== e3.currentTarget) return;
      let r3 = (function(e4, r4, n3) {
        var t2;
        let o2 = (t2 = e4.key, "rtl" !== n3 ? t2 : "ArrowLeft" === t2 ? "ArrowRight" : "ArrowRight" === t2 ? "ArrowLeft" : t2);
        if (!("vertical" === r4 && ["ArrowLeft", "ArrowRight"].includes(o2)) && !("horizontal" === r4 && ["ArrowUp", "ArrowDown"].includes(o2))) return _[o2];
      })(e3, v2.orientation, v2.dir);
      if (void 0 !== r3) {
        if (e3.metaKey || e3.ctrlKey || e3.altKey || e3.shiftKey) return;
        e3.preventDefault();
        let n3 = x2().filter((e4) => e4.focusable).map((e4) => e4.ref.current);
        if ("last" === r3) n3.reverse();
        else if ("prev" === r3 || "next" === r3) {
          "prev" === r3 && n3.reverse();
          let t2 = n3.indexOf(e3.currentTarget);
          n3 = v2.loop ? (function(e4, r4) {
            return e4.map((n4, t3) => e4[(r4 + t3) % e4.length]);
          })(n3, t2 + 1) : n3.slice(t2 + 1);
        }
        setTimeout(() => K(n3));
      }
    }), children: "function" == typeof c2 ? c2({ isCurrentTabStop: h2, hasTabStop: null != b2 }) : c2 }) });
  });
  k.displayName = D;
  var _ = { ArrowLeft: "prev", ArrowUp: "prev", ArrowRight: "next", ArrowDown: "next", PageUp: "first", Home: "first", PageDown: "last", End: "last" };
  function K(e2, r2 = false) {
    let n2 = document.activeElement;
    for (let t2 of e2) if (t2 === n2 || (t2.focus({ preventScroll: r2 }), document.activeElement !== n2)) return;
  }
  var I = M, P = k;
}, 34374: (e, r, n) => {
  n.d(r, { UC: () => e1, YJ: () => e3, q7: () => e9, VF: () => e7, ZL: () => e0, z6: () => e5, hN: () => e2, bL: () => e$, wv: () => e6, Pb: () => e4, G5: () => re, ZP: () => e8, l9: () => eQ });
  var t = n(53239), o = n(41375), a = n(5079), u = n(99363), l = n(69722), i = n(28073), s = n(5576), c = n(59340), d = n(56830), f = n(10692), p = n(75728), m = n(45034), v = n(52192), h = n(6902), w = n(12372), g = n(20463), x = n(98469), y = n(97962), C = n(48993), b = n(13745), R = n(80263), M = ["Enter", " "], j = ["ArrowUp", "PageDown", "End"], D = ["ArrowDown", "PageUp", "Home", ...j], k = { ltr: [...M, "ArrowRight"], rtl: [...M, "ArrowLeft"] }, _ = { ltr: ["ArrowLeft"], rtl: ["ArrowRight"] }, K = "Menu", [I, P, E] = (0, s.N)(K), [T, S] = (0, u.A)(K, [E, v.Bk, g.RG]), N = (0, v.Bk)(), A = (0, g.RG)(), [L, F] = T(K), [O, G] = T(K), B = (e10) => {
    let { __scopeMenu: r2, open: n2 = false, children: o2, dir: a2, onOpenChange: u2, modal: l2 = true } = e10, i2 = N(r2), [s2, d2] = t.useState(null), f2 = t.useRef(false), p2 = (0, y.c)(u2), m2 = (0, c.jH)(a2);
    return t.useEffect(() => {
      let e11 = () => {
        f2.current = true, document.addEventListener("pointerdown", r3, { capture: true, once: true }), document.addEventListener("pointermove", r3, { capture: true, once: true });
      }, r3 = () => f2.current = false;
      return document.addEventListener("keydown", e11, { capture: true }), () => {
        document.removeEventListener("keydown", e11, { capture: true }), document.removeEventListener("pointerdown", r3, { capture: true }), document.removeEventListener("pointermove", r3, { capture: true });
      };
    }, []), (0, R.jsx)(v.bL, { ...i2, children: (0, R.jsx)(L, { scope: r2, open: n2, onOpenChange: p2, content: s2, onContentChange: d2, children: (0, R.jsx)(O, { scope: r2, onClose: t.useCallback(() => p2(false), [p2]), isUsingKeyboardRef: f2, dir: m2, modal: l2, children: o2 }) }) });
  };
  B.displayName = K;
  var U = t.forwardRef((e10, r2) => {
    let { __scopeMenu: n2, ...t2 } = e10, o2 = N(n2);
    return (0, R.jsx)(v.Mz, { ...o2, ...t2, ref: r2 });
  });
  U.displayName = "MenuAnchor";
  var V = "MenuPortal", [q, H] = T(V, { forceMount: void 0 }), X = (e10) => {
    let { __scopeMenu: r2, forceMount: n2, children: t2, container: o2 } = e10, a2 = F(V, r2);
    return (0, R.jsx)(q, { scope: r2, forceMount: n2, children: (0, R.jsx)(w.C, { present: n2 || a2.open, children: (0, R.jsx)(h.Z, { asChild: true, container: o2, children: t2 }) }) });
  };
  X.displayName = V;
  var z = "MenuContent", [Z, W] = T(z), Y = t.forwardRef((e10, r2) => {
    let n2 = H(z, e10.__scopeMenu), { forceMount: t2 = n2.forceMount, ...o2 } = e10, a2 = F(z, e10.__scopeMenu), u2 = G(z, e10.__scopeMenu);
    return (0, R.jsx)(I.Provider, { scope: e10.__scopeMenu, children: (0, R.jsx)(w.C, { present: t2 || a2.open, children: (0, R.jsx)(I.Slot, { scope: e10.__scopeMenu, children: u2.modal ? (0, R.jsx)(J, { ...o2, ref: r2 }) : (0, R.jsx)($, { ...o2, ref: r2 }) }) }) });
  }), J = t.forwardRef((e10, r2) => {
    let n2 = F(z, e10.__scopeMenu), u2 = t.useRef(null), l2 = (0, a.s)(r2, u2);
    return t.useEffect(() => {
      let e11 = u2.current;
      if (e11) return (0, C.Eq)(e11);
    }, []), (0, R.jsx)(ee, { ...e10, ref: l2, trapFocus: n2.open, disableOutsidePointerEvents: n2.open, disableOutsideScroll: true, onFocusOutside: (0, o.mK)(e10.onFocusOutside, (e11) => e11.preventDefault(), { checkForDefaultPrevented: false }), onDismiss: () => n2.onOpenChange(false) });
  }), $ = t.forwardRef((e10, r2) => {
    let n2 = F(z, e10.__scopeMenu);
    return (0, R.jsx)(ee, { ...e10, ref: r2, trapFocus: false, disableOutsidePointerEvents: false, disableOutsideScroll: false, onDismiss: () => n2.onOpenChange(false) });
  }), Q = (0, x.TL)("MenuContent.ScrollLock"), ee = t.forwardRef((e10, r2) => {
    let { __scopeMenu: n2, loop: u2 = false, trapFocus: l2, onOpenAutoFocus: i2, onCloseAutoFocus: s2, disableOutsidePointerEvents: c2, onEntryFocus: m2, onEscapeKeyDown: h2, onPointerDownOutside: w2, onFocusOutside: x2, onInteractOutside: y2, onDismiss: C2, disableOutsideScroll: M2, ...k2 } = e10, _2 = F(z, n2), K2 = G(z, n2), I2 = N(n2), E2 = A(n2), T2 = P(n2), [S2, L2] = t.useState(null), O2 = t.useRef(null), B2 = (0, a.s)(r2, O2, _2.onContentChange), U2 = t.useRef(0), V2 = t.useRef(""), q2 = t.useRef(0), H2 = t.useRef(null), X2 = t.useRef("right"), W2 = t.useRef(0), Y2 = M2 ? b.A : t.Fragment, J2 = (e11) => {
      let r3 = V2.current + e11, n3 = T2().filter((e12) => !e12.disabled), t2 = document.activeElement, o2 = n3.find((e12) => e12.ref.current === t2)?.textValue, a2 = (function(e12, r4, n4) {
        var t3;
        let o3 = r4.length > 1 && Array.from(r4).every((e13) => e13 === r4[0]) ? r4[0] : r4, a3 = n4 ? e12.indexOf(n4) : -1, u4 = (t3 = Math.max(a3, 0), e12.map((r5, n5) => e12[(t3 + n5) % e12.length]));
        1 === o3.length && (u4 = u4.filter((e13) => e13 !== n4));
        let l3 = u4.find((e13) => e13.toLowerCase().startsWith(o3.toLowerCase()));
        return l3 !== n4 ? l3 : void 0;
      })(n3.map((e12) => e12.textValue), r3, o2), u3 = n3.find((e12) => e12.textValue === a2)?.ref.current;
      !(function e12(r4) {
        V2.current = r4, window.clearTimeout(U2.current), "" !== r4 && (U2.current = window.setTimeout(() => e12(""), 1e3));
      })(r3), u3 && setTimeout(() => u3.focus());
    };
    t.useEffect(() => () => window.clearTimeout(U2.current), []), (0, f.Oh)();
    let $2 = t.useCallback((e11) => X2.current === H2.current?.side && (function(e12, r3) {
      return !!r3 && (function(e13, r4) {
        let { x: n3, y: t2 } = e13, o2 = false;
        for (let e14 = 0, a2 = r4.length - 1; e14 < r4.length; a2 = e14++) {
          let u3 = r4[e14], l3 = r4[a2], i3 = u3.x, s3 = u3.y, c3 = l3.x, d2 = l3.y;
          s3 > t2 != d2 > t2 && n3 < (c3 - i3) * (t2 - s3) / (d2 - s3) + i3 && (o2 = !o2);
        }
        return o2;
      })({ x: e12.clientX, y: e12.clientY }, r3);
    })(e11, H2.current?.area), []);
    return (0, R.jsx)(Z, { scope: n2, searchRef: V2, onItemEnter: t.useCallback((e11) => {
      $2(e11) && e11.preventDefault();
    }, [$2]), onItemLeave: t.useCallback((e11) => {
      $2(e11) || (O2.current?.focus(), L2(null));
    }, [$2]), onTriggerLeave: t.useCallback((e11) => {
      $2(e11) && e11.preventDefault();
    }, [$2]), pointerGraceTimerRef: q2, onPointerGraceIntentChange: t.useCallback((e11) => {
      H2.current = e11;
    }, []), children: (0, R.jsx)(Y2, { ...M2 ? { as: Q, allowPinchZoom: true } : void 0, children: (0, R.jsx)(p.n, { asChild: true, trapped: l2, onMountAutoFocus: (0, o.mK)(i2, (e11) => {
      e11.preventDefault(), O2.current?.focus({ preventScroll: true });
    }), onUnmountAutoFocus: s2, children: (0, R.jsx)(d.qW, { asChild: true, disableOutsidePointerEvents: c2, onEscapeKeyDown: h2, onPointerDownOutside: w2, onFocusOutside: x2, onInteractOutside: y2, onDismiss: C2, children: (0, R.jsx)(g.bL, { asChild: true, ...E2, dir: K2.dir, orientation: "vertical", loop: u2, currentTabStopId: S2, onCurrentTabStopIdChange: L2, onEntryFocus: (0, o.mK)(m2, (e11) => {
      K2.isUsingKeyboardRef.current || e11.preventDefault();
    }), preventScrollOnEntryFocus: true, children: (0, R.jsx)(v.UC, { role: "menu", "aria-orientation": "vertical", "data-state": e_(_2.open), "data-radix-menu-content": "", dir: K2.dir, ...I2, ...k2, ref: B2, style: { outline: "none", ...k2.style }, onKeyDown: (0, o.mK)(k2.onKeyDown, (e11) => {
      let r3 = e11.target.closest("[data-radix-menu-content]") === e11.currentTarget, n3 = e11.ctrlKey || e11.altKey || e11.metaKey, t2 = 1 === e11.key.length;
      r3 && ("Tab" === e11.key && e11.preventDefault(), !n3 && t2 && J2(e11.key));
      let o2 = O2.current;
      if (e11.target !== o2 || !D.includes(e11.key)) return;
      e11.preventDefault();
      let a2 = T2().filter((e12) => !e12.disabled).map((e12) => e12.ref.current);
      j.includes(e11.key) && a2.reverse(), (function(e12) {
        let r4 = document.activeElement;
        for (let n4 of e12) if (n4 === r4 || (n4.focus(), document.activeElement !== r4)) return;
      })(a2);
    }), onBlur: (0, o.mK)(e10.onBlur, (e11) => {
      e11.currentTarget.contains(e11.target) || (window.clearTimeout(U2.current), V2.current = "");
    }), onPointerMove: (0, o.mK)(e10.onPointerMove, eP((e11) => {
      let r3 = e11.target, n3 = W2.current !== e11.clientX;
      e11.currentTarget.contains(r3) && n3 && (X2.current = e11.clientX > W2.current ? "right" : "left", W2.current = e11.clientX);
    })) }) }) }) }) }) });
  });
  Y.displayName = z;
  var er = t.forwardRef((e10, r2) => {
    let { __scopeMenu: n2, ...t2 } = e10;
    return (0, R.jsx)(i.sG.div, { role: "group", ...t2, ref: r2 });
  });
  er.displayName = "MenuGroup";
  var en = t.forwardRef((e10, r2) => {
    let { __scopeMenu: n2, ...t2 } = e10;
    return (0, R.jsx)(i.sG.div, { ...t2, ref: r2 });
  });
  en.displayName = "MenuLabel";
  var et = "MenuItem", eo = "menu.itemSelect", ea = t.forwardRef((e10, r2) => {
    let { disabled: n2 = false, onSelect: u2, ...l2 } = e10, s2 = t.useRef(null), c2 = G(et, e10.__scopeMenu), d2 = W(et, e10.__scopeMenu), f2 = (0, a.s)(r2, s2), p2 = t.useRef(false);
    return (0, R.jsx)(eu, { ...l2, ref: f2, disabled: n2, onClick: (0, o.mK)(e10.onClick, () => {
      let e11 = s2.current;
      if (!n2 && e11) {
        let r3 = new CustomEvent(eo, { bubbles: true, cancelable: true });
        e11.addEventListener(eo, (e12) => u2?.(e12), { once: true }), (0, i.hO)(e11, r3), r3.defaultPrevented ? p2.current = false : c2.onClose();
      }
    }), onPointerDown: (r3) => {
      e10.onPointerDown?.(r3), p2.current = true;
    }, onPointerUp: (0, o.mK)(e10.onPointerUp, (e11) => {
      p2.current || e11.currentTarget?.click();
    }), onKeyDown: (0, o.mK)(e10.onKeyDown, (e11) => {
      let r3 = "" !== d2.searchRef.current;
      n2 || r3 && " " === e11.key || M.includes(e11.key) && (e11.currentTarget.click(), e11.preventDefault());
    }) });
  });
  ea.displayName = et;
  var eu = t.forwardRef((e10, r2) => {
    let { __scopeMenu: n2, disabled: u2 = false, textValue: l2, ...s2 } = e10, c2 = W(et, n2), d2 = A(n2), f2 = t.useRef(null), p2 = (0, a.s)(r2, f2), [m2, v2] = t.useState(false), [h2, w2] = t.useState("");
    return t.useEffect(() => {
      let e11 = f2.current;
      e11 && w2((e11.textContent ?? "").trim());
    }, [s2.children]), (0, R.jsx)(I.ItemSlot, { scope: n2, disabled: u2, textValue: l2 ?? h2, children: (0, R.jsx)(g.q7, { asChild: true, ...d2, focusable: !u2, children: (0, R.jsx)(i.sG.div, { role: "menuitem", "data-highlighted": m2 ? "" : void 0, "aria-disabled": u2 || void 0, "data-disabled": u2 ? "" : void 0, ...s2, ref: p2, onPointerMove: (0, o.mK)(e10.onPointerMove, eP((e11) => {
      u2 ? c2.onItemLeave(e11) : (c2.onItemEnter(e11), e11.defaultPrevented || e11.currentTarget.focus({ preventScroll: true }));
    })), onPointerLeave: (0, o.mK)(e10.onPointerLeave, eP((e11) => c2.onItemLeave(e11))), onFocus: (0, o.mK)(e10.onFocus, () => v2(true)), onBlur: (0, o.mK)(e10.onBlur, () => v2(false)) }) }) });
  }), el = t.forwardRef((e10, r2) => {
    let { checked: n2 = false, onCheckedChange: t2, ...a2 } = e10;
    return (0, R.jsx)(ev, { scope: e10.__scopeMenu, checked: n2, children: (0, R.jsx)(ea, { role: "menuitemcheckbox", "aria-checked": eK(n2) ? "mixed" : n2, ...a2, ref: r2, "data-state": eI(n2), onSelect: (0, o.mK)(a2.onSelect, () => t2?.(!!eK(n2) || !n2), { checkForDefaultPrevented: false }) }) });
  });
  el.displayName = "MenuCheckboxItem";
  var ei = "MenuRadioGroup", [es, ec] = T(ei, { value: void 0, onValueChange: () => {
  } }), ed = t.forwardRef((e10, r2) => {
    let { value: n2, onValueChange: t2, ...o2 } = e10, a2 = (0, y.c)(t2);
    return (0, R.jsx)(es, { scope: e10.__scopeMenu, value: n2, onValueChange: a2, children: (0, R.jsx)(er, { ...o2, ref: r2 }) });
  });
  ed.displayName = ei;
  var ef = "MenuRadioItem", ep = t.forwardRef((e10, r2) => {
    let { value: n2, ...t2 } = e10, a2 = ec(ef, e10.__scopeMenu), u2 = n2 === a2.value;
    return (0, R.jsx)(ev, { scope: e10.__scopeMenu, checked: u2, children: (0, R.jsx)(ea, { role: "menuitemradio", "aria-checked": u2, ...t2, ref: r2, "data-state": eI(u2), onSelect: (0, o.mK)(t2.onSelect, () => a2.onValueChange?.(n2), { checkForDefaultPrevented: false }) }) });
  });
  ep.displayName = ef;
  var em = "MenuItemIndicator", [ev, eh] = T(em, { checked: false }), ew = t.forwardRef((e10, r2) => {
    let { __scopeMenu: n2, forceMount: t2, ...o2 } = e10, a2 = eh(em, n2);
    return (0, R.jsx)(w.C, { present: t2 || eK(a2.checked) || true === a2.checked, children: (0, R.jsx)(i.sG.span, { ...o2, ref: r2, "data-state": eI(a2.checked) }) });
  });
  ew.displayName = em;
  var eg = t.forwardRef((e10, r2) => {
    let { __scopeMenu: n2, ...t2 } = e10;
    return (0, R.jsx)(i.sG.div, { role: "separator", "aria-orientation": "horizontal", ...t2, ref: r2 });
  });
  eg.displayName = "MenuSeparator";
  var ex = t.forwardRef((e10, r2) => {
    let { __scopeMenu: n2, ...t2 } = e10, o2 = N(n2);
    return (0, R.jsx)(v.i3, { ...o2, ...t2, ref: r2 });
  });
  ex.displayName = "MenuArrow";
  var ey = "MenuSub", [eC, eb] = T(ey), eR = (e10) => {
    let { __scopeMenu: r2, children: n2, open: o2 = false, onOpenChange: a2 } = e10, u2 = F(ey, r2), l2 = N(r2), [i2, s2] = t.useState(null), [c2, d2] = t.useState(null), f2 = (0, y.c)(a2);
    return t.useEffect(() => (false === u2.open && f2(false), () => f2(false)), [u2.open, f2]), (0, R.jsx)(v.bL, { ...l2, children: (0, R.jsx)(L, { scope: r2, open: o2, onOpenChange: f2, content: c2, onContentChange: d2, children: (0, R.jsx)(eC, { scope: r2, contentId: (0, m.B)(), triggerId: (0, m.B)(), trigger: i2, onTriggerChange: s2, children: n2 }) }) });
  };
  eR.displayName = ey;
  var eM = "MenuSubTrigger", ej = t.forwardRef((e10, r2) => {
    let n2 = F(eM, e10.__scopeMenu), u2 = G(eM, e10.__scopeMenu), l2 = eb(eM, e10.__scopeMenu), i2 = W(eM, e10.__scopeMenu), s2 = t.useRef(null), { pointerGraceTimerRef: c2, onPointerGraceIntentChange: d2 } = i2, f2 = { __scopeMenu: e10.__scopeMenu }, p2 = t.useCallback(() => {
      s2.current && window.clearTimeout(s2.current), s2.current = null;
    }, []);
    return t.useEffect(() => p2, [p2]), t.useEffect(() => {
      let e11 = c2.current;
      return () => {
        window.clearTimeout(e11), d2(null);
      };
    }, [c2, d2]), (0, R.jsx)(U, { asChild: true, ...f2, children: (0, R.jsx)(eu, { id: l2.triggerId, "aria-haspopup": "menu", "aria-expanded": n2.open, "aria-controls": l2.contentId, "data-state": e_(n2.open), ...e10, ref: (0, a.t)(r2, l2.onTriggerChange), onClick: (r3) => {
      e10.onClick?.(r3), e10.disabled || r3.defaultPrevented || (r3.currentTarget.focus(), n2.open || n2.onOpenChange(true));
    }, onPointerMove: (0, o.mK)(e10.onPointerMove, eP((r3) => {
      i2.onItemEnter(r3), !r3.defaultPrevented && (e10.disabled || n2.open || s2.current || (i2.onPointerGraceIntentChange(null), s2.current = window.setTimeout(() => {
        n2.onOpenChange(true), p2();
      }, 100)));
    })), onPointerLeave: (0, o.mK)(e10.onPointerLeave, eP((e11) => {
      p2();
      let r3 = n2.content?.getBoundingClientRect();
      if (r3) {
        let t2 = n2.content?.dataset.side, o2 = "right" === t2, a2 = r3[o2 ? "left" : "right"], u3 = r3[o2 ? "right" : "left"];
        i2.onPointerGraceIntentChange({ area: [{ x: e11.clientX + (o2 ? -5 : 5), y: e11.clientY }, { x: a2, y: r3.top }, { x: u3, y: r3.top }, { x: u3, y: r3.bottom }, { x: a2, y: r3.bottom }], side: t2 }), window.clearTimeout(c2.current), c2.current = window.setTimeout(() => i2.onPointerGraceIntentChange(null), 300);
      } else {
        if (i2.onTriggerLeave(e11), e11.defaultPrevented) return;
        i2.onPointerGraceIntentChange(null);
      }
    })), onKeyDown: (0, o.mK)(e10.onKeyDown, (r3) => {
      let t2 = "" !== i2.searchRef.current;
      e10.disabled || t2 && " " === r3.key || k[u2.dir].includes(r3.key) && (n2.onOpenChange(true), n2.content?.focus(), r3.preventDefault());
    }) }) });
  });
  ej.displayName = eM;
  var eD = "MenuSubContent", ek = t.forwardRef((e10, r2) => {
    let n2 = H(z, e10.__scopeMenu), { forceMount: u2 = n2.forceMount, ...l2 } = e10, i2 = F(z, e10.__scopeMenu), s2 = G(z, e10.__scopeMenu), c2 = eb(eD, e10.__scopeMenu), d2 = t.useRef(null), f2 = (0, a.s)(r2, d2);
    return (0, R.jsx)(I.Provider, { scope: e10.__scopeMenu, children: (0, R.jsx)(w.C, { present: u2 || i2.open, children: (0, R.jsx)(I.Slot, { scope: e10.__scopeMenu, children: (0, R.jsx)(ee, { id: c2.contentId, "aria-labelledby": c2.triggerId, ...l2, ref: f2, align: "start", side: "rtl" === s2.dir ? "left" : "right", disableOutsidePointerEvents: false, disableOutsideScroll: false, trapFocus: false, onOpenAutoFocus: (e11) => {
      s2.isUsingKeyboardRef.current && d2.current?.focus(), e11.preventDefault();
    }, onCloseAutoFocus: (e11) => e11.preventDefault(), onFocusOutside: (0, o.mK)(e10.onFocusOutside, (e11) => {
      e11.target !== c2.trigger && i2.onOpenChange(false);
    }), onEscapeKeyDown: (0, o.mK)(e10.onEscapeKeyDown, (e11) => {
      s2.onClose(), e11.preventDefault();
    }), onKeyDown: (0, o.mK)(e10.onKeyDown, (e11) => {
      let r3 = e11.currentTarget.contains(e11.target), n3 = _[s2.dir].includes(e11.key);
      r3 && n3 && (i2.onOpenChange(false), c2.trigger?.focus(), e11.preventDefault());
    }) }) }) }) });
  });
  function e_(e10) {
    return e10 ? "open" : "closed";
  }
  function eK(e10) {
    return "indeterminate" === e10;
  }
  function eI(e10) {
    return eK(e10) ? "indeterminate" : e10 ? "checked" : "unchecked";
  }
  function eP(e10) {
    return (r2) => "mouse" === r2.pointerType ? e10(r2) : void 0;
  }
  ek.displayName = eD;
  var eE = "DropdownMenu", [eT, eS] = (0, u.A)(eE, [S]), eN = S(), [eA, eL] = eT(eE), eF = (e10) => {
    let { __scopeDropdownMenu: r2, children: n2, dir: o2, open: a2, defaultOpen: u2, onOpenChange: i2, modal: s2 = true } = e10, c2 = eN(r2), d2 = t.useRef(null), [f2, p2] = (0, l.i)({ prop: a2, defaultProp: u2 ?? false, onChange: i2, caller: eE });
    return (0, R.jsx)(eA, { scope: r2, triggerId: (0, m.B)(), triggerRef: d2, contentId: (0, m.B)(), open: f2, onOpenChange: p2, onOpenToggle: t.useCallback(() => p2((e11) => !e11), [p2]), modal: s2, children: (0, R.jsx)(B, { ...c2, open: f2, onOpenChange: p2, dir: o2, modal: s2, children: n2 }) });
  };
  eF.displayName = eE;
  var eO = "DropdownMenuTrigger", eG = t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, disabled: t2 = false, ...u2 } = e10, l2 = eL(eO, n2), s2 = eN(n2);
    return (0, R.jsx)(U, { asChild: true, ...s2, children: (0, R.jsx)(i.sG.button, { type: "button", id: l2.triggerId, "aria-haspopup": "menu", "aria-expanded": l2.open, "aria-controls": l2.open ? l2.contentId : void 0, "data-state": l2.open ? "open" : "closed", "data-disabled": t2 ? "" : void 0, disabled: t2, ...u2, ref: (0, a.t)(r2, l2.triggerRef), onPointerDown: (0, o.mK)(e10.onPointerDown, (e11) => {
      !t2 && 0 === e11.button && false === e11.ctrlKey && (l2.onOpenToggle(), l2.open || e11.preventDefault());
    }), onKeyDown: (0, o.mK)(e10.onKeyDown, (e11) => {
      !t2 && (["Enter", " "].includes(e11.key) && l2.onOpenToggle(), "ArrowDown" === e11.key && l2.onOpenChange(true), ["Enter", " ", "ArrowDown"].includes(e11.key) && e11.preventDefault());
    }) }) });
  });
  eG.displayName = eO;
  var eB = (e10) => {
    let { __scopeDropdownMenu: r2, ...n2 } = e10, t2 = eN(r2);
    return (0, R.jsx)(X, { ...t2, ...n2 });
  };
  eB.displayName = "DropdownMenuPortal";
  var eU = "DropdownMenuContent", eV = t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, ...a2 } = e10, u2 = eL(eU, n2), l2 = eN(n2), i2 = t.useRef(false);
    return (0, R.jsx)(Y, { id: u2.contentId, "aria-labelledby": u2.triggerId, ...l2, ...a2, ref: r2, onCloseAutoFocus: (0, o.mK)(e10.onCloseAutoFocus, (e11) => {
      i2.current || u2.triggerRef.current?.focus(), i2.current = false, e11.preventDefault();
    }), onInteractOutside: (0, o.mK)(e10.onInteractOutside, (e11) => {
      let r3 = e11.detail.originalEvent, n3 = 0 === r3.button && true === r3.ctrlKey, t2 = 2 === r3.button || n3;
      (!u2.modal || t2) && (i2.current = true);
    }), style: { ...e10.style, "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)", "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)", "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)", "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)" } });
  });
  eV.displayName = eU;
  var eq = t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, ...t2 } = e10, o2 = eN(n2);
    return (0, R.jsx)(er, { ...o2, ...t2, ref: r2 });
  });
  eq.displayName = "DropdownMenuGroup", t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, ...t2 } = e10, o2 = eN(n2);
    return (0, R.jsx)(en, { ...o2, ...t2, ref: r2 });
  }).displayName = "DropdownMenuLabel";
  var eH = t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, ...t2 } = e10, o2 = eN(n2);
    return (0, R.jsx)(ea, { ...o2, ...t2, ref: r2 });
  });
  eH.displayName = "DropdownMenuItem", t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, ...t2 } = e10, o2 = eN(n2);
    return (0, R.jsx)(el, { ...o2, ...t2, ref: r2 });
  }).displayName = "DropdownMenuCheckboxItem";
  var eX = t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, ...t2 } = e10, o2 = eN(n2);
    return (0, R.jsx)(ed, { ...o2, ...t2, ref: r2 });
  });
  eX.displayName = "DropdownMenuRadioGroup";
  var ez = t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, ...t2 } = e10, o2 = eN(n2);
    return (0, R.jsx)(ep, { ...o2, ...t2, ref: r2 });
  });
  ez.displayName = "DropdownMenuRadioItem";
  var eZ = t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, ...t2 } = e10, o2 = eN(n2);
    return (0, R.jsx)(ew, { ...o2, ...t2, ref: r2 });
  });
  eZ.displayName = "DropdownMenuItemIndicator";
  var eW = t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, ...t2 } = e10, o2 = eN(n2);
    return (0, R.jsx)(eg, { ...o2, ...t2, ref: r2 });
  });
  eW.displayName = "DropdownMenuSeparator", t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, ...t2 } = e10, o2 = eN(n2);
    return (0, R.jsx)(ex, { ...o2, ...t2, ref: r2 });
  }).displayName = "DropdownMenuArrow";
  var eY = t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, ...t2 } = e10, o2 = eN(n2);
    return (0, R.jsx)(ej, { ...o2, ...t2, ref: r2 });
  });
  eY.displayName = "DropdownMenuSubTrigger";
  var eJ = t.forwardRef((e10, r2) => {
    let { __scopeDropdownMenu: n2, ...t2 } = e10, o2 = eN(n2);
    return (0, R.jsx)(ek, { ...o2, ...t2, ref: r2, style: { ...e10.style, "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)", "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)", "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)", "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)" } });
  });
  eJ.displayName = "DropdownMenuSubContent";
  var e$ = eF, eQ = eG, e0 = eB, e1 = eV, e3 = eq, e9 = eH, e5 = eX, e2 = ez, e7 = eZ, e6 = eW, e4 = (e10) => {
    let { __scopeDropdownMenu: r2, children: n2, open: t2, onOpenChange: o2, defaultOpen: a2 } = e10, u2 = eN(r2), [i2, s2] = (0, l.i)({ prop: t2, defaultProp: a2 ?? false, onChange: o2, caller: "DropdownMenuSub" });
    return (0, R.jsx)(eR, { ...u2, open: i2, onOpenChange: s2, children: n2 });
  }, e8 = eY, re = eJ;
}, 59340: (e, r, n) => {
  n.d(r, { jH: () => a });
  var t = n(53239);
  n(80263);
  var o = t.createContext(void 0);
  function a(e2) {
    let r2 = t.useContext(o);
    return e2 || r2 || "ltr";
  }
} }]);
