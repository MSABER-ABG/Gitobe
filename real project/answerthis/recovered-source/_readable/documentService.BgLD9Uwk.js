import { fQ as Tn, e3 as He, f9 as De, fR as We, fS as Tt, fT as _t, fU as _n, fV as Sn, e5 as vn, f3 as Nn, f2 as kn, f1 as xn, fW as Cn, dO as Rn, fX as ne, dT as On, fY as ye, A as we, fZ as te, f_ as St, f$ as $n, g0 as ie, g1 as nt, g2 as Mn, g3 as le, g4 as Ln, g5 as In, g6 as Hn, dW as Wn } from "./index.B4KJdnIm.js";
import { g as Bn } from "./SearchableProjectList.JuYwrw7e.js";
import { s as Q, a as P } from "./onboardingSession.BvFeQ556.js";
import { r as R } from "./utils.B3KshGJL.js";
import { g as jn, d as qn } from "./panelHighlights.DJRZwz_B.js";
import { b as Dn, D as Un, i as re, c as ve, a as Pn, n as Ue, d as Be } from "./editorHtml.CLLzYUMV.js";
import { o as Fn, b as zn } from "./documentAccess.BdmTk9vX.js";
import { g as Xn, h as Gn, l as Kn, p as Jn, i as vt, j as Nt, k as Yn, d as kt, m as Zn, b as rt, R as J, t as xt, n as Qn, o as Vn } from "./authoredBibliography.DvGhVVQ-.js";
import { s as er, a as tr, d as nr, b as Ce, n as Ct, c as rr, p as je, S as or, e as Rt, i as Te, f as sr, g as ar, h as qe, j as ir, C as cr, r as lr, k as Ot, m as ur, o as ot, q as st, t as dr, u as fr, v as pr, w as hr, x as mr } from "./documentExtensions.CkYHcqSz.js";
import { f as gr } from "./index.CtSKYQ5H.js";
import "./index.Ctls2Ctb.js";
import { C as $t } from "./groupStudyCitations.3Yf-BshB.js";
import { i as at, l as it, j as wr, k as yr } from "./AnswerFetcher.GHlkUSkt.js";
import { a as br, _ as Er } from "./marked.esm.GpjnAP1l.js";
function oe(e) {
  const t = e.permission_level ?? (e.is_owner === false ? "view" : "admin"), n = e.is_owner === true || ["admin", "owner"].includes(t), r = n || t === "contribute", o = r || t === "comment";
  return { level: n ? "admin" : r ? "contribute" : o ? "comment" : "view", canEdit: r, canComment: o, canShare: n, isOwner: e.is_owner === true || e.is_owner !== false && ["admin", "owner"].includes(t) };
}
function ms(e, t) {
  const n = e.library_project_id ?? t;
  return n ? String(n) : null;
}
const gs = ({ activeProject: e, projects: t }) => e?.id ?? t[0]?.id;
function ws(e, t) {
  return e && !!t && oe(t).isOwner && !t.is_public;
}
const Mt = /* @__PURE__ */ new WeakMap(), Ar = (e) => Mt.get(e) === true;
function ys(e, t) {
  Mt.set(e, t);
}
function Tr(e) {
  const t = [], n = e.ownerDocument;
  e.querySelectorAll("[data-bibliography]").forEach((a) => {
    const s = n.createRange();
    s.selectNode(a), t.push(s);
  });
  const r = Xn(e);
  for (const [a, { element: s, textOffset: i }] of r.entries()) {
    const l = n.createRange();
    if (l.setStartBefore(s), i) {
      const p = n.createTreeWalker(s, 4);
      let m = i;
      for (let A = p.nextNode(); A; A = p.nextNode()) {
        if (m <= (A.textContent?.length ?? 0)) {
          l.setStart(A, m);
          break;
        }
        m -= A.textContent?.length ?? 0;
      }
    }
    l.setEnd(e, e.childNodes.length);
    const d = [...e.querySelectorAll("h1,h2,h3,h4,h5,h6,[data-footnotes]")].find((p) => !p.closest("pre,code,table,[data-bibliography]") && !!(s.compareDocumentPosition(p) & 4) && !s.contains(p)), f = r[a + 1]?.element, u = f && (!d || f.compareDocumentPosition(d) & 4) ? f : d;
    u && l.setEndBefore(u), l.collapsed || t.push(l);
  }
  t.sort((a, s) => a.compareBoundaryPoints(Range.START_TO_START, s));
  const o = [];
  for (const a of t) {
    const s = o[o.length - 1];
    s && s.compareBoundaryPoints(Range.START_TO_END, a) >= 0 ? s.compareBoundaryPoints(Range.END_TO_END, a) < 0 && s.setEnd(a.endContainer, a.endOffset) : o.push(a);
  }
  return o;
}
function _r(e) {
  for (const t of Tr(e).reverse()) t.deleteContents();
  e.querySelectorAll("[data-bibliography]").forEach((t) => t.remove());
}
function Sr(e) {
  const t = er(e.style.fontFamily), n = tr(e.style.fontSize), r = [];
  return t && r.push(`font-family: ${t}`), n && r.push(`font-size: ${n}`), r.join("; ");
}
function vr(e, t) {
  let n = `ANSWERTHIS_FONT_STYLE_${e}_TOKEN`;
  for (; t.includes(n); ) n += "_";
  return n;
}
function Nr(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Lt(e) {
  Array.from(e.childNodes).forEach((t) => {
    t.nodeType === Node.TEXT_NODE ? t.textContent = Nr(t.textContent || "") : t.nodeType === Node.ELEMENT_NODE && Lt(t);
  });
}
function ct(e, t) {
  const n = e.cloneNode(true);
  return Lt(n), t(n);
}
const It = ["sup", "sub", "u", "mark"];
function kr(e, t) {
  const n = e.tagName.toLowerCase();
  if (It.includes(n)) return `<${n}>${ct(e, t)}</${n}>`;
  const r = Sr(e);
  return r ? `<span style="${r}">${ct(e, t)}</span>` : null;
}
function xr(e, t, n, r, o) {
  const a = kr(e, r);
  if (!a) return;
  const s = vr(t, n);
  o.set(s, a), e.replaceWith(e.ownerDocument.createTextNode(s));
}
function Cr(e) {
  return Array.from(e.querySelectorAll(["span", ...It].join(", "))).reverse();
}
function Ht(e, t) {
  const n = /* @__PURE__ */ new Map(), r = e.body.innerHTML;
  return Cr(e).forEach((o, a) => xr(o, a, r, t, n)), n;
}
function Wt(e, t) {
  return Array.from(t).reverse().forEach(([n, r]) => {
    e = e.replace(n, r);
  }), e;
}
async function Rr(e) {
  if (e.querySelector("[data-bibliography]")) return null;
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  e.querySelectorAll("span.citation").forEach((d) => {
    if (d.closest("code, pre")) return;
    const f = d.getAttribute("data-citation-style") || "apa";
    for (const u of Tn(Ce(d), nr(d))) !u.id || t.has(u.id) || (t.set(u.id, u), n.set(u.id, f));
  });
  const r = Gn(e, t), o = new Set([...r.matchedSources].map((d) => r.sourceNumbers.get(d))), a = [...t].filter(([d]) => !o.has(r.sourceNumbers.get(d)));
  if (!a.length) return null;
  const s = e.ownerDocument, i = s.createElement("div");
  if (!r.hasBibliography) {
    const d = s.createElement("p");
    d.textContent = "References:", i.append(d);
  }
  const l = /* @__PURE__ */ new Set();
  for (const [d, f] of a) {
    const u = r.sourceNumbers.get(d);
    if (l.has(u)) continue;
    l.add(u);
    const p = s.createElement("p");
    p.textContent = await gr(f, n.get(d), u), i.append(p);
  }
  return { block: i, end: r.end ?? null };
}
function Or(e) {
  const t = e.cloneNode(true), n = Array.from(t.rows);
  let r = 0;
  return n.forEach((o, a) => {
    Array.from(o.cells).forEach((s) => {
      let i = lt(s.getAttribute("rowspan"), n.length - a), l = lt(s.getAttribute("colspan"), 1e3);
      const d = i * l;
      (d > 1e4 || r + d > 1e4) && (i = 1, l = 1), r += i * l, s.rowSpan = i, s.colSpan = l;
    });
  }), t;
}
function lt(e, t) {
  if (!e || !/^\d+$/.test(e)) return 1;
  const n = Number(e);
  return Number.isSafeInteger(n) && n >= 1 && n <= t ? n : 1;
}
function Bt(e) {
  const t = Array.from(e.querySelectorAll("table")).filter(Ct);
  if (t.length === 0) return (a) => a;
  const n = e.body.innerHTML + "\0" + e.body.textContent, r = /* @__PURE__ */ new Map(), o = jn(rr);
  for (const a of t) {
    if (!e.body.contains(a)) continue;
    const s = e.createElement("div");
    s.append(Or(a));
    const i = Dn.fromSchema(o).parse(s), l = e.createElement("div");
    l.append(Un.fromSchema(o).serializeFragment(i.content, { document: e })), l.querySelectorAll("colgroup").forEach((f) => f.remove()), l.querySelectorAll("table").forEach((f) => f.removeAttribute("style")), l.querySelectorAll("table, tr, th, td, p").forEach((f) => f.removeAttribute("class"));
    let d;
    do
      d = `ANSWERTHISTABLE${crypto.randomUUID().replace(/-/g, "")}TOKEN`;
    while (n.includes(d));
    r.set(d, l.innerHTML), a.replaceWith(e.createTextNode(`

${d}

`));
  }
  return (a) => {
    for (const [s, i] of r) a = a.split(s).join(i);
    return a;
  };
}
const ut = (e, t) => e[t] ?? Object.values(e).find((n) => n.sections?.some((r) => r.id === t));
function $r(e, t) {
  const n = new DOMParser().parseFromString(e, "text/html");
  for (const r of n.querySelectorAll('span[data-type="citation"][data-chunk-id]:not([data-as-printed]):not([data-citation])')) {
    if (r.closest("code, pre")) continue;
    const o = ut(t, r.getAttribute("data-chunk-id"));
    !o || He(o) || (r.classList.add("citation"), r.setAttribute("data-citation", encodeURIComponent(JSON.stringify(o))), r.setAttribute("data-source-id", o.id), r.hasAttribute("data-rendered-label") && r.setAttribute("data-rendered-html", encodeURIComponent(r.innerHTML)));
  }
  for (const r of n.querySelectorAll('span[data-as-printed="true"]')) {
    if (r.closest("code, pre")) continue;
    r.classList.add("citation");
    const o = r.getAttribute("data-chunk-id"), a = o ? ut(t, o) : void 0;
    if (r.removeAttribute("data-citation"), r.removeAttribute("data-printed-members"), r.removeAttribute("data-source-id"), !a || a.binding_state === "unmanaged" || He(a) && !De(a)) continue;
    r.setAttribute("data-citation", encodeURIComponent(JSON.stringify(a))), r.setAttribute("data-source-id", a.id), typeof a.printed_label == "string" && r.setAttribute("data-printed-label", a.printed_label), typeof a.printed_html == "string" && r.setAttribute("data-printed-html", encodeURIComponent(a.printed_html));
    for (const p of ["label", "html", "style"]) r.removeAttribute(`data-rendered-${p}`);
    const s = r.getAttribute("data-citation-occurrence"), i = s && a.citation_presentations?.[s], l = i ? i.text : a.rendered_label, d = i ? i.style : a.rendered_style, f = i ? i.html : a.rendered_html;
    typeof l == "string" && (r.setAttribute("data-rendered-label", l), typeof d == "string" && r.setAttribute("data-rendered-style", d), typeof f == "string" && r.setAttribute("data-rendered-html", encodeURIComponent(f)), r.innerHTML = We(l, f));
    const u = Tt(a, Object.values(t));
    u.length && r.setAttribute("data-printed-members", encodeURIComponent(JSON.stringify(u)));
  }
  return n.body.innerHTML;
}
const Mr = new RegExp(`^#${Cn}$`);
function Lr(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n in e) for (const r of e[n]?.sections ?? []) t.has(r.id) || t.set(r.id, e[n]);
  return t;
}
async function Ir(e, t) {
  const n = re(e.formattedAnswer), r = e.answerObject?.sources?.result || {}, o = Array.from(n.querySelectorAll('a[href^="#"]')).filter((s) => Mr.test(s.getAttribute("href") || "")), a = Lr(r);
  return o.forEach((s) => {
    const i = s.getAttribute("href");
    if (!i) return;
    const l = i.slice(1);
    if (l) {
      const d = a.get(l);
      if (d) {
        if (d.sections.find((u) => u.id === l)) {
          const u = s.textContent || "[1]", p = qe(n, { sourceInfo: d, citationNumber: parseInt(u.replace(/[[\]]/g, "")) || 1, citationStyle: t || "apa", chunkId: l, citationGroup: s.getAttribute($t), citationMode: s.getAttribute(xn) === "true" ? "year_only" : null, citationLocator: s.getAttribute(kn) }, u);
          s.replaceWith(p);
        }
      } else console.error(`Citation ${l} has no matching source section; preserving its original link`);
    }
  }), Ue($r(n.body.innerHTML, r));
}
function Ne(e, t = "") {
  const n = [], r = e.tagName.toLowerCase() === "ol";
  let o = Number(e.getAttribute("start") || 1);
  for (const a of Array.from(e.children)) {
    if (a.tagName.toLowerCase() !== "li") continue;
    a.hasAttribute("value") && (o = Number(a.getAttribute("value")));
    const s = r ? `${o}. ` : "- ";
    let i = "";
    for (const d of Array.from(a.childNodes)) if (d.nodeType === Node.TEXT_NODE) i += Nn(d.textContent || "");
    else if (d.nodeType === Node.ELEMENT_NODE) {
      const f = d, u = f.tagName.toLowerCase();
      u !== "ul" && u !== "ol" && (i += f.outerHTML || "");
    }
    i = i.trim(), i && n.push(`${t}${s}${i}`), a.querySelectorAll(":scope > ul, :scope > ol").forEach((d) => {
      n.push(Ne(d, t + " ".repeat(s.length)));
    }), o++;
  }
  return n.join(`
`);
}
function Hr(e) {
  return !e.id && !e.chunk_ids?.length;
}
async function dt(e) {
  const t = Ce(e);
  if (!t) return null;
  const n = sr(t);
  return n || (Hr(t) ? ar(t.abstract || t.title || "") : null);
}
function ke(e, t) {
  let n = `ANSWERTHIS${t}`;
  for (; e.includes(n); ) n += "X";
  const r = new RegExp(`${n}(\\d+)TOKEN`, "g"), o = [];
  return { token(a) {
    return o.push(a), `${n}${o.length - 1}TOKEN`;
  }, restore: (a) => o.length ? a.replace(r, (s, i) => o[Number(i)]) : a };
}
function jt(e, t, n) {
  const r = e.querySelectorAll("div[data-math-block], span[data-math-inline]"), o = n + Array.from(r, (f) => decodeURIComponent(f.getAttribute("data-latex") || "")).join("");
  let a = "ANSWERTHISMATHTOKEN";
  for (; o.includes(a); ) a += "X";
  const s = /* @__PURE__ */ new Map(), i = (f, u, p) => {
    const m = `${a}${s.size}END`, A = (E) => f.closest("th, td") ? E.replace(/\|/g, "\\|") : E;
    s.set(m, { latex: A(u), beforeDigit: p === void 0 ? void 0 : A(p) }), f.replaceWith(e.createTextNode(m));
  };
  return e.querySelectorAll("div[data-math-block]").forEach((f) => {
    const u = decodeURIComponent(f.getAttribute("data-latex") || ""), p = qr(u), m = p.includes(`
`) ? `
${p}
` : p;
    i(f, `
$$${m}$$
`);
  }), e.querySelectorAll("span[data-math-inline]").forEach((f) => {
    const u = decodeURIComponent(f.getAttribute("data-latex") || "").trim(), p = f.getAttribute("data-display") === "true", m = t && /^\d/.test(u) ? `\\(${u}\\)` : `$${u}$`;
    i(f, p ? `$$${u}$$` : m, p ? void 0 : `\\(${u}\\)`);
  }), (f) => {
    for (const [u, { latex: p, beforeDigit: m }] of s) f = f.replace(new RegExp(u, "g"), (A, E) => m && /^\d/.test(f.slice(E + u.length)) ? m : p);
    return f.trim();
  };
}
const Wr = /[[\]\\*_`<>&~]/g;
function Br(e, t) {
  const n = (e.getAttribute("alt") || "").replace(Wr, (o) => `&#${o.charCodeAt(0)};`), r = t.replace(/[\s()<>]/g, (o) => `%${o.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`);
  return `![${n}](${r})`;
}
function qt(e) {
  const t = ke(e.body.innerHTML, "IMAGE");
  return e.querySelectorAll("img").forEach((n) => {
    if (n.closest("code, pre, [data-math-inline], [data-math-block]")) return;
    const r = n.getAttribute("src") || "", o = vn(r);
    let a = null;
    if (o) a = `[SANDBOX_OUTPUT:${o.executionId}:${o.filename}]`;
    else if (r && !r.startsWith("data:")) {
      const s = n.closest("table");
      if (s && Ct(s)) return;
      a = t.token(Br(n, r));
    } else if (r.startsWith("data:image/")) {
      const s = n.getAttribute("alt") || "Imported document image";
      a = `[BASE64_IMAGE:${r}][BASE64_IMAGE_ALT:${Kr(s)}]`;
      const i = n.getAttribute("data-answerthis-source-page-ocr");
      if (i) {
        if (!/^[A-Za-z0-9_-]+$/.test(i)) throw new Error("Malformed inline image OCR metadata");
        a += `[BASE64_IMAGE_OCR:${i}]`;
      }
    }
    if (a) {
      const s = n.parentElement === e.body ? `

${a}

` : a;
      n.replaceWith(e.createTextNode(s));
    }
  }), t.restore;
}
function Dt(e, t) {
  let n = "ANSWERTHISLITERALDOLLAR";
  const r = t + e.body.innerHTML + (e.body.textContent || "");
  for (; r.includes(n); ) n += "X";
  const o = e.createTreeWalker(e.body, NodeFilter.SHOW_TEXT);
  for (let a = o.nextNode(); a; a = o.nextNode()) a.parentElement?.closest("code, pre, [data-math-inline], [data-math-block]") || (a.textContent = (a.textContent || "").replace(/\$/g, n));
  return (a) => a.split(n).join("&#36;");
}
function Ut(e) {
  let t = "ANSWERTHISLITERALCITATIONOPEN";
  for (; e.body.innerHTML.includes(t); ) t += "X";
  const n = e.createTreeWalker(e.body, NodeFilter.SHOW_TEXT), r = [], o = [];
  let a = 0;
  for (let i = n.nextNode(); i; i = n.nextNode()) {
    if (i.parentElement?.closest("span.citation, code, pre, [data-math-inline], [data-math-block]")) {
      o.push("\0"), a++;
      continue;
    }
    const l = i.textContent || "";
    r.push({ node: i, start: a }), o.push(l), a += l.length;
  }
  const s = new Set(Array.from(o.join("").matchAll(new RegExp(Sn.source, "g")), (i) => i.index));
  for (const { node: i, start: l } of r) i.textContent = (i.textContent || "").replace(/\[/g, (d, f) => s.has(l + f) ? t : d);
  return (i) => i.split(t).join("&#91;");
}
function Pt(e) {
  const t = ke(e.body.innerHTML, "CODE");
  return e.querySelectorAll("pre, code").forEach((n) => {
    if (!e.body.contains(n)) return;
    const r = n.textContent || "", o = Math.max(0, ...(r.match(/`+/g) || []).map((d) => d.length)), a = n.tagName.toLowerCase() === "pre", s = "`".repeat(Math.max(a ? 3 : 1, o + 1)), i = /^[` ]|[` ]$/.test(r) && /[^ ]/.test(r) ? ` ${r} ` : r;
    let l = a ? `

${s}
${r}${r.endsWith(`
`) ? "" : `
`}${s}

` : `${s}${i}${s}`;
    n.closest("th, td") && (l = l.replace(/\|/g, "\\|")), n.replaceWith(e.createTextNode(t.token(l)));
  }), t.restore;
}
function Ft(e, t) {
  const n = t + e.body.innerHTML + (e.body.textContent || "");
  let r = "ANSWERTHISPROSEINDENT";
  for (; n.includes(r); ) r += "X";
  const o = /* @__PURE__ */ new Map();
  for (const a of e.querySelectorAll("p")) {
    let s = function(l) {
      if (l.nodeType === Node.TEXT_NODE) {
        const f = (l.textContent || "").split(/(\r\n|\r|\n)/);
        l.textContent = f.map((u, p) => {
          if (p % 2) return i = true, u;
          const m = i ? u.match(/^[ \t\u00a0]+/)?.[0] : void 0;
          if (u.slice(m?.length || 0) && (i = false), !m) return u;
          const A = `${r}${o.size}TOKEN`;
          return o.set(A, Array.from(m, (E) => `&#${E.charCodeAt(0)};`).join("")), A + u.slice(m.length);
        }).join("");
        return;
      }
      if (l.nodeType !== Node.ELEMENT_NODE) return;
      const d = l;
      d.matches("br") ? i = true : d.matches("code, pre, img, [data-math-inline], [data-math-block]") ? i = false : d.childNodes.forEach(s);
    };
    if (a.closest("code, pre")) continue;
    let i = true;
    a.childNodes.forEach(s);
  }
  return (a) => {
    for (const [s, i] of o) a = a.split(s).join(i);
    return a;
  };
}
function jr(e) {
  let t = "ANSWERTHISCOPYLITERALHTML";
  for (; e.body.innerHTML.includes(t); ) t += "X";
  const n = e.createTreeWalker(e.body, NodeFilter.SHOW_TEXT);
  for (let r = n.nextNode(); r; r = n.nextNode()) r.parentElement?.closest("code, pre, [data-math-inline], [data-math-block]") || (r.textContent = (r.textContent || "").replace(/<(?=\/?[A-Za-z]|[!?])|&(?:#[0-9]+|#[xX][0-9a-fA-F]+|[A-Za-z][A-Za-z0-9]*);/g, (o) => o === "<" ? `${t}LT` : Be(o) === o ? o : `${t}AMP${o.slice(1)}`));
  return (r) => r.split(`${t}LT`).join("&lt;").split(`${t}AMP`).join("&amp;");
}
function qr(e) {
  const t = /* @__PURE__ */ new Set();
  let n = 0, r = false, o = 0;
  for (let a = 0; a < e.length; a++) {
    const s = e[a], i = o % 2 === 1;
    s === `
` ? r = false : !r && s === "%" && !i ? r = true : !r && !i && (s === "{" ? n++ : s === "}" && n > 0 ? n-- : s === "$" && n === 0 && t.add(a)), o = s === "\\" ? o + 1 : 0;
  }
  return t.size === 0 || t.size % 2 !== 0 ? e : e.split("").filter((a, s) => !t.has(s)).join("");
}
function Dr(e, t) {
  return e === "strong" || e === "b" ? `**${t}**` : e === "em" || e === "i" ? `*${t}*` : e === "code" ? `\`${t}\`` : e === "s" ? `~~${t}~~` : t;
}
function zt(e, t) {
  const n = e.getAttribute("href");
  return n ? `[${t}](${n})` : t;
}
function Ur(e) {
  const t = e.tagName.toLowerCase();
  if (t === "br") return "<br>";
  const n = de(e);
  return t === "a" ? zt(e, n) : Dr(t, n);
}
function Pr(e) {
  return e.nodeType === Node.TEXT_NODE ? e.textContent || "" : e.nodeType !== Node.ELEMENT_NODE ? "" : Ur(e);
}
function de(e) {
  return Array.from(e.childNodes).map(Pr).join("");
}
function Fr(e) {
  e.querySelectorAll("hr").forEach((r) => r.replaceWith(e.createTextNode(`

---

`)));
  let t = "ANSWERTHISQUOTE";
  for (; e.body.innerHTML.includes(t); ) t += "X";
  e.querySelectorAll("blockquote").forEach((r) => {
    r.replaceWith(e.createTextNode(`

${t}OPEN

`), ...Array.from(r.childNodes), e.createTextNode(`

${t}CLOSE

`));
  });
  const n = new RegExp(`${t}OPEN((?:(?!${t}OPEN)[\\s\\S])*?)${t}CLOSE`);
  return (r) => {
    for (; n.test(r); ) r = r.replace(n, (o, a) => a.trim().split(`
`).map((s) => s ? `> ${s}` : ">").join(`
`));
    return r;
  };
}
function zr(e) {
  e.querySelectorAll("a[href]").forEach((t) => {
    const n = de(t);
    t.replaceWith(document.createTextNode(zt(t, n)));
  });
}
function Xr(e) {
  return de(e).trim().replace(/\r?\n/g, "<br>").replace(/\|/g, "\\|");
}
function Gr(e) {
  let t = "ANSWERTHISCELLBREAK";
  for (; e.body.innerHTML.includes(t); ) t += "X";
  return e.querySelectorAll("td br, th br").forEach((n) => {
    n.closest("code, pre") || n.replaceWith(e.createTextNode(t));
  }), (n) => n.split(t).join("<br>");
}
function Xt(e) {
  return e.replace(/&lt;span data-answerthis-cell-span="(\d+),(\d+)"&gt;&lt;\/span&gt;/g, '<span data-answerthis-cell-span="$1,$2"></span>').replace(/&lt;span data-answerthis-cell-header=""&gt;&lt;\/span&gt;/g, '<span data-answerthis-cell-header=""></span>');
}
function Kr(e) {
  const t = new TextEncoder().encode(e);
  let n = "";
  const r = 32768;
  for (let o = 0; o < t.length; o += r) n += String.fromCharCode(...t.subarray(o, o + r));
  return btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function bs(e) {
  const t = Pn(e), n = Array.from(t.querySelectorAll("[style]"));
  return [["alignment", n.some((o) => !["", "left"].includes(o.style.textAlign) && !Yn(o))], ["text colour", n.some((o) => !["", "inherit"].includes(o.style.color))], ["highlight colour", !!t.querySelector("mark[data-color]")]].filter(([, o]) => o).map(([o]) => o);
}
function Se(e) {
  return Array.from(ve(e).childNodes);
}
function Gt(e, t) {
  const n = t + e.body.innerHTML + (e.body.textContent || ""), r = new Set(Array.from(n.matchAll(/ANSWERTHISPARAGRAPHLISTP([0-9]+)Q/g), (l) => l[1]));
  let o = 0;
  for (; r.has(String(o)); ) o++;
  const a = `ANSWERTHISPARAGRAPHLISTP${o}Q`, s = /* @__PURE__ */ new Map();
  for (const l of e.querySelectorAll("p")) {
    let d = function(A) {
      if (A.nodeType === Node.TEXT_NODE) {
        const E = A.textContent || "";
        f.push({ node: A, start: p }), u.push(E), p += E.length;
      } else if (A.nodeType === Node.ELEMENT_NODE) {
        const E = A;
        E.matches("br") ? (u.push(`
`), p++) : E.matches("code, pre, img, [data-math-inline], [data-math-block]") ? (u.push("\0"), p++) : E.childNodes.forEach(d);
      }
    };
    if (l.closest("code, pre, [data-math-inline], [data-math-block]")) continue;
    const f = [], u = [];
    let p = 0;
    l.childNodes.forEach(d);
    const m = new Set(Array.from(u.join("").matchAll(/(?:^|[\r\n])[ \t\u00a0]*\d+([.)])(?=[ \t\r\n\u00a0]|$)/g), (A) => A.index + A[0].length - 1));
    for (const { node: A, start: E } of f) A.textContent = (A.textContent || "").replace(/[.)]/g, (S, q) => {
      if (!m.has(E + q)) return S;
      const O = `${a}${s.size}TOKEN`;
      return s.set(O, S === "." ? "&#46;" : "&#41;"), O;
    });
  }
  const i = new RegExp(`${a}\\d+TOKEN`, "g");
  return (l) => l.replace(i, (d) => s.get(d) ?? d);
}
function Jr(e) {
  let t = "ANSWERTHISLITERALPUNCTUATION";
  for (; e.body.innerHTML.includes(t); ) t += "X";
  const n = /* @__PURE__ */ new Map(), r = e.createTreeWalker(e.body, NodeFilter.SHOW_TEXT);
  for (let o = r.nextNode(); o; o = r.nextNode()) o.parentElement?.closest("span.citation, code, pre, [data-math-inline], [data-math-block]") || (o.textContent = (o.textContent || "").replace(/[\\`*_\[\]|]/g, (a) => {
    const s = `${t}${a.charCodeAt(0)}TOKEN`;
    return n.set(s, `&#${a.charCodeAt(0)};`), s;
  }));
  return (o) => {
    for (const [a, s] of n) o = o.split(a).join(s);
    return o;
  };
}
function Kt(e) {
  return xe(e, "markdown", true, false, void 0, true);
}
async function xe(e, t, n = false, r = false, o, a = false) {
  const s = re(e), i = s.body.innerHTML + (s.body.textContent || ""), l = await je(s, t, (w) => xe(w, t, n, false, void 0, a), { renderBibliography: r, footnoteContext: o ? re(o) : void 0 }), d = ke(e, "SOURCEURL");
  s.querySelectorAll(`span[${or}="true"]`).forEach((w) => {
    w.replaceWith(s.createTextNode(d.token(Rt(w.textContent || ""))));
  });
  const f = Ut(s), u = a ? Jr(s) : (w) => w, p = ke(e, "PRINTEDCITATION"), m = s.querySelectorAll("span.citation");
  for (const w of Array.from(m)) {
    if (w.closest("code, pre")) continue;
    const B = Ce(w), D = w.getAttribute("data-as-printed") === "true" || B?.content_kind === "as_printed_citation_group" || !a && He(B);
    if (D || a) {
      const G = w.getAttribute("data-printed-label") ?? B?.printed_label ?? w.textContent ?? "", $ = w.hasAttribute("data-printed-html") ? decodeURIComponent(w.getAttribute("data-printed-html")) : B?.printed_html ?? w.innerHTML, C = s.createElement("span");
      C.setAttribute("data-type", "citation"), D && (C.setAttribute("data-as-printed", "true"), C.setAttribute("data-printed-label", G), C.setAttribute("data-printed-html", encodeURIComponent($)));
      for (const j of ["data-citation-mode", "data-citation-locator", "data-citation-locator-label", "data-citation-occurrence", "data-citation-cluster"]) {
        const U = w.getAttribute(j);
        U && C.setAttribute(j, U);
      }
      let M = w.getAttribute("data-chunk-id");
      if (a && !D && (!M || !Te(M)) && (M = await dt(w)), M && Te(M)) C.setAttribute("data-chunk-id", M);
      else if (a) throw new Error("A citation in this document has no valid internal citation ID.");
      const Y = w.getAttribute("data-rendered-label");
      if (Y !== null) {
        C.setAttribute("data-rendered-label", Y);
        const j = w.getAttribute("data-rendered-style");
        j && C.setAttribute("data-rendered-style", j);
        const U = w.getAttribute("data-rendered-cluster");
        U !== null && C.setAttribute("data-rendered-cluster", U);
        const Z = w.getAttribute("data-rendered-html");
        Z !== null && C.setAttribute("data-rendered-html", Z), C.append(ve(We(Y, Z === null ? void 0 : decodeURIComponent(Z))));
      } else C.append(ve(D ? _t({ sourceInfo: B, printedLabel: G, printedHtml: $ }) : We(w.textContent ?? "", w.innerHTML)));
      w.replaceWith(s.createTextNode(p.token(C.outerHTML.replace(/\|/g, "&#124;"))));
      continue;
    }
    let X = w.getAttribute("data-chunk-id");
    if ((!X || !Te(X)) && (X = await dt(w)), X) {
      const G = (w.getAttribute($t) ?? "").split(" ").filter(Te), $ = G.includes(X) ? G : [X], C = w.getAttribute("data-citation-locator"), M = _n({ yearOnly: w.getAttribute("data-citation-mode") === "year_only", locator: C && Kn(C, w.getAttribute("data-citation-locator-label")) });
      w.replaceWith(document.createTextNode(M ? $.map((Y) => `[${Y}]${M}`).join(", ") : `[${$.join(", ")}]`));
    } else {
      if (n) {
        const G = [w.textContent, w.getAttribute("title")].filter(Boolean).join(" ");
        throw new Error(`The citation \u201C${G}\u201D has no internal citation ID, so the AI can't edit text that contains it. Delete it and cite the paper again from your library.`);
      }
      console.warn("Unresolved citation kept as plain text (no server chunk id; not minting a client-side id)"), w.replaceWith(document.createTextNode(w.textContent || ""));
    }
  }
  const A = Gt(s, i), E = Ft(s, i), S = t === "markdown" ? Jn(s, i) : (w) => w, q = qt(s), O = Bt(s), I = Gr(s), H = Pt(s), F = Fr(s), V = Dt(s, i), v = jt(s, t === void 0 || t === "markdown", i);
  vt(s);
  const W = Ht(s, de);
  s.querySelectorAll("table").forEach((w) => {
    const B = Jt(w), D = document.createTextNode(`
` + B + `

`);
    w.replaceWith(D);
  });
  for (let w = 1; w <= 6; w++) s.querySelectorAll(`h${w}`).forEach((D) => {
    const X = "#".repeat(w) + " ", G = document.createTextNode(`
` + X + de(D) + `
`);
    D.replaceWith(G);
  });
  t === "docx" || t === "markdown" ? (s.querySelectorAll("body > ul, body > ol").forEach((D) => {
    D.replaceWith(...Se(`
` + Ne(D) + `
`));
  }), s.querySelectorAll("ul, ol").forEach((D) => {
    D.replaceWith(...Se(`
` + Ne(D) + `
`));
  })) : s.querySelectorAll("ul, ol").forEach((B) => {
    const D = B.tagName.toLowerCase() === "ol", X = B.querySelectorAll(":scope > li");
    let G = Number(B.getAttribute("start") || 1), $ = `
`;
    X.forEach((C) => {
      C.hasAttribute("value") && (G = Number(C.getAttribute("value")));
      const M = D ? `${G++}. ` : "- ";
      $ += M + (C.innerHTML || "").trim() + `
`;
    }), B.replaceWith(...Se($));
  }), zr(s);
  const z = s.body.innerHTML.replace(/&nbsp;/g, " ").replace(/<br\s*\/?>/g, `
`).replace(/<\/p>\s*<p[^>]*>/g, `

`).replace(/<p[^>]*>/g, "").replace(/<\/p>/g, `

`).replace(/<div[^>]*>/g, "").replace(/<\/div>/g, `
`).replace(/<strong>/g, "**").replace(/<\/strong>/g, "**").replace(/<b>/g, "**").replace(/<\/b>/g, "**").replace(/<em>/g, "*").replace(/<\/em>/g, "*").replace(/<i>/g, "*").replace(/<\/i>/g, "*").replace(/<\/?s>/g, "~~").replace(/<[^>]+>/g, "").replace(/\n{3,}/g, `

`).trim(), K = f(F(l(I(Xt(O(Nt(v(H(V(q(Wt(z, W)))))))))))), ae = d.restore(p.restore(K));
  return S(u(A(E(ae))));
}
function Jt(e) {
  const t = Array.from(e.querySelectorAll("tr")), n = [], r = /* @__PURE__ */ new Set();
  let o = 0, a = 0;
  t.forEach((i, l) => {
    const d = n[l] || [];
    n[l] = d;
    let f = 0;
    Array.from(i.querySelectorAll(":scope > th, :scope > td")).forEach((u) => {
      for (; r.has(`${l}:${f}`); ) f += 1;
      let p = ft(u.getAttribute("rowspan"), t.length - l), m = ft(u.getAttribute("colspan"), 1e3);
      const A = p * m;
      (A > 1e4 || a + A > 1e4) && (p = 1, m = 1), a += p * m;
      const E = Xr(u), S = p === 1 && m === 1 ? "" : `<span data-answerthis-cell-span="${p},${m}"></span>`, q = l > 0 && u.tagName.toLowerCase() === "th" ? '<span data-answerthis-cell-header=""></span>' : "";
      d[f] = `${S}${q}${E}`;
      for (let O = 0; O < p; O += 1) {
        const I = l + O;
        n[I] ||= [];
        for (let H = 0; H < m; H += 1) {
          const F = f + H;
          (O || H) && (r.add(`${I}:${F}`), n[I][F] ||= "");
        }
      }
      f += m, o = Math.max(o, f);
    });
  });
  const s = n.map((i) => "| " + Array.from({ length: o }, (d, f) => i[f] || "").join(" | ") + " |");
  return s.length > 0 && s.splice(1, 0, "|" + Array(o).fill("---").join("|") + "|"), s.join(`
`);
}
function ft(e, t) {
  if (!e || !/^\d+$/.test(e)) return 1;
  const n = Number(e);
  return Number.isSafeInteger(n) && n >= 1 && n <= t ? n : 1;
}
async function Es(e) {
  if (!e) return "";
  await ir(e);
  const t = e.getHTML(), n = re(t), r = Ar(e);
  r && _r(n.body);
  const o = n.body.innerHTML + (n.body.textContent || ""), a = r ? null : await Rr(n.body), s = await je(n, "copy", async (v) => Be(await xe(v, "docx")), { skipFootnotes: true }), i = Array.from(n.querySelectorAll("span.citation")).filter((v) => !v.closest("code, pre")), l = Ut(n);
  for (const v of i) v.getAttribute("data-as-printed") === "true" && v.replaceWith(ve(_t({ printedLabel: v.textContent || "", printedHtml: v.innerHTML })));
  const d = i.filter((v) => v.isConnected && v.hasAttribute("data-citation"));
  for (const v of d) {
    const W = v.previousSibling;
    !v.textContent && W?.nodeType === Node.TEXT_NODE && cr.test(W.textContent || "") && d.includes(W.previousSibling) && W.remove();
  }
  for (const v of d) v.replaceWith(n.createTextNode(v.textContent || ""));
  a?.end ? a.end.before(a.block) : a && n.body.append(a.block);
  const f = await je(n, "copy", (v) => xe(v, "docx"), { skipBibliography: true }), u = Gt(n, o), p = Ft(n, o), m = qt(n), A = Bt(n), E = Pt(n), S = jr(n), q = Dt(n, o), O = jt(n, true, o);
  vt(n);
  const I = Ht(n, de);
  n.querySelectorAll("table").forEach((v) => {
    const W = Jt(v), ce = n.createTextNode(`
` + W + `

`);
    v.replaceWith(ce);
  }), n.querySelectorAll("ol, ul").forEach((v) => {
    if (!v.parentElement?.closest("ol, ul")) {
      const W = n.createElement("div");
      W.append(...Se(`
` + Ne(v) + `
`)), v.replaceWith(W);
    }
  });
  const F = n.body.innerHTML.replace(/&nbsp;/g, " ").replace(/<br\s*\/?>/g, `
`).replace(/<\/p>\s*<p[^>]*>/g, `

`).replace(/<p[^>]*>/g, "").replace(/<\/p>/g, `

`).replace(/<div[^>]*>/g, "").replace(/<\/div>/g, `
`).replace(/<h([1-6])[^>]*>/g, (v, W) => `

` + "#".repeat(Number(W)) + " ").replace(/<\/h[1-6]>/g, `

`).replace(/<\/?(?:strong|b)(?:\s[^>]*)?>/g, "**").replace(/<\/?(?:em|i)(?:\s[^>]*)?>/g, "_").replace(/<u(?:\s[^>]*)?>/g, "<u>").replace(/<(?!\/?(strong|b|em|i|u))[^>]+>/g, "").replace(/\n{3,}/g, `

`).trim(), V = l(s(f(Xt(A(Nt(O(E(S(m(Wt(Be(F), I)))))))))));
  return u(p(q(V)));
}
const Yr = /\[SANDBOX_OUTPUT:([a-zA-Z0-9]+):([^\]]+)\]/gi, Zr = /\[BASE64_IMAGE:(data:image\/(?:png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=\s]+)\](?:\[BASE64_IMAGE_ALT:([^\]]*)\])?(?:\[BASE64_IMAGE_OCR:([^\]]*)\])?/gi, Yt = /\.(png|jpe?g|gif|svg|webp)$/i, Qr = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
function Pe(e) {
  return e.replace(/[&<>"']/g, (t) => Qr[t]);
}
function Vr(e) {
  const { origin: t, id: n, filename: r } = e;
  return Pe(Rn(t, n, r));
}
function eo(e, t) {
  const { filename: n } = e, r = Vr(e), o = Pe(n);
  return Yt.test(n) ? `<img src="${r}" alt="${o}">` : t ? "" : `<a href="${r}" target="_blank" rel="noopener noreferrer">Download: ${o}</a>`;
}
function Zt(e, t) {
  if (!/^[A-Za-z0-9_-]+$/.test(e)) throw new Error(`Malformed inline image ${t}`);
  const n = (4 - e.length % 4) % 4, r = e.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat(n), o = Uint8Array.from(atob(r), (s) => s.charCodeAt(0)), a = new TextDecoder("utf-8", { fatal: true }).decode(o);
  if (a.includes("\0")) throw new Error(`Malformed inline image ${t}`);
  return a;
}
function to(e) {
  return e ? Zt(e, "alternative text") : "Imported document image";
}
function no(e) {
  if (e.length > 4 * Math.ceil(512 * 1024 / 3)) throw new Error("Malformed inline image OCR");
  const t = Zt(e, "OCR");
  if (!t || new TextEncoder().encode(t).length > 512 * 1024) throw new Error("Malformed inline image OCR");
  return e;
}
function ro(e, t, n) {
  const r = e.replace(/\s/g, ""), o = n ? ` data-answerthis-source-page-ocr="${no(n)}"` : "";
  return `<img src="${r}" alt="${Pe(to(t))}"${o}>`;
}
const Qt = String.raw`\[SANDBOX_OUTPUT:(?:[^[\]\n]|\[[^[\]\n]*\])+\]`, Ie = String.raw`(?![\s\S])`, oo = new RegExp(String.raw`\n*^[ \t]{0,3}#{1,6}[ \t]*Generated Outputs[ \t]*(?:\r?\n|${Ie})` + String.raw`(?:[ \t]*(?:${Qt}[ \t]*)*(?:\r?\n|${Ie}))*` + String.raw`(?=[ \t]{0,3}#{1,6}(?:[ \t]|$)|${Ie})`, "gim");
function so(e, { keepFigures: t = false } = {}) {
  return e.replace(oo, (n) => {
    const o = (t ? (n.match(new RegExp(Qt, "g")) ?? []).filter((a) => Yt.test(a.slice(0, -1))) : []).map((a) => `${a}

`).join("");
    return (n.startsWith(`
`) ? `

` : "") + o;
  });
}
function ao(e, t, n, r = false) {
  const o = at(e, Zr, (a, s, i, l) => ro(s, i, l), n);
  return at(o, Yr, (a, s, i) => eo({ origin: t, id: s, filename: i }, r), n);
}
function io(e) {
  if (!e.includes("data-answerthis-cell-span") && !e.includes("data-answerthis-cell-header")) return e;
  const t = re(e);
  return t.querySelectorAll("table").forEach((n) => {
    n.querySelectorAll("span[data-answerthis-cell-header]").forEach((f) => {
      const u = f.closest("th, td");
      if (f.remove(), !u || u.tagName.toLowerCase() === "th") return;
      const p = t.createElement("th");
      Array.from(u.attributes).forEach((m) => p.setAttribute(m.name, m.value)), p.append(...Array.from(u.childNodes)), u.replaceWith(p);
    });
    const r = Array.from(n.querySelectorAll("tr")), o = r.map((f) => Array.from(f.querySelectorAll(":scope > th, :scope > td"))), a = Array.from(n.querySelectorAll("span[data-answerthis-cell-span]")), s = [], i = /* @__PURE__ */ new Set();
    let l = true;
    if (a.forEach((f) => {
      const u = f.closest("th, td"), p = u?.closest("tr"), m = p ? r.indexOf(p) : -1, A = m >= 0 && u ? o[m].indexOf(u) : -1, E = f.getAttribute("data-answerthis-cell-span")?.match(/^(\d+),(\d+)$/);
      if (!u || m < 0 || A < 0 || !E) {
        l = false;
        return;
      }
      const S = Number(E[1]), q = Number(E[2]);
      if (!Number.isSafeInteger(S) || !Number.isSafeInteger(q) || S === 1 && q === 1 || S < 1 || q < 1 || m + S > r.length) {
        l = false;
        return;
      }
      const O = [];
      for (let I = 0; I < S; I += 1) for (let H = 0; H < q; H += 1) {
        const F = m + I, V = A + H, v = o[F]?.[V];
        if (!v) {
          l = false;
          return;
        }
        O.push([F, V, v]);
      }
      if (l) {
        for (const [I, H, F] of O) {
          const V = `${I}:${H}`, v = I === m && H === A;
          if (i.has(V) || !v && (F.textContent?.trim() || F.querySelector("span[data-answerthis-cell-span]"))) {
            l = false;
            return;
          }
        }
        O.forEach(([I, H]) => i.add(`${I}:${H}`)), s.push({ marker: f, cell: u, rowIndex: m, columnIndex: A, rowSpan: S, columnSpan: q });
      }
    }), !l) {
      a.forEach((f) => f.remove());
      return;
    }
    const d = /* @__PURE__ */ new Set();
    s.forEach(({ marker: f, cell: u, rowIndex: p, columnIndex: m, rowSpan: A, columnSpan: E }) => {
      u.rowSpan = A, u.colSpan = E, f.remove();
      for (let S = 0; S < A; S += 1) for (let q = 0; q < E; q += 1) if (S || q) {
        const O = o[p + S]?.[m + q];
        O && d.add(O);
      }
    }), d.forEach((f) => f.remove());
  }), t.body.innerHTML;
}
function co(e, t) {
  const n = Zn(e, t), r = rt(n, /\r\n|\r/g, () => `
`, t);
  return rt(r, /^( *)(\t+)/gm, (o, a, s) => a + "    ".repeat(s.length), t);
}
function Vt(e, t, n) {
  const r = t.def(e.slice(n.offset));
  if (!r) throw new J("Review source tokens do not match rendered Markdown.");
  const o = n.offset;
  n.offset += r.raw.length, n.definitions.push({ from: o, to: n.offset, tag: r.tag });
}
function lo(e, t, n, r) {
  for (; n.def(t.slice(r.offset)); ) Vt(t, n, r);
  if (!t.startsWith(e.raw, r.offset)) throw new J("Review source tokens do not match rendered Markdown.");
  const o = r.offset;
  return r.offset += e.raw.length, { from: o, to: r.offset, references: [] };
}
function uo(e) {
  if (/\]\(/.test(e)) return;
  const t = e.match(/^!?\[([\s\S]*?)\](?:\[([\s\S]*?)\])?$/);
  return t ? (t[2] || t[1]).toLowerCase().replace(/\s+/g, " ") : void 0;
}
function fo(e, t, n) {
  const r = kt();
  e.forEach((o, a) => r.walkTokens([o], (s) => {
    if (s.type !== "link" && s.type !== "image") return;
    const i = n.find((l) => l.tag === uo(s.raw));
    i && t[a].references.push(i);
  }));
}
function po(e, t, n) {
  const r = { offset: 0, definitions: [] }, o = n.map((a) => lo(a, e, t, r));
  for (; r.offset < e.length; ) Vt(e, t, r);
  return fo(n, o, r.definitions), o;
}
function ho(e, t) {
  const n = co(e, t), r = kt(), o = r.defaults.tokenizer ?? new br(), a = { ...r.defaults, tokenizer: o, breaks: true, gfm: true }, s = new Er(a).lex(n), i = po(n, o, s), l = `answerthis-review-${crypto.randomUUID()}`;
  return { html: s.map((f, u) => `<!--${l}:start:${u}-->${r.parser([f], a)}<!--${l}:end:${u}-->`).join(""), spans: i, prefix: l };
}
const se = "p,h1,h2,h3,h4,h5,h6,blockquote,pre,ul,ol,table,hr,img,div[data-math-block],div[data-page-break]", en = "address,article,aside,canvas,dd,div:not([data-math-block]):not([data-page-break]),dl,fieldset,figcaption,figure,footer,form,header,hgroup,output,section", mo = "center,details,dialog,dir,dt,listing,main,menu,nav,search,summary", go = `${en},${mo}`, Fe = "script,style,link,meta,title", wo = "br,[data-citation],[data-latex]";
function ze(e) {
  return e.nodeType === Node.ELEMENT_NODE && e.matches(se);
}
function Xe(e) {
  return ze(e) || e.nodeType === Node.ELEMENT_NODE && !!e.querySelector(se);
}
function tn(e) {
  if (e.nodeType === Node.COMMENT_NODE) return true;
  if (e.nodeType === Node.TEXT_NODE) return !e.textContent;
  if (e.nodeType !== Node.ELEMENT_NODE) return true;
  const t = e, n = Array.from(t.childNodes).every(tn);
  return t.matches(Fe) || !t.matches(wo) && n;
}
function nn(e) {
  return e.nodeType !== Node.ELEMENT_NODE || e.matches(Fe) ? [e] : Array.from(e.childNodes).flatMap(nn);
}
function yo(e, t) {
  if (!Xe(t) && tn(t)) return nn(t);
  const n = e.cloneNode(false);
  return n.append(t), [n];
}
function rn(e) {
  if (!(e.nodeType === Node.ELEMENT_NODE && !ze(e)) || !Xe(e)) return [e];
  const n = e;
  return Array.from(n.childNodes).flatMap(rn).flatMap((r) => yo(n, r));
}
function on(e) {
  return e.nodeType === Node.TEXT_NODE ? !!e.textContent?.trim() : e.nodeType === Node.ELEMENT_NODE && !e.matches(Fe);
}
function bo(e, t, n) {
  if (Xe(t) || !n && !on(t)) return null;
  const r = n ?? e.ownerDocument.createElement("p");
  return n || e.insertBefore(r, t), r.append(t), r;
}
function pt(e) {
  let t = null;
  const n = Array.from(e.childNodes).flatMap(rn);
  e.replaceChildren(...n), n.forEach((r) => t = bo(e, r, t));
}
function ht(e) {
  Array.from(e.body.querySelectorAll(go)).reverse().forEach((t) => {
    t.parentElement?.closest(se) || (t.matches(en) && pt(t), t.replaceWith(...Array.from(t.childNodes)));
  }), pt(e.body);
}
function sn(e) {
  return Array.from(e.body.querySelectorAll(se)).filter((t) => !t.parentElement?.closest(se));
}
function Eo(e) {
  let t = e.nodeType === Node.ELEMENT_NODE ? e : e.parentElement;
  for (; t && !t.matches(se); ) t = t.parentElement;
  for (; t?.parentElement?.closest(se); ) t = t.parentElement.closest(se);
  return t;
}
function Ao(e, t) {
  e.from = Math.min(e.from, t.from), e.to = Math.max(e.to, t.to), e.references.push(...t.references);
}
function To(e, t) {
  if (e.nodeType === Node.COMMENT_NODE && e.textContent?.startsWith(`${t.prefix}:`)) {
    const [, n, r] = e.textContent.slice(t.prefix.length).split(":");
    t.active = n === "start" ? Number(r) : void 0, t.boundaryCount++;
  } else if (t.active !== void 0 && (ze(e) || on(e))) {
    const n = t.blocks.get(Eo(e));
    n && Ao(n, t.spans[t.active]);
  }
}
function _o(e, t, n) {
  const r = sn(e).map((s) => ({ from: 1 / 0, to: -1 / 0, element: s, references: [] })), o = { prefix: t, spans: n, boundaryCount: 0, blocks: new Map(r.map((s) => [s.element, s])) }, a = e.createTreeWalker(e, NodeFilter.SHOW_ALL);
  for (; a.nextNode(); ) To(a.currentNode, o);
  if (o.boundaryCount !== n.length * 2) throw new J("Rendered review source boundaries were lost.");
  return r;
}
function So(e) {
  const t = e.createElement("p");
  return e.body.append(t), { from: 0, to: 0, element: t, references: [] };
}
function mt(e) {
  const t = e.textContent?.replace(/\s+/g, " ").trim(), n = Array.from(e.querySelectorAll("img,[data-latex]")).map((r) => r.getAttribute("src") ?? r.getAttribute("data-latex"));
  return JSON.stringify([e.tagName, t, e.getAttribute("src"), e.getAttribute("data-latex"), n]);
}
function vo(e, t) {
  if (e.length !== t.length || e.some((n, r) => mt(n.element) !== mt(t[r]) || !Number.isFinite(n.from))) throw new J("Rendered review blocks do not match Markdown blocks.");
}
function No(e, t, n) {
  const { html: r, prefix: o, spans: a } = ho(e, n), s = re(`<html><body>${Ue(r)}</body></html>`);
  ht(s), ht(t);
  const i = _o(s, o, a), l = sn(t);
  return !i.length && !l.length ? [So(t)] : (vo(i, l), i.map((d, f) => ({ ...d, element: l[f] })));
}
function ko(e, t) {
  const n = [];
  for (let r = 0, o = e.indexOf(t); o >= 0; o = e.indexOf(t, r)) n.push(o), r = o + Math.max(1, t.length);
  return n;
}
function an(e, t, n) {
  const r = ko(e, t);
  if (!r.length) throw new J("Review target text was not found.");
  if (n === void 0 && r.length > 1) throw new J("Review target text is ambiguous.");
  return n === void 0 ? r[0] : r.reduce((o, a) => Math.abs(a - n) < Math.abs(o - n) ? a : o);
}
function gt(e, t) {
  const n = t.old_text ?? "";
  if (!n && !e) return { from: 0, to: 0, text: t.new_text ?? "" };
  if (!n) throw new J("Replace operation is missing old text.");
  const r = an(e, n, t.match_start);
  return { from: r, to: r + n.length, text: t.new_text ?? "" };
}
function xo(e, t) {
  const n = t.anchor_text ?? "";
  if (!n) throw new J("Insert operation is missing its anchor.");
  if (!t.new_text) throw new J("Insert operation is missing new text.");
  if (t.position !== "before" && t.position !== "after") throw new J("Insert operation has an invalid position.");
  const r = an(e, n, t.match_start), o = t.position === "before" ? r : r + n.length;
  return { from: o, to: o, text: t.new_text };
}
function Co(e, t) {
  const n = t.trim().replace(/^#+\s*/, ""), r = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), a = new RegExp(`^#{1,6}\\s+${r}\\s*$`, "m").exec(e) ?? new RegExp(`^#{1,6}\\s+${r}\\s*$`, "mi").exec(e);
  if (!a) throw new J(`Review section ${n} was not found.`);
  const s = a.index + a[0].length, i = e.slice(s + 1).search(/^#{1,6}\s+/m);
  return [s, i < 0 ? e.length : s + i + 1];
}
function Ro(e, t) {
  const n = t.section_heading ?? "";
  if (!n || !t.new_text) throw new J("Rewrite operation is incomplete.");
  const [r, o] = Co(e, n), a = o < r ? e.length : o;
  return { from: r, to: a, text: `

${t.new_text.trim()}

` };
}
function Oo(e, t) {
  if (t.type === "insert") return xo(e, t);
  if (t.type === "delete") return { ...gt(e, t), text: "" };
  if (t.type === "rewrite_section") return Ro(e, t);
  if (t.type === "replace") {
    if (t.new_text === void 0) throw new J("Replace operation is missing new text.");
    return gt(e, t);
  }
  throw new J(`Unsupported review operation: ${t.type}`);
}
function $o(e, t) {
  return e.slice(0, t.from) + t.text + e.slice(t.to);
}
function Mo(e) {
  return e.map((t, n) => n).sort((t, n) => (e[n].match_start ?? -1) - (e[t].match_start ?? -1) || n - t);
}
function cn(e, t) {
  let n = e, r = t.map(() => {
  });
  return Mo(t).forEach((o) => {
    const a = Oo(n, t[o]);
    r = r.map((s) => s && xt(s, a)), r[o] = { from: a.from, to: a.from + a.text.length }, n = $o(n, a);
  }), { preview: n, ranges: r };
}
function As(e, t) {
  return cn(e, t).preview;
}
function Ts(e, t, n) {
  const r = cn(e, n);
  if (r.preview !== t) throw new J("Staged preview does not match its review operations.");
  return r.ranges;
}
function Lo(e, t) {
  for (let n = t.length - 1; n >= 0; n--) if (t[n].from !== t[n].to && t[n].to <= e) return n;
  return -1;
}
function Io(e) {
  return !!(e.element.textContent?.trim() || e.element.matches("hr,img,[data-math-block],[data-page-break]") || e.element.querySelector("img,[data-math-inline],[data-math-block]"));
}
function Ho(e, t) {
  if (e.from !== e.to) {
    const r = t.flatMap((a, s) => [a, ...a.references].some((i) => e.to > i.from && e.from < i.to) ? [s] : []), o = r.filter((a) => Io(t[a]));
    if (r.length) return { before: false, blockIndices: o.length ? o : r };
  }
  const n = Lo(e.from, t);
  return n >= 0 ? { before: false, blockIndices: [n] } : { before: true, blockIndices: [0] };
}
function Wo(e, t) {
  const n = Array.from({ length: t }, (a, s) => s), r = (a) => n[a] === a ? a : n[a] = r(n[a]);
  e.forEach((a) => a.slice(1).forEach((s) => {
    n[r(s)] = r(a[0]);
  }));
  const o = /* @__PURE__ */ new Map();
  return n.forEach((a, s) => o.set(r(s), [...o.get(r(s)) ?? [], s])), Array.from(o.values());
}
function Bo(e, t, n) {
  const r = t.map((i) => i.blockIndices), o = Array.from(new Set(e.flatMap((i) => r[i]))).sort((i, l) => i - l), a = n[o[0] ?? 0].element, s = e.every((i) => t[i].before);
  a.setAttribute(s ? "data-review-anchor-before-indices" : "data-review-anchor-indices", e.join(","));
}
function jo(e, t, n) {
  const r = re(Ue(t)), o = n.map((l) => ({ ...l })), a = No(e, r, o), s = o.map((l) => Ho(l, a)), i = a.map((l, d) => n.flatMap((f, u) => s[u].blockIndices.includes(d) ? [u] : []));
  return Wo(i.filter((l) => l.length), n.length).forEach((l) => Bo(l, s, a)), r.body.innerHTML;
}
function qo(e, t, n) {
  const r = new Set(Array.from(t).filter((s) => s.content_kind === "as_printed_reference" && De(s) && s.printed_entry_id && s.raw_text).map((s) => s.raw_text)), o = [];
  let a;
  for (const s of r) {
    const i = s.replace(/\\\[/g, "&#91;").replace(/\\\]/g, "&#93;").replace(/https?:\/\/[^\s<>"']+/g, (p) => {
      const m = p.replace(/\\([\\`*_\[\]|])/g, "$1");
      return p === m ? p : `<${m}>`;
    });
    let l = i;
    const d = [...i.matchAll(/(?:https?:\s+\/\/\s*)?\bwww\.[^\s<>"']+/gi)], f = d.length ? it(i, true) : [];
    for (const p of d.reverse()) {
      const m = p.index, A = m + p[0].length;
      if (f.some((S) => S.from < A && m < S.to) || /[a-z][a-z\d+.-]*:\/\/$/i.test(i.slice(0, m))) continue;
      const E = document.createElement("textarea");
      E.innerHTML = p[0].replace(/\\([\\`*_\[\]|])/g, "$1"), l = l.slice(0, m) + Rt(E.value) + l.slice(A);
    }
    if (l === s) continue;
    a ??= it(e);
    let u = e.indexOf(s);
    for (; u >= 0; ) {
      const p = u + s.length;
      a.some((m) => m.from < p && u < m.to) || o.push({ from: u, to: p, text: l }), u = e.indexOf(s, p);
    }
  }
  for (const s of o.sort((i, l) => l.from - i.from)) e = e.slice(0, s.from) + s.text + e.slice(s.to), n?.forEach((i, l) => {
    n[l] = xt(i, s);
  });
  return e;
}
async function Do(e, { answerObject: t, citationStyle: n, templateImport: r = !!t?.filters?.documentTemplate, documentHtml: o, reviewRanges: a, outsideEditor: s }) {
  const i = a, l = i || s === "markdown" ? e : e.replace(/<tool>[\s\S]*?<\/tool>/g, "").replace(/<thinking>[\s\S]*?<\/thinking>/g, ""), d = { ...t?.sources?.result || {} }, f = qo(s === "answer" ? l.trim() : l, Object.values(d), i), u = s === "answer" ? f : wr(f, d, yr(d), "numberedLinks", {}, i).convertedText, p = ao(u, Q, i, r), m = Qn(io(await Vn(p, { breaks: true, gfm: true }))), A = await Ir({ formattedAnswer: m, answerObject: t ?? {} }, n), E = o ? lr(A, o) : A;
  return i ? jo(p, E, i) : E;
}
function Uo(e) {
  const t = e?.generated_import, n = !!(t && Object.keys(t).length);
  return e?.content_format === "markdown" || n || !!e?.imported_from;
}
function ln(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Po(e) {
  return e == null || Array.isArray(e) && e.every((t) => typeof t == "string");
}
function Fo(e) {
  return e == null || Array.isArray(e) && e.every((t) => ln(t) && typeof t.id == "string");
}
function Ge(e) {
  return ln(e) && typeof e.id == "string" && !!e.id.trim() && Fo(e.sections) && Po(e.chunk_ids);
}
function zo(e, t) {
  const n = [...e.chunk_ids || [], ...t ? [t] : []];
  return [...new Set(n)];
}
function Xo(e) {
  const t = Ce(e);
  if (!Ge(t)) return null;
  const n = t;
  return n.binding_state === "unmanaged" ? { ...n, sections: [], chunk_ids: [] } : { ...n, sections: n.sections || [], chunk_ids: zo(n, e.getAttribute("data-chunk-id")) };
}
function Go(e, t, n) {
  const r = re(e), o = /* @__PURE__ */ new Map();
  r.querySelectorAll("span.citation[data-citation]").forEach((a) => {
    const s = Xo(a);
    if (s && o.set(s.id, ot(o.get(s.id), s)), s?.content_kind === "as_printed_citation_group") try {
      const i = JSON.parse(decodeURIComponent(a.getAttribute("data-printed-members") || "[]")), l = Array.isArray(i) ? i.filter(Ge) : [];
      for (const d of Tt(s, l)) o.set(d.id, ot(o.get(d.id), d));
    } catch {
    }
  });
  for (const [a, s] of o) o.set(a, st(n?.result?.[a], s));
  for (const a of Object.values(t?.result ?? {})) o.set(a.id, st(a, o.get(a.id)));
  for (const [a, s] of o) s.binding_state === "unmanaged" && o.set(a, { ...s, sections: [], chunk_ids: [] });
  return { result: Object.fromEntries(o) };
}
const Ko = /(\sdata-citation=")([^"]*)"/g;
function un(e, t) {
  return e.replace(Ko, (n, r, o) => {
    let a;
    try {
      a = JSON.parse(decodeURIComponent(o));
    } catch {
      return n;
    }
    const s = Ge(a) && t(a);
    return s ? `${r}${encodeURIComponent(JSON.stringify(s))}"` : n;
  });
}
const Jo = (e) => un(e, (t) => Ot(t) ? null : ur(t)), _s = (e, t = {}) => un(e, (n) => t[n.id] && Ot(n) ? dr(t[n.id], n) : null);
async function wt(e, t, n, r) {
  const o = await Kt(e), a = Go(e, n);
  return { answer_html: Jo(e), answer_markdown: o, is_auto_save: t, ...r !== void 0 && { history_citation_style: r }, ...Object.keys(a.result).length > 0 && { content: { sources: a } } };
}
const Yo = ["id", "content_kind", "binding_state", "metadata_provenance", "document_scope", "printed_entry_id", "printed_identity_provenance", "raw_text", "display_text", "original_source_text", "source_publication", "printed_identity", "printed_text", "printed_label", "printed_html", "member_source_ids", "sections", "chunk_ids"];
function yt(e, t) {
  const n = e?.content.sources?.result;
  if (!e || !n || !De(n[t]) || n[t].content_kind !== "as_printed_reference") return null;
  const { source_receipts: r, ...o } = e.doc_metadata?.as_printed_citation_bindings ?? {}, a = Object.keys(n).sort().map((s) => [s, Yo.map((i) => n[s][i])]);
  return JSON.stringify([e.id, a, o, e.doc_metadata?.as_printed_citation_style_locked, e.doc_metadata?.source_order], (s, i) => i && typeof i == "object" && !Array.isArray(i) ? Object.fromEntries(Object.entries(i).sort(([l], [d]) => l.localeCompare(d))) : i);
}
function bt(e) {
  return P.isAxiosError(e) && e.response?.data?.code === "draft_changed";
}
const Et = 5;
function Zo(e, t) {
  const n = P.isAxiosError(e) ? e.response?.data?.unresolved_markers : null;
  if (!t || !Array.isArray(n) || !n.length) return [];
  const r = /* @__PURE__ */ new Set();
  return t.descendants((o) => {
    o.type.name === "citation" && n.includes(o.attrs.chunkId) && r.add(hr(o.attrs));
  }), [...r];
}
function Qo(e, t, n) {
  if (P.isAxiosError(e) && e.response?.status === 422 && typeof e.response.data?.message == "string" && e.response.data.message.trim()) {
    const r = Zo(e, n), o = r.slice(0, Et).join(", "), a = r.length - Et;
    return r.length ? `${e.response.data.message} Unavailable citations: ${o}${a > 0 ? ` and ${a} more` : ""}.` : e.response.data.message;
  }
  return t;
}
const Ss = (e, t = "apa") => Do(so(e.canonicalFormattedAnswer ?? e.formattedAnswer, { keepFigures: true }), { answerObject: e.answerObject, citationStyle: t, outsideEditor: "answer" }), vs = (e, t, n, r = "apa") => {
  try {
    const o = re(e);
    if (o.querySelectorAll('a[href^="#"], a[data-citation-id]').forEach((i) => {
      const l = i.getAttribute("href"), d = i.getAttribute("data-citation-id"), f = l ? l.slice(1) : d;
      if (!f) return;
      const u = i.textContent || "[1]";
      let p;
      if (n && (p = n.find((A) => A.sections.some((E) => E.id === f))), !p) return;
      const m = qe(o, { sourceInfo: p, chunkId: f, citationStyle: r, citationNumber: parseInt(u.replace(/[[\]]/g, "")) || 1 }, u);
      i.replaceWith(m);
    }), t && n) {
      let i = o.body.innerHTML;
      const l = /\[(\d+)\]/g;
      i = i.replace(l, (d, f) => {
        const u = parseInt(f, 10);
        if (u > 0 && u <= n.length) {
          const p = n[u - 1];
          if (p) return qe(o, { sourceInfo: p, citationStyle: r, citationNumber: u }, d).outerHTML;
        }
        return d;
      }), o.body.innerHTML = i;
    }
    let s = o.body.innerHTML;
    return s = s.replace(/\n\s*\n\s*\n/g, `

`).replace(/\s+/g, " ").replace(/>\s+</g, "><").trim(), s;
  } catch (o) {
    return console.error("Error processing selected HTML:", o), e;
  }
}, Vo = 64 * 1024, ue = (e) => typeof e.content?.answer == "string" ? e.content.answer : "", ge = (e) => e.answer_html !== void 0 || e.content?.answer !== void 0, ee = (e) => ({ revision: e.revision, body: ue(e), citationStyle: e.doc_metadata?.citation_style }), Ns = (e, t = e.state.doc) => e.view?.someProp?.("clipboardTextSerializer", (n) => n(t.slice(0, t.content.size), e.view)) ?? qn(t).text, ks = (e, t) => {
  navigator.clipboard.writeText(e).then(() => we.success(t)).catch(() => we.error("Could not copy. Select and copy the text shown on this page."));
};
class At extends Error {
  constructor() {
    super("The document changed while this request was pending. Your current work was kept.");
  }
}
class dn extends Error {
  constructor(t) {
    super("This document is no longer available. Your unsaved text was kept."), this.reason = t;
  }
}
function es(e) {
  if (!P.isAxiosError(e)) return false;
  const t = e.response?.status;
  return t === void 0 || t >= 500;
}
function _e(e) {
  if (e instanceof dn) return e.reason;
  if (!P.isAxiosError(e)) return null;
  const t = e.response?.data;
  return t?.error === "document_unavailable" || t?.code === "document_unavailable" ? "unavailable" : null;
}
const xs = (e, t, n = () => false, r) => {
  const o = R.useSyncExternalStore($n, ie), s = R.useRef(o).current === o ? t : void 0, i = R.useRef(o), l = nt(o, e), [d, f] = R.useState(0), u = R.useRef(l), p = R.useRef(r);
  p.current = r;
  const [m, A] = R.useState(() => !l && t?.revision ? te(t) : null), E = R.useRef(m), S = (c) => {
    E.current = typeof c == "function" ? c(E.current) : c, A(E.current);
  }, [q, O] = R.useState(!t?.revision), [I, H] = R.useState(l), [F, V] = R.useState(null), v = R.useRef(false), W = (c) => {
    v.current = c !== null, V(c);
  }, ce = R.useRef(!!t?.revision), N = R.useRef(t?.revision ? ee(te(t)) : { body: "" }), z = R.useRef(Promise.resolve()), K = R.useRef(false), ae = R.useRef(null), w = R.useRef(null), B = R.useRef(0), D = R.useRef(e);
  D.current = e;
  const X = R.useRef(0), G = R.useRef({ documentId: e, account: o });
  (G.current.documentId !== e || G.current.account !== o) && (G.current = { documentId: e, account: o }, ++X.current);
  const $ = X.current, C = R.useRef(/* @__PURE__ */ new Set()), M = R.useRef(0), Y = R.useRef(true), j = (c) => le(o) && i.current === o && D.current === e && X.current === c, U = (c) => j(c) && !C.current.has(c) && !u.current, Z = (c) => Y.current && U(c), k = () => new At(), fe = (c, h = $) => {
    if (!j(h)) return;
    const g = !C.current.has(h);
    if (In(o, e, c === "deleted" ? "deleted" : "unavailable"), C.current.add(h), ++M.current, u.current) {
      c === "deleted" && (u.current = c, H(c));
      return;
    }
    u.current = c, g && p.current?.(c), W(null), pe.current = [], H(c), O(false);
  }, Ke = (c) => {
    !j(c) || C.current.has(c) || (C.current.add(c), p.current?.("forbidden"), W(null));
  }, Re = () => {
    if (!j($)) throw k();
    if (u.current) throw new dn(u.current);
    const c = E.current;
    if (!c || String(c.id) !== e || !oe(c).canEdit) throw new Error("You can no longer edit this document.");
  }, Oe = (c) => {
    !(c instanceof At) && !_e(c) && !(P.isAxiosError(c) && [403, 404].includes(c.response?.status ?? 0)) && we.error("Failed to load document");
  }, $e = (c) => {
    const h = $;
    if (!Y.current || !j(h) || u.current) return Promise.reject(k());
    const g = z.current.catch(() => {
    }).then(() => be(c, h));
    return z.current = g.catch(() => {
    }), g;
  }, be = async (c, h, g = false) => {
    if (!Y.current || !j(h) || !g && u.current) throw k();
    const y = ++M.current, b = () => Y.current && j(h) && (g || !u.current) && M.current === y;
    try {
      ce.current || O(true);
      const T = await P.post(`${Q}/writer/get-document`, { document_id: e }, { ...ne(o) });
      if (!b()) throw k();
      const _ = te(T.data.data);
      if (_.id !== e) throw new Error("Writer returned a different document while refreshing.");
      const x = oe(_).canEdit, L = x && E.current && !oe(E.current).canEdit;
      if (x || Ke(h), x && c?.expectedMarkdown !== void 0 && ue(_) !== c.expectedMarkdown) throw new Error("Document changed while AI Chat was starting. Your current text was kept; copy your edits and reload before retrying.");
      if (v.current) {
        if (W(_), c?.expectedMarkdown !== void 0) throw new Error("Resolve the conflicting change before starting AI Chat.");
        return;
      }
      const he = c?.expectedMarkdown === void 0 && ue(_) !== N.current.body;
      if (he && n() && oe(_).canEdit) {
        W(_);
        return;
      }
      return he && (w.current ??= N.current), N.current = ee(_), Ln(o, e), g && (u.current = null), L && (++X.current, f((me) => me + 1)), K.current = false, S(_), ce.current = true, H(null), O(false), _;
    } catch (T) {
      if (!b()) throw k();
      const _ = P.isAxiosError(T) ? T.response?.status : null, x = _e(T) ?? (_ === 403 ? "forbidden" : _ === 404 ? "unavailable" : null);
      throw x && fe(x, h), T;
    } finally {
      b() && O(false);
    }
  }, fn = (c, h) => {
    const { answer_html: g, is_auto_save: y, ...b } = c;
    return { document_id: e, ...b, ...Object.keys(c).join() !== "title" && { revision: h }, ...b.doc_metadata ? { doc_metadata: Object.fromEntries(Object.entries(b.doc_metadata).filter(([T]) => T !== "edit_history")) } : {}, ...g !== void 0 ? { answer_html: g } : {}, ...y !== void 0 ? { is_auto_save: y } : {} };
  }, Je = (c) => {
    const h = E.current;
    h && (c.title !== h.title || JSON.stringify(c.content) !== JSON.stringify(h.content) ? (K.current = true, S((g) => g && { ...g, ...c })) : c.doc_metadata && JSON.stringify(c.doc_metadata) !== JSON.stringify(h.doc_metadata) && (K.current = true, S((g) => g && { ...g, revision: c.revision, doc_metadata: c.doc_metadata })));
  }, Ye = async (c, { keepalive: h = false }, g, y, b) => {
    if (!le(o) || C.current.has(y) || j(y) && u.current || !U(y) && !h) throw k();
    if (c.answer_html !== void 0 && U(y)) {
      const L = E.current;
      if (!L || ((L.doc_metadata?.content_format === "markdown" || c.answer_markdown !== void 0) && (c = { ...c, ...await wt(c.answer_html, c.is_auto_save ?? false, L.content.sources) }), !U(y))) throw k();
    }
    const T = fn(c, g);
    b?.(c.answer_markdown ?? c.answer_html ?? c.content?.answer);
    const _ = await P.post(`${Q}/writer/edit-document`, T, { ...ne(o), ...h && new Blob([JSON.stringify(T)]).size <= Vo && { adapter: "fetch", fetchOptions: { keepalive: true } } });
    if (!le(o) || C.current.has(y) || j(y) && u.current) throw k();
    const x = te(_.data.data);
    if (!U(y)) {
      if (!h) throw k();
      return ae.current?.documentId === e && (ae.current = { documentId: e, synced: ee(x) }), x;
    }
    return ++M.current, (ge(c) || ue(x) === N.current.body) && (N.current = ee(x)), Je(x), c.title !== void 0 && ye(), x;
  }, pe = R.useRef([]), Ee = async (c, { writesBody: h, retry: g }, y) => {
    if (Wn(c)) return;
    const b = P.isAxiosError(c) ? c.response?.status : null, T = _e(c);
    if (T) {
      fe(T);
      return;
    }
    if (b === 403 || b === 404) {
      const _ = await be(void 0, $).catch(() => {
      });
      _ && oe(_).canEdit && we.error("This change could not be saved.", { id: `writer-update-failed-${e}` });
    } else bt(c) && y ? (!h && g && pe.current.push(g), W(y)) : h || we.error(Qo(c, es(c) && !navigator.onLine ? "You're offline, so this change was not saved." : "Failed to update document"), { id: `writer-update-failed-${e}` });
  }, pn = async (c, h, g) => {
    if (!U(h) || g && !g.isCurrent()) throw k();
    const y = await Bn(e).catch((b) => {
      if (U(h)) {
        const T = P.isAxiosError(b) ? b.response?.status : null;
        (_e(b) || T === 403 || T === 404) && fe(T === 403 ? "forbidden" : "unavailable", h);
      }
      throw b;
    });
    if (!U(h) || g && !g.isCurrent()) throw k();
    if (y && !oe(y).canEdit) throw Ke(h), ++M.current, N.current = ee(y), w.current = null, K.current = false, S(y), new Error("You can no longer edit this document. Your unsaved text was kept.");
    return N.current !== c ? { adopted: false, latest: null } : !y || ue(y) !== c.body ? { adopted: false, latest: y } : y.doc_metadata?.citation_style !== c.citationStyle ? { adopted: false, latest: y } : g && !g.mayRefresh(y) ? { adopted: false, latest: y } : (N.current = { ...c, revision: y.revision }, K.current = true, S((b) => b && { ...b, revision: y.revision, content: { ...b.content, sources: y.content.sources } }), { adopted: true, latest: y });
  }, Ae = async (c, h, g, y = N.current) => {
    const b = () => U(g) && (!h.recovery || h.recovery.isCurrent());
    if (!b()) throw k();
    Re();
    try {
      return await c();
    } catch (T) {
      if (!b()) throw k();
      const _ = bt(T) ? await pn(y, g, h.recovery) : { adopted: false, latest: null };
      if (!b()) throw k();
      const x = !_.adopted && _.latest ? h.alreadySaved?.(_.latest) : void 0;
      if (x !== void 0) return x;
      if (!_.adopted) throw await Ee(T, h, _.latest), T;
      try {
        return await c();
      } catch (L) {
        throw b() ? (await Ee(L, h, null), L) : k();
      }
    }
  }, Ze = async (c, h, g) => {
    if (!le(o) || C.current.has(g.opening) || j(g.opening) && u.current) throw k();
    if (!U(g.opening)) {
      if (h?.keepalive && (ge(c) || Object.keys(c).join() === "title")) return Ye(c, h, ae.current?.documentId === e ? ae.current.synced.revision : m?.revision, g.opening);
      throw k();
    }
    if (!m) return;
    ge(c) && w.current && (N.current = w.current, w.current = null);
    const y = ge(c) && g.resolution !== B.current ? g.synced : null;
    let b;
    return Ae(() => Ye(c, h ?? {}, (y ?? N.current).revision, g.opening, (T) => {
      b = T;
    }), { writesBody: ge(c), retry: () => Qe(c), alreadySaved: (T) => {
      const _ = c.doc_metadata?.citation_style;
      if (!(b === void 0 || ue(T) !== b || _ !== void 0 && T.doc_metadata?.citation_style !== _)) return ++M.current, N.current = ee(T), Je(T), T;
    } }, g.opening, y ?? N.current);
  }, Qe = (c, h) => {
    if (!le(o) || C.current.has($)) return Promise.reject(k());
    if (j($)) try {
      Re();
    } catch (b) {
      return Promise.reject(b);
    }
    const g = { resolution: B.current, synced: N.current, opening: $ }, y = z.current.catch(() => {
    }).then(() => Ze(c, h, g));
    return z.current = y.catch(() => {
    }), y;
  }, hn = async (c, h, g) => {
    const y = await P.post(`${Q}/writer/update-source`, { document_id: e, source_id: c, updates: h, revision: N.current.revision }, { ...ne(o) });
    if (!U(g)) throw k();
    ++M.current;
    const { revision: b, source: T } = y.data.data;
    return N.current = { ...N.current, revision: b }, K.current = true, S((_) => {
      const x = _?.content?.sources?.result;
      return !_ || !x ? _ : { ..._, revision: b, content: { ..._.content, sources: { ..._.content.sources, result: { ...x, ...y.data.data.sources, [c]: T } } } };
    }), T;
  }, Ve = (c, h) => {
    const g = $, y = z.current.catch(() => {
    }).then(() => Ae(() => hn(c, h, g), { writesBody: false, retry: () => Ve(c, h) }, g));
    return z.current = y.catch(() => {
    }), y;
  }, mn = async (c, h) => {
    const g = await P.post(`${Q}/writer/remove-source`, { document_id: e, source_id: c, revision: N.current.revision }, { ...ne(o) });
    if (!U(h)) throw k();
    ++M.current;
    const { revision: y, removed: b } = g.data.data;
    N.current = { ...N.current, revision: y }, K.current = true, S((T) => {
      const _ = T?.content?.sources?.result;
      if (!T || !_) return T;
      if (!b) return { ...T, revision: y };
      const x = Object.fromEntries(Object.entries(_).filter(([L]) => L !== c));
      return { ...T, revision: y, content: { ...T.content, sources: { ...T.content.sources, result: x } } };
    });
  }, et = (c) => {
    const h = $, g = z.current.catch(() => {
    }).then(() => Ae(() => mn(c, h), { writesBody: false, retry: () => et(c) }, h));
    return z.current = g.catch(() => {
    }), g;
  }, gn = (c) => {
    const h = c ? pe.current : [];
    return pe.current = [], F && (B.current += 1, w.current = null, N.current = ee(F), K.current = false, S(F), W(null)), h;
  }, wn = (c, h) => {
    const g = $, y = B.current, b = () => Z(g) && !h.aborted && B.current === y, T = z.current.catch(() => {
    }).then(async () => {
      if (!b()) throw k();
      const _ = yt(E.current, c);
      return Ae(async () => {
        const x = await mr(e, c, N.current.revision, h);
        if (!b()) throw k();
        return N.current = { ...N.current, revision: x.revision }, ++M.current, K.current = true, S((L) => L && { ...L, revision: x.revision, content: { ...L.content, sources: { ...L.content.sources, result: { ...L.content.sources?.result, ...x.sources, [c]: x.source } } } }), x;
      }, { writesBody: false, recovery: { isCurrent: b, mayRefresh: (x) => _ !== null && yt(x, c) === _ } }, g);
    });
    return z.current = T.catch(() => {
    }), T;
  }, tt = (c, h, g, y) => {
    const b = $, T = z.current.catch(() => {
    }).then(async () => {
      if (!Z(b)) throw k();
      const _ = await y?.();
      if (!Z(b)) throw k();
      const x = async (bn, En = false) => {
        const Me = E.current;
        if (!Me) throw k();
        const Le = await wt(bn, true, Me.content.sources, _);
        if (!Z(b)) throw k();
        const An = Uo(Me.doc_metadata) ? Le.answer_markdown : Le.answer_html;
        En && An === N.current.body || await Ze(Le, void 0, { opening: b, resolution: B.current, synced: N.current });
      };
      if (await x(h, true), !Z(b)) throw k();
      const L = await fr(e, N.current.revision, c);
      if (!Z(b)) throw k();
      N.current = ee(L.document), ++M.current, K.current = true, S(L.document);
      const he = await g(L);
      if (!Z(b) || (await x(he.answerHtml), !Z(b))) throw k();
      const me = await pr(e, N.current.revision, { citation_style: L.citation_style, source_order: L.source_order, presentation: he.presentation });
      if (!Z(b)) throw k();
      return N.current = ee(me.document), ++M.current, K.current = true, S(me.document), me;
    }).catch(async (_) => {
      throw U(b) && await Ee(_, { writesBody: false, retry: () => tt(c, h, g, y) }, null), _;
    });
    return z.current = T.catch(() => {
    }), T;
  }, yn = async () => {
    if (!m) return;
    const c = $;
    if (!j(c)) throw k();
    try {
      await Hn(e);
    } catch (h) {
      throw j(c) && await Ee(h, { writesBody: false }, null), h;
    }
    if (!j(c)) throw k();
    return fe("deleted", c), true;
  };
  return R.useEffect(() => (Y.current = true, () => {
    Y.current = false;
  }), []), R.useEffect(() => {
    Y.current = true, i.current = o, ce.current = !!s?.revision, N.current = { body: "" }, w.current = null, pe.current = [], K.current = false, W(null);
    const c = nt(o, e);
    if (u.current = c, H(c), c === "deleted") C.current.add($), S(null), O(false);
    else if (c) S(null), be(void 0, $, true).catch(Oe);
    else if (e && !s?.revision) S(null), $e().catch(Oe);
    else if (s) {
      const h = te(s);
      N.current = ee(h), S(h), O(false);
    }
    return () => {
      ++M.current, Y.current && (ae.current = { documentId: e, synced: N.current }, z.current = Promise.resolve());
    };
  }, [o, e]), R.useEffect(() => {
    if (!(!I || I === "deleted" || !e)) return Fn(e, () => {
      if (!j($)) return;
      const c = ++X.current;
      f((h) => h + 1), z.current = Promise.resolve(), be(void 0, c, true).catch(Oe);
    });
  }, [o, e, d, I]), R.useEffect(() => Mn(o, e, () => fe("deleted")), [o, e, d]), R.useEffect(() => {
    if (e) return zn(e, () => void $e().catch(() => {
    }));
  }, [o, e, d]), { document: le(o) && i.current === o && String(m?.id) === e ? m : null, loading: q, unavailable: I, account: o, generation: d, assertWritable: Re, isWritable: () => U($) && String(E.current?.id) === e && !!E.current && oe(E.current).canEdit, updateDocument: Qe, updateSource: Ve, resolveCitationDetail: wn, presentCitations: tt, removeSource: et, conflict: F, hasConflict: () => v.current, resolveConflict: gn, reload: (c) => $e(c), shown: () => {
    w.current = null;
  }, revision: () => (w.current ?? N.current).revision, deleteDocument: yn, ownSaveEcho: K };
}, Cs = async (e, t, n, r, o) => {
  const a = ie(), s = await P.post(`${Q}/writer/copy-deliverable`, { query_hash: e, artifact_name: t, title: n, project_id: r, workspace_id: o }, { ...ne(a) });
  return ye(), te(s.data.data);
}, Rs = async (e) => {
  const t = ie(), n = await P.post(`${Q}/writer/record-open`, { document_id: e }, { ...ne(t) });
  return n.data.promoted === true && (On.invalidateQueries({ queryKey: ["writer-documents"] }), ye()), n.data.last_opened_at;
}, Os = async (e, t) => {
  const n = ie(), r = await P.post(`${Q}/writer/duplicate-document`, { document_id: e, ...t }, { ...ne(n) });
  return te(r.data);
}, $s = async (e, t, n, r) => {
  const o = ie();
  try {
    return (await P.post(`${Q}/writer/get-docs`, { workspace_id: e, project_id: t ? parseInt(t) : void 0, ...n && { sort_by: n }, ...r && { sort_order: r } }, { ...ne(o) })).data.data.map((s) => ({ ...te(s), created_at: new Date(s.created_at).toISOString(), updated_at: s.updated_at ? new Date(s.updated_at).toISOString() : null, ...s.doc_metadata ? { doc_metadata: { ...s.doc_metadata } } : {} }));
  } catch (a) {
    throw console.error("Error fetching document list:", a), a;
  }
}, Ms = async (e) => {
  const t = ie();
  try {
    const n = await Kt(e.contentToAdd).catch(() => {
    }), r = await P.post(`${Q}/writer/add-to-notebook`, { query_hash: e.queryHash, document_id: e.documentId, project_id: e.projectId, workspace_id: e.workspaceId, content_to_add: e.contentToAdd, content_markdown_to_add: n, answer_object: e.answerObject, use_selected_text_for_new: e.useSelectedTextForNew || false, title: e.title || "Selected Text" }, { ...ne(t) });
    if (!r.data.status) throw new Error(r.data.message || "Failed to add to notebook");
    ye();
    const o = r.data.data;
    return { ...o, document_id: St(o.document_id), document: te(o.document) };
  } catch (n) {
    throw console.error("Error adding to notebook:", n), n;
  }
}, Ls = async (e) => {
  const t = ie();
  try {
    const n = await P.post(`${Q}/writer/open-notebook`, { query_hash: e.queryHash, project_id: e.projectId, title: e.title || "Notebook" }, { ...ne(t) });
    if (!n.data.status) throw new Error(n.data.message || "Failed to open notebook");
    ye();
    const r = n.data.data;
    return { ...r, document_id: St(r.document_id), document: te(r.document) };
  } catch (n) {
    throw console.error("Error opening notebook:", n), n;
  }
};
export { Do as A, Es as B, Ar as C, _r as D, Rr as E, ws as F, ys as G, Rs as H, Ts as I, _s as J, Os as K, At as S, dn as U, Ms as a, Ss as b, Cs as c, xe as d, oe as e, ks as f, $s as g, $r as h, Uo as i, Go as j, Kt as k, ms as l, Tr as m, As as n, Ls as o, vs as p, es as q, gs as r, so as s, bt as t, xs as u, _e as v, Qo as w, bs as x, Ns as y, Jo as z };
