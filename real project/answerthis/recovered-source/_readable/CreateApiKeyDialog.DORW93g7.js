import { j as e, cE as w, B as f, I as N, bu as Q, bv as W, C as ee, e as se, f as _, g as B, h as K } from "./index.B4KJdnIm.js";
import { r, o as ie } from "./utils.B3KshGJL.js";
import { s as ae } from "./onboardingSession.BvFeQ556.js";
import { f as te } from "./format.BgBhfe1j.js";
import { e as ne } from "./endOfDay.BwZ35w8o.js";
import { p as re } from "./parseISO.Dm2yf7bg.js";
class u extends Error {
  constructor(i, s) {
    super(`API keys request failed (${i})`), this.status = i, this.detail = s;
  }
}
const le = 10, x = (t, i) => fetch(`${ae}/v1/api-keys${t}`, { credentials: "include", cache: "no-store", ...i });
async function je() {
  const t = await x("?limit=1", { credentials: "omit" });
  if (t.status === 404) return false;
  if (t.status === 401) return true;
  throw new u(t.status);
}
async function ve(t) {
  const i = new URLSearchParams({ limit: String(le) });
  t && i.set("cursor", t);
  const s = await x(`?${i}`);
  if (s.status === 404) return null;
  if (!s.ok) throw new u(s.status);
  return s.json();
}
async function oe(t) {
  const i = await x("", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(t) });
  if (i.ok) return i.json();
  const s = i.status === 422 ? await i.json().catch(() => null) : null;
  throw new u(i.status, s && typeof s == "object" && "detail" in s && typeof s.detail == "string" ? s.detail : void 0);
}
async function we(t) {
  const i = await x(`/${encodeURIComponent(t)}`, { method: "DELETE" });
  if (!i.ok) throw new u(i.status);
}
async function Ne(t, i) {
  const s = new URLSearchParams();
  t.length && s.set("key_ids", t.join(",")), i && s.set("key_id", i);
  const a = await x(`/usage?${s}`);
  if (!a.ok) throw new u(a.status);
  return a.json();
}
async function ke(t) {
  const i = new URLSearchParams({ limit: "20" });
  t && i.set("cursor", t);
  const s = await x(`/calls?${i}`);
  if (!s.ok) throw new u(s.status);
  return s.json();
}
async function $e(t, i) {
  const s = await x(`/${encodeURIComponent(t)}`, { method: "PATCH", headers: { "Content-Type": "application/merge-patch+json" }, body: JSON.stringify({ monthly_credit_limit: i }) });
  if (!s.ok) throw new u(s.status);
  return s.json();
}
const Y = 1e3, q = 2147483647;
function ce(t) {
  const i = /^(\d*)\.?(\d*)$/.exec(t.trim());
  if (!i || !(i[1] + i[2])) return null;
  const s = i[2].slice(0, 3).padEnd(3, "0");
  return Number(i[1]) * Y + Number(s);
}
const de = (t) => (t / Y).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 3 }), G = [25, 50, 100, 250];
function pe({ id: t, value: i, onChange: s, invalid: a, describedBy: k, autoFocus: $ = false }) {
  const b = r.useRef(null), [y, S] = r.useState(i !== "" && !G.some((l) => i === String(l))), c = y || !!a;
  return e.jsxs("div", { className: "api-budget-field", children: [e.jsxs(w, { id: `${t}-label`, htmlFor: c ? t : void 0, children: ["Monthly budget", e.jsx("span", { className: "sr-only", children: " (US dollars)" })] }), e.jsxs("div", { className: "api-budget-choices", children: [e.jsx("div", { className: "api-budget-presets", role: "group", "aria-label": "Monthly budget presets", children: G.map((l) => e.jsxs(f, { type: "button", variant: "outline", "aria-pressed": !c && i === String(l), onClick: () => {
    S(false), s(String(l));
  }, children: ["$", l] }, l)) }), e.jsxs("span", { className: "api-custom-cap-choice", children: ["Or", " ", e.jsx("button", { type: "button", "aria-expanded": c, "aria-controls": `${t}-custom`, onClick: () => {
    S(true), b.current?.focus();
  }, children: "set a custom cap" })] })] }), c && e.jsx("div", { id: `${t}-custom`, children: e.jsx(N, { ref: b, id: t, autoFocus: y || $, inputMode: "decimal", value: i, onChange: (l) => s(l.target.value), "aria-invalid": !!a, "aria-describedby": k }) })] });
}
const me = [{ value: "live", label: "Live", help: "Runs real screening and extraction and uses your plan's API credit." }, { value: "test", label: "Test", help: "Returns fixed sample results. Nothing is run and nothing is charged." }], P = [{ name: "Paper inputs", description: "Upload and read papers used by your jobs.", scopes: ["papers:read", "papers:write"] }, { name: "Screening and extraction", description: "Create jobs, read results and view API usage.", scopes: ["jobs:read", "jobs:write", "usage:read"] }, { name: "Review sessions", description: "Read, create, edit and resume persistent reviews.", scopes: ["slr:read", "slr:write"] }];
function A({ id: t, message: i }) {
  return i ? e.jsx("p", { id: t, role: "alert", className: "text-xs text-red-700", children: i }) : null;
}
function be({ onCreated: t, onClose: i, dashboard: s = false }) {
  const a = r.useId(), k = r.useRef(null), [$, b] = r.useState(""), [y, S] = r.useState(true), [c, l] = r.useState(""), [C, F] = r.useState(""), [o, E] = r.useState({}), [d, R] = r.useState(false), [j, H] = r.useState(null), [J, T] = r.useState(""), [I, V] = r.useState(P.map((n) => n.name)), X = async (n) => {
    n.preventDefault();
    const p = $.trim(), h = c ? ne(re(c)) : void 0, m = C.trim() ? ce(C) : void 0, g = { name: p ? Array.from(p).length > 100 ? "Use 100 characters or fewer." : void 0 : "Enter a name.", expiry: k.current?.validity.badInput || h && !(h > /* @__PURE__ */ new Date()) ? "Enter a complete date that is today or later." : void 0, limit: m === null ? "Enter an amount in dollars using digits only, such as 25 or 25.50." : m !== void 0 && m > q ? `Enter ${de(q)} or less.` : void 0 };
    if (E(g), !(g.name || g.expiry || g.limit)) {
      if (s && I.length === 0) {
        E({ form: "Choose at least one permission." });
        return;
      }
      R(true);
      try {
        const v = await oe({ name: p, livemode: y, ...s && { scopes: P.filter((D) => I.includes(D.name)).flatMap((D) => D.scopes) }, ...h && { expires_at: h.toISOString() }, ...typeof m == "number" && { monthly_credit_limit: m } });
        H(v.secret), t();
      } catch (v) {
        E({ form: v instanceof u && v.detail ? v.detail : "The key could not be created. Please try again." });
      } finally {
        R(false);
      }
    }
  }, L = (n) => {
    (d || j !== null) && n.preventDefault();
  }, Z = async () => {
    try {
      await navigator.clipboard.writeText(j ?? ""), T("API key copied.");
    } catch {
      T("Copy was blocked. Select the key and copy it manually.");
    }
  }, M = e.jsxs("div", { className: "grid gap-2", children: [e.jsx("span", { id: `${a}-type`, className: "text-sm font-medium", children: "Key type" }), e.jsx(Q, { "aria-labelledby": `${a}-type`, value: y ? "live" : "test", onValueChange: (n) => S(n === "live"), className: "gap-3", children: me.map((n) => e.jsxs("div", { className: "flex items-start gap-3", children: [e.jsx(W, { id: `${a}-${n.value}`, value: n.value, "aria-describedby": `${a}-${n.value}-help` }), e.jsxs("div", { className: "grid gap-1", children: [e.jsx(w, { htmlFor: `${a}-${n.value}`, children: n.label }), e.jsx("p", { id: `${a}-${n.value}-help`, className: "text-xs text-[var(--text-secondary)]", children: n.help })] })] }, n.value)) })] }), U = e.jsxs("div", { className: "grid gap-2", children: [e.jsx(w, { htmlFor: `${a}-expiry`, children: "Expiry date (optional)" }), e.jsx(N, { ref: k, id: `${a}-expiry`, type: "date", min: te(/* @__PURE__ */ new Date(), "yyyy-MM-dd"), value: c, onChange: (n) => l(n.target.value), "aria-invalid": !!o.expiry, "aria-describedby": `${a}-expiry-help ${a}-expiry-error` }), e.jsx("p", { id: `${a}-expiry-help`, className: "text-xs text-[var(--text-secondary)]", children: "The key works until the end of this day. Leave blank for a key that does not expire." }), e.jsx(A, { id: `${a}-expiry-error`, message: o.expiry })] }), O = s ? e.jsxs("div", { className: "api-key-field", children: [e.jsx(pe, { id: `${a}-limit`, value: C, onChange: (n) => {
    F(n), E((p) => ({ ...p, limit: void 0 }));
  }, invalid: !!o.limit, describedBy: `${a}-limit-help ${a}-limit-error` }), e.jsx("p", { id: `${a}-limit-help`, className: "api-field-helper", children: "Live calls stop at this key's cap. Leave it unset to use your account allowance." }), e.jsx(A, { id: `${a}-limit-error`, message: o.limit })] }) : e.jsxs("div", { className: "grid gap-2", children: [e.jsx(w, { htmlFor: `${a}-limit`, children: "Monthly spending limit in US dollars (optional)" }), e.jsx(N, { id: `${a}-limit`, inputMode: "decimal", value: C, onChange: (n) => F(n.target.value), "aria-invalid": !!o.limit, "aria-describedby": `${a}-limit-help ${a}-limit-error` }), e.jsx("p", { id: `${a}-limit-help`, className: "text-xs text-[var(--text-secondary)]", children: "Leave blank for no key cap; the account allowance still applies." }), e.jsx(A, { id: `${a}-limit-error`, message: o.limit })] }), z = s && e.jsxs("fieldset", { className: "api-permissions", children: [e.jsx("legend", { children: "Scopes" }), e.jsx("div", { className: "api-permission-list", children: P.map((n) => {
    const p = I.includes(n.name);
    return e.jsxs("label", { className: `api-permission ${p ? "api-permission-selected" : ""}`, title: n.scopes.join(", "), children: [e.jsx(ee, { checked: p, "aria-label": n.name, onCheckedChange: (h) => V((m) => h === true ? [...m, n.name] : m.filter((g) => g !== n.name)) }), e.jsxs("span", { className: "api-permission-text", children: [e.jsx("span", { className: "api-permission-name", children: n.name }), e.jsx("span", { className: "api-permission-description", children: n.description })] })] }, n.name);
  }) })] });
  return e.jsxs(se, { className: s ? `api-dialog api-create-dialog max-sm:!w-full max-sm:!max-w-none max-sm:!max-h-[90dvh] max-sm:!rounded-t-[16px] max-sm:!rounded-b-none max-sm:!pb-[calc(24px+env(safe-area-inset-bottom))] max-sm:!overflow-y-auto ${j !== null ? "api-secret-dialog" : ""}` : "max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-2xl border-[#DFE2E6] font-Geist", showCloseButton: !d && !s, overlayClassName: s ? "api-dialog-overlay" : void 0, restoreFocus: s, onEscapeKeyDown: L, onInteractOutside: L, children: [s && e.jsx("button", { type: "button", className: "api-dialog-close", "aria-label": "Close", disabled: d, onClick: i, children: e.jsx("img", { src: "/img/api/close.svg", alt: "" }) }), j !== null ? e.jsxs(e.Fragment, { children: [e.jsxs(_, { className: s ? "api-dialog-header" : void 0, children: [e.jsxs(B, { className: s ? "api-dialog-title" : void 0, children: [s && e.jsx("img", { src: "/img/api/lock.svg", alt: "" }), "Save your API key"] }), e.jsx(K, { className: s ? "sr-only" : void 0, children: e.jsx("span", { id: `${a}-once`, children: "Copy this key now and keep it somewhere safe. It will not be shown again." }) })] }), e.jsxs("div", { className: s ? "api-dialog-body" : "grid gap-4", children: [s && e.jsx("p", { className: "api-field-helper", children: "Copy this key now and keep it somewhere safe. It will not be shown again." }), e.jsx(N, { readOnly: true, autoFocus: true, "aria-label": "Your new API key", "aria-describedby": `${a}-once`, value: j, onFocus: (n) => n.target.select(), "data-sentry-block": true, className: "ph-no-capture font-Mono text-xs" }), e.jsx("p", { role: "status", className: "text-xs text-[var(--text-secondary)]", children: J })] }), e.jsxs("div", { className: s ? "api-dialog-footer" : "flex justify-end gap-2", children: [e.jsxs(f, { variant: "outline", onClick: Z, children: [s ? e.jsx("img", { src: "/img/api/copy-key.svg", alt: "" }) : e.jsx(ie, { "aria-hidden": true, className: "mr-2 h-4 w-4" }), "Copy key"] }), e.jsx(f, { onClick: i, children: "Done" })] })] }) : e.jsxs("form", { noValidate: true, onSubmit: X, className: s ? "api-key-form" : "grid gap-5", children: [e.jsxs(_, { className: s ? "api-dialog-header" : void 0, children: [e.jsxs(B, { className: s ? "api-dialog-title" : void 0, children: [s && e.jsx("img", { src: "/img/api/lock.svg", alt: "" }), "Create API key"] }), e.jsx(K, { className: s ? "sr-only" : void 0, children: "Use a key to call the AnswerThis API from your own tools." })] }), e.jsxs("div", { className: s ? "api-key-body" : "grid gap-5", children: [e.jsxs("div", { className: s ? "api-key-field" : "grid gap-2", children: [e.jsx(w, { htmlFor: `${a}-name`, children: "Name" }), e.jsx(N, { id: `${a}-name`, value: $, placeholder: s ? "e.g. Thesis pipeline" : void 0, onChange: (n) => b(n.target.value), "aria-invalid": !!o.name, "aria-describedby": `${s ? `${a}-name-help ` : ""}${a}-name-error` }), s && e.jsx("p", { id: `${a}-name-help`, className: "api-field-helper", children: "Only you see this. Use it to tell your keys apart." }), e.jsx(A, { id: `${a}-name-error`, message: o.name })] }), s ? e.jsxs(e.Fragment, { children: [O, z, e.jsxs("details", { className: "api-key-advanced", children: [e.jsxs("summary", { children: [y ? "Live" : "Test", " key \xB7 expiry settings"] }), e.jsxs("div", { className: "grid gap-4", children: [M, U] })] })] }) : e.jsxs(e.Fragment, { children: [M, U, O] }), o.form && e.jsx("p", { role: "alert", className: "text-sm text-red-700", children: o.form })] }), e.jsxs("div", { className: s ? "api-dialog-footer" : "flex justify-end gap-2", children: [s && e.jsx(f, { type: "submit", disabled: d, children: d ? "Creating\u2026" : "Create key" }), e.jsx(f, { type: "button", variant: "outline", disabled: d, onClick: i, children: "Cancel" }), !s && e.jsx(f, { type: "submit", disabled: d, children: d ? "Creating\u2026" : "Create key" })] })] })] });
}
export { u as A, be as C, q as M, Ne as a, pe as b, de as c, ce as d, ve as e, je as f, ke as l, we as r, $e as u };
