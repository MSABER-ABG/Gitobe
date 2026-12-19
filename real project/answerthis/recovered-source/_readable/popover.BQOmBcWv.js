import { j as s, dl as O, du as T, v as w, dv as D, dq as I, x as m, r as N, dt as k, dp as y, dr as $, ds as z, t as G, n as H, P as L, y as K, dx as q } from "./index.B4KJdnIm.js";
import { r as i } from "./utils.B3KshGJL.js";
import { c as _, C as U, A as b, a as V, R as Z } from "./index.Bh2LZS88.js";
var B = Object.defineProperty, d = (p, e) => B(p, "name", { value: e, configurable: true }), R = "Popover", [j, Ce] = N(R, [_]), C = _(), [J, l] = j(R), Q = d((p) => {
  const { __scopePopover: e, children: a, open: r, defaultOpen: n, onOpenChange: o, modal: t = false } = p, c = C(e), u = i.useRef(null), [P, v] = i.useState(false), [x, f] = G({ prop: r, defaultProp: n ?? false, onChange: o, caller: R });
  return s.jsx(Z, { ...c, children: s.jsx(J, { scope: e, contentId: H(), triggerRef: u, open: x, onOpenChange: f, onOpenToggle: i.useCallback(() => f((g) => !g), [f]), hasCustomAnchor: P, onCustomAnchorAdd: i.useCallback(() => v(true), []), onCustomAnchorRemove: i.useCallback(() => v(false), []), modal: t, children: a }) });
}, "Popover"), W = "PopoverAnchor", X = i.forwardRef(d(function(e, a) {
  const { __scopePopover: r, ...n } = e, o = l(W, r), t = C(r), { onCustomAnchorAdd: c, onCustomAnchorRemove: u } = o;
  return i.useEffect(() => (c(), () => u()), [c, u]), s.jsx(b, { ...t, ...n, ref: a });
}, "PopoverAnchor")), Y = "PopoverTrigger", ee = i.forwardRef(d(function(e, a) {
  const { __scopePopover: r, ...n } = e, o = l(Y, r), t = C(r), c = w(a, o.triggerRef), u = s.jsx(L.button, { type: "button", "aria-haspopup": "dialog", "aria-expanded": o.open, "aria-controls": o.open ? o.contentId : void 0, "data-state": A(o.open), ...n, ref: c, onClick: m(e.onClick, o.onOpenToggle) });
  return o.hasCustomAnchor ? u : s.jsx(b, { asChild: true, ...t, children: u });
}, "PopoverTrigger")), E = "PopoverPortal", [oe, te] = j(E, { forceMount: void 0 }), re = d((p) => {
  const { __scopePopover: e, forceMount: a, children: r, container: n } = p, o = l(E, e);
  return s.jsx(oe, { scope: e, forceMount: a, children: s.jsx(O, { present: a || o.open, children: s.jsx(T, { asChild: true, container: n, children: r }) }) });
}, "PopoverPortal"), h = "PopoverContent", ne = i.forwardRef(d(function(e, a) {
  const r = te(h, e.__scopePopover), { forceMount: n = r.forceMount, ...o } = e, t = l(h, e.__scopePopover);
  return s.jsx(O, { present: n || t.open, children: t.modal ? s.jsx(se, { ...o, ref: a }) : s.jsx(ce, { ...o, ref: a }) });
}, "PopoverContent")), ae = k("PopoverContent.RemoveScroll"), se = i.forwardRef(d(function(e, a) {
  const r = l(h, e.__scopePopover), n = i.useRef(null), o = w(a, n), t = i.useRef(false);
  return i.useEffect(() => {
    const c = n.current;
    if (c) return D(c);
  }, []), s.jsx(I, { as: ae, allowPinchZoom: true, children: s.jsx(F, { ...e, ref: o, trapFocus: r.open, disableOutsidePointerEvents: true, onCloseAutoFocus: m(e.onCloseAutoFocus, (c) => {
    c.preventDefault(), t.current || r.triggerRef.current?.focus();
  }), onPointerDownOutside: m(e.onPointerDownOutside, (c) => {
    const u = c.detail.originalEvent, P = u.button === 0 && u.ctrlKey === true, v = u.button === 2 || P;
    t.current = v;
  }, { checkForDefaultPrevented: false }), onFocusOutside: m(e.onFocusOutside, (c) => c.preventDefault(), { checkForDefaultPrevented: false }) }) });
}, "PopoverContentModal")), ce = i.forwardRef(d(function(e, a) {
  const r = l(h, e.__scopePopover), n = i.useRef(false), o = i.useRef(false);
  return s.jsx(F, { ...e, ref: a, trapFocus: false, disableOutsidePointerEvents: false, onCloseAutoFocus: (t) => {
    e.onCloseAutoFocus?.(t), t.defaultPrevented || (n.current || r.triggerRef.current?.focus(), t.preventDefault()), n.current = false, o.current = false;
  }, onInteractOutside: (t) => {
    e.onInteractOutside?.(t), t.defaultPrevented || (n.current = true, t.detail.originalEvent.type === "pointerdown" && (o.current = true));
    const c = t.target;
    r.triggerRef.current?.contains(c) && t.preventDefault(), t.detail.originalEvent.type === "focusin" && o.current && t.preventDefault();
  } });
}, "PopoverContentNonModal")), F = i.forwardRef(d(function(e, a) {
  const { __scopePopover: r, trapFocus: n, onOpenAutoFocus: o, onCloseAutoFocus: t, disableOutsidePointerEvents: c, onEscapeKeyDown: u, onPointerDownOutside: P, onFocusOutside: v, onInteractOutside: x, ...f } = e, g = l(h, r), M = C(r);
  return y(), s.jsx($, { asChild: true, loop: true, trapped: n, onMountAutoFocus: o, onUnmountAutoFocus: t, children: s.jsx(z, { asChild: true, disableOutsidePointerEvents: c, onInteractOutside: x, onEscapeKeyDown: u, onPointerDownOutside: P, onFocusOutside: v, onDismiss: () => g.onOpenChange(false), deferPointerDownOutside: true, children: s.jsx(U, { "data-state": A(g.open), role: "dialog", id: g.contentId, ...M, ...f, ref: a, style: { ...f.style, "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-popover-content-available-width": "var(--radix-popper-available-width)", "--radix-popover-content-available-height": "var(--radix-popper-available-height)", "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)", "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)" } }) }) });
}, "PopoverContentImpl")), ie = i.forwardRef(d(function(e, a) {
  const { __scopePopover: r, ...n } = e, o = C(r);
  return s.jsx(V, { ...o, ...n, ref: a });
}, "PopoverArrow"));
function A(p) {
  return p ? "open" : "closed";
}
d(A, "getState");
var pe = Q, ue = X, de = ee, le = re, S = ne, ve = ie;
const me = pe, xe = de, Re = ue, Ae = ve, fe = i.forwardRef(({ className: p, style: e, align: a = "center", sideOffset: r = 4, ...n }, o) => s.jsx(le, { container: q(), children: s.jsx(S, { ref: o, align: a, sideOffset: r, style: { pointerEvents: "auto", ...e }, className: K("z-50 w-72 rounded-md border border-neutral-200 bg-white p-4 text-neutral-950 shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 motion-reduce:animate-none dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50", p), ...n }) }));
fe.displayName = S.displayName;
export { S as C, me as P, pe as R, de as T, xe as a, fe as b, Re as c, Ae as d, le as e };
