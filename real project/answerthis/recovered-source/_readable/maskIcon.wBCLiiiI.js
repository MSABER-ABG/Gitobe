import { j as s } from "./index.B4KJdnIm.js";
function k({ src: t, inset: i, bleed: n, transform: r, size: e = 16, className: l = "" }) {
  const a = `url(${JSON.stringify(t)})`, c = { WebkitMaskImage: a, maskImage: a, WebkitMaskSize: "100% 100%", maskSize: "100% 100%" };
  return s.jsx("span", { "aria-hidden": true, className: `relative inline-block shrink-0 ${l}`, style: { width: e, height: e, transform: r }, children: s.jsx("span", { className: "absolute", style: { inset: i }, children: s.jsx("span", { className: "absolute block bg-current", style: { inset: n, ...c } }) }) });
}
export { k as M };
