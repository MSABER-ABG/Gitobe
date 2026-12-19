import { r as a } from "./utils.B3KshGJL.js";
import { fq as u, fm as n, fn as p, fo as c } from "./index.B4KJdnIm.js";
function d(t, { projectId: o, threadHash: e }, r = true) {
  a.useEffect(() => {
    r && t.forEach((s) => u(s, { projectId: o, threadHash: e }));
  }, [t, o, e, r]);
  const f = a.useSyncExternalStore(n, p);
  return a.useCallback((s) => c(s), [f]);
}
export { d as u };
