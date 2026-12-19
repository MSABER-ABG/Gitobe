import { A as i, I as c } from "./documentService.BgLD9Uwk.js";
import { j as r, B as d } from "./index.B4KJdnIm.js";
import { c as u } from "./dropdown-menu.CmGA4bIr.js";
import { aJ as l } from "./utils.B3KshGJL.js";
function w(t, e, n, { outsideEditor: o = false, templateImport: s } = {}) {
  return i(t, { answerObject: e, citationStyle: n, templateImport: s, ...o && { outsideEditor: "markdown" } });
}
function g(t, e, n, o, s) {
  return i(e, { answerObject: o.answerObject, citationStyle: s, reviewRanges: c(t, e, n) });
}
const a = "Write the draft into this document. If the allowed sources can't support it, leave the document unchanged and reply with the reason.", h = /\n\n(?:Continuous prose without headings\.|Organise the draft under clear section headings\.|Use exactly these section headings in order: [^\n]*\.)$/;
function j(t, e) {
  const n = e?.map((s) => s.trim()).filter(Boolean) ?? [], o = e === void 0 ? "" : e === null ? "Continuous prose without headings." : n.length ? `Use exactly these section headings in order: ${n.join("; ")}.` : "Organise the draft under clear section headings.";
  return [t.trim(), o, a].filter(Boolean).join(`

`);
}
function R(t) {
  const e = `

${a}`;
  return t.endsWith(e) ? t.slice(0, -e.length).replace(h, "") : null;
}
function v({ menu: t = false }) {
  const e = r.jsx(d, { asChild: true, size: "sm", children: r.jsx("a", { href: "/pricing", children: "Unlock with Pro" }) });
  return r.jsxs("div", { "data-reference-export-lock": true, className: "space-y-2 border-b border-[var(--border-chrome)] p-3 font-Geist", children: [r.jsxs("p", { className: "flex items-center gap-2 text-sm font-medium", children: [r.jsx(l, { size: 16, "aria-hidden": "true" }), "References locked"] }), r.jsx("p", { className: "text-xs text-[var(--text-tertiary)]", children: "Downloads omit the reference list." }), t ? r.jsx(u, { asChild: true, children: e }) : e] });
}
export { v as R, j as a, g as b, w as c, R as d };
