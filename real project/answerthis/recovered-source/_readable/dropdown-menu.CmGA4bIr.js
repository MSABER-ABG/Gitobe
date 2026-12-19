import { r as ge, dm as he, q as tn, j as a, P as N, dn as re, n as X, v as y, x as w, dl as W, dk as on, dp as rn, dq as an, dr as sn, ds as un, dj as cn, dt as dn, du as ln, dv as pn, w as fn, dw as mn, t as we, y as I, dx as Mn, dy as gn, dz as hn, dA as wn } from "./index.B4KJdnIm.js";
import { r as s } from "./utils.B3KshGJL.js";
import { c as xe, R as ve, A as xn, C as vn } from "./index.Bh2LZS88.js";
var Cn = Object.defineProperty, M = (o, e) => Cn(o, "name", { value: e, configurable: true }), te = ["Enter", " "], bn = ["ArrowDown", "PageUp", "Home"], Ce = ["ArrowUp", "PageDown", "End"], Dn = [...bn, ...Ce], Rn = { ltr: [...te, "ArrowRight"], rtl: [...te, "ArrowLeft"] }, _n = { ltr: ["ArrowLeft"], rtl: ["ArrowRight"] }, H = "Menu", [L, In, Sn] = tn(H), [j, be] = ge(H, [Sn, xe, he]), q = xe(), De = he(), [Re, S] = j(H), [Pn, K] = j(H), yn = M((o) => {
  const { __scopeMenu: e, open: t = false, children: n, dir: r, onOpenChange: u, modal: c = true } = o, p = q(e), [m, i] = s.useState(null), h = s.useRef(false), g = re(u), d = fn(r);
  return s.useEffect(() => {
    const f = M(() => {
      h.current = true, document.addEventListener("pointerdown", x, { capture: true, once: true }), document.addEventListener("pointermove", x, { capture: true, once: true });
    }, "handleKeyDown"), x = M(() => h.current = false, "handlePointer");
    return document.addEventListener("keydown", f, { capture: true }), () => {
      document.removeEventListener("keydown", f, { capture: true }), document.removeEventListener("pointerdown", x, { capture: true }), document.removeEventListener("pointermove", x, { capture: true });
    };
  }, []), s.useEffect(() => {
    if (!t) return;
    const f = M(() => g(false), "handleBlur");
    return window.addEventListener("blur", f), () => window.removeEventListener("blur", f);
  }, [t, g]), a.jsx(ve, { ...p, children: a.jsx(Re, { scope: e, open: t, onOpenChange: g, content: m, onContentChange: i, children: a.jsx(Pn, { scope: e, onClose: s.useCallback(() => g(false), [g]), isUsingKeyboardRef: h, dir: d, modal: c, children: n }) }) });
}, "Menu"), _e = s.forwardRef(M(function(e, t) {
  const { __scopeMenu: n, ...r } = e, u = q(n);
  return a.jsx(xn, { ...u, ...r, ref: t });
}, "MenuAnchor")), Ie = "MenuPortal", [jn, Se] = j(Ie, { forceMount: void 0 }), En = M((o) => {
  const { __scopeMenu: e, forceMount: t, children: n, container: r } = o, u = S(Ie, e);
  return a.jsx(jn, { scope: e, forceMount: t, children: a.jsx(W, { present: t || u.open, children: a.jsx(ln, { asChild: true, container: r, children: n }) }) });
}, "MenuPortal"), R = "MenuContent", [Tn, ae] = j(R), kn = s.forwardRef(M(function(e, t) {
  const n = Se(R, e.__scopeMenu), { forceMount: r = n.forceMount, ...u } = e, c = S(R, e.__scopeMenu), p = K(R, e.__scopeMenu);
  return a.jsx(L.Provider, { scope: e.__scopeMenu, children: a.jsx(W, { present: r || c.open, children: a.jsx(L.Slot, { scope: e.__scopeMenu, children: p.modal ? a.jsx(On, { ...u, ref: t }) : a.jsx(Nn, { ...u, ref: t }) }) }) });
}, "MenuContent")), On = s.forwardRef(M(function(e, t) {
  const n = S(R, e.__scopeMenu), r = s.useRef(null), u = y(t, r);
  return s.useEffect(() => {
    const c = r.current;
    if (c) return pn(c);
  }, []), a.jsx(se, { ...e, ref: u, trapFocus: n.open, disableOutsidePointerEvents: n.open, disableOutsideScroll: true, onFocusOutside: w(e.onFocusOutside, (c) => c.preventDefault(), { checkForDefaultPrevented: false }), onDismiss: () => n.onOpenChange(false) });
}, "MenuRootContentModal")), Nn = s.forwardRef(M(function(e, t) {
  const n = S(R, e.__scopeMenu);
  return a.jsx(se, { ...e, ref: t, trapFocus: false, disableOutsidePointerEvents: false, disableOutsideScroll: false, onDismiss: () => n.onOpenChange(false) });
}, "MenuRootContentNonModal")), An = dn("MenuContent.ScrollLock"), se = s.forwardRef(M(function(e, t) {
  const { __scopeMenu: n, loop: r = false, trapFocus: u, onOpenAutoFocus: c, onCloseAutoFocus: p, disableOutsidePointerEvents: m, onEntryFocus: i, onEscapeKeyDown: h, onPointerDownOutside: g, onFocusOutside: d, onInteractOutside: f, onDismiss: x, disableOutsideScroll: v, ..._ } = e, $ = S(R, n), E = K(R, n), U = q(n), He = De(n), de = In(n), [qe, le] = s.useState(null), V = s.useRef(null), Ze = y(t, V, $.onContentChange), B = s.useRef(0), z = s.useRef(""), Je = s.useRef(0), J = s.useRef(null), pe = s.useRef("right"), Q = s.useRef(0), Qe = v ? an : s.Fragment, en = v ? { as: An, allowPinchZoom: true } : void 0, nn = M((l) => {
    const k = z.current + l, P = de().filter((D) => !D.disabled), A = document.activeElement, ee = P.find((D) => D.ref.current === A)?.textValue, ne = P.map((D) => D.textValue), fe = Ae(ne, k, ee), G = P.find((D) => D.textValue === fe)?.ref.current;
    M(function D(me) {
      z.current = me, window.clearTimeout(B.current), me !== "" && (B.current = window.setTimeout(() => D(""), 1e3));
    }, "updateSearch")(k), G && setTimeout(() => G.focus());
  }, "handleTypeaheadSearch");
  s.useEffect(() => () => window.clearTimeout(B.current), []), rn();
  const T = s.useCallback((l) => pe.current === J.current?.side && Le(l, J.current?.area), []);
  return a.jsx(Tn, { scope: n, searchRef: z, onItemEnter: s.useCallback((l) => {
    T(l) && l.preventDefault();
  }, [T]), onItemLeave: s.useCallback((l) => {
    T(l) || (V.current?.focus(), le(null));
  }, [T]), onTriggerLeave: s.useCallback((l) => {
    T(l) && l.preventDefault();
  }, [T]), pointerGraceTimerRef: Je, onPointerGraceIntentChange: s.useCallback((l) => {
    J.current = l;
  }, []), children: a.jsx(Qe, { ...en, children: a.jsx(sn, { asChild: true, trapped: u, onMountAutoFocus: w(c, (l) => {
    l.preventDefault(), V.current?.focus({ preventScroll: true });
  }), onUnmountAutoFocus: p, children: a.jsx(un, { asChild: true, disableOutsidePointerEvents: m, onEscapeKeyDown: h, onPointerDownOutside: g, onFocusOutside: d, onInteractOutside: f, onDismiss: x, children: a.jsx(cn, { asChild: true, ...He, dir: E.dir, orientation: "vertical", loop: r, currentTabStopId: qe, onCurrentTabStopIdChange: le, onEntryFocus: w(i, (l) => {
    E.isUsingKeyboardRef.current || l.preventDefault();
  }), preventScrollOnEntryFocus: true, children: a.jsx(vn, { role: "menu", "aria-orientation": "vertical", "data-state": ce($.open), "data-radix-menu-content": "", dir: E.dir, ...U, ..._, ref: Ze, style: { outline: "none", ..._.style }, onKeyDown: w(_.onKeyDown, (l) => {
    const P = l.target.closest("[data-radix-menu-content]") === l.currentTarget, A = l.ctrlKey || l.altKey || l.metaKey, ee = l.key.length === 1;
    P && (l.key === "Tab" && l.preventDefault(), !A && ee && nn(l.key));
    const ne = V.current;
    if (l.target !== ne || !Dn.includes(l.key)) return;
    l.preventDefault();
    const G = de().filter((D) => !D.disabled).map((D) => D.ref.current);
    Ce.includes(l.key) && G.reverse(), Oe(G);
  }), onBlur: w(e.onBlur, (l) => {
    l.currentTarget.contains(l.target) || (window.clearTimeout(B.current), z.current = "");
  }), onPointerMove: w(e.onPointerMove, O((l) => {
    const k = l.target, P = Q.current !== l.clientX;
    if (l.currentTarget.contains(k) && P) {
      const A = l.clientX > Q.current ? "right" : "left";
      pe.current = A, Q.current = l.clientX;
    }
  })) }) }) }) }) }) });
}, "MenuContentImpl")), Pe = s.forwardRef(M(function(e, t) {
  const { __scopeMenu: n, ...r } = e;
  return a.jsx(N.div, { role: "group", ...r, ref: t });
}, "MenuGroup")), Gn = s.forwardRef(M(function(e, t) {
  const { __scopeMenu: n, ...r } = e;
  return a.jsx(N.div, { ...r, ref: t });
}, "MenuLabel")), oe = "MenuItem", Me = "menu.itemSelect", ue = s.forwardRef(M(function(e, t) {
  const { disabled: n = false, onSelect: r, ...u } = e, c = s.useRef(null), p = K(oe, e.__scopeMenu), m = ae(oe, e.__scopeMenu), i = y(t, c), h = s.useRef(false), g = M(() => {
    const d = c.current;
    if (!n && d) {
      const f = new CustomEvent(Me, { bubbles: true, cancelable: true });
      d.addEventListener(Me, (x) => r?.(x), { once: true }), mn(d, f), f.defaultPrevented ? h.current = false : p.onClose();
    }
  }, "handleSelect");
  return a.jsx(ye, { ...u, ref: i, disabled: n, onClick: w(e.onClick, g), onPointerDown: (d) => {
    e.onPointerDown?.(d), h.current = true;
  }, onPointerUp: w(e.onPointerUp, (d) => {
    h.current || d.currentTarget?.click();
  }), onKeyDown: w(e.onKeyDown, (d) => {
    n || d.target !== d.currentTarget || m.searchRef.current !== "" && d.key === " " || te.includes(d.key) && (d.currentTarget.click(), d.preventDefault());
  }) });
}, "MenuItem")), ye = s.forwardRef(M(function(e, t) {
  const { __scopeMenu: n, disabled: r = false, textValue: u, ...c } = e, p = ae(oe, n), m = De(n), i = s.useRef(null), h = y(t, i), [g, d] = s.useState(false), [f, x] = s.useState("");
  return s.useEffect(() => {
    const v = i.current;
    v && x((v.textContent ?? "").trim());
  }, [c.children]), a.jsx(L.ItemSlot, { scope: n, disabled: r, textValue: u ?? f, children: a.jsx(on, { asChild: true, ...m, focusable: !r, children: a.jsx(N.div, { role: "menuitem", "data-highlighted": g ? "" : void 0, "aria-disabled": r || void 0, "data-disabled": r ? "" : void 0, ...c, ref: h, onPointerMove: w(e.onPointerMove, O((v) => {
    r ? p.onItemLeave(v) : (p.onItemEnter(v), v.defaultPrevented || v.currentTarget.focus({ preventScroll: true }));
  })), onPointerLeave: w(e.onPointerLeave, O((v) => p.onItemLeave(v))), onFocus: w(e.onFocus, () => d(true)), onBlur: w(e.onBlur, () => d(false)) }) }) });
}, "MenuItemImpl")), Ln = s.forwardRef(M(function(e, t) {
  const { checked: n = false, onCheckedChange: r, ...u } = e;
  return a.jsx(Ee, { scope: e.__scopeMenu, checked: n, children: a.jsx(ue, { role: "menuitemcheckbox", "aria-checked": F(n) ? "mixed" : n, ...u, ref: t, "data-state": Z(n), onSelect: w(u.onSelect, () => r?.(F(n) ? true : !n), { checkForDefaultPrevented: false }) }) });
}, "MenuCheckboxItem")), Fn = "MenuRadioGroup", [Kn, $n] = j(Fn, { value: void 0, onValueChange: M(() => {
}, "onValueChange") }), Un = s.forwardRef(M(function(e, t) {
  const { value: n, onValueChange: r, ...u } = e, c = re(r);
  return a.jsx(Kn, { scope: e.__scopeMenu, value: n, onValueChange: c, children: a.jsx(Pe, { ...u, ref: t }) });
}, "MenuRadioGroup")), Vn = "MenuRadioItem", Bn = s.forwardRef(M(function(e, t) {
  const { value: n, ...r } = e, u = $n(Vn, e.__scopeMenu), c = n === u.value;
  return a.jsx(Ee, { scope: e.__scopeMenu, checked: c, children: a.jsx(ue, { role: "menuitemradio", "aria-checked": c, ...r, ref: t, "data-state": Z(c), onSelect: w(r.onSelect, () => u.onValueChange?.(n), { checkForDefaultPrevented: false }) }) });
}, "MenuRadioItem")), je = "MenuItemIndicator", [Ee, zn] = j(je, { checked: false }), Yn = s.forwardRef(M(function(e, t) {
  const { __scopeMenu: n, forceMount: r, ...u } = e, c = zn(je, n);
  return a.jsx(W, { present: r || F(c.checked) || c.checked === true, children: a.jsx(N.span, { ...u, ref: t, "data-state": Z(c.checked) }) });
}, "MenuItemIndicator")), Xn = s.forwardRef(M(function(e, t) {
  const { __scopeMenu: n, ...r } = e;
  return a.jsx(N.div, { role: "separator", "aria-orientation": "horizontal", ...r, ref: t });
}, "MenuSeparator")), Te = "MenuSub", [Wn, ke] = j(Te), Hn = M((o) => {
  const { __scopeMenu: e, children: t, open: n = false, onOpenChange: r } = o, u = S(Te, e), c = q(e), [p, m] = s.useState(null), [i, h] = s.useState(null), g = re(r);
  return s.useEffect(() => (u.open === false && g(false), () => g(false)), [u.open, g]), a.jsx(ve, { ...c, children: a.jsx(Re, { scope: e, open: n, onOpenChange: g, content: i, onContentChange: h, children: a.jsx(Wn, { scope: e, contentId: X(), triggerId: X(), trigger: p, onTriggerChange: m, children: t }) }) });
}, "MenuSub"), Y = "MenuSubTrigger", qn = s.forwardRef(M(function(e, t) {
  const n = S(Y, e.__scopeMenu), r = K(Y, e.__scopeMenu), u = ke(Y, e.__scopeMenu), c = ae(Y, e.__scopeMenu), p = s.useRef(null), { pointerGraceTimerRef: m, onPointerGraceIntentChange: i } = c, h = { __scopeMenu: e.__scopeMenu }, g = s.useCallback(() => {
    p.current && window.clearTimeout(p.current), p.current = null;
  }, []);
  s.useEffect(() => g, [g]), s.useEffect(() => {
    const f = m.current;
    return () => {
      window.clearTimeout(f), i(null);
    };
  }, [m, i]);
  const d = y(t, u.onTriggerChange);
  return a.jsx(_e, { asChild: true, ...h, children: a.jsx(ye, { id: u.triggerId, "aria-haspopup": "menu", "aria-expanded": n.open, "aria-controls": n.open ? u.contentId : void 0, "data-state": ce(n.open), ...e, ref: d, onClick: (f) => {
    e.onClick?.(f), !(e.disabled || f.defaultPrevented) && (f.currentTarget.focus(), n.open || n.onOpenChange(true));
  }, onPointerMove: w(e.onPointerMove, O((f) => {
    c.onItemEnter(f), !f.defaultPrevented && !e.disabled && !n.open && !p.current && (c.onPointerGraceIntentChange(null), p.current = window.setTimeout(() => {
      n.onOpenChange(true), g();
    }, 100));
  })), onPointerLeave: w(e.onPointerLeave, O((f) => {
    g();
    const x = n.content?.getBoundingClientRect();
    if (x) {
      const v = n.content?.dataset.side, _ = v === "right", $ = _ ? -5 : 5, E = x[_ ? "left" : "right"], U = x[_ ? "right" : "left"];
      c.onPointerGraceIntentChange({ area: [{ x: f.clientX + $, y: f.clientY }, { x: E, y: x.top }, { x: U, y: x.top }, { x: U, y: x.bottom }, { x: E, y: x.bottom }], side: v }), window.clearTimeout(m.current), m.current = window.setTimeout(() => c.onPointerGraceIntentChange(null), 300);
    } else {
      if (c.onTriggerLeave(f), f.defaultPrevented) return;
      c.onPointerGraceIntentChange(null);
    }
  })), onKeyDown: w(e.onKeyDown, (f) => {
    e.disabled || f.target !== f.currentTarget || c.searchRef.current !== "" && f.key === " " || Rn[r.dir].includes(f.key) && (n.onOpenChange(true), n.content?.focus(), f.preventDefault());
  }) }) });
}, "MenuSubTrigger")), Zn = "MenuSubContent", Jn = s.forwardRef(M(function(e, t) {
  const n = Se(R, e.__scopeMenu), { forceMount: r = n.forceMount, align: u = "start", ...c } = e, p = S(R, e.__scopeMenu), m = K(R, e.__scopeMenu), i = ke(Zn, e.__scopeMenu), h = s.useRef(null), g = y(t, h);
  return a.jsx(L.Provider, { scope: e.__scopeMenu, children: a.jsx(W, { present: r || p.open, children: a.jsx(L.Slot, { scope: e.__scopeMenu, children: a.jsx(se, { id: i.contentId, "aria-labelledby": i.triggerId, ...c, ref: g, align: u, side: m.dir === "rtl" ? "left" : "right", disableOutsidePointerEvents: false, disableOutsideScroll: false, trapFocus: false, onOpenAutoFocus: (d) => {
    m.isUsingKeyboardRef.current && h.current?.focus(), d.preventDefault();
  }, onCloseAutoFocus: (d) => d.preventDefault(), onFocusOutside: w(e.onFocusOutside, (d) => {
    d.target !== i.trigger && p.onOpenChange(false);
  }), onEscapeKeyDown: w(e.onEscapeKeyDown, (d) => {
    m.onClose(), d.preventDefault();
  }), onKeyDown: w(e.onKeyDown, (d) => {
    const f = d.currentTarget.contains(d.target), x = _n[m.dir].includes(d.key);
    f && x && (p.onOpenChange(false), i.trigger?.focus(), d.preventDefault());
  }) }) }) }) });
}, "MenuSubContent"));
function ce(o) {
  return o ? "open" : "closed";
}
M(ce, "getOpenState");
function F(o) {
  return o === "indeterminate";
}
M(F, "isIndeterminate");
function Z(o) {
  return F(o) ? "indeterminate" : o ? "checked" : "unchecked";
}
M(Z, "getCheckedState");
function Oe(o) {
  const e = document.activeElement;
  for (const t of o) if (t === e || (t.focus(), document.activeElement !== e)) return;
}
M(Oe, "focusFirst");
function Ne(o, e) {
  return o.map((t, n) => o[(e + n) % o.length]);
}
M(Ne, "wrapArray");
function Ae(o, e, t) {
  const r = e.length > 1 && Array.from(e).every((i) => i === e[0]) ? e[0] : e, u = t ? o.indexOf(t) : -1;
  let c = Ne(o, Math.max(u, 0));
  r.length === 1 && (c = c.filter((i) => i !== t));
  const m = c.find((i) => i.toLowerCase().startsWith(r.toLowerCase()));
  return m !== t ? m : void 0;
}
M(Ae, "getNextMatch");
function Ge(o, e) {
  const { x: t, y: n } = o;
  let r = false;
  for (let u = 0, c = e.length - 1; u < e.length; c = u++) {
    const p = e[u], m = e[c], i = p.x, h = p.y, g = m.x, d = m.y;
    h > n != d > n && t < (g - i) * (n - h) / (d - h) + i && (r = !r);
  }
  return r;
}
M(Ge, "isPointInPolygon");
function Le(o, e) {
  if (!e) return false;
  const t = { x: o.clientX, y: o.clientY };
  return Ge(t, e);
}
M(Le, "isPointerInGraceArea");
function O(o) {
  return (e) => e.pointerType === "mouse" ? o(e) : void 0;
}
M(O, "whenMouse");
var Qn = yn, et = _e, nt = En, tt = kn, ot = Pe, rt = Gn, at = ue, st = Ln, ut = Un, ct = Bn, it = Yn, dt = Xn, lt = Hn, pt = qn, ft = Jn, mt = Object.defineProperty, C = (o, e) => mt(o, "name", { value: e, configurable: true }), ie = "DropdownMenu", [Mt, Qt] = ge(ie, [be]), b = be(), [gt, Fe] = Mt(ie), ht = C((o) => {
  const { __scopeDropdownMenu: e, children: t, dir: n, open: r, defaultOpen: u, onOpenChange: c, modal: p = true } = o, m = b(e), i = s.useRef(null), [h, g] = we({ prop: r, defaultProp: u ?? false, onChange: c, caller: ie });
  return a.jsx(gt, { scope: e, triggerId: X(), triggerRef: i, contentId: X(), open: h, onOpenChange: g, onOpenToggle: s.useCallback(() => g((d) => !d), [g]), modal: p, children: a.jsx(Qn, { ...m, open: h, onOpenChange: g, dir: n, modal: p, children: t }) });
}, "DropdownMenu"), wt = "DropdownMenuTrigger", xt = s.forwardRef(C(function(e, t) {
  const { __scopeDropdownMenu: n, disabled: r = false, ...u } = e, c = Fe(wt, n), p = b(n), m = y(t, c.triggerRef);
  return a.jsx(et, { asChild: true, ...p, children: a.jsx(N.button, { type: "button", id: c.triggerId, "aria-haspopup": "menu", "aria-expanded": c.open, "aria-controls": c.open ? c.contentId : void 0, "data-state": c.open ? "open" : "closed", "data-disabled": r ? "" : void 0, disabled: r, ...u, ref: m, onPointerDown: w(e.onPointerDown, (i) => {
    !r && i.button === 0 && i.ctrlKey === false && (c.onOpenToggle(), c.open || i.preventDefault());
  }), onKeyDown: w(e.onKeyDown, (i) => {
    r || (["Enter", " "].includes(i.key) && c.onOpenToggle(), i.key === "ArrowDown" && c.onOpenChange(true), ["Enter", " ", "ArrowDown"].includes(i.key) && i.preventDefault());
  }) }) });
}, "DropdownMenuTrigger")), vt = C((o) => {
  const { __scopeDropdownMenu: e, ...t } = o, n = b(e);
  return a.jsx(nt, { ...n, ...t });
}, "DropdownMenuPortal"), Ct = "DropdownMenuContent", bt = s.forwardRef(C(function(e, t) {
  const { __scopeDropdownMenu: n, ...r } = e, u = Fe(Ct, n), c = b(n), p = s.useRef(false);
  return a.jsx(tt, { id: u.contentId, "aria-labelledby": u.triggerId, ...c, ...r, ref: t, onCloseAutoFocus: w(e.onCloseAutoFocus, (m) => {
    p.current || u.triggerRef.current?.focus(), p.current = false, m.preventDefault();
  }), onInteractOutside: w(e.onInteractOutside, (m) => {
    const i = m.detail.originalEvent, h = i.button === 0 && i.ctrlKey === true, g = i.button === 2 || h;
    (!u.modal || g) && (p.current = true);
  }), style: { ...e.style, "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)", "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)", "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)", "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)" } });
}, "DropdownMenuContent")), Dt = s.forwardRef(C(function(e, t) {
  const { __scopeDropdownMenu: n, ...r } = e, u = b(n);
  return a.jsx(ot, { ...u, ...r, ref: t });
}, "DropdownMenuGroup")), Rt = s.forwardRef(C(function(e, t) {
  const { __scopeDropdownMenu: n, ...r } = e, u = b(n);
  return a.jsx(rt, { ...u, ...r, ref: t });
}, "DropdownMenuLabel")), _t = s.forwardRef(C(function(e, t) {
  const { __scopeDropdownMenu: n, ...r } = e, u = b(n);
  return a.jsx(at, { ...u, ...r, ref: t });
}, "DropdownMenuItem")), It = s.forwardRef(C(function(e, t) {
  const { __scopeDropdownMenu: n, ...r } = e, u = b(n);
  return a.jsx(st, { ...u, ...r, ref: t });
}, "DropdownMenuCheckboxItem")), St = s.forwardRef(C(function(e, t) {
  const { __scopeDropdownMenu: n, ...r } = e, u = b(n);
  return a.jsx(ut, { ...u, ...r, ref: t });
}, "DropdownMenuRadioGroup")), Pt = s.forwardRef(C(function(e, t) {
  const { __scopeDropdownMenu: n, ...r } = e, u = b(n);
  return a.jsx(ct, { ...u, ...r, ref: t });
}, "DropdownMenuRadioItem")), yt = s.forwardRef(C(function(e, t) {
  const { __scopeDropdownMenu: n, ...r } = e, u = b(n);
  return a.jsx(it, { ...u, ...r, ref: t });
}, "DropdownMenuItemIndicator")), jt = s.forwardRef(C(function(e, t) {
  const { __scopeDropdownMenu: n, ...r } = e, u = b(n);
  return a.jsx(dt, { ...u, ...r, ref: t });
}, "DropdownMenuSeparator")), Et = C((o) => {
  const { __scopeDropdownMenu: e, children: t, open: n, onOpenChange: r, defaultOpen: u } = o, c = b(e), [p, m] = we({ prop: n, defaultProp: u ?? false, onChange: r, caller: "DropdownMenuSub" });
  return a.jsx(lt, { ...c, open: p, onOpenChange: m, children: t });
}, "DropdownMenuSub"), Tt = s.forwardRef(C(function(e, t) {
  const { __scopeDropdownMenu: n, ...r } = e, u = b(n);
  return a.jsx(pt, { ...u, ...r, ref: t });
}, "DropdownMenuSubTrigger")), kt = s.forwardRef(C(function(e, t) {
  const { __scopeDropdownMenu: n, ...r } = e, u = b(n);
  return a.jsx(ft, { ...u, ...r, ref: t, style: { ...e.style, "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)", "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)", "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)", "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)" } });
}, "DropdownMenuSubContent")), Ot = ht, Nt = xt, At = vt, Ke = bt, Gt = Dt, $e = Rt, Ue = _t, Ve = It, Lt = St, Be = Pt, ze = yt, Ye = jt, Ft = Et, Xe = Tt, We = kt;
function Kt(o) {
  if (o) return (e) => {
    !e || typeof e.preventDefault != "function" || o(e);
  };
}
const eo = Ot, no = Nt, to = Gt, $t = (o) => a.jsx(At, { container: Mn(), ...o }), oo = Ft, ro = Lt, Ut = s.forwardRef(({ className: o, inset: e, children: t, ...n }, r) => a.jsxs(Xe, { ref: r, className: I("flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-neutral-100 data-[state=open]:bg-neutral-100 dark:focus:bg-neutral-800 dark:data-[state=open]:bg-neutral-800", e && "pl-8", o), ...n, children: [t, a.jsx(gn, { className: "ml-auto h-4 w-4" })] }));
Ut.displayName = Xe.displayName;
const Vt = s.forwardRef(({ className: o, style: e, ...t }, n) => a.jsx(We, { ref: n, style: { pointerEvents: "auto", ...e }, className: I("z-50 min-w-[8rem] overflow-hidden rounded-md border border-neutral-200 bg-white p-1 text-neutral-950 shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50", o), ...t }));
Vt.displayName = We.displayName;
const Bt = s.forwardRef(({ className: o, style: e, sideOffset: t = 4, ...n }, r) => a.jsx($t, { children: a.jsx(Ke, { ref: r, sideOffset: t, style: { pointerEvents: "auto", ...e }, className: I("z-50 min-w-[8rem] overflow-hidden rounded-md border border-neutral-200 bg-white p-1 text-neutral-950 shadow-md dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", o), ...n }) }));
Bt.displayName = Ke.displayName;
const zt = s.forwardRef(({ className: o, inset: e, onSelect: t, ...n }, r) => a.jsx(Ue, { ref: r, className: I("relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-neutral-100 focus:text-neutral-900 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 dark:focus:bg-neutral-800 dark:focus:text-neutral-50", e && "pl-8", o), onSelect: Kt(t), ...n }));
zt.displayName = Ue.displayName;
const Yt = s.forwardRef(({ className: o, children: e, checked: t, ...n }, r) => a.jsxs(Ve, { ref: r, className: I("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-neutral-100 focus:text-neutral-900 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 dark:focus:bg-neutral-800 dark:focus:text-neutral-50", o), checked: t, ...n, children: [a.jsx("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: a.jsx(ze, { children: a.jsx(wn, { className: "h-4 w-4" }) }) }), e] }));
Yt.displayName = Ve.displayName;
const Xt = s.forwardRef(({ className: o, children: e, ...t }, n) => a.jsxs(Be, { ref: n, className: I("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-neutral-100 focus:text-neutral-900 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 dark:focus:bg-neutral-800 dark:focus:text-neutral-50", o), ...t, children: [a.jsx("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: a.jsx(ze, { children: a.jsx(hn, { className: "h-4 w-4 fill-current" }) }) }), e] }));
Xt.displayName = Be.displayName;
const Wt = s.forwardRef(({ className: o, inset: e, ...t }, n) => a.jsx($e, { ref: n, className: I("px-2 py-1.5 text-sm font-semibold", e && "pl-8", o), ...t }));
Wt.displayName = $e.displayName;
const Ht = s.forwardRef(({ className: o, ...e }, t) => a.jsx(Ye, { ref: t, className: I("-mx-1 my-1 h-px bg-neutral-100 dark:bg-neutral-800", o), ...e }));
Ht.displayName = Ye.displayName;
export { eo as D, no as a, Bt as b, zt as c, Ht as d, Wt as e, Yt as f, to as g, ro as h, Xt as i, oo as j, Ut as k, Vt as l, Kt as m, $t as n };
