import { r as c } from "./utils.B3KshGJL.js";
const s = "--toast-offset-top";
function u(o) {
  c.useLayoutEffect(() => {
    const t = o.current;
    if (!t) return;
    const n = document.documentElement, e = () => n.style.setProperty(s, `${Math.ceil(t.getBoundingClientRect().bottom) + 8}px`);
    e();
    const r = typeof ResizeObserver > "u" ? null : new ResizeObserver(e);
    return r?.observe(t), window.addEventListener("resize", e), () => {
      r?.disconnect(), window.removeEventListener("resize", e), n.style.removeProperty(s);
    };
  }, [o]);
}
export { s as T, u };
