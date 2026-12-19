import { ap as i, fO as c, aG as d, fP as o, de as f } from "./index.B4KJdnIm.js";
const u = 4e3, m = 3e4;
function y(n, e) {
  c(n, [i.recentsAll, d.contentsAll, o.activeItemAll], e);
}
const a = /* @__PURE__ */ new WeakMap();
function r(n, e) {
  if (e.runningRows.size === 0) {
    a.delete(n);
    return;
  }
  if (!document.hidden) {
    const s = /* @__PURE__ */ new Map();
    for (const t of [...e.runningRows.values(), o.activeItemAll]) s.set(f(t), t);
    for (const t of s.values()) n.invalidateQueries({ queryKey: t }, { cancelRefetch: false });
    e.delay = Math.min(e.delay * 2, m);
  }
  e.timer = setTimeout(() => r(n, e), e.delay);
}
function l(n, e = i.recents) {
  const s = a.get(n) ?? { runningRows: /* @__PURE__ */ new Map(), delay: u };
  a.set(n, s);
  const t = /* @__PURE__ */ Symbol("running-row");
  return s.runningRows.set(t, e), s.timer === void 0 && (s.timer = setTimeout(() => r(n, s), s.delay)), () => {
    s.runningRows.delete(t);
  };
}
export { y as r, l as t };
