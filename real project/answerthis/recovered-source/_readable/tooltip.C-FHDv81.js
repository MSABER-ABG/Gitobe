import { j as h, dl as N, dE as Q, ds as W, v as G, r as Z, fd as ee, n as te, t as oe, P as re, x as E, du as ne, y as se } from "./index.B4KJdnIm.js";
import { r as s } from "./utils.B3KshGJL.js";
import { C as ae, c as F, R as ie, A as le } from "./index.Bh2LZS88.js";
import { R as ce } from "./select.DdhLulEy.js";
var ue = Object.defineProperty, v = (r, e) => ue(r, "name", { value: e, configurable: true }), [j, je] = Z("Tooltip", [F]), I = F(), de = "TooltipProvider", pe = 700, k = "tooltip.open", [fe, A] = j(de), ve = v((r) => {
  const { __scopeTooltip: e, delayDuration: t = pe, skipDelayDuration: o = 300, disableHoverableContent: a = false, children: n } = r, i = s.useRef(true), f = s.useRef(false), c = s.useRef(0);
  return s.useEffect(() => {
    const u = c.current;
    return () => window.clearTimeout(u);
  }, []), h.jsx(fe, { scope: e, isOpenDelayedRef: i, delayDuration: t, onOpen: s.useCallback(() => {
    o <= 0 || (window.clearTimeout(c.current), i.current = false);
  }, [o]), onClose: s.useCallback(() => {
    o <= 0 || (window.clearTimeout(c.current), c.current = window.setTimeout(() => i.current = true, o));
  }, [o]), isPointerInTransitRef: f, onPointerInTransitChange: s.useCallback((u) => {
    f.current = u;
  }, []), disableHoverableContent: a, children: n });
}, "TooltipProvider"), D = "Tooltip", [Te, _] = j(D), he = v((r) => {
  const { __scopeTooltip: e, children: t, open: o, defaultOpen: a, onOpenChange: n, disableHoverableContent: i, delayDuration: f } = r, c = A(D, r.__scopeTooltip), u = I(e), [d, T] = s.useState(null), [p, g] = s.useState(void 0), C = te(), l = s.useRef(0), x = i ?? c.disableHoverableContent, m = f ?? c.delayDuration, b = s.useRef(false), [P, y] = oe({ prop: o, defaultProp: a ?? false, onChange: v((M) => {
    M ? (c.onOpen(), document.dispatchEvent(new CustomEvent(k))) : c.onClose(), n?.(M);
  }, "onChange"), caller: D }), L = s.useMemo(() => P ? b.current ? "delayed-open" : "instant-open" : "closed", [P]), w = s.useCallback(() => {
    window.clearTimeout(l.current), l.current = 0, b.current = false, y(true);
  }, [y]), O = s.useCallback(() => {
    window.clearTimeout(l.current), l.current = 0, y(false);
  }, [y]), S = s.useCallback(() => {
    window.clearTimeout(l.current), l.current = window.setTimeout(() => {
      b.current = true, y(true), l.current = 0;
    }, m);
  }, [m, y]);
  s.useEffect(() => () => {
    l.current && (window.clearTimeout(l.current), l.current = 0);
  }, []);
  const J = p ?? C;
  return h.jsx(ie, { ...u, children: h.jsx(Te, { scope: e, contentId: J, setContentId: g, open: P, stateAttribute: L, trigger: d, onTriggerChange: T, onTriggerEnter: s.useCallback(() => {
    c.isOpenDelayedRef.current ? S() : w();
  }, [c.isOpenDelayedRef, S, w]), onTriggerLeave: s.useCallback(() => {
    x ? O() : (window.clearTimeout(l.current), l.current = 0);
  }, [O, x]), onOpen: w, onClose: O, disableHoverableContent: x, children: t }) });
}, "Tooltip"), H = "TooltipTrigger", ge = s.forwardRef(v(function(e, t) {
  const { __scopeTooltip: o, ...a } = e, n = _(H, o), i = A(H, o), f = I(o), c = s.useRef(null), u = G(t, c, n.onTriggerChange), d = s.useRef(false), T = s.useRef(false), p = s.useCallback(() => d.current = false, []);
  return s.useEffect(() => () => document.removeEventListener("pointerup", p), [p]), h.jsx(le, { asChild: true, ...f, children: h.jsx(re.button, { "aria-describedby": n.open ? n.contentId : void 0, "data-state": n.stateAttribute, ...a, ref: u, onPointerMove: E(e.onPointerMove, (g) => {
    g.pointerType !== "touch" && !T.current && !i.isPointerInTransitRef.current && (n.onTriggerEnter(), T.current = true);
  }), onPointerLeave: E(e.onPointerLeave, () => {
    n.onTriggerLeave(), T.current = false;
  }), onPointerDown: E(e.onPointerDown, () => {
    n.open && n.onClose(), d.current = true, document.addEventListener("pointerup", p, { once: true });
  }), onFocus: E(e.onFocus, () => {
    d.current || n.onOpen();
  }), onBlur: E(e.onBlur, n.onClose), onClick: E(e.onClick, n.onClose) }) });
}, "TooltipTrigger")), $ = "TooltipPortal", [xe, me] = j($, { forceMount: void 0 }), Ce = v((r) => {
  const { __scopeTooltip: e, forceMount: t, children: o, container: a } = r, n = _($, e);
  return h.jsx(xe, { scope: e, forceMount: t, children: h.jsx(N, { present: t || n.open, children: h.jsx(ne, { asChild: true, container: a, children: o }) }) });
}, "TooltipPortal"), R = "TooltipContent", ye = s.forwardRef(v(function(e, t) {
  const o = me(R, e.__scopeTooltip), { forceMount: a = o.forceMount, side: n = "top", ...i } = e, f = _(R, e.__scopeTooltip);
  return h.jsx(N, { present: a || f.open, children: f.disableHoverableContent ? h.jsx(B, { side: n, ...i, ref: t }) : h.jsx(be, { side: n, ...i, ref: t }) });
}, "TooltipContent")), be = s.forwardRef(v(function(e, t) {
  const o = _(R, e.__scopeTooltip), a = A(R, e.__scopeTooltip), n = s.useRef(null), i = G(t, n), [f, c] = s.useState(null), { trigger: u, onClose: d } = o, T = n.current, { onPointerInTransitChange: p } = a, g = s.useCallback(() => {
    c(null), p(false);
  }, [p]), C = s.useCallback((l, x) => {
    const m = l.currentTarget, b = { x: l.clientX, y: l.clientY }, P = z(b, m.getBoundingClientRect()), y = U(b, P), L = Y(x.getBoundingClientRect()), w = X([...y, ...L]);
    c(w), p(true);
  }, [p]);
  return s.useEffect(() => () => g(), [g]), s.useEffect(() => {
    if (u && T) {
      const l = v((m) => C(m, T), "handleTriggerLeave"), x = v((m) => C(m, u), "handleContentLeave");
      return u.addEventListener("pointerleave", l), T.addEventListener("pointerleave", x), () => {
        u.removeEventListener("pointerleave", l), T.removeEventListener("pointerleave", x);
      };
    }
  }, [u, T, C, g]), s.useEffect(() => {
    if (f) {
      const l = v((x) => {
        const m = x.target, b = { x: x.clientX, y: x.clientY }, P = u?.contains(m) || T?.contains(m), y = !q(b, f);
        P ? g() : y && (g(), d());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", l), () => document.removeEventListener("pointermove", l);
    }
  }, [u, T, f, d, g]), h.jsx(B, { ...e, ref: i });
}, "TooltipContentHoverable")), Pe = ee("TooltipContent"), B = s.forwardRef(v(function(e, t) {
  const { __scopeTooltip: o, children: a, "aria-label": n, id: i, onEscapeKeyDown: f, onPointerDownOutside: c, ...u } = e, d = _(R, o), T = I(o), { onClose: p } = d;
  s.useEffect(() => (document.addEventListener(k, p), () => document.removeEventListener(k, p)), [p]), s.useEffect(() => {
    if (d.trigger) {
      const C = v((l) => {
        l.target instanceof Node && l.target.contains(d.trigger) && p();
      }, "handleScroll");
      return window.addEventListener("scroll", C, { capture: true }), () => window.removeEventListener("scroll", C, { capture: true });
    }
  }, [d.trigger, p]);
  const { setContentId: g } = d;
  return Q(() => (g(i), () => {
    g(void 0);
  }), [i, g]), h.jsx(W, { asChild: true, disableOutsidePointerEvents: false, onEscapeKeyDown: f, onPointerDownOutside: c, onFocusOutside: (C) => C.preventDefault(), onDismiss: p, children: h.jsxs(ae, { "data-state": d.stateAttribute, role: n ? void 0 : "tooltip", id: n ? void 0 : d.contentId, ...T, ...u, ref: t, style: { ...u.style, "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)", "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)", "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)", "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)" }, children: [h.jsx(Pe, { children: a }), n ? h.jsx(ce, { id: d.contentId, role: "tooltip", children: n }) : null] }) });
}, "TooltipContentImpl"));
function z(r, e) {
  const t = Math.abs(e.top - r.y), o = Math.abs(e.bottom - r.y), a = Math.abs(e.right - r.x), n = Math.abs(e.left - r.x);
  switch (Math.min(t, o, a, n)) {
    case n:
      return "left";
    case a:
      return "right";
    case t:
      return "top";
    case o:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
v(z, "getExitSideFromRect");
function U(r, e, t = 5) {
  const o = [];
  switch (e) {
    case "top":
      o.push({ x: r.x - t, y: r.y + t }, { x: r.x + t, y: r.y + t });
      break;
    case "bottom":
      o.push({ x: r.x - t, y: r.y - t }, { x: r.x + t, y: r.y - t });
      break;
    case "left":
      o.push({ x: r.x + t, y: r.y - t }, { x: r.x + t, y: r.y + t });
      break;
    case "right":
      o.push({ x: r.x - t, y: r.y - t }, { x: r.x - t, y: r.y + t });
      break;
  }
  return o;
}
v(U, "getPaddedExitPoints");
function Y(r) {
  const { top: e, right: t, bottom: o, left: a } = r;
  return [{ x: a, y: e }, { x: t, y: e }, { x: t, y: o }, { x: a, y: o }];
}
v(Y, "getPointsFromRect");
function q(r, e) {
  const { x: t, y: o } = r;
  let a = false;
  for (let n = 0, i = e.length - 1; n < e.length; i = n++) {
    const f = e[n], c = e[i], u = f.x, d = f.y, T = c.x, p = c.y;
    d > o != p > o && t < (T - u) * (o - d) / (p - d) + u && (a = !a);
  }
  return a;
}
v(q, "isPointInPolygon");
function X(r) {
  const e = r.slice();
  return e.sort((t, o) => t.x < o.x ? -1 : t.x > o.x ? 1 : t.y < o.y ? -1 : t.y > o.y ? 1 : 0), K(e);
}
v(X, "getHull");
function K(r) {
  if (r.length <= 1) return r.slice();
  const e = [];
  for (let o = 0; o < r.length; o++) {
    const a = r[o];
    for (; e.length >= 2; ) {
      const n = e[e.length - 1], i = e[e.length - 2];
      if ((n.x - i.x) * (a.y - i.y) >= (n.y - i.y) * (a.x - i.x)) e.pop();
      else break;
    }
    e.push(a);
  }
  e.pop();
  const t = [];
  for (let o = r.length - 1; o >= 0; o--) {
    const a = r[o];
    for (; t.length >= 2; ) {
      const n = t[t.length - 1], i = t[t.length - 2];
      if ((n.x - i.x) * (a.y - i.y) >= (n.y - i.y) * (a.x - i.x)) t.pop();
      else break;
    }
    t.push(a);
  }
  return t.pop(), e.length === 1 && t.length === 1 && e[0].x === t[0].x && e[0].y === t[0].y ? e : e.concat(t);
}
v(K, "getHullPresorted");
var Ee = ve, we = he, Re = ge, Ie = Ce, V = ye;
const Ae = Ee, Se = we, Me = Re, _e = s.forwardRef(({ className: r, sideOffset: e = 4, ...t }, o) => h.jsx(V, { ref: o, sideOffset: e, className: se("z-50 overflow-hidden rounded-md bg-neutral-900 px-3 py-1.5 text-xs text-neutral-50 animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 dark:bg-neutral-50 dark:text-neutral-900", r), ...t }));
_e.displayName = V.displayName;
export { V as C, Ee as P, we as R, Ae as T, Se as a, Me as b, _e as c, Re as d, Ie as e };
