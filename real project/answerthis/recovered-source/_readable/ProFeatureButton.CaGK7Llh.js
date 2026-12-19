import { a as p, m as f, j as s } from "./index.B4KJdnIm.js";
import { R as x } from "./utils.B3KshGJL.js";
import { b as w } from "./buttonClasses.Bqm6geVM.js";
const h = x.forwardRef(function({ onClick: t, children: o, className: a = w, allowSavedWork: r = false, ...n }, u) {
  const { isPro: i, user: l } = p(), e = i || r && l?.paywall_saved_work_allowed === true, m = f(), c = (d) => {
    e && t ? t(d) : m("/pricing");
  };
  return s.jsxs("button", { ...n, ref: u, onClick: c, className: a, children: [o, !e && s.jsx("span", { className: "ml-2 px-2 py-0.5 text-xs rounded-sm bg-red-50 text-red-900 font-medium", children: "UPGRADE" })] });
});
export { h as P };
