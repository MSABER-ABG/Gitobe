import { bR as P, j as e, C as W, y as K, I as L, h as X, B as M, dP as q, D as V, e as U, f as Y, g as J, A as b, gI as Q } from "./index.B4KJdnIm.js";
import { S as Z, aG as ee, aH as te, X as se, r as m } from "./utils.B3KshGJL.js";
import { S as ae, a as ne, b as re, c as ie, d as le } from "./select.DdhLulEy.js";
import { S as N, p as oe, i as ce } from "./PeopleAccessPanel.CZlhXjnU.js";
const je = "grid min-w-[628px] grid-cols-[minmax(220px,442fr)_minmax(108px,179fr)_minmax(132px,213fr)_minmax(92px,274fr)_24px] items-center pl-6 pr-7", we = "truncate pr-3 font-Geist text-[13px] leading-[1.5] text-[#243757]", Se = "flex h-8 cursor-pointer items-center gap-2 rounded-[4px] px-1 py-1.5 font-Geist text-sm text-black focus:bg-[#F5F6F7]", de = "rounded-[4px] border-[#7A8699] bg-white shadow-none data-[state=checked]:border-[#98A1B0] data-[state=checked]:bg-brandMaroon data-[state=checked]:text-white [&_svg]:h-3 [&_svg]:w-3", ve = `${P} mx-auto mt-0 max-h-[85dvh] max-w-[480px] rounded-t-[16px] border-[#DFE2E6] px-4 pt-2 font-Geist`, Ee = "relative before:absolute before:-inset-3 before:content-['']", xe = "relative before:absolute before:inset-x-0 before:-inset-y-3 before:content-['']", E = `${xe} flex items-center gap-1 font-Geist text-xs leading-[1.2] text-black hover:opacity-80`;
function me({ selectedCount: t, onClear: n, disabled: r = false, children: s, className: l, ariaLabel: o, clearLabel: j = "Clear selection" }) {
  return e.jsxs("div", { role: o ? "toolbar" : void 0, "aria-label": o, className: K("flex min-h-[57px] shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-[0.5px] border-[#E3C3CC] bg-[#F6ECEF] px-4 py-[15px]", l), children: [e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx(W, { checked: true, disabled: r, "aria-label": "Deselect all", onCheckedChange: n, className: de }), e.jsxs("span", { className: "font-Geist text-sm font-semibold leading-[1.8] tracking-[-0.14px] text-brandMaroon", children: [t.toLocaleString(), " selected"] })] }), s, e.jsxs("button", { type: "button", "aria-label": j, disabled: r, className: `${E} ml-auto disabled:opacity-50`, onClick: n, children: [e.jsx(se, { size: 16 }), " Clear"] })] });
}
function Ce({ selectedCount: t, onShare: n, onMove: r, onDelete: s, onClear: l, deleting: o }) {
  return e.jsxs(me, { selectedCount: t, onClear: l, children: [e.jsxs("button", { type: "button", className: E, onClick: n, children: [e.jsx(Z, { size: 16 }), " Share"] }), e.jsxs("button", { type: "button", className: E, onClick: r, children: [e.jsx(ee, { size: 16 }), " Move to"] }), e.jsxs("button", { type: "button", className: `${E} !text-brandMaroon disabled:opacity-50`, disabled: o, onClick: s, children: [e.jsx(te, { size: 16 }), " Delete"] })] });
}
const he = (t) => new Promise((n, r) => {
  Q(t, n, (s) => r(new Error(s)));
}), g = (t, n) => n === "writer" ? `${t} document${t === 1 ? "" : "s"}` : `${t} search${t === 1 ? "" : "es"}`, pe = ({ sent: t, waiting: n, noAccount: r }, s) => {
  const l = (o) => s > 1 ? ` for ${g(o, "writer")}` : "";
  t && b.success(`Invitation${s > 1 ? "s" : ""} sent${l(t)} \u2014 they'll get access after accepting`), r.size && b.info(`${[...r].join(", ")} ${r.size === 1 ? "doesn't" : "don't"} have an AnswerThis account yet \u2014 they need to sign up first`), n && b.info(`Already invited${l(n)} \u2014 no new email was sent; waiting for them to accept`);
}, T = ({ open: t, onOpenChange: n, items: r, resourceType: s, mobile: l = false, onShared: o }) => {
  const [j, _] = m.useState(""), [k, y] = m.useState(N[s][0].value), [D, h] = m.useState(""), [i, $] = m.useState(false), [u, A] = m.useState(r), [I, R] = m.useState(r.length), [H, z] = m.useState(t);
  t !== H && (z(t), t && (_(""), y(N[s][0].value), h(""), A(r), R(r.length)));
  const G = N[s], B = async () => {
    const a = oe(j);
    if (!a.emails.length) return h("Enter at least one email address.");
    if (a.errors.length) return h(a.errors.join(`
`));
    h(""), $(true);
    const p = [], w = [], S = /* @__PURE__ */ new Set(), C = { sent: 0, waiting: 0, noAccount: /* @__PURE__ */ new Set() };
    for (const c of u) try {
      const f = await he({ resource_id: c.id, resource_type: s, emails: a.emails, permission_level: k }), d = ce(f);
      if (d.length && !f.total_invitations) throw new Error(d.join(`
`));
      d.forEach((x) => S.add(x));
      const O = (f.shares ?? []).filter((x) => x.submission_status !== "not_attempted");
      C[O.length ? "sent" : "waiting"] += 1, O.filter((x) => !x.user_exists).forEach((x) => C.noAccount.add(x.email));
    } catch (f) {
      const d = f instanceof Error ? f.message : "Failed";
      p.push(c), w.push(d), S.add(u.length > 1 && c.title ? `${c.title}: ${d}` : d);
    }
    $(false);
    const v = u.filter((c) => !p.includes(c));
    if (s === "writer" ? pe(C, u.length) : v.length && b.success(`Shared ${g(v.length, s)}`), v.length && o?.(v.map((c) => c.id)), w.length && b.error(`Could not share ${g(w.length, s)}: ${w[0]}`), !p.length && !S.size) return n(false);
    h([...S].join(`
`)), A(p), p.length && R(p.length);
  }, F = e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: "space-y-2 px-6 pb-4", children: [e.jsxs("div", { className: s === "writer" ? "flex flex-col gap-2 sm:flex-row sm:items-center" : "flex items-center gap-2", children: [e.jsx(L, { "aria-label": "Add people by email", placeholder: "Add people by email", value: j, disabled: i, onChange: (a) => {
    _(a.target.value), h("");
  }, onKeyDown: (a) => {
    a.key === "Enter" && (a.preventDefault(), i || B());
  }, className: s === "writer" ? "min-w-0 flex-1 max-md:text-[16px]" : "flex-1 max-md:text-[16px]" }), e.jsxs(ae, { value: k, disabled: i, onValueChange: (a) => y(a), children: [e.jsx(ne, { "aria-label": "Role for new people", className: s === "writer" ? "w-full min-w-[148px] shrink-0 sm:w-auto" : "w-28", children: e.jsx(re, {}) }), e.jsx(ie, { children: G.map((a) => e.jsx(le, { value: a.value, children: a.label }, a.value)) })] })] }), D && e.jsx("p", { className: "whitespace-pre-line text-sm text-red-600", role: "alert", children: D }), l ? e.jsx("p", { className: "text-xs text-neutral-600", children: "Each person gets one email per document." }) : e.jsxs(X, { className: "text-xs text-neutral-600", children: ["Each person gets one email per", " ", s === "writer" ? "document" : "search", "."] })] }), e.jsxs("div", { className: "flex justify-end gap-2 rounded-b-lg bg-[#F5F6F7] px-6 py-3", children: [e.jsx(M, { variant: "outline", disabled: i, onClick: () => n(false), children: "Cancel" }), e.jsx(M, { className: "bg-brandMaroon text-white hover:bg-[var(--accent-primary-dim)]", disabled: i || !u.length, onClick: () => void B(), children: i ? "Sharing\u2026" : "Share" })] })] });
  return l ? e.jsx(q, { open: t, onClose: () => !i && n(false), title: `Share ${g(I, s)}`, bodyClassName: "px-0 pt-4", children: F }) : e.jsx(V, { open: t, onOpenChange: (a) => !i && n(a), children: e.jsxs(U, { className: "max-h-screen-header overflow-y-auto p-0 font-sans sm:max-w-lg", onInteractOutside: (a) => i && a.preventDefault(), onEscapeKeyDown: (a) => i && a.preventDefault(), children: [e.jsx(Y, { className: "px-6 pt-6", children: e.jsxs(J, { className: "pr-6 text-xl font-semibold leading-snug", children: ["Share ", g(I, s)] }) }), F] }) });
}, Ne = ({ items: t, ...n }) => e.jsx(T, { ...n, resourceType: "query", items: t.map((r) => ({ id: r.queryHash, title: r.title })) }), _e = ({ documents: t, ...n }) => e.jsx(T, { ...n, resourceType: "writer", items: t });
export { me as B, we as C, Se as M, de as R, ve as S, Ee as T, _e as W, xe as a, Ce as b, je as c, Ne as d };
