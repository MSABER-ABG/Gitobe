import { fj as Xe, a as Te, ar as es, b as M, c as ss, A as $e, e0 as ts, fk as as, fl as rs, aG as ls, j as e, B as w, I as H, bj as ns, bu as is, bv as Ce, E as J, fm as cs, fn as os, fo as ds, fp as ke, y as z, fq as us, m as hs, L as ms, N as ps } from "./index.B4KJdnIm.js";
import { r as p, U as fs, b8 as xs } from "./utils.B3KshGJL.js";
import { a as j, s as gs } from "./onboardingSession.BvFeQ556.js";
import { a as vs, i as ee, t as ws, v as ys, b as bs, c as js, d as Cs, Q as ks, S as Ns } from "./fileTypes.D4vQD-0P.js";
import { P as se, a as te, b as ae } from "./popover.BQOmBcWv.js";
import { u as V } from "./useMutation.BwVCi9gM.js";
const N = () => `${gs}/scheduled-answers`, _ = { withCredentials: true };
async function _s(s, a, t) {
  const { data: n } = await j.get(N(), { ..._, params: { workspace_id: s, root_query_hash: a }, signal: t });
  return n;
}
async function Ss({ idempotencyKey: s, ...a }) {
  const { data: t } = await j.post(N(), a, { ..._, headers: s ? { "Idempotency-Key": s } : void 0 });
  return t.item;
}
async function As({ id: s, ...a }) {
  const { data: t } = await j.patch(`${N()}/${encodeURIComponent(s)}`, a, _);
  return t.item;
}
async function Fs(s) {
  await j.delete(`${N()}/${encodeURIComponent(s)}`, _);
}
async function Ls(s, a) {
  const { data: t } = await j.post(`${N()}/preview`, { schedule: s }, { ..._, signal: a });
  return t.next_due_at;
}
async function Me(s, a) {
  const { data: t } = await j.post(`${N()}/canvas-preview`, s, { ..._, signal: a });
  return t;
}
async function Rs(s, a) {
  const { data: t } = await j.post(`${N()}/${encodeURIComponent(s)}/refresh`, { expected_query_hash: a }, _);
  return t;
}
function Ts(s) {
  return `/scheduled?schedule=${encodeURIComponent(s)}`;
}
function Ne(s) {
  return s.canvas_id ? `/canvas/${encodeURIComponent(s.canvas_id)}` : Ts(s.id);
}
async function lt(s, a) {
  const { data: t } = await j.get(`${N()}/${encodeURIComponent(s)}`, { ..._, signal: a });
  return t.item;
}
async function qe(s, a, t, n) {
  const { data: c } = await j.get(`${N()}/chat-proposals/${s}`, { ..._, signal: t, params: { workspace_id: a, file_search: n } });
  return c;
}
function $s(s) {
  const a = s?.last_run, t = s?.filters;
  if (!t || a?.outcome !== "failed" || !Array.isArray(a.missing_sources)) return;
  const n = [...new Set(a.missing_sources)].flatMap((l) => {
    const o = vs(l);
    return o && ee(t, o) ? [o] : [];
  });
  if (!n.length) return;
  const c = n.map((l) => l.label).join(", "), u = t.researchPapersFilter?.some((l) => !Xe(l)), m = n.reduce((l, o) => ws(l, o), t), h = ys(false).some((l) => l.items.some((o) => o.kind === "paper" && ee(m, o))), f = !u && h ? m : void 0, i = f ? "Retry or use Edit schedule to remove incomplete sources." : "Retry or choose different sources in the Canvas schedule filters.";
  return { names: c, reduced: f, queryHash: a.query_hash, message: `Incomplete search for ${c}. ${i}` };
}
const Ms = p.createContext((s) => {
  s.scrollIntoView?.({ block: "nearest" });
});
function nt(s, a) {
  const { user: t } = Te(), { activeWorkspace: n } = es(), c = a === void 0 ? n?.id : a, u = M({ queryKey: ["scheduled-answers", t?.id, c, s ?? null], enabled: !!(t?.id && (c || s) && s !== ""), queryFn: ({ signal: m }) => _s(c, s, m), staleTime: 0, retry: false, refetchInterval: (m) => m.state.status === "error" ? false : m.state.data?.items.some((h) => h.is_queued || h.last_run?.status === "running") ? 4e3 : 45e3 });
  return { ...u, data: u.data?.items, usage: u.data?.usage };
}
function Ie() {
  const s = ss(), { user: a } = Te(), t = ["scheduled-answers", a?.id], n = () => s.invalidateQueries({ queryKey: t }), c = () => s.invalidateQueries({ queryKey: ls.treeAll }), u = V({ mutationFn: Ss, onSuccess: n, onSettled: c }), m = V({ mutationFn: As, onSuccess: n }), h = V({ mutationFn: ({ id: i, expectedQueryHash: l }) => Rs(i, l), onSuccess: (i) => (i.no_new_days && $e.success(`No new days to check since ${O(i.no_new_days)} (UTC). No check was used.`), n()) }), f = V({ mutationFn: Fs, onSuccess: n, onSettled: c });
  return { create: u, update: m, refresh: h, remove: f };
}
function qs(s, a) {
  const t = a === "scheduled_run_limit" ? s?.monthly_runs : s?.active_schedules;
  return !t || t.used < t.limit ? false : (as(rs(a, s)), true);
}
function it(s) {
  const { refresh: a } = Ie();
  return { pending: a.isPending, start: (t, n) => {
    qs(s, "scheduled_run_limit") || a.mutate({ id: t, expectedQueryHash: n }, { onError: (c) => {
      ts(c) || $e.error($(c, "Could not refresh updates. Try again."));
    } });
  } };
}
function ct(s, a) {
  return M({ queryKey: ["scheduled-answer-preview", s], enabled: a, staleTime: 0, retry: false, queryFn: ({ signal: t }) => Ls(s, t) });
}
function $(s, a) {
  if (j.isAxiosError(s)) {
    const t = s.response?.data;
    if (typeof t?.code == "string" && typeof t.detail == "string") return t.detail;
    if (typeof t?.message == "string") return t.message;
    if (typeof t?.error == "string") return t.error;
  }
  return a;
}
function _e() {
  return { schedule: { cadence: "weekly", weekday: 1, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC", local_time: "09:00" }, notifications: { in_app: true, email: false, when: "new_sources" } };
}
const re = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
function Ee(s) {
  const [a, t] = s.split(":"), n = Number(a);
  return `${n % 12 || 12}:${t} ${n < 12 ? "AM" : "PM"}`;
}
function Is(s) {
  if (s === "UTC") return s;
  try {
    return new Intl.DateTimeFormat("en", { timeZone: s, timeZoneName: "longGeneric" }).formatToParts().find((a) => a.type === "timeZoneName")?.value ?? s;
  } catch (a) {
    if (a instanceof RangeError) return s;
    throw a;
  }
}
function Se(s) {
  const a = Ee(s.local_time);
  switch (s.cadence) {
    case "daily":
      return `Daily at ${a}`;
    case "weekdays":
      return `Weekdays at ${a}`;
    case "weekly":
      return `Weekly, ${re[(s.weekday ?? 1) - 1]}s at ${a}`;
    case "monthly":
      return `Monthly, day ${s.month_day ?? 1} at ${a}`;
  }
}
function O(s) {
  return new Date(s).toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" });
}
function ot(s) {
  const a = s.last_run;
  if (s.is_queued || a?.outcome !== "nothing_new" || !a.coverage) return null;
  const { start: t, end: n, paper_count: c, retained_sources: u } = a.coverage, m = t === n ? O(t) : `${O(t)} \u2013 ${O(n)}`, h = c == null ? "" : `${c} ${c === 1 ? "paper" : "papers"} found for these dates. `;
  return `${m} (UTC) \xB7 ${h}${u} ${u === 1 ? "source" : "sources"} retained across the search. No new paper qualified for an update.`;
}
function dt(s) {
  const a = s.last_run;
  if (s.is_queued || a?.status === "running") return "Checking\u2026";
  if (s.blocked_by_paused_turn) return "Waiting for paused answer";
  if (s.blocked_reason === "active_schedule_limit") return "Active schedule limit reached";
  if (s.blocked_reason === "monthly_run_limit") return "Monthly check limit reached";
  const t = a?.new_sources;
  switch (a?.outcome) {
    case "nothing_new":
      return "Nothing new";
    case "no_sources":
      return "No qualifying sources";
    case "blocked":
      return "Check blocked";
    case "failed":
      return "Check failed";
    case "published":
      return t ? `${t} new ${t === 1 ? "source" : "sources"}` : "Report published";
  }
  return a?.status === "failed" ? "Check failed" : a?.status === "succeeded" ? t === 0 ? "Nothing new" : t ? `${t} new ${t === 1 ? "source" : "sources"}` : "Check completed" : "Waiting for first check";
}
const Es = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bell'%3e%3cpath%20id='Vector'%20d='M8.58333%2017.5C8.72282%2017.7537%208.92787%2017.9653%209.17708%2018.1127C9.42628%2018.26%209.71048%2018.3378%2010%2018.3378C10.2895%2018.3378%2010.5737%2018.26%2010.8229%2018.1127C11.0721%2017.9653%2011.2772%2017.7537%2011.4167%2017.5M5%206.66667C5%205.34058%205.52678%204.06881%206.46447%203.13113C7.40215%202.19345%208.67392%201.66667%2010%201.66667C11.3261%201.66667%2012.5979%202.19345%2013.5355%203.13113C14.4732%204.06881%2015%205.34058%2015%206.66667C15%2012.5%2017.5%2014.1667%2017.5%2014.1667H2.5C2.5%2014.1667%205%2012.5%205%206.66667Z'%20stroke-width='1.66667'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%237A8699'/%3e%3c/g%3e%3c/svg%3e", Ps = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bell'%3e%3cpath%20id='Vector'%20d='M6.86667%2014C6.97826%2014.203%207.1423%2014.3722%207.34166%2014.4901C7.54102%2014.608%207.76839%2014.6702%208%2014.6702C8.23161%2014.6702%208.45898%2014.608%208.65834%2014.4901C8.8577%2014.3722%209.02175%2014.203%209.13333%2014M4%205.33333C4%204.27247%204.42143%203.25505%205.17157%202.50491C5.92172%201.75476%206.93913%201.33333%208%201.33333C9.06087%201.33333%2010.0783%201.75476%2010.8284%202.50491C11.5786%203.25505%2012%204.27247%2012%205.33333C12%2010%2014%2011.3333%2014%2011.3333H2C2%2011.3333%204%2010%204%205.33333Z'%20stroke-width='1.33333'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%235D6B82'/%3e%3c/g%3e%3c/svg%3e", Ae = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='chevron-down'%3e%3cpath%20id='Vector'%20d='M4%206L8%2010L12%206'%20stroke-width='1.33333'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='black'/%3e%3c/g%3e%3c/svg%3e", Us = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='clock-5'%20clip-path='url(%23clip0_0_54)'%3e%3cpath%20id='Vector'%20d='M8%204V8L9.66667%2010.6667M14.6667%208C14.6667%2011.6819%2011.6819%2014.6667%208%2014.6667C4.3181%2014.6667%201.33333%2011.6819%201.33333%208C1.33333%204.3181%204.3181%201.33333%208%201.33333C11.6819%201.33333%2014.6667%204.3181%2014.6667%208Z'%20stroke-width='1.33333'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%235D6B82'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_54'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", Ds = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bell'%3e%3cpath%20id='Vector'%20d='M6.86667%2014C6.97826%2014.203%207.1423%2014.3722%207.34166%2014.4901C7.54102%2014.608%207.76839%2014.6702%208%2014.6702C8.23161%2014.6702%208.45898%2014.608%208.65834%2014.4901C8.8577%2014.3722%209.02175%2014.203%209.13333%2014M4%205.33333C4%204.27247%204.42143%203.25505%205.17157%202.50491C5.92172%201.75476%206.93913%201.33333%208%201.33333C9.06087%201.33333%2010.0783%201.75476%2010.8284%202.50491C11.5786%203.25505%2012%204.27247%2012%205.33333C12%2010%2014%2011.3333%2014%2011.3333H2C2%2011.3333%204%2010%204%205.33333Z'%20stroke-width='1.33333'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%237A8699'/%3e%3c/g%3e%3c/svg%3e", Bs = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='mail'%3e%3cpath%20id='Vector'%20d='M14.6667%204.66667L8.68667%208.46667C8.48085%208.59562%208.24288%208.66401%208%208.66401C7.75712%208.66401%207.51915%208.59562%207.31333%208.46667L1.33333%204.66667M2.66667%202.66667H13.3333C14.0697%202.66667%2014.6667%203.26362%2014.6667%204V12C14.6667%2012.7364%2014.0697%2013.3333%2013.3333%2013.3333H2.66667C1.93029%2013.3333%201.33333%2012.7364%201.33333%2012V4C1.33333%203.26362%201.93029%202.66667%202.66667%202.66667Z'%20stroke-width='1.33333'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%237A8699'/%3e%3c/g%3e%3c/svg%3e", zs = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='mail'%3e%3cpath%20id='Vector'%20d='M18.3333%205.83333L10.8583%2010.5833C10.6011%2010.7445%2010.3036%2010.83%2010%2010.83C9.6964%2010.83%209.39894%2010.7445%209.14167%2010.5833L1.66667%205.83333M3.33333%203.33333H16.6667C17.5871%203.33333%2018.3333%204.07953%2018.3333%205V15C18.3333%2015.9205%2017.5871%2016.6667%2016.6667%2016.6667H3.33333C2.41286%2016.6667%201.66667%2015.9205%201.66667%2015V5C1.66667%204.07953%202.41286%203.33333%203.33333%203.33333Z'%20stroke-width='1.66667'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%237A8699'/%3e%3c/g%3e%3c/svg%3e", Vs = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='18'%20height='18'%20viewBox='0%200%2018%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='chevron-down'%3e%3cpath%20id='Vector'%20d='M4.5%206.75L9%2011.25L13.5%206.75'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='black'/%3e%3c/g%3e%3c/svg%3e";
function Os({ value: s, onChange: a, timezoneLabelId: t }) {
  const [n, c] = p.useState(false), [u, m] = p.useState(""), [h, f] = p.useState(""), [i, l] = p.useState("AM"), [o, g] = p.useState(false), b = Ee(s), F = Number(u) < 1 || Number(u) > 12, A = h === "" || Number(h) > 59;
  function q(x) {
    if (x) {
      const [Z, I] = b.split(" "), [y, E] = Z.split(":");
      m(y), f(E), l(I), g(false);
    }
    c(x);
  }
  function L() {
    if (F || A) {
      g(true);
      return;
    }
    const x = Number(u) % 12 + (i === "PM" ? 12 : 0);
    a(`${String(x).padStart(2, "0")}:${h.padStart(2, "0")}`), c(false);
  }
  return e.jsxs(se, { open: n, onOpenChange: q, children: [e.jsx(te, { asChild: true, children: e.jsxs(w, { type: "button", variant: "outline", className: "scheduled-control scheduled-time-trigger", "aria-label": `Time, ${b}`, "aria-describedby": t, children: [b, e.jsx("img", { src: Vs, alt: "" })] }) }), e.jsxs(ae, { "aria-label": "Choose time", "aria-describedby": t, className: "scheduled-popover scheduled-time-popover z-[91]", align: "start", sideOffset: 6, collisionPadding: 12, onKeyDown: (x) => {
    x.key === "Enter" && x.target instanceof HTMLInputElement && (x.preventDefault(), L());
  }, children: [e.jsxs("div", { className: "scheduled-clock-fields", children: [e.jsxs("label", { className: "scheduled-field", children: [e.jsx("span", { className: "scheduled-field-label", children: "Hour" }), e.jsx(H, { className: "scheduled-control", inputMode: "numeric", maxLength: 2, value: u, "aria-invalid": o && F, onFocus: (x) => x.currentTarget.select(), onChange: (x) => m(x.target.value.replace(/\D/g, "")) })] }), e.jsxs("label", { className: "scheduled-field", children: [e.jsx("span", { className: "scheduled-field-label", children: "Minute" }), e.jsx(H, { className: "scheduled-control", inputMode: "numeric", maxLength: 2, value: h, "aria-invalid": o && A, onFocus: (x) => x.currentTarget.select(), onChange: (x) => f(x.target.value.replace(/\D/g, "")) })] }), e.jsx("div", { className: "scheduled-clock-period", role: "group", "aria-label": "AM or PM", children: ["AM", "PM"].map((x) => e.jsx(w, { type: "button", variant: "outline", className: "scheduled-choice", "aria-pressed": i === x, onClick: () => l(x), children: x }, x)) })] }), o && (F || A) && e.jsx("p", { role: "alert", className: "scheduled-error", children: "Enter an hour from 1 to 12 and a minute from 0 to 59." }), e.jsx(w, { type: "button", className: "scheduled-primary scheduled-primary-small scheduled-clock-submit", onClick: L, children: "Set time" })] })] });
}
const Hs = [{ value: "daily", label: "Daily" }, { value: "weekdays", label: "Weekdays" }, { value: "weekly", label: "Weekly" }, { value: "monthly", label: "Monthly" }];
function Fe({ schedule: s, onChange: a, compact: t }) {
  const n = p.useId(), c = e.jsx("span", { id: n, className: "scheduled-field-label", title: s.timezone, children: Is(s.timezone) }), u = (i) => {
    const { timezone: l, local_time: o } = s, g = { timezone: l, local_time: o, cadence: i };
    a(i === "weekly" ? { ...g, weekday: 1 } : i === "monthly" ? { ...g, month_day: 1 } : g);
  }, m = s.weekday ?? 1, h = e.jsxs("label", { className: "scheduled-field", children: [e.jsx("span", { className: "scheduled-field-label", children: "Day of month" }), e.jsx("select", { className: "scheduled-control scheduled-native", value: s.month_day ?? 1, onChange: (i) => a({ ...s, month_day: Number(i.target.value) }), children: Array.from({ length: 28 }, (i, l) => e.jsx("option", { value: l + 1, children: l + 1 }, l + 1)) })] }), f = e.jsx(Os, { value: s.local_time, onChange: (i) => a({ ...s, local_time: i }), timezoneLabelId: n });
  return t ? e.jsxs("div", { className: "canvas-schedule-recurrence", children: [e.jsxs("label", { className: "scheduled-field", children: [e.jsx("span", { className: "scheduled-field-label", children: "Repeat" }), e.jsxs("select", { className: "scheduled-control scheduled-native", value: s.cadence === "weekly" ? String(m) : s.cadence, onChange: (i) => {
    const l = i.target.value;
    /^[1-7]$/.test(l) ? a({ cadence: "weekly", timezone: s.timezone, local_time: s.local_time, weekday: Number(l) }) : (l === "daily" || l === "weekdays" || l === "monthly") && u(l);
  }, children: [e.jsx("option", { value: "daily", children: "Daily" }), e.jsx("option", { value: "weekdays", children: "Weekdays" }), e.jsx("optgroup", { label: "Weekly", children: re.map((i, l) => e.jsx("option", { value: l + 1, children: i }, i)) }), e.jsx("option", { value: "monthly", children: "Monthly" })] })] }), e.jsxs("div", { className: "scheduled-field", children: [e.jsxs("div", { className: "scheduled-field-heading", children: [e.jsx("span", { className: "scheduled-field-label", children: "At" }), c] }), f] }), s.cadence === "monthly" && h] }) : e.jsxs("div", { className: "scheduled-recurrence", children: [e.jsxs("div", { className: "scheduled-field", children: [e.jsx("div", { className: "scheduled-field-heading", children: e.jsx("span", { className: "scheduled-field-label", children: "Repeat" }) }), e.jsx("div", { className: "scheduled-choices", role: "group", "aria-label": "Repeat", children: Hs.map(({ value: i, label: l }) => e.jsx(w, { type: "button", variant: "outline", className: "scheduled-choice", "aria-pressed": s.cadence === i, onClick: () => u(i), children: l }, i)) })] }), s.cadence === "weekly" && e.jsxs("div", { className: "scheduled-field", children: [e.jsx("span", { className: "scheduled-field-label", children: "On" }), e.jsx("div", { className: "scheduled-choices", role: "group", "aria-label": "Day of week", children: re.map((i, l) => e.jsx(w, { type: "button", variant: "outline", className: "scheduled-choice", "aria-label": i, "aria-pressed": m === l + 1, onClick: () => a({ ...s, weekday: l + 1 }), children: i === "Thursday" ? "Thur" : i.slice(0, 3) }, i)) })] }), e.jsxs("div", { className: "scheduled-time-row", children: [s.cadence === "monthly" && h, e.jsxs("div", { className: "scheduled-field", children: [e.jsxs("div", { className: "scheduled-field-heading", children: [e.jsx("span", { className: "scheduled-field-label", children: "Time" }), c] }), f] })] })] });
}
function Le({ value: s, onChange: a, compact: t, showCondition: n = false }) {
  const c = p.useId(), u = { key: "in_app", label: "In the app", description: "A dot on the bell and on the Scheduled page", icon: t ? Ds : Es }, m = { key: "email", label: t && !n && s.when === "new_sources" ? "By email, only when something is new" : "By email", description: "One email for each run", icon: t ? Bs : zs };
  return e.jsxs("div", { className: t ? "scheduled-notifications is-compact" : "scheduled-notifications", children: [e.jsx("p", { className: "scheduled-field-label", children: "Tell me" }), [u, m].map(({ key: h, label: f, description: i, icon: l }) => e.jsxs("div", { className: "scheduled-notification-row", children: [e.jsx("img", { src: l, alt: "" }), e.jsxs("div", { className: "scheduled-notification-copy", children: [e.jsx("label", { htmlFor: c + h, children: f }), !t && e.jsx("p", { children: i })] }), e.jsx(ns, { id: c + h, className: "scheduled-switch", checked: s[h], onCheckedChange: (o) => a({ ...s, [h]: o }) })] }, h)), (!t || n) && e.jsxs("div", { className: "scheduled-notification-condition", children: [e.jsx("p", { className: "scheduled-field-label", id: c + "when", children: "When" }), e.jsxs(is, { "aria-labelledby": c + "when", value: s.when, onValueChange: (h) => a({ ...s, when: h === "every_run" ? "every_run" : "new_sources" }), children: [e.jsxs("label", { children: [e.jsx(Ce, { className: "scheduled-radio", indicator: "dot", value: "new_sources" }), "Only when something is new"] }), e.jsxs("label", { children: [e.jsx(Ce, { className: "scheduled-radio", indicator: "dot", value: "every_run" }), "After every run"] })] })] })] });
}
function Pe({ hint: s, primaryLabel: a, onCancel: t, onSubmit: n, pending: c, disabled: u, error: m }) {
  return e.jsxs("div", { className: "scheduled-footer", children: [m && e.jsx("p", { role: "alert", className: "scheduled-error", children: m }), e.jsxs("div", { className: "scheduled-footer-row", children: [e.jsx("span", { className: "scheduled-footer-hint", children: s }), e.jsxs("div", { className: "scheduled-footer-actions", children: [e.jsx(w, { type: "button", variant: "ghost", className: "scheduled-cancel", onClick: t, disabled: c, children: "Cancel" }), e.jsx(w, { type: n ? "button" : "submit", className: "scheduled-primary scheduled-primary-small", onClick: n, disabled: c || u, children: c ? "Saving\u2026" : a })] })] })] });
}
function Zs({ schedule: s, notifications: a, onScheduleChange: t, onNotificationsChange: n, compact: c = false, showApprovalFields: u = false, inlineOptions: m }) {
  const [h, f] = p.useState(false), [i, l] = p.useState(s), o = a.in_app ? a.email ? "Tell me in the app and by email" : "Tell me in the app" : a.email ? "Tell me by email" : "Notifications off";
  if (c) {
    const g = e.jsxs(e.Fragment, { children: [u && e.jsxs("label", { className: "scheduled-field px-4 pb-3", children: [e.jsx("span", { className: "scheduled-field-label", children: "Time zone" }), e.jsx(H, { value: s.timezone, onChange: (b) => t({ ...s, timezone: b.target.value }), maxLength: 100, required: true })] }), e.jsx(Le, { showCondition: u, value: a, onChange: n, compact: true })] });
    return e.jsxs(e.Fragment, { children: [e.jsx(Fe, { schedule: s, onChange: t, compact: true }), m ? e.jsxs("details", { className: "scheduled-inline-options", onInvalidCapture: (b) => {
      b.currentTarget.open = true;
    }, children: [e.jsx("summary", { children: "Files, filters, time zone and notifications" }), e.jsx("div", { className: "flex flex-col gap-3 px-4 py-3", children: m }), g] }) : g] });
  }
  return e.jsxs("div", { className: "scheduled-field", children: [e.jsx("span", { className: "scheduled-field-label", children: "Day" }), e.jsxs("div", { className: "scheduled-settings-controls", children: [e.jsxs(se, { open: h, onOpenChange: (g) => {
    g && l(s), f(g);
  }, children: [e.jsx(te, { asChild: true, children: e.jsxs(w, { type: "button", variant: "outline", className: "scheduled-control scheduled-settings-trigger", children: [e.jsx("img", { src: Us, alt: "" }), e.jsx("span", { children: Se(s) }), e.jsx("img", { src: Ae, alt: "", className: "scheduled-chevron" })] }) }), e.jsxs(ae, { "aria-label": "Repeat schedule", className: "scheduled-popover scheduled-recurrence-popover", align: "start", sideOffset: 8, collisionPadding: 12, children: [e.jsx(Fe, { schedule: i, onChange: l, compact: false }), e.jsx(Pe, { hint: Se(i), primaryLabel: "Done", onCancel: () => f(false), onSubmit: () => {
    t(i), f(false);
  } })] })] }), e.jsxs(se, { children: [e.jsx(te, { asChild: true, children: e.jsxs(w, { type: "button", variant: "outline", className: "scheduled-control scheduled-settings-trigger", children: [e.jsx("img", { src: Ps, alt: "" }), e.jsx("span", { children: o }), e.jsx("img", { src: Ae, alt: "", className: "scheduled-chevron" })] }) }), e.jsx(ae, { "aria-label": "Notification settings", className: "scheduled-popover scheduled-notifications-popover", align: "end", sideOffset: 8, collisionPadding: 12, children: e.jsx(Le, { value: a, onChange: n, compact: false }) })] })] })] });
}
const Ws = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='plus'%3e%3cpath%20id='Vector'%20d='M3.33333%208H12.6667M8%203.33333V12.6667'%20stroke-width='1.33333'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%236B788E'/%3e%3c/g%3e%3c/svg%3e", Ue = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='file'%3e%3cpath%20id='Vector'%20d='M9.33333%201.33333V4C9.33333%204.35362%209.47381%204.69276%209.72386%204.94281C9.97391%205.19286%2010.313%205.33333%2010.6667%205.33333H13.3333M10%201.33333H4C3.64638%201.33333%203.30724%201.47381%203.05719%201.72386C2.80714%201.97391%202.66667%202.31304%202.66667%202.66667V13.3333C2.66667%2013.687%202.80714%2014.0261%203.05719%2014.2761C3.30724%2014.5262%203.64638%2014.6667%204%2014.6667H12C12.3536%2014.6667%2012.6928%2014.5262%2012.9428%2014.2761C13.1929%2014.0261%2013.3333%2013.687%2013.3333%2013.3333V4.66667L10%201.33333Z'%20stroke-width='1.33333'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%236B788E'/%3e%3c/g%3e%3c/svg%3e", Ks = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='loader-circle'%3e%3cpath%20id='Vector'%20d='M14%208C13.9999%209.26706%2013.5988%2010.5016%2012.854%2011.5266C12.1092%2012.5517%2011.059%2013.3146%209.85392%2013.7061C8.64886%2014.0976%207.3508%2014.0976%206.14576%2013.706C4.94073%2013.3144%203.89059%2012.5514%203.14584%2011.5263C2.4011%2010.5013%201.99999%209.26672%202%207.99966C2.00001%206.7326%202.40114%205.49807%203.14589%204.473C3.89065%203.44793%204.9408%202.68494%206.14584%202.29338C7.35088%201.90183%208.64895%201.90181%209.854%202.29333'%20stroke-width='1.33333'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='black'/%3e%3c/g%3e%3c/svg%3e", De = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='x'%3e%3cpath%20id='Vector'%20d='M12%204L4%2012M4%204L12%2012'%20stroke-width='1.33333'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%236B788E'/%3e%3c/g%3e%3c/svg%3e", Gs = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='sparkle'%20clip-path='url(%23clip0_0_97)'%3e%3cpath%20id='Vector'%20d='M6.62467%2010.3333C6.56515%2010.1026%206.44489%209.89207%206.27641%209.72359C6.10793%209.55511%205.89738%209.43485%205.66667%209.37533L1.57667%208.32067C1.50689%208.30086%201.44547%208.25884%201.40174%208.20096C1.35801%208.14309%201.33435%208.07254%201.33435%208C1.33435%207.92746%201.35801%207.85691%201.40174%207.79904C1.44547%207.74117%201.50689%207.69914%201.57667%207.67933L5.66667%206.624C5.8973%206.56454%206.10779%206.44438%206.27627%206.27603C6.44474%206.10767%206.56504%205.89726%206.62467%205.66667L7.67933%201.57667C7.69894%201.50661%207.74092%201.44489%207.79888%201.40093C7.85684%201.35697%207.92759%201.33317%208.00033%201.33317C8.07308%201.33317%208.14383%201.35697%208.20179%201.40093C8.25974%201.44489%208.30173%201.50661%208.32133%201.57667L9.37533%205.66667C9.43485%205.89738%209.55511%206.10793%209.72359%206.27641C9.89207%206.44489%2010.1026%206.56515%2010.3333%206.62467L14.4233%207.67867C14.4937%207.69807%2014.5557%207.74001%2014.5999%207.79805C14.6441%207.8561%2014.668%207.92704%2014.668%208C14.668%208.07296%2014.6441%208.1439%2014.5999%208.20195C14.5557%208.25999%2014.4937%208.30193%2014.4233%208.32133L10.3333%209.37533C10.1026%209.43485%209.89207%209.55511%209.72359%209.72359C9.55511%209.89207%209.43485%2010.1026%209.37533%2010.3333L8.32067%2014.4233C8.30106%2014.4934%208.25908%2014.5551%208.20112%2014.5991C8.14316%2014.643%208.07241%2014.6668%207.99967%2014.6668C7.92692%2014.6668%207.85617%2014.643%207.79821%2014.5991C7.74026%2014.5551%207.69827%2014.4934%207.67867%2014.4233L6.62467%2010.3333Z'%20stroke-width='1.33333'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23B3B9C4'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_97'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", X = 50;
function Qs(s) {
  const { existing: a, labelId: t, cancel: n, rootQueryHash: c, workspaceId: u, proposal: m } = s, h = !!(a && a.file_ids == null), f = M({ queryKey: ["canvas-schedule-preview", u, c, h], enabled: !m && (!a || h), queryFn: () => Me({ root_query_hash: c, workspace_id: u, suggest: !a }), gcTime: 0, staleTime: 1 / 0, retry: false });
  return m || f.data || a && (!h || f.isError) ? e.jsx(Ys, { ...s, initial: m ?? f.data, inheritedFilesUnavailable: h && f.isError }) : e.jsxs(e.Fragment, { children: [e.jsx("header", { className: "border-b border-[var(--sidebar-border)] px-4 py-3", children: e.jsx("h2", { id: t, className: "text-sm font-semibold", children: a ? "Edit schedule" : "New scheduled answer" }) }), e.jsx("div", { className: "px-4 pb-5 pt-3.5", children: f.isError ? e.jsxs("div", { className: "space-y-2 text-[13px] text-[var(--sidebar-text-nav)]", children: [e.jsx("p", { role: "alert", children: $(f.error, "Could not load the update settings. Try again.") }), e.jsx(w, { type: "button", variant: "outline", size: "sm", onClick: () => void f.refetch(), children: "Retry" })] }) : e.jsxs(e.Fragment, { children: [e.jsxs("p", { role: "status", className: "flex items-center gap-1 text-[13px] text-[var(--sidebar-text-nav)]", children: [e.jsx("img", { src: Ks, alt: "", className: "motion-safe:animate-spin" }), a ? "Loading the files used by this schedule" : "Reading this chat to suggest your updates"] }), e.jsx("div", { "aria-hidden": "true", className: "mt-3.5 flex flex-col gap-3", children: ["100%", "72%", "54%", "38%"].map((i) => e.jsx("div", { className: "h-2.5 rounded-full bg-[var(--bg-sidebar-hover)]", style: { width: i } }, i)) })] }) }), e.jsx("div", { className: "scheduled-footer flex justify-end", children: e.jsx(w, { type: "button", variant: "outline", className: "scheduled-cancel", onClick: n, children: "Cancel" }) })] });
}
function Ys({ rootQueryHash: s, workspaceId: a, existing: t, proposal: n, initial: c, inheritedFilesUnavailable: u, labelId: m, cancel: h, saved: f, setBusy: i, busy: l, inlineReview: o }) {
  const g = p.useId(), b = p.useId(), F = p.useContext(Ms), A = p.useRef(null);
  p.useEffect(() => {
    o && A.current && F(A.current);
  }, [o, F]);
  const { create: q, update: L } = Ie(), [x, Z] = p.useState(t?.question ?? c?.question ?? ""), [I] = p.useState(() => ({ ...J, ...t ? { researchPapersFilter: bs({ database: t.filters?.database }), ...t.filters } : c?.filters })), [y, E] = p.useState(I), [Be, le] = p.useState(() => {
    const r = (t?.file_ids == null ? c?.files : t?.files) ?? [];
    return t?.file_ids?.map((d) => r.find((v) => v.id === d) ?? { id: d, name: "Unavailable file" }) ?? r;
  }), [ne, ie] = p.useState(false), [ze, ce] = p.useState(false), [Ve, oe] = p.useState(false), [de, ue] = p.useState(false), [he, W] = p.useState([]), [Oe, R] = p.useState(false);
  p.useSyncExternalStore(cs, os);
  const me = he.map((r) => ({ file: r, id: ke(r)?.paperId, status: ds(r) })), C = new Map(Be.map((r) => [r.id, r]));
  for (const { id: r, file: d, status: v } of me) r && v?.phase === "ready" && !C.has(r) && C.set(r, { id: r, name: d.name });
  const T = me.filter((r) => r.status?.phase !== "ready" || !r.id), K = T.length > 0, P = C.size + T.length >= X, [U, pe] = p.useState(() => {
    if (n) return { schedule: { ...n.schedule, timezone: n.schedule.timezone ?? _e().schedule.timezone }, notifications: n.notifications };
    if (!t) return _e();
    const { cadence: r, timezone: d, local_time: v, weekday: k, month_day: S } = t.schedule;
    return { schedule: { cadence: r, timezone: d, local_time: v, weekday: k, month_day: S }, notifications: t.notifications };
  }), [He, D] = p.useState(), G = p.useRef(), Ze = p.useRef(null), fe = p.useRef(null), xe = p.useRef(null), ge = C.size > 0 || !!y.addedProjectIds?.length, Q = !ge && y.database?.length === 0, ve = $s(t), B = js(y, J, false), we = n ? Cs.flatMap((r) => r.items).filter((r) => ee(y, r)).map((r) => r.label) : [];
  for (const r of t?.attached_libraries ?? c?.attached_libraries ?? []) y.addedProjectIds?.includes(r.id) && B.push({ id: "library:" + r.id, label: "Library: " + r.name, remove: (d) => ({ ...d, addedProjectIds: d.addedProjectIds?.filter((v) => v !== r.id) ?? [] }) });
  y.conversationFolderRemoved && B.push({ id: "canvas-folder", label: "Canvas folder excluded", remove: (r) => ({ ...r, conversationFolderRemoved: false }) });
  const Y = x === c?.question ? c.suggested_from_messages : null;
  function We(r) {
    const d = Array.from(r.currentTarget.files ?? []);
    if (r.currentTarget.value = "", !(l || u || !d.length)) {
      if (C.size + T.length + d.length > X) {
        R(true);
        return;
      }
      R(false), d.forEach((v) => us(v)), W((v) => [...v, ...d]);
    }
  }
  function Ke(r) {
    ce(true), R(false), le((d) => d.filter((v) => v.id !== r)), W((d) => d.filter((v) => ke(v)?.paperId !== r));
  }
  async function Ge(r) {
    if (r.preventDefault(), !(l || K || Q || !x.trim())) {
      D(void 0), i(true);
      try {
        const d = { question: x.trim(), filters: y, file_ids: [...C.keys()], ...U };
        if (t) {
          const v = t.file_ids == null && ne && y.database?.length === 0 && !y.addedProjectIds?.length && d.file_ids.length > 0, k = { ...y };
          for (const S of ["database", "researchPapersFilter"]) {
            const be = y[S] ?? [], je = I[S] ?? [];
            t.filters?.[S] === void 0 && be.length === je.length && be.every((Je) => je.includes(Je)) && delete k[S];
          }
          f(await L.mutateAsync({ id: t.id, ...U, ...d.question === t.question ? {} : { question: d.question }, ...ne ? { filters: k } : {}, ...ze || he.length || v ? { file_ids: d.file_ids } : {} }));
        } else if (n) f(await q.mutateAsync({ workspace_id: a, origin_query_hash: n.origin_query_hash ?? void 0, proposal_id: n.id, ...d }));
        else {
          const v = { workspace_id: a, origin_query_hash: s, ...d }, k = JSON.stringify(v);
          G.current?.signature !== k && (G.current = { signature: k, key: crypto.randomUUID() }), f(await q.mutateAsync({ ...v, idempotencyKey: G.current.key }));
        }
      } catch (d) {
        D($(d, "Could not save this schedule. Try again."));
      } finally {
        i(false);
      }
    }
  }
  async function Qe() {
    if (!(!t || l)) {
      D(void 0), i(true);
      try {
        f(await L.mutateAsync({ id: t.id, status: t.status === "paused" ? "active" : "paused" }));
      } catch (r) {
        D($(r, "Could not change the schedule status. Try again."));
      } finally {
        i(false);
      }
    }
  }
  const ye = e.jsxs(e.Fragment, { children: [e.jsxs("div", { role: "group", "aria-labelledby": b, className: "flex flex-col gap-2", children: [e.jsx("p", { id: b, className: "scheduled-field-label", children: "Attach files (optional)" }), e.jsx("p", { className: "text-xs text-[var(--sidebar-text-nav)]", children: "Attached files are used in every update. Uploads are also saved to your Library." }), (C.size > 0 || T.length > 0) && e.jsxs("ul", { className: "flex flex-wrap gap-2", children: [[...C.values()].map((r) => e.jsx(Re, { label: r.name, file: true, remove: () => Ke(r.id) }, r.id)), T.map(({ file: r, status: d }, v) => e.jsxs("li", { className: "flex min-w-0 max-w-full flex-col gap-1", children: [e.jsxs("div", { className: "inline-flex max-w-full items-center gap-1 rounded-lg bg-[var(--bg-sidebar-hover)] py-0.5 pl-2 text-xs", children: [e.jsx("span", { className: "truncate", children: r.name }), e.jsx(w, { type: "button", variant: "ghost", className: "h-[22px] w-[22px] shrink-0 p-0", "aria-label": `Remove ${r.name}`, onClick: () => {
    W((k) => k.filter((S) => S !== r)), R(false);
  }, children: e.jsx("img", { src: De, alt: "" }) })] }), d?.phase === "error" ? e.jsxs("p", { role: "alert", className: "break-words text-xs text-red-700", children: [d.message ?? "Could not prepare this file.", " Remove this file before saving."] }) : e.jsx("p", { role: "status", className: "text-xs text-[var(--sidebar-text-nav)]", children: d?.phase === "reading" ? "Reading\u2026" : "Uploading\u2026" })] }, `${r.name}-${v}`))] }), u && e.jsx("p", { role: "status", className: "text-xs text-[var(--sidebar-text-nav)]", children: "The current files could not be loaded. Reopen updates to try again." }), (P || Oe) && e.jsxs("p", { role: "status", className: "text-xs text-[var(--sidebar-text-nav)]", children: ["You can attach up to ", X, " files."] }), e.jsxs("div", { className: "flex flex-wrap gap-2", children: [e.jsxs(w, { type: "button", variant: "outline", className: "h-8 w-fit gap-1.5 rounded-lg px-2.5 text-xs", disabled: l || u || P, onClick: () => xe.current?.click(), children: [e.jsx(fs, { size: 14, "aria-hidden": "true" }), "Upload from computer"] }), e.jsx("input", { ref: xe, type: "file", "aria-label": "Upload schedule files", accept: ks.inputAccept, multiple: true, hidden: true, onChange: We }), e.jsxs(w, { ref: fe, type: "button", variant: "outline", className: "h-8 w-fit gap-1.5 rounded-lg px-2.5 text-xs", "aria-expanded": de, disabled: l || u || P, onClick: () => ue((r) => !r), children: [e.jsx(xs, { size: 14, "aria-hidden": "true" }), "Choose from Library"] })] }), de && !P && e.jsx(Js, { rootQueryHash: s, workspaceId: a, proposalId: n?.id, selected: [...C.values()], onAdd: (r) => {
    l || (ce(true), R(false), le((d) => [...d, r]), ue(false), fe.current?.focus());
  } })] }), e.jsxs("div", { className: "flex flex-col gap-2", children: [e.jsx("p", { className: "scheduled-field-label", children: "Filters" }), ve && e.jsxs("p", { className: "text-xs text-[var(--sidebar-text-nav)]", children: ["Last check couldn\u2019t complete the search for ", ve.names, ". Use Add to change sources."] }), n && e.jsx("p", { className: "text-xs text-[var(--sidebar-text-nav)]", children: we.length ? we.join(", ") : "No external sources selected" }), !!B.length && e.jsx("ul", { className: "flex flex-wrap gap-2", "aria-label": "Active filters", children: B.map((r) => e.jsx(Re, { label: r.label, remove: () => {
    ie(true), E((d) => ({ ...J, ...r.remove(d) }));
  } }, r.id)) }), e.jsxs(w, { ref: Ze, type: "button", variant: "outline", className: "h-7 w-fit gap-1 rounded-lg px-2 text-xs", "aria-label": "Add filters", "aria-haspopup": "dialog", onClick: () => oe(true), children: [e.jsx("img", { src: Ws, alt: "" }), "Add"] })] })] }), Ye = e.jsx(Pe, { hint: t?.blocked_by_paused_turn ? "Continue or start over the paused answer, then resume the schedule." : t ? void 0 : "First answer starts now", primaryLabel: n ? "Approve schedule" : t ? "Save changes" : "Create schedule", onCancel: h, pending: l, disabled: K || Q || !x.trim(), error: Q && !K ? "Attach a file or choose a database to save this schedule." : He });
  return e.jsxs(e.Fragment, { children: [e.jsxs("header", { className: z("flex items-center justify-between gap-2 border-b border-[var(--sidebar-border)] px-4", o ? "py-2" : "min-h-[46px] py-3"), children: [e.jsx("h2", { id: m, className: "text-sm font-semibold", children: n ? "Review schedule" : t ? "Edit schedule" : "New scheduled answer" }), t && e.jsx(w, { type: "button", variant: "outline", size: "sm", className: "h-7 px-2 text-xs", disabled: l, onClick: () => void Qe(), children: t.status === "paused" ? "Resume" : "Pause" })] }), e.jsxs("form", { ref: o ? A : void 0, onSubmit: Ge, children: [e.jsxs("div", { className: z("flex flex-col px-4", o ? "gap-2 pb-1 pt-2.5" : "gap-5 pb-3 pt-5"), children: [n && (!o || n.project_name) && e.jsx("p", { className: z("text-[var(--sidebar-text-nav)]", o ? "text-xs leading-4" : "text-[13px]"), children: n.project_name ? `The scheduled answer will appear in ${n.project_name}.` : "The scheduled answer will have its own Canvas." }), e.jsxs("div", { className: z("flex flex-col", o ? "gap-1" : "gap-2"), children: [e.jsx("label", { htmlFor: g, className: "scheduled-field-label", children: "Update question" }), e.jsx("textarea", { id: g, className: "min-h-[62px] max-h-40 resize-none rounded-lg [field-sizing:content] border border-[var(--border-chrome)] bg-white px-3 py-2 text-[13px] leading-[23px] shadow-[var(--top-bar-button-shadow)] outline-none focus-visible:ring-2 focus-visible:ring-ring", onChange: (r) => Z(r.target.value), value: x, rows: 2, maxLength: 12e3, required: true }), !!Y && e.jsxs("p", { className: "flex items-center gap-1.5 text-xs leading-[18px] text-[var(--editor-b300)]", children: [e.jsx("img", { src: Gs, alt: "" }), "Suggested from ", Y, " ", Y === 1 ? "message" : "messages", " in this chat"] })] }), !o && ye] }), e.jsx(Zs, { compact: true, showApprovalFields: !!n, inlineOptions: o ? ye : void 0, schedule: U.schedule, notifications: U.notifications, onScheduleChange: (r) => pe((d) => ({ ...d, schedule: r })), onNotificationsChange: (r) => pe((d) => ({ ...d, notifications: r })) }), Ye] }), Ve && e.jsx(Ns, { open: true, onClose: () => oe(false), filters: y, setFilters: (r) => {
    ie(true), E((d) => ({ ...d, ...typeof r == "function" ? r(d) : r }));
  }, showAnswerSettings: false, allowNoDatabases: ge, useSavedDefault: false })] });
}
function Re({ label: s, file: a = false, remove: t }) {
  return e.jsxs("li", { className: "inline-flex max-w-full items-center gap-1 rounded-lg bg-[var(--bg-sidebar-hover)] px-2 py-0.5 text-xs", title: s, children: [a && e.jsx("img", { src: Ue, alt: "", className: "shrink-0" }), e.jsx("span", { className: "truncate", children: s }), e.jsx("button", { type: "button", "aria-label": `Remove ${s}`, onClick: t, className: "flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded hover:bg-[var(--border-chrome)]", children: e.jsx("img", { src: De, alt: "" }) })] });
}
function Js({ rootQueryHash: s, workspaceId: a, proposalId: t, selected: n, onAdd: c }) {
  const [u, m] = p.useState(""), [h, f] = p.useState(""), i = M({ queryKey: ["canvas-schedule-files", a, s, t, h], queryFn: ({ signal: o }) => t ? qe(t, a, o, h) : Me({ root_query_hash: s, workspace_id: a, suggest: false, file_search: h }, o), retry: false }), l = i.data?.available_files?.filter((o) => !n.some((g) => g.id === o.id)) ?? [];
  return e.jsxs("div", { className: "flex flex-col gap-2 rounded-lg border border-[var(--border-chrome)] p-2 text-xs", children: [e.jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [e.jsx(H, { type: "search", autoFocus: true, "aria-label": "Search your Library", placeholder: "Search your Library", value: u, onChange: (o) => {
    m(o.target.value), o.target.value || f("");
  }, onKeyDown: (o) => {
    o.key === "Enter" && (o.preventDefault(), f(u.trim()));
  }, className: "h-8 min-w-0 text-xs" }), e.jsx(w, { type: "button", variant: "outline", className: "h-8 px-2 text-xs", onClick: () => f(u.trim()), children: "Search" })] }), i.isPending ? e.jsx("p", { role: "status", children: "Loading files\u2026" }) : i.isError ? e.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [e.jsx("p", { role: "alert", children: "Could not load files." }), e.jsx(w, { type: "button", size: "sm", variant: "outline", onClick: () => void i.refetch(), children: "Retry" })] }) : l.length ? e.jsx("ul", { className: "max-h-36 space-y-1 overflow-y-auto", children: l.map((o) => e.jsx("li", { children: e.jsxs("button", { type: "button", className: "flex w-full items-center gap-2 rounded px-2 py-1.5 text-left hover:bg-[var(--bg-sidebar-hover)]", onClick: () => c(o), children: [e.jsx("img", { src: Ue, alt: "" }), e.jsx("span", { className: "break-all", children: o.name })] }) }, o.id)) }) : e.jsx("p", { role: "status", children: "No matching files." })] });
}
function ut({ proposalId: s, userId: a, workspaceId: t, onCancel: n, originalChat: c, inline: u = false }) {
  const m = p.useId(), [h, f] = p.useState(false), i = hs(), l = M({ queryKey: ["scheduled-chat-proposal", a, s, t], queryFn: ({ signal: g }) => qe(s, t, g), retry: false }), o = c && l.data?.origin_query_hash && c !== l.data.origin_query_hash;
  if (l.isPending || l.isError || o) return e.jsxs("div", { className: "p-4", children: [e.jsx("h2", { id: m, className: "text-sm font-semibold", children: "Review schedule" }), l.isPending ? e.jsx("p", { role: "status", className: "mt-2 text-sm", children: "Loading the proposed schedule\u2026" }) : e.jsx("p", { role: "alert", className: "mt-2 text-sm", children: o ? "This proposal belongs to a different conversation." : $(l.error, "This schedule proposal is unavailable.") }), e.jsxs("div", { className: "mt-3 flex gap-2", children: [l.isError && e.jsx(w, { variant: "outline", size: "sm", onClick: () => void l.refetch(), children: "Retry" }), e.jsx(w, { variant: "outline", size: "sm", onClick: n, children: "Cancel" })] })] });
  if (l.data.existing) {
    const g = Ne(l.data.existing);
    return c ? e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 p-4", children: [e.jsx("h2", { id: m, className: "text-sm font-semibold", children: "Schedule approved" }), e.jsxs("div", { className: "flex flex-wrap gap-2", children: [u && e.jsx(w, { variant: "ghost", size: "sm", onClick: n, children: "Close" }), e.jsx(w, { asChild: true, variant: "outline", size: "sm", children: e.jsx(ms, { to: g, children: "Open scheduled answer" }) })] })] }) : e.jsx(ps, { to: g, replace: true });
  }
  return e.jsx(Qs, { rootQueryHash: l.data.origin_query_hash ?? "", workspaceId: l.data.workspace_id, proposal: { ...l.data, id: s }, labelId: m, cancel: n, saved: (g) => i(Ne(g), { replace: !c }), setBusy: f, busy: h, inlineReview: u });
}
export { Qs as C, ut as S, Ms as T, dt as a, qs as b, ot as c, Ie as d, _e as e, ct as f, Ae as g, Zs as h, $s as i, Pe as j, $ as k, nt as l, Se as m, Is as n, lt as o, Ne as s, it as u };
