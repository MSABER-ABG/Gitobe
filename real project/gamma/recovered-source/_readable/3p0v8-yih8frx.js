;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "2cb4034a-3a28-4327-26e0-0483146e778a");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 311873, 646687, (t) => {
  "use strict";
  t.s(["$", 0, () => /* @__PURE__ */ new Set(), "f", 0, (t2) => new Set(t2)], 646687);
  let e = Array.from, r = (t2, e2) => {
    for (let r2 = 0; r2 < t2.length; r2++) if (!e2(t2[r2], r2, t2)) return false;
    return true;
  }, n = Array.isArray;
  t.s(["T", 0, (t2, e2) => {
    for (let r2 = 0; r2 < e2.length; r2++) t2.push(e2[r2]);
  }, "u", 0, (t2, e2) => t2.length === e2.length && r(t2, (t3, r2) => t3 === e2[r2]), "M", 0, r, "f", 0, e, "o", 0, n, "z", 0, (t2) => t2[t2.length - 1], "v", 0, (t2, e2) => {
    let r2 = Array(t2.length);
    for (let n2 = 0; n2 < t2.length; n2++) r2[n2] = e2(t2[n2], n2, t2);
    return r2;
  }, "w", 0, (t2, e2) => {
    for (let r2 = 0; r2 < t2.length; r2++) if (e2(t2[r2], r2, t2)) return true;
    return false;
  }, "I", 0, (t2, e2) => {
    let r2 = Array(t2);
    for (let n2 = 0; n2 < t2; n2++) r2[n2] = e2(n2, r2);
    return r2;
  }], 311873);
}, 897297, (t) => {
  "use strict";
  t.s(["U", 0, 1, "c", 0, 2, "a", 0, 4, "I", 0, 8, "C", 0, 32, "Q", 0, 64, "W", 0, 128, "b", 0, 2097151, "E", 0, 2147483647, "J", 0, 4294967295, "X", 0, 31, "n", 0, 63, "F", 0, 127, "v", 0, 255]);
}, 478656, (t) => {
  "use strict";
  var e = t.i(221168), r = t.i(283785), n = t.i(722006);
  t.i(311873), t.i(211753), t.i(7990), t.i(476696);
  let i = (t2) => new Uint8Array(t2), s = n.F ? (t2) => {
    let e2 = "";
    for (let n2 = 0; n2 < t2.byteLength; n2++) e2 += r.f(t2[n2]);
    return btoa(e2);
  } : (t2) => e.Buffer.from(t2.buffer, t2.byteOffset, t2.byteLength).toString("base64"), l = n.F ? (t2) => {
    let e2 = atob(t2), r2 = i(e2.length);
    for (let t3 = 0; t3 < e2.length; t3++) r2[t3] = e2.charCodeAt(t3);
    return r2;
  } : (t2) => {
    let r2, n2 = e.Buffer.from(t2, "base64");
    return r2 = n2.buffer, new Uint8Array(r2, n2.byteOffset, n2.byteLength);
  };
  t.s(["Z", 0, (t2) => {
    let e2 = i(t2.byteLength);
    return e2.set(t2), e2;
  }, "a", 0, i, "T", 0, l, "M", 0, s]);
}, 434500, 489230, (t) => {
  "use strict";
  t.s(["f", 0, (t2) => void 0 === t2 ? null : t2], 434500);
  let e = new class {
    constructor() {
      this.map = /* @__PURE__ */ new Map();
    }
    setItem(t2, e2) {
      this.map.set(t2, e2);
    }
    getItem(t2) {
      return this.map.get(t2);
    }
  }();
  try {
    "u" > typeof localStorage && localStorage && (e = localStorage);
  } catch (t2) {
  }
  let r = e;
  t.s(["f", 0, r], 489230);
}, 476696, (t) => {
  "use strict";
  var e = t.i(897297), r = t.i(211753), n = t.i(485039), i = t.i(283785), s = t.i(523106);
  t.i(7990);
  let l = s.$("Unexpected end of array"), o = s.$("Integer out of Range");
  class c {
    constructor(t2) {
      this.arr = t2, this.pos = 0;
    }
  }
  let h = (t2) => t2.pos !== t2.arr.length, a = (t2) => {
    var e2;
    let r2;
    return e2 = d(t2), r2 = new Uint8Array(t2.arr.buffer, t2.pos + t2.arr.byteOffset, e2), t2.pos += e2, r2;
  }, u = (t2) => t2.arr[t2.pos++], d = (t2) => {
    let r2 = 0, i2 = 1, s2 = t2.arr.length;
    for (; t2.pos < s2; ) {
      let s3 = t2.arr[t2.pos++];
      if (r2 += (s3 & e.F) * i2, i2 *= 128, s3 < e.W) return r2;
      if (r2 > n.d) throw o;
    }
    throw l;
  }, g = (t2) => {
    let r2 = t2.arr[t2.pos++], i2 = r2 & e.n, s2 = 64, c2 = (r2 & e.Q) > 0 ? -1 : 1;
    if ((r2 & e.W) == 0) return c2 * i2;
    let h2 = t2.arr.length;
    for (; t2.pos < h2; ) {
      if (i2 += ((r2 = t2.arr[t2.pos++]) & e.F) * s2, s2 *= 128, r2 < e.W) return c2 * i2;
      if (i2 > n.d) throw o;
    }
    throw l;
  }, f = i.j ? (t2) => i.j.decode(a(t2)) : (t2) => {
    let e2 = d(t2);
    if (0 === e2) return "";
    {
      let r2 = String.fromCodePoint(u(t2));
      if (--e2 < 100) for (; e2--; ) r2 += String.fromCodePoint(u(t2));
      else for (; e2 > 0; ) {
        let n2 = e2 < 1e4 ? e2 : 1e4, i2 = t2.arr.subarray(t2.pos, t2.pos + n2);
        t2.pos += n2, r2 += String.fromCodePoint.apply(null, i2), e2 -= n2;
      }
      return decodeURIComponent(escape(r2));
    }
  }, p = (t2, e2) => {
    let r2 = new DataView(t2.arr.buffer, t2.arr.byteOffset + t2.pos, e2);
    return t2.pos += e2, r2;
  }, w = [(t2) => void 0, (t2) => null, g, (t2) => p(t2, 4).getFloat32(0, false), (t2) => p(t2, 8).getFloat64(0, false), (t2) => p(t2, 8).getBigInt64(0, false), (t2) => false, (t2) => true, f, (t2) => {
    let e2 = d(t2), r2 = {};
    for (let n2 = 0; n2 < e2; n2++) r2[f(t2)] = m(t2);
    return r2;
  }, (t2) => {
    let e2 = d(t2), r2 = [];
    for (let n2 = 0; n2 < e2; n2++) r2.push(m(t2));
    return r2;
  }, a], m = (t2) => w[127 - u(t2)](t2);
  class k extends c {
    constructor(t2) {
      super(t2), this.s = 0, this.count = 0;
    }
    read() {
      if (0 === this.count) {
        this.s = g(this);
        let t2 = r.M(this.s);
        this.count = 1, t2 && (this.s = -this.s, this.count = d(this) + 2);
      }
      return this.count--, this.s;
    }
  }
  t.s(["A", 0, class extends c {
    constructor(t2) {
      super(t2), this.s = 0, this.count = 0, this.diff = 0;
    }
    read() {
      if (0 === this.count) {
        let t2 = g(this);
        this.diff = r.w(t2 / 2), this.count = 1, 1 & t2 && (this.count = d(this) + 2);
      }
      return this.s += this.diff, this.count--, this.s;
    }
  }, "g", 0, class extends c {
    constructor(t2, e2) {
      super(t2), this.reader = e2, this.s = null, this.count = 0;
    }
    read() {
      return 0 === this.count && (this.s = this.reader(this), h(this) ? this.count = d(this) + 1 : this.count = -1), this.count--, this.s;
    }
  }, "h", 0, class {
    constructor(t2) {
      this.decoder = new k(t2), this.str = f(this.decoder), this.spos = 0;
    }
    read() {
      let t2 = this.spos + this.decoder.read(), e2 = this.str.slice(this.spos, t2);
      return this.spos = t2, e2;
    }
  }, "I", 0, k, "i", 0, (t2) => new c(t2), "D", 0, h, "L", 0, m, "f", 0, u, "b", 0, g, "V", 0, f, "W", 0, d, "K", 0, a]);
}, 604837, (t) => {
  "use strict";
  let e, r, n;
  var i = t.i(958174), s = t.i(736478), l = t.i(969689), o = t.i(311873), c = t.i(523106), h = t.i(722006), a = t.i(355176), u = t.i(154359), d = t.i(283785);
  t.i(897297);
  var g = t.i(211753), f = t.i(607196);
  t.i(478656), f.f;
  let p = (t2) => t2.next() >= 0.5, w = (t2, e2, r2) => g.w(t2.next() * (r2 + 1 - e2) + e2), m = (t2, e2, r2) => g.w(t2.next() * (r2 + 1 - e2) + e2), k = (t2) => (0, d.f)(m(t2, 97, 122)), y = (t2, e2) => e2[m(t2, 0, e2.length - 1)];
  var b = t.i(485039);
  let _ = /* @__PURE__ */ Symbol("0schema");
  class S {
    constructor() {
      this._rerrs = [];
    }
    extend(t2, e2, r2, n2 = null) {
      this._rerrs.push({ path: t2, expected: e2, has: r2, message: n2 });
    }
    toString() {
      let t2 = [];
      for (let e2 = this._rerrs.length - 1; e2 > 0; e2--) {
        let r2 = this._rerrs[e2];
        t2.push(d.X(" ", (this._rerrs.length - e2) * 2) + `${null != r2.path ? `[${r2.path}] ` : ""}${r2.has} doesn't match ${r2.expected}. ${r2.message}`);
      }
      return t2.join("\n");
    }
  }
  let E = (t2, e2) => t2 === e2 || null != t2 && null != e2 && t2.constructor === e2.constructor && (t2[a.N] ? a.m(t2, e2) : o.o(t2) ? o.M(t2, (t3) => o.w(e2, (e3) => E(t3, e3))) : !!l.C(t2) && l.M(t2, (t3, r2) => E(t3, e2[r2])));
  class C {
    static _dilutes = false;
    extends(t2) {
      let [e2, r2] = [this.shape, t2.shape];
      return this.constructor._dilutes && ([r2, e2] = [e2, r2]), E(e2, r2);
    }
    equals(t2) {
      return this.constructor === t2.constructor && u.g(this.shape, t2.shape);
    }
    [_]() {
      return true;
    }
    [a.N](t2) {
      return this.equals(t2);
    }
    validate(t2) {
      return this.check(t2);
    }
    check(t2, e2) {
      c.n();
    }
    get nullable() {
      return tt(this, tp);
    }
    get optional() {
      return new L(this);
    }
    cast(t2) {
      return ty(t2, this), t2;
    }
    expect(t2) {
      return ty(t2, this), t2;
    }
  }
  class v extends C {
    constructor(t2, e2) {
      super(), this.shape = t2, this._c = e2;
    }
    check(t2, e2) {
      let r2 = t2?.constructor === this.shape && (null == this._c || this._c(t2));
      return r2 || e2?.extend(null, this.shape.name, t2?.constructor.name, t2?.constructor !== this.shape ? "Constructor match failed" : "Check failed"), r2;
    }
  }
  let D = (t2, e2 = null) => new v(t2, e2);
  D(v);
  class A extends C {
    constructor(t2) {
      super(), this.shape = t2;
    }
    check(t2, e2) {
      let r2 = this.shape(t2);
      return r2 || e2?.extend(null, "custom prop", t2?.constructor.name, "failed to check custom prop"), r2;
    }
  }
  let x = (t2) => new A(t2);
  D(A);
  class I extends C {
    constructor(t2) {
      super(), this.shape = t2;
    }
    check(t2, e2) {
      let r2 = this.shape.some((e3) => e3 === t2);
      return r2 || e2?.extend(null, this.shape.join(" | "), t2.toString()), r2;
    }
  }
  let M = (...t2) => new I(t2), U = D(I), O = RegExp.escape || ((t2) => t2.replace(/[().|&,$^[\]]/g, (t3) => "\\" + t3)), T = (t2) => ta.check(t2) ? [O(t2)] : U.check(t2) ? t2.shape.map((t3) => t3 + "") : th.check(t2) ? ["[+-]?\\d+.?\\d*"] : tu.check(t2) ? [".*"] : te.check(t2) ? t2.shape.map(T).flat(1) : void c.e();
  D(class extends C {
    constructor(t2) {
      super(), this.shape = t2, this._r = RegExp("^" + t2.map(T).map((t3) => `(${t3.join("|")})`).join("") + "$");
    }
    check(t2, e2) {
      let r2 = null != this._r.exec(t2);
      return r2 || e2?.extend(null, this._r.toString(), t2.toString(), "String doesn't match string template."), r2;
    }
  });
  let N = /* @__PURE__ */ Symbol("optional");
  class L extends C {
    constructor(t2) {
      super(), this.shape = t2;
    }
    check(t2, e2) {
      let r2 = void 0 === t2 || this.shape.check(t2);
      return r2 || e2?.extend(null, "undefined (optional)", "()"), r2;
    }
    get [N]() {
      return true;
    }
  }
  let $ = D(L);
  class R extends C {
    check(t2, e2) {
      return e2?.extend(null, "never", typeof t2), false;
    }
  }
  new R(), D(R);
  class W extends C {
    constructor(t2, e2 = false) {
      super(), this.shape = t2, this._isPartial = e2;
    }
    static _dilutes = true;
    get partial() {
      return new W(this.shape, true);
    }
    check(t2, e2) {
      return null == t2 ? (e2?.extend(null, "object", "null"), false) : l.M(this.shape, (r2, n2) => {
        let i2 = this._isPartial && !l.X(t2, n2) || r2.check(t2[n2], e2);
        return i2 || e2?.extend(n2.toString(), r2.toString(), typeof t2[n2], "Object property does not match"), i2;
      });
    }
  }
  let F = D(W), V = x((t2) => null != t2 && (t2.constructor === Object || null == t2.constructor));
  class z extends C {
    constructor(t2, e2) {
      super(), this.shape = { keys: t2, values: e2 };
    }
    check(t2, e2) {
      return null != t2 && l.M(t2, (r2, n2) => {
        let i2 = this.shape.keys.check(n2, e2);
        return i2 || e2?.extend(n2 + "", "Record", typeof t2, i2 ? "Key doesn't match schema" : "Value doesn't match value"), i2 && this.shape.values.check(r2, e2);
      });
    }
  }
  let j = (t2, e2) => new z(t2, e2), P = D(z);
  class Z extends C {
    constructor(t2) {
      super(), this.shape = t2;
    }
    check(t2, e2) {
      return null != t2 && l.M(this.shape, (r2, n2) => {
        let i2 = r2.check(t2[n2], e2);
        return i2 || e2?.extend(n2.toString(), "Tuple", typeof r2), i2;
      });
    }
  }
  D(Z);
  class J extends C {
    constructor(t2) {
      super(), this.shape = 1 === t2.length ? t2[0] : new q(t2);
    }
    check(t2, e2) {
      let r2 = o.o(t2) && o.M(t2, (t3) => this.shape.check(t3));
      return r2 || e2?.extend(null, "Array", ""), r2;
    }
  }
  let B = (...t2) => new J(t2), K = D(J), X = x((t2) => o.o(t2));
  class H extends C {
    constructor(t2, e2) {
      super(), this.shape = t2, this._c = e2;
    }
    check(t2, e2) {
      let r2 = t2 instanceof this.shape && (null == this._c || this._c(t2));
      return r2 || e2?.extend(null, this.shape.name, t2?.constructor.name), r2;
    }
  }
  D(H);
  let G = ((t2, e2 = null) => new H(t2, e2))(C), Q = D(class extends C {
    constructor(t2) {
      super(), this.len = t2.length - 1, this.args = ((...t3) => new Z(t3))(...t2.slice(-1)), this.res = t2[this.len];
    }
    check(t2, e2) {
      let r2 = t2.constructor === Function && t2.length <= this.len;
      return r2 || e2?.extend(null, "function", typeof t2), r2;
    }
  }), Y = x((t2) => "function" == typeof t2);
  D(class extends C {
    constructor(t2) {
      super(), this.shape = t2;
    }
    check(t2, e2) {
      let r2 = o.M(this.shape, (r3) => r3.check(t2, e2));
      return r2 || e2?.extend(null, "Intersectinon", typeof t2), r2;
    }
  }, (t2) => t2.shape.length > 0);
  class q extends C {
    static _dilutes = true;
    constructor(t2) {
      super(), this.shape = t2;
    }
    check(t2, e2) {
      let r2 = o.w(this.shape, (r3) => r3.check(t2, e2));
      return e2?.extend(null, "Union", typeof t2), r2;
    }
  }
  let tt = (...t2) => t2.findIndex((t3) => te.check(t3)) >= 0 ? tt(...t2.map((t3) => tk(t3)).map((t3) => te.check(t3) ? t3.shape : [t3]).flat(1)) : 1 === t2.length ? t2[0] : new q(t2), te = D(q), tr = () => true, tn = x(tr), ti = D(A, (t2) => t2.shape === tr), ts = x((t2) => "bigint" == typeof t2), tl = x((t2) => t2 === ts), to = x((t2) => "symbol" == typeof t2);
  x((t2) => t2 === to);
  let tc = x((t2) => "number" == typeof t2), th = x((t2) => t2 === tc), ta = x((t2) => "string" == typeof t2), tu = x((t2) => t2 === ta), td = x((t2) => "boolean" == typeof t2), tg = x((t2) => t2 === td), tf = M(void 0);
  D(I, (t2) => 1 === t2.shape.length && void 0 === t2.shape[0]), M(void 0);
  let tp = M(null), tw = D(I, (t2) => 1 === t2.shape.length && null === t2.shape[0]);
  D(Uint8Array), D(v, (t2) => t2.shape === Uint8Array);
  let tm = tt(tc, ta, tp, tf, ts, td, to);
  e = B(tn), r = j(ta, tn), n = tt(tc, ta, tp, td, e, r), e.shape = n, r.shape.values = n;
  let tk = (t2) => {
    if (G.check(t2)) return t2;
    if (V.check(t2)) {
      let e2 = {};
      for (let r2 in t2) e2[r2] = tk(t2[r2]);
      return new W(e2);
    }
    if (X.check(t2)) return tt(...t2.map(tk));
    if (tm.check(t2)) return M(t2);
    if (Y.check(t2)) return D(t2);
    c.e();
  }, ty = h.N ? () => {
  } : (t2, e2) => {
    let r2 = new S();
    if (!e2.check(t2, r2)) throw c.$(`Expected value to be of type ${e2.constructor.name}.
${r2.toString()}`);
  }, tb = new class t {
    constructor(t2) {
      this.patterns = [], this.$state = t2;
    }
    if(t2, e2) {
      return this.patterns.push({ if: tk(t2), h: e2 }), this;
    }
    else(t2) {
      return this.if(tn, t2);
    }
    done() {
      return (t2, e2) => {
        for (let r2 = 0; r2 < this.patterns.length; r2++) {
          let n2 = this.patterns[r2];
          if (n2.if.check(t2)) return n2.h(t2, e2);
        }
        throw c.$("Unhandled pattern");
      };
    }
  }(tn).if(th, (t2, e2) => w(e2, b.F, b.d)).if(tu, (t2, e2) => ((t3, e3 = 0, r2 = 20) => {
    let n2 = m(t3, e3, r2), i2 = "";
    for (let e4 = 0; e4 < n2; e4++) i2 += k(t3);
    return i2;
  })(e2)).if(tg, (t2, e2) => p(e2)).if(tl, (t2, e2) => BigInt(w(e2, b.F, b.d))).if(te, (t2, e2) => t_(e2, y(e2, t2.shape))).if(F, (t2, e2) => {
    let r2 = {};
    for (let n2 in t2.shape) {
      let i2 = t2.shape[n2];
      if ($.check(i2)) {
        if (p(e2)) continue;
        i2 = i2.shape;
      }
      r2[n2] = tb(i2, e2);
    }
    return r2;
  }).if(K, (t2, e2) => {
    let r2 = [], n2 = m(e2, 0, 42);
    for (let i2 = 0; i2 < n2; i2++) r2.push(t_(e2, t2.shape));
    return r2;
  }).if(U, (t2, e2) => y(e2, t2.shape)).if(tw, (t2, e2) => null).if(Q, (t2, e2) => {
    let r2 = t_(e2, t2.res);
    return () => r2;
  }).if(ti, (t2, e2) => t_(e2, y(e2, [tc, ta, tp, tf, ts, td, B(tc), j(tt("a", "b", "c"), tc)]))).if(P, (t2, e2) => {
    let r2 = {}, n2 = w(e2, 0, 3);
    for (let i2 = 0; i2 < n2; i2++) {
      let n3 = t_(e2, t2.shape.keys), i3 = t_(e2, t2.shape.values);
      r2[n3] = i3;
    }
    return r2;
  }).done(), t_ = (t2, e2) => tb(tk(e2), t2), tS = "u" > typeof document ? document : {};
  x((t2) => t2.nodeType === tx), "u" > typeof DOMParser && new DOMParser();
  let tE = (t2, e2) => (tC(t2, ((t3) => {
    let e3 = tS.createDocumentFragment();
    for (let r2 = 0; r2 < t3.length; r2++) tC(e3, t3[r2]);
    return e3;
  })(e2)), t2);
  x((t2) => t2.nodeType === tv), x((t2) => t2.nodeType === tD);
  let tC = (t2, e2) => t2.appendChild(e2), tv = tS.ELEMENT_NODE, tD = tS.TEXT_NODE;
  tS.CDATA_SECTION_NODE, tS.COMMENT_NODE;
  let tA = tS.DOCUMENT_NODE;
  tS.DOCUMENT_TYPE_NODE;
  let tx = tS.DOCUMENT_FRAGMENT_NODE;
  x((t2) => t2.nodeType === tA), t.s(["W", 0, (t2, e2, r2) => t2.addEventListener(e2, r2), "z", 0, tE, "M", 0, tS, "n", 0, (t2, e2 = [], r2 = []) => {
    var n2;
    return tE((n2 = tS.createElement(t2), i.J(e2, (t3, e3) => {
      false === e3 ? n2.removeAttribute(t3) : true === e3 ? n2.setAttribute(t3, "") : n2.setAttribute(t3, e3);
    }), n2), r2);
  }, "k", 0, (t2) => s.v(t2, (t3, e2) => `${e2}:${t3};`).join(""), "o", 0, (t2) => tS.createTextNode(t2)], 604837);
}, 7990, (t) => {
  "use strict";
  var e = t.i(211753), r = t.i(485039), n = t.i(897297), i = t.i(283785), s = t.i(311873);
  class l {
    constructor() {
      this.cpos = 0, this.cbuf = new Uint8Array(100), this.bufs = [];
    }
  }
  let o = () => new l(), c = (t2) => {
    let e2 = new Uint8Array(((t3) => {
      let e3 = t3.cpos;
      for (let r3 = 0; r3 < t3.bufs.length; r3++) e3 += t3.bufs[r3].length;
      return e3;
    })(t2)), r2 = 0;
    for (let n2 = 0; n2 < t2.bufs.length; n2++) {
      let i2 = t2.bufs[n2];
      e2.set(i2, r2), r2 += i2.length;
    }
    return e2.set(new Uint8Array(t2.cbuf.buffer, 0, t2.cpos), r2), e2;
  }, h = (t2, e2) => {
    let r2 = t2.cbuf.length;
    t2.cpos === r2 && (t2.bufs.push(t2.cbuf), t2.cbuf = new Uint8Array(2 * r2), t2.cpos = 0), t2.cbuf[t2.cpos++] = e2;
  }, a = (t2, r2) => {
    for (; r2 > n.F; ) h(t2, n.W | n.F & r2), r2 = e.w(r2 / 128);
    h(t2, n.F & r2);
  }, u = (t2, r2) => {
    let i2 = e.M(r2);
    for (i2 && (r2 = -r2), h(t2, (r2 > n.n ? n.W : 0) | (i2 ? n.Q : 0) | n.n & r2), r2 = e.w(r2 / 64); r2 > 0; ) h(t2, (r2 > n.F ? n.W : 0) | n.F & r2), r2 = e.w(r2 / 128);
  }, d = new Uint8Array(3e4), g = d.length / 3, f = i.Q && i.Q.encodeInto ? (t2, e2) => {
    if (e2.length < g) {
      let r2 = i.Q.encodeInto(e2, d).written || 0;
      a(t2, r2);
      for (let e3 = 0; e3 < r2; e3++) h(t2, d[e3]);
    } else w(t2, i.A(e2));
  } : (t2, e2) => {
    let r2 = unescape(encodeURIComponent(e2)), n2 = r2.length;
    a(t2, n2);
    for (let e3 = 0; e3 < n2; e3++) h(t2, r2.codePointAt(e3));
  }, p = (t2, r2) => {
    let n2 = t2.cbuf.length, i2 = t2.cpos, s2 = e.t(n2 - i2, r2.length), l2 = r2.length - s2;
    t2.cbuf.set(r2.subarray(0, s2), i2), t2.cpos += s2, l2 > 0 && (t2.bufs.push(t2.cbuf), t2.cbuf = new Uint8Array(e.y(2 * n2, l2)), t2.cbuf.set(r2.subarray(s2)), t2.cpos = l2);
  }, w = (t2, e2) => {
    a(t2, e2.byteLength), p(t2, e2);
  }, m = (t2, r2) => {
    let n2;
    (n2 = t2.cbuf.length) - t2.cpos < r2 && (t2.bufs.push(new Uint8Array(t2.cbuf.buffer, 0, t2.cpos)), t2.cbuf = new Uint8Array(2 * e.y(n2, r2)), t2.cpos = 0);
    let i2 = new DataView(t2.cbuf.buffer, t2.cpos, r2);
    return t2.cpos += r2, i2;
  }, k = new DataView(new ArrayBuffer(4)), y = (t2, i2) => {
    switch (typeof i2) {
      case "string":
        h(t2, 119), f(t2, i2);
        break;
      case "number":
        if (r.C(i2) && e.h(i2) <= n.E) h(t2, 125), u(t2, i2);
        else if (k.setFloat32(0, i2), k.getFloat32(0) === i2) h(t2, 124), m(t2, 4).setFloat32(0, i2, false);
        else h(t2, 123), m(t2, 8).setFloat64(0, i2, false);
        break;
      case "bigint":
        h(t2, 122), m(t2, 8).setBigInt64(0, i2, false);
        break;
      case "object":
        if (null === i2) h(t2, 126);
        else if (s.o(i2)) {
          h(t2, 117), a(t2, i2.length);
          for (let e2 = 0; e2 < i2.length; e2++) y(t2, i2[e2]);
        } else if (i2 instanceof Uint8Array) h(t2, 116), w(t2, i2);
        else {
          h(t2, 118);
          let e2 = Object.keys(i2);
          a(t2, e2.length);
          for (let r2 = 0; r2 < e2.length; r2++) {
            let n2 = e2[r2];
            f(t2, n2), y(t2, i2[n2]);
          }
        }
        break;
      case "boolean":
        h(t2, i2 ? 120 : 121);
        break;
      default:
        h(t2, 127);
    }
  }, b = (t2) => {
    t2.count > 0 && (u(t2.encoder, 1 === t2.count ? t2.s : -t2.s), t2.count > 1 && a(t2.encoder, t2.count - 2));
  };
  class _ {
    constructor() {
      this.encoder = new l(), this.s = 0, this.count = 0;
    }
    write(t2) {
      this.s === t2 ? this.count++ : (b(this), this.count = 1, this.s = t2);
    }
    toUint8Array() {
      return b(this), c(this.encoder);
    }
  }
  let S = (t2) => {
    if (t2.count > 0) {
      let e2 = 2 * t2.diff + +(1 !== t2.count);
      u(t2.encoder, e2), t2.count > 1 && a(t2.encoder, t2.count - 2);
    }
  };
  t.s(["O", 0, class {
    constructor() {
      this.encoder = new l(), this.s = 0, this.count = 0, this.diff = 0;
    }
    write(t2) {
      this.diff === t2 - this.s ? (this.s = t2, this.count++) : (S(this), this.count = 1, this.diff = t2 - this.s, this.s = t2);
    }
    toUint8Array() {
      return S(this), c(this.encoder);
    }
  }, "G", 0, class extends l {
    constructor(t2) {
      super(), this.w = t2, this.s = null, this.count = 0;
    }
    write(t2) {
      this.s === t2 ? this.count++ : (this.count > 0 && a(this, this.count - 1), this.count = 1, this.w(this, t2), this.s = t2);
    }
  }, "E", 0, class {
    constructor() {
      this.sarr = [], this.s = "", this.lensE = new _();
    }
    write(t2) {
      this.s += t2, this.s.length > 19 && (this.sarr.push(this.s), this.s = ""), this.lensE.write(t2.length);
    }
    toUint8Array() {
      let t2 = new l();
      return this.sarr.push(this.s), this.s = "", f(t2, this.sarr.join("")), p(t2, this.lensE.toUint8Array()), c(t2);
    }
  }, "e", 0, _, "F", 0, o, "q", 0, (t2) => {
    let e2 = o();
    return t2(e2), c(e2);
  }, "m", 0, c, "J", 0, h, "P", 0, y, "H", 0, (t2, e2) => p(t2, c(e2)), "z", 0, h, "D", 0, p, "x", 0, u, "T", 0, f, "Z", 0, a, "I", 0, w]);
}, 722006, (t) => {
  "use strict";
  let e;
  var r = t.i(350461), n = t.i(736478), i = t.i(283785), s = t.i(434500), l = t.i(489230), o = t.i(154359);
  let c = void 0 !== r.default && r.default.release && /node|io\.js/.test(r.default.release.name) && "[object process]" === Object.prototype.toString.call(void 0 !== r.default ? r.default : 0), h = "u" > typeof window && "u" > typeof document && !c;
  "u" > typeof navigator && /Mac/.test(navigator.platform);
  let a = [], u = (t2) => (() => {
    if (void 0 === e) if (c) {
      e = n.$();
      let t3 = r.default.argv, i2 = null;
      for (let r2 = 0; r2 < t3.length; r2++) {
        let n2 = t3[r2];
        "-" === n2[0] ? (null !== i2 && e.set(i2, ""), i2 = n2) : null !== i2 ? (e.set(i2, n2), i2 = null) : a.push(n2);
      }
      null !== i2 && e.set(i2, "");
    } else "object" == typeof location ? (e = n.$(), (location.search || "?").slice(1).split("&").forEach((t3) => {
      if (0 !== t3.length) {
        let [r2, n2] = t3.split("=");
        e.set(`--${i._(r2, "-")}`, n2), e.set(`-${i._(r2, "-")}`, n2);
      }
    })) : e = n.$();
    return e;
  })().has(t2), d = (t2) => c ? s.f(r.default.env[t2.toUpperCase().replaceAll("-", "_")]) : s.f(l.f.getItem(t2)), g = (t2) => u("--" + t2) || null !== d(t2), f = g("production"), p = c && o.x(r.default.env.FORCE_COLOR, ["true", "1", "2"]) || !u("--no-colors") && !g("no-color") && (!c || r.default.stdout.isTTY) && (!c || u("--color") || null !== d("COLORTERM") || (d("TERM") || "").includes("color"));
  t.s(["u", 0, d, "F", 0, h, "N", 0, f, "I", 0, p]);
}, 523106, (t) => {
  "use strict";
  let e = (t2) => Error(t2);
  t.s(["$", 0, e, "n", 0, () => {
    throw e("Method unimplemented");
  }, "e", 0, () => {
    throw e("Unexpected case");
  }]);
}, 781042, (t) => {
  "use strict";
  t.i(1388);
  let e = [], r = () => {
    for (let t2 = 0; t2 < e.length; t2++) e[t2]();
    e = [];
  }, n = (t2) => class {
    constructor(t3) {
      this._ = t3;
    }
    destroy() {
      t2(this._);
    }
  }, i = n(clearTimeout);
  n(clearInterval), n((t2) => "u" > typeof requestAnimationFrame && cancelAnimationFrame(t2)), n((t2) => "u" > typeof cancelIdleCallback && cancelIdleCallback(t2)), t.s(["_", 0, (t2) => {
    e.push(t2), 1 === e.length && setTimeout(r, 0);
  }, "W", 0, (t2, e2) => new i(setTimeout(e2, t2))]);
}, 154359, 355176, 969689, (t) => {
  "use strict";
  var e = t.i(311873);
  let r = /* @__PURE__ */ Symbol("Equality"), n = (t2, e2) => t2 === e2 || !!t2?.[r]?.(e2);
  t.s(["N", 0, r, "m", 0, n], 355176);
  let i = Object.assign, s = Object.keys, l = (t2) => s(t2).length, o = (t2, e2) => {
    for (let r2 in t2) if (!e2(t2[r2], r2)) return false;
    return true;
  }, c = (t2, e2) => Object.prototype.hasOwnProperty.call(t2, e2), h = Object.freeze, a = (t2) => {
    for (let e2 in t2) {
      let r2 = t2[e2];
      ("object" == typeof r2 || "function" == typeof r2) && a(t2[e2]);
    }
    return h(t2);
  };
  t.s(["r", 0, i, "A", 0, a, "u", 0, (t2, e2) => t2 === e2 || l(t2) === l(e2) && o(t2, (t3, r2) => (void 0 !== t3 || c(e2, r2)) && n(e2[r2], t3)), "M", 0, o, "J", 0, (t2, e2) => {
    for (let r2 in t2) e2(t2[r2], r2);
  }, "X", 0, c, "N", 0, (t2) => {
    for (let e2 in t2) return false;
    return true;
  }, "C", 0, (t2) => "object" == typeof t2, "Z", 0, s, "o", 0, l], 969689);
  let u = (t2, e2, r2 = 0) => {
    try {
      for (; r2 < t2.length; r2++) t2[r2](...e2);
    } finally {
      r2 < t2.length && u(t2, e2, r2 + 1);
    }
  }, d = (t2, e2) => {
    if (t2 === e2) return true;
    if (null == t2 || null == e2 || t2.constructor !== e2.constructor && (t2.constructor || Object) !== (e2.constructor || Object)) return false;
    if (null != t2[r]) return t2[r](e2);
    switch (t2.constructor) {
      case ArrayBuffer:
        t2 = new Uint8Array(t2), e2 = new Uint8Array(e2);
      case Uint8Array:
        if (t2.byteLength !== e2.byteLength) return false;
        for (let r2 = 0; r2 < t2.length; r2++) if (t2[r2] !== e2[r2]) return false;
        break;
      case Set:
        if (t2.size !== e2.size) return false;
        for (let r2 of t2) if (!e2.has(r2)) return false;
        break;
      case Map:
        if (t2.size !== e2.size) return false;
        for (let r2 of t2.keys()) if (!e2.has(r2) || !d(t2.get(r2), e2.get(r2))) return false;
        break;
      case void 0:
      case Object:
        if (l(t2) !== l(e2)) return false;
        for (let r2 in t2) if (!c(t2, r2) || !d(t2[r2], e2[r2])) return false;
        break;
      case Array:
        if (t2.length !== e2.length) return false;
        for (let r2 = 0; r2 < t2.length; r2++) if (!d(t2[r2], e2[r2])) return false;
        break;
      default:
        return false;
    }
    return true;
  };
  e.o, t.s(["n", 0, u, "g", 0, d, "b", 0, (t2, e2) => t2 === e2, "B", 0, (t2) => t2, "x", 0, (t2, e2) => e2.includes(t2), "D", 0, () => {
  }], 154359);
}, 639563, (t) => {
  "use strict";
  let e = JSON.stringify;
  t.s(["f", 0, e]);
}, 736478, (t) => {
  "use strict";
  let e = () => /* @__PURE__ */ new Map();
  t.s(["b", 0, (t2, e2) => {
    for (let [r, n] of t2) if (e2(n, r)) return true;
    return false;
  }, "j", 0, (t2) => {
    let r = e();
    return t2.forEach((t3, e2) => {
      r.set(e2, t3);
    }), r;
  }, "$", 0, e, "v", 0, (t2, e2) => {
    let r = [];
    for (let [n, i] of t2) r.push(e2(i, n));
    return r;
  }, "z", 0, (t2, e2, r) => {
    let n = t2.get(e2);
    return void 0 === n && t2.set(e2, n = r()), n;
  }]);
}, 211753, (t) => {
  "use strict";
  let e = Math.floor, r = Math.ceil, n = Math.abs, i = Math.round, s = Math.log10;
  t.s(["h", 0, n, "k", 0, r, "V", 0, (t2) => Math.pow(10, t2), "w", 0, e, "M", 0, (t2) => 0 !== t2 ? t2 < 0 : 1 / t2 < 0, "F", 0, s, "y", 0, (t2, e2) => t2 > e2 ? t2 : e2, "t", 0, (t2, e2) => t2 < e2 ? t2 : e2, "H", 0, i]);
}, 485039, (t) => {
  "use strict";
  var e = t.i(211753), r = t.i(897297);
  let n = Number.MAX_SAFE_INTEGER, i = Number.MIN_SAFE_INTEGER;
  r.E, r.J;
  let s = Number.isInteger || ((t2) => "number" == typeof t2 && isFinite(t2) && e.w(t2) === t2);
  t.s(["d", 0, n, "F", 0, i, "C", 0, s]);
}, 831860, (t) => {
  "use strict";
  var e = t.i(736478), r = t.i(646687), n = t.i(311873);
  t.s(["S", 0, class {
    constructor() {
      this._observers = e.$();
    }
    on(t2, n2) {
      e.z(this._observers, t2, r.$).add(n2);
    }
    once(t2, e2) {
      let r2 = (...n2) => {
        this.off(t2, r2), e2(...n2);
      };
      this.on(t2, r2);
    }
    off(t2, e2) {
      let r2 = this._observers.get(t2);
      void 0 !== r2 && (r2.delete(e2), 0 === r2.size && this._observers.delete(t2));
    }
    emit(t2, r2) {
      return n.f((this._observers.get(t2) || e.$()).values()).forEach((t3) => t3(...r2));
    }
    destroy() {
      this._observers = e.$();
    }
  }, "U", 0, class {
    constructor() {
      this._observers = e.$();
    }
    on(t2, n2) {
      return e.z(this._observers, t2, r.$).add(n2), n2;
    }
    once(t2, e2) {
      let r2 = (...n2) => {
        this.off(t2, r2), e2(...n2);
      };
      this.on(t2, r2);
    }
    off(t2, e2) {
      let r2 = this._observers.get(t2);
      void 0 !== r2 && (r2.delete(e2), 0 === r2.size && this._observers.delete(t2));
    }
    emit(t2, r2) {
      return n.f((this._observers.get(t2) || e.$()).values()).forEach((t3) => t3(...r2));
    }
    destroy() {
      this._observers = e.$();
    }
  }]);
}, 958174, (t) => {
  "use strict";
  class e {
    constructor(t2, e2) {
      this.left = t2, this.right = e2;
    }
  }
  t.s(["$", 0, (t2, r) => new e(t2, r), "J", 0, (t2, e2) => t2.forEach((t3) => e2(t3.left, t3.right))]);
}, 607196, (t) => {
  "use strict";
  var e = t.i(897297);
  class r {
    constructor(t2) {
      this.seed = t2, this._state = t2;
    }
    next() {
      let t2 = this._state;
      return t2 ^= t2 << 13, t2 ^= t2 >> 17, t2 ^= t2 << 5, this._state = t2, (t2 >>> 0) / (e.J + 1);
    }
  }
  t.s(["f", 0, class {
    constructor(t2) {
      this.seed = t2;
      let n = new r(t2);
      this.state = new Uint32Array(4);
      for (let t3 = 0; t3 < 4; t3++) this.state[t3] = n.next() * e.J;
      this._fresh = true;
    }
    next() {
      let t2 = this.state;
      if (this._fresh) return this._fresh = false, (t2[0] + t2[2] >>> 0) / (e.J + 1);
      {
        this._fresh = true;
        let r2 = t2[0], n = t2[1], i = t2[2] ^ r2, s = t2[3] ^ n;
        return t2[0] = (n << 23 | r2 >>> 9) ^ i ^ (i << 14 | s >>> 18), t2[1] = (r2 << 23 | n >>> 9) ^ s ^ s << 14, t2[2] = s << 4 | i >>> 28, t2[3] = i << 4 | s >>> 28, (t2[1] + t2[3] >>> 0) / (e.J + 1);
      }
    }
  }], 607196);
}, 631725, (t) => {
  "use strict";
  t.i(1388), Promise.all.bind(Promise), t.s(["f", 0, (t2) => new Promise(t2)]);
}, 386146, (t) => {
  "use strict";
  var e = t.i(211753);
  t.i(897297), crypto.subtle;
  let r = crypto.getRandomValues.bind(crypto), n = Math.random, i = () => r(new Uint32Array(1))[0];
  t.s(["I", 0, (t2) => t2[e.w(n() * t2.length)], "a", 0, i, "G", 0, () => "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (t2) => (t2 ^ i() & 15 >> t2 / 4).toString(16))], 386146);
}, 283785, (t) => {
  "use strict";
  var e = t.i(311873);
  let r = String.fromCharCode, n = String.fromCodePoint;
  r(65535);
  let i = /^\s*/g, s = /([A-Z])/g, l = "u" > typeof TextEncoder ? new TextEncoder() : null, o = l ? (t2) => l.encode(t2) : (t2) => {
    let e2 = unescape(encodeURIComponent(t2)), r2 = e2.length, n2 = new Uint8Array(r2);
    for (let t3 = 0; t3 < r2; t3++) n2[t3] = e2.codePointAt(t3);
    return n2;
  }, c = "u" < typeof TextDecoder ? null : new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  c && 1 === c.decode(new Uint8Array()).length && (c = null);
  let h = c ? (t2) => c.decode(t2) : (t2) => {
    let e2 = t2.length, r2 = "", n2 = 0;
    for (; e2 > 0; ) {
      let i2 = e2 < 1e4 ? e2 : 1e4, s2 = t2.subarray(n2, n2 + i2);
      n2 += i2, r2 += String.fromCodePoint.apply(null, s2), e2 -= i2;
    }
    return decodeURIComponent(escape(r2));
  };
  t.s(["I", 0, h, "A", 0, o, "_", 0, (t2, e2) => t2.replace(s, (t3) => `${e2}${t3.toLowerCase()}`).replace(i, ""), "f", 0, r, "Z", 0, n, "X", 0, (t2, r2) => e.I(r2, () => t2).join(""), "j", 0, c, "Q", 0, l]);
}, 1388, (t) => {
  "use strict";
  t.i(211753);
  let e = Date.now;
  t.s(["f", 0, e], 1388);
}, 802818, (t) => {
  "use strict";
  var e = t.i(831860), r = t.i(311873), n = t.i(211753), i = t.i(736478), s = t.i(7990), l = t.i(476696), o = t.i(386146), c = t.i(631725), h = t.i(478656), a = t.i(523106), u = t.i(897297), d = t.i(154359), g = t.i(646687), f = t.i(722006), p = t.i(958174), w = t.i(604837);
  t.i(639563), t.i(781042);
  let m = Symbol;
  var k = t.i(1388);
  let y = m(), b = m(), _ = m(), S = m(), E = m(), C = m(), v = m(), D = m(), A = m();
  k.f();
  let x = { [y]: p.$("font-weight", "bold"), [b]: p.$("font-weight", "normal"), [_]: p.$("color", "blue"), [E]: p.$("color", "green"), [S]: p.$("color", "grey"), [C]: p.$("color", "red"), [v]: p.$("color", "purple"), [D]: p.$("color", "orange"), [A]: p.$("color", "black") }, I = f.I ? (t10) => {
    1 === t10.length && t10[0]?.constructor === Function && (t10 = t10[0]());
    let e10 = [], r2 = [], n2 = i.$(), s2 = [], l2 = 0;
    for (; l2 < t10.length; l2++) {
      let i2 = t10[l2], s3 = x[i2];
      if (void 0 !== s3) n2.set(s3.left, s3.right);
      else {
        if (void 0 === i2) break;
        if (i2.constructor === String || i2.constructor === Number) {
          let t11 = w.k(n2);
          l2 > 0 || t11.length > 0 ? (e10.push("%c" + i2), r2.push(t11)) : e10.push(i2);
        } else break;
      }
    }
    for (l2 > 0 && (s2 = r2).unshift(e10.join("")); l2 < t10.length; l2++) {
      let e11 = t10[l2];
      e11 instanceof Symbol || s2.push(e11);
    }
    return s2;
  } : (t10) => {
    1 === t10.length && t10[0]?.constructor === Function && (t10 = t10[0]());
    let e10 = [], r2 = [], n2 = 0;
    for (; n2 < t10.length; n2++) {
      let r3 = t10[n2];
      if (void 0 === r3) break;
      if (r3.constructor === String || r3.constructor === Number) e10.push(r3);
      else if (r3.constructor === Object) break;
    }
    for (n2 > 0 && r2.push(e10.join("")); n2 < t10.length; n2++) {
      let e11 = t10[n2];
      e11 instanceof Symbol || r2.push(e11);
    }
    return r2;
  }, M = (...t10) => {
    console.log(...I(t10)), O.forEach((e10) => e10.print(t10));
  }, U = (...t10) => {
    console.warn(...I(t10)), t10.unshift(D), O.forEach((e10) => e10.print(t10));
  }, O = g.$();
  var T = t.i(283785);
  let N = (t10) => ({ [Symbol.iterator]() {
    return this;
  }, next: t10 }), L = (t10, e10) => N(() => {
    let { done: r2, value: n2 } = t10.next();
    return { done: r2, value: r2 ? void 0 : e10(n2) };
  });
  var $ = t.i(969689);
  class R extends e.U {
    constructor(t10, e10) {
      super(), this.doc = t10, this.awareness = e10;
    }
  }
  class W {
    constructor(t10, e10) {
      this.clock = t10, this.len = e10;
    }
  }
  class F {
    constructor() {
      this.clients = /* @__PURE__ */ new Map();
    }
  }
  let V = (t10, e10, r2) => e10.clients.forEach((e11, n2) => {
    let i2 = t10.doc.store.clients.get(n2);
    if (null != i2) {
      let n3 = i2[i2.length - 1], s2 = n3.id.clock + n3.length;
      for (let n4 = 0, l2 = e11[n4]; n4 < e11.length && l2.clock < s2; l2 = e11[++n4]) tZ(t10, i2, l2.clock, l2.len, r2);
    }
  }), z = (t10, e10) => {
    let r2 = t10.clients.get(e10.client);
    return void 0 !== r2 && null !== ((t11, e11) => {
      let r3 = 0, i2 = t11.length - 1;
      for (; r3 <= i2; ) {
        let s2 = n.w((r3 + i2) / 2), l2 = t11[s2], o2 = l2.clock;
        if (o2 <= e11) {
          if (e11 < o2 + l2.len) return s2;
          r3 = s2 + 1;
        } else i2 = s2 - 1;
      }
      return null;
    })(r2, e10.clock);
  }, j = (t10) => {
    t10.clients.forEach((t11) => {
      let e10, r2;
      for (t11.sort((t12, e11) => t12.clock - e11.clock), e10 = 1, r2 = 1; e10 < t11.length; e10++) {
        let i2 = t11[r2 - 1], s2 = t11[e10];
        i2.clock + i2.len >= s2.clock ? t11[r2 - 1] = new W(i2.clock, n.y(i2.len, s2.clock + s2.len - i2.clock)) : (r2 < e10 && (t11[r2] = s2), r2++);
      }
      t11.length = r2;
    });
  }, P = (t10) => {
    let e10 = new F();
    for (let n2 = 0; n2 < t10.length; n2++) t10[n2].clients.forEach((i2, s2) => {
      if (!e10.clients.has(s2)) {
        let l2 = i2.slice();
        for (let e11 = n2 + 1; e11 < t10.length; e11++) r.T(l2, t10[e11].clients.get(s2) || []);
        e10.clients.set(s2, l2);
      }
    });
    return j(e10), e10;
  }, Z = (t10, e10, r2, n2) => {
    i.z(t10.clients, e10, () => []).push(new W(r2, n2));
  }, J = () => new F(), B = (t10) => {
    let e10 = J();
    return t10.clients.forEach((t11, r2) => {
      let n2 = [];
      for (let e11 = 0; e11 < t11.length; e11++) {
        let r3 = t11[e11];
        if (r3.deleted) {
          let i2 = r3.id.clock, s2 = r3.length;
          if (e11 + 1 < t11.length) for (let r4 = t11[e11 + 1]; e11 + 1 < t11.length && r4.deleted; r4 = t11[++e11 + 1]) s2 += r4.length;
          n2.push(new W(i2, s2));
        }
      }
      n2.length > 0 && e10.clients.set(r2, n2);
    }), e10;
  }, K = (t10, e10) => {
    s.Z(t10.restEncoder, e10.clients.size), r.f(e10.clients.entries()).sort((t11, e11) => e11[0] - t11[0]).forEach(([e11, r2]) => {
      t10.resetDsCurVal(), s.Z(t10.restEncoder, e11);
      let n2 = r2.length;
      s.Z(t10.restEncoder, n2);
      for (let e12 = 0; e12 < n2; e12++) {
        let n3 = r2[e12];
        t10.writeDsClock(n3.clock), t10.writeDsLen(n3.len);
      }
    });
  }, X = (t10) => {
    let e10 = new F(), r2 = l.W(t10.restDecoder);
    for (let n2 = 0; n2 < r2; n2++) {
      t10.resetDsCurVal();
      let r3 = l.W(t10.restDecoder), n3 = l.W(t10.restDecoder);
      if (n3 > 0) {
        let s2 = i.z(e10.clients, r3, () => []);
        for (let e11 = 0; e11 < n3; e11++) s2.push(new W(t10.readDsClock(), t10.readDsLen()));
      }
    }
    return e10;
  }, H = (t10, e10, r2) => {
    let n2 = new F(), i2 = l.W(t10.restDecoder);
    for (let s2 = 0; s2 < i2; s2++) {
      t10.resetDsCurVal();
      let i3 = l.W(t10.restDecoder), s3 = l.W(t10.restDecoder), o2 = r2.clients.get(i3) || [], c2 = tR(r2, i3);
      for (let r3 = 0; r3 < s3; r3++) {
        let r4 = t10.readDsClock(), s4 = r4 + t10.readDsLen();
        if (r4 < c2) {
          c2 < s4 && Z(n2, i3, c2, s4 - c2);
          let t11 = tF(o2, r4), l2 = o2[t11];
          for (!l2.deleted && l2.id.clock < r4 && (o2.splice(t11 + 1, 0, rb(e10, l2, r4 - l2.id.clock)), t11++); t11 < o2.length; ) if ((l2 = o2[t11++]).id.clock < s4) l2.deleted || (s4 < l2.id.clock + l2.length && o2.splice(t11, 0, rb(e10, l2, s4 - l2.id.clock)), l2.delete(e10));
          else break;
        } else Z(n2, i3, r4, s4 - r4);
      }
    }
    if (n2.clients.size > 0) {
      let t11 = new tl();
      return s.Z(t11.restEncoder, 0), K(t11, n2), t11.toUint8Array();
    }
    return null;
  }, G = (t10, e10) => {
    if (t10.clients.size !== e10.clients.size) return false;
    for (let [r2, n2] of t10.clients.entries()) {
      let t11 = e10.clients.get(r2);
      if (void 0 === t11 || n2.length !== t11.length) return false;
      for (let e11 = 0; e11 < n2.length; e11++) {
        let r3 = n2[e11], i2 = t11[e11];
        if (r3.clock !== i2.clock || r3.len !== i2.len) return false;
      }
    }
    return true;
  }, Q = o.a;
  class Y extends e.U {
    constructor({ guid: t10 = o.G(), collectionid: e10 = null, gc: r2 = true, gcFilter: n2 = () => true, meta: i2 = null, autoLoad: s2 = false, shouldLoad: l2 = true } = {}) {
      super(), this.gc = r2, this.gcFilter = n2, this.clientID = Q(), this.guid = t10, this.collectionid = e10, this.share = /* @__PURE__ */ new Map(), this.store = new tL(), this._transaction = null, this._transactionCleanups = [], this.subdocs = /* @__PURE__ */ new Set(), this._item = null, this.shouldLoad = l2, this.autoLoad = s2, this.meta = i2, this.isLoaded = false, this.isSynced = false, this.isDestroyed = false, this.whenLoaded = c.f((t11) => {
        this.on("load", () => {
          this.isLoaded = true, t11(this);
        });
      });
      let h2 = () => c.f((t11) => {
        let e11 = (r3) => {
          (void 0 === r3 || true === r3) && (this.off("sync", e11), t11());
        };
        this.on("sync", e11);
      });
      this.on("sync", (t11) => {
        false === t11 && this.isSynced && (this.whenSynced = h2()), this.isSynced = void 0 === t11 || true === t11, this.isSynced && !this.isLoaded && this.emit("load", [this]);
      }), this.whenSynced = h2();
    }
    load() {
      let t10 = this._item;
      null === t10 || this.shouldLoad || tY(t10.parent.doc, (t11) => {
        t11.subdocsLoaded.add(this);
      }, null, true), this.shouldLoad = true;
    }
    getSubdocs() {
      return this.subdocs;
    }
    getSubdocGuids() {
      return new Set(r.f(this.subdocs).map((t10) => t10.guid));
    }
    transact(t10, e10 = null) {
      return tY(this, t10, e10);
    }
    get(t10, e10 = ey) {
      let r2 = i.z(this.share, t10, () => {
        let t11 = new e10();
        return t11._integrate(this, null), t11;
      }), n2 = r2.constructor;
      if (e10 !== ey && n2 !== e10) if (n2 === ey) {
        let n3 = new e10();
        n3._map = r2._map, r2._map.forEach((t11) => {
          for (; null !== t11; t11 = t11.left) t11.parent = n3;
        }), n3._start = r2._start;
        for (let t11 = n3._start; null !== t11; t11 = t11.right) t11.parent = n3;
        return n3._length = r2._length, this.share.set(t10, n3), n3._integrate(this, null), n3;
      } else throw Error(`Type with the name ${t10} has already been defined with a different constructor`);
      return r2;
    }
    getArray(t10 = "") {
      return this.get(t10, e$);
    }
    getText(t10 = "") {
      return this.get(t10, e0);
    }
    getMap(t10 = "") {
      return this.get(t10, eW);
    }
    getXmlElement(t10 = "") {
      return this.get(t10, e2);
    }
    getXmlFragment(t10 = "") {
      return this.get(t10, e8);
    }
    toJSON() {
      let t10 = {};
      return this.share.forEach((e10, r2) => {
        t10[r2] = e10.toJSON();
      }), t10;
    }
    destroy() {
      this.isDestroyed = true, r.f(this.subdocs).forEach((t11) => t11.destroy());
      let t10 = this._item;
      if (null !== t10) {
        this._item = null;
        let e10 = t10.content;
        e10.doc = new Y({ guid: this.guid, ...e10.opts, shouldLoad: false }), e10.doc._item = t10, tY(t10.parent.doc, (r2) => {
          let n2 = e10.doc;
          t10.deleted || r2.subdocsAdded.add(n2), r2.subdocsRemoved.add(this);
        }, null, true);
      }
      this.emit("destroyed", [true]), this.emit("destroy", [this]), super.destroy();
    }
  }
  class q {
    constructor(t10) {
      this.restDecoder = t10;
    }
    resetDsCurVal() {
    }
    readDsClock() {
      return l.W(this.restDecoder);
    }
    readDsLen() {
      return l.W(this.restDecoder);
    }
  }
  class tt extends q {
    readLeftID() {
      return tb(l.W(this.restDecoder), l.W(this.restDecoder));
    }
    readRightID() {
      return tb(l.W(this.restDecoder), l.W(this.restDecoder));
    }
    readClient() {
      return l.W(this.restDecoder);
    }
    readInfo() {
      return l.f(this.restDecoder);
    }
    readString() {
      return l.V(this.restDecoder);
    }
    readParentInfo() {
      return 1 === l.W(this.restDecoder);
    }
    readTypeRef() {
      return l.W(this.restDecoder);
    }
    readLen() {
      return l.W(this.restDecoder);
    }
    readAny() {
      return l.L(this.restDecoder);
    }
    readBuf() {
      return h.Z(l.K(this.restDecoder));
    }
    readJSON() {
      return JSON.parse(l.V(this.restDecoder));
    }
    readKey() {
      return l.V(this.restDecoder);
    }
  }
  class te {
    constructor(t10) {
      this.dsCurrVal = 0, this.restDecoder = t10;
    }
    resetDsCurVal() {
      this.dsCurrVal = 0;
    }
    readDsClock() {
      return this.dsCurrVal += l.W(this.restDecoder), this.dsCurrVal;
    }
    readDsLen() {
      let t10 = l.W(this.restDecoder) + 1;
      return this.dsCurrVal += t10, t10;
    }
  }
  class tr extends te {
    constructor(t10) {
      super(t10), this.keys = [], l.W(t10), this.keyClockDecoder = new l.A(l.K(t10)), this.clientDecoder = new l.I(l.K(t10)), this.leftClockDecoder = new l.A(l.K(t10)), this.rightClockDecoder = new l.A(l.K(t10)), this.infoDecoder = new l.g(l.K(t10), l.f), this.stringDecoder = new l.h(l.K(t10)), this.parentInfoDecoder = new l.g(l.K(t10), l.f), this.typeRefDecoder = new l.I(l.K(t10)), this.lenDecoder = new l.I(l.K(t10));
    }
    readLeftID() {
      return new tk(this.clientDecoder.read(), this.leftClockDecoder.read());
    }
    readRightID() {
      return new tk(this.clientDecoder.read(), this.rightClockDecoder.read());
    }
    readClient() {
      return this.clientDecoder.read();
    }
    readInfo() {
      return this.infoDecoder.read();
    }
    readString() {
      return this.stringDecoder.read();
    }
    readParentInfo() {
      return 1 === this.parentInfoDecoder.read();
    }
    readTypeRef() {
      return this.typeRefDecoder.read();
    }
    readLen() {
      return this.lenDecoder.read();
    }
    readAny() {
      return l.L(this.restDecoder);
    }
    readBuf() {
      return l.K(this.restDecoder);
    }
    readJSON() {
      return l.L(this.restDecoder);
    }
    readKey() {
      let t10 = this.keyClockDecoder.read();
      if (t10 < this.keys.length) return this.keys[t10];
      {
        let t11 = this.stringDecoder.read();
        return this.keys.push(t11), t11;
      }
    }
  }
  class tn {
    constructor() {
      this.restEncoder = s.F();
    }
    toUint8Array() {
      return s.m(this.restEncoder);
    }
    resetDsCurVal() {
    }
    writeDsClock(t10) {
      s.Z(this.restEncoder, t10);
    }
    writeDsLen(t10) {
      s.Z(this.restEncoder, t10);
    }
  }
  class ti extends tn {
    writeLeftID(t10) {
      s.Z(this.restEncoder, t10.client), s.Z(this.restEncoder, t10.clock);
    }
    writeRightID(t10) {
      s.Z(this.restEncoder, t10.client), s.Z(this.restEncoder, t10.clock);
    }
    writeClient(t10) {
      s.Z(this.restEncoder, t10);
    }
    writeInfo(t10) {
      s.z(this.restEncoder, t10);
    }
    writeString(t10) {
      s.T(this.restEncoder, t10);
    }
    writeParentInfo(t10) {
      s.Z(this.restEncoder, +!!t10);
    }
    writeTypeRef(t10) {
      s.Z(this.restEncoder, t10);
    }
    writeLen(t10) {
      s.Z(this.restEncoder, t10);
    }
    writeAny(t10) {
      s.P(this.restEncoder, t10);
    }
    writeBuf(t10) {
      s.I(this.restEncoder, t10);
    }
    writeJSON(t10) {
      s.T(this.restEncoder, JSON.stringify(t10));
    }
    writeKey(t10) {
      s.T(this.restEncoder, t10);
    }
  }
  class ts {
    constructor() {
      this.restEncoder = s.F(), this.dsCurrVal = 0;
    }
    toUint8Array() {
      return s.m(this.restEncoder);
    }
    resetDsCurVal() {
      this.dsCurrVal = 0;
    }
    writeDsClock(t10) {
      let e10 = t10 - this.dsCurrVal;
      this.dsCurrVal = t10, s.Z(this.restEncoder, e10);
    }
    writeDsLen(t10) {
      0 === t10 && a.e(), s.Z(this.restEncoder, t10 - 1), this.dsCurrVal += t10;
    }
  }
  class tl extends ts {
    constructor() {
      super(), this.keyMap = /* @__PURE__ */ new Map(), this.keyClock = 0, this.keyClockEncoder = new s.O(), this.clientEncoder = new s.e(), this.leftClockEncoder = new s.O(), this.rightClockEncoder = new s.O(), this.infoEncoder = new s.G(s.z), this.stringEncoder = new s.E(), this.parentInfoEncoder = new s.G(s.z), this.typeRefEncoder = new s.e(), this.lenEncoder = new s.e();
    }
    toUint8Array() {
      let t10 = s.F();
      return s.Z(t10, 0), s.I(t10, this.keyClockEncoder.toUint8Array()), s.I(t10, this.clientEncoder.toUint8Array()), s.I(t10, this.leftClockEncoder.toUint8Array()), s.I(t10, this.rightClockEncoder.toUint8Array()), s.I(t10, s.m(this.infoEncoder)), s.I(t10, this.stringEncoder.toUint8Array()), s.I(t10, s.m(this.parentInfoEncoder)), s.I(t10, this.typeRefEncoder.toUint8Array()), s.I(t10, this.lenEncoder.toUint8Array()), s.D(t10, s.m(this.restEncoder)), s.m(t10);
    }
    writeLeftID(t10) {
      this.clientEncoder.write(t10.client), this.leftClockEncoder.write(t10.clock);
    }
    writeRightID(t10) {
      this.clientEncoder.write(t10.client), this.rightClockEncoder.write(t10.clock);
    }
    writeClient(t10) {
      this.clientEncoder.write(t10);
    }
    writeInfo(t10) {
      this.infoEncoder.write(t10);
    }
    writeString(t10) {
      this.stringEncoder.write(t10);
    }
    writeParentInfo(t10) {
      this.parentInfoEncoder.write(+!!t10);
    }
    writeTypeRef(t10) {
      this.typeRefEncoder.write(t10);
    }
    writeLen(t10) {
      this.lenEncoder.write(t10);
    }
    writeAny(t10) {
      s.P(this.restEncoder, t10);
    }
    writeBuf(t10) {
      s.I(this.restEncoder, t10);
    }
    writeJSON(t10) {
      s.P(this.restEncoder, t10);
    }
    writeKey(t10) {
      let e10 = this.keyMap.get(t10);
      void 0 === e10 ? (this.keyClockEncoder.write(this.keyClock++), this.stringEncoder.write(t10)) : this.keyClockEncoder.write(e10);
    }
  }
  let to = (t10, e10, i2) => {
    let l2 = /* @__PURE__ */ new Map();
    i2.forEach((t11, r2) => {
      tR(e10, r2) > t11 && l2.set(r2, t11);
    }), t$(e10).forEach((t11, e11) => {
      i2.has(e11) || l2.set(e11, 0);
    }), s.Z(t10.restEncoder, l2.size), r.f(l2.entries()).sort((t11, e11) => e11[0] - t11[0]).forEach(([r2, i3]) => {
      ((t11, e11, r3, i4) => {
        i4 = n.y(i4, e11[0].id.clock);
        let l3 = tF(e11, i4);
        s.Z(t11.restEncoder, e11.length - l3), t11.writeClient(r3), s.Z(t11.restEncoder, i4);
        let o2 = e11[l3];
        o2.write(t11, i4 - o2.id.clock);
        for (let r4 = l3 + 1; r4 < e11.length; r4++) e11[r4].write(t11, 0);
      })(t10, e10.clients.get(r2), r2, i3);
    });
  }, tc = (t10, e10, n2, o2 = new tr(t10)) => tY(e10, (t11) => {
    t11.local = false;
    let e11 = false, n3 = t11.doc, c2 = n3.store, h2 = ((t12, e12, n4) => {
      let l2 = [], o3 = r.f(n4.keys()).sort((t13, e13) => t13 - e13);
      if (0 === o3.length) return null;
      let c3 = () => {
        if (0 === o3.length) return null;
        let t13 = n4.get(o3[o3.length - 1]);
        for (; t13.refs.length === t13.i; ) {
          if (o3.pop(), !(o3.length > 0)) return null;
          t13 = n4.get(o3[o3.length - 1]);
        }
        return t13;
      }, h3 = c3();
      if (null === h3) return null;
      let a3 = new tL(), u2 = /* @__PURE__ */ new Map(), d3 = (t13, e13) => {
        let r2 = u2.get(t13);
        (null == r2 || r2 > e13) && u2.set(t13, e13);
      }, g2 = h3.refs[h3.i++], f2 = /* @__PURE__ */ new Map(), p2 = () => {
        for (let t13 of l2) {
          let e13 = t13.id.client, r2 = n4.get(e13);
          r2 ? (r2.i--, a3.clients.set(e13, r2.refs.slice(r2.i)), n4.delete(e13), r2.i = 0, r2.refs = []) : a3.clients.set(e13, [t13]), o3 = o3.filter((t14) => t14 !== e13);
        }
        l2.length = 0;
      };
      for (; ; ) {
        if (g2.constructor !== rD) {
          let r2 = i.z(f2, g2.id.client, () => tR(e12, g2.id.client)) - g2.id.clock;
          if (r2 < 0) l2.push(g2), d3(g2.id.client, g2.id.clock - 1), p2();
          else {
            let i2 = g2.getMissing(t12, e12);
            if (null !== i2) {
              l2.push(g2);
              let t13 = n4.get(i2) || { refs: [], i: 0 };
              if (t13.refs.length === t13.i) d3(i2, tR(e12, i2)), p2();
              else {
                g2 = t13.refs[t13.i++];
                continue;
              }
            } else (0 === r2 || r2 < g2.length) && (g2.integrate(t12, r2), f2.set(g2.id.client, g2.id.clock + g2.length));
          }
        }
        if (l2.length > 0) g2 = l2.pop();
        else if (null !== h3 && h3.i < h3.refs.length) g2 = h3.refs[h3.i++];
        else {
          if (null === (h3 = c3())) break;
          g2 = h3.refs[h3.i++];
        }
      }
      if (a3.clients.size > 0) {
        let t13 = new tl();
        return to(t13, a3, /* @__PURE__ */ new Map()), s.Z(t13.restEncoder, 0), { missing: u2, update: t13.toUint8Array() };
      }
      return null;
    })(t11, c2, ((t12, e12) => {
      let r2 = i.$(), n4 = l.W(t12.restDecoder);
      for (let i2 = 0; i2 < n4; i2++) {
        let n5 = l.W(t12.restDecoder), i3 = Array(n5), s2 = t12.readClient(), o3 = l.W(t12.restDecoder);
        r2.set(s2, { i: 0, refs: i3 });
        for (let r3 = 0; r3 < n5; r3++) {
          let n6 = t12.readInfo();
          switch (u.X & n6) {
            case 0: {
              let e13 = t12.readLen();
              i3[r3] = new e5(tb(s2, o3), e13), o3 += e13;
              break;
            }
            case 10: {
              let e13 = l.W(t12.restDecoder);
              i3[r3] = new rD(tb(s2, o3), e13), o3 += e13;
              break;
            }
            default: {
              let l2 = (n6 & (u.Q | u.W)) == 0, c3 = new rE(tb(s2, o3), null, (n6 & u.W) === u.W ? t12.readLeftID() : null, null, (n6 & u.Q) === u.Q ? t12.readRightID() : null, l2 ? t12.readParentInfo() ? e12.get(t12.readString()) : t12.readLeftID() : null, l2 && (n6 & u.C) === u.C ? t12.readString() : null, rC(t12, n6));
              i3[r3] = c3, o3 += c3.length;
            }
          }
        }
      }
      return r2;
    })(o2, n3)), a2 = c2.pendingStructs;
    if (a2) {
      for (let [t12, r2] of a2.missing) if (r2 < tR(c2, t12)) {
        e11 = true;
        break;
      }
      if (h2) {
        for (let [t12, e12] of h2.missing) {
          let r2 = a2.missing.get(t12);
          (null == r2 || r2 > e12) && a2.missing.set(t12, e12);
        }
        a2.update = ee([a2.update, h2.update]);
      }
    } else c2.pendingStructs = h2;
    let d2 = H(o2, t11, c2);
    if (c2.pendingDs) {
      let e12 = new tr(l.i(c2.pendingDs));
      l.W(e12.restDecoder);
      let r2 = H(e12, t11, c2);
      d2 && r2 ? c2.pendingDs = ee([d2, r2]) : c2.pendingDs = d2 || r2;
    } else c2.pendingDs = d2;
    if (e11) {
      let e12 = c2.pendingStructs.update;
      c2.pendingStructs = null, th(t11.doc, e12);
    }
  }, n2, false), th = (t10, e10, r2, n2 = tr) => {
    let i2 = l.i(e10);
    tc(i2, t10, r2, new n2(i2));
  }, ta = (t10, e10 = new Uint8Array([0]), r2 = new tl()) => {
    ((t11, e11, r3 = /* @__PURE__ */ new Map()) => {
      to(t11, e11.store, r3), K(t11, B(e11.store));
    })(r2, t10, td(e10));
    let n2 = [r2.toUint8Array()];
    if (t10.store.pendingDs && n2.push(t10.store.pendingDs), t10.store.pendingStructs && n2.push(er(t10.store.pendingStructs.update, e10)), n2.length > 1) {
      if (r2.constructor === ti) return t4(n2.map((t11, e11) => 0 === e11 ? t11 : ec(t11)));
      else if (r2.constructor === tl) return ee(n2);
    }
    return n2[0];
  }, tu = (t10) => {
    let e10 = /* @__PURE__ */ new Map(), r2 = l.W(t10.restDecoder);
    for (let n2 = 0; n2 < r2; n2++) {
      let r3 = l.W(t10.restDecoder), n3 = l.W(t10.restDecoder);
      e10.set(r3, n3);
    }
    return e10;
  }, td = (t10) => tu(new q(l.i(t10))), tg = (t10, e10) => (s.Z(t10.restEncoder, e10.size), r.f(e10.entries()).sort((t11, e11) => e11[0] - t11[0]).forEach(([e11, r2]) => {
    s.Z(t10.restEncoder, e11), s.Z(t10.restEncoder, r2);
  }), t10);
  class tf {
    constructor() {
      this.l = [];
    }
  }
  let tp = () => new tf(), tw = (t10, e10) => {
    let r2 = t10.l, n2 = r2.length;
    t10.l = r2.filter((t11) => e10 !== t11), n2 === t10.l.length && console.error("[yjs] Tried to remove event handler that doesn't exist.");
  }, tm = (t10, e10, r2) => d.n(t10.l, [e10, r2]);
  class tk {
    constructor(t10, e10) {
      this.client = t10, this.clock = e10;
    }
  }
  let ty = (t10, e10) => t10 === e10 || null !== t10 && null !== e10 && t10.client === e10.client && t10.clock === e10.clock, tb = (t10, e10) => new tk(t10, e10), t_ = (t10, e10) => {
    s.Z(t10, e10.client), s.Z(t10, e10.clock);
  }, tS = (t10) => tb(l.W(t10), l.W(t10)), tE = (t10) => {
    for (let [e10, r2] of t10.doc.share.entries()) if (r2 === t10) return e10;
    throw a.e();
  }, tC = (t10, e10) => {
    for (; null !== e10; ) {
      if (e10.parent === t10) return true;
      e10 = e10.parent._item;
    }
    return false;
  };
  class tv {
    constructor(t10, e10, r2, n2 = 0) {
      this.type = t10, this.tname = e10, this.item = r2, this.assoc = n2;
    }
  }
  class tD {
    constructor(t10, e10, r2 = 0) {
      this.type = t10, this.index = e10, this.assoc = r2;
    }
  }
  let tA = (t10, e10, r2) => {
    let n2 = null, i2 = null;
    return null === t10._item ? i2 = tE(t10) : n2 = tb(t10._item.id.client, t10._item.id.clock), new tv(n2, i2, e10, r2);
  };
  class tx {
    constructor(t10, e10) {
      this.ds = t10, this.sv = e10;
    }
  }
  let tI = (t10, e10 = new ts()) => (K(e10, t10.ds), tg(e10, t10.sv), e10.toUint8Array()), tM = (t10, e10 = new te(l.i(t10))) => new tx(X(e10), tu(e10)), tU = (t10, e10) => new tx(t10, e10), tO = tU(J(), /* @__PURE__ */ new Map()), tT = (t10, e10) => void 0 === e10 ? !t10.deleted : e10.sv.has(t10.id.client) && (e10.sv.get(t10.id.client) || 0) > t10.id.clock && !z(e10.ds, t10.id), tN = (t10, e10) => {
    let r2 = i.z(t10.meta, tN, g.$), n2 = t10.doc.store;
    r2.has(e10) || (e10.sv.forEach((e11, r3) => {
      e11 < tR(n2, r3) && tj(t10, tb(r3, e11));
    }), V(t10, e10.ds, (t11) => {
    }), r2.add(e10));
  };
  class tL {
    constructor() {
      this.clients = /* @__PURE__ */ new Map(), this.pendingStructs = null, this.pendingDs = null;
    }
  }
  let t$ = (t10) => {
    let e10 = /* @__PURE__ */ new Map();
    return t10.clients.forEach((t11, r2) => {
      let n2 = t11[t11.length - 1];
      e10.set(r2, n2.id.clock + n2.length);
    }), e10;
  }, tR = (t10, e10) => {
    let r2 = t10.clients.get(e10);
    if (void 0 === r2) return 0;
    let n2 = r2[r2.length - 1];
    return n2.id.clock + n2.length;
  }, tW = (t10, e10) => {
    let r2 = t10.clients.get(e10.id.client);
    if (void 0 === r2) r2 = [], t10.clients.set(e10.id.client, r2);
    else {
      let t11 = r2[r2.length - 1];
      if (t11.id.clock + t11.length !== e10.id.clock) throw a.e();
    }
    r2.push(e10);
  }, tF = (t10, e10) => {
    let r2 = 0, i2 = t10.length - 1, s2 = t10[i2], l2 = s2.id.clock;
    if (l2 === e10) return i2;
    let o2 = n.w(e10 / (l2 + s2.length - 1) * i2);
    for (; r2 <= i2; ) {
      if ((l2 = (s2 = t10[o2]).id.clock) <= e10) {
        if (e10 < l2 + s2.length) return o2;
        r2 = o2 + 1;
      } else i2 = o2 - 1;
      o2 = n.w((r2 + i2) / 2);
    }
    throw a.e();
  }, tV = (t10, e10) => {
    let r2 = t10.clients.get(e10.client);
    return r2[tF(r2, e10.clock)];
  }, tz = (t10, e10, r2) => {
    let n2 = tF(e10, r2), i2 = e10[n2];
    return i2.id.clock < r2 && i2 instanceof rE ? (e10.splice(n2 + 1, 0, rb(t10, i2, r2 - i2.id.clock)), n2 + 1) : n2;
  }, tj = (t10, e10) => {
    let r2 = t10.doc.store.clients.get(e10.client);
    return r2[tz(t10, r2, e10.clock)];
  }, tP = (t10, e10, r2) => {
    let n2 = e10.clients.get(r2.client), i2 = tF(n2, r2.clock), s2 = n2[i2];
    return r2.clock !== s2.id.clock + s2.length - 1 && s2.constructor !== e5 && n2.splice(i2 + 1, 0, rb(t10, s2, r2.clock - s2.id.clock + 1)), s2;
  }, tZ = (t10, e10, r2, n2, i2) => {
    let s2;
    if (0 === n2) return;
    let l2 = r2 + n2, o2 = tz(t10, e10, r2);
    do
      l2 < (s2 = e10[o2++]).id.clock + s2.length && tz(t10, e10, l2), i2(s2);
    while (o2 < e10.length && e10[o2].id.clock < l2);
  };
  class tJ {
    constructor(t10, e10, r2) {
      this.doc = t10, this.deleteSet = new F(), this.beforeState = t$(t10.store), this.afterState = /* @__PURE__ */ new Map(), this.changed = /* @__PURE__ */ new Map(), this.changedParentTypes = /* @__PURE__ */ new Map(), this._mergeStructs = [], this.origin = e10, this.meta = /* @__PURE__ */ new Map(), this.local = r2, this.subdocsAdded = /* @__PURE__ */ new Set(), this.subdocsRemoved = /* @__PURE__ */ new Set(), this.subdocsLoaded = /* @__PURE__ */ new Set(), this._needFormattingCleanup = false;
    }
  }
  let tB = (t10, e10) => (0 !== e10.deleteSet.clients.size || !!i.b(e10.afterState, (t11, r2) => e10.beforeState.get(r2) !== t11)) && (j(e10.deleteSet), to(t10, e10.doc.store, e10.beforeState), K(t10, e10.deleteSet), true), tK = (t10, e10, r2) => {
    let n2 = e10._item;
    (null === n2 || n2.id.clock < (t10.beforeState.get(n2.id.client) || 0) && !n2.deleted) && i.z(t10.changed, e10, g.$).add(r2);
  }, tX = (t10, e10) => {
    let r2 = t10[e10], n2 = t10[e10 - 1], i2 = e10;
    for (; i2 > 0; r2 = n2, n2 = t10[--i2 - 1]) {
      if (n2.deleted === r2.deleted && n2.constructor === r2.constructor && n2.mergeWith(r2)) {
        r2 instanceof rE && null !== r2.parentSub && r2.parent._map.get(r2.parentSub) === r2 && r2.parent._map.set(r2.parentSub, n2);
        continue;
      }
      break;
    }
    let s2 = e10 - i2;
    return s2 && t10.splice(e10 + 1 - s2, s2), s2;
  }, tH = (t10, e10, r2) => {
    for (let [n2, i2] of t10.clients.entries()) {
      let t11 = e10.clients.get(n2);
      for (let n3 = i2.length - 1; n3 >= 0; n3--) {
        let s2 = i2[n3], l2 = s2.clock + s2.len;
        for (let n4 = tF(t11, s2.clock), i3 = t11[n4]; n4 < t11.length && i3.id.clock < l2; i3 = t11[++n4]) {
          let i4 = t11[n4];
          if (s2.clock + s2.len <= i4.id.clock) break;
          i4 instanceof rE && i4.deleted && !i4.keep && r2(i4) && i4.gc(e10, false);
        }
      }
    }
  }, tG = (t10, e10) => {
    t10.clients.forEach((t11, r2) => {
      let i2 = e10.clients.get(r2);
      for (let e11 = t11.length - 1; e11 >= 0; e11--) {
        let r3 = t11[e11], s2 = n.t(i2.length - 1, 1 + tF(i2, r3.clock + r3.len - 1));
        for (let t12 = s2, e12 = i2[t12]; t12 > 0 && e12.id.clock >= r3.clock; e12 = i2[t12]) t12 -= 1 + tX(i2, t12);
      }
    });
  }, tQ = (t10, e10) => {
    if (e10 < t10.length) {
      let r2 = t10[e10], i2 = r2.doc, s2 = i2.store, l2 = r2.deleteSet, o2 = r2._mergeStructs;
      try {
        j(l2), r2.afterState = t$(r2.doc.store), i2.emit("beforeObserverCalls", [r2, i2]);
        let t11 = [];
        r2.changed.forEach((e11, n2) => t11.push(() => {
          null !== n2._item && n2._item.deleted || n2._callObserver(r2, e11);
        })), t11.push(() => {
          r2.changedParentTypes.forEach((e11, n2) => {
            n2._dEH.l.length > 0 && (null === n2._item || !n2._item.deleted) && ((e11 = e11.filter((t12) => null === t12.target._item || !t12.target._item.deleted)).forEach((t12) => {
              t12.currentTarget = n2, t12._path = null;
            }), e11.sort((t12, e12) => t12.path.length - e12.path.length), t11.push(() => {
              tm(n2._dEH, e11, r2);
            }));
          }), t11.push(() => i2.emit("afterTransaction", [r2, i2])), t11.push(() => {
            r2._needFormattingCleanup && eQ(r2);
          });
        }), (0, d.n)(t11, []);
      } finally {
        i2.gc && tH(l2, s2, i2.gcFilter), tG(l2, s2), r2.afterState.forEach((t11, e11) => {
          let i3 = r2.beforeState.get(e11) || 0;
          if (i3 !== t11) {
            let t12 = s2.clients.get(e11), r3 = n.y(tF(t12, i3), 1);
            for (let e12 = t12.length - 1; e12 >= r3; ) e12 -= 1 + tX(t12, e12);
          }
        });
        for (let t11 = o2.length - 1; t11 >= 0; t11--) {
          let { client: e11, clock: r3 } = o2[t11].id, n2 = s2.clients.get(e11), i3 = tF(n2, r3);
          !(i3 + 1 < n2.length && tX(n2, i3 + 1) > 1) && i3 > 0 && tX(n2, i3);
        }
        if (r2.local || r2.afterState.get(i2.clientID) === r2.beforeState.get(i2.clientID) || (M(D, y, "[yjs] ", b, C, "Changed the client-id because another client seems to be using it."), i2.clientID = Q()), i2.emit("afterTransactionCleanup", [r2, i2]), i2._observers.has("update")) {
          let t11 = new ti();
          tB(t11, r2) && i2.emit("update", [t11.toUint8Array(), r2.origin, i2, r2]);
        }
        if (i2._observers.has("updateV2")) {
          let t11 = new tl();
          tB(t11, r2) && i2.emit("updateV2", [t11.toUint8Array(), r2.origin, i2, r2]);
        }
        let { subdocsAdded: c2, subdocsLoaded: h2, subdocsRemoved: a2 } = r2;
        (c2.size > 0 || a2.size > 0 || h2.size > 0) && (c2.forEach((t11) => {
          t11.clientID = i2.clientID, null == t11.collectionid && (t11.collectionid = i2.collectionid), i2.subdocs.add(t11);
        }), a2.forEach((t11) => i2.subdocs.delete(t11)), i2.emit("subdocs", [{ loaded: h2, added: c2, removed: a2 }, i2, r2]), a2.forEach((t11) => t11.destroy())), t10.length <= e10 + 1 ? (i2._transactionCleanups = [], i2.emit("afterAllTransactions", [i2, t10])) : tQ(t10, e10 + 1);
      }
    }
  }, tY = (t10, e10, r2 = null, n2 = true) => {
    let i2 = t10._transactionCleanups, s2 = false, l2 = null;
    null === t10._transaction && (s2 = true, t10._transaction = new tJ(t10, r2, n2), i2.push(t10._transaction), 1 === i2.length && t10.emit("beforeAllTransactions", [t10]), t10.emit("beforeTransaction", [t10._transaction, t10]));
    try {
      l2 = e10(t10._transaction);
    } finally {
      if (s2) {
        let e11 = t10._transaction === i2[0];
        t10._transaction = null, e11 && tQ(i2, 0);
      }
    }
    return l2;
  };
  class tq {
    constructor(t10, e10) {
      this.insertions = e10, this.deletions = t10, this.meta = /* @__PURE__ */ new Map();
    }
  }
  let t0 = (t10, e10, r2) => {
    V(t10, r2.deletions, (r3) => {
      r3 instanceof rE && e10.scope.some((e11) => e11 === t10.doc || tC(e11, r3)) && ry(r3, false);
    });
  }, t1 = (t10, e10, r2) => {
    let n2 = null, i2 = t10.doc, s2 = t10.scope;
    tY(i2, (r3) => {
      for (; e10.length > 0 && null === t10.currStackItem; ) {
        let n3 = i2.store, l3 = e10.pop(), o2 = /* @__PURE__ */ new Set(), c2 = [], h2 = false;
        V(r3, l3.insertions, (t11) => {
          if (t11 instanceof rE) {
            if (null !== t11.redone) {
              let { item: e11, diff: i3 } = rk(n3, t11.id);
              i3 > 0 && (e11 = tj(r3, tb(e11.id.client, e11.id.clock + i3))), t11 = e11;
            }
            !t11.deleted && s2.some((e11) => e11 === r3.doc || tC(e11, t11)) && c2.push(t11);
          }
        }), V(r3, l3.deletions, (t11) => {
          t11 instanceof rE && s2.some((e11) => e11 === r3.doc || tC(e11, t11)) && !z(l3.insertions, t11.id) && o2.add(t11);
        }), o2.forEach((e11) => {
          h2 = null !== rS(r3, e11, o2, l3.insertions, t10.ignoreRemoteMapChanges, t10) || h2;
        });
        for (let e11 = c2.length - 1; e11 >= 0; e11--) {
          let n4 = c2[e11];
          t10.deleteFilter(n4) && (n4.delete(r3), h2 = true);
        }
        t10.currStackItem = h2 ? l3 : null;
      }
      r3.changed.forEach((t11, e11) => {
        t11.has(null) && e11._searchMarker && (e11._searchMarker.length = 0);
      }), n2 = r3;
    }, t10);
    let l2 = t10.currStackItem;
    if (null != l2) {
      let e11 = n2.changedParentTypes;
      t10.emit("stack-item-popped", [{ stackItem: l2, type: r2, changedParentTypes: e11, origin: t10 }, t10]), t10.currStackItem = null;
    }
    return l2;
  };
  class t8 extends e.U {
    constructor(t10, { captureTimeout: e10 = 500, captureTransaction: n2 = (t11) => true, deleteFilter: i2 = () => true, trackedOrigins: s2 = /* @__PURE__ */ new Set([null]), ignoreRemoteMapChanges: l2 = false, doc: o2 = r.o(t10) ? t10[0].doc : t10 instanceof Y ? t10 : t10.doc } = {}) {
      super(), this.scope = [], this.doc = o2, this.addToScope(t10), this.deleteFilter = i2, s2.add(this), this.trackedOrigins = s2, this.captureTransaction = n2, this.undoStack = [], this.redoStack = [], this.undoing = false, this.redoing = false, this.currStackItem = null, this.lastChange = 0, this.ignoreRemoteMapChanges = l2, this.captureTimeout = e10, this.afterTransactionHandler = (t11) => {
        if (!this.captureTransaction(t11) || !this.scope.some((e12) => t11.changedParentTypes.has(e12) || e12 === this.doc) || !this.trackedOrigins.has(t11.origin) && (!t11.origin || !this.trackedOrigins.has(t11.origin.constructor))) return;
        let e11 = this.undoing, r2 = this.redoing, n3 = e11 ? this.redoStack : this.undoStack;
        e11 ? this.stopCapturing() : r2 || this.clear(false, true);
        let i3 = new F();
        t11.afterState.forEach((e12, r3) => {
          let n4 = t11.beforeState.get(r3) || 0, s4 = e12 - n4;
          s4 > 0 && Z(i3, r3, n4, s4);
        });
        let s3 = k.f(), l3 = false;
        if (this.lastChange > 0 && s3 - this.lastChange < this.captureTimeout && n3.length > 0 && !e11 && !r2) {
          let e12 = n3[n3.length - 1];
          e12.deletions = P([e12.deletions, t11.deleteSet]), e12.insertions = P([e12.insertions, i3]);
        } else n3.push(new tq(t11.deleteSet, i3)), l3 = true;
        e11 || r2 || (this.lastChange = s3), V(t11, t11.deleteSet, (e12) => {
          e12 instanceof rE && this.scope.some((r3) => r3 === t11.doc || tC(r3, e12)) && ry(e12, true);
        });
        let o3 = [{ stackItem: n3[n3.length - 1], origin: t11.origin, type: e11 ? "redo" : "undo", changedParentTypes: t11.changedParentTypes }, this];
        l3 ? this.emit("stack-item-added", o3) : this.emit("stack-item-updated", o3);
      }, this.doc.on("afterTransaction", this.afterTransactionHandler), this.doc.on("destroy", () => {
        this.destroy();
      });
    }
    addToScope(t10) {
      let e10 = new Set(this.scope);
      (t10 = r.o(t10) ? t10 : [t10]).forEach((t11) => {
        e10.has(t11) || (e10.add(t11), (t11 instanceof ey ? t11.doc !== this.doc : t11 !== this.doc) && U("[yjs#509] Not same Y.Doc"), this.scope.push(t11));
      });
    }
    addTrackedOrigin(t10) {
      this.trackedOrigins.add(t10);
    }
    removeTrackedOrigin(t10) {
      this.trackedOrigins.delete(t10);
    }
    clear(t10 = true, e10 = true) {
      (t10 && this.canUndo() || e10 && this.canRedo()) && this.doc.transact((r2) => {
        t10 && (this.undoStack.forEach((t11) => t0(r2, this, t11)), this.undoStack = []), e10 && (this.redoStack.forEach((t11) => t0(r2, this, t11)), this.redoStack = []), this.emit("stack-cleared", [{ undoStackCleared: t10, redoStackCleared: e10 }]);
      });
    }
    stopCapturing() {
      this.lastChange = 0;
    }
    undo() {
      let t10;
      this.undoing = true;
      try {
        t10 = t1(this, this.undoStack, "undo");
      } finally {
        this.undoing = false;
      }
      return t10;
    }
    redo() {
      let t10;
      this.redoing = true;
      try {
        t10 = t1(this, this.redoStack, "redo");
      } finally {
        this.redoing = false;
      }
      return t10;
    }
    canUndo() {
      return this.undoStack.length > 0;
    }
    canRedo() {
      return this.redoStack.length > 0;
    }
    destroy() {
      this.trackedOrigins.delete(this), this.doc.off("afterTransaction", this.afterTransactionHandler), super.destroy();
    }
  }
  class t2 {
    constructor(t10, e10) {
      this.gen = (function* (t11) {
        let e11 = l.W(t11.restDecoder);
        for (let r2 = 0; r2 < e11; r2++) {
          let e12 = l.W(t11.restDecoder), r3 = t11.readClient(), n2 = l.W(t11.restDecoder);
          for (let i2 = 0; i2 < e12; i2++) {
            let e13 = t11.readInfo();
            if (10 === e13) {
              let e14 = l.W(t11.restDecoder);
              yield new rD(tb(r3, n2), e14), n2 += e14;
            } else if ((u.X & e13) != 0) {
              let i3 = (e13 & (u.Q | u.W)) == 0, s2 = new rE(tb(r3, n2), null, (e13 & u.W) === u.W ? t11.readLeftID() : null, null, (e13 & u.Q) === u.Q ? t11.readRightID() : null, i3 ? t11.readParentInfo() ? t11.readString() : t11.readLeftID() : null, i3 && (e13 & u.C) === u.C ? t11.readString() : null, rC(t11, e13));
              yield s2, n2 += s2.length;
            } else {
              let e14 = t11.readLen();
              yield new e5(tb(r3, n2), e14), n2 += e14;
            }
          }
        }
      })(t10), this.curr = null, this.done = false, this.filterSkips = e10, this.next();
    }
    next() {
      do
        this.curr = this.gen.next().value || null;
      while (this.filterSkips && null !== this.curr && this.curr.constructor === rD);
      return this.curr;
    }
  }
  let t3 = (t10, e10 = tr) => {
    let r2 = [], n2 = new e10(l.i(t10)), i2 = new t2(n2, false);
    for (let t11 = i2.curr; null !== t11; t11 = i2.next()) r2.push(t11);
    M("Structs: ", r2), M("DeleteSet: ", X(n2));
  }, t6 = (t10, e10 = tr) => {
    let r2 = [], n2 = new e10(l.i(t10)), i2 = new t2(n2, false);
    for (let t11 = i2.curr; null !== t11; t11 = i2.next()) r2.push(t11);
    return { structs: r2, ds: X(n2) };
  };
  class t7 {
    constructor(t10) {
      this.currClient = 0, this.startClock = 0, this.written = 0, this.encoder = t10, this.clientStructs = [];
    }
  }
  let t4 = (t10) => ee(t10, tt, ti), t5 = (t10, e10 = ts, r2 = tr) => {
    let n2 = new e10(), i2 = new t2(new r2(l.i(t10)), false), o2 = i2.curr;
    if (null === o2) return s.Z(n2.restEncoder, 0), n2.toUint8Array();
    {
      let t11 = 0, e11 = o2.id.client, r3 = 0 !== o2.id.clock, l2 = r3 ? 0 : o2.id.clock + o2.length;
      for (; null !== o2; o2 = i2.next()) e11 !== o2.id.client && (0 !== l2 && (t11++, s.Z(n2.restEncoder, e11), s.Z(n2.restEncoder, l2)), e11 = o2.id.client, l2 = 0, r3 = 0 !== o2.id.clock), o2.constructor === rD && (r3 = true), r3 || (l2 = o2.id.clock + o2.length);
      0 !== l2 && (t11++, s.Z(n2.restEncoder, e11), s.Z(n2.restEncoder, l2));
      let c2 = s.F();
      return s.Z(c2, t11), s.H(c2, n2.restEncoder), n2.restEncoder = c2, n2.toUint8Array();
    }
  }, t9 = (t10, e10 = tr) => {
    let r2 = /* @__PURE__ */ new Map(), n2 = /* @__PURE__ */ new Map(), i2 = new t2(new e10(l.i(t10)), false), s2 = i2.curr;
    if (null !== s2) {
      let t11 = s2.id.client, e11 = s2.id.clock;
      for (r2.set(t11, e11); null !== s2; s2 = i2.next()) t11 !== s2.id.client && (n2.set(t11, e11), r2.set(s2.id.client, s2.id.clock), t11 = s2.id.client), e11 = s2.id.clock + s2.length;
      n2.set(t11, e11);
    }
    return { from: r2, to: n2 };
  }, et = (t10, e10) => {
    if (t10.constructor === e5) {
      let { client: r2, clock: n2 } = t10.id;
      return new e5(tb(r2, n2 + e10), t10.length - e10);
    }
    if (t10.constructor === rD) {
      let { client: r2, clock: n2 } = t10.id;
      return new rD(tb(r2, n2 + e10), t10.length - e10);
    }
    {
      let { client: r2, clock: n2 } = t10.id;
      return new rE(tb(r2, n2 + e10), null, tb(r2, n2 + e10 - 1), null, t10.rightOrigin, t10.parent, t10.parentSub, t10.content.splice(e10));
    }
  }, ee = (t10, e10 = tr, r2 = tl) => {
    if (1 === t10.length) return t10[0];
    let n2 = t10.map((t11) => new e10(l.i(t11))), i2 = n2.map((t11) => new t2(t11, true)), s2 = null, o2 = new r2(), c2 = new t7(o2);
    for (; (i2 = i2.filter((t11) => null !== t11.curr)).sort((t11, e11) => {
      if (t11.curr.id.client !== e11.curr.id.client) return e11.curr.id.client - t11.curr.id.client;
      {
        let r3 = t11.curr.id.clock - e11.curr.id.clock;
        return 0 === r3 ? t11.curr.constructor === e11.curr.constructor ? 0 : t11.curr.constructor === rD ? 1 : -1 : r3;
      }
    }), 0 !== i2.length; ) {
      let t11 = i2[0], e11 = t11.curr.id.client;
      if (null !== s2) {
        let r3 = t11.curr, n3 = false;
        for (; null !== r3 && r3.id.clock + r3.length <= s2.struct.id.clock + s2.struct.length && r3.id.client >= s2.struct.id.client; ) r3 = t11.next(), n3 = true;
        if (null === r3 || r3.id.client !== e11 || n3 && r3.id.clock > s2.struct.id.clock + s2.struct.length) continue;
        if (e11 !== s2.struct.id.client) ei(c2, s2.struct, s2.offset), s2 = { struct: r3, offset: 0 }, t11.next();
        else if (s2.struct.id.clock + s2.struct.length < r3.id.clock) if (s2.struct.constructor === rD) s2.struct.length = r3.id.clock + r3.length - s2.struct.id.clock;
        else {
          ei(c2, s2.struct, s2.offset);
          let t12 = r3.id.clock - s2.struct.id.clock - s2.struct.length;
          s2 = { struct: new rD(tb(e11, s2.struct.id.clock + s2.struct.length), t12), offset: 0 };
        }
        else {
          let e12 = s2.struct.id.clock + s2.struct.length - r3.id.clock;
          e12 > 0 && (s2.struct.constructor === rD ? s2.struct.length -= e12 : r3 = et(r3, e12)), s2.struct.mergeWith(r3) || (ei(c2, s2.struct, s2.offset), s2 = { struct: r3, offset: 0 }, t11.next());
        }
      } else s2 = { struct: t11.curr, offset: 0 }, t11.next();
      for (let r3 = t11.curr; null !== r3 && r3.id.client === e11 && r3.id.clock === s2.struct.id.clock + s2.struct.length && r3.constructor !== rD; r3 = t11.next()) ei(c2, s2.struct, s2.offset), s2 = { struct: r3, offset: 0 };
    }
    return null !== s2 && (ei(c2, s2.struct, s2.offset), s2 = null), es(c2), K(o2, P(n2.map((t11) => X(t11)))), o2.toUint8Array();
  }, er = (t10, e10, r2 = tr, i2 = tl) => {
    let s2 = td(e10), o2 = new i2(), c2 = new t7(o2), h2 = new r2(l.i(t10)), a2 = new t2(h2, false);
    for (; a2.curr; ) {
      let t11 = a2.curr, e11 = t11.id.client, r3 = s2.get(e11) || 0;
      if (a2.curr.constructor === rD) {
        a2.next();
        continue;
      }
      if (t11.id.clock + t11.length > r3) for (ei(c2, t11, n.y(r3 - t11.id.clock, 0)), a2.next(); a2.curr && a2.curr.id.client === e11; ) ei(c2, a2.curr, 0), a2.next();
      else for (; a2.curr && a2.curr.id.client === e11 && a2.curr.id.clock + a2.curr.length <= r3; ) a2.next();
    }
    return es(c2), K(o2, X(h2)), o2.toUint8Array();
  }, en = (t10) => {
    t10.written > 0 && (t10.clientStructs.push({ written: t10.written, restEncoder: s.m(t10.encoder.restEncoder) }), t10.encoder.restEncoder = s.F(), t10.written = 0);
  }, ei = (t10, e10, r2) => {
    t10.written > 0 && t10.currClient !== e10.id.client && en(t10), 0 === t10.written && (t10.currClient = e10.id.client, t10.encoder.writeClient(e10.id.client), s.Z(t10.encoder.restEncoder, e10.id.clock + r2)), e10.write(t10.encoder, r2), t10.written++;
  }, es = (t10) => {
    en(t10);
    let e10 = t10.encoder.restEncoder;
    s.Z(e10, t10.clientStructs.length);
    for (let r2 = 0; r2 < t10.clientStructs.length; r2++) {
      let n2 = t10.clientStructs[r2];
      s.Z(e10, n2.written), s.D(e10, n2.restEncoder);
    }
  }, el = (t10, e10, r2, n2) => {
    let i2 = new r2(l.i(t10)), s2 = new t2(i2, false), o2 = new n2(), c2 = new t7(o2);
    for (let t11 = s2.curr; null !== t11; t11 = s2.next()) ei(c2, e10(t11), 0);
    return es(c2), K(o2, X(i2)), o2.toUint8Array();
  }, eo = ({ formatting: t10 = true, subdocs: e10 = true, yxml: r2 = true } = {}) => {
    let n2 = 0, s2 = i.$(), l2 = i.$(), o2 = i.$(), c2 = i.$();
    return c2.set(null, null), (h2) => {
      switch (h2.constructor) {
        case e5:
        case rD:
          return h2;
        case rE: {
          let u2 = h2.content;
          switch (u2.constructor) {
            case rt:
              break;
            case rm:
              if (r2) {
                let t11 = u2.type;
                t11 instanceof e2 && (t11.nodeName = i.z(l2, t11.nodeName, () => "node-" + n2)), t11 instanceof e6 && (t11.hookName = i.z(l2, t11.hookName, () => "hook-" + n2));
              }
              break;
            case ro:
              u2.arr = u2.arr.map(() => n2);
              break;
            case e9:
              u2.content = new Uint8Array([n2]);
              break;
            case rr:
              e10 && (u2.opts = {}, u2.doc.guid = n2 + "");
              break;
            case rn:
              u2.embed = {};
              break;
            case ri:
              t10 && (u2.key = i.z(o2, u2.key, () => n2 + ""), u2.value = i.z(c2, u2.value, () => ({ i: n2 })));
              break;
            case rs:
              u2.arr = u2.arr.map(() => n2);
              break;
            case rc:
              u2.str = T.X(n2 % 10 + "", u2.str.length);
              break;
            default:
              a.e();
          }
          return h2.parentSub && (h2.parentSub = i.z(s2, h2.parentSub, () => n2 + "")), n2++, h2;
        }
        default:
          a.e();
      }
    };
  }, ec = (t10) => el(t10, d.B, tr, ti), eh = "You must not compute changes after the event-handler fired.";
  class ea {
    constructor(t10, e10) {
      this.target = t10, this.currentTarget = t10, this.transaction = e10, this._changes = null, this._keys = null, this._delta = null, this._path = null;
    }
    get path() {
      return this._path || (this._path = eu(this.currentTarget, this.target));
    }
    deletes(t10) {
      return z(this.transaction.deleteSet, t10.id);
    }
    get keys() {
      if (null === this._keys) {
        if (0 === this.transaction.doc._transactionCleanups.length) throw a.$(eh);
        let t10 = /* @__PURE__ */ new Map(), e10 = this.target;
        this.transaction.changed.get(e10).forEach((n2) => {
          if (null !== n2) {
            let i2, s2, l2 = e10._map.get(n2);
            if (this.adds(l2)) {
              let t11 = l2.left;
              for (; null !== t11 && this.adds(t11); ) t11 = t11.left;
              if (this.deletes(l2)) if (!(null !== t11 && this.deletes(t11))) return;
              else i2 = "delete", s2 = r.z(t11.content.getContent());
              else null !== t11 && this.deletes(t11) ? (i2 = "update", s2 = r.z(t11.content.getContent())) : (i2 = "add", s2 = void 0);
            } else {
              if (!this.deletes(l2)) return;
              i2 = "delete", s2 = r.z(l2.content.getContent());
            }
            t10.set(n2, { action: i2, oldValue: s2 });
          }
        }), this._keys = t10;
      }
      return this._keys;
    }
    get delta() {
      return this.changes.delta;
    }
    adds(t10) {
      return t10.id.clock >= (this.transaction.beforeState.get(t10.id.client) || 0);
    }
    get changes() {
      let t10 = this._changes;
      if (null === t10) {
        if (0 === this.transaction.doc._transactionCleanups.length) throw a.$(eh);
        let e10 = this.target, r2 = g.$(), n2 = g.$(), i2 = [];
        if (t10 = { added: r2, deleted: n2, delta: i2, keys: this.keys }, this.transaction.changed.get(e10).has(null)) {
          let t11 = null, s2 = () => {
            t11 && i2.push(t11);
          };
          for (let i3 = e10._start; null !== i3; i3 = i3.right) i3.deleted ? this.deletes(i3) && !this.adds(i3) && ((null === t11 || void 0 === t11.delete) && (s2(), t11 = { delete: 0 }), t11.delete += i3.length, n2.add(i3)) : this.adds(i3) ? ((null === t11 || void 0 === t11.insert) && (s2(), t11 = { insert: [] }), t11.insert = t11.insert.concat(i3.content.getContent()), r2.add(i3)) : ((null === t11 || void 0 === t11.retain) && (s2(), t11 = { retain: 0 }), t11.retain += i3.length);
          null !== t11 && void 0 === t11.retain && s2();
        }
        this._changes = t10;
      }
      return t10;
    }
  }
  let eu = (t10, e10) => {
    let r2 = [];
    for (; null !== e10._item && e10 !== t10; ) {
      if (null !== e10._item.parentSub) r2.unshift(e10._item.parentSub);
      else {
        let t11 = 0, n2 = e10._item.parent._start;
        for (; n2 !== e10._item && null !== n2; ) !n2.deleted && n2.countable && (t11 += n2.length), n2 = n2.right;
        r2.unshift(t11);
      }
      e10 = e10._item.parent;
    }
    return r2;
  }, ed = () => {
    U("Invalid access: Add Yjs type to a document before reading data.");
  }, eg = 0;
  class ef {
    constructor(t10, e10) {
      t10.marker = true, this.p = t10, this.index = e10, this.timestamp = eg++;
    }
  }
  let ep = (t10, e10, r2) => {
    t10.p.marker = false, t10.p = e10, e10.marker = true, t10.index = r2, t10.timestamp = eg++;
  }, ew = (t10, e10) => {
    if (null === t10._start || 0 === e10 || null === t10._searchMarker) return null;
    let r2 = 0 === t10._searchMarker.length ? null : t10._searchMarker.reduce((t11, r3) => n.h(e10 - t11.index) < n.h(e10 - r3.index) ? t11 : r3), i2 = t10._start, s2 = 0;
    for (null !== r2 && (i2 = r2.p, s2 = r2.index, r2.timestamp = eg++); null !== i2.right && s2 < e10; ) {
      if (!i2.deleted && i2.countable) {
        if (e10 < s2 + i2.length) break;
        s2 += i2.length;
      }
      i2 = i2.right;
    }
    for (; null !== i2.left && s2 > e10; ) !(i2 = i2.left).deleted && i2.countable && (s2 -= i2.length);
    for (; null !== i2.left && i2.left.id.client === i2.id.client && i2.left.id.clock + i2.left.length === i2.id.clock; ) !(i2 = i2.left).deleted && i2.countable && (s2 -= i2.length);
    if (null !== r2 && n.h(r2.index - s2) < i2.parent.length / 80) return ep(r2, i2, s2), r2;
    var l2 = t10._searchMarker, o2 = i2, c2 = s2;
    if (l2.length >= 80) {
      let t11 = l2.reduce((t12, e11) => t12.timestamp < e11.timestamp ? t12 : e11);
      return ep(t11, o2, c2), t11;
    }
    {
      let t11 = new ef(o2, c2);
      return l2.push(t11), t11;
    }
  }, em = (t10, e10, r2) => {
    for (let i2 = t10.length - 1; i2 >= 0; i2--) {
      let s2 = t10[i2];
      if (r2 > 0) {
        let e11 = s2.p;
        for (e11.marker = false; e11 && (e11.deleted || !e11.countable); ) (e11 = e11.left) && !e11.deleted && e11.countable && (s2.index -= e11.length);
        if (null === e11 || true === e11.marker) {
          t10.splice(i2, 1);
          continue;
        }
        s2.p = e11, e11.marker = true;
      }
      (e10 < s2.index || r2 > 0 && e10 === s2.index) && (s2.index = n.y(e10, s2.index + r2));
    }
  }, ek = (t10, e10, r2) => {
    let n2 = t10, s2 = e10.changedParentTypes;
    for (; i.z(s2, t10, () => []).push(r2), null !== t10._item; ) t10 = t10._item.parent;
    tm(n2._eH, r2, e10);
  };
  class ey {
    constructor() {
      this._item = null, this._map = /* @__PURE__ */ new Map(), this._start = null, this.doc = null, this._length = 0, this._eH = tp(), this._dEH = tp(), this._searchMarker = null;
    }
    get parent() {
      return this._item ? this._item.parent : null;
    }
    _integrate(t10, e10) {
      this.doc = t10, this._item = e10;
    }
    _copy() {
      throw a.n();
    }
    clone() {
      throw a.n();
    }
    _write(t10) {
    }
    get _first() {
      let t10 = this._start;
      for (; null !== t10 && t10.deleted; ) t10 = t10.right;
      return t10;
    }
    _callObserver(t10, e10) {
      !t10.local && this._searchMarker && (this._searchMarker.length = 0);
    }
    observe(t10) {
      let e10;
      e10 = this._eH, e10.l.push(t10);
    }
    observeDeep(t10) {
      let e10;
      e10 = this._dEH, e10.l.push(t10);
    }
    unobserve(t10) {
      tw(this._eH, t10);
    }
    unobserveDeep(t10) {
      tw(this._dEH, t10);
    }
    toJSON() {
    }
  }
  let eb = (t10, e10, r2) => {
    t10.doc ?? ed(), e10 < 0 && (e10 = t10._length + e10), r2 < 0 && (r2 = t10._length + r2);
    let n2 = r2 - e10, i2 = [], s2 = t10._start;
    for (; null !== s2 && n2 > 0; ) {
      if (s2.countable && !s2.deleted) {
        let t11 = s2.content.getContent();
        if (t11.length <= e10) e10 -= t11.length;
        else {
          for (let r3 = e10; r3 < t11.length && n2 > 0; r3++) i2.push(t11[r3]), n2--;
          e10 = 0;
        }
      }
      s2 = s2.right;
    }
    return i2;
  }, e_ = (t10) => {
    t10.doc ?? ed();
    let e10 = [], r2 = t10._start;
    for (; null !== r2; ) {
      if (r2.countable && !r2.deleted) {
        let t11 = r2.content.getContent();
        for (let r3 = 0; r3 < t11.length; r3++) e10.push(t11[r3]);
      }
      r2 = r2.right;
    }
    return e10;
  }, eS = (t10, e10) => {
    let r2 = 0, n2 = t10._start;
    for (t10.doc ?? ed(); null !== n2; ) {
      if (n2.countable && !n2.deleted) {
        let i2 = n2.content.getContent();
        for (let n3 = 0; n3 < i2.length; n3++) e10(i2[n3], r2++, t10);
      }
      n2 = n2.right;
    }
  }, eE = (t10, e10) => {
    let r2 = [];
    return eS(t10, (n2, i2) => {
      r2.push(e10(n2, i2, t10));
    }), r2;
  }, eC = (t10, e10) => {
    t10.doc ?? ed();
    let r2 = ew(t10, e10), n2 = t10._start;
    for (null !== r2 && (n2 = r2.p, e10 -= r2.index); null !== n2; n2 = n2.right) if (!n2.deleted && n2.countable) {
      if (e10 < n2.length) return n2.content.getContent()[e10];
      e10 -= n2.length;
    }
  }, ev = (t10, e10, r2, n2) => {
    let i2 = r2, s2 = t10.doc, l2 = s2.clientID, o2 = s2.store, c2 = null === r2 ? e10._start : r2.right, h2 = [], a2 = () => {
      h2.length > 0 && ((i2 = new rE(tb(l2, tR(o2, l2)), i2, i2 && i2.lastId, c2, c2 && c2.id, e10, null, new ro(h2))).integrate(t10, 0), h2 = []);
    };
    n2.forEach((r3) => {
      if (null === r3) h2.push(r3);
      else switch (r3.constructor) {
        case Number:
        case Object:
        case Boolean:
        case Array:
        case String:
          h2.push(r3);
          break;
        default:
          switch (a2(), r3.constructor) {
            case Uint8Array:
            case ArrayBuffer:
              (i2 = new rE(tb(l2, tR(o2, l2)), i2, i2 && i2.lastId, c2, c2 && c2.id, e10, null, new e9(new Uint8Array(r3)))).integrate(t10, 0);
              break;
            case Y:
              (i2 = new rE(tb(l2, tR(o2, l2)), i2, i2 && i2.lastId, c2, c2 && c2.id, e10, null, new rr(r3))).integrate(t10, 0);
              break;
            default:
              if (r3 instanceof ey) (i2 = new rE(tb(l2, tR(o2, l2)), i2, i2 && i2.lastId, c2, c2 && c2.id, e10, null, new rm(r3))).integrate(t10, 0);
              else throw Error("Unexpected content type in insert operation");
          }
      }
    }), a2();
  }, eD = (t10, e10, r2, n2) => {
    if (r2 > e10._length) throw a.$("Length exceeded!");
    if (0 === r2) return e10._searchMarker && em(e10._searchMarker, r2, n2.length), ev(t10, e10, null, n2);
    let i2 = r2, s2 = ew(e10, r2), l2 = e10._start;
    for (null !== s2 && (l2 = s2.p, 0 == (r2 -= s2.index) && (r2 += (l2 = l2.prev) && l2.countable && !l2.deleted ? l2.length : 0)); null !== l2; l2 = l2.right) if (!l2.deleted && l2.countable) {
      if (r2 <= l2.length) {
        r2 < l2.length && tj(t10, tb(l2.id.client, l2.id.clock + r2));
        break;
      }
      r2 -= l2.length;
    }
    return e10._searchMarker && em(e10._searchMarker, i2, n2.length), ev(t10, e10, l2, n2);
  }, eA = (t10, e10, r2, n2) => {
    if (0 === n2) return;
    let i2 = r2, s2 = n2, l2 = ew(e10, r2), o2 = e10._start;
    for (null !== l2 && (o2 = l2.p, r2 -= l2.index); null !== o2 && r2 > 0; o2 = o2.right) !o2.deleted && o2.countable && (r2 < o2.length && tj(t10, tb(o2.id.client, o2.id.clock + r2)), r2 -= o2.length);
    for (; n2 > 0 && null !== o2; ) o2.deleted || (n2 < o2.length && tj(t10, tb(o2.id.client, o2.id.clock + n2)), o2.delete(t10), n2 -= o2.length), o2 = o2.right;
    if (n2 > 0) throw a.$("Length exceeded!");
    e10._searchMarker && em(e10._searchMarker, i2, -s2 + n2);
  }, ex = (t10, e10, r2) => {
    let n2 = e10._map.get(r2);
    void 0 !== n2 && n2.delete(t10);
  }, eI = (t10, e10, r2, n2) => {
    let i2, s2 = e10._map.get(r2) || null, l2 = t10.doc, o2 = l2.clientID;
    if (null == n2) i2 = new ro([n2]);
    else switch (n2.constructor) {
      case Number:
      case Object:
      case Boolean:
      case Array:
      case String:
      case Date:
      case BigInt:
        i2 = new ro([n2]);
        break;
      case Uint8Array:
        i2 = new e9(n2);
        break;
      case Y:
        i2 = new rr(n2);
        break;
      default:
        if (n2 instanceof ey) i2 = new rm(n2);
        else throw Error("Unexpected content type");
    }
    new rE(tb(o2, tR(l2.store, o2)), s2, s2 && s2.lastId, null, null, e10, r2, i2).integrate(t10, 0);
  }, eM = (t10, e10) => {
    t10.doc ?? ed();
    let r2 = t10._map.get(e10);
    return void 0 === r2 || r2.deleted ? void 0 : r2.content.getContent()[r2.length - 1];
  }, eU = (t10) => {
    let e10 = {};
    return t10.doc ?? ed(), t10._map.forEach((t11, r2) => {
      t11.deleted || (e10[r2] = t11.content.getContent()[t11.length - 1]);
    }), e10;
  }, eO = (t10, e10) => {
    t10.doc ?? ed();
    let r2 = t10._map.get(e10);
    return void 0 !== r2 && !r2.deleted;
  }, eT = (t10, e10) => {
    let r2 = {};
    return t10._map.forEach((t11, n2) => {
      let i2 = t11;
      for (; null !== i2 && (!e10.sv.has(i2.id.client) || i2.id.clock >= (e10.sv.get(i2.id.client) || 0)); ) i2 = i2.left;
      null !== i2 && tT(i2, e10) && (r2[n2] = i2.content.getContent()[i2.length - 1]);
    }), r2;
  }, eN = (t10) => {
    let e10, r2;
    return t10.doc ?? ed(), e10 = t10._map.entries(), r2 = (t11) => !t11[1].deleted, N(() => {
      let t11;
      do
        t11 = e10.next();
      while (!t11.done && !r2(t11.value));
      return t11;
    });
  };
  class eL extends ea {
  }
  class e$ extends ey {
    constructor() {
      super(), this._prelimContent = [], this._searchMarker = [];
    }
    static from(t10) {
      let e10 = new e$();
      return e10.push(t10), e10;
    }
    _integrate(t10, e10) {
      super._integrate(t10, e10), this.insert(0, this._prelimContent), this._prelimContent = null;
    }
    _copy() {
      return new e$();
    }
    clone() {
      let t10 = new e$();
      return t10.insert(0, this.toArray().map((t11) => t11 instanceof ey ? t11.clone() : t11)), t10;
    }
    get length() {
      return this.doc ?? ed(), this._length;
    }
    _callObserver(t10, e10) {
      super._callObserver(t10, e10), ek(this, t10, new eL(this, t10));
    }
    insert(t10, e10) {
      null !== this.doc ? tY(this.doc, (r2) => {
        eD(r2, this, t10, e10);
      }) : this._prelimContent.splice(t10, 0, ...e10);
    }
    push(t10) {
      null !== this.doc ? tY(this.doc, (e10) => {
        ((t11, e11, r2) => {
          let n2 = (e11._searchMarker || []).reduce((t12, e12) => e12.index > t12.index ? e12 : t12, { index: 0, p: e11._start }).p;
          if (n2) for (; n2.right; ) n2 = n2.right;
          return ev(t11, e11, n2, r2);
        })(e10, this, t10);
      }) : this._prelimContent.push(...t10);
    }
    unshift(t10) {
      this.insert(0, t10);
    }
    delete(t10, e10 = 1) {
      null !== this.doc ? tY(this.doc, (r2) => {
        eA(r2, this, t10, e10);
      }) : this._prelimContent.splice(t10, e10);
    }
    get(t10) {
      return eC(this, t10);
    }
    toArray() {
      return e_(this);
    }
    slice(t10 = 0, e10 = this.length) {
      return eb(this, t10, e10);
    }
    toJSON() {
      return this.map((t10) => t10 instanceof ey ? t10.toJSON() : t10);
    }
    map(t10) {
      return eE(this, t10);
    }
    forEach(t10) {
      eS(this, t10);
    }
    [Symbol.iterator]() {
      let t10, e10, r2;
      return t10 = this._start, e10 = null, r2 = 0, { [Symbol.iterator]() {
        return this;
      }, next: () => {
        if (null === e10) {
          for (; null !== t10 && t10.deleted; ) t10 = t10.right;
          if (null === t10) return { done: true, value: void 0 };
          e10 = t10.content.getContent(), r2 = 0, t10 = t10.right;
        }
        let n2 = e10[r2++];
        return e10.length <= r2 && (e10 = null), { done: false, value: n2 };
      } };
    }
    _write(t10) {
      t10.writeTypeRef(ra);
    }
  }
  class eR extends ea {
    constructor(t10, e10, r2) {
      super(t10, e10), this.keysChanged = r2;
    }
  }
  class eW extends ey {
    constructor(t10) {
      super(), this._prelimContent = null, void 0 === t10 ? this._prelimContent = /* @__PURE__ */ new Map() : this._prelimContent = new Map(t10);
    }
    _integrate(t10, e10) {
      super._integrate(t10, e10), this._prelimContent.forEach((t11, e11) => {
        this.set(e11, t11);
      }), this._prelimContent = null;
    }
    _copy() {
      return new eW();
    }
    clone() {
      let t10 = new eW();
      return this.forEach((e10, r2) => {
        t10.set(r2, e10 instanceof ey ? e10.clone() : e10);
      }), t10;
    }
    _callObserver(t10, e10) {
      ek(this, t10, new eR(this, t10, e10));
    }
    toJSON() {
      this.doc ?? ed();
      let t10 = {};
      return this._map.forEach((e10, r2) => {
        if (!e10.deleted) {
          let n2 = e10.content.getContent()[e10.length - 1];
          t10[r2] = n2 instanceof ey ? n2.toJSON() : n2;
        }
      }), t10;
    }
    get size() {
      return [...eN(this)].length;
    }
    keys() {
      return L(eN(this), (t10) => t10[0]);
    }
    values() {
      return L(eN(this), (t10) => t10[1].content.getContent()[t10[1].length - 1]);
    }
    entries() {
      return L(eN(this), (t10) => [t10[0], t10[1].content.getContent()[t10[1].length - 1]]);
    }
    forEach(t10) {
      this.doc ?? ed(), this._map.forEach((e10, r2) => {
        e10.deleted || t10(e10.content.getContent()[e10.length - 1], r2, this);
      });
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    delete(t10) {
      null !== this.doc ? tY(this.doc, (e10) => {
        ex(e10, this, t10);
      }) : this._prelimContent.delete(t10);
    }
    set(t10, e10) {
      return null !== this.doc ? tY(this.doc, (r2) => {
        eI(r2, this, t10, e10);
      }) : this._prelimContent.set(t10, e10), e10;
    }
    get(t10) {
      return eM(this, t10);
    }
    has(t10) {
      return eO(this, t10);
    }
    clear() {
      null !== this.doc ? tY(this.doc, (t10) => {
        this.forEach(function(e10, r2, n2) {
          ex(t10, n2, r2);
        });
      }) : this._prelimContent.clear();
    }
    _write(t10) {
      t10.writeTypeRef(ru);
    }
  }
  let eF = (t10, e10) => t10 === e10 || "object" == typeof t10 && "object" == typeof e10 && t10 && e10 && $.u(t10, e10);
  class eV {
    constructor(t10, e10, r2, n2) {
      this.left = t10, this.right = e10, this.index = r2, this.currentAttributes = n2;
    }
    forward() {
      null === this.right && a.e(), this.right.content.constructor === ri ? this.right.deleted || eZ(this.currentAttributes, this.right.content) : this.right.deleted || (this.index += this.right.length), this.left = this.right, this.right = this.right.right;
    }
  }
  let ez = (t10, e10, r2) => {
    for (; null !== e10.right && r2 > 0; ) e10.right.content.constructor === ri ? e10.right.deleted || eZ(e10.currentAttributes, e10.right.content) : e10.right.deleted || (r2 < e10.right.length && tj(t10, tb(e10.right.id.client, e10.right.id.clock + r2)), e10.index += e10.right.length, r2 -= e10.right.length), e10.left = e10.right, e10.right = e10.right.right;
    return e10;
  }, ej = (t10, e10, r2, n2) => {
    let i2 = /* @__PURE__ */ new Map(), s2 = n2 ? ew(e10, r2) : null;
    return s2 ? ez(t10, new eV(s2.p.left, s2.p, s2.index, i2), r2 - s2.index) : ez(t10, new eV(null, e10._start, 0, i2), r2);
  }, eP = (t10, e10, r2, n2) => {
    for (; null !== r2.right && (true === r2.right.deleted || r2.right.content.constructor === ri && eF(n2.get(r2.right.content.key), r2.right.content.value)); ) r2.right.deleted || n2.delete(r2.right.content.key), r2.forward();
    let i2 = t10.doc, s2 = i2.clientID;
    n2.forEach((n3, l2) => {
      let o2 = r2.left, c2 = r2.right, h2 = new rE(tb(s2, tR(i2.store, s2)), o2, o2 && o2.lastId, c2, c2 && c2.id, e10, null, new ri(l2, n3));
      h2.integrate(t10, 0), r2.right = h2, r2.forward();
    });
  }, eZ = (t10, e10) => {
    let { key: r2, value: n2 } = e10;
    null === n2 ? t10.delete(r2) : t10.set(r2, n2);
  }, eJ = (t10, e10) => {
    for (; null !== t10.right && (t10.right.deleted || t10.right.content.constructor === ri && eF(e10[t10.right.content.key] ?? null, t10.right.content.value)); ) {
      ;
      t10.forward();
    }
  }, eB = (t10, e10, r2, n2) => {
    let i2 = t10.doc, s2 = i2.clientID, l2 = /* @__PURE__ */ new Map();
    for (let o2 in n2) {
      let c2 = n2[o2], h2 = r2.currentAttributes.get(o2) ?? null;
      if (!eF(h2, c2)) {
        l2.set(o2, h2);
        let { left: n3, right: a2 } = r2;
        r2.right = new rE(tb(s2, tR(i2.store, s2)), n3, n3 && n3.lastId, a2, a2 && a2.id, e10, null, new ri(o2, c2)), r2.right.integrate(t10, 0), r2.forward();
      }
    }
    return l2;
  }, eK = (t10, e10, r2, n2, i2) => {
    r2.currentAttributes.forEach((t11, e11) => {
      void 0 === i2[e11] && (i2[e11] = null);
    });
    let s2 = t10.doc, l2 = s2.clientID;
    eJ(r2, i2);
    let o2 = eB(t10, e10, r2, i2), c2 = n2.constructor === String ? new rc(n2) : n2 instanceof ey ? new rm(n2) : new rn(n2), { left: h2, right: a2, index: u2 } = r2;
    e10._searchMarker && em(e10._searchMarker, r2.index, c2.getLength()), (a2 = new rE(tb(l2, tR(s2.store, l2)), h2, h2 && h2.lastId, a2, a2 && a2.id, e10, null, c2)).integrate(t10, 0), r2.right = a2, r2.index = u2, r2.forward(), eP(t10, e10, r2, o2);
  }, eX = (t10, e10, r2, n2, i2) => {
    let s2 = t10.doc, l2 = s2.clientID;
    eJ(r2, i2);
    let o2 = eB(t10, e10, r2, i2);
    for (; null !== r2.right && (n2 > 0 || o2.size > 0 && (r2.right.deleted || r2.right.content.constructor === ri)); ) {
      if (!r2.right.deleted) if (r2.right.content.constructor === ri) {
        let { key: e11, value: s3 } = r2.right.content, l3 = i2[e11];
        if (void 0 !== l3) {
          if (eF(l3, s3)) o2.delete(e11);
          else {
            if (0 === n2) break;
            o2.set(e11, s3);
          }
          r2.right.delete(t10);
        } else r2.currentAttributes.set(e11, s3);
      } else n2 < r2.right.length && tj(t10, tb(r2.right.id.client, r2.right.id.clock + n2)), n2 -= r2.right.length;
      r2.forward();
    }
    if (n2 > 0) {
      let i3 = "";
      for (; n2 > 0; n2--) i3 += "\n";
      r2.right = new rE(tb(l2, tR(s2.store, l2)), r2.left, r2.left && r2.left.lastId, r2.right, r2.right && r2.right.id, e10, null, new rc(i3)), r2.right.integrate(t10, 0), r2.forward();
    }
    eP(t10, e10, r2, o2);
  }, eH = (t10, e10, r2, n2, s2) => {
    let l2 = e10, o2 = i.$();
    for (; l2 && (!l2.countable || l2.deleted); ) {
      if (!l2.deleted && l2.content.constructor === ri) {
        let t11 = l2.content;
        o2.set(t11.key, t11);
      }
      l2 = l2.right;
    }
    let c2 = 0, h2 = false;
    for (; e10 !== l2; ) {
      if (r2 === e10 && (h2 = true), !e10.deleted) {
        let r3 = e10.content;
        if (r3.constructor === ri) {
          let { key: i2, value: l3 } = r3, a2 = n2.get(i2) ?? null;
          (o2.get(i2) !== r3 || a2 === l3) && (e10.delete(t10), c2++, h2 || (s2.get(i2) ?? null) !== l3 || a2 === l3 || (null === a2 ? s2.delete(i2) : s2.set(i2, a2))), h2 || e10.deleted || eZ(s2, r3);
        }
      }
      e10 = e10.right;
    }
    return c2;
  }, eG = (t10) => {
    let e10 = 0;
    return tY(t10.doc, (r2) => {
      let n2 = t10._start, s2 = t10._start, l2 = i.$(), o2 = i.j(l2);
      for (; s2; ) false === s2.deleted && (s2.content.constructor === ri ? eZ(o2, s2.content) : (e10 += eH(r2, n2, s2, l2, o2), l2 = i.j(o2), n2 = s2)), s2 = s2.right;
    }), e10;
  }, eQ = (t10) => {
    let e10 = /* @__PURE__ */ new Set(), r2 = t10.doc;
    for (let [n2, i2] of t10.afterState.entries()) {
      let s2 = t10.beforeState.get(n2) || 0;
      i2 !== s2 && tZ(t10, r2.store.clients.get(n2), s2, i2, (t11) => {
        t11.deleted || t11.content.constructor !== ri || t11.constructor === e5 || e10.add(t11.parent);
      });
    }
    tY(r2, (r3) => {
      for (let n2 of (V(t10, t10.deleteSet, (t11) => {
        if (t11 instanceof e5 || !t11.parent._hasFormatting || e10.has(t11.parent)) return;
        let n3 = t11.parent;
        if (t11.content.constructor === ri) e10.add(n3);
        else {
          for (var i2 = t11; i2 && i2.right && (i2.right.deleted || !i2.right.countable); ) i2 = i2.right;
          let e11 = /* @__PURE__ */ new Set();
          for (; i2 && (i2.deleted || !i2.countable); ) {
            if (!i2.deleted && i2.content.constructor === ri) {
              let t12 = i2.content.key;
              e11.has(t12) ? i2.delete(r3) : e11.add(t12);
            }
            i2 = i2.left;
          }
        }
      }), e10)) eG(n2);
    });
  }, eY = (t10, e10, r2) => {
    let n2 = r2, s2 = i.j(e10.currentAttributes), l2 = e10.right;
    for (; r2 > 0 && null !== e10.right; ) {
      if (false === e10.right.deleted) switch (e10.right.content.constructor) {
        case rm:
        case rn:
        case rc:
          r2 < e10.right.length && tj(t10, tb(e10.right.id.client, e10.right.id.clock + r2)), r2 -= e10.right.length, e10.right.delete(t10);
      }
      e10.forward();
    }
    l2 && eH(t10, l2, e10.right, s2, e10.currentAttributes);
    let o2 = (e10.left || e10.right).parent;
    return o2._searchMarker && em(o2._searchMarker, e10.index, -n2 + r2), e10;
  };
  class eq extends ea {
    constructor(t10, e10, r2) {
      super(t10, e10), this.childListChanged = false, this.keysChanged = /* @__PURE__ */ new Set(), r2.forEach((t11) => {
        null === t11 ? this.childListChanged = true : this.keysChanged.add(t11);
      });
    }
    get changes() {
      if (null === this._changes) {
        let t10 = { keys: this.keys, delta: this.delta, added: /* @__PURE__ */ new Set(), deleted: /* @__PURE__ */ new Set() };
        this._changes = t10;
      }
      return this._changes;
    }
    get delta() {
      if (null === this._delta) {
        let t10 = this.target.doc, e10 = [];
        tY(t10, (t11) => {
          let r2 = /* @__PURE__ */ new Map(), n2 = /* @__PURE__ */ new Map(), i2 = this.target._start, s2 = null, l2 = {}, o2 = "", c2 = 0, h2 = 0, a2 = () => {
            if (null !== s2) {
              let t12 = null;
              switch (s2) {
                case "delete":
                  h2 > 0 && (t12 = { delete: h2 }), h2 = 0;
                  break;
                case "insert":
                  ("object" == typeof o2 || o2.length > 0) && (t12 = { insert: o2 }, r2.size > 0 && (t12.attributes = {}, r2.forEach((e11, r3) => {
                    null !== e11 && (t12.attributes[r3] = e11);
                  }))), o2 = "";
                  break;
                case "retain":
                  c2 > 0 && (t12 = { retain: c2 }, $.N(l2) || (t12.attributes = $.r({}, l2))), c2 = 0;
              }
              t12 && e10.push(t12), s2 = null;
            }
          };
          for (; null !== i2; ) {
            switch (i2.content.constructor) {
              case rm:
              case rn:
                this.adds(i2) ? this.deletes(i2) || (a2(), s2 = "insert", o2 = i2.content.getContent()[0], a2()) : this.deletes(i2) ? ("delete" !== s2 && (a2(), s2 = "delete"), h2 += 1) : i2.deleted || ("retain" !== s2 && (a2(), s2 = "retain"), c2 += 1);
                break;
              case rc:
                this.adds(i2) ? this.deletes(i2) || ("insert" !== s2 && (a2(), s2 = "insert"), o2 += i2.content.str) : this.deletes(i2) ? ("delete" !== s2 && (a2(), s2 = "delete"), h2 += i2.length) : i2.deleted || ("retain" !== s2 && (a2(), s2 = "retain"), c2 += i2.length);
                break;
              case ri: {
                let { key: e11, value: o3 } = i2.content;
                if (this.adds(i2)) this.deletes(i2) || (eF(r2.get(e11) ?? null, o3) ? null !== o3 && i2.delete(t11) : ("retain" === s2 && a2(), eF(o3, n2.get(e11) ?? null) ? delete l2[e11] : l2[e11] = o3));
                else if (this.deletes(i2)) {
                  n2.set(e11, o3);
                  let t12 = r2.get(e11) ?? null;
                  eF(t12, o3) || ("retain" === s2 && a2(), l2[e11] = t12);
                } else if (!i2.deleted) {
                  n2.set(e11, o3);
                  let r3 = l2[e11];
                  void 0 !== r3 && (eF(r3, o3) ? null !== r3 && i2.delete(t11) : ("retain" === s2 && a2(), null === o3 ? delete l2[e11] : l2[e11] = o3));
                }
                i2.deleted || ("insert" === s2 && a2(), eZ(r2, i2.content));
              }
            }
            i2 = i2.right;
          }
          for (a2(); e10.length > 0; ) {
            let t12 = e10[e10.length - 1];
            if (void 0 !== t12.retain && void 0 === t12.attributes) e10.pop();
            else break;
          }
        }), this._delta = e10;
      }
      return this._delta;
    }
  }
  class e0 extends ey {
    constructor(t10) {
      super(), this._pending = void 0 !== t10 ? [() => this.insert(0, t10)] : [], this._searchMarker = [], this._hasFormatting = false;
    }
    get length() {
      return this.doc ?? ed(), this._length;
    }
    _integrate(t10, e10) {
      super._integrate(t10, e10);
      try {
        this._pending.forEach((t11) => t11());
      } catch (t11) {
        console.error(t11);
      }
      this._pending = null;
    }
    _copy() {
      return new e0();
    }
    clone() {
      let t10 = new e0();
      return t10.applyDelta(this.toDelta()), t10;
    }
    _callObserver(t10, e10) {
      super._callObserver(t10, e10);
      let r2 = new eq(this, t10, e10);
      ek(this, t10, r2), !t10.local && this._hasFormatting && (t10._needFormattingCleanup = true);
    }
    toString() {
      this.doc ?? ed();
      let t10 = "", e10 = this._start;
      for (; null !== e10; ) !e10.deleted && e10.countable && e10.content.constructor === rc && (t10 += e10.content.str), e10 = e10.right;
      return t10;
    }
    toJSON() {
      return this.toString();
    }
    applyDelta(t10, { sanitize: e10 = true } = {}) {
      null !== this.doc ? tY(this.doc, (r2) => {
        let n2 = new eV(null, this._start, 0, /* @__PURE__ */ new Map());
        for (let i2 = 0; i2 < t10.length; i2++) {
          let s2 = t10[i2];
          if (void 0 !== s2.insert) {
            let l2 = e10 || "string" != typeof s2.insert || i2 !== t10.length - 1 || null !== n2.right || "\n" !== s2.insert.slice(-1) ? s2.insert : s2.insert.slice(0, -1);
            ("string" != typeof l2 || l2.length > 0) && eK(r2, this, n2, l2, s2.attributes || {});
          } else void 0 !== s2.retain ? eX(r2, this, n2, s2.retain, s2.attributes || {}) : void 0 !== s2.delete && eY(r2, n2, s2.delete);
        }
      }) : this._pending.push(() => this.applyDelta(t10));
    }
    toDelta(t10, e10, r2) {
      this.doc ?? ed();
      let n2 = [], i2 = /* @__PURE__ */ new Map(), s2 = this.doc, l2 = "", o2 = this._start;
      function c2() {
        if (l2.length > 0) {
          let t11 = {}, e11 = false;
          i2.forEach((r4, n3) => {
            e11 = true, t11[n3] = r4;
          });
          let r3 = { insert: l2 };
          e11 && (r3.attributes = t11), n2.push(r3), l2 = "";
        }
      }
      let h2 = () => {
        for (; null !== o2; ) {
          if (tT(o2, t10) || void 0 !== e10 && tT(o2, e10)) switch (o2.content.constructor) {
            case rc: {
              let n3 = i2.get("ychange");
              void 0 === t10 || tT(o2, t10) ? void 0 === e10 || tT(o2, e10) ? void 0 !== n3 && (c2(), i2.delete("ychange")) : (void 0 === n3 || n3.user !== o2.id.client || "added" !== n3.type) && (c2(), i2.set("ychange", r2 ? r2("added", o2.id) : { type: "added" })) : (void 0 === n3 || n3.user !== o2.id.client || "removed" !== n3.type) && (c2(), i2.set("ychange", r2 ? r2("removed", o2.id) : { type: "removed" })), l2 += o2.content.str;
              break;
            }
            case rm:
            case rn: {
              c2();
              let t11 = { insert: o2.content.getContent()[0] };
              if (i2.size > 0) {
                let e11 = {};
                t11.attributes = e11, i2.forEach((t12, r3) => {
                  e11[r3] = t12;
                });
              }
              n2.push(t11);
              break;
            }
            case ri:
              tT(o2, t10) && (c2(), eZ(i2, o2.content));
          }
          o2 = o2.right;
        }
        c2();
      };
      return t10 || e10 ? tY(s2, (r3) => {
        t10 && tN(r3, t10), e10 && tN(r3, e10), h2();
      }, "cleanup") : h2(), n2;
    }
    insert(t10, e10, r2) {
      if (e10.length <= 0) return;
      let n2 = this.doc;
      null !== n2 ? tY(n2, (n3) => {
        let i2 = ej(n3, this, t10, !r2);
        r2 || (r2 = {}, i2.currentAttributes.forEach((t11, e11) => {
          r2[e11] = t11;
        })), eK(n3, this, i2, e10, r2);
      }) : this._pending.push(() => this.insert(t10, e10, r2));
    }
    insertEmbed(t10, e10, r2) {
      let n2 = this.doc;
      null !== n2 ? tY(n2, (n3) => {
        let i2 = ej(n3, this, t10, !r2);
        eK(n3, this, i2, e10, r2 || {});
      }) : this._pending.push(() => this.insertEmbed(t10, e10, r2 || {}));
    }
    delete(t10, e10) {
      if (0 === e10) return;
      let r2 = this.doc;
      null !== r2 ? tY(r2, (r3) => {
        eY(r3, ej(r3, this, t10, true), e10);
      }) : this._pending.push(() => this.delete(t10, e10));
    }
    format(t10, e10, r2) {
      if (0 === e10) return;
      let n2 = this.doc;
      null !== n2 ? tY(n2, (n3) => {
        let i2 = ej(n3, this, t10, false);
        null !== i2.right && eX(n3, this, i2, e10, r2);
      }) : this._pending.push(() => this.format(t10, e10, r2));
    }
    removeAttribute(t10) {
      null !== this.doc ? tY(this.doc, (e10) => {
        ex(e10, this, t10);
      }) : this._pending.push(() => this.removeAttribute(t10));
    }
    setAttribute(t10, e10) {
      null !== this.doc ? tY(this.doc, (r2) => {
        eI(r2, this, t10, e10);
      }) : this._pending.push(() => this.setAttribute(t10, e10));
    }
    getAttribute(t10) {
      return eM(this, t10);
    }
    getAttributes() {
      return eU(this);
    }
    _write(t10) {
      t10.writeTypeRef(rd);
    }
  }
  class e1 {
    constructor(t10, e10 = () => true) {
      this._filter = e10, this._root = t10, this._currentNode = t10._start, this._firstCall = true, t10.doc ?? ed();
    }
    [Symbol.iterator]() {
      return this;
    }
    next() {
      let t10 = this._currentNode, e10 = t10 && t10.content && t10.content.type;
      if (null !== t10 && (!this._firstCall || t10.deleted || !this._filter(e10))) do
        if (e10 = t10.content.type, t10.deleted || e10.constructor !== e2 && e10.constructor !== e8 || null === e10._start) for (; null !== t10; ) {
          let e11 = t10.next;
          if (null !== e11) {
            t10 = e11;
            break;
          }
          t10 = t10.parent === this._root ? null : t10.parent._item;
        }
        else t10 = e10._start;
      while (null !== t10 && (t10.deleted || !this._filter(t10.content.type)));
      return (this._firstCall = false, null === t10) ? { value: void 0, done: true } : (this._currentNode = t10, { value: t10.content.type, done: false });
    }
  }
  class e8 extends ey {
    constructor() {
      super(), this._prelimContent = [];
    }
    get firstChild() {
      let t10 = this._first;
      return t10 ? t10.content.getContent()[0] : null;
    }
    _integrate(t10, e10) {
      super._integrate(t10, e10), this.insert(0, this._prelimContent), this._prelimContent = null;
    }
    _copy() {
      return new e8();
    }
    clone() {
      let t10 = new e8();
      return t10.insert(0, this.toArray().map((t11) => t11 instanceof ey ? t11.clone() : t11)), t10;
    }
    get length() {
      return this.doc ?? ed(), null === this._prelimContent ? this._length : this._prelimContent.length;
    }
    createTreeWalker(t10) {
      return new e1(this, t10);
    }
    querySelector(t10) {
      t10 = t10.toUpperCase();
      let e10 = new e1(this, (e11) => e11.nodeName && e11.nodeName.toUpperCase() === t10).next();
      return e10.done ? null : e10.value;
    }
    querySelectorAll(t10) {
      return t10 = t10.toUpperCase(), r.f(new e1(this, (e10) => e10.nodeName && e10.nodeName.toUpperCase() === t10));
    }
    _callObserver(t10, e10) {
      ek(this, t10, new e3(this, e10, t10));
    }
    toString() {
      return eE(this, (t10) => t10.toString()).join("");
    }
    toJSON() {
      return this.toString();
    }
    toDOM(t10 = document, e10 = {}, r2) {
      let n2 = t10.createDocumentFragment();
      return void 0 !== r2 && r2._createAssociation(n2, this), eS(this, (i2) => {
        n2.insertBefore(i2.toDOM(t10, e10, r2), null);
      }), n2;
    }
    insert(t10, e10) {
      null !== this.doc ? tY(this.doc, (r2) => {
        eD(r2, this, t10, e10);
      }) : this._prelimContent.splice(t10, 0, ...e10);
    }
    insertAfter(t10, e10) {
      if (null !== this.doc) tY(this.doc, (r2) => {
        ev(r2, this, t10 && t10 instanceof ey ? t10._item : t10, e10);
      });
      else {
        let r2 = this._prelimContent, n2 = null === t10 ? 0 : r2.findIndex((e11) => e11 === t10) + 1;
        if (0 === n2 && null !== t10) throw a.$("Reference item not found");
        r2.splice(n2, 0, ...e10);
      }
    }
    delete(t10, e10 = 1) {
      null !== this.doc ? tY(this.doc, (r2) => {
        eA(r2, this, t10, e10);
      }) : this._prelimContent.splice(t10, e10);
    }
    toArray() {
      return e_(this);
    }
    push(t10) {
      this.insert(this.length, t10);
    }
    unshift(t10) {
      this.insert(0, t10);
    }
    get(t10) {
      return eC(this, t10);
    }
    slice(t10 = 0, e10 = this.length) {
      return eb(this, t10, e10);
    }
    forEach(t10) {
      eS(this, t10);
    }
    _write(t10) {
      t10.writeTypeRef(rf);
    }
  }
  class e2 extends e8 {
    constructor(t10 = "UNDEFINED") {
      super(), this.nodeName = t10, this._prelimAttrs = /* @__PURE__ */ new Map();
    }
    get nextSibling() {
      let t10 = this._item ? this._item.next : null;
      return t10 ? t10.content.type : null;
    }
    get prevSibling() {
      let t10 = this._item ? this._item.prev : null;
      return t10 ? t10.content.type : null;
    }
    _integrate(t10, e10) {
      super._integrate(t10, e10), this._prelimAttrs.forEach((t11, e11) => {
        this.setAttribute(e11, t11);
      }), this._prelimAttrs = null;
    }
    _copy() {
      return new e2(this.nodeName);
    }
    clone() {
      let t10 = new e2(this.nodeName), e10 = this.getAttributes();
      return $.J(e10, (e11, r2) => {
        t10.setAttribute(r2, e11);
      }), t10.insert(0, this.toArray().map((t11) => t11 instanceof ey ? t11.clone() : t11)), t10;
    }
    toString() {
      let t10 = this.getAttributes(), e10 = [], r2 = [];
      for (let e11 in t10) r2.push(e11);
      r2.sort();
      let n2 = r2.length;
      for (let i3 = 0; i3 < n2; i3++) {
        let n3 = r2[i3];
        e10.push(n3 + '="' + t10[n3] + '"');
      }
      let i2 = this.nodeName.toLocaleLowerCase(), s2 = e10.length > 0 ? " " + e10.join(" ") : "";
      return `<${i2}${s2}>${super.toString()}</${i2}>`;
    }
    removeAttribute(t10) {
      null !== this.doc ? tY(this.doc, (e10) => {
        ex(e10, this, t10);
      }) : this._prelimAttrs.delete(t10);
    }
    setAttribute(t10, e10) {
      null !== this.doc ? tY(this.doc, (r2) => {
        eI(r2, this, t10, e10);
      }) : this._prelimAttrs.set(t10, e10);
    }
    getAttribute(t10) {
      return eM(this, t10);
    }
    hasAttribute(t10) {
      return eO(this, t10);
    }
    getAttributes(t10) {
      return t10 ? eT(this, t10) : eU(this);
    }
    toDOM(t10 = document, e10 = {}, r2) {
      let n2 = t10.createElement(this.nodeName), i2 = this.getAttributes();
      for (let t11 in i2) {
        let e11 = i2[t11];
        "string" == typeof e11 && n2.setAttribute(t11, e11);
      }
      return eS(this, (i3) => {
        n2.appendChild(i3.toDOM(t10, e10, r2));
      }), void 0 !== r2 && r2._createAssociation(n2, this), n2;
    }
    _write(t10) {
      t10.writeTypeRef(rg), t10.writeKey(this.nodeName);
    }
  }
  class e3 extends ea {
    constructor(t10, e10, r2) {
      super(t10, r2), this.childListChanged = false, this.attributesChanged = /* @__PURE__ */ new Set(), e10.forEach((t11) => {
        null === t11 ? this.childListChanged = true : this.attributesChanged.add(t11);
      });
    }
  }
  class e6 extends eW {
    constructor(t10) {
      super(), this.hookName = t10;
    }
    _copy() {
      return new e6(this.hookName);
    }
    clone() {
      let t10 = new e6(this.hookName);
      return this.forEach((e10, r2) => {
        t10.set(r2, e10);
      }), t10;
    }
    toDOM(t10 = document, e10 = {}, r2) {
      let n2, i2 = e10[this.hookName];
      return (n2 = void 0 !== i2 ? i2.createDom(this) : document.createElement(this.hookName)).setAttribute("data-yjs-hook", this.hookName), void 0 !== r2 && r2._createAssociation(n2, this), n2;
    }
    _write(t10) {
      t10.writeTypeRef(rp), t10.writeKey(this.hookName);
    }
  }
  class e7 extends e0 {
    get nextSibling() {
      let t10 = this._item ? this._item.next : null;
      return t10 ? t10.content.type : null;
    }
    get prevSibling() {
      let t10 = this._item ? this._item.prev : null;
      return t10 ? t10.content.type : null;
    }
    _copy() {
      return new e7();
    }
    clone() {
      let t10 = new e7();
      return t10.applyDelta(this.toDelta()), t10;
    }
    toDOM(t10 = document, e10, r2) {
      let n2 = t10.createTextNode(this.toString());
      return void 0 !== r2 && r2._createAssociation(n2, this), n2;
    }
    toString() {
      return this.toDelta().map((t10) => {
        let e10 = [];
        for (let r3 in t10.attributes) {
          let n2 = [];
          for (let e11 in t10.attributes[r3]) n2.push({ key: e11, value: t10.attributes[r3][e11] });
          n2.sort((t11, e11) => t11.key < e11.key ? -1 : 1), e10.push({ nodeName: r3, attrs: n2 });
        }
        e10.sort((t11, e11) => t11.nodeName < e11.nodeName ? -1 : 1);
        let r2 = "";
        for (let t11 = 0; t11 < e10.length; t11++) {
          let n2 = e10[t11];
          r2 += `<${n2.nodeName}`;
          for (let t12 = 0; t12 < n2.attrs.length; t12++) {
            let e11 = n2.attrs[t12];
            r2 += ` ${e11.key}="${e11.value}"`;
          }
          r2 += ">";
        }
        r2 += t10.insert;
        for (let t11 = e10.length - 1; t11 >= 0; t11--) r2 += `</${e10[t11].nodeName}>`;
        return r2;
      }).join("");
    }
    toJSON() {
      return this.toString();
    }
    _write(t10) {
      t10.writeTypeRef(rw);
    }
  }
  class e4 {
    constructor(t10, e10) {
      this.id = t10, this.length = e10;
    }
    get deleted() {
      throw a.n();
    }
    mergeWith(t10) {
      return false;
    }
    write(t10, e10, r2) {
      throw a.n();
    }
    integrate(t10, e10) {
      throw a.n();
    }
  }
  class e5 extends e4 {
    get deleted() {
      return true;
    }
    delete() {
    }
    mergeWith(t10) {
      return this.constructor === t10.constructor && (this.length += t10.length, true);
    }
    integrate(t10, e10) {
      e10 > 0 && (this.id.clock += e10, this.length -= e10), tW(t10.doc.store, this);
    }
    write(t10, e10) {
      t10.writeInfo(0), t10.writeLen(this.length - e10);
    }
    getMissing(t10, e10) {
      return null;
    }
  }
  class e9 {
    constructor(t10) {
      this.content = t10;
    }
    getLength() {
      return 1;
    }
    getContent() {
      return [this.content];
    }
    isCountable() {
      return true;
    }
    copy() {
      return new e9(this.content);
    }
    splice(t10) {
      throw a.n();
    }
    mergeWith(t10) {
      return false;
    }
    integrate(t10, e10) {
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      t10.writeBuf(this.content);
    }
    getRef() {
      return 3;
    }
  }
  class rt {
    constructor(t10) {
      this.len = t10;
    }
    getLength() {
      return this.len;
    }
    getContent() {
      return [];
    }
    isCountable() {
      return false;
    }
    copy() {
      return new rt(this.len);
    }
    splice(t10) {
      let e10 = new rt(this.len - t10);
      return this.len = t10, e10;
    }
    mergeWith(t10) {
      return this.len += t10.len, true;
    }
    integrate(t10, e10) {
      Z(t10.deleteSet, e10.id.client, e10.id.clock, this.len), e10.markDeleted();
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      t10.writeLen(this.len - e10);
    }
    getRef() {
      return 1;
    }
  }
  let re = (t10, e10) => new Y({ guid: t10, ...e10, shouldLoad: e10.shouldLoad || e10.autoLoad || false });
  class rr {
    constructor(t10) {
      t10._item && console.error("This document was already integrated as a sub-document. You should create a second instance instead with the same guid."), this.doc = t10;
      let e10 = {};
      this.opts = e10, t10.gc || (e10.gc = false), t10.autoLoad && (e10.autoLoad = true), null !== t10.meta && (e10.meta = t10.meta);
    }
    getLength() {
      return 1;
    }
    getContent() {
      return [this.doc];
    }
    isCountable() {
      return true;
    }
    copy() {
      return new rr(re(this.doc.guid, this.opts));
    }
    splice(t10) {
      throw a.n();
    }
    mergeWith(t10) {
      return false;
    }
    integrate(t10, e10) {
      this.doc._item = e10, t10.subdocsAdded.add(this.doc), this.doc.shouldLoad && t10.subdocsLoaded.add(this.doc);
    }
    delete(t10) {
      t10.subdocsAdded.has(this.doc) ? t10.subdocsAdded.delete(this.doc) : t10.subdocsRemoved.add(this.doc);
    }
    gc(t10) {
    }
    write(t10, e10) {
      t10.writeString(this.doc.guid), t10.writeAny(this.opts);
    }
    getRef() {
      return 9;
    }
  }
  class rn {
    constructor(t10) {
      this.embed = t10;
    }
    getLength() {
      return 1;
    }
    getContent() {
      return [this.embed];
    }
    isCountable() {
      return true;
    }
    copy() {
      return new rn(this.embed);
    }
    splice(t10) {
      throw a.n();
    }
    mergeWith(t10) {
      return false;
    }
    integrate(t10, e10) {
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      t10.writeJSON(this.embed);
    }
    getRef() {
      return 5;
    }
  }
  class ri {
    constructor(t10, e10) {
      this.key = t10, this.value = e10;
    }
    getLength() {
      return 1;
    }
    getContent() {
      return [];
    }
    isCountable() {
      return false;
    }
    copy() {
      return new ri(this.key, this.value);
    }
    splice(t10) {
      throw a.n();
    }
    mergeWith(t10) {
      return false;
    }
    integrate(t10, e10) {
      let r2 = e10.parent;
      r2._searchMarker = null, r2._hasFormatting = true;
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      t10.writeKey(this.key), t10.writeJSON(this.value);
    }
    getRef() {
      return 6;
    }
  }
  class rs {
    constructor(t10) {
      this.arr = t10;
    }
    getLength() {
      return this.arr.length;
    }
    getContent() {
      return this.arr;
    }
    isCountable() {
      return true;
    }
    copy() {
      return new rs(this.arr);
    }
    splice(t10) {
      let e10 = new rs(this.arr.slice(t10));
      return this.arr = this.arr.slice(0, t10), e10;
    }
    mergeWith(t10) {
      return this.arr = this.arr.concat(t10.arr), true;
    }
    integrate(t10, e10) {
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      let r2 = this.arr.length;
      t10.writeLen(r2 - e10);
      for (let n2 = e10; n2 < r2; n2++) {
        let e11 = this.arr[n2];
        t10.writeString(void 0 === e11 ? "undefined" : JSON.stringify(e11));
      }
    }
    getRef() {
      return 2;
    }
  }
  let rl = "development" === f.u("node_env");
  class ro {
    constructor(t10) {
      this.arr = t10, rl && $.A(t10);
    }
    getLength() {
      return this.arr.length;
    }
    getContent() {
      return this.arr;
    }
    isCountable() {
      return true;
    }
    copy() {
      return new ro(this.arr);
    }
    splice(t10) {
      let e10 = new ro(this.arr.slice(t10));
      return this.arr = this.arr.slice(0, t10), e10;
    }
    mergeWith(t10) {
      return this.arr = this.arr.concat(t10.arr), true;
    }
    integrate(t10, e10) {
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      let r2 = this.arr.length;
      t10.writeLen(r2 - e10);
      for (let n2 = e10; n2 < r2; n2++) {
        let e11 = this.arr[n2];
        t10.writeAny(e11);
      }
    }
    getRef() {
      return 8;
    }
  }
  class rc {
    constructor(t10) {
      this.str = t10;
    }
    getLength() {
      return this.str.length;
    }
    getContent() {
      return this.str.split("");
    }
    isCountable() {
      return true;
    }
    copy() {
      return new rc(this.str);
    }
    splice(t10) {
      let e10 = new rc(this.str.slice(t10));
      this.str = this.str.slice(0, t10);
      let r2 = this.str.charCodeAt(t10 - 1);
      return r2 >= 55296 && r2 <= 56319 && (this.str = this.str.slice(0, t10 - 1) + "\uFFFD", e10.str = "\uFFFD" + e10.str.slice(1)), e10;
    }
    mergeWith(t10) {
      return this.str += t10.str, true;
    }
    integrate(t10, e10) {
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      t10.writeString(0 === e10 ? this.str : this.str.slice(e10));
    }
    getRef() {
      return 4;
    }
  }
  let rh = [(t10) => new e$(), (t10) => new eW(), (t10) => new e0(), (t10) => new e2(t10.readKey()), (t10) => new e8(), (t10) => new e6(t10.readKey()), (t10) => new e7()], ra = 0, ru = 1, rd = 2, rg = 3, rf = 4, rp = 5, rw = 6;
  class rm {
    constructor(t10) {
      this.type = t10;
    }
    getLength() {
      return 1;
    }
    getContent() {
      return [this.type];
    }
    isCountable() {
      return true;
    }
    copy() {
      return new rm(this.type._copy());
    }
    splice(t10) {
      throw a.n();
    }
    mergeWith(t10) {
      return false;
    }
    integrate(t10, e10) {
      this.type._integrate(t10.doc, e10);
    }
    delete(t10) {
      let e10 = this.type._start;
      for (; null !== e10; ) e10.deleted ? e10.id.clock < (t10.beforeState.get(e10.id.client) || 0) && t10._mergeStructs.push(e10) : e10.delete(t10), e10 = e10.right;
      this.type._map.forEach((e11) => {
        e11.deleted ? e11.id.clock < (t10.beforeState.get(e11.id.client) || 0) && t10._mergeStructs.push(e11) : e11.delete(t10);
      }), t10.changed.delete(this.type);
    }
    gc(t10) {
      let e10 = this.type._start;
      for (; null !== e10; ) e10.gc(t10, true), e10 = e10.right;
      this.type._start = null, this.type._map.forEach((e11) => {
        for (; null !== e11; ) e11.gc(t10, true), e11 = e11.left;
      }), this.type._map = /* @__PURE__ */ new Map();
    }
    write(t10, e10) {
      this.type._write(t10);
    }
    getRef() {
      return 7;
    }
  }
  let rk = (t10, e10) => {
    let r2, n2 = e10, i2 = 0;
    do
      i2 > 0 && (n2 = tb(n2.client, n2.clock + i2)), r2 = tV(t10, n2), i2 = n2.clock - r2.id.clock, n2 = r2.redone;
    while (null !== n2 && r2 instanceof rE);
    return { item: r2, diff: i2 };
  }, ry = (t10, e10) => {
    for (; null !== t10 && t10.keep !== e10; ) t10.keep = e10, t10 = t10.parent._item;
  }, rb = (t10, e10, r2) => {
    let { client: n2, clock: i2 } = e10.id, s2 = new rE(tb(n2, i2 + r2), e10, tb(n2, i2 + r2 - 1), e10.right, e10.rightOrigin, e10.parent, e10.parentSub, e10.content.splice(r2));
    return e10.deleted && s2.markDeleted(), e10.keep && (s2.keep = true), null !== e10.redone && (s2.redone = tb(e10.redone.client, e10.redone.clock + r2)), e10.right = s2, null !== s2.right && (s2.right.left = s2), t10._mergeStructs.push(s2), null !== s2.parentSub && null === s2.right && s2.parent._map.set(s2.parentSub, s2), e10.length = r2, s2;
  }, r_ = (t10, e10) => r.w(t10, (t11) => z(t11.deletions, e10)), rS = (t10, e10, r2, n2, i2, s2) => {
    let l2, o2 = t10.doc, c2 = o2.store, h2 = o2.clientID, a2 = e10.redone;
    if (null !== a2) return tj(t10, a2);
    let u2 = e10.parent._item, d2 = null;
    if (null !== u2 && true === u2.deleted) {
      if (null === u2.redone && (!r2.has(u2) || null === rS(t10, u2, r2, n2, i2, s2))) return null;
      for (; null !== u2.redone; ) u2 = tj(t10, u2.redone);
    }
    let g2 = null === u2 ? e10.parent : u2.content.type;
    if (null === e10.parentSub) {
      for (d2 = e10.left, l2 = e10; null !== d2; ) {
        let e11 = d2;
        for (; null !== e11 && e11.parent._item !== u2; ) e11 = null === e11.redone ? null : tj(t10, e11.redone);
        if (null !== e11 && e11.parent._item === u2) {
          d2 = e11;
          break;
        }
        d2 = d2.left;
      }
      for (; null !== l2; ) {
        let e11 = l2;
        for (; null !== e11 && e11.parent._item !== u2; ) e11 = null === e11.redone ? null : tj(t10, e11.redone);
        if (null !== e11 && e11.parent._item === u2) {
          l2 = e11;
          break;
        }
        l2 = l2.right;
      }
    } else {
      if (l2 = null, e10.right && !i2) {
        for (d2 = e10; null !== d2 && null !== d2.right && (d2.right.redone || z(n2, d2.right.id) || r_(s2.undoStack, d2.right.id) || r_(s2.redoStack, d2.right.id)); ) for (d2 = d2.right; d2.redone; ) d2 = tj(t10, d2.redone);
        if (d2 && null !== d2.right) return null;
      } else d2 = g2._map.get(e10.parentSub) || null;
      null !== d2 && d2.parent._item !== u2 && (d2 = g2._map.get(e10.parentSub) || null);
    }
    let f2 = tR(c2, h2), p2 = tb(h2, f2), w2 = new rE(p2, d2, d2 && d2.lastId, l2, l2 && l2.id, g2, e10.parentSub, e10.content.copy());
    return e10.redone = p2, ry(w2, true), w2.integrate(t10, 0), w2;
  };
  class rE extends e4 {
    constructor(t10, e10, r2, n2, i2, s2, l2, o2) {
      super(t10, o2.getLength()), this.origin = r2, this.left = e10, this.right = n2, this.rightOrigin = i2, this.parent = s2, this.parentSub = l2, this.redone = null, this.content = o2, this.info = this.content.isCountable() ? u.c : 0;
    }
    set marker(t10) {
      (this.info & u.I) > 0 !== t10 && (this.info ^= u.I);
    }
    get marker() {
      return (this.info & u.I) > 0;
    }
    get keep() {
      return (this.info & u.U) > 0;
    }
    set keep(t10) {
      this.keep !== t10 && (this.info ^= u.U);
    }
    get countable() {
      return (this.info & u.c) > 0;
    }
    get deleted() {
      return (this.info & u.a) > 0;
    }
    set deleted(t10) {
      this.deleted !== t10 && (this.info ^= u.a);
    }
    markDeleted() {
      this.info |= u.a;
    }
    getMissing(t10, e10) {
      if (this.origin && this.origin.client !== this.id.client && this.origin.clock >= tR(e10, this.origin.client)) return this.origin.client;
      if (this.rightOrigin && this.rightOrigin.client !== this.id.client && this.rightOrigin.clock >= tR(e10, this.rightOrigin.client)) return this.rightOrigin.client;
      if (this.parent && this.parent.constructor === tk && this.id.client !== this.parent.client && this.parent.clock >= tR(e10, this.parent.client)) return this.parent.client;
      if (this.origin && (this.left = tP(t10, e10, this.origin), this.origin = this.left.lastId), this.rightOrigin && (this.right = tj(t10, this.rightOrigin), this.rightOrigin = this.right.id), this.left && this.left.constructor === e5 || this.right && this.right.constructor === e5) this.parent = null;
      else if (this.parent) {
        if (this.parent.constructor === tk) {
          let t11 = tV(e10, this.parent);
          t11.constructor === e5 ? this.parent = null : this.parent = t11.content.type;
        }
      } else this.left && this.left.constructor === rE ? (this.parent = this.left.parent, this.parentSub = this.left.parentSub) : this.right && this.right.constructor === rE && (this.parent = this.right.parent, this.parentSub = this.right.parentSub);
      return null;
    }
    integrate(t10, e10) {
      if (e10 > 0 && (this.id.clock += e10, this.left = tP(t10, t10.doc.store, tb(this.id.client, this.id.clock - 1)), this.origin = this.left.lastId, this.content = this.content.splice(e10), this.length -= e10), this.parent) {
        if (!this.left && (!this.right || null !== this.right.left) || this.left && this.left.right !== this.right) {
          let e11, r2 = this.left;
          if (null !== r2) e11 = r2.right;
          else if (null !== this.parentSub) for (e11 = this.parent._map.get(this.parentSub) || null; null !== e11 && null !== e11.left; ) e11 = e11.left;
          else e11 = this.parent._start;
          let n2 = /* @__PURE__ */ new Set(), i2 = /* @__PURE__ */ new Set();
          for (; null !== e11 && e11 !== this.right; ) {
            if (i2.add(e11), n2.add(e11), ty(this.origin, e11.origin)) {
              if (e11.id.client < this.id.client) r2 = e11, n2.clear();
              else if (ty(this.rightOrigin, e11.rightOrigin)) break;
            } else if (null !== e11.origin && i2.has(tV(t10.doc.store, e11.origin))) n2.has(tV(t10.doc.store, e11.origin)) || (r2 = e11, n2.clear());
            else break;
            e11 = e11.right;
          }
          this.left = r2;
        }
        if (null !== this.left) {
          let t11 = this.left.right;
          this.right = t11, this.left.right = this;
        } else {
          let t11;
          if (null !== this.parentSub) for (t11 = this.parent._map.get(this.parentSub) || null; null !== t11 && null !== t11.left; ) t11 = t11.left;
          else t11 = this.parent._start, this.parent._start = this;
          this.right = t11;
        }
        null !== this.right ? this.right.left = this : null !== this.parentSub && (this.parent._map.set(this.parentSub, this), null !== this.left && this.left.delete(t10)), null === this.parentSub && this.countable && !this.deleted && (this.parent._length += this.length), tW(t10.doc.store, this), this.content.integrate(t10, this), tK(t10, this.parent, this.parentSub), (null !== this.parent._item && this.parent._item.deleted || null !== this.parentSub && null !== this.right) && this.delete(t10);
      } else new e5(this.id, this.length).integrate(t10, 0);
    }
    get next() {
      let t10 = this.right;
      for (; null !== t10 && t10.deleted; ) t10 = t10.right;
      return t10;
    }
    get prev() {
      let t10 = this.left;
      for (; null !== t10 && t10.deleted; ) t10 = t10.left;
      return t10;
    }
    get lastId() {
      return 1 === this.length ? this.id : tb(this.id.client, this.id.clock + this.length - 1);
    }
    mergeWith(t10) {
      if (this.constructor === t10.constructor && ty(t10.origin, this.lastId) && this.right === t10 && ty(this.rightOrigin, t10.rightOrigin) && this.id.client === t10.id.client && this.id.clock + this.length === t10.id.clock && this.deleted === t10.deleted && null === this.redone && null === t10.redone && this.content.constructor === t10.content.constructor && this.content.mergeWith(t10.content)) {
        let e10 = this.parent._searchMarker;
        return e10 && e10.forEach((e11) => {
          e11.p === t10 && (e11.p = this, !this.deleted && this.countable && (e11.index -= this.length));
        }), t10.keep && (this.keep = true), this.right = t10.right, null !== this.right && (this.right.left = this), this.length += t10.length, true;
      }
      return false;
    }
    delete(t10) {
      if (!this.deleted) {
        let e10 = this.parent;
        this.countable && null === this.parentSub && (e10._length -= this.length), this.markDeleted(), Z(t10.deleteSet, this.id.client, this.id.clock, this.length), tK(t10, e10, this.parentSub), this.content.delete(t10);
      }
    }
    gc(t10, e10) {
      if (!this.deleted) throw a.e();
      if (this.content.gc(t10), e10) {
        var r2;
        let e11;
        r2 = new e5(this.id, this.length), (e11 = t10.clients.get(this.id.client))[tF(e11, this.id.clock)] = r2;
      } else this.content = new rt(this.length);
    }
    write(t10, e10) {
      let r2 = e10 > 0 ? tb(this.id.client, this.id.clock + e10 - 1) : this.origin, n2 = this.rightOrigin, i2 = this.parentSub, s2 = this.content.getRef() & u.X | (null === r2 ? 0 : u.W) | (null === n2 ? 0 : u.Q) | (null === i2 ? 0 : u.C);
      if (t10.writeInfo(s2), null !== r2 && t10.writeLeftID(r2), null !== n2 && t10.writeRightID(n2), null === r2 && null === n2) {
        let e11 = this.parent;
        if (void 0 !== e11._item) {
          let r3 = e11._item;
          if (null === r3) {
            let r4 = tE(e11);
            t10.writeParentInfo(true), t10.writeString(r4);
          } else t10.writeParentInfo(false), t10.writeLeftID(r3.id);
        } else e11.constructor === String ? (t10.writeParentInfo(true), t10.writeString(e11)) : e11.constructor === tk ? (t10.writeParentInfo(false), t10.writeLeftID(e11)) : a.e();
        null !== i2 && t10.writeString(i2);
      }
      this.content.write(t10, e10);
    }
  }
  let rC = (t10, e10) => rv[e10 & u.X](t10), rv = [() => {
    a.e();
  }, (t10) => new rt(t10.readLen()), (t10) => {
    let e10 = t10.readLen(), r2 = [];
    for (let n2 = 0; n2 < e10; n2++) {
      let e11 = t10.readString();
      "undefined" === e11 ? r2.push(void 0) : r2.push(JSON.parse(e11));
    }
    return new rs(r2);
  }, (t10) => new e9(t10.readBuf()), (t10) => new rc(t10.readString()), (t10) => new rn(t10.readJSON()), (t10) => new ri(t10.readKey(), t10.readJSON()), (t10) => new rm(rh[t10.readTypeRef()](t10)), (t10) => {
    let e10 = t10.readLen(), r2 = [];
    for (let n2 = 0; n2 < e10; n2++) r2.push(t10.readAny());
    return new ro(r2);
  }, (t10) => new rr(re(t10.readString(), t10.readAny())), () => {
    a.e();
  }];
  class rD extends e4 {
    get deleted() {
      return true;
    }
    delete() {
    }
    mergeWith(t10) {
      return this.constructor === t10.constructor && (this.length += t10.length, true);
    }
    integrate(t10, e10) {
      a.e();
    }
    write(t10, e10) {
      t10.writeInfo(10), s.Z(t10.restEncoder, this.length - e10);
    }
    getMissing(t10, e10) {
      return null;
    }
  }
  let rA = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : t.g, rx = "__ $YJS$ __";
  true === rA[rx] && console.error("Yjs was already imported. This breaks constructor checks and will lead to issues! - https://github.com/yjs/yjs/issues/438"), rA[rx] = true, t.s(["AbsolutePosition", 0, tD, "AbstractConnector", 0, R, "AbstractStruct", 0, e4, "AbstractType", 0, ey, "Array", 0, e$, "ContentAny", 0, ro, "ContentBinary", 0, e9, "ContentDeleted", 0, rt, "ContentDoc", 0, rr, "ContentEmbed", 0, rn, "ContentFormat", 0, ri, "ContentJSON", 0, rs, "ContentString", 0, rc, "ContentType", 0, rm, "Doc", 0, Y, "GC", 0, e5, "ID", 0, tk, "Item", 0, rE, "Map", 0, eW, "PermanentUserData", 0, class {
    constructor(t10, e10 = t10.getMap("users")) {
      let r2 = /* @__PURE__ */ new Map();
      this.yusers = e10, this.doc = t10, this.clients = /* @__PURE__ */ new Map(), this.dss = r2;
      let n2 = (t11, e11) => {
        let r3 = t11.get("ds"), n3 = t11.get("ids"), i2 = (t12) => this.clients.set(t12, e11);
        r3.observe((t12) => {
          t12.changes.added.forEach((t13) => {
            t13.content.getContent().forEach((t14) => {
              t14 instanceof Uint8Array && this.dss.set(e11, P([this.dss.get(e11) || J(), X(new q(l.i(t14)))]));
            });
          });
        }), this.dss.set(e11, P(r3.map((t12) => X(new q(l.i(t12)))))), n3.observe((t12) => t12.changes.added.forEach((t13) => t13.content.getContent().forEach(i2))), n3.forEach(i2);
      };
      e10.observe((t11) => {
        t11.keysChanged.forEach((t12) => n2(e10.get(t12), t12));
      }), e10.forEach(n2);
    }
    setUserMapping(t10, e10, r2, { filter: n2 = () => true } = {}) {
      let i2 = this.yusers, s2 = i2.get(r2);
      s2 || ((s2 = new eW()).set("ids", new e$()), s2.set("ds", new e$()), i2.set(r2, s2)), s2.get("ids").push([e10]), i2.observe((t11) => {
        setTimeout(() => {
          let t12 = i2.get(r2);
          if (t12 !== s2) {
            s2 = t12, this.clients.forEach((t13, e12) => {
              r2 === t13 && s2.get("ids").push([e12]);
            });
            let e11 = new tn(), n3 = this.dss.get(r2);
            n3 && (K(e11, n3), s2.get("ds").push([e11.toUint8Array()]));
          }
        }, 0);
      }), t10.on("afterTransaction", (t11) => {
        setTimeout(() => {
          let e11 = s2.get("ds"), r3 = t11.deleteSet;
          if (t11.local && r3.clients.size > 0 && n2(t11, r3)) {
            let t12 = new tn();
            K(t12, r3), e11.push([t12.toUint8Array()]);
          }
        });
      });
    }
    getUserByClientId(t10) {
      return this.clients.get(t10) || null;
    }
    getUserByDeletedId(t10) {
      for (let [e10, r2] of this.dss.entries()) if (z(r2, t10)) return e10;
      return null;
    }
  }, "RelativePosition", 0, tv, "Skip", 0, rD, "Snapshot", 0, tx, "Text", 0, e0, "Transaction", 0, tJ, "UndoManager", 0, t8, "UpdateDecoderV1", 0, tt, "UpdateDecoderV2", 0, tr, "UpdateEncoderV1", 0, ti, "UpdateEncoderV2", 0, tl, "XmlElement", 0, e2, "XmlFragment", 0, e8, "XmlHook", 0, e6, "XmlText", 0, e7, "YArrayEvent", 0, eL, "YEvent", 0, ea, "YMapEvent", 0, eR, "YTextEvent", 0, eq, "YXmlEvent", 0, e3, "applyUpdate", 0, (t10, e10, r2) => th(t10, e10, r2, tt), "applyUpdateV2", 0, th, "cleanupYTextFormatting", 0, eG, "compareIDs", 0, ty, "compareRelativePositions", 0, (t10, e10) => t10 === e10 || null !== t10 && null !== e10 && t10.tname === e10.tname && ty(t10.item, e10.item) && ty(t10.type, e10.type) && t10.assoc === e10.assoc, "convertUpdateFormatV1ToV2", 0, (t10) => el(t10, d.B, tt, tl), "convertUpdateFormatV2ToV1", 0, ec, "createAbsolutePositionFromRelativePosition", 0, (t10, e10, r2 = true) => {
    let n2 = e10.store, i2 = t10.item, s2 = t10.type, l2 = t10.tname, o2 = t10.assoc, c2 = null, h2 = 0;
    if (null !== i2) {
      let t11, e11;
      if (tR(n2, i2.client) <= i2.clock) return null;
      let s3 = r2 ? rk(n2, i2) : (t11 = tV(n2, i2), e11 = i2.clock - t11.id.clock, { item: t11, diff: e11 }), l3 = s3.item;
      if (!(l3 instanceof rE)) return null;
      if (null === (c2 = l3.parent)._item || !c2._item.deleted) {
        h2 = l3.deleted || !l3.countable ? 0 : s3.diff + (o2 >= 0 ? 0 : 1);
        let t12 = l3.left;
        for (; null !== t12; ) !t12.deleted && t12.countable && (h2 += t12.length), t12 = t12.left;
      }
    } else {
      if (null !== l2) c2 = e10.get(l2);
      else if (null !== s2) {
        if (tR(n2, s2.client) <= s2.clock) return null;
        let { item: t11 } = r2 ? rk(n2, s2) : { item: tV(n2, s2) };
        if (!(t11 instanceof rE) || !(t11.content instanceof rm)) return null;
        c2 = t11.content.type;
      } else throw a.e();
      h2 = o2 >= 0 ? c2._length : 0;
    }
    return ((t11, e11, r3 = 0) => new tD(t11, e11, r3))(c2, h2, t10.assoc);
  }, "createDeleteSet", 0, J, "createDeleteSetFromStructStore", 0, B, "createDocFromSnapshot", 0, (t10, e10, r2 = new Y()) => {
    if (t10.gc) throw Error("Garbage-collection must be disabled in `originDoc`!");
    let { sv: n2, ds: i2 } = e10, l2 = new tl();
    return t10.transact((e11) => {
      let r3 = 0;
      for (let [i3, o2] of (n2.forEach((t11) => {
        t11 > 0 && r3++;
      }), s.Z(l2.restEncoder, r3), n2)) {
        if (0 === o2) continue;
        o2 < tR(t10.store, i3) && tj(e11, tb(i3, o2));
        let r4 = t10.store.clients.get(i3) || [], n3 = tF(r4, o2 - 1);
        s.Z(l2.restEncoder, n3 + 1), l2.writeClient(i3), s.Z(l2.restEncoder, 0);
        for (let t11 = 0; t11 <= n3; t11++) r4[t11].write(l2, 0);
      }
      K(l2, i2);
    }), th(r2, l2.toUint8Array(), "snapshot"), r2;
  }, "createID", 0, tb, "createRelativePositionFromJSON", 0, (t10) => new tv(null == t10.type ? null : tb(t10.type.client, t10.type.clock), t10.tname ?? null, null == t10.item ? null : tb(t10.item.client, t10.item.clock), null == t10.assoc ? 0 : t10.assoc), "createRelativePositionFromTypeIndex", 0, (t10, e10, r2 = 0) => {
    let n2 = t10._start;
    if (r2 < 0) {
      if (0 === e10) return tA(t10, null, r2);
      e10--;
    }
    for (; null !== n2; ) {
      if (!n2.deleted && n2.countable) {
        if (n2.length > e10) return tA(t10, tb(n2.id.client, n2.id.clock + e10), r2);
        e10 -= n2.length;
      }
      if (null === n2.right && r2 < 0) return tA(t10, n2.lastId, r2);
      n2 = n2.right;
    }
    return tA(t10, null, r2);
  }, "createSnapshot", 0, tU, "decodeRelativePosition", 0, (t10) => ((t11) => {
    let e10 = null, r2 = null, n2 = null;
    switch (l.W(t11)) {
      case 0:
        n2 = tS(t11);
        break;
      case 1:
        r2 = l.V(t11);
        break;
      case 2:
        e10 = tS(t11);
    }
    return new tv(e10, r2, n2, l.D(t11) ? l.b(t11) : 0);
  })(l.i(t10)), "decodeSnapshot", 0, (t10) => tM(t10, new q(l.i(t10))), "decodeSnapshotV2", 0, tM, "decodeStateVector", 0, td, "decodeUpdate", 0, (t10) => t6(t10, tt), "decodeUpdateV2", 0, t6, "diffUpdate", 0, (t10, e10) => er(t10, e10, tt, ti), "diffUpdateV2", 0, er, "emptySnapshot", 0, tO, "encodeRelativePosition", 0, (t10) => {
    let e10 = s.F();
    return ((t11, e11) => {
      let { type: r2, tname: n2, item: i2, assoc: l2 } = e11;
      if (null !== i2) s.Z(t11, 0), t_(t11, i2);
      else if (null !== n2) s.z(t11, 1), s.T(t11, n2);
      else if (null !== r2) s.z(t11, 2), t_(t11, r2);
      else throw a.e();
      return s.x(t11, l2);
    })(e10, t10), s.m(e10);
  }, "encodeSnapshot", 0, (t10) => tI(t10, new tn()), "encodeSnapshotV2", 0, tI, "encodeStateAsUpdate", 0, (t10, e10) => ta(t10, e10, new ti()), "encodeStateAsUpdateV2", 0, ta, "encodeStateVector", 0, (t10) => ((t11, e10 = new ts()) => (t11 instanceof Map ? tg(e10, t11) : tg(e10, t$(t11.store)), e10.toUint8Array()))(t10, new tn()), "encodeStateVectorFromUpdate", 0, (t10) => t5(t10, tn, tt), "encodeStateVectorFromUpdateV2", 0, t5, "equalDeleteSets", 0, G, "equalSnapshots", 0, (t10, e10) => {
    let r2 = t10.ds.clients, n2 = e10.ds.clients, i2 = t10.sv, s2 = e10.sv;
    if (i2.size !== s2.size || r2.size !== n2.size) return false;
    for (let [t11, e11] of i2.entries()) if (s2.get(t11) !== e11) return false;
    for (let [t11, e11] of r2.entries()) {
      let r3 = n2.get(t11) || [];
      if (e11.length !== r3.length) return false;
      for (let t12 = 0; t12 < e11.length; t12++) {
        let n3 = e11[t12], i3 = r3[t12];
        if (n3.clock !== i3.clock || n3.len !== i3.len) return false;
      }
    }
    return true;
  }, "findIndexSS", 0, tF, "findRootTypeKey", 0, tE, "getItem", 0, tV, "getItemCleanEnd", 0, tP, "getItemCleanStart", 0, tj, "getState", 0, tR, "getTypeChildren", 0, (t10) => {
    t10.doc ?? ed();
    let e10 = t10._start, r2 = [];
    for (; e10; ) r2.push(e10), e10 = e10.right;
    return r2;
  }, "isDeleted", 0, z, "isParentOf", 0, tC, "iterateDeletedStructs", 0, V, "logType", 0, (t10) => {
    let e10 = [], r2 = t10._start;
    for (; r2; ) e10.push(r2), r2 = r2.right;
    console.log("Children: ", e10), console.log("Children content: ", e10.filter((t11) => !t11.deleted).map((t11) => t11.content));
  }, "logUpdate", 0, (t10) => t3(t10, tt), "logUpdateV2", 0, t3, "mergeDeleteSets", 0, P, "mergeUpdates", 0, t4, "mergeUpdatesV2", 0, ee, "obfuscateUpdate", 0, (t10, e10) => el(t10, eo(e10), tt, ti), "obfuscateUpdateV2", 0, (t10, e10) => el(t10, eo(e10), tr, tl), "parseUpdateMeta", 0, (t10) => t9(t10, tt), "parseUpdateMetaV2", 0, t9, "readUpdate", 0, (t10, e10, r2) => tc(t10, e10, r2, new tt(t10)), "readUpdateV2", 0, tc, "relativePositionToJSON", 0, (t10) => {
    let e10 = {};
    return t10.type && (e10.type = t10.type), t10.tname && (e10.tname = t10.tname), t10.item && (e10.item = t10.item), null != t10.assoc && (e10.assoc = t10.assoc), e10;
  }, "snapshot", 0, (t10) => tU(B(t10.store), t$(t10.store)), "snapshotContainsUpdate", 0, (t10, e10) => ((t11, e11, r2 = tr) => {
    let n2 = new r2(l.i(e11)), i2 = new t2(n2, false);
    for (let e12 = i2.curr; null !== e12; e12 = i2.next()) if ((t11.sv.get(e12.id.client) || 0) < e12.id.clock + e12.length) return false;
    let s2 = P([t11.ds, X(n2)]);
    return G(t11.ds, s2);
  })(t10, e10, tt), "transact", 0, tY, "tryGc", 0, (t10, e10, r2) => {
    tH(t10, e10, r2), tG(t10, e10);
  }, "typeListToArraySnapshot", 0, (t10, e10) => {
    let r2 = [], n2 = t10._start;
    for (; null !== n2; ) {
      if (n2.countable && tT(n2, e10)) {
        let t11 = n2.content.getContent();
        for (let e11 = 0; e11 < t11.length; e11++) r2.push(t11[e11]);
      }
      n2 = n2.right;
    }
    return r2;
  }, "typeMapGetAllSnapshot", 0, eT, "typeMapGetSnapshot", 0, (t10, e10, r2) => {
    let n2 = t10._map.get(e10) || null;
    for (; null !== n2 && (!r2.sv.has(n2.id.client) || n2.id.clock >= (r2.sv.get(n2.id.client) || 0)); ) n2 = n2.left;
    return null !== n2 && tT(n2, r2) ? n2.content.getContent()[n2.length - 1] : void 0;
  }], 802818);
}]);
