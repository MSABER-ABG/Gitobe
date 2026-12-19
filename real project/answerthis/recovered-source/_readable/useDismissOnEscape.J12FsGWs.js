import { r as o } from "./utils.B3KshGJL.js";
function u(e, t) {
  o.useEffect(() => {
    if (!e) return;
    const n = (r) => {
      r.key === "Escape" && !r.defaultPrevented && t();
    };
    return document.addEventListener("keydown", n), () => document.removeEventListener("keydown", n);
  }, [e, t]);
}
export { u };
