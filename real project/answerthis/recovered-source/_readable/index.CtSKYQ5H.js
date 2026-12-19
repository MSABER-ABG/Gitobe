import { ee as g, eQ as it, ef as d, fb as at, fc as ot, gD as st, gE as lt, gF as ct, f4 as B, gb as T, e3 as $, e4 as j } from "./index.B4KJdnIm.js";
import { a as ut } from "./index.Ctls2Ctb.js";
import { p as ft, r as U, s as pt, a as dt, m as F, b as ht, c as gt, d as mt } from "./csl.CViJECC5.js";
import { w as _t, x as $t, y as W, e as bt, z as wt, A as yt, B as St, C as vt } from "./authoredBibliography.DvGhVVQ-.js";
import { i as H, s as Y } from "./webPage.D4IMis4Z.js";
function z(t, e = t.title || "") {
  const n = t.citation_title_case;
  if (["as_printed_reference", "as_printed_citation_group"].includes(t.content_kind || "")) return;
  const r = g(e);
  if (!n || n.title !== r || !["reviewer", "nlm_legacy"].includes(n.origin) || typeof n.sentence_case != "string") return;
  const i = g(n.sentence_case);
  if (!(!i || r.toLowerCase() !== i.toLowerCase())) return i;
}
function I(t) {
  return it(t).toString();
}
function Ct(t) {
  if (t.author_provenance === "user" || t.user_metadata_fields?.includes("author")) return [];
  const e = t.reference_author_elisions;
  if (!e) {
    if (t.reference_authors_elided) throw new Error("This incomplete author list needs its original source proof.");
    return [];
  }
  const n = t.display_text || t.raw_text, r = t.original_author_byline, i = t.reference_authors;
  if (Object.keys(e).sort().join(",") !== "authors_sha256,byline_sha256,gaps,raw_reference_sha256,version" || e.version !== 1 || typeof n != "string" || typeof r != "string" || !Array.isArray(i) || !Array.isArray(e.gaps)) throw new Error("Invalid original author-gap proof.");
  const s = i.map((l) => {
    if (Object.keys(l).some((o) => !["family", "given", "literal"].includes(o))) throw new Error("Invalid known author identity.");
    const f = ("family" in l ? l.family : "")?.trim() || "", p = ("given" in l ? l.given : "")?.trim() || "", h = ("literal" in l ? l.literal : "")?.trim() || "";
    if (!f && !h || h && (f || p) || [f, p, h].some((o) => o.length > 1e3)) throw new Error("Invalid known author identity.");
    return h ? { literal: h } : { family: f, ...p ? { given: p } : {} };
  });
  if (e.raw_reference_sha256 !== I(n) || e.byline_sha256 !== I(r) || e.authors_sha256 !== I(JSON.stringify(s)) || t.reference_authors_elided !== !!e.gaps.length) throw new Error("Author-gap proof does not own this original reference.");
  let a = -1;
  return e.gaps.map((l) => {
    if (Object.keys(l).sort().join(",") !== "after,kind" || !Number.isInteger(l.after) || l.after <= a || l.after >= s.length || !["et-al", "ellipsis"].includes(l.kind)) throw new Error("Invalid original author-gap position.");
    return a = l.after, { after: l.after, kind: l.kind };
  });
}
const At = [[" | ", false], [" :: ", false], [" - ", true], [" \u2013 ", true], [" \u2014 ", true]], It = /^\s*\[[A-Z]{3,4}\]\s*/, Tt = /[\s\-|\u2013\u2014]+$/, Et = 12, Lt = 2, kt = 3, Ot = /* @__PURE__ */ new Set(["a", "an"]), E = (t) => t.split(/\s+/).filter(Boolean), Dt = (t) => {
  const e = E(t);
  return e.length > 0 && e.length <= kt && /\p{L}/u.test(t) && t[0] === t[0].toUpperCase() && !Ot.has(e[0].toLowerCase());
}, Nt = (t) => t.length >= Et && E(t).length >= Lt && !":,".includes(t[t.length - 1]), M = (t) => {
  for (const [e, n] of At) {
    const r = t.lastIndexOf(e);
    if (r < 0) continue;
    const i = t.slice(0, r).trim(), s = t.slice(r + e.length).trim();
    if (s.length < i.length && Nt(i) && (!n || Dt(s))) return i;
  }
  return null;
}, Rt = (t) => {
  const e = g(t);
  let n = e.replace(It, "").replace(Tt, "");
  for (let r = M(n); r !== null; r = M(n)) n = r;
  return n || e;
}, G = (t) => (t.source_role || "").trim().toLowerCase() === "web" || H(t), V = (t) => G(t) ? Rt(t.title) : g(t.title), Pt = (t) => t.replace(/^https?:\/\//i, "").replace(/^www\./i, "").split("/")[0], L = (t) => {
  const e = g(t);
  return _t(e) ? Pt(e) : e;
}, Mt = 6, X = (t) => {
  const e = g(t), n = L(e);
  if (n !== e) return n;
  const r = n.split(":")[0].trim() || n;
  return E(r).slice(0, Mt).join(" ");
}, xt = (t) => {
  const e = ct(t);
  return e ? { "date-parts": [e] } : { literal: "n.d." };
}, Bt = { conference: "paper-conference", chapter: "chapter", book: "book", thesis: "thesis" }, jt = /* @__PURE__ */ new Set(["book", "thesis"]), Ut = (t) => {
  const e = d(t, "publication_type");
  return t.reference_kind === "webpage" || H({ ...t, publication_type: e }) ? "webpage" : Bt[e] ?? (g(t.journal) ? "article-journal" : "article");
}, y = (t) => {
  if (t.reference_authors !== void 0 && t.author_provenance !== "user" && !t.user_metadata_fields?.includes("author")) return t.reference_authors.length > 0;
  if (!g(t.author)) return false;
  const n = (t.author_provenance || "").trim().toLowerCase();
  return ["structured", "verified", "user"].includes(n) || (t.origin || "").trim().toLowerCase() === "user_upload" ? true : !G(t);
}, q = (t) => {
  if (t.reference_authors && t.author_provenance !== "user" && !t.user_metadata_fields?.includes("author")) return t.reference_authors.map((n) => "literal" in n ? { literal: n.literal, given: "", family: "" } : W({ family: n.family, given: n.given || "" }));
  const e = g(t.author);
  return wt(t.id) ? yt(e) : St(e);
}, v = (t, { inline: e = false, titleSource: n = t } = {}) => {
  if (!t.id) throw new Error("Source ID is required for CSL citation generation");
  const r = (z(n, d(n, "title")) || (n.reference_kind ? g(d(n, "title")) : V({ ...n, title: d(n, "title") })) || "").replace(/(?<!\.)\.\s*\.$/, ".") || "Untitled", i = y(t), s = g(Y(t)), a = at(t), l = ot(t), f = $t(a, l) ? "" : a, p = i ? q(t) : [{ given: "", family: e ? X(r) : L(r) }], h = xt(d(t, "date_of_publication")), o = ft(d(t, "publication_type")), c = d(t, "article_number").trim(), u = d(t, "page").trim() || d(t, "pages").trim() || c, b = d(t, "volume").trim(), _ = d(t, "issue").trim(), w = d(t, "publisher"), S = d(t, "edition"), N = st(t).map((m) => "literal" in m ? { literal: m.literal, given: "", family: "" } : W({ family: m.family, given: m.given || "" })), R = Ct(t), C = lt(t.accessed), A = Ut(t), P = jt.has(A);
  return { id: t.id, type: A, ...i ? { title: r } : {}, author: p, ...R.length ? { "answerthis-author-elisions": R } : {}, ...N.length ? { editor: N.map((m) => "literal" in m ? { literal: m.literal, family: "", given: "" } : { family: m.family, given: m.given || "" }) } : {}, ...s && !P ? { "container-title": s } : {}, issued: h, DOI: bt(l)?.name ?? l, ...f ? { URL: f } : {}, abstract: t.abstract || "", ...o ? { genre: o } : {}, ...b ? { volume: b } : {}, ..._ ? { issue: _ } : {}, ...u ? { page: u } : {}, ...c && A === "article-journal" ? { number: c } : {}, ...w || P && s ? { publisher: w || s } : {}, ...S ? { edition: S } : {}, ...C && !C.yearSuffix ? { accessed: { "date-parts": [C.calendarParts] } } : {} };
};
function Jt(t, e) {
  return /\p{L}/u.test(t) ? `(${B(e.date_of_publication) ?? "n.d."})` : t;
}
const J = (t) => z(t) || (t.reference_kind ? g(t.title) : V(t)) || "Untitled", Q = (t, e = false) => {
  if (!y(t)) return (e ? X : L)(J(t));
  const [n] = q(t);
  return n?.literal || n?.family || "";
}, Ft = (t) => y(t) ? J(t) : "", Z = (t) => B(t) ?? "n.d.", k = (t, e, n) => {
  const r = Z(t.date_of_publication), i = Q(t, true);
  switch (e) {
    case "ieee":
    case "vancouver":
      return n !== void 0 ? `[${n + 1}]` : `(${i}, ${r})`;
    case "apa":
    case "harvard":
    case "harvard-cite-them-right-11th-edition":
      return `(${i}, ${r})`;
    case "mla":
    case "modern-language-association":
      return `(${i})`;
    case "chicago":
      return `(${i} ${r})`;
    default:
      return `(${i}, ${r})`;
  }
}, O = (t, e) => {
  const n = Z(t.date_of_publication), r = Q(t), i = Ft(t), s = g(Y(t)), a = t.doi ? t.doi.startsWith("http") ? t.doi : `https://doi.org/${t.doi}` : "";
  switch (e) {
    case "apa":
      return `${r} (${n})${i ? `. ${i}` : ""}${s ? `. ${s}` : ""}${a ? `. ${a}` : ""}`;
    case "mla":
    case "modern-language-association":
      return `${r}.${i ? ` "${i}"` : ""}${s ? ` ${s},` : ""} ${n}.${a ? ` ${a}` : ""}`;
    case "chicago":
      return `${r}. ${n}.${i ? ` "${i}."` : ""}${s ? ` ${s}.` : ""}${a ? ` ${a}` : ""}`;
    case "harvard":
    case "harvard-cite-them-right-11th-edition":
      return `${r} (${n})${i ? ` '${i}'` : ""}${s ? `, ${s}` : ""}.${a ? ` ${a}` : ""}`;
    case "vancouver":
    case "ieee":
      return `${r}.${i ? ` ${i}.` : ""}${s ? ` ${s}.` : ""} ${n}.${a ? ` ${a}` : ""}`;
    default:
      return `${r}.${i ? ` ${i}.` : ""} ${s}${n ? `, ${n}` : ""}${a ? `. ${a}` : ""}`;
  }
}, D = (t, e, n = 0) => ({ citationID: t, citationItems: e.map(({ id: r, suppressAuthor: i, locator: s, label: a }) => ({ id: r, ...i && { "suppress-author": true }, ...s && { locator: s, label: a } })), properties: { noteIndex: n } }), K = (t) => t.map((e) => ({ id: e, suppressAuthor: false }));
function tt(t, e, n, r) {
  const i = /* @__PURE__ */ new Map();
  let s = 0;
  for (const { source: o, number: c } of t) {
    c > s && (s = c);
    const u = i.get(c);
    u ? T(e) && u.id !== o.id && (!d(u.titleSource, "title").trim() && d(o, "title").trim() && (u.titleSource = o), !y(u.source) && y(o) && (u.source = o)) : i.set(c, { id: o.id, source: o, titleSource: o });
  }
  const a = /* @__PURE__ */ new Map();
  for (const { id: o, source: c, titleSource: u } of i.values()) a.has(o) || a.set(o, { ...v(c, { inline: r, titleSource: u }), id: o });
  const l = [];
  if (n.numeric) for (let o = 1; o <= s; o++) {
    const c = i.get(o)?.id ?? `unused-reference-${o}`;
    a.has(c) || a.set(c, { id: c, type: "article", author: [], issued: { literal: "" } }), l.push(c);
  }
  const f = ut.plugins.config.get("@csl"), p = [...a.values()];
  return { engine: T(e) && p.some((o) => o["answerthis-author-elisions"]?.length) ? pt(p, f.templates.get(e), "en-US", "text") : f.engine(p, e, "en-US", "text"), primer: l.length ? [D("primer", K(l))] : [], idFor: (o) => i.get(o).id };
}
async function Qt(t, e) {
  if (!t.length) return { labels: [], superscript: false };
  const n = await U(e), { engine: r, primer: i, idFor: s } = tt(t.flat(), e, n, true), a = t.map((o) => {
    const c = /* @__PURE__ */ new Map();
    for (const u of o) {
      const b = s(u.number), _ = u.locator && vt(u.locator, u.locatorLabel), w = [b, _ && _.label, _ && _.locator].join("\0"), S = c.get(w);
      c.set(w, { id: b, suppressAuthor: (S?.suppressAuthor ?? true) && !!u.suppressAuthor, ..._ });
    }
    return [...c.values()];
  }), l = a.map((o, c) => D(`cluster-${c}`, o, n.note ? c + 1 : 0)), f = r.rebuildProcessorState([...i, ...l], "text", []).slice(i.length).map(([, , o], c) => o === "[NO_PRINTED_FORM]" && T(e) && a[c].every((u) => u.suppressAuthor && !u.locator) ? "" : o), p = new Map(t.flat().map((o) => [s(o.number), o.number])), h = a.map((o, c) => (r.registry.citationreg.citationById[`cluster-${c}`]?.sortedItems ?? o.map((u) => [u])).map(([u]) => p.get(u.id)));
  return { labels: f, superscript: n.superscript, orders: h };
}
async function Zt(t, e) {
  return (await Wt(t, e)).map((n) => n.text);
}
async function Wt(t, e) {
  if (!t.length) return [];
  const n = await U(e), { engine: r, primer: i, idFor: s } = tt(t, e, n, false), a = new Set(t.map((h) => s(h.number)));
  r.rebuildProcessorState(i.length ? i : [D("references", K([...a]))], "text", []);
  const l = r.makeBibliography();
  if (!l) throw new Error(`The "${e}" citation style has no reference list.`);
  const [{ entry_ids: f }, p] = l;
  return p.flatMap((h, o) => {
    const [c] = f[o];
    return a.has(c) ? [{ text: h.trim(), sourceId: c }] : [];
  });
}
const Kt = (t, e) => t.map(({ source: n }) => O(n, e)), Ht = (t) => {
  const e = t.match(/^\[1\]\s*/);
  if (e) return { stripped: t.slice(e[0].length), format: (i) => `[${i}] ` };
  const n = t.match(/^1\.\s*/);
  if (n) return { stripped: t.slice(n[0].length), format: (i) => `${i}. ` };
  const r = t.match(/^1\)\s*/);
  return r ? { stripped: t.slice(r[0].length), format: (i) => `${i}) ` } : null;
}, Yt = async (t, e, n) => {
  if ($(t)) return j(t);
  try {
    const r = v(t);
    return et(await mt(r, e), n);
  } catch {
    return O(t, e);
  }
};
function et(t, e) {
  if (e) {
    const n = Ht(t);
    if (n) return n.format(e) + n.stripped;
  }
  return t;
}
const x = { inline: /* @__PURE__ */ new WeakMap(), reference: /* @__PURE__ */ new WeakMap() };
function nt(t, e) {
  if ($(t)) return null;
  const n = e ? x.inline : x.reference;
  let r = n.get(t);
  if (!r) {
    try {
      r = v(t, { inline: e });
    } catch {
      return null;
    }
    n.set(t, r);
  }
  return r;
}
async function te(t, e, n = []) {
  const r = await F(t, (a) => nt(a, false)), i = await gt(r.filter((a) => a !== null), e);
  let s = 0;
  return t.map((a, l) => {
    if ($(a)) return j(a);
    const f = r[l] ? i[s++] : null;
    try {
      if (f?.status === "fulfilled") return et(f.value, n[l]);
    } catch {
    }
    return O(a, e);
  });
}
function rt(t, e) {
  if (e !== void 0) {
    const n = e + 1, r = [/^\((\d+)\)$/, /^\[(\d+)\]$/, /^(\d+)$/, /^\((\d+),\)$/, /^\[(\d+),\]$/, /^\((\d+)\s*\)$/, /^\[\s*(\d+)\s*\]$/];
    for (const i of r) {
      const s = t.match(i);
      if (s) return t.replace(s[1], n.toString());
    }
  }
  return t;
}
const ee = async (t, e, n) => {
  if ($(t)) return t.printed_label ?? t.printed_identity?.printed_label ?? "";
  try {
    const r = v(t, { inline: true }), i = await dt(r, e);
    return rt(i, n);
  } catch {
    return k(t, e, n);
  }
};
async function ne(t, e, n) {
  const r = await F(t, (a) => nt(a, true)), i = await ht(r.filter((a) => a !== null), e);
  let s = 0;
  return t.map((a, l) => {
    if ($(a)) return a.printed_label ?? a.printed_identity?.printed_label ?? "";
    const f = r[l], p = f ? i[s++] : null;
    try {
      if (f && p?.status === "fulfilled") return rt(p.value, n[l]);
    } catch {
    }
    return k(a, e, n[l]);
  });
}
const re = async (t, e, n) => await Yt(t, e, n), ie = (t, e, n) => $(t) ? t.printed_label ?? t.printed_identity?.printed_label ?? "" : k(t, e, n);
export { te as a, ne as b, Zt as c, ie as d, Qt as e, re as f, Yt as g, Kt as h, ee as i, Wt as j, v as k, Jt as y };
