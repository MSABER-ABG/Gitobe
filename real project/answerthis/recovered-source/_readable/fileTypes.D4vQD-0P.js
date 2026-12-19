import { cF as ie, fr as Je, fs as Dt, ft as Rt, fu as It, j as t, fv as At, fj as Ne, fw as Ce, fx as re, ew as _t, dS as Ye, fy as Ot, fz as it, fA as We, fB as we, C as Le, dV as Lt, fC as ge, fe as $t, B as Ee, fD as Mt, bj as Bt, fE as Ut, fF as ee, fG as Se, fH as Qt, fI as ot, fJ as xe, E as $e, a as Gt, c as Ht, b as Jt, fK as tt, A as ne, fL as Yt, fM as je, D as Wt, e as qt, g as zt, fN as Vt } from "./index.B4KJdnIm.js";
import { u as Kt } from "./useFilterOpened.BskHtu0y.js";
import { r as p, w as st, b0 as Xt, aH as Zt } from "./utils.B3KshGJL.js";
import { S as es, a as ts, b as ss } from "./sheet.jU_FYtnh.js";
import { u as qe } from "./useIsMobile.DBACiKZV.js";
import { c as U, f as as, D as ct, a as dt, b as ut } from "./dropdown-menu.CmGA4bIr.js";
import { G as ns } from "./citationStyleControl.B-ISBTX3.js";
import { S as rs, a as ls, b as is, c as os, d as cs } from "./select.DdhLulEy.js";
import { a as ze, s as Ve } from "./onboardingSession.BvFeQ556.js";
import { u as ds } from "./backStack.0vqtxsY3.js";
function Fe(e) {
  const { database: s, researchPapersFilter: a, ...n } = Je(e.fields), u = Dt(s), m = Rt(a);
  return { ...e, fields: { hideRetracted: false, ...n, ...u && { database: u }, ...m && { researchPapersFilter: m } } };
}
async function us() {
  return ((await ie.get("/filter-presets")).data.presets ?? []).map(Fe);
}
async function ps(e, s) {
  const a = await ie.post("/filter-presets", { name: e, fields: Je(s) });
  return Fe(a.data.preset);
}
async function at(e, s, a) {
  const n = await ie.put(`/filter-presets/${e}`, { name: s, fields: Je(a) });
  return Fe(n.data.preset);
}
async function ms(e) {
  await ie.delete(`/filter-presets/${e}`);
}
async function fs(e) {
  const s = await ie.put(`/filter-presets/${e}/default`);
  return Fe(s.data.preset);
}
async function xs() {
  await ie.delete("/filter-presets/default");
}
const Me = (e) => It({ queryKey: ["filterPresets", e], queryFn: us, staleTime: 3e4, retry: false, networkMode: "always", refetchOnWindowFocus: false, refetchOnReconnect: false });
function hs(e, s, a) {
  const { queryKey: n } = Me(s);
  e.cancelQueries({ queryKey: n, exact: true }), e.setQueryData(n, (u) => a(u ?? []));
}
function bs({ children: e, onClose: s, onOpenAutoFocus: a, onCloseAutoFocus: n }) {
  const u = qe();
  return t.jsx(es, { open: true, onOpenChange: (m) => !m && s(), children: t.jsxs(ts, { side: u ? "bottom" : "right", onOpenAutoFocus: a, onCloseAutoFocus: n, showCloseButton: false, "aria-describedby": void 0, overlayClassName: "research-filter-overlay z-[1100] bg-[rgba(24,19,43,0.3)] duration-150", className: `z-[1100] gap-0 p-0 border-[#EBEDF0] shadow-[0px_2.08px_8px_1px_rgba(0,77,167,0.10)] flex flex-col ${u ? "max-h-[85dvh] rounded-t-[16px] overflow-hidden duration-300" : "h-full w-[500px] max-w-full sm:max-w-full"}`, children: [t.jsx(ss, { className: "sr-only", children: "Search filters" }), e] }) });
}
function de(e, s) {
  const a = nt(e), n = nt(s);
  if (a || n) return a === "Enter each year with four digits." || n === "Enter each year with four digits." ? "Enter each year with four digits." : "Enter a valid publication date.";
  if (e && s && gs(e) > js(s)) return "The end date must be on or after the start date.";
}
function nt(e) {
  if (!e) return;
  const s = e.match(/^(\d+)/), a = s ? Number(s[1]) : NaN;
  if (!s || s[1].length !== 4 || a < 1e3) return "Enter each year with four digits.";
  const n = e.match(/^(\d{4})(?:-(\d{2}))?$/);
  if (n) {
    const b = n[2] ? Number(n[2]) : void 0;
    return b === void 0 || b >= 1 && b <= 12 ? void 0 : "Enter a valid publication date.";
  }
  const u = e.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!u) return "Enter a valid publication date.";
  const [, m, f, c] = u, r = Number(f), l = Number(c), i = new Date(Date.UTC(Number(m), r, 0)).getUTCDate();
  if (r < 1 || r > 12 || l < 1 || l > i) return "Enter a valid publication date.";
}
const gs = (e) => e.length === 4 ? `${e}-01-01` : e.length === 7 ? `${e}-01` : e, js = (e) => e.length === 4 ? `${e}-12-31` : e.length === 7 ? `${e}-31` : e, Te = [...At.map((e) => ({ label: e.label, items: e.items.map((s) => ({ ...s, kind: "paper" })), lookups: "lookups" in e && e.lookups })), { label: "Web", items: [{ id: "internet", label: "Internet", kind: "database" }] }], Ke = (e) => Te.filter((s) => e || !s.lookups), ys = (e) => Ke(e).reduce((s, a) => s + a.items.length, 0);
function W(e, s) {
  return s.kind === "database" ? (e.database ?? []).includes(s.id) : ue(e).has(s.id);
}
function vs(e, s) {
  const a = e.database === void 0 ? he(e, pt(e)) : e, n = new Set(a.database ?? []);
  return n.has(s) ? n.delete(s) : n.add(s), { ...a, database: [...n] };
}
const Ss = ["semantic_scholar", "openalex", "pubmed", "clinicaltrials"];
function ue(e) {
  if (e.database === void 0 || e.database.includes("research papers")) {
    const s = e.researchPapersFilter === void 0 ? Ss : e.researchPapersFilter;
    return new Set(s.map(Ne).filter((a) => a !== void 0));
  }
  return new Set(e.database.map(Ne).filter((s) => s !== void 0));
}
function pt(e) {
  return [...ue(e)];
}
function Ns(e, s) {
  const a = new Set(e.database ?? []);
  for (const n of a) Ne(n) && a.delete(n);
  return s ? a.add("research papers") : a.delete("research papers"), [...a];
}
function he(e, s) {
  return { ...e, database: Ns(e, s.length > 0), researchPapersFilter: s };
}
function Cs(e, s) {
  return ue(e).has(s);
}
function ws(e, s) {
  const a = ue(e);
  return a.delete(s) ? he(e, [...a]) : e;
}
function ha(e) {
  if ((e.database ?? []).includes("research papers")) return he(e, []);
  const a = [...ue(e)], n = a.length ? a : [..._t];
  return he(e, n);
}
function Es(e, s) {
  const a = ue(e);
  return a.has(s) ? a.delete(s) : a.add(s), he(e, [...a]);
}
function Pe(e, s) {
  return s.kind === "paper" ? Es(e, s.id) : vs(e, s.id);
}
const mt = (e) => {
  const s = e === "exa" ? "internet" : e;
  return Te.flatMap((a) => a.items).find((a) => a.id === s);
};
function ba(e, s) {
  const a = mt(s);
  return !!a && W(e, a);
}
function ga(e, s) {
  return s.reduce((a, n) => {
    const u = mt(n);
    return u && !W(a, u) ? Pe(a, u) : a;
  }, e);
}
function Ps(e) {
  return Te.flatMap((s) => s.items).filter((s) => W(e, s)).length;
}
const Be = ["article", "review", "conference"];
function ft(e) {
  return re(e).every((s) => Be.includes(s)) && !Cs(e, "arxiv") && !(e.database ?? []).includes("internet");
}
function ks(e) {
  if (ft(e)) return Ce(e, [...re(e), "preprint"]);
  const s = re(e).filter((n) => Be.includes(n)), a = ws(Ce(e, s.length ? s : Be), "arxiv");
  return { ...a, database: (a.database ?? []).filter((n) => n !== "internet") };
}
const Ue = [{ value: "abstract", label: "Abstracts only", description: "Cite papers from their abstracts; read a paper's full text when you ask for it" }, { value: "oa_pdf_abstracts", label: "Open-access full texts + abstracts", description: "Search abstracts first, then read free full texts when more detail is needed" }, { value: "upload", label: "Full texts + my uploads", description: "Search abstracts first, read key full texts, then ask you to upload missing PDFs" }];
function Qe(e) {
  return e?.sourceMode === "oa_pdf" ? "oa_pdf_abstracts" : e?.sourceMode ?? (e?.pdfOnly ? "upload" : void 0);
}
function Fs(e, s) {
  return Qe(e) ?? s;
}
const xt = () => Ye()?.user?.default_source_mode ?? "abstract", Ts = (e) => Ue.find((s) => s.value === e)?.label ?? e;
function ht(e) {
  return { startDate: de(e.startDate) ? "" : e.startDate, endDate: de(e.endDate) ? "" : e.endDate };
}
function Ds(e, s, a = true) {
  const n = Ot(e), { startDate: u, endDate: m } = ht(n), f = [], c = (i, b, x) => f.push({ id: i, label: b, remove: x });
  if (u || m) {
    const i = u && !m ? `Since ${u.slice(0, 4)}` : u ? `${u} \u2013 ${m}` : `Until ${m.slice(0, 4)}`;
    c("dates", i, (b) => ({ ...b, startDate: "", endDate: "" }));
  }
  n.minCitationCount && c("citations", `${n.minCitationCount}+ citations`, (i) => ({ ...i, minCitationCount: 0 }));
  const r = n.journalQuality ?? s.journalQuality ?? [];
  if (r.length && !r.includes("Q4") && c("quality", r.length === 1 ? r[0] : `\u2264Q${r.length}`, (i) => ({ ...i, journalQuality: ["Q1", "Q2", "Q3", "Q4"] })), n.publicationTypes?.length) {
    const i = re(n), b = i.length <= 2 ? i.map((x) => it.find((o) => o.id === x)?.label ?? x).join(", ") : `${i.length} publication types`;
    c("publicationTypes", b, (x) => Ce(x, null));
  }
  n.publicationTypeMode === "specific" && c("publicationMode", "Verified specific forms", (i) => Ce(i, i.publicationTypes, "broad"));
  for (const [i, b] of [["fieldsOfStudy", We], ["paperLanguages", we]]) for (const x of n[i] ?? []) c(`${i}:${x}`, b.find((o) => o.value === x)?.label ?? x, (o) => ({ ...o, [i]: (o[i] ?? []).filter((g) => g !== x) }));
  n.journalIds?.length && c("journals", `${n.journalIds.length} ${n.journalIds.length === 1 ? "journal" : "journals"}`, (i) => ({ ...i, journalIds: [] }));
  for (const i of n.journalCountryCodes ?? []) c(`journalCountry:${i}`, `Journal location: ${i}`, (b) => ({ ...b, journalCountryCodes: (b.journalCountryCodes ?? []).filter((x) => x !== i) }));
  n.hideRetracted === false && c("retractions", "Including retracted papers", (i) => ({ ...i, hideRetracted: true }));
  for (const i of Te.flatMap((b) => b.items)) W(n, i) !== W(s, i) && c(`source:${i.id}`, `${W(n, i) ? "" : "Without "}${i.label}`, (b) => Pe(b, i));
  const l = Qe(n);
  return l && l !== Qe(s) && c("sourceMode", Ts(l), (i) => ({ ...i, sourceMode: s.sourceMode, pdfOnly: void 0 })), a && (n.targetWords != null && c("length", `${n.targetWords} words`, (i) => ({ ...i, targetWords: null })), n.tone && c("tone", `${n.tone[0].toUpperCase()}${n.tone.slice(1)}`, (i) => ({ ...i, tone: null })), n.citationStyle && c("citationStyle", n.citationStyle, (i) => ({ ...i, citationStyle: null })), n.doubleCheckCitations && c("doubleCheck", "Double-check citations", (i) => ({ ...i, doubleCheckCitations: false })), (n.numOfHeadings != null || n.customSections?.length) && c("structure", "Custom review structure", (i) => ({ ...i, numOfHeadings: null, numOfSubHeadings: null, customStructure: null, customSections: [] }))), f;
}
function bt(e) {
  const s = Ps(e), { startDate: a, endDate: n } = ht(e), u = a || n ? [a && `since ${a.slice(0, 4)}`, n && `until ${n.slice(0, 4)}`].filter(Boolean).join(" ") : "all years";
  return `Searching ${s} ${s === 1 ? "database" : "databases"}, ${u}.`;
}
const gt = 1, jt = 3e3, yt = "Enter a whole number from 1 to 3,000 words.";
function Xe(e) {
  if (e == null) return;
  const s = e >= gt && e <= jt;
  return Number.isInteger(e) && s ? void 0 : yt;
}
function vt(e, s = {}) {
  const a = new Set(pt(e));
  (e.database ?? []).filter((c) => c !== "research papers" && !Ne(c)).forEach((c) => a.add(c === "internet" ? "exa" : c)), !!(e.addedProjectIds?.length || e.addedPaperIds?.length || e.selectionMode === "all" || s.selected || s.projectIds?.length) && a.add("library");
  const u = e.selectionMode === "all" && e.selectionProjectId && e.selectionProjectId !== "all" ? e.selectionProjectId : void 0, m = /* @__PURE__ */ new Set([...e.addedProjectIds ?? [], ...s.projectIds ?? []]), f = m.size === 1 ? [...m][0] : void 0;
  return { sources: [...a], projectId: s.projectId ?? u ?? f };
}
async function Rs(e, s) {
  const a = new URLSearchParams({ sources: e.join(",") });
  return (await ie.get(`/api/search/filters/capabilities?${a}`, { signal: s })).data;
}
const Is = { semantic_scholar: "Papers across all fields", openalex: "Open catalogue, all fields", pubmed: "Biomedical and life sciences", cms_coverage: "National and local coverage decisions", cms_opps: "Outpatient payment rules", hta: "Cost and effectiveness appraisals", clinicaltrials: "US and international trials", isrctn: "UK-based trial registry", ctis: "EU clinical trials", fda_approvals: "Approved drugs and review documents", fda_device_decisions: "510(k), PMA and De Novo", fda_guidance: "Guidance documents", drug_labels: "Prescribing information", ema_medicines: "EU public assessment reports", ema_guidelines: "Scientific guidelines", pubchem: "Compound names, identifiers and structures", chembl: "Measured activity of molecules on targets", opentargets: "Target\u2013disease evidence and drugs", arxiv: "Not yet peer reviewed", internet: "News, reports and grey literature" };
function As({ group: e, draft: s, setDraft: a }) {
  const n = p.useId(), [u, m] = p.useState(false), f = e.items.filter((r) => W(s, r)).length, c = () => a((r) => e.items.reduce((l, i) => W(l, i) === (f === e.items.length) ? Pe(l, i) : l, r));
  return t.jsxs("div", { className: "border-b border-[var(--sidebar-border)] last:border-b-0", children: [t.jsxs("div", { className: "flex min-h-10 items-center gap-2 px-3 py-2", children: [t.jsx(Le, { "aria-label": e.label, checked: f === e.items.length ? true : f ? "indeterminate" : false, onCheckedChange: c, className: "filter-checkbox size-4 shrink-0 rounded-[4px] border-[#B3B9C4] data-[state=checked]:border-brandMaroon data-[state=checked]:bg-brandMaroon data-[state=indeterminate]:border-brandMaroon data-[state=indeterminate]:bg-brandMaroon" }), t.jsxs("button", { type: "button", "aria-label": `${e.label} databases`, "aria-expanded": u, "aria-controls": n, onClick: () => m((r) => !r), className: "flex min-w-0 flex-1 items-center gap-2 text-left text-[13px]", children: [t.jsx("span", { className: "flex-1 font-semibold text-[var(--sidebar-text-primary)]", children: e.label }), t.jsxs("span", { className: "text-[12px] text-[var(--text-inactive-tab)]", children: [f, " of ", e.items.length] }), t.jsx("img", { src: "/img/filters/section-chevron-down.svg", alt: "", className: u ? "rotate-180" : "" })] })] }), t.jsx("div", { id: n, hidden: !u, className: "border-t border-[var(--sidebar-border)]", children: e.items.map((r) => t.jsxs("label", { className: "flex min-h-10 cursor-pointer items-center gap-2.5 border-b border-[var(--sidebar-border)] px-3 py-2 text-[13px] last:border-b-0 text-[var(--sidebar-text-primary)] hover:bg-[var(--bg-hover)]", children: [t.jsx(Le, { "aria-label": r.label, checked: W(s, r), onCheckedChange: () => a((l) => Pe(l, r)), className: "filter-checkbox size-4 shrink-0 rounded-[4px] border-[#B3B9C4] data-[state=checked]:border-brandMaroon data-[state=checked]:bg-brandMaroon" }), t.jsxs("span", { className: "min-w-0 space-y-1", children: [t.jsx("span", { className: "block font-medium", children: r.label }), t.jsx("span", { className: "block text-[12px] font-normal leading-[1.8] text-[var(--sidebar-text-helper)]", children: Is[r.id] })] })] }, r.id)) })] });
}
function _s({ showLookups: e = true, groups: s = Ke(e), ...a }) {
  return t.jsx("div", { className: "overflow-hidden rounded-xl border border-[var(--sidebar-border)]", children: s.map((n) => t.jsx(As, { group: n, ...a }, n.label)) });
}
function St({ filters: e, setFilters: s, onBeforeUpgrade: a }) {
  const n = Ye(), u = n?.can("fulltext_modes") ?? false, m = Fs(e, xt()), f = !u && m !== "abstract" ? "abstract" : m, c = (l) => l !== "abstract" && !u, r = (l) => {
    if (c(l)) {
      a?.(), n?.openUpgradePopup("fulltext_modes");
      return;
    }
    s((i) => ({ ...i, sourceMode: l, pdfOnly: void 0 }));
  };
  return t.jsxs(rs, { value: f, onValueChange: (l) => r(l), children: [t.jsxs(ls, { "aria-label": "Read each paper", className: "h-9 w-full max-w-full gap-2 rounded-lg border-[var(--border-chrome)] bg-white text-[13px] font-normal text-[var(--text-inactive-tab)] shadow-none [&>svg]:hidden", children: [t.jsx(is, { children: Ue.find((l) => l.value === f)?.label }), t.jsx("img", { src: "/img/filters/section-chevron-down.svg", alt: "" })] }), t.jsx(os, { className: "z-[1200] max-w-[calc(100vw-2rem)]", onKeyDown: (l) => {
    l.key === "Enter" && l.target instanceof HTMLElement && l.target.matches('[role="option"][data-upgrade-locked]') && l.preventDefault();
  }, children: Ue.map((l) => t.jsxs(cs, { value: l.value, textValue: l.label, "data-upgrade-locked": c(l.value) || void 0, children: [t.jsxs("span", { className: "block", children: [l.label, c(l.value) ? " \xB7 Upgrade to Pro" : ""] }), t.jsx("span", { className: "block max-w-72 text-xs text-[var(--text-tertiary)]", children: l.description })] }, l.value)) })] });
}
async function Os(e, s = {}) {
  const a = new URLSearchParams({ sources: e.join(",") });
  return s.projectId && a.set("project_id", s.projectId), (await ze.get(`${Ve}/api/search/journals/capabilities?${a.toString()}`, { withCredentials: true, signal: s.signal })).data;
}
async function Ls(e, s = 10, a) {
  const n = new URLSearchParams({ q: e, limit: String(s) });
  return (await ze.get(`${Ve}/api/search/journals?${n.toString()}`, { withCredentials: true, signal: a })).data;
}
async function $s(e, s) {
  const a = new URLSearchParams({ ids: e.join(",") });
  return (await ze.get(`${Ve}/api/search/journals/lookup?${a.toString()}`, { withCredentials: true, signal: s })).data;
}
function Nt(e) {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(e) ?? e;
  } catch {
    return e;
  }
}
function Re(e) {
  const s = e.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(s)) return false;
  const a = Nt(s);
  return a !== s && a !== "Unknown Region";
}
function Ms({ filters: e, setFilters: s, libraryContext: a }) {
  const n = vt(e, a), u = n.sources.join(","), m = n.projectId ?? "", [f, c] = p.useState([]), [r, l] = p.useState("loading"), [i, b] = p.useState(null), [x, o] = p.useState(0), [g, S] = p.useState(""), [k, N] = p.useState([]), [j, w] = p.useState("idle"), [A, _] = p.useState(false), [H, D] = p.useState(false), [F, q] = p.useState(""), [J, z] = p.useState({ referenceVersion: null, names: {} }), [V, K] = p.useState(false), Q = (e.journalIds ?? []).join(","), C = J.referenceVersion === i ? J.names : {}, L = p.useId(), te = `journal-filter-search-${L}`, se = `journal-filter-results-${L}`, ae = `journal-country-code-${L}`, G = `journal-country-status-${L}`, $ = p.useRef(null);
  p.useEffect(() => {
    _(false), D(false);
  }, [m, u]), p.useEffect(() => {
    if (l("loading"), c([]), b(null), !u) {
      l("ready");
      return;
    }
    const d = new AbortController();
    return Os(u.split(","), { projectId: m || void 0, signal: d.signal }).then((v) => {
      d.signal.aborted || (c(v.sources ?? []), b(v.reference_version ?? null), l("ready"));
    }).catch(() => {
      d.signal.aborted || l("error");
    }), () => d.abort();
  }, [x, m, u]);
  const X = (d) => r === "ready" && !!u && u.split(",").every((v) => f.some((R) => R.source === v && R[d])), T = X("journal_ids"), O = X("journal_country_codes");
  p.useEffect(() => {
    if (K(false), !Q || r !== "ready" || !i) return;
    const d = new AbortController();
    return $s(Q.split(","), d.signal).then((v) => {
      if (!d.signal.aborted) {
        if (v.reference_version !== i) {
          K(true);
          return;
        }
        z({ referenceVersion: v.reference_version, names: Object.fromEntries(v.journals.map((R) => [R.journal_id, R.title])) });
      }
    }).catch(() => {
      d.signal.aborted || K(true);
    }), () => d.abort();
  }, [i, r, Q]);
  const M = r === "ready" && (T || O) && f.some((d) => d.source === "library" && d.reason === "some_library_papers_have_unresolved_journal_identity" && (d.journal_ids || d.journal_country_codes));
  p.useEffect(() => {
    const d = g.trim();
    if (!T || d.length < 2 || H) {
      N([]), w("idle");
      return;
    }
    const v = new AbortController(), R = window.setTimeout(() => {
      w("loading"), Ls(d, 10, v.signal).then((be) => {
        if (!v.signal.aborted) {
          if (be.reference_version !== i) {
            N([]), w("idle"), _(true), D(true), o((fe) => fe + 1);
            return;
          }
          N(be.journals ?? []), w("idle");
        }
      }).catch(() => {
        v.signal.aborted || (N([]), w("error"));
      });
    }, 250);
    return () => {
      window.clearTimeout(R), v.abort();
    };
  }, [i, T, g, H]);
  const Z = (d) => s((v) => d(v)), B = (d) => {
    Z((v) => ({ ...v, journalIds: [.../* @__PURE__ */ new Set([...v.journalIds ?? [], d.journal_id])] })), z((v) => ({ referenceVersion: i, names: { ...v.referenceVersion === i ? v.names : {}, [d.journal_id]: d.title } })), S(""), N([]), $.current?.focus();
  }, oe = (d) => Z((v) => ({ ...v, journalIds: (v.journalIds ?? []).filter((R) => R !== d) })), ce = () => {
    const d = F.trim().toUpperCase();
    !O || !Re(d) || (Z((v) => ({ ...v, journalCountryCodes: [.../* @__PURE__ */ new Set([...v.journalCountryCodes ?? [], d])] })), q(""));
  }, y = (d) => Z((v) => ({ ...v, journalCountryCodes: (v.journalCountryCodes ?? []).filter((R) => R !== d) })), P = r === "loading" ? "Checking journal filters for the selected sources\u2026" : r === "error" ? "Journal filter availability could not be checked. Try again later." : u ? "Journal filters are unavailable for one or more selected sources." : "Select a research source or Library to use journal filters.";
  return t.jsxs("div", { className: "flex flex-col gap-4", "aria-label": "Journal filters", children: [t.jsxs("div", { className: "flex flex-col gap-2", children: [t.jsx("label", { htmlFor: te, className: "font-['Geist',sans-serif] font-semibold text-[14px] text-[#5D6B82]", children: "Journal or conference" }), t.jsx("input", { id: te, ref: $, role: "combobox", "aria-autocomplete": "list", "aria-expanded": k.length > 0, "aria-controls": se, value: g, onChange: (d) => {
    _(false), D(false), S(d.currentTarget.value);
  }, onKeyDown: (d) => {
    d.key === "Enter" && k[0] && (d.preventDefault(), B(k[0]));
  }, disabled: !T, placeholder: "Search journal, conference or abbreviation", className: "h-10 w-full rounded-[4px] border border-[#C2C7D0] bg-white px-2 text-[14px] text-[#091E42] placeholder:text-[#98A1B0] disabled:cursor-not-allowed disabled:bg-[#F5F6F7]" }), T ? t.jsxs(t.Fragment, { children: [j === "loading" && t.jsx("p", { className: "text-xs text-[#626F86]", children: "Searching journals\u2026" }), j === "error" && t.jsx("p", { role: "status", className: "text-xs text-[#626F86]", children: "Journal search is unavailable right now." }), k.length > 0 && t.jsx("ul", { id: se, role: "listbox", className: "max-h-44 overflow-auto rounded border border-[#DFE2E6] bg-white", children: k.map((d) => t.jsx("li", { role: "option", "aria-selected": false, children: t.jsxs("button", { type: "button", onClick: () => B(d), className: "flex w-full flex-col px-3 py-2 text-left hover:bg-[#F5F6F7]", children: [t.jsx("span", { className: "text-sm font-medium text-[#091E42]", children: d.title }), t.jsx("span", { className: "text-xs text-[#626F86]", children: d.venue_kind === "conference_series" ? "Conference series" : d.venue_kind === "conference" ? "Conference proceedings" : "Journal" }), d.issns.length > 0 && t.jsxs("span", { className: "text-xs text-[#626F86]", children: ["ISSN ", d.issns.join(", ")] })] }) }, d.journal_id)) })] }) : t.jsx("p", { className: "text-xs text-[#626F86]", children: P }), A && t.jsxs("div", { role: "status", className: "flex items-center gap-2 text-xs text-[#626F86]", children: [t.jsx("span", { children: "Journal data changed. Retry your search to see current results." }), t.jsx("button", { type: "button", disabled: r === "loading" || !T, onClick: () => {
    _(false), D(false);
  }, className: "underline disabled:cursor-not-allowed disabled:opacity-50", children: "Retry" })] }), V && t.jsx("p", { role: "status", className: "text-xs text-[#626F86]", children: "Saved journal names could not be loaded. Your selected journal IDs are retained." }), (e.journalIds ?? []).length > 0 && t.jsx("div", { className: "flex flex-wrap gap-2", children: (e.journalIds ?? []).map((d) => t.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full border border-[#E3C3CC] bg-[#F6ECEF] px-2 py-1 text-xs text-[#8A3049]", children: [C[d] ?? d, t.jsx("button", { type: "button", "aria-label": `Remove journal ${C[d] ?? d}`, onClick: () => oe(d), className: "font-bold", children: "\xD7" })] }, d)) })] }), t.jsxs("div", { className: "flex flex-col gap-2", children: [t.jsx("label", { htmlFor: ae, className: "font-['Geist',sans-serif] font-semibold text-[14px] text-[#5D6B82]", children: "Journal country" }), t.jsx("p", { className: "text-xs text-[#626F86]", children: "Country associated with the publishing journal in the selected reference snapshot." }), t.jsxs("div", { className: "flex gap-2", children: [t.jsx("input", { id: ae, value: F, onChange: (d) => q(d.currentTarget.value), onKeyDown: (d) => {
    d.key === "Enter" && (d.preventDefault(), ce());
  }, disabled: !O, maxLength: 2, placeholder: "ISO code, e.g. US", "aria-describedby": G, className: "h-10 min-w-0 flex-1 rounded-[4px] border border-[#C2C7D0] bg-white px-2 text-[14px] text-[#091E42] placeholder:text-[#98A1B0] disabled:cursor-not-allowed disabled:bg-[#F5F6F7]" }), t.jsx("button", { type: "button", disabled: !O || !Re(F), onClick: ce, className: "rounded-[4px] border border-[#B3B9C4] px-3 text-sm text-[#091E42] disabled:cursor-not-allowed disabled:opacity-50", children: "Add" })] }), !O && t.jsx("p", { id: G, className: "text-xs text-[#626F86]", children: P }), O && F.trim() && !Re(F) && t.jsx("p", { id: G, role: "status", className: "text-xs text-[#626F86]", children: "Enter a valid two-letter ISO country code." }), (e.journalCountryCodes ?? []).length > 0 && t.jsx("div", { className: "flex flex-wrap gap-2", children: (e.journalCountryCodes ?? []).map((d) => t.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full border border-[#E3C3CC] bg-[#F6ECEF] px-2 py-1 text-xs text-[#8A3049]", children: [Nt(d), " (", d, ")", t.jsx("button", { type: "button", "aria-label": `Remove journal country ${d}`, onClick: () => y(d), className: "font-bold", children: "\xD7" })] }, d)) })] }), M && t.jsx("p", { role: "note", className: "text-xs text-[#626F86]", children: "Papers with unknown or conflicting journal details are excluded by these filters." })] });
}
function pe({ name: e }) {
  return t.jsx("img", { src: `/img/filters/section-${e}.svg`, alt: "", className: "shrink-0" });
}
function le({ children: e, info: s }) {
  return t.jsxs("div", { className: "filter-field-label", children: [e, s && t.jsx("span", { title: s, children: t.jsx(pe, { name: "info" }) })] });
}
function ye({ label: e, icon: s, children: a }) {
  return t.jsxs("div", { className: "flex min-h-14 items-center justify-between gap-4 border-b border-[var(--sidebar-border)] py-3 last:border-b-0", children: [t.jsxs("div", { className: "filter-field-label shrink-0", children: [s && t.jsx(pe, { name: s }), e] }), t.jsx("div", { className: "min-w-0 max-w-[68%]", children: a })] });
}
function Ge({ label: e, description: s, checked: a, onChange: n, icon: u, disabled: m = false }) {
  return t.jsxs("div", { className: "flex min-h-12 items-center justify-between gap-4", children: [t.jsxs("div", { className: "min-w-0 space-y-1", children: [t.jsxs("div", { className: "filter-field-label", children: [u && t.jsx(pe, { name: u }), e] }), t.jsx("p", { className: "filter-help", children: s })] }), t.jsx(Bt, { "aria-label": e, checked: a, disabled: m, onCheckedChange: n, className: "h-4 w-7 shrink-0 border-0 bg-[#D9D9D9] data-[state=checked]:bg-brandMaroon data-[state=unchecked]:bg-[#D9D9D9] [&>span]:size-3.5 [&>span]:data-[state=checked]:translate-x-[13px] [&>span]:data-[state=unchecked]:translate-x-px" })] });
}
function He({ label: e, value: s, children: a, disabled: n = false }) {
  return t.jsxs(ct, { children: [t.jsxs(dt, { "aria-label": e, disabled: n, className: "filter-menu-trigger disabled:cursor-not-allowed disabled:opacity-50", children: [t.jsx("span", { className: "truncate", children: s }), t.jsx(pe, { name: "chevron-down" })] }), t.jsx(ut, { align: "end", collisionPadding: 8, className: "z-[1200] max-h-[min(20rem,var(--radix-dropdown-menu-content-available-height))] overflow-auto", children: a })] });
}
const Ie = [{ label: "Brief \xB7 200 words", value: 200 }, { label: "Standard \xB7 500 words", value: 500 }, { label: "Detailed \xB7 1200 words", value: 1200 }, { label: "Review \xB7 3000 words", value: 3e3 }], rt = [{ label: "Academic", value: "academic" }, { label: "Plain", value: "plain" }, { label: "Editorial", value: "editorial" }];
function Bs({ draft: e, setDraft: s, onShowOutputExample: a, onBeforeUpgrade: n, paperAbstractsOnly: u = false }) {
  const m = p.useId(), [f, c] = p.useState(e.targetWords != null && !Ie.some((x) => x.value === e.targetWords)), { globalStyle: r } = Lt(), l = e.citationStyle ?? r, i = Xe(e.targetWords), b = e.tone === "neutral" ? "plain" : e.tone === "simple" ? "editorial" : e.tone;
  return t.jsxs("div", { className: "filter-section-body", children: [t.jsx(ye, { label: "Read each paper", icon: "files", children: u ? t.jsx("span", { children: "Abstracts only in Instant" }) : t.jsx(St, { filters: e, setFilters: s, onBeforeUpgrade: n }) }), t.jsx(ye, { label: "Length", icon: "logs", children: t.jsxs(He, { label: "Output length", value: Ie.find((x) => x.value === e.targetWords)?.label ?? (e.targetWords == null ? "Auto" : `${e.targetWords} words`), children: [t.jsx(U, { onSelect: () => {
    c(false), s((x) => ge(x, "targetWords"));
  }, children: "Auto" }), Ie.map((x) => t.jsx(U, { onSelect: () => {
    c(false), s((o) => ({ ...o, targetWords: x.value }));
  }, children: x.label }, x.value)), t.jsx(U, { onSelect: () => c(true), children: "Custom word count" })] }) }), f && t.jsxs("div", { className: "space-y-2 border-b border-[var(--sidebar-border)] py-3", children: [t.jsx("label", { htmlFor: m, className: "filter-field-label", children: "Exact word count" }), t.jsx("input", { id: m, type: "number", min: gt, max: jt, step: 1, className: "filter-input w-full", value: e.targetWords ?? "", "aria-invalid": !!i, "aria-describedby": `${m}-help`, onChange: (x) => {
    const o = x.currentTarget.value;
    s((g) => o ? { ...g, targetWords: Number(o) } : ge(g, "targetWords"));
  } }), t.jsx("p", { id: `${m}-help`, role: i ? "alert" : void 0, className: i ? "text-xs text-red-700" : "filter-help", children: i ?? yt })] }), t.jsx(ye, { label: "Tone", icon: "loader", children: t.jsxs(He, { label: "Writing tone", value: rt.find((x) => x.value === b)?.label ?? "Auto", children: [t.jsx(U, { onSelect: () => s((x) => ge(x, "tone")), children: "Auto" }), rt.map((x) => t.jsx(U, { onSelect: () => s((o) => ({ ...o, tone: x.value })), children: x.label }, x.value))] }) }), t.jsx(ye, { label: "Citation style", icon: "quote", children: t.jsx(ns, { compactUi: true, align: "end", selectedStyle: l, updateGlobalOnSelect: false, trigger: t.jsxs("button", { type: "button", className: "filter-menu-trigger", children: [t.jsx("span", { children: $t(l) }), t.jsx(pe, { name: "chevron-down" })] }), onStyleChange: (x) => s((o) => ({ ...o, citationStyle: x })) }) }), e.citationStyle != null && t.jsx(Ee, { variant: "link", size: "sm", className: "h-auto py-2 pl-0 text-xs text-brandMaroon", onClick: () => s((x) => ge(x, "citationStyle")), children: "Use account default" }), t.jsx("div", { className: "py-4", children: t.jsx(Ge, { label: "Double-check citations", icon: "pc-case", description: "Verify each claim against its source", checked: e.doubleCheckCitations === true, onChange: () => s((x) => ({ ...x, doubleCheckCitations: x.doubleCheckCitations !== true })) }) }), e.answerStyle === "literature_review" && t.jsx(Js, { draft: e, setDraft: s }), a && t.jsx(Ee, { variant: "link", className: "h-auto px-0 py-2 text-xs text-brandMaroon", onClick: a, children: "See an output example for each workflow" })] });
}
const ve = [{ label: "Q1", description: "Top 25%", value: ["Q1"] }, { label: "\u2264Q2", description: "Top 50%", value: ["Q1", "Q2"] }, { label: "\u2264Q3", description: "Top 75%", value: ["Q1", "Q2", "Q3"] }, { label: "All", description: "Any quartile", value: ["Q1", "Q2", "Q3", "Q4"] }];
function Us({ draft: e, setDraft: s, alertControls: a }) {
  const [n, u] = p.useState(), m = de(e.startDate, e.endDate), f = n && de(e[n]), c = (/* @__PURE__ */ new Date()).getFullYear(), r = e.journalQuality?.length ? e.journalQuality : ve[3].value, l = f && n === "startDate" ? "" : e.startDate?.slice(0, 4) ?? "", i = f && n === "endDate" ? "" : e.endDate?.slice(0, 4) ?? "", b = l.length === 4 && Number(l) >= 1e3, x = i.length === 4 && Number(i) >= 1e3;
  return t.jsxs("div", { className: "filter-section-body space-y-6", children: [t.jsxs("div", { className: "space-y-3", children: [t.jsx(le, { children: "Publication year" }), t.jsx("div", { className: "flex flex-wrap gap-2", children: [{ label: "Any year", value: "" }, ...Array.from(/* @__PURE__ */ new Set([c - 2, c - 5, c - 10])).map((o) => ({ label: `${o} on`, value: String(o) }))].map((o) => t.jsx("button", { type: "button", className: "filter-pick", "aria-pressed": l === o.value && !i, onClick: () => s((g) => ({ ...g, startDate: o.value ? `${o.value}-01-01` : "", endDate: "" })), children: o.label }, o.label)) }), t.jsxs("div", { className: "flex items-center gap-3", children: [t.jsx("input", { type: "number", inputMode: "numeric", min: 1e3, max: 9999, "aria-label": "From year", placeholder: "From year", value: l, "data-year-complete": b, onWheel: (o) => o.currentTarget.blur(), onKeyDown: (o) => {
    (o.key === "ArrowUp" || o.key === "ArrowDown") && !b && o.preventDefault();
  }, onChange: (o) => {
    const g = o.currentTarget.value;
    /^\d{0,4}$/.test(g) && s((S) => ({ ...S, startDate: g.length === 4 ? `${g}-01-01` : g }));
  }, className: "filter-input flex-1" }), t.jsx("span", { "aria-hidden": "true", children: "\u2014" }), t.jsx("input", { type: "number", inputMode: "numeric", min: 1e3, max: 9999, "aria-label": "To year", placeholder: `To ${c}`, value: i, "data-year-complete": x, onWheel: (o) => o.currentTarget.blur(), onKeyDown: (o) => {
    (o.key === "ArrowUp" || o.key === "ArrowDown") && !x && o.preventDefault();
  }, onChange: (o) => {
    const g = o.currentTarget.value;
    /^\d{0,4}$/.test(g) && s((S) => ({ ...S, endDate: g.length === 4 ? `${g}-12-31` : g }));
  }, className: "filter-input flex-1" })] }), t.jsxs("details", { className: "text-xs text-[var(--text-inactive-tab)]", children: [t.jsx("summary", { className: "cursor-pointer", children: "Exact dates" }), t.jsx("div", { className: "mt-2 grid grid-cols-2 gap-3", children: [{ label: "Start date", field: "startDate" }, { label: "End date", field: "endDate" }].map(({ field: o, label: g }) => t.jsxs("label", { className: "space-y-1", children: [t.jsx("span", { children: g }), t.jsx("input", { "aria-label": g, type: "date", className: "filter-input w-full", value: e[o]?.match(/^\d{4,}-\d{2}-\d{2}$/)?.[0] ?? "", onFocus: () => u(o), onBlur: () => u(void 0), onChange: (S) => {
    const k = S.currentTarget.value;
    s((N) => ({ ...N, [o]: k }));
  } })] }, o)) })] }), m && !f && t.jsx("p", { role: "alert", className: "text-xs text-red-700", children: m })] }), a, t.jsxs("div", { className: "space-y-3", children: [t.jsxs("div", { className: "flex items-center justify-between", children: [t.jsx(le, { info: "Papers below this citation count are excluded", children: "Times cited" }), t.jsx("span", { className: "filter-help", children: "at least" })] }), t.jsx("div", { className: "flex flex-wrap gap-2", children: [0, 10, 50, 100, 500].map((o) => t.jsx("button", { type: "button", className: "filter-pick", "aria-pressed": (e.minCitationCount ?? 0) === o, onClick: () => s((g) => ({ ...g, minCitationCount: o })), children: o ? `${o}+` : "Any" }, o)) }), t.jsxs("label", { className: "flex items-center justify-between gap-4", children: [t.jsx("span", { className: "filter-help", children: "Custom minimum" }), t.jsx("input", { type: "number", min: 0, max: a ? void 0 : 1e3, step: 1, "aria-label": "Minimum citations", value: e.minCitationCount ?? 0, onWheel: (o) => o.currentTarget.blur(), onChange: (o) => {
    const g = Number(o.currentTarget.value);
    s((S) => ({ ...S, minCitationCount: Math.max(0, a ? g : Math.min(1e3, g)) }));
  }, className: "filter-input w-24" })] })] }), t.jsxs("div", { className: "space-y-3", children: [t.jsxs("div", { className: "flex items-center justify-between", children: [t.jsx(le, { info: "Cumulative SCImago journal quartile selection", children: "Journal quartile" }), t.jsx("span", { className: "filter-help", children: "cumulative" })] }), t.jsx("div", { className: "grid grid-cols-4 gap-2", children: ve.map((o) => t.jsxs("button", { type: "button", className: "filter-pick flex flex-col gap-2 px-1", "aria-pressed": JSON.stringify(a ? r : e.journalQuality ?? ve[3].value) === JSON.stringify(o.value), onClick: () => s((g) => ({ ...g, journalQuality: a && o.label === "All" ? [] : o.value })), children: [t.jsx("span", { className: "font-medium", children: o.label }), t.jsx("span", { className: "text-[11px] text-[var(--text-inactive-tab)]", children: o.description })] }, o.label)) }), a && !ve.some((o) => o.value.length === r.length && o.value.every((g) => r.includes(g))) && t.jsxs("p", { className: "filter-help", children: ["Selected: ", r.join(", ")] })] }), !a && t.jsxs(t.Fragment, { children: [t.jsx(Ge, { label: "Peer-reviewed only", description: "Turns off the Preprints and Web databases", checked: ft(e), onChange: () => s(ks) }), t.jsx(Ge, { label: "Hide retracted papers", description: "On by default", checked: e.hideRetracted === true, onChange: () => s((o) => ({ ...o, hideRetracted: o.hideRetracted !== true })) })] })] });
}
function Qs({ draft: e, setDraft: s, libraryContext: a, allowedPaperSources: n, showLookups: u = true }) {
  const m = Ke(u), f = n ? m.map((r) => ({ ...r, items: r.items.filter((l) => l.kind === "paper" && n.has(l.id)) })).filter((r) => r.items.length) : m, c = f.flatMap((r) => r.items);
  return t.jsxs("div", { className: "filter-section-body space-y-6", children: [t.jsxs("div", { className: "space-y-3", children: [t.jsxs("div", { className: "flex items-center justify-between", children: [t.jsx(le, { info: "Choose the sources searched for papers and evidence", children: "Databases" }), t.jsxs("span", { className: "filter-help", children: [c.filter((r) => W(e, r)).length, " of", " ", c.length, " on"] })] }), t.jsx(_s, { draft: e, setDraft: s, groups: f })] }), !n && t.jsxs("div", { className: "space-y-3", children: [t.jsx(le, { info: "Document type does not certify peer review", children: "Publication type" }), t.jsx("div", { className: "flex flex-wrap gap-2", children: it.map((r) => t.jsx("button", { type: "button", className: "filter-pick", "aria-pressed": re(e).includes(r.id), disabled: re(e).length === 1 && re(e).includes(r.id), onClick: () => s((l) => Mt(l, r.id)), children: r.label }, r.id)) })] }), t.jsx(Ms, { filters: e, setFilters: s, libraryContext: a })] });
}
function Gs({ draft: e, setDraft: s, available: a = false, unavailableReason: n }) {
  const [u, m] = p.useState(""), f = We.filter((c) => c.label.toLowerCase().includes(u.toLowerCase()));
  return t.jsxs("div", { className: "filter-section-body space-y-4", children: [t.jsxs("div", { className: "relative", children: [t.jsx("span", { className: "pointer-events-none absolute left-3 top-2", children: t.jsx(pe, { name: "search" }) }), t.jsx("input", { "aria-label": "Find a subject", placeholder: "Find a subject", value: u, onChange: (c) => m(c.currentTarget.value), className: "filter-input filter-input-search w-full" })] }), !a && t.jsx("p", { role: "status", className: "filter-help", children: n ?? "Subject filtering is not available for the selected sources yet." }), t.jsxs("div", { className: "max-h-[288px] overflow-y-auto rounded-xl border border-[var(--sidebar-border)]", children: [f.map((c) => t.jsxs("label", { className: "flex min-h-[41px] cursor-pointer items-center gap-2.5 border-b border-[var(--sidebar-border)] px-3 py-2 text-[13.5px] text-[var(--sidebar-text-helper)] last:border-b-0", children: [t.jsx(Le, { "aria-label": c.label, checked: (e.fieldsOfStudy ?? []).includes(c.value), disabled: !a, onCheckedChange: () => s((r) => ({ ...r, fieldsOfStudy: (r.fieldsOfStudy ?? []).includes(c.value) ? (r.fieldsOfStudy ?? []).filter((l) => l !== c.value) : [...r.fieldsOfStudy ?? [], c.value] })), className: "filter-checkbox size-4 rounded-[4px] border-[#7A8699] data-[state=checked]:border-brandMaroon data-[state=checked]:bg-brandMaroon" }), t.jsx("span", { children: c.label })] }, c.value)), !f.length && t.jsx("p", { className: "filter-help px-3 py-2", children: "No subjects found." })] })] });
}
function Hs({ draft: e, setDraft: s, available: a = false, unavailableReason: n }) {
  const u = e.paperLanguages ?? [], m = u.length === 1 ? we.find((f) => f.value === u[0])?.label ?? u[0] : u.length ? `${u.length} languages` : "Any language";
  return t.jsxs("div", { className: "filter-section-body space-y-3", children: [t.jsx(le, { children: "Paper language" }), t.jsxs(He, { label: "Paper language", value: m, disabled: !a, children: [t.jsx(U, { onSelect: () => s((f) => ({ ...f, paperLanguages: [] })), children: "Any language" }), we.map((f) => t.jsx(as, { checked: u.includes(f.value), onSelect: (c) => c.preventDefault(), onCheckedChange: () => s((c) => ({ ...c, paperLanguages: (c.paperLanguages ?? []).includes(f.value) ? (c.paperLanguages ?? []).filter((r) => r !== f.value) : [...c.paperLanguages ?? [], f.value] })), children: f.label }, f.value))] }), !a && t.jsx("p", { role: "status", className: "filter-help", children: n ?? "Language filtering is not available for the selected sources yet." })] });
}
function Js({ draft: e, setDraft: s }) {
  const a = Ut(e), [n, u] = p.useState({ numOfHeadings: e.numOfHeadings ?? ee.numOfHeadings, numOfSubHeadings: e.numOfSubHeadings ?? ee.numOfSubHeadings }), [m, f] = p.useState(""), c = (r) => {
    if (r) {
      if (a) return;
      s((l) => ({ ...l, ...n, customStructure: true }));
    } else u({ numOfHeadings: e.numOfHeadings ?? ee.numOfHeadings, numOfSubHeadings: e.numOfSubHeadings ?? ee.numOfSubHeadings }), s((l) => ({ ...l, numOfHeadings: null, numOfSubHeadings: null, customStructure: null }));
  };
  return t.jsxs("div", { className: "space-y-3 border-t border-[var(--sidebar-border)] py-4", children: [t.jsx(le, { children: "Literature review structure" }), t.jsx("div", { className: "flex gap-2", children: ["Auto", "Custom"].map((r) => t.jsx("button", { type: "button", className: "filter-pick", "aria-pressed": a === (r === "Custom"), onClick: () => c(r === "Custom"), children: r }, r)) }), a ? [{ field: "numOfHeadings", label: "Headings", max: 10 }, { field: "numOfSubHeadings", label: "Subheadings", max: 8 }].map((r) => t.jsxs("div", { className: "flex items-center justify-between gap-4", children: [t.jsx("span", { children: r.label }), t.jsxs("div", { className: "flex items-center rounded-lg border border-[var(--border-chrome)]", children: [t.jsx("button", { type: "button", "aria-label": `Decrease ${r.label}`, className: "h-9 w-9 disabled:opacity-40", disabled: (e[r.field] ?? ee[r.field]) <= 2, onClick: () => s((l) => ({ ...l, [r.field]: Math.max(2, (l[r.field] ?? ee[r.field]) - 1), customStructure: true })), children: "\u2212" }), t.jsx("input", { type: "number", "aria-label": r.label, min: 2, max: r.max, value: e[r.field] ?? ee[r.field], className: "filter-input w-24", onChange: (l) => {
    const i = Number(l.currentTarget.value);
    s((b) => ({ ...b, [r.field]: Math.max(2, Math.min(r.max, i)), customStructure: true }));
  } }), t.jsx("button", { type: "button", "aria-label": `Increase ${r.label}`, className: "h-9 w-9 disabled:opacity-40", disabled: (e[r.field] ?? ee[r.field]) >= r.max, onClick: () => s((l) => ({ ...l, [r.field]: Math.min(r.max, (l[r.field] ?? ee[r.field]) + 1), customStructure: true })), children: "+" })] })] }, r.field)) : t.jsx("p", { className: "filter-help", children: "Auto lets the review follow the field and the evidence found." }), t.jsxs("label", { className: "block space-y-2", children: [t.jsx("span", { className: "filter-field-label", children: "Topics to cover" }), t.jsx("input", { value: m, onChange: (r) => f(r.currentTarget.value), placeholder: "Add a topic and press Enter", className: "filter-input w-full", onKeyDown: (r) => {
    r.key === "Enter" && m.trim() && (r.preventDefault(), s((l) => ({ ...l, customSections: [...l.customSections ?? [], m.trim()] })), f(""));
  } })] }), t.jsx("div", { className: "flex flex-wrap gap-2", children: (e.customSections ?? []).map((r, l) => t.jsxs("button", { type: "button", className: "filter-pick", "aria-label": `Remove topic ${r}`, onClick: () => s((i) => ({ ...i, customSections: (i.customSections ?? []).filter((b, x) => x !== l) })), children: [r, " \xD7"] }, `${l}-${r}`)) })] });
}
const Ae = 3;
function Ys({ chips: e, isMobile: s, onClear: a, focusReset: n }) {
  const u = p.useId(), [m, f] = p.useState(false), c = p.useRef(null), r = p.useRef(false), l = e.length - Ae, i = l > 0;
  if (p.useEffect(() => {
    i || f(false);
  }, [i]), p.useLayoutEffect(() => {
    m && r.current && (r.current = false, c.current?.focus());
  }, [m]), !e.length) return null;
  const b = e.slice(Ae), x = b.find((j) => !j.disabled), o = (j) => `${u}-${encodeURIComponent(j.id)}`, g = (j, w = false) => t.jsxs("button", { id: o(j), ref: j === x ? c : void 0, type: "button", hidden: w, disabled: j.disabled, className: "research-filter-chip", "aria-label": j.disabled ? j.label : `Remove ${j.label} filter`, onClick: (A) => {
    const _ = A.currentTarget;
    if (_ === document.activeElement) {
      const H = Array.from(_.parentElement?.querySelectorAll(".research-filter-chip:not([hidden]):not(:disabled)") ?? []), D = H.indexOf(_), F = H[D + 1] ?? H[D - 1];
      F ? F.focus() : n();
    }
    j.remove();
  }, children: [t.jsx("span", { children: j.label }), !j.disabled && t.jsx("span", { "aria-hidden": "true", children: "\xD7" })] }, j.id), S = i && t.jsx("button", { type: "button", className: "research-filter-chip-overflow", "aria-expanded": m, "aria-controls": b.map(o).join(" "), "aria-label": m ? "Show fewer filters" : `Show ${l} more ${l === 1 ? "filter" : "filters"}`, onClick: (j) => {
    r.current = s && !m && j.detail === 0, f((w) => !w);
  }, children: m ? "Show less" : `+${l}` }, "disclosure"), k = t.jsx("button", { type: "button", className: "research-filter-clear", onClick: () => {
    n(), a();
  }, children: "Clear all" }), N = [...e.slice(0, Ae).map((j) => g(j)), !s && S, ...b.map((j) => g(j, !m))];
  return t.jsxs("div", { className: "research-filter-chips", role: "group", "aria-label": "Active filters", children: [N, s ? t.jsxs("div", { className: "research-filter-chip-actions", children: [S, k] }) : k] });
}
function Ws({ filters: e, setFilters: s, defaults: a, onApply: n, onClose: u, onBeforeUpgrade: m, onReset: f, showAnswerSettings: c = true, paperAbstractsOnly: r = false, allowNoDatabases: l = false, onShowOutputExample: i, libraryContext: b, footer: x, answerEffort: o, onValidityChange: g, alertControls: S, expandedSections: k, onExpandedSectionsChange: N }) {
  const j = qe(), w = !!S, A = p.useId(), _ = p.useRef(null), [H, D] = p.useState([]), F = k ?? H, [q, J] = p.useState(null), [z, V] = p.useState(false), [K, Q] = p.useState(0), C = vt(e, b).sources.sort().join(","), L = r ? C.split(",").filter((y) => ["semantic_scholar", "openalex", "pubmed", "arxiv"].includes(y)) : C.split(",").filter(Boolean);
  p.useEffect(() => {
    const y = new AbortController();
    return J(null), V(false), w || !C ? (J([]), () => y.abort()) : (Rs(C.split(","), y.signal).then((P) => {
      y.signal.aborted || J(P.sources);
    }).catch(() => {
      y.signal.aborted || V(true);
    }), () => y.abort());
  }, [C, K, w]);
  const te = (y) => L.length > 0 && L.every((P) => q?.some((d) => d.source === P && d[y])), se = te("fields_of_study"), ae = te("languages"), G = z ? "Could not check availability. Please retry." : q === null ? "Checking availability\u2026" : C ? "Not available for the selected databases yet." : "Choose a database to use this filter.", $ = !r && C.split(",").includes("exa") && (e.journalIds?.length || e.journalCountryCodes?.length) ? "Turn off Web or remove the journal filters." : void 0, X = r && L.length === 0 ? void 0 : e.fieldsOfStudy?.length && !se ? `Subject area: ${G}` : e.paperLanguages?.length && !ae ? `Paper language: ${G}` : e.hideRetracted && C && !te("hide_retracted") ? `Retraction exclusion: ${G}` : void 0, T = de(e.startDate, e.endDate), O = w && e.minCitationCount != null && !Number.isSafeInteger(e.minCitationCount) ? "Enter a whole number of citations." : void 0, M = T ?? O ?? (c && !S ? Xe(e.targetWords) : void 0) ?? $ ?? X ?? (!C && (w || !c && !l) ? "Choose at least one database." : void 0);
  p.useEffect(() => g?.(M), [M, g]);
  const Z = p.useMemo(() => {
    const y = Ds(e, a, c);
    if (!w) return y;
    const P = y.filter((d) => d.id !== "quality" && d.id !== "retractions");
    return e.journalQuality?.length && e.journalQuality.length < 4 && P.push({ id: "quality", label: e.journalQuality.join(", "), remove: (d) => ({ ...d, journalQuality: [] }) }), P;
  }, [e, a, c, w]), B = { draft: e, setDraft: s }, ce = [...S ? [] : c ? [{ key: "answer", title: "Answer settings", description: "Paper reading, length, tone, citation style", content: t.jsxs(t.Fragment, { children: [o, t.jsx(Bs, { ...B, paperAbstractsOnly: r, onShowOutputExample: i, onBeforeUpgrade: m })] }) }] : [{ key: "reading", title: "Paper content", description: "How to read each paper", content: t.jsxs("div", { className: "filter-section-body space-y-3", children: [t.jsx("p", { className: "filter-field-label", children: "Read each paper" }), r ? t.jsx("p", { className: "filter-field-label", children: "Abstracts only in Instant" }) : t.jsx(St, { filters: e, setFilters: s, onBeforeUpgrade: m })] }) }], { key: "key", title: "Key filters", description: S ? "Publication year, study design, citations, journal quartile" : "Publication year, citations, journal quartile, peer review", content: t.jsx(Us, { ...B, alertControls: S?.keyFilters }) }, { key: "databases", title: "Databases and publications", description: S ? "Research sources and journals" : `${ys(c)} databases, publication types, journals`, content: t.jsx(Qs, { ...B, libraryContext: b, allowedPaperSources: S?.allowedPaperSources, showLookups: c }) }, { key: "subjects", title: "Subject area", description: `${We.length} subjects`, content: t.jsx(Gs, { ...B, available: se, unavailableReason: G }) }, { key: "language", title: "Paper language", description: e.paperLanguages?.length ? e.paperLanguages.map((y) => we.find((P) => P.value === y)?.label ?? y).join(", ") : "Any language", content: t.jsx(Hs, { ...B, available: ae, unavailableReason: G }) }].filter((y) => y.key !== "language" && (!S || y.key !== "subjects"));
  return t.jsxs("div", { className: "research-filter-panel", "data-mobile": j, children: [t.jsxs("header", { className: "research-filter-header", children: [t.jsxs("div", { className: "research-filter-heading-row", children: [t.jsxs("div", { className: "research-filter-heading", children: [t.jsx("h2", { children: "Search filters" }), t.jsx("p", { children: bt(e) })] }), t.jsxs("div", { className: "research-filter-header-actions", children: [t.jsx("button", { ref: _, type: "button", className: "research-filter-text-action", onClick: f, children: "Reset to default" }), !j && t.jsx(Ee, { className: "research-filter-apply", disabled: !!M, onClick: n, children: "Apply" }), t.jsx("button", { type: "button", "aria-label": "Close settings", onClick: u, className: "research-filter-close", children: t.jsx("img", { src: "/img/filters/shell-close.svg", alt: "" }) })] })] }), t.jsx(Ys, { chips: [...Z.map(({ id: y, label: P, remove: d }) => ({ id: y, label: P, remove: () => s(d) })), ...S?.activeChips ?? []], isMobile: j, onClear: () => S ? f() : s((y) => Se(y, a)), focusReset: () => _.current?.focus() })] }), t.jsxs("div", { className: "research-filter-scroll", children: [ce.map((y, P) => {
    const d = F.includes(y.key);
    return t.jsxs("section", { className: "research-filter-section", children: [t.jsx("h3", { children: t.jsxs("button", { type: "button", className: "research-filter-section-heading", "aria-expanded": d, "aria-controls": `${A}-${y.key}`, onClick: () => {
      const v = d ? F.filter((R) => R !== y.key) : [...F, y.key];
      N ? N(v) : D(v);
    }, children: [t.jsx("span", { className: "research-filter-number", children: String(P + 1).padStart(2, "0") }), t.jsxs("span", { className: "research-filter-section-label", children: [t.jsx("strong", { children: y.title }), t.jsx("span", { children: y.description })] }), t.jsx("img", { src: "/img/filters/shell-chevron.svg", alt: "", className: d ? "research-filter-chevron-open" : void 0 })] }) }), d && t.jsx("div", { id: `${A}-${y.key}`, className: "research-filter-section-body", children: y.content })] }, y.key);
  }), M && !(T && F.includes("key")) && t.jsx("p", { role: "alert", className: "research-filter-error", children: M }), z && t.jsx("button", { type: "button", className: "research-filter-retry", onClick: () => Q((y) => y + 1), children: "Retry availability check" })] }), (x || j) && t.jsxs("footer", { className: "research-filter-footer", children: [x, j && t.jsx(Ee, { className: "research-filter-apply", disabled: !!M, onClick: n, children: "Apply" })] })] });
}
function qs(e) {
  const s = p.useRef(e);
  s.current = e;
  const a = p.useRef(false);
  return (n) => {
    if (!s.current.changed) return n();
    if (a.current) return false;
    a.current = true;
    const u = document.activeElement;
    return Qt({ title: "Apply your filter changes?", description: "Your changes to the search filters aren't applied yet.", confirmLabel: "Apply", alternativeLabel: "Discard", cancelLabel: "Keep editing" }, { returnFocusElement: u instanceof HTMLElement && u !== document.body ? u : null }).then((m) => {
      if (m !== "cancelled") {
        if (m === "confirmed") {
          if (s.current.error) return;
          s.current.commit();
        }
        n();
      }
    }).finally(() => {
      a.current = false;
    }), false;
  };
}
function zs() {
  const e = !!Ye()?.upgradePopupSource, [s, a] = p.useState(false);
  return p.useEffect(() => {
    s && !e && a(false);
  }, [s, e]), { steppedAside: s && e, stepAside: () => a(true) };
}
const _e = 255, Vs = (e) => e.replace(/^[\u0009-\u000d\u001c-\u0020\u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]+|[\u0009-\u000d\u001c-\u0020\u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]+$/gu, ""), Ks = (e) => ot(e, $e), Oe = (e) => e.response?.data?.error, Xs = "h-10 px-2 flex items-center gap-1 bg-white border border-[#B3B9C4] rounded-[4px] font-Geist font-medium text-[14px] tracking-[-0.42px] text-[#091E42] hover:bg-[#F5F6F7] shadow-[0px_0px_0px_0.173px_rgba(0,41,102,0.12),0px_0.347px_0.693px_0px_rgba(0,77,167,0.08)] disabled:cursor-not-allowed disabled:opacity-50", Zs = "h-10 px-4 bg-[#A53E5A] rounded-[4px] font-['Geist',sans-serif] font-semibold text-[14px] text-white hover:bg-[#8A3049] disabled:cursor-not-allowed disabled:opacity-50";
function ea({ loadedPreset: e, onSave: s, onClose: a, rename: n = false }) {
  const [u, m] = p.useState(n ? e?.name ?? "" : ""), [f, c] = p.useState(false), r = p.useId(), l = Vs(u), i = Array.from(l).length, b = i > _e, x = (o) => t.jsx("span", { className: `w-4 h-4 rounded-full shrink-0 flex items-center justify-center border ${o ? "bg-[#A53E5A] border-[#A53E5A]" : "border-[#A6AEBB]"}`, children: o && t.jsx("span", { className: "w-2 h-2 rounded-full bg-white" }) });
  return t.jsx(Wt, { open: true, onOpenChange: (o) => !o && a(), children: t.jsxs(qt, { showCloseButton: false, "aria-describedby": void 0, onCloseAutoFocus: (o) => o.preventDefault(), overlayClassName: "z-[1100] bg-black/40", className: "z-[1101] block w-[417px] max-w-[92vw] border-[#EBEDF0] rounded-[8px] p-0 pb-4", children: [t.jsxs("div", { className: "px-4 py-5 border-b border-[#DFE2E6]", children: [t.jsx(zt, { className: "font-['Geist',sans-serif] font-bold text-[16px] text-[#091E42]", children: n ? "Rename filter set" : "Save filter set" }), e && !n && t.jsxs("p", { className: "mt-1 font-['Geist',sans-serif] font-semibold text-[14px] text-[#6B788E]", children: ["You made changes in", " ", t.jsxs("span", { className: "text-[#091E42]", children: ["\u201C", e.name, "\u201D"] }), ". Keep these changes as a new filter, or replace the one you loaded."] })] }), t.jsxs("div", { className: "p-4 flex flex-col gap-3", children: [e && !n && t.jsxs(t.Fragment, { children: [t.jsxs("button", { type: "button", onClick: () => c(false), className: `flex items-start gap-2 p-2 rounded-[4px] text-left border-[0.5px] ${f ? "border-[#DFE2E6]" : "bg-[#F6ECEF] border-[#A53E5A]"}`, children: [x(!f), t.jsxs("span", { children: [t.jsx("span", { className: "block font-['Geist',sans-serif] font-bold text-[14px] text-[#0E3F66]", children: "Save as a new set" }), t.jsx("span", { className: "block font-['Geist',sans-serif] font-medium text-[14px] text-[#125386]", children: "Leave the original untouched" })] })] }), t.jsxs("button", { type: "button", onClick: () => c(true), className: `flex items-start gap-2 p-2 rounded-[4px] text-left border-[0.5px] ${f ? "bg-[#F6ECEF] border-[#A53E5A]" : "border-[#DFE2E6]"}`, children: [x(f), t.jsxs("span", { children: [t.jsxs("span", { className: "block font-['Geist',sans-serif] font-bold text-[14px] text-[#091E42]", children: ["Replace \u201C", e.name, "\u201D"] }), t.jsx("span", { className: "block font-['Geist',sans-serif] font-medium text-[14px] text-[#6B788E]", children: "Overwrites the saved filter \u2014 this can't be undone" })] })] })] }), !f && t.jsxs("label", { className: "flex flex-col gap-1", children: [t.jsx("span", { id: `${r}-label`, className: "font-['Geist',sans-serif] font-semibold text-[14px] text-[#091E42]", children: "Name this filter" }), t.jsx("input", { value: u, onChange: (o) => m(o.target.value), "aria-labelledby": `${r}-label`, "aria-invalid": b, "aria-describedby": r, placeholder: "Name this filter \u2014 e.g. Oncology, high-impact", className: "h-10 px-2 border border-[#C2C7D0] rounded-[4px] font-['Geist',sans-serif] font-medium text-[14px] text-[#091E42] placeholder:text-[#98A1B0]" }), t.jsx("span", { id: r, role: b ? "alert" : void 0, className: `font-Geist text-xs ${b ? "text-red-700" : "text-[var(--text-tertiary)]"}`, children: b ? `Filter name must be ${_e} characters or fewer` : `${i}/${_e} characters` })] }), t.jsxs("div", { className: "border-t border-dashed border-[#EBEDF0] pt-3 flex gap-2", children: [t.jsx("button", { type: "button", className: Zs, disabled: !f && (!l || b), onClick: () => s(l, f), children: n ? "Save name" : "Save filter" }), t.jsx("button", { type: "button", className: Xs, onClick: a, children: "Cancel" })] })] })] }) });
}
function ja({ open: e, onClose: s, filters: a, setFilters: n, onFiltersApplied: u, onTargetWordsChosen: m, onShowOutputExample: f, useSavedDefault: c = false, journalLibraryContext: r, modelControl: l, showAnswerSettings: i = true, allowNoDatabases: b = false, resetFilters: x, onApplyFilters: o }) {
  const g = qe(), S = xt(), k = xe(x ?? { ...$e, sourceMode: S }), N = p.useMemo(() => xe(a), [a]), [j, w] = p.useState(N), [A, _] = p.useState(l?.value ?? null), { user: H } = Gt(), D = H?.id, F = Ht(), { data: q = [] } = Jt({ ...Me(D), enabled: false }), J = (h) => hs(F, D, h), [z, V] = p.useState(null), [K, Q] = p.useState(false), [C, L] = p.useState(null), [te, se] = p.useState(), [ae, G] = p.useState([]), $ = p.useRef(0), X = p.useRef(N), T = p.useRef(/* @__PURE__ */ new Set()), O = p.useRef(null), M = zs(), Z = p.useRef(false);
  Z.current = K || !!C || M.steppedAside, Kt(e, Ks(a)), p.useEffect(() => {
    if (!e) return;
    const h = ++$.current;
    if (w(N), X.current = N, T.current.clear(), _(l?.value ?? null), !!D) return F.fetchQuery(Me(D)).then((E) => {
      if (h !== $.current) return;
      const I = E.find((Y) => tt(N, xe(Y.fields)));
      V(I?.id ?? null);
    }).catch(() => {
      h === $.current && ne.error("Could not load saved filters");
    }), () => {
      $.current === h && $.current++;
    };
  }, [e, D, F]), p.useEffect(() => {
    if (!e) return;
    const h = X.current;
    X.current = N, w((E) => {
      const I = Yt(E, h, N, T.current);
      return T.current = I.chosenFields, I.filters;
    });
  }, [e, N]);
  const B = q.find((h) => h.id === z) ?? null, oe = q.find((h) => h.isDefault) ?? null, ce = c ? oe : null, y = tt(j, je($e)), P = Xe(j.targetWords) ?? de(j.startDate, j.endDate) ?? te, d = !!P, v = () => {
    u?.(), (T.current.has("targetWords") || j.targetWords !== X.current.targetWords) && m?.(), n((h) => Se(h, j)), l && A && l.onApply(A), o?.(Se(a, j));
  }, R = () => {
    v(), s();
  }, be = qs({ changed: e && (ot(j, N) > 0 || !!(l && A && A !== l.value)), error: P, commit: v }), fe = () => be(s);
  if (ds(e && g && !M.steppedAside, () => K || C ? (Q(false), L(null), false) : fe()), !e || M.steppedAside) return null;
  const De = (h) => {
    const E = h ? { ...je(k), ...xe(h.fields) } : je(k), I = Vt(xe(E));
    T.current = /* @__PURE__ */ new Set([...T.current, ...Object.keys(I)]), w((Y) => Se(Y, { ...Y, ...I })), V(h?.id ?? null);
  }, Et = () => De(ce), et = async (h) => {
    try {
      h ? await fs(h.id) : await xs(), J((E) => E.map((I) => ({ ...I, isDefault: h?.id === I.id }))), $.current++, ne.success(h ? `\u201C${h.name}\u201D is now your default` : "Permissive filters are now your default");
    } catch (E) {
      ne.error(Oe(E) ?? "Could not update default filters");
    }
  }, Pt = async (h, E) => {
    const I = je(j);
    try {
      const Y = C ? await at(C.id, h, C.fields) : E && B ? await at(B.id, B.name, I) : await ps(h, I);
      J((Ft) => [Y, ...Ft.filter((Tt) => Tt.id !== Y.id)]), $.current++, C || V(Y.id), Q(false), L(null), ne.success(E ? "Filter set updated" : "Filter set saved");
    } catch (Y) {
      ne.error(Oe(Y) ?? "Could not save filter set");
    }
  }, kt = async (h) => {
    try {
      await ms(h), J((E) => E.filter((I) => I.id !== h)), V((E) => E === h ? null : E), $.current++, ne.success("Filter set deleted");
    } catch (E) {
      ne.error(Oe(E) ?? "Could not delete filter set");
    }
  };
  return K || C ? t.jsx(ea, { loadedPreset: C ?? B, rename: !!C, onSave: Pt, onClose: () => {
    Q(false), L(null);
  } }) : t.jsx(bs, { onClose: fe, onOpenAutoFocus: () => {
    !O.current && document.activeElement instanceof HTMLElement && (O.current = document.activeElement);
  }, onCloseAutoFocus: (h) => {
    Z.current || (O.current?.isConnected && (h.preventDefault(), O.current.focus()), O.current = null);
  }, children: t.jsx(Ws, { filters: j, setFilters: w, defaults: k, onApply: R, onClose: fe, onBeforeUpgrade: M.stepAside, onReset: Et, showAnswerSettings: i, paperAbstractsOnly: (A ?? a.model) === "instant", allowNoDatabases: b, onShowOutputExample: f, answerEffort: l && A ? t.jsxs("div", { className: "filter-effort-row", children: [t.jsx("span", { children: "Answer effort" }), l.render(A, _)] }) : void 0, libraryContext: r, onValidityChange: se, expandedSections: ae, onExpandedSectionsChange: G, footer: t.jsxs(t.Fragment, { children: [t.jsxs(ct, { children: [t.jsxs(dt, { className: "research-filter-saved", children: ["Saved sets", " ", t.jsx("img", { src: "/img/filters/shell-saved-chevron.svg", alt: "" })] }), t.jsxs(ut, { align: "start", side: "top", collisionPadding: 8, className: "z-[1200] max-h-[min(24rem,var(--radix-dropdown-menu-content-available-height))] w-[335px] max-w-[calc(100vw-1rem)] overflow-y-auto p-4 rounded-[4px] border-[#EBEDF0] shadow-[0px_2.08px_8px_1px_rgba(0,77,167,0.10)]", children: [t.jsx("p", { className: "mb-2 font-['Geist',sans-serif] font-bold text-[12px] uppercase text-[#A6AEBB]", children: "Saved filter sets" }), t.jsxs(U, { onSelect: () => De(null), className: "justify-between font-['Geist',sans-serif] text-[14px] font-medium text-[#091E42] cursor-pointer", children: [t.jsx("span", { children: "Permissive default" }), t.jsxs("span", { className: "flex items-center gap-2 text-[#A53E5A]", children: [!oe && t.jsx("span", { className: "text-[11px]", children: "DEFAULT" }), z === null && y && t.jsx("span", { children: "\u2713" })] })] }), oe && t.jsxs(U, { onSelect: () => void et(null), className: "font-['Geist',sans-serif] text-[12px] font-semibold text-[#6B788E] cursor-pointer", children: [t.jsx(st, { className: "mr-2 h-3.5 w-3.5" }), " Make permissive filters default"] }), q.map((h) => t.jsxs("div", { className: "flex items-center border-t border-[#F5F6F7]", children: [t.jsxs(U, { "aria-label": h.name, onSelect: () => De(h), className: "min-w-0 flex-1 justify-between font-['Geist',sans-serif] text-[14px] font-medium text-[#091E42] cursor-pointer", children: [t.jsxs("span", { className: "min-w-0", children: [t.jsxs("span", { className: "block truncate", children: [h.name, h.isDefault && t.jsx("span", { className: "ml-2 text-[10px] font-bold tracking-wide text-[#A53E5A]", children: "DEFAULT" })] }), t.jsx("span", { className: "block text-[12px] font-normal text-[var(--text-inactive-tab)]", children: bt({ ...k, ...h.fields }) })] }), z === h.id && t.jsx("span", { className: "text-[#A53E5A]", children: "\u2713" })] }), !h.isDefault && t.jsxs(U, { "aria-label": `Set ${h.name} as default`, onSelect: () => void et(h), className: "shrink-0 gap-1 cursor-pointer font-['Geist',sans-serif] text-[11px] font-semibold text-[#6B788E] focus:bg-[#F6ECEF] focus:text-[#A53E5A]", children: [t.jsx(st, { className: "h-3.5 w-3.5" }), " Set default"] }), t.jsx(U, { "aria-label": `Rename ${h.name}`, onSelect: () => L(h), className: "shrink-0 cursor-pointer text-[var(--sidebar-text-secondary)]", children: t.jsx(Xt, { className: "h-3.5 w-3.5" }) }), t.jsx(U, { "aria-label": `Delete ${h.name}`, title: `Delete ${h.name}`, onSelect: () => void kt(h.id), className: "shrink-0 cursor-pointer text-red-500 focus:bg-red-50 focus:text-red-500", children: t.jsx(Zt, { className: "h-4 w-4" }) })] }, h.id)), t.jsx(U, { disabled: d, onSelect: () => Q(true), className: "font-['Geist',sans-serif] text-[14px] font-semibold text-[#A53E5A] cursor-pointer border-t border-[#F5F6F7]", children: "Create new preset" })] })] }), t.jsx("button", { type: "button", className: "research-filter-save-current", disabled: d, onClick: () => Q(true), children: "Save current" })] }) }) });
}
const Ct = { pdf: { description: "PDF", extensions: [".pdf"], mimeTypes: ["application/pdf"] }, csv: { description: "CSV", extensions: [".csv"], mimeTypes: ["text/csv"] }, spssData: { description: "SPSS (.sav)", extensions: [".sav"], mimeTypes: ["application/x-spss-sav"] }, stataData: { description: "Stata (.dta)", extensions: [".dta"], mimeTypes: ["application/x-stata-dta"] }, text: { description: "TXT", extensions: [".txt"], mimeTypes: ["text/plain"] }, docx: { description: "DOCX", extensions: [".docx"], mimeTypes: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"] }, pptx: { description: "PowerPoint (.pptx)", extensions: [".pptx"], mimeTypes: ["application/vnd.openxmlformats-officedocument.presentationml.presentation"] }, xlsx: { description: "Excel", extensions: [".xlsx"], mimeTypes: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"] }, xls: { description: "Excel", extensions: [".xls"], mimeTypes: ["application/vnd.ms-excel"] }, json: { description: "JSON", extensions: [".json"], mimeTypes: ["application/json"] }, markdown: { description: "Markdown", extensions: [".md"], mimeTypes: ["text/markdown"] }, html: { description: "HTML", extensions: [".html", ".htm"], mimeTypes: ["text/html"] }, jpeg: { description: "Images (JPG, PNG, TIFF, WEBP)", extensions: [".jpg", ".jpeg"], mimeTypes: ["image/jpeg"] }, png: { description: "Images (JPG, PNG, TIFF, WEBP)", extensions: [".png"], mimeTypes: ["image/png"] }, tiff: { description: "Images (JPG, PNG, TIFF, WEBP)", extensions: [".tiff", ".tif"], mimeTypes: ["image/tiff"] }, webp: { description: "Images (JPG, PNG, TIFF, WEBP)", extensions: [".webp"], mimeTypes: ["image/webp"] }, python: { description: "Code (PY, R, IPYNB, M, DO, SAS, SPS, JL, SQL, SH)", extensions: [".py"], mimeTypes: ["text/x-python"] }, notebook: { description: "Code (PY, R, IPYNB, M, DO, SAS, SPS, JL, SQL, SH)", extensions: [".ipynb"], mimeTypes: ["application/x-ipynb+json"] }, r: { description: "Code (PY, R, IPYNB, M, DO, SAS, SPS, JL, SQL, SH)", extensions: [".r"], mimeTypes: ["text/x-r"] }, matlab: { description: "Code (PY, R, IPYNB, M, DO, SAS, SPS, JL, SQL, SH)", extensions: [".m"], mimeTypes: ["text/x-matlab"] }, stata: { description: "Code (PY, R, IPYNB, M, DO, SAS, SPS, JL, SQL, SH)", extensions: [".do"], mimeTypes: ["text/x-stata"] }, sas: { description: "Code (PY, R, IPYNB, M, DO, SAS, SPS, JL, SQL, SH)", extensions: [".sas"], mimeTypes: ["text/x-sas"] }, spssSyntax: { description: "Code (PY, R, IPYNB, M, DO, SAS, SPS, JL, SQL, SH)", extensions: [".sps"], mimeTypes: ["text/x-spss-syntax"] }, julia: { description: "Code (PY, R, IPYNB, M, DO, SAS, SPS, JL, SQL, SH)", extensions: [".jl"], mimeTypes: ["text/x-julia"] }, sql: { description: "Code (PY, R, IPYNB, M, DO, SAS, SPS, JL, SQL, SH)", extensions: [".sql"], mimeTypes: ["application/sql"] }, shell: { description: "Code (PY, R, IPYNB, M, DO, SAS, SPS, JL, SQL, SH)", extensions: [".sh"], mimeTypes: ["application/x-sh"] }, ris: { description: "RIS", extensions: [".ris"], mimeTypes: ["application/x-research-info-systems", "application/x-endnote-refer", "text/plain", "application/octet-stream"] } }, wt = Object.keys(Ct).filter((e) => e !== "ris"), ta = [...wt, "ris"], ke = (e) => [...new Set(e)], sa = (e) => e.map((s) => Ct[s]), lt = (e, s) => e.flatMap((a) => a[s]), aa = (e) => ke(e.map((s) => s.description)).join(", "), na = (e) => e.reduce((s, a) => (a.mimeTypes.forEach((n) => {
  s[n] = ke([...s[n] ?? [], ...a.extensions.map((u) => u.toLowerCase())]);
}), s), {}), Ze = (e) => {
  const s = sa(e), a = ke(lt(s, "extensions").map((n) => n.toLowerCase()));
  return { description: aa(s), dropzoneAccept: na(s), extensions: a, inputAccept: a.join(","), mimeTypes: ke(lt(s, "mimeTypes")) };
}, me = Ze(wt), ya = Ze(ta), va = Ze(["pdf"]), ra = (e, s) => s.extensions.includes(e.name.slice(e.name.lastIndexOf(".")).toLowerCase()), Sa = (e) => ra(e, me);
me.mimeTypes;
me.extensions;
const Na = me.inputAccept, Ca = me.dropzoneAccept, wa = me.description;
export { Ca as D, Na as F, me as L, va as P, ya as Q, Ws as R, ja as S, mt as a, pt as b, Ds as c, Te as d, ra as e, Ks as f, Ps as g, Me as h, W as i, zs as j, ha as k, vs as l, us as m, ba as n, vt as o, wa as p, Sa as q, Qe as s, Pe as t, qs as u, Ke as v, ga as w };
