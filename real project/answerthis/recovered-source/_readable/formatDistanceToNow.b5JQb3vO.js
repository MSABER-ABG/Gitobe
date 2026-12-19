import { c as I } from "./constructNow.BA5WPYS_.js";
import { c as D } from "./compareAsc.Bi_zNCh6.js";
import { g as p, a as S, b as M } from "./getTimezoneOffsetInMilliseconds.Cpx-VEGC.js";
import { e as x, d as O } from "./endOfMonth.BR6a3TPN.js";
import { e as y } from "./endOfDay.BwZ35w8o.js";
import { dB as c } from "./index.B4KJdnIm.js";
import { g as T } from "./getRoundingMethod.D0I6Z7xl.js";
import { d as b } from "./differenceInMilliseconds.BHLw5nDe.js";
import { e as N, g as w } from "./en-US.3LvP7pCn.js";
function R(s) {
  const r = c(s);
  return +y(r) == +x(r);
}
function Y(s, r) {
  const n = c(s), a = c(r), t = D(n, a), u = Math.abs(O(n, a));
  let i;
  if (u < 1) i = 0;
  else {
    n.getMonth() === 1 && n.getDate() > 27 && n.setDate(30), n.setMonth(n.getMonth() - t * u);
    let e = D(n, a) === -t;
    R(c(s)) && u === 1 && D(s, a) === 1 && (e = false), i = t * (u - Number(e));
  }
  return i === 0 ? 0 : i;
}
function v(s, r, n) {
  const a = b(s, r) / 1e3;
  return T(n?.roundingMethod)(a);
}
function A(s, r, n) {
  const a = w(), t = n?.locale ?? a.locale ?? N, u = 2520, i = D(s, r);
  if (isNaN(i)) throw new RangeError("Invalid time value");
  const e = Object.assign({}, n, { addSuffix: n?.addSuffix, comparison: i });
  let d, h;
  i > 0 ? (d = c(r), h = c(s)) : (d = c(s), h = c(r));
  const l = v(h, d), X = (p(h) - p(d)) / 1e3, o = Math.round((l - X) / 60);
  let m;
  if (o < 2) return n?.includeSeconds ? l < 5 ? t.formatDistance("lessThanXSeconds", 5, e) : l < 10 ? t.formatDistance("lessThanXSeconds", 10, e) : l < 20 ? t.formatDistance("lessThanXSeconds", 20, e) : l < 40 ? t.formatDistance("halfAMinute", 0, e) : l < 60 ? t.formatDistance("lessThanXMinutes", 1, e) : t.formatDistance("xMinutes", 1, e) : o === 0 ? t.formatDistance("lessThanXMinutes", 1, e) : t.formatDistance("xMinutes", o, e);
  if (o < 45) return t.formatDistance("xMinutes", o, e);
  if (o < 90) return t.formatDistance("aboutXHours", 1, e);
  if (o < S) {
    const f = Math.round(o / 60);
    return t.formatDistance("aboutXHours", f, e);
  } else {
    if (o < u) return t.formatDistance("xDays", 1, e);
    if (o < M) {
      const f = Math.round(o / S);
      return t.formatDistance("xDays", f, e);
    } else if (o < M * 2) return m = Math.round(o / M), t.formatDistance("aboutXMonths", m, e);
  }
  if (m = Y(h, d), m < 12) {
    const f = Math.round(o / M);
    return t.formatDistance("xMonths", f, e);
  } else {
    const f = m % 12, g = Math.trunc(m / 12);
    return f < 3 ? t.formatDistance("aboutXYears", g, e) : f < 9 ? t.formatDistance("overXYears", g, e) : t.formatDistance("almostXYears", g + 1, e);
  }
}
function U(s, r) {
  return A(s, I(s), r);
}
export { U as f };
