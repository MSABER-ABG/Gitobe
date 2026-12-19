import { dB as n } from "./index.B4KJdnIm.js";
const a = 6048e5, i = 864e5, c = 6e4, l = 36e5, u = 525600, m = 43200, r = 1440;
function g(s) {
  const e = n(s), t = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()));
  return t.setUTCFullYear(e.getFullYear()), +s - +t;
}
export { r as a, m as b, l as c, c as d, i as e, u as f, g, a as m };
