import { r as i } from "./utils.B3KshGJL.js";
const d = (e = 768, t = false) => {
  const [n, r] = i.useState(window.innerWidth < e);
  return i.useEffect(() => {
    if (t) return;
    const s = () => {
      r(window.innerWidth < e);
    };
    return s(), window.addEventListener("resize", s), () => window.removeEventListener("resize", s);
  }, [e, t]), n;
};
export { d as u };
