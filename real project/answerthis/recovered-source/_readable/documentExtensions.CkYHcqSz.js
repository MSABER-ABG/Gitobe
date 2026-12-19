import { R as Z1, a as Q1, A as eh, b as th, P as Ae, c as rh, e as Se, D as ke, f as at, N as pe, m as re, h as Gr, E as He, i as Fu, T as De, r as $u, j as ju, d as Wu, S as Ne, k as Uu, w as Wn, M as Pt, l as Sr, n as Kr, t as Ea, o as nh, p as _u, q as Vu, s as ih, u as Gu, v as sh, x as Ku, y as ah, z as oh, B as lh, C as uh, F as ch, G as dh, H as hh, I as fh, J as ph, K as mh, L as gh, O as vh, Q as bh, U as yh, V as wh, W as xh, X as Sh } from "./panelHighlights.DJRZwz_B.js";
import { r as oe, R as Oe } from "./utils.B3KshGJL.js";
import { D as La, i as fn, F as Be, c as Cn, S as st, h as kh, b as Ah } from "./editorHtml.CLLzYUMV.js";
import { u as Th, o as Mh, s as Ch, a as Eh, h as Lh } from "./floating-ui.react-dom.B3eOTRf6.js";
import { a as zh, e as Rh } from "./floating-ui.dom.BdpzZI4y.js";
import { fQ as xs, ee as Yu, f3 as Qn, g7 as Xu, g8 as Oh, g9 as vr, ga as Dh, gb as Ih, gc as z0, gd as Nh, ge as Ju, gf as R0, A as pn, e3 as Zu, fR as Vs, fT as Oo, fX as Ss, gg as Bh, fZ as Qu, g0 as ei, gh as Hh, gi as Ph, gj as ec, j as Do, fh as qh, gk as Fh } from "./index.B4KJdnIm.js";
import { c as $h, d as jh, y as Wh, e as Uh, h as _h } from "./index.CtSKYQ5H.js";
import { h as O0, q as Vh, l as Gh, u as Kh, P as Gs, v as Ks } from "./authoredBibliography.DvGhVVQ-.js";
import { p as Yh } from "./marked.esm.GpjnAP1l.js";
import { C as Io, s as Xh, p as No } from "./groupStudyCitations.3Yf-BshB.js";
import { C as tc } from "./csl.CViJECC5.js";
import "./index.Ctls2Ctb.js";
import { a as ks, s as Zr } from "./onboardingSession.BvFeQ556.js";
import { R as Jh, r as Zh } from "./vendor.GQQ2lcjK.js";
function Qh(t9) {
  const e = /* @__PURE__ */ new Map();
  return t9.descendants((r) => {
    if (r.type.name === "citation") for (const n of xs(r.attrs.sourceInfo, r.attrs.printedMembers)) e.has(n.id) || e.set(n.id, n);
  }), e;
}
function D0(t9, e = Qh(t9), r = 0) {
  const n = document.implementation.createHTMLDocument();
  return n.body.appendChild(La.fromSchema(t9.type.schema).serializeFragment(t9.slice(r).content, { document: n })), n.body.querySelectorAll("[data-bibliography], [data-footnotes]").forEach((i) => i.remove()), O0(n.body, e);
}
function ef(t9) {
  return Array.from(t9.rows).some((r, n) => Array.from(r.cells).some((i) => i.rowSpan !== 1 || i.colSpan !== 1 || i.tagName !== (n === 0 ? "TH" : "TD") || Array.from(i.children).filter((s) => /^(P|DIV)$/.test(s.tagName)).length > 1 || !!i.querySelector("table, pre, ul, ol, blockquote, h1, h2, h3, h4") || Array.from(i.querySelectorAll("[data-math-inline], [data-math-block]")).some((s) => !s.closest("code, pre") && (s.hasAttribute("data-math-block") || /[\r\n]/.test(decodeURIComponent(s.getAttribute("data-latex") || ""))))));
}
const zn = "citation", tf = "data-section-content";
function rc(t9) {
  const e = t9.getAttribute("data-citation");
  if (!e) return null;
  let r;
  try {
    r = JSON.parse(decodeURIComponent(e));
  } catch (a) {
    return console.warn(`Unreadable citation data (${a instanceof Error ? a.name : "unknown error"})`), null;
  }
  const n = t9.getAttribute("data-chunk-id"), i = t9.getAttribute(tf), s = Array.isArray(r?.sections) ? r.sections : [];
  return !n || !i || s.some((a) => a.id === n) ? r : { ...r, sections: [...s, { id: n, name: "", content: i }] };
}
function rf(t9, e, r) {
  if (!t9.sections?.some((i) => i.id === e)) return t9;
  const n = /* @__PURE__ */ new Set([e, ...r?.split(" ") ?? []]);
  return { ...t9, sections: t9.sections?.filter((i) => n.has(i.id)), chunk_ids: t9.chunk_ids?.filter((i) => n.has(i)) };
}
const nc = ["id", "sections", "chunk_ids"], Vg = (t9) => Object.fromEntries(nc.filter((e) => e in t9).map((e) => [e, t9[e]])), ic = (t9) => Object.keys(t9).every((e) => nc.includes(e)), nf = "Missing source", sf = (t9) => Yu(Yh(t9, { async: false })), Gg = (t9) => ic(t9) ? nf : Yu(t9.title) || (t9.content_kind === "as_printed_reference" ? sf(t9.raw_text ?? "") : ""), Kg = (t9) => t9.sourceInfo?.sections?.find((e) => e.id === t9.chunkId)?.content ?? "", I0 = { sourceInfo: { default: null, parseHTML: rc, renderHTML: (t9) => ({ "data-citation": t9.sourceInfo ? encodeURIComponent(JSON.stringify(rf(t9.sourceInfo, t9.chunkId, t9.citationGroup))) : null }) }, citationNumber: { default: 1, parseHTML: (t9) => parseInt(t9.getAttribute("data-citation-number") || "1"), renderHTML: (t9) => ({ "data-citation-number": t9.citationNumber }) }, citationStyle: { default: "apa", parseHTML: (t9) => t9.getAttribute("data-citation-style") || "apa", renderHTML: (t9) => ({ "data-citation-style": t9.citationStyle }) }, chunkId: { default: null, parseHTML: (t9) => t9.getAttribute("data-chunk-id"), renderHTML: (t9) => ({ "data-chunk-id": t9.chunkId }) }, citationGroup: { default: null, parseHTML: (t9) => t9.getAttribute(Io), renderHTML: (t9) => ({ [Io]: t9.citationGroup }) }, citationMode: { default: null, parseHTML: (t9) => t9.getAttribute("data-citation-mode"), renderHTML: (t9) => ({ "data-citation-mode": t9.citationMode }) }, citationLocator: { default: null, parseHTML: (t9) => t9.getAttribute("data-citation-locator"), renderHTML: (t9) => ({ "data-citation-locator": t9.citationLocator }) }, citationLocatorLabel: { default: null, parseHTML: (t9) => t9.getAttribute("data-citation-locator-label"), renderHTML: (t9) => ({ "data-citation-locator-label": t9.citationLocatorLabel }) } }, af = Object.keys(I0);
function Yg(t9, e, r) {
  const n = t9.createElement("span");
  n.className = zn, n.setAttribute("data-source-id", e.sourceInfo.id);
  for (const i of af) {
    const s = I0[i].renderHTML({ ...e, citationStyle: e.citationStyle ?? "apa", citationNumber: e.citationNumber ?? 1 });
    for (const [a, o] of Object.entries(s)) o != null && n.setAttribute(a, String(o));
  }
  return n.textContent = r, n;
}
async function za(t9, e, r = $h) {
  const n = /* @__PURE__ */ new Map();
  t9.querySelectorAll("[data-citation]").forEach((h) => {
    if (h.closest("code, pre, [data-bibliography]")) return;
    const p = rc(h);
    if (!p) throw new Error("A citation in this document has unreadable data");
    p.id && n.set(p.id, p);
  });
  const i = t9.cloneNode(true);
  i.querySelectorAll("[data-bibliography]").forEach((h) => h.remove());
  const { sourceNumbers: s, hasBibliography: a } = O0(i, n);
  a || t9.querySelectorAll("[data-source-id][data-citation-number]").forEach((h) => {
    const p = h.getAttribute("data-source-id"), g = Number(h.getAttribute("data-citation-number"));
    n.has(p) && Number.isSafeInteger(g) && g > 0 && s.set(p, g);
  });
  const o = /* @__PURE__ */ new Set(), u = [...n.values()].filter((h) => {
    const p = s.get(h.id);
    return o.has(p) ? false : (o.add(p), true);
  }).map((h) => ({ source: h, number: s.get(h.id) ?? 1 })).sort((h, p) => h.number - p.number), c = await r(u, e);
  return `<h2>${Xu(e)}</h2>${c.map((h) => `<p>${Qn(h)}</p>`).join("")}`;
}
const of = (t9) => `<div data-bibliography="" data-citation-style="${t9.replace(/[^a-z0-9-]/gi, "")}"></div>`;
async function Xg(t9, e, r, n = {}) {
  const i = /* @__PURE__ */ new Map(), s = (c, h) => {
    let p = `ANSWERTHISWRITINGNODE${i.size}TOKEN`;
    for (; t9.body.textContent?.includes(p); ) p += "X";
    i.set(p, h), c.replaceWith(t9.createTextNode(p));
  };
  for (const c of n.skipBibliography ? [] : [...t9.querySelectorAll("[data-bibliography]")]) {
    const h = t9.querySelector("[data-citation][data-citation-style]")?.getAttribute("data-citation-style") || c.getAttribute("data-citation-style") || "apa";
    if (!n.renderBibliography && (e === void 0 || e === "markdown")) s(c, `

${of(h)}

`);
    else {
      const p = await za(t9.body, h);
      s(c, `

${await r(p)}

`);
    }
  }
  const a = (c) => {
    for (const [h, p] of i) c = c.split(h).join(p);
    return c;
  };
  if (n.skipFootnotes) return a;
  const o = /* @__PURE__ */ new Map();
  (n.footnoteContext ?? t9).querySelectorAll("[data-footnote-definition]").forEach((c) => {
    const h = c.getAttribute("data-footnote-definition");
    o.set(h, [...o.get(h) ?? [], c.innerHTML]);
  });
  const l = /* @__PURE__ */ new Map();
  t9.querySelectorAll("[data-footnote-id]").forEach((c) => {
    if (c.closest("code, pre")) return;
    const h = c.getAttribute("data-footnote-id");
    if (!o.has(h)) throw new Error(`Footnote ${h} has no definition.`);
    l.has(h) || l.set(h, l.size + 1);
    const p = String(n.footnoteContext ? h : l.get(h)), g = c.closest("table"), y = Qn(p);
    s(c, g && ef(g) ? `<sup data-footnote-id="${y}" data-footnote-number="${y}">${y}</sup>` : `[^${p}]`);
  });
  const u = [];
  for (const [c, h] of l) {
    const p = o.get(c), g = await r(p.join("<br>"));
    u.push(`[^${n.footnoteContext ? c : h}]: ${g.trim().replace(/\n/g, `
    `)}`);
  }
  return t9.querySelectorAll("[data-footnotes], [data-footnote-definition]").forEach((c) => c.remove()), (c) => {
    for (const [h, p] of i) c = c.split(h).join(p);
    return `${c.trim().replace(/\n{3,}/g, `

`)}${u.length ? `

${u.join(`

`)}` : ""}`;
  };
}
function Jg(t9, e) {
  const r = fn(t9), n = fn(e), i = new Set([...n.querySelectorAll("[data-footnote-definition]")].map((s) => s.getAttribute("data-footnote-definition")));
  return r.querySelectorAll("[data-footnote-definition]").forEach((s) => {
    i.has(s.getAttribute("data-footnote-definition")) && s.remove();
  }), r.querySelectorAll("[data-footnotes]").forEach((s) => {
    s.children.length || s.remove();
  }), r.body.innerHTML;
}
const Ei = "data-source-url-literal";
function Zg(t9) {
  const e = Qn(t9).replace(/[\\`*_\[\]|$]/g, (r) => `&#${r.charCodeAt(0)};`).replace(/\bwww\./gi, (r) => `${r.slice(0, -1)}&#46;`);
  return `<span ${Ei}="true">${e}</span>`;
}
const sc = new RegExp(`^${Oh}$`), lf = /^citation_[0-9a-z]{6,}$/, uf = /^citation_([0-9a-z]{6,}|[0-9a-f]{5})$/, cf = /^citation_(?:[0-9a-f]{5}|[0-9a-f]{8})$/;
function Ra(t9) {
  const e = t9.trim();
  return lf.test(e) && !cf.test(e);
}
function df(t9) {
  return sc.test(t9.trim());
}
function hf(t9) {
  return uf.test(t9.trim()) || sc.test(t9.trim());
}
function Qg(t9) {
  const e = t9.chunk_ids?.find((i) => Ra(i));
  if (e) return e;
  const r = t9.sections?.find((i) => Ra(i.id))?.id;
  if (r) return r;
  const n = t9.sections?.[0]?.id;
  return n && hf(n) ? n : null;
}
async function e8(t9, e, r) {
  if (!t9) return null;
  const n = new TextEncoder(), i = await crypto.subtle.digest("SHA-256", n.encode(t9));
  return `citation_${Array.from(new Uint8Array(i)).map((o) => o.toString(16).padStart(2, "0")).join("").slice(0, 5)}`;
}
const ff = [{ label: "Geist", value: "Geist" }, { label: "Manrope", value: "Manrope" }, { label: "Arial", value: "Arial" }, { label: "Georgia", value: "Georgia" }, { label: "Times New Roman", value: "Times New Roman" }, { label: "Courier New", value: "Courier New" }], pf = [{ label: "12", value: "12px" }, { label: "14", value: "14px" }, { label: "16", value: "16px" }, { label: "18", value: "18px" }, { label: "24", value: "24px" }, { label: "32", value: "32px" }], mf = new Map(ff.map((t9) => [t9.value.toLowerCase(), t9.value])), gf = new Set(pf.map((t9) => t9.value));
function vf(t9) {
  const e = t9.trim();
  return /^(['"]).*\1$/.test(e) ? e.slice(1, -1) : e;
}
function t8(t9) {
  if (!t9) return null;
  const e = vf(t9.split(",")[0]);
  return mf.get(e.toLowerCase()) ?? null;
}
function ac(t9) {
  const e = t9?.trim().toLowerCase();
  return e && gf.has(e) ? e : null;
}
function wr(t9) {
  if (typeof t9.renderedLabel == "string" && t9.renderedLabel) return t9.renderedLabel;
  if (vr(t9)) return Dh(t9);
  const e = (t9.citationStyle || "apa").toLowerCase();
  if (!t9.sourceInfo) return `[${t9.citationNumber}]`;
  const r = jh(t9.sourceInfo, e, t9.citationNumber - 1);
  if (Ih(e)) return Vh(r, t9.citationMode === "year_only", t9.citationLocator, t9.citationLocatorLabel);
  const n = t9.citationMode === "year_only" ? Wh(r, t9.sourceInfo) : r;
  return t9.citationLocator ? bf(n, Gh(t9.citationLocator, t9.citationLocatorLabel)) : n;
}
const bf = (t9, e) => /[)\]]$/.test(t9) ? `${t9.slice(0, -1)}, ${e}${t9.slice(-1)}` : t9, Oa = /* @__PURE__ */ new WeakMap();
function Pi(t9, e) {
  e ? Oa.set(t9, e) : Oa.delete(t9);
}
const qi = (t9) => Oa.get(t9);
function N0(t9, e, r) {
  const n = qi(t9);
  if (!n || r) return e;
  const i = new Map(n.map((s, a) => [s, a + 1]));
  for (const s of e.keys()) i.has(s) || i.set(s, i.size + 1);
  return i;
}
function r8(t9, e) {
  const r = qi(t9);
  if (!r) return true;
  const n = new Set(r), i = [...e.citations.map(({ pos: a, sourceKey: o }) => ({ pos: a, ids: [o] })), ...e.printed.map(({ pos: a, node: o }) => ({ pos: a, ids: xs(o.attrs.sourceInfo, o.attrs.printedMembers).map((l) => l.id).filter((l) => n.has(l)) }))].sort((a, o) => a.pos - o.pos);
  return [...new Set(i.flatMap(({ ids: a }) => a))].every((a, o) => r[o] === a);
}
function oc(t9) {
  return Ra(t9.id) ? typeof t9.content == "string" && !!t9.content.trim() : df(t9.id) && t9.reference_only === true && t9.content === "";
}
function yf(t9) {
  return t9.chunk_ids?.find((e) => t9.sections?.some((r) => r.id === e && oc(r)));
}
function Li(t9, e) {
  const r = e ?? yf(t9);
  if (!r || !t9.sections?.some((n) => n.id === r && oc(n))) throw new Error("Citation preparation returned an invalid source");
  return { source: t9, chunkId: r };
}
function lc(t9, e) {
  const r = [...t9.sections || [], ...e.sections || []];
  return { sections: [...new Map(r.map((n) => [n.id, n])).values()], chunk_ids: [.../* @__PURE__ */ new Set([...t9.chunk_ids || [], ...e.chunk_ids || []])] };
}
function n8(t9, e) {
  return t9 ? { ...Nh(t9, e), ...lc(t9, e) } : e;
}
function B0(t9, e) {
  const r = [...t9.citation_source_ids ?? [], ...e.citation_source_ids ?? []];
  return e.citation_source_ids?.length && e.id !== t9.id && r.push(e.id), r.length ? { citation_source_ids: [...new Set(r)].filter((n) => n !== t9.id) } : {};
}
function uc(t9, e) {
  if (t9 && t9.id !== e.id) throw new Error("Citation source does not match its paper");
  return t9 ? { ...t9, ...B0(t9, e), article_integrity: z0(t9.article_integrity, e.article_integrity, t9), sections: e.sections, chunk_ids: e.chunk_ids } : e;
}
function wf(t9, e) {
  if (!t9 || !e) return t9 ?? e;
  if (t9.id !== e.id) throw new Error("Citation source does not match its paper");
  return { ...t9, ...B0(t9, e), article_integrity: z0(t9.article_integrity, e.article_integrity, t9), ...lc(t9, e) };
}
function xf(t9, e) {
  const r = new Set([t9.id, ...t9.citation_source_ids ?? []].filter(Boolean));
  return [e.id, ...e.citation_source_ids ?? []].some((n) => n && r.has(n)) ? true : Xh(t9, e) ? !!(No(t9) && No(e)) || !!(t9.author?.trim() && e.author?.trim()) : false;
}
function cc(t9, e) {
  const r = t9 instanceof Map ? t9 : new Map(Object.entries(t9 ?? {}));
  return r.get(e.id) ?? [...r.values()].find((n) => xf(n, e));
}
function dc(t9, e, r, n = false) {
  if (!t9 || t9.id === e.id) return { source: uc(t9, e), chunkId: r };
  Li(e, r);
  const i = e.sections.find((o) => o.id === r), s = n ? Li({ ...t9, chunk_ids: t9.chunk_ids ?? t9.sections?.map((o) => o.id) }).chunkId : void 0, a = n ? t9.sections?.find((o) => o.id === s) : t9.sections?.find((o) => o.content === i.content && !!o.reference_only == !!i.reference_only);
  if (!a) throw new Error("This passage is not available under the cited paper. Cite the recorded paper again.");
  return Li({ ...t9, ...B0(t9, e), article_integrity: z0(t9.article_integrity, e.article_integrity, t9), sections: [a], chunk_ids: [a.id] }, a.id);
}
function hc(t9, e, r, n = "apa", i = []) {
  const s = /* @__PURE__ */ new Map(), a = (c) => s.set(c.id, wf(s.get(c.id), c));
  t9.descendants((c) => {
    c.type.name === "citation" && xs(c.attrs.sourceInfo, c.attrs.printedMembers).forEach(a);
  });
  for (const c of i) a(c.sourceInfo);
  const o = dc(cc(s, e), e, r), l = o.source;
  s.set(l.id, l);
  const u = D0(t9, s);
  return { sourceInfo: l, citationNumber: N0(t9, u.sourceNumbers, u.hasBibliography).get(l.id), citationStyle: n.toLowerCase(), chunkId: o.chunkId };
}
function cn(t9, e) {
  if (Pi(t9.doc, qi(t9.before)), !e) {
    const n = D0(t9.doc);
    e = N0(t9.doc, n.sourceNumbers, n.hasBibliography);
  }
  const r = e;
  return t9.doc.descendants((n, i) => {
    const s = r.get(n.attrs.sourceInfo?.id);
    n.type.name === "citation" && s !== void 0 && n.attrs.citationNumber !== s && t9.setNodeMarkup(i, void 0, { ...n.attrs, citationNumber: s });
  }), Pi(t9.doc, qi(t9.before)), t9;
}
const fc = "[ \\t]*,?[ \\t]*", H0 = new RegExp(`^${fc}$`), Bo = /* @__PURE__ */ new WeakMap();
function Sf(t9) {
  let e = Bo.get(t9);
  return e === void 0 && (e = Kh(t9.textContent), Bo.set(t9, e)), e;
}
function As(t9) {
  const e = [], r = [];
  let n = "apa", i = 1 / 0;
  return t9.descendants((s, a) => {
    if (!s.isTextblock) return true;
    i === 1 / 0 && Sf(s) && (i = a);
    let o, l = "";
    return s.forEach((u, c) => {
      const h = u.type.name === "citation", p = h ? u.attrs.sourceInfo : null;
      h && vr(u.attrs) ? (r.push({ pos: a + 1 + c, node: u }), o = void 0) : p?.id ? (e.length || (n = u.attrs.citationStyle), (!o || !H0.test(l)) && e.push(o = { positions: [], nodes: [], sources: [] }), o.positions.push(a + 1 + c), o.nodes.push(u), o.sources.push(p), l = "") : u.isText ? l += u.text : o = void 0;
    }), false;
  }), { runs: e, printed: r, style: n, bibliographyFrom: i };
}
function pc(t9) {
  return JSON.stringify(t9.map(({ attrs: e }) => [e.citationOccurrence, e.sourceInfo?.id, e.chunkId, e.citationMode, e.citationLocator, e.citationLocatorLabel]));
}
function P0(t9) {
  return t9.every((e) => typeof e.attrs.renderedLabel == "string") && !!t9[0]?.attrs.renderedLabel && t9[0].attrs.renderedCluster === pc(t9);
}
function i8(t9, e) {
  for (const { nodes: r, positions: n } of As(t9.doc).runs) {
    if (!n.every((s) => e.has(s))) continue;
    const i = pc(r);
    r.forEach((s, a) => t9.setNodeMarkup(n[a], void 0, { ...s.attrs, renderedCluster: a === 0 ? i : null }));
  }
}
function kf(t9) {
  for (const { nodes: e, positions: r } of As(t9.doc).runs) P0(e) || e.forEach((n, i) => {
    n.attrs.renderedLabel === null && n.attrs.renderedCluster === null || t9.setNodeMarkup(r[i], void 0, { ...n.attrs, renderedLabel: null, renderedHtml: null, renderedStyle: null, renderedCluster: null, citationCluster: null });
  });
  return t9;
}
const Ho = /* @__PURE__ */ new WeakMap();
function Af(t9) {
  let e = Ho.get(t9);
  return e || (e = `${t9.id}~${Ju(JSON.stringify(t9))}`, Ho.set(t9, e)), e;
}
const mc = /* @__PURE__ */ new WeakMap(), gc = (t9) => mc.get(t9), vc = (t9) => {
  const e = /* @__PURE__ */ new Map();
  for (const r of t9.runs) for (const n of r.sources) e.has(n.id) || e.set(n.id, n);
  for (const { node: r } of t9.printed) for (const n of xs(r.attrs.sourceInfo, r.attrs.printedMembers)) e.has(n.id) || e.set(n.id, n);
  return e;
};
function ui(t9) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t9.runs) r.nodes.forEach((n, i) => {
    const s = r.sources[i].id;
    e.has(s) || e.set(s, n.attrs.citationNumber);
  });
  return e;
}
function Po(t9, e) {
  const r = vc(e);
  if (e.bibliographyFrom === 1 / 0) return O0(document.createElement("div"), r);
  const n = t9.resolve(e.bibliographyFrom);
  return D0(t9, r, n.depth ? n.before(1) : 0);
}
function Tf(t9) {
  let e = -1;
  return t9.steps.forEach((r, n) => {
    !(r instanceof Z1) && !(r instanceof Q1) && !(r instanceof eh) && !(r instanceof th) && (e = 1 / 0);
    const i = t9.mapping.slice(n + 1);
    r.getMap().forEach((s, a, o, l) => {
      e = Math.max(e, i.map(l));
    });
  }), e;
}
function Mf(t9, e, r, n, i, s = "derived") {
  if (s === "kept") return { numbers: ui(e), hasBibliography: n?.hasBibliography ?? false };
  if (!n || !i) {
    const u = Po(t9, e);
    return u.hasBibliography ? { numbers: u.sourceNumbers, hasBibliography: true } : { numbers: ui(e), hasBibliography: false };
  }
  if (s === "renumbered") return { numbers: n.numbers, hasBibliography: n.hasBibliography };
  const a = r !== n.readingOrder, o = n.bibliographyFrom === 1 / 0 ? 1 / 0 : i.mapping.map(n.bibliographyFrom, -1);
  if (!a && Tf(i) < Math.min(e.bibliographyFrom, o)) return n.hasBibliography ? { numbers: n.numbers, hasBibliography: true } : { numbers: ui(e), hasBibliography: false };
  const l = Po(t9, e);
  return { numbers: a || l.hasBibliography || n.hasBibliography ? l.sourceNumbers : ui(e), hasBibliography: l.hasBibliography };
}
function qo(t9, e, r, n = "derived") {
  const i = As(t9), s = [...vc(i).keys()].join(`
`), a = Mf(t9, i, s, e, r, n), { hasBibliography: o } = a, l = N0(t9, a.numbers, o), u = { citations: [], byPos: /* @__PURE__ */ new Map(), clusters: [], printed: i.printed, style: i.style, numbers: l, hasBibliography: o, bibliographyFrom: i.bibliographyFrom, key: "", readingOrder: s };
  return i.runs.forEach((c, h) => {
    const p = c.sources.map((g, y) => {
      const S = c.nodes[y].attrs;
      return { source: g, number: l.get(g.id) ?? S.citationNumber, ...S.citationMode === "year_only" && { suppressAuthor: true }, ...S.citationLocator && { locator: S.citationLocator, ...S.citationLocatorLabel && { locatorLabel: S.citationLocatorLabel } } };
    });
    u.clusters.push({ id: h, positions: c.positions, nodes: c.nodes, entries: p }), c.nodes.forEach((g, y) => {
      const S = { pos: c.positions[y], node: g, number: p[y].number, clusterId: h, placeInCluster: y, sourceKey: c.sources[y].id };
      u.citations.push(S), u.byPos.set(S.pos, S), mc.set(g, { index: u, citation: S });
    });
  }), u.key = Ju([i.style, ...u.clusters.map(({ entries: c }) => c.map((h) => JSON.stringify([Af(h.source), h.number, !!h.suppressAuthor, h.locator ?? null, h.locatorLabel ?? null])).join(",")), i.printed.map(({ node: c }) => c.attrs.sourceInfo?.id ?? c.attrs.printedLabel).join(",")].join(`
`)), u;
}
function s8(t9, e, r) {
  return t9.clusters.find(({ positions: n, nodes: i }) => {
    const s = n[0], a = n[n.length - 1] + i[i.length - 1].nodeSize, [o, l] = r < s ? [r, s] : r > a ? [a, r] : [r, r];
    if (!e.resolve(o).sameParent(e.resolve(l))) return false;
    let u = true;
    return e.nodesBetween(o, l, (c) => {
      c.isInline && !c.isText && (u = false);
    }), u && H0.test(e.textBetween(o, l));
  });
}
const Cf = 50, fr = /* @__PURE__ */ new Map();
function Ef(t9, e) {
  fr.delete(t9.key), fr.set(t9.key, e);
  for (const r of fr.keys()) {
    if (fr.size <= Cf) break;
    fr.delete(r);
  }
}
const Lf = (t9) => !t9.clusters.length || fr.has(t9.key);
function bc(t9, e) {
  const r = fr.get(t9.key);
  return r && { label: r.labels[e], superscript: r.superscript };
}
function zf(t9, e) {
  const r = t9.clusters[e], n = r.entries.map((a, o) => o), i = fr.get(t9.key)?.orders?.[e];
  if (!i) return n;
  const s = (a) => {
    const o = i.indexOf(r.entries[a].number);
    return o < 0 ? i.length : o;
  };
  return n.sort((a, o) => s(a) - s(o) || a - o);
}
function Da(t9, e) {
  const r = t9.clusters[e.clusterId];
  if (P0(r.nodes)) return { text: e.node.attrs.renderedLabel, committed: true, ...typeof e.node.attrs.renderedHtml == "string" && { html: e.node.attrs.renderedHtml }, ...typeof e.node.attrs.citationCluster == "string" && { works: e.node.attrs.citationCluster.split(" ") }, superscript: false };
  const n = bc(t9, e.clusterId);
  return n ? { text: e.placeInCluster ? "" : n.label, ...!e.placeInCluster && r.nodes.length > 1 && { works: [...new Set(zf(t9, e.clusterId).map((i) => r.entries[i].source.id))] }, superscript: n.superscript } : { text: wr({ ...e.node.attrs, renderedLabel: null, citationNumber: e.number }), superscript: false };
}
function Un(t9, e) {
  if (typeof e == "number") {
    const n = t9?.byPos.get(e);
    return n ? Da(t9, n) : { text: "", superscript: false };
  }
  const r = gc(e);
  return r ? Da(r.index, r.citation) : { text: wr(e.attrs), superscript: false };
}
function q0(t9, e) {
  const r = gc(t9);
  if (!r) return wr(t9.attrs);
  const { index: n, citation: i } = r, s = n.clusters[i.clusterId];
  if (s.nodes.every((o) => e.has(o))) return Da(n, i).text;
  const a = P0(s.nodes) && s.nodes.every((o) => o.attrs.renderedLabel);
  return wr({ ...t9.attrs, ...!a && { renderedLabel: null }, citationNumber: i.number });
}
function a8(t9, e, r, n) {
  let i = "";
  return t9.nodesBetween(e, r, (s, a) => (s.isText ? i += s.text.slice(Math.max(0, e - a), r - a) : s.type.name === "citation" ? i += Un(n, n?.byPos.has(a) ? a : s).text : s.isTextblock && i && (i += `
`), true)), i;
}
const pr = (t9, e) => e.styleLocked, yc = (t9) => R0(true, t9.savedStyle, t9.savedStyle);
function Fo(t9, e, r) {
  return vr(t9) || !r.styleLocked ? t9 : yc(r) ? { ...t9, citationStyle: r.savedStyle } : null;
}
const Ia = (t9) => t9.literalLabel ?? wr(t9);
function Rf(t9, e) {
  const r = R0(true, e, e), n = [];
  t9.doc.descendants((i, s) => {
    i.type.name === "citation" && !vr(i.attrs) && n.push({ node: i, pos: s });
  });
  for (const { node: i, pos: s } of n.reverse()) if (r) (i.attrs.citationStyle !== e || i.attrs.documentStyle !== e) && t9.setNodeMarkup(s, void 0, { ...i.attrs, citationStyle: e, documentStyle: e });
  else {
    const a = Ia(i.attrs);
    t9.replaceWith(s, s + i.nodeSize, a ? t9.doc.type.schema.text(a) : []);
  }
  return t9;
}
function Of(t9) {
  try {
    const e = JSON.parse(decodeURIComponent(t9.getAttribute("data-printed-members") || "[]"));
    return Array.isArray(e) ? e : [];
  } catch {
    return [];
  }
}
const Df = { ...Object.fromEntries(Object.entries({ citationOccurrence: "data-citation-occurrence", renderedLabel: "data-rendered-label", renderedHtml: "data-rendered-html", renderedStyle: "data-rendered-style", renderedCluster: "data-rendered-cluster" }).map(([t9, e]) => [t9, { default: null, parseHTML: (r) => {
  const n = r.getAttribute(e);
  return n !== null && t9 === "renderedHtml" ? decodeURIComponent(n) : n;
}, renderHTML: (r) => typeof r[t9] == "string" ? { [e]: t9 === "renderedHtml" ? encodeURIComponent(r[t9]) : r[t9] } : {} }])), pendingCitationOccurrence: { default: null, rendered: false }, citationCluster: { default: null, parseHTML: (t9) => t9.getAttribute("data-citation-cluster"), rendered: false }, literalLabel: { default: null, parseHTML: (t9) => t9.textContent, rendered: false }, documentStyle: { default: null, rendered: false }, asPrinted: { default: false, parseHTML: (t9) => t9.getAttribute("data-as-printed") === "true", renderHTML: (t9) => t9.asPrinted ? { "data-as-printed": "true", "data-type": "citation" } : {} }, printedLabel: { default: null, parseHTML: (t9) => t9.hasAttribute("data-as-printed") ? t9.getAttribute("data-printed-label") ?? t9.textContent : null, renderHTML: (t9) => t9.asPrinted ? { "data-printed-label": t9.printedLabel } : {} }, printedHtml: { default: null, parseHTML: (t9) => t9.hasAttribute("data-as-printed") ? t9.hasAttribute("data-printed-html") ? decodeURIComponent(t9.getAttribute("data-printed-html")) : t9.innerHTML : null, renderHTML: (t9) => typeof t9.printedHtml == "string" ? { "data-printed-html": encodeURIComponent(t9.printedHtml) } : {} }, printedMembers: { default: [], parseHTML: Of, renderHTML: (t9) => t9.printedMembers?.length ? { "data-printed-members": encodeURIComponent(JSON.stringify(t9.printedMembers)) } : {} } }, If = /[\p{L}\p{N}]/u, dn = "\uFFFC";
function Nf(t9, e) {
  const r = new Map(As(t9).runs.flatMap((i) => i.positions.map((s, a) => [s, { run: i, place: a }]))), n = new Set(e);
  return e.flatMap((i) => {
    const s = t9.nodeAt(i);
    if (s?.type.name !== "citation") return [];
    const a = i + s.nodeSize, o = r.get(i);
    if (!o) return [{ from: i, to: a }];
    const { run: l, place: u } = o;
    return l.positions.slice(0, u).some((c) => !n.has(c)) ? [{ from: l.positions[u - 1] + l.nodes[u - 1].nodeSize, to: a }] : [{ from: i, to: l.positions[u + 1] ?? a }];
  });
}
function Bf(t9) {
  return [...t9].sort((r, n) => r.from - n.from).reduce((r, n) => {
    const i = r[r.length - 1];
    return i && n.from <= i.to ? i.to = Math.max(i.to, n.to) : r.push({ ...n }), r;
  }, []);
}
function Hf(t9, { from: e, to: r }) {
  const n = t9.resolve(e), i = t9.resolve(r), s = n.parent.textBetween(0, n.parentOffset, "", dn), a = i.parent.textBetween(i.parentOffset, i.parent.content.size, "", dn), o = a.charAt(0);
  return s.endsWith(" ") && !If.test(o) && o !== dn ? { from: e - 1, to: r } : !s && a.startsWith(" ") ? { from: e, to: r + 1 } : { from: e, to: r };
}
const Pf = new RegExp(`^[ \\t]*${dn}(?:${fc}${dn})*[ \\t]*$`);
function wc(t9) {
  const e = t9.textBetween(0, t9.size, "", (r) => r.type.name === "citation" ? dn : "\0");
  return Pf.test(e);
}
function xc(t9, e, r) {
  if (!t9.resolve(e).sameParent(t9.resolve(r)) || !wc(t9.slice(e, r).content)) return null;
  const n = [];
  return t9.nodesBetween(e, r, (i, s) => {
    i.type.name === "citation" && n.push(s);
  }), n;
}
function F0(t9, e) {
  const r = Bf(Nf(t9.doc, e)).map((n) => Hf(t9.doc, n));
  for (const { from: n, to: i } of r.reverse()) t9.delete(n, i);
  return t9;
}
const $o = /* @__PURE__ */ new Set();
function Sc(t9) {
  console.error(t9), !$o.has(t9.style) && ($o.add(t9.style), pn.warning(`Couldn't load the "${t9.style}" citation style, so citations use a simplified format. Reload the page to try again.`));
}
const kc = (t9) => t9.type.spec.copyText?.(t9), Ac = (t9) => Object.entries(t9.nodes).filter(([, e]) => e.spec.copyText).map(([e]) => e);
function Tc(t9, e) {
  const r = { from: 0, to: t9.content.size }, n = [], i = (s) => Tc(s, e).replace(/\s*\n\s*/g, " ");
  return t9.descendants((s, a, o, l) => {
    const u = e[s.type.name];
    if (s.type.name === "table") {
      const c = [];
      return s.forEach((h) => {
        const p = [];
        h.forEach((g) => p.push(i(g))), c.push(p.join("	"));
      }), n.push(c.join(`
`)), false;
    }
    if (u) return n.push(u({ node: s, pos: a, parent: o, index: l, range: r })), false;
    if (s.isTextblock) {
      let c = "";
      return s.descendants((h, p, g, y) => {
        const S = e[h.type.name];
        return S ? c += S({ node: h, pos: a + 1 + p, parent: g, index: y, range: r }) : h.isText && (c += h.text), !S;
      }), n.push(c), false;
    }
    return s.isText && n.push(s.text ?? ""), true;
  }), n.join(`

`);
}
const qf = "labels", Mc = "citationRecords", Na = "citationSourceOrder";
function Ff(t9, e) {
  const r = t9.tr;
  for (const { pos: n, node: i } of mr(t9).citations) {
    const s = i.attrs.sourceInfo, a = s && e[s.id];
    a && ic(s) && r.setNodeMarkup(n, void 0, { ...i.attrs, sourceInfo: uc(a, s) });
  }
  return r.docChanged ? r.setMeta("addToHistory", false) : null;
}
const jo = "renumbered", Cc = "kept", cr = new Ae("citationIndex"), $f = (t9) => t9.setMeta(cr, Cc), mr = (t9) => cr.getState(t9)?.index, Ba = /* @__PURE__ */ new WeakMap();
function jf(t9) {
  return t9.isDestroyed ? Promise.resolve() : Ba.get(t9.view)?.() ?? Promise.resolve();
}
const Wf = /[ \u00a0]+$/;
function Wo(t9, e) {
  const r = [], n = /* @__PURE__ */ new Set();
  for (const i of t9.citations) {
    const { text: s, html: a, superscript: o } = Un(t9, i.pos);
    i.placeInCluster && !s && n.add(i.pos), r.push(ke.node(i.pos, i.pos + i.node.nodeSize, {}, { citationLabel: true, label: s, ...a !== void 0 && { html: a }, superscript: o }));
  }
  for (const i of t9.clusters) {
    const s = bc(t9, i.id), [a] = i.positions, o = s?.superscript && e.resolve(a).nodeBefore, l = o && o.isText && Wf.exec(o.text);
    l && r.push(ke.inline(a - l[0].length, a, { class: "citation-cluster-gap" })), i.positions.slice(1).forEach((u, c) => {
      const h = i.positions[c] + i.nodes[c].nodeSize;
      h < u && n.has(u) && r.push(ke.inline(h, u, { class: "citation-cluster-gap" }));
    });
  }
  return at.create(e, r);
}
const Ec = (t9) => {
  const e = /* @__PURE__ */ new Set();
  return t9.descendants((r) => {
    r.type.name === "citation" && e.add(r);
  }), e;
};
function $0(t9, e) {
  const r = [];
  return t9.forEach((n) => {
    if (!n.isTextblock) {
      r.push(n.isLeaf ? n : n.copy($0(n.content, e)));
      return;
    }
    const i = [];
    n.forEach((s, a, o) => {
      const l = n.maybeChild(o - 1), u = n.maybeChild(o + 1);
      s.isText && H0.test(s.text) && l?.type.name === "citation" && u?.type.name === "citation" && q0(u, e) === "" || i.push(s);
    }), r.push(n.copy(Be.fromArray(i)));
  }), Be.fromArray(r);
}
function Uf(t9) {
  const e = La.fromSchema(t9);
  let r = /* @__PURE__ */ new Set();
  const n = { ...e.nodes };
  for (const a of Ac(t9)) n[a] = (o) => {
    const l = e.nodes[a](o);
    if (!Array.isArray(l) || l.length > 2) return l;
    const [u, c] = l;
    return [u, c ?? {}, kc(o)];
  };
  const i = new La({ ...n, citation: (a) => {
    const [o, l] = e.nodes.citation(a);
    return [o, l, q0(a, r)];
  } }, e.marks), s = i.serializeFragment.bind(i);
  return i.serializeFragment = (a, o, l) => (r = Ec(a), s($0(a, r), o, l)), i;
}
function _f(t9, e) {
  const r = rh(t9), n = Object.fromEntries(Ac(t9).map((i) => [i, ({ node: s }) => kc(s)]));
  return new Se({ key: cr, state: { init: (i, { doc: s }) => {
    Pi(s, e().sourceOrder);
    const a = qo(s);
    return { index: a, decorations: Wo(a, s) };
  }, apply: (i, s) => {
    const a = i.getMeta(Na);
    if (!i.docChanged && !i.getMeta(cr) && !a) return s;
    Pi(i.doc, e().sourceOrder);
    const o = i.getMeta(cr), l = i.docChanged || a ? qo(i.doc, s.index, i, o === jo ? "renumbered" : o === Cc ? "kept" : "derived") : s.index;
    return { index: l, decorations: Wo(l, i.doc) };
  } }, appendTransaction: (i, s, a) => {
    const o = i.some((p) => p.getMeta(Mc)), l = i.some((p) => p.getMeta(Na));
    if (!o && !l && !i.some((p) => p.docChanged)) return null;
    const u = Ff(a, e().records);
    if (u) return u;
    if (!l && !i.some((p) => p.docChanged)) return null;
    const c = kf(a.tr);
    if (pr(a.doc, e())) {
      const p = Rf(c, e().savedStyle);
      return p.docChanged ? p : null;
    }
    const h = cn(c, mr(a).numbers);
    return h.docChanged ? h.setMeta(cr, jo) : null;
  }, props: { decorations: (i) => cr.getState(i)?.decorations, clipboardSerializer: Uf(t9), clipboardTextSerializer: (i) => {
    const s = Ec(i.content), a = t9.topNodeType.create(null, $0(i.content, s));
    return Tc(a, { ...r, ...n, citation: ({ node: o }) => q0(o, s) });
  }, handleDOMEvents: { cut: (i, s) => {
    const { selection: a } = i.state, o = s.clipboardData, l = !a.empty && xc(i.state.doc, a.from, a.to);
    if (!o || !l) return false;
    const { dom: u, text: c } = i.serializeForClipboard(a.content());
    s.preventDefault(), o.clearData(), o.setData("text/html", u.innerHTML), o.setData("text/plain", c);
    const h = F0(i.state.tr, l);
    return pr(h.doc, e()) || cn(h), i.dispatch(h.scrollIntoView().setMeta("uiEvent", "cut")), true;
  } } }, view: (i) => {
    let s = null, a = null;
    const o = () => {
      a?.resolve(), a = null;
    };
    Ba.set(i, () => a?.promise ?? Promise.resolve());
    const l = () => {
      const u = mr(i.state);
      if (pr(i.state.doc, e()) && !yc(e()) || Lf(u)) return o();
      if (s !== u.key) {
        if (s = u.key, !a) {
          let h;
          a = { promise: new Promise((g) => h = g), resolve: h };
        }
        Uh(u.clusters.map((h) => h.entries), u.style).then((h) => {
          i.isDestroyed || Ef(u, h);
        }).catch((h) => {
          h instanceof tc ? Sc(h) : console.error("Failed to format in-text citations:", h);
        }).finally(() => {
          i.isDestroyed || s !== u.key || (i.dispatch(i.state.tr.setMeta(cr, qf).setMeta("addToHistory", false)), mr(i.state).key === u.key && o());
        });
      }
    };
    return l(), { update: (u, c) => {
      mr(u.state).key !== mr(c).key && l();
    }, destroy: () => {
      s = null, o(), Ba.delete(i);
    } };
  } });
}
const Vf = "; ", Ha = () => ({ records: {}, styleLocked: false, savedStyle: null }), At = (t9) => t9?.storage.citation ?? Ha(), Gf = pe.create({ name: "citation", group: "inline", inline: true, atom: true, draggable: true, addStorage() {
  return Ha();
}, onBeforeCreate() {
  this.editor.extensionStorage[this.name] = Ha();
}, addAttributes() {
  return { ...I0, ...Df };
}, parseHTML() {
  return [{ tag: "span[data-citation]" }, { tag: 'span[data-type="citation"][data-as-printed="true"]' }];
}, renderHTML({ node: t9, HTMLAttributes: e }) {
  const r = Fo(t9.attrs, this.editor?.view?.state.doc, At(this.editor));
  if (!r) return ["span", {}, Ia(t9.attrs)];
  const n = vr(r) ? void 0 : Un(void 0, t9);
  if (n && !n.committed) {
    e = { ...e };
    for (const a of ["data-rendered-label", "data-rendered-html", "data-rendered-style", "data-rendered-cluster"]) delete e[a];
  }
  const i = n?.works && { "data-citation-cluster": n.works.join(" ") };
  if (typeof r.renderedLabel == "string") {
    const { text: a, html: o } = n ?? { text: r.renderedLabel, html: r.renderedHtml }, l = document.createElement("span");
    return l.append(Cn(Vs(a, o))), ["span", re({ class: zn }, e, i ?? {}), l];
  }
  if (vr(r)) {
    const a = document.createElement("span");
    return a.append(Cn(Oo(r))), ["span", re({ class: zn, "data-type": "citation", "data-as-printed": "true", "data-printed-label": wr(r) }, e), a];
  }
  const s = t9.attrs.sourceInfo;
  return ["span", re({ class: zn, title: s?.title || "", "data-source-id": s?.id || "", "data-chunk-id": t9.attrs.chunkId }, e, { "data-citation-style": r.citationStyle }, i ?? {}), n?.text ?? Un(void 0, t9).text];
}, addNodeView() {
  return ({ node: t9, decorations: e, view: r }) => {
    const n = document.createElement("span"), i = Fo(t9.attrs, r.state.doc, At(this.editor));
    if (!i) return n.textContent = Ia(t9.attrs), { dom: n };
    if (n.className = zn, n.title = t9.attrs.sourceInfo?.title || "", n.setAttribute("data-source-id", t9.attrs.sourceInfo?.id || ""), t9.attrs.chunkId && n.setAttribute("data-chunk-id", t9.attrs.chunkId), typeof i.renderedLabel == "string" && vr(i)) return n.replaceChildren(Cn(Vs(i.renderedLabel, i.renderedHtml))), { dom: n };
    if (vr(i)) return n.setAttribute("data-as-printed", "true"), n.setAttribute("data-printed-label", wr(i)), n.replaceChildren(Cn(Oo(i))), { dom: n };
    const s = (a) => {
      const o = a.map((u) => u.spec).find((u) => u.citationLabel), l = o ? o.label : wr(t9.attrs);
      if (n.classList.toggle("citation-superscript", !!o?.superscript), o?.superscript && l) {
        const u = document.createElement("sup");
        u.textContent = l, n.replaceChildren(u);
      } else o?.html !== void 0 ? n.replaceChildren(Cn(Vs(l, o.html))) : n.textContent = l;
    };
    return s(e), { dom: n, update: (a, o) => a.sameMarkup(t9) ? (s(o), true) : false };
  };
}, addCommands() {
  return { insertCitations: (t9, e) => ({ chain: r, state: n }) => {
    const i = pr(n.doc, At(this.editor));
    if (t9.some(({ sourceInfo: a, citationStyle: o }) => Zu(a) || a.binding_state === "unmanaged" || !R0(i, At(this.editor).savedStyle, o))) return false;
    const s = e ?? n.selection.to;
    return r().insertContentAt(s, t9.map((a) => ({ type: this.name, attrs: a })), { updateSelection: s === n.selection.to }).run();
  }, insertCitation: (t9, e, r, n) => ({ commands: i, state: s }) => i.insertCitations([hc(s.doc, t9, e, r)], n), removeCitations: (t9) => ({ tr: e }) => (F0(e, t9), pr(e.doc, At(this.editor)) || cn(e), true), splitCitationCluster: (t9) => ({ tr: e, state: r, dispatch: n }) => {
    const i = mr(r), s = i?.byPos.get(t9)?.clusterId;
    if (!i || s === void 0) return false;
    const { positions: a, nodes: o } = i.clusters[s];
    if (a.length < 2) return false;
    if (n) for (let l = a.length - 1; l > 0; l--) e.insertText(Vf, a[l - 1] + o[l - 1].nodeSize, a[l]);
    return true;
  }, reconcileCitations: () => ({ tr: t9 }) => pr(t9.doc, At(this.editor)) ? false : (cn(t9), true), keepCitationNumbers: (t9) => ({ tr: e }) => {
    if (pr(e.doc, At(this.editor))) return false;
    const r = new Map(t9);
    let n = Math.max(0, ...r.values());
    return e.doc.descendants((i) => {
      const s = i.attrs.sourceInfo?.id;
      i.type.name === "citation" && s && !r.has(s) && r.set(s, ++n);
    }), $f(cn(e, r)), true;
  }, updateCitationNumbers: () => ({ commands: t9 }) => t9.reconcileCitations(), setCitationRecords: (t9) => ({ tr: e }) => (At(this.editor).records = t9 ?? {}, e.setMeta(Mc, true).setMeta("addToHistory", false), true), setCitationDocumentState: (t9, e, r) => ({ tr: n }) => {
    const i = At(this.editor);
    return i.styleLocked = false, i.savedStyle = e ?? null, r !== void 0 && (i.sourceOrder = r ?? void 0), n.setMeta(Na, true).setMeta("addToHistory", false), true;
  }, updateCitationStyles: (t9) => ({ tr: e, state: r }) => pr(r.doc, At(this.editor)) ? false : (r.doc.descendants((n, i) => {
    n.type.name === this.name && e.setNodeMarkup(i, void 0, { ...n.attrs, citationStyle: t9.toLowerCase() });
  }), e.setMeta("addToHistory", false), true) };
}, addKeyboardShortcuts() {
  const t9 = (e) => () => {
    const { selection: r } = this.editor.state, n = r instanceof Gr ? r.node : r.empty ? r.$from[e === "before" ? "nodeBefore" : "nodeAfter"] : null;
    if (n?.type.name !== this.name) return false;
    const i = r instanceof Gr || e === "after" ? r.from : r.from - n.nodeSize;
    return this.editor.commands.removeCitations([i]);
  };
  return { Backspace: t9("before"), Delete: t9("after") };
}, addProseMirrorPlugins() {
  return [_f(this.editor.schema, () => At(this.editor))];
} }), Kf = ["acta-philosophica", "afro-asia", "agora", "aib-studi", "aix-marseille-universite-departement-d-etudes-asiatiques", "al-jamiah-journal-of-islamic-studies", "american-journal-of-archaeology", "american-school-of-classical-studies-at-athens", "amsterdam-university-press-academic", "anabases", "ancilla-iuris", "annales", "anti-trafficking-review", "aquitania", "arbok-hins-islenzka-fornleifafelags", "archaeologia-austriaca", "archeologia-classica", "archeologie-medievale", "archeologies-et-sciences-de-lantiquite", "archiv-fur-die-civilistische-praxis", "archivum-latinitatis-medii-aevi", "art-history", "art-libraries-society-of-north-america-arlisna-reviews", "associacao-brasileira-de-normas-tecnicas-note", "associacao-brasileira-de-normas-tecnicas-ufrgs-note-initials-with-ibid", "auci", "ausonius-editions", "australian-guide-to-legal-citation", "australian-guide-to-legal-citation-3rd-edition", "australian-historical-studies", "austrian-legal", "ayer", "azr-abkurzungs-und-zitierregeln-der-osterreichischen-rechtssprache-und-europarechtlicher-rechtsquellen", "babes-bolyai-university-faculty-of-orthodox-theology", "betriebswirtschaftliche-forschung-und-praxis", "biblio-3w", "bibliotheca-hertziana-max-planck-institute-for-art-history", "bibliothek-forschung-und-praxis", "bibliotheque-d-archeologie-mediterraneenne-et-africaine-biama", "bitonline", "bluebook-law-review", "bollettino-d-archeologia-online", "brumaire-verlag", "bulletin-de-correspondance-hellenique", "business-and-human-rights-journal", "byzantine-and-modern-greek-studies", "cahiers-du-centre-gustave-glotz", "cahiers-mondes-anciens", "cambridge-quarterly-of-healthcare-ethics", "cambridge-university-press-law-note", "cambridge-university-press-note", "campus-adventiste-du-saleve-faculte-adventiste-de-theologie", "casopis-pro-pravni-vedu-a-praxi", "catholic-biblical-association", "centre-de-recherche-sur-les-civilisations-de-l-asie-orientale", "changer-d-epoque", "chaucer-review", "chicago-annotated-bibliography", "chicago-fullnote-bibliography", "chicago-fullnote-bibliography-16th-edition", "chicago-fullnote-bibliography-fr", "chicago-fullnote-bibliography-no-em-dash", "chicago-fullnote-bibliography-short-title-subsequent", "chicago-fullnote-bibliography-with-ibid", "chicago-library-list", "chicago-note-bibliography", "chicago-note-bibliography-16th-edition", "chicago-note-bibliography-with-ibid", "chicago-notes", "chicago-notes-archive-place-first", "chicago-notes-bibliography-17th-edition", "chicago-notes-classic", "chicago-notes-classic-no-url", "chicago-notes-publisher-place-archive-place-first-no-url", "chicago-notes-publisher-place-label-page-archive-place-first-no-url", "china-information", "china-national-standard-gb-t-7714-2015-note", "chroniques-des-activites-archeologiques-de-l-ecole-francaise-de-rome", "citation-compass-apa-note", "civilta-italiana", "clio-medica", "collection-de-l-ecole-francaise-de-rome-full-note", "collection-de-l-ecole-francaise-de-rome-note", "collection-du-centre-jean-berard", "collections-electroniques-de-l-inha-author-date", "collections-electroniques-de-l-inha-full-note", "college-montmorency", "common-market-law-review", "comparativ", "comparative-politics", "computer-und-recht", "continuity-and-change", "contributions-to-the-archaeology-of-egypt-nubia-and-the-levant", "cultural-geographies", "de-buck", "deutsches-archaologisches-institut", "developing-world-bioethics", "die-bachelorarbeit-samac-et-al-note", "donau-universitat-krems-department-fur-e-governance-in-wirthschaft-und-verwaltung", "duale-hochschule-baden-wurttemberg-department-of-international-business", "early-christianity", "early-medieval-europe", "early-music-history", "ecclesial-practices", "ecole-pratique-des-hautes-etudes-sciences-historiques-et-philologiques", "ens-de-lyon-centre-d-ingenierie-documentaire", "environment-and-urbanization", "ephemerides-theologicae-lovanienses", "escuela-nacional-de-antropologia-e-historia-full-note", "escuela-nacional-de-antropologia-e-historia-short-note", "estudios-de-cultura-maya", "etudes-francaises", "european-journal-for-philosophy-of-religion", "european-journal-of-international-law", "european-journal-of-theology", "european-review-of-international-studies", "european-union-interinstitutional-style-guide", "fachhochschule-sudwestfalen", "fachhochschule-vorarlberg-note", "facolta-teologica-dell-italia-settentrionale-milano", "foerster-geisteswissenschaft", "fold-and-r", "g-giappichelli-editore", "galatasaray-universitesi-sosyal-bilimler-enstitusu", "geistes-und-kulturwissenschaften-heilmann", "geopolitics", "german-yearbook-of-international-law", "geschichte-und-gesellschaft", "gewerblicher-rechtsschutz-und-urheberrecht", "gnosis-journal-of-gnostic-studies", "guide-des-citations-references-et-abreviations-juridiques", "guide-pour-la-redaction-et-la-presentation-des-theses-a-lusage-des-doctorants", "haffner-style-manual", "health-and-human-rights-journal", "heiliger-dienst", "henoch", "histoire-at-politique", "histoire-et-mesure", "historia-scribere", "historio-plus", "history-and-theory", "history-australia", "hochschule-fur-wirtschaft-und-recht-berlin", "hochschule-pforzheim-fakultat-fur-wirtschaft-und-recht", "human-rights-law-review", "humanistica-lovaniensia-journal-of-neo-latin-studies", "ib-tauris-note", "ilahiyat-studies", "infoclio-de", "infoclio-de-kurzbelege", "infoclio-fr-nocaps", "infoclio-fr-smallcaps", "informationswissenschaft-theorie-methode-praxis", "institut-francais-darcheologie-orientale", "institut-francais-darcheologie-orientale-arab-studies", "institut-francais-darcheologie-orientale-en", "institut-francais-darcheologie-orientale-etudes-arabes", "instituto-superior-de-teologia-de-las-islas-canarias", "instrumenta-patristica-et-mediaevalia", "inter-ro", "interdisziplinare-anthropologie", "international-affairs", "international-islamic-university-malaysia-ahmad-ibrahim-kulliyyah-of-laws", "international-organization", "international-relations", "international-review-of-the-red-cross", "international-security", "inventaire-general-du-patrimoine-culturel-iso-690-full-note", "inventaire-general-du-patrimoine-culturel-iso-690-full-note-with-ibid", "inventaire-general-du-patrimoine-culturel-iso-690-note", "invisu", "irish-historical-studies", "isabella-stewart-gardner-museum", "isnad", "isnad-dipnotlu", "iso690-full-note-cs", "iso690-full-note-es", "iso690-full-note-sk", "iso690-full-note-with-ibid-ro", "iso690-note-cs", "iso690-note-fr", "istanbul-universitesi-sosyal-bilimler-enstitusu", "ithaque", "ius-ecclesiae", "izmir-katip-celebi-universitesi-sosyal-bilimler-enstitusu", "jahrbuch-der-osterreichischen-byzantinischen-gesellschaft", "jahrbuch-fur-evangelikale-theologie", "journal-for-the-history-of-astronomy", "journal-fur-kunstgeschichte", "journal-of-applied-philosophy", "journal-of-early-christian-studies", "journal-of-egyptian-history", "journal-of-international-economic-law", "journal-of-international-peacekeeping", "journal-of-jewish-studies", "journal-of-juridical-sciences", "journal-of-law-medicine-ethics", "journal-of-political-ideologies", "journal-of-political-philosophy", "journal-of-roman-archaeology-a", "journal-of-roman-archaeology-b", "journal-of-the-history-of-collections", "journal-of-the-indian-law-institute", "journal-of-the-warburg-and-courtauld-institutes", "journal-of-value-inquiry", "jurisprudence", "juristische-schulung", "juristische-zitierweise", "juristische-zitierweise-offentliches-recht", "juristische-zitierweise-schweizer", "kit-karlsruher-institut-fur-technologie-germanistik-ndl-neuere-deutsche-literaturwissenschaft", "kommunikation-und-recht", "kritische-ausgabe", "kunstakademie-munster", "law-citation-manual", "law-technology-and-humans", "le-mouvement-social", "le-tapuscrit-note", "leiden-journal-of-international-law", "leidraad-voor-juridische-auteurs", "leonardo", "lettres-et-sciences-humaines-fr", "leviathan", "lluelles", "lluelles-no-ibid", "london-review-of-international-law", "maison-de-l-orient-et-de-la-mediterranee", "maison-de-l-orient-et-de-la-mediterranee-en", "manchester-university-press", "marmara-universitesi-turkiyat-arastirmalari-enstitusu", "masarykova-univerzita-pravnicka-fakulta", "mcgill-en", "mcgill-fr", "mediaeval-studies", "medical-history", "melbourne-school-of-theology", "mercatus-center", "metropol-verlag", "mhra-shortened-notes-publisher-place", "middle-east-critique", "midwestern-baptist-theological-seminary", "mimbar-hukum", "mimesis-edizioni", "modern-humanities-research-association", "modern-humanities-research-association-publisher-place", "modern-language-association-6th-edition-note", "mohr-siebeck-recht", "moorlands-college", "music-theory-spectrum", "national-archives-of-australia", "nccr-mediality", "nehet", "neue-juristische-wochenschrift", "neue-kriminalpolitik", "new-harts-rules-notes-label-page-no-url", "new-harts-rules-notes-no-url", "new-harts-rules-the-oxford-style-guide", "new-testament-studies", "new-zealand-journal-of-history", "norsk-apa-manual-note", "norsk-henvisningsstandard-for-rettsvitenskapelige-tekster", "nouvelles-perspectives-en-sciences-sociales", "open-theology", "opuscula", "oscola", "oscola-no-ibid", "oxford-art-journal", "oxford-guide-to-style-notes-initials-no-url", "oxford-studies-in-ancient-philosophy", "oxford-studies-on-the-roman-economy", "oxford-the-university-of-new-south-wales", "oxford-university-press-note", "pallas", "past-and-present", "philippika", "philipps-universitat-marburg-note", "philosophiques", "philosophy-and-public-affairs", "pisa-university-press", "polish-legal", "politix", "polygraphia", "pontifical-athenaeum-regina-apostolorum", "pontifical-biblical-institute", "pontifical-gregorian-university", "pour-reussir-note", "pravnik", "presses-universitaires-de-paris-nanterre", "presses-universitaires-de-rennes", "presses-universitaires-de-strasbourg-note", "proinflow", "publicatiewijzer-voor-de-archeologie", "quaderni", "quaderni-materialisti", "rassegna-degli-archivi-di-stato", "rassegna-degli-archivi-di-stato-bibliografia-generale", "refugee-survey-quarterly", "religion-in-the-roman-empire", "review-of-international-studies", "revista-biblica", "revue-archeologique", "revue-de-qumran", "revue-dhistoire-moderne-et-contemporaine", "ritid", "romanian-humanities", "saint-paul-university-faculty-of-canon-law", "schweizerische-zeitschrift-fur-geschichte", "sciences-po-ecole-doctorale-note-french", "scrinium", "seminaire-saint-sulpice-ecole-theologie", "sheffield-hallam-university-history", "smithsonian-institution-scholarly-press-note", "social-history-of-medicine", "societe-archeologique-de-bordeaux", "societe-francaise-degyptologie", "society-of-biblical-literature-1st-edition-fullnote-bibliography", "society-of-biblical-literature-fullnote-bibliography", "sociologia-urbana-e-rurale", "sodertorns-hogskola-oxford", "sorbonne-student-law-review", "south-african-law-journal", "spanish-legal", "speculum", "springer-basic-note", "steinbeis-hochschule-school-of-management-and-innovation", "stellenbosch-law-review", "studi-e-materiali-di-storia-delle-religioni", "studia-bas", "studia-theologica", "studies-in-the-history-of-gardens-and-designed-landscapes", "studii-teologice", "stuttgart-media-university", "style-manual-australian-government-note", "svensk-exegetisk-arsbok", "swedish-legal", "tagungsberichte-der-historischen-kommission-fur-ost-und-westpreussische-landesforschung", "technische-universitat-dresden-finanzwirtschaft-und-finanzdienstleistungen-note", "technische-universitat-dresden-historische-musikwissenschaft-note", "technische-universitat-dresden-kunstgeschichte-note", "technische-universitat-dresden-medienwissenschaft-und-neuere-deutsche-literatur-note", "technische-universitat-dresden-wirtschaftswissenschaften", "technische-universitat-munchen-controlling", "technische-universitat-munchen-unternehmensfuhrung", "technische-universitat-wien", "teologia-catalunya", "textual-practice", "tgm-wien-diplom", "the-british-journal-for-the-history-of-science", "the-chinese-journal-of-international-politics", "the-economic-history-review", "the-hastings-center-report", "the-historical-journal", "the-journal-of-clinical-ethics", "the-journal-of-comparative-law", "the-journal-of-ecclesiastical-history", "the-journal-of-egyptian-archaeology", "the-journal-of-juristic-papyrology", "the-journal-of-modern-history", "the-journal-of-roman-studies", "the-journal-of-transport-history", "theologie-und-philosophie", "theses-de-sorbonne-universite", "thomson-reuters-legal-tax-and-accounting-australia", "topoi-orient-occident-auteur-date", "topoi-orient-occident-classique", "transnational-environmental-law", "transposition", "transversalites", "triangle", "tsaqafah", "turabian-fullnote-bibliography-8th-edition", "turabian-fullnote-bibliography-no-ibid", "turcica", "twentieth-century-music", "tyndale-bulletin", "u-schylku-starozytnosci", "uclouvain-centre-charles-de-visscher-pour-le-droit-international-et-europeen", "ugent-geschiedenis-nederlands", "ulua-revista-de-historia-sociedad-y-cultura", "uludag-universitesi-sosyal-bilimler-enstitusu-full-note", "uludag-universitesi-sosyal-bilimler-enstitusu-full-note-with-ibid", "uludag-universitesi-sosyal-bilimler-enstitusu-ilahiyat-fakultesi-full-note", "uludag-universitesi-sosyal-bilimler-enstitusu-ilahiyat-fakultesi-full-note-with-ibid", "uni-fribourg-theologie", "united-nations-development-programme-icca-legal-review", "united-states-international-trade-commission", "universidad-autonoma-cidudad-juarez-estilo-latino-humanistico", "universita-cattolica-del-sacro-cuore", "universita-di-bologna-lettere", "universita-pontificia-salesiana", "universita-pontificia-salesiana-it", "universitas-gadjah-mada-departemen-sejarah", "universitat-bern-institut-fur-musikwissenschaft-note", "universitat-bern-institut-fur-theaterwissenschaft", "universitat-bremen-lehrstuhl-fur-innovatives-markenmanagement", "universitat-freiburg-geschichte", "universitat-heidelberg-historisches-seminar", "universitat-wien-institut-fur-geschichte", "universitat-wurzburg-institut-fur-deutsche-philologie-museologie", "universitat-zu-koln-seminar-fur-abwl-und-finanzierungslehre", "universite-catholique-de-louvain-fial", "universite-catholique-de-louvain-histoire", "universite-de-bordeaux-ecole-doctorale-de-droit", "universite-de-geneve-departement-de-langue-et-de-litterature-francaises-modernes", "universite-de-lausanne-histoire", "universite-de-lausanne-institut-d-archeologie-et-des-sciences-de-l-antiquite", "universite-de-liege-droit", "universite-de-liege-droit-par-categorie", "universite-de-liege-histoire", "universite-de-montreal-faculte-de-musique", "universite-de-sherbrooke-histoire", "universite-du-quebec-a-montreal-departement-dhistoire", "universite-du-quebec-a-montreal-etudes-litteraires-et-semiologie", "universite-laval-departement-des-sciences-historiques", "universite-laval-faculte-de-theologie-et-de-sciences-religieuses", "universite-libre-de-bruxelles-histoire", "universiteit-utrecht-onderzoeksgids-geschiedenis", "universitetet-i-oslo-rettsvitenskap", "university-college-dublin-school-of-history-and-archives", "university-of-auckland-history", "university-of-bucharest-faculty-of-law", "university-of-cambridge-faculty-of-history", "university-of-helsinki-faculty-of-theology", "university-of-new-england-australia-note", "university-of-york-chicago", "university-of-york-mhra", "university-of-york-oscola", "uniwersytet-kardynala-stefana-wyszynskiego-w-warszawie-przypis", "uppsala-universitet-historia", "vienna-legal", "vigiliae-christianae", "vingtieme-siecle", "vita-latina", "vita-latina-auteurs-anciens", "wheaton-college-phd-in-biblical-and-theological-studies", "wiesbaden-business-school", "wirtschaftsuniversitat-wien-institut-fur-bwl-des-aussenhandels", "wirtschaftsuniversitat-wien-institut-fur-transportwirtschaft-und-logistik", "wirtschaftsuniversitat-wien-unternehmensrechnung-und-controlling", "world-politics", "zeitgeschichte", "zeithistorische-forschungen", "zeitschrift-fur-antikes-christentum", "zeitschrift-fur-deutsche-philologie", "zeitschrift-fur-die-geschichte-des-oberrheins", "zeitschrift-fur-digitale-geisteswissenschaften", "zeitschrift-fur-geschichtsdidaktik", "zeitschrift-fur-kunstgeschichte", "zeitschrift-fur-medien-und-kulturforschung", "zeitschrift-fur-medienwissenschaft", "zeitschrift-fur-ostmitteleuropa-forschung", "zeitschrift-fur-parlamentsfragen", "zeitschrift-fur-politik", "zeitschrift-fur-religionswissenschaft-note", "zeitschrift-fur-theologie-und-kirche", "zeitschrift-fur-theologie-und-philosophie", "zeszyty-prawnicze-bas", "zilsel", "zitierguide-leitfaden-zum-fachgerechten-zitieren-in-rechtswissenschaftlichen-arbeiten", "zwitscher-maschine"], Yf = new Set(Kf), o8 = "ieee", Xf = "chicago", Jf = (t9) => !Yf.has(t9), l8 = (t9) => Jf(t9) ? t9 : Xf, Lc = "Click in your text where the citation should go.", Zf = He.create({ name: "placedCaret", addProseMirrorPlugins() {
  const { editor: t9 } = this, e = () => (Ts.add(t9), false);
  return [new Se({ props: { handleDOMEvents: { mousedown: e, touchstart: e, keydown: e } } })];
} }), Ts = /* @__PURE__ */ new WeakSet();
function Pa(t9) {
  return Ts.has(t9);
}
function u8(t9) {
  Ts.add(t9);
}
function c8(t9) {
  Ts.delete(t9);
}
function d8(t9) {
  const [e, r] = oe.useState(() => t9 ? Pa(t9) : false);
  return oe.useEffect(() => {
    if (!t9) return;
    const n = () => r(Pa(t9));
    return n(), t9.on("transaction", n), () => {
      t9.off("transaction", n);
    };
  }, [t9]), e ? void 0 : Lc;
}
const zc = (t9) => ({ id: { default: "1", parseHTML: (e) => e.getAttribute(t9) || "1", renderHTML: (e) => ({ [t9]: e.id }) }, number: { default: 1, parseHTML: (e) => Number(e.getAttribute("data-footnote-number") || "1"), renderHTML: (e) => ({ "data-footnote-number": e.number }) } }), br = (t9) => t9.type.name === "footnote", Rc = (t9) => t9.type.name === "footnoteDefinition";
function j0(t9, e) {
  const r = [];
  return t9.forEach((n) => {
    const i = e(n.isLeaf ? n : n.copy(j0(n.content, e)));
    i && r.push(i);
  }), Be.fromArray(r);
}
function Oc(t9) {
  let e = 1;
  for (; t9.has(String(e)); ) e++;
  return t9.add(String(e)), String(e);
}
function qa(t9) {
  const e = /* @__PURE__ */ new Map();
  return t9.descendants((r) => {
    Rc(r) && !e.has(r.attrs.id) && e.set(r.attrs.id, r.content);
  }), e;
}
const Dc = (t9) => JSON.stringify(t9.toJSON() ?? []);
function Qf(t9, e, r, n) {
  const i = t9.nodes.footnoteDefinition;
  try {
    return i.createChecked({ id: e, number: r }, Be.fromJSON(t9, JSON.parse(n)));
  } catch {
    return i.create({ id: e, number: r }, n ? t9.text(n) : void 0);
  }
}
function ep(t9, e) {
  const r = qa(e);
  return new st(j0(t9.content, (n) => {
    const i = br(n) && r.get(n.attrs.id);
    return i ? n.type.create({ ...n.attrs, note: Dc(i) }) : n;
  }), t9.openStart, t9.openEnd);
}
function tp(t9, e) {
  const r = qa(e), n = qa(t9.content), i = new Set(r.keys());
  t9.content.descendants((p) => {
    br(p) && i.add(p.attrs.id);
  });
  const s = /* @__PURE__ */ new Map(), a = (p) => r.has(p) ? (s.has(p) || s.set(p, Oc(i)), s.get(p)) : p, o = j0(t9.content, (p) => {
    if (!br(p)) return p;
    const g = n.get(p.attrs.id) ?? r.get(p.attrs.id);
    return p.type.create({ ...p.attrs, id: a(p.attrs.id), note: p.attrs.note ?? (g ? Dc(g) : null) });
  });
  let l = false;
  if (o.descendants((p) => {
    l ||= br(p);
  }), !l) return new st(o, t9.openStart, t9.openEnd);
  const u = [];
  o.forEach((p) => {
    p.type.name !== "footnoteList" && u.push(p);
  });
  const c = o.firstChild?.type.name === "footnoteList", h = o.lastChild?.type.name === "footnoteList";
  return new st(Be.fromArray(u), c ? 0 : t9.openStart, h ? 0 : t9.openEnd);
}
const rp = pe.create({ name: "footnote", group: "inline", inline: true, atom: true, priority: 110, addAttributes() {
  return { ...zc("data-footnote-id"), note: { default: null, parseHTML: (t9) => t9.getAttribute("data-footnote-note"), renderHTML: (t9) => t9.note ? { "data-footnote-note": t9.note } : {} } };
}, parseHTML() {
  return [{ tag: "sup[data-footnote-id]", priority: 60 }];
}, renderHTML({ node: t9, HTMLAttributes: e }) {
  return ["sup", re(e, { class: "writer-footnote", title: `Footnote ${t9.attrs.number}` }), String(t9.attrs.number)];
}, addCommands() {
  return { insertFootnote: (t9) => ({ state: e, tr: r, dispatch: n }) => {
    if (!t9.trim()) return false;
    if (n) {
      const i = /* @__PURE__ */ new Set();
      e.doc.descendants((u) => {
        u.type.name === "footnote" && i.add(u.attrs.id);
      });
      const s = Oc(i), a = Number(s);
      r.replaceSelectionWith(e.schema.nodes.footnote.create({ id: s, number: a }));
      const o = e.schema.nodes.footnoteDefinition.create({ id: s, number: a }, e.schema.text(t9.trim()));
      let l = null;
      r.doc.forEach((u, c) => {
        u.type.name === "footnoteList" && (l = c + u.nodeSize - 1);
      }), l !== null ? r.insert(l, o) : r.insert(r.doc.content.size, e.schema.nodes.footnoteList.create(null, o));
    }
    return true;
  } };
}, addProseMirrorPlugins() {
  return [new Se({ key: new Ae("footnoteNumbering"), props: { transformCopied: (t9, e) => ep(t9, e.state.doc), transformPasted: (t9, e) => tp(t9, e.state.doc) }, appendTransaction(t9, e, r) {
    if (!t9.some((c) => c.docChanged)) return null;
    const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
    r.doc.descendants((c) => {
      br(c) && (n.has(c.attrs.id) || n.set(c.attrs.id, n.size + 1), c.attrs.note !== null && !i.has(c.attrs.id) && i.set(c.attrs.id, c.attrs.note));
    });
    const s = r.tr;
    r.doc.descendants((c, h) => {
      if (br(c) || Rc(c)) {
        const p = n.get(c.attrs.id), g = br(c) && c.attrs.note !== null;
        (p && c.attrs.number !== p || g) && s.setNodeMarkup(h, void 0, { ...c.attrs, number: p ?? c.attrs.number, ...br(c) && { note: null } });
      }
    });
    const a = [];
    s.doc.forEach((c, h) => {
      c.type.name === "footnoteList" && a.push({ node: c, pos: h });
    });
    const o = /* @__PURE__ */ new Map();
    a.forEach(({ node: c }) => c.forEach((h) => {
      const p = n.get(h.attrs.id);
      p && !o.has(h.attrs.id) && o.set(h.attrs.id, h.type.create({ ...h.attrs, number: p }, h.content));
    })), i.forEach((c, h) => {
      o.has(h) || o.set(h, Qf(r.schema, h, n.get(h), c));
    });
    const l = [...o.values()].sort((c, h) => c.attrs.number - h.attrs.number), u = l.length ? r.schema.nodes.footnoteList.create(null, l) : null;
    return (a.length > 1 || a.length === 0 && u || a.length === 1 && (!u || !a[0].node.eq(u) || a[0].pos + a[0].node.nodeSize !== s.doc.content.size)) && ([...a].reverse().forEach(({ node: c, pos: h }) => s.delete(h, h + c.nodeSize)), u && s.insert(s.doc.content.size, u)), s.docChanged ? s : null;
  } })];
} }), np = pe.create({ name: "footnoteDefinition", priority: 110, addKeyboardShortcuts() {
  return { Enter: () => this.editor.isActive(this.name) };
}, content: "inline*", defining: true, addAttributes() {
  return zc("data-footnote-definition");
}, parseHTML() {
  return [{ tag: "div[data-footnote-definition]" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["div", re(t9, { class: "writer-footnote-definition" }), 0];
} }), ip = pe.create({ name: "footnoteList", group: "block", content: "footnoteDefinition+", defining: true, parseHTML() {
  return [{ tag: "section[data-footnotes]" }];
}, renderHTML() {
  return ["section", { "data-footnotes": "", class: "writer-footnotes", "aria-label": "Footnotes" }, 0];
} });
function Fa(t9, e) {
  const { selection: r } = t9;
  if (!r.empty || r.$from.parent.type.name === "codeBlock" || r.$from.marks().some((s) => s.type.name === "code")) return null;
  const n = r.$from.parent.textBetween(0, r.$from.parentOffset, `
`, "\uFFFC"), i = (e === "/" ? /(?:^|\s)\/(?!\s)([^/\n]*)$/ : /(?:^|\s)@(?!\s)([^@\n]*)$/).exec(n);
  return i ? { from: r.from - i[1].length - 1, to: r.from, query: i[1] } : null;
}
function h8(t9, e) {
  return { from: e.mapping.map(t9.from, 1), to: e.mapping.map(t9.to, t9.from === t9.to ? 1 : -1) };
}
function f8(t9, e, r) {
  return e.from <= e.to && e.from >= 0 && e.to <= t9.state.doc.content.size && t9.state.doc.textBetween(e.from, e.to, "") === r;
}
const sp = [Mh(8), { name: "aboveLowCaret", async fn(t9) {
  if (t9.placement !== "bottom-start") return {};
  const e = await Rh(t9, { padding: 16 }), r = t9.rects.floating.height - e.bottom, n = t9.rects.reference.y - 8 - 16;
  return r < 240 && n > r ? { reset: { placement: "top-start" } } : {};
} }, Ch({ padding: 16 }), Eh({ padding: 16, apply: ({ availableHeight: t9, elements: e }) => e.floating.style.setProperty("--slash-max-height", `${Math.max(120, Math.min(560, t9))}px`) }), Lh()];
function p8(t9, e) {
  const r = oe.useRef(e);
  r.current = e;
  const { refs: n, floatingStyles: i, middlewareData: s, update: a } = Th({ strategy: "fixed", placement: "bottom-start", whileElementsMounted: zh, middleware: sp });
  return oe.useLayoutEffect(() => {
    t9 && n.setReference({ getBoundingClientRect: () => {
      const { left: o, top: l, bottom: u } = t9.isDestroyed ? { left: 0, top: 0, bottom: 0 } : t9.view.coordsAtPos(Math.min(r.current ?? 0, t9.state.doc.content.size)), c = u - l;
      return { x: o, y: l, left: o, top: l, bottom: u, right: o, width: 0, height: c };
    }, contextElement: t9.view.dom });
  }, [t9, n]), oe.useLayoutEffect(a, [e, a]), oe.useEffect(() => {
    if (t9) return t9.on("transaction", a), () => {
      t9.off("transaction", a);
    };
  }, [t9, a]), { ref: n.setFloating, style: { ...i, zIndex: 60, visibility: s.hide?.referenceHidden ? "hidden" : void 0 } };
}
function m8(t9) {
  const e = oe.useRef(t9);
  e.current = t9;
  const { open: r, setActive: n } = t9;
  oe.useEffect(() => {
    if (!r) return;
    const i = (s) => {
      if (s.isComposing || s.keyCode === 229) return;
      const { count: a, active: o, pick: l, close: u } = e.current, c = a > 0 && ["ArrowDown", "ArrowUp", "Enter"].includes(s.key);
      s.key !== "Escape" && !c || (s.preventDefault(), s.stopImmediatePropagation(), s.key === "Escape" ? u() : s.key === "Enter" ? l(o) : n((h) => (h + (s.key === "ArrowDown" ? 1 : -1) + a) % a));
    };
    return window.addEventListener("keydown", i, true), () => window.removeEventListener("keydown", i, true);
  }, [r, n]);
}
function ap(t9, e) {
  if (t9?.id !== e) throw new Error("Citation preparation returned the wrong paper");
  return Li(t9);
}
function Uo(t9) {
  if (!t9 || typeof t9 != "object") return null;
  const r = t9.response?.data, n = [r?.detail, r?.message, r?.error].find((i) => typeof i == "string" && i.trim());
  return typeof n == "string" ? n : null;
}
function Ms(t9) {
  const e = t9?.response, r = e?.data?.error_code ?? e?.data?.code;
  if (e && ([403, 404].includes(e.status ?? 0) || e.status === 409 && r === "draft_changed")) return t9 instanceof Error ? t9 : Object.assign(new Error(Uo(t9) ?? "Document operation refused."), { response: e, isAxiosError: true });
  if (typeof r == "string" && r.startsWith("as_printed_")) return new Error(Bh(t9, "export"));
  const n = Uo(t9);
  return n ? new Error(n) : t9 instanceof Error ? t9 : new Error("Failed to prepare citation");
}
async function op(t9, e) {
  const r = ei(), n = await ks.post(`${Zr}/writer/prepare-citation`, { document_id: t9, paper_id: e }, { ...Ss(r) });
  return n.data.status ? n.data.data.source : void 0;
}
async function lp(t9, e) {
  try {
    const r = await op(t9, e);
    return ap(r, e);
  } catch (r) {
    throw Ms(r);
  }
}
function _e(t9) {
  return !!t9 && typeof t9 == "object" && !Array.isArray(t9);
}
async function g8(t9, e, r, n) {
  const i = ei();
  try {
    const s = await ks.post(`${Zr}/writer/citation-details`, { document_id: t9, source_id: e, revision: r }, { ...Ss(i), signal: n }), a = s.data?.data;
    if (s.data?.status !== true || !_e(a) || typeof a.revision != "string" || !_e(a.source) || a.source.id !== e || a.sources !== void 0 && (!_e(a.sources) || Object.entries(a.sources).some(([o, l]) => !_e(l) || l.id !== o))) throw new Error("Citation details returned an invalid reference.");
    return a;
  } catch (s) {
    throw Ms(s);
  }
}
async function v8(t9, e, r) {
  const n = ei();
  try {
    const i = await ks.post(`${Zr}/writer/citation-presentation`, { document_id: t9, revision: e, ...r }, { ...Ss(n) }), s = i.data?.data;
    if (i.data?.status !== true || !_e(s) || typeof s.revision != "string" || !_e(s.document) || typeof s.citation_style != "string" || !_e(s.sources) || !_e(s.labels) || !Array.isArray(s.source_order) || s.source_order.some((o) => typeof o != "string") || new Set(s.source_order).size !== s.source_order.length || Object.entries(s.sources).some(([o, l]) => !_e(l) || l.id !== o) || s.source_order.some((o) => !Object.prototype.hasOwnProperty.call(s.sources, o)) || s.references_kept_as_written !== void 0 && (!Array.isArray(s.references_kept_as_written) || s.references_kept_as_written.some((o) => typeof o != "string")) || Object.values(s.labels).some((o) => !_e(o) || typeof o.text != "string" || o.html !== void 0 && typeof o.html != "string")) throw new Error("Citation formatting returned an invalid reference graph.");
    const a = Qu(s.document);
    if (a.id !== t9 || a.revision !== s.revision) throw new Error("Citation formatting returned a different document.");
    return { ...s, document: a };
  } catch (i) {
    throw Ms(i);
  }
}
async function b8(t9, e, { byAppearance: r, ...n }) {
  const i = ei();
  try {
    const s = await ks.post(`${Zr}/writer/citation-presentation`, { document_id: t9, revision: e, ...n, prepare: true }, { ...Ss(i) }), a = s.data?.data;
    if (s.data?.status !== true || !_e(a) || typeof a.revision != "string" || typeof a.citation_style != "string" || !_e(a.sources) || !_e(a.document) || !Array.isArray(a.source_order) || a.source_order.some((l) => typeof l != "string") || new Set(a.source_order).size !== a.source_order.length || Object.entries(a.sources).some(([l, u]) => !_e(u) || u.id !== l) || a.source_order.some((l) => !Object.prototype.hasOwnProperty.call(a.sources, l)) || !Array.isArray(a.occurrences) || a.occurrences.some((l) => !_e(l) || typeof l.occurrence_id != "string" || !l.occurrence_id || typeof l.chunk_id != "string" || !l.chunk_id || l.citation_mode !== void 0 && !["year_only", "narrative"].includes(l.citation_mode) || l.locator !== void 0 && typeof l.locator != "string" || l.locator_label !== void 0 && typeof l.locator_label != "string" || !Array.isArray(l.member_source_ids) || !l.member_source_ids.length || new Set(l.member_source_ids).size !== l.member_source_ids.length || l.member_source_ids.some((u) => typeof u != "string" || !a.source_order.includes(u))) || new Set(a.occurrences.map((l) => l.occurrence_id)).size !== a.occurrences.length) throw new Error("Citation preparation returned an invalid reference graph.");
    if (a.occurrences.some((l) => l.cluster !== void 0 && !Number.isInteger(l.cluster))) throw new Error("Citation preparation returned an invalid citation group.");
    const o = Qu(a.document);
    if (o.id !== t9 || o.revision !== a.revision) throw new Error("Citation preparation returned a different document.");
    return { ...a, document: o, source_order: r ? [.../* @__PURE__ */ new Set([...a.occurrences.flatMap((l) => l.member_source_ids), ...a.source_order])] : a.source_order };
  } catch (s) {
    throw Ms(s);
  }
}
const _o = /[\p{L}\p{N}]/u, up = /[.,;:!?]+\s*$/, cp = /(?:^|[^\p{L}.])(?:al|etc|vs|cf|[Ff]ig|[Ee]q|pp?|vol|Dr|Mr|Ms|approx|(?:\p{L}\.)+\p{L})\.$/u, dp = 2e3;
function hp(t9, e) {
  const r = up.exec(t9)?.[0] ?? "", n = r.startsWith(".") && cp.test(t9.slice(0, t9.length - r.length + 1)), i = n ? r.slice(1) : r;
  return n && !i.trim() ? { at: e, afterStop: !i } : { at: e - i.length, afterStop: n };
}
const fp = /^['\u2019\-\u2010]$/u, pp = /^(?:[\p{L}\p{M}\p{N}]|['\u2019\-\u2010](?=[\p{L}\p{N}]))*/u, mp = /[\p{L}\p{M}\p{N}]['\u2019\-\u2010]?$/u, gp = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u, vp = () => Intl.Segmenter;
function bp(t9, e) {
  const r = t9.slice(0, e);
  if (!mp.test(r)) return e;
  const n = vp();
  if (!n) {
    const o = t9.slice(e);
    return gp.test(r.slice(-1) + o.charAt(0)) ? e : e + pp.exec(o)[0].length;
  }
  const i = [...new n(void 0, { granularity: "word" }).segment(t9)], s = (o) => fp.test(i[o]?.segment ?? "") && !!(i[o - 1]?.isWordLike && i[o + 1]?.isWordLike);
  let a = 0;
  for (const [o, { segment: l, index: u, isWordLike: c }] of i.entries()) {
    if (!c || (s(o - 1) || (a = u), s(o + 1))) continue;
    const h = u + l.length;
    if (a < e && e < h) return h;
  }
  return e;
}
function yp(t9, e) {
  const r = t9.resolve(e);
  if (!r.nodeBefore?.text) return e;
  const { parent: n, parentOffset: i } = r, { text: s } = Wu(n.content, { citations: "object" });
  return e + bp(s, i) - i;
}
const wp = /^[ \t]*/, xp = /[ \t]*$/;
function Sp(t9, e) {
  const r = t9.resolve(e), n = e - xp.exec(r.nodeBefore?.text ?? "")[0].length, i = e + wp.exec(r.nodeAfter?.text ?? "")[0].length, s = (a, o) => a < o ? { from: a, to: o } : null;
  return n < i && t9.resolve(i).nodeAfter?.type.name === "citation" ? { at: i, extraSpaces: s(n, i - 1) } : n < i && t9.resolve(n).nodeBefore?.type.name === "citation" ? { at: n, extraSpaces: s(n + 1, i) } : i - n > 1 ? { at: n + 1, extraSpaces: s(n + 1, i - 1) } : { at: e, extraSpaces: null };
}
function W0(t9, e) {
  const r = yp(t9, e), n = t9.resolve(r).nodeBefore?.text ?? "", i = hp(n, r), { at: s, extraSpaces: a } = Sp(t9, i.at), o = i.afterStop && s === i.at, l = t9.resolve(s), u = o || _o.test(l.nodeBefore?.text?.slice(-1) ?? ""), c = _o.test(l.nodeAfter?.text?.charAt(0) ?? ""), h = a && a.to <= s ? a.to - a.from : 0;
  return { at: s, position: s + Number(u) - h, spaceBefore: u, spaceAfter: c, extraSpaces: a };
}
function U0(t9, e) {
  e.spaceAfter && t9.insertText(" ", e.at), e.spaceBefore && t9.insertText(" ", e.at), e.extraSpaces && t9.delete(e.extraSpaces.from, e.extraSpaces.to);
}
function Ic(t9) {
  if (!wc(t9.content)) return null;
  const { firstChild: e } = t9.content, r = t9.content.childCount === 1 && e?.isTextblock ? e.content : t9.content, n = [];
  return r.forEach((i, s) => {
    i.type.name === "citation" && n.push(s, s + 1);
  }), n.length ? r.cut(n[0], n[n.length - 1]) : null;
}
const Nc = "Move the cursor out of the code to add a citation.";
function Bc(t9, e) {
  const r = t9.resolve(e);
  return !r.parent.type.spec.code && !r.marks().some((n) => n.type.spec.code) ? false : (pn.info(Nc), true);
}
function Hc(t9, e, r, n, i) {
  const s = W0(e.doc, n);
  U0(e, s), e.insert(s.position, r), e.setSelection(De.create(e.doc, s.position + r.size)), t9.dispatch(e.scrollIntoView().setMeta("paste", true).setMeta("uiEvent", i));
}
function y8(t9, e) {
  const r = Ic(e);
  if (!r) return false;
  if (Bc(t9.state.doc, t9.state.selection.from)) return true;
  const n = t9.state.tr.deleteSelection();
  return Hc(t9, n, r, n.selection.from, "paste"), true;
}
function w8(t9, e, r, n) {
  const i = Ic(r), s = t9.posAtCoords({ left: e.clientX, top: e.clientY });
  if (!i || !s) return false;
  const { state: a } = t9;
  if (Bc(a.doc, s.pos)) return true;
  const o = t9.dragging?.node ?? a.selection, l = n && xc(a.doc, o.from, o.to);
  if (n && !l) return false;
  const u = l ? cn(F0(a.tr, l)) : a.tr;
  return Hc(t9, u, i, u.mapping.map(s.pos), "drop"), true;
}
function kp(t9) {
  const { editor: e, prepared: r, citationStyle: n } = t9, i = t9.position ?? e.state.selection.to, s = W0(e.state.doc, i);
  if (!e.chain().focus().command(({ tr: o }) => (U0(o, s), true)).insertCitation(r.source, r.chunkId, n, s.position).run()) throw new Error("Failed to insert citation");
  return s;
}
function Pc(t9) {
  if (t9.editor.isDestroyed || !t9.editor.isEditable) throw new Error("Editing access is required to insert a citation.");
  if ("prepared" in t9 && Zu(t9.prepared.source)) throw new Error("Imported references must retain their document-owned citation identity.");
}
function Ap(t9, e) {
  let r = e;
  const n = ({ transaction: i }) => {
    r = i.mapping.map(r, -1);
  };
  return t9.on("transaction", n), { position: () => r, stop: () => t9.off("transaction", n) };
}
function Tp(t9, e, r, { spaceBefore: n, spaceAfter: i }) {
  const s = t9.nodeAt(e);
  if (s?.type.name !== "citation" || s.attrs.chunkId !== r.chunkId) return null;
  const a = e + s.nodeSize, o = (l) => l >= 0 && l < t9.content.size && t9.textBetween(l, l + 1) === " ";
  return { from: n && o(e - 1) ? e - 1 : e, to: i && o(a) ? a + 1 : a };
}
function Mp(t9, e) {
  if (!e.length) return false;
  const { tr: r } = t9.state;
  for (const { from: n, to: i } of e) r.delete(r.mapping.map(n), r.mapping.map(i));
  return t9.view.dispatch(r), true;
}
function x8(t9, e) {
  const r = e.flatMap((n) => {
    const i = n.removal();
    return n.release(), i ? [i] : [];
  });
  return !t9.isDestroyed && t9.isEditable && Mp(t9, r);
}
let Cp = 0;
function Ep(t9, e, r) {
  const { editor: n, prepared: i } = t9, s = `cite:${Cp += 1}`;
  Fu(n, s, { from: e, to: e + 1 });
  const a = () => ju(n, s) ?? null;
  return { range: a, release: () => $u(n, s), removal: () => {
    const l = a();
    return l ? Tp(n.state.doc, l.from, i, r) : null;
  } };
}
async function Lp(t9) {
  Pc(t9), t9 = { ...t9, prepared: dc(cc(t9.content.sources?.result, t9.prepared.source), t9.prepared.source, t9.prepared.chunkId, true) };
  const e = kp(t9), r = Ep(t9, e.position, e);
  let n;
  return await Promise.race([jf(t9.editor), new Promise((i) => n = setTimeout(i, dp))]), clearTimeout(n), r;
}
async function S8(t9) {
  if (Pc(t9), t9.position === void 0 && !Pa(t9.editor)) throw new Error(Lc);
  const e = Ap(t9.editor, t9.position ?? t9.editor.state.selection.to);
  let r;
  try {
    r = await lp(t9.documentId, t9.paperId);
  } finally {
    e.stop();
  }
  return t9.isCurrent() ? Lp({ ...t9, prepared: r, citationStyle: t9.getCitationStyle(), position: e.position() }) : null;
}
const Vo = (t9) => t9.to > t9.from ? `@${t9.query}` : "", _n = new Ae("citationMention");
function zp(t9) {
  return _n.getState(t9)?.mention ?? null;
}
const k8 = (t9) => t9.setMeta(_n, "dismiss"), Rp = He.create({ name: "citationMention", addProseMirrorPlugins() {
  return [new Se({ key: _n, state: { init: () => ({ mention: null, dismissedFrom: null }), apply: (t9, e, r, n) => {
    const i = t9.getMeta(_n);
    if (i === "open") {
      const o = n.selection.to;
      return { mention: { from: o, to: o, query: "" }, dismissedFrom: null };
    }
    if (i === "dismiss") {
      const o = e.mention && Vo(e.mention) && t9.mapping.mapResult(e.mention.from);
      return { mention: null, dismissedFrom: o && !o.deleted ? o.pos : null };
    }
    if (!t9.docChanged && !t9.selectionSet) return e;
    if (e.mention && !Vo(e.mention)) {
      const o = t9.mapping.map(e.mention.from);
      if (n.selection.empty && n.selection.from === o) return { mention: { from: o, to: o, query: "" }, dismissedFrom: null };
    }
    const s = Fa(n, "@"), a = e.dismissedFrom === null ? null : t9.mapping.map(e.dismissedFrom);
    return s && s.from === a ? { mention: null, dismissedFrom: a } : { mention: s, dismissedFrom: null };
  } } })];
} });
function A8(t9) {
  const e = t9.state.selection.to, r = t9.state.doc.resolve(e);
  if (!r.parent.inlineContent) {
    pn.info("Click in the text where the citation should go.");
    return;
  }
  if (r.parent.type.spec.code || r.marks().some((n) => n.type.spec.code)) {
    pn.info(Nc);
    return;
  }
  t9.view.dispatch(t9.state.tr.setSelection(De.create(t9.state.doc, e)).setMeta(_n, "open"));
}
class he extends Ne {
  constructor(e) {
    super(e, e);
  }
  map(e, r) {
    let n = e.resolve(r.map(this.head));
    return he.valid(n) ? new he(n) : Ne.near(n);
  }
  content() {
    return st.empty;
  }
  eq(e) {
    return e instanceof he && e.head == this.head;
  }
  toJSON() {
    return { type: "gapcursor", pos: this.head };
  }
  static fromJSON(e, r) {
    if (typeof r.pos != "number") throw new RangeError("Invalid input for GapCursor.fromJSON");
    return new he(e.resolve(r.pos));
  }
  getBookmark() {
    return new _0(this.anchor);
  }
  static valid(e) {
    let r = e.parent;
    if (r.inlineContent || !Op(e) || !Dp(e)) return false;
    let n = r.type.spec.allowGapCursor;
    if (n != null) return n;
    let i = r.contentMatchAt(e.index()).defaultType;
    return i && i.isTextblock;
  }
  static findGapCursorFrom(e, r, n = false) {
    e: for (; ; ) {
      if (!n && he.valid(e)) return e;
      let i = e.pos, s = null;
      for (let a = e.depth; ; a--) {
        let o = e.node(a);
        if (r > 0 ? e.indexAfter(a) < o.childCount : e.index(a) > 0) {
          s = o.child(r > 0 ? e.indexAfter(a) : e.index(a) - 1);
          break;
        } else if (a == 0) return null;
        i += r;
        let l = e.doc.resolve(i);
        if (he.valid(l)) return l;
      }
      for (; ; ) {
        let a = r > 0 ? s.firstChild : s.lastChild;
        if (!a) {
          if (s.isAtom && !s.isText && !Gr.isSelectable(s)) {
            e = e.doc.resolve(i + s.nodeSize * r), n = false;
            continue e;
          }
          break;
        }
        s = a, i += r;
        let o = e.doc.resolve(i);
        if (he.valid(o)) return o;
      }
      return null;
    }
  }
}
he.prototype.visible = false;
he.findFrom = he.findGapCursorFrom;
Ne.jsonID("gapcursor", he);
class _0 {
  constructor(e) {
    this.pos = e;
  }
  map(e) {
    return new _0(e.map(this.pos));
  }
  resolve(e) {
    let r = e.resolve(this.pos);
    return he.valid(r) ? new he(r) : Ne.near(r);
  }
}
function qc(t9) {
  return t9.isAtom || t9.spec.isolating || t9.spec.createGapCursor;
}
function Op(t9) {
  for (let e = t9.depth; e >= 0; e--) {
    let r = t9.index(e), n = t9.node(e);
    if (r == 0) {
      if (n.type.spec.isolating) return true;
      continue;
    }
    for (let i = n.child(r - 1); ; i = i.lastChild) {
      if (i.childCount == 0 && !i.inlineContent || qc(i.type)) return true;
      if (i.inlineContent) return false;
    }
  }
  return true;
}
function Dp(t9) {
  for (let e = t9.depth; e >= 0; e--) {
    let r = t9.indexAfter(e), n = t9.node(e);
    if (r == n.childCount) {
      if (n.type.spec.isolating) return true;
      continue;
    }
    for (let i = n.child(r); ; i = i.firstChild) {
      if (i.childCount == 0 && !i.inlineContent || qc(i.type)) return true;
      if (i.inlineContent) return false;
    }
  }
  return true;
}
function Ip() {
  return new Se({ props: { decorations: Pp, createSelectionBetween(t9, e, r) {
    return e.pos == r.pos && he.valid(r) ? new he(r) : null;
  }, handleClick: Bp, handleKeyDown: Np, handleDOMEvents: { beforeinput: Hp } } });
}
const Np = Uu({ ArrowLeft: ci("horiz", -1), ArrowRight: ci("horiz", 1), ArrowUp: ci("vert", -1), ArrowDown: ci("vert", 1) });
function ci(t9, e) {
  const r = t9 == "vert" ? e > 0 ? "down" : "up" : e > 0 ? "right" : "left";
  return function(n, i, s) {
    let a = n.selection, o = e > 0 ? a.$to : a.$from, l = a.empty;
    if (a instanceof De) {
      if (!s.endOfTextblock(r) || o.depth == 0) return false;
      l = false, o = n.doc.resolve(e > 0 ? o.after() : o.before());
    }
    let u = he.findGapCursorFrom(o, e, l);
    return u ? (i && i(n.tr.setSelection(new he(u))), true) : false;
  };
}
function Bp(t9, e, r) {
  if (!t9 || !t9.editable) return false;
  let n = t9.state.doc.resolve(e);
  if (!he.valid(n)) return false;
  let i = t9.posAtCoords({ left: r.clientX, top: r.clientY });
  return i && i.inside > -1 && Gr.isSelectable(t9.state.doc.nodeAt(i.inside)) ? false : (t9.dispatch(t9.state.tr.setSelection(new he(n))), true);
}
function Hp(t9, e) {
  if (e.inputType != "insertCompositionText" || !(t9.state.selection instanceof he)) return false;
  let { $from: r } = t9.state.selection, n = r.parent.contentMatchAt(r.index()).findWrapping(t9.state.schema.nodes.text);
  if (!n) return false;
  let i = Be.empty;
  for (let a = n.length - 1; a >= 0; a--) i = Be.from(n[a].createAndFill(null, i));
  let s = t9.state.tr.replace(r.pos, r.pos, new st(i, 0, 0));
  return s.setSelection(De.near(s.doc.resolve(r.pos + 1))), t9.dispatch(s), false;
}
function Pp(t9) {
  if (!(t9.selection instanceof he)) return null;
  let e = document.createElement("div");
  return e.className = "ProseMirror-gapcursor", at.create(t9.doc, [ke.widget(t9.selection.head, e, { key: "gapcursor" })]);
}
const qp = /* @__PURE__ */ new Set(["bibliography", "footnoteList"]);
function V0(t9) {
  let e = 0;
  return t9.forEach((r, n) => {
    qp.has(r.type.name) || (e = n + r.nodeSize);
  }), e;
}
function Fp(t9) {
  return Ne.findFrom(t9.resolve(V0(t9)), -1, true) ?? Ne.atStart(t9);
}
const $p = 300, jp = (t9, e) => za(t9, e).catch((r) => {
  if (!(r instanceof tc)) throw r;
  return Sc(r), za(t9, e, _h);
});
function Fc(t9, e) {
  const r = fn(t9);
  return `<h2>${Xu(e)}</h2>` + [...r.querySelectorAll("p")].map((n) => `<p>${Qn(n.textContent || "")}</p>`).join("");
}
const xr = (t9) => t9?.type.name === "bibliography";
function $c(t9) {
  let e;
  return t9.descendants((r, n) => {
    if (e) return false;
    xr(r) && (e = { pos: n, node: r });
  }), e;
}
function Wp(t9) {
  const e = [];
  return t9.descendants((r, n) => {
    xr(r) && e.push(n);
  }), e;
}
function Up(t9) {
  const e = [], r = [];
  let n;
  t9.doc.descendants((a) => {
    xr(a) && e.push(a.attrs.citationStyle), a.type.name === "citation" && (r.push([a.attrs, a.marks]), n ??= a.attrs.citationStyle);
  });
  const i = mr(t9)?.bibliographyFrom ?? 1 / 0, s = [];
  if (i !== 1 / 0) {
    const a = t9.doc.resolve(i).index(0);
    t9.doc.forEach((o, l, u) => {
      u >= a && !xr(o) && s.push(o);
    });
  }
  return { styles: e, citationStyle: n, citations: JSON.stringify(r), authored: s };
}
const _p = (t9, e) => t9.citationStyle === e.citationStyle && t9.styles.join() === e.styles.join() && t9.citations === e.citations && t9.authored.length === e.authored.length && t9.authored.every((r, n) => r.eq(e.authored[n]));
let Vp = 0;
function Gp(t9, e, r) {
  t9.chain().focus().deleteRange({ from: e, to: e + r.nodeSize }).run();
  const n = `bibliography:${Vp += 1}`;
  Fu(t9, n, { from: e, to: e });
  const i = () => $u(t9, n);
  pn("References deleted", { action: { label: "Undo", onClick: () => {
    const s = ju(t9, n);
    if (i(), !s || t9.isDestroyed || !t9.isEditable) return;
    const { doc: a } = t9.state;
    if ($c(a)) return;
    const o = a.resolve(s.from), l = o.depth ? o.after(1) : o.pos;
    t9.view.dispatch(t9.state.tr.insert(l, r).scrollIntoView());
  } }, onDismiss: i, onAutoClose: i });
}
function Go(t9) {
  const e = document.createElement("div");
  return e.setAttribute("data-bibliography", ""), e.setAttribute("data-citation-style", t9.attrs.citationStyle), e.className = "writer-bibliography", e;
}
const $a = (t9) => Fc(t9.attrs.html || "<p>No sources cited yet.</p>", t9.attrs.citationStyle), Kp = (t9) => [...fn($a(t9)).querySelectorAll("h2, p")].map((e) => e.textContent ?? "").join(`
`);
function ja(t9, e, r) {
  const n = e + r.nodeSize;
  return t9.nodeAt(n)?.isTextblock ? De.create(t9, n + 1) : new he(t9.resolve(n));
}
function Yp(t9, e) {
  const r = t9.resolve(e);
  return r.nodeBefore?.isTextblock ? De.create(t9, e - 1) : new he(r);
}
function Ko(t9, e) {
  const { state: r, view: n } = t9, { $from: i, empty: s } = r.selection;
  if (!s || i.depth === 0) return false;
  const a = e === "backward";
  if (i.parentOffset !== (a ? 0 : i.parent.content.size)) return false;
  const [o, l] = [i.before(), i.after()], u = a ? r.doc.resolve(o).nodeBefore : r.doc.resolve(l).nodeAfter;
  if (!xr(u)) return false;
  if (i.parent.content.size || i.depth !== 1) return true;
  const c = r.tr.delete(o, l);
  return c.setSelection(a ? ja(c.doc, o - u.nodeSize, u) : Yp(c.doc, o)), n.dispatch(c.scrollIntoView()), true;
}
const Xp = pe.create({ name: "bibliography", group: "block", atom: true, selectable: false, addAttributes() {
  return { citationStyle: { default: "apa", parseHTML: (t9) => t9.getAttribute("data-citation-style") || "apa", rendered: false }, html: { default: "", parseHTML: (t9) => Fc(t9.innerHTML, t9.getAttribute("data-citation-style") || "apa"), rendered: false } };
}, parseHTML() {
  return [{ tag: "div[data-bibliography]" }];
}, extendNodeSchema(t9) {
  return t9.name === "bibliography" ? { copyText: Kp } : {};
}, renderHTML({ node: t9 }) {
  const e = Go(t9);
  return e.innerHTML = $a(t9), e;
}, addNodeView() {
  return ({ node: t9, getPos: e, editor: r }) => {
    const n = Go(t9), i = document.createElement("div"), s = document.createElement("button");
    s.type = "button", s.className = "writer-bibliography-delete eui-button eui-danger eui-size-sm", s.textContent = "Delete references", s.addEventListener("mousedown", (o) => o.preventDefault()), s.addEventListener("click", () => {
      const o = typeof e == "function" ? e() : void 0;
      if (o === void 0) return;
      const l = r.state.doc.nodeAt(o);
      xr(l) && Gp(r, o, l);
    });
    const a = (o) => {
      n.setAttribute("data-citation-style", o.attrs.citationStyle), i.innerHTML = $a(o);
    };
    return a(t9), n.append(s, i), { dom: n, update: (o) => xr(o) ? (a(o), true) : false, stopEvent: (o) => s.contains(o.target), ignoreMutation: () => true };
  };
}, addCommands() {
  return { insertBibliography: (t9) => ({ tr: e, dispatch: r }) => {
    let n = $c(e.doc);
    if (!n) {
      if (Hh(e.doc, this.editor.storage.citation?.styleLocked === true)) return r && pn.error(Ph), false;
      if (!r) return true;
      const i = V0(e.doc), s = this.type.create({ citationStyle: t9 });
      e.insert(i, s), n = { pos: i, node: s };
    }
    return r && e.setSelection(ja(e.doc, n.pos, n.node)).scrollIntoView(), true;
  } };
}, addKeyboardShortcuts() {
  return { Backspace: ({ editor: t9 }) => Ko(t9, "backward"), Delete: ({ editor: t9 }) => Ko(t9, "forward") };
}, addProseMirrorPlugins() {
  const t9 = this.editor;
  return [new Se({ key: new Ae("bibliographyCaret"), props: { handleClickOn(e, r, n, i, s) {
    return !xr(n) || !e.editable ? false : (s.target?.closest?.(".writer-bibliography-delete") || (e.dispatch(e.state.tr.setSelection(ja(e.state.doc, i, n))), e.focus()), true);
  } } }), new Se({ key: new Ae("liveBibliography"), view() {
    let e, r = 0, n = false;
    const i = (o, l) => {
      const u = t9.state.tr, c = Wp(u.doc);
      c.length === o.styles.length && (c.forEach((h, p) => {
        const g = u.doc.nodeAt(h), y = { ...g.attrs, ...l(p) };
        (y.html !== g.attrs.html || y.citationStyle !== g.attrs.citationStyle) && u.setNodeMarkup(h, void 0, y);
      }), u.docChanged && t9.view.dispatch(u.setMeta("addToHistory", false)));
    }, s = async () => {
      if (n) return;
      const o = Up(t9.state);
      if (e && _p(o, e)) return;
      e = o;
      const l = ++r, u = fn(t9.getHTML()), c = (h) => o.citationStyle ?? o.styles[h];
      try {
        const h = await Promise.all(o.styles.map((p, g) => jp(u.body, c(g))));
        if (n || l !== r || t9.isDestroyed) return;
        i(o, (p) => ({ html: h[p], citationStyle: c(p) }));
      } catch {
        !n && l === r && i(o, () => ({ html: '<p role="alert">Bibliography could not be formatted. Try changing the citation style.</p>' }));
      }
    };
    queueMicrotask(() => void s());
    let a;
    return { update: (o, l) => {
      o.state.doc !== l.doc && (clearTimeout(a), a = setTimeout(() => void s(), $p));
    }, destroy: () => {
      clearTimeout(a), n = true, r++;
    } };
  } })];
} }), Jp = /^\s*>\s$/, Zp = pe.create({ name: "blockquote", addOptions() {
  return { HTMLAttributes: {} };
}, content: "block+", group: "block", defining: true, parseHTML() {
  return [{ tag: "blockquote" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["blockquote", re(this.options.HTMLAttributes, t9), 0];
}, addCommands() {
  return { setBlockquote: () => ({ commands: t9 }) => t9.wrapIn(this.name), toggleBlockquote: () => ({ commands: t9 }) => t9.toggleWrap(this.name), unsetBlockquote: () => ({ commands: t9 }) => t9.lift(this.name) };
}, addKeyboardShortcuts() {
  return { "Mod-Shift-b": () => this.editor.commands.toggleBlockquote() };
}, addInputRules() {
  return [Wn({ find: Jp, type: this.type })];
} }), Qp = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/, em = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g, tm = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/, rm = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g, nm = Pt.create({ name: "bold", addOptions() {
  return { HTMLAttributes: {} };
}, parseHTML() {
  return [{ tag: "strong" }, { tag: "b", getAttrs: (t9) => t9.style.fontWeight !== "normal" && null }, { style: "font-weight=400", clearMark: (t9) => t9.type.name === this.name }, { style: "font-weight", getAttrs: (t9) => /^(bold(er)?|[5-9]\d{2,})$/.test(t9) && null }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["strong", re(this.options.HTMLAttributes, t9), 0];
}, addCommands() {
  return { setBold: () => ({ commands: t9 }) => t9.setMark(this.name), toggleBold: () => ({ commands: t9 }) => t9.toggleMark(this.name), unsetBold: () => ({ commands: t9 }) => t9.unsetMark(this.name) };
}, addKeyboardShortcuts() {
  return { "Mod-b": () => this.editor.commands.toggleBold(), "Mod-B": () => this.editor.commands.toggleBold() };
}, addInputRules() {
  return [Kr({ find: Qp, type: this.type }), Kr({ find: tm, type: this.type })];
}, addPasteRules() {
  return [Sr({ find: em, type: this.type }), Sr({ find: rm, type: this.type })];
} }), im = "listItem", Yo = "textStyle", Xo = /^\s*([-+*])\s$/, sm = pe.create({ name: "bulletList", addOptions() {
  return { itemTypeName: "listItem", HTMLAttributes: {}, keepMarks: false, keepAttributes: false };
}, group: "block list", content() {
  return `${this.options.itemTypeName}+`;
}, parseHTML() {
  return [{ tag: "ul" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["ul", re(this.options.HTMLAttributes, t9), 0];
}, addCommands() {
  return { toggleBulletList: () => ({ commands: t9, chain: e }) => this.options.keepAttributes ? e().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(im, this.editor.getAttributes(Yo)).run() : t9.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) };
}, addKeyboardShortcuts() {
  return { "Mod-Shift-8": () => this.editor.commands.toggleBulletList() };
}, addInputRules() {
  let t9 = Wn({ find: Xo, type: this.type });
  return (this.options.keepMarks || this.options.keepAttributes) && (t9 = Wn({ find: Xo, type: this.type, keepMarks: this.options.keepMarks, keepAttributes: this.options.keepAttributes, getAttributes: () => this.editor.getAttributes(Yo), editor: this.editor })), [t9];
} }), am = /(^|[^`])`([^`]+)`(?!`)/, om = /(^|[^`])`([^`]+)`(?!`)/g, jc = Pt.create({ name: "code", addOptions() {
  return { HTMLAttributes: {} };
}, excludes: "_", code: true, exitable: true, parseHTML() {
  return [{ tag: "code" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["code", re(this.options.HTMLAttributes, t9), 0];
}, addCommands() {
  return { setCode: () => ({ commands: t9 }) => t9.setMark(this.name), toggleCode: () => ({ commands: t9 }) => t9.toggleMark(this.name), unsetCode: () => ({ commands: t9 }) => t9.unsetMark(this.name) };
}, addKeyboardShortcuts() {
  return { "Mod-e": () => this.editor.commands.toggleCode() };
}, addInputRules() {
  return [Kr({ find: am, type: this.type })];
}, addPasteRules() {
  return [Sr({ find: om, type: this.type })];
} }), lm = /^```([a-z]+)?[\s\n]$/, um = /^~~~([a-z]+)?[\s\n]$/, cm = pe.create({ name: "codeBlock", addOptions() {
  return { languageClassPrefix: "language-", exitOnTripleEnter: true, exitOnArrowDown: true, defaultLanguage: null, HTMLAttributes: {} };
}, content: "text*", marks: "", group: "block", code: true, defining: true, addAttributes() {
  return { language: { default: this.options.defaultLanguage, parseHTML: (t9) => {
    var e;
    const { languageClassPrefix: r } = this.options, s = [...((e = t9.firstElementChild) === null || e === void 0 ? void 0 : e.classList) || []].filter((a) => a.startsWith(r)).map((a) => a.replace(r, ""))[0];
    return s || null;
  }, rendered: false } };
}, parseHTML() {
  return [{ tag: "pre", preserveWhitespace: "full" }];
}, renderHTML({ node: t9, HTMLAttributes: e }) {
  return ["pre", re(this.options.HTMLAttributes, e), ["code", { class: t9.attrs.language ? this.options.languageClassPrefix + t9.attrs.language : null }, 0]];
}, addCommands() {
  return { setCodeBlock: (t9) => ({ commands: e }) => e.setNode(this.name, t9), toggleCodeBlock: (t9) => ({ commands: e }) => e.toggleNode(this.name, "paragraph", t9) };
}, addKeyboardShortcuts() {
  return { "Mod-Alt-c": () => this.editor.commands.toggleCodeBlock(), Backspace: () => {
    const { empty: t9, $anchor: e } = this.editor.state.selection, r = e.pos === 1;
    return !t9 || e.parent.type.name !== this.name ? false : r || !e.parent.textContent.length ? this.editor.commands.clearNodes() : false;
  }, Enter: ({ editor: t9 }) => {
    if (!this.options.exitOnTripleEnter) return false;
    const { state: e } = t9, { selection: r } = e, { $from: n, empty: i } = r;
    if (!i || n.parent.type !== this.type) return false;
    const s = n.parentOffset === n.parent.nodeSize - 2, a = n.parent.textContent.endsWith(`

`);
    return !s || !a ? false : t9.chain().command(({ tr: o }) => (o.delete(n.pos - 2, n.pos), true)).exitCode().run();
  }, ArrowDown: ({ editor: t9 }) => {
    if (!this.options.exitOnArrowDown) return false;
    const { state: e } = t9, { selection: r, doc: n } = e, { $from: i, empty: s } = r;
    if (!s || i.parent.type !== this.type || !(i.parentOffset === i.parent.nodeSize - 2)) return false;
    const o = i.after();
    return o === void 0 ? false : n.nodeAt(o) ? t9.commands.command(({ tr: u }) => (u.setSelection(Ne.near(n.resolve(o))), true)) : t9.commands.exitCode();
  } };
}, addInputRules() {
  return [Ea({ find: lm, type: this.type, getAttributes: (t9) => ({ language: t9[1] }) }), Ea({ find: um, type: this.type, getAttributes: (t9) => ({ language: t9[1] }) })];
}, addProseMirrorPlugins() {
  return [new Se({ key: new Ae("codeBlockVSCodeHandler"), props: { handlePaste: (t9, e) => {
    if (!e.clipboardData || this.editor.isActive(this.type.name)) return false;
    const r = e.clipboardData.getData("text/plain"), n = e.clipboardData.getData("vscode-editor-data"), i = n ? JSON.parse(n) : void 0, s = i?.mode;
    if (!r || !s) return false;
    const { tr: a, schema: o } = t9.state, l = o.text(r.replace(/\r\n?/g, `
`));
    return a.replaceSelectionWith(this.type.create({ language: s }, l)), a.selection.$from.parent.type !== this.type && a.setSelection(De.near(a.doc.resolve(Math.max(0, a.selection.from - 2)))), a.setMeta("paste", true), t9.dispatch(a), true;
  } } })];
} }), Wc = pe.create({ name: "doc", topNode: true, content: "block+" });
function dm(t9 = {}) {
  return new Se({ view(e) {
    return new hm(e, t9);
  } });
}
class hm {
  constructor(e, r) {
    var n;
    this.editorView = e, this.cursorPos = null, this.element = null, this.timeout = -1, this.lastDragEvent = null, this.width = (n = r.width) !== null && n !== void 0 ? n : 1, this.color = r.color === false ? void 0 : r.color || "black", this.class = r.class, this.handlers = ["dragover", "dragend", "drop", "dragleave"].map((i) => {
      let s = (a) => {
        this[i](a);
      };
      return e.dom.addEventListener(i, s), { name: i, handler: s };
    });
  }
  destroy() {
    this.handlers.forEach(({ name: e, handler: r }) => this.editorView.dom.removeEventListener(e, r));
  }
  update(e, r) {
    if (this.cursorPos != null && r.doc != e.state.doc) if (this.lastDragEvent) {
      let n = this.computeTarget(this.lastDragEvent);
      n == this.cursorPos ? this.updateOverlay() : this.setCursor(n);
    } else this.updateOverlay();
  }
  setCursor(e) {
    e != this.cursorPos && (this.cursorPos = e, e == null ? (this.element.parentNode.removeChild(this.element), this.element = null) : this.updateOverlay());
  }
  updateOverlay() {
    let e = this.editorView.state.doc.resolve(this.cursorPos), r = !e.parent.inlineContent, n, i = this.editorView.dom, s = i.getBoundingClientRect(), a = s.width / i.offsetWidth, o = s.height / i.offsetHeight;
    if (r) {
      let h = e.nodeBefore, p = e.nodeAfter;
      if (h || p) {
        let g = this.editorView.nodeDOM(this.cursorPos - (h ? h.nodeSize : 0));
        if (g) {
          let y = g.getBoundingClientRect(), S = h ? y.bottom : y.top;
          h && p && (S = (S + this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect().top) / 2);
          let A = this.width / 2 * o;
          n = { left: y.left, right: y.right, top: S - A, bottom: S + A };
        }
      }
    }
    if (!n) {
      let h = this.editorView.coordsAtPos(this.cursorPos), p = this.width / 2 * a;
      n = { left: h.left - p, right: h.left + p, top: h.top, bottom: h.bottom };
    }
    let l = this.editorView.dom.offsetParent;
    this.element || (this.element = l.appendChild(document.createElement("div")), this.class && (this.element.className = this.class), this.element.style.cssText = "position: absolute; z-index: 50; pointer-events: none;", this.color && (this.element.style.backgroundColor = this.color)), this.element.classList.toggle("prosemirror-dropcursor-block", r), this.element.classList.toggle("prosemirror-dropcursor-inline", !r);
    let u, c;
    if (!l || l == document.body && getComputedStyle(l).position == "static") u = -pageXOffset, c = -pageYOffset;
    else {
      let h = l.getBoundingClientRect(), p = h.width / l.offsetWidth, g = h.height / l.offsetHeight;
      u = h.left - l.scrollLeft * p, c = h.top - l.scrollTop * g;
    }
    this.element.style.left = (n.left - u) / a + "px", this.element.style.top = (n.top - c) / o + "px", this.element.style.width = (n.right - n.left) / a + "px", this.element.style.height = (n.bottom - n.top) / o + "px";
  }
  scheduleRemoval(e) {
    clearTimeout(this.timeout), this.timeout = setTimeout(() => this.setCursor(null), e);
  }
  computeTarget(e) {
    let r = this.editorView.posAtCoords({ left: e.clientX, top: e.clientY }), n = r && r.inside >= 0 && this.editorView.state.doc.nodeAt(r.inside), i = n && n.type.spec.disableDropCursor, s = typeof i == "function" ? i(this.editorView, r, e) : i;
    if (!r || s) return null;
    let a = r.pos;
    if (this.editorView.dragging && this.editorView.dragging.slice) {
      let o = nh(this.editorView.state.doc, a, this.editorView.dragging.slice);
      o != null && (a = o);
    }
    return a;
  }
  dragover(e) {
    if (!this.editorView.editable) return;
    this.lastDragEvent = e;
    let r = this.computeTarget(e);
    r != null && (this.setCursor(r), this.scheduleRemoval(5e3));
  }
  dragend() {
    this.scheduleRemoval(20);
  }
  drop() {
    this.scheduleRemoval(20);
  }
  dragleave(e) {
    this.editorView.dom.contains(e.relatedTarget) || this.setCursor(null);
  }
}
const fm = He.create({ name: "dropCursor", addOptions() {
  return { color: "currentColor", width: 1, class: void 0 };
}, addProseMirrorPlugins() {
  return [dm(this.options)];
} }), pm = He.create({ name: "gapCursor", addProseMirrorPlugins() {
  return [Ip()];
}, extendNodeSchema(t9) {
  var e;
  const r = { name: t9.name, options: t9.options, storage: t9.storage };
  return { allowGapCursor: (e = _u(Vu(t9, "allowGapCursor", r))) !== null && e !== void 0 ? e : null };
} }), mm = pe.create({ name: "hardBreak", addOptions() {
  return { keepMarks: true, HTMLAttributes: {} };
}, inline: true, group: "inline", selectable: false, linebreakReplacement: true, parseHTML() {
  return [{ tag: "br" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["br", re(this.options.HTMLAttributes, t9)];
}, renderText() {
  return `
`;
}, addCommands() {
  return { setHardBreak: () => ({ commands: t9, chain: e, state: r, editor: n }) => t9.first([() => t9.exitCode(), () => t9.command(() => {
    const { selection: i, storedMarks: s } = r;
    if (i.$from.parent.type.spec.isolating) return false;
    const { keepMarks: a } = this.options, { splittableMarks: o } = n.extensionManager, l = s || i.$to.parentOffset && i.$from.marks();
    return e().insertContent({ type: this.name }).command(({ tr: u, dispatch: c }) => {
      if (c && l && a) {
        const h = l.filter((p) => o.includes(p.type.name));
        u.ensureMarks(h);
      }
      return true;
    }).run();
  })]) };
}, addKeyboardShortcuts() {
  return { "Mod-Enter": () => this.editor.commands.setHardBreak(), "Shift-Enter": () => this.editor.commands.setHardBreak() };
} }), gm = pe.create({ name: "heading", addOptions() {
  return { levels: [1, 2, 3, 4, 5, 6], HTMLAttributes: {} };
}, content: "inline*", group: "block", defining: true, addAttributes() {
  return { level: { default: 1, rendered: false } };
}, parseHTML() {
  return this.options.levels.map((t9) => ({ tag: `h${t9}`, attrs: { level: t9 } }));
}, renderHTML({ node: t9, HTMLAttributes: e }) {
  return [`h${this.options.levels.includes(t9.attrs.level) ? t9.attrs.level : this.options.levels[0]}`, re(this.options.HTMLAttributes, e), 0];
}, addCommands() {
  return { setHeading: (t9) => ({ commands: e }) => this.options.levels.includes(t9.level) ? e.setNode(this.name, t9) : false, toggleHeading: (t9) => ({ commands: e }) => this.options.levels.includes(t9.level) ? e.toggleNode(this.name, "paragraph", t9) : false };
}, addKeyboardShortcuts() {
  return this.options.levels.reduce((t9, e) => ({ ...t9, [`Mod-Alt-${e}`]: () => this.editor.commands.toggleHeading({ level: e }) }), {});
}, addInputRules() {
  return this.options.levels.map((t9) => Ea({ find: new RegExp(`^(#{${Math.min(...this.options.levels)},${t9}})\\s$`), type: this.type, getAttributes: { level: t9 } }));
} });
var Fi = 200, Ie = function() {
};
Ie.prototype.append = function(e) {
  return e.length ? (e = Ie.from(e), !this.length && e || e.length < Fi && this.leafAppend(e) || this.length < Fi && e.leafPrepend(this) || this.appendInner(e)) : this;
};
Ie.prototype.prepend = function(e) {
  return e.length ? Ie.from(e).append(this) : this;
};
Ie.prototype.appendInner = function(e) {
  return new vm(this, e);
};
Ie.prototype.slice = function(e, r) {
  return e === void 0 && (e = 0), r === void 0 && (r = this.length), e >= r ? Ie.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, r));
};
Ie.prototype.get = function(e) {
  if (!(e < 0 || e >= this.length)) return this.getInner(e);
};
Ie.prototype.forEach = function(e, r, n) {
  r === void 0 && (r = 0), n === void 0 && (n = this.length), r <= n ? this.forEachInner(e, r, n, 0) : this.forEachInvertedInner(e, r, n, 0);
};
Ie.prototype.map = function(e, r, n) {
  r === void 0 && (r = 0), n === void 0 && (n = this.length);
  var i = [];
  return this.forEach(function(s, a) {
    return i.push(e(s, a));
  }, r, n), i;
};
Ie.from = function(e) {
  return e instanceof Ie ? e : e && e.length ? new Uc(e) : Ie.empty;
};
var Uc = (function(t9) {
  function e(n) {
    t9.call(this), this.values = n;
  }
  t9 && (e.__proto__ = t9), e.prototype = Object.create(t9 && t9.prototype), e.prototype.constructor = e;
  var r = { length: { configurable: true }, depth: { configurable: true } };
  return e.prototype.flatten = function() {
    return this.values;
  }, e.prototype.sliceInner = function(i, s) {
    return i == 0 && s == this.length ? this : new e(this.values.slice(i, s));
  }, e.prototype.getInner = function(i) {
    return this.values[i];
  }, e.prototype.forEachInner = function(i, s, a, o) {
    for (var l = s; l < a; l++) if (i(this.values[l], o + l) === false) return false;
  }, e.prototype.forEachInvertedInner = function(i, s, a, o) {
    for (var l = s - 1; l >= a; l--) if (i(this.values[l], o + l) === false) return false;
  }, e.prototype.leafAppend = function(i) {
    if (this.length + i.length <= Fi) return new e(this.values.concat(i.flatten()));
  }, e.prototype.leafPrepend = function(i) {
    if (this.length + i.length <= Fi) return new e(i.flatten().concat(this.values));
  }, r.length.get = function() {
    return this.values.length;
  }, r.depth.get = function() {
    return 0;
  }, Object.defineProperties(e.prototype, r), e;
})(Ie);
Ie.empty = new Uc([]);
var vm = (function(t9) {
  function e(r, n) {
    t9.call(this), this.left = r, this.right = n, this.length = r.length + n.length, this.depth = Math.max(r.depth, n.depth) + 1;
  }
  return t9 && (e.__proto__ = t9), e.prototype = Object.create(t9 && t9.prototype), e.prototype.constructor = e, e.prototype.flatten = function() {
    return this.left.flatten().concat(this.right.flatten());
  }, e.prototype.getInner = function(n) {
    return n < this.left.length ? this.left.get(n) : this.right.get(n - this.left.length);
  }, e.prototype.forEachInner = function(n, i, s, a) {
    var o = this.left.length;
    if (i < o && this.left.forEachInner(n, i, Math.min(s, o), a) === false || s > o && this.right.forEachInner(n, Math.max(i - o, 0), Math.min(this.length, s) - o, a + o) === false) return false;
  }, e.prototype.forEachInvertedInner = function(n, i, s, a) {
    var o = this.left.length;
    if (i > o && this.right.forEachInvertedInner(n, i - o, Math.max(s, o) - o, a + o) === false || s < o && this.left.forEachInvertedInner(n, Math.min(i, o), s, a) === false) return false;
  }, e.prototype.sliceInner = function(n, i) {
    if (n == 0 && i == this.length) return this;
    var s = this.left.length;
    return i <= s ? this.left.slice(n, i) : n >= s ? this.right.slice(n - s, i - s) : this.left.slice(n, s).append(this.right.slice(0, i - s));
  }, e.prototype.leafAppend = function(n) {
    var i = this.right.leafAppend(n);
    if (i) return new e(this.left, i);
  }, e.prototype.leafPrepend = function(n) {
    var i = this.left.leafPrepend(n);
    if (i) return new e(i, this.right);
  }, e.prototype.appendInner = function(n) {
    return this.left.depth >= Math.max(this.right.depth, n.depth) + 1 ? new e(this.left, new e(this.right, n)) : new e(this, n);
  }, e;
})(Ie);
const bm = 500;
class Tt {
  constructor(e, r) {
    this.items = e, this.eventCount = r;
  }
  popEvent(e, r) {
    if (this.eventCount == 0) return null;
    let n = this.items.length;
    for (; ; n--) if (this.items.get(n - 1).selection) {
      --n;
      break;
    }
    let i, s;
    r && (i = this.remapping(n, this.items.length), s = i.maps.length);
    let a = e.tr, o, l, u = [], c = [];
    return this.items.forEach((h, p) => {
      if (!h.step) {
        i || (i = this.remapping(n, p + 1), s = i.maps.length), s--, c.push(h);
        return;
      }
      if (i) {
        c.push(new zt(h.map));
        let g = h.step.map(i.slice(s)), y;
        g && a.maybeStep(g).doc && (y = a.mapping.maps[a.mapping.maps.length - 1], u.push(new zt(y, void 0, void 0, u.length + c.length))), s--, y && i.appendMap(y, s);
      } else a.maybeStep(h.step);
      if (h.selection) return o = i ? h.selection.map(i.slice(s)) : h.selection, l = new Tt(this.items.slice(0, n).append(c.reverse().concat(u)), this.eventCount - 1), false;
    }, this.items.length, 0), { remaining: l, transform: a, selection: o };
  }
  addTransform(e, r, n, i) {
    let s = [], a = this.eventCount, o = this.items, l = !i && o.length ? o.get(o.length - 1) : null;
    for (let c = 0; c < e.steps.length; c++) {
      let h = e.steps[c].invert(e.docs[c]), p = new zt(e.mapping.maps[c], h, r), g;
      (g = l && l.merge(p)) && (p = g, c ? s.pop() : o = o.slice(0, o.length - 1)), s.push(p), r && (a++, r = void 0), i || (l = p);
    }
    let u = a - n.depth;
    return u > wm && (o = ym(o, u), a -= u), new Tt(o.append(s), a);
  }
  remapping(e, r) {
    let n = new ih();
    return this.items.forEach((i, s) => {
      let a = i.mirrorOffset != null && s - i.mirrorOffset >= e ? n.maps.length - i.mirrorOffset : void 0;
      n.appendMap(i.map, a);
    }, e, r), n;
  }
  addMaps(e) {
    return this.eventCount == 0 ? this : new Tt(this.items.append(e.map((r) => new zt(r))), this.eventCount);
  }
  rebased(e, r) {
    if (!this.eventCount) return this;
    let n = [], i = Math.max(0, this.items.length - r), s = e.mapping, a = e.steps.length, o = this.eventCount;
    this.items.forEach((p) => {
      p.selection && o--;
    }, i);
    let l = r;
    this.items.forEach((p) => {
      let g = s.getMirror(--l);
      if (g == null) return;
      a = Math.min(a, g);
      let y = s.maps[g];
      if (p.step) {
        let S = e.steps[g].invert(e.docs[g]), A = p.selection && p.selection.map(s.slice(l + 1, g));
        A && o++, n.push(new zt(y, S, A));
      } else n.push(new zt(y));
    }, i);
    let u = [];
    for (let p = r; p < a; p++) u.push(new zt(s.maps[p]));
    let c = this.items.slice(0, i).append(u).append(n), h = new Tt(c, o);
    return h.emptyItemCount() > bm && (h = h.compress(this.items.length - n.length)), h;
  }
  emptyItemCount() {
    let e = 0;
    return this.items.forEach((r) => {
      r.step || e++;
    }), e;
  }
  compress(e = this.items.length) {
    let r = this.remapping(0, e), n = r.maps.length, i = [], s = 0;
    return this.items.forEach((a, o) => {
      if (o >= e) i.push(a), a.selection && s++;
      else if (a.step) {
        let l = a.step.map(r.slice(n)), u = l && l.getMap();
        if (n--, u && r.appendMap(u, n), l) {
          let c = a.selection && a.selection.map(r.slice(n));
          c && s++;
          let h = new zt(u.invert(), l, c), p, g = i.length - 1;
          (p = i.length && i[g].merge(h)) ? i[g] = p : i.push(h);
        }
      } else a.map && n--;
    }, this.items.length, 0), new Tt(Ie.from(i.reverse()), s);
  }
}
Tt.empty = new Tt(Ie.empty, 0);
function ym(t9, e) {
  let r;
  return t9.forEach((n, i) => {
    if (n.selection && e-- == 0) return r = i, false;
  }), t9.slice(r);
}
class zt {
  constructor(e, r, n, i) {
    this.map = e, this.step = r, this.selection = n, this.mirrorOffset = i;
  }
  merge(e) {
    if (this.step && e.step && !e.selection) {
      let r = e.step.merge(this.step);
      if (r) return new zt(r.getMap().invert(), r, this.selection);
    }
  }
}
class dr {
  constructor(e, r, n, i, s) {
    this.done = e, this.undone = r, this.prevRanges = n, this.prevTime = i, this.prevComposition = s;
  }
}
const wm = 20;
function xm(t9, e, r, n) {
  let i = r.getMeta(Qt), s;
  if (i) return i.historyState;
  r.getMeta(_c) && (t9 = new dr(t9.done, t9.undone, null, 0, -1));
  let a = r.getMeta("appendedTransaction");
  if (r.steps.length == 0) return t9;
  if (a && a.getMeta(Qt)) return a.getMeta(Qt).redo ? new dr(t9.done.addTransform(r, void 0, n, zi(e)), t9.undone, Jo(r.mapping.maps), t9.prevTime, t9.prevComposition) : new dr(t9.done, t9.undone.addTransform(r, void 0, n, zi(e)), null, t9.prevTime, t9.prevComposition);
  if (r.getMeta("addToHistory") !== false && !(a && a.getMeta("addToHistory") === false)) {
    let o = r.getMeta("composition"), l = t9.prevTime == 0 || !a && t9.prevComposition != o && (t9.prevTime < (r.time || 0) - n.newGroupDelay || !Sm(r, t9.prevRanges)), u = a ? Ys(t9.prevRanges, r.mapping) : Jo(r.mapping.maps);
    return new dr(t9.done.addTransform(r, l ? e.selection.getBookmark() : void 0, n, zi(e)), Tt.empty, u, r.time, o ?? t9.prevComposition);
  } else return (s = r.getMeta("rebased")) ? new dr(t9.done.rebased(r, s), t9.undone.rebased(r, s), Ys(t9.prevRanges, r.mapping), t9.prevTime, t9.prevComposition) : new dr(t9.done.addMaps(r.mapping.maps), t9.undone.addMaps(r.mapping.maps), Ys(t9.prevRanges, r.mapping), t9.prevTime, t9.prevComposition);
}
function Sm(t9, e) {
  if (!e) return false;
  if (!t9.docChanged) return true;
  let r = false;
  return t9.mapping.maps[0].forEach((n, i) => {
    for (let s = 0; s < e.length; s += 2) n <= e[s + 1] && i >= e[s] && (r = true);
  }), r;
}
function Jo(t9) {
  let e = [];
  for (let r = t9.length - 1; r >= 0 && e.length == 0; r--) t9[r].forEach((n, i, s, a) => e.push(s, a));
  return e;
}
function Ys(t9, e) {
  if (!t9) return null;
  let r = [];
  for (let n = 0; n < t9.length; n += 2) {
    let i = e.map(t9[n], 1), s = e.map(t9[n + 1], -1);
    i <= s && r.push(i, s);
  }
  return r;
}
function km(t9, e, r) {
  let n = zi(e), i = Qt.get(e).spec.config, s = (r ? t9.undone : t9.done).popEvent(e, n);
  if (!s) return null;
  let a = s.selection.resolve(s.transform.doc), o = (r ? t9.done : t9.undone).addTransform(s.transform, e.selection.getBookmark(), i, n), l = new dr(r ? o : s.remaining, r ? s.remaining : o, null, 0, -1);
  return s.transform.setSelection(a).setMeta(Qt, { redo: r, historyState: l });
}
let Xs = false, Zo = null;
function zi(t9) {
  let e = t9.plugins;
  if (Zo != e) {
    Xs = false, Zo = e;
    for (let r = 0; r < e.length; r++) if (e[r].spec.historyPreserveItems) {
      Xs = true;
      break;
    }
  }
  return Xs;
}
function Wa(t9) {
  return t9.setMeta(_c, true);
}
const Qt = new Ae("history"), _c = new Ae("closeHistory");
function Am(t9 = {}) {
  return t9 = { depth: t9.depth || 100, newGroupDelay: t9.newGroupDelay || 500 }, new Se({ key: Qt, state: { init() {
    return new dr(Tt.empty, Tt.empty, null, 0, -1);
  }, apply(e, r, n) {
    return xm(r, n, e, t9);
  } }, config: t9, props: { handleDOMEvents: { beforeinput(e, r) {
    let n = r.inputType, i = n == "historyUndo" ? Gc : n == "historyRedo" ? Kc : null;
    return !i || !e.editable ? false : (r.preventDefault(), i(e.state, e.dispatch));
  } } } });
}
function Vc(t9, e) {
  return (r, n) => {
    let i = Qt.getState(r);
    if (!i || (t9 ? i.undone : i.done).eventCount == 0) return false;
    if (n) {
      let s = km(i, r, t9);
      s && n(e ? s.scrollIntoView() : s);
    }
    return true;
  };
}
const Gc = Vc(false, true), Kc = Vc(true, true);
function T8(t9) {
  let e = Qt.getState(t9);
  return e ? e.done.eventCount : 0;
}
function M8(t9) {
  return t9.getMeta(Qt) != null;
}
const Tm = He.create({ name: "history", addOptions() {
  return { depth: 100, newGroupDelay: 500 };
}, addCommands() {
  return { undo: () => ({ state: t9, dispatch: e }) => Gc(t9, e), redo: () => ({ state: t9, dispatch: e }) => Kc(t9, e) };
}, addProseMirrorPlugins() {
  return [Am(this.options)];
}, addKeyboardShortcuts() {
  return { "Mod-z": () => this.editor.commands.undo(), "Shift-Mod-z": () => this.editor.commands.redo(), "Mod-y": () => this.editor.commands.redo(), "Mod-\u044F": () => this.editor.commands.undo(), "Shift-Mod-\u044F": () => this.editor.commands.redo() };
} }), Mm = pe.create({ name: "horizontalRule", addOptions() {
  return { HTMLAttributes: {} };
}, group: "block", parseHTML() {
  return [{ tag: "hr" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["hr", re(this.options.HTMLAttributes, t9)];
}, addCommands() {
  return { setHorizontalRule: () => ({ chain: t9, state: e }) => {
    if (!sh(e, e.schema.nodes[this.name])) return false;
    const { selection: r } = e, { $from: n, $to: i } = r, s = t9();
    return n.parentOffset === 0 ? s.insertContentAt({ from: Math.max(n.pos - 1, 0), to: i.pos }, { type: this.name }) : Ku(r) ? s.insertContentAt(i.pos, { type: this.name }) : s.insertContent({ type: this.name }), s.command(({ tr: a, dispatch: o }) => {
      var l;
      if (o) {
        const { $to: u } = a.selection, c = u.end();
        if (u.nodeAfter) u.nodeAfter.isTextblock ? a.setSelection(De.create(a.doc, u.pos + 1)) : u.nodeAfter.isBlock ? a.setSelection(Gr.create(a.doc, u.pos)) : a.setSelection(De.create(a.doc, u.pos));
        else {
          const h = (l = u.parent.type.contentMatch.defaultType) === null || l === void 0 ? void 0 : l.create();
          h && (a.insert(c, h), a.setSelection(De.create(a.doc, c + 1)));
        }
        a.scrollIntoView();
      }
      return true;
    }).run();
  } };
}, addInputRules() {
  return [Gu({ find: /^(?:---|—-|___\s|\*\*\*\s)$/, type: this.type })];
} }), Cm = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/, Em = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g, Lm = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/, zm = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g, Rm = Pt.create({ name: "italic", addOptions() {
  return { HTMLAttributes: {} };
}, parseHTML() {
  return [{ tag: "em" }, { tag: "i", getAttrs: (t9) => t9.style.fontStyle !== "normal" && null }, { style: "font-style=normal", clearMark: (t9) => t9.type.name === this.name }, { style: "font-style=italic" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["em", re(this.options.HTMLAttributes, t9), 0];
}, addCommands() {
  return { setItalic: () => ({ commands: t9 }) => t9.setMark(this.name), toggleItalic: () => ({ commands: t9 }) => t9.toggleMark(this.name), unsetItalic: () => ({ commands: t9 }) => t9.unsetMark(this.name) };
}, addKeyboardShortcuts() {
  return { "Mod-i": () => this.editor.commands.toggleItalic(), "Mod-I": () => this.editor.commands.toggleItalic() };
}, addInputRules() {
  return [Kr({ find: Cm, type: this.type }), Kr({ find: Lm, type: this.type })];
}, addPasteRules() {
  return [Sr({ find: Em, type: this.type }), Sr({ find: zm, type: this.type })];
} }), Yc = pe.create({ name: "listItem", addOptions() {
  return { HTMLAttributes: {}, bulletListTypeName: "bulletList", orderedListTypeName: "orderedList" };
}, content: "paragraph block*", defining: true, parseHTML() {
  return [{ tag: "li" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["li", re(this.options.HTMLAttributes, t9), 0];
}, addKeyboardShortcuts() {
  return { Enter: () => this.editor.commands.splitListItem(this.name), Tab: () => this.editor.commands.sinkListItem(this.name), "Shift-Tab": () => this.editor.commands.liftListItem(this.name) };
} }), Om = "listItem", Qo = "textStyle", el = /^(\d+)\.\s$/, Dm = pe.create({ name: "orderedList", addOptions() {
  return { itemTypeName: "listItem", HTMLAttributes: {}, keepMarks: false, keepAttributes: false };
}, group: "block list", content() {
  return `${this.options.itemTypeName}+`;
}, addAttributes() {
  return { start: { default: 1, parseHTML: (t9) => t9.hasAttribute("start") ? parseInt(t9.getAttribute("start") || "", 10) : 1 }, type: { default: null, parseHTML: (t9) => t9.getAttribute("type") } };
}, parseHTML() {
  return [{ tag: "ol" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  const { start: e, ...r } = t9;
  return e === 1 ? ["ol", re(this.options.HTMLAttributes, r), 0] : ["ol", re(this.options.HTMLAttributes, t9), 0];
}, addCommands() {
  return { toggleOrderedList: () => ({ commands: t9, chain: e }) => this.options.keepAttributes ? e().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(Om, this.editor.getAttributes(Qo)).run() : t9.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) };
}, addKeyboardShortcuts() {
  return { "Mod-Shift-7": () => this.editor.commands.toggleOrderedList() };
}, addInputRules() {
  let t9 = Wn({ find: el, type: this.type, getAttributes: (e) => ({ start: +e[1] }), joinPredicate: (e, r) => r.childCount + r.attrs.start === +e[1] });
  return (this.options.keepMarks || this.options.keepAttributes) && (t9 = Wn({ find: el, type: this.type, keepMarks: this.options.keepMarks, keepAttributes: this.options.keepAttributes, getAttributes: (e) => ({ start: +e[1], ...this.editor.getAttributes(Qo) }), joinPredicate: (e, r) => r.childCount + r.attrs.start === +e[1], editor: this.editor })), [t9];
} }), Xc = pe.create({ name: "paragraph", priority: 1e3, addOptions() {
  return { HTMLAttributes: {} };
}, group: "block", content: "inline*", parseHTML() {
  return [{ tag: "p" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["p", re(this.options.HTMLAttributes, t9), 0];
}, addCommands() {
  return { setParagraph: () => ({ commands: t9 }) => t9.setNode(this.name) };
}, addKeyboardShortcuts() {
  return { "Mod-Alt-0": () => this.editor.commands.setParagraph() };
} }), Im = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/, Nm = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g, Bm = Pt.create({ name: "strike", addOptions() {
  return { HTMLAttributes: {} };
}, parseHTML() {
  return [{ tag: "s" }, { tag: "del" }, { tag: "strike" }, { style: "text-decoration", consuming: false, getAttrs: (t9) => t9.includes("line-through") ? {} : false }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["s", re(this.options.HTMLAttributes, t9), 0];
}, addCommands() {
  return { setStrike: () => ({ commands: t9 }) => t9.setMark(this.name), toggleStrike: () => ({ commands: t9 }) => t9.toggleMark(this.name), unsetStrike: () => ({ commands: t9 }) => t9.unsetMark(this.name) };
}, addKeyboardShortcuts() {
  return { "Mod-Shift-s": () => this.editor.commands.toggleStrike() };
}, addInputRules() {
  return [Kr({ find: Im, type: this.type })];
}, addPasteRules() {
  return [Sr({ find: Nm, type: this.type })];
} }), Hm = pe.create({ name: "text", group: "inline" }), Pm = He.create({ name: "starterKit", addExtensions() {
  const t9 = [];
  return this.options.bold !== false && t9.push(nm.configure(this.options.bold)), this.options.blockquote !== false && t9.push(Zp.configure(this.options.blockquote)), this.options.bulletList !== false && t9.push(sm.configure(this.options.bulletList)), this.options.code !== false && t9.push(jc.configure(this.options.code)), this.options.codeBlock !== false && t9.push(cm.configure(this.options.codeBlock)), this.options.document !== false && t9.push(Wc.configure(this.options.document)), this.options.dropcursor !== false && t9.push(fm.configure(this.options.dropcursor)), this.options.gapcursor !== false && t9.push(pm.configure(this.options.gapcursor)), this.options.hardBreak !== false && t9.push(mm.configure(this.options.hardBreak)), this.options.heading !== false && t9.push(gm.configure(this.options.heading)), this.options.history !== false && t9.push(Tm.configure(this.options.history)), this.options.horizontalRule !== false && t9.push(Mm.configure(this.options.horizontalRule)), this.options.italic !== false && t9.push(Rm.configure(this.options.italic)), this.options.listItem !== false && t9.push(Yc.configure(this.options.listItem)), this.options.orderedList !== false && t9.push(Dm.configure(this.options.orderedList)), this.options.paragraph !== false && t9.push(Xc.configure(this.options.paragraph)), this.options.strike !== false && t9.push(Bm.configure(this.options.strike)), this.options.text !== false && t9.push(Hm.configure(this.options.text)), t9;
} });
let Ua, _a;
if (typeof WeakMap < "u") {
  let t9 = /* @__PURE__ */ new WeakMap();
  Ua = (e) => t9.get(e), _a = (e, r) => (t9.set(e, r), r);
} else {
  const t9 = [];
  let r = 0;
  Ua = (n) => {
    for (let i = 0; i < t9.length; i += 2) if (t9[i] == n) return t9[i + 1];
  }, _a = (n, i) => (r == 10 && (r = 0), t9[r++] = n, t9[r++] = i);
}
var xe = class {
  constructor(t9, e, r, n) {
    this.width = t9, this.height = e, this.map = r, this.problems = n;
  }
  findCell(t9) {
    for (let e = 0; e < this.map.length; e++) {
      const r = this.map[e];
      if (r != t9) continue;
      const n = e % this.width, i = e / this.width | 0;
      let s = n + 1, a = i + 1;
      for (let o = 1; s < this.width && this.map[e + o] == r; o++) s++;
      for (let o = 1; a < this.height && this.map[e + this.width * o] == r; o++) a++;
      return { left: n, top: i, right: s, bottom: a };
    }
    throw new RangeError(`No cell with offset ${t9} found`);
  }
  colCount(t9) {
    for (let e = 0; e < this.map.length; e++) if (this.map[e] == t9) return e % this.width;
    throw new RangeError(`No cell with offset ${t9} found`);
  }
  nextCell(t9, e, r) {
    const { left: n, right: i, top: s, bottom: a } = this.findCell(t9);
    return e == "horiz" ? (r < 0 ? n == 0 : i == this.width) ? null : this.map[s * this.width + (r < 0 ? n - 1 : i)] : (r < 0 ? s == 0 : a == this.height) ? null : this.map[n + this.width * (r < 0 ? s - 1 : a)];
  }
  rectBetween(t9, e) {
    const { left: r, right: n, top: i, bottom: s } = this.findCell(t9), { left: a, right: o, top: l, bottom: u } = this.findCell(e);
    return { left: Math.min(r, a), top: Math.min(i, l), right: Math.max(n, o), bottom: Math.max(s, u) };
  }
  cellsInRect(t9) {
    const e = [], r = {};
    for (let n = t9.top; n < t9.bottom; n++) for (let i = t9.left; i < t9.right; i++) {
      const s = n * this.width + i, a = this.map[s];
      r[a] || (r[a] = true, !(i == t9.left && i && this.map[s - 1] == a || n == t9.top && n && this.map[s - this.width] == a) && e.push(a));
    }
    return e;
  }
  positionAt(t9, e, r) {
    for (let n = 0, i = 0; ; n++) {
      const s = i + r.child(n).nodeSize;
      if (n == t9) {
        let a = e + t9 * this.width;
        const o = (t9 + 1) * this.width;
        for (; a < o && this.map[a] < i; ) a++;
        return a == o ? s - 1 : this.map[a];
      }
      i = s;
    }
  }
  static get(t9) {
    return Ua(t9) || _a(t9, qm(t9));
  }
};
function qm(t9) {
  if (t9.type.spec.tableRole != "table") throw new RangeError("Not a table node: " + t9.type.name);
  const e = Fm(t9), r = t9.childCount, n = [];
  let i = 0, s = null;
  const a = [];
  for (let u = 0, c = e * r; u < c; u++) n[u] = 0;
  for (let u = 0, c = 0; u < r; u++) {
    const h = t9.child(u);
    c++;
    for (let y = 0; ; y++) {
      for (; i < n.length && n[i] != 0; ) i++;
      if (y == h.childCount) break;
      const S = h.child(y), { colspan: A, rowspan: T, colwidth: L } = S.attrs;
      for (let C = 0; C < T; C++) {
        if (C + u >= r) {
          (s || (s = [])).push({ type: "overlong_rowspan", pos: c, n: T - C });
          break;
        }
        const b = i + C * e;
        for (let R = 0; R < A; R++) {
          n[b + R] == 0 ? n[b + R] = c : (s || (s = [])).push({ type: "collision", row: u, pos: c, n: A - R });
          const M = L && L[R];
          if (M) {
            const D = (b + R) % e * 2, F = a[D];
            F == null || F != M && a[D + 1] == 1 ? (a[D] = M, a[D + 1] = 1) : F == M && a[D + 1]++;
          }
        }
      }
      i += A, c += S.nodeSize;
    }
    const p = (u + 1) * e;
    let g = 0;
    for (; i < p; ) n[i++] == 0 && g++;
    g && (s || (s = [])).push({ type: "missing", row: u, n: g }), c++;
  }
  (e === 0 || r === 0) && (s || (s = [])).push({ type: "zero_sized" });
  const o = new xe(e, r, n, s);
  let l = false;
  for (let u = 0; !l && u < a.length; u += 2) a[u] != null && a[u + 1] < r && (l = true);
  return l && $m(o, a, t9), o;
}
function Fm(t9) {
  let e = -1, r = false;
  for (let n = 0; n < t9.childCount; n++) {
    const i = t9.child(n);
    let s = 0;
    if (r) for (let a = 0; a < n; a++) {
      const o = t9.child(a);
      for (let l = 0; l < o.childCount; l++) {
        const u = o.child(l);
        a + u.attrs.rowspan > n && (s += u.attrs.colspan);
      }
    }
    for (let a = 0; a < i.childCount; a++) {
      const o = i.child(a);
      s += o.attrs.colspan, o.attrs.rowspan > 1 && (r = true);
    }
    e == -1 ? e = s : e != s && (e = Math.max(e, s));
  }
  return e;
}
function $m(t9, e, r) {
  t9.problems || (t9.problems = []);
  const n = {};
  for (let i = 0; i < t9.map.length; i++) {
    const s = t9.map[i];
    if (n[s]) continue;
    n[s] = true;
    const a = r.nodeAt(s);
    if (!a) throw new RangeError(`No cell with offset ${s} found`);
    let o = null;
    const l = a.attrs;
    for (let u = 0; u < l.colspan; u++) {
      const c = e[(i + u) % t9.width * 2];
      c != null && (!l.colwidth || l.colwidth[u] != c) && ((o || (o = jm(l)))[u] = c);
    }
    o && t9.problems.unshift({ type: "colwidth mismatch", pos: s, colwidth: o });
  }
}
function jm(t9) {
  if (t9.colwidth) return t9.colwidth.slice();
  const e = [];
  for (let r = 0; r < t9.colspan; r++) e.push(0);
  return e;
}
function $e(t9) {
  let e = t9.cached.tableNodeTypes;
  if (!e) {
    e = t9.cached.tableNodeTypes = {};
    for (const r in t9.nodes) {
      const n = t9.nodes[r], i = n.spec.tableRole;
      i && (e[i] = n);
    }
  }
  return e;
}
const gr = new Ae("selectingCells");
function Yr(t9) {
  for (let e = t9.depth - 1; e > 0; e--) if (t9.node(e).type.spec.tableRole == "row") return t9.node(0).resolve(t9.before(e + 1));
  return null;
}
function Wm(t9) {
  for (let e = t9.depth; e > 0; e--) {
    const r = t9.node(e).type.spec.tableRole;
    if (r === "cell" || r === "header_cell") return t9.node(e);
  }
  return null;
}
function Ct(t9) {
  const e = t9.selection.$head;
  for (let r = e.depth; r > 0; r--) if (e.node(r).type.spec.tableRole == "row") return true;
  return false;
}
function Cs(t9) {
  const e = t9.selection;
  if ("$anchorCell" in e && e.$anchorCell) return e.$anchorCell.pos > e.$headCell.pos ? e.$anchorCell : e.$headCell;
  if ("node" in e && e.node && e.node.type.spec.tableRole == "cell") return e.$anchor;
  const r = Yr(e.$head) || Um(e.$head);
  if (r) return r;
  throw new RangeError(`No cell found around position ${e.head}`);
}
function Um(t9) {
  for (let e = t9.nodeAfter, r = t9.pos; e; e = e.firstChild, r++) {
    const n = e.type.spec.tableRole;
    if (n == "cell" || n == "header_cell") return t9.doc.resolve(r);
  }
  for (let e = t9.nodeBefore, r = t9.pos; e; e = e.lastChild, r--) {
    const n = e.type.spec.tableRole;
    if (n == "cell" || n == "header_cell") return t9.doc.resolve(r - e.nodeSize);
  }
}
function Va(t9) {
  return t9.parent.type.spec.tableRole == "row" && !!t9.nodeAfter;
}
function _m(t9) {
  return t9.node(0).resolve(t9.pos + t9.nodeAfter.nodeSize);
}
function G0(t9, e) {
  return t9.depth == e.depth && t9.pos >= e.start(-1) && t9.pos <= e.end(-1);
}
function Jc(t9, e, r) {
  const n = t9.node(-1), i = xe.get(n), s = t9.start(-1), a = i.nextCell(t9.pos - s, e, r);
  return a == null ? null : t9.node(0).resolve(s + a);
}
function Xr(t9, e, r = 1) {
  const n = { ...t9, colspan: t9.colspan - r };
  return n.colwidth && (n.colwidth = n.colwidth.slice(), n.colwidth.splice(e, r), n.colwidth.some((i) => i > 0) || (n.colwidth = null)), n;
}
function Zc(t9, e, r = 1) {
  const n = { ...t9, colspan: t9.colspan + r };
  if (n.colwidth) {
    n.colwidth = n.colwidth.slice();
    for (let i = 0; i < r; i++) n.colwidth.splice(e, 0, 0);
  }
  return n;
}
function Vm(t9, e, r) {
  const n = $e(e.type.schema).header_cell;
  for (let i = 0; i < t9.height; i++) if (e.nodeAt(t9.map[r + i * t9.width]).type != n) return false;
  return true;
}
var ue = class Yt extends Ne {
  constructor(e, r = e) {
    const n = e.node(-1), i = xe.get(n), s = e.start(-1), a = i.rectBetween(e.pos - s, r.pos - s), o = e.node(0), l = i.cellsInRect(a).filter((c) => c != r.pos - s);
    l.unshift(r.pos - s);
    const u = l.map((c) => {
      const h = n.nodeAt(c);
      if (!h) throw new RangeError(`No cell with offset ${c} found`);
      const p = s + c + 1;
      return new ah(o.resolve(p), o.resolve(p + h.content.size));
    });
    super(u[0].$from, u[0].$to, u), this.$anchorCell = e, this.$headCell = r;
  }
  map(e, r) {
    const n = e.resolve(r.map(this.$anchorCell.pos)), i = e.resolve(r.map(this.$headCell.pos));
    if (Va(n) && Va(i) && G0(n, i)) {
      const s = this.$anchorCell.node(-1) != n.node(-1);
      return s && this.isRowSelection() ? Yt.rowSelection(n, i) : s && this.isColSelection() ? Yt.colSelection(n, i) : new Yt(n, i);
    }
    return De.between(n, i);
  }
  content() {
    const e = this.$anchorCell.node(-1), r = xe.get(e), n = this.$anchorCell.start(-1), i = r.rectBetween(this.$anchorCell.pos - n, this.$headCell.pos - n), s = {}, a = [];
    for (let l = i.top; l < i.bottom; l++) {
      const u = [];
      for (let c = l * r.width + i.left, h = i.left; h < i.right; h++, c++) {
        const p = r.map[c];
        if (s[p]) continue;
        s[p] = true;
        const g = r.findCell(p);
        let y = e.nodeAt(p);
        if (!y) throw new RangeError(`No cell with offset ${p} found`);
        const S = i.left - g.left, A = g.right - i.right;
        if (S > 0 || A > 0) {
          let T = y.attrs;
          if (S > 0 && (T = Xr(T, 0, S)), A > 0 && (T = Xr(T, T.colspan - A, A)), g.left < i.left) {
            if (y = y.type.createAndFill(T), !y) throw new RangeError(`Could not create cell with attrs ${JSON.stringify(T)}`);
          } else y = y.type.create(T, y.content);
        }
        if (g.top < i.top || g.bottom > i.bottom) {
          const T = { ...y.attrs, rowspan: Math.min(g.bottom, i.bottom) - Math.max(g.top, i.top) };
          g.top < i.top ? y = y.type.createAndFill(T) : y = y.type.create(T, y.content);
        }
        u.push(y);
      }
      a.push(e.child(l).copy(Be.from(u)));
    }
    const o = this.isColSelection() && this.isRowSelection() ? e : a;
    return new st(Be.from(o), 1, 1);
  }
  replace(e, r = st.empty) {
    const n = e.steps.length, i = this.ranges;
    for (let a = 0; a < i.length; a++) {
      const { $from: o, $to: l } = i[a], u = e.mapping.slice(n);
      e.replace(u.map(o.pos), u.map(l.pos), a ? st.empty : r);
    }
    const s = Ne.findFrom(e.doc.resolve(e.mapping.slice(n).map(this.to)), -1);
    s && e.setSelection(s);
  }
  replaceWith(e, r) {
    this.replace(e, new st(Be.from(r), 0, 0));
  }
  forEachCell(e) {
    const r = this.$anchorCell.node(-1), n = xe.get(r), i = this.$anchorCell.start(-1), s = n.cellsInRect(n.rectBetween(this.$anchorCell.pos - i, this.$headCell.pos - i));
    for (let a = 0; a < s.length; a++) e(r.nodeAt(s[a]), i + s[a]);
  }
  isColSelection() {
    const e = this.$anchorCell.index(-1), r = this.$headCell.index(-1);
    if (Math.min(e, r) > 0) return false;
    const n = e + this.$anchorCell.nodeAfter.attrs.rowspan, i = r + this.$headCell.nodeAfter.attrs.rowspan;
    return Math.max(n, i) == this.$headCell.node(-1).childCount;
  }
  static colSelection(e, r = e) {
    const n = e.node(-1), i = xe.get(n), s = e.start(-1), a = i.findCell(e.pos - s), o = i.findCell(r.pos - s), l = e.node(0);
    return a.top <= o.top ? (a.top > 0 && (e = l.resolve(s + i.map[a.left])), o.bottom < i.height && (r = l.resolve(s + i.map[i.width * (i.height - 1) + o.right - 1]))) : (o.top > 0 && (r = l.resolve(s + i.map[o.left])), a.bottom < i.height && (e = l.resolve(s + i.map[i.width * (i.height - 1) + a.right - 1]))), new Yt(e, r);
  }
  isRowSelection() {
    const e = this.$anchorCell.node(-1), r = xe.get(e), n = this.$anchorCell.start(-1), i = r.colCount(this.$anchorCell.pos - n), s = r.colCount(this.$headCell.pos - n);
    if (Math.min(i, s) > 0) return false;
    const a = i + this.$anchorCell.nodeAfter.attrs.colspan, o = s + this.$headCell.nodeAfter.attrs.colspan;
    return Math.max(a, o) == r.width;
  }
  eq(e) {
    return e instanceof Yt && e.$anchorCell.pos == this.$anchorCell.pos && e.$headCell.pos == this.$headCell.pos;
  }
  static rowSelection(e, r = e) {
    const n = e.node(-1), i = xe.get(n), s = e.start(-1), a = i.findCell(e.pos - s), o = i.findCell(r.pos - s), l = e.node(0);
    return a.left <= o.left ? (a.left > 0 && (e = l.resolve(s + i.map[a.top * i.width])), o.right < i.width && (r = l.resolve(s + i.map[i.width * (o.top + 1) - 1]))) : (o.left > 0 && (r = l.resolve(s + i.map[o.top * i.width])), a.right < i.width && (e = l.resolve(s + i.map[i.width * (a.top + 1) - 1]))), new Yt(e, r);
  }
  toJSON() {
    return { type: "cell", anchor: this.$anchorCell.pos, head: this.$headCell.pos };
  }
  static fromJSON(e, r) {
    return new Yt(e.resolve(r.anchor), e.resolve(r.head));
  }
  static create(e, r, n = r) {
    return new Yt(e.resolve(r), e.resolve(n));
  }
  getBookmark() {
    return new Gm(this.$anchorCell.pos, this.$headCell.pos);
  }
};
ue.prototype.visible = false;
Ne.jsonID("cell", ue);
var Gm = class Qc {
  constructor(e, r) {
    this.anchor = e, this.head = r;
  }
  map(e) {
    return new Qc(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    const r = e.resolve(this.anchor), n = e.resolve(this.head);
    return r.parent.type.spec.tableRole == "row" && n.parent.type.spec.tableRole == "row" && r.index() < r.parent.childCount && n.index() < n.parent.childCount && G0(r, n) ? new ue(r, n) : Ne.near(n, 1);
  }
};
function Km(t9) {
  if (!(t9.selection instanceof ue)) return null;
  const e = [];
  return t9.selection.forEachCell((r, n) => {
    e.push(ke.node(n, n + r.nodeSize, { class: "selectedCell" }));
  }), at.create(t9.doc, e);
}
function Ym({ $from: t9, $to: e }) {
  if (t9.pos == e.pos || t9.pos < e.pos - 6) return false;
  let r = t9.pos, n = e.pos, i = t9.depth;
  for (; i >= 0 && !(t9.after(i + 1) < t9.end(i)); i--, r++) ;
  for (let s = e.depth; s >= 0 && !(e.before(s + 1) > e.start(s)); s--, n--) ;
  return r == n && /row|table/.test(t9.node(i).type.spec.tableRole);
}
function Xm({ $from: t9, $to: e }) {
  let r, n;
  for (let i = t9.depth; i > 0; i--) {
    const s = t9.node(i);
    if (s.type.spec.tableRole === "cell" || s.type.spec.tableRole === "header_cell") {
      r = s;
      break;
    }
  }
  for (let i = e.depth; i > 0; i--) {
    const s = e.node(i);
    if (s.type.spec.tableRole === "cell" || s.type.spec.tableRole === "header_cell") {
      n = s;
      break;
    }
  }
  return r !== n && e.parentOffset === 0;
}
function Jm(t9, e, r) {
  const n = (e || t9).selection, i = (e || t9).doc;
  let s, a;
  if (n instanceof Gr && (a = n.node.type.spec.tableRole)) {
    if (a == "cell" || a == "header_cell") s = ue.create(i, n.from);
    else if (a == "row") {
      const o = i.resolve(n.from + 1);
      s = ue.rowSelection(o, o);
    } else if (!r) {
      const o = xe.get(n.node), l = n.from + 1, u = l + o.map[o.width * o.height - 1];
      s = ue.create(i, l + 1, u);
    }
  } else n instanceof De && Ym(n) ? s = De.create(i, n.from) : n instanceof De && Xm(n) && (s = De.create(i, n.$from.start(), n.$from.end()));
  return s && (e || (e = t9.tr)).setSelection(s), e;
}
const Zm = new Ae("fix-tables");
function ed(t9, e, r, n) {
  const i = t9.childCount, s = e.childCount;
  e: for (let a = 0, o = 0; a < s; a++) {
    const l = e.child(a);
    for (let u = o, c = Math.min(i, a + 3); u < c; u++) if (t9.child(u) == l) {
      o = u + 1, r += l.nodeSize;
      continue e;
    }
    n(l, r), o < i && t9.child(o).sameMarkup(l) ? ed(t9.child(o), l, r + 1, n) : l.nodesBetween(0, l.content.size, n, r + 1), r += l.nodeSize;
  }
}
function td(t9, e) {
  let r;
  const n = (i, s) => {
    i.type.spec.tableRole == "table" && (r = Qm(t9, i, s, r));
  };
  return e ? e.doc != t9.doc && ed(e.doc, t9.doc, 0, n) : t9.doc.descendants(n), r;
}
function Qm(t9, e, r, n) {
  const i = xe.get(e);
  if (!i.problems) return n;
  n || (n = t9.tr);
  const s = [];
  for (let l = 0; l < i.height; l++) s.push(0);
  for (let l = 0; l < i.problems.length; l++) {
    const u = i.problems[l];
    if (u.type == "collision") {
      const c = e.nodeAt(u.pos);
      if (!c) continue;
      const h = c.attrs;
      for (let p = 0; p < h.rowspan; p++) s[u.row + p] += u.n;
      n.setNodeMarkup(n.mapping.map(r + 1 + u.pos), null, Xr(h, h.colspan - u.n, u.n));
    } else if (u.type == "missing") s[u.row] += u.n;
    else if (u.type == "overlong_rowspan") {
      const c = e.nodeAt(u.pos);
      if (!c) continue;
      n.setNodeMarkup(n.mapping.map(r + 1 + u.pos), null, { ...c.attrs, rowspan: c.attrs.rowspan - u.n });
    } else if (u.type == "colwidth mismatch") {
      const c = e.nodeAt(u.pos);
      if (!c) continue;
      n.setNodeMarkup(n.mapping.map(r + 1 + u.pos), null, { ...c.attrs, colwidth: u.colwidth });
    } else if (u.type == "zero_sized") {
      const c = n.mapping.map(r);
      n.delete(c, c + e.nodeSize);
    }
  }
  let a, o;
  for (let l = 0; l < s.length; l++) s[l] && (a == null && (a = l), o = l);
  for (let l = 0, u = r + 1; l < i.height; l++) {
    const c = e.child(l), h = u + c.nodeSize, p = s[l];
    if (p > 0) {
      let g = "cell";
      c.firstChild && (g = c.firstChild.type.spec.tableRole);
      const y = [];
      for (let A = 0; A < p; A++) {
        const T = $e(t9.schema)[g].createAndFill();
        T && y.push(T);
      }
      const S = (l == 0 || a == l - 1) && o == l ? u + 1 : h - 1;
      n.insert(n.mapping.map(S), y);
    }
    u = h;
  }
  return n.setMeta(Zm, { fixTables: true });
}
function qt(t9) {
  const e = t9.selection, r = Cs(t9), n = r.node(-1), i = r.start(-1), s = xe.get(n);
  return { ...e instanceof ue ? s.rectBetween(e.$anchorCell.pos - i, e.$headCell.pos - i) : s.findCell(r.pos - i), tableStart: i, map: s, table: n };
}
function rd(t9, { map: e, tableStart: r, table: n }, i) {
  let s = i > 0 ? -1 : 0;
  Vm(e, n, i + s) && (s = i == 0 || i == e.width ? null : 0);
  for (let a = 0; a < e.height; a++) {
    const o = a * e.width + i;
    if (i > 0 && i < e.width && e.map[o - 1] == e.map[o]) {
      const l = e.map[o], u = n.nodeAt(l);
      t9.setNodeMarkup(t9.mapping.map(r + l), null, Zc(u.attrs, i - e.colCount(l))), a += u.attrs.rowspan - 1;
    } else {
      const l = s == null ? $e(n.type.schema).cell : n.nodeAt(e.map[o + s]).type, u = e.positionAt(a, i, n);
      t9.insert(t9.mapping.map(r + u), l.createAndFill());
    }
  }
  return t9;
}
function e4(t9, e) {
  if (!Ct(t9)) return false;
  if (e) {
    const r = qt(t9);
    e(rd(t9.tr, r, r.left));
  }
  return true;
}
function t4(t9, e) {
  if (!Ct(t9)) return false;
  if (e) {
    const r = qt(t9);
    e(rd(t9.tr, r, r.right));
  }
  return true;
}
function r4(t9, { map: e, table: r, tableStart: n }, i) {
  const s = t9.mapping.maps.length;
  for (let a = 0; a < e.height; ) {
    const o = a * e.width + i, l = e.map[o], u = r.nodeAt(l), c = u.attrs;
    if (i > 0 && e.map[o - 1] == l || i < e.width - 1 && e.map[o + 1] == l) t9.setNodeMarkup(t9.mapping.slice(s).map(n + l), null, Xr(c, i - e.colCount(l)));
    else {
      const h = t9.mapping.slice(s).map(n + l);
      t9.delete(h, h + u.nodeSize);
    }
    a += c.rowspan;
  }
}
function n4(t9, e) {
  if (!Ct(t9)) return false;
  if (e) {
    const r = qt(t9), n = t9.tr;
    if (r.left == 0 && r.right == r.map.width) return false;
    for (let i = r.right - 1; r4(n, r, i), i != r.left; i--) {
      const s = r.tableStart ? n.doc.nodeAt(r.tableStart - 1) : n.doc;
      if (!s) throw new RangeError("No table found");
      r.table = s, r.map = xe.get(s);
    }
    e(n);
  }
  return true;
}
function i4(t9, e, r) {
  var n;
  const i = $e(e.type.schema).header_cell;
  for (let s = 0; s < t9.width; s++) if (((n = e.nodeAt(t9.map[s + r * t9.width])) === null || n === void 0 ? void 0 : n.type) != i) return false;
  return true;
}
function nd(t9, { map: e, tableStart: r, table: n }, i) {
  let s = r;
  for (let u = 0; u < i; u++) s += n.child(u).nodeSize;
  const a = [];
  let o = i > 0 ? -1 : 0;
  i4(e, n, i + o) && (o = i == 0 || i == e.height ? null : 0);
  for (let u = 0, c = e.width * i; u < e.width; u++, c++) if (i > 0 && i < e.height && e.map[c] == e.map[c - e.width]) {
    const h = e.map[c], p = n.nodeAt(h).attrs;
    t9.setNodeMarkup(r + h, null, { ...p, rowspan: p.rowspan + 1 }), u += p.colspan - 1;
  } else {
    var l;
    const h = o == null ? $e(n.type.schema).cell : (l = n.nodeAt(e.map[c + o * e.width])) === null || l === void 0 ? void 0 : l.type, p = h?.createAndFill();
    p && a.push(p);
  }
  return t9.insert(s, $e(n.type.schema).row.create(null, a)), t9;
}
function s4(t9, e) {
  if (!Ct(t9)) return false;
  if (e) {
    const r = qt(t9);
    e(nd(t9.tr, r, r.top));
  }
  return true;
}
function a4(t9, e) {
  if (!Ct(t9)) return false;
  if (e) {
    const r = qt(t9);
    e(nd(t9.tr, r, r.bottom));
  }
  return true;
}
function o4(t9, { map: e, table: r, tableStart: n }, i) {
  let s = 0;
  for (let u = 0; u < i; u++) s += r.child(u).nodeSize;
  const a = s + r.child(i).nodeSize, o = t9.mapping.maps.length;
  t9.delete(s + n, a + n);
  const l = /* @__PURE__ */ new Set();
  for (let u = 0, c = i * e.width; u < e.width; u++, c++) {
    const h = e.map[c];
    if (!l.has(h)) {
      if (l.add(h), i > 0 && h == e.map[c - e.width]) {
        const p = r.nodeAt(h).attrs;
        t9.setNodeMarkup(t9.mapping.slice(o).map(h + n), null, { ...p, rowspan: p.rowspan - 1 }), u += p.colspan - 1;
      } else if (i < e.height && h == e.map[c + e.width]) {
        const p = r.nodeAt(h), g = p.attrs, y = p.type.create({ ...g, rowspan: p.attrs.rowspan - 1 }, p.content), S = e.positionAt(i + 1, u, r);
        t9.insert(t9.mapping.slice(o).map(n + S), y), u += g.colspan - 1;
      }
    }
  }
}
function l4(t9, e) {
  if (!Ct(t9)) return false;
  if (e) {
    const r = qt(t9), n = t9.tr;
    if (r.top == 0 && r.bottom == r.map.height) return false;
    for (let i = r.bottom - 1; o4(n, r, i), i != r.top; i--) {
      const s = r.tableStart ? n.doc.nodeAt(r.tableStart - 1) : n.doc;
      if (!s) throw new RangeError("No table found");
      r.table = s, r.map = xe.get(r.table);
    }
    e(n);
  }
  return true;
}
function tl(t9) {
  const e = t9.content;
  return e.childCount == 1 && e.child(0).isTextblock && e.child(0).childCount == 0;
}
function u4({ width: t9, height: e, map: r }, n) {
  let i = n.top * t9 + n.left, s = i, a = (n.bottom - 1) * t9 + n.left, o = i + (n.right - n.left - 1);
  for (let l = n.top; l < n.bottom; l++) {
    if (n.left > 0 && r[s] == r[s - 1] || n.right < t9 && r[o] == r[o + 1]) return true;
    s += t9, o += t9;
  }
  for (let l = n.left; l < n.right; l++) {
    if (n.top > 0 && r[i] == r[i - t9] || n.bottom < e && r[a] == r[a + t9]) return true;
    i++, a++;
  }
  return false;
}
function rl(t9, e) {
  const r = t9.selection;
  if (!(r instanceof ue) || r.$anchorCell.pos == r.$headCell.pos) return false;
  const n = qt(t9), { map: i } = n;
  if (u4(i, n)) return false;
  if (e) {
    const s = t9.tr, a = {};
    let o = Be.empty, l, u;
    for (let c = n.top; c < n.bottom; c++) for (let h = n.left; h < n.right; h++) {
      const p = i.map[c * i.width + h], g = n.table.nodeAt(p);
      if (!(a[p] || !g)) if (a[p] = true, l == null) l = p, u = g;
      else {
        tl(g) || (o = o.append(g.content));
        const y = s.mapping.map(p + n.tableStart);
        s.delete(y, y + g.nodeSize);
      }
    }
    if (l == null || u == null) return true;
    if (s.setNodeMarkup(l + n.tableStart, null, { ...Zc(u.attrs, u.attrs.colspan, n.right - n.left - u.attrs.colspan), rowspan: n.bottom - n.top }), o.size > 0) {
      const c = l + 1 + u.content.size, h = tl(u) ? l + 1 : c;
      s.replaceWith(h + n.tableStart, c + n.tableStart, o);
    }
    s.setSelection(new ue(s.doc.resolve(l + n.tableStart))), e(s);
  }
  return true;
}
function nl(t9, e) {
  const r = $e(t9.schema);
  return c4(({ node: n }) => r[n.type.spec.tableRole])(t9, e);
}
function c4(t9) {
  return (e, r) => {
    const n = e.selection;
    let i, s;
    if (n instanceof ue) {
      if (n.$anchorCell.pos != n.$headCell.pos) return false;
      i = n.$anchorCell.nodeAfter, s = n.$anchorCell.pos;
    } else {
      var a;
      if (i = Wm(n.$from), !i) return false;
      s = (a = Yr(n.$from)) === null || a === void 0 ? void 0 : a.pos;
    }
    if (i == null || s == null || i.attrs.colspan == 1 && i.attrs.rowspan == 1) return false;
    if (r) {
      let o = i.attrs;
      const l = [], u = o.colwidth;
      o.rowspan > 1 && (o = { ...o, rowspan: 1 }), o.colspan > 1 && (o = { ...o, colspan: 1 });
      const c = qt(e), h = e.tr;
      for (let g = 0; g < c.right - c.left; g++) l.push(u ? { ...o, colwidth: u && u[g] ? [u[g]] : null } : o);
      let p;
      for (let g = c.top; g < c.bottom; g++) {
        let y = c.map.positionAt(g, c.left, c.table);
        g == c.top && (y += i.nodeSize);
        for (let S = c.left, A = 0; S < c.right; S++, A++) S == c.left && g == c.top || h.insert(p = h.mapping.map(y + c.tableStart, 1), t9({ node: i, row: g, col: S }).createAndFill(l[A]));
      }
      h.setNodeMarkup(s, t9({ node: i, row: c.top, col: c.left }), l[0]), n instanceof ue && h.setSelection(new ue(h.doc.resolve(n.$anchorCell.pos), p ? h.doc.resolve(p) : void 0)), r(h);
    }
    return true;
  };
}
function d4(t9, e) {
  return function(r, n) {
    if (!Ct(r)) return false;
    const i = Cs(r);
    if (i.nodeAfter.attrs[t9] === e) return false;
    if (n) {
      const s = r.tr;
      r.selection instanceof ue ? r.selection.forEachCell((a, o) => {
        a.attrs[t9] !== e && s.setNodeMarkup(o, null, { ...a.attrs, [t9]: e });
      }) : s.setNodeMarkup(i.pos, null, { ...i.nodeAfter.attrs, [t9]: e }), n(s);
    }
    return true;
  };
}
function h4(t9) {
  return function(e, r) {
    if (!Ct(e)) return false;
    if (r) {
      const n = $e(e.schema), i = qt(e), s = e.tr, a = i.map.cellsInRect(t9 == "column" ? { left: i.left, top: 0, right: i.right, bottom: i.map.height } : t9 == "row" ? { left: 0, top: i.top, right: i.map.width, bottom: i.bottom } : i), o = a.map((l) => i.table.nodeAt(l));
      for (let l = 0; l < a.length; l++) o[l].type == n.header_cell && s.setNodeMarkup(i.tableStart + a[l], n.cell, o[l].attrs);
      if (s.steps.length === 0) for (let l = 0; l < a.length; l++) s.setNodeMarkup(i.tableStart + a[l], n.header_cell, o[l].attrs);
      r(s);
    }
    return true;
  };
}
function il(t9, e, r) {
  const n = e.map.cellsInRect({ left: 0, top: 0, right: t9 == "row" ? e.map.width : 1, bottom: t9 == "column" ? e.map.height : 1 });
  for (let i = 0; i < n.length; i++) {
    const s = e.table.nodeAt(n[i]);
    if (s && s.type !== r.header_cell) return false;
  }
  return true;
}
function Vn(t9, e) {
  return e = e || { useDeprecatedLogic: false }, e.useDeprecatedLogic ? h4(t9) : function(r, n) {
    if (!Ct(r)) return false;
    if (n) {
      const i = $e(r.schema), s = qt(r), a = r.tr, o = il("row", s, i), l = il("column", s, i), u = (t9 === "column" ? o : t9 === "row" && l) ? 1 : 0, c = t9 == "column" ? { left: 0, top: u, right: 1, bottom: s.map.height } : t9 == "row" ? { left: u, top: 0, right: s.map.width, bottom: 1 } : s, h = t9 == "column" ? l ? i.cell : i.header_cell : t9 == "row" ? o ? i.cell : i.header_cell : i.cell;
      s.map.cellsInRect(c).forEach((p) => {
        const g = p + s.tableStart, y = a.doc.nodeAt(g);
        y && a.setNodeMarkup(g, h, y.attrs);
      }), n(a);
    }
    return true;
  };
}
Vn("row", { useDeprecatedLogic: true });
Vn("column", { useDeprecatedLogic: true });
const f4 = Vn("cell", { useDeprecatedLogic: true });
function p4(t9, e) {
  if (e < 0) {
    const r = t9.nodeBefore;
    if (r) return t9.pos - r.nodeSize;
    for (let n = t9.index(-1) - 1, i = t9.before(); n >= 0; n--) {
      const s = t9.node(-1).child(n), a = s.lastChild;
      if (a) return i - 1 - a.nodeSize;
      i -= s.nodeSize;
    }
  } else {
    if (t9.index() < t9.parent.childCount - 1) return t9.pos + t9.nodeAfter.nodeSize;
    const r = t9.node(-1);
    for (let n = t9.indexAfter(-1), i = t9.after(); n < r.childCount; n++) {
      const s = r.child(n);
      if (s.childCount) return i + 1;
      i += s.nodeSize;
    }
  }
  return null;
}
function sl(t9) {
  return function(e, r) {
    if (!Ct(e)) return false;
    const n = p4(Cs(e), t9);
    if (n == null) return false;
    if (r) {
      const i = e.doc.resolve(n);
      r(e.tr.setSelection(De.between(i, _m(i))).scrollIntoView());
    }
    return true;
  };
}
function m4(t9, e) {
  const r = t9.selection.$anchor;
  for (let n = r.depth; n > 0; n--) if (r.node(n).type.spec.tableRole == "table") return e && e(t9.tr.delete(r.before(n), r.after(n)).scrollIntoView()), true;
  return false;
}
function di(t9, e) {
  const r = t9.selection;
  if (!(r instanceof ue)) return false;
  if (e) {
    const n = t9.tr, i = $e(t9.schema).cell.createAndFill().content;
    r.forEachCell((s, a) => {
      s.content.eq(i) || n.replace(n.mapping.map(a + 1), n.mapping.map(a + s.nodeSize - 1), new st(i, 0, 0));
    }), n.docChanged && e(n);
  }
  return true;
}
function g4(t9) {
  if (t9.size === 0) return null;
  let { content: e, openStart: r, openEnd: n } = t9;
  for (; e.childCount == 1 && (r > 0 && n > 0 || e.child(0).type.spec.tableRole == "table"); ) r--, n--, e = e.child(0).content;
  const i = e.child(0), s = i.type.spec.tableRole, a = i.type.schema, o = [];
  if (s == "row") for (let l = 0; l < e.childCount; l++) {
    let u = e.child(l).content;
    const c = l ? 0 : Math.max(0, r - 1), h = l < e.childCount - 1 ? 0 : Math.max(0, n - 1);
    (c || h) && (u = Ga($e(a).row, new st(u, c, h)).content), o.push(u);
  }
  else if (s == "cell" || s == "header_cell") o.push(r || n ? Ga($e(a).row, new st(e, r, n)).content : e);
  else return null;
  return v4(a, o);
}
function v4(t9, e) {
  const r = [];
  for (let i = 0; i < e.length; i++) {
    const s = e[i];
    for (let a = s.childCount - 1; a >= 0; a--) {
      const { rowspan: o, colspan: l } = s.child(a).attrs;
      for (let u = i; u < i + o; u++) r[u] = (r[u] || 0) + l;
    }
  }
  let n = 0;
  for (let i = 0; i < r.length; i++) n = Math.max(n, r[i]);
  for (let i = 0; i < r.length; i++) if (i >= e.length && e.push(Be.empty), r[i] < n) {
    const s = $e(t9).cell.createAndFill(), a = [];
    for (let o = r[i]; o < n; o++) a.push(s);
    e[i] = e[i].append(Be.from(a));
  }
  return { height: e.length, width: n, rows: e };
}
function Ga(t9, e) {
  const r = t9.createAndFill();
  return new oh(r).replace(0, r.content.size, e).doc;
}
function b4({ width: t9, height: e, rows: r }, n, i) {
  if (t9 != n) {
    const s = [], a = [];
    for (let o = 0; o < r.length; o++) {
      const l = r[o], u = [];
      for (let c = s[o] || 0, h = 0; c < n; h++) {
        let p = l.child(h % l.childCount);
        c + p.attrs.colspan > n && (p = p.type.createChecked(Xr(p.attrs, p.attrs.colspan, c + p.attrs.colspan - n), p.content)), u.push(p), c += p.attrs.colspan;
        for (let g = 1; g < p.attrs.rowspan; g++) s[o + g] = (s[o + g] || 0) + p.attrs.colspan;
      }
      a.push(Be.from(u));
    }
    r = a, t9 = n;
  }
  if (e != i) {
    const s = [];
    for (let a = 0, o = 0; a < i; a++, o++) {
      const l = [], u = r[o % e];
      for (let c = 0; c < u.childCount; c++) {
        let h = u.child(c);
        a + h.attrs.rowspan > i && (h = h.type.create({ ...h.attrs, rowspan: Math.max(1, i - h.attrs.rowspan) }, h.content)), l.push(h);
      }
      s.push(Be.from(l));
    }
    r = s, e = i;
  }
  return { width: t9, height: e, rows: r };
}
function y4(t9, e, r, n, i, s, a) {
  const o = t9.doc.type.schema, l = $e(o);
  let u, c;
  if (i > e.width) for (let h = 0, p = 0; h < e.height; h++) {
    const g = r.child(h);
    p += g.nodeSize;
    const y = [];
    let S;
    g.lastChild == null || g.lastChild.type == l.cell ? S = u || (u = l.cell.createAndFill()) : S = c || (c = l.header_cell.createAndFill());
    for (let A = e.width; A < i; A++) y.push(S);
    t9.insert(t9.mapping.slice(a).map(p - 1 + n), y);
  }
  if (s > e.height) {
    const h = [];
    for (let y = 0, S = (e.height - 1) * e.width; y < Math.max(e.width, i); y++) {
      const A = y >= e.width ? false : r.nodeAt(e.map[S + y]).type == l.header_cell;
      h.push(A ? c || (c = l.header_cell.createAndFill()) : u || (u = l.cell.createAndFill()));
    }
    const p = l.row.create(null, Be.from(h)), g = [];
    for (let y = e.height; y < s; y++) g.push(p);
    t9.insert(t9.mapping.slice(a).map(n + r.nodeSize - 2), g);
  }
  return !!(u || c);
}
function al(t9, e, r, n, i, s, a, o) {
  if (a == 0 || a == e.height) return false;
  let l = false;
  for (let u = i; u < s; u++) {
    const c = a * e.width + u, h = e.map[c];
    if (e.map[c - e.width] == h) {
      l = true;
      const p = r.nodeAt(h), { top: g, left: y } = e.findCell(h);
      t9.setNodeMarkup(t9.mapping.slice(o).map(h + n), null, { ...p.attrs, rowspan: a - g }), t9.insert(t9.mapping.slice(o).map(e.positionAt(a, y, r)), p.type.createAndFill({ ...p.attrs, rowspan: g + p.attrs.rowspan - a })), u += p.attrs.colspan - 1;
    }
  }
  return l;
}
function ol(t9, e, r, n, i, s, a, o) {
  if (a == 0 || a == e.width) return false;
  let l = false;
  for (let u = i; u < s; u++) {
    const c = u * e.width + a, h = e.map[c];
    if (e.map[c - 1] == h) {
      l = true;
      const p = r.nodeAt(h), g = e.colCount(h), y = t9.mapping.slice(o).map(h + n);
      t9.setNodeMarkup(y, null, Xr(p.attrs, a - g, p.attrs.colspan - (a - g))), t9.insert(y + p.nodeSize, p.type.createAndFill(Xr(p.attrs, 0, a - g))), u += p.attrs.rowspan - 1;
    }
  }
  return l;
}
function ll(t9, e, r, n, i) {
  let s = r ? t9.doc.nodeAt(r - 1) : t9.doc;
  if (!s) throw new Error("No table found");
  let a = xe.get(s);
  const { top: o, left: l } = n, u = l + i.width, c = o + i.height, h = t9.tr;
  let p = 0;
  function g() {
    if (s = r ? h.doc.nodeAt(r - 1) : h.doc, !s) throw new Error("No table found");
    a = xe.get(s), p = h.mapping.maps.length;
  }
  y4(h, a, s, r, u, c, p) && g(), al(h, a, s, r, l, u, o, p) && g(), al(h, a, s, r, l, u, c, p) && g(), ol(h, a, s, r, o, c, l, p) && g(), ol(h, a, s, r, o, c, u, p) && g();
  for (let y = o; y < c; y++) {
    const S = a.positionAt(y, l, s), A = a.positionAt(y, u, s);
    h.replace(h.mapping.slice(p).map(S + r), h.mapping.slice(p).map(A + r), new st(i.rows[y - o], 0, 0));
  }
  g(), h.setSelection(new ue(h.doc.resolve(r + a.positionAt(o, l, s)), h.doc.resolve(r + a.positionAt(c - 1, u - 1, s)))), e(h);
}
const w4 = Uu({ ArrowLeft: hi("horiz", -1), ArrowRight: hi("horiz", 1), ArrowUp: hi("vert", -1), ArrowDown: hi("vert", 1), "Shift-ArrowLeft": fi("horiz", -1), "Shift-ArrowRight": fi("horiz", 1), "Shift-ArrowUp": fi("vert", -1), "Shift-ArrowDown": fi("vert", 1), Backspace: di, "Mod-Backspace": di, Delete: di, "Mod-Delete": di });
function Ri(t9, e, r) {
  return r.eq(t9.selection) ? false : (e && e(t9.tr.setSelection(r).scrollIntoView()), true);
}
function hi(t9, e) {
  return (r, n, i) => {
    if (!i) return false;
    const s = r.selection;
    if (s instanceof ue) return Ri(r, n, Ne.near(s.$headCell, e));
    if (t9 != "horiz" && !s.empty) return false;
    const a = id(i, t9, e);
    if (a == null) return false;
    if (t9 == "horiz") return Ri(r, n, Ne.near(r.doc.resolve(s.head + e), e));
    {
      const o = r.doc.resolve(a), l = Jc(o, t9, e);
      let u;
      return l ? u = Ne.near(l, 1) : e < 0 ? u = Ne.near(r.doc.resolve(o.before(-1)), -1) : u = Ne.near(r.doc.resolve(o.after(-1)), 1), Ri(r, n, u);
    }
  };
}
function fi(t9, e) {
  return (r, n, i) => {
    if (!i) return false;
    const s = r.selection;
    let a;
    if (s instanceof ue) a = s;
    else {
      const l = id(i, t9, e);
      if (l == null) return false;
      a = new ue(r.doc.resolve(l));
    }
    const o = Jc(a.$headCell, t9, e);
    return o ? Ri(r, n, new ue(a.$anchorCell, o)) : false;
  };
}
function x4(t9, e) {
  const r = t9.state.doc, n = Yr(r.resolve(e));
  return n ? (t9.dispatch(t9.state.tr.setSelection(new ue(n))), true) : false;
}
function S4(t9, e, r) {
  if (!Ct(t9.state)) return false;
  let n = g4(r);
  const i = t9.state.selection;
  if (i instanceof ue) {
    n || (n = { width: 1, height: 1, rows: [Be.from(Ga($e(t9.state.schema).cell, r))] });
    const s = i.$anchorCell.node(-1), a = i.$anchorCell.start(-1), o = xe.get(s).rectBetween(i.$anchorCell.pos - a, i.$headCell.pos - a);
    return n = b4(n, o.right - o.left, o.bottom - o.top), ll(t9.state, t9.dispatch, a, o, n), true;
  } else if (n) {
    const s = Cs(t9.state), a = s.start(-1);
    return ll(t9.state, t9.dispatch, a, xe.get(s.node(-1)).findCell(s.pos - a), n), true;
  } else return false;
}
function k4(t9, e) {
  var r;
  if (e.button != 0 || e.ctrlKey || e.metaKey) return;
  const n = ul(t9, e.target);
  let i;
  if (e.shiftKey && t9.state.selection instanceof ue) s(t9.state.selection.$anchorCell, e), e.preventDefault();
  else if (e.shiftKey && n && (i = Yr(t9.state.selection.$anchor)) != null && ((r = Js(t9, e)) === null || r === void 0 ? void 0 : r.pos) != i.pos) s(i, e), e.preventDefault();
  else if (!n) return;
  function s(l, u) {
    let c = Js(t9, u);
    const h = gr.getState(t9.state) == null;
    if (!c || !G0(l, c)) if (h) c = l;
    else return;
    const p = new ue(l, c);
    if (h || !t9.state.selection.eq(p)) {
      const g = t9.state.tr.setSelection(p);
      h && g.setMeta(gr, l.pos), t9.dispatch(g);
    }
  }
  function a() {
    t9.root.removeEventListener("mouseup", a), t9.root.removeEventListener("dragstart", a), t9.root.removeEventListener("mousemove", o), gr.getState(t9.state) != null && t9.dispatch(t9.state.tr.setMeta(gr, -1));
  }
  function o(l) {
    const u = l, c = gr.getState(t9.state);
    let h;
    if (c != null) h = t9.state.doc.resolve(c);
    else if (ul(t9, u.target) != n && (h = Js(t9, e), !h)) return a();
    h && s(h, u);
  }
  t9.root.addEventListener("mouseup", a), t9.root.addEventListener("dragstart", a), t9.root.addEventListener("mousemove", o);
}
function id(t9, e, r) {
  if (!(t9.state.selection instanceof De)) return null;
  const { $head: n } = t9.state.selection;
  for (let i = n.depth - 1; i >= 0; i--) {
    const s = n.node(i);
    if ((r < 0 ? n.index(i) : n.indexAfter(i)) != (r < 0 ? 0 : s.childCount)) return null;
    if (s.type.spec.tableRole == "cell" || s.type.spec.tableRole == "header_cell") {
      const a = n.before(i), o = e == "vert" ? r > 0 ? "down" : "up" : r > 0 ? "right" : "left";
      return t9.endOfTextblock(o) ? a : null;
    }
  }
  return null;
}
function ul(t9, e) {
  for (; e && e != t9.dom; e = e.parentNode) if (e.nodeName == "TD" || e.nodeName == "TH") return e;
  return null;
}
function Js(t9, e) {
  const r = t9.posAtCoords({ left: e.clientX, top: e.clientY });
  if (!r) return null;
  let { inside: n, pos: i } = r;
  return n >= 0 && Yr(t9.state.doc.resolve(n)) || Yr(t9.state.doc.resolve(i));
}
var A4 = class {
  constructor(e, r) {
    this.node = e, this.defaultCellMinWidth = r, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")), this.table.style.setProperty("--default-cell-min-width", `${r}px`), this.colgroup = this.table.appendChild(document.createElement("colgroup")), Ka(e, this.colgroup, this.table, r), this.contentDOM = this.table.appendChild(document.createElement("tbody"));
  }
  update(e) {
    return e.type != this.node.type ? false : (this.node = e, Ka(e, this.colgroup, this.table, this.defaultCellMinWidth), true);
  }
  ignoreMutation(e) {
    return e.type == "attributes" && (e.target == this.table || this.colgroup.contains(e.target));
  }
};
function Ka(t9, e, r, n, i, s) {
  let a = 0, o = true, l = e.firstChild;
  const u = t9.firstChild;
  if (u) {
    for (let h = 0, p = 0; h < u.childCount; h++) {
      const { colspan: g, colwidth: y } = u.child(h).attrs;
      for (let S = 0; S < g; S++, p++) {
        const A = i == p ? s : y && y[S], T = A ? A + "px" : "";
        if (a += A || n, A || (o = false), l) l.style.width != T && (l.style.width = T), l = l.nextSibling;
        else {
          const L = document.createElement("col");
          L.style.width = T, e.appendChild(L);
        }
      }
    }
    for (; l; ) {
      var c;
      const h = l.nextSibling;
      (c = l.parentNode) === null || c === void 0 || c.removeChild(l), l = h;
    }
    o ? (r.style.width = a + "px", r.style.minWidth = "") : (r.style.width = "", r.style.minWidth = a + "px");
  }
}
const it = new Ae("tableColumnResizing");
function T4({ handleWidth: t9 = 5, cellMinWidth: e = 25, defaultCellMinWidth: r = 100, View: n = A4, lastColumnResizable: i = true } = {}) {
  const s = new Se({ key: it, state: { init(a, o) {
    var l;
    const u = (l = s.spec) === null || l === void 0 || (l = l.props) === null || l === void 0 ? void 0 : l.nodeViews, c = $e(o.schema).table.name;
    return n && u && (u[c] = (h, p) => new n(h, r, p)), new M4(-1, false);
  }, apply(a, o) {
    return o.apply(a);
  } }, props: { attributes: (a) => {
    const o = it.getState(a);
    return o && o.activeHandle > -1 ? { class: "resize-cursor" } : {};
  }, handleDOMEvents: { mousemove: (a, o) => {
    C4(a, o, t9, i);
  }, mouseleave: (a) => {
    E4(a);
  }, mousedown: (a, o) => {
    L4(a, o, e, r);
  } }, decorations: (a) => {
    const o = it.getState(a);
    if (o && o.activeHandle > -1) return I4(a, o.activeHandle);
  }, nodeViews: {} } });
  return s;
}
var M4 = class Oi {
  constructor(e, r) {
    this.activeHandle = e, this.dragging = r;
  }
  apply(e) {
    const r = this, n = e.getMeta(it);
    if (n && n.setHandle != null) return new Oi(n.setHandle, false);
    if (n && n.setDragging !== void 0) return new Oi(r.activeHandle, n.setDragging);
    if (r.activeHandle > -1 && e.docChanged) {
      let i = e.mapping.map(r.activeHandle, -1);
      return Va(e.doc.resolve(i)) || (i = -1), new Oi(i, r.dragging);
    }
    return r;
  }
};
function C4(t9, e, r, n) {
  if (!t9.editable) return;
  const i = it.getState(t9.state);
  if (i && !i.dragging) {
    const s = R4(e.target);
    let a = -1;
    if (s) {
      const { left: o, right: l } = s.getBoundingClientRect();
      e.clientX - o <= r ? a = cl(t9, e, "left", r) : l - e.clientX <= r && (a = cl(t9, e, "right", r));
    }
    if (a != i.activeHandle) {
      if (!n && a !== -1) {
        const o = t9.state.doc.resolve(a), l = o.node(-1), u = xe.get(l), c = o.start(-1);
        if (u.colCount(o.pos - c) + o.nodeAfter.attrs.colspan - 1 == u.width - 1) return;
      }
      sd(t9, a);
    }
  }
}
function E4(t9) {
  if (!t9.editable) return;
  const e = it.getState(t9.state);
  e && e.activeHandle > -1 && !e.dragging && sd(t9, -1);
}
function L4(t9, e, r, n) {
  var i;
  if (!t9.editable) return false;
  const s = (i = t9.dom.ownerDocument.defaultView) !== null && i !== void 0 ? i : window, a = it.getState(t9.state);
  if (!a || a.activeHandle == -1 || a.dragging) return false;
  const o = t9.state.doc.nodeAt(a.activeHandle), l = z4(t9, a.activeHandle, o.attrs);
  t9.dispatch(t9.state.tr.setMeta(it, { setDragging: { startX: e.clientX, startWidth: l } }));
  function u(h) {
    s.removeEventListener("mouseup", u), s.removeEventListener("mousemove", c);
    const p = it.getState(t9.state);
    p?.dragging && (O4(t9, p.activeHandle, dl(p.dragging, h, r)), t9.dispatch(t9.state.tr.setMeta(it, { setDragging: null })));
  }
  function c(h) {
    if (!h.which) return u(h);
    const p = it.getState(t9.state);
    if (p && p.dragging) {
      const g = dl(p.dragging, h, r);
      hl(t9, p.activeHandle, g, n);
    }
  }
  return hl(t9, a.activeHandle, l, n), s.addEventListener("mouseup", u), s.addEventListener("mousemove", c), e.preventDefault(), true;
}
function z4(t9, e, { colspan: r, colwidth: n }) {
  const i = n && n[n.length - 1];
  if (i) return i;
  const s = t9.domAtPos(e);
  let a = s.node.childNodes[s.offset].offsetWidth, o = r;
  if (n) for (let l = 0; l < r; l++) n[l] && (a -= n[l], o--);
  return a / o;
}
function R4(t9) {
  for (; t9 && t9.nodeName != "TD" && t9.nodeName != "TH"; ) t9 = t9.classList && t9.classList.contains("ProseMirror") ? null : t9.parentNode;
  return t9;
}
function cl(t9, e, r, n) {
  const i = r == "right" ? -n : n, s = t9.posAtCoords({ left: e.clientX + i, top: e.clientY });
  if (!s) return -1;
  const { pos: a } = s, o = Yr(t9.state.doc.resolve(a));
  if (!o) return -1;
  if (r == "right") return o.pos;
  const l = xe.get(o.node(-1)), u = o.start(-1), c = l.map.indexOf(o.pos - u);
  return c % l.width == 0 ? -1 : u + l.map[c - 1];
}
function dl(t9, e, r) {
  const n = e.clientX - t9.startX;
  return Math.max(r, t9.startWidth + n);
}
function sd(t9, e) {
  t9.dispatch(t9.state.tr.setMeta(it, { setHandle: e }));
}
function O4(t9, e, r) {
  const n = t9.state.doc.resolve(e), i = n.node(-1), s = xe.get(i), a = n.start(-1), o = s.colCount(n.pos - a) + n.nodeAfter.attrs.colspan - 1, l = t9.state.tr;
  for (let u = 0; u < s.height; u++) {
    const c = u * s.width + o;
    if (u && s.map[c] == s.map[c - s.width]) continue;
    const h = s.map[c], p = i.nodeAt(h).attrs, g = p.colspan == 1 ? 0 : o - s.colCount(h);
    if (p.colwidth && p.colwidth[g] == r) continue;
    const y = p.colwidth ? p.colwidth.slice() : D4(p.colspan);
    y[g] = r, l.setNodeMarkup(a + h, null, { ...p, colwidth: y });
  }
  l.docChanged && t9.dispatch(l);
}
function hl(t9, e, r, n) {
  const i = t9.state.doc.resolve(e), s = i.node(-1), a = i.start(-1), o = xe.get(s).colCount(i.pos - a) + i.nodeAfter.attrs.colspan - 1;
  let l = t9.domAtPos(i.start(-1)).node;
  for (; l && l.nodeName != "TABLE"; ) l = l.parentNode;
  l && Ka(s, l.firstChild, l, n, o, r);
}
function D4(t9) {
  return Array(t9).fill(0);
}
function I4(t9, e) {
  const r = [], n = t9.doc.resolve(e), i = n.node(-1);
  if (!i) return at.empty;
  const s = xe.get(i), a = n.start(-1), o = s.colCount(n.pos - a) + n.nodeAfter.attrs.colspan - 1;
  for (let u = 0; u < s.height; u++) {
    const c = o + u * s.width;
    if ((o == s.width - 1 || s.map[c] != s.map[c + 1]) && (u == 0 || s.map[c] != s.map[c - s.width])) {
      var l;
      const h = s.map[c], p = a + h + i.nodeAt(h).nodeSize - 1, g = document.createElement("div");
      g.className = "column-resize-handle", !((l = it.getState(t9)) === null || l === void 0) && l.dragging && r.push(ke.node(a + h, a + h + i.nodeAt(h).nodeSize, { class: "column-resize-dragging" })), r.push(ke.widget(p, g));
    }
  }
  return at.create(t9.doc, r);
}
function N4({ allowTableNodeSelection: t9 = false } = {}) {
  return new Se({ key: gr, state: { init() {
    return null;
  }, apply(e, r) {
    const n = e.getMeta(gr);
    if (n != null) return n == -1 ? null : n;
    if (r == null || !e.docChanged) return r;
    const { deleted: i, pos: s } = e.mapping.mapResult(r);
    return i ? null : s;
  } }, props: { decorations: Km, handleDOMEvents: { mousedown: k4 }, createSelectionBetween(e) {
    return gr.getState(e.state) != null ? e.state.selection : null;
  }, handleTripleClick: x4, handleKeyDown: w4, handlePaste: S4 }, appendTransaction(e, r, n) {
    return Jm(n, td(n, r), t9);
  } });
}
function Ya(t9, e) {
  return e ? ["width", `${Math.max(e, t9)}px`] : ["min-width", `${t9}px`];
}
function fl(t9, e, r, n, i, s) {
  var a;
  let o = 0, l = true, u = e.firstChild;
  const c = t9.firstChild;
  if (c !== null) for (let h = 0, p = 0; h < c.childCount; h += 1) {
    const { colspan: g, colwidth: y } = c.child(h).attrs;
    for (let S = 0; S < g; S += 1, p += 1) {
      const A = i === p ? s : y && y[S], T = A ? `${A}px` : "";
      if (o += A || n, A || (l = false), u) {
        if (u.style.width !== T) {
          const [L, C] = Ya(n, A);
          u.style.setProperty(L, C);
        }
        u = u.nextSibling;
      } else {
        const L = document.createElement("col"), [C, b] = Ya(n, A);
        L.style.setProperty(C, b), e.appendChild(L);
      }
    }
  }
  for (; u; ) {
    const h = u.nextSibling;
    (a = u.parentNode) === null || a === void 0 || a.removeChild(u), u = h;
  }
  l ? (r.style.width = `${o}px`, r.style.minWidth = "") : (r.style.width = "", r.style.minWidth = `${o}px`);
}
class B4 {
  constructor(e, r) {
    this.node = e, this.cellMinWidth = r, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")), this.colgroup = this.table.appendChild(document.createElement("colgroup")), fl(e, this.colgroup, this.table, r), this.contentDOM = this.table.appendChild(document.createElement("tbody"));
  }
  update(e) {
    return e.type !== this.node.type ? false : (this.node = e, fl(e, this.colgroup, this.table, this.cellMinWidth), true);
  }
  ignoreMutation(e) {
    return e.type === "attributes" && (e.target === this.table || this.colgroup.contains(e.target));
  }
}
function H4(t9, e, r, n) {
  let i = 0, s = true;
  const a = [], o = t9.firstChild;
  if (!o) return {};
  for (let h = 0, p = 0; h < o.childCount; h += 1) {
    const { colspan: g, colwidth: y } = o.child(h).attrs;
    for (let S = 0; S < g; S += 1, p += 1) {
      const A = r === p ? n : y && y[S];
      i += A || e, A || (s = false);
      const [T, L] = Ya(e, A);
      a.push(["col", { style: `${T}: ${L}` }]);
    }
  }
  const l = s ? `${i}px` : "", u = s ? "" : `${i}px`;
  return { colgroup: ["colgroup", {}, ...a], tableWidth: l, tableMinWidth: u };
}
function pl(t9, e) {
  return t9.createAndFill();
}
function P4(t9) {
  if (t9.cached.tableNodeTypes) return t9.cached.tableNodeTypes;
  const e = {};
  return Object.keys(t9.nodes).forEach((r) => {
    const n = t9.nodes[r];
    n.spec.tableRole && (e[n.spec.tableRole] = n);
  }), t9.cached.tableNodeTypes = e, e;
}
function q4(t9, e, r, n, i) {
  const s = P4(t9), a = [], o = [];
  for (let u = 0; u < r; u += 1) {
    const c = pl(s.cell);
    if (c && o.push(c), n) {
      const h = pl(s.header_cell);
      h && a.push(h);
    }
  }
  const l = [];
  for (let u = 0; u < e; u += 1) l.push(s.row.createChecked(null, n && u === 0 ? a : o));
  return s.table.createChecked(null, l);
}
function F4(t9) {
  return t9 instanceof ue;
}
const pi = ({ editor: t9 }) => {
  const { selection: e } = t9.state;
  if (!F4(e)) return false;
  let r = 0;
  const n = lh(e.ranges[0].$from, (s) => s.type.name === "table");
  return n?.node.descendants((s) => {
    if (s.type.name === "table") return false;
    ["tableCell", "tableHeader"].includes(s.type.name) && (r += 1);
  }), r === e.ranges.length ? (t9.commands.deleteTable(), true) : false;
}, $4 = pe.create({ name: "table", addOptions() {
  return { HTMLAttributes: {}, resizable: false, renderWrapper: false, handleWidth: 5, cellMinWidth: 25, View: B4, lastColumnResizable: true, allowTableNodeSelection: false };
}, content: "tableRow+", tableRole: "table", isolating: true, group: "block", parseHTML() {
  return [{ tag: "table" }];
}, renderHTML({ node: t9, HTMLAttributes: e }) {
  const { colgroup: r, tableWidth: n, tableMinWidth: i } = H4(t9, this.options.cellMinWidth), s = ["table", re(this.options.HTMLAttributes, e, { style: n ? `width: ${n}` : `min-width: ${i}` }), r, ["tbody", 0]];
  return this.options.renderWrapper ? ["div", { class: "tableWrapper" }, s] : s;
}, addCommands() {
  return { insertTable: ({ rows: t9 = 3, cols: e = 3, withHeaderRow: r = true } = {}) => ({ tr: n, dispatch: i, editor: s }) => {
    const a = q4(s.schema, t9, e, r);
    if (i) {
      const o = n.selection.from + 1;
      n.replaceSelectionWith(a).scrollIntoView().setSelection(De.near(n.doc.resolve(o)));
    }
    return true;
  }, addColumnBefore: () => ({ state: t9, dispatch: e }) => e4(t9, e), addColumnAfter: () => ({ state: t9, dispatch: e }) => t4(t9, e), deleteColumn: () => ({ state: t9, dispatch: e }) => n4(t9, e), addRowBefore: () => ({ state: t9, dispatch: e }) => s4(t9, e), addRowAfter: () => ({ state: t9, dispatch: e }) => a4(t9, e), deleteRow: () => ({ state: t9, dispatch: e }) => l4(t9, e), deleteTable: () => ({ state: t9, dispatch: e }) => m4(t9, e), mergeCells: () => ({ state: t9, dispatch: e }) => rl(t9, e), splitCell: () => ({ state: t9, dispatch: e }) => nl(t9, e), toggleHeaderColumn: () => ({ state: t9, dispatch: e }) => Vn("column")(t9, e), toggleHeaderRow: () => ({ state: t9, dispatch: e }) => Vn("row")(t9, e), toggleHeaderCell: () => ({ state: t9, dispatch: e }) => f4(t9, e), mergeOrSplit: () => ({ state: t9, dispatch: e }) => rl(t9, e) ? true : nl(t9, e), setCellAttribute: (t9, e) => ({ state: r, dispatch: n }) => d4(t9, e)(r, n), goToNextCell: () => ({ state: t9, dispatch: e }) => sl(1)(t9, e), goToPreviousCell: () => ({ state: t9, dispatch: e }) => sl(-1)(t9, e), fixTables: () => ({ state: t9, dispatch: e }) => (e && td(t9), true), setCellSelection: (t9) => ({ tr: e, dispatch: r }) => {
    if (r) {
      const n = ue.create(e.doc, t9.anchorCell, t9.headCell);
      e.setSelection(n);
    }
    return true;
  } };
}, addKeyboardShortcuts() {
  return { Tab: () => this.editor.commands.goToNextCell() ? true : this.editor.can().addRowAfter() ? this.editor.chain().addRowAfter().goToNextCell().run() : false, "Shift-Tab": () => this.editor.commands.goToPreviousCell(), Backspace: pi, "Mod-Backspace": pi, Delete: pi, "Mod-Delete": pi };
}, addProseMirrorPlugins() {
  return [...this.options.resizable && this.editor.isEditable ? [T4({ handleWidth: this.options.handleWidth, cellMinWidth: this.options.cellMinWidth, defaultCellMinWidth: this.options.cellMinWidth, View: this.options.View, lastColumnResizable: this.options.lastColumnResizable })] : [], N4({ allowTableNodeSelection: this.options.allowTableNodeSelection })];
}, extendNodeSchema(t9) {
  const e = { name: t9.name, options: t9.options, storage: t9.storage };
  return { tableRole: _u(Vu(t9, "tableRole", e)) };
} }), j4 = pe.create({ name: "tableRow", addOptions() {
  return { HTMLAttributes: {} };
}, content: "(tableCell | tableHeader)*", tableRole: "row", parseHTML() {
  return [{ tag: "tr" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["tr", re(this.options.HTMLAttributes, t9), 0];
} }), W4 = pe.create({ name: "tableCell", addOptions() {
  return { HTMLAttributes: {} };
}, content: "block+", addAttributes() {
  return { colspan: { default: 1 }, rowspan: { default: 1 }, colwidth: { default: null, parseHTML: (t9) => {
    const e = t9.getAttribute("colwidth");
    return e ? e.split(",").map((n) => parseInt(n, 10)) : null;
  } } };
}, tableRole: "cell", isolating: true, parseHTML() {
  return [{ tag: "td" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["td", re(this.options.HTMLAttributes, t9), 0];
} }), U4 = pe.create({ name: "tableHeader", addOptions() {
  return { HTMLAttributes: {} };
}, content: "block+", addAttributes() {
  return { colspan: { default: 1 }, rowspan: { default: 1 }, colwidth: { default: null, parseHTML: (t9) => {
    const e = t9.getAttribute("colwidth");
    return e ? e.split(",").map((n) => parseInt(n, 10)) : null;
  } } };
}, tableRole: "header_cell", isolating: true, parseHTML() {
  return [{ tag: "th" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["th", re(this.options.HTMLAttributes, t9), 0];
} }), _4 = (t9) => {
  if (!t9.children.length) return;
  const e = t9.querySelectorAll("span");
  e && e.forEach((r) => {
    var n, i;
    const s = r.getAttribute("style"), a = (i = (n = r.parentElement) === null || n === void 0 ? void 0 : n.closest("span")) === null || i === void 0 ? void 0 : i.getAttribute("style");
    r.setAttribute("style", `${a};${s}`);
  });
}, ml = Pt.create({ name: "textStyle", priority: 101, addOptions() {
  return { HTMLAttributes: {}, mergeNestedSpanStyles: false };
}, parseHTML() {
  return [{ tag: "span", getAttrs: (t9) => t9.hasAttribute("style") ? (this.options.mergeNestedSpanStyles && _4(t9), {}) : false }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["span", re(this.options.HTMLAttributes, t9), 0];
}, addCommands() {
  return { removeEmptyTextStyle: () => ({ tr: t9 }) => {
    const { selection: e } = t9;
    return t9.doc.nodesBetween(e.from, e.to, (r, n) => {
      if (r.isTextblock) return true;
      r.marks.filter((i) => i.type === this.type).some((i) => Object.values(i.attrs).some((s) => !!s)) || t9.removeMark(n, n + r.nodeSize, this.type);
    }), true;
  } };
} }), V4 = He.create({ name: "color", addOptions() {
  return { types: ["textStyle"] };
}, addGlobalAttributes() {
  return [{ types: this.options.types, attributes: { color: { default: null, parseHTML: (t9) => {
    var e;
    return (e = t9.style.color) === null || e === void 0 ? void 0 : e.replace(/['"]+/g, "");
  }, renderHTML: (t9) => t9.color ? { style: `color: ${t9.color}` } : {} } } }];
}, addCommands() {
  return { setColor: (t9) => ({ chain: e }) => e().setMark("textStyle", { color: t9 }).run(), unsetColor: () => ({ chain: t9 }) => t9().setMark("textStyle", { color: null }).removeEmptyTextStyle().run() };
} }), G4 = He.create({ name: "fontFamily", addOptions() {
  return { types: ["textStyle"] };
}, addGlobalAttributes() {
  return [{ types: this.options.types, attributes: { fontFamily: { default: null, parseHTML: (t9) => t9.style.fontFamily, renderHTML: (t9) => t9.fontFamily ? { style: `font-family: ${t9.fontFamily}` } : {} } } }];
}, addCommands() {
  return { setFontFamily: (t9) => ({ chain: e }) => e().setMark("textStyle", { fontFamily: t9 }).run(), unsetFontFamily: () => ({ chain: t9 }) => t9().setMark("textStyle", { fontFamily: null }).removeEmptyTextStyle().run() };
} }), K4 = Pt.create({ name: "underline", addOptions() {
  return { HTMLAttributes: {} };
}, parseHTML() {
  return [{ tag: "u" }, { style: "text-decoration", consuming: false, getAttrs: (t9) => t9.includes("underline") ? {} : false }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["u", re(this.options.HTMLAttributes, t9), 0];
}, addCommands() {
  return { setUnderline: () => ({ commands: t9 }) => t9.setMark(this.name), toggleUnderline: () => ({ commands: t9 }) => t9.toggleMark(this.name), unsetUnderline: () => ({ commands: t9 }) => t9.unsetMark(this.name) };
}, addKeyboardShortcuts() {
  return { "Mod-u": () => this.editor.commands.toggleUnderline(), "Mod-U": () => this.editor.commands.toggleUnderline() };
} }), Y4 = He.create({ name: "textAlign", addOptions() {
  return { types: [], alignments: ["left", "center", "right", "justify"], defaultAlignment: null };
}, addGlobalAttributes() {
  return [{ types: this.options.types, attributes: { textAlign: { default: this.options.defaultAlignment, parseHTML: (t9) => {
    const e = t9.style.textAlign;
    return this.options.alignments.includes(e) ? e : this.options.defaultAlignment;
  }, renderHTML: (t9) => t9.textAlign ? { style: `text-align: ${t9.textAlign}` } : {} } } }];
}, addCommands() {
  return { setTextAlign: (t9) => ({ commands: e }) => this.options.alignments.includes(t9) ? this.options.types.map((r) => e.updateAttributes(r, { textAlign: t9 })).every((r) => r) : false, unsetTextAlign: () => ({ commands: t9 }) => this.options.types.map((e) => t9.resetAttributes(e, "textAlign")).every((e) => e), toggleTextAlign: (t9) => ({ editor: e, commands: r }) => this.options.alignments.includes(t9) ? e.isActive({ textAlign: t9 }) ? r.unsetTextAlign() : r.setTextAlign(t9) : false };
}, addKeyboardShortcuts() {
  return { "Mod-Shift-l": () => this.editor.commands.setTextAlign("left"), "Mod-Shift-e": () => this.editor.commands.setTextAlign("center"), "Mod-Shift-r": () => this.editor.commands.setTextAlign("right"), "Mod-Shift-j": () => this.editor.commands.setTextAlign("justify") };
} }), X4 = "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2odyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos4niper7kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rck0msd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5m\xF6gensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12bcam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2oodside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2", J4 = "\u03B5\u03BB1\u03C52\u0431\u04331\u0435\u043B3\u0434\u0435\u0442\u04384\u0435\u044E2\u043A\u0430\u0442\u043E\u043B\u0438\u043A6\u043E\u043C3\u043C\u043A\u04342\u043E\u043D1\u0441\u043A\u0432\u04306\u043E\u043D\u043B\u0430\u0439\u043D5\u0440\u04333\u0440\u0443\u04412\u04442\u0441\u0430\u0439\u04423\u0440\u04313\u0443\u043A\u04403\u049B\u0430\u04373\u0570\u0561\u05753\u05D9\u05E9\u05E8\u05D0\u05DC5\u05E7\u05D5\u05DD3\u0627\u0628\u0648\u0638\u0628\u064A5\u0631\u0627\u0645\u0643\u06485\u0644\u0627\u0631\u062F\u06464\u0628\u062D\u0631\u064A\u06465\u062C\u0632\u0627\u0626\u06315\u0633\u0639\u0648\u062F\u064A\u06296\u0639\u0644\u064A\u0627\u06465\u0645\u063A\u0631\u06285\u0645\u0627\u0631\u0627\u062A5\u06CC\u0631\u0627\u06465\u0628\u0627\u0631\u062A2\u0632\u0627\u06314\u064A\u062A\u06433\u06BE\u0627\u0631\u062A5\u062A\u0648\u0646\u06334\u0633\u0648\u062F\u0627\u06463\u0631\u064A\u06295\u0634\u0628\u0643\u06294\u0639\u0631\u0627\u06422\u06282\u0645\u0627\u06464\u0641\u0644\u0633\u0637\u064A\u06466\u0642\u0637\u06313\u0643\u0627\u062B\u0648\u0644\u064A\u06436\u0648\u06453\u0645\u0635\u06312\u0644\u064A\u0633\u064A\u06275\u0648\u0631\u064A\u062A\u0627\u0646\u064A\u06277\u0642\u06394\u0647\u0645\u0631\u0627\u06475\u067E\u0627\u06A9\u0633\u062A\u0627\u06467\u0680\u0627\u0631\u062A4\u0915\u0949\u092E3\u0928\u0947\u091F3\u092D\u093E\u0930\u09240\u092E\u094D3\u094B\u09245\u0938\u0902\u0917\u0920\u09285\u09AC\u09BE\u0982\u09B2\u09BE5\u09AD\u09BE\u09B0\u09A42\u09F0\u09A44\u0A2D\u0A3E\u0A30\u0A244\u0AAD\u0ABE\u0AB0\u0AA44\u0B2D\u0B3E\u0B30\u0B244\u0B87\u0BA8\u0BCD\u0BA4\u0BBF\u0BAF\u0BBE6\u0BB2\u0B99\u0BCD\u0B95\u0BC86\u0B9A\u0BBF\u0B99\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0BC2\u0BB0\u0BCD11\u0C2D\u0C3E\u0C30\u0C24\u0C4D5\u0CAD\u0CBE\u0CB0\u0CA44\u0D2D\u0D3E\u0D30\u0D24\u0D025\u0DBD\u0D82\u0D9A\u0DCF4\u0E04\u0E2D\u0E213\u0E44\u0E17\u0E223\u0EA5\u0EB2\u0EA73\u10D2\u10D42\u307F\u3093\u306A3\u30A2\u30DE\u30BE\u30F34\u30AF\u30E9\u30A6\u30C94\u30B0\u30FC\u30B0\u30EB4\u30B3\u30E02\u30B9\u30C8\u30A23\u30BB\u30FC\u30EB3\u30D5\u30A1\u30C3\u30B7\u30E7\u30F36\u30DD\u30A4\u30F3\u30C84\u4E16\u754C2\u4E2D\u4FE11\u56FD1\u570B1\u6587\u7F513\u4E9A\u9A6C\u900A3\u4F01\u4E1A2\u4F5B\u5C712\u4FE1\u606F2\u5065\u5EB72\u516B\u53662\u516C\u53F81\u76CA2\u53F0\u6E7E1\u70632\u5546\u57CE1\u5E971\u68072\u5609\u91CC0\u5927\u9152\u5E975\u5728\u7EBF2\u5927\u62FF2\u5929\u4E3B\u65593\u5A31\u4E502\u5BB6\u96FB2\u5E7F\u4E1C2\u5FAE\u535A2\u6148\u55842\u6211\u7231\u4F603\u624B\u673A2\u62DB\u80582\u653F\u52A11\u5E9C2\u65B0\u52A0\u57612\u95FB2\u65F6\u5C1A2\u66F8\u7C4D2\u673A\u67842\u6DE1\u9A6C\u95213\u6E38\u620F2\u6FB3\u95802\u70B9\u770B2\u79FB\u52A82\u7EC4\u7EC7\u673A\u67844\u7F51\u57401\u5E971\u7AD91\u7EDC2\u8054\u901A2\u8C37\u6B4C2\u8D2D\u72692\u901A\u8CA92\u96C6\u56E22\u96FB\u8A0A\u76C8\u79D14\u98DE\u5229\u6D663\u98DF\u54C12\u9910\u53852\u9999\u683C\u91CC\u62C93\u6E2F2\uB2F7\uB1371\uCEF42\uC0BC\uC1312\uD55C\uAD6D2", Xa = "numeric", Ja = "ascii", Za = "alpha", Dn = "asciinumeric", Rn = "alphanumeric", Qa = "domain", ad = "emoji", Z4 = "scheme", Q4 = "slashscheme", Zs = "whitespace";
function e2(t9, e) {
  return t9 in e || (e[t9] = []), e[t9];
}
function Wr(t9, e, r) {
  e[Xa] && (e[Dn] = true, e[Rn] = true), e[Ja] && (e[Dn] = true, e[Za] = true), e[Dn] && (e[Rn] = true), e[Za] && (e[Rn] = true), e[Rn] && (e[Qa] = true), e[ad] && (e[Qa] = true);
  for (const n in e) {
    const i = e2(n, r);
    i.indexOf(t9) < 0 && i.push(t9);
  }
}
function t2(t9, e) {
  const r = {};
  for (const n in e) e[n].indexOf(t9) >= 0 && (r[n] = true);
  return r;
}
function Qe(t9 = null) {
  this.j = {}, this.jr = [], this.jd = null, this.t = t9;
}
Qe.groups = {};
Qe.prototype = { accepts() {
  return !!this.t;
}, go(t9) {
  const e = this, r = e.j[t9];
  if (r) return r;
  for (let n = 0; n < e.jr.length; n++) {
    const i = e.jr[n][0], s = e.jr[n][1];
    if (s && i.test(t9)) return s;
  }
  return e.jd;
}, has(t9, e = false) {
  return e ? t9 in this.j : !!this.go(t9);
}, ta(t9, e, r, n) {
  for (let i = 0; i < t9.length; i++) this.tt(t9[i], e, r, n);
}, tr(t9, e, r, n) {
  n = n || Qe.groups;
  let i;
  return e && e.j ? i = e : (i = new Qe(e), r && n && Wr(e, r, n)), this.jr.push([t9, i]), i;
}, ts(t9, e, r, n) {
  let i = this;
  const s = t9.length;
  if (!s) return i;
  for (let a = 0; a < s - 1; a++) i = i.tt(t9[a]);
  return i.tt(t9[s - 1], e, r, n);
}, tt(t9, e, r, n) {
  n = n || Qe.groups;
  const i = this;
  if (e && e.j) return i.j[t9] = e, e;
  const s = e;
  let a, o = i.go(t9);
  if (o ? (a = new Qe(), Object.assign(a.j, o.j), a.jr.push.apply(a.jr, o.jr), a.jd = o.jd, a.t = o.t) : a = new Qe(), s) {
    if (n) if (a.t && typeof a.t == "string") {
      const l = Object.assign(t2(a.t, n), r);
      Wr(s, l, n);
    } else r && Wr(s, r, n);
    a.t = s;
  }
  return i.j[t9] = a, a;
} };
const X = (t9, e, r, n, i) => t9.ta(e, r, n, i), ye = (t9, e, r, n, i) => t9.tr(e, r, n, i), gl = (t9, e, r, n, i) => t9.ts(e, r, n, i), I = (t9, e, r, n, i) => t9.tt(e, r, n, i), Xt = "WORD", e0 = "UWORD", od = "ASCIINUMERICAL", ld = "ALPHANUMERICAL", Gn = "LOCALHOST", t0 = "TLD", r0 = "UTLD", Di = "SCHEME", ln = "SLASH_SCHEME", K0 = "NUM", n0 = "WS", Y0 = "NL", In = "OPENBRACE", Nn = "CLOSEBRACE", $i = "OPENBRACKET", ji = "CLOSEBRACKET", Wi = "OPENPAREN", Ui = "CLOSEPAREN", _i = "OPENANGLEBRACKET", Vi = "CLOSEANGLEBRACKET", Gi = "FULLWIDTHLEFTPAREN", Ki = "FULLWIDTHRIGHTPAREN", Yi = "LEFTCORNERBRACKET", Xi = "RIGHTCORNERBRACKET", Ji = "LEFTWHITECORNERBRACKET", Zi = "RIGHTWHITECORNERBRACKET", Qi = "FULLWIDTHLESSTHAN", es = "FULLWIDTHGREATERTHAN", ts = "AMPERSAND", rs = "APOSTROPHE", ns = "ASTERISK", hr = "AT", is = "BACKSLASH", ss = "BACKTICK", as = "CARET", Ur = "COLON", X0 = "COMMA", os = "DOLLAR", Rt = "DOT", ls = "EQUALS", J0 = "EXCLAMATION", mt = "HYPHEN", Bn = "PERCENT", us = "PIPE", cs = "PLUS", ds = "POUND", Hn = "QUERY", Z0 = "QUOTE", ud = "FULLWIDTHMIDDLEDOT", Q0 = "SEMI", Ot = "SLASH", Pn = "TILDE", hs = "UNDERSCORE", cd = "EMOJI", fs = "SYM";
var dd = Object.freeze({ __proto__: null, ALPHANUMERICAL: ld, AMPERSAND: ts, APOSTROPHE: rs, ASCIINUMERICAL: od, ASTERISK: ns, AT: hr, BACKSLASH: is, BACKTICK: ss, CARET: as, CLOSEANGLEBRACKET: Vi, CLOSEBRACE: Nn, CLOSEBRACKET: ji, CLOSEPAREN: Ui, COLON: Ur, COMMA: X0, DOLLAR: os, DOT: Rt, EMOJI: cd, EQUALS: ls, EXCLAMATION: J0, FULLWIDTHGREATERTHAN: es, FULLWIDTHLEFTPAREN: Gi, FULLWIDTHLESSTHAN: Qi, FULLWIDTHMIDDLEDOT: ud, FULLWIDTHRIGHTPAREN: Ki, HYPHEN: mt, LEFTCORNERBRACKET: Yi, LEFTWHITECORNERBRACKET: Ji, LOCALHOST: Gn, NL: Y0, NUM: K0, OPENANGLEBRACKET: _i, OPENBRACE: In, OPENBRACKET: $i, OPENPAREN: Wi, PERCENT: Bn, PIPE: us, PLUS: cs, POUND: ds, QUERY: Hn, QUOTE: Z0, RIGHTCORNERBRACKET: Xi, RIGHTWHITECORNERBRACKET: Zi, SCHEME: Di, SEMI: Q0, SLASH: Ot, SLASH_SCHEME: ln, SYM: fs, TILDE: Pn, TLD: t0, UNDERSCORE: hs, UTLD: r0, UWORD: e0, WORD: Xt, WS: n0 });
const Vt = /[a-z]/, En = /\p{L}/u, Qs = /\p{Emoji}/u, Gt = /\d/, ea = /\s/, vl = "\r", ta = `
`, r2 = "\uFE0F", n2 = "\u200D", ra = "\uFFFC";
let mi = null, gi = null;
function i2(t9 = []) {
  const e = {};
  Qe.groups = e;
  const r = new Qe();
  mi == null && (mi = bl(X4)), gi == null && (gi = bl(J4)), I(r, "'", rs), I(r, "{", In), I(r, "}", Nn), I(r, "[", $i), I(r, "]", ji), I(r, "(", Wi), I(r, ")", Ui), I(r, "<", _i), I(r, ">", Vi), I(r, "\uFF08", Gi), I(r, "\uFF09", Ki), I(r, "\u300C", Yi), I(r, "\u300D", Xi), I(r, "\u300E", Ji), I(r, "\u300F", Zi), I(r, "\uFF1C", Qi), I(r, "\uFF1E", es), I(r, "&", ts), I(r, "*", ns), I(r, "@", hr), I(r, "`", ss), I(r, "^", as), I(r, ":", Ur), I(r, ",", X0), I(r, "$", os), I(r, ".", Rt), I(r, "=", ls), I(r, "!", J0), I(r, "-", mt), I(r, "%", Bn), I(r, "|", us), I(r, "+", cs), I(r, "#", ds), I(r, "?", Hn), I(r, '"', Z0), I(r, "/", Ot), I(r, ";", Q0), I(r, "~", Pn), I(r, "_", hs), I(r, "\\", is), I(r, "\u30FB", ud);
  const n = ye(r, Gt, K0, { [Xa]: true });
  ye(n, Gt, n);
  const i = ye(n, Vt, od, { [Dn]: true }), s = ye(n, En, ld, { [Rn]: true }), a = ye(r, Vt, Xt, { [Ja]: true });
  ye(a, Gt, i), ye(a, Vt, a), ye(i, Gt, i), ye(i, Vt, i);
  const o = ye(r, En, e0, { [Za]: true });
  ye(o, Vt), ye(o, Gt, s), ye(o, En, o), ye(s, Gt, s), ye(s, Vt), ye(s, En, s);
  const l = I(r, ta, Y0, { [Zs]: true }), u = I(r, vl, n0, { [Zs]: true }), c = ye(r, ea, n0, { [Zs]: true });
  I(r, ra, c), I(u, ta, l), I(u, ra, c), ye(u, ea, c), I(c, vl), I(c, ta), ye(c, ea, c), I(c, ra, c);
  const h = ye(r, Qs, cd, { [ad]: true });
  I(h, "#"), ye(h, Qs, h), I(h, r2, h);
  const p = I(h, n2);
  I(p, "#"), ye(p, Qs, h);
  const g = [[Vt, a], [Gt, i]], y = [[Vt, null], [En, o], [Gt, s]];
  for (let S = 0; S < mi.length; S++) or(r, mi[S], t0, Xt, g);
  for (let S = 0; S < gi.length; S++) or(r, gi[S], r0, e0, y);
  Wr(t0, { tld: true, ascii: true }, e), Wr(r0, { utld: true, alpha: true }, e), or(r, "file", Di, Xt, g), or(r, "mailto", Di, Xt, g), or(r, "http", ln, Xt, g), or(r, "https", ln, Xt, g), or(r, "ftp", ln, Xt, g), or(r, "ftps", ln, Xt, g), Wr(Di, { scheme: true, ascii: true }, e), Wr(ln, { slashscheme: true, ascii: true }, e), t9 = t9.sort((S, A) => S[0] > A[0] ? 1 : -1);
  for (let S = 0; S < t9.length; S++) {
    const A = t9[S][0], L = t9[S][1] ? { [Z4]: true } : { [Q4]: true };
    A.indexOf("-") >= 0 ? L[Qa] = true : Vt.test(A) ? Gt.test(A) ? L[Dn] = true : L[Ja] = true : L[Xa] = true, gl(r, A, A, L);
  }
  return gl(r, "localhost", Gn, { ascii: true }), r.jd = new Qe(fs), { start: r, tokens: Object.assign({ groups: e }, dd) };
}
function hd(t9, e) {
  const r = s2(e.replace(/[A-Z]/g, (o) => o.toLowerCase())), n = r.length, i = [];
  let s = 0, a = 0;
  for (; a < n; ) {
    let o = t9, l = null, u = 0, c = null, h = -1, p = -1;
    for (; a < n && (l = o.go(r[a])); ) o = l, o.accepts() ? (h = 0, p = 0, c = o) : h >= 0 && (h += r[a].length, p++), u += r[a].length, s += r[a].length, a++;
    s -= h, a -= p, u -= h, i.push({ t: c.t, v: e.slice(s - u, s), s: s - u, e: s });
  }
  return i;
}
function s2(t9) {
  const e = [], r = t9.length;
  let n = 0;
  for (; n < r; ) {
    let i = t9.charCodeAt(n), s, a = i < 55296 || i > 56319 || n + 1 === r || (s = t9.charCodeAt(n + 1)) < 56320 || s > 57343 ? t9[n] : t9.slice(n, n + 2);
    e.push(a), n += a.length;
  }
  return e;
}
function or(t9, e, r, n, i) {
  let s;
  const a = e.length;
  for (let o = 0; o < a - 1; o++) {
    const l = e[o];
    t9.j[l] ? s = t9.j[l] : (s = new Qe(n), s.jr = i.slice(), t9.j[l] = s), t9 = s;
  }
  return s = new Qe(r), s.jr = i.slice(), t9.j[e[a - 1]] = s, s;
}
function bl(t9) {
  const e = [], r = [];
  let n = 0, i = "0123456789";
  for (; n < t9.length; ) {
    let s = 0;
    for (; i.indexOf(t9[n + s]) >= 0; ) s++;
    if (s > 0) {
      e.push(r.join(""));
      for (let a = parseInt(t9.substring(n, n + s), 10); a > 0; a--) r.pop();
      n += s;
    } else r.push(t9[n]), n++;
  }
  return e;
}
const Kn = { defaultProtocol: "http", events: null, format: yl, formatHref: yl, nl2br: false, tagName: "a", target: null, rel: null, validate: true, truncate: 1 / 0, className: null, attributes: null, ignoreTags: [], render: null };
function eo(t9, e = null) {
  let r = Object.assign({}, Kn);
  t9 && (r = Object.assign(r, t9 instanceof eo ? t9.o : t9));
  const n = r.ignoreTags, i = [];
  for (let s = 0; s < n.length; s++) i.push(n[s].toUpperCase());
  this.o = r, e && (this.defaultRender = e), this.ignoreTags = i;
}
eo.prototype = { o: Kn, ignoreTags: [], defaultRender(t9) {
  return t9;
}, check(t9) {
  return this.get("validate", t9.toString(), t9);
}, get(t9, e, r) {
  const n = e != null;
  let i = this.o[t9];
  return i && (typeof i == "object" ? (i = r.t in i ? i[r.t] : Kn[t9], typeof i == "function" && n && (i = i(e, r))) : typeof i == "function" && n && (i = i(e, r.t, r)), i);
}, getObj(t9, e, r) {
  let n = this.o[t9];
  return typeof n == "function" && e != null && (n = n(e, r.t, r)), n;
}, render(t9) {
  const e = t9.render(this);
  return (this.get("render", null, t9) || this.defaultRender)(e, t9.t, t9);
} };
function yl(t9) {
  return t9;
}
function fd(t9, e) {
  this.t = "token", this.v = t9, this.tk = e;
}
fd.prototype = { isLink: false, toString() {
  return this.v;
}, toHref(t9) {
  return this.toString();
}, toFormattedString(t9) {
  const e = this.toString(), r = t9.get("truncate", e, this), n = t9.get("format", e, this);
  return r && n.length > r ? n.substring(0, r) + "\u2026" : n;
}, toFormattedHref(t9) {
  return t9.get("formatHref", this.toHref(t9.get("defaultProtocol")), this);
}, startIndex() {
  return this.tk[0].s;
}, endIndex() {
  return this.tk[this.tk.length - 1].e;
}, toObject(t9 = Kn.defaultProtocol) {
  return { type: this.t, value: this.toString(), isLink: this.isLink, href: this.toHref(t9), start: this.startIndex(), end: this.endIndex() };
}, toFormattedObject(t9) {
  return { type: this.t, value: this.toFormattedString(t9), isLink: this.isLink, href: this.toFormattedHref(t9), start: this.startIndex(), end: this.endIndex() };
}, validate(t9) {
  return t9.get("validate", this.toString(), this);
}, render(t9) {
  const e = this, r = this.toHref(t9.get("defaultProtocol")), n = t9.get("formatHref", r, this), i = t9.get("tagName", r, e), s = this.toFormattedString(t9), a = {}, o = t9.get("className", r, e), l = t9.get("target", r, e), u = t9.get("rel", r, e), c = t9.getObj("attributes", r, e), h = t9.getObj("events", r, e);
  return a.href = n, o && (a.class = o), l && (a.target = l), u && (a.rel = u), c && Object.assign(a, c), { tagName: i, attributes: a, content: s, eventListeners: h };
} };
function Es(t9, e) {
  class r extends fd {
    constructor(i, s) {
      super(i, s), this.t = t9;
    }
  }
  for (const n in e) r.prototype[n] = e[n];
  return r.t = t9, r;
}
const a2 = Es("email", { isLink: true, toHref() {
  return "mailto:" + this.toString();
} }), wl = Es("text"), o2 = Es("nl"), vi = Es("url", { isLink: true, toHref(t9 = Kn.defaultProtocol) {
  return this.hasProtocol() ? this.v : `${t9}://${this.v}`;
}, hasProtocol() {
  const t9 = this.tk;
  return t9.length >= 2 && t9[0].t !== Gn && t9[1].t === Ur;
} }), pt = (t9) => new Qe(t9);
function l2({ groups: t9 }) {
  const e = t9.domain.concat([ts, ns, hr, is, ss, as, os, ls, mt, K0, Bn, us, cs, ds, Ot, fs, Pn, hs]), r = [rs, Ur, X0, Rt, J0, Bn, Hn, Z0, Q0, _i, Vi, In, Nn, ji, $i, Wi, Ui, Gi, Ki, Yi, Xi, Ji, Zi, Qi, es], n = [ts, rs, ns, is, ss, as, os, ls, mt, In, Nn, Bn, us, cs, ds, Hn, Ot, fs, Pn, hs], i = pt(), s = I(i, Pn);
  X(s, n, s), X(s, t9.domain, s);
  const a = pt(), o = pt(), l = pt();
  X(i, t9.domain, a), X(i, t9.scheme, o), X(i, t9.slashscheme, l), X(a, n, s), X(a, t9.domain, a);
  const u = I(a, hr);
  I(s, hr, u), I(o, hr, u), I(l, hr, u);
  const c = I(s, Rt);
  X(c, n, s), X(c, t9.domain, s);
  const h = pt();
  X(u, t9.domain, h), X(h, t9.domain, h);
  const p = I(h, Rt);
  X(p, t9.domain, h);
  const g = pt(a2);
  X(p, t9.tld, g), X(p, t9.utld, g), I(u, Gn, g);
  const y = I(h, mt);
  I(y, mt, y), X(y, t9.domain, h), X(g, t9.domain, h), I(g, Rt, p), I(g, mt, y);
  const S = I(a, mt), A = I(a, Rt);
  I(S, mt, S), X(S, t9.domain, a), X(A, n, s), X(A, t9.domain, a);
  const T = pt(vi);
  X(A, t9.tld, T), X(A, t9.utld, T), X(T, t9.domain, a), X(T, n, s), I(T, Rt, A), I(T, mt, S), I(T, hr, u);
  const L = I(T, Ur), C = pt(vi);
  X(L, t9.numeric, C);
  const b = pt(vi), R = pt();
  X(b, e, b), X(b, r, R), X(R, e, b), X(R, r, R), I(T, Ot, b), I(C, Ot, b);
  const M = I(o, Ur), D = I(l, Ur), F = I(D, Ot), j = I(F, Ot);
  X(o, t9.domain, a), I(o, Rt, A), I(o, mt, S), X(l, t9.domain, a), I(l, Rt, A), I(l, mt, S), X(M, t9.domain, b), I(M, Ot, b), I(M, Hn, b), X(j, t9.domain, b), X(j, e, b), I(j, Ot, b);
  const Y = [[In, Nn], [$i, ji], [Wi, Ui], [_i, Vi], [Gi, Ki], [Yi, Xi], [Ji, Zi], [Qi, es]];
  for (let J = 0; J < Y.length; J++) {
    const [_, Z] = Y[J], se = I(b, _);
    I(R, _, se);
    const ee = pt(vi);
    X(se, e, ee);
    const te = pt();
    X(se, r, te), I(se, Z, b), X(ee, e, ee), X(ee, r, te), X(te, e, ee), X(te, r, te), I(ee, Z, b), I(te, Z, b);
  }
  return I(i, Gn, T), I(i, Y0, o2), { start: i, tokens: dd };
}
function u2(t9, e, r) {
  let n = r.length, i = 0, s = [], a = [];
  for (; i < n; ) {
    let o = t9, l = null, u = null, c = 0, h = null, p = -1;
    for (; i < n && !(l = o.go(r[i].t)); ) a.push(r[i++]);
    for (; i < n && (u = l || o.go(r[i].t)); ) l = null, o = u, o.accepts() ? (p = 0, h = o) : p >= 0 && p++, i++, c++;
    if (p < 0) i -= c, i < n && (a.push(r[i]), i++);
    else {
      a.length > 0 && (s.push(na(wl, e, a)), a = []), i -= p, c -= p;
      const g = h.t, y = r.slice(i - c, i);
      s.push(na(g, e, y));
    }
  }
  return a.length > 0 && s.push(na(wl, e, a)), s;
}
function na(t9, e, r) {
  const n = r[0].s, i = r[r.length - 1].e, s = e.slice(n, i);
  return new t9(s, r);
}
const c2 = typeof console < "u" && console && console.warn || (() => {
}), d2 = "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.", ce = { scanner: null, parser: null, tokenQueue: [], pluginQueue: [], customSchemes: [], initialized: false };
function h2() {
  return Qe.groups = {}, ce.scanner = null, ce.parser = null, ce.tokenQueue = [], ce.pluginQueue = [], ce.customSchemes = [], ce.initialized = false, ce;
}
function xl(t9, e = false) {
  if (ce.initialized && c2(`linkifyjs: already initialized - will not register custom scheme "${t9}" ${d2}`), !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(t9)) throw new Error(`linkifyjs: incorrect scheme format.
1. Must only contain digits, lowercase ASCII letters or "-"
2. Cannot start or end with "-"
3. "-" cannot repeat`);
  ce.customSchemes.push([t9, e]);
}
function f2() {
  ce.scanner = i2(ce.customSchemes);
  for (let t9 = 0; t9 < ce.tokenQueue.length; t9++) ce.tokenQueue[t9][1]({ scanner: ce.scanner });
  ce.parser = l2(ce.scanner.tokens);
  for (let t9 = 0; t9 < ce.pluginQueue.length; t9++) ce.pluginQueue[t9][1]({ scanner: ce.scanner, parser: ce.parser });
  return ce.initialized = true, ce;
}
function to(t9) {
  return ce.initialized || f2(), u2(ce.parser.start, t9, hd(ce.scanner.start, t9));
}
to.scan = hd;
function pd(t9, e = null, r = null) {
  if (e && typeof e == "object") {
    if (r) throw Error(`linkifyjs: Invalid link type ${e}; must be a string`);
    r = e, e = null;
  }
  const n = new eo(r), i = to(t9), s = [];
  for (let a = 0; a < i.length; a++) {
    const o = i[a];
    o.isLink && (!e || o.t === e) && n.check(o) && s.push(o.toFormattedObject(n));
  }
  return s;
}
const ro = "[\0- \xA0\u1680\u180E\u2000-\u2029\u205F\u3000]", p2 = new RegExp(ro), m2 = new RegExp(`${ro}$`), g2 = new RegExp(ro, "g");
function v2(t9) {
  return t9.length === 1 ? t9[0].isLink : t9.length === 3 && t9[1].isLink ? ["()", "[]"].includes(t9[0].value + t9[2].value) : false;
}
function b2(t9) {
  return new Se({ key: new Ae("autolink"), appendTransaction: (e, r, n) => {
    const i = e.some((u) => u.docChanged) && !r.doc.eq(n.doc), s = e.some((u) => u.getMeta("preventAutolink"));
    if (!i || s) return;
    const { tr: a } = n, o = uh(r.doc, [...e]);
    if (ch(o).forEach(({ newRange: u }) => {
      const c = dh(n.doc, u, (g) => g.isTextblock);
      let h, p;
      if (c.length > 1) h = c[0], p = n.doc.textBetween(h.pos, h.pos + h.node.nodeSize, void 0, " ");
      else if (c.length) {
        const g = n.doc.textBetween(u.from, u.to, " ", " ");
        if (!m2.test(g)) return;
        h = c[0], p = n.doc.textBetween(h.pos, u.to, void 0, " ");
      }
      if (h && p) {
        const g = p.split(p2).filter(Boolean);
        if (g.length <= 0) return false;
        const y = g[g.length - 1], S = h.pos + p.lastIndexOf(y);
        if (!y) return false;
        const A = to(y).map((T) => T.toObject(t9.defaultProtocol));
        if (!v2(A)) return false;
        A.filter((T) => T.isLink).map((T) => ({ ...T, from: S + T.start + 1, to: S + T.end + 1 })).filter((T) => n.schema.marks.code ? !n.doc.rangeHasMark(T.from, T.to, n.schema.marks.code) : true).filter((T) => t9.validate(T.value)).filter((T) => t9.shouldAutoLink(T.value)).forEach((T) => {
          hh(T.from, T.to, n.doc).some((L) => L.mark.type === t9.type) || a.addMark(T.from, T.to, t9.type.create({ href: T.href }));
        });
      }
    }), !!a.steps.length) return a;
  } });
}
function y2(t9) {
  return new Se({ key: new Ae("handleClickLink"), props: { handleClick: (e, r, n) => {
    var i, s;
    if (n.button !== 0 || !e.editable) return false;
    let a = n.target;
    const o = [];
    for (; a.nodeName !== "DIV"; ) o.push(a), a = a.parentNode;
    if (!o.find((p) => p.nodeName === "A")) return false;
    const l = fh(e.state, t9.type.name), u = n.target, c = (i = u?.href) !== null && i !== void 0 ? i : l.href, h = (s = u?.target) !== null && s !== void 0 ? s : l.target;
    return u && c ? (window.open(c, h), true) : false;
  } } });
}
function w2(t9) {
  return new Se({ key: new Ae("handlePasteLink"), props: { handlePaste: (e, r, n) => {
    const { state: i } = e, { selection: s } = i, { empty: a } = s;
    if (a) return false;
    let o = "";
    n.content.forEach((u) => {
      o += u.textContent;
    });
    const l = pd(o, { defaultProtocol: t9.defaultProtocol }).find((u) => u.isLink && u.value === o);
    return !o || !l ? false : t9.editor.commands.setMark(t9.type, { href: l.href });
  } } });
}
function Hr(t9, e) {
  const r = ["http", "https", "ftp", "ftps", "mailto", "tel", "callto", "sms", "cid", "xmpp"];
  return e && e.forEach((n) => {
    const i = typeof n == "string" ? n : n.scheme;
    i && r.push(i);
  }), !t9 || t9.replace(g2, "").match(new RegExp(`^(?:(?:${r.join("|")}):|[^a-z]|[a-z0-9+.-]+(?:[^a-z+.-:]|$))`, "i"));
}
const x2 = Pt.create({ name: "link", priority: 1e3, keepOnSplit: false, exitable: true, onCreate() {
  this.options.validate && !this.options.shouldAutoLink && (this.options.shouldAutoLink = this.options.validate, console.warn("The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.")), this.options.protocols.forEach((t9) => {
    if (typeof t9 == "string") {
      xl(t9);
      return;
    }
    xl(t9.scheme, t9.optionalSlashes);
  });
}, onDestroy() {
  h2();
}, inclusive() {
  return this.options.autolink;
}, addOptions() {
  return { openOnClick: true, linkOnPaste: true, autolink: true, protocols: [], defaultProtocol: "http", HTMLAttributes: { target: "_blank", rel: "noopener noreferrer nofollow", class: null }, isAllowedUri: (t9, e) => !!Hr(t9, e.protocols), validate: (t9) => !!t9, shouldAutoLink: (t9) => !!t9 };
}, addAttributes() {
  return { href: { default: null, parseHTML(t9) {
    return t9.getAttribute("href");
  } }, target: { default: this.options.HTMLAttributes.target }, rel: { default: this.options.HTMLAttributes.rel }, class: { default: this.options.HTMLAttributes.class } };
}, parseHTML() {
  return [{ tag: "a[href]", getAttrs: (t9) => {
    const e = t9.getAttribute("href");
    return !e || !this.options.isAllowedUri(e, { defaultValidate: (r) => !!Hr(r, this.options.protocols), protocols: this.options.protocols, defaultProtocol: this.options.defaultProtocol }) ? false : null;
  } }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return this.options.isAllowedUri(t9.href, { defaultValidate: (e) => !!Hr(e, this.options.protocols), protocols: this.options.protocols, defaultProtocol: this.options.defaultProtocol }) ? ["a", re(this.options.HTMLAttributes, t9), 0] : ["a", re(this.options.HTMLAttributes, { ...t9, href: "" }), 0];
}, addCommands() {
  return { setLink: (t9) => ({ chain: e }) => {
    const { href: r } = t9;
    return this.options.isAllowedUri(r, { defaultValidate: (n) => !!Hr(n, this.options.protocols), protocols: this.options.protocols, defaultProtocol: this.options.defaultProtocol }) ? e().setMark(this.name, t9).setMeta("preventAutolink", true).run() : false;
  }, toggleLink: (t9) => ({ chain: e }) => {
    const { href: r } = t9;
    return this.options.isAllowedUri(r, { defaultValidate: (n) => !!Hr(n, this.options.protocols), protocols: this.options.protocols, defaultProtocol: this.options.defaultProtocol }) ? e().toggleMark(this.name, t9, { extendEmptyMarkRange: true }).setMeta("preventAutolink", true).run() : false;
  }, unsetLink: () => ({ chain: t9 }) => t9().unsetMark(this.name, { extendEmptyMarkRange: true }).setMeta("preventAutolink", true).run() };
}, addPasteRules() {
  return [Sr({ find: (t9) => {
    const e = [];
    if (t9) {
      const { protocols: r, defaultProtocol: n } = this.options, i = pd(t9).filter((s) => s.isLink && this.options.isAllowedUri(s.value, { defaultValidate: (a) => !!Hr(a, r), protocols: r, defaultProtocol: n }));
      i.length && i.forEach((s) => e.push({ text: s.value, data: { href: s.href }, index: s.start }));
    }
    return e;
  }, type: this.type, getAttributes: (t9) => {
    var e;
    return { href: (e = t9.data) === null || e === void 0 ? void 0 : e.href };
  } })];
}, addProseMirrorPlugins() {
  const t9 = [], { protocols: e, defaultProtocol: r } = this.options;
  return this.options.autolink && t9.push(b2({ type: this.type, defaultProtocol: this.options.defaultProtocol, validate: (n) => this.options.isAllowedUri(n, { defaultValidate: (i) => !!Hr(i, e), protocols: e, defaultProtocol: r }), shouldAutoLink: this.options.shouldAutoLink })), this.options.openOnClick === true && t9.push(y2({ type: this.type })), this.options.linkOnPaste && t9.push(w2({ editor: this.editor, defaultProtocol: this.options.defaultProtocol, type: this.type })), t9;
} }), S2 = x2.extend({ addAttributes() {
  return { ...this.parent?.(), sourceLiteral: { default: false, parseHTML: (t9) => t9.getAttribute(Ei) === "true", rendered: false } };
}, addCommands() {
  const t9 = this.parent();
  return { ...t9, setLink: (e) => {
    const r = { ...e, sourceLiteral: false };
    return t9.setLink(r);
  }, toggleLink: (e) => {
    const r = { ...e, sourceLiteral: false };
    return t9.toggleLink(r);
  } };
}, parseHTML() {
  return [{ tag: `span[${Ei}="true"]` }, ...this.parent?.() ?? []];
}, renderHTML(t9) {
  if (t9.mark.attrs.sourceLiteral) return ["span", { [Ei]: "true" }, 0];
  const e = t9.HTMLAttributes.href;
  if (typeof e != "string") return this.parent(t9);
  const r = ec(Zr, e);
  return r === e ? this.parent(t9) : this.parent({ ...t9, HTMLAttributes: { ...t9.HTMLAttributes, href: r } });
} }), k2 = /(?:^|\s)(!\[(.+|:?)]\((\S+)(?:(?:\s+)["'](\S+)["'])?\))$/, A2 = pe.create({ name: "image", addOptions() {
  return { inline: false, allowBase64: false, HTMLAttributes: {} };
}, inline() {
  return this.options.inline;
}, group() {
  return this.options.inline ? "inline" : "block";
}, draggable: true, addAttributes() {
  return { src: { default: null }, alt: { default: null }, title: { default: null } };
}, parseHTML() {
  return [{ tag: this.options.allowBase64 ? "img[src]" : 'img[src]:not([src^="data:"])' }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["img", re(this.options.HTMLAttributes, t9)];
}, addCommands() {
  return { setImage: (t9) => ({ commands: e }) => e.insertContent({ type: this.name, attrs: t9 }) };
}, addInputRules() {
  return [Gu({ find: k2, type: this.type, getAttributes: (t9) => {
    const [, , e, r, n] = t9;
    return { src: r, alt: e, title: n };
  } })];
} }), T2 = He.create({ name: "placeholder", addOptions() {
  return { emptyEditorClass: "is-editor-empty", emptyNodeClass: "is-empty", placeholder: "Write something \u2026", showOnlyWhenEditable: true, showOnlyCurrent: true, includeChildren: false };
}, addProseMirrorPlugins() {
  return [new Se({ key: new Ae("placeholder"), props: { decorations: ({ doc: t9, selection: e }) => {
    const r = this.editor.isEditable || !this.options.showOnlyWhenEditable, { anchor: n } = e, i = [];
    if (!r) return null;
    const s = this.editor.isEmpty;
    return t9.descendants((a, o) => {
      const l = n >= o && n <= o + a.nodeSize, u = !a.isLeaf && ph(a);
      if ((l || !this.options.showOnlyCurrent) && u) {
        const c = [this.options.emptyNodeClass];
        s && c.push(this.options.emptyEditorClass);
        const h = ke.node(o, o + a.nodeSize, { class: c.join(" "), "data-placeholder": typeof this.options.placeholder == "function" ? this.options.placeholder({ editor: this.editor, node: a, pos: o, hasAnchor: l }) : this.options.placeholder });
        i.push(h);
      }
      return this.options.includeChildren;
    }), at.create(t9, i);
  } } })];
} }), M2 = /(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))$/, C2 = /(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))/g, E2 = Pt.create({ name: "highlight", addOptions() {
  return { multicolor: false, HTMLAttributes: {} };
}, addAttributes() {
  return this.options.multicolor ? { color: { default: null, parseHTML: (t9) => t9.getAttribute("data-color") || t9.style.backgroundColor, renderHTML: (t9) => t9.color ? { "data-color": t9.color, style: `background-color: ${t9.color}; color: inherit` } : {} } } : {};
}, parseHTML() {
  return [{ tag: "mark" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["mark", re(this.options.HTMLAttributes, t9), 0];
}, addCommands() {
  return { setHighlight: (t9) => ({ commands: e }) => e.setMark(this.name, t9), toggleHighlight: (t9) => ({ commands: e }) => e.toggleMark(this.name, t9), unsetHighlight: () => ({ commands: t9 }) => t9.unsetMark(this.name) };
}, addKeyboardShortcuts() {
  return { "Mod-Shift-h": () => this.editor.commands.toggleHighlight() };
}, addInputRules() {
  return [Kr({ find: M2, type: this.type })];
}, addPasteRules() {
  return [Sr({ find: C2, type: this.type })];
} }), L2 = /\s+|[\p{L}\p{N}\p{M}_]+|[^\s\p{L}\p{N}\p{M}_]/gu;
function mn(t9) {
  return t9.match(L2) ?? [];
}
function ti(t9, e, r) {
  const n = t9.map(r), i = e.map(r), s = n.length, a = i.length;
  let o = 0;
  for (; o < s && o < a && n[o] === i[o]; ) o++;
  let l = 0;
  for (; l < s - o && l < a - o && n[s - 1 - l] === i[a - 1 - l]; ) l++;
  const u = s - o - l, c = a - o - l, h = Array(u + 1).fill(null).map(() => Array(c + 1).fill(0));
  for (let C = 1; C <= u; C++) for (let b = 1; b <= c; b++) n[o + C - 1] === i[o + b - 1] ? h[C][b] = h[C - 1][b - 1] + 1 : h[C][b] = Math.max(h[C - 1][b], h[C][b - 1]);
  const p = (C, b) => C <= o || b <= o ? Math.min(C, b) : o + h[C - o][b - o], g = [];
  let y = s, S = a;
  for (; y > 0 || S > 0; ) y > 0 && S > 0 && n[y - 1] === i[S - 1] ? (g.push({ type: "unchanged", token: e[S - 1], was: t9[y - 1] }), y--, S--) : S > 0 && (y === 0 || p(y, S - 1) >= p(y - 1, S)) ? (g.push({ type: "added", token: e[S - 1] }), S--) : (g.push({ type: "removed", token: t9[y - 1] }), y--);
  g.reverse();
  const A = (C) => g[C] !== void 0 && g[C].type !== "unchanged";
  let T = 0;
  for (; T < g.length; ) {
    if (!A(T)) {
      T++;
      continue;
    }
    let C = T;
    for (; ; ) {
      for (; A(C + 1); ) C++;
      let D = C + 1;
      for (; g[D]?.type === "unchanged" && !r(g[D].token).trim(); ) D++;
      if (D === C + 1 || !A(D)) break;
      C = D;
    }
    const b = g.slice(T, C + 1), R = b.flatMap((D) => D.type === "added" ? [] : [{ type: "removed", token: D.was ?? D.token }]), M = b.flatMap((D) => D.type === "removed" ? [] : [{ type: "added", token: D.token }]);
    g.splice(T, b.length, ...R, ...M), T += R.length + M.length;
  }
  const L = [];
  for (const C of g) {
    const b = L[L.length - 1];
    b && b.type === C.type ? b.tokens.push(C.token) : L.push({ type: C.type, tokens: [C.token] });
  }
  return L;
}
function E8(t9, e) {
  return ti(mn(t9), mn(e), (r) => r).map(({ type: r, tokens: n }) => ({ type: r, text: n.join("") }));
}
const ia = 12;
function L8(t9, e) {
  const r = ti(mn(t9), mn(e), (s) => s).flatMap(({ type: s, tokens: a }) => a.map((o) => ({ type: s, text: o }))), n = r.flatMap((s, a) => s.type === "unchanged" ? [] : [a]), i = [];
  for (const s of n) {
    const a = i[i.length - 1];
    a && s - a[1] <= 2 * ia ? a[1] = s : i.push([s, s]);
  }
  return i.map(([s, a]) => {
    const o = [];
    for (const l of r.slice(Math.max(0, s - ia), a + ia + 1)) {
      const u = o[o.length - 1];
      u?.type === l.type ? u.text += l.text : o.push({ ...l });
    }
    return o;
  });
}
function md(t9, e) {
  const r = t9[e - 1], n = t9[e];
  return n?.type === "added" && r?.type === "removed" && !/\s$/.test(r.text) && !/^\s/.test(n.text);
}
const z2 = 0.3;
function R2(t9, e) {
  if (Math.min(t9.length, e.length) / Math.max(t9.length, e.length) < 0.2) return 0;
  const n = new Set(t9.split(/\s+/)), i = e.split(/\s+/);
  return 2 * i.filter((a) => n.has(a)).length / (n.size + i.length);
}
function Sl(t9, e, r, n, i) {
  const s = e.length, a = n.length;
  if (!s || !a) return;
  const o = (u, c) => {
    const h = R2(t9[e[u]].stripped, r[n[c]].stripped);
    return h >= z2 ? h : 0;
  }, l = Array.from({ length: s + 1 }, () => Array(a + 1).fill(0));
  for (let u = 1; u <= s; u++) for (let c = 1; c <= a; c++) {
    const h = o(u - 1, c - 1);
    l[u][c] = Math.max(l[u - 1][c], l[u][c - 1], h ? l[u - 1][c - 1] + h : 0);
  }
  for (let u = s, c = a; u > 0 && c > 0; ) l[u][c] === l[u - 1][c] ? u-- : (l[u][c] === l[u][c - 1] || (i.set(n[c - 1], e[u - 1]), u--), c--);
  O2(e, n, i);
}
function O2(t9, e, r) {
  const n = new Set(e.map((s) => r.get(s)));
  let i = -1;
  e.forEach((s, a) => {
    const o = r.get(s);
    if (o !== void 0) {
      i = o;
      return;
    }
    const l = e.slice(a + 1).map((c) => r.get(c)).find((c) => c !== void 0) ?? 1 / 0, u = t9.find((c) => c > i && c < l && !n.has(c));
    u !== void 0 && (r.set(s, u), n.add(u), i = u);
  });
}
function D2(t9, e) {
  const r = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Map();
  let i = [], s = [], a = 0, o = 0;
  const l = ti(t9.map((u) => u.signature), e.map((u) => u.signature), (u) => u);
  for (const { type: u, tokens: c } of l) {
    const h = c.length;
    if (u === "removed") {
      for (let p = 0; p < h; p++) i.push(a++);
      continue;
    }
    if (u === "added") {
      for (let p = 0; p < h; p++) s.push(o++);
      continue;
    }
    Sl(t9, i, e, s, n), i = [], s = [];
    for (let p = 0; p < h; p++) r.add(o++), a++;
  }
  return Sl(t9, i, e, s, n), { unchanged: r, modifiedFrom: n };
}
const Jt = new Ae("diffHighlight");
function z8(t9, e, r) {
  const n = Jt.getState(t9)?.decorationSet.find(r + 1, r + e.nodeSize - 1) ?? [], i = [];
  e.descendants((s, a) => {
    if (!s.isText) return;
    const o = s.text ?? "";
    for (let l = 0; l < o.length; l++) {
      const u = r + 1 + a + l;
      n.some((h) => h.spec.added && h.from <= u && u < h.to) || i.push({ at: u, text: o[l] });
    }
  });
  for (const s of n) typeof s.spec.removedText == "string" && i.push({ at: s.from - 0.5, text: s.spec.removedText });
  return i.sort((s, a) => s.at - a.at).map((s) => s.text).join("");
}
const kl = 400;
function gd(t9, e) {
  const r = e + t9.nodeSize;
  if (t9.type.name === "citation") {
    const { text: n } = Un(void 0, t9);
    return { key: `citation:${t9.attrs.chunkId ?? t9.attrs.sourceInfo?.id ?? n}`, text: n, from: e, to: r };
  }
  return { key: `${t9.type.name}:${JSON.stringify(t9.attrs)}`, text: t9.textContent, from: e, to: r };
}
function vd(t9, e) {
  const r = [];
  for (t9.forEach((i, s) => {
    const a = e + 1 + s;
    if (!i.isText) {
      r.push(gd(i, a));
      return;
    }
    let o = a;
    for (const l of mn(i.text ?? "")) r.push({ key: l, text: l, from: o, to: o + l.length }), o += l.length;
  }); r.length && !r[0].key.trim(); ) r.shift();
  for (; r.length && !r[r.length - 1].key.trim(); ) r.pop();
  const n = r.filter((i) => !i.key.startsWith("citation:")).map((i) => i.text).join("").replace(/\s+/g, " ").trim();
  return { tokens: r, signature: r.map((i) => i.key).join("\0"), stripped: n };
}
function I2(t9, e) {
  const r = kh(t9, e), n = [];
  return r.descendants((i, s) => {
    if (!i.isTextblock) return true;
    const a = vd(i, s);
    return a.tokens.length && n.push(a), false;
  }), n;
}
function N2(t9, e) {
  const r = document.createElement("span");
  return r.className = e ? "diff-removed-widget diff-gap-after" : "diff-removed-widget", r.textContent = t9, r;
}
const bd = (t9) => t9.map(({ type: e, tokens: r }) => ({ type: e, text: r.map((n) => n.text).join("") }));
function B2(t9, e, r, n) {
  const i = [ke.node(e, e + t9.nodeSize, { class: "diff-changed-block" })], s = (u) => u.tokens.filter((c) => c.key.trim()).length;
  if (s(r) > kl || s(n) > kl) return i;
  let a = r.tokens[0]?.from ?? e + 1;
  const o = ti(n.tokens, r.tokens, (u) => u.key), l = bd(o);
  return o.forEach((u, c) => {
    if (u.type === "removed") {
      const { text: p } = l[c], g = md(l, c + 1);
      p && i.push(ke.widget(a, N2(p, g), { side: -1, removedText: p }));
      return;
    }
    const h = u.tokens[0].from;
    a = u.tokens[u.tokens.length - 1].to, u.type === "added" && i.push(ke.inline(h, a, { class: "diff-added-inline" }, { added: true }));
  }), i;
}
function H2(t9, e) {
  const r = I2(t9.type.schema, e), n = [];
  t9.descendants((l, u) => {
    if (!l.isTextblock) return true;
    const c = vd(l, u);
    return c.tokens.length && n.push({ ...c, node: l, pos: u }), false;
  });
  const { unchanged: i, modifiedFrom: s } = D2(r, n), a = [];
  let o = 0;
  return n.forEach((l, u) => {
    if (i.has(u)) return;
    o++;
    const { node: c, pos: h } = l, p = s.get(u);
    if (p !== void 0) {
      a.push(...B2(c, h, l, r[p]));
      return;
    }
    a.push(ke.node(h, h + c.nodeSize, { class: "diff-changed-block" }));
    const g = h + 1, y = h + c.nodeSize - 1;
    y > g && a.push(ke.inline(g, y, { class: "diff-added-inline" }, { added: true }));
  }), { decorationSet: at.create(t9, a), changedCount: o };
}
const P2 = { listItem: "li", blockquote: "blockquote" };
function q2({ doc: t9, from: e, to: r }) {
  const n = (s, a) => a >= e && a + s.nodeSize <= r, i = [];
  return t9.nodesBetween(e, r, (s, a) => {
    if (!s.isTextblock) return true;
    const o = i0(t9, Math.max(e, a), Math.min(r, a + s.nodeSize)).map((c) => c.text).join("").trim();
    if (!o) return false;
    const l = t9.resolve(a);
    let u = n(s, a) ? s.type.name === "heading" ? `h${s.attrs.level}` : s.type.name === "codeBlock" ? "pre" : "p" : "p";
    for (let c = 1; c <= l.depth; c++) {
      const h = P2[l.node(c).type.name];
      if (h && n(l.node(c), l.before(c))) {
        u = h;
        break;
      }
    }
    return i.push({ tag: u, text: o }), false;
  }), i.length > 1 || i.some((s) => s.tag !== "p") ? i : null;
}
function F2(t9, e) {
  const r = yd("", e, false);
  r.classList.add("diff-added-blocks");
  for (const n of t9) {
    const i = document.createElement("span");
    i.className = "diff-added-block", i.dataset.block = n.tag, i.textContent = n.text, r.appendChild(i);
  }
  return r;
}
function i0(t9, e, r) {
  const n = [];
  return t9.nodesBetween(e, r, (i, s) => i.isTextblock ? (n.length && n.push({ key: " ", text: " ", from: s, to: s }), i.forEach((a, o) => {
    const l = s + 1 + o, u = l + a.nodeSize;
    if (u <= e || l >= r) return;
    if (!a.isText) {
      n.push(gd(a, l));
      return;
    }
    const c = Math.max(e, l), h = (a.text ?? "").slice(c - l, Math.min(r, u) - l);
    let p = c;
    for (const g of mn(h)) n.push({ key: g, text: g, from: p, to: p + g.length }), p += g.length;
  }), false) : true), n;
}
const $2 = 0.5;
function yd(t9, e, r) {
  const n = document.createElement("span");
  return n.className = r ? "diff-added-widget diff-gap-before" : "diff-added-widget", n.dataset.suggestion = String(e), n.textContent = t9, n;
}
function j2(t9, e) {
  const r = [], n = (i) => i.key.trim() ? i.key : " ";
  return e.forEach((i, s) => {
    if (!i) return;
    const a = i0(t9, i.from, i.to), o = q2(i.replacement);
    if (o) {
      const C = a.find((R) => R.to > R.from), b = a[a.length - 1];
      C && b && r.push(ke.inline(C.from, b.to, { class: "diff-removed-inline", "data-suggestion": String(s) })), r.push(ke.widget(b?.to ?? i.to, F2(o, s), { side: 1, key: `suggestion-${s}-blocks-${o.map((R) => R.text).join("|")}` }));
      return;
    }
    const { doc: l, from: u, to: c } = i.replacement, h = i0(l, u, c);
    let p = i.from, g = 0;
    const y = (C) => C.filter((b) => b.key.trim()).length;
    let S = ti(a, h, n);
    S.filter((C) => C.type === "unchanged").reduce((C, b) => C + y(b.tokens), 0) < $2 * Math.max(y(a), y(h)) && (S = [{ type: "removed", tokens: a }, { type: "added", tokens: h }].filter((C) => C.tokens.length));
    let T = 0;
    const L = bd(S);
    for (const [C, b] of S.entries()) {
      const { text: R } = L[C];
      if (b.type === "added") {
        const F = md(L, C);
        r.push(ke.widget(p, yd(R, s, F), { side: 1, key: `suggestion-${s}-added-${g++}-${F}-${R}` }));
        continue;
      }
      const M = a.slice(T, T += b.tokens.length), D = M.find((F) => F.to > F.from);
      p = M[M.length - 1].to, b.type === "removed" && D && r.push(ke.inline(D.from, p, { class: "diff-removed-inline", "data-suggestion": String(s) }));
    }
  }), { decorationSet: at.create(t9, r), changedCount: e.filter(Boolean).length };
}
const W2 = He.create({ name: "diffHighlight", addCommands() {
  return { showDiff: (t9) => ({ tr: e, dispatch: r }) => (r && e.setMeta(Jt, { action: "show", oldHtml: t9 }), true), showSuggestions: (t9) => ({ tr: e, dispatch: r }) => (r && e.setMeta(Jt, { action: "showSuggestions", suggestions: t9 }), true), clearDiff: () => ({ tr: t9, dispatch: e }) => (e && t9.setMeta(Jt, { action: "clear" }), true), setSuggestionGap: (t9) => ({ tr: e, dispatch: r }) => (r && (e.setMeta(Jt, { action: "gap", gap: t9 }), e.setMeta("addToHistory", false)), true) };
}, addProseMirrorPlugins() {
  return [new Se({ key: Jt, state: { init() {
    return { active: false, decorationSet: at.empty, changedCount: 0, oldHtml: "", gap: null };
  }, apply(t9, e, r, n) {
    const i = t9.getMeta(Jt);
    if (i) {
      if (i.action === "show") {
        const { decorationSet: s, changedCount: a } = H2(n.doc, i.oldHtml);
        return { active: true, decorationSet: s, changedCount: a, oldHtml: i.oldHtml, gap: e.gap };
      }
      if (i.action === "showSuggestions") {
        const { decorationSet: s, changedCount: a } = j2(n.doc, i.suggestions);
        return { active: true, decorationSet: s, changedCount: a, oldHtml: "", gap: e.gap };
      }
      if (i.action === "clear") return { active: false, decorationSet: at.empty, changedCount: 0, oldHtml: "", gap: e.gap };
      if (i.action === "gap") {
        const s = i.gap;
        return { ...e, gap: s && s.pos >= 0 && s.pos <= n.doc.content.size ? s : null };
      }
    }
    return (e.active || e.gap) && t9.docChanged ? { ...e, decorationSet: e.decorationSet.map(t9.mapping, t9.doc), gap: e.gap && { ...e.gap, pos: t9.mapping.map(e.gap.pos, -1) } } : e;
  } }, props: { decorations(t9) {
    const e = Jt.getState(t9);
    return e ? e.gap ? e.decorationSet.add(t9.doc, [ke.widget(e.gap.pos, e.gap.dom, { side: -1, key: "suggestion-review-gap", ignoreSelection: true, stopEvent: () => true })]) : e.decorationSet : at.empty;
  } } })];
} });
var et = "top", bt = "bottom", yt = "right", tt = "left", no = "auto", ri = [et, bt, yt, tt], gn = "start", Yn = "end", U2 = "clippingParents", wd = "viewport", Ln = "popper", _2 = "reference", Al = ri.reduce(function(t9, e) {
  return t9.concat([e + "-" + gn, e + "-" + Yn]);
}, []), xd = [].concat(ri, [no]).reduce(function(t9, e) {
  return t9.concat([e, e + "-" + gn, e + "-" + Yn]);
}, []), V2 = "beforeRead", G2 = "read", K2 = "afterRead", Y2 = "beforeMain", X2 = "main", J2 = "afterMain", Z2 = "beforeWrite", Q2 = "write", e5 = "afterWrite", t5 = [V2, G2, K2, Y2, X2, J2, Z2, Q2, e5];
function Ht(t9) {
  return t9 ? (t9.nodeName || "").toLowerCase() : null;
}
function lt(t9) {
  if (t9 == null) return window;
  if (t9.toString() !== "[object Window]") {
    var e = t9.ownerDocument;
    return e && e.defaultView || window;
  }
  return t9;
}
function Jr(t9) {
  var e = lt(t9).Element;
  return t9 instanceof e || t9 instanceof Element;
}
function vt(t9) {
  var e = lt(t9).HTMLElement;
  return t9 instanceof e || t9 instanceof HTMLElement;
}
function io(t9) {
  if (typeof ShadowRoot > "u") return false;
  var e = lt(t9).ShadowRoot;
  return t9 instanceof e || t9 instanceof ShadowRoot;
}
function r5(t9) {
  var e = t9.state;
  Object.keys(e.elements).forEach(function(r) {
    var n = e.styles[r] || {}, i = e.attributes[r] || {}, s = e.elements[r];
    !vt(s) || !Ht(s) || (Object.assign(s.style, n), Object.keys(i).forEach(function(a) {
      var o = i[a];
      o === false ? s.removeAttribute(a) : s.setAttribute(a, o === true ? "" : o);
    }));
  });
}
function n5(t9) {
  var e = t9.state, r = { popper: { position: e.options.strategy, left: "0", top: "0", margin: "0" }, arrow: { position: "absolute" }, reference: {} };
  return Object.assign(e.elements.popper.style, r.popper), e.styles = r, e.elements.arrow && Object.assign(e.elements.arrow.style, r.arrow), function() {
    Object.keys(e.elements).forEach(function(n) {
      var i = e.elements[n], s = e.attributes[n] || {}, a = Object.keys(e.styles.hasOwnProperty(n) ? e.styles[n] : r[n]), o = a.reduce(function(l, u) {
        return l[u] = "", l;
      }, {});
      !vt(i) || !Ht(i) || (Object.assign(i.style, o), Object.keys(s).forEach(function(l) {
        i.removeAttribute(l);
      }));
    });
  };
}
const Sd = { name: "applyStyles", enabled: true, phase: "write", fn: r5, effect: n5, requires: ["computeStyles"] };
function Bt(t9) {
  return t9.split("-")[0];
}
var Vr = Math.max, ps = Math.min, vn = Math.round;
function s0() {
  var t9 = navigator.userAgentData;
  return t9 != null && t9.brands && Array.isArray(t9.brands) ? t9.brands.map(function(e) {
    return e.brand + "/" + e.version;
  }).join(" ") : navigator.userAgent;
}
function kd() {
  return !/^((?!chrome|android).)*safari/i.test(s0());
}
function bn(t9, e, r) {
  e === void 0 && (e = false), r === void 0 && (r = false);
  var n = t9.getBoundingClientRect(), i = 1, s = 1;
  e && vt(t9) && (i = t9.offsetWidth > 0 && vn(n.width) / t9.offsetWidth || 1, s = t9.offsetHeight > 0 && vn(n.height) / t9.offsetHeight || 1);
  var a = Jr(t9) ? lt(t9) : window, o = a.visualViewport, l = !kd() && r, u = (n.left + (l && o ? o.offsetLeft : 0)) / i, c = (n.top + (l && o ? o.offsetTop : 0)) / s, h = n.width / i, p = n.height / s;
  return { width: h, height: p, top: c, right: u + h, bottom: c + p, left: u, x: u, y: c };
}
function so(t9) {
  var e = bn(t9), r = t9.offsetWidth, n = t9.offsetHeight;
  return Math.abs(e.width - r) <= 1 && (r = e.width), Math.abs(e.height - n) <= 1 && (n = e.height), { x: t9.offsetLeft, y: t9.offsetTop, width: r, height: n };
}
function Ad(t9, e) {
  var r = e.getRootNode && e.getRootNode();
  if (t9.contains(e)) return true;
  if (r && io(r)) {
    var n = e;
    do {
      if (n && t9.isSameNode(n)) return true;
      n = n.parentNode || n.host;
    } while (n);
  }
  return false;
}
function tr(t9) {
  return lt(t9).getComputedStyle(t9);
}
function i5(t9) {
  return ["table", "td", "th"].indexOf(Ht(t9)) >= 0;
}
function Cr(t9) {
  return ((Jr(t9) ? t9.ownerDocument : t9.document) || window.document).documentElement;
}
function Ls(t9) {
  return Ht(t9) === "html" ? t9 : t9.assignedSlot || t9.parentNode || (io(t9) ? t9.host : null) || Cr(t9);
}
function Tl(t9) {
  return !vt(t9) || tr(t9).position === "fixed" ? null : t9.offsetParent;
}
function s5(t9) {
  var e = /firefox/i.test(s0()), r = /Trident/i.test(s0());
  if (r && vt(t9)) {
    var n = tr(t9);
    if (n.position === "fixed") return null;
  }
  var i = Ls(t9);
  for (io(i) && (i = i.host); vt(i) && ["html", "body"].indexOf(Ht(i)) < 0; ) {
    var s = tr(i);
    if (s.transform !== "none" || s.perspective !== "none" || s.contain === "paint" || ["transform", "perspective"].indexOf(s.willChange) !== -1 || e && s.willChange === "filter" || e && s.filter && s.filter !== "none") return i;
    i = i.parentNode;
  }
  return null;
}
function ni(t9) {
  for (var e = lt(t9), r = Tl(t9); r && i5(r) && tr(r).position === "static"; ) r = Tl(r);
  return r && (Ht(r) === "html" || Ht(r) === "body" && tr(r).position === "static") ? e : r || s5(t9) || e;
}
function ao(t9) {
  return ["top", "bottom"].indexOf(t9) >= 0 ? "x" : "y";
}
function qn(t9, e, r) {
  return Vr(t9, ps(e, r));
}
function a5(t9, e, r) {
  var n = qn(t9, e, r);
  return n > r ? r : n;
}
function Td() {
  return { top: 0, right: 0, bottom: 0, left: 0 };
}
function Md(t9) {
  return Object.assign({}, Td(), t9);
}
function Cd(t9, e) {
  return e.reduce(function(r, n) {
    return r[n] = t9, r;
  }, {});
}
var o5 = function(e, r) {
  return e = typeof e == "function" ? e(Object.assign({}, r.rects, { placement: r.placement })) : e, Md(typeof e != "number" ? e : Cd(e, ri));
};
function l5(t9) {
  var e, r = t9.state, n = t9.name, i = t9.options, s = r.elements.arrow, a = r.modifiersData.popperOffsets, o = Bt(r.placement), l = ao(o), u = [tt, yt].indexOf(o) >= 0, c = u ? "height" : "width";
  if (!(!s || !a)) {
    var h = o5(i.padding, r), p = so(s), g = l === "y" ? et : tt, y = l === "y" ? bt : yt, S = r.rects.reference[c] + r.rects.reference[l] - a[l] - r.rects.popper[c], A = a[l] - r.rects.reference[l], T = ni(s), L = T ? l === "y" ? T.clientHeight || 0 : T.clientWidth || 0 : 0, C = S / 2 - A / 2, b = h[g], R = L - p[c] - h[y], M = L / 2 - p[c] / 2 + C, D = qn(b, M, R), F = l;
    r.modifiersData[n] = (e = {}, e[F] = D, e.centerOffset = D - M, e);
  }
}
function u5(t9) {
  var e = t9.state, r = t9.options, n = r.element, i = n === void 0 ? "[data-popper-arrow]" : n;
  i != null && (typeof i == "string" && (i = e.elements.popper.querySelector(i), !i) || Ad(e.elements.popper, i) && (e.elements.arrow = i));
}
const c5 = { name: "arrow", enabled: true, phase: "main", fn: l5, effect: u5, requires: ["popperOffsets"], requiresIfExists: ["preventOverflow"] };
function yn(t9) {
  return t9.split("-")[1];
}
var d5 = { top: "auto", right: "auto", bottom: "auto", left: "auto" };
function h5(t9, e) {
  var r = t9.x, n = t9.y, i = e.devicePixelRatio || 1;
  return { x: vn(r * i) / i || 0, y: vn(n * i) / i || 0 };
}
function Ml(t9) {
  var e, r = t9.popper, n = t9.popperRect, i = t9.placement, s = t9.variation, a = t9.offsets, o = t9.position, l = t9.gpuAcceleration, u = t9.adaptive, c = t9.roundOffsets, h = t9.isFixed, p = a.x, g = p === void 0 ? 0 : p, y = a.y, S = y === void 0 ? 0 : y, A = typeof c == "function" ? c({ x: g, y: S }) : { x: g, y: S };
  g = A.x, S = A.y;
  var T = a.hasOwnProperty("x"), L = a.hasOwnProperty("y"), C = tt, b = et, R = window;
  if (u) {
    var M = ni(r), D = "clientHeight", F = "clientWidth";
    if (M === lt(r) && (M = Cr(r), tr(M).position !== "static" && o === "absolute" && (D = "scrollHeight", F = "scrollWidth")), M = M, i === et || (i === tt || i === yt) && s === Yn) {
      b = bt;
      var j = h && M === R && R.visualViewport ? R.visualViewport.height : M[D];
      S -= j - n.height, S *= l ? 1 : -1;
    }
    if (i === tt || (i === et || i === bt) && s === Yn) {
      C = yt;
      var Y = h && M === R && R.visualViewport ? R.visualViewport.width : M[F];
      g -= Y - n.width, g *= l ? 1 : -1;
    }
  }
  var J = Object.assign({ position: o }, u && d5), _ = c === true ? h5({ x: g, y: S }, lt(r)) : { x: g, y: S };
  if (g = _.x, S = _.y, l) {
    var Z;
    return Object.assign({}, J, (Z = {}, Z[b] = L ? "0" : "", Z[C] = T ? "0" : "", Z.transform = (R.devicePixelRatio || 1) <= 1 ? "translate(" + g + "px, " + S + "px)" : "translate3d(" + g + "px, " + S + "px, 0)", Z));
  }
  return Object.assign({}, J, (e = {}, e[b] = L ? S + "px" : "", e[C] = T ? g + "px" : "", e.transform = "", e));
}
function f5(t9) {
  var e = t9.state, r = t9.options, n = r.gpuAcceleration, i = n === void 0 ? true : n, s = r.adaptive, a = s === void 0 ? true : s, o = r.roundOffsets, l = o === void 0 ? true : o, u = { placement: Bt(e.placement), variation: yn(e.placement), popper: e.elements.popper, popperRect: e.rects.popper, gpuAcceleration: i, isFixed: e.options.strategy === "fixed" };
  e.modifiersData.popperOffsets != null && (e.styles.popper = Object.assign({}, e.styles.popper, Ml(Object.assign({}, u, { offsets: e.modifiersData.popperOffsets, position: e.options.strategy, adaptive: a, roundOffsets: l })))), e.modifiersData.arrow != null && (e.styles.arrow = Object.assign({}, e.styles.arrow, Ml(Object.assign({}, u, { offsets: e.modifiersData.arrow, position: "absolute", adaptive: false, roundOffsets: l })))), e.attributes.popper = Object.assign({}, e.attributes.popper, { "data-popper-placement": e.placement });
}
const p5 = { name: "computeStyles", enabled: true, phase: "beforeWrite", fn: f5, data: {} };
var bi = { passive: true };
function m5(t9) {
  var e = t9.state, r = t9.instance, n = t9.options, i = n.scroll, s = i === void 0 ? true : i, a = n.resize, o = a === void 0 ? true : a, l = lt(e.elements.popper), u = [].concat(e.scrollParents.reference, e.scrollParents.popper);
  return s && u.forEach(function(c) {
    c.addEventListener("scroll", r.update, bi);
  }), o && l.addEventListener("resize", r.update, bi), function() {
    s && u.forEach(function(c) {
      c.removeEventListener("scroll", r.update, bi);
    }), o && l.removeEventListener("resize", r.update, bi);
  };
}
const g5 = { name: "eventListeners", enabled: true, phase: "write", fn: function() {
}, effect: m5, data: {} };
var v5 = { left: "right", right: "left", bottom: "top", top: "bottom" };
function Ii(t9) {
  return t9.replace(/left|right|bottom|top/g, function(e) {
    return v5[e];
  });
}
var b5 = { start: "end", end: "start" };
function Cl(t9) {
  return t9.replace(/start|end/g, function(e) {
    return b5[e];
  });
}
function oo(t9) {
  var e = lt(t9), r = e.pageXOffset, n = e.pageYOffset;
  return { scrollLeft: r, scrollTop: n };
}
function lo(t9) {
  return bn(Cr(t9)).left + oo(t9).scrollLeft;
}
function y5(t9, e) {
  var r = lt(t9), n = Cr(t9), i = r.visualViewport, s = n.clientWidth, a = n.clientHeight, o = 0, l = 0;
  if (i) {
    s = i.width, a = i.height;
    var u = kd();
    (u || !u && e === "fixed") && (o = i.offsetLeft, l = i.offsetTop);
  }
  return { width: s, height: a, x: o + lo(t9), y: l };
}
function w5(t9) {
  var e, r = Cr(t9), n = oo(t9), i = (e = t9.ownerDocument) == null ? void 0 : e.body, s = Vr(r.scrollWidth, r.clientWidth, i ? i.scrollWidth : 0, i ? i.clientWidth : 0), a = Vr(r.scrollHeight, r.clientHeight, i ? i.scrollHeight : 0, i ? i.clientHeight : 0), o = -n.scrollLeft + lo(t9), l = -n.scrollTop;
  return tr(i || r).direction === "rtl" && (o += Vr(r.clientWidth, i ? i.clientWidth : 0) - s), { width: s, height: a, x: o, y: l };
}
function uo(t9) {
  var e = tr(t9), r = e.overflow, n = e.overflowX, i = e.overflowY;
  return /auto|scroll|overlay|hidden/.test(r + i + n);
}
function Ed(t9) {
  return ["html", "body", "#document"].indexOf(Ht(t9)) >= 0 ? t9.ownerDocument.body : vt(t9) && uo(t9) ? t9 : Ed(Ls(t9));
}
function Fn(t9, e) {
  var r;
  e === void 0 && (e = []);
  var n = Ed(t9), i = n === ((r = t9.ownerDocument) == null ? void 0 : r.body), s = lt(n), a = i ? [s].concat(s.visualViewport || [], uo(n) ? n : []) : n, o = e.concat(a);
  return i ? o : o.concat(Fn(Ls(a)));
}
function a0(t9) {
  return Object.assign({}, t9, { left: t9.x, top: t9.y, right: t9.x + t9.width, bottom: t9.y + t9.height });
}
function x5(t9, e) {
  var r = bn(t9, false, e === "fixed");
  return r.top = r.top + t9.clientTop, r.left = r.left + t9.clientLeft, r.bottom = r.top + t9.clientHeight, r.right = r.left + t9.clientWidth, r.width = t9.clientWidth, r.height = t9.clientHeight, r.x = r.left, r.y = r.top, r;
}
function El(t9, e, r) {
  return e === wd ? a0(y5(t9, r)) : Jr(e) ? x5(e, r) : a0(w5(Cr(t9)));
}
function S5(t9) {
  var e = Fn(Ls(t9)), r = ["absolute", "fixed"].indexOf(tr(t9).position) >= 0, n = r && vt(t9) ? ni(t9) : t9;
  return Jr(n) ? e.filter(function(i) {
    return Jr(i) && Ad(i, n) && Ht(i) !== "body";
  }) : [];
}
function k5(t9, e, r, n) {
  var i = e === "clippingParents" ? S5(t9) : [].concat(e), s = [].concat(i, [r]), a = s[0], o = s.reduce(function(l, u) {
    var c = El(t9, u, n);
    return l.top = Vr(c.top, l.top), l.right = ps(c.right, l.right), l.bottom = ps(c.bottom, l.bottom), l.left = Vr(c.left, l.left), l;
  }, El(t9, a, n));
  return o.width = o.right - o.left, o.height = o.bottom - o.top, o.x = o.left, o.y = o.top, o;
}
function Ld(t9) {
  var e = t9.reference, r = t9.element, n = t9.placement, i = n ? Bt(n) : null, s = n ? yn(n) : null, a = e.x + e.width / 2 - r.width / 2, o = e.y + e.height / 2 - r.height / 2, l;
  switch (i) {
    case et:
      l = { x: a, y: e.y - r.height };
      break;
    case bt:
      l = { x: a, y: e.y + e.height };
      break;
    case yt:
      l = { x: e.x + e.width, y: o };
      break;
    case tt:
      l = { x: e.x - r.width, y: o };
      break;
    default:
      l = { x: e.x, y: e.y };
  }
  var u = i ? ao(i) : null;
  if (u != null) {
    var c = u === "y" ? "height" : "width";
    switch (s) {
      case gn:
        l[u] = l[u] - (e[c] / 2 - r[c] / 2);
        break;
      case Yn:
        l[u] = l[u] + (e[c] / 2 - r[c] / 2);
        break;
    }
  }
  return l;
}
function Xn(t9, e) {
  e === void 0 && (e = {});
  var r = e, n = r.placement, i = n === void 0 ? t9.placement : n, s = r.strategy, a = s === void 0 ? t9.strategy : s, o = r.boundary, l = o === void 0 ? U2 : o, u = r.rootBoundary, c = u === void 0 ? wd : u, h = r.elementContext, p = h === void 0 ? Ln : h, g = r.altBoundary, y = g === void 0 ? false : g, S = r.padding, A = S === void 0 ? 0 : S, T = Md(typeof A != "number" ? A : Cd(A, ri)), L = p === Ln ? _2 : Ln, C = t9.rects.popper, b = t9.elements[y ? L : p], R = k5(Jr(b) ? b : b.contextElement || Cr(t9.elements.popper), l, c, a), M = bn(t9.elements.reference), D = Ld({ reference: M, element: C, placement: i }), F = a0(Object.assign({}, C, D)), j = p === Ln ? F : M, Y = { top: R.top - j.top + T.top, bottom: j.bottom - R.bottom + T.bottom, left: R.left - j.left + T.left, right: j.right - R.right + T.right }, J = t9.modifiersData.offset;
  if (p === Ln && J) {
    var _ = J[i];
    Object.keys(Y).forEach(function(Z) {
      var se = [yt, bt].indexOf(Z) >= 0 ? 1 : -1, ee = [et, bt].indexOf(Z) >= 0 ? "y" : "x";
      Y[Z] += _[ee] * se;
    });
  }
  return Y;
}
function A5(t9, e) {
  e === void 0 && (e = {});
  var r = e, n = r.placement, i = r.boundary, s = r.rootBoundary, a = r.padding, o = r.flipVariations, l = r.allowedAutoPlacements, u = l === void 0 ? xd : l, c = yn(n), h = c ? o ? Al : Al.filter(function(y) {
    return yn(y) === c;
  }) : ri, p = h.filter(function(y) {
    return u.indexOf(y) >= 0;
  });
  p.length === 0 && (p = h);
  var g = p.reduce(function(y, S) {
    return y[S] = Xn(t9, { placement: S, boundary: i, rootBoundary: s, padding: a })[Bt(S)], y;
  }, {});
  return Object.keys(g).sort(function(y, S) {
    return g[y] - g[S];
  });
}
function T5(t9) {
  if (Bt(t9) === no) return [];
  var e = Ii(t9);
  return [Cl(t9), e, Cl(e)];
}
function M5(t9) {
  var e = t9.state, r = t9.options, n = t9.name;
  if (!e.modifiersData[n]._skip) {
    for (var i = r.mainAxis, s = i === void 0 ? true : i, a = r.altAxis, o = a === void 0 ? true : a, l = r.fallbackPlacements, u = r.padding, c = r.boundary, h = r.rootBoundary, p = r.altBoundary, g = r.flipVariations, y = g === void 0 ? true : g, S = r.allowedAutoPlacements, A = e.options.placement, T = Bt(A), L = T === A, C = l || (L || !y ? [Ii(A)] : T5(A)), b = [A].concat(C).reduce(function(Ye, Xe) {
      return Ye.concat(Bt(Xe) === no ? A5(e, { placement: Xe, boundary: c, rootBoundary: h, padding: u, flipVariations: y, allowedAutoPlacements: S }) : Xe);
    }, []), R = e.rects.reference, M = e.rects.popper, D = /* @__PURE__ */ new Map(), F = true, j = b[0], Y = 0; Y < b.length; Y++) {
      var J = b[Y], _ = Bt(J), Z = yn(J) === gn, se = [et, bt].indexOf(_) >= 0, ee = se ? "width" : "height", te = Xn(e, { placement: J, boundary: c, rootBoundary: h, altBoundary: p, padding: u }), ge = se ? Z ? yt : tt : Z ? bt : et;
      R[ee] > M[ee] && (ge = Ii(ge));
      var de = Ii(ge), Ke = [];
      if (s && Ke.push(te[_] <= 0), o && Ke.push(te[ge] <= 0, te[de] <= 0), Ke.every(function(Ye) {
        return Ye;
      })) {
        j = J, F = false;
        break;
      }
      D.set(J, Ke);
    }
    if (F) for (var Ee = y ? 3 : 1, Pe = function(Xe) {
      var xt = b.find(function(rt) {
        var ht = D.get(rt);
        if (ht) return ht.slice(0, Xe).every(function(nt) {
          return nt;
        });
      });
      if (xt) return j = xt, "break";
    }, qe = Ee; qe > 0; qe--) {
      var Le = Pe(qe);
      if (Le === "break") break;
    }
    e.placement !== j && (e.modifiersData[n]._skip = true, e.placement = j, e.reset = true);
  }
}
const C5 = { name: "flip", enabled: true, phase: "main", fn: M5, requiresIfExists: ["offset"], data: { _skip: false } };
function Ll(t9, e, r) {
  return r === void 0 && (r = { x: 0, y: 0 }), { top: t9.top - e.height - r.y, right: t9.right - e.width + r.x, bottom: t9.bottom - e.height + r.y, left: t9.left - e.width - r.x };
}
function zl(t9) {
  return [et, yt, bt, tt].some(function(e) {
    return t9[e] >= 0;
  });
}
function E5(t9) {
  var e = t9.state, r = t9.name, n = e.rects.reference, i = e.rects.popper, s = e.modifiersData.preventOverflow, a = Xn(e, { elementContext: "reference" }), o = Xn(e, { altBoundary: true }), l = Ll(a, n), u = Ll(o, i, s), c = zl(l), h = zl(u);
  e.modifiersData[r] = { referenceClippingOffsets: l, popperEscapeOffsets: u, isReferenceHidden: c, hasPopperEscaped: h }, e.attributes.popper = Object.assign({}, e.attributes.popper, { "data-popper-reference-hidden": c, "data-popper-escaped": h });
}
const L5 = { name: "hide", enabled: true, phase: "main", requiresIfExists: ["preventOverflow"], fn: E5 };
function z5(t9, e, r) {
  var n = Bt(t9), i = [tt, et].indexOf(n) >= 0 ? -1 : 1, s = typeof r == "function" ? r(Object.assign({}, e, { placement: t9 })) : r, a = s[0], o = s[1];
  return a = a || 0, o = (o || 0) * i, [tt, yt].indexOf(n) >= 0 ? { x: o, y: a } : { x: a, y: o };
}
function R5(t9) {
  var e = t9.state, r = t9.options, n = t9.name, i = r.offset, s = i === void 0 ? [0, 0] : i, a = xd.reduce(function(c, h) {
    return c[h] = z5(h, e.rects, s), c;
  }, {}), o = a[e.placement], l = o.x, u = o.y;
  e.modifiersData.popperOffsets != null && (e.modifiersData.popperOffsets.x += l, e.modifiersData.popperOffsets.y += u), e.modifiersData[n] = a;
}
const O5 = { name: "offset", enabled: true, phase: "main", requires: ["popperOffsets"], fn: R5 };
function D5(t9) {
  var e = t9.state, r = t9.name;
  e.modifiersData[r] = Ld({ reference: e.rects.reference, element: e.rects.popper, placement: e.placement });
}
const I5 = { name: "popperOffsets", enabled: true, phase: "read", fn: D5, data: {} };
function N5(t9) {
  return t9 === "x" ? "y" : "x";
}
function B5(t9) {
  var e = t9.state, r = t9.options, n = t9.name, i = r.mainAxis, s = i === void 0 ? true : i, a = r.altAxis, o = a === void 0 ? false : a, l = r.boundary, u = r.rootBoundary, c = r.altBoundary, h = r.padding, p = r.tether, g = p === void 0 ? true : p, y = r.tetherOffset, S = y === void 0 ? 0 : y, A = Xn(e, { boundary: l, rootBoundary: u, padding: h, altBoundary: c }), T = Bt(e.placement), L = yn(e.placement), C = !L, b = ao(T), R = N5(b), M = e.modifiersData.popperOffsets, D = e.rects.reference, F = e.rects.popper, j = typeof S == "function" ? S(Object.assign({}, e.rects, { placement: e.placement })) : S, Y = typeof j == "number" ? { mainAxis: j, altAxis: j } : Object.assign({ mainAxis: 0, altAxis: 0 }, j), J = e.modifiersData.offset ? e.modifiersData.offset[e.placement] : null, _ = { x: 0, y: 0 };
  if (M) {
    if (s) {
      var Z, se = b === "y" ? et : tt, ee = b === "y" ? bt : yt, te = b === "y" ? "height" : "width", ge = M[b], de = ge + A[se], Ke = ge - A[ee], Ee = g ? -F[te] / 2 : 0, Pe = L === gn ? D[te] : F[te], qe = L === gn ? -F[te] : -D[te], Le = e.elements.arrow, Ye = g && Le ? so(Le) : { width: 0, height: 0 }, Xe = e.modifiersData["arrow#persistent"] ? e.modifiersData["arrow#persistent"].padding : Td(), xt = Xe[se], rt = Xe[ee], ht = qn(0, D[te], Ye[te]), nt = C ? D[te] / 2 - Ee - ht - xt - Y.mainAxis : Pe - ht - xt - Y.mainAxis, St = C ? -D[te] / 2 + Ee + ht + rt + Y.mainAxis : qe + ht + rt + Y.mainAxis, Wt = e.elements.arrow && ni(e.elements.arrow), Lr = Wt ? b === "y" ? Wt.clientTop || 0 : Wt.clientLeft || 0 : 0, Et = (Z = J?.[b]) != null ? Z : 0, Ut = ge + nt - Et - Lr, en = ge + St - Et, zr = qn(g ? ps(de, Ut) : de, ge, g ? Vr(Ke, en) : Ke);
      M[b] = zr, _[b] = zr - ge;
    }
    if (o) {
      var Rr, Or = b === "x" ? et : tt, Dr = b === "x" ? bt : yt, Je = M[R], Lt = R === "y" ? "height" : "width", Ir = Je + A[Or], kt = Je - A[Dr], ar = [et, tt].indexOf(T) !== -1, Nr = (Rr = J?.[R]) != null ? Rr : 0, tn = ar ? Ir : Je - D[Lt] - F[Lt] - Nr + Y.altAxis, rn = ar ? Je + D[Lt] + F[Lt] - Nr - Y.altAxis : kt, _t = g && ar ? a5(tn, Je, rn) : qn(g ? tn : Ir, Je, g ? rn : kt);
      M[R] = _t, _[R] = _t - Je;
    }
    e.modifiersData[n] = _;
  }
}
const H5 = { name: "preventOverflow", enabled: true, phase: "main", fn: B5, requiresIfExists: ["offset"] };
function P5(t9) {
  return { scrollLeft: t9.scrollLeft, scrollTop: t9.scrollTop };
}
function q5(t9) {
  return t9 === lt(t9) || !vt(t9) ? oo(t9) : P5(t9);
}
function F5(t9) {
  var e = t9.getBoundingClientRect(), r = vn(e.width) / t9.offsetWidth || 1, n = vn(e.height) / t9.offsetHeight || 1;
  return r !== 1 || n !== 1;
}
function $5(t9, e, r) {
  r === void 0 && (r = false);
  var n = vt(e), i = vt(e) && F5(e), s = Cr(e), a = bn(t9, i, r), o = { scrollLeft: 0, scrollTop: 0 }, l = { x: 0, y: 0 };
  return (n || !n && !r) && ((Ht(e) !== "body" || uo(s)) && (o = q5(e)), vt(e) ? (l = bn(e, true), l.x += e.clientLeft, l.y += e.clientTop) : s && (l.x = lo(s))), { x: a.left + o.scrollLeft - l.x, y: a.top + o.scrollTop - l.y, width: a.width, height: a.height };
}
function j5(t9) {
  var e = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), n = [];
  t9.forEach(function(s) {
    e.set(s.name, s);
  });
  function i(s) {
    r.add(s.name);
    var a = [].concat(s.requires || [], s.requiresIfExists || []);
    a.forEach(function(o) {
      if (!r.has(o)) {
        var l = e.get(o);
        l && i(l);
      }
    }), n.push(s);
  }
  return t9.forEach(function(s) {
    r.has(s.name) || i(s);
  }), n;
}
function W5(t9) {
  var e = j5(t9);
  return t5.reduce(function(r, n) {
    return r.concat(e.filter(function(i) {
      return i.phase === n;
    }));
  }, []);
}
function U5(t9) {
  var e;
  return function() {
    return e || (e = new Promise(function(r) {
      Promise.resolve().then(function() {
        e = void 0, r(t9());
      });
    })), e;
  };
}
function _5(t9) {
  var e = t9.reduce(function(r, n) {
    var i = r[n.name];
    return r[n.name] = i ? Object.assign({}, i, n, { options: Object.assign({}, i.options, n.options), data: Object.assign({}, i.data, n.data) }) : n, r;
  }, {});
  return Object.keys(e).map(function(r) {
    return e[r];
  });
}
var Rl = { placement: "bottom", modifiers: [], strategy: "absolute" };
function Ol() {
  for (var t9 = arguments.length, e = new Array(t9), r = 0; r < t9; r++) e[r] = arguments[r];
  return !e.some(function(n) {
    return !(n && typeof n.getBoundingClientRect == "function");
  });
}
function V5(t9) {
  t9 === void 0 && (t9 = {});
  var e = t9, r = e.defaultModifiers, n = r === void 0 ? [] : r, i = e.defaultOptions, s = i === void 0 ? Rl : i;
  return function(o, l, u) {
    u === void 0 && (u = s);
    var c = { placement: "bottom", orderedModifiers: [], options: Object.assign({}, Rl, s), modifiersData: {}, elements: { reference: o, popper: l }, attributes: {}, styles: {} }, h = [], p = false, g = { state: c, setOptions: function(T) {
      var L = typeof T == "function" ? T(c.options) : T;
      S(), c.options = Object.assign({}, s, c.options, L), c.scrollParents = { reference: Jr(o) ? Fn(o) : o.contextElement ? Fn(o.contextElement) : [], popper: Fn(l) };
      var C = W5(_5([].concat(n, c.options.modifiers)));
      return c.orderedModifiers = C.filter(function(b) {
        return b.enabled;
      }), y(), g.update();
    }, forceUpdate: function() {
      if (!p) {
        var T = c.elements, L = T.reference, C = T.popper;
        if (Ol(L, C)) {
          c.rects = { reference: $5(L, ni(C), c.options.strategy === "fixed"), popper: so(C) }, c.reset = false, c.placement = c.options.placement, c.orderedModifiers.forEach(function(Y) {
            return c.modifiersData[Y.name] = Object.assign({}, Y.data);
          });
          for (var b = 0; b < c.orderedModifiers.length; b++) {
            if (c.reset === true) {
              c.reset = false, b = -1;
              continue;
            }
            var R = c.orderedModifiers[b], M = R.fn, D = R.options, F = D === void 0 ? {} : D, j = R.name;
            typeof M == "function" && (c = M({ state: c, options: F, name: j, instance: g }) || c);
          }
        }
      }
    }, update: U5(function() {
      return new Promise(function(A) {
        g.forceUpdate(), A(c);
      });
    }), destroy: function() {
      S(), p = true;
    } };
    if (!Ol(o, l)) return g;
    g.setOptions(u).then(function(A) {
      !p && u.onFirstUpdate && u.onFirstUpdate(A);
    });
    function y() {
      c.orderedModifiers.forEach(function(A) {
        var T = A.name, L = A.options, C = L === void 0 ? {} : L, b = A.effect;
        if (typeof b == "function") {
          var R = b({ state: c, name: T, instance: g, options: C }), M = function() {
          };
          h.push(R || M);
        }
      });
    }
    function S() {
      h.forEach(function(A) {
        return A();
      }), h = [];
    }
    return g;
  };
}
var G5 = [g5, I5, p5, Sd, O5, C5, H5, c5, L5], K5 = V5({ defaultModifiers: G5 }), Y5 = "tippy-box", zd = "tippy-content", X5 = "tippy-backdrop", Rd = "tippy-arrow", Od = "tippy-svg-arrow", Fr = { passive: true, capture: true }, Dd = function() {
  return document.body;
};
function sa(t9, e, r) {
  if (Array.isArray(t9)) {
    var n = t9[e];
    return n ?? (Array.isArray(r) ? r[e] : r);
  }
  return t9;
}
function co(t9, e) {
  var r = {}.toString.call(t9);
  return r.indexOf("[object") === 0 && r.indexOf(e + "]") > -1;
}
function Id(t9, e) {
  return typeof t9 == "function" ? t9.apply(void 0, e) : t9;
}
function Dl(t9, e) {
  if (e === 0) return t9;
  var r;
  return function(n) {
    clearTimeout(r), r = setTimeout(function() {
      t9(n);
    }, e);
  };
}
function J5(t9) {
  return t9.split(/\s+/).filter(Boolean);
}
function un(t9) {
  return [].concat(t9);
}
function Il(t9, e) {
  t9.indexOf(e) === -1 && t9.push(e);
}
function Z5(t9) {
  return t9.filter(function(e, r) {
    return t9.indexOf(e) === r;
  });
}
function Q5(t9) {
  return t9.split("-")[0];
}
function ms(t9) {
  return [].slice.call(t9);
}
function Nl(t9) {
  return Object.keys(t9).reduce(function(e, r) {
    return t9[r] !== void 0 && (e[r] = t9[r]), e;
  }, {});
}
function $n() {
  return document.createElement("div");
}
function zs(t9) {
  return ["Element", "Fragment"].some(function(e) {
    return co(t9, e);
  });
}
function e3(t9) {
  return co(t9, "NodeList");
}
function t3(t9) {
  return co(t9, "MouseEvent");
}
function r3(t9) {
  return !!(t9 && t9._tippy && t9._tippy.reference === t9);
}
function n3(t9) {
  return zs(t9) ? [t9] : e3(t9) ? ms(t9) : Array.isArray(t9) ? t9 : ms(document.querySelectorAll(t9));
}
function aa(t9, e) {
  t9.forEach(function(r) {
    r && (r.style.transitionDuration = e + "ms");
  });
}
function Bl(t9, e) {
  t9.forEach(function(r) {
    r && r.setAttribute("data-state", e);
  });
}
function i3(t9) {
  var e, r = un(t9), n = r[0];
  return n != null && (e = n.ownerDocument) != null && e.body ? n.ownerDocument : document;
}
function s3(t9, e) {
  var r = e.clientX, n = e.clientY;
  return t9.every(function(i) {
    var s = i.popperRect, a = i.popperState, o = i.props, l = o.interactiveBorder, u = Q5(a.placement), c = a.modifiersData.offset;
    if (!c) return true;
    var h = u === "bottom" ? c.top.y : 0, p = u === "top" ? c.bottom.y : 0, g = u === "right" ? c.left.x : 0, y = u === "left" ? c.right.x : 0, S = s.top - n + h > l, A = n - s.bottom - p > l, T = s.left - r + g > l, L = r - s.right - y > l;
    return S || A || T || L;
  });
}
function oa(t9, e, r) {
  var n = e + "EventListener";
  ["transitionend", "webkitTransitionEnd"].forEach(function(i) {
    t9[n](i, r);
  });
}
function Hl(t9, e) {
  for (var r = e; r; ) {
    var n;
    if (t9.contains(r)) return true;
    r = r.getRootNode == null || (n = r.getRootNode()) == null ? void 0 : n.host;
  }
  return false;
}
var Dt = { isTouch: false }, Pl = 0;
function a3() {
  Dt.isTouch || (Dt.isTouch = true, window.performance && document.addEventListener("mousemove", Nd));
}
function Nd() {
  var t9 = performance.now();
  t9 - Pl < 20 && (Dt.isTouch = false, document.removeEventListener("mousemove", Nd)), Pl = t9;
}
function o3() {
  var t9 = document.activeElement;
  if (r3(t9)) {
    var e = t9._tippy;
    t9.blur && !e.state.isVisible && t9.blur();
  }
}
function l3() {
  document.addEventListener("touchstart", a3, Fr), window.addEventListener("blur", o3);
}
var u3 = typeof window < "u" && typeof document < "u", c3 = u3 ? !!window.msCrypto : false, d3 = { animateFill: false, followCursor: false, inlinePositioning: false, sticky: false }, h3 = { allowHTML: false, animation: "fade", arrow: true, content: "", inertia: false, maxWidth: 350, role: "tooltip", theme: "", zIndex: 9999 }, Mt = Object.assign({ appendTo: Dd, aria: { content: "auto", expanded: "auto" }, delay: 0, duration: [300, 250], getReferenceClientRect: null, hideOnClick: true, ignoreAttributes: false, interactive: false, interactiveBorder: 2, interactiveDebounce: 0, moveTransition: "", offset: [0, 10], onAfterUpdate: function() {
}, onBeforeUpdate: function() {
}, onCreate: function() {
}, onDestroy: function() {
}, onHidden: function() {
}, onHide: function() {
}, onMount: function() {
}, onShow: function() {
}, onShown: function() {
}, onTrigger: function() {
}, onUntrigger: function() {
}, onClickOutside: function() {
}, placement: "top", plugins: [], popperOptions: {}, render: null, showOnCreate: false, touch: true, trigger: "mouseenter focus", triggerTarget: null }, d3, h3), f3 = Object.keys(Mt), p3 = function(e) {
  var r = Object.keys(e);
  r.forEach(function(n) {
    Mt[n] = e[n];
  });
};
function Bd(t9) {
  var e = t9.plugins || [], r = e.reduce(function(n, i) {
    var s = i.name, a = i.defaultValue;
    if (s) {
      var o;
      n[s] = t9[s] !== void 0 ? t9[s] : (o = Mt[s]) != null ? o : a;
    }
    return n;
  }, {});
  return Object.assign({}, t9, r);
}
function m3(t9, e) {
  var r = e ? Object.keys(Bd(Object.assign({}, Mt, { plugins: e }))) : f3, n = r.reduce(function(i, s) {
    var a = (t9.getAttribute("data-tippy-" + s) || "").trim();
    if (!a) return i;
    if (s === "content") i[s] = a;
    else try {
      i[s] = JSON.parse(a);
    } catch {
      i[s] = a;
    }
    return i;
  }, {});
  return n;
}
function ql(t9, e) {
  var r = Object.assign({}, e, { content: Id(e.content, [t9]) }, e.ignoreAttributes ? {} : m3(t9, e.plugins));
  return r.aria = Object.assign({}, Mt.aria, r.aria), r.aria = { expanded: r.aria.expanded === "auto" ? e.interactive : r.aria.expanded, content: r.aria.content === "auto" ? e.interactive ? null : "describedby" : r.aria.content }, r;
}
var g3 = function() {
  return "innerHTML";
};
function o0(t9, e) {
  t9[g3()] = e;
}
function Fl(t9) {
  var e = $n();
  return t9 === true ? e.className = Rd : (e.className = Od, zs(t9) ? e.appendChild(t9) : o0(e, t9)), e;
}
function $l(t9, e) {
  zs(e.content) ? (o0(t9, ""), t9.appendChild(e.content)) : typeof e.content != "function" && (e.allowHTML ? o0(t9, e.content) : t9.textContent = e.content);
}
function l0(t9) {
  var e = t9.firstElementChild, r = ms(e.children);
  return { box: e, content: r.find(function(n) {
    return n.classList.contains(zd);
  }), arrow: r.find(function(n) {
    return n.classList.contains(Rd) || n.classList.contains(Od);
  }), backdrop: r.find(function(n) {
    return n.classList.contains(X5);
  }) };
}
function Hd(t9) {
  var e = $n(), r = $n();
  r.className = Y5, r.setAttribute("data-state", "hidden"), r.setAttribute("tabindex", "-1");
  var n = $n();
  n.className = zd, n.setAttribute("data-state", "hidden"), $l(n, t9.props), e.appendChild(r), r.appendChild(n), i(t9.props, t9.props);
  function i(s, a) {
    var o = l0(e), l = o.box, u = o.content, c = o.arrow;
    a.theme ? l.setAttribute("data-theme", a.theme) : l.removeAttribute("data-theme"), typeof a.animation == "string" ? l.setAttribute("data-animation", a.animation) : l.removeAttribute("data-animation"), a.inertia ? l.setAttribute("data-inertia", "") : l.removeAttribute("data-inertia"), l.style.maxWidth = typeof a.maxWidth == "number" ? a.maxWidth + "px" : a.maxWidth, a.role ? l.setAttribute("role", a.role) : l.removeAttribute("role"), (s.content !== a.content || s.allowHTML !== a.allowHTML) && $l(u, t9.props), a.arrow ? c ? s.arrow !== a.arrow && (l.removeChild(c), l.appendChild(Fl(a.arrow))) : l.appendChild(Fl(a.arrow)) : c && l.removeChild(c);
  }
  return { popper: e, onUpdate: i };
}
Hd.$$tippy = true;
var v3 = 1, yi = [], la = [];
function b3(t9, e) {
  var r = ql(t9, Object.assign({}, Mt, Bd(Nl(e)))), n, i, s, a = false, o = false, l = false, u = false, c, h, p, g = [], y = Dl(Ut, r.interactiveDebounce), S, A = v3++, T = null, L = Z5(r.plugins), C = { isEnabled: true, isVisible: false, isDestroyed: false, isMounted: false, isShown: false }, b = { id: A, reference: t9, popper: $n(), popperInstance: T, props: r, state: C, plugins: L, clearDelayTimeouts: tn, setProps: rn, setContent: _t, show: nn, hide: G1, hideWithInteractivity: K1, enable: ar, disable: Nr, unmount: Y1, destroy: X1 };
  if (!r.render) return b;
  var R = r.render(b), M = R.popper, D = R.onUpdate;
  M.setAttribute("data-tippy-root", ""), M.id = "tippy-" + b.id, b.popper = M, t9._tippy = b, M._tippy = b;
  var F = L.map(function(E) {
    return E.fn(b);
  }), j = t9.hasAttribute("aria-expanded");
  return Wt(), Ee(), ge(), de("onCreate", [b]), r.showOnCreate && Ir(), M.addEventListener("mouseenter", function() {
    b.props.interactive && b.state.isVisible && b.clearDelayTimeouts();
  }), M.addEventListener("mouseleave", function() {
    b.props.interactive && b.props.trigger.indexOf("mouseenter") >= 0 && se().addEventListener("mousemove", y);
  }), b;
  function Y() {
    var E = b.props.touch;
    return Array.isArray(E) ? E : [E, 0];
  }
  function J() {
    return Y()[0] === "hold";
  }
  function _() {
    var E;
    return !!((E = b.props.render) != null && E.$$tippy);
  }
  function Z() {
    return S || t9;
  }
  function se() {
    var E = Z().parentNode;
    return E ? i3(E) : document;
  }
  function ee() {
    return l0(M);
  }
  function te(E) {
    return b.state.isMounted && !b.state.isVisible || Dt.isTouch || c && c.type === "focus" ? 0 : sa(b.props.delay, E ? 0 : 1, Mt.delay);
  }
  function ge(E) {
    E === void 0 && (E = false), M.style.pointerEvents = b.props.interactive && !E ? "" : "none", M.style.zIndex = "" + b.props.zIndex;
  }
  function de(E, $, V) {
    if (V === void 0 && (V = true), F.forEach(function(Q) {
      Q[E] && Q[E].apply(Q, $);
    }), V) {
      var ae;
      (ae = b.props)[E].apply(ae, $);
    }
  }
  function Ke() {
    var E = b.props.aria;
    if (E.content) {
      var $ = "aria-" + E.content, V = M.id, ae = un(b.props.triggerTarget || t9);
      ae.forEach(function(Q) {
        var je = Q.getAttribute($);
        if (b.state.isVisible) Q.setAttribute($, je ? je + " " + V : V);
        else {
          var ft = je && je.replace(V, "").trim();
          ft ? Q.setAttribute($, ft) : Q.removeAttribute($);
        }
      });
    }
  }
  function Ee() {
    if (!(j || !b.props.aria.expanded)) {
      var E = un(b.props.triggerTarget || t9);
      E.forEach(function($) {
        b.props.interactive ? $.setAttribute("aria-expanded", b.state.isVisible && $ === Z() ? "true" : "false") : $.removeAttribute("aria-expanded");
      });
    }
  }
  function Pe() {
    se().removeEventListener("mousemove", y), yi = yi.filter(function(E) {
      return E !== y;
    });
  }
  function qe(E) {
    if (!(Dt.isTouch && (l || E.type === "mousedown"))) {
      var $ = E.composedPath && E.composedPath()[0] || E.target;
      if (!(b.props.interactive && Hl(M, $))) {
        if (un(b.props.triggerTarget || t9).some(function(V) {
          return Hl(V, $);
        })) {
          if (Dt.isTouch || b.state.isVisible && b.props.trigger.indexOf("click") >= 0) return;
        } else de("onClickOutside", [b, E]);
        b.props.hideOnClick === true && (b.clearDelayTimeouts(), b.hide(), o = true, setTimeout(function() {
          o = false;
        }), b.state.isMounted || xt());
      }
    }
  }
  function Le() {
    l = true;
  }
  function Ye() {
    l = false;
  }
  function Xe() {
    var E = se();
    E.addEventListener("mousedown", qe, true), E.addEventListener("touchend", qe, Fr), E.addEventListener("touchstart", Ye, Fr), E.addEventListener("touchmove", Le, Fr);
  }
  function xt() {
    var E = se();
    E.removeEventListener("mousedown", qe, true), E.removeEventListener("touchend", qe, Fr), E.removeEventListener("touchstart", Ye, Fr), E.removeEventListener("touchmove", Le, Fr);
  }
  function rt(E, $) {
    nt(E, function() {
      !b.state.isVisible && M.parentNode && M.parentNode.contains(M) && $();
    });
  }
  function ht(E, $) {
    nt(E, $);
  }
  function nt(E, $) {
    var V = ee().box;
    function ae(Q) {
      Q.target === V && (oa(V, "remove", ae), $());
    }
    if (E === 0) return $();
    oa(V, "remove", h), oa(V, "add", ae), h = ae;
  }
  function St(E, $, V) {
    V === void 0 && (V = false);
    var ae = un(b.props.triggerTarget || t9);
    ae.forEach(function(Q) {
      Q.addEventListener(E, $, V), g.push({ node: Q, eventType: E, handler: $, options: V });
    });
  }
  function Wt() {
    J() && (St("touchstart", Et, { passive: true }), St("touchend", en, { passive: true })), J5(b.props.trigger).forEach(function(E) {
      if (E !== "manual") switch (St(E, Et), E) {
        case "mouseenter":
          St("mouseleave", en);
          break;
        case "focus":
          St(c3 ? "focusout" : "blur", zr);
          break;
        case "focusin":
          St("focusout", zr);
          break;
      }
    });
  }
  function Lr() {
    g.forEach(function(E) {
      var $ = E.node, V = E.eventType, ae = E.handler, Q = E.options;
      $.removeEventListener(V, ae, Q);
    }), g = [];
  }
  function Et(E) {
    var $, V = false;
    if (!(!b.state.isEnabled || Rr(E) || o)) {
      var ae = (($ = c) == null ? void 0 : $.type) === "focus";
      c = E, S = E.currentTarget, Ee(), !b.state.isVisible && t3(E) && yi.forEach(function(Q) {
        return Q(E);
      }), E.type === "click" && (b.props.trigger.indexOf("mouseenter") < 0 || a) && b.props.hideOnClick !== false && b.state.isVisible ? V = true : Ir(E), E.type === "click" && (a = !V), V && !ae && kt(E);
    }
  }
  function Ut(E) {
    var $ = E.target, V = Z().contains($) || M.contains($);
    if (!(E.type === "mousemove" && V)) {
      var ae = Lt().concat(M).map(function(Q) {
        var je, ft = Q._tippy, sn = (je = ft.popperInstance) == null ? void 0 : je.state;
        return sn ? { popperRect: Q.getBoundingClientRect(), popperState: sn, props: r } : null;
      }).filter(Boolean);
      s3(ae, E) && (Pe(), kt(E));
    }
  }
  function en(E) {
    var $ = Rr(E) || b.props.trigger.indexOf("click") >= 0 && a;
    if (!$) {
      if (b.props.interactive) {
        b.hideWithInteractivity(E);
        return;
      }
      kt(E);
    }
  }
  function zr(E) {
    b.props.trigger.indexOf("focusin") < 0 && E.target !== Z() || b.props.interactive && E.relatedTarget && M.contains(E.relatedTarget) || kt(E);
  }
  function Rr(E) {
    return Dt.isTouch ? J() !== E.type.indexOf("touch") >= 0 : false;
  }
  function Or() {
    Dr();
    var E = b.props, $ = E.popperOptions, V = E.placement, ae = E.offset, Q = E.getReferenceClientRect, je = E.moveTransition, ft = _() ? l0(M).arrow : null, sn = Q ? { getBoundingClientRect: Q, contextElement: Q.contextElement || Z() } : t9, Ro = { name: "$$tippy", enabled: true, phase: "beforeWrite", requires: ["computeStyles"], fn: function(oi) {
      var an = oi.state;
      if (_()) {
        var J1 = ee(), _s = J1.box;
        ["placement", "reference-hidden", "escaped"].forEach(function(li) {
          li === "placement" ? _s.setAttribute("data-placement", an.placement) : an.attributes.popper["data-popper-" + li] ? _s.setAttribute("data-" + li, "") : _s.removeAttribute("data-" + li);
        }), an.attributes.popper = {};
      }
    } }, Br = [{ name: "offset", options: { offset: ae } }, { name: "preventOverflow", options: { padding: { top: 2, bottom: 2, left: 5, right: 5 } } }, { name: "flip", options: { padding: 5 } }, { name: "computeStyles", options: { adaptive: !je } }, Ro];
    _() && ft && Br.push({ name: "arrow", options: { element: ft, padding: 3 } }), Br.push.apply(Br, $?.modifiers || []), b.popperInstance = K5(sn, M, Object.assign({}, $, { placement: V, onFirstUpdate: p, modifiers: Br }));
  }
  function Dr() {
    b.popperInstance && (b.popperInstance.destroy(), b.popperInstance = null);
  }
  function Je() {
    var E = b.props.appendTo, $, V = Z();
    b.props.interactive && E === Dd || E === "parent" ? $ = V.parentNode : $ = Id(E, [V]), $.contains(M) || $.appendChild(M), b.state.isMounted = true, Or();
  }
  function Lt() {
    return ms(M.querySelectorAll("[data-tippy-root]"));
  }
  function Ir(E) {
    b.clearDelayTimeouts(), E && de("onTrigger", [b, E]), Xe();
    var $ = te(true), V = Y(), ae = V[0], Q = V[1];
    Dt.isTouch && ae === "hold" && Q && ($ = Q), $ ? n = setTimeout(function() {
      b.show();
    }, $) : b.show();
  }
  function kt(E) {
    if (b.clearDelayTimeouts(), de("onUntrigger", [b, E]), !b.state.isVisible) {
      xt();
      return;
    }
    if (!(b.props.trigger.indexOf("mouseenter") >= 0 && b.props.trigger.indexOf("click") >= 0 && ["mouseleave", "mousemove"].indexOf(E.type) >= 0 && a)) {
      var $ = te(false);
      $ ? i = setTimeout(function() {
        b.state.isVisible && b.hide();
      }, $) : s = requestAnimationFrame(function() {
        b.hide();
      });
    }
  }
  function ar() {
    b.state.isEnabled = true;
  }
  function Nr() {
    b.hide(), b.state.isEnabled = false;
  }
  function tn() {
    clearTimeout(n), clearTimeout(i), cancelAnimationFrame(s);
  }
  function rn(E) {
    if (!b.state.isDestroyed) {
      de("onBeforeUpdate", [b, E]), Lr();
      var $ = b.props, V = ql(t9, Object.assign({}, $, Nl(E), { ignoreAttributes: true }));
      b.props = V, Wt(), $.interactiveDebounce !== V.interactiveDebounce && (Pe(), y = Dl(Ut, V.interactiveDebounce)), $.triggerTarget && !V.triggerTarget ? un($.triggerTarget).forEach(function(ae) {
        ae.removeAttribute("aria-expanded");
      }) : V.triggerTarget && t9.removeAttribute("aria-expanded"), Ee(), ge(), D && D($, V), b.popperInstance && (Or(), Lt().forEach(function(ae) {
        requestAnimationFrame(ae._tippy.popperInstance.forceUpdate);
      })), de("onAfterUpdate", [b, E]);
    }
  }
  function _t(E) {
    b.setProps({ content: E });
  }
  function nn() {
    var E = b.state.isVisible, $ = b.state.isDestroyed, V = !b.state.isEnabled, ae = Dt.isTouch && !b.props.touch, Q = sa(b.props.duration, 0, Mt.duration);
    if (!(E || $ || V || ae) && !Z().hasAttribute("disabled") && (de("onShow", [b], false), b.props.onShow(b) !== false)) {
      if (b.state.isVisible = true, _() && (M.style.visibility = "visible"), ge(), Xe(), b.state.isMounted || (M.style.transition = "none"), _()) {
        var je = ee(), ft = je.box, sn = je.content;
        aa([ft, sn], 0);
      }
      p = function() {
        var Br;
        if (!(!b.state.isVisible || u)) {
          if (u = true, M.offsetHeight, M.style.transition = b.props.moveTransition, _() && b.props.animation) {
            var Us = ee(), oi = Us.box, an = Us.content;
            aa([oi, an], Q), Bl([oi, an], "visible");
          }
          Ke(), Ee(), Il(la, b), (Br = b.popperInstance) == null || Br.forceUpdate(), de("onMount", [b]), b.props.animation && _() && ht(Q, function() {
            b.state.isShown = true, de("onShown", [b]);
          });
        }
      }, Je();
    }
  }
  function G1() {
    var E = !b.state.isVisible, $ = b.state.isDestroyed, V = !b.state.isEnabled, ae = sa(b.props.duration, 1, Mt.duration);
    if (!(E || $ || V) && (de("onHide", [b], false), b.props.onHide(b) !== false)) {
      if (b.state.isVisible = false, b.state.isShown = false, u = false, a = false, _() && (M.style.visibility = "hidden"), Pe(), xt(), ge(true), _()) {
        var Q = ee(), je = Q.box, ft = Q.content;
        b.props.animation && (aa([je, ft], ae), Bl([je, ft], "hidden"));
      }
      Ke(), Ee(), b.props.animation ? _() && rt(ae, b.unmount) : b.unmount();
    }
  }
  function K1(E) {
    se().addEventListener("mousemove", y), Il(yi, y), y(E);
  }
  function Y1() {
    b.state.isVisible && b.hide(), b.state.isMounted && (Dr(), Lt().forEach(function(E) {
      E._tippy.unmount();
    }), M.parentNode && M.parentNode.removeChild(M), la = la.filter(function(E) {
      return E !== b;
    }), b.state.isMounted = false, de("onHidden", [b]));
  }
  function X1() {
    b.state.isDestroyed || (b.clearDelayTimeouts(), b.unmount(), Lr(), delete t9._tippy, b.state.isDestroyed = true, de("onDestroy", [b]));
  }
}
function ii(t9, e) {
  e === void 0 && (e = {});
  var r = Mt.plugins.concat(e.plugins || []);
  l3();
  var n = Object.assign({}, e, { plugins: r }), i = n3(t9), s = i.reduce(function(a, o) {
    var l = o && b3(o, n);
    return l && a.push(l), a;
  }, []);
  return zs(t9) ? s[0] : s;
}
ii.defaultProps = Mt;
ii.setDefaultProps = p3;
ii.currentInput = Dt;
Object.assign({}, Sd, { effect: function(e) {
  var r = e.state, n = { popper: { position: r.options.strategy, left: "0", top: "0", margin: "0" }, arrow: { position: "absolute" }, reference: {} };
  Object.assign(r.elements.popper.style, n.popper), r.styles = n, r.elements.arrow && Object.assign(r.elements.arrow.style, n.arrow);
} });
ii.setDefaultProps({ render: Hd });
class y3 {
  constructor({ editor: e, element: r, view: n, tippyOptions: i = {}, updateDelay: s = 250, shouldShow: a }) {
    this.preventHide = false, this.shouldShow = ({ view: o, state: l, from: u, to: c }) => {
      const { doc: h, selection: p } = l, { empty: g } = p, y = !h.textBetween(u, c).length && mh(l.selection), S = this.element.contains(document.activeElement);
      return !(!(o.hasFocus() || S) || g || y || !this.editor.isEditable);
    }, this.mousedownHandler = () => {
      this.preventHide = true;
    }, this.dragstartHandler = () => {
      this.hide();
    }, this.focusHandler = () => {
      setTimeout(() => this.update(this.editor.view));
    }, this.blurHandler = ({ event: o }) => {
      var l;
      if (this.preventHide) {
        this.preventHide = false;
        return;
      }
      o?.relatedTarget && (!((l = this.element.parentNode) === null || l === void 0) && l.contains(o.relatedTarget)) || o?.relatedTarget !== this.editor.view.dom && this.hide();
    }, this.tippyBlurHandler = (o) => {
      this.blurHandler({ event: o });
    }, this.handleDebouncedUpdate = (o, l) => {
      const u = !l?.selection.eq(o.state.selection), c = !l?.doc.eq(o.state.doc);
      !u && !c || (this.updateDebounceTimer && clearTimeout(this.updateDebounceTimer), this.updateDebounceTimer = window.setTimeout(() => {
        this.updateHandler(o, u, c, l);
      }, this.updateDelay));
    }, this.updateHandler = (o, l, u, c) => {
      var h, p, g;
      const { state: y, composing: S } = o, { selection: A } = y;
      if (S || !l && !u) return;
      this.createTooltip();
      const { ranges: L } = A, C = Math.min(...L.map((M) => M.$from.pos)), b = Math.max(...L.map((M) => M.$to.pos));
      if (!((h = this.shouldShow) === null || h === void 0 ? void 0 : h.call(this, { editor: this.editor, element: this.element, view: o, state: y, oldState: c, from: C, to: b }))) {
        this.hide();
        return;
      }
      (p = this.tippy) === null || p === void 0 || p.setProps({ getReferenceClientRect: ((g = this.tippyOptions) === null || g === void 0 ? void 0 : g.getReferenceClientRect) || (() => {
        if (Ku(y.selection)) {
          let M = o.nodeDOM(C);
          if (M) {
            const D = M.dataset.nodeViewWrapper ? M : M.querySelector("[data-node-view-wrapper]");
            if (D && (M = D.firstChild), M) return M.getBoundingClientRect();
          }
        }
        return gh(o, C, b);
      }) }), this.show();
    }, this.editor = e, this.element = r, this.view = n, this.updateDelay = s, a && (this.shouldShow = a), this.element.addEventListener("mousedown", this.mousedownHandler, { capture: true }), this.view.dom.addEventListener("dragstart", this.dragstartHandler), this.editor.on("focus", this.focusHandler), this.editor.on("blur", this.blurHandler), this.tippyOptions = i, this.element.remove(), this.element.style.visibility = "visible";
  }
  createTooltip() {
    const { element: e } = this.editor.options, r = !!e.parentElement;
    this.element.tabIndex = 0, !(this.tippy || !r) && (this.tippy = ii(e, { duration: 0, getReferenceClientRect: null, content: this.element, interactive: true, trigger: "manual", placement: "top", hideOnClick: "toggle", ...this.tippyOptions }), this.tippy.popper.firstChild && this.tippy.popper.firstChild.addEventListener("blur", this.tippyBlurHandler));
  }
  update(e, r) {
    const { state: n } = e, i = n.selection.from !== n.selection.to;
    if (this.updateDelay > 0 && i) {
      this.handleDebouncedUpdate(e, r);
      return;
    }
    const s = !r?.selection.eq(e.state.selection), a = !r?.doc.eq(e.state.doc);
    this.updateHandler(e, s, a, r);
  }
  show() {
    var e;
    (e = this.tippy) === null || e === void 0 || e.show();
  }
  hide() {
    var e;
    (e = this.tippy) === null || e === void 0 || e.hide();
  }
  destroy() {
    var e, r;
    !((e = this.tippy) === null || e === void 0) && e.popper.firstChild && this.tippy.popper.firstChild.removeEventListener("blur", this.tippyBlurHandler), (r = this.tippy) === null || r === void 0 || r.destroy(), this.element.removeEventListener("mousedown", this.mousedownHandler, { capture: true }), this.view.dom.removeEventListener("dragstart", this.dragstartHandler), this.editor.off("focus", this.focusHandler), this.editor.off("blur", this.blurHandler);
  }
}
const Pd = (t9) => new Se({ key: typeof t9.pluginKey == "string" ? new Ae(t9.pluginKey) : t9.pluginKey, view: (e) => new y3({ view: e, ...t9 }) });
He.create({ name: "bubbleMenu", addOptions() {
  return { element: null, tippyOptions: {}, pluginKey: "bubbleMenu", updateDelay: void 0, shouldShow: null };
}, addProseMirrorPlugins() {
  return this.options.element ? [Pd({ pluginKey: this.options.pluginKey, editor: this.editor, element: this.options.element, tippyOptions: this.options.tippyOptions, updateDelay: this.options.updateDelay, shouldShow: this.options.shouldShow })] : [];
} });
function w3(t9) {
  return t9 && t9.__esModule && Object.prototype.hasOwnProperty.call(t9, "default") ? t9.default : t9;
}
var qd = { exports: {} }, ua = {};
/**
* @license React
* use-sync-external-store-shim.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var jl;
function x3() {
  if (jl) return ua;
  jl = 1;
  var t9 = Oe;
  function e(h, p) {
    return h === p && (h !== 0 || 1 / h === 1 / p) || h !== h && p !== p;
  }
  var r = typeof Object.is == "function" ? Object.is : e, n = t9.useState, i = t9.useEffect, s = t9.useLayoutEffect, a = t9.useDebugValue;
  function o(h, p) {
    var g = p(), y = n({ inst: { value: g, getSnapshot: p } }), S = y[0].inst, A = y[1];
    return s(function() {
      S.value = g, S.getSnapshot = p, l(S) && A({ inst: S });
    }, [h, g, p]), i(function() {
      return l(S) && A({ inst: S }), h(function() {
        l(S) && A({ inst: S });
      });
    }, [h]), a(g), g;
  }
  function l(h) {
    var p = h.getSnapshot;
    h = h.value;
    try {
      var g = p();
      return !r(h, g);
    } catch {
      return true;
    }
  }
  function u(h, p) {
    return p();
  }
  var c = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? u : o;
  return ua.useSyncExternalStore = t9.useSyncExternalStore !== void 0 ? t9.useSyncExternalStore : c, ua;
}
qd.exports = x3();
var ho = qd.exports;
const S3 = (...t9) => (e) => {
  t9.forEach((r) => {
    typeof r == "function" ? r(e) : r && (r.current = e);
  });
}, k3 = ({ contentComponent: t9 }) => {
  const e = ho.useSyncExternalStore(t9.subscribe, t9.getSnapshot, t9.getServerSnapshot);
  return Oe.createElement(Oe.Fragment, null, Object.values(e));
};
function A3() {
  const t9 = /* @__PURE__ */ new Set();
  let e = {};
  return { subscribe(r) {
    return t9.add(r), () => {
      t9.delete(r);
    };
  }, getSnapshot() {
    return e;
  }, getServerSnapshot() {
    return e;
  }, setRenderer(r, n) {
    e = { ...e, [r]: Jh.createPortal(n.reactElement, n.element, r) }, t9.forEach((i) => i());
  }, removeRenderer(r) {
    const n = { ...e };
    delete n[r], e = n, t9.forEach((i) => i());
  } };
}
class T3 extends Oe.Component {
  constructor(e) {
    var r;
    super(e), this.editorContentRef = Oe.createRef(), this.initialized = false, this.state = { hasContentComponentInitialized: !!(!((r = e.editor) === null || r === void 0) && r.contentComponent) };
  }
  componentDidMount() {
    this.init();
  }
  componentDidUpdate() {
    this.init();
  }
  init() {
    const e = this.props.editor;
    if (e && !e.isDestroyed && e.options.element) {
      if (e.contentComponent) return;
      const r = this.editorContentRef.current;
      r.append(...e.options.element.childNodes), e.setOptions({ element: r }), e.contentComponent = A3(), this.state.hasContentComponentInitialized || (this.unsubscribeToContentComponent = e.contentComponent.subscribe(() => {
        this.setState((n) => n.hasContentComponentInitialized ? n : { hasContentComponentInitialized: true }), this.unsubscribeToContentComponent && this.unsubscribeToContentComponent();
      })), e.createNodeViews(), this.initialized = true;
    }
  }
  componentWillUnmount() {
    const e = this.props.editor;
    if (!e || (this.initialized = false, e.isDestroyed || e.view.setProps({ nodeViews: {} }), this.unsubscribeToContentComponent && this.unsubscribeToContentComponent(), e.contentComponent = null, !e.options.element.firstChild)) return;
    const r = document.createElement("div");
    r.append(...e.options.element.childNodes), e.setOptions({ element: r });
  }
  render() {
    const { editor: e, innerRef: r, ...n } = this.props;
    return Oe.createElement(Oe.Fragment, null, Oe.createElement("div", { ref: S3(r, this.editorContentRef), ...n }), e?.contentComponent && Oe.createElement(k3, { contentComponent: e.contentComponent }));
  }
}
const M3 = oe.forwardRef((t9, e) => {
  const r = Oe.useMemo(() => Math.floor(Math.random() * 4294967295).toString(), [t9.editor]);
  return Oe.createElement(T3, { key: r, innerRef: e, ...t9 });
}), R8 = Oe.memo(M3);
var C3 = function t(e, r) {
  if (e === r) return true;
  if (e && r && typeof e == "object" && typeof r == "object") {
    if (e.constructor !== r.constructor) return false;
    var n, i, s;
    if (Array.isArray(e)) {
      if (n = e.length, n != r.length) return false;
      for (i = n; i-- !== 0; ) if (!t(e[i], r[i])) return false;
      return true;
    }
    if (e instanceof Map && r instanceof Map) {
      if (e.size !== r.size) return false;
      for (i of e.entries()) if (!r.has(i[0])) return false;
      for (i of e.entries()) if (!t(i[1], r.get(i[0]))) return false;
      return true;
    }
    if (e instanceof Set && r instanceof Set) {
      if (e.size !== r.size) return false;
      for (i of e.entries()) if (!r.has(i[0])) return false;
      return true;
    }
    if (ArrayBuffer.isView(e) && ArrayBuffer.isView(r)) {
      if (n = e.length, n != r.length) return false;
      for (i = n; i-- !== 0; ) if (e[i] !== r[i]) return false;
      return true;
    }
    if (e.constructor === RegExp) return e.source === r.source && e.flags === r.flags;
    if (e.valueOf !== Object.prototype.valueOf) return e.valueOf() === r.valueOf();
    if (e.toString !== Object.prototype.toString) return e.toString() === r.toString();
    if (s = Object.keys(e), n = s.length, n !== Object.keys(r).length) return false;
    for (i = n; i-- !== 0; ) if (!Object.prototype.hasOwnProperty.call(r, s[i])) return false;
    for (i = n; i-- !== 0; ) {
      var a = s[i];
      if (!(a === "_owner" && e.$$typeof) && !t(e[a], r[a])) return false;
    }
    return true;
  }
  return e !== e && r !== r;
}, E3 = w3(C3), Fd = { exports: {} }, ca = {};
/**
* @license React
* use-sync-external-store-shim/with-selector.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var Wl;
function L3() {
  if (Wl) return ca;
  Wl = 1;
  var t9 = Oe, e = ho;
  function r(u, c) {
    return u === c && (u !== 0 || 1 / u === 1 / c) || u !== u && c !== c;
  }
  var n = typeof Object.is == "function" ? Object.is : r, i = e.useSyncExternalStore, s = t9.useRef, a = t9.useEffect, o = t9.useMemo, l = t9.useDebugValue;
  return ca.useSyncExternalStoreWithSelector = function(u, c, h, p, g) {
    var y = s(null);
    if (y.current === null) {
      var S = { hasValue: false, value: null };
      y.current = S;
    } else S = y.current;
    y = o(function() {
      function T(M) {
        if (!L) {
          if (L = true, C = M, M = p(M), g !== void 0 && S.hasValue) {
            var D = S.value;
            if (g(D, M)) return b = D;
          }
          return b = M;
        }
        if (D = b, n(C, M)) return D;
        var F = p(M);
        return g !== void 0 && g(D, F) ? D : (C = M, b = F);
      }
      var L = false, C, b, R = h === void 0 ? null : h;
      return [function() {
        return T(c());
      }, R === null ? void 0 : function() {
        return T(R());
      }];
    }, [c, h, p, g]);
    var A = i(u, y[0], y[1]);
    return a(function() {
      S.hasValue = true, S.value = A;
    }, [A]), l(A), A;
  }, ca;
}
Fd.exports = L3();
var z3 = Fd.exports;
const R3 = typeof window < "u" ? oe.useLayoutEffect : oe.useEffect;
class O3 {
  constructor(e) {
    this.transactionNumber = 0, this.lastTransactionNumber = 0, this.subscribers = /* @__PURE__ */ new Set(), this.editor = e, this.lastSnapshot = { editor: e, transactionNumber: 0 }, this.getSnapshot = this.getSnapshot.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.watch = this.watch.bind(this), this.subscribe = this.subscribe.bind(this);
  }
  getSnapshot() {
    return this.transactionNumber === this.lastTransactionNumber ? this.lastSnapshot : (this.lastTransactionNumber = this.transactionNumber, this.lastSnapshot = { editor: this.editor, transactionNumber: this.transactionNumber }, this.lastSnapshot);
  }
  getServerSnapshot() {
    return { editor: null, transactionNumber: 0 };
  }
  subscribe(e) {
    return this.subscribers.add(e), () => {
      this.subscribers.delete(e);
    };
  }
  watch(e) {
    if (this.editor = e, this.editor) {
      const r = () => {
        this.transactionNumber += 1, this.subscribers.forEach((i) => i());
      }, n = this.editor;
      return n.on("transaction", r), () => {
        n.off("transaction", r);
      };
    }
  }
}
function D3(t9) {
  var e;
  const [r] = oe.useState(() => new O3(t9.editor)), n = z3.useSyncExternalStoreWithSelector(r.subscribe, r.getSnapshot, r.getServerSnapshot, t9.selector, (e = t9.equalityFn) !== null && e !== void 0 ? e : E3);
  return R3(() => r.watch(t9.editor), [t9.editor, r]), oe.useDebugValue(n), n;
}
const I3 = false, u0 = typeof window > "u", N3 = u0 || !!(typeof window < "u" && window.next);
class fo {
  constructor(e) {
    this.editor = null, this.subscriptions = /* @__PURE__ */ new Set(), this.isComponentMounted = false, this.previousDeps = null, this.instanceId = "", this.options = e, this.subscriptions = /* @__PURE__ */ new Set(), this.setEditor(this.getInitialEditor()), this.scheduleDestroy(), this.getEditor = this.getEditor.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.subscribe = this.subscribe.bind(this), this.refreshEditorInstance = this.refreshEditorInstance.bind(this), this.scheduleDestroy = this.scheduleDestroy.bind(this), this.onRender = this.onRender.bind(this), this.createEditor = this.createEditor.bind(this);
  }
  setEditor(e) {
    this.editor = e, this.instanceId = Math.random().toString(36).slice(2, 9), this.subscriptions.forEach((r) => r());
  }
  getInitialEditor() {
    return this.options.current.immediatelyRender === void 0 ? u0 || N3 ? null : this.createEditor() : (this.options.current.immediatelyRender, this.options.current.immediatelyRender ? this.createEditor() : null);
  }
  createEditor() {
    const e = { ...this.options.current, onBeforeCreate: (...n) => {
      var i, s;
      return (s = (i = this.options.current).onBeforeCreate) === null || s === void 0 ? void 0 : s.call(i, ...n);
    }, onBlur: (...n) => {
      var i, s;
      return (s = (i = this.options.current).onBlur) === null || s === void 0 ? void 0 : s.call(i, ...n);
    }, onCreate: (...n) => {
      var i, s;
      return (s = (i = this.options.current).onCreate) === null || s === void 0 ? void 0 : s.call(i, ...n);
    }, onDestroy: (...n) => {
      var i, s;
      return (s = (i = this.options.current).onDestroy) === null || s === void 0 ? void 0 : s.call(i, ...n);
    }, onFocus: (...n) => {
      var i, s;
      return (s = (i = this.options.current).onFocus) === null || s === void 0 ? void 0 : s.call(i, ...n);
    }, onSelectionUpdate: (...n) => {
      var i, s;
      return (s = (i = this.options.current).onSelectionUpdate) === null || s === void 0 ? void 0 : s.call(i, ...n);
    }, onTransaction: (...n) => {
      var i, s;
      return (s = (i = this.options.current).onTransaction) === null || s === void 0 ? void 0 : s.call(i, ...n);
    }, onUpdate: (...n) => {
      var i, s;
      return (s = (i = this.options.current).onUpdate) === null || s === void 0 ? void 0 : s.call(i, ...n);
    }, onContentError: (...n) => {
      var i, s;
      return (s = (i = this.options.current).onContentError) === null || s === void 0 ? void 0 : s.call(i, ...n);
    }, onDrop: (...n) => {
      var i, s;
      return (s = (i = this.options.current).onDrop) === null || s === void 0 ? void 0 : s.call(i, ...n);
    }, onPaste: (...n) => {
      var i, s;
      return (s = (i = this.options.current).onPaste) === null || s === void 0 ? void 0 : s.call(i, ...n);
    } };
    return new vh(e);
  }
  getEditor() {
    return this.editor;
  }
  getServerSnapshot() {
    return null;
  }
  subscribe(e) {
    return this.subscriptions.add(e), () => {
      this.subscriptions.delete(e);
    };
  }
  static compareOptions(e, r) {
    return Object.keys(e).every((n) => ["onCreate", "onBeforeCreate", "onDestroy", "onUpdate", "onTransaction", "onFocus", "onBlur", "onSelectionUpdate", "onContentError", "onDrop", "onPaste"].includes(n) ? true : n === "extensions" && e.extensions && r.extensions ? e.extensions.length !== r.extensions.length ? false : e.extensions.every((i, s) => {
      var a;
      return i === ((a = r.extensions) === null || a === void 0 ? void 0 : a[s]);
    }) : e[n] === r[n]);
  }
  onRender(e) {
    return () => (this.isComponentMounted = true, clearTimeout(this.scheduledDestructionTimeout), this.editor && !this.editor.isDestroyed && e.length === 0 ? fo.compareOptions(this.options.current, this.editor.options) || this.editor.setOptions({ ...this.options.current, editable: this.editor.isEditable }) : this.refreshEditorInstance(e), () => {
      this.isComponentMounted = false, this.scheduleDestroy();
    });
  }
  refreshEditorInstance(e) {
    if (this.editor && !this.editor.isDestroyed) {
      if (this.previousDeps === null) {
        this.previousDeps = e;
        return;
      }
      if (this.previousDeps.length === e.length && this.previousDeps.every((n, i) => n === e[i])) return;
    }
    this.editor && !this.editor.isDestroyed && this.editor.destroy(), this.setEditor(this.createEditor()), this.previousDeps = e;
  }
  scheduleDestroy() {
    const e = this.instanceId, r = this.editor;
    this.scheduledDestructionTimeout = setTimeout(() => {
      if (this.isComponentMounted && this.instanceId === e) {
        r && r.setOptions(this.options.current);
        return;
      }
      r && !r.isDestroyed && (r.destroy(), this.instanceId === e && this.setEditor(null));
    }, 1);
  }
}
function O8(t9 = {}, e = []) {
  const r = oe.useRef(t9);
  r.current = t9;
  const [n] = oe.useState(() => new fo(r)), i = ho.useSyncExternalStore(n.subscribe, n.getEditor, n.getServerSnapshot);
  return oe.useDebugValue(i), oe.useEffect(n.onRender(e)), D3({ editor: i, selector: ({ transactionNumber: s }) => t9.shouldRerenderOnTransaction === false ? null : t9.immediatelyRender && s === 0 ? 0 : s + 1 }), i;
}
const $d = oe.createContext({ editor: null });
$d.Consumer;
const B3 = () => oe.useContext($d), D8 = (t9) => {
  const [e, r] = oe.useState(null), { editor: n } = B3();
  return oe.useEffect(() => {
    var i;
    if (!e || !((i = t9.editor) === null || i === void 0) && i.isDestroyed || n?.isDestroyed) return;
    const { pluginKey: s = "bubbleMenu", editor: a, tippyOptions: o = {}, updateDelay: l, shouldShow: u = null } = t9, c = a || n;
    if (!c) {
      console.warn("BubbleMenu component is not rendered inside of an editor component or does not have editor prop.");
      return;
    }
    const h = Pd({ updateDelay: l, editor: c, element: e, pluginKey: s, shouldShow: u, tippyOptions: o });
    return c.registerPlugin(h), () => {
      c.unregisterPlugin(s);
    };
  }, [t9.editor, n, e]), Oe.createElement("div", { ref: r, className: t9.className, style: { visibility: "hidden" } }, t9.children);
}, jd = oe.createContext({ onDragStart: void 0 }), H3 = () => oe.useContext(jd), P3 = Oe.forwardRef((t9, e) => {
  const { onDragStart: r } = H3(), n = t9.as || "div";
  return Oe.createElement(n, { ...t9, ref: e, "data-node-view-wrapper": "", onDragStart: r, style: { whiteSpace: "normal", ...t9.style } });
});
function Ul(t9) {
  return !!(typeof t9 == "function" && t9.prototype && t9.prototype.isReactComponent);
}
function _l(t9) {
  return !!(typeof t9 == "object" && t9.$$typeof && (t9.$$typeof.toString() === "Symbol(react.forward_ref)" || t9.$$typeof.description === "react.forward_ref"));
}
function q3(t9) {
  return !!(typeof t9 == "object" && t9.$$typeof && (t9.$$typeof.toString() === "Symbol(react.memo)" || t9.$$typeof.description === "react.memo"));
}
function F3(t9) {
  if (Ul(t9) || _l(t9)) return true;
  if (q3(t9)) {
    const e = t9.type;
    if (e) return Ul(e) || _l(e);
  }
  return false;
}
function $3() {
  try {
    if (oe.version) return parseInt(oe.version.split(".")[0], 10) >= 19;
  } catch {
  }
  return false;
}
class j3 {
  constructor(e, { editor: r, props: n = {}, as: i = "div", className: s = "" }) {
    this.ref = null, this.id = Math.floor(Math.random() * 4294967295).toString(), this.component = e, this.editor = r, this.props = n, this.element = document.createElement(i), this.element.classList.add("react-renderer"), s && this.element.classList.add(...s.split(" ")), this.editor.isInitialized ? Zh.flushSync(() => {
      this.render();
    }) : queueMicrotask(() => {
      this.render();
    });
  }
  render() {
    var e;
    const r = this.component, n = this.props, i = this.editor, s = $3(), a = F3(r), o = { ...n };
    o.ref && !(s || a) && delete o.ref, !o.ref && (s || a) && (o.ref = (l) => {
      this.ref = l;
    }), this.reactElement = Oe.createElement(r, { ...o }), (e = i?.contentComponent) === null || e === void 0 || e.setRenderer(this.id, this);
  }
  updateProps(e = {}) {
    this.props = { ...this.props, ...e }, this.render();
  }
  destroy() {
    var e;
    const r = this.editor;
    (e = r?.contentComponent) === null || e === void 0 || e.removeRenderer(this.id);
  }
  updateAttributes(e) {
    Object.keys(e).forEach((r) => {
      this.element.setAttribute(r, e[r]);
    });
  }
}
class W3 extends bh {
  constructor(e, r, n) {
    if (super(e, r, n), !this.node.isLeaf) {
      this.options.contentDOMElementTag ? this.contentDOMElement = document.createElement(this.options.contentDOMElementTag) : this.contentDOMElement = document.createElement(this.node.isInline ? "span" : "div"), this.contentDOMElement.dataset.nodeViewContentReact = "", this.contentDOMElement.dataset.nodeViewWrapper = "", this.contentDOMElement.style.whiteSpace = "inherit";
      const i = this.dom.querySelector("[data-node-view-content]");
      if (!i) return;
      i.appendChild(this.contentDOMElement);
    }
  }
  mount() {
    const e = { editor: this.editor, node: this.node, decorations: this.decorations, innerDecorations: this.innerDecorations, view: this.view, selected: false, extension: this.extension, HTMLAttributes: this.HTMLAttributes, getPos: () => this.getPos(), updateAttributes: (u = {}) => this.updateAttributes(u), deleteNode: () => this.deleteNode(), ref: oe.createRef() };
    if (!this.component.displayName) {
      const u = (c) => c.charAt(0).toUpperCase() + c.substring(1);
      this.component.displayName = u(this.extension.name);
    }
    const i = { onDragStart: this.onDragStart.bind(this), nodeViewContentRef: (u) => {
      u && this.contentDOMElement && u.firstChild !== this.contentDOMElement && (u.hasAttribute("data-node-view-wrapper") && u.removeAttribute("data-node-view-wrapper"), u.appendChild(this.contentDOMElement));
    } }, s = this.component, a = oe.memo((u) => Oe.createElement(jd.Provider, { value: i }, oe.createElement(s, u)));
    a.displayName = "ReactNodeView";
    let o = this.node.isInline ? "span" : "div";
    this.options.as && (o = this.options.as);
    const { className: l = "" } = this.options;
    this.handleSelectionUpdate = this.handleSelectionUpdate.bind(this), this.renderer = new j3(a, { editor: this.editor, props: e, as: o, className: `node-${this.node.type.name} ${l}`.trim() }), this.editor.on("selectionUpdate", this.handleSelectionUpdate), this.updateElementAttributes();
  }
  get dom() {
    var e;
    if (this.renderer.element.firstElementChild && !(!((e = this.renderer.element.firstElementChild) === null || e === void 0) && e.hasAttribute("data-node-view-wrapper"))) throw Error("Please use the NodeViewWrapper component for your node view.");
    return this.renderer.element;
  }
  get contentDOM() {
    return this.node.isLeaf ? null : this.contentDOMElement;
  }
  handleSelectionUpdate() {
    const { from: e, to: r } = this.editor.state.selection, n = this.getPos();
    if (typeof n == "number") if (e <= n && r >= n + this.node.nodeSize) {
      if (this.renderer.props.selected) return;
      this.selectNode();
    } else {
      if (!this.renderer.props.selected) return;
      this.deselectNode();
    }
  }
  update(e, r, n) {
    const i = (s) => {
      this.renderer.updateProps(s), typeof this.options.attrs == "function" && this.updateElementAttributes();
    };
    if (e.type !== this.node.type) return false;
    if (typeof this.options.update == "function") {
      const s = this.node, a = this.decorations, o = this.innerDecorations;
      return this.node = e, this.decorations = r, this.innerDecorations = n, this.options.update({ oldNode: s, oldDecorations: a, newNode: e, newDecorations: r, oldInnerDecorations: o, innerDecorations: n, updateProps: () => i({ node: e, decorations: r, innerDecorations: n }) });
    }
    return e === this.node && this.decorations === r && this.innerDecorations === n || (this.node = e, this.decorations = r, this.innerDecorations = n, i({ node: e, decorations: r, innerDecorations: n })), true;
  }
  selectNode() {
    this.renderer.updateProps({ selected: true }), this.renderer.element.classList.add("ProseMirror-selectednode");
  }
  deselectNode() {
    this.renderer.updateProps({ selected: false }), this.renderer.element.classList.remove("ProseMirror-selectednode");
  }
  destroy() {
    this.renderer.destroy(), this.editor.off("selectionUpdate", this.handleSelectionUpdate), this.contentDOMElement = null;
  }
  updateElementAttributes() {
    if (this.options.attrs) {
      let e = {};
      if (typeof this.options.attrs == "function") {
        const r = this.editor.extensionManager.attributes, n = yh(this.node, r);
        e = this.options.attrs({ node: this.node, HTMLAttributes: n });
      } else e = this.options.attrs;
      this.renderer.updateAttributes(e);
    }
  }
}
function Wd(t9, e) {
  return (r) => r.editor.contentComponent ? new W3(t9, r, e) : {};
}
class N extends Error {
  constructor(e, r) {
    var n = "KaTeX parse error: " + e, i, s, a = r && r.loc;
    if (a && a.start <= a.end) {
      var o = a.lexer.input;
      i = a.start, s = a.end, i === o.length ? n += " at end of input: " : n += " at position " + (i + 1) + ": ";
      var l = o.slice(i, s).replace(/[^]/g, "$&\u0332"), u;
      i > 15 ? u = "\u2026" + o.slice(i - 15, i) : u = o.slice(0, i);
      var c;
      s + 15 < o.length ? c = o.slice(s, s + 15) + "\u2026" : c = o.slice(s), n += u + l + c;
    }
    super(n), this.name = "ParseError", this.position = void 0, this.length = void 0, this.rawMessage = void 0, Object.setPrototypeOf(this, N.prototype), this.position = i, i != null && s != null && (this.length = s - i), this.rawMessage = e;
  }
}
var U3 = /([A-Z])/g, _3 = (t9) => t9.replace(U3, "-$1").toLowerCase(), V3 = { "&": "&amp;", ">": "&gt;", "<": "&lt;", '"': "&quot;", "'": "&#x27;" }, G3 = /[&><"']/g, Fe = (t9) => String(t9).replace(G3, (e) => V3[e]), Ni = (t9) => t9.type === "ordgroup" || t9.type === "color" ? t9.body.length === 1 ? Ni(t9.body[0]) : t9 : t9.type === "font" ? Ni(t9.body) : t9, K3 = /* @__PURE__ */ new Set(["mathord", "textord", "atom"]), nr = (t9) => K3.has(Ni(t9).type), Y3 = (t9) => {
  var e = /^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(t9);
  return e ? e[2] !== ":" || !/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(e[1]) ? null : e[1].toLowerCase() : "_relative";
}, c0 = { displayMode: { type: "boolean", description: "Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.", cli: "-d, --display-mode" }, output: { type: { enum: ["htmlAndMathml", "html", "mathml"] }, description: "Determines the markup language of the output.", cli: "-F, --format <type>" }, leqno: { type: "boolean", description: "Render display math in leqno style (left-justified tags)." }, fleqn: { type: "boolean", description: "Render display math flush left." }, throwOnError: { type: "boolean", default: true, cli: "-t, --no-throw-on-error", cliDescription: "Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error." }, errorColor: { type: "string", default: "#cc0000", cli: "-c, --error-color <color>", cliDescription: "A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.", cliProcessor: (t9) => "#" + t9 }, macros: { type: "object", cli: "-m, --macro <def>", cliDescription: "Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).", cliDefault: [], cliProcessor: (t9, e) => (e.push(t9), e) }, minRuleThickness: { type: "number", description: "Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.", processor: (t9) => Math.max(0, t9), cli: "--min-rule-thickness <size>", cliProcessor: parseFloat }, colorIsTextColor: { type: "boolean", description: "Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.", cli: "-b, --color-is-text-color" }, strict: { type: [{ enum: ["warn", "ignore", "error"] }, "boolean", "function"], description: "Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.", cli: "-S, --strict", cliDefault: false }, trust: { type: ["boolean", "function"], description: "Trust the input, enabling all HTML features such as \\url.", cli: "-T, --trust" }, maxSize: { type: "number", default: 1 / 0, description: "If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large", processor: (t9) => Math.max(0, t9), cli: "-s, --max-size <n>", cliProcessor: parseInt }, maxExpand: { type: "number", default: 1e3, description: "Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.", processor: (t9) => Math.max(0, t9), cli: "-e, --max-expand <n>", cliProcessor: (t9) => t9 === "Infinity" ? 1 / 0 : parseInt(t9) }, globalGroup: { type: "boolean", cli: false } };
function X3(t9) {
  if (typeof t9 != "string") return t9.enum[0];
  switch (t9) {
    case "boolean":
      return false;
    case "string":
      return "";
    case "number":
      return 0;
    case "object":
      return {};
    default:
      throw new Error("Unexpected schema type; settings must declare an explicit default.");
  }
}
function J3(t9) {
  if (t9.default !== void 0) return t9.default;
  var e = Array.isArray(t9.type) ? t9.type[0] : t9.type;
  return X3(e);
}
function Z3(t9, e, r, n) {
  var i = r[e];
  t9[e] = i !== void 0 ? n.processor ? n.processor(i) : i : J3(n);
}
class po {
  constructor(e) {
    e === void 0 && (e = {}), this.displayMode = void 0, this.output = void 0, this.leqno = void 0, this.fleqn = void 0, this.throwOnError = void 0, this.errorColor = void 0, this.macros = void 0, this.minRuleThickness = void 0, this.colorIsTextColor = void 0, this.strict = void 0, this.trust = void 0, this.maxSize = void 0, this.maxExpand = void 0, this.globalGroup = void 0, e = e || {};
    for (var r of Object.keys(c0)) {
      var n = c0[r];
      n && Z3(this, r, e, n);
    }
  }
  reportNonstrict(e, r, n) {
    var i = this.strict;
    if (typeof i == "function" && (i = i(e, r, n)), !(!i || i === "ignore")) {
      if (i === true || i === "error") throw new N("LaTeX-incompatible input and strict mode is set to 'error': " + (r + " [" + e + "]"), n);
      i === "warn" ? typeof console < "u" && console.warn("LaTeX-incompatible input and strict mode is set to 'warn': " + (r + " [" + e + "]")) : typeof console < "u" && console.warn("LaTeX-incompatible input and strict mode is set to " + ("unrecognized '" + i + "': " + r + " [" + e + "]"));
    }
  }
  useStrictBehavior(e, r, n) {
    var i = this.strict;
    if (typeof i == "function") try {
      i = i(e, r, n);
    } catch {
      i = "error";
    }
    return !i || i === "ignore" ? false : i === true || i === "error" ? true : i === "warn" ? (typeof console < "u" && console.warn("LaTeX-incompatible input and strict mode is set to 'warn': " + (r + " [" + e + "]")), false) : (typeof console < "u" && console.warn("LaTeX-incompatible input and strict mode is set to " + ("unrecognized '" + i + "': " + r + " [" + e + "]")), false);
  }
  isTrusted(e) {
    if ("url" in e && e.url && !e.protocol) {
      var r = Y3(e.url);
      if (r == null) return false;
      e.protocol = r;
    }
    var n = typeof this.trust == "function" ? this.trust(e) : this.trust;
    return !!n;
  }
}
class lr {
  constructor(e, r, n) {
    this.id = void 0, this.size = void 0, this.cramped = void 0, this.id = e, this.size = r, this.cramped = n;
  }
  sup() {
    return It[Q3[this.id]];
  }
  sub() {
    return It[e6[this.id]];
  }
  fracNum() {
    return It[t6[this.id]];
  }
  fracDen() {
    return It[r6[this.id]];
  }
  cramp() {
    return It[n6[this.id]];
  }
  text() {
    return It[i6[this.id]];
  }
  isTight() {
    return this.size >= 2;
  }
}
var mo = 0, gs = 1, hn = 2, er = 3, Jn = 4, gt = 5, wn = 6, Ve = 7, It = [new lr(mo, 0, false), new lr(gs, 0, true), new lr(hn, 1, false), new lr(er, 1, true), new lr(Jn, 2, false), new lr(gt, 2, true), new lr(wn, 3, false), new lr(Ve, 3, true)], Q3 = [Jn, gt, Jn, gt, wn, Ve, wn, Ve], e6 = [gt, gt, gt, gt, Ve, Ve, Ve, Ve], t6 = [hn, er, Jn, gt, wn, Ve, wn, Ve], r6 = [er, er, gt, gt, Ve, Ve, Ve, Ve], n6 = [gs, gs, er, er, gt, gt, Ve, Ve], i6 = [mo, gs, hn, er, hn, er, hn, er], G = { DISPLAY: It[mo], TEXT: It[hn], SCRIPT: It[Jn], SCRIPTSCRIPT: It[wn] }, d0 = [{ name: "latin", blocks: [[256, 591], [768, 879]] }, { name: "cyrillic", blocks: [[1024, 1279]] }, { name: "armenian", blocks: [[1328, 1423]] }, { name: "brahmic", blocks: [[2304, 4255]] }, { name: "georgian", blocks: [[4256, 4351]] }, { name: "cjk", blocks: [[12288, 12543], [19968, 40879], [65280, 65376]] }, { name: "hangul", blocks: [[44032, 55215]] }];
function s6(t9) {
  for (var e = 0; e < d0.length; e++) for (var r = d0[e], n = 0; n < r.blocks.length; n++) {
    var i = r.blocks[n];
    if (t9 >= i[0] && t9 <= i[1]) return r.name;
  }
  return null;
}
var Bi = [];
d0.forEach((t9) => t9.blocks.forEach((e) => Bi.push(...e)));
function Ud(t9) {
  for (var e = 0; e < Bi.length; e += 2) if (t9 >= Bi[e] && t9 <= Bi[e + 1]) return true;
  return false;
}
var ze = (t9) => t9 + " " + t9, on = 80, a6 = function(e, r) {
  return "M95," + (622 + e + r) + `
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l` + e / 2.075 + " -" + e + `
c5.3,-9.3,12,-14,20,-14
H400000v` + (40 + e) + `H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M` + (834 + e) + " " + r + "h400000v" + (40 + e) + "h-400000z";
}, o6 = function(e, r) {
  return "M263," + (601 + e + r) + `c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l` + e / 2.084 + " -" + e + `
c4.7,-7.3,11,-11,19,-11
H40000v` + (40 + e) + `H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M` + (1001 + e) + " " + r + "h400000v" + (40 + e) + "h-400000z";
}, l6 = function(e, r) {
  return "M983 " + (10 + e + r) + `
l` + e / 3.13 + " -" + e + `
c4,-6.7,10,-10,18,-10 H400000v` + (40 + e) + `
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M` + (1001 + e) + " " + r + "h400000v" + (40 + e) + "h-400000z";
}, u6 = function(e, r) {
  return "M424," + (2398 + e + r) + `
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l` + e / 4.223 + " -" + e + `c4,-6.7,10,-10,18,-10 H400000
v` + (40 + e) + `H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M` + (1001 + e) + " " + r + `
h400000v` + (40 + e) + "h-400000z";
}, c6 = function(e, r) {
  return "M473," + (2713 + e + r) + `
c339.3,-1799.3,509.3,-2700,510,-2702 l` + e / 5.298 + " -" + e + `
c3.3,-7.3,9.3,-11,18,-11 H400000v` + (40 + e) + `H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM` + (1001 + e) + " " + r + "h400000v" + (40 + e) + "H1017.7z";
}, d6 = function(e) {
  var r = e / 2;
  return "M400000 " + e + " H0 L" + r + " 0 l65 45 L145 " + (e - 80) + " H400000z";
}, h6 = function(e, r, n) {
  var i = n - 54 - r - e;
  return "M702 " + (e + r) + "H400000" + (40 + e) + `
H742v` + i + `l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 ` + r + "H400000v" + (40 + e) + "H742z";
}, f6 = function(e, r, n) {
  r = 1e3 * r;
  var i = "";
  switch (e) {
    case "sqrtMain":
      i = a6(r, on);
      break;
    case "sqrtSize1":
      i = o6(r, on);
      break;
    case "sqrtSize2":
      i = l6(r, on);
      break;
    case "sqrtSize3":
      i = u6(r, on);
      break;
    case "sqrtSize4":
      i = c6(r, on);
      break;
    case "sqrtTall":
      i = h6(r, on, n);
  }
  return i;
}, p6 = function(e, r) {
  switch (e) {
    case "\u239C":
      return ze("M291 0 H417 V" + r + " H291z");
    case "\u2223":
      return ze("M145 0 H188 V" + r + " H145z");
    case "\u2225":
      return ze("M145 0 H188 V" + r + " H145z") + ze("M367 0 H410 V" + r + " H367z");
    case "\u239F":
      return ze("M457 0 H583 V" + r + " H457z");
    case "\u23A2":
      return ze("M319 0 H403 V" + r + " H319z");
    case "\u23A5":
      return ze("M263 0 H347 V" + r + " H263z");
    case "\u23AA":
      return ze("M384 0 H504 V" + r + " H384z");
    case "\u23D0":
      return ze("M312 0 H355 V" + r + " H312z");
    case "\u2016":
      return ze("M257 0 H300 V" + r + " H257z") + ze("M478 0 H521 V" + r + " H478z");
    default:
      return "";
  }
}, Vl = { doubleleftarrow: `M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`, doublerightarrow: `M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`, leftarrow: `M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`, leftbrace: `M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`, leftbraceunder: `M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`, leftgroup: `M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`, leftgroupunder: `M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`, leftharpoon: `M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`, leftharpoonplus: `M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`, leftharpoondown: `M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`, leftharpoondownplus: `M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`, lefthook: `M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`, leftlinesegment: ze("M40 281 V428 H0 V94 H40 V241 H400000 v40z"), leftbracketunder: ze("M0 0 h120 V290 H399995 v120 H0z"), leftbracketover: ze("M0 440 h120 V150 H399995 v-120 H0z"), leftmapsto: ze("M40 281 V448H0V74H40V241H400000v40z"), leftToFrom: `M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`, longequal: ze("M0 50 h400000 v40H0z m0 194h40000v40H0z"), midbrace: `M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`, midbraceunder: `M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`, oiintSize1: `M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`, oiintSize2: `M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`, oiiintSize1: `M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`, oiiintSize2: `M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`, rightarrow: `M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`, rightbrace: `M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`, rightbraceunder: `M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`, rightgroup: `M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`, rightgroupunder: `M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`, rightharpoon: `M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`, rightharpoonplus: `M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`, rightharpoondown: `M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`, rightharpoondownplus: `M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`, righthook: `M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`, rightlinesegment: ze("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"), rightbracketunder: ze("M399995 0 h-120 V290 H0 v120 H400000z"), rightbracketover: ze("M399995 440 h-120 V150 H0 v-120 H399995z"), rightToFrom: `M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`, twoheadleftarrow: `M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`, twoheadrightarrow: `M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`, tilde1: `M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`, tilde2: `M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`, tilde3: `M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`, tilde4: `M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`, vec: `M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`, widehat1: `M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`, widehat2: `M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`, widehat3: `M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`, widehat4: `M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`, widecheck1: `M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`, widecheck2: `M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`, widecheck3: `M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`, widecheck4: `M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`, baraboveleftarrow: `M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`, rightarrowabovebar: `M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`, baraboveshortleftharpoon: `M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`, rightharpoonaboveshortbar: `M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`, shortbaraboveleftharpoon: `M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`, shortrightharpoonabovebar: `M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z` }, m6 = function(e, r) {
  switch (e) {
    case "lbrack":
      return "M403 1759 V84 H666 V0 H319 V1759 v" + r + ` v1759 v84 h347 v-84
H403z M403 1759 V0 H319 V1759 v` + r + " v1759 v84 h84z";
    case "rbrack":
      return "M347 1759 V0 H0 V84 H263 V1759 v" + r + ` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v` + r + " v1759 h84z";
    case "vert":
      return "M145 15 v585 v" + r + ` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v` + -r + ` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v` + r + " v585 h43z";
    case "doublevert":
      return "M145 15 v585 v" + r + ` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v` + -r + ` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v` + r + ` v585 h43z
M367 15 v585 v` + r + ` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v` + -r + ` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v` + r + " v585 h43z";
    case "lfloor":
      return "M319 602 V0 H403 V602 v" + r + ` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v` + r + " v1715 H319z";
    case "rfloor":
      return "M319 602 V0 H403 V602 v" + r + ` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v` + r + " v1715 H319z";
    case "lceil":
      return "M403 1759 V84 H666 V0 H319 V1759 v" + r + ` v602 h84z
M403 1759 V0 H319 V1759 v` + r + " v602 h84z";
    case "rceil":
      return "M347 1759 V0 H0 V84 H263 V1759 v" + r + ` v602 h84z
M347 1759 V0 h-84 V1759 v` + r + " v602 h84z";
    case "lparen":
      return `M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,` + (r + 84) + `c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-` + (r + 92) + `c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;
    case "rparen":
      return `M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,` + (r + 9) + `
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-` + (r + 144) + `c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;
    default:
      throw new Error("Unknown stretchy delimiter.");
  }
};
function g6(t9) {
  return "toText" in t9;
}
class kn {
  constructor(e) {
    this.children = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.children = e, this.classes = [], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = {};
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    for (var e = document.createDocumentFragment(), r = 0; r < this.children.length; r++) e.appendChild(this.children[r].toNode());
    return e;
  }
  toMarkup() {
    for (var e = "", r = 0; r < this.children.length; r++) e += this.children[r].toMarkup();
    return e;
  }
  toText() {
    return this.children.map((e) => {
      if (g6(e)) return e.toText();
      throw new Error("Expected MathDomNode with toText, got " + e.constructor.name);
    }).join("");
  }
}
var h0 = { pt: 1, mm: 7227 / 2540, cm: 7227 / 254, in: 72.27, bp: 803 / 800, pc: 12, dd: 1238 / 1157, cc: 14856 / 1157, nd: 685 / 642, nc: 1370 / 107, sp: 1 / 65536, px: 803 / 800 }, v6 = { ex: true, em: true, mu: true }, _d = function(e) {
  return typeof e != "string" && (e = e.unit), e in h0 || e in v6 || e === "ex";
}, be = function(e, r) {
  var n;
  if (e.unit in h0) n = h0[e.unit] / r.fontMetrics().ptPerEm / r.sizeMultiplier;
  else if (e.unit === "mu") n = r.fontMetrics().cssEmPerMu;
  else {
    var i;
    if (r.style.isTight() ? i = r.havingStyle(r.style.text()) : i = r, e.unit === "ex") n = i.fontMetrics().xHeight;
    else if (e.unit === "em") n = i.fontMetrics().quad;
    else throw new N("Invalid unit: '" + e.unit + "'");
    i !== r && (n *= i.sizeMultiplier / r.sizeMultiplier);
  }
  return Math.min(e.number * n, r.maxSize);
}, H = function(e) {
  return +e.toFixed(4) + "em";
}, kr = function(e) {
  return e.filter((r) => r).join(" ");
}, go = function(e) {
  var r = "";
  for (var n of Object.keys(e)) {
    var i = e[n];
    i !== void 0 && (r += _3(n) + ":" + i + ";");
  }
  return r;
}, Vd = function(e, r, n) {
  if (this.classes = e || [], this.attributes = {}, this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = n || {}, r) {
    r.style.isTight() && this.classes.push("mtight");
    var i = r.getColor();
    i && (this.style.color = i);
  }
}, Gd = function(e) {
  var r = document.createElement(e);
  r.className = kr(this.classes), Object.assign(r.style, this.style);
  for (var n of Object.keys(this.attributes)) r.setAttribute(n, this.attributes[n]);
  for (var i = 0; i < this.children.length; i++) r.appendChild(this.children[i].toNode());
  return r;
}, b6 = /[\s"'>/=\x00-\x1f]/, Kd = function(e) {
  var r = "<" + e;
  this.classes.length && (r += ' class="' + Fe(kr(this.classes)) + '"');
  var n = go(this.style);
  n && (r += ' style="' + Fe(n) + '"');
  for (var i of Object.keys(this.attributes)) {
    if (b6.test(i)) throw new N("Invalid attribute name '" + i + "'");
    r += " " + i + '="' + Fe(this.attributes[i]) + '"';
  }
  r += ">";
  for (var s = 0; s < this.children.length; s++) r += this.children[s].toMarkup();
  return r += "</" + e + ">", r;
};
class An {
  constructor(e, r, n, i) {
    this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.width = void 0, this.maxFontSize = void 0, this.style = void 0, this.italic = void 0, Vd.call(this, e, n, i), this.children = r || [];
  }
  setAttribute(e, r) {
    this.attributes[e] = r;
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    return Gd.call(this, "span");
  }
  toMarkup() {
    return Kd.call(this, "span");
  }
}
class Rs {
  constructor(e, r, n, i) {
    this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, Vd.call(this, r, i), this.children = n || [], this.setAttribute("href", e);
  }
  setAttribute(e, r) {
    this.attributes[e] = r;
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    return Gd.call(this, "a");
  }
  toMarkup() {
    return Kd.call(this, "a");
  }
}
class y6 {
  constructor(e, r, n) {
    this.src = void 0, this.alt = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.alt = r, this.src = e, this.classes = ["mord"], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = n;
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    var e = document.createElement("img");
    return e.src = this.src, e.alt = this.alt, e.className = "mord", Object.assign(e.style, this.style), e;
  }
  toMarkup() {
    var e = '<img src="' + Fe(this.src) + '"' + (' alt="' + Fe(this.alt) + '"'), r = go(this.style);
    return r && (e += ' style="' + Fe(r) + '"'), e += "'/>", e;
  }
}
var w6 = { \u00EE: "\u0131\u0302", \u00EF: "\u0131\u0308", \u00ED: "\u0131\u0301", \u00EC: "\u0131\u0300" };
class ut {
  constructor(e, r, n, i, s, a, o, l) {
    this.text = void 0, this.height = void 0, this.depth = void 0, this.italic = void 0, this.skew = void 0, this.width = void 0, this.maxFontSize = void 0, this.classes = void 0, this.style = void 0, this.text = e, this.height = r || 0, this.depth = n || 0, this.italic = i || 0, this.skew = s || 0, this.width = a || 0, this.classes = o || [], this.style = l || {}, this.maxFontSize = 0;
    var u = s6(this.text.charCodeAt(0));
    u && this.classes.push(u + "_fallback"), /[îïíì]/.test(this.text) && (this.text = w6[this.text]);
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    var e = document.createTextNode(this.text), r = null;
    return this.italic > 0 && (r = document.createElement("span"), r.style.marginRight = H(this.italic)), this.classes.length > 0 && (r = r || document.createElement("span"), r.className = kr(this.classes)), Object.keys(this.style).length > 0 && (r = r || document.createElement("span"), Object.assign(r.style, this.style)), r ? (r.appendChild(e), r) : e;
  }
  toMarkup() {
    var e = false, r = "<span";
    this.classes.length && (e = true, r += ' class="', r += Fe(kr(this.classes)), r += '"');
    var n = "";
    this.italic > 0 && (n += "margin-right:" + H(this.italic) + ";"), n += go(this.style), n && (e = true, r += ' style="' + Fe(n) + '"');
    var i = Fe(this.text);
    return e ? (r += ">", r += i, r += "</span>", r) : i;
  }
}
class rr {
  constructor(e, r) {
    this.children = void 0, this.attributes = void 0, this.children = e || [], this.attributes = r || {};
  }
  toNode() {
    var e = "http://www.w3.org/2000/svg", r = document.createElementNS(e, "svg");
    for (var n of Object.keys(this.attributes)) r.setAttribute(n, this.attributes[n]);
    for (var i = 0; i < this.children.length; i++) r.appendChild(this.children[i].toNode());
    return r;
  }
  toMarkup() {
    var e = '<svg xmlns="http://www.w3.org/2000/svg"';
    for (var r of Object.keys(this.attributes)) e += " " + r + '="' + Fe(this.attributes[r]) + '"';
    e += ">";
    for (var n = 0; n < this.children.length; n++) e += this.children[n].toMarkup();
    return e += "</svg>", e;
  }
}
class Ar {
  constructor(e, r) {
    this.pathName = void 0, this.alternate = void 0, this.pathName = e, this.alternate = r;
  }
  toNode() {
    var e = "http://www.w3.org/2000/svg", r = document.createElementNS(e, "path");
    return this.alternate ? r.setAttribute("d", this.alternate) : r.setAttribute("d", Vl[this.pathName]), r;
  }
  toMarkup() {
    return this.alternate ? '<path d="' + Fe(this.alternate) + '"/>' : '<path d="' + Fe(Vl[this.pathName]) + '"/>';
  }
}
class f0 {
  constructor(e) {
    this.attributes = void 0, this.attributes = e || {};
  }
  toNode() {
    var e = "http://www.w3.org/2000/svg", r = document.createElementNS(e, "line");
    for (var n of Object.keys(this.attributes)) r.setAttribute(n, this.attributes[n]);
    return r;
  }
  toMarkup() {
    var e = "<line";
    for (var r of Object.keys(this.attributes)) e += " " + r + '="' + Fe(this.attributes[r]) + '"';
    return e += "/>", e;
  }
}
function x6(t9) {
  if (t9 instanceof ut) return t9;
  throw new Error("Expected symbolNode but got " + String(t9) + ".");
}
function S6(t9) {
  if (t9 instanceof An) return t9;
  throw new Error("Expected span<HtmlDomNode> but got " + String(t9) + ".");
}
var k6 = (t9) => t9 instanceof An || t9 instanceof Rs || t9 instanceof kn, Nt = { "AMS-Regular": { 32: [0, 0, 0, 0, 0.25], 65: [0, 0.68889, 0, 0, 0.72222], 66: [0, 0.68889, 0, 0, 0.66667], 67: [0, 0.68889, 0, 0, 0.72222], 68: [0, 0.68889, 0, 0, 0.72222], 69: [0, 0.68889, 0, 0, 0.66667], 70: [0, 0.68889, 0, 0, 0.61111], 71: [0, 0.68889, 0, 0, 0.77778], 72: [0, 0.68889, 0, 0, 0.77778], 73: [0, 0.68889, 0, 0, 0.38889], 74: [0.16667, 0.68889, 0, 0, 0.5], 75: [0, 0.68889, 0, 0, 0.77778], 76: [0, 0.68889, 0, 0, 0.66667], 77: [0, 0.68889, 0, 0, 0.94445], 78: [0, 0.68889, 0, 0, 0.72222], 79: [0.16667, 0.68889, 0, 0, 0.77778], 80: [0, 0.68889, 0, 0, 0.61111], 81: [0.16667, 0.68889, 0, 0, 0.77778], 82: [0, 0.68889, 0, 0, 0.72222], 83: [0, 0.68889, 0, 0, 0.55556], 84: [0, 0.68889, 0, 0, 0.66667], 85: [0, 0.68889, 0, 0, 0.72222], 86: [0, 0.68889, 0, 0, 0.72222], 87: [0, 0.68889, 0, 0, 1], 88: [0, 0.68889, 0, 0, 0.72222], 89: [0, 0.68889, 0, 0, 0.72222], 90: [0, 0.68889, 0, 0, 0.66667], 107: [0, 0.68889, 0, 0, 0.55556], 160: [0, 0, 0, 0, 0.25], 165: [0, 0.675, 0.025, 0, 0.75], 174: [0.15559, 0.69224, 0, 0, 0.94666], 240: [0, 0.68889, 0, 0, 0.55556], 295: [0, 0.68889, 0, 0, 0.54028], 710: [0, 0.825, 0, 0, 2.33334], 732: [0, 0.9, 0, 0, 2.33334], 770: [0, 0.825, 0, 0, 2.33334], 771: [0, 0.9, 0, 0, 2.33334], 989: [0.08167, 0.58167, 0, 0, 0.77778], 1008: [0, 0.43056, 0.04028, 0, 0.66667], 8245: [0, 0.54986, 0, 0, 0.275], 8463: [0, 0.68889, 0, 0, 0.54028], 8487: [0, 0.68889, 0, 0, 0.72222], 8498: [0, 0.68889, 0, 0, 0.55556], 8502: [0, 0.68889, 0, 0, 0.66667], 8503: [0, 0.68889, 0, 0, 0.44445], 8504: [0, 0.68889, 0, 0, 0.66667], 8513: [0, 0.68889, 0, 0, 0.63889], 8592: [-0.03598, 0.46402, 0, 0, 0.5], 8594: [-0.03598, 0.46402, 0, 0, 0.5], 8602: [-0.13313, 0.36687, 0, 0, 1], 8603: [-0.13313, 0.36687, 0, 0, 1], 8606: [0.01354, 0.52239, 0, 0, 1], 8608: [0.01354, 0.52239, 0, 0, 1], 8610: [0.01354, 0.52239, 0, 0, 1.11111], 8611: [0.01354, 0.52239, 0, 0, 1.11111], 8619: [0, 0.54986, 0, 0, 1], 8620: [0, 0.54986, 0, 0, 1], 8621: [-0.13313, 0.37788, 0, 0, 1.38889], 8622: [-0.13313, 0.36687, 0, 0, 1], 8624: [0, 0.69224, 0, 0, 0.5], 8625: [0, 0.69224, 0, 0, 0.5], 8630: [0, 0.43056, 0, 0, 1], 8631: [0, 0.43056, 0, 0, 1], 8634: [0.08198, 0.58198, 0, 0, 0.77778], 8635: [0.08198, 0.58198, 0, 0, 0.77778], 8638: [0.19444, 0.69224, 0, 0, 0.41667], 8639: [0.19444, 0.69224, 0, 0, 0.41667], 8642: [0.19444, 0.69224, 0, 0, 0.41667], 8643: [0.19444, 0.69224, 0, 0, 0.41667], 8644: [0.1808, 0.675, 0, 0, 1], 8646: [0.1808, 0.675, 0, 0, 1], 8647: [0.1808, 0.675, 0, 0, 1], 8648: [0.19444, 0.69224, 0, 0, 0.83334], 8649: [0.1808, 0.675, 0, 0, 1], 8650: [0.19444, 0.69224, 0, 0, 0.83334], 8651: [0.01354, 0.52239, 0, 0, 1], 8652: [0.01354, 0.52239, 0, 0, 1], 8653: [-0.13313, 0.36687, 0, 0, 1], 8654: [-0.13313, 0.36687, 0, 0, 1], 8655: [-0.13313, 0.36687, 0, 0, 1], 8666: [0.13667, 0.63667, 0, 0, 1], 8667: [0.13667, 0.63667, 0, 0, 1], 8669: [-0.13313, 0.37788, 0, 0, 1], 8672: [-0.064, 0.437, 0, 0, 1.334], 8674: [-0.064, 0.437, 0, 0, 1.334], 8705: [0, 0.825, 0, 0, 0.5], 8708: [0, 0.68889, 0, 0, 0.55556], 8709: [0.08167, 0.58167, 0, 0, 0.77778], 8717: [0, 0.43056, 0, 0, 0.42917], 8722: [-0.03598, 0.46402, 0, 0, 0.5], 8724: [0.08198, 0.69224, 0, 0, 0.77778], 8726: [0.08167, 0.58167, 0, 0, 0.77778], 8733: [0, 0.69224, 0, 0, 0.77778], 8736: [0, 0.69224, 0, 0, 0.72222], 8737: [0, 0.69224, 0, 0, 0.72222], 8738: [0.03517, 0.52239, 0, 0, 0.72222], 8739: [0.08167, 0.58167, 0, 0, 0.22222], 8740: [0.25142, 0.74111, 0, 0, 0.27778], 8741: [0.08167, 0.58167, 0, 0, 0.38889], 8742: [0.25142, 0.74111, 0, 0, 0.5], 8756: [0, 0.69224, 0, 0, 0.66667], 8757: [0, 0.69224, 0, 0, 0.66667], 8764: [-0.13313, 0.36687, 0, 0, 0.77778], 8765: [-0.13313, 0.37788, 0, 0, 0.77778], 8769: [-0.13313, 0.36687, 0, 0, 0.77778], 8770: [-0.03625, 0.46375, 0, 0, 0.77778], 8774: [0.30274, 0.79383, 0, 0, 0.77778], 8776: [-0.01688, 0.48312, 0, 0, 0.77778], 8778: [0.08167, 0.58167, 0, 0, 0.77778], 8782: [0.06062, 0.54986, 0, 0, 0.77778], 8783: [0.06062, 0.54986, 0, 0, 0.77778], 8785: [0.08198, 0.58198, 0, 0, 0.77778], 8786: [0.08198, 0.58198, 0, 0, 0.77778], 8787: [0.08198, 0.58198, 0, 0, 0.77778], 8790: [0, 0.69224, 0, 0, 0.77778], 8791: [0.22958, 0.72958, 0, 0, 0.77778], 8796: [0.08198, 0.91667, 0, 0, 0.77778], 8806: [0.25583, 0.75583, 0, 0, 0.77778], 8807: [0.25583, 0.75583, 0, 0, 0.77778], 8808: [0.25142, 0.75726, 0, 0, 0.77778], 8809: [0.25142, 0.75726, 0, 0, 0.77778], 8812: [0.25583, 0.75583, 0, 0, 0.5], 8814: [0.20576, 0.70576, 0, 0, 0.77778], 8815: [0.20576, 0.70576, 0, 0, 0.77778], 8816: [0.30274, 0.79383, 0, 0, 0.77778], 8817: [0.30274, 0.79383, 0, 0, 0.77778], 8818: [0.22958, 0.72958, 0, 0, 0.77778], 8819: [0.22958, 0.72958, 0, 0, 0.77778], 8822: [0.1808, 0.675, 0, 0, 0.77778], 8823: [0.1808, 0.675, 0, 0, 0.77778], 8828: [0.13667, 0.63667, 0, 0, 0.77778], 8829: [0.13667, 0.63667, 0, 0, 0.77778], 8830: [0.22958, 0.72958, 0, 0, 0.77778], 8831: [0.22958, 0.72958, 0, 0, 0.77778], 8832: [0.20576, 0.70576, 0, 0, 0.77778], 8833: [0.20576, 0.70576, 0, 0, 0.77778], 8840: [0.30274, 0.79383, 0, 0, 0.77778], 8841: [0.30274, 0.79383, 0, 0, 0.77778], 8842: [0.13597, 0.63597, 0, 0, 0.77778], 8843: [0.13597, 0.63597, 0, 0, 0.77778], 8847: [0.03517, 0.54986, 0, 0, 0.77778], 8848: [0.03517, 0.54986, 0, 0, 0.77778], 8858: [0.08198, 0.58198, 0, 0, 0.77778], 8859: [0.08198, 0.58198, 0, 0, 0.77778], 8861: [0.08198, 0.58198, 0, 0, 0.77778], 8862: [0, 0.675, 0, 0, 0.77778], 8863: [0, 0.675, 0, 0, 0.77778], 8864: [0, 0.675, 0, 0, 0.77778], 8865: [0, 0.675, 0, 0, 0.77778], 8872: [0, 0.69224, 0, 0, 0.61111], 8873: [0, 0.69224, 0, 0, 0.72222], 8874: [0, 0.69224, 0, 0, 0.88889], 8876: [0, 0.68889, 0, 0, 0.61111], 8877: [0, 0.68889, 0, 0, 0.61111], 8878: [0, 0.68889, 0, 0, 0.72222], 8879: [0, 0.68889, 0, 0, 0.72222], 8882: [0.03517, 0.54986, 0, 0, 0.77778], 8883: [0.03517, 0.54986, 0, 0, 0.77778], 8884: [0.13667, 0.63667, 0, 0, 0.77778], 8885: [0.13667, 0.63667, 0, 0, 0.77778], 8888: [0, 0.54986, 0, 0, 1.11111], 8890: [0.19444, 0.43056, 0, 0, 0.55556], 8891: [0.19444, 0.69224, 0, 0, 0.61111], 8892: [0.19444, 0.69224, 0, 0, 0.61111], 8901: [0, 0.54986, 0, 0, 0.27778], 8903: [0.08167, 0.58167, 0, 0, 0.77778], 8905: [0.08167, 0.58167, 0, 0, 0.77778], 8906: [0.08167, 0.58167, 0, 0, 0.77778], 8907: [0, 0.69224, 0, 0, 0.77778], 8908: [0, 0.69224, 0, 0, 0.77778], 8909: [-0.03598, 0.46402, 0, 0, 0.77778], 8910: [0, 0.54986, 0, 0, 0.76042], 8911: [0, 0.54986, 0, 0, 0.76042], 8912: [0.03517, 0.54986, 0, 0, 0.77778], 8913: [0.03517, 0.54986, 0, 0, 0.77778], 8914: [0, 0.54986, 0, 0, 0.66667], 8915: [0, 0.54986, 0, 0, 0.66667], 8916: [0, 0.69224, 0, 0, 0.66667], 8918: [0.0391, 0.5391, 0, 0, 0.77778], 8919: [0.0391, 0.5391, 0, 0, 0.77778], 8920: [0.03517, 0.54986, 0, 0, 1.33334], 8921: [0.03517, 0.54986, 0, 0, 1.33334], 8922: [0.38569, 0.88569, 0, 0, 0.77778], 8923: [0.38569, 0.88569, 0, 0, 0.77778], 8926: [0.13667, 0.63667, 0, 0, 0.77778], 8927: [0.13667, 0.63667, 0, 0, 0.77778], 8928: [0.30274, 0.79383, 0, 0, 0.77778], 8929: [0.30274, 0.79383, 0, 0, 0.77778], 8934: [0.23222, 0.74111, 0, 0, 0.77778], 8935: [0.23222, 0.74111, 0, 0, 0.77778], 8936: [0.23222, 0.74111, 0, 0, 0.77778], 8937: [0.23222, 0.74111, 0, 0, 0.77778], 8938: [0.20576, 0.70576, 0, 0, 0.77778], 8939: [0.20576, 0.70576, 0, 0, 0.77778], 8940: [0.30274, 0.79383, 0, 0, 0.77778], 8941: [0.30274, 0.79383, 0, 0, 0.77778], 8994: [0.19444, 0.69224, 0, 0, 0.77778], 8995: [0.19444, 0.69224, 0, 0, 0.77778], 9416: [0.15559, 0.69224, 0, 0, 0.90222], 9484: [0, 0.69224, 0, 0, 0.5], 9488: [0, 0.69224, 0, 0, 0.5], 9492: [0, 0.37788, 0, 0, 0.5], 9496: [0, 0.37788, 0, 0, 0.5], 9585: [0.19444, 0.68889, 0, 0, 0.88889], 9586: [0.19444, 0.74111, 0, 0, 0.88889], 9632: [0, 0.675, 0, 0, 0.77778], 9633: [0, 0.675, 0, 0, 0.77778], 9650: [0, 0.54986, 0, 0, 0.72222], 9651: [0, 0.54986, 0, 0, 0.72222], 9654: [0.03517, 0.54986, 0, 0, 0.77778], 9660: [0, 0.54986, 0, 0, 0.72222], 9661: [0, 0.54986, 0, 0, 0.72222], 9664: [0.03517, 0.54986, 0, 0, 0.77778], 9674: [0.11111, 0.69224, 0, 0, 0.66667], 9733: [0.19444, 0.69224, 0, 0, 0.94445], 10003: [0, 0.69224, 0, 0, 0.83334], 10016: [0, 0.69224, 0, 0, 0.83334], 10731: [0.11111, 0.69224, 0, 0, 0.66667], 10846: [0.19444, 0.75583, 0, 0, 0.61111], 10877: [0.13667, 0.63667, 0, 0, 0.77778], 10878: [0.13667, 0.63667, 0, 0, 0.77778], 10885: [0.25583, 0.75583, 0, 0, 0.77778], 10886: [0.25583, 0.75583, 0, 0, 0.77778], 10887: [0.13597, 0.63597, 0, 0, 0.77778], 10888: [0.13597, 0.63597, 0, 0, 0.77778], 10889: [0.26167, 0.75726, 0, 0, 0.77778], 10890: [0.26167, 0.75726, 0, 0, 0.77778], 10891: [0.48256, 0.98256, 0, 0, 0.77778], 10892: [0.48256, 0.98256, 0, 0, 0.77778], 10901: [0.13667, 0.63667, 0, 0, 0.77778], 10902: [0.13667, 0.63667, 0, 0, 0.77778], 10933: [0.25142, 0.75726, 0, 0, 0.77778], 10934: [0.25142, 0.75726, 0, 0, 0.77778], 10935: [0.26167, 0.75726, 0, 0, 0.77778], 10936: [0.26167, 0.75726, 0, 0, 0.77778], 10937: [0.26167, 0.75726, 0, 0, 0.77778], 10938: [0.26167, 0.75726, 0, 0, 0.77778], 10949: [0.25583, 0.75583, 0, 0, 0.77778], 10950: [0.25583, 0.75583, 0, 0, 0.77778], 10955: [0.28481, 0.79383, 0, 0, 0.77778], 10956: [0.28481, 0.79383, 0, 0, 0.77778], 57350: [0.08167, 0.58167, 0, 0, 0.22222], 57351: [0.08167, 0.58167, 0, 0, 0.38889], 57352: [0.08167, 0.58167, 0, 0, 0.77778], 57353: [0, 0.43056, 0.04028, 0, 0.66667], 57356: [0.25142, 0.75726, 0, 0, 0.77778], 57357: [0.25142, 0.75726, 0, 0, 0.77778], 57358: [0.41951, 0.91951, 0, 0, 0.77778], 57359: [0.30274, 0.79383, 0, 0, 0.77778], 57360: [0.30274, 0.79383, 0, 0, 0.77778], 57361: [0.41951, 0.91951, 0, 0, 0.77778], 57366: [0.25142, 0.75726, 0, 0, 0.77778], 57367: [0.25142, 0.75726, 0, 0, 0.77778], 57368: [0.25142, 0.75726, 0, 0, 0.77778], 57369: [0.25142, 0.75726, 0, 0, 0.77778], 57370: [0.13597, 0.63597, 0, 0, 0.77778], 57371: [0.13597, 0.63597, 0, 0, 0.77778] }, "Caligraphic-Regular": { 32: [0, 0, 0, 0, 0.25], 65: [0, 0.68333, 0, 0.19445, 0.79847], 66: [0, 0.68333, 0.03041, 0.13889, 0.65681], 67: [0, 0.68333, 0.05834, 0.13889, 0.52653], 68: [0, 0.68333, 0.02778, 0.08334, 0.77139], 69: [0, 0.68333, 0.08944, 0.11111, 0.52778], 70: [0, 0.68333, 0.09931, 0.11111, 0.71875], 71: [0.09722, 0.68333, 0.0593, 0.11111, 0.59487], 72: [0, 0.68333, 965e-5, 0.11111, 0.84452], 73: [0, 0.68333, 0.07382, 0, 0.54452], 74: [0.09722, 0.68333, 0.18472, 0.16667, 0.67778], 75: [0, 0.68333, 0.01445, 0.05556, 0.76195], 76: [0, 0.68333, 0, 0.13889, 0.68972], 77: [0, 0.68333, 0, 0.13889, 1.2009], 78: [0, 0.68333, 0.14736, 0.08334, 0.82049], 79: [0, 0.68333, 0.02778, 0.11111, 0.79611], 80: [0, 0.68333, 0.08222, 0.08334, 0.69556], 81: [0.09722, 0.68333, 0, 0.11111, 0.81667], 82: [0, 0.68333, 0, 0.08334, 0.8475], 83: [0, 0.68333, 0.075, 0.13889, 0.60556], 84: [0, 0.68333, 0.25417, 0, 0.54464], 85: [0, 0.68333, 0.09931, 0.08334, 0.62583], 86: [0, 0.68333, 0.08222, 0, 0.61278], 87: [0, 0.68333, 0.08222, 0.08334, 0.98778], 88: [0, 0.68333, 0.14643, 0.13889, 0.7133], 89: [0.09722, 0.68333, 0.08222, 0.08334, 0.66834], 90: [0, 0.68333, 0.07944, 0.13889, 0.72473], 160: [0, 0, 0, 0, 0.25] }, "Fraktur-Regular": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69141, 0, 0, 0.29574], 34: [0, 0.69141, 0, 0, 0.21471], 38: [0, 0.69141, 0, 0, 0.73786], 39: [0, 0.69141, 0, 0, 0.21201], 40: [0.24982, 0.74947, 0, 0, 0.38865], 41: [0.24982, 0.74947, 0, 0, 0.38865], 42: [0, 0.62119, 0, 0, 0.27764], 43: [0.08319, 0.58283, 0, 0, 0.75623], 44: [0, 0.10803, 0, 0, 0.27764], 45: [0.08319, 0.58283, 0, 0, 0.75623], 46: [0, 0.10803, 0, 0, 0.27764], 47: [0.24982, 0.74947, 0, 0, 0.50181], 48: [0, 0.47534, 0, 0, 0.50181], 49: [0, 0.47534, 0, 0, 0.50181], 50: [0, 0.47534, 0, 0, 0.50181], 51: [0.18906, 0.47534, 0, 0, 0.50181], 52: [0.18906, 0.47534, 0, 0, 0.50181], 53: [0.18906, 0.47534, 0, 0, 0.50181], 54: [0, 0.69141, 0, 0, 0.50181], 55: [0.18906, 0.47534, 0, 0, 0.50181], 56: [0, 0.69141, 0, 0, 0.50181], 57: [0.18906, 0.47534, 0, 0, 0.50181], 58: [0, 0.47534, 0, 0, 0.21606], 59: [0.12604, 0.47534, 0, 0, 0.21606], 61: [-0.13099, 0.36866, 0, 0, 0.75623], 63: [0, 0.69141, 0, 0, 0.36245], 65: [0, 0.69141, 0, 0, 0.7176], 66: [0, 0.69141, 0, 0, 0.88397], 67: [0, 0.69141, 0, 0, 0.61254], 68: [0, 0.69141, 0, 0, 0.83158], 69: [0, 0.69141, 0, 0, 0.66278], 70: [0.12604, 0.69141, 0, 0, 0.61119], 71: [0, 0.69141, 0, 0, 0.78539], 72: [0.06302, 0.69141, 0, 0, 0.7203], 73: [0, 0.69141, 0, 0, 0.55448], 74: [0.12604, 0.69141, 0, 0, 0.55231], 75: [0, 0.69141, 0, 0, 0.66845], 76: [0, 0.69141, 0, 0, 0.66602], 77: [0, 0.69141, 0, 0, 1.04953], 78: [0, 0.69141, 0, 0, 0.83212], 79: [0, 0.69141, 0, 0, 0.82699], 80: [0.18906, 0.69141, 0, 0, 0.82753], 81: [0.03781, 0.69141, 0, 0, 0.82699], 82: [0, 0.69141, 0, 0, 0.82807], 83: [0, 0.69141, 0, 0, 0.82861], 84: [0, 0.69141, 0, 0, 0.66899], 85: [0, 0.69141, 0, 0, 0.64576], 86: [0, 0.69141, 0, 0, 0.83131], 87: [0, 0.69141, 0, 0, 1.04602], 88: [0, 0.69141, 0, 0, 0.71922], 89: [0.18906, 0.69141, 0, 0, 0.83293], 90: [0.12604, 0.69141, 0, 0, 0.60201], 91: [0.24982, 0.74947, 0, 0, 0.27764], 93: [0.24982, 0.74947, 0, 0, 0.27764], 94: [0, 0.69141, 0, 0, 0.49965], 97: [0, 0.47534, 0, 0, 0.50046], 98: [0, 0.69141, 0, 0, 0.51315], 99: [0, 0.47534, 0, 0, 0.38946], 100: [0, 0.62119, 0, 0, 0.49857], 101: [0, 0.47534, 0, 0, 0.40053], 102: [0.18906, 0.69141, 0, 0, 0.32626], 103: [0.18906, 0.47534, 0, 0, 0.5037], 104: [0.18906, 0.69141, 0, 0, 0.52126], 105: [0, 0.69141, 0, 0, 0.27899], 106: [0, 0.69141, 0, 0, 0.28088], 107: [0, 0.69141, 0, 0, 0.38946], 108: [0, 0.69141, 0, 0, 0.27953], 109: [0, 0.47534, 0, 0, 0.76676], 110: [0, 0.47534, 0, 0, 0.52666], 111: [0, 0.47534, 0, 0, 0.48885], 112: [0.18906, 0.52396, 0, 0, 0.50046], 113: [0.18906, 0.47534, 0, 0, 0.48912], 114: [0, 0.47534, 0, 0, 0.38919], 115: [0, 0.47534, 0, 0, 0.44266], 116: [0, 0.62119, 0, 0, 0.33301], 117: [0, 0.47534, 0, 0, 0.5172], 118: [0, 0.52396, 0, 0, 0.5118], 119: [0, 0.52396, 0, 0, 0.77351], 120: [0.18906, 0.47534, 0, 0, 0.38865], 121: [0.18906, 0.47534, 0, 0, 0.49884], 122: [0.18906, 0.47534, 0, 0, 0.39054], 160: [0, 0, 0, 0, 0.25], 8216: [0, 0.69141, 0, 0, 0.21471], 8217: [0, 0.69141, 0, 0, 0.21471], 58112: [0, 0.62119, 0, 0, 0.49749], 58113: [0, 0.62119, 0, 0, 0.4983], 58114: [0.18906, 0.69141, 0, 0, 0.33328], 58115: [0.18906, 0.69141, 0, 0, 0.32923], 58116: [0.18906, 0.47534, 0, 0, 0.50343], 58117: [0, 0.69141, 0, 0, 0.33301], 58118: [0, 0.62119, 0, 0, 0.33409], 58119: [0, 0.47534, 0, 0, 0.50073] }, "Main-Bold": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.35], 34: [0, 0.69444, 0, 0, 0.60278], 35: [0.19444, 0.69444, 0, 0, 0.95833], 36: [0.05556, 0.75, 0, 0, 0.575], 37: [0.05556, 0.75, 0, 0, 0.95833], 38: [0, 0.69444, 0, 0, 0.89444], 39: [0, 0.69444, 0, 0, 0.31944], 40: [0.25, 0.75, 0, 0, 0.44722], 41: [0.25, 0.75, 0, 0, 0.44722], 42: [0, 0.75, 0, 0, 0.575], 43: [0.13333, 0.63333, 0, 0, 0.89444], 44: [0.19444, 0.15556, 0, 0, 0.31944], 45: [0, 0.44444, 0, 0, 0.38333], 46: [0, 0.15556, 0, 0, 0.31944], 47: [0.25, 0.75, 0, 0, 0.575], 48: [0, 0.64444, 0, 0, 0.575], 49: [0, 0.64444, 0, 0, 0.575], 50: [0, 0.64444, 0, 0, 0.575], 51: [0, 0.64444, 0, 0, 0.575], 52: [0, 0.64444, 0, 0, 0.575], 53: [0, 0.64444, 0, 0, 0.575], 54: [0, 0.64444, 0, 0, 0.575], 55: [0, 0.64444, 0, 0, 0.575], 56: [0, 0.64444, 0, 0, 0.575], 57: [0, 0.64444, 0, 0, 0.575], 58: [0, 0.44444, 0, 0, 0.31944], 59: [0.19444, 0.44444, 0, 0, 0.31944], 60: [0.08556, 0.58556, 0, 0, 0.89444], 61: [-0.10889, 0.39111, 0, 0, 0.89444], 62: [0.08556, 0.58556, 0, 0, 0.89444], 63: [0, 0.69444, 0, 0, 0.54305], 64: [0, 0.69444, 0, 0, 0.89444], 65: [0, 0.68611, 0, 0, 0.86944], 66: [0, 0.68611, 0, 0, 0.81805], 67: [0, 0.68611, 0, 0, 0.83055], 68: [0, 0.68611, 0, 0, 0.88194], 69: [0, 0.68611, 0, 0, 0.75555], 70: [0, 0.68611, 0, 0, 0.72361], 71: [0, 0.68611, 0, 0, 0.90416], 72: [0, 0.68611, 0, 0, 0.9], 73: [0, 0.68611, 0, 0, 0.43611], 74: [0, 0.68611, 0, 0, 0.59444], 75: [0, 0.68611, 0, 0, 0.90138], 76: [0, 0.68611, 0, 0, 0.69166], 77: [0, 0.68611, 0, 0, 1.09166], 78: [0, 0.68611, 0, 0, 0.9], 79: [0, 0.68611, 0, 0, 0.86388], 80: [0, 0.68611, 0, 0, 0.78611], 81: [0.19444, 0.68611, 0, 0, 0.86388], 82: [0, 0.68611, 0, 0, 0.8625], 83: [0, 0.68611, 0, 0, 0.63889], 84: [0, 0.68611, 0, 0, 0.8], 85: [0, 0.68611, 0, 0, 0.88472], 86: [0, 0.68611, 0.01597, 0, 0.86944], 87: [0, 0.68611, 0.01597, 0, 1.18888], 88: [0, 0.68611, 0, 0, 0.86944], 89: [0, 0.68611, 0.02875, 0, 0.86944], 90: [0, 0.68611, 0, 0, 0.70277], 91: [0.25, 0.75, 0, 0, 0.31944], 92: [0.25, 0.75, 0, 0, 0.575], 93: [0.25, 0.75, 0, 0, 0.31944], 94: [0, 0.69444, 0, 0, 0.575], 95: [0.31, 0.13444, 0.03194, 0, 0.575], 97: [0, 0.44444, 0, 0, 0.55902], 98: [0, 0.69444, 0, 0, 0.63889], 99: [0, 0.44444, 0, 0, 0.51111], 100: [0, 0.69444, 0, 0, 0.63889], 101: [0, 0.44444, 0, 0, 0.52708], 102: [0, 0.69444, 0.10903, 0, 0.35139], 103: [0.19444, 0.44444, 0.01597, 0, 0.575], 104: [0, 0.69444, 0, 0, 0.63889], 105: [0, 0.69444, 0, 0, 0.31944], 106: [0.19444, 0.69444, 0, 0, 0.35139], 107: [0, 0.69444, 0, 0, 0.60694], 108: [0, 0.69444, 0, 0, 0.31944], 109: [0, 0.44444, 0, 0, 0.95833], 110: [0, 0.44444, 0, 0, 0.63889], 111: [0, 0.44444, 0, 0, 0.575], 112: [0.19444, 0.44444, 0, 0, 0.63889], 113: [0.19444, 0.44444, 0, 0, 0.60694], 114: [0, 0.44444, 0, 0, 0.47361], 115: [0, 0.44444, 0, 0, 0.45361], 116: [0, 0.63492, 0, 0, 0.44722], 117: [0, 0.44444, 0, 0, 0.63889], 118: [0, 0.44444, 0.01597, 0, 0.60694], 119: [0, 0.44444, 0.01597, 0, 0.83055], 120: [0, 0.44444, 0, 0, 0.60694], 121: [0.19444, 0.44444, 0.01597, 0, 0.60694], 122: [0, 0.44444, 0, 0, 0.51111], 123: [0.25, 0.75, 0, 0, 0.575], 124: [0.25, 0.75, 0, 0, 0.31944], 125: [0.25, 0.75, 0, 0, 0.575], 126: [0.35, 0.34444, 0, 0, 0.575], 160: [0, 0, 0, 0, 0.25], 163: [0, 0.69444, 0, 0, 0.86853], 168: [0, 0.69444, 0, 0, 0.575], 172: [0, 0.44444, 0, 0, 0.76666], 176: [0, 0.69444, 0, 0, 0.86944], 177: [0.13333, 0.63333, 0, 0, 0.89444], 184: [0.17014, 0, 0, 0, 0.51111], 198: [0, 0.68611, 0, 0, 1.04166], 215: [0.13333, 0.63333, 0, 0, 0.89444], 216: [0.04861, 0.73472, 0, 0, 0.89444], 223: [0, 0.69444, 0, 0, 0.59722], 230: [0, 0.44444, 0, 0, 0.83055], 247: [0.13333, 0.63333, 0, 0, 0.89444], 248: [0.09722, 0.54167, 0, 0, 0.575], 305: [0, 0.44444, 0, 0, 0.31944], 338: [0, 0.68611, 0, 0, 1.16944], 339: [0, 0.44444, 0, 0, 0.89444], 567: [0.19444, 0.44444, 0, 0, 0.35139], 710: [0, 0.69444, 0, 0, 0.575], 711: [0, 0.63194, 0, 0, 0.575], 713: [0, 0.59611, 0, 0, 0.575], 714: [0, 0.69444, 0, 0, 0.575], 715: [0, 0.69444, 0, 0, 0.575], 728: [0, 0.69444, 0, 0, 0.575], 729: [0, 0.69444, 0, 0, 0.31944], 730: [0, 0.69444, 0, 0, 0.86944], 732: [0, 0.69444, 0, 0, 0.575], 733: [0, 0.69444, 0, 0, 0.575], 915: [0, 0.68611, 0, 0, 0.69166], 916: [0, 0.68611, 0, 0, 0.95833], 920: [0, 0.68611, 0, 0, 0.89444], 923: [0, 0.68611, 0, 0, 0.80555], 926: [0, 0.68611, 0, 0, 0.76666], 928: [0, 0.68611, 0, 0, 0.9], 931: [0, 0.68611, 0, 0, 0.83055], 933: [0, 0.68611, 0, 0, 0.89444], 934: [0, 0.68611, 0, 0, 0.83055], 936: [0, 0.68611, 0, 0, 0.89444], 937: [0, 0.68611, 0, 0, 0.83055], 8211: [0, 0.44444, 0.03194, 0, 0.575], 8212: [0, 0.44444, 0.03194, 0, 1.14999], 8216: [0, 0.69444, 0, 0, 0.31944], 8217: [0, 0.69444, 0, 0, 0.31944], 8220: [0, 0.69444, 0, 0, 0.60278], 8221: [0, 0.69444, 0, 0, 0.60278], 8224: [0.19444, 0.69444, 0, 0, 0.51111], 8225: [0.19444, 0.69444, 0, 0, 0.51111], 8242: [0, 0.55556, 0, 0, 0.34444], 8407: [0, 0.72444, 0.15486, 0, 0.575], 8463: [0, 0.69444, 0, 0, 0.66759], 8465: [0, 0.69444, 0, 0, 0.83055], 8467: [0, 0.69444, 0, 0, 0.47361], 8472: [0.19444, 0.44444, 0, 0, 0.74027], 8476: [0, 0.69444, 0, 0, 0.83055], 8501: [0, 0.69444, 0, 0, 0.70277], 8592: [-0.10889, 0.39111, 0, 0, 1.14999], 8593: [0.19444, 0.69444, 0, 0, 0.575], 8594: [-0.10889, 0.39111, 0, 0, 1.14999], 8595: [0.19444, 0.69444, 0, 0, 0.575], 8596: [-0.10889, 0.39111, 0, 0, 1.14999], 8597: [0.25, 0.75, 0, 0, 0.575], 8598: [0.19444, 0.69444, 0, 0, 1.14999], 8599: [0.19444, 0.69444, 0, 0, 1.14999], 8600: [0.19444, 0.69444, 0, 0, 1.14999], 8601: [0.19444, 0.69444, 0, 0, 1.14999], 8636: [-0.10889, 0.39111, 0, 0, 1.14999], 8637: [-0.10889, 0.39111, 0, 0, 1.14999], 8640: [-0.10889, 0.39111, 0, 0, 1.14999], 8641: [-0.10889, 0.39111, 0, 0, 1.14999], 8656: [-0.10889, 0.39111, 0, 0, 1.14999], 8657: [0.19444, 0.69444, 0, 0, 0.70277], 8658: [-0.10889, 0.39111, 0, 0, 1.14999], 8659: [0.19444, 0.69444, 0, 0, 0.70277], 8660: [-0.10889, 0.39111, 0, 0, 1.14999], 8661: [0.25, 0.75, 0, 0, 0.70277], 8704: [0, 0.69444, 0, 0, 0.63889], 8706: [0, 0.69444, 0.06389, 0, 0.62847], 8707: [0, 0.69444, 0, 0, 0.63889], 8709: [0.05556, 0.75, 0, 0, 0.575], 8711: [0, 0.68611, 0, 0, 0.95833], 8712: [0.08556, 0.58556, 0, 0, 0.76666], 8715: [0.08556, 0.58556, 0, 0, 0.76666], 8722: [0.13333, 0.63333, 0, 0, 0.89444], 8723: [0.13333, 0.63333, 0, 0, 0.89444], 8725: [0.25, 0.75, 0, 0, 0.575], 8726: [0.25, 0.75, 0, 0, 0.575], 8727: [-0.02778, 0.47222, 0, 0, 0.575], 8728: [-0.02639, 0.47361, 0, 0, 0.575], 8729: [-0.02639, 0.47361, 0, 0, 0.575], 8730: [0.18, 0.82, 0, 0, 0.95833], 8733: [0, 0.44444, 0, 0, 0.89444], 8734: [0, 0.44444, 0, 0, 1.14999], 8736: [0, 0.69224, 0, 0, 0.72222], 8739: [0.25, 0.75, 0, 0, 0.31944], 8741: [0.25, 0.75, 0, 0, 0.575], 8743: [0, 0.55556, 0, 0, 0.76666], 8744: [0, 0.55556, 0, 0, 0.76666], 8745: [0, 0.55556, 0, 0, 0.76666], 8746: [0, 0.55556, 0, 0, 0.76666], 8747: [0.19444, 0.69444, 0.12778, 0, 0.56875], 8764: [-0.10889, 0.39111, 0, 0, 0.89444], 8768: [0.19444, 0.69444, 0, 0, 0.31944], 8771: [222e-5, 0.50222, 0, 0, 0.89444], 8773: [0.027, 0.638, 0, 0, 0.894], 8776: [0.02444, 0.52444, 0, 0, 0.89444], 8781: [222e-5, 0.50222, 0, 0, 0.89444], 8801: [222e-5, 0.50222, 0, 0, 0.89444], 8804: [0.19667, 0.69667, 0, 0, 0.89444], 8805: [0.19667, 0.69667, 0, 0, 0.89444], 8810: [0.08556, 0.58556, 0, 0, 1.14999], 8811: [0.08556, 0.58556, 0, 0, 1.14999], 8826: [0.08556, 0.58556, 0, 0, 0.89444], 8827: [0.08556, 0.58556, 0, 0, 0.89444], 8834: [0.08556, 0.58556, 0, 0, 0.89444], 8835: [0.08556, 0.58556, 0, 0, 0.89444], 8838: [0.19667, 0.69667, 0, 0, 0.89444], 8839: [0.19667, 0.69667, 0, 0, 0.89444], 8846: [0, 0.55556, 0, 0, 0.76666], 8849: [0.19667, 0.69667, 0, 0, 0.89444], 8850: [0.19667, 0.69667, 0, 0, 0.89444], 8851: [0, 0.55556, 0, 0, 0.76666], 8852: [0, 0.55556, 0, 0, 0.76666], 8853: [0.13333, 0.63333, 0, 0, 0.89444], 8854: [0.13333, 0.63333, 0, 0, 0.89444], 8855: [0.13333, 0.63333, 0, 0, 0.89444], 8856: [0.13333, 0.63333, 0, 0, 0.89444], 8857: [0.13333, 0.63333, 0, 0, 0.89444], 8866: [0, 0.69444, 0, 0, 0.70277], 8867: [0, 0.69444, 0, 0, 0.70277], 8868: [0, 0.69444, 0, 0, 0.89444], 8869: [0, 0.69444, 0, 0, 0.89444], 8900: [-0.02639, 0.47361, 0, 0, 0.575], 8901: [-0.02639, 0.47361, 0, 0, 0.31944], 8902: [-0.02778, 0.47222, 0, 0, 0.575], 8968: [0.25, 0.75, 0, 0, 0.51111], 8969: [0.25, 0.75, 0, 0, 0.51111], 8970: [0.25, 0.75, 0, 0, 0.51111], 8971: [0.25, 0.75, 0, 0, 0.51111], 8994: [-0.13889, 0.36111, 0, 0, 1.14999], 8995: [-0.13889, 0.36111, 0, 0, 1.14999], 9651: [0.19444, 0.69444, 0, 0, 1.02222], 9657: [-0.02778, 0.47222, 0, 0, 0.575], 9661: [0.19444, 0.69444, 0, 0, 1.02222], 9667: [-0.02778, 0.47222, 0, 0, 0.575], 9711: [0.19444, 0.69444, 0, 0, 1.14999], 9824: [0.12963, 0.69444, 0, 0, 0.89444], 9825: [0.12963, 0.69444, 0, 0, 0.89444], 9826: [0.12963, 0.69444, 0, 0, 0.89444], 9827: [0.12963, 0.69444, 0, 0, 0.89444], 9837: [0, 0.75, 0, 0, 0.44722], 9838: [0.19444, 0.69444, 0, 0, 0.44722], 9839: [0.19444, 0.69444, 0, 0, 0.44722], 10216: [0.25, 0.75, 0, 0, 0.44722], 10217: [0.25, 0.75, 0, 0, 0.44722], 10815: [0, 0.68611, 0, 0, 0.9], 10927: [0.19667, 0.69667, 0, 0, 0.89444], 10928: [0.19667, 0.69667, 0, 0, 0.89444], 57376: [0.19444, 0.69444, 0, 0, 0] }, "Main-BoldItalic": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0.11417, 0, 0.38611], 34: [0, 0.69444, 0.07939, 0, 0.62055], 35: [0.19444, 0.69444, 0.06833, 0, 0.94444], 37: [0.05556, 0.75, 0.12861, 0, 0.94444], 38: [0, 0.69444, 0.08528, 0, 0.88555], 39: [0, 0.69444, 0.12945, 0, 0.35555], 40: [0.25, 0.75, 0.15806, 0, 0.47333], 41: [0.25, 0.75, 0.03306, 0, 0.47333], 42: [0, 0.75, 0.14333, 0, 0.59111], 43: [0.10333, 0.60333, 0.03306, 0, 0.88555], 44: [0.19444, 0.14722, 0, 0, 0.35555], 45: [0, 0.44444, 0.02611, 0, 0.41444], 46: [0, 0.14722, 0, 0, 0.35555], 47: [0.25, 0.75, 0.15806, 0, 0.59111], 48: [0, 0.64444, 0.13167, 0, 0.59111], 49: [0, 0.64444, 0.13167, 0, 0.59111], 50: [0, 0.64444, 0.13167, 0, 0.59111], 51: [0, 0.64444, 0.13167, 0, 0.59111], 52: [0.19444, 0.64444, 0.13167, 0, 0.59111], 53: [0, 0.64444, 0.13167, 0, 0.59111], 54: [0, 0.64444, 0.13167, 0, 0.59111], 55: [0.19444, 0.64444, 0.13167, 0, 0.59111], 56: [0, 0.64444, 0.13167, 0, 0.59111], 57: [0, 0.64444, 0.13167, 0, 0.59111], 58: [0, 0.44444, 0.06695, 0, 0.35555], 59: [0.19444, 0.44444, 0.06695, 0, 0.35555], 61: [-0.10889, 0.39111, 0.06833, 0, 0.88555], 63: [0, 0.69444, 0.11472, 0, 0.59111], 64: [0, 0.69444, 0.09208, 0, 0.88555], 65: [0, 0.68611, 0, 0, 0.86555], 66: [0, 0.68611, 0.0992, 0, 0.81666], 67: [0, 0.68611, 0.14208, 0, 0.82666], 68: [0, 0.68611, 0.09062, 0, 0.87555], 69: [0, 0.68611, 0.11431, 0, 0.75666], 70: [0, 0.68611, 0.12903, 0, 0.72722], 71: [0, 0.68611, 0.07347, 0, 0.89527], 72: [0, 0.68611, 0.17208, 0, 0.8961], 73: [0, 0.68611, 0.15681, 0, 0.47166], 74: [0, 0.68611, 0.145, 0, 0.61055], 75: [0, 0.68611, 0.14208, 0, 0.89499], 76: [0, 0.68611, 0, 0, 0.69777], 77: [0, 0.68611, 0.17208, 0, 1.07277], 78: [0, 0.68611, 0.17208, 0, 0.8961], 79: [0, 0.68611, 0.09062, 0, 0.85499], 80: [0, 0.68611, 0.0992, 0, 0.78721], 81: [0.19444, 0.68611, 0.09062, 0, 0.85499], 82: [0, 0.68611, 0.02559, 0, 0.85944], 83: [0, 0.68611, 0.11264, 0, 0.64999], 84: [0, 0.68611, 0.12903, 0, 0.7961], 85: [0, 0.68611, 0.17208, 0, 0.88083], 86: [0, 0.68611, 0.18625, 0, 0.86555], 87: [0, 0.68611, 0.18625, 0, 1.15999], 88: [0, 0.68611, 0.15681, 0, 0.86555], 89: [0, 0.68611, 0.19803, 0, 0.86555], 90: [0, 0.68611, 0.14208, 0, 0.70888], 91: [0.25, 0.75, 0.1875, 0, 0.35611], 93: [0.25, 0.75, 0.09972, 0, 0.35611], 94: [0, 0.69444, 0.06709, 0, 0.59111], 95: [0.31, 0.13444, 0.09811, 0, 0.59111], 97: [0, 0.44444, 0.09426, 0, 0.59111], 98: [0, 0.69444, 0.07861, 0, 0.53222], 99: [0, 0.44444, 0.05222, 0, 0.53222], 100: [0, 0.69444, 0.10861, 0, 0.59111], 101: [0, 0.44444, 0.085, 0, 0.53222], 102: [0.19444, 0.69444, 0.21778, 0, 0.4], 103: [0.19444, 0.44444, 0.105, 0, 0.53222], 104: [0, 0.69444, 0.09426, 0, 0.59111], 105: [0, 0.69326, 0.11387, 0, 0.35555], 106: [0.19444, 0.69326, 0.1672, 0, 0.35555], 107: [0, 0.69444, 0.11111, 0, 0.53222], 108: [0, 0.69444, 0.10861, 0, 0.29666], 109: [0, 0.44444, 0.09426, 0, 0.94444], 110: [0, 0.44444, 0.09426, 0, 0.64999], 111: [0, 0.44444, 0.07861, 0, 0.59111], 112: [0.19444, 0.44444, 0.07861, 0, 0.59111], 113: [0.19444, 0.44444, 0.105, 0, 0.53222], 114: [0, 0.44444, 0.11111, 0, 0.50167], 115: [0, 0.44444, 0.08167, 0, 0.48694], 116: [0, 0.63492, 0.09639, 0, 0.385], 117: [0, 0.44444, 0.09426, 0, 0.62055], 118: [0, 0.44444, 0.11111, 0, 0.53222], 119: [0, 0.44444, 0.11111, 0, 0.76777], 120: [0, 0.44444, 0.12583, 0, 0.56055], 121: [0.19444, 0.44444, 0.105, 0, 0.56166], 122: [0, 0.44444, 0.13889, 0, 0.49055], 126: [0.35, 0.34444, 0.11472, 0, 0.59111], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.69444, 0.11473, 0, 0.59111], 176: [0, 0.69444, 0, 0, 0.94888], 184: [0.17014, 0, 0, 0, 0.53222], 198: [0, 0.68611, 0.11431, 0, 1.02277], 216: [0.04861, 0.73472, 0.09062, 0, 0.88555], 223: [0.19444, 0.69444, 0.09736, 0, 0.665], 230: [0, 0.44444, 0.085, 0, 0.82666], 248: [0.09722, 0.54167, 0.09458, 0, 0.59111], 305: [0, 0.44444, 0.09426, 0, 0.35555], 338: [0, 0.68611, 0.11431, 0, 1.14054], 339: [0, 0.44444, 0.085, 0, 0.82666], 567: [0.19444, 0.44444, 0.04611, 0, 0.385], 710: [0, 0.69444, 0.06709, 0, 0.59111], 711: [0, 0.63194, 0.08271, 0, 0.59111], 713: [0, 0.59444, 0.10444, 0, 0.59111], 714: [0, 0.69444, 0.08528, 0, 0.59111], 715: [0, 0.69444, 0, 0, 0.59111], 728: [0, 0.69444, 0.10333, 0, 0.59111], 729: [0, 0.69444, 0.12945, 0, 0.35555], 730: [0, 0.69444, 0, 0, 0.94888], 732: [0, 0.69444, 0.11472, 0, 0.59111], 733: [0, 0.69444, 0.11472, 0, 0.59111], 915: [0, 0.68611, 0.12903, 0, 0.69777], 916: [0, 0.68611, 0, 0, 0.94444], 920: [0, 0.68611, 0.09062, 0, 0.88555], 923: [0, 0.68611, 0, 0, 0.80666], 926: [0, 0.68611, 0.15092, 0, 0.76777], 928: [0, 0.68611, 0.17208, 0, 0.8961], 931: [0, 0.68611, 0.11431, 0, 0.82666], 933: [0, 0.68611, 0.10778, 0, 0.88555], 934: [0, 0.68611, 0.05632, 0, 0.82666], 936: [0, 0.68611, 0.10778, 0, 0.88555], 937: [0, 0.68611, 0.0992, 0, 0.82666], 8211: [0, 0.44444, 0.09811, 0, 0.59111], 8212: [0, 0.44444, 0.09811, 0, 1.18221], 8216: [0, 0.69444, 0.12945, 0, 0.35555], 8217: [0, 0.69444, 0.12945, 0, 0.35555], 8220: [0, 0.69444, 0.16772, 0, 0.62055], 8221: [0, 0.69444, 0.07939, 0, 0.62055] }, "Main-Italic": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0.12417, 0, 0.30667], 34: [0, 0.69444, 0.06961, 0, 0.51444], 35: [0.19444, 0.69444, 0.06616, 0, 0.81777], 37: [0.05556, 0.75, 0.13639, 0, 0.81777], 38: [0, 0.69444, 0.09694, 0, 0.76666], 39: [0, 0.69444, 0.12417, 0, 0.30667], 40: [0.25, 0.75, 0.16194, 0, 0.40889], 41: [0.25, 0.75, 0.03694, 0, 0.40889], 42: [0, 0.75, 0.14917, 0, 0.51111], 43: [0.05667, 0.56167, 0.03694, 0, 0.76666], 44: [0.19444, 0.10556, 0, 0, 0.30667], 45: [0, 0.43056, 0.02826, 0, 0.35778], 46: [0, 0.10556, 0, 0, 0.30667], 47: [0.25, 0.75, 0.16194, 0, 0.51111], 48: [0, 0.64444, 0.13556, 0, 0.51111], 49: [0, 0.64444, 0.13556, 0, 0.51111], 50: [0, 0.64444, 0.13556, 0, 0.51111], 51: [0, 0.64444, 0.13556, 0, 0.51111], 52: [0.19444, 0.64444, 0.13556, 0, 0.51111], 53: [0, 0.64444, 0.13556, 0, 0.51111], 54: [0, 0.64444, 0.13556, 0, 0.51111], 55: [0.19444, 0.64444, 0.13556, 0, 0.51111], 56: [0, 0.64444, 0.13556, 0, 0.51111], 57: [0, 0.64444, 0.13556, 0, 0.51111], 58: [0, 0.43056, 0.0582, 0, 0.30667], 59: [0.19444, 0.43056, 0.0582, 0, 0.30667], 61: [-0.13313, 0.36687, 0.06616, 0, 0.76666], 63: [0, 0.69444, 0.1225, 0, 0.51111], 64: [0, 0.69444, 0.09597, 0, 0.76666], 65: [0, 0.68333, 0, 0, 0.74333], 66: [0, 0.68333, 0.10257, 0, 0.70389], 67: [0, 0.68333, 0.14528, 0, 0.71555], 68: [0, 0.68333, 0.09403, 0, 0.755], 69: [0, 0.68333, 0.12028, 0, 0.67833], 70: [0, 0.68333, 0.13305, 0, 0.65277], 71: [0, 0.68333, 0.08722, 0, 0.77361], 72: [0, 0.68333, 0.16389, 0, 0.74333], 73: [0, 0.68333, 0.15806, 0, 0.38555], 74: [0, 0.68333, 0.14028, 0, 0.525], 75: [0, 0.68333, 0.14528, 0, 0.76888], 76: [0, 0.68333, 0, 0, 0.62722], 77: [0, 0.68333, 0.16389, 0, 0.89666], 78: [0, 0.68333, 0.16389, 0, 0.74333], 79: [0, 0.68333, 0.09403, 0, 0.76666], 80: [0, 0.68333, 0.10257, 0, 0.67833], 81: [0.19444, 0.68333, 0.09403, 0, 0.76666], 82: [0, 0.68333, 0.03868, 0, 0.72944], 83: [0, 0.68333, 0.11972, 0, 0.56222], 84: [0, 0.68333, 0.13305, 0, 0.71555], 85: [0, 0.68333, 0.16389, 0, 0.74333], 86: [0, 0.68333, 0.18361, 0, 0.74333], 87: [0, 0.68333, 0.18361, 0, 0.99888], 88: [0, 0.68333, 0.15806, 0, 0.74333], 89: [0, 0.68333, 0.19383, 0, 0.74333], 90: [0, 0.68333, 0.14528, 0, 0.61333], 91: [0.25, 0.75, 0.1875, 0, 0.30667], 93: [0.25, 0.75, 0.10528, 0, 0.30667], 94: [0, 0.69444, 0.06646, 0, 0.51111], 95: [0.31, 0.12056, 0.09208, 0, 0.51111], 97: [0, 0.43056, 0.07671, 0, 0.51111], 98: [0, 0.69444, 0.06312, 0, 0.46], 99: [0, 0.43056, 0.05653, 0, 0.46], 100: [0, 0.69444, 0.10333, 0, 0.51111], 101: [0, 0.43056, 0.07514, 0, 0.46], 102: [0.19444, 0.69444, 0.21194, 0, 0.30667], 103: [0.19444, 0.43056, 0.08847, 0, 0.46], 104: [0, 0.69444, 0.07671, 0, 0.51111], 105: [0, 0.65536, 0.1019, 0, 0.30667], 106: [0.19444, 0.65536, 0.14467, 0, 0.30667], 107: [0, 0.69444, 0.10764, 0, 0.46], 108: [0, 0.69444, 0.10333, 0, 0.25555], 109: [0, 0.43056, 0.07671, 0, 0.81777], 110: [0, 0.43056, 0.07671, 0, 0.56222], 111: [0, 0.43056, 0.06312, 0, 0.51111], 112: [0.19444, 0.43056, 0.06312, 0, 0.51111], 113: [0.19444, 0.43056, 0.08847, 0, 0.46], 114: [0, 0.43056, 0.10764, 0, 0.42166], 115: [0, 0.43056, 0.08208, 0, 0.40889], 116: [0, 0.61508, 0.09486, 0, 0.33222], 117: [0, 0.43056, 0.07671, 0, 0.53666], 118: [0, 0.43056, 0.10764, 0, 0.46], 119: [0, 0.43056, 0.10764, 0, 0.66444], 120: [0, 0.43056, 0.12042, 0, 0.46389], 121: [0.19444, 0.43056, 0.08847, 0, 0.48555], 122: [0, 0.43056, 0.12292, 0, 0.40889], 126: [0.35, 0.31786, 0.11585, 0, 0.51111], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.66786, 0.10474, 0, 0.51111], 176: [0, 0.69444, 0, 0, 0.83129], 184: [0.17014, 0, 0, 0, 0.46], 198: [0, 0.68333, 0.12028, 0, 0.88277], 216: [0.04861, 0.73194, 0.09403, 0, 0.76666], 223: [0.19444, 0.69444, 0.10514, 0, 0.53666], 230: [0, 0.43056, 0.07514, 0, 0.71555], 248: [0.09722, 0.52778, 0.09194, 0, 0.51111], 338: [0, 0.68333, 0.12028, 0, 0.98499], 339: [0, 0.43056, 0.07514, 0, 0.71555], 710: [0, 0.69444, 0.06646, 0, 0.51111], 711: [0, 0.62847, 0.08295, 0, 0.51111], 713: [0, 0.56167, 0.10333, 0, 0.51111], 714: [0, 0.69444, 0.09694, 0, 0.51111], 715: [0, 0.69444, 0, 0, 0.51111], 728: [0, 0.69444, 0.10806, 0, 0.51111], 729: [0, 0.66786, 0.11752, 0, 0.30667], 730: [0, 0.69444, 0, 0, 0.83129], 732: [0, 0.66786, 0.11585, 0, 0.51111], 733: [0, 0.69444, 0.1225, 0, 0.51111], 915: [0, 0.68333, 0.13305, 0, 0.62722], 916: [0, 0.68333, 0, 0, 0.81777], 920: [0, 0.68333, 0.09403, 0, 0.76666], 923: [0, 0.68333, 0, 0, 0.69222], 926: [0, 0.68333, 0.15294, 0, 0.66444], 928: [0, 0.68333, 0.16389, 0, 0.74333], 931: [0, 0.68333, 0.12028, 0, 0.71555], 933: [0, 0.68333, 0.11111, 0, 0.76666], 934: [0, 0.68333, 0.05986, 0, 0.71555], 936: [0, 0.68333, 0.11111, 0, 0.76666], 937: [0, 0.68333, 0.10257, 0, 0.71555], 8211: [0, 0.43056, 0.09208, 0, 0.51111], 8212: [0, 0.43056, 0.09208, 0, 1.02222], 8216: [0, 0.69444, 0.12417, 0, 0.30667], 8217: [0, 0.69444, 0.12417, 0, 0.30667], 8220: [0, 0.69444, 0.1685, 0, 0.51444], 8221: [0, 0.69444, 0.06961, 0, 0.51444], 8463: [0, 0.68889, 0, 0, 0.54028] }, "Main-Regular": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.27778], 34: [0, 0.69444, 0, 0, 0.5], 35: [0.19444, 0.69444, 0, 0, 0.83334], 36: [0.05556, 0.75, 0, 0, 0.5], 37: [0.05556, 0.75, 0, 0, 0.83334], 38: [0, 0.69444, 0, 0, 0.77778], 39: [0, 0.69444, 0, 0, 0.27778], 40: [0.25, 0.75, 0, 0, 0.38889], 41: [0.25, 0.75, 0, 0, 0.38889], 42: [0, 0.75, 0, 0, 0.5], 43: [0.08333, 0.58333, 0, 0, 0.77778], 44: [0.19444, 0.10556, 0, 0, 0.27778], 45: [0, 0.43056, 0, 0, 0.33333], 46: [0, 0.10556, 0, 0, 0.27778], 47: [0.25, 0.75, 0, 0, 0.5], 48: [0, 0.64444, 0, 0, 0.5], 49: [0, 0.64444, 0, 0, 0.5], 50: [0, 0.64444, 0, 0, 0.5], 51: [0, 0.64444, 0, 0, 0.5], 52: [0, 0.64444, 0, 0, 0.5], 53: [0, 0.64444, 0, 0, 0.5], 54: [0, 0.64444, 0, 0, 0.5], 55: [0, 0.64444, 0, 0, 0.5], 56: [0, 0.64444, 0, 0, 0.5], 57: [0, 0.64444, 0, 0, 0.5], 58: [0, 0.43056, 0, 0, 0.27778], 59: [0.19444, 0.43056, 0, 0, 0.27778], 60: [0.0391, 0.5391, 0, 0, 0.77778], 61: [-0.13313, 0.36687, 0, 0, 0.77778], 62: [0.0391, 0.5391, 0, 0, 0.77778], 63: [0, 0.69444, 0, 0, 0.47222], 64: [0, 0.69444, 0, 0, 0.77778], 65: [0, 0.68333, 0, 0, 0.75], 66: [0, 0.68333, 0, 0, 0.70834], 67: [0, 0.68333, 0, 0, 0.72222], 68: [0, 0.68333, 0, 0, 0.76389], 69: [0, 0.68333, 0, 0, 0.68056], 70: [0, 0.68333, 0, 0, 0.65278], 71: [0, 0.68333, 0, 0, 0.78472], 72: [0, 0.68333, 0, 0, 0.75], 73: [0, 0.68333, 0, 0, 0.36111], 74: [0, 0.68333, 0, 0, 0.51389], 75: [0, 0.68333, 0, 0, 0.77778], 76: [0, 0.68333, 0, 0, 0.625], 77: [0, 0.68333, 0, 0, 0.91667], 78: [0, 0.68333, 0, 0, 0.75], 79: [0, 0.68333, 0, 0, 0.77778], 80: [0, 0.68333, 0, 0, 0.68056], 81: [0.19444, 0.68333, 0, 0, 0.77778], 82: [0, 0.68333, 0, 0, 0.73611], 83: [0, 0.68333, 0, 0, 0.55556], 84: [0, 0.68333, 0, 0, 0.72222], 85: [0, 0.68333, 0, 0, 0.75], 86: [0, 0.68333, 0.01389, 0, 0.75], 87: [0, 0.68333, 0.01389, 0, 1.02778], 88: [0, 0.68333, 0, 0, 0.75], 89: [0, 0.68333, 0.025, 0, 0.75], 90: [0, 0.68333, 0, 0, 0.61111], 91: [0.25, 0.75, 0, 0, 0.27778], 92: [0.25, 0.75, 0, 0, 0.5], 93: [0.25, 0.75, 0, 0, 0.27778], 94: [0, 0.69444, 0, 0, 0.5], 95: [0.31, 0.12056, 0.02778, 0, 0.5], 97: [0, 0.43056, 0, 0, 0.5], 98: [0, 0.69444, 0, 0, 0.55556], 99: [0, 0.43056, 0, 0, 0.44445], 100: [0, 0.69444, 0, 0, 0.55556], 101: [0, 0.43056, 0, 0, 0.44445], 102: [0, 0.69444, 0.07778, 0, 0.30556], 103: [0.19444, 0.43056, 0.01389, 0, 0.5], 104: [0, 0.69444, 0, 0, 0.55556], 105: [0, 0.66786, 0, 0, 0.27778], 106: [0.19444, 0.66786, 0, 0, 0.30556], 107: [0, 0.69444, 0, 0, 0.52778], 108: [0, 0.69444, 0, 0, 0.27778], 109: [0, 0.43056, 0, 0, 0.83334], 110: [0, 0.43056, 0, 0, 0.55556], 111: [0, 0.43056, 0, 0, 0.5], 112: [0.19444, 0.43056, 0, 0, 0.55556], 113: [0.19444, 0.43056, 0, 0, 0.52778], 114: [0, 0.43056, 0, 0, 0.39167], 115: [0, 0.43056, 0, 0, 0.39445], 116: [0, 0.61508, 0, 0, 0.38889], 117: [0, 0.43056, 0, 0, 0.55556], 118: [0, 0.43056, 0.01389, 0, 0.52778], 119: [0, 0.43056, 0.01389, 0, 0.72222], 120: [0, 0.43056, 0, 0, 0.52778], 121: [0.19444, 0.43056, 0.01389, 0, 0.52778], 122: [0, 0.43056, 0, 0, 0.44445], 123: [0.25, 0.75, 0, 0, 0.5], 124: [0.25, 0.75, 0, 0, 0.27778], 125: [0.25, 0.75, 0, 0, 0.5], 126: [0.35, 0.31786, 0, 0, 0.5], 160: [0, 0, 0, 0, 0.25], 163: [0, 0.69444, 0, 0, 0.76909], 167: [0.19444, 0.69444, 0, 0, 0.44445], 168: [0, 0.66786, 0, 0, 0.5], 172: [0, 0.43056, 0, 0, 0.66667], 176: [0, 0.69444, 0, 0, 0.75], 177: [0.08333, 0.58333, 0, 0, 0.77778], 182: [0.19444, 0.69444, 0, 0, 0.61111], 184: [0.17014, 0, 0, 0, 0.44445], 198: [0, 0.68333, 0, 0, 0.90278], 215: [0.08333, 0.58333, 0, 0, 0.77778], 216: [0.04861, 0.73194, 0, 0, 0.77778], 223: [0, 0.69444, 0, 0, 0.5], 230: [0, 0.43056, 0, 0, 0.72222], 247: [0.08333, 0.58333, 0, 0, 0.77778], 248: [0.09722, 0.52778, 0, 0, 0.5], 305: [0, 0.43056, 0, 0, 0.27778], 338: [0, 0.68333, 0, 0, 1.01389], 339: [0, 0.43056, 0, 0, 0.77778], 567: [0.19444, 0.43056, 0, 0, 0.30556], 710: [0, 0.69444, 0, 0, 0.5], 711: [0, 0.62847, 0, 0, 0.5], 713: [0, 0.56778, 0, 0, 0.5], 714: [0, 0.69444, 0, 0, 0.5], 715: [0, 0.69444, 0, 0, 0.5], 728: [0, 0.69444, 0, 0, 0.5], 729: [0, 0.66786, 0, 0, 0.27778], 730: [0, 0.69444, 0, 0, 0.75], 732: [0, 0.66786, 0, 0, 0.5], 733: [0, 0.69444, 0, 0, 0.5], 915: [0, 0.68333, 0, 0, 0.625], 916: [0, 0.68333, 0, 0, 0.83334], 920: [0, 0.68333, 0, 0, 0.77778], 923: [0, 0.68333, 0, 0, 0.69445], 926: [0, 0.68333, 0, 0, 0.66667], 928: [0, 0.68333, 0, 0, 0.75], 931: [0, 0.68333, 0, 0, 0.72222], 933: [0, 0.68333, 0, 0, 0.77778], 934: [0, 0.68333, 0, 0, 0.72222], 936: [0, 0.68333, 0, 0, 0.77778], 937: [0, 0.68333, 0, 0, 0.72222], 8211: [0, 0.43056, 0.02778, 0, 0.5], 8212: [0, 0.43056, 0.02778, 0, 1], 8216: [0, 0.69444, 0, 0, 0.27778], 8217: [0, 0.69444, 0, 0, 0.27778], 8220: [0, 0.69444, 0, 0, 0.5], 8221: [0, 0.69444, 0, 0, 0.5], 8224: [0.19444, 0.69444, 0, 0, 0.44445], 8225: [0.19444, 0.69444, 0, 0, 0.44445], 8230: [0, 0.123, 0, 0, 1.172], 8242: [0, 0.55556, 0, 0, 0.275], 8407: [0, 0.71444, 0.15382, 0, 0.5], 8463: [0, 0.68889, 0, 0, 0.54028], 8465: [0, 0.69444, 0, 0, 0.72222], 8467: [0, 0.69444, 0, 0.11111, 0.41667], 8472: [0.19444, 0.43056, 0, 0.11111, 0.63646], 8476: [0, 0.69444, 0, 0, 0.72222], 8501: [0, 0.69444, 0, 0, 0.61111], 8592: [-0.13313, 0.36687, 0, 0, 1], 8593: [0.19444, 0.69444, 0, 0, 0.5], 8594: [-0.13313, 0.36687, 0, 0, 1], 8595: [0.19444, 0.69444, 0, 0, 0.5], 8596: [-0.13313, 0.36687, 0, 0, 1], 8597: [0.25, 0.75, 0, 0, 0.5], 8598: [0.19444, 0.69444, 0, 0, 1], 8599: [0.19444, 0.69444, 0, 0, 1], 8600: [0.19444, 0.69444, 0, 0, 1], 8601: [0.19444, 0.69444, 0, 0, 1], 8614: [0.011, 0.511, 0, 0, 1], 8617: [0.011, 0.511, 0, 0, 1.126], 8618: [0.011, 0.511, 0, 0, 1.126], 8636: [-0.13313, 0.36687, 0, 0, 1], 8637: [-0.13313, 0.36687, 0, 0, 1], 8640: [-0.13313, 0.36687, 0, 0, 1], 8641: [-0.13313, 0.36687, 0, 0, 1], 8652: [0.011, 0.671, 0, 0, 1], 8656: [-0.13313, 0.36687, 0, 0, 1], 8657: [0.19444, 0.69444, 0, 0, 0.61111], 8658: [-0.13313, 0.36687, 0, 0, 1], 8659: [0.19444, 0.69444, 0, 0, 0.61111], 8660: [-0.13313, 0.36687, 0, 0, 1], 8661: [0.25, 0.75, 0, 0, 0.61111], 8704: [0, 0.69444, 0, 0, 0.55556], 8706: [0, 0.69444, 0.05556, 0.08334, 0.5309], 8707: [0, 0.69444, 0, 0, 0.55556], 8709: [0.05556, 0.75, 0, 0, 0.5], 8711: [0, 0.68333, 0, 0, 0.83334], 8712: [0.0391, 0.5391, 0, 0, 0.66667], 8715: [0.0391, 0.5391, 0, 0, 0.66667], 8722: [0.08333, 0.58333, 0, 0, 0.77778], 8723: [0.08333, 0.58333, 0, 0, 0.77778], 8725: [0.25, 0.75, 0, 0, 0.5], 8726: [0.25, 0.75, 0, 0, 0.5], 8727: [-0.03472, 0.46528, 0, 0, 0.5], 8728: [-0.05555, 0.44445, 0, 0, 0.5], 8729: [-0.05555, 0.44445, 0, 0, 0.5], 8730: [0.2, 0.8, 0, 0, 0.83334], 8733: [0, 0.43056, 0, 0, 0.77778], 8734: [0, 0.43056, 0, 0, 1], 8736: [0, 0.69224, 0, 0, 0.72222], 8739: [0.25, 0.75, 0, 0, 0.27778], 8741: [0.25, 0.75, 0, 0, 0.5], 8743: [0, 0.55556, 0, 0, 0.66667], 8744: [0, 0.55556, 0, 0, 0.66667], 8745: [0, 0.55556, 0, 0, 0.66667], 8746: [0, 0.55556, 0, 0, 0.66667], 8747: [0.19444, 0.69444, 0.11111, 0, 0.41667], 8764: [-0.13313, 0.36687, 0, 0, 0.77778], 8768: [0.19444, 0.69444, 0, 0, 0.27778], 8771: [-0.03625, 0.46375, 0, 0, 0.77778], 8773: [-0.022, 0.589, 0, 0, 0.778], 8776: [-0.01688, 0.48312, 0, 0, 0.77778], 8781: [-0.03625, 0.46375, 0, 0, 0.77778], 8784: [-0.133, 0.673, 0, 0, 0.778], 8801: [-0.03625, 0.46375, 0, 0, 0.77778], 8804: [0.13597, 0.63597, 0, 0, 0.77778], 8805: [0.13597, 0.63597, 0, 0, 0.77778], 8810: [0.0391, 0.5391, 0, 0, 1], 8811: [0.0391, 0.5391, 0, 0, 1], 8826: [0.0391, 0.5391, 0, 0, 0.77778], 8827: [0.0391, 0.5391, 0, 0, 0.77778], 8834: [0.0391, 0.5391, 0, 0, 0.77778], 8835: [0.0391, 0.5391, 0, 0, 0.77778], 8838: [0.13597, 0.63597, 0, 0, 0.77778], 8839: [0.13597, 0.63597, 0, 0, 0.77778], 8846: [0, 0.55556, 0, 0, 0.66667], 8849: [0.13597, 0.63597, 0, 0, 0.77778], 8850: [0.13597, 0.63597, 0, 0, 0.77778], 8851: [0, 0.55556, 0, 0, 0.66667], 8852: [0, 0.55556, 0, 0, 0.66667], 8853: [0.08333, 0.58333, 0, 0, 0.77778], 8854: [0.08333, 0.58333, 0, 0, 0.77778], 8855: [0.08333, 0.58333, 0, 0, 0.77778], 8856: [0.08333, 0.58333, 0, 0, 0.77778], 8857: [0.08333, 0.58333, 0, 0, 0.77778], 8866: [0, 0.69444, 0, 0, 0.61111], 8867: [0, 0.69444, 0, 0, 0.61111], 8868: [0, 0.69444, 0, 0, 0.77778], 8869: [0, 0.69444, 0, 0, 0.77778], 8872: [0.249, 0.75, 0, 0, 0.867], 8900: [-0.05555, 0.44445, 0, 0, 0.5], 8901: [-0.05555, 0.44445, 0, 0, 0.27778], 8902: [-0.03472, 0.46528, 0, 0, 0.5], 8904: [5e-3, 0.505, 0, 0, 0.9], 8942: [0.03, 0.903, 0, 0, 0.278], 8943: [-0.19, 0.313, 0, 0, 1.172], 8945: [-0.1, 0.823, 0, 0, 1.282], 8968: [0.25, 0.75, 0, 0, 0.44445], 8969: [0.25, 0.75, 0, 0, 0.44445], 8970: [0.25, 0.75, 0, 0, 0.44445], 8971: [0.25, 0.75, 0, 0, 0.44445], 8994: [-0.14236, 0.35764, 0, 0, 1], 8995: [-0.14236, 0.35764, 0, 0, 1], 9136: [0.244, 0.744, 0, 0, 0.412], 9137: [0.244, 0.745, 0, 0, 0.412], 9651: [0.19444, 0.69444, 0, 0, 0.88889], 9657: [-0.03472, 0.46528, 0, 0, 0.5], 9661: [0.19444, 0.69444, 0, 0, 0.88889], 9667: [-0.03472, 0.46528, 0, 0, 0.5], 9711: [0.19444, 0.69444, 0, 0, 1], 9824: [0.12963, 0.69444, 0, 0, 0.77778], 9825: [0.12963, 0.69444, 0, 0, 0.77778], 9826: [0.12963, 0.69444, 0, 0, 0.77778], 9827: [0.12963, 0.69444, 0, 0, 0.77778], 9837: [0, 0.75, 0, 0, 0.38889], 9838: [0.19444, 0.69444, 0, 0, 0.38889], 9839: [0.19444, 0.69444, 0, 0, 0.38889], 10216: [0.25, 0.75, 0, 0, 0.38889], 10217: [0.25, 0.75, 0, 0, 0.38889], 10222: [0.244, 0.744, 0, 0, 0.412], 10223: [0.244, 0.745, 0, 0, 0.412], 10229: [0.011, 0.511, 0, 0, 1.609], 10230: [0.011, 0.511, 0, 0, 1.638], 10231: [0.011, 0.511, 0, 0, 1.859], 10232: [0.024, 0.525, 0, 0, 1.609], 10233: [0.024, 0.525, 0, 0, 1.638], 10234: [0.024, 0.525, 0, 0, 1.858], 10236: [0.011, 0.511, 0, 0, 1.638], 10815: [0, 0.68333, 0, 0, 0.75], 10927: [0.13597, 0.63597, 0, 0, 0.77778], 10928: [0.13597, 0.63597, 0, 0, 0.77778], 57376: [0.19444, 0.69444, 0, 0, 0] }, "Math-BoldItalic": { 32: [0, 0, 0, 0, 0.25], 48: [0, 0.44444, 0, 0, 0.575], 49: [0, 0.44444, 0, 0, 0.575], 50: [0, 0.44444, 0, 0, 0.575], 51: [0.19444, 0.44444, 0, 0, 0.575], 52: [0.19444, 0.44444, 0, 0, 0.575], 53: [0.19444, 0.44444, 0, 0, 0.575], 54: [0, 0.64444, 0, 0, 0.575], 55: [0.19444, 0.44444, 0, 0, 0.575], 56: [0, 0.64444, 0, 0, 0.575], 57: [0.19444, 0.44444, 0, 0, 0.575], 65: [0, 0.68611, 0, 0, 0.86944], 66: [0, 0.68611, 0.04835, 0, 0.8664], 67: [0, 0.68611, 0.06979, 0, 0.81694], 68: [0, 0.68611, 0.03194, 0, 0.93812], 69: [0, 0.68611, 0.05451, 0, 0.81007], 70: [0, 0.68611, 0.15972, 0, 0.68889], 71: [0, 0.68611, 0, 0, 0.88673], 72: [0, 0.68611, 0.08229, 0, 0.98229], 73: [0, 0.68611, 0.07778, 0, 0.51111], 74: [0, 0.68611, 0.10069, 0, 0.63125], 75: [0, 0.68611, 0.06979, 0, 0.97118], 76: [0, 0.68611, 0, 0, 0.75555], 77: [0, 0.68611, 0.11424, 0, 1.14201], 78: [0, 0.68611, 0.11424, 0, 0.95034], 79: [0, 0.68611, 0.03194, 0, 0.83666], 80: [0, 0.68611, 0.15972, 0, 0.72309], 81: [0.19444, 0.68611, 0, 0, 0.86861], 82: [0, 0.68611, 421e-5, 0, 0.87235], 83: [0, 0.68611, 0.05382, 0, 0.69271], 84: [0, 0.68611, 0.15972, 0, 0.63663], 85: [0, 0.68611, 0.11424, 0, 0.80027], 86: [0, 0.68611, 0.25555, 0, 0.67778], 87: [0, 0.68611, 0.15972, 0, 1.09305], 88: [0, 0.68611, 0.07778, 0, 0.94722], 89: [0, 0.68611, 0.25555, 0, 0.67458], 90: [0, 0.68611, 0.06979, 0, 0.77257], 97: [0, 0.44444, 0, 0, 0.63287], 98: [0, 0.69444, 0, 0, 0.52083], 99: [0, 0.44444, 0, 0, 0.51342], 100: [0, 0.69444, 0, 0, 0.60972], 101: [0, 0.44444, 0, 0, 0.55361], 102: [0.19444, 0.69444, 0.11042, 0, 0.56806], 103: [0.19444, 0.44444, 0.03704, 0, 0.5449], 104: [0, 0.69444, 0, 0, 0.66759], 105: [0, 0.69326, 0, 0, 0.4048], 106: [0.19444, 0.69326, 0.0622, 0, 0.47083], 107: [0, 0.69444, 0.01852, 0, 0.6037], 108: [0, 0.69444, 88e-4, 0, 0.34815], 109: [0, 0.44444, 0, 0, 1.0324], 110: [0, 0.44444, 0, 0, 0.71296], 111: [0, 0.44444, 0, 0, 0.58472], 112: [0.19444, 0.44444, 0, 0, 0.60092], 113: [0.19444, 0.44444, 0.03704, 0, 0.54213], 114: [0, 0.44444, 0.03194, 0, 0.5287], 115: [0, 0.44444, 0, 0, 0.53125], 116: [0, 0.63492, 0, 0, 0.41528], 117: [0, 0.44444, 0, 0, 0.68102], 118: [0, 0.44444, 0.03704, 0, 0.56666], 119: [0, 0.44444, 0.02778, 0, 0.83148], 120: [0, 0.44444, 0, 0, 0.65903], 121: [0.19444, 0.44444, 0.03704, 0, 0.59028], 122: [0, 0.44444, 0.04213, 0, 0.55509], 160: [0, 0, 0, 0, 0.25], 915: [0, 0.68611, 0.15972, 0, 0.65694], 916: [0, 0.68611, 0, 0, 0.95833], 920: [0, 0.68611, 0.03194, 0, 0.86722], 923: [0, 0.68611, 0, 0, 0.80555], 926: [0, 0.68611, 0.07458, 0, 0.84125], 928: [0, 0.68611, 0.08229, 0, 0.98229], 931: [0, 0.68611, 0.05451, 0, 0.88507], 933: [0, 0.68611, 0.15972, 0, 0.67083], 934: [0, 0.68611, 0, 0, 0.76666], 936: [0, 0.68611, 0.11653, 0, 0.71402], 937: [0, 0.68611, 0.04835, 0, 0.8789], 945: [0, 0.44444, 0, 0, 0.76064], 946: [0.19444, 0.69444, 0.03403, 0, 0.65972], 947: [0.19444, 0.44444, 0.06389, 0, 0.59003], 948: [0, 0.69444, 0.03819, 0, 0.52222], 949: [0, 0.44444, 0, 0, 0.52882], 950: [0.19444, 0.69444, 0.06215, 0, 0.50833], 951: [0.19444, 0.44444, 0.03704, 0, 0.6], 952: [0, 0.69444, 0.03194, 0, 0.5618], 953: [0, 0.44444, 0, 0, 0.41204], 954: [0, 0.44444, 0, 0, 0.66759], 955: [0, 0.69444, 0, 0, 0.67083], 956: [0.19444, 0.44444, 0, 0, 0.70787], 957: [0, 0.44444, 0.06898, 0, 0.57685], 958: [0.19444, 0.69444, 0.03021, 0, 0.50833], 959: [0, 0.44444, 0, 0, 0.58472], 960: [0, 0.44444, 0.03704, 0, 0.68241], 961: [0.19444, 0.44444, 0, 0, 0.6118], 962: [0.09722, 0.44444, 0.07917, 0, 0.42361], 963: [0, 0.44444, 0.03704, 0, 0.68588], 964: [0, 0.44444, 0.13472, 0, 0.52083], 965: [0, 0.44444, 0.03704, 0, 0.63055], 966: [0.19444, 0.44444, 0, 0, 0.74722], 967: [0.19444, 0.44444, 0, 0, 0.71805], 968: [0.19444, 0.69444, 0.03704, 0, 0.75833], 969: [0, 0.44444, 0.03704, 0, 0.71782], 977: [0, 0.69444, 0, 0, 0.69155], 981: [0.19444, 0.69444, 0, 0, 0.7125], 982: [0, 0.44444, 0.03194, 0, 0.975], 1009: [0.19444, 0.44444, 0, 0, 0.6118], 1013: [0, 0.44444, 0, 0, 0.48333], 57649: [0, 0.44444, 0, 0, 0.39352], 57911: [0.19444, 0.44444, 0, 0, 0.43889] }, "Math-Italic": { 32: [0, 0, 0, 0, 0.25], 48: [0, 0.43056, 0, 0, 0.5], 49: [0, 0.43056, 0, 0, 0.5], 50: [0, 0.43056, 0, 0, 0.5], 51: [0.19444, 0.43056, 0, 0, 0.5], 52: [0.19444, 0.43056, 0, 0, 0.5], 53: [0.19444, 0.43056, 0, 0, 0.5], 54: [0, 0.64444, 0, 0, 0.5], 55: [0.19444, 0.43056, 0, 0, 0.5], 56: [0, 0.64444, 0, 0, 0.5], 57: [0.19444, 0.43056, 0, 0, 0.5], 65: [0, 0.68333, 0, 0.13889, 0.75], 66: [0, 0.68333, 0.05017, 0.08334, 0.75851], 67: [0, 0.68333, 0.07153, 0.08334, 0.71472], 68: [0, 0.68333, 0.02778, 0.05556, 0.82792], 69: [0, 0.68333, 0.05764, 0.08334, 0.7382], 70: [0, 0.68333, 0.13889, 0.08334, 0.64306], 71: [0, 0.68333, 0, 0.08334, 0.78625], 72: [0, 0.68333, 0.08125, 0.05556, 0.83125], 73: [0, 0.68333, 0.07847, 0.11111, 0.43958], 74: [0, 0.68333, 0.09618, 0.16667, 0.55451], 75: [0, 0.68333, 0.07153, 0.05556, 0.84931], 76: [0, 0.68333, 0, 0.02778, 0.68056], 77: [0, 0.68333, 0.10903, 0.08334, 0.97014], 78: [0, 0.68333, 0.10903, 0.08334, 0.80347], 79: [0, 0.68333, 0.02778, 0.08334, 0.76278], 80: [0, 0.68333, 0.13889, 0.08334, 0.64201], 81: [0.19444, 0.68333, 0, 0.08334, 0.79056], 82: [0, 0.68333, 773e-5, 0.08334, 0.75929], 83: [0, 0.68333, 0.05764, 0.08334, 0.6132], 84: [0, 0.68333, 0.13889, 0.08334, 0.58438], 85: [0, 0.68333, 0.10903, 0.02778, 0.68278], 86: [0, 0.68333, 0.22222, 0, 0.58333], 87: [0, 0.68333, 0.13889, 0, 0.94445], 88: [0, 0.68333, 0.07847, 0.08334, 0.82847], 89: [0, 0.68333, 0.22222, 0, 0.58056], 90: [0, 0.68333, 0.07153, 0.08334, 0.68264], 97: [0, 0.43056, 0, 0, 0.52859], 98: [0, 0.69444, 0, 0, 0.42917], 99: [0, 0.43056, 0, 0.05556, 0.43276], 100: [0, 0.69444, 0, 0.16667, 0.52049], 101: [0, 0.43056, 0, 0.05556, 0.46563], 102: [0.19444, 0.69444, 0.10764, 0.16667, 0.48959], 103: [0.19444, 0.43056, 0.03588, 0.02778, 0.47697], 104: [0, 0.69444, 0, 0, 0.57616], 105: [0, 0.65952, 0, 0, 0.34451], 106: [0.19444, 0.65952, 0.05724, 0, 0.41181], 107: [0, 0.69444, 0.03148, 0, 0.5206], 108: [0, 0.69444, 0.01968, 0.08334, 0.29838], 109: [0, 0.43056, 0, 0, 0.87801], 110: [0, 0.43056, 0, 0, 0.60023], 111: [0, 0.43056, 0, 0.05556, 0.48472], 112: [0.19444, 0.43056, 0, 0.08334, 0.50313], 113: [0.19444, 0.43056, 0.03588, 0.08334, 0.44641], 114: [0, 0.43056, 0.02778, 0.05556, 0.45116], 115: [0, 0.43056, 0, 0.05556, 0.46875], 116: [0, 0.61508, 0, 0.08334, 0.36111], 117: [0, 0.43056, 0, 0.02778, 0.57246], 118: [0, 0.43056, 0.03588, 0.02778, 0.48472], 119: [0, 0.43056, 0.02691, 0.08334, 0.71592], 120: [0, 0.43056, 0, 0.02778, 0.57153], 121: [0.19444, 0.43056, 0.03588, 0.05556, 0.49028], 122: [0, 0.43056, 0.04398, 0.05556, 0.46505], 160: [0, 0, 0, 0, 0.25], 915: [0, 0.68333, 0.13889, 0.08334, 0.61528], 916: [0, 0.68333, 0, 0.16667, 0.83334], 920: [0, 0.68333, 0.02778, 0.08334, 0.76278], 923: [0, 0.68333, 0, 0.16667, 0.69445], 926: [0, 0.68333, 0.07569, 0.08334, 0.74236], 928: [0, 0.68333, 0.08125, 0.05556, 0.83125], 931: [0, 0.68333, 0.05764, 0.08334, 0.77986], 933: [0, 0.68333, 0.13889, 0.05556, 0.58333], 934: [0, 0.68333, 0, 0.08334, 0.66667], 936: [0, 0.68333, 0.11, 0.05556, 0.61222], 937: [0, 0.68333, 0.05017, 0.08334, 0.7724], 945: [0, 0.43056, 37e-4, 0.02778, 0.6397], 946: [0.19444, 0.69444, 0.05278, 0.08334, 0.56563], 947: [0.19444, 0.43056, 0.05556, 0, 0.51773], 948: [0, 0.69444, 0.03785, 0.05556, 0.44444], 949: [0, 0.43056, 0, 0.08334, 0.46632], 950: [0.19444, 0.69444, 0.07378, 0.08334, 0.4375], 951: [0.19444, 0.43056, 0.03588, 0.05556, 0.49653], 952: [0, 0.69444, 0.02778, 0.08334, 0.46944], 953: [0, 0.43056, 0, 0.05556, 0.35394], 954: [0, 0.43056, 0, 0, 0.57616], 955: [0, 0.69444, 0, 0, 0.58334], 956: [0.19444, 0.43056, 0, 0.02778, 0.60255], 957: [0, 0.43056, 0.06366, 0.02778, 0.49398], 958: [0.19444, 0.69444, 0.04601, 0.11111, 0.4375], 959: [0, 0.43056, 0, 0.05556, 0.48472], 960: [0, 0.43056, 0.03588, 0, 0.57003], 961: [0.19444, 0.43056, 0, 0.08334, 0.51702], 962: [0.09722, 0.43056, 0.07986, 0.08334, 0.36285], 963: [0, 0.43056, 0.03588, 0, 0.57141], 964: [0, 0.43056, 0.1132, 0.02778, 0.43715], 965: [0, 0.43056, 0.03588, 0.02778, 0.54028], 966: [0.19444, 0.43056, 0, 0.08334, 0.65417], 967: [0.19444, 0.43056, 0, 0.05556, 0.62569], 968: [0.19444, 0.69444, 0.03588, 0.11111, 0.65139], 969: [0, 0.43056, 0.03588, 0, 0.62245], 977: [0, 0.69444, 0, 0.08334, 0.59144], 981: [0.19444, 0.69444, 0, 0.08334, 0.59583], 982: [0, 0.43056, 0.02778, 0, 0.82813], 1009: [0.19444, 0.43056, 0, 0.08334, 0.51702], 1013: [0, 0.43056, 0, 0.05556, 0.4059], 57649: [0, 0.43056, 0, 0.02778, 0.32246], 57911: [0.19444, 0.43056, 0, 0.08334, 0.38403] }, "SansSerif-Bold": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.36667], 34: [0, 0.69444, 0, 0, 0.55834], 35: [0.19444, 0.69444, 0, 0, 0.91667], 36: [0.05556, 0.75, 0, 0, 0.55], 37: [0.05556, 0.75, 0, 0, 1.02912], 38: [0, 0.69444, 0, 0, 0.83056], 39: [0, 0.69444, 0, 0, 0.30556], 40: [0.25, 0.75, 0, 0, 0.42778], 41: [0.25, 0.75, 0, 0, 0.42778], 42: [0, 0.75, 0, 0, 0.55], 43: [0.11667, 0.61667, 0, 0, 0.85556], 44: [0.10556, 0.13056, 0, 0, 0.30556], 45: [0, 0.45833, 0, 0, 0.36667], 46: [0, 0.13056, 0, 0, 0.30556], 47: [0.25, 0.75, 0, 0, 0.55], 48: [0, 0.69444, 0, 0, 0.55], 49: [0, 0.69444, 0, 0, 0.55], 50: [0, 0.69444, 0, 0, 0.55], 51: [0, 0.69444, 0, 0, 0.55], 52: [0, 0.69444, 0, 0, 0.55], 53: [0, 0.69444, 0, 0, 0.55], 54: [0, 0.69444, 0, 0, 0.55], 55: [0, 0.69444, 0, 0, 0.55], 56: [0, 0.69444, 0, 0, 0.55], 57: [0, 0.69444, 0, 0, 0.55], 58: [0, 0.45833, 0, 0, 0.30556], 59: [0.10556, 0.45833, 0, 0, 0.30556], 61: [-0.09375, 0.40625, 0, 0, 0.85556], 63: [0, 0.69444, 0, 0, 0.51945], 64: [0, 0.69444, 0, 0, 0.73334], 65: [0, 0.69444, 0, 0, 0.73334], 66: [0, 0.69444, 0, 0, 0.73334], 67: [0, 0.69444, 0, 0, 0.70278], 68: [0, 0.69444, 0, 0, 0.79445], 69: [0, 0.69444, 0, 0, 0.64167], 70: [0, 0.69444, 0, 0, 0.61111], 71: [0, 0.69444, 0, 0, 0.73334], 72: [0, 0.69444, 0, 0, 0.79445], 73: [0, 0.69444, 0, 0, 0.33056], 74: [0, 0.69444, 0, 0, 0.51945], 75: [0, 0.69444, 0, 0, 0.76389], 76: [0, 0.69444, 0, 0, 0.58056], 77: [0, 0.69444, 0, 0, 0.97778], 78: [0, 0.69444, 0, 0, 0.79445], 79: [0, 0.69444, 0, 0, 0.79445], 80: [0, 0.69444, 0, 0, 0.70278], 81: [0.10556, 0.69444, 0, 0, 0.79445], 82: [0, 0.69444, 0, 0, 0.70278], 83: [0, 0.69444, 0, 0, 0.61111], 84: [0, 0.69444, 0, 0, 0.73334], 85: [0, 0.69444, 0, 0, 0.76389], 86: [0, 0.69444, 0.01528, 0, 0.73334], 87: [0, 0.69444, 0.01528, 0, 1.03889], 88: [0, 0.69444, 0, 0, 0.73334], 89: [0, 0.69444, 0.0275, 0, 0.73334], 90: [0, 0.69444, 0, 0, 0.67223], 91: [0.25, 0.75, 0, 0, 0.34306], 93: [0.25, 0.75, 0, 0, 0.34306], 94: [0, 0.69444, 0, 0, 0.55], 95: [0.35, 0.10833, 0.03056, 0, 0.55], 97: [0, 0.45833, 0, 0, 0.525], 98: [0, 0.69444, 0, 0, 0.56111], 99: [0, 0.45833, 0, 0, 0.48889], 100: [0, 0.69444, 0, 0, 0.56111], 101: [0, 0.45833, 0, 0, 0.51111], 102: [0, 0.69444, 0.07639, 0, 0.33611], 103: [0.19444, 0.45833, 0.01528, 0, 0.55], 104: [0, 0.69444, 0, 0, 0.56111], 105: [0, 0.69444, 0, 0, 0.25556], 106: [0.19444, 0.69444, 0, 0, 0.28611], 107: [0, 0.69444, 0, 0, 0.53056], 108: [0, 0.69444, 0, 0, 0.25556], 109: [0, 0.45833, 0, 0, 0.86667], 110: [0, 0.45833, 0, 0, 0.56111], 111: [0, 0.45833, 0, 0, 0.55], 112: [0.19444, 0.45833, 0, 0, 0.56111], 113: [0.19444, 0.45833, 0, 0, 0.56111], 114: [0, 0.45833, 0.01528, 0, 0.37222], 115: [0, 0.45833, 0, 0, 0.42167], 116: [0, 0.58929, 0, 0, 0.40417], 117: [0, 0.45833, 0, 0, 0.56111], 118: [0, 0.45833, 0.01528, 0, 0.5], 119: [0, 0.45833, 0.01528, 0, 0.74445], 120: [0, 0.45833, 0, 0, 0.5], 121: [0.19444, 0.45833, 0.01528, 0, 0.5], 122: [0, 0.45833, 0, 0, 0.47639], 126: [0.35, 0.34444, 0, 0, 0.55], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.69444, 0, 0, 0.55], 176: [0, 0.69444, 0, 0, 0.73334], 180: [0, 0.69444, 0, 0, 0.55], 184: [0.17014, 0, 0, 0, 0.48889], 305: [0, 0.45833, 0, 0, 0.25556], 567: [0.19444, 0.45833, 0, 0, 0.28611], 710: [0, 0.69444, 0, 0, 0.55], 711: [0, 0.63542, 0, 0, 0.55], 713: [0, 0.63778, 0, 0, 0.55], 728: [0, 0.69444, 0, 0, 0.55], 729: [0, 0.69444, 0, 0, 0.30556], 730: [0, 0.69444, 0, 0, 0.73334], 732: [0, 0.69444, 0, 0, 0.55], 733: [0, 0.69444, 0, 0, 0.55], 915: [0, 0.69444, 0, 0, 0.58056], 916: [0, 0.69444, 0, 0, 0.91667], 920: [0, 0.69444, 0, 0, 0.85556], 923: [0, 0.69444, 0, 0, 0.67223], 926: [0, 0.69444, 0, 0, 0.73334], 928: [0, 0.69444, 0, 0, 0.79445], 931: [0, 0.69444, 0, 0, 0.79445], 933: [0, 0.69444, 0, 0, 0.85556], 934: [0, 0.69444, 0, 0, 0.79445], 936: [0, 0.69444, 0, 0, 0.85556], 937: [0, 0.69444, 0, 0, 0.79445], 8211: [0, 0.45833, 0.03056, 0, 0.55], 8212: [0, 0.45833, 0.03056, 0, 1.10001], 8216: [0, 0.69444, 0, 0, 0.30556], 8217: [0, 0.69444, 0, 0, 0.30556], 8220: [0, 0.69444, 0, 0, 0.55834], 8221: [0, 0.69444, 0, 0, 0.55834] }, "SansSerif-Italic": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0.05733, 0, 0.31945], 34: [0, 0.69444, 316e-5, 0, 0.5], 35: [0.19444, 0.69444, 0.05087, 0, 0.83334], 36: [0.05556, 0.75, 0.11156, 0, 0.5], 37: [0.05556, 0.75, 0.03126, 0, 0.83334], 38: [0, 0.69444, 0.03058, 0, 0.75834], 39: [0, 0.69444, 0.07816, 0, 0.27778], 40: [0.25, 0.75, 0.13164, 0, 0.38889], 41: [0.25, 0.75, 0.02536, 0, 0.38889], 42: [0, 0.75, 0.11775, 0, 0.5], 43: [0.08333, 0.58333, 0.02536, 0, 0.77778], 44: [0.125, 0.08333, 0, 0, 0.27778], 45: [0, 0.44444, 0.01946, 0, 0.33333], 46: [0, 0.08333, 0, 0, 0.27778], 47: [0.25, 0.75, 0.13164, 0, 0.5], 48: [0, 0.65556, 0.11156, 0, 0.5], 49: [0, 0.65556, 0.11156, 0, 0.5], 50: [0, 0.65556, 0.11156, 0, 0.5], 51: [0, 0.65556, 0.11156, 0, 0.5], 52: [0, 0.65556, 0.11156, 0, 0.5], 53: [0, 0.65556, 0.11156, 0, 0.5], 54: [0, 0.65556, 0.11156, 0, 0.5], 55: [0, 0.65556, 0.11156, 0, 0.5], 56: [0, 0.65556, 0.11156, 0, 0.5], 57: [0, 0.65556, 0.11156, 0, 0.5], 58: [0, 0.44444, 0.02502, 0, 0.27778], 59: [0.125, 0.44444, 0.02502, 0, 0.27778], 61: [-0.13, 0.37, 0.05087, 0, 0.77778], 63: [0, 0.69444, 0.11809, 0, 0.47222], 64: [0, 0.69444, 0.07555, 0, 0.66667], 65: [0, 0.69444, 0, 0, 0.66667], 66: [0, 0.69444, 0.08293, 0, 0.66667], 67: [0, 0.69444, 0.11983, 0, 0.63889], 68: [0, 0.69444, 0.07555, 0, 0.72223], 69: [0, 0.69444, 0.11983, 0, 0.59722], 70: [0, 0.69444, 0.13372, 0, 0.56945], 71: [0, 0.69444, 0.11983, 0, 0.66667], 72: [0, 0.69444, 0.08094, 0, 0.70834], 73: [0, 0.69444, 0.13372, 0, 0.27778], 74: [0, 0.69444, 0.08094, 0, 0.47222], 75: [0, 0.69444, 0.11983, 0, 0.69445], 76: [0, 0.69444, 0, 0, 0.54167], 77: [0, 0.69444, 0.08094, 0, 0.875], 78: [0, 0.69444, 0.08094, 0, 0.70834], 79: [0, 0.69444, 0.07555, 0, 0.73611], 80: [0, 0.69444, 0.08293, 0, 0.63889], 81: [0.125, 0.69444, 0.07555, 0, 0.73611], 82: [0, 0.69444, 0.08293, 0, 0.64584], 83: [0, 0.69444, 0.09205, 0, 0.55556], 84: [0, 0.69444, 0.13372, 0, 0.68056], 85: [0, 0.69444, 0.08094, 0, 0.6875], 86: [0, 0.69444, 0.1615, 0, 0.66667], 87: [0, 0.69444, 0.1615, 0, 0.94445], 88: [0, 0.69444, 0.13372, 0, 0.66667], 89: [0, 0.69444, 0.17261, 0, 0.66667], 90: [0, 0.69444, 0.11983, 0, 0.61111], 91: [0.25, 0.75, 0.15942, 0, 0.28889], 93: [0.25, 0.75, 0.08719, 0, 0.28889], 94: [0, 0.69444, 0.0799, 0, 0.5], 95: [0.35, 0.09444, 0.08616, 0, 0.5], 97: [0, 0.44444, 981e-5, 0, 0.48056], 98: [0, 0.69444, 0.03057, 0, 0.51667], 99: [0, 0.44444, 0.08336, 0, 0.44445], 100: [0, 0.69444, 0.09483, 0, 0.51667], 101: [0, 0.44444, 0.06778, 0, 0.44445], 102: [0, 0.69444, 0.21705, 0, 0.30556], 103: [0.19444, 0.44444, 0.10836, 0, 0.5], 104: [0, 0.69444, 0.01778, 0, 0.51667], 105: [0, 0.67937, 0.09718, 0, 0.23889], 106: [0.19444, 0.67937, 0.09162, 0, 0.26667], 107: [0, 0.69444, 0.08336, 0, 0.48889], 108: [0, 0.69444, 0.09483, 0, 0.23889], 109: [0, 0.44444, 0.01778, 0, 0.79445], 110: [0, 0.44444, 0.01778, 0, 0.51667], 111: [0, 0.44444, 0.06613, 0, 0.5], 112: [0.19444, 0.44444, 0.0389, 0, 0.51667], 113: [0.19444, 0.44444, 0.04169, 0, 0.51667], 114: [0, 0.44444, 0.10836, 0, 0.34167], 115: [0, 0.44444, 0.0778, 0, 0.38333], 116: [0, 0.57143, 0.07225, 0, 0.36111], 117: [0, 0.44444, 0.04169, 0, 0.51667], 118: [0, 0.44444, 0.10836, 0, 0.46111], 119: [0, 0.44444, 0.10836, 0, 0.68334], 120: [0, 0.44444, 0.09169, 0, 0.46111], 121: [0.19444, 0.44444, 0.10836, 0, 0.46111], 122: [0, 0.44444, 0.08752, 0, 0.43472], 126: [0.35, 0.32659, 0.08826, 0, 0.5], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.67937, 0.06385, 0, 0.5], 176: [0, 0.69444, 0, 0, 0.73752], 184: [0.17014, 0, 0, 0, 0.44445], 305: [0, 0.44444, 0.04169, 0, 0.23889], 567: [0.19444, 0.44444, 0.04169, 0, 0.26667], 710: [0, 0.69444, 0.0799, 0, 0.5], 711: [0, 0.63194, 0.08432, 0, 0.5], 713: [0, 0.60889, 0.08776, 0, 0.5], 714: [0, 0.69444, 0.09205, 0, 0.5], 715: [0, 0.69444, 0, 0, 0.5], 728: [0, 0.69444, 0.09483, 0, 0.5], 729: [0, 0.67937, 0.07774, 0, 0.27778], 730: [0, 0.69444, 0, 0, 0.73752], 732: [0, 0.67659, 0.08826, 0, 0.5], 733: [0, 0.69444, 0.09205, 0, 0.5], 915: [0, 0.69444, 0.13372, 0, 0.54167], 916: [0, 0.69444, 0, 0, 0.83334], 920: [0, 0.69444, 0.07555, 0, 0.77778], 923: [0, 0.69444, 0, 0, 0.61111], 926: [0, 0.69444, 0.12816, 0, 0.66667], 928: [0, 0.69444, 0.08094, 0, 0.70834], 931: [0, 0.69444, 0.11983, 0, 0.72222], 933: [0, 0.69444, 0.09031, 0, 0.77778], 934: [0, 0.69444, 0.04603, 0, 0.72222], 936: [0, 0.69444, 0.09031, 0, 0.77778], 937: [0, 0.69444, 0.08293, 0, 0.72222], 8211: [0, 0.44444, 0.08616, 0, 0.5], 8212: [0, 0.44444, 0.08616, 0, 1], 8216: [0, 0.69444, 0.07816, 0, 0.27778], 8217: [0, 0.69444, 0.07816, 0, 0.27778], 8220: [0, 0.69444, 0.14205, 0, 0.5], 8221: [0, 0.69444, 316e-5, 0, 0.5] }, "SansSerif-Regular": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.31945], 34: [0, 0.69444, 0, 0, 0.5], 35: [0.19444, 0.69444, 0, 0, 0.83334], 36: [0.05556, 0.75, 0, 0, 0.5], 37: [0.05556, 0.75, 0, 0, 0.83334], 38: [0, 0.69444, 0, 0, 0.75834], 39: [0, 0.69444, 0, 0, 0.27778], 40: [0.25, 0.75, 0, 0, 0.38889], 41: [0.25, 0.75, 0, 0, 0.38889], 42: [0, 0.75, 0, 0, 0.5], 43: [0.08333, 0.58333, 0, 0, 0.77778], 44: [0.125, 0.08333, 0, 0, 0.27778], 45: [0, 0.44444, 0, 0, 0.33333], 46: [0, 0.08333, 0, 0, 0.27778], 47: [0.25, 0.75, 0, 0, 0.5], 48: [0, 0.65556, 0, 0, 0.5], 49: [0, 0.65556, 0, 0, 0.5], 50: [0, 0.65556, 0, 0, 0.5], 51: [0, 0.65556, 0, 0, 0.5], 52: [0, 0.65556, 0, 0, 0.5], 53: [0, 0.65556, 0, 0, 0.5], 54: [0, 0.65556, 0, 0, 0.5], 55: [0, 0.65556, 0, 0, 0.5], 56: [0, 0.65556, 0, 0, 0.5], 57: [0, 0.65556, 0, 0, 0.5], 58: [0, 0.44444, 0, 0, 0.27778], 59: [0.125, 0.44444, 0, 0, 0.27778], 61: [-0.13, 0.37, 0, 0, 0.77778], 63: [0, 0.69444, 0, 0, 0.47222], 64: [0, 0.69444, 0, 0, 0.66667], 65: [0, 0.69444, 0, 0, 0.66667], 66: [0, 0.69444, 0, 0, 0.66667], 67: [0, 0.69444, 0, 0, 0.63889], 68: [0, 0.69444, 0, 0, 0.72223], 69: [0, 0.69444, 0, 0, 0.59722], 70: [0, 0.69444, 0, 0, 0.56945], 71: [0, 0.69444, 0, 0, 0.66667], 72: [0, 0.69444, 0, 0, 0.70834], 73: [0, 0.69444, 0, 0, 0.27778], 74: [0, 0.69444, 0, 0, 0.47222], 75: [0, 0.69444, 0, 0, 0.69445], 76: [0, 0.69444, 0, 0, 0.54167], 77: [0, 0.69444, 0, 0, 0.875], 78: [0, 0.69444, 0, 0, 0.70834], 79: [0, 0.69444, 0, 0, 0.73611], 80: [0, 0.69444, 0, 0, 0.63889], 81: [0.125, 0.69444, 0, 0, 0.73611], 82: [0, 0.69444, 0, 0, 0.64584], 83: [0, 0.69444, 0, 0, 0.55556], 84: [0, 0.69444, 0, 0, 0.68056], 85: [0, 0.69444, 0, 0, 0.6875], 86: [0, 0.69444, 0.01389, 0, 0.66667], 87: [0, 0.69444, 0.01389, 0, 0.94445], 88: [0, 0.69444, 0, 0, 0.66667], 89: [0, 0.69444, 0.025, 0, 0.66667], 90: [0, 0.69444, 0, 0, 0.61111], 91: [0.25, 0.75, 0, 0, 0.28889], 93: [0.25, 0.75, 0, 0, 0.28889], 94: [0, 0.69444, 0, 0, 0.5], 95: [0.35, 0.09444, 0.02778, 0, 0.5], 97: [0, 0.44444, 0, 0, 0.48056], 98: [0, 0.69444, 0, 0, 0.51667], 99: [0, 0.44444, 0, 0, 0.44445], 100: [0, 0.69444, 0, 0, 0.51667], 101: [0, 0.44444, 0, 0, 0.44445], 102: [0, 0.69444, 0.06944, 0, 0.30556], 103: [0.19444, 0.44444, 0.01389, 0, 0.5], 104: [0, 0.69444, 0, 0, 0.51667], 105: [0, 0.67937, 0, 0, 0.23889], 106: [0.19444, 0.67937, 0, 0, 0.26667], 107: [0, 0.69444, 0, 0, 0.48889], 108: [0, 0.69444, 0, 0, 0.23889], 109: [0, 0.44444, 0, 0, 0.79445], 110: [0, 0.44444, 0, 0, 0.51667], 111: [0, 0.44444, 0, 0, 0.5], 112: [0.19444, 0.44444, 0, 0, 0.51667], 113: [0.19444, 0.44444, 0, 0, 0.51667], 114: [0, 0.44444, 0.01389, 0, 0.34167], 115: [0, 0.44444, 0, 0, 0.38333], 116: [0, 0.57143, 0, 0, 0.36111], 117: [0, 0.44444, 0, 0, 0.51667], 118: [0, 0.44444, 0.01389, 0, 0.46111], 119: [0, 0.44444, 0.01389, 0, 0.68334], 120: [0, 0.44444, 0, 0, 0.46111], 121: [0.19444, 0.44444, 0.01389, 0, 0.46111], 122: [0, 0.44444, 0, 0, 0.43472], 126: [0.35, 0.32659, 0, 0, 0.5], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.67937, 0, 0, 0.5], 176: [0, 0.69444, 0, 0, 0.66667], 184: [0.17014, 0, 0, 0, 0.44445], 305: [0, 0.44444, 0, 0, 0.23889], 567: [0.19444, 0.44444, 0, 0, 0.26667], 710: [0, 0.69444, 0, 0, 0.5], 711: [0, 0.63194, 0, 0, 0.5], 713: [0, 0.60889, 0, 0, 0.5], 714: [0, 0.69444, 0, 0, 0.5], 715: [0, 0.69444, 0, 0, 0.5], 728: [0, 0.69444, 0, 0, 0.5], 729: [0, 0.67937, 0, 0, 0.27778], 730: [0, 0.69444, 0, 0, 0.66667], 732: [0, 0.67659, 0, 0, 0.5], 733: [0, 0.69444, 0, 0, 0.5], 915: [0, 0.69444, 0, 0, 0.54167], 916: [0, 0.69444, 0, 0, 0.83334], 920: [0, 0.69444, 0, 0, 0.77778], 923: [0, 0.69444, 0, 0, 0.61111], 926: [0, 0.69444, 0, 0, 0.66667], 928: [0, 0.69444, 0, 0, 0.70834], 931: [0, 0.69444, 0, 0, 0.72222], 933: [0, 0.69444, 0, 0, 0.77778], 934: [0, 0.69444, 0, 0, 0.72222], 936: [0, 0.69444, 0, 0, 0.77778], 937: [0, 0.69444, 0, 0, 0.72222], 8211: [0, 0.44444, 0.02778, 0, 0.5], 8212: [0, 0.44444, 0.02778, 0, 1], 8216: [0, 0.69444, 0, 0, 0.27778], 8217: [0, 0.69444, 0, 0, 0.27778], 8220: [0, 0.69444, 0, 0, 0.5], 8221: [0, 0.69444, 0, 0, 0.5] }, "Script-Regular": { 32: [0, 0, 0, 0, 0.25], 65: [0, 0.7, 0.22925, 0, 0.80253], 66: [0, 0.7, 0.04087, 0, 0.90757], 67: [0, 0.7, 0.1689, 0, 0.66619], 68: [0, 0.7, 0.09371, 0, 0.77443], 69: [0, 0.7, 0.18583, 0, 0.56162], 70: [0, 0.7, 0.13634, 0, 0.89544], 71: [0, 0.7, 0.17322, 0, 0.60961], 72: [0, 0.7, 0.29694, 0, 0.96919], 73: [0, 0.7, 0.19189, 0, 0.80907], 74: [0.27778, 0.7, 0.19189, 0, 1.05159], 75: [0, 0.7, 0.31259, 0, 0.91364], 76: [0, 0.7, 0.19189, 0, 0.87373], 77: [0, 0.7, 0.15981, 0, 1.08031], 78: [0, 0.7, 0.3525, 0, 0.9015], 79: [0, 0.7, 0.08078, 0, 0.73787], 80: [0, 0.7, 0.08078, 0, 1.01262], 81: [0, 0.7, 0.03305, 0, 0.88282], 82: [0, 0.7, 0.06259, 0, 0.85], 83: [0, 0.7, 0.19189, 0, 0.86767], 84: [0, 0.7, 0.29087, 0, 0.74697], 85: [0, 0.7, 0.25815, 0, 0.79996], 86: [0, 0.7, 0.27523, 0, 0.62204], 87: [0, 0.7, 0.27523, 0, 0.80532], 88: [0, 0.7, 0.26006, 0, 0.94445], 89: [0, 0.7, 0.2939, 0, 0.70961], 90: [0, 0.7, 0.24037, 0, 0.8212], 160: [0, 0, 0, 0, 0.25] }, "Size1-Regular": { 32: [0, 0, 0, 0, 0.25], 40: [0.35001, 0.85, 0, 0, 0.45834], 41: [0.35001, 0.85, 0, 0, 0.45834], 47: [0.35001, 0.85, 0, 0, 0.57778], 91: [0.35001, 0.85, 0, 0, 0.41667], 92: [0.35001, 0.85, 0, 0, 0.57778], 93: [0.35001, 0.85, 0, 0, 0.41667], 123: [0.35001, 0.85, 0, 0, 0.58334], 125: [0.35001, 0.85, 0, 0, 0.58334], 160: [0, 0, 0, 0, 0.25], 710: [0, 0.72222, 0, 0, 0.55556], 732: [0, 0.72222, 0, 0, 0.55556], 770: [0, 0.72222, 0, 0, 0.55556], 771: [0, 0.72222, 0, 0, 0.55556], 8214: [-99e-5, 0.601, 0, 0, 0.77778], 8593: [1e-5, 0.6, 0, 0, 0.66667], 8595: [1e-5, 0.6, 0, 0, 0.66667], 8657: [1e-5, 0.6, 0, 0, 0.77778], 8659: [1e-5, 0.6, 0, 0, 0.77778], 8719: [0.25001, 0.75, 0, 0, 0.94445], 8720: [0.25001, 0.75, 0, 0, 0.94445], 8721: [0.25001, 0.75, 0, 0, 1.05556], 8730: [0.35001, 0.85, 0, 0, 1], 8739: [-599e-5, 0.606, 0, 0, 0.33333], 8741: [-599e-5, 0.606, 0, 0, 0.55556], 8747: [0.30612, 0.805, 0.19445, 0, 0.47222], 8748: [0.306, 0.805, 0.19445, 0, 0.47222], 8749: [0.306, 0.805, 0.19445, 0, 0.47222], 8750: [0.30612, 0.805, 0.19445, 0, 0.47222], 8896: [0.25001, 0.75, 0, 0, 0.83334], 8897: [0.25001, 0.75, 0, 0, 0.83334], 8898: [0.25001, 0.75, 0, 0, 0.83334], 8899: [0.25001, 0.75, 0, 0, 0.83334], 8968: [0.35001, 0.85, 0, 0, 0.47222], 8969: [0.35001, 0.85, 0, 0, 0.47222], 8970: [0.35001, 0.85, 0, 0, 0.47222], 8971: [0.35001, 0.85, 0, 0, 0.47222], 9168: [-99e-5, 0.601, 0, 0, 0.66667], 10216: [0.35001, 0.85, 0, 0, 0.47222], 10217: [0.35001, 0.85, 0, 0, 0.47222], 10752: [0.25001, 0.75, 0, 0, 1.11111], 10753: [0.25001, 0.75, 0, 0, 1.11111], 10754: [0.25001, 0.75, 0, 0, 1.11111], 10756: [0.25001, 0.75, 0, 0, 0.83334], 10758: [0.25001, 0.75, 0, 0, 0.83334] }, "Size2-Regular": { 32: [0, 0, 0, 0, 0.25], 40: [0.65002, 1.15, 0, 0, 0.59722], 41: [0.65002, 1.15, 0, 0, 0.59722], 47: [0.65002, 1.15, 0, 0, 0.81111], 91: [0.65002, 1.15, 0, 0, 0.47222], 92: [0.65002, 1.15, 0, 0, 0.81111], 93: [0.65002, 1.15, 0, 0, 0.47222], 123: [0.65002, 1.15, 0, 0, 0.66667], 125: [0.65002, 1.15, 0, 0, 0.66667], 160: [0, 0, 0, 0, 0.25], 710: [0, 0.75, 0, 0, 1], 732: [0, 0.75, 0, 0, 1], 770: [0, 0.75, 0, 0, 1], 771: [0, 0.75, 0, 0, 1], 8719: [0.55001, 1.05, 0, 0, 1.27778], 8720: [0.55001, 1.05, 0, 0, 1.27778], 8721: [0.55001, 1.05, 0, 0, 1.44445], 8730: [0.65002, 1.15, 0, 0, 1], 8747: [0.86225, 1.36, 0.44445, 0, 0.55556], 8748: [0.862, 1.36, 0.44445, 0, 0.55556], 8749: [0.862, 1.36, 0.44445, 0, 0.55556], 8750: [0.86225, 1.36, 0.44445, 0, 0.55556], 8896: [0.55001, 1.05, 0, 0, 1.11111], 8897: [0.55001, 1.05, 0, 0, 1.11111], 8898: [0.55001, 1.05, 0, 0, 1.11111], 8899: [0.55001, 1.05, 0, 0, 1.11111], 8968: [0.65002, 1.15, 0, 0, 0.52778], 8969: [0.65002, 1.15, 0, 0, 0.52778], 8970: [0.65002, 1.15, 0, 0, 0.52778], 8971: [0.65002, 1.15, 0, 0, 0.52778], 10216: [0.65002, 1.15, 0, 0, 0.61111], 10217: [0.65002, 1.15, 0, 0, 0.61111], 10752: [0.55001, 1.05, 0, 0, 1.51112], 10753: [0.55001, 1.05, 0, 0, 1.51112], 10754: [0.55001, 1.05, 0, 0, 1.51112], 10756: [0.55001, 1.05, 0, 0, 1.11111], 10758: [0.55001, 1.05, 0, 0, 1.11111] }, "Size3-Regular": { 32: [0, 0, 0, 0, 0.25], 40: [0.95003, 1.45, 0, 0, 0.73611], 41: [0.95003, 1.45, 0, 0, 0.73611], 47: [0.95003, 1.45, 0, 0, 1.04445], 91: [0.95003, 1.45, 0, 0, 0.52778], 92: [0.95003, 1.45, 0, 0, 1.04445], 93: [0.95003, 1.45, 0, 0, 0.52778], 123: [0.95003, 1.45, 0, 0, 0.75], 125: [0.95003, 1.45, 0, 0, 0.75], 160: [0, 0, 0, 0, 0.25], 710: [0, 0.75, 0, 0, 1.44445], 732: [0, 0.75, 0, 0, 1.44445], 770: [0, 0.75, 0, 0, 1.44445], 771: [0, 0.75, 0, 0, 1.44445], 8730: [0.95003, 1.45, 0, 0, 1], 8968: [0.95003, 1.45, 0, 0, 0.58334], 8969: [0.95003, 1.45, 0, 0, 0.58334], 8970: [0.95003, 1.45, 0, 0, 0.58334], 8971: [0.95003, 1.45, 0, 0, 0.58334], 10216: [0.95003, 1.45, 0, 0, 0.75], 10217: [0.95003, 1.45, 0, 0, 0.75] }, "Size4-Regular": { 32: [0, 0, 0, 0, 0.25], 40: [1.25003, 1.75, 0, 0, 0.79167], 41: [1.25003, 1.75, 0, 0, 0.79167], 47: [1.25003, 1.75, 0, 0, 1.27778], 91: [1.25003, 1.75, 0, 0, 0.58334], 92: [1.25003, 1.75, 0, 0, 1.27778], 93: [1.25003, 1.75, 0, 0, 0.58334], 123: [1.25003, 1.75, 0, 0, 0.80556], 125: [1.25003, 1.75, 0, 0, 0.80556], 160: [0, 0, 0, 0, 0.25], 710: [0, 0.825, 0, 0, 1.8889], 732: [0, 0.825, 0, 0, 1.8889], 770: [0, 0.825, 0, 0, 1.8889], 771: [0, 0.825, 0, 0, 1.8889], 8730: [1.25003, 1.75, 0, 0, 1], 8968: [1.25003, 1.75, 0, 0, 0.63889], 8969: [1.25003, 1.75, 0, 0, 0.63889], 8970: [1.25003, 1.75, 0, 0, 0.63889], 8971: [1.25003, 1.75, 0, 0, 0.63889], 9115: [0.64502, 1.155, 0, 0, 0.875], 9116: [1e-5, 0.6, 0, 0, 0.875], 9117: [0.64502, 1.155, 0, 0, 0.875], 9118: [0.64502, 1.155, 0, 0, 0.875], 9119: [1e-5, 0.6, 0, 0, 0.875], 9120: [0.64502, 1.155, 0, 0, 0.875], 9121: [0.64502, 1.155, 0, 0, 0.66667], 9122: [-99e-5, 0.601, 0, 0, 0.66667], 9123: [0.64502, 1.155, 0, 0, 0.66667], 9124: [0.64502, 1.155, 0, 0, 0.66667], 9125: [-99e-5, 0.601, 0, 0, 0.66667], 9126: [0.64502, 1.155, 0, 0, 0.66667], 9127: [1e-5, 0.9, 0, 0, 0.88889], 9128: [0.65002, 1.15, 0, 0, 0.88889], 9129: [0.90001, 0, 0, 0, 0.88889], 9130: [0, 0.3, 0, 0, 0.88889], 9131: [1e-5, 0.9, 0, 0, 0.88889], 9132: [0.65002, 1.15, 0, 0, 0.88889], 9133: [0.90001, 0, 0, 0, 0.88889], 9143: [0.88502, 0.915, 0, 0, 1.05556], 10216: [1.25003, 1.75, 0, 0, 0.80556], 10217: [1.25003, 1.75, 0, 0, 0.80556], 57344: [-499e-5, 0.605, 0, 0, 1.05556], 57345: [-499e-5, 0.605, 0, 0, 1.05556], 57680: [0, 0.12, 0, 0, 0.45], 57681: [0, 0.12, 0, 0, 0.45], 57682: [0, 0.12, 0, 0, 0.45], 57683: [0, 0.12, 0, 0, 0.45] }, "Typewriter-Regular": { 32: [0, 0, 0, 0, 0.525], 33: [0, 0.61111, 0, 0, 0.525], 34: [0, 0.61111, 0, 0, 0.525], 35: [0, 0.61111, 0, 0, 0.525], 36: [0.08333, 0.69444, 0, 0, 0.525], 37: [0.08333, 0.69444, 0, 0, 0.525], 38: [0, 0.61111, 0, 0, 0.525], 39: [0, 0.61111, 0, 0, 0.525], 40: [0.08333, 0.69444, 0, 0, 0.525], 41: [0.08333, 0.69444, 0, 0, 0.525], 42: [0, 0.52083, 0, 0, 0.525], 43: [-0.08056, 0.53055, 0, 0, 0.525], 44: [0.13889, 0.125, 0, 0, 0.525], 45: [-0.08056, 0.53055, 0, 0, 0.525], 46: [0, 0.125, 0, 0, 0.525], 47: [0.08333, 0.69444, 0, 0, 0.525], 48: [0, 0.61111, 0, 0, 0.525], 49: [0, 0.61111, 0, 0, 0.525], 50: [0, 0.61111, 0, 0, 0.525], 51: [0, 0.61111, 0, 0, 0.525], 52: [0, 0.61111, 0, 0, 0.525], 53: [0, 0.61111, 0, 0, 0.525], 54: [0, 0.61111, 0, 0, 0.525], 55: [0, 0.61111, 0, 0, 0.525], 56: [0, 0.61111, 0, 0, 0.525], 57: [0, 0.61111, 0, 0, 0.525], 58: [0, 0.43056, 0, 0, 0.525], 59: [0.13889, 0.43056, 0, 0, 0.525], 60: [-0.05556, 0.55556, 0, 0, 0.525], 61: [-0.19549, 0.41562, 0, 0, 0.525], 62: [-0.05556, 0.55556, 0, 0, 0.525], 63: [0, 0.61111, 0, 0, 0.525], 64: [0, 0.61111, 0, 0, 0.525], 65: [0, 0.61111, 0, 0, 0.525], 66: [0, 0.61111, 0, 0, 0.525], 67: [0, 0.61111, 0, 0, 0.525], 68: [0, 0.61111, 0, 0, 0.525], 69: [0, 0.61111, 0, 0, 0.525], 70: [0, 0.61111, 0, 0, 0.525], 71: [0, 0.61111, 0, 0, 0.525], 72: [0, 0.61111, 0, 0, 0.525], 73: [0, 0.61111, 0, 0, 0.525], 74: [0, 0.61111, 0, 0, 0.525], 75: [0, 0.61111, 0, 0, 0.525], 76: [0, 0.61111, 0, 0, 0.525], 77: [0, 0.61111, 0, 0, 0.525], 78: [0, 0.61111, 0, 0, 0.525], 79: [0, 0.61111, 0, 0, 0.525], 80: [0, 0.61111, 0, 0, 0.525], 81: [0.13889, 0.61111, 0, 0, 0.525], 82: [0, 0.61111, 0, 0, 0.525], 83: [0, 0.61111, 0, 0, 0.525], 84: [0, 0.61111, 0, 0, 0.525], 85: [0, 0.61111, 0, 0, 0.525], 86: [0, 0.61111, 0, 0, 0.525], 87: [0, 0.61111, 0, 0, 0.525], 88: [0, 0.61111, 0, 0, 0.525], 89: [0, 0.61111, 0, 0, 0.525], 90: [0, 0.61111, 0, 0, 0.525], 91: [0.08333, 0.69444, 0, 0, 0.525], 92: [0.08333, 0.69444, 0, 0, 0.525], 93: [0.08333, 0.69444, 0, 0, 0.525], 94: [0, 0.61111, 0, 0, 0.525], 95: [0.09514, 0, 0, 0, 0.525], 96: [0, 0.61111, 0, 0, 0.525], 97: [0, 0.43056, 0, 0, 0.525], 98: [0, 0.61111, 0, 0, 0.525], 99: [0, 0.43056, 0, 0, 0.525], 100: [0, 0.61111, 0, 0, 0.525], 101: [0, 0.43056, 0, 0, 0.525], 102: [0, 0.61111, 0, 0, 0.525], 103: [0.22222, 0.43056, 0, 0, 0.525], 104: [0, 0.61111, 0, 0, 0.525], 105: [0, 0.61111, 0, 0, 0.525], 106: [0.22222, 0.61111, 0, 0, 0.525], 107: [0, 0.61111, 0, 0, 0.525], 108: [0, 0.61111, 0, 0, 0.525], 109: [0, 0.43056, 0, 0, 0.525], 110: [0, 0.43056, 0, 0, 0.525], 111: [0, 0.43056, 0, 0, 0.525], 112: [0.22222, 0.43056, 0, 0, 0.525], 113: [0.22222, 0.43056, 0, 0, 0.525], 114: [0, 0.43056, 0, 0, 0.525], 115: [0, 0.43056, 0, 0, 0.525], 116: [0, 0.55358, 0, 0, 0.525], 117: [0, 0.43056, 0, 0, 0.525], 118: [0, 0.43056, 0, 0, 0.525], 119: [0, 0.43056, 0, 0, 0.525], 120: [0, 0.43056, 0, 0, 0.525], 121: [0.22222, 0.43056, 0, 0, 0.525], 122: [0, 0.43056, 0, 0, 0.525], 123: [0.08333, 0.69444, 0, 0, 0.525], 124: [0.08333, 0.69444, 0, 0, 0.525], 125: [0.08333, 0.69444, 0, 0, 0.525], 126: [0, 0.61111, 0, 0, 0.525], 127: [0, 0.61111, 0, 0, 0.525], 160: [0, 0, 0, 0, 0.525], 176: [0, 0.61111, 0, 0, 0.525], 184: [0.19445, 0, 0, 0, 0.525], 305: [0, 0.43056, 0, 0, 0.525], 567: [0.22222, 0.43056, 0, 0, 0.525], 711: [0, 0.56597, 0, 0, 0.525], 713: [0, 0.56555, 0, 0, 0.525], 714: [0, 0.61111, 0, 0, 0.525], 715: [0, 0.61111, 0, 0, 0.525], 728: [0, 0.61111, 0, 0, 0.525], 730: [0, 0.61111, 0, 0, 0.525], 770: [0, 0.61111, 0, 0, 0.525], 771: [0, 0.61111, 0, 0, 0.525], 776: [0, 0.61111, 0, 0, 0.525], 915: [0, 0.61111, 0, 0, 0.525], 916: [0, 0.61111, 0, 0, 0.525], 920: [0, 0.61111, 0, 0, 0.525], 923: [0, 0.61111, 0, 0, 0.525], 926: [0, 0.61111, 0, 0, 0.525], 928: [0, 0.61111, 0, 0, 0.525], 931: [0, 0.61111, 0, 0, 0.525], 933: [0, 0.61111, 0, 0, 0.525], 934: [0, 0.61111, 0, 0, 0.525], 936: [0, 0.61111, 0, 0, 0.525], 937: [0, 0.61111, 0, 0, 0.525], 8216: [0, 0.61111, 0, 0, 0.525], 8217: [0, 0.61111, 0, 0, 0.525], 8242: [0, 0.61111, 0, 0, 0.525], 9251: [0.11111, 0.21944, 0, 0, 0.525] } }, wi = { slant: [0.25, 0.25, 0.25], space: [0, 0, 0], stretch: [0, 0, 0], shrink: [0, 0, 0], xHeight: [0.431, 0.431, 0.431], quad: [1, 1.171, 1.472], extraSpace: [0, 0, 0], num1: [0.677, 0.732, 0.925], num2: [0.394, 0.384, 0.387], num3: [0.444, 0.471, 0.504], denom1: [0.686, 0.752, 1.025], denom2: [0.345, 0.344, 0.532], sup1: [0.413, 0.503, 0.504], sup2: [0.363, 0.431, 0.404], sup3: [0.289, 0.286, 0.294], sub1: [0.15, 0.143, 0.2], sub2: [0.247, 0.286, 0.4], supDrop: [0.386, 0.353, 0.494], subDrop: [0.05, 0.071, 0.1], delim1: [2.39, 1.7, 1.98], delim2: [1.01, 1.157, 1.42], axisHeight: [0.25, 0.25, 0.25], defaultRuleThickness: [0.04, 0.049, 0.049], bigOpSpacing1: [0.111, 0.111, 0.111], bigOpSpacing2: [0.166, 0.166, 0.166], bigOpSpacing3: [0.2, 0.2, 0.2], bigOpSpacing4: [0.6, 0.611, 0.611], bigOpSpacing5: [0.1, 0.143, 0.143], sqrtRuleThickness: [0.04, 0.04, 0.04], ptPerEm: [10, 10, 10], doubleRuleSep: [0.2, 0.2, 0.2], arrayRuleWidth: [0.04, 0.04, 0.04], fboxsep: [0.3, 0.3, 0.3], fboxrule: [0.04, 0.04, 0.04] }, Gl = { \u00C5: "A", \u00D0: "D", \u00DE: "o", \u00E5: "a", \u00F0: "d", \u00FE: "o", \u0410: "A", \u0411: "B", \u0412: "B", \u0413: "F", \u0414: "A", \u0415: "E", \u0416: "K", \u0417: "3", \u0418: "N", \u0419: "N", \u041A: "K", \u041B: "N", \u041C: "M", \u041D: "H", \u041E: "O", \u041F: "N", \u0420: "P", \u0421: "C", \u0422: "T", \u0423: "y", \u0424: "O", \u0425: "X", \u0426: "U", \u0427: "h", \u0428: "W", \u0429: "W", \u042A: "B", \u042B: "X", \u042C: "B", \u042D: "3", \u042E: "X", \u042F: "R", \u0430: "a", \u0431: "b", \u0432: "a", \u0433: "r", \u0434: "y", \u0435: "e", \u0436: "m", \u0437: "e", \u0438: "n", \u0439: "n", \u043A: "n", \u043B: "n", \u043C: "m", \u043D: "n", \u043E: "o", \u043F: "n", \u0440: "p", \u0441: "c", \u0442: "o", \u0443: "y", \u0444: "b", \u0445: "x", \u0446: "n", \u0447: "n", \u0448: "w", \u0449: "w", \u044A: "a", \u044B: "m", \u044C: "a", \u044D: "e", \u044E: "m", \u044F: "r" };
function A6(t9, e) {
  Nt[t9] = e;
}
function vo(t9, e, r) {
  if (!Nt[e]) throw new Error("Font metrics not found for font: " + e + ".");
  var n = t9.charCodeAt(0), i = Nt[e][n];
  if (!i && t9[0] in Gl && (n = Gl[t9[0]].charCodeAt(0), i = Nt[e][n]), !i && r === "text" && Ud(n) && (i = Nt[e][77]), i) return { depth: i[0], height: i[1], italic: i[2], skew: i[3], width: i[4] };
}
var da = {};
function T6(t9) {
  var e;
  if (t9 >= 5 ? e = 0 : t9 >= 3 ? e = 1 : e = 2, !da[e]) {
    var r = da[e] = { cssEmPerMu: wi.quad[e] / 18 };
    for (var n in wi) wi.hasOwnProperty(n) && (r[n] = wi[n][e]);
  }
  return da[e];
}
var fe = { math: {}, text: {} };
function d(t9, e, r, n, i, s) {
  fe[t9][i] = { font: e, group: r, replace: n }, s && n && (fe[t9][n] = fe[t9][i]);
}
var f = "math", z = "text", m = "main", w = "ams", me = "accent-token", q = "bin", Ge = "close", Tn = "inner", W = "mathord", Ce = "op-token", ct = "open", si = "punct", x = "rel", ir = "spacing", k = "textord";
d(f, m, x, "\u2261", "\\equiv", true);
d(f, m, x, "\u227A", "\\prec", true);
d(f, m, x, "\u227B", "\\succ", true);
d(f, m, x, "\u223C", "\\sim", true);
d(f, m, x, "\u22A5", "\\perp");
d(f, m, x, "\u2AAF", "\\preceq", true);
d(f, m, x, "\u2AB0", "\\succeq", true);
d(f, m, x, "\u2243", "\\simeq", true);
d(f, m, x, "\u2223", "\\mid", true);
d(f, m, x, "\u226A", "\\ll", true);
d(f, m, x, "\u226B", "\\gg", true);
d(f, m, x, "\u224D", "\\asymp", true);
d(f, m, x, "\u2225", "\\parallel");
d(f, m, x, "\u22C8", "\\bowtie", true);
d(f, m, x, "\u2323", "\\smile", true);
d(f, m, x, "\u2291", "\\sqsubseteq", true);
d(f, m, x, "\u2292", "\\sqsupseteq", true);
d(f, m, x, "\u2250", "\\doteq", true);
d(f, m, x, "\u2322", "\\frown", true);
d(f, m, x, "\u220B", "\\ni", true);
d(f, m, x, "\u221D", "\\propto", true);
d(f, m, x, "\u22A2", "\\vdash", true);
d(f, m, x, "\u22A3", "\\dashv", true);
d(f, m, x, "\u220B", "\\owns");
d(f, m, si, ".", "\\ldotp");
d(f, m, si, "\u22C5", "\\cdotp");
d(f, m, si, "\u22C5", "\xB7");
d(z, m, k, "\u22C5", "\xB7");
d(f, m, k, "#", "\\#");
d(z, m, k, "#", "\\#");
d(f, m, k, "&", "\\&");
d(z, m, k, "&", "\\&");
d(f, m, k, "\u2135", "\\aleph", true);
d(f, m, k, "\u2200", "\\forall", true);
d(f, m, k, "\u210F", "\\hbar", true);
d(f, m, k, "\u2203", "\\exists", true);
d(f, m, k, "\u2207", "\\nabla", true);
d(f, m, k, "\u266D", "\\flat", true);
d(f, m, k, "\u2113", "\\ell", true);
d(f, m, k, "\u266E", "\\natural", true);
d(f, m, k, "\u2663", "\\clubsuit", true);
d(f, m, k, "\u2118", "\\wp", true);
d(f, m, k, "\u266F", "\\sharp", true);
d(f, m, k, "\u2662", "\\diamondsuit", true);
d(f, m, k, "\u211C", "\\Re", true);
d(f, m, k, "\u2661", "\\heartsuit", true);
d(f, m, k, "\u2111", "\\Im", true);
d(f, m, k, "\u2660", "\\spadesuit", true);
d(f, m, k, "\xA7", "\\S", true);
d(z, m, k, "\xA7", "\\S");
d(f, m, k, "\xB6", "\\P", true);
d(z, m, k, "\xB6", "\\P");
d(f, m, k, "\u2020", "\\dag");
d(z, m, k, "\u2020", "\\dag");
d(z, m, k, "\u2020", "\\textdagger");
d(f, m, k, "\u2021", "\\ddag");
d(z, m, k, "\u2021", "\\ddag");
d(z, m, k, "\u2021", "\\textdaggerdbl");
d(f, m, Ge, "\u23B1", "\\rmoustache", true);
d(f, m, ct, "\u23B0", "\\lmoustache", true);
d(f, m, Ge, "\u27EF", "\\rgroup", true);
d(f, m, ct, "\u27EE", "\\lgroup", true);
d(f, m, q, "\u2213", "\\mp", true);
d(f, m, q, "\u2296", "\\ominus", true);
d(f, m, q, "\u228E", "\\uplus", true);
d(f, m, q, "\u2293", "\\sqcap", true);
d(f, m, q, "\u2217", "\\ast");
d(f, m, q, "\u2294", "\\sqcup", true);
d(f, m, q, "\u25EF", "\\bigcirc", true);
d(f, m, q, "\u2219", "\\bullet", true);
d(f, m, q, "\u2021", "\\ddagger");
d(f, m, q, "\u2240", "\\wr", true);
d(f, m, q, "\u2A3F", "\\amalg");
d(f, m, q, "&", "\\And");
d(f, m, x, "\u27F5", "\\longleftarrow", true);
d(f, m, x, "\u21D0", "\\Leftarrow", true);
d(f, m, x, "\u27F8", "\\Longleftarrow", true);
d(f, m, x, "\u27F6", "\\longrightarrow", true);
d(f, m, x, "\u21D2", "\\Rightarrow", true);
d(f, m, x, "\u27F9", "\\Longrightarrow", true);
d(f, m, x, "\u2194", "\\leftrightarrow", true);
d(f, m, x, "\u27F7", "\\longleftrightarrow", true);
d(f, m, x, "\u21D4", "\\Leftrightarrow", true);
d(f, m, x, "\u27FA", "\\Longleftrightarrow", true);
d(f, m, x, "\u21A6", "\\mapsto", true);
d(f, m, x, "\u27FC", "\\longmapsto", true);
d(f, m, x, "\u2197", "\\nearrow", true);
d(f, m, x, "\u21A9", "\\hookleftarrow", true);
d(f, m, x, "\u21AA", "\\hookrightarrow", true);
d(f, m, x, "\u2198", "\\searrow", true);
d(f, m, x, "\u21BC", "\\leftharpoonup", true);
d(f, m, x, "\u21C0", "\\rightharpoonup", true);
d(f, m, x, "\u2199", "\\swarrow", true);
d(f, m, x, "\u21BD", "\\leftharpoondown", true);
d(f, m, x, "\u21C1", "\\rightharpoondown", true);
d(f, m, x, "\u2196", "\\nwarrow", true);
d(f, m, x, "\u21CC", "\\rightleftharpoons", true);
d(f, w, x, "\u226E", "\\nless", true);
d(f, w, x, "\uE010", "\\@nleqslant");
d(f, w, x, "\uE011", "\\@nleqq");
d(f, w, x, "\u2A87", "\\lneq", true);
d(f, w, x, "\u2268", "\\lneqq", true);
d(f, w, x, "\uE00C", "\\@lvertneqq");
d(f, w, x, "\u22E6", "\\lnsim", true);
d(f, w, x, "\u2A89", "\\lnapprox", true);
d(f, w, x, "\u2280", "\\nprec", true);
d(f, w, x, "\u22E0", "\\npreceq", true);
d(f, w, x, "\u22E8", "\\precnsim", true);
d(f, w, x, "\u2AB9", "\\precnapprox", true);
d(f, w, x, "\u2241", "\\nsim", true);
d(f, w, x, "\uE006", "\\@nshortmid");
d(f, w, x, "\u2224", "\\nmid", true);
d(f, w, x, "\u22AC", "\\nvdash", true);
d(f, w, x, "\u22AD", "\\nvDash", true);
d(f, w, x, "\u22EA", "\\ntriangleleft");
d(f, w, x, "\u22EC", "\\ntrianglelefteq", true);
d(f, w, x, "\u228A", "\\subsetneq", true);
d(f, w, x, "\uE01A", "\\@varsubsetneq");
d(f, w, x, "\u2ACB", "\\subsetneqq", true);
d(f, w, x, "\uE017", "\\@varsubsetneqq");
d(f, w, x, "\u226F", "\\ngtr", true);
d(f, w, x, "\uE00F", "\\@ngeqslant");
d(f, w, x, "\uE00E", "\\@ngeqq");
d(f, w, x, "\u2A88", "\\gneq", true);
d(f, w, x, "\u2269", "\\gneqq", true);
d(f, w, x, "\uE00D", "\\@gvertneqq");
d(f, w, x, "\u22E7", "\\gnsim", true);
d(f, w, x, "\u2A8A", "\\gnapprox", true);
d(f, w, x, "\u2281", "\\nsucc", true);
d(f, w, x, "\u22E1", "\\nsucceq", true);
d(f, w, x, "\u22E9", "\\succnsim", true);
d(f, w, x, "\u2ABA", "\\succnapprox", true);
d(f, w, x, "\u2246", "\\ncong", true);
d(f, w, x, "\uE007", "\\@nshortparallel");
d(f, w, x, "\u2226", "\\nparallel", true);
d(f, w, x, "\u22AF", "\\nVDash", true);
d(f, w, x, "\u22EB", "\\ntriangleright");
d(f, w, x, "\u22ED", "\\ntrianglerighteq", true);
d(f, w, x, "\uE018", "\\@nsupseteqq");
d(f, w, x, "\u228B", "\\supsetneq", true);
d(f, w, x, "\uE01B", "\\@varsupsetneq");
d(f, w, x, "\u2ACC", "\\supsetneqq", true);
d(f, w, x, "\uE019", "\\@varsupsetneqq");
d(f, w, x, "\u22AE", "\\nVdash", true);
d(f, w, x, "\u2AB5", "\\precneqq", true);
d(f, w, x, "\u2AB6", "\\succneqq", true);
d(f, w, x, "\uE016", "\\@nsubseteqq");
d(f, w, q, "\u22B4", "\\unlhd");
d(f, w, q, "\u22B5", "\\unrhd");
d(f, w, x, "\u219A", "\\nleftarrow", true);
d(f, w, x, "\u219B", "\\nrightarrow", true);
d(f, w, x, "\u21CD", "\\nLeftarrow", true);
d(f, w, x, "\u21CF", "\\nRightarrow", true);
d(f, w, x, "\u21AE", "\\nleftrightarrow", true);
d(f, w, x, "\u21CE", "\\nLeftrightarrow", true);
d(f, w, x, "\u25B3", "\\vartriangle");
d(f, w, k, "\u210F", "\\hslash");
d(f, w, k, "\u25BD", "\\triangledown");
d(f, w, k, "\u25CA", "\\lozenge");
d(f, w, k, "\u24C8", "\\circledS");
d(f, w, k, "\xAE", "\\circledR");
d(z, w, k, "\xAE", "\\circledR");
d(f, w, k, "\u2221", "\\measuredangle", true);
d(f, w, k, "\u2204", "\\nexists");
d(f, w, k, "\u2127", "\\mho");
d(f, w, k, "\u2132", "\\Finv", true);
d(f, w, k, "\u2141", "\\Game", true);
d(f, w, k, "\u2035", "\\backprime");
d(f, w, k, "\u25B2", "\\blacktriangle");
d(f, w, k, "\u25BC", "\\blacktriangledown");
d(f, w, k, "\u25A0", "\\blacksquare");
d(f, w, k, "\u29EB", "\\blacklozenge");
d(f, w, k, "\u2605", "\\bigstar");
d(f, w, k, "\u2222", "\\sphericalangle", true);
d(f, w, k, "\u2201", "\\complement", true);
d(f, w, k, "\xF0", "\\eth", true);
d(z, m, k, "\xF0", "\xF0");
d(f, w, k, "\u2571", "\\diagup");
d(f, w, k, "\u2572", "\\diagdown");
d(f, w, k, "\u25A1", "\\square");
d(f, w, k, "\u25A1", "\\Box");
d(f, w, k, "\u25CA", "\\Diamond");
d(f, w, k, "\xA5", "\\yen", true);
d(z, w, k, "\xA5", "\\yen", true);
d(f, w, k, "\u2713", "\\checkmark", true);
d(z, w, k, "\u2713", "\\checkmark");
d(f, w, k, "\u2136", "\\beth", true);
d(f, w, k, "\u2138", "\\daleth", true);
d(f, w, k, "\u2137", "\\gimel", true);
d(f, w, k, "\u03DD", "\\digamma", true);
d(f, w, k, "\u03F0", "\\varkappa");
d(f, w, ct, "\u250C", "\\@ulcorner", true);
d(f, w, Ge, "\u2510", "\\@urcorner", true);
d(f, w, ct, "\u2514", "\\@llcorner", true);
d(f, w, Ge, "\u2518", "\\@lrcorner", true);
d(f, w, x, "\u2266", "\\leqq", true);
d(f, w, x, "\u2A7D", "\\leqslant", true);
d(f, w, x, "\u2A95", "\\eqslantless", true);
d(f, w, x, "\u2272", "\\lesssim", true);
d(f, w, x, "\u2A85", "\\lessapprox", true);
d(f, w, x, "\u224A", "\\approxeq", true);
d(f, w, q, "\u22D6", "\\lessdot");
d(f, w, x, "\u22D8", "\\lll", true);
d(f, w, x, "\u2276", "\\lessgtr", true);
d(f, w, x, "\u22DA", "\\lesseqgtr", true);
d(f, w, x, "\u2A8B", "\\lesseqqgtr", true);
d(f, w, x, "\u2251", "\\doteqdot");
d(f, w, x, "\u2253", "\\risingdotseq", true);
d(f, w, x, "\u2252", "\\fallingdotseq", true);
d(f, w, x, "\u223D", "\\backsim", true);
d(f, w, x, "\u22CD", "\\backsimeq", true);
d(f, w, x, "\u2AC5", "\\subseteqq", true);
d(f, w, x, "\u22D0", "\\Subset", true);
d(f, w, x, "\u228F", "\\sqsubset", true);
d(f, w, x, "\u227C", "\\preccurlyeq", true);
d(f, w, x, "\u22DE", "\\curlyeqprec", true);
d(f, w, x, "\u227E", "\\precsim", true);
d(f, w, x, "\u2AB7", "\\precapprox", true);
d(f, w, x, "\u22B2", "\\vartriangleleft");
d(f, w, x, "\u22B4", "\\trianglelefteq");
d(f, w, x, "\u22A8", "\\vDash", true);
d(f, w, x, "\u22AA", "\\Vvdash", true);
d(f, w, x, "\u2323", "\\smallsmile");
d(f, w, x, "\u2322", "\\smallfrown");
d(f, w, x, "\u224F", "\\bumpeq", true);
d(f, w, x, "\u224E", "\\Bumpeq", true);
d(f, w, x, "\u2267", "\\geqq", true);
d(f, w, x, "\u2A7E", "\\geqslant", true);
d(f, w, x, "\u2A96", "\\eqslantgtr", true);
d(f, w, x, "\u2273", "\\gtrsim", true);
d(f, w, x, "\u2A86", "\\gtrapprox", true);
d(f, w, q, "\u22D7", "\\gtrdot");
d(f, w, x, "\u22D9", "\\ggg", true);
d(f, w, x, "\u2277", "\\gtrless", true);
d(f, w, x, "\u22DB", "\\gtreqless", true);
d(f, w, x, "\u2A8C", "\\gtreqqless", true);
d(f, w, x, "\u2256", "\\eqcirc", true);
d(f, w, x, "\u2257", "\\circeq", true);
d(f, w, x, "\u225C", "\\triangleq", true);
d(f, w, x, "\u223C", "\\thicksim");
d(f, w, x, "\u2248", "\\thickapprox");
d(f, w, x, "\u2AC6", "\\supseteqq", true);
d(f, w, x, "\u22D1", "\\Supset", true);
d(f, w, x, "\u2290", "\\sqsupset", true);
d(f, w, x, "\u227D", "\\succcurlyeq", true);
d(f, w, x, "\u22DF", "\\curlyeqsucc", true);
d(f, w, x, "\u227F", "\\succsim", true);
d(f, w, x, "\u2AB8", "\\succapprox", true);
d(f, w, x, "\u22B3", "\\vartriangleright");
d(f, w, x, "\u22B5", "\\trianglerighteq");
d(f, w, x, "\u22A9", "\\Vdash", true);
d(f, w, x, "\u2223", "\\shortmid");
d(f, w, x, "\u2225", "\\shortparallel");
d(f, w, x, "\u226C", "\\between", true);
d(f, w, x, "\u22D4", "\\pitchfork", true);
d(f, w, x, "\u221D", "\\varpropto");
d(f, w, x, "\u25C0", "\\blacktriangleleft");
d(f, w, x, "\u2234", "\\therefore", true);
d(f, w, x, "\u220D", "\\backepsilon");
d(f, w, x, "\u25B6", "\\blacktriangleright");
d(f, w, x, "\u2235", "\\because", true);
d(f, w, x, "\u22D8", "\\llless");
d(f, w, x, "\u22D9", "\\gggtr");
d(f, w, q, "\u22B2", "\\lhd");
d(f, w, q, "\u22B3", "\\rhd");
d(f, w, x, "\u2242", "\\eqsim", true);
d(f, m, x, "\u22C8", "\\Join");
d(f, w, x, "\u2251", "\\Doteq", true);
d(f, w, q, "\u2214", "\\dotplus", true);
d(f, w, q, "\u2216", "\\smallsetminus");
d(f, w, q, "\u22D2", "\\Cap", true);
d(f, w, q, "\u22D3", "\\Cup", true);
d(f, w, q, "\u2A5E", "\\doublebarwedge", true);
d(f, w, q, "\u229F", "\\boxminus", true);
d(f, w, q, "\u229E", "\\boxplus", true);
d(f, w, q, "\u22C7", "\\divideontimes", true);
d(f, w, q, "\u22C9", "\\ltimes", true);
d(f, w, q, "\u22CA", "\\rtimes", true);
d(f, w, q, "\u22CB", "\\leftthreetimes", true);
d(f, w, q, "\u22CC", "\\rightthreetimes", true);
d(f, w, q, "\u22CF", "\\curlywedge", true);
d(f, w, q, "\u22CE", "\\curlyvee", true);
d(f, w, q, "\u229D", "\\circleddash", true);
d(f, w, q, "\u229B", "\\circledast", true);
d(f, w, q, "\u22C5", "\\centerdot");
d(f, w, q, "\u22BA", "\\intercal", true);
d(f, w, q, "\u22D2", "\\doublecap");
d(f, w, q, "\u22D3", "\\doublecup");
d(f, w, q, "\u22A0", "\\boxtimes", true);
d(f, w, x, "\u21E2", "\\dashrightarrow", true);
d(f, w, x, "\u21E0", "\\dashleftarrow", true);
d(f, w, x, "\u21C7", "\\leftleftarrows", true);
d(f, w, x, "\u21C6", "\\leftrightarrows", true);
d(f, w, x, "\u21DA", "\\Lleftarrow", true);
d(f, w, x, "\u219E", "\\twoheadleftarrow", true);
d(f, w, x, "\u21A2", "\\leftarrowtail", true);
d(f, w, x, "\u21AB", "\\looparrowleft", true);
d(f, w, x, "\u21CB", "\\leftrightharpoons", true);
d(f, w, x, "\u21B6", "\\curvearrowleft", true);
d(f, w, x, "\u21BA", "\\circlearrowleft", true);
d(f, w, x, "\u21B0", "\\Lsh", true);
d(f, w, x, "\u21C8", "\\upuparrows", true);
d(f, w, x, "\u21BF", "\\upharpoonleft", true);
d(f, w, x, "\u21C3", "\\downharpoonleft", true);
d(f, m, x, "\u22B6", "\\origof", true);
d(f, m, x, "\u22B7", "\\imageof", true);
d(f, w, x, "\u22B8", "\\multimap", true);
d(f, w, x, "\u21AD", "\\leftrightsquigarrow", true);
d(f, w, x, "\u21C9", "\\rightrightarrows", true);
d(f, w, x, "\u21C4", "\\rightleftarrows", true);
d(f, w, x, "\u21A0", "\\twoheadrightarrow", true);
d(f, w, x, "\u21A3", "\\rightarrowtail", true);
d(f, w, x, "\u21AC", "\\looparrowright", true);
d(f, w, x, "\u21B7", "\\curvearrowright", true);
d(f, w, x, "\u21BB", "\\circlearrowright", true);
d(f, w, x, "\u21B1", "\\Rsh", true);
d(f, w, x, "\u21CA", "\\downdownarrows", true);
d(f, w, x, "\u21BE", "\\upharpoonright", true);
d(f, w, x, "\u21C2", "\\downharpoonright", true);
d(f, w, x, "\u21DD", "\\rightsquigarrow", true);
d(f, w, x, "\u21DD", "\\leadsto");
d(f, w, x, "\u21DB", "\\Rrightarrow", true);
d(f, w, x, "\u21BE", "\\restriction");
d(f, m, k, "\u2018", "`");
d(f, m, k, "$", "\\$");
d(z, m, k, "$", "\\$");
d(z, m, k, "$", "\\textdollar");
d(f, m, k, "%", "\\%");
d(z, m, k, "%", "\\%");
d(f, m, k, "_", "\\_");
d(z, m, k, "_", "\\_");
d(z, m, k, "_", "\\textunderscore");
d(f, m, k, "\u2220", "\\angle", true);
d(f, m, k, "\u221E", "\\infty", true);
d(f, m, k, "\u2032", "\\prime");
d(f, m, k, "\u25B3", "\\triangle");
d(f, m, k, "\u0393", "\\Gamma", true);
d(f, m, k, "\u0394", "\\Delta", true);
d(f, m, k, "\u0398", "\\Theta", true);
d(f, m, k, "\u039B", "\\Lambda", true);
d(f, m, k, "\u039E", "\\Xi", true);
d(f, m, k, "\u03A0", "\\Pi", true);
d(f, m, k, "\u03A3", "\\Sigma", true);
d(f, m, k, "\u03A5", "\\Upsilon", true);
d(f, m, k, "\u03A6", "\\Phi", true);
d(f, m, k, "\u03A8", "\\Psi", true);
d(f, m, k, "\u03A9", "\\Omega", true);
d(f, m, k, "A", "\u0391");
d(f, m, k, "B", "\u0392");
d(f, m, k, "E", "\u0395");
d(f, m, k, "Z", "\u0396");
d(f, m, k, "H", "\u0397");
d(f, m, k, "I", "\u0399");
d(f, m, k, "K", "\u039A");
d(f, m, k, "M", "\u039C");
d(f, m, k, "N", "\u039D");
d(f, m, k, "O", "\u039F");
d(f, m, k, "P", "\u03A1");
d(f, m, k, "T", "\u03A4");
d(f, m, k, "X", "\u03A7");
d(f, m, k, "\xAC", "\\neg", true);
d(f, m, k, "\xAC", "\\lnot");
d(f, m, k, "\u22A4", "\\top");
d(f, m, k, "\u22A5", "\\bot");
d(f, m, k, "\u2205", "\\emptyset");
d(f, w, k, "\u2205", "\\varnothing");
d(f, m, W, "\u03B1", "\\alpha", true);
d(f, m, W, "\u03B2", "\\beta", true);
d(f, m, W, "\u03B3", "\\gamma", true);
d(f, m, W, "\u03B4", "\\delta", true);
d(f, m, W, "\u03F5", "\\epsilon", true);
d(f, m, W, "\u03B6", "\\zeta", true);
d(f, m, W, "\u03B7", "\\eta", true);
d(f, m, W, "\u03B8", "\\theta", true);
d(f, m, W, "\u03B9", "\\iota", true);
d(f, m, W, "\u03BA", "\\kappa", true);
d(f, m, W, "\u03BB", "\\lambda", true);
d(f, m, W, "\u03BC", "\\mu", true);
d(f, m, W, "\u03BD", "\\nu", true);
d(f, m, W, "\u03BE", "\\xi", true);
d(f, m, W, "\u03BF", "\\omicron", true);
d(f, m, W, "\u03C0", "\\pi", true);
d(f, m, W, "\u03C1", "\\rho", true);
d(f, m, W, "\u03C3", "\\sigma", true);
d(f, m, W, "\u03C4", "\\tau", true);
d(f, m, W, "\u03C5", "\\upsilon", true);
d(f, m, W, "\u03D5", "\\phi", true);
d(f, m, W, "\u03C7", "\\chi", true);
d(f, m, W, "\u03C8", "\\psi", true);
d(f, m, W, "\u03C9", "\\omega", true);
d(f, m, W, "\u03B5", "\\varepsilon", true);
d(f, m, W, "\u03D1", "\\vartheta", true);
d(f, m, W, "\u03D6", "\\varpi", true);
d(f, m, W, "\u03F1", "\\varrho", true);
d(f, m, W, "\u03C2", "\\varsigma", true);
d(f, m, W, "\u03C6", "\\varphi", true);
d(f, m, q, "\u2217", "*", true);
d(f, m, q, "+", "+");
d(f, m, q, "\u2212", "-", true);
d(f, m, q, "\u22C5", "\\cdot", true);
d(f, m, q, "\u2218", "\\circ", true);
d(f, m, q, "\xF7", "\\div", true);
d(f, m, q, "\xB1", "\\pm", true);
d(f, m, q, "\xD7", "\\times", true);
d(f, m, q, "\u2229", "\\cap", true);
d(f, m, q, "\u222A", "\\cup", true);
d(f, m, q, "\u2216", "\\setminus", true);
d(f, m, q, "\u2227", "\\land");
d(f, m, q, "\u2228", "\\lor");
d(f, m, q, "\u2227", "\\wedge", true);
d(f, m, q, "\u2228", "\\vee", true);
d(f, m, k, "\u221A", "\\surd");
d(f, m, ct, "\u27E8", "\\langle", true);
d(f, m, ct, "\u2223", "\\lvert");
d(f, m, ct, "\u2225", "\\lVert");
d(f, m, Ge, "?", "?");
d(f, m, Ge, "!", "!");
d(f, m, Ge, "\u27E9", "\\rangle", true);
d(f, m, Ge, "\u2223", "\\rvert");
d(f, m, Ge, "\u2225", "\\rVert");
d(f, m, x, "=", "=");
d(f, m, x, ":", ":");
d(f, m, x, "\u2248", "\\approx", true);
d(f, m, x, "\u2245", "\\cong", true);
d(f, m, x, "\u2265", "\\ge");
d(f, m, x, "\u2265", "\\geq", true);
d(f, m, x, "\u2190", "\\gets");
d(f, m, x, ">", "\\gt", true);
d(f, m, x, "\u2208", "\\in", true);
d(f, m, x, "\uE020", "\\@not");
d(f, m, x, "\u2282", "\\subset", true);
d(f, m, x, "\u2283", "\\supset", true);
d(f, m, x, "\u2286", "\\subseteq", true);
d(f, m, x, "\u2287", "\\supseteq", true);
d(f, w, x, "\u2288", "\\nsubseteq", true);
d(f, w, x, "\u2289", "\\nsupseteq", true);
d(f, m, x, "\u22A8", "\\models");
d(f, m, x, "\u2190", "\\leftarrow", true);
d(f, m, x, "\u2264", "\\le");
d(f, m, x, "\u2264", "\\leq", true);
d(f, m, x, "<", "\\lt", true);
d(f, m, x, "\u2192", "\\rightarrow", true);
d(f, m, x, "\u2192", "\\to");
d(f, w, x, "\u2271", "\\ngeq", true);
d(f, w, x, "\u2270", "\\nleq", true);
d(f, m, ir, "\xA0", "\\ ");
d(f, m, ir, "\xA0", "\\space");
d(f, m, ir, "\xA0", "\\nobreakspace");
d(z, m, ir, "\xA0", "\\ ");
d(z, m, ir, "\xA0", " ");
d(z, m, ir, "\xA0", "\\space");
d(z, m, ir, "\xA0", "\\nobreakspace");
d(f, m, ir, "", "\\nobreak");
d(f, m, ir, "", "\\allowbreak");
d(f, m, si, ",", ",");
d(f, m, si, ";", ";");
d(f, w, q, "\u22BC", "\\barwedge", true);
d(f, w, q, "\u22BB", "\\veebar", true);
d(f, m, q, "\u2299", "\\odot", true);
d(f, m, q, "\u2295", "\\oplus", true);
d(f, m, q, "\u2297", "\\otimes", true);
d(f, m, k, "\u2202", "\\partial", true);
d(f, m, q, "\u2298", "\\oslash", true);
d(f, w, q, "\u229A", "\\circledcirc", true);
d(f, w, q, "\u22A1", "\\boxdot", true);
d(f, m, q, "\u25B3", "\\bigtriangleup");
d(f, m, q, "\u25BD", "\\bigtriangledown");
d(f, m, q, "\u2020", "\\dagger");
d(f, m, q, "\u22C4", "\\diamond");
d(f, m, q, "\u22C6", "\\star");
d(f, m, q, "\u25C3", "\\triangleleft");
d(f, m, q, "\u25B9", "\\triangleright");
d(f, m, ct, "{", "\\{");
d(z, m, k, "{", "\\{");
d(z, m, k, "{", "\\textbraceleft");
d(f, m, Ge, "}", "\\}");
d(z, m, k, "}", "\\}");
d(z, m, k, "}", "\\textbraceright");
d(f, m, ct, "{", "\\lbrace");
d(f, m, Ge, "}", "\\rbrace");
d(f, m, ct, "[", "\\lbrack", true);
d(z, m, k, "[", "\\lbrack", true);
d(f, m, Ge, "]", "\\rbrack", true);
d(z, m, k, "]", "\\rbrack", true);
d(f, m, ct, "(", "\\lparen", true);
d(f, m, Ge, ")", "\\rparen", true);
d(z, m, k, "<", "\\textless", true);
d(z, m, k, ">", "\\textgreater", true);
d(f, m, ct, "\u230A", "\\lfloor", true);
d(f, m, Ge, "\u230B", "\\rfloor", true);
d(f, m, ct, "\u2308", "\\lceil", true);
d(f, m, Ge, "\u2309", "\\rceil", true);
d(f, m, k, "\\", "\\backslash");
d(f, m, k, "\u2223", "|");
d(f, m, k, "\u2223", "\\vert");
d(z, m, k, "|", "\\textbar", true);
d(f, m, k, "\u2225", "\\|");
d(f, m, k, "\u2225", "\\Vert");
d(z, m, k, "\u2225", "\\textbardbl");
d(z, m, k, "~", "\\textasciitilde");
d(z, m, k, "\\", "\\textbackslash");
d(z, m, k, "^", "\\textasciicircum");
d(f, m, x, "\u2191", "\\uparrow", true);
d(f, m, x, "\u21D1", "\\Uparrow", true);
d(f, m, x, "\u2193", "\\downarrow", true);
d(f, m, x, "\u21D3", "\\Downarrow", true);
d(f, m, x, "\u2195", "\\updownarrow", true);
d(f, m, x, "\u21D5", "\\Updownarrow", true);
d(f, m, Ce, "\u2210", "\\coprod");
d(f, m, Ce, "\u22C1", "\\bigvee");
d(f, m, Ce, "\u22C0", "\\bigwedge");
d(f, m, Ce, "\u2A04", "\\biguplus");
d(f, m, Ce, "\u22C2", "\\bigcap");
d(f, m, Ce, "\u22C3", "\\bigcup");
d(f, m, Ce, "\u222B", "\\int");
d(f, m, Ce, "\u222B", "\\intop");
d(f, m, Ce, "\u222C", "\\iint");
d(f, m, Ce, "\u222D", "\\iiint");
d(f, m, Ce, "\u220F", "\\prod");
d(f, m, Ce, "\u2211", "\\sum");
d(f, m, Ce, "\u2A02", "\\bigotimes");
d(f, m, Ce, "\u2A01", "\\bigoplus");
d(f, m, Ce, "\u2A00", "\\bigodot");
d(f, m, Ce, "\u222E", "\\oint");
d(f, m, Ce, "\u222F", "\\oiint");
d(f, m, Ce, "\u2230", "\\oiiint");
d(f, m, Ce, "\u2A06", "\\bigsqcup");
d(f, m, Ce, "\u222B", "\\smallint");
d(z, m, Tn, "\u2026", "\\textellipsis");
d(f, m, Tn, "\u2026", "\\mathellipsis");
d(z, m, Tn, "\u2026", "\\ldots", true);
d(f, m, Tn, "\u2026", "\\ldots", true);
d(f, m, Tn, "\u22EF", "\\@cdots", true);
d(f, m, Tn, "\u22F1", "\\ddots", true);
d(f, m, k, "\u22EE", "\\varvdots");
d(z, m, k, "\u22EE", "\\varvdots");
d(f, m, me, "\u02CA", "\\acute");
d(f, m, me, "\u02CB", "\\grave");
d(f, m, me, "\xA8", "\\ddot");
d(f, m, me, "~", "\\tilde");
d(f, m, me, "\u02C9", "\\bar");
d(f, m, me, "\u02D8", "\\breve");
d(f, m, me, "\u02C7", "\\check");
d(f, m, me, "^", "\\hat");
d(f, m, me, "\u20D7", "\\vec");
d(f, m, me, "\u02D9", "\\dot");
d(f, m, me, "\u02DA", "\\mathring");
d(f, m, W, "\uE131", "\\@imath");
d(f, m, W, "\uE237", "\\@jmath");
d(f, m, k, "\u0131", "\u0131");
d(f, m, k, "\u0237", "\u0237");
d(z, m, k, "\u0131", "\\i", true);
d(z, m, k, "\u0237", "\\j", true);
d(z, m, k, "\xDF", "\\ss", true);
d(z, m, k, "\xE6", "\\ae", true);
d(z, m, k, "\u0153", "\\oe", true);
d(z, m, k, "\xF8", "\\o", true);
d(z, m, k, "\xC6", "\\AE", true);
d(z, m, k, "\u0152", "\\OE", true);
d(z, m, k, "\xD8", "\\O", true);
d(z, m, me, "\u02CA", "\\'");
d(z, m, me, "\u02CB", "\\`");
d(z, m, me, "\u02C6", "\\^");
d(z, m, me, "\u02DC", "\\~");
d(z, m, me, "\u02C9", "\\=");
d(z, m, me, "\u02D8", "\\u");
d(z, m, me, "\u02D9", "\\.");
d(z, m, me, "\xB8", "\\c");
d(z, m, me, "\u02DA", "\\r");
d(z, m, me, "\u02C7", "\\v");
d(z, m, me, "\xA8", '\\"');
d(z, m, me, "\u02DD", "\\H");
d(z, m, me, "\u25EF", "\\textcircled");
var Yd = { "--": true, "---": true, "``": true, "''": true };
d(z, m, k, "\u2013", "--", true);
d(z, m, k, "\u2013", "\\textendash");
d(z, m, k, "\u2014", "---", true);
d(z, m, k, "\u2014", "\\textemdash");
d(z, m, k, "\u2018", "`", true);
d(z, m, k, "\u2018", "\\textquoteleft");
d(z, m, k, "\u2019", "'", true);
d(z, m, k, "\u2019", "\\textquoteright");
d(z, m, k, "\u201C", "``", true);
d(z, m, k, "\u201C", "\\textquotedblleft");
d(z, m, k, "\u201D", "''", true);
d(z, m, k, "\u201D", "\\textquotedblright");
d(f, m, k, "\xB0", "\\degree", true);
d(z, m, k, "\xB0", "\\degree");
d(z, m, k, "\xB0", "\\textdegree", true);
d(f, m, k, "\xA3", "\\pounds");
d(f, m, k, "\xA3", "\\mathsterling", true);
d(z, m, k, "\xA3", "\\pounds");
d(z, m, k, "\xA3", "\\textsterling", true);
d(f, w, k, "\u2720", "\\maltese");
d(z, w, k, "\u2720", "\\maltese");
var Kl = '0123456789/@."';
for (var ha = 0; ha < Kl.length; ha++) {
  var Yl = Kl.charAt(ha);
  d(f, m, k, Yl, Yl);
}
var Xl = '0123456789!@*()-=+";:?/.,';
for (var fa = 0; fa < Xl.length; fa++) {
  var Jl = Xl.charAt(fa);
  d(z, m, k, Jl, Jl);
}
var vs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
for (var pa = 0; pa < vs.length; pa++) {
  var xi = vs.charAt(pa);
  d(f, m, W, xi, xi), d(z, m, k, xi, xi);
}
d(f, w, k, "C", "\u2102");
d(z, w, k, "C", "\u2102");
d(f, w, k, "H", "\u210D");
d(z, w, k, "H", "\u210D");
d(f, w, k, "N", "\u2115");
d(z, w, k, "N", "\u2115");
d(f, w, k, "P", "\u2119");
d(z, w, k, "P", "\u2119");
d(f, w, k, "Q", "\u211A");
d(z, w, k, "Q", "\u211A");
d(f, w, k, "R", "\u211D");
d(z, w, k, "R", "\u211D");
d(f, w, k, "Z", "\u2124");
d(z, w, k, "Z", "\u2124");
d(f, m, W, "h", "\u210E");
d(z, m, W, "h", "\u210E");
var U;
for (var We = 0; We < vs.length; We++) {
  var we = vs.charAt(We);
  U = String.fromCharCode(55349, 56320 + We), d(f, m, W, we, U), d(z, m, k, we, U), U = String.fromCharCode(55349, 56372 + We), d(f, m, W, we, U), d(z, m, k, we, U), U = String.fromCharCode(55349, 56424 + We), d(f, m, W, we, U), d(z, m, k, we, U), U = String.fromCharCode(55349, 56580 + We), d(f, m, W, we, U), d(z, m, k, we, U), U = String.fromCharCode(55349, 56684 + We), d(f, m, W, we, U), d(z, m, k, we, U), U = String.fromCharCode(55349, 56736 + We), d(f, m, W, we, U), d(z, m, k, we, U), U = String.fromCharCode(55349, 56788 + We), d(f, m, W, we, U), d(z, m, k, we, U), U = String.fromCharCode(55349, 56840 + We), d(f, m, W, we, U), d(z, m, k, we, U), U = String.fromCharCode(55349, 56944 + We), d(f, m, W, we, U), d(z, m, k, we, U), We < 26 && (U = String.fromCharCode(55349, 56632 + We), d(f, m, W, we, U), d(z, m, k, we, U), U = String.fromCharCode(55349, 56476 + We), d(f, m, W, we, U), d(z, m, k, we, U));
}
U = "\u{1D55C}";
d(f, m, W, "k", U);
d(z, m, k, "k", U);
for (var Pr = 0; Pr < 10; Pr++) {
  var ur = Pr.toString();
  U = String.fromCharCode(55349, 57294 + Pr), d(f, m, W, ur, U), d(z, m, k, ur, U), U = String.fromCharCode(55349, 57314 + Pr), d(f, m, W, ur, U), d(z, m, k, ur, U), U = String.fromCharCode(55349, 57324 + Pr), d(f, m, W, ur, U), d(z, m, k, ur, U), U = String.fromCharCode(55349, 57334 + Pr), d(f, m, W, ur, U), d(z, m, k, ur, U);
}
var p0 = "\xD0\xDE\xFE";
for (var ma = 0; ma < p0.length; ma++) {
  var Si = p0.charAt(ma);
  d(f, m, W, Si, Si), d(z, m, k, Si, Si);
}
var m0 = { mathClass: "mathbf", textClass: "textbf", font: "Main-Bold" }, Zl = { mathClass: "mathnormal", textClass: "textit", font: "Math-Italic" }, Ql = { mathClass: "boldsymbol", textClass: "boldsymbol", font: "Main-BoldItalic" }, M6 = { mathClass: "mathscr", textClass: "textscr", font: "Script-Regular" }, jr = { mathClass: "", textClass: "", font: "" }, eu = { mathClass: "mathfrak", textClass: "textfrak", font: "Fraktur-Regular" }, tu = { mathClass: "mathbb", textClass: "textbb", font: "AMS-Regular" }, ru = { mathClass: "mathboldfrak", textClass: "textboldfrak", font: "Fraktur-Regular" }, g0 = { mathClass: "mathsf", textClass: "textsf", font: "SansSerif-Regular" }, v0 = { mathClass: "mathboldsf", textClass: "textboldsf", font: "SansSerif-Bold" }, nu = { mathClass: "mathitsf", textClass: "textitsf", font: "SansSerif-Italic" }, b0 = { mathClass: "mathtt", textClass: "texttt", font: "Typewriter-Regular" }, iu = [m0, m0, Zl, Zl, Ql, Ql, M6, jr, jr, jr, eu, eu, tu, tu, ru, ru, g0, g0, v0, v0, nu, nu, jr, jr, b0, b0], C6 = [m0, jr, g0, v0, b0], E6 = (t9) => {
  var e = t9.charCodeAt(0), r = t9.charCodeAt(1), n = (e - 55296) * 1024 + (r - 56320) + 65536;
  if (119808 <= n && n < 120484) {
    var i = Math.floor((n - 119808) / 26);
    return iu[i];
  } else if (120782 <= n && n <= 120831) {
    var s = Math.floor((n - 120782) / 10);
    return C6[s];
  } else {
    if (n === 120485 || n === 120486) return iu[0];
    if (120486 < n && n < 120782) return jr;
    throw new N("Unsupported character: " + t9);
  }
}, Os = function(e, r, n) {
  if (fe[n][e]) {
    var i = fe[n][e].replace;
    i && (e = i);
  }
  return { value: e, metrics: vo(e, r, n) };
}, Ue = function(e, r, n, i, s) {
  var a = Os(e, r, n), o = a.metrics;
  e = a.value;
  var l;
  if (o) {
    var u = o.italic;
    (n === "text" || i && i.font === "mathit") && (u = 0), l = new ut(e, o.height, o.depth, u, o.skew, o.width, s);
  } else typeof console < "u" && console.warn("No character metrics " + ("for '" + e + "' in style '" + r + "' and mode '" + n + "'")), l = new ut(e, 0, 0, 0, 0, 0, s);
  if (i) {
    l.maxFontSize = i.sizeMultiplier, i.style.isTight() && l.classes.push("mtight");
    var c = i.getColor();
    c && (l.style.color = c);
  }
  return l;
}, bo = function(e, r, n, i) {
  return i === void 0 && (i = []), n.font === "boldsymbol" && Os(e, "Main-Bold", r).metrics ? Ue(e, "Main-Bold", r, n, i.concat(["mathbf"])) : e === "\\" || fe[r][e].font === "main" ? Ue(e, "Main-Regular", r, n, i) : Ue(e, "AMS-Regular", r, n, i.concat(["amsrm"]));
}, L6 = function(e, r, n) {
  return n !== "textord" && Os(e, "Math-BoldItalic", r).metrics ? { fontName: "Math-BoldItalic", fontClass: "boldsymbol" } : { fontName: "Main-Bold", fontClass: "mathbf" };
}, Ds = function(e, r, n) {
  var i = e.mode, s = e.text, a = ["mord"], { font: o, fontFamily: l, fontWeight: u, fontShape: c } = r, h = i === "math" || i === "text" && !!o, p = h ? o : l, g = "", y = "";
  if (s.charCodeAt(0) === 55349) {
    var S = E6(s);
    g = S.font, y = S[i + "Class"];
  }
  if (g) return Ue(s, g, i, r, a.concat(y));
  if (p) {
    var A, T;
    if (p === "boldsymbol") {
      var L = L6(s, i, n);
      A = L.fontName, T = [L.fontClass];
    } else h ? (A = y0[o].fontName, T = [o]) : (A = ki(l, u, c), T = [l, u, c]);
    if (Os(s, A, i).metrics) return Ue(s, A, i, r, a.concat(T));
    if (Yd.hasOwnProperty(s) && A.slice(0, 10) === "Typewriter") {
      for (var C = [], b = 0; b < s.length; b++) C.push(Ue(s[b], A, i, r, a.concat(T)));
      return sr(C);
    }
  }
  if (n === "mathord") return Ue(s, "Math-Italic", i, r, a.concat(["mathnormal"]));
  if (n === "textord") {
    var R = fe[i][s] && fe[i][s].font;
    if (R === "ams") {
      var M = ki("amsrm", u, c);
      return Ue(s, M, i, r, a.concat("amsrm", u, c));
    } else if (R === "main" || !R) {
      var D = ki("textrm", u, c);
      return Ue(s, D, i, r, a.concat(u, c));
    } else {
      var F = ki(R, u, c);
      return Ue(s, F, i, r, a.concat(F, u, c));
    }
  } else throw new Error("unexpected type: " + n + " in makeOrd");
}, z6 = (t9, e) => {
  if (kr(t9.classes) !== kr(e.classes) || t9.skew !== e.skew || t9.maxFontSize !== e.maxFontSize || t9.italic !== 0 && t9.hasClass("mathnormal")) return false;
  if (t9.classes.length === 1) {
    var r = t9.classes[0];
    if (r === "mbin" || r === "mord") return false;
  }
  for (var n of Object.keys(t9.style)) if (t9.style[n] !== e.style[n]) return false;
  for (var i of Object.keys(e.style)) if (t9.style[i] !== e.style[i]) return false;
  return true;
}, Xd = (t9) => {
  for (var e = 0; e < t9.length - 1; e++) {
    var r = t9[e], n = t9[e + 1];
    r instanceof ut && n instanceof ut && z6(r, n) && (r.text += n.text, r.height = Math.max(r.height, n.height), r.depth = Math.max(r.depth, n.depth), r.italic = n.italic, t9.splice(e + 1, 1), e--);
  }
  return t9;
}, yo = function(e) {
  for (var r = 0, n = 0, i = 0, s = 0; s < e.children.length; s++) {
    var a = e.children[s];
    a.height > r && (r = a.height), a.depth > n && (n = a.depth), a.maxFontSize > i && (i = a.maxFontSize);
  }
  e.height = r, e.depth = n, e.maxFontSize = i;
}, O = function(e, r, n, i) {
  var s = new An(e, r, n, i);
  return yo(s), s;
}, Tr = (t9, e, r, n) => new An(t9, e, r, n), xn = function(e, r, n) {
  var i = O([e], [], r);
  return i.height = Math.max(n || r.fontMetrics().defaultRuleThickness, r.minRuleThickness), i.style.borderBottomWidth = H(i.height), i.maxFontSize = 1, i;
}, R6 = function(e, r, n, i) {
  var s = new Rs(e, r, n, i);
  return yo(s), s;
}, sr = function(e) {
  var r = new kn(e);
  return yo(r), r;
}, Sn = function(e, r) {
  return e instanceof kn ? O([], [e], r) : e;
}, O6 = function(e) {
  if (e.positionType === "individualShift") {
    for (var r = e.children, n = [r[0]], i = -r[0].shift - r[0].elem.depth, s = i, a = 1; a < r.length; a++) {
      var o = -r[a].shift - s - r[a].elem.depth, l = o - (r[a - 1].elem.height + r[a - 1].elem.depth);
      s = s + o, n.push({ type: "kern", size: l }), n.push(r[a]);
    }
    return { children: n, depth: i };
  }
  var u;
  if (e.positionType === "top") {
    for (var c = e.positionData, h = 0; h < e.children.length; h++) {
      var p = e.children[h];
      c -= p.type === "kern" ? p.size : p.elem.height + p.elem.depth;
    }
    u = c;
  } else if (e.positionType === "bottom") u = -e.positionData;
  else {
    var g = e.children[0];
    if (g.type !== "elem") throw new Error('First child must have type "elem".');
    if (e.positionType === "shift") u = -g.elem.depth - e.positionData;
    else if (e.positionType === "firstBaseline") u = -g.elem.depth;
    else throw new Error("Invalid positionType " + e.positionType + ".");
  }
  return { children: e.children, depth: u };
}, ne = function(e, r) {
  for (var { children: n, depth: i } = O6(e), s = 0, a = 0; a < n.length; a++) {
    var o = n[a];
    if (o.type === "elem") {
      var l = o.elem;
      s = Math.max(s, l.maxFontSize, l.height);
    }
  }
  s += 2;
  var u = O(["pstrut"], []);
  u.style.height = H(s);
  for (var c = [], h = i, p = i, g = i, y = 0; y < n.length; y++) {
    var S = n[y];
    if (S.type === "kern") g += S.size;
    else {
      var A = S.elem, T = S.wrapperClasses || [], L = S.wrapperStyle || {}, C = O(T, [u, A], void 0, L);
      C.style.top = H(-s - g - A.depth), S.marginLeft && (C.style.marginLeft = S.marginLeft), S.marginRight && (C.style.marginRight = S.marginRight), c.push(C), g += A.height + A.depth;
    }
    h = Math.min(h, g), p = Math.max(p, g);
  }
  var b = O(["vlist"], c);
  b.style.height = H(p);
  var R;
  if (h < 0) {
    var M = O([], []), D = O(["vlist"], [M]);
    D.style.height = H(-h);
    var F = O(["vlist-s"], [new ut("\u200B")]);
    R = [O(["vlist-r"], [b, F]), O(["vlist-r"], [D])];
  } else R = [O(["vlist-r"], [b])];
  var j = O(["vlist-t"], R);
  return R.length === 2 && j.classes.push("vlist-t2"), j.height = p, j.depth = -h, j;
}, Jd = (t9, e) => {
  var r = O(["mspace"], [], e), n = be(t9, e);
  return r.style.marginRight = H(n), r;
}, ki = (t9, e, r) => {
  var n, i;
  switch (t9) {
    case "amsrm":
      n = "AMS";
      break;
    case "textrm":
      n = "Main";
      break;
    case "textsf":
      n = "SansSerif";
      break;
    case "texttt":
      n = "Typewriter";
      break;
    default:
      n = t9;
  }
  return e === "textbf" && r === "textit" ? i = "BoldItalic" : e === "textbf" ? i = "Bold" : r === "textit" ? i = "Italic" : i = "Regular", n + "-" + i;
}, y0 = { mathbf: { variant: "bold", fontName: "Main-Bold" }, mathrm: { variant: "normal", fontName: "Main-Regular" }, textit: { variant: "italic", fontName: "Main-Italic" }, mathit: { variant: "italic", fontName: "Main-Italic" }, mathnormal: { variant: "italic", fontName: "Math-Italic" }, mathsfit: { variant: "sans-serif-italic", fontName: "SansSerif-Italic" }, mathbb: { variant: "double-struck", fontName: "AMS-Regular" }, mathcal: { variant: "script", fontName: "Caligraphic-Regular" }, mathfrak: { variant: "fraktur", fontName: "Fraktur-Regular" }, mathscr: { variant: "script", fontName: "Script-Regular" }, mathsf: { variant: "sans-serif", fontName: "SansSerif-Regular" }, mathtt: { variant: "monospace", fontName: "Typewriter-Regular" } }, Zd = { vec: ["vec", 0.471, 0.714], oiintSize1: ["oiintSize1", 0.957, 0.499], oiintSize2: ["oiintSize2", 1.472, 0.659], oiiintSize1: ["oiiintSize1", 1.304, 0.499], oiiintSize2: ["oiiintSize2", 1.98, 0.659] }, Qd = function(e, r) {
  var [n, i, s] = Zd[e], a = new Ar(n), o = new rr([a], { width: H(i), height: H(s), style: "width:" + H(i), viewBox: "0 0 " + 1e3 * i + " " + 1e3 * s, preserveAspectRatio: "xMinYMin" }), l = Tr(["overlay"], [o], r);
  return l.height = s, l.style.height = H(s), l.style.width = H(i), l;
}, ve = { number: 3, unit: "mu" }, qr = { number: 4, unit: "mu" }, Kt = { number: 5, unit: "mu" }, D6 = { mord: { mop: ve, mbin: qr, mrel: Kt, minner: ve }, mop: { mord: ve, mop: ve, mrel: Kt, minner: ve }, mbin: { mord: qr, mop: qr, mopen: qr, minner: qr }, mrel: { mord: Kt, mop: Kt, mopen: Kt, minner: Kt }, mopen: {}, mclose: { mop: ve, mbin: qr, mrel: Kt, minner: ve }, mpunct: { mord: ve, mop: ve, mrel: Kt, mopen: ve, mclose: ve, mpunct: ve, minner: ve }, minner: { mord: ve, mop: ve, mbin: qr, mrel: Kt, mopen: ve, mpunct: ve, minner: ve } }, I6 = { mord: { mop: ve }, mop: { mord: ve, mop: ve }, mbin: {}, mrel: {}, mopen: {}, mclose: { mop: ve }, mpunct: {}, minner: { mop: ve } }, e1 = {}, bs = {}, ys = {};
function P(t9) {
  for (var { type: e, names: r, props: n, handler: i, htmlBuilder: s, mathmlBuilder: a } = t9, o = { type: e, numArgs: n.numArgs, argTypes: n.argTypes, allowedInArgument: !!n.allowedInArgument, allowedInText: !!n.allowedInText, allowedInMath: n.allowedInMath === void 0 ? true : n.allowedInMath, numOptionalArgs: n.numOptionalArgs || 0, infix: !!n.infix, primitive: !!n.primitive, handler: i }, l = 0; l < r.length; ++l) e1[r[l]] = o;
  e && (s && (bs[e] = s), a && (ys[e] = a));
}
function Qr(t9) {
  var { type: e, htmlBuilder: r, mathmlBuilder: n } = t9;
  P({ type: e, names: [], props: { numArgs: 0 }, handler() {
    throw new Error("Should never be called.");
  }, htmlBuilder: r, mathmlBuilder: n });
}
var ws = function(e) {
  return e.type === "ordgroup" && e.body.length === 1 ? e.body[0] : e;
}, Te = function(e) {
  return e.type === "ordgroup" ? e.body : [e];
}, N6 = /* @__PURE__ */ new Set(["leftmost", "mbin", "mopen", "mrel", "mop", "mpunct"]), B6 = /* @__PURE__ */ new Set(["rightmost", "mrel", "mclose", "mpunct"]), H6 = { display: G.DISPLAY, text: G.TEXT, script: G.SCRIPT, scriptscript: G.SCRIPTSCRIPT }, P6 = { mord: "mord", mop: "mop", mbin: "mbin", mrel: "mrel", mopen: "mopen", mclose: "mclose", mpunct: "mpunct", minner: "minner" }, Re = function(e, r, n, i) {
  i === void 0 && (i = [null, null]);
  for (var s = [], a = 0; a < e.length; a++) {
    var o = ie(e[a], r);
    if (o instanceof kn) {
      var l = o.children;
      s.push(...l);
    } else s.push(o);
  }
  if (Xd(s), !n) return s;
  var u = r;
  if (e.length === 1) {
    var c = e[0];
    c.type === "sizing" ? u = r.havingSize(c.size) : c.type === "styling" && (u = r.havingStyle(H6[c.style]));
  }
  var h = O([i[0] || "leftmost"], [], r), p = O([i[1] || "rightmost"], [], r), g = n === "root";
  return w0(s, (y, S) => {
    var A = S.classes[0], T = y.classes[0];
    A === "mbin" && B6.has(T) ? S.classes[0] = "mord" : T === "mbin" && N6.has(A) && (y.classes[0] = "mord");
  }, { node: h }, p, g), w0(s, (y, S) => {
    var A, T, L = S0(S), C = S0(y), b = L && C ? y.hasClass("mtight") ? (A = I6[L]) == null ? void 0 : A[C] : (T = D6[L]) == null ? void 0 : T[C] : null;
    if (b) return Jd(b, u);
  }, { node: h }, p, g), s;
}, w0 = function(e, r, n, i, s) {
  i && e.push(i);
  for (var a = 0; a < e.length; a++) {
    var o = e[a], l = t1(o);
    if (l) {
      w0(l.children, r, n, null, s);
      continue;
    }
    var u = !o.hasClass("mspace");
    if (u) {
      var c = r(o, n.node);
      c && (n.insertAfter ? n.insertAfter(c) : (e.unshift(c), a++));
    }
    u ? n.node = o : s && o.hasClass("newline") && (n.node = O(["leftmost"])), n.insertAfter = /* @__PURE__ */ ((h) => (p) => {
      e.splice(h + 1, 0, p), a++;
    })(a);
  }
  i && e.pop();
}, t1 = function(e) {
  return e instanceof kn || e instanceof Rs || e instanceof An && e.hasClass("enclosing") ? e : null;
}, x0 = function(e, r) {
  var n = t1(e);
  if (n) {
    var i = n.children;
    if (i.length) {
      if (r === "right") return x0(i[i.length - 1], "right");
      if (r === "left") return x0(i[0], "left");
    }
  }
  return e;
}, S0 = function(e, r) {
  if (!e) return null;
  r && (e = x0(e, r));
  var n = e.classes[0];
  return P6[n] || null;
}, Zn = function(e, r) {
  var n = ["nulldelimiter"].concat(e.baseSizingClasses());
  return O(r.concat(n));
}, ie = function(e, r, n) {
  if (!e) return O();
  if (bs[e.type]) {
    var i = bs[e.type](e, r);
    if (n && r.size !== n.size) {
      i = O(r.sizingClasses(n), [i], r);
      var s = r.sizeMultiplier / n.sizeMultiplier;
      i.height *= s, i.depth *= s;
    }
    return i;
  } else throw new N("Got group of unknown type: '" + e.type + "'");
};
function Ai(t9, e) {
  var r = O(["base"], t9, e), n = O(["strut"]);
  return n.style.height = H(r.height + r.depth), r.depth && (n.style.verticalAlign = H(-r.depth)), r.children.unshift(n), r;
}
function k0(t9, e) {
  var r = null;
  t9.length === 1 && t9[0].type === "tag" && (r = t9[0].tag, t9 = t9[0].body);
  var n = Re(t9, e, "root"), i;
  n.length === 2 && n[1].hasClass("tag") && (i = n.pop());
  for (var s = [], a = [], o = 0; o < n.length; o++) if (a.push(n[o]), n[o].hasClass("mbin") || n[o].hasClass("mrel") || n[o].hasClass("allowbreak")) {
    for (var l = false; o < n.length - 1 && n[o + 1].hasClass("mspace") && !n[o + 1].hasClass("newline"); ) o++, a.push(n[o]), n[o].hasClass("nobreak") && (l = true);
    l || (s.push(Ai(a, e)), a = []);
  } else n[o].hasClass("newline") && (a.pop(), a.length > 0 && (s.push(Ai(a, e)), a = []), s.push(n[o]));
  a.length > 0 && s.push(Ai(a, e));
  var u;
  r ? (u = Ai(Re(r, e, true), e), u.classes = ["tag"], s.push(u)) : i && s.push(i);
  var c = O(["katex-html"], s);
  if (c.setAttribute("aria-hidden", "true"), u) {
    var h = u.children[0];
    h.style.height = H(c.height + c.depth), c.depth && (h.style.verticalAlign = H(-c.depth));
  }
  return c;
}
function r1(t9) {
  return new kn(t9);
}
class B {
  constructor(e, r, n) {
    this.type = void 0, this.attributes = void 0, this.children = void 0, this.classes = void 0, this.type = e, this.attributes = {}, this.children = r || [], this.classes = n || [];
  }
  setAttribute(e, r) {
    this.attributes[e] = r;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  toNode() {
    var e = document.createElementNS("http://www.w3.org/1998/Math/MathML", this.type);
    for (var r in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, r) && e.setAttribute(r, this.attributes[r]);
    this.classes.length > 0 && (e.className = kr(this.classes));
    for (var n = 0; n < this.children.length; n++) if (this.children[n] instanceof Me && this.children[n + 1] instanceof Me) {
      for (var i = this.children[n].toText() + this.children[++n].toText(); this.children[n + 1] instanceof Me; ) i += this.children[++n].toText();
      e.appendChild(new Me(i).toNode());
    } else e.appendChild(this.children[n].toNode());
    return e;
  }
  toMarkup() {
    var e = "<" + this.type;
    for (var r in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, r) && (e += " " + r + '="', e += Fe(this.attributes[r]), e += '"');
    this.classes.length > 0 && (e += ' class ="' + Fe(kr(this.classes)) + '"'), e += ">";
    for (var n = 0; n < this.children.length; n++) e += this.children[n].toMarkup();
    return e += "</" + this.type + ">", e;
  }
  toText() {
    return this.children.map((e) => e.toText()).join("");
  }
}
class Me {
  constructor(e) {
    this.text = void 0, this.text = e;
  }
  toNode() {
    return document.createTextNode(this.text);
  }
  toMarkup() {
    return Fe(this.toText());
  }
  toText() {
    return this.text;
  }
}
class n1 {
  constructor(e) {
    this.width = void 0, this.character = void 0, this.width = e, e >= 0.05555 && e <= 0.05556 ? this.character = "\u200A" : e >= 0.1666 && e <= 0.1667 ? this.character = "\u2009" : e >= 0.2222 && e <= 0.2223 ? this.character = "\u2005" : e >= 0.2777 && e <= 0.2778 ? this.character = "\u2005\u200A" : e >= -0.05556 && e <= -0.05555 ? this.character = "\u200A\u2063" : e >= -0.1667 && e <= -0.1666 ? this.character = "\u2009\u2063" : e >= -0.2223 && e <= -0.2222 ? this.character = "\u205F\u2063" : e >= -0.2778 && e <= -0.2777 ? this.character = "\u2005\u2063" : this.character = null;
  }
  toNode() {
    if (this.character) return document.createTextNode(this.character);
    var e = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mspace");
    return e.setAttribute("width", H(this.width)), e;
  }
  toMarkup() {
    return this.character ? "<mtext>" + this.character + "</mtext>" : '<mspace width="' + H(this.width) + '"/>';
  }
  toText() {
    return this.character ? this.character : " ";
  }
}
var q6 = /* @__PURE__ */ new Set(["\\imath", "\\jmath"]), F6 = /* @__PURE__ */ new Set(["mrow", "mtable"]), wt = function(e, r, n) {
  return fe[r][e] && fe[r][e].replace && e.charCodeAt(0) !== 55349 && !(Yd.hasOwnProperty(e) && n && (n.fontFamily && n.fontFamily.slice(4, 6) === "tt" || n.font && n.font.slice(4, 6) === "tt")) && (e = fe[r][e].replace), new Me(e);
}, wo = function(e) {
  return e.length === 1 ? e[0] : new B("mrow", e);
}, $6 = { mathit: "italic", boldsymbol: (t9) => t9.type === "textord" ? "bold" : "bold-italic", mathbf: "bold", mathbb: "double-struck", mathsfit: "sans-serif-italic", mathfrak: "fraktur", mathscr: "script", mathcal: "script", mathsf: "sans-serif", mathtt: "monospace" }, xo = (t9, e) => {
  if (t9.mode === "text") {
    if (e.fontFamily === "texttt") return "monospace";
    if (e.fontFamily === "textsf") return e.fontShape === "textit" && e.fontWeight === "textbf" ? "sans-serif-bold-italic" : e.fontShape === "textit" ? "sans-serif-italic" : e.fontWeight === "textbf" ? "bold-sans-serif" : "sans-serif";
    if (e.fontShape === "textit" && e.fontWeight === "textbf") return "bold-italic";
    if (e.fontShape === "textit") return "italic";
    if (e.fontWeight === "textbf") return "bold";
  }
  var r = e.font;
  if (!r || r === "mathnormal") return null;
  var n = t9.mode, i = $6[r];
  if (i) return typeof i == "function" ? i(t9) : i;
  var s = t9.text;
  if (q6.has(s)) return null;
  if (fe[n][s]) {
    var a = fe[n][s].replace;
    a && (s = a);
  }
  var o = y0[r].fontName;
  return vo(s, o, n) ? y0[r].variant : null;
};
function ga(t9) {
  if (!t9) return false;
  if (t9.type === "mi" && t9.children.length === 1) {
    var e = t9.children[0];
    return e instanceof Me && e.text === ".";
  } else if (t9.type === "mo" && t9.children.length === 1 && t9.getAttribute("separator") === "true" && t9.getAttribute("lspace") === "0em" && t9.getAttribute("rspace") === "0em") {
    var r = t9.children[0];
    return r instanceof Me && r.text === ",";
  } else return false;
}
var dt = function(e, r, n) {
  if (e.length === 1) {
    var i = le(e[0], r);
    return n && i instanceof B && i.type === "mo" && (i.setAttribute("lspace", "0em"), i.setAttribute("rspace", "0em")), [i];
  }
  for (var s = [], a, o = 0; o < e.length; o++) {
    var l = le(e[o], r);
    if (l instanceof B && a instanceof B) {
      if (l.type === "mtext" && a.type === "mtext" && l.getAttribute("mathvariant") === a.getAttribute("mathvariant")) {
        a.children.push(...l.children);
        continue;
      } else if (l.type === "mn" && a.type === "mn") {
        a.children.push(...l.children);
        continue;
      } else if (ga(l) && a.type === "mn") {
        a.children.push(...l.children);
        continue;
      } else if (l.type === "mn" && ga(a)) l.children = [...a.children, ...l.children], s.pop();
      else if ((l.type === "msup" || l.type === "msub") && l.children.length >= 1 && (a.type === "mn" || ga(a))) {
        var u = l.children[0];
        u instanceof B && u.type === "mn" && (u.children = [...a.children, ...u.children], s.pop());
      } else if (a.type === "mi" && a.children.length === 1) {
        var c = a.children[0];
        if (c instanceof Me && c.text === "\u0338" && (l.type === "mo" || l.type === "mi" || l.type === "mn")) {
          var h = l.children[0];
          h instanceof Me && h.text.length > 0 && (h.text = h.text.slice(0, 1) + "\u0338" + h.text.slice(1), s.pop());
        }
      }
    }
    s.push(l), a = l;
  }
  return s;
}, Mr = function(e, r, n) {
  return wo(dt(e, r, n));
}, le = function(e, r) {
  if (!e) return new B("mrow");
  if (ys[e.type]) return ys[e.type](e, r);
  throw new N("Got group of unknown type: '" + e.type + "'");
};
function su(t9, e, r, n, i) {
  var s = dt(t9, r), a;
  s.length === 1 && s[0] instanceof B && F6.has(s[0].type) ? a = s[0] : a = new B("mrow", s);
  var o = new B("annotation", [new Me(e)]);
  o.setAttribute("encoding", "application/x-tex");
  var l = new B("semantics", [a, o]), u = new B("math", [l]);
  u.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML"), n && u.setAttribute("display", "block");
  var c = i ? "katex" : "katex-mathml";
  return O([c], [u]);
}
var j6 = [[1, 1, 1], [2, 1, 1], [3, 1, 1], [4, 2, 1], [5, 2, 1], [6, 3, 1], [7, 4, 2], [8, 6, 3], [9, 7, 6], [10, 8, 7], [11, 10, 9]], au = [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.2, 1.44, 1.728, 2.074, 2.488], ou = function(e, r) {
  return r.size < 2 ? e : j6[e - 1][r.size - 1];
};
class Zt {
  constructor(e) {
    this.style = void 0, this.color = void 0, this.size = void 0, this.textSize = void 0, this.phantom = void 0, this.font = void 0, this.fontFamily = void 0, this.fontWeight = void 0, this.fontShape = void 0, this.sizeMultiplier = void 0, this.maxSize = void 0, this.minRuleThickness = void 0, this._fontMetrics = void 0, this.style = e.style, this.color = e.color, this.size = e.size || Zt.BASESIZE, this.textSize = e.textSize || this.size, this.phantom = !!e.phantom, this.font = e.font || "", this.fontFamily = e.fontFamily || "", this.fontWeight = e.fontWeight || "", this.fontShape = e.fontShape || "", this.sizeMultiplier = au[this.size - 1], this.maxSize = e.maxSize, this.minRuleThickness = e.minRuleThickness, this._fontMetrics = void 0;
  }
  extend(e) {
    var r = { style: this.style, size: this.size, textSize: this.textSize, color: this.color, phantom: this.phantom, font: this.font, fontFamily: this.fontFamily, fontWeight: this.fontWeight, fontShape: this.fontShape, maxSize: this.maxSize, minRuleThickness: this.minRuleThickness };
    return Object.assign(r, e), new Zt(r);
  }
  havingStyle(e) {
    return this.style === e ? this : this.extend({ style: e, size: ou(this.textSize, e) });
  }
  havingCrampedStyle() {
    return this.havingStyle(this.style.cramp());
  }
  havingSize(e) {
    return this.size === e && this.textSize === e ? this : this.extend({ style: this.style.text(), size: e, textSize: e, sizeMultiplier: au[e - 1] });
  }
  havingBaseStyle(e) {
    e = e || this.style.text();
    var r = ou(Zt.BASESIZE, e);
    return this.size === r && this.textSize === Zt.BASESIZE && this.style === e ? this : this.extend({ style: e, size: r });
  }
  havingBaseSizing() {
    var e;
    switch (this.style.id) {
      case 4:
      case 5:
        e = 3;
        break;
      case 6:
      case 7:
        e = 1;
        break;
      default:
        e = 6;
    }
    return this.extend({ style: this.style.text(), size: e });
  }
  withColor(e) {
    return this.extend({ color: e });
  }
  withPhantom() {
    return this.extend({ phantom: true });
  }
  withFont(e) {
    return this.extend({ font: e });
  }
  withTextFontFamily(e) {
    return this.extend({ fontFamily: e, font: "" });
  }
  withTextFontWeight(e) {
    return this.extend({ fontWeight: e, font: "" });
  }
  withTextFontShape(e) {
    return this.extend({ fontShape: e, font: "" });
  }
  sizingClasses(e) {
    return e.size !== this.size ? ["sizing", "reset-size" + e.size, "size" + this.size] : [];
  }
  baseSizingClasses() {
    return this.size !== Zt.BASESIZE ? ["sizing", "reset-size" + this.size, "size" + Zt.BASESIZE] : [];
  }
  fontMetrics() {
    return this._fontMetrics || (this._fontMetrics = T6(this.size)), this._fontMetrics;
  }
  getColor() {
    return this.phantom ? "transparent" : this.color;
  }
}
Zt.BASESIZE = 6;
var i1 = function(e) {
  return new Zt({ style: e.displayMode ? G.DISPLAY : G.TEXT, maxSize: e.maxSize, minRuleThickness: e.minRuleThickness });
}, s1 = function(e, r) {
  if (r.displayMode) {
    var n = ["katex-display"];
    r.leqno && n.push("leqno"), r.fleqn && n.push("fleqn"), e = O(n, [e]);
  }
  return e;
}, W6 = function(e, r, n) {
  var i = i1(n), s;
  if (n.output === "mathml") return su(e, r, i, n.displayMode, true);
  if (n.output === "html") {
    var a = k0(e, i);
    s = O(["katex"], [a]);
  } else {
    var o = su(e, r, i, n.displayMode, false), l = k0(e, i);
    s = O(["katex"], [o, l]);
  }
  return s1(s, n);
}, U6 = function(e, r, n) {
  var i = i1(n), s = k0(e, i), a = O(["katex"], [s]);
  return s1(a, n);
}, _6 = { widehat: "^", widecheck: "\u02C7", widetilde: "~", utilde: "~", overleftarrow: "\u2190", underleftarrow: "\u2190", xleftarrow: "\u2190", overrightarrow: "\u2192", underrightarrow: "\u2192", xrightarrow: "\u2192", underbrace: "\u23DF", overbrace: "\u23DE", underbracket: "\u23B5", overbracket: "\u23B4", overgroup: "\u23E0", undergroup: "\u23E1", overleftrightarrow: "\u2194", underleftrightarrow: "\u2194", xleftrightarrow: "\u2194", Overrightarrow: "\u21D2", xRightarrow: "\u21D2", overleftharpoon: "\u21BC", xleftharpoonup: "\u21BC", overrightharpoon: "\u21C0", xrightharpoonup: "\u21C0", xLeftarrow: "\u21D0", xLeftrightarrow: "\u21D4", xhookleftarrow: "\u21A9", xhookrightarrow: "\u21AA", xmapsto: "\u21A6", xrightharpoondown: "\u21C1", xleftharpoondown: "\u21BD", xrightleftharpoons: "\u21CC", xleftrightharpoons: "\u21CB", xtwoheadleftarrow: "\u219E", xtwoheadrightarrow: "\u21A0", xlongequal: "=", xtofrom: "\u21C4", xrightleftarrows: "\u21C4", xrightequilibrium: "\u21CC", xleftequilibrium: "\u21CB", "\\cdrightarrow": "\u2192", "\\cdleftarrow": "\u2190", "\\cdlongequal": "=" }, Is = function(e) {
  var r = new B("mo", [new Me(_6[e.replace(/^\\/, "")])]);
  return r.setAttribute("stretchy", "true"), r;
}, V6 = { overrightarrow: [["rightarrow"], 0.888, 522, "xMaxYMin"], overleftarrow: [["leftarrow"], 0.888, 522, "xMinYMin"], underrightarrow: [["rightarrow"], 0.888, 522, "xMaxYMin"], underleftarrow: [["leftarrow"], 0.888, 522, "xMinYMin"], xrightarrow: [["rightarrow"], 1.469, 522, "xMaxYMin"], "\\cdrightarrow": [["rightarrow"], 3, 522, "xMaxYMin"], xleftarrow: [["leftarrow"], 1.469, 522, "xMinYMin"], "\\cdleftarrow": [["leftarrow"], 3, 522, "xMinYMin"], Overrightarrow: [["doublerightarrow"], 0.888, 560, "xMaxYMin"], xRightarrow: [["doublerightarrow"], 1.526, 560, "xMaxYMin"], xLeftarrow: [["doubleleftarrow"], 1.526, 560, "xMinYMin"], overleftharpoon: [["leftharpoon"], 0.888, 522, "xMinYMin"], xleftharpoonup: [["leftharpoon"], 0.888, 522, "xMinYMin"], xleftharpoondown: [["leftharpoondown"], 0.888, 522, "xMinYMin"], overrightharpoon: [["rightharpoon"], 0.888, 522, "xMaxYMin"], xrightharpoonup: [["rightharpoon"], 0.888, 522, "xMaxYMin"], xrightharpoondown: [["rightharpoondown"], 0.888, 522, "xMaxYMin"], xlongequal: [["longequal"], 0.888, 334, "xMinYMin"], "\\cdlongequal": [["longequal"], 3, 334, "xMinYMin"], xtwoheadleftarrow: [["twoheadleftarrow"], 0.888, 334, "xMinYMin"], xtwoheadrightarrow: [["twoheadrightarrow"], 0.888, 334, "xMaxYMin"], overleftrightarrow: [["leftarrow", "rightarrow"], 0.888, 522], overbrace: [["leftbrace", "midbrace", "rightbrace"], 1.6, 548], underbrace: [["leftbraceunder", "midbraceunder", "rightbraceunder"], 1.6, 548], underleftrightarrow: [["leftarrow", "rightarrow"], 0.888, 522], xleftrightarrow: [["leftarrow", "rightarrow"], 1.75, 522], xLeftrightarrow: [["doubleleftarrow", "doublerightarrow"], 1.75, 560], xrightleftharpoons: [["leftharpoondownplus", "rightharpoonplus"], 1.75, 716], xleftrightharpoons: [["leftharpoonplus", "rightharpoondownplus"], 1.75, 716], xhookleftarrow: [["leftarrow", "righthook"], 1.08, 522], xhookrightarrow: [["lefthook", "rightarrow"], 1.08, 522], overlinesegment: [["leftlinesegment", "rightlinesegment"], 0.888, 522], underlinesegment: [["leftlinesegment", "rightlinesegment"], 0.888, 522], overbracket: [["leftbracketover", "rightbracketover"], 1.6, 440], underbracket: [["leftbracketunder", "rightbracketunder"], 1.6, 410], overgroup: [["leftgroup", "rightgroup"], 0.888, 342], undergroup: [["leftgroupunder", "rightgroupunder"], 0.888, 342], xmapsto: [["leftmapsto", "rightarrow"], 1.5, 522], xtofrom: [["leftToFrom", "rightToFrom"], 1.75, 528], xrightleftarrows: [["baraboveleftarrow", "rightarrowabovebar"], 1.75, 901], xrightequilibrium: [["baraboveshortleftharpoon", "rightharpoonaboveshortbar"], 1.75, 716], xleftequilibrium: [["shortbaraboveleftharpoon", "shortrightharpoonabovebar"], 1.75, 716] }, G6 = /* @__PURE__ */ new Set(["widehat", "widecheck", "widetilde", "utilde"]), Ns = function(e, r) {
  function n() {
    var o = 4e5, l = e.label.slice(1);
    if (G6.has(l) && "base" in e) {
      var u = e.base.type === "ordgroup" ? e.base.body.length : 1, c, h, p;
      if (u > 5) l === "widehat" || l === "widecheck" ? (c = 420, o = 2364, p = 0.42, h = l + "4") : (c = 312, o = 2340, p = 0.34, h = "tilde4");
      else {
        var g = [1, 1, 2, 2, 3, 3][u];
        l === "widehat" || l === "widecheck" ? (o = [0, 1062, 2364, 2364, 2364][g], c = [0, 239, 300, 360, 420][g], p = [0, 0.24, 0.3, 0.3, 0.36, 0.42][g], h = l + g) : (o = [0, 600, 1033, 2339, 2340][g], c = [0, 260, 286, 306, 312][g], p = [0, 0.26, 0.286, 0.3, 0.306, 0.34][g], h = "tilde" + g);
      }
      var y = new Ar(h), S = new rr([y], { width: "100%", height: H(p), viewBox: "0 0 " + o + " " + c, preserveAspectRatio: "none" });
      return { span: Tr([], [S], r), minWidth: 0, height: p };
    } else {
      var A = [], T = V6[l];
      if (!T) throw new Error('No SVG data for "' + l + '".');
      var [L, C, b] = T, R = b / 1e3, M = L.length, D, F;
      if (M === 1) {
        if (T.length !== 4) throw new Error('Expected 4-tuple for single-path SVG data "' + l + '".');
        D = ["hide-tail"], F = [T[3]];
      } else if (M === 2) D = ["halfarrow-left", "halfarrow-right"], F = ["xMinYMin", "xMaxYMin"];
      else if (M === 3) D = ["brace-left", "brace-center", "brace-right"], F = ["xMinYMin", "xMidYMin", "xMaxYMin"];
      else throw new Error(`Correct katexImagesData or update code here to support
                    ` + M + " children.");
      for (var j = 0; j < M; j++) {
        var Y = new Ar(L[j]), J = new rr([Y], { width: "400em", height: H(R), viewBox: "0 0 " + o + " " + b, preserveAspectRatio: F[j] + " slice" }), _ = Tr([D[j]], [J], r);
        if (M === 1) return { span: _, minWidth: C, height: R };
        _.style.height = H(R), A.push(_);
      }
      return { span: O(["stretchy"], A, r), minWidth: C, height: R };
    }
  }
  var { span: i, minWidth: s, height: a } = n();
  return i.height = a, i.style.height = H(a), s > 0 && (i.style.minWidth = H(s)), i;
}, K6 = function(e, r, n, i, s) {
  var a, o = e.height + e.depth + n + i;
  if (/fbox|color|angl/.test(r)) {
    if (a = O(["stretchy", r], [], s), r === "fbox") {
      var l = s.color && s.getColor();
      l && (a.style.borderColor = l);
    }
  } else {
    var u = [];
    /^[bx]cancel$/.test(r) && u.push(new f0({ x1: "0", y1: "0", x2: "100%", y2: "100%", "stroke-width": "0.046em" })), /^x?cancel$/.test(r) && u.push(new f0({ x1: "0", y1: "100%", x2: "100%", y2: "0", "stroke-width": "0.046em" }));
    var c = new rr(u, { width: "100%", height: H(o) });
    a = Tr([], [c], s);
  }
  return a.height = o, a.style.height = H(o), a;
}, Y6 = { bin: 1, close: 1, inner: 1, open: 1, punct: 1, rel: 1 }, X6 = { "accent-token": 1, mathord: 1, "op-token": 1, spacing: 1, textord: 1 };
function J6(t9) {
  return t9 in Y6;
}
function K(t9, e) {
  if (!t9 || t9.type !== e) throw new Error("Expected node of type " + e + ", but got " + (t9 ? "node of type " + t9.type : String(t9)));
  return t9;
}
function Bs(t9) {
  var e = Hs(t9);
  if (!e) throw new Error("Expected node of symbol group type, but got " + (t9 ? "node of type " + t9.type : String(t9)));
  return e;
}
function Hs(t9) {
  return t9 && (t9.type === "atom" || X6.hasOwnProperty(t9.type)) ? t9 : null;
}
var a1 = (t9) => {
  if (t9 instanceof ut) return t9;
  if (k6(t9) && t9.children.length === 1) return a1(t9.children[0]);
}, So = (t9, e) => {
  var r, n, i;
  t9 && t9.type === "supsub" ? (n = K(t9.base, "accent"), r = n.base, t9.base = r, i = S6(ie(t9, e)), t9.base = n) : (n = K(t9, "accent"), r = n.base);
  var s = ie(r, e.havingCrampedStyle()), a = n.isShifty && nr(r), o = 0;
  if (a) {
    var l, u;
    o = (l = (u = a1(s)) == null ? void 0 : u.skew) != null ? l : 0;
  }
  var c = n.label === "\\c", h = c ? s.height + s.depth : Math.min(s.height, e.fontMetrics().xHeight), p;
  if (n.isStretchy) p = Ns(n, e), p = ne({ positionType: "firstBaseline", children: [{ type: "elem", elem: s }, { type: "elem", elem: p, wrapperClasses: ["svg-align"], wrapperStyle: o > 0 ? { width: "calc(100% - " + H(2 * o) + ")", marginLeft: H(2 * o) } : void 0 }] });
  else {
    var g, y;
    n.label === "\\vec" ? (g = Qd("vec", e), y = Zd.vec[1]) : (g = Ds({ mode: n.mode, text: n.label }, e, "textord"), g = x6(g), g.italic = 0, y = g.width, c && (h += g.depth)), p = O(["accent-body"], [g]);
    var S = n.label === "\\textcircled";
    S && (p.classes.push("accent-full"), h = s.height);
    var A = o;
    S || (A -= y / 2), p.style.left = H(A), n.label === "\\textcircled" && (p.style.top = ".2em"), p = ne({ positionType: "firstBaseline", children: [{ type: "elem", elem: s }, { type: "kern", size: -h }, { type: "elem", elem: p }] });
  }
  var T = O(["mord", "accent"], [p], e);
  return i ? (i.children[0] = T, i.height = Math.max(T.height, i.height), i.classes[0] = "mord", i) : T;
}, o1 = (t9, e) => {
  var r = t9.isStretchy ? Is(t9.label) : new B("mo", [wt(t9.label, t9.mode)]), n = new B("mover", [le(t9.base, e), r]);
  return n.setAttribute("accent", "true"), n;
}, Z6 = new RegExp(["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring"].map((t9) => "\\" + t9).join("|"));
P({ type: "accent", names: ["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring", "\\widecheck", "\\widehat", "\\widetilde", "\\overrightarrow", "\\overleftarrow", "\\Overrightarrow", "\\overleftrightarrow", "\\overgroup", "\\overlinesegment", "\\overleftharpoon", "\\overrightharpoon"], props: { numArgs: 1 }, handler: (t9, e) => {
  var r = ws(e[0]), n = !Z6.test(t9.funcName), i = !n || t9.funcName === "\\widehat" || t9.funcName === "\\widetilde" || t9.funcName === "\\widecheck";
  return { type: "accent", mode: t9.parser.mode, label: t9.funcName, isStretchy: n, isShifty: i, base: r };
}, htmlBuilder: So, mathmlBuilder: o1 });
P({ type: "accent", names: ["\\'", "\\`", "\\^", "\\~", "\\=", "\\u", "\\.", '\\"', "\\c", "\\r", "\\H", "\\v", "\\textcircled"], props: { numArgs: 1, allowedInText: true, allowedInMath: true, argTypes: ["primitive"] }, handler: (t9, e) => {
  var r = e[0], n = t9.parser.mode;
  return n === "math" && (t9.parser.settings.reportNonstrict("mathVsTextAccents", "LaTeX's accent " + t9.funcName + " works only in text mode"), n = "text"), { type: "accent", mode: n, label: t9.funcName, isStretchy: false, isShifty: true, base: r };
}, htmlBuilder: So, mathmlBuilder: o1 });
P({ type: "accentUnder", names: ["\\underleftarrow", "\\underrightarrow", "\\underleftrightarrow", "\\undergroup", "\\underlinesegment", "\\utilde"], props: { numArgs: 1 }, handler: (t9, e) => {
  var { parser: r, funcName: n } = t9, i = e[0];
  return { type: "accentUnder", mode: r.mode, label: n, base: i };
}, htmlBuilder: (t9, e) => {
  var r = ie(t9.base, e), n = Ns(t9, e), i = t9.label === "\\utilde" ? 0.12 : 0, s = ne({ positionType: "top", positionData: r.height, children: [{ type: "elem", elem: n, wrapperClasses: ["svg-align"] }, { type: "kern", size: i }, { type: "elem", elem: r }] });
  return O(["mord", "accentunder"], [s], e);
}, mathmlBuilder: (t9, e) => {
  var r = Is(t9.label), n = new B("munder", [le(t9.base, e), r]);
  return n.setAttribute("accentunder", "true"), n;
} });
var Ti = (t9) => {
  var e = new B("mpadded", t9 ? [t9] : []);
  return e.setAttribute("width", "+0.6em"), e.setAttribute("lspace", "0.3em"), e;
};
P({ type: "xArrow", names: ["\\xleftarrow", "\\xrightarrow", "\\xLeftarrow", "\\xRightarrow", "\\xleftrightarrow", "\\xLeftrightarrow", "\\xhookleftarrow", "\\xhookrightarrow", "\\xmapsto", "\\xrightharpoondown", "\\xrightharpoonup", "\\xleftharpoondown", "\\xleftharpoonup", "\\xrightleftharpoons", "\\xleftrightharpoons", "\\xlongequal", "\\xtwoheadrightarrow", "\\xtwoheadleftarrow", "\\xtofrom", "\\xrightleftarrows", "\\xrightequilibrium", "\\xleftequilibrium", "\\\\cdrightarrow", "\\\\cdleftarrow", "\\\\cdlongequal"], props: { numArgs: 1, numOptionalArgs: 1 }, handler(t9, e, r) {
  var { parser: n, funcName: i } = t9;
  return { type: "xArrow", mode: n.mode, label: i, body: e[0], below: r[0] };
}, htmlBuilder(t9, e) {
  var r = e.style, n = e.havingStyle(r.sup()), i = Sn(ie(t9.body, n, e), e), s = t9.label.slice(0, 2) === "\\x" ? "x" : "cd";
  i.classes.push(s + "-arrow-pad");
  var a;
  t9.below && (n = e.havingStyle(r.sub()), a = Sn(ie(t9.below, n, e), e), a.classes.push(s + "-arrow-pad"));
  var o = Ns(t9, e), l = -e.fontMetrics().axisHeight + 0.5 * o.height, u = -e.fontMetrics().axisHeight - 0.5 * o.height - 0.111;
  (i.depth > 0.25 || t9.label === "\\xleftequilibrium") && (u -= i.depth);
  var c;
  if (a) {
    var h = -e.fontMetrics().axisHeight + a.height + 0.5 * o.height + 0.111;
    c = ne({ positionType: "individualShift", children: [{ type: "elem", elem: i, shift: u }, { type: "elem", elem: o, shift: l, wrapperClasses: ["svg-align"] }, { type: "elem", elem: a, shift: h }] });
  } else c = ne({ positionType: "individualShift", children: [{ type: "elem", elem: i, shift: u }, { type: "elem", elem: o, shift: l, wrapperClasses: ["svg-align"] }] });
  return O(["mrel", "x-arrow"], [c], e);
}, mathmlBuilder(t9, e) {
  var r = Is(t9.label);
  r.setAttribute("minsize", t9.label.charAt(0) === "x" ? "1.75em" : "3.0em");
  var n;
  if (t9.body) {
    var i = Ti(le(t9.body, e));
    if (t9.below) {
      var s = Ti(le(t9.below, e));
      n = new B("munderover", [r, s, i]);
    } else n = new B("mover", [r, i]);
  } else if (t9.below) {
    var a = Ti(le(t9.below, e));
    n = new B("munder", [r, a]);
  } else n = Ti(), n = new B("mover", [r, n]);
  return n;
} });
function l1(t9, e) {
  var r = Re(t9.body, e, true);
  return O([t9.mclass], r, e);
}
function u1(t9, e) {
  var r, n = dt(t9.body, e);
  return t9.mclass === "minner" ? r = new B("mpadded", n) : t9.mclass === "mord" ? t9.isCharacterBox ? (r = n[0], r.type = "mi") : r = new B("mi", n) : (t9.isCharacterBox ? (r = n[0], r.type = "mo") : r = new B("mo", n), t9.mclass === "mbin" ? (r.attributes.lspace = "0.22em", r.attributes.rspace = "0.22em") : t9.mclass === "mpunct" ? (r.attributes.lspace = "0em", r.attributes.rspace = "0.17em") : t9.mclass === "mopen" || t9.mclass === "mclose" ? (r.attributes.lspace = "0em", r.attributes.rspace = "0em") : t9.mclass === "minner" && (r.attributes.lspace = "0.0556em", r.attributes.width = "+0.1111em")), r;
}
P({ type: "mclass", names: ["\\mathord", "\\mathbin", "\\mathrel", "\\mathopen", "\\mathclose", "\\mathpunct", "\\mathinner"], props: { numArgs: 1, primitive: true }, handler(t9, e) {
  var { parser: r, funcName: n } = t9, i = e[0];
  return { type: "mclass", mode: r.mode, mclass: "m" + n.slice(5), body: Te(i), isCharacterBox: nr(i) };
}, htmlBuilder: l1, mathmlBuilder: u1 });
var Ps = (t9) => {
  var e = t9.type === "ordgroup" && t9.body.length ? t9.body[0] : t9;
  return e.type === "atom" && (e.family === "bin" || e.family === "rel") ? "m" + e.family : "mord";
};
P({ type: "mclass", names: ["\\@binrel"], props: { numArgs: 2 }, handler(t9, e) {
  var { parser: r } = t9;
  return { type: "mclass", mode: r.mode, mclass: Ps(e[0]), body: Te(e[1]), isCharacterBox: nr(e[1]) };
} });
P({ type: "mclass", names: ["\\stackrel", "\\overset", "\\underset"], props: { numArgs: 2 }, handler(t9, e) {
  var { parser: r, funcName: n } = t9, i = e[1], s = e[0], a;
  n !== "\\stackrel" ? a = Ps(i) : a = "mrel";
  var o = { type: "op", mode: i.mode, limits: true, alwaysHandleSupSub: true, parentIsSupSub: false, symbol: false, suppressBaseShift: n !== "\\stackrel", body: Te(i) }, l = { type: "supsub", mode: s.mode, base: o, sup: n === "\\underset" ? null : s, sub: n === "\\underset" ? s : null };
  return { type: "mclass", mode: r.mode, mclass: a, body: [l], isCharacterBox: nr(l) };
}, htmlBuilder: l1, mathmlBuilder: u1 });
P({ type: "pmb", names: ["\\pmb"], props: { numArgs: 1, allowedInText: true }, handler(t9, e) {
  var { parser: r } = t9;
  return { type: "pmb", mode: r.mode, mclass: Ps(e[0]), body: Te(e[0]) };
}, htmlBuilder(t9, e) {
  var r = Re(t9.body, e, true), n = O([t9.mclass], r, e);
  return n.style.textShadow = "0.02em 0.01em 0.04px", n;
}, mathmlBuilder(t9, e) {
  var r = dt(t9.body, e), n = new B("mstyle", r);
  return n.setAttribute("style", "text-shadow: 0.02em 0.01em 0.04px"), n;
} });
var Q6 = { ">": "\\\\cdrightarrow", "<": "\\\\cdleftarrow", "=": "\\\\cdlongequal", A: "\\uparrow", V: "\\downarrow", "|": "\\Vert", ".": "no arrow" }, lu = () => ({ type: "styling", body: [], mode: "math", style: "display", resetFont: true }), uu = (t9) => t9.type === "textord" && t9.text === "@", e7 = (t9, e) => (t9.type === "mathord" || t9.type === "atom") && t9.text === e;
function t7(t9, e, r) {
  var n = Q6[t9];
  switch (n) {
    case "\\\\cdrightarrow":
    case "\\\\cdleftarrow":
      return r.callFunction(n, [e[0]], [e[1]]);
    case "\\uparrow":
    case "\\downarrow": {
      var i = r.callFunction("\\\\cdleft", [e[0]], []), s = { type: "atom", text: n, mode: "math", family: "rel" }, a = r.callFunction("\\Big", [s], []), o = r.callFunction("\\\\cdright", [e[1]], []), l = { type: "ordgroup", mode: "math", body: [i, a, o] };
      return r.callFunction("\\\\cdparent", [l], []);
    }
    case "\\\\cdlongequal":
      return r.callFunction("\\\\cdlongequal", [], []);
    case "\\Vert": {
      var u = { type: "textord", text: "\\Vert", mode: "math" };
      return r.callFunction("\\Big", [u], []);
    }
    default:
      return { type: "textord", text: " ", mode: "math" };
  }
}
function r7(t9) {
  var e = [];
  for (t9.gullet.beginGroup(), t9.gullet.macros.set("\\cr", "\\\\\\relax"), t9.gullet.beginGroup(); ; ) {
    e.push(t9.parseExpression(false, "\\\\")), t9.gullet.endGroup(), t9.gullet.beginGroup();
    var r = t9.fetch().text;
    if (r === "&" || r === "\\\\") t9.consume();
    else if (r === "\\end") {
      e[e.length - 1].length === 0 && e.pop();
      break;
    } else throw new N("Expected \\\\ or \\cr or \\end", t9.nextToken);
  }
  for (var n = [], i = [n], s = 0; s < e.length; s++) {
    for (var a = e[s], o = lu(), l = 0; l < a.length; l++) if (!uu(a[l])) o.body.push(a[l]);
    else {
      n.push(o), l += 1;
      var u = Bs(a[l]).text, c = new Array(2);
      if (c[0] = { type: "ordgroup", mode: "math", body: [] }, c[1] = { type: "ordgroup", mode: "math", body: [] }, !"=|.".includes(u)) if ("<>AV".includes(u)) for (var h = 0; h < 2; h++) {
        for (var p = true, g = l + 1; g < a.length; g++) {
          if (e7(a[g], u)) {
            p = false, l = g;
            break;
          }
          if (uu(a[g])) throw new N("Missing a " + u + " character to complete a CD arrow.", a[g]);
          c[h].body.push(a[g]);
        }
        if (p) throw new N("Missing a " + u + " character to complete a CD arrow.", a[l]);
      }
      else throw new N('Expected one of "<>AV=|." after @', a[l]);
      var y = t7(u, c, t9), S = { type: "styling", body: [y], mode: "math", style: "display", resetFont: true };
      n.push(S), o = lu();
    }
    s % 2 === 0 ? n.push(o) : n.shift(), n = [], i.push(n);
  }
  t9.gullet.endGroup(), t9.gullet.endGroup();
  var A = new Array(i[0].length).fill({ type: "align", align: "c", pregap: 0.25, postgap: 0.25 });
  return { type: "array", mode: "math", body: i, arraystretch: 1, addJot: true, rowGaps: [null], cols: A, colSeparationType: "CD", hLinesBeforeRow: new Array(i.length + 1).fill([]) };
}
P({ type: "cdlabel", names: ["\\\\cdleft", "\\\\cdright"], props: { numArgs: 1 }, handler(t9, e) {
  var { parser: r, funcName: n } = t9;
  return { type: "cdlabel", mode: r.mode, side: n.slice(4), label: e[0] };
}, htmlBuilder(t9, e) {
  var r = e.havingStyle(e.style.sup()), n = Sn(ie(t9.label, r, e), e);
  return n.classes.push("cd-label-" + t9.side), n.style.bottom = H(0.8 - n.depth), n.height = 0, n.depth = 0, n;
}, mathmlBuilder(t9, e) {
  var r = new B("mrow", [le(t9.label, e)]);
  return r = new B("mpadded", [r]), r.setAttribute("width", "0"), t9.side === "left" && r.setAttribute("lspace", "-1width"), r.setAttribute("voffset", "0.7em"), r = new B("mstyle", [r]), r.setAttribute("displaystyle", "false"), r.setAttribute("scriptlevel", "1"), r;
} });
P({ type: "cdlabelparent", names: ["\\\\cdparent"], props: { numArgs: 1 }, handler(t9, e) {
  var { parser: r } = t9;
  return { type: "cdlabelparent", mode: r.mode, fragment: e[0] };
}, htmlBuilder(t9, e) {
  var r = Sn(ie(t9.fragment, e), e);
  return r.classes.push("cd-vert-arrow"), r;
}, mathmlBuilder(t9, e) {
  return new B("mrow", [le(t9.fragment, e)]);
} });
P({ type: "textord", names: ["\\@char"], props: { numArgs: 1, allowedInText: true }, handler(t9, e) {
  for (var { parser: r } = t9, n = K(e[0], "ordgroup"), i = n.body, s = "", a = 0; a < i.length; a++) {
    var o = K(i[a], "textord");
    s += o.text;
  }
  var l = parseInt(s), u;
  if (isNaN(l)) throw new N("\\@char has non-numeric argument " + s);
  if (l < 0 || l >= 1114111) throw new N("\\@char with invalid code point " + s);
  return l <= 65535 ? u = String.fromCharCode(l) : (l -= 65536, u = String.fromCharCode((l >> 10) + 55296, (l & 1023) + 56320)), { type: "textord", mode: r.mode, text: u };
} });
var c1 = (t9, e) => {
  var r = Re(t9.body, e.withColor(t9.color), false);
  return sr(r);
}, d1 = (t9, e) => {
  var r = dt(t9.body, e.withColor(t9.color)), n = new B("mstyle", r);
  return n.setAttribute("mathcolor", t9.color), n;
};
P({ type: "color", names: ["\\textcolor"], props: { numArgs: 2, allowedInText: true, argTypes: ["color", "original"] }, handler(t9, e) {
  var { parser: r } = t9, n = K(e[0], "color-token").color, i = e[1];
  return { type: "color", mode: r.mode, color: n, body: Te(i) };
}, htmlBuilder: c1, mathmlBuilder: d1 });
P({ type: "color", names: ["\\color"], props: { numArgs: 1, allowedInText: true, argTypes: ["color"] }, handler(t9, e) {
  var { parser: r, breakOnTokenText: n } = t9, i = K(e[0], "color-token").color;
  r.gullet.macros.set("\\current@color", i);
  var s = r.parseExpression(true, n);
  return { type: "color", mode: r.mode, color: i, body: s };
}, htmlBuilder: c1, mathmlBuilder: d1 });
P({ type: "cr", names: ["\\\\"], props: { numArgs: 0, numOptionalArgs: 0, allowedInText: true }, handler(t9, e, r) {
  var { parser: n } = t9, i = n.gullet.future().text === "[" ? n.parseSizeGroup(true) : null, s = !n.settings.displayMode || !n.settings.useStrictBehavior("newLineInDisplayMode", "In LaTeX, \\\\ or \\newline does nothing in display mode");
  return { type: "cr", mode: n.mode, newLine: s, size: i && K(i, "size").value };
}, htmlBuilder(t9, e) {
  var r = O(["mspace"], [], e);
  return t9.newLine && (r.classes.push("newline"), t9.size && (r.style.marginTop = H(be(t9.size, e)))), r;
}, mathmlBuilder(t9, e) {
  var r = new B("mspace");
  return t9.newLine && (r.setAttribute("linebreak", "newline"), t9.size && r.setAttribute("height", H(be(t9.size, e)))), r;
} });
var A0 = { "\\global": "\\global", "\\long": "\\\\globallong", "\\\\globallong": "\\\\globallong", "\\def": "\\gdef", "\\gdef": "\\gdef", "\\edef": "\\xdef", "\\xdef": "\\xdef", "\\let": "\\\\globallet", "\\futurelet": "\\\\globalfuture" }, h1 = (t9) => {
  var e = t9.text;
  if (/^(?:[\\{}$&#^_]|EOF)$/.test(e)) throw new N("Expected a control sequence", t9);
  return e;
}, n7 = (t9) => {
  var e = t9.gullet.popToken();
  return e.text === "=" && (e = t9.gullet.popToken(), e.text === " " && (e = t9.gullet.popToken())), e;
}, f1 = (t9, e, r, n) => {
  var i = t9.gullet.macros.get(r.text);
  i == null && (r.noexpand = true, i = { tokens: [r], numArgs: 0, unexpandable: !t9.gullet.isExpandable(r.text) }), t9.gullet.macros.set(e, i, n);
};
P({ type: "internal", names: ["\\global", "\\long", "\\\\globallong"], props: { numArgs: 0, allowedInText: true }, handler(t9) {
  var { parser: e, funcName: r } = t9;
  e.consumeSpaces();
  var n = e.fetch();
  if (A0[n.text]) return (r === "\\global" || r === "\\\\globallong") && (n.text = A0[n.text]), K(e.parseFunction(), "internal");
  throw new N("Invalid token after macro prefix", n);
} });
P({ type: "internal", names: ["\\def", "\\gdef", "\\edef", "\\xdef"], props: { numArgs: 0, allowedInText: true, primitive: true }, handler(t9) {
  var { parser: e, funcName: r } = t9, n = e.gullet.popToken(), i = n.text;
  if (/^(?:[\\{}$&#^_]|EOF)$/.test(i)) throw new N("Expected a control sequence", n);
  for (var s = 0, a, o = [[]]; e.gullet.future().text !== "{"; ) if (n = e.gullet.popToken(), n.text === "#") {
    if (e.gullet.future().text === "{") {
      a = e.gullet.future(), o[s].push("{");
      break;
    }
    if (n = e.gullet.popToken(), !/^[1-9]$/.test(n.text)) throw new N('Invalid argument number "' + n.text + '"');
    if (parseInt(n.text) !== s + 1) throw new N('Argument number "' + n.text + '" out of order');
    s++, o.push([]);
  } else {
    if (n.text === "EOF") throw new N("Expected a macro definition");
    o[s].push(n.text);
  }
  var { tokens: l } = e.gullet.consumeArg();
  return a && l.unshift(a), (r === "\\edef" || r === "\\xdef") && (l = e.gullet.expandTokens(l), l.reverse()), e.gullet.macros.set(i, { tokens: l, numArgs: s, delimiters: o }, r === A0[r]), { type: "internal", mode: e.mode };
} });
P({ type: "internal", names: ["\\let", "\\\\globallet"], props: { numArgs: 0, allowedInText: true, primitive: true }, handler(t9) {
  var { parser: e, funcName: r } = t9, n = h1(e.gullet.popToken());
  e.gullet.consumeSpaces();
  var i = n7(e);
  return f1(e, n, i, r === "\\\\globallet"), { type: "internal", mode: e.mode };
} });
P({ type: "internal", names: ["\\futurelet", "\\\\globalfuture"], props: { numArgs: 0, allowedInText: true, primitive: true }, handler(t9) {
  var { parser: e, funcName: r } = t9, n = h1(e.gullet.popToken()), i = e.gullet.popToken(), s = e.gullet.popToken();
  return f1(e, n, s, r === "\\\\globalfuture"), e.gullet.pushToken(s), e.gullet.pushToken(i), { type: "internal", mode: e.mode };
} });
var On = function(e, r, n) {
  var i = fe.math[e] && fe.math[e].replace, s = vo(i || e, r, n);
  if (!s) throw new Error("Unsupported symbol " + e + " and font size " + r + ".");
  return s;
}, ko = function(e, r, n, i) {
  var s = n.havingBaseStyle(r), a = O(i.concat(s.sizingClasses(n)), [e], n), o = s.sizeMultiplier / n.sizeMultiplier;
  return a.height *= o, a.depth *= o, a.maxFontSize = s.sizeMultiplier, a;
}, p1 = function(e, r, n) {
  var i = r.havingBaseStyle(n), s = (1 - r.sizeMultiplier / i.sizeMultiplier) * r.fontMetrics().axisHeight;
  e.classes.push("delimcenter"), e.style.top = H(s), e.height -= s, e.depth += s;
}, i7 = function(e, r, n, i, s, a) {
  var o = Ue(e, "Main-Regular", s, i), l = ko(o, r, i, a);
  return p1(l, i, r), l;
}, s7 = function(e, r, n, i) {
  return Ue(e, "Size" + r + "-Regular", n, i);
}, m1 = function(e, r, n, i, s, a) {
  var o = s7(e, r, s, i), l = ko(O(["delimsizing", "size" + r], [o], i), G.TEXT, i, a);
  return n && p1(l, i, G.TEXT), l;
}, va = function(e, r, n) {
  var i;
  r === "Size1-Regular" ? i = "delim-size1" : i = "delim-size4";
  var s = O(["delimsizinginner", i], [O([], [Ue(e, r, n)])]);
  return { type: "elem", elem: s };
}, ba = function(e, r, n) {
  var i = Nt["Size4-Regular"][e.charCodeAt(0)] ? Nt["Size4-Regular"][e.charCodeAt(0)][4] : Nt["Size1-Regular"][e.charCodeAt(0)][4], s = new Ar("inner", p6(e, Math.round(1e3 * r))), a = new rr([s], { width: H(i), height: H(r), style: "width:" + H(i), viewBox: "0 0 " + 1e3 * i + " " + Math.round(1e3 * r), preserveAspectRatio: "xMinYMin" }), o = Tr([], [a], n);
  return o.height = r, o.style.height = H(r), o.style.width = H(i), { type: "elem", elem: o };
}, T0 = 8e-3, Mi = { type: "kern", size: -1 * T0 }, a7 = /* @__PURE__ */ new Set(["|", "\\lvert", "\\rvert", "\\vert"]), o7 = /* @__PURE__ */ new Set(["\\|", "\\lVert", "\\rVert", "\\Vert"]), g1 = function(e, r, n, i, s, a) {
  var o, l, u, c, h = "", p = 0;
  o = u = c = e, l = null;
  var g = "Size1-Regular";
  e === "\\uparrow" ? u = c = "\u23D0" : e === "\\Uparrow" ? u = c = "\u2016" : e === "\\downarrow" ? o = u = "\u23D0" : e === "\\Downarrow" ? o = u = "\u2016" : e === "\\updownarrow" ? (o = "\\uparrow", u = "\u23D0", c = "\\downarrow") : e === "\\Updownarrow" ? (o = "\\Uparrow", u = "\u2016", c = "\\Downarrow") : a7.has(e) ? (u = "\u2223", h = "vert", p = 333) : o7.has(e) ? (u = "\u2225", h = "doublevert", p = 556) : e === "[" || e === "\\lbrack" ? (o = "\u23A1", u = "\u23A2", c = "\u23A3", g = "Size4-Regular", h = "lbrack", p = 667) : e === "]" || e === "\\rbrack" ? (o = "\u23A4", u = "\u23A5", c = "\u23A6", g = "Size4-Regular", h = "rbrack", p = 667) : e === "\\lfloor" || e === "\u230A" ? (u = o = "\u23A2", c = "\u23A3", g = "Size4-Regular", h = "lfloor", p = 667) : e === "\\lceil" || e === "\u2308" ? (o = "\u23A1", u = c = "\u23A2", g = "Size4-Regular", h = "lceil", p = 667) : e === "\\rfloor" || e === "\u230B" ? (u = o = "\u23A5", c = "\u23A6", g = "Size4-Regular", h = "rfloor", p = 667) : e === "\\rceil" || e === "\u2309" ? (o = "\u23A4", u = c = "\u23A5", g = "Size4-Regular", h = "rceil", p = 667) : e === "(" || e === "\\lparen" ? (o = "\u239B", u = "\u239C", c = "\u239D", g = "Size4-Regular", h = "lparen", p = 875) : e === ")" || e === "\\rparen" ? (o = "\u239E", u = "\u239F", c = "\u23A0", g = "Size4-Regular", h = "rparen", p = 875) : e === "\\{" || e === "\\lbrace" ? (o = "\u23A7", l = "\u23A8", c = "\u23A9", u = "\u23AA", g = "Size4-Regular") : e === "\\}" || e === "\\rbrace" ? (o = "\u23AB", l = "\u23AC", c = "\u23AD", u = "\u23AA", g = "Size4-Regular") : e === "\\lgroup" || e === "\u27EE" ? (o = "\u23A7", c = "\u23A9", u = "\u23AA", g = "Size4-Regular") : e === "\\rgroup" || e === "\u27EF" ? (o = "\u23AB", c = "\u23AD", u = "\u23AA", g = "Size4-Regular") : e === "\\lmoustache" || e === "\u23B0" ? (o = "\u23A7", c = "\u23AD", u = "\u23AA", g = "Size4-Regular") : (e === "\\rmoustache" || e === "\u23B1") && (o = "\u23AB", c = "\u23A9", u = "\u23AA", g = "Size4-Regular");
  var y = On(o, g, s), S = y.height + y.depth, A = On(u, g, s), T = A.height + A.depth, L = On(c, g, s), C = L.height + L.depth, b = 0, R = 1;
  if (l !== null) {
    var M = On(l, g, s);
    b = M.height + M.depth, R = 2;
  }
  var D = S + C + b, F = Math.max(0, Math.ceil((r - D) / (R * T))), j = D + F * R * T, Y = i.fontMetrics().axisHeight;
  n && (Y *= i.sizeMultiplier);
  var J = j / 2 - Y, _ = [];
  if (h.length > 0) {
    var Z = j - S - C, se = Math.round(j * 1e3), ee = m6(h, Math.round(Z * 1e3)), te = new Ar(h, ee), ge = H(p / 1e3), de = H(se / 1e3), Ke = new rr([te], { width: ge, height: de, viewBox: "0 0 " + p + " " + se }), Ee = Tr([], [Ke], i);
    Ee.height = se / 1e3, Ee.style.width = ge, Ee.style.height = de, _.push({ type: "elem", elem: Ee });
  } else {
    if (_.push(va(c, g, s)), _.push(Mi), l === null) {
      var Pe = j - S - C + 2 * T0;
      _.push(ba(u, Pe, i));
    } else {
      var qe = (j - S - C - b) / 2 + 2 * T0;
      _.push(ba(u, qe, i)), _.push(Mi), _.push(va(l, g, s)), _.push(Mi), _.push(ba(u, qe, i));
    }
    _.push(Mi), _.push(va(o, g, s));
  }
  var Le = i.havingBaseStyle(G.TEXT), Ye = ne({ positionType: "bottom", positionData: J, children: _ });
  return ko(O(["delimsizing", "mult"], [Ye], Le), G.TEXT, i, a);
}, ya = 80, wa = 0.08, xa = function(e, r, n, i, s) {
  var a = f6(e, i, n), o = new Ar(e, a), l = new rr([o], { width: "400em", height: H(r), viewBox: "0 0 400000 " + n, preserveAspectRatio: "xMinYMin slice" });
  return Tr(["hide-tail"], [l], s);
}, l7 = function(e, r) {
  var n = r.havingBaseSizing(), i = x1("\\surd", e * n.sizeMultiplier, w1, n), s = n.sizeMultiplier, a = Math.max(0, r.minRuleThickness - r.fontMetrics().sqrtRuleThickness), o, l, u, c, h;
  return i.type === "small" ? (c = 1e3 + 1e3 * a + ya, e < 1 ? s = 1 : e < 1.4 && (s = 0.7), l = (1 + a + wa) / s, u = (1 + a) / s, o = xa("sqrtMain", l, c, a, r), o.style.minWidth = "0.853em", h = 0.833 / s) : i.type === "large" ? (c = (1e3 + ya) * jn[i.size], u = (jn[i.size] + a) / s, l = (jn[i.size] + a + wa) / s, o = xa("sqrtSize" + i.size, l, c, a, r), o.style.minWidth = "1.02em", h = 1 / s) : (l = e + a + wa, u = e + a, c = Math.floor(1e3 * e + a) + ya, o = xa("sqrtTall", l, c, a, r), o.style.minWidth = "0.742em", h = 1.056), o.height = u, o.style.height = H(l), { span: o, advanceWidth: h, ruleWidth: (r.fontMetrics().sqrtRuleThickness + a) * s };
}, v1 = /* @__PURE__ */ new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "\\surd"]), u7 = /* @__PURE__ */ new Set(["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1"]), b1 = /* @__PURE__ */ new Set(["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"]), jn = [0, 1.2, 1.8, 2.4, 3], y1 = function(e, r, n, i, s) {
  if (e === "<" || e === "\\lt" || e === "\u27E8" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "\u27E9") && (e = "\\rangle"), v1.has(e) || b1.has(e)) return m1(e, r, false, n, i, s);
  if (u7.has(e)) return g1(e, jn[r], false, n, i, s);
  throw new N("Illegal delimiter: '" + e + "'");
}, c7 = [{ type: "small", style: G.SCRIPTSCRIPT }, { type: "small", style: G.SCRIPT }, { type: "small", style: G.TEXT }, { type: "large", size: 1 }, { type: "large", size: 2 }, { type: "large", size: 3 }, { type: "large", size: 4 }], d7 = [{ type: "small", style: G.SCRIPTSCRIPT }, { type: "small", style: G.SCRIPT }, { type: "small", style: G.TEXT }, { type: "stack" }], w1 = [{ type: "small", style: G.SCRIPTSCRIPT }, { type: "small", style: G.SCRIPT }, { type: "small", style: G.TEXT }, { type: "large", size: 1 }, { type: "large", size: 2 }, { type: "large", size: 3 }, { type: "large", size: 4 }, { type: "stack" }], h7 = function(e) {
  if (e.type === "small") return "Main-Regular";
  if (e.type === "large") return "Size" + e.size + "-Regular";
  if (e.type === "stack") return "Size4-Regular";
  var r = e.type;
  throw new Error("Add support for delim type '" + r + "' here.");
}, x1 = function(e, r, n, i) {
  for (var s = Math.min(2, 3 - i.style.size), a = s; a < n.length; a++) {
    var o = n[a];
    if (o.type === "stack") break;
    var l = On(e, h7(o), "math"), u = l.height + l.depth;
    if (o.type === "small") {
      var c = i.havingBaseStyle(o.style);
      u *= c.sizeMultiplier;
    }
    if (u > r) return o;
  }
  return n[n.length - 1];
}, M0 = function(e, r, n, i, s, a) {
  e === "<" || e === "\\lt" || e === "\u27E8" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "\u27E9") && (e = "\\rangle");
  var o;
  b1.has(e) ? o = c7 : v1.has(e) ? o = w1 : o = d7;
  var l = x1(e, r, o, i);
  return l.type === "small" ? i7(e, l.style, n, i, s, a) : l.type === "large" ? m1(e, l.size, n, i, s, a) : g1(e, r, n, i, s, a);
}, Sa = function(e, r, n, i, s, a) {
  var o = i.fontMetrics().axisHeight * i.sizeMultiplier, l = 901, u = 5 / i.fontMetrics().ptPerEm, c = Math.max(r - o, n + o), h = Math.max(c / 500 * l, 2 * c - u);
  return M0(e, h, true, i, s, a);
}, cu = { "\\bigl": { mclass: "mopen", size: 1 }, "\\Bigl": { mclass: "mopen", size: 2 }, "\\biggl": { mclass: "mopen", size: 3 }, "\\Biggl": { mclass: "mopen", size: 4 }, "\\bigr": { mclass: "mclose", size: 1 }, "\\Bigr": { mclass: "mclose", size: 2 }, "\\biggr": { mclass: "mclose", size: 3 }, "\\Biggr": { mclass: "mclose", size: 4 }, "\\bigm": { mclass: "mrel", size: 1 }, "\\Bigm": { mclass: "mrel", size: 2 }, "\\biggm": { mclass: "mrel", size: 3 }, "\\Biggm": { mclass: "mrel", size: 4 }, "\\big": { mclass: "mord", size: 1 }, "\\Big": { mclass: "mord", size: 2 }, "\\bigg": { mclass: "mord", size: 3 }, "\\Bigg": { mclass: "mord", size: 4 } }, f7 = /* @__PURE__ */ new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "<", ">", "\\langle", "\u27E8", "\\rangle", "\u27E9", "\\lt", "\\gt", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1", "/", "\\backslash", "|", "\\vert", "\\|", "\\Vert", "\\uparrow", "\\Uparrow", "\\downarrow", "\\Downarrow", "\\updownarrow", "\\Updownarrow", "."]);
function du(t9) {
  return "isMiddle" in t9;
}
function qs(t9, e) {
  var r = Hs(t9);
  if (r && f7.has(r.text)) return r;
  throw r ? new N("Invalid delimiter '" + r.text + "' after '" + e.funcName + "'", t9) : new N("Invalid delimiter type '" + t9.type + "'", t9);
}
P({ type: "delimsizing", names: ["\\bigl", "\\Bigl", "\\biggl", "\\Biggl", "\\bigr", "\\Bigr", "\\biggr", "\\Biggr", "\\bigm", "\\Bigm", "\\biggm", "\\Biggm", "\\big", "\\Big", "\\bigg", "\\Bigg"], props: { numArgs: 1, argTypes: ["primitive"] }, handler: (t9, e) => {
  var r = qs(e[0], t9);
  return { type: "delimsizing", mode: t9.parser.mode, size: cu[t9.funcName].size, mclass: cu[t9.funcName].mclass, delim: r.text };
}, htmlBuilder: (t9, e) => t9.delim === "." ? O([t9.mclass]) : y1(t9.delim, t9.size, e, t9.mode, [t9.mclass]), mathmlBuilder: (t9) => {
  var e = [];
  t9.delim !== "." && e.push(wt(t9.delim, t9.mode));
  var r = new B("mo", e);
  t9.mclass === "mopen" || t9.mclass === "mclose" ? r.setAttribute("fence", "true") : r.setAttribute("fence", "false"), r.setAttribute("stretchy", "true");
  var n = H(jn[t9.size]);
  return r.setAttribute("minsize", n), r.setAttribute("maxsize", n), r;
} });
function hu(t9) {
  if (!t9.body) throw new Error("Bug: The leftright ParseNode wasn't fully parsed.");
}
P({ type: "leftright-right", names: ["\\right"], props: { numArgs: 1, primitive: true }, handler: (t9, e) => {
  var r = t9.parser.gullet.macros.get("\\current@color");
  if (r && typeof r != "string") throw new N("\\current@color set to non-string in \\right");
  return { type: "leftright-right", mode: t9.parser.mode, delim: qs(e[0], t9).text, color: r };
} });
P({ type: "leftright", names: ["\\left"], props: { numArgs: 1, primitive: true }, handler: (t9, e) => {
  var r = qs(e[0], t9), n = t9.parser;
  ++n.leftrightDepth;
  var i = n.parseExpression(false);
  --n.leftrightDepth, n.expect("\\right", false);
  var s = K(n.parseFunction(), "leftright-right");
  return { type: "leftright", mode: n.mode, body: i, left: r.text, right: s.delim, rightColor: s.color };
}, htmlBuilder: (t9, e) => {
  hu(t9);
  for (var r = Re(t9.body, e, true, ["mopen", "mclose"]), n = 0, i = 0, s = false, a = 0; a < r.length; a++) {
    var o = r[a];
    du(o) ? s = true : (n = Math.max(r[a].height, n), i = Math.max(r[a].depth, i));
  }
  n *= e.sizeMultiplier, i *= e.sizeMultiplier;
  var l;
  if (t9.left === "." ? l = Zn(e, ["mopen"]) : l = Sa(t9.left, n, i, e, t9.mode, ["mopen"]), r.unshift(l), s) for (var u = 1; u < r.length; u++) {
    var c = r[u];
    if (du(c)) {
      var h = c.isMiddle;
      r[u] = Sa(h.delim, n, i, h.options, t9.mode, []);
    }
  }
  var p;
  if (t9.right === ".") p = Zn(e, ["mclose"]);
  else {
    var g = t9.rightColor ? e.withColor(t9.rightColor) : e;
    p = Sa(t9.right, n, i, g, t9.mode, ["mclose"]);
  }
  return r.push(p), O(["minner"], r, e);
}, mathmlBuilder: (t9, e) => {
  hu(t9);
  var r = dt(t9.body, e);
  if (t9.left !== ".") {
    var n = new B("mo", [wt(t9.left, t9.mode)]);
    n.setAttribute("fence", "true"), r.unshift(n);
  }
  if (t9.right !== ".") {
    var i = new B("mo", [wt(t9.right, t9.mode)]);
    i.setAttribute("fence", "true"), t9.rightColor && i.setAttribute("mathcolor", t9.rightColor), r.push(i);
  }
  return wo(r);
} });
P({ type: "middle", names: ["\\middle"], props: { numArgs: 1, primitive: true }, handler: (t9, e) => {
  var r = qs(e[0], t9);
  if (!t9.parser.leftrightDepth) throw new N("\\middle without preceding \\left", r);
  return { type: "middle", mode: t9.parser.mode, delim: r.text };
}, htmlBuilder: (t9, e) => {
  var r;
  return t9.delim === "." ? r = Zn(e, []) : (r = y1(t9.delim, 1, e, t9.mode, []), r.isMiddle = { delim: t9.delim, options: e }), r;
}, mathmlBuilder: (t9, e) => {
  var r = t9.delim === "\\vert" || t9.delim === "|" ? wt("|", "text") : wt(t9.delim, t9.mode), n = new B("mo", [r]);
  return n.setAttribute("fence", "true"), n.setAttribute("lspace", "0.05em"), n.setAttribute("rspace", "0.05em"), n;
} });
var Fs = (t9, e) => {
  var r = Sn(ie(t9.body, e), e), n = t9.label.slice(1), i = e.sizeMultiplier, s, a, o = nr(t9.body);
  if (n === "sout") s = O(["stretchy", "sout"]), s.height = e.fontMetrics().defaultRuleThickness / i, a = -0.5 * e.fontMetrics().xHeight;
  else if (n === "phase") {
    var l = be({ number: 0.6, unit: "pt" }, e), u = be({ number: 0.35, unit: "ex" }, e), c = e.havingBaseSizing();
    i = i / c.sizeMultiplier;
    var h = r.height + r.depth + l + u;
    r.style.paddingLeft = H(h / 2 + l);
    var p = Math.floor(1e3 * h * i), g = d6(p), y = new rr([new Ar("phase", g)], { width: "400em", height: H(p / 1e3), viewBox: "0 0 400000 " + p, preserveAspectRatio: "xMinYMin slice" });
    s = Tr(["hide-tail"], [y], e), s.style.height = H(h), a = r.depth + l + u;
  } else {
    /cancel/.test(n) ? o || r.classes.push("cancel-pad") : n === "angl" ? r.classes.push("anglpad") : r.classes.push("boxpad");
    var S, A, T = 0;
    /box/.test(n) ? (T = Math.max(e.fontMetrics().fboxrule, e.minRuleThickness), S = e.fontMetrics().fboxsep + (n === "colorbox" ? 0 : T), A = S) : n === "angl" ? (T = Math.max(e.fontMetrics().defaultRuleThickness, e.minRuleThickness), S = 4 * T, A = Math.max(0, 0.25 - r.depth)) : (S = o ? 0.2 : 0, A = S), s = K6(r, n, S, A, e), /fbox|boxed|fcolorbox/.test(n) ? (s.style.borderStyle = "solid", s.style.borderWidth = H(T)) : n === "angl" && T !== 0.049 && (s.style.borderTopWidth = H(T), s.style.borderRightWidth = H(T)), a = r.depth + A, t9.backgroundColor && (s.style.backgroundColor = t9.backgroundColor, t9.borderColor && (s.style.borderColor = t9.borderColor));
  }
  var L;
  if (t9.backgroundColor) L = ne({ positionType: "individualShift", children: [{ type: "elem", elem: s, shift: a }, { type: "elem", elem: r, shift: 0 }] });
  else {
    var C = /cancel|phase/.test(n) ? ["svg-align"] : [];
    L = ne({ positionType: "individualShift", children: [{ type: "elem", elem: r, shift: 0 }, { type: "elem", elem: s, shift: a, wrapperClasses: C }] });
  }
  return /cancel/.test(n) && (L.height = r.height, L.depth = r.depth), /cancel/.test(n) && !o ? O(["mord", "cancel-lap"], [L], e) : O(["mord"], [L], e);
}, $s = (t9, e) => {
  var r, n = new B(t9.label.includes("colorbox") ? "mpadded" : "menclose", [le(t9.body, e)]);
  switch (t9.label) {
    case "\\cancel":
      n.setAttribute("notation", "updiagonalstrike");
      break;
    case "\\bcancel":
      n.setAttribute("notation", "downdiagonalstrike");
      break;
    case "\\phase":
      n.setAttribute("notation", "phasorangle");
      break;
    case "\\sout":
      n.setAttribute("notation", "horizontalstrike");
      break;
    case "\\fbox":
      n.setAttribute("notation", "box");
      break;
    case "\\angl":
      n.setAttribute("notation", "actuarial");
      break;
    case "\\fcolorbox":
    case "\\colorbox":
      if (r = e.fontMetrics().fboxsep * e.fontMetrics().ptPerEm, n.setAttribute("width", "+" + 2 * r + "pt"), n.setAttribute("height", "+" + 2 * r + "pt"), n.setAttribute("lspace", r + "pt"), n.setAttribute("voffset", r + "pt"), t9.label === "\\fcolorbox") {
        var i = Math.max(e.fontMetrics().fboxrule, e.minRuleThickness);
        n.setAttribute("style", "border: " + H(i) + " solid " + t9.borderColor);
      }
      break;
    case "\\xcancel":
      n.setAttribute("notation", "updiagonalstrike downdiagonalstrike");
      break;
  }
  return t9.backgroundColor && n.setAttribute("mathbackground", t9.backgroundColor), n;
};
P({ type: "enclose", names: ["\\colorbox"], props: { numArgs: 2, allowedInText: true, argTypes: ["color", "hbox"] }, handler(t9, e, r) {
  var { parser: n, funcName: i } = t9, s = K(e[0], "color-token").color, a = e[1];
  return { type: "enclose", mode: n.mode, label: i, backgroundColor: s, body: a };
}, htmlBuilder: Fs, mathmlBuilder: $s });
P({ type: "enclose", names: ["\\fcolorbox"], props: { numArgs: 3, allowedInText: true, argTypes: ["color", "color", "hbox"] }, handler(t9, e, r) {
  var { parser: n, funcName: i } = t9, s = K(e[0], "color-token").color, a = K(e[1], "color-token").color, o = e[2];
  return { type: "enclose", mode: n.mode, label: i, backgroundColor: a, borderColor: s, body: o };
}, htmlBuilder: Fs, mathmlBuilder: $s });
P({ type: "enclose", names: ["\\fbox"], props: { numArgs: 1, argTypes: ["hbox"], allowedInText: true }, handler(t9, e) {
  var { parser: r } = t9;
  return { type: "enclose", mode: r.mode, label: "\\fbox", body: e[0] };
} });
P({ type: "enclose", names: ["\\cancel", "\\bcancel", "\\xcancel", "\\phase"], props: { numArgs: 1 }, handler(t9, e) {
  var { parser: r, funcName: n } = t9, i = e[0];
  return { type: "enclose", mode: r.mode, label: n, body: i };
}, htmlBuilder: Fs, mathmlBuilder: $s });
P({ type: "enclose", names: ["\\sout"], props: { numArgs: 1, allowedInText: true }, handler(t9, e) {
  var { parser: r, funcName: n } = t9;
  r.mode === "math" && r.settings.reportNonstrict("mathVsSout", "LaTeX's \\sout works only in text mode");
  var i = e[0];
  return { type: "enclose", mode: r.mode, label: n, body: i };
}, htmlBuilder: Fs, mathmlBuilder: $s });
P({ type: "enclose", names: ["\\angl"], props: { numArgs: 1, argTypes: ["hbox"], allowedInText: false }, handler(t9, e) {
  var { parser: r } = t9;
  return { type: "enclose", mode: r.mode, label: "\\angl", body: e[0] };
} });
var S1 = {};
function Ft(t9) {
  for (var { type: e, names: r, props: n, handler: i, htmlBuilder: s, mathmlBuilder: a } = t9, o = { type: e, numArgs: n.numArgs || 0, allowedInText: false, numOptionalArgs: 0, handler: i }, l = 0; l < r.length; ++l) S1[r[l]] = o;
  s && (bs[e] = s), a && (ys[e] = a);
}
var k1 = {};
function v(t9, e) {
  k1[t9] = e;
}
class Ze {
  constructor(e, r, n) {
    this.lexer = void 0, this.start = void 0, this.end = void 0, this.lexer = e, this.start = r, this.end = n;
  }
  static range(e, r) {
    return r ? !e || !e.loc || !r.loc || e.loc.lexer !== r.loc.lexer ? null : new Ze(e.loc.lexer, e.loc.start, r.loc.end) : e && e.loc;
  }
}
class ot {
  constructor(e, r) {
    this.text = void 0, this.loc = void 0, this.noexpand = void 0, this.treatAsRelax = void 0, this.text = e, this.loc = r;
  }
  range(e, r) {
    return new ot(r, Ze.range(this, e));
  }
}
function fu(t9) {
  var e = [];
  t9.consumeSpaces();
  var r = t9.fetch().text;
  for (r === "\\relax" && (t9.consume(), t9.consumeSpaces(), r = t9.fetch().text); r === "\\hline" || r === "\\hdashline"; ) t9.consume(), e.push(r === "\\hdashline"), t9.consumeSpaces(), r = t9.fetch().text;
  return e;
}
var js = (t9) => {
  var e = t9.parser.settings;
  if (!e.displayMode) throw new N("{" + t9.envName + "} can be used only in display mode.");
}, p7 = /* @__PURE__ */ new Set(["gather", "gather*"]);
function Ao(t9) {
  if (!t9.includes("ed")) return !t9.includes("*");
}
function Er(t9, e, r) {
  var { hskipBeforeAndAfter: n, addJot: i, cols: s, arraystretch: a, colSeparationType: o, autoTag: l, singleRow: u, emptySingleRow: c, maxNumCols: h, leqno: p } = e;
  if (t9.gullet.beginGroup(), u || t9.gullet.macros.set("\\cr", "\\\\\\relax"), !a) {
    var g = t9.gullet.expandMacroAsText("\\arraystretch");
    if (g == null) a = 1;
    else if (a = parseFloat(g), !a || a < 0) throw new N("Invalid \\arraystretch: " + g);
  }
  t9.gullet.beginGroup();
  var y = [], S = [y], A = [], T = [], L = l != null ? [] : void 0;
  function C() {
    l && t9.gullet.macros.set("\\@eqnsw", "1", true);
  }
  function b() {
    L && (t9.gullet.macros.get("\\df@tag") ? (L.push(t9.subparse([new ot("\\df@tag")])), t9.gullet.macros.set("\\df@tag", void 0, true)) : L.push(!!l && t9.gullet.macros.get("\\@eqnsw") === "1"));
  }
  for (C(), T.push(fu(t9)); ; ) {
    var R = t9.parseExpression(false, u ? "\\end" : "\\\\");
    t9.gullet.endGroup(), t9.gullet.beginGroup();
    var M = { type: "ordgroup", mode: t9.mode, body: R };
    r && (M = { type: "styling", mode: t9.mode, style: r, resetFont: true, body: [M] }), y.push(M);
    var D = t9.fetch().text;
    if (D === "&") {
      if (h && y.length === h) {
        if (u || o) throw new N("Too many tab characters: &", t9.nextToken);
        t9.settings.reportNonstrict("textEnv", "Too few columns specified in the {array} column argument.");
      }
      t9.consume();
    } else if (D === "\\end") {
      b(), y.length === 1 && M.type === "styling" && M.body.length === 1 && M.body[0].type === "ordgroup" && M.body[0].body.length === 0 && (S.length > 1 || !c) && S.pop(), T.length < S.length + 1 && T.push([]);
      break;
    } else if (D === "\\\\") {
      t9.consume();
      var F = void 0;
      t9.gullet.future().text !== " " && (F = t9.parseSizeGroup(true)), A.push(F ? F.value : null), b(), T.push(fu(t9)), y = [], S.push(y), C();
    } else throw new N("Expected & or \\\\ or \\cr or \\end", t9.nextToken);
  }
  return t9.gullet.endGroup(), t9.gullet.endGroup(), { type: "array", mode: t9.mode, addJot: i, arraystretch: a, body: S, cols: s, rowGaps: A, hskipBeforeAndAfter: n, hLinesBeforeRow: T, colSeparationType: o, tags: L, leqno: p };
}
function To(t9) {
  return t9.slice(0, 1) === "d" ? "display" : "text";
}
var $t = function(e, r) {
  var n, i, s = e.body.length, a = e.hLinesBeforeRow, o = 0, l = new Array(s), u = [], c = Math.max(r.fontMetrics().arrayRuleWidth, r.minRuleThickness), h = 1 / r.fontMetrics().ptPerEm, p = 5 * h;
  if (e.colSeparationType && e.colSeparationType === "small") {
    var g = r.havingStyle(G.SCRIPT).sizeMultiplier;
    p = 0.2778 * (g / r.sizeMultiplier);
  }
  var y = e.colSeparationType === "CD" ? be({ number: 3, unit: "ex" }, r) : 12 * h, S = 3 * h, A = e.arraystretch * y, T = 0.7 * A, L = 0.3 * A, C = 0;
  function b(_t) {
    for (var nn = 0; nn < _t.length; ++nn) nn > 0 && (C += 0.25), u.push({ pos: C, isDashed: _t[nn] });
  }
  for (b(a[0]), n = 0; n < e.body.length; ++n) {
    var R = e.body[n], M = T, D = L;
    o < R.length && (o = R.length);
    var F = { cells: new Array(R.length), height: 0, depth: 0, pos: 0 };
    for (i = 0; i < R.length; ++i) {
      var j = ie(R[i], r);
      D < j.depth && (D = j.depth), M < j.height && (M = j.height), F.cells[i] = j;
    }
    var Y = e.rowGaps[n], J = 0;
    Y && (J = be(Y, r), J > 0 && (J += L, D < J && (D = J), J = 0)), e.addJot && n < e.body.length - 1 && (D += S), F.height = M, F.depth = D, C += M, F.pos = C, C += D + J, l[n] = F, b(a[n + 1]);
  }
  var _ = C / 2 + r.fontMetrics().axisHeight, Z = e.cols || [], se = [], ee, te, ge = [];
  if (e.tags && e.tags.some((_t) => _t)) for (n = 0; n < s; ++n) {
    var de = l[n], Ke = de.pos - _, Ee = e.tags[n], Pe = void 0;
    Ee === true ? Pe = O(["eqn-num"], [], r) : Ee === false ? Pe = O([], [], r) : Pe = O([], Re(Ee, r, true), r), Pe.depth = de.depth, Pe.height = de.height, ge.push({ type: "elem", elem: Pe, shift: Ke });
  }
  for (i = 0, te = 0; i < o || te < Z.length; ++i, ++te) {
    for (var qe, Le = Z[te], Ye = true; ((Xe = Le) == null ? void 0 : Xe.type) === "separator"; ) {
      var Xe;
      if (Ye || (ee = O(["arraycolsep"], []), ee.style.width = H(r.fontMetrics().doubleRuleSep), se.push(ee)), Le.separator === "|" || Le.separator === ":") {
        var xt = Le.separator === "|" ? "solid" : "dashed", rt = O(["vertical-separator"], [], r);
        rt.style.height = H(C), rt.style.borderRightWidth = H(c), rt.style.borderRightStyle = xt, rt.style.margin = "0 " + H(-c / 2);
        var ht = C - _;
        ht && (rt.style.verticalAlign = H(-ht)), se.push(rt);
      } else throw new N("Invalid separator type: " + Le.separator);
      te++, Le = Z[te], Ye = false;
    }
    if (!(i >= o)) {
      var nt = void 0;
      if (i > 0 || e.hskipBeforeAndAfter) {
        var St, Wt;
        nt = (St = (Wt = Le) == null ? void 0 : Wt.pregap) != null ? St : p, nt !== 0 && (ee = O(["arraycolsep"], []), ee.style.width = H(nt), se.push(ee));
      }
      var Lr = [];
      for (n = 0; n < s; ++n) {
        var Et = l[n], Ut = Et.cells[i];
        if (Ut) {
          var en = Et.pos - _;
          Ut.depth = Et.depth, Ut.height = Et.height, Lr.push({ type: "elem", elem: Ut, shift: en });
        }
      }
      var zr = ne({ positionType: "individualShift", children: Lr }), Rr = O(["col-align-" + (((qe = Le) == null ? void 0 : qe.align) || "c")], [zr]);
      if (se.push(Rr), i < o - 1 || e.hskipBeforeAndAfter) {
        var Or, Dr;
        nt = (Or = (Dr = Le) == null ? void 0 : Dr.postgap) != null ? Or : p, nt !== 0 && (ee = O(["arraycolsep"], []), ee.style.width = H(nt), se.push(ee));
      }
    }
  }
  var Je = O(["mtable"], se);
  if (u.length > 0) {
    for (var Lt = xn("hline", r, c), Ir = xn("hdashline", r, c), kt = [{ type: "elem", elem: Je, shift: 0 }]; u.length > 0; ) {
      var ar = u.pop(), Nr = ar.pos - _;
      ar.isDashed ? kt.push({ type: "elem", elem: Ir, shift: Nr }) : kt.push({ type: "elem", elem: Lt, shift: Nr });
    }
    Je = ne({ positionType: "individualShift", children: kt });
  }
  if (ge.length === 0) return O(["mord"], [Je], r);
  var tn = ne({ positionType: "individualShift", children: ge }), rn = O(["tag"], [tn], r);
  return sr([Je, rn]);
}, m7 = { c: "center ", l: "left ", r: "right " }, jt = function(e, r) {
  for (var n = [], i = new B("mtd", [], ["mtr-glue"]), s = new B("mtd", [], ["mml-eqn-num"]), a = 0; a < e.body.length; a++) {
    for (var o = e.body[a], l = [], u = 0; u < o.length; u++) l.push(new B("mtd", [le(o[u], r)]));
    e.tags && e.tags[a] && (l.unshift(i), l.push(i), e.leqno ? l.unshift(s) : l.push(s)), n.push(new B("mtr", l));
  }
  var c = new B("mtable", n), h = e.arraystretch === 0.5 ? 0.1 : 0.16 + e.arraystretch - 1 + (e.addJot ? 0.09 : 0);
  c.setAttribute("rowspacing", H(h));
  var p = "", g = "";
  if (e.cols && e.cols.length > 0) {
    var y = e.cols, S = "", A = false, T = 0, L = y.length;
    y[0].type === "separator" && (p += "top ", T = 1), y[y.length - 1].type === "separator" && (p += "bottom ", L -= 1);
    for (var C = T; C < L; C++) {
      var b = y[C];
      b.type === "align" ? (g += m7[b.align], A && (S += "none "), A = true) : b.type === "separator" && A && (S += b.separator === "|" ? "solid " : "dashed ", A = false);
    }
    c.setAttribute("columnalign", g.trim()), /[sd]/.test(S) && c.setAttribute("columnlines", S.trim());
  }
  if (e.colSeparationType === "align") {
    for (var R = e.cols || [], M = "", D = 1; D < R.length; D++) M += D % 2 ? "0em " : "1em ";
    c.setAttribute("columnspacing", M.trim());
  } else e.colSeparationType === "alignat" || e.colSeparationType === "gather" ? c.setAttribute("columnspacing", "0em") : e.colSeparationType === "small" ? c.setAttribute("columnspacing", "0.2778em") : e.colSeparationType === "CD" ? c.setAttribute("columnspacing", "0.5em") : c.setAttribute("columnspacing", "1em");
  var F = "", j = e.hLinesBeforeRow;
  p += j[0].length > 0 ? "left " : "", p += j[j.length - 1].length > 0 ? "right " : "";
  for (var Y = 1; Y < j.length - 1; Y++) F += j[Y].length === 0 ? "none " : j[Y][0] ? "dashed " : "solid ";
  return /[sd]/.test(F) && c.setAttribute("rowlines", F.trim()), p !== "" && (c = new B("menclose", [c]), c.setAttribute("notation", p.trim())), e.arraystretch && e.arraystretch < 1 && (c = new B("mstyle", [c]), c.setAttribute("scriptlevel", "1")), c;
}, A1 = function(e, r) {
  e.envName.includes("ed") || js(e);
  var n = [], i = e.envName.includes("at") ? "alignat" : "align", s = e.envName === "split", a = Er(e.parser, { cols: n, addJot: true, autoTag: s ? void 0 : Ao(e.envName), emptySingleRow: true, colSeparationType: i, maxNumCols: s ? 2 : void 0, leqno: e.parser.settings.leqno }, "display"), o = 0, l = 0, u = { type: "ordgroup", mode: e.mode, body: [] };
  if (r[0] && r[0].type === "ordgroup") {
    for (var c = "", h = 0; h < r[0].body.length; h++) {
      var p = K(r[0].body[h], "textord");
      c += p.text;
    }
    o = Number(c), l = o * 2;
  }
  var g = !l;
  a.body.forEach(function(T) {
    for (var L = 1; L < T.length; L += 2) {
      var C = K(T[L], "styling"), b = K(C.body[0], "ordgroup");
      b.body.unshift(u);
    }
    if (g) l < T.length && (l = T.length);
    else {
      var R = T.length / 2;
      if (o < R) throw new N("Too many math in a row: " + ("expected " + o + ", but got " + R), T[0]);
    }
  });
  for (var y = 0; y < l; ++y) {
    var S = "r", A = 0;
    y % 2 === 1 ? S = "l" : y > 0 && g && (A = 1), n[y] = { type: "align", align: S, pregap: A, postgap: 0 };
  }
  return a.colSeparationType = g ? "align" : "alignat", a;
};
Ft({ type: "array", names: ["array", "darray"], props: { numArgs: 1 }, handler(t9, e) {
  var r = Hs(e[0]), n = r ? [e[0]] : K(e[0], "ordgroup").body, i = n.map(function(a) {
    var o = Bs(a), l = o.text;
    if ("lcr".includes(l)) return { type: "align", align: l };
    if (l === "|") return { type: "separator", separator: "|" };
    if (l === ":") return { type: "separator", separator: ":" };
    throw new N("Unknown column alignment: " + l, a);
  }), s = { cols: i, hskipBeforeAndAfter: true, maxNumCols: i.length };
  return Er(t9.parser, s, To(t9.envName));
}, htmlBuilder: $t, mathmlBuilder: jt });
Ft({ type: "array", names: ["matrix", "pmatrix", "bmatrix", "Bmatrix", "vmatrix", "Vmatrix", "matrix*", "pmatrix*", "bmatrix*", "Bmatrix*", "vmatrix*", "Vmatrix*"], props: { numArgs: 0 }, handler(t9) {
  var e = { matrix: null, pmatrix: ["(", ")"], bmatrix: ["[", "]"], Bmatrix: ["\\{", "\\}"], vmatrix: ["|", "|"], Vmatrix: ["\\Vert", "\\Vert"] }[t9.envName.replace("*", "")], r = "c", n = { hskipBeforeAndAfter: false, cols: [{ type: "align", align: r }] };
  if (t9.envName.charAt(t9.envName.length - 1) === "*") {
    var i = t9.parser;
    if (i.consumeSpaces(), i.fetch().text === "[") {
      if (i.consume(), i.consumeSpaces(), r = i.fetch().text, !"lcr".includes(r)) throw new N("Expected l or c or r", i.nextToken);
      i.consume(), i.consumeSpaces(), i.expect("]"), i.consume(), n.cols = [{ type: "align", align: r }];
    }
  }
  var s = Er(t9.parser, n, To(t9.envName)), a = Math.max(0, ...s.body.map((o) => o.length));
  return s.cols = new Array(a).fill({ type: "align", align: r }), e ? { type: "leftright", mode: t9.mode, body: [s], left: e[0], right: e[1], rightColor: void 0 } : s;
}, htmlBuilder: $t, mathmlBuilder: jt });
Ft({ type: "array", names: ["smallmatrix"], props: { numArgs: 0 }, handler(t9) {
  var e = { arraystretch: 0.5 }, r = Er(t9.parser, e, "script");
  return r.colSeparationType = "small", r;
}, htmlBuilder: $t, mathmlBuilder: jt });
Ft({ type: "array", names: ["subarray"], props: { numArgs: 1 }, handler(t9, e) {
  var r = Hs(e[0]), n = r ? [e[0]] : K(e[0], "ordgroup").body, i = n.map(function(o) {
    var l = Bs(o), u = l.text;
    if ("lc".includes(u)) return { type: "align", align: u };
    throw new N("Unknown column alignment: " + u, o);
  });
  if (i.length > 1) throw new N("{subarray} can contain only one column");
  var s = { cols: i, hskipBeforeAndAfter: false, arraystretch: 0.5 }, a = Er(t9.parser, s, "script");
  if (a.body.length > 0 && a.body[0].length > 1) throw new N("{subarray} can contain only one column");
  return a;
}, htmlBuilder: $t, mathmlBuilder: jt });
Ft({ type: "array", names: ["cases", "dcases", "rcases", "drcases"], props: { numArgs: 0 }, handler(t9) {
  var e = { arraystretch: 1.2, cols: [{ type: "align", align: "l", pregap: 0, postgap: 1 }, { type: "align", align: "l", pregap: 0, postgap: 0 }] }, r = Er(t9.parser, e, To(t9.envName));
  return { type: "leftright", mode: t9.mode, body: [r], left: t9.envName.includes("r") ? "." : "\\{", right: t9.envName.includes("r") ? "\\}" : ".", rightColor: void 0 };
}, htmlBuilder: $t, mathmlBuilder: jt });
Ft({ type: "array", names: ["align", "align*", "aligned", "split"], props: { numArgs: 0 }, handler: A1, htmlBuilder: $t, mathmlBuilder: jt });
Ft({ type: "array", names: ["gathered", "gather", "gather*"], props: { numArgs: 0 }, handler(t9) {
  p7.has(t9.envName) && js(t9);
  var e = { cols: [{ type: "align", align: "c" }], addJot: true, colSeparationType: "gather", autoTag: Ao(t9.envName), emptySingleRow: true, leqno: t9.parser.settings.leqno };
  return Er(t9.parser, e, "display");
}, htmlBuilder: $t, mathmlBuilder: jt });
Ft({ type: "array", names: ["alignat", "alignat*", "alignedat"], props: { numArgs: 1 }, handler: A1, htmlBuilder: $t, mathmlBuilder: jt });
Ft({ type: "array", names: ["equation", "equation*"], props: { numArgs: 0 }, handler(t9) {
  js(t9);
  var e = { autoTag: Ao(t9.envName), emptySingleRow: true, singleRow: true, maxNumCols: 1, leqno: t9.parser.settings.leqno };
  return Er(t9.parser, e, "display");
}, htmlBuilder: $t, mathmlBuilder: jt });
Ft({ type: "array", names: ["CD"], props: { numArgs: 0 }, handler(t9) {
  return js(t9), r7(t9.parser);
}, htmlBuilder: $t, mathmlBuilder: jt });
v("\\nonumber", "\\gdef\\@eqnsw{0}");
v("\\notag", "\\nonumber");
P({ type: "text", names: ["\\hline", "\\hdashline"], props: { numArgs: 0, allowedInText: true, allowedInMath: true }, handler(t9, e) {
  throw new N(t9.funcName + " valid only within array environment");
} });
var pu = S1;
P({ type: "environment", names: ["\\begin", "\\end"], props: { numArgs: 1, argTypes: ["text"] }, handler(t9, e) {
  var { parser: r, funcName: n } = t9, i = e[0];
  if (i.type !== "ordgroup") throw new N("Invalid environment name", i);
  for (var s = "", a = 0; a < i.body.length; ++a) s += K(i.body[a], "textord").text;
  if (n === "\\begin") {
    if (!pu.hasOwnProperty(s)) throw new N("No such environment: " + s, i);
    var o = pu[s], { args: l, optArgs: u } = r.parseArguments("\\begin{" + s + "}", o), c = { mode: r.mode, envName: s, parser: r }, h = o.handler(c, l, u);
    r.expect("\\end", false);
    var p = r.nextToken, g = K(r.parseFunction(), "environment");
    if (g.name !== s) throw new N("Mismatch: \\begin{" + s + "} matched by \\end{" + g.name + "}", p);
    return h;
  }
  return { type: "environment", mode: r.mode, name: s, nameGroup: i };
} });
var T1 = (t9, e) => {
  var r = t9.font, n = e.withFont(r);
  return ie(t9.body, n);
}, M1 = (t9, e) => {
  var r = t9.font, n = e.withFont(r);
  return le(t9.body, n);
}, mu = { "\\Bbb": "\\mathbb", "\\bold": "\\mathbf", "\\frak": "\\mathfrak" };
P({ type: "font", names: ["\\mathrm", "\\mathit", "\\mathbf", "\\mathnormal", "\\mathsfit", "\\mathbb", "\\mathcal", "\\mathfrak", "\\mathscr", "\\mathsf", "\\mathtt", "\\Bbb", "\\bold", "\\frak"], props: { numArgs: 1, allowedInArgument: true }, handler: (t9, e) => {
  var { parser: r, funcName: n } = t9, i = ws(e[0]), s = n;
  return s in mu && (s = mu[s]), { type: "font", mode: r.mode, font: s.slice(1), body: i };
}, htmlBuilder: T1, mathmlBuilder: M1 });
P({ type: "mclass", names: ["\\boldsymbol", "\\bm"], props: { numArgs: 1 }, handler: (t9, e) => {
  var { parser: r } = t9, n = e[0];
  return { type: "mclass", mode: r.mode, mclass: Ps(n), body: [{ type: "font", mode: r.mode, font: "boldsymbol", body: n }], isCharacterBox: nr(n) };
} });
P({ type: "font", names: ["\\rm", "\\sf", "\\tt", "\\bf", "\\it", "\\cal"], props: { numArgs: 0, allowedInText: true }, handler: (t9, e) => {
  var { parser: r, funcName: n, breakOnTokenText: i } = t9, { mode: s } = r, a = r.parseExpression(true, i);
  return { type: "font", mode: s, font: "math" + n.slice(1), body: { type: "ordgroup", mode: r.mode, body: a } };
}, htmlBuilder: T1, mathmlBuilder: M1 });
var g7 = (t9, e) => {
  var r = e.style, n = r.fracNum(), i = r.fracDen(), s;
  s = e.havingStyle(n);
  var a = ie(t9.numer, s, e);
  if (t9.continued) {
    var o = 8.5 / e.fontMetrics().ptPerEm, l = 3.5 / e.fontMetrics().ptPerEm;
    a.height = a.height < o ? o : a.height, a.depth = a.depth < l ? l : a.depth;
  }
  s = e.havingStyle(i);
  var u = ie(t9.denom, s, e), c, h, p;
  t9.hasBarLine ? (t9.barSize ? (h = be(t9.barSize, e), c = xn("frac-line", e, h)) : c = xn("frac-line", e), h = c.height, p = c.height) : (c = null, h = 0, p = e.fontMetrics().defaultRuleThickness);
  var g, y, S;
  r.size === G.DISPLAY.size ? (g = e.fontMetrics().num1, h > 0 ? y = 3 * p : y = 7 * p, S = e.fontMetrics().denom1) : (h > 0 ? (g = e.fontMetrics().num2, y = p) : (g = e.fontMetrics().num3, y = 3 * p), S = e.fontMetrics().denom2);
  var A;
  if (c) {
    var L = e.fontMetrics().axisHeight;
    g - a.depth - (L + 0.5 * h) < y && (g += y - (g - a.depth - (L + 0.5 * h))), L - 0.5 * h - (u.height - S) < y && (S += y - (L - 0.5 * h - (u.height - S)));
    var C = -(L - 0.5 * h);
    A = ne({ positionType: "individualShift", children: [{ type: "elem", elem: u, shift: S }, { type: "elem", elem: c, shift: C }, { type: "elem", elem: a, shift: -g }] });
  } else {
    var T = g - a.depth - (u.height - S);
    T < y && (g += 0.5 * (y - T), S += 0.5 * (y - T)), A = ne({ positionType: "individualShift", children: [{ type: "elem", elem: u, shift: S }, { type: "elem", elem: a, shift: -g }] });
  }
  s = e.havingStyle(r), A.height *= s.sizeMultiplier / e.sizeMultiplier, A.depth *= s.sizeMultiplier / e.sizeMultiplier;
  var b;
  r.size === G.DISPLAY.size ? b = e.fontMetrics().delim1 : r.size === G.SCRIPTSCRIPT.size ? b = e.havingStyle(G.SCRIPT).fontMetrics().delim2 : b = e.fontMetrics().delim2;
  var R, M;
  return t9.leftDelim == null ? R = Zn(e, ["mopen"]) : R = M0(t9.leftDelim, b, true, e.havingStyle(r), t9.mode, ["mopen"]), t9.continued ? M = O([]) : t9.rightDelim == null ? M = Zn(e, ["mclose"]) : M = M0(t9.rightDelim, b, true, e.havingStyle(r), t9.mode, ["mclose"]), O(["mord"].concat(s.sizingClasses(e)), [R, O(["mfrac"], [A]), M], e);
}, v7 = (t9, e) => {
  var r = new B("mfrac", [le(t9.numer, e), le(t9.denom, e)]);
  if (!t9.hasBarLine) r.setAttribute("linethickness", "0px");
  else if (t9.barSize) {
    var n = be(t9.barSize, e);
    r.setAttribute("linethickness", H(n));
  }
  if (t9.leftDelim != null || t9.rightDelim != null) {
    var i = [];
    if (t9.leftDelim != null) {
      var s = new B("mo", [new Me(t9.leftDelim.replace("\\", ""))]);
      s.setAttribute("fence", "true"), i.push(s);
    }
    if (i.push(r), t9.rightDelim != null) {
      var a = new B("mo", [new Me(t9.rightDelim.replace("\\", ""))]);
      a.setAttribute("fence", "true"), i.push(a);
    }
    return wo(i);
  }
  return r;
}, C1 = (t9, e) => {
  if (!e) return t9;
  var r = { type: "styling", mode: t9.mode, style: e, body: [t9] };
  return r;
};
P({ type: "genfrac", names: ["\\cfrac", "\\dfrac", "\\frac", "\\tfrac", "\\dbinom", "\\binom", "\\tbinom", "\\\\atopfrac", "\\\\bracefrac", "\\\\brackfrac"], props: { numArgs: 2, allowedInArgument: true }, handler: (t9, e) => {
  var { parser: r, funcName: n } = t9, i = e[0], s = e[1], a, o = null, l = null;
  switch (n) {
    case "\\cfrac":
    case "\\dfrac":
    case "\\frac":
    case "\\tfrac":
      a = true;
      break;
    case "\\\\atopfrac":
      a = false;
      break;
    case "\\dbinom":
    case "\\binom":
    case "\\tbinom":
      a = false, o = "(", l = ")";
      break;
    case "\\\\bracefrac":
      a = false, o = "\\{", l = "\\}";
      break;
    case "\\\\brackfrac":
      a = false, o = "[", l = "]";
      break;
    default:
      throw new Error("Unrecognized genfrac command");
  }
  var u = n === "\\cfrac", c = null;
  return u || n.startsWith("\\d") ? c = "display" : n.startsWith("\\t") && (c = "text"), C1({ type: "genfrac", mode: r.mode, numer: i, denom: s, continued: u, hasBarLine: a, leftDelim: o, rightDelim: l, barSize: null }, c);
}, htmlBuilder: g7, mathmlBuilder: v7 });
P({ type: "infix", names: ["\\over", "\\choose", "\\atop", "\\brace", "\\brack"], props: { numArgs: 0, infix: true }, handler(t9) {
  var { parser: e, funcName: r, token: n } = t9, i;
  switch (r) {
    case "\\over":
      i = "\\frac";
      break;
    case "\\choose":
      i = "\\binom";
      break;
    case "\\atop":
      i = "\\\\atopfrac";
      break;
    case "\\brace":
      i = "\\\\bracefrac";
      break;
    case "\\brack":
      i = "\\\\brackfrac";
      break;
    default:
      throw new Error("Unrecognized infix genfrac command");
  }
  return { type: "infix", mode: e.mode, replaceWith: i, token: n };
} });
var gu = ["display", "text", "script", "scriptscript"], vu = function(e) {
  var r = null;
  return e.length > 0 && (r = e, r = r === "." ? null : r), r;
};
P({ type: "genfrac", names: ["\\genfrac"], props: { numArgs: 6, allowedInArgument: true, argTypes: ["math", "math", "size", "text", "math", "math"] }, handler(t9, e) {
  var { parser: r } = t9, n = e[4], i = e[5], s = ws(e[0]), a = s.type === "atom" && s.family === "open" ? vu(s.text) : null, o = ws(e[1]), l = o.type === "atom" && o.family === "close" ? vu(o.text) : null, u = K(e[2], "size"), c, h = null;
  u.isBlank ? c = true : (h = u.value, c = h.number > 0);
  var p = null, g = e[3];
  if (g.type === "ordgroup") {
    if (g.body.length > 0) {
      var y = K(g.body[0], "textord");
      p = gu[Number(y.text)];
    }
  } else g = K(g, "textord"), p = gu[Number(g.text)];
  return C1({ type: "genfrac", mode: r.mode, numer: n, denom: i, continued: false, hasBarLine: c, barSize: h, leftDelim: a, rightDelim: l }, p);
} });
P({ type: "infix", names: ["\\above"], props: { numArgs: 1, argTypes: ["size"], infix: true }, handler(t9, e) {
  var { parser: r, funcName: n, token: i } = t9;
  return { type: "infix", mode: r.mode, replaceWith: "\\\\abovefrac", size: K(e[0], "size").value, token: i };
} });
P({ type: "genfrac", names: ["\\\\abovefrac"], props: { numArgs: 3, argTypes: ["math", "size", "math"] }, handler: (t9, e) => {
  var { parser: r, funcName: n } = t9, i = e[0], s = K(e[1], "infix").size;
  if (!s) throw new Error("\\\\abovefrac expected size, but got " + String(s));
  var a = e[2], o = s.number > 0;
  return { type: "genfrac", mode: r.mode, numer: i, denom: a, continued: false, hasBarLine: o, barSize: s, leftDelim: null, rightDelim: null };
} });
var E1 = (t9, e) => {
  var r = e.style, n, i;
  t9.type === "supsub" ? (n = t9.sup ? ie(t9.sup, e.havingStyle(r.sup()), e) : ie(t9.sub, e.havingStyle(r.sub()), e), i = K(t9.base, "horizBrace")) : i = K(t9, "horizBrace");
  var s = ie(i.base, e.havingBaseStyle(G.DISPLAY)), a = Ns(i, e), o;
  if (i.isOver ? o = ne({ positionType: "firstBaseline", children: [{ type: "elem", elem: s }, { type: "kern", size: 0.1 }, { type: "elem", elem: a, wrapperClasses: ["svg-align"] }] }) : o = ne({ positionType: "bottom", positionData: s.depth + 0.1 + a.height, children: [{ type: "elem", elem: a, wrapperClasses: ["svg-align"] }, { type: "kern", size: 0.1 }, { type: "elem", elem: s }] }), n) {
    var l = O(["minner", i.isOver ? "mover" : "munder"], [o], e);
    i.isOver ? o = ne({ positionType: "firstBaseline", children: [{ type: "elem", elem: l }, { type: "kern", size: 0.2 }, { type: "elem", elem: n }] }) : o = ne({ positionType: "bottom", positionData: l.depth + 0.2 + n.height + n.depth, children: [{ type: "elem", elem: n }, { type: "kern", size: 0.2 }, { type: "elem", elem: l }] });
  }
  return O(["minner", i.isOver ? "mover" : "munder"], [o], e);
}, b7 = (t9, e) => {
  var r = Is(t9.label);
  return new B(t9.isOver ? "mover" : "munder", [le(t9.base, e), r]);
};
P({ type: "horizBrace", names: ["\\overbrace", "\\underbrace", "\\overbracket", "\\underbracket"], props: { numArgs: 1 }, handler(t9, e) {
  var { parser: r, funcName: n } = t9;
  return { type: "horizBrace", mode: r.mode, label: n, isOver: n.includes("\\over"), base: e[0] };
}, htmlBuilder: E1, mathmlBuilder: b7 });
P({ type: "href", names: ["\\href"], props: { numArgs: 2, argTypes: ["url", "original"], allowedInText: true }, handler: (t9, e) => {
  var { parser: r } = t9, n = e[1], i = K(e[0], "url").url;
  return r.settings.isTrusted({ command: "\\href", url: i }) ? { type: "href", mode: r.mode, href: i, body: Te(n) } : r.formatUnsupportedCmd("\\href");
}, htmlBuilder: (t9, e) => {
  var r = Re(t9.body, e, false);
  return R6(t9.href, [], r, e);
}, mathmlBuilder: (t9, e) => {
  var r = Mr(t9.body, e);
  return r instanceof B || (r = new B("mrow", [r])), r.setAttribute("href", t9.href), r;
} });
P({ type: "href", names: ["\\url"], props: { numArgs: 1, argTypes: ["url"], allowedInText: true }, handler: (t9, e) => {
  var { parser: r } = t9, n = K(e[0], "url").url;
  if (!r.settings.isTrusted({ command: "\\url", url: n })) return r.formatUnsupportedCmd("\\url");
  for (var i = [], s = 0; s < n.length; s++) {
    var a = n[s];
    a === "~" && (a = "\\textasciitilde"), i.push({ type: "textord", mode: "text", text: a });
  }
  var o = { type: "text", mode: r.mode, font: "\\texttt", body: i };
  return { type: "href", mode: r.mode, href: n, body: Te(o) };
} });
P({ type: "hbox", names: ["\\hbox"], props: { numArgs: 1, argTypes: ["text"], allowedInText: true, primitive: true }, handler(t9, e) {
  var { parser: r } = t9;
  return { type: "hbox", mode: r.mode, body: Te(e[0]) };
}, htmlBuilder(t9, e) {
  var r = Re(t9.body, e.withFont(""), false);
  return sr(r);
}, mathmlBuilder(t9, e) {
  return new B("mrow", dt(t9.body, e.withFont("")));
} });
P({ type: "html", names: ["\\htmlClass", "\\htmlId", "\\htmlStyle", "\\htmlData"], props: { numArgs: 2, argTypes: ["raw", "original"], allowedInText: true }, handler: (t9, e) => {
  var { parser: r, funcName: n, token: i } = t9, s = K(e[0], "raw").string, a = e[1];
  r.settings.strict && r.settings.reportNonstrict("htmlExtension", "HTML extension is disabled on strict mode");
  var o, l = {};
  switch (n) {
    case "\\htmlClass":
      l.class = s, o = { command: "\\htmlClass", class: s };
      break;
    case "\\htmlId":
      l.id = s, o = { command: "\\htmlId", id: s };
      break;
    case "\\htmlStyle":
      l.style = s, o = { command: "\\htmlStyle", style: s };
      break;
    case "\\htmlData": {
      for (var u = s.split(","), c = 0; c < u.length; c++) {
        var h = u[c], p = h.indexOf("=");
        if (p < 0) throw new N("\\htmlData key/value '" + h + "' missing equals sign");
        var g = h.slice(0, p), y = h.slice(p + 1);
        l["data-" + g.trim()] = y;
      }
      o = { command: "\\htmlData", attributes: l };
      break;
    }
    default:
      throw new Error("Unrecognized html command");
  }
  return r.settings.isTrusted(o) ? { type: "html", mode: r.mode, attributes: l, body: Te(a) } : r.formatUnsupportedCmd(n);
}, htmlBuilder: (t9, e) => {
  var r = Re(t9.body, e, false), n = ["enclosing"];
  t9.attributes.class && n.push(...t9.attributes.class.trim().split(/\s+/));
  var i = O(n, r, e);
  for (var s in t9.attributes) s !== "class" && t9.attributes.hasOwnProperty(s) && i.setAttribute(s, t9.attributes[s]);
  return i;
}, mathmlBuilder: (t9, e) => Mr(t9.body, e) });
P({ type: "htmlmathml", names: ["\\html@mathml"], props: { numArgs: 2, allowedInArgument: true, allowedInText: true }, handler: (t9, e) => {
  var { parser: r } = t9;
  return { type: "htmlmathml", mode: r.mode, html: Te(e[0]), mathml: Te(e[1]) };
}, htmlBuilder: (t9, e) => {
  var r = Re(t9.html, e, false);
  return sr(r);
}, mathmlBuilder: (t9, e) => Mr(t9.mathml, e) });
var ka = function(e) {
  if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e)) return { number: +e, unit: "bp" };
  var r = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);
  if (!r) throw new N("Invalid size: '" + e + "' in \\includegraphics");
  var n = { number: +(r[1] + r[2]), unit: r[3] };
  if (!_d(n)) throw new N("Invalid unit: '" + n.unit + "' in \\includegraphics.");
  return n;
};
P({ type: "includegraphics", names: ["\\includegraphics"], props: { numArgs: 1, numOptionalArgs: 1, argTypes: ["raw", "url"], allowedInText: false }, handler: (t9, e, r) => {
  var { parser: n } = t9, i = { number: 0, unit: "em" }, s = { number: 0.9, unit: "em" }, a = { number: 0, unit: "em" }, o = "";
  if (r[0]) for (var l = K(r[0], "raw").string, u = l.split(","), c = 0; c < u.length; c++) {
    var h = u[c].split("=");
    if (h.length === 2) {
      var p = h[1].trim();
      switch (h[0].trim()) {
        case "alt":
          o = p;
          break;
        case "width":
          i = ka(p);
          break;
        case "height":
          s = ka(p);
          break;
        case "totalheight":
          a = ka(p);
          break;
        default:
          throw new N("Invalid key: '" + h[0] + "' in \\includegraphics.");
      }
    }
  }
  var g = K(e[0], "url").url;
  return o === "" && (o = g, o = o.replace(/^.*[\\/]/, ""), o = o.substring(0, o.lastIndexOf("."))), n.settings.isTrusted({ command: "\\includegraphics", url: g }) ? { type: "includegraphics", mode: n.mode, alt: o, width: i, height: s, totalheight: a, src: g } : n.formatUnsupportedCmd("\\includegraphics");
}, htmlBuilder: (t9, e) => {
  var r = be(t9.height, e), n = 0;
  t9.totalheight.number > 0 && (n = be(t9.totalheight, e) - r);
  var i = 0;
  t9.width.number > 0 && (i = be(t9.width, e));
  var s = { height: H(r + n) };
  i > 0 && (s.width = H(i)), n > 0 && (s.verticalAlign = H(-n));
  var a = new y6(t9.src, t9.alt, s);
  return a.height = r, a.depth = n, a;
}, mathmlBuilder: (t9, e) => {
  var r = new B("mglyph", []);
  r.setAttribute("alt", t9.alt);
  var n = be(t9.height, e), i = 0;
  if (t9.totalheight.number > 0 && (i = be(t9.totalheight, e) - n, r.setAttribute("valign", H(-i))), r.setAttribute("height", H(n + i)), t9.width.number > 0) {
    var s = be(t9.width, e);
    r.setAttribute("width", H(s));
  }
  return r.setAttribute("src", t9.src), r;
} });
P({ type: "kern", names: ["\\kern", "\\mkern", "\\hskip", "\\mskip"], props: { numArgs: 1, argTypes: ["size"], primitive: true, allowedInText: true }, handler(t9, e) {
  var { parser: r, funcName: n } = t9, i = K(e[0], "size");
  if (r.settings.strict) {
    var s = n[1] === "m", a = i.value.unit === "mu";
    s ? (a || r.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + n + " supports only mu units, " + ("not " + i.value.unit + " units")), r.mode !== "math" && r.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + n + " works only in math mode")) : a && r.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + n + " doesn't support mu units");
  }
  return { type: "kern", mode: r.mode, dimension: i.value };
}, htmlBuilder(t9, e) {
  return Jd(t9.dimension, e);
}, mathmlBuilder(t9, e) {
  var r = be(t9.dimension, e);
  return new n1(r);
} });
P({ type: "lap", names: ["\\mathllap", "\\mathrlap", "\\mathclap"], props: { numArgs: 1, allowedInText: true }, handler: (t9, e) => {
  var { parser: r, funcName: n } = t9, i = e[0];
  return { type: "lap", mode: r.mode, alignment: n.slice(5), body: i };
}, htmlBuilder: (t9, e) => {
  var r;
  t9.alignment === "clap" ? (r = O([], [ie(t9.body, e)]), r = O(["inner"], [r], e)) : r = O(["inner"], [ie(t9.body, e)]);
  var n = O(["fix"], []), i = O([t9.alignment], [r, n], e), s = O(["strut"]);
  return s.style.height = H(i.height + i.depth), i.depth && (s.style.verticalAlign = H(-i.depth)), i.children.unshift(s), i = O(["thinbox"], [i], e), O(["mord", "vbox"], [i], e);
}, mathmlBuilder: (t9, e) => {
  var r = new B("mpadded", [le(t9.body, e)]);
  if (t9.alignment !== "rlap") {
    var n = t9.alignment === "llap" ? "-1" : "-0.5";
    r.setAttribute("lspace", n + "width");
  }
  return r.setAttribute("width", "0px"), r;
} });
P({ type: "styling", names: ["\\(", "$"], props: { numArgs: 0, allowedInText: true, allowedInMath: false }, handler(t9, e) {
  var { funcName: r, parser: n } = t9, i = n.mode;
  n.switchMode("math");
  var s = r === "\\(" ? "\\)" : "$", a = n.parseExpression(false, s);
  return n.expect(s), n.switchMode(i), { type: "styling", mode: n.mode, style: "text", resetFont: true, body: a };
} });
P({ type: "text", names: ["\\)", "\\]"], props: { numArgs: 0, allowedInText: true, allowedInMath: false }, handler(t9, e) {
  throw new N("Mismatched " + t9.funcName);
} });
var bu = (t9, e) => {
  switch (e.style.size) {
    case G.DISPLAY.size:
      return t9.display;
    case G.TEXT.size:
      return t9.text;
    case G.SCRIPT.size:
      return t9.script;
    case G.SCRIPTSCRIPT.size:
      return t9.scriptscript;
    default:
      return t9.text;
  }
};
P({ type: "mathchoice", names: ["\\mathchoice"], props: { numArgs: 4, primitive: true }, handler: (t9, e) => {
  var { parser: r } = t9;
  return { type: "mathchoice", mode: r.mode, display: Te(e[0]), text: Te(e[1]), script: Te(e[2]), scriptscript: Te(e[3]) };
}, htmlBuilder: (t9, e) => {
  var r = bu(t9, e), n = Re(r, e, false);
  return sr(n);
}, mathmlBuilder: (t9, e) => {
  var r = bu(t9, e);
  return Mr(r, e);
} });
var L1 = (t9, e, r, n, i, s, a) => {
  t9 = O([], [t9]);
  var o = r && nr(r), l, u;
  if (e) {
    var c = ie(e, n.havingStyle(i.sup()), n);
    u = { elem: c, kern: Math.max(n.fontMetrics().bigOpSpacing1, n.fontMetrics().bigOpSpacing3 - c.depth) };
  }
  if (r) {
    var h = ie(r, n.havingStyle(i.sub()), n);
    l = { elem: h, kern: Math.max(n.fontMetrics().bigOpSpacing2, n.fontMetrics().bigOpSpacing4 - h.height) };
  }
  var p;
  if (u && l) {
    var g = n.fontMetrics().bigOpSpacing5 + l.elem.height + l.elem.depth + l.kern + t9.depth + a;
    p = ne({ positionType: "bottom", positionData: g, children: [{ type: "kern", size: n.fontMetrics().bigOpSpacing5 }, { type: "elem", elem: l.elem, marginLeft: H(-s) }, { type: "kern", size: l.kern }, { type: "elem", elem: t9 }, { type: "kern", size: u.kern }, { type: "elem", elem: u.elem, marginLeft: H(s) }, { type: "kern", size: n.fontMetrics().bigOpSpacing5 }] });
  } else if (l) {
    var y = t9.height - a;
    p = ne({ positionType: "top", positionData: y, children: [{ type: "kern", size: n.fontMetrics().bigOpSpacing5 }, { type: "elem", elem: l.elem, marginLeft: H(-s) }, { type: "kern", size: l.kern }, { type: "elem", elem: t9 }] });
  } else if (u) {
    var S = t9.depth + a;
    p = ne({ positionType: "bottom", positionData: S, children: [{ type: "elem", elem: t9 }, { type: "kern", size: u.kern }, { type: "elem", elem: u.elem, marginLeft: H(s) }, { type: "kern", size: n.fontMetrics().bigOpSpacing5 }] });
  } else return t9;
  var A = [p];
  if (l && s !== 0 && !o) {
    var T = O(["mspace"], [], n);
    T.style.marginRight = H(s), A.unshift(T);
  }
  return O(["mop", "op-limits"], A, n);
}, z1 = /* @__PURE__ */ new Set(["\\smallint"]), Mn = (t9, e) => {
  var r, n, i = false, s;
  t9.type === "supsub" ? (r = t9.sup, n = t9.sub, s = K(t9.base, "op"), i = true) : s = K(t9, "op");
  var a = e.style, o = false;
  a.size === G.DISPLAY.size && s.symbol && !z1.has(s.name) && (o = true);
  var l, u;
  if (s.symbol) {
    var c = o ? "Size2-Regular" : "Size1-Regular", h = "";
    if ((s.name === "\\oiint" || s.name === "\\oiiint") && (h = s.name.slice(1), s.name = h === "oiint" ? "\\iint" : "\\iiint"), l = Ue(s.name, c, "math", e, ["mop", "op-symbol", o ? "large-op" : "small-op"]), u = l.italic, h.length > 0) {
      var p = Qd(h + "Size" + (o ? "2" : "1"), e);
      l = ne({ positionType: "individualShift", children: [{ type: "elem", elem: l, shift: 0 }, { type: "elem", elem: p, shift: o ? 0.08 : 0 }] }), s.name = "\\" + h, l.classes.unshift("mop"), l.italic = u;
    }
  } else if (s.body) {
    var g = Re(s.body, e, true);
    g.length === 1 && g[0] instanceof ut ? (l = g[0], l.classes[0] = "mop") : l = O(["mop"], g, e);
  } else {
    for (var y = [], S = 1; S < s.name.length; S++) y.push(bo(s.name[S], s.mode, e));
    l = O(["mop"], y, e);
  }
  var A = 0, T = 0;
  if ((l instanceof ut || s.name === "\\oiint" || s.name === "\\oiiint") && !s.suppressBaseShift) {
    var L;
    A = (l.height - l.depth) / 2 - e.fontMetrics().axisHeight, T = (L = l.italic) != null ? L : 0;
  }
  return i ? L1(l, r, n, e, a, T, A) : (A && (l.style.position = "relative", l.style.top = H(A)), l);
}, ai = (t9, e) => {
  var r;
  if (t9.symbol) r = new B("mo", [wt(t9.name, t9.mode)]), z1.has(t9.name) && r.setAttribute("largeop", "false");
  else if (t9.body) r = new B("mo", dt(t9.body, e));
  else {
    r = new B("mi", [new Me(t9.name.slice(1))]);
    var n = new B("mo", [wt("\u2061", "text")]);
    t9.parentIsSupSub ? r = new B("mrow", [r, n]) : r = r1([r, n]);
  }
  return r;
}, y7 = { "\u220F": "\\prod", "\u2210": "\\coprod", "\u2211": "\\sum", "\u22C0": "\\bigwedge", "\u22C1": "\\bigvee", "\u22C2": "\\bigcap", "\u22C3": "\\bigcup", "\u2A00": "\\bigodot", "\u2A01": "\\bigoplus", "\u2A02": "\\bigotimes", "\u2A04": "\\biguplus", "\u2A06": "\\bigsqcup" };
P({ type: "op", names: ["\\coprod", "\\bigvee", "\\bigwedge", "\\biguplus", "\\bigcap", "\\bigcup", "\\intop", "\\prod", "\\sum", "\\bigotimes", "\\bigoplus", "\\bigodot", "\\bigsqcup", "\\smallint", "\u220F", "\u2210", "\u2211", "\u22C0", "\u22C1", "\u22C2", "\u22C3", "\u2A00", "\u2A01", "\u2A02", "\u2A04", "\u2A06"], props: { numArgs: 0 }, handler: (t9, e) => {
  var { parser: r, funcName: n } = t9, i = n;
  return i.length === 1 && (i = y7[i]), { type: "op", mode: r.mode, limits: true, parentIsSupSub: false, symbol: true, name: i };
}, htmlBuilder: Mn, mathmlBuilder: ai });
P({ type: "op", names: ["\\mathop"], props: { numArgs: 1, primitive: true }, handler: (t9, e) => {
  var { parser: r } = t9, n = e[0];
  return { type: "op", mode: r.mode, limits: false, parentIsSupSub: false, symbol: false, body: Te(n) };
}, htmlBuilder: Mn, mathmlBuilder: ai });
var w7 = { "\u222B": "\\int", "\u222C": "\\iint", "\u222D": "\\iiint", "\u222E": "\\oint", "\u222F": "\\oiint", "\u2230": "\\oiiint" };
P({ type: "op", names: ["\\arcsin", "\\arccos", "\\arctan", "\\arctg", "\\arcctg", "\\arg", "\\ch", "\\cos", "\\cosec", "\\cosh", "\\cot", "\\cotg", "\\coth", "\\csc", "\\ctg", "\\cth", "\\deg", "\\dim", "\\exp", "\\hom", "\\ker", "\\lg", "\\ln", "\\log", "\\sec", "\\sin", "\\sinh", "\\sh", "\\tan", "\\tanh", "\\tg", "\\th"], props: { numArgs: 0 }, handler(t9) {
  var { parser: e, funcName: r } = t9;
  return { type: "op", mode: e.mode, limits: false, parentIsSupSub: false, symbol: false, name: r };
}, htmlBuilder: Mn, mathmlBuilder: ai });
P({ type: "op", names: ["\\det", "\\gcd", "\\inf", "\\lim", "\\max", "\\min", "\\Pr", "\\sup"], props: { numArgs: 0 }, handler(t9) {
  var { parser: e, funcName: r } = t9;
  return { type: "op", mode: e.mode, limits: true, parentIsSupSub: false, symbol: false, name: r };
}, htmlBuilder: Mn, mathmlBuilder: ai });
P({ type: "op", names: ["\\int", "\\iint", "\\iiint", "\\oint", "\\oiint", "\\oiiint", "\u222B", "\u222C", "\u222D", "\u222E", "\u222F", "\u2230"], props: { numArgs: 0, allowedInArgument: true }, handler(t9) {
  var { parser: e, funcName: r } = t9, n = r;
  return n.length === 1 && (n = w7[n]), { type: "op", mode: e.mode, limits: false, parentIsSupSub: false, symbol: true, name: n };
}, htmlBuilder: Mn, mathmlBuilder: ai });
var R1 = (t9, e) => {
  var r, n, i = false, s;
  t9.type === "supsub" ? (r = t9.sup, n = t9.sub, s = K(t9.base, "operatorname"), i = true) : s = K(t9, "operatorname");
  var a;
  if (s.body.length > 0) {
    for (var o = s.body.map((h) => {
      var p = "text" in h ? h.text : void 0;
      return typeof p == "string" ? { type: "textord", mode: h.mode, text: p } : h;
    }), l = Re(o, e.withFont("mathrm"), true), u = 0; u < l.length; u++) {
      var c = l[u];
      c instanceof ut && (c.text = c.text.replace(/\u2212/, "-").replace(/\u2217/, "*"));
    }
    a = O(["mop"], l, e);
  } else a = O(["mop"], [], e);
  return i ? L1(a, r, n, e, e.style, 0, 0) : a;
}, x7 = (t9, e) => {
  for (var r = dt(t9.body, e.withFont("mathrm")), n = true, i = 0; i < r.length; i++) {
    var s = r[i];
    if (!(s instanceof n1)) if (s instanceof B) switch (s.type) {
      case "mi":
      case "mn":
      case "mspace":
      case "mtext":
        break;
      case "mo": {
        var a = s.children[0];
        s.children.length === 1 && a instanceof Me ? a.text = a.text.replace(/\u2212/, "-").replace(/\u2217/, "*") : n = false;
        break;
      }
      default:
        n = false;
    }
    else n = false;
  }
  if (n) {
    var o = r.map((c) => c.toText()).join("");
    r = [new Me(o)];
  }
  var l = new B("mi", r);
  l.setAttribute("mathvariant", "normal");
  var u = new B("mo", [wt("\u2061", "text")]);
  return t9.parentIsSupSub ? new B("mrow", [l, u]) : r1([l, u]);
};
P({ type: "operatorname", names: ["\\operatorname@", "\\operatornamewithlimits"], props: { numArgs: 1 }, handler: (t9, e) => {
  var { parser: r, funcName: n } = t9, i = e[0];
  return { type: "operatorname", mode: r.mode, body: Te(i), alwaysHandleSupSub: n === "\\operatornamewithlimits", limits: false, parentIsSupSub: false };
}, htmlBuilder: R1, mathmlBuilder: x7 });
v("\\operatorname", "\\@ifstar\\operatornamewithlimits\\operatorname@");
Qr({ type: "ordgroup", htmlBuilder(t9, e) {
  return t9.semisimple ? sr(Re(t9.body, e, false)) : O(["mord"], Re(t9.body, e, true), e);
}, mathmlBuilder(t9, e) {
  return Mr(t9.body, e, true);
} });
P({ type: "overline", names: ["\\overline"], props: { numArgs: 1 }, handler(t9, e) {
  var { parser: r } = t9, n = e[0];
  return { type: "overline", mode: r.mode, body: n };
}, htmlBuilder(t9, e) {
  var r = ie(t9.body, e.havingCrampedStyle()), n = xn("overline-line", e), i = e.fontMetrics().defaultRuleThickness, s = ne({ positionType: "firstBaseline", children: [{ type: "elem", elem: r }, { type: "kern", size: 3 * i }, { type: "elem", elem: n }, { type: "kern", size: i }] });
  return O(["mord", "overline"], [s], e);
}, mathmlBuilder(t9, e) {
  var r = new B("mo", [new Me("\u203E")]);
  r.setAttribute("stretchy", "true");
  var n = new B("mover", [le(t9.body, e), r]);
  return n.setAttribute("accent", "true"), n;
} });
P({ type: "phantom", names: ["\\phantom"], props: { numArgs: 1, allowedInText: true }, handler: (t9, e) => {
  var { parser: r } = t9, n = e[0];
  return { type: "phantom", mode: r.mode, body: Te(n) };
}, htmlBuilder: (t9, e) => {
  var r = Re(t9.body, e.withPhantom(), false);
  return sr(r);
}, mathmlBuilder: (t9, e) => {
  var r = dt(t9.body, e);
  return new B("mphantom", r);
} });
v("\\hphantom", "\\smash{\\phantom{#1}}");
P({ type: "vphantom", names: ["\\vphantom"], props: { numArgs: 1, allowedInText: true }, handler: (t9, e) => {
  var { parser: r } = t9, n = e[0];
  return { type: "vphantom", mode: r.mode, body: n };
}, htmlBuilder: (t9, e) => {
  var r = O(["inner"], [ie(t9.body, e.withPhantom())]), n = O(["fix"], []);
  return O(["mord", "rlap"], [r, n], e);
}, mathmlBuilder: (t9, e) => {
  var r = dt(Te(t9.body), e), n = new B("mphantom", r), i = new B("mpadded", [n]);
  return i.setAttribute("width", "0px"), i;
} });
P({ type: "raisebox", names: ["\\raisebox"], props: { numArgs: 2, argTypes: ["size", "hbox"], allowedInText: true }, handler(t9, e) {
  var { parser: r } = t9, n = K(e[0], "size").value, i = e[1];
  return { type: "raisebox", mode: r.mode, dy: n, body: i };
}, htmlBuilder(t9, e) {
  var r = ie(t9.body, e), n = be(t9.dy, e);
  return ne({ positionType: "shift", positionData: -n, children: [{ type: "elem", elem: r }] });
}, mathmlBuilder(t9, e) {
  var r = new B("mpadded", [le(t9.body, e)]), n = t9.dy.number + t9.dy.unit;
  return r.setAttribute("voffset", n), r;
} });
P({ type: "internal", names: ["\\relax"], props: { numArgs: 0, allowedInText: true, allowedInArgument: true }, handler(t9) {
  var { parser: e } = t9;
  return { type: "internal", mode: e.mode };
} });
P({ type: "rule", names: ["\\rule"], props: { numArgs: 2, numOptionalArgs: 1, allowedInText: true, allowedInMath: true, argTypes: ["size", "size", "size"] }, handler(t9, e, r) {
  var { parser: n } = t9, i = r[0], s = K(e[0], "size"), a = K(e[1], "size");
  return { type: "rule", mode: n.mode, shift: i && K(i, "size").value, width: s.value, height: a.value };
}, htmlBuilder(t9, e) {
  var r = O(["mord", "rule"], [], e), n = be(t9.width, e), i = be(t9.height, e), s = t9.shift ? be(t9.shift, e) : 0;
  return r.style.borderRightWidth = H(n), r.style.borderTopWidth = H(i), r.style.bottom = H(s), r.width = n, r.height = i + s, r.depth = -s, r.maxFontSize = i * 1.125 * e.sizeMultiplier, r;
}, mathmlBuilder(t9, e) {
  var r = be(t9.width, e), n = be(t9.height, e), i = t9.shift ? be(t9.shift, e) : 0, s = e.color && e.getColor() || "black", a = new B("mspace");
  a.setAttribute("mathbackground", s), a.setAttribute("width", H(r)), a.setAttribute("height", H(n));
  var o = new B("mpadded", [a]);
  return i >= 0 ? o.setAttribute("height", H(i)) : (o.setAttribute("height", H(i)), o.setAttribute("depth", H(-i))), o.setAttribute("voffset", H(i)), o;
} });
function O1(t9, e, r) {
  for (var n = Re(t9, e, false), i = e.sizeMultiplier / r.sizeMultiplier, s = 0; s < n.length; s++) {
    var a = n[s].classes.indexOf("sizing");
    a < 0 ? Array.prototype.push.apply(n[s].classes, e.sizingClasses(r)) : n[s].classes[a + 1] === "reset-size" + e.size && (n[s].classes[a + 1] = "reset-size" + r.size), n[s].height *= i, n[s].depth *= i;
  }
  return sr(n);
}
var yu = ["\\tiny", "\\sixptsize", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"], S7 = (t9, e) => {
  var r = e.havingSize(t9.size);
  return O1(t9.body, r, e);
};
P({ type: "sizing", names: yu, props: { numArgs: 0, allowedInText: true }, handler: (t9, e) => {
  var { breakOnTokenText: r, funcName: n, parser: i } = t9, s = i.parseExpression(false, r);
  return { type: "sizing", mode: i.mode, size: yu.indexOf(n) + 1, body: s };
}, htmlBuilder: S7, mathmlBuilder: (t9, e) => {
  var r = e.havingSize(t9.size), n = dt(t9.body, r), i = new B("mstyle", n);
  return i.setAttribute("mathsize", H(r.sizeMultiplier)), i;
} });
P({ type: "smash", names: ["\\smash"], props: { numArgs: 1, numOptionalArgs: 1, allowedInText: true }, handler: (t9, e, r) => {
  var { parser: n } = t9, i = false, s = false, a = r[0] && K(r[0], "ordgroup");
  if (a) for (var o, l = 0; l < a.body.length; ++l) {
    var u = a.body[l];
    if (o = Bs(u).text, o === "t") i = true;
    else if (o === "b") s = true;
    else {
      i = false, s = false;
      break;
    }
  }
  else i = true, s = true;
  var c = e[0];
  return { type: "smash", mode: n.mode, body: c, smashHeight: i, smashDepth: s };
}, htmlBuilder: (t9, e) => {
  var r = O([], [ie(t9.body, e)]);
  if (!t9.smashHeight && !t9.smashDepth) return r;
  if (t9.smashHeight && (r.height = 0), t9.smashDepth && (r.depth = 0), t9.smashHeight && t9.smashDepth) return O(["mord", "smash"], [r], e);
  if (r.children) for (var n = 0; n < r.children.length; n++) t9.smashHeight && (r.children[n].height = 0), t9.smashDepth && (r.children[n].depth = 0);
  var i = ne({ positionType: "firstBaseline", children: [{ type: "elem", elem: r }] });
  return O(["mord"], [i], e);
}, mathmlBuilder: (t9, e) => {
  var r = new B("mpadded", [le(t9.body, e)]);
  return t9.smashHeight && r.setAttribute("height", "0px"), t9.smashDepth && r.setAttribute("depth", "0px"), r;
} });
P({ type: "sqrt", names: ["\\sqrt"], props: { numArgs: 1, numOptionalArgs: 1 }, handler(t9, e, r) {
  var { parser: n } = t9, i = r[0], s = e[0];
  return { type: "sqrt", mode: n.mode, body: s, index: i };
}, htmlBuilder(t9, e) {
  var r = ie(t9.body, e.havingCrampedStyle());
  r.height === 0 && (r.height = e.fontMetrics().xHeight), r = Sn(r, e);
  var n = e.fontMetrics(), i = n.defaultRuleThickness, s = i;
  e.style.id < G.TEXT.id && (s = e.fontMetrics().xHeight);
  var a = i + s / 4, o = r.height + r.depth + a + i, { span: l, ruleWidth: u, advanceWidth: c } = l7(o, e), h = l.height - u;
  h > r.height + r.depth + a && (a = (a + h - r.height - r.depth) / 2);
  var p = l.height - r.height - a - u;
  r.style.paddingLeft = H(c);
  var g = ne({ positionType: "firstBaseline", children: [{ type: "elem", elem: r, wrapperClasses: ["svg-align"] }, { type: "kern", size: -(r.height + p) }, { type: "elem", elem: l }, { type: "kern", size: u }] });
  if (t9.index) {
    var y = e.havingStyle(G.SCRIPTSCRIPT), S = ie(t9.index, y, e), A = 0.6 * (g.height - g.depth), T = ne({ positionType: "shift", positionData: -A, children: [{ type: "elem", elem: S }] }), L = O(["root"], [T]);
    return O(["mord", "sqrt"], [L, g], e);
  } else return O(["mord", "sqrt"], [g], e);
}, mathmlBuilder(t9, e) {
  var { body: r, index: n } = t9;
  return n ? new B("mroot", [le(r, e), le(n, e)]) : new B("msqrt", [le(r, e)]);
} });
var C0 = { display: G.DISPLAY, text: G.TEXT, script: G.SCRIPT, scriptscript: G.SCRIPTSCRIPT };
function k7(t9) {
  return t9 in C0;
}
P({ type: "styling", names: ["\\displaystyle", "\\textstyle", "\\scriptstyle", "\\scriptscriptstyle"], props: { numArgs: 0, allowedInText: true, primitive: true }, handler(t9, e) {
  var { breakOnTokenText: r, funcName: n, parser: i } = t9, s = i.parseExpression(true, r), a = n.slice(1, n.length - 5);
  if (!k7(a)) throw new Error("Unknown style: " + a);
  return { type: "styling", mode: i.mode, style: a, body: s };
}, htmlBuilder(t9, e) {
  var r = C0[t9.style], n = e.havingStyle(r);
  return t9.resetFont && (n = n.withFont("")), O1(t9.body, n, e);
}, mathmlBuilder(t9, e) {
  var r = C0[t9.style], n = e.havingStyle(r);
  t9.resetFont && (n = n.withFont(""));
  var i = dt(t9.body, n), s = new B("mstyle", i), a = { display: ["0", "true"], text: ["0", "false"], script: ["1", "false"], scriptscript: ["2", "false"] }, o = a[t9.style];
  return s.setAttribute("scriptlevel", o[0]), s.setAttribute("displaystyle", o[1]), s;
} });
var A7 = function(e, r) {
  var n = e.base;
  if (n) if (n.type === "op") {
    var i = n.limits && (r.style.size === G.DISPLAY.size || n.alwaysHandleSupSub);
    return i ? Mn : null;
  } else if (n.type === "operatorname") {
    var s = n.alwaysHandleSupSub && (r.style.size === G.DISPLAY.size || n.limits);
    return s ? R1 : null;
  } else {
    if (n.type === "accent") return nr(n.base) ? So : null;
    if (n.type === "horizBrace") {
      var a = !e.sub;
      return a === n.isOver ? E1 : null;
    } else return null;
  }
  else return null;
};
Qr({ type: "supsub", htmlBuilder(t9, e) {
  var r = A7(t9, e);
  if (r) return r(t9, e);
  var { base: n, sup: i, sub: s } = t9, a = ie(n, e), o, l, u = e.fontMetrics(), c = 0, h = 0, p = n && nr(n);
  if (i) {
    var g = e.havingStyle(e.style.sup());
    o = ie(i, g, e), p || (c = a.height - g.fontMetrics().supDrop * g.sizeMultiplier / e.sizeMultiplier);
  }
  if (s) {
    var y = e.havingStyle(e.style.sub());
    l = ie(s, y, e), p || (h = a.depth + y.fontMetrics().subDrop * y.sizeMultiplier / e.sizeMultiplier);
  }
  var S;
  e.style === G.DISPLAY ? S = u.sup1 : e.style.cramped ? S = u.sup3 : S = u.sup2;
  var A = e.sizeMultiplier, T = H(0.5 / u.ptPerEm / A), L = null;
  if (l) {
    var C = t9.base && t9.base.type === "op" && t9.base.name && (t9.base.name === "\\oiint" || t9.base.name === "\\oiiint");
    if (a instanceof ut || C) {
      var b;
      L = H(-((b = a.italic) != null ? b : 0));
    }
  }
  var R;
  if (o && l) {
    c = Math.max(c, S, o.depth + 0.25 * u.xHeight), h = Math.max(h, u.sub2);
    var M = u.defaultRuleThickness, D = 4 * M;
    if (c - o.depth - (l.height - h) < D) {
      h = D - (c - o.depth) + l.height;
      var F = 0.8 * u.xHeight - (c - o.depth);
      F > 0 && (c += F, h -= F);
    }
    var j = [{ type: "elem", elem: l, shift: h, marginRight: T, marginLeft: L }, { type: "elem", elem: o, shift: -c, marginRight: T }];
    R = ne({ positionType: "individualShift", children: j });
  } else if (l) {
    h = Math.max(h, u.sub1, l.height - 0.8 * u.xHeight);
    var Y = [{ type: "elem", elem: l, marginLeft: L, marginRight: T }];
    R = ne({ positionType: "shift", positionData: h, children: Y });
  } else if (o) c = Math.max(c, S, o.depth + 0.25 * u.xHeight), R = ne({ positionType: "shift", positionData: -c, children: [{ type: "elem", elem: o, marginRight: T }] });
  else throw new Error("supsub must have either sup or sub.");
  var J = S0(a, "right") || "mord";
  return O([J], [a, O(["msupsub"], [R])], e);
}, mathmlBuilder(t9, e) {
  var r = false, n, i;
  t9.base && t9.base.type === "horizBrace" && (i = !!t9.sup, i === t9.base.isOver && (r = true, n = t9.base.isOver)), t9.base && (t9.base.type === "op" || t9.base.type === "operatorname") && (t9.base.parentIsSupSub = true);
  var s = [le(t9.base, e)];
  t9.sub && s.push(le(t9.sub, e)), t9.sup && s.push(le(t9.sup, e));
  var a;
  if (r) a = n ? "mover" : "munder";
  else if (t9.sub) if (t9.sup) {
    var u = t9.base;
    u && u.type === "op" && u.limits && e.style === G.DISPLAY || u && u.type === "operatorname" && u.alwaysHandleSupSub && (e.style === G.DISPLAY || u.limits) ? a = "munderover" : a = "msubsup";
  } else {
    var l = t9.base;
    l && l.type === "op" && l.limits && (e.style === G.DISPLAY || l.alwaysHandleSupSub) || l && l.type === "operatorname" && l.alwaysHandleSupSub && (l.limits || e.style === G.DISPLAY) ? a = "munder" : a = "msub";
  }
  else {
    var o = t9.base;
    o && o.type === "op" && o.limits && (e.style === G.DISPLAY || o.alwaysHandleSupSub) || o && o.type === "operatorname" && o.alwaysHandleSupSub && (o.limits || e.style === G.DISPLAY) ? a = "mover" : a = "msup";
  }
  return new B(a, s);
} });
Qr({ type: "atom", htmlBuilder(t9, e) {
  return bo(t9.text, t9.mode, e, ["m" + t9.family]);
}, mathmlBuilder(t9, e) {
  var r = new B("mo", [wt(t9.text, t9.mode)]);
  if (t9.family === "bin") {
    var n = xo(t9, e);
    n === "bold-italic" && r.setAttribute("mathvariant", n);
  } else t9.family === "punct" ? r.setAttribute("separator", "true") : (t9.family === "open" || t9.family === "close") && r.setAttribute("stretchy", "false");
  return r;
} });
var D1 = { mi: "italic", mn: "normal", mtext: "normal" };
Qr({ type: "mathord", htmlBuilder(t9, e) {
  return Ds(t9, e, "mathord");
}, mathmlBuilder(t9, e) {
  var r = new B("mi", [wt(t9.text, t9.mode, e)]), n = xo(t9, e) || "italic";
  return n !== D1[r.type] && r.setAttribute("mathvariant", n), r;
} });
Qr({ type: "textord", htmlBuilder(t9, e) {
  return Ds(t9, e, "textord");
}, mathmlBuilder(t9, e) {
  var r = wt(t9.text, t9.mode, e), n = xo(t9, e) || "normal", i;
  return t9.mode === "text" ? i = new B("mtext", [r]) : /[0-9]/.test(t9.text) ? i = new B("mn", [r]) : t9.text === "\\prime" ? i = new B("mo", [r]) : i = new B("mi", [r]), n !== D1[i.type] && i.setAttribute("mathvariant", n), i;
} });
var Aa = { "\\nobreak": "nobreak", "\\allowbreak": "allowbreak" }, Ta = { " ": {}, "\\ ": {}, "~": { className: "nobreak" }, "\\space": {}, "\\nobreakspace": { className: "nobreak" } };
Qr({ type: "spacing", htmlBuilder(t9, e) {
  if (Ta.hasOwnProperty(t9.text)) {
    var r = Ta[t9.text].className || "";
    if (t9.mode === "text") {
      var n = Ds(t9, e, "textord");
      return n.classes.push(r), n;
    } else return O(["mspace", r], [bo(t9.text, t9.mode, e)], e);
  } else {
    if (Aa.hasOwnProperty(t9.text)) return O(["mspace", Aa[t9.text]], [], e);
    throw new N('Unknown type of space "' + t9.text + '"');
  }
}, mathmlBuilder(t9, e) {
  var r;
  if (Ta.hasOwnProperty(t9.text)) r = new B("mtext", [new Me("\xA0")]);
  else {
    if (Aa.hasOwnProperty(t9.text)) return new B("mspace");
    throw new N('Unknown type of space "' + t9.text + '"');
  }
  return r;
} });
var wu = () => {
  var t9 = new B("mtd", []);
  return t9.setAttribute("width", "50%"), t9;
};
Qr({ type: "tag", mathmlBuilder(t9, e) {
  var r = new B("mtable", [new B("mtr", [wu(), new B("mtd", [Mr(t9.body, e)]), wu(), new B("mtd", [Mr(t9.tag, e)])])]);
  return r.setAttribute("width", "100%"), r;
} });
var xu = { "\\text": void 0, "\\textrm": "textrm", "\\textsf": "textsf", "\\texttt": "texttt", "\\textnormal": "textrm" }, Su = { "\\textbf": "textbf", "\\textmd": "textmd" }, T7 = { "\\textit": "textit", "\\textup": "textup" }, ku = (t9, e) => {
  var r = t9.font;
  if (r) {
    if (xu[r]) return e.withTextFontFamily(xu[r]);
    if (Su[r]) return e.withTextFontWeight(Su[r]);
    if (r === "\\emph") return e.fontShape === "textit" ? e.withTextFontShape("textup") : e.withTextFontShape("textit");
  } else return e;
  return e.withTextFontShape(T7[r]);
};
P({ type: "text", names: ["\\text", "\\textrm", "\\textsf", "\\texttt", "\\textnormal", "\\textbf", "\\textmd", "\\textit", "\\textup", "\\emph"], props: { numArgs: 1, argTypes: ["text"], allowedInArgument: true, allowedInText: true }, handler(t9, e) {
  var { parser: r, funcName: n } = t9, i = e[0];
  return { type: "text", mode: r.mode, body: Te(i), font: n };
}, htmlBuilder(t9, e) {
  var r = ku(t9, e), n = Re(t9.body, r, true);
  return O(["mord", "text"], n, r);
}, mathmlBuilder(t9, e) {
  var r = ku(t9, e);
  return Mr(t9.body, r);
} });
P({ type: "underline", names: ["\\underline"], props: { numArgs: 1, allowedInText: true }, handler(t9, e) {
  var { parser: r } = t9;
  return { type: "underline", mode: r.mode, body: e[0] };
}, htmlBuilder(t9, e) {
  var r = ie(t9.body, e), n = xn("underline-line", e), i = e.fontMetrics().defaultRuleThickness, s = ne({ positionType: "top", positionData: r.height, children: [{ type: "kern", size: i }, { type: "elem", elem: n }, { type: "kern", size: 3 * i }, { type: "elem", elem: r }] });
  return O(["mord", "underline"], [s], e);
}, mathmlBuilder(t9, e) {
  var r = new B("mo", [new Me("\u203E")]);
  r.setAttribute("stretchy", "true");
  var n = new B("munder", [le(t9.body, e), r]);
  return n.setAttribute("accentunder", "true"), n;
} });
P({ type: "vcenter", names: ["\\vcenter"], props: { numArgs: 1, argTypes: ["original"], allowedInText: false }, handler(t9, e) {
  var { parser: r } = t9;
  return { type: "vcenter", mode: r.mode, body: e[0] };
}, htmlBuilder(t9, e) {
  var r = ie(t9.body, e), n = e.fontMetrics().axisHeight, i = 0.5 * (r.height - n - (r.depth + n));
  return ne({ positionType: "shift", positionData: i, children: [{ type: "elem", elem: r }] });
}, mathmlBuilder(t9, e) {
  var r = new B("mpadded", [le(t9.body, e)], ["vcenter"]);
  return new B("mrow", [r]);
} });
P({ type: "verb", names: ["\\verb"], props: { numArgs: 0, allowedInText: true }, handler(t9, e, r) {
  throw new N("\\verb ended by end of line instead of matching delimiter");
}, htmlBuilder(t9, e) {
  for (var r = Au(t9), n = [], i = e.havingStyle(e.style.text()), s = 0; s < r.length; s++) {
    var a = r[s];
    a === "~" && (a = "\\textasciitilde"), n.push(Ue(a, "Typewriter-Regular", t9.mode, i, ["mord", "texttt"]));
  }
  return O(["mord", "text"].concat(i.sizingClasses(e)), Xd(n), i);
}, mathmlBuilder(t9, e) {
  var r = new Me(Au(t9)), n = new B("mtext", [r]);
  return n.setAttribute("mathvariant", "monospace"), n;
} });
var Au = (t9) => t9.body.replace(/ /g, t9.star ? "\u2423" : "\xA0"), yr = e1, I1 = `[ \r
	]`, M7 = "\\\\[a-zA-Z@]+", C7 = "\\\\[^\uD800-\uDFFF]", E7 = "(" + M7 + ")" + I1 + "*", L7 = `\\\\(
|[ \r	]+
?)[ \r	]*`, E0 = "[\u0300-\u036F]", z7 = new RegExp(E0 + "+$"), R7 = "(" + I1 + "+)|" + (L7 + "|") + "([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]" + (E0 + "*") + "|[\uD800-\uDBFF][\uDC00-\uDFFF]" + (E0 + "*") + "|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5" + ("|" + E7) + ("|" + C7 + ")");
class Tu {
  constructor(e, r) {
    this.input = void 0, this.settings = void 0, this.tokenRegex = void 0, this.catcodes = void 0, this.input = e, this.settings = r, this.tokenRegex = new RegExp(R7, "g"), this.catcodes = { "%": 14, "~": 13 };
  }
  setCatcode(e, r) {
    this.catcodes[e] = r;
  }
  lex() {
    var e = this.input, r = this.tokenRegex.lastIndex;
    if (r === e.length) return new ot("EOF", new Ze(this, r, r));
    var n = this.tokenRegex.exec(e);
    if (n === null || n.index !== r) throw new N("Unexpected character: '" + e[r] + "'", new ot(e[r], new Ze(this, r, r + 1)));
    var i = n[6] || n[3] || (n[2] ? "\\ " : " ");
    if (this.catcodes[i] === 14) {
      var s = e.indexOf(`
`, this.tokenRegex.lastIndex);
      return s === -1 ? (this.tokenRegex.lastIndex = e.length, this.settings.reportNonstrict("commentAtEnd", "% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")) : this.tokenRegex.lastIndex = s + 1, this.lex();
    }
    return new ot(i, new Ze(this, r, this.tokenRegex.lastIndex));
  }
}
class O7 {
  constructor(e, r) {
    e === void 0 && (e = {}), r === void 0 && (r = {}), this.current = void 0, this.builtins = void 0, this.undefStack = void 0, this.current = r, this.builtins = e, this.undefStack = [];
  }
  beginGroup() {
    this.undefStack.push({});
  }
  endGroup() {
    if (this.undefStack.length === 0) throw new N("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");
    var e = this.undefStack.pop();
    for (var r in e) e.hasOwnProperty(r) && (e[r] == null ? delete this.current[r] : this.current[r] = e[r]);
  }
  endGroups() {
    for (; this.undefStack.length > 0; ) this.endGroup();
  }
  has(e) {
    return this.current.hasOwnProperty(e) || this.builtins.hasOwnProperty(e);
  }
  get(e) {
    return this.current.hasOwnProperty(e) ? this.current[e] : this.builtins[e];
  }
  set(e, r, n) {
    if (n === void 0 && (n = false), n) {
      for (var i = 0; i < this.undefStack.length; i++) delete this.undefStack[i][e];
      this.undefStack.length > 0 && (this.undefStack[this.undefStack.length - 1][e] = r);
    } else {
      var s = this.undefStack[this.undefStack.length - 1];
      s && !s.hasOwnProperty(e) && (s[e] = this.current[e]);
    }
    r == null ? delete this.current[e] : this.current[e] = r;
  }
}
var D7 = k1;
v("\\noexpand", function(t9) {
  var e = t9.popToken();
  return t9.isExpandable(e.text) && (e.noexpand = true, e.treatAsRelax = true), { tokens: [e], numArgs: 0 };
});
v("\\expandafter", function(t9) {
  var e = t9.popToken();
  return t9.expandOnce(true), { tokens: [e], numArgs: 0 };
});
v("\\@firstoftwo", function(t9) {
  var e = t9.consumeArgs(2);
  return { tokens: e[0], numArgs: 0 };
});
v("\\@secondoftwo", function(t9) {
  var e = t9.consumeArgs(2);
  return { tokens: e[1], numArgs: 0 };
});
v("\\@ifnextchar", function(t9) {
  var e = t9.consumeArgs(3);
  t9.consumeSpaces();
  var r = t9.future();
  return e[0].length === 1 && e[0][0].text === r.text ? { tokens: e[1], numArgs: 0 } : { tokens: e[2], numArgs: 0 };
});
v("\\@ifstar", "\\@ifnextchar *{\\@firstoftwo{#1}}");
v("\\TextOrMath", function(t9) {
  var e = t9.consumeArgs(2);
  return t9.mode === "text" ? { tokens: e[0], numArgs: 0 } : { tokens: e[1], numArgs: 0 };
});
var Mu = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, a: 10, A: 10, b: 11, B: 11, c: 12, C: 12, d: 13, D: 13, e: 14, E: 14, f: 15, F: 15 };
v("\\char", function(t9) {
  var e = t9.popToken(), r, n = 0;
  if (e.text === "'") r = 8, e = t9.popToken();
  else if (e.text === '"') r = 16, e = t9.popToken();
  else if (e.text === "`") if (e = t9.popToken(), e.text[0] === "\\") n = e.text.charCodeAt(1);
  else {
    if (e.text === "EOF") throw new N("\\char` missing argument");
    n = e.text.charCodeAt(0);
  }
  else r = 10;
  if (r) {
    if (n = Mu[e.text], n == null || n >= r) throw new N("Invalid base-" + r + " digit " + e.text);
    for (var i; (i = Mu[t9.future().text]) != null && i < r; ) n *= r, n += i, t9.popToken();
  }
  return "\\@char{" + n + "}";
});
var Mo = (t9, e, r, n) => {
  var i = t9.consumeArg().tokens;
  if (i.length !== 1) throw new N("\\newcommand's first argument must be a macro name");
  var s = i[0].text, a = t9.isDefined(s);
  if (a && !e) throw new N("\\newcommand{" + s + "} attempting to redefine " + (s + "; use \\renewcommand"));
  if (!a && !r) throw new N("\\renewcommand{" + s + "} when command " + s + " does not yet exist; use \\newcommand");
  var o = 0;
  if (i = t9.consumeArg().tokens, i.length === 1 && i[0].text === "[") {
    for (var l = "", u = t9.expandNextToken(); u.text !== "]" && u.text !== "EOF"; ) l += u.text, u = t9.expandNextToken();
    if (!l.match(/^\s*[0-9]+\s*$/)) throw new N("Invalid number of arguments: " + l);
    o = parseInt(l), i = t9.consumeArg().tokens;
  }
  return a && n || t9.macros.set(s, { tokens: i, numArgs: o }), "";
};
v("\\newcommand", (t9) => Mo(t9, false, true, false));
v("\\renewcommand", (t9) => Mo(t9, true, false, false));
v("\\providecommand", (t9) => Mo(t9, true, true, true));
v("\\message", (t9) => {
  var e = t9.consumeArgs(1)[0];
  return console.log(e.reverse().map((r) => r.text).join("")), "";
});
v("\\errmessage", (t9) => {
  var e = t9.consumeArgs(1)[0];
  return console.error(e.reverse().map((r) => r.text).join("")), "";
});
v("\\show", (t9) => {
  var e = t9.popToken(), r = e.text;
  return console.log(e, t9.macros.get(r), yr[r], fe.math[r], fe.text[r]), "";
});
v("\\bgroup", "{");
v("\\egroup", "}");
v("~", "\\nobreakspace");
v("\\lq", "`");
v("\\rq", "'");
v("\\aa", "\\r a");
v("\\AA", "\\r A");
v("\\textcopyright", "\\html@mathml{\\textcircled{c}}{\\char`\xA9}");
v("\\copyright", "\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");
v("\\textregistered", "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}");
v("\u212C", "\\mathscr{B}");
v("\u2130", "\\mathscr{E}");
v("\u2131", "\\mathscr{F}");
v("\u210B", "\\mathscr{H}");
v("\u2110", "\\mathscr{I}");
v("\u2112", "\\mathscr{L}");
v("\u2133", "\\mathscr{M}");
v("\u211B", "\\mathscr{R}");
v("\u212D", "\\mathfrak{C}");
v("\u210C", "\\mathfrak{H}");
v("\u2128", "\\mathfrak{Z}");
v("\\Bbbk", "\\Bbb{k}");
v("\\llap", "\\mathllap{\\textrm{#1}}");
v("\\rlap", "\\mathrlap{\\textrm{#1}}");
v("\\clap", "\\mathclap{\\textrm{#1}}");
v("\\mathstrut", "\\vphantom{(}");
v("\\underbar", "\\underline{\\text{#1}}");
v("\\not", '\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}');
v("\\neq", "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}");
v("\\ne", "\\neq");
v("\u2260", "\\neq");
v("\\notin", "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}");
v("\u2209", "\\notin");
v("\u2258", "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}");
v("\u2259", "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}");
v("\u225A", "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}");
v("\u225B", "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}");
v("\u225D", "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}");
v("\u225E", "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}");
v("\u225F", "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}");
v("\u27C2", "\\perp");
v("\u203C", "\\mathclose{!\\mkern-0.8mu!}");
v("\u220C", "\\notni");
v("\u231C", "\\ulcorner");
v("\u231D", "\\urcorner");
v("\u231E", "\\llcorner");
v("\u231F", "\\lrcorner");
v("\xA9", "\\copyright");
v("\xAE", "\\textregistered");
v("\\ulcorner", '\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');
v("\\urcorner", '\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');
v("\\llcorner", '\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');
v("\\lrcorner", '\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');
v("\\vdots", "{\\varvdots\\rule{0pt}{15pt}}");
v("\u22EE", "\\vdots");
v("\\varGamma", "\\mathit{\\Gamma}");
v("\\varDelta", "\\mathit{\\Delta}");
v("\\varTheta", "\\mathit{\\Theta}");
v("\\varLambda", "\\mathit{\\Lambda}");
v("\\varXi", "\\mathit{\\Xi}");
v("\\varPi", "\\mathit{\\Pi}");
v("\\varSigma", "\\mathit{\\Sigma}");
v("\\varUpsilon", "\\mathit{\\Upsilon}");
v("\\varPhi", "\\mathit{\\Phi}");
v("\\varPsi", "\\mathit{\\Psi}");
v("\\varOmega", "\\mathit{\\Omega}");
v("\\substack", "\\begin{subarray}{c}#1\\end{subarray}");
v("\\colon", "\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");
v("\\boxed", "\\fbox{$\\displaystyle{#1}$}");
v("\\iff", "\\DOTSB\\;\\Longleftrightarrow\\;");
v("\\implies", "\\DOTSB\\;\\Longrightarrow\\;");
v("\\impliedby", "\\DOTSB\\;\\Longleftarrow\\;");
v("\\dddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");
v("\\ddddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");
var Cu = { ",": "\\dotsc", "\\not": "\\dotsb", "+": "\\dotsb", "=": "\\dotsb", "<": "\\dotsb", ">": "\\dotsb", "-": "\\dotsb", "*": "\\dotsb", ":": "\\dotsb", "\\DOTSB": "\\dotsb", "\\coprod": "\\dotsb", "\\bigvee": "\\dotsb", "\\bigwedge": "\\dotsb", "\\biguplus": "\\dotsb", "\\bigcap": "\\dotsb", "\\bigcup": "\\dotsb", "\\prod": "\\dotsb", "\\sum": "\\dotsb", "\\bigotimes": "\\dotsb", "\\bigoplus": "\\dotsb", "\\bigodot": "\\dotsb", "\\bigsqcup": "\\dotsb", "\\And": "\\dotsb", "\\longrightarrow": "\\dotsb", "\\Longrightarrow": "\\dotsb", "\\longleftarrow": "\\dotsb", "\\Longleftarrow": "\\dotsb", "\\longleftrightarrow": "\\dotsb", "\\Longleftrightarrow": "\\dotsb", "\\mapsto": "\\dotsb", "\\longmapsto": "\\dotsb", "\\hookrightarrow": "\\dotsb", "\\doteq": "\\dotsb", "\\mathbin": "\\dotsb", "\\mathrel": "\\dotsb", "\\relbar": "\\dotsb", "\\Relbar": "\\dotsb", "\\xrightarrow": "\\dotsb", "\\xleftarrow": "\\dotsb", "\\DOTSI": "\\dotsi", "\\int": "\\dotsi", "\\oint": "\\dotsi", "\\iint": "\\dotsi", "\\iiint": "\\dotsi", "\\iiiint": "\\dotsi", "\\idotsint": "\\dotsi", "\\DOTSX": "\\dotsx" }, I7 = /* @__PURE__ */ new Set(["bin", "rel"]);
v("\\dots", function(t9) {
  var e = "\\dotso", r = t9.expandAfterFuture().text;
  return r in Cu ? e = Cu[r] : (r.slice(0, 4) === "\\not" || r in fe.math && I7.has(fe.math[r].group)) && (e = "\\dotsb"), e;
});
var Co = { ")": true, "]": true, "\\rbrack": true, "\\}": true, "\\rbrace": true, "\\rangle": true, "\\rceil": true, "\\rfloor": true, "\\rgroup": true, "\\rmoustache": true, "\\right": true, "\\bigr": true, "\\biggr": true, "\\Bigr": true, "\\Biggr": true, $: true, ";": true, ".": true, ",": true };
v("\\dotso", function(t9) {
  var e = t9.future().text;
  return e in Co ? "\\ldots\\," : "\\ldots";
});
v("\\dotsc", function(t9) {
  var e = t9.future().text;
  return e in Co && e !== "," ? "\\ldots\\," : "\\ldots";
});
v("\\cdots", function(t9) {
  var e = t9.future().text;
  return e in Co ? "\\@cdots\\," : "\\@cdots";
});
v("\\dotsb", "\\cdots");
v("\\dotsm", "\\cdots");
v("\\dotsi", "\\!\\cdots");
v("\\dotsx", "\\ldots\\,");
v("\\DOTSI", "\\relax");
v("\\DOTSB", "\\relax");
v("\\DOTSX", "\\relax");
v("\\tmspace", "\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");
v("\\,", "\\tmspace+{3mu}{.1667em}");
v("\\thinspace", "\\,");
v("\\>", "\\mskip{4mu}");
v("\\:", "\\tmspace+{4mu}{.2222em}");
v("\\medspace", "\\:");
v("\\;", "\\tmspace+{5mu}{.2777em}");
v("\\thickspace", "\\;");
v("\\!", "\\tmspace-{3mu}{.1667em}");
v("\\negthinspace", "\\!");
v("\\negmedspace", "\\tmspace-{4mu}{.2222em}");
v("\\negthickspace", "\\tmspace-{5mu}{.277em}");
v("\\enspace", "\\kern.5em ");
v("\\enskip", "\\hskip.5em\\relax");
v("\\quad", "\\hskip1em\\relax");
v("\\qquad", "\\hskip2em\\relax");
v("\\tag", "\\@ifstar\\tag@literal\\tag@paren");
v("\\tag@paren", "\\tag@literal{({#1})}");
v("\\tag@literal", (t9) => {
  if (t9.macros.get("\\df@tag")) throw new N("Multiple \\tag");
  return "\\gdef\\df@tag{\\text{#1}}";
});
v("\\bmod", "\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");
v("\\pod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");
v("\\pmod", "\\pod{{\\rm mod}\\mkern6mu#1}");
v("\\mod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");
v("\\newline", "\\\\\\relax");
v("\\TeX", "\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");
var N1 = H(Nt["Main-Regular"][84][1] - 0.7 * Nt["Main-Regular"][65][1]);
v("\\LaTeX", "\\textrm{\\html@mathml{" + ("L\\kern-.36em\\raisebox{" + N1 + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{LaTeX}}");
v("\\KaTeX", "\\textrm{\\html@mathml{" + ("K\\kern-.17em\\raisebox{" + N1 + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{KaTeX}}");
v("\\hspace", "\\@ifstar\\@hspacer\\@hspace");
v("\\@hspace", "\\hskip #1\\relax");
v("\\@hspacer", "\\rule{0pt}{0pt}\\hskip #1\\relax");
v("\\ordinarycolon", ":");
v("\\vcentcolon", "\\mathrel{\\mathop\\ordinarycolon}");
v("\\dblcolon", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');
v("\\coloneqq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');
v("\\Coloneqq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');
v("\\coloneq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');
v("\\Coloneq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');
v("\\eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');
v("\\Eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');
v("\\eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');
v("\\Eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');
v("\\colonapprox", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');
v("\\Colonapprox", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');
v("\\colonsim", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');
v("\\Colonsim", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');
v("\u2237", "\\dblcolon");
v("\u2239", "\\eqcolon");
v("\u2254", "\\coloneqq");
v("\u2255", "\\eqqcolon");
v("\u2A74", "\\Coloneqq");
v("\\ratio", "\\vcentcolon");
v("\\coloncolon", "\\dblcolon");
v("\\colonequals", "\\coloneqq");
v("\\coloncolonequals", "\\Coloneqq");
v("\\equalscolon", "\\eqqcolon");
v("\\equalscoloncolon", "\\Eqqcolon");
v("\\colonminus", "\\coloneq");
v("\\coloncolonminus", "\\Coloneq");
v("\\minuscolon", "\\eqcolon");
v("\\minuscoloncolon", "\\Eqcolon");
v("\\coloncolonapprox", "\\Colonapprox");
v("\\coloncolonsim", "\\Colonsim");
v("\\simcolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");
v("\\simcoloncolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");
v("\\approxcolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");
v("\\approxcoloncolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");
v("\\notni", "\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}");
v("\\limsup", "\\DOTSB\\operatorname*{lim\\,sup}");
v("\\liminf", "\\DOTSB\\operatorname*{lim\\,inf}");
v("\\injlim", "\\DOTSB\\operatorname*{inj\\,lim}");
v("\\projlim", "\\DOTSB\\operatorname*{proj\\,lim}");
v("\\varlimsup", "\\DOTSB\\operatorname*{\\overline{lim}}");
v("\\varliminf", "\\DOTSB\\operatorname*{\\underline{lim}}");
v("\\varinjlim", "\\DOTSB\\operatorname*{\\underrightarrow{lim}}");
v("\\varprojlim", "\\DOTSB\\operatorname*{\\underleftarrow{lim}}");
v("\\gvertneqq", "\\html@mathml{\\@gvertneqq}{\u2269}");
v("\\lvertneqq", "\\html@mathml{\\@lvertneqq}{\u2268}");
v("\\ngeqq", "\\html@mathml{\\@ngeqq}{\u2271}");
v("\\ngeqslant", "\\html@mathml{\\@ngeqslant}{\u2271}");
v("\\nleqq", "\\html@mathml{\\@nleqq}{\u2270}");
v("\\nleqslant", "\\html@mathml{\\@nleqslant}{\u2270}");
v("\\nshortmid", "\\html@mathml{\\@nshortmid}{\u2224}");
v("\\nshortparallel", "\\html@mathml{\\@nshortparallel}{\u2226}");
v("\\nsubseteqq", "\\html@mathml{\\@nsubseteqq}{\u2288}");
v("\\nsupseteqq", "\\html@mathml{\\@nsupseteqq}{\u2289}");
v("\\varsubsetneq", "\\html@mathml{\\@varsubsetneq}{\u228A}");
v("\\varsubsetneqq", "\\html@mathml{\\@varsubsetneqq}{\u2ACB}");
v("\\varsupsetneq", "\\html@mathml{\\@varsupsetneq}{\u228B}");
v("\\varsupsetneqq", "\\html@mathml{\\@varsupsetneqq}{\u2ACC}");
v("\\imath", "\\html@mathml{\\@imath}{\u0131}");
v("\\jmath", "\\html@mathml{\\@jmath}{\u0237}");
v("\\llbracket", "\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}");
v("\\rrbracket", "\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}");
v("\u27E6", "\\llbracket");
v("\u27E7", "\\rrbracket");
v("\\lBrace", "\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}");
v("\\rBrace", "\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}");
v("\u2983", "\\lBrace");
v("\u2984", "\\rBrace");
v("\\minuso", "\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}");
v("\u29B5", "\\minuso");
v("\\darr", "\\downarrow");
v("\\dArr", "\\Downarrow");
v("\\Darr", "\\Downarrow");
v("\\lang", "\\langle");
v("\\rang", "\\rangle");
v("\\uarr", "\\uparrow");
v("\\uArr", "\\Uparrow");
v("\\Uarr", "\\Uparrow");
v("\\N", "\\mathbb{N}");
v("\\R", "\\mathbb{R}");
v("\\Z", "\\mathbb{Z}");
v("\\alef", "\\aleph");
v("\\alefsym", "\\aleph");
v("\\Alpha", "\\mathrm{A}");
v("\\Beta", "\\mathrm{B}");
v("\\bull", "\\bullet");
v("\\Chi", "\\mathrm{X}");
v("\\clubs", "\\clubsuit");
v("\\cnums", "\\mathbb{C}");
v("\\Complex", "\\mathbb{C}");
v("\\Dagger", "\\ddagger");
v("\\diamonds", "\\diamondsuit");
v("\\empty", "\\emptyset");
v("\\Epsilon", "\\mathrm{E}");
v("\\Eta", "\\mathrm{H}");
v("\\exist", "\\exists");
v("\\harr", "\\leftrightarrow");
v("\\hArr", "\\Leftrightarrow");
v("\\Harr", "\\Leftrightarrow");
v("\\hearts", "\\heartsuit");
v("\\image", "\\Im");
v("\\infin", "\\infty");
v("\\Iota", "\\mathrm{I}");
v("\\isin", "\\in");
v("\\Kappa", "\\mathrm{K}");
v("\\larr", "\\leftarrow");
v("\\lArr", "\\Leftarrow");
v("\\Larr", "\\Leftarrow");
v("\\lrarr", "\\leftrightarrow");
v("\\lrArr", "\\Leftrightarrow");
v("\\Lrarr", "\\Leftrightarrow");
v("\\Mu", "\\mathrm{M}");
v("\\natnums", "\\mathbb{N}");
v("\\Nu", "\\mathrm{N}");
v("\\Omicron", "\\mathrm{O}");
v("\\plusmn", "\\pm");
v("\\rarr", "\\rightarrow");
v("\\rArr", "\\Rightarrow");
v("\\Rarr", "\\Rightarrow");
v("\\real", "\\Re");
v("\\reals", "\\mathbb{R}");
v("\\Reals", "\\mathbb{R}");
v("\\Rho", "\\mathrm{P}");
v("\\sdot", "\\cdot");
v("\\sect", "\\S");
v("\\spades", "\\spadesuit");
v("\\sub", "\\subset");
v("\\sube", "\\subseteq");
v("\\supe", "\\supseteq");
v("\\Tau", "\\mathrm{T}");
v("\\thetasym", "\\vartheta");
v("\\weierp", "\\wp");
v("\\Zeta", "\\mathrm{Z}");
v("\\argmin", "\\DOTSB\\operatorname*{arg\\,min}");
v("\\argmax", "\\DOTSB\\operatorname*{arg\\,max}");
v("\\plim", "\\DOTSB\\mathop{\\operatorname{plim}}\\limits");
v("\\bra", "\\mathinner{\\langle{#1}|}");
v("\\ket", "\\mathinner{|{#1}\\rangle}");
v("\\braket", "\\mathinner{\\langle{#1}\\rangle}");
v("\\Bra", "\\left\\langle#1\\right|");
v("\\Ket", "\\left|#1\\right\\rangle");
var B1 = (t9) => (e) => {
  var r = e.consumeArg().tokens, n = e.consumeArg().tokens, i = e.consumeArg().tokens, s = e.consumeArg().tokens, a = e.macros.get("|"), o = e.macros.get("\\|");
  e.macros.beginGroup();
  var l = (h) => (p) => {
    t9 && (p.macros.set("|", a), i.length && p.macros.set("\\|", o));
    var g = h;
    if (!h && i.length) {
      var y = p.future();
      y.text === "|" && (p.popToken(), g = true);
    }
    return { tokens: g ? i : n, numArgs: 0 };
  };
  e.macros.set("|", l(false)), i.length && e.macros.set("\\|", l(true));
  var u = e.consumeArg().tokens, c = e.expandTokens([...s, ...u, ...r]);
  return e.macros.endGroup(), { tokens: c.reverse(), numArgs: 0 };
};
v("\\bra@ket", B1(false));
v("\\bra@set", B1(true));
v("\\Braket", "\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");
v("\\Set", "\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");
v("\\set", "\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");
v("\\angln", "{\\angl n}");
v("\\blue", "\\textcolor{##6495ed}{#1}");
v("\\orange", "\\textcolor{##ffa500}{#1}");
v("\\pink", "\\textcolor{##ff00af}{#1}");
v("\\red", "\\textcolor{##df0030}{#1}");
v("\\green", "\\textcolor{##28ae7b}{#1}");
v("\\gray", "\\textcolor{gray}{#1}");
v("\\purple", "\\textcolor{##9d38bd}{#1}");
v("\\blueA", "\\textcolor{##ccfaff}{#1}");
v("\\blueB", "\\textcolor{##80f6ff}{#1}");
v("\\blueC", "\\textcolor{##63d9ea}{#1}");
v("\\blueD", "\\textcolor{##11accd}{#1}");
v("\\blueE", "\\textcolor{##0c7f99}{#1}");
v("\\tealA", "\\textcolor{##94fff5}{#1}");
v("\\tealB", "\\textcolor{##26edd5}{#1}");
v("\\tealC", "\\textcolor{##01d1c1}{#1}");
v("\\tealD", "\\textcolor{##01a995}{#1}");
v("\\tealE", "\\textcolor{##208170}{#1}");
v("\\greenA", "\\textcolor{##b6ffb0}{#1}");
v("\\greenB", "\\textcolor{##8af281}{#1}");
v("\\greenC", "\\textcolor{##74cf70}{#1}");
v("\\greenD", "\\textcolor{##1fab54}{#1}");
v("\\greenE", "\\textcolor{##0d923f}{#1}");
v("\\goldA", "\\textcolor{##ffd0a9}{#1}");
v("\\goldB", "\\textcolor{##ffbb71}{#1}");
v("\\goldC", "\\textcolor{##ff9c39}{#1}");
v("\\goldD", "\\textcolor{##e07d10}{#1}");
v("\\goldE", "\\textcolor{##a75a05}{#1}");
v("\\redA", "\\textcolor{##fca9a9}{#1}");
v("\\redB", "\\textcolor{##ff8482}{#1}");
v("\\redC", "\\textcolor{##f9685d}{#1}");
v("\\redD", "\\textcolor{##e84d39}{#1}");
v("\\redE", "\\textcolor{##bc2612}{#1}");
v("\\maroonA", "\\textcolor{##ffbde0}{#1}");
v("\\maroonB", "\\textcolor{##ff92c6}{#1}");
v("\\maroonC", "\\textcolor{##ed5fa6}{#1}");
v("\\maroonD", "\\textcolor{##ca337c}{#1}");
v("\\maroonE", "\\textcolor{##9e034e}{#1}");
v("\\purpleA", "\\textcolor{##ddd7ff}{#1}");
v("\\purpleB", "\\textcolor{##c6b9fc}{#1}");
v("\\purpleC", "\\textcolor{##aa87ff}{#1}");
v("\\purpleD", "\\textcolor{##7854ab}{#1}");
v("\\purpleE", "\\textcolor{##543b78}{#1}");
v("\\mintA", "\\textcolor{##f5f9e8}{#1}");
v("\\mintB", "\\textcolor{##edf2df}{#1}");
v("\\mintC", "\\textcolor{##e0e5cc}{#1}");
v("\\grayA", "\\textcolor{##f6f7f7}{#1}");
v("\\grayB", "\\textcolor{##f0f1f2}{#1}");
v("\\grayC", "\\textcolor{##e3e5e6}{#1}");
v("\\grayD", "\\textcolor{##d6d8da}{#1}");
v("\\grayE", "\\textcolor{##babec2}{#1}");
v("\\grayF", "\\textcolor{##888d93}{#1}");
v("\\grayG", "\\textcolor{##626569}{#1}");
v("\\grayH", "\\textcolor{##3b3e40}{#1}");
v("\\grayI", "\\textcolor{##21242c}{#1}");
v("\\kaBlue", "\\textcolor{##314453}{#1}");
v("\\kaGreen", "\\textcolor{##71B307}{#1}");
var H1 = { "^": true, _: true, "\\limits": true, "\\nolimits": true };
class N7 {
  constructor(e, r, n) {
    this.settings = void 0, this.expansionCount = void 0, this.lexer = void 0, this.macros = void 0, this.stack = void 0, this.mode = void 0, this.settings = r, this.expansionCount = 0, this.feed(e), this.macros = new O7(D7, r.macros), this.mode = n, this.stack = [];
  }
  feed(e) {
    this.lexer = new Tu(e, this.settings);
  }
  switchMode(e) {
    this.mode = e;
  }
  beginGroup() {
    this.macros.beginGroup();
  }
  endGroup() {
    this.macros.endGroup();
  }
  endGroups() {
    this.macros.endGroups();
  }
  future() {
    return this.stack.length === 0 && this.pushToken(this.lexer.lex()), this.stack[this.stack.length - 1];
  }
  popToken() {
    return this.future(), this.stack.pop();
  }
  pushToken(e) {
    this.stack.push(e);
  }
  pushTokens(e) {
    this.stack.push(...e);
  }
  scanArgument(e) {
    var r, n, i;
    if (e) {
      if (this.consumeSpaces(), this.future().text !== "[") return null;
      r = this.popToken(), { tokens: i, end: n } = this.consumeArg(["]"]);
    } else ({ tokens: i, start: r, end: n } = this.consumeArg());
    return this.pushToken(new ot("EOF", n.loc)), this.pushTokens(i), new ot("", Ze.range(r, n));
  }
  consumeSpaces() {
    for (; ; ) {
      var e = this.future();
      if (e.text === " ") this.stack.pop();
      else break;
    }
  }
  consumeArg(e) {
    var r = [], n = e && e.length > 0;
    n || this.consumeSpaces();
    var i = this.future(), s, a = 0, o = 0;
    do {
      if (s = this.popToken(), r.push(s), s.text === "{") ++a;
      else if (s.text === "}") {
        if (--a, a === -1) throw new N("Extra }", s);
      } else if (s.text === "EOF") throw new N("Unexpected end of input in a macro argument, expected '" + (e && n ? e[o] : "}") + "'", s);
      if (e && n) if ((a === 0 || a === 1 && e[o] === "{") && s.text === e[o]) {
        if (++o, o === e.length) {
          r.splice(-o, o);
          break;
        }
      } else o = 0;
    } while (a !== 0 || n);
    return i.text === "{" && r[r.length - 1].text === "}" && (r.pop(), r.shift()), r.reverse(), { tokens: r, start: i, end: s };
  }
  consumeArgs(e, r) {
    if (r) {
      if (r.length !== e + 1) throw new N("The length of delimiters doesn't match the number of args!");
      for (var n = r[0], i = 0; i < n.length; i++) {
        var s = this.popToken();
        if (n[i] !== s.text) throw new N("Use of the macro doesn't match its definition", s);
      }
    }
    for (var a = [], o = 0; o < e; o++) a.push(this.consumeArg(r && r[o + 1]).tokens);
    return a;
  }
  countExpansion(e) {
    if (this.expansionCount += e, this.expansionCount > this.settings.maxExpand) throw new N("Too many expansions: infinite loop or need to increase maxExpand setting");
  }
  expandOnce(e) {
    var r = this.popToken(), n = r.text, i = r.noexpand ? null : this._getExpansion(n);
    if (i == null || e && i.unexpandable) {
      if (e && i == null && n[0] === "\\" && !this.isDefined(n)) throw new N("Undefined control sequence: " + n);
      return this.pushToken(r), false;
    }
    this.countExpansion(1);
    var s = i.tokens, a = this.consumeArgs(i.numArgs, i.delimiters);
    if (i.numArgs) {
      s = s.slice();
      for (var o = s.length - 1; o >= 0; --o) {
        var l = s[o];
        if (l.text === "#") {
          if (o === 0) throw new N("Incomplete placeholder at end of macro body", l);
          if (l = s[--o], l.text === "#") s.splice(o + 1, 1);
          else if (/^[1-9]$/.test(l.text)) s.splice(o, 2, ...a[+l.text - 1]);
          else throw new N("Not a valid argument number", l);
        }
      }
    }
    return this.pushTokens(s), s.length;
  }
  expandAfterFuture() {
    return this.expandOnce(), this.future();
  }
  expandNextToken() {
    for (; ; ) if (this.expandOnce() === false) {
      var e = this.stack.pop();
      return e.treatAsRelax && (e.text = "\\relax"), e;
    }
  }
  expandMacro(e) {
    return this.macros.has(e) ? this.expandTokens([new ot(e)]) : void 0;
  }
  expandTokens(e) {
    var r = [], n = this.stack.length;
    for (this.pushTokens(e); this.stack.length > n; ) if (this.expandOnce(true) === false) {
      var i = this.stack.pop();
      i.treatAsRelax && (i.noexpand = false, i.treatAsRelax = false), r.push(i);
    }
    return this.countExpansion(r.length), r;
  }
  expandMacroAsText(e) {
    var r = this.expandMacro(e);
    return r && r.map((n) => n.text).join("");
  }
  _getExpansion(e) {
    var r = this.macros.get(e);
    if (r == null) return r;
    if (e.length === 1) {
      var n = this.lexer.catcodes[e];
      if (n != null && n !== 13) return;
    }
    var i = typeof r == "function" ? r(this) : r;
    if (typeof i == "string") {
      var s = 0;
      if (i.includes("#")) for (var a = i.replace(/##/g, ""); a.includes("#" + (s + 1)); ) ++s;
      for (var o = new Tu(i, this.settings), l = [], u = o.lex(); u.text !== "EOF"; ) l.push(u), u = o.lex();
      l.reverse();
      var c = { tokens: l, numArgs: s };
      return c;
    }
    return i;
  }
  isDefined(e) {
    return this.macros.has(e) || yr.hasOwnProperty(e) || fe.math.hasOwnProperty(e) || fe.text.hasOwnProperty(e) || H1.hasOwnProperty(e);
  }
  isExpandable(e) {
    var r = this.macros.get(e);
    return r != null ? typeof r == "string" || typeof r == "function" || !r.unexpandable : yr.hasOwnProperty(e) && !yr[e].primitive;
  }
}
var Eu = /^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/, Ci = Object.freeze({ "\u208A": "+", "\u208B": "-", "\u208C": "=", "\u208D": "(", "\u208E": ")", "\u2080": "0", "\u2081": "1", "\u2082": "2", "\u2083": "3", "\u2084": "4", "\u2085": "5", "\u2086": "6", "\u2087": "7", "\u2088": "8", "\u2089": "9", "\u2090": "a", "\u2091": "e", "\u2095": "h", "\u1D62": "i", "\u2C7C": "j", "\u2096": "k", "\u2097": "l", "\u2098": "m", "\u2099": "n", "\u2092": "o", "\u209A": "p", "\u1D63": "r", "\u209B": "s", "\u209C": "t", "\u1D64": "u", "\u1D65": "v", "\u2093": "x", "\u1D66": "\u03B2", "\u1D67": "\u03B3", "\u1D68": "\u03C1", "\u1D69": "\u03D5", "\u1D6A": "\u03C7", "\u207A": "+", "\u207B": "-", "\u207C": "=", "\u207D": "(", "\u207E": ")", "\u2070": "0", "\xB9": "1", "\xB2": "2", "\xB3": "3", "\u2074": "4", "\u2075": "5", "\u2076": "6", "\u2077": "7", "\u2078": "8", "\u2079": "9", "\u1D2C": "A", "\u1D2E": "B", "\u1D30": "D", "\u1D31": "E", "\u1D33": "G", "\u1D34": "H", "\u1D35": "I", "\u1D36": "J", "\u1D37": "K", "\u1D38": "L", "\u1D39": "M", "\u1D3A": "N", "\u1D3C": "O", "\u1D3E": "P", "\u1D3F": "R", "\u1D40": "T", "\u1D41": "U", "\u2C7D": "V", "\u1D42": "W", "\u1D43": "a", "\u1D47": "b", "\u1D9C": "c", "\u1D48": "d", "\u1D49": "e", "\u1DA0": "f", "\u1D4D": "g", \u02B0: "h", "\u2071": "i", \u02B2: "j", "\u1D4F": "k", \u02E1: "l", "\u1D50": "m", \u207F: "n", "\u1D52": "o", "\u1D56": "p", \u02B3: "r", \u02E2: "s", "\u1D57": "t", "\u1D58": "u", "\u1D5B": "v", \u02B7: "w", \u02E3: "x", \u02B8: "y", "\u1DBB": "z", "\u1D5D": "\u03B2", "\u1D5E": "\u03B3", "\u1D5F": "\u03B4", "\u1D60": "\u03D5", "\u1D61": "\u03C7", "\u1DBF": "\u03B8" }), Ma = { "\u0301": { text: "\\'", math: "\\acute" }, "\u0300": { text: "\\`", math: "\\grave" }, "\u0308": { text: '\\"', math: "\\ddot" }, "\u0303": { text: "\\~", math: "\\tilde" }, "\u0304": { text: "\\=", math: "\\bar" }, "\u0306": { text: "\\u", math: "\\breve" }, "\u030C": { text: "\\v", math: "\\check" }, "\u0302": { text: "\\^", math: "\\hat" }, "\u0307": { text: "\\.", math: "\\dot" }, "\u030A": { text: "\\r", math: "\\mathring" }, "\u030B": { text: "\\H" }, "\u0327": { text: "\\c" } }, Lu = { \u00E1: "a\u0301", \u00E0: "a\u0300", \u00E4: "a\u0308", \u01DF: "a\u0308\u0304", \u00E3: "a\u0303", \u0101: "a\u0304", \u0103: "a\u0306", \u1EAF: "a\u0306\u0301", \u1EB1: "a\u0306\u0300", \u1EB5: "a\u0306\u0303", \u01CE: "a\u030C", \u00E2: "a\u0302", \u1EA5: "a\u0302\u0301", \u1EA7: "a\u0302\u0300", \u1EAB: "a\u0302\u0303", \u0227: "a\u0307", \u01E1: "a\u0307\u0304", \u00E5: "a\u030A", \u01FB: "a\u030A\u0301", \u1E03: "b\u0307", \u0107: "c\u0301", \u1E09: "c\u0327\u0301", \u010D: "c\u030C", \u0109: "c\u0302", \u010B: "c\u0307", \u00E7: "c\u0327", \u010F: "d\u030C", \u1E0B: "d\u0307", \u1E11: "d\u0327", \u00E9: "e\u0301", \u00E8: "e\u0300", \u00EB: "e\u0308", \u1EBD: "e\u0303", \u0113: "e\u0304", \u1E17: "e\u0304\u0301", \u1E15: "e\u0304\u0300", \u0115: "e\u0306", \u1E1D: "e\u0327\u0306", \u011B: "e\u030C", \u00EA: "e\u0302", \u1EBF: "e\u0302\u0301", \u1EC1: "e\u0302\u0300", \u1EC5: "e\u0302\u0303", \u0117: "e\u0307", \u0229: "e\u0327", \u1E1F: "f\u0307", \u01F5: "g\u0301", \u1E21: "g\u0304", \u011F: "g\u0306", \u01E7: "g\u030C", \u011D: "g\u0302", \u0121: "g\u0307", \u0123: "g\u0327", \u1E27: "h\u0308", \u021F: "h\u030C", \u0125: "h\u0302", \u1E23: "h\u0307", \u1E29: "h\u0327", \u00ED: "i\u0301", \u00EC: "i\u0300", \u00EF: "i\u0308", \u1E2F: "i\u0308\u0301", \u0129: "i\u0303", \u012B: "i\u0304", \u012D: "i\u0306", \u01D0: "i\u030C", \u00EE: "i\u0302", \u01F0: "j\u030C", \u0135: "j\u0302", \u1E31: "k\u0301", \u01E9: "k\u030C", \u0137: "k\u0327", \u013A: "l\u0301", \u013E: "l\u030C", \u013C: "l\u0327", \u1E3F: "m\u0301", \u1E41: "m\u0307", \u0144: "n\u0301", \u01F9: "n\u0300", \u00F1: "n\u0303", \u0148: "n\u030C", \u1E45: "n\u0307", \u0146: "n\u0327", \u00F3: "o\u0301", \u00F2: "o\u0300", \u00F6: "o\u0308", \u022B: "o\u0308\u0304", \u00F5: "o\u0303", \u1E4D: "o\u0303\u0301", \u1E4F: "o\u0303\u0308", \u022D: "o\u0303\u0304", \u014D: "o\u0304", \u1E53: "o\u0304\u0301", \u1E51: "o\u0304\u0300", \u014F: "o\u0306", \u01D2: "o\u030C", \u00F4: "o\u0302", \u1ED1: "o\u0302\u0301", \u1ED3: "o\u0302\u0300", \u1ED7: "o\u0302\u0303", \u022F: "o\u0307", \u0231: "o\u0307\u0304", \u0151: "o\u030B", \u1E55: "p\u0301", \u1E57: "p\u0307", \u0155: "r\u0301", \u0159: "r\u030C", \u1E59: "r\u0307", \u0157: "r\u0327", \u015B: "s\u0301", \u1E65: "s\u0301\u0307", \u0161: "s\u030C", \u1E67: "s\u030C\u0307", \u015D: "s\u0302", \u1E61: "s\u0307", \u015F: "s\u0327", \u1E97: "t\u0308", \u0165: "t\u030C", \u1E6B: "t\u0307", \u0163: "t\u0327", \u00FA: "u\u0301", \u00F9: "u\u0300", \u00FC: "u\u0308", \u01D8: "u\u0308\u0301", \u01DC: "u\u0308\u0300", \u01D6: "u\u0308\u0304", \u01DA: "u\u0308\u030C", \u0169: "u\u0303", \u1E79: "u\u0303\u0301", \u016B: "u\u0304", \u1E7B: "u\u0304\u0308", \u016D: "u\u0306", \u01D4: "u\u030C", \u00FB: "u\u0302", \u016F: "u\u030A", \u0171: "u\u030B", \u1E7D: "v\u0303", \u1E83: "w\u0301", \u1E81: "w\u0300", \u1E85: "w\u0308", \u0175: "w\u0302", \u1E87: "w\u0307", \u1E98: "w\u030A", \u1E8D: "x\u0308", \u1E8B: "x\u0307", \u00FD: "y\u0301", \u1EF3: "y\u0300", \u00FF: "y\u0308", \u1EF9: "y\u0303", \u0233: "y\u0304", \u0177: "y\u0302", \u1E8F: "y\u0307", \u1E99: "y\u030A", \u017A: "z\u0301", \u017E: "z\u030C", \u1E91: "z\u0302", \u017C: "z\u0307", \u00C1: "A\u0301", \u00C0: "A\u0300", \u00C4: "A\u0308", \u01DE: "A\u0308\u0304", \u00C3: "A\u0303", \u0100: "A\u0304", \u0102: "A\u0306", \u1EAE: "A\u0306\u0301", \u1EB0: "A\u0306\u0300", \u1EB4: "A\u0306\u0303", \u01CD: "A\u030C", \u00C2: "A\u0302", \u1EA4: "A\u0302\u0301", \u1EA6: "A\u0302\u0300", \u1EAA: "A\u0302\u0303", \u0226: "A\u0307", \u01E0: "A\u0307\u0304", \u00C5: "A\u030A", \u01FA: "A\u030A\u0301", \u1E02: "B\u0307", \u0106: "C\u0301", \u1E08: "C\u0327\u0301", \u010C: "C\u030C", \u0108: "C\u0302", \u010A: "C\u0307", \u00C7: "C\u0327", \u010E: "D\u030C", \u1E0A: "D\u0307", \u1E10: "D\u0327", \u00C9: "E\u0301", \u00C8: "E\u0300", \u00CB: "E\u0308", \u1EBC: "E\u0303", \u0112: "E\u0304", \u1E16: "E\u0304\u0301", \u1E14: "E\u0304\u0300", \u0114: "E\u0306", \u1E1C: "E\u0327\u0306", \u011A: "E\u030C", \u00CA: "E\u0302", \u1EBE: "E\u0302\u0301", \u1EC0: "E\u0302\u0300", \u1EC4: "E\u0302\u0303", \u0116: "E\u0307", \u0228: "E\u0327", \u1E1E: "F\u0307", \u01F4: "G\u0301", \u1E20: "G\u0304", \u011E: "G\u0306", \u01E6: "G\u030C", \u011C: "G\u0302", \u0120: "G\u0307", \u0122: "G\u0327", \u1E26: "H\u0308", \u021E: "H\u030C", \u0124: "H\u0302", \u1E22: "H\u0307", \u1E28: "H\u0327", \u00CD: "I\u0301", \u00CC: "I\u0300", \u00CF: "I\u0308", \u1E2E: "I\u0308\u0301", \u0128: "I\u0303", \u012A: "I\u0304", \u012C: "I\u0306", \u01CF: "I\u030C", \u00CE: "I\u0302", \u0130: "I\u0307", \u0134: "J\u0302", \u1E30: "K\u0301", \u01E8: "K\u030C", \u0136: "K\u0327", \u0139: "L\u0301", \u013D: "L\u030C", \u013B: "L\u0327", \u1E3E: "M\u0301", \u1E40: "M\u0307", \u0143: "N\u0301", \u01F8: "N\u0300", \u00D1: "N\u0303", \u0147: "N\u030C", \u1E44: "N\u0307", \u0145: "N\u0327", \u00D3: "O\u0301", \u00D2: "O\u0300", \u00D6: "O\u0308", \u022A: "O\u0308\u0304", \u00D5: "O\u0303", \u1E4C: "O\u0303\u0301", \u1E4E: "O\u0303\u0308", \u022C: "O\u0303\u0304", \u014C: "O\u0304", \u1E52: "O\u0304\u0301", \u1E50: "O\u0304\u0300", \u014E: "O\u0306", \u01D1: "O\u030C", \u00D4: "O\u0302", \u1ED0: "O\u0302\u0301", \u1ED2: "O\u0302\u0300", \u1ED6: "O\u0302\u0303", \u022E: "O\u0307", \u0230: "O\u0307\u0304", \u0150: "O\u030B", \u1E54: "P\u0301", \u1E56: "P\u0307", \u0154: "R\u0301", \u0158: "R\u030C", \u1E58: "R\u0307", \u0156: "R\u0327", \u015A: "S\u0301", \u1E64: "S\u0301\u0307", \u0160: "S\u030C", \u1E66: "S\u030C\u0307", \u015C: "S\u0302", \u1E60: "S\u0307", \u015E: "S\u0327", \u0164: "T\u030C", \u1E6A: "T\u0307", \u0162: "T\u0327", \u00DA: "U\u0301", \u00D9: "U\u0300", \u00DC: "U\u0308", \u01D7: "U\u0308\u0301", \u01DB: "U\u0308\u0300", \u01D5: "U\u0308\u0304", \u01D9: "U\u0308\u030C", \u0168: "U\u0303", \u1E78: "U\u0303\u0301", \u016A: "U\u0304", \u1E7A: "U\u0304\u0308", \u016C: "U\u0306", \u01D3: "U\u030C", \u00DB: "U\u0302", \u016E: "U\u030A", \u0170: "U\u030B", \u1E7C: "V\u0303", \u1E82: "W\u0301", \u1E80: "W\u0300", \u1E84: "W\u0308", \u0174: "W\u0302", \u1E86: "W\u0307", \u1E8C: "X\u0308", \u1E8A: "X\u0307", \u00DD: "Y\u0301", \u1EF2: "Y\u0300", \u0178: "Y\u0308", \u1EF8: "Y\u0303", \u0232: "Y\u0304", \u0176: "Y\u0302", \u1E8E: "Y\u0307", \u0179: "Z\u0301", \u017D: "Z\u030C", \u1E90: "Z\u0302", \u017B: "Z\u0307", \u03AC: "\u03B1\u0301", \u1F70: "\u03B1\u0300", \u1FB1: "\u03B1\u0304", \u1FB0: "\u03B1\u0306", \u03AD: "\u03B5\u0301", \u1F72: "\u03B5\u0300", \u03AE: "\u03B7\u0301", \u1F74: "\u03B7\u0300", \u03AF: "\u03B9\u0301", \u1F76: "\u03B9\u0300", \u03CA: "\u03B9\u0308", \u0390: "\u03B9\u0308\u0301", \u1FD2: "\u03B9\u0308\u0300", \u1FD1: "\u03B9\u0304", \u1FD0: "\u03B9\u0306", \u03CC: "\u03BF\u0301", \u1F78: "\u03BF\u0300", \u03CD: "\u03C5\u0301", \u1F7A: "\u03C5\u0300", \u03CB: "\u03C5\u0308", \u03B0: "\u03C5\u0308\u0301", \u1FE2: "\u03C5\u0308\u0300", \u1FE1: "\u03C5\u0304", \u1FE0: "\u03C5\u0306", \u03CE: "\u03C9\u0301", \u1F7C: "\u03C9\u0300", \u038E: "\u03A5\u0301", \u1FEA: "\u03A5\u0300", \u03AB: "\u03A5\u0308", \u1FE9: "\u03A5\u0304", \u1FE8: "\u03A5\u0306", \u038F: "\u03A9\u0301", \u1FFA: "\u03A9\u0300" };
class Ws {
  constructor(e, r) {
    this.mode = void 0, this.gullet = void 0, this.settings = void 0, this.leftrightDepth = void 0, this.nextToken = void 0, this.mode = "math", this.gullet = new N7(e, r, this.mode), this.settings = r, this.leftrightDepth = 0, this.nextToken = null;
  }
  expect(e, r) {
    if (r === void 0 && (r = true), this.fetch().text !== e) throw new N("Expected '" + e + "', got '" + this.fetch().text + "'", this.fetch());
    r && this.consume();
  }
  consume() {
    this.nextToken = null;
  }
  fetch() {
    return this.nextToken == null && (this.nextToken = this.gullet.expandNextToken()), this.nextToken;
  }
  switchMode(e) {
    this.mode = e, this.gullet.switchMode(e);
  }
  parse() {
    this.settings.globalGroup || this.gullet.beginGroup(), this.settings.colorIsTextColor && this.gullet.macros.set("\\color", "\\textcolor");
    try {
      var e = this.parseExpression(false);
      return this.expect("EOF"), this.settings.globalGroup || this.gullet.endGroup(), e;
    } finally {
      this.gullet.endGroups();
    }
  }
  subparse(e) {
    var r = this.nextToken;
    this.consume(), this.gullet.pushToken(new ot("}")), this.gullet.pushTokens(e);
    var n = this.parseExpression(false);
    return this.expect("}"), this.nextToken = r, n;
  }
  parseExpression(e, r) {
    for (var n = []; ; ) {
      this.mode === "math" && this.consumeSpaces();
      var i = this.fetch();
      if (Ws.endOfExpression.has(i.text) || r && i.text === r || e && yr[i.text] && yr[i.text].infix) break;
      var s = this.parseAtom(r);
      if (s) {
        if (s.type === "internal") continue;
      } else break;
      n.push(s);
    }
    return this.mode === "text" && this.formLigatures(n), this.handleInfixNodes(n);
  }
  handleInfixNodes(e) {
    for (var r = -1, n, i = 0; i < e.length; i++) {
      var s = e[i];
      if (s.type === "infix") {
        if (r !== -1) throw new N("only one infix operator per group", s.token);
        r = i, n = s.replaceWith;
      }
    }
    if (r !== -1 && n) {
      var a, o, l = e.slice(0, r), u = e.slice(r + 1);
      l.length === 1 && l[0].type === "ordgroup" ? a = l[0] : a = { type: "ordgroup", mode: this.mode, body: l }, u.length === 1 && u[0].type === "ordgroup" ? o = u[0] : o = { type: "ordgroup", mode: this.mode, body: u };
      var c;
      return n === "\\\\abovefrac" ? c = this.callFunction(n, [a, e[r], o], []) : c = this.callFunction(n, [a, o], []), [c];
    } else return e;
  }
  handleSupSubscript(e) {
    var r = this.fetch(), n = r.text;
    this.consume(), this.consumeSpaces();
    var i;
    do {
      var s;
      i = this.parseGroup(e);
    } while (((s = i) == null ? void 0 : s.type) === "internal");
    if (!i) throw new N("Expected group after '" + n + "'", r);
    return i;
  }
  formatUnsupportedCmd(e) {
    for (var r = [], n = 0; n < e.length; n++) r.push({ type: "textord", mode: "text", text: e[n] });
    var i = { type: "text", mode: this.mode, body: r }, s = { type: "color", mode: this.mode, color: this.settings.errorColor, body: [i] };
    return s;
  }
  parseAtom(e) {
    var r = this.parseGroup("atom", e);
    if (r?.type === "internal" || this.mode === "text") return r;
    for (var n, i; ; ) {
      this.consumeSpaces();
      var s = this.fetch();
      if (s.text === "\\limits" || s.text === "\\nolimits") {
        if (r && r.type === "op") {
          var a = s.text === "\\limits";
          r.limits = a, r.alwaysHandleSupSub = true;
        } else if (r && r.type === "operatorname") r.alwaysHandleSupSub && (r.limits = s.text === "\\limits");
        else throw new N("Limit controls must follow a math operator", s);
        this.consume();
      } else if (s.text === "^") {
        if (n) throw new N("Double superscript", s);
        n = this.handleSupSubscript("superscript");
      } else if (s.text === "_") {
        if (i) throw new N("Double subscript", s);
        i = this.handleSupSubscript("subscript");
      } else if (s.text === "'") {
        if (n) throw new N("Double superscript", s);
        var o = { type: "textord", mode: this.mode, text: "\\prime" }, l = [o];
        for (this.consume(); this.fetch().text === "'"; ) l.push(o), this.consume();
        this.fetch().text === "^" && l.push(this.handleSupSubscript("superscript")), n = { type: "ordgroup", mode: this.mode, body: l };
      } else if (Ci[s.text]) {
        var u = Eu.test(s.text), c = [];
        for (c.push(new ot(Ci[s.text])), this.consume(); ; ) {
          var h = this.fetch().text;
          if (!Ci[h] || Eu.test(h) !== u) break;
          c.unshift(new ot(Ci[h])), this.consume();
        }
        var p = this.subparse(c);
        u ? i = { type: "ordgroup", mode: "math", body: p } : n = { type: "ordgroup", mode: "math", body: p };
      } else break;
    }
    return n || i ? { type: "supsub", mode: this.mode, base: r, sup: n, sub: i } : r;
  }
  parseFunction(e, r) {
    var n = this.fetch(), i = n.text, s = yr[i];
    if (!s) return null;
    if (this.consume(), r && r !== "atom" && !s.allowedInArgument) throw new N("Got function '" + i + "' with no arguments" + (r ? " as " + r : ""), n);
    if (this.mode === "text" && !s.allowedInText) throw new N("Can't use function '" + i + "' in text mode", n);
    if (this.mode === "math" && s.allowedInMath === false) throw new N("Can't use function '" + i + "' in math mode", n);
    var { args: a, optArgs: o } = this.parseArguments(i, s);
    return this.callFunction(i, a, o, n, e);
  }
  callFunction(e, r, n, i, s) {
    var a = { funcName: e, parser: this, token: i, breakOnTokenText: s }, o = yr[e];
    if (o && o.handler) return o.handler(a, r, n);
    throw new N("No function handler for " + e);
  }
  parseArguments(e, r) {
    var n = r.numArgs + r.numOptionalArgs;
    if (n === 0) return { args: [], optArgs: [] };
    for (var i = [], s = [], a = 0; a < n; a++) {
      var o = r.argTypes && r.argTypes[a], l = a < r.numOptionalArgs;
      ("primitive" in r && r.primitive && o == null || r.type === "sqrt" && a === 1 && s[0] == null) && (o = "primitive");
      var u = this.parseGroupOfType("argument to '" + e + "'", o, l);
      if (l) s.push(u);
      else if (u != null) i.push(u);
      else throw new N("Null argument, please report this as a bug");
    }
    return { args: i, optArgs: s };
  }
  parseGroupOfType(e, r, n) {
    switch (r) {
      case "color":
        return this.parseColorGroup(n);
      case "size":
        return this.parseSizeGroup(n);
      case "url":
        return this.parseUrlGroup(n);
      case "math":
      case "text":
        return this.parseArgumentGroup(n, r);
      case "hbox": {
        var i = this.parseArgumentGroup(n, "text");
        return i != null ? { type: "styling", mode: i.mode, body: [i], style: "text", resetFont: true } : null;
      }
      case "raw": {
        var s = this.parseStringGroup("raw", n);
        return s != null ? { type: "raw", mode: "text", string: s.text } : null;
      }
      case "primitive": {
        if (n) throw new N("A primitive argument cannot be optional");
        var a = this.parseGroup(e);
        if (a == null) throw new N("Expected group as " + e, this.fetch());
        return a;
      }
      case "original":
      case null:
      case void 0:
        return this.parseArgumentGroup(n);
      default:
        throw new N("Unknown group type as " + e, this.fetch());
    }
  }
  consumeSpaces() {
    for (; this.fetch().text === " "; ) this.consume();
  }
  parseStringGroup(e, r) {
    var n = this.gullet.scanArgument(r);
    if (n == null) return null;
    for (var i = "", s; (s = this.fetch()).text !== "EOF"; ) i += s.text, this.consume();
    return this.consume(), n.text = i, n;
  }
  parseRegexGroup(e, r) {
    for (var n = this.fetch(), i = n, s = "", a; (a = this.fetch()).text !== "EOF" && e.test(s + a.text); ) i = a, s += i.text, this.consume();
    if (s === "") throw new N("Invalid " + r + ": '" + n.text + "'", n);
    return n.range(i, s);
  }
  parseColorGroup(e) {
    var r = this.parseStringGroup("color", e);
    if (r == null) return null;
    var n = /^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(r.text);
    if (!n) throw new N("Invalid color: '" + r.text + "'", r);
    var i = n[0];
    return /^[0-9a-f]{6}$/i.test(i) && (i = "#" + i), { type: "color-token", mode: this.mode, color: i };
  }
  parseSizeGroup(e) {
    var r, n = false;
    if (this.gullet.consumeSpaces(), !e && this.gullet.future().text !== "{" ? r = this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, "size") : r = this.parseStringGroup("size", e), !r) return null;
    !e && r.text.length === 0 && (r.text = "0pt", n = true);
    var i = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(r.text);
    if (!i) throw new N("Invalid size: '" + r.text + "'", r);
    var s = { number: +(i[1] + i[2]), unit: i[3] };
    if (!_d(s)) throw new N("Invalid unit: '" + s.unit + "'", r);
    return { type: "size", mode: this.mode, value: s, isBlank: n };
  }
  parseUrlGroup(e) {
    this.gullet.lexer.setCatcode("%", 13), this.gullet.lexer.setCatcode("~", 12);
    var r = this.parseStringGroup("url", e);
    if (this.gullet.lexer.setCatcode("%", 14), this.gullet.lexer.setCatcode("~", 13), r == null) return null;
    var n = r.text.replace(/\\([#$%&~_^{}])/g, "$1");
    return { type: "url", mode: this.mode, url: n };
  }
  parseArgumentGroup(e, r) {
    var n = this.gullet.scanArgument(e);
    if (n == null) return null;
    var i = this.mode;
    r && this.switchMode(r), this.gullet.beginGroup();
    var s = this.parseExpression(false, "EOF");
    this.expect("EOF"), this.gullet.endGroup();
    var a = { type: "ordgroup", mode: this.mode, loc: n.loc, body: s };
    return r && this.switchMode(i), a;
  }
  parseGroup(e, r) {
    var n = this.fetch(), i = n.text, s;
    if (i === "{" || i === "\\begingroup") {
      this.consume();
      var a = i === "{" ? "}" : "\\endgroup";
      this.gullet.beginGroup();
      var o = this.parseExpression(false, a), l = this.fetch();
      this.expect(a), this.gullet.endGroup(), s = { type: "ordgroup", mode: this.mode, loc: Ze.range(n, l), body: o, semisimple: i === "\\begingroup" || void 0 };
    } else if (s = this.parseFunction(r, e) || this.parseSymbol(), s == null && i[0] === "\\" && !H1.hasOwnProperty(i)) {
      if (this.settings.throwOnError) throw new N("Undefined control sequence: " + i, n);
      s = this.formatUnsupportedCmd(i), this.consume();
    }
    return s;
  }
  formLigatures(e) {
    for (var r = e.length - 1, n = 0; n < r; ++n) {
      var i = e[n];
      if (i.type === "textord") {
        var s = i.text, a = e[n + 1];
        if (!(!a || a.type !== "textord")) {
          if (s === "-" && a.text === "-") {
            var o = e[n + 2];
            n + 1 < r && o && o.type === "textord" && o.text === "-" ? (e.splice(n, 3, { type: "textord", mode: "text", loc: Ze.range(i, o), text: "---" }), r -= 2) : (e.splice(n, 2, { type: "textord", mode: "text", loc: Ze.range(i, a), text: "--" }), r -= 1);
          }
          (s === "'" || s === "`") && a.text === s && (e.splice(n, 2, { type: "textord", mode: "text", loc: Ze.range(i, a), text: s + s }), r -= 1);
        }
      }
    }
  }
  parseSymbol() {
    var e = this.fetch(), r = e.text;
    if (/^\\verb[^a-zA-Z]/.test(r)) {
      this.consume();
      var n = r.slice(5), i = n.charAt(0) === "*";
      if (i && (n = n.slice(1)), n.length < 2 || n.charAt(0) !== n.slice(-1)) throw new N(`\\verb assertion failed --
                    please report what input caused this bug`);
      return n = n.slice(1, -1), { type: "verb", mode: "text", body: n, star: i };
    }
    Lu.hasOwnProperty(r[0]) && !fe[this.mode][r[0]] && (this.settings.strict && this.mode === "math" && this.settings.reportNonstrict("unicodeTextInMathMode", 'Accented Unicode text character "' + r[0] + '" used in math mode', e), r = Lu[r[0]] + r.slice(1));
    var s = z7.exec(r);
    s && (r = r.substring(0, s.index), r === "i" ? r = "\u0131" : r === "j" && (r = "\u0237"));
    var a;
    if (fe[this.mode][r]) {
      this.settings.strict && this.mode === "math" && p0.includes(r) && this.settings.reportNonstrict("unicodeTextInMathMode", 'Latin-1/Unicode text character "' + r[0] + '" used in math mode', e);
      var o = fe[this.mode][r].group, l = Ze.range(e), u;
      J6(o) ? u = { type: "atom", mode: this.mode, family: o, loc: l, text: r } : u = { type: o, mode: this.mode, loc: l, text: r }, a = u;
    } else if (r.charCodeAt(0) >= 128) this.settings.strict && (Ud(r.charCodeAt(0)) ? this.mode === "math" && this.settings.reportNonstrict("unicodeTextInMathMode", 'Unicode text character "' + r[0] + '" used in math mode', e) : this.settings.reportNonstrict("unknownSymbol", 'Unrecognized Unicode character "' + r[0] + '"' + (" (" + r.charCodeAt(0) + ")"), e)), a = { type: "textord", mode: "text", loc: Ze.range(e), text: r };
    else return null;
    if (this.consume(), s) for (var c = 0; c < s[0].length; c++) {
      var h = s[0][c];
      if (!Ma[h]) throw new N("Unknown accent ' " + h + "'", e);
      var p = Ma[h][this.mode] || Ma[h].text;
      if (!p) throw new N("Accent " + h + " unsupported in " + this.mode + " mode", e);
      a = { type: "accent", mode: this.mode, loc: Ze.range(e), label: p, isStretchy: false, isShifty: true, base: a };
    }
    return a;
  }
}
Ws.endOfExpression = /* @__PURE__ */ new Set(["}", "\\endgroup", "\\end", "\\right", "&"]);
var Eo = function(e, r) {
  if (!(typeof e == "string" || e instanceof String)) throw new TypeError("KaTeX can only parse string typed expression");
  var n = new Ws(e, r);
  delete n.gullet.macros.current["\\df@tag"];
  var i = n.parse();
  if (delete n.gullet.macros.current["\\current@color"], delete n.gullet.macros.current["\\color"], n.gullet.macros.get("\\df@tag")) {
    if (!r.displayMode) throw new N("\\tag works only in display equations");
    i = [{ type: "tag", mode: "text", body: i, tag: n.subparse([new ot("\\df@tag")]) }];
  }
  return i;
}, P1 = function(e, r, n) {
  r.textContent = "";
  var i = Lo(e, n).toNode();
  r.appendChild(i);
};
typeof document < "u" && document.compatMode !== "CSS1Compat" && (typeof console < "u" && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."), P1 = function() {
  throw new N("KaTeX doesn't work in quirks mode.");
});
var B7 = function(e, r) {
  var n = Lo(e, r).toMarkup();
  return n;
}, H7 = function(e, r) {
  var n = new po(r);
  return Eo(e, n);
}, q1 = function(e, r, n) {
  if (n.throwOnError || !(e instanceof N)) throw e;
  var i = O(["katex-error"], [new ut(r)]);
  return i.setAttribute("title", e.toString()), i.setAttribute("style", "color:" + n.errorColor), i;
}, Lo = function(e, r) {
  var n = new po(r);
  try {
    var i = Eo(e, n);
    return W6(i, e, n);
  } catch (s) {
    return q1(s, e, n);
  }
}, P7 = function(e, r) {
  var n = new po(r);
  try {
    var i = Eo(e, n);
    return U6(i, e, n);
  } catch (s) {
    return q1(s, e, n);
  }
}, q7 = "0.16.47", F7 = { Span: An, Anchor: Rs, SymbolNode: ut, SvgNode: rr, PathNode: Ar, LineNode: f0 }, F1 = { version: q7, render: P1, renderToString: B7, ParseError: N, SETTINGS_SCHEMA: c0, __parse: H7, __renderToDomTree: Lo, __renderToHTMLTree: P7, __setFontMetrics: A6, __defineSymbol: d, __defineFunction: P, __defineMacro: v, __domTree: F7 };
const $1 = (t9) => t9.type.name === "mathBlock" || t9.attrs.display ? `$$${t9.attrs.latex}$$` : `$${t9.attrs.latex}$`, Hi = /* @__PURE__ */ new WeakMap();
function I8(t9, e) {
  return Hi.set(t9, e), () => {
    Hi.get(t9) === e && Hi.delete(t9);
  };
}
function j1(t9, e) {
  const r = Hi.get(t9);
  return !t9.isEditable || !r ? false : (r(e), true);
}
function W1(t9, e) {
  const { selection: r } = t9.state;
  return r instanceof Gr && r.node.type.name === e && j1(t9, r.from);
}
function N8(t9, e = true) {
  try {
    return F1.renderToString(t9, { displayMode: e, throwOnError: true }), null;
  } catch (r) {
    return r instanceof Error ? r.message : String(r);
  }
}
function U1(t9, e) {
  try {
    return F1.renderToString(t9, { displayMode: e, throwOnError: false });
  } catch {
    return Qn(t9);
  }
}
function B8(t9) {
  const e = fn(t9);
  return e.querySelectorAll("[data-math-inline], [data-math-block]").forEach((r) => {
    let n = r.dataset.latex || "";
    try {
      n = decodeURIComponent(n);
    } catch {
    }
    const i = r.hasAttribute("data-math-block") || r.dataset.display === "true";
    r.innerHTML = U1(n, i);
  }), e.body.innerHTML;
}
function _1({ node: t9, editor: e, getPos: r }) {
  const n = t9.attrs.latex || "", i = t9.type.name === "mathBlock" || !!t9.attrs.display, s = U1(n, i);
  return Do.jsx(P3, { as: t9.isInline ? "span" : "div", style: { ...i ? { display: "block", textAlign: "center", margin: "1rem 0" } : { display: "inline" }, cursor: "pointer" }, contentEditable: false, onClick: () => {
    const a = r();
    typeof a == "number" && j1(e, a);
  }, children: Do.jsx("span", { dangerouslySetInnerHTML: { __html: s } }) });
}
const $7 = pe.create({ name: "mathInline", group: "inline", inline: true, atom: true, addAttributes() {
  return { latex: { default: "", parseHTML: (t9) => decodeURIComponent(t9.getAttribute("data-latex") || ""), renderHTML: (t9) => ({ "data-latex": encodeURIComponent(t9.latex || "") }) }, display: { default: false, parseHTML: (t9) => t9.getAttribute("data-display") === "true", renderHTML: (t9) => t9.display ? { "data-display": "true" } : {} } };
}, parseHTML() {
  return [{ tag: "span[data-math-inline]" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["span", re({ "data-math-inline": "" }, t9)];
}, extendNodeSchema(t9) {
  return t9.name === "mathInline" ? { copyText: $1 } : {};
}, addNodeView() {
  return Wd(_1);
}, addKeyboardShortcuts() {
  return { Enter: ({ editor: t9 }) => W1(t9, this.name) };
} }), j7 = pe.create({ name: "mathBlock", group: "block", atom: true, addAttributes() {
  return { latex: { default: "", parseHTML: (t9) => decodeURIComponent(t9.getAttribute("data-latex") || ""), renderHTML: (t9) => ({ "data-latex": encodeURIComponent(t9.latex || "") }) } };
}, parseHTML() {
  return [{ tag: "div[data-math-block]" }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["div", re({ "data-math-block": "" }, t9)];
}, extendNodeSchema(t9) {
  return t9.name === "mathBlock" ? { copyText: $1 } : {};
}, addNodeView() {
  return Wd(_1);
}, addKeyboardShortcuts() {
  return { Enter: ({ editor: t9 }) => W1(t9, this.name) };
} }), W7 = ["paragraph", "heading", "blockquote", "codeBlock", "bulletList", "orderedList", "table", "horizontalRule", "image", "mathBlock", "pageBreak"];
function U7(t9, e) {
  return (t9.getAttribute(e) ?? "").split(",").filter(Boolean).map(Number);
}
function _7(t9, e) {
  return t9.length ? { [e]: t9.join(",") } : {};
}
function zu(t9, e) {
  return { default: [], parseHTML: (r) => U7(r, e), renderHTML: (r) => _7(r[t9], e) };
}
function V7(t9) {
  const e = document.createElement("div");
  return e.className = "editor-workspace-surface not-prose my-2 flex w-full justify-end", e.dataset.inlineReviewSlot = t9.join(","), e.contentEditable = "false", e;
}
function Ru(t9, e, r) {
  return ke.widget(t9, () => V7(e), { key: `review-${r ? "before" : "after"}-${e.join("-")}`, side: r ? -1 : 1, stopEvent: () => true, ignoreSelection: true });
}
function G7(t9, e) {
  const r = t9.attrs.reviewAnchorBeforeIndices, n = t9.attrs.reviewAnchorIndices;
  return [...r?.length || n?.length ? [ke.node(e, e + t9.nodeSize, { class: "diff-changed-block" })] : [], ...r?.length ? [Ru(e, r, true)] : [], ...n?.length ? [Ru(e + t9.nodeSize, n, false)] : []];
}
function Ou(t9) {
  const e = [];
  return t9.descendants((r, n) => (e.push(...G7(r, n)), !r.isTextblock)), at.create(t9, e);
}
const Du = new Ae("reviewMetadata"), K7 = He.create({ name: "reviewMetadata", addGlobalAttributes() {
  return [{ types: W7, attributes: { reviewAnchorIndices: zu("reviewAnchorIndices", "data-review-anchor-indices"), reviewAnchorBeforeIndices: zu("reviewAnchorBeforeIndices", "data-review-anchor-before-indices") } }];
}, addProseMirrorPlugins() {
  return [new Se({ key: Du, state: { init: (t9, e) => Ou(e.doc), apply: (t9, e) => t9.docChanged ? Ou(t9.doc) : e }, props: { decorations: (t9) => Du.getState(t9) ?? null } })];
} });
function Y7(t9) {
  const e = ac(String(t9.fontSize ?? ""));
  return e ? { style: `font-size: ${e}` } : {};
}
const X7 = { default: null, parseHTML: (t9) => ac(t9.style.fontSize), renderHTML: Y7 }, J7 = (t9) => ({ chain: e }) => e().setMark("textStyle", { fontSize: t9 }).run(), Z7 = () => ({ chain: t9 }) => t9().setMark("textStyle", { fontSize: null }).removeEmptyTextStyle().run(), Q7 = He.create({ name: "fontSize", addOptions: () => ({ types: ["textStyle"] }), addGlobalAttributes() {
  return [{ types: this.options.types, attributes: { fontSize: X7 } }];
}, addCommands: () => ({ setFontSize: J7, unsetFontSize: Z7 }) }), V1 = (t9) => ({ style: "vertical-align", getAttrs: (e) => e === t9 ? null : false }), eg = Pt.create({ name: "superscript", parseHTML: () => [{ tag: "sup" }, V1("super")], renderHTML: () => ["sup", 0] }), tg = Pt.create({ name: "subscript", parseHTML: () => [{ tag: "sub" }, V1("sub")], renderHTML: () => ["sub", 0] }), rg = jc.extend({ parseHTML() {
  return [{ tag: "code", getContent: (t9, e) => Ah.fromSchema(e).parseSlice(t9, { preserveWhitespace: "full" }).content }];
} }), ng = pe.create({ name: "pageBreak", group: "block", atom: true, addAttributes() {
  return { command: { default: "newpage", parseHTML: (t9) => Ks(`\\${t9.getAttribute(Gs) ?? ""}`) ?? Ks(t9.textContent ?? "") ?? "newpage", renderHTML: (t9) => ({ [Gs]: t9.command }) } };
}, parseHTML() {
  return [{ tag: `div[${Gs}]` }, { tag: "p", context: "doc/", priority: 60, getAttrs: (t9) => t9.children.length === 0 && Ks(t9.textContent ?? "") ? null : false }];
}, renderHTML({ HTMLAttributes: t9 }) {
  return ["div", re(t9)];
} });
function ig(t9) {
  let e = "message";
  const r = [];
  for (const n of t9.split(`
`)) n.startsWith("event:") ? e = n.slice(6).trim() : n.startsWith("data:") && r.push(n.slice(5).trimStart());
  return r.length ? { event: e, data: r.join(`
`) } : null;
}
async function* sg(t9) {
  const e = t9.getReader(), r = new TextDecoder();
  let n = "";
  try {
    for (; ; ) {
      const { value: i, done: s } = await e.read();
      n += r.decode(i, { stream: !s }).replace(/\r\n/g, `
`);
      const a = n.split(`

`);
      n = s ? "" : a.pop();
      for (const o of a) {
        const l = ig(o);
        l && (yield l);
      }
      if (s) return;
    }
  } finally {
    e.cancel().catch(() => {
    });
  }
}
class L0 extends Error {
  constructor(e) {
    super(`Autocomplete request failed (${e})`), this.status = e;
  }
}
async function* ag(t9, e) {
  const r = ei(), n = await fetch(`${Zr}/writer/autocomplete`, { method: "POST", credentials: "include", headers: { ...qh(r).headers, "Content-Type": "application/json" }, body: JSON.stringify(t9), signal: e });
  if (n.status === 409 && (await n.clone().json().catch(() => null))?.error === "account_changed" && Fh(r), !n.ok || !n.body) throw new L0(n.status);
  for await (const { event: i, data: s } of sg(n.body)) (i === "delta" || i === "done" || i === "error") && (yield { event: i, data: JSON.parse(s) });
}
const Iu = 1500, Nu = 300, og = 20, lg = 200, Bu = `

`, ug = /* @__PURE__ */ new Set(["doc", "blockquote", "bulletList", "orderedList", "listItem", "table", "tableRow", "tableCell", "tableHeader", "footnoteList"]);
function cg(t9) {
  const { selection: e } = t9;
  if (!e.empty) return null;
  const { $head: r } = e, n = r.parent;
  if (!["paragraph", "heading", "footnoteDefinition"].includes(n.type.name)) return null;
  for (let i = r.depth - 1; i >= 0; i--) if (!ug.has(r.node(i).type.name)) return null;
  return r.pos;
}
function dg(t9, e, r) {
  const { text: n, positions: i } = Wu(t9), s = wh(i, e), a = n.slice(Math.max(0, s - Iu), s), o = n.slice(s, s + Nu), l = t9.resolve(e), u = l.parent.content.size === 0, c = [];
  return t9.descendants((h) => {
    if (h.type.name !== "heading") return true;
    const p = h.textContent.trim();
    return p && c.length < og && c.push(p.slice(0, lg)), false;
  }), { document_id: r, before_text: u && a ? `${a.replace(/\n+$/, "")}${Bu}`.slice(-Iu) : a, after_text: u && o ? `${Bu}${o.replace(/^\n+/, "")}`.slice(0, Nu) : o, headings: c, block_type: l.parent.type.name === "heading" ? "heading" : "paragraph" };
}
const hg = /\s*((?:\[citation_[^[\]\s]+\])+)/g, fg = /[\p{L}\p{N}.,;:!?)\]}”’]$/u, Hu = /^[\p{L}\p{N}(“‘]/u;
function pg(t9, e, r = "") {
  const n = Hu.test(r) && /\S$/u.test(e) ? `${e} ` : e;
  return !t9 || /[\s([{“‘]$/u.test(t9) ? n.trimStart() : fg.test(t9) && Hu.test(n) ? ` ${n}` : n;
}
const mg = /^\s*\S+(?:\s*\[citation_[^[\]\s]+\]\S*)*/;
function gg(t9) {
  const e = t9.match(mg)?.[0] ?? t9;
  return [e, t9.slice(e.length)];
}
function zo(t9) {
  let e = "", r = 0;
  const n = [];
  for (const i of t9.matchAll(hg)) e += t9.slice(r, i.index), r = i.index + i[0].length, n.push({ offset: e.length, chunkIds: [...i[1].matchAll(/\[([^\]]+)\]/g)].map((s) => s[1]) });
  return { text: e + t9.slice(r), groups: n };
}
function vg(t9, e, r, n, i) {
  const { text: s, groups: a } = zo(n.text), o = new Map(n.citations.map((l) => [l.chunk_id, l.source]));
  Wa(t9), t9.insertText(s, r);
  for (const l of [...a].reverse()) {
    const u = l.chunkIds.filter((p) => o.has(p));
    if (!u.length) continue;
    const c = W0(t9.doc, r + l.offset);
    U0(t9, c);
    const h = [];
    for (const p of u) h.push(hc(t9.doc, o.get(p), p, i, h));
    e().insertCitations(h, c.position).run();
  }
  e().reconcileCitations().scrollIntoView().run();
}
const bg = 400, Ca = 1100, yg = 3e4, wg = /[\p{L}\p{N}]$/u, xg = /^[\p{L}\p{N}]/u, _r = new Ae("autocomplete"), $r = (t9) => _r.getState(t9) ?? null;
class Sg {
  constructor(e, r) {
    this.editor = e, this.storage = r;
  }
  timer;
  request = null;
  nextAllowed = 0;
  acceptWhenDone = null;
  accepted = false;
  stop() {
    clearTimeout(this.timer), this.request?.abort(), this.request = null, this.acceptWhenDone = null;
  }
  cancel(e = this.editor.view) {
    this.stop(), $r(e.state) && e.dispatch(e.state.tr.setMeta(_r, null));
  }
  schedule(e = bg, r = {}) {
    clearTimeout(this.timer), this.timer = setTimeout(() => void this.ask(r), e);
  }
  askNow() {
    clearTimeout(this.timer), this.ask({ manual: true });
  }
  show(e) {
    if (this.editor.isDestroyed) return;
    const { view: r } = this.editor;
    r.dispatch(r.state.tr.setMeta(_r, e));
  }
  async ask(e) {
    const r = this.storage.config, { state: n } = this.editor, i = cg(n);
    if (!r || i === null || !this.editor.isEditable || !this.editor.isFocused || this.editor.view.composing || Jt.getState(n)?.active || Fa(n, "/") || Fa(n, "@") || zp(n)) return;
    const s = dg(n.doc, i, r.documentId);
    if (!s.before_text.trim() && !s.after_text.trim() || wg.test(s.before_text) && (!e.manual || xg.test(s.after_text))) return;
    const a = this.nextAllowed - Date.now();
    if (a > 0) return this.schedule(a, e);
    this.nextAllowed = Date.now() + Ca;
    const o = new AbortController();
    this.request = o;
    const l = (c) => pg(s.before_text, c, s.after_text);
    this.show({ pos: i, text: "", done: null });
    let u = "";
    try {
      for await (const c of ag(s, o.signal)) {
        if (o.signal.aborted) return;
        if (c.event === "delta") {
          u += c.data.text, u.trim() && this.show({ pos: i, text: l(u), done: null });
          continue;
        }
        if (c.event === "done") {
          const h = { ...c.data, text: l(c.data.text) }, p = zo(h.text).text;
          this.show(p.trim() ? { pos: i, text: p, done: h } : null), p.trim() && this.acceptWhenDone && this.editor.commands.acceptAutocomplete(this.acceptWhenDone);
        } else this.show(null);
        return;
      }
      this.show(null);
    } catch (c) {
      if (o.signal.aborted) return;
      this.show(null), c instanceof L0 && c.status === 429 && (this.nextAllowed = Date.now() + Ca, e.retry || this.schedule(Ca, { ...e, retry: true })), c instanceof L0 && c.status === 503 && (this.nextAllowed = Date.now() + yg);
    } finally {
      this.request === o && (this.request = null);
    }
  }
}
const Pu = (t9) => t9.target instanceof Element && !!t9.target.closest(".autocomplete-ghost"), kg = He.create({ name: "autocomplete", priority: 1e3, addStorage() {
  return { config: null, requests: null };
}, addCommands() {
  return { setAutocomplete: (t9) => ({ tr: e }) => (this.storage.config = t9, t9 || (this.storage.requests?.stop(), e.setMeta(_r, null)), true), acceptAutocomplete: (t9 = "all") => ({ state: e, tr: r, chain: n, dispatch: i }) => {
    const s = $r(e), a = this.storage.config;
    if (!s?.done || !a) return false;
    if (i) {
      const [o, l] = t9 === "word" ? gg(s.done.text) : [s.done.text, ""];
      vg(r, n, s.pos, { ...s.done, text: o }, a.citationStyle);
      const u = zo(l).text;
      this.storage.requests && !u.trim() && (this.storage.requests.accepted = true), r.setMeta(_r, u.trim() ? { pos: r.mapping.map(s.pos), text: u, done: { ...s.done, text: l } } : null);
    }
    return true;
  } };
}, addProseMirrorPlugins() {
  const { editor: t9, storage: e } = this, r = new Sg(t9, e);
  e.requests = r;
  const n = (i, s = "all") => {
    i.done ? t9.commands.acceptAutocomplete(s) : r.acceptWhenDone = s;
  };
  return [new Se({ key: _r, state: { init: () => null, apply(i, s, a, o) {
    const l = i.getMeta(_r);
    return l !== void 0 ? l : s ? i.docChanged || !o.selection.eq(a.selection) ? null : s : null;
  } }, view: () => ({ update(i, s) {
    const a = !i.state.doc.eq(s.doc);
    if (!a && i.state.selection.eq(s.selection)) return;
    const o = $r(i.state);
    o && o !== $r(s) || (r.cancel(i), a && e.config && !r.accepted && r.schedule());
  }, destroy: () => r.stop() }), props: { decorations(i) {
    const s = $r(i);
    return s ? at.create(i.doc, [ke.widget(s.pos, () => {
      const a = document.createElement("span");
      return a.className = s.text ? "autocomplete-ghost" : "eui-spinner autocomplete-pending", a.setAttribute("aria-hidden", "true"), a.textContent = s.text, a;
    }, { side: 1, key: `autocomplete:${s.text}` })]) : null;
  }, handleKeyDown(i, s) {
    r.accepted = false;
    const a = $r(i.state), o = s.metaKey || s.ctrlKey;
    return s.shiftKey ? false : s.key === "/" && o && !s.altKey ? e.config ? (r.cancel(i), r.askNow(), true) : false : o ? false : s.key === "Escape" && !s.altKey ? (a ? r.cancel(i) : r.stop(), !!a) : a?.text ? s.key === "ArrowRight" && s.altKey ? (n(a, "word"), true) : s.altKey || s.key !== "Tab" && s.key !== "ArrowRight" ? false : (n(a), true) : false;
  }, handleDOMEvents: { mousedown: (i, s) => Pu(s) ? (s.preventDefault(), true) : false, click: (i, s) => {
    const a = $r(i.state);
    return !a || !Pu(s) ? false : (s.preventDefault(), n(a), true);
  }, blur: (i) => (r.cancel(i), false), compositionend: () => (e.config && r.schedule(), false) } } })];
} }), Ag = (t9) => !t9 || t9.type.name === "table" || t9.isBlock && t9.isAtom;
function Tg(t9) {
  const e = V0(t9.doc), r = e ? t9.doc.resolve(e).nodeBefore : null;
  Ag(r) && t9.insert(e, t9.doc.type.schema.nodes.paragraph.create());
}
function qu(t9) {
  let e = null;
  return t9.descendants((r, n) => e ? false : r.type.name !== "table" ? true : (r.descendants((i, s) => e ? false : i.type.name !== "table" ? true : (e = { pos: n + 1 + s, node: i, after: n + r.nodeSize }, false)), false)), e;
}
function Mg(t9) {
  for (let e = qu(t9.doc); e; e = qu(t9.doc)) {
    const { pos: r, node: n, after: i } = e, s = r + n.nodeSize, { head: a } = t9.selection, o = t9.steps.length;
    t9.insert(i, n);
    const l = t9.doc.resolve(r).parent.childCount === 1 ? 2 : 0;
    if (l && t9.insert(r, t9.doc.type.schema.nodes.paragraph.create()), t9.delete(r + l, s + l), a > r && a < s) {
      const u = t9.mapping.slice(o).map(i, -1) + (a - r);
      t9.setSelection(Ne.near(t9.doc.resolve(u)));
    }
  }
}
function Cg(t9) {
  Mg(t9), Tg(t9);
}
const Eg = He.create({ name: "documentStructure", addKeyboardShortcuts() {
  const t9 = () => {
    const { state: e, view: r } = this.editor;
    return r.dispatch(e.tr.setSelection(Fp(e.doc)).scrollIntoView()), true;
  };
  return { "Mod-End": t9, "Meta-ArrowDown": t9 };
}, addProseMirrorPlugins() {
  return [new Se({ key: new Ae("documentStructure"), appendTransaction(t9, e, r) {
    if (!t9.some((i) => i.docChanged)) return null;
    const n = r.tr;
    return Cg(n), n.docChanged ? n : null;
  } })];
} }), Lg = /[.!?…]["')\]]? $/, zg = He.create({ name: "undoBoundaries", addProseMirrorPlugins() {
  return [new Se({ key: new Ae("undoBoundaries"), props: { handleKeyDown(t9, e) {
    return e.key === "Enter" && !e.isComposing && t9.dispatch(Wa(t9.state.tr)), false;
  } }, appendTransaction(t9, e, r) {
    const n = t9[t9.length - 1], { selection: i } = r;
    if (!n?.docChanged || n.getMeta("addToHistory") === false || !i.empty || r.doc.content.size !== e.doc.content.size + 1) return null;
    const { $from: s } = i, a = r.doc.textBetween(Math.max(s.start(), s.pos - 3), s.pos);
    return Lg.test(a) ? Wa(r.tr) : null;
  } })];
} }), Rg = A2.extend({ renderHTML(t9) {
  const e = t9.HTMLAttributes.src;
  if (typeof e != "string") return this.parent(t9);
  const r = ec(Zr, e);
  return r === e ? this.parent(t9) : this.parent({ ...t9, HTMLAttributes: { ...t9.HTMLAttributes, src: r } });
}, addAttributes() {
  return { ...this.parent?.(), sourcePageOcr: { default: null, parseHTML: (t9) => t9.getAttribute("data-answerthis-source-page-ocr"), renderHTML: (t9) => t9.sourcePageOcr ? { "data-answerthis-source-page-ocr": t9.sourcePageOcr } : {} } };
} }), H8 = [xh, Zf, V4.configure({ types: [ml.name, Yc.name] }), Pm.configure({ document: false, paragraph: false, code: false, bulletList: { keepMarks: true, keepAttributes: true, HTMLAttributes: { class: "list-disc" } }, orderedList: { keepMarks: true, keepAttributes: true, HTMLAttributes: { class: "list-decimal" } }, heading: { levels: [1, 2, 3, 4], HTMLAttributes: { class: "font-bold my-4" } } }), zg, Sh, Wc, rg, T2.configure({ emptyNodeClass: "is-editor-empty", placeholder: ({ node: t9 }) => {
  switch (t9.type.name) {
    case "heading":
      return "What's in your mind..";
    case "detailsSummary":
      return "Section title";
    case "codeBlock":
      return "";
    default:
      return "Start writing or press / to open the command menu";
  }
}, includeChildren: true }), Xc.configure({ HTMLAttributes: { class: "my-paragraph" } }), $4.configure({ resizable: true, HTMLAttributes: { class: "isolated-table" }, allowTableNodeSelection: true }), j4.configure({ HTMLAttributes: { class: "table-row" } }), U4.configure({ HTMLAttributes: { class: "table-header" } }), W4.configure({ HTMLAttributes: { class: "table-cell" } }), K4, Y4.configure({ types: ["heading", "paragraph"] }), ml, G4, Q7, tg, eg, S2, Rg.configure({ HTMLAttributes: { class: "max-w-full rounded-lg" }, allowBase64: true, inline: false }), Gf, E2.configure({ multicolor: true }), W2, kg, K7, $7, j7, ng, rp, np, ip, Xp, Rp, Eg];
export { A8 as $, ti as A, E8 as B, H0 as C, md as D, Kg as E, zf as F, mr as G, Gg as H, xf as I, d8 as J, a8 as K, Un as L, nf as M, kc as N, fc as O, W0 as P, s8 as Q, hc as R, Ei as S, lp as T, As as U, Jt as V, Cg as W, Sc as X, B8 as Y, l8 as Z, D3 as _, ac as a, D8 as a0, N8 as a1, V0 as a2, Qh as a3, m8 as a4, p8 as a5, h8 as a6, f8 as a7, Fa as a8, Vo as a9, M8 as aA, o8 as aB, F1 as aC, zp as aa, k8 as ab, K5 as ac, D2 as ad, kl as ae, z8 as af, T8 as ag, I8 as ah, mn as ai, i8 as aj, x8 as ak, y8 as al, w8 as am, L8 as an, ff as ao, pf as ap, u8 as aq, R8 as ar, r8 as as, qi as at, O8 as au, S8 as av, Jf as aw, cn as ax, Wa as ay, sg as az, rc as b, H8 as c, Of as d, Zg as e, Qg as f, e8 as g, Yg as h, hf as i, jf as j, ic as k, of as l, Vg as m, ef as n, n8 as o, Xg as p, wf as q, Jg as r, t8 as s, uc as t, b8 as u, v8 as v, wr as w, g8 as x, c8 as y, Fp as z };
