import { r as p } from "./utils.B3KshGJL.js";
const u = "editorSheetDepth", f = () => Number(window.history.state?.[u] ?? 0), o = [];
let r = 0, e = 0, s = 0, i = false, h = "", c = [];
function g() {
  if (i = false, s) return;
  window.location.pathname !== h && (h = window.location.pathname, r = e = f());
  const t = r + o.length;
  for (t < e && (s++, window.history.go(t - e), e = t); e < t; ) window.history.pushState({ ...window.history.state, [u]: ++e }, "");
  if (s) return;
  const n = c;
  c = [], n.forEach((a) => a());
}
function y() {
  if (e = f(), s) {
    s--, g();
    return;
  }
  let t = 0;
  for (let n = o.length - 1; n >= 0 && r + n >= e; n--) o[n].close() === false && (t = Math.max(t, n + 1));
  for (; e < r + t; ) window.history.pushState({ ...window.history.state, [u]: ++e }, "");
}
function d(t) {
  !o.length && !i && !s && (window.addEventListener("popstate", y), r = e = f(), h = window.location.pathname), t(), i || (i = true, queueMicrotask(g));
}
function m(t) {
  o.length || i || s ? c.push(t) : t();
}
function x(t, n) {
  const a = p.useRef(n);
  a.current = n, p.useEffect(() => {
    if (!t) return;
    const l = { close: () => a.current() };
    return d(() => o.push(l)), () => d(() => {
      const w = o.indexOf(l);
      w >= 0 && o.splice(w, 1);
    });
  }, [t]);
}
export { m as a, x as u };
