import { j as e, dP as x, D as f, e as j, f as p, g, h as w, B as c } from "./index.B4KJdnIm.js";
import { u as D } from "./backStack.0vqtxsY3.js";
import { r as d } from "./utils.B3KshGJL.js";
import { u as C } from "./useIsMobile.DBACiKZV.js";
const v = "(pointer: coarse) and (max-height: 500px)";
function l() {
  return typeof window.matchMedia == "function" && window.matchMedia(v).matches;
}
function E() {
  const t = C(), [o, n] = d.useState(l);
  return d.useEffect(() => {
    const s = () => n(l());
    return window.addEventListener("resize", s), () => window.removeEventListener("resize", s);
  }, []), t || o;
}
function B({ open: t, title: o, description: n, busy: s, onCancel: a, onConfirm: m, dialogProps: u }) {
  const r = E();
  D(r && t, () => s ? false : a());
  const i = e.jsxs("div", { className: "flex justify-end gap-2", children: [e.jsx(c, { variant: "outline", disabled: s, onClick: a, children: "Cancel" }), e.jsx(c, { variant: "destructive", disabled: s, onClick: m, children: "Delete" })] });
  return r ? e.jsxs(x, { open: t, onClose: a, title: o, bodyClassName: "px-4", children: [e.jsx("p", { className: "mb-4 text-sm text-muted-foreground", children: n }), i] }) : e.jsx(f, { open: t, onOpenChange: (h) => !h && a(), children: e.jsxs(j, { className: "font-Geist sm:max-w-md", ...u, children: [e.jsxs(p, { children: [e.jsx(g, { children: o }), e.jsx(w, { children: n })] }), i] }) });
}
export { B as D, E as u };
