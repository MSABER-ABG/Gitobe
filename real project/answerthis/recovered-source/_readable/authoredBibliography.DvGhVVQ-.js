import { M as Rt, a as Qt } from "./marked.esm.GpjnAP1l.js";
import { f3 as vt, e3 as te, f9 as ee, fa as tt, ef as it, fb as ne, fc as ie } from "./index.B4KJdnIm.js";
import { i as V, a as At } from "./editorHtml.CLLzYUMV.js";
class zn extends Error {
}
function se(t, e) {
  const n = e.text.length - (e.to - e.from);
  return e.to <= t.from ? { from: t.from + n, to: t.to + n } : e.from >= t.to ? t : { from: Math.min(t.from, e.from), to: Math.max(e.from + e.text.length, t.to + n) };
}
function re(t, e) {
  e.reverse().forEach((n) => t.forEach((i, s) => {
    t[s] = se(i, n);
  }));
}
function st(t, e, n, i, s = 0) {
  const r = [], a = t.replace(e, (o, ...l) => {
    const f = n(o, ...l.slice(0, -2)), u = l[l.length - 2] + s;
    return i && r.push({ from: u, to: u + o.length, text: f }), f;
  });
  return i && re(i, r), a;
}
const Et = /* @__PURE__ */ new WeakMap(), zt = { block: /* @__PURE__ */ new WeakMap(), inline: /* @__PURE__ */ new WeakMap() }, Mt = /* @__PURE__ */ new Map();
function Bt(t, e, n, i) {
  if (!e || !i) return;
  let s = Et.get(i);
  s || (s = { source: n, openers: /* @__PURE__ */ new Map() }, Et.set(i, s)), zt[t].set(e, { run: s, src: n });
}
function P(t, e, n, i) {
  const s = e && zt[t].get(e);
  if (!s || n.length !== s.src.length - 1 || n.charCodeAt(0) !== s.src.charCodeAt(1)) {
    const u = n.search(i);
    return u < 0 ? void 0 : u;
  }
  let r = Mt.get(i);
  if (r || (r = new RegExp(i.source, i.flags.replace("g", "") + "y"), Mt.set(i, r)), r.lastIndex = 0, r.test(n)) return 0;
  const a = s.run.source.length - n.length, o = oe(s.run, i);
  let l = 0, f = o.length;
  for (; l < f; ) {
    const u = l + f >> 1;
    o[u] <= a ? l = u + 1 : f = u;
  }
  return l < o.length ? o[l] - a : void 0;
}
function oe(t, e) {
  let n = t.openers.get(e);
  if (!n) {
    n = [], e.lastIndex = 0;
    for (let i = e.exec(t.source); i; i = e.exec(t.source)) n.push(i.index), e.lastIndex = i.index + 1;
    e.lastIndex = 0, t.openers.set(e, n);
  }
  return n;
}
const ae = /^\[\^\d+\]:/gm, le = /\[\^/g, ce = [{ name: "footnoteDefinition", level: "block", start(t) {
  return P("block", this.lexer, t, ae);
}, tokenizer(t) {
  const e = /^\[\^(\d+)\]:[ \t]*([^\n]*(?:(?:\n[ \t]*\n)?\n(?: {4}|\t)[^\n]*)*)(?:\n|$)/.exec(t);
  if (!e) return;
  const n = e[2].replace(/\n(?: {4}|\t)/g, `
`);
  return { type: "footnoteDefinition", raw: e[0], id: e[1], tokens: this.lexer.inlineTokens(n) };
}, renderer(t) {
  const e = t;
  return `<div data-footnote-definition="${vt(e.id)}" data-footnote-number="${vt(e.id)}">${this.parser.parseInline(e.tokens ?? [])}</div>
`;
} }, { name: "footnote", level: "inline", start(t) {
  return P("inline", this.lexer, t, le) ?? -1;
}, tokenizer(t) {
  const e = /^\[\^(\d+)\]/.exec(t);
  if (e) return { type: "footnote", raw: e[0], id: e[1] };
}, renderer(t) {
  const e = t;
  return `<sup data-footnote-id="${e.id}" data-footnote-number="${e.id}">${e.id}</sup>`;
} }];
function fe(t) {
  if (!t.includes("data-footnote-definition")) return t;
  const e = V(t), n = [...e.querySelectorAll("[data-footnote-definition]")];
  if (!n.length) return t;
  const i = e.createElement("section");
  return i.setAttribute("data-footnotes", ""), n.forEach((s) => i.append(s)), e.querySelectorAll("section[data-footnotes]").forEach((s) => s.remove()), e.body.append(i), e.body.innerHTML;
}
const Z = /^(?:\d+[.)]\s*)?(?:references?|bibliography|works\s+cited|literature\s+cited)\s*:?$/i, Pt = /^(?:\d+[.)]?\s*)?(?:appendix|appendices|acknowledg|supplementar|supplemental|checklist|broader\s+impact|ethic|impact\s+statement|author\s+contribution|competing\s+interest|funding|glossar|index)/i, de = /^(?:append(?:ix|ices)(?:\s+(?:[A-Z]|\d+(?:\.\d+)*))?|acknowledg(?:e)?ments?|supplement(?:ary|al)(?:\s+(?:material|information|data)s?)?|checklist|broader\s+impact(?:\s+statement)?|ethics?(?:\s+statement)?|impact\s+statement|author\s+contributions?|competing\s+interests?|funding|glossary|index)\s*:?$/i, St = /^([ \t]*)(\d{1,9})\.(?=\s)/gm, ue = /[\d():/\-–\s]/, j = "pre, code, kbd, script, style, a, [data-latex]";
function Dt(t, e) {
  let n = t.length;
  for (; n > 0 && ue.test(t[n - 1]); ) n--;
  const i = t.slice(Math.max(0, n - 1));
  if (/(?<![\w/])\d+(?:\(\d+\))?:\s*\d+[-–]\s*$/.test(i)) return true;
  const s = i.match(/(?<![\w/])(\d{4})\/(\d{1,2})\/\s*$/);
  if (!s || e.length > 2) return false;
  const [r, a, o] = [Number(s[1]), Number(s[2]), Number(e)], l = /* @__PURE__ */ new Date(0);
  return l.setUTCFullYear(r, a - 1, o), r > 0 && l.getUTCFullYear() === r && l.getUTCMonth() === a - 1 && l.getUTCDate() === o;
}
function pe(t, e) {
  let n = false;
  for (const i of e.querySelectorAll("h1, h2, h3, h4, h5, h6, p")) {
    if (i.contains(t)) return n;
    if (!(i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING)) break;
    if (i.closest(j) || i.querySelector(j) || i.closest("li, table")) continue;
    const s = (i.textContent || "").trim();
    Z.test(s) ? n = true : (/^H[1-6]$/.test(i.tagName) && !/^(?:\[\d+\]|\(\d+\)|\d+[.)])\s/.test(s) || Pt.test(s) && de.test(s)) && (n = false);
  }
  return n;
}
function he(t, e, n) {
  const i = [...t.matchAll(St)], s = i.filter((g) => Dt(t.slice(0, g.index + g[1].length), g[2]));
  if (!s.length) return t;
  const r = crypto.randomUUID();
  let a = t;
  for (const [g, p] of [...s.entries()].reverse()) {
    const m = p.index + p[1].length;
    a = a.slice(0, m) + `<span data-reference-continuation=${r}-${g}></span>` + a.slice(m);
  }
  const o = At(e(a, false)), l = At(e(a, true)), f = /* @__PURE__ */ new Set();
  s.forEach((g, p) => {
    const m = o.querySelectorAll(`[data-reference-continuation="${r}-${p}"]`), y = m[0], d = l.querySelectorAll(`[data-reference-continuation="${r}-${p}"]`);
    m.length === 1 && d.length === 1 && !y.closest(j) && !d[0].closest(j) && pe(y, o) && f.add(g.index);
  });
  let u = 0;
  return st(t, St, (g, p) => f.has(i[u++].index) ? p + "<span></span>" + g.slice(p.length) : g, n);
}
const G = "data-page-break", ge = /^\\(newpage|pagebreak)$/;
function rt(t) {
  const e = t.trim().match(ge);
  return e ? e[1] : null;
}
function me(t) {
  return `\\${t}`;
}
function xe(t) {
  return `<div ${G}="${t}"></div>`;
}
function Bn(t) {
  t.querySelectorAll(`div[${G}]`).forEach((e) => {
    const n = rt(`\\${e.getAttribute(G)}`) ?? "newpage", i = t.createElement("p");
    i.textContent = me(n), e.replaceWith(i);
  });
}
function Pn() {
  const t = (e) => {
    for (const n of e.children ?? []) {
      const i = n.children?.length === 1 ? n.children[0] : null, s = n.type === "paragraph" && i?.type === "text" ? rt(i.value ?? "") : null;
      s ? (n.children = [], n.data = { hName: "div", hProperties: { [G]: s } }) : t(n);
    }
  };
  return t;
}
const Ft = /* @__PURE__ */ new Set(["center", "right", "justify"]), ot = "p, h1, h2, h3, h4, h5, h6", be = (t) => `::: {style="text-align: ${t}"}`, ye = /^::: \{style="text-align: (center|right|justify)"\}[ \t]*\n+([\s\S]*?)\n+:::[ \t]*(?:\n+|$)/, ke = /^::: \{style="text-align:/gm;
function we(t) {
  const e = t.style.textAlign;
  return t.parentElement === t.ownerDocument.body && t.matches(ot) && Ft.has(e) ? e : null;
}
function Dn(t, e) {
  const n = e + t.body.innerHTML + (t.body.textContent || "");
  let i = "ANSWERTHISALIGN";
  for (; n.includes(i); ) i += "X";
  const s = /* @__PURE__ */ new Map(), r = (a) => {
    const o = `${i}${s.size}TOKEN`;
    return s.set(o, a), t.createTextNode(`

${o}

`);
  };
  return t.body.querySelectorAll(ot).forEach((a) => {
    const o = we(a);
    o && (a.before(r(be(o))), a.after(r(":::")));
  }), (a) => s.size ? a.replace(new RegExp(`${i}\\d+TOKEN`, "g"), (o) => s.get(o) ?? o) : a;
}
const $e = { name: "alignedBlock", level: "block", start(t) {
  return P("block", this.lexer, t, ke);
}, tokenizer(t) {
  const e = t.match(ye);
  if (e) return { type: "alignedBlock", raw: e[0], alignment: e[1], tokens: this.lexer.blockTokens(e[2], []) };
}, renderer(t) {
  const { alignment: e, tokens: n } = t;
  return `<div style="text-align: ${e}">${this.parser.parse(n)}</div>
`;
} };
function Fn(t) {
  if (!t.includes("text-align")) return t;
  const e = V(t);
  return e.body.querySelectorAll(":scope > div[style]").forEach((n) => {
    const i = n.style.textAlign;
    Ft.has(i) && (n.querySelectorAll(`:scope > :is(${ot})`).forEach((s) => {
      s.style.textAlign = i;
    }), n.replaceWith(...n.childNodes));
  }), e.body.innerHTML;
}
const ve = /^\$\$/gm, Ae = /\$|\\\(/g, Ht = { name: "mathBlock", level: "block", start(t) {
  return P("block", this.lexer, t, ve);
}, tokenizer(t, e) {
  Bt("block", this.lexer, t, e);
  const n = t.match(/^\$\$\n([\s\S]+?)\n\$\$/);
  if (n) return { type: "mathBlock", raw: n[0], latex: n[1].trim() };
  const i = t.match(/^\$\$([^\n]+?)\$\$/);
  if (i) return { type: "mathBlock", raw: i[0], latex: i[1].trim() };
}, renderer(t) {
  return `<div data-math-block data-latex="${encodeURIComponent(t.latex)}"></div>
`;
} }, Ee = /^ {0,3}(\\[a-z]+)[ \t]*(?:\n|$)(?=[ \t]*(?:\n|$))/, Me = { name: "pageBreak", level: "block", tokenizer(t) {
  if (!this.lexer.state.top) return;
  const e = t.match(Ee), n = e && rt(e[1]);
  return n ? { type: "pageBreak", raw: e[0], command: n } : void 0;
}, renderer(t) {
  return `${xe(t.command ?? "newpage")}
`;
} }, H = { name: "mathInline", level: "inline", start(t) {
  return P("inline", this.lexer, t, Ae);
}, tokenizer(t, e) {
  if (Bt("inline", this.lexer, t, e), this.lexer.state.inRawBlock) return;
  const n = (a) => this.lexer.state.inLink && /<\/a\s*>/i.test(a), i = t.match(/^\$\$(?![ \t$])([\s\S]+?)(?<![ \t$])\$\$(?![$\d])/);
  if (i && !n(i[0])) return { type: "mathInline", raw: i[0], latex: i[1].trim(), display: true };
  const s = t.match(/^\$(?![\s$])((?:[^$\\]|\\.)+?)(?<!\s)\$(?!\d)/);
  if (s && !n(s[0]) && !/\n[ \t]*\n/.test(s[1].replace(/\r\n?/g, `
`))) return { type: "mathInline", raw: s[0], latex: s[1].trim(), display: false };
  const r = t.match(/^\\\(([\s\S]+?)\\\)/);
  if (r && !n(r[0])) return { type: "mathInline", raw: r[0], latex: r[1].trim(), display: false };
}, renderer(t) {
  const e = t.display ? ' data-display="true"' : "";
  return `<span data-math-inline data-latex="${encodeURIComponent(t.latex)}"${e}></span>`;
} }, Lt = /* @__PURE__ */ new WeakMap(), Ut = { tag(t) {
  const e = Lt.get(this.lexer) ?? [], n = e[e.length - 1], i = n?.name, s = this.lexer.state.inLink, r = Qt.prototype.tag.call(this, t);
  if (!r) return false;
  (i === "script" || i === "style") && (this.lexer.state.inLink = n.inLink, r.inLink = n.inLink);
  const a = r.raw.match(/^<(\/?)(pre|code|kbd|script|style)(?=[\s>])/i);
  if (a) {
    const o = a[2].toLowerCase();
    if (a[1]) {
      const l = e.map((f) => f.name).lastIndexOf(o);
      l >= 0 && (i !== "script" && i !== "style" || i === o) && (this.lexer.state.inLink = e[l].inLink, r.inLink = e[l].inLink, e.splice(l));
    } else i !== "script" && i !== "style" && e.push({ name: o, inLink: s });
    Lt.set(this.lexer, e), this.lexer.state.inRawBlock = e.length > 0, r.inRawBlock = this.lexer.state.inRawBlock;
  }
  return r;
} }, Se = /(```[\s\S]*?```|~~~[\s\S]*?~~~|``[^`]+``|`[^`]+`)/g;
function Le(t, e, n = 0) {
  return st(t, /\\\[([\s\S]+?)\\\]/g, (i, s) => `$$${s}$$`, e, n);
}
const at = String.raw`(?!<\/?span\b)[\s\S]`, Ne = String.raw`<span\b[^>]*>(?:${at})*<\/span>`, _e = String.raw`<span\b[^>]*>(?:${Ne}|${at})*<\/span>`, Ce = new RegExp(String.raw`<span data-type="citation"[^>]*>(?:${_e}|${at})*?<\/span>`, "g");
function Te(t, e, n = 0) {
  return st(t, Ce, (i) => i.replace(/\|/g, "&#124;"), e, n);
}
function Ie(t, e) {
  return Oe(Wt(t, e), e);
}
function Wt(t, e) {
  let n = 0;
  return t.split(Se).map((i, s) => {
    const r = s % 2 ? i : Le(Te(i, e, n), e, n);
    return n += r.length, r;
  }).join("");
}
function Oe(t, e) {
  const n = new Rt({ tokenizer: Ut, extensions: [Ht, H] });
  return he(t, (i, s) => {
    if (i = Wt(i), !s) return n.parse(i, { async: false, gfm: true, breaks: true });
    let r = 0;
    const a = n.lexer(i, { gfm: true });
    for (const o of a) {
      const l = i.indexOf(o.raw, r);
      if (l < 0) return "";
      r = l + o.raw.length, (o.type === "html" || o.type === "code") && (i = i.slice(0, l) + o.raw.replace(/[^\r\n]/g, " ") + i.slice(r));
    }
    return n.parseInline(i, { async: false, gfm: true, breaks: true });
  }, e);
}
function Re({ mathBoundary: t } = {}) {
  const e = t ? { ...H, tokenizer(n, i) {
    const s = H.tokenizer.call(this, n, i);
    return n.startsWith("$") && !n.startsWith("$$") && s?.raw.includes(t) ? void 0 : s;
  } } : H;
  return new Rt({ tokenizer: Ut, renderer: { paragraph: (n) => /^<img [^>]*>$/.test(n.trim()) ? `${n.trim()}
` : false }, hooks: { preprocess: (n) => Ie(n), postprocess: fe }, extensions: [Ht, Me, $e, e, ...ce] });
}
const Nt = Re(), lt = Nt.parse.bind(Nt), Hn = (t) => /^https?:\/\//i.test(t.trim()), ze = /* @__PURE__ */ new Set(["van", "von", "der", "den", "de", "del", "della", "di", "da", "das", "dos", "du", "la", "le", "lo", "los", "las", "ten", "ter", "het", "af", "av", "bin", "ibn", "al", "el", "abu", "st", "san", "santa", "do", "zu"]), Be = /* @__PURE__ */ new Set(["group", "consortium", "study", "trial", "investigators", "organization", "organisation", "society", "committee", "network", "collaboration", "team", "initiative", "university", "institute", "department", "college", "hospital", "foundation", "association", "council", "center", "centre", "program", "programme", "working", "academy", "administration", "agency", "alliance", "authority", "bureau", "coalition", "commission", "company", "corp", "corporation", "federation", "laboratory", "ministry", "partnership", "registry", "taskforce", "gmbh", "inc", "incorporated", "kgaa", "limited", "llc", "llp", "ltd", "plc", "a/s", "for", "from", "of", "the"]), Pe = /* @__PURE__ */ new Set(["co", "corp", "corporation", "gmbh", "inc", "incorporated", "limited", "llc", "llp", "ltd", "plc"]), De = /^(?:[A-Z]\.?){1,4}$/, Fe = /^[A-Z]\.?$/, _ = (t) => t.split(/\s+/).filter(Boolean), R = (t) => De.test(t), He = (t, e) => /^[A-Z]+$/.test(t) && /[AEIOUY]/.test(t) && t.length >= e.length, Ue = (t) => Fe.test(t) || R(t) && t.includes("."), jt = (t) => t.endsWith(".") || t === t.toUpperCase() ? false : ze.has(t.toLowerCase()), U = (t) => t.some((e) => Be.has(e.toLowerCase().replace(/[.,]/g, ""))) || t.length >= 3 && t[t.length - 1].toLowerCase().replace(/[.,]/g, "") === "collaborators", We = (t) => Pe.has(t.toLowerCase().replace(/\./g, "")), Y = (t) => t ? /[A-Z]/.test(t) && /[a-z]/.test(t) ? t : t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : "", je = (t) => t.replace(/\./g, "").split("").map((e) => `${e}.`).join(" "), ct = (t) => t.map(Y).join(" "), Ge = (t) => /[A-Z]/.test(t) && t === t.toUpperCase() ? t : Y(t), Un = (t) => /;|\band\b/i.test(t) ? t.split(/;|\s+and\s+/i).map((e) => e.trim()).filter(Boolean) : J(t), J = (t) => {
  if (!t) return [];
  const e = t.includes(";") ? ";" : ",", n = t.split(e).map((i) => i.trim()).filter(Boolean);
  return e === ";" ? n : n.reduce((i, s) => {
    const r = i[i.length - 1], a = r ? _(r) : [], o = a.length > 0 && !r.includes(",") && !U(a) && !a.some(R) && s.includes(".") && _(s).every(R), l = /^(?:Jr|Sr)\.?$/.test(s), f = (p) => {
      const m = _(p);
      return !!m.length && !U(m) && !m.some(R) && (m.length === 1 || m.slice(0, -1).every(jt));
    }, u = (p) => !!p && !/^(?:Jr|Sr)\.?$/.test(p) && !U(_(p)) && /^[\p{L}\p{M}\s.\-'’ʼ‐‑]+$/u.test(p), g = r?.split(",").map((p) => p.trim());
    if (l && g?.length === 2 && f(g[0]) && u(g[1])) return i[i.length - 1] += `, ${s}`, i;
    if (l && i.length >= 2) {
      const p = i[i.length - 2];
      if (!p.includes(",") && !r.includes(",") && f(p) && u(r)) return i.splice(-2, 2, `${p}, ${r}, ${s}`), i;
    }
    return r && (We(s) || o) ? i[i.length - 1] += `, ${s}` : i.push(s), i;
  }, []);
}, Ke = /:record:(?:regulatory_document|database_record)$/, Wn = (t) => Ke.test(t ?? ""), jn = (t) => t.split(";").map((e) => e.trim()).filter(Boolean).map((e) => ({ literal: e, given: "", family: "" })), qe = (t) => {
  const [e, ...n] = t.split(",").map((s) => s.trim()), i = _(n.join(" ")).map(Y).join(" ");
  return Ve({ given: i, family: ct(_(e)) });
}, Ve = (t) => {
  if (t.literal || t.suffix) return t;
  const e = /(?:,\s*|\s+)((?:Jr|Sr)\.?)$/.exec(t.given), n = e ? t.given.slice(0, e.index).trim() : "";
  return e && n && !/(?:^|\s)(?:Jr|Sr)\.?$/.test(n) && /^[\p{L}\p{M}\s.\-'’ʼ‐‑]+$/u.test(n) ? { ...t, given: n, suffix: e[1] } : t;
}, Ze = (t) => ({ given: je(t[t.length - 1]), family: ct(t.slice(0, -1)) }), Ye = (t) => {
  let e = t.length - 1;
  for (; e > 0 && jt(t[e - 1]); ) e -= 1;
  return { given: t.slice(0, e).map(Y).join(" "), family: ct(t.slice(e)) };
}, ft = (t) => {
  const e = t.trim();
  if (!e) return { given: "", family: "" };
  const n = _(e);
  if (U(n)) return { given: "", family: e };
  if (e.includes(",")) return qe(e);
  if (n.length === 1) return { given: "", family: Ge(n[0]) };
  const i = n[n.length - 1];
  return R(i) && !Ue(n[0]) && !He(i, n[n.length - 2]) ? Ze(n) : Ye(n);
}, Gn = (t) => J(t).map(ft).filter((e) => e.family), Je = /^10(?:\.\d+)+\/[\p{L}\p{M}\p{N}\p{P}\p{S}\p{Zs}]+$/u, Xe = /^[.,;:!?()[\]{}<>"']+/u, Qe = /^[A-Za-z0-9._~!$&'()*+;=:@-]$/, tn = /* @__PURE__ */ new Set(["doi.org", "dx.doi.org"]), en = (t) => {
  try {
    const e = new URL(t);
    return !tn.has(e.hostname.toLowerCase()) || e.username || e.password || e.port || !["http:", "https:"].includes(e.protocol) ? null : decodeURIComponent(e.pathname.slice(1));
  } catch {
    return null;
  }
}, nn = (t) => /^https?:\/\//i.test(t) ? en(t) : t.replace(/^doi:\s*/i, ""), sn = (t) => Qe.test(t) ? t : encodeURIComponent(t), _t = (t) => Array.from(t, sn).join(""), rn = (t) => {
  const e = t.indexOf("/"), n = _t(t.slice(0, e)), i = _t(t.slice(e + 1));
  return `${n}/${i}`;
}, C = (t) => {
  if (t && /\p{Cc}/u.test(t)) return null;
  const e = t?.trim() ? nn(t.trim()) : null;
  return !e || !Je.test(e) ? null : { name: e, href: `https://doi.org/${rn(e)}` };
}, et = (t) => t.replace(/[A-Z]/g, (e) => e.toLowerCase()), Gt = (t, e) => et(t) === et(e), on = (t, e) => {
  const n = C(t), i = C(e);
  return n && i && Gt(n.name, i.name) ? i.href : null;
}, an = (t, e) => {
  if (e === t.length || /\s/u.test(t[e])) return true;
  const n = t.slice(e).match(Xe)?.[0], i = n ? e + n.length : e;
  return i === t.length || i > e && /\s/u.test(t[i]);
}, ln = (t, e, n) => {
  const i = e + n.length, s = t.slice(e, i);
  return Gt(s, n) && an(t, i);
}, cn = (t, e) => {
  const n = [];
  let i = 0;
  for (const s of t.matchAll(/\bdoi:\s*/gi)) {
    const r = s.index + s[0].length, a = r + e.name.length;
    r < i || !ln(t, r, e.name) || (n.push({ text: t.slice(i, r) }), n.push({ text: t.slice(r, a), href: e.href }), i = a);
  }
  return [...n, { text: t.slice(i) }].filter((s) => s.text);
}, fn = (t, e) => {
  const n = C(e);
  return n ? cn(t, n) : [{ text: t }];
}, dn = /(https?:\/\/[^\s<>"']+)/gi, un = /[.,;:!?]+$/, Ct = { ")": "(", "]": "[", "}": "{" };
function Kn(t, e) {
  return t.split(dn).flatMap((n, i) => {
    if (i % 2 === 0) return fn(n, e);
    let s = n.replace(un, "");
    for (let r = s[s.length - 1]; r && Ct[r] && !(s.split(r).length <= s.split(Ct[r]).length); r = s[s.length - 1]) s = s.slice(0, -1);
    try {
      const r = new URL(s);
      if (["http:", "https:"].includes(r.protocol) && r.hostname) return [{ text: s, href: on(s, e) ?? s }, { text: n.slice(s.length) }];
    } catch {
    }
    return [{ text: n }];
  });
}
const Kt = { book: ["bk.", "bks.", "book", "books"], chapter: ["chap.", "chaps.", "chapter", "chapters"], column: ["col.", "cols.", "column", "columns"], figure: ["fig.", "figs.", "figure", "figures"], folio: ["fol.", "fols.", "folio", "folios"], issue: ["no.", "nos.", "number", "numbers"], line: ["l.", "ll.", "line", "lines"], note: ["n.", "nn.", "note", "notes"], opus: ["op.", "opp.", "opus", "opera"], page: ["p.", "pp.", "page", "pages"], paragraph: ["para.", "paras.", "paragraph", "paragraphs", "\xB6\xB6", "\xB6"], part: ["pt.", "pts.", "part", "parts"], section: ["sec.", "secs.", "section", "sections", "\xA7\xA7", "\xA7"], "sub-verbo": ["s.v.", "s.vv.", "sub verbo", "sub verbis"], verse: ["v.", "vv.", "verse", "verses"], volume: ["vol.", "vols.", "volume", "volumes"] }, qt = new Map(Object.entries(Kt).flatMap(([t, e]) => e.map((n) => [n, t]))), pn = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Vt = new RegExp(`^(${[...qt.keys()].sort((t, e) => e.length - t.length).map(pn).join("|")})(?=\\s|\\d|$)\\s*`, "i");
function hn(t, e) {
  const n = t.replace(/\s+/g, " ").trim();
  if (e) return { locator: n, label: e };
  const i = Vt.exec(n), s = i && n.slice(i[0].length);
  return s ? { locator: s, label: qt.get(i[1].toLowerCase()) } : { locator: n, label: "page" };
}
function qn(t, e, n, i) {
  if (!n) return e ? "" : t;
  const s = hn(n, i), r = s.label === "page" ? s.locator : gn(n, i);
  return e ? `(${r})` : t.endsWith(")") ? `${t.slice(0, -1)} ${r})` : `${t} ${r}`;
}
function gn(t, e) {
  const n = t.replace(/\s+/g, " ").trim();
  return !e || e === "page" || Vt.test(n) ? n : `${Kt[e]?.[0] ?? e} ${n}`;
}
const L = /^(?:\[(\d{1,3})\]|\((\d{1,3})\)|(\d{1,3})[.)])\s+/, mn = /https?:\/\/[^\s<>"[\]{}]+|(?<![\p{L}\p{N}_])(?:10\.\d{4,9}\/|arxiv[:.\s/]+)(?:[^\s<>"[\]{}]|(?<=-)[ \t]*\r?\n[ \t]*(?=\S))+/giu, I = /\b(?:19|20)\d{2}[a-z]?\b/i, z = (t) => t.normalize("NFKC").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').toLowerCase();
function Tt(t) {
  return /[^\x00-\x7f]/.test(t) ? (t.match(/\p{ASCII}+|\P{ASCII}/gu) ?? []).map((e) => e.charCodeAt(0) < 128 ? e.toLowerCase() : /[ª²³¹ºʰʱʲʳʴʵʶʷʸˠˡˢˣˤჼᴬᴭᴮᴰᴱᴲᴳᴴᴵᴶᴷᴸᴹᴺᴼᴽᴾᴿᵀᵁᵂᵃᵄᵅᵆᵇᵈᵉᵊᵋᵌᵍᵏᵐᵑᵒᵓᵔᵕᵖᵗᵘᵙᵚᵛᵜᵝᵞᵟᵠᵡᵸᶛᶜᶝᶞᶟᶠᶡᶢᶣᶤᶥᶦᶧᶨᶩᶪᶫᶬᶭᶮᶯᶰᶱᶲᶳᶴᶵᶶᶷᶸᶹᶺᶻᶼᶽᶾᶿ⁰ⁱ⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿ℠™ⱽⵯ㆒㆓㆔㆕㆖㆗㆘㆙㆚㆛㆜㆝㆞㆟ꚜꚝꝰꟲꟳꟴꟸꟹꭜꭝꭞꭟꭩ𐞁𐞂𐞃𐞄𐞅𐞇𐞈𐞉𐞊𐞋𐞌𐞍𐞎𐞏𐞐𐞑𐞒𐞓𐞔𐞕𐞖𐞗𐞘𐞙𐞚𐞛𐞜𐞝𐞞𐞟𐞠𐞡𐞢𐞣𐞤𐞥𐞦𐞧𐞨𐞩𐞪𐞫𐞬𐞭𐞮𐞯𐞰𐞲𐞳𐞴𐞵𐞶𐞷𐞸𐞹𐞺𞀰𞀱𞀲𞀳𞀴𞀵𞀶𞀷𞀸𞀹𞀺𞀻𞀼𞀽𞀾𞀿𞁀𞁁𞁂𞁃𞁄𞁅𞁆𞁇𞁈𞁉𞁊𞁋𞁌𞁍𞁎𞁏𞁐𞁫𞁬𞁭🅪🅫🅬]/u.test(e) ? `<sup>${z(e)}</sup>` : /[ᵢᵣᵤᵥᵦᵧᵨᵩᵪ₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₔₕₖₗₘₙₚₛₜⱼ𞁑𞁒𞁓𞁔𞁕𞁖𞁗𞁘𞁙𞁚𞁛𞁜𞁝𞁞𞁟𞁠𞁡𞁢𞁣𞁤𞁥𞁦𞁧𞁨𞁩𞁪]/u.test(e) ? `<sub>${z(e)}</sub>` : z(e)).join("").replace(/<\/sup><sup>/g, "").replace(/<\/sub><sub>/g, "") : t.toLowerCase();
}
function dt(t) {
  if (t.nodeType === 3) return [{ text: t.textContent || "" }];
  if (t.nodeType !== 1) return [];
  const e = t, n = e.tagName.toLowerCase();
  if (n === "script" || n === "style") return [];
  if (n === "code" || n === "pre") return [{ literal: `\u27E6code:${e.textContent || ""}\u27E7` }];
  if (e.hasAttribute("data-citation")) return [];
  if (e.hasAttribute("data-latex")) return [{ literal: `\u27E6math:${e.getAttribute("data-latex")}\u27E7` }];
  if (n === "br") return [{ text: `
` }];
  const i = Array.from(e.childNodes).flatMap(dt);
  if (n === "a" && e.hasAttribute("href")) {
    const s = e.getAttribute("href"), r = (o) => o.replace(/^(https?:\/\/)www\.doi\.org(?=[:/])/i, "$1doi.org"), a = i.every((o) => "text" in o) ? C(r(i.map((o) => o.text).join(""))) : null;
    return a ? [...i.map((o) => ({ ...o, identifierLabel: true })), { identifier: a.name }, { link: s }] : [...i, { link: s }];
  }
  return n === "sup" || n === "sub" ? [{ text: `<${n}>` }, ...i, { text: `</${n}>` }] : /^(?:p|h[1-6]|div|li)$/.test(n) ? [...i, { text: "\u2029" }] : /^(?:a|strong|b|em|i|span|u)$/.test(n) ? i : [{ text: `<${n}>` }, ...i, { text: `</${n}>` }];
}
const B = (t) => t.replace(/(10\.\d{4,9}\/[^\s]+-)[ \t]*\r?\n[ \t]*(?=\S)/gi, "$1").replace(/([\p{L}]{2})[-‐‑][ \t]*\r?\n[ \t]*(?=[\p{L}]{2})/gu, "$1").replace(/[ \t\r\n]+/g, " ");
function xn(t, e, n) {
  const i = new Array(n.length), s = (f) => t[f] === " " || t[f] === "	";
  let r = 0, a = 0, o = 0, l = 0;
  for (const f of n.map((u, g) => g).sort((u, g) => n[u] - n[g])) {
    const u = n[f];
    for (; r < e.length && e[r].start < u && e[r].end <= u; r++) a += B(t.slice(o, e[r].start)).length + e[r].end - e[r].start, o = l = e[r].end;
    const g = r < e.length ? Math.min(u, e[r].start) : u, p = r < e.length ? e[r].start : t.length;
    let m = o;
    for (; l < g; l++) {
      if (l === o || !s(l) || s(l - 1) || t[l - 1] === "\r" || t[l - 1] === `
`) continue;
      let y = l;
      for (; y < p && s(y); ) y++;
      (y === p || t[y] !== "\r" && t[y] !== `
`) && (m = l);
    }
    a += B(t.slice(o, m)).length, o = m, i[f] = a + B(t.slice(o, g)).length + u - g;
  }
  return i;
}
function K(t, e) {
  const n = [], i = [], s = [];
  let r = "";
  const a = [];
  let o = "";
  for (const d of dt(t)) if ("text" in d) {
    d.identifierLabel || s.push({ start: r.length, textStart: o.length, raw: d.text }), r += d.identifierLabel ? " ".repeat(d.text.length) : d.text;
    const x = Tt(d.text);
    d.identifierLabel && a.push({ start: o.length, end: o.length + x.length }), o += x;
  } else if ("literal" in d) a.push({ start: o.length, end: o.length + d.literal.length }), o += d.literal, r += " ".repeat(d.literal.length);
  else if ("link" in d) {
    const x = { value: d.link, boundary: "link", offset: o.length };
    n.push(x), i.push(x);
  } else i.push({ value: d.identifier, boundary: "field", offset: o.length });
  let l = 0;
  for (const d of r.matchAll(mn)) {
    for (; !(s[l].start <= d.index && d.index < s[l].start + s[l].raw.length); ) l++;
    const x = s[l];
    i.push({ value: d[0], boundary: "prose", offset: x.textStart + Tt(x.raw.slice(0, d.index - x.start)).length });
  }
  const f = (d) => {
    let x = "", $ = 0;
    for (const w of a) {
      if (w.start >= d.length) break;
      x += B(d.slice($, w.start)), x += d.slice(w.start, w.end), $ = Math.min(w.end, d.length);
    }
    return x + B(d.slice($));
  }, u = xn(o, a, [...a.flatMap((d) => [d.start, d.end]), ...i.map((d) => d.offset)]);
  i.forEach((d, x) => {
    d.offset = u[2 * a.length + x];
  }), o = f(o);
  let g = "", p = "", m = 0;
  a.forEach((d, x) => {
    const $ = u[2 * x], w = u[2 * x + 1];
    g += o.slice(m, $) + " ".repeat(w - $), p += " ".repeat($ - m) + "\0".repeat(w - $), m = w;
  }), g += o.slice(m), p += " ".repeat(o.length - m);
  const y = o.match(/^[ \u2029]*/)?.[0].length || 0;
  o = o.replace(/^[ \u2029]+|[ \u2029]+$/g, ""), g = g.slice(y, y + o.length), p = p.slice(y, y + o.length);
  for (const d of i) d.offset = Math.min(o.length, d.offset - y);
  return { element: t, number: e, links: n, identifierValues: i, text: o, identityText: g, literalMask: p, raw: t.textContent || "" };
}
function Q(t, e) {
  let n;
  const i = { element: t, number: e, raw: t.textContent || "" };
  for (const s of ["text", "identityText", "literalMask", "links", "identifierValues"]) Object.defineProperty(i, s, { configurable: true, enumerable: true, get: () => (n ??= K(t, e))[s], set: (r) => Object.defineProperty(i, s, { value: r, writable: true, configurable: true, enumerable: true }) });
  return i;
}
const bn = /references?|bibliography|workscited|literaturecited/i, yn = (t) => bn.test(t.raw.normalize("NFKC").replace(/[\s\-‐‑]+/g, ""));
function ut(t) {
  return Array.from(t.children).flatMap((e) => {
    const n = e.tagName.toLowerCase();
    if (n === "pre" || n === "table") return [Q(e)];
    if (n === "ol" || n === "ul") {
      let i = Number(e.getAttribute("start") || 1);
      return Array.from(e.children).filter((s) => s.tagName === "LI").map((s) => {
        s.hasAttribute("value") && (i = Number(s.getAttribute("value")));
        const r = Q(s, n === "ol" ? i++ : void 0);
        if (r.number !== void 0 && r.number > 999) {
          const a = `${r.number}. `;
          r.text = a + r.text, r.identityText = a + r.identityText, r.literalMask = " ".repeat(a.length) + r.literalMask, r.raw = a + r.raw, r.identifierValues.forEach((o) => {
            o.offset += a.length;
          }), r.number = void 0;
        }
        return r;
      });
    }
    return n === "div" && e.children.length && !e.hasAttribute("data-latex") ? ut(e) : [Q(e)];
  });
}
function T(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of t) {
    let i = n.value;
    if (n.boundary === "field") {
      const s = C(i);
      s && W(e, s.name);
      continue;
    }
    if (!(n.boundary === "link" && !/^https?:\/\//i.test(i)) && (n.boundary === "prose" && (i = i.replace(/(10\.\d{4,9}\/[^\s]+-)[ \t]*\r?\n[ \t]*(?=\S)/gi, "$1")), !/\p{Cc}/u.test(i))) {
      i = i.replace(/https?:\/\/[^\s<>"[\]{}]+/gi, (s) => {
        try {
          const r = new URL(s);
          if (["doi.org", "dx.doi.org", "www.doi.org"].includes(r.hostname.toLowerCase())) {
            const a = s.replace(/^(https?:\/\/)www\.doi\.org(?=[:/])/i, "$1doi.org"), o = C(n.boundary === "link" ? a : a.replace(/[.,;:]+$/g, ""));
            return o && W(e, o.name), "";
          }
          if (["arxiv.org", "www.arxiv.org", "export.arxiv.org"].includes(r.hostname.toLowerCase())) return `arxiv:${decodeURIComponent(r.pathname).replace(/^\/(?:abs|pdf)\//, "").replace(/\.pdf$/, "")}`;
        } catch {
        }
        return "";
      });
      for (const s of i.matchAll(/(?<![\p{L}\p{N}_])10\.\d{4,9}\/[^\s<>"[\]{}]+/giu)) {
        let r = s[0].replace(/[.,;:]+$/g, "");
        for (; r.endsWith(")") && r.split(")").length > r.split("(").length; ) r = r.slice(0, -1);
        W(e, r);
      }
      for (const s of i.matchAll(/(?:arxiv[:.\s/]+|arxiv\.org\/(?:abs|pdf)\/)((?:\d{4}\.\d{4,5}|[a-z-]+(?:\.[a-z-]+)?\/\d{7})(?:v\d+)?)(?![\w])/gi)) e.add(`arxiv:${s[1].toLowerCase()}`);
    }
  }
  return e;
}
function W(t, e) {
  const n = et(e);
  t.add(n.startsWith("10.48550/arxiv.") ? `arxiv:${n.slice(15)}` : `doi:${n}`);
}
function pt(t) {
  const e = T([{ value: ne(t), boundary: "link" }]), n = ie(t), i = C(n);
  if (i) W(e, i.name);
  else if (/^\s*arxiv[:.\s/]/i.test(n)) for (const s of T([{ value: n, boundary: "prose" }])) e.add(s);
  return e;
}
function ht(t) {
  const e = lt(it(t, "title"), { async: false });
  if (typeof e != "string") return { text: "", literalMask: "" };
  const n = V(e), i = Array.from(n.body.children).map((f) => K(f)), s = i.map((f) => f.text).join("\u2029"), r = i.map((f) => f.literalMask).join(" "), a = S(s, s, r).replace(/[.!?]+$/, ""), o = a.trim(), l = a.length - a.trimStart().length;
  return { text: o, literalMask: S(r, s, r).slice(l, l + o.length) };
}
function S(t, e = t, n = "") {
  const i = [];
  for (const s of e.matchAll(/[‐‑]/gu)) {
    const r = s.index;
    n[r] !== "\0" && i.push({ start: r, end: r + 1, value: t[r] === "\0" ? "\0" : "-" });
  }
  for (const s of e.matchAll(/([\p{L}]{2})[-‐‑](?=[\p{L}]{2})/gu)) {
    const r = s.index + s[1].length;
    n[r] !== "\0" && i.push({ start: r, end: r + 1, value: "" });
  }
  for (const s of e.matchAll(/(?<=\d)[ \t]*(–)[ \t]*(?=\d)|(?<=[\p{L}]{2})[ \t]*(\/)[ \t]*(?=[\p{L}]{2})/gu)) {
    const r = s.index, a = r + s[0].length;
    if (n.slice(r, a).includes("\0")) continue;
    const o = r + s[0].indexOf(s[1] || s[2]);
    i.push({ start: r, end: a, value: t.slice(o, o + 1) });
  }
  for (const s of i.sort((r, a) => a.start - r.start)) t = t.slice(0, s.start) + s.value + t.slice(s.end);
  return t;
}
function gt(t) {
  const e = ft(J(t.author || "")[0] || "");
  return S(z(e.family));
}
function q(t) {
  t = t.normalize("NFKD").replace(/(?<=\p{Script=Latin})[ \t]+(?=[\u0300-\u036f])/gu, "");
  let e = false, n = "";
  for (const i of t) /\p{M}/u.test(i) ? e || (n += i) : (n += i, e = /\p{Script=Latin}/u.test(i));
  return n.normalize("NFC");
}
function Zt(t) {
  return q(t).match(/\p{L}[\p{L}\p{M}]*(?:['’−-]\p{L}[\p{L}\p{M}]*)*/gu) || [];
}
function kn(t, e = pt(t)) {
  const n = ht(t), i = J(t.author || "")[0] || "", s = ft(i);
  return { ids: e, title: n.text, titleMask: n.literalMask, organization: I.test(i) && s.family === i && !s.given ? S(z(i)) : "", family: Zt(gt(t)), year: (t.date_of_publication || "").match(I)?.[0].toLowerCase() };
}
function wn(t, e, n) {
  const { ids: i, title: s } = n;
  if (e.size > 1 || i.size > 1) return false;
  const r = S(t.text, t.text, t.literalMask), a = S(t.identityText, t.text, t.literalMask), o = S(t.literalMask, t.text, t.literalMask);
  return e.size && i.size ? [...e][0] === [...i][0] && $n(r, n, a, o) : mt(r, s, a, o, n.titleMask).some(([l, f]) => nt(n, l, f));
}
function mt(t, e, n = t, i = "", s = "") {
  if (!e) return [];
  const r = [], a = [...i.matchAll(/\0+/g)], o = e.split("").map((l, f) => l === " " && s[f] !== "\0" ? "[ \u2029]+" : l.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("");
  for (const l of t.matchAll(new RegExp(o, "g"))) {
    if (a.some((m) => m.index < l.index + l[0].length && l.index < m.index + m[0].length && !(l.index <= m.index && m.index + m[0].length <= l.index + l[0].length))) continue;
    const f = t.slice(0, l.index).replace(/ +$/, ""), u = t.slice(l.index + l[0].length).replace(/^ +/, ""), g = f.slice(-1), p = (g === '"' || g === "'") && u.startsWith(`,${g}`);
    (!f || /[.!?'"()\u2029]$/.test(f)) && (!u || /^[.!?'"()\u2029]/.test(u) || p) && r.push([n.slice(0, l.index).replace(/ +$/, ""), n.slice(l.index + l[0].length).replace(/^ +/, "")]);
  }
  return r;
}
function It(t) {
  const e = [...t.matchAll(/\b(?:pp?|pages?)\.?\s*\d+(?:\s*[-‐‑‒–—−]\s*\d+)?/gi)];
  return [...t.matchAll(new RegExp(I.source, "gi"))].find((n) => {
    const i = n.index, s = i + n[0].length;
    return !e.some((r) => r.index <= i && i < r.index + r[0].length) && !/\d\s*[-‐‑‒–—−]\s*$/.test(t.slice(0, i)) && !/^\s*[-‐‑‒–—−]\s*\d/.test(t.slice(s));
  });
}
function nt(t, e, n, i = true) {
  let s = e;
  if (t.organization && (!e.startsWith(t.organization) || (s = e.slice(t.organization.length).replace(/^[ .()'"\u2029]+|[ .()'"\u2029]+$/g, ""), s && !new RegExp(`^(?:${I.source})$`, "i").test(s)))) return false;
  const r = It(s), a = r || It(n);
  if (i && (!t.year || !a) || t.year && a && a[0].toLowerCase() !== t.year || r && /[\p{L}\p{N}]/u.test(s.slice(r.index + r[0].length))) return false;
  if (t.organization) return true;
  const o = Zt(e);
  return !t.family.length || !o.length ? !i : o.some((l, f) => t.family.every((u, g) => o[f + g] === u));
}
function $n(t, e, n, i) {
  const s = mt(t, e.title, n, i, e.titleMask);
  if (s.length) return s.some(([g, p]) => nt(e, g, p, false));
  const r = t.match(/^(.*?)(?:\(?(?:19|20)\d{2}[a-z]?\)?\.)[ \u2029]+(.+)$/s), a = t.indexOf(". ");
  if (!r && a < 0) return true;
  const o = r ? r[1] : t.slice(0, a), l = r ? t.slice(r[1].length) : t.slice(a + 2), u = (r ? r[2] : l).replace(/https?:\/\/\S+/gi, "").replace(/10\.\d{4,9}\/[^\s<>"[\]{}]+/gi, "").replace(/arxiv[:.\s/]+(?:\d{4}\.\d{4,5}|[a-z-]+(?:\.[a-z-]+)?\/\d{7})(?:v\d+)?/gi, "").replace(/\bdoi\s*:/gi, "");
  return e.title && /\p{L}/u.test(u) ? false : nt(e, o, l, false);
}
function vn(t) {
  return t.every((e) => e.work_id && e.work_id === t[0].work_id);
}
function An(t) {
  if (t.length < 2) return true;
  const e = new Set(t.flatMap((r) => [...pt(r)])), n = new Set(t.filter((r) => it(r, "title")).map((r) => JSON.stringify(ht(r)))), i = new Set(t.flatMap((r) => (r.date_of_publication || "").match(I)?.[0].toLowerCase() || [])), s = new Set(t.filter((r) => r.author).map(gt));
  return e.size <= 1 && n.size <= 1 && i.size <= 1 && s.size <= 1;
}
function En(t, e) {
  const n = t.map((s) => T(s.identifierValues));
  if (new Set(n.flatMap((s) => [...s])).size > 1) return false;
  if (new Set(t.map((s) => s.text)).size === 1) return true;
  const i = ht(e);
  return !!i.text && t.every((s) => mt(S(s.text, s.text, s.literalMask), i.text, S(s.identityText, s.text, s.literalMask), S(s.literalMask, s.text, s.literalMask), i.literalMask).length > 0) && n[0].size === 1 && n.every((s) => s.size === 1 && [...s][0] === [...n[0]][0]);
}
const Mn = /* @__PURE__ */ new Set(["and", "et", "al", "de", "del", "der", "van", "von", "da", "di", "du", "la", "le"]);
function O(t) {
  const e = t.match(/\p{L}+/gu) || [];
  return e.length > 0 && e.every((n) => /^\p{Lu}/u.test(n) || Mn.has(n));
}
function D(t) {
  const e = t.replace(/\s+/g, " ").trim().match(/^(.+?)\s+(?:\((?:19|20)\d{2}[a-z]?\)\.|(?:19|20)\d{2}[a-z]?\.)\s+\S/);
  return !!e && O(e[1]);
}
function Sn(t, e) {
  const n = q(t.raw).trim(), i = e.text.indexOf(". ");
  return !t.literalMask.includes("\0") && !e.literalMask.slice(0, i < 0 ? void 0 : i).includes("\0") && n.endsWith(",") && O(n) && !I.test(n) && xt(q(e.raw)) ? true : /^\s*(?:19|20)\d{2}[a-z]?[.)]/.test(e.raw) && O(t.raw) || D(t.raw) && !D(e.raw) && !/[.!?]$/.test(t.raw.trimEnd()) && /^\s*[a-z]/.test(e.raw);
}
function Ln(t) {
  t = t.replace(/[ \t]+/g, " ");
  const e = t.match(/^\s*([^.\n]+)\.\s+[^.\n]+\.\s+[^.;:\n\d]+\s+(?:19|20)\d{2}\s*;\s*\d+(?:\([^()\n]+\))?\s*:\s*\d+(?:[–-]\d+)?\.\s*$/);
  return !!e && O(q(e[1]));
}
function Nn(t) {
  const e = [], n = [], i = { "(": ")", "[": "]", "{": "}", "\u201C": "\u201D", "\u2018": "\u2019" };
  for (let s = 0; s < t.length; s++) {
    const r = t[s];
    if (!(/[’']/.test(r) && /[\p{L}\p{N}]/u.test(t[s - 1] || "") && /[\p{L}\p{N}]/u.test(t[s + 1] || "")) && (e[e.length - 1] === r ? e.pop() : ['"', "'", "\u201D", "\u2019"].includes(e[e.length - 1] || "") || (i[r] ? e.push(i[r]) : (r === '"' || r === "'") && e.push(r)), r === "." && e.length === 0)) {
      let a = s + 1;
      for (; a < t.length && /[ \t]/.test(t[a]); ) a++;
      a > s + 1 && n.push(a);
    }
  }
  return n;
}
function _n(t) {
  const e = /(?<=\S)\s+(?=\[\d{1,3}\]\s+)/g, n = Array.from(t.text.matchAll(e), (o) => o.index + o[0].length), i = [0, ...n.filter((o) => L.test(t.identityText.slice(o)))], s = /* @__PURE__ */ new Map([[0, 0]]), r = Array.from(t.raw.matchAll(e), (o) => o.index + o[0].length);
  i.length > 1 && r.length === n.length && n.forEach((o, l) => {
    i.includes(o) && s.set(o, r[l]);
  });
  const a = t.element.ownerDocument.createElement("p");
  if (a.textContent = t.raw, i.length === 1 && t.number === void 0 && !L.test(t.text) && !t.literalMask.includes("\0") && !/<\/?(?:sup|sub)>/.test(t.text) && K(a).text === t.text) {
    let o = 0;
    for (const l of Nn(t.raw)) {
      if (![t.raw.slice(o, l), t.raw.slice(l)].every(Ln)) continue;
      a.textContent = t.raw.slice(0, l);
      let u = K(a).text.length;
      for (; /[ \u2029]/.test(t.text[u] || "") && u < t.text.length; ) u++;
      i.push(u), s.set(u, l), o = l;
    }
  }
  return i.map((o, l) => {
    const f = i[l + 1] ?? t.text.length + 1, u = t.text.slice(o, f).trimEnd(), g = s.size > 1 ? t.raw.slice(s.get(o), s.get(i[l + 1])) : t.raw, p = s.get(o);
    return { text: u, identityText: t.identityText.slice(o, o + u.length), literalMask: t.literalMask.slice(o, o + u.length), raw: g, rawStart: p === void 0 ? null : (t.rawOffset ?? 0) + p, identifierValues: t.identifierValues.filter((m) => m.offset >= o && m.offset < f).map(({ value: m, boundary: y }) => ({ value: m, boundary: y })) };
  });
}
function xt(t) {
  const e = t.replace(L, "").trim();
  if (/^(?:https?:\/\/|(?:doi:\s*)?10\.\d{4,9}\/)/i.test(e) || D(e)) return true;
  const n = e.indexOf(". ");
  return n >= 0 && O(e.slice(0, n)) && (T([{ value: e.slice(n + 2), boundary: "prose" }]).size > 0 || /\b(?:19|20)\d{2}\s*;\s*\d/.test(e.slice(n + 2)));
}
function Yt(t, e, n) {
  const i = (p) => {
    const m = p.element.cloneNode(true);
    for (const d of m.querySelectorAll("a[href]")) {
      const x = d.getAttribute("href");
      T([{ value: x, boundary: "link" }]).size && (d.textContent = "");
    }
    const y = { text: "", links: [] };
    for (const d of dt(m)) "link" in d && T([{ value: d.link, boundary: "link" }]).size ? y.links.push(y.text.length) : y.text += "text" in d ? d.text : "identifier" in d ? d.identifier : "literal" in d ? "\0" : " ";
    return y;
  };
  let s = i(t);
  const r = s.text.lastIndexOf(e);
  if (r < 0) return false;
  const a = r + e.length, o = s.text.slice(a).trim().replace(/^:\s*/, ""), l = s.links.find((p) => p >= a);
  let f = a + s.text.slice(a).match(/^[ \t\r\n]*:?[ \t\r\n]*/)[0].length;
  if (!o && l === void 0) {
    if (!n) return false;
    s = i(n), f = s.text.search(/\S/), s.links.length && (f = f < 0 ? s.links[0] : Math.min(f, s.links[0]));
  } else l !== void 0 && (f = Math.min(f, l));
  if (f < 0) return false;
  const u = s.text.slice(f).split(/\r?\n[ \t]*\r?\n|\u2029/)[0], g = [0, ...Array.from(u.matchAll(/(?<=\S)\s+(?=\[\d{1,3}\]\s+)/g), (p) => p.index + p[0].length), u.length];
  return g.slice(0, -1).some((p, m) => {
    const y = g[m + 1], x = u.slice(p, y).trimStart().replace(L, "").trim().replace(/^[-*+]\s*/, "");
    if (xt(x)) return true;
    const $ = (N) => N >= f + p && (N < f + y || m === g.length - 2 && N === f + y);
    if (!x.replace(/[.,;\s]/g, "") && s.links.some($)) return true;
    const w = x.indexOf(". ");
    return w >= 0 && O(x.slice(0, w)) && /(?:^|[.;]\s+)(?:19|20)\d{2}[a-z]?[.;](?:\s|$)/i.test(x.slice(w + 2));
  });
}
function Cn(t, e) {
  const n = (r) => r.number ?? Number(r.text.match(L)?.slice(1).find(Boolean) || 0), i = t.map(n).filter(Boolean), s = e.find((r) => n(r));
  return !!i.length && !!s && n(s) > Math.max(...i) && xt(s.raw) || t.some((r) => D(r.raw)) && e.some((r) => D(r.raw));
}
const bt = /(?<![A-Za-z])(References|REFERENCES|Bibliography|BIBLIOGRAPHY|Works\s+Cited|WORKS\s+CITED|Literature\s+Cited|LITERATURE\s+CITED)/g;
function Vn(t) {
  const e = t.normalize("NFKC").replace(/\s+/g, " ").trim();
  return Z.test(e) || e.search(bt) >= 0;
}
function Ot(t, e) {
  e = new Map([...e].filter(([, c]) => c.content_kind !== "as_printed_citation_group" && (!te(c) || ee(c)) && c.binding_state !== "unmanaged"));
  const n = ut(t), i = /* @__PURE__ */ new Map(), s = (c) => (i.has(c) || i.set(c, pt(e.get(c))), i.get(c)), r = /* @__PURE__ */ new Map(), a = (c) => (r.has(c) || r.set(c, kn(e.get(c), s(c))), r.get(c));
  let o = n.findIndex((c) => c.element.tagName !== "PRE" && c.number === void 0 && yn(c) && Z.test(c.text));
  if (o < 0) for (let c = n.length - 1; c >= 0; c--) {
    const h = n[c];
    if (h.element.tagName === "PRE" || h.number !== void 0) continue;
    const b = [...h.raw.matchAll(bt)].pop();
    if (!b || !Yt(h, b[0], n[c + 1])) continue;
    const k = h.text.lastIndexOf(b[0].toLowerCase()) + b[0].length;
    if (k < b[0].length) continue;
    const M = { ...h, text: h.text.slice(k).trimStart(), raw: h.raw.slice(b.index + b[0].length), rawOffset: b.index + b[0].length }, A = h.text.length - M.text.length;
    M.identityText = h.identityText.slice(A), M.literalMask = h.literalMask.slice(A), M.identifierValues = h.identifierValues.filter((E) => E.offset >= A).map((E) => ({ ...E, offset: E.offset - A })), M.links = h.links.filter((E) => E.offset >= A).map((E) => ({ ...E, offset: E.offset - A })), n.splice(c + 1, 0, M), o = c;
    break;
  }
  let l = n.length;
  for (let c = n.length - 1; o >= 0 && c > o; c--) {
    const h = n[c], b = Pt.test(h.text) || /^[A-Z](?:\.\d+)?\s+[A-Za-z]{2,}/.test(h.raw);
    !/^H[1-6]$/.test(h.element.tagName) || !b || !/^append(?:ix|ices)\b/i.test(h.text) && Cn(n.slice(o + 1, c), n.slice(c + 1, l)) || (l = c);
  }
  const f = [];
  if (o >= 0) for (const c of n.slice(o + 1, l)) {
    if (!c.text) continue;
    const h = _n(c);
    for (const { text: b, identityText: k, literalMask: M, raw: A, rawStart: E, identifierValues: yt } of h) {
      let v = b.match(L);
      v?.[3] && b[v[3].length] === "." && c.number === void 0 && f.length && k.startsWith(v[0]) && Dt(f[f.length - 1].identityText, v[3]) && (v = null);
      const X = c.number ?? (v ? Number(v[1] || v[2] || v[3]) : void 0), kt = v ? b.slice(v[0].length) : b, wt = v ? k.slice(v[0].length) : k, $t = v ? M.slice(v[0].length) : M;
      X === void 0 && f.length && (f.some((Xt) => Xt.printedNumber !== void 0) || Sn(f[f.length - 1], { ...c, raw: A })) ? (f[f.length - 1].text += `\u2029${kt}`, f[f.length - 1].identityText += `\u2029${wt}`, f[f.length - 1].literalMask += ` ${$t}`, f[f.length - 1].raw += `

${A}`, f[f.length - 1].identifierValues.push(...yt)) : f.push({ element: c.element, rawStart: E, text: kt, identityText: wt, literalMask: $t, raw: A, identifierValues: yt, number: X || 0, printedNumber: X });
    }
  }
  const u = f.flatMap((c) => c.printedNumber === void 0 ? [] : [c.printedNumber]);
  let g = Math.max(0, ...u) + 1;
  for (const c of f) c.printedNumber === void 0 && (c.number = g++);
  const p = u.every((c) => c > 0 && Number.isSafeInteger(c)) && new Set(u).size === u.length, m = f.map((c) => T(c.identifierValues)), y = /* @__PURE__ */ new Map();
  f.forEach((c, h) => {
    const b = c.raw.replace(L, "").replace(/\s+/g, " ").trim();
    y.has(b) || y.set(b, []), y.get(b).push(h);
  });
  const d = new Map([...e].map(([c, h]) => {
    if (!f.length) return [c, []];
    if (h.content_kind === "as_printed_reference") {
      if (!f.length) return [c, []];
      const k = (V(lt(h.raw_text || "", { async: false })).body.textContent || "").replace(L, "").replace(/\s+/g, " ").trim(), M = h.printed_identity?.numeric_label, A = (y.get(k) ?? []).filter((E) => M === void 0 || f[E].printedNumber === M);
      return [c, A.length === 1 ? A : []];
    }
    return [c, f.flatMap((b, k) => wn(b, m[k], a(c)) ? [k] : [])];
  })), x = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Map();
  for (const [c, h] of d) for (const b of h) w.has(b) || w.set(b, []), w.get(b).push(e.get(c));
  const N = /* @__PURE__ */ new Map(), Jt = (c) => {
    if (!N.has(c)) {
      const h = w.get(c), b = h.map(tt);
      N.set(c, b.some(Boolean) ? !b.every((k) => k && k === b[0]) : !(vn(h) || An(h)));
    }
    return N.get(c);
  };
  for (const [c, h] of d) !p || !h.length || h.length > 1 && !En(h.map((b) => f[b]), e.get(c)) || h.some(Jt) || (x.set(c, f[h[0]].number), $.add(c));
  g = Math.max(0, ...f.map((c) => c.number), ...[...e.values()].flatMap((c) => c.content_kind === "as_printed_reference" && Number.isSafeInteger(c.printed_identity?.numeric_label) ? [c.printed_identity.numeric_label] : [])) + 1;
  for (const [c, h] of e) !x.has(c) && h.content_kind === "as_printed_reference" && Number.isSafeInteger(h.printed_identity?.numeric_label) && h.printed_identity.numeric_label > 0 && x.set(c, h.printed_identity.numeric_label);
  const F = new Tn(e, s, a);
  for (const c of x.keys()) F.add(c);
  for (const [c, h] of e) {
    if (x.has(c)) continue;
    const b = F.printedAlias(h);
    if (b !== void 0) x.set(c, x.get(b)), $.has(b) && $.add(c);
    else if (h.content_kind === "as_printed_reference" && Number.isSafeInteger(h.printed_identity?.numeric_label)) x.set(c, h.printed_identity.numeric_label);
    else {
      const k = F.workAlias(c);
      x.set(c, k !== void 0 ? x.get(k) : g++), k !== void 0 && $.has(k) && $.add(c);
    }
    F.add(c);
  }
  return { entries: f, sourceNumbers: x, matchedSources: $, hasBibliography: o >= 0, end: l < n.length ? n[l].element : null, blocks: o >= 0 ? n.slice(o, l).map((c) => c.element) : [] };
}
class Tn {
  constructor(e, n, i) {
    this.sources = e, this.identifiersOf = n, this.evidenceOf = i, this.order = new Map([...e.keys()].map((s, r) => [s, r]));
    for (const s of e.keys()) {
      const r = n(s);
      if (r.size === 1) for (const a of r) this.holders.set(a, (this.holders.get(a) ?? 0) + 1), e.get(s).work_id || this.unworkedHolders.set(a, (this.unworkedHolders.get(a) ?? 0) + 1);
    }
  }
  order;
  first = /* @__PURE__ */ new Map();
  holders = /* @__PURE__ */ new Map();
  unworkedHolders = /* @__PURE__ */ new Map();
  add(e) {
    const n = this.sources.get(e), i = tt(n);
    i && this.file(["printed", i], e), n.work_id && this.file(["work", n.work_id], e);
    const s = this.identity(e);
    if (s) for (let r = 0; r < 1 << s.fields.length; r++) {
      const a = s.fields.filter((o, l) => r & 1 << l);
      this.file(["any", s.id, r, a], e), n.work_id || this.file(["unworked", s.id, r, a], e);
    }
  }
  printedAlias(e) {
    const n = tt(e);
    return n ? this.first.get(JSON.stringify(["printed", n])) : void 0;
  }
  workAlias(e) {
    const n = this.sources.get(e), i = n.work_id ? [this.first.get(JSON.stringify(["work", n.work_id]))] : [], s = this.identity(e);
    if (s) {
      const r = s.fields.reduce((o, l, f) => l === null ? o : o | 1 << f, 0);
      let a = [[]];
      for (const o of s.fields.filter((l) => l !== null)) a = a.flatMap((l) => [[...l, o], [...l, null]]);
      for (const o of a) i.push(this.first.get(JSON.stringify([n.work_id ? "unworked" : "any", s.id, r, o])));
    }
    return i.reduce((r, a) => a !== void 0 && (r === void 0 || this.order.get(a) < this.order.get(r)) ? a : r, void 0);
  }
  identity(e) {
    const n = this.identifiersOf(e), i = n.size === 1 ? [...n][0] : void 0;
    if (i === void 0 || this.holders.get(i) < 2) return null;
    const s = this.sources.get(e);
    if (s.work_id && !this.unworkedHolders.get(i)) return null;
    const r = this.evidenceOf(e);
    return { id: i, fields: [it(s, "title") ? JSON.stringify([r.title, r.titleMask]) : null, r.year ?? null, s.author ? gt(s) : null] };
  }
  file(e, n) {
    const i = JSON.stringify(e), s = this.first.get(i);
    (s === void 0 || this.order.get(n) < this.order.get(s)) && this.first.set(i, n);
  }
}
function Zn(t, e) {
  const n = new DOMParser().parseFromString(lt(t, { async: false }), "text/html").body, i = Ot(n, e);
  if (!i.hasBibliography) return i;
  const s = new Map([...e].flatMap(([o, l]) => [o, ...(l.sections ?? []).map((f) => f.id)].map((f) => [f, o]))), r = /* @__PURE__ */ new Map();
  for (const o of n.querySelectorAll('a[href^="#"]')) {
    if (o.closest("code, pre, [data-latex]")) continue;
    const l = s.get(o.getAttribute("href").slice(1));
    l && !r.has(l) && r.set(l, e.get(l));
  }
  for (const [o, l] of e) r.has(o) || r.set(o, l);
  const a = [...e.keys()];
  return [...r.keys()].every((o, l) => o === a[l]) ? i : Ot(n, r);
}
function Yn(t) {
  const e = ut(t).filter((n) => !n.element.closest("pre, code, table, [data-bibliography], [data-footnotes]"));
  return e.flatMap((n, i) => {
    if (n.number !== void 0) return [];
    if (Z.test(n.text) || /^additional\s+references\s*:?$/i.test(n.text)) return [{ element: n.element, textOffset: 0 }];
    const s = [...n.raw.matchAll(bt)].pop();
    return s && Yt(n, s[0], e[i + 1]) ? [{ element: n.element, textOffset: s.index }] : [];
  });
}
export { jn as A, Gn as B, hn as C, Un as D, Z as E, G as P, zn as R, Zn as a, st as b, Kn as c, Re as d, C as e, et as f, Yn as g, Ot as h, Bn as i, Oe as j, we as k, gn as l, Ie as m, Fn as n, lt as o, Dn as p, qn as q, Pn as r, J as s, se as t, Vn as u, rt as v, Hn as w, on as x, Ve as y, Wn as z };
