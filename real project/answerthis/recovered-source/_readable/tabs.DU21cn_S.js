import { j as c, dj as k, P as m, dk as P, x as p, dl as A, dm as I, r as E, w as S, t as M, n as F, y as x } from "./index.B4KJdnIm.js";
import { r as u } from "./utils.B3KshGJL.js";
var $ = Object.defineProperty, v = (t, e) => $(t, "name", { value: e, configurable: true }), h = "Tabs", [D, Y] = E(h, [I]), j = I(), [L, C] = D(h), V = u.forwardRef(v(function(e, o) {
  const { __scopeTabs: l, value: a, onValueChange: s, defaultValue: d, orientation: n = "horizontal", dir: f, activationMode: g = "automatic", ...T } = e, i = S(f), [r, b] = M({ prop: a, onChange: s, defaultProp: d ?? "", caller: h });
  return c.jsx(L, { scope: l, baseId: F(), value: r, onValueChange: b, orientation: n, dir: i, activationMode: g, children: c.jsx(m.div, { dir: i, "data-orientation": n, ...T, ref: o }) });
}, "Tabs")), G = "TabsList", K = u.forwardRef(v(function(e, o) {
  const { __scopeTabs: l, loop: a = true, ...s } = e, d = C(G, l), n = j(l);
  return c.jsx(k, { asChild: true, ...n, orientation: d.orientation, dir: d.dir, loop: a, children: c.jsx(m.div, { role: "tablist", "aria-orientation": d.orientation, ...s, ref: o }) });
}, "TabsList")), B = "TabsTrigger", O = u.forwardRef(v(function(e, o) {
  const { __scopeTabs: l, value: a, disabled: s = false, ...d } = e, n = C(B, l), f = j(l), g = y(n.baseId, a), T = w(n.baseId, a), i = a === n.value;
  return c.jsx(P, { asChild: true, ...f, focusable: !s, active: i, children: c.jsx(m.button, { type: "button", role: "tab", "aria-selected": i, "aria-controls": T, "data-state": i ? "active" : "inactive", "data-disabled": s ? "" : void 0, disabled: s, id: g, ...d, ref: o, onMouseDown: p(e.onMouseDown, (r) => {
    !s && r.button === 0 && r.ctrlKey === false ? n.onValueChange(a) : r.preventDefault();
  }), onKeyDown: p(e.onKeyDown, (r) => {
    s || r.target !== r.currentTarget || [" ", "Enter"].includes(r.key) && n.onValueChange(a);
  }), onFocus: p(e.onFocus, () => {
    const r = n.activationMode !== "manual";
    !i && !s && r && n.onValueChange(a);
  }) }) });
}, "TabsTrigger")), q = "TabsContent", z = u.forwardRef(v(function(e, o) {
  const { __scopeTabs: l, value: a, forceMount: s, children: d, ...n } = e, f = C(q, l), g = y(f.baseId, a), T = w(f.baseId, a), i = a === f.value, r = u.useRef(i);
  return u.useEffect(() => {
    const b = requestAnimationFrame(() => r.current = false);
    return () => cancelAnimationFrame(b);
  }, []), c.jsx(A, { present: s || i, children: ({ present: b }) => c.jsx(m.div, { "data-state": i ? "active" : "inactive", "data-orientation": f.orientation, role: "tabpanel", "aria-labelledby": g, hidden: !b, id: T, tabIndex: 0, ...n, ref: o, style: { ...e.style, animationDuration: r.current ? "0s" : void 0 }, children: b && d }) });
}, "TabsContent"));
function y(t, e) {
  return `${t}-trigger-${e}`;
}
v(y, "makeTriggerId");
function w(t, e) {
  return `${t}-content-${e}`;
}
v(w, "makeContentId");
var H = V, _ = K, R = O, N = z;
const Z = H, J = u.forwardRef(({ className: t, ...e }, o) => c.jsx(_, { ref: o, className: x("inline-flex h-9 items-center justify-center rounded-lg bg-neutral-100 p-1 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400", t), ...e }));
J.displayName = _.displayName;
const Q = u.forwardRef(({ className: t, ...e }, o) => c.jsx(R, { ref: o, className: x("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-white data-[state=active]:text-neutral-950 data-[state=active]:shadow dark:ring-offset-neutral-950 dark:focus-visible:ring-neutral-300 dark:data-[state=active]:bg-neutral-950 dark:data-[state=active]:text-neutral-50", t), ...e }));
Q.displayName = R.displayName;
const U = u.forwardRef(({ className: t, ...e }, o) => c.jsx(N, { ref: o, className: x("mt-2 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 dark:ring-offset-neutral-950 dark:focus-visible:ring-neutral-300", t), ...e }));
U.displayName = N.displayName;
export { Z as T, J as a, Q as b, U as c };
