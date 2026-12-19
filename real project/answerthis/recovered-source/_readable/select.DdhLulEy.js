import { j as n, P as O, v as F, x as E, du as Je, dE as Y, dl as Qe, dn as we, n as je, q as et, dv as tt, dp as ot, dq as nt, dr as rt, ds as st, r as lt, dt as ct, w as at, t as Pe, z as Me, y as X, dx as it, dA as dt, gP as ut } from "./index.B4KJdnIm.js";
import { r as o } from "./utils.B3KshGJL.js";
import { r as Oe } from "./vendor.GQQ2lcjK.js";
import { c as Te } from "./index.D17hSi50.js";
import { A as pt, c as De, C as ft, R as mt } from "./index.Bh2LZS88.js";
var ht = Object.defineProperty, St = (s, e) => ht(s, "name", { value: e, configurable: true });
function ke(s) {
  const e = o.useRef({ value: s, previous: s });
  return o.useMemo(() => (e.current.value !== s && (e.current.previous = e.current.value, e.current.value = s), e.current.previous), [s]);
}
St(ke, "usePrevious");
var gt = Object.defineProperty, vt = (s, e) => gt(s, "name", { value: e, configurable: true }), Ae = Object.freeze({ position: "absolute", border: 0, width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", wordWrap: "normal" }), xt = o.forwardRef(vt(function(e, r) {
  return n.jsx(O.span, { ...e, ref: r, style: { ...Ae, ...e.style } });
}, "VisuallyHidden")), co = xt, wt = Object.defineProperty, g = (s, e) => wt(s, "name", { value: e, configurable: true }), Ct = [" ", "Enter", "ArrowUp", "ArrowDown"], yt = [" ", "Enter"], ie = "Select", [me, he, It] = et(ie), [re, ao] = lt(ie, [It, De]), Ce = De(), [bt, Z] = re(ie), [Pt, Tt] = re(ie);
function Le(s) {
  const { __scopeSelect: e, children: r, open: t, defaultOpen: u, onOpenChange: i, value: f, defaultValue: a, onValueChange: l, dir: c, name: v, autoComplete: w, disabled: C, required: P, form: y, internal_do_not_use_render: T } = s, d = Ce(e), [S, x] = o.useState(null), [h, p] = o.useState(null), [D, N] = o.useState(false), J = at(c), [k, L] = Pe({ prop: t, defaultProp: u ?? false, onChange: i, caller: ie }), [Q, $] = Pe({ prop: f, defaultProp: a, onChange: l, caller: ie }), U = o.useRef(null), W = o.useRef(Q);
  o.useEffect(() => {
    const j = y ? S?.ownerDocument.getElementById(y) : S?.form;
    if (j instanceof HTMLFormElement) {
      const H = g(() => $(W.current), "reset");
      return j.addEventListener("reset", H), () => j.removeEventListener("reset", H);
    }
  }, [y, S, $]);
  const ee = S ? !!y || !!S.closest("form") : true, [K, B] = o.useState(/* @__PURE__ */ new Set()), z = je(), G = Array.from(K).map((j) => j.props.value).join(";"), q = o.useCallback((j) => {
    B((H) => new Set(H).add(j));
  }, []), V = o.useCallback((j) => {
    B((H) => {
      const ce = new Set(H);
      return ce.delete(j), ce;
    });
  }, []), le = { required: P, trigger: S, onTriggerChange: x, valueNode: h, onValueNodeChange: p, valueNodeHasChildren: D, onValueNodeHasChildrenChange: N, contentId: z, value: Q, onValueChange: $, open: k, onOpenChange: L, dir: J, triggerPointerDownPosRef: U, disabled: C, name: v, autoComplete: w, form: y, nativeOptions: K, nativeSelectKey: G, isFormControl: ee };
  return n.jsx(mt, { ...d, children: n.jsx(bt, { scope: e, ...le, children: n.jsx(me.Provider, { scope: e, children: n.jsx(Pt, { scope: e, onNativeOptionAdd: q, onNativeOptionRemove: V, children: qe(T) ? T(le) : r }) }) }) });
}
g(Le, "SelectProvider");
var Rt = g((s) => {
  const { __scopeSelect: e, children: r, ...t } = s;
  return n.jsx(Le, { __scopeSelect: e, ...t, internal_do_not_use_render: ({ isFormControl: u }) => n.jsxs(n.Fragment, { children: [r, u ? n.jsx(Xt, { __scopeSelect: e }) : null] }) });
}, "Select"), _t = "SelectTrigger", Be = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, disabled: u = false, ...i } = e, f = Ce(t), a = Z(_t, t), l = a.disabled || u, c = F(r, a.onTriggerChange), v = he(t), w = o.useRef("touch"), [C, P, y] = Ie((d) => {
    const S = v().filter((p) => !p.disabled), x = S.find((p) => p.value === a.value), h = be(S, d, x);
    h !== void 0 && a.onValueChange(h.value);
  }), T = g((d) => {
    l || (a.onOpenChange(true), y()), d && (a.triggerPointerDownPosRef.current = { x: Math.round(d.pageX), y: Math.round(d.pageY) });
  }, "handleOpen");
  return n.jsx(pt, { asChild: true, ...f, children: n.jsx(O.button, { type: "button", role: "combobox", "aria-controls": a.open ? a.contentId : void 0, "aria-expanded": a.open, "aria-required": a.required, "aria-autocomplete": "none", dir: a.dir, "data-state": a.open ? "open" : "closed", disabled: l, "data-disabled": l ? "" : void 0, "data-placeholder": ue(a.value) ? "" : void 0, ...i, ref: c, onClick: E(i.onClick, (d) => {
    d.currentTarget.focus(), w.current !== "mouse" && T(d);
  }), onPointerDown: E(i.onPointerDown, (d) => {
    w.current = d.pointerType;
    const S = d.target;
    S.hasPointerCapture(d.pointerId) && S.releasePointerCapture(d.pointerId), d.button === 0 && d.ctrlKey === false && d.pointerType === "mouse" && (T(d), d.preventDefault());
  }), onKeyDown: E(i.onKeyDown, (d) => {
    const S = C.current !== "";
    !(d.ctrlKey || d.altKey || d.metaKey) && d.key.length === 1 && P(d.key), !(S && d.key === " ") && Ct.includes(d.key) && (T(), d.preventDefault());
  }) }) });
}, "SelectTrigger")), Et = "SelectValue", Nt = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, className: u, style: i, children: f, placeholder: a = "", ...l } = e, c = Z(Et, t), { onValueNodeHasChildrenChange: v } = c, w = f !== void 0, C = F(r, c.onValueNodeChange);
  Y(() => {
    v(w);
  }, [v, w]);
  const P = ue(c.value);
  return n.jsx(O.span, { ...l, asChild: P ? false : l.asChild, ref: C, style: { pointerEvents: "none" }, children: n.jsx(o.Fragment, { children: P ? a : f }, P ? "placeholder" : "value") });
}, "SelectValue")), jt = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, children: u, ...i } = e;
  return n.jsx(O.span, { "aria-hidden": true, ...i, ref: r, children: u || "\u25BC" });
}, "SelectIcon")), Mt = "SelectPortal", [Ot, Dt] = re(Mt, { forceMount: void 0 }), kt = g((s) => {
  const { __scopeSelect: e, forceMount: r, ...t } = s;
  return n.jsx(Ot, { scope: s.__scopeSelect, forceMount: r, children: n.jsx(Je, { asChild: true, ...t }) });
}, "SelectPortal"), ne = "SelectContent", Ve = o.forwardRef(g(function(e, r) {
  const t = Dt(ne, e.__scopeSelect), { forceMount: u = t.forceMount, ...i } = e, f = Z(ne, e.__scopeSelect), [a, l] = o.useState();
  return Y(() => {
    l(new DocumentFragment());
  }, []), n.jsx(Qe, { present: u || f.open, children: ({ present: c }) => c ? n.jsx(Bt, { ...i, ref: r }) : n.jsx(At, { ...i, fragment: a }) });
}, "SelectContent")), At = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, children: u, fragment: i } = e;
  return i ? Oe.createPortal(n.jsx(He, { scope: t, children: n.jsx(me.Slot, { scope: t, children: n.jsx("div", { ref: r, children: u }) }) }), i) : null;
}, "SelectContentFragment")), A = 10, [He, se] = re(ne), Lt = ct("SelectContent.RemoveScroll"), Bt = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t } = e, { position: u = "item-aligned", onCloseAutoFocus: i, onEscapeKeyDown: f, onPointerDownOutside: a, side: l, sideOffset: c, align: v, alignOffset: w, arrowPadding: C, collisionBoundary: P, collisionPadding: y, sticky: T, hideWhenDetached: d, avoidCollisions: S, ...x } = e, h = Z(ne, t), [p, D] = o.useState(null), [N, J] = o.useState(null), k = F(r, D), [L, Q] = o.useState(null), [$, U] = o.useState(null), W = he(t), [ee, K] = o.useState(false), B = o.useRef(false);
  o.useEffect(() => {
    if (p) return tt(p);
  }, [p]), ot();
  const z = o.useCallback((m) => {
    const [R, ...M] = W().map((_) => _.ref.current), [I] = M.slice(-1), b = document.activeElement;
    for (const _ of m) if (_ === b || (_?.scrollIntoView({ block: "nearest" }), _ === R && N && (N.scrollTop = 0), _ === I && N && (N.scrollTop = N.scrollHeight), _?.focus(), document.activeElement !== b)) return;
  }, [W, N]), G = o.useCallback(() => z([L, p]), [z, L, p]);
  o.useEffect(() => {
    ee && G();
  }, [ee, G]);
  const { onOpenChange: q, triggerPointerDownPosRef: V } = h;
  o.useEffect(() => {
    if (p) {
      let m = { x: 0, y: 0 };
      const R = g((I) => {
        m = { x: Math.abs(Math.round(I.pageX) - (V.current?.x ?? 0)), y: Math.abs(Math.round(I.pageY) - (V.current?.y ?? 0)) };
      }, "handlePointerMove"), M = g((I) => {
        m.x <= 10 && m.y <= 10 ? I.preventDefault() : I.composedPath().includes(p) || q(false), document.removeEventListener("pointermove", R), V.current = null;
      }, "handlePointerUp");
      return V.current !== null && (document.addEventListener("pointermove", R), document.addEventListener("pointerup", M, { capture: true, once: true })), () => {
        document.removeEventListener("pointermove", R), document.removeEventListener("pointerup", M, { capture: true });
      };
    }
  }, [p, q, V]), o.useEffect(() => {
    const m = g(() => q(false), "close");
    return window.addEventListener("blur", m), window.addEventListener("resize", m), () => {
      window.removeEventListener("blur", m), window.removeEventListener("resize", m);
    };
  }, [q]);
  const [le, j] = Ie((m) => {
    const R = W().filter((b) => !b.disabled), M = R.find((b) => b.ref.current === document.activeElement), I = be(R, m, M);
    I && setTimeout(() => I.ref.current?.focus());
  }), H = o.useCallback((m, R, M) => {
    const I = !B.current && !M;
    (h.value !== void 0 && h.value === R || I) && (Q(m), I && (B.current = true));
  }, [h.value]), ce = o.useCallback(() => p?.focus(), [p]), ae = o.useCallback((m, R, M) => {
    const I = !B.current && !M;
    (h.value !== void 0 && h.value === R || I) && U(m);
  }, [h.value]), pe = u === "popper" ? Re : Vt, de = pe === Re ? { side: l, sideOffset: c, align: v, alignOffset: w, arrowPadding: C, collisionBoundary: P, collisionPadding: y, sticky: T, hideWhenDetached: d, avoidCollisions: S } : {};
  return n.jsx(He, { scope: t, content: p, viewport: N, onViewportChange: J, itemRefCallback: H, selectedItem: L, onItemLeave: ce, itemTextRefCallback: ae, focusSelectedItem: G, selectedItemText: $, position: u, isPositioned: ee, searchRef: le, children: n.jsx(nt, { as: Lt, allowPinchZoom: true, children: n.jsx(rt, { asChild: true, trapped: h.open, onMountAutoFocus: (m) => {
    m.preventDefault();
  }, onUnmountAutoFocus: E(i, (m) => {
    h.trigger?.focus({ preventScroll: true }), m.preventDefault();
  }), children: n.jsx(st, { asChild: true, disableOutsidePointerEvents: true, onEscapeKeyDown: f, onPointerDownOutside: a, onFocusOutside: (m) => m.preventDefault(), onDismiss: () => h.onOpenChange(false), children: n.jsx(pe, { role: "listbox", id: h.contentId, "data-state": h.open ? "open" : "closed", dir: h.dir, onContextMenu: (m) => m.preventDefault(), ...x, ...de, onPlaced: () => K(true), ref: k, style: { display: "flex", flexDirection: "column", outline: "none", ...x.style }, onKeyDown: E(x.onKeyDown, (m) => {
    const R = m.ctrlKey || m.altKey || m.metaKey;
    if (m.key === "Tab" && m.preventDefault(), !R && m.key.length === 1 && j(m.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(m.key)) {
      let I = W().filter((b) => !b.disabled).map((b) => b.ref.current);
      if (["ArrowUp", "End"].includes(m.key) && (I = I.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(m.key)) {
        const b = m.target, _ = I.indexOf(b);
        I = I.slice(_ + 1);
      }
      setTimeout(() => z(I)), m.preventDefault();
    }
  }) }) }) }) }) });
}, "SelectContentImpl")), Vt = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, onPlaced: u, ...i } = e, f = Z(ne, t), a = se(ne, t), [l, c] = o.useState(null), [v, w] = o.useState(null), C = F(r, w), P = he(t), y = o.useRef(false), T = o.useRef(true), { viewport: d, selectedItem: S, selectedItemText: x, focusSelectedItem: h } = a, p = o.useCallback(() => {
    if (f.trigger && f.valueNode && l && v && d && S && x) {
      const k = f.trigger.getBoundingClientRect(), L = v.getBoundingClientRect(), Q = f.valueNode.getBoundingClientRect(), $ = x.getBoundingClientRect();
      if (f.dir !== "rtl") {
        const b = $.left - L.left, _ = Q.left - b, te = k.left - _, oe = k.width + te, Se = Math.max(oe, L.width), ge = window.innerWidth - A, ve = Te(_, [A, Math.max(A, ge - Se)]);
        l.style.minWidth = oe + "px", l.style.left = ve + "px";
      } else {
        const b = L.right - $.right, _ = window.innerWidth - Q.right - b, te = window.innerWidth - k.right - _, oe = k.width + te, Se = Math.max(oe, L.width), ge = window.innerWidth - A, ve = Te(_, [A, Math.max(A, ge - Se)]);
        l.style.minWidth = oe + "px", l.style.right = ve + "px";
      }
      const U = P(), W = window.innerHeight - A * 2, ee = d.scrollHeight, K = window.getComputedStyle(v), B = parseInt(K.borderTopWidth, 10), z = parseInt(K.paddingTop, 10), G = parseInt(K.borderBottomWidth, 10), q = parseInt(K.paddingBottom, 10), V = B + z + ee + q + G, le = Math.min(S.offsetHeight * 5, V), j = window.getComputedStyle(d), H = parseInt(j.paddingTop, 10), ce = parseInt(j.paddingBottom, 10), ae = k.top + k.height / 2 - A, pe = W - ae, de = S.offsetHeight / 2, m = S.offsetTop + de, R = B + z + m, M = V - R;
      if (R <= ae) {
        const b = U.length > 0 && S === U[U.length - 1].ref.current;
        l.style.bottom = "0px";
        const _ = v.clientHeight - d.offsetTop - d.offsetHeight, te = Math.max(pe, de + (b ? ce : 0) + _ + G), oe = R + te;
        l.style.height = oe + "px";
      } else {
        const b = U.length > 0 && S === U[0].ref.current;
        l.style.top = "0px";
        const te = Math.max(ae, B + d.offsetTop + (b ? H : 0) + de) + M;
        l.style.height = te + "px", d.scrollTop = R - ae + d.offsetTop;
      }
      l.style.margin = `${A}px 0`, l.style.minHeight = le + "px", l.style.maxHeight = W + "px", u?.(), requestAnimationFrame(() => y.current = true);
    }
  }, [P, f.trigger, f.valueNode, l, v, d, S, x, f.dir, u]);
  Y(() => p(), [p]);
  const [D, N] = o.useState();
  Y(() => {
    v && N(window.getComputedStyle(v).zIndex);
  }, [v]);
  const J = o.useCallback((k) => {
    k && T.current === true && (p(), h?.(), T.current = false);
  }, [p, h]);
  return n.jsx(Ht, { scope: t, contentWrapper: l, shouldExpandOnScrollRef: y, onScrollButtonChange: J, children: n.jsx("div", { ref: c, style: { display: "flex", flexDirection: "column", position: "fixed", zIndex: D }, children: n.jsx(O.div, { ...i, ref: C, style: { boxSizing: "border-box", maxHeight: "100%", ...i.style } }) }) });
}, "SelectItemAlignedPosition")), Re = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, align: u = "start", collisionPadding: i = A, ...f } = e, a = Ce(t);
  return n.jsx(ft, { ...a, ...f, ref: r, align: u, collisionPadding: i, style: { boxSizing: "border-box", ...f.style, "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-select-content-available-width": "var(--radix-popper-available-width)", "--radix-select-content-available-height": "var(--radix-popper-available-height)", "--radix-select-trigger-width": "var(--radix-popper-anchor-width)", "--radix-select-trigger-height": "var(--radix-popper-anchor-height)" } });
}, "SelectPopperPosition")), [Ht, ye] = re(ne, {}), _e = "SelectViewport", Ft = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, nonce: u, ...i } = e, f = se(_e, t), a = ye(_e, t), l = F(r, f.onViewportChange), c = o.useRef(0);
  return n.jsxs(n.Fragment, { children: [n.jsx("style", { dangerouslySetInnerHTML: { __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}" }, nonce: u }), n.jsx(me.Slot, { scope: t, children: n.jsx(O.div, { "data-radix-select-viewport": "", role: "presentation", ...i, ref: l, style: { position: "relative", flex: 1, overflow: "hidden auto", ...i.style }, onScroll: E(i.onScroll, (v) => {
    const w = v.currentTarget, { contentWrapper: C, shouldExpandOnScrollRef: P } = a;
    if (P?.current && C) {
      const y = Math.abs(c.current - w.scrollTop);
      if (y > 0) {
        const T = window.innerHeight - A * 2, d = parseFloat(C.style.minHeight), S = parseFloat(C.style.height), x = Math.max(d, S);
        if (x < T) {
          const h = x + y, p = Math.min(T, h), D = h - p;
          C.style.height = p + "px", C.style.bottom === "0px" && (w.scrollTop = D > 0 ? D : 0, C.style.justifyContent = "flex-end");
        }
      }
    }
    c.current = w.scrollTop;
  }) }) })] });
}, "SelectViewport")), Ut = "SelectGroup", [io, Wt] = re(Ut), Kt = "SelectLabel", Fe = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, ...u } = e, i = Wt(Kt, t);
  return n.jsx(O.div, { id: i.id, ...u, ref: r });
}, "SelectLabel")), xe = "SelectItem", [$t, Ue] = re(xe), We = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, value: u, disabled: i = false, textValue: f, ...a } = e, l = Z(xe, t), c = se(xe, t), v = l.value === u, [w, C] = o.useState(f ?? ""), [P, y] = o.useState(false), T = we((p) => c.itemRefCallback?.(p, u, i)), d = F(r, T), S = je(), x = o.useRef("touch"), h = g(() => {
    i || (l.onValueChange(u), l.onOpenChange(false));
  }, "handleSelect");
  return n.jsx($t, { scope: t, value: u, disabled: i, textId: S, isSelected: v, onItemTextChange: o.useCallback((p) => {
    C((D) => D || (p?.textContent ?? "").trim());
  }, []), children: n.jsx(me.ItemSlot, { scope: t, value: u, disabled: i, textValue: w, children: n.jsx(O.div, { role: "option", "aria-labelledby": S, "data-highlighted": P ? "" : void 0, "aria-selected": v && P, "data-state": v ? "checked" : "unchecked", "aria-disabled": i || void 0, "data-disabled": i ? "" : void 0, tabIndex: i ? void 0 : -1, ...a, ref: d, onFocus: E(a.onFocus, () => y(true)), onBlur: E(a.onBlur, () => y(false)), onClick: E(a.onClick, () => {
    x.current !== "mouse" && h();
  }), onPointerUp: E(a.onPointerUp, () => {
    x.current === "mouse" && h();
  }), onPointerDown: E(a.onPointerDown, (p) => {
    x.current = p.pointerType;
  }), onPointerMove: E(a.onPointerMove, (p) => {
    x.current = p.pointerType, i ? c.onItemLeave?.() : x.current === "mouse" && p.currentTarget.focus({ preventScroll: true });
  }), onPointerLeave: E(a.onPointerLeave, (p) => {
    p.currentTarget === document.activeElement && c.onItemLeave?.();
  }), onKeyDown: E(a.onKeyDown, (p) => {
    i || p.target !== p.currentTarget || c.searchRef?.current !== "" && p.key === " " || (yt.includes(p.key) && h(), p.key === " " && p.preventDefault());
  }) }) }) });
}, "SelectItem")), fe = "SelectItemText", zt = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, className: u, style: i, ...f } = e, a = Z(fe, t), l = se(fe, t), c = Ue(fe, t), v = Tt(fe, t), [w, C] = o.useState(null), P = we((h) => l.itemTextRefCallback?.(h, c.value, c.disabled)), y = F(r, C, c.onItemTextChange, P), T = w?.textContent, d = o.useMemo(() => n.jsx("option", { value: c.value, disabled: c.disabled, children: T }, c.value), [c.disabled, c.value, T]), { onNativeOptionAdd: S, onNativeOptionRemove: x } = v;
  return Y(() => (S(d), () => x(d)), [S, x, d]), n.jsxs(n.Fragment, { children: [n.jsx(O.span, { id: c.textId, ...f, ref: y }), c.isSelected && a.valueNode && !a.valueNodeHasChildren && !ue(a.value) ? Oe.createPortal(f.children, a.valueNode) : null] });
}, "SelectItemText")), Gt = "SelectItemIndicator", qt = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, ...u } = e;
  return Ue(Gt, t).isSelected ? n.jsx(O.span, { "aria-hidden": true, ...u, ref: r }) : null;
}, "SelectItemIndicator")), Ee = "SelectScrollUpButton", Ke = o.forwardRef(g(function(e, r) {
  const t = se(Ee, e.__scopeSelect), u = ye(Ee, e.__scopeSelect), [i, f] = o.useState(false), a = F(r, u.onScrollButtonChange);
  return Y(() => {
    if (t.viewport && t.isPositioned) {
      let l = function() {
        const v = c.scrollTop > 0;
        f(v);
      };
      g(l, "handleScroll");
      const c = t.viewport;
      return l(), c.addEventListener("scroll", l), () => c.removeEventListener("scroll", l);
    }
  }, [t.viewport, t.isPositioned]), i ? n.jsx(ze, { ...e, ref: a, onAutoScroll: () => {
    const { viewport: l, selectedItem: c } = t;
    l && c && (l.scrollTop = l.scrollTop - c.offsetHeight);
  } }) : null;
}, "SelectScrollUpButton")), Ne = "SelectScrollDownButton", $e = o.forwardRef(g(function(e, r) {
  const t = se(Ne, e.__scopeSelect), u = ye(Ne, e.__scopeSelect), [i, f] = o.useState(false), a = F(r, u.onScrollButtonChange);
  return Y(() => {
    if (t.viewport && t.isPositioned) {
      let l = function() {
        const v = c.scrollHeight - c.clientHeight, w = Math.ceil(c.scrollTop) < v;
        f(w);
      };
      g(l, "handleScroll");
      const c = t.viewport;
      return l(), c.addEventListener("scroll", l), () => c.removeEventListener("scroll", l);
    }
  }, [t.viewport, t.isPositioned]), i ? n.jsx(ze, { ...e, ref: a, onAutoScroll: () => {
    const { viewport: l, selectedItem: c } = t;
    l && c && (l.scrollTop = l.scrollTop + c.offsetHeight);
  } }) : null;
}, "SelectScrollDownButton")), ze = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, onAutoScroll: u, ...i } = e, f = se("SelectScrollButton", t), a = o.useRef(null), l = he(t), c = o.useCallback(() => {
    a.current !== null && (window.clearInterval(a.current), a.current = null);
  }, []);
  return o.useEffect(() => () => c(), [c]), Y(() => {
    l().find((w) => w.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
  }, [l]), n.jsx(O.div, { "aria-hidden": true, ...i, ref: r, style: { flexShrink: 0, ...i.style }, onPointerDown: E(i.onPointerDown, () => {
    a.current === null && (a.current = window.setInterval(u, 50));
  }), onPointerMove: E(i.onPointerMove, () => {
    f.onItemLeave?.(), a.current === null && (a.current = window.setInterval(u, 50));
  }), onPointerLeave: E(i.onPointerLeave, () => {
    c();
  }) });
}, "SelectScrollButtonImpl")), Ge = o.forwardRef(g(function(e, r) {
  const { __scopeSelect: t, ...u } = e;
  return n.jsx(O.div, { "aria-hidden": true, ...u, ref: r });
}, "SelectSeparator")), Yt = "SelectBubbleInput", Xt = o.forwardRef(g(function({ __scopeSelect: e, ...r }, t) {
  const u = Z(Yt, e), { value: i, onValueChange: f, required: a, disabled: l, name: c, autoComplete: v, form: w } = u, { nativeOptions: C, nativeSelectKey: P } = u, y = o.useRef(null), T = F(t, y), d = i ?? "", S = ke(d), x = Array.from(C).some((h) => (h.props.value ?? "") === "");
  return o.useEffect(() => {
    const h = y.current;
    if (!h) return;
    const p = window.HTMLSelectElement.prototype, N = Object.getOwnPropertyDescriptor(p, "value").set;
    if (S !== d && N) {
      const J = new Event("change", { bubbles: true });
      N.call(h, d), h.dispatchEvent(J);
    }
  }, [S, d]), n.jsxs(O.select, { "aria-hidden": true, required: a, tabIndex: -1, name: c, autoComplete: v, disabled: l, form: w, onChange: (h) => f(h.target.value), ...r, style: { ...Ae, ...r.style }, ref: T, defaultValue: d, children: [ue(i) && !x ? n.jsx("option", { value: "" }) : null, Array.from(C)] }, P);
}, "SelectBubbleInput"));
function qe(s) {
  return typeof s == "function";
}
g(qe, "isFunction");
function ue(s) {
  return s === "" || s === void 0;
}
g(ue, "shouldShowPlaceholder");
function Ie(s) {
  const e = we(s), r = o.useRef(""), t = o.useRef(0), u = o.useCallback((f) => {
    const a = r.current + f;
    e(a), g(function l(c) {
      r.current = c, window.clearTimeout(t.current), c !== "" && (t.current = window.setTimeout(() => l(""), 1e3));
    }, "updateSearch")(a);
  }, [e]), i = o.useCallback(() => {
    r.current = "", window.clearTimeout(t.current);
  }, []);
  return o.useEffect(() => () => window.clearTimeout(t.current), []), [r, u, i];
}
g(Ie, "useTypeaheadSearch");
function be(s, e, r) {
  const u = e.length > 1 && Array.from(e).every((c) => c === e[0]) ? e[0] : e, i = r ? s.indexOf(r) : -1;
  let f = Ye(s, Math.max(i, 0));
  u.length === 1 && (f = f.filter((c) => c !== r));
  const l = f.find((c) => c.textValue.toLowerCase().startsWith(u.toLowerCase()));
  return l !== r ? l : void 0;
}
g(be, "findNextItem");
function Ye(s, e) {
  return s.map((r, t) => s[(e + t) % s.length]);
}
g(Ye, "wrapArray");
const uo = Rt, po = Nt, Zt = o.forwardRef(({ className: s, children: e, ...r }, t) => n.jsxs(Be, { ref: t, className: X("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-white placeholder:text-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-950 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 dark:border-neutral-800 dark:ring-offset-neutral-950 dark:placeholder:text-neutral-400 dark:focus:ring-neutral-300", s), ...r, children: [e, n.jsx(jt, { asChild: true, children: n.jsx(Me, { className: "h-4 w-4 opacity-50" }) })] }));
Zt.displayName = Be.displayName;
const Xe = o.forwardRef(({ className: s, ...e }, r) => n.jsx(Ke, { ref: r, className: X("flex cursor-default items-center justify-center py-1", s), ...e, children: n.jsx(ut, { className: "h-4 w-4" }) }));
Xe.displayName = Ke.displayName;
const Ze = o.forwardRef(({ className: s, ...e }, r) => n.jsx($e, { ref: r, className: X("flex cursor-default items-center justify-center py-1", s), ...e, children: n.jsx(Me, { className: "h-4 w-4" }) }));
Ze.displayName = $e.displayName;
const Jt = o.forwardRef(({ className: s, style: e, children: r, position: t = "popper", ...u }, i) => n.jsx(kt, { container: it(), children: n.jsxs(Ve, { ref: i, style: { pointerEvents: "auto", ...e }, className: X("relative z-[100002] max-h-96 min-w-[8rem] overflow-hidden rounded-md border border-neutral-200 bg-white text-neutral-950 shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50", t === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", s), position: t, ...u, children: [n.jsx(Xe, {}), n.jsx(Ft, { className: X("p-1", t === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"), children: r }), n.jsx(Ze, {})] }) }));
Jt.displayName = Ve.displayName;
const Qt = o.forwardRef(({ className: s, ...e }, r) => n.jsx(Fe, { ref: r, className: X("px-2 py-1.5 text-sm font-semibold", s), ...e }));
Qt.displayName = Fe.displayName;
const eo = o.forwardRef(({ className: s, children: e, ...r }, t) => n.jsxs(We, { ref: t, className: X("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-neutral-100 focus:text-neutral-900 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 dark:focus:bg-neutral-800 dark:focus:text-neutral-50", s), ...r, children: [n.jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: n.jsx(qt, { children: n.jsx(dt, { className: "h-4 w-4" }) }) }), n.jsx(zt, { children: e })] }));
eo.displayName = We.displayName;
const to = o.forwardRef(({ className: s, ...e }, r) => n.jsx(Ge, { ref: r, className: X("-mx-1 my-1 h-px bg-neutral-100 dark:bg-neutral-800", s), ...e }));
to.displayName = Ge.displayName;
export { co as R, uo as S, Zt as a, po as b, Jt as c, eo as d, to as e, ke as u };
