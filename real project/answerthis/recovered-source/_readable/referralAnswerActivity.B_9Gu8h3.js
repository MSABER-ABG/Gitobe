import { r as f } from "./utils.B3KshGJL.js";
import { bc as l } from "./index.B4KJdnIm.js";
const i = l((r) => ({ active: {}, completedOwners: /* @__PURE__ */ new Set(), report: (s, t, c, o) => r((e) => ({ active: { ...e.active, [s]: { owner: t, running: c } }, completedOwners: o && !e.completedOwners.has(t) ? /* @__PURE__ */ new Set([...e.completedOwners, t]) : e.completedOwners })), remove: (s) => r((t) => {
  const c = { ...t.active };
  return delete c[s], { active: c };
}) }));
function d(r, s, t, c, o) {
  const e = f.useId(), p = i((m) => m.report), u = i((m) => m.remove), a = f.useRef(null);
  f.useEffect(() => {
    c && (a.current = s), r && p(e, r, t, o && !c && a.current === s);
  }, [e, r, s, t, c, o, p]), f.useEffect(() => () => u(e), [e, r, u]);
}
export { d as a, i as u };
