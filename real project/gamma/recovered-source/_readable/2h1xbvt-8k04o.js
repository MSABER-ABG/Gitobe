;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "98e8e236-7528-683e-8302-43e7fe35fb81");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 615505, 524617, 175863, (e) => {
  "use strict";
  var t = e.i(308822);
  class n {
    constructor(e10, t10, n2) {
      this.pos = e10, this.delInfo = t10, this.recover = n2;
    }
    get deleted() {
      return (8 & this.delInfo) > 0;
    }
    get deletedBefore() {
      return (5 & this.delInfo) > 0;
    }
    get deletedAfter() {
      return (6 & this.delInfo) > 0;
    }
    get deletedAcross() {
      return (4 & this.delInfo) > 0;
    }
  }
  class o {
    constructor(e10, t10 = false) {
      if (this.ranges = e10, this.inverted = t10, !e10.length && o.empty) return o.empty;
    }
    recover(e10) {
      let t10 = 0, n2 = 65535 & e10;
      if (!this.inverted) for (let e11 = 0; e11 < n2; e11++) t10 += this.ranges[3 * e11 + 2] - this.ranges[3 * e11 + 1];
      return this.ranges[3 * n2] + t10 + (e10 - (65535 & e10)) / 65536;
    }
    mapResult(e10, t10 = 1) {
      return this._map(e10, t10, false);
    }
    map(e10, t10 = 1) {
      return this._map(e10, t10, true);
    }
    _map(e10, t10, o2) {
      let i2 = 0, r2 = this.inverted ? 2 : 1, s2 = this.inverted ? 1 : 2;
      for (let l2 = 0; l2 < this.ranges.length; l2 += 3) {
        let a2 = this.ranges[l2] - (this.inverted ? i2 : 0);
        if (a2 > e10) break;
        let h2 = this.ranges[l2 + r2], d2 = this.ranges[l2 + s2], c2 = a2 + h2;
        if (e10 <= c2) {
          let r3 = h2 ? e10 == a2 ? -1 : e10 == c2 ? 1 : t10 : t10, s3 = a2 + i2 + (r3 < 0 ? 0 : d2);
          if (o2) return s3;
          let p2 = e10 == (t10 < 0 ? a2 : c2) ? null : l2 / 3 + (e10 - a2) * 65536, f2 = e10 == a2 ? 2 : e10 == c2 ? 1 : 4;
          return (t10 < 0 ? e10 != a2 : e10 != c2) && (f2 |= 8), new n(s3, f2, p2);
        }
        i2 += d2 - h2;
      }
      return o2 ? e10 + i2 : new n(e10 + i2, 0, null);
    }
    touches(e10, t10) {
      let n2 = 0, o2 = 65535 & t10, i2 = this.inverted ? 2 : 1, r2 = this.inverted ? 1 : 2;
      for (let t11 = 0; t11 < this.ranges.length; t11 += 3) {
        let s2 = this.ranges[t11] - (this.inverted ? n2 : 0);
        if (s2 > e10) break;
        let l2 = this.ranges[t11 + i2];
        if (e10 <= s2 + l2 && t11 == 3 * o2) return true;
        n2 += this.ranges[t11 + r2] - l2;
      }
      return false;
    }
    forEach(e10) {
      let t10 = this.inverted ? 2 : 1, n2 = this.inverted ? 1 : 2;
      for (let o2 = 0, i2 = 0; o2 < this.ranges.length; o2 += 3) {
        let r2 = this.ranges[o2], s2 = r2 - (this.inverted ? i2 : 0), l2 = r2 + (this.inverted ? 0 : i2), a2 = this.ranges[o2 + t10], h2 = this.ranges[o2 + n2];
        e10(s2, s2 + a2, l2, l2 + h2), i2 += h2 - a2;
      }
    }
    invert() {
      return new o(this.ranges, !this.inverted);
    }
    toString() {
      return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
    }
    static offset(e10) {
      return 0 == e10 ? o.empty : new o(e10 < 0 ? [0, -e10, 0] : [0, 0, e10]);
    }
  }
  o.empty = new o([]);
  class i {
    constructor(e10, t10, n2 = 0, o2 = e10 ? e10.length : 0) {
      this.mirror = t10, this.from = n2, this.to = o2, this._maps = e10 || [], this.ownData = !(e10 || t10);
    }
    get maps() {
      return this._maps;
    }
    slice(e10 = 0, t10 = this.maps.length) {
      return new i(this._maps, this.mirror, e10, t10);
    }
    appendMap(e10, t10) {
      this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = true), this.to = this._maps.push(e10), null != t10 && this.setMirror(this._maps.length - 1, t10);
    }
    appendMapping(e10) {
      for (let t10 = 0, n2 = this._maps.length; t10 < e10._maps.length; t10++) {
        let o2 = e10.getMirror(t10);
        this.appendMap(e10._maps[t10], null != o2 && o2 < t10 ? n2 + o2 : void 0);
      }
    }
    getMirror(e10) {
      if (this.mirror) {
        for (let t10 = 0; t10 < this.mirror.length; t10++) if (this.mirror[t10] == e10) return this.mirror[t10 + (t10 % 2 ? -1 : 1)];
      }
    }
    setMirror(e10, t10) {
      this.mirror || (this.mirror = []), this.mirror.push(e10, t10);
    }
    appendMappingInverted(e10) {
      for (let t10 = e10.maps.length - 1, n2 = this._maps.length + e10._maps.length; t10 >= 0; t10--) {
        let o2 = e10.getMirror(t10);
        this.appendMap(e10._maps[t10].invert(), null != o2 && o2 > t10 ? n2 - o2 - 1 : void 0);
      }
    }
    invert() {
      let e10 = new i();
      return e10.appendMappingInverted(this), e10;
    }
    map(e10, t10 = 1) {
      if (this.mirror) return this._map(e10, t10, true);
      for (let n2 = this.from; n2 < this.to; n2++) e10 = this._maps[n2].map(e10, t10);
      return e10;
    }
    mapResult(e10, t10 = 1) {
      return this._map(e10, t10, false);
    }
    _map(e10, t10, o2) {
      let i2 = 0;
      for (let n2 = this.from; n2 < this.to; n2++) {
        let o3 = this._maps[n2].mapResult(e10, t10);
        if (null != o3.recover) {
          let t11 = this.getMirror(n2);
          if (null != t11 && t11 > n2 && t11 < this.to) {
            n2 = t11, e10 = this._maps[t11].recover(o3.recover);
            continue;
          }
        }
        i2 |= o3.delInfo, e10 = o3.pos;
      }
      return o2 ? e10 : new n(e10, i2, null);
    }
  }
  let r = /* @__PURE__ */ Object.create(null);
  class s {
    getMap() {
      return o.empty;
    }
    merge(e10) {
      return null;
    }
    static fromJSON(e10, t10) {
      if (!t10 || !t10.stepType) throw RangeError("Invalid input for Step.fromJSON");
      let n2 = r[t10.stepType];
      if (!n2) throw RangeError(`No step type ${t10.stepType} defined`);
      return n2.fromJSON(e10, t10);
    }
    static jsonID(e10, t10) {
      if (e10 in r) throw RangeError("Duplicate use of step JSON ID " + e10);
      return r[e10] = t10, t10.prototype.jsonID = e10, t10;
    }
  }
  class l {
    constructor(e10, t10) {
      this.doc = e10, this.failed = t10;
    }
    static ok(e10) {
      return new l(e10, null);
    }
    static fail(e10) {
      return new l(null, e10);
    }
    static fromReplace(e10, n2, o2, i2) {
      try {
        return l.ok(e10.replace(n2, o2, i2));
      } catch (e11) {
        if (e11 instanceof t.A) return l.fail(e11.message);
        throw e11;
      }
    }
  }
  function a(e10, n2, o2) {
    let i2 = [];
    for (let t10 = 0; t10 < e10.childCount; t10++) {
      let r2 = e10.child(t10);
      r2.content.size && (r2 = r2.copy(a(r2.content, n2, r2))), r2.isInline && (r2 = n2(r2, o2, t10)), i2.push(r2);
    }
    return t.y.fromArray(i2);
  }
  class h extends s {
    constructor(e10, t10, n2) {
      super(), this.from = e10, this.to = t10, this.mark = n2;
    }
    apply(e10) {
      let n2 = e10.slice(this.from, this.to), o2 = e10.resolve(this.from), i2 = o2.node(o2.sharedDepth(this.to)), r2 = new t.k(a(n2.content, (e11, t10) => e11.isAtom && t10.type.allowsMarkType(this.mark.type) ? e11.mark(this.mark.addToSet(e11.marks)) : e11, i2), n2.openStart, n2.openEnd);
      return l.fromReplace(e10, this.from, this.to, r2);
    }
    invert() {
      return new d(this.from, this.to, this.mark);
    }
    map(e10) {
      let t10 = e10.mapResult(this.from, 1), n2 = e10.mapResult(this.to, -1);
      return t10.deleted && n2.deleted || t10.pos >= n2.pos ? null : new h(t10.pos, n2.pos, this.mark);
    }
    merge(e10) {
      return e10 instanceof h && e10.mark.eq(this.mark) && this.from <= e10.to && this.to >= e10.from ? new h(Math.min(this.from, e10.from), Math.max(this.to, e10.to), this.mark) : null;
    }
    toJSON() {
      return { stepType: "addMark", mark: this.mark.toJSON(), from: this.from, to: this.to };
    }
    static fromJSON(e10, t10) {
      if ("number" != typeof t10.from || "number" != typeof t10.to) throw RangeError("Invalid input for AddMarkStep.fromJSON");
      return new h(t10.from, t10.to, e10.markFromJSON(t10.mark));
    }
  }
  s.jsonID("addMark", h);
  class d extends s {
    constructor(e10, t10, n2) {
      super(), this.from = e10, this.to = t10, this.mark = n2;
    }
    apply(e10) {
      let n2 = e10.slice(this.from, this.to), o2 = new t.k(a(n2.content, (e11) => e11.mark(this.mark.removeFromSet(e11.marks)), e10), n2.openStart, n2.openEnd);
      return l.fromReplace(e10, this.from, this.to, o2);
    }
    invert() {
      return new h(this.from, this.to, this.mark);
    }
    map(e10) {
      let t10 = e10.mapResult(this.from, 1), n2 = e10.mapResult(this.to, -1);
      return t10.deleted && n2.deleted || t10.pos >= n2.pos ? null : new d(t10.pos, n2.pos, this.mark);
    }
    merge(e10) {
      return e10 instanceof d && e10.mark.eq(this.mark) && this.from <= e10.to && this.to >= e10.from ? new d(Math.min(this.from, e10.from), Math.max(this.to, e10.to), this.mark) : null;
    }
    toJSON() {
      return { stepType: "removeMark", mark: this.mark.toJSON(), from: this.from, to: this.to };
    }
    static fromJSON(e10, t10) {
      if ("number" != typeof t10.from || "number" != typeof t10.to) throw RangeError("Invalid input for RemoveMarkStep.fromJSON");
      return new d(t10.from, t10.to, e10.markFromJSON(t10.mark));
    }
  }
  s.jsonID("removeMark", d);
  class c extends s {
    constructor(e10, t10) {
      super(), this.pos = e10, this.mark = t10;
    }
    apply(e10) {
      let n2 = e10.nodeAt(this.pos);
      if (!n2) return l.fail("No node at mark step's position");
      let o2 = n2.type.create(n2.attrs, null, this.mark.addToSet(n2.marks));
      return l.fromReplace(e10, this.pos, this.pos + 1, new t.k(t.y.from(o2), 0, +!n2.isLeaf));
    }
    invert(e10) {
      let t10 = e10.nodeAt(this.pos);
      if (t10) {
        let e11 = this.mark.addToSet(t10.marks);
        if (e11.length == t10.marks.length) {
          for (let n2 = 0; n2 < t10.marks.length; n2++) if (!t10.marks[n2].isInSet(e11)) return new c(this.pos, t10.marks[n2]);
          return new c(this.pos, this.mark);
        }
      }
      return new p(this.pos, this.mark);
    }
    map(e10) {
      let t10 = e10.mapResult(this.pos, 1);
      return t10.deletedAfter ? null : new c(t10.pos, this.mark);
    }
    toJSON() {
      return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
    }
    static fromJSON(e10, t10) {
      if ("number" != typeof t10.pos) throw RangeError("Invalid input for AddNodeMarkStep.fromJSON");
      return new c(t10.pos, e10.markFromJSON(t10.mark));
    }
  }
  s.jsonID("addNodeMark", c);
  class p extends s {
    constructor(e10, t10) {
      super(), this.pos = e10, this.mark = t10;
    }
    apply(e10) {
      let n2 = e10.nodeAt(this.pos);
      if (!n2) return l.fail("No node at mark step's position");
      let o2 = n2.type.create(n2.attrs, null, this.mark.removeFromSet(n2.marks));
      return l.fromReplace(e10, this.pos, this.pos + 1, new t.k(t.y.from(o2), 0, +!n2.isLeaf));
    }
    invert(e10) {
      let t10 = e10.nodeAt(this.pos);
      return t10 && this.mark.isInSet(t10.marks) ? new c(this.pos, this.mark) : this;
    }
    map(e10) {
      let t10 = e10.mapResult(this.pos, 1);
      return t10.deletedAfter ? null : new p(t10.pos, this.mark);
    }
    toJSON() {
      return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
    }
    static fromJSON(e10, t10) {
      if ("number" != typeof t10.pos) throw RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
      return new p(t10.pos, e10.markFromJSON(t10.mark));
    }
  }
  s.jsonID("removeNodeMark", p);
  class f extends s {
    constructor(e10, t10, n2, o2 = false) {
      super(), this.from = e10, this.to = t10, this.slice = n2, this.structure = o2;
    }
    apply(e10) {
      return this.structure && m(e10, this.from, this.to) ? l.fail("Structure replace would overwrite content") : l.fromReplace(e10, this.from, this.to, this.slice);
    }
    getMap() {
      return new o([this.from, this.to - this.from, this.slice.size]);
    }
    invert(e10) {
      return new f(this.from, this.from + this.slice.size, e10.slice(this.from, this.to));
    }
    map(e10) {
      let t10 = e10.mapResult(this.to, -1), n2 = this.from == this.to && f.MAP_BIAS < 0 ? t10 : e10.mapResult(this.from, 1);
      return n2.deletedAcross && t10.deletedAcross ? null : new f(n2.pos, Math.max(n2.pos, t10.pos), this.slice, this.structure);
    }
    merge(e10) {
      if (!(e10 instanceof f) || e10.structure || this.structure) return null;
      if (this.from + this.slice.size != e10.from || this.slice.openEnd || e10.slice.openStart) if (e10.to != this.from || this.slice.openStart || e10.slice.openEnd) return null;
      else {
        let n2 = this.slice.size + e10.slice.size == 0 ? t.k.empty : new t.k(e10.slice.content.append(this.slice.content), e10.slice.openStart, this.slice.openEnd);
        return new f(e10.from, this.to, n2, this.structure);
      }
      {
        let n2 = this.slice.size + e10.slice.size == 0 ? t.k.empty : new t.k(this.slice.content.append(e10.slice.content), this.slice.openStart, e10.slice.openEnd);
        return new f(this.from, this.to + (e10.to - e10.from), n2, this.structure);
      }
    }
    toJSON() {
      let e10 = { stepType: "replace", from: this.from, to: this.to };
      return this.slice.size && (e10.slice = this.slice.toJSON()), this.structure && (e10.structure = true), e10;
    }
    static fromJSON(e10, n2) {
      if ("number" != typeof n2.from || "number" != typeof n2.to) throw RangeError("Invalid input for ReplaceStep.fromJSON");
      return new f(n2.from, n2.to, t.k.fromJSON(e10, n2.slice), !!n2.structure);
    }
  }
  f.MAP_BIAS = 1, s.jsonID("replace", f);
  class u extends s {
    constructor(e10, t10, n2, o2, i2, r2, s2 = false) {
      super(), this.from = e10, this.to = t10, this.gapFrom = n2, this.gapTo = o2, this.slice = i2, this.insert = r2, this.structure = s2;
    }
    apply(e10) {
      if (this.structure && (m(e10, this.from, this.gapFrom) || m(e10, this.gapTo, this.to))) return l.fail("Structure gap-replace would overwrite content");
      let t10 = e10.slice(this.gapFrom, this.gapTo);
      if (t10.openStart || t10.openEnd) return l.fail("Gap is not a flat range");
      let n2 = this.slice.insertAt(this.insert, t10.content);
      return n2 ? l.fromReplace(e10, this.from, this.to, n2) : l.fail("Content does not fit in gap");
    }
    getMap() {
      return new o([this.from, this.gapFrom - this.from, this.insert, this.gapTo, this.to - this.gapTo, this.slice.size - this.insert]);
    }
    invert(e10) {
      let t10 = this.gapTo - this.gapFrom;
      return new u(this.from, this.from + this.slice.size + t10, this.from + this.insert, this.from + this.insert + t10, e10.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
    }
    map(e10) {
      let t10 = e10.mapResult(this.from, 1), n2 = e10.mapResult(this.to, -1), o2 = this.from == this.gapFrom ? t10.pos : e10.map(this.gapFrom, -1), i2 = this.to == this.gapTo ? n2.pos : e10.map(this.gapTo, 1);
      return t10.deletedAcross && n2.deletedAcross || o2 < t10.pos || i2 > n2.pos ? null : new u(t10.pos, n2.pos, o2, i2, this.slice, this.insert, this.structure);
    }
    toJSON() {
      let e10 = { stepType: "replaceAround", from: this.from, to: this.to, gapFrom: this.gapFrom, gapTo: this.gapTo, insert: this.insert };
      return this.slice.size && (e10.slice = this.slice.toJSON()), this.structure && (e10.structure = true), e10;
    }
    static fromJSON(e10, n2) {
      if ("number" != typeof n2.from || "number" != typeof n2.to || "number" != typeof n2.gapFrom || "number" != typeof n2.gapTo || "number" != typeof n2.insert) throw RangeError("Invalid input for ReplaceAroundStep.fromJSON");
      return new u(n2.from, n2.to, n2.gapFrom, n2.gapTo, t.k.fromJSON(e10, n2.slice), n2.insert, !!n2.structure);
    }
  }
  function m(e10, t10, n2) {
    let o2 = e10.resolve(t10), i2 = n2 - t10, r2 = o2.depth;
    for (; i2 > 0 && r2 > 0 && o2.indexAfter(r2) == o2.node(r2).childCount; ) r2--, i2--;
    if (i2 > 0) {
      let e11 = o2.node(r2).maybeChild(o2.indexAfter(r2));
      for (; i2 > 0; ) {
        if (!e11 || e11.isLeaf) return true;
        e11 = e11.firstChild, i2--;
      }
    }
    return false;
  }
  function g(e10, n2, o2, i2 = o2.contentMatch, r2 = true) {
    let s2 = e10.doc.nodeAt(n2), l2 = [], a2 = n2 + 1;
    for (let n3 = 0; n3 < s2.childCount; n3++) {
      let h2 = s2.child(n3), c2 = a2 + h2.nodeSize, p2 = i2.matchType(h2.type);
      if (p2) {
        i2 = p2;
        for (let t10 = 0; t10 < h2.marks.length; t10++) o2.allowsMarkType(h2.marks[t10].type) || e10.step(new d(a2, c2, h2.marks[t10]));
        if (r2 && h2.isText && "pre" != o2.whitespace) {
          let e11, n4 = /\r?\n|\r/g, i3;
          for (; e11 = n4.exec(h2.text); ) i3 || (i3 = new t.k(t.y.from(o2.schema.text(" ", o2.allowedMarks(h2.marks))), 0, 0)), l2.push(new f(a2 + e11.index, a2 + e11.index + e11[0].length, i3));
        }
      } else l2.push(new f(a2, c2, t.k.empty));
      a2 = c2;
    }
    if (!i2.validEnd) {
      let n3 = i2.fillBefore(t.y.empty, true);
      e10.replace(a2, a2, new t.k(n3, 0, 0));
    }
    for (let t10 = l2.length - 1; t10 >= 0; t10--) e10.step(l2[t10]);
  }
  function y(e10) {
    return { type: e10, attrs: null };
  }
  function w(e10, t10, n2, o2) {
    t10.forEach((i2, r2) => {
      if (i2.isText) {
        let s2, l2 = /\r?\n|\r/g;
        for (; s2 = l2.exec(i2.text); ) {
          let i3 = e10.mapping.slice(o2).map(n2 + 1 + r2 + s2.index);
          e10.replaceWith(i3, i3 + 1, t10.type.schema.linebreakReplacement.create());
        }
      }
    });
  }
  function b(e10, t10, n2, o2) {
    t10.forEach((i2, r2) => {
      if (i2.type == i2.type.schema.linebreakReplacement) {
        let i3 = e10.mapping.slice(o2).map(n2 + 1 + r2);
        e10.replaceWith(i3, i3 + 1, t10.type.schema.text("\n"));
      }
    });
  }
  function v(e10, t10) {
    return !!(e10 && t10 && !e10.isLeaf && (function(e11, t11) {
      t11.content.size || e11.type.compatibleContent(t11.type);
      let n2 = e11.contentMatchAt(e11.childCount), { linebreakReplacement: o2 } = e11.type.schema;
      for (let i2 = 0; i2 < t11.childCount; i2++) {
        let r2 = t11.child(i2), s2 = r2.type == o2 ? e11.type.schema.nodes.text : r2.type;
        if (!(n2 = n2.matchType(s2)) || !e11.type.allowsMarks(r2.marks)) return false;
      }
      return n2.validEnd;
    })(e10, t10));
  }
  function k(e10, t10, n2) {
    let o2 = e10.resolve(t10);
    if (!n2.content.size) return t10;
    let i2 = n2.content;
    for (let e11 = 0; e11 < n2.openStart; e11++) i2 = i2.firstChild.content;
    for (let e11 = 1; e11 <= (0 == n2.openStart && n2.size ? 2 : 1); e11++) for (let t11 = o2.depth; t11 >= 0; t11--) {
      let n3 = t11 == o2.depth ? 0 : o2.pos <= (o2.start(t11 + 1) + o2.end(t11 + 1)) / 2 ? -1 : 1, r2 = o2.index(t11) + +(n3 > 0), s2 = o2.node(t11), l2 = false;
      if (1 == e11) l2 = s2.canReplace(r2, r2, i2);
      else {
        let e12 = s2.contentMatchAt(r2).findWrapping(i2.firstChild.type);
        l2 = e12 && s2.canReplaceWith(r2, r2, e12[0]);
      }
      if (l2) return 0 == n3 ? o2.pos : n3 < 0 ? o2.before(t11 + 1) : o2.after(t11 + 1);
    }
    return null;
  }
  function S(e10, n2, o2 = n2, i2 = t.k.empty) {
    if (n2 == o2 && !i2.size) return null;
    let r2 = e10.resolve(n2), s2 = e10.resolve(o2);
    return N(r2, s2, i2) ? new f(n2, o2, i2) : new C(r2, s2, i2).fit();
  }
  function N(e10, t10, n2) {
    return !n2.openStart && !n2.openEnd && e10.start() == t10.start() && e10.parent.canReplace(e10.index(), t10.index(), n2.content);
  }
  s.jsonID("replaceAround", u);
  class C {
    constructor(e10, n2, o2) {
      this.$from = e10, this.$to = n2, this.unplaced = o2, this.frontier = [], this.placed = t.y.empty;
      for (let t10 = 0; t10 <= e10.depth; t10++) {
        let n3 = e10.node(t10);
        this.frontier.push({ type: n3.type, match: n3.contentMatchAt(e10.indexAfter(t10)) });
      }
      for (let n3 = e10.depth; n3 > 0; n3--) this.placed = t.y.from(e10.node(n3).copy(this.placed));
    }
    get depth() {
      return this.frontier.length - 1;
    }
    fit() {
      for (; this.unplaced.size; ) {
        let e11 = this.findFittable();
        e11 ? this.placeNodes(e11) : this.openMore() || this.dropNode();
      }
      let e10 = this.mustMoveInline(), n2 = this.placed.size - this.depth - this.$from.depth, o2 = this.$from, i2 = this.close(e10 < 0 ? this.$to : o2.doc.resolve(e10));
      if (!i2) return null;
      let r2 = this.placed, s2 = o2.depth, l2 = i2.depth;
      for (; s2 && l2 && 1 == r2.childCount; ) r2 = r2.firstChild.content, s2--, l2--;
      let a2 = new t.k(r2, s2, l2);
      return e10 > -1 ? new u(o2.pos, e10, this.$to.pos, this.$to.end(), a2, n2) : a2.size || o2.pos != this.$to.pos ? new f(o2.pos, i2.pos, a2) : null;
    }
    findFittable() {
      let e10 = this.unplaced.openStart;
      for (let t10 = this.unplaced.content, n2 = 0, o2 = this.unplaced.openEnd; n2 < e10; n2++) {
        let i2 = t10.firstChild;
        if (t10.childCount > 1 && (o2 = 0), i2.type.spec.isolating && o2 <= n2) {
          e10 = n2;
          break;
        }
        t10 = i2.content;
      }
      for (let n2 = 1; n2 <= 2; n2++) for (let o2 = 1 == n2 ? e10 : this.unplaced.openStart; o2 >= 0; o2--) {
        let e11 = null, i2 = (o2 ? (e11 = O(this.unplaced.content, o2 - 1).firstChild).content : this.unplaced.content).firstChild;
        for (let r2 = this.depth; r2 >= 0; r2--) {
          let { type: s2, match: l2 } = this.frontier[r2], a2, h2 = null;
          if (1 == n2 && (i2 ? l2.matchType(i2.type) || (h2 = l2.fillBefore(t.y.from(i2), false)) : e11 && s2.compatibleContent(e11.type))) return { sliceDepth: o2, frontierDepth: r2, parent: e11, inject: h2 };
          if (2 == n2 && i2 && (a2 = l2.findWrapping(i2.type))) return { sliceDepth: o2, frontierDepth: r2, parent: e11, wrap: a2 };
          if (e11 && l2.matchType(e11.type)) break;
        }
      }
    }
    openMore() {
      let { content: e10, openStart: n2, openEnd: o2 } = this.unplaced;
      return !(T(e10, -1) <= n2) && (this.unplaced.size > 1 && T(e10, 1) > o2 && o2++, this.unplaced = new t.k(e10, n2 + 1, o2), true);
    }
    dropNode() {
      let { content: e10, openStart: n2, openEnd: o2 } = this.unplaced, i2 = O(e10, n2);
      if (i2.childCount <= 1 && n2 > 0) {
        let r2 = e10.size - n2 <= n2 + i2.size;
        this.unplaced = new t.k(M(e10, n2 - 1, 1), n2 - 1, r2 ? n2 - 1 : o2);
      } else this.unplaced = new t.k(M(e10, n2, 1), n2, o2);
    }
    placeNodes({ sliceDepth: e10, frontierDepth: n2, parent: o2, inject: i2, wrap: r2 }) {
      for (; this.depth > n2; ) this.closeFrontierNode();
      if (r2) for (let e11 = 0; e11 < r2.length; e11++) this.openFrontierNode(r2[e11]);
      let s2 = this.unplaced, l2 = o2 ? o2.content : s2.content, a2 = s2.openStart - e10, h2 = 0, d2 = [], { match: c2, type: p2 } = this.frontier[n2];
      if (i2) {
        for (let e11 = 0; e11 < i2.childCount; e11++) d2.push(i2.child(e11));
        c2 = c2.matchFragment(i2);
      }
      let f2 = l2.size + e10 - (s2.content.size - s2.openEnd);
      for (; h2 < l2.childCount; ) {
        let e11 = l2.child(h2), n3 = c2.matchType(e11.type);
        if (!n3) break;
        (++h2 > 1 || 0 == a2 || e11.content.size) && (c2 = n3, d2.push((function e12(n4, o3, i3) {
          if (o3 <= 0) return n4;
          let r3 = n4.content;
          return o3 > 1 && (r3 = r3.replaceChild(0, e12(r3.firstChild, o3 - 1, 1 == r3.childCount ? i3 - 1 : 0))), o3 > 0 && (r3 = n4.type.contentMatch.fillBefore(r3).append(r3), i3 <= 0 && (r3 = r3.append(n4.type.contentMatch.matchFragment(r3).fillBefore(t.y.empty, true)))), n4.copy(r3);
        })(e11.mark(p2.allowedMarks(e11.marks)), 1 == h2 ? a2 : 0, h2 == l2.childCount ? f2 : -1)));
      }
      let u2 = h2 == l2.childCount;
      u2 || (f2 = -1), this.placed = D(this.placed, n2, t.y.from(d2)), this.frontier[n2].match = c2, u2 && f2 < 0 && o2 && o2.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
      for (let e11 = 0, t10 = l2; e11 < f2; e11++) {
        let e12 = t10.lastChild;
        this.frontier.push({ type: e12.type, match: e12.contentMatchAt(e12.childCount) }), t10 = e12.content;
      }
      this.unplaced = u2 ? 0 == e10 ? t.k.empty : new t.k(M(s2.content, e10 - 1, 1), e10 - 1, f2 < 0 ? s2.openEnd : e10 - 1) : new t.k(M(s2.content, e10, h2), s2.openStart, s2.openEnd);
    }
    mustMoveInline() {
      if (!this.$to.parent.isTextblock) return -1;
      let e10 = this.frontier[this.depth], t10;
      if (!e10.type.isTextblock || !x(this.$to, this.$to.depth, e10.type, e10.match, false) || this.$to.depth == this.depth && (t10 = this.findCloseLevel(this.$to)) && t10.depth == this.depth) return -1;
      let { depth: n2 } = this.$to, o2 = this.$to.after(n2);
      for (; n2 > 1 && o2 == this.$to.end(--n2); ) ++o2;
      return o2;
    }
    findCloseLevel(e10) {
      e: for (let t10 = Math.min(this.depth, e10.depth); t10 >= 0; t10--) {
        let { match: n2, type: o2 } = this.frontier[t10], i2 = t10 < e10.depth && e10.end(t10 + 1) == e10.pos + (e10.depth - (t10 + 1)), r2 = x(e10, t10, o2, n2, i2);
        if (r2) {
          for (let n3 = t10 - 1; n3 >= 0; n3--) {
            let { match: t11, type: o3 } = this.frontier[n3], i3 = x(e10, n3, o3, t11, true);
            if (!i3 || i3.childCount) continue e;
          }
          return { depth: t10, fit: r2, move: i2 ? e10.doc.resolve(e10.after(t10 + 1)) : e10 };
        }
      }
    }
    close(e10) {
      let t10 = this.findCloseLevel(e10);
      if (!t10) return null;
      for (; this.depth > t10.depth; ) this.closeFrontierNode();
      t10.fit.childCount && (this.placed = D(this.placed, t10.depth, t10.fit)), e10 = t10.move;
      for (let n2 = t10.depth + 1; n2 <= e10.depth; n2++) {
        let t11 = e10.node(n2), o2 = t11.type.contentMatch.fillBefore(t11.content, true, e10.index(n2));
        this.openFrontierNode(t11.type, t11.attrs, o2);
      }
      return e10;
    }
    openFrontierNode(e10, n2 = null, o2) {
      let i2 = this.frontier[this.depth];
      i2.match = i2.match.matchType(e10), this.placed = D(this.placed, this.depth, t.y.from(e10.create(n2, o2))), this.frontier.push({ type: e10, match: e10.contentMatch });
    }
    closeFrontierNode() {
      let e10 = this.frontier.pop().match.fillBefore(t.y.empty, true);
      e10.childCount && (this.placed = D(this.placed, this.frontier.length, e10));
    }
  }
  function M(e10, t10, n2) {
    return 0 == t10 ? e10.cutByIndex(n2, e10.childCount) : e10.replaceChild(0, e10.firstChild.copy(M(e10.firstChild.content, t10 - 1, n2)));
  }
  function D(e10, t10, n2) {
    return 0 == t10 ? e10.append(n2) : e10.replaceChild(e10.childCount - 1, e10.lastChild.copy(D(e10.lastChild.content, t10 - 1, n2)));
  }
  function O(e10, t10) {
    for (let n2 = 0; n2 < t10; n2++) e10 = e10.firstChild.content;
    return e10;
  }
  function x(e10, t10, n2, o2, i2) {
    let r2 = e10.node(t10), s2 = i2 ? e10.indexAfter(t10) : e10.index(t10);
    if (s2 == r2.childCount && !n2.compatibleContent(r2.type)) return null;
    let l2 = o2.fillBefore(r2.content, true, s2);
    return l2 && !(function(e11, t11, n3) {
      for (let o3 = n3; o3 < t11.childCount; o3++) if (!e11.allowsMarks(t11.child(o3).marks)) return true;
      return false;
    })(n2, r2.content, s2) ? l2 : null;
  }
  function T(e10, t10) {
    for (let n2 = 0; ; n2++) {
      let o2 = t10 < 0 ? e10.firstChild : e10.lastChild;
      if (!o2 || o2.isAtom) return n2;
      e10 = o2.content;
    }
  }
  function A(e10, t10) {
    let n2 = [], o2 = Math.min(e10.depth, t10.depth);
    for (let i2 = o2; i2 >= 0; i2--) {
      let o3 = e10.start(i2);
      if (o3 < e10.pos - (e10.depth - i2) || t10.end(i2) > t10.pos + (t10.depth - i2) || e10.node(i2).type.spec.isolating || t10.node(i2).type.spec.isolating) break;
      (o3 == t10.start(i2) || i2 == e10.depth && i2 == t10.depth && e10.parent.inlineContent && t10.parent.inlineContent && i2 && t10.start(i2 - 1) == o3 - 1) && n2.push(i2);
    }
    return n2;
  }
  class E extends s {
    constructor(e10, t10, n2) {
      super(), this.pos = e10, this.attr = t10, this.value = n2;
    }
    apply(e10) {
      let n2 = e10.nodeAt(this.pos);
      if (!n2) return l.fail("No node at attribute step's position");
      let o2 = /* @__PURE__ */ Object.create(null);
      for (let e11 in n2.attrs) o2[e11] = n2.attrs[e11];
      o2[this.attr] = this.value;
      let i2 = n2.type.create(o2, null, n2.marks);
      return l.fromReplace(e10, this.pos, this.pos + 1, new t.k(t.y.from(i2), 0, +!n2.isLeaf));
    }
    getMap() {
      return o.empty;
    }
    invert(e10) {
      return new E(this.pos, this.attr, e10.nodeAt(this.pos).attrs[this.attr]);
    }
    map(e10) {
      let t10 = e10.mapResult(this.pos, 1);
      return t10.deletedAfter ? null : new E(t10.pos, this.attr, this.value);
    }
    toJSON() {
      return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
    }
    static fromJSON(e10, t10) {
      if ("number" != typeof t10.pos || "string" != typeof t10.attr) throw RangeError("Invalid input for AttrStep.fromJSON");
      return new E(t10.pos, t10.attr, t10.value);
    }
  }
  s.jsonID("attr", E);
  class R extends s {
    constructor(e10, t10) {
      super(), this.attr = e10, this.value = t10;
    }
    apply(e10) {
      let t10 = /* @__PURE__ */ Object.create(null);
      for (let n3 in e10.attrs) t10[n3] = e10.attrs[n3];
      t10[this.attr] = this.value;
      let n2 = e10.type.create(t10, e10.content, e10.marks);
      return l.ok(n2);
    }
    getMap() {
      return o.empty;
    }
    invert(e10) {
      return new R(this.attr, e10.attrs[this.attr]);
    }
    map(e10) {
      return this;
    }
    toJSON() {
      return { stepType: "docAttr", attr: this.attr, value: this.value };
    }
    static fromJSON(e10, t10) {
      if ("string" != typeof t10.attr) throw RangeError("Invalid input for DocAttrStep.fromJSON");
      return new R(t10.attr, t10.value);
    }
  }
  s.jsonID("docAttr", R);
  let P = class extends Error {
  };
  (P = function e10(t10) {
    let n2 = Error.call(this, t10);
    return n2.__proto__ = e10.prototype, n2;
  }).prototype = Object.create(Error.prototype), P.prototype.constructor = P, P.prototype.name = "TransformError";
  class V {
    constructor(e10) {
      this.doc = e10, this.steps = [], this.docs = [], this.mapping = new i();
    }
    get before() {
      return this.docs.length ? this.docs[0] : this.doc;
    }
    step(e10) {
      let t10 = this.maybeStep(e10);
      if (t10.failed) throw new P(t10.failed);
      return this;
    }
    maybeStep(e10) {
      let t10 = e10.apply(this.doc);
      return t10.failed || this.addStep(e10, t10.doc), t10;
    }
    get docChanged() {
      return this.steps.length > 0;
    }
    changedRange() {
      let e10 = 1e9, t10 = -1e9;
      for (let n2 = 0; n2 < this.mapping.maps.length; n2++) {
        let o2 = this.mapping.maps[n2];
        n2 && (e10 = o2.map(e10, 1), t10 = o2.map(t10, -1)), o2.forEach((n3, o3, i2, r2) => {
          e10 = Math.min(e10, i2), t10 = Math.max(t10, r2);
        });
      }
      return 1e9 == e10 ? null : { from: e10, to: t10 };
    }
    addStep(e10, t10) {
      this.docs.push(this.doc), this.steps.push(e10), this.mapping.appendMap(e10.getMap()), this.doc = t10;
    }
    replace(e10, n2 = e10, o2 = t.k.empty) {
      let i2 = S(this.doc, e10, n2, o2);
      return i2 && this.step(i2), this;
    }
    replaceWith(e10, n2, o2) {
      return this.replace(e10, n2, new t.k(t.y.from(o2), 0, 0));
    }
    delete(e10, n2) {
      return this.replace(e10, n2, t.k.empty);
    }
    insert(e10, t10) {
      return this.replaceWith(e10, e10, t10);
    }
    replaceRange(e10, n2, o2) {
      return !(function(e11, n3, o3, i2) {
        if (!i2.size) return e11.deleteRange(n3, o3);
        let r2 = e11.doc.resolve(n3), s2 = e11.doc.resolve(o3);
        if (N(r2, s2, i2)) return e11.step(new f(n3, o3, i2));
        let l2 = A(r2, s2);
        0 == l2[l2.length - 1] && l2.pop();
        let a2 = -(r2.depth + 1);
        l2.unshift(a2);
        for (let e12 = r2.depth, t10 = r2.pos - 1; e12 > 0; e12--, t10--) {
          let n4 = r2.node(e12).type.spec;
          if (n4.defining || n4.definingAsContext || n4.isolating) break;
          l2.indexOf(e12) > -1 ? a2 = e12 : r2.before(e12) == t10 && l2.splice(1, 0, -e12);
        }
        let h2 = l2.indexOf(a2), d2 = [], c2 = i2.openStart;
        for (let e12 = i2.content, t10 = 0; ; t10++) {
          let n4 = e12.firstChild;
          if (d2.push(n4), t10 == i2.openStart) break;
          e12 = n4.content;
        }
        for (let e12 = c2 - 1; e12 >= 0; e12--) {
          var p2;
          let t10 = d2[e12], n4 = (p2 = t10.type).spec.defining || p2.spec.definingForContent;
          if (n4 && !t10.sameMarkup(r2.node(Math.abs(a2) - 1))) c2 = e12;
          else if (n4 || !t10.type.isTextblock) break;
        }
        for (let n4 = i2.openStart; n4 >= 0; n4--) {
          let a3 = (n4 + c2 + 1) % (i2.openStart + 1), p3 = d2[a3];
          if (p3) for (let n5 = 0; n5 < l2.length; n5++) {
            let d3 = l2[(n5 + h2) % l2.length], c3 = true;
            d3 < 0 && (c3 = false, d3 = -d3);
            let f2 = r2.node(d3 - 1), u3 = r2.index(d3 - 1);
            if (f2.canReplaceWith(u3, u3, p3.type, p3.marks)) return e11.replace(r2.before(d3), c3 ? s2.after(d3) : o3, new t.k((function e12(n6, o4, i3, r3, s3) {
              if (o4 < i3) {
                let t10 = n6.firstChild;
                n6 = n6.replaceChild(0, t10.copy(e12(t10.content, o4 + 1, i3, r3, t10)));
              }
              if (o4 > r3) {
                let e13 = s3.contentMatchAt(0), o5 = e13.fillBefore(n6).append(n6);
                n6 = o5.append(e13.matchFragment(o5).fillBefore(t.y.empty, true));
              }
              return n6;
            })(i2.content, 0, i2.openStart, a3), a3, i2.openEnd));
          }
        }
        let u2 = e11.steps.length;
        for (let t10 = l2.length - 1; t10 >= 0 && (e11.replace(n3, o3, i2), !(e11.steps.length > u2)); t10--) {
          let e12 = l2[t10];
          e12 < 0 || (n3 = r2.before(e12), o3 = s2.after(e12));
        }
      })(this, e10, n2, o2), this;
    }
    replaceRangeWith(e10, n2, o2) {
      var i2 = e10, r2 = n2;
      if (!o2.isInline && i2 == r2 && this.doc.resolve(i2).parent.content.size) {
        let e11 = (function(e12, t10, n3) {
          let o3 = e12.resolve(t10);
          if (o3.parent.canReplaceWith(o3.index(), o3.index(), n3)) return t10;
          if (0 == o3.parentOffset) for (let e13 = o3.depth - 1; e13 >= 0; e13--) {
            let t11 = o3.index(e13);
            if (o3.node(e13).canReplaceWith(t11, t11, n3)) return o3.before(e13 + 1);
            if (t11 > 0) return null;
          }
          if (o3.parentOffset == o3.parent.content.size) for (let e13 = o3.depth - 1; e13 >= 0; e13--) {
            let t11 = o3.indexAfter(e13);
            if (o3.node(e13).canReplaceWith(t11, t11, n3)) return o3.after(e13 + 1);
            if (t11 < o3.node(e13).childCount) break;
          }
          return null;
        })(this.doc, i2, o2.type);
        null != e11 && (i2 = r2 = e11);
      }
      return this.replaceRange(i2, r2, new t.k(t.y.from(o2), 0, 0)), this;
    }
    deleteRange(e10, t10) {
      return !(function(e11, t11, n2) {
        let o2 = e11.doc.resolve(t11), i2 = e11.doc.resolve(n2);
        if (o2.parent.isTextblock && i2.parent.isTextblock && o2.start() != i2.start() && 0 == o2.parentOffset && 0 == i2.parentOffset) {
          let r3 = o2.sharedDepth(n2), s2 = false;
          for (let e12 = o2.depth; e12 > r3; e12--) o2.node(e12).type.spec.isolating && (s2 = true);
          for (let e12 = i2.depth; e12 > r3; e12--) i2.node(e12).type.spec.isolating && (s2 = true);
          if (!s2) {
            for (let e12 = o2.depth; e12 > 0 && t11 == o2.start(e12); e12--) t11 = o2.before(e12);
            for (let e12 = i2.depth; e12 > 0 && n2 == i2.start(e12); e12--) n2 = i2.before(e12);
            o2 = e11.doc.resolve(t11), i2 = e11.doc.resolve(n2);
          }
        }
        let r2 = A(o2, i2);
        for (let t12 = 0; t12 < r2.length; t12++) {
          let n3 = r2[t12], s2 = t12 == r2.length - 1;
          if (s2 && 0 == n3 || o2.node(n3).type.contentMatch.validEnd) return e11.delete(o2.start(n3), i2.end(n3));
          if (n3 > 0 && (s2 || o2.node(n3 - 1).canReplace(o2.index(n3 - 1), i2.indexAfter(n3 - 1)))) return e11.delete(o2.before(n3), i2.after(n3));
        }
        for (let r3 = 1; r3 <= o2.depth && r3 <= i2.depth; r3++) if (t11 - o2.start(r3) == o2.depth - r3 && n2 > o2.end(r3) && i2.end(r3) - n2 != i2.depth - r3 && o2.start(r3 - 1) == i2.start(r3 - 1) && o2.node(r3 - 1).canReplace(o2.index(r3 - 1), i2.index(r3 - 1))) return e11.delete(o2.before(r3), n2);
        e11.delete(t11, n2);
      })(this, e10, t10), this;
    }
    lift(e10, n2) {
      return !(function(e11, n3, o2) {
        let { $from: i2, $to: r2, depth: s2 } = n3, l2 = i2.before(s2 + 1), a2 = r2.after(s2 + 1), h2 = l2, d2 = a2, c2 = t.y.empty, p2 = 0;
        for (let e12 = s2, n4 = false; e12 > o2; e12--) n4 || i2.index(e12) > 0 ? (n4 = true, c2 = t.y.from(i2.node(e12).copy(c2)), p2++) : h2--;
        let f2 = t.y.empty, m2 = 0;
        for (let e12 = s2, n4 = false; e12 > o2; e12--) n4 || r2.after(e12 + 1) < r2.end(e12) ? (n4 = true, f2 = t.y.from(r2.node(e12).copy(f2)), m2++) : d2++;
        e11.step(new u(h2, d2, l2, a2, new t.k(c2.append(f2), p2, m2), c2.size - p2, true));
      })(this, e10, n2), this;
    }
    join(e10, n2 = 1) {
      return !(function(e11, n3, o2) {
        let i2 = null, { linebreakReplacement: r2 } = e11.doc.type.schema, s2 = e11.doc.resolve(n3 - o2), l2 = s2.node().type;
        if (r2 && l2.inlineContent) {
          let e12 = "pre" == l2.whitespace, t10 = !!l2.contentMatch.matchType(r2);
          e12 && !t10 ? i2 = false : !e12 && t10 && (i2 = true);
        }
        let a2 = e11.steps.length;
        if (false === i2) {
          let t10 = e11.doc.resolve(n3 + o2);
          b(e11, t10.node(), t10.before(), a2);
        }
        l2.inlineContent && g(e11, n3 + o2 - 1, l2, s2.node().contentMatchAt(s2.index()), null == i2);
        let h2 = e11.mapping.slice(a2), d2 = h2.map(n3 - o2);
        if (e11.step(new f(d2, h2.map(n3 + o2, -1), t.k.empty, true)), true === i2) {
          let t10 = e11.doc.resolve(d2);
          w(e11, t10.node(), t10.before(), e11.steps.length);
        }
      })(this, e10, n2), this;
    }
    wrap(e10, n2) {
      return !(function(e11, n3, o2) {
        let i2 = t.y.empty;
        for (let e12 = o2.length - 1; e12 >= 0; e12--) {
          if (i2.size) {
            let t10 = o2[e12].type.contentMatch.matchFragment(i2);
            if (!t10 || !t10.validEnd) throw RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
          }
          i2 = t.y.from(o2[e12].type.create(o2[e12].attrs, i2));
        }
        let r2 = n3.start, s2 = n3.end;
        e11.step(new u(r2, s2, r2, s2, new t.k(i2, 0, 0), o2.length, true));
      })(this, e10, n2), this;
    }
    setBlockType(e10, n2 = e10, o2, i2 = null) {
      var r2 = this;
      if (!o2.isTextblock) throw RangeError("Type given to setBlockType should be a textblock");
      let s2 = r2.steps.length;
      return r2.doc.nodesBetween(e10, n2, (e11, n3) => {
        var l2, a2, h2;
        let d2, c2, p2 = "function" == typeof i2 ? i2(e11) : i2;
        if (e11.isTextblock && !e11.hasMarkup(o2, p2) && (l2 = r2.doc, a2 = r2.mapping.slice(s2).map(n3), h2 = o2, c2 = (d2 = l2.resolve(a2)).index(), d2.parent.canReplaceWith(c2, c2 + 1, h2))) {
          let i3 = null;
          if (o2.schema.linebreakReplacement) {
            let e12 = "pre" == o2.whitespace, t10 = !!o2.contentMatch.matchType(o2.schema.linebreakReplacement);
            e12 && !t10 ? i3 = false : !e12 && t10 && (i3 = true);
          }
          false === i3 && b(r2, e11, n3, s2), g(r2, r2.mapping.slice(s2).map(n3, 1), o2, void 0, null === i3);
          let l3 = r2.mapping.slice(s2), a3 = l3.map(n3, 1), h3 = l3.map(n3 + e11.nodeSize, 1);
          return r2.step(new u(a3, h3, a3 + 1, h3 - 1, new t.k(t.y.from(o2.create(p2, null, e11.marks)), 0, 0), 1, true)), true === i3 && w(r2, e11, n3, s2), false;
        }
      }), this;
    }
    setNodeMarkup(e10, n2, o2 = null, i2) {
      return !(function(e11, n3, o3, i3, r2) {
        let s2 = e11.doc.nodeAt(n3);
        if (!s2) throw RangeError("No node at given position");
        o3 || (o3 = s2.type);
        let l2 = o3.create(i3, null, r2 || s2.marks);
        if (s2.isLeaf) return e11.replaceWith(n3, n3 + s2.nodeSize, l2);
        if (!o3.validContent(s2.content)) throw RangeError("Invalid content for node type " + o3.name);
        e11.step(new u(n3, n3 + s2.nodeSize, n3 + 1, n3 + s2.nodeSize - 1, new t.k(t.y.from(l2), 0, 0), 1, true));
      })(this, e10, n2, o2, i2), this;
    }
    setNodeAttribute(e10, t10, n2) {
      return this.step(new E(e10, t10, n2)), this;
    }
    setDocAttribute(e10, t10) {
      return this.step(new R(e10, t10)), this;
    }
    addNodeMark(e10, t10) {
      return this.step(new c(e10, t10)), this;
    }
    removeNodeMark(e10, n2) {
      let o2 = this.doc.nodeAt(e10);
      if (!o2) throw RangeError("No node at position " + e10);
      if (n2 instanceof t.H) n2.isInSet(o2.marks) && this.step(new p(e10, n2));
      else {
        let t10 = o2.marks, i2, r2 = [];
        for (; i2 = n2.isInSet(t10); ) r2.push(new p(e10, i2)), t10 = i2.removeFromSet(t10);
        for (let e11 = r2.length - 1; e11 >= 0; e11--) this.step(r2[e11]);
      }
      return this;
    }
    split(e10, n2 = 1, o2) {
      return !(function(e11, n3, o3 = 1, i2) {
        let r2 = e11.doc.resolve(n3), s2 = t.y.empty, l2 = t.y.empty;
        for (let e12 = r2.depth, n4 = r2.depth - o3, a2 = o3 - 1; e12 > n4; e12--, a2--) {
          s2 = t.y.from(r2.node(e12).copy(s2));
          let n5 = i2 && i2[a2];
          l2 = t.y.from(n5 ? n5.type.create(n5.attrs, l2) : r2.node(e12).copy(l2));
        }
        e11.step(new f(n3, n3, new t.k(s2.append(l2), o3, o3), true));
      })(this, e10, n2, o2), this;
    }
    addMark(e10, t10, n2) {
      var o2;
      let i2, r2, s2, l2;
      return o2 = this, s2 = [], l2 = [], o2.doc.nodesBetween(e10, t10, (o3, a2, c2) => {
        if (!o3.isInline) return;
        let p2 = o3.marks;
        if (!n2.isInSet(p2) && c2.type.allowsMarkType(n2.type)) {
          let c3 = Math.max(a2, e10), f2 = Math.min(a2 + o3.nodeSize, t10), u2 = n2.addToSet(p2);
          for (let e11 = 0; e11 < p2.length; e11++) p2[e11].isInSet(u2) || (i2 && i2.to == c3 && i2.mark.eq(p2[e11]) ? i2.to = f2 : s2.push(i2 = new d(c3, f2, p2[e11])));
          r2 && r2.to == c3 ? r2.to = f2 : l2.push(r2 = new h(c3, f2, n2));
        }
      }), s2.forEach((e11) => o2.step(e11)), l2.forEach((e11) => o2.step(e11)), this;
    }
    removeMark(e10, n2, o2) {
      var i2;
      let r2, s2;
      return i2 = this, r2 = [], s2 = 0, i2.doc.nodesBetween(e10, n2, (i3, l2) => {
        if (!i3.isInline) return;
        s2++;
        let a2 = null;
        if (o2 instanceof t.M) {
          let e11 = i3.marks, t10;
          for (; t10 = o2.isInSet(e11); ) (a2 || (a2 = [])).push(t10), e11 = t10.removeFromSet(e11);
        } else o2 ? o2.isInSet(i3.marks) && (a2 = [o2]) : a2 = i3.marks;
        if (a2 && a2.length) {
          let t10 = Math.min(l2 + i3.nodeSize, n2);
          for (let n3 = 0; n3 < a2.length; n3++) {
            let o3 = a2[n3], i4;
            for (let e11 = 0; e11 < r2.length; e11++) {
              let t11 = r2[e11];
              t11.step == s2 - 1 && o3.eq(r2[e11].style) && (i4 = t11);
            }
            i4 ? (i4.to = t10, i4.step = s2) : r2.push({ style: o3, from: Math.max(l2, e10), to: t10, step: s2 });
          }
        }
      }), r2.forEach((e11) => i2.step(new d(e11.from, e11.to, e11.style))), this;
    }
    clearIncompatible(e10, t10, n2) {
      return g(this, e10, t10, n2), this;
    }
  }
  e.s(["x", 0, h, "Y", 0, E, "T", 0, R, "l", 0, i, "u", 0, d, "w", 0, u, "z", 0, f, "Z", 0, s, "U", 0, o, "h", 0, V, "n", 0, function(e10, t10) {
    let n2 = e10.resolve(t10), o2 = n2.index();
    return v(n2.nodeBefore, n2.nodeAfter) && n2.parent.canReplace(o2, o2 + 1);
  }, "J", 0, function(e10, t10, n2 = 1, o2) {
    let i2 = e10.resolve(t10), r2 = i2.depth - n2, s2 = o2 && o2[o2.length - 1] || i2.parent;
    if (r2 < 0 || i2.parent.type.spec.isolating || !i2.parent.canReplace(i2.index(), i2.parent.childCount) || !s2.type.validContent(i2.parent.content.cutByIndex(i2.index(), i2.parent.childCount))) return false;
    for (let e11 = i2.depth - 1, t11 = n2 - 2; e11 > r2; e11--, t11--) {
      let n3 = i2.node(e11), r3 = i2.index(e11);
      if (n3.type.spec.isolating) return false;
      let s3 = n3.content.cutByIndex(r3, n3.childCount), l3 = o2 && o2[t11 + 1];
      l3 && (s3 = s3.replaceChild(0, l3.type.create(l3.attrs)));
      let a3 = o2 && o2[t11] || n3;
      if (!n3.canReplace(r3 + 1, n3.childCount) || !a3.type.validContent(s3)) return false;
    }
    let l2 = i2.indexAfter(r2), a2 = o2 && o2[0];
    return i2.node(r2).canReplaceWith(l2, l2, a2 ? a2.type : i2.node(r2 + 1).type);
  }, "s", 0, k, "H", 0, function(e10, t10, n2 = null, o2 = e10) {
    let i2 = (function(e11, t11) {
      let { parent: n3, startIndex: o3, endIndex: i3 } = e11, r3 = n3.contentMatchAt(o3).findWrapping(t11);
      if (!r3) return null;
      let s2 = r3.length ? r3[0] : t11;
      return n3.canReplaceWith(o3, i3, s2) ? r3 : null;
    })(e10, t10), r2 = i2 && (function(e11, t11) {
      let { parent: n3, startIndex: o3, endIndex: i3 } = e11, r3 = n3.child(o3), s2 = t11.contentMatch.findWrapping(r3.type);
      if (!s2) return null;
      let l2 = (s2.length ? s2[s2.length - 1] : t11).contentMatch;
      for (let e12 = o3; l2 && e12 < i3; e12++) l2 = l2.matchType(n3.child(e12).type);
      return l2 && l2.validEnd ? s2 : null;
    })(o2, t10);
    return r2 ? i2.map(y).concat({ type: t10, attrs: n2 }).concat(r2.map(y)) : null;
  }, "y", 0, function(e10, t10, n2 = -1) {
    let o2 = e10.resolve(t10);
    for (let e11 = o2.depth; ; e11--) {
      let i2, r2, s2 = o2.index(e11);
      if (e11 == o2.depth ? (i2 = o2.nodeBefore, r2 = o2.nodeAfter) : n2 > 0 ? (i2 = o2.node(e11 + 1), s2++, r2 = o2.node(e11).maybeChild(s2)) : (i2 = o2.node(e11).maybeChild(s2 - 1), r2 = o2.node(e11 + 1)), i2 && !i2.isTextblock && v(i2, r2) && o2.node(e11).canReplace(s2, s2 + 1)) return t10;
      if (0 == e11) break;
      t10 = n2 < 0 ? o2.before(e11) : o2.after(e11);
    }
  }, "j", 0, function(e10) {
    let t10 = e10.parent.content.cutByIndex(e10.startIndex, e10.endIndex);
    for (let n2 = e10.depth, o2 = 0, i2 = 0; ; --n2) {
      let r2 = e10.$from.node(n2), s2 = e10.$from.index(n2) + o2, l2 = e10.$to.indexAfter(n2) - i2;
      if (n2 < e10.depth && r2.canReplace(s2, l2, t10)) return n2;
      if (0 == n2 || r2.type.spec.isolating || !((0 == s2 || r2.canReplace(s2, r2.childCount)) && (l2 == r2.childCount || r2.canReplace(0, l2)))) break;
      s2 && (o2 = 1), l2 < r2.childCount && (i2 = 1);
    }
    return null;
  }, "e", 0, S], 524617);
  let I = /* @__PURE__ */ Object.create(null);
  class B {
    constructor(e10, t10, n2) {
      this.$anchor = e10, this.$head = t10, this.ranges = n2 || [new F(e10.min(t10), e10.max(t10))];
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
      let e10 = this.ranges;
      for (let t10 = 0; t10 < e10.length; t10++) if (e10[t10].$from.pos != e10[t10].$to.pos) return false;
      return true;
    }
    content() {
      return this.$from.doc.slice(this.from, this.to, true);
    }
    replace(e10, n2 = t.k.empty) {
      let o2 = n2.content.lastChild, i2 = null;
      for (let e11 = 0; e11 < n2.openEnd; e11++) i2 = o2, o2 = o2.lastChild;
      let r2 = e10.steps.length, s2 = this.ranges;
      for (let l2 = 0; l2 < s2.length; l2++) {
        let { $from: a2, $to: h2 } = s2[l2], d2 = e10.mapping.slice(r2);
        e10.replaceRange(d2.map(a2.pos), d2.map(h2.pos), l2 ? t.k.empty : n2), 0 == l2 && H(e10, r2, (o2 ? o2.isInline : i2 && i2.isTextblock) ? -1 : 1);
      }
    }
    replaceWith(e10, t10) {
      let n2 = e10.steps.length, o2 = this.ranges;
      for (let i2 = 0; i2 < o2.length; i2++) {
        let { $from: r2, $to: s2 } = o2[i2], l2 = e10.mapping.slice(n2), a2 = l2.map(r2.pos), h2 = l2.map(s2.pos);
        i2 ? e10.deleteRange(a2, h2) : (e10.replaceRangeWith(a2, h2, t10), H(e10, n2, t10.isInline ? -1 : 1));
      }
    }
    static findFrom(e10, t10, n2 = false) {
      let o2 = e10.parent.inlineContent ? new L(e10) : j(e10.node(0), e10.parent, e10.pos, e10.index(), t10, n2);
      if (o2) return o2;
      for (let o3 = e10.depth - 1; o3 >= 0; o3--) {
        let i2 = t10 < 0 ? j(e10.node(0), e10.node(o3), e10.before(o3 + 1), e10.index(o3), t10, n2) : j(e10.node(0), e10.node(o3), e10.after(o3 + 1), e10.index(o3) + 1, t10, n2);
        if (i2) return i2;
      }
      return null;
    }
    static near(e10, t10 = 1) {
      return this.findFrom(e10, t10) || this.findFrom(e10, -t10) || new _(e10.node(0));
    }
    static atStart(e10) {
      return j(e10, e10, 0, 0, 1) || new _(e10);
    }
    static atEnd(e10) {
      return j(e10, e10, e10.content.size, e10.childCount, -1) || new _(e10);
    }
    static fromJSON(e10, t10) {
      if (!t10 || !t10.type) throw RangeError("Invalid input for Selection.fromJSON");
      let n2 = I[t10.type];
      if (!n2) throw RangeError(`No selection type ${t10.type} defined`);
      return n2.fromJSON(e10, t10);
    }
    static jsonID(e10, t10) {
      if (e10 in I) throw RangeError("Duplicate use of selection JSON ID " + e10);
      return I[e10] = t10, t10.prototype.jsonID = e10, t10;
    }
    getBookmark() {
      return L.between(this.$anchor, this.$head).getBookmark();
    }
  }
  B.prototype.visible = true;
  class F {
    constructor(e10, t10) {
      this.$from = e10, this.$to = t10;
    }
  }
  let z = false;
  function $(e10) {
    z || e10.parent.inlineContent || (z = true, console.warn("TextSelection endpoint not pointing into a node with inline content (" + e10.parent.type.name + ")"));
  }
  class L extends B {
    constructor(e10, t10 = e10) {
      $(e10), $(t10), super(e10, t10);
    }
    get $cursor() {
      return this.$anchor.pos == this.$head.pos ? this.$head : null;
    }
    map(e10, t10) {
      let n2 = e10.resolve(t10.map(this.head));
      if (!n2.parent.inlineContent) return B.near(n2);
      let o2 = e10.resolve(t10.map(this.anchor));
      return new L(o2.parent.inlineContent ? o2 : n2, n2);
    }
    replace(e10, n2 = t.k.empty) {
      if (super.replace(e10, n2), n2 == t.k.empty) {
        let t10 = this.$from.marksAcross(this.$to);
        t10 && e10.ensureMarks(t10);
      }
    }
    eq(e10) {
      return e10 instanceof L && e10.anchor == this.anchor && e10.head == this.head;
    }
    getBookmark() {
      return new J(this.anchor, this.head);
    }
    toJSON() {
      return { type: "text", anchor: this.anchor, head: this.head };
    }
    static fromJSON(e10, t10) {
      if ("number" != typeof t10.anchor || "number" != typeof t10.head) throw RangeError("Invalid input for TextSelection.fromJSON");
      return new L(e10.resolve(t10.anchor), e10.resolve(t10.head));
    }
    static create(e10, t10, n2 = t10) {
      let o2 = e10.resolve(t10);
      return new this(o2, n2 == t10 ? o2 : e10.resolve(n2));
    }
    static between(e10, t10, n2) {
      let o2 = e10.pos - t10.pos;
      if ((!n2 || o2) && (n2 = o2 >= 0 ? 1 : -1), !t10.parent.inlineContent) {
        let e11 = B.findFrom(t10, n2, true) || B.findFrom(t10, -n2, true);
        if (!e11) return B.near(t10, n2);
        t10 = e11.$head;
      }
      return e10.parent.inlineContent || (0 == o2 ? e10 = t10 : (e10 = (B.findFrom(e10, -n2, true) || B.findFrom(e10, n2, true)).$anchor).pos < t10.pos != o2 < 0 && (e10 = t10)), new L(e10, t10);
    }
  }
  B.jsonID("text", L);
  class J {
    constructor(e10, t10) {
      this.anchor = e10, this.head = t10;
    }
    map(e10) {
      return new J(e10.map(this.anchor), e10.map(this.head));
    }
    resolve(e10) {
      return L.between(e10.resolve(this.anchor), e10.resolve(this.head));
    }
  }
  class q extends B {
    constructor(e10) {
      let t10 = e10.nodeAfter, n2 = e10.node(0).resolve(e10.pos + t10.nodeSize);
      super(e10, n2), this.node = t10;
    }
    map(e10, t10) {
      let { deleted: n2, pos: o2 } = t10.mapResult(this.anchor), i2 = e10.resolve(o2);
      return n2 ? B.near(i2) : new q(i2);
    }
    content() {
      return new t.k(t.y.from(this.node), 0, 0);
    }
    eq(e10) {
      return e10 instanceof q && e10.anchor == this.anchor;
    }
    toJSON() {
      return { type: "node", anchor: this.anchor };
    }
    getBookmark() {
      return new W(this.anchor);
    }
    static fromJSON(e10, t10) {
      if ("number" != typeof t10.anchor) throw RangeError("Invalid input for NodeSelection.fromJSON");
      return new q(e10.resolve(t10.anchor));
    }
    static create(e10, t10) {
      return new q(e10.resolve(t10));
    }
    static isSelectable(e10) {
      return !e10.isText && false !== e10.type.spec.selectable;
    }
  }
  q.prototype.visible = false, B.jsonID("node", q);
  class W {
    constructor(e10) {
      this.anchor = e10;
    }
    map(e10) {
      let { deleted: t10, pos: n2 } = e10.mapResult(this.anchor);
      return t10 ? new J(n2, n2) : new W(n2);
    }
    resolve(e10) {
      let t10 = e10.resolve(this.anchor), n2 = t10.nodeAfter;
      return n2 && q.isSelectable(n2) ? new q(t10) : B.near(t10);
    }
  }
  class _ extends B {
    constructor(e10) {
      super(e10.resolve(0), e10.resolve(e10.content.size));
    }
    replace(e10, n2 = t.k.empty) {
      if (n2 == t.k.empty) {
        e10.delete(0, e10.doc.content.size);
        let t10 = B.atStart(e10.doc);
        t10.eq(e10.selection) || e10.setSelection(t10);
      } else super.replace(e10, n2);
    }
    toJSON() {
      return { type: "all" };
    }
    static fromJSON(e10) {
      return new _(e10);
    }
    map(e10) {
      return new _(e10);
    }
    eq(e10) {
      return e10 instanceof _;
    }
    getBookmark() {
      return K;
    }
  }
  B.jsonID("all", _);
  let K = { map() {
    return this;
  }, resolve: (e10) => new _(e10) };
  function j(e10, t10, n2, o2, i2, r2 = false) {
    if (t10.inlineContent) return L.create(e10, n2);
    for (let s2 = o2 - (i2 > 0 ? 0 : 1); i2 > 0 ? s2 < t10.childCount : s2 >= 0; s2 += i2) {
      let o3 = t10.child(s2);
      if (o3.isAtom) {
        if (!r2 && q.isSelectable(o3)) return q.create(e10, n2 - (i2 < 0 ? o3.nodeSize : 0));
      } else {
        let t11 = j(e10, o3, n2 + i2, i2 < 0 ? o3.childCount : 0, i2, r2);
        if (t11) return t11;
      }
      n2 += o3.nodeSize * i2;
    }
    return null;
  }
  function H(e10, t10, n2) {
    let o2, i2 = e10.steps.length - 1;
    if (i2 < t10) return;
    let r2 = e10.steps[i2];
    (r2 instanceof f || r2 instanceof u) && (e10.mapping.maps[i2].forEach((e11, t11, n3, i3) => {
      null == o2 && (o2 = i3);
    }), e10.setSelection(B.near(e10.doc.resolve(o2), n2)));
  }
  class U extends V {
    constructor(e10) {
      super(e10.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = /* @__PURE__ */ Object.create(null), this.time = Date.now(), this.curSelection = e10.selection, this.storedMarks = e10.storedMarks;
    }
    get selection() {
      return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
    }
    setSelection(e10) {
      if (e10.$from.doc != this.doc) throw RangeError("Selection passed to setSelection must point at the current document");
      return this.curSelection = e10, this.curSelectionFor = this.steps.length, this.updated = (1 | this.updated) & -3, this.storedMarks = null, this;
    }
    get selectionSet() {
      return (1 & this.updated) > 0;
    }
    setStoredMarks(e10) {
      return this.storedMarks = e10, this.updated |= 2, this;
    }
    ensureMarks(e10) {
      return t.H.sameSet(this.storedMarks || this.selection.$from.marks(), e10) || this.setStoredMarks(e10), this;
    }
    addStoredMark(e10) {
      return this.ensureMarks(e10.addToSet(this.storedMarks || this.selection.$head.marks()));
    }
    removeStoredMark(e10) {
      return this.ensureMarks(e10.removeFromSet(this.storedMarks || this.selection.$head.marks()));
    }
    get storedMarksSet() {
      return (2 & this.updated) > 0;
    }
    addStep(e10, t10) {
      super.addStep(e10, t10), this.updated = -3 & this.updated, this.storedMarks = null;
    }
    setTime(e10) {
      return this.time = e10, this;
    }
    replaceSelection(e10) {
      return this.selection.replace(this, e10), this;
    }
    replaceSelectionWith(e10, n2 = true) {
      let o2 = this.selection;
      return n2 && (e10 = e10.mark(this.storedMarks || (o2.empty ? o2.$from.marks() : o2.$from.marksAcross(o2.$to) || t.H.none))), o2.replaceWith(this, e10), this;
    }
    deleteSelection() {
      return this.selection.replace(this), this;
    }
    insertText(e10, t10, n2) {
      let o2 = this.doc.type.schema;
      if (null == t10) return e10 ? this.replaceSelectionWith(o2.text(e10), true) : this.deleteSelection();
      {
        if (null == n2 && (n2 = t10), !e10) return this.deleteRange(t10, n2);
        let i2 = this.storedMarks;
        if (!i2) {
          let e11 = this.doc.resolve(t10);
          i2 = n2 == t10 ? e11.marks() : e11.marksAcross(this.doc.resolve(n2));
        }
        return this.replaceRangeWith(t10, n2, o2.text(e10, i2)), this.selection.empty || this.selection.to != t10 + e10.length || this.setSelection(B.near(this.selection.$to)), this;
      }
    }
    setMeta(e10, t10) {
      return this.meta["string" == typeof e10 ? e10 : e10.key] = t10, this;
    }
    getMeta(e10) {
      return this.meta["string" == typeof e10 ? e10 : e10.key];
    }
    get isGeneric() {
      for (let e10 in this.meta) return false;
      return true;
    }
    scrollIntoView() {
      return this.updated |= 4, this;
    }
    get scrolledIntoView() {
      return (4 & this.updated) > 0;
    }
  }
  function G(e10, t10) {
    return t10 && e10 ? e10.bind(t10) : e10;
  }
  class Y {
    constructor(e10, t10, n2) {
      this.name = e10, this.init = G(t10.init, n2), this.apply = G(t10.apply, n2);
    }
  }
  let X = [new Y("doc", { init: (e10) => e10.doc || e10.schema.topNodeType.createAndFill(), apply: (e10) => e10.doc }), new Y("selection", { init: (e10, t10) => e10.selection || B.atStart(t10.doc), apply: (e10) => e10.selection }), new Y("storedMarks", { init: (e10) => e10.storedMarks || null, apply: (e10, t10, n2, o2) => o2.selection.$cursor ? e10.storedMarks : null }), new Y("scrollToSelection", { init: () => 0, apply: (e10, t10) => e10.scrolledIntoView ? t10 + 1 : t10 })];
  class Z {
    constructor(e10, t10) {
      this.schema = e10, this.plugins = [], this.pluginsByKey = /* @__PURE__ */ Object.create(null), this.fields = X.slice(), t10 && t10.forEach((e11) => {
        if (this.pluginsByKey[e11.key]) throw RangeError("Adding different instances of a keyed plugin (" + e11.key + ")");
        this.plugins.push(e11), this.pluginsByKey[e11.key] = e11, e11.spec.state && this.fields.push(new Y(e11.key, e11.spec.state, e11));
      });
    }
  }
  let Q = /* @__PURE__ */ Object.create(null);
  function ee(e10) {
    return e10 in Q ? e10 + "$" + ++Q[e10] : (Q[e10] = 0, e10 + "$");
  }
  e.s(["i", 0, _, "j", 0, class e10 {
    constructor(e11) {
      this.config = e11;
    }
    get schema() {
      return this.config.schema;
    }
    get plugins() {
      return this.config.plugins;
    }
    apply(e11) {
      return this.applyTransaction(e11).state;
    }
    filterTransaction(e11, t10 = -1) {
      for (let n2 = 0; n2 < this.config.plugins.length; n2++) if (n2 != t10) {
        let t11 = this.config.plugins[n2];
        if (t11.spec.filterTransaction && !t11.spec.filterTransaction.call(t11, e11, this)) return false;
      }
      return true;
    }
    applyTransaction(e11) {
      if (!this.filterTransaction(e11)) return { state: this, transactions: [] };
      let t10 = [e11], n2 = this.applyInner(e11), o2 = null;
      for (; ; ) {
        let i2 = false;
        for (let r2 = 0; r2 < this.config.plugins.length; r2++) {
          let s2 = this.config.plugins[r2];
          if (s2.spec.appendTransaction) {
            let l2 = o2 ? o2[r2].n : 0, a2 = o2 ? o2[r2].state : this, h2 = l2 < t10.length && s2.spec.appendTransaction.call(s2, l2 ? t10.slice(l2) : t10, a2, n2);
            if (h2 && n2.filterTransaction(h2, r2)) {
              if (h2.setMeta("appendedTransaction", e11), !o2) {
                o2 = [];
                for (let e12 = 0; e12 < this.config.plugins.length; e12++) o2.push(e12 < r2 ? { state: n2, n: t10.length } : { state: this, n: 0 });
              }
              t10.push(h2), n2 = n2.applyInner(h2), i2 = true;
            }
            o2 && (o2[r2] = { state: n2, n: t10.length });
          }
        }
        if (!i2) return { state: n2, transactions: t10 };
      }
    }
    applyInner(t10) {
      if (!t10.before.eq(this.doc)) throw RangeError("Applying a mismatched transaction");
      let n2 = new e10(this.config), o2 = this.config.fields;
      for (let e11 = 0; e11 < o2.length; e11++) {
        let i2 = o2[e11];
        n2[i2.name] = i2.apply(t10, this[i2.name], this, n2);
      }
      return n2;
    }
    get tr() {
      return new U(this);
    }
    static create(t10) {
      let n2 = new Z(t10.doc ? t10.doc.type.schema : t10.schema, t10.plugins), o2 = new e10(n2);
      for (let e11 = 0; e11 < n2.fields.length; e11++) o2[n2.fields[e11].name] = n2.fields[e11].init(t10, o2);
      return o2;
    }
    reconfigure(t10) {
      let n2 = new Z(this.schema, t10.plugins), o2 = n2.fields, i2 = new e10(n2);
      for (let e11 = 0; e11 < o2.length; e11++) {
        let n3 = o2[e11].name;
        i2[n3] = this.hasOwnProperty(n3) ? this[n3] : o2[e11].init(t10, i2);
      }
      return i2;
    }
    toJSON(e11) {
      let t10 = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
      if (this.storedMarks && (t10.storedMarks = this.storedMarks.map((e12) => e12.toJSON())), e11 && "object" == typeof e11) for (let n2 in e11) {
        if ("doc" == n2 || "selection" == n2) throw RangeError("The JSON fields `doc` and `selection` are reserved");
        let o2 = e11[n2], i2 = o2.spec.state;
        i2 && i2.toJSON && (t10[n2] = i2.toJSON.call(o2, this[o2.key]));
      }
      return t10;
    }
    static fromJSON(n2, o2, i2) {
      if (!o2) throw RangeError("Invalid input for EditorState.fromJSON");
      if (!n2.schema) throw RangeError("Required config field 'schema' missing");
      let r2 = new Z(n2.schema, n2.plugins), s2 = new e10(r2);
      return r2.fields.forEach((e11) => {
        if ("doc" == e11.name) s2.doc = t.$.fromJSON(n2.schema, o2.doc);
        else if ("selection" == e11.name) s2.selection = B.fromJSON(s2.doc, o2.selection);
        else if ("storedMarks" == e11.name) o2.storedMarks && (s2.storedMarks = o2.storedMarks.map(n2.schema.markFromJSON));
        else {
          if (i2) for (let t10 in i2) {
            let r3 = i2[t10], l2 = r3.spec.state;
            if (r3.key == e11.name && l2 && l2.fromJSON && Object.prototype.hasOwnProperty.call(o2, t10)) {
              s2[e11.name] = l2.fromJSON.call(r3, n2, o2[t10], s2);
              return;
            }
          }
          s2[e11.name] = e11.init(n2, s2);
        }
      }), s2;
    }
  }, "C", 0, q, "x", 0, class {
    constructor(e10) {
      this.spec = e10, this.props = {}, e10.props && (function e11(t10, n2, o2) {
        for (let i2 in t10) {
          let r2 = t10[i2];
          r2 instanceof Function ? r2 = r2.bind(n2) : "handleDOMEvents" == i2 && (r2 = e11(r2, n2, {})), o2[i2] = r2;
        }
        return o2;
      })(e10.props, this, this.props), this.key = e10.key ? e10.key.key : ee("plugin");
    }
    getState(e10) {
      return e10[this.key];
    }
  }, "p", 0, class {
    constructor(e10 = "key") {
      this.key = ee(e10);
    }
    get(e10) {
      return e10.config.pluginsByKey[this.key];
    }
    getState(e10) {
      return e10[this.key];
    }
  }, "e", 0, B, "D", 0, F, "k", 0, L], 175863);
  let et = function(e10) {
    for (var t10 = 0; ; t10++) if (!(e10 = e10.previousSibling)) return t10;
  }, en = function(e10) {
    let t10 = e10.assignedSlot || e10.parentNode;
    return t10 && 11 == t10.nodeType ? t10.host : t10;
  }, eo = null, ei = function(e10, t10, n2) {
    let o2 = eo || (eo = document.createRange());
    return o2.setEnd(e10, null == n2 ? e10.nodeValue.length : n2), o2.setStart(e10, t10 || 0), o2;
  }, er = function() {
    eo = null;
  }, es = function(e10, t10, n2, o2) {
    return n2 && (ea(e10, t10, n2, o2, -1) || ea(e10, t10, n2, o2, 1));
  }, el = /^(img|br|input|textarea|hr)$/i;
  function ea(e10, t10, n2, o2, i2) {
    for (var r2; ; ) {
      if (e10 == n2 && t10 == o2) return true;
      if (t10 == (i2 < 0 ? 0 : eh(e10))) {
        let n3 = e10.parentNode;
        if (!n3 || 1 != n3.nodeType || ed(e10) || el.test(e10.nodeName) || "false" == e10.contentEditable) return false;
        t10 = et(e10) + (i2 < 0 ? 0 : 1), e10 = n3;
      } else {
        if (1 != e10.nodeType) return false;
        let n3 = e10.childNodes[t10 + (i2 < 0 ? -1 : 0)];
        if (1 == n3.nodeType && "false" == n3.contentEditable) if (null == (r2 = n3.pmViewDesc) || !r2.ignoreForSelection) return false;
        else t10 += i2;
        else e10 = n3, t10 = i2 < 0 ? eh(e10) : 0;
      }
    }
  }
  function eh(e10) {
    return 3 == e10.nodeType ? e10.nodeValue.length : e10.childNodes.length;
  }
  function ed(e10) {
    let t10;
    for (let n2 = e10; n2 && !(t10 = n2.pmViewDesc); n2 = n2.parentNode) ;
    return t10 && t10.node && t10.node.isBlock && (t10.dom == e10 || t10.contentDOM == e10);
  }
  let ec = function(e10) {
    return e10.focusNode && es(e10.focusNode, e10.focusOffset, e10.anchorNode, e10.anchorOffset);
  };
  function ep(e10, t10) {
    let n2 = document.createEvent("Event");
    return n2.initEvent("keydown", true, true), n2.keyCode = e10, n2.key = n2.code = t10, n2;
  }
  let ef = "u" > typeof navigator ? navigator : null, eu = "u" > typeof document ? document : null, em = ef && ef.userAgent || "", eg = /Edge\/(\d+)/.exec(em), ey = /MSIE \d/.exec(em), ew = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(em), eb = !!(ey || ew || eg), ev = ey ? document.documentMode : ew ? +ew[1] : eg ? +eg[1] : 0, ek = !eb && /gecko\/(\d+)/i.test(em);
  ek && (/Firefox\/(\d+)/.exec(em) || [0, 0])[1];
  let eS = !eb && /Chrome\/(\d+)/.exec(em), eN = !!eS, eC = eS ? +eS[1] : 0, eM = !eb && !!ef && /Apple Computer/.test(ef.vendor), eD = eM && (/Mobile\/\w+/.test(em) || !!ef && ef.maxTouchPoints > 2), eO = eD || !!ef && /Mac/.test(ef.platform), ex = !!ef && /Win/.test(ef.platform), eT = /Android \d/.test(em), eA = !!eu && "webkitFontSmoothing" in eu.documentElement.style, eE = eA ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
  function eR(e10, t10) {
    return "number" == typeof e10 ? e10 : e10[t10];
  }
  function eP(e10, t10, n2) {
    if (!ez(t10) && 0 == t10.left) return;
    let o2 = e10.someProp("scrollThreshold") || 0, i2 = e10.someProp("scrollMargin") || 5, r2 = e10.dom.ownerDocument;
    for (let s2 = n2 || e10.dom; s2; ) {
      if (1 != s2.nodeType) {
        s2 = en(s2);
        continue;
      }
      let e11 = s2, n3 = e11 == r2.body, l2 = n3 ? (function(e12) {
        let t11 = e12.defaultView && e12.defaultView.visualViewport;
        return t11 ? { left: 0, right: t11.width, top: 0, bottom: t11.height } : { left: 0, right: e12.documentElement.clientWidth, top: 0, bottom: e12.documentElement.clientHeight };
      })(r2) : (function(e12) {
        let t11 = e12.getBoundingClientRect(), n4 = t11.width / e12.offsetWidth || 1, o3 = t11.height / e12.offsetHeight || 1;
        return { left: t11.left, right: t11.left + e12.clientWidth * n4, top: t11.top, bottom: t11.top + e12.clientHeight * o3 };
      })(e11), a2 = 0, h2 = 0;
      if (t10.top < l2.top + eR(o2, "top") ? h2 = -(l2.top - t10.top + eR(i2, "top")) : t10.bottom > l2.bottom - eR(o2, "bottom") && (h2 = t10.bottom - t10.top > l2.bottom - l2.top ? t10.top + eR(i2, "top") - l2.top : t10.bottom - l2.bottom + eR(i2, "bottom")), t10.left < l2.left + eR(o2, "left") ? a2 = -(l2.left - t10.left + eR(i2, "left")) : t10.right > l2.right - eR(o2, "right") && (a2 = t10.right - l2.right + eR(i2, "right")), a2 || h2) if (n3) r2.defaultView.scrollBy(a2, h2);
      else {
        let n4 = e11.scrollLeft, o3 = e11.scrollTop;
        h2 && (e11.scrollTop += h2), a2 && (e11.scrollLeft += a2);
        let i3 = e11.scrollLeft - n4, r3 = e11.scrollTop - o3;
        t10 = { left: t10.left - i3, top: t10.top - r3, right: t10.right - i3, bottom: t10.bottom - r3 };
      }
      let d2 = n3 ? "fixed" : getComputedStyle(s2).position;
      if (/^(fixed|sticky)$/.test(d2)) break;
      s2 = "absolute" == d2 ? s2.offsetParent : en(s2);
    }
  }
  function eV(e10) {
    let t10 = [], n2 = e10.ownerDocument;
    for (let o2 = e10; o2 && (t10.push({ dom: o2, top: o2.scrollTop, left: o2.scrollLeft }), e10 != n2); o2 = en(o2)) ;
    return t10;
  }
  function eI(e10, t10) {
    for (let n2 = 0; n2 < e10.length; n2++) {
      let { dom: o2, top: i2, left: r2 } = e10[n2];
      o2.scrollTop != i2 + t10 && (o2.scrollTop = i2 + t10), o2.scrollLeft != r2 && (o2.scrollLeft = r2);
    }
  }
  let eB = null;
  function eF(e10, t10) {
    return e10.left >= t10.left - 1 && e10.left <= t10.right + 1 && e10.top >= t10.top - 1 && e10.top <= t10.bottom + 1;
  }
  function ez(e10) {
    return e10.top < e10.bottom || e10.left < e10.right;
  }
  function e$(e10, t10) {
    let n2 = e10.getClientRects();
    if (n2.length) {
      let e11 = n2[t10 < 0 ? 0 : n2.length - 1];
      if (ez(e11)) return e11;
    }
    return Array.prototype.find.call(n2, ez) || e10.getBoundingClientRect();
  }
  let eL = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
  function eJ(e10, t10, n2) {
    let { node: o2, offset: i2, atom: r2 } = e10.docView.domFromPos(t10, n2 < 0 ? -1 : 1), s2 = eA || ek;
    if (3 == o2.nodeType) if (s2 && (eL.test(o2.nodeValue) || (n2 < 0 ? !i2 : i2 == o2.nodeValue.length))) {
      let e11 = e$(ei(o2, i2, i2), n2);
      if (ek && i2 && /\s/.test(o2.nodeValue[i2 - 1]) && i2 < o2.nodeValue.length) {
        let t11 = e$(ei(o2, i2 - 1, i2 - 1), -1);
        if (t11.top == e11.top) {
          let n3 = e$(ei(o2, i2, i2 + 1), -1);
          if (n3.top != e11.top) return eq(n3, n3.left < t11.left);
        }
      }
      return e11;
    } else {
      let e11 = i2, t11 = i2, r3 = n2 < 0 ? 1 : -1;
      return n2 < 0 && !i2 ? (t11++, r3 = -1) : n2 >= 0 && i2 == o2.nodeValue.length ? (e11--, r3 = 1) : n2 < 0 ? e11-- : t11++, eq(e$(ei(o2, e11, t11), r3), r3 < 0);
    }
    if (!e10.state.doc.resolve(t10 - (r2 || 0)).parent.inlineContent) {
      if (null == r2 && i2 && (n2 < 0 || i2 == eh(o2))) {
        let e11 = o2.childNodes[i2 - 1];
        if (1 == e11.nodeType) return eW(e11.getBoundingClientRect(), false);
      }
      if (null == r2 && i2 < eh(o2)) {
        let e11 = o2.childNodes[i2];
        if (1 == e11.nodeType) return eW(e11.getBoundingClientRect(), true);
      }
      return eW(o2.getBoundingClientRect(), n2 >= 0);
    }
    if (null == r2 && i2 && (n2 < 0 || i2 == eh(o2))) {
      let e11 = o2.childNodes[i2 - 1], t11 = 3 == e11.nodeType ? ei(e11, eh(e11) - !s2) : 1 != e11.nodeType || "BR" == e11.nodeName && e11.nextSibling ? null : e11;
      if (t11) return eq(e$(t11, 1), false);
    }
    if (null == r2 && i2 < eh(o2)) {
      let e11 = o2.childNodes[i2];
      for (; e11.pmViewDesc && e11.pmViewDesc.ignoreForCoords; ) e11 = e11.nextSibling;
      let t11 = e11 ? 3 == e11.nodeType ? ei(e11, 0, +!s2) : 1 == e11.nodeType ? e11 : null : null;
      if (t11) return eq(e$(t11, -1), true);
    }
    return eq(e$(3 == o2.nodeType ? ei(o2) : o2, -n2), n2 >= 0);
  }
  function eq(e10, t10) {
    if (0 == e10.width) return e10;
    let n2 = t10 ? e10.left : e10.right;
    return { top: e10.top, bottom: e10.bottom, left: n2, right: n2 };
  }
  function eW(e10, t10) {
    if (0 == e10.height) return e10;
    let n2 = t10 ? e10.top : e10.bottom;
    return { top: n2, bottom: n2, left: e10.left, right: e10.right };
  }
  function e_(e10, t10, n2) {
    let o2 = e10.state, i2 = e10.root.activeElement;
    o2 != t10 && e10.updateState(t10), i2 != e10.dom && e10.focus();
    try {
      return n2();
    } finally {
      o2 != t10 && e10.updateState(o2), i2 != e10.dom && i2 && i2.focus();
    }
  }
  let eK = /[\u0590-\u08ac]/, ej = null, eH = null, eU = false;
  class eG {
    constructor(e10, t10, n2, o2) {
      this.parent = e10, this.children = t10, this.dom = n2, this.contentDOM = o2, this.dirty = 0, n2.pmViewDesc = this;
    }
    matchesWidget(e10) {
      return false;
    }
    matchesMark(e10) {
      return false;
    }
    matchesNode(e10, t10, n2) {
      return false;
    }
    matchesHack(e10) {
      return false;
    }
    parseRule(e10) {
      return null;
    }
    stopEvent(e10) {
      return false;
    }
    get size() {
      let e10 = 0;
      for (let t10 = 0; t10 < this.children.length; t10++) e10 += this.children[t10].size;
      return e10;
    }
    get border() {
      return 0;
    }
    destroy() {
      this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0);
      for (let e10 = 0; e10 < this.children.length; e10++) this.children[e10].destroy();
    }
    posBeforeChild(e10) {
      for (let t10 = 0, n2 = this.posAtStart; ; t10++) {
        let o2 = this.children[t10];
        if (o2 == e10) return n2;
        n2 += o2.size;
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
    localPosFromDOM(e10, t10, n2) {
      let o2;
      if (this.contentDOM && this.contentDOM.contains(1 == e10.nodeType ? e10 : e10.parentNode)) if (n2 < 0) {
        let n3, o3;
        if (e10 == this.contentDOM) n3 = e10.childNodes[t10 - 1];
        else {
          for (; e10.parentNode != this.contentDOM; ) e10 = e10.parentNode;
          n3 = e10.previousSibling;
        }
        for (; n3 && !((o3 = n3.pmViewDesc) && o3.parent == this); ) n3 = n3.previousSibling;
        return n3 ? this.posBeforeChild(o3) + o3.size : this.posAtStart;
      } else {
        let n3, o3;
        if (e10 == this.contentDOM) n3 = e10.childNodes[t10];
        else {
          for (; e10.parentNode != this.contentDOM; ) e10 = e10.parentNode;
          n3 = e10.nextSibling;
        }
        for (; n3 && !((o3 = n3.pmViewDesc) && o3.parent == this); ) n3 = n3.nextSibling;
        return n3 ? this.posBeforeChild(o3) : this.posAtEnd;
      }
      if (e10 == this.dom && this.contentDOM) o2 = t10 > et(this.contentDOM);
      else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) o2 = 2 & e10.compareDocumentPosition(this.contentDOM);
      else if (this.dom.firstChild) {
        if (0 == t10) for (let t11 = e10; ; t11 = t11.parentNode) {
          if (t11 == this.dom) {
            o2 = false;
            break;
          }
          if (t11.previousSibling) break;
        }
        if (null == o2 && t10 == e10.childNodes.length) for (let t11 = e10; ; t11 = t11.parentNode) {
          if (t11 == this.dom) {
            o2 = true;
            break;
          }
          if (t11.nextSibling) break;
        }
      }
      return (null == o2 ? n2 > 0 : o2) ? this.posAtEnd : this.posAtStart;
    }
    nearestDesc(e10, t10 = false) {
      for (let n2 = true, o2 = e10; o2; o2 = o2.parentNode) {
        let i2 = this.getDesc(o2), r2;
        if (i2 && (!t10 || i2.node)) if (!n2 || !(r2 = i2.nodeDOM) || (1 == r2.nodeType ? r2.contains(1 == e10.nodeType ? e10 : e10.parentNode) : r2 == e10)) return i2;
        else n2 = false;
      }
    }
    getDesc(e10) {
      let t10 = e10.pmViewDesc;
      for (let e11 = t10; e11; e11 = e11.parent) if (e11 == this) return t10;
    }
    posFromDOM(e10, t10, n2) {
      for (let o2 = e10; o2; o2 = o2.parentNode) {
        let i2 = this.getDesc(o2);
        if (i2) return i2.localPosFromDOM(e10, t10, n2);
      }
      return -1;
    }
    descAt(e10) {
      for (let t10 = 0, n2 = 0; t10 < this.children.length; t10++) {
        let o2 = this.children[t10], i2 = n2 + o2.size;
        if (n2 == e10 && i2 != n2) {
          for (; !o2.border && o2.children.length; ) for (let e11 = 0; e11 < o2.children.length; e11++) {
            let t11 = o2.children[e11];
            if (t11.size) {
              o2 = t11;
              break;
            }
          }
          return o2;
        }
        if (e10 < i2) return o2.descAt(e10 - n2 - o2.border);
        n2 = i2;
      }
    }
    domFromPos(e10, t10) {
      if (!this.contentDOM) return { node: this.dom, offset: 0, atom: e10 + 1 };
      let n2 = 0, o2 = 0;
      for (let t11 = 0; n2 < this.children.length; n2++) {
        let i2 = this.children[n2], r2 = t11 + i2.size;
        if (r2 > e10 || i2 instanceof e2) {
          o2 = e10 - t11;
          break;
        }
        t11 = r2;
      }
      if (o2) return this.children[n2].domFromPos(o2 - this.children[n2].border, t10);
      for (let e11; n2 && !(e11 = this.children[n2 - 1]).size && e11 instanceof eY && e11.side >= 0; n2--) ;
      if (t10 <= 0) {
        let e11, o3 = true;
        for (; (e11 = n2 ? this.children[n2 - 1] : null) && e11.dom.parentNode != this.contentDOM; n2--, o3 = false) ;
        return e11 && t10 && o3 && !e11.border && !e11.domAtom ? e11.domFromPos(e11.size, t10) : { node: this.contentDOM, offset: e11 ? et(e11.dom) + 1 : 0 };
      }
      {
        let e11, o3 = true;
        for (; (e11 = n2 < this.children.length ? this.children[n2] : null) && e11.dom.parentNode != this.contentDOM; n2++, o3 = false) ;
        return e11 && o3 && !e11.border && !e11.domAtom ? e11.domFromPos(0, t10) : { node: this.contentDOM, offset: e11 ? et(e11.dom) : this.contentDOM.childNodes.length };
      }
    }
    parseRange(e10, t10, n2 = 0) {
      if (0 == this.children.length) return { node: this.contentDOM, from: e10, to: t10, fromOffset: 0, toOffset: this.contentDOM.childNodes.length };
      let o2 = -1, i2 = -1;
      for (let r2 = n2, s2 = 0; ; s2++) {
        let n3 = this.children[s2], l2 = r2 + n3.size;
        if (-1 == o2 && e10 <= l2) {
          let i3 = r2 + n3.border;
          if (e10 >= i3 && t10 <= l2 - n3.border && n3.node && n3.contentDOM && this.contentDOM.contains(n3.contentDOM)) return n3.parseRange(e10, t10, i3);
          e10 = r2;
          for (let t11 = s2; t11 > 0; t11--) {
            let n4 = this.children[t11 - 1];
            if (n4.size && n4.dom.parentNode == this.contentDOM && !n4.emptyChildAt(1)) {
              o2 = et(n4.dom) + 1;
              break;
            }
            e10 -= n4.size;
          }
          -1 == o2 && (o2 = 0);
        }
        if (o2 > -1 && (l2 > t10 || s2 == this.children.length - 1)) {
          t10 = l2;
          for (let e11 = s2 + 1; e11 < this.children.length; e11++) {
            let n4 = this.children[e11];
            if (n4.size && n4.dom.parentNode == this.contentDOM && !n4.emptyChildAt(-1)) {
              i2 = et(n4.dom);
              break;
            }
            t10 += n4.size;
          }
          -1 == i2 && (i2 = this.contentDOM.childNodes.length);
          break;
        }
        r2 = l2;
      }
      return { node: this.contentDOM, from: e10, to: t10, fromOffset: o2, toOffset: i2 };
    }
    emptyChildAt(e10) {
      if (this.border || !this.contentDOM || !this.children.length) return false;
      let t10 = this.children[e10 < 0 ? 0 : this.children.length - 1];
      return 0 == t10.size || t10.emptyChildAt(e10);
    }
    domAfterPos(e10) {
      let { node: t10, offset: n2 } = this.domFromPos(e10, 0);
      if (1 != t10.nodeType || n2 == t10.childNodes.length) throw RangeError("No node after pos " + e10);
      return t10.childNodes[n2];
    }
    setSelection(e10, t10, n2, o2 = false) {
      let i2 = Math.min(e10, t10), r2 = Math.max(e10, t10);
      for (let s3 = 0, l3 = 0; s3 < this.children.length; s3++) {
        let a3 = this.children[s3], h3 = l3 + a3.size;
        if (i2 > l3 && r2 < h3) return a3.setSelection(e10 - l3 - a3.border, t10 - l3 - a3.border, n2, o2);
        l3 = h3;
      }
      let s2 = this.domFromPos(e10, e10 ? -1 : 1), l2 = t10 == e10 ? s2 : this.domFromPos(t10, t10 ? -1 : 1), a2 = n2.root.getSelection(), h2 = n2.domSelectionRange(), d2 = false;
      if ((ek || eM) && e10 == t10) {
        let { node: e11, offset: t11 } = s2;
        if (3 == e11.nodeType) {
          if ((d2 = !!(t11 && "\n" == e11.nodeValue[t11 - 1])) && t11 == e11.nodeValue.length) for (let t12 = e11, n3; t12; t12 = t12.parentNode) {
            if (n3 = t12.nextSibling) {
              "BR" == n3.nodeName && (s2 = l2 = { node: n3.parentNode, offset: et(n3) + 1 });
              break;
            }
            let e12 = t12.pmViewDesc;
            if (e12 && e12.node && e12.node.isBlock) break;
          }
        } else {
          let n3 = e11.childNodes[t11 - 1];
          d2 = n3 && ("BR" == n3.nodeName || "false" == n3.contentEditable);
        }
      }
      if (ek && h2.focusNode && h2.focusNode != l2.node && 1 == h2.focusNode.nodeType) {
        let e11 = h2.focusNode.childNodes[h2.focusOffset];
        e11 && "false" == e11.contentEditable && (o2 = true);
      }
      if (!(o2 || d2 && eM) && es(s2.node, s2.offset, h2.anchorNode, h2.anchorOffset) && es(l2.node, l2.offset, h2.focusNode, h2.focusOffset)) return;
      let c2 = false;
      if ((a2.extend || e10 == t10) && !(d2 && ek)) {
        a2.collapse(s2.node, s2.offset);
        try {
          e10 != t10 && a2.extend(l2.node, l2.offset), c2 = true;
        } catch (e11) {
        }
      }
      if (!c2) {
        if (e10 > t10) {
          let e11 = s2;
          s2 = l2, l2 = e11;
        }
        let n3 = document.createRange();
        n3.setEnd(l2.node, l2.offset), n3.setStart(s2.node, s2.offset), a2.removeAllRanges(), a2.addRange(n3);
      }
    }
    ignoreMutation(e10) {
      return !this.contentDOM && "selection" != e10.type;
    }
    get contentLost() {
      return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM);
    }
    markDirty(e10, t10) {
      for (let n2 = 0, o2 = 0; o2 < this.children.length; o2++) {
        let i2 = this.children[o2], r2 = n2 + i2.size;
        if (n2 == r2 ? e10 <= r2 && t10 >= n2 : e10 < r2 && t10 > n2) {
          let o3 = n2 + i2.border, s2 = r2 - i2.border;
          if (e10 >= o3 && t10 <= s2) {
            this.dirty = e10 == n2 || t10 == r2 ? 2 : 1, e10 == o3 && t10 == s2 && (i2.contentLost || i2.dom.parentNode != this.contentDOM) ? i2.dirty = 3 : i2.markDirty(e10 - o3, t10 - o3);
            return;
          }
          i2.dirty = i2.dom != i2.contentDOM || i2.dom.parentNode != this.contentDOM || i2.children.length ? 3 : 2;
        }
        n2 = r2;
      }
      this.dirty = 2;
    }
    markParentsDirty() {
      let e10 = 1;
      for (let t10 = this.parent; t10; t10 = t10.parent, e10++) {
        let n2 = 1 == e10 ? 2 : 1;
        t10.dirty < n2 && (t10.dirty = n2);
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
    isText(e10) {
      return false;
    }
  }
  class eY extends eG {
    constructor(e10, t10, n2, o2) {
      let i2, r2 = t10.type.toDOM;
      if ("function" == typeof r2 && (r2 = r2(n2, () => i2 ? i2.parent ? i2.parent.posBeforeChild(i2) : void 0 : o2)), !t10.type.spec.raw) {
        if (1 != r2.nodeType) {
          let e11 = document.createElement("span");
          e11.appendChild(r2), r2 = e11;
        }
        r2.hasAttribute("contenteditable") || (r2.contentEditable = "false"), r2.classList.add("ProseMirror-widget");
      }
      super(e10, [], r2, null), this.widget = t10, this.widget = t10, i2 = this;
    }
    matchesWidget(e10) {
      return 0 == this.dirty && e10.type.eq(this.widget.type);
    }
    parseRule() {
      return { ignore: true };
    }
    stopEvent(e10) {
      let t10 = this.widget.spec.stopEvent;
      return !!t10 && t10(e10);
    }
    ignoreMutation(e10) {
      return "selection" != e10.type || this.widget.spec.ignoreSelection;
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
  class eX extends eG {
    constructor(e10, t10, n2, o2) {
      super(e10, [], t10, null), this.textDOM = n2, this.text = o2;
    }
    get size() {
      return this.text.length;
    }
    localPosFromDOM(e10, t10) {
      return e10 != this.textDOM ? this.posAtStart + (t10 ? this.size : 0) : this.posAtStart + t10;
    }
    domFromPos(e10) {
      return { node: this.textDOM, offset: e10 };
    }
    ignoreMutation(e10) {
      return "characterData" === e10.type && e10.target.nodeValue == e10.oldValue;
    }
  }
  class eZ extends eG {
    constructor(e10, t10, n2, o2, i2) {
      super(e10, [], n2, o2), this.mark = t10, this.spec = i2;
    }
    static create(e10, n2, o2, i2) {
      let r2 = i2.nodeViews[n2.type.name], s2 = r2 && r2(n2, i2, o2);
      return s2 && s2.dom || (s2 = t.h.renderSpec(document, n2.type.spec.toDOM(n2, o2), null, n2.attrs)), new eZ(e10, n2, s2.dom, s2.contentDOM || s2.dom, s2);
    }
    parseRule() {
      return 3 & this.dirty || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM };
    }
    matchesMark(e10) {
      return 3 != this.dirty && this.mark.eq(e10);
    }
    markDirty(e10, t10) {
      if (super.markDirty(e10, t10), 0 != this.dirty) {
        let e11 = this.parent;
        for (; !e11.node; ) e11 = e11.parent;
        e11.dirty < this.dirty && (e11.dirty = this.dirty), this.dirty = 0;
      }
    }
    slice(e10, t10, n2) {
      let o2 = eZ.create(this.parent, this.mark, true, n2), i2 = this.children, r2 = this.size;
      t10 < r2 && (i2 = to(i2, t10, r2, n2)), e10 > 0 && (i2 = to(i2, 0, e10, n2));
      for (let e11 = 0; e11 < i2.length; e11++) i2[e11].parent = o2;
      return o2.children = i2, o2;
    }
    ignoreMutation(e10) {
      return this.spec.ignoreMutation ? this.spec.ignoreMutation(e10) : super.ignoreMutation(e10);
    }
    destroy() {
      this.spec.destroy && this.spec.destroy(), super.destroy();
    }
  }
  class eQ extends eG {
    constructor(e10, t10, n2, o2, i2, r2, s2) {
      super(e10, [], i2, r2), this.node = t10, this.outerDeco = n2, this.innerDeco = o2, this.nodeDOM = s2;
    }
    static create(e10, n2, o2, i2, r2, s2) {
      let l2 = r2.nodeViews[n2.type.name], a2, h2 = l2 && l2(n2, r2, () => a2 ? a2.parent ? a2.parent.posBeforeChild(a2) : void 0 : s2, o2, i2), d2 = h2 && h2.dom, c2 = h2 && h2.contentDOM;
      if (n2.isText) if (d2) {
        if (3 != d2.nodeType) throw RangeError("Text must be rendered as a DOM text node");
      } else d2 = document.createTextNode(n2.text);
      else if (!d2) {
        let e11 = t.h.renderSpec(document, n2.type.spec.toDOM(n2), null, n2.attrs);
        ({ dom: d2, contentDOM: c2 } = e11);
      }
      c2 || n2.isText || "BR" == d2.nodeName || (d2.hasAttribute("contenteditable") || (d2.contentEditable = "false"), n2.type.spec.draggable && (d2.draggable = true));
      let p2 = d2;
      return (d2 = e7(d2, o2, n2), h2) ? a2 = new e3(e10, n2, o2, i2, d2, c2 || null, p2, h2) : n2.isText ? new e1(e10, n2, o2, i2, d2, p2) : new eQ(e10, n2, o2, i2, d2, c2 || null, p2);
    }
    parseRule(e10) {
      if (this.node.type.spec.reparseInView) return null;
      let n2 = { node: this.node.type.name, attrs: this.node.attrs };
      if ("pre" == this.node.type.whitespace && (n2.preserveWhitespace = "full"), this.contentDOM) if (this.contentLost) {
        for (let e11 = this.children.length - 1; e11 >= 0; e11--) {
          let t10 = this.children[e11];
          if (this.dom.contains(t10.dom.parentNode)) {
            n2.contentElement = t10.dom.parentNode;
            break;
          }
        }
        if (!n2.contentElement) {
          let o2 = e10 && e10.find((t10) => 1 == t10.nodeType && 0 > e10.indexOf(t10.parentNode) && this.dom.contains(t10));
          o2 ? n2.contentElement = o2 : n2.getContent = () => t.y.empty;
        }
      } else n2.contentElement = this.contentDOM;
      else n2.getContent = () => this.node.content;
      return n2;
    }
    matchesNode(e10, t10, n2) {
      return 0 == this.dirty && e10.eq(this.node) && e9(t10, this.outerDeco) && n2.eq(this.innerDeco);
    }
    get size() {
      return this.node.nodeSize;
    }
    get border() {
      return +!this.node.isLeaf;
    }
    updateChildren(e10, n2) {
      let o2 = this.node.inlineContent, i2 = n2, r2 = e10.composing ? this.localCompositionInfo(e10, n2) : null, s2 = r2 && r2.pos > -1 ? r2 : null, l2 = r2 && r2.pos < 0, a2 = new tt(this, s2 && s2.node, e10);
      (function(e11, t10, n3, o3) {
        let i3 = t10.locals(e11), r3 = 0;
        if (0 == i3.length) {
          for (let n4 = 0; n4 < e11.childCount; n4++) {
            let s4 = e11.child(n4);
            o3(s4, i3, t10.forChild(r3, s4), n4), r3 += s4.nodeSize;
          }
          return;
        }
        let s3 = 0, l3 = [], a3 = null;
        for (let h2 = 0; ; ) {
          let d2, c2, p2, f2;
          for (; s3 < i3.length && i3[s3].to == r3; ) {
            let e12 = i3[s3++];
            e12.widget && (d2 ? (c2 || (c2 = [d2])).push(e12) : d2 = e12);
          }
          if (d2) if (c2) {
            c2.sort(tn);
            for (let e12 = 0; e12 < c2.length; e12++) n3(c2[e12], h2, !!a3);
          } else n3(d2, h2, !!a3);
          if (a3) f2 = -1, p2 = a3, a3 = null;
          else if (h2 < e11.childCount) f2 = h2, p2 = e11.child(h2++);
          else break;
          for (let e12 = 0; e12 < l3.length; e12++) l3[e12].to <= r3 && l3.splice(e12--, 1);
          for (; s3 < i3.length && i3[s3].from <= r3 && i3[s3].to > r3; ) l3.push(i3[s3++]);
          let u2 = r3 + p2.nodeSize;
          if (p2.isText) {
            let e12 = u2;
            s3 < i3.length && i3[s3].from < e12 && (e12 = i3[s3].from);
            for (let t11 = 0; t11 < l3.length; t11++) l3[t11].to < e12 && (e12 = l3[t11].to);
            e12 < u2 && (a3 = p2.cut(e12 - r3), p2 = p2.cut(0, e12 - r3), u2 = e12, f2 = -1);
          } else for (; s3 < i3.length && i3[s3].to < u2; ) s3++;
          let m2 = p2.isInline && !p2.isLeaf ? l3.filter((e12) => !e12.inline) : l3.slice();
          o3(p2, m2, t10.forChild(r3, p2), f2), r3 = u2;
        }
      })(this.node, this.innerDeco, (n3, r3, s3) => {
        n3.spec.marks ? a2.syncToMarks(n3.spec.marks, o2, e10, r3) : n3.type.side >= 0 && !s3 && a2.syncToMarks(r3 == this.node.childCount ? t.H.none : this.node.child(r3).marks, o2, e10, r3), a2.placeWidget(n3, e10, i2);
      }, (t10, n3, s3, h2) => {
        let d2;
        a2.syncToMarks(t10.marks, o2, e10, h2), a2.findNodeMatch(t10, n3, s3, h2) || l2 && e10.state.selection.from > i2 && e10.state.selection.to < i2 + t10.nodeSize && (d2 = a2.findIndexWithChild(r2.node)) > -1 && a2.updateNodeAt(t10, n3, s3, d2, e10) || a2.updateNextNode(t10, n3, s3, e10, h2, i2) || a2.addNode(t10, n3, s3, e10, i2), i2 += t10.nodeSize;
      }), a2.syncToMarks([], o2, e10, 0), this.node.isTextblock && a2.addTextblockHacks(), a2.destroyRest(), (a2.changed || 2 == this.dirty) && (s2 && this.protectLocalComposition(e10, s2), (function e11(t10, n3, o3) {
        let i3 = t10.firstChild, r3 = false;
        for (let s3 = 0; s3 < n3.length; s3++) {
          let l3 = n3[s3], a3 = l3.dom;
          if (a3.parentNode == t10) {
            for (; a3 != i3; ) i3 = te(i3), r3 = true;
            i3 = i3.nextSibling;
          } else r3 = true, t10.insertBefore(a3, i3);
          if (l3 instanceof eZ) {
            let n4 = i3 ? i3.previousSibling : t10.lastChild;
            e11(l3.contentDOM, l3.children, o3), i3 = n4 ? n4.nextSibling : t10.firstChild;
          }
        }
        for (; i3; ) i3 = te(i3), r3 = true;
        r3 && o3.trackWrites == t10 && (o3.trackWrites = null);
      })(this.contentDOM, this.children, e10), eD && (function(e11) {
        if ("UL" == e11.nodeName || "OL" == e11.nodeName) {
          let t10 = e11.style.cssText;
          e11.style.cssText = t10 + "; list-style: square !important", window.getComputedStyle(e11).listStyle, e11.style.cssText = t10;
        }
      })(this.dom));
    }
    localCompositionInfo(e10, t10) {
      let { from: n2, to: o2 } = e10.state.selection;
      if (!(e10.state.selection instanceof L) || n2 < t10 || o2 > t10 + this.node.content.size) return null;
      let i2 = e10.input.compositionNode;
      if (!i2 || !this.dom.contains(i2.parentNode)) return null;
      if (!this.node.inlineContent) return { node: i2, pos: -1, text: "" };
      {
        let e11 = i2.nodeValue, r2 = (function(e12, t11, n3, o3) {
          for (let i3 = 0, r3 = 0; i3 < e12.childCount && r3 <= o3; ) {
            let s2 = e12.child(i3++), l2 = r3;
            if (r3 += s2.nodeSize, !s2.isText) continue;
            let a2 = s2.text;
            for (; i3 < e12.childCount; ) {
              let t12 = e12.child(i3++);
              if (r3 += t12.nodeSize, !t12.isText) break;
              a2 += t12.text;
            }
            if (r3 >= n3) {
              if (r3 >= o3 && a2.slice(o3 - t11.length - l2, o3 - l2) == t11) return o3 - t11.length;
              let e13 = l2 < o3 ? a2.lastIndexOf(t11, o3 - l2 - 1) : -1;
              if (e13 >= 0 && e13 + t11.length + l2 >= n3) return l2 + e13;
              if (n3 == o3 && a2.length >= o3 + t11.length - l2 && a2.slice(o3 - l2, o3 - l2 + t11.length) == t11) return o3;
            }
          }
          return -1;
        })(this.node.content, e11, n2 - t10, o2 - t10);
        return r2 < 0 ? null : { node: i2, pos: r2, text: e11 };
      }
    }
    protectLocalComposition(e10, { node: t10, pos: n2, text: o2 }) {
      if (this.getDesc(t10)) return;
      let i2 = t10;
      for (; i2.parentNode != this.contentDOM; i2 = i2.parentNode) {
        for (; i2.previousSibling; ) i2.parentNode.removeChild(i2.previousSibling);
        for (; i2.nextSibling; ) i2.parentNode.removeChild(i2.nextSibling);
        i2.pmViewDesc && (i2.pmViewDesc = void 0);
      }
      let r2 = new eX(this, i2, t10, o2);
      e10.input.compositionNodes.push(r2), this.children = to(this.children, n2, n2 + o2.length, e10, r2);
    }
    update(e10, t10, n2, o2) {
      return 3 != this.dirty && !!e10.sameMarkup(this.node) && (this.updateInner(e10, t10, n2, o2), true);
    }
    updateInner(e10, t10, n2, o2) {
      this.updateOuterDeco(t10), this.node = e10, this.innerDeco = n2, this.contentDOM && this.updateChildren(o2, this.posAtStart), this.dirty = 0;
    }
    updateOuterDeco(e10) {
      if (e9(e10, this.outerDeco)) return;
      let t10 = 1 != this.nodeDOM.nodeType, n2 = this.dom;
      this.dom = e4(this.dom, this.nodeDOM, e8(this.outerDeco, this.node, t10), e8(e10, this.node, t10)), this.dom != n2 && (n2.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e10;
    }
    selectNode() {
      1 == this.nodeDOM.nodeType && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = true));
    }
    deselectNode() {
      1 == this.nodeDOM.nodeType && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
    }
    get domAtom() {
      return this.node.isAtom;
    }
  }
  function e0(e10, t10, n2, o2, i2) {
    e7(o2, t10, e10);
    let r2 = new eQ(void 0, e10, t10, n2, o2, o2, o2);
    return r2.contentDOM && r2.updateChildren(i2, 0), r2;
  }
  class e1 extends eQ {
    constructor(e10, t10, n2, o2, i2, r2) {
      super(e10, t10, n2, o2, i2, null, r2);
    }
    parseRule() {
      let e10 = this.nodeDOM.parentNode;
      for (; e10 && e10 != this.dom && !e10.pmIsDeco; ) e10 = e10.parentNode;
      return { skip: e10 || true };
    }
    update(e10, t10, n2, o2) {
      return 3 != this.dirty && (0 == this.dirty || !!this.inParent()) && !!e10.sameMarkup(this.node) && (this.updateOuterDeco(t10), (0 != this.dirty || e10.text != this.node.text) && e10.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e10.text, o2.trackWrites == this.nodeDOM && (o2.trackWrites = null)), this.node = e10, this.dirty = 0, true);
    }
    inParent() {
      let e10 = this.parent.contentDOM;
      for (let t10 = this.nodeDOM; t10; t10 = t10.parentNode) if (t10 == e10) return true;
      return false;
    }
    domFromPos(e10) {
      return { node: this.nodeDOM, offset: e10 };
    }
    localPosFromDOM(e10, t10, n2) {
      return e10 == this.nodeDOM ? this.posAtStart + Math.min(t10, this.node.text.length) : super.localPosFromDOM(e10, t10, n2);
    }
    ignoreMutation(e10) {
      return "characterData" != e10.type && "selection" != e10.type;
    }
    slice(e10, t10, n2) {
      let o2 = this.node.cut(e10, t10), i2 = document.createTextNode(o2.text);
      return new e1(this.parent, o2, this.outerDeco, this.innerDeco, i2, i2);
    }
    markDirty(e10, t10) {
      super.markDirty(e10, t10), this.dom != this.nodeDOM && (0 == e10 || t10 == this.nodeDOM.nodeValue.length) && (this.dirty = 3);
    }
    get domAtom() {
      return false;
    }
    isText(e10) {
      return this.node.text == e10;
    }
  }
  class e2 extends eG {
    parseRule() {
      return { ignore: true };
    }
    matchesHack(e10) {
      return 0 == this.dirty && this.dom.nodeName == e10;
    }
    get domAtom() {
      return true;
    }
    get ignoreForCoords() {
      return "IMG" == this.dom.nodeName;
    }
  }
  class e3 extends eQ {
    constructor(e10, t10, n2, o2, i2, r2, s2, l2) {
      super(e10, t10, n2, o2, i2, r2, s2), this.spec = l2;
    }
    update(e10, t10, n2, o2) {
      if (3 == this.dirty) return false;
      if (this.spec.update && (this.node.type == e10.type || this.spec.multiType)) {
        let i2 = this.spec.update(e10, t10, n2);
        return i2 && this.updateInner(e10, t10, n2, o2), i2;
      }
      return (!!this.contentDOM || !!e10.isLeaf) && super.update(e10, t10, n2, o2);
    }
    selectNode() {
      this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
    }
    deselectNode() {
      this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
    }
    setSelection(e10, t10, n2, o2) {
      this.spec.setSelection ? this.spec.setSelection(e10, t10, n2.root) : super.setSelection(e10, t10, n2, o2);
    }
    destroy() {
      this.spec.destroy && this.spec.destroy(), super.destroy();
    }
    stopEvent(e10) {
      return !!this.spec.stopEvent && this.spec.stopEvent(e10);
    }
    ignoreMutation(e10) {
      return this.spec.ignoreMutation ? this.spec.ignoreMutation(e10) : super.ignoreMutation(e10);
    }
  }
  let e5 = function(e10) {
    e10 && (this.nodeName = e10);
  };
  e5.prototype = /* @__PURE__ */ Object.create(null);
  let e6 = [new e5()];
  function e8(e10, t10, n2) {
    if (0 == e10.length) return e6;
    let o2 = n2 ? e6[0] : new e5(), i2 = [o2];
    for (let r2 = 0; r2 < e10.length; r2++) {
      let s2 = e10[r2].type.attrs;
      if (s2) for (let e11 in s2.nodeName && i2.push(o2 = new e5(s2.nodeName)), s2) {
        let r3 = s2[e11];
        null != r3 && (n2 && 1 == i2.length && i2.push(o2 = new e5(t10.isInline ? "span" : "div")), "class" == e11 ? o2.class = (o2.class ? o2.class + " " : "") + r3 : "style" == e11 ? o2.style = (o2.style ? o2.style + ";" : "") + r3 : "nodeName" != e11 && (o2[e11] = r3));
      }
    }
    return i2;
  }
  function e4(e10, t10, n2, o2) {
    if (n2 == e6 && o2 == e6) return t10;
    let i2 = t10;
    for (let t11 = 0; t11 < o2.length; t11++) {
      let r2 = o2[t11], s2 = n2[t11];
      if (t11) {
        let t12;
        s2 && s2.nodeName == r2.nodeName && i2 != e10 && (t12 = i2.parentNode) && t12.nodeName.toLowerCase() == r2.nodeName || ((t12 = document.createElement(r2.nodeName)).pmIsDeco = true, t12.appendChild(i2), s2 = e6[0]), i2 = t12;
      }
      !(function(e11, t12, n3) {
        for (let o3 in t12) "class" == o3 || "style" == o3 || "nodeName" == o3 || o3 in n3 || e11.removeAttribute(o3);
        for (let o3 in n3) "class" != o3 && "style" != o3 && "nodeName" != o3 && n3[o3] != t12[o3] && e11.setAttribute(o3, n3[o3]);
        if (t12.class != n3.class) {
          let o3 = t12.class ? t12.class.split(" ").filter(Boolean) : [], i3 = n3.class ? n3.class.split(" ").filter(Boolean) : [];
          for (let t13 = 0; t13 < o3.length; t13++) -1 == i3.indexOf(o3[t13]) && e11.classList.remove(o3[t13]);
          for (let t13 = 0; t13 < i3.length; t13++) -1 == o3.indexOf(i3[t13]) && e11.classList.add(i3[t13]);
          0 == e11.classList.length && e11.removeAttribute("class");
        }
        if (t12.style != n3.style) {
          if (t12.style) {
            let n4 = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g, o3;
            for (; o3 = n4.exec(t12.style); ) e11.style.removeProperty(o3[1]);
          }
          n3.style && (e11.style.cssText += n3.style);
        }
      })(i2, s2 || e6[0], r2);
    }
    return i2;
  }
  function e7(e10, t10, n2) {
    return e4(e10, e10, e6, e8(t10, n2, 1 != e10.nodeType));
  }
  function e9(e10, t10) {
    if (e10.length != t10.length) return false;
    for (let n2 = 0; n2 < e10.length; n2++) if (!e10[n2].type.eq(t10[n2].type)) return false;
    return true;
  }
  function te(e10) {
    let t10 = e10.nextSibling;
    return e10.parentNode.removeChild(e10), t10;
  }
  class tt {
    constructor(e10, t10, n2) {
      this.lock = t10, this.view = n2, this.index = 0, this.stack = [], this.changed = false, this.top = e10, this.preMatch = (function(e11, t11) {
        let n3 = t11, o2 = n3.children.length, i2 = e11.childCount, r2 = /* @__PURE__ */ new Map(), s2 = [];
        t: for (; i2 > 0; ) {
          let l2;
          for (; ; ) if (o2) {
            let e12 = n3.children[o2 - 1];
            if (e12 instanceof eZ) n3 = e12, o2 = e12.children.length;
            else {
              l2 = e12, o2--;
              break;
            }
          } else if (n3 == t11) break t;
          else o2 = n3.parent.children.indexOf(n3), n3 = n3.parent;
          let a2 = l2.node;
          if (a2) {
            if (a2 != e11.child(i2 - 1)) break;
            --i2, r2.set(l2, i2), s2.push(l2);
          }
        }
        return { index: i2, matched: r2, matches: s2.reverse() };
      })(e10.node.content, e10);
    }
    destroyBetween(e10, t10) {
      if (e10 != t10) {
        for (let n2 = e10; n2 < t10; n2++) this.top.children[n2].destroy();
        this.top.children.splice(e10, t10 - e10), this.changed = true;
      }
    }
    destroyRest() {
      this.destroyBetween(this.index, this.top.children.length);
    }
    syncToMarks(e10, t10, n2, o2) {
      let i2 = 0, r2 = this.stack.length >> 1, s2 = Math.min(r2, e10.length);
      for (; i2 < s2 && (i2 == r2 - 1 ? this.top : this.stack[i2 + 1 << 1]).matchesMark(e10[i2]) && false !== e10[i2].type.spec.spanning; ) i2++;
      for (; i2 < r2; ) this.destroyRest(), this.top.dirty = 0, this.index = this.stack.pop(), this.top = this.stack.pop(), r2--;
      for (; r2 < e10.length; ) {
        this.stack.push(this.top, this.index + 1);
        let i3 = -1, s3 = this.top.children.length;
        o2 < this.preMatch.index && (s3 = Math.min(this.index + 3, s3));
        for (let t11 = this.index; t11 < s3; t11++) {
          let n3 = this.top.children[t11];
          if (n3.matchesMark(e10[r2]) && !this.isLocked(n3.dom)) {
            i3 = t11;
            break;
          }
        }
        if (i3 < 0 && this.index < this.top.children.length) {
          let t11 = this.top.children[this.index];
          t11 instanceof eZ && 3 != t11.dirty && t11.mark.type == e10[r2].type && t11.spec.update && !this.isLocked(t11.dom) && t11.spec.update(e10[r2]) && (t11.mark = e10[r2], i3 = this.index, this.changed = true);
        }
        if (i3 > -1) i3 > this.index && (this.changed = true, this.destroyBetween(this.index, i3)), this.top = this.top.children[this.index];
        else {
          let o3 = eZ.create(this.top, e10[r2], t10, n2);
          this.top.children.splice(this.index, 0, o3), this.top = o3, this.changed = true;
        }
        this.index = 0, r2++;
      }
    }
    findNodeMatch(e10, t10, n2, o2) {
      let i2 = -1, r2;
      if (o2 >= this.preMatch.index && (r2 = this.preMatch.matches[o2 - this.preMatch.index]).parent == this.top && r2.matchesNode(e10, t10, n2)) i2 = this.top.children.indexOf(r2, this.index);
      else for (let o3 = this.index, r3 = Math.min(this.top.children.length, o3 + 5); o3 < r3; o3++) {
        let r4 = this.top.children[o3];
        if (r4.matchesNode(e10, t10, n2) && !this.preMatch.matched.has(r4)) {
          i2 = o3;
          break;
        }
      }
      return !(i2 < 0) && (this.destroyBetween(this.index, i2), this.index++, true);
    }
    updateNodeAt(e10, t10, n2, o2, i2) {
      let r2 = this.top.children[o2];
      return 3 == r2.dirty && r2.dom == r2.contentDOM && (r2.dirty = 2), !!r2.update(e10, t10, n2, i2) && (this.destroyBetween(this.index, o2), this.index++, true);
    }
    findIndexWithChild(e10) {
      for (; ; ) {
        let t10 = e10.parentNode;
        if (!t10) return -1;
        if (t10 == this.top.contentDOM) {
          let t11 = e10.pmViewDesc;
          if (t11) {
            for (let e11 = this.index; e11 < this.top.children.length; e11++) if (this.top.children[e11] == t11) return e11;
          }
          return -1;
        }
        e10 = t10;
      }
    }
    updateNextNode(e10, t10, n2, o2, i2, r2) {
      for (let s2 = this.index; s2 < this.top.children.length; s2++) {
        let l2 = this.top.children[s2];
        if (l2 instanceof eQ) {
          let a2 = this.preMatch.matched.get(l2);
          if (null != a2 && a2 != i2) return false;
          let h2 = l2.dom, d2, c2 = this.isLocked(h2) && !(e10.isText && l2.node && l2.node.isText && l2.nodeDOM.nodeValue == e10.text && 3 != l2.dirty && e9(t10, l2.outerDeco));
          if (!c2 && l2.update(e10, t10, n2, o2)) return this.destroyBetween(this.index, s2), l2.dom != h2 && (this.changed = true), this.index++, true;
          if (!c2 && (d2 = this.recreateWrapper(l2, e10, t10, n2, o2, r2))) return this.destroyBetween(this.index, s2), this.top.children[this.index] = d2, d2.contentDOM && (d2.dirty = 2, d2.updateChildren(o2, r2 + 1), d2.dirty = 0), this.changed = true, this.index++, true;
          break;
        }
      }
      return false;
    }
    recreateWrapper(e10, t10, n2, o2, i2, r2) {
      if (e10.dirty || t10.isAtom || !e10.children.length || !e10.node.content.eq(t10.content) || !e9(n2, e10.outerDeco) || !o2.eq(e10.innerDeco)) return null;
      let s2 = eQ.create(this.top, t10, n2, o2, i2, r2);
      if (s2.contentDOM) for (let t11 of (s2.children = e10.children, e10.children = [], s2.children)) t11.parent = s2;
      return e10.destroy(), s2;
    }
    addNode(e10, t10, n2, o2, i2) {
      let r2 = eQ.create(this.top, e10, t10, n2, o2, i2);
      r2.contentDOM && r2.updateChildren(o2, i2 + 1), this.top.children.splice(this.index++, 0, r2), this.changed = true;
    }
    placeWidget(e10, t10, n2) {
      let o2 = this.index < this.top.children.length ? this.top.children[this.index] : null;
      if (o2 && o2.matchesWidget(e10) && (e10 == o2.widget || !o2.widget.type.toDOM.parentNode)) this.index++;
      else {
        let o3 = new eY(this.top, e10, t10, n2);
        this.top.children.splice(this.index++, 0, o3), this.changed = true;
      }
    }
    addTextblockHacks() {
      let e10 = this.top.children[this.index - 1], t10 = this.top;
      for (; e10 instanceof eZ; ) e10 = (t10 = e10).children[t10.children.length - 1];
      (!e10 || !(e10 instanceof e1) || /\n$/.test(e10.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e10.node.text)) && ((eM || eN) && e10 && "false" == e10.dom.contentEditable && this.addHackNode("IMG", t10), this.addHackNode("BR", this.top));
    }
    addHackNode(e10, t10) {
      if (t10 == this.top && this.index < t10.children.length && t10.children[this.index].matchesHack(e10)) this.index++;
      else {
        let n2 = document.createElement(e10);
        "IMG" == e10 && (n2.className = "ProseMirror-separator", n2.alt = ""), "BR" == e10 && (n2.className = "ProseMirror-trailingBreak");
        let o2 = new e2(this.top, [], n2, null);
        t10 != this.top ? t10.children.push(o2) : t10.children.splice(this.index++, 0, o2), this.changed = true;
      }
    }
    isLocked(e10) {
      return this.lock && (e10 == this.lock || 1 == e10.nodeType && e10.contains(this.lock.parentNode));
    }
  }
  function tn(e10, t10) {
    return e10.type.side - t10.type.side;
  }
  function to(e10, t10, n2, o2, i2) {
    let r2 = [];
    for (let s2 = 0, l2 = 0; s2 < e10.length; s2++) {
      let a2 = e10[s2], h2 = l2, d2 = l2 += a2.size;
      h2 >= n2 || d2 <= t10 ? r2.push(a2) : (h2 < t10 && r2.push(a2.slice(0, t10 - h2, o2)), i2 && (r2.push(i2), i2 = void 0), d2 > n2 && r2.push(a2.slice(n2 - h2, a2.size, o2)));
    }
    return r2;
  }
  function ti(e10, t10 = null) {
    let n2 = e10.domSelectionRange(), o2 = e10.state.doc;
    if (!n2.focusNode) return null;
    let i2 = e10.docView.nearestDesc(n2.focusNode), r2 = i2 && 0 == i2.size, s2 = e10.docView.posFromDOM(n2.focusNode, n2.focusOffset, 1);
    if (s2 < 0) return null;
    let l2 = o2.resolve(s2), a2, h2;
    if (ec(n2)) {
      for (a2 = s2; i2 && !i2.node; ) i2 = i2.parent;
      let e11 = i2.node;
      if (i2 && e11.isAtom && q.isSelectable(e11) && i2.parent && !(e11.isInline && (function(e12, t11, n3) {
        for (let o3 = 0 == t11, i3 = t11 == eh(e12); o3 || i3; ) {
          if (e12 == n3) return true;
          let t12 = et(e12);
          if (!(e12 = e12.parentNode)) return false;
          o3 = o3 && 0 == t12, i3 = i3 && t12 == eh(e12);
        }
      })(n2.focusNode, n2.focusOffset, i2.dom))) {
        let e12 = i2.posBefore;
        h2 = new q(s2 == e12 ? l2 : o2.resolve(e12));
      }
    } else {
      if (n2 instanceof e10.dom.ownerDocument.defaultView.Selection && n2.rangeCount > 1) {
        let t11 = s2, i3 = s2;
        for (let o3 = 0; o3 < n2.rangeCount; o3++) {
          let r3 = n2.getRangeAt(o3);
          t11 = Math.min(t11, e10.docView.posFromDOM(r3.startContainer, r3.startOffset, 1)), i3 = Math.max(i3, e10.docView.posFromDOM(r3.endContainer, r3.endOffset, -1));
        }
        if (t11 < 0) return null;
        [a2, s2] = i3 == e10.state.selection.anchor ? [i3, t11] : [t11, i3], l2 = o2.resolve(s2);
      } else a2 = e10.docView.posFromDOM(n2.anchorNode, n2.anchorOffset, 1);
      if (a2 < 0) return null;
    }
    let d2 = o2.resolve(a2);
    if (!h2) {
      let n3 = "pointer" == t10 || e10.state.selection.head < l2.pos && !r2 ? 1 : -1;
      h2 = tf(e10, d2, l2, n3);
    }
    return h2;
  }
  function tr(e10) {
    return e10.editable ? e10.hasFocus() : tm(e10) && document.activeElement && document.activeElement.contains(e10.dom);
  }
  function ts(e10, t10 = false) {
    let n2 = e10.state.selection;
    if (tc(e10, n2), tr(e10)) {
      if (e10.domObserver.disconnectSelection(), e10.cursorWrapper) !(function(e11) {
        let t11 = e11.domSelection();
        if (!t11) return;
        let n3 = e11.cursorWrapper.dom, o3 = "IMG" == n3.nodeName;
        o3 ? t11.collapse(n3.parentNode, et(n3) + 1) : t11.collapse(n3, 0), !o3 && !e11.state.selection.visible && eb && ev <= 11 && (n3.disabled = true, n3.disabled = false);
      })(e10);
      else {
        var o2;
        let i2, r2, s2, l2, { anchor: a2, head: h2 } = n2, d2, c2;
        tl && !(n2 instanceof L) && (n2.$from.parent.inlineContent || (d2 = ta(e10, n2.from)), n2.empty || n2.$from.parent.inlineContent || (c2 = ta(e10, n2.to))), e10.docView.setSelection(a2, h2, e10, t10), tl && (d2 && td(d2), c2 && td(c2)), n2.visible ? e10.dom.classList.remove("ProseMirror-hideselection") : (e10.dom.classList.add("ProseMirror-hideselection"), "onselectionchange" in document && ((i2 = (o2 = e10).dom.ownerDocument).removeEventListener("selectionchange", o2.input.hideSelectionGuard), s2 = (r2 = o2.domSelectionRange()).anchorNode, l2 = r2.anchorOffset, i2.addEventListener("selectionchange", o2.input.hideSelectionGuard = () => {
          (r2.anchorNode != s2 || r2.anchorOffset != l2) && (i2.removeEventListener("selectionchange", o2.input.hideSelectionGuard), setTimeout(() => {
            (!tr(o2) || o2.state.selection.visible) && o2.dom.classList.remove("ProseMirror-hideselection");
          }, 20));
        })));
      }
      e10.domObserver.setCurSelection(), e10.domObserver.connectSelection();
    }
  }
  let tl = eM || eN && eC < 63;
  function ta(e10, t10) {
    let { node: n2, offset: o2 } = e10.docView.domFromPos(t10, 0), i2 = o2 < n2.childNodes.length ? n2.childNodes[o2] : null, r2 = o2 ? n2.childNodes[o2 - 1] : null;
    if (eM && i2 && "false" == i2.contentEditable) return th(i2);
    if ((!i2 || "false" == i2.contentEditable) && (!r2 || "false" == r2.contentEditable)) {
      if (i2) return th(i2);
      else if (r2) return th(r2);
    }
  }
  function th(e10) {
    return e10.contentEditable = "true", eM && e10.draggable && (e10.draggable = false, e10.wasDraggable = true), e10;
  }
  function td(e10) {
    e10.contentEditable = "false", e10.wasDraggable && (e10.draggable = true, e10.wasDraggable = null);
  }
  function tc(e10, t10) {
    if (t10 instanceof q) {
      let n2 = e10.docView.descAt(t10.from);
      n2 != e10.lastSelectedViewDesc && (tp(e10), n2 && n2.selectNode(), e10.lastSelectedViewDesc = n2);
    } else tp(e10);
  }
  function tp(e10) {
    e10.lastSelectedViewDesc && (e10.lastSelectedViewDesc.parent && e10.lastSelectedViewDesc.deselectNode(), e10.lastSelectedViewDesc = void 0);
  }
  function tf(e10, t10, n2, o2) {
    return e10.someProp("createSelectionBetween", (o3) => o3(e10, t10, n2)) || L.between(t10, n2, o2);
  }
  function tu(e10) {
    return (!e10.editable || !!e10.hasFocus()) && tm(e10);
  }
  function tm(e10) {
    let t10 = e10.domSelectionRange();
    if (!t10.anchorNode) return false;
    try {
      return e10.dom.contains(3 == t10.anchorNode.nodeType ? t10.anchorNode.parentNode : t10.anchorNode) && (e10.editable || e10.dom.contains(3 == t10.focusNode.nodeType ? t10.focusNode.parentNode : t10.focusNode));
    } catch (e11) {
      return false;
    }
  }
  function tg(e10, t10) {
    let { $anchor: n2, $head: o2 } = e10.selection, i2 = t10 > 0 ? n2.max(o2) : n2.min(o2), r2 = i2.parent.inlineContent ? i2.depth ? e10.doc.resolve(t10 > 0 ? i2.after() : i2.before()) : null : i2;
    return r2 && B.findFrom(r2, t10);
  }
  function ty(e10, t10) {
    return e10.dispatch(e10.state.tr.setSelection(t10).scrollIntoView()), true;
  }
  function tw(e10, t10, n2) {
    let o2 = e10.state.selection;
    if (o2 instanceof L) {
      if (n2.indexOf("s") > -1) {
        let { $head: n3 } = o2, i2 = n3.textOffset ? null : t10 < 0 ? n3.nodeBefore : n3.nodeAfter;
        if (!i2 || i2.isText || !i2.isLeaf) return false;
        let r2 = e10.state.doc.resolve(n3.pos + i2.nodeSize * (t10 < 0 ? -1 : 1));
        return ty(e10, new L(o2.$anchor, r2));
      } else if (!o2.empty) return false;
      else if (e10.endOfTextblock(t10 > 0 ? "forward" : "backward")) {
        let n3 = tg(e10.state, t10);
        return !!n3 && n3 instanceof q && ty(e10, n3);
      } else if (!(eO && n2.indexOf("m") > -1)) {
        let n3 = o2.$head, i2 = n3.textOffset ? null : t10 < 0 ? n3.nodeBefore : n3.nodeAfter, r2;
        if (!i2 || i2.isText) return false;
        let s2 = t10 < 0 ? n3.pos - i2.nodeSize : n3.pos;
        return !!(i2.isAtom || (r2 = e10.docView.descAt(s2)) && !r2.contentDOM) && (q.isSelectable(i2) ? ty(e10, new q(t10 < 0 ? e10.state.doc.resolve(n3.pos - i2.nodeSize) : n3)) : !!eA && ty(e10, new L(e10.state.doc.resolve(t10 < 0 ? s2 : s2 + i2.nodeSize))));
      }
    } else {
      if (o2 instanceof q && o2.node.isInline) return ty(e10, new L(t10 > 0 ? o2.$to : o2.$from));
      let n3 = tg(e10.state, t10);
      return !!n3 && ty(e10, n3);
    }
  }
  function tb(e10) {
    return 3 == e10.nodeType ? e10.nodeValue.length : e10.childNodes.length;
  }
  function tv(e10, t10) {
    let n2 = e10.pmViewDesc;
    return n2 && 0 == n2.size && (t10 < 0 || e10.nextSibling || "BR" != e10.nodeName);
  }
  function tk(e10, t10) {
    return t10 < 0 ? (function(e11) {
      let t11 = e11.domSelectionRange(), n2 = t11.focusNode, o2 = t11.focusOffset;
      if (!n2) return;
      let i2, r2, s2 = false;
      for (ek && 1 == n2.nodeType && o2 < tb(n2) && tv(n2.childNodes[o2], -1) && (s2 = true); ; ) if (o2 > 0) if (1 != n2.nodeType) break;
      else {
        let e12 = n2.childNodes[o2 - 1];
        if (tv(e12, -1)) i2 = n2, r2 = --o2;
        else if (3 == e12.nodeType) o2 = (n2 = e12).nodeValue.length;
        else break;
      }
      else if (tS(n2)) break;
      else {
        let t12 = n2.previousSibling;
        for (; t12 && tv(t12, -1); ) i2 = n2.parentNode, r2 = et(t12), t12 = t12.previousSibling;
        if (t12) o2 = tb(n2 = t12);
        else {
          if ((n2 = n2.parentNode) == e11.dom) break;
          o2 = 0;
        }
      }
      s2 ? tN(e11, n2, o2) : i2 && tN(e11, i2, r2);
    })(e10) : (function(e11) {
      let t11, n2, o2 = e11.domSelectionRange(), i2 = o2.focusNode, r2 = o2.focusOffset;
      if (!i2) return;
      let s2 = tb(i2);
      for (; ; ) if (r2 < s2) {
        if (1 != i2.nodeType) break;
        if (tv(i2.childNodes[r2], 1)) t11 = i2, n2 = ++r2;
        else break;
      } else if (tS(i2)) break;
      else {
        let o3 = i2.nextSibling;
        for (; o3 && tv(o3, 1); ) t11 = o3.parentNode, n2 = et(o3) + 1, o3 = o3.nextSibling;
        if (o3) r2 = 0, s2 = tb(i2 = o3);
        else {
          if ((i2 = i2.parentNode) == e11.dom) break;
          r2 = s2 = 0;
        }
      }
      t11 && tN(e11, t11, n2);
    })(e10);
  }
  function tS(e10) {
    let t10 = e10.pmViewDesc;
    return t10 && t10.node && t10.node.isBlock;
  }
  function tN(e10, t10, n2) {
    if (3 != t10.nodeType) {
      let e11, o3;
      (o3 = (function(e12, t11) {
        for (; e12 && t11 == e12.childNodes.length && !ed(e12); ) t11 = et(e12) + 1, e12 = e12.parentNode;
        for (; e12 && t11 < e12.childNodes.length; ) {
          let n3 = e12.childNodes[t11];
          if (3 == n3.nodeType) return n3;
          if (1 == n3.nodeType && "false" == n3.contentEditable) break;
          e12 = n3, t11 = 0;
        }
      })(t10, n2)) ? (t10 = o3, n2 = 0) : (e11 = (function(e12, t11) {
        for (; e12 && !t11 && !ed(e12); ) t11 = et(e12), e12 = e12.parentNode;
        for (; e12 && t11; ) {
          let n3 = e12.childNodes[t11 - 1];
          if (3 == n3.nodeType) return n3;
          if (1 == n3.nodeType && "false" == n3.contentEditable) break;
          t11 = (e12 = n3).childNodes.length;
        }
      })(t10, n2)) && (t10 = e11, n2 = e11.nodeValue.length);
    }
    let o2 = e10.domSelection();
    if (!o2) return;
    if (ec(o2)) {
      let e11 = document.createRange();
      e11.setEnd(t10, n2), e11.setStart(t10, n2), o2.removeAllRanges(), o2.addRange(e11);
    } else o2.extend && o2.extend(t10, n2);
    e10.domObserver.setCurSelection();
    let { state: i2 } = e10;
    setTimeout(() => {
      e10.state == i2 && ts(e10);
    }, 50);
  }
  function tC(e10, t10) {
    let n2 = e10.state.doc.resolve(t10);
    if (!(eN || ex) && n2.parent.inlineContent) {
      let o2 = e10.coordsAtPos(t10);
      if (t10 > n2.start()) {
        let n3 = e10.coordsAtPos(t10 - 1), i2 = (n3.top + n3.bottom) / 2;
        if (i2 > o2.top && i2 < o2.bottom && Math.abs(n3.left - o2.left) > 1) return n3.left < o2.left ? "ltr" : "rtl";
      }
      if (t10 < n2.end()) {
        let n3 = e10.coordsAtPos(t10 + 1), i2 = (n3.top + n3.bottom) / 2;
        if (i2 > o2.top && i2 < o2.bottom && Math.abs(n3.left - o2.left) > 1) return n3.left > o2.left ? "ltr" : "rtl";
      }
    }
    return "rtl" == getComputedStyle(e10.dom).direction ? "rtl" : "ltr";
  }
  function tM(e10, t10, n2) {
    let o2 = e10.state.selection;
    if (o2 instanceof L && !o2.empty || n2.indexOf("s") > -1 || eO && n2.indexOf("m") > -1) return false;
    let { $from: i2, $to: r2 } = o2;
    if (!i2.parent.inlineContent || e10.endOfTextblock(t10 < 0 ? "up" : "down")) {
      let n3 = tg(e10.state, t10);
      if (n3 && n3 instanceof q) return ty(e10, n3);
    }
    if (!i2.parent.inlineContent) {
      let n3 = t10 < 0 ? i2 : r2, s2 = o2 instanceof _ ? B.near(n3, t10) : B.findFrom(n3, t10);
      return !!s2 && ty(e10, s2);
    }
    return false;
  }
  function tD(e10, t10) {
    if (!(e10.state.selection instanceof L)) return true;
    let { $head: n2, $anchor: o2, empty: i2 } = e10.state.selection;
    if (!n2.sameParent(o2)) return true;
    if (!i2) return false;
    if (e10.endOfTextblock(t10 > 0 ? "forward" : "backward")) return true;
    let r2 = !n2.textOffset && (t10 < 0 ? n2.nodeBefore : n2.nodeAfter);
    if (r2 && !r2.isText) {
      let o3 = e10.state.tr;
      return t10 < 0 ? o3.delete(n2.pos - r2.nodeSize, n2.pos) : o3.delete(n2.pos, n2.pos + r2.nodeSize), e10.dispatch(o3), true;
    }
    return false;
  }
  function tO(e10, t10, n2) {
    e10.domObserver.stop(), t10.contentEditable = n2, e10.domObserver.start();
  }
  function tx(e10, n2) {
    e10.someProp("transformCopied", (t10) => {
      n2 = t10(n2, e10);
    });
    let o2 = [], { content: i2, openStart: r2, openEnd: s2 } = n2;
    for (; r2 > 1 && s2 > 1 && 1 == i2.childCount && 1 == i2.firstChild.childCount; ) {
      r2--, s2--;
      let e11 = i2.firstChild;
      o2.push(e11.type.name, e11.attrs != e11.type.defaultAttrs ? e11.attrs : null), i2 = e11.content;
    }
    let l2 = e10.someProp("clipboardSerializer") || t.h.fromSchema(e10.state.schema), a2 = tI(), h2 = a2.createElement("div");
    h2.appendChild(l2.serializeFragment(i2, { document: a2 }));
    let d2 = h2.firstChild, c2, p2 = 0;
    for (; d2 && 1 == d2.nodeType && (c2 = tV[d2.nodeName.toLowerCase()]); ) {
      for (let e11 = c2.length - 1; e11 >= 0; e11--) {
        let t10 = a2.createElement(c2[e11]);
        for (; h2.firstChild; ) t10.appendChild(h2.firstChild);
        h2.appendChild(t10), p2++;
      }
      d2 = h2.firstChild;
    }
    return d2 && 1 == d2.nodeType && d2.setAttribute("data-pm-slice", `${r2} ${s2}${p2 ? ` -${p2}` : ""} ${JSON.stringify(o2)}`), { dom: h2, text: e10.someProp("clipboardTextSerializer", (t10) => t10(n2, e10)) || n2.content.textBetween(0, n2.content.size, "\n\n"), slice: n2 };
  }
  function tT(e10, n2, o2, i2, r2) {
    let s2, l2, a2 = r2.parent.type.spec.code;
    if (!o2 && !n2) return null;
    let h2 = !!n2 && (i2 || a2 || !o2);
    if (h2) {
      if (e10.someProp("transformPastedText", (t10) => {
        n2 = t10(n2, a2 || i2, e10);
      }), a2) return l2 = new t.k(t.y.from(e10.state.schema.text(n2.replace(/\r\n?/g, "\n"))), 0, 0), e10.someProp("transformPasted", (t10) => {
        l2 = t10(l2, e10, true);
      }), l2;
      let o3 = e10.someProp("clipboardTextParser", (t10) => t10(n2, r2, i2, e10));
      if (o3) l2 = o3;
      else {
        let o4 = r2.marks(), { schema: i3 } = e10.state, l3 = t.h.fromSchema(i3);
        s2 = document.createElement("div"), n2.split(/(?:\r\n?|\n)+/).forEach((e11) => {
          let t10 = s2.appendChild(document.createElement("p"));
          e11 && t10.appendChild(l3.serializeNode(i3.text(e11, o4)));
        });
      }
    } else e10.someProp("transformPastedHTML", (t10) => {
      o2 = t10(o2, e10);
    }), s2 = (function(e11) {
      let t10 = /^(\s*<meta [^>]*>)*/.exec(e11);
      t10 && (e11 = e11.slice(t10[0].length));
      let n3 = tI(), o3 = n3.body, i3 = /<([a-z][^>\s]+)/i.exec(e11), r3;
      if ((r3 = i3 && tV[i3[1].toLowerCase()]) && (e11 = r3.map((e12) => "<" + e12 + ">").join("") + e11 + r3.map((e12) => "</" + e12 + ">").reverse().join("")), o3.innerHTML = (function(e12) {
        let t11 = window.trustedTypes;
        if (!t11) return e12;
        if (!tB) {
          if (tB = t11.defaultPolicy) try {
            return tB.createHTML(e12);
          } catch (e13) {
          }
          tB = t11.createPolicy("ProseMirrorClipboard", { createHTML: (e13) => e13 });
        }
        return tB.createHTML(e12);
      })(e11), r3) for (let e12 = 0; e12 < r3.length; e12++) o3 = o3.querySelector(r3[e12]) || o3;
      for (let e12 = 0; e12 < n3.styleSheets.length; e12++) {
        let t11 = n3.styleSheets[e12];
        for (let e13 = 0; e13 < t11.rules.length; e13++) {
          let n4 = t11.rules[e13];
          if (n4 instanceof CSSStyleRule) {
            let e14 = o3.querySelectorAll(n4.selectorText);
            for (let t12 = 0; t12 < e14.length; t12++) e14[t12].style.cssText += n4.style.cssText;
          }
        }
      }
      return o3;
    })(o2), eA && (function(e11) {
      let t10 = e11.querySelectorAll(eN ? "span:not([class]):not([style])" : "span.Apple-converted-space");
      for (let n3 = 0; n3 < t10.length; n3++) {
        let o3 = t10[n3];
        1 == o3.childNodes.length && "\xA0" == o3.textContent && o3.parentNode && o3.parentNode.replaceChild(e11.ownerDocument.createTextNode(" "), o3);
      }
    })(s2);
    let d2 = s2 && s2.querySelector("[data-pm-slice]"), c2 = d2 && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(d2.getAttribute("data-pm-slice") || "");
    if (c2 && c2[3]) for (let e11 = +c2[3]; e11 > 0; e11--) {
      let e12 = s2.firstChild;
      for (; e12 && 1 != e12.nodeType; ) e12 = e12.nextSibling;
      if (!e12) break;
      s2 = e12;
    }
    if (l2 || (l2 = (e10.someProp("clipboardParser") || e10.someProp("domParser") || t.p.fromSchema(e10.state.schema)).parseSlice(s2, { preserveWhitespace: !!(h2 || c2), context: r2, ruleFromNode: (e11) => "BR" != e11.nodeName || e11.nextSibling || !e11.parentNode || tA.test(e11.parentNode.nodeName) ? null : { ignore: true } })), c2) l2 = (function(e11, n3) {
      if (!e11.size) return e11;
      let o3 = e11.content.firstChild.type.schema, i3;
      try {
        i3 = JSON.parse(n3);
      } catch (t10) {
        return e11;
      }
      let { content: r3, openStart: s3, openEnd: l3 } = e11;
      for (let e12 = i3.length - 2; e12 >= 0; e12 -= 2) {
        let n4 = o3.nodes[i3[e12]];
        if (!n4 || n4.hasRequiredAttrs()) break;
        try {
          n4.checkAttrs(i3[e12 + 1]);
        } catch (e13) {
          break;
        }
        r3 = t.y.from(n4.create(i3[e12 + 1], r3)), s3++, l3++;
      }
      return new t.k(r3, s3, l3);
    })(tP(l2, +c2[1], +c2[2]), c2[4]);
    else if ((l2 = t.k.maxOpen((function(e11, n3) {
      if (e11.childCount < 2) return e11;
      for (let o3 = n3.depth; o3 >= 0; o3--) {
        let i3 = n3.node(o3).contentMatchAt(n3.index(o3)), r3, s3 = [];
        if (e11.forEach((e12) => {
          if (!s3) return;
          let n4 = i3.findWrapping(e12.type), o4;
          if (!n4) return s3 = null;
          if (o4 = s3.length && r3.length && (function e13(n5, o5, i4, r4, s4) {
            if (s4 < n5.length && s4 < o5.length && n5[s4] == o5[s4]) {
              let l3 = e13(n5, o5, i4, r4.lastChild, s4 + 1);
              if (l3) return r4.copy(r4.content.replaceChild(r4.childCount - 1, l3));
              if (r4.contentMatchAt(r4.childCount).matchType(s4 == n5.length - 1 ? i4.type : n5[s4 + 1])) return r4.copy(r4.content.append(t.y.from(tE(i4, n5, s4 + 1))));
            }
          })(n4, r3, e12, s3[s3.length - 1], 0)) s3[s3.length - 1] = o4;
          else {
            s3.length && (s3[s3.length - 1] = (function e13(n5, o6) {
              if (0 == o6) return n5;
              let i4 = n5.content.replaceChild(n5.childCount - 1, e13(n5.lastChild, o6 - 1)), r4 = n5.contentMatchAt(n5.childCount).fillBefore(t.y.empty, true);
              return n5.copy(i4.append(r4));
            })(s3[s3.length - 1], r3.length));
            let o5 = tE(e12, n4);
            s3.push(o5), i3 = i3.matchType(o5.type), r3 = n4;
          }
        }), s3) return t.y.from(s3);
      }
      return e11;
    })(l2.content, r2), true)).openStart || l2.openEnd) {
      let e11 = 0, t10 = 0;
      for (let t11 = l2.content.firstChild; e11 < l2.openStart && !t11.type.spec.isolating; e11++, t11 = t11.firstChild) ;
      for (let e12 = l2.content.lastChild; t10 < l2.openEnd && !e12.type.spec.isolating; t10++, e12 = e12.lastChild) ;
      l2 = tP(l2, e11, t10);
    }
    return e10.someProp("transformPasted", (t10) => {
      l2 = t10(l2, e10, h2);
    }), l2;
  }
  let tA = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
  function tE(e10, n2, o2 = 0) {
    for (let i2 = n2.length - 1; i2 >= o2; i2--) e10 = n2[i2].create(null, t.y.from(e10));
    return e10;
  }
  function tR(e10, n2, o2, i2, r2, s2) {
    let l2 = n2 < 0 ? e10.firstChild : e10.lastChild, a2 = l2.content;
    return e10.childCount > 1 && (s2 = 0), r2 < i2 - 1 && (a2 = tR(a2, n2, o2, i2, r2 + 1, s2)), r2 >= o2 && (a2 = n2 < 0 ? l2.contentMatchAt(0).fillBefore(a2, s2 <= r2).append(a2) : a2.append(l2.contentMatchAt(l2.childCount).fillBefore(t.y.empty, true))), e10.replaceChild(n2 < 0 ? 0 : e10.childCount - 1, l2.copy(a2));
  }
  function tP(e10, n2, o2) {
    return n2 < e10.openStart && (e10 = new t.k(tR(e10.content, -1, n2, e10.openStart, 0, e10.openEnd), n2, e10.openEnd)), o2 < e10.openEnd && (e10 = new t.k(tR(e10.content, 1, o2, e10.openEnd, 0, 0), e10.openStart, o2)), e10;
  }
  let tV = { thead: ["table"], tbody: ["table"], tfoot: ["table"], caption: ["table"], colgroup: ["table"], col: ["table", "colgroup"], tr: ["table", "tbody"], td: ["table", "tbody", "tr"], th: ["table", "tbody", "tr"] };
  function tI() {
    return document.implementation.createHTMLDocument("title");
  }
  let tB = null, tF = {}, tz = {}, t$ = { touchstart: true, touchmove: true };
  class tL {
    constructor() {
      this.shiftKey = false, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastClick = { time: 0, x: 0, y: 0, type: "", button: 0 }, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = false, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.badSafariComposition = false, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = /* @__PURE__ */ Object.create(null), this.hideSelectionGuard = null;
    }
  }
  function tJ(e10, t10) {
    e10.input.lastSelectionOrigin = t10, e10.input.lastSelectionTime = Date.now();
  }
  function tq(e10) {
    e10.someProp("handleDOMEvents", (t10) => {
      for (let n2 in t10) e10.input.eventHandlers[n2] || e10.dom.addEventListener(n2, e10.input.eventHandlers[n2] = (t11) => tW(e10, t11));
    });
  }
  function tW(e10, t10) {
    return e10.someProp("handleDOMEvents", (n2) => {
      let o2 = n2[t10.type];
      return !!o2 && (o2(e10, t10) || t10.defaultPrevented);
    });
  }
  function t_(e10) {
    return { left: e10.clientX, top: e10.clientY };
  }
  function tK(e10, t10, n2, o2, i2) {
    if (-1 == o2) return false;
    let r2 = e10.state.doc.resolve(o2);
    for (let o3 = r2.depth + 1; o3 > 0; o3--) if (e10.someProp(t10, (t11) => o3 > r2.depth ? t11(e10, n2, r2.nodeAfter, r2.before(o3), i2, true) : t11(e10, n2, r2.node(o3), r2.before(o3), i2, false))) return true;
    return false;
  }
  function tj(e10, t10, n2) {
    if (e10.focused || e10.focus(), e10.state.selection.eq(t10)) return;
    let o2 = e10.state.tr.setSelection(t10);
    "pointer" == n2 && o2.setMeta("pointer", true), e10.dispatch(o2);
  }
  function tH(e10, t10, n2) {
    let o2 = e10.state.doc;
    if (-1 == t10) return o2.inlineContent ? L.create(o2, 0, o2.content.size) : null;
    let i2 = o2.resolve(t10);
    for (let e11 = i2.depth + 1; e11 > 0; e11--) {
      let t11 = e11 > i2.depth ? i2.nodeAfter : i2.node(e11), r2 = i2.before(e11);
      if (t11.inlineContent) return L.create(o2, r2 + 1, r2 + 1 + t11.content.size);
      if (n2 && q.isSelectable(t11)) return q.create(o2, r2);
    }
    return null;
  }
  tz.keydown = (e10, t10) => {
    if ((e10.input.shiftKey = 16 == t10.keyCode || t10.shiftKey, !tZ(e10)) && (e10.input.lastKeyCode = t10.keyCode, e10.input.lastKeyCodeTime = Date.now(), !eT || !eN || 13 != t10.keyCode)) if (229 != t10.keyCode && e10.domObserver.forceFlush(), !eD || 13 != t10.keyCode || t10.ctrlKey || t10.altKey || t10.metaKey) e10.someProp("handleKeyDown", (n2) => n2(e10, t10)) || (function(e11, t11) {
      let n2, o2 = t11.keyCode, i2 = (n2 = "", t11.ctrlKey && (n2 += "c"), t11.metaKey && (n2 += "m"), t11.altKey && (n2 += "a"), t11.shiftKey && (n2 += "s"), n2);
      if (8 == o2 || eO && 72 == o2 && "c" == i2) return tD(e11, -1) || tk(e11, -1);
      if (46 == o2 && !t11.shiftKey || eO && 68 == o2 && "c" == i2) return tD(e11, 1) || tk(e11, 1);
      if (13 == o2 || 27 == o2) return true;
      if (37 == o2 || eO && 66 == o2 && "c" == i2) {
        let t12 = 37 == o2 ? "ltr" == tC(e11, e11.state.selection.from) ? -1 : 1 : -1;
        return tw(e11, t12, i2) || tk(e11, t12);
      }
      if (39 == o2 || eO && 70 == o2 && "c" == i2) {
        let t12 = 39 == o2 ? "ltr" == tC(e11, e11.state.selection.from) ? 1 : -1 : 1;
        return tw(e11, t12, i2) || tk(e11, t12);
      } else if (38 == o2 || eO && 80 == o2 && "c" == i2) return tM(e11, -1, i2) || tk(e11, -1);
      else if (40 == o2 || eO && 78 == o2 && "c" == i2) return (function(e12) {
        if (!eM || e12.state.selection.$head.parentOffset > 0) return false;
        let { focusNode: t12, focusOffset: n3 } = e12.domSelectionRange();
        if (t12 && 1 == t12.nodeType && 0 == n3 && t12.firstChild && "false" == t12.firstChild.contentEditable) {
          let n4 = t12.firstChild;
          tO(e12, n4, "true"), setTimeout(() => tO(e12, n4, "false"), 20);
        }
        return false;
      })(e11) || tM(e11, 1, i2) || tk(e11, 1);
      else if (i2 == (eO ? "m" : "c") && (66 == o2 || 73 == o2 || 89 == o2 || 90 == o2)) return true;
      return false;
    })(e10, t10) ? t10.preventDefault() : tJ(e10, "key");
    else {
      let t11 = Date.now();
      e10.input.lastIOSEnter = t11, e10.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
        e10.input.lastIOSEnter == t11 && (e10.someProp("handleKeyDown", (t12) => t12(e10, ep(13, "Enter"))), e10.input.lastIOSEnter = 0);
      }, 200);
    }
  }, tz.keyup = (e10, t10) => {
    16 == t10.keyCode && (e10.input.shiftKey = false);
  }, tz.keypress = (e10, t10) => {
    if (tZ(e10) || !t10.charCode || t10.ctrlKey && !t10.altKey || eO && t10.metaKey) return;
    if (e10.someProp("handleKeyPress", (n3) => n3(e10, t10))) return void t10.preventDefault();
    let n2 = e10.state.selection;
    if (!(n2 instanceof L) || !n2.$from.sameParent(n2.$to)) {
      let o2 = String.fromCharCode(t10.charCode), i2 = () => e10.state.tr.insertText(o2).scrollIntoView();
      /[\r\n]/.test(o2) || e10.someProp("handleTextInput", (t11) => t11(e10, n2.$from.pos, n2.$to.pos, o2, i2)) || e10.dispatch(i2()), t10.preventDefault();
    }
  };
  let tU = eO ? "metaKey" : "ctrlKey";
  tF.mousedown = (e10, t10) => {
    var n2;
    let o2, i2;
    e10.input.shiftKey = t10.shiftKey;
    let r2 = t2(e10), s2 = Date.now(), l2 = "singleClick";
    s2 - e10.input.lastClick.time < 500 && (o2 = (n2 = e10.input.lastClick).x - t10.clientX) * o2 + (i2 = n2.y - t10.clientY) * i2 < 100 && !t10[tU] && e10.input.lastClick.button == t10.button && ("singleClick" == e10.input.lastClick.type ? l2 = "doubleClick" : "doubleClick" == e10.input.lastClick.type && (l2 = "tripleClick")), e10.input.lastClick = { time: s2, x: t10.clientX, y: t10.clientY, type: l2, button: t10.button }, e10.input.mouseDown && e10.input.mouseDown.done();
    let a2 = e10.posAtCoords(t_(t10));
    a2 && ("singleClick" == l2 ? e10.input.mouseDown = new tY(e10, a2, t10, !!r2) : ("doubleClick" == l2 ? function(e11, t11, n3, o3) {
      return tK(e11, "handleDoubleClickOn", t11, n3, o3) || e11.someProp("handleDoubleClick", (n4) => n4(e11, t11, o3));
    } : function(e11, t11, n3, o3) {
      return tK(e11, "handleTripleClickOn", t11, n3, o3) || e11.someProp("handleTripleClick", (n4) => n4(e11, t11, o3)) || (function(e12, t12, n4) {
        if (0 != n4.button) return false;
        let o4 = tH(e12, t12, true), i3 = e12.state.doc;
        return !!o4 && (tj(e12, o4, "pointer"), o4 instanceof L && i3.eq(e12.state.doc) && (e12.input.mouseDown = new tX(e12, o4)), true);
      })(e11, n3, o3);
    })(e10, a2.pos, a2.inside, t10) ? t10.preventDefault() : tJ(e10, "pointer"));
  };
  class tG {
    constructor(e10) {
      this.view = e10, this.mightDrag = null, e10.root.addEventListener("mouseup", this.up = this.up.bind(this)), e10.root.addEventListener("mousemove", this.move = this.move.bind(this));
    }
    up(e10) {
      this.done();
    }
    move(e10) {
      0 == e10.buttons && this.done();
    }
    done() {
      this.view.root.removeEventListener("mouseup", this.up), this.view.root.removeEventListener("mousemove", this.move), this.view.input.mouseDown == this && (this.view.input.mouseDown = null);
    }
    delaySelUpdate() {
      return false;
    }
  }
  class tY extends tG {
    constructor(e10, t10, n2, o2) {
      let i2, r2;
      if (super(e10), this.pos = t10, this.event = n2, this.flushed = o2, this.delayedSelectionSync = false, this.startDoc = e10.state.doc, this.selectNode = !!n2[tU], this.allowDefault = n2.shiftKey, t10.inside > -1) i2 = e10.state.doc.nodeAt(t10.inside), r2 = t10.inside;
      else {
        let n3 = e10.state.doc.resolve(t10.pos);
        i2 = n3.parent, r2 = n3.depth ? n3.before() : 0;
      }
      let s2 = o2 ? null : n2.target, l2 = s2 ? e10.docView.nearestDesc(s2, true) : null;
      this.target = l2 && 1 == l2.nodeDOM.nodeType ? l2.nodeDOM : null;
      let { selection: a2 } = e10.state;
      0 == n2.button && (i2.type.spec.draggable && false !== i2.type.spec.selectable || a2 instanceof q && a2.from <= r2 && a2.to > r2) && (this.mightDrag = { node: i2, pos: r2, addAttr: !!(this.target && !this.target.draggable), setUneditable: !!(this.target && ek && !this.target.hasAttribute("contentEditable")) }), this.target && this.mightDrag && (this.mightDrag.addAttr || this.mightDrag.setUneditable) && (this.view.domObserver.stop(), this.mightDrag.addAttr && (this.target.draggable = true), this.mightDrag.setUneditable && setTimeout(() => {
        this.view.input.mouseDown == this && this.target.setAttribute("contentEditable", "false");
      }, 20), this.view.domObserver.start()), tJ(e10, "pointer");
    }
    done() {
      super.done(), this.mightDrag && this.target && (this.view.domObserver.stop(), this.mightDrag.addAttr && this.target.removeAttribute("draggable"), this.mightDrag.setUneditable && this.target.removeAttribute("contentEditable"), this.view.domObserver.start()), this.delayedSelectionSync && setTimeout(() => {
        this.view.isDestroyed || ts(this.view);
      });
    }
    up(e10) {
      if (this.done(), !this.view.dom.contains(e10.target)) return;
      let t10 = this.pos;
      if (this.view.state.doc != this.startDoc && (t10 = this.view.posAtCoords(t_(e10))), this.updateAllowDefault(e10), this.allowDefault || !t10) tJ(this.view, "pointer");
      else {
        var n2, o2, i2, r2;
        (n2 = this.view, o2 = t10.pos, i2 = t10.inside, r2 = this.selectNode, tK(n2, "handleClickOn", o2, i2, e10) || n2.someProp("handleClick", (t11) => t11(n2, o2, e10)) || (r2 ? (function(e11, t11) {
          if (-1 == t11) return false;
          let n3 = e11.state.selection, o3, i3;
          n3 instanceof q && (o3 = n3.node);
          let r3 = e11.state.doc.resolve(t11);
          for (let e12 = r3.depth + 1; e12 > 0; e12--) {
            let t12 = e12 > r3.depth ? r3.nodeAfter : r3.node(e12);
            if (q.isSelectable(t12)) {
              i3 = o3 && n3.$from.depth > 0 && e12 >= n3.$from.depth && r3.before(n3.$from.depth + 1) == n3.$from.pos ? r3.before(n3.$from.depth) : r3.before(e12);
              break;
            }
          }
          return null != i3 && (tj(e11, q.create(e11.state.doc, i3), "pointer"), true);
        })(n2, i2) : (function(e11, t11) {
          if (-1 == t11) return false;
          let n3 = e11.state.doc.resolve(t11), o3 = n3.nodeAfter;
          return !!(o3 && o3.isAtom && q.isSelectable(o3)) && (tj(e11, new q(n3), "pointer"), true);
        })(n2, i2))) ? e10.preventDefault() : 0 == e10.button && (this.flushed || eM && this.mightDrag && !this.mightDrag.node.isAtom || eN && !this.view.state.selection.visible && 2 >= Math.min(Math.abs(t10.pos - this.view.state.selection.from), Math.abs(t10.pos - this.view.state.selection.to))) ? (tj(this.view, B.near(this.view.state.doc.resolve(t10.pos)), "pointer"), e10.preventDefault()) : tJ(this.view, "pointer");
      }
    }
    move(e10) {
      this.updateAllowDefault(e10), tJ(this.view, "pointer"), super.move(e10);
    }
    updateAllowDefault(e10) {
      !this.allowDefault && (Math.abs(this.event.x - e10.clientX) > 4 || Math.abs(this.event.y - e10.clientY) > 4) && (this.allowDefault = true);
    }
    delaySelUpdate() {
      return !!this.allowDefault && (this.delayedSelectionSync = true, true);
    }
  }
  class tX extends tG {
    constructor(e10, t10) {
      super(e10), this.startSelection = t10, this.startDoc = e10.state.doc;
    }
    move(e10) {
      if (0 == e10.buttons || this.view.isDestroyed || !this.view.state.doc.eq(this.startDoc)) return void this.done();
      e10.preventDefault(), tJ(this.view, "pointer");
      let t10 = this.view.posAtCoords(t_(e10)), n2 = t10 && tH(this.view, t10.inside, false);
      if (!n2) return;
      let { doc: o2 } = this.view.state, i2 = this.startSelection, [r2, s2] = n2.from < i2.from ? [i2.to, n2.from] : [i2.from, n2.to];
      tj(this.view, L.create(o2, r2, s2), "pointer");
    }
  }
  function tZ(e10, t10) {
    return !!e10.composing || !!(eM && 500 > Math.abs(Date.now() - e10.input.compositionEndedAt)) && (e10.input.compositionEndedAt = -2e8, true);
  }
  tF.touchstart = (e10) => {
    e10.input.lastTouch = Date.now(), t2(e10), tJ(e10, "pointer");
  }, tF.touchmove = (e10) => {
    e10.input.lastTouch = Date.now(), tJ(e10, "pointer");
  }, tF.contextmenu = (e10) => t2(e10);
  let tQ = eT ? 5e3 : -1;
  function t0(e10, t10) {
    clearTimeout(e10.input.composingTimeout), t10 > -1 && (e10.input.composingTimeout = setTimeout(() => t2(e10), t10));
  }
  function t1(e10) {
    for (e10.composing && (e10.input.composing = false, e10.input.compositionEndedAt = Date.now()); e10.input.compositionNodes.length > 0; ) e10.input.compositionNodes.pop().markParentsDirty();
  }
  function t2(e10, t10 = false) {
    if (!eT || !(e10.domObserver.flushingSoon >= 0)) {
      if (e10.domObserver.forceFlush(), t1(e10), t10 || e10.docView && e10.docView.dirty) {
        let n2 = ti(e10), o2 = e10.state.selection;
        return n2 && !n2.eq(o2) ? e10.dispatch(e10.state.tr.setSelection(n2)) : (e10.markCursor || t10) && !o2.$from.node(o2.$from.sharedDepth(o2.to)).inlineContent ? e10.dispatch(e10.state.tr.deleteSelection()) : e10.updateState(e10.state), true;
      }
      return false;
    }
  }
  tz.compositionstart = tz.compositionupdate = (e10) => {
    if (!e10.composing) {
      e10.domObserver.flush();
      let { state: t10 } = e10, n2 = t10.selection.$to;
      if (t10.selection instanceof L && (t10.storedMarks || !n2.textOffset && n2.parentOffset && n2.nodeBefore.marks.some((e11) => false === e11.type.spec.inclusive) || eN && ex && (function(e11) {
        let { focusNode: t11, focusOffset: n3 } = e11.domSelectionRange();
        if (!t11 || 1 != t11.nodeType || n3 >= t11.childNodes.length) return false;
        let o2 = t11.childNodes[n3];
        return 1 == o2.nodeType && "false" == o2.contentEditable;
      })(e10))) e10.markCursor = e10.state.storedMarks || n2.marks(), t2(e10, true), e10.markCursor = null;
      else if (t2(e10, !t10.selection.empty), ek && t10.selection.empty && n2.parentOffset && !n2.textOffset && n2.nodeBefore.marks.length) {
        let t11 = e10.domSelectionRange();
        for (let n3 = t11.focusNode, o2 = t11.focusOffset; n3 && 1 == n3.nodeType && 0 != o2; ) {
          let t12 = o2 < 0 ? n3.lastChild : n3.childNodes[o2 - 1];
          if (!t12) break;
          if (3 == t12.nodeType) {
            let n4 = e10.domSelection();
            n4 && n4.collapse(t12, t12.nodeValue.length);
            break;
          }
          n3 = t12, o2 = -1;
        }
      }
      e10.input.composing = true;
    }
    t0(e10, tQ);
  }, tz.compositionend = (e10, t10) => {
    e10.composing && (e10.input.composing = false, e10.input.compositionEndedAt = Date.now(), e10.input.compositionPendingChanges = e10.domObserver.pendingRecords().length ? e10.input.compositionID : 0, e10.input.compositionNode = null, e10.input.badSafariComposition ? e10.domObserver.forceFlush() : e10.input.compositionPendingChanges && Promise.resolve().then(() => e10.domObserver.flush()), e10.input.compositionID++, t0(e10, 20));
  };
  let t3 = eb && ev < 15 || eD && eE < 604;
  function t5(e10, n2, o2, i2, r2) {
    let s2 = tT(e10, n2, o2, i2, e10.state.selection.$from);
    if (e10.someProp("handlePaste", (n3) => n3(e10, r2, s2 || t.k.empty))) return true;
    if (!s2) return false;
    let l2 = 0 == s2.openStart && 0 == s2.openEnd && 1 == s2.content.childCount ? s2.content.firstChild : null, a2 = l2 ? e10.state.tr.replaceSelectionWith(l2, i2) : e10.state.tr.replaceSelection(s2);
    return e10.dispatch(a2.scrollIntoView().setMeta("paste", true).setMeta("uiEvent", "paste")), true;
  }
  function t6(e10) {
    let t10 = e10.getData("text/plain") || e10.getData("Text");
    if (t10) return t10;
    let n2 = e10.getData("text/uri-list");
    return n2 ? n2.replace(/\r?\n/g, " ") : "";
  }
  tF.copy = tz.cut = (e10, t10) => {
    let n2 = e10.state.selection, o2 = "cut" == t10.type;
    if (n2.empty) return;
    let i2 = t3 ? null : t10.clipboardData, { dom: r2, text: s2 } = tx(e10, n2.content());
    i2 ? (t10.preventDefault(), i2.clearData(), i2.setData("text/html", r2.innerHTML), i2.setData("text/plain", s2)) : (function(e11, t11) {
      if (!e11.dom.parentNode) return;
      let n3 = e11.dom.parentNode.appendChild(document.createElement("div"));
      n3.appendChild(t11), n3.style.cssText = "position: fixed; left: -10000px; top: 10px";
      let o3 = getSelection(), i3 = document.createRange();
      i3.selectNodeContents(t11), e11.dom.blur(), o3.removeAllRanges(), o3.addRange(i3), setTimeout(() => {
        n3.parentNode && n3.parentNode.removeChild(n3), e11.focus();
      }, 50);
    })(e10, r2), o2 && e10.dispatch(e10.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
  }, tz.paste = (e10, t10) => {
    if (e10.composing && !eT) return;
    let n2 = t3 ? null : t10.clipboardData, o2 = e10.input.shiftKey && 45 != e10.input.lastKeyCode;
    n2 && t5(e10, t6(n2), n2.getData("text/html"), o2, t10) ? t10.preventDefault() : (function(e11, t11) {
      if (!e11.dom.parentNode) return;
      let n3 = e11.input.shiftKey || e11.state.selection.$from.parent.type.spec.code, o3 = e11.dom.parentNode.appendChild(document.createElement(n3 ? "textarea" : "div"));
      n3 || (o3.contentEditable = "true"), o3.style.cssText = "position: fixed; left: -10000px; top: 10px", o3.focus();
      let i2 = e11.input.shiftKey && 45 != e11.input.lastKeyCode;
      setTimeout(() => {
        e11.focus(), o3.parentNode && o3.parentNode.removeChild(o3), n3 ? t5(e11, o3.value, null, i2, t11) : t5(e11, o3.textContent, o3.innerHTML, i2, t11);
      }, 50);
    })(e10, t10);
  };
  class t8 {
    constructor(e10, t10, n2) {
      this.slice = e10, this.move = t10, this.node = n2;
    }
  }
  let t4 = eO ? "altKey" : "ctrlKey";
  function t7(e10, t10) {
    let n2;
    return e10.someProp("dragCopies", (e11) => {
      n2 = n2 || e11(t10);
    }), null != n2 ? !n2 : !t10[t4];
  }
  for (let e10 in tF.dragstart = (e11, t10) => {
    let n2, o2 = e11.input.mouseDown;
    if (o2 && o2.done(), !t10.dataTransfer) return;
    let i2 = e11.state.selection, r2 = i2.empty ? null : e11.posAtCoords(t_(t10));
    if (r2 && r2.pos >= i2.from && r2.pos <= (i2 instanceof q ? i2.to - 1 : i2.to)) ;
    else if (o2 && o2.mightDrag) n2 = q.create(e11.state.doc, o2.mightDrag.pos);
    else if (t10.target && 1 == t10.target.nodeType) {
      let o3 = e11.docView.nearestDesc(t10.target, true);
      o3 && o3.node.type.spec.draggable && o3 != e11.docView && (n2 = q.create(e11.state.doc, o3.posBefore));
    }
    let s2 = (n2 || e11.state.selection).content(), { dom: l2, text: a2, slice: h2 } = tx(e11, s2);
    t10.dataTransfer.files.length && eN && !(eC > 120) || t10.dataTransfer.clearData(), t10.dataTransfer.setData(t3 ? "Text" : "text/html", l2.innerHTML), t10.dataTransfer.effectAllowed = "copyMove", t3 || t10.dataTransfer.setData("text/plain", a2), e11.dragging = new t8(h2, t7(e11, t10), n2);
  }, tF.dragend = (e11) => {
    let t10 = e11.dragging;
    window.setTimeout(() => {
      e11.dragging == t10 && (e11.dragging = null);
    }, 50);
  }, tz.dragover = tz.dragenter = (e11, t10) => t10.preventDefault(), tz.drop = (e11, n2) => {
    try {
      !(function(e12, n3, o2) {
        if (!n3.dataTransfer) return;
        let i2 = e12.posAtCoords(t_(n3));
        if (!i2) return;
        let r2 = e12.state.doc.resolve(i2.pos), s2 = o2 && o2.slice;
        s2 ? e12.someProp("transformPasted", (t10) => {
          s2 = t10(s2, e12, false);
        }) : s2 = tT(e12, t6(n3.dataTransfer), t3 ? null : n3.dataTransfer.getData("text/html"), false, r2);
        let l2 = !!(o2 && t7(e12, n3));
        if (e12.someProp("handleDrop", (o3) => o3(e12, n3, s2 || t.k.empty, l2))) return n3.preventDefault();
        if (!s2) return;
        n3.preventDefault();
        let a2 = s2 ? k(e12.state.doc, r2.pos, s2) : r2.pos;
        null == a2 && (a2 = r2.pos);
        let h2 = e12.state.tr;
        if (l2) {
          let { node: e13 } = o2;
          e13 ? e13.replace(h2) : h2.deleteSelection();
        }
        let d2 = h2.mapping.map(a2), c2 = 0 == s2.openStart && 0 == s2.openEnd && 1 == s2.content.childCount, p2 = h2.doc;
        if (c2 ? h2.replaceRangeWith(d2, d2, s2.content.firstChild) : h2.replaceRange(d2, d2, s2), h2.doc.eq(p2)) return;
        let f2 = h2.doc.resolve(d2);
        if (c2 && q.isSelectable(s2.content.firstChild) && f2.nodeAfter && f2.nodeAfter.sameMarkup(s2.content.firstChild)) h2.setSelection(new q(f2));
        else {
          let t10 = h2.mapping.map(a2);
          h2.mapping.maps[h2.mapping.maps.length - 1].forEach((e13, n4, o3, i3) => t10 = i3), h2.setSelection(tf(e12, f2, h2.doc.resolve(t10)));
        }
        e12.focus(), e12.dispatch(h2.setMeta("uiEvent", "drop"));
      })(e11, n2, e11.dragging);
    } finally {
      e11.dragging = null;
    }
  }, tF.focus = (e11) => {
    e11.input.lastFocus = Date.now(), e11.focused || (e11.domObserver.stop(), e11.dom.classList.add("ProseMirror-focused"), e11.domObserver.start(), e11.focused = true, setTimeout(() => {
      e11.docView && e11.hasFocus() && !e11.domObserver.currentSelection.eq(e11.domSelectionRange()) && ts(e11);
    }, 20));
  }, tF.blur = (e11, t10) => {
    e11.focused && (e11.domObserver.stop(), e11.dom.classList.remove("ProseMirror-focused"), e11.domObserver.start(), t10.relatedTarget && e11.dom.contains(t10.relatedTarget) && e11.domObserver.currentSelection.clear(), e11.focused = false);
  }, tF.beforeinput = (e11, t10) => {
    if (eT && "deleteContentBackward" == t10.inputType) {
      e11.domObserver.flushSoon();
      let { domChangeCount: t11 } = e11.input;
      setTimeout(() => {
        if (e11.input.domChangeCount != t11 || (e11.dom.blur(), e11.focus(), e11.someProp("handleKeyDown", (t12) => t12(e11, ep(8, "Backspace"))))) return;
        let { $cursor: n2 } = e11.state.selection;
        n2 && n2.pos > 0 && e11.dispatch(e11.state.tr.delete(n2.pos - 1, n2.pos).scrollIntoView());
      }, 50);
    }
  }, tz) tF[e10] = tz[e10];
  function t9(e10, t10) {
    if (e10 == t10) return true;
    for (let n2 in e10) if (e10[n2] !== t10[n2]) return false;
    for (let n2 in t10) if (!(n2 in e10)) return false;
    return true;
  }
  class ne {
    constructor(e10, t10) {
      this.toDOM = e10, this.spec = t10 || nr, this.side = this.spec.side || 0;
    }
    map(e10, t10, n2, o2) {
      let { pos: i2, deleted: r2 } = e10.mapResult(t10.from + o2, this.side < 0 ? -1 : 1);
      return r2 ? null : new no(i2 - n2, i2 - n2, this);
    }
    valid() {
      return true;
    }
    eq(e10) {
      return this == e10 || e10 instanceof ne && (this.spec.key && this.spec.key == e10.spec.key || this.toDOM == e10.toDOM && t9(this.spec, e10.spec));
    }
    destroy(e10) {
      this.spec.destroy && this.spec.destroy(e10);
    }
  }
  class nt {
    constructor(e10, t10) {
      this.attrs = e10, this.spec = t10 || nr;
    }
    map(e10, t10, n2, o2) {
      let i2 = e10.map(t10.from + o2, this.spec.inclusiveStart ? -1 : 1) - n2, r2 = e10.map(t10.to + o2, this.spec.inclusiveEnd ? 1 : -1) - n2;
      return i2 >= r2 ? null : new no(i2, r2, this);
    }
    valid(e10, t10) {
      return t10.from < t10.to;
    }
    eq(e10) {
      return this == e10 || e10 instanceof nt && t9(this.attrs, e10.attrs) && t9(this.spec, e10.spec);
    }
    static is(e10) {
      return e10.type instanceof nt;
    }
    destroy() {
    }
  }
  class nn {
    constructor(e10, t10) {
      this.attrs = e10, this.spec = t10 || nr;
    }
    map(e10, t10, n2, o2) {
      let i2 = e10.mapResult(t10.from + o2, 1);
      if (i2.deleted) return null;
      let r2 = e10.mapResult(t10.to + o2, -1);
      return r2.deleted || r2.pos <= i2.pos ? null : new no(i2.pos - n2, r2.pos - n2, this);
    }
    valid(e10, t10) {
      let { index: n2, offset: o2 } = e10.content.findIndex(t10.from), i2;
      return o2 == t10.from && !(i2 = e10.child(n2)).isText && o2 + i2.nodeSize == t10.to;
    }
    eq(e10) {
      return this == e10 || e10 instanceof nn && t9(this.attrs, e10.attrs) && t9(this.spec, e10.spec);
    }
    destroy() {
    }
  }
  class no {
    constructor(e10, t10, n2) {
      this.from = e10, this.to = t10, this.type = n2;
    }
    copy(e10, t10) {
      return new no(e10, t10, this.type);
    }
    eq(e10, t10 = 0) {
      return this.type.eq(e10.type) && this.from + t10 == e10.from && this.to + t10 == e10.to;
    }
    map(e10, t10, n2) {
      return this.type.map(e10, this, t10, n2);
    }
    static widget(e10, t10, n2) {
      return new no(e10, e10, new ne(t10, n2));
    }
    static inline(e10, t10, n2, o2) {
      return new no(e10, t10, new nt(n2, o2));
    }
    static node(e10, t10, n2, o2) {
      return new no(e10, t10, new nn(n2, o2));
    }
    get spec() {
      return this.type.spec;
    }
    get inline() {
      return this.type instanceof nt;
    }
    get widget() {
      return this.type instanceof ne;
    }
  }
  let ni = [], nr = {};
  class ns {
    constructor(e10, t10) {
      this.local = e10.length ? e10 : ni, this.children = t10.length ? t10 : ni;
    }
    static create(e10, t10) {
      return t10.length ? np(t10, e10, 0, nr) : nl;
    }
    find(e10, t10, n2) {
      let o2 = [];
      return this.findInner(null == e10 ? 0 : e10, null == t10 ? 1e9 : t10, o2, 0, n2), o2;
    }
    findInner(e10, t10, n2, o2, i2) {
      for (let r2 = 0; r2 < this.local.length; r2++) {
        let s2 = this.local[r2];
        s2.from <= t10 && s2.to >= e10 && (!i2 || i2(s2.spec)) && n2.push(s2.copy(s2.from + o2, s2.to + o2));
      }
      for (let r2 = 0; r2 < this.children.length; r2 += 3) if (this.children[r2] < t10 && this.children[r2 + 1] > e10) {
        let s2 = this.children[r2] + 1;
        this.children[r2 + 2].findInner(e10 - s2, t10 - s2, n2, o2 + s2, i2);
      }
    }
    map(e10, t10, n2) {
      return this == nl || 0 == e10.maps.length ? this : this.mapInner(e10, t10, 0, 0, n2 || nr);
    }
    mapInner(e10, t10, n2, o2, i2) {
      let r2;
      for (let s2 = 0; s2 < this.local.length; s2++) {
        let l2 = this.local[s2].map(e10, n2, o2);
        l2 && l2.type.valid(t10, l2) ? (r2 || (r2 = [])).push(l2) : i2.onRemove && i2.onRemove(this.local[s2].spec);
      }
      return this.children.length ? (function(e11, t11, n3, o3, i3, r3, s2) {
        let l2 = e11.slice();
        for (let e12 = 0, t12 = r3; e12 < n3.maps.length; e12++) {
          let o4 = 0;
          n3.maps[e12].forEach((e13, n4, i4, r4) => {
            let s3 = r4 - i4 - (n4 - e13);
            for (let i5 = 0; i5 < l2.length; i5 += 3) {
              let r5 = l2[i5 + 1];
              if (r5 < 0 || e13 > r5 + t12 - o4) continue;
              let a3 = l2[i5] + t12 - o4;
              n4 >= a3 ? l2[i5 + 1] = e13 <= a3 ? -2 : -1 : e13 >= t12 && s3 && (l2[i5] += s3, l2[i5 + 1] += s3);
            }
            o4 += s3;
          }), t12 = n3.maps[e12].map(t12, -1);
        }
        let a2 = false;
        for (let t12 = 0; t12 < l2.length; t12 += 3) if (l2[t12 + 1] < 0) {
          if (-2 == l2[t12 + 1]) {
            a2 = true, l2[t12 + 1] = -1;
            continue;
          }
          let h2 = n3.map(e11[t12] + r3), d2 = h2 - i3;
          if (d2 < 0 || d2 >= o3.content.size) {
            a2 = true;
            continue;
          }
          let c2 = n3.map(e11[t12 + 1] + r3, -1) - i3, { index: p2, offset: f2 } = o3.content.findIndex(d2), u2 = o3.maybeChild(p2);
          if (u2 && f2 == d2 && f2 + u2.nodeSize == c2) {
            let o4 = l2[t12 + 2].mapInner(n3, u2, h2 + 1, e11[t12] + r3 + 1, s2);
            o4 != nl ? (l2[t12] = d2, l2[t12 + 1] = c2, l2[t12 + 2] = o4) : (l2[t12 + 1] = -2, a2 = true);
          } else a2 = true;
        }
        if (a2) {
          let a3 = np((function(e12, t12, n4, o4, i4, r4, s3) {
            for (let l3 = 0; l3 < e12.length; l3 += 3) -1 == e12[l3 + 1] && (function e13(t13, r5) {
              for (let e14 = 0; e14 < t13.local.length; e14++) {
                let l4 = t13.local[e14].map(o4, i4, r5);
                l4 ? n4.push(l4) : s3.onRemove && s3.onRemove(t13.local[e14].spec);
              }
              for (let n5 = 0; n5 < t13.children.length; n5 += 3) e13(t13.children[n5 + 2], t13.children[n5] + r5 + 1);
            })(e12[l3 + 2], t12[l3] + r4 + 1);
            return n4;
          })(l2, e11, t11, n3, i3, r3, s2), o3, 0, s2);
          t11 = a3.local;
          for (let e12 = 0; e12 < l2.length; e12 += 3) l2[e12 + 1] < 0 && (l2.splice(e12, 3), e12 -= 3);
          for (let e12 = 0, t12 = 0; e12 < a3.children.length; e12 += 3) {
            let n4 = a3.children[e12];
            for (; t12 < l2.length && l2[t12] < n4; ) t12 += 3;
            l2.splice(t12, 0, a3.children[e12], a3.children[e12 + 1], a3.children[e12 + 2]);
          }
        }
        return new ns(t11.sort(nf), l2);
      })(this.children, r2 || [], e10, t10, n2, o2, i2) : r2 ? new ns(r2.sort(nf), ni) : nl;
    }
    add(e10, t10) {
      return t10.length ? this == nl ? ns.create(e10, t10) : this.addInner(e10, t10, 0) : this;
    }
    addInner(e10, t10, n2) {
      let o2, i2 = 0;
      e10.forEach((e11, r3) => {
        let s2 = r3 + n2, l2;
        if (l2 = nd(t10, e11, s2)) {
          for (o2 || (o2 = this.children.slice()); i2 < o2.length && o2[i2] < r3; ) i2 += 3;
          o2[i2] == r3 ? o2[i2 + 2] = o2[i2 + 2].addInner(e11, l2, s2 + 1) : o2.splice(i2, 0, r3, r3 + e11.nodeSize, np(l2, e11, s2 + 1, nr)), i2 += 3;
        }
      });
      let r2 = nh(i2 ? nc(t10) : t10, -n2);
      for (let t11 = 0; t11 < r2.length; t11++) r2[t11].type.valid(e10, r2[t11]) || r2.splice(t11--, 1);
      return new ns(r2.length ? this.local.concat(r2).sort(nf) : this.local, o2 || this.children);
    }
    remove(e10) {
      return 0 == e10.length || this == nl ? this : this.removeInner(e10, 0);
    }
    removeInner(e10, t10) {
      let n2 = this.children, o2 = this.local;
      for (let o3 = 0; o3 < n2.length; o3 += 3) {
        let i2, r2 = n2[o3] + t10, s2 = n2[o3 + 1] + t10;
        for (let t11 = 0, n3; t11 < e10.length; t11++) (n3 = e10[t11]) && n3.from > r2 && n3.to < s2 && (e10[t11] = null, (i2 || (i2 = [])).push(n3));
        if (!i2) continue;
        n2 == this.children && (n2 = this.children.slice());
        let l2 = n2[o3 + 2].removeInner(i2, r2 + 1);
        l2 != nl ? n2[o3 + 2] = l2 : (n2.splice(o3, 3), o3 -= 3);
      }
      if (o2.length) {
        for (let n3 = 0, i2; n3 < e10.length; n3++) if (i2 = e10[n3]) for (let e11 = 0; e11 < o2.length; e11++) o2[e11].eq(i2, t10) && (o2 == this.local && (o2 = this.local.slice()), o2.splice(e11--, 1));
      }
      return n2 == this.children && o2 == this.local ? this : o2.length || n2.length ? new ns(o2, n2) : nl;
    }
    forChild(e10, t10) {
      let n2, o2;
      if (this == nl) return this;
      if (t10.isLeaf) return ns.empty;
      for (let t11 = 0; t11 < this.children.length; t11 += 3) if (this.children[t11] >= e10) {
        this.children[t11] == e10 && (n2 = this.children[t11 + 2]);
        break;
      }
      let i2 = e10 + 1, r2 = i2 + t10.content.size;
      for (let e11 = 0; e11 < this.local.length; e11++) {
        let t11 = this.local[e11];
        if (t11.from < r2 && t11.to > i2 && t11.type instanceof nt) {
          let e12 = Math.max(i2, t11.from) - i2, n3 = Math.min(r2, t11.to) - i2;
          e12 < n3 && (o2 || (o2 = [])).push(t11.copy(e12, n3));
        }
      }
      if (o2) {
        let e11 = new ns(o2.sort(nf), ni);
        return n2 ? new na([e11, n2]) : e11;
      }
      return n2 || nl;
    }
    eq(e10) {
      if (this == e10) return true;
      if (!(e10 instanceof ns) || this.local.length != e10.local.length || this.children.length != e10.children.length) return false;
      for (let t10 = 0; t10 < this.local.length; t10++) if (!this.local[t10].eq(e10.local[t10])) return false;
      for (let t10 = 0; t10 < this.children.length; t10 += 3) if (this.children[t10] != e10.children[t10] || this.children[t10 + 1] != e10.children[t10 + 1] || !this.children[t10 + 2].eq(e10.children[t10 + 2])) return false;
      return true;
    }
    locals(e10) {
      return nu(this.localsInner(e10));
    }
    localsInner(e10) {
      if (this == nl) return ni;
      if (e10.inlineContent || !this.local.some(nt.is)) return this.local;
      let t10 = [];
      for (let e11 = 0; e11 < this.local.length; e11++) this.local[e11].type instanceof nt || t10.push(this.local[e11]);
      return t10;
    }
    forEachSet(e10) {
      e10(this);
    }
  }
  ns.empty = new ns([], []), ns.removeOverlap = nu;
  let nl = ns.empty;
  class na {
    constructor(e10) {
      this.members = e10;
    }
    map(e10, t10) {
      let n2 = this.members.map((n3) => n3.map(e10, t10, nr));
      return na.from(n2);
    }
    forChild(e10, t10) {
      if (t10.isLeaf) return ns.empty;
      let n2 = [];
      for (let o2 = 0; o2 < this.members.length; o2++) {
        let i2 = this.members[o2].forChild(e10, t10);
        i2 != nl && (i2 instanceof na ? n2 = n2.concat(i2.members) : n2.push(i2));
      }
      return na.from(n2);
    }
    eq(e10) {
      if (!(e10 instanceof na) || e10.members.length != this.members.length) return false;
      for (let t10 = 0; t10 < this.members.length; t10++) if (!this.members[t10].eq(e10.members[t10])) return false;
      return true;
    }
    locals(e10) {
      let t10, n2 = true;
      for (let o2 = 0; o2 < this.members.length; o2++) {
        let i2 = this.members[o2].localsInner(e10);
        if (i2.length) if (t10) {
          n2 && (t10 = t10.slice(), n2 = false);
          for (let e11 = 0; e11 < i2.length; e11++) t10.push(i2[e11]);
        } else t10 = i2;
      }
      return t10 ? nu(n2 ? t10 : t10.sort(nf)) : ni;
    }
    static from(e10) {
      switch (e10.length) {
        case 0:
          return nl;
        case 1:
          return e10[0];
        default:
          return new na(e10.every((e11) => e11 instanceof ns) ? e10 : e10.reduce((e11, t10) => e11.concat(t10 instanceof ns ? t10 : t10.members), []));
      }
    }
    forEachSet(e10) {
      for (let t10 = 0; t10 < this.members.length; t10++) this.members[t10].forEachSet(e10);
    }
  }
  function nh(e10, t10) {
    if (!t10 || !e10.length) return e10;
    let n2 = [];
    for (let o2 = 0; o2 < e10.length; o2++) {
      let i2 = e10[o2];
      n2.push(new no(i2.from + t10, i2.to + t10, i2.type));
    }
    return n2;
  }
  function nd(e10, t10, n2) {
    if (t10.isLeaf) return null;
    let o2 = n2 + t10.nodeSize, i2 = null;
    for (let t11 = 0, r2; t11 < e10.length; t11++) (r2 = e10[t11]) && r2.from > n2 && r2.to < o2 && ((i2 || (i2 = [])).push(r2), e10[t11] = null);
    return i2;
  }
  function nc(e10) {
    let t10 = [];
    for (let n2 = 0; n2 < e10.length; n2++) null != e10[n2] && t10.push(e10[n2]);
    return t10;
  }
  function np(e10, t10, n2, o2) {
    let i2 = [], r2 = false;
    t10.forEach((t11, s3) => {
      let l2 = nd(e10, t11, s3 + n2);
      if (l2) {
        r2 = true;
        let e11 = np(l2, t11, n2 + s3 + 1, o2);
        e11 != nl && i2.push(s3, s3 + t11.nodeSize, e11);
      }
    });
    let s2 = nh(r2 ? nc(e10) : e10, -n2).sort(nf);
    for (let e11 = 0; e11 < s2.length; e11++) s2[e11].type.valid(t10, s2[e11]) || (o2.onRemove && o2.onRemove(s2[e11].spec), s2.splice(e11--, 1));
    return s2.length || i2.length ? new ns(s2, i2) : nl;
  }
  function nf(e10, t10) {
    return e10.from - t10.from || e10.to - t10.to;
  }
  function nu(e10) {
    let t10 = e10;
    for (let n2 = 0; n2 < t10.length - 1; n2++) {
      let o2 = t10[n2];
      if (o2.from != o2.to) for (let i2 = n2 + 1; i2 < t10.length; i2++) {
        let r2 = t10[i2];
        if (r2.from == o2.from) {
          r2.to != o2.to && (t10 == e10 && (t10 = e10.slice()), t10[i2] = r2.copy(r2.from, o2.to), nm(t10, i2 + 1, r2.copy(o2.to, r2.to)));
          continue;
        }
        r2.from < o2.to && (t10 == e10 && (t10 = e10.slice()), t10[n2] = o2.copy(o2.from, r2.from), nm(t10, i2, o2.copy(r2.from, o2.to)));
        break;
      }
    }
    return t10;
  }
  function nm(e10, t10, n2) {
    for (; t10 < e10.length && nf(n2, e10[t10]) > 0; ) t10++;
    e10.splice(t10, 0, n2);
  }
  function ng(e10) {
    let t10 = [];
    return e10.someProp("decorations", (n2) => {
      let o2 = n2(e10.state);
      o2 && o2 != nl && t10.push(o2);
    }), e10.cursorWrapper && t10.push(ns.create(e10.state.doc, [e10.cursorWrapper.deco])), na.from(t10);
  }
  let ny = { childList: true, characterData: true, characterDataOldValue: true, attributes: true, attributeOldValue: true, subtree: true }, nw = eb && ev <= 11;
  class nb {
    constructor() {
      this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0;
    }
    set(e10) {
      this.anchorNode = e10.anchorNode, this.anchorOffset = e10.anchorOffset, this.focusNode = e10.focusNode, this.focusOffset = e10.focusOffset;
    }
    clear() {
      this.anchorNode = this.focusNode = null;
    }
    eq(e10) {
      return e10.anchorNode == this.anchorNode && e10.anchorOffset == this.anchorOffset && e10.focusNode == this.focusNode && e10.focusOffset == this.focusOffset;
    }
  }
  class nv {
    constructor(e10, t10) {
      this.view = e10, this.handleDOMChange = t10, this.queue = [], this.flushingSoon = -1, this.observer = null, this.currentSelection = new nb(), this.onCharData = null, this.suppressingSelectionUpdates = false, this.lastChangedTextNode = null, this.observer = window.MutationObserver && new window.MutationObserver((t11) => {
        for (let e11 = 0; e11 < t11.length; e11++) this.queue.push(t11[e11]);
        eb && ev <= 11 && t11.some((e11) => "childList" == e11.type && e11.removedNodes.length || "characterData" == e11.type && e11.oldValue.length > e11.target.nodeValue.length) ? this.flushSoon() : eM && e10.composing && t11.some((e11) => "childList" == e11.type && "TR" == e11.target.nodeName) ? (e10.input.badSafariComposition = true, this.flushSoon()) : this.flush();
      }), nw && (this.onCharData = (e11) => {
        this.queue.push({ target: e11.target, type: "characterData", oldValue: e11.prevValue }), this.flushSoon();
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
      this.observer && (this.observer.takeRecords(), this.observer.observe(this.view.dom, ny)), this.onCharData && this.view.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.connectSelection();
    }
    stop() {
      if (this.observer) {
        let e10 = this.observer.takeRecords();
        if (e10.length) {
          for (let t10 = 0; t10 < e10.length; t10++) this.queue.push(e10[t10]);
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
      if (tu(this.view)) {
        if (this.suppressingSelectionUpdates) return ts(this.view);
        if (eb && ev <= 11 && !this.view.state.selection.empty) {
          let e10 = this.view.domSelectionRange();
          if (e10.focusNode && es(e10.focusNode, e10.focusOffset, e10.anchorNode, e10.anchorOffset)) return this.flushSoon();
        }
        this.flush();
      }
    }
    setCurSelection() {
      this.currentSelection.set(this.view.domSelectionRange());
    }
    ignoreSelectionChange(e10) {
      if (!e10.focusNode) return true;
      let t10 = /* @__PURE__ */ new Set(), n2;
      for (let n3 = e10.focusNode; n3; n3 = en(n3)) t10.add(n3);
      for (let o3 = e10.anchorNode; o3; o3 = en(o3)) if (t10.has(o3)) {
        n2 = o3;
        break;
      }
      let o2 = n2 && this.view.docView.nearestDesc(n2);
      if (o2 && o2.ignoreMutation({ type: "selection", target: 3 == n2.nodeType ? n2.parentNode : n2 })) return this.setCurSelection(), true;
    }
    pendingRecords() {
      if (this.observer) for (let e10 of this.observer.takeRecords()) this.queue.push(e10);
      return this.queue;
    }
    flush() {
      var e10;
      let { view: t10 } = this;
      if (!t10.docView || this.flushingSoon > -1) return;
      let n2 = this.pendingRecords();
      n2.length && (this.queue = []);
      let o2 = t10.domSelectionRange(), i2 = !this.suppressingSelectionUpdates && !this.currentSelection.eq(o2) && tu(t10) && !this.ignoreSelectionChange(o2), r2 = -1, s2 = -1, l2 = false, a2 = [];
      if (t10.editable) for (let e11 = 0; e11 < n2.length; e11++) {
        let t11 = this.registerMutation(n2[e11], a2);
        t11 && (r2 = r2 < 0 ? t11.from : Math.min(t11.from, r2), s2 = s2 < 0 ? t11.to : Math.max(t11.to, s2), t11.typeOver && (l2 = true));
      }
      if (a2.some((e11) => "BR" == e11.nodeName) && (8 == t10.input.lastKeyCode || 46 == t10.input.lastKeyCode || eN && (t10.composing || t10.input.compositionEndedAt > Date.now() - 50) && n2.some((e11) => "childList" == e11.type && e11.removedNodes.length))) {
        for (let e11 of a2) if ("BR" == e11.nodeName && e11.parentNode) {
          let t11 = e11.nextSibling;
          for (; t11 && 1 == t11.nodeType; ) {
            if ("false" == t11.contentEditable) {
              e11.parentNode.removeChild(e11);
              break;
            }
            t11 = t11.firstChild;
          }
        }
      } else if (ek && a2.length) {
        let e11 = a2.filter((e12) => "BR" == e12.nodeName);
        if (2 == e11.length) {
          let [t11, n3] = e11;
          t11.parentNode && t11.parentNode.parentNode == n3.parentNode ? n3.remove() : t11.remove();
        } else {
          let { focusNode: n3 } = this.currentSelection;
          for (let o3 of e11) {
            let e12 = o3.parentNode;
            e12 && "LI" == e12.nodeName && (!n3 || (function(e13, t11) {
              for (let n4 = t11.parentNode; n4 && n4 != e13.dom; n4 = n4.parentNode) {
                let t12 = e13.docView.nearestDesc(n4, true);
                if (t12 && t12.node.isBlock) return n4;
              }
              return null;
            })(t10, n3) != e12) && o3.remove();
          }
        }
      }
      let h2 = null;
      r2 < 0 && i2 && t10.input.lastFocus > Date.now() - 200 && Math.max(t10.input.lastTouch, t10.input.lastClick.time) < Date.now() - 300 && ec(o2) && (h2 = ti(t10)) && h2.eq(B.near(t10.state.doc.resolve(0), 1)) ? (t10.input.lastFocus = 0, ts(t10), this.currentSelection.set(o2), t10.scrollToSelection()) : (r2 > -1 || i2) && (r2 > -1 && (t10.docView.markDirty(r2, s2), e10 = t10, !nk.has(e10) && (nk.set(e10, null), -1 !== ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(e10.dom).whiteSpace)) && (e10.requiresGeckoHackNode = ek, nS || (console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), nS = true))), t10.input.badSafariComposition && (t10.input.badSafariComposition = false, (function(e11, t11) {
        var n3;
        let { focusNode: o3, focusOffset: i3 } = e11.domSelectionRange();
        for (let r3 of t11) if ((null == (n3 = r3.parentNode) ? void 0 : n3.nodeName) == "TR") {
          let t12 = r3.nextSibling;
          for (; t12 && "TD" != t12.nodeName && "TH" != t12.nodeName; ) t12 = t12.nextSibling;
          if (t12) {
            let n4 = t12;
            for (; ; ) {
              let e12 = n4.firstChild;
              if (!e12 || 1 != e12.nodeType || "false" == e12.contentEditable || /^(BR|IMG)$/.test(e12.nodeName)) break;
              n4 = e12;
            }
            n4.insertBefore(r3, n4.firstChild), o3 == r3 && e11.domSelection().collapse(r3, i3);
          } else r3.parentNode.removeChild(r3);
        }
      })(t10, a2)), this.handleDOMChange(r2, s2, l2, a2), t10.docView && t10.docView.dirty ? t10.updateState(t10.state) : this.currentSelection.eq(o2) || ts(t10), this.currentSelection.set(o2));
    }
    registerMutation(e10, t10) {
      if (t10.indexOf(e10.target) > -1) return null;
      let n2 = this.view.docView.nearestDesc(e10.target);
      if ("attributes" == e10.type && (n2 == this.view.docView || "contenteditable" == e10.attributeName || "style" == e10.attributeName && !e10.oldValue && !e10.target.getAttribute("style")) || !n2 || n2.ignoreMutation(e10)) return null;
      if ("childList" == e10.type) {
        for (let n3 = 0; n3 < e10.addedNodes.length; n3++) {
          let o3 = e10.addedNodes[n3];
          t10.push(o3), 3 == o3.nodeType && (this.lastChangedTextNode = o3);
        }
        if (n2.contentDOM && n2.contentDOM != n2.dom && !n2.contentDOM.contains(e10.target)) return { from: n2.posBefore, to: n2.posAfter };
        let o2 = e10.previousSibling, i2 = e10.nextSibling;
        if (eb && ev <= 11 && e10.addedNodes.length) for (let t11 = 0; t11 < e10.addedNodes.length; t11++) {
          let { previousSibling: n3, nextSibling: r3 } = e10.addedNodes[t11];
          (!n3 || 0 > Array.prototype.indexOf.call(e10.addedNodes, n3)) && (o2 = n3), (!r3 || 0 > Array.prototype.indexOf.call(e10.addedNodes, r3)) && (i2 = r3);
        }
        let r2 = o2 && o2.parentNode == e10.target ? et(o2) + 1 : 0, s2 = n2.localPosFromDOM(e10.target, r2, -1), l2 = i2 && i2.parentNode == e10.target ? et(i2) : e10.target.childNodes.length;
        return { from: s2, to: n2.localPosFromDOM(e10.target, l2, 1) };
      }
      return "attributes" == e10.type ? { from: n2.posAtStart - n2.border, to: n2.posAtEnd + n2.border } : (this.lastChangedTextNode = e10.target, { from: n2.posAtStart, to: n2.posAtEnd, typeOver: e10.target.nodeValue == e10.oldValue });
    }
  }
  let nk = /* @__PURE__ */ new WeakMap(), nS = false;
  function nN(e10, t10) {
    let n2 = t10.startContainer, o2 = t10.startOffset, i2 = t10.endContainer, r2 = t10.endOffset, s2 = e10.domAtPos(e10.state.selection.anchor);
    return es(s2.node, s2.offset, i2, r2) && ([n2, o2, i2, r2] = [i2, r2, n2, o2]), { anchorNode: n2, anchorOffset: o2, focusNode: i2, focusOffset: r2 };
  }
  let nC = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
  function nM(e10, t10, n2) {
    return Math.max(n2.anchor, n2.head) > t10.content.size ? null : tf(e10, t10.resolve(n2.anchor), t10.resolve(n2.head));
  }
  function nD(e10, t10, n2) {
    let o2 = e10.depth, i2 = t10 ? e10.end() : e10.pos;
    for (; o2 > 0 && (t10 || e10.indexAfter(o2) == e10.node(o2).childCount); ) o2--, i2++, t10 = false;
    if (n2) {
      let t11 = e10.node(o2).maybeChild(e10.indexAfter(o2));
      for (; t11 && !t11.isLeaf; ) t11 = t11.firstChild, i2++;
    }
    return i2;
  }
  class nO {
    constructor(e10, n2) {
      this._root = null, this.focused = false, this.trackWrites = null, this.mounted = false, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new tL(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = false, this.dragging = null, this._props = n2, this.state = n2.state, this.directPlugins = n2.plugins || [], this.directPlugins.forEach(nR), this.dispatch = this.dispatch.bind(this), this.dom = e10 && e10.mount || document.createElement("div"), e10 && (e10.appendChild ? e10.appendChild(this.dom) : "function" == typeof e10 ? e10(this.dom) : e10.mount && (this.mounted = true)), this.editable = nA(this), nT(this), this.nodeViews = nE(this), this.docView = e0(this.state.doc, nx(this), ng(this), this.dom, this), this.domObserver = new nv(this, (e11, n3, o3, i2) => (function(e12, n4, o4, i3, r2) {
        let s2, l2, a2, h2 = e12.input.compositionPendingChanges || (e12.composing ? e12.input.compositionID : 0);
        if (e12.input.compositionPendingChanges = 0, n4 < 0) {
          let t10 = e12.input.lastSelectionTime > Date.now() - 50 ? e12.input.lastSelectionOrigin : null, n5 = ti(e12, t10);
          if (n5 && !e12.state.selection.eq(n5)) {
            if (eN && eT && 13 === e12.input.lastKeyCode && Date.now() - 100 < e12.input.lastKeyCodeTime && e12.someProp("handleKeyDown", (t11) => t11(e12, ep(13, "Enter")))) return;
            let o5 = e12.state.tr.setSelection(n5);
            "pointer" == t10 ? o5.setMeta("pointer", true) : "key" == t10 && o5.scrollIntoView(), h2 && o5.setMeta("composition", h2), e12.dispatch(o5);
          }
          return;
        }
        let d2 = e12.state.doc.resolve(n4), c2 = d2.sharedDepth(o4);
        n4 = d2.before(c2 + 1), o4 = e12.state.doc.resolve(o4).after(c2 + 1);
        let p2 = e12.state.selection, f2 = (function(e13, n5, o5, i4) {
          let r3, s3, { node: l3, fromOffset: a3, toOffset: h3, from: d3, to: c3 } = e13.docView.parseRange(n5, o5), p3 = e13.domSelectionRange(), f3 = p3.anchorNode;
          if (f3 && e13.dom.contains(1 == f3.nodeType ? f3 : f3.parentNode) && (s3 = [{ node: f3, offset: p3.anchorOffset }], ec(p3) || s3.push({ node: p3.focusNode, offset: p3.focusOffset })), eN && 8 === e13.input.lastKeyCode) for (let e14 = h3; e14 > a3; e14--) {
            let t10 = l3.childNodes[e14 - 1], n6 = t10.pmViewDesc;
            if ("BR" == t10.nodeName && !n6) {
              h3 = e14;
              break;
            }
            if (!n6 || n6.size) break;
          }
          let u3 = e13.state.doc, m3 = e13.someProp("domParser") || t.p.fromSchema(e13.state.schema), g3 = u3.resolve(d3), y3 = null, w3 = m3.parse(l3, { topNode: g3.parent, topMatch: g3.parent.contentMatchAt(g3.index()), topOpen: true, from: a3, to: h3, preserveWhitespace: "pre" != g3.parent.type.whitespace || "full", findPositions: s3, ruleFromNode: (r3 = i4, (e14) => {
            let t10 = e14.pmViewDesc;
            if (t10) return t10.parseRule(r3);
            if ("BR" == e14.nodeName && e14.parentNode) {
              if (eM && /^(ul|ol)$/i.test(e14.parentNode.nodeName)) {
                let e15 = document.createElement("div");
                return e15.appendChild(document.createElement("li")), { skip: e15 };
              } else if (e14.parentNode.lastChild == e14 || eM && /^(tr|table)$/i.test(e14.parentNode.nodeName)) return { ignore: true };
            } else if ("IMG" == e14.nodeName && e14.getAttribute("mark-placeholder")) return { ignore: true };
            return null;
          }), context: g3 });
          if (s3 && null != s3[0].pos) {
            let e14 = s3[0].pos, t10 = s3[1] && s3[1].pos;
            null == t10 && (t10 = e14), y3 = { anchor: e14 + d3, head: t10 + d3 };
          }
          return { doc: w3, sel: y3, from: d3, to: c3 };
        })(e12, n4, o4, r2), u2 = e12.state.doc, m2 = u2.slice(f2.from, f2.to);
        8 === e12.input.lastKeyCode && Date.now() - 100 < e12.input.lastKeyCodeTime ? (s2 = e12.state.selection.to, l2 = "end") : (s2 = e12.state.selection.from, l2 = "start"), e12.input.lastKeyCode = null;
        let g2 = (function(e13, t10, n5, o5, i4) {
          let r3 = e13.findDiffStart(t10, n5), s3 = n5 + e13.size, l3 = n5 + t10.size;
          if (null == r3) return null;
          let { a: a3, b: h3 } = e13.findDiffEnd(t10, s3, l3);
          if ("end" == i4) {
            let e14 = Math.max(0, r3 - Math.min(a3, h3));
            o5 -= a3 + e14 - r3;
          }
          if (a3 < r3 && s3 < l3) {
            let e14 = o5 <= r3 && o5 >= a3 ? r3 - o5 : 0;
            r3 -= e14, h3 = r3 + (h3 - a3), a3 = r3;
          } else if (h3 < r3) {
            let e14 = o5 <= r3 && o5 >= h3 ? r3 - o5 : 0;
            r3 -= e14, a3 = r3 + (a3 - h3), h3 = r3;
          }
          return { start: r3, endA: a3, endB: h3 };
        })(m2.content, f2.doc.content, f2.from, s2, l2);
        if (g2 && e12.input.domChangeCount++, (eD && e12.input.lastIOSEnter > Date.now() - 225 || eT) && r2.some((e13) => 1 == e13.nodeType && !nC.test(e13.nodeName)) && (!g2 || g2.endA >= g2.endB) && e12.someProp("handleKeyDown", (t10) => t10(e12, ep(13, "Enter")))) {
          e12.input.lastIOSEnter = 0;
          return;
        }
        if (!g2) if (i3 && p2 instanceof L && !p2.empty && p2.$head.sameParent(p2.$anchor) && !e12.composing && !(f2.sel && f2.sel.anchor != f2.sel.head)) g2 = { start: p2.from, endA: p2.to, endB: p2.to };
        else {
          if (f2.sel) {
            let t10 = nM(e12, e12.state.doc, f2.sel);
            if (t10 && !t10.eq(e12.state.selection)) {
              let n5 = e12.state.tr.setSelection(t10);
              h2 && n5.setMeta("composition", h2), e12.dispatch(n5);
            }
          }
          return;
        }
        e12.state.selection.from < e12.state.selection.to && g2.start == g2.endB && e12.state.selection instanceof L && (g2.start > e12.state.selection.from && g2.start <= e12.state.selection.from + 2 && e12.state.selection.from >= f2.from ? g2.start = e12.state.selection.from : g2.endA < e12.state.selection.to && g2.endA >= e12.state.selection.to - 2 && e12.state.selection.to <= f2.to && (g2.endB += e12.state.selection.to - g2.endA, g2.endA = e12.state.selection.to)), eb && ev <= 11 && g2.endB == g2.start + 1 && g2.endA == g2.start && g2.start > f2.from && " \xA0" == f2.doc.textBetween(g2.start - f2.from - 1, g2.start - f2.from + 1) && (g2.start--, g2.endA--, g2.endB--);
        let y2 = f2.doc.resolveNoCache(g2.start - f2.from), w2 = f2.doc.resolveNoCache(g2.endB - f2.from), b2 = u2.resolve(g2.start), v2 = y2.sameParent(w2) && y2.parent.inlineContent && b2.end() >= g2.endA;
        if ((eD && e12.input.lastIOSEnter > Date.now() - 225 && (!v2 || r2.some((e13) => "DIV" == e13.nodeName || "P" == e13.nodeName)) || !v2 && y2.pos < f2.doc.content.size && (!y2.sameParent(w2) || !y2.parent.inlineContent) && y2.pos < w2.pos && !/\S/.test(f2.doc.textBetween(y2.pos, w2.pos, "", ""))) && e12.someProp("handleKeyDown", (t10) => t10(e12, ep(13, "Enter")))) {
          e12.input.lastIOSEnter = 0;
          return;
        }
        if (e12.state.selection.anchor > g2.start && (function(e13, t10, n5, o5, i4) {
          if (n5 - t10 <= i4.pos - o5.pos || nD(o5, true, false) < i4.pos) return false;
          let r3 = e13.resolve(t10);
          if (!o5.parent.isTextblock) {
            let e14 = r3.nodeAfter;
            return null != e14 && n5 == t10 + e14.nodeSize;
          }
          if (r3.parentOffset < r3.parent.content.size || !r3.parent.isTextblock) return false;
          let s3 = e13.resolve(nD(r3, true, true));
          return !(!s3.parent.isTextblock || s3.pos > n5 || nD(s3, true, false) < n5) && o5.parent.content.cut(o5.parentOffset).eq(s3.parent.content);
        })(u2, g2.start, g2.endA, y2, w2) && e12.someProp("handleKeyDown", (t10) => t10(e12, ep(8, "Backspace")))) {
          eT && eN && e12.domObserver.suppressSelectionUpdates();
          return;
        }
        eN && g2.endB == g2.start && (e12.input.lastChromeDelete = Date.now()), eT && !v2 && y2.start() != w2.start() && 0 == w2.parentOffset && y2.depth == w2.depth && f2.sel && f2.sel.anchor == f2.sel.head && f2.sel.head == g2.endA && (g2.endB -= 2, w2 = f2.doc.resolveNoCache(g2.endB - f2.from), setTimeout(() => {
          e12.someProp("handleKeyDown", function(t10) {
            return t10(e12, ep(13, "Enter"));
          });
        }, 20));
        let k2 = g2.start, S2 = g2.endA, N2 = (t10) => {
          let n5 = t10 || e12.state.tr.replace(k2, S2, f2.doc.slice(g2.start - f2.from, g2.endB - f2.from));
          if (f2.sel) {
            let t11 = nM(e12, n5.doc, f2.sel);
            t11 && !(eN && e12.composing && t11.empty && (g2.start != g2.endB || e12.input.lastChromeDelete < Date.now() - 100) && (t11.head == k2 || t11.head == n5.mapping.map(S2) - 1) || eb && t11.empty && t11.head == k2) && n5.setSelection(t11);
          }
          return h2 && n5.setMeta("composition", h2), n5.scrollIntoView();
        };
        if (v2) if (y2.pos == w2.pos) {
          eb && ev <= 11 && 0 == y2.parentOffset && (e12.domObserver.suppressSelectionUpdates(), setTimeout(() => ts(e12), 20));
          let t10 = N2(e12.state.tr.delete(k2, S2)), n5 = u2.resolve(g2.start).marksAcross(u2.resolve(g2.endA));
          n5 && t10.ensureMarks(n5), e12.dispatch(t10);
        } else if (g2.endA == g2.endB && (a2 = (function(e13, n5) {
          let o5 = e13.firstChild.marks, i4 = n5.firstChild.marks, r3 = o5, s3 = i4, l3, a3, h3;
          for (let e14 = 0; e14 < i4.length; e14++) r3 = i4[e14].removeFromSet(r3);
          for (let e14 = 0; e14 < o5.length; e14++) s3 = o5[e14].removeFromSet(s3);
          if (1 == r3.length && 0 == s3.length) a3 = r3[0], l3 = "add", h3 = (e14) => e14.mark(a3.addToSet(e14.marks));
          else {
            if (0 != r3.length || 1 != s3.length) return null;
            a3 = s3[0], l3 = "remove", h3 = (e14) => e14.mark(a3.removeFromSet(e14.marks));
          }
          let d3 = [];
          for (let e14 = 0; e14 < n5.childCount; e14++) d3.push(h3(n5.child(e14)));
          if (t.y.from(d3).eq(e13)) return { mark: a3, type: l3 };
        })(y2.parent.content.cut(y2.parentOffset, w2.parentOffset), b2.parent.content.cut(b2.parentOffset, g2.endA - b2.start())))) {
          let t10 = N2(e12.state.tr);
          "add" == a2.type ? t10.addMark(k2, S2, a2.mark) : t10.removeMark(k2, S2, a2.mark), e12.dispatch(t10);
        } else if (y2.parent.child(y2.index()).isText && y2.index() == w2.index() - !w2.textOffset) {
          let t10 = y2.parent.textBetween(y2.parentOffset, w2.parentOffset), n5 = () => N2(e12.state.tr.insertText(t10, k2, S2));
          e12.someProp("handleTextInput", (o5) => o5(e12, k2, S2, t10, n5)) || e12.dispatch(n5());
        } else e12.dispatch(N2());
        else e12.dispatch(N2());
      })(this, e11, n3, o3, i2)), this.domObserver.start();
      var o2 = this;
      for (let e11 in tF) {
        let t10 = tF[e11];
        o2.dom.addEventListener(e11, o2.input.eventHandlers[e11] = (e12) => {
          !(function(e13, t11) {
            if (!t11.bubbles) return true;
            if (t11.defaultPrevented) return false;
            for (let n3 = t11.target; n3 != e13.dom; n3 = n3.parentNode) if (!n3 || 11 == n3.nodeType || n3.pmViewDesc && n3.pmViewDesc.stopEvent(t11)) return false;
            return true;
          })(o2, e12) || tW(o2, e12) || !o2.editable && e12.type in tz || t10(o2, e12);
        }, t$[e11] ? { passive: true } : void 0);
      }
      eM && o2.dom.addEventListener("input", () => null), tq(o2), this.updatePluginViews();
    }
    get composing() {
      return this.input.composing;
    }
    get props() {
      if (this._props.state != this.state) {
        let e10 = this._props;
        for (let t10 in this._props = {}, e10) this._props[t10] = e10[t10];
        this._props.state = this.state;
      }
      return this._props;
    }
    update(e10) {
      e10.handleDOMEvents != this._props.handleDOMEvents && tq(this);
      let t10 = this._props;
      this._props = e10, e10.plugins && (e10.plugins.forEach(nR), this.directPlugins = e10.plugins), this.updateStateInner(e10.state, t10);
    }
    setProps(e10) {
      let t10 = {};
      for (let e11 in this._props) t10[e11] = this._props[e11];
      for (let n2 in t10.state = this.state, e10) t10[n2] = e10[n2];
      this.update(t10);
    }
    updateState(e10) {
      this.updateStateInner(e10, this._props);
    }
    updateStateInner(e10, t10) {
      var n2, o2, i2;
      let r2 = this.state, s2 = false, l2 = false;
      e10.storedMarks && this.composing && (t1(this), l2 = true), this.state = e10;
      let a2 = r2.plugins != e10.plugins || this._props.plugins != t10.plugins;
      if (a2 || this._props.plugins != t10.plugins || this._props.nodeViews != t10.nodeViews) {
        let e11 = nE(this);
        (function(e12, t11) {
          let n3 = 0, o3 = 0;
          for (let o4 in e12) {
            if (e12[o4] != t11[o4]) return true;
            n3++;
          }
          for (let e13 in t11) o3++;
          return n3 != o3;
        })(e11, this.nodeViews) && (this.nodeViews = e11, s2 = true);
      }
      (a2 || t10.handleDOMEvents != this._props.handleDOMEvents) && tq(this), this.editable = nA(this), nT(this);
      let h2 = ng(this), d2 = nx(this), c2 = r2.plugins == e10.plugins || r2.doc.eq(e10.doc) ? e10.scrollToSelection > r2.scrollToSelection ? "to selection" : "preserve" : "reset", p2 = s2 || !this.docView.matchesNode(e10.doc, d2, h2);
      (p2 || !e10.selection.eq(r2.selection)) && (l2 = true);
      let f2 = "preserve" == c2 && l2 && null == this.dom.style.overflowAnchor && (function(e11) {
        let t11, n3, o3 = e11.dom.getBoundingClientRect(), i3 = Math.max(0, o3.top);
        for (let r3 = (o3.left + o3.right) / 2, s3 = i3 + 1; s3 < Math.min(innerHeight, o3.bottom); s3 += 5) {
          let o4 = e11.root.elementFromPoint(r3, s3);
          if (!o4 || o4 == e11.dom || !e11.dom.contains(o4)) continue;
          let l3 = o4.getBoundingClientRect();
          if (l3.top >= i3 - 20) {
            t11 = o4, n3 = l3.top;
            break;
          }
        }
        return { refDOM: t11, refTop: n3, stack: eV(e11.dom) };
      })(this);
      if (l2) {
        let t11, n3, l3;
        this.domObserver.stop();
        let a3 = p2 && (eb || eN) && !this.composing && !r2.selection.empty && !e10.selection.empty && (o2 = r2.selection, i2 = e10.selection, l3 = Math.min(o2.$anchor.sharedDepth(o2.head), i2.$anchor.sharedDepth(i2.head)), o2.$anchor.start(l3) != i2.$anchor.start(l3));
        if (p2) {
          let t12 = eN ? this.trackWrites = this.domSelectionRange().focusNode : null;
          this.composing && (this.input.compositionNode = (function(e11) {
            let t13 = e11.domSelectionRange();
            if (!t13.focusNode) return null;
            let n4 = (function(e12, t14) {
              for (; ; ) {
                if (3 == e12.nodeType && t14) return e12;
                if (1 == e12.nodeType && t14 > 0) {
                  if ("false" == e12.contentEditable) return null;
                  t14 = eh(e12 = e12.childNodes[t14 - 1]);
                } else {
                  if (!e12.parentNode || ed(e12)) return null;
                  t14 = et(e12), e12 = e12.parentNode;
                }
              }
            })(t13.focusNode, t13.focusOffset), o3 = (function(e12, t14) {
              for (; ; ) {
                if (3 == e12.nodeType && t14 < e12.nodeValue.length) return e12;
                if (1 == e12.nodeType && t14 < e12.childNodes.length) {
                  if ("false" == e12.contentEditable) return null;
                  e12 = e12.childNodes[t14], t14 = 0;
                } else {
                  if (!e12.parentNode || ed(e12)) return null;
                  t14 = et(e12) + 1, e12 = e12.parentNode;
                }
              }
            })(t13.focusNode, t13.focusOffset);
            if (n4 && o3 && n4 != o3) {
              let t14 = o3.pmViewDesc, i3 = e11.domObserver.lastChangedTextNode;
              if (n4 == i3 || o3 == i3) return i3;
              if (!t14 || !t14.isText(o3.nodeValue)) return o3;
              if (e11.input.compositionNode == o3) {
                let e12 = n4.pmViewDesc;
                if (!(!e12 || !e12.isText(n4.nodeValue))) return o3;
              }
            }
            return n4 || o3;
          })(this)), (s2 || !this.docView.update(e10.doc, d2, h2, this)) && (this.docView.updateOuterDeco(d2), this.docView.destroy(), this.docView = e0(e10.doc, d2, h2, this.dom, this)), !t12 || this.trackWrites && this.dom.contains(this.trackWrites) || (a3 = true);
        }
        let c3 = this.input.mouseDown;
        a3 || !(c3 && this.domObserver.currentSelection.eq(this.domSelectionRange()) && (t11 = this.docView.domFromPos(this.state.selection.anchor, 0), n3 = this.domSelectionRange(), es(t11.node, t11.offset, n3.anchorNode, n3.anchorOffset)) && c3.delaySelUpdate()) ? ts(this, a3) : (tc(this, e10.selection), this.domObserver.setCurSelection()), this.domObserver.start();
      }
      this.updatePluginViews(r2), (null == (n2 = this.dragging) ? void 0 : n2.node) && !r2.doc.eq(e10.doc) && this.updateDraggedNode(this.dragging, r2), "reset" == c2 ? this.dom.scrollTop = 0 : "to selection" == c2 ? this.scrollToSelection() : f2 && (function({ refDOM: e11, refTop: t11, stack: n3 }) {
        let o3 = e11 ? e11.getBoundingClientRect().top : 0;
        eI(n3, 0 == o3 ? 0 : o3 - t11);
      })(f2);
    }
    scrollToSelection() {
      let e10 = this.domSelectionRange().focusNode;
      if (e10 && this.dom.contains(1 == e10.nodeType ? e10 : e10.parentNode)) if (this.someProp("handleScrollToSelection", (e11) => e11(this))) ;
      else if (this.state.selection instanceof q) {
        let t10 = this.docView.domAfterPos(this.state.selection.from);
        1 == t10.nodeType && eP(this, t10.getBoundingClientRect(), e10);
      } else eP(this, this.coordsAtPos(this.state.selection.head, 1), e10);
    }
    destroyPluginViews() {
      let e10;
      for (; e10 = this.pluginViews.pop(); ) e10.destroy && e10.destroy();
    }
    updatePluginViews(e10) {
      if (e10 && e10.plugins == this.state.plugins && this.directPlugins == this.prevDirectPlugins) for (let t10 = 0; t10 < this.pluginViews.length; t10++) {
        let n2 = this.pluginViews[t10];
        n2.update && n2.update(this, e10);
      }
      else {
        this.prevDirectPlugins = this.directPlugins, this.destroyPluginViews();
        for (let e11 = 0; e11 < this.directPlugins.length; e11++) {
          let t10 = this.directPlugins[e11];
          t10.spec.view && this.pluginViews.push(t10.spec.view(this));
        }
        for (let e11 = 0; e11 < this.state.plugins.length; e11++) {
          let t10 = this.state.plugins[e11];
          t10.spec.view && this.pluginViews.push(t10.spec.view(this));
        }
      }
    }
    updateDraggedNode(e10, t10) {
      let n2 = e10.node, o2 = -1;
      if (n2.from < this.state.doc.content.size && this.state.doc.nodeAt(n2.from) == n2.node) o2 = n2.from;
      else {
        let e11 = n2.from + (this.state.doc.content.size - t10.doc.content.size);
        (e11 > 0 && e11 < this.state.doc.content.size && this.state.doc.nodeAt(e11)) == n2.node && (o2 = e11);
      }
      this.dragging = new t8(e10.slice, e10.move, o2 < 0 ? void 0 : q.create(this.state.doc, o2));
    }
    someProp(e10, t10) {
      let n2 = this._props && this._props[e10], o2;
      if (null != n2 && (o2 = t10 ? t10(n2) : n2)) return o2;
      for (let n3 = 0; n3 < this.directPlugins.length; n3++) {
        let i3 = this.directPlugins[n3].props[e10];
        if (null != i3 && (o2 = t10 ? t10(i3) : i3)) return o2;
      }
      let i2 = this.state.plugins;
      if (i2) for (let n3 = 0; n3 < i2.length; n3++) {
        let r2 = i2[n3].props[e10];
        if (null != r2 && (o2 = t10 ? t10(r2) : r2)) return o2;
      }
    }
    hasFocus() {
      if (eb) {
        let e10 = this.root.activeElement;
        if (e10 == this.dom) return true;
        if (!e10 || !this.dom.contains(e10)) return false;
        for (; e10 && this.dom != e10 && this.dom.contains(e10); ) {
          if ("false" == e10.contentEditable) return false;
          e10 = e10.parentElement;
        }
        return true;
      }
      return this.root.activeElement == this.dom;
    }
    focus() {
      this.domObserver.stop(), this.editable && (function(e10) {
        if (e10.setActive) return e10.setActive();
        if (eB) return e10.focus(eB);
        let t10 = eV(e10);
        e10.focus(null == eB ? { get preventScroll() {
          return eB = { preventScroll: true }, true;
        } } : void 0), eB || (eB = false, eI(t10, 0));
      })(this.dom), ts(this), this.domObserver.start();
    }
    get root() {
      let e10 = this._root;
      if (null == e10) {
        for (let e11 = this.dom.parentNode; e11; e11 = e11.parentNode) if (9 == e11.nodeType || 11 == e11.nodeType && e11.host) return e11.getSelection || (Object.getPrototypeOf(e11).getSelection = () => e11.ownerDocument.getSelection()), this._root = e11;
      }
      return e10 || document;
    }
    updateRoot() {
      this._root = null;
    }
    posAtCoords(e10) {
      return (function(e11, t10) {
        var n2;
        let o2, i2, r2 = e11.dom.ownerDocument, s2, l2 = 0, a2 = (function(e12, t11, n3) {
          if (e12.caretPositionFromPoint) try {
            let o3 = e12.caretPositionFromPoint(t11, n3);
            if (o3) return { node: o3.offsetNode, offset: Math.min(eh(o3.offsetNode), o3.offset) };
          } catch (e13) {
          }
          if (e12.caretRangeFromPoint) {
            let o3 = e12.caretRangeFromPoint(t11, n3);
            if (o3) return { node: o3.startContainer, offset: Math.min(eh(o3.startContainer), o3.startOffset) };
          }
        })(r2, t10.left, t10.top);
        a2 && ({ node: s2, offset: l2 } = a2);
        let h2 = (e11.root.elementFromPoint ? e11.root : r2).elementFromPoint(t10.left, t10.top);
        if (!h2 || !e11.dom.contains(1 != h2.nodeType ? h2.parentNode : h2)) {
          let n3 = e11.dom.getBoundingClientRect();
          if (!eF(t10, n3) || !(h2 = (function e12(t11, n4, o3) {
            let i3 = t11.childNodes.length;
            if (i3 && o3.top < o3.bottom) for (let r3 = Math.max(0, Math.min(i3 - 1, Math.floor(i3 * (n4.top - o3.top) / (o3.bottom - o3.top)) - 2)), s3 = r3; ; ) {
              let o4 = t11.childNodes[s3];
              if (1 == o4.nodeType) {
                let t12 = o4.getClientRects();
                for (let i4 = 0; i4 < t12.length; i4++) {
                  let r4 = t12[i4];
                  if (eF(n4, r4)) return e12(o4, n4, r4);
                }
              }
              if ((s3 = (s3 + 1) % i3) == r3) break;
            }
            return t11;
          })(e11.dom, t10, n3))) return null;
        }
        if (eM) for (let e12 = h2; s2 && e12; e12 = en(e12)) e12.draggable && (s2 = void 0);
        if (h2 = (o2 = (n2 = h2).parentNode) && /^li$/i.test(o2.nodeName) && t10.left < n2.getBoundingClientRect().left ? o2 : n2, s2) {
          let n3;
          if (ek && 1 == s2.nodeType && (l2 = Math.min(l2, s2.childNodes.length)) < s2.childNodes.length) {
            let e12 = s2.childNodes[l2], n4;
            "IMG" == e12.nodeName && (n4 = e12.getBoundingClientRect()).right <= t10.left && n4.bottom > t10.top && l2++;
          }
          eA && l2 && 1 == s2.nodeType && 1 == (n3 = s2.childNodes[l2 - 1]).nodeType && "false" == n3.contentEditable && n3.getBoundingClientRect().top >= t10.top && l2--, s2 == e11.dom && l2 == s2.childNodes.length - 1 && 1 == s2.lastChild.nodeType && t10.top > s2.lastChild.getBoundingClientRect().bottom ? i2 = e11.state.doc.content.size : (0 == l2 || 1 != s2.nodeType || "BR" != s2.childNodes[l2 - 1].nodeName) && (i2 = (function(e12, t11, n4, o3) {
            let i3 = -1;
            for (let n5 = t11, r3 = false; n5 != e12.dom; ) {
              let t12 = e12.docView.nearestDesc(n5, true), s3;
              if (!t12) return null;
              if (1 == t12.dom.nodeType && (t12.node.isBlock && t12.parent || !t12.contentDOM) && ((s3 = t12.dom.getBoundingClientRect()).width || s3.height) && (t12.node.isBlock && t12.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(t12.dom.nodeName) && (!r3 && s3.left > o3.left || s3.top > o3.top ? i3 = t12.posBefore : (!r3 && s3.right < o3.left || s3.bottom < o3.top) && (i3 = t12.posAfter), r3 = true), !t12.contentDOM && i3 < 0 && !t12.node.isText)) return (t12.node.isBlock ? o3.top < (s3.top + s3.bottom) / 2 : o3.left < (s3.left + s3.right) / 2) ? t12.posBefore : t12.posAfter;
              n5 = t12.dom.parentNode;
            }
            return i3 > -1 ? i3 : e12.docView.posFromDOM(t11, n4, -1);
          })(e11, s2, l2, t10));
        }
        null == i2 && (i2 = (function(e12, t11, n3) {
          let { node: o3, offset: i3 } = (function e13(t12, n4) {
            let o4, i4, r4, s3 = 2e8, l3, a3 = 0, h3 = n4.top, d3 = n4.top;
            for (let e14 = t12.firstChild, c2 = 0; e14; e14 = e14.nextSibling, c2++) {
              let t13;
              if (1 == e14.nodeType) t13 = e14.getClientRects();
              else {
                if (3 != e14.nodeType) continue;
                t13 = ei(e14).getClientRects();
              }
              for (let p2 = 0; p2 < t13.length; p2++) {
                let f2 = t13[p2];
                if (f2.top <= h3 && f2.bottom >= d3) {
                  h3 = Math.max(f2.bottom, h3), d3 = Math.min(f2.top, d3);
                  let t14 = f2.left > n4.left ? f2.left - n4.left : f2.right < n4.left ? n4.left - f2.right : 0;
                  if (t14 < s3) {
                    r4 = e14, s3 = t14, l3 = t14 && 3 == r4.nodeType ? { left: f2.right < n4.left ? f2.right : f2.left, top: n4.top } : n4, 1 == e14.nodeType && t14 && (a3 = c2 + +(n4.left >= (f2.left + f2.right) / 2));
                    continue;
                  }
                } else f2.top > n4.top && !o4 && f2.left <= n4.left && f2.right >= n4.left && (o4 = e14, i4 = { left: Math.max(f2.left, Math.min(f2.right, n4.left)), top: f2.top });
                !r4 && (n4.left >= f2.right && n4.top >= f2.top || n4.left >= f2.left && n4.top >= f2.bottom) && (a3 = c2 + 1);
              }
            }
            return (!r4 && o4 && (r4 = o4, l3 = i4, s3 = 0), r4 && 3 == r4.nodeType) ? (function(e14, t13) {
              let n5 = e14.nodeValue.length, o5 = document.createRange(), i5;
              for (let r5 = 0; r5 < n5; r5++) {
                o5.setEnd(e14, r5 + 1), o5.setStart(e14, r5);
                let n6 = e$(o5, 1);
                if (n6.top != n6.bottom && eF(t13, n6)) {
                  i5 = { node: e14, offset: r5 + +(t13.left >= (n6.left + n6.right) / 2) };
                  break;
                }
              }
              return o5.detach(), i5 || { node: e14, offset: 0 };
            })(r4, l3) : !r4 || s3 && 1 == r4.nodeType ? { node: t12, offset: a3 } : e13(r4, l3);
          })(t11, n3), r3 = -1;
          if (1 == o3.nodeType && !o3.firstChild) {
            let e13 = o3.getBoundingClientRect();
            r3 = e13.left != e13.right && n3.left > (e13.left + e13.right) / 2 ? 1 : -1;
          }
          return e12.docView.posFromDOM(o3, i3, r3);
        })(e11, h2, t10));
        let d2 = e11.docView.nearestDesc(h2, true);
        return { pos: i2, inside: d2 ? d2.posAtStart - d2.border : -1 };
      })(this, e10);
    }
    coordsAtPos(e10, t10 = 1) {
      return eJ(this, e10, t10);
    }
    domAtPos(e10, t10 = 0) {
      return this.docView.domFromPos(e10, t10);
    }
    nodeDOM(e10) {
      let t10 = this.docView.descAt(e10);
      return t10 ? t10.nodeDOM : null;
    }
    posAtDOM(e10, t10, n2 = -1) {
      let o2 = this.docView.posFromDOM(e10, t10, n2);
      if (null == o2) throw RangeError("DOM position not inside the editor");
      return o2;
    }
    endOfTextblock(e10, t10) {
      return (function(e11, t11, n2) {
        let o2, i2;
        return ej == t11 && eH == n2 ? eU : (ej = t11, eH = n2, eU = "up" == n2 || "down" == n2 ? (o2 = t11.selection, i2 = "up" == n2 ? o2.$from : o2.$to, e_(e11, t11, () => {
          let { node: t12 } = e11.docView.domFromPos(i2.pos, "up" == n2 ? -1 : 1);
          for (; ; ) {
            let n3 = e11.docView.nearestDesc(t12, true);
            if (!n3) break;
            if (n3.node.isBlock) {
              t12 = n3.contentDOM || n3.dom;
              break;
            }
            t12 = n3.dom.parentNode;
          }
          let o3 = eJ(e11, i2.pos, 1);
          for (let e12 = t12.firstChild; e12; e12 = e12.nextSibling) {
            let t13;
            if (1 == e12.nodeType) t13 = e12.getClientRects();
            else {
              if (3 != e12.nodeType) continue;
              t13 = ei(e12, 0, e12.nodeValue.length).getClientRects();
            }
            for (let e13 = 0; e13 < t13.length; e13++) {
              let i3 = t13[e13];
              if (i3.bottom > i3.top + 1 && ("up" == n2 ? o3.top - i3.top > (i3.bottom - o3.top) * 2 : i3.bottom - o3.bottom > (o3.bottom - i3.top) * 2)) return false;
            }
          }
          return true;
        })) : (function(e12, t12, n3) {
          let { $head: o3 } = t12.selection;
          if (!o3.parent.isTextblock) return false;
          let i3 = o3.parentOffset, r2 = i3 == o3.parent.content.size, s2 = e12.domSelection();
          return s2 ? eK.test(o3.parent.textContent) && s2.modify ? e_(e12, t12, () => {
            let { focusNode: t13, focusOffset: i4, anchorNode: r3, anchorOffset: l2 } = e12.domSelectionRange(), a2 = s2.caretBidiLevel;
            s2.modify("move", n3, "character");
            let h2 = o3.depth ? e12.docView.domAfterPos(o3.before()) : e12.dom, { focusNode: d2, focusOffset: c2 } = e12.domSelectionRange(), p2 = d2 && !h2.contains(1 == d2.nodeType ? d2 : d2.parentNode) || t13 == d2 && i4 == c2;
            try {
              s2.collapse(r3, l2), t13 && (t13 != r3 || i4 != l2) && s2.extend && s2.extend(t13, i4);
            } catch (e13) {
            }
            return null != a2 && (s2.caretBidiLevel = a2), p2;
          }) : "left" == n3 || "backward" == n3 ? !i3 : r2 : o3.pos == o3.start() || o3.pos == o3.end();
        })(e11, t11, n2));
      })(this, t10 || this.state, e10);
    }
    pasteHTML(e10, t10) {
      return t5(this, "", e10, false, t10 || new ClipboardEvent("paste"));
    }
    pasteText(e10, t10) {
      return t5(this, e10, null, true, t10 || new ClipboardEvent("paste"));
    }
    serializeForClipboard(e10) {
      return tx(this, e10);
    }
    destroy() {
      if (this.docView) {
        for (let e10 in this.input.mouseDown && this.input.mouseDown.done(), this.domObserver.stop(), this.input.eventHandlers) this.dom.removeEventListener(e10, this.input.eventHandlers[e10]);
        clearTimeout(this.input.composingTimeout), clearTimeout(this.input.lastIOSEnterFallbackTimeout), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], ng(this), this), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, er();
      }
    }
    get isDestroyed() {
      return null == this.docView;
    }
    dispatchEvent(e10) {
      !tW(this, e10) && tF[e10.type] && (this.editable || !(e10.type in tz)) && tF[e10.type](this, e10);
    }
    domSelectionRange() {
      let e10 = this.domSelection();
      return e10 ? eM && 11 === this.root.nodeType && (function(e11) {
        let t10 = e11.activeElement;
        for (; t10 && t10.shadowRoot; ) t10 = t10.shadowRoot.activeElement;
        return t10;
      })(this.dom.ownerDocument) == this.dom && (function(e11, t10) {
        let n2;
        if (t10.getComposedRanges) {
          let n3 = t10.getComposedRanges(e11.root)[0];
          if (n3) return nN(e11, n3);
        }
        function o2(e12) {
          e12.preventDefault(), e12.stopImmediatePropagation(), n2 = e12.getTargetRanges()[0];
        }
        return e11.dom.addEventListener("beforeinput", o2, true), document.execCommand("indent"), e11.dom.removeEventListener("beforeinput", o2, true), n2 ? nN(e11, n2) : null;
      })(this, e10) || e10 : { focusNode: null, focusOffset: 0, anchorNode: null, anchorOffset: 0 };
    }
    domSelection() {
      return this.root.getSelection();
    }
  }
  function nx(e10) {
    let t10 = /* @__PURE__ */ Object.create(null);
    return t10.class = "ProseMirror", t10.contenteditable = String(e10.editable), e10.someProp("attributes", (n2) => {
      if ("function" == typeof n2 && (n2 = n2(e10.state)), n2) for (let e11 in n2) "class" == e11 ? t10.class += " " + n2[e11] : "style" == e11 ? t10.style = (t10.style ? t10.style + ";" : "") + n2[e11] : t10[e11] || "contenteditable" == e11 || "nodeName" == e11 || (t10[e11] = String(n2[e11]));
    }), t10.translate || (t10.translate = "no"), [no.node(0, e10.state.doc.content.size, t10)];
  }
  function nT(e10) {
    if (e10.markCursor) {
      let t10 = document.createElement("img");
      t10.className = "ProseMirror-separator", t10.setAttribute("mark-placeholder", "true"), t10.setAttribute("alt", ""), e10.cursorWrapper = { dom: t10, deco: no.widget(e10.state.selection.from, t10, { raw: true, marks: e10.markCursor }) };
    } else e10.cursorWrapper = null;
  }
  function nA(e10) {
    return !e10.someProp("editable", (t10) => false === t10(e10.state));
  }
  function nE(e10) {
    let t10 = /* @__PURE__ */ Object.create(null);
    function n2(e11) {
      for (let n3 in e11) Object.prototype.hasOwnProperty.call(t10, n3) || (t10[n3] = e11[n3]);
    }
    return e10.someProp("nodeViews", n2), e10.someProp("markViews", n2), t10;
  }
  function nR(e10) {
    if (e10.spec.state || e10.spec.filterTransaction || e10.spec.appendTransaction) throw RangeError("Plugins passed directly to the view must not have a state component");
  }
  nO.prototype.dispatch = function(e10) {
    let t10 = this._props.dispatchTransaction;
    t10 ? t10.call(this, e10) : this.updateState(this.state.apply(e10));
  }, e.s(["G", 0, no, "q", 0, ns, "j", 0, nO], 615505);
}]);
