import { b as C } from "./actionTypes.D4vLSApb.js";
import { g as _ } from "./getRoundingMethod.D0I6Z7xl.js";
import { c as E, d as N } from "./getTimezoneOffsetInMilliseconds.Cpx-VEGC.js";
import { d as F } from "./differenceInMilliseconds.BHLw5nDe.js";
import { d as S } from "./differenceInCalendarDays.BiRA6S_K.js";
import { f as A } from "./format.BgBhfe1j.js";
import { m as P, b as D, j as e, I as O, dP as B } from "./index.B4KJdnIm.js";
import { f as $ } from "./answerNavigation.BGkBS-Ga.js";
import { r as p, n as L, s as M, bq as k } from "./utils.B3KshGJL.js";
import { P as I, a as q, b as R } from "./popover.BQOmBcWv.js";
import { u as T } from "./useIsMobile.DBACiKZV.js";
import { s as G, g as K } from "./savedSearches.BdKtWZIP.js";
function U(s, n, o) {
  const a = F(s, n) / E;
  return _(o?.roundingMethod)(a);
}
function z(s, n, o) {
  const a = F(s, n) / N;
  return _(o?.roundingMethod)(a);
}
function ae(s) {
  const n = s.answer_style ? C(s.answer_style) : void 0;
  if (n) return n.label;
  if (!s.step_type || s.step_type === "answer") return "Search";
  const o = s.step_type.replace(/[_-]+/g, " ").trim();
  return o.charAt(0).toUpperCase() + o.slice(1);
}
function ie(s, n = /* @__PURE__ */ new Date()) {
  if (!s) return "";
  const o = new Date(s);
  if (Number.isNaN(o.getTime())) return "";
  const a = z(n, o);
  if (a < 1) return "Just now";
  if (a < 60) return `${a}m ago`;
  const i = S(n, o);
  return i === 0 ? `${U(n, o)}h ago` : i === 1 ? "Yesterday" : i < 7 ? `${i} days ago` : A(o, "MMM d, yyyy");
}
const H = 188;
function re({ row: s, source: n, redesigned: o = false }) {
  const [a, i] = p.useState(false), l = T() && o, [x, j] = p.useState({ alignOffset: 0, sideOffset: 4 }), m = p.useRef(null), [h, f] = p.useState(""), g = P(), c = D({ queryKey: n?.queryKey ?? G.preview(s.canvas_id), queryFn: () => (n?.load ?? K)(s.canvas_id), enabled: a, staleTime: 60 * 1e3 }), u = c.data?.follow_ups ?? [], b = u.map((t, r) => ({ ...t, index: r })).filter((t) => t.question.toLocaleLowerCase().includes(h.trim().toLocaleLowerCase())), y = e.jsxs("button", { ref: m, type: "button", "aria-label": `Follow ups for ${s.title}, ${s.follow_up_count}`, onClick: (t) => {
    t.stopPropagation(), l && (f(""), i(true));
  }, onKeyDown: (t) => t.stopPropagation(), className: l ? "relative flex items-center gap-1 rounded-[4px] border border-[#E3C3CC] bg-[#F6ECEF] px-2 py-1 font-Geist text-[11px] font-medium leading-none text-[#A53E5A] before:absolute before:-inset-y-2 before:inset-x-0 before:content-[''] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A53E5A]" : "flex h-4 shrink-0 items-center gap-0.5 rounded-full bg-[#F6ECEF] px-1 font-Geist text-[12px] font-medium leading-none text-[#A53E5A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A53E5A]", children: [s.follow_up_count > 0 && (l ? e.jsxs("span", { children: ["+", s.follow_up_count, " follow up", s.follow_up_count === 1 ? "" : "s"] }) : e.jsxs("span", { children: ["+", s.follow_up_count] })), e.jsx(L, { size: 12, "aria-hidden": true })] }), v = e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: `relative ${l ? "mb-4" : "mb-2"}`, children: [e.jsx(M, { size: 16, "aria-hidden": true, className: "pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-[#6B788E]" }), e.jsx(O, { "aria-label": "Search follow ups", placeholder: "Search follow ups", value: h, onChange: (t) => f(t.target.value), className: "h-[34px] rounded-[8px] border-[#DFE2E6] p-2 pl-[26px] font-Geist text-[12px] font-medium shadow-none placeholder:text-[#6B788E]" })] }), e.jsx("div", { className: `overflow-y-auto ${l ? "max-h-[45dvh]" : o ? "max-h-[166px]" : "max-h-[280px]"}`, children: c.isLoading ? e.jsx("p", { className: "p-2 text-[13px] text-[#5D6B82]", children: "Loading follow ups\u2026" }) : c.isError ? e.jsxs("p", { role: "alert", className: "p-2 text-[13px] text-[#A53E5A]", children: ["Couldn't load follow ups.", " ", e.jsx("button", { type: "button", className: "underline", onClick: () => c.refetch(), children: "Try again" })] }) : b.length === 0 ? e.jsx("p", { className: "p-2 text-[13px] text-[#5D6B82]", children: u.length ? "No matching follow ups" : "No follow ups yet" }) : b.map((t, r) => e.jsxs("button", { type: "button", onClick: () => {
    i(false), g($(`/answer/${encodeURIComponent(t.query_hash)}`, t.query_hash));
  }, className: `group flex w-full items-center gap-2 px-3 py-1 text-left text-[13px] leading-[1.8] text-[#091E42] hover:bg-[#F5F6F7] focus-visible:bg-[#F5F6F7] ${o && r === 0 ? "bg-[#F5F6F7]" : ""}`, children: [e.jsx("span", { className: "shrink-0 font-['Geist_Mono',monospace] text-[#98A1B0]", children: String(t.index + 1).padStart(2, "0") }), e.jsx("span", { className: "min-w-0 flex-1", children: t.question }), e.jsx(k, { size: 18, "aria-hidden": true, className: `shrink-0 group-hover:opacity-100 group-focus-visible:opacity-100 ${o && r === 0 ? "" : "opacity-0"}` })] }, t.query_hash)) }), e.jsx("button", { type: "button", onClick: () => {
    i(false), g(`/canvas/${s.canvas_id}`);
  }, className: `${l ? "mt-4" : "mt-2"} self-start rounded-[8px] bg-[#F6ECEF] px-4 py-2 font-Geist text-[12px] font-semibold text-[#A53E5A] hover:bg-[#E3C3CC]`, children: "Ask a follow up" })] });
  return l ? e.jsxs(e.Fragment, { children: [y, e.jsx("div", { onClick: (t) => t.stopPropagation(), onKeyDown: (t) => t.stopPropagation(), children: e.jsx(B, { open: a, onClose: () => i(false), title: "Follow ups", subtitle: s.title, bodyClassName: "gap-0 px-4 pt-3", children: v }) })] }) : e.jsxs(I, { open: a, onOpenChange: (t) => {
    const r = m.current, d = r?.closest('[role="row"]')?.getBoundingClientRect();
    if (t && o && r && d) {
      const w = r.getBoundingClientRect();
      j({ alignOffset: d.left + H - w.left, sideOffset: d.top - w.bottom });
    }
    i(t), t && f("");
  }, children: [e.jsx(q, { asChild: true, children: y }), e.jsxs(R, { "aria-label": "Follow ups", align: o ? "start" : "center", alignOffset: x.alignOffset, sideOffset: x.sideOffset, onClick: (t) => t.stopPropagation(), onKeyDown: (t) => t.stopPropagation(), className: "w-[375px] max-w-[calc(100vw-24px)] rounded-[4px] border-[#EBEDF0] bg-white px-2 pt-2 pb-3 font-Geist shadow-[0_2.08px_8px_1px_rgba(0,77,167,0.10)]", children: [e.jsxs("div", { className: "mb-3 flex h-[38px] items-center justify-between border-b border-[#DFE2E6] text-[14px] leading-[1.8]", children: [e.jsx("span", { className: "font-semibold text-[#091E42]", children: "Follow ups" }), e.jsx("span", { className: "font-medium text-[#5D6B82]", children: c.data ? u.length : s.follow_up_count })] }), v] })] });
}
export { re as S, ie as l, ae as s };
