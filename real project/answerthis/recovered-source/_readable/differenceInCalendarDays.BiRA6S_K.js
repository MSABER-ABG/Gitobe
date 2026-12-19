import { g as a, e as f } from "./getTimezoneOffsetInMilliseconds.Cpx-VEGC.js";
import { dF as e } from "./index.B4KJdnIm.js";
function d(n, o) {
  const t = e(n), s = e(o), i = +t - a(t), r = +s - a(s);
  return Math.round((i - r) / f);
}
export { d };
