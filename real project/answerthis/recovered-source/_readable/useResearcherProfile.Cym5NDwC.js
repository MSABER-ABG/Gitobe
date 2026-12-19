import { b as a, c as t } from "./index.B4KJdnIm.js";
import { r as o } from "./utils.B3KshGJL.js";
import { R as s, g as n, a as u, b as i } from "./profileHelpers.CqvzsRjb.js";
const f = 4e3;
function P(e) {
  return a({ queryKey: [...s, e], queryFn: n, refetchOnMount: "always", refetchInterval: (r) => r.state.data && u(r.state.data.papers) ? f : false });
}
const l = (e) => [...s, "progress", e];
function h(e, { fresh: r = false } = {}) {
  return a({ queryKey: l(e), queryFn: i, enabled: e !== void 0, staleTime: 6e4, ...r && { refetchOnMount: "always" } });
}
function g() {
  const e = t();
  return o.useCallback(() => e.invalidateQueries({ queryKey: s }), [e]);
}
export { g as a, P as b, l as r, h as u };
