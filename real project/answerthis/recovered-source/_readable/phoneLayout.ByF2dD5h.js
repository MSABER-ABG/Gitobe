import { r as t } from "./utils.B3KshGJL.js";
const r = "(pointer: coarse) and (max-height: 500px)";
function n() {
  return window.innerWidth < 768 || (window.matchMedia?.(r).matches ?? false);
}
function a() {
  return n() && window.innerWidth > window.innerHeight;
}
function c() {
  return window.matchMedia?.("(pointer: coarse)").matches ?? false;
}
function d() {
  const [i, o] = t.useState(n);
  return t.useEffect(() => {
    const e = () => o(n());
    return window.addEventListener("resize", e), e(), () => window.removeEventListener("resize", e);
  }, []), i;
}
export { a, n as b, c as i, d as u };
