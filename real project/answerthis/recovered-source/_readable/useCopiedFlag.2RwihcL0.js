import { r as o } from "./utils.B3KshGJL.js";
const r = 2e3;
function i() {
  const [t, e] = o.useState(null);
  return o.useEffect(() => {
    if (t === null) return;
    const n = window.setTimeout(() => e(null), r);
    return () => window.clearTimeout(n);
  }, [t]), [t !== null, () => e(Date.now())];
}
export { i as u };
