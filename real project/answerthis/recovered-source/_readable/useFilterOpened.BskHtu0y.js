import { r as f } from "./utils.B3KshGJL.js";
import { cJ as u } from "./index.B4KJdnIm.js";
function c(r, t) {
  const e = f.useRef(false);
  f.useEffect(() => {
    if (!r) {
      e.current = false;
      return;
    }
    e.current || (e.current = true, u("filter_opened", { active_filter_count: t }));
  }, [r, t]);
}
export { c as u };
