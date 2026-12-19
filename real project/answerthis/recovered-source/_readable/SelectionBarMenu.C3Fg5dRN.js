import { e as y, g as I } from "./en-US.3LvP7pCn.js";
import { g as O } from "./getRoundingMethod.D0I6Z7xl.js";
import { g as M, a as b, b as S, f as v, d as D } from "./getTimezoneOffsetInMilliseconds.Cpx-VEGC.js";
import { c as L } from "./compareAsc.Bi_zNCh6.js";
import { dB as w, j as h, dP as _ } from "./index.B4KJdnIm.js";
import { r as x } from "./utils.B3KshGJL.js";
import { r as N } from "./vendor.GQQ2lcjK.js";
import { u as T } from "./useDismissOnEscape.J12FsGWs.js";
import { u as A } from "./useIsMobile.DBACiKZV.js";
function K(t, n, s) {
  const f = I(), e = s?.locale ?? f.locale ?? y, u = L(t, n);
  if (isNaN(u)) throw new RangeError("Invalid time value");
  const o = Object.assign({}, s, { addSuffix: s?.addSuffix, comparison: u });
  let r, i;
  u > 0 ? (r = w(n), i = w(t)) : (r = w(t), i = w(n));
  const a = O(s?.roundingMethod ?? "round"), p = i.getTime() - r.getTime(), d = p / D, g = M(i) - M(r), m = (p - g) / D, E = s?.unit;
  let c;
  if (E ? c = E : d < 1 ? c = "second" : d < 60 ? c = "minute" : d < b ? c = "hour" : m < S ? c = "day" : m < v ? c = "month" : c = "year", c === "second") {
    const l = a(p / 1e3);
    return e.formatDistance("xSeconds", l, o);
  } else if (c === "minute") {
    const l = a(d);
    return e.formatDistance("xMinutes", l, o);
  } else if (c === "hour") {
    const l = a(d / 60);
    return e.formatDistance("xHours", l, o);
  } else if (c === "day") {
    const l = a(m / b);
    return e.formatDistance("xDays", l, o);
  } else if (c === "month") {
    const l = a(m / S);
    return l === 12 && E !== "month" ? e.formatDistance("xYears", 1, o) : e.formatDistance("xMonths", l, o);
  } else {
    const l = a(m / v);
    return e.formatDistance("xYears", l, o);
  }
}
const C = "flex items-center gap-1 rounded-[4px] px-1.5 py-1.5 font-Geist text-xs leading-[1.2] text-black hover:bg-white/70 transition disabled:opacity-50 whitespace-nowrap", Q = "flex h-9 w-full items-center rounded-[4px] px-3 text-left font-Geist text-sm text-black hover:bg-[#F5F6F7]", j = "fixed z-[1000] rounded-[4px] border border-[#EBEDF0] bg-white p-2 shadow-[0_2.08px_8px_1px_rgba(0,77,167,0.10)]", R = 8, k = 4;
function z(t, n) {
  const s = window.innerWidth - n - R;
  return { top: t.bottom + k, left: Math.max(R, Math.min(t.left, s)), width: n };
}
function B(t) {
  const n = x.useRef(null), [s, f] = x.useState(null);
  return x.useEffect(() => {
    if (!t) {
      f(null);
      return;
    }
    const e = () => f(n.current?.getBoundingClientRect() ?? null);
    return e(), window.addEventListener("scroll", e, true), window.addEventListener("resize", e), () => {
      window.removeEventListener("scroll", e, true), window.removeEventListener("resize", e);
    };
  }, [t]), [n, s];
}
function G(t, n, s, f) {
  x.useEffect(() => {
    if (!t) return;
    const e = (u) => {
      const o = u.target;
      s.current?.contains(o) || f.current?.contains(o) || n(false);
    };
    return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
  }, [t, n, s, f]);
}
function X({ ariaLabel: t, title: n, width: s, trigger: f, triggerClassName: e = C, sheet: u, children: o }) {
  const [r, i] = x.useState(false), a = A() && !!u, [p, d] = B(r && !a), g = x.useRef(null);
  G(r && !a, i, p, g);
  const m = x.useCallback(() => i(false), []);
  return T(r && !a, m), h.jsxs(h.Fragment, { children: [h.jsx("button", { ref: p, className: e, onClick: () => i(!r), "aria-label": t, "aria-expanded": r, title: n, children: f }), a && h.jsx(_, { open: r, onClose: () => i(false), title: u.title, subtitle: u.subtitle, onBack: u.back ? () => i(false) : void 0, children: o(() => i(false)) }), r && !a && d && N.createPortal(h.jsx("div", { ref: g, role: "menu", className: j, style: z(d, s), children: o(() => i(false)) }), document.body)] });
}
export { C as A, Q as M, X as S, K as f };
