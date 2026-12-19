import { t as It, g as In, I as Rn, b as L, aw as Rt, ax as Tt, ay as Tn, az as kt, aA as kn, aB as Nn, n as be, j as Nt, N as On, m as Ln, S as Oe, aC as Mn, aD as Dn, aE as Pn, aF as jn, a as Fn } from "./slrService.CjJFFT0I.js";
import { j, b as H, a as k, c as pe, d as zn } from "./slrSourceText.zUkardgX.js";
import { r as Ot, f as Bn } from "./slrError.PIgShbWk.js";
import { dx as Un, j as G } from "./index.B4KJdnIm.js";
import { r as He } from "./utils.B3KshGJL.js";
import { T as qn, a as Gn, b as Wn, e as Vn, c as Hn } from "./tooltip.C-FHDv81.js";
const se = ["#7048A8", "#2196F3", "#B25F0C", "#D92D20", "#14965B"], Eo = "#8993A4", Ke = 7, Kn = "Untitled search string", Lt = /* @__PURE__ */ new Set(["AND", "OR", "NOT"]), Xn = /\[[^\]]*\]/g, Qn = /^[A-Za-z][\w-]*:(?=\S)/, Zn = /^[A-Za-z][\w.-]*\(([\s\S]*)\)$/, Jn = /^'(.+)'(?:\/[a-z]+)+$/, Yn = /:[a-z]{2,3}(?:,[a-z]{2,3})*$/, es = /[*?$"()]/g, ts = /^[\s/.,;:']+|[\s/.,;:']+$/g;
function Mt(e) {
  const t = [];
  let n = "", s = 0, r = false;
  for (const o of e) r ? (n += o, r = o !== '"') : o === '"' ? (n += o, r = true) : o === "(" ? (s += 1, n += o) : o === ")" ? (s = Math.max(0, s - 1), n += o) : /\s/.test(o) && s === 0 ? (n && t.push(n), n = "") : n += o;
  return n && t.push(n), t;
}
function ns(e) {
  const t = [[]];
  let n = null, s = false;
  for (const r of Mt(e)) Lt.has(r) ? (r === "AND" ? (t.push([]), s = false) : r === "NOT" && (s = true), n = null) : s || (n === null ? (n = [r], t[t.length - 1].push(n)) : n.push(r));
  return t.filter((r) => r.length > 0).map((r) => r.map((o) => Dt(o.join(" "))));
}
function Dt(e) {
  const t = e.trim(), n = Zn.exec(t);
  return n && !t.startsWith("(") ? `(${n[1]})` : t;
}
function Q(e) {
  return ns(e).map((t) => {
    if (t.length === 1 && Fe(t[0])) {
      const n = Q(t[0].slice(1, -1));
      if (n.length === 1) return n[0];
    }
    return t.map((n) => ss(n, t.length)).filter(Boolean);
  }).filter((t) => t.length > 0);
}
function ss(e, t) {
  if (t > 1 && Fe(e)) {
    const n = Mt(e.slice(1, -1)), r = n.length >= 3 && n.length % 2 === 1 && n.every((o, i) => i % 2 ? o === "AND" : !Lt.has(o) && !o.startsWith("(")) ? n.filter((o, i) => i % 2 === 0).map(Xe) : [];
    if (r.length && r.every(Boolean)) return r.join(" ");
  }
  return Xe(e);
}
function rs(e) {
  return Q(e).map((t) => t[0]);
}
function Fe(e) {
  if (!e.startsWith("(") || !e.endsWith(")")) return false;
  let t = 0, n = false;
  for (let s = 0; s < e.length; s++) {
    const r = e[s];
    if (r === '"') n = !n;
    else if (!n && r === "(") t++;
    else if (!n && r === ")" && (t--, t === 0 && s !== e.length - 1)) return false;
  }
  return t === 0;
}
function Xe(e) {
  let t = Dt(e);
  return Fe(t) ? rs(t.slice(1, -1))[0] ?? "" : (t = t.replace(Xn, " ").trim().replace(Jn, "$1").replace(Yn, ""), t = t.replace(Qn, "").replace(es, ""), t.split(/\s+/).filter(Boolean).join(" ").replace(ts, ""));
}
function ae(e) {
  return e.split(/\s+/).filter(Boolean).length;
}
function D(e) {
  let t = e.toLowerCase().replace(/['’]s?$/, "");
  return t.length > 4 && t.endsWith("ies") ? t = `${t.slice(0, -3)}y` : t.length > 3 && t.endsWith("s") && !t.endsWith("ss") && (t = t.slice(0, -1)), t.length > 4 && t.endsWith("er") && (t = t.slice(0, -2)), t;
}
function Z(e) {
  return e.split(/[\s-]+/).filter(Boolean).map(D).join(" ");
}
const Qe = /^(?:random\p{L}*|rcts?|trials?|placebos?|sham|blind\p{L}*|mask(?:ed|ing)?|controll?(?:ed|s)?|clinical|phase|cross|over|crossover|stud(?:y|ies)|prospective\p{L}*|retrospective\p{L}*|cohorts?|systematic\p{L}*|reviews?|meta|analys[ie]s|double|single|triple|comparative|humans?|english)$/u, os = /^(?:\d+|i{1,3}|iv|and|or|of|the|a|an|with)$/;
function is(e) {
  const t = e.map((n) => n.toLowerCase().split(/[\s-]+/).filter(Boolean));
  return t.every((n) => n.every((s) => Qe.test(s) || os.test(s))) && t.some((n) => n.some((s) => Qe.test(s)));
}
function Pt(e) {
  const [t, ...n] = e, s = t.split(/\s+/), r = s.map(D), o = (c) => {
    const d = c.split(/\s+/).map(D);
    let f = 0;
    for (; f < r.length && f < d.length && r[r.length - 1 - f] === d[d.length - 1 - f]; ) f++;
    return { shared: f, length: d.length };
  }, i = n.map(o).filter(({ shared: c, length: d }) => c === d && d < r.length).map(({ length: c }) => c);
  if (i.length) return { qualifiers: [], name: s.slice(-Math.min(...i)).join(" ") };
  const l = Math.max(0, ...n.map(o).filter(({ shared: c, length: d }) => c >= 2 && c < r.length && c < d).map(({ shared: c }) => c));
  if (!l) return { qualifiers: [], name: t };
  const u = [], a = /* @__PURE__ */ new Set();
  for (const c of e) {
    const d = c.split(/\s+/);
    if (d.length <= l || d.slice(-l).map(D).join(" ") !== r.slice(-l).join(" ")) continue;
    const p = d.slice(0, -l).join(" ");
    a.has(Z(p)) || (a.add(Z(p)), u.push(p));
  }
  return u.length === 1 ? { qualifiers: [], name: t } : { qualifiers: u, name: s.slice(-l).join(" ") };
}
function jt(e) {
  const { qualifiers: t, name: n } = Pt(e);
  return t.length === 2 ? `${t[0]} or ${t[1]} ${n}` : n;
}
function as(e) {
  const t = Q(e ?? ""), n = t.filter((r) => !is(r)), s = /* @__PURE__ */ new Set();
  return (n.length ? n : t).map(jt).filter((r) => {
    const o = Z(r);
    return s.has(o) ? false : (s.add(o), true);
  });
}
const Ze = /\p{L}+/gu, cs = /[0-9]/, ds = /\p{L}['’]s?(?!\p{L})/u;
function Je(e) {
  return e === e.toLowerCase() && e.toLowerCase() !== e.toUpperCase();
}
function us(e) {
  const [t = "", ...n] = [...e], s = n.join("");
  return t !== t.toLowerCase() && s === s.toLowerCase() && s.toLowerCase() !== s.toUpperCase();
}
function ls(e, t) {
  const n = new Set((t.match(Ze) ?? []).filter(Je).map(D));
  let s = true;
  return e.split(" ").map((r) => {
    const o = cs.test(r) || ds.test(r), i = r.replace(Ze, (l) => {
      if (s) {
        if (s = false, !Je(l)) return l;
        const [u = "", ...a] = [...l];
        return u.toUpperCase() + a.join("");
      }
      return !o && us(l) && (Ft.has(l.toLowerCase()) || n.has(D(l))) ? l.toLowerCase() : l;
    });
    return s = false, i;
  }).join(" ");
}
function fs(e) {
  const t = as(e);
  let n = [];
  for (const r of t) {
    if (ae(j([...n, r])) > Ke) break;
    n.push(r);
  }
  !n.length && t.length && (n = [t[0].split(/\s+/).slice(0, Ke).join(" ")]);
  const s = j(n);
  return s ? ls(s, e ?? "") : Kn;
}
const Ft = /* @__PURE__ */ new Set(["a", "an", "the", "and", "or", "of", "for", "in", "on", "with", "to", "by", "among", "vs", "versus", "at", "from"]), ce = 4;
function he(e) {
  const t = e.toLowerCase().split(/[^\p{L}\p{N}'’]+/u).map((n) => n.replace(/^['’]+|['’]+$/g, "")).filter((n) => n && !Ft.has(n)).map(D);
  return [...new Set(t)].sort().join(" ") || e.trim().toLowerCase();
}
function Ee(e) {
  return e.split(/\s+/).slice(0, ce).join(" ");
}
function ps(e, t, n) {
  const s = Q(t), r = new Set(n.flatMap((d) => Q(d).flat().map(Z))), o = new Set(he(e).split(" ")), i = (d) => !r.has(Z(d)), l = (d) => he(d).split(" ").some((f) => !o.has(f)), u = s.filter((d) => d.every(i)).map(jt).filter(l);
  if (u.length) {
    const d = [u[0]];
    for (const f of u.slice(1)) {
      if (ae(j([...d, f])) > ce) break;
      d.push(f);
    }
    return `with ${Ee(j(d))}`;
  }
  for (const d of s) {
    const { qualifiers: f } = Pt(d);
    if (f.length > 2 && d.every(i) && l(f.join(" "))) {
      const p = f.slice(0, 1);
      for (const h of f.slice(1)) {
        if (ae(j([...p, h], "or")) > ce) break;
        p.push(h);
      }
      return Ee(j(p, "or"));
    }
  }
  const a = s.flat().filter((d) => i(d) && l(d));
  return a.length ? `also ${a.find((d) => ae(d) <= ce) ?? Ee(a[0])}` : null;
}
function hs(e) {
  const t = /* @__PURE__ */ new Map();
  e.forEach((i, l) => {
    const u = he(i.title);
    t.set(u, [...t.get(u) ?? [], l]);
  });
  const n = e.map((i) => i.title);
  for (const i of t.values()) {
    if (i.length < 2) continue;
    const l = i.filter((u) => e[u].keepsTitle);
    for (const u of i) {
      const a = (e[u].keepsTitle ? l : i).filter((d) => d !== u);
      if (!a.length) continue;
      const c = ps(e[u].title, e[u].query, a.map((d) => e[d].query));
      c && (n[u] = `${e[u].title} (${c})`);
    }
  }
  const s = /* @__PURE__ */ new Map(), r = [...n], o = n.map((i, l) => l).sort((i, l) => +!e[i].keepsTitle - +!e[l].keepsTitle || i - l);
  for (const i of o) {
    const l = he(n[i]), u = (s.get(l) ?? 0) + 1;
    s.set(l, u), u > 1 && (r[i] = `${n[i]} (${u})`);
  }
  return r;
}
function Ce(e) {
  return e.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
}
function Co(e, t) {
  const n = e.trim().split(/\s+/);
  let s = 0;
  for (const o of t) {
    const i = o.trim().split(/\s+/);
    let l = 0;
    for (; l < n.length && l < i.length && Ce(n[l]) !== "" && Ce(n[l]) === Ce(i[l]); ) l += 1;
    s = Math.max(s, l);
  }
  if (s < 3 || s >= n.length) return null;
  let r = s - 1;
  for (; r > 0 && /^[([]/.test(n[r]); ) r -= 1;
  return `\u2026${n.slice(r).join(" ")}`;
}
function gs(e) {
  return e.title?.trim() || fs(It(e));
}
function ms(e) {
  return se[(e % se.length + se.length) % se.length];
}
function zt(e) {
  const t = e.map(It), n = hs(e.map((s, r) => ({ title: gs(s), query: t[r], keepsTitle: !!s.title?.trim() })));
  return e.map((s, r) => ({ id: s.id, title: n[r], color: ms(s.colorIndex ?? r), query: t[r] }));
}
function ws(e, t) {
  const n = e.findIndex((s) => s.id === t);
  return n < 0 ? null : zt(e)[n];
}
function Bt(e) {
  return `\u201C${e}\u201D`;
}
const Ye = /\bS(\d{1,2})\b/g;
function Io(e, t) {
  if (!e.match(Ye)) return e;
  const n = zt(t);
  return e.replace(Ye, (s, r) => {
    const o = n[Number(r) - 1];
    return o ? Bt(o.title) : s;
  });
}
function ys(e, t) {
  const n = e?.[t];
  return String(n?.method ?? "").trim().toLowerCase() === "conflict" || n?.conflict === true;
}
function Ro(e) {
  return e.loadedScopes.some((t) => In(t).includes("screening") && !Rn.includes(t));
}
function $s(e, t, n, s) {
  const r = [...new Set(e.map((p) => p.id).filter(Boolean))];
  let o = 0, i = 0, l = 0, u = 0, a = 0, c = 0, d = 0;
  for (const p of r) {
    const h = t[p], g = L(h, n);
    n === "titleAbstract" && Tn(h) && (d += 1), g === "included" ? o += 1 : g === "excluded" ? i += 1 : g === "manual_review_required" && (l += 1, kt(h, n, s) && (u += 1)), (n === "fullText" ? kn(h) : Nn(h)) && (a += 1), ys(h, n) && (c += 1);
  }
  const f = o + i;
  return { total: r.length, included: o, excluded: i, manualReview: l, manual: a, conflicts: c, prefiltered: d, resolved: f, screened: f + l - u, unresolved: r.length - f };
}
function bs(e, t, n, s = false) {
  const r = n.count >= 2 ? n.aiReviewer : null, o = r === null ? e?.[t] : e?.[t]?.reviewers?.[String(r)];
  if (s) return false;
  const i = t === "fullText" ? e?.fullText?.contentSource : void 0;
  return String(o?.method ?? "").toLowerCase() === "not_retrieved" && !i;
}
function Ut(e, t, n, s, r, o = false) {
  const i = s.count >= 2 ? s.aiReviewer : null, l = r?.aiRecheckPaperIds;
  return [...new Set(e.map((u) => u.id).filter(Boolean))].filter((u) => {
    const a = t[u];
    if (i === null && String(a?.[n]?.method ?? "").toLowerCase() === "manual") return false;
    const c = i === null ? void 0 : a?.[n]?.reviewers?.[String(i)];
    if (bs(a, n, s, o)) return true;
    const d = i === null ? a?.[n] : c, f = i === null ? L(a, n) : L(c ? { [n]: c } : void 0, n);
    return String(c?.method ?? "").toLowerCase() === "manual" ? false : n === "fullText" && Rt(i === null ? d : Tt(a?.fullText, String(i))) !== null || f !== "included" && f !== "excluded" || n === "fullText" && a?.fullText.contentSource === "abstract" && a.fullText.preferredContentSource === "whole_content" ? true : l === null || (l?.includes(u) ?? false);
  });
}
function To(e, t, n) {
  return [...new Set(e.map((s) => s.id).filter(Boolean))].filter((s) => {
    const r = t[s]?.[n];
    return !r || String(r.method ?? "").toLowerCase() === "manual" || r.adjudicated || Object.keys(r.reviewers ?? {}).length > 0 || r.criteriaResults.some((o) => o.method === "manual") ? false : L(t[s], n) !== "pending" || r.criteriaResults.length > 0 || !!(r.reason || r.failureKind || r.method);
  });
}
function ko(e, t, n) {
  return [...new Set(e.map((s) => s.id).filter(Boolean))].filter((s) => {
    const r = t[s]?.[n];
    return !r || L(t[s], n) === "pending" && !r.method && !r.failureKind && r.criteriaResults.length === 0 && Object.keys(r.reviewers ?? {}).length === 0;
  });
}
function No(e) {
  return e.reviewerConfig.count >= 2 && e.reviewerConfig.aiReviewer === null || (e.planningState?.manualScreening ?? []).includes("full_text");
}
function Oo(...e) {
  return Ut(...e).length;
}
function Lo(e, t, n) {
  const s = n.count >= 2 ? n.aiReviewer : null;
  return e.filter(({ id: r }) => {
    const o = t[r]?.fullText;
    if (!o || s === null && o.method === "manual") return false;
    const i = s === null ? o : Tt(o, String(s));
    return Rt(i) !== null;
  }).length;
}
function Ss(e, t) {
  return e?.[t]?.method === "manual" && !["included", "excluded", "manual_review_required"].includes(L(e, t));
}
function Mo(e, t) {
  if (!_s(e)) return [];
  const n = new Set(e?.reconfirmPaperIds);
  return t.filter((s) => n.has(s.id));
}
function Do(e, t) {
  if (!e.skippedSteps.includes("title_abstract")) return [];
  const n = new Set(be(t, e.screeningResults, e.skippedSteps, e.reviewerConfig));
  return t.filter((s) => !n.has(s.id) && L(e.screeningResults[s.id], "titleAbstract") !== "excluded");
}
function qt(e) {
  return e.skippedSteps.includes("title_abstract") ? e.runStats.recordsAwaitingScreeningCount : 0;
}
function Po(e) {
  const t = e.titleSentOnUnconfirmedCount;
  if (!t) return null;
  const n = Math.max(e.titleResolvedCount - e.titleExcludedCount - t, 0);
  return `${n.toLocaleString()} ${n === 1 ? "meets every criterion or was" : "meet every criterion or were"} included by a reviewer, ${t.toLocaleString()} with a criterion unclear or no abstract`;
}
function _s(e) {
  return !!e?.reconfirmPaperIds?.length && e?.status !== "running";
}
function jo(e, t, n, s) {
  const r = new Set(vs(e, t, n).map((o) => o.id));
  return r.size === 0 ? s : $s(n.filter((o) => !r.has(o.id)), e.screeningResults, t === "title_abstract" ? "titleAbstract" : "fullText", e.reviewerConfig).screened;
}
function vs(e, t, n) {
  const s = e.stepProgress[t];
  if (s?.operationStatus !== "input_changed" || s.pendingPaperCount || e.skippedSteps.includes(t) || e.stepLoading === t) return [];
  const r = t === "title_abstract" ? "titleAbstract" : "fullText", o = new Set(Ut(n, e.screeningResults, r, e.reviewerConfig, s, e.apiProcessingEnabled)), i = new Set(s.reconfirmPaperIds);
  return n.filter((l) => {
    const u = e.screeningResults[l.id], a = L(u, r);
    return o.has(l.id) || a !== "included" && a !== "excluded" && !(i.has(l.id) && Ss(u, r));
  });
}
const O = (e) => e.trim().toLowerCase() === "semantic_scholar" ? "semanticscholar" : e.trim().toLowerCase(), xs = ["pubmed", "openalex", "semanticscholar", "clinicaltrials", "arxiv"];
function Fo(e) {
  const t = e.map(O);
  return xs.filter((n) => t.includes(n));
}
function de(e, t, n) {
  const s = new Set(e?.disabledSources?.map(O)), r = [...new Set(n.map(O))], o = e?.querySources?.[t];
  return (o ? [...new Set(o.map(O))].filter((l) => r.includes(l)) : r).filter((l) => !s.has(l));
}
function zo(e) {
  return JSON.stringify([Object.entries(e?.querySources ?? {}).sort(([t], [n]) => t.localeCompare(n)).map(([t, n]) => [t, [...new Set(n.map(O))].sort()]), [...new Set(e?.disabledSources?.map(O) ?? [])].sort()]);
}
function As(e, t) {
  return { value: (e?.value ?? 0) + t.value, low: (e?.low ?? 0) + t.low, high: (e?.high ?? 0) + t.high };
}
function et(e) {
  return e.length > 0 && e.every((t) => t !== null) ? e.reduce((t, n) => t + (n ?? 0), 0) : null;
}
function tt(e) {
  if (e.length === 0) return { total: null, estimate: null, unknownReason: null };
  if (e.every((n) => n.total !== null)) return { total: e.reduce((n, s) => n + (s.total ?? 0), 0), estimate: null, unknownReason: null };
  const t = e.filter((n) => n.total === null && n.estimate === null);
  if (t.length > 0) {
    const n = new Set(t.map((s) => s.unknownReason));
    return { total: null, estimate: null, unknownReason: n.has("counting") ? "counting" : n.size === 1 && n.has("unavailable") ? "unavailable" : null };
  }
  return { total: null, unknownReason: null, estimate: e.reduce((n, s) => As(n, s.estimate ?? { value: s.total ?? 0, low: s.total ?? 0, high: s.total ?? 0 }), null) };
}
function Bo(e) {
  return e.fetched === 0 && (e.exhausted || e.total === 0);
}
function Es(e, t) {
  return e.filter((n) => Nt(n) && !(n.id in t));
}
function Gt(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const s of Object.keys(t)) s && n.add(s);
  for (const s of e) s.id && Nt(s) && n.add(s.id);
  return Array.from(n);
}
function Uo(e) {
  return Cs(null, Gt(e.searchStrings, e.fetchQueries), e.sourceCounts, {}, e.cursorState, e.sources, 0, {}, {}, e.planningState?.querySources, e.planningState?.disabledSources).fetched;
}
function Cs(e, t, n, s, r, o, i, l = {}, u = {}, a = {}, c = []) {
  const d = e ? [e] : t, f = o, p = { querySources: a, disabledSources: c };
  o = [.../* @__PURE__ */ new Set([...o.map(O), ...d.flatMap((y) => de(p, y, f))])].filter((y) => d.some((I) => de(p, I, f).includes(y)));
  const h = /* @__PURE__ */ new Map();
  for (const y of o) h.set(y, { source: y, fetched: 0, total: null, remaining: null, estimate: null, unknownReason: null, exhausted: false, shortfall: 0 });
  let g = false;
  const m = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Map();
  for (const y of o) m.set(y, true), w.set(y, []), $.set(y, []);
  for (const y of d) {
    const I = n[y] || {}, An = s[y] || {}, En = l[y] || {}, Cn = u[y] || {}, te = r[y] || {};
    for (const v of o) {
      if (!de(p, y, f).includes(v)) continue;
      const Ae = h.get(v);
      if (!Ae) continue;
      const ne = I[v];
      typeof ne == "number" && (Ae.fetched += ne);
      const P = An[v];
      te[v] === null && typeof P == "number" && (Ae.shortfall += Math.max(0, P - (ne ?? 0))), $.get(v)?.push(te[v] === null ? 0 : typeof P == "number" ? Math.max(0, P - (ne ?? 0)) : null);
      const Ve = En[v];
      w.get(v)?.push(typeof P == "number" ? { total: P, estimate: null, unknownReason: null } : { total: null, estimate: Ve ?? null, unknownReason: Ve ? null : Cn[v] ?? null }), v in te ? (g = true, te[v] !== null && m.set(v, false)) : m.set(v, false);
    }
  }
  for (const y of o) {
    const I = h.get(y);
    I && (I.exhausted = g && (m.get(y) ?? false), Object.assign(I, tt(w.get(y) ?? [])), I.remaining = et($.get(y) ?? []));
  }
  const b = Array.from(h.values()), E = b.reduce((y, I) => y + I.fetched, 0), { total: S, estimate: x, unknownReason: A } = tt(b), C = g && b.every((y) => y.exhausted), R = et(b.map((y) => y.remaining));
  return { retained: i, fetched: E, total: S, available: R === null ? null : E + R, remaining: R, estimate: x, unknownReason: A, exhausted: C, perSource: b };
}
const Wt = /* @__PURE__ */ new Set(["failed", "throttled"]), Is = /* @__PURE__ */ new Set([...Wt, "partial"]);
function qo(e, t, n) {
  const s = new Set(t);
  return n.flatMap((r) => {
    if (r.fetched > 0) return [];
    const o = e.filter((u) => u.source === r.source && s.has(u.searchStringId));
    if (!o.length || !o.every((u) => Wt.has(u.status))) return [];
    const i = /* @__PURE__ */ new Map();
    for (const u of o) for (const a of u.serviceFailures ?? []) i.set(`${a.code}:${a.retryable}`, a);
    const l = [...i.values()].sort((u, a) => u.code.localeCompare(a.code) || Number(u.retryable) - Number(a.retryable));
    return [{ source: r.source, reason: o[0].reason, retryable: o.some((u) => u.retryable), queryCount: new Set(o.map((u) => u.searchStringId)).size, ...l.length ? { serviceFailures: l } : {}, ...o.some((u) => u.nextCursorAvailable) ? { canContinue: true } : {} }];
  });
}
function Rs(e, t, n, s) {
  const r = new Set(t);
  return e.filter((o) => Is.has(o.status) && r.has(o.searchStringId) && de(s, o.searchStringId, n).includes(O(o.source)));
}
function Go(e) {
  return Rs(e.fetchOutcomes, Gt(e.searchStrings, e.fetchQueries), e.sources, e.planningState);
}
function Ts(e) {
  const t = new Set(e.serviceFailures?.map((s) => s.code));
  if (t.has("unsupported_query")) return "unsupported_query";
  if (t.has("unsupported_filter")) return "unsupported_filter";
  const n = e.reason.toLowerCase();
  return n.includes("daily credit budget") ? "daily_limit" : e.status === "throttled" || t.has("provider_rate_limited") || /429|rate limit|throttl/.test(n) ? "busy" : t.has("backend_timeout") || /timed out|timeout/.test(n) ? "timeout" : "unreachable";
}
const ks = { unsupported_query: "the database doesn\u2019t support this search string", unsupported_filter: "the database doesn\u2019t support the selected filters", daily_limit: "the database reached its daily request limit", busy: "the database was busy", timeout: "the database timed out", unreachable: "the database couldn\u2019t be reached" };
function Wo(e, t) {
  const n = e.status === "partial" ? "was only partly searched" : "couldn\u2019t be searched";
  return `on ${t(e.source)} ${n}: ${ks[Ts(e)]}.`;
}
function Vo(e, t) {
  const n = Ot(e), s = n && ws(t, n.searchStringId);
  return !n || !s ? null : `The search string ${Bt(s.title)} is not a valid Boolean query: ${n.reason}`;
}
function Ho(e, t) {
  const n = Ot(e);
  return n && t.has(n.searchStringId) ? "It found records before, so it can't be edited: to search it again, add a corrected copy and delete this one." : "Edit that string to fix it.";
}
function nt(e) {
  return e.length < 2 ? e[0] ?? "" : `${e.slice(0, -1).join(", ")} and ${e[e.length - 1]}`;
}
function T(e, t, n = `${t}s`) {
  return `${e.toLocaleString()} ${e === 1 ? t : n}`;
}
const Le = (e) => `it could not read as ${e === 1 ? "a paper" : "papers"}`;
function Ns(e, t, { count: n, why: s }) {
  const r = `${e} reported ${T(t, "more record")} than its searches returned`;
  if (n === t) return `${r}: it could not read ${n === 1 ? "that record as a paper" : "those records as papers"} (${s}), so ${n === 1 ? "it was" : "they were"} left out.`;
  if (n < t) {
    const o = t - n;
    return `${r}: ${n.toLocaleString()} ${Le(n)} (${s}), so ${n === 1 ? "it was" : "they were"} left out, and ${o.toLocaleString()} ${o === 1 ? "was" : "were"} in its count but not returned by its searches.`;
  }
  return `${e} left out ${T(n, "record")} ${Le(n)} (${s}), which account for the ${T(t, "more record")} it reported than its searches returned.`;
}
function Ko(e, t, n, s, r = /* @__PURE__ */ new Map(), o = null) {
  const i = [], l = e.perSource.filter((a) => a.shortfall > 0), u = l.filter((a) => !r.has(a.source));
  if (u.length) {
    const a = u.reduce((c, d) => c + d.shortfall, 0);
    i.push(`${nt(u.map((c) => s(c.source)))} reported ${T(a, "more record")} than ${u.length === 1 ? "its" : "their"} searches returned.`);
  }
  for (const a of l) {
    const c = r.get(a.source);
    c && i.push(Ns(s(a.source), a.shortfall, c));
  }
  if (n) {
    const a = n.reported - n.counted;
    i.push(`The databases now report ${T(Math.abs(a), a > 0 ? "more match" : "fewer match", a > 0 ? "more matches" : "fewer matches")} than when your search strings were counted.`);
  }
  if (o?.inReview === false) {
    const a = o.records;
    i.push(`The ${T(a, "record")} this fetch found ${a === 1 ? "joins" : "join"} the review when it finishes${t.rawTotal > 0 ? `; ${T(t.rawTotal, "record")} identified so far` : ""}.`);
  } else if (o?.inReview !== null && t.rawTotal !== e.fetched) {
    const a = t.rawImportedTotal ?? t.rawDatabaseTotal - e.fetched, c = t.rawDatabaseTotal - a, d = c - e.fetched, f = [...c > 0 ? [`${c.toLocaleString()} from your database searches${d > 0 ? ` (${d.toLocaleString()} from searches you removed)` : ""}`] : [], ...a > 0 ? [`${a.toLocaleString()} imported`] : [], ...t.rawManualTotal > 0 ? [`${t.rawManualTotal.toLocaleString()} from other methods`] : []];
    i.push(`${T(t.rawTotal, "record")} identified${f.length ? `: ${nt(f)}` : ""}.`);
  }
  return i;
}
function Xo(e, t, n) {
  const s = new Set(t), r = [...new Set(e.filter((i) => i.unranked && s.has(i.searchStringId)).map((i) => n(i.source)))];
  return r.length === 0 ? "" : `The index could not rank some ${r.length === 1 ? r[0] : `${r.slice(0, -1).join(", ")} and ${r[r.length - 1]}`} searches in time. Their records follow the index's order, not most relevant first, and more matches remain: Fetch all gets every match.`;
}
const Os = /^\d+ records? this fetch found could not be saved and (?:was|were) left out$/, Ls = /^\d+ records? this fetch found (?:was|were) saved without (?:its|their) DOIs?, which (?:was|were) malformed$/, Vt = /^records_left_out: ([a-z_]+) left out ([a-z_]+ \d+(?:, [a-z_]+ \d+)*)$/, Ms = { no_title: "no title", invalid_field: "a value the record format refuses", no_text: "no page text" };
function Ds(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const s = Vt.exec(n);
    if (!s) continue;
    const r = s[2].split(", ").map((o) => {
      const [i, l] = o.split(" ");
      return { reason: Ms[i] ?? "unreadable", count: +l };
    });
    t.set(s[1], { count: r.reduce((o, { count: i }) => o + i, 0), why: r.map(({ reason: o, count: i }) => r.length > 1 ? `${i} with ${o}` : o).join(", ") });
  }
  return t;
}
function Qo(e, t = (s) => s, n = /* @__PURE__ */ new Set()) {
  const s = e.find((i) => Os.test(i)), r = e.find((i) => Ls.test(i)), o = [...Ds(e)].filter(([i]) => !n.has(i)).map(([i, { count: l, why: u }]) => `${t(i)} had ${T(l, "record")} ${Le(l)} (${u}), so ${l === 1 ? "it was" : "they were"} left out.`);
  return [...o, s ? `${s}.` : "", o.length > 0 || s ? "Every other record was saved." : "", r ? `${r}.` : ""].filter(Boolean).join(" ");
}
function Zo(e) {
  return e.some((t) => Vt.test(t));
}
function Ps(e) {
  const t = e.toLowerCase();
  return t.includes("daily credit budget") ? "reached its daily request limit" : /429|rate limit|throttl/.test(t) ? "was busy" : /timed out|timeout/.test(t) ? "did not respond in time" : "could not be reached";
}
function st(e) {
  const t = new Set(e.serviceFailures?.map((i) => i.code)), n = t.has("unsupported_query"), s = t.has("unsupported_filter");
  if (!n && !s) return null;
  const r = (e.queryCount ?? 1) > 1 ? "some of these search queries" : "this search query", o = [];
  return n && o.push("search strings"), s && o.push("source filters"), { reason: `does not support ${n ? r : ""}${n && s ? " or " : ""}${s ? "the selected filters" : ""}`, settings: o };
}
function Jo(e, t, n) {
  const s = t - e.length;
  if (e.length === 0) return "";
  const r = e.map((l) => {
    const u = st(l);
    if (!u) return `${n(l.source)} ${Ps(l.reason)}`;
    const a = new Set(l.serviceFailures?.map((d) => d.code)), c = [u.reason];
    return a.has("backend_timeout") && c.push("some requests timed out"), a.has("provider_rate_limited") && c.push("some requests were rate limited"), `${n(l.source)} ${c.join(" and ")}`;
  }), o = [...new Set(e.flatMap((l) => st(l)?.settings ?? []))], i = o.length > 0 ? ` Revise the ${o.join(" or ")} before fetching from these sources again.` : "";
  return s <= 0 ? i || e.some((l) => l.canContinue) ? `${r.join("; ")}.${i}` : "" : `${r.join("; ")}, so these results come from the other ${s} ${s === 1 ? "source" : "sources"}.${i}`;
}
function Yo(e) {
  return `about ${e.toLocaleString(void 0, { maximumSignificantDigits: 2 })}`;
}
const js = "Estimated from a sample of the index; exact counting takes too long for this search.";
function ei(e) {
  return e === "counting" ? "Counting\u2026 the total appears shortly." : e === "unavailable" ? "This search is too costly to count or estimate, so its total is unknown." : "Total not known yet.";
}
function ti(e) {
  return `${js} 95% range: ${e.low.toLocaleString()}\u2013${e.high.toLocaleString()}.`;
}
const Fs = /* @__PURE__ */ new Set(["transient", "unavailable", "invalid_output", "source_projection_unverified", "source_notation_unverified"]), Ht = /* @__PURE__ */ new Set(["missing_pdf", "access_denied", "download_rejected", "unsafe_link", "identity_mismatch", "source_projection_lost", "source_notation_lost", "empty_pdf", "encrypted_pdf", "invalid_pdf", "no_legible_text", "image_limit", "source_projection", "invalid_office", "invalid_ris", "unsupported_file_type", "upload_too_large", "document_too_long", "spreadsheet_too_large", "document_too_large"]), zs = /* @__PURE__ */ new Set(["auth"]), Bs = ["upload a pdf to continue", "retry, or upload a pdf", "temporarily unavailable", "full-text unavailable", "chunking produced no content", "could not prepare", "no pdf url was available", "no pdf url", "structured pdf parsing failed", "parsing failed", "pdf download timed out", "timed out", "pdf download failed", "abstract-based review requires an abstract"];
function Kt(e) {
  const t = e.toLowerCase();
  return Bs.some((n) => t.includes(n));
}
function rt(e) {
  return String(e?.method ?? "").trim().toLowerCase() === "error";
}
function Us(e, t) {
  if (!e) return null;
  const n = Object.entries(e.reviewers ?? {}), s = rt(e) ? e : t === null ? void 0 : n.find(([r, o]) => (t === void 0 || r === String(t)) && rt(o))?.[1];
  return s ? { kind: s.failureKind || null, reason: s.reason ?? "" } : e.reason ? { kind: null, reason: e.reason } : null;
}
function qs(e) {
  if (e.kind === null) {
    const t = e.reason.toLowerCase();
    return t.includes("upload a pdf to continue") ? "upload_pdf" : t.includes("contact support") ? "contact_support" : "rerun";
  }
  return Fs.has(e.kind) ? "rerun" : Ht.has(e.kind) ? "upload_pdf" : e.kind === "auth" ? "contact_support" : "decide";
}
function ni(e) {
  return e ? e.kind === null ? Kt(e.reason) : Ht.has(e.kind) : false;
}
function si(e) {
  return e ? e.kind === null ? Kt(e.reason) : !zs.has(e.kind) : false;
}
function ge(e) {
  const t = e.trim();
  return t ? t.startsWith("citation_") || t.startsWith("figure_") || t.startsWith("cite_") ? t : `cite_${t}` : null;
}
const re = (e) => /[\p{L}\p{N}\p{M}_]/u.test(e), W = (e) => Array.from(e).length;
function ot(e, t) {
  const n = Array.from(e), s = Array.from(t);
  for (let r = 0; r < Math.min(n.length, s.length); r++) {
    const o = n[r].codePointAt(0) - s[r].codePointAt(0);
    if (o) return o;
  }
  return n.length - s.length;
}
function it(e, t) {
  if (!e || !t) return [];
  const n = Array.from(e), s = Array.from(t), r = s.map(() => 0), o = [0];
  s.forEach((a) => o.push(o[o.length - 1] + a.length));
  for (let a = 1; a < s.length; a++) {
    let c = r[a - 1];
    for (; c && s[a] !== s[c]; ) c = r[c - 1];
    s[a] === s[c] && c++, r[a] = c;
  }
  let i = 0;
  for (const a of n) {
    for (; i && (i === s.length || a !== s[i]); ) i = r[i - 1];
    a === s[i] && i++;
  }
  const l = s.findIndex((a) => /[\p{L}\p{N}]/u.test(a)), u = [];
  for (; i; ) {
    const a = n.length - i;
    l >= 0 && i > l && !(a && re(n[a - 1]) && re(n[a])) && !(i < s.length && re(s[i - 1]) && re(s[i])) && u.push(o[i]), i = r[i - 1];
  }
  return u;
}
function Gs(e, t) {
  if (!e || !t) return [];
  if (e === t) return [0];
  const n = [];
  for (const [s, r, o] of [[e, t, 1], [t, e, -1]]) {
    let i = s.indexOf(r);
    for (; i >= 0; ) n.push(o * i), i = s.indexOf(r, i + 1);
  }
  return n.length ? [...new Set(n)].sort((s, r) => s - r) : [...it(e, t).map((s) => e.length - s), ...it(t, e).map((s) => s - t.length)];
}
function Ws(e, t, n) {
  const s = Math.min(0, n);
  let r = (n < 0 ? t.text.slice(0, -n) : "") + e.text;
  return n + t.text.length > e.text.length && (r += t.text.slice(e.text.length - n)), { text: r, placements: new Map([...[...e.placements].map(([o, i]) => [o, i - s]), ...[...t.placements].map(([o, i]) => [o, i + n - s])]) };
}
function Vs(e) {
  const t = [];
  for (const [r, o] of [...e].sort(([i, l], [u, a]) => W(a) - W(l) || ot(l, a) || ot(i, u))) {
    let i = { text: o, placements: /* @__PURE__ */ new Map([[r, 0]]) };
    for (; ; ) {
      const l = t.flatMap((c, d) => Gs(c.text, i.text).map((f) => ({ index: d, shift: f, size: W(c.text.slice(Math.max(0, f), Math.min(c.text.length, f + i.text.length))), distance: f >= 0 ? W(c.text.slice(0, f)) : -W(i.text.slice(0, -f)) })));
      if (!l.length) break;
      l.sort((c, d) => d.size - c.size || c.index - d.index || Math.abs(c.distance) - Math.abs(d.distance) || c.distance - d.distance);
      const { index: u, shift: a } = l[0];
      i = Ws(t.splice(u, 1)[0], i, a);
    }
    t.push(i);
  }
  const n = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  return t.forEach((r, o) => {
    const i = `unknown-context:${o}`;
    s.set(i, r.text), r.placements.forEach((l, u) => n.set(u, { contextId: i, offset: l }));
  }), { placements: n, catalog: s };
}
const J = (e) => !!e && typeof e == "object" && !Array.isArray(e), at = (e) => e === null || typeof e == "string" || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e) && (!Number.isInteger(e) || Number.isSafeInteger(e)), ct = (e) => at(e) || Array.isArray(e) && e.every(at), dt = (e) => e === void 0 || Array.isArray(e) && e.every((t) => J(t) && typeof t.chunk_id == "string" && (t.quote === void 0 || typeof t.quote == "string"));
function Xt(e, t = 0) {
  return J(e) && t <= 8 && ["extracted", "not_reported", "not_processed", "error"].includes(String(e.status)) && ct(e.value) && ["source", "derivation"].every((n) => e[n] === void 0 || typeof e[n] == "string") && (e.evidence_verified === void 0 || typeof e.evidence_verified == "boolean") && (e.quote === void 0 || typeof e.quote == "string") && dt(e.evidence) && (e.conflicts === void 0 || Array.isArray(e.conflicts) && e.conflicts.every((n) => Xt(n, t + 1))) && (e.operands === void 0 || Array.isArray(e.operands) && e.operands.every((n) => J(n) && ct(n.value) && dt(n.evidence)));
}
function Qt(e) {
  return Array.isArray(e) && e.length > 0 && e.every((t) => J(t) && (t.cell === null || Xt(t.cell)) && ["label", "outcome", "arm_id", "arm_label"].every((n) => t[n] === void 0 || typeof t[n] == "string") && (t.timepoint === void 0 || t.timepoint === null || typeof t.timepoint == "string"));
}
function ze(e) {
  return J(e) && e.version === 1 && ["study", "arm", "outcome"].includes(String(e.level)) && Qt(e.entries);
}
function Se(e) {
  if (e.manual === true) return null;
  if (e.apiProjection !== void 0) return ze(e.apiProjection) ? e.apiProjection.entries : null;
  try {
    const t = JSON.parse(e.value);
    return Qt(t) && t.every((n) => typeof n.arm_id == "string" && (typeof n.label == "string" || typeof n.outcome == "string")) ? t : null;
  } catch {
    return null;
  }
}
const ut = (e, t = false) => {
  const n = t && e.population?.trim() ? ` (${e.population})` : "", s = e.outcome !== void 0 ? e.arm_label ?? e.arm_id : e.label, r = s ? `${s}${n}` : "";
  return e.outcome !== void 0 ? [r, e.outcome, e.timepoint].filter(Boolean).join(" \xB7 ") : r;
};
function Zt(e) {
  const t = e.map((n) => ut(n));
  return t.map((n, s) => n && t.indexOf(n) !== t.lastIndexOf(n) ? ut(e[s], true) : n);
}
const Hs = "Couldn't be confirmed in the paper's text";
function K(e) {
  return !e || e.status === "not_processed" ? "Not processed" : e.status === "error" ? Hs : e.status === "not_reported" ? "Not reported" : typeof e.value == "string" ? e.value : JSON.stringify(e.value);
}
function Jt(e, t) {
  const n = Zt(e);
  return e.map((s, r) => `${n[r] ? n[r] + ": " : ""}${t(s.cell)}`).join(`
`);
}
function ri(e) {
  const t = Se(e);
  return t ? Jt(t, K) : e.value;
}
const Ks = /* @__PURE__ */ new Set(["not_reported", "not_processed", "error"]);
function oi(e) {
  const t = Se(e);
  if (!t) return Ks.has(e.status ?? "") ? "" : e.value;
  const n = (s) => s?.status === "extracted" ? K(s) : "";
  return t.some((s) => n(s.cell)) ? Jt(t, n) : "";
}
function lt(e) {
  const t = [], n = (s) => {
    s && (t.push(...(s.evidence ?? []).map((r) => r.chunk_id)), (s.conflicts ?? []).forEach(n), (s.operands ?? []).forEach((r) => t.push(...(r.evidence ?? []).map((o) => o.chunk_id))));
  };
  return Se(e)?.forEach((s) => n(s.cell)), [...new Set(t)];
}
const Be = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "), Ue = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 }, Y = { ...Object.fromEntries(Be.map((e, t) => [e, t])), ...Ue }, Me = { hundred: 100, thousand: 1e3, million: 1e6, billion: 1e9 }, ft = Object.keys({ ...Y, ...Me }).join("|");
function De(e) {
  const t = [], n = [];
  for (let s = 0; s < e.length; s++) {
    let r = e[s];
    if (/\s/.test(r)) {
      if (t[t.length - 1] === " ") {
        n[n.length - 1][1] = s + 1;
        continue;
      }
      r = " ";
    }
    r = r.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—−‐‑‒]/g, "-"), t.push(r), n.push([s, s + 1]);
  }
  return { text: t.join(""), offsets: n };
}
function Xs(e) {
  let t = 0, n = 0, s = "";
  for (const r of e.toLowerCase().split(/[-\s]+/)) if (r !== "and") {
    if (r === "hundred") t = (t || 1) * 100;
    else if (r in Me) n += (t || 1) * Me[r], t = 0;
    else {
      if (s in Y && !(s in Ue && Be.slice(1, 10).includes(r))) return null;
      t += Y[r];
    }
    s = r;
  }
  return n + t;
}
const Qs = /(?<![\p{L}\p{N}])\d+(?:[.,]\d+)*(\s*)$/u;
function Zs(e, t) {
  const n = Qs.exec(e);
  return !!n && !(n[1] && /[+−]/.test(t));
}
function _e(e, t = true) {
  const n = [], s = [], { text: r, offsets: o } = Yt(e), i = (c, d, f, p = tn(c)) => {
    Number.isFinite(c) && n.push({ value: c, key: p, start: o[d][0], end: o[f - 1][1], percent: r.slice(f).startsWith("%") && !/^\s*(?:C\.?[Il]s?\b|confidence|credib|prediction|uncertainty|[PU]Is?\b)/i.test(r.slice(f + 1)) });
  }, l = (c) => c && /[+-]/.test(r[c - 1]) && !Zs(r.slice(0, c - 1), e[o[c - 1][0]]) && !(r[c - 1] === "-" && /[)\]}]/.test(r[c - 2] ?? "")) && !(o[c][0] >= 4 && /[)\]}]/.test(e[o[c][0] - 4]) && e.slice(o[c][0] - 3, o[c][0]) === "---") ? c - 1 : c, u = (c) => /^[+-]?[1-9]\d*(?:,\d{3})+(?:\.\d+)?$/.test(c) ? [{ token: c, value: Number(c.replace(/,/g, "")), exact: c.replace(/,/g, "") }] : /^[+-]?[1-9]\d{0,2}(?:\.\d{3})+(?:,\d+)?$/.test(c) && c.includes(",") ? [{ token: c, value: Number(c.replace(/\./g, "").replace(",", ".")), exact: c.replace(/\./g, "").replace(",", ".") }] : (c.match(/[.,]/g) ?? []).length <= 1 ? [{ token: c, value: Number(c.replace(",", ".")), exact: c.replace(",", ".") }] : c.split(c.includes(",") ? "," : ".").filter(Boolean).flatMap(u);
  for (const c of [/(\d+(?:[.,]\d+)*|\.\d+)(?:\s*[×xX*·]\s*10\s*\^\s*([+-]?\s*\d{1,3})|[eE]([+-]?\d{1,3}))(?!\d)(?!\.\d)/g, /(\d+(?:[.,]\d+)*|\.\d+)\s*[×xX*·]\s*10(-?\d{1,2})(?!\d)(?!\.\d)/g]) for (const d of r.matchAll(c)) {
    const f = d.index;
    if (s.some(([g, m]) => g <= f && f < m)) continue;
    const p = l(f), h = Number((d[2] ?? d[3]).replace(/\s/g, ""));
    for (const g of u(r.slice(p, f) + d[1])) i(g.value * 10 ** h, p, f + d[0].length, ue(g.exact, h));
    s.push([f, f + d[0].length]);
  }
  for (const c of en()) for (const d of r.matchAll(c)) s.push([d.index, d.index + d[0].length]);
  for (const c of r.matchAll(/(?<![\d.,])[1-9]\d{0,2}(?: \d{3})+(?!\d)/g)) {
    if (!t || c[0].split(" ")[0].length === 3 || /\b(?:group|arm|cohort|row|column)\s*$/i.test(r.slice(0, c.index))) continue;
    const d = l(c.index);
    i(Number(r.slice(d, c.index + c[0].length).replace(/ /g, "")), d, c.index + c[0].length, ue(r.slice(d, c.index + c[0].length).replace(/ /g, "")));
  }
  for (const c of r.matchAll(/(?<![\d.,])(\d+(?:[.,]\d+)*|\.\d+)/g)) {
    const d = c.index;
    if (s.some(([g, m]) => g <= d && d < m)) continue;
    const f = l(d), p = u(r.slice(f, d + c[0].length));
    let h = f;
    for (const g of p) {
      const m = r.indexOf(g.token, h), w = m + g.token.length;
      i(g.value, p.length === 1 || m === d ? f : m, w, ue(g.exact)), h = w;
    }
  }
  for (const c of r.matchAll(new RegExp(`\\b(?:${ft})(?:(?:[- ]|\\s+and\\s+)(?:${ft}))*\\b`, "ig"))) {
    if (!pt(r, c.index, c.index + c[0].length)) continue;
    const d = Xs(c[0]);
    if (d !== null) i(d, c.index, c.index + c[0].length);
    else for (const f of c[0].matchAll(new RegExp(`\\b(?:${Object.keys(Ue).join("|")})[- ](?:${Be.slice(1, 10).join("|")})\\b|\\b(?:${Object.keys(Y).join("|")})\\b`, "ig"))) {
      const p = Y[f[0].toLowerCase()];
      p !== void 0 && i(p, c.index + f.index, c.index + f.index + f[0].length);
    }
  }
  const a = "patients?|participants?|subjects?|cases?|events?|deaths?|women|men|children|infants|neonates|individuals|people|persons|episodes?|recurrences?|relapses?|infections?|complications?|failures?|fractures?|responders?";
  for (const c of r.matchAll(new RegExp(`\\b(?:no|none(?:\\s+of(?:\\s+the)?)?)(?:\\s+[a-z-]+){0,2}?\\s+(?:${a})\\b`, "ig"))) pt(r, c.index, c.index + c[0].length) && i(0, c.index, c.index + c[0].length);
  return n;
}
function Yt(e) {
  const t = [], n = [];
  let s = 0, r = "";
  for (const o of e) {
    const i = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/u.test(o) ? "^" : /[₀₁₂₃₄₅₆₇₈₉₊₋]/u.test(o) ? "_" : "";
    let l = o.normalize("NFKC").replace(/[‐‑‒–—―−﹘﹣－]/g, "-");
    l.includes("\u2044") && (l = o), i && i !== r && (l = i + l);
    for (let u of l) {
      if (/^\p{Nd}$/u.test(u) && !/^[0-9]$/.test(u)) {
        const a = u.codePointAt(0);
        let c = a;
        for (; /^\p{Nd}$/u.test(String.fromCodePoint(c - 1)); ) c--;
        u = String((a - c) % 10);
      }
      for (const a of u.split("")) t.push(a), n.push([s, s + o.length]);
    }
    r = i, s += o.length;
  }
  return { text: t.join("").replace(/(?<=\d)[·∙⋅•](?=\d)/g, "."), offsets: n };
}
function M(e, t) {
  const n = t >= 2 && /[\uDC00-\uDFFF]/.test(e[t - 1]) ? t - 2 : t - 1;
  return n >= 0 ? e.slice(n, t) : "";
}
function F(e, t) {
  const n = e.codePointAt(t);
  return n === void 0 ? "" : String.fromCodePoint(n);
}
function z(e) {
  return /[\p{L}\p{N}\p{M}_]/u.test(e);
}
function pt(e, t, n) {
  return !(t && z(M(e, t))) && !(n < e.length && z(F(e, n)));
}
function en() {
  return [/(?:\d+(?:[.,]\d+)*|\.\d+)\s*\^\s*[+-]?\s*(?:\d+(?:[.,]\d+)*|\.\d+)/g, /(?:\d+(?:[.,]\d+)*|\.\d+)(?:\s*[×xX*·]\s*10\s*\^\s*[+-]?\s*(?:\d+(?:[.,]\d+)*|\.\d+)|[eE][+-]?(?:\d+(?:[.,]\d+)*|\.\d+))/g];
}
function qe(e) {
  const t = Yt(e);
  return en().flatMap((n) => [...t.text.matchAll(n)].map((s) => [t.offsets[s.index][0], t.offsets[s.index + s[0].length - 1][1]]));
}
function ht(e, t) {
  const n = /* @__PURE__ */ new Set(['""', "''", "\u201C\u201D", "\u2018\u2019", "\xAB\xBB", "``"]);
  for (e = e.trim(); e.length > 1 && n.has(e[0] + e[e.length - 1]); ) e = e.slice(1, -1).trim();
  const { text: s, offsets: r } = De(t), o = De(e).text;
  if (!o || !/[\p{L}\p{N}]/u.test(o)) return null;
  const i = _e(t, false), l = qe(t);
  let u = s.indexOf(o);
  for (; u >= 0; ) {
    const a = r[u][0], c = r[u + o.length - 1][1], d = (p) => p !== p.toUpperCase() && p === p.toLowerCase(), f = a >= 2 && /[-‐‑]/.test(t[a - 1]) && d(M(t, a - 1)) && d(F(t, a)) || c + 1 < t.length && /[-‐‑]/.test(t[c]) && d(M(t, c)) && d(F(t, c + 1));
    if (!(a && z(M(t, a)) && z(F(t, a))) && !(c < t.length && z(M(t, c)) && z(F(t, c))) && !f && !i.some((p) => !/^(?:no|none)\b/i.test(t.slice(p.start, p.end)) && (p.start < a && a < p.end || p.start < c && c < p.end)) && !l.some(([p, h]) => p < a && a < h || p < c && c < h)) return [a, c];
    u = s.indexOf(o, u + 1);
  }
  return null;
}
function tn(e) {
  return ue(String(e));
}
function ue(e, t = 0) {
  const [n, s = "0"] = e.toLowerCase().split("e"), r = n.split(".")[1]?.length ?? 0;
  let o = n.replace(/^\+/, "").replace(".", "").replace(/^(-?)0+/, "$1"), i = Number(s) - r + t;
  for (; o.endsWith("0") && o !== "0"; ) o = o.slice(0, -1), i++;
  return o === "" || o === "-" || o === "0" ? "0" : `${o}e${i}`;
}
function Js(e) {
  const t = [...[...e.matchAll(/[\p{L}\p{N}\p{M}_]+/gu)].map((s) => [s.index, s.index + s[0].length]), ..._e(e, false).filter((s) => !/^(?:no|none)\b/i.test(e.slice(s.start, s.end))).map((s) => [s.start, s.end]), ...qe(e)], n = (s) => s !== s.toUpperCase() && s === s.toLowerCase();
  for (const s of e.matchAll(/[-‐‑]/g)) {
    const r = M(e, s.index), o = F(e, s.index + 1);
    n(r) && n(o) && t.push([s.index - r.length, s.index + 1 + o.length]);
  }
  return t;
}
function Ie(e, t, n) {
  const s = (r, o) => {
    let i = 0, l = e.length;
    for (; i < l; ) {
      const u = Math.floor((i + l) / 2);
      (o ? e[u][0] < r : e[u][1] <= r) ? i = u + 1 : l = u;
    }
    return i;
  };
  return [s(t, false), s(n, true)];
}
function Ys(e) {
  const t = Array.isArray(e) ? e : [e];
  if (t.length && t.every((r) => typeof r == "number" && Number.isFinite(r))) return { keys: t.map((r) => tn(r)), any: false };
  if (!t.length || !t.every((r) => typeof r == "string" && r.trim())) return null;
  const n = (r, o) => o > 0 && /[\p{L}\p{N}_^]/u.test(M(r, o)), s = [];
  for (const r of t) {
    const o = _e(r);
    if (qe(r).some(([i, l]) => !n(r, i) && !o.some((u) => u.start <= i && u.end >= l))) return null;
    s.push(...o.filter((i) => /\p{Nd}/u.test(r.slice(i.start, i.end)) && !n(r, i.start)).map((i) => i.key));
  }
  return { keys: s, any: !Array.isArray(e) };
}
function gt(e, t) {
  const n = zn(e);
  return _e(n.text, t).map((s) => ({ ...s, start: n.spans[s.start][0], end: n.spans[s.end - 1][1] }));
}
function er(e, t) {
  const n = Ys(e.value);
  if (e.status !== "extracted" || !n || e.derivation !== "quoted" || !["text", "table"].includes(e.source ?? "") || e.conflicts?.length || e.evidence_verified === false) return [];
  const s = [], r = [], o = /* @__PURE__ */ new Map(), i = [], l = [];
  for (const f of e.evidence ?? []) {
    if (!f.quote) return [];
    const p = ge(f.chunk_id);
    if (!p) return [];
    const h = t.find(($) => ge($.chunkId) === p && ht(f.quote, $.text));
    if (!h) return [];
    const [g, m] = ht(f.quote, h.text), w = o.get(p);
    if (w && w.text !== h.text) return [];
    o.set(p, { text: h.text, start: Math.min(w?.start ?? g, g), end: Math.max(w?.end ?? m, m) }), r.push({ source: p, start: g, end: m, chunk: h }), s.push(f.quote);
  }
  const u = new Set(r.map(({ chunk: f }) => typeof f.offsetStart == "number" && f.parseRevisionId ? f.parseRevisionId : null));
  if (u.size === 1 && !u.has(null)) {
    const f = (h, g) => h.offsetStart + Array.from(h.text.slice(0, g)).length, p = (h) => r.flatMap(({ chunk: g, start: m, end: w }) => gt(g.text.slice(m, w), h).map(($) => ({ ...$, source: "document", start: f(g, m + $.start), end: f(g, m + $.end) })));
    return oe(n, p(true)) || oe(n, p(false)) ? s : [];
  }
  const a = new Map([...o].map(([f, p]) => [f, De(p.text.slice(p.start, p.end))])), { placements: c } = Vs(new Map([...a].map(([f, p]) => [f, p.text]))), d = /* @__PURE__ */ new Map();
  o.forEach((f, p) => {
    const { contextId: h, offset: g } = c.get(p), m = Js(f.text).filter(([w, $]) => f.start <= w && $ <= f.end).map(([w, $]) => {
      const b = Ie(a.get(p).offsets, w - f.start, $ - f.start);
      return [b[0] + g, b[1] + g];
    });
    d.set(h, [...d.get(h) ?? [], ...m]);
  });
  for (const { source: f, start: p, end: h } of r) {
    const g = o.get(f), { contextId: m, offset: w } = c.get(f), $ = a.get(f).offsets, [b, E] = Ie($, p - g.start, h - g.start).map((A) => A + w);
    if (d.get(m).some(([A, C]) => A < b && b < C || A < E && E < C)) return [];
    const S = g.text.slice(p, h), x = (A) => gt(S, A).map((C) => {
      const [R, y] = Ie($, p - g.start + C.start, p - g.start + C.end);
      return { ...C, source: m, start: R + w, end: y + w };
    });
    i.push(...x(true)), l.push(...x(false));
  }
  return s.length && (oe(n, i) || oe(n, l)) ? s : [];
}
function nn(e, t) {
  const n = t === "0" ? t : t.replace(/e(-?\d+)$/, (s, r) => `e${Number(r) + 2}`);
  return e.key === t || e.percent && e.key === n;
}
function oe(e, t) {
  return e.any ? e.keys.every((n) => t.some((s) => nn(s, n))) : tr(e.keys, t);
}
function tr(e, t) {
  const n = [];
  let s = "", r = 0;
  for (const a of t.sort((c, d) => (c.source < d.source ? -1 : c.source > d.source ? 1 : 0) || c.start - d.start || c.end - d.end)) (!n.length || a.source !== s || a.start >= r) && (n.push([]), r = a.end), n[n.length - 1].push(a), s = a.source, r = Math.max(r, a.end);
  const o = n;
  if (e.length > o.length) return false;
  const i = e.map((a) => o.flatMap((c, d) => c.some((f) => nn(f, a)) ? [d] : [])), l = o.map(() => -1), u = e.map(() => -1);
  for (let a = 0; a < e.length; a++) {
    const c = [a], d = /* @__PURE__ */ new Set([a]), f = /* @__PURE__ */ new Map();
    let p;
    for (let g = 0; g < c.length && p === void 0; g++) {
      const m = c[g];
      for (const w of i[m]) {
        if (f.has(w)) continue;
        if (f.set(w, m), l[w] < 0) {
          p = w;
          break;
        }
        const $ = l[w];
        d.has($) || (d.add($), c.push($));
      }
    }
    if (p === void 0) return false;
    let h = p;
    for (; h >= 0; ) {
      const g = f.get(h), m = u[g];
      l[h] = g, u[g] = h, h = m;
    }
  }
  return true;
}
function nr(e, t) {
  const n = Se(e);
  if (!n) return null;
  let s = false, r = false;
  const o = Zt(n), i = n.flatMap((l, u) => {
    const a = H(u ? `
` : "", o[u] ? H(k(o[u]), ": ") : "", k(K(l.cell))), c = l.cell ? er(l.cell, t) : [];
    if (c.length) {
      if (/\p{Nd}/u.test(K(l.cell))) {
        s = true;
        const d = (p) => pe(p).replace(/\s+/g, " ").trim(), f = [...new Set(c.map(d))];
        return f.length === 1 && f[0] === d(K(l.cell)) ? a : H(a, " \u2014 Source wording: ", ...[...new Set(c)].flatMap((p, h) => [h ? " \u201C" : "\u201C", k(p), "\u201D"]));
      }
    } else l.cell?.status === "extracted" && (r = true);
    return a;
  });
  return { text: pe(i), parts: i, sourceWording: s, unverified: r, typed: true };
}
function Re(e, t) {
  return { text: pe(e), parts: e, ...t };
}
const sn = "(unverified)", ii = `${sn}: not confirmed with complete source wording; check the paper before using it.`;
function ai(e) {
  return e === "abstract" ? "Not reported in the abstract" : "Not reported";
}
function Pe(e) {
  return e?.verification === "unverified" || e?.status === "unverified";
}
function me(e) {
  return (e.status === void 0 || e.status === "extracted") && !Pe(e);
}
function ci(e, t = []) {
  const n = or(e, t);
  return n.unverified && n.text ? `${n.text} ${sn}` : n.text;
}
function Te(e, t = 0n) {
  const [n, s = ""] = e.split("."), r = (n + s).replace(/^0+/, "");
  if (!r) return "0";
  const o = r.replace(/0+$/, ""), i = t - BigInt(s.length) + BigInt(r.length - o.length);
  return `${o}e${i}`;
}
function rn(e) {
  const t = [];
  return /[.,]/.test(e) || t.push(e), /^[1-9]\d{0,2}(?:,\d{3})+(?:\.\d+)?$/.test(e) && t.push(e.replace(/,/g, "")), /^[1-9]\d{0,2}(?:\.\d{3})+(?:,\d+)?$/.test(e) && t.push(e.replace(/\./g, "").replace(",", ".")), (e.match(/[.,]/g) ?? []).length === 1 && t.push(e.replace(",", ".")), t.length ? [Array.from(new Set(t))] : e.split(e.includes(",") ? "," : ".").filter(Boolean).flatMap(rn);
}
function sr(e, t, n, s) {
  let r = 0;
  for (let o = t; o < e.length; o++) {
    if (o >= n && r === 0) {
      if (s.lastIndex = o, !s.exec(e)) return o;
      n = s.lastIndex;
    }
    e[o] === "(" ? r++ : e[o] === ")" && r && r--;
  }
  return e.length;
}
function mt(e) {
  const t = e.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, (u) => `^${u.normalize("NFKC")}`).replace(/[₀₁₂₃₄₅₆₇₈₉₊₋]+/g, (u) => `_${u.normalize("NFKC")}`).normalize("NFKC").replace(/(?<=\d)[·∙⋅•](?=\d)/g, ".").replace(/[‐‑‒–—―−﹘﹣－]/g, "-"), n = String.raw`(?:\d+(?:[.,]\d+)*|\.\d+)`, s = String.raw`(?:\([^)]*\)?|(?:[+-]\s*)*(?:${n}(?:\s*[/⁄]\s*${n})?|[A-Za-z]+|∞)?)`, r = String.raw`${s}(?:\s*\^\s*${s})*`, o = new RegExp(String.raw`\s*\^\s*${r}`, "y"), i = new RegExp(String.raw`(?<![\p{L}\p{N}\p{M}_.^])(?<![\p{L}]-)(?<![\^_]-)([+-]\s*)?(${n})(?:(\s*[×xX*·]\s*10\s*\^\s*|[eE])(${r})|(\s*\^\s*)(${r}))?`, "gu");
  let l = 0;
  return Array.from(t.matchAll(i)).flatMap((u) => {
    const a = u.index ?? 0;
    if (a < l) return [];
    const c = u[1]?.startsWith("-") ? -1 : u[1] ? 1 : 0;
    if (u[0].includes("(")) return l = sr(t, a, a + u[0].length, o), [{ readings: [], sign: c }];
    const d = rn(u[2]);
    if (/^[eE]$/.test(u[3]) && /^[A-Za-z]+$/.test(u[4]) && !/^(?:Infinity|NaN|inf)$/i.test(u[4])) return d.map((f) => ({ readings: f.map((p) => Te(p)), sign: c }));
    if (u[5] || u[3] && (!/^[+-]?\s*\d{1,3}$/.test(u[4]) || /^[eE]$/.test(u[3]) && /\s/.test(u[4]))) return [{ readings: [], sign: c }];
    if (u[3]) {
      const f = BigInt(u[4].replace(/\s/g, ""));
      return [{ readings: d.flat().map((p) => Te(p, f)), sign: c }];
    }
    return d.map((f) => ({ readings: f.map((p) => Te(p)), sign: c }));
  });
}
function rr(e, t) {
  const n = t.findIndex((s) => (s.sign === 0 || s.sign === e.sign || e.sign === 0 && s.sign > 0) && e.readings.some((r) => s.readings.includes(r)));
  return n < 0 ? false : (t.splice(n, 1), true);
}
function or(e, t) {
  const n = nr(e, t);
  if (n) return n;
  const s = e.value.trim(), r = (d) => pe(d).replace(/\s+/g, " ").trim(), o = mt(r(s));
  if (je(e) || e.status === "not_reported" || !o.length || Pe(e)) return Re(je(e) ? H(s) : k(s), { sourceWording: false, unverified: Pe(e) });
  const i = r(e.quote ?? ""), l = new Set((e.sourceChunks ?? []).map(ge)), u = !!i && t.some((d) => l.has(ge(d.chunkId)) && r(d.text).includes(i)), a = mt(i), c = /-\s+(?=\d|\.\d)/.test(i.replace(/\^\s*-\s+(?=\d)/g, "^-"));
  return u && !c && o.every((d) => rr(d, a)) ? Re(r(s) === i ? k(s) : H(k(s), " \u2014 Source wording: \u201C", k((e.quote ?? "").replace(/\s+/g, " ").trim()), "\u201D"), { sourceWording: true, unverified: false }) : Re(k(s), { sourceWording: false, unverified: true });
}
function je(e) {
  return e?.manual === true;
}
function di(e) {
  const t = je(e) ? e.reviewerEdit?.aiCell : void 0;
  return Array.from(/* @__PURE__ */ new Set([...e.sourceChunks ?? [], ...lt(e), ...t?.sourceChunks ?? [], ...t ? lt(t) : []]));
}
const wt = 80;
function ir(e, t) {
  const n = e.papers.find((s) => s.id === t)?.title?.trim();
  return n ? n.length > wt ? `\u201C${n.slice(0, wt - 1).trimEnd()}\u2026\u201D` : `\u201C${n}\u201D` : "this report";
}
function on(e) {
  const t = e.apiProjection?.level;
  return t === "arm" || t === "outcome";
}
function ar(e) {
  const t = e.manual === true ? void 0 : e.apiProjection;
  return ze(t) && on(e) && t.entries.some((n) => n.cell?.status === "extracted");
}
function cr(e) {
  return ze(e.apiProjection) && e.apiProjection.entries.every((t) => ["extracted", "not_reported", "error"].includes(t.cell?.status ?? ""));
}
function dr(e, t) {
  return t.filter((n) => {
    const s = Object.values(e.extractions[n]?.cells ?? {}), r = s.some(ar);
    return s.some((o) => o.status === "error" && !(r && on(o) && cr(o)));
  });
}
function Ge(e, t) {
  const n = new Set(e.extractedColumnIds ?? Object.keys(e.cells));
  return t.filter((s) => !n.has(s.id) || !e.cells[s.id]).map((s) => s.id);
}
function ui(e, t) {
  const n = /* @__PURE__ */ new Set();
  return { paperIds: t.filter((r) => {
    const o = e.extractions[r];
    if (!o || an(e, r) !== null) return false;
    const i = Ge(o, e.extractionColumns);
    return i.forEach((l) => n.add(l)), i.length > 0;
  }), fieldIds: e.extractionColumns.map((r) => r.id).filter((r) => n.has(r)) };
}
function ur(e, t) {
  const n = e.stepProgress.data_extraction?.aiRecheckPaperIds, s = new Set(dr(e, t));
  return t.filter((r) => !e.extractions[r] || Ge(e.extractions[r], e.extractionColumns).length > 0 || s.has(r) || n === null || !!n?.includes(r));
}
function li(e, t) {
  const n = { unread: [], unanswered: { paperIds: [], fieldIds: [] }, recheck: [] }, s = e.stepProgress.data_extraction?.aiRecheckPaperIds, r = /* @__PURE__ */ new Set();
  for (const o of ur(e, t)) {
    const i = e.extractions[o], l = i ? Ge(i, e.extractionColumns) : [];
    i ? l.length > 0 ? (n.unanswered.paperIds.push(o), l.forEach((u) => r.add(u))) : (s === null || s?.includes(o)) && n.recheck.push(o) : an(e, o) === null && n.unread.push(o);
  }
  return n.unanswered.fieldIds = e.extractionColumns.map((o) => o.id).filter((o) => r.has(o)), n;
}
function an(e, t) {
  const n = e.stepPaperStatuses.data_extraction?.[t], s = e.extractionFailures[t] ?? "";
  return n ? n.status === "failed" ? n.reason || s : null : s || null;
}
function U(e, t) {
  return [...new Set(Object.values(e.graph.report_links).filter((n) => n.status === "confirmed" && n.report_id === t && e.graph.studies[n.study_id]?.status === "confirmed").map((n) => n.study_id))];
}
function lr(e) {
  return Object.entries(e.graph.results).flatMap(([t, n]) => {
    if (n.status !== "confirmed") return [];
    const s = e.reports.find((a) => a.id === n.report_id && a.included), r = e.estimates.find((a) => a.paperId === n.report_id && a.estimateId === n.estimate_id && a.sourceVersion === n.source_version && a.current && a.rowSha256);
    if (!s || !r || !s.sources.some((a) => a.current && a.id === n.source_version)) return [];
    const o = n.cohort_ids.map((a) => e.graph.cohorts[a]), i = [...n.intervention_arm_ids, ...n.comparator_arm_ids].map((a) => e.graph.arms[a]);
    if (!o.length || o.some((a) => !a || a.status !== "confirmed") || i.some((a) => !a || a.status !== "confirmed")) return [];
    const l = [.../* @__PURE__ */ new Set([...o.flatMap((a) => a.study_ids), ...i.map((a) => a.study_id)])], u = U(e, n.report_id);
    return !l.length || l.some((a) => !u.includes(a)) ? [] : [{ id: t, result: n, estimate: r, studyIds: l }];
  });
}
function fi(e, t) {
  return t.kind === "result" ? lr(e).some((n) => n.id === t.resultId && n.estimate.rowSha256 === t.rowSha256) : e.reports.some((n) => n.id === t.reportId && n.included && n.sources.some((s) => s.current && s.id === t.sourceVersion && s.contentMode === t.contentMode)) && U(e, t.reportId).includes(t.studyId);
}
const ke = (e) => JSON.stringify([e.studyId, e.reportId, e.sourceVersion, e.contentMode]);
function pi(e, t) {
  return fr(e, [t]);
}
function fr(e, t) {
  const n = structuredClone(e), s = /* @__PURE__ */ new Map();
  for (const r of n) r.kind === "passages" && !s.has(ke(r)) && s.set(ke(r), r);
  for (const r of t) {
    const o = ke(r);
    let i = s.get(o);
    i || (i = { ...structuredClone(r), chunks: [] }, s.set(o, i), n.push(i));
    const l = new Map(i.chunks.map((u) => [u.chunkId, u]));
    for (const u of r.chunks) {
      const a = l.get(u.chunkId);
      if (a && a.expectedContentSha256 !== u.expectedContentSha256) throw new Error("This passage changed while it was selected. Reload studies and sources before continuing.");
      if (!a) {
        const c = { ...u };
        i.chunks.push(c), l.set(u.chunkId, c);
      }
    }
  }
  return n;
}
function pr(e) {
  const t = { reports: [], uncitable: [] };
  for (const n of e.reports) {
    if (!n.included || n.retainedOnly || U(e, n.id).length) continue;
    const s = n.sources.find((r) => r.current);
    s ? t.reports.push({ report: n, source: s }) : t.uncitable.push(n);
  }
  return t;
}
function ee(e, t) {
  const n = new Set(Object.values(e.graph.report_links).filter((s) => s.report_id === t && s.status === "rejected").map((s) => s.study_id));
  return Object.entries(e.graph.studies).filter(([s, r]) => r.status === "confirmed" && !n.has(s)).map(([s]) => s);
}
const we = "later";
function cn(e) {
  const t = [[e.firstAuthor, e.year].filter(Boolean).join(" "), e.doi].filter(Boolean);
  return `Same study as ${[e.title, ...t].join(" \xB7 ")}`;
}
function hi(e) {
  return new Map(e.map(({ report: t }) => [t.id, { title: t.title, label: cn(t) }]));
}
function gi(e, t, n) {
  return [{ value: "own", label: "Its own study" }, ...t.filter((s) => s.report.id !== n).map((s) => ({ value: `report:${s.report.id}`, label: cn(s.report) })), ...ee(e, n).map((s) => ({ value: `study:${s}`, label: `Same study as ${e.graph.studies[s].label} (already confirmed)` })), { value: we, label: "Decide later (not graded yet)" }];
}
function hr(e, t, n, s) {
  return s === "own" || s === we ? true : s.startsWith("report:") ? s.slice(7) !== n && t.has(s.slice(7)) : s.startsWith("study:") && ee(e, n).includes(s.slice(6));
}
function mi(e, t, n) {
  const s = wr(e, t), r = new Set(t.map(({ report: o }) => o.id));
  return Object.fromEntries(t.map(({ report: o }) => {
    const i = n[o.id] ?? s[o.id] ?? "own";
    return [o.id, hr(e, r, o.id, i) ? i : "own"];
  }));
}
function wi(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of t) {
    if (s.collection !== "report_links") continue;
    const r = { ...e.graph.report_links[s.id], ...s.changes };
    r.report_id && r.study_id && n.set(r.report_id, r.study_id);
  }
  return n;
}
function gr(e, t, n) {
  const s = t.map((i) => i.report.id), r = ee(e, n), o = (e.sameStudy ?? []).filter((i) => i.reportIds.includes(n)).sort((i, l) => Number(l.conclusive) - Number(i.conclusive));
  for (const i of o) {
    const l = i.reportIds.find((d) => d !== n), u = U(e, l), a = { explanation: i.explanation, conclusive: i.conclusive };
    if (u.length === 1 && r.includes(u[0])) return { value: `study:${u[0]}`, label: e.graph.studies[u[0]].label, ...a };
    const c = s.indexOf(l);
    if (c !== -1 && c < s.indexOf(n)) return { value: `report:${l}`, label: t[c].report.title, ...a };
  }
  return null;
}
const mr = (e) => e?.conclusive ? e.value : void 0;
function wr(e, t) {
  const n = {}, s = /* @__PURE__ */ new Map();
  for (const { report: r } of t) {
    const o = Object.entries(e.graph.report_links).filter(([, a]) => a.report_id === r.id && a.status === "proposed").sort(([a], [c]) => a.localeCompare(c)).map(([, a]) => a.study_id), i = ee(e, r.id), l = o.find((a) => i.includes(a)), u = o.find((a) => s.has(a));
    if (n[r.id] = l ? `study:${l}` : u ? `report:${s.get(u)}` : mr(gr(e, t, r.id)) ?? "own", !l) for (const a of o) s.has(a) || s.set(a, r.id);
  }
  return n;
}
const yr = (e) => e.trim().slice(0, 300).trim();
function yi(e, t, n) {
  const s = (f) => n[f] || "own", r = (f) => t.find((p) => p.report.id === f)?.report.title ?? f, o = t.filter((f) => s(f.report.id) !== we), i = o.map((f) => f.report.id), l = new Map(i.map((f) => [f, f])), u = (f) => {
    let p = f;
    for (; l.get(p) !== p; ) p = l.get(p);
    return p;
  };
  for (const f of i) {
    const p = s(f);
    if (p === "own" || p.startsWith("study:")) continue;
    const h = p.startsWith("report:") ? p.slice(7) : "";
    if (h !== f && t.some((b) => b.report.id === h) && s(h) === we) throw new Error(`\u201C${r(h)}\u201D is set to decide later. Choose its study before marking another report as the same study.`);
    if (!l.has(h) || h === f) throw new Error("A chosen report changed. Choose its study again.");
    const [g, m] = [u(f), u(h)];
    if (g === m) continue;
    const [w, $] = i.indexOf(g) < i.indexOf(m) ? [g, m] : [m, g];
    l.set($, w);
  }
  const a = /* @__PURE__ */ new Map();
  for (const f of o) {
    const p = u(f.report.id);
    a.set(p, [...a.get(p) ?? [], f]);
  }
  const c = [];
  let d = 0;
  for (const [f, p] of [...a.values()].entries()) {
    const h = p.map((S) => s(S.report.id)).find((S) => S.startsWith("study:"))?.slice(6), g = h ? e.graph.studies[h] : void 0;
    if (h && g?.status !== "confirmed") throw new Error("The chosen study is no longer confirmed. Reload studies and sources.");
    const m = g ? g.label : yr(p[0].report.title), w = h && p.find((S) => !ee(e, S.report.id).includes(h));
    if (w) throw new Error(`\u201C${w.report.title}\u201D was earlier marked as not part of \u201C${m}\u201D. Choose another study for it.`);
    const $ = h ?? `new:grade-roster-study-${f + 1}`, b = h ? "Confirmed in Evidence grading: this report describes an already confirmed study." : p.length > 1 ? "Confirmed in Evidence grading: these included reports describe one study." : "Confirmed in Evidence grading: no other included report describes this study.", E = [];
    for (const { report: S, source: x } of p) {
      const A = `new:grade-roster-evidence-${++d}`;
      E.push(A), c.push({ collection: "evidence", id: A, changes: { report_id: S.id, source_version: x.id, content_mode: x.contentMode, location: x.contentMode === "abstract" ? "Title and abstract" : "Full text", assertion: `Reviewer confirmed this report describes the study \u201C${m.replace(/\.+$/, "")}\u201D.` } });
      const C = Object.entries(e.graph.report_links).find(([, R]) => R.report_id === S.id && R.study_id === h && R.status === "proposed");
      c.push(C ? { collection: "report_links", id: C[0], changes: { status: "confirmed", reason: b, evidence_ids: [A] } } : { collection: "report_links", id: `new:grade-roster-link-${d}`, changes: { report_id: S.id, study_id: $, status: "confirmed", reason: b, evidence_ids: [A] } });
    }
    h || c.push({ collection: "studies", id: $, changes: { label: m, registrations: [], status: "confirmed", reason: b, evidence_ids: E } });
  }
  return { edits: c, reports: o.length, studies: a.size };
}
const dn = [/\b[a-z]+_[a-z0-9_]+\b/, /\b(?:paper|estimate|citation|result|chunk|evidence|cohort|study|arm|link|relation|source)[-_:]?[0-9a-f]{6,}/i, /\b[0-9a-f]{16,}\b/i, /\bnew:/, /\bdata:/i, /\(need\b/i, /[{}<>]|Traceback|Exception|status code|\bnull\b|\bundefined\b|\bNaN\b/], $r = 220, br = 400, un = (e) => dn.some((t) => t.test(e));
function $i(e) {
  return !!e && e.length <= $r && !un(e);
}
const Sr = [...dn.slice(0, 3), /[{}]|Traceback|Exception|\bundefined\b|\bNaN\b/];
function _r(e) {
  const n = e.split(/;\s+/).filter((s) => !Sr.some((r) => r.test(s))).join("; ");
  return !n || /[.!?]$/.test(n) ? n : `${n}.`;
}
function bi(e) {
  return (e ?? "").split(`
`).map((t) => t.trim() ? t.split(/(?<=[.!?])\s+/).map(_r).filter(Boolean).join(" ") || null : "").filter((t) => t !== null).join(`
`).trim();
}
const vr = /\b[a-z]+[A-Z][A-Za-z0-9]*\b/, xr = /\s*Reference: [a-f0-9]{32}$/;
function ye(e, t) {
  const n = (e ?? "").replace(xr, "").replace(/\s+/g, " ").trim();
  return n && n.length <= br && !un(n) && !vr.test(n) ? n : t;
}
function Si(e, t) {
  return ye(Bn(e, t), t);
}
const ve = "Assess selected evidence", Ar = "Confirm studies and assess", Er = "This review did not perform a meta-analysis; results are summarized narratively.", Cr = "The meta-analysis found fewer than two poolable results, so no pooled estimate was produced; results are summarized narratively.";
function ln(e) {
  return e.skippedSteps.includes("meta_analysis") ? Er : e.metaAnalysis?.status === "no_poolable_studies" ? Cr : "";
}
function le(e, t) {
  const n = e.filter((s) => t.includes(s.type)).map((s) => (String(s.value ?? "").trim() || String(s.name ?? "").trim()).replace(/\.+$/, "")).filter(Boolean);
  return [...new Set(n)].join("; ");
}
function fn(e) {
  const t = le(e, ["intervention", "method"]), n = le(e, ["comparator"]);
  return { outcome: le(e, ["outcome", "metric"]), comparison: n ? t ? `${t} vs ${n}` : n : "", timepoint: "", population: "", instrument: "" };
}
const Ir = [["Population", "population"], ["Subject", "subject"], ["Intervention", "intervention"], ["Method", "method"], ["Comparator", "comparator"], ["Outcome", "outcome"], ["Metric", "metric"]];
function _i(e) {
  const t = Ir.map(([n, s]) => {
    const r = le(e, [s]);
    return r ? `${n}: ${r}.` : "";
  }).filter(Boolean).join(" ");
  return t ? { text: t, evidence: [] } : void 0;
}
function Rr(e, t) {
  return e ? e.contentSource === "abstract" != (t === "abstract") ? [] : [...new Set(Object.values(e.cells).filter(me).flatMap((n) => n.sourceChunks ?? []))] : [];
}
function pn(e, t) {
  for (const n of e.sources) {
    if (!n.current) continue;
    const s = Rr(t[e.id], n.contentMode);
    if (s.length) return { source: n, cited: s };
  }
  return null;
}
const hn = (e) => e.reports.filter((t) => t.included && !t.retainedOnly);
class Tr {
  reads = /* @__PURE__ */ new Map();
  unreadable = /* @__PURE__ */ new Set();
  get(t) {
    return this.reads.get(t);
  }
  set(t, n) {
    this.reads.set(t, n), n.then((s) => {
      s === "unreadable" && this.reads.get(t) === n && this.unreadable.add(t);
    });
  }
  forgetUnreadable() {
    for (const t of this.unreadable) this.reads.delete(t);
    this.unreadable.clear();
  }
}
function kr(e) {
  let t = 0;
  const n = [];
  return (s) => new Promise((r, o) => {
    const i = () => {
      t++, Promise.resolve().then(s).then(r, o).finally(() => {
        t--, n.shift()?.();
      });
    };
    t < e ? i() : n.push(i);
  });
}
async function vi(e, t, n, { cache: s = new Tr(), onProgress: r, batchSize: o = 20, concurrency: i = 2 } = {}) {
  const l = hn(e), u = l.map((h) => {
    const g = pn(h, t);
    if (!g) return null;
    const m = { reportId: h.id, sourceVersion: g.source.id, contentMode: g.source.contentMode };
    return m.contentMode !== "abstract" && (m.chunkIds = [...g.cited].sort()), { key: JSON.stringify([m.reportId, m.sourceVersion, m.contentMode, m.chunkIds ?? []]), request: m, cited: g.cited };
  }), a = u.filter((h) => !!h && !s.get(h.key)), c = kr(i);
  for (let h = 0; h < a.length; h += o) {
    const g = a.slice(h, h + o), m = c(() => n(g.map((w) => w.request)));
    g.forEach((w, $) => s.set(w.key, m.then((b) => {
      const E = b[$];
      if ("error" in E) return "unreadable";
      const S = w.request.contentMode === "abstract" ? E.chunks : E.chunks.filter((x) => w.cited.includes(x.chunkId));
      return S.length ? { chunks: S.map((x) => ({ chunkId: x.chunkId, expectedContentSha256: x.contentSha256 })) } : "uncited";
    }, () => "unreadable")));
  }
  let d = 0;
  r?.(d, l.length);
  const f = await Promise.all(u.map((h) => (h ? s.get(h.key) : Promise.resolve("uncited")).then((g) => (r?.(++d, l.length), g)))), p = { passages: [], uncited: [], unreadable: [] };
  return f.forEach((h, g) => {
    const m = l[g];
    h === "uncited" ? p.uncited.push(m.title) : h === "unreadable" ? p.unreadable.push(m.title) : p.passages.push({ reportId: m.id, title: m.title, sourceVersion: u[g].request.sourceVersion, contentMode: u[g].request.contentMode, chunks: h.chunks.map((w) => ({ ...w })) });
  }), p;
}
function xi(e, t) {
  const n = t.map((s) => e?.cells[s]);
  return n.some((s) => !!s?.value.trim() && s.status !== "not_reported" && (me(s) || !!s.sourceChunks?.length)) ? "reports" : t.length && n.every((s) => !!s && (s.status === "not_reported" || !s.value.trim() && me(s))) ? "not_reported" : "unrecorded";
}
function Ai(e, t, n) {
  const s = { units: [], unbound: [] };
  for (const r of t) {
    const o = e.reports.some((u) => u.id === r.reportId && u.included && u.sources.some((a) => a.current && a.id === r.sourceVersion && a.contentMode === r.contentMode)), i = U(e, r.reportId), l = i[0] ?? n.get(r.reportId);
    o ? i.length > 1 ? s.unbound.push({ title: r.title, reason: "it reports several confirmed studies. Choose which one its passages support under Add source passages" }) : l ? s.units.push({ title: r.title, planned: !i.length, unit: { kind: "passages", studyId: l, reportId: r.reportId, sourceVersion: r.sourceVersion, contentMode: r.contentMode, chunks: r.chunks.map((u) => ({ ...u })) } }) : s.unbound.push({ title: r.title, reason: "its study is not confirmed yet" }) : s.unbound.push({ title: r.title, reason: "its source changed. Select Reload studies and sources" });
  }
  return s;
}
const gn = { rob2: { name: "Cochrane RoB 2", design: "randomized", label: "a randomized trial", domain: "randomization_process" }, robins_i: { name: "ROBINS-I", design: "nonrandomized", label: "a non-randomized study", domain: "confounding" }, nos_adapted: { name: "Newcastle\u2013Ottawa (adapted)", design: "nonrandomized", label: "a non-randomized study", domain: "selection" }, jbi_cross_sectional: { name: "JBI analytical cross-sectional", design: "nonrandomized", label: "a non-randomized study", domain: "selection_and_allocation" }, quadas_2: { name: "QUADAS-2", design: "diagnostic", label: "a diagnostic accuracy study", domain: "patient_selection_bias" } }, yt = { title_abstract: "title and abstract", full_text: "full text" }, Nr = { rct: { design: "randomized", label: "a randomized trial" }, nrsi: { design: "nonrandomized", label: "a non-randomized study of an intervention" }, observational: { design: "nonrandomized", label: "a cohort or case-control study" }, cross_sectional: { design: "nonrandomized", label: "an analytical cross-sectional study" }, diagnostic: { design: "diagnostic", label: "a diagnostic accuracy study" } }, Or = "other", mn = "a design no standard risk-of-bias tool fits", Lr = `Recorded as ${mn}, which establishes neither a randomized trial nor a non-randomized study of an intervention`, Mr = "quadas_2", Dr = { randomized: "randomized trials", nonrandomized: "non-randomized studies", diagnostic: "diagnostic accuracy studies" }, Pr = /design|study type/i, jr = /non-?randomi[sz]|not randomi[sz]|quasi|pseudo|observational|cohort|case[- ]control|cross[- ]sectional|before[- ]and[- ]after|before[- ]after|pre-?test|post-?test|pre-post|time series|retrospective|historical control/i, Fr = /randomi[sz](ed|ation)|randomly (allocated|assigned)|\bRCTs?\b/i, zr = /\b(non|not|quasi|pseudo)[- ]?randomi[sz]\w*/gi;
function wn(e) {
  const t = Fr.test(e.replace(zr, "")), n = jr.test(e);
  return t === n ? null : t ? "randomized" : "nonrandomized";
}
function Br(e) {
  if (!e.screened) return null;
  const t = (e.criteria ?? []).filter((s) => s.type === "study_design").map((s) => {
    const r = (s.value || s.name || "").trim();
    return { design: r ? wn(r) : null, text: r };
  }), n = new Set(t.map((s) => s.design));
  return !t.length || n.size !== 1 || n.has(null) ? null : { design: t[0].design, text: t.map((s) => s.text).join("; ") };
}
function Ur(e, t) {
  const n = t.extractions[e]?.cells ?? {};
  for (const s of t.extractionColumns) {
    if (!Pr.test(s.name)) continue;
    const r = n[s.id], o = r?.value.trim();
    if (!r || !o || !me(r)) continue;
    const i = wn(o);
    if (i) return { design: i, column: s.name, value: o, chunks: r.sourceChunks ?? [] };
  }
  return null;
}
const Ne = (e, t = 160) => e.length > t ? `${e.slice(0, t - 1).trimEnd()}\u2026` : e, qr = "Its 2x2 table in the selected test accuracy synthesis";
function Gr(e, t, n) {
  const s = Wr(e, t);
  return n ? s?.design === "diagnostic" ? s : { ...s ?? {}, reportId: e.reportId, title: e.title?.trim() || e.reportId, design: "diagnostic", source: "synthesis", recorded: s?.source, ref: { report_id: e.reportId, source_version: e.sourceVersion, content_mode: e.contentMode, location: qr, assertion: s ? "Pooled as a 2x2 table of the index test against the reference standard, so a diagnostic accuracy study in this synthesis whatever design its records name" : "Pooled as a 2x2 table of the index test against the reference standard, so a diagnostic accuracy study" } } : s && s.design !== "undetermined" ? s : Vr(e, t, s);
}
function Wr(e, t) {
  const { rob: n } = t, s = { report_id: e.reportId, source_version: e.sourceVersion, content_mode: e.contentMode }, r = e.title?.trim() || e.reportId, o = n.robFrameworkAssignments[e.reportId], i = o === On.id, l = i || Ln(n.robFramework) ? void 0 : n.robFramework.id, u = i ? void 0 : o ?? l, a = u ? gn[u] : void 0;
  if (a) {
    const p = n.robAssessments[e.reportId], h = p && (p.frameworkId ?? n.robFramework.id) === u ? p.domains[a.domain]?.supportingChunks ?? [] : [];
    return { reportId: e.reportId, title: r, design: a.design, source: "tool", tool: `${a.name}, the tool for ${Dr[a.design]}`, ref: { ...s, location: h.length ? `Passages supporting its ${a.name} ${a.domain.replace(/_/g, " ")} judgment: ${h.join(", ")}` : o ? "Its risk-of-bias tool assignment" : "The review's risk-of-bias tool", assertion: `Assessed as ${a.label} with ${a.name}` } };
  }
  const c = n.robStudyDesigns?.[e.reportId], d = c ? yt[c.source] ?? yt.title_abstract : void 0, f = c && c.design !== Or ? Nr[c.design] : void 0;
  return f ? { reportId: e.reportId, title: r, design: f.design, source: "classified", classified: f.label, classifiedFrom: d, ref: { ...s, location: `Its study design, classified from its ${d}`, assertion: f.design === "randomized" ? "Classified as a randomized trial" : `Classified as ${f.label}, so not a randomized trial` } } : c || i ? { reportId: e.reportId, title: r, design: "undetermined", source: "no_tool", classified: mn, classifiedFrom: d, ref: { ...s, location: c ? `Its study design, classified from its ${d}` : "Its risk-of-bias tool assignment", assertion: Lr } } : null;
}
function Vr(e, t, n) {
  const s = { report_id: e.reportId, source_version: e.sourceVersion, content_mode: e.contentMode }, r = e.title?.trim() || e.reportId, o = Ur(e.reportId, t);
  if (o) return { reportId: e.reportId, title: r, design: o.design, source: "extraction", ref: { ...s, location: Ne(`Its extracted ${o.column}${o.chunks.length ? `, from passages ${o.chunks.join(", ")}` : ""}`), assertion: Ne(`Study design: ${o.value}`) } };
  const i = Br(t);
  return i ? { reportId: e.reportId, title: r, design: i.design, source: "criteria", ref: { ...s, location: "The review's study design eligibility criterion", assertion: Ne(`Included under the criterion: ${i.text}`) } } : n || { reportId: e.reportId, title: r, design: "undetermined", source: "unrecorded", ref: { ...s, location: "Its study design record", assertion: "Its design is not recorded, so randomization is not established" } };
}
const _ = (e, t, n) => e === 1 ? `1 ${t}` : `${e} ${n}`;
function Hr(e) {
  const t = [], n = /* @__PURE__ */ new Map();
  for (const d of e) d.source === "tool" && n.set(d.tool, (n.get(d.tool) ?? 0) + 1);
  for (const [d, f] of n) t.push(`${_(f, "report was", "reports were")} assessed for risk of bias with ${d}`);
  const s = e.filter((d) => d.source === "no_tool").length;
  s && t.push(`${_(s, "report has a design", "reports have designs")} no standard risk-of-bias tool fits, which establishes neither a randomized trial nor a non-randomized study`);
  const r = /* @__PURE__ */ new Map();
  for (const d of e) if (d.source === "classified") {
    const f = `${d.classifiedFrom}|${d.classified}`, p = r.get(f) ?? { from: d.classifiedFrom, label: d.classified, n: 0 };
    p.n += 1, r.set(f, p);
  }
  for (const { from: d, label: f, n: p } of r.values()) t.push(`${_(p, "report was", "reports were")} classified from ${p === 1 ? "its" : "their"} ${d} as ${f}`);
  const o = (d) => `${d === 1 ? "contributes a 2x2 table" : "contribute 2x2 tables"} of the index test against the reference standard to this test accuracy synthesis`, i = e.filter((d) => d.source === "synthesis" && !d.recorded).length;
  i && t.push(`${_(i, "report does", "reports do")} not record its design but ${o(i)}`);
  const l = /* @__PURE__ */ new Map();
  for (const d of e) if (d.source === "synthesis" && d.recorded) {
    const f = `${d.recorded}|${d.classifiedFrom}|${d.tool ?? d.classified}`;
    l.set(f, [...l.get(f) ?? [], d]);
  }
  for (const d of l.values()) {
    const [f] = d, p = d.length, h = f.recorded === "tool" ? `assessed for risk of bias with ${f.tool}` : f.recorded === "classified" ? `classified from ${p === 1 ? "its" : "their"} ${f.classifiedFrom} as ${f.classified}` : "recorded with a design no standard risk-of-bias tool fits";
    t.push(`${_(p, "report", "reports")} ${o(p)}, although ${p === 1 ? "it was" : "they were"} ${h}`);
  }
  const u = e.filter((d) => d.source === "extraction");
  u.length && t.push(`${_(u.length, "report records", "reports record")} its design as ${u[0].design === "randomized" ? "randomized" : "not randomized"} in data extraction`);
  const a = e.filter((d) => d.source === "criteria");
  a.length && t.push(`${_(a.length, "report was", "reports were")} included under the review's study design criterion, which admits only ${a[0].design === "randomized" ? "randomized trials" : "non-randomized studies"}`);
  const c = e.filter((d) => d.source === "unrecorded").length;
  return c && t.push(`${_(c, "report does", "reports do")} not record its design, so randomization is not established`), t;
}
const xe = (e) => e.length > 1 ? `${e.slice(0, -1).join(", ")} and ${e[e.length - 1]}` : e[0], Kr = "run Risk of bias, which classifies it from the title and abstract (or the full text when those do not show it), assign each report its risk-of-bias tool (Cochrane RoB 2 for a randomized trial, ROBINS-I for a non-randomized study), or extract a study design column. Or set the starting approach under Assessment context.";
function V(e, t) {
  const n = xe(Hr(e));
  return { text: t === "test_accuracy" ? `Every study graded here is a diagnostic test accuracy study: ${n}. GRADE starts test accuracy evidence from cross-sectional or cohort studies of patients with diagnostic uncertainty at high certainty; a case-control design is rated down through risk of bias instead of starting low.` : t === "randomized_high" ? `Every study graded here is a randomized trial: ${n}. GRADE starts evidence from randomized trials at high certainty.` : t === "nonrandomized_low" ? `Every study graded here is a non-randomized study: ${n}. GRADE starts evidence from non-randomized studies at low certainty.` : `The study design of ${_(e.length, "report", "reports")} graded here is not established: ${n}. GRADE starts randomized trials at high certainty and non-randomized studies at low certainty and has no starting point for a design that is neither, so no starting certainty was set. To set it, record each report's design: ${Kr}`, evidence: e.map((r) => r.ref) };
}
function Ei(e) {
  return { startingApproach: "nonrandomized_low", methodBasis: { text: `The reviewer starts the ${_(e.evidence.length, "report", "reports")} graded here at low certainty, as non-randomized studies: no record establishes ${e.evidence.length === 1 ? "its design" : "their designs"} as a randomized trial, and GRADE starts every design other than a randomized trial at low certainty.`, evidence: e.evidence } };
}
const Xr = "randomized trials", Qr = "sensitivity", Zr = "specificity", Jr = "non-randomized studies", Yr = "design not established", We = (e) => {
  const t = e.slice(0, 3).map((n) => `\u201C${n.title}\u201D`);
  return e.length > 3 && t.push(`${e.length - 3} more`), xe(t);
}, $t = (e, t) => e.length ? ` The design of ${We(e)} is not established: ${t}.` : "";
function eo(e, t) {
  const n = e.flatMap((o) => {
    const i = t.robAssessments[o.reportId], l = i && (i.frameworkId ?? t.robFramework.id);
    if (!l || l === Mr) return [];
    const u = gn[l]?.name ?? (l === t.robFramework.id ? t.robFramework.name : l);
    return [{ item: o, tool: u }];
  });
  if (!n.length) return;
  const s = n.length === 1, r = xe([...new Set(n.map(({ tool: o }) => o))]);
  return `${We(n.map(({ item: o }) => o))} ${s ? "was" : "were"} assessed for risk of bias with ${r}, not QUADAS-2, the tool for diagnostic accuracy studies. This synthesis pooled ${s ? "its 2x2 table" : "their 2x2 tables"}, so ${s ? "it is" : "they are"} graded as test accuracy evidence all the same. To judge ${s ? "its" : "their"} risk of bias with QUADAS-2, assign QUADAS-2 to ${s ? "it" : "them"} under Risk of bias, assess ${s ? "it" : "them"} again, then update evidence grading.`;
}
function Ci(e, t, { canSplit: n, testAccuracy: s = false }) {
  const r = [...new Map(e.map((d) => [d.reportId, d])).values()].map((d) => Gr(d, t, s));
  if (!r.length) return null;
  const o = r.filter((d) => d.design === "diagnostic");
  if (o.length === r.length) {
    const d = s ? eo(o, t.rob) : void 0, f = { startingApproach: "randomized_high", methodBasis: V(o, "test_accuracy"), testAccuracy: true, ...d ? { robNote: d } : {} };
    return n ? { kind: "split", groups: [Qr, Zr].map((p) => ({ label: p, reportIds: o.map((h) => h.reportId), ...f })) } : { kind: "derived", ...f };
  }
  const i = r.filter((d) => d.design === "undetermined");
  if (o.length) {
    const d = `${_(o.length, "report is a diagnostic accuracy study", "reports are diagnostic accuracy studies")} (QUADAS-2)`, f = r.length - o.length - i.length, p = `assign ${i.length === 1 ? "its" : "their"} risk-of-bias tool under Risk of bias to record it (QUADAS-2 for a diagnostic accuracy study)`;
    return { kind: "reviewer", reason: f ? `${d} and ${_(f, "report is not", "reports are not")}. Test accuracy and the effects of an intervention are different questions: assess them as separate outcomes, or set the starting approach under Assessment context.${$t(i, p)}` : `${d}, but the design of ${We(i)} is not established, so certainty cannot be rated. To rate it, ${p}, or set the starting approach under Assessment context.` };
  }
  const l = r.filter((d) => d.design === "randomized"), u = r.filter((d) => d.design === "nonrandomized");
  if (i.length === r.length) return { kind: "derived", startingApproach: "unassessed", methodBasis: V(i, "unassessed") };
  const a = [{ label: Xr, reportIds: l.map((d) => d.reportId), startingApproach: "randomized_high", methodBasis: V(l, "randomized_high") }, { label: Jr, reportIds: u.map((d) => d.reportId), startingApproach: "nonrandomized_low", methodBasis: V(u, "nonrandomized_low") }, { label: Yr, reportIds: i.map((d) => d.reportId), startingApproach: "unassessed", methodBasis: V(i, "unassessed") }].filter((d) => d.reportIds.length);
  if (a.length === 1) {
    const [{ startingApproach: d, methodBasis: f }] = a;
    return { kind: "derived", startingApproach: d, methodBasis: f };
  }
  if (n) return { kind: "split", groups: a };
  const c = [l.length && _(l.length, "randomized trial", "randomized trials"), u.length && _(u.length, "non-randomized study", "non-randomized studies"), i.length && `${_(i.length, "study", "studies")} whose design is not established`].filter((d) => typeof d == "string");
  return { kind: "reviewer", reason: `This synthesis pools ${xe(c)}, which GRADE rates separately. Analyze ${l.length ? "the randomized trials" : "the non-randomized studies"} on their own, or set the starting approach under Assessment context.${$t(i, `if ${i.length === 1 ? "it is a randomized trial, assign it" : "they are randomized trials, assign them"} Cochrane RoB 2 under Risk of bias to record that`)}` };
}
function to(e) {
  return !!fn(e.criteria).outcome && !!ln(e);
}
function no(e) {
  return e.skippedSteps.includes("data_extraction") ? "skipped" : e.stepStatuses.data_extraction === "completed" || e.stepProgress.data_extraction ? null : "not_run";
}
const so = { skipped: "data extraction was skipped", not_run: "data extraction has not run" };
function yn(e, t) {
  const n = new Set(t.canEdit ? pr(t).reports.map((o) => o.report.id) : []);
  let s = false, r = false;
  for (const o of hn(t)) pn(o, e.extractions) && (U(t, o.id).length === 1 ? s = true : n.has(o.id) && (r = true));
  return s || r ? { confirmStudies: r } : null;
}
function Ii(e, t) {
  if (e.gradeContext?.synthesis?.selectable || e.gradeContext?.syntheses?.some((s) => s.selectable)) return { kind: "synthesis" };
  if (!t || !to(e)) return null;
  const n = yn(e, t);
  return n && { kind: "narrative", ...n };
}
function N(e) {
  return e.kind === "narrative" && e.confirmStudies ? Ar : ve;
}
const bt = (e) => e.trim().replace(/[.!?]+$/, "");
function Ri(e, t, n = null) {
  const s = ye(n, "");
  if (!t) return { reason: `the included studies and their sources could not be loaded${s ? ` (${bt(s)})` : ""}`, action: "Select Reload studies and sources on this step to pre-fill the outcome" };
  const r = yn(e, t);
  if (!r) {
    const u = no(e);
    return { reason: u ? `${so[u]}, so the pre-filled outcome has no source passages yet` : "data extraction cited no verified passage from the current source of any included study, so the pre-filled outcome has no evidence", action: `Add the passages that support the outcome under Add source passages, then select ${ve}` };
  }
  const o = [], i = [];
  if (fn(e.criteria).outcome || (o.push("your eligibility criteria name no outcome"), i.push("the outcome to grade")), !ln(e)) {
    const u = ye(e.gradeContext?.synthesis?.unavailableReason, "");
    o.push(u ? `the meta-analysis result cannot be graded (${bt(u)})` : "the review does not record why its results are not pooled"), i.push("why its results are assessed without pooling");
  }
  const l = N({ kind: "narrative", ...r });
  return { reason: o.join(", and "), action: `Enter ${i.join(" and ")} in the pre-filled outcome, then select ${l}` };
}
const ro = [["Missing abstract", "excludedMissingAbstract"], ["Publication date", "excludedPublicationDate"], ["Citation threshold", "excludedCitationCount"], ["Journal quartile", "excludedJournalQuality"], ["Publication type", "excludedPublicationType"], ["Journal", "excludedJournalName"], ["Publisher", "excludedPublisher"], ["Not peer reviewed", "excludedNotPeerReviewed"], ["No free full text", "excludedNoFreeFullText"], ["Retracted", "excludedRetracted"]], Ti = "No full text or abstract to decide on", oo = "with no full text or abstract to decide on";
function $n(e) {
  return { recordsAwaitingDecision: e.recordsAwaitingDecision, recordsAwaitingScreening: Math.max(e.recordsAwaitingScreening - e.recordsAwaitingDecision, 0), reportsAssessed: e.screenedFullText, reportsExcluded: e.excludedFullText, reportsNotRetrieved: e.notRetrieved, reportsAssessedOnAbstract: e.assessedOnAbstract, reportsIncludedOnAbstract: e.includedOnAbstract, reportsExcludedOnAbstract: Math.max(e.assessedOnAbstract - e.includedOnAbstract, 0), reportsNotAssessed: Math.max(e.notRetrieved - e.assessedOnAbstract, 0) };
}
function ki(e) {
  return e.reportsAssessedOnAbstract > 0 ? `Assessed on the abstract only (n=${e.reportsAssessedOnAbstract.toLocaleString()}; ${e.reportsIncludedOnAbstract.toLocaleString()} included)` : null;
}
function Ni({ readInFull: e, onAbstract: t, noFullTextOrAbstract: n }) {
  return [`${e.toLocaleString()} read in full`, `${t.toLocaleString()} decided on the abstract`, ...n > 0 ? [`${n.toLocaleString()} ${oo}`] : []].join(" \xB7 ");
}
function bn(e) {
  return $n({ recordsAwaitingScreening: e.recordsAwaitingScreeningCount, recordsAwaitingDecision: e.recordsAwaitingDecisionCount, screenedFullText: e.reportsAssessedCount, excludedFullText: e.reportsExcludedCount, notRetrieved: e.reportsNotRetrievedCount, assessedOnAbstract: e.reportsAssessedOnAbstractCount, includedOnAbstract: e.reportsIncludedOnAbstractCount });
}
function Oi(e) {
  return $n({ recordsAwaitingScreening: e("records_awaiting_screening"), recordsAwaitingDecision: e("records_awaiting_decision"), screenedFullText: e("screened_ft"), excludedFullText: e("excluded_ft"), notRetrieved: e("reports_not_retrieved"), assessedOnAbstract: e("reports_assessed_on_abstract"), includedOnAbstract: e("reports_included_on_abstract") });
}
function St(e, t, n) {
  return `${e.toLocaleString()} ${e === 1 ? t : n}`;
}
function io(e) {
  const t = e.selectionSummary;
  if (e.runStats.selectedCount > 0 || t.rawTotal === 0) return null;
  const n = t.excludedTotal, s = t.reviewerRemovedTotal ?? 0, r = ro.flatMap(([l, u]) => {
    const a = t[u] ?? 0;
    return a > 0 ? [`${l.charAt(0).toLowerCase()}${l.slice(1)} ${a.toLocaleString()}`] : [];
  }).join(", "), o = [...t.duplicatesRemoved ? [St(t.duplicatesRemoved, "was a duplicate", "were duplicates")] : [], ...n ? [`the review filters removed ${n.toLocaleString()}${r ? ` (${r})` : ""}`] : [], ...s ? [`reviewers removed ${s.toLocaleString()}`] : []], i = o.length > 1 ? `: ${o.slice(0, -1).join(", ")} and ${o[o.length - 1]}` : o.length ? `: ${o[0]}` : "";
  return { cause: `Of the ${St(t.rawTotal, "record", "records")} retrieved, none is left to screen${i}.`, action: n ? "Loosen the review filters on Search strings" : s ? "Restore the records reviewers removed in Fetch papers" : "Re-run Deduplication & filters" };
}
function Sn(e) {
  const t = io(e);
  return t ? `${t.cause} ${t.action}, then screen the records.` : null;
}
function Li(e) {
  return e.split(" ").map((t) => /^[A-Z]{2,}$/.test(t) ? t : t.toLowerCase()).join(" ");
}
function q(e) {
  return Oe.find((t) => t.id === e)?.label ?? e;
}
function Mi(e) {
  return q(e);
}
const ao = { title_abstract: ["eligibility", "fetch_papers", "deduplication"], full_text: ["eligibility", "fetch_papers", "deduplication", "title_abstract"] };
function Di(e, t) {
  const n = t.stepActivity ? null : t.stepLoading;
  return n && ao[e].includes(n) ? n : t.skippedSteps.includes(e) ? Oe.slice(Oe.findIndex((r) => r.id === e) + 1).find(({ id: r }) => r === n || (t.stepProgress[r]?.finishingPaperCount ?? 0) > 0)?.id ?? null : null;
}
function Pi(e, t = false) {
  return `${q(e)} is still running. AI screening ${t ? "starts" : "can start"} when it finishes.`;
}
const ji = "This review has no databases selected to search. Turn on a database under Databases and filters on Search strings, or import records exported from another database, such as Scopus or ScienceDirect.";
function co(e) {
  const { titleScreenedCount: t, titleResolvedCount: n, titleManualCount: s } = e.runStats, r = e.stepProgress.title_abstract?.completed ?? 0;
  return t + n + s === 0 && r === 0 && !e.skippedSteps.includes("title_abstract");
}
function Fi(e) {
  return Es(e.searchStrings, e.fetchQueries).length > 0 && (co(e) || Object.keys(e.fetchQueries).length > 0);
}
function $e(e, t) {
  if (e === "title_abstract") return Math.max(0, t.runStats.selectedCount - t.runStats.titleResolvedCount);
  const n = be(t.papers, t.screeningResults, t.skippedSteps, t.reviewerConfig).length;
  return Math.max(0, n - t.runStats.fullTextResolvedCount);
}
function uo(e, t) {
  const n = e === "title_abstract" ? "titleAbstract" : "fullText", s = e === "title_abstract" ? t.papers.map((o) => o.id) : be(t.papers, t.screeningResults, t.skippedSteps, t.reviewerConfig), r = { rerun: 0, upload_pdf: 0, contact_support: 0, decide: 0 };
  for (const o of s) {
    const i = t.screeningResults[o];
    if (!kt(i, n, t.reviewerConfig)) continue;
    const l = Us(i[n], t.reviewerConfig.aiReviewer);
    r[l ? qs(l) : "rerun"] += 1;
  }
  return r;
}
function X(e) {
  return `${e} ${e === 1 ? "paper" : "papers"}`;
}
function lo(e, t) {
  const n = [], s = t.decide;
  if (s > 0) {
    const i = s === 1 ? "it" : "them", l = e === "full_text" ? `Screen ${i} on the abstract, upload ${s === 1 ? "its PDF" : "their PDFs"}, or include or exclude ${i} yourself` : `Include or exclude ${i} yourself`;
    n.push(`${X(s)} could not be screened automatically. ${l} on this step, then run Auto-run again.`);
  }
  const r = t.upload_pdf;
  r > 0 && n.push(`${X(r)} could not be screened because the full text is unavailable or unreadable. Upload ${r === 1 ? "its PDF" : "their PDFs"} on this step, then run Auto-run again.`);
  const o = t.contact_support;
  return o > 0 && n.push(`${X(o)} could not be screened because the screening service is not available for this workspace. Contact support: running Auto-run again will not screen ${o === 1 ? "it" : "them"}.`), n;
}
function zi(e, t) {
  const n = Math.max(1, Math.round(t / 6e4));
  return `${q(e)} stopped reporting progress for ${n} ${n === 1 ? "minute" : "minutes"}. Resuming it from its last checkpoint as a new attempt; the earlier attempt was superseded.`;
}
function fo(e) {
  if (be(e.papers, e.screeningResults, e.skippedSteps, e.reviewerConfig).length > 0) return null;
  const t = Sn(e);
  if (t) return t;
  const n = qt(e);
  if (n > 0) {
    const r = n === 1, o = r ? "it" : "them";
    return `${r ? "1 paper is" : `${n.toLocaleString()} papers are`} waiting for a title and abstract decision, so full-text screening has nothing to read yet. Include ${o} to send ${o} on to full-text screening, or exclude ${o} from the review.`;
  }
  const s = $e("title_abstract", e);
  return s > 0 && !e.skippedSteps.includes("title_abstract") ? `${s} ${s === 1 ? "paper still needs" : "papers still need"} title and abstract screening. Papers you include there move on to full-text screening.` : "No paper was included at title and abstract screening, so full-text screening does not apply. Continue to Write review to report an empty review, or revise the title and abstract decisions.";
}
const _t = ["data_extraction", "risk_of_bias", "meta_analysis", "evidence_grading"], Bi = "Not applicable: no included studies";
function vt(e, t) {
  return e.skippedSteps.includes(t) && e.stepProgress[t]?.skipReason === "included_list";
}
function po(e) {
  return !vt(e, "title_abstract") || !vt(e, "full_text") ? [] : [...e.criteria.length ? [] : ["eligibility"], ...e.searchStrings.length ? [] : ["search_strings"]];
}
function ho(e) {
  const { selectedCount: t, includedCount: n, titleExcludedCount: s, fullTextExcludedCount: r } = e.runStats;
  return t === 0 || n > 0 || s + r < t ? [] : r === 0 ? ["full_text", ..._t] : _t;
}
function Ui(e) {
  return [...po(e), ...ho(e)];
}
function _n(e) {
  if (e.runStats.selectedCount === 0) return Sn(e) ?? "The search has not retrieved any papers yet. Fetch papers and screen them first.";
  const t = e.skippedSteps.includes("title_abstract") ? 0 : $e("title_abstract", e);
  if (t > 0) return `${t} ${t === 1 ? "paper still needs" : "papers still need"} title and abstract screening. Papers you include there move on to full-text screening.`;
  const n = e.fullTextEnabled && !e.skippedSteps.includes("full_text") ? $e("full_text", e) : 0;
  return n > 0 ? `${n} ${n === 1 ? "paper still needs" : "papers still need"} a full-text screening decision. Papers you include there move on to this step.` : null;
}
function vn(e) {
  const t = bn(e.runStats).reportsNotAssessed;
  if (t === 0) return null;
  const n = t === 1, s = `${e.fullTextEnabled ? "Upload" : "Turn full-text screening back on, then upload"} ${n ? "its PDF" : "their PDFs"} on Full text screening to assess ${n ? "it" : "them"}`;
  return `No study was included: ${t} ${n ? "report" : "reports"} could not be retrieved, so ${n ? "it was" : "they were"} not assessed for eligibility. ${s}`;
}
function qi(e) {
  const t = vn(e);
  return t ? `${t}, or write up the review now: Write review reports ${bn(e.runStats).reportsNotAssessed === 1 ? "it" : "them"} as not retrieved.` : "No study met the eligibility criteria. Write review reports this as an empty review: the search, the screening, the studies excluded after full-text review, and the research still needed.";
}
function Gi(e) {
  return e.runStats.includedCount === 0 && _n(e) === null;
}
function Wi(e) {
  if (e.runStats.includedCount > 0) return "Loading the included studies\u2026";
  const t = vn(e);
  return _n(e) ?? (t ? `${t}, or continue to Write review, which reports the review without included studies. This step applies once a study is included.` : "No study met the eligibility criteria: screening excluded every retrieved record, so this step does not apply. Continue to Write review, which reports the review as an empty review.");
}
const go = ["title_abstract", "full_text", "data_extraction", "risk_of_bias", "meta_analysis", "evidence_grading"];
function Vi(e) {
  const t = go.filter((n) => e.skippedSteps.includes(n) || n === "full_text" && !e.fullTextEnabled).map(q);
  return t.length === 0 ? null : `The write-up states that these stages were not performed: ${t.join(", ")}. Partly completed stages are reported with the studies they covered.`;
}
function Hi(e, t) {
  const n = t?.addedReportCount ?? 0;
  if (n <= 0) return null;
  const s = `${n} more included ${n === 1 ? "report" : "reports"}`;
  return `${q(e)} also ran on ${s} that had no result yet, so the step could complete.`;
}
const xt = 3;
function B(e) {
  const t = e.slice(0, xt).join("; "), n = e.length - xt;
  return n > 0 ? `${t} and ${n.toLocaleString()} more.` : `${t}.`;
}
function Ki(e, { aiWork: t, canRunAi: n, singleReviewer: s, runLabel: r, retried: o = [] }) {
  const i = o.length, l = i === 1 ? "1 report" : `${i.toLocaleString()} reports`, u = i === 1 ? "its PDF" : "their PDFs", a = `to screen ${i === 1 ? "it" : "them"} in full`, c = e.length;
  if (c === 0) return [`The review changed after screening, so full-text screening runs again before you continue: it tries again to retrieve the full ${i === 1 ? "text" : "texts"} of ${l} not retrieved.`, B(o), n ? `${r}, or upload ${u} ${a}.` : `The review owner runs it again or uploads ${u}.`];
  const d = c === 1 ? "it" : "them", f = s ? t && n ? `${r} for ${d}, or include or exclude ${d} yourself.` : `Include or exclude ${d} yourself.` : t ? n ? `${r} for the AI reviewer's votes; each reviewer then votes on ${d}.` : `Vote on ${d}; the review owner runs the AI reviewer's screening.` : `Each reviewer votes on ${d}; the review owner settles any disagreement.`;
  return [`The review changed after screening, so ${c === 1 ? "1 paper needs" : `${c.toLocaleString()} papers need`} screening before you continue.`, B(e), f, ...i ? [`The next AI screening also tries again to retrieve the full ${i === 1 ? "text" : "texts"} of ${l} not retrieved, which ${i === 1 ? "stays" : "stay"} out of the review without a PDF: ${B(o)}${n ? ` Upload ${u} ${a}.` : ""}`] : []];
}
function Xi(e, { owner: t, waitingStep: n }) {
  const s = e.length === 1, r = `${s ? "1 paper was" : `${e.length.toLocaleString()} papers were`} decided`;
  return [n ? `The eligibility criteria or a paper's source changed after ${r} at title and abstract screening, so ${s ? "that decision needs" : "those decisions need"} a check before ${n} can run.` : `The eligibility criteria or a paper's source changed after ${r}, so screening needs a check before you continue.`, B(e), t ? `${s ? "The decision is" : "The decisions are"} kept: keep ${s ? "it as it is" : "them as they are"}, or change any that no longer fit the new criteria.` : `${s ? "The decision is" : "The decisions are"} kept until the review owner keeps or changes ${s ? "it" : "them"}.`];
}
function Qi(e, { owner: t }) {
  const n = e.length === 1, s = n ? "it" : "them";
  return [`${n ? "1 paper is" : `${e.length.toLocaleString()} papers are`} waiting for a title and abstract decision. Skipping that step did not decide ${s}, so full-text screening stays open.`, B(e), t ? `Include ${s} to send ${s} on to full-text screening, or exclude ${s} from the review.` : `The review owner includes or excludes ${s}.`];
}
function Zi(e, t) {
  let n = 0, s = 0;
  for (const i of t) {
    const l = e.find((u) => Fn(i, u.criterionId));
    l ? l.eligibility === "pending" && (n += 1) : s += 1;
  }
  const r = (i, l) => `${i.toLocaleString()} ${i === 1 ? "criterion" : "criteria"} ${l}`, o = [...n ? [r(n, "unclear")] : [], ...s ? [r(s, "not checked")] : []];
  return `Unfinished${o.length ? `: ${o.join(", ")}` : ""}. Include or exclude it.`;
}
function Ji(e, { owner: t, waitingStep: n }) {
  const s = e.length === 1, r = s ? "it" : "them";
  return [`${s ? "1 paper has a decision" : `${e.length.toLocaleString()} papers have decisions`} you started but did not finish, so AI screening leaves ${r} to you${n ? ` and ${n} waits for ${r}` : ""}.`, B(e), t ? `Include or exclude ${s ? "it" : "each"}${n ? " at title and abstract screening" : " in Needs review"}.` : `The review owner includes or excludes ${r}.`];
}
function Yi(e, t, n) {
  return `${e} Waiting: ${fe(t, n)}.`;
}
function ea(e, t, { owner: n, waitingStep: s }) {
  const r = e === 1, o = t === "title_abstract" ? "title and abstract screening" : "full-text screening";
  return [`${e.toLocaleString()} ${r ? "decision" : "decisions"} at ${o} ${r ? "needs" : "need"} a check before ${s} can include every paper.`, n ? `Open ${o} to finish, keep or change ${r ? "it" : "them"}.` : `The review owner finishes, keeps or changes ${r ? "it" : "them"} at ${o}.`];
}
const mo = 3;
function xn(e) {
  const t = e.slice(0, mo), n = e.length - t.length;
  return n > 0 ? `${t.join(", ")} and ${n.toLocaleString()} more` : t.length > 1 ? `${t.slice(0, -1).join(", ")} and ${t[t.length - 1]}` : t[0];
}
function fe(e, t) {
  return xn(t.map((n) => e.papers.find((s) => s.id === n)?.title?.trim() ? ir(e, n) : "an untitled paper"));
}
function wo(e, t) {
  const { unread: n, unanswered: s, recheck: r } = t ?? { unread: [], unanswered: { paperIds: [], fieldIds: [] }, recheck: [] }, o = n.length + s.paperIds.length + r.length;
  if (o === 0) return "Auto-run paused at Data extraction: some included papers still need extracted values. Select Re-run extraction on this step, enter the values yourself, or skip this step; Auto-run then continues.";
  const i = (c) => c === 1 ? "has" : "have", l = [];
  if (s.paperIds.length > 0) {
    const c = xn(e.extractionColumns.filter((d) => s.fieldIds.includes(d.id)).map((d) => `\u201C${d.name}\u201D`));
    l.push(`${fe(e, s.paperIds)} ${i(s.paperIds.length)} no value yet for ${c}.`);
  }
  r.length > 0 && l.push(`${fe(e, r)} ${r.length === 1 ? "was" : "were"} read before the review changed and ${r.length === 1 ? "needs" : "need"} reading again.`), n.length > 0 && l.push(`${fe(e, n)} ${i(n.length)} no extracted data yet.`);
  const u = s.paperIds.length * s.fieldIds.length, a = u > 0 ? `, enter the ${u === 1 ? "value" : "values"} yourself,` : "";
  return `Auto-run paused at Data extraction: ${l.join(" ")} Re-run ${o === 1 ? "its" : "their"} extraction${a} or skip this step; Auto-run then continues.`;
}
const ta = "No numeric results were extracted from the included reports, so Auto-run continued without meta-analysis: the write-up reports a narrative synthesis and states that no meta-analysis was performed. You can still run a meta-analysis from its step.";
function na(e, t, n) {
  const s = q(e), r = e === "full_text" ? fo(t) : null;
  if (r) return `Auto-run paused at ${s}. ${r}`;
  const o = n.metaConfirm;
  if (e === "meta_analysis" && n.attemptCompleted && o) {
    const u = o.continuous ? ", then check how each result was measured under Studies to pool and select Run analysis" : "";
    return `Auto-run paused at Meta-analysis: ${o.studies === 1 ? `only one independent study gives results for ${o.analysis} in a form that can be combined, so there is no pooled estimate. Check the proposed study and select ${o.action}${u} to report its result on its own.` : `results for ${o.analysis} can be combined. Check the proposed studies, so each trial is counted once, and select ${o.action}${u}.`} Or select Continue without meta-analysis if your review does not pool results. Auto-run then continues.`;
  }
  if (e === "meta_analysis" && n.attemptCompleted && n.metaExtractionUnfinished) return `Auto-run paused at Meta-analysis. ${Mn} Select ${Dn} to finish it, then confirm the studies to pool. Or select Continue without meta-analysis if your review does not pool results. Auto-run then continues.`;
  if (e === "meta_analysis" && n.attemptCompleted && n.metaChooseOutcome) {
    const u = n.metaChooseOutcome;
    return `Auto-run paused at Meta-analysis: your research question names no comparison to pool, and the included studies report ${u === 1 ? "an outcome" : `${u} outcomes`} whose results can be combined. Choose one under ${Pn}, check its intervention and comparator, and select ${jn}; then confirm the studies to pool. Or select Continue without meta-analysis if your review does not pool results. Auto-run then continues.`;
  }
  if (e === "meta_analysis" && n.attemptCompleted && n.metaNothingToChoose) return "Auto-run paused at Meta-analysis: none of the matched results can be combined until you review them. The reason for each report is listed under Review studies, participant coverage and reported results. Record a study there to use its result, or select Continue without meta-analysis if your review does not pool results. Auto-run then continues.";
  if (e === "meta_analysis" && n.attemptCompleted && n.metaChoose) return `Auto-run paused at Meta-analysis: ${n.metaChoose.message} Select Continue without meta-analysis on the step to continue without it, or choose results by hand. Auto-run then continues.`;
  if (e === "meta_analysis" && n.attemptCompleted) return "Auto-run paused at Meta-analysis: the reported results are ready. Switch on the results to pool under Studies to pool and select Run analysis, or select Continue without meta-analysis if your review does not pool results. Auto-run then continues.";
  const i = n.gradeOneClick, l = "Or skip this step to write without certainty ratings. Auto-run then continues.";
  if (e === "evidence_grading" && n.gradeFailure) {
    const u = ye(n.gradeFailure, "").replace(/[^.!?]$/, "$&."), a = i ? N(i) : ve;
    return `Auto-run paused at Evidence grading: the last assessment did not run.${u ? ` ${u}` : ""} Then select ${a}, or skip this step to write without certainty ratings. Auto-run then continues.`;
  }
  if (e === "evidence_grading" && i) return i.kind === "synthesis" ? `Auto-run paused at Evidence grading: the current synthesis is added as the outcome to grade. Select ${N(i)} to rate its certainty. ${l}` : `Auto-run paused at Evidence grading: an outcome is pre-filled from your review criteria, with the passages data extraction cited from the included studies. ${i.confirmStudies ? "Check the outcome and which study each report describes, so a study reported more than once is counted once, then" : "Check the outcome, then"} select ${N(i)}. ${l}`;
  if (e === "evidence_grading" && n.gradeGap) {
    const { reason: u, action: a } = n.gradeGap;
    return `Auto-run paused at Evidence grading: no outcome is ready to assess in one click because ${u}. ${a}. ${l}`;
  }
  if (e === "evidence_grading") return `Auto-run paused at Evidence grading: choose which outcomes to grade. Confirm the included studies if asked, add each outcome with the source passages or results that support it, and select Assess selected evidence. ${l}`;
  if ((e === "title_abstract" || e === "full_text") && n.attemptCompleted) {
    if (n.dualReviewScreening) return "AI screening finished \u2014 waiting for reviewer votes and conflict resolution before continuing.";
    const u = `Auto-run paused at ${s}: some papers still need your decision or could not be screened. Each one's row on this step says what it needs; resolve them, then run Auto-run again.`;
    if (n.resultsLoaded === false) return u;
    const a = $e(e, t), c = uo(e, t), d = Math.min(c.rerun + c.upload_pdf + c.contact_support + c.decide, a), f = a - d, p = lo(e, c);
    if (f > 0) {
      const g = c.rerun > 0 ? `, then run Auto-run again; it also screens again the ${X(c.rerun)} that could not be screened` : "";
      return [`Auto-run paused at ${s}: ${f} ${f === 1 ? "paper needs" : "papers need"} your decision. Decide ${f === 1 ? "it" : "them"} on this step${g || "; Auto-run then continues"}.`, ...p].join(" ");
    }
    const h = e === "full_text" ? qt(t) : 0;
    if (h > 0 && d === 0) {
      const g = h === 1;
      return `Auto-run paused at ${s}: ${g ? "1 paper is" : `${h.toLocaleString()} papers are`} waiting for a title and abstract decision, which skipping that step did not make. Include or exclude ${g ? "it" : "them"} on this step; Auto-run then continues.`;
    }
    if (d > 0) {
      const g = c.rerun, m = g > 0 ? [`${X(g)} could not be screened. Run Auto-run again to screen ${g === 1 ? "it" : "them"} again.`] : [];
      return `Auto-run paused at ${s}: ${[...m, ...p].join(" ")}`;
    }
    return u;
  }
  return e === "data_extraction" && n.attemptCompleted ? wo(t, n.extraction ?? null) : e === "meta_analysis" ? "Auto-run paused at Meta-analysis: choose what to pool. Review the studies and reported results on this step, or select Continue without meta-analysis. Auto-run continues after your choice is complete." : e === "slr_writing" ? "Auto-run stopped at Write review. Resolve the issue shown, then run Auto-run again." : `Auto-run paused at ${s}. Resolve the issue shown on this step or skip it; Auto-run then continues.`;
}
function sa(e) {
  const t = e.gradeOneClick, n = "or skip this step to write without certainty ratings.";
  return e.gradeFailure ? { title: "The last grading did not run", detail: `Select ${t ? N(t) : ve} to try again, ${n}` } : t?.kind === "synthesis" ? { title: "Grade the current synthesis", detail: `It is added as the outcome to grade. Assess its certainty, ${n}`, action: N(t) } : t?.confirmStudies ? { title: "Confirm the studies to grade", detail: `An outcome is pre-filled from your criteria. Check which study each report describes, so each study counts once, then confirm and assess, ${n}`, action: N(t) } : t ? { title: "Check the outcome to grade", detail: `An outcome is pre-filled from your criteria and the passages extraction cited. Check it and assess, ${n}`, action: N(t) } : e.gradeGap ? { title: "No outcome is ready to grade", detail: `${e.gradeGap.action}, ${n}` } : { title: "Choose the outcomes to grade", detail: `Add each outcome with the passages or results that support it and assess them, ${n}` };
}
function At(e) {
  return `${e.toLocaleString()} ${e === 1 ? "record" : "records"}`;
}
function ra(e, t) {
  const n = t?.errors ?? 0, s = [];
  return e > 0 && s.push(`${At(e)} ${e === 1 ? "was" : "were"} pre-screened out before AI screening`, "This search is large, so a decision model read each title and abstract first and set aside only records clearly outside your review's topic. PRISMA counts them as records marked as ineligible by automation tools. Restore any you want AI screening to read."), n > 0 && s.push(`${At(n)} could not be pre-screened, so AI screening ${n === 1 ? "reads it" : "reads them"} as usual.`), s;
}
const Et = { slow: 115, fast: 166 };
function Ct(e) {
  return (Math.max(1, Math.round(e / 30)) / 2).toLocaleString();
}
function oa(e) {
  const t = Math.ceil(e / Et.fast), n = Math.ceil(e / Et.slow);
  if (n <= 1) return "about a minute";
  if (n < 60) return t === n ? `about ${n} minutes` : `about ${Math.max(t, 1)}\u2013${n} minutes`;
  const [s, r] = [Ct(t), Ct(n)];
  return s === r ? `about ${r} ${r === "1" ? "hour" : "hours"}` : `about ${s}\u2013${r} hours`;
}
function ia(e, t) {
  return e !== "title_abstract" ? null : t ? "Screening is running under Auto-run. Stop Auto-run in the header to restore records." : "Screening is running. Stop it in the header to restore records.";
}
let ie;
function yo(e) {
  const t = e.selectedOptions[0]?.text ?? "";
  if (!t || (ie ??= document.createElement("canvas").getContext("2d"), !ie)) return false;
  const n = getComputedStyle(e);
  ie.font = n.font || `${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`;
  const s = e.clientWidth - parseFloat(n.paddingLeft || "0") - parseFloat(n.paddingRight || "0");
  return ie.measureText(t).width > s + 1;
}
function $o(e) {
  return e ? e instanceof HTMLSelectElement ? yo(e) : [e, ...e.querySelectorAll("*")].some((t) => t.scrollWidth > t.clientWidth + 1 || t.scrollHeight > t.clientHeight + 1) : false;
}
function aa({ text: e, abbreviated: t = false, held: n, long: s = typeof e == "string" && e.length > 280, children: r }) {
  const o = He.useRef(null), [i, l] = He.useState(false), u = Un();
  return G.jsx(qn, { delayDuration: 400, children: G.jsxs(Gn, { open: i, onOpenChange: (a) => l(a && !n?.() && (t || $o(o.current))), children: [G.jsx(Wn, { asChild: true, ref: o, children: r }), G.jsx(Vn, { container: u, children: G.jsx(Hn, { side: "top", align: "start", sideOffset: 6, collisionPadding: 8, className: "slr-truncation-tooltip", "data-long": s, children: e }) })] }) });
}
export { Co as $, zo as A, Di as B, Pi as C, fo as D, dr as E, Hi as F, ir as G, an as H, Wi as I, Gi as J, co as K, Es as L, Fi as M, ji as N, Eo as O, na as P, Ii as Q, Ri as R, sa as S, ta as T, li as U, zi as V, Oo as W, ni as X, Us as Y, aa as Z, $o as _, or as a, Ar as a$, Si as a0, ve as a1, ci as a2, ii as a3, bi as a4, ui as a5, ur as a6, io as a7, No as a8, Hs as a9, Ki as aA, Mo as aB, Ss as aC, Ji as aD, Xi as aE, ea as aF, Do as aG, Qi as aH, pr as aI, mi as aJ, yi as aK, U as aL, gr as aM, hi as aN, gi as aO, no as aP, ln as aQ, Tr as aR, vi as aS, lr as aT, wi as aU, so as aV, xi as aW, pi as aX, fi as aY, _i as aZ, fn as a_, ai as aa, ge as ab, si as ac, ze as ad, oi as ae, Se as af, ri as ag, vs as ah, Io as ai, ho as aj, qt as ak, Bi as al, bn as am, Ni as an, Po as ao, Pe as ap, oo as aq, Oi as ar, vt as as, ki as at, ro as au, Vi as av, qi as aw, Fo as ax, Ut as ay, bs as az, ms as b, Ei as b0, Ai as b1, fr as b2, Ci as b3, Xo as b4, qo as b5, Jo as b6, Zo as b7, Yo as b8, Wo as b9, Ds as ba, Ko as bb, Qo as bc, Bo as bd, ti as be, ei as bf, Ho as bg, Lo as bh, Ti as bi, jo as bj, ys as bk, Zi as bl, To as bm, ko as bn, ra as bo, ia as bp, At as bq, oa as br, hs as c, fs as d, di as e, Uo as f, de as g, Ro as h, je as i, $s as j, Cs as k, Gt as l, Mi as m, Ui as n, Li as o, ws as p, Bt as q, Go as r, zt as s, Ts as t, _s as u, $i as v, ye as w, O as x, Yi as y, Vo as z };
