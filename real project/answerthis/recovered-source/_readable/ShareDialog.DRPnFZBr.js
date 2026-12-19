import { j as e, I as pe, eA as he, ex as me, ey as ge, ez as C, gM as fe, gN as be, gO as ye, D as U, e as $, f as V, g as K, B as je, A as k, eB as ve } from "./index.B4KJdnIm.js";
import { r as p, m as Ne, aS as we, bn as Se, at as Ee, C as Le } from "./utils.B3KshGJL.js";
import { P as q, S as Ce } from "./PeopleAccessPanel.CZlhXjnU.js";
import { S as z, a as G, b as W, c as X, d as f } from "./select.DdhLulEy.js";
import { c as De } from "./copyText.Ci7iuZoE.js";
import { T as Ae } from "./textarea.BopR_LSz.js";
import { u as ke } from "./useCopiedFlag.2RwihcL0.js";
import { d as Oe } from "./differenceInCalendarDays.BiRA6S_K.js";
const Fe = "block text-sm font-medium text-neutral-900", Pe = ({ id: s, controller: t }) => e.jsxs("div", { className: "space-y-1.5", children: [e.jsx("label", { htmlFor: s, className: Fe, children: "Description" }), e.jsx(Ae, { id: s, value: t.details.description ?? "", disabled: t.busy, onChange: (a) => t.setDetails({ ...t.details, description: a.target.value }), placeholder: "Optional: a short summary to help others find this review", className: "min-h-24 resize-none" })] }), Te = ({ controller: s }) => {
  const t = p.useId(), a = s.share?.visibility === "public";
  return e.jsxs("div", { className: "space-y-4 font-sans", children: [e.jsx("p", { className: "text-sm text-neutral-600", children: a ? "This review is live as a public question. Anyone with the link can read it." : "Publishing lists this review as a public question that anyone can read. Your name is shown as the author." }), a && e.jsx(pe, { "aria-label": "Public link", value: s.share?.url, readOnly: true, className: "bg-[#F5F6F7] text-sm" }), e.jsx(Pe, { id: t, controller: s }), e.jsx("aside", { role: "note", "aria-label": "Public sharing notice", className: "rounded-lg border border-brandMaroon bg-[var(--citation-pill-bg)] px-4 py-3", children: e.jsx("p", { className: "text-xs leading-[22px] text-brandMaroon", children: "Publishing makes this conversation, citations, and all uploaded and generated files public\u2014including future changes. Anyone with the link can view and copy them. Only share content you have permission to publish. Unpublishing won\u2019t remove existing copies." }) }), s.error && e.jsx("p", { className: "text-sm text-red-600", role: "alert", children: s.error })] });
}, J = { category: "Other", description: "" }, D = (s) => s?.visibility === "public" ? { category: s.category ?? "Other", description: s.description ?? "" } : J, _e = (s, t) => {
  if (s?.visibility !== "public") return false;
  const a = D(s);
  return a.category !== t.category || a.description !== (t.description ?? "").trim();
}, _ = (s) => s instanceof Error ? s.message : String(s), Ie = async (s, t) => {
  if (t?.visibility === "private") return t;
  const a = await C(s, { unlessRestricted: true, automatic: true });
  return t ? { ...a, openCount: t.openCount } : a;
}, Q = (s) => {
  const [t, a] = p.useState(void 0), [r, n] = p.useState(null), [l, u] = p.useState(), [i, d] = p.useState(), [c, o] = p.useState(J), [m, P] = p.useState(false), [oe, j] = p.useState("");
  p.useEffect(() => {
    let x = true;
    return Promise.all([he(s), me(s)]).then(async ([h, g]) => {
      if (!x) return [void 0, null];
      if (u(g.title), d(g.linkExpiresAt), g.restricted || !g.guarded) return [h, h];
      try {
        const y = await Ie(s, h);
        return [h ?? y, y];
      } catch (y) {
        return x ? y instanceof ge ? [null, null] : (j(_(y)), [h, null]) : [void 0, null];
      }
    }).then(([h, g]) => {
      !x || h === void 0 || (a(h), n(g), o(D(h)));
    }).catch(() => {
      x && j("Could not load sharing options. Close and reopen to retry.");
    }), () => {
      x = false;
    };
  }, [s]);
  const v = async (x) => {
    P(true), j("");
    try {
      return await x(), true;
    } catch (h) {
      return j(_(h)), false;
    } finally {
      P(false);
    }
  }, w = (x) => {
    a(x), o(D(x));
  }, ce = () => v(async () => {
    w(await fe(s, { category: c.category, description: c.description?.trim() ?? "" })), r || n(await C(s, { unlessRestricted: true, automatic: true }).catch(() => null));
  }), T = () => d((x) => x === void 0 ? void 0 : null), de = () => v(async () => {
    const x = await C(s);
    w(x), n(x), T();
  }), ue = () => v(async () => {
    await be(s), w(null), n(null), T();
  }), xe = (x) => v(async () => d(await ye(s, x)));
  return { share: t, readOnly: r, title: l, expiresAt: i, details: c, setDetails: o, busy: m, error: oe, dirty: t === void 0 ? false : _e(t, c), publish: ce, enableLink: de, restrict: ue, setExpiry: xe };
}, Re = "bg-brandMaroon text-white hover:bg-[var(--accent-primary-dim)]", Z = ({ link: s, onBack: t, onDone: a, onPublished: r }) => {
  const n = s.share?.visibility === "public", l = async () => {
    if (await s.publish()) {
      if (n) return a();
      k.success("Published as a public question"), r?.();
    }
  };
  return e.jsxs("div", { className: "space-y-4 p-4", children: [t ? e.jsxs("button", { type: "button", className: "flex items-center gap-1 text-sm font-medium text-neutral-700 hover:text-neutral-900", onClick: t, children: [e.jsx(Ne, { className: "h-4 w-4" }), "Back"] }) : e.jsx("h2", { className: "text-base font-semibold text-neutral-900", children: n ? "Listed as a public question" : "List as a public question" }), e.jsx(Te, { controller: s }), e.jsx("div", { className: "flex justify-end", children: e.jsx(je, { className: Re, disabled: s.busy || n && !s.dirty, onClick: l, children: s.busy ? "Saving\u2026" : n ? "Save" : "Publish" }) })] });
}, Be = ({ queryHash: s, onOpenChange: t, onPublished: a }) => {
  const r = Q(s), { busy: n } = r;
  return e.jsx(U, { open: true, onOpenChange: (l) => !n && t(l), children: e.jsxs($, { restoreFocus: true, className: "max-h-screen-header overflow-y-auto p-0 font-sans sm:max-w-lg", onInteractOutside: (l) => n && l.preventDefault(), onEscapeKeyDown: (l) => n && l.preventDefault(), children: [e.jsx(V, { className: "sr-only", children: e.jsx(K, { children: "List as a public question" }) }), r.share === void 0 ? e.jsx("p", { className: `p-4 text-sm ${r.error ? "text-red-600" : "text-neutral-600"}`, role: r.error ? "alert" : void 0, children: r.error || "Loading sharing options\u2026" }) : e.jsx(Z, { link: r, onDone: () => t(false), onPublished: a })] }) });
}, ss = ({ open: s, ...t }) => s ? e.jsx(Be, { ...t }, t.queryHash) : null, S = "max-w-full truncate text-left text-sm font-medium text-brandMaroon hover:underline", O = "text-xs leading-[1.8] text-[#5D6B82]", F = e.jsx("div", { className: "h-px w-full bg-[#EBEDF0]" }), A = "flex h-[35px] w-auto shrink-0 items-center gap-1 rounded-lg border-0 bg-[#F5F6F7] px-3 text-[13px] font-medium leading-[1.5] text-[#091E42] shadow-none hover:bg-[#EBEDF0] focus:ring-0 disabled:opacity-50 [&>svg:last-child]:opacity-100", H = "w-[222px] rounded-lg border-[#EBEDF0] p-1 font-sans shadow-[0px_2.08px_8px_1px_#004da71a]", b = "h-8 rounded px-2 text-[13px] leading-[1.5] text-[#091E42] focus:bg-[#F5F6F7]", Me = (s) => s === 0 ? "Not opened yet" : `Opened ${s} ${s === 1 ? "time" : "times"}`, ee = ({ text: s, label: t, icon: a, failure: r, ...n }) => {
  const [l, u] = ke(), i = async () => {
    try {
      await De(s), u();
    } catch {
      k.error(r);
    }
  };
  return e.jsxs("button", { type: "button", ...n, onClick: i, children: [a, l ? "Copied" : t] });
}, se = 24 * 60 * 60 * 1e3, I = [1, 7, 30], E = "never", N = "current", R = "date", Ye = (s) => Oe(new Date(s), /* @__PURE__ */ new Date()), B = (s) => s < 1 ? "Expires today" : `Expires in ${s} ${s === 1 ? "day" : "days"}`, M = () => new Date(Date.now() + se).toLocaleDateString("en-CA"), Ue = ({ link: s, expiresAt: t, disabled: a }) => {
  const [r, n] = p.useState(false), l = t ? Ye(t) : null, u = I.find((o) => o === l), i = l === null ? E : u ? String(u) : N, d = (o) => {
    n(false), s.setExpiry(o);
  }, c = (o) => {
    o === R ? n(true) : o === E ? d(null) : o !== N && d(new Date(Date.now() + Number(o) * se).toISOString());
  };
  return e.jsxs(e.Fragment, { children: [e.jsxs(z, { value: i, disabled: a || s.busy, onValueChange: c, children: [e.jsxs(G, { "aria-label": "Link expires", className: A, children: [e.jsx(Le, { className: "h-4 w-4 shrink-0", "aria-hidden": true }), e.jsx(W, {})] }), e.jsxs(X, { align: "start", className: H, children: [e.jsx(f, { value: E, className: b, children: "Never expires" }), I.map((o) => e.jsx(f, { value: String(o), className: b, children: B(o) }, o)), i === N && l !== null && e.jsx(f, { value: N, className: b, children: B(l) }), e.jsx(f, { value: R, className: b, children: "Choose a date" })] })] }), r && !a && e.jsx("input", { type: "date", "aria-label": "Link expiry date", min: M(), autoFocus: true, className: `${A} min-w-0`, onChange: (o) => {
    const m = o.currentTarget.valueAsDate;
    m && o.currentTarget.value >= M() && d(new Date(m.getUTCFullYear(), m.getUTCMonth(), m.getUTCDate(), 23, 59, 59).toISOString());
  } })] });
}, L = "link", Y = "restricted", te = ({ on: s, note: t, detail: a, busy: r, error: n, onToggle: l, children: u }) => {
  const i = s ? we : Se, d = p.useId();
  return e.jsxs("section", { className: "flex flex-col gap-4", children: [e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx("span", { className: "flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#EBEDF0]", children: e.jsx(i, { className: "h-4 w-4 text-[#091E42]", "aria-hidden": true }) }), e.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [e.jsxs(z, { value: s ? L : Y, disabled: r, onValueChange: (c) => {
    c === L !== s && l(!s);
  }, children: [e.jsx(G, { "aria-label": "Who can open the link", "aria-describedby": d, className: "h-auto w-auto justify-start gap-2 border-0 p-0 text-sm font-semibold leading-[1.2] text-[#091E42] shadow-none focus:ring-0 [&>svg:last-child]:opacity-100", children: e.jsx(W, {}) }), e.jsxs(X, { align: "start", className: H, children: [e.jsx(f, { value: L, className: b, children: "Anyone with the link" }), e.jsx(f, { value: Y, className: b, children: "Only people added" })] })] }), e.jsx("p", { id: d, className: O, children: t }), a] })] }), u, n && e.jsx("p", { className: "text-sm text-red-600", role: "alert", children: n })] });
}, ae = ({ url: s }) => e.jsx(ee, { text: s, title: s, className: A, icon: e.jsx(Ee, { className: "h-4 w-4 shrink-0", "aria-hidden": true }), label: "Copy link", failure: "Could not copy the link. Please try again." }), $e = ({ link: s, inviteeLink: t }) => {
  const { share: a } = s, r = !!a, n = a?.visibility === "public", l = async (c) => {
    c ? await s.enableLink() : await s.restrict() && k.success(n ? "Restricted. The link has stopped working and the public listing is removed." : "Restricted. The link has stopped working.");
  }, u = s.readOnly && ve(s.readOnly.url, "panel"), i = r ? u : t, d = r ? s.readOnly?.openCount : void 0;
  return e.jsx(te, { on: r, note: e.jsxs(e.Fragment, { children: [r ? "Anyone with the link can read this answer. They do not need an account." : "Only people you add can open this link. They need to sign in.", d !== void 0 && e.jsxs("span", { className: "text-[var(--text-inactive-tab)]", children: [" \xB7 ", Me(d)] })] }), detail: n && e.jsx("p", { className: O, children: "It is listed as a public question" }), busy: s.busy, error: s.error, onToggle: l, children: (s.expiresAt !== void 0 || i) && e.jsxs("div", { className: "flex flex-wrap items-start gap-2", children: [s.expiresAt !== void 0 && e.jsx(Ue, { link: s, expiresAt: s.expiresAt, disabled: !r }), i && e.jsx(ae, { url: i })] }) });
}, Ve = { view: "Can read", edit: "Can edit" }, ne = ({ manageOnly: s, accessVersion: t, onSharesUpdate: a, resourceId: r, resourceType: n, permissionOptions: l }) => {
  const u = p.useMemo(() => {
    const [i, ...d] = l.map((c) => ({ ...c, label: Ve[c.value] ?? c.label }));
    return [i, ...d];
  }, [l]);
  return e.jsx(q, { manageOnly: s, accessVersion: t, onSharesUpdate: a, resourceId: r, resourceType: n, permissionOptions: u, compact: true });
}, ie = ({ title: s, subtitle: t }) => e.jsxs("div", { className: "flex flex-col gap-2 pr-8", children: [e.jsx("h2", { className: "text-base font-semibold leading-[1.2] text-[#091E42]", children: s }), t && e.jsx("p", { className: "line-clamp-2 text-[13px] leading-[1.8] text-[#505F79]", children: t })] }), re = ({ documentShare: s, inviteeLink: t, listing: a }) => s || t || a ? e.jsxs(e.Fragment, { children: [F, e.jsxs("div", { className: "flex flex-col items-start gap-2", children: [s && e.jsxs("button", { type: "button", className: S, onClick: s.onShare, children: ["Share only \u201C", s.title, "\u201D"] }), t && e.jsx(ee, { text: t, className: S, title: "For people you invited. Copying it does not give anyone access.", label: "Copy page link", failure: "Could not copy the link. Please try again." }), a && e.jsx("button", { type: "button", className: S, onClick: a.open, children: a.listed ? "Listed as a public question" : "List as a public question" })] })] }) : null, le = "flex min-w-0 flex-col gap-6 px-4 py-6 font-sans", Ke = ({ queryHash: s, people: t, documentShare: a, named: r, listingInMenu: n, onPublished: l, onBusyChange: u }) => {
  const i = Q(s), [d, c] = p.useState(false);
  if (p.useEffect(() => u?.(i.busy), [i.busy, u]), i.share === void 0) return e.jsx("p", { className: `p-4 text-sm ${i.error ? "text-red-600" : "text-neutral-600"}`, role: i.error ? "alert" : void 0, children: i.error || "Loading sharing options\u2026" });
  if (d) return e.jsx(Z, { link: i, onBack: () => c(false), onDone: () => c(false), onPublished: l });
  const o = i.share?.visibility === "public";
  return e.jsxs("div", { className: le, children: [e.jsx(ie, { title: "Share this answer", subtitle: r?.title?.trim() || i.title }), e.jsxs("div", { className: "flex flex-col gap-4", children: [e.jsx(ne, { ...t }), F, e.jsx($e, { link: i, inviteeLink: t.inviteeLink }), e.jsx(re, { documentShare: a, inviteeLink: i.share && !n ? t.inviteeLink : void 0, listing: n ? void 0 : { listed: o, open: () => c(true) } })] })] });
}, qe = ({ queryHash: s, ...t }) => s ? e.jsx(Ke, { queryHash: s, ...t }, s) : e.jsxs("div", { className: le, children: [e.jsx(ie, { title: t.named?.title ? `Share "${t.named.title}"` : "Share" }), e.jsxs("div", { className: "flex flex-col gap-4", children: [e.jsx(ne, { ...t.people }), t.note && e.jsx("p", { className: O, children: t.note }), t.link && e.jsxs(e.Fragment, { children: [F, e.jsx(te, { ...t.link, children: t.link.url && e.jsx(ae, { url: t.link.url }) })] }), e.jsx(re, { documentShare: t.documentShare, inviteeLink: t.people.inviteeLink })] })] }), ze = ({ onOpenChange: s, queryHash: t, title: a, reviewText: r, unnamed: n, people: l, ...u }) => {
  const [i, d] = p.useState(false), c = l?.resourceType === "answer_review";
  return e.jsx(U, { open: true, onOpenChange: (o) => !i && s(o), children: e.jsx($, { restoreFocus: true, className: c ? "max-h-[90dvh] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl p-5 font-sans sm:max-w-[510px] sm:rounded-2xl sm:p-6" : "max-h-screen-header max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl p-0 font-sans sm:max-w-[446px]", overlayClassName: c ? "bg-[#091E42]/35" : void 0, onInteractOutside: (o) => i && o.preventDefault(), onEscapeKeyDown: (o) => i && o.preventDefault(), children: c ? e.jsx(q, { ...l, compact: true, review: { question: a, answer: r } }) : e.jsxs(e.Fragment, { children: [e.jsx(V, { className: "sr-only", children: e.jsx(K, { children: "Share" }) }), e.jsx(qe, { queryHash: t, people: l ?? { resourceId: t ?? "", resourceType: "query", permissionOptions: Ce.query }, named: n ? void 0 : { title: a }, onBusyChange: d, ...u })] }) }) });
}, ts = ({ open: s, ...t }) => s ? e.jsx(ze, { ...t }) : null;
export { ss as P, ts as S, qe as a };
