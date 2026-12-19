;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "1b596583-2476-b205-dc90-4425c91b58e9");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 308822, (t) => {
  "use strict";
  function e(t2) {
    this.content = t2;
  }
  function n(t2) {
    return t2 >= 56320 && t2 < 57344;
  }
  function r(t2) {
    return t2 >= 55296 && t2 < 56320;
  }
  e.prototype = { constructor: e, find: function(t2) {
    for (var e2 = 0; e2 < this.content.length; e2 += 2) if (this.content[e2] === t2) return e2;
    return -1;
  }, get: function(t2) {
    var e2 = this.find(t2);
    return -1 == e2 ? void 0 : this.content[e2 + 1];
  }, update: function(t2, n2, r2) {
    var i2 = r2 && r2 != t2 ? this.remove(r2) : this, s2 = i2.find(t2), o2 = i2.content.slice();
    return -1 == s2 ? o2.push(r2 || t2, n2) : (o2[s2 + 1] = n2, r2 && (o2[s2] = r2)), new e(o2);
  }, remove: function(t2) {
    var n2 = this.find(t2);
    if (-1 == n2) return this;
    var r2 = this.content.slice();
    return r2.splice(n2, 2), new e(r2);
  }, addToStart: function(t2, n2) {
    return new e([t2, n2].concat(this.remove(t2).content));
  }, addToEnd: function(t2, n2) {
    var r2 = this.remove(t2).content.slice();
    return r2.push(t2, n2), new e(r2);
  }, addBefore: function(t2, n2, r2) {
    var i2 = this.remove(n2), s2 = i2.content.slice(), o2 = i2.find(t2);
    return s2.splice(-1 == o2 ? s2.length : o2, 0, n2, r2), new e(s2);
  }, forEach: function(t2) {
    for (var e2 = 0; e2 < this.content.length; e2 += 2) t2(this.content[e2], this.content[e2 + 1]);
  }, prepend: function(t2) {
    return (t2 = e.from(t2)).size ? new e(t2.content.concat(this.subtract(t2).content)) : this;
  }, append: function(t2) {
    return (t2 = e.from(t2)).size ? new e(this.subtract(t2).content.concat(t2.content)) : this;
  }, subtract: function(t2) {
    var n2 = this;
    t2 = e.from(t2);
    for (var r2 = 0; r2 < t2.content.length; r2 += 2) n2 = n2.remove(t2.content[r2]);
    return n2;
  }, get size() {
    return this.content.length >> 1;
  } }, e.from = function(t2) {
    if (t2 instanceof e) return t2;
    var n2 = [];
    if (t2) for (var r2 in t2) n2.push(r2, t2[r2]);
    return new e(n2);
  };
  class i {
    constructor(t2, e2) {
      if (this.content = t2, this.size = e2 || 0, null == e2) for (let e3 = 0; e3 < t2.length; e3++) this.size += t2[e3].nodeSize;
    }
    nodesBetween(t2, e2, n2, r2 = 0, i2) {
      for (let s2 = 0, o2 = 0; o2 < e2; s2++) {
        let h2 = this.content[s2], l2 = o2 + h2.nodeSize;
        if (l2 > t2 && false !== n2(h2, r2 + o2, i2 || null, s2) && h2.content.size) {
          let i3 = o2 + 1;
          h2.nodesBetween(Math.max(0, t2 - i3), Math.min(h2.content.size, e2 - i3), n2, r2 + i3);
        }
        o2 = l2;
      }
    }
    descendants(t2) {
      this.nodesBetween(0, this.size, t2);
    }
    textBetween(t2, e2, n2, r2) {
      let i2 = "", s2 = true;
      return this.nodesBetween(t2, e2, (o2, h2) => {
        let l2 = o2.isText ? o2.text.slice(Math.max(t2, h2) - h2, e2 - h2) : o2.isLeaf ? r2 ? "function" == typeof r2 ? r2(o2) : r2 : o2.type.spec.leafText ? o2.type.spec.leafText(o2) : "" : "";
        o2.isBlock && (o2.isLeaf && l2 || o2.isTextblock) && n2 && (s2 ? s2 = false : i2 += n2), i2 += l2;
      }, 0), i2;
    }
    append(t2) {
      if (!t2.size) return this;
      if (!this.size) return t2;
      let e2 = this.lastChild, n2 = t2.firstChild, r2 = this.content.slice(), s2 = 0;
      for (e2.isText && e2.sameMarkup(n2) && (r2[r2.length - 1] = e2.withText(e2.text + n2.text), s2 = 1); s2 < t2.content.length; s2++) r2.push(t2.content[s2]);
      return new i(r2, this.size + t2.size);
    }
    cut(t2, e2 = this.size) {
      if (0 == t2 && e2 == this.size) return this;
      let n2 = [], r2 = 0;
      if (e2 > t2) for (let i2 = 0, s2 = 0; s2 < e2; i2++) {
        let o2 = this.content[i2], h2 = s2 + o2.nodeSize;
        h2 > t2 && ((s2 < t2 || h2 > e2) && (o2 = o2.isText ? o2.cut(Math.max(0, t2 - s2), Math.min(o2.text.length, e2 - s2)) : o2.cut(Math.max(0, t2 - s2 - 1), Math.min(o2.content.size, e2 - s2 - 1))), n2.push(o2), r2 += o2.nodeSize), s2 = h2;
      }
      return new i(n2, r2);
    }
    cutByIndex(t2, e2) {
      return t2 == e2 ? i.empty : 0 == t2 && e2 == this.content.length ? this : new i(this.content.slice(t2, e2));
    }
    replaceChild(t2, e2) {
      let n2 = this.content[t2];
      if (n2 == e2) return this;
      let r2 = this.content.slice(), s2 = this.size + e2.nodeSize - n2.nodeSize;
      return r2[t2] = e2, new i(r2, s2);
    }
    addToStart(t2) {
      return new i([t2].concat(this.content), this.size + t2.nodeSize);
    }
    addToEnd(t2) {
      return new i(this.content.concat(t2), this.size + t2.nodeSize);
    }
    eq(t2) {
      if (this.content.length != t2.content.length) return false;
      for (let e2 = 0; e2 < this.content.length; e2++) if (!this.content[e2].eq(t2.content[e2])) return false;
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
    child(t2) {
      let e2 = this.content[t2];
      if (!e2) throw RangeError("Index " + t2 + " out of range for " + this);
      return e2;
    }
    maybeChild(t2) {
      return this.content[t2] || null;
    }
    forEach(t2) {
      for (let e2 = 0, n2 = 0; e2 < this.content.length; e2++) {
        let r2 = this.content[e2];
        t2(r2, n2, e2), n2 += r2.nodeSize;
      }
    }
    findDiffStart(t2, e2 = 0) {
      return (function t3(e3, i2, s2) {
        for (let o2 = 0; ; o2++) {
          if (o2 == e3.childCount || o2 == i2.childCount) return e3.childCount == i2.childCount ? null : s2;
          let h2 = e3.child(o2), l2 = i2.child(o2);
          if (h2 == l2) {
            s2 += h2.nodeSize;
            continue;
          }
          if (!h2.sameMarkup(l2)) return s2;
          if (h2.isText && h2.text != l2.text) {
            let t4 = h2.text, e4 = l2.text, i3 = 0;
            for (; t4[i3] == e4[i3]; i3++) s2++;
            return i3 && i3 < t4.length && i3 < e4.length && r(t4.charCodeAt(i3 - 1)) && n(t4.charCodeAt(i3)) && s2--, s2;
          }
          if (h2.content.size || l2.content.size) {
            let e4 = t3(h2.content, l2.content, s2 + 1);
            if (null != e4) return e4;
          }
          s2 += h2.nodeSize;
        }
      })(this, t2, e2);
    }
    findDiffEnd(t2, e2 = this.size, i2 = t2.size) {
      return (function t3(e3, i3, s2, o2) {
        for (let h2 = e3.childCount, l2 = i3.childCount; ; ) {
          if (0 == h2 || 0 == l2) return h2 == l2 ? null : { a: s2, b: o2 };
          let a2 = e3.child(--h2), c2 = i3.child(--l2), p2 = a2.nodeSize;
          if (a2 == c2) {
            s2 -= p2, o2 -= p2;
            continue;
          }
          if (!a2.sameMarkup(c2)) return { a: s2, b: o2 };
          if (a2.isText && a2.text != c2.text) {
            let t4 = a2.text, e4 = c2.text, i4 = t4.length, h3 = e4.length;
            for (; i4 > 0 && h3 > 0 && t4[i4 - 1] == e4[h3 - 1]; ) i4--, h3--, s2--, o2--;
            return i4 && h3 && i4 < t4.length && r(t4.charCodeAt(i4 - 1)) && n(t4.charCodeAt(i4)) && (s2++, o2++), { a: s2, b: o2 };
          }
          if (a2.content.size || c2.content.size) {
            let e4 = t3(a2.content, c2.content, s2 - 1, o2 - 1);
            if (e4) return e4;
          }
          s2 -= p2, o2 -= p2;
        }
      })(this, t2, e2, i2);
    }
    findIndex(t2) {
      if (0 == t2) return o(0, t2);
      if (t2 == this.size) return o(this.content.length, t2);
      if (t2 > this.size || t2 < 0) throw RangeError(`Position ${t2} outside of fragment (${this})`);
      for (let e2 = 0, n2 = 0; ; e2++) {
        let r2 = n2 + this.child(e2).nodeSize;
        if (r2 >= t2) {
          if (r2 == t2) return o(e2 + 1, r2);
          return o(e2, n2);
        }
        n2 = r2;
      }
    }
    toString() {
      return "<" + this.toStringInner() + ">";
    }
    toStringInner() {
      return this.content.join(", ");
    }
    toJSON() {
      return this.content.length ? this.content.map((t2) => t2.toJSON()) : null;
    }
    static fromJSON(t2, e2) {
      if (!e2) return i.empty;
      if (!Array.isArray(e2)) throw RangeError("Invalid input for Fragment.fromJSON");
      return i.fromArray(e2.map(t2.nodeFromJSON));
    }
    static fromArray(t2) {
      if (!t2.length) return i.empty;
      let e2, n2 = 0;
      for (let r2 = 0; r2 < t2.length; r2++) {
        let i2 = t2[r2];
        n2 += i2.nodeSize, r2 && i2.isText && t2[r2 - 1].sameMarkup(i2) ? (e2 || (e2 = t2.slice(0, r2)), e2[e2.length - 1] = i2.withText(e2[e2.length - 1].text + i2.text)) : e2 && e2.push(i2);
      }
      return new i(e2 || t2, n2);
    }
    static from(t2) {
      if (!t2) return i.empty;
      if (t2 instanceof i) return t2;
      if (Array.isArray(t2)) return this.fromArray(t2);
      if (t2.attrs) return new i([t2], t2.nodeSize);
      throw RangeError("Can not convert " + t2 + " to a Fragment" + (t2.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
    }
  }
  i.empty = new i([], 0);
  let s = { index: 0, offset: 0 };
  function o(t2, e2) {
    return s.index = t2, s.offset = e2, s;
  }
  function h(t2, e2) {
    if (t2 === e2) return true;
    if (!(t2 && "object" == typeof t2) || !(e2 && "object" == typeof e2)) return false;
    let n2 = Array.isArray(t2);
    if (Array.isArray(e2) != n2) return false;
    if (n2) {
      if (t2.length != e2.length) return false;
      for (let n3 = 0; n3 < t2.length; n3++) if (!h(t2[n3], e2[n3])) return false;
    } else {
      for (let n3 in t2) if (!(n3 in e2) || !h(t2[n3], e2[n3])) return false;
      for (let n3 in e2) if (!(n3 in t2)) return false;
    }
    return true;
  }
  class l {
    constructor(t2, e2) {
      this.type = t2, this.attrs = e2;
    }
    addToSet(t2) {
      let e2, n2 = false;
      for (let r2 = 0; r2 < t2.length; r2++) {
        let i2 = t2[r2];
        if (this.eq(i2)) return t2;
        if (this.type.excludes(i2.type)) e2 || (e2 = t2.slice(0, r2));
        else {
          if (i2.type.excludes(this.type)) return t2;
          !n2 && i2.type.rank > this.type.rank && (e2 || (e2 = t2.slice(0, r2)), e2.push(this), n2 = true), e2 && e2.push(i2);
        }
      }
      return e2 || (e2 = t2.slice()), n2 || e2.push(this), e2;
    }
    removeFromSet(t2) {
      for (let e2 = 0; e2 < t2.length; e2++) if (this.eq(t2[e2])) return t2.slice(0, e2).concat(t2.slice(e2 + 1));
      return t2;
    }
    isInSet(t2) {
      for (let e2 = 0; e2 < t2.length; e2++) if (this.eq(t2[e2])) return true;
      return false;
    }
    eq(t2) {
      return this == t2 || this.type == t2.type && h(this.attrs, t2.attrs);
    }
    toJSON() {
      let t2 = { type: this.type.name };
      for (let e2 in this.attrs) {
        t2.attrs = this.attrs;
        break;
      }
      return t2;
    }
    static fromJSON(t2, e2) {
      if (!e2) throw RangeError("Invalid input for Mark.fromJSON");
      let n2 = t2.marks[e2.type];
      if (!n2) throw RangeError(`There is no mark type ${e2.type} in this schema`);
      let r2 = n2.create(e2.attrs);
      return n2.checkAttrs(r2.attrs), r2;
    }
    static sameSet(t2, e2) {
      if (t2 == e2) return true;
      if (t2.length != e2.length) return false;
      for (let n2 = 0; n2 < t2.length; n2++) if (!t2[n2].eq(e2[n2])) return false;
      return true;
    }
    static setFrom(t2) {
      if (!t2 || Array.isArray(t2) && 0 == t2.length) return l.none;
      if (t2 instanceof l) return [t2];
      let e2 = t2.slice();
      return e2.sort((t3, e3) => t3.type.rank - e3.type.rank), e2;
    }
  }
  l.none = [];
  class a extends Error {
  }
  class c {
    constructor(t2, e2, n2) {
      this.content = t2, this.openStart = e2, this.openEnd = n2;
    }
    get size() {
      return this.content.size - this.openStart - this.openEnd;
    }
    insertAt(t2, e2) {
      let n2 = (function t3(e3, n3, r2, i2, s2, o2) {
        let { index: h2, offset: l2 } = e3.findIndex(n3), a2 = e3.maybeChild(h2);
        if (l2 == n3 || a2.isText) return o2 && i2 <= 0 && s2 <= 0 && !o2.canReplace(h2, h2, r2) ? null : e3.cut(0, n3).append(r2).append(e3.cut(n3));
        let c2 = t3(a2.content, n3 - l2 - 1, r2, 0 == h2 ? i2 - 1 : 0, h2 == e3.childCount - 1 ? s2 - 1 : 0, a2);
        return c2 && e3.replaceChild(h2, a2.copy(c2));
      })(this.content, t2 + this.openStart, e2, this.openStart + 1, this.openEnd + 1);
      return n2 && new c(n2, this.openStart, this.openEnd);
    }
    removeBetween(t2, e2) {
      return new c((function t3(e3, n2, r2) {
        let { index: i2, offset: s2 } = e3.findIndex(n2), o2 = e3.maybeChild(i2), { index: h2, offset: l2 } = e3.findIndex(r2);
        if (s2 == n2 || o2.isText) {
          if (l2 != r2 && !e3.child(h2).isText) throw RangeError("Removing non-flat range");
          return e3.cut(0, n2).append(e3.cut(r2));
        }
        if (i2 != h2) throw RangeError("Removing non-flat range");
        return e3.replaceChild(i2, o2.copy(t3(o2.content, n2 - s2 - 1, r2 - s2 - 1)));
      })(this.content, t2 + this.openStart, e2 + this.openStart), this.openStart, this.openEnd);
    }
    eq(t2) {
      return this.content.eq(t2.content) && this.openStart == t2.openStart && this.openEnd == t2.openEnd;
    }
    toString() {
      return this.content + "(" + this.openStart + "," + this.openEnd + ")";
    }
    toJSON() {
      if (!this.content.size) return null;
      let t2 = { content: this.content.toJSON() };
      return this.openStart > 0 && (t2.openStart = this.openStart), this.openEnd > 0 && (t2.openEnd = this.openEnd), t2;
    }
    static fromJSON(t2, e2) {
      if (!e2) return c.empty;
      let n2 = e2.openStart || 0, r2 = e2.openEnd || 0;
      if ("number" != typeof n2 || "number" != typeof r2) throw RangeError("Invalid input for Slice.fromJSON");
      return new c(i.fromJSON(t2, e2.content), n2, r2);
    }
    static maxOpen(t2, e2 = true) {
      let n2 = 0, r2 = 0;
      for (let r3 = t2.firstChild; r3 && !r3.isLeaf && (e2 || !r3.type.spec.isolating); r3 = r3.firstChild) n2++;
      for (let n3 = t2.lastChild; n3 && !n3.isLeaf && (e2 || !n3.type.spec.isolating); n3 = n3.lastChild) r2++;
      return new c(t2, n2, r2);
    }
  }
  function p(t2, e2) {
    if (!e2.type.compatibleContent(t2.type)) throw new a("Cannot join " + e2.type.name + " onto " + t2.type.name);
  }
  function u(t2, e2, n2) {
    let r2 = t2.node(n2);
    return p(r2, e2.node(n2)), r2;
  }
  function f(t2, e2) {
    let n2 = e2.length - 1;
    n2 >= 0 && t2.isText && t2.sameMarkup(e2[n2]) ? e2[n2] = t2.withText(e2[n2].text + t2.text) : e2.push(t2);
  }
  function d(t2, e2, n2, r2) {
    let i2 = (e2 || t2).node(n2), s2 = 0, o2 = e2 ? e2.index(n2) : i2.childCount;
    t2 && (s2 = t2.index(n2), t2.depth > n2 ? s2++ : t2.textOffset && (f(t2.nodeAfter, r2), s2++));
    for (let t3 = s2; t3 < o2; t3++) f(i2.child(t3), r2);
    e2 && e2.depth == n2 && e2.textOffset && f(e2.nodeBefore, r2);
  }
  function m(t2, e2) {
    if (!t2.type.validContent(e2)) throw new a("Invalid content for node " + t2.type.name);
    return t2.copy(e2);
  }
  function g(t2, e2, n2) {
    let r2 = [];
    return d(null, t2, n2, r2), t2.depth > n2 && f(m(u(t2, e2, n2 + 1), g(t2, e2, n2 + 1)), r2), d(e2, null, n2, r2), new i(r2);
  }
  c.empty = new c(i.empty, 0, 0);
  class y {
    constructor(t2, e2, n2) {
      this.pos = t2, this.path = e2, this.parentOffset = n2, this.depth = e2.length / 3 - 1;
    }
    resolveDepth(t2) {
      return null == t2 ? this.depth : t2 < 0 ? this.depth + t2 : t2;
    }
    get parent() {
      return this.node(this.depth);
    }
    get doc() {
      return this.node(0);
    }
    node(t2) {
      return this.path[3 * this.resolveDepth(t2)];
    }
    index(t2) {
      return this.path[3 * this.resolveDepth(t2) + 1];
    }
    indexAfter(t2) {
      return t2 = this.resolveDepth(t2), this.index(t2) + (t2 != this.depth || this.textOffset ? 1 : 0);
    }
    start(t2) {
      return 0 == (t2 = this.resolveDepth(t2)) ? 0 : this.path[3 * t2 - 1] + 1;
    }
    end(t2) {
      return t2 = this.resolveDepth(t2), this.start(t2) + this.node(t2).content.size;
    }
    before(t2) {
      if (!(t2 = this.resolveDepth(t2))) throw RangeError("There is no position before the top-level node");
      return t2 == this.depth + 1 ? this.pos : this.path[3 * t2 - 1];
    }
    after(t2) {
      if (!(t2 = this.resolveDepth(t2))) throw RangeError("There is no position after the top-level node");
      return t2 == this.depth + 1 ? this.pos : this.path[3 * t2 - 1] + this.path[3 * t2].nodeSize;
    }
    get textOffset() {
      return this.pos - this.path[this.path.length - 1];
    }
    get nodeAfter() {
      let t2 = this.parent, e2 = this.index(this.depth);
      if (e2 == t2.childCount) return null;
      let n2 = this.pos - this.path[this.path.length - 1], r2 = t2.child(e2);
      return n2 ? t2.child(e2).cut(n2) : r2;
    }
    get nodeBefore() {
      let t2 = this.index(this.depth), e2 = this.pos - this.path[this.path.length - 1];
      return e2 ? this.parent.child(t2).cut(0, e2) : 0 == t2 ? null : this.parent.child(t2 - 1);
    }
    posAtIndex(t2, e2) {
      e2 = this.resolveDepth(e2);
      let n2 = this.path[3 * e2], r2 = 0 == e2 ? 0 : this.path[3 * e2 - 1] + 1;
      for (let e3 = 0; e3 < t2; e3++) r2 += n2.child(e3).nodeSize;
      return r2;
    }
    marks() {
      let t2 = this.parent, e2 = this.index();
      if (0 == t2.content.size) return l.none;
      if (this.textOffset) return t2.child(e2).marks;
      let n2 = t2.maybeChild(e2 - 1), r2 = t2.maybeChild(e2);
      if (!n2) {
        let t3 = n2;
        n2 = r2, r2 = t3;
      }
      let i2 = n2.marks;
      for (var s2 = 0; s2 < i2.length; s2++) false !== i2[s2].type.spec.inclusive || r2 && i2[s2].isInSet(r2.marks) || (i2 = i2[s2--].removeFromSet(i2));
      return i2;
    }
    marksAcross(t2) {
      let e2 = this.parent.maybeChild(this.index());
      if (!e2 || !e2.isInline) return null;
      let n2 = e2.marks, r2 = t2.parent.maybeChild(t2.index());
      for (var i2 = 0; i2 < n2.length; i2++) false !== n2[i2].type.spec.inclusive || r2 && n2[i2].isInSet(r2.marks) || (n2 = n2[i2--].removeFromSet(n2));
      return n2;
    }
    sharedDepth(t2) {
      for (let e2 = this.depth; e2 > 0; e2--) if (this.start(e2) <= t2 && this.end(e2) >= t2) return e2;
      return 0;
    }
    blockRange(t2 = this, e2) {
      if (t2.pos < this.pos) return t2.blockRange(this);
      for (let n2 = this.depth - (this.parent.inlineContent || this.pos == t2.pos ? 1 : 0); n2 >= 0; n2--) if (t2.pos <= this.end(n2) && (!e2 || e2(this.node(n2)))) return new S(this, t2, n2);
      return null;
    }
    sameParent(t2) {
      return this.pos - this.parentOffset == t2.pos - t2.parentOffset;
    }
    max(t2) {
      return t2.pos > this.pos ? t2 : this;
    }
    min(t2) {
      return t2.pos < this.pos ? t2 : this;
    }
    toString() {
      let t2 = "";
      for (let e2 = 1; e2 <= this.depth; e2++) t2 += (t2 ? "/" : "") + this.node(e2).type.name + "_" + this.index(e2 - 1);
      return t2 + ":" + this.parentOffset;
    }
    static resolve(t2, e2) {
      if (!(e2 >= 0 && e2 <= t2.content.size)) throw RangeError("Position " + e2 + " out of range");
      let n2 = [], r2 = 0, i2 = e2;
      for (let e3 = t2; ; ) {
        let { index: t3, offset: s2 } = e3.content.findIndex(i2), o2 = i2 - s2;
        if (n2.push(e3, t3, r2 + s2), !o2 || (e3 = e3.child(t3)).isText) break;
        i2 = o2 - 1, r2 += s2 + 1;
      }
      return new y(e2, n2, i2);
    }
    static resolveCached(t2, e2) {
      let n2 = w.get(t2);
      if (n2) for (let t3 = 0; t3 < n2.elts.length; t3++) {
        let r3 = n2.elts[t3];
        if (r3.pos == e2) return r3;
      }
      else w.set(t2, n2 = new x());
      let r2 = n2.elts[n2.i] = y.resolve(t2, e2);
      return n2.i = (n2.i + 1) % k, r2;
    }
  }
  class x {
    constructor() {
      this.elts = [], this.i = 0;
    }
  }
  let k = 12, w = /* @__PURE__ */ new WeakMap();
  class S {
    constructor(t2, e2, n2) {
      this.$from = t2, this.$to = e2, this.depth = n2;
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
  let v = /* @__PURE__ */ Object.create(null);
  class C {
    constructor(t2, e2, n2, r2 = l.none) {
      this.type = t2, this.attrs = e2, this.marks = r2, this.content = n2 || i.empty;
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
    child(t2) {
      return this.content.child(t2);
    }
    maybeChild(t2) {
      return this.content.maybeChild(t2);
    }
    forEach(t2) {
      this.content.forEach(t2);
    }
    nodesBetween(t2, e2, n2, r2 = 0) {
      this.content.nodesBetween(t2, e2, n2, r2, this);
    }
    descendants(t2) {
      this.nodesBetween(0, this.content.size, t2);
    }
    get textContent() {
      return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
    }
    textBetween(t2, e2, n2, r2) {
      return this.content.textBetween(t2, e2, n2, r2);
    }
    get firstChild() {
      return this.content.firstChild;
    }
    get lastChild() {
      return this.content.lastChild;
    }
    eq(t2) {
      return this == t2 || this.sameMarkup(t2) && this.content.eq(t2.content);
    }
    sameMarkup(t2) {
      return this.hasMarkup(t2.type, t2.attrs, t2.marks);
    }
    hasMarkup(t2, e2, n2) {
      return this.type == t2 && h(this.attrs, e2 || t2.defaultAttrs || v) && l.sameSet(this.marks, n2 || l.none);
    }
    copy(t2 = null) {
      return t2 == this.content ? this : new C(this.type, this.attrs, t2, this.marks);
    }
    mark(t2) {
      return t2 == this.marks ? this : new C(this.type, this.attrs, this.content, t2);
    }
    cut(t2, e2 = this.content.size) {
      return 0 == t2 && e2 == this.content.size ? this : this.copy(this.content.cut(t2, e2));
    }
    slice(t2, e2 = this.content.size, n2 = false) {
      if (t2 == e2) return c.empty;
      let r2 = this.resolve(t2), i2 = this.resolve(e2), s2 = n2 ? 0 : r2.sharedDepth(e2), o2 = r2.start(s2);
      return new c(r2.node(s2).content.cut(r2.pos - o2, i2.pos - o2), r2.depth - s2, i2.depth - s2);
    }
    replace(t2, e2, n2) {
      var r2 = this.resolve(t2), s2 = this.resolve(e2);
      if (n2.openStart > r2.depth) throw new a("Inserted content deeper than insertion position");
      if (r2.depth - n2.openStart != s2.depth - n2.openEnd) throw new a("Inconsistent open depths");
      return (function t3(e3, n3, r3, s3) {
        let o2 = e3.index(s3), h2 = e3.node(s3);
        if (o2 == n3.index(s3) && s3 < e3.depth - r3.openStart) {
          let i2 = t3(e3, n3, r3, s3 + 1);
          return h2.copy(h2.content.replaceChild(o2, i2));
        }
        if (!r3.content.size) return m(h2, g(e3, n3, s3));
        if (r3.openStart || r3.openEnd || e3.depth != s3 || n3.depth != s3) {
          let { start: t4, end: o3 } = (function(t5, e4) {
            let n4 = e4.depth - t5.openStart, r4 = e4.node(n4).copy(t5.content);
            for (let t6 = n4 - 1; t6 >= 0; t6--) r4 = e4.node(t6).copy(i.from(r4));
            return { start: r4.resolveNoCache(t5.openStart + n4), end: r4.resolveNoCache(r4.content.size - t5.openEnd - n4) };
          })(r3, e3);
          return m(h2, (function t5(e4, n4, r4, s4, o4) {
            let h3 = e4.depth > o4 && u(e4, n4, o4 + 1), l2 = s4.depth > o4 && u(r4, s4, o4 + 1), a2 = [];
            return d(null, e4, o4, a2), h3 && l2 && n4.index(o4) == r4.index(o4) ? (p(h3, l2), f(m(h3, t5(e4, n4, r4, s4, o4 + 1)), a2)) : (h3 && f(m(h3, g(e4, n4, o4 + 1)), a2), d(n4, r4, o4, a2), l2 && f(m(l2, g(r4, s4, o4 + 1)), a2)), d(s4, null, o4, a2), new i(a2);
          })(e3, t4, o3, n3, s3));
        }
        {
          let t4 = e3.parent, i2 = t4.content;
          return m(t4, i2.cut(0, e3.parentOffset).append(r3.content).append(i2.cut(n3.parentOffset)));
        }
      })(r2, s2, n2, 0);
    }
    nodeAt(t2) {
      for (let e2 = this; ; ) {
        let { index: n2, offset: r2 } = e2.content.findIndex(t2);
        if (!(e2 = e2.maybeChild(n2))) return null;
        if (r2 == t2 || e2.isText) return e2;
        t2 -= r2 + 1;
      }
    }
    childAfter(t2) {
      let { index: e2, offset: n2 } = this.content.findIndex(t2);
      return { node: this.content.maybeChild(e2), index: e2, offset: n2 };
    }
    childBefore(t2) {
      if (0 == t2) return { node: null, index: 0, offset: 0 };
      let { index: e2, offset: n2 } = this.content.findIndex(t2);
      if (n2 < t2) return { node: this.content.child(e2), index: e2, offset: n2 };
      let r2 = this.content.child(e2 - 1);
      return { node: r2, index: e2 - 1, offset: n2 - r2.nodeSize };
    }
    resolve(t2) {
      return y.resolveCached(this, t2);
    }
    resolveNoCache(t2) {
      return y.resolve(this, t2);
    }
    rangeHasMark(t2, e2, n2) {
      let r2 = false;
      return e2 > t2 && this.nodesBetween(t2, e2, (t3) => (n2.isInSet(t3.marks) && (r2 = true), !r2)), r2;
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
      let t2 = this.type.name;
      return this.content.size && (t2 += "(" + this.content.toStringInner() + ")"), E(this.marks, t2);
    }
    contentMatchAt(t2) {
      let e2 = this.type.contentMatch.matchFragment(this.content, 0, t2);
      if (!e2) throw Error("Called contentMatchAt on a node with invalid content");
      return e2;
    }
    canReplace(t2, e2, n2 = i.empty, r2 = 0, s2 = n2.childCount) {
      let o2 = this.contentMatchAt(t2).matchFragment(n2, r2, s2), h2 = o2 && o2.matchFragment(this.content, e2);
      if (!h2 || !h2.validEnd) return false;
      for (let t3 = r2; t3 < s2; t3++) if (!this.type.allowsMarks(n2.child(t3).marks)) return false;
      return true;
    }
    canReplaceWith(t2, e2, n2, r2) {
      if (r2 && !this.type.allowsMarks(r2)) return false;
      let i2 = this.contentMatchAt(t2).matchType(n2), s2 = i2 && i2.matchFragment(this.content, e2);
      return !!s2 && s2.validEnd;
    }
    canAppend(t2) {
      return t2.content.size ? this.canReplace(this.childCount, this.childCount, t2.content) : this.type.compatibleContent(t2.type);
    }
    check() {
      this.type.checkContent(this.content), this.type.checkAttrs(this.attrs);
      let t2 = l.none;
      for (let e2 = 0; e2 < this.marks.length; e2++) {
        let n2 = this.marks[e2];
        n2.type.checkAttrs(n2.attrs), t2 = n2.addToSet(t2);
      }
      if (!l.sameSet(t2, this.marks)) throw RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((t3) => t3.type.name)}`);
      this.content.forEach((t3) => t3.check());
    }
    toJSON() {
      let t2 = { type: this.type.name };
      for (let e2 in this.attrs) {
        t2.attrs = this.attrs;
        break;
      }
      return this.content.size && (t2.content = this.content.toJSON()), this.marks.length && (t2.marks = this.marks.map((t3) => t3.toJSON())), t2;
    }
    static fromJSON(t2, e2) {
      let n2;
      if (!e2) throw RangeError("Invalid input for Node.fromJSON");
      if (e2.marks) {
        if (!Array.isArray(e2.marks)) throw RangeError("Invalid mark data for Node.fromJSON");
        n2 = e2.marks.map(t2.markFromJSON);
      }
      if ("text" == e2.type) {
        if ("string" != typeof e2.text) throw RangeError("Invalid text node in JSON");
        return t2.text(e2.text, n2);
      }
      let r2 = i.fromJSON(t2, e2.content), s2 = t2.nodeType(e2.type).create(e2.attrs, r2, n2);
      return s2.type.checkAttrs(s2.attrs), s2;
    }
  }
  C.prototype.text = void 0;
  class b extends C {
    constructor(t2, e2, n2, r2) {
      if (super(t2, e2, null, r2), !n2) throw RangeError("Empty text nodes are not allowed");
      this.text = n2;
    }
    toString() {
      return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : E(this.marks, JSON.stringify(this.text));
    }
    get textContent() {
      return this.text;
    }
    textBetween(t2, e2) {
      return this.text.slice(t2, e2);
    }
    get nodeSize() {
      return this.text.length;
    }
    mark(t2) {
      return t2 == this.marks ? this : new b(this.type, this.attrs, this.text, t2);
    }
    withText(t2) {
      return t2 == this.text ? this : new b(this.type, this.attrs, t2, this.marks);
    }
    cut(t2 = 0, e2 = this.text.length) {
      return 0 == t2 && e2 == this.text.length ? this : this.withText(this.text.slice(t2, e2));
    }
    eq(t2) {
      return this.sameMarkup(t2) && this.text == t2.text;
    }
    toJSON() {
      let t2 = super.toJSON();
      return t2.text = this.text, t2;
    }
  }
  function E(t2, e2) {
    for (let n2 = t2.length - 1; n2 >= 0; n2--) e2 = t2[n2].type.name + "(" + e2 + ")";
    return e2;
  }
  class T {
    constructor(t2) {
      this.validEnd = t2, this.next = [], this.wrapCache = [];
    }
    static parse(t2, e2) {
      var n2;
      let r2, i2 = new O(t2, e2);
      if (null == i2.next) return T.empty;
      let s2 = (function t3(e3) {
        let n3 = [];
        do
          n3.push((function(e4) {
            let n4 = [];
            do
              n4.push((function(e5) {
                let n5 = (function(e6) {
                  if (e6.eat("(")) {
                    let n6 = t3(e6);
                    return e6.eat(")") || e6.err("Missing closing paren"), n6;
                  }
                  if (/\W/.test(e6.next)) e6.err("Unexpected token '" + e6.next + "'");
                  else {
                    let t4 = (function(t5, e7) {
                      let n6 = t5.nodeTypes, r3 = n6[e7];
                      if (r3) return [r3];
                      let i3 = [];
                      for (let t6 in n6) {
                        let r4 = n6[t6];
                        r4.isInGroup(e7) && i3.push(r4);
                      }
                      return 0 == i3.length && t5.err("No node type or group '" + e7 + "' found"), i3;
                    })(e6, e6.next).map((t5) => (null == e6.inline ? e6.inline = t5.isInline : e6.inline != t5.isInline && e6.err("Mixing inline and block content"), { type: "name", value: t5 }));
                    return e6.pos++, 1 == t4.length ? t4[0] : { type: "choice", exprs: t4 };
                  }
                })(e5);
                for (; ; ) if (e5.eat("+")) n5 = { type: "plus", expr: n5 };
                else if (e5.eat("*")) n5 = { type: "star", expr: n5 };
                else if (e5.eat("?")) n5 = { type: "opt", expr: n5 };
                else if (e5.eat("{")) n5 = (function(t4, e6) {
                  let n6 = A(t4), r3 = n6;
                  return t4.eat(",") && (r3 = "}" != t4.next ? A(t4) : -1), t4.eat("}") || t4.err("Unclosed braced range"), { type: "range", min: n6, max: r3, expr: e6 };
                })(e5, n5);
                else break;
                return n5;
              })(e4));
            while (e4.next && ")" != e4.next && "|" != e4.next);
            return 1 == n4.length ? n4[0] : { type: "seq", exprs: n4 };
          })(e3));
        while (e3.eat("|"));
        return 1 == n3.length ? n3[0] : { type: "choice", exprs: n3 };
      })(i2);
      i2.next && i2.err("Unexpected trailing text");
      let o2 = (n2 = (function(t3) {
        let e3 = [[]];
        return i3((function t4(e4, s3) {
          if ("choice" == e4.type) return e4.exprs.reduce((e5, n4) => e5.concat(t4(n4, s3)), []);
          if ("seq" == e4.type) for (let r4 = 0; ; r4++) {
            let o3 = t4(e4.exprs[r4], s3);
            if (r4 == e4.exprs.length - 1) return o3;
            i3(o3, s3 = n3());
          }
          else if ("star" == e4.type) {
            let o3 = n3();
            return r3(s3, o3), i3(t4(e4.expr, o3), o3), [r3(o3)];
          } else if ("plus" == e4.type) {
            let o3 = n3();
            return i3(t4(e4.expr, s3), o3), i3(t4(e4.expr, o3), o3), [r3(o3)];
          } else if ("opt" == e4.type) return [r3(s3)].concat(t4(e4.expr, s3));
          else if ("range" == e4.type) {
            let o3 = s3;
            for (let r4 = 0; r4 < e4.min; r4++) {
              let r5 = n3();
              i3(t4(e4.expr, o3), r5), o3 = r5;
            }
            if (-1 == e4.max) i3(t4(e4.expr, o3), o3);
            else for (let s4 = e4.min; s4 < e4.max; s4++) {
              let s5 = n3();
              r3(o3, s5), i3(t4(e4.expr, o3), s5), o3 = s5;
            }
            return [r3(o3)];
          } else if ("name" == e4.type) return [r3(s3, void 0, e4.value)];
          else throw Error("Unknown expr type");
        })(t3, 0), n3()), e3;
        function n3() {
          return e3.push([]) - 1;
        }
        function r3(t4, n4, r4) {
          let i4 = { term: r4, to: n4 };
          return e3[t4].push(i4), i4;
        }
        function i3(t4, e4) {
          t4.forEach((t5) => t5.to = e4);
        }
      })(s2), r2 = /* @__PURE__ */ Object.create(null), (function t3(e3) {
        let i3 = [];
        e3.forEach((t4) => {
          n2[t4].forEach(({ term: t5, to: e4 }) => {
            let r3;
            if (t5) {
              for (let e5 = 0; e5 < i3.length; e5++) i3[e5][0] == t5 && (r3 = i3[e5][1]);
              z(n2, e4).forEach((e5) => {
                r3 || i3.push([t5, r3 = []]), -1 == r3.indexOf(e5) && r3.push(e5);
              });
            }
          });
        });
        let s3 = r2[e3.join(",")] = new T(e3.indexOf(n2.length - 1) > -1);
        for (let e4 = 0; e4 < i3.length; e4++) {
          let n3 = i3[e4][1].sort(M);
          s3.next.push({ type: i3[e4][0], next: r2[n3.join(",")] || t3(n3) });
        }
        return s3;
      })(z(n2, 0)));
      return (function(t3, e3) {
        for (let n3 = 0, r3 = [t3]; n3 < r3.length; n3++) {
          let t4 = r3[n3], i3 = !t4.validEnd, s3 = [];
          for (let e4 = 0; e4 < t4.next.length; e4++) {
            let { type: n4, next: o3 } = t4.next[e4];
            s3.push(n4.name), i3 && !(n4.isText || n4.hasRequiredAttrs()) && (i3 = false), -1 == r3.indexOf(o3) && r3.push(o3);
          }
          i3 && e3.err("Only non-generatable nodes (" + s3.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
        }
      })(o2, i2), o2;
    }
    matchType(t2) {
      for (let e2 = 0; e2 < this.next.length; e2++) if (this.next[e2].type == t2) return this.next[e2].next;
      return null;
    }
    matchFragment(t2, e2 = 0, n2 = t2.childCount) {
      let r2 = this;
      for (let i2 = e2; r2 && i2 < n2; i2++) r2 = r2.matchType(t2.child(i2).type);
      return r2;
    }
    get inlineContent() {
      return 0 != this.next.length && this.next[0].type.isInline;
    }
    get defaultType() {
      for (let t2 = 0; t2 < this.next.length; t2++) {
        let { type: e2 } = this.next[t2];
        if (!(e2.isText || e2.hasRequiredAttrs())) return e2;
      }
      return null;
    }
    compatible(t2) {
      for (let e2 = 0; e2 < this.next.length; e2++) for (let n2 = 0; n2 < t2.next.length; n2++) if (this.next[e2].type == t2.next[n2].type) return true;
      return false;
    }
    fillBefore(t2, e2 = false, n2 = 0) {
      let r2 = [this];
      return (function s2(o2, h2) {
        let l2 = o2.matchFragment(t2, n2);
        if (l2 && (!e2 || l2.validEnd)) return i.from(h2.map((t3) => t3.createAndFill()));
        for (let t3 = 0; t3 < o2.next.length; t3++) {
          let { type: e3, next: n3 } = o2.next[t3];
          if (!(e3.isText || e3.hasRequiredAttrs()) && -1 == r2.indexOf(n3)) {
            r2.push(n3);
            let t4 = s2(n3, h2.concat(e3));
            if (t4) return t4;
          }
        }
        return null;
      })(this, []);
    }
    findWrapping(t2) {
      for (let e3 = 0; e3 < this.wrapCache.length; e3 += 2) if (this.wrapCache[e3] == t2) return this.wrapCache[e3 + 1];
      let e2 = this.computeWrapping(t2);
      return this.wrapCache.push(t2, e2), e2;
    }
    computeWrapping(t2) {
      let e2 = /* @__PURE__ */ Object.create(null), n2 = [{ match: this, type: null, via: null }];
      for (; n2.length; ) {
        let r2 = n2.shift(), i2 = r2.match;
        if (i2.matchType(t2)) {
          let t3 = [];
          for (let e3 = r2; e3.type; e3 = e3.via) t3.push(e3.type);
          return t3.reverse();
        }
        for (let t3 = 0; t3 < i2.next.length; t3++) {
          let { type: s2, next: o2 } = i2.next[t3];
          s2.isLeaf || s2.hasRequiredAttrs() || s2.name in e2 || r2.type && !o2.validEnd || (n2.push({ match: s2.contentMatch, type: s2, via: r2 }), e2[s2.name] = true);
        }
      }
      return null;
    }
    get edgeCount() {
      return this.next.length;
    }
    edge(t2) {
      if (t2 >= this.next.length) throw RangeError(`There's no ${t2}th edge in this content match`);
      return this.next[t2];
    }
    toString() {
      let t2 = [];
      return !(function e2(n2) {
        t2.push(n2);
        for (let r2 = 0; r2 < n2.next.length; r2++) -1 == t2.indexOf(n2.next[r2].next) && e2(n2.next[r2].next);
      })(this), t2.map((e2, n2) => {
        let r2 = n2 + (e2.validEnd ? "*" : " ") + " ";
        for (let n3 = 0; n3 < e2.next.length; n3++) r2 += (n3 ? ", " : "") + e2.next[n3].type.name + "->" + t2.indexOf(e2.next[n3].next);
        return r2;
      }).join("\n");
    }
  }
  T.empty = new T(true);
  class O {
    constructor(t2, e2) {
      this.string = t2, this.nodeTypes = e2, this.inline = null, this.pos = 0, this.tokens = t2.split(/\s*(?=\b|\W|$)/), "" == this.tokens[this.tokens.length - 1] && this.tokens.pop(), "" == this.tokens[0] && this.tokens.shift();
    }
    get next() {
      return this.tokens[this.pos];
    }
    eat(t2) {
      return this.next == t2 && (this.pos++ || true);
    }
    err(t2) {
      throw SyntaxError(t2 + " (in content expression '" + this.string + "')");
    }
  }
  function A(t2) {
    /\D/.test(t2.next) && t2.err("Expected number, got '" + t2.next + "'");
    let e2 = Number(t2.next);
    return t2.pos++, e2;
  }
  function M(t2, e2) {
    return e2 - t2;
  }
  function z(t2, e2) {
    let n2 = [];
    return (function e3(r2) {
      let i2 = t2[r2];
      if (1 == i2.length && !i2[0].term) return e3(i2[0].to);
      n2.push(r2);
      for (let t3 = 0; t3 < i2.length; t3++) {
        let { term: r3, to: s2 } = i2[t3];
        r3 || -1 != n2.indexOf(s2) || e3(s2);
      }
    })(e2), n2.sort(M);
  }
  function N(t2) {
    let e2 = /* @__PURE__ */ Object.create(null);
    for (let n2 in t2) {
      let r2 = t2[n2];
      if (!r2.hasDefault) return null;
      e2[n2] = r2.default;
    }
    return e2;
  }
  function R(t2, e2) {
    let n2 = /* @__PURE__ */ Object.create(null);
    for (let r2 in t2) {
      let i2 = e2 && e2[r2];
      if (void 0 === i2) {
        let e3 = t2[r2];
        if (e3.hasDefault) i2 = e3.default;
        else throw RangeError("No value supplied for attribute " + r2);
      }
      n2[r2] = i2;
    }
    return n2;
  }
  function I(t2, e2, n2, r2) {
    for (let i2 in e2) if (!(i2 in t2)) throw RangeError(`Unsupported attribute ${i2} for ${n2} of type ${r2}`);
    for (let n3 in t2) t2[n3].validate && t2[n3].validate(e2[n3]);
  }
  function B(t2, e2) {
    let n2 = /* @__PURE__ */ Object.create(null);
    if (e2) for (let r2 in e2) n2[r2] = new P(t2, r2, e2[r2]);
    return n2;
  }
  class F {
    constructor(t2, e2, n2) {
      this.name = t2, this.schema = e2, this.spec = n2, this.markSet = null, this.groups = n2.group ? n2.group.split(" ") : [], this.attrs = B(t2, n2.attrs), this.defaultAttrs = N(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(n2.inline || "text" == t2), this.isText = "text" == t2;
    }
    get isInline() {
      return !this.isBlock;
    }
    get isTextblock() {
      return this.isBlock && this.inlineContent;
    }
    get isLeaf() {
      return this.contentMatch == T.empty;
    }
    get isAtom() {
      return this.isLeaf || !!this.spec.atom;
    }
    isInGroup(t2) {
      return this.groups.indexOf(t2) > -1;
    }
    get whitespace() {
      return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
    }
    hasRequiredAttrs() {
      for (let t2 in this.attrs) if (this.attrs[t2].isRequired) return true;
      return false;
    }
    compatibleContent(t2) {
      return this == t2 || this.contentMatch.compatible(t2.contentMatch);
    }
    computeAttrs(t2) {
      return !t2 && this.defaultAttrs ? this.defaultAttrs : R(this.attrs, t2);
    }
    create(t2 = null, e2, n2) {
      if (this.isText) throw Error("NodeType.create can't construct text nodes");
      return new C(this, this.computeAttrs(t2), i.from(e2), l.setFrom(n2));
    }
    createChecked(t2 = null, e2, n2) {
      return e2 = i.from(e2), this.checkContent(e2), new C(this, this.computeAttrs(t2), e2, l.setFrom(n2));
    }
    createAndFill(t2 = null, e2, n2) {
      if (t2 = this.computeAttrs(t2), (e2 = i.from(e2)).size) {
        let t3 = this.contentMatch.fillBefore(e2);
        if (!t3) return null;
        e2 = t3.append(e2);
      }
      let r2 = this.contentMatch.matchFragment(e2), s2 = r2 && r2.fillBefore(i.empty, true);
      return s2 ? new C(this, t2, e2.append(s2), l.setFrom(n2)) : null;
    }
    validContent(t2) {
      let e2 = this.contentMatch.matchFragment(t2);
      if (!e2 || !e2.validEnd) return false;
      for (let e3 = 0; e3 < t2.childCount; e3++) if (!this.allowsMarks(t2.child(e3).marks)) return false;
      return true;
    }
    checkContent(t2) {
      if (!this.validContent(t2)) throw RangeError(`Invalid content for node ${this.name}: ${t2.toString().slice(0, 50)}`);
    }
    checkAttrs(t2) {
      I(this.attrs, t2, "node", this.name);
    }
    allowsMarkType(t2) {
      return null == this.markSet || this.markSet.indexOf(t2) > -1;
    }
    allowsMarks(t2) {
      if (null == this.markSet) return true;
      for (let e2 = 0; e2 < t2.length; e2++) if (!this.allowsMarkType(t2[e2].type)) return false;
      return true;
    }
    allowedMarks(t2) {
      let e2;
      if (null == this.markSet) return t2;
      for (let n2 = 0; n2 < t2.length; n2++) this.allowsMarkType(t2[n2].type) ? e2 && e2.push(t2[n2]) : e2 || (e2 = t2.slice(0, n2));
      return e2 ? e2.length ? e2 : l.none : t2;
    }
    static compile(t2, e2) {
      let n2 = /* @__PURE__ */ Object.create(null);
      t2.forEach((t3, r3) => n2[t3] = new F(t3, e2, r3));
      let r2 = e2.spec.topNode || "doc";
      if (!n2[r2]) throw RangeError("Schema is missing its top node type ('" + r2 + "')");
      if (!n2.text) throw RangeError("Every schema needs a 'text' type");
      for (let t3 in n2.text.attrs) throw RangeError("The text node type should not have attributes");
      return n2;
    }
  }
  class P {
    constructor(t2, e2, n2) {
      let r2;
      this.hasDefault = Object.prototype.hasOwnProperty.call(n2, "default"), this.default = n2.default, this.validate = "string" == typeof n2.validate ? (r2 = n2.validate.split("|"), (n3) => {
        let i2 = null === n3 ? "null" : typeof n3;
        if (0 > r2.indexOf(i2)) throw RangeError(`Expected value of type ${r2} for attribute ${e2} on type ${t2}, got ${i2}`);
      }) : n2.validate;
    }
    get isRequired() {
      return !this.hasDefault;
    }
  }
  class D {
    constructor(t2, e2, n2, r2) {
      this.name = t2, this.rank = e2, this.schema = n2, this.spec = r2, this.attrs = B(t2, r2.attrs), this.excluded = null;
      let i2 = N(this.attrs);
      this.instance = i2 ? new l(this, i2) : null;
    }
    create(t2 = null) {
      return !t2 && this.instance ? this.instance : new l(this, R(this.attrs, t2));
    }
    static compile(t2, e2) {
      let n2 = /* @__PURE__ */ Object.create(null), r2 = 0;
      return t2.forEach((t3, i2) => n2[t3] = new D(t3, r2++, e2, i2)), n2;
    }
    removeFromSet(t2) {
      for (var e2 = 0; e2 < t2.length; e2++) t2[e2].type == this && (t2 = t2.slice(0, e2).concat(t2.slice(e2 + 1)), e2--);
      return t2;
    }
    isInSet(t2) {
      for (let e2 = 0; e2 < t2.length; e2++) if (t2[e2].type == this) return t2[e2];
    }
    checkAttrs(t2) {
      I(this.attrs, t2, "mark", this.name);
    }
    excludes(t2) {
      return this.excluded.indexOf(t2) > -1;
    }
  }
  function J(t2, e2) {
    let n2 = [];
    for (let r2 = 0; r2 < e2.length; r2++) {
      let i2 = e2[r2], s2 = t2.marks[i2], o2 = s2;
      if (s2) n2.push(s2);
      else for (let e3 in t2.marks) {
        let r3 = t2.marks[e3];
        ("_" == i2 || r3.spec.group && r3.spec.group.split(" ").indexOf(i2) > -1) && n2.push(o2 = r3);
      }
      if (!o2) throw SyntaxError("Unknown mark type: '" + e2[r2] + "'");
    }
    return n2;
  }
  class $ {
    constructor(t2, e2) {
      this.schema = t2, this.rules = e2, this.tags = [], this.styles = [];
      let n2 = this.matchedStyles = [];
      e2.forEach((t3) => {
        if (null != t3.tag) this.tags.push(t3);
        else if (null != t3.style) {
          let e3 = /[^=]*/.exec(t3.style)[0];
          0 > n2.indexOf(e3) && n2.push(e3), this.styles.push(t3);
        }
      }), this.normalizeLists = !this.tags.some((e3) => {
        if (!/^(ul|ol)\b/.test(e3.tag) || !e3.node) return false;
        let n3 = t2.nodes[e3.node];
        return n3.contentMatch.matchType(n3);
      });
    }
    parse(t2, e2 = {}) {
      let n2 = new G(this, e2, false);
      return n2.addAll(t2, l.none, e2.from, e2.to), n2.finish();
    }
    parseSlice(t2, e2 = {}) {
      let n2 = new G(this, e2, true);
      return n2.addAll(t2, l.none, e2.from, e2.to), c.maxOpen(n2.finish());
    }
    matchTag(t2, e2, n2) {
      for (let s2 = n2 ? this.tags.indexOf(n2) + 1 : 0; s2 < this.tags.length; s2++) {
        var r2, i2;
        let n3 = this.tags[s2];
        if (r2 = t2, i2 = n3.tag, (r2.matches || r2.msMatchesSelector || r2.webkitMatchesSelector || r2.mozMatchesSelector).call(r2, i2) && (void 0 === n3.namespace || t2.namespaceURI == n3.namespace) && (!n3.context || e2.matchesContext(n3.context))) {
          if (n3.getAttrs) {
            let e3 = n3.getAttrs(t2);
            if (false === e3) continue;
            n3.attrs = e3 || void 0;
          }
          return n3;
        }
      }
    }
    matchStyle(t2, e2, n2, r2) {
      for (let i2 = r2 ? this.styles.indexOf(r2) + 1 : 0; i2 < this.styles.length; i2++) {
        let r3 = this.styles[i2], s2 = r3.style;
        if (0 == s2.indexOf(t2) && (!r3.context || n2.matchesContext(r3.context)) && (!(s2.length > t2.length) || 61 == s2.charCodeAt(t2.length) && s2.slice(t2.length + 1) == e2)) {
          if (r3.getAttrs) {
            let t3 = r3.getAttrs(e2);
            if (false === t3) continue;
            r3.attrs = t3 || void 0;
          }
          return r3;
        }
      }
    }
    static schemaRules(t2) {
      let e2 = [];
      function n2(t3) {
        let n3 = null == t3.priority ? 50 : t3.priority, r2 = 0;
        for (; r2 < e2.length; r2++) {
          let t4 = e2[r2];
          if ((null == t4.priority ? 50 : t4.priority) < n3) break;
        }
        e2.splice(r2, 0, t3);
      }
      for (let e3 in t2.marks) {
        let r2 = t2.marks[e3].spec.parseDOM;
        r2 && r2.forEach((t3) => {
          n2(t3 = V(t3)), t3.mark || t3.ignore || t3.clearMark || (t3.mark = e3);
        });
      }
      for (let e3 in t2.nodes) {
        let r2 = t2.nodes[e3].spec.parseDOM;
        r2 && r2.forEach((t3) => {
          n2(t3 = V(t3)), t3.node || t3.ignore || t3.mark || (t3.node = e3);
        });
      }
      return e2;
    }
    static fromSchema(t2) {
      return t2.cached.domParser || (t2.cached.domParser = new $(t2, $.schemaRules(t2)));
    }
  }
  let j = { address: true, article: true, aside: true, blockquote: true, body: true, canvas: true, dd: true, div: true, dl: true, fieldset: true, figcaption: true, figure: true, footer: true, form: true, h1: true, h2: true, h3: true, h4: true, h5: true, h6: true, header: true, hgroup: true, hr: true, li: true, noscript: true, ol: true, output: true, p: true, pre: true, section: true, table: true, tfoot: true, ul: true }, q = { head: true, noscript: true, object: true, script: true, style: true, title: true }, L = { ol: true, ul: true };
  function W(t2, e2, n2) {
    return null != e2 ? !!e2 | 2 * ("full" === e2) : t2 && "pre" == t2.whitespace ? 3 : -5 & n2;
  }
  class U {
    constructor(t2, e2, n2, r2, i2, s2) {
      this.type = t2, this.attrs = e2, this.marks = n2, this.solid = r2, this.options = s2, this.content = [], this.activeMarks = l.none, this.match = i2 || (4 & s2 ? null : t2.contentMatch);
    }
    findWrapping(t2) {
      if (!this.match) {
        if (!this.type) return [];
        let e2 = this.type.contentMatch.fillBefore(i.from(t2));
        if (e2) this.match = this.type.contentMatch.matchFragment(e2);
        else {
          let e3 = this.type.contentMatch, n2;
          return (n2 = e3.findWrapping(t2.type)) ? (this.match = e3, n2) : null;
        }
      }
      return this.match.findWrapping(t2.type);
    }
    finish(t2) {
      if (!(1 & this.options)) {
        let t3 = this.content[this.content.length - 1], e3;
        t3 && t3.isText && (e3 = /[ \t\r\n\u000c]+$/.exec(t3.text)) && (t3.text.length == e3[0].length ? this.content.pop() : this.content[this.content.length - 1] = t3.withText(t3.text.slice(0, t3.text.length - e3[0].length)));
      }
      let e2 = i.from(this.content);
      return !t2 && this.match && (e2 = e2.append(this.match.fillBefore(i.empty, true))), this.type ? this.type.create(this.attrs, e2, this.marks) : e2;
    }
    inlineContext(t2) {
      return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : t2.parentNode && !j.hasOwnProperty(t2.parentNode.nodeName.toLowerCase());
    }
  }
  class G {
    constructor(t2, e2, n2) {
      this.parser = t2, this.options = e2, this.isOpen = n2, this.open = 0, this.localPreserveWS = false;
      let r2 = e2.topNode, i2, s2 = W(null, e2.preserveWhitespace, 0) | 4 * !!n2;
      i2 = r2 ? new U(r2.type, r2.attrs, l.none, true, e2.topMatch || r2.type.contentMatch, s2) : n2 ? new U(null, null, l.none, true, null, s2) : new U(t2.schema.topNodeType, null, l.none, true, null, s2), this.nodes = [i2], this.find = e2.findPositions, this.needsBlock = false;
    }
    get top() {
      return this.nodes[this.open];
    }
    addDOM(t2, e2) {
      3 == t2.nodeType ? this.addTextNode(t2, e2) : 1 == t2.nodeType && this.addElement(t2, e2);
    }
    addTextNode(t2, e2) {
      let n2 = t2.nodeValue, r2 = this.top, i2 = 2 & r2.options ? "full" : this.localPreserveWS || (1 & r2.options) > 0, { schema: s2 } = this.parser;
      if ("full" === i2 || r2.inlineContext(t2) || /[^ \t\r\n\u000c]/.test(n2)) {
        if (i2) if ("full" === i2) n2 = n2.replace(/\r\n?/g, "\n");
        else if (s2.linebreakReplacement && /[\r\n]/.test(n2) && this.top.findWrapping(s2.linebreakReplacement.create())) {
          let t3 = n2.split(/\r?\n|\r/);
          for (let n3 = 0; n3 < t3.length; n3++) n3 && this.insertNode(s2.linebreakReplacement.create(), e2, true), t3[n3] && this.insertNode(s2.text(t3[n3]), e2, !/\S/.test(t3[n3]));
          n2 = "";
        } else n2 = n2.replace(/\r?\n|\r/g, " ");
        else if (n2 = n2.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(n2) && this.open == this.nodes.length - 1) {
          let e3 = r2.content[r2.content.length - 1], i3 = t2.previousSibling;
          (!e3 || i3 && "BR" == i3.nodeName || e3.isText && /[ \t\r\n\u000c]$/.test(e3.text)) && (n2 = n2.slice(1));
        }
        n2 && this.insertNode(s2.text(n2), e2, !/\S/.test(n2)), this.findInText(t2);
      } else this.findInside(t2);
    }
    addElement(t2, e2, n2) {
      let r2 = this.localPreserveWS, i2 = this.top;
      ("PRE" == t2.tagName || /pre/.test(t2.style && t2.style.whiteSpace)) && (this.localPreserveWS = true);
      let s2 = t2.nodeName.toLowerCase(), o2;
      L.hasOwnProperty(s2) && this.parser.normalizeLists && (function(t3) {
        for (let e3 = t3.firstChild, n3 = null; e3; e3 = e3.nextSibling) {
          let t4 = 1 == e3.nodeType ? e3.nodeName.toLowerCase() : null;
          t4 && L.hasOwnProperty(t4) && n3 ? (n3.appendChild(e3), e3 = n3) : "li" == t4 ? n3 = e3 : t4 && (n3 = null);
        }
      })(t2);
      let h2 = this.options.ruleFromNode && this.options.ruleFromNode(t2) || (o2 = this.parser.matchTag(t2, this, n2));
      t: if (h2 ? h2.ignore : q.hasOwnProperty(s2)) this.findInside(t2), this.ignoreFallback(t2, e2);
      else if (!h2 || h2.skip || h2.closeParent) {
        h2 && h2.closeParent ? this.open = Math.max(0, this.open - 1) : h2 && h2.skip.nodeType && (t2 = h2.skip);
        let n3, r3 = this.needsBlock;
        if (j.hasOwnProperty(s2)) i2.content.length && i2.content[0].isInline && this.open && (this.open--, i2 = this.top), n3 = true, i2.type || (this.needsBlock = true);
        else if (!t2.firstChild) {
          this.leafFallback(t2, e2);
          break t;
        }
        let o3 = h2 && h2.skip ? e2 : this.readStyles(t2, e2);
        o3 && this.addAll(t2, o3), n3 && this.sync(i2), this.needsBlock = r3;
      } else {
        let n3 = this.readStyles(t2, e2);
        n3 && this.addElementByRule(t2, h2, n3, false === h2.consuming ? o2 : void 0);
      }
      this.localPreserveWS = r2;
    }
    leafFallback(t2, e2) {
      "BR" == t2.nodeName && this.top.type && this.top.type.inlineContent && this.addTextNode(t2.ownerDocument.createTextNode("\n"), e2);
    }
    ignoreFallback(t2, e2) {
      "BR" != t2.nodeName || this.top.type && this.top.type.inlineContent || this.findPlace(this.parser.schema.text("-"), e2, true);
    }
    readStyles(t2, e2) {
      let n2 = t2.style;
      if (n2 && n2.length) for (let t3 = 0; t3 < this.parser.matchedStyles.length; t3++) {
        let r2 = this.parser.matchedStyles[t3], i2 = n2.getPropertyValue(r2);
        if (i2) for (let t4; ; ) {
          let n3 = this.parser.matchStyle(r2, i2, this, t4);
          if (!n3) break;
          if (n3.ignore) return null;
          if (e2 = n3.clearMark ? e2.filter((t5) => !n3.clearMark(t5)) : e2.concat(this.parser.schema.marks[n3.mark].create(n3.attrs)), false === n3.consuming) t4 = n3;
          else break;
        }
      }
      return e2;
    }
    addElementByRule(t2, e2, n2, r2) {
      let i2, s2;
      if (e2.node) if ((s2 = this.parser.schema.nodes[e2.node]).isLeaf) this.insertNode(s2.create(e2.attrs), n2, "BR" == t2.nodeName) || this.leafFallback(t2, n2);
      else {
        let t3 = this.enter(s2, e2.attrs || null, n2, e2.preserveWhitespace);
        t3 && (i2 = true, n2 = t3);
      }
      else {
        let t3 = this.parser.schema.marks[e2.mark];
        n2 = n2.concat(t3.create(e2.attrs));
      }
      let o2 = this.top;
      if (s2 && s2.isLeaf) this.findInside(t2);
      else if (r2) this.addElement(t2, n2, r2);
      else if (e2.getContent) this.findInside(t2), e2.getContent(t2, this.parser.schema).forEach((t3) => this.insertNode(t3, n2, false));
      else {
        let r3 = t2;
        "string" == typeof e2.contentElement ? r3 = t2.querySelector(e2.contentElement) : "function" == typeof e2.contentElement ? r3 = e2.contentElement(t2) : e2.contentElement && (r3 = e2.contentElement), this.findAround(t2, r3, true), this.addAll(r3, n2), this.findAround(t2, r3, false);
      }
      i2 && this.sync(o2) && this.open--;
    }
    addAll(t2, e2, n2, r2) {
      let i2 = n2 || 0;
      for (let s2 = n2 ? t2.childNodes[n2] : t2.firstChild, o2 = null == r2 ? null : t2.childNodes[r2]; s2 != o2; s2 = s2.nextSibling, ++i2) this.findAtPoint(t2, i2), this.addDOM(s2, e2);
      this.findAtPoint(t2, i2);
    }
    findPlace(t2, e2, n2) {
      let r2, i2;
      for (let e3 = this.open, s2 = 0; e3 >= 0; e3--) {
        let o2 = this.nodes[e3], h2 = o2.findWrapping(t2);
        if (h2 && (!r2 || r2.length > h2.length + s2) && (r2 = h2, i2 = o2, !h2.length)) break;
        if (o2.solid) {
          if (n2) break;
          s2 += 2;
        }
      }
      if (!r2) return null;
      this.sync(i2);
      for (let t3 = 0; t3 < r2.length; t3++) e2 = this.enterInner(r2[t3], null, e2, false);
      return e2;
    }
    insertNode(t2, e2, n2) {
      if (t2.isInline && this.needsBlock && !this.top.type) {
        let t3 = this.textblockFromContext();
        t3 && (e2 = this.enterInner(t3, null, e2));
      }
      let r2 = this.findPlace(t2, e2, n2);
      if (r2) {
        this.closeExtra();
        let e3 = this.top;
        e3.match && (e3.match = e3.match.matchType(t2.type));
        let n3 = l.none;
        for (let i2 of r2.concat(t2.marks)) (e3.type ? e3.type.allowsMarkType(i2.type) : _(i2.type, t2.type)) && (n3 = i2.addToSet(n3));
        return e3.content.push(t2.mark(n3)), true;
      }
      return false;
    }
    enter(t2, e2, n2, r2) {
      let i2 = this.findPlace(t2.create(e2), n2, false);
      return i2 && (i2 = this.enterInner(t2, e2, n2, true, r2)), i2;
    }
    enterInner(t2, e2, n2, r2 = false, i2) {
      this.closeExtra();
      let s2 = this.top;
      s2.match = s2.match && s2.match.matchType(t2);
      let o2 = W(t2, i2, s2.options);
      4 & s2.options && 0 == s2.content.length && (o2 |= 4);
      let h2 = l.none;
      return n2 = n2.filter((e3) => (s2.type ? !s2.type.allowsMarkType(e3.type) : !_(e3.type, t2)) || (h2 = e3.addToSet(h2), false)), this.nodes.push(new U(t2, e2, h2, r2, null, o2)), this.open++, n2;
    }
    closeExtra(t2 = false) {
      let e2 = this.nodes.length - 1;
      if (e2 > this.open) {
        for (; e2 > this.open; e2--) this.nodes[e2 - 1].content.push(this.nodes[e2].finish(t2));
        this.nodes.length = this.open + 1;
      }
    }
    finish() {
      return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
    }
    sync(t2) {
      for (let e2 = this.open; e2 >= 0; e2--) if (this.nodes[e2] == t2) return this.open = e2, true;
      else this.localPreserveWS && (this.nodes[e2].options |= 1);
      return false;
    }
    get currentPos() {
      this.closeExtra();
      let t2 = 0;
      for (let e2 = this.open; e2 >= 0; e2--) {
        let n2 = this.nodes[e2].content;
        for (let e3 = n2.length - 1; e3 >= 0; e3--) t2 += n2[e3].nodeSize;
        e2 && t2++;
      }
      return t2;
    }
    findAtPoint(t2, e2) {
      if (this.find) for (let n2 = 0; n2 < this.find.length; n2++) this.find[n2].node == t2 && this.find[n2].offset == e2 && (this.find[n2].pos = this.currentPos);
    }
    findInside(t2) {
      if (this.find) for (let e2 = 0; e2 < this.find.length; e2++) null == this.find[e2].pos && 1 == t2.nodeType && t2.contains(this.find[e2].node) && (this.find[e2].pos = this.currentPos);
    }
    findAround(t2, e2, n2) {
      if (t2 != e2 && this.find) for (let r2 = 0; r2 < this.find.length; r2++) null == this.find[r2].pos && 1 == t2.nodeType && t2.contains(this.find[r2].node) && e2.compareDocumentPosition(this.find[r2].node) & (n2 ? 2 : 4) && (this.find[r2].pos = this.currentPos);
    }
    findInText(t2) {
      if (this.find) for (let e2 = 0; e2 < this.find.length; e2++) this.find[e2].node == t2 && (this.find[e2].pos = this.currentPos - (t2.nodeValue.length - this.find[e2].offset));
    }
    matchesContext(t2) {
      if (t2.indexOf("|") > -1) return t2.split(/\s*\|\s*/).some(this.matchesContext, this);
      let e2 = t2.split("/"), n2 = this.options.context, r2 = !this.isOpen && (!n2 || n2.parent.type == this.nodes[0].type), i2 = -(n2 ? n2.depth + 1 : 0) + +!r2, s2 = (t3, o2) => {
        for (; t3 >= 0; t3--) {
          let h2 = e2[t3];
          if ("" == h2) {
            if (t3 == e2.length - 1 || 0 == t3) continue;
            for (; o2 >= i2; o2--) if (s2(t3 - 1, o2)) return true;
            return false;
          }
          {
            let t4 = o2 > 0 || 0 == o2 && r2 ? this.nodes[o2].type : n2 && o2 >= i2 ? n2.node(o2 - i2).type : null;
            if (!t4 || t4.name != h2 && !t4.isInGroup(h2)) return false;
            o2--;
          }
        }
        return true;
      };
      return s2(e2.length - 1, this.open);
    }
    textblockFromContext() {
      let t2 = this.options.context;
      if (t2) for (let e2 = t2.depth; e2 >= 0; e2--) {
        let n2 = t2.node(e2).contentMatchAt(t2.indexAfter(e2)).defaultType;
        if (n2 && n2.isTextblock && n2.defaultAttrs) return n2;
      }
      for (let t3 in this.parser.schema.nodes) {
        let e2 = this.parser.schema.nodes[t3];
        if (e2.isTextblock && e2.defaultAttrs) return e2;
      }
    }
  }
  function V(t2) {
    let e2 = {};
    for (let n2 in t2) e2[n2] = t2[n2];
    return e2;
  }
  function _(t2, e2) {
    let n2 = e2.schema.nodes;
    for (let r2 in n2) {
      let i2 = n2[r2];
      if (!i2.allowsMarkType(t2)) continue;
      let s2 = [], o2 = (t3) => {
        s2.push(t3);
        for (let n3 = 0; n3 < t3.edgeCount; n3++) {
          let { type: r3, next: i3 } = t3.edge(n3);
          if (r3 == e2 || 0 > s2.indexOf(i3) && o2(i3)) return true;
        }
      };
      if (o2(i2.contentMatch)) return true;
    }
  }
  function H(t2) {
    let e2 = {};
    for (let n2 in t2) {
      let r2 = t2[n2].spec.toDOM;
      r2 && (e2[n2] = r2);
    }
    return e2;
  }
  function K(t2) {
    return t2.document || window.document;
  }
  let Q = /* @__PURE__ */ new WeakMap();
  function X(t2, e2, n2, r2) {
    let i2, s2, o2;
    if (1 == e2.nodeType) return { dom: e2 };
    if (e2.dom && 1 == e2.dom.nodeType) return e2;
    let h2 = e2[0], l2;
    if ("string" != typeof h2) throw RangeError("Invalid array passed to renderSpec");
    if (r2 && (void 0 === (s2 = Q.get(r2)) && Q.set(r2, (o2 = null, !(function t3(e3) {
      if (e3 && "object" == typeof e3) if (Array.isArray(e3)) if ("string" == typeof e3[0]) o2 || (o2 = []), o2.push(e3);
      else for (let n3 = 0; n3 < e3.length; n3++) t3(e3[n3]);
      else for (let n3 in e3) t3(e3[n3]);
    })(r2), s2 = o2)), l2 = s2) && l2.indexOf(e2) > -1) throw RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
    let a2 = h2.indexOf(" ");
    a2 > 0 && (n2 = h2.slice(0, a2), h2 = h2.slice(a2 + 1));
    let c2 = n2 ? t2.createElementNS(n2, h2) : t2.createElement(h2), p2 = e2[1], u2 = 1;
    if (p2 && "object" == typeof p2 && null == p2.nodeType && !Array.isArray(p2)) {
      for (let t3 in u2 = 2, p2) if (null != p2[t3]) {
        let e3 = t3.indexOf(" ");
        e3 > 0 ? c2.setAttributeNS(t3.slice(0, e3), t3.slice(e3 + 1), p2[t3]) : "style" == t3 && c2.style ? c2.style.cssText = p2[t3] : c2.setAttribute(t3, p2[t3]);
      }
    }
    for (let s3 = u2; s3 < e2.length; s3++) {
      let o3 = e2[s3];
      if (0 === o3) {
        if (s3 < e2.length - 1 || s3 > u2) throw RangeError("Content hole must be the only child of its parent node");
        return { dom: c2, contentDOM: c2 };
      }
      if ("string" == typeof o3) c2.appendChild(t2.createTextNode(o3));
      else {
        let { dom: e3, contentDOM: s4 } = X(t2, o3, n2, r2);
        if (c2.appendChild(e3), s4) {
          if (i2) throw RangeError("Multiple content holes");
          i2 = s4;
        }
      }
    }
    return { dom: c2, contentDOM: i2 };
  }
  t.s(["p", 0, $, "h", 0, class t2 {
    constructor(t3, e2) {
      this.nodes = t3, this.marks = e2;
    }
    serializeFragment(t3, e2 = {}, n2) {
      n2 || (n2 = K(e2).createDocumentFragment());
      let r2 = n2, i2 = [];
      return t3.forEach((t4) => {
        if (i2.length || t4.marks.length) {
          let n3 = 0, s2 = 0;
          for (; n3 < i2.length && s2 < t4.marks.length; ) {
            let e3 = t4.marks[s2];
            if (!this.marks[e3.type.name]) {
              s2++;
              continue;
            }
            if (!e3.eq(i2[n3][0]) || false === e3.type.spec.spanning) break;
            n3++, s2++;
          }
          for (; n3 < i2.length; ) r2 = i2.pop()[1];
          for (; s2 < t4.marks.length; ) {
            let n4 = t4.marks[s2++], o2 = this.serializeMark(n4, t4.isInline, e2);
            o2 && (i2.push([n4, r2]), r2.appendChild(o2.dom), r2 = o2.contentDOM || o2.dom);
          }
        }
        r2.appendChild(this.serializeNodeInner(t4, e2));
      }), n2;
    }
    serializeNodeInner(t3, e2) {
      if (t3.isText) return K(e2).createTextNode(t3.text);
      let { dom: n2, contentDOM: r2 } = X(K(e2), this.nodes[t3.type.name](t3), null, t3.attrs);
      if (r2) {
        if (t3.isLeaf) throw RangeError("Content hole not allowed in a leaf node spec");
        this.serializeFragment(t3.content, e2, r2);
      }
      return n2;
    }
    serializeNode(t3, e2 = {}) {
      let n2 = this.serializeNodeInner(t3, e2);
      for (let r2 = t3.marks.length - 1; r2 >= 0; r2--) {
        let i2 = this.serializeMark(t3.marks[r2], t3.isInline, e2);
        i2 && ((i2.contentDOM || i2.dom).appendChild(n2), n2 = i2.dom);
      }
      return n2;
    }
    serializeMark(t3, e2, n2 = {}) {
      let r2 = this.marks[t3.type.name];
      return r2 && X(K(n2), r2(t3, e2), null, t3.attrs);
    }
    static renderSpec(t3, e2, n2 = null, r2) {
      return "string" == typeof e2 ? { dom: t3.createTextNode(e2) } : X(t3, e2, n2, r2);
    }
    static fromSchema(e2) {
      return e2.cached.domSerializer || (e2.cached.domSerializer = new t2(this.nodesFromSchema(e2), this.marksFromSchema(e2)));
    }
    static nodesFromSchema(t3) {
      let e2 = H(t3.nodes);
      return e2.text || (e2.text = (t4) => t4.text), e2;
    }
    static marksFromSchema(t3) {
      return H(t3.marks);
    }
  }, "y", 0, i, "H", 0, l, "M", 0, D, "$", 0, C, "z", 0, S, "Q", 0, F, "A", 0, a, "B", 0, class {
    constructor(t2) {
      this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
      let n2 = this.spec = {};
      for (let e2 in t2) n2[e2] = t2[e2];
      n2.nodes = e.from(t2.nodes), n2.marks = e.from(t2.marks || {}), this.nodes = F.compile(this.spec.nodes, this), this.marks = D.compile(this.spec.marks, this);
      let r2 = /* @__PURE__ */ Object.create(null);
      for (let t3 in this.nodes) {
        if (t3 in this.marks) throw RangeError(t3 + " can not be both a node and a mark");
        let e2 = this.nodes[t3], n3 = e2.spec.content || "", i2 = e2.spec.marks;
        if (e2.contentMatch = r2[n3] || (r2[n3] = T.parse(n3, this.nodes)), e2.inlineContent = e2.contentMatch.inlineContent, e2.spec.linebreakReplacement) {
          if (this.linebreakReplacement) throw RangeError("Multiple linebreak nodes defined");
          if (!e2.isInline || !e2.isLeaf) throw RangeError("Linebreak replacement nodes must be inline leaf nodes");
          this.linebreakReplacement = e2;
        }
        e2.markSet = "_" == i2 ? null : i2 ? J(this, i2.split(" ")) : "" != i2 && e2.inlineContent ? null : [];
      }
      for (let t3 in this.marks) {
        let e2 = this.marks[t3], n3 = e2.spec.excludes;
        e2.excluded = null == n3 ? [e2] : "" == n3 ? [] : J(this, n3.split(" "));
      }
      this.nodeFromJSON = (t3) => C.fromJSON(this, t3), this.markFromJSON = (t3) => l.fromJSON(this, t3), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
    }
    node(t2, e2 = null, n2, r2) {
      if ("string" == typeof t2) t2 = this.nodeType(t2);
      else if (t2 instanceof F) {
        if (t2.schema != this) throw RangeError("Node type from different schema used (" + t2.name + ")");
      } else throw RangeError("Invalid node type: " + t2);
      return t2.createChecked(e2, n2, r2);
    }
    text(t2, e2) {
      let n2 = this.nodes.text;
      return new b(n2, n2.defaultAttrs, t2, l.setFrom(e2));
    }
    mark(t2, e2) {
      return "string" == typeof t2 && (t2 = this.marks[t2]), t2.create(e2);
    }
    nodeType(t2) {
      let e2 = this.nodes[t2];
      if (!e2) throw RangeError("Unknown node type: " + t2);
      return e2;
    }
  }, "k", 0, c], 308822);
}]);
