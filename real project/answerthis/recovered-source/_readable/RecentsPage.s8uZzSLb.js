import { bO as pe, j as e, bP as Y, bQ as X, bR as Pe, bS as J, bT as Be, bu as Le, b as ue, bD as P, bv as Ge, C as Z, bU as O, bV as Ie, bW as Oe, m as ee, I as qe, bX as me, D as ze, e as Ke, g as He, h as Ue, bY as Qe, A as D, c as We, av as Ve, ak as fe, u as Ye, l as Xe, ar as Je, bZ as Ze, i as et, b_ as tt } from "./index.B4KJdnIm.js";
import { r as g, aF as st, X as be, aG as z, n as at, az as ge, s as te, d as nt, a2 as je, I as ye, S as ve, aH as Ne, A as rt } from "./utils.B3KshGJL.js";
import { u as lt } from "./useFilterOpened.BskHtu0y.js";
import { P as ot, a as it, b as ct } from "./popover.BQOmBcWv.js";
import { s as K, l as se, S as dt } from "./SavedSearchFollowUps.DuDcxbFF.js";
import { u as ae } from "./useIsMobile.DBACiKZV.js";
import { S as xt } from "./ShareDialog.DRPnFZBr.js";
import { a as ht } from "./slrPaths.e8HV5PGA.js";
import { u as pt } from "./useElementWidth.N6miJ1Z3.js";
import { R as we, T as re, a as Ce, S as Se, M as L, b as ut, c as le, C as H, d as mt } from "./RecentsShareDialog.BPXxV79k.js";
import { r as ke, c as W, h as Ee, S as Fe, f as ft, a as ne } from "./ShareOpensPill.DopIB3Oe.js";
import { f as bt } from "./answerNavigation.BGkBS-Ga.js";
import { C as gt } from "./CreateProjectPopup.pDt9cf7k.js";
import { u as jt } from "./useCreateProject.DuegJgxH.js";
import { u as yt, f as vt } from "./useProjectTree.BauNg0-I.js";
import { D as Nt, a as wt, b as Ct, c as G } from "./dropdown-menu.CmGA4bIr.js";
import { d as St } from "./chatHistoryApi.Bw5eBQ4K.js";
import { s as kt } from "./savedSearches.BdKtWZIP.js";
import { T as Et, a as Ft, b as At } from "./tabs.DU21cn_S.js";
import "./vendor.GQQ2lcjK.js";
import "./onboardingSession.BvFeQ556.js";
import "./index.Bh2LZS88.js";
import "./floating-ui.react-dom.B3eOTRf6.js";
import "./floating-ui.dom.BdpzZI4y.js";
import "./actionTypes.D4vLSApb.js";
import "./getRoundingMethod.D0I6Z7xl.js";
import "./getTimezoneOffsetInMilliseconds.Cpx-VEGC.js";
import "./differenceInMilliseconds.BHLw5nDe.js";
import "./differenceInCalendarDays.BiRA6S_K.js";
import "./format.BgBhfe1j.js";
import "./en-US.3LvP7pCn.js";
import "./PeopleAccessPanel.CZlhXjnU.js";
import "./textarea.BopR_LSz.js";
import "./emailAddress.DcAT7Wlu.js";
import "./select.DdhLulEy.js";
import "./index.D17hSi50.js";
import "./UserAvatar.CkM2VS6q.js";
import "./copyText.Ci7iuZoE.js";
import "./useCopiedFlag.2RwihcL0.js";
const _t = [{ value: "any", label: "Any time" }, { value: "today", label: "Today" }, { value: "yesterday", label: "Yesterday" }, { value: "last_7_days", label: "Last 7 days" }, { value: "last_30_days", label: "Last 30 days" }], oe = (t) => JSON.stringify([t.answer_style, t.step_type]), U = (t, s) => t.some((l) => oe(l) === oe(s)), Ae = "shrink-0 shadow-none focus-visible:ring-[#A53E5A]", _e = (t) => `flex h-8 w-full shrink-0 cursor-pointer items-center gap-2 rounded-[4px] px-2 ${t ? "bg-[#F5F6F7]" : "hover:bg-[#F5F6F7]"}`, ie = () => e.jsx("div", { className: "h-px shrink-0 bg-[#DFE2E6]", "aria-hidden": true });
function V({ title: t, children: s }) {
  return e.jsxs("div", { role: "group", "aria-label": t, className: "shrink-0 px-4", children: [e.jsx("p", { className: "mb-[13px] font-Geist text-[12px] font-semibold text-[#A6AEBB]", children: t }), e.jsx("div", { className: "flex flex-col gap-1", children: s })] });
}
function De({ label: t, count: s, icon: l }) {
  return e.jsxs(e.Fragment, { children: [l, e.jsx("span", { className: "min-w-0 flex-1 truncate font-Geist text-[14px] tracking-[-0.14px] text-black", title: t, children: t }), s !== void 0 && e.jsx("span", { className: "font-Geist text-[12px] font-semibold text-[#A6AEBB]", children: s })] });
}
function ce({ label: t, count: s, icon: l, checked: r, onToggle: i }) {
  return e.jsxs("label", { className: _e(r), children: [e.jsx(Z, { "aria-label": t, checked: r, onCheckedChange: i, className: `${Ae} rounded-[4px] border-[#7A8699] bg-white data-[state=checked]:border-[#98A1B0] data-[state=checked]:bg-[#A53E5A] data-[state=checked]:text-white [&_svg]:h-3 [&_svg]:w-3` }), e.jsx(De, { label: t, count: s, icon: l })] });
}
function Dt({ value: t, label: s, checked: l }) {
  return e.jsxs("label", { className: _e(l), children: [e.jsx(Ge, { value: t, "aria-label": s, className: `${Ae} flex items-center justify-center border-[0.667px] border-[#A6AEBB] bg-white after:hidden after:h-2 after:w-2 after:rounded-full after:bg-white data-[state=checked]:border-[#A53E5A] data-[state=checked]:bg-[#A53E5A] data-[state=checked]:after:block [&_svg]:hidden` }), e.jsx(De, { label: s })] });
}
function Rt({ scope: t, open: s, pending: l, setPending: r }) {
  const i = ue({ queryKey: P.facets(t), queryFn: () => Ie(t), enabled: s && !!t.workspaceId });
  if (i.isError) return e.jsxs("p", { role: "alert", className: "px-4 font-Geist text-sm text-[#A53E5A]", children: ["Couldn't load filters.", " ", e.jsx("button", { type: "button", className: "underline", onClick: () => i.refetch(), children: "Try again" })] });
  if (!i.data) return e.jsx("p", { className: "px-4 font-Geist text-sm text-[#5D6B82]", children: "Loading filters\u2026" });
  const x = /* @__PURE__ */ new Map();
  for (const { count: n, ...o } of i.data.types) {
    const c = K(o), f = x.get(c) ?? { types: [], count: 0 };
    f.types.push(o), f.count += n, x.set(c, f);
  }
  const p = (n) => r((o) => {
    const c = n.every((f) => U(o.types, f));
    return { ...o, types: [...o.types.filter((f) => !U(n, f)), ...c ? [] : n] };
  }), u = (n) => r((o) => ({ ...o, projectIds: o.projectIds.includes(n) ? o.projectIds.filter((c) => c !== n) : [...o.projectIds, n] }));
  return e.jsxs(e.Fragment, { children: [i.data.projects.length > 0 && e.jsxs(e.Fragment, { children: [e.jsx(V, { title: "Filter by project", children: i.data.projects.map((n) => e.jsx(ce, { label: n.name, count: n.count, icon: e.jsx(z, { size: 16, className: "shrink-0 text-black", "aria-hidden": true }), checked: l.projectIds.includes(n.id), onToggle: () => u(n.id) }, n.id)) }), e.jsx(ie, {})] }), x.size > 0 && e.jsxs(e.Fragment, { children: [e.jsx(V, { title: "Filter by type", children: [...x].map(([n, o]) => e.jsx(ce, { label: n, count: o.count, checked: o.types.every((c) => U(l.types, c)), onToggle: () => p(o.types) }, n)) }), e.jsx(ie, {})] })] });
}
function Mt({ Title: t, scope: s, open: l, pending: r, setPending: i, onClose: x, onConfirm: p, onClear: u }) {
  return e.jsxs("div", { className: "flex max-h-[inherit] min-h-0 flex-col pt-2", children: [e.jsxs("div", { className: "flex items-center justify-between border-b border-[#DFE2E6] px-4 py-3", children: [e.jsx(t, { className: "font-Geist text-[16px] font-semibold tracking-[-0.16px] text-black", children: "Filter" }), e.jsx("button", { type: "button", "aria-label": "Close filters", onClick: x, className: "text-black hover:text-[#A53E5A]", children: e.jsx(be, { size: 24, "aria-hidden": true }) })] }), e.jsxs("div", { className: "flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto py-2", children: [e.jsx(Rt, { scope: s, open: l, pending: r, setPending: i }), e.jsx(V, { title: "Last activity", children: e.jsx(Le, { "aria-label": "Last activity", value: r.activity, onValueChange: (n) => i((o) => ({ ...o, activity: n })), className: "gap-1", children: _t.map((n) => e.jsx(Dt, { ...n, checked: r.activity === n.value }, n.value)) }) })] }), e.jsxs("div", { className: "flex h-12 shrink-0 items-center justify-between border-t border-[#EBEDF0] bg-[#F5F6F7] px-[13px]", children: [e.jsx("button", { type: "button", onClick: u, className: "h-8 font-Geist text-[14px] font-medium text-black hover:text-[#A53E5A]", children: "Clear" }), e.jsx("button", { type: "button", onClick: p, className: "h-8 rounded-[8px] border border-[#C2C7D0] bg-[#A53E5A] px-4 font-Geist text-[14px] font-medium text-white hover:bg-[var(--accent-primary-dim)]", children: "Show result" })] })] });
}
function Tt({ scope: t, value: s, onChange: l }) {
  const r = ae(), [i, x] = g.useState(false);
  lt(i, s.types.length + s.projectIds.length + +(s.activity !== "any"));
  const [p, u] = g.useState(s), n = pe(s), o = (h) => {
    h && u(s), x(h);
  }, c = (h) => {
    l(h), x(false);
  }, f = (h) => e.jsx(Mt, { Title: h, scope: t, open: i, pending: p, setPending: u, onClose: () => x(false), onConfirm: () => c(p), onClear: () => c(O) }), N = (h) => e.jsxs("button", { type: "button", "aria-label": n ? "Filter, active" : "Filter", onClick: h, className: r ? `flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#DFE2E6] ${n ? "bg-[#F6ECEF] text-[#A53E5A]" : "bg-white text-black"}` : `flex items-center gap-1 rounded-[4px] py-1 font-Geist text-[12px] font-medium leading-[1.2] tracking-[-0.12px] ${n ? "bg-[#F6ECEF] text-[#A53E5A]" : "text-black hover:bg-[#F5F6F7]"}`, children: [e.jsx(st, { size: 20, "aria-hidden": true }), !r && "Filter"] });
  return r ? e.jsxs(e.Fragment, { children: [N(() => o(true)), e.jsx(Y, { open: i, onOpenChange: o, children: e.jsx(X, { overlayClassName: J, className: `${Pe} mx-auto mt-0 max-h-[85dvh] max-w-[480px] rounded-t-[16px] border-[#DFE2E6] p-0`, children: f(Be) }) })] }) : e.jsxs(ot, { open: i, onOpenChange: o, children: [e.jsx(it, { asChild: true, children: N() }), e.jsx(ct, { align: "end", collisionPadding: { left: 72, right: 8 }, className: "max-h-[min(756px,var(--radix-popover-content-available-height))] w-[393px] max-w-[calc(100vw-24px)] overflow-hidden rounded-b-none rounded-t-[16px] border-[#DFE2E6] p-0 shadow-[0_2.08px_8px_1px_rgba(0,77,167,0.10)]", children: f("h2") })] });
}
function $t({ row: t, checked: s, onToggleChecked: l, onActivate: r, onOpenFollowUps: i, onOpenMenu: x }) {
  const p = ke(t), u = [K(t), t.project_name, se(t.last_activity_at)].filter(Boolean).join(" \xB7 ");
  return e.jsxs("div", { className: "relative flex items-start gap-2 py-3", children: [W(t) ? e.jsx(Z, { "aria-label": `Select ${t.title}`, checked: s, onCheckedChange: l, className: `${we} ${re} z-10 shrink-0` }) : e.jsx("span", { "aria-hidden": true, className: "w-4 shrink-0" }), e.jsx(p, { size: 16, "aria-hidden": true, className: "shrink-0 text-[#7A8699]" }), e.jsxs("div", { className: "flex min-w-0 flex-1 flex-col items-start gap-2", children: [e.jsxs("button", { type: "button", onClick: r, className: "flex w-full flex-col items-start gap-2 cursor-pointer text-left after:absolute after:inset-0", children: [e.jsx("span", { className: "w-full truncate font-Geist text-[14px] font-medium text-[#091E42]", children: t.title }), e.jsx("span", { className: "w-full font-Geist text-[12px] text-[#243757] [overflow-wrap:anywhere]", children: u }), Ee(t) && e.jsx(Fe, { count: t.share_open_count })] }), t.kind === "search" && t.follow_up_count > 0 && e.jsxs("button", { type: "button", "aria-label": `Follow ups for ${t.title}, ${t.follow_up_count}`, onClick: i, className: `${Ce} z-10 flex items-center gap-1 rounded-[4px] border border-[#E3C3CC] bg-[#F6ECEF] px-2 py-1 font-Geist text-[11px] font-medium tracking-[-0.11px] text-[#A53E5A]`, children: [ft(t.follow_up_count), e.jsx(at, { size: 12, "aria-hidden": true })] })] }), e.jsx("button", { type: "button", "aria-label": `Actions for ${t.title}`, onClick: x, className: `${re} z-10 flex h-5 w-5 shrink-0 items-center justify-center text-[#141B34]`, children: e.jsx(ge, { size: 20, "aria-hidden": true }) })] });
}
function Re({ title: t, subtitle: s, onClose: l }) {
  return e.jsx(Oe, { title: t, subtitle: s, onClose: l, truncate: true, className: "py-2" });
}
const Q = "p-2 font-Geist text-[13px] text-[#5D6B82]";
function Pt({ row: t, onClose: s }) {
  const l = ee(), [r, i] = g.useState(""), [x, p] = g.useState(t);
  t && t !== x && p(t);
  const u = t ?? x, n = ue({ queryKey: P.preview(u?.id ?? ""), queryFn: () => me(u.id), enabled: !!t, staleTime: 60 * 1e3 }), o = n.data?.follow_ups ?? [], c = o.map((h, R) => ({ ...h, index: R })).filter((h) => h.question.toLocaleLowerCase().includes(r.trim().toLocaleLowerCase())), f = () => {
    i(""), s();
  }, N = (h) => {
    f(), l(h);
  };
  return e.jsx(Y, { open: !!t, onOpenChange: (h) => !h && f(), children: e.jsx(X, { overlayClassName: J, className: `${Se} pb-6`, children: u && e.jsxs(e.Fragment, { children: [e.jsx(Re, { title: "Follow ups", subtitle: u.title, onClose: f }), e.jsxs("div", { className: "relative mt-3", children: [e.jsx(te, { size: 16, "aria-hidden": true, className: "pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-[#6B788E]" }), e.jsx(qe, { "aria-label": "Search follow ups", placeholder: "Search follow ups", value: r, onChange: (h) => i(h.target.value), className: "rounded-[8px] border-[#DFE2E6] p-2 pl-[26px] font-Geist text-[12px] font-medium shadow-none placeholder:text-[#6B788E] max-md:text-[16px]" })] }), e.jsx("div", { className: "mt-3 flex max-h-[45dvh] flex-col gap-0.5 overflow-y-auto", children: n.isLoading ? e.jsx("p", { className: Q, children: "Loading follow ups\u2026" }) : n.isError ? e.jsxs("p", { role: "alert", className: `${Q} !text-[#A53E5A]`, children: ["Couldn't load follow ups.", " ", e.jsx("button", { type: "button", className: "underline", onClick: () => n.refetch(), children: "Try again" })] }) : c.length === 0 ? e.jsx("p", { className: Q, children: o.length ? "No matching follow ups" : "No follow ups yet" }) : c.map((h) => e.jsxs("button", { type: "button", onClick: () => N(bt(`/answer/${encodeURIComponent(h.query_hash)}`, h.query_hash)), className: "flex items-start gap-2 px-3 py-1 text-left font-Geist text-[13px] leading-[1.8] text-[#091E42]", children: [e.jsx("span", { className: "shrink-0 font-['Geist_Mono',monospace] text-[#98A1B0]", children: String(h.index + 1).padStart(2, "0") }), e.jsx("span", { className: "min-w-0 flex-1", children: h.question })] }, h.query_hash)) }), e.jsx("button", { type: "button", onClick: () => N(`/canvas/${u.id}`), className: "mt-4 self-start rounded-[8px] bg-[#F6ECEF] px-4 py-2 font-Geist text-[12px] font-semibold text-[#A53E5A]", children: "Ask a follow up" })] }) }) });
}
function q({ children: t }) {
  return e.jsx("div", { className: "flex min-h-64 flex-col items-center justify-center gap-3 p-8 text-center font-Geist text-sm text-[#5D6B82]", children: t });
}
const Me = (t) => t instanceof Error ? t.message : "Please try again.";
function Bt({ onCreated: t }) {
  const s = jt({ onCreated: t, showValidationErrors: false, failureMessage: (l) => `Failed to create project. ${Me(l)}` });
  return e.jsxs(e.Fragment, { children: [e.jsxs("button", { type: "button", onClick: s.open, className: "flex h-10 w-full items-center gap-2 rounded-[4px] px-3 font-Geist text-[14px] font-semibold text-[#A53E5A] hover:bg-[#F5F6F7]", children: [e.jsx(je, { size: 20, "aria-hidden": true }), " New project"] }), s.form && e.jsx(gt, { editMode: false, formData: s.form, handleChange: s.change, handleClick: s.close, handleSubmit: s.submit, isLoading: s.creating })] });
}
function Lt({ currentProjectId: t, picked: s, onPick: l }) {
  const r = yt(), [i, x] = g.useState(""), p = g.useMemo(() => vt(r.data ?? []), [r.data]), u = i.trim().toLowerCase(), n = p.filter((c) => c.project_name.toLowerCase().includes(u)), o = s ?? t;
  return e.jsxs("div", { className: "flex flex-col gap-2 px-2", children: [e.jsxs("div", { className: "flex h-10 items-center gap-2 rounded-[4px] border border-[#C2C7D0] bg-white px-2 focus-within:border-[#A53E5A]", children: [e.jsx(te, { size: 20, className: "shrink-0 text-[#7A8699]", "aria-hidden": true }), e.jsx("input", { type: "text", "aria-label": "Find project", placeholder: "Find project", value: i, onChange: (c) => x(c.target.value), className: "min-w-0 flex-1 bg-transparent font-Geist text-[14px] font-medium text-black outline-none placeholder:text-[#7A8699] max-md:text-[16px]" })] }), e.jsxs("div", { className: "flex flex-col gap-1", children: [e.jsx("div", { className: "flex max-h-[320px] flex-col gap-1 overflow-y-auto", children: r.isError ? e.jsxs("p", { role: "alert", className: "px-3 py-2 font-Geist text-sm text-[#A53E5A]", children: ["Couldn't load projects.", " ", e.jsx("button", { type: "button", className: "underline", onClick: () => r.refetch(), children: "Try again" })] }) : r.data ? n.length ? n.map((c) => e.jsxs("button", { type: "button", "aria-pressed": c.id === o, onClick: () => l(c.id), style: { paddingLeft: 12 + c.depth * 16 }, className: "flex h-10 shrink-0 items-center gap-2 rounded-[4px] pr-3 text-left hover:bg-[#F5F6F7]", children: [e.jsx(z, { size: 20, className: "shrink-0 text-[#15294B]", "aria-hidden": true }), e.jsx("span", { className: "min-w-0 flex-1 truncate font-Geist text-[14px] text-[#15294B]", children: c.project_name }), c.id === o && e.jsx(nt, { size: 20, className: "shrink-0 text-[#A53E5A]", "aria-hidden": true })] }, c.id)) : e.jsx("p", { className: "px-3 py-2 font-Geist text-sm text-[#5D6B82]", children: "No matching projects." }) : e.jsx("p", { className: "px-3 py-2 font-Geist text-sm text-[#5D6B82]", children: "Loading projects\u2026" }) }), e.jsx("div", { className: "h-px bg-[#DFE2E6]", "aria-hidden": true }), e.jsx(Bt, { onCreated: l })] })] });
}
function Gt({ currentProjectId: t, currentProjectName: s, onConfirm: l, onOpenChange: r, busy: i, setBusy: x }) {
  const [p, u] = g.useState(null), n = !!p && p !== t && !i, o = async () => {
    if (p) {
      x(true);
      try {
        await l(p), x(false), r(false);
      } catch (c) {
        x(false), D.error(`Could not move: ${Me(c)}`);
      }
    }
  };
  return e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: "flex items-start justify-between border-b border-[#DFE2E6] px-4 py-3", children: [e.jsxs("div", { className: "flex min-w-0 flex-col gap-[7px]", children: [e.jsx(He, { className: "font-Geist text-[16px] font-semibold leading-normal tracking-[-0.16px] text-black", children: "Move to" }), s && e.jsxs(Ue, { className: "truncate font-Geist text-[14px] tracking-[-0.14px] text-[#15294B]", children: ["Now in ", s] })] }), e.jsx(Qe, { "aria-label": "Close", disabled: i, className: "text-black hover:text-[#A53E5A] disabled:opacity-50", children: e.jsx(be, { size: 24, "aria-hidden": true }) })] }), e.jsx(Lt, { currentProjectId: t, picked: p, onPick: u }), e.jsxs("div", { className: "flex h-[65px] items-center justify-between rounded-b-[8px] border-t border-[#EBEDF0] bg-[#F5F6F7] px-[13px] py-4", children: [e.jsx("button", { type: "button", disabled: i, onClick: () => r(false), className: "h-8 rounded-[8px] px-4 font-Geist text-[14px] font-medium text-black hover:text-[#A53E5A] disabled:opacity-50", children: "Cancel" }), e.jsx("button", { type: "button", disabled: !n, onClick: o, className: "h-8 rounded-[8px] border border-[#C2C7D0] bg-[#A53E5A] px-4 font-Geist text-[14px] font-medium text-white hover:bg-[var(--accent-primary-dim)] disabled:opacity-50", children: i ? "Moving\u2026" : "Done" })] })] });
}
const It = ({ open: t, onOpenChange: s, ...l }) => {
  const [r, i] = g.useState(false);
  return e.jsx(ze, { open: t, onOpenChange: (x) => !r && s(x), children: e.jsx(Ke, { showCloseButton: false, className: "max-h-[calc(100dvh-24px)] w-[445px] max-w-[calc(100vw-24px)] gap-2 overflow-y-auto rounded-[8px] p-0 pt-2", children: e.jsx(Gt, { ...l, onOpenChange: s, busy: r, setBusy: i }) }) });
};
function Ot({ row: t, onOpen: s, onShare: l, onMove: r, onDelete: i, deleting: x }) {
  const p = ne(t);
  return e.jsxs(Nt, { modal: false, children: [e.jsx(wt, { asChild: true, children: e.jsx("button", { type: "button", "aria-label": `Actions for ${t.title}`, onClick: (u) => u.stopPropagation(), onKeyDown: (u) => u.stopPropagation(), className: "flex h-6 w-6 items-center justify-center rounded-[4px] text-[#141B34] hover:bg-[#F5F6F7]", children: e.jsx(ge, { size: 24 }) }) }), e.jsxs(Ct, { align: "end", onClick: (u) => u.stopPropagation(), className: "flex w-[199px] flex-col gap-1 rounded-[4px] border-[#EBEDF0] p-2 shadow-[0_2.08px_8px_1px_rgba(0,77,167,0.10)]", children: [e.jsxs(G, { className: L, onSelect: s, children: [e.jsx(ye, { size: 16, className: "text-[#141B34]" }), " Open"] }), p.share && e.jsxs(G, { className: L, onSelect: l, disabled: !p.canShare, children: [e.jsx(ve, { size: 16, className: "text-[#141B34]" }), " Share"] }), p.move && e.jsxs(G, { className: L, onSelect: r, children: [e.jsx(z, { size: 16, className: "text-[#141B34]" }), " Add to project"] }), p.delete && e.jsxs(G, { className: `${L} !text-[#D92D20]`, onSelect: i, disabled: x, children: [e.jsx(Ne, { size: 16, className: "text-[#D92D20]" }), " Delete"] })] })] });
}
function I({ Icon: t, label: s, danger: l, disabled: r, trailing: i, onSelect: x }) {
  return e.jsxs("button", { type: "button", disabled: r, onClick: x, className: `flex h-10 items-center gap-2 rounded-[4px] px-3 font-Geist text-sm tracking-[-0.14px] disabled:opacity-50 ${l ? "text-[#D92D20]" : "text-[#15294B]"}`, children: [e.jsx(t, { size: 20, "aria-hidden": true }), e.jsx("span", { className: "flex-1 text-left", children: s }), i && e.jsx(rt, { size: 20, "aria-hidden": true })] });
}
function qt({ row: t, onClose: s, onOpen: l, onShare: r, onMove: i, onDelete: x }) {
  const [p, u] = g.useState(t);
  t && t !== p && u(t);
  const n = t ?? p, o = n && ne(n), c = (f) => () => {
    t && (s(), f(t));
  };
  return e.jsx(Y, { open: !!t, onOpenChange: (f) => !f && s(), children: e.jsx(X, { overlayClassName: J, className: `${Se} pb-4`, children: n && o && e.jsxs(e.Fragment, { children: [e.jsx(Re, { title: n.title, subtitle: `${K(n)} \xB7 ${se(n.last_activity_at)}`, onClose: s }), e.jsxs("div", { className: "mt-3 flex flex-col gap-1", children: [e.jsx(I, { Icon: ye, label: "Open", trailing: true, onSelect: c(l) }), o.share && e.jsx(I, { Icon: ve, label: "Share", disabled: !o.canShare, onSelect: c(r) }), o.move && e.jsx(I, { Icon: z, label: "Add to project", onSelect: c(i) }), o.delete && e.jsx(I, { Icon: Ne, label: "Delete", danger: true, onSelect: c(x) })] })] }) }) });
}
const zt = { share: (t) => t.kind === "search" && t.is_owner && !!t.query_hash, move: (t) => t.kind === "search" && t.is_owner, delete: (t) => ne(t).delete }, de = { share: "only searches you own can be shared", move: "only searches you own can be moved", delete: "only searches and chats you own can be deleted here" }, Te = (t) => {
  if (!t.success && !t.status) throw new Error("The request was not completed");
}, Kt = (t) => t.kind === "search" ? fe.deleteCanvas(t.id).then(Te) : St(t.id), Ht = (t, s) => fe.moveCanvasToProject(t.id, s).then(Te), xe = (t) => t.filter((s) => s.status === "rejected").length, he = (t, s) => t.filter((l, r) => s[r].status === "fulfilled"), Ut = (t) => {
  const s = t.find((l) => l.status === "rejected");
  return s?.reason instanceof Error ? s.reason.message : "Please try again.";
};
function Qt(t) {
  const s = We(), { refreshSidebar: l } = Ve(), [r, i] = g.useState(null), [x, p] = g.useState([]), [u, n] = g.useState([]), [o, c] = g.useState(false), f = g.useRef(false), N = (y) => {
    s.invalidateQueries({ queryKey: P.all }), s.invalidateQueries({ queryKey: kt.all }), l(), t(y);
  }, h = (y, m) => {
    const j = m.filter(zt[y]), d = m.length - j.length;
    return j.length === 0 ? D.error(`Nothing to ${y}: ${de[y]}.`) : d > 0 && D.info(`Skipped ${d}: ${de[y]}.`), j;
  };
  return { singleShare: r, setSingleShare: i, shareItems: x, clearShareItems: () => p([]), shareMany: (y) => p(h("share", y).map((m) => ({ queryHash: m.query_hash, title: m.title }))), moveRows: u, setMoveRows: n, moveMany: (y) => n(h("move", y)), confirmMove: async (y) => {
    const m = await Promise.allSettled(u.map((d) => Ht(d, Number(y)))), j = xe(m);
    if (j === m.length) throw new Error(Ut(m));
    j > 0 ? D.error(`Could not move ${j} of ${m.length}.`) : D.success(`Moved ${m.length} to the project.`), N(he(u, m)), n([]);
  }, deleteMany: async (y) => {
    if (f.current) return;
    const m = h("delete", y);
    if (m.length === 0) return;
    const j = m.length === 1 ? "item" : "items";
    if (!window.confirm(`Delete ${m.length} ${j}?`)) return;
    f.current = true, c(true);
    let d;
    try {
      d = await Promise.allSettled(m.map(Kt));
    } finally {
      f.current = false, c(false);
    }
    const C = xe(d);
    C > 0 ? D.error(`Deleted ${m.length - C}, failed ${C}.`) : D.success(`Deleted ${m.length} ${j}.`), C < m.length && N(he(m, d));
  }, deleting: o };
}
const T = (t) => `${t.kind}:${t.id}`, Wt = (t, s) => t.kind === "review" ? ht(s, t.id) : t.kind === "search" ? `/canvas/${t.id}${t.query_hash ? `?latestQuery=${encodeURIComponent(t.query_hash)}` : ""}` : `/answer/chat/${t.id}`, Vt = (t) => ({ queryKey: P.preview(t), load: me }), Yt = (t) => t === "chat" ? "No chats yet" : t === "search" ? "No recent searches yet" : "No recent activity yet";
function Xt({ rows: t, total: s, hasNextPage: l, isFetchingNextPage: r, nextPageFailed: i, onLoadMore: x, filtered: p, tab: u }) {
  const n = ee(), { pathname: o } = Ye(), c = ae(), [f, N] = g.useState(null), [h, R] = g.useState(null), F = pt(h) ?? 0, [k, A] = g.useState(null), [y, m] = g.useState([]), j = (a) => {
    const b = new Set(a.map(T));
    m((w) => w.filter((E) => !b.has(E)));
  }, d = Qt(j);
  g.useEffect(() => {
    const a = new Set(t.map(T));
    m((b) => b.every((w) => a.has(w)) ? b : b.filter((w) => a.has(w)));
  }, [t]);
  const C = t.filter(W), S = C.filter((a) => y.includes(T(a))), B = (a) => m((b) => b.includes(a) ? b.filter((w) => w !== a) : [...b, a]), _ = (a) => n(Wt(a, o)), M = d.moveRows.every((a) => a.project_id === d.moveRows[0]?.project_id) ? d.moveRows[0]?.project_id : null;
  if (t.length === 0) return e.jsx(q, { children: p ? "No results match this search." : Yt(u) });
  const $ = i && !r, v = l && e.jsxs("div", { className: "flex h-10 w-full items-center gap-3 border-b border-[#EBEDF0] bg-white px-6 font-Geist text-xs hover:bg-[#FAFBFB]", children: [$ && e.jsx("span", { className: "text-[#5D6B82]", children: "Could not load more." }), e.jsx("button", { type: "button", onClick: x, disabled: r, className: "h-full font-medium text-brandMaroon disabled:opacity-50", children: r ? "Loading\u2026" : $ ? "Try again" : "Load more" })] });
  return e.jsxs("div", { className: `flex flex-col ${c ? "gap-4" : ""}`, children: [c && e.jsxs("div", { className: "flex items-center justify-between py-1 font-Geist text-[14px] tracking-[-0.14px]", children: [e.jsxs("span", { className: "text-[#243757]", children: [s.toLocaleString(), " ", s === 1 ? "item" : "items"] }), C.length > 0 && e.jsx("button", { type: "button", onClick: () => m(S.length > 0 ? [] : C.map(T)), className: `${Ce} font-medium text-brandMaroon`, children: S.length > 0 ? "Clear" : "Select all" })] }), S.length > 0 && e.jsx("div", { ref: R, className: "sticky top-0 z-20", children: e.jsx(ut, { selectedCount: S.length, onShare: () => d.shareMany(S), onMove: () => d.moveMany(S), onDelete: () => d.deleteMany(S), onClear: () => m([]), deleting: d.deleting }) }), c ? e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: "flex flex-col gap-2", children: [t.map((a) => {
    const b = T(a);
    return e.jsx("div", { className: "border-b border-[#DFE2E6] pb-2", children: e.jsx($t, { row: a, checked: y.includes(b), onToggleChecked: () => B(b), onActivate: () => _(a), onOpenFollowUps: () => A(a), onOpenMenu: () => N(a) }) }, b);
  }), v] }), e.jsx(qt, { row: f, onClose: () => N(null), onOpen: _, onShare: d.setSingleShare, onMove: (a) => d.setMoveRows([a]), onDelete: (a) => d.deleteMany([a]) }), e.jsx(Pt, { row: k, onClose: () => A(null) })] }) : e.jsxs(e.Fragment, { children: [e.jsxs("div", { role: "table", "aria-label": "Recents", className: "overflow-x-clip", children: [e.jsxs("div", { role: "row", className: `${le} sticky z-10 h-[53px] border-b border-[#EBEDF0] bg-[#F5F6F7] font-Geist text-[14px] font-medium leading-[1.5] text-[#091E42]`, style: { top: F }, children: [e.jsx("span", { role: "columnheader", children: "Name" }), e.jsx("span", { role: "columnheader", children: "Type" }), e.jsx("span", { role: "columnheader", children: "Project" }), e.jsx("span", { role: "columnheader", children: "Last activity" }), e.jsx("span", { role: "columnheader", "aria-label": "Actions" })] }), t.map((a) => {
    const b = T(a), w = ke(a);
    return e.jsx("div", { role: "rowgroup", children: e.jsxs("div", { role: "row", tabIndex: 0, onClick: () => _(a), onKeyDown: (E) => {
      E.target === E.currentTarget && (E.key === "Enter" || E.key === " ") && (E.preventDefault(), _(a));
    }, className: `${le} h-[53px] cursor-pointer border-b border-[#EBEDF0] bg-white hover:bg-[#FAFBFB]`, children: [e.jsxs("div", { role: "cell", className: "flex min-w-0 max-w-[387px] items-center gap-4 pr-4", children: [W(a) ? e.jsx(Z, { "aria-label": `Select ${a.title}`, checked: y.includes(b), onCheckedChange: () => B(b), onClick: (E) => E.stopPropagation(), className: `${we} shrink-0` }) : e.jsx("span", { "aria-hidden": true, className: "w-4 shrink-0" }), e.jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-1", children: [e.jsx(w, { size: 16, className: "shrink-0 text-[#7A8699]", "aria-hidden": true }), e.jsx("span", { className: "min-w-0 truncate font-Geist text-[14px] font-medium leading-[1.5] text-[#091E42]", children: a.title }), Ee(a) && e.jsx(Fe, { count: a.share_open_count })] }), a.kind === "search" && e.jsx(dt, { row: { canvas_id: a.id, title: a.title, follow_up_count: a.follow_up_count }, source: Vt(a.id) })] }), e.jsx("span", { role: "cell", className: H, children: K(a) }), e.jsx("span", { role: "cell", className: H, children: a.project_name }), e.jsx("span", { role: "cell", className: H, children: se(a.last_activity_at) }), e.jsx("div", { role: "cell", className: "flex", children: e.jsx(Ot, { row: a, onOpen: () => _(a), onShare: () => d.setSingleShare(a), onMove: () => d.setMoveRows([a]), onDelete: () => d.deleteMany([a]), deleting: d.deleting }) })] }) }, b);
  })] }), v] }), d.singleShare?.query_hash && e.jsx(xt, { open: true, onOpenChange: (a) => {
    a || d.setSingleShare(null);
  }, queryHash: d.singleShare.query_hash, title: d.singleShare.title, onPublished: () => {
  } }), e.jsx(mt, { open: d.shareItems.length > 0, onOpenChange: (a) => {
    a || d.clearShareItems();
  }, items: d.shareItems, onShared: () => j(S.filter((a) => d.shareItems.some((b) => b.queryHash === a.query_hash))) }), e.jsx(It, { open: d.moveRows.length > 0, onOpenChange: (a) => {
    a || d.setMoveRows([]);
  }, currentProjectId: M == null ? null : String(M), currentProjectName: M == null ? void 0 : d.moveRows[0]?.project_name, onConfirm: d.confirmMove })] });
}
const Jt = 20, $e = [{ value: "all", label: "All" }, { value: "search", label: "Search" }, { value: "chat", label: "Chats" }], Zt = (t) => $e.find((s) => s.value === t)?.value ?? "all";
function Gs() {
  const t = ee(), s = ae(), [l, r] = Xe(), { activeWorkspace: i, isLoading: x, hasFetched: p } = Je(), n = Ze("/:workspaceId/recents")?.params.workspaceId ?? i?.id, o = Zt(l.get("tab")), c = l.get("q") ?? "", [f, N] = g.useState(c), [h, R] = g.useState(c.trim());
  g.useEffect(() => {
    const v = setTimeout(() => {
      const a = f.trim();
      R(a), a !== c && r((b) => {
        const w = new URLSearchParams(b);
        return a ? w.set("q", a) : w.delete("q"), w;
      }, { replace: true });
    }, 500);
    return () => clearTimeout(v);
  }, [f]);
  const F = g.useMemo(() => ({ workspaceId: n, tab: o, searchTerm: h, includeReviews: true }), [n, o, h]), k = JSON.stringify(F), [A, y] = g.useState({ scopeKey: k, filters: O });
  A.scopeKey !== k && y({ scopeKey: k, filters: O });
  const m = A.scopeKey === k ? A.filters : O, j = et({ queryKey: P.list(F, m), queryFn: ({ pageParam: v }) => tt(F, { filters: m, page: v, limit: Jt, cumulative: true }), initialPageParam: 1, maxPages: 1, getNextPageParam: (v, a, b) => v.has_more ? b + 1 : void 0, enabled: !!n }), d = j.data?.pages, C = g.useRef();
  C.current = d?.[d.length - 1]?.counts ?? C.current;
  const S = C.current, B = d?.[d.length - 1]?.total ?? 0, _ = d?.[d.length - 1]?.items ?? [], M = e.jsx(Tt, { scope: F, value: m, onChange: (v) => y({ scopeKey: k, filters: v }) }), $ = e.jsxs("div", { className: `relative ${s ? "min-w-0 flex-1" : "w-[234px]"}`, children: [e.jsx(te, { size: 20, "aria-hidden": true, className: `pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#7A8699] ${s ? "left-2" : "left-3"}` }), e.jsx("input", { type: "text", "aria-label": "Search recents", placeholder: s ? "Search" : "Search recents", value: f, onChange: (v) => N(v.target.value), className: `h-10 w-full rounded-[4px] border bg-white font-Geist text-sm font-medium text-[#091E42] placeholder:text-[#7A8699] max-md:text-[16px] focus:outline-none focus-visible:ring-1 focus-visible:ring-brandMaroon ${s ? "border-[#DFE2E6] pl-[36px] pr-2" : "border-[#C2C7D0] pl-10 pr-3"}` })] });
  return e.jsx("div", { className: "h-full overflow-auto bg-white", children: e.jsxs("div", { className: `mx-auto flex w-full flex-col gap-4 ${s ? "px-[14px] pb-8 pt-4" : "max-w-[1248px] px-8 pb-8 pt-8"}`, children: [s ? e.jsxs("div", { className: "flex items-center justify-between", children: [e.jsx("h1", { className: "m-0 font-Geist text-xl font-semibold leading-[1.2] text-black", children: "Recents" }), e.jsxs("button", { type: "button", onClick: () => t("/ask-answerthis"), className: "flex items-center gap-2 rounded-[8px] border border-[#C2C7D0] bg-brandMaroon px-4 py-2 font-Geist text-sm font-medium tracking-[-0.14px] text-white hover:opacity-90", children: [e.jsx(je, { size: 20, "aria-hidden": true }), "New search"] })] }) : e.jsxs("div", { className: "flex items-center justify-between py-1", children: [e.jsx("h1", { className: "m-0 font-Geist text-base font-semibold tracking-[-0.16px] text-[#091E42]", children: "Recents" }), e.jsxs("div", { className: "flex items-center gap-2", children: [M, $, e.jsx("button", { type: "button", onClick: () => t("/ask-answerthis"), className: "rounded-[8px] bg-brandMaroon px-4 py-2 font-Geist text-sm font-medium leading-[1.5] tracking-[-0.14px] text-white shadow-[inset_0_0_0_1px_#C2C7D0] hover:opacity-90", children: "New search" })] })] }), e.jsx(Et, { value: o, onValueChange: (v) => r((a) => {
    const b = new URLSearchParams(a);
    return v === "all" ? b.delete("tab") : b.set("tab", v), b;
  }, { replace: true }), children: e.jsx(Ft, { className: `h-[45px] w-full shrink-0 items-end justify-start rounded-none border-b border-[#DFE2E6] bg-transparent p-0 text-[#6B788E] ${s ? "gap-2 overflow-x-auto" : "gap-4 pl-5"}`, children: $e.map(({ value: v, label: a }) => e.jsxs(At, { value: v, className: "group min-w-[80px] shrink-0 flex-col items-center gap-[7px] rounded-none p-0 font-Geist text-sm font-normal leading-[1.5] tracking-[-0.14px] text-[#6B788E] shadow-none data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-black data-[state=active]:shadow-none", children: [e.jsx("span", { className: "whitespace-pre", children: S ? `${a}  (${S[v]})` : a }), e.jsx("span", { "aria-hidden": true, className: "h-px w-full bg-transparent group-data-[state=active]:bg-black" })] }, v)) }) }), s && e.jsxs("div", { className: "flex items-center gap-4", children: [$, M] }), n ? j.isError && !j.data ? e.jsxs(q, { children: ["Failed to load recents.", e.jsx("button", { type: "button", onClick: () => j.refetch(), className: "font-medium text-brandMaroon", children: "Try again" })] }) : j.isLoading ? e.jsx(q, { children: "Loading recents\u2026" }) : e.jsx(Xt, { rows: _, total: B, hasNextPage: !!j.hasNextPage, isFetchingNextPage: j.isFetchingNextPage, nextPageFailed: j.isFetchNextPageError, onLoadMore: () => j.fetchNextPage(), filtered: !!h || pe(m), tab: o }, k + JSON.stringify(m)) : e.jsx(q, { children: x || !p ? "Loading recents\u2026" : "Select a workspace to see your recent searches." })] }) });
}
export { Gs as default };
