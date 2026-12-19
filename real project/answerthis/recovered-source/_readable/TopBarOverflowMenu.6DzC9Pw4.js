import { bc as x, a as y, m as C, dV as D, j as t, fe as w } from "./index.B4KJdnIm.js";
import { r as c, az as A } from "./utils.B3KshGJL.js";
import { D as M, a as k, b as N, c as u, d as O } from "./dropdown-menu.CmGA4bIr.js";
import { u as F } from "./useIsMobile.DBACiKZV.js";
import { a as R, b as T } from "./CitationStylePicker.D6ya8x6E.js";
const E = x()((s) => ({ routeActions: [], setRouteActions: (o) => s({ routeActions: o }), clearRouteActions: () => s({ routeActions: [] }) })), z = x()((s) => ({ open: false, setOpen: (o) => s({ open: o }) })), U = ({ className: s }) => {
  const { can: o } = y(), g = C(), { globalStyle: i, setGlobalStyle: b, styleLocked: h, citationFormatting: S, offersStyle: p } = D(), f = E((e) => e.routeActions), v = z((e) => e.setOpen), d = c.useRef(null), n = F(640), [j, l] = c.useState(false), [r, a] = c.useState(false), m = (e) => {
    b(e), a(false), l(false);
  };
  return t.jsxs(t.Fragment, { children: [t.jsxs(M, { open: j, onOpenChange: (e) => {
    l(e), e || a(false);
  }, children: [t.jsx(k, { asChild: true, children: t.jsx("button", { ref: d, className: `hit-target top-bar-overflow-button flex items-center justify-center rounded-lg text-[var(--sidebar-text-primary)] transition-colors hover:bg-[var(--bg-sidebar-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandMaroon ${s ?? ""}`, "aria-label": "More options", children: t.jsx(A, { size: 20 }) }) }), t.jsx(N, { align: "end", onCloseAutoFocus: (e) => {
    n && r && e.preventDefault();
  }, className: r && !n ? "editor-workspace-surface workspace-citation-style-menu" : "top-bar-overflow-menu w-56", children: r && !n ? t.jsx(R, { globalStyle: i, offersStyle: p, onSelect: m }) : t.jsxs(t.Fragment, { children: [t.jsx(u, { onSelect: () => o("concierge_support") ? v(true) : g("/contact-us"), children: "Contact Us" }), t.jsxs(u, { disabled: h || S, onSelect: (e) => {
    e.preventDefault(), a(true), n && l(false);
  }, children: ["Citation style", t.jsx("span", { className: "ml-auto pl-4 text-xs text-[var(--text-secondary)]", children: w(i) })] }), f.length > 0 && t.jsx(O, {}), f.map((e) => t.jsx(u, { onSelect: e.onSelect, className: e.destructive ? "text-[#D92D20] focus:text-[#D92D20]" : void 0, children: e.label }, e.id))] }) })] }), n && t.jsx(T, { open: r, onCloseAutoFocus: (e) => {
    e.preventDefault(), d.current?.focus();
  }, onClose: () => a(false), globalStyle: i, offersStyle: p, onSelect: m })] });
};
export { U as T, E as a, z as u };
