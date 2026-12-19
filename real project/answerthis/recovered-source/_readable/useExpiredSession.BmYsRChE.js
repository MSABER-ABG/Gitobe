import { r } from "./utils.B3KshGJL.js";
import { a as s, u as i, m as n } from "./index.B4KJdnIm.js";
function f(e) {
  const { clearAuthenticatedUser: t } = s(), o = i(), a = n();
  r.useEffect(() => {
    e === 401 && (t(), a("/login", { state: { from: o }, replace: true }));
  }, [e, t, o, a]);
}
export { f as u };
