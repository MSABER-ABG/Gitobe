import { j as e, B as f, D as T, e as z, aX as O, h3 as $, bb as M, a as D, h4 as J, h5 as B, cJ as Q, h6 as X, h7 as H, g as A, h8 as U, aI as Z, b8 as ee, h9 as se, i as te, ha as ie, hb as ne, hc as ae, hd as re, cf as le, h as oe, I as de, he as ce, hf as ue } from "./index.B4KJdnIm.js";
import { r as p, aT as F, k as q, at as Y } from "./utils.B3KshGJL.js";
import { P as xe, a as he, b as me } from "./popover.BQOmBcWv.js";
import { U as R } from "./UserAvatar.CkM2VS6q.js";
function K({ preview: s, emails: t, busy: n, message: c, back: a, confirm: C }) {
  const [u, x] = p.useState(s.choices[0]);
  return e.jsxs("section", { className: "mx-auto flex max-h-[min(85dvh,var(--radix-popover-content-available-height,85dvh))] w-full max-w-[42rem] flex-col text-left text-sm [overflow-wrap:anywhere]", "aria-label": "Email preview", children: [e.jsxs("div", { className: "min-h-0 space-y-4 overflow-y-auto px-4 pb-4 pt-5 sm:px-5", children: [e.jsx("h3", { className: "pr-8 text-lg font-semibold", children: "Preview email" }), e.jsxs("label", { className: "block font-medium", children: ["Answer to include", e.jsx("select", { autoFocus: true, className: "mt-1 block min-h-11 w-full rounded-lg border bg-white p-2 text-base text-neutral-900 focus-visible:outline-brandMaroon", disabled: n, value: u.slug, onChange: (o) => x(s.choices[o.target.selectedIndex]), children: s.choices.map(({ slug: o, title: m }, r) => e.jsx("option", { value: o, children: r ? `Your public answer: ${m}` : "Public example" }, o)) })] }), e.jsxs("div", { className: "space-y-2 rounded-lg border px-3 py-2", children: [e.jsxs("p", { className: "max-h-24 overflow-y-auto", tabIndex: t.length > 1 ? 0 : void 0, children: [t.length > 1 ? "Sent separately to" : "To", ":", " ", t.join(", ")] }), e.jsx("p", { children: "Subject: An invitation to AnswerThis" })] }), e.jsx("div", { className: "bg-[#f3f4f6] py-5", children: e.jsxs("div", { className: "mx-auto max-w-[600px] bg-white text-[#111827] [font-family:Arial,Helvetica,sans-serif]", children: [e.jsxs("div", { className: "px-5 py-7 sm:px-8", children: [e.jsxs("p", { className: "mb-5 flex items-center gap-1 text-[17px] font-bold text-[#4d1152]", children: [e.jsx("img", { src: "/img/logos/answerthis_mobile_logo.png", width: 30, height: 30, alt: "" }), "AnswerThis"] }), e.jsx("p", { className: "mb-3.5 text-base", children: s.intro }), e.jsx("p", { className: "mb-3 text-3xl font-bold tracking-[-0.5px]", children: "See the research behind an answer." }), e.jsx("p", { className: "mb-5 text-base text-[#374151]", children: "Anyone with this link can read the public answer and its sources without signing up." }), e.jsx("span", { className: "inline-block rounded-md bg-[#8a3049] px-6 py-[15px] text-base font-bold leading-5 text-white", children: "Read answer" }), e.jsxs("div", { className: "mt-6 overflow-hidden rounded-lg border border-[#dfe2e6]", children: [e.jsx("p", { className: "border-b border-[#e5e7eb] bg-[#fafafa] px-[18px] py-4 text-[11px] font-bold uppercase leading-4 tracking-[1px] text-[#8a3049]", children: "Public answer" }), e.jsx("h4", { className: "p-[18px] text-[17px] font-bold leading-6", children: u.title })] })] }), s.disclosure && e.jsx("p", { className: "border-t border-[#e5e7eb] px-5 pb-8 pt-6 text-[13px] leading-5 text-[#475569] sm:px-8", children: s.disclosure })] }) })] }), e.jsxs("div", { className: "shrink-0 space-y-2 border-t px-4 py-3 sm:px-5", children: [e.jsx("p", { children: "No automatic reminder will be sent." }), c && e.jsx("p", { role: "status", tabIndex: 0, className: "max-h-[20dvh] overflow-y-auto", children: c }), e.jsxs("div", { className: "flex flex-wrap justify-between gap-2", children: [e.jsx(f, { className: "h-11", type: "button", variant: "outline", disabled: n, onClick: a, children: "Back" }), e.jsx(f, { className: "h-11", type: "button", disabled: n, onClick: () => C(u), children: n ? "Sending\u2026" : t.length > 1 ? `Send invites (${t.length})` : "Send invite" })] })] })] });
}
function V({ dismiss: s, failed: t = false }) {
  const { openModal: n } = Z();
  return e.jsx(f, { type: "button", variant: t ? "link" : "default", className: t ? "h-auto p-0 text-[var(--accent-primary)] underline" : "w-full", onClick: () => {
    s(), n("offers");
  }, children: t ? "Review failed invitation" : "View invitations" });
}
function ve({ dismiss: s }) {
  return e.jsxs("div", { role: "status", className: "rounded-lg bg-[#f6ecef] px-3 py-2", children: [e.jsx("p", { children: "We couldn\u2019t deliver an invitation. Check the email address." }), e.jsx(V, { dismiss: s, failed: true })] });
}
function W({ placement: s, dismiss: t, modal: n = false }) {
  const { user: c } = D(), { details: a, undelivered: C, message: u, busy: x, send: o, copy: m, copied: r, submitted: y, inviteAnother: S, review: j, setReview: I, recipientInput: v, waiting: b, retry: g } = J(s), [N, k] = p.useState(""), { copy: d } = $(), w = a?.offer ? B(a.offer) : null, _ = a?.offer?.discount_owed ? w : null, i = _ ?? d.title;
  p.useEffect(() => {
    Q("invite_opened", { placement: s });
  }, [s]);
  const l = X(N.toLowerCase()), P = x || b || !N.trim() || !!a?.preview && (l.length !== 1 || !H(l[0])), E = () => {
    P || (a?.preview ? I(a.preview) : o([N.trim()]));
  };
  return j && !y ? e.jsxs(e.Fragment, { children: [n && e.jsx(A, { className: "sr-only", children: "Preview email" }), e.jsx(K, { preview: j, emails: l, busy: x, message: u, back: () => I(void 0), confirm: (h) => void o(l, void 0, h) })] }) : e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: "invite-hero", children: [e.jsxs("div", { className: "invite-avatars", "aria-hidden": "true", children: [e.jsx("div", { children: n ? e.jsx("span", { className: "invite-art", children: e.jsx("img", { src: "/img/invite-colleague.svg", alt: "" }) }) : e.jsx(R, { name: c?.name, email: c?.email, size: 48 }) }), e.jsx(F, { size: 16 }), e.jsx("div", { children: e.jsx("span", { className: "invite-peer", children: e.jsx(q, { size: 19 }) }) })] }), n ? e.jsx(A, { children: i }) : e.jsx("h3", { children: i }), e.jsx("p", { children: d.body }), a?.offer && e.jsxs("div", { className: "invite-progress", "aria-live": "polite", children: [e.jsx("p", { children: U(a.offer) }), a.offer.arm !== "five_answers" && e.jsx("div", { className: "invite-progress-dots", "aria-hidden": "true", children: Array.from({ length: a.offer.target }, (h, L) => e.jsx("span", { className: L < (a.offer.counted ?? 0) ? "invite-filled" : void 0 }, L)) }), w && !_ && e.jsx("p", { children: w })] })] }), y ? e.jsxs("div", { className: "invite-form", children: [e.jsx("p", { role: "status", children: u }), s === "first_answer" && e.jsx(f, { variant: "outline", className: "mb-2 w-full", disabled: x, onClick: () => {
    k(""), S();
  }, children: "Invite another" }), a?.history_available ? e.jsx(V, { dismiss: t }) : e.jsx(f, { className: "w-full", onClick: t, children: "Done" })] }) : e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: "invite-form", children: [s !== "first_answer" && C && e.jsx(ve, { dismiss: t }), e.jsxs("div", { className: "invite-input", children: [e.jsx("input", { ref: v, type: "email", disabled: x, "aria-label": "Invite email", placeholder: n ? "Their email" : "Colleague's email", value: N, onChange: (h) => k(h.target.value), onKeyDown: (h) => {
    h.key === "Enter" && (!c?.offer_tests?.invite_email_preview || !h.nativeEvent.isComposing) && (h.preventDefault(), E());
  } }), e.jsx("button", { type: "button", disabled: P, onClick: (h) => {
    (!c?.offer_tests?.invite_email_preview || h.detail <= 1) && E();
  }, children: b && !g ? "Loading\u2026" : a?.preview ? "Preview email" : "Send invite" })] }), g && e.jsx(f, { type: "button", variant: "link", disabled: x, onClick: g, children: "Retry" }), !n && !!a?.suggested?.length && e.jsxs("div", { className: "invite-suggested", children: ["Suggested", " ", a.suggested.map((h) => e.jsxs("button", { type: "button", onClick: () => k(h.email), children: [e.jsx(R, { size: 20, name: h.name }), h.name] }, h.email))] }), u && e.jsx("p", { role: "status", children: u })] }), e.jsxs("div", { className: "invite-footer", children: [n ? e.jsx("button", { type: "button", onClick: t, children: "Not now" }) : e.jsx("span", { children: d.benefit }), e.jsxs("button", { className: "invite-secondary", type: "button", disabled: !a?.link || x, onClick: () => void m(), children: [n && e.jsx(Y, { size: 16 }), r ? "Link copied" : "Copy invite link"] })] })] })] });
}
function Ne({ placement: s, close: t }) {
  return e.jsx(T, { open: true, onOpenChange: (n) => {
    n || t();
  }, children: e.jsx(z, { "data-placement-invite": "", className: "invite-modal", "aria-describedby": void 0, restoreFocus: true, children: e.jsx(W, { placement: s, dismiss: t, modal: true }) }) });
}
function G({ children: s, placement: t }) {
  const [n, c] = p.useState(false);
  return M(t, "on"), e.jsxs(xe, { open: n, onOpenChange: c, children: [e.jsx(he, { asChild: true, children: s }), e.jsx(me, { className: "invite-dropdown", align: "end", children: e.jsx(W, { placement: t, dismiss: () => c(false) }) })] });
}
function Ce({ placement: s }) {
  const t = O(s), { copy: n } = $();
  return M(s, t === "on" ? void 0 : t), t !== "on" ? null : e.jsx(G, { placement: s, children: e.jsxs("button", { className: "invite-top-trigger", type: "button", children: [e.jsx(F, { size: 16 }), n.pill] }) });
}
function pe({ item: s, refresh: t, focusFallback: n }) {
  const c = O(s.placement), [a, C] = p.useState(s.email), [u, x] = p.useState(false), [o, m] = p.useState("edit"), r = p.useRef(null), y = p.useRef(u);
  y.current = u, p.useLayoutEffect(() => {
    const i = r.current;
    return () => {
      i && document.activeElement === i && n.current?.focus();
    };
  }, [c, n]);
  const [S, j] = p.useState(""), { user: I } = D(), { details: v, waiting: b, retry: g, review: N, setReview: k } = re(s.placement, c === "on" && u && I?.offer_tests?.invite_email_preview === true), d = a.trim();
  if (c !== "on") return null;
  function w() {
    x(false), o !== "sending" && (C(s.email), j(""), m("edit"), k(void 0));
  }
  const _ = async (i) => {
    if (o === "sending") return;
    m("sending"), j("");
    let l;
    try {
      const P = await ce(s.placement, [d], void 0, s.id, ...i ? [i] : []), E = P.skipped[0]?.reason;
      if (P.sent.length || E === "already_user" || E === "already_invited") {
        x(false), C(s.email), m("edit"), t(P.sent.length ? `Submitted to ${d}.` : E === "already_invited" ? `You already invited ${d}.` : "Invitation not submitted.");
        return;
      }
      l = E === "daily_limit" ? "Daily invitation limit reached. Try again tomorrow." : "Invitation not submitted. Check the address or try again later.";
    } catch {
      i && y.current && v.refetch(), l = "Could not confirm submission. Check your invitations before trying again.";
    }
    t(l), j(l), m("edit");
  };
  return e.jsxs(T, { open: u, onOpenChange: (i) => {
    i ? x(true) : w();
  }, children: [e.jsx(le, { asChild: true, children: e.jsx(f, { ref: r, variant: "outline", className: "ml-auto h-10 rounded-lg shadow-none max-md:h-11", children: "Correct address" }) }), e.jsxs(z, { phoneLayout: "center", onCloseAutoFocus: (i) => {
    r.current?.isConnected || (i.preventDefault(), n.current?.focus());
  }, overlayClassName: "bg-[#091e42]/30", className: "max-h-[90dvh] w-[calc(100%-2rem)] max-w-[538px] overflow-y-auto rounded-2xl border-0 p-7 text-sm text-[#091e42] [overflow-wrap:anywhere] sm:rounded-2xl", children: [e.jsxs("div", { className: "space-y-2", children: [e.jsx(A, { className: "text-xl font-semibold", children: o === "edit" ? "Correct the address" : "Review invitation" }), e.jsxs(oe, { className: "text-[var(--editor-b300)]", children: ["We couldn\u2019t deliver your invitation to ", s.email, "."] })] }), N && o !== "edit" ? e.jsx(K, { preview: N, emails: [d.toLowerCase()], busy: o === "sending", message: S, back: () => m("edit"), confirm: (i) => void _(i) }) : o === "edit" ? e.jsxs(e.Fragment, { children: [e.jsxs("label", { className: "block text-xs font-semibold", children: ["Corrected email", e.jsx("span", { className: "sr-only", children: " address" }), e.jsx(de, { autoFocus: true, className: "mt-2 h-11 rounded-lg font-normal", type: "email", value: a, onChange: (i) => {
    C(i.target.value), j("");
  } })] }), S ? e.jsx("p", { role: "alert", className: "text-red-700", children: S }) : e.jsx("p", { className: "-mt-2 text-[var(--editor-b300)]", children: "Review the invitation before sending it to the new address." }), b && v.isError && e.jsx("p", { role: "alert", children: "Could not load invite details." }), e.jsxs("div", { className: "flex justify-end gap-2 border-t pt-5 [&>button]:h-10 [&>button]:rounded-lg", children: [e.jsx(f, { variant: "outline", onClick: w, children: "Cancel" }), e.jsx(f, { disabled: b && !g, onClick: () => {
    if (g) {
      g();
      return;
    }
    if (!H(d) || d.toLowerCase() === s.email.toLowerCase()) {
      j("Enter a different, valid email address.");
      return;
    }
    k(v.data?.preview), m("review");
  }, children: g ? "Retry" : v.data?.preview ? "Preview email" : "Preview invite" })] })] }) : e.jsxs(e.Fragment, { children: [e.jsxs("p", { children: ["Send a new invitation to ", e.jsx("strong", { children: d }), "?"] }), e.jsxs("div", { className: "flex justify-end gap-2 border-t pt-5 [&>button]:h-10 [&>button]:rounded-lg", children: [e.jsx(f, { variant: "outline", disabled: o === "sending", onClick: () => m("edit"), children: "Edit" }), e.jsx(f, { disabled: o === "sending", onClick: () => void _(), children: "Send invitation" })] })] })] })] });
}
const fe = { submitted: "Submitted", delivered: "Delivered", failed: "Couldn\u2019t deliver" }, ge = { submitted: "bg-slate-100 text-slate-600", delivered: "bg-emerald-50 text-emerald-800", failed: "bg-orange-50 text-orange-800" };
function ke({ offer: s, inSettings: t = false }) {
  const { user: n } = D(), c = ee(false), a = se(), [C, u] = p.useState(null), [x, o] = p.useState(), m = p.useRef(null), r = te({ queryKey: ["invite-history", n?.id], initialPageParam: null, queryFn: ({ pageParam: i, signal: l }) => ue(i, l), getNextPageParam: (i) => i.next_before, retry: false, gcTime: 0 }), y = r.data?.pages[0].undelivered ?? [], S = new Set(y.map((i) => i.id)), j = r.data?.pages.flatMap((i) => i.items).filter((i) => !S.has(i.id)), I = s && B(s), v = s?.arm === "five_answers", b = v ? s.answers_cap ?? 25 : s?.target ?? 5, g = Math.min(b, (v ? s.earned_answers : s?.counted) ?? 0), N = v ? g === b : s?.arm === "trial_week" && !!I;
  function k(i) {
    return e.jsx("ul", { className: "divide-y border-t", children: i.map((l) => e.jsxs("li", { className: "flex flex-wrap items-center gap-3 py-3.5 [overflow-wrap:anywhere]", children: [e.jsx("span", { "aria-hidden": true, className: "flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--citation-pill-bg)] font-semibold uppercase text-[var(--accent-primary)]", children: l.email.slice(0, 1) }), e.jsxs("div", { className: "min-w-0 flex-1 basis-36 md:max-w-[32%]", children: [e.jsx("p", { className: "font-medium", children: l.email }), e.jsx("time", { className: "text-xs text-[var(--editor-b300)]", dateTime: l.created_at, children: new Date(l.created_at).toLocaleDateString(void 0, { month: "short", day: "numeric" }) })] }), e.jsx("span", { className: `rounded-full px-2.5 py-1.5 text-xs ${ge[l.status]}`, children: fe[l.status] }), l.status === "failed" && !N && e.jsx(pe, { item: l, focusFallback: m, refresh: (P) => {
      o(P), c.refetch(), r.refetch();
    } })] }, l.id)) });
  }
  const d = s && n?.invites_available && !N && ie[s.arm], w = t && d && a, _ = c.data?.link;
  return e.jsxs("div", { ref: u, className: "text-sm text-[#091e42]", children: [s && e.jsxs("section", { className: "mb-5 space-y-3.5 rounded-xl border border-[#f5d8df] bg-[#fcf7f8] p-5", children: [e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [e.jsxs("h2", { className: "flex items-center gap-2.5 text-[15px] font-semibold text-[var(--accent-primary)]", children: [e.jsx(F, { "aria-hidden": true, size: 20, className: "text-[var(--accent-primary)]" }), d ? v ? `${g} of ${b} bonus answers earned` : d.title : "Invitation rewards"] }), w && e.jsx(ne.Provider, { value: C, children: e.jsx(G, { placement: w, children: e.jsxs(f, { type: "button", className: "h-10 gap-2 rounded-lg shadow-none max-md:h-11", children: [e.jsx(q, { "aria-hidden": true, size: 16 }), "Invite a colleague"] }) }) })] }), e.jsx("div", { role: "progressbar", "aria-label": v ? "Bonus answers earned" : "Invited colleagues who asked a question", "aria-valuemin": 0, "aria-valuemax": b, "aria-valuenow": g, className: "h-2 overflow-hidden rounded-full bg-[#ecdde2]", children: e.jsx("div", { className: "h-full bg-[var(--accent-primary)]", style: { width: `${100 * g / b}%` } }) }), d && e.jsx("p", { children: v ? "Earn 5 answers when a new colleague gets their first answer." : d.body }), (!d || !v) && e.jsx("p", { className: "font-medium text-[var(--accent-primary)]", children: U(s) }), I && e.jsx("p", { children: I })] }), x && e.jsx("p", { role: "status", className: "[overflow-wrap:anywhere]", children: x }), e.jsxs("div", { className: "mb-4 flex flex-wrap items-center justify-between gap-2", children: [e.jsx("h2", { ref: m, tabIndex: -1, className: "text-xl font-semibold tracking-tight", children: "Your invitations" }), w && _ && e.jsxs(f, { type: "button", variant: "outline", className: "h-10 gap-2 rounded-lg shadow-none max-md:h-11", onClick: async () => {
    o((await ae(_, w)).message);
  }, children: [e.jsx(Y, { "aria-hidden": true, size: 16 }), "Copy invite link"] })] }), y.length > 0 && e.jsxs(e.Fragment, { children: [e.jsx("h2", { className: "sr-only", children: "Couldn't deliver" }), k(y)] }), r.isPending && e.jsx("p", { role: "status", children: "Loading invitations\u2026" }), !y.length && j?.length === 0 && e.jsx("p", { children: "No invitations yet." }), j && k(j), r.isError && e.jsx("p", { role: "alert", children: "Could not load invitations." }), (r.hasNextPage || r.isError) && e.jsx(f, { variant: "outline", disabled: r.isFetching, onClick: () => {
    r.isError && !r.isFetchNextPageError ? r.refetch() : r.fetchNextPage();
  }, children: r.isError ? "Retry" : "Load more" })] });
}
export { Ce as I, Ne as a, ke as b, K as c };
