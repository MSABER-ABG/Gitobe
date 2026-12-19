function U(e, t = "and") {
  return e.length <= 1 ? e[0] ?? "" : `${e.slice(0, -1).join(", ")} ${t} ${e[e.length - 1]}`;
}
const R = 1, D = 2, _ = 3, N = ["", " ", " | ", `
`], X = /* @__PURE__ */ new Set(["td", "th"]), Z = /* @__PURE__ */ new Set(["table", "thead", "tbody", "tfoot", "tr", "caption", "p", "div"]), w = ["\\\\([!-/:-@[-`{-~])", "\\$([-+\u2212](?:\\d+(?:[.,]\\d+)*)?|\\\\%|(?:[<>=]|\\\\(?:geq|leq|ge|le|pm|mp|times|neq|ne|approx|sim|lt|gt|cdot)(?![A-Za-z]))[ \\t]*(?:[-+\u2212]?\\d+(?:[.,]\\d+)*(?:\\\\%)?)?)\\$", "^[ \\t]*#{1,6}[ \\t]+"], F = new RegExp(["<(\\/?)(table|thead|tbody|tfoot|tr|td|th|caption|colgroup|col|sup|sub|br|span|p|div|i|b|em|strong|u|small|mark)\\b[^<>\\n]*>", "&(#[0-9]+|#[xX][0-9a-fA-F]+|[A-Za-z][A-Za-z0-9]*);", ...w].join("|"), "gim"), L = "(?:(?:amp|#0*38|#[xX]0*26);)*", C = `&${L}(#[0-9]+|#[xX][0-9a-fA-F]+|[A-Za-z][A-Za-z0-9]*);`, I = `(?:>|&${L}(?:gt|#0*62|#[xX]0*3e);)`, k = new RegExp(`/\\s*${I}$`, "i"), K = new RegExp([`(?:<|&${L}(?:lt|#0*60|#[xX]0*3c);)(\\/?)([A-Za-z][\\w:-]*)\\b(?:[^<>"']|"[^"]*"|'[^']*')*?${I}`, C, ...w].join("|"), "gim"), Y = new Set("table thead tbody tfoot tr td th caption colgroup col sup sub br span p div i b em strong u small mark a abbr address article aside audio blockquote body button cite code dd del details dl dt embed fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 head header hr html iframe img input label legend li link main nav object ol option pre s script section select source style summary svg textarea time title ul video".split(" "));
function G(e) {
  const t = e.toLowerCase(), n = t.replace(/^jats:/, "");
  return n === "italic" ? "em" : n === "bold" ? "strong" : /^(?:title|sec|h[1-6]|section|li|blockquote)$/.test(n) ? "p" : Y.has(n) ? n : t.startsWith("jats:") ? "span" : void 0;
}
const j = /[<&\\$#]/, H = { geq: "\u2265", ge: "\u2265", leq: "\u2264", le: "\u2264", pm: "\xB1", mp: "\u2213", times: "\xD7", neq: "\u2260", ne: "\u2260", approx: "\u2248", sim: "~", lt: "<", gt: ">", cdot: "\xB7" };
function W(e) {
  const t = /^\\([A-Za-z]+)[ \t]*/.exec(e);
  return (t ? H[t[1].toLowerCase()] + e.slice(t[0].length) : "<>=".includes(e[0]) ? e[0] + e.slice(1).replace(/^[ \t]+/, "") : e).replace(/\\%/g, "%");
}
const P = "0123456789+-\u2212\u2013=()", q = { sup: Object.fromEntries([...P].map((e, t) => [e, "\u2070\xB9\xB2\xB3\u2074\u2075\u2076\u2077\u2078\u2079\u207A\u207B\u207B\u207B\u207C\u207D\u207E"[t]])), sub: Object.fromEntries([...P].map((e, t) => [e, "\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089\u208A\u208B\u208B\u208B\u208C\u208D\u208E"[t]])) };
function O(e, t) {
  if (t[0] === "#") {
    const c = /^#x/i.test(t) ? parseInt(t.slice(2), 16) : parseInt(t.slice(1), 10);
    return c > 0 && c <= 1114111 ? String.fromCodePoint(c) : e;
  }
  if (typeof document > "u") return e;
  const n = document.createElement("textarea");
  return n.innerHTML = e, n.value;
}
function $(e, t) {
  const n = [], c = [], a = { bold: 0, italic: 0 };
  let o = 0, i = 0, x = false, d = false;
  const u = (s, f, p, b) => {
    const m = c[c.length - 1];
    if (!t) {
      n.push({ text: s, script: m, start: f, end: p, literal: b, brk: 0 });
      return;
    }
    for (let E = f; E < p; ) {
      for (; o + 1 < t.length && t[o].end <= E; ) o++;
      const A = t[o], g = b ? Math.min(p, A.end) : p;
      let S = A.highlighted;
      if (!b && !S) for (let T = o + 1; T < t.length && t[T].start < p; T++) S ||= t[T].highlighted;
      n.push({ text: b ? s.slice(E - f, g - f) : s, script: A.script ?? m, ...S ? { highlighted: true } : {}, ...a.bold || A.bold ? { bold: true } : {}, ...a.italic || A.italic ? { italic: true } : {}, start: E, end: g, literal: b, brk: 0 }), E = g;
    }
  }, l = (s, f, p, b) => {
    let m = s, E = f;
    if (!m.trim()) {
      m && n.length && (i = Math.max(i, m.includes(`
`) ? _ : R));
      return;
    }
    if (d) {
      const A = m.replace(/^[ \t]+/, "");
      b && (E += m.length - A.length), m = A, d = false;
    }
    n.length && i && n.push({ text: N[i], start: E, end: E, literal: false, brk: i }), i = 0, x = true, u(m, E, p, b);
  }, r = () => {
    const s = n[n.length - 1];
    if (s) {
      const f = s.text.replace(/[ \t]+$/, "");
      s.literal && (s.end -= s.text.length - f.length), s.text = f;
    }
    d = true;
  };
  let h = 0;
  for (const s of e.matchAll(t ? K : F)) {
    l(e.slice(h, s.index), h, s.index, true), h = s.index + s[0].length;
    const [f, p, b, m, E, A] = s, g = t && b ? G(b) : b?.toLowerCase(), S = [s.index, h];
    if (t && b && !g) l(f.replace(new RegExp(C, "gi"), (T, M) => O(`&${M};`, M)), ...S, false);
    else if (g && X.has(g)) r(), x && (i = Math.max(i, D));
    else if (g && Z.has(g)) r(), n.length && (i = _), x = false;
    else if (g === "br") n.length && (i = Math.max(i, R));
    else if (g === "sup" || g === "sub") {
      if (t && k.test(f)) continue;
      p ? c[c.length - 1] === g && c.pop() : c.push(g);
    } else if (t && (g === "b" || g === "strong" || g === "i" || g === "em")) {
      if (k.test(f)) continue;
      const T = g === "b" || g === "strong" ? "bold" : "italic";
      a[T] = Math.max(0, a[T] + (p ? -1 : 1));
    } else m ? l(O(t ? `&${m};` : f, m), ...S, false) : E ? l(E, ...S, false) : A && l(W(A), ...S, false);
  }
  return l(e.slice(h), h, e.length, true), n;
}
function z(e) {
  if (!j.test(e)) return e ? [{ text: e }] : [];
  const t = [];
  for (const n of $(e)) {
    const c = t[t.length - 1];
    c && c.script === n.script ? c.text += n.text : t.push(n.script ? { text: n.text, script: n.script } : { text: n.text });
  }
  return t;
}
function V(e) {
  const t = typeof e == "string" ? [{ text: e }] : e;
  if (!t.some((o) => j.test(o.text))) return t.map((o) => ({ ...o }));
  let n = "";
  const c = t.filter((o) => o.text).map((o) => {
    const i = n.length;
    return n += o.text, { ...o, start: i, end: n.length };
  }), a = [];
  for (const o of $(n, c)) {
    if (!o.text) continue;
    const { text: i, script: x, highlighted: d, bold: u, italic: l } = o, r = a[a.length - 1];
    r && r.script === x && r.highlighted === d && r.bold === u && r.italic === l ? r.text += i : a.push({ text: i, ...x ? { script: x } : {}, ...d ? { highlighted: d } : {}, ...u ? { bold: u } : {}, ...l ? { italic: l } : {} });
  }
  return a;
}
function J(e) {
  if (!j.test(e)) return { text: e, spans: Array.from({ length: e.length }, (o, i) => [i, i + 1]) };
  const t = $(e);
  let n = "";
  const c = [], a = (o, i, x) => {
    n += o, c.push(i.literal ? [i.start + x, i.start + x + 1] : [i.start, i.end]);
  };
  for (let o = 0; o < t.length; ) {
    const i = t[o].script, x = [];
    for (; o < t.length && t[o].script === i; ) x.push(t[o++]);
    const d = x.flatMap((s) => s.text.split("").map((f, p) => ({ char: f, piece: s, offset: p })));
    if (!i) {
      d.forEach(({ char: s, piece: f, offset: p }) => a(s, f, p));
      continue;
    }
    const u = d.map(({ char: s }) => s).join(""), l = u.length - u.trimStart().length, r = d.slice(l, l + u.trim().length), h = q[i];
    r.length && r.every(({ char: s }) => s in h) ? r.forEach(({ char: s, piece: f, offset: p }) => a(h[s], f, p)) : i === "sup" ? (r.length && a("^", r[0].piece, r[0].offset), r.forEach(({ char: s, piece: f, offset: p }) => a(s, f, p))) : d.forEach(({ char: s, piece: f, offset: p }) => a(s, f, p));
  }
  return { text: n, spans: c };
}
function y(...e) {
  return e.flatMap((t) => typeof t == "string" ? t ? [{ text: t }] : [] : t);
}
function tt(e) {
  return (typeof e == "string" ? z(e) : e).map((n) => {
    if (!n.script) return n.text;
    const c = q[n.script], a = n.text.trim();
    return a && [...a].every((o) => o in c) ? [...a].map((o) => c[o]).join("") : n.script === "sup" ? `^${a}` : n.text;
  }).join("");
}
const B = /[‐‑‒–—―−﹘﹣－]/g;
function Q(e) {
  return e.normalize("NFKC").toLowerCase().replace(B, "-");
}
function v(e) {
  const t = { text: "", starts: [], ends: [] };
  let n = 0;
  for (const c of e) {
    for (const a of Q(c)) {
      const o = /[\s|]/.test(a);
      o && (!t.text || t.text.endsWith(" ")) || (t.text += o ? " " : a, t.starts.push(n), t.ends.push(n + c.length));
    }
    n += c.length;
  }
  return t;
}
function et(e, t) {
  const n = e.map((u) => u.text).join(""), c = v(n), a = [], o = (u) => {
    const l = v(u).text.trim(), r = [];
    if (!/[\p{L}\p{N}]/u.test(l)) return r;
    for (let h = c.text.indexOf(l); h >= 0; h = c.text.indexOf(l, h + l.length)) r.push([c.starts[h], c.ends[h + l.length - 1]]);
    return r;
  };
  for (const u of t) {
    const l = z(u).map((h) => h.text).join(""), r = o(l);
    a.push(...r.length ? r : l.split(/\n|…|\.{3,}/).flatMap(o));
  }
  if (!a.length) return e;
  a.sort((u, l) => u[0] - l[0]);
  const i = [];
  for (const [u, l] of a) {
    const r = i[i.length - 1];
    r && u <= r[1] ? r[1] = Math.max(r[1], l) : i.push([u, l]);
  }
  const x = [];
  let d = 0;
  for (const u of e) {
    const l = d + u.text.length, r = [d, ...i.flat().filter((h) => h > d && h < l), l];
    for (let h = 0; h + 1 < r.length; h++) {
      const [s, f] = [r[h], r[h + 1]];
      if (s === f) continue;
      const p = i.some(([b, m]) => s >= b && f <= m);
      x.push({ ...u, text: n.slice(s, f), ...p ? { highlighted: p } : {} });
    }
    d = l;
  }
  return x;
}
export { z as a, y as b, tt as c, J as d, et as h, U as j, V as s };
