import { r as p } from "./utils.B3KshGJL.js";
import { u as le, o as de, s as fe, f as he, a as ue, b as me, h as ge, l as we } from "./floating-ui.react-dom.B3eOTRf6.js";
import { j as h, P as j, r as Pe, v as X, dD as xe, dE as $, dn as Ae } from "./index.B4KJdnIm.js";
import { a as ve } from "./floating-ui.dom.BdpzZI4y.js";
var ye = Object.defineProperty, Ce = (r, e) => ye(r, "name", { value: e, configurable: true }), Se = p.forwardRef(Ce(function(e, a) {
  const { children: i, width: o = 10, height: n = 5, ...t } = e;
  return h.jsx(j.svg, { ...t, ref: a, width: o, height: n, viewBox: "0 0 30 10", preserveAspectRatio: "none", children: e.asChild ? i : h.jsx("polygon", { points: "0,0 30,0 15,10" }) });
}, "Arrow")), be = Se, Re = Object.defineProperty, u = (r, e) => Re(r, "name", { value: e, configurable: true }), B = "Popper", [T, Xe] = Pe(B), [_e, Z] = T(B), Oe = u((r) => {
  const { __scopePopper: e, children: a } = r, [i, o] = p.useState(null), [n, t] = p.useState(void 0);
  return h.jsx(_e, { scope: e, anchor: i, onAnchorChange: o, placementState: n, setPlacementState: t, children: a });
}, "Popper"), Ee = "PopperAnchor", $e = p.forwardRef(u(function(e, a) {
  const { __scopePopper: i, virtualRef: o, ...n } = e, t = Z(Ee, i), x = p.useRef(null), l = t.onAnchorChange, d = p.useCallback((c) => {
    x.current = c, c && l(c);
  }, [l]), m = X(a, d), s = p.useRef(null);
  p.useEffect(() => {
    if (!o) return;
    const c = s.current;
    s.current = o.current, c !== s.current && l(s.current);
  });
  const g = t.placementState && C(t.placementState), w = g?.[0], f = g?.[1];
  return o ? null : h.jsx(j.div, { "data-radix-popper-side": w, "data-radix-popper-align": f, ...n, ref: m });
}, "PopperAnchor")), L = "PopperContent", [je, Ne] = T(L), He = p.forwardRef(u(function(e, a) {
  const { __scopePopper: i, side: o = "bottom", sideOffset: n = 0, align: t = "center", alignOffset: x = 0, arrowPadding: l = 0, avoidCollisions: d = true, collisionBoundary: m = [], collisionPadding: s = 0, sticky: g = "partial", hideWhenDetached: w = false, updatePositionStrategy: f = "optimized", onPlaced: c, ...S } = e, N = Z(L, i), [b, q] = p.useState(null), G = X(a, q), [R, J] = p.useState(null), H = xe(R), K = H?.width ?? 0, W = H?.height ?? 0, Q = o + (t !== "center" ? "-" + t : ""), V = typeof s == "number" ? s : { top: 0, right: 0, bottom: 0, left: 0, ...s }, z = Array.isArray(m) ? m : [m], I = z.length > 0, A = { padding: V, boundary: z.filter(U), altBoundary: I }, { refs: ee, floatingStyles: M, placement: _, isPositioned: v, middlewareData: P } = le({ strategy: "fixed", placement: Q, whileElementsMounted: u((...E) => ve(...E, { animationFrame: f === "always" }), "whileElementsMounted"), elements: { reference: N.anchor }, middleware: [de({ mainAxis: n + W, alignmentAxis: x }), d && fe({ mainAxis: true, crossAxis: false, limiter: g === "partial" ? we() : void 0, ...A }), d && he({ ...A }), ue({ ...A, apply: u(({ elements: E, rects: F, availableWidth: ie, availableHeight: se }) => {
    const { width: ce, height: pe } = F.reference, y = E.floating.style;
    y.setProperty("--radix-popper-available-width", `${ie}px`), y.setProperty("--radix-popper-available-height", `${se}px`), y.setProperty("--radix-popper-anchor-width", `${ce}px`), y.setProperty("--radix-popper-anchor-height", `${pe}px`);
  }, "apply") }), R && me({ element: R, padding: l }), Me({ arrowWidth: K, arrowHeight: W }), w && ge({ strategy: "referenceHidden", ...A, boundary: I ? A.boundary : void 0 })] }), O = N.setPlacementState;
  $(() => (O(_), () => {
    O(void 0);
  }), [_, O]);
  const [Y, k] = C(_), D = Ae(c);
  $(() => {
    v && D?.();
  }, [v, D]);
  const te = P.arrow?.x, re = P.arrow?.y, oe = P.arrow?.centerOffset !== 0, [ne, ae] = p.useState();
  return $(() => {
    b && ae(window.getComputedStyle(b).zIndex);
  }, [b]), h.jsx("div", { ref: ee.setFloating, "data-radix-popper-content-wrapper": "", style: { ...M, transform: v ? M.transform : "translate(0, -200%)", minWidth: "max-content", zIndex: ne, "--radix-popper-transform-origin": [P.transformOrigin?.x, P.transformOrigin?.y].join(" "), ...P.hide?.referenceHidden && { visibility: "hidden", pointerEvents: "none" } }, dir: e.dir, children: h.jsx(je, { scope: i, placedSide: Y, placedAlign: k, onArrowChange: J, arrowX: te, arrowY: re, shouldHideArrow: oe, children: h.jsx(j.div, { "data-side": Y, "data-align": k, ...S, ref: G, style: { ...S.style, animation: v ? S.style?.animation : "none" } }) }) });
}, "PopperContent")), We = "PopperArrow", ze = { top: "bottom", right: "left", bottom: "top", left: "right" }, Ie = p.forwardRef(u(function(e, a) {
  const { __scopePopper: i, ...o } = e, n = Ne(We, i), t = ze[n.placedSide];
  return h.jsx("span", { ref: n.onArrowChange, style: { position: "absolute", left: n.arrowX, top: n.arrowY, [t]: 0, transformOrigin: { top: "", right: "0 0", bottom: "center 0", left: "100% 0" }[n.placedSide], transform: { top: "translateY(100%)", right: "translateY(50%) rotate(90deg) translateX(-50%)", bottom: "rotate(180deg)", left: "translateY(50%) rotate(-90deg) translateX(50%)" }[n.placedSide], visibility: n.shouldHideArrow ? "hidden" : void 0 }, children: h.jsx(be, { ...o, ref: a, style: { ...o.style, display: "block" } }) });
}, "PopperArrow"));
function U(r) {
  return r !== null;
}
u(U, "isNotNull");
var Me = u((r) => ({ name: "transformOrigin", options: r, fn(e) {
  const { placement: a, rects: i, middlewareData: o } = e, t = o.arrow?.centerOffset !== 0, x = t ? 0 : r.arrowWidth, l = t ? 0 : r.arrowHeight, [d, m] = C(a), s = { start: "0%", center: "50%", end: "100%" }[m], g = (o.arrow?.x ?? 0) + x / 2, w = (o.arrow?.y ?? 0) + l / 2;
  let f = "", c = "";
  return d === "bottom" ? (f = t ? s : `${g}px`, c = `${-l}px`) : d === "top" ? (f = t ? s : `${g}px`, c = `${i.floating.height + l}px`) : d === "right" ? (f = `${-l}px`, c = t ? s : `${w}px`) : d === "left" && (f = `${i.floating.width + l}px`, c = t ? s : `${w}px`), { data: { x: f, y: c } };
} }), "transformOrigin");
function C(r) {
  const [e, a = "center"] = r.split("-");
  return [e, a];
}
u(C, "getSideAndAlignFromPlacement");
var Be = Oe, Te = $e, Ze = He, Le = Ie;
export { Te as A, Ze as C, Be as R, Le as a, Xe as c };
