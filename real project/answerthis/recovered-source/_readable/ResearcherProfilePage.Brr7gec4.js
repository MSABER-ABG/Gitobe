import { j as e, y as F, b as us, D as ce, e as ue, f as pe, g as he, h as xe, cJ as de, A as Y, c as Oe, iX as ps, aG as Ue, ig as hs, lz as Be, iF as xs, jz as ms, a as fs, g$ as bs } from "./index.B4KJdnIm.js";
import { r as h, b0 as gs, aH as ys, a2 as me, U as ee, X as Ye, d as we, a$ as vs, P as js, $ as Ns, S as Ke, az as ws, L as ke, bw as ks, A as Cs, W as Ss, aS as Ps, o as Es, j as _s, F as As } from "./utils.B3KshGJL.js";
import { S as Ls, a as Ds, b as Fs, e as Rs } from "./sheet.jU_FYtnh.js";
import { p as Ts, a as Ms, u as $s, r as Is, c as zs, s as Gs, b as Os, l as qe, d as He, x as Us, f as Bs, e as Ys } from "./shareIntents.Bt0ikeRN.js";
import { n as Ks, o as qs, q as Hs, H as Ws, m as We, u as Je, r as Js, P as ne, R as Qe, s as Qs, t as Ve, v as Xe, f as Ce, w as se, h as Vs, x as Xs, y as ie, z as Zs, A as et, B as st, i as tt, M as te, C as Ze, D as es, E as at, c as ye, e as rt, F as ve, G as nt, I as it, J as lt, K as ot } from "./profileHelpers.CqvzsRjb.js";
import { f as Q, a as H, m as C, b as Se, c as ss, d as ae, P as dt, e as V, g as fe, s as ct, r as ut, h as pt } from "./PublicationPreview.DxFfAArD.js";
import { D as ht, a as xt, b as mt, c as ft } from "./dropdown-menu.CmGA4bIr.js";
import { u as ts } from "./index.CNLaMwLs.js";
import { a as bt } from "./onboardingSession.BvFeQ556.js";
import { a as as, b as gt, u as yt } from "./useResearcherProfile.Cym5NDwC.js";
import "./vendor.GQQ2lcjK.js";
import "./UserAvatar.CkM2VS6q.js";
import "./index.Bh2LZS88.js";
import "./floating-ui.react-dom.B3eOTRf6.js";
import "./floating-ui.dom.BdpzZI4y.js";
function je({ title: s, itemName: r, items: n, fields: i, toForm: l, fromForm: o, summary: d, validate: a, onChange: x, onEditingChange: w }) {
  const [j, f] = h.useState(null), [A, v] = h.useState({}), [_, S] = h.useState(null), R = (u) => {
    f(u), v(l(u === "new" ? null : n[u])), S(null), w(true);
  }, $ = () => {
    f(null), S(null), w(false);
  }, I = () => {
    const u = Object.fromEntries(Object.entries(A).map(([P, T]) => [P, T.trim()])), m = a(u);
    if (m) return S(m);
    const p = o(u);
    x(j === "new" ? [...n, p] : n.map((P, T) => T === j ? p : P)), $();
  }, M = (u) => {
    x(n.filter((m, p) => p !== u)), j !== null && $();
  }, g = e.jsxs("div", { role: "group", "aria-label": j === "new" ? `New ${r}` : `Edit ${r}`, className: "grid grid-cols-2 gap-3 rounded-xl border border-brandMaroon p-3", children: [i.map((u) => e.jsxs("label", { className: `grid min-w-0 gap-1.5 ${u.half ? "" : "col-span-2"}`, children: [e.jsx("span", { className: "font-Geist text-xs font-medium text-black", children: u.label }), e.jsx("input", { className: Q, value: A[u.key] ?? "", placeholder: u.placeholder, onChange: (m) => v((p) => ({ ...p, [u.key]: m.target.value })) })] }, u.key)), _ && e.jsx("p", { role: "alert", className: `${H} col-span-2`, children: _ }), e.jsxs("div", { className: "col-span-2 flex justify-end gap-2", children: [e.jsx("button", { type: "button", className: C, onClick: $, children: "Cancel" }), e.jsx("button", { type: "button", className: C, onClick: I, children: "Done" })] })] });
  return e.jsxs("div", { className: "flex flex-col gap-3", children: [e.jsx("h3", { className: Se, children: s }), n.map((u, m) => {
    if (j === m) return e.jsx("div", { children: g }, m);
    const { title: p, meta: P } = d(u);
    return e.jsxs("div", { className: "flex items-center gap-3 rounded-xl border border-[var(--border-chrome)] p-3 font-Geist", children: [e.jsxs("div", { className: "min-w-0 flex-1", children: [e.jsx("p", { className: "text-sm font-medium text-[var(--sidebar-text-primary)] [overflow-wrap:anywhere]", children: p }), P && e.jsx("p", { className: "text-xs leading-[1.8] text-[var(--editor-meta)] [overflow-wrap:anywhere]", children: P })] }), e.jsx("button", { type: "button", "aria-label": `Edit ${r}: ${p}`, className: "shrink-0 rounded p-1 text-[var(--sidebar-text-nav)] hover:text-black", onClick: () => R(m), children: e.jsx(gs, { size: 16, "aria-hidden": true }) }), e.jsx("button", { type: "button", "aria-label": `Remove ${r}: ${p}`, className: "shrink-0 rounded p-1 text-[var(--sidebar-text-nav)] hover:text-[var(--status-error)]", onClick: () => M(m), children: e.jsx(ys, { size: 16, "aria-hidden": true }) })] }, m);
  }), j === "new" ? g : e.jsxs("button", { type: "button", "data-add-entry": true, className: F(ss, "self-start"), onClick: () => R("new"), children: [e.jsx(me, { size: 16, "aria-hidden": true }), "Add ", r] })] });
}
const vt = 400, Te = 12, jt = ["headline", "workplace", "affiliation", "location", "about", "working_on"];
function le({ label: s, error: r, hint: n, children: i }) {
  return e.jsxs("div", { className: "grid min-w-0 gap-2", children: [e.jsxs("label", { className: "grid min-w-0 gap-2", children: [e.jsx("span", { className: Se, children: s }), i] }), n, r && e.jsx("p", { role: "alert", className: H, children: r })] });
}
function Nt({ profile: s, user: r, section: n, refreshAccount: i, onPhotoChanged: l, onSaved: o, onClose: d }) {
  const a = Ts(r), x = r.can_edit_profile === true && typeof r.firstName == "string" && typeof r.lastName == "string", [w, j] = h.useState(a), [f, A] = h.useState(() => ({ handle: s.handle, headline: s.headline, workplace: s.workplace, affiliation: s.affiliation, location: s.location, about: s.about, working_on: s.working_on, tags: s.tags, experience: s.experience, education: s.education, links: s.links })), [v, _] = h.useState(""), [S, R] = h.useState({}), [$, I] = h.useState(null), [M, g] = h.useState(false), [u, m] = h.useState({}), [p, P] = h.useState(null), [T, z] = h.useState(null), [c, E] = h.useState(null), L = h.useRef(null), b = h.useRef(null), y = h.useRef(true);
  h.useEffect(() => (y.current = true, () => {
    y.current = false;
  }), []);
  function D(t) {
    const N = n && b.current?.querySelector(`[data-section="${n}"]`);
    if (!N) return;
    t.preventDefault(), N.scrollIntoView?.({ block: "start" });
    const k = () => N.querySelector('input:not([type="file"]), textarea, [data-section-focus]'), O = k();
    if (O) return O.focus();
    const B = N.querySelector("[data-add-entry]");
    B?.click(), requestAnimationFrame(() => (k() ?? B)?.focus());
  }
  const G = f.handle, U = G !== s.handle, W = U ? Ks(G) : null;
  h.useEffect(() => {
    if (!U || W) return;
    const t = new AbortController(), N = setTimeout(async () => {
      try {
        const k = await qs(G, t.signal);
        if (t.signal.aborted) return;
        E(k.available ? { handle: G, state: "available" } : { handle: G, state: "unavailable", message: Hs(k.reason) });
      } catch {
        t.signal.aborted || E({ handle: G, state: "unknown" });
      }
    }, vt);
    return () => {
      clearTimeout(N), t.abort();
    };
  }, [G, U, W]);
  const K = c?.handle === G ? c : null, Ee = U && !W && !K, _e = W ?? (K?.state === "unavailable" ? K.message : null);
  function q(t, N) {
    A((k) => ({ ...k, [t]: N })), R((k) => {
      if (!(t in k)) return k;
      const O = { ...k };
      return delete O[t], O;
    }), I(null);
  }
  function Ae() {
    const t = v.trim();
    if (!t) return;
    !f.tags.some((k) => k.toLowerCase() === t.toLowerCase()) && f.tags.length < Te && q("tags", [...f.tags, t]), _("");
  }
  async function Le(t, N) {
    if (p) return;
    P(t), z(null);
    let k = false;
    try {
      N ? await $s(N) : await Is(), k = true, await Promise.all([i(), l()]);
    } catch (O) {
      if (!y.current) return;
      z(k ? `Your photo was ${t === "upload" ? "saved" : "removed"}, but this page could not refresh. Reload it to see the change.` : zs(O, t === "upload" ? "Could not upload your photo. Please try again." : "Could not remove your photo. Please try again."));
    } finally {
      y.current && P(null);
    }
  }
  function ds(t) {
    const N = t.target.files?.[0];
    if (t.target.value = "", !N) return;
    const k = Ms(N);
    if (k) return z(k);
    Le("upload", N);
  }
  function De() {
    const t = {};
    for (const N of jt) {
      const k = f[N].trim();
      k !== s[N] && (t[N] = k);
    }
    return JSON.stringify(f.tags) !== JSON.stringify(s.tags) && (t.tags = f.tags), JSON.stringify(f.experience) !== JSON.stringify(s.experience) && (t.experience = f.experience), JSON.stringify(f.education) !== JSON.stringify(s.education) && (t.education = f.education), JSON.stringify(f.links) !== JSON.stringify(s.links) && (t.links = f.links), U && (t.handle = G), t;
  }
  function Fe() {
    return x && (w.firstName.trim() !== a.firstName || w.lastName.trim() !== a.lastName);
  }
  async function cs() {
    if (M) return;
    if (Object.values(u).some(Boolean)) return I("Finish the entry you are editing (Done or Cancel) before saving.");
    const t = w.firstName.trim(), N = w.lastName.trim();
    if (x && !t) return R({ name: "Enter your first name." });
    if (_e) return R({ handle: _e });
    const k = De(), O = Fe();
    g(true), R({}), I(null);
    try {
      if (Object.keys(k).length > 0) try {
        await Je(k);
      } catch (B) {
        const { field: ge, message: Re } = Js(B);
        ge && R({ [ge]: Re }), I(ge ? "Your changes were not saved. Check the marked field." : Re);
        return;
      }
      if (O) {
        try {
          await Gs({ firstName: t, lastName: N });
        } catch (B) {
          R({ name: Os(B, "Could not save your name. Please try again.") }), I("Your name was not saved."), await o().catch(() => {
          });
          return;
        }
        await i().catch(() => {
        });
      }
      await o().catch(() => {
      }), d();
    } finally {
      y.current && g(false);
    }
  }
  const be = (t) => (N) => m((k) => ({ ...k, [t]: N })), re = (t) => S[t] && e.jsx("p", { role: "alert", className: H, children: S[t] }), J = (t, N, k, O = false) => e.jsx("div", { "data-section": t, children: e.jsx(le, { label: N, error: S[t], children: O ? e.jsx("textarea", { rows: 4, className: F(Q, "resize-y leading-[1.7]"), value: f[t], placeholder: k, onChange: (B) => q(t, B.target.value) }) : e.jsx("input", { className: Q, value: f[t], placeholder: k, onChange: (B) => q(t, B.target.value) }) }) });
  return e.jsx(Ls, { open: true, onOpenChange: (t) => !t && d(), children: e.jsxs(Ds, { side: "right", overlayClassName: ae, className: F("flex w-full max-w-full flex-col gap-0 p-0 font-Geist sm:max-w-[452px]", fe), onOpenAutoFocus: D, onPointerDownOutside: (t) => (Object.keys(De()).length > 0 || Fe() || Object.values(u).some(Boolean)) && t.preventDefault(), children: [e.jsxs("div", { className: "shrink-0 border-b border-[var(--border-chrome)] px-4 py-4", children: [e.jsx(Fs, { className: "text-base font-semibold text-black", children: "Edit profile" }), e.jsx(Rs, { className: "sr-only", children: "Change what people see on your public profile." })] }), e.jsxs("form", { className: "flex min-h-0 flex-1 flex-col", noValidate: true, onSubmit: (t) => {
    t.preventDefault(), cs();
  }, children: [e.jsxs("div", { ref: b, className: "flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-4 py-5", children: [e.jsxs("div", { "data-section": "photo", className: "flex flex-col gap-2", children: [e.jsxs("div", { className: "flex flex-wrap items-center gap-4", children: [e.jsx(dt, { profile: s, className: "h-12 w-12 text-base" }), "photo_url" in r && e.jsxs(e.Fragment, { children: [e.jsx("input", { ref: L, type: "file", accept: "image/png,image/jpeg", className: "hidden", "aria-label": "Choose profile photo", onChange: ds }), e.jsxs("button", { type: "button", className: C, "data-section-focus": true, disabled: p !== null, onClick: () => L.current?.click(), children: [e.jsx(ee, { size: 18, "aria-hidden": true }), p === "upload" ? "Uploading\u2026" : "Change photo"] }), s.photo_url && e.jsx("button", { type: "button", className: F(C, "border-transparent shadow-none"), disabled: p !== null, onClick: () => void Le("remove"), children: p === "remove" ? "Removing\u2026" : "Remove" })] })] }), T && e.jsx("p", { role: "alert", className: H, children: T })] }), e.jsxs("div", { className: "grid gap-2", children: [e.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [e.jsx(le, { label: "First name", children: e.jsx("input", { className: Q, value: w.firstName, maxLength: 120, disabled: !x, autoComplete: "given-name", onChange: (t) => j((N) => ({ ...N, firstName: t.target.value })) }) }), e.jsx(le, { label: "Last name", children: e.jsx("input", { className: Q, value: w.lastName, maxLength: 120, disabled: !x, autoComplete: "family-name", onChange: (t) => j((N) => ({ ...N, lastName: t.target.value })) }) })] }), S.name && e.jsx("p", { role: "alert", className: H, children: S.name })] }), e.jsx(le, { label: "Profile address", error: S.handle ?? W ?? void 0, hint: !S.handle && !W && U && e.jsx("p", { role: "status", className: K?.state === "unavailable" ? H : `font-Geist text-xs ${K?.state === "available" ? "text-[var(--status-success)]" : "text-[var(--editor-meta)]"}`, children: Ee ? "Checking\u2026" : K?.state === "available" ? "Available. Your old address will keep working." : K?.state === "unavailable" ? K.message : "We could not check this address. It is checked again when you save." }), children: e.jsxs("span", { className: "flex min-w-0 items-center rounded-lg border border-[var(--border-chrome)] bg-white shadow-sm focus-within:border-[var(--sidebar-btn-bg)] focus-within:ring-2 focus-within:ring-brandMaroon/20", children: [e.jsx("span", { className: "shrink-0 pl-3 font-Geist text-sm text-[var(--editor-meta)]", children: "answerthis.io/@" }), e.jsx("input", { className: "min-w-0 flex-1 bg-transparent py-2 pr-3 font-Geist text-sm text-[var(--sidebar-text-primary)] focus:outline-none", "aria-label": "Profile address", value: G, maxLength: Ws, autoCapitalize: "none", autoComplete: "off", spellCheck: false, onChange: (t) => q("handle", t.target.value.trim().toLowerCase()) })] }) }), J("headline", "Headline", "Postdoctoral researcher, malaria vaccines"), J("workplace", "Where you work", "University or company"), J("affiliation", "Affiliation", "Department or institute"), J("location", "Location", "City, country"), J("about", "About", "Say what you study", true), J("working_on", "Working on", "What you are working on now", true), e.jsxs("div", { "data-section": "tags", className: "grid gap-2", children: [e.jsx("span", { className: Se, children: "Research interests" }), e.jsx("ul", { className: "list-none flex flex-wrap gap-2", "aria-label": "Your tags", children: f.tags.map((t) => e.jsxs("li", { className: "inline-flex items-center gap-1.5 rounded-full border border-[var(--sidebar-border)] bg-white py-0.5 pl-2.5 pr-1.5 font-Geist text-xs text-[#15294B]", children: [t, e.jsx("button", { type: "button", "aria-label": `Remove tag ${t}`, className: "rounded-full p-0.5 hover:bg-[var(--bg-sidebar-hover)]", onClick: () => q("tags", f.tags.filter((N) => N !== t)), children: e.jsx(Ye, { size: 12, "aria-hidden": true }) })] }, t)) }), f.tags.length < Te && e.jsxs("div", { className: "flex gap-2", children: [e.jsx("input", { className: Q, "aria-label": "New tag", placeholder: "Add a topic, e.g. Malaria", value: v, maxLength: 40, onChange: (t) => _(t.target.value), onKeyDown: (t) => {
    t.key === "Enter" && (t.preventDefault(), Ae());
  } }), e.jsxs("button", { type: "button", className: C, disabled: !v.trim(), onClick: Ae, children: [e.jsx(me, { size: 16, "aria-hidden": true }), "Add"] })] }), re("tags")] }), e.jsxs("div", { "data-section": "experience", className: "grid gap-2", children: [e.jsx(je, { title: "Experience", itemName: "experience", items: f.experience, fields: [{ key: "title", label: "Title" }, { key: "organisation", label: "Organisation" }, { key: "start", label: "From", placeholder: "Jan 2023", half: true }, { key: "end", label: "To", placeholder: "Now", half: true }], toForm: (t) => ({ title: t?.title ?? "", organisation: t?.organisation ?? "", start: t?.start ?? "", end: t?.end ?? "" }), fromForm: (t) => ({ title: t.title, organisation: t.organisation, start: t.start, end: !t.end || t.end.toLowerCase() === "now" ? null : t.end }), summary: (t) => ({ title: t.title, meta: [t.organisation, We(t.start, t.end)].filter(Boolean).join(" \xB7 ") }), validate: (t) => t.title && t.organisation ? null : "Add a title and an organisation.", onChange: (t) => q("experience", t), onEditingChange: be("experience") }), re("experience")] }), e.jsxs("div", { "data-section": "education", className: "grid gap-2", children: [e.jsx(je, { title: "Education", itemName: "education", items: f.education, fields: [{ key: "institution", label: "Institution" }, { key: "degree", label: "Degree", half: true }, { key: "year", label: "Year", half: true }], toForm: (t) => ({ institution: t?.institution ?? "", degree: t?.degree ?? "", year: t?.year ?? "" }), fromForm: (t) => ({ institution: t.institution, degree: t.degree, year: t.year }), summary: (t) => ({ title: t.institution, meta: [t.degree, t.year].filter(Boolean).join(" \xB7 ") }), validate: (t) => t.institution ? null : "Add the institution.", onChange: (t) => q("education", t), onEditingChange: be("education") }), re("education")] }), e.jsxs("div", { className: "grid gap-2", children: [e.jsx(je, { title: "Also on", itemName: "link", items: f.links, fields: [{ key: "label", label: "Name", placeholder: "Google Scholar" }, { key: "url", label: "Link", placeholder: "https://" }], toForm: (t) => ({ label: t?.label ?? "", url: t?.url ?? "" }), fromForm: (t) => ({ label: t.label, url: t.url }), summary: (t) => ({ title: t.label, meta: t.url }), validate: (t) => t.label ? /^https?:\/\/\S+$/i.test(t.url) ? null : "The link must start with http:// or https://." : "Add a name for the link.", onChange: (t) => q("links", t), onEditingChange: be("links") }), re("links")] })] }), e.jsxs("div", { className: "shrink-0 border-t border-[var(--border-chrome)] px-4 py-3", children: [$ && e.jsx("p", { role: "alert", className: `${H} mb-2`, children: $ }), e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx("button", { type: "submit", className: V, disabled: M || Ee, children: M ? "Saving\u2026" : "Save changes" }), e.jsx("button", { type: "button", className: C, disabled: M, onClick: d, children: "Cancel" })] })] })] })] }) });
}
function wt({ steps: s, compact: r = false, onStep: n }) {
  const i = ne.filter((a) => s[a.key]).length;
  if (i === ne.length) return null;
  const l = ne.map((a) => ({ ...a, done: s[a.key] })), o = e.jsxs("div", { className: "flex items-center justify-between gap-3", children: [e.jsx("h2", { className: "text-[15px] font-semibold text-black", children: "Finish your profile" }), e.jsxs("p", { className: "text-[13px] text-[var(--editor-meta)]", children: [i, " of ", ne.length] })] }), d = e.jsx("span", { className: "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[var(--status-success)] bg-[var(--status-success)] text-white", children: e.jsx(we, { size: 12, "aria-hidden": true }) });
  return r ? e.jsxs("section", { "aria-label": "Finish your profile", className: "rounded-xl border border-[var(--border-chrome)] px-4 py-3 font-Geist", children: [o, e.jsx("ul", { className: "list-none mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm", children: l.map((a) => e.jsx("li", { className: "flex items-center", children: a.done ? e.jsxs("span", { className: "flex items-center gap-1.5 text-[var(--editor-meta)]", children: [d, a.label, e.jsx("span", { className: "sr-only", children: "(done)" })] }) : e.jsxs("button", { type: "button", className: "inline-flex items-center gap-1 font-medium text-brandMaroon hover:underline", "aria-label": `Add: ${a.label}`, onClick: () => n(a.key), children: [e.jsx(me, { size: 14, "aria-hidden": true }), a.label] }) }, a.key)) })] }) : e.jsxs("section", { "aria-label": "Finish your profile", className: "rounded-xl border border-[var(--border-chrome)] p-4 font-Geist", children: [o, e.jsx("div", { className: "mt-4 grid grid-cols-4 gap-2", "aria-hidden": true, children: l.map((a, x) => e.jsx("span", { className: `h-1 rounded-full ${x < i ? "bg-brandMaroon" : "bg-[var(--sidebar-border)]"}` }, a.key)) }), e.jsx("ul", { className: "list-none mt-2 divide-y divide-[var(--sidebar-border)]", children: l.map((a) => e.jsxs("li", { className: "flex items-center justify-between gap-3 py-3 text-sm", children: [e.jsxs("span", { className: "flex min-w-0 items-center gap-2.5 text-[var(--sidebar-text-primary)]", children: [a.done ? d : e.jsx("span", { className: "h-4 w-4 shrink-0 rounded-full border border-[var(--sidebar-text-icon)]" }), a.label, a.done && e.jsx("span", { className: "sr-only", children: "(done)" })] }), !a.done && e.jsx("button", { type: "button", className: "shrink-0 font-medium text-brandMaroon hover:underline", "aria-label": `Add: ${a.label}`, onClick: () => n(a.key), children: "Add" })] }, a.key)) })] });
}
function kt({ paper: s, paperLink: r, onClose: n }) {
  const i = us({ queryKey: [...Qe, "linkedin-post", s.id], queryFn: () => Xs(s.id), staleTime: 1 / 0, retry: false }), [l, o] = h.useState("");
  h.useEffect(() => {
    i.data !== void 0 && o(i.data);
  }, [i.data]);
  const d = () => l.trim() ? Vs(l, "Post text copied. Paste it into LinkedIn.") : Promise.resolve();
  return e.jsx(ce, { open: true, onOpenChange: (a) => !a && n(), children: e.jsxs(ue, { className: F("w-[calc(100%-2rem)] max-w-[482px] gap-4 rounded-xl p-5 font-Geist sm:rounded-xl", fe), overlayClassName: ae, children: [e.jsxs(pe, { className: "flex-row items-center gap-3 space-y-0 text-left", children: [e.jsx("span", { className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-chrome)]", children: e.jsx("img", { src: qe, alt: "", className: "size-5" }) }), e.jsx(he, { className: "text-base font-semibold text-black", children: "Share on LinkedIn" }), e.jsx(xe, { className: "sr-only", children: "A post written for this paper. Edit it, copy it, then post it on LinkedIn." })] }), e.jsxs("div", { className: "flex flex-col gap-2 rounded-xl border border-[var(--sidebar-border)] bg-[var(--bg-sidebar-hover)] p-4", children: [e.jsx("label", { htmlFor: "linkedin-post-text", className: "text-xs text-[var(--editor-meta)]", children: "Post, written for you \xB7 edit before posting" }), i.isError && Qs(i.error) ? e.jsx("p", { role: "alert", className: "text-sm text-[var(--status-error)]", children: "This paper is no longer on your profile, so there is no post to write. Close this and reload the page." }) : i.isError && Ve(i.error) ? e.jsxs("p", { role: "alert", className: "text-sm text-[var(--status-error)]", children: [Xe, " You can write your own post on LinkedIn."] }) : i.isError ? e.jsxs("div", { role: "alert", className: "flex flex-col items-start gap-2", children: [e.jsx("p", { className: "text-sm text-[var(--status-error)]", children: "We could not write the post. Try again, or write your own on LinkedIn." }), e.jsx("button", { type: "button", className: C, onClick: () => void i.refetch(), children: "Try again" })] }) : e.jsx("textarea", { id: "linkedin-post-text", rows: 7, value: l, disabled: i.isPending, placeholder: i.isPending ? "Writing your post\u2026" : void 0, onChange: (a) => o(a.target.value), className: "w-full resize-y bg-transparent text-sm leading-[1.7] text-[var(--sidebar-text-primary)] focus:outline-none" })] }), e.jsxs("div", { className: "rounded-xl border border-[var(--border-chrome)] p-3", children: [e.jsx("p", { className: "break-words text-sm font-semibold text-black", children: s.title }), e.jsx("p", { className: "mt-1 break-all text-xs text-[var(--editor-meta)]", children: Ce(r.url) })] }), e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [e.jsx("p", { className: "min-w-0 flex-1 basis-40 text-xs leading-[1.8] text-[var(--editor-meta)]", children: "LinkedIn does not accept prefilled text, so we copy the post for you. Paste it when LinkedIn opens." }), e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx("button", { type: "button", className: C, disabled: !l.trim(), onClick: () => void d(), children: "Copy text" }), e.jsx("a", { href: He(se(r, "linkedin")), target: "_blank", rel: "noopener noreferrer", className: F(C, "border-[#0A66C2] bg-[#0A66C2] text-white hover:bg-[#0A66C2]/90"), onClick: () => {
    de("profile_shared", { channel: "linkedin", target: "paper" }), d();
  }, children: "Post on LinkedIn" })] })] })] }) });
}
const oe = 5, Ct = [45, 80, 55, 100, 35, 70, 50, 90, 40], St = Array.from({ length: 64 }, () => 50);
let X = null;
function Pt({ paperTitle: s, episodeTitle: r, audioUrl: n, durationSeconds: i, waveform: l, className: o }) {
  const d = h.useRef(null), [a, x] = h.useState(false), [w, j] = h.useState(0), [f, A] = h.useState(0), v = f || i || 0, _ = l?.length ? l : St, S = r || "Podcast";
  h.useEffect(() => {
    const g = d.current;
    return () => {
      g?.pause(), X === g && (X = null);
    };
  }, []);
  function R() {
    const g = d.current;
    if (g) {
      if (a) {
        g.pause();
        return;
      }
      g.play().catch((u) => {
        u instanceof DOMException && u.name === "AbortError" || Y.error("Could not play this podcast. Please try again.");
      });
    }
  }
  function $(g) {
    const u = d.current;
    if (!u || v <= 0) return;
    const m = Math.min(Math.max(g, 0), v);
    u.currentTime = m, j(m);
  }
  function I(g) {
    const u = g.currentTarget.getBoundingClientRect();
    u.width > 0 && $((g.clientX - u.left) / u.width * v);
  }
  function M(g) {
    const u = { ArrowRight: w + oe, ArrowUp: w + oe, ArrowLeft: w - oe, ArrowDown: w - oe, Home: 0, End: v }[g.key];
    u !== void 0 && (g.preventDefault(), $(u));
  }
  return e.jsxs("div", { className: F("flex min-w-0 items-center gap-3 rounded-lg border border-[var(--sidebar-btn-bg)] bg-[#F6ECEF] p-3", o), children: [e.jsx("audio", { ref: d, src: n, preload: "none", onPlay: (g) => {
    const u = g.currentTarget;
    X !== u && X?.pause(), X = u, x(true);
  }, onPause: () => x(false), onEnded: () => x(false), onTimeUpdate: (g) => j(g.currentTarget.currentTime), onDurationChange: (g) => {
    const { duration: u } = g.currentTarget;
    Number.isFinite(u) && A(u);
  } }), e.jsx("span", { "aria-hidden": true, className: "flex size-9 shrink-0 items-center justify-center gap-px rounded-sm bg-[#17121C] shadow-sm", children: Ct.map((g, u) => e.jsx("span", { className: "w-px rounded-full bg-[var(--sidebar-btn-border)]", style: { height: `${g * 0.14}px` } }, u)) }), e.jsx("button", { type: "button", "aria-label": `${a ? "Pause" : "Play"} podcast: ${s}`, className: "flex size-8 shrink-0 items-center justify-center rounded-full bg-brandMaroon text-white hover:bg-brandMaroon/90", onClick: R, children: a ? e.jsx(vs, { size: 14, fill: "currentColor", "aria-hidden": true }) : e.jsx(js, { size: 14, fill: "currentColor", "aria-hidden": true }) }), e.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-2.5 font-Geist text-[12.5px] leading-normal text-[var(--sidebar-text-primary)]", children: [e.jsxs("p", { className: "flex min-w-0 items-center gap-4 whitespace-nowrap", children: [e.jsx("span", { className: "truncate font-medium", title: S, children: S }), e.jsxs("span", { className: "shrink-0 tabular-nums", children: [ie(w), " / ", ie(v)] })] }), e.jsx("div", { role: "slider", tabIndex: 0, "aria-label": `Podcast position: ${s}`, "aria-valuemin": 0, "aria-valuemax": Math.round(v), "aria-valuenow": Math.round(w), "aria-valuetext": `${ie(w)} of ${ie(v)}`, className: "-my-1 flex h-5 w-full max-w-[216px] cursor-pointer items-center gap-px rounded-sm py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brandMaroon", onClick: I, onKeyDown: M, children: _.map((g, u) => e.jsx("span", { className: F("min-w-0 flex-1 rounded-full", v > 0 && u / _.length < w / v ? "bg-brandMaroon" : "bg-[var(--sidebar-btn-border)]"), style: { height: `${Math.min(Math.max(g, 15), 100)}%` } }, u)) })] })] });
}
const Pe = "inline-flex items-center gap-2 font-Geist text-[13px] text-[var(--editor-meta)]";
function Et({ paper: s }) {
  const r = [s.year, s.citations == null ? null : `${s.citations.toLocaleString("en-US")} ${s.citations === 1 ? "citation" : "citations"}`].filter((n) => n != null);
  return !s.journal && r.length === 0 ? null : e.jsxs("p", { className: "min-w-0 font-Geist text-[13px] text-[var(--editor-meta)]", children: [s.journal && e.jsx("em", { children: s.journal }), s.journal && r.length > 0 && " \xB7 ", r.join(" \xB7 ")] });
}
function rs({ kind: s, what: r = s === "slides" ? "Slides" : "Podcast", paperTitle: n, onRetry: i }) {
  const [l, o] = h.useState(false);
  async function d() {
    o(true);
    try {
      await i(s);
    } finally {
      o(false);
    }
  }
  return e.jsxs("span", { className: Pe, children: [r, " could not be made.", e.jsxs("button", { type: "button", "aria-label": `Try again: ${r.toLowerCase()} for ${n}`, "aria-busy": l, disabled: l, className: "inline-flex items-center gap-1 py-1 font-medium text-brandMaroon hover:underline disabled:pointer-events-none disabled:opacity-60", onClick: () => void d(), children: [l && e.jsx(ke, { size: 14, className: "animate-spin", "aria-hidden": true }), "Try again"] })] });
}
function Me({ kind: s, status: r, paperTitle: n, onRetry: i, slotClassName: l, children: o }) {
  if (r === "ready") return o;
  const d = r === "failed" ? e.jsx(rs, { kind: s, paperTitle: n, onRetry: i }) : e.jsxs("span", { role: "status", className: Pe, children: [e.jsx(ke, { size: 16, className: "animate-spin", "aria-hidden": true }), "Making ", s, "\u2026"] });
  return l ? e.jsx("div", { className: l, children: d }) : d;
}
function _t({ paper: s, paperUrl: r, onShare: n, onRemove: i, onRetry: l }) {
  const { podcast: o, slides: d } = s, a = Zs(s);
  return e.jsxs("article", { "aria-label": s.title, className: "flex flex-col gap-3 rounded-xl border border-[var(--border-chrome)] p-3", children: [e.jsxs("div", { className: "flex items-start justify-between gap-3", children: [e.jsxs("div", { className: "flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1", children: [e.jsxs("span", { className: "inline-flex h-[22px] shrink-0 items-center gap-1.5 rounded border border-[var(--sidebar-border)] bg-[var(--bg-sidebar-hover)] px-2 font-Geist text-xs text-[var(--sidebar-text-nav)]", children: [e.jsx(Ns, { size: 14, "aria-hidden": true }), "Paper"] }), e.jsx(Et, { paper: s })] }), e.jsxs("div", { className: "flex shrink-0 items-center gap-1", children: [!a && e.jsxs("button", { type: "button", className: F(C, "h-7 gap-1 px-2 py-0 text-[13px] font-normal tracking-[-0.13px]"), onClick: n, children: [e.jsx(Ke, { size: 16, "aria-hidden": true }), "Share"] }), e.jsxs(ht, { children: [e.jsx(xt, { asChild: true, children: e.jsx("button", { type: "button", "aria-label": `More actions for ${s.title}`, className: "flex h-7 w-7 items-center justify-center rounded-md text-black hover:bg-[var(--bg-sidebar-hover)]", children: e.jsx(ws, { size: 16, "aria-hidden": true }) }) }), e.jsx(mt, { align: "end", children: e.jsx(ft, { className: "text-[var(--status-error)] focus:text-[var(--status-error)]", onSelect: i, children: "Remove from profile" }) })] })] })] }), e.jsx("h3", { className: "break-words font-Geist text-sm font-semibold leading-[1.5] text-[#1D1A1C]", children: s.title }), s.authors.length > 0 && e.jsx("p", { className: "break-words font-Geist text-[12.5px] text-[var(--editor-meta)]", children: et(s.authors) }), a ? e.jsxs("div", { role: "status", className: "flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[var(--status-pending-bg)] px-3 py-2 font-Geist text-[13px] leading-[1.5] text-[var(--sidebar-text-primary)]", children: [e.jsxs("p", { className: "min-w-0 flex-[1_1_240px]", children: [e.jsx("strong", { className: "font-semibold", children: "Not public." }), " ", a] }), e.jsx("button", { type: "button", className: F(C, "h-[34px] text-[13px]"), onClick: i, children: "Remove from profile" })] }) : e.jsxs("div", { className: "flex flex-wrap items-center justify-end gap-2", children: [e.jsx(Me, { kind: "podcast", status: o.status, paperTitle: s.title, onRetry: l, slotClassName: "flex min-h-[67px] min-w-0 flex-[1_1_320px] items-center rounded-lg border border-dashed border-[var(--border-chrome)] bg-[var(--bg-sidebar-hover)] px-3", children: o.audio_url && e.jsx(Pt, { paperTitle: s.title, episodeTitle: o.title, audioUrl: st(o.audio_url), durationSeconds: o.duration_seconds, waveform: o.waveform, className: "flex-[1_1_320px]" }) }), e.jsxs(Me, { kind: "slides", status: d.status, paperTitle: s.title, onRetry: l, children: [s.slides_pdf_converting ? e.jsxs("span", { role: "status", className: Pe, children: [e.jsx(ke, { size: 16, className: "animate-spin", "aria-hidden": true }), "Making slides PDF\u2026"] }) : s.slides_pdf_missing && e.jsx(rs, { kind: "slides", what: "Slides PDF", paperTitle: s.title, onRetry: l }), e.jsxs("a", { href: `${r}?tab=slides`, target: "_blank", rel: "noopener noreferrer", className: F(C, "h-[34px] text-[13px] tracking-[-0.13px]"), children: [e.jsx(ks, { size: 18, "aria-hidden": true }), "View slides", d.slide_count != null && e.jsx("span", { className: "font-normal text-[var(--sidebar-text-icon)]", children: d.slide_count })] })] }), e.jsxs("a", { href: r, target: "_blank", rel: "noopener noreferrer", className: F(C, "px-4"), children: ["Visit paper", e.jsx(Cs, { size: 18, "aria-hidden": true })] })] })] });
}
const $e = "whitespace-pre-line break-words font-Geist text-sm leading-[1.8] text-[var(--sidebar-text-primary)]";
function Z({ title: s, empty: r, prompt: n, onAdd: i, children: l }) {
  return r && !n ? null : e.jsxs("section", { "aria-label": s, className: "flex flex-col gap-3 border-b border-[var(--border-chrome)] pb-6 last:border-b-0 last:pb-0", children: [e.jsx("h2", { className: ct, children: s }), r ? e.jsxs("button", { type: "button", className: ss, onClick: i, children: [e.jsx(me, { size: 16, "aria-hidden": true }), n] }) : l] });
}
function At({ profile: s, onEdit: r }) {
  return e.jsxs("aside", { className: "flex min-w-0 flex-col gap-6", children: [e.jsx(Z, { title: "About", empty: !s.about, prompt: "Say what you study", onAdd: () => r("about"), children: e.jsx("p", { className: $e, children: s.about }) }), e.jsx(Z, { title: "Working on", empty: !s.working_on, prompt: "What you are working on now", onAdd: () => r("working_on"), children: e.jsx("p", { className: $e, children: s.working_on }) }), e.jsx(Z, { title: "Experience", empty: s.experience.length === 0, prompt: "Add where you have worked", onAdd: () => r("experience"), children: e.jsx("ul", { className: "list-none flex flex-col gap-3", children: s.experience.map((n, i) => e.jsxs("li", { className: "font-Geist", children: [e.jsx("p", { className: "text-sm font-medium leading-[1.5] text-[var(--sidebar-text-primary)]", children: n.title }), e.jsx("p", { className: "text-xs leading-[1.8] text-[var(--editor-meta)]", children: [n.organisation, We(n.start, n.end)].filter(Boolean).join(" \xB7 ") })] }, i)) }) }), e.jsx(Z, { title: "Education", empty: s.education.length === 0, prompt: "Add your degrees", onAdd: () => r("education"), children: e.jsx("ul", { className: "list-none flex flex-col gap-3", children: s.education.map((n, i) => e.jsxs("li", { className: "font-Geist", children: [e.jsx("p", { className: "text-sm font-medium leading-[1.5] text-[var(--sidebar-text-primary)]", children: n.institution }), e.jsx("p", { className: "text-xs leading-[1.8] text-[var(--editor-meta)]", children: [n.degree, n.year].filter(Boolean).join(" \xB7 ") })] }, i)) }) }), e.jsx(Z, { title: "Also on", empty: s.links.length === 0, children: e.jsx("ul", { className: "list-none flex flex-col gap-3", children: s.links.map((n, i) => e.jsx("li", { children: e.jsxs("a", { href: n.url, target: "_blank", rel: "noopener noreferrer", className: "inline-flex max-w-full items-center gap-3 font-Geist text-sm leading-[1.8] text-[var(--sidebar-text-primary)] hover:underline", children: [/scholar\.google\./i.test(n.url) ? e.jsx(Ss, { size: 18, className: "shrink-0", "aria-hidden": true }) : e.jsx(Ps, { size: 18, className: "shrink-0", "aria-hidden": true }), e.jsx("span", { className: "truncate", children: n.label || Ce(n.url) })] }) }, i)) }) })] });
}
const ns = F("w-[calc(100%-2rem)] max-w-[600px] grid-cols-1 gap-5 rounded-xl p-5 font-Geist sm:rounded-xl", fe);
function is({ link: s, target: r }) {
  const [n, i] = h.useState("copy"), l = se(s, n);
  return e.jsxs("div", { className: "min-w-0 space-y-2", children: [s.tracksVisits && e.jsxs("label", { className: "flex flex-wrap items-center gap-2 text-sm", children: ["Link for", e.jsxs("select", { className: "rounded-md border border-[var(--border-chrome)] bg-white px-2 py-1", value: n, onChange: (o) => i(o.target.value), children: [e.jsx("option", { value: "copy", children: "General sharing" }), e.jsx("option", { value: "signature", children: "Email signature" }), e.jsx("option", { value: "slide", children: "Presentation slide" }), e.jsx("option", { value: "qr", children: "QR code" })] })] }), e.jsxs("div", { className: "flex min-w-0 flex-wrap items-center gap-3", children: [e.jsx("p", { title: l, className: "m-0 flex h-9 min-w-0 flex-1 items-center rounded-lg border border-[var(--border-chrome)] bg-white px-3 font-Geist text-sm text-[var(--sidebar-text-primary)]", children: e.jsx("span", { className: "truncate", children: Ce(l) }) }), e.jsxs("button", { type: "button", className: V, onClick: () => tt(s, r, n), children: [e.jsx(Es, { size: 18, "aria-hidden": true }), "Copy link"] })] }), s.tracksVisits && e.jsx("p", { className: "text-xs text-[var(--editor-meta)]", children: "The label tracks visits to this link, not where you posted it." })] });
}
function ls({ link: s, text: r, target: n, onLinkedIn: i }) {
  const l = e.jsxs(e.Fragment, { children: [e.jsx("img", { src: qe, alt: "", className: "size-4 shrink-0" }), "LinkedIn"] });
  return e.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [i ? e.jsx("button", { type: "button", className: C, onClick: i, children: l }) : e.jsx("a", { href: He(se(s, "linkedin")), target: "_blank", rel: "noopener noreferrer", "aria-label": "Share on LinkedIn", onClick: () => de("profile_shared", { channel: "linkedin", target: n }), className: C, children: l }), e.jsxs("a", { href: Bs(se(s, "x"), r), target: "_blank", rel: "noopener noreferrer", "aria-label": "Share on X", onClick: () => de("profile_shared", { channel: "x", target: n }), className: C, children: [e.jsx("img", { src: Us, alt: "", className: "size-4 shrink-0" }), "X"] }), e.jsxs("a", { href: Ys(r, se(s, "email")), "aria-label": "Share by email", onClick: () => de("profile_shared", { channel: "email", target: n }), className: C, children: [e.jsx(_s, { size: 16, "aria-hidden": true }), "Email"] })] });
}
function Ie({ title: s, description: r, link: n, text: i, target: l, onLinkedIn: o, unavailable: d, onClose: a }) {
  return e.jsx(ce, { open: true, onOpenChange: (x) => !x && a(), children: e.jsxs(ue, { className: ns, overlayClassName: ae, children: [e.jsxs(pe, { className: "text-left", children: [e.jsx(he, { className: "text-lg font-semibold text-black", children: s }), e.jsx(xe, { className: "break-words text-sm text-[var(--sidebar-text-nav)]", children: r })] }), d ? e.jsx("button", { type: "button", className: F(V, "self-start"), onClick: d.onAction, children: d.actionLabel }) : e.jsxs(e.Fragment, { children: [e.jsx(is, { link: n, target: l }), e.jsx(ls, { link: n, text: i, target: l, onLinkedIn: o })] })] }) });
}
function Lt({ live: s, profileLink: r, profileHidden: n = false, profileName: i, onSharePaper: l, onSubmitMore: o, onClose: d }) {
  const a = s.papers.length;
  return e.jsx(ce, { open: true, onOpenChange: (x) => !x && d(), children: e.jsxs(ue, { className: F(ns, "max-h-[calc(100dvh-2rem)] overflow-y-auto"), overlayClassName: ae, children: [e.jsxs(pe, { className: "text-left", children: [e.jsxs(he, { className: "text-lg font-semibold text-black", children: [a === 1 ? "1 paper is live" : `${a} papers are live`, !n && " on your profile"] }), e.jsxs(xe, { className: "text-sm text-[var(--sidebar-text-nav)]", children: [a === 1 ? "It has its own page. A podcast and slides are being made." : "Each has its own page. A podcast and slides are being made for each one.", " ", "Share ", a === 1 ? "it" : "them", " where your readers are."] })] }), n ? e.jsx("p", { className: "rounded-xl border border-dashed border-[var(--border-chrome)] bg-[var(--bg-sidebar-hover)] p-4 text-sm text-[var(--sidebar-text-primary)]", children: "Your profile is hidden, so only the link of each paper works." }) : e.jsxs("div", { className: "flex flex-col gap-4 rounded-xl border border-dashed border-[var(--border-chrome)] bg-[var(--bg-sidebar-hover)] p-4", children: [e.jsx(is, { link: r, target: "profile" }), e.jsxs("div", { className: "flex flex-col gap-3", children: [e.jsx("h3", { className: "text-sm font-semibold text-black", children: "Share your profile" }), e.jsx(ls, { target: "profile", link: r, text: `${i} on AnswerThis` })] })] }), e.jsxs("div", { className: "min-w-0", children: [e.jsx("h3", { className: "pb-3 text-sm font-semibold text-black", children: n ? "Share one paper" : "Or share one paper" }), e.jsx("ul", { className: "list-none max-h-[40vh] divide-y divide-[var(--border-chrome)] overflow-y-auto border-y border-[var(--border-chrome)]", children: s.papers.map((x) => e.jsxs("li", { className: "flex items-center justify-between gap-3 py-3", children: [e.jsxs("span", { className: "flex min-w-0 items-center gap-2 text-sm text-[var(--sidebar-text-primary)]", children: [e.jsx(we, { size: 18, className: "shrink-0 text-[var(--status-success)]", "aria-hidden": true }), e.jsx("span", { className: "truncate", children: x.title })] }), e.jsxs("button", { type: "button", className: F(C, "h-7 gap-1 px-2 py-0"), "aria-label": `Share ${x.title}`, onClick: () => l(x), children: [e.jsx(Ke, { size: 16, "aria-hidden": true }), "Share"] })] }, x.id)) })] }), e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [e.jsx("div", { className: "min-w-0 flex-1 basis-40 text-xs leading-[1.8] text-[var(--editor-meta)]", children: s.notes.map((x) => e.jsx("p", { children: x }, x)) }), e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx("button", { type: "button", className: F(C, "border-transparent shadow-none"), onClick: o, children: "Submit more papers" }), e.jsx("button", { type: "button", className: C, onClick: d, children: "Done" })] })] })] }) });
}
function Dt({ variant: s, onFiles: r }) {
  const { getRootProps: n, getInputProps: i, open: l, isDragActive: o } = ts({ accept: Ze, multiple: true, noClick: true, noKeyboard: true, onDrop: (x, w) => {
    w.length > 0 && Y.error(es), x.length > 0 && r(x);
  } }), d = `rounded-xl border border-dashed border-[var(--sidebar-btn-border)] font-Geist ${o ? "bg-[#F6ECEF]" : "bg-[#F6ECEF]/50"}`, a = e.jsx("span", { className: "flex shrink-0 items-center rounded-lg bg-[var(--sidebar-btn-bg)] p-3 text-brandMaroon", children: e.jsx(ee, { size: 18, "aria-hidden": true }) });
  return s === "dropzone" ? e.jsxs("div", { ...n(), className: `${d} flex flex-col items-center gap-4 px-4 py-8 text-center`, children: [e.jsx("input", { ...i(), "aria-label": "Choose PDFs" }), a, e.jsx("h2", { className: "text-[17px] font-semibold leading-[1.5] text-[var(--sidebar-text-primary)]", children: "Submit your papers to be discovered on AnswerThis" }), e.jsxs("p", { className: "text-[13px] leading-[1.8] text-[var(--editor-meta)]", children: ["Drop your PDFs here, or choose them. Up to ", te, " at once."] }), e.jsxs("button", { type: "button", className: V, onClick: l, children: [e.jsx(ee, { size: 18, "aria-hidden": true }), "Choose PDF"] })] }) : e.jsxs("div", { ...n(), className: `${d} flex flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center`, children: [e.jsx("input", { ...i(), "aria-label": "Choose PDFs" }), e.jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-2", children: [a, e.jsxs("div", { className: "flex min-w-0 flex-col gap-1", children: [e.jsx("h2", { className: "text-[15px] font-semibold leading-[1.8] text-[var(--sidebar-text-primary)]", children: "Submit your paper to be discovered on AnswerThis" }), e.jsx("p", { className: "text-[13px] leading-[1.8] text-[var(--editor-meta)]", children: "Each paper gets its own page, a podcast and slides, with links to share on LinkedIn and X." })] })] }), e.jsxs("button", { type: "button", className: V, onClick: l, children: [e.jsx(ee, { size: 18, "aria-hidden": true }), "Upload PDF"] })] });
}
const Ft = 24, Rt = 5e3, Tt = 'Your "My papers" folder was not found, so we made it again. Remove this file and add it again.', Mt = (s) => s instanceof Be && bt.isAxiosError(s.originalError) && s.originalError.response?.status === 403, $t = (s) => s.type === "application/pdf" || /\.pdf$/i.test(s.name);
function os(s) {
  return s?.status === "error" ? { status: "failed", error: ms(s) } : { status: "reading" };
}
function ze(s, r) {
  const n = [...s];
  return (i) => {
    const l = n.findIndex((d) => d.filename === i.name), o = l < 0 ? void 0 : n.splice(l, 1)[0];
    return o || !r ? It(i, o) : { ...i, status: "failed", error: r };
  };
}
const Ge = (s) => `${s.name}\0${s.size}\0${s.lastModified}`;
function It(s, r) {
  return !r || r.status === "failed" || !r.paper_id ? { ...s, status: "failed", error: r?.error || "This file could not be uploaded." } : { ...s, paperId: r.paper_id, ...os(r.preparation) };
}
function zt(s, r) {
  const n = as(), i = Oe(), l = h.useCallback(() => {
    i.invalidateQueries({ queryKey: ["library-papers"] }), i.invalidateQueries({ queryKey: [ps] }), i.invalidateQueries({ queryKey: Ue.treeAll });
  }, [i]), [o, d] = h.useState([]), [a, x] = h.useState(null), [w, j] = h.useState(null), f = h.useRef(0), A = h.useRef(0), v = h.useRef(/* @__PURE__ */ new Map()), _ = h.useRef(true);
  h.useEffect(() => (_.current = true, () => {
    _.current = false;
  }), []);
  const S = h.useCallback(async (m) => {
    let p = m.filter($t);
    p.length < m.length && Y.error(es);
    const P = new Set(v.current.values()), T = p.filter((b) => {
      const y = Ge(b);
      return P.has(y) ? false : (P.add(y), true);
    });
    T.length < p.length && Y.message("A file that is already in the list was left out."), p = T;
    const z = te - f.current;
    if (p.length > z && (Y.error(`You can submit up to ${te} PDFs at once.`), p = p.slice(0, Math.max(z, 0))), p.length === 0) return;
    const c = p.map((b) => ({ key: A.current++, name: b.name, status: "uploading" }));
    c.forEach((b, y) => v.current.set(b.key, Ge(p[y]))), f.current += c.length, d((b) => [...b, ...c]);
    const E = new Set(c.map((b) => b.key));
    let L;
    try {
      const b = () => {
      }, y = await hs(s, p, b, b, b, b, b);
      L = ze(y.items);
    } catch (b) {
      const y = Mt(b);
      y && n();
      const D = y ? Tt : b instanceof Error && b.message ? b.message : "This file could not be uploaded.";
      L = ze(b instanceof Be && !y ? b.items ?? [] : [], D);
    }
    l(), _.current && d((b) => b.map((y) => E.has(y.key) ? L(y) : y));
  }, [s, n, l]), R = o.some((m) => m.status === "reading"), $ = h.useRef(o);
  $.current = o, h.useEffect(() => {
    if (!R) return;
    let m = false;
    const p = async () => {
      let T = [];
      try {
        ({ papers: T } = await xs(s, { per_page: 100 }, void 0, { scope: "direct" }));
      } catch {
      }
      if (m) return;
      const z = new Map(T.map((y) => [y.id, y])), c = $.current.flatMap((y) => {
        if (y.status !== "reading" || !y.paperId) return [];
        const D = z.get(y.paperId)?.preparation?.status;
        return D === "pending" || D === "error" ? [] : [y.paperId];
      });
      let E = null;
      if (c.length > 0) {
        try {
          E = await at([...new Set(c)]);
        } catch {
        }
        if (m) return;
      }
      const L = new Set(E?.ready.map(String)), b = new Map(E?.skipped.map((y) => [String(y.paper_id), y.reason]));
      d((y) => y.map((D) => {
        if (D.status !== "reading" || !D.paperId) return D;
        const G = z.get(D.paperId)?.preparation;
        if (G?.status === "error") return { ...D, ...os(G) };
        if (L.has(D.paperId)) return { ...D, status: "ready" };
        const U = b.get(D.paperId);
        return U && U !== "not_ready" ? { ...D, status: "failed", error: ye(U) } : { ...D, checks: (D.checks ?? 0) + 1 };
      }));
    };
    p();
    const P = setInterval(() => void p(), Rt);
    return () => {
      m = true, clearInterval(P);
    };
  }, [R, s]);
  const I = h.useCallback((m) => {
    f.current -= 1, v.current.delete(m), d((p) => p.filter((P) => P.key !== m));
  }, []), M = o.filter((m) => m.status === "ready"), g = o.some((m) => m.status === "uploading" || m.status === "reading");
  return { rows: o, addFiles: S, removeRow: I, publish: async () => {
    const m = [...new Set(M.map((p) => p.paperId))];
    if (!(m.length === 0 || a)) {
      j(null);
      try {
        const p = await ut(m, () => _.current, x);
        if (!p) return;
        const { papers: P, skipped: T, identity: z } = p, c = new Map(T.map((L) => [String(L.paper_id), L.reason])), E = M.flatMap((L) => {
          const b = c.get(L.paperId);
          return b ? [`${L.name} was not added. ${ye(b)}`] : [];
        });
        if (P.length > 0) return r({ papers: P, notes: E, identity: z });
        d((L) => L.map((b) => {
          const y = b.paperId ? c.get(b.paperId) : void 0;
          return b.status !== "ready" || !y ? b : y === "not_ready" ? { ...b, status: "reading" } : { ...b, status: "failed", error: ye(y) };
        })), [...c.values()].includes("not_ready") ? j("Some papers are still being read. Publish again when they are ready.") : E.length === 0 && j("No papers were published. Please try again.");
      } catch (p) {
        j(rt(p, "Could not publish your papers. Please try again."));
      } finally {
        n(), l(), x(null);
      }
    }
  }, reviewing: a === "reviewing", publishing: a === "publishing", publishError: w, readyCount: new Set(M.map((m) => m.paperId)).size, busy: g };
}
const Gt = { uploading: "Uploading", reading: "Reading", ready: "Ready", failed: "Failed" };
function Ot({ row: s, onRemove: r }) {
  const n = s.status === "uploading" || s.status === "reading";
  return e.jsxs("li", { className: "flex items-start gap-3 py-3", children: [e.jsx(As, { size: 24, className: "mt-0.5 shrink-0 text-[var(--status-error)]", "aria-hidden": true }), e.jsxs("div", { className: "min-w-0 flex-1", children: [e.jsx("p", { className: "break-words text-sm font-medium text-[var(--sidebar-text-primary)]", children: s.name }), n && e.jsx("div", { className: "mt-2 h-1 overflow-hidden rounded-full bg-[var(--sidebar-border)]", children: e.jsx("div", { className: `h-full animate-pulse rounded-full bg-brandMaroon ${s.status === "uploading" ? "w-1/3" : "w-2/3"}` }) }), s.status === "reading" && (s.checks ?? 0) >= Ft && e.jsx("p", { className: "mt-1 text-xs leading-[1.6] text-[var(--sidebar-text-nav)]", children: "This is taking longer than usual. You can remove it and publish it later from your Library." }), s.status === "failed" && e.jsx("p", { className: "mt-1 text-xs leading-[1.6] text-[var(--status-error)]", children: s.error })] }), e.jsxs("span", { className: `inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${s.status === "ready" ? "bg-[var(--status-success-bg)] text-[var(--status-success)]" : s.status === "failed" ? "bg-[var(--status-error-bg)] text-[var(--status-error)]" : "bg-[var(--bg-sidebar-hover)] text-[var(--sidebar-text-primary)]"}`, children: [s.status === "ready" && e.jsx(we, { size: 14, "aria-hidden": true }), Gt[s.status]] }), r && e.jsx("button", { type: "button", "aria-label": `Remove ${s.name}`, className: "shrink-0 rounded p-0.5 text-[var(--sidebar-text-icon)] hover:text-black", onClick: r, children: e.jsx(Ye, { size: 16, "aria-hidden": true }) })] });
}
function Ut({ projectId: s, initialFiles: r, onPublished: n, onClose: i }) {
  const l = zt(s, n), { addFiles: o } = l, d = l.reviewing || l.publishing, a = h.useRef(false);
  h.useEffect(() => {
    a.current || (a.current = true, r.length > 0 && o(r));
  }, [o, r]);
  const { getRootProps: x, getInputProps: w, open: j, isDragActive: f } = ts({ accept: Ze, multiple: true, noClick: true, noKeyboard: true, disabled: d, onDrop: (v, _) => void o([...v, ..._.map(({ file: S }) => S)]) }), A = l.rows.length;
  return e.jsx(ce, { open: true, onOpenChange: (v) => !v && !l.publishing && i(), children: e.jsxs(ue, { className: F("flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[592px] flex-col gap-5 rounded-xl p-5 font-Geist sm:rounded-xl", fe), overlayClassName: ae, showCloseButton: !l.publishing, onPointerDownOutside: (v) => A > 0 && v.preventDefault(), children: [e.jsxs(pe, { className: "text-left", children: [e.jsx(he, { className: "text-lg font-semibold text-black", children: "Submit your papers" }), e.jsx(xe, { className: "text-sm text-[var(--sidebar-text-nav)]", children: "Each one gets its own public page on AnswerThis, with the full paper, a podcast and slides. Anyone with the link can read it." })] }), e.jsxs("div", { ...x(), className: `flex items-center justify-center rounded-xl border border-dashed border-[var(--sidebar-btn-border)] px-4 py-4 text-sm ${f ? "bg-[#F6ECEF]" : "bg-[#F6ECEF]/50"}`, children: [e.jsx("input", { ...w(), "aria-label": "Choose PDFs to submit", disabled: d }), e.jsxs("button", { type: "button", className: "inline-flex items-center gap-2 font-medium text-brandMaroon hover:underline disabled:opacity-50", disabled: A >= te || d, onClick: j, children: [e.jsx(ee, { size: 16, "aria-hidden": true }), "Choose PDFs"] }), e.jsxs("span", { className: "ml-1 text-[var(--sidebar-text-primary)]", children: ["or drop ", A > 0 ? "more " : "", "here"] })] }), A > 0 && e.jsxs("div", { className: "flex min-h-0 flex-col", children: [e.jsxs("div", { className: "flex items-center justify-between gap-3 text-sm", children: [e.jsx("p", { className: "font-semibold text-black", children: A === 1 ? "1 file" : `${A} files` }), e.jsxs("p", { className: "text-xs text-[var(--sidebar-text-nav)]", children: ["Up to ", te, " PDFs at once"] })] }), e.jsx("ul", { "aria-label": "Files to submit", className: "list-none mt-1 min-h-0 divide-y divide-[var(--border-chrome)] overflow-y-auto", children: l.rows.map((v) => e.jsx(Ot, { row: v, onRemove: v.status === "uploading" || d ? void 0 : () => l.removeRow(v.key) }, v.key)) })] }), l.publishError && e.jsx("p", { role: "alert", className: "text-xs text-[var(--status-error)]", children: l.publishError }), e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-chrome)] pt-4", children: [e.jsx("p", { className: "min-w-0 flex-1 basis-40 text-xs leading-[1.8] text-[var(--editor-meta)]", children: l.busy ? "You can publish once every file has been read." : "Papers go live when you publish them. The podcast and slides follow a few minutes later." }), e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx("button", { type: "button", className: V, disabled: l.readyCount === 0 || l.busy || d, onClick: () => void l.publish(), children: l.publishing ? "Publishing\u2026" : l.readyCount === 1 ? "Publish 1 paper" : l.readyCount > 1 ? `Publish ${l.readyCount} papers` : "Publish papers" }), e.jsx("button", { type: "button", className: C, disabled: l.publishing, onClick: i, children: "Cancel" })] })] })] }) });
}
const Ne = "mx-auto max-sm:h-full max-sm:overflow-y-auto flex w-full min-w-0 max-w-[1206px] flex-col gap-8 px-4 py-6 md:px-6 md:py-12";
function ra() {
  const { user: s, refreshUserInfo: r } = fs(), n = s?.id ?? s?.email, i = gt(n), l = yt(n, { fresh: true }).data?.steps, o = as(), d = Oe(), [a, x] = h.useState(null), w = () => x(null);
  if (i.isPending) return e.jsxs("main", { className: Ne, "aria-busy": "true", children: [e.jsx("p", { role: "status", className: "sr-only", children: "Loading your profile\u2026" }), e.jsx("div", { className: "h-14 animate-pulse rounded-xl bg-[var(--bg-sidebar-hover)]" }), e.jsx("div", { className: "h-28 animate-pulse rounded-xl bg-[var(--bg-sidebar-hover)]" }), e.jsx("div", { className: "h-64 animate-pulse rounded-xl bg-[var(--bg-sidebar-hover)]" })] });
  if (!i.data || !s) return e.jsxs("main", { className: `${Ne} items-center py-24 text-center`, children: [e.jsx("p", { role: "alert", className: "font-Geist text-sm text-black", children: "We could not load your profile." }), e.jsx("button", { type: "button", className: C, onClick: () => void i.refetch(), children: "Try again" })] });
  const { profile: j, papers: f, public_url: A } = i.data, v = ve(i.data), _ = a?.type === "live" ? a.live.identity : null, S = _ ? { public_url: _.public_url ?? new URL(`@${_.handle}`, A.replace(/\/+$/, "")).href, share_path: _.share_path } : i.data, R = (c) => x({ type: "share-paper", paper: c, link: ve(S, c.slug) }), $ = String(i.data.papers_project_id), I = (c) => nt(A, c.slug), M = (c) => x({ type: "edit", section: c }), g = (c = []) => x({ type: "submit", files: c }), u = (c) => c === "paper" ? g() : M(c), m = l ?? { photo: !!j.photo_url, headline: !!j.headline.trim(), about: !!j.about.trim(), paper: j.paper_count > 0 }, p = e.jsx(wt, { steps: m, compact: f.length > 0, onStep: u });
  async function P(c) {
    if (await bs({ title: "Remove this paper from your profile?", description: c.not_public ? "Its podcast and slides are deleted, and it cannot be made public again without publishing it afresh. Your Library is not changed." : "Its public page, podcast and slides are deleted, and its link stops working. The paper stays in your Library.", confirmLabel: "Remove from profile", destructive: true })) {
      try {
        await it(c.id), d.invalidateQueries({ queryKey: Ue.treeAll }), Y.success("Removed from your profile.");
      } catch {
        Y.error("Could not remove this paper. Please try again.");
      }
      await o();
    }
  }
  async function T(c) {
    try {
      await Je({ is_public: c }), d.setQueryData([...Qe, n], (E) => E && { ...E, profile: { ...E.profile, is_public: c } }), Y.success(c ? j.paper_count > 0 ? "Your profile is public." : "Your profile goes public with your first paper." : "Your profile is hidden. Links to your papers still work.");
    } catch {
      Y.error(c ? "Could not show your profile. Please try again." : "Could not hide your profile. Please try again.");
    }
    o();
  }
  async function z(c, E) {
    try {
      await (E === "slides" ? lt : ot)(c.id);
    } catch (L) {
      Y.error(Ve(L) ? Xe : E === "slides" ? "Could not start the slides again. Please try again." : "Could not start the podcast again. Please try again.");
    }
    await o();
  }
  return e.jsxs("main", { className: Ne, children: [e.jsx(pt, { profile: j, publicUrl: A, shareLink: v, citationsKnown: f.some((c) => !c.not_public && c.citations != null), onEdit: M, onShare: () => x({ type: "share-profile" }), onVisibilityChange: T }), e.jsx("hr", { className: "border-[var(--border-chrome)]" }), e.jsxs("div", { className: "grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,408px)] lg:gap-[26px]", children: [e.jsxs("div", { className: "flex min-w-0 flex-col gap-6", children: [e.jsx(Dt, { variant: f.length > 0 ? "banner" : "dropzone", onFiles: g }), f.length > 0 && p, f.length > 0 ? e.jsxs("section", { "aria-label": "Papers", className: "flex flex-col gap-4", children: [e.jsx("h2", { className: "font-Geist text-lg font-semibold text-black", children: "Papers" }), e.jsx("ul", { className: "list-none flex flex-col gap-6", children: f.map((c) => e.jsx("li", { children: e.jsx(_t, { paper: c, paperUrl: I(c), onShare: () => R(c), onRemove: () => void P(c), onRetry: (E) => z(c, E) }) }, c.id)) })] }) : p] }), e.jsx(At, { profile: j, onEdit: M })] }), a?.type === "edit" && e.jsx(Nt, { profile: j, user: s, section: a.section, refreshAccount: () => r({ preserveOnError: true }), onPhotoChanged: o, onSaved: o, onClose: w }), a?.type === "submit" && e.jsx(Ut, { projectId: $, initialFiles: a.files, onPublished: (c) => x({ type: "live", live: c }), onClose: w }), a?.type === "live" && e.jsx(Lt, { live: a.live, profileLink: ve(S), profileHidden: !a.live.identity.is_public, profileName: a.live.identity.name, onSharePaper: R, onSubmitMore: () => g(), onClose: w }), a?.type === "share-profile" && e.jsx(Ie, { target: "profile", title: "Share your profile", description: j.paper_count === 0 ? "Your profile goes public with your first paper. Add one, then share this link." : j.is_public ? "Anyone with the link can see your profile and papers." : "Your profile is hidden, so its link shows people that it is not available. Links to your papers still work. Show your profile to share it.", link: v, text: `${j.name} on AnswerThis`, unavailable: j.paper_count === 0 ? { actionLabel: "Add a paper", onAction: () => g() } : j.is_public ? void 0 : { actionLabel: "Show my profile", onAction: () => void T(true) }, onClose: w }), a?.type === "share-paper" && e.jsx(Ie, { target: "paper", title: "Share this paper", description: a.paper.title, link: a.link, text: a.paper.title, onLinkedIn: () => x({ ...a, type: "linkedin" }), onClose: w }), a?.type === "linkedin" && e.jsx(kt, { paper: a.paper, paperLink: a.link, onClose: w })] });
}
export { ra as default };
