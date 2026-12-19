import { fe as h, j as t, ff as C, fg as S, f6 as y, I as j, dP as g, e2 as w } from "./index.B4KJdnIm.js";
import { r as d } from "./utils.B3KshGJL.js";
import { c as k, D as E, a as b, b as L, e as I } from "./dropdown-menu.CmGA4bIr.js";
import { M as N } from "./maskIcon.wBCLiiiI.js";
import { u as v } from "./useIsMobile.DBACiKZV.js";
const M = 50, P = (e, o) => {
  const n = o.trim().toLowerCase(), s = (a) => h(a).toLowerCase().startsWith(n);
  return e.filter((a) => a.toLowerCase().includes(n) || h(a).toLowerCase().includes(n)).sort((a, u) => Number(s(u)) - Number(s(a))).slice(0, M);
};
function T({ name: e, size: o = 20, className: n }) {
  return t.jsx(N, { src: `/img/editor-icons/${e}.svg`, inset: "0", bleed: "0", size: o, className: n });
}
const f = { apa: "(Burns et al., 2022)", "modern-language-association": "(Burns et al.)", chicago: "(Burns et al. 2022)", "harvard-cite-them-right-11th-edition": "(Burns et al. 2022)", vancouver: "[1]", ieee: "[1]" }, D = w.map(({ id: e }) => e), A = (e) => e === "apa" ? "APA 7" : h(e), B = (e) => {
  (e.key.length === 1 || e.key === "Home" || e.key === "End") && e.stopPropagation();
};
function x({ globalStyle: e, onSelect: o, offersStyle: n = () => true, sheet: s = false }) {
  const [a, u] = d.useState(""), i = d.useSyncExternalStore(C, S), r = a.trim() !== "", p = D.filter(n), m = r ? P(i.styleIds.filter(n), a) : p.includes(e) ? p : [e, ...p];
  d.useEffect(() => {
    y();
  }, []);
  const c = s ? "button" : k;
  return t.jsxs(t.Fragment, { children: [t.jsx(j, { type: "search", "aria-label": "Search citation styles", placeholder: "Search all citation styles", className: "workspace-citation-style-search", value: a, onChange: (l) => u(l.target.value), onKeyDown: B, autoFocus: true }), r && i.loading && t.jsx("p", { role: "status", className: "workspace-citation-style-note", children: "Loading citation styles\u2026" }), r && i.failed && t.jsxs("p", { role: "status", className: "workspace-citation-style-note", children: ["Couldn\u2019t load all citation styles.", " ", t.jsx("button", { type: "button", onClick: () => void y(), children: "Retry" })] }), r && !i.loading && !i.failed && m.length === 0 && t.jsxs("p", { role: "status", className: "workspace-citation-style-note", children: ["No citation style matches \u201C", a.trim(), "\u201D."] }), t.jsx("div", { className: "workspace-citation-style-list", role: s ? "radiogroup" : void 0, "aria-label": s ? "Citation style" : void 0, children: m.map((l) => t.jsxs(c, { ...s ? { type: "button" } : {}, role: s ? "radio" : "menuitemradio", "aria-checked": l === e, ...s ? { onClick: () => o(l) } : { onSelect: () => o(l) }, children: [t.jsxs("span", { children: [A(l), f[l] && t.jsx("small", { children: f[l] })] }), t.jsx(T, { name: "tick-02", size: 20 })] }, l)) })] });
}
function O({ open: e, onClose: o, onCloseAutoFocus: n, ...s }) {
  return t.jsx(g, { open: e, onClose: o, onCloseAutoFocus: n, title: "Citation style", bodyClassName: "citation-style-sheet overflow-hidden", children: e && t.jsx(x, { ...s, sheet: true }) });
}
function H({ trigger: e, disabled: o, align: n = "end", sideOffset: s = 10, alignOffset: a = -11, ...u }) {
  const [i, r] = d.useState(false), p = v(640), m = (c) => {
    o || (u.onSelect(c), r(false));
  };
  return p ? t.jsxs(t.Fragment, { children: [d.cloneElement(e, { type: "button", "aria-haspopup": "dialog", "aria-expanded": i, onClick: (c) => {
    e.props.onClick?.(c), !o && !c.defaultPrevented && r(true);
  } }), t.jsx(O, { ...u, onSelect: m, open: i, onClose: () => r(false) })] }) : t.jsxs(E, { open: i, onOpenChange: (c) => r(c && !o), children: [t.jsx(b, { asChild: true, children: d.cloneElement(e, { type: "button" }) }), t.jsxs(L, { align: n, sideOffset: s, alignOffset: a, collisionPadding: 8, className: "editor-workspace-surface workspace-citation-style-menu max-w-[calc(100vw-1rem)]", children: [t.jsx(I, { className: "workspace-citation-style-heading", children: "Citation style" }), t.jsx(x, { ...u, onSelect: m })] })] });
}
export { H as C, T as E, x as a, O as b };
