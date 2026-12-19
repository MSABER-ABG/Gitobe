import { j as s, B as w, I as J, gG as Q, gH as Z, gI as ee, gJ as se, gK as te, gL as ne, A as y, g as M, bY as ae } from "./index.B4KJdnIm.js";
import { r as d, aH as ie, n as re, bn as le } from "./utils.B3KshGJL.js";
import { T as oe } from "./textarea.BopR_LSz.js";
import { i as ce } from "./emailAddress.DcAT7Wlu.js";
import { d as de } from "./differenceInCalendarDays.BiRA6S_K.js";
import { D as me, a as ue, b as xe, c as P } from "./dropdown-menu.CmGA4bIr.js";
import { S as $, a as B, b as z, c as V, d as E, e as he } from "./select.DdhLulEy.js";
import { U } from "./UserAvatar.CkM2VS6q.js";
const as = { ai_tool: [{ value: "use", label: "Can use" }, { value: "edit", label: "Can edit" }], library: [{ value: "edit", label: "Can edit" }, { value: "view", label: "Can view" }], workspace_library: [{ value: "edit", label: "Can edit" }, { value: "view", label: "Can view" }], writer: [{ value: "contribute", label: "Can edit" }, { value: "comment", label: "Can comment" }, { value: "view", label: "Can view" }], query: [{ value: "view", label: "Viewer" }, { value: "edit", label: "Editor" }], canvas: [{ value: "view", label: "Viewer" }, { value: "edit", label: "Editor" }], skill: [{ value: "use", label: "Can use" }], answer_review: [{ value: "view", label: "Can read" }] }, ve = ["library", "workspace_library"], fe = (e, t) => ve.includes(e) && t === "contribute" ? "edit" : t, pe = (e, t = /* @__PURE__ */ new Date()) => {
  const n = de(t, new Date(e));
  return n <= 0 ? "Sent today" : n === 1 ? "Sent yesterday" : `Sent ${n} days ago`;
}, q = (e) => e.split(/[,\s]+/).map((t) => t.trim().toLowerCase()).filter(Boolean), ge = (e) => e.filter((t, n) => e.indexOf(t) !== n), we = (e) => {
  const t = e.filter((n) => !ce(n));
  return t.length ? `Invalid email addresses: ${t.join(", ")}` : "";
}, je = (e) => {
  const t = [...new Set(ge(e))];
  return t.length ? `Duplicate email addresses: ${t.join(", ")}` : "";
}, be = (e) => {
  const t = q(e), n = [we(t), je(t)].filter(Boolean);
  return { emails: [...new Set(t)], errors: n };
}, ye = (e) => e.errors, Se = (e, t) => {
  const n = q(e);
  return /[,\s]$/.test(e) || n.pop(), [.../* @__PURE__ */ new Set([...n, t.toLowerCase()])].join(", ");
}, L = "remove", _ = "flex items-center gap-3 py-2.5", k = "min-w-0 flex-1", W = "truncate text-sm font-semibold text-neutral-900", G = "truncate text-xs text-neutral-600", H = "flex items-center gap-2", Ne = "truncate text-sm font-medium leading-[1.2] text-[#091E42]", Ce = "truncate text-xs leading-[1.8] text-[#5D6B82]", Ee = "h-auto w-auto shrink-0 gap-2 border-0 bg-transparent p-0 text-xs leading-[1.8] text-[#5D6B82] shadow-none focus:ring-0 [&>svg:last-child]:opacity-100", Y = (e) => e ? H : _, R = ({ contact: e, compact: t, detail: n }) => s.jsxs(s.Fragment, { children: [s.jsx(U, { name: e.name, email: e.email, photoUrl: e.photo_url, size: t ? 30 : 36, className: t ? "shrink-0" : "" }), s.jsxs("div", { className: t ? `${k} space-y-1` : k, children: [s.jsx("p", { className: t ? Ne : W, children: e.name }), s.jsx("p", { className: t ? Ce : G, children: n ?? e.email })] })] }), _e = ({ owner: e, compact: t }) => s.jsxs("div", { className: Y(t), children: [s.jsx(R, { contact: e, compact: t }), s.jsx("span", { className: t ? "shrink-0 text-xs leading-[1.8] text-[#5D6B82]" : "w-28 text-right text-sm text-neutral-600", children: "Owner" })] }), I = ({ email: e, disabled: t, onCancel: n, onConfirm: a }) => s.jsxs("div", { className: "flex shrink-0 items-center gap-2", children: [s.jsx("span", { className: "text-sm text-neutral-700", children: "Remove?" }), s.jsx(w, { type: "button", size: "sm", variant: "outline", disabled: t, onClick: n, children: "Cancel" }), s.jsx(w, { type: "button", size: "sm", variant: "destructive", disabled: t, "aria-label": `Confirm removing ${e}`, onClick: a, children: "Remove" })] }), A = (e, t) => {
  const [n, a] = d.useState(false);
  return { confirming: n, ask: () => a(true), cancel: () => a(false), confirm: () => {
    a(false), t(e);
  } };
}, K = ({ share: e, options: t, disabled: n, onPermissionChange: a, onRemove: i, compact: r }) => {
  const o = (l) => l === L ? i(e.id) : a(e.id, l);
  return s.jsxs($, { value: e.permission_level, disabled: n, onValueChange: o, children: [s.jsx(B, { "aria-label": `Permission for ${e.email}`, className: r ? Ee : t.some((l) => l.value === "comment") ? "w-[148px] shrink-0" : "w-28", children: s.jsx(z, {}) }), s.jsxs(V, { children: [t.map((l) => s.jsx(E, { value: l.value, children: l.label }, l.value)), s.jsx(he, {}), s.jsx(E, { value: L, className: "text-red-600", children: "Remove access" })] })] });
}, ke = (e) => {
  const { share: t, options: n } = e, a = A(t.id, e.onRemove), i = n.some((r) => r.value === t.permission_level);
  return s.jsxs("div", { className: Y(e.compact), children: [s.jsx(R, { contact: t.user_info ?? { name: t.email, email: t.email }, compact: e.compact }), a.confirming ? s.jsx(I, { email: t.email, disabled: e.disabled, onCancel: a.cancel, onConfirm: a.confirm }) : i ? s.jsx(K, { ...e, onRemove: a.ask }) : s.jsxs("span", { className: "text-sm text-red-600", role: "alert", children: ["Unsupported permission: ", t.permission_level] })] });
}, Re = ({ share: e, statusLabel: t, disabled: n, onResend: a, onRemove: i }) => s.jsxs(me, { children: [s.jsxs(ue, { disabled: n, "aria-label": `Invitation for ${e.email}: ${t}`, className: "flex h-7 shrink-0 items-center gap-0.5 rounded-full border border-[#DFE2E6] bg-[#F5F6F7] px-2 text-xs font-medium text-[#15294B] disabled:opacity-50", children: ["Pending", s.jsx(re, { className: "h-3.5 w-3.5", "aria-hidden": true })] }), s.jsxs(xe, { align: "end", className: "font-sans", children: [a && s.jsx(P, { onSelect: a, children: "Resend invite" }), s.jsx(P, { className: "text-red-600", onSelect: i, children: "Remove" })] })] }), Ie = ({ share: e, statusLabel: t, disabled: n, onResend: a, onRemove: i, options: r }) => {
  const o = r.find((u) => u.value === e.permission_level), l = A(e.id, i);
  return s.jsxs("div", { className: H, children: [s.jsx(R, { contact: { name: e.email, email: e.email }, detail: `${o?.label ?? e.permission_level} \xB7 ${t}`, compact: true }), l.confirming ? s.jsx(I, { email: e.email, disabled: n, onCancel: l.cancel, onConfirm: l.confirm }) : s.jsx(Re, { share: e, statusLabel: t, disabled: n, onResend: a && (() => a(e)), onRemove: l.ask })] });
}, Ae = ({ share: e, statusLabel: t, options: n, disabled: a, onResend: i, onRemove: r, onPermissionChange: o }) => {
  const l = n.find((c) => c.value === e.permission_level), u = A(e.id, r);
  return s.jsxs("div", { className: o ? `${_} flex-wrap` : _, children: [s.jsx("div", { className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F6F7] text-sm font-semibold text-neutral-500", children: "?" }), s.jsxs("div", { className: k, children: [s.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [s.jsx("p", { className: W, children: e.email }), s.jsx("span", { className: "rounded-md bg-orange-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#D97707]", children: t })] }), s.jsxs("p", { className: G, children: ["Invited as ", l?.label ?? e.permission_level] })] }), u.confirming ? s.jsx(I, { email: e.email, disabled: a, onCancel: u.cancel, onConfirm: u.confirm }) : s.jsxs(s.Fragment, { children: [o && l && s.jsx(K, { share: e, options: n, disabled: a, onPermissionChange: o, onRemove: u.ask }), i && s.jsx(w, { type: "button", size: "sm", variant: "outline", disabled: a, onClick: () => i(e), children: "Resend" }), s.jsx(w, { type: "button", size: "icon", variant: "ghost", disabled: a, "aria-label": `Remove access for ${e.email}`, onClick: u.ask, children: s.jsx(ie, { className: "h-4 w-4 text-red-600" }) })] })] });
}, Fe = ({ compact: e, ...t }) => e ? s.jsx(Ie, { ...t }) : s.jsx(Ae, { ...t }), Oe = 5, Pe = (e, t) => {
  const n = e.toLowerCase().split(/[,\s]+/), a = n[n.length - 1];
  return a ? t.filter((i) => !n.includes(i.email.toLowerCase())).filter((i) => `${i.name} ${i.email}`.toLowerCase().includes(a)).slice(0, Oe) : [];
}, Le = ({ suggestions: e, onPick: t }) => s.jsx("ul", { className: "divide-y divide-[#DFE2E6] rounded-lg border border-[#DFE2E6] bg-white shadow-sm", role: "listbox", children: e.map((n) => s.jsx("li", { children: s.jsxs("button", { type: "button", role: "option", "aria-selected": false, className: "flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-[#F5F6F7]", onClick: () => t(n.email), children: [s.jsx(U, { name: n.name, email: n.email, photoUrl: n.photo_url, size: 28 }), s.jsxs("span", { className: "min-w-0", children: [s.jsx("span", { className: "block truncate text-sm font-medium", children: n.name }), s.jsx("span", { className: "block truncate text-xs text-neutral-600", children: n.email })] })] }) }, n.email)) }), Te = ({ id: e, permission: t, options: n, onChange: a, className: i }) => s.jsxs($, { value: t, onValueChange: a, children: [s.jsx(B, { id: e, "aria-label": "Role for new people", className: i ?? (n.some((r) => r.value === "comment") ? "w-[148px] shrink-0" : "w-28"), children: s.jsx(z, {}) }), s.jsx(V, { children: n.map((r) => s.jsx(E, { value: r.value, children: r.label }, r.value)) })] }), De = (e) => {
  const t = d.useId(), n = e.options.some((c) => c.value === "comment"), a = Pe(e.emailInput, e.teammates), i = (c) => {
    c.key !== "Enter" || c.nativeEvent.isComposing || (c.preventDefault(), e.onSubmit());
  }, r = (c) => s.jsx(J, { id: `${t}-emails`, "aria-label": "Add people by email", placeholder: e.compact ? "Add people by name or email" : "Add people by email", value: e.emailInput, onChange: (x) => e.onEmailChange(x.target.value), onKeyDown: i, className: c }), o = (c) => e.options.length > 1 && s.jsx(Te, { id: `${t}-role`, permission: e.permission, options: e.options, onChange: e.onPermissionChange, className: c }), l = e.compact ? e.isSending ? "Sharing\u2026" : "Share" : e.isSending ? "Inviting\u2026" : "Invite", u = !e.emailInput.trim() || e.isSending;
  return s.jsxs("div", { className: "space-y-2", children: [e.previewOnly ? s.jsxs(s.Fragment, { children: [s.jsx("label", { htmlFor: `${t}-emails`, className: "block text-sm font-medium", children: "Colleague\u2019s email" }), r("h-11 rounded-lg text-base shadow-none sm:text-sm")] }) : e.compact ? s.jsxs("div", { "data-onboarding": "share_invite", className: "flex items-center gap-[9px]", children: [r("h-[35px] min-w-0 flex-1 rounded-lg border-[#DFE2E6] bg-white px-3 text-[13px] tracking-[-0.13px] text-[#091E42] shadow-none placeholder:text-[#8993A4]"), o("h-[35px] w-auto shrink-0 gap-1 rounded-lg border-0 bg-[#F5F6F7] px-3 text-[13px] font-medium text-[#091E42] shadow-none focus:ring-0 [&>svg:last-child]:opacity-100"), s.jsx(w, { type: "button", disabled: u, onClick: e.onSubmit, className: "h-[35px] shrink-0 rounded-lg bg-brandMaroon px-3 text-sm font-medium tracking-[-0.14px] text-white hover:bg-[var(--accent-primary-dim)]", children: l })] }) : s.jsxs("div", { "data-onboarding": "share_invite", className: n ? "flex flex-wrap items-center gap-2" : "flex items-center gap-2", children: [r(n ? "min-w-0 basis-full sm:flex-1 sm:basis-auto" : "flex-1"), o(), s.jsx(w, { type: "button", disabled: u, onClick: e.onSubmit, children: l })] }), a.length > 0 && s.jsx(Le, { suggestions: a, onPick: e.onAddEmail }), e.error && s.jsx("p", { className: "whitespace-pre-line text-sm text-red-600", role: "alert", children: e.error })] });
}, Me = (e, t, n) => {
  let a = true;
  return e ? (n({ status: "loading", rows: [] }), Q(e, t, (i) => a && n({ status: "ready", owner: i.owner, rows: i.shares.map((r) => ({ ...r, permission_level: fe(t, r.permission_level) })) }), (i) => a && n({ status: "error", rows: [], message: i })), () => {
    a = false;
  }) : (n({ status: "error", rows: [], message: "Shared resource is unavailable." }), () => {
    a = false;
  });
}, $e = ({ resourceId: e, resourceType: t, accessVersion: n }) => {
  const [a, i] = d.useState({ status: "loading", rows: [] }), [r, o] = d.useState(0);
  return d.useEffect(() => Me(e, t, i), [e, t, r, n]), { state: a, retry: () => o((x) => x + 1), remove: (x) => i((v) => ({ ...v, rows: v.rows.filter((j) => j.id !== x) })), update: (x, v) => i((j) => ({ ...j, rows: j.rows.map((h) => h.id === x ? { ...h, permission_level: v } : h) })) };
}, Be = (e, t) => {
  let n = true;
  return e([]), t(""), Z().then((a) => n && e(a.teams || [])).catch((a) => n && t(a instanceof Error ? a.message : String(a))), () => {
    n = false;
  };
}, ze = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.flatMap((n) => n.members).forEach((n) => t.set(n.email.toLowerCase(), n)), [...t.values()];
}, Ve = (e, t) => {
  const [n, a] = d.useState([]), [i, r] = d.useState("");
  return d.useEffect(() => Be(a, r), [e, t]), { teammates: ze(n), error: i };
}, N = (e) => `${e} ${e === 1 ? "person" : "people"}`, X = (e, t) => t === "answer_review" ? `We couldn't confirm email delivery to ${N(e)}. ${e === 1 ? "The invitation is" : "The invitations are"} pending. If needed, wait 30 seconds, then choose Pending \u2192 Resend invite.` : `Invitation created. We couldn't confirm the email was delivered to ${N(e)}; you can share the link instead.`, Ue = (e, t) => {
  const n = d.useRef(false), a = d.useRef(/* @__PURE__ */ new Map()), [i, r] = d.useState(""), [o, l] = d.useState(""), [u, c] = d.useState([]), [x, v] = d.useState(e.permissionOptions[0].value), [j, h] = d.useState(""), [S, m] = d.useState(false);
  d.useEffect(() => v(e.permissionOptions[0].value), [e.permissionOptions, e.resourceId]);
  const f = (p) => {
    if (n.current = false, m(false), h(ye(p).join(`
`)), !p.total_invitations) return;
    if (c([]), e.resourceType === "answer_review" && o.trim()) for (const O of p.shares) O.submission_status !== "not_attempted" && a.current.set(O.id, o.trim());
    const g = p.submission_counts;
    g.accepted && y.success(e.resourceType === "answer_review" ? `Review access pending for ${N(g.accepted)}` : `Invitation submitted to the email provider for ${N(g.accepted)}`), g.unknown && y.info(X(g.unknown, e.resourceType)), g.not_attempted && y.info(`${N(g.not_attempted)} ${g.not_attempted === 1 ? "is" : "are"} already awaiting acceptance; no email was resent`), r(""), l(""), t(), e.onSharesUpdate?.();
  };
  return { emailInput: i, note: o, previewEmails: u, edit: () => {
    c([]), h("");
  }, reviewNotes: a, setNote: l, permission: x, error: j, sending: S, changeEmail: (p) => {
    r(p), h("");
  }, setPermission: v, send: () => {
    if (n.current) return;
    const p = be(i);
    if (!p.emails.length) return h("Enter at least one email address.");
    if (p.errors.length) return h(p.errors.join(`
`));
    if (e.resourceType === "answer_review" && !u.length) {
      h(""), c(p.emails);
      return;
    }
    n.current = true, m(true), h(""), ee({ resource_id: e.resourceId, resource_type: e.resourceType, emails: p.emails, permission_level: x, ...e.resourceType === "answer_review" && o.trim() ? { note: o.trim() } : {} }, f, (g) => {
      n.current = false, m(false), h(g);
    });
  }, addEmail: (p) => {
    r((g) => Se(g, p)), h("");
  } };
}, qe = (e, { resourceType: t, permissionOptions: n, onSharesUpdate: a }) => {
  const i = t === "writer" ? n : void 0, r = d.useRef(false), [o, l] = d.useState(false), [u, c] = d.useState(""), x = () => r.current ? false : (r.current = true, l(true), c(""), true), v = () => {
    r.current = false, l(false);
  };
  return { isMutating: o, error: u, remove: (m) => {
    x() && ne(m, (f) => {
      y.success(f), e.remove(m), v(), a?.();
    }, (f) => {
      c(f), v();
    });
  }, resend: (m, f) => {
    x() && te(m.id, m.updated_at, (b) => {
      b.submission_status === "accepted" ? y.success(t === "answer_review" ? "Review invitation updated. Acceptance is pending." : "Invitation submitted to the email provider") : y.info(X(1, t)), v(), e.retry(), a?.();
    }, (b) => {
      c(b), v();
    }, f);
  }, update: (m, f) => {
    x() && se(m, f, (b) => {
      const C = i?.find((F) => F.value === f)?.label;
      y.success(C ? `Changed to ${C.toLowerCase()}` : b), e.update(m, f), v(), a?.();
    }, (b) => {
      c(b), v();
    });
  } };
}, We = (e) => {
  const t = $e(e), n = Ve(e.resourceId, e.resourceType), a = Ue(e, t.retry), i = qe(t, e);
  return { shares: t, teammates: n, invitation: a, mutations: i };
}, T = (e) => e.status === "accepted", Ge = (e, t) => e.status !== "pending" ? e.status : t === "answer_review" ? "Awaiting acceptance" : pe(e.created_at), D = ({ title: e, count: t, children: n }) => s.jsxs("section", { className: "space-y-1", children: [s.jsxs("h3", { className: "text-sm font-semibold text-neutral-900", children: [e, s.jsxs("span", { className: "text-neutral-500", children: [" \xB7 ", t] })] }), s.jsx("div", { className: "divide-y divide-[#DFE2E6]", children: n })] }), He = ({ state: e, onRetry: t }) => e.status === "loading" ? s.jsx("p", { className: "py-6 text-sm text-neutral-600", children: "Loading access\u2026" }) : s.jsxs("div", { className: "space-y-3 py-6", role: "alert", children: [s.jsx("p", { className: "text-sm text-red-600", children: e.message }), s.jsx(w, { type: "button", variant: "outline", onClick: t, children: "Retry" })] }), Ye = ({ controller: e, manageOnly: t, options: n, resourceType: a, compact: i }) => {
  const { state: r } = e.shares;
  if (r.status !== "ready") return s.jsx(He, { state: r, onRetry: e.shares.retry });
  const o = r.rows.filter(T), l = r.rows.filter((m) => !T(m));
  if (a === "answer_review" && i && !r.rows.length) return null;
  const { isMutating: u, update: c, remove: x, resend: v } = e.mutations, j = s.jsx(_e, { owner: r.owner, compact: i }), h = o.map((m) => s.jsx(ke, { share: m, options: n, disabled: u, onPermissionChange: c, onRemove: x, compact: i }, m.id)), S = l.map((m) => s.jsx(Fe, { share: m, statusLabel: Ge(m, a), options: n, disabled: u, onPermissionChange: a === "writer" ? c : void 0, onResend: t ? void 0 : (f) => v(f, e.invitation.reviewNotes.current.get(f.id)), onRemove: x, compact: i }, m.id));
  return i ? s.jsxs("div", { className: "space-y-4", children: [a !== "answer_review" && j, h, S] }) : s.jsxs(s.Fragment, { children: [s.jsxs(D, { title: "People with access", count: o.length + 1, children: [j, h] }), l.length > 0 && s.jsx(D, { title: "Invited, not accepted yet", count: l.length, children: S })] });
}, Ke = ({ invitation: e }) => {
  const t = d.useRef(null), [n, a] = d.useState(false);
  return d.useEffect(() => {
    t.current?.focus();
    const i = window.setTimeout(() => a(true), 500);
    return () => window.clearTimeout(i);
  }, []), s.jsxs("div", { className: "space-y-5 text-sm text-[#091E42] [overflow-wrap:anywhere]", children: [s.jsx(M, { ref: t, tabIndex: -1, className: "pr-8 text-xl outline-none", children: "Preview email" }), s.jsxs("p", { children: [s.jsx("span", { className: "text-[#505F79]", children: "To: " }), e.previewEmails.join(", ")] }), s.jsxs("div", { className: "space-y-3 rounded-xl border border-[#DFE2E6] p-4", children: [s.jsx("h3", { className: "font-semibold", children: "Answer for review" }), e.note.trim() && s.jsx("blockquote", { className: "border-l-2 border-brandMaroon pl-3", children: e.note.trim() }), s.jsx("p", { children: "Read only. No other answers or files." }), s.jsx("p", { className: "text-xs text-[#505F79]", children: "The invitation expires in 30 days." })] }), s.jsx("p", { className: "text-[#505F79]", children: "Invitations go out separately with your name, email address and a link. The email doesn\u2019t include the question or answer." }), e.error && s.jsx("p", { role: "alert", className: "whitespace-pre-line text-red-600", children: e.error }), s.jsxs("div", { className: "flex justify-end gap-2 border-t pt-4", children: [s.jsx(w, { type: "button", variant: "outline", onClick: e.edit, disabled: e.sending, children: "Back" }), s.jsx(w, { type: "button", onClick: e.send, disabled: !n || e.sending, children: e.sending ? "Sending\u2026" : "Send invitation" })] })] });
}, is = (e) => {
  const t = We(e), { invitation: n, teammates: a, mutations: i } = t, r = e.resourceType === "answer_review";
  return n.previewEmails.length ? s.jsx(Ke, { invitation: n }) : s.jsxs("div", { className: r ? "space-y-5 text-sm text-[#091E42] [overflow-wrap:anywhere]" : e.compact ? "space-y-6 font-sans" : "space-y-5 font-sans", children: [r && s.jsxs("div", { className: "space-y-2 pr-7", children: [s.jsx(M, { className: "text-xl", children: e.manageOnly ? "Manage review access" : "Ask a colleague to review" }), s.jsx("p", { className: "line-clamp-2 text-[#505F79]", children: e.review?.question })] }), !e.manageOnly && s.jsx(De, { previewOnly: r, emailInput: n.emailInput, permission: n.permission, options: e.permissionOptions, teammates: a.teammates, isSending: n.sending, error: [n.error, a.error].filter(Boolean).join(`
`), compact: e.compact, onEmailChange: n.changeEmail, onAddEmail: n.addEmail, onPermissionChange: n.setPermission, onSubmit: n.send }), r && s.jsxs("div", { className: "space-y-2 rounded-xl border border-[#DFE2E6] p-4", children: [s.jsxs("p", { className: "flex items-center justify-between gap-2 font-semibold", children: ["Only this answer \xB7 Read only", s.jsx(le, { size: 16, "aria-hidden": true })] }), s.jsx("p", { className: "text-[#505F79]", children: "Other answers and files stay private. Existing link permissions stay the same." }), s.jsxs("details", { children: [s.jsx("summary", { className: "cursor-pointer font-medium text-brandMaroon", children: "See what they can read" }), s.jsxs("div", { className: "mt-2 max-h-44 space-y-2 overflow-auto whitespace-pre-wrap", children: [s.jsx("strong", { children: e.review?.question }), s.jsx("p", { children: e.review?.answer })] })] })] }), r && !e.manageOnly && s.jsxs(s.Fragment, { children: [s.jsxs("label", { className: "block space-y-2", children: [s.jsxs("span", { className: "font-medium", children: ["Add a note", " ", s.jsx("span", { className: "font-normal text-[#505F79]", children: "(optional)" })] }), s.jsx(oe, { "aria-label": "Note for your colleague", placeholder: "What would you like them to check?", rows: 2, maxLength: 300, className: "resize-y rounded-lg text-base shadow-none sm:text-sm", value: n.note, onChange: (o) => n.setNote(o.target.value) }), s.jsx("span", { className: "block text-xs text-[#505F79]", children: "Included in the email. No links. Notes aren\u2019t saved after closing." })] }), s.jsxs("div", { className: "flex justify-end gap-2 border-t pt-4", children: [s.jsx(ae, { asChild: true, children: s.jsx(w, { type: "button", variant: "outline", children: "Cancel" }) }), s.jsx(w, { type: "button", disabled: !n.emailInput.trim(), onClick: n.send, children: "Preview email" })] })] }), i.error && s.jsx("p", { className: "whitespace-pre-line text-sm text-red-600", role: "alert", children: i.error }), s.jsx(Ye, { manageOnly: e.manageOnly, controller: t, options: e.permissionOptions, resourceType: e.resourceType, compact: e.compact })] });
};
export { is as P, as as S, ye as i, fe as n, be as p, We as u };
