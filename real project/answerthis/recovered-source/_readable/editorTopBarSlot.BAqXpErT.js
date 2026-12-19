import { a as T, h1 as c, ca as b, m as E, u as I, h2 as A, gZ as O, j as t, aM as P, bc as z } from "./index.B4KJdnIm.js";
import { r as R } from "./utils.B3KshGJL.js";
import { C as r } from "./composerIcons.BHDq9tLM.js";
import { S as f } from "./sidebarIcons.C3jZP0_U.js";
const g = [], M = () => {
  const { user: e } = T();
  return c((a) => e && a.userId === b(e) ? a.tabs : g);
}, y = { canvas: t.jsx(r, { name: "search", size: 16 }), doc: t.jsx(r, { name: "file", size: 16 }), paper: t.jsx(r, { name: "libraryDoc", size: 16 }), slr: t.jsx(f, { name: "slr", size: 16 }), landscape: t.jsx(f, { name: "trialLandscape", size: 16 }), folder: t.jsx(r, { name: "folder", size: 16 }) };
function N(e) {
  if (e.kind !== "folder") return;
  const a = new URLSearchParams(e.path.split("?")[1]);
  return { [P]: a.get("projectId") };
}
function Y() {
  const e = E(), { pathname: a, search: x } = I(), { user: i } = T(), o = M(), S = c((s) => s.closeTab), l = c((s) => s.activateTab), m = c((s) => s.adoptOwner), n = i ? b(i) : void 0, u = i?.email, p = (s) => A(s.path, a, x), d = o.find(p)?.path ?? null;
  return R.useEffect(() => {
    !n || !u || (m(u, n), l(d, n));
  }, [l, m, d, n, u]), { tabs: o, activePath: d, isActive: p, close: (s) => {
    if (S(s.path), !p(s)) return;
    const h = o.findIndex((j) => j.path === s.path), v = o[h + 1] ?? o[h - 1];
    e(v?.path ?? O);
  } };
}
const k = (e) => /^\/(?:[^/]+\/)?doc\/[^/]+\/?$/.test(e), D = z((e) => ({ slot: null, setSlot: (a) => e({ slot: a }), headerMounted: false, mountHeader: () => (e({ headerMounted: true }), () => e({ headerMounted: false })) }));
export { y as T, M as a, D as b, k as i, N as o, Y as u };
