import { j as e, B as d, bc as G, m as K, u as L } from "./index.B4KJdnIm.js";
import { r as s } from "./utils.B3KshGJL.js";
import { P as B, c as O, b as _, d as $ } from "./popover.BQOmBcWv.js";
import { T as U, a as Y, b as H, c as M } from "./tooltip.C-FHDv81.js";
import { p as q } from "./profileHelpers.CqvzsRjb.js";
import { u as J } from "./useResearcherProfile.Cym5NDwC.js";
import { S } from "./sidebarIcons.C3jZP0_U.js";
class ne extends s.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidUpdate(a) {
    this.state.failed && a.resetKey !== this.props.resetKey && this.setState({ failed: false });
  }
  render() {
    return this.state.failed ? e.jsxs("div", { role: "alert", className: "py-4 text-sm text-[var(--text-secondary)]", children: ["Could not display ", this.props.label, ".", e.jsx(d, { variant: "ghost", size: "sm", onClick: () => this.setState({ failed: false }), children: "Retry" })] }) : this.props.children;
  }
}
const j = "answerthis-upgrade-banner-dismissed";
function Q() {
  try {
    return localStorage.getItem(j) === "true";
  } catch {
    return false;
  }
}
const le = G((r) => ({ dismissed: Q(), dismiss: () => {
  try {
    localStorage.setItem(j, "true");
  } catch {
  }
  r({ dismissed: true });
} })), P = (r) => `sidebar-profile-callout-seen:${r}`, N = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
function V(r) {
  if (r === void 0 || N.has(String(r))) return true;
  try {
    return localStorage.getItem(P(r)) === "true";
  } catch {
    return false;
  }
}
function W(r) {
  if (r !== void 0) {
    try {
      localStorage.setItem(P(r), "true");
    } catch {
      N.add(String(r));
    }
    h.forEach((a) => a());
  }
}
function X(r) {
  return h.add(r), window.addEventListener("storage", r), () => {
    h.delete(r), window.removeEventListener("storage", r);
  };
}
function Z(r) {
  const a = s.useSyncExternalStore(X, () => V(r)), u = s.useCallback(() => W(r), [r]);
  return [a, u];
}
const y = "/researcher-profile";
function ce({ account: r, isMobile: a, calloutAllowed: u, onOpen: k, onCalloutOpenChange: n }) {
  const E = K(), i = L().pathname === y, { data: t, isFetched: C } = J(r), v = !!t && t.done >= t.total, f = t ? !v : C, [R, l] = Z(r), [z, I] = s.useState(false), p = s.useRef(null), [D, T] = s.useState(false);
  s.useEffect(() => {
    const o = p.current;
    if (!o || typeof ResizeObserver > "u") return;
    const w = new ResizeObserver(([F]) => T(F.contentRect.width > 0));
    return w.observe(o), () => w.disconnect();
  }, [f]), s.useEffect(() => {
    i && l();
  }, [i, l]);
  const c = f && D && u && !R && !z && !i;
  s.useEffect(() => {
    n?.(c);
  }, [c, n]), s.useEffect(() => () => n?.(false), [n]);
  const b = s.useRef(null), g = () => {
    b.current?.contains(document.activeElement) && p.current?.focus();
  }, m = () => {
    l(), E(y), k();
  }, A = t && t.total > 0 ? Math.min(100, t.done / t.total * 100) : 0, x = t && q(t.steps);
  return v ? e.jsxs(d, { variant: "ghost", size: "sm", onClick: m, "aria-current": i ? "page" : void 0, className: `w-full justify-start rounded-sm border font-Geist text-[13px] font-normal leading-[1.5] tracking-[-0.13px] [@media(pointer:coarse)]:min-h-11 ${a ? "h-8 gap-2 px-1" : "h-10 gap-3 px-[10px]"} ${i ? "border-[var(--sidebar-border)] bg-[var(--bg-sidebar-active)] text-[var(--sidebar-text-primary)]" : "border-transparent text-[var(--sidebar-text-nav)] hover:bg-[var(--bg-sidebar-hover)] hover:text-[var(--sidebar-text-primary)]"}`, children: [e.jsx(S, { name: "profile", size: a ? 16 : 18 }), "Profile"] }) : f ? e.jsxs(B, { open: c, onOpenChange: (o) => !o && I(true), children: [e.jsx(U, { delayDuration: 300, children: e.jsxs(Y, { open: x && !c ? void 0 : false, children: [e.jsx(H, { asChild: true, children: e.jsx(O, { asChild: true, children: e.jsxs("button", { ref: p, type: "button", onClick: m, className: "flex w-full items-center gap-2 rounded-xl bg-[var(--bg-primary)] p-3 text-left font-Geist [box-shadow:var(--editor-filter-shadow)] hover:bg-[var(--bg-sidebar-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)]", children: [e.jsx("span", { className: "flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-md bg-[var(--color-pure-black)] text-white", children: e.jsx(S, { name: "profile", size: 15 }) }), e.jsxs("span", { className: "flex min-w-0 flex-1 flex-col gap-[5px]", children: [e.jsxs("span", { className: "flex items-center gap-1", children: [e.jsx("span", { className: "text-[13px] font-medium leading-[1.5] text-[var(--color-pure-black)]", children: "Profile" }), e.jsx("span", { className: "flex h-[18px] items-center rounded-full bg-[var(--citation-pill-bg)] px-2 text-[11px] font-medium leading-none text-[var(--accent-primary)]", children: "New" })] }), e.jsx("span", { className: "truncate text-[12px] leading-[1.5] text-[var(--text-inactive-tab)]", children: "Promote yourself as a researcher" }), e.jsx("span", { className: "h-1 overflow-hidden rounded-full bg-[var(--citation-pill-bg)]", ...t && { role: "progressbar", "aria-label": "Profile completion", "aria-valuemin": 0, "aria-valuemax": t.total, "aria-valuenow": t.done, "aria-valuetext": x }, children: e.jsx("span", { className: "block h-full rounded-full bg-[var(--accent-primary)]", style: { width: `${A}%` } }) })] })] }) }) }), e.jsx(M, { side: "top", className: "z-[1000] max-w-[240px] font-Geist", children: x })] }) }), e.jsxs(_, { ref: b, "data-sidebar-overlay": "restores-focus", side: "right", sideOffset: 12, "aria-label": "Your profile lives here now", onOpenAutoFocus: (o) => o.preventDefault(), onEscapeKeyDown: g, className: "z-[1000] w-[309px] rounded-xl border-0 bg-[var(--color-pure-black)] p-4 font-Geist text-white shadow-none", children: [e.jsx($, { width: 14, height: 8, className: "fill-black" }), e.jsx("p", { className: "text-[14px] font-semibold leading-[1.8]", children: "Your profile lives here now" }), e.jsx("p", { className: "mt-1 text-[13px] leading-[1.8] text-white/75", children: "Finish it whenever you like. It stays here until it is done." }), e.jsxs("div", { className: "mt-4 flex gap-2", children: [e.jsx(d, { variant: "outline", onClick: m, className: "rounded-lg border-[var(--border-chrome)] bg-white px-4 text-[14px] font-medium tracking-[-0.14px] text-black [box-shadow:var(--tour-button-shadow)] hover:bg-[var(--bg-sidebar-hover)] focus-visible:ring-2 focus-visible:ring-[var(--accent-primary-light)]", children: "Finish it now" }), e.jsx(d, { variant: "outline", onClick: () => {
    g(), l();
  }, className: "rounded-lg border-[var(--border-chrome)] bg-transparent px-4 text-[14px] font-medium tracking-[-0.14px] text-white shadow-none hover:bg-white/10 hover:text-white focus-visible:ring-white", children: "Got it" })] })] })] }) : null;
}
export { y as P, ce as S, ne as a, Z as b, le as u };
