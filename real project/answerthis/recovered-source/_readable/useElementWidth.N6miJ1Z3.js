import { r } from "./utils.B3KshGJL.js";
const u = (t) => t.clientWidth, c = (t) => t.offsetHeight;
function i(t, e) {
  const [o, n] = r.useState(null);
  return r.useEffect(() => {
    if (!t) {
      n(null);
      return;
    }
    n(e(t));
    const s = new ResizeObserver(() => n(e(t)));
    return s.observe(t), () => s.disconnect();
  }, [t, e]), o;
}
function h(t) {
  return i(t, u);
}
function l(t) {
  return i(t, c);
}
export { h as a, l as u };
