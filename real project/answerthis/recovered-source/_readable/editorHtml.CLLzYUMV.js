import { f3 as St } from "./index.B4KJdnIm.js";
function d(s) {
  this.content = s;
}
d.prototype = { constructor: d, find: function(s) {
  for (var t = 0; t < this.content.length; t += 2) if (this.content[t] === s) return t;
  return -1;
}, get: function(s) {
  var t = this.find(s);
  return t == -1 ? void 0 : this.content[t + 1];
}, update: function(s, t, e) {
  var n = e && e != s ? this.remove(e) : this, i = n.find(s), r = n.content.slice();
  return i == -1 ? r.push(e || s, t) : (r[i + 1] = t, e && (r[i] = e)), new d(r);
}, remove: function(s) {
  var t = this.find(s);
  if (t == -1) return this;
  var e = this.content.slice();
  return e.splice(t, 2), new d(e);
}, addToStart: function(s, t) {
  return new d([s, t].concat(this.remove(s).content));
}, addToEnd: function(s, t) {
  var e = this.remove(s).content.slice();
  return e.push(s, t), new d(e);
}, addBefore: function(s, t, e) {
  var n = this.remove(t), i = n.content.slice(), r = n.find(s);
  return i.splice(r == -1 ? i.length : r, 0, t, e), new d(i);
}, forEach: function(s) {
  for (var t = 0; t < this.content.length; t += 2) s(this.content[t], this.content[t + 1]);
}, prepend: function(s) {
  return s = d.from(s), s.size ? new d(s.content.concat(this.subtract(s).content)) : this;
}, append: function(s) {
  return s = d.from(s), s.size ? new d(this.subtract(s).content.concat(s.content)) : this;
}, subtract: function(s) {
  var t = this;
  s = d.from(s);
  for (var e = 0; e < s.content.length; e += 2) t = t.remove(s.content[e]);
  return t;
}, toObject: function() {
  var s = {};
  return this.forEach(function(t, e) {
    s[t] = e;
  }), s;
}, get size() {
  return this.content.length >> 1;
} };
d.from = function(s) {
  if (s instanceof d) return s;
  var t = [];
  if (s) for (var e in s) t.push(e, s[e]);
  return new d(t);
};
function $(s, t, e) {
  for (let n = 0; ; n++) {
    if (n == s.childCount || n == t.childCount) return s.childCount == t.childCount ? null : e;
    let i = s.child(n), r = t.child(n);
    if (i == r) {
      e += i.nodeSize;
      continue;
    }
    if (!i.sameMarkup(r)) return e;
    if (i.isText && i.text != r.text) {
      let l = i.text, o = r.text, h = 0;
      for (; l[h] == o[h]; h++) e++;
      return h && h < l.length && h < o.length && nt(l.charCodeAt(h - 1)) && et(l.charCodeAt(h)) && e--, e;
    }
    if (i.content.size || r.content.size) {
      let l = $(i.content, r.content, e + 1);
      if (l != null) return l;
    }
    e += i.nodeSize;
  }
}
function tt(s, t, e, n) {
  for (let i = s.childCount, r = t.childCount; ; ) {
    if (i == 0 || r == 0) return i == r ? null : { a: e, b: n };
    let l = s.child(--i), o = t.child(--r), h = l.nodeSize;
    if (l == o) {
      e -= h, n -= h;
      continue;
    }
    if (!l.sameMarkup(o)) return { a: e, b: n };
    if (l.isText && l.text != o.text) {
      let a = l.text, c = o.text, u = a.length, g = c.length;
      for (; u > 0 && g > 0 && a[u - 1] == c[g - 1]; ) u--, g--, e--, n--;
      return u && g && u < a.length && nt(a.charCodeAt(u - 1)) && et(a.charCodeAt(u)) && (e++, n++), { a: e, b: n };
    }
    if (l.content.size || o.content.size) {
      let a = tt(l.content, o.content, e - 1, n - 1);
      if (a) return a;
    }
    e -= h, n -= h;
  }
}
function et(s) {
  return s >= 56320 && s < 57344;
}
function nt(s) {
  return s >= 55296 && s < 56320;
}
class f {
  constructor(t, e) {
    if (this.content = t, this.size = e || 0, e == null) for (let n = 0; n < t.length; n++) this.size += t[n].nodeSize;
  }
  nodesBetween(t, e, n, i = 0, r) {
    for (let l = 0, o = 0; o < e; l++) {
      let h = this.content[l], a = o + h.nodeSize;
      if (a > t && n(h, i + o, r || null, l) !== false && h.content.size) {
        let c = o + 1;
        h.nodesBetween(Math.max(0, t - c), Math.min(h.content.size, e - c), n, i + c);
      }
      o = a;
    }
  }
  descendants(t) {
    this.nodesBetween(0, this.size, t);
  }
  textBetween(t, e, n, i) {
    let r = "", l = true;
    return this.nodesBetween(t, e, (o, h) => {
      let a = o.isText ? o.text.slice(Math.max(t, h) - h, e - h) : o.isLeaf ? i ? typeof i == "function" ? i(o) : i : o.type.spec.leafText ? o.type.spec.leafText(o) : "" : "";
      o.isBlock && (o.isLeaf && a || o.isTextblock) && n && (l ? l = false : r += n), r += a;
    }, 0), r;
  }
  append(t) {
    if (!t.size) return this;
    if (!this.size) return t;
    let e = this.lastChild, n = t.firstChild, i = this.content.slice(), r = 0;
    for (e.isText && e.sameMarkup(n) && (i[i.length - 1] = e.withText(e.text + n.text), r = 1); r < t.content.length; r++) i.push(t.content[r]);
    return new f(i, this.size + t.size);
  }
  cut(t, e = this.size) {
    if (t == 0 && e == this.size) return this;
    let n = [], i = 0;
    if (e > t) for (let r = 0, l = 0; l < e; r++) {
      let o = this.content[r], h = l + o.nodeSize;
      h > t && ((l < t || h > e) && (o.isText ? o = o.cut(Math.max(0, t - l), Math.min(o.text.length, e - l)) : o = o.cut(Math.max(0, t - l - 1), Math.min(o.content.size, e - l - 1))), n.push(o), i += o.nodeSize), l = h;
    }
    return new f(n, i);
  }
  cutByIndex(t, e) {
    return t == e ? f.empty : t == 0 && e == this.content.length ? this : new f(this.content.slice(t, e));
  }
  replaceChild(t, e) {
    let n = this.content[t];
    if (n == e) return this;
    let i = this.content.slice(), r = this.size + e.nodeSize - n.nodeSize;
    return i[t] = e, new f(i, r);
  }
  addToStart(t) {
    return new f([t].concat(this.content), this.size + t.nodeSize);
  }
  addToEnd(t) {
    return new f(this.content.concat(t), this.size + t.nodeSize);
  }
  eq(t) {
    if (this.content.length != t.content.length) return false;
    for (let e = 0; e < this.content.length; e++) if (!this.content[e].eq(t.content[e])) return false;
    return true;
  }
  get firstChild() {
    return this.content.length ? this.content[0] : null;
  }
  get lastChild() {
    return this.content.length ? this.content[this.content.length - 1] : null;
  }
  get childCount() {
    return this.content.length;
  }
  child(t) {
    let e = this.content[t];
    if (!e) throw new RangeError("Index " + t + " out of range for " + this);
    return e;
  }
  maybeChild(t) {
    return this.content[t] || null;
  }
  forEach(t) {
    for (let e = 0, n = 0; e < this.content.length; e++) {
      let i = this.content[e];
      t(i, n, e), n += i.nodeSize;
    }
  }
  findDiffStart(t, e = 0) {
    return $(this, t, e);
  }
  findDiffEnd(t, e = this.size, n = t.size) {
    return tt(this, t, e, n);
  }
  findIndex(t) {
    if (t == 0) return O(0, t);
    if (t == this.size) return O(this.content.length, t);
    if (t > this.size || t < 0) throw new RangeError(`Position ${t} outside of fragment (${this})`);
    for (let e = 0, n = 0; ; e++) {
      let i = this.child(e), r = n + i.nodeSize;
      if (r >= t) return r == t ? O(e + 1, r) : O(e, n);
      n = r;
    }
  }
  toString() {
    return "<" + this.toStringInner() + ">";
  }
  toStringInner() {
    return this.content.join(", ");
  }
  toJSON() {
    return this.content.length ? this.content.map((t) => t.toJSON()) : null;
  }
  static fromJSON(t, e) {
    if (!e) return f.empty;
    if (!Array.isArray(e)) throw new RangeError("Invalid input for Fragment.fromJSON");
    return f.fromArray(e.map(t.nodeFromJSON));
  }
  static fromArray(t) {
    if (!t.length) return f.empty;
    let e, n = 0;
    for (let i = 0; i < t.length; i++) {
      let r = t[i];
      n += r.nodeSize, i && r.isText && t[i - 1].sameMarkup(r) ? (e || (e = t.slice(0, i)), e[e.length - 1] = r.withText(e[e.length - 1].text + r.text)) : e && e.push(r);
    }
    return new f(e || t, n);
  }
  static from(t) {
    if (!t) return f.empty;
    if (t instanceof f) return t;
    if (Array.isArray(t)) return this.fromArray(t);
    if (t.attrs) return new f([t], t.nodeSize);
    throw new RangeError("Can not convert " + t + " to a Fragment" + (t.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
f.empty = new f([], 0);
const D = { index: 0, offset: 0 };
function O(s, t) {
  return D.index = s, D.offset = t, D;
}
function N(s, t) {
  if (s === t) return true;
  if (!(s && typeof s == "object") || !(t && typeof t == "object")) return false;
  let e = Array.isArray(s);
  if (Array.isArray(t) != e) return false;
  if (e) {
    if (s.length != t.length) return false;
    for (let n = 0; n < s.length; n++) if (!N(s[n], t[n])) return false;
  } else {
    for (let n in s) if (!(n in t) || !N(s[n], t[n])) return false;
    for (let n in t) if (!(n in s)) return false;
  }
  return true;
}
class p {
  constructor(t, e) {
    this.type = t, this.attrs = e;
  }
  addToSet(t) {
    let e, n = false;
    for (let i = 0; i < t.length; i++) {
      let r = t[i];
      if (this.eq(r)) return t;
      if (this.type.excludes(r.type)) e || (e = t.slice(0, i));
      else {
        if (r.type.excludes(this.type)) return t;
        !n && r.type.rank > this.type.rank && (e || (e = t.slice(0, i)), e.push(this), n = true), e && e.push(r);
      }
    }
    return e || (e = t.slice()), n || e.push(this), e;
  }
  removeFromSet(t) {
    for (let e = 0; e < t.length; e++) if (this.eq(t[e])) return t.slice(0, e).concat(t.slice(e + 1));
    return t;
  }
  isInSet(t) {
    for (let e = 0; e < t.length; e++) if (this.eq(t[e])) return true;
    return false;
  }
  eq(t) {
    return this == t || this.type == t.type && N(this.attrs, t.attrs);
  }
  toJSON() {
    let t = { type: this.type.name };
    for (let e in this.attrs) {
      t.attrs = this.attrs;
      break;
    }
    return t;
  }
  static fromJSON(t, e) {
    if (!e) throw new RangeError("Invalid input for Mark.fromJSON");
    let n = t.marks[e.type];
    if (!n) throw new RangeError(`There is no mark type ${e.type} in this schema`);
    let i = n.create(e.attrs);
    return n.checkAttrs(i.attrs), i;
  }
  static sameSet(t, e) {
    if (t == e) return true;
    if (t.length != e.length) return false;
    for (let n = 0; n < t.length; n++) if (!t[n].eq(e[n])) return false;
    return true;
  }
  static setFrom(t) {
    if (!t || Array.isArray(t) && t.length == 0) return p.none;
    if (t instanceof p) return [t];
    let e = t.slice();
    return e.sort((n, i) => n.type.rank - i.type.rank), e;
  }
}
p.none = [];
class A extends Error {
}
class x {
  constructor(t, e, n) {
    this.content = t, this.openStart = e, this.openEnd = n;
  }
  get size() {
    return this.content.size - this.openStart - this.openEnd;
  }
  insertAt(t, e) {
    let n = rt(this.content, t + this.openStart, e, this.openStart + 1, this.openEnd + 1);
    return n && new x(n, this.openStart, this.openEnd);
  }
  removeBetween(t, e) {
    return new x(it(this.content, t + this.openStart, e + this.openStart), this.openStart, this.openEnd);
  }
  eq(t) {
    return this.content.eq(t.content) && this.openStart == t.openStart && this.openEnd == t.openEnd;
  }
  toString() {
    return this.content + "(" + this.openStart + "," + this.openEnd + ")";
  }
  toJSON() {
    if (!this.content.size) return null;
    let t = { content: this.content.toJSON() };
    return this.openStart > 0 && (t.openStart = this.openStart), this.openEnd > 0 && (t.openEnd = this.openEnd), t;
  }
  static fromJSON(t, e) {
    if (!e) return x.empty;
    let n = e.openStart || 0, i = e.openEnd || 0;
    if (typeof n != "number" || typeof i != "number") throw new RangeError("Invalid input for Slice.fromJSON");
    return new x(f.fromJSON(t, e.content), n, i);
  }
  static maxOpen(t, e = true) {
    let n = 0, i = 0;
    for (let r = t.firstChild; r && !r.isLeaf && (e || !r.type.spec.isolating); r = r.firstChild) n++;
    for (let r = t.lastChild; r && !r.isLeaf && (e || !r.type.spec.isolating); r = r.lastChild) i++;
    return new x(t, n, i);
  }
}
x.empty = new x(f.empty, 0, 0);
function it(s, t, e) {
  let { index: n, offset: i } = s.findIndex(t), r = s.maybeChild(n), { index: l, offset: o } = s.findIndex(e);
  if (i == t || r.isText) {
    if (o != e && !s.child(l).isText) throw new RangeError("Removing non-flat range");
    return s.cut(0, t).append(s.cut(e));
  }
  if (n != l) throw new RangeError("Removing non-flat range");
  return s.replaceChild(n, r.copy(it(r.content, t - i - 1, e - i - 1)));
}
function rt(s, t, e, n, i, r) {
  let { index: l, offset: o } = s.findIndex(t), h = s.maybeChild(l);
  if (o == t || h.isText) return r && n <= 0 && i <= 0 && !r.canReplace(l, l, e) ? null : s.cut(0, t).append(e).append(s.cut(t));
  let a = rt(h.content, t - o - 1, e, l == 0 ? n - 1 : 0, l == s.childCount - 1 ? i - 1 : 0, h);
  return a && s.replaceChild(l, h.copy(a));
}
function Et(s, t, e) {
  if (e.openStart > s.depth) throw new A("Inserted content deeper than insertion position");
  if (s.depth - e.openStart != t.depth - e.openEnd) throw new A("Inconsistent open depths");
  return st(s, t, e, 0);
}
function st(s, t, e, n) {
  let i = s.index(n), r = s.node(n);
  if (i == t.index(n) && n < s.depth - e.openStart) {
    let l = st(s, t, e, n + 1);
    return r.copy(r.content.replaceChild(i, l));
  } else if (e.content.size) if (!e.openStart && !e.openEnd && s.depth == n && t.depth == n) {
    let l = s.parent, o = l.content;
    return m(l, o.cut(0, s.parentOffset).append(e.content).append(o.cut(t.parentOffset)));
  } else {
    let { start: l, end: o } = Tt(e, s);
    return m(r, ot(s, l, o, t, n));
  }
  else return m(r, R(s, t, n));
}
function lt(s, t) {
  if (!t.type.compatibleContent(s.type)) throw new A("Cannot join " + t.type.name + " onto " + s.type.name);
}
function B(s, t, e) {
  let n = s.node(e);
  return lt(n, t.node(e)), n;
}
function y(s, t) {
  let e = t.length - 1;
  e >= 0 && s.isText && s.sameMarkup(t[e]) ? t[e] = s.withText(t[e].text + s.text) : t.push(s);
}
function S(s, t, e, n) {
  let i = (t || s).node(e), r = 0, l = t ? t.index(e) : i.childCount;
  s && (r = s.index(e), s.depth > e ? r++ : s.textOffset && (y(s.nodeAfter, n), r++));
  for (let o = r; o < l; o++) y(i.child(o), n);
  t && t.depth == e && t.textOffset && y(t.nodeBefore, n);
}
function m(s, t) {
  if (!s.type.validContent(t)) throw new A("Invalid content for node " + s.type.name);
  return s.copy(t);
}
function ot(s, t, e, n, i) {
  let r = s.depth > i && B(s, t, i + 1), l = n.depth > i && B(e, n, i + 1), o = [];
  return S(null, s, i, o), r && l && t.index(i) == e.index(i) ? (lt(r, l), y(m(r, ot(s, t, e, n, i + 1)), o)) : (r && y(m(r, R(s, t, i + 1)), o), S(t, e, i, o), l && y(m(l, R(e, n, i + 1)), o)), S(n, null, i, o), new f(o);
}
function R(s, t, e) {
  let n = [];
  if (S(null, s, e, n), s.depth > e) {
    let i = B(s, t, e + 1);
    y(m(i, R(s, t, e + 1)), n);
  }
  return S(t, null, e, n), new f(n);
}
function Tt(s, t) {
  let e = t.depth - s.openStart, i = t.node(e).copy(s.content);
  for (let r = e - 1; r >= 0; r--) i = t.node(r).copy(f.from(i));
  return { start: i.resolveNoCache(s.openStart + e), end: i.resolveNoCache(i.content.size - s.openEnd - e) };
}
class T {
  constructor(t, e, n) {
    this.pos = t, this.path = e, this.parentOffset = n, this.depth = e.length / 3 - 1;
  }
  resolveDepth(t) {
    return t == null ? this.depth : t < 0 ? this.depth + t : t;
  }
  get parent() {
    return this.node(this.depth);
  }
  get doc() {
    return this.node(0);
  }
  node(t) {
    return this.path[this.resolveDepth(t) * 3];
  }
  index(t) {
    return this.path[this.resolveDepth(t) * 3 + 1];
  }
  indexAfter(t) {
    return t = this.resolveDepth(t), this.index(t) + (t == this.depth && !this.textOffset ? 0 : 1);
  }
  start(t) {
    return t = this.resolveDepth(t), t == 0 ? 0 : this.path[t * 3 - 1] + 1;
  }
  end(t) {
    return t = this.resolveDepth(t), this.start(t) + this.node(t).content.size;
  }
  before(t) {
    if (t = this.resolveDepth(t), !t) throw new RangeError("There is no position before the top-level node");
    return t == this.depth + 1 ? this.pos : this.path[t * 3 - 1];
  }
  after(t) {
    if (t = this.resolveDepth(t), !t) throw new RangeError("There is no position after the top-level node");
    return t == this.depth + 1 ? this.pos : this.path[t * 3 - 1] + this.path[t * 3].nodeSize;
  }
  get textOffset() {
    return this.pos - this.path[this.path.length - 1];
  }
  get nodeAfter() {
    let t = this.parent, e = this.index(this.depth);
    if (e == t.childCount) return null;
    let n = this.pos - this.path[this.path.length - 1], i = t.child(e);
    return n ? t.child(e).cut(n) : i;
  }
  get nodeBefore() {
    let t = this.index(this.depth), e = this.pos - this.path[this.path.length - 1];
    return e ? this.parent.child(t).cut(0, e) : t == 0 ? null : this.parent.child(t - 1);
  }
  posAtIndex(t, e) {
    e = this.resolveDepth(e);
    let n = this.path[e * 3], i = e == 0 ? 0 : this.path[e * 3 - 1] + 1;
    for (let r = 0; r < t; r++) i += n.child(r).nodeSize;
    return i;
  }
  marks() {
    let t = this.parent, e = this.index();
    if (t.content.size == 0) return p.none;
    if (this.textOffset) return t.child(e).marks;
    let n = t.maybeChild(e - 1), i = t.maybeChild(e);
    if (!n) {
      let o = n;
      n = i, i = o;
    }
    let r = n.marks;
    for (var l = 0; l < r.length; l++) r[l].type.spec.inclusive === false && (!i || !r[l].isInSet(i.marks)) && (r = r[l--].removeFromSet(r));
    return r;
  }
  marksAcross(t) {
    let e = this.parent.maybeChild(this.index());
    if (!e || !e.isInline) return null;
    let n = e.marks, i = t.parent.maybeChild(t.index());
    for (var r = 0; r < n.length; r++) n[r].type.spec.inclusive === false && (!i || !n[r].isInSet(i.marks)) && (n = n[r--].removeFromSet(n));
    return n;
  }
  sharedDepth(t) {
    for (let e = this.depth; e > 0; e--) if (this.start(e) <= t && this.end(e) >= t) return e;
    return 0;
  }
  blockRange(t = this, e) {
    if (t.pos < this.pos) return t.blockRange(this);
    for (let n = this.depth - (this.parent.inlineContent || this.pos == t.pos ? 1 : 0); n >= 0; n--) if (t.pos <= this.end(n) && (!e || e(this.node(n)))) return new bt(this, t, n);
    return null;
  }
  sameParent(t) {
    return this.pos - this.parentOffset == t.pos - t.parentOffset;
  }
  max(t) {
    return t.pos > this.pos ? t : this;
  }
  min(t) {
    return t.pos < this.pos ? t : this;
  }
  toString() {
    let t = "";
    for (let e = 1; e <= this.depth; e++) t += (t ? "/" : "") + this.node(e).type.name + "_" + this.index(e - 1);
    return t + ":" + this.parentOffset;
  }
  static resolve(t, e) {
    if (!(e >= 0 && e <= t.content.size)) throw new RangeError("Position " + e + " out of range");
    let n = [], i = 0, r = e;
    for (let l = t; ; ) {
      let { index: o, offset: h } = l.content.findIndex(r), a = r - h;
      if (n.push(l, o, i + h), !a || (l = l.child(o), l.isText)) break;
      r = a - 1, i += h + 1;
    }
    return new T(e, n, r);
  }
  static resolveCached(t, e) {
    let n = H.get(t);
    if (n) for (let r = 0; r < n.elts.length; r++) {
      let l = n.elts[r];
      if (l.pos == e) return l;
    }
    else H.set(t, n = new Ct());
    let i = n.elts[n.i] = T.resolve(t, e);
    return n.i = (n.i + 1) % Ot, i;
  }
}
class Ct {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Ot = 12, H = /* @__PURE__ */ new WeakMap();
class bt {
  constructor(t, e, n) {
    this.$from = t, this.$to = e, this.depth = n;
  }
  get start() {
    return this.$from.before(this.depth + 1);
  }
  get end() {
    return this.$to.after(this.depth + 1);
  }
  get parent() {
    return this.$from.node(this.depth);
  }
  get startIndex() {
    return this.$from.index(this.depth);
  }
  get endIndex() {
    return this.$to.indexAfter(this.depth);
  }
}
const Mt = /* @__PURE__ */ Object.create(null);
let k = class P {
  constructor(t, e, n, i = p.none) {
    this.type = t, this.attrs = e, this.marks = i, this.content = n || f.empty;
  }
  get children() {
    return this.content.content;
  }
  get nodeSize() {
    return this.isLeaf ? 1 : 2 + this.content.size;
  }
  get childCount() {
    return this.content.childCount;
  }
  child(t) {
    return this.content.child(t);
  }
  maybeChild(t) {
    return this.content.maybeChild(t);
  }
  forEach(t) {
    this.content.forEach(t);
  }
  nodesBetween(t, e, n, i = 0) {
    this.content.nodesBetween(t, e, n, i, this);
  }
  descendants(t) {
    this.nodesBetween(0, this.content.size, t);
  }
  get textContent() {
    return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
  }
  textBetween(t, e, n, i) {
    return this.content.textBetween(t, e, n, i);
  }
  get firstChild() {
    return this.content.firstChild;
  }
  get lastChild() {
    return this.content.lastChild;
  }
  eq(t) {
    return this == t || this.sameMarkup(t) && this.content.eq(t.content);
  }
  sameMarkup(t) {
    return this.hasMarkup(t.type, t.attrs, t.marks);
  }
  hasMarkup(t, e, n) {
    return this.type == t && N(this.attrs, e || t.defaultAttrs || Mt) && p.sameSet(this.marks, n || p.none);
  }
  copy(t = null) {
    return t == this.content ? this : new P(this.type, this.attrs, t, this.marks);
  }
  mark(t) {
    return t == this.marks ? this : new P(this.type, this.attrs, this.content, t);
  }
  cut(t, e = this.content.size) {
    return t == 0 && e == this.content.size ? this : this.copy(this.content.cut(t, e));
  }
  slice(t, e = this.content.size, n = false) {
    if (t == e) return x.empty;
    let i = this.resolve(t), r = this.resolve(e), l = n ? 0 : i.sharedDepth(e), o = i.start(l), a = i.node(l).content.cut(i.pos - o, r.pos - o);
    return new x(a, i.depth - l, r.depth - l);
  }
  replace(t, e, n) {
    return Et(this.resolve(t), this.resolve(e), n);
  }
  nodeAt(t) {
    for (let e = this; ; ) {
      let { index: n, offset: i } = e.content.findIndex(t);
      if (e = e.maybeChild(n), !e) return null;
      if (i == t || e.isText) return e;
      t -= i + 1;
    }
  }
  childAfter(t) {
    let { index: e, offset: n } = this.content.findIndex(t);
    return { node: this.content.maybeChild(e), index: e, offset: n };
  }
  childBefore(t) {
    if (t == 0) return { node: null, index: 0, offset: 0 };
    let { index: e, offset: n } = this.content.findIndex(t);
    if (n < t) return { node: this.content.child(e), index: e, offset: n };
    let i = this.content.child(e - 1);
    return { node: i, index: e - 1, offset: n - i.nodeSize };
  }
  resolve(t) {
    return T.resolveCached(this, t);
  }
  resolveNoCache(t) {
    return T.resolve(this, t);
  }
  rangeHasMark(t, e, n) {
    let i = false;
    return e > t && this.nodesBetween(t, e, (r) => (n.isInSet(r.marks) && (i = true), !i)), i;
  }
  get isBlock() {
    return this.type.isBlock;
  }
  get isTextblock() {
    return this.type.isTextblock;
  }
  get inlineContent() {
    return this.type.inlineContent;
  }
  get isInline() {
    return this.type.isInline;
  }
  get isText() {
    return this.type.isText;
  }
  get isLeaf() {
    return this.type.isLeaf;
  }
  get isAtom() {
    return this.type.isAtom;
  }
  toString() {
    if (this.type.spec.toDebugString) return this.type.spec.toDebugString(this);
    let t = this.type.name;
    return this.content.size && (t += "(" + this.content.toStringInner() + ")"), ht(this.marks, t);
  }
  contentMatchAt(t) {
    let e = this.type.contentMatch.matchFragment(this.content, 0, t);
    if (!e) throw new Error("Called contentMatchAt on a node with invalid content");
    return e;
  }
  canReplace(t, e, n = f.empty, i = 0, r = n.childCount) {
    let l = this.contentMatchAt(t).matchFragment(n, i, r), o = l && l.matchFragment(this.content, e);
    if (!o || !o.validEnd) return false;
    for (let h = i; h < r; h++) if (!this.type.allowsMarks(n.child(h).marks)) return false;
    return true;
  }
  canReplaceWith(t, e, n, i) {
    if (i && !this.type.allowsMarks(i)) return false;
    let r = this.contentMatchAt(t).matchType(n), l = r && r.matchFragment(this.content, e);
    return l ? l.validEnd : false;
  }
  canAppend(t) {
    return t.content.size ? this.canReplace(this.childCount, this.childCount, t.content) : this.type.compatibleContent(t.type);
  }
  check() {
    this.type.checkContent(this.content), this.type.checkAttrs(this.attrs);
    let t = p.none;
    for (let e = 0; e < this.marks.length; e++) {
      let n = this.marks[e];
      n.type.checkAttrs(n.attrs), t = n.addToSet(t);
    }
    if (!p.sameSet(t, this.marks)) throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((e) => e.type.name)}`);
    this.content.forEach((e) => e.check());
  }
  toJSON() {
    let t = { type: this.type.name };
    for (let e in this.attrs) {
      t.attrs = this.attrs;
      break;
    }
    return this.content.size && (t.content = this.content.toJSON()), this.marks.length && (t.marks = this.marks.map((e) => e.toJSON())), t;
  }
  static fromJSON(t, e) {
    if (!e) throw new RangeError("Invalid input for Node.fromJSON");
    let n;
    if (e.marks) {
      if (!Array.isArray(e.marks)) throw new RangeError("Invalid mark data for Node.fromJSON");
      n = e.marks.map(t.markFromJSON);
    }
    if (e.type == "text") {
      if (typeof e.text != "string") throw new RangeError("Invalid text node in JSON");
      return t.text(e.text, n);
    }
    let i = f.fromJSON(t, e.content), r = t.nodeType(e.type).create(e.attrs, i, n);
    return r.type.checkAttrs(r.attrs), r;
  }
};
k.prototype.text = void 0;
class z extends k {
  constructor(t, e, n, i) {
    if (super(t, e, null, i), !n) throw new RangeError("Empty text nodes are not allowed");
    this.text = n;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : ht(this.marks, JSON.stringify(this.text));
  }
  get textContent() {
    return this.text;
  }
  textBetween(t, e) {
    return this.text.slice(t, e);
  }
  get nodeSize() {
    return this.text.length;
  }
  mark(t) {
    return t == this.marks ? this : new z(this.type, this.attrs, this.text, t);
  }
  withText(t) {
    return t == this.text ? this : new z(this.type, this.attrs, t, this.marks);
  }
  cut(t = 0, e = this.text.length) {
    return t == 0 && e == this.text.length ? this : this.withText(this.text.slice(t, e));
  }
  eq(t) {
    return this.sameMarkup(t) && this.text == t.text;
  }
  toJSON() {
    let t = super.toJSON();
    return t.text = this.text, t;
  }
}
function ht(s, t) {
  for (let e = s.length - 1; e >= 0; e--) t = s[e].type.name + "(" + t + ")";
  return t;
}
class w {
  constructor(t) {
    this.validEnd = t, this.next = [], this.wrapCache = [];
  }
  static parse(t, e) {
    let n = new vt(t, e);
    if (n.next == null) return w.empty;
    let i = at(n);
    n.next && n.err("Unexpected trailing text");
    let r = Bt(Dt(i));
    return Pt(r, n), r;
  }
  matchType(t) {
    for (let e = 0; e < this.next.length; e++) if (this.next[e].type == t) return this.next[e].next;
    return null;
  }
  matchFragment(t, e = 0, n = t.childCount) {
    let i = this;
    for (let r = e; i && r < n; r++) i = i.matchType(t.child(r).type);
    return i;
  }
  get inlineContent() {
    return this.next.length != 0 && this.next[0].type.isInline;
  }
  get defaultType() {
    for (let t = 0; t < this.next.length; t++) {
      let { type: e } = this.next[t];
      if (!(e.isText || e.hasRequiredAttrs())) return e;
    }
    return null;
  }
  compatible(t) {
    for (let e = 0; e < this.next.length; e++) for (let n = 0; n < t.next.length; n++) if (this.next[e].type == t.next[n].type) return true;
    return false;
  }
  fillBefore(t, e = false, n = 0) {
    let i = [this];
    function r(l, o) {
      let h = l.matchFragment(t, n);
      if (h && (!e || h.validEnd)) return f.from(o.map((a) => a.createAndFill()));
      for (let a = 0; a < l.next.length; a++) {
        let { type: c, next: u } = l.next[a];
        if (!(c.isText || c.hasRequiredAttrs()) && i.indexOf(u) == -1) {
          i.push(u);
          let g = r(u, o.concat(c));
          if (g) return g;
        }
      }
      return null;
    }
    return r(this, []);
  }
  findWrapping(t) {
    for (let n = 0; n < this.wrapCache.length; n += 2) if (this.wrapCache[n] == t) return this.wrapCache[n + 1];
    let e = this.computeWrapping(t);
    return this.wrapCache.push(t, e), e;
  }
  computeWrapping(t) {
    let e = /* @__PURE__ */ Object.create(null), n = [{ match: this, type: null, via: null }];
    for (; n.length; ) {
      let i = n.shift(), r = i.match;
      if (r.matchType(t)) {
        let l = [];
        for (let o = i; o.type; o = o.via) l.push(o.type);
        return l.reverse();
      }
      for (let l = 0; l < r.next.length; l++) {
        let { type: o, next: h } = r.next[l];
        !o.isLeaf && !o.hasRequiredAttrs() && !(o.name in e) && (!i.type || h.validEnd) && (n.push({ match: o.contentMatch, type: o, via: i }), e[o.name] = true);
      }
    }
    return null;
  }
  get edgeCount() {
    return this.next.length;
  }
  edge(t) {
    if (t >= this.next.length) throw new RangeError(`There's no ${t}th edge in this content match`);
    return this.next[t];
  }
  toString() {
    let t = [];
    function e(n) {
      t.push(n);
      for (let i = 0; i < n.next.length; i++) t.indexOf(n.next[i].next) == -1 && e(n.next[i].next);
    }
    return e(this), t.map((n, i) => {
      let r = i + (n.validEnd ? "*" : " ") + " ";
      for (let l = 0; l < n.next.length; l++) r += (l ? ", " : "") + n.next[l].type.name + "->" + t.indexOf(n.next[l].next);
      return r;
    }).join(`
`);
  }
}
w.empty = new w(true);
class vt {
  constructor(t, e) {
    this.string = t, this.nodeTypes = e, this.inline = null, this.pos = 0, this.tokens = t.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
  }
  get next() {
    return this.tokens[this.pos];
  }
  eat(t) {
    return this.next == t && (this.pos++ || true);
  }
  err(t) {
    throw new SyntaxError(t + " (in content expression '" + this.string + "')");
  }
}
function at(s) {
  let t = [];
  do
    t.push(Nt(s));
  while (s.eat("|"));
  return t.length == 1 ? t[0] : { type: "choice", exprs: t };
}
function Nt(s) {
  let t = [];
  do
    t.push(At(s));
  while (s.next && s.next != ")" && s.next != "|");
  return t.length == 1 ? t[0] : { type: "seq", exprs: t };
}
function At(s) {
  let t = It(s);
  for (; ; ) if (s.eat("+")) t = { type: "plus", expr: t };
  else if (s.eat("*")) t = { type: "star", expr: t };
  else if (s.eat("?")) t = { type: "opt", expr: t };
  else if (s.eat("{")) t = Rt(s, t);
  else break;
  return t;
}
function j(s) {
  /\D/.test(s.next) && s.err("Expected number, got '" + s.next + "'");
  let t = Number(s.next);
  return s.pos++, t;
}
function Rt(s, t) {
  let e = j(s), n = e;
  return s.eat(",") && (s.next != "}" ? n = j(s) : n = -1), s.eat("}") || s.err("Unclosed braced range"), { type: "range", min: e, max: n, expr: t };
}
function zt(s, t) {
  let e = s.nodeTypes, n = e[t];
  if (n) return [n];
  let i = [];
  for (let r in e) {
    let l = e[r];
    l.isInGroup(t) && i.push(l);
  }
  return i.length == 0 && s.err("No node type or group '" + t + "' found"), i;
}
function It(s) {
  if (s.eat("(")) {
    let t = at(s);
    return s.eat(")") || s.err("Missing closing paren"), t;
  } else if (/\W/.test(s.next)) s.err("Unexpected token '" + s.next + "'");
  else {
    let t = zt(s, s.next).map((e) => (s.inline == null ? s.inline = e.isInline : s.inline != e.isInline && s.err("Mixing inline and block content"), { type: "name", value: e }));
    return s.pos++, t.length == 1 ? t[0] : { type: "choice", exprs: t };
  }
}
function Dt(s) {
  let t = [[]];
  return i(r(s, 0), e()), t;
  function e() {
    return t.push([]) - 1;
  }
  function n(l, o, h) {
    let a = { term: h, to: o };
    return t[l].push(a), a;
  }
  function i(l, o) {
    l.forEach((h) => h.to = o);
  }
  function r(l, o) {
    if (l.type == "choice") return l.exprs.reduce((h, a) => h.concat(r(a, o)), []);
    if (l.type == "seq") for (let h = 0; ; h++) {
      let a = r(l.exprs[h], o);
      if (h == l.exprs.length - 1) return a;
      i(a, o = e());
    }
    else if (l.type == "star") {
      let h = e();
      return n(o, h), i(r(l.expr, h), h), [n(h)];
    } else if (l.type == "plus") {
      let h = e();
      return i(r(l.expr, o), h), i(r(l.expr, h), h), [n(h)];
    } else {
      if (l.type == "opt") return [n(o)].concat(r(l.expr, o));
      if (l.type == "range") {
        let h = o;
        for (let a = 0; a < l.min; a++) {
          let c = e();
          i(r(l.expr, h), c), h = c;
        }
        if (l.max == -1) i(r(l.expr, h), h);
        else for (let a = l.min; a < l.max; a++) {
          let c = e();
          n(h, c), i(r(l.expr, h), c), h = c;
        }
        return [n(h)];
      } else {
        if (l.type == "name") return [n(o, void 0, l.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function ct(s, t) {
  return t - s;
}
function U(s, t) {
  let e = [];
  return n(t), e.sort(ct);
  function n(i) {
    let r = s[i];
    if (r.length == 1 && !r[0].term) return n(r[0].to);
    e.push(i);
    for (let l = 0; l < r.length; l++) {
      let { term: o, to: h } = r[l];
      !o && e.indexOf(h) == -1 && n(h);
    }
  }
}
function Bt(s) {
  let t = /* @__PURE__ */ Object.create(null);
  return e(U(s, 0));
  function e(n) {
    let i = [];
    n.forEach((l) => {
      s[l].forEach(({ term: o, to: h }) => {
        if (!o) return;
        let a;
        for (let c = 0; c < i.length; c++) i[c][0] == o && (a = i[c][1]);
        U(s, h).forEach((c) => {
          a || i.push([o, a = []]), a.indexOf(c) == -1 && a.push(c);
        });
      });
    });
    let r = t[n.join(",")] = new w(n.indexOf(s.length - 1) > -1);
    for (let l = 0; l < i.length; l++) {
      let o = i[l][1].sort(ct);
      r.next.push({ type: i[l][0], next: t[o.join(",")] || e(o) });
    }
    return r;
  }
}
function Pt(s, t) {
  for (let e = 0, n = [s]; e < n.length; e++) {
    let i = n[e], r = !i.validEnd, l = [];
    for (let o = 0; o < i.next.length; o++) {
      let { type: h, next: a } = i.next[o];
      l.push(h.name), r && !(h.isText || h.hasRequiredAttrs()) && (r = false), n.indexOf(a) == -1 && n.push(a);
    }
    r && t.err("Only non-generatable nodes (" + l.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function ft(s) {
  let t = /* @__PURE__ */ Object.create(null);
  for (let e in s) {
    let n = s[e];
    if (!n.hasDefault) return null;
    t[e] = n.default;
  }
  return t;
}
function ut(s, t) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let n in s) {
    let i = t && t[n];
    if (i === void 0) {
      let r = s[n];
      if (r.hasDefault) i = r.default;
      else throw new RangeError("No value supplied for attribute " + n);
    }
    e[n] = i;
  }
  return e;
}
function pt(s, t, e, n) {
  for (let i in t) if (!(i in s)) throw new RangeError(`Unsupported attribute ${i} for ${e} of type ${n}`);
  for (let i in s) s[i].validate && s[i].validate(t[i]);
}
function dt(s, t) {
  let e = /* @__PURE__ */ Object.create(null);
  if (t) for (let n in t) e[n] = new Lt(s, n, t[n]);
  return e;
}
class I {
  constructor(t, e, n) {
    this.name = t, this.schema = e, this.spec = n, this.markSet = null, this.groups = n.group ? n.group.split(" ") : [], this.attrs = dt(t, n.attrs), this.defaultAttrs = ft(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(n.inline || t == "text"), this.isText = t == "text";
  }
  get isInline() {
    return !this.isBlock;
  }
  get isTextblock() {
    return this.isBlock && this.inlineContent;
  }
  get isLeaf() {
    return this.contentMatch == w.empty;
  }
  get isAtom() {
    return this.isLeaf || !!this.spec.atom;
  }
  isInGroup(t) {
    return this.groups.indexOf(t) > -1;
  }
  get whitespace() {
    return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
  }
  hasRequiredAttrs() {
    for (let t in this.attrs) if (this.attrs[t].isRequired) return true;
    return false;
  }
  compatibleContent(t) {
    return this == t || this.contentMatch.compatible(t.contentMatch);
  }
  computeAttrs(t) {
    return !t && this.defaultAttrs ? this.defaultAttrs : ut(this.attrs, t);
  }
  create(t = null, e, n) {
    if (this.isText) throw new Error("NodeType.create can't construct text nodes");
    return new k(this, this.computeAttrs(t), f.from(e), p.setFrom(n));
  }
  createChecked(t = null, e, n) {
    return e = f.from(e), this.checkContent(e), new k(this, this.computeAttrs(t), e, p.setFrom(n));
  }
  createAndFill(t = null, e, n) {
    if (t = this.computeAttrs(t), e = f.from(e), e.size) {
      let l = this.contentMatch.fillBefore(e);
      if (!l) return null;
      e = l.append(e);
    }
    let i = this.contentMatch.matchFragment(e), r = i && i.fillBefore(f.empty, true);
    return r ? new k(this, t, e.append(r), p.setFrom(n)) : null;
  }
  validContent(t) {
    let e = this.contentMatch.matchFragment(t);
    if (!e || !e.validEnd) return false;
    for (let n = 0; n < t.childCount; n++) if (!this.allowsMarks(t.child(n).marks)) return false;
    return true;
  }
  checkContent(t) {
    if (!this.validContent(t)) throw new RangeError(`Invalid content for node ${this.name}: ${t.toString().slice(0, 50)}`);
  }
  checkAttrs(t) {
    pt(this.attrs, t, "node", this.name);
  }
  allowsMarkType(t) {
    return this.markSet == null || this.markSet.indexOf(t) > -1;
  }
  allowsMarks(t) {
    if (this.markSet == null) return true;
    for (let e = 0; e < t.length; e++) if (!this.allowsMarkType(t[e].type)) return false;
    return true;
  }
  allowedMarks(t) {
    if (this.markSet == null) return t;
    let e;
    for (let n = 0; n < t.length; n++) this.allowsMarkType(t[n].type) ? e && e.push(t[n]) : e || (e = t.slice(0, n));
    return e ? e.length ? e : p.none : t;
  }
  static compile(t, e) {
    let n = /* @__PURE__ */ Object.create(null);
    t.forEach((r, l) => n[r] = new I(r, e, l));
    let i = e.spec.topNode || "doc";
    if (!n[i]) throw new RangeError("Schema is missing its top node type ('" + i + "')");
    if (!n.text) throw new RangeError("Every schema needs a 'text' type");
    for (let r in n.text.attrs) throw new RangeError("The text node type should not have attributes");
    return n;
  }
}
function Ft(s, t, e) {
  let n = e.split("|");
  return (i) => {
    let r = i === null ? "null" : typeof i;
    if (n.indexOf(r) < 0) throw new RangeError(`Expected value of type ${n} for attribute ${t} on type ${s}, got ${r}`);
  };
}
class Lt {
  constructor(t, e, n) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(n, "default"), this.default = n.default, this.validate = typeof n.validate == "string" ? Ft(t, e, n.validate) : n.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class J {
  constructor(t, e, n, i) {
    this.name = t, this.rank = e, this.schema = n, this.spec = i, this.attrs = dt(t, i.attrs), this.excluded = null;
    let r = ft(this.attrs);
    this.instance = r ? new p(this, r) : null;
  }
  create(t = null) {
    return !t && this.instance ? this.instance : new p(this, ut(this.attrs, t));
  }
  static compile(t, e) {
    let n = /* @__PURE__ */ Object.create(null), i = 0;
    return t.forEach((r, l) => n[r] = new J(r, i++, e, l)), n;
  }
  removeFromSet(t) {
    for (var e = 0; e < t.length; e++) t[e].type == this && (t = t.slice(0, e).concat(t.slice(e + 1)), e--);
    return t;
  }
  isInSet(t) {
    for (let e = 0; e < t.length; e++) if (t[e].type == this) return t[e];
  }
  checkAttrs(t) {
    pt(this.attrs, t, "mark", this.name);
  }
  excludes(t) {
    return this.excluded.indexOf(t) > -1;
  }
}
class Yt {
  constructor(t) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let e = this.spec = {};
    for (let i in t) e[i] = t[i];
    e.nodes = d.from(t.nodes), e.marks = d.from(t.marks || {}), this.nodes = I.compile(this.spec.nodes, this), this.marks = J.compile(this.spec.marks, this);
    let n = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks) throw new RangeError(i + " can not be both a node and a mark");
      let r = this.nodes[i], l = r.spec.content || "", o = r.spec.marks;
      if (r.contentMatch = n[l] || (n[l] = w.parse(l, this.nodes)), r.inlineContent = r.contentMatch.inlineContent, r.spec.linebreakReplacement) {
        if (this.linebreakReplacement) throw new RangeError("Multiple linebreak nodes defined");
        if (!r.isInline || !r.isLeaf) throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = r;
      }
      r.markSet = o == "_" ? null : o ? V(this, o.split(" ")) : o == "" || !r.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let r = this.marks[i], l = r.spec.excludes;
      r.excluded = l == null ? [r] : l == "" ? [] : V(this, l.split(" "));
    }
    this.nodeFromJSON = (i) => k.fromJSON(this, i), this.markFromJSON = (i) => p.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  node(t, e = null, n, i) {
    if (typeof t == "string") t = this.nodeType(t);
    else if (t instanceof I) {
      if (t.schema != this) throw new RangeError("Node type from different schema used (" + t.name + ")");
    } else throw new RangeError("Invalid node type: " + t);
    return t.createChecked(e, n, i);
  }
  text(t, e) {
    let n = this.nodes.text;
    return new z(n, n.defaultAttrs, t, p.setFrom(e));
  }
  mark(t, e) {
    return typeof t == "string" && (t = this.marks[t]), t.create(e);
  }
  nodeType(t) {
    let e = this.nodes[t];
    if (!e) throw new RangeError("Unknown node type: " + t);
    return e;
  }
}
function V(s, t) {
  let e = [];
  for (let n = 0; n < t.length; n++) {
    let i = t[n], r = s.marks[i], l = r;
    if (r) e.push(r);
    else for (let o in s.marks) {
      let h = s.marks[o];
      (i == "_" || h.spec.group && h.spec.group.split(" ").indexOf(i) > -1) && e.push(l = h);
    }
    if (!l) throw new SyntaxError("Unknown mark type: '" + t[n] + "'");
  }
  return e;
}
function Jt(s) {
  return s.tag != null;
}
function Wt(s) {
  return s.style != null;
}
let gt = class F {
  constructor(t, e) {
    this.schema = t, this.rules = e, this.tags = [], this.styles = [];
    let n = this.matchedStyles = [];
    e.forEach((i) => {
      if (Jt(i)) this.tags.push(i);
      else if (Wt(i)) {
        let r = /[^=]*/.exec(i.style)[0];
        n.indexOf(r) < 0 && n.push(r), this.styles.push(i);
      }
    }), this.normalizeLists = !this.tags.some((i) => {
      if (!/^(ul|ol)\b/.test(i.tag) || !i.node) return false;
      let r = t.nodes[i.node];
      return r.contentMatch.matchType(r);
    });
  }
  parse(t, e = {}) {
    let n = new X(this, e, false);
    return n.addAll(t, p.none, e.from, e.to), n.finish();
  }
  parseSlice(t, e = {}) {
    let n = new X(this, e, true);
    return n.addAll(t, p.none, e.from, e.to), x.maxOpen(n.finish());
  }
  matchTag(t, e, n) {
    for (let i = n ? this.tags.indexOf(n) + 1 : 0; i < this.tags.length; i++) {
      let r = this.tags[i];
      if (jt(t, r.tag) && (r.namespace === void 0 || t.namespaceURI == r.namespace) && (!r.context || e.matchesContext(r.context))) {
        if (r.getAttrs) {
          let l = r.getAttrs(t);
          if (l === false) continue;
          r.attrs = l || void 0;
        }
        return r;
      }
    }
  }
  matchStyle(t, e, n, i) {
    for (let r = i ? this.styles.indexOf(i) + 1 : 0; r < this.styles.length; r++) {
      let l = this.styles[r], o = l.style;
      if (!(o.indexOf(t) != 0 || l.context && !n.matchesContext(l.context) || o.length > t.length && (o.charCodeAt(t.length) != 61 || o.slice(t.length + 1) != e))) {
        if (l.getAttrs) {
          let h = l.getAttrs(e);
          if (h === false) continue;
          l.attrs = h || void 0;
        }
        return l;
      }
    }
  }
  static schemaRules(t) {
    let e = [];
    function n(i) {
      let r = i.priority == null ? 50 : i.priority, l = 0;
      for (; l < e.length; l++) {
        let o = e[l];
        if ((o.priority == null ? 50 : o.priority) < r) break;
      }
      e.splice(l, 0, i);
    }
    for (let i in t.marks) {
      let r = t.marks[i].spec.parseDOM;
      r && r.forEach((l) => {
        n(l = Y(l)), l.mark || l.ignore || l.clearMark || (l.mark = i);
      });
    }
    for (let i in t.nodes) {
      let r = t.nodes[i].spec.parseDOM;
      r && r.forEach((l) => {
        n(l = Y(l)), l.node || l.ignore || l.mark || (l.node = i);
      });
    }
    return e;
  }
  static fromSchema(t) {
    return t.cached.domParser || (t.cached.domParser = new F(t, F.schemaRules(t)));
  }
};
const xt = { address: true, article: true, aside: true, blockquote: true, body: true, canvas: true, dd: true, div: true, dl: true, fieldset: true, figcaption: true, figure: true, footer: true, form: true, h1: true, h2: true, h3: true, h4: true, h5: true, h6: true, header: true, hgroup: true, hr: true, li: true, noscript: true, ol: true, output: true, p: true, pre: true, section: true, table: true, tfoot: true, ul: true }, qt = { head: true, noscript: true, object: true, script: true, style: true, title: true }, yt = { ol: true, ul: true }, C = 1, L = 2, E = 4;
function G(s, t, e) {
  return t != null ? (t ? C : 0) | (t === "full" ? L : 0) : s && s.whitespace == "pre" ? C | L : e & ~E;
}
class b {
  constructor(t, e, n, i, r, l) {
    this.type = t, this.attrs = e, this.marks = n, this.solid = i, this.options = l, this.content = [], this.activeMarks = p.none, this.match = r || (l & E ? null : t.contentMatch);
  }
  findWrapping(t) {
    if (!this.match) {
      if (!this.type) return [];
      let e = this.type.contentMatch.fillBefore(f.from(t));
      if (e) this.match = this.type.contentMatch.matchFragment(e);
      else {
        let n = this.type.contentMatch, i;
        return (i = n.findWrapping(t.type)) ? (this.match = n, i) : null;
      }
    }
    return this.match.findWrapping(t.type);
  }
  finish(t) {
    if (!(this.options & C)) {
      let n = this.content[this.content.length - 1], i;
      if (n && n.isText && (i = /[ \t\r\n\u000c]+$/.exec(n.text))) {
        let r = n;
        n.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = r.withText(r.text.slice(0, r.text.length - i[0].length));
      }
    }
    let e = f.from(this.content);
    return !t && this.match && (e = e.append(this.match.fillBefore(f.empty, true))), this.type ? this.type.create(this.attrs, e, this.marks) : e;
  }
  inlineContext(t) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : t.parentNode && !xt.hasOwnProperty(t.parentNode.nodeName.toLowerCase());
  }
}
class X {
  constructor(t, e, n) {
    this.parser = t, this.options = e, this.isOpen = n, this.open = 0, this.localPreserveWS = false;
    let i = e.topNode, r, l = G(null, e.preserveWhitespace, 0) | (n ? E : 0);
    i ? r = new b(i.type, i.attrs, p.none, true, e.topMatch || i.type.contentMatch, l) : n ? r = new b(null, null, p.none, true, null, l) : r = new b(t.schema.topNodeType, null, p.none, true, null, l), this.nodes = [r], this.find = e.findPositions, this.needsBlock = false;
  }
  get top() {
    return this.nodes[this.open];
  }
  addDOM(t, e) {
    t.nodeType == 3 ? this.addTextNode(t, e) : t.nodeType == 1 && this.addElement(t, e);
  }
  addTextNode(t, e) {
    let n = t.nodeValue, i = this.top, r = i.options & L ? "full" : this.localPreserveWS || (i.options & C) > 0, { schema: l } = this.parser;
    if (r === "full" || i.inlineContext(t) || /[^ \t\r\n\u000c]/.test(n)) {
      if (r) if (r === "full") n = n.replace(/\r\n?/g, `
`);
      else if (l.linebreakReplacement && /[\r\n]/.test(n) && this.top.findWrapping(l.linebreakReplacement.create())) {
        let o = n.split(/\r?\n|\r/);
        for (let h = 0; h < o.length; h++) h && this.insertNode(l.linebreakReplacement.create(), e, true), o[h] && this.insertNode(l.text(o[h]), e, !/\S/.test(o[h]));
        n = "";
      } else n = n.replace(/\r?\n|\r/g, " ");
      else if (n = n.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(n) && this.open == this.nodes.length - 1) {
        let o = i.content[i.content.length - 1], h = t.previousSibling;
        (!o || h && h.nodeName == "BR" || o.isText && /[ \t\r\n\u000c]$/.test(o.text)) && (n = n.slice(1));
      }
      n && this.insertNode(l.text(n), e, !/\S/.test(n)), this.findInText(t);
    } else this.findInside(t);
  }
  addElement(t, e, n) {
    let i = this.localPreserveWS, r = this.top;
    (t.tagName == "PRE" || /pre/.test(t.style && t.style.whiteSpace)) && (this.localPreserveWS = true);
    let l = t.nodeName.toLowerCase(), o;
    yt.hasOwnProperty(l) && this.parser.normalizeLists && Ht(t);
    let h = this.options.ruleFromNode && this.options.ruleFromNode(t) || (o = this.parser.matchTag(t, this, n));
    t: if (h ? h.ignore : qt.hasOwnProperty(l)) this.findInside(t), this.ignoreFallback(t, e);
    else if (!h || h.skip || h.closeParent) {
      h && h.closeParent ? this.open = Math.max(0, this.open - 1) : h && h.skip.nodeType && (t = h.skip);
      let a, c = this.needsBlock;
      if (xt.hasOwnProperty(l)) r.content.length && r.content[0].isInline && this.open && (this.open--, r = this.top), a = true, r.type || (this.needsBlock = true);
      else if (!t.firstChild) {
        this.leafFallback(t, e);
        break t;
      }
      let u = h && h.skip ? e : this.readStyles(t, e);
      u && this.addAll(t, u), a && this.sync(r), this.needsBlock = c;
    } else {
      let a = this.readStyles(t, e);
      a && this.addElementByRule(t, h, a, h.consuming === false ? o : void 0);
    }
    this.localPreserveWS = i;
  }
  leafFallback(t, e) {
    t.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(t.ownerDocument.createTextNode(`
`), e);
  }
  ignoreFallback(t, e) {
    t.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), e, true);
  }
  readStyles(t, e) {
    let n = t.style;
    if (n && n.length) for (let i = 0; i < this.parser.matchedStyles.length; i++) {
      let r = this.parser.matchedStyles[i], l = n.getPropertyValue(r);
      if (l) for (let o = void 0; ; ) {
        let h = this.parser.matchStyle(r, l, this, o);
        if (!h) break;
        if (h.ignore) return null;
        if (h.clearMark ? e = e.filter((a) => !h.clearMark(a)) : e = e.concat(this.parser.schema.marks[h.mark].create(h.attrs)), h.consuming === false) o = h;
        else break;
      }
    }
    return e;
  }
  addElementByRule(t, e, n, i) {
    let r, l;
    if (e.node) if (l = this.parser.schema.nodes[e.node], l.isLeaf) this.insertNode(l.create(e.attrs), n, t.nodeName == "BR") || this.leafFallback(t, n);
    else {
      let h = this.enter(l, e.attrs || null, n, e.preserveWhitespace);
      h && (r = true, n = h);
    }
    else {
      let h = this.parser.schema.marks[e.mark];
      n = n.concat(h.create(e.attrs));
    }
    let o = this.top;
    if (l && l.isLeaf) this.findInside(t);
    else if (i) this.addElement(t, n, i);
    else if (e.getContent) this.findInside(t), e.getContent(t, this.parser.schema).forEach((h) => this.insertNode(h, n, false));
    else {
      let h = t;
      typeof e.contentElement == "string" ? h = t.querySelector(e.contentElement) : typeof e.contentElement == "function" ? h = e.contentElement(t) : e.contentElement && (h = e.contentElement), this.findAround(t, h, true), this.addAll(h, n), this.findAround(t, h, false);
    }
    r && this.sync(o) && this.open--;
  }
  addAll(t, e, n, i) {
    let r = n || 0;
    for (let l = n ? t.childNodes[n] : t.firstChild, o = i == null ? null : t.childNodes[i]; l != o; l = l.nextSibling, ++r) this.findAtPoint(t, r), this.addDOM(l, e);
    this.findAtPoint(t, r);
  }
  findPlace(t, e, n) {
    let i, r;
    for (let l = this.open, o = 0; l >= 0; l--) {
      let h = this.nodes[l], a = h.findWrapping(t);
      if (a && (!i || i.length > a.length + o) && (i = a, r = h, !a.length)) break;
      if (h.solid) {
        if (n) break;
        o += 2;
      }
    }
    if (!i) return null;
    this.sync(r);
    for (let l = 0; l < i.length; l++) e = this.enterInner(i[l], null, e, false);
    return e;
  }
  insertNode(t, e, n) {
    if (t.isInline && this.needsBlock && !this.top.type) {
      let r = this.textblockFromContext();
      r && (e = this.enterInner(r, null, e));
    }
    let i = this.findPlace(t, e, n);
    if (i) {
      this.closeExtra();
      let r = this.top;
      r.match && (r.match = r.match.matchType(t.type));
      let l = p.none;
      for (let o of i.concat(t.marks)) (r.type ? r.type.allowsMarkType(o.type) : Q(o.type, t.type)) && (l = o.addToSet(l));
      return r.content.push(t.mark(l)), true;
    }
    return false;
  }
  enter(t, e, n, i) {
    let r = this.findPlace(t.create(e), n, false);
    return r && (r = this.enterInner(t, e, n, true, i)), r;
  }
  enterInner(t, e, n, i = false, r) {
    this.closeExtra();
    let l = this.top;
    l.match = l.match && l.match.matchType(t);
    let o = G(t, r, l.options);
    l.options & E && l.content.length == 0 && (o |= E);
    let h = p.none;
    return n = n.filter((a) => (l.type ? l.type.allowsMarkType(a.type) : Q(a.type, t)) ? (h = a.addToSet(h), false) : true), this.nodes.push(new b(t, e, h, i, null, o)), this.open++, n;
  }
  closeExtra(t = false) {
    let e = this.nodes.length - 1;
    if (e > this.open) {
      for (; e > this.open; e--) this.nodes[e - 1].content.push(this.nodes[e].finish(t));
      this.nodes.length = this.open + 1;
    }
  }
  finish() {
    return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
  }
  sync(t) {
    for (let e = this.open; e >= 0; e--) {
      if (this.nodes[e] == t) return this.open = e, true;
      this.localPreserveWS && (this.nodes[e].options |= C);
    }
    return false;
  }
  get currentPos() {
    this.closeExtra();
    let t = 0;
    for (let e = this.open; e >= 0; e--) {
      let n = this.nodes[e].content;
      for (let i = n.length - 1; i >= 0; i--) t += n[i].nodeSize;
      e && t++;
    }
    return t;
  }
  findAtPoint(t, e) {
    if (this.find) for (let n = 0; n < this.find.length; n++) this.find[n].node == t && this.find[n].offset == e && (this.find[n].pos = this.currentPos);
  }
  findInside(t) {
    if (this.find) for (let e = 0; e < this.find.length; e++) this.find[e].pos == null && t.nodeType == 1 && t.contains(this.find[e].node) && (this.find[e].pos = this.currentPos);
  }
  findAround(t, e, n) {
    if (t != e && this.find) for (let i = 0; i < this.find.length; i++) this.find[i].pos == null && t.nodeType == 1 && t.contains(this.find[i].node) && e.compareDocumentPosition(this.find[i].node) & (n ? 2 : 4) && (this.find[i].pos = this.currentPos);
  }
  findInText(t) {
    if (this.find) for (let e = 0; e < this.find.length; e++) this.find[e].node == t && (this.find[e].pos = this.currentPos - (t.nodeValue.length - this.find[e].offset));
  }
  matchesContext(t) {
    if (t.indexOf("|") > -1) return t.split(/\s*\|\s*/).some(this.matchesContext, this);
    let e = t.split("/"), n = this.options.context, i = !this.isOpen && (!n || n.parent.type == this.nodes[0].type), r = -(n ? n.depth + 1 : 0) + (i ? 0 : 1), l = (o, h) => {
      for (; o >= 0; o--) {
        let a = e[o];
        if (a == "") {
          if (o == e.length - 1 || o == 0) continue;
          for (; h >= r; h--) if (l(o - 1, h)) return true;
          return false;
        } else {
          let c = h > 0 || h == 0 && i ? this.nodes[h].type : n && h >= r ? n.node(h - r).type : null;
          if (!c || c.name != a && !c.isInGroup(a)) return false;
          h--;
        }
      }
      return true;
    };
    return l(e.length - 1, this.open);
  }
  textblockFromContext() {
    let t = this.options.context;
    if (t) for (let e = t.depth; e >= 0; e--) {
      let n = t.node(e).contentMatchAt(t.indexAfter(e)).defaultType;
      if (n && n.isTextblock && n.defaultAttrs) return n;
    }
    for (let e in this.parser.schema.nodes) {
      let n = this.parser.schema.nodes[e];
      if (n.isTextblock && n.defaultAttrs) return n;
    }
  }
}
function Ht(s) {
  for (let t = s.firstChild, e = null; t; t = t.nextSibling) {
    let n = t.nodeType == 1 ? t.nodeName.toLowerCase() : null;
    n && yt.hasOwnProperty(n) && e ? (e.appendChild(t), t = e) : n == "li" ? e = t : n && (e = null);
  }
}
function jt(s, t) {
  return (s.matches || s.msMatchesSelector || s.webkitMatchesSelector || s.mozMatchesSelector).call(s, t);
}
function Y(s) {
  let t = {};
  for (let e in s) t[e] = s[e];
  return t;
}
function Q(s, t) {
  let e = t.schema.nodes;
  for (let n in e) {
    let i = e[n];
    if (!i.allowsMarkType(s)) continue;
    let r = [], l = (o) => {
      r.push(o);
      for (let h = 0; h < o.edgeCount; h++) {
        let { type: a, next: c } = o.edge(h);
        if (a == t || r.indexOf(c) < 0 && l(c)) return true;
      }
    };
    if (l(i.contentMatch)) return true;
  }
}
class mt {
  constructor(t, e) {
    this.nodes = t, this.marks = e;
  }
  serializeFragment(t, e = {}, n) {
    n || (n = M(e).createDocumentFragment());
    let i = n, r = [];
    return t.forEach((l) => {
      if (r.length || l.marks.length) {
        let o = 0, h = 0;
        for (; o < r.length && h < l.marks.length; ) {
          let a = l.marks[h];
          if (!this.marks[a.type.name]) {
            h++;
            continue;
          }
          if (!a.eq(r[o][0]) || a.type.spec.spanning === false) break;
          o++, h++;
        }
        for (; o < r.length; ) i = r.pop()[1];
        for (; h < l.marks.length; ) {
          let a = l.marks[h++], c = this.serializeMark(a, l.isInline, e);
          c && (r.push([a, i]), i.appendChild(c.dom), i = c.contentDOM || c.dom);
        }
      }
      i.appendChild(this.serializeNodeInner(l, e));
    }), n;
  }
  serializeNodeInner(t, e) {
    if (t.isText) return M(e).createTextNode(t.text);
    let { dom: n, contentDOM: i } = v(M(e), this.nodes[t.type.name](t), null, t.attrs);
    if (i) {
      if (t.isLeaf) throw new RangeError("Content hole not allowed in a leaf node spec");
      this.serializeFragment(t.content, e, i);
    }
    return n;
  }
  serializeNode(t, e = {}) {
    let n = this.serializeNodeInner(t, e);
    for (let i = t.marks.length - 1; i >= 0; i--) {
      let r = this.serializeMark(t.marks[i], t.isInline, e);
      r && ((r.contentDOM || r.dom).appendChild(n), n = r.dom);
    }
    return n;
  }
  serializeMark(t, e, n = {}) {
    let i = this.marks[t.type.name];
    return i && v(M(n), i(t, e), null, t.attrs);
  }
  static renderSpec(t, e, n = null, i) {
    return typeof e == "string" ? { dom: t.createTextNode(e) } : v(t, e, n, i);
  }
  static fromSchema(t) {
    return t.cached.domSerializer || (t.cached.domSerializer = new mt(this.nodesFromSchema(t), this.marksFromSchema(t)));
  }
  static nodesFromSchema(t) {
    let e = Z(t.nodes);
    return e.text || (e.text = (n) => n.text), e;
  }
  static marksFromSchema(t) {
    return Z(t.marks);
  }
}
function Z(s) {
  let t = {};
  for (let e in s) {
    let n = s[e].spec.toDOM;
    n && (t[e] = n);
  }
  return t;
}
function M(s) {
  return s.document || window.document;
}
const K = /* @__PURE__ */ new WeakMap();
function Ut(s) {
  let t = K.get(s);
  return t === void 0 && K.set(s, t = Vt(s)), t;
}
function Vt(s) {
  let t = null;
  function e(n) {
    if (n && typeof n == "object") if (Array.isArray(n)) if (typeof n[0] == "string") t || (t = []), t.push(n);
    else for (let i = 0; i < n.length; i++) e(n[i]);
    else for (let i in n) e(n[i]);
  }
  return e(s), t;
}
function v(s, t, e, n) {
  if (t.nodeType == 1) return { dom: t };
  if (t.dom && t.dom.nodeType == 1) return t;
  let i = t[0], r;
  if (typeof i != "string") throw new RangeError("Invalid array passed to renderSpec");
  if (n && (r = Ut(n)) && r.indexOf(t) > -1) throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
  let l = i.indexOf(" ");
  l > 0 && (e = i.slice(0, l), i = i.slice(l + 1));
  let o, h = e ? s.createElementNS(e, i) : s.createElement(i), a = t[1], c = 1;
  if (a && typeof a == "object" && a.nodeType == null && !Array.isArray(a)) {
    c = 2;
    for (let u in a) if (a[u] != null) {
      let g = u.indexOf(" ");
      g > 0 ? h.setAttributeNS(u.slice(0, g), u.slice(g + 1), a[u]) : u == "style" && h.style ? h.style.cssText = a[u] : h.setAttribute(u, a[u]);
    }
  }
  for (let u = c; u < t.length; u++) {
    let g = t[u];
    if (g === 0) {
      if (u < t.length - 1 || u > c) throw new RangeError("Content hole must be the only child of its parent node");
      return { dom: h, contentDOM: h };
    } else if (typeof g == "string") h.appendChild(s.createTextNode(g));
    else {
      let { dom: kt, contentDOM: q } = v(s, g, e, n);
      if (h.appendChild(kt), q) {
        if (o) throw new RangeError("Multiple content holes");
        o = q;
      }
    }
  }
  return { dom: h, contentDOM: o };
}
function W(s) {
  return new DOMParser().parseFromString(s, "text/html");
}
function Qt(s) {
  return W("").createRange().createContextualFragment(s);
}
function Zt(s) {
  const t = W("").createElement("textarea");
  return t.innerHTML = s, t.value;
}
function wt(s) {
  return W(s).body;
}
function Kt(s, t) {
  return gt.fromSchema(s).parse(wt(t));
}
function _t(s, t) {
  return gt.fromSchema(s).parseSlice(wt(t));
}
const _ = /* @__PURE__ */ new Set(["P", "DIV", "H1", "H2", "H3", "H4", "H5", "H6", "BLOCKQUOTE", "PRE", "UL", "OL", "LI", "TABLE", "THEAD", "TBODY", "TFOOT", "TR", "TD", "TH", "HR", "SECTION", "ARTICLE", "DETAILS", "SUMMARY"]);
function Gt(s) {
  const t = (e, n) => {
    for (; e?.nodeType === Node.COMMENT_NODE; ) e = e[n];
    return e;
  };
  for (let e = s; e; e = e.parentNode) {
    const n = [t(e.previousSibling, "previousSibling"), t(e.nextSibling, "nextSibling")];
    if (n.some((i) => i instanceof Element && _.has(i.tagName))) return true;
    if (n.some(Boolean) || e.parentElement && _.has(e.parentElement.tagName)) return false;
  }
  return false;
}
function $t(s) {
  const t = document.createElement("template");
  t.innerHTML = s;
  const e = t.innerHTML;
  let n = "ANSWERTHISEDITORLITERAL";
  for (; e.includes(n); ) n += "X";
  const i = [], r = (o) => (i.push(St(o)), `${n}${i.length - 1}TOKEN`), l = document.createTreeWalker(t.content, NodeFilter.SHOW_TEXT);
  for (let o = l.nextNode(); o; o = l.nextNode()) o.parentElement?.closest("code, pre, [data-latex], td, th") && !o.parentElement.closest("script, style") ? o.textContent = r(o.textContent || "") : !o.textContent?.trim() && Gt(o) && (o.textContent = "");
  return t.content.querySelectorAll("[data-latex]").forEach((o) => o.setAttribute("data-latex", r(o.getAttribute("data-latex") || ""))), t.innerHTML.replace(/\n\s*\n\s*\n/g, `

`).replace(/\s+/g, " ").trim().replace(new RegExp(`${n}(\\d+)TOKEN`, "g"), (o, h) => i[Number(h)]);
}
export { mt as D, f as F, p as M, k as N, A as R, x as S, wt as a, gt as b, Qt as c, Zt as d, J as e, bt as f, Yt as g, Kt as h, W as i, _t as j, $t as n };
