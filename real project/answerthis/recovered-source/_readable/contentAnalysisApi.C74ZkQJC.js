const __vite__mapDeps = (i, m2 = __vite__mapDeps, d = m2.f || (m2.f = ["assets/csl.CViJECC5.js", "assets/index.Ctls2Ctb.js", "assets/utils.B3KshGJL.js", "assets/index.B4KJdnIm.js", "assets/vendor.GQQ2lcjK.js", "assets/onboardingSession.BvFeQ556.js", "assets/index.Dvzc-cOM.css", "assets/TemplatePreviewPages.B9ek50pl.js", "assets/pdfjsWorker.CFX7Upxv.js", "assets/tiny-invariant.CopsF_GD.js"])) => i.map((i2) => d[i2]);
import { b as Le, fu as vs, cF as he, c as ys, ir as Za, j as t, y as O, d as js, I as le, B as E, D as rt, e as st, g as Me, h as Fe, C as er, bu as ws, bv as _s, bN as tr, fe as kt, e2 as Ns, A as J, a as ar, dP as Ss, is as fa, v as Ve, t as ks, x as ze, w as Cs, P as nt, r as Ts, q as Ps, dD as Es, m as As, h$ as $s, i2 as Ms, hP as Fs, it as Rs, iu as It, iv as ga, iw as Ls, hQ as Is, i0 as Ds, ix as Gs, iy as Os, iz as rr, iA as sr, iB as nr, fX as ir, g0 as or } from "./index.B4KJdnIm.js";
import { u as ea } from "./useIsMobile.DBACiKZV.js";
import { r as m, v as lr, bD as Us, W as cr, bw as dr, bE as ur, F as pr, X as Et, U as mr, aQ as Ht, n as zs, s as Bs, bF as qs, bG as Vs, aX as Hs, aO as ta, E as xr, m as ba, I as hr, d as it, L as fr, b0 as Ws, ak as Ks, bH as gr, bI as Ys, aF as Xs, p as Wt, bJ as Js, a4 as Qs, a2 as Zs, ai as en, bK as tn, Z as an, bn as rn, f as sn } from "./utils.B3KshGJL.js";
import { S as yt, a as jt, b as wt, c as _t, d as Be, u as nn } from "./select.DdhLulEy.js";
import { C as br } from "./composerIcons.BHDq9tLM.js";
import { u as vr } from "./useMutation.BwVCi9gM.js";
import { a as ie, s as Ie } from "./onboardingSession.BvFeQ556.js";
import { T as Kt } from "./textarea.BopR_LSz.js";
import { D as yr } from "./LibraryDropzoneBody.KdTyvwlC.js";
import { f as jr } from "./methodology.CzNFBmmd.js";
import { P as on, a as ln, b as cn } from "./popover.BQOmBcWv.js";
import { T as dn, a as un, b as pn, c as xt } from "./tabs.DU21cn_S.js";
import { f as wr } from "./slrError.PIgShbWk.js";
import { u as mn, g as xn, b as hn, p as fn, h as gn, i as va } from "./ClaudePlanCard.B-u-S8s_.js";
import { c as _r } from "./index.D17hSi50.js";
import { D as bn, a as vn, b as yn, c as Qe, g as ya, e as ja } from "./dropdown-menu.CmGA4bIr.js";
import { a as Dt, G as Gt, C as jn } from "./scrollParent.BQNAKQjl.js";
import { d as Nr, Y as Sr, Z as wn } from "./panelHighlights.DJRZwz_B.js";
function _n(e) {
  const a = ht.find((s) => s.value === e);
  if (a) return a.loose;
  const r = kr(e);
  return ht.unshift({ value: e, loose: r }), ht.length = Math.min(ht.length, 2), r;
}
const ht = [];
function kr(e) {
  let a = "";
  const r = [], s = [];
  for (let i = 0; i < e.length; i++) {
    const n = i;
    let o = e[i];
    if (o !== Sr) {
      if (/\s/.test(o)) {
        for (; i + 1 < e.length && /\s/.test(e[i + 1]); ) i++;
        o = " ";
      } else o = o.toLowerCase().replace(/[‘’‛′]/, "'").replace(/[“”‟″]/, '"').replace(/[‐-―−]/, "-").replace("\u2026", "...");
      for (const l of o) a += l, r.push(n), s.push(i + 1);
    }
  }
  return { text: a, starts: r, ends: s };
}
function aa(e, a, r) {
  const s = kr(a.trim()).text;
  if (!s) return null;
  const i = _n(e), n = [];
  for (let o = i.text.indexOf(s); o !== -1; o = i.text.indexOf(s, o + 1)) n.push({ start: i.starts[o], end: i.ends[o + s.length - 1] });
  return n.length <= 1 ? n[0] ?? null : r === void 0 ? null : n.reduce((o, l) => Math.abs(l.start - r) < Math.abs(o.start - r) ? l : o);
}
function Nn(e, a) {
  for (const r of ["object", "numbered"]) {
    const { text: s, positions: i } = Nr(e, { citations: r }), n = aa(s, a);
    if (n) return { from: i[n.start].from, to: i[n.end - 1].to };
  }
  return null;
}
const Sn = /[a-z0-9]/i;
function wa(e) {
  const a = [" "], r = [0], s = [0];
  let i = -1;
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    if (Sn.test(o)) {
      a.push(o.toLowerCase()), r.push(n), s.push(n + 1), i = s.length - 1;
      continue;
    }
    i >= 0 && !/\s/.test(o) && o !== Sr ? s[i] = n + 1 : i = -1, a[a.length - 1] !== " " && (a.push(" "), r.push(n), s.push(n + 1));
  }
  return a[a.length - 1] !== " " && a.push(" "), { text: a.join(""), starts: r, ends: s };
}
function Do(e, a) {
  const r = Nn(e, a);
  if (r) return { ...r, score: 1 };
  const s = wa(a).text.trim().split(" ").filter(Boolean);
  if (!s.length) return null;
  const i = Math.min(10, s.length);
  let n = null;
  for (const o of ["object", "numbered"]) {
    const { text: l, positions: d } = Nr(e, { citations: o }), h = wa(l);
    for (let x = 0; x < s.length; x++) for (let _ = s.length; _ >= x + i; _--) {
      const f = (_ - x) / s.length;
      if (n && f <= n.score) break;
      const v = s.slice(x, _).join(" "), w = h.text.indexOf(` ${v} `);
      if (w !== -1) {
        n = { from: d[h.starts[w + 1]].from, to: d[h.ends[w + v.length] - 1].to, score: f };
        break;
      }
    }
  }
  return n;
}
function Cr(e, a) {
  const [r, s] = m.useState(e);
  return m.useEffect(() => {
    const i = setTimeout(() => s(e), a);
    return () => clearTimeout(i);
  }, [e, a]), r;
}
const Go = (e, a) => ({ id: e.id, format: a, ...e.guidelines ? { guidelines: e.guidelines } : {} }), Oo = 1e3, Uo = (e, a) => e?.format === "latex" && e.mode !== "convert" && a?.action !== "reformat" ? "Template papers usually take 10\u201320 minutes" : void 0, _a = (e) => Array.isArray(e) ? e.length > 0 : e != null, Tr = (e) => Object.values(e.rules).some(_a) || Object.values(e.starter ?? {}).some(_a), kn = (e, a) => ({ id: "provided-journal", kind: "journal", name: e.name, guidelines: e, description: "Your guidelines", category: "journal_article", publisher: null, search_terms: [], formats: ["latex"], file_level: a && Tr(a) ? "built_from_guide" : "general", layout_tier: "general", preview_url: null, owned: false, shared_with_team: false, rules: a?.rules ?? { sections: [], word_limit: null, abstract_word_limit: null, citation_style: null, fonts_and_spacing: null, title_page: null } }), Na = 5e4;
function Sa(e) {
  try {
    const a = new URL(e);
    if (["http:", "https:"].includes(a.protocol) && !/\s/.test(e)) return null;
  } catch {
  }
  return "Enter an http(s) author-guidelines link.";
}
const ot = (e) => /^the\s/i.test(e) ? e : `the ${e}`, Cn = (e) => `Reformat [document] into ${ot(e)} format`, Ye = (e) => (a) => `${e}, in ${ot(a)} format.`, At = [{ id: "journal_article", label: "Journal articles", seed: (e) => `Write a research article on [topic] for ${ot(e)} template.` }, { id: "conference_poster", label: "Conference posters", seed: Ye("Make a poster on [topic]") }, { id: "presentation", label: "Presentations", seed: Ye("Create a presentation on [topic]") }, { id: "thesis", label: "Thesis", seed: Ye("Write a thesis chapter on [topic]") }, { id: "grant_proposal", label: "Grant proposals", seed: Ye("Write a grant proposal on [topic]") }, { id: "report", label: "Reports", seed: Ye("Write a report on [topic]") }], Nt = (e) => At.find((a) => a.id === e).label, Pr = { docx: "Word", latex: "LaTeX", pptx: "PowerPoint", pdf: "PDF" }, xe = (e) => Pr[e], Re = ["latex", "pptx", "pdf"], Ct = (e) => e.flatMap((a) => {
  const r = a.formats.filter((s) => Re.includes(s));
  return r.length ? [{ ...a, formats: r }] : [];
}), ra = (e) => e.map(xe).join(" \xB7 "), Er = (e) => e.kind === "journal" || e.id.startsWith("journal-"), Ar = (e) => e.word_only === true, Tt = (e, a, r = false) => xe(a === "latex" && Ar(e) && !r ? "docx" : a), sa = (e, a, r = false) => a.map((s) => Tt(e, s, r)).join(" \xB7 "), Ne = (e) => (Er(e) || e.category === "journal_article") && e.formats.includes("latex") ? ["latex"] : e.formats, zo = (e, a) => a && Ne(e).includes(a) ? a : Ne(e)[0], Tn = { journal_article: "Journal", conference_poster: "Poster", presentation: "Slides", thesis: "Thesis", grant_proposal: "Proposal", report: "Report" }, $r = (e) => e.venue_kind === "conference" ? "Conference" : null, ka = (e) => [$r(e) ?? Tn[e.category], ...e.ranking ? [`Q${e.ranking}`] : []];
function Pn(e) {
  return At.find((r) => r.id === e.category).seed(e.name);
}
function Bo(e) {
  return [Pn(e), e.category === "journal_article" ? `Reformat [document] for ${ot(e.name)} template` : Cn(e.name)];
}
function qo(e, a) {
  const r = xe(a), s = /^[AEIOU]/i.test(r) ? "an" : "a", { word_limit: i, abstract_word_limit: n } = e.rules, o = [i ? `up to ${i.toLocaleString("en-US")} words` : null, n ? `abstract up to ${n.toLocaleString("en-US")} words` : null].filter(Boolean), l = o.length ? `, ${o.join(", ")}` : "", d = e.file_levels?.[a === "pdf" ? "docx" : a] ?? e.file_level;
  let h = d === "general" ? `in a general format for ${e.name}` : d === "publisher_official" ? `using an official publisher template for ${e.name}` : d === "built_from_guide" ? `in a format built from the guide for ${e.name}` : `in ${ot(e.name)} format`;
  if (e.kind === "journal") {
    switch (d) {
      case "general":
        h = "in a general manuscript layout";
        break;
      case "built_from_guide":
        h = "in a general manuscript layout set to its rules";
        break;
      case "publisher_official":
        h = "using its official publisher template";
        break;
      case "journal_official":
        h = "using its official template";
        break;
    }
    if (d === "general" || d === "built_from_guide") {
      const f = a === "latex" ? "docx" : "latex", v = e.file_levels?.[f];
      e.formats.includes(f) && Re.includes(f) && (v === "journal_official" || v === "publisher_official") && (h += ` (the official template is ${xe(f)} only)`);
    }
  }
  const x = e.guidelines ? ", following the guidelines you provided" : e.guide_saved ? ", following its saved author guide" : "";
  return a === "latex" && Ar(e) ? `You'll get a draft to edit in AI Writer and download as Word${x}${l}.` : `You'll get ${a === "latex" ? "a PDF, a LaTeX file and a ZIP" : `${s} ${r} file`} ${h}${x}${l}.`;
}
const En = (e, a) => e.formats.find((r) => !a || a.includes(r)) ?? e.formats[0];
function Mr(e) {
  return e ? e.startsWith("/") ? `${Ie}${e}` : e : null;
}
const $t = (e) => Mr(e.preview_image_url ?? e.preview_url);
function Fr(e) {
  switch (e.layout_tier) {
    case "journal":
      return e.venue_kind === "conference" ? { short: "Conference template", label: "Conference's own template" } : { short: "Journal template", label: "Journal's own template" };
    case "publisher": {
      const a = e.file_source?.publisher_name ?? e.publisher;
      return { short: "Publisher template", label: a ? `Publisher template (${a})` : "Publisher template" };
    }
    case "general":
      return { short: "General layout", label: "General layout", note: `We don't have a LaTeX template from this journal or its publisher, so you get our general manuscript layout${(e.file_levels?.latex ?? e.file_level) === "general" ? "" : " set to the journal's rules"}.` };
    default:
      return null;
  }
}
function Ca(e) {
  const a = e.file_source;
  if (!a) return Kn(e);
  const r = a.format;
  return a.type !== "guide" ? `Publisher's own ${Pr[r] ?? a.format} files` : (e.file_levels?.[r] ?? e.file_level) === "general" ? "General format" : "Built from the journal's guide";
}
function Mt(e, a) {
  const r = ie.isAxiosError(e) && e.response?.data?.error;
  return typeof r == "string" && r ? r : a;
}
const An = "upgrade_required", Rr = (e) => ie.isAxiosError(e) && e.response?.status === 403 && e.response.data?.error === An;
async function $n() {
  const e = await he.get("/api/templates");
  return { templates: Ct(e.data.templates ?? []), popular: e.data.popular ?? [], recent: e.data.recent ?? [], recent_templates: Ct(e.data.recent_templates ?? []), journals_unavailable: e.data.journals_unavailable, accepts_answer_template: e.data.accepts_answer_template === true };
}
async function Mn(e) {
  const a = new FormData();
  return a.append("file", e), (await he.post("/api/templates/uploads", a)).data.upload;
}
async function Fn(e) {
  await he.delete(`/api/templates/uploads/${encodeURIComponent(e)}`);
}
const Rn = 10 * 1024 * 1024;
async function Ln(e, a, r) {
  return (await he.post("/api/templates/guidelines/preview", { input: e, name: a }, { signal: r })).data;
}
const Lr = (e) => ie.isAxiosError(e) && (e.response?.status === 404 || e.response?.status === 405);
async function In(e, a, r) {
  const s = new FormData();
  return s.append("file", e), s.append("name", a), (await he.post("/api/templates/guidelines/preview", s, { signal: r })).data;
}
const Dn = { pdf: "We couldn't read that PDF. Try again, or paste the guidelines text instead.", url: "We couldn't read that link. Try again, or paste the guidelines text instead.", text: "We couldn't read these guidelines. Try again shortly." };
function Gn(e, a) {
  return a === "pdf" && Lr(e) ? "Uploading a PDF isn't available yet. Paste a link or the guidelines text instead." : Mt(e, Dn[a]);
}
async function On(e) {
  return (await he.post("/api/templates", e)).data.template;
}
const Ir = () => vs({ queryKey: ["documentTemplates"], queryFn: $n, staleTime: 6e4, retry: false, refetchOnWindowFocus: false });
function Un(e = true, a, r = 24) {
  const s = Le({ ...Ir(), enabled: e }), i = JSON.stringify(a ?? null), n = Cr(i, 300), o = Le({ queryKey: ["templateSearch", n, r], placeholderData: Za, queryFn: async ({ signal: l }) => {
    const h = { params: { ...JSON.parse(n), include_templates: true, include_facets: true, page_size: r }, signal: l }, x = await he.get("/api/templates/journals", h);
    if (x.data.combined !== true) throw new Error("Template search is updating. Please try again.");
    return { ...x.data, results: Ct(x.data.results ?? []) };
  }, enabled: e && !!a && n !== "null" && i === n, staleTime: 6e4, retry: false, refetchOnWindowFocus: false });
  return { ...s, search: { ...o, pending: i !== n || o.isLoading || o.isPlaceholderData } };
}
function Dr(e, a) {
  const r = { params: e, signal: a };
  return he.get("/api/templates/journals", r);
}
function zn(e, a = true) {
  return Le({ queryKey: ["templateTotal", e ?? "all"], queryFn: async ({ signal: r }) => {
    const s = await Dr({ include_templates: true, include_facets: false, page_size: 1, formats: Re.join(","), ...e ? { category: e } : {} }, r);
    return s.data.combined === true && typeof s.data.filtered_total == "number" ? s.data.filtered_total : null;
  }, staleTime: 5 * 6e4, retry: false, refetchOnWindowFocus: false, enabled: a });
}
const Bn = 4;
function Vo(e) {
  const a = e.trim(), r = Cr(a, 300), s = Le({ queryKey: ["templateQuickSearch", r], placeholderData: Za, queryFn: async ({ signal: i }) => {
    const n = await Dr({ q: r, include_templates: true, include_facets: false, page_size: Bn, formats: Re.join(",") }, i);
    if (n.data.combined !== true) throw new Error("Template search is updating. Please try again.");
    return { ...n.data, results: Ct(n.data.results ?? []) };
  }, enabled: !!r, staleTime: 6e4, retry: false, refetchOnWindowFocus: false });
  return { ...s, query: r, pending: a !== r || s.isLoading || s.isPlaceholderData };
}
const Gr = (e) => e.preview_pdf ?? (e.kind === "built_in" && e.formats.includes("pdf"));
function qn(e, a = true) {
  return Le({ queryKey: ["templatePreviewPdf", e], queryFn: async ({ signal: r }) => (await ie.get(`${Ie}/api/templates/${encodeURIComponent(e)}/preview.pdf`, { withCredentials: true, responseType: "blob", signal: r, timeout: 9e4 })).data, enabled: a, staleTime: 1 / 0, gcTime: 5 * 6e4, retry: false, refetchOnWindowFocus: false });
}
const Vn = () => vr({ mutationFn: Mn });
function Hn() {
  const e = ys();
  return vr({ mutationFn: On, onSuccess: () => Promise.all([e.invalidateQueries({ queryKey: Ir().queryKey }), e.invalidateQueries({ queryKey: ["templateSearch"] })]) });
}
const Wn = (e) => {
  switch (e) {
    case "checked":
      return "Prepared";
    case "journal_official":
    case "publisher_official":
      return "Official template";
    case "built_from_guide":
      return "Built from guide";
    case "general":
      return "General format";
    default:
      return null;
  }
}, Kn = (e) => {
  const a = En(e), r = (l) => e.file_levels?.[l === "pdf" ? "docx" : l] ?? e.file_level, s = { checked: 5, journal_official: 4, publisher_official: 3, built_from_guide: 2, general: 1 };
  let i = a, n = r(a);
  for (const l of e.formats) {
    const d = r(l);
    (d ? s[d] : 0) > (n ? s[n] : 0) && (i = l, n = d);
  }
  let o = Wn(n);
  if (n !== r(a)) {
    const l = xe(i);
    n === "checked" ? o = `Prepared ${l}` : n === "journal_official" || n === "publisher_official" ? o = `Official ${l} template` : n === "built_from_guide" && (o = `${l} built from guide`);
  }
  return o;
}, Or = (e, a) => e.formats.filter((r) => !a || a.includes(r)), Yt = (e, a) => e.filter((r) => Or(r, a).length > 0), Yn = (e, a) => {
  const r = new Set(Yt(e, a).map((s) => s.category));
  return a.includes("latex") && r.add("journal_article"), At.filter(({ id: s }) => r.has(s));
}, ft = /* @__PURE__ */ new Map(), Xn = 10 * 60 * 1e3;
function Jn(e) {
  const a = ft.get(e);
  if (a && a.expiresAt > Date.now()) return a.request;
  const r = he.get(`/api/templates/journals/${encodeURIComponent(e)}/guide`).then((s) => s.data).catch((s) => {
    if (ie.isAxiosError(s) && s.response?.status === 404 && s.response.data?.error === "no_saved_guide") return null;
    throw ft.get(e)?.request === r && ft.delete(e), s;
  });
  return ft.set(e, { request: r, expiresAt: Date.now() + Xn }), r;
}
const Qn = { journal_article: { icon: pr, className: "bg-template-journal-surface text-template-journal-icon" }, conference_poster: { icon: ur, className: "bg-template-poster-surface text-template-poster-icon" }, presentation: { icon: dr, className: "bg-template-presentation-surface text-template-presentation-icon" }, thesis: { icon: cr, className: "bg-template-thesis-surface text-template-thesis-icon" }, grant_proposal: { icon: Us, className: "bg-template-grant-surface text-template-grant-icon" }, report: { icon: lr, className: "bg-template-report-surface text-template-report-icon" } };
function Zn({ category: e, className: a }) {
  const { icon: r, className: s } = Qn[e];
  return t.jsx("span", { "aria-hidden": "true", className: O("flex size-6 shrink-0 items-center justify-center rounded-md [&_svg]:size-3.5", s, a), children: t.jsx(r, {}) });
}
function Ho() {
  return t.jsx(js, { variant: "secondary", className: "ml-1 px-1 py-0", children: "Pro" });
}
const Xt = m.forwardRef(({ className: e, pressed: a, ...r }, s) => t.jsx("button", { ref: s, type: "button", "aria-pressed": a, className: O("inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full border border-[var(--border-chrome)] bg-[var(--bg-primary)] px-[10px] py-[7px] font-Geist text-[13px] font-medium leading-[1.2] text-[var(--sidebar-text-primary)] hover:bg-[var(--bg-sidebar-hover)] disabled:pointer-events-none disabled:opacity-50 [@media(pointer:coarse)]:min-h-9 [&_svg]:size-[18px] [&_svg]:shrink-0", a && "border-brandMaroon bg-[var(--citation-pill-bg)]", e), ...r }));
Xt.displayName = "SkillChip";
function Ta({ searchTerm: e, onSearchChange: a, placeholder: r, ariaLabel: s = r, className: i, inputClassName: n, iconSize: o = 20 }) {
  return t.jsxs("div", { className: O("relative h-10 w-full min-w-[180px]", i), children: [t.jsx("span", { className: "pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-[#7A8699]", children: t.jsx(br, { name: "magnifier", size: o }) }), t.jsx("input", { type: "text", "aria-label": s, value: e, onChange: (l) => a(l.target.value), placeholder: r, className: O("h-10 w-full rounded-[4px] border border-[#DFE2E6] bg-white pl-9 font-Geist text-[16px] font-medium leading-[1.5] tracking-[-0.12px] text-[#091E42] md:text-[12px] shadow-[0_0.693px_1.04px_rgba(0,77,167,0.06),0_0_0_0.173px_rgba(0,41,102,0.08)] outline-none placeholder:text-[#7A8699] focus:border-[#A53E5A] pr-8", n) }), e && t.jsx("button", { type: "button", "aria-label": "Clear search", onClick: () => a(""), className: "absolute right-0 top-0 flex h-full w-10 items-center justify-center md:right-2 md:top-1/2 md:h-auto md:w-auto md:-translate-y-1/2 text-[#7A8699] hover:text-[#42526D]", children: t.jsx(Et, { size: 16 }) })] });
}
const lt = "max-sm:h-dvh max-sm:max-h-dvh max-sm:w-full max-sm:max-w-none max-sm:rounded-none", ei = "bg-[rgba(24,19,43,0.4)] backdrop-blur-[5px]", ti = { url: "Paste a link", text: "Paste guidelines", pdf: "Upload guidelines PDF" }, ai = 2, Ot = (e) => `${e.toLocaleString("en-US")} words`;
function ri({ rules: e, starter: a = {} }) {
  const r = a.abstract_type === "structured" ? "Structured" : a.abstract_type === "unstructured" ? "Unstructured" : null, s = e.abstract_word_limit, i = r && s ? `${r}, up to ${Ot(s)}` : r ?? (s ? `Up to ${Ot(s)}` : null), { keywords_min: n, keywords_max: o } = a, l = a.keywords_allowed === false ? "Do not include keywords" : n && o ? `${n} to ${o}` : n ? `At least ${n}` : o ? `Up to ${o}` : null;
  return [["Sections", e.sections.length ? e.sections.join(", ") : null], ["Word limit", e.word_limit ? Ot(e.word_limit) : null], ["Abstract", i], ["Keywords", l], ["Highlights", a.highlights_required ? `Required${a.highlights_count ? `, ${a.highlights_count}` : ""}` : null], ["Citation style", e.citation_style ?? (a.reference_style_family === "numbered" ? "Numbered references" : a.reference_style_family === "author_date" ? "Author\u2013date references" : null)], ["Fonts and spacing", e.fonts_and_spacing], ["Title page", e.title_page], ["Article types", a.article_types?.length ? a.article_types.join(", ") : null]].filter((h) => !!h[1]);
}
function si({ source: e }, a) {
  return `Read from ${e.file_name != null ? `${e.file_name}${e.pages ? ` \xB7 ${e.pages} ${e.pages === 1 ? "page" : "pages"}` : ""}` : e.kind === "url" ? e.title ?? e.url : "your pasted text"} \xB7 ${a}`;
}
function Pt({ initialName: e, initialMode: a = "url", inline: r = false, onSelect: s, onClose: i }) {
  const [n, o] = m.useState(e.slice(0, 300)), [l, d] = m.useState(a), [h, x] = m.useState(false), [_, f] = m.useState(""), [v, w] = m.useState(""), [N, g] = m.useState(null), [k, y] = m.useState(false), [u, C] = m.useState(false), [p, L] = m.useState(null), [U, M] = m.useState(""), P = m.useRef(null), j = m.useRef(null);
  m.useEffect(() => () => j.current?.abort(), []);
  const T = (b) => {
    if (b) {
      if (M(""), b.type !== "application/pdf" && !b.name.toLowerCase().endsWith(".pdf")) {
        M("This file isn't a PDF. Choose the journal's guidelines PDF.");
        return;
      }
      if (b.size > Rn) {
        M("This PDF is larger than 10 MB. Choose a smaller file, or paste the guidelines text instead.");
        return;
      }
      g(b), r && n.trim() && I(b);
    }
  }, $ = (b, A) => {
    s(kn({ name: n.trim(), ...b }, A)), i?.();
  }, I = async (b, A = l) => {
    j.current?.abort();
    const V = new AbortController();
    j.current = V;
    const se = b ?? (A === "pdf" ? N : null), Y = se ? "pdf" : A, Z = n.trim();
    C(true), M("");
    try {
      const D = se ? await In(se, Z, V.signal) : await Ln(Y === "url" ? _ : v, Z, V.signal), q = D.source.file_name != null ? { text: D.source.text ?? "" } : D.source.kind === "url" && D.source.url ? { url: D.source.url } : { text: Y === "url" ? _ : v };
      if (V.signal.aborted) return;
      L({ preview: D, source: q, readOn: (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) });
    } catch (D) {
      if (V.signal.aborted) return;
      if (!r && Y !== "pdf" && Lr(D)) {
        $(Y === "url" ? { url: _ } : { text: v });
        return;
      }
      M(Gn(D, Y));
    } finally {
      V.signal.aborted || C(false);
    }
  }, K = () => {
    r ? (j.current?.abort(), C(false), L(null), d("url")) : i?.();
  }, Q = p ? ri(p.preview) : [];
  return r && !p ? t.jsxs("section", { "aria-label": "Add journal guidelines", className: "flex min-w-0 flex-col gap-6 font-Geist", children: [t.jsxs("div", { className: "flex flex-col gap-[13px]", children: [t.jsx("h3", { className: "break-words text-lg font-semibold leading-[1.5] text-[var(--color-pure-black)]", children: e ? `We don\u2019t have ${e} yet` : "Add your journal\u2019s guidelines" }), t.jsx("p", { className: "text-[13px] leading-[1.6] text-[var(--editor-meta)]", children: "Add the author guidelines as a PDF, link or text. Review what we find before using it." })] }), t.jsxs("label", { className: "flex flex-col gap-2 text-sm text-[var(--editor-selected)]", children: ["Journal name", t.jsx(le, { required: true, maxLength: 300, value: n, disabled: u, onChange: (b) => o(b.target.value) })] }), h ? t.jsxs("form", { className: "flex min-w-0 flex-col gap-4", onSubmit: (b) => {
    b.preventDefault(), b.stopPropagation(), d("text"), I(void 0, "text");
  }, children: [t.jsxs("label", { className: "flex flex-col gap-2 text-sm text-[var(--editor-selected)]", children: ["Guidelines text", t.jsx(Kt, { required: true, maxLength: Na, rows: 8, value: v, disabled: u, onChange: (b) => w(b.target.value), "aria-label": "Guidelines text", "aria-describedby": "inline-guidelines-count", className: "resize-y rounded-lg border-[var(--border-chrome)] font-Geist text-base md:text-sm" })] }), t.jsxs("span", { id: "inline-guidelines-count", className: "text-xs text-[var(--editor-meta)]", children: [v.length.toLocaleString("en-US"), " / 50,000 characters"] }), t.jsx(E, { type: "submit", disabled: u || !n.trim() || !v.trim(), className: "self-start", children: u ? "Reading\u2026" : "Read the guidelines" })] }) : t.jsxs("div", { className: "grid grid-cols-1 gap-6 md:grid-cols-2", children: [t.jsxs("div", { className: "flex min-w-0 flex-col items-start gap-2.5 rounded-xl border border-[var(--sidebar-border)] px-4 py-6", children: [t.jsxs("div", { className: "flex w-full flex-col items-start gap-4 py-2.5", children: [t.jsx("span", { "aria-hidden": "true", className: "flex size-9 items-center justify-center rounded-[4px] border border-[var(--sidebar-border)] bg-[var(--citation-pill-bg)] text-[var(--accent-primary)]", children: t.jsx(mr, { size: 18 }) }), t.jsxs("div", { className: "flex flex-col gap-2", children: [t.jsx("h4", { className: "text-[15px] font-semibold leading-[1.5] text-[var(--sidebar-text-primary)]", children: "Upload the guidelines PDF" }), t.jsx("p", { className: "text-[13px] leading-[1.8] text-[var(--sidebar-text-nav)]", children: "Upload the journal\u2019s instructions for authors as a PDF." })] })] }), t.jsx("input", { ref: P, type: "file", hidden: true, "aria-label": "Guidelines PDF", accept: "application/pdf,.pdf", disabled: u, onChange: (b) => {
    d("pdf"), T(b.target.files?.[0]), b.target.value = "";
  } }), t.jsxs("button", { type: "button", disabled: u, onClick: () => P.current?.click(), onDragOver: (b) => {
    b.preventDefault(), u || y(true);
  }, onDragLeave: () => y(false), onDrop: (b) => {
    b.preventDefault(), y(false), !u && (d("pdf"), T(b.dataTransfer.files[0]));
  }, className: "flex min-h-[72px] w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--sidebar-collapse-border)] bg-[var(--bg-sidebar-hover)] px-2.5 py-3 text-center text-[13px] leading-[1.5] tracking-[-0.13px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] disabled:opacity-50", style: k ? { borderColor: "var(--accent-primary)" } : void 0, children: [t.jsxs("span", { children: [t.jsx("span", { className: "text-[var(--accent-primary)]", children: "Choose a PDF" }), " ", "or drop it here"] }), t.jsx("span", { className: "text-xs tracking-[-0.12px] text-[var(--sidebar-text-nav)]", children: N?.name ?? "Author guidelines \xB7 up to 10 MB and 50 pages" })] }), N && !u && t.jsx(E, { type: "button", variant: "outline", disabled: !n.trim(), onClick: () => void I(N), className: "h-9 rounded-lg font-Geist text-[13px]", children: "Read the guidelines PDF" }), !n.trim() && t.jsx("p", { className: "text-xs text-[var(--editor-meta)]", children: "Enter the journal name above before we read your guidelines." })] }), t.jsxs("form", { className: "flex min-w-0 flex-col items-start gap-4 rounded-xl border border-[var(--sidebar-border)] px-4 py-6", onSubmit: (b) => {
    b.preventDefault(), b.stopPropagation();
    const A = Sa(_);
    if (A) {
      M(A);
      return;
    }
    d("url"), I(void 0, "url");
  }, children: [t.jsx("span", { "aria-hidden": "true", className: "flex size-9 items-center justify-center rounded-[4px] border border-[var(--sidebar-border)] bg-[var(--citation-pill-bg)] text-[var(--accent-primary)]", children: t.jsx(Ht, { size: 18 }) }), t.jsxs("div", { className: "flex flex-col gap-2", children: [t.jsx("h4", { className: "text-[15px] font-semibold leading-[1.5] text-[var(--sidebar-text-primary)]", children: "Paste the author guidelines link" }), t.jsx("p", { className: "text-[13px] leading-[1.8] text-[var(--sidebar-text-nav)]", children: "We read the journal\u2019s own instructions for authors." })] }), t.jsxs("div", { className: "relative w-full", children: [t.jsx(Ht, { size: 18, "aria-hidden": "true", className: "pointer-events-none absolute left-2.5 top-2.5 text-[var(--editor-meta)]" }), t.jsx(le, { "aria-label": "Author-guidelines link", type: "url", required: true, maxLength: 2e3, placeholder: "https://", value: _, disabled: u, onChange: (b) => {
    f(b.target.value), d("url"), M("");
  }, className: "h-10 rounded-lg border-[var(--border-chrome)] pl-9 font-Geist text-base shadow-none md:text-[13px]" })] }), t.jsx(E, { type: "submit", variant: "outline", disabled: u || !n.trim() || !_.trim(), className: "h-9 rounded-lg border-[var(--border-chrome)] px-4 font-Geist text-[13px] text-[var(--color-pure-black)] shadow-[var(--top-bar-button-shadow)]", children: u && l === "url" ? "Reading\u2026" : "Build from link" })] })] }), u && t.jsx("p", { role: "status", className: "text-[13px] text-[var(--editor-meta)]", children: "Reading the guidelines\u2026 this can take up to a minute." }), U && t.jsx("p", { role: "alert", className: "text-sm text-[var(--status-error)]", children: U }), t.jsx(E, { type: "button", variant: "link", disabled: u, onClick: () => {
    x(!h), d(h ? "url" : "text"), M("");
  }, className: "h-auto self-start p-0 font-Geist text-[13px] text-[var(--accent-primary)]", children: h ? "Back to link or PDF" : "Paste the guidelines text instead" }), t.jsx("p", { className: "text-xs leading-relaxed text-[var(--editor-meta)]", children: "Free on every plan. Used only in this conversation, not saved to the shared template library." })] }) : t.jsx(rt, { open: true, onOpenChange: (b) => !b && K(), children: t.jsxs(st, { phoneLayout: "center", className: O("max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[680px] content-start gap-4 overflow-y-auto rounded-2xl border-0 p-4 py-6 sm:rounded-2xl", lt), children: [t.jsx(Me, { className: "pr-8 font-Geist text-base font-semibold", children: p ? "What we read" : "Can't find your journal?" }), t.jsx(Fe, { className: "font-Geist text-sm text-[var(--sidebar-text-nav)]", children: p ? Tr(p.preview) ? `Check these rules for ${n.trim()}. You'll get a PDF, a LaTeX file and a ZIP built from them; the writer also reads the guidelines in full.` : `You'll get a PDF, a LaTeX file and a ZIP for ${n.trim()} in a general layout; the writer reads the guidelines in full.` : "Add its author guidelines as a PDF, link or text. Free on every plan. Used only in this conversation; not saved to the template library or shared with other users." }), p ? t.jsxs("div", { className: "flex min-w-0 flex-col gap-4 font-Geist", children: [t.jsx("p", { className: "break-words text-sm text-[var(--sidebar-text-nav)] [overflow-wrap:anywhere]", children: si(p.preview, p.readOn) }), p.preview.source.truncated && t.jsx("p", { role: "status", className: "rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-sm text-orange-700", children: "This PDF is long, so only its first 50,000 characters were read. Rules after that point are not included." }), Q.length <= ai && t.jsxs("p", { role: "status", className: "rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-sm text-orange-700", children: [Q.length ? "We found only a few formatting rules." : "We didn't find formatting rules in these guidelines.", " ", "Check that they are the journal's author guidelines. You can still use them: the writer reads them in full."] }), Q.length > 0 && t.jsx("dl", { className: "grid grid-cols-[minmax(0,auto)_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm", children: Q.map(([b, A]) => t.jsxs("div", { className: "contents", children: [t.jsx("dt", { className: "text-[var(--text-secondary)]", children: b }), t.jsx("dd", { className: "break-words [overflow-wrap:anywhere]", children: A })] }, b)) }), t.jsxs("div", { className: "flex flex-wrap justify-end gap-2", children: [t.jsx(E, { type: "button", variant: "outline", onClick: () => L(null), children: "Back" }), t.jsx(E, { type: "button", onClick: () => $(p.source, p.preview), disabled: "text" in p.source && !p.source.text, children: "Use these guidelines" })] })] }) : t.jsxs("form", { className: "flex min-w-0 flex-col gap-4", onSubmit: (b) => {
    b.preventDefault(), b.stopPropagation();
    const A = l === "url" && Sa(_);
    if (A) {
      M(A);
      return;
    }
    I();
  }, children: [t.jsxs("label", { className: "font-Geist text-sm", children: ["Journal name", t.jsx(le, { required: true, maxLength: 300, value: n, disabled: u, onChange: (b) => o(b.target.value) })] }), t.jsx("div", { role: "group", "aria-label": "Guidelines source", className: "flex flex-wrap gap-2", children: ["url", "text", "pdf"].map((b) => t.jsx(E, { type: "button", variant: l === b ? "default" : "outline", "aria-pressed": l === b, disabled: u, onClick: () => {
    d(b), M("");
  }, children: ti[b] }, b)) }), l === "url" && t.jsxs("label", { className: "font-Geist text-sm", children: ["Author-guidelines link", t.jsx(le, { required: true, type: "url", maxLength: 2e3, placeholder: "https://journal.org/author-guidelines", value: _, disabled: u, onChange: (b) => f(b.target.value) })] }), l === "text" && t.jsxs("div", { children: [t.jsxs("label", { className: "font-Geist text-sm", children: ["Guidelines text", t.jsx(Kt, { required: true, maxLength: Na, rows: 8, value: v, disabled: u, onChange: (b) => w(b.target.value), "aria-describedby": "guidelines-count" })] }), t.jsxs("span", { id: "guidelines-count", className: "mt-1 block text-xs text-[var(--text-secondary)]", children: [v.length.toLocaleString("en-US"), " / 50,000 characters"] })] }), l === "pdf" && t.jsxs("div", { className: "flex flex-col gap-3", children: [t.jsx("input", { ref: P, type: "file", hidden: true, "aria-label": "Guidelines PDF", accept: "application/pdf,.pdf", onChange: (b) => {
    T(b.target.files?.[0]), b.target.value = "";
  } }), N ? t.jsxs("div", { className: "flex items-center gap-3 rounded-xl border border-[var(--sidebar-border)] p-4", children: [t.jsx(pr, { "aria-hidden": true, className: "size-8 shrink-0 text-[var(--accent-primary)]" }), t.jsxs("div", { className: "min-w-0 flex-1 font-Geist", children: [t.jsx("p", { className: "break-words text-sm font-semibold [overflow-wrap:anywhere]", children: N.name }), t.jsx("p", { className: "mt-1 text-xs text-[var(--text-inactive-tab)]", children: jr(N.size) })] }), t.jsx(E, { type: "button", variant: "outline", disabled: u, onClick: () => g(null), children: "Remove" })] }) : t.jsx("button", { type: "button", onClick: () => P.current?.click(), onDragOver: (b) => {
    b.preventDefault(), y(true);
  }, onDragLeave: () => y(false), onDrop: (b) => {
    b.preventDefault(), y(false), T(b.dataTransfer.files[0]);
  }, className: "rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]", children: t.jsx(yr, { title: "Drop the guidelines PDF here", caption: "A PDF of up to 10 MB and 50 pages, with selectable text", chooseLabel: "Choose a PDF", disabled: false, dragOver: k, className: "gap-2 px-4 py-8" }) })] }), u && t.jsx("p", { role: "status", className: "font-Geist text-[13px] text-[var(--text-inactive-tab)]", children: "Reading the guidelines\u2026 this can take up to a minute." }), U && t.jsx("p", { role: "alert", className: "text-sm text-[var(--status-error)]", children: U }), t.jsxs("div", { className: "flex flex-wrap justify-end gap-2", children: [t.jsx(E, { type: "button", variant: "outline", onClick: K, children: "Cancel" }), t.jsx(E, { type: "submit", disabled: u || !n.trim() || (l === "pdf" ? !N : !(l === "url" ? _ : v).trim()), children: u ? "Reading\u2026" : "Read the guidelines" })] })] })] }) });
}
function we({ label: e, value: a, options: r, onApply: s, search: i, filterable: n = false, presentation: o = "popover" }) {
  const [l, d] = m.useState(false), [h, x] = m.useState(a), [_, f] = m.useState(""), v = i ?? (n ? { value: _, placeholder: `Search ${e.toLowerCase()}s`, onChange: f } : null), w = i ? "" : _.trim().toLowerCase(), N = w ? r.filter((y) => y.label.toLowerCase().includes(w)) : r, g = r.find((y) => y.value === a)?.label ?? a, k = (y) => {
    y !== a && s(y), d(false);
  };
  if (o === "phone") {
    const y = a && !N.some((u) => u.value === a) ? [{ value: a, label: g }, ...N] : N;
    return t.jsxs("section", { className: "flex flex-col gap-3", children: [t.jsx("h3", { className: "text-[13px] font-semibold text-[var(--sidebar-text-primary)]", children: e }), v && t.jsx(le, { "aria-label": v.placeholder, value: v.value, placeholder: e === "Topic" ? "Find a subject" : v.placeholder, onChange: (u) => v.onChange(u.target.value), className: "h-10 rounded-lg border-[var(--border-chrome)] text-[13px]" }), t.jsxs("div", { className: e === "Topic" ? "max-h-64 overflow-y-auto rounded-xl border border-[var(--sidebar-border)]" : "flex flex-wrap gap-2", children: [y.map((u) => e === "Topic" ? t.jsxs("label", { className: "flex cursor-pointer items-center gap-2 border-b border-[var(--sidebar-border)] px-3 py-2 text-[13px] text-[var(--editor-b300)] last:border-0", children: [t.jsx(er, { checked: a === u.value, className: "data-[state=checked]:border-[var(--accent-primary)] data-[state=checked]:bg-[var(--accent-primary)]", onCheckedChange: () => s(a === u.value ? "" : u.value) }), u.label] }, u.value) : t.jsx("button", { type: "button", "aria-pressed": a === u.value, onClick: () => s(a === u.value ? "" : u.value), className: O("min-h-8 rounded-lg border px-2 py-1 text-[13px]", a === u.value ? "border-[var(--citation-pill-border)] bg-[var(--citation-pill-bg)] font-medium text-[var(--accent-primary)]" : "border-[var(--sidebar-border)] text-[var(--sidebar-text-secondary)]"), children: u.label }, u.value)), !y.length && t.jsx("p", { className: "p-2 text-[13px] text-[var(--editor-meta)]", children: "No options for this search." })] })] });
  }
  return t.jsxs(on, { open: l, onOpenChange: (y) => {
    d(y), y && (x(a), f(""));
  }, children: [t.jsxs("span", { className: "relative inline-flex min-w-0 max-w-full", children: [t.jsx(ln, { asChild: true, children: t.jsxs(E, { type: "button", variant: "outline", "aria-label": a ? `${e}: ${g}` : e, className: O("h-[37px] min-w-0 max-w-full gap-2 rounded-lg [@media(pointer:coarse)]:h-10 border-[var(--border-chrome)] px-3.5 font-Geist text-sm font-medium tracking-[-0.14px] text-[var(--color-pure-black)] shadow-none", a && "border-[var(--citation-pill-border)] bg-[var(--citation-pill-bg)] pr-9 text-[var(--accent-primary)] hover:bg-[var(--citation-pill-bg)] hover:text-[var(--accent-primary)]"), children: [t.jsx("span", { className: "truncate", children: a ? `${e}: ${g}` : e }), !a && t.jsx(zs, { size: 16, "aria-hidden": "true" })] }) }), a && t.jsx("button", { type: "button", "aria-label": `Clear ${e.toLowerCase()}`, onClick: () => s(""), className: "absolute inset-y-0 right-2 flex w-6 items-center [@media(pointer:coarse)]:right-0 [@media(pointer:coarse)]:w-10 justify-center rounded-full text-[var(--accent-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2", children: t.jsx(Et, { size: 14, "aria-hidden": "true" }) })] }), t.jsxs(cn, { align: "start", sideOffset: 12, collisionPadding: 12, className: "flex max-h-[min(420px,var(--radix-popover-content-available-height))] w-[280px] max-w-[calc(100vw-24px)] flex-col gap-3 rounded-lg border-[var(--sidebar-border)] p-2 font-Geist shadow-[shadow:var(--editor-overlay-shadow)]", children: [t.jsx("p", { className: "text-xs leading-[1.5] text-[var(--editor-meta)]", children: e }), v && t.jsxs("div", { className: "relative shrink-0", children: [t.jsx(Bs, { size: 20, "aria-hidden": "true", className: "pointer-events-none absolute left-2 top-2.5 text-[var(--editor-meta)]" }), t.jsx(le, { "aria-label": v.placeholder, placeholder: "Search", value: v.value, onChange: (y) => v.onChange(y.target.value), className: "h-10 rounded-lg border-[var(--border-chrome)] pl-9 text-[13px] tracking-[-0.13px] shadow-[shadow:var(--tour-button-shadow)] placeholder:text-[var(--editor-meta)] md:text-[13px]" })] }), t.jsxs(ws, { "aria-label": e, value: h, onValueChange: x, className: "-mx-1 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-1", children: [N.length === 0 && t.jsx("p", { className: "px-2 py-2 text-[13px] text-[var(--editor-meta)]", children: "No options for this search." }), N.map((y) => t.jsxs("label", { className: O("flex shrink-0 cursor-pointer items-start gap-2 rounded-lg px-2 py-1.5 hover:bg-[var(--bg-sidebar-hover)] [@media(pointer:coarse)]:py-2.5", h === y.value && "bg-[var(--bg-sidebar-hover)]"), children: [t.jsx(_s, { value: y.value, className: "mt-[3px] rounded-[4px] border-[var(--sidebar-text-icon)] shadow-none focus-visible:ring-[var(--accent-primary)] data-[state=checked]:border-[var(--accent-primary)] data-[state=checked]:bg-[var(--accent-primary)] data-[state=checked]:text-white [&_svg]:size-3" }), t.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [t.jsx("span", { className: "break-words text-sm leading-[1.5] tracking-[-0.14px] text-[var(--sidebar-text-primary)]", children: y.label }), y.hint && t.jsx("span", { className: "text-xs text-[var(--editor-meta)]", children: y.hint })] }), y.count !== void 0 && t.jsx("span", { className: "text-[13px] leading-[1.5] tracking-[-0.13px] tabular-nums text-[var(--sidebar-text-icon)]", children: y.count.toLocaleString("en-US") })] }, y.value))] }), t.jsxs("div", { className: "flex shrink-0 items-center justify-between border-t border-[var(--border-chrome)] pt-1", children: [t.jsx(E, { type: "button", variant: "link", onClick: () => k(h), className: "h-8 p-0 font-Geist text-[13px] font-medium text-[var(--accent-primary)] [@media(pointer:coarse)]:h-10", children: "Done" }), t.jsx(E, { type: "button", variant: "link", onClick: () => k(""), disabled: !a && !h, className: "h-8 p-0 font-Geist text-[13px] font-medium text-[var(--editor-meta)] [@media(pointer:coarse)]:h-10", children: "Clear" })] })] })] });
}
const ni = [{ mode: "url", icon: t.jsx(Ht, { size: 18, "aria-hidden": "true" }), title: "Paste the author guidelines link", description: "We read the journal's own instructions for authors." }, { mode: "text", icon: t.jsx(qs, { size: 18, "aria-hidden": "true" }), title: "Paste the guidelines", description: "Copy the journal's instructions for authors into a box." }, { mode: "pdf", icon: t.jsx(Vs, { size: 18, "aria-hidden": "true" }), title: "Upload the guidelines PDF", description: "The journal's instructions for authors, saved as a PDF." }];
function ii({ query: e, allowProvidedGuidelines: a, composer: r = false, targetsOpenDocument: s = false, suggestions: i, onSelect: n, onPreview: o }) {
  const [l, d] = m.useState(null), h = e.trim().slice(0, 300);
  return t.jsxs("div", { className: "flex flex-col gap-6", children: [a && r && t.jsx(Pt, { inline: true, initialName: h, onSelect: n }, h), a && !r && t.jsxs(t.Fragment, { children: [t.jsxs("div", { className: "flex flex-col gap-2 font-Geist", children: [t.jsxs("h3", { className: "break-words text-lg font-semibold text-[var(--color-pure-black)]", children: [h, " is not in our library yet"] }), t.jsx("p", { className: "text-sm text-[var(--sidebar-text-nav)]", children: "Give us its author guidelines and AnswerThis follows them. You see what we read before using it; used only in this conversation." })] }), t.jsx("div", { className: "grid grid-cols-1 gap-4 md:grid-cols-3", children: ni.map((x) => t.jsxs("button", { type: "button", onClick: () => d(x.mode), className: "flex min-w-0 flex-col items-start gap-3 rounded-xl border border-[var(--border-chrome)] p-4 text-left font-Geist hover:border-[var(--template-card-border-active)]", children: [t.jsx("span", { className: "flex size-[34px] items-center justify-center rounded-md bg-[var(--citation-pill-bg)] text-[var(--accent-primary)]", children: x.icon }), t.jsx("span", { className: "mt-2 text-[15px] font-semibold text-[var(--color-pure-black)]", children: x.title }), t.jsx("span", { className: "text-[13px] leading-[1.6] text-[var(--editor-meta)]", children: x.description })] }, x.mode)) })] }), i.length > 0 && t.jsx("ul", { "aria-label": "Other templates", className: `grid grid-cols-1 gap-3 sm:grid-cols-3${a && r ? " mt-6" : ""}`, children: i.map((x) => {
    const _ = $t(x);
    return t.jsx("li", { className: "min-w-0", children: t.jsxs("button", { type: "button", "aria-label": `Preview ${x.name}`, onClick: () => o(x), className: "flex h-[65px] w-full min-w-0 items-center gap-2 rounded-xl border border-[var(--sidebar-border)] px-3 text-left font-Geist hover:border-[var(--template-card-border-active)]", children: [t.jsx("span", { className: "h-[43px] w-[33px] shrink-0 overflow-hidden rounded-sm border-[0.5px] border-[var(--sidebar-border)] bg-[var(--bg-primary)]", children: _ && t.jsx("img", { src: _, alt: "", loading: "lazy", className: "size-full object-cover object-top" }) }), t.jsxs("span", { className: "flex min-w-0 flex-col gap-1 leading-[1.5]", children: [t.jsx("span", { className: "truncate text-[13px] font-semibold text-[var(--sidebar-text-primary)]", children: x.name }), t.jsx("span", { className: "truncate text-xs text-[var(--editor-meta)]", children: x.publisher || (r ? sa(x, Ne(x), s) : ra(Ne(x))) })] })] }) }, x.id);
  }) }), l && t.jsx(Pt, { initialName: h, initialMode: l, onSelect: n, onClose: () => d(null) })] });
}
function oi(e, a) {
  const r = /* @__PURE__ */ new Set([1, a, e - 1, e, e + 1]);
  e <= 3 && [2, 3, 4, 5].forEach((i) => r.add(i)), e >= a - 2 && [1, 2, 3, 4].forEach((i) => r.add(a - i));
  const s = [...r].filter((i) => i >= 1 && i <= a).sort((i, n) => i - n);
  return s.flatMap((i, n) => n > 0 && i - s[n - 1] > 1 ? [null, i] : [i]);
}
const Ut = "h-[30px] min-w-[30px] rounded-md px-2 [@media(pointer:coarse)]:h-10 [@media(pointer:coarse)]:min-w-10 font-Geist text-[13px] font-medium tabular-nums text-[var(--color-pure-black)]";
function Pa({ page: e, pages: a, disabled: r, onChange: s }) {
  return a <= 1 ? null : t.jsxs("nav", { "aria-label": "Pages", className: "flex items-center gap-1", children: [t.jsx(E, { type: "button", variant: "outline", "aria-label": "Previous page", disabled: r || e <= 1, onClick: () => s(e - 1), className: O(Ut, "border-[var(--border-chrome)] px-0"), children: t.jsx(Hs, { size: 16, "aria-hidden": "true" }) }), oi(e, a).map((i, n) => i === null ? t.jsx("span", { "aria-hidden": "true", className: "w-[30px] text-center font-Geist text-[13px] text-[var(--editor-meta)] max-sm:hidden", children: "\u2026" }, `gap-${n}`) : t.jsx(E, { type: "button", variant: i === e ? "default" : "ghost", "aria-label": `Page ${i}`, "aria-current": i === e ? "page" : void 0, disabled: r && i !== e, onClick: () => i !== e && s(i), className: O(Ut, i !== e && "max-sm:hidden", i === e && "bg-[var(--color-pure-black)] text-white hover:bg-[var(--color-pure-black)]"), children: i.toLocaleString("en-US") }, i)), t.jsx(E, { type: "button", variant: "outline", "aria-label": "Next page", disabled: r || e >= a, onClick: () => s(e + 1), className: O(Ut, "border-[var(--border-chrome)] px-0"), children: t.jsx(ta, { size: 16, "aria-hidden": "true" }) })] });
}
function et({ children: e }) {
  return t.jsx("span", { className: "flex h-5 shrink-0 items-center rounded border border-[var(--sidebar-border)] bg-[var(--bg-sidebar-hover)] px-2 font-Geist text-[11px] leading-[1.2] text-[var(--sidebar-text-nav)]", children: e });
}
function Ea() {
  return t.jsxs("span", { "data-testid": "template-page-placeholder", className: "flex size-full flex-col gap-1.5 bg-[var(--bg-primary)] px-3 pt-5", children: [t.jsx("span", { className: "mx-auto mb-2 h-1.5 w-1/2 rounded-full bg-[var(--sidebar-border)]" }), [100, 92, 96, 70, 100, 88].map((e, a) => t.jsx("span", { style: { width: `${e}%` }, className: "h-1 rounded-full bg-[var(--bg-sidebar-hover)]" }, a))] });
}
function li({ template: e, onUse: a, onPreview: r, size: s = "panel", composer: i = false, targetsOpenDocument: n = false }) {
  const o = ea(640), l = $t(e), [d, h] = m.useState(null), x = e.category === "presentation", _ = s === "library", f = s === "followup", v = s === "gallery", w = Fr(e)?.short, N = e.matched_as, g = N ? N.closest ? `Closest layout for ${N.name}` : `For ${N.name}` : [e.publisher, w].filter(Boolean).join(" \xB7 ") || (i ? sa(e, Ne(e), n) : ra(Ne(e)));
  return o && _ ? t.jsxs("button", { type: "button", "aria-label": `Preview ${e.name}`, onClick: () => r(e), className: "flex w-full min-w-0 items-center gap-2 border-b border-[var(--sidebar-border)] px-4 py-2 text-left font-Geist", children: [t.jsx("span", { className: "flex size-[90px] shrink-0 items-center justify-center bg-[var(--bg-sidebar-hover)] p-2", children: t.jsx("span", { className: "size-[74px] overflow-hidden border-[0.1px] border-[var(--sidebar-border)] shadow-[0_2.19px_5.26px_rgba(0,0,0,0.1)]", children: l && d !== l ? t.jsx("img", { src: l, alt: "", loading: "lazy", onError: () => h(l), className: "size-full object-cover object-top" }) : t.jsx(Ea, {}) }) }), t.jsxs("span", { className: "flex min-w-0 flex-1 flex-col gap-2", children: [t.jsx("span", { className: "truncate text-[13px] font-semibold text-[var(--color-pure-black)]", children: e.name }), t.jsx("span", { className: "truncate text-xs text-[var(--editor-meta)]", children: g }), t.jsx("span", { className: "flex gap-2 overflow-hidden", children: ka(e).map((k) => t.jsx(et, { children: k }, k)) })] }), t.jsx(ta, { size: 20, "aria-hidden": true, className: "shrink-0 text-[var(--editor-muted)]" })] }) : t.jsxs("div", { "data-testid": "template-panel-card", onClick: () => a(e), className: O("group relative flex shrink-0 cursor-pointer flex-col overflow-hidden rounded-[9px] border border-[var(--sidebar-border)] bg-[var(--bg-primary)] shadow-[0_10.8px_17.3px_-15.1px_rgba(0,0,0,0.1)] transition-[border-color,box-shadow] hover:border-[var(--template-card-border-active)] hover:shadow-[0_0_7px_2px_rgba(165,62,90,0.2)] focus-within:border-[var(--template-card-border-active)]", _ ? "h-[252px] w-full min-w-0" : v ? "h-[226px] w-full min-w-0" : f ? "h-[180px] w-[160px]" : "h-[204px] w-[169px]", "[@media(pointer:coarse)]:h-auto"), children: [t.jsxs("div", { className: "relative shrink-0", children: [t.jsx("div", { className: O("relative shrink-0 overflow-hidden", _ ? "h-[153px] bg-[var(--bg-sidebar)]" : v ? "h-[145px] bg-[var(--bg-sidebar)]" : f ? "h-[114px]" : "h-[131px]"), children: t.jsx("span", { className: O("absolute left-1/2 -translate-x-1/2 overflow-hidden rounded border-[0.5px] border-[var(--sidebar-border)] bg-[var(--bg-primary)] shadow-[0_10px_20px_rgba(5,13,29,0.1)]", _ || v ? x ? "top-[28px] h-[92px] w-[163px] max-w-[80%]" : "top-[17px] h-[230px] w-[163px] max-w-[80%]" : f ? x ? "top-[30px] h-[71px] w-[127px]" : "top-[13px] h-[164px] w-[127px]" : x ? "top-[26px] h-[80px] w-[141px]" : "top-[17px] h-[180px] w-[127px]"), children: l && d !== l ? t.jsx("img", { src: l, alt: "", loading: "lazy", onError: () => h(l), className: "block size-full object-cover object-top" }) : t.jsx(Ea, {}) }) }), t.jsxs("div", { className: "absolute inset-x-0 bottom-0 flex h-[55px] items-end justify-center gap-0.5 bg-gradient-to-b from-transparent to-[var(--template-card-fade)] to-45% pb-1.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 [@media(pointer:coarse)]:static [@media(pointer:coarse)]:h-auto [@media(pointer:coarse)]:bg-none [@media(pointer:coarse)]:py-2 [@media(pointer:coarse)]:opacity-100", children: [t.jsxs(E, { type: "button", variant: "outline", "aria-label": `Preview ${e.name}`, onClick: (k) => {
    k.stopPropagation(), r(e);
  }, className: "h-7 gap-1 rounded-lg border-[var(--border-chrome)] px-3 [@media(pointer:coarse)]:h-10 font-Geist text-[13px] font-medium tracking-[-0.13px] text-[var(--color-pure-black)] shadow-[var(--tour-button-shadow)]", children: [t.jsx(xr, { size: 18, "aria-hidden": "true" }), "Preview"] }), t.jsx(E, { type: "button", "aria-label": `Use ${e.name}`, onClick: (k) => {
    k.stopPropagation(), a(e);
  }, className: "h-7 rounded-lg border border-[var(--sidebar-collapse-border)] px-3 [@media(pointer:coarse)]:h-10 font-Geist text-[13px] font-medium tracking-[-0.13px] shadow-[var(--tour-button-shadow)]", children: "Use" })] })] }), f ? t.jsx("div", { className: "flex h-16 items-center border-t border-[var(--border-chrome)] px-2 font-Geist", children: t.jsxs("div", { className: "flex min-w-0 flex-1 items-start gap-1", children: [t.jsx(Zn, { category: e.category, className: "size-5 rounded-[2px] [&_svg]:size-3" }), t.jsx("span", { title: e.name, className: "line-clamp-2 min-w-0 flex-1 text-[13px] font-medium leading-[1.2] text-[var(--color-pure-black)]", children: e.name })] }) }) : _ ? t.jsxs("div", { className: "flex h-[99px] flex-col gap-2 border-t border-[var(--border-chrome)] px-2.5 pt-[13px] font-Geist", children: [t.jsx("span", { title: e.name, className: "truncate text-sm font-semibold leading-5 tracking-[-0.14px] text-[var(--color-pure-black)]", children: e.name }), t.jsx("span", { title: g, className: "truncate text-[13px] leading-[18px] text-[var(--editor-meta)]", children: g }), t.jsx("span", { className: "flex gap-2 overflow-hidden", children: ka(e).map((k) => t.jsx(et, { children: k }, k)) })] }) : v ? t.jsxs("div", { className: "flex h-[81px] flex-col justify-center gap-[10.75px] border-t border-[var(--border-chrome)] px-[11px] font-Geist leading-[1.2]", children: [t.jsx("span", { title: e.name, className: "line-clamp-2 break-words text-sm font-medium text-[var(--color-pure-black)]", children: e.name }), t.jsx("span", { title: g, className: "truncate text-xs text-[var(--editor-meta)]", children: g })] }) : t.jsxs("div", { className: "flex h-[73px] flex-col justify-center gap-2.5 border-t border-[var(--border-chrome)] px-[11px] font-Geist leading-[1.2]", children: [t.jsx("span", { title: e.name, className: "line-clamp-2 break-words text-[13px] font-medium text-[var(--color-pure-black)]", children: e.name }), t.jsx("span", { title: g, className: "truncate text-xs text-[var(--editor-meta)]", children: g })] })] });
}
const Aa = [{ label: "Journal article", item: { id: "sample-article", type: "article-journal", title: "Low-power edge inference for crop disease detection", author: [{ given: "Amara", family: "Okafor" }, { given: "Bo", family: "Chen" }], "container-title": "Journal of Applied Computing", volume: "12", issue: "3", page: "104-118", issued: { "date-parts": [[2024]] } } }, { label: "Conference paper", item: { id: "sample-conference", type: "paper-conference", title: "Federated learning on low-bandwidth networks", author: [{ given: "Kwame", family: "Mensah" }], "container-title": "Proceedings of the International Conference on Communications", page: "881-886", issued: { "date-parts": [[2023]] } } }, { label: "Book", item: { id: "sample-book", type: "book", title: "Methods for field research", author: [{ given: "Lena", family: "Ortiz" }], publisher: "Example Press", edition: "3", issued: { "date-parts": [[2019]] } } }];
async function ci(e) {
  const a = await tr(() => import("./csl.CViJECC5.js").then((l) => l.f), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6])), r = (await a.loadCslStyles()).find((l) => l.id === e);
  if (!r) return null;
  const s = Aa.map((l) => l.item), [i, n] = await Promise.all([a.getBibliographies(s, e), a.getCitations(s.slice(0, 1), e)]), o = Aa.flatMap(({ label: l }, d) => {
    const h = i[d];
    return h.status === "fulfilled" && h.value.trim() ? [{ label: l, text: h.value.trim() }] : [];
  });
  return { name: r.name, inText: n[0]?.status === "fulfilled" ? n[0].value : null, examples: o };
}
const na = (e) => e.toLocaleString("en-US"), Ur = (e) => e ? `Up to ${na(e)} words` : null, zr = (e) => e.charAt(0).toUpperCase() + e.slice(1), tt = (e) => e ? "Required" : null, di = { us: "American English", uk: "British English", either: "American or British English, used consistently" }, ui = { single_anonymised: "Single-anonymised", double_anonymised: "Double-anonymised", open: "Open" }, pi = { author_contributions: "Author contributions", funding: "Funding", competing_interests: "Competing interests", ethics: "Ethics approval", consent: "Consent", data_availability: "Data availability", ai_use: "AI use", acknowledgements: "Acknowledgements" }, mi = { methods: "in the Methods section", acknowledgements: "in the acknowledgements", cover_letter: "in the cover letter", declarations: "in the declarations" }, xi = { required: "Required", optional: "Optional" }, hi = { structured: "Structured", unstructured: "Unstructured" };
function fi({ keywords_min: e, keywords_max: a, keywords_allowed: r }) {
  return r === false ? "Do not include keywords" : e && a ? e === a ? `${e} keywords` : `${e} to ${a} keywords` : a ? `Up to ${a} keywords` : e ? `At least ${e} keywords` : null;
}
function gi(e, a) {
  const r = e.abstract_type && hi[e.abstract_type], s = Ur(a);
  return r && s ? `${r}, ${s.toLowerCase()}` : r ?? s;
}
function bi(e) {
  if (e.highlights_required === false) return null;
  const a = e.highlights_count ? `${e.highlights_count} highlights` : tt(e.highlights_required), r = e.submission_extras?.highlights_max_chars, s = r ? `up to ${r} characters each` : null;
  return a && s ? `${a}, ${s}` : a ?? (s && zr(s));
}
function vi({ ai_disclosure: e }) {
  if (!e?.required) return null;
  const a = e.where && mi[e.where];
  return a ? `Disclose ${a}` : "Disclosure required";
}
function yi({ latex_accepted: e }) {
  return e?.accepted === "no_word_only" ? "Not accepted by this journal" : e?.accepted !== "yes" ? null : e.template_name ? `Accepted (${e.template_name})` : "Accepted";
}
const ji = /(?:single|double|1\.5|one and a half)[ -]spaced|(?:line )?spacing[:= ]+(?:1|1\.5|2|2\.5|3)\b/i;
function wi(e, a) {
  const r = e?.trim().replace(/\.$/, "") ?? "", s = r.match(ji)?.[0];
  return { type: (s ? r.replace(s, "").replace(/\s*[,;]\s*(?=[,;]|$)|^\s*[,;]\s*/g, "").trim() : r) || null, spacing: a ? "Double spaced" : s ? zr(s) : null };
}
function _i(e) {
  const { rules: a } = e, r = e.submission_facts ?? {}, s = r.word_count_scope?.page_limit, { type: i, spacing: n } = wi(a.fonts_and_spacing, r.layout?.double_spacing);
  return [["Type", i], ["Length", Ur(a.word_limit)], ["Pages", s ? `Up to ${na(s)} pages` : null], ["Spacing", n], ["Line numbers", tt(r.layout?.line_numbers)], ["Spelling", r.layout?.spelling && di[r.layout.spelling]], ["Title page", a.title_page]];
}
function Ni(e) {
  const a = e.submission_facts ?? {};
  return [["Abstract", gi(a, e.rules.abstract_word_limit)], ["Headings", a.abstract_headings?.join(", ")], ["Keywords", fi(a)], ["Highlights", bi(a)]];
}
function Si(e = {}) {
  const a = e.peer_review, r = e.submission_extras, s = r?.running_title_max_chars;
  return [["Peer review", a?.model && ui[a.model]], ["Anonymised manuscript", tt(a?.anonymised_manuscript_required)], ["Separate title page", tt(a?.separate_title_page)], ["Declarations", e.declarations?.map((i) => pi[i]).filter(Boolean).join(", ")], ["AI use", vi(e)], ["Cover letter", tt(r?.cover_letter_required)], ["Graphical abstract", r?.graphical_abstract && xi[r.graphical_abstract]], ["Running title", s ? `Up to ${s} characters` : null], ["LaTeX", yi(e)]];
}
const zt = (e) => e.some(([, a]) => !!a);
function ki(e = {}) {
  const a = e.article_type_limits ?? [];
  return [["word_limit", "Words"], ["abstract_word_limit", "Abstract"], ["max_references", "References"], ["max_figures_tables", "Figures, tables"]].filter(([r]) => a.some((s) => s[r]));
}
const $a = (e) => e === void 0 ? null : e ? "incl. refs" : "excl. refs", Ci = m.lazy(() => tr(() => import("./TemplatePreviewPages.B9ek50pl.js"), __vite__mapDeps([7, 3, 2, 4, 5, 6, 8, 9])));
function _e({ label: e, children: a }) {
  return t.jsxs("section", { className: "flex flex-col gap-2 border-t border-[var(--border-chrome)] pt-4 font-Geist leading-[1.8] first:border-t-0 first:pt-0", children: [t.jsx("h3", { className: "text-xs font-medium uppercase text-[var(--editor-muted)]", children: e }), a] });
}
function Ue({ label: e, rows: a, phone: r = false }) {
  const s = a.filter((n) => !!n[1]);
  if (!s.length) return null;
  const i = t.jsx("dl", { className: O("flex flex-col gap-2 text-[13px]", r && "leading-[1.5]"), children: s.map(([n, o]) => t.jsxs("div", { className: "flex gap-2", children: [t.jsx("dt", { className: O("shrink-0 text-[var(--editor-meta)]", r ? "w-[88px]" : "w-[104px]"), children: n }), t.jsx("dd", { className: O("min-w-0", r ? "text-[var(--sidebar-text-primary)]" : "flex-1 break-words font-medium text-[var(--editor-selected)]"), children: o })] }, n)) });
  return e ? t.jsx(_e, { label: e, children: i }) : i;
}
const qe = ({ children: e }) => t.jsx("p", { className: "font-Geist text-[13px] leading-[1.8] text-[var(--editor-meta)]", children: e }), ia = ({ children: e, onRetry: a }) => t.jsxs("p", { role: "alert", className: "font-Geist text-[13px] leading-[1.8] text-[var(--editor-meta)]", children: [e, " ", t.jsx(E, { type: "button", variant: "link", className: "h-auto p-0 text-[13px]", onClick: a, children: "Try again" })] });
function Ti({ styleId: e }) {
  const a = Le({ queryKey: ["templateStyleExamples", e], queryFn: () => ci(e), staleTime: 1 / 0, retry: false }), r = a.data?.name, s = r && r.toLowerCase() !== e.replace(/-/g, " ") ? r : kt(e);
  return t.jsxs(t.Fragment, { children: [t.jsx(Ue, { label: "Style", rows: [["Style", s], ["In text", a.data?.inText]] }), a.isPending && t.jsx(qe, { children: "Formatting examples\u2026" }), a.isError && t.jsx(ia, { onRetry: () => a.refetch(), children: "The examples did not load." }), !!a.data?.examples.length && t.jsx(_e, { label: "Examples", children: a.data.examples.map(({ label: i, text: n }) => t.jsxs("div", { className: "flex flex-col gap-1", children: [t.jsx("h4", { className: "text-[13px] font-medium text-[var(--editor-selected)]", children: i }), t.jsx("p", { className: "rounded-lg bg-[var(--bg-sidebar-hover)] p-3 text-[13px] text-[var(--editor-selected)]", children: n })] }, i)) })] });
}
function Pi({ templateId: e }) {
  const a = Le({ queryKey: ["savedAuthorGuide", e], queryFn: () => Jn(e), staleTime: 6e5, retry: false });
  if (a.isPending) return t.jsx(qe, { children: "Loading the saved author guide\u2026" });
  if (a.isError) return t.jsx(ia, { onRetry: () => a.refetch(), children: "The saved author guide did not load." });
  if (!a.data) return t.jsx(qe, { children: "No saved author guide for this journal." });
  const { excerpts: r, source_url: s, source_host: i, fetched: n } = a.data;
  return t.jsxs(t.Fragment, { children: [r.length > 0 && t.jsx(_e, { label: "From the author guide", children: t.jsx("ul", { className: "flex flex-col gap-2 text-[13px] text-[var(--editor-selected)]", children: r.map((o) => t.jsxs("li", { className: "flex gap-2", children: [t.jsx(it, { size: 16, "aria-hidden": "true", className: "mt-1 shrink-0 text-[var(--status-success)]" }), o] }, o)) }) }), t.jsxs(_e, { label: "Link", children: [t.jsxs("a", { href: s, target: "_blank", rel: "noopener noreferrer", className: "flex items-center gap-2 text-[13px] font-medium text-[var(--accent-primary)] hover:underline", children: [t.jsx(hr, { size: 16, "aria-hidden": "true" }), "Author guidelines on ", i] }), n && t.jsxs(qe, { children: ["Saved ", n] })] })] });
}
function Ei({ template: e }) {
  const a = e.submission_facts ?? {}, r = a.article_type_limits ?? [], s = ki(a);
  return !a.article_types?.length && !r.length ? null : t.jsxs(_e, { label: "Article types", children: [!!a.article_types?.length && t.jsx("p", { className: "text-[13px] font-medium text-[var(--editor-selected)]", children: a.article_types.join(", ") }), r.length > 0 && t.jsxs("table", { className: "w-full text-left text-[13px] leading-[1.5]", children: [t.jsx("thead", { className: "text-[var(--editor-meta)]", children: t.jsxs("tr", { children: [t.jsx("th", { scope: "col", className: "pb-2 pr-2 font-normal", children: "Type" }), s.map(([i, n]) => t.jsx("th", { scope: "col", className: "pb-2 pr-2 font-normal", children: n }, i))] }) }), t.jsx("tbody", { className: "font-medium text-[var(--editor-selected)]", children: r.map((i) => t.jsxs("tr", { className: "border-t border-[var(--border-chrome)] align-top", children: [t.jsx("th", { scope: "row", className: "py-2 pr-2 font-medium text-[var(--editor-meta)]", children: i.type }), s.map(([n]) => t.jsxs("td", { className: "whitespace-nowrap py-2 pr-2 last:pr-0", children: [i[n] ? na(i[n]) : "\u2013", n === "word_limit" && i.word_limit && $a(i.references_counted) && t.jsx("span", { className: "block text-[11px] font-normal text-[var(--editor-meta)]", children: $a(i.references_counted) })] }, n))] }, i.type)) })] })] });
}
function Ai(e) {
  return e.kind === "uploaded" ? "outline" : e.kind === "journal" && e.file_level !== "checked" ? "sample" : "page";
}
function $i({ template: e, phone: a = false }) {
  const r = Gr(e), s = qn(e.id, r), i = $t(e), n = Ai(e), o = ie.isAxiosError(s.error) && s.error.response?.status === 404, l = s.isError && !o && t.jsx(ia, { onRetry: () => s.refetch(), children: "The full preview did not load." }), d = { sample: `Sample layout \u2014 not an exact preview of ${e.name}.`, outline: `An outline of the headings in ${e.name}, not its page.`, page: null }[n], h = i ? t.jsxs("div", { className: d ? "flex size-full flex-col gap-4 overflow-auto bg-[var(--bg-sidebar-hover)] p-7" : "flex size-full flex-col items-center gap-4 overflow-auto bg-[var(--bg-sidebar-hover)] p-7", children: [l, d && t.jsx("p", { className: "shrink-0 font-Geist text-sm text-[var(--sidebar-text-nav)]", children: d }), t.jsx("img", { src: i, alt: { sample: "Sample manuscript layout", outline: `Outline of the headings in ${e.name}`, page: `First page of ${e.name}` }[n], className: a ? "h-auto w-[335px] max-w-full shrink-0 self-center" : d ? "h-fit max-w-full shrink-0 self-center shadow-[0_10px_20px_rgba(5,13,29,0.1)]" : "h-fit max-w-full shrink-0 shadow-[0_10px_20px_rgba(5,13,29,0.1)]" })] }) : t.jsxs("div", { role: l ? void 0 : "status", className: "flex size-full flex-col items-center justify-center gap-2 bg-[var(--bg-sidebar-hover)] p-6 text-center font-Geist text-sm text-[var(--sidebar-text-nav)]", children: [t.jsx("p", { children: "The preview isn't available right now. You can still use this template." }), l] }), x = t.jsxs("div", { role: "status", className: "flex size-full flex-col items-center justify-center gap-2 bg-[var(--bg-sidebar-hover)] p-6 text-center font-Geist text-sm text-[var(--sidebar-text-nav)]", children: [t.jsx(fr, { className: "size-5 animate-spin", "aria-hidden": "true" }), "Preparing the preview\u2026", t.jsx("span", { className: "text-xs text-[var(--editor-meta)]", children: "The first time can take a few seconds." })] });
  return !r || s.isError ? h : s.isPending ? x : t.jsx(m.Suspense, { fallback: x, children: t.jsx(Ci, { file: s.data, name: e.name, phone: a, fallback: h }) });
}
function Mi({ template: e, onUse: a, onClose: r, onBack: s = r, overlayClassName: i, composer: n = false, targetsOpenDocument: o = false }) {
  const l = ea(640), [d, h] = m.useState(false), [x, _] = m.useState(false), { rules: f } = e, v = e.submission_facts, w = Er(e), N = Fr(e), g = Ne(e), k = n ? sa(e, g, o) : ra(g), y = w ? [e.publisher, e.subject].filter(Boolean).join(" \xB7 ") : e.publisher || k, u = _i(e), C = Ni(e), p = Si(v), L = [{ id: "overview", label: "Overview" }, ...f.sections.length || zt(u) || zt(C) || zt(p) || v?.article_types?.length || v?.article_type_limits?.length ? [{ id: "format", label: "Format" }] : [], ...f.citation_style ? [{ id: "citations", label: "Citations" }] : [], ...e.guide_saved ? [{ id: "guidelines", label: "Guidelines" }] : []], [U, M] = m.useState("overview"), P = Gr(e) ? `${Ie}/api/templates/${encodeURIComponent(e.id)}/preview.pdf` : $t(e), j = [["Layout", N?.label ?? f.fonts_and_spacing], ["Citations", f.citation_style ? kt(f.citation_style) : null], ["You get", g.map((T) => {
    const $ = n ? Tt(e, T, o) : xe(T);
    return T === "latex" && $ === "LaTeX" ? "LaTeX source and PDF" : $;
  }).join(" \xB7 ")]];
  return t.jsx(rt, { open: true, onOpenChange: (T) => !T && r(), children: t.jsxs(st, { phoneLayout: "center", showCloseButton: false, overlayClassName: i, className: O("flex h-[min(917px,calc(100dvh-32px))] w-[calc(100%-32px)] max-w-[1150px] flex-col gap-0 overflow-hidden rounded-2xl border-0 p-0 sm:rounded-2xl", lt), children: [l && t.jsxs("header", { className: "flex h-12 shrink-0 items-center justify-between border-b border-[var(--border-chrome)] px-4", children: [t.jsxs(E, { variant: "ghost", onClick: s, className: "gap-2 px-0", children: [t.jsx(ba, { size: 16 }), "Templates"] }), P && t.jsx("a", { href: P, target: "_blank", rel: "noopener noreferrer", "aria-label": "Open full preview in a new tab", children: t.jsx(hr, { size: 20 }) })] }), !l && t.jsxs("header", { className: "flex h-[62px] shrink-0 items-center justify-between border-b border-[var(--border-chrome)] px-6", children: [t.jsxs(E, { type: "button", variant: "ghost", onClick: s, className: "h-8 gap-2 px-0 font-Geist text-[13px] font-medium leading-[1.5] text-[var(--color-pure-black)] hover:bg-transparent", children: [t.jsx(ba, { size: 16, "aria-hidden": "true" }), "All templates"] }), t.jsx(E, { type: "button", variant: "ghost", "aria-label": "Close preview", onClick: r, className: "-mr-0.5 size-8 p-0 [@media(pointer:coarse)]:size-10", children: t.jsx(Et, { size: 20, "aria-hidden": "true" }) })] }), t.jsxs("div", { onScroll: (T) => {
    l && !x && T.currentTarget.scrollTop > 80 && h(true);
  }, className: "flex min-h-0 flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden", children: [t.jsxs("div", { className: l ? `relative shrink-0 ${x ? "h-[calc(100dvh-120px)]" : "h-[54dvh] min-h-[260px]"}` : "h-[60vh] shrink-0 lg:h-auto lg:min-w-0 lg:flex-1", children: [t.jsx($i, { template: e, phone: l }), l && P && t.jsxs(E, { variant: "outline", onClick: () => _(!x), className: "absolute bottom-3 right-4 h-8 gap-2 rounded-full", children: [t.jsx(xr, { size: 20 }), x ? "Back to details" : "View full page"] })] }), l && !d && !x && t.jsxs("section", { className: "flex flex-col gap-[25px] rounded-t-2xl border border-[var(--sidebar-border)] bg-[var(--bg-primary)] px-4 py-3.5 font-Geist shadow-[0_-4px_10px_rgba(5,13,29,0.05)]", children: [t.jsx(Me, { className: "text-base font-semibold leading-6 text-[var(--color-pure-black)]", children: e.name }), t.jsx(Fe, { className: "sr-only", children: y }), t.jsx(Ue, { rows: j, phone: true }), N?.note && t.jsx(qe, { children: N.note }), t.jsx("button", { type: "button", onClick: () => h(true), className: "self-start text-[13px] font-medium text-[var(--accent-primary)]", children: "View details" })] }), l && x && t.jsxs(t.Fragment, { children: [t.jsx(Me, { className: "sr-only", children: e.name }), t.jsx(Fe, { className: "sr-only", children: y })] }), t.jsxs("aside", { className: "contents border-[var(--border-chrome)] bg-[var(--bg-primary)] lg:flex lg:w-[395px] lg:shrink-0 lg:flex-col lg:border-l", children: [(!l || d && !x) && t.jsxs("div", { className: "max-sm:rounded-t-2xl max-sm:border max-sm:border-[var(--sidebar-border)] max-sm:bg-[var(--bg-primary)] flex flex-col gap-[27px] px-4 pb-6 pt-6 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pt-9", children: [t.jsxs("div", { className: "flex flex-col gap-[5px]", children: [t.jsxs("div", { className: "flex flex-wrap gap-2 [&>:first-child]:font-medium", children: [t.jsx(et, { children: $r(e) ?? (w ? "Journal" : Nt(e.category)) }), g.map((T) => t.jsx(et, { children: n ? Tt(e, T, o) : xe(T) }, T)), e.open_access && t.jsx(et, { children: "Open access" })] }), t.jsxs("div", { className: "flex flex-col gap-[11px] font-Geist leading-[1.5]", children: [t.jsx(Me, { className: "text-xl font-semibold leading-[1.5] text-[var(--color-pure-black)]", children: e.name }), t.jsx(Fe, { className: "text-sm leading-[1.5] text-[var(--sidebar-text-nav)]", children: y })] })] }), t.jsxs(dn, { value: U, onValueChange: M, className: "min-w-0", children: [t.jsx(un, { className: "flex h-auto w-full justify-start gap-4 max-sm:overflow-x-auto max-sm:whitespace-nowrap rounded-none border-b border-[var(--border-chrome)] bg-transparent p-0 pb-px", children: L.map(({ id: T, label: $ }) => t.jsx(pn, { value: T, className: "h-[29px] rounded-none border-b border-transparent px-0 [@media(pointer:coarse)]:h-10 pb-[7px] pt-0 font-Geist text-sm font-medium leading-[1.5] tracking-[-0.14px] text-[var(--sidebar-text-secondary)] data-[state=active]:border-[var(--color-pure-black)] data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-[var(--color-pure-black)] data-[state=active]:shadow-none", children: $ }, T)) }), t.jsxs(xt, { value: "overview", className: "mt-6 flex flex-col gap-4 data-[state=inactive]:hidden", children: [(!w || l) && e.description && t.jsx(_e, { label: "About", children: t.jsx("p", { className: "text-sm text-[var(--editor-selected)]", children: e.description }) }), t.jsx(Ue, { label: w ? "Journal" : "Template", rows: w ? [["Publisher", e.publisher], ["ISSN", e.issn], ...l ? [["Review", p.find(([T]) => T === "Peer review")?.[1]]] : [], ["Access", e.open_access ? "Open access" : null], N ? ["Layout", N.label] : ["Files", Ca(e)]] : [["Publisher", e.publisher], N ? ["Layout", N.label] : ["Files", Ca(e)], ["Formats", k]] }), w && N?.note && t.jsx(qe, { children: N.note }), w && e.subject && t.jsx(_e, { label: "Topics", children: t.jsx("ul", { className: "flex flex-wrap gap-2", children: t.jsx("li", { className: "flex h-6 items-center rounded border border-[var(--sidebar-border)] bg-[var(--bg-sidebar-hover)] px-2 text-xs font-medium leading-[1.2] text-[var(--editor-body)]", children: e.subject }) }) })] }), t.jsxs(xt, { value: "format", className: "mt-6 flex flex-col gap-4 data-[state=inactive]:hidden", children: [t.jsx(Ue, { label: "Page", rows: u }), t.jsx(Ue, { label: "Abstract and keywords", rows: C }), f.sections.length > 0 && t.jsx(_e, { label: "Sections in order", children: t.jsx("ol", { className: "list-inside list-decimal text-[13px] leading-[25px] text-[var(--editor-selected)]", children: f.sections.map((T) => t.jsx("li", { children: T }, T)) }) }), t.jsx(Ei, { template: e }), t.jsx(Ue, { label: "Submission", rows: p })] }), f.citation_style && t.jsx(xt, { value: "citations", className: "mt-6 flex flex-col gap-4 data-[state=inactive]:hidden", children: t.jsx(Ti, { styleId: f.citation_style }) }), e.guide_saved && t.jsx(xt, { value: "guidelines", className: "mt-6 flex flex-col gap-4 data-[state=inactive]:hidden", children: t.jsx(Pi, { templateId: e.id }) })] })] }), t.jsx("div", { className: "sticky bottom-0 shrink-0 border-t border-[var(--border-chrome)] bg-[var(--bg-primary)] px-4 py-3", children: t.jsx(E, { type: "button", onClick: () => a(e), className: "h-[42px] w-full rounded-lg border border-[var(--sidebar-collapse-border)] font-Geist text-sm font-medium tracking-[-0.14px] shadow-[var(--tour-button-shadow)]", children: "Use this template" }) })] })] })] }) });
}
function me({ children: e, loading: a, onRetry: r }) {
  return t.jsxs("div", { role: r ? "alert" : a ? "status" : void 0, className: "py-6 font-Geist text-sm text-[var(--sidebar-text-nav)]", children: [e, r && t.jsx(E, { type: "button", variant: "link", className: "h-auto px-2 py-0", onClick: r, children: "Try again" })] });
}
const Ma = ({ onRetry: e }) => t.jsx(me, { onRetry: e, children: "Journal search is unavailable right now. Other templates still work." }), Fi = (e) => /\.docx$/i.test(e);
function Ri({ filename: e, className: a }) {
  const r = Fi(e);
  return t.jsx("svg", { viewBox: "0 0 36 36", role: "img", "aria-label": r ? "Word document" : "LaTeX source", "data-file-kind": r ? "word" : "latex", className: a, children: r ? t.jsxs(t.Fragment, { children: [t.jsx("rect", { x: "10", y: "4", width: "24", height: "28", rx: "3", fill: "#2b7cd3" }), t.jsx("rect", { x: "10", y: "13", width: "24", height: "6", fill: "#185abd" }), t.jsx("rect", { x: "10", y: "19", width: "24", height: "6", fill: "#103f91" }), t.jsx("rect", { x: "2", y: "9", width: "20", height: "18", rx: "3", fill: "#185abd" }), t.jsx("text", { x: "12", y: "23", textAnchor: "middle", fontSize: "13", fontWeight: "700", fill: "#fff", fontFamily: "Arial, sans-serif", children: "W" })] }) : t.jsxs(t.Fragment, { children: [t.jsx("rect", { x: "4", y: "3", width: "28", height: "30", rx: "4", fill: "#0d6b5f" }), t.jsx("text", { x: "18", y: "22", textAnchor: "middle", fontSize: "12", fontWeight: "700", fill: "#fff", fontFamily: "Georgia, serif", children: "TeX" })] }) });
}
const Bt = "none", Xe = (e) => (e ?? "").toString(), Fa = (e) => {
  const a = Number(e.replace(/,/g, ""));
  return e.trim() && Number.isFinite(a) && a > 0 ? Math.round(a) : null;
}, Ra = (e) => `${e.toLocaleString("en-US")} words`;
function Li(e) {
  const a = e.word_limit ? `Main text ${Ra(e.word_limit)}` : "No main text limit found", r = e.abstract_word_limit ? `abstract ${Ra(e.abstract_word_limit)}` : "no abstract limit found";
  return `${a}, ${r}`;
}
function Ii({ found: e, edited: a, added: r }) {
  return e || r ? t.jsxs("span", { className: "flex shrink-0 items-center gap-1 text-[#03884C]", children: [t.jsx(it, { size: 16, "aria-hidden": "true" }), e ? "Found" : a ? "Edited" : "Added"] }) : t.jsxs("span", { className: "flex shrink-0 items-center gap-1 text-[var(--status-pending)]", children: [t.jsx(Ks, { size: 16, "aria-hidden": "true" }), "Add one"] });
}
function Di({ open: e, upload: a, onCancel: r, onSaved: s, onUpgradeRequired: i }) {
  const { analysis: n } = a, o = Hn(), [l, d] = m.useState(() => a.filename.replace(/\.[^.]+$/, "")), [h, x] = m.useState("journal_article"), _ = a.shareable_teams, [f, v] = m.useState(false), [w, N] = m.useState(_.length === 1 ? _[0].id : ""), [g, k] = m.useState(() => ({ sections: n.sections.value.join(`
`), word_limit: Xe(n.word_limit.value), abstract_word_limit: Xe(n.abstract_word_limit.value), citation_style: Xe(n.citation_style.value), fonts_and_spacing: Xe(n.fonts_and_spacing.value), title_page: Xe(n.title_page.value) })), [y, u] = m.useState(/* @__PURE__ */ new Set()), C = (j) => (T) => k(($) => ({ ...$, [j]: T })), p = { sections: g.sections.split(`
`).map((j) => j.trim()).filter(Boolean), word_limit: Fa(g.word_limit), abstract_word_limit: Fa(g.abstract_word_limit), citation_style: g.citation_style.trim() || null, fonts_and_spacing: g.fonts_and_spacing.trim() || null, title_page: g.title_page.trim() || null }, L = [...Ns];
  g.citation_style && !L.some(({ id: j }) => j === g.citation_style) && L.push({ id: g.citation_style, name: kt(g.citation_style) });
  const U = [{ label: "Sections", found: n.sections.found, added: p.sections.length > 0, changed: p.sections.join(`
`) !== n.sections.value.map((j) => j.trim()).filter(Boolean).join(`
`), shown: p.sections.join(", "), editor: t.jsx(Kt, { "aria-label": "Sections", placeholder: `One section per line
Abstract
Introduction`, rows: 4, value: g.sections, onChange: (j) => C("sections")(j.target.value) }) }, { label: "Word limit", found: n.word_limit.found || n.abstract_word_limit.found, added: p.word_limit !== null || p.abstract_word_limit !== null, changed: p.word_limit !== n.word_limit.value || p.abstract_word_limit !== n.abstract_word_limit.value, shown: Li(p), editor: t.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [t.jsxs("div", { className: "flex flex-col gap-1", children: [t.jsx("label", { htmlFor: "template-word-limit", className: "text-xs", children: "Main text words" }), t.jsx(le, { id: "template-word-limit", inputMode: "numeric", placeholder: "No limit", value: g.word_limit, onChange: (j) => C("word_limit")(j.target.value) })] }), t.jsxs("div", { className: "flex flex-col gap-1", children: [t.jsx("label", { htmlFor: "template-abstract-limit", className: "text-xs", children: "Abstract words" }), t.jsx(le, { id: "template-abstract-limit", inputMode: "numeric", placeholder: "No limit", value: g.abstract_word_limit, onChange: (j) => C("abstract_word_limit")(j.target.value) })] })] }) }, { label: "Citation style", found: n.citation_style.found, added: p.citation_style !== null, changed: p.citation_style !== (n.citation_style.value?.trim() || null), shown: g.citation_style && kt(g.citation_style), editor: t.jsxs(yt, { value: g.citation_style || Bt, onValueChange: (j) => C("citation_style")(j === Bt ? "" : j), children: [t.jsx(jt, { "aria-label": "Citation style", children: t.jsx(wt, {}) }), t.jsxs(_t, { children: [t.jsx(Be, { value: Bt, children: "No style" }), L.map(({ id: j, name: T }) => t.jsx(Be, { value: j, children: T }, j))] })] }) }, { label: "Fonts and spacing", found: n.fonts_and_spacing.found, added: p.fonts_and_spacing !== null, changed: p.fonts_and_spacing !== (n.fonts_and_spacing.value?.trim() || null), shown: g.fonts_and_spacing, editor: t.jsx(le, { "aria-label": "Fonts and spacing", placeholder: "Times New Roman 12, double spaced", value: g.fonts_and_spacing, onChange: (j) => C("fonts_and_spacing")(j.target.value) }) }, { label: "Title page", found: n.title_page.found, added: p.title_page !== null, changed: p.title_page !== (n.title_page.value?.trim() || null), shown: g.title_page, editor: t.jsx(le, { "aria-label": "Title page", placeholder: "Title, authors, affiliations", value: g.title_page, onChange: (j) => C("title_page")(j.target.value) }) }], M = () => o.mutate({ upload_id: a.upload_id, name: l.trim(), category: h, rules: p, ...f && w ? { team_id: w } : {} }, { onSuccess: s, onError: (j) => {
    Rr(j) ? (r(), i()) : J.error(Mt(j, "The template was not saved. Try again."));
  } }), P = Mr(a.preview_url);
  return t.jsx(rt, { open: e, onOpenChange: (j) => !j && r(), children: t.jsxs(st, { phoneLayout: "center", className: O("flex h-[624px] max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[914px] flex-col gap-4 overflow-hidden rounded-2xl p-4 sm:rounded-2xl sm:p-6", lt), children: [t.jsx(Me, { className: "shrink-0 pr-6 font-Geist text-base font-semibold", children: "Check your template" }), t.jsxs("div", { role: "region", "aria-label": "Template details", tabIndex: 0, className: "grid min-h-0 flex-1 grid-cols-1 items-start gap-6 overflow-y-auto md:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:grid-cols-[346px_minmax(0,1fr)] lg:gap-7", children: [t.jsx("div", { className: "flex flex-col items-center justify-center gap-3 rounded-xl bg-[var(--bg-sidebar-hover)] p-4 md:sticky md:top-0 md:h-[460px] lg:px-[35px] lg:py-[34.5px]", children: P && t.jsxs(t.Fragment, { children: [t.jsx("img", { src: P, alt: `Outline of the headings in ${a.filename}`, className: "h-[160px] max-w-full object-contain shadow md:h-[367px] md:w-[260px]" }), t.jsx("p", { className: "font-Geist text-xs text-[var(--editor-meta)]", children: "An outline of the headings we found, not the file's page." })] }) }), t.jsxs("div", { className: "flex min-w-0 flex-col gap-4", children: [t.jsxs(Fe, { className: "font-Geist text-[13.5px] leading-[1.8] text-[var(--editor-body)] [overflow-wrap:anywhere]", children: ["Here is what we found in", " ", t.jsx("strong", { className: "text-[var(--sidebar-text-primary)]", children: a.filename }), ". Fix anything that looks wrong before you save it."] }), t.jsx("dl", { className: "divide-y-[0.5px] divide-[var(--sidebar-border)] rounded-xl border-[0.5px] border-[var(--sidebar-border)] font-Geist text-[13.5px] leading-6 text-[var(--sidebar-text-primary)]", children: U.map((j) => {
    const T = j.found && j.changed;
    return t.jsxs("div", { className: "grid min-h-10 grid-cols-[1fr_auto] items-center gap-x-2 gap-y-2 px-4 py-[7.5px] sm:grid-cols-[133px_minmax(0,1fr)_auto]", children: [t.jsx("dt", { className: "text-[var(--editor-b400)]", children: j.label }), t.jsx("dd", { className: "order-last col-span-2 min-w-0 sm:order-none sm:col-span-1", children: j.found && !y.has(j.label) ? t.jsxs("div", { className: "flex items-start justify-between gap-2", children: [t.jsx("span", { className: "min-w-0 [overflow-wrap:anywhere]", children: j.shown }), t.jsx(E, { type: "button", variant: "ghost", "aria-label": `Edit ${j.label}`, title: "Edit", onClick: () => u(($) => new Set($).add(j.label)), className: "p-0 flex size-11 shrink-0 items-center justify-center rounded-md text-[var(--sidebar-text-nav)] hover:bg-[var(--bg-sidebar-hover)] hover:text-[var(--sidebar-text-primary)] sm:size-6", children: t.jsx(Ws, { size: 14, "aria-hidden": "true" }) })] }) : j.editor }), t.jsx(Ii, { found: j.found && !T, edited: T, added: j.added })] }, j.label);
  }) }), t.jsxs("div", { className: "flex flex-col gap-2", children: [t.jsx("label", { htmlFor: "template-name", className: "font-Geist text-xs font-medium", children: "Template name" }), t.jsx(le, { id: "template-name", className: "h-11 rounded-lg border-[var(--citation-pill-border)] sm:h-[37px]", value: l, onChange: (j) => d(j.target.value) })] }), t.jsxs("div", { className: "flex flex-col gap-2", children: [t.jsx("span", { id: "template-category", className: "font-Geist text-xs font-medium", children: "Category" }), t.jsxs(yt, { value: h, onValueChange: (j) => x(j), children: [t.jsx(jt, { "aria-labelledby": "template-category", className: "h-11 sm:h-9", children: t.jsx(wt, {}) }), t.jsx(_t, { children: At.map(({ id: j, label: T }) => t.jsx(Be, { value: j, children: T }, j)) })] })] })] })] }), t.jsxs("div", { className: "flex shrink-0 flex-wrap items-center justify-between gap-3 md:ml-[calc(41.18%+10px)] lg:ml-[374px]", children: [_.length > 0 && t.jsxs("div", { className: "flex min-w-0 max-w-full flex-wrap items-center gap-x-3 gap-y-2", children: [t.jsxs("label", { className: "flex min-h-11 min-w-0 items-center gap-2 font-Geist text-xs sm:min-h-9", children: [t.jsx(er, { checked: f, onCheckedChange: (j) => v(j === true) }), t.jsx("span", { className: "min-w-0 [overflow-wrap:anywhere]", children: _.length === 1 ? `Share with ${_[0].name}` : "Share with a team" })] }), f && _.length > 1 && t.jsxs(yt, { value: w, onValueChange: N, children: [t.jsx(jt, { "aria-label": "Team to share with", className: "h-11 w-[200px] max-w-full sm:h-9", children: t.jsx(wt, { placeholder: "Choose a team" }) }), t.jsx(_t, { children: _.map((j) => t.jsx(Be, { value: j.id, children: j.name }, j.id)) })] })] }), t.jsxs("div", { className: "ml-auto flex gap-2", children: [t.jsx(E, { type: "button", variant: "outline", onClick: r, className: "h-11 w-[77px] rounded-lg border-[var(--border-chrome)] font-Geist text-[var(--color-pure-black)] sm:h-[37px]", children: "Cancel" }), t.jsx(E, { type: "button", className: "h-11 w-[125px] rounded-lg border border-[var(--sidebar-collapse-border)] font-Geist text-[var(--color-white)] sm:h-[37px]", disabled: !l.trim() || o.isPending || f && !w, onClick: M, children: "Save template" })] })] })] }) });
}
const Gi = "_indeterminate_17okw_1", Oi = { indeterminate: Gi }, La = "PDF guides go under Add a journal. Here, upload a LaTeX .tex or .zip file.";
function St(e) {
  Fn(e).catch((a) => {
    J.error(Mt(a, "The pending template could not be removed."), { action: { label: "Retry", onClick: () => St(e) } });
  });
}
function Ui({ open: e, onOpenChange: a, onSaved: r, onUpgradeRequired: s, onAddJournal: i }) {
  const [n, o] = m.useState(false), l = m.useRef(null), [d, h] = m.useState(null), [x, _] = m.useState(null), [f, v] = m.useState(null), w = Vn(), N = m.useRef(0), g = m.useRef(null);
  m.useEffect(() => (e || (h(null), v(null)), () => {
    N.current += 1, g.current && St(g.current.upload_id), g.current = null;
  }), [e]);
  const k = () => {
    N.current += 1, g.current && St(g.current.upload_id), g.current = null, o(false), h(null), v(null), _(null), w.reset(), a(false);
  }, y = (u) => {
    if (!u) return;
    if (!/\.(tex|zip)$/i.test(u.name)) {
      _(i && /\.pdf$/i.test(u.name) ? La : "Upload a LaTeX .tex or .zip file.");
      return;
    }
    _(null), v(u);
    const C = ++N.current;
    w.mutateAsync(u).then((p) => {
      if (N.current !== C) {
        St(p.upload_id);
        return;
      }
      g.current = p, h(p);
    }, (p) => {
      if (N.current === C) {
        if (Rr(p)) {
          k(), s();
          return;
        }
        _(Mt(p, "We could not read that file. Upload a LaTeX .tex or .zip."));
      }
    });
  };
  return t.jsxs(t.Fragment, { children: [t.jsx(rt, { open: e && !d, onOpenChange: (u) => u ? a(true) : k(), children: t.jsxs(st, { phoneLayout: "center", showCloseButton: false, className: O("max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[680px] gap-6 overflow-y-auto rounded-2xl border-0 p-4 py-6 sm:rounded-2xl", w.isPending && "sm:h-[311px] sm:content-between", lt), children: [t.jsx(Me, { className: "font-Geist text-base font-semibold", children: w.isPending ? "Upload" : "Upload your own template" }), t.jsx(Fe, { className: w.isPending ? "sr-only" : "font-Geist text-sm text-[var(--sidebar-text-nav)]", children: "Add a LaTeX (.tex or .zip) file. AnswerThis reads its headings, styles and citation format." }), t.jsx("input", { ref: l, type: "file", hidden: true, "aria-label": "Template file", accept: ".tex,.zip", onChange: (u) => {
    y(u.target.files?.[0]), u.target.value = "";
  } }), w.isPending ? t.jsxs("div", { className: "flex min-w-0 flex-col gap-4", children: [f && t.jsxs("div", { className: "flex min-h-[88px] items-center gap-3 rounded-xl border border-[var(--sidebar-border)] p-4", children: [t.jsx(Ri, { filename: f.name, className: "size-10 shrink-0" }), t.jsxs("div", { className: "min-w-0 font-Geist", children: [t.jsx("p", { className: "break-words text-sm font-semibold text-[var(--color-pure-black)] [overflow-wrap:anywhere]", children: f.name }), t.jsx("p", { className: "mt-2 text-xs text-[var(--text-inactive-tab)]", children: jr(f.size) })] })] }), t.jsx("div", { role: "progressbar", "aria-label": "Reading template", className: "h-1.5 overflow-hidden rounded-full bg-[var(--sidebar-border)]", children: t.jsx("div", { className: `${Oi.indeterminate} h-full rounded-full bg-[var(--accent-primary)]` }) }), t.jsx("p", { role: "status", className: "font-Geist text-[13px] text-[var(--text-inactive-tab)]", children: "Reading the headings, styles and citation format\u2026" })] }) : t.jsxs("div", { className: "flex flex-col gap-3", children: [x && t.jsx("p", { role: "alert", className: "font-Geist text-sm text-[var(--status-error)]", children: x }), x === La && i && t.jsx(E, { type: "button", variant: "outline", onClick: () => {
    k(), i();
  }, className: "h-11 w-fit rounded-lg border-[var(--border-chrome)] font-Geist text-[13px] font-medium text-[var(--color-pure-black)] sm:h-[37px]", children: "Add a journal" }), t.jsx("button", { type: "button", onClick: () => l.current?.click(), onDragOver: (u) => {
    u.preventDefault(), o(true);
  }, onDragLeave: () => o(false), onDrop: (u) => {
    u.preventDefault(), o(false), y(u.dataTransfer.files[0]);
  }, className: "rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]", children: t.jsx(yr, { title: "Drop your template here", caption: "LaTeX (.tex or .zip)", chooseLabel: "Choose a file", disabled: false, dragOver: n, className: "gap-2 px-4 py-8" }) })] }), t.jsx("div", { className: "flex justify-start", children: t.jsx(E, { type: "button", variant: "outline", onClick: k, className: "h-11 w-[77px] rounded-lg border-[var(--border-chrome)] font-Geist text-[var(--color-pure-black)] sm:h-[37px]", children: "Cancel" }) })] }) }), d && t.jsx(Di, { open: e, upload: d, onCancel: k, onUpgradeRequired: s, onSaved: (u) => {
    g.current = null, k(), r?.(u);
  } })] });
}
function zi({ templates: e, card: a, onUpload: r, narrow: s = false }) {
  return t.jsxs("section", { "aria-label": "Your templates", className: "mt-7", children: [t.jsxs("div", { className: s ? "grid grid-cols-2 gap-x-3 gap-y-4" : "grid grid-cols-1 gap-x-3 gap-y-6 min-[420px]:grid-cols-2 lg:grid-cols-4", children: [e.map(a), t.jsxs("button", { type: "button", onClick: r, className: "flex h-full min-h-[194px] w-full min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--citation-pill-border)] bg-[var(--citation-pill-bg)] px-4 py-6 text-center font-Geist hover:border-[var(--accent-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]", children: [t.jsx("span", { className: "mb-1 flex size-11 items-center justify-center rounded-lg bg-[var(--sidebar-btn-bg)] text-[var(--accent-primary)]", children: t.jsx(mr, { size: 20, "aria-hidden": "true" }) }), t.jsx("span", { className: "text-sm font-medium text-[var(--accent-primary)]", children: "Upload your own template" }), t.jsx("span", { className: "text-xs leading-[22px] text-[var(--editor-meta)]", children: "A LaTeX .tex or .zip file, like the one from a journal's author guidelines" })] })] }), t.jsxs("p", { className: "mt-6 font-Geist text-[13px] leading-[18px] text-[var(--sidebar-text-secondary)]", children: [e.length === 0 && "You have no templates yet. ", "Upload a journal's LaTeX template and AnswerThis will write into it, keeping its headings, styles and citation format."] })] });
}
const gt = 8, qt = { journal_article: { label: "Journal", icon: gr }, conference_poster: { label: "Posters", icon: ur }, presentation: { label: "Presentations", icon: dr }, thesis: { label: "Theses", icon: cr }, grant_proposal: { label: "Proposals", icon: Ys }, report: { label: "Reports", icon: lr } }, Ia = { publisher: "", publisher_q: "", subject: "", open_access: "" }, Da = { true: { label: "Open access", hint: "Free to read; may charge authors a fee" }, false: { label: "Subscription", hint: "Readers or libraries pay" } };
function bt({ icon: e, label: a, count: r, active: s, onClick: i }) {
  return t.jsxs("button", { type: "button", "aria-current": s ? "page" : void 0, onClick: i, className: O("flex h-[37px] shrink-0 items-center gap-2 rounded-lg px-3 font-Geist text-sm tracking-[-0.14px] text-[var(--sidebar-text-nav)] hover:bg-[var(--bg-sidebar-hover)] md:w-full", s && "bg-[var(--citation-pill-bg)] font-medium text-[var(--accent-primary)] hover:bg-[var(--citation-pill-bg)]"), children: [t.jsx(e, { size: 16, "aria-hidden": "true", className: "shrink-0" }), t.jsx("span", { className: "whitespace-nowrap", children: a }), typeof r == "number" && t.jsx("span", { className: "ml-auto pl-2 text-xs tabular-nums text-[var(--editor-meta)]", children: r.toLocaleString("en-US") })] });
}
function Bi({ title: e, onAdd: a, className: r }) {
  return t.jsxs("div", { className: O("flex flex-col gap-2 rounded-xl border border-dashed border-[var(--border-chrome)] p-[13px] font-Geist", r), children: [t.jsx("p", { className: "text-sm font-semibold text-[var(--color-pure-black)]", children: e }), t.jsx("p", { className: "text-[13px] leading-[1.7] text-[var(--editor-meta)]", children: "Add its author guidelines as a PDF, link or text, and AnswerThis follows them." }), t.jsx(E, { type: "button", variant: "link", onClick: a, className: "h-auto w-fit p-0 font-Geist text-[13px] font-medium text-[var(--accent-primary)]", children: "Add a journal" })] });
}
function Je({ title: e, detail: a }) {
  return t.jsxs("h3", { "aria-live": "polite", className: "flex min-h-6 flex-wrap items-baseline gap-x-3 font-Geist", children: [t.jsx("span", { className: "text-base font-semibold tracking-[-0.16px] text-[var(--color-pure-black)]", children: e }), a && t.jsx("span", { className: "min-w-0 max-w-full text-[13px] font-normal text-[var(--editor-meta)] [overflow-wrap:anywhere]", children: a })] });
}
function Wo({ open: e, onOpenChange: a, onSelect: r, allowProvidedGuidelines: s = false, allowedFormats: i, chooseFormat: n = false, composer: o = false, targetsOpenDocument: l = false, initialCategory: d, initialQuery: h = "", initialGuidelines: x = false, renderDesktop: _ }) {
  const { can: f, openUpgradePopup: v } = ar(), w = ea(640), [N, g] = m.useState(false), [k, y] = m.useState(false), [u, C] = m.useState(d ?? "popular"), [p, L] = m.useState({ q: h, page: 1, scope: "all", category: d ?? "all", formats: (i ?? Re).join(","), ...Ia }), [U, M] = m.useState(null), [P, j] = m.useState(null), [T, $] = m.useState(null), [I, K] = m.useState(x), [Q, b] = m.useState("url"), [A, V] = m.useState(h), [se, Y] = m.useState(false), Z = o && !w && I, D = u !== "recent" && u !== "mine", q = p.q.trim(), ae = !!(p.publisher || p.subject || p.open_access), W = !!q || ae || p.category !== "all", { data: H, isPending: De, isError: fe, refetch: ce, search: z } = Un(e, D && (w || !_) ? { ...p, q, formats: (i ?? Re).join(",") } : void 0, gt), ge = zn("journal_article", e), ne = m.useMemo(() => Yt(H?.templates ?? [], i), [H, i]), Se = m.useMemo(() => new Map([...ne, ...Yt(H?.recent_templates ?? [], i)].map((c) => [c.id, c])), [ne, H, i]), ue = (H?.popular ?? []).map((c) => Se.get(c)).filter((c) => !!c), de = (H?.recent ?? []).filter((c, R, $e) => Se.has(c.template_id) && (!i || i.includes(c.format)) && $e.findIndex((bs) => bs.template_id === c.template_id) === R).map((c) => ({ use: c, template: Se.get(c.template_id) })), pe = ne.filter((c) => c.kind === "uploaded"), X = Yn(H?.templates ?? [], i ?? Re).map(({ id: c }) => ({ id: c, count: c === "journal_article" ? ge.data : ne.filter((R) => R.category === c).length })), ut = !!H && p.category !== "all" && !X.some(({ id: c }) => c === p.category);
  m.useEffect(() => {
    ut && (C("popular"), L((c) => ({ ...c, category: "all", page: 1 })));
  }, [ut]);
  const ee = (c) => {
    c.category && C(c.category === "all" ? "popular" : c.category), L((R) => ({ ...R, page: 1, ...c }));
  }, re = (c) => {
    M(null), K(false), ee({ category: c === "popular" || c === "recent" || c === "mine" ? "all" : c, ...Ia }), C(c);
  }, be = (c) => i ? Or(c, i) : Ne(c), oe = (c, R) => {
    $(null);
    const $e = be(c);
    if (!R && (i || n) && $e.length > 1) {
      M(c), j($e[0]);
      return;
    }
    r(c, R ?? $e[0]);
  }, pt = () => {
    a(false), v("custom_templates");
  }, He = () => {
    f("custom_templates") ? Y(true) : pt();
  }, mt = (c) => {
    o && M(null), b(c), V(ye ? p.q : ""), K(true);
  }, ke = () => mt("url"), We = z.data?.facets ?? {}, Ke = (c) => (We[c] ?? []).filter((R) => R.count > 0).map((R) => ({ value: String(R.value), label: c === "open_access" ? Da[String(R.value)].label : String(R.value), hint: c === "open_access" ? Da[String(R.value)].hint : void 0, count: R.count })), S = Ke("subject"), B = Ke("publisher"), ve = Ke("open_access"), te = (c, R) => t.jsx(li, { size: "library", composer: o, targetsOpenDocument: l, template: c, onUse: () => oe(c, R), onPreview: ($e) => $({ template: $e, recorded: R }) }, c.id), Ge = (c) => t.jsx("div", { className: "grid grid-cols-1 gap-x-3 gap-y-6 min-[420px]:grid-cols-2 lg:grid-cols-4", children: c }), F = z.data, Ce = Math.max(1, Math.ceil((F?.filtered_total ?? 0) / (F?.page_size ?? gt))), Te = D && W, ye = Te && !z.pending && F?.filtered_total === 0, Pe = ye && !!F?.journals_unavailable, Ee = ((F?.page ?? p.page) - 1) * gt + 1, ua = Z ? false : u === "popular" && !W ? ue.length > 0 && { shown: `1 to ${ue.length} of ${ue.length} templates` } : Te && !!F?.filtered_total && { shown: `${Ee.toLocaleString("en-US")} to ${Math.min(Ee + F.results.length - 1, F.filtered_total).toLocaleString("en-US")} of ${F.filtered_total.toLocaleString("en-US")} templates` }, Lt = X.find(({ id: c }) => c === p.category)?.count;
  let Ae;
  u === "recent" ? Ae = t.jsx(Je, { title: "Recently used" }) : u === "mine" ? Ae = t.jsx(Je, { title: "My templates" }) : q && z.isError ? Ae = null : q ? Ae = t.jsx(Je, { title: F && !z.pending ? F.filtered_total === 0 ? "No results" : `${F.filtered_total.toLocaleString("en-US")} ${F.filtered_total === 1 ? "result" : "results"}` : "Searching\u2026", detail: `for \u201C${q}\u201D` }) : W ? Ae = t.jsx(Je, { title: p.category === "all" ? "All templates" : Nt(p.category), detail: F && !z.pending && (typeof Lt == "number" && Lt !== F.filtered_total ? `${F.filtered_total.toLocaleString("en-US")} of ${Lt.toLocaleString("en-US")}` : `${F.filtered_total.toLocaleString("en-US")} templates`) }) : Ae = t.jsx(Je, { title: "Popular templates", detail: "Most used this week" });
  const pa = p.category === "journal_article" ? ge.data ?? F?.total : F?.total, ma = p.category === "journal_article" ? "journals" : "templates", xa = u === "mine" ? pe.length : u === "recent" ? de.length : F?.filtered_total, Oe = De || D && z.pending, je = fe || D && z.isError, ha = u === "mine" ? pe : u === "recent" ? de.map((c) => c.template) : F?.results ?? [], gs = U && P ? t.jsxs("div", { className: "flex w-full flex-wrap items-center gap-2", children: [t.jsx("span", { className: "w-full text-sm font-medium", children: U.name }), be(U).map((c) => t.jsx(Xt, { pressed: P === c, onClick: () => j(c), children: xe(c) }, c)), t.jsx(E, { onClick: () => r(U, P), children: "Use this template" }), t.jsx(E, { variant: "ghost", onClick: () => M(null), children: "Cancel" })] }) : D && (k ? t.jsxs("div", { className: "flex w-full flex-wrap items-center justify-between gap-2 text-[13px]", children: [F && t.jsx("span", { children: F.filtered_total === 0 ? "0 templates" : `${Ee} to ${Math.min(Ee + F.results.length - 1, F.filtered_total)} of ${F.filtered_total} templates` }), t.jsx(Pa, { page: p.page, pages: Ce, disabled: Oe || je, onChange: (c) => L((R) => ({ ...R, page: c })) })] }) : t.jsxs(E, { variant: "link", className: "font-Geist text-[13px] font-medium text-[var(--accent-primary)]", disabled: Oe || je, onClick: () => y(true), children: ["View all ", pa?.toLocaleString("en-US")] }));
  return t.jsxs(t.Fragment, { children: [w ? t.jsx(Ss, { open: e && !T && !I && !se, onClose: () => N ? g(false) : a(false), title: N ? "Filters" : "Templates", bodyClassName: N ? "gap-6 p-4" : "px-0", footer: N ? t.jsx(E, { className: "w-full", disabled: Oe || je, onClick: () => g(false), children: Oe ? "Updating\u2026" : je ? "Count unavailable" : `Show ${xa?.toLocaleString("en-US") ?? 0} ${ma}` }) : gs, children: N ? t.jsxs(t.Fragment, { children: [X.length > 1 && t.jsx(we, { presentation: "phone", label: "Type", value: p.category === "all" ? "" : p.category, options: X.map(({ id: c }) => ({ value: c, label: Nt(c) })), onApply: (c) => ee({ category: c || "all" }) }), (S.length > 0 || p.subject) && t.jsx(we, { presentation: "phone", label: "Topic", filterable: true, value: p.subject, options: S, onApply: (c) => ee({ subject: c }) }), (B.length > 0 || p.publisher || p.publisher_q) && t.jsx(we, { presentation: "phone", label: "Publisher", value: p.publisher, options: B, search: { value: p.publisher_q, placeholder: "Search publishers", onChange: (c) => L((R) => ({ ...R, publisher_q: c })) }, onApply: (c) => ee({ publisher: c, publisher_q: "" }) }), (ve.length > 0 || p.open_access) && t.jsx(we, { presentation: "phone", label: "Access", value: p.open_access, options: ve, onApply: (c) => ee({ open_access: c }) })] }) : t.jsxs(t.Fragment, { children: [t.jsxs("div", { className: "flex flex-col gap-3 border-b border-[var(--border-chrome)] p-4", children: [t.jsx(Ta, { searchTerm: p.q, placeholder: "Find your journal", ariaLabel: "Search templates", inputClassName: "rounded-lg text-[13px] font-normal", onSearchChange: (c) => {
    D || C("popular"), ee({ q: c });
  } }), t.jsxs("div", { className: "flex items-center gap-2", children: [t.jsxs(yt, { value: p.category, onValueChange: (c) => re(c === "all" ? "popular" : c), children: [t.jsxs(jt, { "aria-label": "Template type", className: "h-10 min-w-0 flex-1 gap-2 rounded-lg border-[var(--border-chrome)] bg-[var(--bg-primary)] px-2 font-Geist text-sm font-medium text-[var(--editor-selected)]", children: [t.jsx(gr, { size: 20, className: "shrink-0" }), t.jsx("span", { className: "flex-1 text-left", children: t.jsx(wt, {}) })] }), t.jsxs(_t, { className: "font-Geist", children: [t.jsx(Be, { value: "all", children: "All templates" }), X.map(({ id: c }) => t.jsx(Be, { value: c, children: qt[c].label }, c))] })] }), t.jsxs(E, { variant: "link", onClick: () => {
    D || C("popular"), g(true);
  }, children: [t.jsx(Xs, { size: 20, className: "mr-2" }), "Filters"] })] }), t.jsx("p", { "aria-live": "polite", className: "text-sm text-[var(--sidebar-text-nav)]", children: Oe ? "Loading templates\u2026" : je ? "Count unavailable" : t.jsxs(t.Fragment, { children: [t.jsx("strong", { children: xa?.toLocaleString("en-US") }), " ", t.jsx("span", { children: D ? `of ${pa?.toLocaleString("en-US")} ${ma}` : "templates" })] }) })] }), je && t.jsx(me, { onRetry: () => {
    ce(), z.refetch();
  }, children: "Could not load templates." }), (H?.journals_unavailable || F?.journals_unavailable) && t.jsx("div", { className: "px-4", children: t.jsx(Ma, { onRetry: () => {
    ce(), z.refetch();
  } }) }), !je && (u === "recent" ? de.map(({ template: c, use: R }) => te(c, R.format)) : ha.map((c) => te(c))), !Oe && !je && !F?.journals_unavailable && !ha.length && t.jsx(me, { children: "No templates match these filters." }), t.jsxs("div", { className: "flex flex-wrap gap-2 p-4", children: [t.jsx(E, { variant: "link", onClick: () => re("recent"), children: "Recently used" }), t.jsx(E, { variant: "link", onClick: () => re("mine"), children: "Your templates" }), t.jsx(E, { variant: "link", onClick: He, children: "Upload your own template" }), s && t.jsx(E, { variant: "link", onClick: ke, children: "Add journal guidelines" })] })] }) }) : _ ? _(p, ee) : t.jsx(rt, { open: e, onOpenChange: a, children: t.jsxs(st, { phoneLayout: "center", showCloseButton: false, restoreFocus: o, overlayClassName: o ? ei : void 0, className: O("flex h-[min(800px,calc(100dvh-24px))] w-[calc(100%-24px)] max-w-[1150px] flex-col gap-0 overflow-hidden rounded-2xl border-0 p-0 sm:rounded-2xl md:flex-row", lt, o && T && "invisible"), children: [t.jsxs("nav", { "aria-label": "Template types", className: O("flex shrink-0 flex-col border-b border-[var(--border-chrome)] bg-[var(--bg-sidebar)] md:w-[255px] md:border-b-0 md:border-r", o && "md:min-h-0 md:overflow-y-auto"), children: [t.jsx(Me, { className: "hidden px-3 pt-[30px] font-Geist text-base font-semibold leading-6 text-[var(--color-pure-black)] md:block", children: "Templates" }), t.jsx(Fe, { className: "sr-only", children: "Browse and search templates and journals, then preview or use one." }), t.jsxs("div", { className: "flex gap-1 overflow-x-auto px-3 py-2 md:mt-6 md:shrink-0 md:flex-col md:gap-0 md:overflow-visible md:py-0", children: [t.jsx(bt, { icon: Wt, label: "Popular", active: u === "popular", onClick: () => re("popular") }), X.map(({ id: c, count: R }) => t.jsx(bt, { icon: qt[c].icon, label: qt[c].label, count: R, active: D && u !== "popular" ? p.category === c : false, onClick: () => re(c) }, c)), t.jsx("span", { "aria-hidden": "true", className: "mx-1 w-px shrink-0 bg-[var(--border-chrome)] md:mx-0 md:my-5 md:h-px md:w-full" }), t.jsx(bt, { icon: Js, label: "Recently used", count: H ? de.length : void 0, active: u === "recent", onClick: () => re("recent") }), t.jsx(bt, { icon: Qs, label: "My templates", count: H ? pe.length : void 0, active: u === "mine", onClick: () => re("mine") })] }), s && t.jsx(Bi, { title: "Can\u2019t find yours?", onAdd: ke, className: "m-3 mt-auto hidden md:flex" })] }), t.jsxs("div", { className: O("flex min-h-0 min-w-0 flex-1 flex-col", o && "bg-[var(--bg-primary)]"), children: [t.jsxs("div", { className: "min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-4 md:px-5 md:pt-8", children: [t.jsxs("div", { className: "flex items-center gap-4", children: [t.jsx(Ta, { searchTerm: p.q, onSearchChange: (c) => {
    D || C("popular"), K(false), ee({ q: c });
  }, placeholder: o ? "Search by journal, conference, publisher or ISSN" : "Search by journal, publisher or ISSN", ariaLabel: "Search templates", className: "max-w-[768px] flex-1", inputClassName: "rounded-lg border-[var(--border-chrome)] bg-[var(--bg-primary)] text-[13px] font-normal text-[var(--color-pure-black)] md:text-[13px]" }), t.jsx(E, { type: "button", variant: "ghost", "aria-label": "Close templates", onClick: () => a(false), className: "ml-auto size-9 shrink-0 p-0 text-[var(--color-pure-black)] [@media(pointer:coarse)]:size-10", children: t.jsx(Et, { size: 20, "aria-hidden": "true" }) })] }), t.jsx("div", { className: "mt-6 flex flex-col gap-6 md:mt-10", children: Z ? t.jsxs(t.Fragment, { children: [t.jsx(E, { type: "button", variant: "link", className: "h-auto self-start p-0 font-Geist text-[13px] text-[var(--accent-primary)]", onClick: () => K(false), children: "Back to templates" }), t.jsx(Pt, { inline: true, initialName: A, onSelect: (c) => oe(c) })] }) : t.jsxs(t.Fragment, { children: [t.jsxs("div", { className: "flex flex-col gap-6", children: [Ae, D && !(o && ye && q && !ae) && t.jsxs("div", { className: "flex flex-wrap gap-[13px]", children: [X.length > 1 && t.jsx(we, { label: "Type", value: p.category === "all" ? "" : p.category, options: X.map(({ id: c }) => ({ value: c, label: Nt(c) })), onApply: (c) => {
    C(c || "popular"), ee({ category: c || "all" });
  } }), (S.length > 0 || p.subject) && t.jsx(we, { label: "Topic", filterable: true, value: p.subject, options: S, onApply: (c) => ee({ subject: c }) }), (B.length > 0 || p.publisher || p.publisher_q) && t.jsx(we, { label: "Publisher", value: p.publisher, options: B, search: { value: p.publisher_q, placeholder: "Search publishers", onChange: (c) => L((R) => ({ ...R, publisher_q: c })) }, onApply: (c) => ee({ publisher: c, publisher_q: "" }) }), (ve.length > 0 || p.open_access) && t.jsx(we, { label: "Access", value: p.open_access, options: ve, onApply: (c) => ee({ open_access: c }) })] })] }), o && s && !ye && t.jsx(E, { type: "button", variant: "link", onClick: ke, className: "h-auto self-start p-0 font-Geist text-[13px] text-[var(--accent-primary)] md:hidden [@media(pointer:coarse)]:min-h-10", children: "Add journal guidelines" }), De && t.jsx(me, { loading: true, children: "Loading templates\u2026" }), fe && t.jsx(me, { onRetry: () => ce(), children: "Templates did not load." }), D && (H?.journals_unavailable || z.data?.journals_unavailable) && t.jsx(Ma, { onRetry: () => z.data?.journals_unavailable ? z.refetch() : ce() }), u === "popular" && !W && ue.length > 0 && Ge(ue.map((c) => te(c))), u === "recent" && H && (de.length ? Ge(de.map(({ use: c, template: R }) => te(R, c.format))) : t.jsx(me, { children: "Templates you use appear here." })), u === "mine" && H && t.jsx(zi, { templates: pe, card: (c) => te(c), onUpload: He }), Te && (z.isError ? t.jsx(me, { onRetry: () => z.refetch(), children: z.error.message.startsWith("Template search is updating") ? z.error.message : "Could not load templates." }) : !F || z.pending && !F.results.length ? t.jsx(me, { loading: true, children: "Loading templates\u2026" }) : ye ? Pe ? null : q ? t.jsx(ii, { query: q, composer: o, targetsOpenDocument: l, allowProvidedGuidelines: s, suggestions: ue.slice(0, 3), onSelect: (c) => oe(c), onPreview: (c) => $({ template: c }) }, q) : t.jsx(me, { children: "No templates match these filters." }) : t.jsx("div", { "aria-busy": z.pending || z.isFetching, className: O(z.pending && "opacity-60"), children: Ge(t.jsxs(t.Fragment, { children: [F.results.map((c) => te(c)), s && !!q && F.results.length < gt && p.page >= Ce && t.jsxs("button", { type: "button", onClick: ke, className: "flex h-[252px] flex-col items-center justify-center gap-2 rounded-[9px] border border-dashed border-[var(--border-chrome)] px-4 text-center font-Geist hover:border-[var(--template-card-border-active)]", children: [t.jsx("span", { className: "mb-2 flex size-8 items-center justify-center rounded-[4px] bg-[var(--citation-pill-bg)] text-[var(--accent-primary)]", children: t.jsx(Zs, { size: 18, "aria-hidden": "true" }) }), t.jsx("span", { className: "text-sm font-semibold text-[var(--color-pure-black)]", children: "Not the one you need?" }), t.jsx("span", { className: "text-[13px] leading-[1.6] text-[var(--editor-meta)]", children: "Add its author guidelines as a PDF, link or text, and AnswerThis follows them." }), t.jsx("span", { className: "text-[13px] font-medium text-[var(--accent-primary)]", children: "Add a journal" })] })] })) }))] }) })] }), U && P ? t.jsxs("div", { className: "flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-t border-[var(--border-chrome)] px-4 py-3 md:px-6", children: [t.jsxs("p", { className: "min-w-0 flex-1 basis-48 break-words font-Geist text-sm text-[var(--color-pure-black)]", children: [t.jsx("span", { className: "font-medium", children: U.name }), U.guidelines && " \xB7 Your guidelines"] }), t.jsx("div", { className: "flex flex-wrap items-center gap-2", role: "group", "aria-label": "Template format", children: be(U).map((c) => t.jsx(Xt, { pressed: P === c, onClick: () => j(c), className: "min-h-9 px-3 py-1 text-xs sm:min-h-8", children: o ? Tt(U, c, l) : xe(c) }, c)) }), t.jsx(E, { type: "button", variant: "ghost", onClick: () => M(null), className: "rounded-lg font-Geist text-sm", children: "Cancel" }), t.jsx(E, { type: "button", className: "rounded-lg font-Geist text-sm", onClick: () => r(U, P), children: "Use this template" })] }) : ua && t.jsxs("div", { className: O("flex min-h-[61px] shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--border-chrome)] px-4 py-3", o ? "md:px-5" : "md:px-6"), children: [t.jsx("p", { className: "font-Geist text-[13px] text-[var(--editor-meta)]", children: ua.shown }), Te && t.jsx(Pa, { page: p.page, pages: Ce, disabled: z.pending, onChange: (c) => L((R) => ({ ...R, page: c })) })] })] })] }) }), T && t.jsx(Mi, { overlayClassName: o && !w ? "bg-transparent" : void 0, composer: o, targetsOpenDocument: l, template: T.template, onUse: (c) => oe(c, T.recorded), onBack: () => $(null), onClose: () => $(null) }), s && I && (!o || w) && t.jsx(Pt, { initialName: A, initialMode: Q, onSelect: (c) => oe(c), onClose: () => K(false) }), t.jsx(Ui, { open: se, onOpenChange: Y, onSaved: () => re("mine"), onUpgradeRequired: pt, onAddJournal: s ? () => mt("pdf") : void 0 })] });
}
const qi = ({ selectedItemIds: e, projects: a, currentProjectId: r, currentProjectName: s, config: i, moveFunction: n, bulkMoveFunction: o, onMoveComplete: l, onClearSelection: d, totalSelectedCount: h }) => {
  const [x, _] = m.useState(false), [f, v] = m.useState(false), w = m.useMemo(() => h !== void 0 ? h : e.length, [h, e.length]), N = m.useCallback(() => {
    w !== 0 && _(true);
  }, [w]), g = m.useCallback(() => {
    _(false);
  }, []), k = m.useCallback(async (C) => {
    if (w === 0) return;
    v(true);
    const p = w, L = p === 1 ? i.itemType : i.itemTypePlural, U = J.loading(`Moving ${p.toLocaleString()} ${L}...`);
    try {
      if (o) {
        const $ = await o(C);
        J.dismiss(U);
        const I = [$.moved_count > 0 && `${$.moved_count.toLocaleString()} ${i.itemTypePlural}`, !!$.moved_folders && `${$.moved_folders.toLocaleString()} ${$.moved_folders === 1 ? "folder" : "folders"}`].filter(Boolean);
        J.success(`Successfully moved ${I.join(" and ") || `0 ${i.itemTypePlural}`}`), g(), d?.(), l?.();
        return;
      }
      let M = 0, P = 0;
      const j = [], T = parseInt(C, 10);
      if (!n) throw new Error(`Missing move handler for ${i.itemType}`);
      for (const $ of e) try {
        const I = await n($, T);
        I.status ? M++ : (P++, I.message && j.push(I.message));
      } catch (I) {
        P++;
        const K = I;
        j.push(K.message || "Failed to move item");
      }
      if (J.dismiss(U), M > 0) {
        const $ = M === 1 ? i.itemType : i.itemTypePlural;
        J.success(`Successfully moved ${M} ${$}`);
      }
      if (P > 0) {
        const $ = Array.from(new Set(j)), I = P === 1 ? i.itemType : i.itemTypePlural;
        J.error($[0] || `Failed to move ${P} ${I}`);
      }
      g(), d?.(), l?.();
    } catch (M) {
      console.error(`Error moving ${i.itemTypePlural}:`, M), J.dismiss(U), J.error(wr(M, `Failed to move ${i.itemTypePlural}`));
    } finally {
      v(false);
    }
  }, [e, i, n, o, g, d, l, w]), y = s || i.defaultProjectName, u = w === 1 ? i.itemType : i.itemTypePlural;
  return { isMoveModalOpen: x, isMoving: f, openMoveModal: N, closeMoveModal: g, handleMoveConfirm: k, modalProps: { isOpen: x, onClose: g, onConfirm: k, paperTitle: `${w.toLocaleString()} ${u}`, sourceProjectName: y, sourceProjectId: r || "", projects: a, isLoading: f } };
}, Ko = ({ onMoveComplete: e, currentProjectName: a, projectId: r, moveProjects: s = [], selectedSourceIds: i = [], onClearSelection: n, selectionPayload: o, totalSelectedCount: l, alsoMove: d }) => {
  const [h, x] = m.useState(false), [_, f] = m.useState(null), [v, w] = m.useState(false), N = m.useCallback((C) => {
    f(C), x(true);
  }, []), g = m.useCallback(() => {
    x(false), f(null);
  }, []), k = m.useCallback(async (C) => {
    if (!_) return;
    w(true);
    const p = J.loading("Moving paper...");
    try {
      await fa({ mode: "some", paperIds: [_.id], projectId: r || void 0, workspaceId: o?.workspaceId }, C), J.dismiss(p), J.success("Successfully moved paper"), g(), e?.();
    } catch (L) {
      console.error("Error moving paper:", L), J.dismiss(p), J.error(wr(L, "Failed to move paper"));
    } finally {
      w(false);
    }
  }, [_, r, o, g, e]), y = m.useCallback(async (C) => {
    const p = o ?? { mode: "some", paperIds: i, projectId: r || void 0 }, U = p.mode === "some" && !p.paperIds?.length ? { moved_count: 0 } : await fa(p, C), M = await d?.(C) ?? 0;
    return { ...U, moved_folders: M };
  }, [o, i, r, d]), u = qi({ selectedItemIds: i, projects: s, currentProjectId: r || null, currentProjectName: a, config: { itemType: "paper", itemTypePlural: "papers", defaultProjectName: "" }, bulkMoveFunction: y, onMoveComplete: e, onClearSelection: n, totalSelectedCount: l });
  return { movePaperModalOpen: h, paperToMove: _, isMovingPaper: v, openMovePaperModal: N, closeMovePaperModal: g, handleMovePaperConfirm: k, modalProps: { isOpen: h, onClose: g, onConfirm: k, paperTitle: "paper", sourceProjectName: a || "", sourceProjectId: r || "", projects: s, isLoading: v }, bulkMoveModalOpen: u.isMoveModalOpen, isMovingBulk: u.isMoving, openBulkMoveModal: u.openMoveModal, closeBulkMoveModal: u.closeMoveModal, handleBulkMoveConfirm: u.handleMoveConfirm, bulkModalProps: u.modalProps };
};
var Vi = Object.defineProperty, G = (e, a) => Vi(e, "name", { value: a, configurable: true }), Br = ["PageUp", "PageDown"], qr = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"], Vr = { "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"], "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"], "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"], "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"] }, ct = "Slider", [Jt, Hi, Wi] = Ps(ct), [oa, Yo] = Ts(ct, [Wi]), [Ki, dt] = oa(ct), Hr = m.forwardRef(G(function(a, r) {
  const { name: s, min: i = 0, max: n = 100, step: o = 1, orientation: l = "horizontal", disabled: d = false, minStepsBetweenThumbs: h = 0, defaultValue: x = [i], value: _, onValueChange: f = G(() => {
  }, "onValueChange"), onValueCommit: v = G(() => {
  }, "onValueCommit"), inverted: w = false, form: N, ...g } = a, k = m.useRef(/* @__PURE__ */ new Set()), y = m.useRef(0), u = m.useRef(false), p = l === "horizontal" ? Yi : Xi, [L, U] = m.useState(null), M = Ve(r, U), [P = [], j] = ks({ prop: _, defaultProp: x, onChange: G((A) => {
    [...k.current][y.current]?.focus({ preventScroll: true, focusVisible: u.current }), u.current = false, f(A);
  }, "onChange") }), T = m.useRef(P), $ = m.useRef(P);
  m.useEffect(() => {
    const A = N ? L?.ownerDocument.getElementById(N) : L?.closest("form");
    if (A instanceof HTMLFormElement) {
      const V = G(() => j($.current), "reset");
      return A.addEventListener("reset", V), () => A.removeEventListener("reset", V);
    }
  }, [L, N, j]);
  function I(A) {
    const V = es(P, A);
    b(A, V);
  }
  G(I, "handleSlideStart");
  function K(A) {
    b(A, y.current);
  }
  G(K, "handleSlideMove");
  function Q() {
    String(P) !== String(T.current) && v(P);
  }
  G(Q, "handleSlideEnd");
  function b(A, V, { commit: se } = { commit: false }) {
    const Y = ca(o), Z = at(Math.round((A - i) / o) * o + i, Y), D = _r(Z, [i, n]);
    j((q = []) => {
      const ae = Qr(q, D, V);
      if (rs(ae, h * o)) {
        y.current = ae.indexOf(D);
        const W = String(ae) !== String(q);
        return W && se && v(ae), W ? ae : q;
      } else return q;
    });
  }
  return G(b, "updateValues"), t.jsx(Ki, { scope: a.__scopeSlider, name: s, disabled: d, min: i, max: n, valueIndexToChangeRef: y, thumbs: k.current, values: P, orientation: l, form: N, children: t.jsx(Jt.Provider, { scope: a.__scopeSlider, children: t.jsx(Jt.Slot, { scope: a.__scopeSlider, children: t.jsx(p, { "aria-disabled": d, "data-disabled": d ? "" : void 0, ...g, ref: M, onPointerDown: ze(g.onPointerDown, () => {
    d || (T.current = P, u.current = false);
  }), min: i, max: n, inverted: w, onSlideStart: d ? void 0 : I, onSlideMove: d ? void 0 : K, onSlideEnd: d ? void 0 : Q, onHomeKeyDown: () => {
    d || (u.current = true, b(i, 0, { commit: true }));
  }, onEndKeyDown: () => {
    d || (u.current = true, b(n, P.length - 1, { commit: true }));
  }, onStepKeyDown: ({ event: A, direction: V }) => {
    if (!d) {
      u.current = true;
      const Z = Br.includes(A.key) || A.shiftKey && qr.includes(A.key) ? 10 : 1, D = y.current, q = P[D], ae = ss(q, { min: i, step: o, direction: V, multiplier: Z });
      b(ae, D, { commit: true });
    }
  } }) }) }) });
}, "Slider")), [Wr, Kr] = oa(ct, { startEdge: "left", endEdge: "right", size: "width", direction: 1 }), Yi = m.forwardRef(G(function(a, r) {
  const { min: s, max: i, dir: n, inverted: o, onSlideStart: l, onSlideMove: d, onSlideEnd: h, onStepKeyDown: x, ..._ } = a, [f, v] = m.useState(null), w = Ve(r, v), N = m.useRef(void 0), g = Cs(n), k = g === "ltr", y = k && !o || !k && o;
  function u(C) {
    const p = N.current || f.getBoundingClientRect(), L = [0, p.width], M = Ft(L, y ? [s, i] : [i, s]);
    return N.current = p, M(C - p.left);
  }
  return G(u, "getValueFromPointer"), t.jsx(Wr, { scope: a.__scopeSlider, startEdge: y ? "left" : "right", endEdge: y ? "right" : "left", direction: y ? 1 : -1, size: "width", children: t.jsx(Yr, { dir: g, "data-orientation": "horizontal", ..._, ref: w, style: { ..._.style, "--radix-slider-thumb-transform": "translateX(-50%)" }, onSlideStart: (C) => {
    const p = u(C.clientX);
    l?.(p);
  }, onSlideMove: (C) => {
    const p = u(C.clientX);
    d?.(p);
  }, onSlideEnd: () => {
    N.current = void 0, h?.();
  }, onStepKeyDown: (C) => {
    const L = Vr[y ? "from-left" : "from-right"].includes(C.key);
    x?.({ event: C, direction: L ? -1 : 1 });
  } }) });
}, "SliderHorizontal")), Xi = m.forwardRef(G(function(a, r) {
  const { min: s, max: i, inverted: n, onSlideStart: o, onSlideMove: l, onSlideEnd: d, onStepKeyDown: h, ...x } = a, _ = m.useRef(null), f = Ve(r, _), v = m.useRef(void 0), w = !n;
  function N(g) {
    const k = v.current || _.current.getBoundingClientRect(), y = [0, k.height], C = Ft(y, w ? [i, s] : [s, i]);
    return v.current = k, C(g - k.top);
  }
  return G(N, "getValueFromPointer"), t.jsx(Wr, { scope: a.__scopeSlider, startEdge: w ? "bottom" : "top", endEdge: w ? "top" : "bottom", size: "height", direction: w ? 1 : -1, children: t.jsx(Yr, { "data-orientation": "vertical", ...x, ref: f, style: { ...x.style, "--radix-slider-thumb-transform": "translateY(50%)" }, onSlideStart: (g) => {
    const k = N(g.clientY);
    o?.(k);
  }, onSlideMove: (g) => {
    const k = N(g.clientY);
    l?.(k);
  }, onSlideEnd: () => {
    v.current = void 0, d?.();
  }, onStepKeyDown: (g) => {
    const y = Vr[w ? "from-bottom" : "from-top"].includes(g.key);
    h?.({ event: g, direction: y ? -1 : 1 });
  } }) });
}, "SliderVertical")), Yr = m.forwardRef(G(function(a, r) {
  const { __scopeSlider: s, onSlideStart: i, onSlideMove: n, onSlideEnd: o, onHomeKeyDown: l, onEndKeyDown: d, onStepKeyDown: h, ...x } = a, _ = dt(ct, s);
  return t.jsx(nt.span, { ...x, ref: r, onKeyDown: ze(a.onKeyDown, (f) => {
    f.key === "Home" ? (l(f), f.preventDefault()) : f.key === "End" ? (d(f), f.preventDefault()) : Br.concat(qr).includes(f.key) && (h(f), f.preventDefault());
  }), onPointerDown: ze(a.onPointerDown, (f) => {
    const v = f.target;
    v.setPointerCapture(f.pointerId), f.preventDefault(), _.thumbs.has(v) ? v.focus({ preventScroll: true, focusVisible: false }) : i(f);
  }), onPointerMove: ze(a.onPointerMove, (f) => {
    f.target.hasPointerCapture(f.pointerId) && n(f);
  }), onPointerUp: ze(a.onPointerUp, (f) => {
    const v = f.target;
    v.hasPointerCapture(f.pointerId) && (v.releasePointerCapture(f.pointerId), o(f));
  }) });
}, "SliderImpl")), Ji = "SliderTrack", Qi = m.forwardRef(G(function(a, r) {
  const { __scopeSlider: s, ...i } = a, n = dt(Ji, s);
  return t.jsx(nt.span, { "data-disabled": n.disabled ? "" : void 0, "data-orientation": n.orientation, ...i, ref: r });
}, "SliderTrack")), Ga = "SliderRange", Zi = m.forwardRef(G(function(a, r) {
  const { __scopeSlider: s, ...i } = a, n = dt(Ga, s), o = Kr(Ga, s), l = m.useRef(null), d = Ve(r, l), h = n.values.length, x = n.values.map((v) => la(v, n.min, n.max)), _ = h > 1 ? Math.min(...x) : 0, f = 100 - Math.max(...x);
  return t.jsx(nt.span, { "data-orientation": n.orientation, "data-disabled": n.disabled ? "" : void 0, ...i, ref: d, style: { ...a.style, [o.startEdge]: _ + "%", [o.endEdge]: f + "%" } });
}, "SliderRange")), eo = "SliderThumb", [to, Xr] = oa(eo), ao = "SliderThumbProvider";
function Jr(e) {
  const { __scopeSlider: a, name: r, children: s, internal_do_not_use_render: i } = e, n = dt(ao, a), o = Hi(a), [l, d] = m.useState(null), h = m.useMemo(() => l ? o().findIndex((g) => g.ref.current === l) : -1, [o, l]), x = Es(l), _ = l ? !!n.form || !!l.closest("form") : true, f = n.values[h], v = r ?? (n.name ? n.name + (n.values.length > 1 ? "[]" : "") : void 0), w = f === void 0 ? 0 : la(f, n.min, n.max);
  m.useEffect(() => {
    if (l) return n.thumbs.add(l), () => {
      n.thumbs.delete(l);
    };
  }, [l, n.thumbs]);
  const N = { value: f, name: v, form: n.form, isFormControl: _, index: h, thumb: l, onThumbChange: d, percent: w, size: x };
  return t.jsx(to, { scope: a, ...N, children: ns(i) ? i(N) : s });
}
G(Jr, "SliderThumbProvider");
var Vt = "SliderThumbTrigger", ro = m.forwardRef(G(function(a, r) {
  const { __scopeSlider: s, ...i } = a, n = dt(Vt, s), o = Kr(Vt, s), { index: l, value: d, percent: h, size: x, onThumbChange: _ } = Xr(Vt, s), f = Ve(r, _), v = Zr(l, n.values.length), w = x?.[o.size], N = w ? ts(w, h, o.direction) : 0;
  return t.jsx("span", { style: { transform: "var(--radix-slider-thumb-transform)", position: "absolute", [o.startEdge]: `calc(${h}% + ${N}px)` }, children: t.jsx(Jt.ItemSlot, { scope: s, children: t.jsx(nt.span, { role: "slider", "aria-label": a["aria-label"] || v, "aria-valuemin": n.min, "aria-valuenow": d, "aria-valuemax": n.max, "aria-orientation": n.orientation, "data-orientation": n.orientation, "data-disabled": n.disabled ? "" : void 0, tabIndex: n.disabled ? void 0 : 0, ...i, ref: f, style: d === void 0 ? { display: "none" } : a.style, onFocus: ze(a.onFocus, () => {
    n.valueIndexToChangeRef.current = l;
  }) }) }) });
}, "SliderThumbTrigger")), so = m.forwardRef(G(function(a, r) {
  const { __scopeSlider: s, name: i, ...n } = a;
  return t.jsx(Jr, { __scopeSlider: s, name: i, internal_do_not_use_render: ({ index: o, isFormControl: l }) => t.jsxs(t.Fragment, { children: [t.jsx(ro, { ...n, ref: r, __scopeSlider: s }), l ? t.jsx(io, { __scopeSlider: s }, o) : null] }) });
}, "SliderThumb")), no = "SliderBubbleInput", io = m.forwardRef(G(function({ __scopeSlider: a, ...r }, s) {
  const { value: i, name: n, form: o } = Xr(no, a), l = m.useRef(null), d = Ve(l, s), h = nn(i);
  return m.useEffect(() => {
    const x = l.current;
    if (!x) return;
    const _ = window.HTMLInputElement.prototype, v = Object.getOwnPropertyDescriptor(_, "value").set;
    if (h !== i && v) {
      const w = new Event("input", { bubbles: true });
      v.call(x, i), x.dispatchEvent(w);
    }
  }, [h, i]), t.jsx(nt.input, { style: { display: "none" }, name: n, form: o, ...r, ref: d, defaultValue: i });
}, "SliderBubbleInput"));
function Qr(e = [], a, r) {
  const s = [...e];
  return s[r] = a, s.sort((i, n) => i - n);
}
G(Qr, "getNextSortedValues");
function la(e, a, r) {
  const n = 100 / (r - a) * (e - a);
  return _r(n, [0, 100]);
}
G(la, "convertValueToPercentage");
function Zr(e, a) {
  return a > 2 ? `Value ${e + 1} of ${a}` : a === 2 ? ["Minimum", "Maximum"][e] : void 0;
}
G(Zr, "getLabel");
function es(e, a) {
  if (e.length === 1) return 0;
  const r = e.map((i) => Math.abs(i - a)), s = Math.min(...r);
  return r.indexOf(s);
}
G(es, "getClosestValueIndex");
function ts(e, a, r) {
  const s = e / 2, n = Ft([0, 50], [0, s]);
  return (s - n(a) * r) * r;
}
G(ts, "getThumbInBoundsOffset");
function as(e) {
  return e.slice(0, -1).map((a, r) => e[r + 1] - a);
}
G(as, "getStepsBetweenValues");
function rs(e, a) {
  if (a > 0) {
    const r = as(e);
    return Math.min(...r) >= a;
  }
  return true;
}
G(rs, "hasMinStepsBetweenValues");
function Ft(e, a) {
  return (r) => {
    if (e[0] === e[1] || a[0] === a[1]) return a[0];
    const s = (a[1] - a[0]) / (e[1] - e[0]);
    return a[0] + s * (r - e[0]);
  };
}
G(Ft, "linearScale");
function ca(e) {
  if (!Number.isFinite(e)) return 0;
  const a = e.toString();
  if (a.includes("e")) {
    const [s, i] = a.split("e"), n = s.split(".")[1] || "", o = Number(i);
    return Math.max(0, n.length - o);
  }
  const r = a.split(".")[1];
  return r ? r.length : 0;
}
G(ca, "getDecimalCount");
function at(e, a) {
  const r = Math.pow(10, a);
  return Math.round(e * r) / r;
}
G(at, "roundValue");
function ss(e, { min: a, step: r, direction: s, multiplier: i }) {
  const n = ca(r), o = (e - a) / r, l = Math.round(o), d = at(l * r + a, n) === at(e, n);
  let h;
  return d ? h = l + i * s : s > 0 ? h = Math.ceil(o) : h = Math.floor(o), at(h * r + a, n);
}
G(ss, "getNextStepValue");
function ns(e) {
  return typeof e == "function";
}
G(ns, "isFunction");
const is = m.forwardRef(({ className: e, trackClassName: a, rangeClassName: r, thumbClassName: s, thumbProps: i, ...n }, o) => t.jsxs(Hr, { ref: o, className: O("relative flex w-full touch-none select-none items-center", e), ...n, children: [t.jsx(Qi, { className: O("relative h-1.5 w-full grow overflow-hidden rounded-full bg-neutral-900/20 dark:bg-neutral-50/20", a), children: t.jsx(Zi, { className: O("absolute h-full bg-neutral-900 dark:bg-neutral-50", r) }) }), t.jsx(so, { ...i, className: O("block h-4 w-4 rounded-full border bg-white shadow transition-colors focus-visible:outline-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50 dark:bg-neutral-950", s ?? "border-neutral-200 border-neutral-900/50 focus-visible:ring-neutral-950 dark:border-neutral-800 dark:border-neutral-50/50 dark:focus-visible:ring-neutral-300") })] }));
is.displayName = Hr.displayName;
function oo(e) {
  if (e) try {
    const a = JSON.parse(localStorage.getItem(e) ?? "null");
    if (typeof a?.model == "string") return { claude_model: a.model, claude_effort: typeof a.effort == "string" ? a.effort : void 0 };
  } catch {
  }
}
function vt(e) {
  const [, a, r] = /^claude-([a-z]+)-(\d+(?:-\d{1,2})?)(?:-\d{8})?$/.exec(e) ?? [];
  return a ? `${a[0].toUpperCase()}${a.slice(1)} ${r.replace("-", ".")}` : e;
}
function Ze({ children: e }) {
  return t.jsx("span", { className: "grid size-7 shrink-0 place-items-center rounded-full border border-[#E9E5E6] bg-[#F6F5F5] text-neutral-900", children: e });
}
const Oa = { instant: { descriptor: "Quick answer from abstracts and selected public sources", icon: an, iconClassName: "text-brandMaroon", triggerClassName: "border-brandMaroon bg-white text-brandMaroon hover:bg-[var(--bg-sidebar-hover)]" }, normal: { descriptor: "Fast answers", icon: tn, iconClassName: "text-[#505F79]", triggerClassName: "border-[#C2C7D0] bg-white text-[#505F79] hover:bg-[#F5F6F7]" }, max: { descriptor: "Maximum depth", icon: en, iconClassName: "text-[#A53E5A]", triggerClassName: "border-[#E3C3CC] bg-[#F6ECEF] text-[#A53E5A] hover:bg-[#E3C3CC]/30" } }, Ua = (e) => e.charAt(0).toUpperCase() + e.slice(1), za = { low: "Fastest", medium: "Balanced", high: "Most thorough" };
function lo({ model: e, efforts: a, value: r, onChange: s }) {
  const i = a.length - 1, n = a.indexOf(r), o = (l) => `(100% - 26px) * ${l / i}`;
  return t.jsxs("div", { role: "group", "aria-label": `Reasoning effort for ${e}`, className: "mx-3 mb-2 select-none font-Geist", onKeyDown: (l) => {
    l.key !== "Escape" && (l.stopPropagation(), (l.key === " " || l.key === "Enter") && l.target.getAttribute("role") === "slider" && l.preventDefault(), l.key === "Tab" && (l.preventDefault(), l.currentTarget.previousElementSibling?.focus()));
  }, children: [t.jsxs("div", { className: "flex items-center justify-between text-xs text-[var(--text-secondary)]", children: [t.jsx("span", { children: "Reasoning effort" }), t.jsxs("span", { children: [t.jsx("span", { className: "font-semibold text-brandMaroon", children: Ua(r) }), za[r] && ` \xB7 ${za[r]}`] })] }), t.jsxs("div", { className: "relative flex items-center px-[3px]", children: [t.jsxs("div", { "aria-hidden": "true", className: "absolute inset-x-0 h-7 overflow-hidden rounded-full border border-[var(--border-light)] bg-[var(--bg-hover)]", children: [t.jsx("div", { className: "h-full rounded-full bg-gradient-to-r from-lightMaroon to-brandMaroon transition-[width] duration-150 motion-reduce:transition-none", style: { width: `calc(26px + ${o(n)})` } }), a.map((l, d) => t.jsx("span", { className: O("absolute top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full", d < n ? "bg-white" : "bg-[var(--text-tertiary)]"), style: { left: `calc(13px + ${o(d)})` } }, l))] }), t.jsx(is, { min: 0, max: i, step: 1, value: [n], onValueChange: ([l]) => s(a[l]), className: "h-11 cursor-pointer sm:h-9 [&>span:last-child]:transition-[left] [&>span:last-child]:duration-150 motion-reduce:[&>span:last-child]:transition-none", trackClassName: "bg-transparent dark:bg-transparent", rangeClassName: "bg-transparent dark:bg-transparent", thumbClassName: "size-[22px] border-0 dark:bg-white focus-visible:ring-2 focus-visible:ring-brandMaroon focus-visible:ring-offset-2", thumbProps: { "aria-label": `Reasoning effort for ${e}`, "aria-valuetext": Ua(r) } })] }), t.jsxs("div", { "aria-hidden": "true", className: "flex justify-between text-[11px] text-[var(--text-secondary)]", children: [t.jsx("span", { children: "Faster" }), t.jsx("span", { children: "Smarter" })] })] });
}
function Qt({ label: e, description: a }) {
  return t.jsxs("span", { className: "min-w-0 flex-1 font-Geist", children: [t.jsx("span", { className: "block text-[13px] font-semibold text-[#091E42]", children: e }), a && t.jsx("span", { className: "block text-[11px] font-medium text-[#505F79]", children: a })] });
}
function co({ compact: e, identifyPlan: a, isSelected: r, onSelect: s, requiresUpgrade: i, label: n, presentation: o }) {
  const l = o.icon;
  return t.jsxs(Qe, { onClick: s, "aria-label": a ? `AnswerThis ${n}${i ? ", Upgrade" : ""}` : void 0, className: e ? "h-10 cursor-pointer gap-2 px-3 font-Geist text-sm font-medium text-[#091E42]" : "flex cursor-pointer items-center gap-2", children: [e ? t.jsx(Ze, { children: t.jsx("img", { src: "/img/answerthis_mobile_logo.png", alt: "", className: "size-5" }) }) : t.jsx(l, { className: `h-4 w-4 shrink-0 ${o.iconClassName}`, "aria-hidden": "true" }), e ? t.jsx("span", { className: "flex-1", children: n }) : t.jsx(Qt, { label: n, description: o.descriptor }), i && t.jsxs("span", { className: "inline-flex items-center gap-0.5 rounded-full bg-brandMaroon/10 px-1 py-0.5 text-[10px] font-semibold leading-none text-brandMaroon", children: [t.jsx(rn, { className: "h-2.5 w-2.5", "aria-hidden": "true" }), "Upgrade"] }), r && t.jsx(it, { className: "h-4 w-4 shrink-0 text-[#A53E5A]", "aria-hidden": "true" })] });
}
function Xo({ value: e, onChange: a, provider: r, chatgptModel: s, selectedOptions: i, claudeEnabled: n = false, claudeDisabledReason: o, claudePlan: l, selectedClaude: d, onClaudeChange: h, hasDocumentContext: x, acceptChatgptDefault: _ = false, triggerId: f, onUpgrade: v, variant: w = "canvas", allowInstant: N = true, triggerIcon: g, hideLabelOnPhone: k = false }) {
  const { user: y, access: u } = ar(), C = y?.id == null ? void 0 : `claude-model-preference:${y.id}`, p = (...S) => {
    y?.id != null && va(y.id), a(...S);
  }, L = h ? (S) => {
    if (y?.id != null && va(y.id), C && l?.default_model) try {
      localStorage.setItem(C, JSON.stringify(S));
    } catch {
    }
    h(S);
  } : void 0, U = As(), M = Oa[e], { connection: P, checking: j, refresh: T } = mn(!!s, y?.id);
  xn(y?.id, () => {
    if (!_ || !s || x) return;
    const S = Os(u, s);
    if (S) return a("normal", "chatgpt", S), T(), true;
  }, true);
  const $ = !!s && P?.status === "active", [I, K] = m.useState(false), Q = !!s && P !== null, b = Q || n, A = n && !o && !x && !(l ?? u?.claude_plan), { data: V } = hn(y?.id, A && I), se = V ? "Reconnect" : "Connect", Y = n && l?.status === "connected" && L ? l.models : [], Z = Y.filter((S) => S.name !== "claude-sonnet-4-6"), D = l?.default_model ? d ?? $s(l, { provider: "claude", ...I && oo(C) }) : void 0, q = Z.find((S) => S.name === D?.model), ae = n && (x || !Y.length), W = !x && Ms(Y, d), H = $ && fn(P.plan_type), De = P ? { active: H ? `ChatGPT ${H}` : "ChatGPT connected", needs_reconnect: "Reconnect ChatGPT", pending: "Continue ChatGPT sign-in", none: "Connect ChatGPT" }[P.status] : j ? "Checking\u2026" : "Try ChatGPT again", [fe, ce] = m.useState(null);
  typeof fe == "number" && (!A || fe !== y?.id) && ce(null);
  const z = m.useRef(null), ge = !d && r === "chatgpt", ne = ge && $ && Fs(u, i), Se = !!s || ge || n || !!d, ue = Se && !n, de = Rs(u, i?.chatgpt_model) ?? s, pe = i?.chatgpt_effort ?? u?.chatgpt_default_effort, X = W ? d?.effort : ne ? pe : void 0, ut = u?.chatgpt_models ?? (s ? [s] : []), ee = u?.chatgpt_efforts ?? [], re = ge && !ne || !!d && !W, be = re ? "Select model" : W ? `Claude ${vt(W.name)}` : ne ? `ChatGPT ${It(de ?? "")}` : ga[e], oe = W && w !== "library" ? vt(W.name) : ne && w !== "library" ? It(de ?? "").replace(/^GPT-[\d.]+ /, "") : void 0, pt = M.icon, He = m.useMemo(() => Ls(y?.level, N && w === "canvas" && u?.instant_mode_available), [y?.level, N, w, u?.instant_mode_available]), mt = (S, B) => {
    if (B) {
      v ? v() : U("/pricing");
      return;
    }
    Se ? p(S, "answerthis") : p(S);
  }, ke = (S) => {
    const B = Gs(S, y?.level, u?.max_mode_available);
    return t.jsx(co, { compact: b, identifyPlan: ue, isSelected: !d && !ge && S === e, onSelect: () => mt(S, B), requiresUpgrade: B, label: ga[S], presentation: Oa[S] }, S);
  }, We = ({ name: S, efforts: B, default_effort: ve }, te) => {
    const Ge = te ? W && S === W.name : ne && S === de, F = !te && j, Ce = d?.effort ?? (S === D?.model ? D.effort : void 0), Te = te ? Ce && B.includes(Ce) ? Ce : B.includes(ve ?? "") ? ve : B[0] : pe && B.includes(pe) ? pe : B.includes(u?.chatgpt_default_effort ?? "") ? u?.chatgpt_default_effort : B[0], ye = (Pe) => {
      te ? L?.({ model: S, effort: Pe }) : p("normal", "chatgpt", { chatgpt_model: S, chatgpt_effort: Pe });
    };
    return t.jsxs("div", { children: [t.jsxs(Qe, { "data-plan-row": true, disabled: F, onSelect: (Pe) => {
      if (B.length > 1) {
        Pe.preventDefault();
        const Ee = Pe.currentTarget;
        requestAnimationFrame(() => {
          Ee.isConnected && Ee.nextElementSibling?.querySelector("[role=slider]")?.focus();
        });
      }
      ye(Te);
    }, className: "flex min-h-11 cursor-pointer items-center justify-between gap-2 px-3 text-sm font-medium", children: [t.jsx("span", { children: te ? `Claude ${vt(S)}` : `ChatGPT ${It(S)}` }), Ge && t.jsx(it, { className: "h-4 w-4 shrink-0 text-brandMaroon", "aria-hidden": "true" })] }), Ge && !F && B.length > 1 && t.jsx(lo, { model: te ? vt(S) : S, efforts: B, value: Te, onChange: ye })] }, `${te ? "claude" : "chatgpt"}-${S}`);
  }, Ke = t.jsxs(bn, { modal: false, onOpenChange: (S) => {
    S && K(ge || !!d), S && s && T();
  }, children: [t.jsx(vn, { asChild: true, children: t.jsxs("button", { type: "button", ref: z, id: f, className: b && w === "canvas" ? "flex min-h-8 items-center gap-1 rounded-lg px-2 text-[#091E42] hover:bg-[var(--bg-sidebar-hover)]" : w === "library" ? "flex items-center gap-1.5 rounded-lg border border-brandMaroon bg-white px-2 py-1 text-brandMaroon hover:bg-[var(--bg-sidebar-hover)]" : `flex items-center gap-2 rounded-lg border px-2 py-1 transition-colors ${M.triggerClassName} ${oe ? "max-sm:gap-1 max-sm:px-1.5" : ""}`, title: re ? be : "Model effort", "aria-label": re ? be : `Select model effort, current: ${ue && !ne ? "AnswerThis " : ""}${be}${X ? `, ${X}` : ""}`, children: [W ? t.jsx(Dt, {}) : ne ? t.jsx(Gt, {}) : re ? t.jsx(Wt, { className: "h-4 w-4", "aria-hidden": "true" }) : b && w === "canvas" ? null : g ?? (w === "library" ? t.jsx(Wt, { className: "h-4 w-4", "aria-hidden": "true" }) : t.jsx(pt, { className: "h-4 w-4", "aria-hidden": "true" })), t.jsx("span", { className: b && w === "canvas" ? `font-Geist text-[13px] font-medium ${oe ? "max-sm:hidden" : ""}` : w === "library" ? "font-Geist text-xs font-bold" : `font-Geist text-[12px] font-bold ${k || Se ? "max-sm:hidden" : "max-[380px]:hidden"}`, children: be }), X && t.jsx("span", { className: "hidden border-l border-[#DFE1E6] pl-1.5 text-xs font-medium capitalize text-[#505F79] sm:inline", children: X }), oe && t.jsxs("span", { className: "flex flex-col items-start font-Geist text-xs font-semibold capitalize sm:hidden", children: [t.jsx("span", { className: "max-w-12 truncate", children: oe }), X && t.jsx("span", { className: "text-[11px] font-medium leading-3 text-[#505F79]", children: X })] }), t.jsx(br, { name: "chevronDown", size: 16, className: oe ? "max-sm:hidden" : "text-current" })] }) }), t.jsxs(yn, { align: "end", className: b ? "max-h-[var(--radix-dropdown-menu-content-available-height)] w-[280px] max-w-[calc(100vw-16px)] overflow-y-auto rounded-lg border-[#E6EBF2] p-2 font-Geist text-[#091E42] shadow-[0_3px_8px_rgba(9,30,66,0.10)]" : "max-h-[var(--radix-dropdown-menu-content-available-height)] w-56 overflow-y-auto", onCloseAutoFocus: (S) => {
    fe && S.preventDefault();
  }, children: [He.filter((S) => !b || S !== "instant").map(ke), b && t.jsx("div", { className: "my-1 border-t border-[#E9E5E6]" }), b && !I && t.jsxs(Qe, { "aria-expanded": I, "aria-label": $ ? `More models ${De}` : void 0, onSelect: (S) => {
    S.preventDefault();
    const B = S.target.closest("[role=menu]");
    K(true), B && requestAnimationFrame(() => {
      if (!B.isConnected) return;
      (B.querySelector("[data-plan-row]:not([data-disabled])") ?? B).focus();
    });
  }, className: "flex h-10 cursor-pointer items-center gap-2 px-3 text-sm font-medium", children: [t.jsxs("span", { className: "flex -space-x-2", children: [n && t.jsx(Ze, { children: t.jsx(Dt, {}) }), Q && t.jsx(Ze, { children: t.jsx(Gt, {}) })] }), t.jsx("span", { className: "flex-1", children: "More models" }), t.jsx(ta, { "aria-hidden": true, className: "h-4 w-4 text-[#6B778C]" })] }), I && !x && Z.length > 0 && t.jsxs(ya, { "aria-label": "Claude", children: [t.jsx(ja, { className: "px-3 text-xs text-[#505F79]", children: "Claude \xB7 Connected" }), q && We(q, true), Z.filter((S) => S !== q).map((S) => We(S, true))] }), I && ae && t.jsxs(Qe, { "data-plan-row": true, disabled: !A, "aria-label": A ? `${se} Claude` : void 0, onSelect: () => ce(y?.id ?? null), className: "flex min-h-10 cursor-pointer items-center gap-1 px-3 data-[disabled]:opacity-90", children: [t.jsx(Ze, { children: t.jsx(Dt, {}) }), A ? t.jsxs(t.Fragment, { children: [t.jsx("span", { className: "flex-1 text-sm font-medium", children: "Claude" }), t.jsx("span", { className: "rounded-lg border border-[#DBE1EA] px-3 py-1 text-[13px] font-medium shadow-sm", children: se })] }) : t.jsx(Qt, { label: "Claude", description: o ?? (l?.status === "limited" ? Is(l) ?? "Plan limit reached" : x ? "Unavailable with documents" : "Connection unavailable") })] }), I && Q && (ae || Z.length > 0) && t.jsx("div", { className: "my-1 border-t border-[#E9E5E6]" }), b && I && !x && t.jsxs(ya, { "aria-label": "ChatGPT", children: [$ && t.jsxs(ja, { className: "px-3 text-xs text-[#505F79]", children: ["ChatGPT", H ? ` ${H}` : "", " \xB7 Connected"] }), $ && ut.map((S) => We({ name: S, efforts: ee }, false))] }), Q && I && (!$ || x) && t.jsxs(Qe, { "data-plan-row": true, disabled: x || j, "aria-label": x ? void 0 : De, onSelect: (S) => {
    if (P) {
      ce("chatgpt");
      return;
    }
    S.preventDefault(), T();
  }, className: "flex min-h-10 cursor-pointer items-center gap-1 px-3", children: [t.jsx(Ze, { children: t.jsx(Gt, {}) }), x || !P ? t.jsx(Qt, { label: x ? "More models" : De, description: x ? Ds : void 0 }) : t.jsxs(t.Fragment, { children: [t.jsx("span", { className: "flex-1 text-sm font-medium", children: "ChatGPT" }), t.jsx("span", { className: "rounded-lg border border-[#DBE1EA] px-3 py-1 text-[13px] font-medium shadow-sm", children: P.status === "pending" ? "Continue" : P.status === "needs_reconnect" ? "Reconnect" : "Connect" })] })] }), b && He.includes("instant") && ke("instant")] })] });
  return t.jsxs(t.Fragment, { children: [Ke, typeof fe == "number" && A && t.jsx(gn, { returnFocus: z, onClose: () => ce(null) }), t.jsx(jn, { open: fe === "chatgpt" && !!s && P !== null, reconnect: P?.status === "needs_reconnect", onClose: () => {
    ce(null), T();
  }, returnFocus: z }, y?.id)] });
}
const uo = { uploading: "Uploading\u2026", reading: "Reading\u2026", ready: "Ready", error: "Not ready" }, Ba = { uploading: "Uploading this file", reading: "Reading this file so it is ready when you send", ready: "Ready to use in your question", error: "This file could not be prepared yet." }, po = "It will be retried when you send.", os = { uploading: "text-gray-600", reading: "text-gray-600", ready: "text-emerald-700", error: "text-red-700" };
function ls({ phase: e, message: a, retryable: r }) {
  if (e !== "error") return Ba[e];
  if (r === false) return a ?? "This file can\u2019t be used. Attach a different file.";
  const s = a ? `This file could not be prepared: ${a}${a.endsWith(".") ? "" : "."}` : Ba.error;
  return r ? `${s} ${po}` : s;
}
function cs(e) {
  return e.phase === "error" && e.retryable === false ? "Couldn\u2019t read this file" : uo[e.phase];
}
function ds({ phase: e, size: a }) {
  return e === "ready" ? t.jsx(it, { size: a, className: "shrink-0", "aria-hidden": true }) : e === "error" ? t.jsx(sn, { size: a, className: "shrink-0", "aria-hidden": true }) : t.jsx(fr, { size: a, className: "shrink-0 animate-spin", "aria-hidden": true });
}
function Jo({ status: e, size: a = 12 }) {
  const r = ls(e);
  return t.jsxs("span", { className: `inline-flex shrink-0 ${os[e.phase]}`, title: r, role: "status", children: [t.jsx(ds, { phase: e.phase, size: a }), t.jsxs("span", { className: "sr-only", children: [cs(e), ". ", r] })] });
}
function Qo({ status: e }) {
  const a = ls(e);
  return t.jsxs("span", { className: `flex min-w-0 max-w-full flex-col text-xs ${os[e.phase]}`, role: "status", children: [t.jsxs("span", { className: "inline-flex items-center gap-1", children: [t.jsx(ds, { phase: e.phase, size: 12 }), cs(e)] }), e.phase === "error" && t.jsx("span", { className: "break-words", children: a })] });
}
const mo = { plagiarism: { min: 100, max: 45e4 }, ai: { min: 300, max: 45e4 } }, Zo = (e) => e < 25 ? "low" : e < 75 ? "medium" : "high", xo = (e) => Number(Math.min(100, Math.max(0, e)).toFixed(1)), el = (e) => e ? `${e} matched ${e === 1 ? "passage" : "passages"} could not be highlighted in the text; the similarity score still counts ${e === 1 ? "it" : "them"}.` : null, tl = { low: "var(--status-success)", medium: "var(--status-pending)", high: "var(--status-error)" };
function al(e) {
  return e.replace(/<span[^>]*class="[^"]*citation[^"]*"[^>]*>.*?<\/span>/gi, " ").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
function da(e, a) {
  const r = e.length, { min: s, max: i } = mo[a], n = s - r;
  if (n > 0) return `Add ${n} more ${n === 1 ? "character" : "characters"} (${r}/${s}) before analyzing.`;
  if (r > i) return `Remove ${r - i} characters to stay within the ${i.toLocaleString()}-character limit.`;
  const o = e.match(/\S+/g)?.length ?? 0;
  return a === "ai" && o < 50 ? `Add ${50 - o} more ${50 - o === 1 ? "word" : "words"} (${o}/50) before analyzing.` : null;
}
function rl(e, a) {
  return da(e, a) ?? `${e.length.toLocaleString()} characters. Ready to analyze.`;
}
const ho = { quotes: true, references: true, shortMatches: true }, fo = (e) => e.trim().match(/\S+/g)?.length ?? 0;
function sl(e, a) {
  let r = e;
  return a.references && (r = r.replace(/(?:^|\n)\s*(?:#{1,6}\s*)?(?:references|bibliography|works cited)\s*:?\s*(?:\n|$)[\s\S]*$/i, "")), a.quotes && (r = r.replace(/“[^”]*”|"[^"\n]*(?:\n[^"\n]*)*"|‘[^’]*’/g, " ").replace(/(^|\s)'[^'\n]+'(?=\s|[.,;:!?]|$)/g, "$1 ")), r.replace(/[ \t]+/g, " ").trim();
}
function qa(e) {
  const a = e.provider === "pangram", r = e.provider === "originality", s = (n) => typeof n == "number" && Number.isFinite(n) && n >= 0 && n <= 1, i = (n) => typeof n == "number" && s(n / 100);
  if (!Number.isFinite(e.score) || r && (typeof e.input != "string" || !["Human", "Mixed", "AI"].includes(e.classification ?? "") || !i(e.ai_percentage) || !i(e.human_percentage) || Math.abs(e.score - e.human_percentage) > 1e-3 || Math.abs(e.ai_percentage + e.human_percentage - 100) > 0.01) || a && (!["Human", "Mixed", "AI"].includes(e.classification ?? "") || !s(e.fraction_human) || !s(e.fraction_ai) || !s(e.fraction_ai_assisted) || Math.abs(e.score - e.fraction_human * 100) > 1e-3 || Math.abs(e.fraction_human + e.fraction_ai + e.fraction_ai_assisted - 1) > 0.015) || !Array.isArray(e.sentences) || e.sentences.some((n) => typeof n.text != "string" || (r ? !s(n.ai_score) || !!(e.input && n.text) && (!Number.isInteger(n.startIndex) || !Number.isInteger(n.endIndex) || n.startIndex < 0 || n.endIndex <= n.startIndex || n.endIndex > e.input.length || e.input.slice(n.startIndex, n.endIndex) !== n.text) : a ? !["Human", "Mixed", "AI"].includes(n.classification ?? "") || !["Human Written", "AI-Generated", "AI-Assisted", "Lightly AI-Assisted", "Moderately AI-Assisted", "Heavily AI-Assisted"].includes(n.label ?? "") || !["High", "Medium", "Low"].includes(n.confidence ?? "") || !s(n.ai_assistance_score) : !Number.isFinite(n.score)))) throw new Error("The AI detector returned an invalid result.");
  return e;
}
const Va = (e) => Number.isFinite(e.score) && typeof e.url == "string" && (e.unlocated_phrases === void 0 || Array.isArray(e.unlocated_phrases) && e.unlocated_phrases.every((a) => typeof a == "string")) && Array.isArray(e.plagiarismFound) && e.plagiarismFound.every((a) => typeof a.sequence == "string"), go = (e) => typeof e?.has_project == "boolean" && Number.isInteger(e.papers) && Number.isInteger(e.unreadable);
function nl(e) {
  const a = e?.leave_out;
  return a && ["quotes", "references", "shortMatches"].every((r) => typeof a[r] == "boolean") ? a : ho;
}
function Ha(e, a = false) {
  if (!e.result || !Number.isFinite(e.result.score) || e.warnings !== void 0 && (!Array.isArray(e.warnings) || !e.warnings.every((n) => typeof n == "string")) || !Array.isArray(e.sources) || !e.sources.every(Va)) throw new Error("The plagiarism checker returned an invalid result.");
  const { library_matches: r, library_checked: s } = e;
  return !a && r === void 0 && s === void 0 || Array.isArray(r) && r.every((n) => Va(n) && typeof n.paper_id == "string") && go(s) ? e : { ...e, library_matches: void 0, library_checked: void 0, library_truncated: void 0, library_failed: true };
}
function il(e, a) {
  return e.flatMap((r) => {
    const s = aa(a, r.text, r.startIndex), i = s ? a.slice(s.start, s.end) : r.text;
    let n = s?.start ?? 0;
    return i.split(/\n+/).map((o) => o.trim()).filter(Boolean).map((o) => {
      if (!r.classification && r.ai_score === void 0 || !s) return { ...r, text: o };
      const l = a.indexOf(o, n);
      return n = l + o.length, { ...r, text: o, startIndex: l, endIndex: n };
    });
  });
}
function bo(e, a) {
  const { startIndex: r, endIndex: s } = e;
  if (r === void 0 || s === void 0 || a.slice(r, s) !== e.text) return { text: e.text };
  for (let i = wn; ; i *= 2) {
    const n = Math.max(0, r - i), o = a.slice(n, s + i);
    if (a.indexOf(o) === a.lastIndexOf(o)) return { text: e.text, prefix: a.slice(n, r), suffix: a.slice(s, s + i) };
  }
}
function ol(e, a, r) {
  const { startIndex: s, endIndex: i } = e, n = r && s !== void 0 && i !== void 0 && a.slice(s, i) === e.text ? r(s, i) : null;
  return n ? { anchor: { text: e.text }, range: n } : { anchor: bo(e, a) };
}
const ll = { validate: qa, save: ({ input: e, sentences: a, ...r }, s) => {
  let i = 0;
  return { ...r, sentences: a.map(({ text: n, ...o }) => {
    let l = o.startIndex !== void 0 && s.slice(o.startIndex, o.endIndex) === n ? o.startIndex : s.indexOf(n, i);
    return l < 0 && (l = s.indexOf(n)), l < 0 ? { ...o, at: null } : (i = l + n.length, { ...o, at: nr(s, l, i) });
  }) };
}, load: (e, a) => {
  const { sentences: r, ...s } = e;
  return qa({ ...s, input: "", sentences: r.map(({ at: i, ...n }) => {
    const o = rr(i, a.length, (l, d) => a.slice(l, d));
    return { ...n, text: sr(i, a), ...(n.classification || n.ai_score !== void 0) && { startIndex: o?.from, endIndex: o?.to } };
  }) });
} };
function us(e, a) {
  return a.startIndex >= 0 && a.endIndex > a.startIndex && a.endIndex <= e.length && e.slice(a.startIndex, a.endIndex) === a.sequence ? { start: a.startIndex, end: a.endIndex } : aa(e, a.sequence, a.startIndex);
}
const Wa = (e, a) => ({ ...e, plagiarismFound: e.plagiarismFound.map(({ sequence: r, sourceExcerpt: s, ...i }) => {
  const n = us(a, { ...i, sequence: r });
  return { ...i, at: n && nr(a, n.start, n.end) };
}) }), Ka = (e, a) => ({ ...e, plagiarismFound: e.plagiarismFound.map(({ at: r, ...s }) => {
  const i = rr(r, a.length, (n, o) => a.slice(n, o));
  return { ...s, startIndex: i?.from ?? s.startIndex, endIndex: i?.to ?? s.endIndex, sequence: sr(r, a) };
}) }), cl = { validate: (e) => Ha(e), save: (e, a) => ({ ...e, text: "", indexes: [], similarWords: [], citations: [], sources: e.sources.map((r) => Wa(r, a)), library_matches: e.library_matches?.map((r) => Wa(r, a)) }), load: (e, a) => {
  const r = e;
  return Ha({ ...r, sources: r.sources.map((s) => Ka(s, a)), library_matches: r.library_matches?.map((s) => Ka(s, a)) });
} }, ps = (e) => Math.round(Math.min(100, Math.max(0, e))), ms = (e) => e >= 75 ? "Human" : e >= 50 ? "Mixed" : "AI", vo = (e) => e.ai_score !== void 0 ? 100 * (1 - e.ai_score) : e.score, Ya = (e) => e.classification ?? ms(vo(e)), dl = (e) => e.ai_score !== void 0 ? `Sentence AI score: ${e.ai_score.toFixed(2)} (0\u20131).` : e.label ? `${e.label} \xB7 ${e.confidence} confidence.` : `Sentence human score: ${ps(e.score)}%.`, ul = (e) => e.classification ?? ms(e.score), pl = (e) => e === "Human" ? "Likely human-written" : e === "Mixed" ? "AI-assisted or mixed" : "Likely AI-written";
function ml(e) {
  if (!e.length) return null;
  const a = Math.round(100 * e.filter((s) => Ya(s) === "Human").length / e.length), r = Math.round(100 * e.filter((s) => Ya(s) === "Mixed").length / e.length);
  return { Human: a, Mixed: Math.min(100 - a, r), AI: Math.max(0, 100 - a - r) };
}
const Zt = (e) => e.source === "library" && "paper_id" in e, Xa = (e) => Zt(e) ? `library:${e.paper_id}` : e.url;
function xl(e, a, r) {
  return [...e.sources, ...e.library_matches ?? []].flatMap((i, n) => i.is_excluded ? [] : i.plagiarismFound.flatMap((o, l) => {
    const d = o.sequence.trim();
    if (!d || r && fo(d) < 8) return [];
    const h = us(a, o);
    return [{ id: `${n}:${l}`, source: i, text: h ? a.slice(h.start, h.end) : d, start: h?.start ?? null, end: h?.end ?? null, excerpt: o.sourceExcerpt }];
  }));
}
function xs(e, a) {
  const r = [...a.matchAll(/\S+/g)];
  if (!r.length) return 0;
  if (e.some((i) => i.start === null)) throw new Error("A returned match could not be located in the checked text. The filtered score cannot be calculated.");
  const s = r.filter((i) => e.some((n) => i.index < n.end && i.index + i[0].length > n.start));
  return ps(100 * s.length / r.length);
}
const hs = (e, a, r, s) => r.length === a ? xo(e) : xs(r, s);
function hl(e, a, r) {
  const s = e.sources.reduce((i, n) => i + n.plagiarismFound.length, 0);
  if (e.sources.some((i) => i.unlocated_phrases?.length) && (a.length !== s || a.some((i) => Zt(i.source)))) throw new Error("Some provider matches have no highlights. The filtered score cannot be calculated.");
  return a.some((i) => Zt(i.source)) ? xs(a, r) : hs(e.result.score, s, a, r);
}
function fl(e, a, r) {
  if (e.unlocated_phrases?.length) throw new Error("Some matches from this source have no highlights. Its coverage cannot be calculated.");
  const s = Xa(e);
  return hs(e.score, e.plagiarismFound.length, a.filter((i) => Xa(i.source) === s), r);
}
const Ja = (e, a = "") => `${e} ${a}${e === 1 ? "paper" : "papers"}`;
function gl(e) {
  const a = e.library_checked;
  return a ? [!a.has_project || a.papers === 0 ? "No library papers to compare" : `Compared with ${Ja(a.papers, "library ")}`, a.unreadable > 0 && `${Ja(a.unreadable)} you can't read ${a.unreadable === 1 ? "was" : "were"} skipped`, e.library_truncated && "Library check was cut short"].filter((r) => !!r) : [];
}
function bl(e) {
  const a = [e.quotes && "Quotes", e.references && "the references section", e.shortMatches && "matches under 8 words"].filter(Boolean);
  return a.length ? `${a.join(", ").replace(/, ([^,]*)$/, " and $1")} were left out.` : "";
}
function Qa(e) {
  try {
    const a = new URL(e);
    return ["http:", "https:"].includes(a.protocol) ? a.href : void 0;
  } catch {
    return;
  }
}
function vl(e, a) {
  const r = Qa(e);
  if (!r) return;
  let s = null;
  try {
    const i = new URL(r);
    i.hostname.replace(/^dx\./, "") === "doi.org" && (s = decodeURIComponent(i.pathname.slice(1)).toLowerCase());
  } catch {
    return;
  }
  return a.find((i) => Qa(i.url) === r || s && typeof i.doi == "string" && i.doi.replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "").toLowerCase() === s);
}
function Rt(e, a) {
  return ie.isAxiosError(e) ? new Error(e.response?.data?.message ?? e.message) : e instanceof Error ? new Error(e.message) : new Error(a);
}
async function yl(e, a, r) {
  const s = or(), i = da(e, "plagiarism");
  if (i) throw new Error(i);
  const n = { text: e, ...a && { compare_library: true, document_id: a } }, o = JSON.stringify(n), l = r?.begin(o);
  try {
    const d = await ie.post(`${Ie}/writer/check-plagiarism`, { ...n, ...l?.fields }, { ...ir(s) });
    return l?.observe(d.data.check, false), d.data.data || d.data;
  } catch (d) {
    throw fs(l, d), Rt(d, "Failed to check plagiarism");
  }
}
async function jl(e, a, r) {
  const s = or(), i = da(e, "ai");
  if (i) throw new Error(i);
  const n = { text: e, ...r }, o = JSON.stringify(n), l = a?.begin(o);
  try {
    const d = await ie.post(`${Ie}/writer/check-ai-content`, { ...n, ...l?.fields }, { ...ir(s) });
    return l?.observe(d.data.check, false), d.data.data || d.data;
  } catch (d) {
    throw fs(l, d), Rt(d, "Failed to check AI content");
  }
}
function fs(e, a) {
  ie.isAxiosError(a) && e?.observe(a.response?.data?.check, a.response?.data?.retryable === true);
}
async function wl(e) {
  try {
    const a = await ie.get(`${Ie}/writer/originality-check/${encodeURIComponent(e)}`, { withCredentials: true });
    return { check: a.data.check, data: a.data.data ?? null };
  } catch (a) {
    throw Rt(a, "Could not load this check");
  }
}
async function _l(e, a, r) {
  const s = new Date(r ?? "");
  try {
    return (await ie.post(`${Ie}/writer/originality-check/${encodeURIComponent(e)}/draft`, { ...a && { project_id: a }, utc_offset_minutes: -(Number.isNaN(s.getTime()) ? /* @__PURE__ */ new Date() : s).getTimezoneOffset() }, { withCredentials: true })).data.document;
  } catch (i) {
    throw Rt(i, "Could not open the checked text");
  }
}
export { Xa as $, al as A, da as B, Zn as C, wl as D, Do as E, rl as F, ol as G, jl as H, yl as I, Ma as J, fo as K, mo as L, Xo as M, ps as N, Re as O, Ho as P, ml as Q, bo as R, Qo as S, Wo as T, dl as U, ll as V, qa as W, il as X, nl as Y, sl as Z, xl as _, Bo as a, hl as a0, gl as a1, tl as a2, bl as a3, Zt as a4, cl as a5, Nn as a6, Zo as a7, Ha as a8, vl as a9, fl as aa, xe as ab, Ta as ac, Nt as ad, Pa as ae, zi as af, Ui as ag, $r as ah, Ir as ai, Or as aj, ra as ak, En as al, ot as am, Jo as an, Oo as ao, Uo as ap, el as aq, _l as ar, qi as as, Go as b, Xt as c, $t as d, ka as e, Tt as f, Un as g, zn as h, Vo as i, Yt as j, me as k, ii as l, Mi as m, ei as n, Yn as o, li as p, Ko as q, ul as r, Ne as s, qo as t, zo as u, pl as v, vo as w, Ya as x, Qa as y, xo as z };
