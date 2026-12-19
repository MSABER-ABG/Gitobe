import { j as t, A as y, B as re } from "./index.B4KJdnIm.js";
import { r as d, O as oe, D as $, ak as P, bi as le, n as ce, bM as de, I as me, R as he, L as xe } from "./utils.B3KshGJL.js";
import { r as z, v as W, w as L, x as R, y as ge, z as B, A as D, B as V, D as ue, E as fe, F as pe, G, H as ve, I as ye } from "./contentAnalysisApi.C74ZkQJC.js";
import { d as F, _ as T, $ as O } from "./panelHighlights.DJRZwz_B.js";
import { s as q } from "./scrollParent.BQNAKQjl.js";
class U {
  attempt;
  generation = 0;
  begin(s) {
    const r = ++this.generation, i = this.attempt?.identity === s ? this.attempt : { identity: s, fields: {} };
    this.attempt = i, i.paused = false;
    const l = i.receipt;
    return l?.state === "finished" && l.result === "succeeded" ? i.fields = { refresh_run_id: l.runId } : l?.retryable && (i.fields = { retry_run_id: l.runId }), i.receipt = void 0, { fields: i.fields, observe: (n, o) => this.observe(s, r, n, o) };
  }
  pause() {
    this.generation++, this.attempt && (this.attempt.receipt = void 0, this.attempt.paused = true);
  }
  observe(s, r, i, l) {
    if (this.generation !== r || this.attempt?.identity !== s || this.attempt.paused || !i || typeof i != "object") return;
    const n = i;
    typeof n.run_id != "string" || n.state !== "running" && n.state !== "finished" && n.state !== "cancelled" || n.result !== "succeeded" && n.result !== "failed" && n.result !== null || (this.attempt.receipt = { runId: n.run_id, state: n.state, result: n.result, retryable: l });
  }
}
function be(e) {
  return e === "aiDetector" ? "ai" : "plagiarism";
}
function He(e) {
  if (e.isDestroyed) throw new Error("The document editor is unavailable");
  const { doc: s, selection: r } = e.state, i = F(s.slice(r.from, r.to).content).text;
  return i.trim() ? { scope: "selection", text: i } : { scope: "document", text: F(s).text };
}
function ze(e, s, r) {
  return { tool: e, activationId: s, ...r };
}
const K = (e) => {
  if (!Number.isFinite(e)) throw new Error("The AI detector returned an invalid human score");
  const s = Math.min(100, Math.max(0, 100 - e));
  return Number(s.toFixed(2));
}, Z = (e) => e >= 75 ? "text-red-600" : e >= 50 ? "text-orange-600" : e >= 25 ? "text-yellow-600" : "text-green-600", we = (e) => e >= 75 ? "Likely AI-generated" : e >= 50 ? "Possibly AI-generated" : e >= 25 ? "Possibly Human" : "Likely Human", je = ({ result: e, onSentenceHover: s, onSentenceClick: r }) => {
  const [i, l] = d.useState(false), n = e.provider === "pangram", o = e.provider === "originality", a = o ? Number(e.ai_percentage.toFixed(2)) : n ? Number((e.fraction_ai * 100).toFixed(2)) : K(e.score), x = z(e), u = n || o ? x === "AI" ? "text-red-600" : x === "Mixed" ? "text-orange-600" : "text-green-600" : Z(a), f = o ? x === "Mixed" ? "Uncertain or mixed" : W(x) : n ? W(z(e)) : we(a), w = [...e.sentences].sort((c, j) => L(c) - L(j)), A = i ? w : w.slice(0, 10), I = e.sentences.filter((c) => R(c) === "AI").length, v = e.sentences.filter((c) => R(c) === "Human").length, b = e.sentences.filter((c) => R(c) === "Mixed").length;
  return t.jsxs("div", { className: "space-y-4", children: [t.jsxs("div", { className: "bg-white rounded-lg p-4", children: [t.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [t.jsx(oe, { className: "w-5 h-5 text-gray-700" }), t.jsx("h3", { className: "text-base font-semibold text-gray-900", children: "AI Content Detection" })] }), !o && t.jsxs("p", { className: "text-xs text-gray-600 mb-3", children: [n ? "Pangram" : "Winston", " \xB7 ", e.version, " (saved result)"] }), t.jsxs("div", { className: "flex items-center justify-between mb-4 p-4 bg-gray-50 rounded-lg", children: [t.jsxs("div", { children: [t.jsxs("div", { className: `text-4xl font-bold ${u}`, children: [a, "%"] }), t.jsx("div", { className: "text-sm text-gray-600 mt-1", children: f }), t.jsx("div", { className: "text-xs text-gray-500 mt-1", children: o ? "Originality.ai estimated AI text percentage" : n ? "Share of text classified as AI-generated" : "AI authorship estimate" })] }), t.jsx("div", { className: `p-3 rounded-lg ${n || o ? x === "Human" ? "bg-green-100" : x === "Mixed" ? "bg-orange-100" : "bg-red-100" : a < 25 ? "bg-green-100" : a < 50 ? "bg-yellow-100" : a < 75 ? "bg-orange-100" : "bg-red-100"}`, children: (n || o ? x === "Human" : a < 25) ? t.jsx($, { className: "w-8 h-8 text-green-600" }) : t.jsx(P, { className: "w-8 h-8 text-orange-600" }) })] }), o && t.jsxs("p", { className: "text-xs text-gray-600 mb-3", children: ["Originality.ai \xB7 ", e.version, ". Estimated original text:", " ", Math.round(e.human_percentage), "%. Estimates can be wrong and are not proof of authorship."] }), n && t.jsxs("p", { className: "text-xs text-gray-600 mb-3", children: ["Human-written: ", Math.round(e.fraction_human * 100), "% \xB7 AI-assisted: ", Math.round(e.fraction_ai_assisted * 100), "% \xB7 AI-generated: ", Math.round(e.fraction_ai * 100), "%. These are estimated shares of text, not proof of authorship."] }), t.jsxs("div", { className: "grid grid-cols-3 gap-2 mb-4", children: [t.jsxs("div", { className: "bg-green-50 rounded-lg p-3 text-center", children: [t.jsx("div", { className: "text-green-700 text-xs font-medium mb-1", children: "Human" }), t.jsx("div", { className: "font-semibold text-lg text-gray-900", children: v })] }), t.jsxs("div", { className: "bg-yellow-50 rounded-lg p-3 text-center", children: [t.jsx("div", { className: "text-yellow-700 text-xs font-medium mb-1", children: n ? "AI-assisted" : "Uncertain" }), t.jsx("div", { className: "font-semibold text-lg text-gray-900", children: b })] }), t.jsxs("div", { className: "bg-red-50 rounded-lg p-3 text-center", children: [t.jsx("div", { className: "text-red-700 text-xs font-medium mb-1", children: "AI-like" }), t.jsx("div", { className: "font-semibold text-lg text-gray-900", children: I })] })] }), (e.readability_score !== void 0 || e.language) && t.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [e.readability_score !== void 0 && t.jsxs("div", { className: "bg-gray-50 rounded-lg p-3", children: [t.jsx("div", { className: "text-gray-600 text-xs mb-1", children: "Readability" }), t.jsxs("div", { className: "font-semibold text-sm text-gray-900", children: [e.readability_score, "/100"] })] }), e.language && t.jsxs("div", { className: "bg-gray-50 rounded-lg p-3", children: [t.jsx("div", { className: "text-gray-600 text-xs mb-1", children: "Language" }), t.jsx("div", { className: "font-semibold text-sm text-gray-900 uppercase", children: e.language })] })] }), (e.attack_detected?.zero_width_space || e.attack_detected?.homoglyph_attack) && t.jsx("div", { className: "mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg", children: t.jsxs("div", { className: "flex items-start gap-2", children: [t.jsx(P, { className: "w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" }), t.jsxs("div", { children: [t.jsx("div", { className: "font-medium text-yellow-900 text-sm", children: "Attack Detected" }), t.jsxs("div", { className: "text-xs text-yellow-800", children: [e.attack_detected?.zero_width_space && "Zero-width spaces found. ", e.attack_detected?.homoglyph_attack && "Homoglyph characters detected."] })] })] }) })] }), e.sentences && e.sentences.length > 0 && t.jsxs("div", { className: "bg-white rounded-lg p-4", children: [t.jsxs("h4", { className: "font-semibold text-sm text-gray-900 mb-2", children: [n ? "Passage Analysis" : "Sentence Analysis", " (", e.sentences.length, " ", n ? "passages" : "sentences", ")"] }), t.jsx("p", { className: "text-xs text-gray-600 mb-3", children: n ? "Pangram passage classifications and confidence" : o ? "Sorted by native AI score. Sentence groups use display thresholds, not provider classifications." : "Sorted by AI likelihood (lower human score = more AI-like)" }), t.jsx("div", { className: "space-y-2 max-h-96 overflow-y-auto", children: A.map((c, j) => {
    const C = K(c.ai_score !== void 0 ? L(c) : c.score ?? 100), N = c.classification ? c.classification === "AI" ? "text-red-600" : c.classification === "Mixed" ? "text-orange-600" : "text-green-600" : Z(C);
    return t.jsx("div", { className: `border border-gray-200 rounded-lg p-3 group ${r ? "hover:bg-blue-50 hover:border-blue-300 transition-all cursor-pointer" : ""}`, onMouseEnter: () => s?.(c.text), onMouseLeave: () => s?.(null), onClick: () => r?.(c.text), title: r ? "Click to highlight this sentence in the editor" : void 0, children: t.jsxs("div", { className: "flex items-start gap-3", children: [t.jsxs("div", { className: "flex-shrink-0 text-center", children: [t.jsx("div", { className: `px-2 py-1 rounded font-semibold text-sm ${N} bg-gray-50 group-hover:bg-white transition-colors`, children: c.ai_score !== void 0 ? c.ai_score.toFixed(2) : c.label ?? `${C}%` }), t.jsx("div", { className: "text-xs text-gray-500 mt-1", children: c.ai_score !== void 0 ? "AI score (0\u20131)" : c.confidence ? `${c.confidence} confidence` : "AI" })] }), t.jsxs("div", { className: "flex-1 min-w-0", children: [t.jsx("p", { className: "text-sm text-gray-700 leading-relaxed break-words group-hover:text-gray-900", children: c.text }), r && t.jsx("div", { className: "text-xs text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity mt-1", children: "Click to view in editor \u2192" })] })] }) }, j);
  }) }), e.sentences.length > 10 && t.jsx("button", { onClick: () => l(!i), className: "mt-3 w-full px-4 py-2 text-sm font-medium text-brandMaroon hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors flex items-center justify-center gap-2", children: i ? t.jsxs(t.Fragment, { children: [t.jsx(le, { className: "w-4 h-4" }), "Show Less"] }) : t.jsxs(t.Fragment, { children: [t.jsx(ce, { className: "w-4 h-4" }), "Show All ", e.sentences.length, " Sentences"] }) })] })] });
}, J = (e) => e >= 75 ? "text-red-600" : e >= 50 ? "text-orange-600" : e >= 25 ? "text-yellow-600" : "text-green-600", Ne = (e) => e >= 75 ? "High Plagiarism" : e >= 50 ? "Moderate Plagiarism" : e >= 25 ? "Low Plagiarism" : "Original", ke = ({ result: e, onSequenceClick: s }) => {
  const r = e.provider === "pangram", i = e.result.score, l = J(i), n = Ne(i);
  return t.jsxs("div", { className: "space-y-4", children: [e.warnings?.map((o) => t.jsx("p", { className: "analysis-warning", role: "status", children: o }, o)), t.jsxs("div", { className: "bg-white rounded-lg p-4 space-y-4", children: [t.jsxs("div", { className: "flex items-center gap-2", children: [t.jsx(de, { className: "w-5 h-5 text-gray-700" }), t.jsx("h3", { className: "text-base font-semibold text-gray-900", children: "Plagiarism Report" })] }), t.jsxs("div", { className: "flex items-center justify-between p-4 bg-gray-50 rounded-lg", children: [t.jsxs("div", { children: [t.jsxs("div", { className: `text-4xl font-bold ${l}`, children: [i.toFixed(1), "%"] }), t.jsx("div", { className: "text-sm text-gray-600 mt-1", children: n }), t.jsx("div", { className: "text-xs text-gray-500 mt-1", children: "Text similarity detected" })] }), t.jsx("div", { className: `p-3 rounded-lg ${i < 25 ? "bg-green-100" : i < 50 ? "bg-yellow-100" : i < 75 ? "bg-orange-100" : "bg-red-100"}`, children: i < 25 ? t.jsx($, { className: "w-8 h-8 text-green-600" }) : t.jsx(P, { className: "w-8 h-8 text-orange-600" }) })] }), t.jsx("div", { className: "grid grid-cols-2 gap-2 empty:hidden", children: [[r ? "Sentences checked" : "Total Words", r ? e.result.totalSentences : e.result.textWordCounts], [r ? "Matched sentences" : "Matched Words", r ? e.result.matchedSentences : e.result.totalPlagiarismWords], ["Identical Words", e.result.identicalWordCounts], ["Similar Words", e.result.similarWordCounts]].filter(([, o]) => typeof o == "number").map(([o, a]) => t.jsxs("div", { className: "bg-gray-50 rounded-lg p-3", children: [t.jsx("div", { className: "text-gray-600 text-xs mb-1", children: o }), t.jsx("div", { className: "font-semibold text-lg text-gray-900", children: a })] }, o)) }), i === 0 && t.jsx("div", { className: "p-3 bg-green-50 border border-green-200 rounded-lg", children: t.jsxs("div", { className: "flex items-start gap-2", children: [t.jsx($, { className: "w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" }), t.jsxs("div", { children: [t.jsx("div", { className: "font-medium text-green-900 text-sm", children: "Original Content" }), t.jsx("div", { className: "text-xs text-green-800", children: "No matching text detected in the sources checked." })] })] }) }), (e.attackDetected?.zero_width_space || e.attackDetected?.homoglyph_attack) && t.jsx("div", { className: "p-3 bg-yellow-50 border border-yellow-200 rounded-lg", children: t.jsxs("div", { className: "flex items-start gap-2", children: [t.jsx(P, { className: "w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" }), t.jsxs("div", { children: [t.jsx("div", { className: "font-medium text-yellow-900 text-sm", children: "Attack Detected" }), t.jsxs("div", { className: "text-xs text-yellow-800", children: [e.attackDetected?.zero_width_space && "Zero-width spaces found. ", e.attackDetected?.homoglyph_attack && "Homoglyph characters detected."] })] })] }) })] }), e.sources && e.sources.length > 0 && (() => {
    const o = e.sources.filter((a) => a.score > 0 || (a.plagiarismWords ?? 0) > 0 || a.unlocated_phrases?.length);
    return o.length === 0 ? null : t.jsxs("div", { className: "bg-white rounded-lg p-4", children: [t.jsxs("h4", { className: "font-semibold text-sm text-gray-900 mb-3", children: ["Matching Sources (", o.length, ")"] }), t.jsx("div", { className: "space-y-3 max-h-96 overflow-y-auto", children: o.map((a, x) => t.jsxs("div", { className: "border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors", children: [t.jsxs("div", { className: "flex items-start justify-between gap-3", children: [t.jsxs("div", { className: "flex-1 min-w-0", children: [t.jsx("div", { className: "flex items-center gap-2 mb-1", children: t.jsxs("a", { href: ge(a.url), target: "_blank", rel: "noopener noreferrer", className: "font-medium text-sm text-brandMaroon hover:underline truncate flex items-center gap-1", children: [a.title || a.url, t.jsx(me, { className: "w-3 h-3 flex-shrink-0" })] }) }), a.description && t.jsx("p", { className: "text-xs text-gray-600 line-clamp-2 mb-2", children: a.description }), t.jsxs("div", { className: "flex flex-wrap gap-2 text-xs", children: [t.jsx("span", { className: "px-2 py-1 bg-red-50 text-red-700 rounded font-medium", children: a.unlocated_phrases?.length ? "Coverage unavailable" : `${B(a.score)}% match` }), t.jsx("span", { className: "px-2 py-1 bg-gray-100 text-gray-700 rounded", children: a.unlocated_phrases?.length || a.plagiarismWords === void 0 ? "Word count unavailable" : `${a.plagiarismWords} words` }), a.author && t.jsxs("span", { className: "px-2 py-1 bg-gray-100 text-gray-700 rounded", children: ["By ", a.author] })] })] }), t.jsx("div", { className: "flex-shrink-0", children: t.jsx("div", { className: `text-2xl font-bold ${J(a.score)}`, children: a.unlocated_phrases?.length ? "\u2014" : `${B(a.score)}%` }) })] }), a.unlocated_phrases?.map((u) => t.jsxs("p", { className: "text-sm", children: ["Highlight unavailable: ", u] }, u)), a.plagiarismFound && a.plagiarismFound.length > 0 && t.jsxs("div", { className: "mt-3 space-y-2", children: [t.jsxs("div", { className: "text-xs font-medium text-gray-700", children: ["Matching sequences", s && " (click to highlight in editor)", ":"] }), a.plagiarismFound.slice(0, 3).map((u, f) => t.jsx("div", { className: `text-xs bg-yellow-50 border border-yellow-200 rounded p-2 group ${s ? "hover:bg-yellow-100 hover:border-yellow-300 transition-all cursor-pointer" : ""}`, onClick: () => s?.(u.sequence), title: s ? "Click to highlight this sequence in the editor" : void 0, children: t.jsxs("div", { className: "flex items-start gap-2", children: [t.jsxs("span", { className: "text-yellow-700 font-semibold flex-shrink-0", children: [f + 1, "."] }), t.jsxs("div", { className: "flex-1", children: [t.jsxs("p", { className: "text-gray-700 leading-relaxed", children: ['"', u.sequence.substring(0, 150), u.sequence.length > 150 ? "..." : "", '"'] }), s && t.jsx("div", { className: "text-xs text-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity mt-1", children: "Click to view in editor \u2192" })] })] }) }, f)), a.plagiarismFound.length > 3 && t.jsxs("div", { className: "text-xs text-gray-500", children: ["+", a.plagiarismFound.length - 3, " more sequences"] })] })] }, x)) })] });
  })(), e.citations && e.citations.length > 0 && t.jsxs("div", { className: "bg-white rounded-lg p-4", children: [t.jsxs("h4", { className: "font-semibold text-sm text-gray-900 mb-3", children: ["Detected Citations (", e.citations.length, ")"] }), t.jsx("div", { className: "space-y-2 max-h-48 overflow-y-auto", children: e.citations.map((o, a) => t.jsx("div", { className: "text-xs bg-green-50 border border-green-200 rounded p-2", children: o }, a)) })] })] });
}, Q = 24;
function ee() {
  const e = window.visualViewport;
  return e ? e.offsetTop + e.height : window.innerHeight;
}
function X() {
  return { keyboard: Math.max(0, Math.round(window.innerHeight - ee())), visible: Math.round(window.visualViewport?.height ?? window.innerHeight), width: window.innerWidth };
}
function We() {
  const [e, s] = d.useState(X);
  return d.useEffect(() => {
    const r = () => s((i) => {
      const l = X();
      return i.keyboard === l.keyboard && i.visible === l.visible && i.width === l.width ? i : l;
    });
    return window.addEventListener("resize", r), window.visualViewport?.addEventListener("resize", r), window.visualViewport?.addEventListener("scroll", r), () => {
      window.removeEventListener("resize", r), window.visualViewport?.removeEventListener("resize", r), window.visualViewport?.removeEventListener("scroll", r);
    };
  }, []), e;
}
function Be(e, s, r, i) {
  d.useEffect(() => {
    if (e.isDestroyed || s === null) return;
    const n = e.view;
    n.dom.closest(".editor-workspace")?.style.setProperty("--workspace-keyboard", `${r}px`), n.setProps({ scrollThreshold: { top: 8, left: 0, right: 0, bottom: s + 8 }, scrollMargin: { top: Q, left: 5, right: 5, bottom: s + Q } });
  }, [e, s, r]);
  const l = s !== null;
  d.useEffect(() => {
    if (!l || e.isDestroyed || !e.isFocused) return;
    const n = requestAnimationFrame(() => {
      e.isDestroyed || e.commands.scrollIntoView();
    });
    return () => cancelAnimationFrame(n);
  }, [e, l, r, i]), d.useEffect(() => {
    if (l) return () => {
      e.isDestroyed || (e.view.setProps({ scrollThreshold: void 0, scrollMargin: void 0 }), e.view.dom.closest(".editor-workspace")?.style.removeProperty("--workspace-keyboard"));
    };
  }, [e, l]);
}
const Y = 24;
function Ae() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ie() {
  let e = ee();
  for (const s of document.querySelectorAll("[data-covers-bottom]:not([data-hidden])")) e = Math.min(e, s.getBoundingClientRect().top);
  return e;
}
function te(e, s, r, { clearanceBottom: i = Y, instant: l = false, toTop: n = false } = {}) {
  const o = e ? e.getBoundingClientRect() : { top: 0, bottom: window.innerHeight }, a = o.top + Y, x = Math.min(o.bottom, Ie()) - i, u = n ? s - a : r > x ? Math.min(r - x, s - a) : Math.min(0, s - a);
  if (!u) return;
  const f = { top: u, behavior: l || Ae() ? "auto" : "smooth" };
  e ? e.scrollBy(f) : window.scrollBy(f);
}
function Ve(e, s) {
  const { top: r, bottom: i } = e.getBoundingClientRect();
  te(q(e), r, i, s);
}
function Ce(e, { from: s, to: r }, i) {
  const l = e.coordsAtPos(s, 1), n = e.coordsAtPos(r, -1);
  te(q(e.dom), Math.min(l.top, n.top), Math.max(l.bottom, n.bottom), i);
}
function _e(e) {
  const s = new Date(e);
  return Number.isNaN(s.getTime()) ? "" : ` on ${s.toLocaleDateString(void 0, { day: "numeric", month: "short", year: "numeric" })}`;
}
function Se(e, s, r) {
  if (s) {
    const i = O(e, s.text);
    return s.indexes.map((l, n) => ({ id: `analysis-plagiarism-${n}`, ...G({ text: l.sequence, startIndex: l.startIndex, endIndex: l.endIndex }, s.text, i), color: "var(--status-pending)", variant: "underline" }));
  }
  if (r) {
    const i = O(e, r.input);
    return r.sentences.flatMap((l, n) => {
      const o = l.text ? R(l) : "Human";
      return o === "Human" ? [] : [{ id: `analysis-ai-${n}`, ...G(l, r.input, i), color: o === "AI" ? "var(--status-error)" : "var(--status-pending)", variant: "underline" }];
    });
  }
  return [];
}
function Me(e) {
  return e.scope === "selection" ? "Selected text" : "Entire document";
}
function Ee(e) {
  const s = e.scope === "selection" ? "selection" : "entire document";
  return `${e.tool === "aiDetector" ? "Analyze" : "Check"} ${s}`;
}
function Re(e) {
  return e.tool === "aiDetector" ? "AI Detector" : "Plagiarism";
}
async function Pe(e, s, r) {
  return s === "ai" ? ve(e, r) : ye(e, void 0, r);
}
const Ge = ({ request: e, editor: s, showHeading: r = true }) => {
  const i = he.useId(), l = d.useRef(e.activationId), n = d.useRef(null);
  l.current = e.activationId;
  const o = be(e.tool), a = d.useMemo(() => D(e.text), [e.text]), [x, u] = d.useState(null), [f, w] = d.useState(null), [A, I] = d.useState(false), [v, b] = d.useState(null), c = d.useMemo(() => {
    const g = x?.text ?? f?.input;
    return g ? D(g) : a;
  }, [x, f, a]), j = c ? c.split(/\s+/).length : 0, C = V(a, o), N = d.useRef(0), _ = d.useRef(false), se = d.useMemo(() => ({ ai: new U(), plagiarism: new U() }), []), S = d.useCallback(() => {
    n.current !== null && y.dismiss(n.current), n.current = null;
  }, []);
  d.useEffect(() => {
    S(), u(null), w(null), I(false);
  }, [S, e.activationId]);
  const k = e.savedRunId;
  d.useEffect(() => {
    if (!k) {
      b(null);
      return;
    }
    const g = ++N.current, h = () => N.current === g;
    return b({ state: "loading" }), ue(k).then(({ check: m, data: p }) => {
      if (h()) {
        if (!p) {
          b({ state: "failed", message: m.failure?.error ?? "This check did not produce a result." });
          return;
        }
        _.current = true, m.kind === "plagiarism" ? u(p) : w(p), b({ state: "ready", checkedAt: m.checked_at });
      }
    }).catch((m) => {
      h() && b({ state: "failed", message: m instanceof Error ? m.message : "Could not load this check." });
    }), () => {
      N.current += 1;
    };
  }, [k, e.activationId]), d.useEffect(() => {
    if (!s || s.isDestroyed || !s.view) return;
    const g = Se(s.state.doc, x, f);
    if (s.view.dispatch(s.state.tr.setMeta(T, g)), _.current) {
      const h = T.getState(s.state)?.find().reduce((m, p) => m && m.from <= p.from ? m : { from: p.from, to: p.to }, null);
      h && (_.current = false, Ce(s.view, h, { toTop: true }));
    }
    return () => {
      s.isDestroyed || s.view.dispatch(s.state.tr.setMeta(T, []));
    };
  }, [s, x, f]), d.useEffect(() => () => {
    S(), l.current = -1;
  }, [S]);
  const M = d.useCallback((g) => l.current === g, []), ae = d.useCallback((g, h) => {
    u(g === "plagiarism" ? h : null), w(g === "ai" ? h : null);
  }, []), H = d.useCallback((g) => {
    if (!s || s.isDestroyed) {
      console.warn("Editor not available for sentence highlighting");
      return;
    }
    try {
      const h = fe(s.state.doc, g);
      if (!h) {
        y.error(g.trim() ? "Could not find sentence - please verify it exists in the document" : "Invalid sentence");
        return;
      }
      s.chain().focus().setTextSelection({ from: h.from, to: h.to }).scrollIntoView().run();
      const m = Math.round(h.score * 100);
      m === 100 ? y.success("Sentence found and highlighted") : m >= 70 ? y.success(`Partial match highlighted (${m}% of sentence)`) : y.warning(`Best match highlighted (${m}%) - verify accuracy`);
    } catch (h) {
      console.error("Error highlighting sentence:", h), y.error("Failed to highlight sentence");
    }
  }, [s]), ne = (g, h, m) => {
    if (!M(h)) return;
    ae(o, g);
    const p = o === "ai" ? "AI content check complete!" : "Plagiarism check complete!";
    y.success(p, { id: m }), n.current = null;
  }, ie = async () => {
    const g = k && s && !s.isDestroyed ? D(F(s.state.doc).text) : a, h = V(g, o);
    if (h) return y.error(h);
    const m = e.activationId;
    N.current += 1, _.current = false, I(true);
    const p = y.loading(o === "ai" ? "Checking for AI-generated content..." : "Checking for plagiarism...");
    n.current = p;
    try {
      const E = await Pe(g, o, se[o]);
      M(m) && b(null), ne(E, m, p);
    } catch (E) {
      M(m) && (y.error(E instanceof Error ? E.message : "Failed to analyze content", { id: p }), n.current = null);
    } finally {
      M(m) && I(false);
    }
  };
  return t.jsxs("div", { className: "flex h-full flex-col bg-[var(--bg-primary)]", children: [r && t.jsx("div", { className: "shrink-0 border-b border-[var(--border-light)] px-4 py-3", children: t.jsx("h2", { className: "font-Geist text-base font-semibold text-[var(--text-primary)]", children: Re(e) }) }), t.jsxs("div", { className: "flex-1 space-y-4 overflow-y-auto p-4", children: [t.jsx("div", { className: "rounded-lg border border-[var(--border-light)] bg-[var(--bg-secondary)] p-4", children: t.jsxs("div", { className: "flex items-start justify-between gap-4", children: [t.jsxs("div", { className: "min-w-0", children: [t.jsx("h3", { className: "font-Geist text-sm font-semibold text-[var(--text-primary)]", children: c === a ? Me(e) : "Checked text" }), e.scope === "selection" && t.jsx("p", { className: "mt-2 line-clamp-4 whitespace-pre-wrap font-Geist text-xs text-[var(--text-secondary)]", children: a })] }), t.jsxs("div", { className: "shrink-0 text-right font-Geist text-[var(--text-secondary)]", children: [t.jsx("div", { className: "text-xl font-semibold text-[var(--text-primary)]", children: j }), t.jsx("div", { className: "text-xs", children: j === 1 ? "Word" : "Words" })] })] }) }), t.jsx("p", { id: i, "aria-live": "polite", className: "font-Geist text-xs text-[var(--text-secondary)]", children: pe(a, o) }), v && t.jsx("div", { role: v.state === "failed" ? "alert" : "status", className: `rounded-lg border px-3 py-2 font-Geist text-xs ${v.state === "failed" ? "border-[var(--status-error)] bg-[var(--status-error-bg)] text-[var(--text-primary)]" : "border-[var(--border-light)] text-[var(--text-secondary)]"}`, children: v.state === "loading" ? "Loading the check from your chat\u2026" : v.state === "failed" ? `This check failed, so there is no score and nothing is marked as passing. ${v.message}` : `Result of the check run from your chat${_e(v.checkedAt)}. Flagged passages are underlined in the document; edits made since then are not reflected.` }), x && t.jsx(ke, { result: x, onSequenceClick: s ? H : void 0 }), f && t.jsx(je, { result: f, onSentenceClick: s ? H : void 0 })] }), t.jsx("div", { className: "shrink-0 border-t border-[var(--border-light)] p-4", children: t.jsxs(re, { type: "button", onClick: ie, "aria-describedby": i, className: "w-full", disabled: A || v?.state === "loading" || !k && !!C, children: [A ? t.jsx(xe, { "aria-hidden": "true", className: "mr-2 size-4 animate-spin" }) : null, A ? "Analyzing..." : k ? "Check the document again" : Ee(e)] }) })] });
};
export { Ge as C, U as O, Y as S, te as a, Ve as b, Be as c, ze as d, He as e, Ae as p, Ce as s, We as u, ee as v };
