import { t as Ge, b as Re, d as W, a as qe, s as Qe } from "./authoredBibliography.DvGhVVQ-.js";
import { _ as F } from "./marked.esm.GpjnAP1l.js";
import { i as Je, D as Ze } from "./editorHtml.CLLzYUMV.js";
import { p as et } from "./index.TrdHsFTl.js";
import { u as tt, r as st, d as nt } from "./index.3_FMrBWD.js";
import { eh as _e, eT as V, eU as rt, eV as ot, eW as te, eX as it, eY as se, eZ as at, er as ct, eq as ut, e_ as lt, e$ as dt, f0 as ft, f1 as ht, f2 as pt, f3 as mt, ep as gt, ee as B, f4 as yt } from "./index.B4KJdnIm.js";
import { n as ne, o as Me, b as _t, p as wt } from "./SandboxClient.CwUUhfzt.js";
import "./index.Ctls2Ctb.js";
import { c as D } from "./citationLinkText.BpncadZ3.js";
import { s as bt, C as Et } from "./groupStudyCitations.3Yf-BshB.js";
import { a as Y, s as le, b as xe } from "./onboardingSession.BvFeQ556.js";
const At = /^[0-9a-f]{16}$/;
function we(e, t) {
  if (!t || !At.test(t)) return { authored: e, notes: "" };
  const s = new RegExp(`\\n*<!-- answerthis:reader-note:${t} -->\\n([\\s\\S]*?)\\n<!-- /answerthis:reader-note:${t} -->`, "g"), n = [];
  return { authored: e.replace(s, (o, i) => (n.push(i.trim()), "")), notes: n.join(`

`) };
}
const $t = 200, vt = /\]:|<(?:pre|script|style|textarea)(?![\w-])|<[!?]/i, St = /^ {0,3}(`{3,}|~{3,}|\${2,})/, Tt = /^ {0,3}(`{3,}|~{3,}|\${2,})[ \t]*$/, be = /^[ \t]*$/, It = /^:?-+:?$/;
function re(e) {
  const t = e.replace(/[ \t]+$/, "");
  return t.length < 2 || !t.startsWith("|") || !t.endsWith("|") ? null : t.slice(1, -1).split("|").map((s) => s.replace(/^[ \t]+|[ \t]+$/g, ""));
}
function Ot(e) {
  const t = e.startsWith(":"), s = e.endsWith(":");
  return t && s ? "center" : t ? "left" : s ? "right" : null;
}
function Le(e, t) {
  if (vt.test(e)) return [];
  const s = e.split(`
`), n = [];
  for (let u = 0, f = 0; u < s.length; u++) n.push(f), f += s[u].length + 1;
  const r = [];
  let o = null, i = true;
  for (let u = 0; u < s.length; u++) {
    const f = s[u];
    if (o !== null) {
      const a = Tt.exec(f)?.[1];
      a && a[0] === o[0] && a.length >= o.length && (o = null);
      continue;
    }
    const c = St.exec(f)?.[1];
    if (c) {
      o = c, i = false;
      continue;
    }
    if (i && f.startsWith("|") && u + 1 < s.length) {
      const a = re(f), l = re(s[u + 1]);
      if (a && l?.length === a.length && l.every((d) => It.test(d))) {
        let d = u + 2;
        for (; d < s.length && !be.test(s[d]); ) d++;
        const h = Nt(s.slice(u, d), a, t);
        if (h && h.rows.length - 1 >= $t && r.push({ ...h, align: l.map(Ot), from: n[u], to: n[d - 1] + s[d - 1].length }), h) {
          u = d - 1, i = false;
          continue;
        }
      }
    }
    i = be.test(f);
  }
  return r;
}
function Nt(e, t, s) {
  const n = [];
  for (const [r, o] of e.entries()) {
    if (r === 1) continue;
    const i = r === 0 ? t : re(o);
    if (!i || i.length !== t.length) return null;
    const u = [];
    for (const f of i) {
      const c = s(f);
      if (c === null) return null;
      u.push(c);
    }
    n.push(u);
  }
  return { rows: n };
}
const kt = /[`<\\]|\]\(|\]\[|!\[|www\.|https?:\/\/|@/i, Ct = (e) => kt.test(e) ? null : true, Rt = /<a href="#[^"<>&]*"(?: [a-z][a-z0-9-]*="[^"<>&]*")*>([^<]*)<\/a>/g, qt = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&#124;": "|" }, Mt = /^[^`*_~$\\<[\]!^]*$/, Pe = /www\.|https?:\/\/|@/i, xt = /&(?:#|[A-Za-z0-9]+;)/, Lt = /^(?:[^`*_~$\\<>&[\]!^]|&(?:amp|lt|gt|quot|#39|#124);|\[[^`*_~$\\<>&[\]!^]*\](?![([]))*$/;
function Ee(e) {
  return Mt.test(e) && !Pe.test(e) && !xt.test(e);
}
function Pt(e) {
  const t = [];
  let s = 0;
  for (const r of e.matchAll(Rt)) {
    const o = e.slice(s, r.index), i = r[1];
    if (!Ee(o) || !Lt.test(i) || Pe.test(i)) return null;
    o && t.push({ type: "text", value: o }), t.push({ type: "html", value: r[0].slice(0, r[0].length - i.length - 4) }), i && t.push({ type: "text", value: i.replace(/&(?:amp|lt|gt|quot|#39|#124);/g, (u) => qt[u]) }), t.push({ type: "html", value: "</a>" }), s = r.index + r[0].length;
  }
  const n = e.slice(s);
  return Ee(n) ? (n && t.push({ type: "text", value: n }), t) : null;
}
const ee = "\uE000";
function Us(e) {
  if (e.includes(ee)) return null;
  const t = Le(e, Pt);
  if (!t.length) return null;
  const s = /* @__PURE__ */ new Map();
  let n = "", r = 0;
  return t.forEach(({ from: o, to: i, align: u, rows: f }, c) => {
    const a = `${ee}${c}${ee}`;
    s.set(a, { type: "table", align: u, children: f.map((l) => ({ type: "tableRow", children: l.map((d) => ({ type: "tableCell", children: d })) })) }), n += e.slice(r, o) + a, r = i;
  }), n += e.slice(r), { markdown: n, remarkPlugin: () => (o) => {
    o.children = o.children.map((i) => {
      const u = i.type === "paragraph" ? i.children : [];
      return u.length === 1 && u[0].type === "text" && s.get(u[0].value) || i;
    });
  } };
}
const de = tt().use(st).use(nt), jt = /* @__PURE__ */ new Set(["link", "image", "linkReference", "imageReference", "definition", "code", "inlineCode"]);
function Bs(e, t = false) {
  const s = [];
  function n(r) {
    const o = r.position?.start.offset, i = r.position?.end.offset, u = t && (["linkReference", "image", "imageReference", "definition"].includes(r.type) || r.type === "link" && o !== void 0 && /^[<\[]/.test(e.slice(o, i)));
    if (["code", "inlineCode", "html"].includes(r.type) || u) {
      o !== void 0 && i !== void 0 && s.push({ from: o, to: i });
      return;
    }
    r.children?.forEach(n);
  }
  return n(de.parse(e)), s;
}
const z = /* @__PURE__ */ new Set(["paragraph", "heading", "tableCell"]), Ut = /^<\/?(?:address|article|aside|blockquote|dd|details|div|dl|dt|fieldset|figcaption|figure|footer|form|h[1-6]|header|hr|li|main|nav|ol|p|pre|section|summary|table|tbody|td|tfoot|th|thead|tr|ul)(?=[\s/>])/i;
function Bt(e, t) {
  const s = [], n = [];
  for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;
  else if (e[r] === "%") for (; r < e.length && !/[\r\n]/.test(e[r]); ) r++;
  else if (e[r] === "{") n.push(r);
  else if (e[r] === "}" && n.length) {
    const o = n.pop();
    n.length || s.push({ from: t + o, to: t + r + 1 });
  }
  return s;
}
function Dt(e, t) {
  if (!e.includes("$") && !e.includes("\\(") && !e.includes("\\[")) return e;
  const s = /* @__PURE__ */ new Set(), n = [];
  function r(a, l = false) {
    const d = l || z.has(a.type);
    if (a.type === "html" && !d) {
      const h = a.position?.start.offset, p = a.position?.end.offset;
      h !== void 0 && p !== void 0 && n.push({ from: h, to: p });
    }
    if (z.has(a.type)) {
      const h = a.position?.start.offset, p = a.position?.end.offset;
      h !== void 0 && p !== void 0 && (s.add(h), s.add(p));
    }
    a.children?.forEach((h) => r(h, d));
  }
  r(de.parse(e));
  const o = [];
  let i = 0;
  for (const a of new F({ ...W().defaults, gfm: true }).inlineTokens(e)) a.type === "mathInline" && a.raw.startsWith("$") && o.push(...Bt(a.raw, i)), i += a.raw.length;
  i = 0;
  const u = [];
  for (const a of new F({ gfm: true }).inlineTokens(e)) a.type === "html" && u.push({ from: i, to: i + a.raw.length }), a.type === "html" && Ut.test(a.raw) && !o.some((l) => l.from <= i && i + a.raw.length <= l.to) && n.some((l) => l.from <= i && i + a.raw.length <= l.to) && (s.add(i), s.add(i + a.raw.length)), i += a.raw.length;
  const f = [];
  i = 0;
  let c = 0;
  for (const a of [...s].sort((l, d) => l - d)) {
    for (; c < u.length && u[c].to <= a; ) c++;
    c < u.length && u[c].from < a && a < u[c].to || (f.push(e.slice(i, a), t), i = a);
  }
  return f.push(e.slice(i)), f.join("");
}
function Wt(e, t) {
  const s = e.split(/(\r\n|\r|\n)/), n = t.split(/\r\n|\r|\n/);
  if (n.length !== (s.length + 1) / 2) return null;
  for (let r = 0; r < n.length; r++) {
    const o = s[r * 2], i = n[r].replace(/^[ \t]*/, "");
    if (!o.endsWith(i)) return null;
    const u = o.slice(0, o.length - i.length);
    if (!/^[ \t>]*$/.test(u)) return null;
    s[r * 2] = u.replace(/>/g, " ") + i;
  }
  return s.join("");
}
const Ft = /^!\[[^[\]\n]*\]\([^\s()]*\)[ \t]*$/, Ae = /<\/?su[bp]>|<br ?\/?>/iy;
function Kt(e) {
  if (/[`$]|\\[[(<`$\\]/.test(e)) return false;
  for (const t of e.matchAll(/<[A-Za-z!/?]/g)) if (Ae.lastIndex = t.index, !Ae.test(e)) return false;
  for (const t of e.matchAll(/\]\(/g)) {
    const s = e.lastIndexOf(`
`, t.index) + 1, n = e.indexOf(`
`, t.index);
    if (!Ft.test(e.slice(s, n < 0 ? void 0 : n))) return false;
  }
  return true;
}
const Ht = ["pre", "code", "kbd", "samp", "script", "style", "textarea"], je = [...Ht, "a"];
function Vt(e, t) {
  if (!t.length) return { elements: [], runs: [] };
  const s = [];
  let n = "";
  for (const c of t) s.push(n.length), n += e.slice(c.from, c.to);
  const r = (c) => {
    let a = 0, l = s.length;
    for (; a < l; ) {
      const d = a + l >> 1;
      s[d] <= c ? a = d + 1 : l = d;
    }
    return a - 1;
  }, o = (c) => {
    const a = r(c);
    return t[a].from + c - s[a];
  }, i = [], u = [], f = (c, a) => {
    const l = c.sourceCodeLocation;
    if (c.nodeName === "#text") {
      if (a || !l) return;
      for (let h = l.startOffset; h < l.endOffset; ) {
        const p = r(h), y = Math.min(l.endOffset, s[p + 1] ?? l.endOffset);
        t[p].block && u.push({ from: o(h), to: o(y - 1) + 1 }), h = y;
      }
      return;
    }
    const d = "tagName" in c && je.includes(c.tagName);
    if (d && l) {
      const h = l.endTag;
      i.push({ from: o(l.startOffset), to: h ? o(h.endOffset - 1) + 1 : e.length });
    }
    if ("childNodes" in c) for (const h of c.childNodes) f(h, a || d);
    c.nodeName === "template" && "content" in c && f(c.content, a || d);
  };
  return f(et(n, { sourceCodeLocationInfo: true }), false), { elements: i, runs: u };
}
function zt(e, t) {
  if (!/\$|\\[([]/.test(e)) return [];
  const s = { ...W().defaults, gfm: true }, n = [];
  if (!e.includes("\r")) {
    let r = 0;
    for (const o of new F(s).lex(e)) o.type === "mathBlock" && n.push({ from: r, to: r + o.raw.length }), r += o.raw.length;
  }
  for (const r of t) {
    let o = r.from;
    for (const i of new F(s).inlineTokens(e.slice(r.from, r.to))) i.type === "mathInline" && n.push({ from: o, to: o + i.raw.length }), o += i.raw.length;
  }
  return n;
}
function $e(e, t) {
  const s = [...t].sort((r, o) => r.from - o.from), n = [];
  for (const r of e) {
    let o = r.from;
    for (const i of s) if (!(i.to <= o)) {
      if (i.from >= r.to) break;
      i.from > o && n.push({ from: o, to: i.from }), o = Math.max(o, i.to);
    }
    o < r.to && n.push({ from: o, to: r.to });
  }
  return n.sort((r, o) => r.from - o.from);
}
function ve(e, t, s) {
  let n = 0, r = e.length;
  for (; n < r; ) {
    const o = n + r >> 1;
    e[o].from <= t ? n = o + 1 : r = o;
  }
  return n > 0 && s <= e[n - 1].to;
}
function Xt(e) {
  const t = [], s = [], n = [];
  let r = 0;
  function o(a, l = false) {
    const d = a.position?.start.offset, h = a.position?.end.offset, p = d === void 0 ? void 0 : r + d, y = h === void 0 ? void 0 : r + h;
    if (p !== void 0 && y !== void 0 && z.has(a.type) && s.push({ from: p, to: y }), jt.has(a.type)) {
      p !== void 0 && y !== void 0 && t.push({ from: p, to: y });
      return;
    }
    if (a.type === "html" && a.value !== void 0) {
      if (p === void 0 || y === void 0) return;
      n.push({ from: p, to: y, block: !l });
      const _ = Wt(e.slice(p, y), a.value);
      if (_ === null) {
        t.push({ from: p, to: y });
        return;
      }
      const m = new F({ ...W().defaults, gfm: true, breaks: true }).inlineTokens(_);
      if (m.map((w) => w.raw).join("") !== _) {
        t.push({ from: p, to: y });
        return;
      }
      let g = p;
      for (const w of m) w.type === "html" && t.push({ from: g, to: g + w.raw.length }), g += w.raw.length;
      return;
    }
    const E = l || z.has(a.type);
    a.children?.forEach((_) => o(_, E));
  }
  const i = Le(e, Ct);
  for (const a of [...i, { from: e.length, to: e.length }]) o(de.parse(e.slice(r, a.from))), r = a.to;
  const u = zt(e, s), { elements: f, runs: c } = Vt(e, n.filter((a) => !u.some((l) => l.from <= a.from && a.to <= l.to)));
  return { owned: t, blocks: $e(s, f), html: $e(c, f) };
}
let j;
function Yt(e, t) {
  const { owned: s, blocks: n, html: r } = Xt(e);
  let o = 0;
  const i = t.map((E) => {
    const _ = E.index, m = _ + E[0].length;
    for (; o < s.length && s[o].to <= _; ) o++;
    if (o < s.length && s[o].from < m) return false;
    const g = E[0].trim();
    if (!g.includes(`
`)) return true;
    const w = _ + E[0].indexOf(g), v = w + g.length;
    return ve(n, w, v) || ve(r, w, v);
  });
  if (!i.some(Boolean)) return i;
  const u = crypto.randomUUID(), f = [], c = /* @__PURE__ */ new Map();
  let a = 0;
  for (const [E, _] of t.entries()) {
    if (!i[E]) continue;
    const m = `${u}-${E}`;
    c.set(m, E), f.push(e.slice(a, _.index)), f.push(`${_[0].match(/^\s*/)?.[0] || ""}<span data-source-marker=${m}></span>${_[0].match(/\s*$/)?.[0] || ""}`), a = _.index + _[0].length;
  }
  f.push(e.slice(a));
  const l = f.join(""), d = W(), h = `
ANSWERTHISMATHBOUNDARY${u}
`, p = [d.parse(l, { async: false, gfm: true, breaks: true }), ...Kt(e) ? [] : [W({ mathBoundary: h }).parseInline(Dt(l, h), { async: false, gfm: true, breaks: true })]].map((E) => Je(E)), y = [...i];
  for (const E of p) {
    const _ = t.map(() => 0);
    for (const m of E.querySelectorAll("[data-source-marker]")) {
      const g = c.get(m.getAttribute("data-source-marker") || "");
      g !== void 0 && (_[g]++, (m.tagName !== "SPAN" || m.attributes.length !== 1 || m.closest([...je, "[data-latex]"].join(", "))) && (y[g] = false));
    }
    _.forEach((m, g) => {
      m !== 1 && (y[g] = false);
    });
  }
  return y;
}
function Ue(e, t) {
  const s = [...e.matchAll(t)];
  if (!s.length) return null;
  const n = j?.text === e && j.source === t.source && j.flags === t.flags && j.lastIndex === t.lastIndex ? j.active : Yt(e, s);
  return j = e.length <= 1e6 ? { text: e, source: t.source, flags: t.flags, lastIndex: t.lastIndex, active: n } : void 0, n.some(Boolean) ? { matches: s, active: n } : null;
}
function Be(e, t, s, n, r, o = Ue(e, t)) {
  if (!o) return e;
  const { matches: i, active: u } = o;
  if (r) {
    const c = [];
    for (let d = 0; d < i.length; d++) {
      if (!u[d]) continue;
      const h = i[d].index;
      let p = h + i[d][0].length;
      for (; d + 1 < i.length && u[d + 1] && r.test(e.slice(p, i[d + 1].index)); ) d++, p = i[d].index + i[d][0].length;
      c.push({ from: h, to: p, text: s(e.slice(h, p)) });
    }
    const a = [];
    let l = 0;
    for (const d of c) a.push(e.slice(l, d.from), d.text), l = d.to;
    if (a.push(e.slice(l)), n) for (const d of [...c].reverse()) n.forEach((h, p) => {
      n[p] = Ge(h, d);
    });
    return a.join("");
  }
  let f = 0;
  return Re(e, t, (c, ...a) => u[f++] ? s(c, ...a) : c, n);
}
const oe = 1200, ie = "Apply this only to the selected passage", De = "The selected passage is no longer valid. Please select it again.", fe = "The selected passage could not be mapped to the saved Markdown. Please select it again.", Se = ["startByte", "endByte", "baseSha256", "baseVersion"], Te = (e) => `ANSWERTHIS${e}${crypto.randomUUID().replace(/-/g, "")}BOUNDARY`;
function Gt(e) {
  let t;
  do
    t = { start: Te("START"), end: Te("END") };
  while (e.includes(t.start) || e.includes(t.end));
  return t;
}
function Qt(e) {
  const { from: t, to: s } = e.selection;
  if (t < 0 || t >= s || s > e.editor.state.doc.content.size) throw new Error(De);
}
function Jt(e) {
  return e.editor.state.tr.insertText(e.markers.end, e.selection.to).insertText(e.markers.start, e.selection.from).doc;
}
function Zt(e) {
  const t = Ze.fromSchema(e.editor.schema), s = document.createElement("div"), n = t.serializeFragment(Jt(e).content);
  return s.appendChild(n), s.innerHTML;
}
function Ie(e, t) {
  const s = e.indexOf(t);
  if (s < 0 || s !== e.lastIndexOf(t)) throw new Error(fe);
  return s;
}
function es(e, t) {
  const s = Ie(e, t.start), n = Ie(e, t.end);
  if (n < s + t.start.length) throw new Error(fe);
  return { start: s, end: n - t.start.length };
}
const ts = (e, t) => e.replace(t.start, "").replace(t.end, "");
function ss(e, t, s) {
  const n = es(t, s);
  if (ts(t, s) !== e) throw new Error(fe);
  return n;
}
const Oe = (e) => new TextEncoder().encode(e).byteLength, ae = (e) => Number.isInteger(e), ns = (e) => typeof e == "string" && /^[0-9a-f]{64}$/.test(e);
function rs(e) {
  return ae(e.startByte) && ae(e.endByte) && Number(e.startByte) >= 0 && Number(e.endByte) > Number(e.startByte);
}
function os(e) {
  return Object.keys(e).length === Se.length && Se.every((t) => t in e) && rs(e) && ae(e.baseVersion) && Number(e.baseVersion) >= 0 && ns(e.baseSha256);
}
function is(e) {
  if (!e || typeof e != "object") throw new Error("The server did not return a selected-edit boundary.");
  return e;
}
function Ds(e) {
  const t = is(e);
  if (!os(t)) throw new Error("The server did not return a valid selected-edit boundary.");
  return t;
}
function as(e, t) {
  return { startByte: Oe(e.slice(0, t.start)), endByte: Oe(e.slice(0, t.end)) };
}
function We(e, t) {
  return { range: as(e, t), selectedMarkdown: e.slice(t.start, t.end) };
}
function cs(e) {
  if (!e) throw new Error(De);
  return We(e, { start: 0, end: e.length });
}
async function Ws(e) {
  if (Qt(e), e.selection.from === 0 && e.selection.to === e.editor.state.doc.content.size) return cs(e.markdown);
  const t = Gt(e.markdown), s = { ...e, markers: t }, n = await e.convert(Zt(s)), r = ss(e.markdown, n, t);
  return We(e.markdown, r);
}
function us(e) {
  const t = e.slice(0, oe);
  return e.length > oe ? `${t}\u2026` : t;
}
function ls(e) {
  return e.length > oe ? `${ie} (preview truncated; the exact range is enforced separately):` : `${ie}:`;
}
function Fs(e) {
  if (e.selectedMarkdown === void 0) return e.instruction;
  const t = ls(e.selectedMarkdown);
  return `${e.instruction}

${t}
"""
${us(e.selectedMarkdown)}
"""`;
}
function Fe(e) {
  const t = e.indexOf(`

${ie}`);
  return t === -1 ? e : e.slice(0, t);
}
const Ks = (e) => e === "accepted" || e === "queued", Hs = (e, t) => +!!t.restartOf - +!!e.restartOf || e.createdAt - t.createdAt || (e.interactive?.position ?? 0) - (t.interactive?.position ?? 0), C = (e) => e.answerObject?.query_hash ?? e.queryHash, ds = (e, t) => !t || e.some((s) => C(s) === t), Vs = (e, t) => e.some((s) => C(s) === t && !s.isProcessing && !s.historyUnloaded), fs = (e) => ({ combinedAnswer: "", formattedAnswer: "", answerObject: { query: e.question, answer: "", sources: { result: {} }, filters: e.filters, getPapers: false, status: "processing", query_hash: e.queryHash ?? void 0 }, papersArraySorted: [], idNumbers: {}, isProcessing: true, queryHash: e.queryHash ?? void 0 }), zs = (e, t) => t ? t.queryHash !== null && ds(e, t.queryHash) ? e : [...e, fs(t)] : e, hs = (e, t) => {
  const s = e.answerObject.sources?.result ?? {}, n = Object.fromEntries(Object.entries(s).map(([r, o]) => [r, _e(o, t[r])]));
  return { ...e, answerObject: { ...e.answerObject, sources: { ...e.answerObject.sources, result: n } }, papersArraySorted: e.papersArraySorted.map((r) => _e(r, t[r.id])) };
}, Xs = (e, t, s) => e.map((n) => C(n) === t ? hs(n, s) : n);
function Ne(e, t) {
  const s = `answerthis-removed-${crypto.randomUUID()}`, n = Be(e, new RegExp(`${V.source}|${rt.source}`, "g"), () => s, t);
  return Re(n, new RegExp(` *(?:${s} *)+`, "g"), (r) => r.includes(" ") ? " " : "", t);
}
function ke(e, t) {
  return e.filter((s) => {
    const n = s.id.trim();
    return n ? t.has(n) ? false : (t.add(n), true) : true;
  });
}
function Ke(e, t, s = void 0) {
  const n = /* @__PURE__ */ new Map();
  for (const f of [...e, ...t]) {
    const c = f.id.trim();
    c && n.set(c, [...n.get(c) ?? [], f]);
  }
  const r = /* @__PURE__ */ new Set(), o = ke(e, r).sort((f, c) => (s?.[f.id] ?? Number.MAX_VALUE) - (s?.[c.id] ?? Number.MAX_VALUE)), i = ke([...t].sort((f, c) => (c.relevance_score ?? 0) - (f.relevance_score ?? 0)), r).filter((f) => !o.some((c) => bt(c, f))), u = (f) => {
    const c = ot(n.get(f.id.trim()) ?? [], f);
    return { ...f, doi: c.doi, pmid: c.pmid, article_integrity: c.article_integrity };
  };
  return { cited: o.map(u), unused: i.map(u) };
}
function ps(e, t, s = void 0) {
  const { cited: n, unused: r } = Ke(e, t, s);
  return [...n, ...r.map((o) => ({ ...o, badges: [...o.badges || [], "Additional Source"] }))];
}
const G = "answerthis.turn-pause-control", K = "answerthis.turn-continue-control", Q = "answerthis.turn-continue-retry", Ys = (e) => e === "resuming" || e === "processing", ms = (e) => {
  if (!e || typeof e != "object") return false;
  const t = e;
  return typeof t.pause_id == "string" && t.pause_id.length > 0 && ["requested", "saving", "paused", "resuming", "resumed", "rejected", "superseded"].includes(t.state) && typeof t.checkpoint_ready == "boolean" && (t.startup_attempt_id === null || typeof t.startup_attempt_id == "string") && (t.error === null || typeof t.error == "string") && (t.continue_retryable === void 0 || typeof t.continue_retryable == "boolean") && (t.continue_retryable !== true || t.state === "paused" && t.checkpoint_ready && typeof t.startup_attempt_id == "string" && t.startup_attempt_id.length > 0 && typeof t.error == "string" && t.error.length > 0);
}, J = (e) => {
  try {
    return window.sessionStorage.getItem(e) || void 0;
  } catch {
    return;
  }
}, he = (e, t) => {
  try {
    window.sessionStorage.setItem(e, t);
  } catch {
  }
}, X = (e) => {
  try {
    window.sessionStorage.removeItem(e);
  } catch {
  }
}, pe = () => window.crypto.randomUUID(), Gs = (e, t) => {
  const s = `${G}:${e}:${t}`, n = J(s);
  if (n) return n;
  const r = pe();
  return he(s, r), r;
}, gs = (e, t, s) => {
  const n = `${G}:${e}:${t}`;
  (s === void 0 || J(n) === s) && X(n);
}, ys = (e) => {
  try {
    const t = `${G}:${e}:`;
    Array.from({ length: window.sessionStorage.length }, (n, r) => window.sessionStorage.key(r)).filter((n) => !!n && n.startsWith(t)).forEach((n) => window.sessionStorage.removeItem(n));
  } catch {
  }
}, Qs = (e) => {
  try {
    const t = `${G}:${e}:`;
    return Array.from({ length: window.sessionStorage.length }, (s, n) => window.sessionStorage.key(n)).some((s) => !!s && s.startsWith(t));
  } catch {
    return false;
  }
}, Js = (e, t) => {
  const s = `${K}:${e}:${t}`;
  return !!(L.get(s) ?? J(s));
}, Zs = (e, t) => {
  const s = `${K}:${e}:${t}`, n = L.get(s) ?? J(s);
  if (n) return n;
  const r = pe();
  return L.set(s, r), he(s, r), r;
}, L = /* @__PURE__ */ new Map(), U = /* @__PURE__ */ new Map(), _s = (e) => {
  const t = U.get(e);
  if (t) return t;
  try {
    const s = window.sessionStorage.getItem(e);
    if (!s) return;
    const n = JSON.parse(s);
    if (n && typeof n == "object" && typeof n.controlId == "string" && (n.predecessorStartupAttemptId === null || typeof n.predecessorStartupAttemptId == "string")) return n;
  } catch {
  }
}, en = (e, t, s) => {
  const n = `${K}:${e}:${t}`, r = `${Q}:${e}:${t}`, o = _s(r);
  if (o && o.predecessorStartupAttemptId === s) return o.controlId;
  const i = pe();
  L.set(n, i), U.set(r, { controlId: i, predecessorStartupAttemptId: s }), he(n, i);
  try {
    window.sessionStorage.setItem(r, JSON.stringify({ controlId: i, predecessorStartupAttemptId: s }));
  } catch {
  }
  return i;
}, tn = (e, t) => {
  const s = `${Q}:${e}:${t}`;
  U.delete(s), X(s);
}, sn = (e, t) => {
  const s = `${K}:${e}:${t}`, n = `${Q}:${e}:${t}`;
  L.delete(s), U.delete(n), X(s), X(n);
}, nn = (e) => {
  const t = `${K}:${e}:`, s = `${Q}:${e}:`;
  [...L.keys()].filter((n) => n.startsWith(t)).forEach((n) => L.delete(n)), [...U.keys()].filter((n) => n.startsWith(s)).forEach((n) => U.delete(n));
  try {
    Array.from({ length: window.sessionStorage.length }, (r, o) => window.sessionStorage.key(o)).filter((r) => !!r && (r.startsWith(t) || r.startsWith(s))).forEach((r) => window.sessionStorage.removeItem(r));
  } catch {
  }
};
async function rn(e, t, s) {
  let n;
  try {
    ({ data: n } = await Y.post(`${le}/api/agent/question/pause`, { query_hash: e, turn_id: t.turnId, claim_token: t.claimToken, control_id: s, client_instance_id: t.clientInstanceId }, { withCredentials: true, timeout: 15e3 }));
  } catch (r) {
    const o = r?.response, i = o?.data;
    if (o?.status !== 409 || i?.code !== "question_pause_changed" || i.query_hash !== e || i.control_id !== s || i.accepted !== false) throw r;
    return gs(e, t.turnId, s), { query_hash: e, control_id: s, accepted: false, reason: "question_pause_changed", phase: "unknown" };
  }
  if (n?.query_hash !== e || n.control_id !== s || typeof n.accepted != "boolean" || typeof n.reason != "string" || typeof n.phase != "string" || n.pause !== void 0 && (n.pause.pause_id !== s || !["requested", "saving", "paused", "resuming", "resumed", "rejected", "superseded"].includes(n.pause.state) || typeof n.pause.checkpoint_ready != "boolean" || n.pause.continue_retryable !== void 0 && typeof n.pause.continue_retryable != "boolean" || n.pause.continue_retryable === true && (n.pause.state !== "paused" || n.pause.checkpoint_ready !== true || typeof n.pause.startup_attempt_id != "string" || !n.pause.startup_attempt_id || typeof n.pause.error != "string" || !n.pause.error))) throw new Error("The server returned an invalid Pause response.");
  return n;
}
async function on(e, t, s, n) {
  const { data: r } = await Y.post(`${le}/api/agent/question/continue`, { query_hash: e, pause_id: t, control_id: s, permission_opt_out: true, ...n && { expected_user_id: n } }, { withCredentials: true, timeout: 15e3 });
  if (r?.query_hash !== e || r.pause_id !== t || typeof r.startup_attempt_id != "string" || !r.startup_attempt_id || !["resuming", "processing", "paused", "saved", "failed", "superseded"].includes(r.state) || r.pause !== void 0 && !ms(r.pause)) throw new Error("The server returned an invalid Continue response.");
  return r;
}
async function an(e) {
  return (await Y.post(`${xe}/answer_stop/${encodeURIComponent(e)}`, void 0, { withCredentials: true })).data.status;
}
async function ce(e, t = {}, s = "answer", n) {
  const r = await Y.post(s === "answer" ? `${xe}/answerQ` : `${le}/getMessages`, s === "answer" ? { query_hash: e, history_page: t, ...n ? { support_canvas_id: n } : {} } : { chatIndex: e, history_page: t }, { withCredentials: true });
  return s === "answer" && !n && r.status === 202 ? te(e, true, { throwOnError: true }) : r.data;
}
const ws = (e) => {
  const t = {};
  for (const s in e) if (e[s] && e[s].sections && e[s].sections.length) for (let n = 0; n < e[s].sections.length; n++) t[e[s].sections[n].id] = s;
  else t[s] = s;
  return t;
}, Ce = (e, t, s, n = "numberedLinks", r = {}, o, i) => {
  if (!t || typeof t != "object") return { convertedText: Ne(e, o), idNumbers: {} };
  const u = Ue(e, V), f = i?.length ? new Map(i.map((m) => [`${m.marker_offset}:${m.citation_id}`, m.joint === true ? ct : ut])) : void 0, c = f ? u?.matches.flatMap((m, g) => u.active[g] ? [m.index] : []) ?? [] : [], a = f ? /* @__PURE__ */ new Set() : void 0;
  let l = 0;
  const d = /* @__PURE__ */ new Map();
  u?.matches.forEach((m, g) => {
    if (u.active[g]) for (const w of se(m[1])) {
      const v = s[w];
      v && t[v] && !d.has(v) && d.set(v, t[v]);
    }
  });
  const h = qe(e, d), p = { ...h.hasBibliography || !Object.keys(r).length ? Object.fromEntries(h.sourceNumbers) : {}, ...r };
  let y = Math.max(0, ...Object.values(p), ...h.entries.map((m) => m.number));
  const E = (m, g, w, v, R) => {
    const A = t[s[m]];
    if (!A) return "";
    const $ = g.length > 1 ? ` ${Et}="${g.join(" ")}"` : "", N = (w ? ` ${ht}="true"` : "") + (v ? ` ${pt}="${mt(v)}"` : "") + $ + (R ? ` ${gt}="${R}"` : "");
    if (n === "numberedLinks" && A.doi !== "Internet_result") return `<a href="#${m}"${N}>[${p[s[m]]}]</a>`;
    const O = D(B(A.title));
    let T = "", I;
    if (A.date_of_publication === "" || A.date_of_publication === null || A.date_of_publication === void 0 || A.date_of_publication === "Internet_result" ? I = "n.d." : I = yt(A.date_of_publication) ?? "n.d.", A.doi === "Internet_result") return `<a href="#${m}"${N}>${O}</a>`;
    if (A.author) {
      const S = Qe(A.author);
      S.length === 0 || S[0] === "None" ? T = O : S.length === 1 ? T = D(B(S[0])) : S.length === 2 ? T = `${D(B(S[0]))} & ${D(B(S[1]))}` : T = `${D(B(S[0]))} et al.`;
    } else T = O;
    return w ? `<a href="#${m}"${N}>${I}</a>` : `<a href="#${m}"${N}>${T}, ${I}</a>`;
  }, _ = Be(e, V, (m) => {
    const g = [...m.matchAll(V)], w = /* @__PURE__ */ new Map(), v = g.map(([, $, N]) => {
      const O = c[l++], T = se($), I = dt(N), S = ft(N);
      return T.length === 0 ? null : T.flatMap((q) => {
        const M = s[q];
        if (!M) return [];
        p[M] === void 0 && (y += 1, p[M] = y);
        const Z = `${M}\0${S ?? ""}`, b = f?.get(`${O}:${q}`);
        b && t[M] && a?.add(`${O}:${q}`);
        const k = w.get(Z);
        if (k) return k.passages.includes(q) || k.passages.push(q), k.supportNotice ??= b, [];
        const H = { id: q, passages: [q], yearOnly: I, locator: S, supportNotice: b };
        return w.set(Z, H), [H];
      });
    });
    let R = "", A = 0;
    return g.forEach(($, N) => {
      const O = v[N], T = O === null ? $[0] : O.map((I) => E(I.id, I.passages, I.yearOnly, I.locator, I.supportNotice)).filter(Boolean).join(", ");
      T && (R += (R ? m.slice(A, $.index) : "") + T), A = ($.index ?? 0) + $[0].length;
    }), R || m;
  }, o, /^[ \t]*,?[ \t]*$/, u);
  return { convertedText: Ne(_, o), idNumbers: p, ...a && { matchedSupportNotices: a.size } };
}, He = (e) => !!e.summary?.toLowerCase().includes("not possible given"), bs = (e, t, s = []) => {
  const n = { ...t };
  let r = Math.max(0, ...Object.values(n));
  for (const o of [...s, ...Object.keys(e)]) {
    const i = e[o];
    n[o] === void 0 && i?.sections?.length && !He(i) && (r += 1, n[o] = r);
  }
  return n;
}, Es = (e, t) => Object.values(e).filter((s) => {
  const n = !!s?.summary && !He(s);
  let r = false;
  return s && s.sections && (r = s.sections.length > 0), n && r || t[s.id] !== void 0;
}).sort((s, n) => {
  const r = t[s.id] || Number.MAX_VALUE, o = t[n.id] || Number.MAX_VALUE;
  return r - o;
}), As = (e, t = []) => {
  const s = new Map(e.map((r) => [r.id, r])), n = [];
  return t.forEach((r) => {
    r.id && !s.has(r.id) && (s.set(r.id, r), n.push(r.id));
  }), { papers: [...s.values()], uncitedUploadIds: n };
}, cn = (e) => Ve(e).length, Ve = (e) => {
  const t = new Set(e.uncitedUploadIds ?? []), s = new Set(e.pauseSourceIds ?? []);
  return e.papersArraySorted.filter((n) => !t.has(n.id) && !s.has(n.id));
}, ze = (e) => [...Ve(e), ...e.papersArraySorted.filter((t) => (e.pauseSourceIds ?? []).includes(t.id) && !(e.uncitedUploadIds ?? []).includes(t.id))], un = (e, t) => ps(ze(e), t, e.idNumbers), ln = (e, t) => {
  const s = Ke(ze(e), t, e.idNumbers);
  for (const n of [...s.cited, ...s.unused]) n.badges?.includes("Additional Source") && (n.badges = n.badges.filter((r) => r !== "Additional Source"));
  return s;
}, ue = (e) => console.error("Sandbox turn start failed:", e), $s = async (e) => {
  const t = (Array.isArray(e) ? e : []).find((s) => {
    const n = s?.pause?.startup_attempt_id, r = ["resuming", "resumed"].includes(s?.pause?.state ?? "") && ["resuming", "processing"].includes(s?.status ?? "") && typeof n == "string" && n.length > 0, o = s?.status === "processing" && !["requested", "saving", "paused", "resuming", "resumed", "superseded"].includes(s.pause?.state ?? ""), i = s?.query_hash ? _t(s.query_hash) : void 0;
    return (o || r && i?.startupAttemptId !== n) && ne(s?.filters) && !!s?.query_hash && (!i || r && i.startupAttemptId !== n);
  });
  if (t?.query_hash) {
    const s = t.pause;
    s && ["resuming", "resumed"].includes(s.state) && ["resuming", "processing"].includes(t.status ?? "") && typeof s.startup_attempt_id == "string" && s.startup_attempt_id.length > 0 ? await wt(t.query_hash, t.query ?? "", t.query_hash, t.filters, s.startup_attempt_id).catch(ue) : await Me(t.query_hash, t.query ?? "", t.query_hash, t.filters, [], false, t.startup_attempt_id).catch(ue);
  }
}, dn = async (e, t, s) => {
  const n = s ? await ce(e, s) : null;
  let r = n ? Array.isArray(n) ? n : n.answers : await te(e);
  const o = r[r.length - 1];
  if (n && !Array.isArray(n) && o?.status === "processing" && o.query_hash && (o.query_hash === e || n.turn_index[n.turn_index.length - 1]?.active) && !ne(o.filters)) {
    const c = await te(o.query_hash), a = new Map(r.map((l) => [l.query_hash, l]));
    c.forEach((l) => a.set(l.query_hash, l)), r = [...a.values()];
    for (const l of c) l.query_hash && !n.turn_index.some((d) => d.query_hash === l.query_hash) && n.turn_index.push({ query_hash: l.query_hash, query: l.query, saved: l.status !== "processing" });
  }
  const i = r.find((c) => c.query_hash === e), u = ["pausing", "paused", "resuming"].includes(i?.status ?? "") || ["requested", "saving", "paused", "resuming", "superseded"].includes(i?.pause?.state ?? "");
  r.forEach((c) => {
    c.query_hash && (c.pause || c.status === "completed" || c.failure_receipt === true || c.aborted === true || typeof c.answer == "string" && c.answer.length > 0 && !["processing", "pausing", "resuming"].includes(c.status ?? "")) && ys(c.query_hash);
  }), (!n || i !== void 0) && ne(t?.filters) && t?.queryText?.trim() && !u && await Me(e, t.queryText, t.threadId ?? e, t.filters, t.failedUploads, false, t.startupAttemptId).catch(ue), await $s(r);
  const f = await me(r);
  return n && !Array.isArray(n) ? Xe(f, n.turn_index, e) : f;
};
function Xe(e, t, s) {
  const n = new Map(e.answers.map((r) => [C(r), r]));
  return { ...e, history: t, historyCollection: s, answers: t.map((r) => n.get(r.query_hash) ?? { historyUnloaded: true, combinedAnswer: "", formattedAnswer: "", papersArraySorted: [], idNumbers: {}, queryHash: r.query_hash, answerObject: { query_hash: r.query_hash, query: Fe(r.query), answer: "", sources: { result: {} }, unused_sources: { result: {} }, getPapers: false } }) };
}
async function vs(e, t, s = "answer", n) {
  const r = n ? await ce(e, t, s, n) : await ce(e, t, s), o = await me(Array.isArray(r) ? r : r.answers);
  return Array.isArray(r) ? o : Xe(o, r.turn_index, e);
}
function fn(e, t, s = false) {
  if (!e || !e.history && !t.history || e.historyCollection && t.historyCollection && e.historyCollection !== t.historyCollection) return t;
  const n = s ? e : t, r = new Set(n.history?.filter((u) => u.scheduled_run).map((u) => u.query_hash)), o = (u) => u.answerObject.filters?.scheduledPublicationPending === true && u.answerObject.filters.scheduledPublicationOutcome !== "published" && r.has(C(u) ?? ""), i = new Map(e.answers.filter((u) => !o(u)).map((u) => [C(u), u]));
  for (const u of t.answers) {
    const f = C(u), c = i.get(f);
    !u.historyUnloaded && !o(u) && (!s || !c || c.historyUnloaded) && i.set(f, u);
  }
  return { ...ge(n.answers.map((u) => i.get(C(u)) ?? u)), history: n.history, historyCollection: n.historyCollection };
}
function hn(e, t) {
  const s = [...e?.answers ?? []];
  for (const n of t) {
    const r = C(n);
    if (!r) throw new Error("Saved answer is missing its query hash");
    const o = s.findIndex((i) => C(i) === r);
    o < 0 ? s.push(n) : s[o] = n;
  }
  return { ...ge(s), history: e?.history, historyCollection: e?.historyCollection };
}
const pn = async (e, t) => {
  if (t) return vs(e, t, "chat");
  const s = await it(e);
  return await me(s);
};
async function me(e) {
  const t = Array.isArray(e) ? e : [e], s = [];
  for (const [n, r] of t.entries()) n > 0 && await new Promise((o) => setTimeout(o, 0)), s.push(await Is(r));
  return ge(s);
}
function ge(e) {
  const t = e.flatMap((o) => o.papersArraySorted), s = e.flatMap((o) => Object.values(o.answerObject.unused_sources?.result || {})), n = [...new Map([...t, ...s].map((o) => [o.id, o])).values()], r = e.reduce((o, i) => ({ ...o, ...i.idNumbers }), {});
  return { answers: e, allSources: n, allIdNumbers: r };
}
function Ss(e, t = {}) {
  return e.map((n, r) => {
    const o = t[n.id] ?? r + 1, i = lt(n).replace(/</g, "&lt;");
    return `[${o}] ${i}`;
  }).join("<br/>");
}
function Ts(e) {
  return typeof e.query != "string" ? e : { ...e, query: Fe(e.query) };
}
async function Is(e) {
  let t = Ts(e);
  const s = t.status === "completed" || t.failure_receipt === true || t.aborted === true, n = !s && !["paused", "superseded"].includes(t.pause?.state ?? "") && (["processing", "pausing", "resuming"].includes(t.status ?? "") || ["requested", "saving", "resuming"].includes(t.pause?.state ?? "") || t.pause?.state === "resumed" && ["processing", "pausing", "resuming"].includes(t.status ?? "")), r = t.pause?.state !== "superseded" && (["processing", "pausing", "resuming"].includes(t.status ?? "") || ["requested", "saving", "resuming"].includes(t.pause?.state ?? "")), o = t.query_hash, i = s ? {} : t.pause_sources ?? {};
  let u = [], f = [];
  if (Object.keys(i).length > 0) {
    const b = new Set(se(t.answer ?? "")), k = (x, P) => b.has(x) || b.has(P.id) || (P.sections ?? []).some((Ye) => b.has(Ye.id)), H = Object.fromEntries(Object.entries(i).filter(([x, P]) => k(x, P))), ye = Object.fromEntries(Object.entries(i).filter(([x, P]) => !k(x, P)));
    u = Object.values(ye), f = u.map((x) => x.id), t = { ...t, sources: { ...t.sources, result: { ...t.sources?.result, ...H } }, unused_sources: { ...t.unused_sources, result: { ...t.unused_sources?.result, ...ye } } };
  }
  if (r && !t.pause && !t.answer) return { combinedAnswer: "", formattedAnswer: "", canonicalFormattedAnswer: "", answerObject: t, papersArraySorted: [], idNumbers: {}, isProcessing: true, queryHash: o };
  const c = t.sources?.result || {}, a = ws(c), l = t.answer ?? "", d = t.humanizer_review ? { authored: l, notices: 0 } : at(l), h = d.authored;
  d.notices && (t = { ...t, answer: h });
  const p = Ce(h, c, a), y = t.chat_answer_repeats_answer ? null : t.chat_answer, E = `${t.citation_review}

`, _ = y != null && t.citation_review && y.startsWith(E) ? y.slice(E.length) : y ?? h, m = _ === h && Array.isArray(t.citation_support_notices) ? t.citation_support_notices : void 0, g = _ === h && !m?.length ? p : Ce(_, c, a, "numberedLinks", p.idNumbers, void 0, m), w = we(g.convertedText, t.reader_note_frame), v = w.authored, R = bs(c, g.idNumbers, t.sources?.citation_order), A = qe(h, new Map(Object.keys(R).map((b) => [b, c[b]]))), $ = A.hasBibliography ? Object.fromEntries(A.sourceNumbers) : { ...R };
  for (const [b, k] of Object.entries(c)) $[b] !== void 0 && $[k.id] === void 0 && ($[k.id] = $[b]);
  const N = A.hasBibliography ? $ : void 0, O = Es(c, $), { papers: T, uncitedUploadIds: I } = As(O, t.uploaded_files), S = new Map(T.map((b) => [b.id, b]));
  u.forEach((b) => {
    b.id && !S.has(b.id) && S.set(b.id, b);
  });
  const q = [...S.values()], M = Ss(O, $);
  return { combinedAnswer: `${v} ${M}`, formattedAnswer: v, canonicalFormattedAnswer: we(p.convertedText, t.reader_note_frame).authored, ...w.notes && { readerNotes: w.notes }, ...d.notices && { legacyCitationSupport: { answer: l, missing: (g.matchedSupportNotices ?? 0) < d.notices } }, answerObject: t, papersArraySorted: q, uncitedUploadIds: I, pauseSourceIds: f, idNumbers: $, authoredCitationNumbers: N, isProcessing: n };
}
export { ps as A, zs as B, dn as C, hn as D, ds as E, tn as F, Ks as G, Xs as H, ln as I, un as J, Js as K, en as L, Zs as M, sn as N, Ys as O, Vs as P, on as Q, ce as R, ys as a, nn as b, gs as c, pn as d, Us as e, vs as f, Ve as g, Qs as h, Be as i, Ce as j, ws as k, Bs as l, fn as m, Fs as n, Fe as o, Gs as p, Ne as q, rn as r, an as s, C as t, Ue as u, Ws as v, Ds as w, me as x, cn as y, Hs as z };
