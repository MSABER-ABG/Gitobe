import { dV as v, j as e, gS as i, B as N, fe as a } from "./index.B4KJdnIm.js";
import { R as k, Q as C } from "./utils.B3KshGJL.js";
import { C as w } from "./CitationStylePicker.D6ya8x6E.js";
const R = ({ label: n, compactUi: r = false, align: c = "end", buttonClassName: d = "", onStyleChange: m, updateGlobalOnSelect: f = true, selectedStyle: u, trigger: l, disabled: x = false }) => {
  const { globalStyle: y, setGlobalStyle: g, styleLocked: S, citationFormatting: h, offersStyle: b = () => true } = v(), s = u ?? y, t = S || h || x, j = (p) => {
    if (t) return;
    const o = p;
    f && g(o), m?.(o);
  };
  return e.jsx(w, { globalStyle: s, offersStyle: b, onSelect: j, disabled: t, align: c, sideOffset: 8, alignOffset: 0, trigger: l ? k.cloneElement(l, { disabled: t, title: t ? i : void 0 }) : e.jsxs(N, { disabled: t, title: t ? i : void 0, variant: "outline", size: "sm", className: `flex items-center justify-between px-3 py-2 text-sm font-medium bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-brandMaroon focus:ring-offset-2 transition-all duration-200 w-full sm:w-48 ${d}`, children: [e.jsxs("div", { className: "flex items-center min-w-0", children: [e.jsx(C, { className: "w-4 h-4 mr-2 flex-shrink-0" }), n && e.jsx("span", { className: "mr-2 hidden text-[var(--text-inactive-tab)] lg:inline", children: n }), e.jsx("span", { className: "truncate", children: r ? a(s) : `Style: ${a(s)}` })] }), e.jsx("svg", { className: "w-4 h-4 ml-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: e.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M19 9l-7 7-7-7" }) })] }) });
};
export { R as G };
