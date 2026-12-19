import { j as s } from "./index.B4KJdnIm.js";
const a = "whitespace-pre-wrap break-words font-Geist text-sm leading-normal text-[var(--sidebar-text-primary)]";
function l({ instructions: e, files: n }) {
  return s.jsxs("div", { className: "flex flex-col gap-3", children: [s.jsx("pre", { className: a, children: e }), n.map((r) => s.jsxs("details", { className: "rounded-md border border-[var(--border-light)] px-3 py-2", children: [s.jsx("summary", { className: "cursor-pointer text-sm font-medium", children: r.name }), s.jsx("pre", { className: `${a} mt-2`, children: r.text })] }, r.name))] });
}
const t = "answerthis:public-skill";
function o(e) {
  try {
    sessionStorage.setItem(t, e);
  } catch {
  }
}
function m() {
  try {
    const e = sessionStorage.getItem(t);
    return sessionStorage.removeItem(t), e;
  } catch {
    return null;
  }
}
export { l as S, o as r, m as t };
