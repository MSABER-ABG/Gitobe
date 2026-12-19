import { a as Bo, h as $o, S, F as b, M as Tt, e as Fo, R as Vo, N as Qr, D as ct, b as Ze, f as cn, g as es } from "./editorHtml.CLLzYUMV.js";
import { k as zo, b as Lo } from "./index.Vcq4gwWv.js";
const wt = "\uFFFC", Wo = `

`, jo = /\s/, Ae = (n2) => n2.replace(/\s+/g, " "), Ko = (n2, e) => n2.type.name === "hardBreak" ? `
` : e !== "object" && n2.type.name === "citation" ? `[${n2.attrs.citationNumber ?? 1}]` : wt;
function Se(n2, { citations: e = "numbered", normalized: t = false } = {}) {
  const r = `${e}:${t}`, s = yt.get(n2)?.get(r);
  if (s) return s;
  const o = Ho(n2, e, t);
  return yt.has(n2) || yt.set(n2, /* @__PURE__ */ new Map()), yt.get(n2).set(r, o), o;
}
const yt = /* @__PURE__ */ new WeakMap();
function Ho(n2, e, t) {
  const r = [], s = [];
  let o = false, i = false;
  const l = (c, d, f) => {
    if (!o && (o = true, r.length)) for (const u of Wo) a(u, s[s.length - 1].to, d);
    a(c, d, f);
  }, a = (c, d, f) => {
    if (t && jo.test(c)) {
      if (i) {
        s[s.length - 1].to = f;
        return;
      }
      c = " ";
    }
    i = c === " ", r.push(c), s.push({ from: d, to: f });
  };
  return n2.descendants((c, d) => {
    if ((c.isTextblock || c.isBlock && c.isLeaf) && (o = false), c.isText) {
      const f = c.text ?? "";
      for (let u = 0; u < f.length; u++) l(f[u], d + u, d + u + 1);
    } else if (c.isLeaf && !c.isTextblock) for (const f of Ko(c, e)) l(f, d, d + c.nodeSize);
  }), { text: r.join(""), positions: s };
}
function Jo(n2, e) {
  const t = Ae(e);
  return ["object", "numbered"].some((r) => Se(n2, { citations: r, normalized: true }).text === t);
}
function Fd(n2, e = 0, t = n2.content.size) {
  const r = [];
  return n2.nodesBetween(e, t, (s, o) => {
    if (!s.isTextblock) return true;
    const { text: i } = Se(n2.slice(Math.max(e, o + 1), Math.min(t, o + s.nodeSize - 1)).content);
    return s.type.name !== "heading" && i.trim() && r.push(i), false;
  }), r;
}
function dt(n2, e) {
  let t = 0, r = n2.length;
  for (; t < r; ) {
    const s = t + r >> 1;
    n2[s].from < e ? t = s + 1 : r = s;
  }
  return t;
}
function ft(n2, e) {
  let t = 0, r = n2.length;
  for (; t < r; ) {
    const s = t + r >> 1;
    n2[s].to <= e ? t = s + 1 : r = s;
  }
  return t;
}
function qo(n2, e, t, r = "object") {
  const { text: s, positions: o } = Se(n2, { citations: r, normalized: true }), i = dt(o, e), l = Math.max(i, ft(o, t));
  return { before: s.slice(0, i), passage: s.slice(i, l), after: s.slice(l) };
}
function Vd(n2, e) {
  for (const t of [false, true]) {
    const { text: r, positions: s } = Se(n2, { normalized: t }), o = r === e ? 0 : r.trim() === e ? r.length - r.trimStart().length : -1;
    if (!(o < 0)) return (i, l) => {
      if (!(0 <= i && i < l && l <= e.length)) return null;
      const a = o + i, c = o + l, d = (f, u) => f.from === u.from && f.to === u.to;
      return a > 0 && d(s[a - 1], s[a]) || c < s.length && d(s[c - 1], s[c]) ? null : { from: s[a].from, to: s[c - 1].to };
    };
  }
  return null;
}
const _o = 120;
function ts(n2, e, { contextChars: t = _o, citations: r = "object" } = {}) {
  const { before: s, passage: o, after: i } = qo(n2, e.from, e.to, r), l = o.trim(), a = o.length - o.trimStart().length, c = s + o.slice(0, a);
  return { text: l, prefix: c.slice(Math.max(0, c.length - t)), suffix: (o.slice(a + l.length) + i).slice(0, t) };
}
const er = /[\p{L}\p{M}\p{N}'’]/u;
function zd(n2, e, t) {
  const { text: r, positions: s } = Se(n2, { citations: "object", normalized: true }), o = (d) => er.test(r[d - 1] ?? "") && er.test(r[d] ?? "");
  let i = dt(s, e), l = Math.max(i, ft(s, t));
  const a = o(i), c = o(l);
  for (; o(i); ) i--;
  for (; o(l); ) l++;
  return { from: a ? s[i].from : e, to: c ? s[l - 1].to : t };
}
const tr = 12, nr = (n2) => Array.from(n2, (e) => {
  const t = e.toLowerCase();
  return t.length === e.length ? t : e;
}).join(""), bt = (n2, e) => e <= 0 || e >= n2.length || /\W/.test(n2[e - 1]) || /\W/.test(n2[e]);
function Ld(n2, e, t) {
  const { positions: r, text: s } = Se(n2, { citations: "object", normalized: true }), o = nr(s), i = nr(Ae(t).trim()), l = dt(r, e.from), a = ft(r, e.to);
  let { from: c, to: d } = e;
  const f = o.slice(a).replace(/^ /, ""), u = o.length - f.length;
  for (let y = Math.min(f.length, i.length); y >= tr; y--) if (!(!bt(f, y) || !i.endsWith(f.slice(0, y))) && bt(i, i.length - y)) {
    d = r[u + y - 1].to;
    break;
  }
  const h = o.slice(0, l).replace(/ $/, "");
  for (let y = Math.min(h.length, i.length); y >= tr; y--) {
    const x = h.slice(h.length - y);
    if (!(!bt(h, h.length - y) || !i.startsWith(x)) && bt(i, y)) {
      c = r[h.length - y].from;
      break;
    }
  }
  const p = n2.resolve(c), m = n2.resolve(d), g = n2.resolve(e.from);
  return { from: p.sameParent(g) ? c : e.from, to: m.sameParent(g) ? d : e.to };
}
const Uo = /[.!?]["'”’)\]]*\s+/g, Go = /[.!?]["'”’)\]]*(?=\s|$)/g, Yo = /^(?:\s|\[\d+\])*/;
function Dn(n2, e) {
  const t = n2.resolve(e.from), { text: r, positions: s } = Se(t.parent), o = dt(s, e.from - t.start()), i = r.slice(0, o);
  let l = 0;
  for (const d of i.matchAll(Uo)) l = d.index + d[0].length;
  l += Yo.exec(r.slice(l, o))[0].length;
  const a = ft(s, e.to - t.start()), c = [...r.matchAll(Go)].map((d) => d.index + d[0].length).find((d) => d >= a) ?? r.length;
  return { $from: t, text: r, positions: s, start: l, end: c };
}
function Wd(n2, e, t) {
  const { $from: r, positions: s, start: o, end: i } = Dn(n2, e);
  if (t < r.start() || t > r.end()) return false;
  const l = dt(s, t - r.start());
  return l >= o && l < i;
}
function jd(n2, e) {
  const { $from: t, positions: r, end: s } = Dn(n2, e);
  return s ? t.start() + r[s - 1].to : e.to;
}
const Xo = /\s*(?:[,;:.!?](?=[\s"'”’)\]]|$)|\[\d+\]|$)/;
function Kd(n2, e) {
  const { $from: t, text: r, positions: s, end: o } = Dn(n2, e), i = ft(s, e.to - t.start()), l = r.slice(i, o).search(Xo);
  return l > 0 ? t.start() + s[i + l - 1].to : e.to;
}
const An = /\[(\d+)\]/g, ns = (n2, e) => n2 || e || "", dn = (n2) => ns(n2.attrs.sourceInfo?.id, n2.attrs.chunkId);
function Zo(n2) {
  return new Set(Array.from(Bo(n2).querySelectorAll("span[data-citation]"), (e) => ns(e.dataset.sourceId, e.dataset.chunkId)));
}
function rs(n2, e) {
  const t = [];
  return n2.nodesBetween(e.from, e.to, (r) => {
    r.isLeaf && !r.isText && !r.isTextblock && r.type.name !== "hardBreak" && t.push(r);
  }), t;
}
function Qo(n2, e) {
  const t = new Set(n2), r = [];
  let s = 0;
  for (const o of e.matchAll(An)) {
    const i = n2.filter((a) => a.attrs.citationNumber === Number(o[1])), l = i.find((a) => t.has(a)) ?? i[0];
    l && (r.push(e.slice(s, o.index), l), t.delete(l), s = o.index + o[0].length);
  }
  return r.push(e.slice(s)), { parts: r.filter((o) => o !== ""), unmatched: [...t] };
}
const Hd = (n2) => [...n2.matchAll(An)].map(([, e]) => e);
function Jd(n2) {
  const e = /* @__PURE__ */ new Map();
  return n2.descendants((t) => {
    t.type.name === "citation" && e.set(dn(t), Number(t.attrs.citationNumber));
  }), e;
}
function qd(n2, e) {
  return (t) => t.replace(An, (r, s) => {
    const o = n2[s];
    if (o === void 0) return r;
    const i = e.get(o);
    return i === void 0 ? "[?]" : `[${i}]`;
  });
}
const Et = /\n[^\S\n]*\n/, ei = /(?<=\uFFFC) | (?=\uFFFC)/g, ti = (n2) => n2.replace(ei, "");
function ss(n2, e, t = {}) {
  const r = e.prefix ?? "", s = e.suffix ?? "", o = r.split(Et).pop(), i = s.split(Et)[0];
  let l = _t(n2, e.text, r, s, t);
  if (l === void 0 && [e.text, r, s].some((c) => c.includes(wt)) && (l = _t(n2, e.text, r, s, { ...t, tightObjects: true })), l !== void 0 || o === r && i === s) return l ?? null;
  const a = { start: !o.trim(), end: !i.trim() };
  return a.start && a.end ? null : _t(n2, e.text, o, i, { ...t, blockEdges: a }) ?? null;
}
function* is(n2, e, t, r) {
  for (const s of ["object", "numbered"]) {
    let { text: o, positions: i } = Se(n2, { citations: s, normalized: true });
    if (t) {
      const l = [];
      for (let a = 0; a < o.length; a++) (o[a] !== " " || o[a - 1] !== wt && o[a + 1] !== wt) && l.push(a);
      o = l.map((a) => o[a]).join(""), i = l.map((a) => i[a]);
    }
    for (let l = o.indexOf(e); l !== -1; l = o.indexOf(e, l + 1)) {
      const a = l + e.length;
      if (l > 0 && i[l - 1].from === i[l].from || a < i.length && i[a - 1].to === i[a].to) continue;
      const c = { from: i[l].from, to: i[a - 1].to }, d = n2.resolve(c.from);
      r?.start && l > 0 && n2.resolve(i[l - 1].from).sameParent(d) || r?.end && a < i.length && n2.resolve(i[a].to).sameParent(d) || (yield { text: o, index: l, end: a, range: c });
    }
  }
}
const ls = (n2, e) => n2.from === e.from && n2.to === e.to;
function _t(n2, e, t, r, { forReplacement: s = false, replacementHtml: o, replacementText: i, droppedCitations: l = [], blockEdges: a, tightObjects: c = false }) {
  const d = (m) => c ? ti(Ae(m)) : Ae(m), f = d(e);
  if (!f.trim()) return;
  const u = d(t), h = d(r);
  let p;
  for (const { text: m, index: g, end: y, range: x } of is(n2, f, c, a)) if (m.endsWith(u, g) && m.startsWith(h, y) && !(s && !ii(n2, x, o, i, l))) {
    if (p && !ls(p, x)) return null;
    p = x;
  }
  return p;
}
const ni = 20, ri = 0.8, si = 10, rr = 40;
function oi(n2, e) {
  const t = ss(n2, e);
  if (t) return t;
  const r = Ae((e.prefix ?? "").split(Et).pop()), s = Ae((e.suffix ?? "").split(Et)[0]), o = Ae(e.text), i = { start: !r.trim(), end: !s.trim() }, l = r.length + s.length;
  if (!o.trim() || i.start && i.end || l < ni) return null;
  const a = [];
  for (const { text: f, index: u, end: h, range: p } of is(n2, o, false, i)) {
    const m = sr(r, f.slice(Math.max(0, u - r.length - rr), u)) + sr(s, f.slice(h, h + s.length + rr)), g = a.find((y) => ls(y.range, p));
    g ? g.score = Math.max(g.score, m) : a.push({ range: p, score: m });
  }
  a.sort((f, u) => u.score - f.score);
  const [c, d] = a;
  return !c || c.score < l * ri || d && c.score - d.score < si ? null : c.range;
}
function sr(n2, e) {
  if (!n2 || !e) return 0;
  let t = new Array(e.length + 1).fill(0);
  for (const r of n2) {
    const s = [0];
    for (let o = 0; o < e.length; o++) s.push(r === e[o] ? t[o] + 1 : Math.max(t[o + 1], s[o]));
    t = s;
  }
  return t[e.length];
}
function ii(n2, e, t, r, s = []) {
  const o = rs(n2, e);
  if (!o.length) return true;
  const i = (c) => c.type.name === "citation";
  if (r !== void 0) return o.every(i) && Qo(o, r).unmatched.every((c) => s.includes(dn(c)));
  if (!t) return false;
  const l = Zo(t), a = li(n2, t).filter((c) => !i(c));
  return o.every((c) => {
    if (i(c)) return l.has(dn(c));
    const d = a.findIndex((f) => f.eq(c));
    return d >= 0 && !!a.splice(d, 1);
  });
}
function li(n2, e) {
  const t = $o(n2.type.schema, e);
  return rs(t, { from: 0, to: t.content.size });
}
const as = 65535, cs = Math.pow(2, 16);
function ai(n2, e) {
  return n2 + e * cs;
}
function or(n2) {
  return n2 & as;
}
function ci(n2) {
  return (n2 - (n2 & as)) / cs;
}
const ds = 1, fs = 2, Nt = 4, us = 8;
class fn {
  constructor(e, t, r) {
    this.pos = e, this.delInfo = t, this.recover = r;
  }
  get deleted() {
    return (this.delInfo & us) > 0;
  }
  get deletedBefore() {
    return (this.delInfo & (ds | Nt)) > 0;
  }
  get deletedAfter() {
    return (this.delInfo & (fs | Nt)) > 0;
  }
  get deletedAcross() {
    return (this.delInfo & Nt) > 0;
  }
}
class q {
  constructor(e, t = false) {
    if (this.ranges = e, this.inverted = t, !e.length && q.empty) return q.empty;
  }
  recover(e) {
    let t = 0, r = or(e);
    if (!this.inverted) for (let s = 0; s < r; s++) t += this.ranges[s * 3 + 2] - this.ranges[s * 3 + 1];
    return this.ranges[r * 3] + t + ci(e);
  }
  mapResult(e, t = 1) {
    return this._map(e, t, false);
  }
  map(e, t = 1) {
    return this._map(e, t, true);
  }
  _map(e, t, r) {
    let s = 0, o = this.inverted ? 2 : 1, i = this.inverted ? 1 : 2;
    for (let l = 0; l < this.ranges.length; l += 3) {
      let a = this.ranges[l] - (this.inverted ? s : 0);
      if (a > e) break;
      let c = this.ranges[l + o], d = this.ranges[l + i], f = a + c;
      if (e <= f) {
        let u = c ? e == a ? -1 : e == f ? 1 : t : t, h = a + s + (u < 0 ? 0 : d);
        if (r) return h;
        let p = e == (t < 0 ? a : f) ? null : ai(l / 3, e - a), m = e == a ? fs : e == f ? ds : Nt;
        return (t < 0 ? e != a : e != f) && (m |= us), new fn(h, m, p);
      }
      s += d - c;
    }
    return r ? e + s : new fn(e + s, 0, null);
  }
  touches(e, t) {
    let r = 0, s = or(t), o = this.inverted ? 2 : 1, i = this.inverted ? 1 : 2;
    for (let l = 0; l < this.ranges.length; l += 3) {
      let a = this.ranges[l] - (this.inverted ? r : 0);
      if (a > e) break;
      let c = this.ranges[l + o], d = a + c;
      if (e <= d && l == s * 3) return true;
      r += this.ranges[l + i] - c;
    }
    return false;
  }
  forEach(e) {
    let t = this.inverted ? 2 : 1, r = this.inverted ? 1 : 2;
    for (let s = 0, o = 0; s < this.ranges.length; s += 3) {
      let i = this.ranges[s], l = i - (this.inverted ? o : 0), a = i + (this.inverted ? 0 : o), c = this.ranges[s + t], d = this.ranges[s + r];
      e(l, l + c, a, a + d), o += d - c;
    }
  }
  invert() {
    return new q(this.ranges, !this.inverted);
  }
  toString() {
    return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
  }
  static offset(e) {
    return e == 0 ? q.empty : new q(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
q.empty = new q([]);
class We {
  constructor(e, t, r = 0, s = e ? e.length : 0) {
    this.mirror = t, this.from = r, this.to = s, this._maps = e || [], this.ownData = !(e || t);
  }
  get maps() {
    return this._maps;
  }
  slice(e = 0, t = this.maps.length) {
    return new We(this._maps, this.mirror, e, t);
  }
  appendMap(e, t) {
    this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = true), this.to = this._maps.push(e), t != null && this.setMirror(this._maps.length - 1, t);
  }
  appendMapping(e) {
    for (let t = 0, r = this._maps.length; t < e._maps.length; t++) {
      let s = e.getMirror(t);
      this.appendMap(e._maps[t], s != null && s < t ? r + s : void 0);
    }
  }
  getMirror(e) {
    if (this.mirror) {
      for (let t = 0; t < this.mirror.length; t++) if (this.mirror[t] == e) return this.mirror[t + (t % 2 ? -1 : 1)];
    }
  }
  setMirror(e, t) {
    this.mirror || (this.mirror = []), this.mirror.push(e, t);
  }
  appendMappingInverted(e) {
    for (let t = e.maps.length - 1, r = this._maps.length + e._maps.length; t >= 0; t--) {
      let s = e.getMirror(t);
      this.appendMap(e._maps[t].invert(), s != null && s > t ? r - s - 1 : void 0);
    }
  }
  invert() {
    let e = new We();
    return e.appendMappingInverted(this), e;
  }
  map(e, t = 1) {
    if (this.mirror) return this._map(e, t, true);
    for (let r = this.from; r < this.to; r++) e = this._maps[r].map(e, t);
    return e;
  }
  mapResult(e, t = 1) {
    return this._map(e, t, false);
  }
  _map(e, t, r) {
    let s = 0;
    for (let o = this.from; o < this.to; o++) {
      let i = this._maps[o], l = i.mapResult(e, t);
      if (l.recover != null) {
        let a = this.getMirror(o);
        if (a != null && a > o && a < this.to) {
          o = a, e = this._maps[a].recover(l.recover);
          continue;
        }
      }
      s |= l.delInfo, e = l.pos;
    }
    return r ? e : new fn(e, s, null);
  }
}
const Ut = /* @__PURE__ */ Object.create(null);
class j {
  getMap() {
    return q.empty;
  }
  merge(e) {
    return null;
  }
  static fromJSON(e, t) {
    if (!t || !t.stepType) throw new RangeError("Invalid input for Step.fromJSON");
    let r = Ut[t.stepType];
    if (!r) throw new RangeError(`No step type ${t.stepType} defined`);
    return r.fromJSON(e, t);
  }
  static jsonID(e, t) {
    if (e in Ut) throw new RangeError("Duplicate use of step JSON ID " + e);
    return Ut[e] = t, t.prototype.jsonID = e, t;
  }
}
class P {
  constructor(e, t) {
    this.doc = e, this.failed = t;
  }
  static ok(e) {
    return new P(e, null);
  }
  static fail(e) {
    return new P(null, e);
  }
  static fromReplace(e, t, r, s) {
    try {
      return P.ok(e.replace(t, r, s));
    } catch (o) {
      if (o instanceof Vo) return P.fail(o.message);
      throw o;
    }
  }
}
function In(n2, e, t) {
  let r = [];
  for (let s = 0; s < n2.childCount; s++) {
    let o = n2.child(s);
    o.content.size && (o = o.copy(In(o.content, e, o))), o.isInline && (o = e(o, t, s)), r.push(o);
  }
  return b.fromArray(r);
}
class pe extends j {
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), s = r.node(r.sharedDepth(this.to)), o = new S(In(t.content, (i, l) => !i.isAtom || !l.type.allowsMarkType(this.mark.type) ? i : i.mark(this.mark.addToSet(i.marks)), s), t.openStart, t.openEnd);
    return P.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new ne(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new pe(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof pe && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new pe(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return { stepType: "addMark", mark: this.mark.toJSON(), from: this.from, to: this.to };
  }
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number") throw new RangeError("Invalid input for AddMarkStep.fromJSON");
    return new pe(t.from, t.to, e.markFromJSON(t.mark));
  }
}
j.jsonID("addMark", pe);
class ne extends j {
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new S(In(t.content, (s) => s.mark(this.mark.removeFromSet(s.marks)), e), t.openStart, t.openEnd);
    return P.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new pe(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new ne(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof ne && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new ne(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return { stepType: "removeMark", mark: this.mark.toJSON(), from: this.from, to: this.to };
  }
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number") throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
    return new ne(t.from, t.to, e.markFromJSON(t.mark));
  }
}
j.jsonID("removeMark", ne);
class me extends j {
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t) return P.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return P.fromReplace(e, this.pos, this.pos + 1, new S(b.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let s = 0; s < t.marks.length; s++) if (!t.marks[s].isInSet(r)) return new me(this.pos, t.marks[s]);
        return new me(this.pos, this.mark);
      }
    }
    return new Pe(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new me(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number") throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
    return new me(t.pos, e.markFromJSON(t.mark));
  }
}
j.jsonID("addNodeMark", me);
class Pe extends j {
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t) return P.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return P.fromReplace(e, this.pos, this.pos + 1, new S(b.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new me(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Pe(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number") throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
    return new Pe(t.pos, e.markFromJSON(t.mark));
  }
}
j.jsonID("removeNodeMark", Pe);
class I extends j {
  constructor(e, t, r, s = false) {
    super(), this.from = e, this.to = t, this.slice = r, this.structure = s;
  }
  apply(e) {
    return this.structure && un(e, this.from, this.to) ? P.fail("Structure replace would overwrite content") : P.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new q([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new I(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && I.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new I(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof I) || e.structure || this.structure) return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? S.empty : new S(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new I(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? S.empty : new S(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new I(e.from, this.to, t, this.structure);
    } else return null;
  }
  toJSON() {
    let e = { stepType: "replace", from: this.from, to: this.to };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = true), e;
  }
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number") throw new RangeError("Invalid input for ReplaceStep.fromJSON");
    return new I(t.from, t.to, S.fromJSON(e, t.slice), !!t.structure);
  }
}
I.MAP_BIAS = 1;
j.jsonID("replace", I);
class B extends j {
  constructor(e, t, r, s, o, i, l = false) {
    super(), this.from = e, this.to = t, this.gapFrom = r, this.gapTo = s, this.slice = o, this.insert = i, this.structure = l;
  }
  apply(e) {
    if (this.structure && (un(e, this.from, this.gapFrom) || un(e, this.gapTo, this.to))) return P.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd) return P.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? P.fromReplace(e, this.from, this.to, r) : P.fail("Content does not fit in gap");
  }
  getMap() {
    return new q([this.from, this.gapFrom - this.from, this.insert, this.gapTo, this.to - this.gapTo, this.slice.size - this.insert]);
  }
  invert(e) {
    let t = this.gapTo - this.gapFrom;
    return new B(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), s = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || s < t.pos || o > r.pos ? null : new B(t.pos, r.pos, s, o, this.slice, this.insert, this.structure);
  }
  toJSON() {
    let e = { stepType: "replaceAround", from: this.from, to: this.to, gapFrom: this.gapFrom, gapTo: this.gapTo, insert: this.insert };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = true), e;
  }
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number" || typeof t.gapFrom != "number" || typeof t.gapTo != "number" || typeof t.insert != "number") throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
    return new B(t.from, t.to, t.gapFrom, t.gapTo, S.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
j.jsonID("replaceAround", B);
function un(n2, e, t) {
  let r = n2.resolve(e), s = t - e, o = r.depth;
  for (; s > 0 && o > 0 && r.indexAfter(o) == r.node(o).childCount; ) o--, s--;
  if (s > 0) {
    let i = r.node(o).maybeChild(r.indexAfter(o));
    for (; s > 0; ) {
      if (!i || i.isLeaf) return true;
      i = i.firstChild, s--;
    }
  }
  return false;
}
function di(n2, e, t, r) {
  let s = [], o = [], i, l;
  n2.doc.nodesBetween(e, t, (a, c, d) => {
    if (!a.isInline) return;
    let f = a.marks;
    if (!r.isInSet(f) && d.type.allowsMarkType(r.type)) {
      let u = Math.max(c, e), h = Math.min(c + a.nodeSize, t), p = r.addToSet(f);
      for (let m = 0; m < f.length; m++) f[m].isInSet(p) || (i && i.to == u && i.mark.eq(f[m]) ? i.to = h : s.push(i = new ne(u, h, f[m])));
      l && l.to == u ? l.to = h : o.push(l = new pe(u, h, r));
    }
  }), s.forEach((a) => n2.step(a)), o.forEach((a) => n2.step(a));
}
function fi(n2, e, t, r) {
  let s = [], o = 0;
  n2.doc.nodesBetween(e, t, (i, l) => {
    if (!i.isInline) return;
    o++;
    let a = null;
    if (r instanceof Fo) {
      let c = i.marks, d;
      for (; d = r.isInSet(c); ) (a || (a = [])).push(d), c = d.removeFromSet(c);
    } else r ? r.isInSet(i.marks) && (a = [r]) : a = i.marks;
    if (a && a.length) {
      let c = Math.min(l + i.nodeSize, t);
      for (let d = 0; d < a.length; d++) {
        let f = a[d], u;
        for (let h = 0; h < s.length; h++) {
          let p = s[h];
          p.step == o - 1 && f.eq(s[h].style) && (u = p);
        }
        u ? (u.to = c, u.step = o) : s.push({ style: f, from: Math.max(l, e), to: c, step: o });
      }
    }
  }), s.forEach((i) => n2.step(new ne(i.from, i.to, i.style)));
}
function Rn(n2, e, t, r = t.contentMatch, s = true) {
  let o = n2.doc.nodeAt(e), i = [], l = e + 1;
  for (let a = 0; a < o.childCount; a++) {
    let c = o.child(a), d = l + c.nodeSize, f = r.matchType(c.type);
    if (!f) i.push(new I(l, d, S.empty));
    else {
      r = f;
      for (let u = 0; u < c.marks.length; u++) t.allowsMarkType(c.marks[u].type) || n2.step(new ne(l, d, c.marks[u]));
      if (s && c.isText && t.whitespace != "pre") {
        let u, h = /\r?\n|\r/g, p;
        for (; u = h.exec(c.text); ) p || (p = new S(b.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), i.push(new I(l + u.index, l + u.index + u[0].length, p));
      }
    }
    l = d;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(b.empty, true);
    n2.replace(l, l, new S(a, 0, 0));
  }
  for (let a = i.length - 1; a >= 0; a--) n2.step(i[a]);
}
function ui(n2, e, t) {
  return (e == 0 || n2.canReplace(e, n2.childCount)) && (t == n2.childCount || n2.canReplace(0, t));
}
function qe(n2) {
  let t = n2.parent.content.cutByIndex(n2.startIndex, n2.endIndex);
  for (let r = n2.depth, s = 0, o = 0; ; --r) {
    let i = n2.$from.node(r), l = n2.$from.index(r) + s, a = n2.$to.indexAfter(r) - o;
    if (r < n2.depth && i.canReplace(l, a, t)) return r;
    if (r == 0 || i.type.spec.isolating || !ui(i, l, a)) break;
    l && (s = 1), a < i.childCount && (o = 1);
  }
  return null;
}
function hi(n2, e, t) {
  let { $from: r, $to: s, depth: o } = e, i = r.before(o + 1), l = s.after(o + 1), a = i, c = l, d = b.empty, f = 0;
  for (let p = o, m = false; p > t; p--) m || r.index(p) > 0 ? (m = true, d = b.from(r.node(p).copy(d)), f++) : a--;
  let u = b.empty, h = 0;
  for (let p = o, m = false; p > t; p--) m || s.after(p + 1) < s.end(p) ? (m = true, u = b.from(s.node(p).copy(u)), h++) : c++;
  n2.step(new B(a, c, i, l, new S(d.append(u), f, h), d.size - f, true));
}
function Pn(n2, e, t = null, r = n2) {
  let s = pi(n2, e), o = s && mi(r, e);
  return o ? s.map(ir).concat({ type: e, attrs: t }).concat(o.map(ir)) : null;
}
function ir(n2) {
  return { type: n2, attrs: null };
}
function pi(n2, e) {
  let { parent: t, startIndex: r, endIndex: s } = n2, o = t.contentMatchAt(r).findWrapping(e);
  if (!o) return null;
  let i = o.length ? o[0] : e;
  return t.canReplaceWith(r, s, i) ? o : null;
}
function mi(n2, e) {
  let { parent: t, startIndex: r, endIndex: s } = n2, o = t.child(r), i = e.contentMatch.findWrapping(o.type);
  if (!i) return null;
  let a = (i.length ? i[i.length - 1] : e).contentMatch;
  for (let c = r; a && c < s; c++) a = a.matchType(t.child(c).type);
  return !a || !a.validEnd ? null : i;
}
function gi(n2, e, t) {
  let r = b.empty;
  for (let i = t.length - 1; i >= 0; i--) {
    if (r.size) {
      let l = t[i].type.contentMatch.matchFragment(r);
      if (!l || !l.validEnd) throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = b.from(t[i].type.create(t[i].attrs, r));
  }
  let s = e.start, o = e.end;
  n2.step(new B(s, o, s, o, new S(r, 0, 0), t.length, true));
}
function yi(n2, e, t, r, s) {
  if (!r.isTextblock) throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n2.steps.length;
  n2.doc.nodesBetween(e, t, (i, l) => {
    let a = typeof s == "function" ? s(i) : s;
    if (i.isTextblock && !i.hasMarkup(r, a) && bi(n2.doc, n2.mapping.slice(o).map(l), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", p = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !p ? c = false : !h && p && (c = true);
      }
      c === false && ps(n2, i, l, o), Rn(n2, n2.mapping.slice(o).map(l, 1), r, void 0, c === null);
      let d = n2.mapping.slice(o), f = d.map(l, 1), u = d.map(l + i.nodeSize, 1);
      return n2.step(new B(f, u, f + 1, u - 1, new S(b.from(r.create(a, null, i.marks)), 0, 0), 1, true)), c === true && hs(n2, i, l, o), false;
    }
  });
}
function hs(n2, e, t, r) {
  e.forEach((s, o) => {
    if (s.isText) {
      let i, l = /\r?\n|\r/g;
      for (; i = l.exec(s.text); ) {
        let a = n2.mapping.slice(r).map(t + 1 + o + i.index);
        n2.replaceWith(a, a + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function ps(n2, e, t, r) {
  e.forEach((s, o) => {
    if (s.type == s.type.schema.linebreakReplacement) {
      let i = n2.mapping.slice(r).map(t + 1 + o);
      n2.replaceWith(i, i + 1, e.type.schema.text(`
`));
    }
  });
}
function bi(n2, e, t) {
  let r = n2.resolve(e), s = r.index();
  return r.parent.canReplaceWith(s, s + 1, t);
}
function ki(n2, e, t, r, s) {
  let o = n2.doc.nodeAt(e);
  if (!o) throw new RangeError("No node at given position");
  t || (t = o.type);
  let i = t.create(r, null, s || o.marks);
  if (o.isLeaf) return n2.replaceWith(e, e + o.nodeSize, i);
  if (!t.validContent(o.content)) throw new RangeError("Invalid content for node type " + t.name);
  n2.step(new B(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new S(b.from(i), 0, 0), 1, true));
}
function ce(n2, e, t = 1, r) {
  let s = n2.resolve(e), o = s.depth - t, i = r && r[r.length - 1] || s.parent;
  if (o < 0 || s.parent.type.spec.isolating || !s.parent.canReplace(s.index(), s.parent.childCount) || !i.type.validContent(s.parent.content.cutByIndex(s.index(), s.parent.childCount))) return false;
  for (let c = s.depth - 1, d = t - 2; c > o; c--, d--) {
    let f = s.node(c), u = s.index(c);
    if (f.type.spec.isolating) return false;
    let h = f.content.cutByIndex(u, f.childCount), p = r && r[d + 1];
    p && (h = h.replaceChild(0, p.type.create(p.attrs)));
    let m = r && r[d] || f;
    if (!f.canReplace(u + 1, f.childCount) || !m.type.validContent(h)) return false;
  }
  let l = s.indexAfter(o), a = r && r[0];
  return s.node(o).canReplaceWith(l, l, a ? a.type : s.node(o + 1).type);
}
function Si(n2, e, t = 1, r) {
  let s = n2.doc.resolve(e), o = b.empty, i = b.empty;
  for (let l = s.depth, a = s.depth - t, c = t - 1; l > a; l--, c--) {
    o = b.from(s.node(l).copy(o));
    let d = r && r[c];
    i = b.from(d ? d.type.create(d.attrs, i) : s.node(l).copy(i));
  }
  n2.step(new I(e, e, new S(o.append(i), t, t), true));
}
function xe(n2, e) {
  let t = n2.resolve(e), r = t.index();
  return ms(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function xi(n2, e) {
  e.content.size || n2.type.compatibleContent(e.type);
  let t = n2.contentMatchAt(n2.childCount), { linebreakReplacement: r } = n2.type.schema;
  for (let s = 0; s < e.childCount; s++) {
    let o = e.child(s), i = o.type == r ? n2.type.schema.nodes.text : o.type;
    if (t = t.matchType(i), !t || !n2.type.allowsMarks(o.marks)) return false;
  }
  return t.validEnd;
}
function ms(n2, e) {
  return !!(n2 && e && !n2.isLeaf && xi(n2, e));
}
function $t(n2, e, t = -1) {
  let r = n2.resolve(e);
  for (let s = r.depth; ; s--) {
    let o, i, l = r.index(s);
    if (s == r.depth ? (o = r.nodeBefore, i = r.nodeAfter) : t > 0 ? (o = r.node(s + 1), l++, i = r.node(s).maybeChild(l)) : (o = r.node(s).maybeChild(l - 1), i = r.node(s + 1)), o && !o.isTextblock && ms(o, i) && r.node(s).canReplace(l, l + 1)) return e;
    if (s == 0) break;
    e = t < 0 ? r.before(s) : r.after(s);
  }
}
function Mi(n2, e, t) {
  let r = null, { linebreakReplacement: s } = n2.doc.type.schema, o = n2.doc.resolve(e - t), i = o.node().type;
  if (s && i.inlineContent) {
    let d = i.whitespace == "pre", f = !!i.contentMatch.matchType(s);
    d && !f ? r = false : !d && f && (r = true);
  }
  let l = n2.steps.length;
  if (r === false) {
    let d = n2.doc.resolve(e + t);
    ps(n2, d.node(), d.before(), l);
  }
  i.inlineContent && Rn(n2, e + t - 1, i, o.node().contentMatchAt(o.index()), r == null);
  let a = n2.mapping.slice(l), c = a.map(e - t);
  if (n2.step(new I(c, a.map(e + t, -1), S.empty, true)), r === true) {
    let d = n2.doc.resolve(c);
    hs(n2, d.node(), d.before(), n2.steps.length);
  }
  return n2;
}
function Ci(n2, e, t) {
  let r = n2.resolve(e);
  if (r.parent.canReplaceWith(r.index(), r.index(), t)) return e;
  if (r.parentOffset == 0) for (let s = r.depth - 1; s >= 0; s--) {
    let o = r.index(s);
    if (r.node(s).canReplaceWith(o, o, t)) return r.before(s + 1);
    if (o > 0) return null;
  }
  if (r.parentOffset == r.parent.content.size) for (let s = r.depth - 1; s >= 0; s--) {
    let o = r.indexAfter(s);
    if (r.node(s).canReplaceWith(o, o, t)) return r.after(s + 1);
    if (o < r.node(s).childCount) return null;
  }
  return null;
}
function Ni(n2, e, t) {
  let r = n2.resolve(e);
  if (!t.content.size) return e;
  let s = t.content;
  for (let o = 0; o < t.openStart; o++) s = s.firstChild.content;
  for (let o = 1; o <= (t.openStart == 0 && t.size ? 2 : 1); o++) for (let i = r.depth; i >= 0; i--) {
    let l = i == r.depth ? 0 : r.pos <= (r.start(i + 1) + r.end(i + 1)) / 2 ? -1 : 1, a = r.index(i) + (l > 0 ? 1 : 0), c = r.node(i), d = false;
    if (o == 1) d = c.canReplace(a, a, s);
    else {
      let f = c.contentMatchAt(a).findWrapping(s.firstChild.type);
      d = f && c.canReplaceWith(a, a, f[0]);
    }
    if (d) return l == 0 ? r.pos : l < 0 ? r.before(i + 1) : r.after(i + 1);
  }
  return null;
}
function Ft(n2, e, t = e, r = S.empty) {
  if (e == t && !r.size) return null;
  let s = n2.resolve(e), o = n2.resolve(t);
  return gs(s, o, r) ? new I(e, t, r) : new Oi(s, o, r).fit();
}
function gs(n2, e, t) {
  return !t.openStart && !t.openEnd && n2.start() == e.start() && n2.parent.canReplace(n2.index(), e.index(), t.content);
}
class Oi {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = b.empty;
    for (let s = 0; s <= e.depth; s++) {
      let o = e.node(s);
      this.frontier.push({ type: o.type, match: o.contentMatchAt(e.indexAfter(s)) });
    }
    for (let s = e.depth; s > 0; s--) this.placed = b.from(e.node(s).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let c = this.findFittable();
      c ? this.placeNodes(c) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), t = this.placed.size - this.depth - this.$from.depth, r = this.$from, s = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!s) return null;
    let o = this.placed, i = r.depth, l = s.depth;
    for (; i && l && o.childCount == 1; ) o = o.firstChild.content, i--, l--;
    let a = new S(o, i, l);
    return e > -1 ? new B(r.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || r.pos != this.$to.pos ? new I(r.pos, s.pos, a) : null;
  }
  findFittable() {
    let e = this.unplaced.openStart;
    for (let t = this.unplaced.content, r = 0, s = this.unplaced.openEnd; r < e; r++) {
      let o = t.firstChild;
      if (t.childCount > 1 && (s = 0), o.type.spec.isolating && s <= r) {
        e = r;
        break;
      }
      t = o.content;
    }
    for (let t = 1; t <= 2; t++) for (let r = t == 1 ? e : this.unplaced.openStart; r >= 0; r--) {
      let s, o = null;
      r ? (o = lr(this.unplaced.content, r - 1).firstChild, s = o.content) : s = this.unplaced.content;
      let i = s.firstChild;
      for (let l = this.depth; l >= 0; l--) {
        let { type: a, match: c } = this.frontier[l], d, f = null;
        if (t == 1 && (i ? c.matchType(i.type) || (f = c.fillBefore(b.from(i), false)) : o && a.compatibleContent(o.type))) return { sliceDepth: r, frontierDepth: l, parent: o, inject: f };
        if (t == 2 && i && (d = c.findWrapping(i.type))) return { sliceDepth: r, frontierDepth: l, parent: o, wrap: d };
        if (o && c.matchType(o.type)) break;
      }
    }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced;
    return ar(e, -1) <= t ? false : (this.unplaced.size > 1 && ar(e, 1) > r && r++, this.unplaced = new S(e, t + 1, r), true);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, s = lr(e, t);
    if (s.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + s.size;
      this.unplaced = new S(Ge(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else this.unplaced = new S(Ge(e, t, 1), t, r);
  }
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: r, inject: s, wrap: o }) {
    for (; this.depth > t; ) this.closeFrontierNode();
    if (o) for (let m = 0; m < o.length; m++) this.openFrontierNode(o[m]);
    let i = this.unplaced, l = r ? r.content : i.content, a = i.openStart - e, c = 0, d = [], { match: f, type: u } = this.frontier[t];
    if (s) {
      for (let m = 0; m < s.childCount; m++) d.push(s.child(m));
      f = f.matchFragment(s);
    }
    let h = l.size + e - (i.content.size - i.openEnd);
    for (; c < l.childCount; ) {
      let m = l.child(c), g = f.matchType(m.type);
      if (!g) break;
      c++, (c > 1 || a == 0 || m.content.size) && (f = g, d.push(ys(m.mark(u.allowedMarks(m.marks)), c == 1 ? a : 0, c == l.childCount ? h : -1)));
    }
    let p = c == l.childCount;
    p || (h = -1), this.placed = Ye(this.placed, t, b.from(d)), this.frontier[t].match = f, p && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let m = 0, g = l; m < h; m++) {
      let y = g.lastChild;
      this.frontier.push({ type: y.type, match: y.contentMatchAt(y.childCount) }), g = y.content;
    }
    this.unplaced = p ? e == 0 ? S.empty : new S(Ge(i.content, e - 1, 1), e - 1, h < 0 ? i.openEnd : e - 1) : new S(Ge(i.content, e, c), i.openStart, i.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock) return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !Gt(this.$to, this.$to.depth, e.type, e.match, false) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth) return -1;
    let { depth: r } = this.$to, s = this.$to.after(r);
    for (; r > 1 && s == this.$to.end(--r); ) ++s;
    return s;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: s } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), i = Gt(e, t, s, r, o);
      if (i) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: a, type: c } = this.frontier[l], d = Gt(e, l, c, a, true);
          if (!d || d.childCount) continue e;
        }
        return { depth: t, fit: i, move: o ? e.doc.resolve(e.after(t + 1)) : e };
      }
    }
  }
  close(e) {
    let t = this.findCloseLevel(e);
    if (!t) return null;
    for (; this.depth > t.depth; ) this.closeFrontierNode();
    t.fit.childCount && (this.placed = Ye(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let s = e.node(r), o = s.type.contentMatch.fillBefore(s.content, true, e.index(r));
      this.openFrontierNode(s.type, s.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let s = this.frontier[this.depth];
    s.match = s.match.matchType(e), this.placed = Ye(this.placed, this.depth, b.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(b.empty, true);
    t.childCount && (this.placed = Ye(this.placed, this.frontier.length, t));
  }
}
function Ge(n2, e, t) {
  return e == 0 ? n2.cutByIndex(t, n2.childCount) : n2.replaceChild(0, n2.firstChild.copy(Ge(n2.firstChild.content, e - 1, t)));
}
function Ye(n2, e, t) {
  return e == 0 ? n2.append(t) : n2.replaceChild(n2.childCount - 1, n2.lastChild.copy(Ye(n2.lastChild.content, e - 1, t)));
}
function lr(n2, e) {
  for (let t = 0; t < e; t++) n2 = n2.firstChild.content;
  return n2;
}
function ys(n2, e, t) {
  if (e <= 0) return n2;
  let r = n2.content;
  return e > 1 && (r = r.replaceChild(0, ys(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n2.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n2.type.contentMatch.matchFragment(r).fillBefore(b.empty, true)))), n2.copy(r);
}
function Gt(n2, e, t, r, s) {
  let o = n2.node(e), i = s ? n2.indexAfter(e) : n2.index(e);
  if (i == o.childCount && !t.compatibleContent(o.type)) return null;
  let l = r.fillBefore(o.content, true, i);
  return l && !Ti(t, o.content, i) ? l : null;
}
function Ti(n2, e, t) {
  for (let r = t; r < e.childCount; r++) if (!n2.allowsMarks(e.child(r).marks)) return true;
  return false;
}
function wi(n2) {
  return n2.spec.defining || n2.spec.definingForContent;
}
function ar(n2, e) {
  for (let t = 0; ; t++) {
    let r = e < 0 ? n2.firstChild : n2.lastChild;
    if (!r || r.isAtom) return t;
    n2 = r.content;
  }
}
function Ei(n2, e, t, r) {
  if (!r.size) return n2.deleteRange(e, t);
  let s = n2.doc.resolve(e), o = n2.doc.resolve(t);
  if (gs(s, o, r)) return n2.step(new I(e, t, r));
  let i = ks(s, o);
  i[i.length - 1] == 0 && i.pop();
  let l = -(s.depth + 1);
  i.unshift(l);
  for (let u = s.depth, h = s.pos - 1; u > 0; u--, h--) {
    let p = s.node(u).type.spec;
    if (p.defining || p.definingAsContext || p.isolating) break;
    i.indexOf(u) > -1 ? l = u : s.before(u) == h && i.splice(1, 0, -u);
  }
  let a = i.indexOf(l), c = [], d = r.openStart;
  for (let u = r.content, h = 0; ; h++) {
    let p = u.firstChild;
    if (c.push(p), h == r.openStart) break;
    u = p.content;
  }
  for (let u = d - 1; u >= 0; u--) {
    let h = c[u], p = wi(h.type);
    if (p && !h.sameMarkup(s.node(Math.abs(l) - 1))) d = u;
    else if (p || !h.type.isTextblock) break;
  }
  for (let u = r.openStart; u >= 0; u--) {
    let h = (u + d + 1) % (r.openStart + 1), p = c[h];
    if (p) for (let m = 0; m < i.length; m++) {
      let g = i[(m + a) % i.length], y = true;
      g < 0 && (y = false, g = -g);
      let x = s.node(g - 1), C = s.index(g - 1);
      if (x.canReplaceWith(C, C, p.type, p.marks)) return n2.replace(s.before(g), y ? o.after(g) : t, new S(bs(r.content, 0, r.openStart, h), h, r.openEnd));
    }
  }
  let f = n2.steps.length;
  for (let u = i.length - 1; u >= 0 && (n2.replace(e, t, r), !(n2.steps.length > f)); u--) {
    let h = i[u];
    h < 0 || (e = s.before(h), t = o.after(h));
  }
}
function bs(n2, e, t, r, s) {
  if (e < t) {
    let o = n2.firstChild;
    n2 = n2.replaceChild(0, o.copy(bs(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = s.contentMatchAt(0), i = o.fillBefore(n2).append(n2);
    n2 = i.append(o.matchFragment(i).fillBefore(b.empty, true));
  }
  return n2;
}
function Di(n2, e, t, r) {
  if (!r.isInline && e == t && n2.doc.resolve(e).parent.content.size) {
    let s = Ci(n2.doc, e, r.type);
    s != null && (e = t = s);
  }
  n2.replaceRange(e, t, new S(b.from(r), 0, 0));
}
function Ai(n2, e, t) {
  let r = n2.doc.resolve(e), s = n2.doc.resolve(t);
  if (r.parent.isTextblock && s.parent.isTextblock && r.start() != s.start() && r.parentOffset == 0 && s.parentOffset == 0) {
    let i = r.sharedDepth(t), l = false;
    for (let a = r.depth; a > i; a--) r.node(a).type.spec.isolating && (l = true);
    for (let a = s.depth; a > i; a--) s.node(a).type.spec.isolating && (l = true);
    if (!l) {
      for (let a = r.depth; a > 0 && e == r.start(a); a--) e = r.before(a);
      for (let a = s.depth; a > 0 && t == s.start(a); a--) t = s.before(a);
      r = n2.doc.resolve(e), s = n2.doc.resolve(t);
    }
  }
  let o = ks(r, s);
  for (let i = 0; i < o.length; i++) {
    let l = o[i], a = i == o.length - 1;
    if (a && l == 0 || r.node(l).type.contentMatch.validEnd) return n2.delete(r.start(l), s.end(l));
    if (l > 0 && (a || r.node(l - 1).canReplace(r.index(l - 1), s.indexAfter(l - 1)))) return n2.delete(r.before(l), s.after(l));
  }
  for (let i = 1; i <= r.depth && i <= s.depth; i++) if (e - r.start(i) == r.depth - i && t > r.end(i) && s.end(i) - t != s.depth - i && r.start(i - 1) == s.start(i - 1) && r.node(i - 1).canReplace(r.index(i - 1), s.index(i - 1))) return n2.delete(r.before(i), t);
  n2.delete(e, t);
}
function ks(n2, e) {
  let t = [], r = Math.min(n2.depth, e.depth);
  for (let s = r; s >= 0; s--) {
    let o = n2.start(s);
    if (o < n2.pos - (n2.depth - s) || e.end(s) > e.pos + (e.depth - s) || n2.node(s).type.spec.isolating || e.node(s).type.spec.isolating) break;
    (o == e.start(s) || s == n2.depth && s == e.depth && n2.parent.inlineContent && e.parent.inlineContent && s && e.start(s - 1) == o - 1) && t.push(s);
  }
  return t;
}
class Le extends j {
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t) return P.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in t.attrs) r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let s = t.type.create(r, null, t.marks);
    return P.fromReplace(e, this.pos, this.pos + 1, new S(b.from(s), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return q.empty;
  }
  invert(e) {
    return new Le(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Le(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string") throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Le(t.pos, t.attr, t.value);
  }
}
j.jsonID("attr", Le);
class tt extends j {
  constructor(e, t) {
    super(), this.attr = e, this.value = t;
  }
  apply(e) {
    let t = /* @__PURE__ */ Object.create(null);
    for (let s in e.attrs) t[s] = e.attrs[s];
    t[this.attr] = this.value;
    let r = e.type.create(t, e.content, e.marks);
    return P.ok(r);
  }
  getMap() {
    return q.empty;
  }
  invert(e) {
    return new tt(this.attr, e.attrs[this.attr]);
  }
  map(e) {
    return this;
  }
  toJSON() {
    return { stepType: "docAttr", attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.attr != "string") throw new RangeError("Invalid input for DocAttrStep.fromJSON");
    return new tt(t.attr, t.value);
  }
}
j.jsonID("docAttr", tt);
let je = class extends Error {
};
je = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
je.prototype = Object.create(Error.prototype);
je.prototype.constructor = je;
je.prototype.name = "TransformError";
class Ss {
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new We();
  }
  get before() {
    return this.docs.length ? this.docs[0] : this.doc;
  }
  step(e) {
    let t = this.maybeStep(e);
    if (t.failed) throw new je(t.failed);
    return this;
  }
  maybeStep(e) {
    let t = e.apply(this.doc);
    return t.failed || this.addStep(e, t.doc), t;
  }
  get docChanged() {
    return this.steps.length > 0;
  }
  changedRange() {
    let e = 1e9, t = -1e9;
    for (let r = 0; r < this.mapping.maps.length; r++) {
      let s = this.mapping.maps[r];
      r && (e = s.map(e, 1), t = s.map(t, -1)), s.forEach((o, i, l, a) => {
        e = Math.min(e, l), t = Math.max(t, a);
      });
    }
    return e == 1e9 ? null : { from: e, to: t };
  }
  addStep(e, t) {
    this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = t;
  }
  replace(e, t = e, r = S.empty) {
    let s = Ft(this.doc, e, t, r);
    return s && this.step(s), this;
  }
  replaceWith(e, t, r) {
    return this.replace(e, t, new S(b.from(r), 0, 0));
  }
  delete(e, t) {
    return this.replace(e, t, S.empty);
  }
  insert(e, t) {
    return this.replaceWith(e, e, t);
  }
  replaceRange(e, t, r) {
    return Ei(this, e, t, r), this;
  }
  replaceRangeWith(e, t, r) {
    return Di(this, e, t, r), this;
  }
  deleteRange(e, t) {
    return Ai(this, e, t), this;
  }
  lift(e, t) {
    return hi(this, e, t), this;
  }
  join(e, t = 1) {
    return Mi(this, e, t), this;
  }
  wrap(e, t) {
    return gi(this, e, t), this;
  }
  setBlockType(e, t = e, r, s = null) {
    return yi(this, e, t, r, s), this;
  }
  setNodeMarkup(e, t, r = null, s) {
    return ki(this, e, t, r, s), this;
  }
  setNodeAttribute(e, t, r) {
    return this.step(new Le(e, t, r)), this;
  }
  setDocAttribute(e, t) {
    return this.step(new tt(e, t)), this;
  }
  addNodeMark(e, t) {
    return this.step(new me(e, t)), this;
  }
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r) throw new RangeError("No node at position " + e);
    if (t instanceof Tt) t.isInSet(r.marks) && this.step(new Pe(e, t));
    else {
      let s = r.marks, o, i = [];
      for (; o = t.isInSet(s); ) i.push(new Pe(e, o)), s = o.removeFromSet(s);
      for (let l = i.length - 1; l >= 0; l--) this.step(i[l]);
    }
    return this;
  }
  split(e, t = 1, r) {
    return Si(this, e, t, r), this;
  }
  addMark(e, t, r) {
    return di(this, e, t, r), this;
  }
  removeMark(e, t, r) {
    return fi(this, e, t, r), this;
  }
  clearIncompatible(e, t, r) {
    return Rn(this, e, t, r), this;
  }
}
const Yt = /* @__PURE__ */ Object.create(null);
class w {
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Ii(e.min(t), e.max(t))];
  }
  get anchor() {
    return this.$anchor.pos;
  }
  get head() {
    return this.$head.pos;
  }
  get from() {
    return this.$from.pos;
  }
  get to() {
    return this.$to.pos;
  }
  get $from() {
    return this.ranges[0].$from;
  }
  get $to() {
    return this.ranges[0].$to;
  }
  get empty() {
    let e = this.ranges;
    for (let t = 0; t < e.length; t++) if (e[t].$from.pos != e[t].$to.pos) return false;
    return true;
  }
  content() {
    return this.$from.doc.slice(this.from, this.to, true);
  }
  replace(e, t = S.empty) {
    let r = t.content.lastChild, s = null;
    for (let l = 0; l < t.openEnd; l++) s = r, r = r.lastChild;
    let o = e.steps.length, i = this.ranges;
    for (let l = 0; l < i.length; l++) {
      let { $from: a, $to: c } = i[l], d = e.mapping.slice(o);
      e.replaceRange(d.map(a.pos), d.map(c.pos), l ? S.empty : t), l == 0 && fr(e, o, (r ? r.isInline : s && s.isTextblock) ? -1 : 1);
    }
  }
  replaceWith(e, t) {
    let r = e.steps.length, s = this.ranges;
    for (let o = 0; o < s.length; o++) {
      let { $from: i, $to: l } = s[o], a = e.mapping.slice(r), c = a.map(i.pos), d = a.map(l.pos);
      o ? e.deleteRange(c, d) : (e.replaceRangeWith(c, d, t), fr(e, r, t.isInline ? -1 : 1));
    }
  }
  static findFrom(e, t, r = false) {
    let s = e.parent.inlineContent ? new O(e) : Fe(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (s) return s;
    for (let o = e.depth - 1; o >= 0; o--) {
      let i = t < 0 ? Fe(e.node(0), e.node(o), e.before(o + 1), e.index(o), t, r) : Fe(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, t, r);
      if (i) return i;
    }
    return null;
  }
  static near(e, t = 1) {
    return this.findFrom(e, t) || this.findFrom(e, -t) || new _(e.node(0));
  }
  static atStart(e) {
    return Fe(e, e, 0, 0, 1) || new _(e);
  }
  static atEnd(e) {
    return Fe(e, e, e.content.size, e.childCount, -1) || new _(e);
  }
  static fromJSON(e, t) {
    if (!t || !t.type) throw new RangeError("Invalid input for Selection.fromJSON");
    let r = Yt[t.type];
    if (!r) throw new RangeError(`No selection type ${t.type} defined`);
    return r.fromJSON(e, t);
  }
  static jsonID(e, t) {
    if (e in Yt) throw new RangeError("Duplicate use of selection JSON ID " + e);
    return Yt[e] = t, t.prototype.jsonID = e, t;
  }
  getBookmark() {
    return O.between(this.$anchor, this.$head).getBookmark();
  }
}
w.prototype.visible = true;
class Ii {
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let cr = false;
function dr(n2) {
  !cr && !n2.parent.inlineContent && (cr = true, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n2.parent.type.name + ")"));
}
class O extends w {
  constructor(e, t = e) {
    dr(e), dr(t), super(e, t);
  }
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(e, t) {
    let r = e.resolve(t.map(this.head));
    if (!r.parent.inlineContent) return w.near(r);
    let s = e.resolve(t.map(this.anchor));
    return new O(s.parent.inlineContent ? s : r, r);
  }
  replace(e, t = S.empty) {
    if (super.replace(e, t), t == S.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof O && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Vt(this.anchor, this.head);
  }
  toJSON() {
    return { type: "text", anchor: this.anchor, head: this.head };
  }
  static fromJSON(e, t) {
    if (typeof t.anchor != "number" || typeof t.head != "number") throw new RangeError("Invalid input for TextSelection.fromJSON");
    return new O(e.resolve(t.anchor), e.resolve(t.head));
  }
  static create(e, t, r = t) {
    let s = e.resolve(t);
    return new this(s, r == t ? s : e.resolve(r));
  }
  static between(e, t, r) {
    let s = e.pos - t.pos;
    if ((!r || s) && (r = s >= 0 ? 1 : -1), !t.parent.inlineContent) {
      let o = w.findFrom(t, r, true) || w.findFrom(t, -r, true);
      if (o) t = o.$head;
      else return w.near(t, r);
    }
    return e.parent.inlineContent || (s == 0 ? e = t : (e = (w.findFrom(e, -r, true) || w.findFrom(e, r, true)).$anchor, e.pos < t.pos != s < 0 && (e = t))), new O(e, t);
  }
}
w.jsonID("text", O);
class Vt {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Vt(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return O.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class M extends w {
  constructor(e) {
    let t = e.nodeAfter, r = e.node(0).resolve(e.pos + t.nodeSize);
    super(e, r), this.node = t;
  }
  map(e, t) {
    let { deleted: r, pos: s } = t.mapResult(this.anchor), o = e.resolve(s);
    return r ? w.near(o) : new M(o);
  }
  content() {
    return new S(b.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof M && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new vn(this.anchor);
  }
  static fromJSON(e, t) {
    if (typeof t.anchor != "number") throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new M(e.resolve(t.anchor));
  }
  static create(e, t) {
    return new M(e.resolve(t));
  }
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== false;
  }
}
M.prototype.visible = false;
w.jsonID("node", M);
class vn {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Vt(r, r) : new vn(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && M.isSelectable(r) ? new M(t) : w.near(t);
  }
}
class _ extends w {
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = S.empty) {
    if (t == S.empty) {
      e.delete(0, e.doc.content.size);
      let r = w.atStart(e.doc);
      r.eq(e.selection) || e.setSelection(r);
    } else super.replace(e, t);
  }
  toJSON() {
    return { type: "all" };
  }
  static fromJSON(e) {
    return new _(e);
  }
  map(e) {
    return new _(e);
  }
  eq(e) {
    return e instanceof _;
  }
  getBookmark() {
    return Ri;
  }
}
w.jsonID("all", _);
const Ri = { map() {
  return this;
}, resolve(n2) {
  return new _(n2);
} };
function Fe(n2, e, t, r, s, o = false) {
  if (e.inlineContent) return O.create(n2, t);
  for (let i = r - (s > 0 ? 0 : 1); s > 0 ? i < e.childCount : i >= 0; i += s) {
    let l = e.child(i);
    if (l.isAtom) {
      if (!o && M.isSelectable(l)) return M.create(n2, t - (s < 0 ? l.nodeSize : 0));
    } else {
      let a = Fe(n2, l, t + s, s < 0 ? l.childCount : 0, s, o);
      if (a) return a;
    }
    t += l.nodeSize * s;
  }
  return null;
}
function fr(n2, e, t) {
  let r = n2.steps.length - 1;
  if (r < e) return;
  let s = n2.steps[r];
  if (!(s instanceof I || s instanceof B)) return;
  let o = n2.mapping.maps[r], i;
  o.forEach((l, a, c, d) => {
    i == null && (i = d);
  }), n2.setSelection(w.near(n2.doc.resolve(i), t));
}
const ur = 1, kt = 2, hr = 4;
class Pi extends Ss {
  constructor(e) {
    super(e.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = /* @__PURE__ */ Object.create(null), this.time = Date.now(), this.curSelection = e.selection, this.storedMarks = e.storedMarks;
  }
  get selection() {
    return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
  }
  setSelection(e) {
    if (e.$from.doc != this.doc) throw new RangeError("Selection passed to setSelection must point at the current document");
    return this.curSelection = e, this.curSelectionFor = this.steps.length, this.updated = (this.updated | ur) & ~kt, this.storedMarks = null, this;
  }
  get selectionSet() {
    return (this.updated & ur) > 0;
  }
  setStoredMarks(e) {
    return this.storedMarks = e, this.updated |= kt, this;
  }
  ensureMarks(e) {
    return Tt.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this;
  }
  addStoredMark(e) {
    return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks()));
  }
  removeStoredMark(e) {
    return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks()));
  }
  get storedMarksSet() {
    return (this.updated & kt) > 0;
  }
  addStep(e, t) {
    super.addStep(e, t), this.updated = this.updated & ~kt, this.storedMarks = null;
  }
  setTime(e) {
    return this.time = e, this;
  }
  replaceSelection(e) {
    return this.selection.replace(this, e), this;
  }
  replaceSelectionWith(e, t = true) {
    let r = this.selection;
    return t && (e = e.mark(this.storedMarks || (r.empty ? r.$from.marks() : r.$from.marksAcross(r.$to) || Tt.none))), r.replaceWith(this, e), this;
  }
  deleteSelection() {
    return this.selection.replace(this), this;
  }
  insertText(e, t, r) {
    let s = this.doc.type.schema;
    if (t == null) return e ? this.replaceSelectionWith(s.text(e), true) : this.deleteSelection();
    {
      if (r == null && (r = t), !e) return this.deleteRange(t, r);
      let o = this.storedMarks;
      if (!o) {
        let i = this.doc.resolve(t);
        o = r == t ? i.marks() : i.marksAcross(this.doc.resolve(r));
      }
      return this.replaceRangeWith(t, r, s.text(e, o)), !this.selection.empty && this.selection.to == t + e.length && this.setSelection(w.near(this.selection.$to)), this;
    }
  }
  setMeta(e, t) {
    return this.meta[typeof e == "string" ? e : e.key] = t, this;
  }
  getMeta(e) {
    return this.meta[typeof e == "string" ? e : e.key];
  }
  get isGeneric() {
    for (let e in this.meta) return false;
    return true;
  }
  scrollIntoView() {
    return this.updated |= hr, this;
  }
  get scrolledIntoView() {
    return (this.updated & hr) > 0;
  }
}
function pr(n2, e) {
  return !e || !n2 ? n2 : n2.bind(e);
}
class Xe {
  constructor(e, t, r) {
    this.name = e, this.init = pr(t.init, r), this.apply = pr(t.apply, r);
  }
}
const vi = [new Xe("doc", { init(n2) {
  return n2.doc || n2.schema.topNodeType.createAndFill();
}, apply(n2) {
  return n2.doc;
} }), new Xe("selection", { init(n2, e) {
  return n2.selection || w.atStart(e.doc);
}, apply(n2) {
  return n2.selection;
} }), new Xe("storedMarks", { init(n2) {
  return n2.storedMarks || null;
}, apply(n2, e, t, r) {
  return r.selection.$cursor ? n2.storedMarks : null;
} }), new Xe("scrollToSelection", { init() {
  return 0;
}, apply(n2, e) {
  return n2.scrolledIntoView ? e + 1 : e;
} })];
class Xt {
  constructor(e, t) {
    this.schema = e, this.plugins = [], this.pluginsByKey = /* @__PURE__ */ Object.create(null), this.fields = vi.slice(), t && t.forEach((r) => {
      if (this.pluginsByKey[r.key]) throw new RangeError("Adding different instances of a keyed plugin (" + r.key + ")");
      this.plugins.push(r), this.pluginsByKey[r.key] = r, r.spec.state && this.fields.push(new Xe(r.key, r.spec.state, r));
    });
  }
}
class ze {
  constructor(e) {
    this.config = e;
  }
  get schema() {
    return this.config.schema;
  }
  get plugins() {
    return this.config.plugins;
  }
  apply(e) {
    return this.applyTransaction(e).state;
  }
  filterTransaction(e, t = -1) {
    for (let r = 0; r < this.config.plugins.length; r++) if (r != t) {
      let s = this.config.plugins[r];
      if (s.spec.filterTransaction && !s.spec.filterTransaction.call(s, e, this)) return false;
    }
    return true;
  }
  applyTransaction(e) {
    if (!this.filterTransaction(e)) return { state: this, transactions: [] };
    let t = [e], r = this.applyInner(e), s = null;
    for (; ; ) {
      let o = false;
      for (let i = 0; i < this.config.plugins.length; i++) {
        let l = this.config.plugins[i];
        if (l.spec.appendTransaction) {
          let a = s ? s[i].n : 0, c = s ? s[i].state : this, d = a < t.length && l.spec.appendTransaction.call(l, a ? t.slice(a) : t, c, r);
          if (d && r.filterTransaction(d, i)) {
            if (d.setMeta("appendedTransaction", e), !s) {
              s = [];
              for (let f = 0; f < this.config.plugins.length; f++) s.push(f < i ? { state: r, n: t.length } : { state: this, n: 0 });
            }
            t.push(d), r = r.applyInner(d), o = true;
          }
          s && (s[i] = { state: r, n: t.length });
        }
      }
      if (!o) return { state: r, transactions: t };
    }
  }
  applyInner(e) {
    if (!e.before.eq(this.doc)) throw new RangeError("Applying a mismatched transaction");
    let t = new ze(this.config), r = this.config.fields;
    for (let s = 0; s < r.length; s++) {
      let o = r[s];
      t[o.name] = o.apply(e, this[o.name], this, t);
    }
    return t;
  }
  get tr() {
    return new Pi(this);
  }
  static create(e) {
    let t = new Xt(e.doc ? e.doc.type.schema : e.schema, e.plugins), r = new ze(t);
    for (let s = 0; s < t.fields.length; s++) r[t.fields[s].name] = t.fields[s].init(e, r);
    return r;
  }
  reconfigure(e) {
    let t = new Xt(this.schema, e.plugins), r = t.fields, s = new ze(t);
    for (let o = 0; o < r.length; o++) {
      let i = r[o].name;
      s[i] = this.hasOwnProperty(i) ? this[i] : r[o].init(e, s);
    }
    return s;
  }
  toJSON(e) {
    let t = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
    if (this.storedMarks && (t.storedMarks = this.storedMarks.map((r) => r.toJSON())), e && typeof e == "object") for (let r in e) {
      if (r == "doc" || r == "selection") throw new RangeError("The JSON fields `doc` and `selection` are reserved");
      let s = e[r], o = s.spec.state;
      o && o.toJSON && (t[r] = o.toJSON.call(s, this[s.key]));
    }
    return t;
  }
  static fromJSON(e, t, r) {
    if (!t) throw new RangeError("Invalid input for EditorState.fromJSON");
    if (!e.schema) throw new RangeError("Required config field 'schema' missing");
    let s = new Xt(e.schema, e.plugins), o = new ze(s);
    return s.fields.forEach((i) => {
      if (i.name == "doc") o.doc = Qr.fromJSON(e.schema, t.doc);
      else if (i.name == "selection") o.selection = w.fromJSON(o.doc, t.selection);
      else if (i.name == "storedMarks") t.storedMarks && (o.storedMarks = t.storedMarks.map(e.schema.markFromJSON));
      else {
        if (r) for (let l in r) {
          let a = r[l], c = a.spec.state;
          if (a.key == i.name && c && c.fromJSON && Object.prototype.hasOwnProperty.call(t, l)) {
            o[i.name] = c.fromJSON.call(a, e, t[l], o);
            return;
          }
        }
        o[i.name] = i.init(e, o);
      }
    }), o;
  }
}
function xs(n2, e, t) {
  for (let r in n2) {
    let s = n2[r];
    s instanceof Function ? s = s.bind(e) : r == "handleDOMEvents" && (s = xs(s, e, {})), t[r] = s;
  }
  return t;
}
class ee {
  constructor(e) {
    this.spec = e, this.props = {}, e.props && xs(e.props, this, this.props), this.key = e.key ? e.key.key : Ms("plugin");
  }
  getState(e) {
    return e[this.key];
  }
}
const Zt = /* @__PURE__ */ Object.create(null);
function Ms(n2) {
  return n2 in Zt ? n2 + "$" + ++Zt[n2] : (Zt[n2] = 0, n2 + "$");
}
class Me {
  constructor(e = "key") {
    this.key = Ms(e);
  }
  get(e) {
    return e.config.pluginsByKey[this.key];
  }
  getState(e) {
    return e[this.key];
  }
}
const F = function(n2) {
  for (var e = 0; ; e++) if (n2 = n2.previousSibling, !n2) return e;
}, Ke = function(n2) {
  let e = n2.assignedSlot || n2.parentNode;
  return e && e.nodeType == 11 ? e.host : e;
};
let hn = null;
const oe = function(n2, e, t) {
  let r = hn || (hn = document.createRange());
  return r.setEnd(n2, t ?? n2.nodeValue.length), r.setStart(n2, e || 0), r;
}, Bi = function() {
  hn = null;
}, ve = function(n2, e, t, r) {
  return t && (mr(n2, e, t, r, -1) || mr(n2, e, t, r, 1));
}, $i = /^(img|br|input|textarea|hr)$/i;
function mr(n2, e, t, r, s) {
  for (var o; ; ) {
    if (n2 == t && e == r) return true;
    if (e == (s < 0 ? 0 : Y(n2))) {
      let i = n2.parentNode;
      if (!i || i.nodeType != 1 || ut(n2) || $i.test(n2.nodeName) || n2.contentEditable == "false") return false;
      e = F(n2) + (s < 0 ? 0 : 1), n2 = i;
    } else if (n2.nodeType == 1) {
      let i = n2.childNodes[e + (s < 0 ? -1 : 0)];
      if (i.nodeType == 1 && i.contentEditable == "false") if (!((o = i.pmViewDesc) === null || o === void 0) && o.ignoreForSelection) e += s;
      else return false;
      else n2 = i, e = s < 0 ? Y(n2) : 0;
    } else return false;
  }
}
function Y(n2) {
  return n2.nodeType == 3 ? n2.nodeValue.length : n2.childNodes.length;
}
function Fi(n2, e) {
  for (; ; ) {
    if (n2.nodeType == 3 && e) return n2;
    if (n2.nodeType == 1 && e > 0) {
      if (n2.contentEditable == "false") return null;
      n2 = n2.childNodes[e - 1], e = Y(n2);
    } else if (n2.parentNode && !ut(n2)) e = F(n2), n2 = n2.parentNode;
    else return null;
  }
}
function Vi(n2, e) {
  for (; ; ) {
    if (n2.nodeType == 3 && e < n2.nodeValue.length) return n2;
    if (n2.nodeType == 1 && e < n2.childNodes.length) {
      if (n2.contentEditable == "false") return null;
      n2 = n2.childNodes[e], e = 0;
    } else if (n2.parentNode && !ut(n2)) e = F(n2) + 1, n2 = n2.parentNode;
    else return null;
  }
}
function zi(n2, e, t) {
  for (let r = e == 0, s = e == Y(n2); r || s; ) {
    if (n2 == t) return true;
    let o = F(n2);
    if (n2 = n2.parentNode, !n2) return false;
    r = r && o == 0, s = s && o == Y(n2);
  }
}
function ut(n2) {
  let e;
  for (let t = n2; t && !(e = t.pmViewDesc); t = t.parentNode) ;
  return e && e.node && e.node.isBlock && (e.dom == n2 || e.contentDOM == n2);
}
const zt = function(n2) {
  return n2.focusNode && ve(n2.focusNode, n2.focusOffset, n2.anchorNode, n2.anchorOffset);
};
function Oe(n2, e) {
  let t = document.createEvent("Event");
  return t.initEvent("keydown", true, true), t.keyCode = n2, t.key = t.code = e, t;
}
function Li(n2) {
  let e = n2.activeElement;
  for (; e && e.shadowRoot; ) e = e.shadowRoot.activeElement;
  return e;
}
function Wi(n2, e, t) {
  if (n2.caretPositionFromPoint) try {
    let r = n2.caretPositionFromPoint(e, t);
    if (r) return { node: r.offsetNode, offset: Math.min(Y(r.offsetNode), r.offset) };
  } catch {
  }
  if (n2.caretRangeFromPoint) {
    let r = n2.caretRangeFromPoint(e, t);
    if (r) return { node: r.startContainer, offset: Math.min(Y(r.startContainer), r.startOffset) };
  }
}
const re = typeof navigator < "u" ? navigator : null, gr = typeof document < "u" ? document : null, Ce = re && re.userAgent || "", pn = /Edge\/(\d+)/.exec(Ce), Cs = /MSIE \d/.exec(Ce), mn = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Ce), J = !!(Cs || mn || pn), ge = Cs ? document.documentMode : mn ? +mn[1] : pn ? +pn[1] : 0, Z = !J && /gecko\/(\d+)/i.test(Ce);
Z && +(/Firefox\/(\d+)/.exec(Ce) || [0, 0])[1];
const gn = !J && /Chrome\/(\d+)/.exec(Ce), V = !!gn, Ns = gn ? +gn[1] : 0, W = !J && !!re && /Apple Computer/.test(re.vendor), He = W && (/Mobile\/\w+/.test(Ce) || !!re && re.maxTouchPoints > 2), G = He || (re ? /Mac/.test(re.platform) : false), Os = re ? /Win/.test(re.platform) : false, ie = /Android \d/.test(Ce), ht = !!gr && "webkitFontSmoothing" in gr.documentElement.style, ji = ht ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
function Ki(n2) {
  let e = n2.defaultView && n2.defaultView.visualViewport;
  return e ? { left: 0, right: e.width, top: 0, bottom: e.height } : { left: 0, right: n2.documentElement.clientWidth, top: 0, bottom: n2.documentElement.clientHeight };
}
function se(n2, e) {
  return typeof n2 == "number" ? n2 : n2[e];
}
function Hi(n2) {
  let e = n2.getBoundingClientRect(), t = e.width / n2.offsetWidth || 1, r = e.height / n2.offsetHeight || 1;
  return { left: e.left, right: e.left + n2.clientWidth * t, top: e.top, bottom: e.top + n2.clientHeight * r };
}
function yr(n2, e, t) {
  if (!yn(e) && e.left == 0) return;
  let r = n2.someProp("scrollThreshold") || 0, s = n2.someProp("scrollMargin") || 5, o = n2.dom.ownerDocument;
  for (let i = t || n2.dom; i; ) {
    if (i.nodeType != 1) {
      i = Ke(i);
      continue;
    }
    let l = i, a = l == o.body, c = a ? Ki(o) : Hi(l), d = 0, f = 0;
    if (e.top < c.top + se(r, "top") ? f = -(c.top - e.top + se(s, "top")) : e.bottom > c.bottom - se(r, "bottom") && (f = e.bottom - e.top > c.bottom - c.top ? e.top + se(s, "top") - c.top : e.bottom - c.bottom + se(s, "bottom")), e.left < c.left + se(r, "left") ? d = -(c.left - e.left + se(s, "left")) : e.right > c.right - se(r, "right") && (d = e.right - c.right + se(s, "right")), d || f) if (a) o.defaultView.scrollBy(d, f);
    else {
      let h = l.scrollLeft, p = l.scrollTop;
      f && (l.scrollTop += f), d && (l.scrollLeft += d);
      let m = l.scrollLeft - h, g = l.scrollTop - p;
      e = { left: e.left - m, top: e.top - g, right: e.right - m, bottom: e.bottom - g };
    }
    let u = a ? "fixed" : getComputedStyle(i).position;
    if (/^(fixed|sticky)$/.test(u)) break;
    i = u == "absolute" ? i.offsetParent : Ke(i);
  }
}
function Ji(n2) {
  let e = n2.dom.getBoundingClientRect(), t = Math.max(0, e.top), r, s;
  for (let o = (e.left + e.right) / 2, i = t + 1; i < Math.min(innerHeight, e.bottom); i += 5) {
    let l = n2.root.elementFromPoint(o, i);
    if (!l || l == n2.dom || !n2.dom.contains(l)) continue;
    let a = l.getBoundingClientRect();
    if (a.top >= t - 20) {
      r = l, s = a.top;
      break;
    }
  }
  return { refDOM: r, refTop: s, stack: Ts(n2.dom) };
}
function Ts(n2) {
  let e = [], t = n2.ownerDocument;
  for (let r = n2; r && (e.push({ dom: r, top: r.scrollTop, left: r.scrollLeft }), n2 != t); r = Ke(r)) ;
  return e;
}
function qi({ refDOM: n2, refTop: e, stack: t }) {
  let r = n2 ? n2.getBoundingClientRect().top : 0;
  ws(t, r == 0 ? 0 : r - e);
}
function ws(n2, e) {
  for (let t = 0; t < n2.length; t++) {
    let { dom: r, top: s, left: o } = n2[t];
    r.scrollTop != s + e && (r.scrollTop = s + e), r.scrollLeft != o && (r.scrollLeft = o);
  }
}
let Be = null;
function _i(n2) {
  if (n2.setActive) return n2.setActive();
  if (Be) return n2.focus(Be);
  let e = Ts(n2);
  n2.focus(Be == null ? { get preventScroll() {
    return Be = { preventScroll: true }, true;
  } } : void 0), Be || (Be = false, ws(e, 0));
}
function Es(n2, e) {
  let t, r = 2e8, s, o = 0, i = e.top, l = e.top, a, c;
  for (let d = n2.firstChild, f = 0; d; d = d.nextSibling, f++) {
    let u;
    if (d.nodeType == 1) u = d.getClientRects();
    else if (d.nodeType == 3) u = oe(d).getClientRects();
    else continue;
    for (let h = 0; h < u.length; h++) {
      let p = u[h];
      if (p.top <= i && p.bottom >= l) {
        i = Math.max(p.bottom, i), l = Math.min(p.top, l);
        let m = p.left > e.left ? p.left - e.left : p.right < e.left ? e.left - p.right : 0;
        if (m < r) {
          t = d, r = m, s = m && t.nodeType == 3 ? { left: p.right < e.left ? p.right : p.left, top: e.top } : e, d.nodeType == 1 && m && (o = f + (e.left >= (p.left + p.right) / 2 ? 1 : 0));
          continue;
        }
      } else p.top > e.top && !a && p.left <= e.left && p.right >= e.left && (a = d, c = { left: Math.max(p.left, Math.min(p.right, e.left)), top: p.top });
      !t && (e.left >= p.right && e.top >= p.top || e.left >= p.left && e.top >= p.bottom) && (o = f + 1);
    }
  }
  return !t && a && (t = a, s = c, r = 0), t && t.nodeType == 3 ? Ui(t, s) : !t || r && t.nodeType == 1 ? { node: n2, offset: o } : Es(t, s);
}
function Ui(n2, e) {
  let t = n2.nodeValue.length, r = document.createRange(), s;
  for (let o = 0; o < t; o++) {
    r.setEnd(n2, o + 1), r.setStart(n2, o);
    let i = fe(r, 1);
    if (i.top != i.bottom && Bn(e, i)) {
      s = { node: n2, offset: o + (e.left >= (i.left + i.right) / 2 ? 1 : 0) };
      break;
    }
  }
  return r.detach(), s || { node: n2, offset: 0 };
}
function Bn(n2, e) {
  return n2.left >= e.left - 1 && n2.left <= e.right + 1 && n2.top >= e.top - 1 && n2.top <= e.bottom + 1;
}
function Gi(n2, e) {
  let t = n2.parentNode;
  return t && /^li$/i.test(t.nodeName) && e.left < n2.getBoundingClientRect().left ? t : n2;
}
function Yi(n2, e, t) {
  let { node: r, offset: s } = Es(e, t), o = -1;
  if (r.nodeType == 1 && !r.firstChild) {
    let i = r.getBoundingClientRect();
    o = i.left != i.right && t.left > (i.left + i.right) / 2 ? 1 : -1;
  }
  return n2.docView.posFromDOM(r, s, o);
}
function Xi(n2, e, t, r) {
  let s = -1;
  for (let o = e, i = false; o != n2.dom; ) {
    let l = n2.docView.nearestDesc(o, true), a;
    if (!l) return null;
    if (l.dom.nodeType == 1 && (l.node.isBlock && l.parent || !l.contentDOM) && ((a = l.dom.getBoundingClientRect()).width || a.height) && (l.node.isBlock && l.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(l.dom.nodeName) && (!i && a.left > r.left || a.top > r.top ? s = l.posBefore : (!i && a.right < r.left || a.bottom < r.top) && (s = l.posAfter), i = true), !l.contentDOM && s < 0 && !l.node.isText)) return (l.node.isBlock ? r.top < (a.top + a.bottom) / 2 : r.left < (a.left + a.right) / 2) ? l.posBefore : l.posAfter;
    o = l.dom.parentNode;
  }
  return s > -1 ? s : n2.docView.posFromDOM(e, t, -1);
}
function Ds(n2, e, t) {
  let r = n2.childNodes.length;
  if (r && t.top < t.bottom) for (let s = Math.max(0, Math.min(r - 1, Math.floor(r * (e.top - t.top) / (t.bottom - t.top)) - 2)), o = s; ; ) {
    let i = n2.childNodes[o];
    if (i.nodeType == 1) {
      let l = i.getClientRects();
      for (let a = 0; a < l.length; a++) {
        let c = l[a];
        if (Bn(e, c)) return Ds(i, e, c);
      }
    }
    if ((o = (o + 1) % r) == s) break;
  }
  return n2;
}
function Zi(n2, e) {
  let t = n2.dom.ownerDocument, r, s = 0, o = Wi(t, e.left, e.top);
  o && ({ node: r, offset: s } = o);
  let i = (n2.root.elementFromPoint ? n2.root : t).elementFromPoint(e.left, e.top), l;
  if (!i || !n2.dom.contains(i.nodeType != 1 ? i.parentNode : i)) {
    let c = n2.dom.getBoundingClientRect();
    if (!Bn(e, c) || (i = Ds(n2.dom, e, c), !i)) return null;
  }
  if (W) for (let c = i; r && c; c = Ke(c)) c.draggable && (r = void 0);
  if (i = Gi(i, e), r) {
    if (Z && r.nodeType == 1 && (s = Math.min(s, r.childNodes.length), s < r.childNodes.length)) {
      let d = r.childNodes[s], f;
      d.nodeName == "IMG" && (f = d.getBoundingClientRect()).right <= e.left && f.bottom > e.top && s++;
    }
    let c;
    ht && s && r.nodeType == 1 && (c = r.childNodes[s - 1]).nodeType == 1 && c.contentEditable == "false" && c.getBoundingClientRect().top >= e.top && s--, r == n2.dom && s == r.childNodes.length - 1 && r.lastChild.nodeType == 1 && e.top > r.lastChild.getBoundingClientRect().bottom ? l = n2.state.doc.content.size : (s == 0 || r.nodeType != 1 || r.childNodes[s - 1].nodeName != "BR") && (l = Xi(n2, r, s, e));
  }
  l == null && (l = Yi(n2, i, e));
  let a = n2.docView.nearestDesc(i, true);
  return { pos: l, inside: a ? a.posAtStart - a.border : -1 };
}
function yn(n2) {
  return n2.top < n2.bottom || n2.left < n2.right;
}
function fe(n2, e) {
  let t = n2.getClientRects();
  if (t.length) {
    let r = t[e < 0 ? 0 : t.length - 1];
    if (yn(r)) return r;
  }
  return Array.prototype.find.call(t, yn) || n2.getBoundingClientRect();
}
const Qi = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
function As(n2, e, t) {
  let { node: r, offset: s, atom: o } = n2.docView.domFromPos(e, t < 0 ? -1 : 1), i = ht || Z;
  if (r.nodeType == 3) if (i && (Qi.test(r.nodeValue) || (t < 0 ? !s : s == r.nodeValue.length))) {
    let a = fe(oe(r, s, s), t);
    if (Z && s && /\s/.test(r.nodeValue[s - 1]) && s < r.nodeValue.length) {
      let c = fe(oe(r, s - 1, s - 1), -1);
      if (c.top == a.top) {
        let d = fe(oe(r, s, s + 1), -1);
        if (d.top != a.top) return _e(d, d.left < c.left);
      }
    }
    return a;
  } else {
    let a = s, c = s, d = t < 0 ? 1 : -1;
    return t < 0 && !s ? (c++, d = -1) : t >= 0 && s == r.nodeValue.length ? (a--, d = 1) : t < 0 ? a-- : c++, _e(fe(oe(r, a, c), d), d < 0);
  }
  if (!n2.state.doc.resolve(e - (o || 0)).parent.inlineContent) {
    if (o == null && s && (t < 0 || s == Y(r))) {
      let a = r.childNodes[s - 1];
      if (a.nodeType == 1) return Qt(a.getBoundingClientRect(), false);
    }
    if (o == null && s < Y(r)) {
      let a = r.childNodes[s];
      if (a.nodeType == 1) return Qt(a.getBoundingClientRect(), true);
    }
    return Qt(r.getBoundingClientRect(), t >= 0);
  }
  if (o == null && s && (t < 0 || s == Y(r))) {
    let a = r.childNodes[s - 1], c = a.nodeType == 3 ? oe(a, Y(a) - (i ? 0 : 1)) : a.nodeType == 1 && (a.nodeName != "BR" || !a.nextSibling) ? a : null;
    if (c) return _e(fe(c, 1), false);
  }
  if (o == null && s < Y(r)) {
    let a = r.childNodes[s];
    for (; a.pmViewDesc && a.pmViewDesc.ignoreForCoords; ) a = a.nextSibling;
    let c = a ? a.nodeType == 3 ? oe(a, 0, i ? 0 : 1) : a.nodeType == 1 ? a : null : null;
    if (c) return _e(fe(c, -1), true);
  }
  return _e(fe(r.nodeType == 3 ? oe(r) : r, -t), t >= 0);
}
function _e(n2, e) {
  if (n2.width == 0) return n2;
  let t = e ? n2.left : n2.right;
  return { top: n2.top, bottom: n2.bottom, left: t, right: t };
}
function Qt(n2, e) {
  if (n2.height == 0) return n2;
  let t = e ? n2.top : n2.bottom;
  return { top: t, bottom: t, left: n2.left, right: n2.right };
}
function Is(n2, e, t) {
  let r = n2.state, s = n2.root.activeElement;
  r != e && n2.updateState(e), s != n2.dom && n2.focus();
  try {
    return t();
  } finally {
    r != e && n2.updateState(r), s != n2.dom && s && s.focus();
  }
}
function el(n2, e, t) {
  let r = e.selection, s = t == "up" ? r.$from : r.$to;
  return Is(n2, e, () => {
    let { node: o } = n2.docView.domFromPos(s.pos, t == "up" ? -1 : 1);
    for (; ; ) {
      let l = n2.docView.nearestDesc(o, true);
      if (!l) break;
      if (l.node.isBlock) {
        o = l.contentDOM || l.dom;
        break;
      }
      o = l.dom.parentNode;
    }
    let i = As(n2, s.pos, 1);
    for (let l = o.firstChild; l; l = l.nextSibling) {
      let a;
      if (l.nodeType == 1) a = l.getClientRects();
      else if (l.nodeType == 3) a = oe(l, 0, l.nodeValue.length).getClientRects();
      else continue;
      for (let c = 0; c < a.length; c++) {
        let d = a[c];
        if (d.bottom > d.top + 1 && (t == "up" ? i.top - d.top > (d.bottom - i.top) * 2 : d.bottom - i.bottom > (i.bottom - d.top) * 2)) return false;
      }
    }
    return true;
  });
}
const tl = /[\u0590-\u08ac]/;
function nl(n2, e, t) {
  let { $head: r } = e.selection;
  if (!r.parent.isTextblock) return false;
  let s = r.parentOffset, o = !s, i = s == r.parent.content.size, l = n2.domSelection();
  return l ? !tl.test(r.parent.textContent) || !l.modify ? t == "left" || t == "backward" ? o : i : Is(n2, e, () => {
    let { focusNode: a, focusOffset: c, anchorNode: d, anchorOffset: f } = n2.domSelectionRange(), u = l.caretBidiLevel;
    l.modify("move", t, "character");
    let h = r.depth ? n2.docView.domAfterPos(r.before()) : n2.dom, { focusNode: p, focusOffset: m } = n2.domSelectionRange(), g = p && !h.contains(p.nodeType == 1 ? p : p.parentNode) || a == p && c == m;
    try {
      l.collapse(d, f), a && (a != d || c != f) && l.extend && l.extend(a, c);
    } catch {
    }
    return u != null && (l.caretBidiLevel = u), g;
  }) : r.pos == r.start() || r.pos == r.end();
}
let br = null, kr = null, Sr = false;
function rl(n2, e, t) {
  return br == e && kr == t ? Sr : (br = e, kr = t, Sr = t == "up" || t == "down" ? el(n2, e, t) : nl(n2, e, t));
}
const Q = 0, xr = 1, we = 2, te = 3;
class pt {
  constructor(e, t, r, s) {
    this.parent = e, this.children = t, this.dom = r, this.contentDOM = s, this.dirty = Q, r.pmViewDesc = this;
  }
  matchesWidget(e) {
    return false;
  }
  matchesMark(e) {
    return false;
  }
  matchesNode(e, t, r) {
    return false;
  }
  matchesHack(e) {
    return false;
  }
  parseRule(e) {
    return null;
  }
  stopEvent(e) {
    return false;
  }
  get size() {
    let e = 0;
    for (let t = 0; t < this.children.length; t++) e += this.children[t].size;
    return e;
  }
  get border() {
    return 0;
  }
  destroy() {
    this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0);
    for (let e = 0; e < this.children.length; e++) this.children[e].destroy();
  }
  posBeforeChild(e) {
    for (let t = 0, r = this.posAtStart; ; t++) {
      let s = this.children[t];
      if (s == e) return r;
      r += s.size;
    }
  }
  get posBefore() {
    return this.parent.posBeforeChild(this);
  }
  get posAtStart() {
    return this.parent ? this.parent.posBeforeChild(this) + this.border : 0;
  }
  get posAfter() {
    return this.posBefore + this.size;
  }
  get posAtEnd() {
    return this.posAtStart + this.size - 2 * this.border;
  }
  localPosFromDOM(e, t, r) {
    if (this.contentDOM && this.contentDOM.contains(e.nodeType == 1 ? e : e.parentNode)) if (r < 0) {
      let o, i;
      if (e == this.contentDOM) o = e.childNodes[t - 1];
      else {
        for (; e.parentNode != this.contentDOM; ) e = e.parentNode;
        o = e.previousSibling;
      }
      for (; o && !((i = o.pmViewDesc) && i.parent == this); ) o = o.previousSibling;
      return o ? this.posBeforeChild(i) + i.size : this.posAtStart;
    } else {
      let o, i;
      if (e == this.contentDOM) o = e.childNodes[t];
      else {
        for (; e.parentNode != this.contentDOM; ) e = e.parentNode;
        o = e.nextSibling;
      }
      for (; o && !((i = o.pmViewDesc) && i.parent == this); ) o = o.nextSibling;
      return o ? this.posBeforeChild(i) : this.posAtEnd;
    }
    let s;
    if (e == this.dom && this.contentDOM) s = t > F(this.contentDOM);
    else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) s = e.compareDocumentPosition(this.contentDOM) & 2;
    else if (this.dom.firstChild) {
      if (t == 0) for (let o = e; ; o = o.parentNode) {
        if (o == this.dom) {
          s = false;
          break;
        }
        if (o.previousSibling) break;
      }
      if (s == null && t == e.childNodes.length) for (let o = e; ; o = o.parentNode) {
        if (o == this.dom) {
          s = true;
          break;
        }
        if (o.nextSibling) break;
      }
    }
    return s ?? r > 0 ? this.posAtEnd : this.posAtStart;
  }
  nearestDesc(e, t = false) {
    for (let r = true, s = e; s; s = s.parentNode) {
      let o = this.getDesc(s), i;
      if (o && (!t || o.node)) if (r && (i = o.nodeDOM) && !(i.nodeType == 1 ? i.contains(e.nodeType == 1 ? e : e.parentNode) : i == e)) r = false;
      else return o;
    }
  }
  getDesc(e) {
    let t = e.pmViewDesc;
    for (let r = t; r; r = r.parent) if (r == this) return t;
  }
  posFromDOM(e, t, r) {
    for (let s = e; s; s = s.parentNode) {
      let o = this.getDesc(s);
      if (o) return o.localPosFromDOM(e, t, r);
    }
    return -1;
  }
  descAt(e) {
    for (let t = 0, r = 0; t < this.children.length; t++) {
      let s = this.children[t], o = r + s.size;
      if (r == e && o != r) {
        for (; !s.border && s.children.length; ) for (let i = 0; i < s.children.length; i++) {
          let l = s.children[i];
          if (l.size) {
            s = l;
            break;
          }
        }
        return s;
      }
      if (e < o) return s.descAt(e - r - s.border);
      r = o;
    }
  }
  domFromPos(e, t) {
    if (!this.contentDOM) return { node: this.dom, offset: 0, atom: e + 1 };
    let r = 0, s = 0;
    for (let o = 0; r < this.children.length; r++) {
      let i = this.children[r], l = o + i.size;
      if (l > e || i instanceof Ps) {
        s = e - o;
        break;
      }
      o = l;
    }
    if (s) return this.children[r].domFromPos(s - this.children[r].border, t);
    for (let o; r && !(o = this.children[r - 1]).size && o instanceof Rs && o.side >= 0; r--) ;
    if (t <= 0) {
      let o, i = true;
      for (; o = r ? this.children[r - 1] : null, !(!o || o.dom.parentNode == this.contentDOM); r--, i = false) ;
      return o && t && i && !o.border && !o.domAtom ? o.domFromPos(o.size, t) : { node: this.contentDOM, offset: o ? F(o.dom) + 1 : 0 };
    } else {
      let o, i = true;
      for (; o = r < this.children.length ? this.children[r] : null, !(!o || o.dom.parentNode == this.contentDOM); r++, i = false) ;
      return o && i && !o.border && !o.domAtom ? o.domFromPos(0, t) : { node: this.contentDOM, offset: o ? F(o.dom) : this.contentDOM.childNodes.length };
    }
  }
  parseRange(e, t, r = 0) {
    if (this.children.length == 0) return { node: this.contentDOM, from: e, to: t, fromOffset: 0, toOffset: this.contentDOM.childNodes.length };
    let s = -1, o = -1;
    for (let i = r, l = 0; ; l++) {
      let a = this.children[l], c = i + a.size;
      if (s == -1 && e <= c) {
        let d = i + a.border;
        if (e >= d && t <= c - a.border && a.node && a.contentDOM && this.contentDOM.contains(a.contentDOM)) return a.parseRange(e, t, d);
        e = i;
        for (let f = l; f > 0; f--) {
          let u = this.children[f - 1];
          if (u.size && u.dom.parentNode == this.contentDOM && !u.emptyChildAt(1)) {
            s = F(u.dom) + 1;
            break;
          }
          e -= u.size;
        }
        s == -1 && (s = 0);
      }
      if (s > -1 && (c > t || l == this.children.length - 1)) {
        t = c;
        for (let d = l + 1; d < this.children.length; d++) {
          let f = this.children[d];
          if (f.size && f.dom.parentNode == this.contentDOM && !f.emptyChildAt(-1)) {
            o = F(f.dom);
            break;
          }
          t += f.size;
        }
        o == -1 && (o = this.contentDOM.childNodes.length);
        break;
      }
      i = c;
    }
    return { node: this.contentDOM, from: e, to: t, fromOffset: s, toOffset: o };
  }
  emptyChildAt(e) {
    if (this.border || !this.contentDOM || !this.children.length) return false;
    let t = this.children[e < 0 ? 0 : this.children.length - 1];
    return t.size == 0 || t.emptyChildAt(e);
  }
  domAfterPos(e) {
    let { node: t, offset: r } = this.domFromPos(e, 0);
    if (t.nodeType != 1 || r == t.childNodes.length) throw new RangeError("No node after pos " + e);
    return t.childNodes[r];
  }
  setSelection(e, t, r, s = false) {
    let o = Math.min(e, t), i = Math.max(e, t);
    for (let h = 0, p = 0; h < this.children.length; h++) {
      let m = this.children[h], g = p + m.size;
      if (o > p && i < g) return m.setSelection(e - p - m.border, t - p - m.border, r, s);
      p = g;
    }
    let l = this.domFromPos(e, e ? -1 : 1), a = t == e ? l : this.domFromPos(t, t ? -1 : 1), c = r.root.getSelection(), d = r.domSelectionRange(), f = false;
    if ((Z || W) && e == t) {
      let { node: h, offset: p } = l;
      if (h.nodeType == 3) {
        if (f = !!(p && h.nodeValue[p - 1] == `
`), f && p == h.nodeValue.length) for (let m = h, g; m; m = m.parentNode) {
          if (g = m.nextSibling) {
            g.nodeName == "BR" && (l = a = { node: g.parentNode, offset: F(g) + 1 });
            break;
          }
          let y = m.pmViewDesc;
          if (y && y.node && y.node.isBlock) break;
        }
      } else {
        let m = h.childNodes[p - 1];
        f = m && (m.nodeName == "BR" || m.contentEditable == "false");
      }
    }
    if (Z && d.focusNode && d.focusNode != a.node && d.focusNode.nodeType == 1) {
      let h = d.focusNode.childNodes[d.focusOffset];
      h && h.contentEditable == "false" && (s = true);
    }
    if (!(s || f && W) && ve(l.node, l.offset, d.anchorNode, d.anchorOffset) && ve(a.node, a.offset, d.focusNode, d.focusOffset)) return;
    let u = false;
    if ((c.extend || e == t) && !(f && Z)) {
      c.collapse(l.node, l.offset);
      try {
        e != t && c.extend(a.node, a.offset), u = true;
      } catch {
      }
    }
    if (!u) {
      if (e > t) {
        let p = l;
        l = a, a = p;
      }
      let h = document.createRange();
      h.setEnd(a.node, a.offset), h.setStart(l.node, l.offset), c.removeAllRanges(), c.addRange(h);
    }
  }
  ignoreMutation(e) {
    return !this.contentDOM && e.type != "selection";
  }
  get contentLost() {
    return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM);
  }
  markDirty(e, t) {
    for (let r = 0, s = 0; s < this.children.length; s++) {
      let o = this.children[s], i = r + o.size;
      if (r == i ? e <= i && t >= r : e < i && t > r) {
        let l = r + o.border, a = i - o.border;
        if (e >= l && t <= a) {
          this.dirty = e == r || t == i ? we : xr, e == l && t == a && (o.contentLost || o.dom.parentNode != this.contentDOM) ? o.dirty = te : o.markDirty(e - l, t - l);
          return;
        } else o.dirty = o.dom == o.contentDOM && o.dom.parentNode == this.contentDOM && !o.children.length ? we : te;
      }
      r = i;
    }
    this.dirty = we;
  }
  markParentsDirty() {
    let e = 1;
    for (let t = this.parent; t; t = t.parent, e++) {
      let r = e == 1 ? we : xr;
      t.dirty < r && (t.dirty = r);
    }
  }
  get domAtom() {
    return false;
  }
  get ignoreForCoords() {
    return false;
  }
  get ignoreForSelection() {
    return false;
  }
  isText(e) {
    return false;
  }
}
class Rs extends pt {
  constructor(e, t, r, s) {
    let o, i = t.type.toDOM;
    if (typeof i == "function" && (i = i(r, () => {
      if (!o) return s;
      if (o.parent) return o.parent.posBeforeChild(o);
    })), !t.type.spec.raw) {
      if (i.nodeType != 1) {
        let l = document.createElement("span");
        l.appendChild(i), i = l;
      }
      i.hasAttribute("contenteditable") || (i.contentEditable = "false"), i.classList.add("ProseMirror-widget");
    }
    super(e, [], i, null), this.widget = t, this.widget = t, o = this;
  }
  matchesWidget(e) {
    return this.dirty == Q && e.type.eq(this.widget.type);
  }
  parseRule() {
    return { ignore: true };
  }
  stopEvent(e) {
    let t = this.widget.spec.stopEvent;
    return t ? t(e) : false;
  }
  ignoreMutation(e) {
    return e.type != "selection" || this.widget.spec.ignoreSelection;
  }
  destroy() {
    this.widget.type.destroy(this.dom), super.destroy();
  }
  get domAtom() {
    return true;
  }
  get ignoreForSelection() {
    return !!this.widget.type.spec.relaxedSide;
  }
  get side() {
    return this.widget.type.side;
  }
}
class sl extends pt {
  constructor(e, t, r, s) {
    super(e, [], t, null), this.textDOM = r, this.text = s;
  }
  get size() {
    return this.text.length;
  }
  localPosFromDOM(e, t) {
    return e != this.textDOM ? this.posAtStart + (t ? this.size : 0) : this.posAtStart + t;
  }
  domFromPos(e) {
    return { node: this.textDOM, offset: e };
  }
  ignoreMutation(e) {
    return e.type === "characterData" && e.target.nodeValue == e.oldValue;
  }
}
class ye extends pt {
  constructor(e, t, r, s, o) {
    super(e, [], r, s), this.mark = t, this.spec = o;
  }
  static create(e, t, r, s) {
    let o = s.nodeViews[t.type.name], i = o && o(t, s, r);
    return (!i || !i.dom) && (i = ct.renderSpec(document, t.type.spec.toDOM(t, r), null, t.attrs)), new ye(e, t, i.dom, i.contentDOM || i.dom, i);
  }
  parseRule() {
    return this.dirty & te || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM };
  }
  matchesMark(e) {
    return this.dirty != te && this.mark.eq(e);
  }
  markDirty(e, t) {
    if (super.markDirty(e, t), this.dirty != Q) {
      let r = this.parent;
      for (; !r.node; ) r = r.parent;
      r.dirty < this.dirty && (r.dirty = this.dirty), this.dirty = Q;
    }
  }
  slice(e, t, r) {
    let s = ye.create(this.parent, this.mark, true, r), o = this.children, i = this.size;
    t < i && (o = kn(o, t, i, r)), e > 0 && (o = kn(o, 0, e, r));
    for (let l = 0; l < o.length; l++) o[l].parent = s;
    return s.children = o, s;
  }
  ignoreMutation(e) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
}
class be extends pt {
  constructor(e, t, r, s, o, i, l) {
    super(e, [], o, i), this.node = t, this.outerDeco = r, this.innerDeco = s, this.nodeDOM = l;
  }
  static create(e, t, r, s, o, i) {
    let l = o.nodeViews[t.type.name], a, c = l && l(t, o, () => {
      if (!a) return i;
      if (a.parent) return a.parent.posBeforeChild(a);
    }, r, s), d = c && c.dom, f = c && c.contentDOM;
    if (t.isText) {
      if (!d) d = document.createTextNode(t.text);
      else if (d.nodeType != 3) throw new RangeError("Text must be rendered as a DOM text node");
    } else d || ({ dom: d, contentDOM: f } = ct.renderSpec(document, t.type.spec.toDOM(t), null, t.attrs));
    !f && !t.isText && d.nodeName != "BR" && (d.hasAttribute("contenteditable") || (d.contentEditable = "false"), t.type.spec.draggable && (d.draggable = true));
    let u = d;
    return d = $s(d, r, t), c ? a = new ol(e, t, r, s, d, f || null, u, c) : t.isText ? new Lt(e, t, r, s, d, u) : new be(e, t, r, s, d, f || null, u);
  }
  parseRule(e) {
    if (this.node.type.spec.reparseInView) return null;
    let t = { node: this.node.type.name, attrs: this.node.attrs };
    if (this.node.type.whitespace == "pre" && (t.preserveWhitespace = "full"), !this.contentDOM) t.getContent = () => this.node.content;
    else if (!this.contentLost) t.contentElement = this.contentDOM;
    else {
      for (let r = this.children.length - 1; r >= 0; r--) {
        let s = this.children[r];
        if (this.dom.contains(s.dom.parentNode)) {
          t.contentElement = s.dom.parentNode;
          break;
        }
      }
      if (!t.contentElement) {
        let r = e && e.find((s) => s.nodeType == 1 && e.indexOf(s.parentNode) < 0 && this.dom.contains(s));
        r ? t.contentElement = r : t.getContent = () => b.empty;
      }
    }
    return t;
  }
  matchesNode(e, t, r) {
    return this.dirty == Q && e.eq(this.node) && Dt(t, this.outerDeco) && r.eq(this.innerDeco);
  }
  get size() {
    return this.node.nodeSize;
  }
  get border() {
    return this.node.isLeaf ? 0 : 1;
  }
  updateChildren(e, t) {
    let r = this.node.inlineContent, s = t, o = e.composing ? this.localCompositionInfo(e, t) : null, i = o && o.pos > -1 ? o : null, l = o && o.pos < 0, a = new ll(this, i && i.node, e);
    dl(this.node, this.innerDeco, (c, d, f) => {
      c.spec.marks ? a.syncToMarks(c.spec.marks, r, e, d) : c.type.side >= 0 && !f && a.syncToMarks(d == this.node.childCount ? Tt.none : this.node.child(d).marks, r, e, d), a.placeWidget(c, e, s);
    }, (c, d, f, u) => {
      a.syncToMarks(c.marks, r, e, u);
      let h;
      a.findNodeMatch(c, d, f, u) || l && e.state.selection.from > s && e.state.selection.to < s + c.nodeSize && (h = a.findIndexWithChild(o.node)) > -1 && a.updateNodeAt(c, d, f, h, e) || a.updateNextNode(c, d, f, e, u, s) || a.addNode(c, d, f, e, s), s += c.nodeSize;
    }), a.syncToMarks([], r, e, 0), this.node.isTextblock && a.addTextblockHacks(), a.destroyRest(), (a.changed || this.dirty == we) && (i && this.protectLocalComposition(e, i), vs(this.contentDOM, this.children, e), He && fl(this.dom));
  }
  localCompositionInfo(e, t) {
    let { from: r, to: s } = e.state.selection;
    if (!(e.state.selection instanceof O) || r < t || s > t + this.node.content.size) return null;
    let o = e.input.compositionNode;
    if (!o || !this.dom.contains(o.parentNode)) return null;
    if (this.node.inlineContent) {
      let i = o.nodeValue, l = ul(this.node.content, i, r - t, s - t);
      return l < 0 ? null : { node: o, pos: l, text: i };
    } else return { node: o, pos: -1, text: "" };
  }
  protectLocalComposition(e, { node: t, pos: r, text: s }) {
    if (this.getDesc(t)) return;
    let o = t;
    for (; o.parentNode != this.contentDOM; o = o.parentNode) {
      for (; o.previousSibling; ) o.parentNode.removeChild(o.previousSibling);
      for (; o.nextSibling; ) o.parentNode.removeChild(o.nextSibling);
      o.pmViewDesc && (o.pmViewDesc = void 0);
    }
    let i = new sl(this, o, t, s);
    e.input.compositionNodes.push(i), this.children = kn(this.children, r, r + s.length, e, i);
  }
  update(e, t, r, s) {
    return this.dirty == te || !e.sameMarkup(this.node) ? false : (this.updateInner(e, t, r, s), true);
  }
  updateInner(e, t, r, s) {
    this.updateOuterDeco(t), this.node = e, this.innerDeco = r, this.contentDOM && this.updateChildren(s, this.posAtStart), this.dirty = Q;
  }
  updateOuterDeco(e) {
    if (Dt(e, this.outerDeco)) return;
    let t = this.nodeDOM.nodeType != 1, r = this.dom;
    this.dom = Bs(this.dom, this.nodeDOM, bn(this.outerDeco, this.node, t), bn(e, this.node, t)), this.dom != r && (r.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e;
  }
  selectNode() {
    this.nodeDOM.nodeType == 1 && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = true));
  }
  deselectNode() {
    this.nodeDOM.nodeType == 1 && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
  }
  get domAtom() {
    return this.node.isAtom;
  }
}
function Mr(n2, e, t, r, s) {
  $s(r, e, n2);
  let o = new be(void 0, n2, e, t, r, r, r);
  return o.contentDOM && o.updateChildren(s, 0), o;
}
class Lt extends be {
  constructor(e, t, r, s, o, i) {
    super(e, t, r, s, o, null, i);
  }
  parseRule() {
    let e = this.nodeDOM.parentNode;
    for (; e && e != this.dom && !e.pmIsDeco; ) e = e.parentNode;
    return { skip: e || true };
  }
  update(e, t, r, s) {
    return this.dirty == te || this.dirty != Q && !this.inParent() || !e.sameMarkup(this.node) ? false : (this.updateOuterDeco(t), (this.dirty != Q || e.text != this.node.text) && e.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e.text, s.trackWrites == this.nodeDOM && (s.trackWrites = null)), this.node = e, this.dirty = Q, true);
  }
  inParent() {
    let e = this.parent.contentDOM;
    for (let t = this.nodeDOM; t; t = t.parentNode) if (t == e) return true;
    return false;
  }
  domFromPos(e) {
    return { node: this.nodeDOM, offset: e };
  }
  localPosFromDOM(e, t, r) {
    return e == this.nodeDOM ? this.posAtStart + Math.min(t, this.node.text.length) : super.localPosFromDOM(e, t, r);
  }
  ignoreMutation(e) {
    return e.type != "characterData" && e.type != "selection";
  }
  slice(e, t, r) {
    let s = this.node.cut(e, t), o = document.createTextNode(s.text);
    return new Lt(this.parent, s, this.outerDeco, this.innerDeco, o, o);
  }
  markDirty(e, t) {
    super.markDirty(e, t), this.dom != this.nodeDOM && (e == 0 || t == this.nodeDOM.nodeValue.length) && (this.dirty = te);
  }
  get domAtom() {
    return false;
  }
  isText(e) {
    return this.node.text == e;
  }
}
class Ps extends pt {
  parseRule() {
    return { ignore: true };
  }
  matchesHack(e) {
    return this.dirty == Q && this.dom.nodeName == e;
  }
  get domAtom() {
    return true;
  }
  get ignoreForCoords() {
    return this.dom.nodeName == "IMG";
  }
}
class ol extends be {
  constructor(e, t, r, s, o, i, l, a) {
    super(e, t, r, s, o, i, l), this.spec = a;
  }
  update(e, t, r, s) {
    if (this.dirty == te) return false;
    if (this.spec.update && (this.node.type == e.type || this.spec.multiType)) {
      let o = this.spec.update(e, t, r);
      return o && this.updateInner(e, t, r, s), o;
    } else return !this.contentDOM && !e.isLeaf ? false : super.update(e, t, r, s);
  }
  selectNode() {
    this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
  }
  deselectNode() {
    this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
  }
  setSelection(e, t, r, s) {
    this.spec.setSelection ? this.spec.setSelection(e, t, r.root) : super.setSelection(e, t, r, s);
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
  stopEvent(e) {
    return this.spec.stopEvent ? this.spec.stopEvent(e) : false;
  }
  ignoreMutation(e) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
  }
}
function vs(n2, e, t) {
  let r = n2.firstChild, s = false;
  for (let o = 0; o < e.length; o++) {
    let i = e[o], l = i.dom;
    if (l.parentNode == n2) {
      for (; l != r; ) r = Cr(r), s = true;
      r = r.nextSibling;
    } else s = true, n2.insertBefore(l, r);
    if (i instanceof ye) {
      let a = r ? r.previousSibling : n2.lastChild;
      vs(i.contentDOM, i.children, t), r = a ? a.nextSibling : n2.firstChild;
    }
  }
  for (; r; ) r = Cr(r), s = true;
  s && t.trackWrites == n2 && (t.trackWrites = null);
}
const Qe = function(n2) {
  n2 && (this.nodeName = n2);
};
Qe.prototype = /* @__PURE__ */ Object.create(null);
const Ee = [new Qe()];
function bn(n2, e, t) {
  if (n2.length == 0) return Ee;
  let r = t ? Ee[0] : new Qe(), s = [r];
  for (let o = 0; o < n2.length; o++) {
    let i = n2[o].type.attrs;
    if (i) {
      i.nodeName && s.push(r = new Qe(i.nodeName));
      for (let l in i) {
        let a = i[l];
        a != null && (t && s.length == 1 && s.push(r = new Qe(e.isInline ? "span" : "div")), l == "class" ? r.class = (r.class ? r.class + " " : "") + a : l == "style" ? r.style = (r.style ? r.style + ";" : "") + a : l != "nodeName" && (r[l] = a));
      }
    }
  }
  return s;
}
function Bs(n2, e, t, r) {
  if (t == Ee && r == Ee) return e;
  let s = e;
  for (let o = 0; o < r.length; o++) {
    let i = r[o], l = t[o];
    if (o) {
      let a;
      l && l.nodeName == i.nodeName && s != n2 && (a = s.parentNode) && a.nodeName.toLowerCase() == i.nodeName || (a = document.createElement(i.nodeName), a.pmIsDeco = true, a.appendChild(s), l = Ee[0]), s = a;
    }
    il(s, l || Ee[0], i);
  }
  return s;
}
function il(n2, e, t) {
  for (let r in e) r != "class" && r != "style" && r != "nodeName" && !(r in t) && n2.removeAttribute(r);
  for (let r in t) r != "class" && r != "style" && r != "nodeName" && t[r] != e[r] && n2.setAttribute(r, t[r]);
  if (e.class != t.class) {
    let r = e.class ? e.class.split(" ").filter(Boolean) : [], s = t.class ? t.class.split(" ").filter(Boolean) : [];
    for (let o = 0; o < r.length; o++) s.indexOf(r[o]) == -1 && n2.classList.remove(r[o]);
    for (let o = 0; o < s.length; o++) r.indexOf(s[o]) == -1 && n2.classList.add(s[o]);
    n2.classList.length == 0 && n2.removeAttribute("class");
  }
  if (e.style != t.style) {
    if (e.style) {
      let r = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g, s;
      for (; s = r.exec(e.style); ) n2.style.removeProperty(s[1]);
    }
    t.style && (n2.style.cssText += t.style);
  }
}
function $s(n2, e, t) {
  return Bs(n2, n2, Ee, bn(e, t, n2.nodeType != 1));
}
function Dt(n2, e) {
  if (n2.length != e.length) return false;
  for (let t = 0; t < n2.length; t++) if (!n2[t].type.eq(e[t].type)) return false;
  return true;
}
function Cr(n2) {
  let e = n2.nextSibling;
  return n2.parentNode.removeChild(n2), e;
}
class ll {
  constructor(e, t, r) {
    this.lock = t, this.view = r, this.index = 0, this.stack = [], this.changed = false, this.top = e, this.preMatch = al(e.node.content, e);
  }
  destroyBetween(e, t) {
    if (e != t) {
      for (let r = e; r < t; r++) this.top.children[r].destroy();
      this.top.children.splice(e, t - e), this.changed = true;
    }
  }
  destroyRest() {
    this.destroyBetween(this.index, this.top.children.length);
  }
  syncToMarks(e, t, r, s) {
    let o = 0, i = this.stack.length >> 1, l = Math.min(i, e.length);
    for (; o < l && (o == i - 1 ? this.top : this.stack[o + 1 << 1]).matchesMark(e[o]) && e[o].type.spec.spanning !== false; ) o++;
    for (; o < i; ) this.destroyRest(), this.top.dirty = Q, this.index = this.stack.pop(), this.top = this.stack.pop(), i--;
    for (; i < e.length; ) {
      this.stack.push(this.top, this.index + 1);
      let a = -1, c = this.top.children.length;
      s < this.preMatch.index && (c = Math.min(this.index + 3, c));
      for (let d = this.index; d < c; d++) {
        let f = this.top.children[d];
        if (f.matchesMark(e[i]) && !this.isLocked(f.dom)) {
          a = d;
          break;
        }
      }
      if (a < 0 && this.index < this.top.children.length) {
        let d = this.top.children[this.index];
        d instanceof ye && d.dirty != te && d.mark.type == e[i].type && d.spec.update && !this.isLocked(d.dom) && d.spec.update(e[i]) && (d.mark = e[i], a = this.index, this.changed = true);
      }
      if (a > -1) a > this.index && (this.changed = true, this.destroyBetween(this.index, a)), this.top = this.top.children[this.index];
      else {
        let d = ye.create(this.top, e[i], t, r);
        this.top.children.splice(this.index, 0, d), this.top = d, this.changed = true;
      }
      this.index = 0, i++;
    }
  }
  findNodeMatch(e, t, r, s) {
    let o = -1, i;
    if (s >= this.preMatch.index && (i = this.preMatch.matches[s - this.preMatch.index]).parent == this.top && i.matchesNode(e, t, r)) o = this.top.children.indexOf(i, this.index);
    else for (let l = this.index, a = Math.min(this.top.children.length, l + 5); l < a; l++) {
      let c = this.top.children[l];
      if (c.matchesNode(e, t, r) && !this.preMatch.matched.has(c)) {
        o = l;
        break;
      }
    }
    return o < 0 ? false : (this.destroyBetween(this.index, o), this.index++, true);
  }
  updateNodeAt(e, t, r, s, o) {
    let i = this.top.children[s];
    return i.dirty == te && i.dom == i.contentDOM && (i.dirty = we), i.update(e, t, r, o) ? (this.destroyBetween(this.index, s), this.index++, true) : false;
  }
  findIndexWithChild(e) {
    for (; ; ) {
      let t = e.parentNode;
      if (!t) return -1;
      if (t == this.top.contentDOM) {
        let r = e.pmViewDesc;
        if (r) {
          for (let s = this.index; s < this.top.children.length; s++) if (this.top.children[s] == r) return s;
        }
        return -1;
      }
      e = t;
    }
  }
  updateNextNode(e, t, r, s, o, i) {
    for (let l = this.index; l < this.top.children.length; l++) {
      let a = this.top.children[l];
      if (a instanceof be) {
        let c = this.preMatch.matched.get(a);
        if (c != null && c != o) return false;
        let d = a.dom, f, u = this.isLocked(d) && !(e.isText && a.node && a.node.isText && a.nodeDOM.nodeValue == e.text && a.dirty != te && Dt(t, a.outerDeco));
        if (!u && a.update(e, t, r, s)) return this.destroyBetween(this.index, l), a.dom != d && (this.changed = true), this.index++, true;
        if (!u && (f = this.recreateWrapper(a, e, t, r, s, i))) return this.destroyBetween(this.index, l), this.top.children[this.index] = f, f.contentDOM && (f.dirty = we, f.updateChildren(s, i + 1), f.dirty = Q), this.changed = true, this.index++, true;
        break;
      }
    }
    return false;
  }
  recreateWrapper(e, t, r, s, o, i) {
    if (e.dirty || t.isAtom || !e.children.length || !e.node.content.eq(t.content) || !Dt(r, e.outerDeco) || !s.eq(e.innerDeco)) return null;
    let l = be.create(this.top, t, r, s, o, i);
    if (l.contentDOM) {
      l.children = e.children, e.children = [];
      for (let a of l.children) a.parent = l;
    }
    return e.destroy(), l;
  }
  addNode(e, t, r, s, o) {
    let i = be.create(this.top, e, t, r, s, o);
    i.contentDOM && i.updateChildren(s, o + 1), this.top.children.splice(this.index++, 0, i), this.changed = true;
  }
  placeWidget(e, t, r) {
    let s = this.index < this.top.children.length ? this.top.children[this.index] : null;
    if (s && s.matchesWidget(e) && (e == s.widget || !s.widget.type.toDOM.parentNode)) this.index++;
    else {
      let o = new Rs(this.top, e, t, r);
      this.top.children.splice(this.index++, 0, o), this.changed = true;
    }
  }
  addTextblockHacks() {
    let e = this.top.children[this.index - 1], t = this.top;
    for (; e instanceof ye; ) t = e, e = t.children[t.children.length - 1];
    (!e || !(e instanceof Lt) || /\n$/.test(e.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e.node.text)) && ((W || V) && e && e.dom.contentEditable == "false" && this.addHackNode("IMG", t), this.addHackNode("BR", this.top));
  }
  addHackNode(e, t) {
    if (t == this.top && this.index < t.children.length && t.children[this.index].matchesHack(e)) this.index++;
    else {
      let r = document.createElement(e);
      e == "IMG" && (r.className = "ProseMirror-separator", r.alt = ""), e == "BR" && (r.className = "ProseMirror-trailingBreak");
      let s = new Ps(this.top, [], r, null);
      t != this.top ? t.children.push(s) : t.children.splice(this.index++, 0, s), this.changed = true;
    }
  }
  isLocked(e) {
    return this.lock && (e == this.lock || e.nodeType == 1 && e.contains(this.lock.parentNode));
  }
}
function al(n2, e) {
  let t = e, r = t.children.length, s = n2.childCount, o = /* @__PURE__ */ new Map(), i = [];
  e: for (; s > 0; ) {
    let l;
    for (; ; ) if (r) {
      let c = t.children[r - 1];
      if (c instanceof ye) t = c, r = c.children.length;
      else {
        l = c, r--;
        break;
      }
    } else {
      if (t == e) break e;
      r = t.parent.children.indexOf(t), t = t.parent;
    }
    let a = l.node;
    if (a) {
      if (a != n2.child(s - 1)) break;
      --s, o.set(l, s), i.push(l);
    }
  }
  return { index: s, matched: o, matches: i.reverse() };
}
function cl(n2, e) {
  return n2.type.side - e.type.side;
}
function dl(n2, e, t, r) {
  let s = e.locals(n2), o = 0;
  if (s.length == 0) {
    for (let c = 0; c < n2.childCount; c++) {
      let d = n2.child(c);
      r(d, s, e.forChild(o, d), c), o += d.nodeSize;
    }
    return;
  }
  let i = 0, l = [], a = null;
  for (let c = 0; ; ) {
    let d, f;
    for (; i < s.length && s[i].to == o; ) {
      let g = s[i++];
      g.widget && (d ? (f || (f = [d])).push(g) : d = g);
    }
    if (d) if (f) {
      f.sort(cl);
      for (let g = 0; g < f.length; g++) t(f[g], c, !!a);
    } else t(d, c, !!a);
    let u, h;
    if (a) h = -1, u = a, a = null;
    else if (c < n2.childCount) h = c, u = n2.child(c++);
    else break;
    for (let g = 0; g < l.length; g++) l[g].to <= o && l.splice(g--, 1);
    for (; i < s.length && s[i].from <= o && s[i].to > o; ) l.push(s[i++]);
    let p = o + u.nodeSize;
    if (u.isText) {
      let g = p;
      i < s.length && s[i].from < g && (g = s[i].from);
      for (let y = 0; y < l.length; y++) l[y].to < g && (g = l[y].to);
      g < p && (a = u.cut(g - o), u = u.cut(0, g - o), p = g, h = -1);
    } else for (; i < s.length && s[i].to < p; ) i++;
    let m = u.isInline && !u.isLeaf ? l.filter((g) => !g.inline) : l.slice();
    r(u, m, e.forChild(o, u), h), o = p;
  }
}
function fl(n2) {
  if (n2.nodeName == "UL" || n2.nodeName == "OL") {
    let e = n2.style.cssText;
    n2.style.cssText = e + "; list-style: square !important", window.getComputedStyle(n2).listStyle, n2.style.cssText = e;
  }
}
function ul(n2, e, t, r) {
  for (let s = 0, o = 0; s < n2.childCount && o <= r; ) {
    let i = n2.child(s++), l = o;
    if (o += i.nodeSize, !i.isText) continue;
    let a = i.text;
    for (; s < n2.childCount; ) {
      let c = n2.child(s++);
      if (o += c.nodeSize, !c.isText) break;
      a += c.text;
    }
    if (o >= t) {
      if (o >= r && a.slice(r - e.length - l, r - l) == e) return r - e.length;
      let c = l < r ? a.lastIndexOf(e, r - l - 1) : -1;
      if (c >= 0 && c + e.length + l >= t) return l + c;
      if (t == r && a.length >= r + e.length - l && a.slice(r - l, r - l + e.length) == e) return r;
    }
  }
  return -1;
}
function kn(n2, e, t, r, s) {
  let o = [];
  for (let i = 0, l = 0; i < n2.length; i++) {
    let a = n2[i], c = l, d = l += a.size;
    c >= t || d <= e ? o.push(a) : (c < e && o.push(a.slice(0, e - c, r)), s && (o.push(s), s = void 0), d > t && o.push(a.slice(t - c, a.size, r)));
  }
  return o;
}
function $n(n2, e = null) {
  let t = n2.domSelectionRange(), r = n2.state.doc;
  if (!t.focusNode) return null;
  let s = n2.docView.nearestDesc(t.focusNode), o = s && s.size == 0, i = n2.docView.posFromDOM(t.focusNode, t.focusOffset, 1);
  if (i < 0) return null;
  let l = r.resolve(i), a, c;
  if (zt(t)) {
    for (a = i; s && !s.node; ) s = s.parent;
    let f = s.node;
    if (s && f.isAtom && M.isSelectable(f) && s.parent && !(f.isInline && zi(t.focusNode, t.focusOffset, s.dom))) {
      let u = s.posBefore;
      c = new M(i == u ? l : r.resolve(u));
    }
  } else {
    if (t instanceof n2.dom.ownerDocument.defaultView.Selection && t.rangeCount > 1) {
      let f = i, u = i;
      for (let h = 0; h < t.rangeCount; h++) {
        let p = t.getRangeAt(h);
        f = Math.min(f, n2.docView.posFromDOM(p.startContainer, p.startOffset, 1)), u = Math.max(u, n2.docView.posFromDOM(p.endContainer, p.endOffset, -1));
      }
      if (f < 0) return null;
      [a, i] = u == n2.state.selection.anchor ? [u, f] : [f, u], l = r.resolve(i);
    } else a = n2.docView.posFromDOM(t.anchorNode, t.anchorOffset, 1);
    if (a < 0) return null;
  }
  let d = r.resolve(a);
  if (!c) {
    let f = e == "pointer" || n2.state.selection.head < l.pos && !o ? 1 : -1;
    c = Fn(n2, d, l, f);
  }
  return c;
}
function Fs(n2) {
  return n2.editable ? n2.hasFocus() : zs(n2) && document.activeElement && document.activeElement.contains(n2.dom);
}
function de(n2, e = false) {
  let t = n2.state.selection;
  if (Vs(n2, t), !Fs(n2)) return;
  let r = n2.input.mouseDown;
  if (!e && V && r) {
    let s = n2.domSelectionRange(), o = n2.domObserver.currentSelection;
    if (s.anchorNode && o.anchorNode && ve(s.anchorNode, s.anchorOffset, o.anchorNode, o.anchorOffset) && r.delaySelUpdate()) {
      n2.domObserver.setCurSelection();
      return;
    }
  }
  if (n2.domObserver.disconnectSelection(), n2.cursorWrapper) pl(n2);
  else {
    let { anchor: s, head: o } = t, i, l;
    Nr && !(t instanceof O) && (t.$from.parent.inlineContent || (i = Or(n2, t.from)), !t.empty && !t.$from.parent.inlineContent && (l = Or(n2, t.to))), n2.docView.setSelection(s, o, n2, e), Nr && (i && Tr(i), l && Tr(l)), t.visible ? n2.dom.classList.remove("ProseMirror-hideselection") : (n2.dom.classList.add("ProseMirror-hideselection"), "onselectionchange" in document && hl(n2));
  }
  n2.domObserver.setCurSelection(), n2.domObserver.connectSelection();
}
const Nr = W || V && Ns < 63;
function Or(n2, e) {
  let { node: t, offset: r } = n2.docView.domFromPos(e, 0), s = r < t.childNodes.length ? t.childNodes[r] : null, o = r ? t.childNodes[r - 1] : null;
  if (W && s && s.contentEditable == "false") return en(s);
  if ((!s || s.contentEditable == "false") && (!o || o.contentEditable == "false")) {
    if (s) return en(s);
    if (o) return en(o);
  }
}
function en(n2) {
  return n2.contentEditable = "true", W && n2.draggable && (n2.draggable = false, n2.wasDraggable = true), n2;
}
function Tr(n2) {
  n2.contentEditable = "false", n2.wasDraggable && (n2.draggable = true, n2.wasDraggable = null);
}
function hl(n2) {
  let e = n2.dom.ownerDocument;
  e.removeEventListener("selectionchange", n2.input.hideSelectionGuard);
  let t = n2.domSelectionRange(), r = t.anchorNode, s = t.anchorOffset;
  e.addEventListener("selectionchange", n2.input.hideSelectionGuard = () => {
    (t.anchorNode != r || t.anchorOffset != s) && (e.removeEventListener("selectionchange", n2.input.hideSelectionGuard), setTimeout(() => {
      (!Fs(n2) || n2.state.selection.visible) && n2.dom.classList.remove("ProseMirror-hideselection");
    }, 20));
  });
}
function pl(n2) {
  let e = n2.domSelection();
  if (!e) return;
  let t = n2.cursorWrapper.dom, r = t.nodeName == "IMG";
  r ? e.collapse(t.parentNode, F(t) + 1) : e.collapse(t, 0), !r && !n2.state.selection.visible && J && ge <= 11 && (t.disabled = true, t.disabled = false);
}
function Vs(n2, e) {
  if (e instanceof M) {
    let t = n2.docView.descAt(e.from);
    t != n2.lastSelectedViewDesc && (wr(n2), t && t.selectNode(), n2.lastSelectedViewDesc = t);
  } else wr(n2);
}
function wr(n2) {
  n2.lastSelectedViewDesc && (n2.lastSelectedViewDesc.parent && n2.lastSelectedViewDesc.deselectNode(), n2.lastSelectedViewDesc = void 0);
}
function Fn(n2, e, t, r) {
  return n2.someProp("createSelectionBetween", (s) => s(n2, e, t)) || O.between(e, t, r);
}
function Er(n2) {
  return n2.editable && !n2.hasFocus() ? false : zs(n2);
}
function zs(n2) {
  let e = n2.domSelectionRange();
  if (!e.anchorNode) return false;
  try {
    return n2.dom.contains(e.anchorNode.nodeType == 3 ? e.anchorNode.parentNode : e.anchorNode) && (n2.editable || n2.dom.contains(e.focusNode.nodeType == 3 ? e.focusNode.parentNode : e.focusNode));
  } catch {
    return false;
  }
}
function ml(n2) {
  let e = n2.docView.domFromPos(n2.state.selection.anchor, 0), t = n2.domSelectionRange();
  return ve(e.node, e.offset, t.anchorNode, t.anchorOffset);
}
function Sn(n2, e) {
  let { $anchor: t, $head: r } = n2.selection, s = e > 0 ? t.max(r) : t.min(r), o = s.parent.inlineContent ? s.depth ? n2.doc.resolve(e > 0 ? s.after() : s.before()) : null : s;
  return o && w.findFrom(o, e);
}
function ue(n2, e) {
  return n2.dispatch(n2.state.tr.setSelection(e).scrollIntoView()), true;
}
function Dr(n2, e, t) {
  let r = n2.state.selection;
  if (r instanceof O) if (t.indexOf("s") > -1) {
    let { $head: s } = r, o = s.textOffset ? null : e < 0 ? s.nodeBefore : s.nodeAfter;
    if (!o || o.isText || !o.isLeaf) return false;
    let i = n2.state.doc.resolve(s.pos + o.nodeSize * (e < 0 ? -1 : 1));
    return ue(n2, new O(r.$anchor, i));
  } else if (r.empty) {
    if (n2.endOfTextblock(e > 0 ? "forward" : "backward")) {
      let s = Sn(n2.state, e);
      return s && s instanceof M ? ue(n2, s) : false;
    } else if (!(G && t.indexOf("m") > -1)) {
      let s = r.$head, o = s.textOffset ? null : e < 0 ? s.nodeBefore : s.nodeAfter, i;
      if (!o || o.isText) return false;
      let l = e < 0 ? s.pos - o.nodeSize : s.pos;
      return o.isAtom || (i = n2.docView.descAt(l)) && !i.contentDOM ? M.isSelectable(o) ? ue(n2, new M(e < 0 ? n2.state.doc.resolve(s.pos - o.nodeSize) : s)) : ht ? ue(n2, new O(n2.state.doc.resolve(e < 0 ? l : l + o.nodeSize))) : false : false;
    }
  } else return false;
  else {
    if (r instanceof M && r.node.isInline) return ue(n2, new O(e > 0 ? r.$to : r.$from));
    {
      let s = Sn(n2.state, e);
      return s ? ue(n2, s) : false;
    }
  }
}
function At(n2) {
  return n2.nodeType == 3 ? n2.nodeValue.length : n2.childNodes.length;
}
function et(n2, e) {
  let t = n2.pmViewDesc;
  return t && t.size == 0 && (e < 0 || n2.nextSibling || n2.nodeName != "BR");
}
function $e(n2, e) {
  return e < 0 ? gl(n2) : yl(n2);
}
function gl(n2) {
  let e = n2.domSelectionRange(), t = e.focusNode, r = e.focusOffset;
  if (!t) return;
  let s, o, i = false;
  for (Z && t.nodeType == 1 && r < At(t) && et(t.childNodes[r], -1) && (i = true); ; ) if (r > 0) {
    if (t.nodeType != 1) break;
    {
      let l = t.childNodes[r - 1];
      if (et(l, -1)) s = t, o = --r;
      else if (l.nodeType == 3) t = l, r = t.nodeValue.length;
      else break;
    }
  } else {
    if (Ls(t)) break;
    {
      let l = t.previousSibling;
      for (; l && et(l, -1); ) s = t.parentNode, o = F(l), l = l.previousSibling;
      if (l) t = l, r = At(t);
      else {
        if (t = t.parentNode, t == n2.dom) break;
        r = 0;
      }
    }
  }
  i ? xn(n2, t, r) : s && xn(n2, s, o);
}
function yl(n2) {
  let e = n2.domSelectionRange(), t = e.focusNode, r = e.focusOffset;
  if (!t) return;
  let s = At(t), o, i;
  for (; ; ) if (r < s) {
    if (t.nodeType != 1) break;
    let l = t.childNodes[r];
    if (et(l, 1)) o = t, i = ++r;
    else break;
  } else {
    if (Ls(t)) break;
    {
      let l = t.nextSibling;
      for (; l && et(l, 1); ) o = l.parentNode, i = F(l) + 1, l = l.nextSibling;
      if (l) t = l, r = 0, s = At(t);
      else {
        if (t = t.parentNode, t == n2.dom) break;
        r = s = 0;
      }
    }
  }
  o && xn(n2, o, i);
}
function Ls(n2) {
  let e = n2.pmViewDesc;
  return e && e.node && e.node.isBlock;
}
function bl(n2, e) {
  for (; n2 && e == n2.childNodes.length && !ut(n2); ) e = F(n2) + 1, n2 = n2.parentNode;
  for (; n2 && e < n2.childNodes.length; ) {
    let t = n2.childNodes[e];
    if (t.nodeType == 3) return t;
    if (t.nodeType == 1 && t.contentEditable == "false") break;
    n2 = t, e = 0;
  }
}
function kl(n2, e) {
  for (; n2 && !e && !ut(n2); ) e = F(n2), n2 = n2.parentNode;
  for (; n2 && e; ) {
    let t = n2.childNodes[e - 1];
    if (t.nodeType == 3) return t;
    if (t.nodeType == 1 && t.contentEditable == "false") break;
    n2 = t, e = n2.childNodes.length;
  }
}
function xn(n2, e, t) {
  if (e.nodeType != 3) {
    let o, i;
    (i = bl(e, t)) ? (e = i, t = 0) : (o = kl(e, t)) && (e = o, t = o.nodeValue.length);
  }
  let r = n2.domSelection();
  if (!r) return;
  if (zt(r)) {
    let o = document.createRange();
    o.setEnd(e, t), o.setStart(e, t), r.removeAllRanges(), r.addRange(o);
  } else r.extend && r.extend(e, t);
  n2.domObserver.setCurSelection();
  let { state: s } = n2;
  setTimeout(() => {
    n2.state == s && de(n2);
  }, 50);
}
function Ar(n2, e) {
  let t = n2.state.doc.resolve(e);
  if (!(V || Os) && t.parent.inlineContent) {
    let s = n2.coordsAtPos(e);
    if (e > t.start()) {
      let o = n2.coordsAtPos(e - 1), i = (o.top + o.bottom) / 2;
      if (i > s.top && i < s.bottom && Math.abs(o.left - s.left) > 1) return o.left < s.left ? "ltr" : "rtl";
    }
    if (e < t.end()) {
      let o = n2.coordsAtPos(e + 1), i = (o.top + o.bottom) / 2;
      if (i > s.top && i < s.bottom && Math.abs(o.left - s.left) > 1) return o.left > s.left ? "ltr" : "rtl";
    }
  }
  return getComputedStyle(n2.dom).direction == "rtl" ? "rtl" : "ltr";
}
function Ir(n2, e, t) {
  let r = n2.state.selection;
  if (r instanceof O && !r.empty || t.indexOf("s") > -1 || G && t.indexOf("m") > -1) return false;
  let { $from: s, $to: o } = r;
  if (!s.parent.inlineContent || n2.endOfTextblock(e < 0 ? "up" : "down")) {
    let i = Sn(n2.state, e);
    if (i && i instanceof M) return ue(n2, i);
  }
  if (!s.parent.inlineContent) {
    let i = e < 0 ? s : o, l = r instanceof _ ? w.near(i, e) : w.findFrom(i, e);
    return l ? ue(n2, l) : false;
  }
  return false;
}
function Rr(n2, e) {
  if (!(n2.state.selection instanceof O)) return true;
  let { $head: t, $anchor: r, empty: s } = n2.state.selection;
  if (!t.sameParent(r)) return true;
  if (!s) return false;
  if (n2.endOfTextblock(e > 0 ? "forward" : "backward")) return true;
  let o = !t.textOffset && (e < 0 ? t.nodeBefore : t.nodeAfter);
  if (o && !o.isText) {
    let i = n2.state.tr;
    return e < 0 ? i.delete(t.pos - o.nodeSize, t.pos) : i.delete(t.pos, t.pos + o.nodeSize), n2.dispatch(i), true;
  }
  return false;
}
function Pr(n2, e, t) {
  n2.domObserver.stop(), e.contentEditable = t, n2.domObserver.start();
}
function Sl(n2) {
  if (!W || n2.state.selection.$head.parentOffset > 0) return false;
  let { focusNode: e, focusOffset: t } = n2.domSelectionRange();
  if (e && e.nodeType == 1 && t == 0 && e.firstChild && e.firstChild.contentEditable == "false") {
    let r = e.firstChild;
    Pr(n2, r, "true"), setTimeout(() => Pr(n2, r, "false"), 20);
  }
  return false;
}
function xl(n2) {
  let e = "";
  return n2.ctrlKey && (e += "c"), n2.metaKey && (e += "m"), n2.altKey && (e += "a"), n2.shiftKey && (e += "s"), e;
}
function Ml(n2, e) {
  let t = e.keyCode, r = xl(e);
  if (t == 8 || G && t == 72 && r == "c") return Rr(n2, -1) || $e(n2, -1);
  if (t == 46 && !e.shiftKey || G && t == 68 && r == "c") return Rr(n2, 1) || $e(n2, 1);
  if (t == 13 || t == 27) return true;
  if (t == 37 || G && t == 66 && r == "c") {
    let s = t == 37 ? Ar(n2, n2.state.selection.from) == "ltr" ? -1 : 1 : -1;
    return Dr(n2, s, r) || $e(n2, s);
  } else if (t == 39 || G && t == 70 && r == "c") {
    let s = t == 39 ? Ar(n2, n2.state.selection.from) == "ltr" ? 1 : -1 : 1;
    return Dr(n2, s, r) || $e(n2, s);
  } else {
    if (t == 38 || G && t == 80 && r == "c") return Ir(n2, -1, r) || $e(n2, -1);
    if (t == 40 || G && t == 78 && r == "c") return Sl(n2) || Ir(n2, 1, r) || $e(n2, 1);
    if (r == (G ? "m" : "c") && (t == 66 || t == 73 || t == 89 || t == 90)) return true;
  }
  return false;
}
function Vn(n2, e) {
  n2.someProp("transformCopied", (h) => {
    e = h(e, n2);
  });
  let t = [], { content: r, openStart: s, openEnd: o } = e;
  for (; s > 1 && o > 1 && r.childCount == 1 && r.firstChild.childCount == 1; ) {
    s--, o--;
    let h = r.firstChild;
    t.push(h.type.name, h.attrs != h.type.defaultAttrs ? h.attrs : null), r = h.content;
  }
  let i = n2.someProp("clipboardSerializer") || ct.fromSchema(n2.state.schema), l = qs(), a = l.createElement("div");
  a.appendChild(i.serializeFragment(r, { document: l }));
  let c = a.firstChild, d, f = 0;
  for (; c && c.nodeType == 1 && (d = Js[c.nodeName.toLowerCase()]); ) {
    for (let h = d.length - 1; h >= 0; h--) {
      let p = l.createElement(d[h]);
      for (; a.firstChild; ) p.appendChild(a.firstChild);
      a.appendChild(p), f++;
    }
    c = a.firstChild;
  }
  c && c.nodeType == 1 && c.setAttribute("data-pm-slice", `${s} ${o}${f ? ` -${f}` : ""} ${JSON.stringify(t)}`);
  let u = n2.someProp("clipboardTextSerializer", (h) => h(e, n2)) || e.content.textBetween(0, e.content.size, `

`);
  return { dom: a, text: u, slice: e };
}
function Ws(n2, e, t, r, s) {
  let o = s.parent.type.spec.code, i, l;
  if (!t && !e) return null;
  let a = !!e && (r || o || !t);
  if (a) {
    if (n2.someProp("transformPastedText", (u) => {
      e = u(e, o || r, n2);
    }), o) return l = new S(b.from(n2.state.schema.text(e.replace(/\r\n?/g, `
`))), 0, 0), n2.someProp("transformPasted", (u) => {
      l = u(l, n2, true);
    }), l;
    let f = n2.someProp("clipboardTextParser", (u) => u(e, s, r, n2));
    if (f) l = f;
    else {
      let u = s.marks(), { schema: h } = n2.state, p = ct.fromSchema(h);
      i = document.createElement("div"), e.split(/(?:\r\n?|\n)+/).forEach((m) => {
        let g = i.appendChild(document.createElement("p"));
        m && g.appendChild(p.serializeNode(h.text(m, u)));
      });
    }
  } else n2.someProp("transformPastedHTML", (f) => {
    t = f(t, n2);
  }), i = Tl(t), ht && wl(i);
  let c = i && i.querySelector("[data-pm-slice]"), d = c && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(c.getAttribute("data-pm-slice") || "");
  if (d && d[3]) for (let f = +d[3]; f > 0; f--) {
    let u = i.firstChild;
    for (; u && u.nodeType != 1; ) u = u.nextSibling;
    if (!u) break;
    i = u;
  }
  if (l || (l = (n2.someProp("clipboardParser") || n2.someProp("domParser") || Ze.fromSchema(n2.state.schema)).parseSlice(i, { preserveWhitespace: !!(a || d), context: s, ruleFromNode(u) {
    return u.nodeName == "BR" && !u.nextSibling && u.parentNode && !Cl.test(u.parentNode.nodeName) ? { ignore: true } : null;
  } })), d) l = El(vr(l, +d[1], +d[2]), d[4]);
  else if (l = S.maxOpen(Nl(l.content, s), true), l.openStart || l.openEnd) {
    let f = 0, u = 0;
    for (let h = l.content.firstChild; f < l.openStart && !h.type.spec.isolating; f++, h = h.firstChild) ;
    for (let h = l.content.lastChild; u < l.openEnd && !h.type.spec.isolating; u++, h = h.lastChild) ;
    l = vr(l, f, u);
  }
  return n2.someProp("transformPasted", (f) => {
    l = f(l, n2, a);
  }), l;
}
const Cl = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
function Nl(n2, e) {
  if (n2.childCount < 2) return n2;
  for (let t = e.depth; t >= 0; t--) {
    let s = e.node(t).contentMatchAt(e.index(t)), o, i = [];
    if (n2.forEach((l) => {
      if (!i) return;
      let a = s.findWrapping(l.type), c;
      if (!a) return i = null;
      if (c = i.length && o.length && Ks(a, o, l, i[i.length - 1], 0)) i[i.length - 1] = c;
      else {
        i.length && (i[i.length - 1] = Hs(i[i.length - 1], o.length));
        let d = js(l, a);
        i.push(d), s = s.matchType(d.type), o = a;
      }
    }), i) return b.from(i);
  }
  return n2;
}
function js(n2, e, t = 0) {
  for (let r = e.length - 1; r >= t; r--) n2 = e[r].create(null, b.from(n2));
  return n2;
}
function Ks(n2, e, t, r, s) {
  if (s < n2.length && s < e.length && n2[s] == e[s]) {
    let o = Ks(n2, e, t, r.lastChild, s + 1);
    if (o) return r.copy(r.content.replaceChild(r.childCount - 1, o));
    if (r.contentMatchAt(r.childCount).matchType(s == n2.length - 1 ? t.type : n2[s + 1])) return r.copy(r.content.append(b.from(js(t, n2, s + 1))));
  }
}
function Hs(n2, e) {
  if (e == 0) return n2;
  let t = n2.content.replaceChild(n2.childCount - 1, Hs(n2.lastChild, e - 1)), r = n2.contentMatchAt(n2.childCount).fillBefore(b.empty, true);
  return n2.copy(t.append(r));
}
function Mn(n2, e, t, r, s, o) {
  let i = e < 0 ? n2.firstChild : n2.lastChild, l = i.content;
  return n2.childCount > 1 && (o = 0), s < r - 1 && (l = Mn(l, e, t, r, s + 1, o)), s >= t && (l = e < 0 ? i.contentMatchAt(0).fillBefore(l, o <= s).append(l) : l.append(i.contentMatchAt(i.childCount).fillBefore(b.empty, true))), n2.replaceChild(e < 0 ? 0 : n2.childCount - 1, i.copy(l));
}
function vr(n2, e, t) {
  return e < n2.openStart && (n2 = new S(Mn(n2.content, -1, e, n2.openStart, 0, n2.openEnd), e, n2.openEnd)), t < n2.openEnd && (n2 = new S(Mn(n2.content, 1, t, n2.openEnd, 0, 0), n2.openStart, t)), n2;
}
const Js = { thead: ["table"], tbody: ["table"], tfoot: ["table"], caption: ["table"], colgroup: ["table"], col: ["table", "colgroup"], tr: ["table", "tbody"], td: ["table", "tbody", "tr"], th: ["table", "tbody", "tr"] };
function qs() {
  return document.implementation.createHTMLDocument("title");
}
let Ue = null;
function Ol(n2) {
  let e = window.trustedTypes;
  if (!e) return n2;
  if (!Ue) {
    if (Ue = e.defaultPolicy) try {
      return Ue.createHTML(n2);
    } catch {
    }
    Ue = e.createPolicy("ProseMirrorClipboard", { createHTML: (t) => t });
  }
  return Ue.createHTML(n2);
}
function Tl(n2) {
  let e = /^(\s*<meta [^>]*>)*/.exec(n2);
  e && (n2 = n2.slice(e[0].length));
  let t = qs(), r = t.body, s = /<([a-z][^>\s]+)/i.exec(n2), o;
  if ((o = s && Js[s[1].toLowerCase()]) && (n2 = o.map((i) => "<" + i + ">").join("") + n2 + o.map((i) => "</" + i + ">").reverse().join("")), r.innerHTML = Ol(n2), o) for (let i = 0; i < o.length; i++) r = r.querySelector(o[i]) || r;
  for (let i = 0; i < t.styleSheets.length; i++) {
    let l = t.styleSheets[i];
    for (let a = 0; a < l.rules.length; a++) {
      let c = l.rules[a];
      if (c instanceof CSSStyleRule) {
        let d = r.querySelectorAll(c.selectorText);
        for (let f = 0; f < d.length; f++) d[f].style.cssText += c.style.cssText;
      }
    }
  }
  return r;
}
function wl(n2) {
  let e = n2.querySelectorAll(V ? "span:not([class]):not([style])" : "span.Apple-converted-space");
  for (let t = 0; t < e.length; t++) {
    let r = e[t];
    r.childNodes.length == 1 && r.textContent == "\xA0" && r.parentNode && r.parentNode.replaceChild(n2.ownerDocument.createTextNode(" "), r);
  }
}
function El(n2, e) {
  if (!n2.size) return n2;
  let t = n2.content.firstChild.type.schema, r;
  try {
    r = JSON.parse(e);
  } catch {
    return n2;
  }
  let { content: s, openStart: o, openEnd: i } = n2;
  for (let l = r.length - 2; l >= 0; l -= 2) {
    let a = t.nodes[r[l]];
    if (!a || a.hasRequiredAttrs()) break;
    try {
      a.checkAttrs(r[l + 1]);
    } catch {
      break;
    }
    s = b.from(a.create(r[l + 1], s)), o++, i++;
  }
  return new S(s, o, i);
}
const K = {}, H = {}, Dl = { touchstart: true, touchmove: true };
class Al {
  constructor() {
    this.shiftKey = false, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastClick = { time: 0, x: 0, y: 0, type: "", button: 0 }, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = false, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.badSafariComposition = false, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = /* @__PURE__ */ Object.create(null), this.hideSelectionGuard = null;
  }
}
function Il(n2) {
  for (let e in K) {
    let t = K[e];
    n2.dom.addEventListener(e, n2.input.eventHandlers[e] = (r) => {
      Pl(n2, r) && !zn(n2, r) && (n2.editable || !(r.type in H)) && t(n2, r);
    }, Dl[e] ? { passive: true } : void 0);
  }
  W && n2.dom.addEventListener("input", () => null), Cn(n2);
}
function le(n2, e) {
  n2.input.lastSelectionOrigin = e, n2.input.lastSelectionTime = Date.now();
}
function Rl(n2) {
  n2.input.mouseDown && n2.input.mouseDown.done(), n2.domObserver.stop();
  for (let e in n2.input.eventHandlers) n2.dom.removeEventListener(e, n2.input.eventHandlers[e]);
  clearTimeout(n2.input.composingTimeout), clearTimeout(n2.input.lastIOSEnterFallbackTimeout);
}
function Cn(n2) {
  n2.someProp("handleDOMEvents", (e) => {
    for (let t in e) n2.input.eventHandlers[t] || n2.dom.addEventListener(t, n2.input.eventHandlers[t] = (r) => zn(n2, r));
  });
}
function zn(n2, e) {
  return n2.someProp("handleDOMEvents", (t) => {
    let r = t[e.type];
    return r ? r(n2, e) || e.defaultPrevented : false;
  });
}
function Pl(n2, e) {
  if (!e.bubbles) return true;
  if (e.defaultPrevented) return false;
  for (let t = e.target; t != n2.dom; t = t.parentNode) if (!t || t.nodeType == 11 || t.pmViewDesc && t.pmViewDesc.stopEvent(e)) return false;
  return true;
}
function vl(n2, e) {
  !zn(n2, e) && K[e.type] && (n2.editable || !(e.type in H)) && K[e.type](n2, e);
}
H.keydown = (n2, e) => {
  let t = e;
  if (n2.input.shiftKey = t.keyCode == 16 || t.shiftKey, !Ys(n2) && (n2.input.lastKeyCode = t.keyCode, n2.input.lastKeyCodeTime = Date.now(), !(ie && V && t.keyCode == 13))) if (t.keyCode != 229 && n2.domObserver.forceFlush(), He && t.keyCode == 13 && !t.ctrlKey && !t.altKey && !t.metaKey) {
    let r = Date.now();
    n2.input.lastIOSEnter = r, n2.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
      n2.input.lastIOSEnter == r && (n2.someProp("handleKeyDown", (s) => s(n2, Oe(13, "Enter"))), n2.input.lastIOSEnter = 0);
    }, 200);
  } else n2.someProp("handleKeyDown", (r) => r(n2, t)) || Ml(n2, t) ? t.preventDefault() : le(n2, "key");
};
H.keyup = (n2, e) => {
  e.keyCode == 16 && (n2.input.shiftKey = false);
};
H.keypress = (n2, e) => {
  let t = e;
  if (Ys(n2) || !t.charCode || t.ctrlKey && !t.altKey || G && t.metaKey) return;
  if (n2.someProp("handleKeyPress", (s) => s(n2, t))) {
    t.preventDefault();
    return;
  }
  let r = n2.state.selection;
  if (!(r instanceof O) || !r.$from.sameParent(r.$to)) {
    let s = String.fromCharCode(t.charCode), o = () => n2.state.tr.insertText(s).scrollIntoView();
    !/[\r\n]/.test(s) && !n2.someProp("handleTextInput", (i) => i(n2, r.$from.pos, r.$to.pos, s, o)) && n2.dispatch(o()), t.preventDefault();
  }
};
function mt(n2) {
  return { left: n2.clientX, top: n2.clientY };
}
function Bl(n2, e) {
  let t = e.x - n2.clientX, r = e.y - n2.clientY;
  return t * t + r * r < 100;
}
function Ln(n2, e, t, r, s) {
  if (r == -1) return false;
  let o = n2.state.doc.resolve(r);
  for (let i = o.depth + 1; i > 0; i--) if (n2.someProp(e, (l) => i > o.depth ? l(n2, t, o.nodeAfter, o.before(i), s, true) : l(n2, t, o.node(i), o.before(i), s, false))) return true;
  return false;
}
function gt(n2, e, t) {
  if (n2.focused || n2.focus(), n2.state.selection.eq(e)) return;
  let r = n2.state.tr.setSelection(e);
  r.setMeta("pointer", true), n2.dispatch(r);
}
function $l(n2, e) {
  if (e == -1) return false;
  let t = n2.state.doc.resolve(e), r = t.nodeAfter;
  return r && r.isAtom && M.isSelectable(r) ? (gt(n2, new M(t)), true) : false;
}
function Fl(n2, e) {
  if (e == -1) return false;
  let t = n2.state.selection, r, s;
  t instanceof M && (r = t.node);
  let o = n2.state.doc.resolve(e);
  for (let i = o.depth + 1; i > 0; i--) {
    let l = i > o.depth ? o.nodeAfter : o.node(i);
    if (M.isSelectable(l)) {
      r && t.$from.depth > 0 && i >= t.$from.depth && o.before(t.$from.depth + 1) == t.$from.pos ? s = o.before(t.$from.depth) : s = o.before(i);
      break;
    }
  }
  return s != null ? (gt(n2, M.create(n2.state.doc, s)), true) : false;
}
function Vl(n2, e, t, r, s) {
  return Ln(n2, "handleClickOn", e, t, r) || n2.someProp("handleClick", (o) => o(n2, e, r)) || (s ? Fl(n2, t) : $l(n2, t));
}
function zl(n2, e, t, r) {
  return Ln(n2, "handleDoubleClickOn", e, t, r) || n2.someProp("handleDoubleClick", (s) => s(n2, e, r));
}
function Ll(n2, e, t, r) {
  return Ln(n2, "handleTripleClickOn", e, t, r) || n2.someProp("handleTripleClick", (s) => s(n2, e, r)) || Wl(n2, t, r);
}
function Wl(n2, e, t) {
  if (t.button != 0) return false;
  let r = _s(n2, e, true), s = n2.state.doc;
  return r ? (gt(n2, r), r instanceof O && s.eq(n2.state.doc) && (n2.input.mouseDown = new Kl(n2, r)), true) : false;
}
function _s(n2, e, t) {
  let r = n2.state.doc;
  if (e == -1) return r.inlineContent ? O.create(r, 0, r.content.size) : null;
  let s = r.resolve(e);
  for (let o = s.depth + 1; o > 0; o--) {
    let i = o > s.depth ? s.nodeAfter : s.node(o), l = s.before(o);
    if (i.inlineContent) return O.create(r, l + 1, l + 1 + i.content.size);
    if (t && M.isSelectable(i)) return M.create(r, l);
  }
  return null;
}
function Wn(n2) {
  return It(n2);
}
const Us = G ? "metaKey" : "ctrlKey";
K.mousedown = (n2, e) => {
  let t = e;
  n2.input.shiftKey = t.shiftKey;
  let r = Wn(n2), s = Date.now(), o = "singleClick";
  s - n2.input.lastClick.time < 500 && Bl(t, n2.input.lastClick) && !t[Us] && n2.input.lastClick.button == t.button && (n2.input.lastClick.type == "singleClick" ? o = "doubleClick" : n2.input.lastClick.type == "doubleClick" && (o = "tripleClick")), n2.input.lastClick = { time: s, x: t.clientX, y: t.clientY, type: o, button: t.button }, n2.input.mouseDown && n2.input.mouseDown.done();
  let i = n2.posAtCoords(mt(t));
  i && (o == "singleClick" ? n2.input.mouseDown = new jl(n2, i, t, !!r) : (o == "doubleClick" ? zl : Ll)(n2, i.pos, i.inside, t) ? t.preventDefault() : le(n2, "pointer"));
};
class Gs {
  constructor(e) {
    this.view = e, this.mightDrag = null, e.root.addEventListener("mouseup", this.up = this.up.bind(this)), e.root.addEventListener("mousemove", this.move = this.move.bind(this));
  }
  up(e) {
    this.done();
  }
  move(e) {
    e.buttons == 0 && this.done();
  }
  done() {
    this.view.root.removeEventListener("mouseup", this.up), this.view.root.removeEventListener("mousemove", this.move), this.view.input.mouseDown == this && (this.view.input.mouseDown = null);
  }
  delaySelUpdate() {
    return false;
  }
}
class jl extends Gs {
  constructor(e, t, r, s) {
    super(e), this.pos = t, this.event = r, this.flushed = s, this.delayedSelectionSync = false, this.startDoc = e.state.doc, this.selectNode = !!r[Us], this.allowDefault = r.shiftKey;
    let o, i;
    if (t.inside > -1) o = e.state.doc.nodeAt(t.inside), i = t.inside;
    else {
      let d = e.state.doc.resolve(t.pos);
      o = d.parent, i = d.depth ? d.before() : 0;
    }
    const l = s ? null : r.target, a = l ? e.docView.nearestDesc(l, true) : null;
    this.target = a && a.nodeDOM.nodeType == 1 ? a.nodeDOM : null;
    let { selection: c } = e.state;
    r.button == 0 && (o.type.spec.draggable && o.type.spec.selectable !== false || c instanceof M && c.from <= i && c.to > i) && (this.mightDrag = { node: o, pos: i, addAttr: !!(this.target && !this.target.draggable), setUneditable: !!(this.target && Z && !this.target.hasAttribute("contentEditable")) }), this.target && this.mightDrag && (this.mightDrag.addAttr || this.mightDrag.setUneditable) && (this.view.domObserver.stop(), this.mightDrag.addAttr && (this.target.draggable = true), this.mightDrag.setUneditable && setTimeout(() => {
      this.view.input.mouseDown == this && this.target.setAttribute("contentEditable", "false");
    }, 20), this.view.domObserver.start()), le(e, "pointer");
  }
  done() {
    super.done(), this.mightDrag && this.target && (this.view.domObserver.stop(), this.mightDrag.addAttr && this.target.removeAttribute("draggable"), this.mightDrag.setUneditable && this.target.removeAttribute("contentEditable"), this.view.domObserver.start()), this.delayedSelectionSync && setTimeout(() => {
      this.view.isDestroyed || de(this.view);
    });
  }
  up(e) {
    if (this.done(), !this.view.dom.contains(e.target)) return;
    let t = this.pos;
    this.view.state.doc != this.startDoc && (t = this.view.posAtCoords(mt(e))), this.updateAllowDefault(e), this.allowDefault || !t ? le(this.view, "pointer") : Vl(this.view, t.pos, t.inside, e, this.selectNode) ? e.preventDefault() : e.button == 0 && (this.flushed || W && this.mightDrag && !this.mightDrag.node.isAtom || V && !this.view.state.selection.visible && Math.min(Math.abs(t.pos - this.view.state.selection.from), Math.abs(t.pos - this.view.state.selection.to)) <= 2) ? (gt(this.view, w.near(this.view.state.doc.resolve(t.pos))), e.preventDefault()) : le(this.view, "pointer");
  }
  move(e) {
    this.updateAllowDefault(e), le(this.view, "pointer"), super.move(e);
  }
  updateAllowDefault(e) {
    !this.allowDefault && (Math.abs(this.event.x - e.clientX) > 4 || Math.abs(this.event.y - e.clientY) > 4) && (this.allowDefault = true);
  }
  delaySelUpdate() {
    return this.allowDefault ? (this.delayedSelectionSync = true, true) : false;
  }
}
class Kl extends Gs {
  constructor(e, t) {
    super(e), this.startSelection = t, this.startDoc = e.state.doc;
  }
  move(e) {
    if (e.buttons == 0 || this.view.isDestroyed || !this.view.state.doc.eq(this.startDoc)) {
      this.done();
      return;
    }
    e.preventDefault(), le(this.view, "pointer");
    let t = this.view.posAtCoords(mt(e)), r = t && _s(this.view, t.inside, false);
    if (!r) return;
    let { doc: s } = this.view.state, o = this.startSelection, [i, l] = r.from < o.from ? [o.to, r.from] : [o.from, r.to];
    gt(this.view, O.create(s, i, l));
  }
}
K.touchstart = (n2) => {
  n2.input.lastTouch = Date.now(), Wn(n2), le(n2, "pointer");
};
K.touchmove = (n2) => {
  n2.input.lastTouch = Date.now(), le(n2, "pointer");
};
K.contextmenu = (n2) => Wn(n2);
function Ys(n2, e) {
  return n2.composing ? true : W && Math.abs(Date.now() - n2.input.compositionEndedAt) < 500 ? (n2.input.compositionEndedAt = -2e8, true) : false;
}
const Hl = ie ? 5e3 : -1;
H.compositionstart = H.compositionupdate = (n2) => {
  if (!n2.composing) {
    n2.domObserver.flush();
    let { state: e } = n2, t = e.selection.$to;
    if (e.selection instanceof O && (e.storedMarks || !t.textOffset && t.parentOffset && t.nodeBefore.marks.some((r) => r.type.spec.inclusive === false) || V && Os && Jl(n2))) n2.markCursor = n2.state.storedMarks || t.marks(), It(n2, true), n2.markCursor = null;
    else if (It(n2, !e.selection.empty), Z && e.selection.empty && t.parentOffset && !t.textOffset && t.nodeBefore.marks.length) {
      let r = n2.domSelectionRange();
      for (let s = r.focusNode, o = r.focusOffset; s && s.nodeType == 1 && o != 0; ) {
        let i = o < 0 ? s.lastChild : s.childNodes[o - 1];
        if (!i) break;
        if (i.nodeType == 3) {
          let l = n2.domSelection();
          l && l.collapse(i, i.nodeValue.length);
          break;
        } else s = i, o = -1;
      }
    }
    n2.input.composing = true;
  }
  Xs(n2, Hl);
};
function Jl(n2) {
  let { focusNode: e, focusOffset: t } = n2.domSelectionRange();
  if (!e || e.nodeType != 1 || t >= e.childNodes.length) return false;
  let r = e.childNodes[t];
  return r.nodeType == 1 && r.contentEditable == "false";
}
H.compositionend = (n2, e) => {
  n2.composing && (n2.input.composing = false, n2.input.compositionEndedAt = Date.now(), n2.input.compositionPendingChanges = n2.domObserver.pendingRecords().length ? n2.input.compositionID : 0, n2.input.compositionNode = null, n2.input.badSafariComposition ? n2.domObserver.forceFlush() : n2.input.compositionPendingChanges && Promise.resolve().then(() => n2.domObserver.flush()), n2.input.compositionID++, Xs(n2, 20));
};
function Xs(n2, e) {
  clearTimeout(n2.input.composingTimeout), e > -1 && (n2.input.composingTimeout = setTimeout(() => It(n2), e));
}
function Zs(n2) {
  for (n2.composing && (n2.input.composing = false, n2.input.compositionEndedAt = Date.now()); n2.input.compositionNodes.length > 0; ) n2.input.compositionNodes.pop().markParentsDirty();
}
function ql(n2) {
  let e = n2.domSelectionRange();
  if (!e.focusNode) return null;
  let t = Fi(e.focusNode, e.focusOffset), r = Vi(e.focusNode, e.focusOffset);
  if (t && r && t != r) {
    let s = r.pmViewDesc, o = n2.domObserver.lastChangedTextNode;
    if (t == o || r == o) return o;
    if (!s || !s.isText(r.nodeValue)) return r;
    if (n2.input.compositionNode == r) {
      let i = t.pmViewDesc;
      if (!(!i || !i.isText(t.nodeValue))) return r;
    }
  }
  return t || r;
}
function It(n2, e = false) {
  if (!(ie && n2.domObserver.flushingSoon >= 0)) {
    if (n2.domObserver.forceFlush(), Zs(n2), e || n2.docView && n2.docView.dirty) {
      let t = $n(n2), r = n2.state.selection;
      return t && !t.eq(r) ? n2.dispatch(n2.state.tr.setSelection(t)) : (n2.markCursor || e) && !r.$from.node(r.$from.sharedDepth(r.to)).inlineContent ? n2.dispatch(n2.state.tr.deleteSelection()) : n2.updateState(n2.state), true;
    }
    return false;
  }
}
function _l(n2, e) {
  if (!n2.dom.parentNode) return;
  let t = n2.dom.parentNode.appendChild(document.createElement("div"));
  t.appendChild(e), t.style.cssText = "position: fixed; left: -10000px; top: 10px";
  let r = getSelection(), s = document.createRange();
  s.selectNodeContents(e), n2.dom.blur(), r.removeAllRanges(), r.addRange(s), setTimeout(() => {
    t.parentNode && t.parentNode.removeChild(t), n2.focus();
  }, 50);
}
const nt = J && ge < 15 || He && ji < 604;
K.copy = H.cut = (n2, e) => {
  let t = e, r = n2.state.selection, s = t.type == "cut";
  if (r.empty) return;
  let o = nt ? null : t.clipboardData, i = r.content(), { dom: l, text: a } = Vn(n2, i);
  o ? (t.preventDefault(), o.clearData(), o.setData("text/html", l.innerHTML), o.setData("text/plain", a)) : _l(n2, l), s && n2.dispatch(n2.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
};
function Ul(n2) {
  return n2.openStart == 0 && n2.openEnd == 0 && n2.content.childCount == 1 ? n2.content.firstChild : null;
}
function Gl(n2, e) {
  if (!n2.dom.parentNode) return;
  let t = n2.input.shiftKey || n2.state.selection.$from.parent.type.spec.code, r = n2.dom.parentNode.appendChild(document.createElement(t ? "textarea" : "div"));
  t || (r.contentEditable = "true"), r.style.cssText = "position: fixed; left: -10000px; top: 10px", r.focus();
  let s = n2.input.shiftKey && n2.input.lastKeyCode != 45;
  setTimeout(() => {
    n2.focus(), r.parentNode && r.parentNode.removeChild(r), t ? rt(n2, r.value, null, s, e) : rt(n2, r.textContent, r.innerHTML, s, e);
  }, 50);
}
function rt(n2, e, t, r, s) {
  let o = Ws(n2, e, t, r, n2.state.selection.$from);
  if (n2.someProp("handlePaste", (a) => a(n2, s, o || S.empty))) return true;
  if (!o) return false;
  let i = Ul(o), l = i ? n2.state.tr.replaceSelectionWith(i, r) : n2.state.tr.replaceSelection(o);
  return n2.dispatch(l.scrollIntoView().setMeta("paste", true).setMeta("uiEvent", "paste")), true;
}
function Qs(n2) {
  let e = n2.getData("text/plain") || n2.getData("Text");
  if (e) return e;
  let t = n2.getData("text/uri-list");
  return t ? t.replace(/\r?\n/g, " ") : "";
}
H.paste = (n2, e) => {
  let t = e;
  if (n2.composing && !ie) return;
  let r = nt ? null : t.clipboardData, s = n2.input.shiftKey && n2.input.lastKeyCode != 45;
  r && rt(n2, Qs(r), r.getData("text/html"), s, t) ? t.preventDefault() : Gl(n2, t);
};
class eo {
  constructor(e, t, r) {
    this.slice = e, this.move = t, this.node = r;
  }
}
const Yl = G ? "altKey" : "ctrlKey";
function to(n2, e) {
  let t;
  return n2.someProp("dragCopies", (r) => {
    t = t || r(e);
  }), t != null ? !t : !e[Yl];
}
K.dragstart = (n2, e) => {
  let t = e, r = n2.input.mouseDown;
  if (r && r.done(), !t.dataTransfer) return;
  let s = n2.state.selection, o = s.empty ? null : n2.posAtCoords(mt(t)), i;
  if (!(o && o.pos >= s.from && o.pos <= (s instanceof M ? s.to - 1 : s.to))) {
    if (r && r.mightDrag) i = M.create(n2.state.doc, r.mightDrag.pos);
    else if (t.target && t.target.nodeType == 1) {
      let f = n2.docView.nearestDesc(t.target, true);
      f && f.node.type.spec.draggable && f != n2.docView && (i = M.create(n2.state.doc, f.posBefore));
    }
  }
  let l = (i || n2.state.selection).content(), { dom: a, text: c, slice: d } = Vn(n2, l);
  (!t.dataTransfer.files.length || !V || Ns > 120) && t.dataTransfer.clearData(), t.dataTransfer.setData(nt ? "Text" : "text/html", a.innerHTML), t.dataTransfer.effectAllowed = "copyMove", nt || t.dataTransfer.setData("text/plain", c), n2.dragging = new eo(d, to(n2, t), i);
};
K.dragend = (n2) => {
  let e = n2.dragging;
  window.setTimeout(() => {
    n2.dragging == e && (n2.dragging = null);
  }, 50);
};
H.dragover = H.dragenter = (n2, e) => e.preventDefault();
H.drop = (n2, e) => {
  try {
    Xl(n2, e, n2.dragging);
  } finally {
    n2.dragging = null;
  }
};
function Xl(n2, e, t) {
  if (!e.dataTransfer) return;
  let r = n2.posAtCoords(mt(e));
  if (!r) return;
  let s = n2.state.doc.resolve(r.pos), o = t && t.slice;
  o ? n2.someProp("transformPasted", (h) => {
    o = h(o, n2, false);
  }) : o = Ws(n2, Qs(e.dataTransfer), nt ? null : e.dataTransfer.getData("text/html"), false, s);
  let i = !!(t && to(n2, e));
  if (n2.someProp("handleDrop", (h) => h(n2, e, o || S.empty, i))) {
    e.preventDefault();
    return;
  }
  if (!o) return;
  e.preventDefault();
  let l = o ? Ni(n2.state.doc, s.pos, o) : s.pos;
  l == null && (l = s.pos);
  let a = n2.state.tr;
  if (i) {
    let { node: h } = t;
    h ? h.replace(a) : a.deleteSelection();
  }
  let c = a.mapping.map(l), d = o.openStart == 0 && o.openEnd == 0 && o.content.childCount == 1, f = a.doc;
  if (d ? a.replaceRangeWith(c, c, o.content.firstChild) : a.replaceRange(c, c, o), a.doc.eq(f)) return;
  let u = a.doc.resolve(c);
  if (d && M.isSelectable(o.content.firstChild) && u.nodeAfter && u.nodeAfter.sameMarkup(o.content.firstChild)) a.setSelection(new M(u));
  else {
    let h = a.mapping.map(l);
    a.mapping.maps[a.mapping.maps.length - 1].forEach((p, m, g, y) => h = y), a.setSelection(Fn(n2, u, a.doc.resolve(h)));
  }
  n2.focus(), n2.dispatch(a.setMeta("uiEvent", "drop"));
}
K.focus = (n2) => {
  n2.input.lastFocus = Date.now(), n2.focused || (n2.domObserver.stop(), n2.dom.classList.add("ProseMirror-focused"), n2.domObserver.start(), n2.focused = true, setTimeout(() => {
    n2.docView && n2.hasFocus() && !n2.domObserver.currentSelection.eq(n2.domSelectionRange()) && de(n2);
  }, 20));
};
K.blur = (n2, e) => {
  let t = e;
  n2.focused && (n2.domObserver.stop(), n2.dom.classList.remove("ProseMirror-focused"), n2.domObserver.start(), t.relatedTarget && n2.dom.contains(t.relatedTarget) && n2.domObserver.currentSelection.clear(), n2.focused = false);
};
K.beforeinput = (n2, e) => {
  if (ie && e.inputType == "deleteContentBackward") {
    n2.domObserver.flushSoon();
    let { domChangeCount: r } = n2.input;
    setTimeout(() => {
      if (n2.input.domChangeCount != r || (n2.dom.blur(), n2.focus(), n2.someProp("handleKeyDown", (o) => o(n2, Oe(8, "Backspace"))))) return;
      let { $cursor: s } = n2.state.selection;
      s && s.pos > 0 && n2.dispatch(n2.state.tr.delete(s.pos - 1, s.pos).scrollIntoView());
    }, 50);
  }
};
for (let n2 in H) K[n2] = H[n2];
function st(n2, e) {
  if (n2 == e) return true;
  for (let t in n2) if (n2[t] !== e[t]) return false;
  for (let t in e) if (!(t in n2)) return false;
  return true;
}
class Rt {
  constructor(e, t) {
    this.toDOM = e, this.spec = t || Ie, this.side = this.spec.side || 0;
  }
  map(e, t, r, s) {
    let { pos: o, deleted: i } = e.mapResult(t.from + s, this.side < 0 ? -1 : 1);
    return i ? null : new X(o - r, o - r, this);
  }
  valid() {
    return true;
  }
  eq(e) {
    return this == e || e instanceof Rt && (this.spec.key && this.spec.key == e.spec.key || this.toDOM == e.toDOM && st(this.spec, e.spec));
  }
  destroy(e) {
    this.spec.destroy && this.spec.destroy(e);
  }
}
class ke {
  constructor(e, t) {
    this.attrs = e, this.spec = t || Ie;
  }
  map(e, t, r, s) {
    let o = e.map(t.from + s, this.spec.inclusiveStart ? -1 : 1) - r, i = e.map(t.to + s, this.spec.inclusiveEnd ? 1 : -1) - r;
    return o >= i ? null : new X(o, i, this);
  }
  valid(e, t) {
    return t.from < t.to;
  }
  eq(e) {
    return this == e || e instanceof ke && st(this.attrs, e.attrs) && st(this.spec, e.spec);
  }
  static is(e) {
    return e.type instanceof ke;
  }
  destroy() {
  }
}
class jn {
  constructor(e, t) {
    this.attrs = e, this.spec = t || Ie;
  }
  map(e, t, r, s) {
    let o = e.mapResult(t.from + s, 1);
    if (o.deleted) return null;
    let i = e.mapResult(t.to + s, -1);
    return i.deleted || i.pos <= o.pos ? null : new X(o.pos - r, i.pos - r, this);
  }
  valid(e, t) {
    let { index: r, offset: s } = e.content.findIndex(t.from), o;
    return s == t.from && !(o = e.child(r)).isText && s + o.nodeSize == t.to;
  }
  eq(e) {
    return this == e || e instanceof jn && st(this.attrs, e.attrs) && st(this.spec, e.spec);
  }
  destroy() {
  }
}
class X {
  constructor(e, t, r) {
    this.from = e, this.to = t, this.type = r;
  }
  copy(e, t) {
    return new X(e, t, this.type);
  }
  eq(e, t = 0) {
    return this.type.eq(e.type) && this.from + t == e.from && this.to + t == e.to;
  }
  map(e, t, r) {
    return this.type.map(e, this, t, r);
  }
  static widget(e, t, r) {
    return new X(e, e, new Rt(t, r));
  }
  static inline(e, t, r, s) {
    return new X(e, t, new ke(r, s));
  }
  static node(e, t, r, s) {
    return new X(e, t, new jn(r, s));
  }
  get spec() {
    return this.type.spec;
  }
  get inline() {
    return this.type instanceof ke;
  }
  get widget() {
    return this.type instanceof Rt;
  }
}
const Ve = [], Ie = {};
class R {
  constructor(e, t) {
    this.local = e.length ? e : Ve, this.children = t.length ? t : Ve;
  }
  static create(e, t) {
    return t.length ? Pt(t, e, 0, Ie) : L;
  }
  find(e, t, r) {
    let s = [];
    return this.findInner(e ?? 0, t ?? 1e9, s, 0, r), s;
  }
  findInner(e, t, r, s, o) {
    for (let i = 0; i < this.local.length; i++) {
      let l = this.local[i];
      l.from <= t && l.to >= e && (!o || o(l.spec)) && r.push(l.copy(l.from + s, l.to + s));
    }
    for (let i = 0; i < this.children.length; i += 3) if (this.children[i] < t && this.children[i + 1] > e) {
      let l = this.children[i] + 1;
      this.children[i + 2].findInner(e - l, t - l, r, s + l, o);
    }
  }
  map(e, t, r) {
    return this == L || e.maps.length == 0 ? this : this.mapInner(e, t, 0, 0, r || Ie);
  }
  mapInner(e, t, r, s, o) {
    let i;
    for (let l = 0; l < this.local.length; l++) {
      let a = this.local[l].map(e, r, s);
      a && a.type.valid(t, a) ? (i || (i = [])).push(a) : o.onRemove && o.onRemove(this.local[l].spec);
    }
    return this.children.length ? Zl(this.children, i || [], e, t, r, s, o) : i ? new R(i.sort(Re), Ve) : L;
  }
  add(e, t) {
    return t.length ? this == L ? R.create(e, t) : this.addInner(e, t, 0) : this;
  }
  addInner(e, t, r) {
    let s, o = 0;
    e.forEach((l, a) => {
      let c = a + r, d;
      if (d = ro(t, l, c)) {
        for (s || (s = this.children.slice()); o < s.length && s[o] < a; ) o += 3;
        s[o] == a ? s[o + 2] = s[o + 2].addInner(l, d, c + 1) : s.splice(o, 0, a, a + l.nodeSize, Pt(d, l, c + 1, Ie)), o += 3;
      }
    });
    let i = no(o ? so(t) : t, -r);
    for (let l = 0; l < i.length; l++) i[l].type.valid(e, i[l]) || i.splice(l--, 1);
    return new R(i.length ? this.local.concat(i).sort(Re) : this.local, s || this.children);
  }
  remove(e) {
    return e.length == 0 || this == L ? this : this.removeInner(e, 0);
  }
  removeInner(e, t) {
    let r = this.children, s = this.local;
    for (let o = 0; o < r.length; o += 3) {
      let i, l = r[o] + t, a = r[o + 1] + t;
      for (let d = 0, f; d < e.length; d++) (f = e[d]) && f.from > l && f.to < a && (e[d] = null, (i || (i = [])).push(f));
      if (!i) continue;
      r == this.children && (r = this.children.slice());
      let c = r[o + 2].removeInner(i, l + 1);
      c != L ? r[o + 2] = c : (r.splice(o, 3), o -= 3);
    }
    if (s.length) {
      for (let o = 0, i; o < e.length; o++) if (i = e[o]) for (let l = 0; l < s.length; l++) s[l].eq(i, t) && (s == this.local && (s = this.local.slice()), s.splice(l--, 1));
    }
    return r == this.children && s == this.local ? this : s.length || r.length ? new R(s, r) : L;
  }
  forChild(e, t) {
    if (this == L) return this;
    if (t.isLeaf) return R.empty;
    let r, s;
    for (let l = 0; l < this.children.length; l += 3) if (this.children[l] >= e) {
      this.children[l] == e && (r = this.children[l + 2]);
      break;
    }
    let o = e + 1, i = o + t.content.size;
    for (let l = 0; l < this.local.length; l++) {
      let a = this.local[l];
      if (a.from < i && a.to > o && a.type instanceof ke) {
        let c = Math.max(o, a.from) - o, d = Math.min(i, a.to) - o;
        c < d && (s || (s = [])).push(a.copy(c, d));
      }
    }
    if (s) {
      let l = new R(s.sort(Re), Ve);
      return r ? new he([l, r]) : l;
    }
    return r || L;
  }
  eq(e) {
    if (this == e) return true;
    if (!(e instanceof R) || this.local.length != e.local.length || this.children.length != e.children.length) return false;
    for (let t = 0; t < this.local.length; t++) if (!this.local[t].eq(e.local[t])) return false;
    for (let t = 0; t < this.children.length; t += 3) if (this.children[t] != e.children[t] || this.children[t + 1] != e.children[t + 1] || !this.children[t + 2].eq(e.children[t + 2])) return false;
    return true;
  }
  locals(e) {
    return Kn(this.localsInner(e));
  }
  localsInner(e) {
    if (this == L) return Ve;
    if (e.inlineContent || !this.local.some(ke.is)) return this.local;
    let t = [];
    for (let r = 0; r < this.local.length; r++) this.local[r].type instanceof ke || t.push(this.local[r]);
    return t;
  }
  forEachSet(e) {
    e(this);
  }
}
R.empty = new R([], []);
R.removeOverlap = Kn;
const L = R.empty;
class he {
  constructor(e) {
    this.members = e;
  }
  map(e, t) {
    const r = this.members.map((s) => s.map(e, t, Ie));
    return he.from(r);
  }
  forChild(e, t) {
    if (t.isLeaf) return R.empty;
    let r = [];
    for (let s = 0; s < this.members.length; s++) {
      let o = this.members[s].forChild(e, t);
      o != L && (o instanceof he ? r = r.concat(o.members) : r.push(o));
    }
    return he.from(r);
  }
  eq(e) {
    if (!(e instanceof he) || e.members.length != this.members.length) return false;
    for (let t = 0; t < this.members.length; t++) if (!this.members[t].eq(e.members[t])) return false;
    return true;
  }
  locals(e) {
    let t, r = true;
    for (let s = 0; s < this.members.length; s++) {
      let o = this.members[s].localsInner(e);
      if (o.length) if (!t) t = o;
      else {
        r && (t = t.slice(), r = false);
        for (let i = 0; i < o.length; i++) t.push(o[i]);
      }
    }
    return t ? Kn(r ? t : t.sort(Re)) : Ve;
  }
  static from(e) {
    switch (e.length) {
      case 0:
        return L;
      case 1:
        return e[0];
      default:
        return new he(e.every((t) => t instanceof R) ? e : e.reduce((t, r) => t.concat(r instanceof R ? r : r.members), []));
    }
  }
  forEachSet(e) {
    for (let t = 0; t < this.members.length; t++) this.members[t].forEachSet(e);
  }
}
function Zl(n2, e, t, r, s, o, i) {
  let l = n2.slice();
  for (let c = 0, d = o; c < t.maps.length; c++) {
    let f = 0;
    t.maps[c].forEach((u, h, p, m) => {
      let g = m - p - (h - u);
      for (let y = 0; y < l.length; y += 3) {
        let x = l[y + 1];
        if (x < 0 || u > x + d - f) continue;
        let C = l[y] + d - f;
        h >= C ? l[y + 1] = u <= C ? -2 : -1 : u >= d && g && (l[y] += g, l[y + 1] += g);
      }
      f += g;
    }), d = t.maps[c].map(d, -1);
  }
  let a = false;
  for (let c = 0; c < l.length; c += 3) if (l[c + 1] < 0) {
    if (l[c + 1] == -2) {
      a = true, l[c + 1] = -1;
      continue;
    }
    let d = t.map(n2[c] + o), f = d - s;
    if (f < 0 || f >= r.content.size) {
      a = true;
      continue;
    }
    let u = t.map(n2[c + 1] + o, -1), h = u - s, { index: p, offset: m } = r.content.findIndex(f), g = r.maybeChild(p);
    if (g && m == f && m + g.nodeSize == h) {
      let y = l[c + 2].mapInner(t, g, d + 1, n2[c] + o + 1, i);
      y != L ? (l[c] = f, l[c + 1] = h, l[c + 2] = y) : (l[c + 1] = -2, a = true);
    } else a = true;
  }
  if (a) {
    let c = Ql(l, n2, e, t, s, o, i), d = Pt(c, r, 0, i);
    e = d.local;
    for (let f = 0; f < l.length; f += 3) l[f + 1] < 0 && (l.splice(f, 3), f -= 3);
    for (let f = 0, u = 0; f < d.children.length; f += 3) {
      let h = d.children[f];
      for (; u < l.length && l[u] < h; ) u += 3;
      l.splice(u, 0, d.children[f], d.children[f + 1], d.children[f + 2]);
    }
  }
  return new R(e.sort(Re), l);
}
function no(n2, e) {
  if (!e || !n2.length) return n2;
  let t = [];
  for (let r = 0; r < n2.length; r++) {
    let s = n2[r];
    t.push(new X(s.from + e, s.to + e, s.type));
  }
  return t;
}
function Ql(n2, e, t, r, s, o, i) {
  function l(a, c) {
    for (let d = 0; d < a.local.length; d++) {
      let f = a.local[d].map(r, s, c);
      f ? t.push(f) : i.onRemove && i.onRemove(a.local[d].spec);
    }
    for (let d = 0; d < a.children.length; d += 3) l(a.children[d + 2], a.children[d] + c + 1);
  }
  for (let a = 0; a < n2.length; a += 3) n2[a + 1] == -1 && l(n2[a + 2], e[a] + o + 1);
  return t;
}
function ro(n2, e, t) {
  if (e.isLeaf) return null;
  let r = t + e.nodeSize, s = null;
  for (let o = 0, i; o < n2.length; o++) (i = n2[o]) && i.from > t && i.to < r && ((s || (s = [])).push(i), n2[o] = null);
  return s;
}
function so(n2) {
  let e = [];
  for (let t = 0; t < n2.length; t++) n2[t] != null && e.push(n2[t]);
  return e;
}
function Pt(n2, e, t, r) {
  let s = [], o = false;
  e.forEach((l, a) => {
    let c = ro(n2, l, a + t);
    if (c) {
      o = true;
      let d = Pt(c, l, t + a + 1, r);
      d != L && s.push(a, a + l.nodeSize, d);
    }
  });
  let i = no(o ? so(n2) : n2, -t).sort(Re);
  for (let l = 0; l < i.length; l++) i[l].type.valid(e, i[l]) || (r.onRemove && r.onRemove(i[l].spec), i.splice(l--, 1));
  return i.length || s.length ? new R(i, s) : L;
}
function Re(n2, e) {
  return n2.from - e.from || n2.to - e.to;
}
function Kn(n2) {
  let e = n2;
  for (let t = 0; t < e.length - 1; t++) {
    let r = e[t];
    if (r.from != r.to) for (let s = t + 1; s < e.length; s++) {
      let o = e[s];
      if (o.from == r.from) {
        o.to != r.to && (e == n2 && (e = n2.slice()), e[s] = o.copy(o.from, r.to), Br(e, s + 1, o.copy(r.to, o.to)));
        continue;
      } else {
        o.from < r.to && (e == n2 && (e = n2.slice()), e[t] = r.copy(r.from, o.from), Br(e, s, r.copy(o.from, r.to)));
        break;
      }
    }
  }
  return e;
}
function Br(n2, e, t) {
  for (; e < n2.length && Re(t, n2[e]) > 0; ) e++;
  n2.splice(e, 0, t);
}
function tn(n2) {
  let e = [];
  return n2.someProp("decorations", (t) => {
    let r = t(n2.state);
    r && r != L && e.push(r);
  }), n2.cursorWrapper && e.push(R.create(n2.state.doc, [n2.cursorWrapper.deco])), he.from(e);
}
const ea = { childList: true, characterData: true, characterDataOldValue: true, attributes: true, attributeOldValue: true, subtree: true }, ta = J && ge <= 11;
class na {
  constructor() {
    this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0;
  }
  set(e) {
    this.anchorNode = e.anchorNode, this.anchorOffset = e.anchorOffset, this.focusNode = e.focusNode, this.focusOffset = e.focusOffset;
  }
  clear() {
    this.anchorNode = this.focusNode = null;
  }
  eq(e) {
    return e.anchorNode == this.anchorNode && e.anchorOffset == this.anchorOffset && e.focusNode == this.focusNode && e.focusOffset == this.focusOffset;
  }
}
class ra {
  constructor(e, t) {
    this.view = e, this.handleDOMChange = t, this.queue = [], this.flushingSoon = -1, this.observer = null, this.currentSelection = new na(), this.onCharData = null, this.suppressingSelectionUpdates = false, this.lastChangedTextNode = null, this.observer = window.MutationObserver && new window.MutationObserver((r) => {
      for (let s = 0; s < r.length; s++) this.queue.push(r[s]);
      J && ge <= 11 && r.some((s) => s.type == "childList" && s.removedNodes.length || s.type == "characterData" && s.oldValue.length > s.target.nodeValue.length) ? this.flushSoon() : W && e.composing && r.some((s) => s.type == "childList" && s.target.nodeName == "TR") ? (e.input.badSafariComposition = true, this.flushSoon()) : this.flush();
    }), ta && (this.onCharData = (r) => {
      this.queue.push({ target: r.target, type: "characterData", oldValue: r.prevValue }), this.flushSoon();
    }), this.onSelectionChange = this.onSelectionChange.bind(this);
  }
  flushSoon() {
    this.flushingSoon < 0 && (this.flushingSoon = window.setTimeout(() => {
      this.flushingSoon = -1, this.flush();
    }, 20));
  }
  forceFlush() {
    this.flushingSoon > -1 && (window.clearTimeout(this.flushingSoon), this.flushingSoon = -1, this.flush());
  }
  start() {
    this.observer && (this.observer.takeRecords(), this.observer.observe(this.view.dom, ea)), this.onCharData && this.view.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.connectSelection();
  }
  stop() {
    if (this.observer) {
      let e = this.observer.takeRecords();
      if (e.length) {
        for (let t = 0; t < e.length; t++) this.queue.push(e[t]);
        window.setTimeout(() => this.flush(), 20);
      }
      this.observer.disconnect();
    }
    this.onCharData && this.view.dom.removeEventListener("DOMCharacterDataModified", this.onCharData), this.disconnectSelection();
  }
  connectSelection() {
    this.view.dom.ownerDocument.addEventListener("selectionchange", this.onSelectionChange);
  }
  disconnectSelection() {
    this.view.dom.ownerDocument.removeEventListener("selectionchange", this.onSelectionChange);
  }
  suppressSelectionUpdates() {
    this.suppressingSelectionUpdates = true, setTimeout(() => this.suppressingSelectionUpdates = false, 50);
  }
  onSelectionChange() {
    if (Er(this.view)) {
      if (this.suppressingSelectionUpdates) return de(this.view);
      if (J && ge <= 11 && !this.view.state.selection.empty) {
        let e = this.view.domSelectionRange();
        if (e.focusNode && ve(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset)) return this.flushSoon();
      }
      this.flush();
    }
  }
  setCurSelection() {
    this.currentSelection.set(this.view.domSelectionRange());
  }
  ignoreSelectionChange(e) {
    if (!e.focusNode) return true;
    let t = /* @__PURE__ */ new Set(), r;
    for (let o = e.focusNode; o; o = Ke(o)) t.add(o);
    for (let o = e.anchorNode; o; o = Ke(o)) if (t.has(o)) {
      r = o;
      break;
    }
    let s = r && this.view.docView.nearestDesc(r);
    if (s && s.ignoreMutation({ type: "selection", target: r.nodeType == 3 ? r.parentNode : r })) return this.setCurSelection(), true;
  }
  pendingRecords() {
    if (this.observer) for (let e of this.observer.takeRecords()) this.queue.push(e);
    return this.queue;
  }
  flush() {
    let { view: e } = this;
    if (!e.docView || this.flushingSoon > -1) return;
    let t = this.pendingRecords();
    t.length && (this.queue = []);
    let r = e.domSelectionRange(), s = !this.suppressingSelectionUpdates && !this.currentSelection.eq(r) && Er(e) && !this.ignoreSelectionChange(r), o = -1, i = -1, l = false, a = [];
    if (e.editable) for (let d = 0; d < t.length; d++) {
      let f = this.registerMutation(t[d], a);
      f && (o = o < 0 ? f.from : Math.min(f.from, o), i = i < 0 ? f.to : Math.max(f.to, i), f.typeOver && (l = true));
    }
    if (a.some((d) => d.nodeName == "BR") && (e.input.lastKeyCode == 8 || e.input.lastKeyCode == 46 || V && (e.composing || e.input.compositionEndedAt > Date.now() - 50) && t.some((d) => d.type == "childList" && d.removedNodes.length))) {
      for (let d of a) if (d.nodeName == "BR" && d.parentNode) {
        let f = d.nextSibling;
        for (; f && f.nodeType == 1; ) {
          if (f.contentEditable == "false") {
            d.parentNode.removeChild(d);
            break;
          }
          f = f.firstChild;
        }
      }
    } else if (Z && a.length) {
      let d = a.filter((f) => f.nodeName == "BR");
      if (d.length == 2) {
        let [f, u] = d;
        f.parentNode && f.parentNode.parentNode == u.parentNode ? u.remove() : f.remove();
      } else {
        let { focusNode: f } = this.currentSelection;
        for (let u of d) {
          let h = u.parentNode;
          h && h.nodeName == "LI" && (!f || ia(e, f) != h) && u.remove();
        }
      }
    }
    let c = null;
    o < 0 && s && e.input.lastFocus > Date.now() - 200 && Math.max(e.input.lastTouch, e.input.lastClick.time) < Date.now() - 300 && zt(r) && (c = $n(e)) && c.eq(w.near(e.state.doc.resolve(0), 1)) ? (e.input.lastFocus = 0, de(e), this.currentSelection.set(r), e.scrollToSelection()) : (o > -1 || s) && (o > -1 && (e.docView.markDirty(o, i), sa(e)), e.input.badSafariComposition && (e.input.badSafariComposition = false, la(e, a)), this.handleDOMChange(o, i, l, a), e.docView && e.docView.dirty ? e.updateState(e.state) : this.currentSelection.eq(r) || de(e), this.currentSelection.set(r));
  }
  registerMutation(e, t) {
    if (t.indexOf(e.target) > -1) return null;
    let r = this.view.docView.nearestDesc(e.target);
    if (e.type == "attributes" && (r == this.view.docView || e.attributeName == "contenteditable" || e.attributeName == "style" && !e.oldValue && !e.target.getAttribute("style")) || !r || r.ignoreMutation(e)) return null;
    if (e.type == "childList") {
      for (let d = 0; d < e.addedNodes.length; d++) {
        let f = e.addedNodes[d];
        t.push(f), f.nodeType == 3 && (this.lastChangedTextNode = f);
      }
      if (r.contentDOM && r.contentDOM != r.dom && !r.contentDOM.contains(e.target)) return { from: r.posBefore, to: r.posAfter };
      let s = e.previousSibling, o = e.nextSibling;
      if (J && ge <= 11 && e.addedNodes.length) for (let d = 0; d < e.addedNodes.length; d++) {
        let { previousSibling: f, nextSibling: u } = e.addedNodes[d];
        (!f || Array.prototype.indexOf.call(e.addedNodes, f) < 0) && (s = f), (!u || Array.prototype.indexOf.call(e.addedNodes, u) < 0) && (o = u);
      }
      let i = s && s.parentNode == e.target ? F(s) + 1 : 0, l = r.localPosFromDOM(e.target, i, -1), a = o && o.parentNode == e.target ? F(o) : e.target.childNodes.length, c = r.localPosFromDOM(e.target, a, 1);
      return { from: l, to: c };
    } else return e.type == "attributes" ? { from: r.posAtStart - r.border, to: r.posAtEnd + r.border } : (this.lastChangedTextNode = e.target, { from: r.posAtStart, to: r.posAtEnd, typeOver: e.target.nodeValue == e.oldValue });
  }
}
let $r = /* @__PURE__ */ new WeakMap(), Fr = false;
function sa(n2) {
  if (!$r.has(n2) && ($r.set(n2, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(n2.dom).whiteSpace) !== -1)) {
    if (n2.requiresGeckoHackNode = Z, Fr) return;
    console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), Fr = true;
  }
}
function Vr(n2, e) {
  let t = e.startContainer, r = e.startOffset, s = e.endContainer, o = e.endOffset, i = n2.domAtPos(n2.state.selection.anchor);
  return ve(i.node, i.offset, s, o) && ([t, r, s, o] = [s, o, t, r]), { anchorNode: t, anchorOffset: r, focusNode: s, focusOffset: o };
}
function oa(n2, e) {
  if (e.getComposedRanges) {
    let s = e.getComposedRanges(n2.root)[0];
    if (s) return Vr(n2, s);
  }
  let t;
  function r(s) {
    s.preventDefault(), s.stopImmediatePropagation(), t = s.getTargetRanges()[0];
  }
  return n2.dom.addEventListener("beforeinput", r, true), document.execCommand("indent"), n2.dom.removeEventListener("beforeinput", r, true), t ? Vr(n2, t) : null;
}
function ia(n2, e) {
  for (let t = e.parentNode; t && t != n2.dom; t = t.parentNode) {
    let r = n2.docView.nearestDesc(t, true);
    if (r && r.node.isBlock) return t;
  }
  return null;
}
function la(n2, e) {
  var t;
  let { focusNode: r, focusOffset: s } = n2.domSelectionRange();
  for (let o of e) if (((t = o.parentNode) === null || t === void 0 ? void 0 : t.nodeName) == "TR") {
    let i = o.nextSibling;
    for (; i && i.nodeName != "TD" && i.nodeName != "TH"; ) i = i.nextSibling;
    if (i) {
      let l = i;
      for (; ; ) {
        let a = l.firstChild;
        if (!a || a.nodeType != 1 || a.contentEditable == "false" || /^(BR|IMG)$/.test(a.nodeName)) break;
        l = a;
      }
      l.insertBefore(o, l.firstChild), r == o && n2.domSelection().collapse(o, s);
    } else o.parentNode.removeChild(o);
  }
}
function aa(n2, e, t, r) {
  let { node: s, fromOffset: o, toOffset: i, from: l, to: a } = n2.docView.parseRange(e, t), c = n2.domSelectionRange(), d, f = c.anchorNode;
  if (f && n2.dom.contains(f.nodeType == 1 ? f : f.parentNode) && (d = [{ node: f, offset: c.anchorOffset }], zt(c) || d.push({ node: c.focusNode, offset: c.focusOffset })), V && n2.input.lastKeyCode === 8) for (let y = i; y > o; y--) {
    let x = s.childNodes[y - 1], C = x.pmViewDesc;
    if (x.nodeName == "BR" && !C) {
      i = y;
      break;
    }
    if (!C || C.size) break;
  }
  let u = n2.state.doc, h = n2.someProp("domParser") || Ze.fromSchema(n2.state.schema), p = u.resolve(l), m = null, g = h.parse(s, { topNode: p.parent, topMatch: p.parent.contentMatchAt(p.index()), topOpen: true, from: o, to: i, preserveWhitespace: p.parent.type.whitespace == "pre" ? "full" : true, findPositions: d, ruleFromNode: ca(r), context: p });
  if (d && d[0].pos != null) {
    let y = d[0].pos, x = d[1] && d[1].pos;
    x == null && (x = y), m = { anchor: y + l, head: x + l };
  }
  return { doc: g, sel: m, from: l, to: a };
}
const ca = (n2) => (e) => {
  let t = e.pmViewDesc;
  if (t) return t.parseRule(n2);
  if (e.nodeName == "BR" && e.parentNode) {
    if (W && /^(ul|ol)$/i.test(e.parentNode.nodeName)) {
      let r = document.createElement("div");
      return r.appendChild(document.createElement("li")), { skip: r };
    } else if (e.parentNode.lastChild == e || W && /^(tr|table)$/i.test(e.parentNode.nodeName)) return { ignore: true };
  } else if (e.nodeName == "IMG" && e.getAttribute("mark-placeholder")) return { ignore: true };
  return null;
}, da = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
function fa(n2, e, t, r, s) {
  let o = n2.input.compositionPendingChanges || (n2.composing ? n2.input.compositionID : 0);
  if (n2.input.compositionPendingChanges = 0, e < 0) {
    let N = n2.input.lastSelectionTime > Date.now() - 50 ? n2.input.lastSelectionOrigin : null, E = $n(n2, N);
    if (E && !n2.state.selection.eq(E)) {
      if (V && ie && n2.input.lastKeyCode === 13 && Date.now() - 100 < n2.input.lastKeyCodeTime && n2.someProp("handleKeyDown", (vo) => vo(n2, Oe(13, "Enter")))) return;
      let z = n2.state.tr.setSelection(E);
      N == "pointer" ? z.setMeta("pointer", true) : N == "key" && z.scrollIntoView(), o && z.setMeta("composition", o), n2.dispatch(z);
    }
    return;
  }
  let i = n2.state.doc.resolve(e), l = i.sharedDepth(t);
  e = i.before(l + 1), t = n2.state.doc.resolve(t).after(l + 1);
  let a = n2.state.selection, c = aa(n2, e, t, s), d = n2.state.doc, f = d.slice(c.from, c.to), u, h;
  n2.input.lastKeyCode === 8 && Date.now() - 100 < n2.input.lastKeyCodeTime ? (u = n2.state.selection.to, h = "end") : (u = n2.state.selection.from, h = "start"), n2.input.lastKeyCode = null;
  let p = pa(f.content, c.doc.content, c.from, u, h);
  if (p && n2.input.domChangeCount++, (He && n2.input.lastIOSEnter > Date.now() - 225 || ie) && s.some((N) => N.nodeType == 1 && !da.test(N.nodeName)) && (!p || p.endA >= p.endB) && n2.someProp("handleKeyDown", (N) => N(n2, Oe(13, "Enter")))) {
    n2.input.lastIOSEnter = 0;
    return;
  }
  if (!p) if (r && a instanceof O && !a.empty && a.$head.sameParent(a.$anchor) && !n2.composing && !(c.sel && c.sel.anchor != c.sel.head)) p = { start: a.from, endA: a.to, endB: a.to };
  else {
    if (c.sel) {
      let N = zr(n2, n2.state.doc, c.sel);
      if (N && !N.eq(n2.state.selection)) {
        let E = n2.state.tr.setSelection(N);
        o && E.setMeta("composition", o), n2.dispatch(E);
      }
    }
    return;
  }
  n2.state.selection.from < n2.state.selection.to && p.start == p.endB && n2.state.selection instanceof O && (p.start > n2.state.selection.from && p.start <= n2.state.selection.from + 2 && n2.state.selection.from >= c.from ? p.start = n2.state.selection.from : p.endA < n2.state.selection.to && p.endA >= n2.state.selection.to - 2 && n2.state.selection.to <= c.to && (p.endB += n2.state.selection.to - p.endA, p.endA = n2.state.selection.to)), J && ge <= 11 && p.endB == p.start + 1 && p.endA == p.start && p.start > c.from && c.doc.textBetween(p.start - c.from - 1, p.start - c.from + 1) == " \xA0" && (p.start--, p.endA--, p.endB--);
  let m = c.doc.resolveNoCache(p.start - c.from), g = c.doc.resolveNoCache(p.endB - c.from), y = d.resolve(p.start), x = m.sameParent(g) && m.parent.inlineContent && y.end() >= p.endA;
  if ((He && n2.input.lastIOSEnter > Date.now() - 225 && (!x || s.some((N) => N.nodeName == "DIV" || N.nodeName == "P")) || !x && m.pos < c.doc.content.size && (!m.sameParent(g) || !m.parent.inlineContent) && m.pos < g.pos && !/\S/.test(c.doc.textBetween(m.pos, g.pos, "", ""))) && n2.someProp("handleKeyDown", (N) => N(n2, Oe(13, "Enter")))) {
    n2.input.lastIOSEnter = 0;
    return;
  }
  if (n2.state.selection.anchor > p.start && ha(d, p.start, p.endA, m, g) && n2.someProp("handleKeyDown", (N) => N(n2, Oe(8, "Backspace")))) {
    ie && V && n2.domObserver.suppressSelectionUpdates();
    return;
  }
  V && p.endB == p.start && (n2.input.lastChromeDelete = Date.now()), ie && !x && m.start() != g.start() && g.parentOffset == 0 && m.depth == g.depth && c.sel && c.sel.anchor == c.sel.head && c.sel.head == p.endA && (p.endB -= 2, g = c.doc.resolveNoCache(p.endB - c.from), setTimeout(() => {
    n2.someProp("handleKeyDown", function(N) {
      return N(n2, Oe(13, "Enter"));
    });
  }, 20));
  let C = p.start, A = p.endA, D = (N) => {
    let E = N || n2.state.tr.replace(C, A, c.doc.slice(p.start - c.from, p.endB - c.from));
    if (c.sel) {
      let z = zr(n2, E.doc, c.sel);
      z && !(V && n2.composing && z.empty && (p.start != p.endB || n2.input.lastChromeDelete < Date.now() - 100) && (z.head == C || z.head == E.mapping.map(A) - 1) || J && z.empty && z.head == C) && E.setSelection(z);
    }
    return o && E.setMeta("composition", o), E.scrollIntoView();
  }, v;
  if (x) if (m.pos == g.pos) {
    J && ge <= 11 && m.parentOffset == 0 && (n2.domObserver.suppressSelectionUpdates(), setTimeout(() => de(n2), 20));
    let N = D(n2.state.tr.delete(C, A)), E = d.resolve(p.start).marksAcross(d.resolve(p.endA));
    E && N.ensureMarks(E), n2.dispatch(N);
  } else if (p.endA == p.endB && (v = ua(m.parent.content.cut(m.parentOffset, g.parentOffset), y.parent.content.cut(y.parentOffset, p.endA - y.start())))) {
    let N = D(n2.state.tr);
    v.type == "add" ? N.addMark(C, A, v.mark) : N.removeMark(C, A, v.mark), n2.dispatch(N);
  } else if (m.parent.child(m.index()).isText && m.index() == g.index() - (g.textOffset ? 0 : 1)) {
    let N = m.parent.textBetween(m.parentOffset, g.parentOffset), E = () => D(n2.state.tr.insertText(N, C, A));
    n2.someProp("handleTextInput", (z) => z(n2, C, A, N, E)) || n2.dispatch(E());
  } else n2.dispatch(D());
  else n2.dispatch(D());
}
function zr(n2, e, t) {
  return Math.max(t.anchor, t.head) > e.content.size ? null : Fn(n2, e.resolve(t.anchor), e.resolve(t.head));
}
function ua(n2, e) {
  let t = n2.firstChild.marks, r = e.firstChild.marks, s = t, o = r, i, l, a;
  for (let d = 0; d < r.length; d++) s = r[d].removeFromSet(s);
  for (let d = 0; d < t.length; d++) o = t[d].removeFromSet(o);
  if (s.length == 1 && o.length == 0) l = s[0], i = "add", a = (d) => d.mark(l.addToSet(d.marks));
  else if (s.length == 0 && o.length == 1) l = o[0], i = "remove", a = (d) => d.mark(l.removeFromSet(d.marks));
  else return null;
  let c = [];
  for (let d = 0; d < e.childCount; d++) c.push(a(e.child(d)));
  if (b.from(c).eq(n2)) return { mark: l, type: i };
}
function ha(n2, e, t, r, s) {
  if (t - e <= s.pos - r.pos || nn(r, true, false) < s.pos) return false;
  let o = n2.resolve(e);
  if (!r.parent.isTextblock) {
    let l = o.nodeAfter;
    return l != null && t == e + l.nodeSize;
  }
  if (o.parentOffset < o.parent.content.size || !o.parent.isTextblock) return false;
  let i = n2.resolve(nn(o, true, true));
  return !i.parent.isTextblock || i.pos > t || nn(i, true, false) < t ? false : r.parent.content.cut(r.parentOffset).eq(i.parent.content);
}
function nn(n2, e, t) {
  let r = n2.depth, s = e ? n2.end() : n2.pos;
  for (; r > 0 && (e || n2.indexAfter(r) == n2.node(r).childCount); ) r--, s++, e = false;
  if (t) {
    let o = n2.node(r).maybeChild(n2.indexAfter(r));
    for (; o && !o.isLeaf; ) o = o.firstChild, s++;
  }
  return s;
}
function pa(n2, e, t, r, s) {
  let o = n2.findDiffStart(e, t), i = t + n2.size, l = t + e.size;
  if (o == null) return null;
  let { a, b: c } = n2.findDiffEnd(e, i, l);
  if (s == "end") {
    let d = Math.max(0, o - Math.min(a, c));
    r -= a + d - o;
  }
  if (a < o && i < l) {
    let d = r <= o && r >= a ? o - r : 0;
    o -= d, c = o + (c - a), a = o;
  } else if (c < o) {
    let d = r <= o && r >= c ? o - r : 0;
    o -= d, a = o + (a - c), c = o;
  }
  return { start: o, endA: a, endB: c };
}
class oo {
  constructor(e, t) {
    this._root = null, this.focused = false, this.trackWrites = null, this.mounted = false, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new Al(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = false, this.dragging = null, this._props = t, this.state = t.state, this.directPlugins = t.plugins || [], this.directPlugins.forEach(Hr), this.dispatch = this.dispatch.bind(this), this.dom = e && e.mount || document.createElement("div"), e && (e.appendChild ? e.appendChild(this.dom) : typeof e == "function" ? e(this.dom) : e.mount && (this.mounted = true)), this.editable = jr(this), Wr(this), this.nodeViews = Kr(this), this.docView = Mr(this.state.doc, Lr(this), tn(this), this.dom, this), this.domObserver = new ra(this, (r, s, o, i) => fa(this, r, s, o, i)), this.domObserver.start(), Il(this), this.updatePluginViews();
  }
  get composing() {
    return this.input.composing;
  }
  get props() {
    if (this._props.state != this.state) {
      let e = this._props;
      this._props = {};
      for (let t in e) this._props[t] = e[t];
      this._props.state = this.state;
    }
    return this._props;
  }
  update(e) {
    e.handleDOMEvents != this._props.handleDOMEvents && Cn(this);
    let t = this._props;
    this._props = e, e.plugins && (e.plugins.forEach(Hr), this.directPlugins = e.plugins), this.updateStateInner(e.state, t);
  }
  setProps(e) {
    let t = {};
    for (let r in this._props) t[r] = this._props[r];
    t.state = this.state;
    for (let r in e) t[r] = e[r];
    this.update(t);
  }
  updateState(e) {
    this.updateStateInner(e, this._props);
  }
  updateStateInner(e, t) {
    var r;
    let s = this.state, o = false, i = false;
    e.storedMarks && this.composing && (Zs(this), i = true), this.state = e;
    let l = s.plugins != e.plugins || this._props.plugins != t.plugins;
    if (l || this._props.plugins != t.plugins || this._props.nodeViews != t.nodeViews) {
      let h = Kr(this);
      ga(h, this.nodeViews) && (this.nodeViews = h, o = true);
    }
    (l || t.handleDOMEvents != this._props.handleDOMEvents) && Cn(this), this.editable = jr(this), Wr(this);
    let a = tn(this), c = Lr(this), d = s.plugins != e.plugins && !s.doc.eq(e.doc) ? "reset" : e.scrollToSelection > s.scrollToSelection ? "to selection" : "preserve", f = o || !this.docView.matchesNode(e.doc, c, a);
    (f || !e.selection.eq(s.selection)) && (i = true);
    let u = d == "preserve" && i && this.dom.style.overflowAnchor == null && Ji(this);
    if (i) {
      this.domObserver.stop();
      let h = f && (J || V) && !this.composing && !s.selection.empty && !e.selection.empty && ma(s.selection, e.selection);
      if (f) {
        let m = V ? this.trackWrites = this.domSelectionRange().focusNode : null;
        this.composing && (this.input.compositionNode = ql(this)), (o || !this.docView.update(e.doc, c, a, this)) && (this.docView.updateOuterDeco(c), this.docView.destroy(), this.docView = Mr(e.doc, c, a, this.dom, this)), m && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (h = true);
      }
      let p = this.input.mouseDown;
      h || !(p && this.domObserver.currentSelection.eq(this.domSelectionRange()) && ml(this) && p.delaySelUpdate()) ? de(this, h) : (Vs(this, e.selection), this.domObserver.setCurSelection()), this.domObserver.start();
    }
    this.updatePluginViews(s), !((r = this.dragging) === null || r === void 0) && r.node && !s.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, s), d == "reset" ? this.dom.scrollTop = 0 : d == "to selection" ? this.scrollToSelection() : u && qi(u);
  }
  scrollToSelection() {
    let e = this.domSelectionRange().focusNode;
    if (!(!e || !this.dom.contains(e.nodeType == 1 ? e : e.parentNode))) {
      if (!this.someProp("handleScrollToSelection", (t) => t(this))) if (this.state.selection instanceof M) {
        let t = this.docView.domAfterPos(this.state.selection.from);
        t.nodeType == 1 && yr(this, t.getBoundingClientRect(), e);
      } else yr(this, this.coordsAtPos(this.state.selection.head, 1), e);
    }
  }
  destroyPluginViews() {
    let e;
    for (; e = this.pluginViews.pop(); ) e.destroy && e.destroy();
  }
  updatePluginViews(e) {
    if (!e || e.plugins != this.state.plugins || this.directPlugins != this.prevDirectPlugins) {
      this.prevDirectPlugins = this.directPlugins, this.destroyPluginViews();
      for (let t = 0; t < this.directPlugins.length; t++) {
        let r = this.directPlugins[t];
        r.spec.view && this.pluginViews.push(r.spec.view(this));
      }
      for (let t = 0; t < this.state.plugins.length; t++) {
        let r = this.state.plugins[t];
        r.spec.view && this.pluginViews.push(r.spec.view(this));
      }
    } else for (let t = 0; t < this.pluginViews.length; t++) {
      let r = this.pluginViews[t];
      r.update && r.update(this, e);
    }
  }
  updateDraggedNode(e, t) {
    let r = e.node, s = -1;
    if (r.from < this.state.doc.content.size && this.state.doc.nodeAt(r.from) == r.node) s = r.from;
    else {
      let o = r.from + (this.state.doc.content.size - t.doc.content.size);
      (o > 0 && o < this.state.doc.content.size && this.state.doc.nodeAt(o)) == r.node && (s = o);
    }
    this.dragging = new eo(e.slice, e.move, s < 0 ? void 0 : M.create(this.state.doc, s));
  }
  someProp(e, t) {
    let r = this._props && this._props[e], s;
    if (r != null && (s = t ? t(r) : r)) return s;
    for (let i = 0; i < this.directPlugins.length; i++) {
      let l = this.directPlugins[i].props[e];
      if (l != null && (s = t ? t(l) : l)) return s;
    }
    let o = this.state.plugins;
    if (o) for (let i = 0; i < o.length; i++) {
      let l = o[i].props[e];
      if (l != null && (s = t ? t(l) : l)) return s;
    }
  }
  hasFocus() {
    if (J) {
      let e = this.root.activeElement;
      if (e == this.dom) return true;
      if (!e || !this.dom.contains(e)) return false;
      for (; e && this.dom != e && this.dom.contains(e); ) {
        if (e.contentEditable == "false") return false;
        e = e.parentElement;
      }
      return true;
    }
    return this.root.activeElement == this.dom;
  }
  focus() {
    this.domObserver.stop(), this.editable && _i(this.dom), de(this), this.domObserver.start();
  }
  get root() {
    let e = this._root;
    if (e == null) {
      for (let t = this.dom.parentNode; t; t = t.parentNode) if (t.nodeType == 9 || t.nodeType == 11 && t.host) return t.getSelection || (Object.getPrototypeOf(t).getSelection = () => t.ownerDocument.getSelection()), this._root = t;
    }
    return e || document;
  }
  updateRoot() {
    this._root = null;
  }
  posAtCoords(e) {
    return Zi(this, e);
  }
  coordsAtPos(e, t = 1) {
    return As(this, e, t);
  }
  domAtPos(e, t = 0) {
    return this.docView.domFromPos(e, t);
  }
  nodeDOM(e) {
    let t = this.docView.descAt(e);
    return t ? t.nodeDOM : null;
  }
  posAtDOM(e, t, r = -1) {
    let s = this.docView.posFromDOM(e, t, r);
    if (s == null) throw new RangeError("DOM position not inside the editor");
    return s;
  }
  endOfTextblock(e, t) {
    return rl(this, t || this.state, e);
  }
  pasteHTML(e, t) {
    return rt(this, "", e, false, t || new ClipboardEvent("paste"));
  }
  pasteText(e, t) {
    return rt(this, e, null, true, t || new ClipboardEvent("paste"));
  }
  serializeForClipboard(e) {
    return Vn(this, e);
  }
  destroy() {
    this.docView && (Rl(this), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], tn(this), this), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, Bi());
  }
  get isDestroyed() {
    return this.docView == null;
  }
  dispatchEvent(e) {
    return vl(this, e);
  }
  domSelectionRange() {
    let e = this.domSelection();
    return e ? W && this.root.nodeType === 11 && Li(this.dom.ownerDocument) == this.dom && oa(this, e) || e : { focusNode: null, focusOffset: 0, anchorNode: null, anchorOffset: 0 };
  }
  domSelection() {
    return this.root.getSelection();
  }
}
oo.prototype.dispatch = function(n2) {
  let e = this._props.dispatchTransaction;
  e ? e.call(this, n2) : this.updateState(this.state.apply(n2));
};
function Lr(n2) {
  let e = /* @__PURE__ */ Object.create(null);
  return e.class = "ProseMirror", e.contenteditable = String(n2.editable), n2.someProp("attributes", (t) => {
    if (typeof t == "function" && (t = t(n2.state)), t) for (let r in t) r == "class" ? e.class += " " + t[r] : r == "style" ? e.style = (e.style ? e.style + ";" : "") + t[r] : !e[r] && r != "contenteditable" && r != "nodeName" && (e[r] = String(t[r]));
  }), e.translate || (e.translate = "no"), [X.node(0, n2.state.doc.content.size, e)];
}
function Wr(n2) {
  if (n2.markCursor) {
    let e = document.createElement("img");
    e.className = "ProseMirror-separator", e.setAttribute("mark-placeholder", "true"), e.setAttribute("alt", ""), n2.cursorWrapper = { dom: e, deco: X.widget(n2.state.selection.from, e, { raw: true, marks: n2.markCursor }) };
  } else n2.cursorWrapper = null;
}
function jr(n2) {
  return !n2.someProp("editable", (e) => e(n2.state) === false);
}
function ma(n2, e) {
  let t = Math.min(n2.$anchor.sharedDepth(n2.head), e.$anchor.sharedDepth(e.head));
  return n2.$anchor.start(t) != e.$anchor.start(t);
}
function Kr(n2) {
  let e = /* @__PURE__ */ Object.create(null);
  function t(r) {
    for (let s in r) Object.prototype.hasOwnProperty.call(e, s) || (e[s] = r[s]);
  }
  return n2.someProp("nodeViews", t), n2.someProp("markViews", t), e;
}
function ga(n2, e) {
  let t = 0, r = 0;
  for (let s in n2) {
    if (n2[s] != e[s]) return true;
    t++;
  }
  for (let s in e) r++;
  return t != r;
}
function Hr(n2) {
  if (n2.spec.state || n2.spec.filterTransaction || n2.spec.appendTransaction) throw new RangeError("Plugins passed directly to the view must not have a state component");
}
const ya = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), ba = typeof navigator < "u" && /Win/.test(navigator.platform);
function ka(n2) {
  let e = n2.split(/-(?!$)/), t = e[e.length - 1];
  t == "Space" && (t = " ");
  let r, s, o, i;
  for (let l = 0; l < e.length - 1; l++) {
    let a = e[l];
    if (/^(cmd|meta|m)$/i.test(a)) i = true;
    else if (/^a(lt)?$/i.test(a)) r = true;
    else if (/^(c|ctrl|control)$/i.test(a)) s = true;
    else if (/^s(hift)?$/i.test(a)) o = true;
    else if (/^mod$/i.test(a)) ya ? i = true : s = true;
    else throw new Error("Unrecognized modifier name: " + a);
  }
  return r && (t = "Alt-" + t), s && (t = "Ctrl-" + t), i && (t = "Meta-" + t), o && (t = "Shift-" + t), t;
}
function Sa(n2) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n2) e[ka(t)] = n2[t];
  return e;
}
function rn(n2, e, t = true) {
  return e.altKey && (n2 = "Alt-" + n2), e.ctrlKey && (n2 = "Ctrl-" + n2), e.metaKey && (n2 = "Meta-" + n2), t && e.shiftKey && (n2 = "Shift-" + n2), n2;
}
function xa(n2) {
  return new ee({ props: { handleKeyDown: Ma(n2) } });
}
function Ma(n2) {
  let e = Sa(n2);
  return function(t, r) {
    let s = zo(r), o, i = e[rn(s, r)];
    if (i && i(t.state, t.dispatch, t)) return true;
    if (s.length == 1 && s != " ") {
      if (r.shiftKey) {
        let l = e[rn(s, r, false)];
        if (l && l(t.state, t.dispatch, t)) return true;
      }
      if ((r.altKey || r.metaKey || r.ctrlKey) && !(ba && r.ctrlKey && r.altKey) && (o = Lo[r.keyCode]) && o != s) {
        let l = e[rn(o, r)];
        if (l && l(t.state, t.dispatch, t)) return true;
      }
    }
    return false;
  };
}
const Hn = (n2, e) => n2.selection.empty ? false : (e && e(n2.tr.deleteSelection().scrollIntoView()), true);
function io(n2, e) {
  let { $cursor: t } = n2.selection;
  return !t || (e ? !e.endOfTextblock("backward", n2) : t.parentOffset > 0) ? null : t;
}
const lo = (n2, e, t) => {
  let r = io(n2, t);
  if (!r) return false;
  let s = Jn(r);
  if (!s) {
    let i = r.blockRange(), l = i && qe(i);
    return l == null ? false : (e && e(n2.tr.lift(i, l).scrollIntoView()), true);
  }
  let o = s.nodeBefore;
  if (yo(n2, s, e, -1)) return true;
  if (r.parent.content.size == 0 && (Je(o, "end") || M.isSelectable(o))) for (let i = r.depth; ; i--) {
    let l = Ft(n2.doc, r.before(i), r.after(i), S.empty);
    if (l && l.slice.size < l.to - l.from) {
      if (e) {
        let a = n2.tr.step(l);
        a.setSelection(Je(o, "end") ? w.findFrom(a.doc.resolve(a.mapping.map(s.pos, -1)), -1) : M.create(a.doc, s.pos - o.nodeSize)), e(a.scrollIntoView());
      }
      return true;
    }
    if (i == 1 || r.node(i - 1).childCount > 1) break;
  }
  return o.isAtom && s.depth == r.depth - 1 ? (e && e(n2.tr.delete(s.pos - o.nodeSize, s.pos).scrollIntoView()), true) : false;
}, Ca = (n2, e, t) => {
  let r = io(n2, t);
  if (!r) return false;
  let s = Jn(r);
  return s ? ao(n2, s, e) : false;
}, Na = (n2, e, t) => {
  let r = fo(n2, t);
  if (!r) return false;
  let s = qn(r);
  return s ? ao(n2, s, e) : false;
};
function ao(n2, e, t) {
  let r = e.nodeBefore, s = r, o = e.pos - 1;
  for (; !s.isTextblock; o--) {
    if (s.type.spec.isolating) return false;
    let d = s.lastChild;
    if (!d) return false;
    s = d;
  }
  let i = e.nodeAfter, l = i, a = e.pos + 1;
  for (; !l.isTextblock; a++) {
    if (l.type.spec.isolating) return false;
    let d = l.firstChild;
    if (!d) return false;
    l = d;
  }
  let c = Ft(n2.doc, o, a, S.empty);
  if (!c || c.from != o || c instanceof I && c.slice.size >= a - o) return false;
  if (t) {
    let d = n2.tr.step(c);
    d.setSelection(O.create(d.doc, o)), t(d.scrollIntoView());
  }
  return true;
}
function Je(n2, e, t = false) {
  for (let r = n2; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock) return true;
    if (t && r.childCount != 1) return false;
  }
  return false;
}
const co = (n2, e, t) => {
  let { $head: r, empty: s } = n2.selection, o = r;
  if (!s) return false;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n2) : r.parentOffset > 0) return false;
    o = Jn(r);
  }
  let i = o && o.nodeBefore;
  return !i || !M.isSelectable(i) ? false : (e && e(n2.tr.setSelection(M.create(n2.doc, o.pos - i.nodeSize)).scrollIntoView()), true);
};
function Jn(n2) {
  if (!n2.parent.type.spec.isolating) for (let e = n2.depth - 1; e >= 0; e--) {
    if (n2.index(e) > 0) return n2.doc.resolve(n2.before(e + 1));
    if (n2.node(e).type.spec.isolating) break;
  }
  return null;
}
function fo(n2, e) {
  let { $cursor: t } = n2.selection;
  return !t || (e ? !e.endOfTextblock("forward", n2) : t.parentOffset < t.parent.content.size) ? null : t;
}
const uo = (n2, e, t) => {
  let r = fo(n2, t);
  if (!r) return false;
  let s = qn(r);
  if (!s) return false;
  let o = s.nodeAfter;
  if (yo(n2, s, e, 1)) return true;
  if (r.parent.content.size == 0 && (Je(o, "start") || M.isSelectable(o))) {
    let i = Ft(n2.doc, r.before(), r.after(), S.empty);
    if (i && i.slice.size < i.to - i.from) {
      if (e) {
        let l = n2.tr.step(i);
        l.setSelection(Je(o, "start") ? w.findFrom(l.doc.resolve(l.mapping.map(s.pos)), 1) : M.create(l.doc, l.mapping.map(s.pos))), e(l.scrollIntoView());
      }
      return true;
    }
  }
  return o.isAtom && s.depth == r.depth - 1 ? (e && e(n2.tr.delete(s.pos, s.pos + o.nodeSize).scrollIntoView()), true) : false;
}, ho = (n2, e, t) => {
  let { $head: r, empty: s } = n2.selection, o = r;
  if (!s) return false;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n2) : r.parentOffset < r.parent.content.size) return false;
    o = qn(r);
  }
  let i = o && o.nodeAfter;
  return !i || !M.isSelectable(i) ? false : (e && e(n2.tr.setSelection(M.create(n2.doc, o.pos)).scrollIntoView()), true);
};
function qn(n2) {
  if (!n2.parent.type.spec.isolating) for (let e = n2.depth - 1; e >= 0; e--) {
    let t = n2.node(e);
    if (n2.index(e) + 1 < t.childCount) return n2.doc.resolve(n2.after(e + 1));
    if (t.type.spec.isolating) break;
  }
  return null;
}
const Oa = (n2, e) => {
  let t = n2.selection, r = t instanceof M, s;
  if (r) {
    if (t.node.isTextblock || !xe(n2.doc, t.from)) return false;
    s = t.from;
  } else if (s = $t(n2.doc, t.from, -1), s == null) return false;
  if (e) {
    let o = n2.tr.join(s);
    r && o.setSelection(M.create(o.doc, s - n2.doc.resolve(s).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return true;
}, Ta = (n2, e) => {
  let t = n2.selection, r;
  if (t instanceof M) {
    if (t.node.isTextblock || !xe(n2.doc, t.to)) return false;
    r = t.to;
  } else if (r = $t(n2.doc, t.to, 1), r == null) return false;
  return e && e(n2.tr.join(r).scrollIntoView()), true;
}, wa = (n2, e) => {
  let { $from: t, $to: r } = n2.selection, s = t.blockRange(r), o = s && qe(s);
  return o == null ? false : (e && e(n2.tr.lift(s, o).scrollIntoView()), true);
}, po = (n2, e) => {
  let { $head: t, $anchor: r } = n2.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? false : (e && e(n2.tr.insertText(`
`).scrollIntoView()), true);
};
function _n(n2) {
  for (let e = 0; e < n2.edgeCount; e++) {
    let { type: t } = n2.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const Ea = (n2, e) => {
  let { $head: t, $anchor: r } = n2.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r)) return false;
  let s = t.node(-1), o = t.indexAfter(-1), i = _n(s.contentMatchAt(o));
  if (!i || !s.canReplaceWith(o, o, i)) return false;
  if (e) {
    let l = t.after(), a = n2.tr.replaceWith(l, l, i.createAndFill());
    a.setSelection(w.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return true;
}, mo = (n2, e) => {
  let t = n2.selection, { $from: r, $to: s } = t;
  if (t instanceof _ || r.parent.inlineContent || s.parent.inlineContent) return false;
  let o = _n(s.parent.contentMatchAt(s.indexAfter()));
  if (!o || !o.isTextblock) return false;
  if (e) {
    let i = (!r.parentOffset && s.index() < s.parent.childCount ? r : s).pos, l = n2.tr.insert(i, o.createAndFill());
    l.setSelection(O.create(l.doc, i + 1)), e(l.scrollIntoView());
  }
  return true;
}, go = (n2, e) => {
  let { $cursor: t } = n2.selection;
  if (!t || t.parent.content.size) return false;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (ce(n2.doc, o)) return e && e(n2.tr.split(o).scrollIntoView()), true;
  }
  let r = t.blockRange(), s = r && qe(r);
  return s == null ? false : (e && e(n2.tr.lift(r, s).scrollIntoView()), true);
};
function Da(n2) {
  return (e, t) => {
    if (e.selection instanceof M && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !ce(e.doc, h.pos) ? false : (t && t(e.tr.split(h.pos).scrollIntoView()), true);
    }
    if (!e.selection.$from.depth) return false;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof O || e.selection instanceof _) && r.deleteSelection();
    let { $from: s } = r.selection, o = r.steps.length, i = [], l, a, c = false, d = false;
    for (let h = s.depth; ; h--) if (s.node(h).isBlock) {
      c = s.end(h) == s.pos + (s.depth - h), d = s.start(h) == s.pos - (s.depth - h), a = _n(s.node(h - 1).contentMatchAt(s.indexAfter(h - 1))), i.unshift(c && a ? { type: a } : null), l = h;
      break;
    } else {
      if (h == 1) return false;
      i.unshift(null);
    }
    let f = s.pos, u = ce(r.doc, f, i.length, i);
    if (u || (i[0] = a ? { type: a } : null, u = ce(r.doc, f, i.length, i)), !u) return false;
    if (r.split(f, i.length, i), !c && d && s.node(l).type != a) {
      let h = r.mapping.slice(o), p = h.map(s.before(l)), m = r.doc.resolve(p);
      a && s.node(l - 1).canReplaceWith(m.index(), m.index() + 1, a) && r.setNodeMarkup(h.map(s.before(l)), a);
    }
    return t && t(r.scrollIntoView()), true;
  };
}
const Aa = Da(), Ia = (n2, e) => {
  let { $from: t, to: r } = n2.selection, s, o = t.sharedDepth(r);
  return o == 0 ? false : (s = t.before(o), e && e(n2.tr.setSelection(M.create(n2.doc, s))), true);
};
function Ra(n2, e, t) {
  let r = e.nodeBefore, s = e.nodeAfter, o = e.index();
  return !r || !s || !r.type.compatibleContent(s.type) ? false : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n2.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), true) : !e.parent.canReplace(o, o + 1) || !(s.isTextblock || xe(n2.doc, e.pos)) ? false : (t && t(n2.tr.join(e.pos).scrollIntoView()), true);
}
function yo(n2, e, t, r) {
  let s = e.nodeBefore, o = e.nodeAfter, i, l, a = s.type.spec.isolating || o.type.spec.isolating;
  if (!a && Ra(n2, e, t)) return true;
  let c = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (i = (l = s.contentMatchAt(s.childCount)).findWrapping(o.type)) && l.matchType(i[0] || o.type).validEnd) {
    if (t) {
      let h = e.pos + o.nodeSize, p = b.empty;
      for (let y = i.length - 1; y >= 0; y--) p = b.from(i[y].create(null, p));
      p = b.from(s.copy(p));
      let m = n2.tr.step(new B(e.pos - 1, h, e.pos, h, new S(p, 1, 0), i.length, true)), g = m.doc.resolve(h + 2 * i.length);
      g.nodeAfter && g.nodeAfter.type == s.type && xe(m.doc, g.pos) && m.join(g.pos), t(m.scrollIntoView());
    }
    return true;
  }
  let d = o.type.spec.isolating || r > 0 && a ? null : w.findFrom(e, 1), f = d && d.$from.blockRange(d.$to), u = f && qe(f);
  if (u != null && u >= e.depth) return t && t(n2.tr.lift(f, u).scrollIntoView()), true;
  if (c && Je(o, "start", true) && Je(s, "end")) {
    let h = s, p = [];
    for (; p.push(h), !h.isTextblock; ) h = h.lastChild;
    let m = o, g = 1;
    for (; !m.isTextblock; m = m.firstChild) g++;
    if (h.canReplace(h.childCount, h.childCount, m.content)) {
      if (t) {
        let y = b.empty;
        for (let C = p.length - 1; C >= 0; C--) y = b.from(p[C].copy(y));
        let x = n2.tr.step(new B(e.pos - p.length, e.pos + o.nodeSize, e.pos + g, e.pos + o.nodeSize - g, new S(y, p.length, 0), 0, true));
        t(x.scrollIntoView());
      }
      return true;
    }
  }
  return false;
}
function bo(n2) {
  return function(e, t) {
    let r = e.selection, s = n2 < 0 ? r.$from : r.$to, o = s.depth;
    for (; s.node(o).isInline; ) {
      if (!o) return false;
      o--;
    }
    return s.node(o).isTextblock ? (t && t(e.tr.setSelection(O.create(e.doc, n2 < 0 ? s.start(o) : s.end(o)))), true) : false;
  };
}
const Pa = bo(-1), va = bo(1);
function Ba(n2, e = null) {
  return function(t, r) {
    let { $from: s, $to: o } = t.selection, i = s.blockRange(o), l = i && Pn(i, n2, e);
    return l ? (r && r(t.tr.wrap(i, l).scrollIntoView()), true) : false;
  };
}
function Jr(n2, e = null) {
  return function(t, r) {
    let s = false;
    for (let o = 0; o < t.selection.ranges.length && !s; o++) {
      let { $from: { pos: i }, $to: { pos: l } } = t.selection.ranges[o];
      t.doc.nodesBetween(i, l, (a, c) => {
        if (s) return false;
        if (!(!a.isTextblock || a.hasMarkup(n2, e))) if (a.type == n2) s = true;
        else {
          let d = t.doc.resolve(c), f = d.index();
          s = d.parent.canReplaceWith(f, f + 1, n2);
        }
      });
    }
    if (!s) return false;
    if (r) {
      let o = t.tr;
      for (let i = 0; i < t.selection.ranges.length; i++) {
        let { $from: { pos: l }, $to: { pos: a } } = t.selection.ranges[i];
        o.setBlockType(l, a, n2, e);
      }
      r(o.scrollIntoView());
    }
    return true;
  };
}
function Un(...n2) {
  return function(e, t, r) {
    for (let s = 0; s < n2.length; s++) if (n2[s](e, t, r)) return true;
    return false;
  };
}
Un(Hn, lo, co);
Un(Hn, uo, ho);
Un(po, mo, go, Aa);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function $a(n2, e = null) {
  return function(t, r) {
    let { $from: s, $to: o } = t.selection, i = s.blockRange(o);
    if (!i) return false;
    let l = r ? t.tr : null;
    return Fa(l, i, n2, e) ? (r && r(l.scrollIntoView()), true) : false;
  };
}
function Fa(n2, e, t, r = null) {
  let s = false, o = e, i = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0) return false;
    let a = i.resolve(e.start - 2);
    o = new cn(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new cn(e.$from, i.resolve(e.$to.end(e.depth)), e.depth)), s = true;
  }
  let l = Pn(o, t, r, e);
  return l ? (n2 && Va(n2, e, l, s, t), true) : false;
}
function Va(n2, e, t, r, s) {
  let o = b.empty;
  for (let d = t.length - 1; d >= 0; d--) o = b.from(t[d].type.create(t[d].attrs, o));
  n2.step(new B(e.start - (r ? 2 : 0), e.end, e.start, e.end, new S(o, 0, 0), t.length, true));
  let i = 0;
  for (let d = 0; d < t.length; d++) t[d].type == s && (i = d + 1);
  let l = t.length - i, a = e.start + t.length - (r ? 2 : 0), c = e.parent;
  for (let d = e.startIndex, f = e.endIndex, u = true; d < f; d++, u = false) !u && ce(n2.doc, a, l) && (n2.split(a, l), a += 2 * l), a += c.child(d).nodeSize;
  return n2;
}
function za(n2) {
  return function(e, t) {
    let { $from: r, $to: s } = e.selection, o = r.blockRange(s, (i) => i.childCount > 0 && i.firstChild.type == n2);
    return o ? t ? r.node(o.depth - 1).type == n2 ? La(e, t, n2, o) : Wa(e, t, o) : true : false;
  };
}
function La(n2, e, t, r) {
  let s = n2.tr, o = r.end, i = r.$to.end(r.depth);
  o < i && (s.step(new B(o - 1, i, o, i, new S(b.from(t.create(null, r.parent.copy())), 1, 0), 1, true)), r = new cn(s.doc.resolve(r.$from.pos), s.doc.resolve(i), r.depth));
  const l = qe(r);
  if (l == null) return false;
  s.lift(r, l);
  let a = s.doc.resolve(s.mapping.map(o, -1) - 1);
  return xe(s.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && s.join(a.pos), e(s.scrollIntoView()), true;
}
function Wa(n2, e, t) {
  let r = n2.tr, s = t.parent;
  for (let h = t.end, p = t.endIndex - 1, m = t.startIndex; p > m; p--) h -= s.child(p).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(t.start), i = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize) return false;
  let l = t.startIndex == 0, a = t.endIndex == s.childCount, c = o.node(-1), d = o.index(-1);
  if (!c.canReplace(d + (l ? 0 : 1), d + 1, i.content.append(a ? b.empty : b.from(s)))) return false;
  let f = o.pos, u = f + i.nodeSize;
  return r.step(new B(f - (l ? 1 : 0), u + (a ? 1 : 0), f + 1, u - 1, new S((l ? b.empty : b.from(s.copy(b.empty))).append(a ? b.empty : b.from(s.copy(b.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), true;
}
function ja(n2) {
  return function(e, t) {
    let { $from: r, $to: s } = e.selection, o = r.blockRange(s, (c) => c.childCount > 0 && c.firstChild.type == n2);
    if (!o) return false;
    let i = o.startIndex;
    if (i == 0) return false;
    let l = o.parent, a = l.child(i - 1);
    if (a.type != n2) return false;
    if (t) {
      let c = a.lastChild && a.lastChild.type == l.type, d = b.from(c ? n2.create() : null), f = new S(b.from(n2.create(null, b.from(l.type.create(null, d)))), c ? 3 : 1, 0), u = o.start, h = o.end;
      t(e.tr.step(new B(u - (c ? 3 : 1), h, u, h, f, 1, true)).scrollIntoView());
    }
    return true;
  };
}
function Wt(n2) {
  const { state: e, transaction: t } = n2;
  let { selection: r } = t, { doc: s } = t, { storedMarks: o } = t;
  return { ...e, apply: e.apply.bind(e), applyTransaction: e.applyTransaction.bind(e), plugins: e.plugins, schema: e.schema, reconfigure: e.reconfigure.bind(e), toJSON: e.toJSON.bind(e), get storedMarks() {
    return o;
  }, get selection() {
    return r;
  }, get doc() {
    return s;
  }, get tr() {
    return r = t.selection, s = t.doc, o = t.storedMarks, t;
  } };
}
class jt {
  constructor(e) {
    this.editor = e.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = e.state;
  }
  get hasCustomState() {
    return !!this.customState;
  }
  get state() {
    return this.customState || this.editor.state;
  }
  get commands() {
    const { rawCommands: e, editor: t, state: r } = this, { view: s } = t, { tr: o } = r, i = this.buildProps(o);
    return Object.fromEntries(Object.entries(e).map(([l, a]) => [l, (...d) => {
      const f = a(...d)(i);
      return !o.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(o), f;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(e, t = true) {
    const { rawCommands: r, editor: s, state: o } = this, { view: i } = s, l = [], a = !!e, c = e || o.tr, d = () => (!a && t && !c.getMeta("preventDispatch") && !this.hasCustomState && i.dispatch(c), l.every((u) => u === true)), f = { ...Object.fromEntries(Object.entries(r).map(([u, h]) => [u, (...m) => {
      const g = this.buildProps(c, t), y = h(...m)(g);
      return l.push(y), f;
    }])), run: d };
    return f;
  }
  createCan(e) {
    const { rawCommands: t, state: r } = this, s = false, o = e || r.tr, i = this.buildProps(o, s);
    return { ...Object.fromEntries(Object.entries(t).map(([a, c]) => [a, (...d) => c(...d)({ ...i, dispatch: void 0 })])), chain: () => this.createChain(o, s) };
  }
  buildProps(e, t = true) {
    const { rawCommands: r, editor: s, state: o } = this, { view: i } = s, l = { tr: e, editor: s, view: i, state: Wt({ state: o, transaction: e }), dispatch: t ? () => {
    } : void 0, chain: () => this.createChain(e, t), can: () => this.createCan(e), get commands() {
      return Object.fromEntries(Object.entries(r).map(([a, c]) => [a, (...d) => c(...d)(l)]));
    } };
    return l;
  }
}
class Ka {
  constructor() {
    this.callbacks = {};
  }
  on(e, t) {
    return this.callbacks[e] || (this.callbacks[e] = []), this.callbacks[e].push(t), this;
  }
  emit(e, ...t) {
    const r = this.callbacks[e];
    return r && r.forEach((s) => s.apply(this, t)), this;
  }
  off(e, t) {
    const r = this.callbacks[e];
    return r && (t ? this.callbacks[e] = r.filter((s) => s !== t) : delete this.callbacks[e]), this;
  }
  once(e, t) {
    const r = (...s) => {
      this.off(e, r), t.apply(this, s);
    };
    return this.on(e, r);
  }
  removeAllListeners() {
    this.callbacks = {};
  }
}
function k(n2, e, t) {
  return n2.config[e] === void 0 && n2.parent ? k(n2.parent, e, t) : typeof n2.config[e] == "function" ? n2.config[e].bind({ ...t, parent: n2.parent ? k(n2.parent, e, t) : null }) : n2.config[e];
}
function Kt(n2) {
  const e = n2.filter((s) => s.type === "extension"), t = n2.filter((s) => s.type === "node"), r = n2.filter((s) => s.type === "mark");
  return { baseExtensions: e, nodeExtensions: t, markExtensions: r };
}
function ko(n2) {
  const e = [], { nodeExtensions: t, markExtensions: r } = Kt(n2), s = [...t, ...r], o = { default: null, rendered: true, renderHTML: null, parseHTML: null, keepOnSplit: true, isRequired: false };
  return n2.forEach((i) => {
    const l = { name: i.name, options: i.options, storage: i.storage, extensions: s }, a = k(i, "addGlobalAttributes", l);
    if (!a) return;
    a().forEach((d) => {
      d.types.forEach((f) => {
        Object.entries(d.attributes).forEach(([u, h]) => {
          e.push({ type: f, name: u, attribute: { ...o, ...h } });
        });
      });
    });
  }), s.forEach((i) => {
    const l = { name: i.name, options: i.options, storage: i.storage }, a = k(i, "addAttributes", l);
    if (!a) return;
    const c = a();
    Object.entries(c).forEach(([d, f]) => {
      const u = { ...o, ...f };
      typeof u?.default == "function" && (u.default = u.default()), u?.isRequired && u?.default === void 0 && delete u.default, e.push({ type: i.name, name: d, attribute: u });
    });
  }), e;
}
function $(n2, e) {
  if (typeof n2 == "string") {
    if (!e.nodes[n2]) throw Error(`There is no node type named '${n2}'. Maybe you forgot to add the extension?`);
    return e.nodes[n2];
  }
  return n2;
}
function Ha(...n2) {
  return n2.filter((e) => !!e).reduce((e, t) => {
    const r = { ...e };
    return Object.entries(t).forEach(([s, o]) => {
      if (!r[s]) {
        r[s] = o;
        return;
      }
      if (s === "class") {
        const l = o ? String(o).split(" ") : [], a = r[s] ? r[s].split(" ") : [], c = l.filter((d) => !a.includes(d));
        r[s] = [...a, ...c].join(" ");
      } else if (s === "style") {
        const l = o ? o.split(";").map((d) => d.trim()).filter(Boolean) : [], a = r[s] ? r[s].split(";").map((d) => d.trim()).filter(Boolean) : [], c = /* @__PURE__ */ new Map();
        a.forEach((d) => {
          const [f, u] = d.split(":").map((h) => h.trim());
          c.set(f, u);
        }), l.forEach((d) => {
          const [f, u] = d.split(":").map((h) => h.trim());
          c.set(f, u);
        }), r[s] = Array.from(c.entries()).map(([d, f]) => `${d}: ${f}`).join("; ");
      } else r[s] = o;
    }), r;
  }, {});
}
function Nn(n2, e) {
  return e.filter((t) => t.type === n2.type.name).filter((t) => t.attribute.rendered).map((t) => t.attribute.renderHTML ? t.attribute.renderHTML(n2.attrs) || {} : { [t.name]: n2.attrs[t.name] }).reduce((t, r) => Ha(t, r), {});
}
function So(n2) {
  return typeof n2 == "function";
}
function T(n2, e = void 0, ...t) {
  return So(n2) ? e ? n2.bind(e)(...t) : n2(...t) : n2;
}
function Ja(n2 = {}) {
  return Object.keys(n2).length === 0 && n2.constructor === Object;
}
function qa(n2) {
  return typeof n2 != "string" ? n2 : n2.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(n2) : n2 === "true" ? true : n2 === "false" ? false : n2;
}
function qr(n2, e) {
  return "style" in n2 ? n2 : { ...n2, getAttrs: (t) => {
    const r = n2.getAttrs ? n2.getAttrs(t) : n2.attrs;
    if (r === false) return false;
    const s = e.reduce((o, i) => {
      const l = i.attribute.parseHTML ? i.attribute.parseHTML(t) : qa(t.getAttribute(i.name));
      return l == null ? o : { ...o, [i.name]: l };
    }, {});
    return { ...r, ...s };
  } };
}
function _r(n2) {
  return Object.fromEntries(Object.entries(n2).filter(([e, t]) => e === "attrs" && Ja(t) ? false : t != null));
}
function xo(n2, e) {
  var t;
  const r = ko(n2), { nodeExtensions: s, markExtensions: o } = Kt(n2), i = (t = s.find((c) => k(c, "topNode"))) === null || t === void 0 ? void 0 : t.name, l = Object.fromEntries(s.map((c) => {
    const d = r.filter((y) => y.type === c.name), f = { name: c.name, options: c.options, storage: c.storage, editor: e }, u = n2.reduce((y, x) => {
      const C = k(x, "extendNodeSchema", f);
      return { ...y, ...C ? C(c) : {} };
    }, {}), h = _r({ ...u, content: T(k(c, "content", f)), marks: T(k(c, "marks", f)), group: T(k(c, "group", f)), inline: T(k(c, "inline", f)), atom: T(k(c, "atom", f)), selectable: T(k(c, "selectable", f)), draggable: T(k(c, "draggable", f)), code: T(k(c, "code", f)), whitespace: T(k(c, "whitespace", f)), linebreakReplacement: T(k(c, "linebreakReplacement", f)), defining: T(k(c, "defining", f)), isolating: T(k(c, "isolating", f)), attrs: Object.fromEntries(d.map((y) => {
      var x;
      return [y.name, { default: (x = y?.attribute) === null || x === void 0 ? void 0 : x.default }];
    })) }), p = T(k(c, "parseHTML", f));
    p && (h.parseDOM = p.map((y) => qr(y, d)));
    const m = k(c, "renderHTML", f);
    m && (h.toDOM = (y) => m({ node: y, HTMLAttributes: Nn(y, d) }));
    const g = k(c, "renderText", f);
    return g && (h.toText = g), [c.name, h];
  })), a = Object.fromEntries(o.map((c) => {
    const d = r.filter((g) => g.type === c.name), f = { name: c.name, options: c.options, storage: c.storage, editor: e }, u = n2.reduce((g, y) => {
      const x = k(y, "extendMarkSchema", f);
      return { ...g, ...x ? x(c) : {} };
    }, {}), h = _r({ ...u, inclusive: T(k(c, "inclusive", f)), excludes: T(k(c, "excludes", f)), group: T(k(c, "group", f)), spanning: T(k(c, "spanning", f)), code: T(k(c, "code", f)), attrs: Object.fromEntries(d.map((g) => {
      var y;
      return [g.name, { default: (y = g?.attribute) === null || y === void 0 ? void 0 : y.default }];
    })) }), p = T(k(c, "parseHTML", f));
    p && (h.parseDOM = p.map((g) => qr(g, d)));
    const m = k(c, "renderHTML", f);
    return m && (h.toDOM = (g) => m({ mark: g, HTMLAttributes: Nn(g, d) })), [c.name, h];
  }));
  return new es({ topNode: i, nodes: l, marks: a });
}
function sn(n2, e) {
  return e.nodes[n2] || e.marks[n2] || null;
}
function Ur(n2, e) {
  return Array.isArray(e) ? e.some((t) => (typeof t == "string" ? t : t.name) === n2.name) : e;
}
function Gn(n2, e) {
  const t = ct.fromSchema(e).serializeFragment(n2), s = document.implementation.createHTMLDocument().createElement("div");
  return s.appendChild(t), s.innerHTML;
}
const _a = (n2, e = 500) => {
  let t = "";
  const r = n2.parentOffset;
  return n2.parent.nodesBetween(Math.max(0, r - e), r, (s, o, i, l) => {
    var a, c;
    const d = ((c = (a = s.type.spec).toText) === null || c === void 0 ? void 0 : c.call(a, { node: s, pos: o, parent: i, index: l })) || s.textContent || "%leaf%";
    t += s.isAtom && !s.isText ? d : d.slice(0, Math.max(0, r - o));
  }), t;
};
function Yn(n2) {
  return Object.prototype.toString.call(n2) === "[object RegExp]";
}
class Ht {
  constructor(e) {
    this.find = e.find, this.handler = e.handler;
  }
}
const Ua = (n2, e) => {
  if (Yn(e)) return e.exec(n2);
  const t = e(n2);
  if (!t) return null;
  const r = [t.text];
  return r.index = t.index, r.input = n2, r.data = t.data, t.replaceWith && (t.text.includes(t.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), r.push(t.replaceWith)), r;
};
function St(n2) {
  var e;
  const { editor: t, from: r, to: s, text: o, rules: i, plugin: l } = n2, { view: a } = t;
  if (a.composing) return false;
  const c = a.state.doc.resolve(r);
  if (c.parent.type.spec.code || !((e = c.nodeBefore || c.nodeAfter) === null || e === void 0) && e.marks.find((u) => u.type.spec.code)) return false;
  let d = false;
  const f = _a(c) + o;
  return i.forEach((u) => {
    if (d) return;
    const h = Ua(f, u.find);
    if (!h) return;
    const p = a.state.tr, m = Wt({ state: a.state, transaction: p }), g = { from: r - (h[0].length - o.length), to: s }, { commands: y, chain: x, can: C } = new jt({ editor: t, state: m });
    u.handler({ state: m, range: g, match: h, commands: y, chain: x, can: C }) === null || !p.steps.length || (p.setMeta(l, { transform: p, from: r, to: s, text: o }), a.dispatch(p), d = true);
  }), d;
}
function Ga(n2) {
  const { editor: e, rules: t } = n2, r = new ee({ state: { init() {
    return null;
  }, apply(s, o, i) {
    const l = s.getMeta(r);
    if (l) return l;
    const a = s.getMeta("applyInputRules");
    return !!a && setTimeout(() => {
      let { text: d } = a;
      typeof d == "string" ? d = d : d = Gn(b.from(d), i.schema);
      const { from: f } = a, u = f + d.length;
      St({ editor: e, from: f, to: u, text: d, rules: t, plugin: r });
    }), s.selectionSet || s.docChanged ? null : o;
  } }, props: { handleTextInput(s, o, i, l) {
    return St({ editor: e, from: o, to: i, text: l, rules: t, plugin: r });
  }, handleDOMEvents: { compositionend: (s) => (setTimeout(() => {
    const { $cursor: o } = s.state.selection;
    o && St({ editor: e, from: o.pos, to: o.pos, text: "", rules: t, plugin: r });
  }), false) }, handleKeyDown(s, o) {
    if (o.key !== "Enter") return false;
    const { $cursor: i } = s.state.selection;
    return i ? St({ editor: e, from: i.pos, to: i.pos, text: `
`, rules: t, plugin: r }) : false;
  } }, isInputRules: true });
  return r;
}
function Ya(n2) {
  return Object.prototype.toString.call(n2).slice(8, -1);
}
function xt(n2) {
  return Ya(n2) !== "Object" ? false : n2.constructor === Object && Object.getPrototypeOf(n2) === Object.prototype;
}
function Jt(n2, e) {
  const t = { ...n2 };
  return xt(n2) && xt(e) && Object.keys(e).forEach((r) => {
    xt(e[r]) && xt(n2[r]) ? t[r] = Jt(n2[r], e[r]) : t[r] = e[r];
  }), t;
}
class vt {
  constructor(e = {}) {
    this.type = "mark", this.name = "mark", this.parent = null, this.child = null, this.config = { name: this.name, defaultOptions: {} }, this.config = { ...this.config, ...e }, this.name = this.config.name, e.defaultOptions && Object.keys(e.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`), this.options = this.config.defaultOptions, this.config.addOptions && (this.options = T(k(this, "addOptions", { name: this.name }))), this.storage = T(k(this, "addStorage", { name: this.name, options: this.options })) || {};
  }
  static create(e = {}) {
    return new vt(e);
  }
  configure(e = {}) {
    const t = this.extend({ ...this.config, addOptions: () => Jt(this.options, e) });
    return t.name = this.name, t.parent = this.parent, t;
  }
  extend(e = {}) {
    const t = new vt(e);
    return t.parent = this, this.child = t, t.name = e.name ? e.name : t.parent.name, e.defaultOptions && Object.keys(e.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${t.name}".`), t.options = T(k(t, "addOptions", { name: t.name })), t.storage = T(k(t, "addStorage", { name: t.name, options: t.options })), t;
  }
  static handleExit({ editor: e, mark: t }) {
    const { tr: r } = e.state, s = e.state.selection.$from;
    if (s.pos === s.end()) {
      const i = s.marks();
      if (!!!i.find((c) => c?.type.name === t.name)) return false;
      const a = i.find((c) => c?.type.name === t.name);
      return a && r.removeStoredMark(a), r.insertText(" ", s.pos), e.view.dispatch(r), true;
    }
    return false;
  }
}
function Xa(n2) {
  return typeof n2 == "number";
}
class Za {
  constructor(e) {
    this.find = e.find, this.handler = e.handler;
  }
}
const Qa = (n2, e, t) => {
  if (Yn(e)) return [...n2.matchAll(e)];
  const r = e(n2, t);
  return r ? r.map((s) => {
    const o = [s.text];
    return o.index = s.index, o.input = n2, o.data = s.data, s.replaceWith && (s.text.includes(s.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), o.push(s.replaceWith)), o;
  }) : [];
};
function ec(n2) {
  const { editor: e, state: t, from: r, to: s, rule: o, pasteEvent: i, dropEvent: l } = n2, { commands: a, chain: c, can: d } = new jt({ editor: e, state: t }), f = [];
  return t.doc.nodesBetween(r, s, (h, p) => {
    if (!h.isTextblock || h.type.spec.code) return;
    const m = Math.max(r, p), g = Math.min(s, p + h.content.size), y = h.textBetween(m - p, g - p, void 0, "\uFFFC");
    Qa(y, o.find, i).forEach((C) => {
      if (C.index === void 0) return;
      const A = m + C.index + 1, D = A + C[0].length, v = { from: t.tr.mapping.map(A), to: t.tr.mapping.map(D) }, N = o.handler({ state: t, range: v, match: C, commands: a, chain: c, can: d, pasteEvent: i, dropEvent: l });
      f.push(N);
    });
  }), f.every((h) => h !== null);
}
let Mt = null;
const tc = (n2) => {
  var e;
  const t = new ClipboardEvent("paste", { clipboardData: new DataTransfer() });
  return (e = t.clipboardData) === null || e === void 0 || e.setData("text/html", n2), t;
};
function nc(n2) {
  const { editor: e, rules: t } = n2;
  let r = null, s = false, o = false, i = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, l;
  try {
    l = typeof DragEvent < "u" ? new DragEvent("drop") : null;
  } catch {
    l = null;
  }
  const a = ({ state: d, from: f, to: u, rule: h, pasteEvt: p }) => {
    const m = d.tr, g = Wt({ state: d, transaction: m });
    if (!(!ec({ editor: e, state: g, from: Math.max(f - 1, 0), to: u.b - 1, rule: h, pasteEvent: p, dropEvent: l }) || !m.steps.length)) {
      try {
        l = typeof DragEvent < "u" ? new DragEvent("drop") : null;
      } catch {
        l = null;
      }
      return i = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, m;
    }
  };
  return t.map((d) => new ee({ view(f) {
    const u = (p) => {
      var m;
      r = !((m = f.dom.parentElement) === null || m === void 0) && m.contains(p.target) ? f.dom.parentElement : null, r && (Mt = e);
    }, h = () => {
      Mt && (Mt = null);
    };
    return window.addEventListener("dragstart", u), window.addEventListener("dragend", h), { destroy() {
      window.removeEventListener("dragstart", u), window.removeEventListener("dragend", h);
    } };
  }, props: { handleDOMEvents: { drop: (f, u) => {
    if (o = r === f.dom.parentElement, l = u, !o) {
      const h = Mt;
      h?.isEditable && setTimeout(() => {
        const p = h.state.selection;
        p && h.commands.deleteRange({ from: p.from, to: p.to });
      }, 10);
    }
    return false;
  }, paste: (f, u) => {
    var h;
    const p = (h = u.clipboardData) === null || h === void 0 ? void 0 : h.getData("text/html");
    return i = u, s = !!p?.includes("data-pm-slice"), false;
  } } }, appendTransaction: (f, u, h) => {
    const p = f[0], m = p.getMeta("uiEvent") === "paste" && !s, g = p.getMeta("uiEvent") === "drop" && !o, y = p.getMeta("applyPasteRules"), x = !!y;
    if (!m && !g && !x) return;
    if (x) {
      let { text: D } = y;
      typeof D == "string" ? D = D : D = Gn(b.from(D), h.schema);
      const { from: v } = y, N = v + D.length, E = tc(D);
      return a({ rule: d, state: h, from: v, to: { b: N }, pasteEvt: E });
    }
    const C = u.doc.content.findDiffStart(h.doc.content), A = u.doc.content.findDiffEnd(h.doc.content);
    if (!(!Xa(C) || !A || C === A.b)) return a({ rule: d, state: h, from: C, to: A, pasteEvt: i });
  } }));
}
function rc(n2) {
  const e = n2.filter((t, r) => n2.indexOf(t) !== r);
  return Array.from(new Set(e));
}
class De {
  constructor(e, t) {
    this.splittableMarks = [], this.editor = t, this.extensions = De.resolve(e), this.schema = xo(this.extensions, t), this.setupExtensions();
  }
  static resolve(e) {
    const t = De.sort(De.flatten(e)), r = rc(t.map((s) => s.name));
    return r.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${r.map((s) => `'${s}'`).join(", ")}]. This can lead to issues.`), t;
  }
  static flatten(e) {
    return e.map((t) => {
      const r = { name: t.name, options: t.options, storage: t.storage }, s = k(t, "addExtensions", r);
      return s ? [t, ...this.flatten(s())] : t;
    }).flat(10);
  }
  static sort(e) {
    return e.sort((r, s) => {
      const o = k(r, "priority") || 100, i = k(s, "priority") || 100;
      return o > i ? -1 : o < i ? 1 : 0;
    });
  }
  get commands() {
    return this.extensions.reduce((e, t) => {
      const r = { name: t.name, options: t.options, storage: t.storage, editor: this.editor, type: sn(t.name, this.schema) }, s = k(t, "addCommands", r);
      return s ? { ...e, ...s() } : e;
    }, {});
  }
  get plugins() {
    const { editor: e } = this, t = De.sort([...this.extensions].reverse()), r = [], s = [], o = t.map((i) => {
      const l = { name: i.name, options: i.options, storage: i.storage, editor: e, type: sn(i.name, this.schema) }, a = [], c = k(i, "addKeyboardShortcuts", l);
      let d = {};
      if (i.type === "mark" && k(i, "exitable", l) && (d.ArrowRight = () => vt.handleExit({ editor: e, mark: i })), c) {
        const m = Object.fromEntries(Object.entries(c()).map(([g, y]) => [g, () => y({ editor: e })]));
        d = { ...d, ...m };
      }
      const f = xa(d);
      a.push(f);
      const u = k(i, "addInputRules", l);
      Ur(i, e.options.enableInputRules) && u && r.push(...u());
      const h = k(i, "addPasteRules", l);
      Ur(i, e.options.enablePasteRules) && h && s.push(...h());
      const p = k(i, "addProseMirrorPlugins", l);
      if (p) {
        const m = p();
        a.push(...m);
      }
      return a;
    }).flat();
    return [Ga({ editor: e, rules: r }), ...nc({ editor: e, rules: s }), ...o];
  }
  get attributes() {
    return ko(this.extensions);
  }
  get nodeViews() {
    const { editor: e } = this, { nodeExtensions: t } = Kt(this.extensions);
    return Object.fromEntries(t.filter((r) => !!k(r, "addNodeView")).map((r) => {
      const s = this.attributes.filter((a) => a.type === r.name), o = { name: r.name, options: r.options, storage: r.storage, editor: e, type: $(r.name, this.schema) }, i = k(r, "addNodeView", o);
      if (!i) return [];
      const l = (a, c, d, f, u) => {
        const h = Nn(a, s);
        return i()({ node: a, view: c, getPos: d, decorations: f, innerDecorations: u, editor: e, extension: r, HTMLAttributes: h });
      };
      return [r.name, l];
    }));
  }
  setupExtensions() {
    this.extensions.forEach((e) => {
      var t;
      this.editor.extensionStorage[e.name] = e.storage;
      const r = { name: e.name, options: e.options, storage: e.storage, editor: this.editor, type: sn(e.name, this.schema) };
      e.type === "mark" && (!((t = T(k(e, "keepOnSplit", r))) !== null && t !== void 0) || t) && this.splittableMarks.push(e.name);
      const s = k(e, "onBeforeCreate", r), o = k(e, "onCreate", r), i = k(e, "onUpdate", r), l = k(e, "onSelectionUpdate", r), a = k(e, "onTransaction", r), c = k(e, "onFocus", r), d = k(e, "onBlur", r), f = k(e, "onDestroy", r);
      s && this.editor.on("beforeCreate", s), o && this.editor.on("create", o), i && this.editor.on("update", i), l && this.editor.on("selectionUpdate", l), a && this.editor.on("transaction", a), c && this.editor.on("focus", c), d && this.editor.on("blur", d), f && this.editor.on("destroy", f);
    });
  }
}
class U {
  constructor(e = {}) {
    this.type = "extension", this.name = "extension", this.parent = null, this.child = null, this.config = { name: this.name, defaultOptions: {} }, this.config = { ...this.config, ...e }, this.name = this.config.name, e.defaultOptions && Object.keys(e.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`), this.options = this.config.defaultOptions, this.config.addOptions && (this.options = T(k(this, "addOptions", { name: this.name }))), this.storage = T(k(this, "addStorage", { name: this.name, options: this.options })) || {};
  }
  static create(e = {}) {
    return new U(e);
  }
  configure(e = {}) {
    const t = this.extend({ ...this.config, addOptions: () => Jt(this.options, e) });
    return t.name = this.name, t.parent = this.parent, t;
  }
  extend(e = {}) {
    const t = new U({ ...this.config, ...e });
    return t.parent = this, this.child = t, t.name = e.name ? e.name : t.parent.name, e.defaultOptions && Object.keys(e.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${t.name}".`), t.options = T(k(t, "addOptions", { name: t.name })), t.storage = T(k(t, "addStorage", { name: t.name, options: t.options })), t;
  }
}
function Mo(n2, e, t) {
  const { from: r, to: s } = e, { blockSeparator: o = `

`, textSerializers: i = {} } = t || {};
  let l = "";
  return n2.nodesBetween(r, s, (a, c, d, f) => {
    var u;
    a.isBlock && c > r && (l += o);
    const h = i?.[a.type.name];
    if (h) return d && (l += h({ node: a, pos: c, parent: d, index: f, range: e })), false;
    a.isText && (l += (u = a?.text) === null || u === void 0 ? void 0 : u.slice(Math.max(r, c) - c, s - c));
  }), l;
}
function Co(n2) {
  return Object.fromEntries(Object.entries(n2.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
const sc = U.create({ name: "clipboardTextSerializer", addOptions() {
  return { blockSeparator: void 0 };
}, addProseMirrorPlugins() {
  return [new ee({ key: new Me("clipboardTextSerializer"), props: { clipboardTextSerializer: () => {
    const { editor: n2 } = this, { state: e, schema: t } = n2, { doc: r, selection: s } = e, { ranges: o } = s, i = Math.min(...o.map((d) => d.$from.pos)), l = Math.max(...o.map((d) => d.$to.pos)), a = Co(t);
    return Mo(r, { from: i, to: l }, { ...this.options.blockSeparator !== void 0 ? { blockSeparator: this.options.blockSeparator } : {}, textSerializers: a });
  } } })];
} }), oc = () => ({ editor: n2, view: e }) => (requestAnimationFrame(() => {
  var t;
  n2.isDestroyed || (e.dom.blur(), (t = window?.getSelection()) === null || t === void 0 || t.removeAllRanges());
}), true), ic = (n2 = false) => ({ commands: e }) => e.setContent("", n2), lc = () => ({ state: n2, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: s } = r;
  return t && s.forEach(({ $from: o, $to: i }) => {
    n2.doc.nodesBetween(o.pos, i.pos, (l, a) => {
      if (l.type.isText) return;
      const { doc: c, mapping: d } = e, f = c.resolve(d.map(a)), u = c.resolve(d.map(a + l.nodeSize)), h = f.blockRange(u);
      if (!h) return;
      const p = qe(h);
      if (l.type.isTextblock) {
        const { defaultType: m } = f.parent.contentMatchAt(f.index());
        e.setNodeMarkup(h.start, m);
      }
      (p || p === 0) && e.lift(h, p);
    });
  }), true;
}, ac = (n2) => (e) => n2(e), cc = () => ({ state: n2, dispatch: e }) => mo(n2, e), dc = (n2, e) => ({ editor: t, tr: r }) => {
  const { state: s } = t, o = s.doc.slice(n2.from, n2.to);
  r.deleteRange(n2.from, n2.to);
  const i = r.mapping.map(e);
  return r.insert(i, o.content), r.setSelection(new O(r.doc.resolve(Math.max(i - 1, 0)))), true;
}, fc = () => ({ tr: n2, dispatch: e }) => {
  const { selection: t } = n2, r = t.$anchor.node();
  if (r.content.size > 0) return false;
  const s = n2.selection.$anchor;
  for (let o = s.depth; o > 0; o -= 1) if (s.node(o).type === r.type) {
    if (e) {
      const l = s.before(o), a = s.after(o);
      n2.delete(l, a).scrollIntoView();
    }
    return true;
  }
  return false;
}, uc = (n2) => ({ tr: e, state: t, dispatch: r }) => {
  const s = $(n2, t.schema), o = e.selection.$anchor;
  for (let i = o.depth; i > 0; i -= 1) if (o.node(i).type === s) {
    if (r) {
      const a = o.before(i), c = o.after(i);
      e.delete(a, c).scrollIntoView();
    }
    return true;
  }
  return false;
}, hc = (n2) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: s } = n2;
  return t && e.delete(r, s), true;
}, pc = () => ({ state: n2, dispatch: e }) => Hn(n2, e), mc = () => ({ commands: n2 }) => n2.keyboardShortcut("Enter"), gc = () => ({ state: n2, dispatch: e }) => Ea(n2, e);
function Bt(n2, e, t = { strict: true }) {
  const r = Object.keys(e);
  return r.length ? r.every((s) => t.strict ? e[s] === n2[s] : Yn(e[s]) ? e[s].test(n2[s]) : e[s] === n2[s]) : true;
}
function No(n2, e, t = {}) {
  return n2.find((r) => r.type === e && Bt(Object.fromEntries(Object.keys(t).map((s) => [s, r.attrs[s]])), t));
}
function Gr(n2, e, t = {}) {
  return !!No(n2, e, t);
}
function Xn(n2, e, t) {
  var r;
  if (!n2 || !e) return;
  let s = n2.parent.childAfter(n2.parentOffset);
  if ((!s.node || !s.node.marks.some((d) => d.type === e)) && (s = n2.parent.childBefore(n2.parentOffset)), !s.node || !s.node.marks.some((d) => d.type === e) || (t = t || ((r = s.node.marks[0]) === null || r === void 0 ? void 0 : r.attrs), !No([...s.node.marks], e, t))) return;
  let i = s.index, l = n2.start() + s.offset, a = i + 1, c = l + s.node.nodeSize;
  for (; i > 0 && Gr([...n2.parent.child(i - 1).marks], e, t); ) i -= 1, l -= n2.parent.child(i).nodeSize;
  for (; a < n2.parent.childCount && Gr([...n2.parent.child(a).marks], e, t); ) c += n2.parent.child(a).nodeSize, a += 1;
  return { from: l, to: c };
}
function Ne(n2, e) {
  if (typeof n2 == "string") {
    if (!e.marks[n2]) throw Error(`There is no mark type named '${n2}'. Maybe you forgot to add the extension?`);
    return e.marks[n2];
  }
  return n2;
}
const yc = (n2, e = {}) => ({ tr: t, state: r, dispatch: s }) => {
  const o = Ne(n2, r.schema), { doc: i, selection: l } = t, { $from: a, from: c, to: d } = l;
  if (s) {
    const f = Xn(a, o, e);
    if (f && f.from <= c && f.to >= d) {
      const u = O.create(i, f.from, f.to);
      t.setSelection(u);
    }
  }
  return true;
}, bc = (n2) => (e) => {
  const t = typeof n2 == "function" ? n2(e) : n2;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return true;
  return false;
};
function Oo(n2) {
  return n2 instanceof O;
}
function ae(n2 = 0, e = 0, t = 0) {
  return Math.min(Math.max(n2, e), t);
}
function To(n2, e = null) {
  if (!e) return null;
  const t = w.atStart(n2), r = w.atEnd(n2);
  if (e === "start" || e === true) return t;
  if (e === "end") return r;
  const s = t.from, o = r.to;
  return e === "all" ? O.create(n2, ae(0, s, o), ae(n2.content.size, s, o)) : O.create(n2, ae(e, s, o), ae(e, s, o));
}
function On() {
  return navigator.platform === "Android" || /android/i.test(navigator.userAgent);
}
function ot() {
  return ["iPad Simulator", "iPhone Simulator", "iPod Simulator", "iPad", "iPhone", "iPod"].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function kc() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : false;
}
const Sc = (n2 = null, e = {}) => ({ editor: t, view: r, tr: s, dispatch: o }) => {
  e = { scrollIntoView: true, ...e };
  const i = () => {
    (ot() || On()) && r.dom.focus(), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), kc() && !ot() && !On() && r.dom.focus({ preventScroll: true }));
    });
  };
  if (r.hasFocus() && n2 === null || n2 === false) return true;
  if (o && n2 === null && !Oo(t.state.selection)) return i(), true;
  const l = To(s.doc, n2) || t.state.selection, a = t.state.selection.eq(l);
  return o && (a || s.setSelection(l), a && s.storedMarks && s.setStoredMarks(s.storedMarks), i()), true;
}, xc = (n2, e) => (t) => n2.every((r, s) => e(r, { ...t, index: s })), Mc = (n2, e) => ({ tr: t, commands: r }) => r.insertContentAt({ from: t.selection.from, to: t.selection.to }, n2, e), wo = (n2) => {
  const e = n2.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n2.removeChild(r) : r.nodeType === 1 && wo(r);
  }
  return n2;
};
function Ct(n2) {
  const e = `<body>${n2}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return wo(t);
}
function it(n2, e, t) {
  if (n2 instanceof Qr || n2 instanceof b) return n2;
  t = { slice: true, parseOptions: {}, ...t };
  const r = typeof n2 == "object" && n2 !== null, s = typeof n2 == "string";
  if (r) try {
    if (Array.isArray(n2) && n2.length > 0) return b.fromArray(n2.map((l) => e.nodeFromJSON(l)));
    const i = e.nodeFromJSON(n2);
    return t.errorOnInvalidContent && i.check(), i;
  } catch (o) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n2, "Error:", o), it("", e, t);
  }
  if (s) {
    if (t.errorOnInvalidContent) {
      let i = false, l = "";
      const a = new es({ topNode: e.spec.topNode, marks: e.spec.marks, nodes: e.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: { content: "inline*", group: "block", parseDOM: [{ tag: "*", getAttrs: (c) => (i = true, l = typeof c == "string" ? c : c.outerHTML, null) }] } }) });
      if (t.slice ? Ze.fromSchema(a).parseSlice(Ct(n2), t.parseOptions) : Ze.fromSchema(a).parse(Ct(n2), t.parseOptions), t.errorOnInvalidContent && i) throw new Error("[tiptap error]: Invalid HTML content", { cause: new Error(`Invalid element found: ${l}`) });
    }
    const o = Ze.fromSchema(e);
    return t.slice ? o.parseSlice(Ct(n2), t.parseOptions).content : o.parse(Ct(n2), t.parseOptions);
  }
  return it("", e, t);
}
function Cc(n2, e, t) {
  const r = n2.steps.length - 1;
  if (r < e) return;
  const s = n2.steps[r];
  if (!(s instanceof I || s instanceof B)) return;
  const o = n2.mapping.maps[r];
  let i = 0;
  o.forEach((l, a, c, d) => {
    i === 0 && (i = d);
  }), n2.setSelection(w.near(n2.doc.resolve(i), t));
}
const Nc = (n2) => !("type" in n2), Oc = (n2, e, t) => ({ tr: r, dispatch: s, editor: o }) => {
  var i;
  if (s) {
    t = { parseOptions: o.options.parseOptions, updateSelection: true, applyInputRules: false, applyPasteRules: false, ...t };
    let l;
    const a = (g) => {
      o.emit("contentError", { editor: o, error: g, disableCollaboration: () => {
        o.storage.collaboration && (o.storage.collaboration.isDisabled = true);
      } });
    }, c = { preserveWhitespace: "full", ...t.parseOptions };
    if (!t.errorOnInvalidContent && !o.options.enableContentCheck && o.options.emitContentError) try {
      it(e, o.schema, { parseOptions: c, errorOnInvalidContent: true });
    } catch (g) {
      a(g);
    }
    try {
      l = it(e, o.schema, { parseOptions: c, errorOnInvalidContent: (i = t.errorOnInvalidContent) !== null && i !== void 0 ? i : o.options.enableContentCheck });
    } catch (g) {
      return a(g), false;
    }
    let { from: d, to: f } = typeof n2 == "number" ? { from: n2, to: n2 } : { from: n2.from, to: n2.to }, u = true, h = true;
    if ((Nc(l) ? l : [l]).forEach((g) => {
      g.check(), u = u ? g.isText && g.marks.length === 0 : false, h = h ? g.isBlock : false;
    }), d === f && h) {
      const { parent: g } = r.doc.resolve(d);
      g.isTextblock && !g.type.spec.code && !g.childCount && (d -= 1, f += 1);
    }
    let m;
    if (u) {
      if (Array.isArray(e)) m = e.map((g) => g.text || "").join("");
      else if (e instanceof b) {
        let g = "";
        e.forEach((y) => {
          y.text && (g += y.text);
        }), m = g;
      } else typeof e == "object" && e && e.text ? m = e.text : m = e;
      r.insertText(m, d, f);
    } else m = l, r.replaceWith(d, f, m);
    t.updateSelection && Cc(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", { from: d, text: m }), t.applyPasteRules && r.setMeta("applyPasteRules", { from: d, text: m });
  }
  return true;
}, Tc = () => ({ state: n2, dispatch: e }) => Oa(n2, e), wc = () => ({ state: n2, dispatch: e }) => Ta(n2, e), Ec = () => ({ state: n2, dispatch: e }) => lo(n2, e), Dc = () => ({ state: n2, dispatch: e }) => uo(n2, e), Ac = () => ({ state: n2, dispatch: e, tr: t }) => {
  try {
    const r = $t(n2.doc, n2.selection.$from.pos, -1);
    return r == null ? false : (t.join(r, 2), e && e(t), true);
  } catch {
    return false;
  }
}, Ic = () => ({ state: n2, dispatch: e, tr: t }) => {
  try {
    const r = $t(n2.doc, n2.selection.$from.pos, 1);
    return r == null ? false : (t.join(r, 2), e && e(t), true);
  } catch {
    return false;
  }
}, Rc = () => ({ state: n2, dispatch: e }) => Ca(n2, e), Pc = () => ({ state: n2, dispatch: e }) => Na(n2, e);
function Eo() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : false;
}
function vc(n2) {
  const e = n2.split(/-(?!$)/);
  let t = e[e.length - 1];
  t === "Space" && (t = " ");
  let r, s, o, i;
  for (let l = 0; l < e.length - 1; l += 1) {
    const a = e[l];
    if (/^(cmd|meta|m)$/i.test(a)) i = true;
    else if (/^a(lt)?$/i.test(a)) r = true;
    else if (/^(c|ctrl|control)$/i.test(a)) s = true;
    else if (/^s(hift)?$/i.test(a)) o = true;
    else if (/^mod$/i.test(a)) ot() || Eo() ? i = true : s = true;
    else throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), s && (t = `Ctrl-${t}`), i && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const Bc = (n2) => ({ editor: e, view: t, tr: r, dispatch: s }) => {
  const o = vc(n2).split(/-(?!$)/), i = o.find((c) => !["Alt", "Ctrl", "Meta", "Shift"].includes(c)), l = new KeyboardEvent("keydown", { key: i === "Space" ? " " : i, altKey: o.includes("Alt"), ctrlKey: o.includes("Ctrl"), metaKey: o.includes("Meta"), shiftKey: o.includes("Shift"), bubbles: true, cancelable: true }), a = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (c) => c(t, l));
  });
  return a?.steps.forEach((c) => {
    const d = c.map(r.mapping);
    d && s && r.maybeStep(d);
  }), true;
};
function lt(n2, e, t = {}) {
  const { from: r, to: s, empty: o } = n2.selection, i = e ? $(e, n2.schema) : null, l = [];
  n2.doc.nodesBetween(r, s, (f, u) => {
    if (f.isText) return;
    const h = Math.max(r, u), p = Math.min(s, u + f.nodeSize);
    l.push({ node: f, from: h, to: p });
  });
  const a = s - r, c = l.filter((f) => i ? i.name === f.node.type.name : true).filter((f) => Bt(f.node.attrs, t, { strict: false }));
  return o ? !!c.length : c.reduce((f, u) => f + u.to - u.from, 0) >= a;
}
const $c = (n2, e = {}) => ({ state: t, dispatch: r }) => {
  const s = $(n2, t.schema);
  return lt(t, s, e) ? wa(t, r) : false;
}, Fc = () => ({ state: n2, dispatch: e }) => go(n2, e), Vc = (n2) => ({ state: e, dispatch: t }) => {
  const r = $(n2, e.schema);
  return za(r)(e, t);
}, zc = () => ({ state: n2, dispatch: e }) => po(n2, e);
function qt(n2, e) {
  return e.nodes[n2] ? "node" : e.marks[n2] ? "mark" : null;
}
function Yr(n2, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n2).reduce((r, s) => (t.includes(s) || (r[s] = n2[s]), r), {});
}
const Lc = (n2, e) => ({ tr: t, state: r, dispatch: s }) => {
  let o = null, i = null;
  const l = qt(typeof n2 == "string" ? n2 : n2.name, r.schema);
  return l ? (l === "node" && (o = $(n2, r.schema)), l === "mark" && (i = Ne(n2, r.schema)), s && t.selection.ranges.forEach((a) => {
    r.doc.nodesBetween(a.$from.pos, a.$to.pos, (c, d) => {
      o && o === c.type && t.setNodeMarkup(d, void 0, Yr(c.attrs, e)), i && c.marks.length && c.marks.forEach((f) => {
        i === f.type && t.addMark(d, d + c.nodeSize, i.create(Yr(f.attrs, e)));
      });
    });
  }), true) : false;
}, Wc = () => ({ tr: n2, dispatch: e }) => (e && n2.scrollIntoView(), true), jc = () => ({ tr: n2, dispatch: e }) => {
  if (e) {
    const t = new _(n2.doc);
    n2.setSelection(t);
  }
  return true;
}, Kc = () => ({ state: n2, dispatch: e }) => co(n2, e), Hc = () => ({ state: n2, dispatch: e }) => ho(n2, e), Jc = () => ({ state: n2, dispatch: e }) => Ia(n2, e), qc = () => ({ state: n2, dispatch: e }) => va(n2, e), _c = () => ({ state: n2, dispatch: e }) => Pa(n2, e);
function Tn(n2, e, t = {}, r = {}) {
  return it(n2, e, { slice: false, parseOptions: t, errorOnInvalidContent: r.errorOnInvalidContent });
}
const Uc = (n2, e = false, t = {}, r = {}) => ({ editor: s, tr: o, dispatch: i, commands: l }) => {
  var a, c;
  const { doc: d } = o;
  if (t.preserveWhitespace !== "full") {
    const f = Tn(n2, s.schema, t, { errorOnInvalidContent: (a = r.errorOnInvalidContent) !== null && a !== void 0 ? a : s.options.enableContentCheck });
    return i && o.replaceWith(0, d.content.size, f).setMeta("preventUpdate", !e), true;
  }
  return i && o.setMeta("preventUpdate", !e), l.insertContentAt({ from: 0, to: d.content.size }, n2, { parseOptions: t, errorOnInvalidContent: (c = r.errorOnInvalidContent) !== null && c !== void 0 ? c : s.options.enableContentCheck });
};
function Do(n2, e) {
  const t = Ne(e, n2.schema), { from: r, to: s, empty: o } = n2.selection, i = [];
  o ? (n2.storedMarks && i.push(...n2.storedMarks), i.push(...n2.selection.$head.marks())) : n2.doc.nodesBetween(r, s, (a) => {
    i.push(...a.marks);
  });
  const l = i.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function _d(n2, e) {
  const t = new Ss(n2);
  return e.forEach((r) => {
    r.steps.forEach((s) => {
      t.step(s);
    });
  }), t;
}
function Gc(n2) {
  for (let e = 0; e < n2.edgeCount; e += 1) {
    const { type: t } = n2.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
function Ud(n2, e, t) {
  const r = [];
  return n2.nodesBetween(e.from, e.to, (s, o) => {
    t(s) && r.push({ node: s, pos: o });
  }), r;
}
function Yc(n2, e) {
  for (let t = n2.depth; t > 0; t -= 1) {
    const r = n2.node(t);
    if (e(r)) return { pos: t > 0 ? n2.before(t) : 0, start: n2.start(t), depth: t, node: r };
  }
}
function Zn(n2) {
  return (e) => Yc(e.$from, n2);
}
function Gd(n2, e) {
  const t = De.resolve(n2);
  return xo(t, e);
}
function Xc(n2, e) {
  const t = { from: 0, to: n2.content.size };
  return Mo(n2, t, e);
}
function Zc(n2, e) {
  const t = $(e, n2.schema), { from: r, to: s } = n2.selection, o = [];
  n2.doc.nodesBetween(r, s, (l) => {
    o.push(l);
  });
  const i = o.reverse().find((l) => l.type.name === t.name);
  return i ? { ...i.attrs } : {};
}
function Qc(n2, e) {
  const t = qt(typeof e == "string" ? e : e.name, n2.schema);
  return t === "node" ? Zc(n2, e) : t === "mark" ? Do(n2, e) : {};
}
function ed(n2, e = JSON.stringify) {
  const t = {};
  return n2.filter((r) => {
    const s = e(r);
    return Object.prototype.hasOwnProperty.call(t, s) ? false : t[s] = true;
  });
}
function td(n2) {
  const e = ed(n2);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((o, i) => i !== r).some((o) => t.oldRange.from >= o.oldRange.from && t.oldRange.to <= o.oldRange.to && t.newRange.from >= o.newRange.from && t.newRange.to <= o.newRange.to));
}
function Yd(n2) {
  const { mapping: e, steps: t } = n2, r = [];
  return e.maps.forEach((s, o) => {
    const i = [];
    if (s.ranges.length) s.forEach((l, a) => {
      i.push({ from: l, to: a });
    });
    else {
      const { from: l, to: a } = t[o];
      if (l === void 0 || a === void 0) return;
      i.push({ from: l, to: a });
    }
    i.forEach(({ from: l, to: a }) => {
      const c = e.slice(o).map(l, -1), d = e.slice(o).map(a), f = e.invert().map(c, -1), u = e.invert().map(d);
      r.push({ oldRange: { from: f, to: u }, newRange: { from: c, to: d } });
    });
  }), td(r);
}
function Ao(n2, e, t) {
  const r = [];
  return n2 === e ? t.resolve(n2).marks().forEach((s) => {
    const o = t.resolve(n2), i = Xn(o, s.type);
    i && r.push({ mark: s, ...i });
  }) : t.nodesBetween(n2, e, (s, o) => {
    !s || s?.nodeSize === void 0 || r.push(...s.marks.map((i) => ({ from: o, to: o + s.nodeSize, mark: i })));
  }), r;
}
function Ot(n2, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const s = n2.find((o) => o.type === e && o.name === r);
    return s ? s.attribute.keepOnSplit : false;
  }));
}
function wn(n2, e, t = {}) {
  const { empty: r, ranges: s } = n2.selection, o = e ? Ne(e, n2.schema) : null;
  if (r) return !!(n2.storedMarks || n2.selection.$from.marks()).filter((f) => o ? o.name === f.type.name : true).find((f) => Bt(f.attrs, t, { strict: false }));
  let i = 0;
  const l = [];
  if (s.forEach(({ $from: f, $to: u }) => {
    const h = f.pos, p = u.pos;
    n2.doc.nodesBetween(h, p, (m, g) => {
      if (!m.isText && !m.marks.length) return;
      const y = Math.max(h, g), x = Math.min(p, g + m.nodeSize), C = x - y;
      i += C, l.push(...m.marks.map((A) => ({ mark: A, from: y, to: x })));
    });
  }), i === 0) return false;
  const a = l.filter((f) => o ? o.name === f.mark.type.name : true).filter((f) => Bt(f.mark.attrs, t, { strict: false })).reduce((f, u) => f + u.to - u.from, 0), c = l.filter((f) => o ? f.mark.type !== o && f.mark.type.excludes(o) : true).reduce((f, u) => f + u.to - u.from, 0);
  return (a > 0 ? a + c : a) >= i;
}
function nd(n2, e, t = {}) {
  if (!e) return lt(n2, null, t) || wn(n2, null, t);
  const r = qt(e, n2.schema);
  return r === "node" ? lt(n2, e, t) : r === "mark" ? wn(n2, e, t) : false;
}
function Xr(n2, e) {
  const { nodeExtensions: t } = Kt(e), r = t.find((i) => i.name === n2);
  if (!r) return false;
  const s = { name: r.name, options: r.options, storage: r.storage }, o = T(k(r, "group", s));
  return typeof o != "string" ? false : o.split(" ").includes("list");
}
function Qn(n2, { checkChildren: e = true, ignoreWhitespace: t = false } = {}) {
  var r;
  if (t) {
    if (n2.type.name === "hardBreak") return true;
    if (n2.isText) return /^\s*$/m.test((r = n2.text) !== null && r !== void 0 ? r : "");
  }
  if (n2.isText) return !n2.text;
  if (n2.isAtom || n2.isLeaf) return false;
  if (n2.content.childCount === 0) return true;
  if (e) {
    let s = true;
    return n2.content.forEach((o) => {
      s !== false && (Qn(o, { ignoreWhitespace: t, checkChildren: e }) || (s = false));
    }), s;
  }
  return false;
}
function Xd(n2) {
  return n2 instanceof M;
}
function Zd(n2, e, t) {
  const s = n2.state.doc.content.size, o = ae(e, 0, s), i = ae(t, 0, s), l = n2.coordsAtPos(o), a = n2.coordsAtPos(i, -1), c = Math.min(l.top, a.top), d = Math.max(l.bottom, a.bottom), f = Math.min(l.left, a.left), u = Math.max(l.right, a.right), h = u - f, p = d - c, y = { top: c, bottom: d, left: f, right: u, width: h, height: p, x: f, y: c };
  return { ...y, toJSON: () => y };
}
function rd(n2, e, t) {
  var r;
  const { selection: s } = e;
  let o = null;
  if (Oo(s) && (o = s.$cursor), o) {
    const l = (r = n2.storedMarks) !== null && r !== void 0 ? r : o.marks();
    return !!t.isInSet(l) || !l.some((a) => a.type.excludes(t));
  }
  const { ranges: i } = s;
  return i.some(({ $from: l, $to: a }) => {
    let c = l.depth === 0 ? n2.doc.inlineContent && n2.doc.type.allowsMarkType(t) : false;
    return n2.doc.nodesBetween(l.pos, a.pos, (d, f, u) => {
      if (c) return false;
      if (d.isInline) {
        const h = !u || u.type.allowsMarkType(t), p = !!t.isInSet(d.marks) || !d.marks.some((m) => m.type.excludes(t));
        c = h && p;
      }
      return !c;
    }), c;
  });
}
const sd = (n2, e = {}) => ({ tr: t, state: r, dispatch: s }) => {
  const { selection: o } = t, { empty: i, ranges: l } = o, a = Ne(n2, r.schema);
  if (s) if (i) {
    const c = Do(r, a);
    t.addStoredMark(a.create({ ...c, ...e }));
  } else l.forEach((c) => {
    const d = c.$from.pos, f = c.$to.pos;
    r.doc.nodesBetween(d, f, (u, h) => {
      const p = Math.max(h, d), m = Math.min(h + u.nodeSize, f);
      u.marks.find((y) => y.type === a) ? u.marks.forEach((y) => {
        a === y.type && t.addMark(p, m, a.create({ ...y.attrs, ...e }));
      }) : t.addMark(p, m, a.create(e));
    });
  });
  return rd(r, t, a);
}, od = (n2, e) => ({ tr: t }) => (t.setMeta(n2, e), true), id = (n2, e = {}) => ({ state: t, dispatch: r, chain: s }) => {
  const o = $(n2, t.schema);
  let i;
  return t.selection.$anchor.sameParent(t.selection.$head) && (i = t.selection.$anchor.parent.attrs), o.isTextblock ? s().command(({ commands: l }) => Jr(o, { ...i, ...e })(t) ? true : l.clearNodes()).command(({ state: l }) => Jr(o, { ...i, ...e })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), false);
}, ld = (n2) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, s = ae(n2, 0, r.content.size), o = M.create(r, s);
    e.setSelection(o);
  }
  return true;
}, ad = (n2) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: s, to: o } = typeof n2 == "number" ? { from: n2, to: n2 } : n2, i = O.atStart(r).from, l = O.atEnd(r).to, a = ae(s, i, l), c = ae(o, i, l), d = O.create(r, a, c);
    e.setSelection(d);
  }
  return true;
}, cd = (n2) => ({ state: e, dispatch: t }) => {
  const r = $(n2, e.schema);
  return ja(r)(e, t);
};
function Zr(n2, e) {
  const t = n2.storedMarks || n2.selection.$to.parentOffset && n2.selection.$from.marks();
  if (t) {
    const r = t.filter((s) => e?.includes(s.type.name));
    n2.tr.ensureMarks(r);
  }
}
const dd = ({ keepMarks: n2 = true } = {}) => ({ tr: e, state: t, dispatch: r, editor: s }) => {
  const { selection: o, doc: i } = e, { $from: l, $to: a } = o, c = s.extensionManager.attributes, d = Ot(c, l.node().type.name, l.node().attrs);
  if (o instanceof M && o.node.isBlock) return !l.parentOffset || !ce(i, l.pos) ? false : (r && (n2 && Zr(t, s.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), true);
  if (!l.parent.isBlock) return false;
  const f = a.parentOffset === a.parent.content.size, u = l.depth === 0 ? void 0 : Gc(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let h = f && u ? [{ type: u, attrs: d }] : void 0, p = ce(e.doc, e.mapping.map(l.pos), 1, h);
  if (!h && !p && ce(e.doc, e.mapping.map(l.pos), 1, u ? [{ type: u }] : void 0) && (p = true, h = u ? [{ type: u, attrs: d }] : void 0), r) {
    if (p && (o instanceof O && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, h), u && !f && !l.parentOffset && l.parent.type !== u)) {
      const m = e.mapping.map(l.before()), g = e.doc.resolve(m);
      l.node(-1).canReplaceWith(g.index(), g.index() + 1, u) && e.setNodeMarkup(e.mapping.map(l.before()), u);
    }
    n2 && Zr(t, s.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return p;
}, fd = (n2, e = {}) => ({ tr: t, state: r, dispatch: s, editor: o }) => {
  var i;
  const l = $(n2, r.schema), { $from: a, $to: c } = r.selection, d = r.selection.node;
  if (d && d.isBlock || a.depth < 2 || !a.sameParent(c)) return false;
  const f = a.node(-1);
  if (f.type !== l) return false;
  const u = o.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== l || a.index(-2) !== a.node(-2).childCount - 1) return false;
    if (s) {
      let y = b.empty;
      const x = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let E = a.depth - x; E >= a.depth - 3; E -= 1) y = b.from(a.node(E).copy(y));
      const C = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, A = { ...Ot(u, a.node().type.name, a.node().attrs), ...e }, D = ((i = l.contentMatch.defaultType) === null || i === void 0 ? void 0 : i.createAndFill(A)) || void 0;
      y = y.append(b.from(l.createAndFill(null, D) || void 0));
      const v = a.before(a.depth - (x - 1));
      t.replace(v, a.after(-C), new S(y, 4 - x, 0));
      let N = -1;
      t.doc.nodesBetween(v, t.doc.content.size, (E, z) => {
        if (N > -1) return false;
        E.isTextblock && E.content.size === 0 && (N = z + 1);
      }), N > -1 && t.setSelection(O.near(t.doc.resolve(N))), t.scrollIntoView();
    }
    return true;
  }
  const h = c.pos === a.end() ? f.contentMatchAt(0).defaultType : null, p = { ...Ot(u, f.type.name, f.attrs), ...e }, m = { ...Ot(u, a.node().type.name, a.node().attrs), ...e };
  t.delete(a.pos, c.pos);
  const g = h ? [{ type: l, attrs: p }, { type: h, attrs: m }] : [{ type: l, attrs: p }];
  if (!ce(t.doc, a.pos, 2)) return false;
  if (s) {
    const { selection: y, storedMarks: x } = r, { splittableMarks: C } = o.extensionManager, A = x || y.$to.parentOffset && y.$from.marks();
    if (t.split(a.pos, 2, g).scrollIntoView(), !A || !s) return true;
    const D = A.filter((v) => C.includes(v.type.name));
    t.ensureMarks(D);
  }
  return true;
}, on = (n2, e) => {
  const t = Zn((i) => i.type === e)(n2.selection);
  if (!t) return true;
  const r = n2.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return true;
  const s = n2.doc.nodeAt(r);
  return t.node.type === s?.type && xe(n2.doc, t.pos) && n2.join(t.pos), true;
}, ln = (n2, e) => {
  const t = Zn((i) => i.type === e)(n2.selection);
  if (!t) return true;
  const r = n2.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return true;
  const s = n2.doc.nodeAt(r);
  return t.node.type === s?.type && xe(n2.doc, r) && n2.join(r), true;
}, ud = (n2, e, t, r = {}) => ({ editor: s, tr: o, state: i, dispatch: l, chain: a, commands: c, can: d }) => {
  const { extensions: f, splittableMarks: u } = s.extensionManager, h = $(n2, i.schema), p = $(e, i.schema), { selection: m, storedMarks: g } = i, { $from: y, $to: x } = m, C = y.blockRange(x), A = g || m.$to.parentOffset && m.$from.marks();
  if (!C) return false;
  const D = Zn((v) => Xr(v.type.name, f))(m);
  if (C.depth >= 1 && D && C.depth - D.depth <= 1) {
    if (D.node.type === h) return c.liftListItem(p);
    if (Xr(D.node.type.name, f) && h.validContent(D.node.content) && l) return a().command(() => (o.setNodeMarkup(D.pos, h), true)).command(() => on(o, h)).command(() => ln(o, h)).run();
  }
  return !t || !A || !l ? a().command(() => d().wrapInList(h, r) ? true : c.clearNodes()).wrapInList(h, r).command(() => on(o, h)).command(() => ln(o, h)).run() : a().command(() => {
    const v = d().wrapInList(h, r), N = A.filter((E) => u.includes(E.type.name));
    return o.ensureMarks(N), v ? true : c.clearNodes();
  }).wrapInList(h, r).command(() => on(o, h)).command(() => ln(o, h)).run();
}, hd = (n2, e = {}, t = {}) => ({ state: r, commands: s }) => {
  const { extendEmptyMarkRange: o = false } = t, i = Ne(n2, r.schema);
  return wn(r, i, e) ? s.unsetMark(i, { extendEmptyMarkRange: o }) : s.setMark(i, e);
}, pd = (n2, e, t = {}) => ({ state: r, commands: s }) => {
  const o = $(n2, r.schema), i = $(e, r.schema), l = lt(r, o, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? s.setNode(i, a) : s.setNode(o, { ...a, ...t });
}, md = (n2, e = {}) => ({ state: t, commands: r }) => {
  const s = $(n2, t.schema);
  return lt(t, s, e) ? r.lift(s) : r.wrapIn(s, e);
}, gd = () => ({ state: n2, dispatch: e }) => {
  const t = n2.plugins;
  for (let r = 0; r < t.length; r += 1) {
    const s = t[r];
    let o;
    if (s.spec.isInputRules && (o = s.getState(n2))) {
      if (e) {
        const i = n2.tr, l = o.transform;
        for (let a = l.steps.length - 1; a >= 0; a -= 1) i.step(l.steps[a].invert(l.docs[a]));
        if (o.text) {
          const a = i.doc.resolve(o.from).marks();
          i.replaceWith(o.from, o.to, n2.schema.text(o.text, a));
        } else i.delete(o.from, o.to);
      }
      return true;
    }
  }
  return false;
}, yd = () => ({ tr: n2, dispatch: e }) => {
  const { selection: t } = n2, { empty: r, ranges: s } = t;
  return r || e && s.forEach((o) => {
    n2.removeMark(o.$from.pos, o.$to.pos);
  }), true;
}, bd = (n2, e = {}) => ({ tr: t, state: r, dispatch: s }) => {
  var o;
  const { extendEmptyMarkRange: i = false } = e, { selection: l } = t, a = Ne(n2, r.schema), { $from: c, empty: d, ranges: f } = l;
  if (!s) return true;
  if (d && i) {
    let { from: u, to: h } = l;
    const p = (o = c.marks().find((g) => g.type === a)) === null || o === void 0 ? void 0 : o.attrs, m = Xn(c, a, p);
    m && (u = m.from, h = m.to), t.removeMark(u, h, a);
  } else f.forEach((u) => {
    t.removeMark(u.$from.pos, u.$to.pos, a);
  });
  return t.removeStoredMark(a), true;
}, kd = (n2, e = {}) => ({ tr: t, state: r, dispatch: s }) => {
  let o = null, i = null;
  const l = qt(typeof n2 == "string" ? n2 : n2.name, r.schema);
  return l ? (l === "node" && (o = $(n2, r.schema)), l === "mark" && (i = Ne(n2, r.schema)), s && t.selection.ranges.forEach((a) => {
    const c = a.$from.pos, d = a.$to.pos;
    let f, u, h, p;
    t.selection.empty ? r.doc.nodesBetween(c, d, (m, g) => {
      o && o === m.type && (h = Math.max(g, c), p = Math.min(g + m.nodeSize, d), f = g, u = m);
    }) : r.doc.nodesBetween(c, d, (m, g) => {
      g < c && o && o === m.type && (h = Math.max(g, c), p = Math.min(g + m.nodeSize, d), f = g, u = m), g >= c && g <= d && (o && o === m.type && t.setNodeMarkup(g, void 0, { ...m.attrs, ...e }), i && m.marks.length && m.marks.forEach((y) => {
        if (i === y.type) {
          const x = Math.max(g, c), C = Math.min(g + m.nodeSize, d);
          t.addMark(x, C, i.create({ ...y.attrs, ...e }));
        }
      }));
    }), u && (f !== void 0 && t.setNodeMarkup(f, void 0, { ...u.attrs, ...e }), i && u.marks.length && u.marks.forEach((m) => {
      i === m.type && t.addMark(h, p, i.create({ ...m.attrs, ...e }));
    }));
  }), true) : false;
}, Sd = (n2, e = {}) => ({ state: t, dispatch: r }) => {
  const s = $(n2, t.schema);
  return Ba(s, e)(t, r);
}, xd = (n2, e = {}) => ({ state: t, dispatch: r }) => {
  const s = $(n2, t.schema);
  return $a(s, e)(t, r);
};
var Md = Object.freeze({ __proto__: null, blur: oc, clearContent: ic, clearNodes: lc, command: ac, createParagraphNear: cc, cut: dc, deleteCurrentNode: fc, deleteNode: uc, deleteRange: hc, deleteSelection: pc, enter: mc, exitCode: gc, extendMarkRange: yc, first: bc, focus: Sc, forEach: xc, insertContent: Mc, insertContentAt: Oc, joinBackward: Ec, joinDown: wc, joinForward: Dc, joinItemBackward: Ac, joinItemForward: Ic, joinTextblockBackward: Rc, joinTextblockForward: Pc, joinUp: Tc, keyboardShortcut: Bc, lift: $c, liftEmptyBlock: Fc, liftListItem: Vc, newlineInCode: zc, resetAttributes: Lc, scrollIntoView: Wc, selectAll: jc, selectNodeBackward: Kc, selectNodeForward: Hc, selectParentNode: Jc, selectTextblockEnd: qc, selectTextblockStart: _c, setContent: Uc, setMark: sd, setMeta: od, setNode: id, setNodeSelection: ld, setTextSelection: ad, sinkListItem: cd, splitBlock: dd, splitListItem: fd, toggleList: ud, toggleMark: hd, toggleNode: pd, toggleWrap: md, undoInputRule: gd, unsetAllMarks: yd, unsetMark: bd, updateAttributes: kd, wrapIn: Sd, wrapInList: xd });
const Cd = U.create({ name: "commands", addCommands() {
  return { ...Md };
} }), Nd = U.create({ name: "drop", addProseMirrorPlugins() {
  return [new ee({ key: new Me("tiptapDrop"), props: { handleDrop: (n2, e, t, r) => {
    this.editor.emit("drop", { editor: this.editor, event: e, slice: t, moved: r });
  } } })];
} }), Od = U.create({ name: "editable", addProseMirrorPlugins() {
  return [new ee({ key: new Me("editable"), props: { editable: () => this.editor.options.editable } })];
} }), Td = new Me("focusEvents"), wd = U.create({ name: "focusEvents", addProseMirrorPlugins() {
  const { editor: n2 } = this;
  return [new ee({ key: Td, props: { handleDOMEvents: { focus: (e, t) => {
    n2.isFocused = true;
    const r = n2.state.tr.setMeta("focus", { event: t }).setMeta("addToHistory", false);
    return e.dispatch(r), false;
  }, blur: (e, t) => {
    n2.isFocused = false;
    const r = n2.state.tr.setMeta("blur", { event: t }).setMeta("addToHistory", false);
    return e.dispatch(r), false;
  } } } })];
} }), Ed = U.create({ name: "keymap", addKeyboardShortcuts() {
  const n2 = () => this.editor.commands.first(({ commands: i }) => [() => i.undoInputRule(), () => i.command(({ tr: l }) => {
    const { selection: a, doc: c } = l, { empty: d, $anchor: f } = a, { pos: u, parent: h } = f, p = f.parent.isTextblock && u > 0 ? l.doc.resolve(u - 1) : f, m = p.parent.type.spec.isolating, g = f.pos - f.parentOffset, y = m && p.parent.childCount === 1 ? g === f.pos : w.atStart(c).from === u;
    return !d || !h.type.isTextblock || h.textContent.length || !y || y && f.parent.type.name === "paragraph" ? false : i.clearNodes();
  }), () => i.deleteSelection(), () => i.joinBackward(), () => i.selectNodeBackward()]), e = () => this.editor.commands.first(({ commands: i }) => [() => i.deleteSelection(), () => i.deleteCurrentNode(), () => i.joinForward(), () => i.selectNodeForward()]), r = { Enter: () => this.editor.commands.first(({ commands: i }) => [() => i.newlineInCode(), () => i.createParagraphNear(), () => i.liftEmptyBlock(), () => i.splitBlock()]), "Mod-Enter": () => this.editor.commands.exitCode(), Backspace: n2, "Mod-Backspace": n2, "Shift-Backspace": n2, Delete: e, "Mod-Delete": e, "Mod-a": () => this.editor.commands.selectAll() }, s = { ...r }, o = { ...r, "Ctrl-h": n2, "Alt-Backspace": n2, "Ctrl-d": e, "Ctrl-Alt-Backspace": e, "Alt-Delete": e, "Alt-d": e, "Ctrl-a": () => this.editor.commands.selectTextblockStart(), "Ctrl-e": () => this.editor.commands.selectTextblockEnd() };
  return ot() || Eo() ? o : s;
}, addProseMirrorPlugins() {
  return [new ee({ key: new Me("clearDocument"), appendTransaction: (n2, e, t) => {
    if (n2.some((m) => m.getMeta("composition"))) return;
    const r = n2.some((m) => m.docChanged) && !e.doc.eq(t.doc), s = n2.some((m) => m.getMeta("preventClearDocument"));
    if (!r || s) return;
    const { empty: o, from: i, to: l } = e.selection, a = w.atStart(e.doc).from, c = w.atEnd(e.doc).to;
    if (o || !(i === a && l === c) || !Qn(t.doc)) return;
    const u = t.tr, h = Wt({ state: t, transaction: u }), { commands: p } = new jt({ editor: this.editor, state: h });
    if (p.clearNodes(), !!u.steps.length) return u;
  } })];
} }), Dd = U.create({ name: "paste", addProseMirrorPlugins() {
  return [new ee({ key: new Me("tiptapPaste"), props: { handlePaste: (n2, e, t) => {
    this.editor.emit("paste", { editor: this.editor, event: e, slice: t });
  } } })];
} }), Ad = U.create({ name: "tabindex", addProseMirrorPlugins() {
  return [new ee({ key: new Me("tabindex"), props: { attributes: () => this.editor.isEditable ? { tabindex: "0" } : {} } })];
} });
class Te {
  get name() {
    return this.node.type.name;
  }
  constructor(e, t, r = false, s = null) {
    this.currentNode = null, this.actualDepth = null, this.isBlock = r, this.resolvedPos = e, this.editor = t, this.currentNode = s;
  }
  get node() {
    return this.currentNode || this.resolvedPos.node();
  }
  get element() {
    return this.editor.view.domAtPos(this.pos).node;
  }
  get depth() {
    var e;
    return (e = this.actualDepth) !== null && e !== void 0 ? e : this.resolvedPos.depth;
  }
  get pos() {
    return this.resolvedPos.pos;
  }
  get content() {
    return this.node.content;
  }
  set content(e) {
    let t = this.from, r = this.to;
    if (this.isBlock) {
      if (this.content.size === 0) {
        console.error(`You can\u2019t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);
        return;
      }
      t = this.from + 1, r = this.to - 1;
    }
    this.editor.commands.insertContentAt({ from: t, to: r }, e);
  }
  get attributes() {
    return this.node.attrs;
  }
  get textContent() {
    return this.node.textContent;
  }
  get size() {
    return this.node.nodeSize;
  }
  get from() {
    return this.isBlock ? this.pos : this.resolvedPos.start(this.resolvedPos.depth);
  }
  get range() {
    return { from: this.from, to: this.to };
  }
  get to() {
    return this.isBlock ? this.pos + this.size : this.resolvedPos.end(this.resolvedPos.depth) + (this.node.isText ? 0 : 1);
  }
  get parent() {
    if (this.depth === 0) return null;
    const e = this.resolvedPos.start(this.resolvedPos.depth - 1), t = this.resolvedPos.doc.resolve(e);
    return new Te(t, this.editor);
  }
  get before() {
    let e = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.from - 3)), new Te(e, this.editor);
  }
  get after() {
    let e = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.to + 3)), new Te(e, this.editor);
  }
  get children() {
    const e = [];
    return this.node.content.forEach((t, r) => {
      const s = t.isBlock && !t.isTextblock, o = t.isAtom && !t.isText, i = this.pos + r + (o ? 0 : 1);
      if (i < 0 || i > this.resolvedPos.doc.nodeSize - 2) return;
      const l = this.resolvedPos.doc.resolve(i);
      if (!s && l.depth <= this.depth) return;
      const a = new Te(l, this.editor, s, s ? t : null);
      s && (a.actualDepth = this.depth + 1), e.push(new Te(l, this.editor, s, s ? t : null));
    }), e;
  }
  get firstChild() {
    return this.children[0] || null;
  }
  get lastChild() {
    const e = this.children;
    return e[e.length - 1] || null;
  }
  closest(e, t = {}) {
    let r = null, s = this.parent;
    for (; s && !r; ) {
      if (s.node.type.name === e) if (Object.keys(t).length > 0) {
        const o = s.node.attrs, i = Object.keys(t);
        for (let l = 0; l < i.length; l += 1) {
          const a = i[l];
          if (o[a] !== t[a]) break;
        }
      } else r = s;
      s = s.parent;
    }
    return r;
  }
  querySelector(e, t = {}) {
    return this.querySelectorAll(e, t, true)[0] || null;
  }
  querySelectorAll(e, t = {}, r = false) {
    let s = [];
    if (!this.children || this.children.length === 0) return s;
    const o = Object.keys(t);
    return this.children.forEach((i) => {
      r && s.length > 0 || (i.node.type.name === e && o.every((a) => t[a] === i.node.attrs[a]) && s.push(i), !(r && s.length > 0) && (s = s.concat(i.querySelectorAll(e, t, r))));
    }), s;
  }
  setAttribute(e) {
    const { tr: t } = this.editor.state;
    t.setNodeMarkup(this.from, void 0, { ...this.node.attrs, ...e }), this.editor.view.dispatch(t);
  }
}
const Id = `.ProseMirror {
  position: relative;
}

.ProseMirror {
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  -webkit-font-variant-ligatures: none;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0; /* the above doesn't seem to work in Edge */
}

.ProseMirror [contenteditable="false"] {
  white-space: normal;
}

.ProseMirror [contenteditable="false"] [contenteditable="true"] {
  white-space: pre-wrap;
}

.ProseMirror pre {
  white-space: pre-wrap;
}

img.ProseMirror-separator {
  display: inline !important;
  border: none !important;
  margin: 0 !important;
  width: 0 !important;
  height: 0 !important;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
  margin: 0;
}

.ProseMirror-gapcursor:after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  border-top: 1px solid black;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}

.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}

.ProseMirror-hideselection * {
  caret-color: transparent;
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}

.tippy-box[data-animation=fade][data-state=hidden] {
  opacity: 0
}`;
function Rd(n2, e, t) {
  const r = document.querySelector("style[data-tiptap-style]");
  if (r !== null) return r;
  const s = document.createElement("style");
  return e && s.setAttribute("nonce", e), s.setAttribute("data-tiptap-style", ""), s.innerHTML = n2, document.getElementsByTagName("head")[0].appendChild(s), s;
}
class Qd extends Ka {
  constructor(e = {}) {
    super(), this.isFocused = false, this.isInitialized = false, this.extensionStorage = {}, this.options = { element: document.createElement("div"), content: "", injectCSS: true, injectNonce: void 0, extensions: [], autofocus: false, editable: true, editorProps: {}, parseOptions: {}, coreExtensionOptions: {}, enableInputRules: true, enablePasteRules: true, enableCoreExtensions: true, enableContentCheck: false, emitContentError: false, onBeforeCreate: () => null, onCreate: () => null, onUpdate: () => null, onSelectionUpdate: () => null, onTransaction: () => null, onFocus: () => null, onBlur: () => null, onDestroy: () => null, onContentError: ({ error: t }) => {
      throw t;
    }, onPaste: () => null, onDrop: () => null }, this.isCapturingTransaction = false, this.capturedTransaction = null, this.setOptions(e), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("contentError", this.options.onContentError), this.createView(), this.injectCSS(), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event: t, slice: r, moved: s }) => this.options.onDrop(t, r, s)), this.on("paste", ({ event: t, slice: r }) => this.options.onPaste(t, r)), window.setTimeout(() => {
      this.isDestroyed || (this.commands.focus(this.options.autofocus), this.emit("create", { editor: this }), this.isInitialized = true);
    }, 0);
  }
  get storage() {
    return this.extensionStorage;
  }
  get commands() {
    return this.commandManager.commands;
  }
  chain() {
    return this.commandManager.chain();
  }
  can() {
    return this.commandManager.can();
  }
  injectCSS() {
    this.options.injectCSS && document && (this.css = Rd(Id, this.options.injectNonce));
  }
  setOptions(e = {}) {
    this.options = { ...this.options, ...e }, !(!this.view || !this.state || this.isDestroyed) && (this.options.editorProps && this.view.setProps(this.options.editorProps), this.view.updateState(this.state));
  }
  setEditable(e, t = true) {
    this.setOptions({ editable: e }), t && this.emit("update", { editor: this, transaction: this.state.tr });
  }
  get isEditable() {
    return this.options.editable && this.view && this.view.editable;
  }
  get state() {
    return this.view.state;
  }
  registerPlugin(e, t) {
    const r = So(t) ? t(e, [...this.state.plugins]) : [...this.state.plugins, e], s = this.state.reconfigure({ plugins: r });
    return this.view.updateState(s), s;
  }
  unregisterPlugin(e) {
    if (this.isDestroyed) return;
    const t = this.state.plugins;
    let r = t;
    if ([].concat(e).forEach((o) => {
      const i = typeof o == "string" ? `${o}$` : o.key;
      r = r.filter((l) => !l.key.startsWith(i));
    }), t.length === r.length) return;
    const s = this.state.reconfigure({ plugins: r });
    return this.view.updateState(s), s;
  }
  createExtensionManager() {
    var e, t;
    const s = [...this.options.enableCoreExtensions ? [Od, sc.configure({ blockSeparator: (t = (e = this.options.coreExtensionOptions) === null || e === void 0 ? void 0 : e.clipboardTextSerializer) === null || t === void 0 ? void 0 : t.blockSeparator }), Cd, wd, Ed, Ad, Nd, Dd].filter((o) => typeof this.options.enableCoreExtensions == "object" ? this.options.enableCoreExtensions[o.name] !== false : true) : [], ...this.options.extensions].filter((o) => ["extension", "node", "mark"].includes(o?.type));
    this.extensionManager = new De(s, this);
  }
  createCommandManager() {
    this.commandManager = new jt({ editor: this });
  }
  createSchema() {
    this.schema = this.extensionManager.schema;
  }
  createView() {
    var e;
    let t;
    try {
      t = Tn(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: this.options.enableContentCheck });
    } catch (i) {
      if (!(i instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(i.message)) throw i;
      this.emit("contentError", { editor: this, error: i, disableCollaboration: () => {
        this.storage.collaboration && (this.storage.collaboration.isDisabled = true), this.options.extensions = this.options.extensions.filter((l) => l.name !== "collaboration"), this.createExtensionManager();
      } }), t = Tn(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: false });
    }
    const r = To(t, this.options.autofocus);
    this.view = new oo(this.options.element, { ...this.options.editorProps, attributes: { role: "textbox", ...(e = this.options.editorProps) === null || e === void 0 ? void 0 : e.attributes }, dispatchTransaction: this.dispatchTransaction.bind(this), state: ze.create({ doc: t, selection: r || void 0 }) });
    const s = this.state.reconfigure({ plugins: this.extensionManager.plugins });
    this.view.updateState(s), this.createNodeViews(), this.prependClass();
    const o = this.view.dom;
    o.editor = this;
  }
  createNodeViews() {
    this.view.isDestroyed || this.view.setProps({ nodeViews: this.extensionManager.nodeViews });
  }
  prependClass() {
    this.view.dom.className = `tiptap ${this.view.dom.className}`;
  }
  captureTransaction(e) {
    this.isCapturingTransaction = true, e(), this.isCapturingTransaction = false;
    const t = this.capturedTransaction;
    return this.capturedTransaction = null, t;
  }
  dispatchTransaction(e) {
    if (this.view.isDestroyed) return;
    if (this.isCapturingTransaction) {
      if (!this.capturedTransaction) {
        this.capturedTransaction = e;
        return;
      }
      e.steps.forEach((i) => {
        var l;
        return (l = this.capturedTransaction) === null || l === void 0 ? void 0 : l.step(i);
      });
      return;
    }
    const t = this.state.apply(e), r = !this.state.selection.eq(t.selection);
    this.emit("beforeTransaction", { editor: this, transaction: e, nextState: t }), this.view.updateState(t), this.emit("transaction", { editor: this, transaction: e }), r && this.emit("selectionUpdate", { editor: this, transaction: e });
    const s = e.getMeta("focus"), o = e.getMeta("blur");
    s && this.emit("focus", { editor: this, event: s.event, transaction: e }), o && this.emit("blur", { editor: this, event: o.event, transaction: e }), !(!e.docChanged || e.getMeta("preventUpdate")) && this.emit("update", { editor: this, transaction: e });
  }
  getAttributes(e) {
    return Qc(this.state, e);
  }
  isActive(e, t) {
    const r = typeof e == "string" ? e : null, s = typeof e == "string" ? t : e;
    return nd(this.state, r, s);
  }
  getJSON() {
    return this.state.doc.toJSON();
  }
  getHTML() {
    return Gn(this.state.doc.content, this.schema);
  }
  getText(e) {
    const { blockSeparator: t = `

`, textSerializers: r = {} } = e || {};
    return Xc(this.state.doc, { blockSeparator: t, textSerializers: { ...Co(this.schema), ...r } });
  }
  get isEmpty() {
    return Qn(this.state.doc);
  }
  getCharacterCount() {
    return console.warn('[tiptap warn]: "editor.getCharacterCount()" is deprecated. Please use "editor.storage.characterCount.characters()" instead.'), this.state.doc.content.size - 2;
  }
  destroy() {
    if (this.emit("destroy"), this.view) {
      const e = this.view.dom;
      e && e.editor && delete e.editor, this.view.destroy();
    }
    this.removeAllListeners();
  }
  get isDestroyed() {
    var e;
    return !(!((e = this.view) === null || e === void 0) && e.docView);
  }
  $node(e, t) {
    var r;
    return ((r = this.$doc) === null || r === void 0 ? void 0 : r.querySelector(e, t)) || null;
  }
  $nodes(e, t) {
    var r;
    return ((r = this.$doc) === null || r === void 0 ? void 0 : r.querySelectorAll(e, t)) || null;
  }
  $pos(e) {
    const t = this.state.doc.resolve(e);
    return new Te(t, this);
  }
  get $doc() {
    return this.$pos(0);
  }
}
function ef(n2) {
  return new Ht({ find: n2.find, handler: ({ state: e, range: t, match: r }) => {
    const s = T(n2.getAttributes, void 0, r);
    if (s === false || s === null) return null;
    const { tr: o } = e, i = r[r.length - 1], l = r[0];
    if (i) {
      const a = l.search(/\S/), c = t.from + l.indexOf(i), d = c + i.length;
      if (Ao(t.from, t.to, e.doc).filter((h) => h.mark.type.excluded.find((m) => m === n2.type && m !== h.mark.type)).filter((h) => h.to > c).length) return null;
      d < t.to && o.delete(d, t.to), c > t.from && o.delete(t.from + a, c);
      const u = t.from + a + i.length;
      o.addMark(t.from + a, u, n2.type.create(s || {})), o.removeStoredMark(n2.type);
    }
  } });
}
function tf(n2) {
  return new Ht({ find: n2.find, handler: ({ state: e, range: t, match: r }) => {
    const s = T(n2.getAttributes, void 0, r) || {}, { tr: o } = e, i = t.from;
    let l = t.to;
    const a = n2.type.create(s);
    if (r[1]) {
      const c = r[0].lastIndexOf(r[1]);
      let d = i + c;
      d > l ? d = l : l = d + r[1].length;
      const f = r[0][r[0].length - 1];
      o.insertText(f, i + r[0].length - 1), o.replaceWith(d, l, a);
    } else if (r[0]) {
      const c = n2.type.isInline ? i : i - 1;
      o.insert(c, n2.type.create(s)).delete(o.mapping.map(i), o.mapping.map(l));
    }
    o.scrollIntoView();
  } });
}
function nf(n2) {
  return new Ht({ find: n2.find, handler: ({ state: e, range: t, match: r }) => {
    const s = e.doc.resolve(t.from), o = T(n2.getAttributes, void 0, r) || {};
    if (!s.node(-1).canReplaceWith(s.index(-1), s.indexAfter(-1), n2.type)) return null;
    e.tr.delete(t.from, t.to).setBlockType(t.from, t.from, n2.type, o);
  } });
}
function rf(n2) {
  return new Ht({ find: n2.find, handler: ({ state: e, range: t, match: r, chain: s }) => {
    const o = T(n2.getAttributes, void 0, r) || {}, i = e.tr.delete(t.from, t.to), a = i.doc.resolve(t.from).blockRange(), c = a && Pn(a, n2.type, o);
    if (!c) return null;
    if (i.wrap(a, c), n2.keepMarks && n2.editor) {
      const { selection: f, storedMarks: u } = e, { splittableMarks: h } = n2.editor.extensionManager, p = u || f.$to.parentOffset && f.$from.marks();
      if (p) {
        const m = p.filter((g) => h.includes(g.type.name));
        i.ensureMarks(m);
      }
    }
    if (n2.keepAttributes) {
      const f = n2.type.name === "bulletList" || n2.type.name === "orderedList" ? "listItem" : "taskList";
      s().updateAttributes(f, o).run();
    }
    const d = i.doc.resolve(t.from - 1).nodeBefore;
    d && d.type === n2.type && xe(i.doc, t.from - 1) && (!n2.joinPredicate || n2.joinPredicate(r, d)) && i.join(t.from - 1);
  } });
}
class En {
  constructor(e = {}) {
    this.type = "node", this.name = "node", this.parent = null, this.child = null, this.config = { name: this.name, defaultOptions: {} }, this.config = { ...this.config, ...e }, this.name = this.config.name, e.defaultOptions && Object.keys(e.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`), this.options = this.config.defaultOptions, this.config.addOptions && (this.options = T(k(this, "addOptions", { name: this.name }))), this.storage = T(k(this, "addStorage", { name: this.name, options: this.options })) || {};
  }
  static create(e = {}) {
    return new En(e);
  }
  configure(e = {}) {
    const t = this.extend({ ...this.config, addOptions: () => Jt(this.options, e) });
    return t.name = this.name, t.parent = this.parent, t;
  }
  extend(e = {}) {
    const t = new En(e);
    return t.parent = this, this.child = t, t.name = e.name ? e.name : t.parent.name, e.defaultOptions && Object.keys(e.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${t.name}".`), t.options = T(k(t, "addOptions", { name: t.name })), t.storage = T(k(t, "addStorage", { name: t.name, options: t.options })), t;
  }
}
class sf {
  constructor(e, t, r) {
    this.isDragging = false, this.component = e, this.editor = t.editor, this.options = { stopEvent: null, ignoreMutation: null, ...r }, this.extension = t.extension, this.node = t.node, this.decorations = t.decorations, this.innerDecorations = t.innerDecorations, this.view = t.view, this.HTMLAttributes = t.HTMLAttributes, this.getPos = t.getPos, this.mount();
  }
  mount() {
  }
  get dom() {
    return this.editor.view.dom;
  }
  get contentDOM() {
    return null;
  }
  onDragStart(e) {
    var t, r, s, o, i, l, a;
    const { view: c } = this.editor, d = e.target, f = d.nodeType === 3 ? (t = d.parentElement) === null || t === void 0 ? void 0 : t.closest("[data-drag-handle]") : d.closest("[data-drag-handle]");
    if (!this.dom || !((r = this.contentDOM) === null || r === void 0) && r.contains(d) || !f) return;
    let u = 0, h = 0;
    if (this.dom !== f) {
      const x = this.dom.getBoundingClientRect(), C = f.getBoundingClientRect(), A = (s = e.offsetX) !== null && s !== void 0 ? s : (o = e.nativeEvent) === null || o === void 0 ? void 0 : o.offsetX, D = (i = e.offsetY) !== null && i !== void 0 ? i : (l = e.nativeEvent) === null || l === void 0 ? void 0 : l.offsetY;
      u = C.x - x.x + A, h = C.y - x.y + D;
    }
    const p = this.dom.cloneNode(true);
    (a = e.dataTransfer) === null || a === void 0 || a.setDragImage(p, u, h);
    const m = this.getPos();
    if (typeof m != "number") return;
    const g = M.create(c.state.doc, m), y = c.state.tr.setSelection(g);
    c.dispatch(y);
  }
  stopEvent(e) {
    var t;
    if (!this.dom) return false;
    if (typeof this.options.stopEvent == "function") return this.options.stopEvent({ event: e });
    const r = e.target;
    if (!(this.dom.contains(r) && !(!((t = this.contentDOM) === null || t === void 0) && t.contains(r)))) return false;
    const o = e.type.startsWith("drag"), i = e.type === "drop";
    if ((["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(r.tagName) || r.isContentEditable) && !i && !o) return true;
    const { isEditable: a } = this.editor, { isDragging: c } = this, d = !!this.node.type.spec.draggable, f = M.isSelectable(this.node), u = e.type === "copy", h = e.type === "paste", p = e.type === "cut", m = e.type === "mousedown";
    if (!d && f && o && e.target === this.dom && e.preventDefault(), d && o && !c && e.target === this.dom) return e.preventDefault(), false;
    if (d && a && !c && m) {
      const g = r.closest("[data-drag-handle]");
      g && (this.dom === g || this.dom.contains(g)) && (this.isDragging = true, document.addEventListener("dragend", () => {
        this.isDragging = false;
      }, { once: true }), document.addEventListener("drop", () => {
        this.isDragging = false;
      }, { once: true }), document.addEventListener("mouseup", () => {
        this.isDragging = false;
      }, { once: true }));
    }
    return !(c || i || u || h || p || m && f);
  }
  ignoreMutation(e) {
    return !this.dom || !this.contentDOM ? true : typeof this.options.ignoreMutation == "function" ? this.options.ignoreMutation({ mutation: e }) : this.node.isLeaf || this.node.isAtom ? true : e.type === "selection" || this.dom.contains(e.target) && e.type === "childList" && (ot() || On()) && this.editor.isFocused && [...Array.from(e.addedNodes), ...Array.from(e.removedNodes)].every((r) => r.isContentEditable) ? false : this.contentDOM === e.target && e.type === "attributes" ? true : !this.contentDOM.contains(e.target);
  }
  updateAttributes(e) {
    this.editor.commands.command(({ tr: t }) => {
      const r = this.getPos();
      return typeof r != "number" ? false : (t.setNodeMarkup(r, void 0, { ...this.node.attrs, ...e }), true);
    });
  }
  deleteNode() {
    const e = this.getPos();
    if (typeof e != "number") return;
    const t = e + this.node.nodeSize;
    this.editor.commands.deleteRange({ from: e, to: t });
  }
}
function of(n2) {
  return new Za({ find: n2.find, handler: ({ state: e, range: t, match: r, pasteEvent: s }) => {
    const o = T(n2.getAttributes, void 0, r, s);
    if (o === false || o === null) return null;
    const { tr: i } = e, l = r[r.length - 1], a = r[0];
    let c = t.to;
    if (l) {
      const d = a.search(/\S/), f = t.from + a.indexOf(l), u = f + l.length;
      if (Ao(t.from, t.to, e.doc).filter((p) => p.mark.type.excluded.find((g) => g === n2.type && g !== p.mark.type)).filter((p) => p.to > f).length) return null;
      u < t.to && i.delete(u, t.to), f > t.from && i.delete(t.from + d, f), c = t.from + d + l.length, i.addMark(t.from + d, c, n2.type.create(o || {})), i.removeStoredMark(n2.type);
    }
  } });
}
function lf(n2, e) {
  const { selection: t } = n2, { $from: r } = t;
  if (t instanceof M) {
    const o = r.index();
    return r.parent.canReplaceWith(o, o + 1, e);
  }
  let s = r.depth;
  for (; s >= 0; ) {
    const o = r.index(s);
    if (r.node(s).contentMatchAt(o).matchType(e)) return true;
    s -= 1;
  }
  return false;
}
const at = /* @__PURE__ */ new WeakMap(), Io = new ee({ state: { init: () => new We(), apply(n2, e) {
  if (!n2.getMeta("appendedTransaction")) return n2.mapping;
  const t = new We();
  return t.appendMapping(e), t.appendMapping(n2.mapping), t;
} } }), af = U.create({ name: "rangeMapping", addProseMirrorPlugins: () => [Io] });
function Ro(n2, e) {
  n2.off("transaction", e.listener), at.delete(n2);
}
function Pd(n2, e, t, { inclusive: r = false } = {}) {
  let s = at.get(n2);
  if (!s) {
    const o = /* @__PURE__ */ new Map(), i = { ranges: o, listener: ({ transaction: l }) => {
      if (n2.state.doc === l.before) return;
      const a = Io.getState(n2.state) ?? l.mapping;
      if (!a.maps.length) return;
      const c = n2.state.doc.content.size;
      for (const [d, f] of o) {
        if (f.range.from === f.range.to) {
          const m = a.mapResult(f.range.from, -1);
          m.deleted || m.pos > c ? o.delete(d) : f.range = { from: m.pos, to: m.pos };
          continue;
        }
        const u = f.inclusive ? -1 : 1, h = a.mapResult(f.range.from, u), p = a.mapResult(f.range.to, -u);
        h.deletedAcross || p.deletedAcross || h.pos >= p.pos || p.pos > c ? o.delete(d) : f.range = { from: h.pos, to: p.pos };
      }
      o.size || Ro(n2, i);
    } };
    s = i, at.set(n2, s), n2.on("transaction", s.listener);
  }
  s.ranges.set(e, { range: t, inclusive: r });
}
function Po(n2, e) {
  return at.get(n2)?.ranges.get(e)?.range;
}
function cf(n2, e) {
  const t = at.get(n2);
  !t?.ranges.delete(e) || t.ranges.size || Ro(n2, t);
}
function df(n2, e, t) {
  const r = Po(n2, e);
  return r ? ts(n2.state.doc, r, { contextChars: t }) : null;
}
function ff(n2, e, t, r) {
  const { doc: s } = n2.state, o = ss(s, t);
  if (o) return Pd(n2, e, o), t;
  const i = Po(n2, e);
  return i && Jo(s.slice(i.from, i.to).content, t.text) ? ts(s, i, { contextChars: r }) : null;
}
const vd = ({ color: n2, variant: e }) => e === "underline" ? `background-color: color-mix(in srgb, ${n2} 14%, transparent); text-decoration: underline; text-decoration-color: ${n2}; text-decoration-thickness: 2px; text-underline-offset: 3px; text-decoration-skip-ink: none` : `background-color: ${n2}`, an = new Me("panelHighlights"), uf = U.create({ name: "panelHighlights", addProseMirrorPlugins() {
  return [new ee({ key: an, state: { init: () => R.empty, apply(n2, e) {
    const t = n2.getMeta(an);
    return t ? R.create(n2.doc, t.flatMap((r) => {
      const s = r.range ?? oi(n2.doc, r.anchor);
      return s ? [X.inline(s.from, s.to, { style: vd(r), "data-panel-highlight": r.id })] : [];
    })) : e.map(n2.mapping, n2.doc);
  } }, props: { decorations: (n2) => an.getState(n2) } })];
} });
export { Vd as $, pe as A, Yc as B, _d as C, X as D, U as E, Yd as F, Ud as G, Ao as H, Qc as I, Qn as J, Oo as K, Zd as L, vt as M, En as N, Qd as O, Me as P, sf as Q, I as R, w as S, O as T, Nn as U, dt as V, uf as W, af as X, wt as Y, _o as Z, an as _, B as a, oi as a0, df as a1, ff as a2, ts as a3, Ae as a4, ss as a5, rs as a6, Ld as a7, jd as a8, Jd as a9, qd as aa, Jo as ab, dn as ac, ns as ad, Wd as ae, Hd as af, qo as ag, Qo as ah, Fd as ai, Kd as aj, ft as ak, zd as al, Tn as am, ne as b, Co as c, Se as d, ee as e, R as f, Gd as g, M as h, Pd as i, Po as j, Ma as k, of as l, Ha as m, ef as n, Ni as o, T as p, k as q, cf as r, We as s, nf as t, tf as u, lf as v, rf as w, Xd as x, Ii as y, Ss as z };
