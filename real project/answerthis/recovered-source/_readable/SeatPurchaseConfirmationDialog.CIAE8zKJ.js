import { j as a, y as r, bj as F, g as D, bY as _, bP as $, bQ as A, bR as B, bS as P, hO as S, aJ as g, bT as O, bu as R, bv as M, co as b, D as T, e as I, h as L, cj as j } from "./index.B4KJdnIm.js";
import { aK as G, r as v, X as C, n as H, d as q, l as y } from "./utils.B3KshGJL.js";
import { A as U, u as Y } from "./UserAvatar.CkM2VS6q.js";
import { h as z, b as Q, c as J, d as K, g as V, e as W } from "./settingsStyles.CoYZhVn6.js";
import { P as X, a as Z, b as ee } from "./popover.BQOmBcWv.js";
import { u as ae } from "./useIsMobile.DBACiKZV.js";
function pe({ className: e, ...t }) {
  return a.jsx("div", { className: r("min-w-0 rounded-xl border border-[#DFE2E6] bg-white font-Geist md:rounded-2xl", e), ...t });
}
function we({ className: e, ...t }) {
  return a.jsx("div", { className: r("flex min-w-0 flex-col gap-3 border-b border-[#EBEDF0] p-4 last:border-b-0 md:flex-row md:items-center md:justify-between md:gap-6", e), ...t });
}
function ve({ children: e, className: t, icon: s = a.jsx(G, { className: "h-5 w-5 shrink-0 fill-[#98A1B0] text-white" }), ...o }) {
  return a.jsxs("div", { className: r("flex min-w-0 items-start gap-3 rounded-xl bg-[#F5F6F7] p-4 font-Geist text-sm leading-[1.8] tracking-[-0.01em] text-[#354764]", t), ...o, children: [s, a.jsx("div", { className: "min-w-0 break-words", children: e })] });
}
function Ce(e) {
  return a.jsxs(a.Fragment, { children: ["Resume it in", " ", a.jsx("button", { type: "button", onClick: e.onOpen, className: z, children: "Plan and billing" }), " ", e.purpose, "."] });
}
const te = v.forwardRef(({ className: e, ...t }, s) => a.jsx(F, { ref: s, className: r("h-5 w-[37.7px] data-[state=checked]:bg-[#A53E5A] data-[state=unchecked]:bg-[#DFE2E6] [&>span]:h-4 [&>span]:w-4 [&>span]:data-[state=checked]:translate-x-[17.7px]", e), ...t }));
te.displayName = "SettingsToggle";
function se({ plan: e, className: t }) {
  return a.jsxs("span", { className: r("inline-flex items-center gap-2 text-[13px] text-[#091E42]", t), children: [a.jsx("span", { "aria-hidden": true, className: r("h-2 w-2 shrink-0 rounded-full", e === "Research" ? "bg-[#2196F3]" : e === "Free" ? "bg-[#C2C7D0]" : e === "Pro" ? "bg-[#D9D9D9]" : "bg-[#A53E5A]") }), e] });
}
function ye(e) {
  return a.jsx("span", { className: r("flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full font-semibold", e.className), children: a.jsx(U, { photoUrl: e.photoUrl, alt: e.alt, children: e.initials }) });
}
function ne(e) {
  return a.jsx($, { open: e.open, onOpenChange: e.onOpenChange, children: a.jsx(A, { "aria-describedby": void 0, overlayClassName: r(P, "z-[100002]"), className: r(B, "z-[100002] mt-0 rounded-t-[16px] border-0 font-Geist", e.className), children: e.children }) });
}
function ie({ icon: e }) {
  return a.jsx("span", { className: "shrink-0 rounded-[9.78px] bg-[#F6ECEF] p-[12.22px]", children: a.jsx(e, { "aria-hidden": true, className: "h-[19.56px] w-[19.56px] text-[#A53E5A]" }) });
}
function le(e) {
  return a.jsxs("div", { className: "flex items-center justify-between gap-3", children: [a.jsxs("div", { className: "flex min-w-0 items-center gap-2.5", children: [e.icon && a.jsx(ie, { icon: e.icon }), a.jsx(D, { className: "text-base font-semibold leading-[1.5] text-black [overflow-wrap:anywhere]", children: e.title })] }), a.jsx(_, { "aria-label": "Close", disabled: e.busy, className: "shrink-0 text-black", children: a.jsx(C, { className: "h-5 w-5" }) })] });
}
const re = (e) => e.roster ?? e.seat_holders ?? [], Ee = (e) => re(e).map((t) => t.email.toLowerCase());
function ke(e) {
  return e.map((t) => ({ key: `seat-${t.id}`, email: t.email, name: `${t.firstName} ${t.lastName}`.trim(), photoUrl: t.photo_url, seat: t }));
}
function Fe(e, t) {
  const s = t.trim().toLowerCase();
  return !s || `${e.name} ${e.email}`.toLowerCase().includes(s);
}
const oe = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/;
function De(e) {
  const t = [], s = [];
  for (const o of e.split(/[\s,;]+/)) {
    const c = o.trim().toLowerCase();
    if (!c) continue;
    const l = oe.test(c) ? t : s;
    l.includes(c) || l.push(c);
  }
  return { valid: t, invalid: s };
}
const f = (e, t, s) => `${e} ${e === 1 ? t : s}`, _e = (e) => {
  const t = e.split(/[\s@._+]/)[0] ?? e;
  return t[0]?.toUpperCase() + t.slice(1);
}, $e = (e) => e.name?.trim() || e.email, Ae = (e) => Y(e.replace(/[@.]+/g, " ")), N = ["max", "research", "paid"], p = (e, t, s) => e === "unlimited" ? `unlimited ${t}` : `${e} ${t}${s ? " a month" : ""}`;
function ce(e, t = false) {
  const s = S[e];
  return s ? [p(s.maxQueriesPerMonth, "Max queries", t), p(s.slrPerMonth, "reviews", t)] : [];
}
const E = (e) => e === "yearly" ? "year" : "month", k = (e) => e.unit_amount !== void 0 && e.currency ? b(e.unit_amount, e.currency, true) : null;
function w(e, t) {
  const s = k(e), o = ce(e.tier).join(", ");
  return [s && `${s} a ${E(t)}.`, o].filter(Boolean).join(" ");
}
function Be(e) {
  const t = ae(), [s, o] = v.useState(false), c = e.open ?? s, l = (n) => {
    o(n), e.onOpenChange?.(n);
  }, u = [...e.choices].sort((n, m) => N.indexOf(n.tier) - N.indexOf(m.tier)), d = (n) => {
    l(false), (n !== e.value || e.reselectable) && e.onChange(n);
  }, x = a.jsxs("button", { type: "button", "aria-label": `${e.title}: ${g(e.value)}`, onClick: t ? () => l(true) : void 0, className: "inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#DFE2E6] bg-white px-1.5 py-1 hover:bg-[#F5F6F7]", children: [a.jsx(se, { plan: g(e.value), className: "font-medium leading-[1.5] tracking-[-0.01em]" }), a.jsx(H, { "aria-hidden": true, className: "h-[18px] w-[18px] text-[#091E42]" })] }), i = e.footer && a.jsx("p", { className: "border-t border-[#DFE2E6] pt-3 text-xs leading-[1.8] text-[#505F79]", children: e.footer });
  return t ? a.jsxs(a.Fragment, { children: [x, a.jsxs(ne, { open: c, onOpenChange: l, className: "gap-3 p-3 pb-[calc(12px+env(safe-area-inset-bottom))]", children: [a.jsxs("div", { className: "flex items-center justify-between", children: [a.jsx(O, { className: "text-base font-semibold leading-[1.5] text-black", children: e.title }), a.jsx("button", { type: "button", "aria-label": "Close", onClick: () => l(false), children: a.jsx(C, { className: "h-5 w-5" }) })] }), a.jsx(R, { value: e.value, onValueChange: (n) => d(n), className: "gap-1", children: u.map((n) => a.jsxs("label", { className: r("flex cursor-pointer items-start gap-2 rounded-lg px-2 py-1.5", n.tier === e.value && "bg-[#F5F6F7] py-2.5"), children: [a.jsx(M, { value: n.tier, onClick: () => n.tier === e.value && d(n.tier), className: "mt-[3px] h-4 w-4 border-[0.667px] border-[#A6AEBB] bg-white shadow-none data-[state=checked]:border-[#A53E5A] data-[state=checked]:shadow-[inset_0_0_0_4px_#A53E5A] [&_svg]:hidden" }), a.jsxs("span", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [a.jsx("span", { className: "text-sm font-semibold leading-[1.5] tracking-[-0.01em] text-[#091E42]", children: g(n.tier) }), a.jsx("span", { className: "text-xs leading-[1.8] text-[#505F79]", children: w(n, e.interval) })] }), a.jsx("span", { className: "text-sm font-semibold leading-[1.5] tracking-[-0.01em] text-[#091E42]", children: k(n) })] }, n.tier)) }), i] })] }) : a.jsxs(X, { open: c, onOpenChange: l, children: [a.jsx(Z, { asChild: true, children: x }), a.jsxs(ee, { align: "start", className: "z-[100002] flex w-[286px] flex-col gap-2 rounded-lg border-[#EBEDF0] p-2 font-Geist shadow-[0_2.08px_8px_1px_rgba(0,77,167,0.1)]", children: [a.jsx("div", { role: "menu", "aria-label": e.title, className: "flex flex-col gap-1", children: u.map((n) => {
    const m = n.tier === e.value;
    return a.jsxs("button", { type: "button", role: "menuitemradio", "aria-checked": m, onClick: () => d(n.tier), className: r("flex items-start gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-[#F5F6F7]", m && "bg-[#F5F6F7]"), children: [a.jsx(q, { "aria-hidden": true, className: r("mt-0.5 h-4 w-4 shrink-0 text-[#141B34]", !m && "invisible") }), a.jsxs("span", { className: "flex min-w-0 flex-col gap-1", children: [a.jsx("span", { className: "text-sm font-medium leading-[1.5] tracking-[-0.01em] text-[#091E42]", children: g(n.tier) }), a.jsx("span", { className: "text-xs leading-[1.8] text-[#505F79]", children: w(n, e.interval) })] })] }, n.tier);
  }) }), i] })] });
}
const de = 864e5, me = (e) => e ? e[0].toUpperCase() + e.slice(1) : "Card", xe = a.jsx("hr", { className: "w-full border-[#DFE2E6]" });
function ue(e) {
  const { quote: t } = e, s = (i) => b(i, t.currency, true), o = e.people ?? t.additional_seats_added ?? 1, c = e.interval ?? t.interval ?? "monthly", l = t.period_end, u = t.proration_amount > 0, d = t.recurring_delta_cents, x = [];
  if (u) {
    const i = l ? Math.max(1, Math.ceil((Date.parse(l) - Date.now()) / de)) : 0;
    x.push(a.jsxs("div", { className: "flex items-start justify-between gap-4", children: [a.jsxs("div", { className: "flex flex-col gap-1", children: [a.jsx("span", { className: "text-[13.5px] font-semibold leading-[1.8] tracking-[-0.01em] text-[#091E42]", children: "Pay today" }), a.jsxs("span", { className: "text-xs leading-[1.8] tracking-[-0.01em] text-[#42526D]", children: [f(o, "person", "people"), " ", l ? `for the ${f(i, "day", "days")} left until ${j(l)}` : "for the rest of this billing period"] })] }), a.jsx("span", { className: "text-sm font-semibold leading-[1.8] tracking-[-0.01em] text-[#091E42]", children: s(t.proration_amount) })] }, "today"));
  }
  if (d !== void 0) {
    const i = e.currentBillCents, n = i !== void 0 ? `Your ${c} bill${l ? ` from ${j(l)}` : ""}` : `Then each ${E(c)}, on top of your current bill`, m = i !== void 0 ? `Now ${s(i)}, then ${s(i + d)}` : t.lines?.filter((h) => h.add > 0).map((h) => `${h.add} ${g(h.tier)} \xD7 ${s(h.unit_amount)}`).join(" + ");
    x.push(a.jsxs("div", { className: "flex items-start justify-between gap-4", children: [a.jsxs("div", { className: "flex flex-col text-xs leading-[1.8] tracking-[-0.01em] text-[#42526D]", children: [a.jsxs("span", { children: [n, t.has_discount && a.jsx("span", { className: "text-[#7A8699]", children: ", before discounts" })] }), m && a.jsx("span", { children: m })] }), a.jsx("span", { className: "text-[13px] font-medium leading-[1.8] tracking-[-0.01em] text-[#091E42]", children: i !== void 0 ? s(i + d) : `+${s(d)}` })] }, "recurring"));
  }
  return e.showCard && u && t.card !== void 0 && x.push(a.jsxs("div", { className: "flex items-center justify-between gap-4", children: [a.jsx("span", { className: "text-sm leading-[1.5] text-[#6B788E]", children: "Card" }), a.jsx("span", { className: "flex items-center gap-2 text-sm font-medium leading-[1.5] text-[#091E42]", children: t.card ? a.jsxs(a.Fragment, { children: [a.jsx(y, { "aria-hidden": true, className: "h-5 w-5 text-[#6B788E]" }), me(t.card.brand), " \u2022\u2022\u2022\u2022 ", t.card.last4] }) : "You\u2019ll pay on Stripe" })] }, "card")), a.jsx(a.Fragment, { children: x.flatMap((i, n) => n ? [a.jsx("hr", { className: "w-full border-[#DFE2E6]" }, `rule-${n}`), i] : [i]) });
}
const Pe = (e) => {
  const { preview: t } = e, s = (t?.proration_amount ?? 0) > 0, o = t ? e.primaryLabel ?? (s ? `Pay ${b(t.proration_amount, t.currency, true)}` : "Confirm") : "";
  return a.jsx(T, { open: e.open, onOpenChange: e.onOpenChange, children: a.jsxs(I, { showCloseButton: false, overlayClassName: J, className: Q, children: [a.jsx(le, { icon: y, title: e.title ?? `Add ${f(t?.additional_seats_added ?? 0, "seat", "seats")}?`, busy: e.isConfirming }), t && a.jsxs("div", { className: "flex flex-col gap-6", children: [e.notice && a.jsx("p", { role: "alert", className: "rounded-xl bg-[#FFFAEB] px-4 py-3 text-sm leading-[1.5] tracking-[-0.01em] text-[#B54708]", children: e.notice }), a.jsx(L, { className: e.summary ? "text-[13px] leading-[1.8] text-[#15294B]" : "sr-only", children: e.summary ?? "Review the charge before you pay." }), a.jsxs("div", { className: "flex flex-col gap-2", children: [a.jsx(ue, { quote: t, people: e.people, interval: e.interval, currentBillCents: e.currentBillCents, showCard: true }), e.note && a.jsxs(a.Fragment, { children: [xe, a.jsx("p", { className: "text-[12.5px] leading-[1.8] text-[#15294B]", children: e.note })] })] }), e.blockedReason && a.jsx("p", { className: "rounded-xl bg-[#F5F6F7] p-4 text-sm leading-[1.8] tracking-[-0.01em] text-[#42526D]", children: e.blockedReason }), a.jsxs("div", { className: "flex gap-2", children: [!e.blockedReason && a.jsx("button", { type: "button", onClick: e.onConfirm, disabled: e.isConfirming, className: r(V, K), children: e.isConfirming ? s ? "Paying\u2026" : "Saving\u2026" : o }), a.jsx("button", { type: "button", onClick: () => e.onOpenChange(false), disabled: e.isConfirming, className: W, children: e.blockedReason ? "Close" : e.cancelLabel ?? "Cancel" })] })] })] }) });
};
export { ie as I, ye as P, Ce as R, pe as S, Be as a, se as b, le as c, Pe as d, ve as e, _e as f, f as g, ue as h, ne as i, me as j, Ee as k, re as l, $e as m, ke as n, Fe as o, De as p, ce as q, E as r, Ae as s, we as t, te as u };
