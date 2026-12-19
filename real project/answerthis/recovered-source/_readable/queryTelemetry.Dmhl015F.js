import { j as e, y as xe, I as Rt, B as Pe, aA as it, iC as Lt, iD as Mt, aI as Bt, C as _t, gv as zt, iE as $t, al as Ot, ar as Gt, iF as It, A as Ne, iG as Je, iH as qt } from "./index.B4KJdnIm.js";
import { bL as Ht, r as s, n as Wt, X as ke, A as Ut, s as Ie, R as Kt, aQ as $e, aO as Le, aX as ct, F as Vt, b as Ye, aj as Xt, h as Qt, aH as Jt } from "./utils.B3KshGJL.js";
import { D as dt, a as ut, b as mt, h as Yt, i as Zt, c as Ze } from "./dropdown-menu.CmGA4bIr.js";
import { s as en, d as tn, C as pt, e as nn, f as rn, T as sn, g as an, h as on, i as ln, o as cn, j as dn, k as De, J as et, l as un, m as mn, n as pn, O as tt, p as fn, q as xn } from "./contentAnalysisApi.C74ZkQJC.js";
import { T as hn, a as gn, b as bn, c as yn } from "./tabs.DU21cn_S.js";
import { r as qe } from "./vendor.GQQ2lcjK.js";
import { S as vn } from "./SearchableProjectList.JuYwrw7e.js";
import { a as wn, R as jn } from "./ConnectionsPanel.DVl2e3Zl.js";
import { P as Nn, a as En, b as Cn } from "./popover.BQOmBcWv.js";
import { m as kn } from "./ReaderAuthorize.Dutvh10t.js";
import { C as ne } from "./composerIcons.BHDq9tLM.js";
import { M as Sn } from "./MovePaperModal.BbVwGtd0.js";
import { s as nt } from "./webPage.D4IMis4Z.js";
function Tr({ open: t, onClick: n, label: a = "Templates", chip: d = false, triggerRef: m, iconOnlyOnPhone: u = false }) {
  return e.jsxs("button", { ref: m, type: "button", onClick: n, "aria-pressed": t, "aria-label": u ? a : void 0, className: xe("flex shrink-0 items-center gap-1 border border-transparent transition-colors [@media(pointer:coarse)]:h-9", d ? "h-[26px] rounded px-[7px]" : "h-7 rounded-sm px-1", !t && "hover:bg-[var(--bg-hover)]", t && "border-[var(--sidebar-btn-border)] bg-[var(--citation-pill-bg)] text-[var(--accent-primary)] hover:bg-[var(--citation-pill-bg)]"), children: [e.jsx(Ht, { size: 16, "aria-hidden": "true" }), e.jsx("span", { className: xe("font-Geist font-medium", d ? "text-xs leading-[1.5]" : "text-[13px]", u && "max-sm:sr-only"), children: a })] });
}
function Ar({ template: t, format: n, onFormatChange: a, onRemove: d, onChange: m, targetsOpenDocument: u = false }) {
  const c = en(t), v = (p) => rn(t, p, u), w = tn(t), [D, A] = s.useState(null), j = t.guidelines ? `${t.name} \xB7 Your guidelines` : t.name;
  return e.jsxs("div", { title: j, className: "flex min-w-0 max-w-full max-sm:w-full items-center gap-3 self-start rounded-xl border border-[var(--citation-pill-border)] bg-[var(--citation-pill-bg)] px-[11px] py-2.5 font-Geist sm:gap-[49px]", children: [e.jsxs("div", { className: "flex min-w-0 items-center gap-2 max-sm:flex-1", children: [w && D !== w ? e.jsx("img", { src: w, alt: "", onError: () => A(w), className: "h-[43px] w-[33px] shrink-0 rounded-[2px] bg-[var(--bg-primary)] object-cover object-top" }) : e.jsx(pt, { category: t.category, className: "size-[33px] shrink-0 rounded [&_svg]:size-4" }), e.jsxs("div", { className: "flex min-w-0 flex-col gap-1 leading-[1.5] sm:min-w-[143px]", children: [e.jsx("p", { className: "truncate text-[13px] font-semibold text-[var(--sidebar-text-primary)]", children: j }), e.jsxs("p", { className: "flex flex-wrap items-center gap-x-1 text-xs text-[var(--editor-meta)]", children: [nn(t)[0], " \xB7", c.length > 1 ? e.jsxs(dt, { children: [e.jsx(ut, { asChild: true, children: e.jsxs("button", { type: "button", "aria-label": `Template format: ${v(n)}`, className: "flex items-center gap-0.5 rounded-sm text-[var(--editor-meta)] hover:text-[var(--sidebar-text-primary)] [@media(pointer:coarse)]:min-h-10", children: [v(n), e.jsx(Wt, { size: 12, "aria-hidden": "true" })] }) }), e.jsx(mt, { align: "start", children: e.jsx(Yt, { value: n, onValueChange: (p) => a(p), children: c.map((p) => e.jsx(Zt, { value: p, children: v(p) }, p)) }) })] }) : e.jsx("span", { children: v(n) })] })] })] }), e.jsxs("div", { className: "flex shrink-0 items-center gap-2 max-sm:gap-1", children: [m && e.jsx("button", { type: "button", onClick: m, className: "rounded-sm text-xs font-semibold leading-[1.5] text-[var(--accent-primary)] hover:underline [@media(pointer:coarse)]:min-h-10", children: "Change" }), e.jsx("button", { type: "button", onClick: d, "aria-label": `Remove ${t.name} template`, className: "flex size-3.5 items-center justify-center rounded-sm text-[var(--sidebar-text-primary)] hover:bg-[var(--citation-pill-border)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] [@media(pointer:coarse)]:size-10 max-sm:size-7", children: e.jsx(ke, { size: 14, "aria-hidden": "true" }) })] })] });
}
function Tn({ followup: t, children: n }) {
  return e.jsx("div", { className: xe("-m-2 flex overflow-x-auto p-2", t ? "gap-4" : "gap-3"), children: n });
}
function Fr(t) {
  return e.jsx(sn, { renderDesktop: (n, a) => e.jsx(An, { ...t, params: n, update: a }), open: true, composer: true, initialCategory: t.initialCategory ?? "journal_article", allowProvidedGuidelines: t.allowProvidedGuidelines, targetsOpenDocument: t.targetsOpenDocument, chooseFormat: t.chooseFormat, onSelect: t.onSelect, onOpenChange: (n) => !n && t.onClose() });
}
function An({ params: t, update: n, onSelect: a, allowProvidedGuidelines: d = false, onViewAll: m, onClose: u, followup: c = false, targetsOpenDocument: v = false }) {
  const [w, D] = s.useState(null), { q: A, category: j } = t, p = (S) => n({ q: S }), L = (S) => n({ category: S }), { data: N, isPending: _, isError: I, refetch: K } = an(), V = on(), P = ln(A), C = !!A.trim(), z = cn(N?.templates ?? [], tt), R = z.some(({ id: S }) => S === j) ? j : "all";
  s.useEffect(() => {
    N && j !== R && L("all");
  }, [N, j, R]);
  const O = dn(N?.templates ?? [], tt).filter((S) => R === "all" || S.category === R), B = P.pending ? void 0 : P.data, J = C ? B?.filtered_total : V.data, W = C && B?.filtered_total === 0, U = B ? B.filtered_total - B.results.length : 0;
  s.useEffect(() => {
    const S = ($) => {
      $.key === "Escape" && !$.defaultPrevented && !($.target instanceof Element && $.target.closest('[role="dialog"]')) && ($.preventDefault(), u());
    };
    return document.addEventListener("keydown", S), () => document.removeEventListener("keydown", S);
  }, [u]);
  const b = (S, $) => e.jsxs(Tn, { followup: c, children: [S.map((ee) => e.jsx(fn, { template: ee, size: c ? "followup" : "panel", composer: true, targetsOpenDocument: v, onUse: a, onPreview: D }, ee.id)), $] }), ie = B && U > 0 && e.jsxs("button", { type: "button", onClick: () => m(A), className: "flex h-[204px] w-[169px] shrink-0 flex-col items-center justify-center gap-2 rounded-[9px] border border-dashed border-[var(--sidebar-border)] bg-[var(--bg-primary)] font-Geist text-[13px] font-medium text-[var(--accent-primary)] hover:border-[var(--template-card-border-active)]", children: [e.jsx(Ut, { size: 18, "aria-hidden": "true" }), "See all ", B.filtered_total.toLocaleString("en-US"), " results"] });
  return e.jsxs("section", { "aria-label": "Templates", className: xe("flex w-full min-w-0 flex-col p-4", c ? "gap-4 rounded-xl border border-[var(--border-chrome)] bg-[var(--bg-primary)] shadow-[0_4px_12px_rgba(13,10,44,0.06)]" : "max-w-[773px] gap-6 rounded-2xl border border-[var(--sidebar-border)] bg-[var(--bg-sidebar)] max-sm:pb-24"), children: [e.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [e.jsx("h2", { className: "mr-auto font-Geist text-sm font-semibold leading-[1.5] tracking-[-0.14px] text-[var(--sidebar-text-primary)]", children: "Templates" }), e.jsxs("div", { className: "relative order-last w-full min-w-0 sm:order-none sm:w-[250px]", children: [e.jsx(Ie, { size: 20, "aria-hidden": "true", className: "pointer-events-none absolute left-2 top-2.5 text-[var(--editor-meta)]" }), e.jsx(Rt, { "aria-label": "Find your journal", placeholder: "Find your journal", value: A, onChange: (S) => p(S.target.value), onKeyDown: (S) => {
    S.key === "Enter" && (S.preventDefault(), S.stopPropagation(), m(A));
  }, className: "h-10 min-w-0 rounded-lg border-[var(--border-chrome)] bg-[var(--bg-primary)] pl-9 pr-2 font-Geist text-[13px] tracking-[-0.13px] shadow-[var(--top-bar-button-shadow)] placeholder:text-[var(--sidebar-text-meta)] focus-visible:border-[var(--template-card-border-active)] focus-visible:ring-0" })] }), e.jsxs("div", { className: "flex shrink-0 items-center gap-2.5", children: [!W && e.jsxs(Pe, { type: "button", onClick: () => m(C ? A : void 0), variant: "link", className: xe("h-auto min-h-9 p-0 font-Geist text-[13px] leading-[1.5] text-[var(--accent-primary)] sm:min-h-0", c ? "font-semibold tracking-[-0.13px]" : "font-medium"), children: ["View all", !c && typeof J == "number" && ` ${J.toLocaleString("en-US")}`] }), e.jsx(Pe, { type: "button", onClick: u, "aria-label": "Close templates", variant: "ghost", className: "flex size-9 items-center justify-center rounded-sm p-0 text-[var(--sidebar-text-primary)] hover:bg-[var(--bg-sidebar-hover)] sm:size-5 [@media(pointer:coarse)]:size-10", children: e.jsx(ke, { size: 20, "aria-hidden": "true" }) })] })] }), C ? e.jsxs("div", { className: "flex flex-col gap-6", children: [e.jsx("p", { "aria-live": "polite", className: "flex min-h-7 min-w-0 flex-wrap items-baseline gap-x-2 font-Geist", children: B ? B.filtered_total === 0 ? !B.journals_unavailable && e.jsx("span", { className: "min-w-0 max-w-full text-[13px] text-[var(--editor-meta)] [overflow-wrap:anywhere]", children: d ? e.jsxs(e.Fragment, { children: ["Not in our library yet \u2014", " ", e.jsx(Pe, { type: "button", variant: "link", className: "h-auto p-0 font-Geist text-[13px] font-medium tracking-[-0.13px] text-[var(--accent-primary)]", onClick: () => m(A, true), children: "add it as a PDF, link or text" })] }) : `No templates or journals match \u201C${P.query}\u201D.` }) : e.jsxs(e.Fragment, { children: [e.jsxs("strong", { className: "text-sm font-semibold tracking-[-0.14px] text-[var(--sidebar-text-primary)]", children: [B.filtered_total.toLocaleString("en-US"), " ", B.filtered_total === 1 ? "result" : "results"] }), e.jsxs("span", { className: "min-w-0 max-w-full text-[13px] tracking-[-0.13px] text-[var(--editor-meta)] [overflow-wrap:anywhere]", children: ["for \u201C", P.query, "\u201D", B.filtered_total > B.results.length && `, showing the top ${B.results.length}`] })] }) : !P.isError && e.jsx("span", { className: "text-[13px] text-[var(--editor-meta)]", children: "Searching\u2026" }) }), P.isError ? e.jsx(De, { onRetry: () => P.refetch(), children: "Search did not load." }) : e.jsxs(e.Fragment, { children: [B?.journals_unavailable && e.jsx(et, { onRetry: () => P.refetch() }), W && !B?.journals_unavailable && e.jsx(un, { query: A, allowProvidedGuidelines: false, composer: true, targetsOpenDocument: v, suggestions: (N?.templates ?? []).slice(0, 3), onSelect: a, onPreview: D }), !!P.data?.results.length && b(P.data.results, ie)] })] }) : e.jsxs(hn, { value: R, onValueChange: (S) => L(S), className: "min-w-0", children: [z.length > 1 && e.jsx(gn, { "aria-label": "Template categories", className: xe("flex h-auto justify-start overflow-x-auto rounded-none bg-transparent p-0", c ? "gap-1" : "gap-4"), children: [{ id: "all", label: "All" }, ...z].map(({ id: S, label: $ }) => e.jsxs(bn, { value: S, onFocus: (ee) => ee.currentTarget.scrollIntoView?.({ block: "nearest", inline: "nearest" }), className: c ? "h-[30px] shrink-0 gap-1 rounded-lg border border-transparent px-2 py-1 font-Geist text-[13px] font-normal leading-[1.5] text-[var(--editor-meta)] hover:text-[var(--editor-selected)] data-[state=active]:border-[var(--border-chrome)] data-[state=active]:bg-[var(--bg-primary)] data-[state=active]:font-semibold data-[state=active]:text-[var(--editor-selected)] data-[state=active]:shadow-none" : "h-7 shrink-0 rounded-none border-b-2 border-transparent px-0 pb-[5px] pt-0 font-Geist text-sm font-normal leading-[1.5] tracking-[-0.14px] text-[var(--sidebar-text-secondary)] hover:text-[var(--color-pure-black)] data-[state=active]:border-[var(--color-pure-black)] data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-[var(--color-pure-black)] data-[state=active]:shadow-none", children: [c && S !== "all" && e.jsx(pt, { category: S, className: "size-5 rounded-[2px] [&_svg]:size-3" }), $] }, S)) }), e.jsxs(yn, { value: R, className: c ? "mt-4" : "mt-6", children: [N?.journals_unavailable && e.jsx(et, { onRetry: () => K() }), _ && e.jsx(De, { loading: true, children: "Loading templates\u2026" }), I && e.jsx(De, { onRetry: () => K(), children: "Templates did not load." }), N && O.length === 0 && e.jsx(De, { children: "No templates yet." }), b(O)] })] }), (C || R === "journal_article") && e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-Geist leading-[1.5]", children: [d && e.jsxs("p", { className: "flex flex-wrap items-center gap-x-2 text-[13px] tracking-[-0.13px] text-[var(--editor-meta)]", children: ["Can't find your journal?", e.jsx(Pe, { type: "button", variant: "link", className: "h-auto p-0 font-Geist text-[13px] font-medium tracking-[-0.13px] text-[var(--accent-primary)] [@media(pointer:coarse)]:min-h-10", onClick: () => m(W ? A : "", true), children: "Add it as a PDF, link or text" })] }), e.jsx("p", { className: "ml-auto text-xs tracking-[-0.12px] text-[var(--editor-meta)]", children: "Journals use the publisher's LaTeX files where available" })] }), w && e.jsx(mn, { overlayClassName: pn, composer: true, targetsOpenDocument: v, template: w, onUse: (S) => {
    D(null), a(S);
  }, onClose: () => D(null) })] });
}
function Fn(t, n) {
  return [t.trim(), n.trim()].filter(Boolean).join(" \u2022 ");
}
const Pn = 3, Oe = (t) => t.trim().replace(/^@/, "").replace(/\s*-\s*/g, " ").replace(/\s+/g, " ").toLowerCase(), ft = (t) => ({ id: `project-${t.id}`, display: `library - ${t.project_name}`, category: "project", color: "#dc2626", type: "static", paperCount: t.counts?.papers }), Dn = (t) => ({ id: "project-browser", display: `Browse all ${t} library folders\u2026`, category: "project-browser", color: "currentColor", type: "static" }), Rn = (t, n) => {
  const a = Oe(n);
  return t.filter((d) => Oe(`library - ${d.project_name}`).includes(a));
}, xt = (t, n) => {
  const a = Rn(t, n), d = a.slice(0, Pn).map(ft);
  return a.length > d.length ? [...d, Dn(t.length)] : d;
}, Ee = (t) => t.category === "project-browser", ht = (t) => {
  const n = Oe(t);
  return !!n && ("library".startsWith(n) || n.startsWith("library "));
}, Ln = (t) => `${t} ${t === 1 ? "paper" : "papers"}`, Mn = /\[(topic|project|document|journal)\]/;
function gt(t) {
  switch (t) {
    case "topic":
      return "your topic";
    case "project":
      return "your project";
    case "document":
      return "your document";
    case "journal":
      return "journal name";
    default:
      return t;
  }
}
function me(t) {
  if (!t.querySelector("[data-prompt-blank]")) return t.textContent || "";
  const n = t.cloneNode(true);
  return n.querySelectorAll("[data-prompt-blank]").forEach((a) => {
    a.replaceWith(`[${a.dataset.promptBlank}]`);
  }), n.textContent || "";
}
function rt(t, n, a) {
  if (!a) {
    t.textContent = n;
    return;
  }
  const d = document.createDocumentFragment();
  for (const m of n.split(/(\[(?:topic|project|document|journal)\])/)) {
    const u = m.match(Mn);
    if (!u) {
      d.append(document.createTextNode(m));
      continue;
    }
    const c = document.createElement("span");
    c.dataset.promptSlot = u[1], c.dataset.promptBlank = u[1], c.className = "prompt-blank", c.textContent = gt(u[1]), c.title = `Replace ${u[1]}`, d.append(c);
  }
  t.replaceChildren(d);
}
function st(t) {
  t.closest("[contenteditable]")?.focus();
  const n = document.createRange();
  n.selectNodeContents(t);
  const a = window.getSelection();
  a?.removeAllRanges(), a?.addRange(n);
}
function Bn(t) {
  t.querySelectorAll("[data-prompt-slot]").forEach((n) => {
    n.dataset.promptBlank ? n.replaceWith(`[${n.dataset.promptBlank}]`) : n.replaceWith(...n.childNodes);
  });
}
function ze(t) {
  t.querySelectorAll("[data-prompt-slot]").forEach((n) => {
    n.textContent === gt(n.dataset.promptSlot ?? "") ? (n.dataset.promptBlank = n.dataset.promptSlot, n.classList.add("prompt-blank"), n.title = `Replace ${n.dataset.promptSlot}`) : (delete n.dataset.promptBlank, n.classList.remove("prompt-blank"), n.removeAttribute("title"));
  });
}
const Ge = 5, _n = 8e3, bt = Kt.forwardRef(({ className: t, position: n, height: a, children: d }, m) => {
  const { above: u, roomBelow: c } = n, v = c < a + Ge && u.room > c, w = e.jsx("div", { ref: m, className: t, style: v ? { position: "fixed", top: "auto", bottom: u.bottom, left: u.left, ...u.room < a && { maxHeight: u.room } } : { top: n.top, left: n.left }, children: d });
  return v ? qe.createPortal(w, document.body) : w;
});
bt.displayName = "SuggestionsDropdown";
const zn = ({ author: t, year: n }) => {
  const a = Fn(t, n);
  return a ? e.jsx("div", { className: "paper-meta", children: a }) : null;
}, $n = (t) => t.replace(/^@?\d+[.)\]\s]*/, "").replace(/^[A-Z]+\d+[.)\]\s]*/, "").replace(/^\[\d+\]\s*/, "").replace(/^\(\d+\)\s*/, "").trim(), On = (t) => {
  const n = $n(t.title);
  return { id: `paper-${t.id}`, display: n, category: "paper", color: "#059669", type: "dynamic", paperData: { title: n, author: t.author, year: t.year } };
}, Gn = async (t) => {
  try {
    return (await Lt(t, 5)).map(On);
  } catch (n) {
    return console.error("Error fetching paper suggestions:", n), [];
  }
}, In = async (t) => {
  try {
    return (await Mt(t)).map((a) => ({ id: `document-${a.id}`, display: a.title || "Untitled document", category: "document", color: "#2563eb", type: "dynamic", folderName: a.folder }));
  } catch (n) {
    return console.error("Error fetching draft suggestions:", n), [];
  }
}, qn = async (t, n) => {
  const a = xt(t, n);
  if (ht(n)) return a;
  const [d, m] = await Promise.all([Gn(n), In(n)].map((u) => Promise.race([u, new Promise((c) => setTimeout(() => c([]), _n))])));
  return [...a, ...d, ...m];
}, Pr = ({ placeholder: t = "Type something...", describedBy: n, value: a, autoFocus: d = false, compact: m = false, templatePrompt: u = false, blankSelection: c, onContentChange: v, onMentionDataChange: w, onSubmit: D, onLargePaste: A, onClick: j }) => {
  const [p, L] = s.useState(a || ""), [N, _] = s.useState(null), [I, K] = s.useState([]), [V, P] = s.useState(false), [C, z] = s.useState(null), [R, O] = s.useState(-1), [B, J] = s.useState(false), [W, U] = s.useState(false), b = s.useRef(null), ie = s.useRef(null), S = s.useRef(null), $ = s.useRef(null), ee = s.useRef(null), re = s.useRef(null);
  s.useEffect(() => {
    d && b.current && b.current.focus();
  }, [d]);
  const { projects: se } = it();
  s.useEffect(() => {
    a !== void 0 && a !== p && L(a);
  }, [a, p]), s.useEffect(() => {
    if (b.current && !u && Bn(b.current), b.current && me(b.current) !== p && !B) {
      rt(b.current, p, u);
      const r = document.createRange(), i = window.getSelection();
      i && (r.selectNodeContents(b.current), r.collapse(false), i.removeAllRanges(), i.addRange(r));
    }
  }, [p, B, u]), s.useEffect(() => {
    if (!c || c === ie.current || p !== c.prompt || B) return;
    const r = Array.from(b.current?.querySelectorAll("[data-prompt-blank]") ?? []).find((i) => i.dataset.promptBlank === c.blank);
    r && (st(r), ie.current = c);
  }, [c, p, B]);
  const ae = s.useCallback(() => {
    const r = window.getSelection();
    if (r && r.rangeCount > 0 && b.current) {
      const i = r.getRangeAt(0), f = i.cloneRange();
      return f.selectNodeContents(b.current), f.setEnd(i.endContainer, i.endOffset), f.toString().length;
    }
    return 0;
  }, []), ce = s.useCallback(() => {
    const r = window.getSelection();
    !!r?.rangeCount && !!b.current?.contains(r.anchorNode) && (re.current = r.getRangeAt(0).cloneRange());
    const f = re.current;
    if (f) {
      const x = f.getBoundingClientRect(), l = b.current?.getBoundingClientRect();
      if (l && x.width >= 0 && x.height >= 0) {
        const T = x.bottom - l.top + 5;
        let g = x.left - l.left;
        const h = 300, E = l.width;
        if (g + h > E && (g = E - h, g < 0 && (g = 0)), T >= 0 && g >= 0) {
          const F = window.visualViewport, k = F?.offsetTop ?? 0;
          let Y = F ? k + F.height : window.innerHeight;
          for (let q = b.current?.parentElement; q; q = q.parentElement) /auto|scroll|hidden|clip/.test(getComputedStyle(q).overflowY) && (Y = Math.min(Y, q.getBoundingClientRect().bottom));
          return { top: T, left: g, roomBelow: Y - x.bottom, above: { bottom: window.innerHeight - x.top + Ge, left: l.left + g, room: x.top - k - 2 * Ge } };
        }
      }
    }
    return null;
  }, []), de = s.useCallback((r, i) => {
    const f = r.substring(0, i);
    if (b.current) {
      const T = window.getSelection();
      if (T && T.rangeCount > 0) {
        const g = T.getRangeAt(0), h = g.startContainer;
        if (h.nodeType === Node.TEXT_NODE) {
          if (h.parentElement?.classList.contains("mention-tag")) return null;
          const y = h.previousSibling;
          if (y && y.nodeType === Node.ELEMENT_NODE && y.classList.contains("mention-tag") && g.startOffset <= 2 && !(h.textContent?.substring(0, g.startOffset) || "").includes("@")) return null;
        }
      }
    }
    const x = /@([^@]*)$/, l = f.match(x);
    if (l) {
      const T = l[0], g = l[1], h = f.length - T.length;
      if (b.current) {
        const E = window.getSelection();
        if (E && E.rangeCount > 0) {
          const y = E.getRangeAt(0), F = y.startContainer;
          if (F.nodeType === Node.TEXT_NODE) {
            const k = F.textContent || "", Y = y.startOffset;
            if (!k.substring(0, Y).match(/@[^@]*$/)) return null;
          }
        }
      }
      return console.log("\u{1F50D} Mention match found:", { fullMatch: T, keyword: g, startPosition: h, textBeforeCaret: f, caretPosition: i }), { trigger: "@", keyword: g, position: h };
    }
    return null;
  }, []), ue = s.useCallback((r, i) => {
    if (!b.current) return false;
    const f = b.current, x = window.getSelection();
    if (!x) return false;
    try {
      const l = document.createElement("span");
      l.className = "mention-tag", l.setAttribute("data-id", r.id), l.setAttribute("data-username", r.display), l.setAttribute("data-category", r.category), console.log("\u{1F3F7}\uFE0F Creating mention tag:", { display: r.display, category: r.category, id: r.id }), l.style.color = "white", l.style.padding = "2px 6px", l.style.borderRadius = "4px", l.style.fontSize = "14px", l.style.fontWeight = "500", l.style.marginRight = "4px";
      const T = r.display.length > 50 ? r.display.substring(0, 50) + "..." : r.display;
      l.textContent = `@${T}`, l.contentEditable = "false";
      const g = document.createTreeWalker(f, NodeFilter.SHOW_TEXT, null);
      let h = 0, E = null, y = 0;
      for (; g.nextNode(); ) {
        const F = g.currentNode, k = F.textContent?.length || 0;
        if (h <= i.position && i.position < h + k) {
          E = F, y = i.position - h;
          break;
        }
        h += k;
      }
      if (E) {
        const F = document.createRange(), k = i.keyword.length + 1;
        F.setStart(E, y), F.setEnd(E, y + k), F.deleteContents();
        const Y = document.createTextNode("\u200B");
        F.insertNode(Y), F.insertNode(l);
        const q = document.createTextNode(" ");
        l.parentNode?.insertBefore(q, l.nextSibling);
        const le = document.createRange();
        return le.setStartAfter(q), le.setEndAfter(q), x.removeAllRanges(), x.addRange(le), true;
      }
      return false;
    } catch (l) {
      return console.error("Error inserting mention tag:", l), false;
    }
  }, []), Se = s.useCallback((r, i) => {
    $.current && clearTimeout($.current), $.current = setTimeout(() => {
      const f = de(r, i);
      if (f) {
        console.log("\u{1F50D} Mention detected:", f, "Text:", r), _(f);
        const x = ce();
        x ? z(x) : (z(null), _(null), U(false));
      } else N && console.log("\u{1F6AB} Clearing mention detection"), _(null), z(null), K((x) => x.length === 0 ? x : []), O(-1), U(false);
    }, 300);
  }, [de, ce, N]);
  s.useEffect(() => {
    if (!N) {
      K((x) => x.length === 0 ? x : []), P(false);
      return;
    }
    const r = N.keyword;
    if (r.length < 3) {
      K(xt(se, r)), P(false);
      return;
    }
    let i = false;
    P(true);
    const f = setTimeout(async () => {
      const x = await qn(se, r);
      i || K(x), i || P(false);
    }, 200);
    return () => {
      i = true, clearTimeout(f);
    };
  }, [N, se]);
  const oe = s.useCallback(() => {
    if (!b.current) return { text: "", tags: [], addedProjectIds: [], addedPaperIds: [] };
    const r = b.current, i = r.querySelectorAll(".mention-tag"), f = Array.from(i).map((y) => ({ id: y.getAttribute("data-id") || "", display: y.textContent?.replace("@", "") || "", category: y.getAttribute("data-category") || "" })), x = r.cloneNode(true);
    x.querySelectorAll(".mention-tag").forEach((y) => {
      const F = y.textContent || "", k = document.createTextNode(F);
      y.parentNode?.replaceChild(k, y);
    });
    const T = me(x), g = [], h = [], E = [];
    return f.forEach((y) => {
      if (y.category === "project") {
        const F = y.id.replace("project-", "");
        g.push(F);
      } else if (y.category === "library" || y.category === "paper") {
        const F = y.id.replace("paper-", "");
        h.push(F);
      } else y.category === "document" && E.push(y.id.replace("document-", ""));
    }), console.log("\u{1F3F7}\uFE0F Extracted mention data:", { originalText: r.textContent, textWithMentions: T, tags: f, addedProjectIds: g, addedPaperIds: h }), { text: T, tags: f, addedProjectIds: g, addedPaperIds: h, addedDocumentIds: E };
  }, []), Q = s.useCallback(() => {
    _(null), K([]), z(null), O(-1), U(false);
  }, []), he = s.useCallback((r) => {
    if (r.nativeEvent.isComposing) return;
    if (C && r.key === "Escape") {
      r.preventDefault(), Q();
      return;
    }
    const i = r.key === "Enter" ? de(b.current?.textContent || "", ae()) : null, f = I[R], x = !!i && !!f && (!V && i.keyword === N?.keyword || !!i.keyword.trim() && f.display.toLowerCase().includes(i.keyword.trim().toLowerCase()));
    if (C && I.length > 0 && (r.key !== "Enter" || x)) {
      switch (r.key) {
        case "ArrowDown":
          r.preventDefault(), O((l) => l < I.length - 1 ? l + 1 : 0);
          break;
        case "ArrowUp":
          r.preventDefault(), O((l) => l > 0 ? l - 1 : I.length - 1);
          break;
        case "Enter":
          r.preventDefault(), ee.current?.(f, i);
          break;
      }
      return;
    }
    if (r.key === "Enter") {
      if (r.shiftKey) return;
      r.preventDefault(), $.current && clearTimeout($.current), C && Q(), D && D();
      return;
    }
    if (r.key === "ArrowLeft" || r.key === "ArrowRight") {
      const l = window.getSelection();
      if (l && l.rangeCount > 0 && b.current) {
        const T = l.getRangeAt(0), g = T.startContainer;
        if (g.nodeType === Node.TEXT_NODE) {
          if (r.key === "ArrowLeft") {
            const h = g.previousSibling;
            if (h && h.nodeType === Node.ELEMENT_NODE && h.classList.contains("mention-tag") && T.startOffset === 0) {
              r.preventDefault();
              const E = document.createRange();
              E.setStartBefore(h), E.setEndBefore(h), l.removeAllRanges(), l.addRange(E);
              return;
            }
          } else if (r.key === "ArrowRight") {
            const h = g.nextSibling;
            if (h && h.nodeType === Node.ELEMENT_NODE && h.classList.contains("mention-tag") && T.startOffset === (g.textContent?.length || 0)) {
              r.preventDefault();
              const E = document.createRange();
              E.setStartAfter(h), E.setEndAfter(h), l.removeAllRanges(), l.addRange(E);
              return;
            }
          }
        } else if (g.nodeType === Node.ELEMENT_NODE) {
          const h = g;
          if (r.key === "ArrowLeft") {
            const E = h.previousSibling;
            if (E && E.nodeType === Node.ELEMENT_NODE && E.classList.contains("mention-tag")) {
              r.preventDefault();
              const y = document.createRange();
              y.setStartBefore(E), y.setEndBefore(E), l.removeAllRanges(), l.addRange(y);
              return;
            }
          } else if (r.key === "ArrowRight") {
            const E = h.nextSibling;
            if (E && E.nodeType === Node.ELEMENT_NODE && E.classList.contains("mention-tag")) {
              r.preventDefault();
              const y = document.createRange();
              y.setStartAfter(E), y.setEndAfter(E), l.removeAllRanges(), l.addRange(y);
              return;
            }
          }
        }
      }
    }
  }, [Q, de, C, R, ae, V, D, I, N]);
  s.useEffect(() => {
    if (R >= 0 && S.current) {
      const r = S.current.querySelector(`.suggestion-item:nth-child(${R + 1})`);
      if (r) {
        const i = S.current, f = i.scrollTop, x = i.clientHeight, l = r.offsetTop, T = r.offsetHeight;
        l < f ? i.scrollTop = l : l + T > f + x && (i.scrollTop = l + T - x);
      }
    }
  }, [R]), s.useEffect(() => {
    const r = (i) => {
      S.current && !S.current.contains(i.target) && b.current && !b.current.contains(i.target) && Q();
    };
    if (C) return document.addEventListener("mousedown", r), () => {
      document.removeEventListener("mousedown", r);
    };
  }, [Q, C]);
  const Te = C !== null;
  s.useEffect(() => {
    if (!Te) return;
    const r = () => {
      const x = ce();
      x && z(x);
    };
    let i = [];
    const f = (x) => {
      x.target instanceof Node && S.current?.contains(x.target) || (r(), i.forEach(clearTimeout), i = [50, 300].map((l) => setTimeout(r, l)));
    };
    return window.addEventListener("scroll", f, true), window.addEventListener("resize", f), () => {
      i.forEach(clearTimeout), window.removeEventListener("scroll", f, true), window.removeEventListener("resize", f);
    };
  }, [Te, ce]), s.useEffect(() => {
    I.length > 0 ? O(0) : O(-1);
  }, [I]);
  const Ae = s.useCallback((r) => {
    r.preventDefault();
    const i = r.clipboardData, f = i.getData("text/html"), x = i.getData("text/plain");
    if (x && x.length > 2e3 && A) {
      A(x);
      return;
    }
    const l = window.getSelection();
    if (!l || !l.rangeCount) return;
    const T = l.getRangeAt(0);
    try {
      if (T.deleteContents(), f && f.includes("mention-tag")) {
        const g = document.createElement("div");
        g.innerHTML = f;
        const h = document.createDocumentFragment();
        Array.from(g.childNodes).forEach((E) => {
          if (E.nodeType === Node.ELEMENT_NODE) {
            const y = E;
            if (y.classList.contains("mention-tag")) {
              const F = y.cloneNode(true);
              h.appendChild(F);
            } else (y.tagName === "DIV" || y.tagName === "P") && Array.from(y.childNodes).forEach((F) => {
              if (F.nodeType === Node.ELEMENT_NODE) {
                const k = F;
                k.classList.contains("mention-tag") && h.appendChild(k.cloneNode(true));
              } else if (F.nodeType === Node.TEXT_NODE) {
                const k = F.textContent || "";
                k.trim() && h.appendChild(document.createTextNode(k));
              }
            });
          } else if (E.nodeType === Node.TEXT_NODE) {
            const y = E.textContent || "";
            y.trim() && h.appendChild(document.createTextNode(y));
          }
        }), T.insertNode(h);
      } else T.insertNode(document.createTextNode(x));
      T.collapse(false), l.removeAllRanges(), l.addRange(T), setTimeout(() => {
        b.current && ze(b.current);
        const g = b.current ? me(b.current) : "";
        L(g), v?.(g);
        const h = oe();
        console.log("Pasted Mention Data:", h), w?.(h);
      }, 0);
    } catch (g) {
      console.error("Error handling paste:", g), T.deleteContents(), T.insertNode(document.createTextNode(x)), setTimeout(() => {
        b.current && ze(b.current);
        const h = b.current ? me(b.current) : "";
        L(h), v?.(h);
      }, 0);
    }
  }, [oe, v, w, A]), ge = (r) => {
    if (B) return;
    ze(r.currentTarget);
    const i = me(r.currentTarget);
    L(i), v?.(i);
    const f = oe();
    console.log("Mention Data:", f), w?.(f);
    const x = ae();
    Se(r.currentTarget.textContent || "", x);
  };
  s.useEffect(() => {
    b.current && me(b.current) !== p && !b.current.querySelector(".mention-tag") && !B && rt(b.current, p, u);
  }, [p, B, u]), s.useEffect(() => () => {
    $.current && clearTimeout($.current);
  }, []);
  const X = (r, i) => {
    if (Ee(r)) {
      U(true), O(-1);
      return;
    }
    const f = i ?? N;
    if (!f || !b.current) return;
    $.current && clearTimeout($.current), J(true);
    const x = ue(r, f);
    if (Q(), x) setTimeout(() => {
      if (b.current) {
        const l = me(b.current);
        L(l), v?.(l);
        const T = oe();
        console.log("Updated Mention Data:", T), w?.(T);
      }
      J(false);
    }, 10);
    else {
      console.warn("Falling back to text-only insertion");
      const l = p.substring(0, f.position), T = p.substring(f.position + f.keyword.length + 1), g = l + `@${r.display} ` + T;
      L(g), v?.(g), J(false);
    }
    b.current.focus();
  };
  ee.current = X;
  const be = (r) => {
    const i = se.find((f) => f.id === r);
    i && X(ft(i));
  }, fe = () => {
    U(false), b.current?.focus();
  }, Be = (r) => {
    r.key === "Escape" && (r.preventDefault(), r.stopPropagation(), Q(), b.current?.focus());
  }, ye = !W && !!(N && ht(N.keyword)) && I.some(Ee);
  return e.jsxs("div", { className: "mention-input-container", children: [e.jsx("div", { ref: b, contentEditable: true, suppressContentEditableWarning: true, onInput: ge, onKeyDown: he, onPaste: Ae, onClick: (r) => {
    const i = r.target.closest("[data-prompt-blank]");
    i && st(i), j?.(r);
  }, className: `mention-input ${m ? "mention-input--compact" : ""} ${p.trim() ? "" : "empty"}`, "data-placeholder": t, role: "textbox", "aria-label": t, "aria-describedby": n, "aria-multiline": "true", style: { whiteSpace: "pre-wrap", wordWrap: "break-word", minHeight: m ? "18px" : "80px", maxHeight: "200px", overflowY: "auto", fontSize: "16px", lineHeight: "1.5" } }), C && (N || V) && e.jsx(bt, { ref: S, className: `suggestions-dropdown ${W ? "suggestions-dropdown--project-browser" : ""} ${ye ? "suggestions-dropdown--library-preview" : ""}`, position: C, height: W ? 380 : ye ? 240 : 200, children: W ? e.jsx("div", { onKeyDown: Be, children: e.jsx(vn, { projects: se, inputLabel: "Search library folders", inputPlaceholder: "Search library folders\u2026", groupLabel: "Library folders", emptyMessage: "No library folders available.", noResultsMessage: "No matching library folders.", autoFocus: true, onSelect: be, footer: e.jsx("div", { className: "border-t border-[var(--border-light)] p-1.5", children: e.jsx("button", { type: "button", onClick: fe, className: "w-full rounded-sm px-2 py-2 text-left font-Geist text-[13px] font-semibold text-[var(--accent-primary)] hover:bg-[var(--bg-hover)]", children: "Back to suggestions" }) }) }) }) : V ? e.jsxs("div", { className: "suggestion-item loading", children: [e.jsx("div", { className: "loading-spinner" }), e.jsx("span", { children: "Loading suggestions..." })] }) : I.length > 0 ? I.map((r, i) => e.jsxs("div", { className: `suggestion-item ${r.category === "project" ? "project" : ""} ${Ee(r) ? "project-browser" : ""} ${R === i ? "focused" : ""}`, onClick: () => {
    O(i), X(r);
  }, children: [e.jsx("div", { className: "suggestion-avatar", children: r.category === "project" || Ee(r) ? e.jsx("div", { className: "avatar-placeholder", children: e.jsxs("svg", { className: "w-4 h-4", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [e.jsx("path", { d: "M4 19.5A2.5 2.5 0 016.5 17H20", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }), e.jsx("path", { d: "M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" })] }) }) : e.jsx("div", { className: "avatar-placeholder", children: e.jsx("svg", { className: "w-4 h-4", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: e.jsx("path", { d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) }) }) }), e.jsxs("div", { className: "suggestion-content", children: [e.jsx("div", { className: "suggestion-username", children: r.display }), r.category === "project" && r.paperCount !== void 0 && e.jsx("div", { className: "suggestion-display-name", children: Ln(r.paperCount) }), Ee(r) && e.jsx("div", { className: "suggestion-display-name", children: "Search every folder" }), r.paperData && e.jsx(zn, { ...r.paperData }), r.category === "document" && e.jsx("div", { className: "suggestion-display-name", children: r.folderName ? `Draft in ${r.folderName}` : "Draft" })] })] }, r.id)) : e.jsx("div", { className: "suggestion-item no-results", children: N && N.keyword.length >= 3 ? "No matching folders, papers or drafts." : N && N.keyword.length > 0 ? "No matching library folders." : "No library folders available." }) })] });
};
function Hn({ children: t, onUpload: n, onBrowseLibrary: a }) {
  return e.jsxs(dt, { children: [e.jsx(ut, { asChild: true, children: t }), e.jsxs(mt, { align: "start", className: "w-52", children: [e.jsxs(Ze, { onSelect: n, className: "cursor-pointer gap-2", children: [e.jsx(ne, { name: "file", size: 16 }), "Upload files"] }), e.jsxs(Ze, { onSelect: a, className: "cursor-pointer gap-2", children: [e.jsx(ne, { name: "archive", size: 16 }), "Browse library"] })] })] });
}
const at = "max-h-[min(70dvh,calc(var(--radix-popover-content-available-height)_-_2px))] overflow-y-auto overscroll-y-contain";
function Dr({ userId: t, menu: n, iconOnly: a }) {
  return t == null ? n ? e.jsx(yt, { menu: n }) : null : e.jsx(Wn, { menu: n, iconOnly: a }, t);
}
function yt({ menu: t }) {
  return e.jsx(Hn, { onUpload: t.onUpload, onBrowseLibrary: t.onBrowseLibrary, children: t.trigger });
}
function Wn({ menu: t, iconOnly: n }) {
  const [a, d] = s.useState(false);
  return s.useEffect(() => {
    const m = new AbortController();
    return kn(m.signal).then((u) => {
      m.signal.aborted || d(u !== null);
    }).catch(() => {
    }), () => m.abort();
  }, []), a ? e.jsx(Un, { menu: t, iconOnly: n }) : t ? e.jsx(yt, { menu: t }) : null;
}
function Un({ menu: t, iconOnly: n }) {
  const [a, d] = s.useState(false), [m, u] = s.useState(false), [c, v] = s.useState(null), { openModal: w } = Bt(), D = !t || m;
  function A(p) {
    d(p), p || u(false);
  }
  const j = "flex h-9 w-full items-center gap-2 rounded-lg px-2 text-left text-[13px] hover:bg-[var(--sidebar-hover-bg)]";
  return e.jsxs(e.Fragment, { children: [e.jsxs(Nn, { open: a, onOpenChange: A, children: [e.jsx(En, { asChild: true, onKeyDown: (p) => {
    p.key === "ArrowDown" && (p.preventDefault(), A(true));
  }, children: t?.trigger ?? e.jsxs("button", { type: "button", "aria-label": "Connectors", className: n ? "grid size-8 place-items-center rounded-md hover:bg-[var(--bg-hover)]" : j, children: [e.jsx($e, { size: 16, "aria-hidden": "true" }), !n && e.jsxs(e.Fragment, { children: ["Connectors", " ", e.jsx(Le, { size: 16, className: "ml-auto", "aria-hidden": "true" })] })] }) }), e.jsx(Cn, { align: "start", "aria-label": t ? "Add context" : "Connectors", collisionPadding: 12, onCloseAutoFocus: (p) => {
    c !== null && p.preventDefault();
  }, className: "w-max max-w-[calc(100vw-24px)] border-0 bg-transparent p-0 font-Geist text-[var(--sidebar-text-primary)] shadow-none", children: e.jsxs("div", { className: "flex items-start gap-2 p-px", children: [t && e.jsxs("div", { className: `${at} w-[min(18.5rem,calc(100vw-26px))] rounded-xl border border-[var(--border-light)] bg-[var(--bg-primary)] p-2 shadow-md ${m ? "hidden md:block" : ""}`, children: [e.jsxs("button", { className: j, type: "button", onClick: () => {
    A(false), t.onUpload();
  }, children: [e.jsx(ne, { name: "file", size: 16 }), " Upload files"] }), e.jsxs("button", { className: j, type: "button", onClick: () => {
    A(false), t.onBrowseLibrary();
  }, children: [e.jsx(ne, { name: "archive", size: 16 }), " Add papers from your library"] }), e.jsxs("button", { type: "button", "aria-expanded": m, className: `${j} ${m ? "bg-[var(--sidebar-hover-bg)]" : ""}`, onClick: () => u((p) => !p), children: [e.jsx($e, { size: 16, "aria-hidden": "true" }), " Connectors", e.jsx(Le, { size: 16, className: "ml-auto text-[var(--sidebar-text-icon)]", "aria-hidden": "true" })] })] }), D && e.jsxs("section", { "aria-label": "Connector picker", className: `${at} w-[min(25rem,calc(100vw-26px))] rounded-xl border border-[var(--border-light)] bg-[var(--bg-primary)] p-4 shadow-md`, children: [t && e.jsx("button", { type: "button", className: "mb-2 text-sm md:hidden", onClick: () => u(false), children: "Back" }), e.jsx(wn, { onManage: () => {
    A(false), w("connections");
  }, onRequest: (p) => {
    v(p), A(false);
  } })] })] }) })] }), c !== null && e.jsx(jn, { toolName: c, onClose: () => v(null) })] });
}
const Kn = (t, n) => n.every((a) => t.has(a)) ? t : /* @__PURE__ */ new Set([...t, ...n]), Ce = (t) => t.size ? /* @__PURE__ */ new Set() : t, Vn = (t, n) => {
  const a = new Set(t);
  return n.forEach((d) => a.delete(d)), a;
}, Xn = (t = {}) => {
  const { projectId: n, workspaceId: a, onSelectionChange: d } = t, [m, u] = s.useState("none"), [c, v] = s.useState(/* @__PURE__ */ new Set()), [w, D] = s.useState(/* @__PURE__ */ new Set()), A = s.useCallback(() => {
    u("all"), v(Ce), D(Ce), d?.(1 / 0, "all");
  }, [d]), j = s.useCallback(() => {
    u("none"), v(Ce), D(Ce), d?.(0, "none");
  }, [d]), p = s.useCallback((C) => {
    u(C.length ? "some" : "none"), v(new Set(C)), D(Ce);
  }, []), L = s.useCallback((C) => {
    if (m === "all") return D((z) => Vn(z, C));
    v((z) => Kn(z, C)), C.length && u("some");
  }, [m]), N = s.useCallback((C) => {
    m === "all" ? D((z) => {
      const R = new Set(z);
      return R.has(C) ? R.delete(C) : R.add(C), R;
    }) : v((z) => {
      const R = new Set(z);
      return R.has(C) ? R.delete(C) : R.add(C), R.size === 0 ? u("none") : u("some"), R;
    });
  }, [m]), _ = s.useCallback((C) => {
    m === "all" ? D((z) => {
      const R = new Set(z);
      return C.forEach((O) => R.add(O)), R;
    }) : v((z) => {
      const R = new Set(z);
      return C.forEach((O) => R.delete(O)), R.size === 0 && u("none"), R;
    });
  }, [m]), I = s.useCallback((C) => m === "all" ? !w.has(C) : c.has(C), [m, c, w]), K = s.useCallback((C) => {
    switch (m) {
      case "none":
        return 0;
      case "some":
        return c.size;
      case "all":
        return C - w.size;
    }
  }, [m, c.size, w.size]), V = s.useCallback(() => m === "all" ? { mode: "all", excludedIds: Array.from(w), projectId: n, workspaceId: a } : { mode: "some", paperIds: Array.from(c), projectId: n, workspaceId: a }, [m, c, w, n, a]), P = s.useCallback(() => m === "some" ? Array.from(c) : [], [m, c]);
  return { mode: m, selectedIds: c, excludedIds: w, selectAll: A, selectPapers: L, replaceSelection: p, clearSelection: j, togglePaper: N, deselectPapers: _, isSelected: I, getSelectedCount: K, getSelectionPayload: V, getSelectedIds: P };
}, pe = "all";
function Qn({ projects: t, countsStatus: n, selectedProjectId: a, onSelect: d, mobileOpen: m, onMobileBack: u, mobileBackRef: c, fullySelectedProjectId: v, hasPartialSelection: w, selectingProjectId: D, onToggleProjectSelection: A }) {
  return e.jsxs("aside", { id: "library-projects-panel", "aria-label": "Library projects", className: `${m ? "flex" : "hidden"} w-full shrink-0 flex-col overflow-y-auto border-r border-[#EBEDF0] px-2 py-3 md:flex md:w-[220px]`, children: [e.jsxs("button", { ref: c, type: "button", onClick: u, className: "mb-2 flex items-center gap-2 rounded-md px-2 py-2 font-Geist font-semibold text-[13px] text-[#091E42] hover:bg-[#F5F6F7] md:hidden", children: [e.jsx(ct, { size: 16 }), "Back to papers"] }), e.jsx("p", { className: "px-2 pb-2 font-Geist font-medium text-[10px] uppercase text-[#7A8699]", children: "Projects" }), e.jsxs("button", { type: "button", "aria-pressed": a === pe, onClick: () => d(pe), className: `mb-1 flex w-full items-center gap-2 rounded px-2 py-2 text-left transition-colors ${a === pe ? "bg-[#F6ECEF] text-[#A53E5A]" : "text-[#354764] hover:bg-[#F5F6F7]"}`, children: [e.jsx(ne, { name: "folder", size: 16 }), e.jsx("span", { className: "min-w-0 flex-1 truncate font-Geist font-medium text-[13px]", children: "All projects" })] }), t.length === 0 && e.jsx("p", { className: "px-2 font-Geist text-[12px] text-[#6B788E]", children: "No projects yet" }), e.jsx("div", { className: "flex flex-col gap-1", children: t.map((j) => {
    const p = j.id === a, N = v === j.id ? true : p && w ? "indeterminate" : false;
    return e.jsxs("div", { className: `w-full flex items-center gap-2 px-2 py-2 rounded text-left transition-colors ${p ? "bg-[#F6ECEF] text-[#A53E5A]" : "text-[#354764] hover:bg-[#F5F6F7]"}`, children: [e.jsxs("button", { type: "button", "aria-pressed": p, onClick: () => d(j.id), className: "flex min-w-0 flex-1 items-center gap-2 text-left", children: [e.jsx(ne, { name: "folder", size: 16 }), e.jsx("span", { className: "flex-1 min-w-0 truncate font-Geist font-medium text-[13px]", children: j.project_name })] }), n === "refreshing" && e.jsx("span", { role: "status", "aria-label": `Refreshing paper count for ${j.project_name}`, className: "h-2.5 w-4 shrink-0 animate-pulse rounded-sm bg-[#EBEDF0]" }), n === "unavailable" && e.jsx("span", { "aria-label": `Paper count unavailable for ${j.project_name}`, className: "shrink-0 font-Geist font-medium text-[10px] text-[#B3B9C4]", children: "\u2013" }), n === "ready" && j.counts && e.jsx("span", { "aria-label": `${j.counts.papers} ${j.counts.papers === 1 ? "paper" : "papers"} in ${j.project_name}`, className: "shrink-0 font-Geist font-medium text-[10px] tracking-[-0.1px] text-[#B3B9C4]", children: j.counts.papers }), e.jsx(_t, { checked: N, disabled: D !== null || n !== "ready", "aria-label": `Select all papers in ${j.project_name}`, onCheckedChange: () => A(j.id), className: "border-[var(--text-tertiary)] bg-[var(--bg-primary)] shadow-none data-[state=checked]:border-[var(--color-gray-500)] data-[state=checked]:bg-[var(--accent-primary)] data-[state=checked]:text-[var(--color-white)] data-[state=indeterminate]:border-[var(--color-gray-500)] data-[state=indeterminate]:bg-[var(--accent-primary)] data-[state=indeterminate]:text-[var(--color-white)]" })] }, j.id);
  }) })] });
}
function Jn(t) {
  return t.has_content !== void 0 ? t.has_content : !!(t.whole_content && t.whole_content !== "None");
}
const Yn = { full_text: "Full text available", abstract: "Abstract only", metadata: "Metadata only" }, Zn = { saved: "Saved attachment", linked: "PDF link attached", none: "" };
function er(t) {
  return zt(t.pdf_path) ? "saved" : $t(t.pdf_path) ? "linked" : "none";
}
function tr(t) {
  return Jn(t) ? "full_text" : t.abstract?.trim() && t.abstract.trim() !== "None" ? "abstract" : "metadata";
}
function nr(t) {
  return { attachment: er(t), content: tr(t) };
}
function rr(t) {
  const n = Zn[t.attachment];
  return n ? t.content === "full_text" ? `${n} \xB7 Full text` : n : Yn[t.content];
}
function sr(t) {
  return /^https?:\/\//.test(t) ? t : `https://doi.org/${t}`;
}
function Re({ icon: t, children: n, className: a = "text-[#505F79] font-medium" }) {
  return e.jsxs("span", { className: `flex items-center gap-3 min-w-0 ${a}`, children: [e.jsx("span", { className: "shrink-0", children: t }), e.jsx("span", { className: "font-Geist text-[14px] tracking-[-0.14px] truncate", children: n })] });
}
function ar({ paper: t, checked: n, onToggle: a }) {
  const [d, m] = s.useState(false), u = nr(t), c = u.attachment !== "none", v = u.attachment === "saved" || u.content === "full_text", w = t.date_of_publication ? Ot(t.date_of_publication) : void 0;
  return e.jsxs("div", { "data-testid": "library-paper-row", className: "flex w-full min-w-0 flex-col gap-4 px-4 py-4 border-b border-[#EBEDF0] hover:bg-[#F5F6F7] md:flex-row md:gap-6 md:px-5", children: [e.jsxs("div", { className: "w-full min-w-0 shrink-0 flex flex-col gap-3 md:w-[300px] xl:w-[340px]", children: [e.jsxs("span", { className: `self-start flex items-center gap-1.5 h-[26px] px-2 rounded border ${v ? "bg-[#DDF8E6]/50 border-[#039855]/50 text-[#039855]" : "bg-[#F5F6F7] border-[#DFE2E6] text-[#6B788E]"}`, children: [c ? e.jsx(Vt, { size: 14 }) : e.jsx(Ye, { size: 14 }), e.jsx("span", { className: "font-Geist font-bold text-[12px] tracking-[-0.12px]", children: rr(u) })] }), e.jsxs("label", { className: "flex items-start gap-3 cursor-pointer", children: [e.jsx("input", { type: "checkbox", checked: n, onChange: a, className: "mt-1 shrink-0 accent-[#A53E5A]" }), e.jsx("span", { className: "min-w-0 break-words font-Geist font-bold text-[14px] text-[#091E42] tracking-[-0.14px] leading-snug", children: t.title })] }), e.jsx("div", { className: "border-t border-[#EBEDF0]" }), e.jsxs("div", { className: "flex flex-col gap-2", children: [t.author && e.jsx(Re, { icon: e.jsx(Xt, { size: 16 }), children: t.author }), w && e.jsx(Re, { icon: e.jsx(Qt, { size: 16 }), children: w }), nt(t) && e.jsx(Re, { icon: e.jsx(Ye, { size: 16 }), children: nt(t) }), t.doi && e.jsx("a", { href: sr(t.doi), target: "_blank", rel: "noopener noreferrer", className: "min-w-0 hover:underline", children: e.jsx(Re, { icon: e.jsx($e, { size: 16, className: "text-[#2196F3]" }), className: "text-[#2196F3] font-semibold", children: t.doi }) })] })] }), e.jsx("div", { className: "flex-1 min-w-0 flex flex-col gap-2 border-t border-[#EBEDF0] pt-4 md:border-t-0 md:pt-0", children: t.abstract ? e.jsxs(e.Fragment, { children: [e.jsx("p", { className: `min-w-0 break-words font-sans font-medium text-[14px] text-[#505F79] tracking-[-0.14px] leading-relaxed ${d ? "" : "line-clamp-6"}`, children: t.abstract }), e.jsx("button", { type: "button", onClick: () => m((D) => !D), className: "self-start font-sans font-semibold text-[14px] text-[#091E42] hover:underline", children: d ? "Show less" : "Read More" })] }) : e.jsx("p", { className: "font-sans text-[13px] text-[#6B788E] italic", children: "No abstract available" }) })] });
}
function or() {
  return e.jsx("div", { className: "p-4 flex flex-col gap-3 animate-pulse", "aria-hidden": true, children: [0, 1, 2, 3, 4].map((t) => e.jsx("div", { className: "h-12 bg-[#F5F6F7] rounded" }, t)) });
}
function lr({ count: t, busy: n, onCancel: a, onConfirm: d }) {
  return e.jsx("div", { className: "fixed inset-0 z-[1100] bg-black/40 flex items-center justify-center", children: e.jsxs("div", { className: "bg-white rounded-lg p-4 w-[90vw] max-w-[400px] flex flex-col gap-4", children: [e.jsxs("p", { className: "font-Geist font-semibold text-[16px] text-[#091E42]", children: ["Delete ", t, " paper", t === 1 ? "" : "s", " from this project?"] }), e.jsx("p", { className: "font-Geist text-[13px] text-[#6B788E]", children: "This removes the selected papers from the current collection." }), e.jsxs("div", { className: "flex gap-2 justify-end", children: [e.jsx("button", { type: "button", onClick: a, disabled: n, className: "border border-[#B3B9C4] text-[#091E42] font-Geist font-semibold text-[14px] h-10 px-4 rounded hover:bg-[#F5F6F7] disabled:opacity-50", children: "Cancel" }), e.jsx("button", { type: "button", onClick: d, disabled: n, className: "bg-red-500 text-white font-Geist font-semibold text-[14px] h-10 px-4 rounded hover:opacity-90 disabled:opacity-50", children: n ? "Deleting\u2026" : "Delete" })] })] }) });
}
const ot = 320;
function ir({ open: t, onClose: n, anchorRef: a, papers: d, onRemove: m, onClearSelection: u }) {
  const c = s.useRef(null), [v, w] = s.useState(null), [D, A] = s.useState("");
  if (s.useLayoutEffect(() => {
    if (!t) return;
    const L = a.current?.getBoundingClientRect();
    if (!L) return;
    const N = Math.min(ot, window.innerWidth - 16), _ = Math.max(8, Math.min(L.left, window.innerWidth - N - 8)), I = Math.max(8, Math.min(L.bottom + 6, window.innerHeight - 368));
    w({ top: I, left: _ });
  }, [t, a]), s.useEffect(() => {
    if (!t) return;
    const L = (_) => {
      c.current?.contains(_.target) || a.current?.contains(_.target) || n();
    }, N = (_) => {
      _.key === "Escape" && n();
    };
    return document.addEventListener("mousedown", L), document.addEventListener("keydown", N), () => {
      document.removeEventListener("mousedown", L), document.removeEventListener("keydown", N);
    };
  }, [t, n, a]), !t) return null;
  const j = D.trim().toLowerCase(), p = d.filter((L) => !j || L.title.toLowerCase().includes(j));
  return qe.createPortal(e.jsxs("div", { ref: c, role: "dialog", "aria-label": "Selected papers", className: "fixed z-[1050] flex flex-col bg-white border border-[#EBEDF0] rounded-lg shadow-tremor-dropdown overflow-hidden", style: { width: ot, maxWidth: "calc(100vw - 16px)", maxHeight: 360, top: v?.top ?? 0, left: v?.left ?? 0 }, children: [e.jsxs("div", { className: "shrink-0 flex items-center gap-2 px-3 py-2 border-b border-[#DFE2E6]", children: [e.jsx(Ie, { size: 14, className: "text-[#7A8699] shrink-0" }), e.jsx("input", { autoFocus: true, value: D, onChange: (L) => A(L.target.value), placeholder: "Search selected papers", className: "flex-1 min-w-0 font-Geist text-[12px] text-black placeholder:text-[#7A8699] outline-none bg-transparent" })] }), e.jsxs("div", { className: "flex-1 min-h-0 overflow-y-auto py-1", children: [p.length === 0 && e.jsx("p", { className: "px-3 py-2 font-Geist text-[12px] text-[#6B788E]", children: d.length === 0 ? "No papers selected" : "No matches" }), p.map((L) => e.jsxs("div", { className: "flex items-center gap-2 px-3 py-1.5 hover:bg-[#F5F6F7]", children: [e.jsx("span", { className: "flex-1 min-w-0 truncate font-Geist text-[13px] text-[#091E42]", children: L.title }), e.jsx("button", { type: "button", "aria-label": `Remove ${L.title}`, onClick: () => m(L.id), className: "shrink-0 text-[#7A8699] hover:text-[#091E42]", children: e.jsx(ke, { size: 14 }) })] }, L.id))] }), e.jsxs("div", { className: "shrink-0 flex items-center justify-between px-3 py-2 border-t border-[#DFE2E6]", children: [e.jsxs("span", { className: "font-Geist font-medium text-[11px] uppercase text-[#7A8699]", children: [d.length, " selected"] }), e.jsx("button", { type: "button", onClick: () => {
    u(), n();
  }, className: "font-Geist font-medium text-[12px] text-[#A53E5A] hover:underline", children: "Clear selection" })] })] }), document.body);
}
const Me = "flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#B3B9C4] rounded font-Geist font-medium text-[13px] hover:bg-[#F5F6F7] disabled:opacity-50 disabled:cursor-not-allowed";
function cr({ selectedCount: t, selectedOnPage: n, visibleCount: a, total: d, allVisibleSelected: m, showSelectedPapers: u, selecting: c, viewSelectedRef: v, onTogglePage: w, onViewSelected: D, onSelectAll: A, onMove: j, onDelete: p }) {
  return t === 0 ? e.jsxs("div", { className: "shrink-0 flex gap-3 px-4 py-2.5 border-b border-[#EBEDF0] md:gap-6 md:px-5", children: [e.jsxs("div", { className: "min-w-0 flex-1 flex items-center gap-3 md:w-[300px] md:flex-none xl:w-[340px]", children: [e.jsx("input", { type: "checkbox", "aria-label": "Select all papers on this page", checked: false, onChange: w, disabled: a === 0, className: "accent-[#A53E5A]" }), e.jsx("span", { className: "font-Geist font-semibold text-[14px] text-[#091E42]", children: "Paper" })] }), e.jsx("span", { className: "hidden flex-1 min-w-0 font-Geist font-semibold text-[14px] text-[#091E42] md:block", children: "Abstract" })] }) : e.jsxs("div", { className: "shrink-0 flex flex-col items-stretch justify-between gap-2 px-4 py-2 border-b border-[#EBEDF0] bg-[#F5F6F7] md:flex-row md:items-center md:gap-3", children: [e.jsxs("div", { className: "flex min-w-0 flex-wrap items-center gap-2 md:gap-3", children: [e.jsx("input", { type: "checkbox", "aria-label": "Toggle papers on this page", checked: m, onChange: w, className: "accent-[#A53E5A]" }), e.jsx("span", { className: "font-Geist text-[13px] text-[#354764]", children: t === d ? `All ${d} papers selected` : `${n} of ${a} on this page selected` }), u && e.jsx("button", { ref: v, type: "button", onClick: D, className: "font-Geist font-medium text-[13px] text-[#A53E5A] hover:underline whitespace-nowrap", children: "View selected papers" }), m && t < d && e.jsxs("button", { type: "button", onClick: A, disabled: c, className: "font-Geist font-medium text-[13px] text-[#A53E5A] hover:underline whitespace-nowrap disabled:opacity-50", children: ["Select all ", d, " papers"] })] }), e.jsxs("div", { className: "flex w-full items-center gap-2 shrink-0 md:w-auto", children: [e.jsxs("button", { type: "button", onClick: j, disabled: c, className: `${Me} flex-1 justify-center text-[#091E42] md:flex-none`, children: [e.jsx(ne, { name: "folder", size: 16 }), "Move"] }), e.jsxs("button", { type: "button", onClick: p, disabled: c, className: `${Me} flex-1 justify-center text-red-500 md:flex-none`, children: [e.jsx(Jt, { size: 16 }), "Delete"] })] })] });
}
const dr = [{ value: "all", label: "All" }, { value: "pdf", label: "PDF Only" }, { value: "abstract", label: "Abstract Only" }];
function ur({ searchInput: t, onSearchInput: n, onClose: a }) {
  return e.jsxs("div", { className: "shrink-0 flex flex-wrap items-center gap-3 px-4 py-3 border-b border-[#DFE2E6] md:flex-nowrap md:gap-4 md:px-6 md:py-4", children: [e.jsx("h2", { id: "library-modal-title", className: "font-Geist font-bold text-[20px] text-[#091E42]", children: "Library" }), e.jsxs("div", { className: "relative order-3 w-full md:order-none md:flex-1 md:max-w-[420px]", children: [e.jsx(Ie, { size: 16, className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8699]" }), e.jsx("input", { "aria-label": "Search collections and sources", value: t, onChange: (d) => n(d.target.value), placeholder: "Search collections and sources", className: "w-full pl-9 pr-3 py-2 font-Geist text-[13px] border border-[#DFE2E6] rounded-lg outline-none focus:border-[#A53E5A] placeholder:text-[#7A8699]" })] }), e.jsx("button", { type: "button", "aria-label": "Close library", onClick: a, className: "ml-auto w-10 h-10 shrink-0 border border-[#DFE2E6] rounded-lg flex items-center justify-center hover:bg-[#F5F6F7]", children: e.jsx(ke, { size: 18 }) })] });
}
function mr({ projectName: t, total: n, hasPagination: a, projectsOpen: d, pdfFilter: m, newCollectionOpen: u, newCollectionName: c, creatingCollection: v, projectTriggerRef: w, onOpenProjects: D, onFilter: A, onOpenNewCollection: j, onCollectionName: p, onCreateCollection: L, onCancelNewCollection: N }) {
  return e.jsxs("div", { className: "shrink-0 flex flex-col items-stretch gap-3 px-4 py-3 border-b border-[#EBEDF0] md:flex-row md:items-center md:px-6", children: [e.jsxs("button", { ref: w, type: "button", "aria-expanded": d, "aria-controls": "library-projects-panel", onClick: D, className: "flex w-full min-w-0 items-center gap-2 rounded-md border border-[#DFE2E6] px-3 py-2 text-left text-[#091E42] hover:bg-[#F5F6F7] md:hidden", children: [e.jsx(ne, { name: "folder", size: 16 }), e.jsx("span", { className: "min-w-0 flex-1 truncate font-Geist font-semibold text-[13px]", children: t }), a && e.jsxs("span", { className: "shrink-0 font-Geist text-[11px] text-[#6B788E]", children: [n, " papers"] }), e.jsx(Le, { size: 16, className: "shrink-0 text-[#7A8699]" })] }), e.jsxs("span", { className: "hidden font-Geist font-semibold text-[14px] text-[#091E42] md:inline", children: [t, a ? ` (${n} papers)` : ""] }), e.jsx("div", { className: "flex flex-wrap items-center gap-2", children: dr.map((_) => e.jsx("button", { type: "button", "aria-pressed": m === _.value, onClick: () => A(_.value), className: `px-3 py-1 rounded-full border font-Geist font-medium text-[12px] transition-colors ${m === _.value ? "bg-[#F6ECEF] border-[#A53E5A] text-[#A53E5A]" : "border-[#DFE2E6] text-[#505F79] hover:bg-[#F5F6F7]"}`, children: _.label }, _.value)) }), e.jsx("div", { className: "md:ml-auto", children: u ? e.jsxs("form", { onSubmit: L, className: "flex w-full flex-wrap items-center gap-2 md:w-auto md:flex-nowrap", children: [e.jsx("input", { autoFocus: true, "aria-label": "Collection name", value: c, onChange: (_) => p(_.target.value), placeholder: "Collection name", className: "min-w-0 flex-[1_1_140px] px-3 py-1.5 font-Geist text-[13px] border border-[#DFE2E6] rounded outline-none focus:border-[#A53E5A] md:w-[180px] md:flex-none" }), e.jsx("button", { type: "submit", disabled: v || !c.trim(), className: "px-3 py-1.5 bg-[#A53E5A] text-white rounded font-Geist font-medium text-[13px] disabled:bg-[#C2C7D0] disabled:cursor-not-allowed", children: v ? "Creating\u2026" : "Create" }), e.jsx("button", { type: "button", onClick: N, disabled: v, className: "px-3 py-1.5 border border-[#B3B9C4] rounded font-Geist font-medium text-[13px] text-[#091E42] hover:bg-[#F5F6F7]", children: "Cancel" })] }) : e.jsx("button", { type: "button", onClick: j, className: `${Me} text-[#091E42]`, children: "New collections" }) })] });
}
function pr({ selectedCount: t, projectName: n, total: a, rangeStart: d, rangeEnd: m, hasPrevious: u, hasNext: c, loading: v, addingToChat: w, selecting: D, onPrevious: A, onNext: j, onAddToChat: p }) {
  return e.jsxs("div", { "data-testid": "library-modal-footer", className: "sticky bottom-0 z-10 shrink-0 flex w-full flex-col items-stretch gap-2 px-4 py-3 border-t border-[#DFE2E6] bg-white md:flex-row md:items-center md:justify-between md:gap-4 md:px-6", children: [e.jsxs("p", { "aria-live": "polite", className: "font-Geist text-[13px] text-[#505F79] min-w-0 truncate", children: [e.jsxs("span", { className: "md:hidden", children: [t, " selected"] }), e.jsxs("span", { className: "hidden md:inline", children: [t, " paper", t === 1 ? "" : "s", " selected from", " ", n] })] }), e.jsxs("div", { className: "flex items-center justify-between gap-2 md:shrink-0 md:justify-start", children: [e.jsx("button", { type: "button", "aria-label": "Previous page", onClick: A, disabled: !u || v, className: "w-8 h-8 border border-[#DFE2E6] rounded flex items-center justify-center hover:bg-[#F5F6F7] disabled:opacity-40 disabled:cursor-not-allowed", children: e.jsx(ct, { size: 16 }) }), e.jsx("span", { className: "font-Geist text-[13px] text-[#505F79]", children: a === 0 ? "Showing 0 of 0" : `Showing ${d}-${m} of ${a}` }), e.jsx("button", { type: "button", "aria-label": "Next page", onClick: j, disabled: !c || v, className: "w-8 h-8 border border-[#DFE2E6] rounded flex items-center justify-center hover:bg-[#F5F6F7] disabled:opacity-40 disabled:cursor-not-allowed", children: e.jsx(Le, { size: 16 }) })] }), e.jsx("button", { type: "button", onClick: p, disabled: t === 0 || w || D, className: "w-full shrink-0 bg-[#A53E5A] text-white rounded-lg px-4 py-2 font-Geist font-semibold text-[14px] hover:opacity-90 disabled:bg-[#C2C7D0] disabled:cursor-not-allowed md:w-auto", children: w ? "Adding\u2026" : `Add to chat (${t})` })] });
}
const lt = 10, fr = 'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';
function Rr({ open: t, onClose: n, initialProjectId: a, onAddToChat: d, onAddProject: m }) {
  const { projects: u, activeProject: c, createNewProject: v, refreshProjects: w, isLoading: D, isRefreshing: A, projectsError: j } = it(), { activeWorkspace: p } = Gt(), L = s.useRef(null), N = s.useRef(0), _ = s.useRef(null), I = s.useRef(null), K = s.useRef(null), V = s.useRef(false), [P, C] = s.useState(""), [z, R] = s.useState(""), [O, B] = s.useState(""), [J, W] = s.useState(1), [U, b] = s.useState("all"), [ie, S] = s.useState([]), [$, ee] = s.useState(null), [re, se] = s.useState(false), [ae, ce] = s.useState(null), [de, ue] = s.useState({}), [Se, oe] = s.useState(0), [Q, he] = s.useState(null), [Te, Ae] = s.useState(false), [ge, X] = s.useState(false), [be, fe] = s.useState(false), [Be, ye] = s.useState(false), [r, i] = s.useState(false), [f, x] = s.useState(""), [l, T] = s.useState(false), [g, h] = s.useState(false), [E, y] = s.useState(false), F = P === pe ? p?.id : void 0, k = Xn({ projectId: P, workspaceId: F }), Y = s.useMemo(() => Object.values(de), [de]), q = k.getSelectedCount(Se), le = P === pe ? "All projects" : u.find((o) => o.id === P)?.project_name ?? "Library", Fe = P !== pe && k.mode === "all" && k.excludedIds.size === 0 ? P : null;
  s.useEffect(() => {
    if (!t || P) return;
    const o = a ?? c?.id;
    o && C(o);
  }, [t, P, a, c?.id]), s.useEffect(() => {
    const o = setTimeout(() => {
      B(z), W(1);
    }, 300);
    return () => clearTimeout(o);
  }, [z]);
  const ve = s.useCallback(async () => {
    if (P && !(P === pe && !F)) {
      se(true), ce(null);
      try {
        const o = await It(P, { page: J, per_page: lt, search: O, availability: U }, F);
        S(o.papers), ee(o.pagination);
      } catch (o) {
        console.error("Failed to load library papers:", o), ce("Failed to load library papers."), Ne.error("Failed to load library papers");
      } finally {
        se(false);
      }
    }
  }, [P, J, O, U, F]);
  s.useEffect(() => {
    t && ve();
  }, [t, ve]), s.useEffect(() => {
    if (!t) {
      y(false);
      return;
    }
    let o = false;
    return (async () => (await w(), o || y(true)))(), () => {
      o = true;
    };
  }, [t, w]);
  const He = D || A || !E ? "refreshing" : j ? "unavailable" : "ready";
  s.useEffect(() => {
    if (!t) return;
    const o = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = o;
    };
  }, [t]), s.useEffect(() => {
    if (!t) return;
    const o = document.activeElement;
    return _.current?.querySelector('[aria-label="Search collections and sources"]')?.focus(), () => o?.focus();
  }, [t]), s.useEffect(() => {
    g ? K.current?.focus() : V.current && I.current?.focus(), V.current = false;
  }, [g]), s.useEffect(() => {
    q === 0 && X(false);
  }, [q]);
  const We = s.useCallback(() => {
    N.current += 1, he(null);
  }, []), Ue = k.clearSelection, Z = s.useCallback(() => {
    We(), Ue(), ue({}), oe(0);
  }, [We, Ue]);
  s.useEffect(() => {
    t || (Z(), h(false));
  }, [t, Z]);
  const we = s.useCallback(() => {
    g && (V.current = true, h(false));
  }, [g]), { openBulkMoveModal: vt, bulkMoveModalOpen: Ke, bulkModalProps: wt } = xn({ projectId: P, currentProjectName: le, moveProjects: u, selectedSourceIds: k.getSelectedIds(), selectionPayload: k.mode === "none" ? void 0 : k.getSelectionPayload(), totalSelectedCount: q, onClearSelection: Z, onMoveComplete: () => {
    ve(), w();
  } });
  s.useEffect(() => {
    if (!t) return;
    const o = (M) => {
      if (M.key === "Escape" && !Ke) {
        if (ge) return X(false);
        if (be) return fe(false);
        if (g) return we();
        n();
      }
    };
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [t, n, ge, be, Ke, g, we]);
  const te = ie, Ve = te.filter((o) => k.isSelected(o.id)).length, _e = te.length > 0 && Ve === te.length, jt = (o) => {
    const M = k.isSelected(o.id);
    k.togglePaper(o.id), ue((G) => {
      const H = { ...G };
      return M ? delete H[o.id] : H[o.id] = { id: o.id, title: o.title }, H;
    });
  }, Nt = () => {
    const o = te.map((M) => M.id);
    _e ? k.deselectPapers(o) : k.selectPapers(o), ue((M) => {
      const G = { ...M };
      return _e ? te.forEach((H) => delete G[H.id]) : te.forEach((H) => {
        G[H.id] = { id: H.id, title: H.title };
      }), G;
    });
  }, Xe = (o) => {
    Z(), C(o), W(1), X(false), we();
  }, Et = (o) => {
    b(o), W(1);
  }, Ct = (o) => {
    if (Fe === o) return Z();
    if (Z(), C(o), W(1), X(false), we(), He !== "ready") return;
    const M = u.find((G) => G.id === o)?.counts?.papers;
    M && (k.selectAll(), oe(M));
  }, kt = async () => {
    ye(true);
    try {
      const o = await qt(k.getSelectionPayload());
      Ne.success(`Deleted ${o.deleted_count} paper${o.deleted_count === 1 ? "" : "s"}`), Z(), fe(false), w(), await ve();
    } catch (o) {
      console.error("Failed to delete selected papers:", o), Ne.error("Failed to delete selected papers");
    } finally {
      ye(false);
    }
  }, St = async () => {
    if (!O && U === "all") {
      k.selectAll(), oe($?.total ?? 0);
      return;
    }
    const o = ++N.current;
    he(P);
    try {
      const M = await Je(P, { search: O, availability: U }, F);
      if (o !== N.current) return;
      k.selectPapers(M.map((G) => G.id)), ue((G) => ({ ...G, ...Object.fromEntries(M.map((H) => [H.id, H])) }));
    } catch (M) {
      console.error("Failed to select matching papers:", M), Ne.error("Failed to select all matching papers");
    } finally {
      o === N.current && he(null);
    }
  }, Tt = async (o) => {
    o.preventDefault();
    const M = f.trim();
    if (!M) return;
    T(true);
    const G = await v(M, M, false);
    T(false), G && (x(""), i(false), Xe(G.id));
  }, At = async () => {
    if (Fe) {
      m({ id: Fe, name: le, count: Se }), Z(), X(false);
      return;
    }
    const o = ++N.current;
    Ae(true);
    try {
      const M = k.mode === "all" ? await Je(P, { excludedIds: Array.from(k.excludedIds) }, F) : Y;
      if (o !== N.current) return;
      d(M), Z(), X(false);
    } catch (M) {
      if (o !== N.current) return;
      console.error("Failed to add selected papers to chat:", M), Ne.error("Failed to add selected papers to chat");
    } finally {
      Ae(false);
    }
  }, Ft = (o) => {
    if (o.key !== "Tab") return;
    const M = Array.from(o.currentTarget.querySelectorAll(fr)).filter((Dt) => Dt.offsetParent !== null), G = M[0], H = M[M.length - 1];
    !G || !H || (o.shiftKey && document.activeElement === G ? (o.preventDefault(), H.focus()) : !o.shiftKey && document.activeElement === H && (o.preventDefault(), G.focus()));
  };
  if (!t) return null;
  const je = $?.total ?? 0, Qe = je === 0 ? 0 : (J - 1) * lt + 1, Pt = je === 0 ? 0 : Qe + ie.length - 1;
  return qe.createPortal(e.jsxs("div", { className: "fixed inset-0 z-[1000] bg-black/40 flex items-center justify-center p-0 md:p-6", onClick: (o) => {
    o.target === o.currentTarget && n();
  }, children: [e.jsxs("div", { ref: _, role: "dialog", "aria-modal": "true", "aria-labelledby": "library-modal-title", "data-testid": "library-modal-panel", onKeyDown: Ft, className: "relative w-full h-full bg-white rounded-none overflow-hidden flex flex-col shadow-tremor-dropdown md:max-w-[1040px] md:max-h-[780px] md:rounded-lg", children: [e.jsx(ur, { searchInput: z, onSearchInput: R, onClose: n }), e.jsx(mr, { projectName: le, total: je, hasPagination: $ !== null, projectsOpen: g, pdfFilter: U, newCollectionOpen: r, newCollectionName: f, creatingCollection: l, projectTriggerRef: I, onOpenProjects: () => h(true), onFilter: Et, onOpenNewCollection: () => i(true), onCollectionName: x, onCreateCollection: Tt, onCancelNewCollection: () => i(false) }), e.jsxs("div", { className: "flex flex-1 min-h-0", children: [e.jsx(Qn, { projects: u, countsStatus: He, selectedProjectId: P, onSelect: Xe, mobileOpen: g, onMobileBack: we, mobileBackRef: K, fullySelectedProjectId: Fe, hasPartialSelection: q > 0, selectingProjectId: Q, onToggleProjectSelection: Ct }), e.jsxs("div", { "data-testid": "library-papers-panel", className: `${g ? "hidden" : "flex"} flex-1 min-w-0 flex-col md:flex`, children: [e.jsx(cr, { selectedCount: q, selectedOnPage: Ve, visibleCount: te.length, total: je, allVisibleSelected: _e, showSelectedPapers: k.mode === "some", selecting: Q !== null, viewSelectedRef: L, onTogglePage: Nt, onViewSelected: () => X((o) => !o), onSelectAll: () => void St(), onMove: vt, onDelete: () => fe(true) }), e.jsxs("div", { className: "flex-1 min-h-0 overflow-y-auto", children: [re && e.jsx(or, {}), !re && ae && e.jsxs("div", { className: "p-6 flex flex-col items-center gap-3", children: [e.jsx("p", { className: "font-Geist text-[13px] text-red-500", children: ae }), e.jsx("button", { type: "button", onClick: () => void ve(), className: `${Me} text-[#091E42]`, children: "Retry" })] }), !re && !ae && te.length === 0 && e.jsx("p", { className: "p-6 font-Geist text-[13px] text-[#6B788E] text-center", children: O || U !== "all" ? "No papers match this filter." : "No papers in this collection yet." }), !re && !ae && te.map((o) => e.jsx(ar, { paper: o, checked: k.isSelected(o.id), onToggle: () => jt(o) }, o.id))] })] })] }), e.jsx(pr, { selectedCount: q, projectName: le, total: je, rangeStart: Qe, rangeEnd: Pt, hasPrevious: $?.has_prev ?? false, hasNext: $?.has_next ?? false, loading: re, addingToChat: Te, selecting: Q !== null, onPrevious: () => W((o) => o - 1), onNext: () => W((o) => o + 1), onAddToChat: () => void At() })] }), e.jsx(ir, { open: ge, onClose: () => X(false), anchorRef: L, papers: Y, onRemove: (o) => {
    k.deselectPapers([o]), ue((M) => {
      const G = { ...M };
      return delete G[o], G;
    });
  }, onClearSelection: Z }), e.jsx(Sn, { ...wt }), be && e.jsx(lr, { count: q, busy: Be, onCancel: () => fe(false), onConfirm: () => void kt() })] }), document.body);
}
function Lr({ name: t, count: n, onRemove: a, ariaLabel: d }) {
  return e.jsxs("div", { className: "flex w-fit items-center gap-1.5 rounded-full border border-[#E3C3CC] bg-[#F6ECEF] px-2.5 py-1", "aria-label": d, title: t, children: [e.jsx(ne, { name: "folder", size: 14, className: "text-[#A53E5A]" }), e.jsx("span", { className: "max-w-[200px] truncate font-Geist text-[12px] font-medium text-[#A53E5A]", children: t }), n != null && e.jsx("span", { className: "shrink-0 font-Geist text-[11px] font-medium text-[#A53E5A]", children: n }), a && e.jsx("button", { type: "button", onClick: a, className: "text-[#7A8699] hover:text-red-500", "aria-label": `Remove ${t}`, children: e.jsx(ke, { size: 12 }) })] });
}
const Mr = (t) => {
  const n = t.trim();
  return { query_length: t.length, query_word_count: n ? n.split(/\s+/u).length : 0 };
};
export { Dr as C, Rr as L, Pr as M, Ar as T, Lr as a, Tr as b, Fr as c, Jn as h, gt as p, Mr as q, st as s, Xn as u };
