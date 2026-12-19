import { j as t, B as i } from "./index.B4KJdnIm.js";
import { f as o } from "./utils.B3KshGJL.js";
function x({ onRetry: e, message: r = "Couldn't load your library.", actionLabel: s = "Retry", secondaryActions: a }) {
  return t.jsxs("div", { className: "flex flex-col items-center justify-center gap-3 p-8 text-center", children: [t.jsx(o, { className: "h-6 w-6 text-[var(--text-tertiary)]" }), t.jsx("p", { className: "text-sm text-[var(--text-secondary)]", children: r }), t.jsx(i, { onClick: e, size: "sm", variant: "outline", children: s }), a] });
}
export { x as L };
