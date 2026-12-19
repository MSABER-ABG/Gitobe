import { c as I, o as J, s as K, f as N, d as Q, h as T, b as L, l as U } from "./floating-ui.dom.BdpzZI4y.js";
import { r as s } from "./utils.B3KshGJL.js";
import { r as X } from "./vendor.GQQ2lcjK.js";
var Y = typeof document < "u", Z = function() {
}, w = Y ? s.useLayoutEffect : Z;
function R(e, n) {
  if (e === n) return true;
  if (typeof e != typeof n) return false;
  if (typeof e == "function" && e.toString() === n.toString()) return true;
  let t, r, o;
  if (e && n && typeof e == "object") {
    if (Array.isArray(e)) {
      if (t = e.length, t !== n.length) return false;
      for (r = t; r-- !== 0; ) if (!R(e[r], n[r])) return false;
      return true;
    }
    if (o = Object.keys(e), t = o.length, t !== Object.keys(n).length) return false;
    for (r = t; r-- !== 0; ) if (!{}.hasOwnProperty.call(n, o[r])) return false;
    for (r = t; r-- !== 0; ) {
      const p = o[r];
      if (!(p === "_owner" && e.$$typeof) && !R(e[p], n[p])) return false;
    }
    return true;
  }
  return e !== e && n !== n;
}
function A(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function z(e, n) {
  const t = A(e);
  return Math.round(n * t) / t;
}
function E(e) {
  const n = s.useRef(e);
  return w(() => {
    n.current = e;
  }), n;
}
function se(e) {
  e === void 0 && (e = {});
  const { placement: n = "bottom", strategy: t = "absolute", middleware: r = [], platform: o, elements: { reference: p, floating: q } = {}, transform: k = true, whileElementsMounted: D, open: x } = e, [u, C] = s.useState({ x: 0, y: 0, strategy: t, placement: n, middlewareData: {}, isPositioned: false }), [M, B] = s.useState(r);
  R(M, r) || B(r);
  const [V, W] = s.useState(null), [b, G] = s.useState(null), _ = s.useCallback((f) => {
    f !== c.current && (c.current = f, W(f));
  }, []), v = s.useCallback((f) => {
    f !== m.current && (m.current = f, G(f));
  }, []), i = p || V, l = q || b, c = s.useRef(null), m = s.useRef(null), y = s.useRef(u), H = D != null, P = E(D), S = E(o), F = E(x), g = s.useCallback(() => {
    if (!c.current || !m.current) return;
    const f = { placement: n, strategy: t, middleware: M };
    S.current && (f.platform = S.current), I(c.current, m.current, f).then((h) => {
      const d = { ...h, isPositioned: F.current !== false };
      $.current && !R(y.current, d) && (y.current = d, X.flushSync(() => {
        C(d);
      }));
    });
  }, [M, n, t, S, F]);
  w(() => {
    x === false && y.current.isPositioned && (y.current.isPositioned = false, C((f) => ({ ...f, isPositioned: false })));
  }, [x]);
  const $ = s.useRef(false);
  w(() => ($.current = true, () => {
    $.current = false;
  }), []), w(() => {
    if (i && (c.current = i), l && (m.current = l), i && l) {
      if (P.current) return P.current(i, l, g);
      g();
    }
  }, [i, l, g, P, H]);
  const O = s.useMemo(() => ({ reference: c, floating: m, setReference: _, setFloating: v }), [_, v]), a = s.useMemo(() => ({ reference: i, floating: l }), [i, l]), j = s.useMemo(() => {
    const f = { position: t, left: 0, top: 0 };
    if (!a.floating) return f;
    const h = z(a.floating, u.x), d = z(a.floating, u.y);
    return k ? { ...f, transform: "translate(" + h + "px, " + d + "px)", ...A(a.floating) >= 1.5 && { willChange: "transform" } } : { position: t, left: h, top: d };
  }, [t, k, a.floating, u.x, u.y]);
  return s.useMemo(() => ({ ...u, update: g, refs: O, elements: a, floatingStyles: j }), [u, g, O, a, j]);
}
const ee = (e) => {
  function n(t) {
    return {}.hasOwnProperty.call(t, "current");
  }
  return { name: "arrow", options: e, fn(t) {
    const { element: r, padding: o } = typeof e == "function" ? e(t) : e;
    return r && n(r) ? r.current != null ? L({ element: r.current, padding: o }).fn(t) : {} : r ? L({ element: r, padding: o }).fn(t) : {};
  } };
}, fe = (e, n) => {
  const t = J(e);
  return { name: t.name, fn: t.fn, options: [e, n] };
}, oe = (e, n) => {
  const t = K(e);
  return { name: t.name, fn: t.fn, options: [e, n] };
}, ue = (e, n) => ({ fn: U(e).fn, options: [e, n] }), ie = (e, n) => {
  const t = N(e);
  return { name: t.name, fn: t.fn, options: [e, n] };
}, le = (e, n) => {
  const t = Q(e);
  return { name: t.name, fn: t.fn, options: [e, n] };
}, ae = (e, n) => {
  const t = T(e);
  return { name: t.name, fn: t.fn, options: [e, n] };
}, ce = (e, n) => {
  const t = ee(e);
  return { name: t.name, fn: t.fn, options: [e, n] };
};
export { le as a, ce as b, ie as f, ae as h, ue as l, fe as o, oe as s, se as u };
