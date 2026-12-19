function _t(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: cn } = Object.prototype, { getPrototypeOf: J } = Object, { iterator: me, toStringTag: At } = Symbol, de = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), Tt = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), Pt = (e, t, n) => e === Object.prototype || !n && t === null, ln = (e) => {
  if (!Object.isExtensible(e)) return false;
  const t = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every((n) => {
    if (Tt(n)) return false;
    const r = Object.getOwnPropertyDescriptor(e, n);
    return !!r && r.configurable && r.writable === true;
  });
}, pe = (e, t) => {
  let n = e;
  const r = [];
  for (; n != null; ) {
    if (r.indexOf(n) !== -1) return false;
    r.push(n);
    const s = J(n);
    if (Pt(n, s, n === e)) return false;
    if (de(n, t)) return true;
    n = s;
  }
  return false;
}, un = (e, t) => e != null && pe(e, t) ? e[t] : void 0, fn = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function") return e;
  const t = J(e);
  if (t === null && ln(e)) return e;
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), s = [];
  let o = e;
  for (; o != null && s.indexOf(o) === -1; ) {
    s.push(o);
    const i = o === e ? t : J(o);
    if (Pt(o, i, o === e)) break;
    const c = Object.getOwnPropertyNames(o);
    Object.getOwnPropertySymbols && c.push(...Object.getOwnPropertySymbols(o));
    for (const l of c) Tt(l) || de(r, l) || (n[l] = e[l], r[l] = true);
    o = i;
  }
  return n;
}, Ve = /* @__PURE__ */ ((e) => (t) => {
  const n = cn.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), j = (e) => (e = e.toLowerCase(), (t) => Ve(t) === e), Ce = (e) => (t) => typeof t === e, { isArray: Y } = Array, ee = Ce("undefined");
function se(e) {
  return e !== null && !ee(e) && e.constructor !== null && !ee(e.constructor) && F(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const xt = j("ArrayBuffer");
function dn(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && xt(e.buffer), t;
}
const pn = Ce("string"), F = Ce("function"), Ct = Ce("number"), oe = (e) => e !== null && typeof e == "object", hn = (e) => e === true || e === false, Se = (e) => {
  if (!oe(e)) return false;
  const t = J(e);
  return (t === null || t === Object.prototype || J(t) === null) && !pe(e, At) && !pe(e, me);
}, mn = (e) => {
  if (!oe(e) || se(e)) return false;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return false;
  }
}, yn = j("Date"), wn = j("File"), bn = (e) => !!(e && typeof e.uri < "u"), gn = (e) => e && typeof e.getParts < "u", En = j("Blob"), On = j("FileList"), Rn = j("Set"), Sn = (e) => oe(e) && F(e.pipe);
function _n() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const st = _n(), ot = typeof st.FormData < "u" ? st.FormData : void 0, An = (e) => {
  if (!e) return false;
  if (ot && e instanceof ot) return true;
  const t = J(e);
  if (!t || t === Object.prototype || !F(e.append)) return false;
  const n = Ve(e);
  return n === "formdata" || n === "object" && F(e.toString) && e.toString() === "[object FormData]";
}, Tn = j("URLSearchParams"), [Pn, xn, Cn, Nn] = ["ReadableStream", "Request", "Response", "Headers"].map(j), Dn = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function ye(e, t, { allOwnKeys: n = false } = {}) {
  if (e === null || typeof e > "u") return;
  let r, s;
  if (typeof e != "object" && (e = [e]), Y(e)) for (r = 0, s = e.length; r < s; r++) t.call(null, e[r], r, e);
  else {
    if (se(e)) return;
    const o = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = o.length;
    let c;
    for (r = 0; r < i; r++) c = o[r], t.call(null, e[c], c, e);
  }
}
function Nt(e, t) {
  if (se(e)) return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, s;
  for (; r-- > 0; ) if (s = n[r], t === s.toLowerCase()) return s;
  return null;
}
const Q = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Dt = (e) => !ee(e) && e !== Q;
function ve(...e) {
  const { caseless: t, skipUndefined: n } = Dt(this) && this || {}, r = {}, s = (o, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype") return;
    const c = t && typeof i == "string" && Nt(r, i) || i, l = de(r, c) ? r[c] : void 0;
    Se(l) && Se(o) ? r[c] = ve(l, o) : Se(o) ? r[c] = ve({}, o) : Y(o) ? r[c] = o.slice() : (!n || !ee(o)) && (r[c] = o);
  };
  for (let o = 0, i = e.length; o < i; o++) {
    const c = e[o];
    if (!c || se(c) || (ye(c, s), typeof c != "object" || Y(c))) continue;
    const l = Object.getOwnPropertySymbols(c);
    for (let d = 0; d < l.length; d++) {
      const f = l[d];
      $n.call(c, f) && s(c[f], f);
    }
  }
  return r;
}
const Ln = (e, t, n, { allOwnKeys: r } = {}) => (ye(t, (s, o) => {
  n && F(s) ? Object.defineProperty(e, o, { __proto__: null, value: _t(s, n), writable: true, enumerable: true, configurable: true }) : Object.defineProperty(e, o, { __proto__: null, value: s, writable: true, enumerable: true, configurable: true });
}, { allOwnKeys: r }), e), Un = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), Fn = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", { __proto__: null, value: e, writable: true, enumerable: false, configurable: true }), Object.defineProperty(e, "super", { __proto__: null, value: t.prototype }), n && Object.assign(e.prototype, n);
}, Bn = (e, t, n, r) => {
  let s, o, i;
  const c = {};
  if (t = t || {}, e == null) return t;
  do {
    for (s = Object.getOwnPropertyNames(e), o = s.length; o-- > 0; ) i = s[o], (!r || r(i, e, t)) && !c[i] && (t[i] = e[i], c[i] = true);
    e = n !== false && J(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, jn = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, In = (e) => {
  if (!e) return null;
  if (Y(e)) return e;
  let t = e.length;
  if (!Ct(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; ) n[t] = e[t];
  return n;
}, kn = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && J(Uint8Array)), qn = (e, t) => {
  const r = (e && e[me]).call(e);
  let s;
  for (; (s = r.next()) && !s.done; ) {
    const o = s.value;
    t.call(e, o[0], o[1]);
  }
}, Mn = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; ) r.push(n);
  return r;
}, Hn = j("HTMLFormElement"), vn = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, s) {
  return r.toUpperCase() + s;
}), { propertyIsEnumerable: $n } = Object.prototype, zn = j("RegExp"), Lt = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  ye(n, (s, o) => {
    let i;
    (i = t(s, o, e)) !== false && (r[o] = i || s);
  }), Object.defineProperties(e, r);
}, Wn = (e) => {
  Lt(e, (t, n) => {
    if (F(e) && ["arguments", "caller", "callee"].includes(n)) return false;
    const r = e[n];
    if (F(r)) {
      if (t.enumerable = false, "writable" in t) {
        t.writable = false;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, Vn = (e, t) => {
  const n = {}, r = (s) => {
    s.forEach((o) => {
      n[o] = true;
    });
  };
  return Y(e) ? r(e) : r(String(e).split(t)), n;
}, Jn = () => {
}, Kn = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Xn(e) {
  return !!(e && F(e.append) && e[At] === "FormData" && e[me]);
}
const Gn = (e) => {
  const t = /* @__PURE__ */ new WeakSet(), n = (r) => {
    if (oe(r)) {
      if (t.has(r)) return;
      if (se(r)) return r;
      if (!("toJSON" in r)) {
        t.add(r);
        let s;
        if (Rn(r)) {
          s = [];
          for (const o of r) {
            const i = n(o);
            !ee(i) && s.push(i);
          }
        } else s = Y(r) ? [] : {}, ye(r, (o, i) => {
          const c = n(o);
          !ee(c) && (s[i] = c);
        });
        return t.delete(r), s;
      }
    }
    return r;
  };
  return n(e);
}, Qn = j("AsyncFunction"), Zn = (e) => e && (oe(e) || F(e)) && F(e.then) && F(e.catch), Ut = ((e, t) => e ? setImmediate : t ? ((n, r) => (Q.addEventListener("message", ({ source: s, data: o }) => {
  s === Q && o === n && r.length && r.shift()();
}, false), (s) => {
  r.push(s), Q.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", F(Q.postMessage)), Yn = typeof queueMicrotask < "u" ? queueMicrotask.bind(Q) : typeof process < "u" && process.nextTick || Ut, Ft = (e) => e != null && F(e[me]), er = (e) => e != null && pe(e, me) && Ft(e), a = { isArray: Y, isArrayBuffer: xt, isBuffer: se, isFormData: An, isArrayBufferView: dn, isString: pn, isNumber: Ct, isBoolean: hn, isObject: oe, isPlainObject: Se, isEmptyObject: mn, isReadableStream: Pn, isRequest: xn, isResponse: Cn, isHeaders: Nn, isUndefined: ee, isDate: yn, isFile: wn, isReactNativeBlob: bn, isReactNative: gn, isBlob: En, isRegExp: zn, isFunction: F, isStream: Sn, isURLSearchParams: Tn, isTypedArray: kn, isFileList: On, forEach: ye, merge: ve, extend: Ln, trim: Dn, stripBOM: Un, inherits: Fn, toFlatObject: Bn, kindOf: Ve, kindOfTest: j, endsWith: jn, toArray: In, forEachEntry: qn, matchAll: Mn, isHTMLForm: Hn, hasOwnProperty: de, hasOwnProp: de, hasOwnInPrototypeChain: pe, getSafeProp: un, toSafeFlatObject: fn, reduceDescriptors: Lt, freezeMethods: Wn, toObjectSet: Vn, toCamelCase: vn, noop: Jn, toFiniteNumber: Kn, findKey: Nt, global: Q, isContextDefined: Dt, isSpecCompliantForm: Xn, toJSONObject: Gn, isAsyncFn: Qn, isThenable: Zn, setImmediate: Ut, asap: Yn, isIterable: Ft, isSafeIterable: er }, tr = a.toObjectSet(["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"]), nr = (e) => {
  const t = {};
  let n, r, s;
  return e && e.split(`
`).forEach(function(i) {
    s = i.indexOf(":"), n = i.substring(0, s).trim().toLowerCase(), r = i.substring(s + 1).trim();
    const c = a.hasOwnProp(t, n);
    !n || c && a.hasOwnProp(tr, n) || (n === "set-cookie" ? c ? t[n].push(r) : t[n] = [r] : t[n] = c ? t[n] + ", " + r : r);
  }), t;
};
function rr(e) {
  let t = 0, n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32) break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32) break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
const sr = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), or = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function Je(e, t) {
  return a.isArray(e) ? e.map((n) => Je(n, t)) : rr(String(e).replace(t, ""));
}
const ir = (e) => Je(e, sr), ar = (e) => Je(e, or);
function Bt(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return a.forEach(e.toJSON(), (n, r) => {
    t[r] = ar(n);
  }), t;
}
const it = /* @__PURE__ */ Symbol("internals");
function le(e) {
  return e && String(e).trim().toLowerCase();
}
function _e(e) {
  return e === false || e == null ? e : a.isArray(e) ? e.map(_e) : ir(String(e));
}
function cr(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); ) t[r[1]] = r[2];
  return t;
}
const lr = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function Be(e) {
  let t = 0, n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32) break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32) break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
function ur(e) {
  const t = e.length - 1;
  if (t < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(t) !== 34) return e;
  let n = "";
  for (let r = 1; r < t; r++) {
    const s = e.charCodeAt(r);
    if (s === 34 || s === 92 && (r += 1, r >= t)) return e;
    n += e[r];
  }
  return n;
}
function fr(e) {
  const t = /* @__PURE__ */ Object.create(null), n = String(e);
  let r = 0, s = false, o = false;
  function i(c) {
    const l = Be(n.slice(r, c)), d = l.indexOf("=");
    if (d < 1) return;
    const f = Be(l.slice(0, d));
    if (!lr.test(f)) return;
    const p = f.toLowerCase();
    if (p === "__proto__" || p === "constructor" || p === "prototype") return;
    const y = Be(l.slice(d + 1));
    t[p] = ur(y);
  }
  for (let c = 0; c < n.length; c++) {
    const l = n.charCodeAt(c);
    s ? o ? o = false : l === 92 ? o = true : l === 34 && (s = false) : l === 34 ? s = true : (l === 44 || l === 59) && (i(c), r = c + 1);
  }
  return i(n.length), t;
}
const dr = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function je(e, t, n, r, s) {
  if (a.isFunction(r)) return r.call(this, t, n);
  if (s && (t = n), !!a.isString(t)) {
    if (a.isString(r)) return t.indexOf(r) !== -1;
    if (a.isRegExp(r)) return r.test(t);
  }
}
function pr(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function hr(e, t) {
  const n = a.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, { __proto__: null, value: function(s, o, i) {
      return this[r].call(this, t, s, o, i);
    }, configurable: true });
  });
}
let U = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const s = this;
    function o(c, l, d) {
      const f = le(l);
      if (!f) return;
      const p = a.findKey(s, f);
      (!p || s[p] === void 0 || d === true || d === void 0 && s[p] !== false) && (s[p || l] = _e(c));
    }
    const i = (c, l) => a.forEach(c, (d, f) => o(d, f, l));
    if (a.isPlainObject(t) || t instanceof this.constructor) i(t, n);
    else if (a.isString(t) && (t = t.trim()) && !dr(t)) i(nr(t), n);
    else if (a.isObject(t) && a.isSafeIterable(t)) {
      let c = /* @__PURE__ */ Object.create(null), l, d;
      for (const f of t) {
        if (!a.isArray(f)) throw new TypeError("Object iterator must return a key-value pair");
        d = f[0], a.hasOwnProp(c, d) ? (l = c[d], c[d] = a.isArray(l) ? [...l, f[1]] : [l, f[1]]) : c[d] = f[1];
      }
      i(c, n);
    } else t != null && o(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = le(t), t) {
      const r = a.findKey(this, t);
      if (r) {
        const s = this[r];
        if (!n) return s;
        if (n === true) return cr(s);
        if (a.isFunction(n)) return n.call(this, s, r);
        if (a.isRegExp(n)) return n.exec(s);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = le(t), t) {
      const r = a.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || je(this, this[r], r, n)));
    }
    return false;
  }
  delete(t, n) {
    const r = this;
    let s = false;
    function o(i) {
      if (i = le(i), i) {
        const c = a.findKey(r, i);
        c && (!n || je(r, r[c], c, n)) && (delete r[c], s = true);
      }
    }
    return a.isArray(t) ? t.forEach(o) : o(t), s;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, s = false;
    for (; r--; ) {
      const o = n[r];
      (!t || je(this, this[o], o, t, true)) && (delete this[o], s = true);
    }
    return s;
  }
  normalize(t) {
    const n = this, r = {};
    return a.forEach(this, (s, o) => {
      const i = a.findKey(r, o);
      if (i) {
        n[i] = _e(s), delete n[o];
        return;
      }
      const c = t ? pr(o) : String(o).trim();
      c !== o && delete n[o], n[c] = _e(s), r[c] = true;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return a.forEach(this, (r, s) => {
      r != null && r !== false && (n[s] = t && a.isArray(r) ? r.join(", ") : r);
    }), n;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, n]) => t + ": " + n).join(`
`);
  }
  getSetCookie() {
    const t = this.get("set-cookie");
    return a.isArray(t) ? t : t == null || t === false ? [] : [t];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static parseParameters(t) {
    return fr(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((s) => r.set(s)), r;
  }
  static accessor(t) {
    const r = (this[it] = this[it] = { accessors: {} }).accessors, s = this.prototype;
    function o(i) {
      const c = le(i);
      r[c] || (hr(s, i), r[c] = true);
    }
    return a.isArray(t) ? t.forEach(o) : o(t), this;
  }
};
U.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
a.reduceDescriptors(U.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return { get: () => e, set(r) {
    this[n] = r;
  } };
});
a.freezeMethods(U);
const Pe = "[REDACTED ****]";
function mr(e) {
  if (a.hasOwnProp(e, "toJSON")) return true;
  let t = Object.getPrototypeOf(e);
  for (; t && t !== Object.prototype; ) {
    if (a.hasOwnProp(t, "toJSON")) return true;
    t = Object.getPrototypeOf(t);
  }
  return false;
}
function yr(e, t) {
  const n = new Set(t.map((o) => String(o).toLowerCase())), r = [], s = (o) => {
    if (o === null || typeof o != "object" || a.isBuffer(o)) return o;
    if (r.indexOf(o) !== -1) return;
    o instanceof U && (o = o.toJSON()), r.push(o);
    let i;
    if (a.isArray(o)) i = [], o.forEach((c, l) => {
      const d = s(c);
      a.isUndefined(d) || (i[l] = d);
    });
    else {
      if (!a.isPlainObject(o) && mr(o)) return r.pop(), o;
      i = /* @__PURE__ */ Object.create(null);
      for (const [c, l] of Object.entries(o)) {
        const d = n.has(c.toLowerCase()) ? Pe : s(l);
        a.isUndefined(d) || (i[c] = d);
      }
    }
    return r.pop(), i;
  };
  return s(e);
}
function at(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function wr(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? at(n.message) : at(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
let h = class jt extends Error {
  static from(t, n, r, s, o, i) {
    let c = t.message;
    !c && a.isArray(t.errors) && t.errors.length && (c = wr(t));
    const l = new jt(c, n || t.code, r, s, o);
    return Object.defineProperty(l, "cause", { __proto__: null, value: t, writable: true, enumerable: false, configurable: true }), l.name = t.name, t.status != null && l.status == null && (l.status = t.status), i && Object.assign(l, i), l;
  }
  constructor(t, n, r, s, o) {
    super(t), Object.defineProperty(this, "message", { __proto__: null, value: t, enumerable: true, writable: true, configurable: true }), this.name = "AxiosError", this.isAxiosError = true, n && (this.code = n), r && (this.config = r), s && (this.request = s), o && (this.response = o, this.status = o.status);
  }
  toJSON() {
    const t = this.config, n = t && a.hasOwnProp(t, "redact") ? t.redact : void 0, r = a.isArray(n) && n.length > 0 ? yr(t, n) : a.toJSONObject(t);
    return { message: this.message, name: this.name, description: this.description, number: this.number, fileName: this.fileName, lineNumber: this.lineNumber, columnNumber: this.columnNumber, stack: this.stack, config: r, code: this.code, status: this.status };
  }
};
h.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
h.ERR_BAD_OPTION = "ERR_BAD_OPTION";
h.ECONNABORTED = "ECONNABORTED";
h.ETIMEDOUT = "ETIMEDOUT";
h.ECONNREFUSED = "ECONNREFUSED";
h.ERR_NETWORK = "ERR_NETWORK";
h.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
h.ERR_DEPRECATED = "ERR_DEPRECATED";
h.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
h.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
h.ERR_CANCELED = "ERR_CANCELED";
h.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
h.ERR_INVALID_URL = "ERR_INVALID_URL";
h.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const br = null, It = 100;
function $e(e) {
  return a.isPlainObject(e) || a.isArray(e);
}
function kt(e) {
  return a.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Ie(e, t, n) {
  return e ? e.concat(t).map(function(s, o) {
    return s = kt(s), !n && o ? "[" + s + "]" : s;
  }).join(n ? "." : "") : t;
}
function gr(e) {
  return a.isArray(e) && !e.some($e);
}
const Er = a.toFlatObject(a, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Ne(e, t, n) {
  if (!a.isObject(e)) throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = (m, g) => {
    const w = a.getSafeProp(n, m);
    return a.isUndefined(w) ? g : w;
  }, s = r("metaTokens", true), o = r("visitor") || R, i = r("dots", false), c = r("indexes", false), l = r("Blob") || typeof Blob < "u" && Blob, d = r("maxDepth", It), f = l && a.isSpecCompliantForm(t), p = [];
  if (!a.isFunction(o)) throw new TypeError("visitor must be a function");
  function y(m) {
    if (m === null) return "";
    if (a.isDate(m)) return m.toISOString();
    if (a.isBoolean(m)) return m.toString();
    if (!f && a.isBlob(m)) throw new h("Blob is not supported. Use a Buffer instead.");
    if (a.isArrayBuffer(m) || a.isTypedArray(m)) {
      if (f && typeof l == "function") return new l([m]);
      throw new h("Blob is not supported. Use a Buffer instead.", h.ERR_NOT_SUPPORT);
    }
    return m;
  }
  function E(m) {
    if (m > d) throw new h("Object is too deeply nested (" + m + " levels). Max depth: " + d, h.ERR_FORM_DATA_DEPTH_EXCEEDED);
  }
  function O(m, g) {
    if (d === 1 / 0) return JSON.stringify(m);
    const w = [];
    return JSON.stringify(m, function(N, A) {
      if (!a.isObject(A)) return A;
      for (; w.length && w[w.length - 1] !== this; ) w.pop();
      return w.push(A), E(g + w.length - 1), A;
    });
  }
  function R(m, g, w) {
    let P = m;
    if (a.isReactNative(t) && a.isReactNativeBlob(m)) return t.append(Ie(w, g, i), y(m)), false;
    if (m && !w && typeof m == "object") {
      if (a.endsWith(g, "{}")) g = s ? g : g.slice(0, -2), m = O(m, 1);
      else if (a.isArray(m) && gr(m) || (a.isFileList(m) || a.endsWith(g, "[]")) && (P = a.toArray(m))) return g = kt(g), P.forEach(function(A, k) {
        !(a.isUndefined(A) || A === null) && t.append(c === true ? Ie([g], k, i) : c === null ? g : g + "[]", y(A));
      }), false;
    }
    return $e(m) ? true : (t.append(Ie(w, g, i), y(m)), false);
  }
  const T = Object.assign(Er, { defaultVisitor: R, convertValue: y, isVisitable: $e });
  function u(m, g, w = 0) {
    if (!a.isUndefined(m)) {
      if (E(w), p.indexOf(m) !== -1) throw new Error("Circular reference detected in " + g.join("."));
      p.push(m), a.forEach(m, function(N, A) {
        (!(a.isUndefined(N) || N === null) && o.call(t, N, a.isString(A) ? A.trim() : A, g, T)) === true && u(N, g ? g.concat(A) : [A], w + 1);
      }), p.pop();
    }
  }
  if (!a.isObject(e)) throw new TypeError("data must be an object");
  return u(e), t;
}
function ct(e) {
  const t = { "!": "%21", "'": "%27", "(": "%28", ")": "%29", "~": "%7E", "%20": "+" };
  return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(r) {
    return t[r];
  });
}
function Ke(e, t) {
  this._pairs = [], e && Ne(e, this, t);
}
const qt = Ke.prototype;
qt.append = function(t, n) {
  this._pairs.push([t, n]);
};
qt.toString = function(t) {
  const n = t ? (r) => t.call(this, r, ct) : ct;
  return this._pairs.map(function(s) {
    return n(s[0]) + "=" + n(s[1]);
  }, "").join("&");
};
function Or(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Mt(e, t, n) {
  if (!t) return e;
  e = e || "";
  const r = a.isFunction(n) ? { serialize: n } : n, s = a.getSafeProp(r, "encode") || Or, o = a.getSafeProp(r, "serialize");
  let i;
  if (o ? i = o(t, r) : i = a.isURLSearchParams(t) ? t.toString() : new Ke(t, r).toString(s), i) {
    const c = e.indexOf("#");
    c !== -1 && (e = e.slice(0, c)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
const ue = /* @__PURE__ */ Symbol("internals");
function Ht(e) {
  return e ? e.length : 0;
}
function lt(e) {
  if (e) for (; e.length && e[e.length - 1] === null; ) e.pop();
}
function fe(e, t) {
  const n = e.handlers, r = Ht(n);
  n !== t.handlersRef ? (t.handlersRef = n, t.handlerEntries.clear()) : r !== t.handlersLength && (r ? t.handlerEntries.forEach(function(o, i) {
    n[o.index] !== o.handler && t.handlerEntries.delete(i);
  }) : t.handlerEntries.clear()), t.handlersLength = r;
}
class ut {
  constructor() {
    this.handlers = [], this[ue] = { handlersRef: this.handlers, handlersLength: this.handlers.length, handlerEntries: /* @__PURE__ */ new Map(), iterationDepth: 0, nextId: 0 };
  }
  use(t, n, r) {
    const s = { fulfilled: t, rejected: n, synchronous: r ? r.synchronous : false, runWhen: r ? r.runWhen : null }, o = this[ue];
    this.handlers == null && (this.handlers = []), fe(this, o);
    const i = o.nextId++;
    return this.handlers.push(s), o.handlerEntries.set(i, { handler: s, index: this.handlers.length - 1 }), o.handlersLength = this.handlers.length, i;
  }
  eject(t) {
    const n = this[ue];
    fe(this, n);
    const r = n.handlerEntries.get(t);
    if (r) {
      if (n.handlerEntries.delete(t), this.handlers[r.index] !== r.handler) return;
      this.handlers[r.index] = null, n.iterationDepth || (lt(this.handlers), n.handlersLength = this.handlers.length);
    }
  }
  clear() {
    this.handlers && (this.handlers = [], fe(this, this[ue]));
  }
  forEach(t) {
    const n = this[ue];
    fe(this, n), n.iterationDepth++;
    try {
      a.forEach(this.handlers, function(s) {
        s !== null && t(s);
      });
    } finally {
      --n.iterationDepth || (fe(this, n), lt(this.handlers), n.handlersLength = Ht(this.handlers));
    }
  }
}
const Xe = { silentJSONParsing: true, forcedJSONParsing: true, clarifyTimeoutError: false, legacyInterceptorReqResOrdering: true, advertiseZstdAcceptEncoding: false, validateStatusUndefinedResolves: true }, Rr = typeof URLSearchParams < "u" ? URLSearchParams : Ke, Sr = typeof FormData < "u" ? FormData : null, _r = typeof Blob < "u" ? Blob : null, Ar = { isBrowser: true, classes: { URLSearchParams: Rr, FormData: Sr, Blob: _r }, protocols: ["http", "https", "file", "blob", "url", "data"] }, Ge = typeof window < "u" && typeof document < "u", ze = typeof navigator == "object" && navigator || void 0, Tr = Ge && (!ze || ["ReactNative", "NativeScript", "NS"].indexOf(ze.product) < 0), Pr = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function", xr = Ge && window.location.href || "http://localhost", Cr = Object.freeze(Object.defineProperty({ __proto__: null, hasBrowserEnv: Ge, hasStandardBrowserEnv: Tr, hasStandardBrowserWebWorkerEnv: Pr, navigator: ze, origin: xr }, Symbol.toStringTag, { value: "Module" })), x = { ...Cr, ...Ar };
function Nr(e, t) {
  return Ne(e, new x.classes.URLSearchParams(), { visitor: function(n, r, s, o) {
    return x.isNode && a.isBuffer(n) ? (this.append(r, n.toString("base64")), false) : o.defaultVisitor.apply(this, arguments);
  }, ...t });
}
const ft = It;
function vt(e) {
  if (e > ft) throw new h("FormData field is too deeply nested (" + e + " levels). Max depth: " + ft, h.ERR_FORM_DATA_DEPTH_EXCEEDED);
}
function Dr(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; ) vt(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function Lr(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const s = n.length;
  let o;
  for (r = 0; r < s; r++) o = n[r], t[o] = e[o];
  return t;
}
function $t(e) {
  function t(n, r, s, o) {
    vt(o);
    let i = n[o++];
    if (i === "__proto__") return true;
    const c = Number.isFinite(+i), l = o >= n.length;
    return i = !i && a.isArray(s) ? s.length : i, l ? (a.hasOwnProp(s, i) ? s[i] = a.isArray(s[i]) ? s[i].concat(r) : [s[i], r] : s[i] = r, !c) : ((!a.hasOwnProp(s, i) || !a.isObject(s[i])) && (s[i] = []), t(n, r, s[i], o) && a.isArray(s[i]) && (s[i] = Lr(s[i])), !c);
  }
  if (a.isFormData(e) && a.isFunction(e.entries)) {
    const n = {};
    return a.forEachEntry(e, (r, s) => {
      t(Dr(r), s, n, 0);
    }), n;
  }
  return null;
}
const zt = Object.freeze(["get", "delete", "head", "options", "post", "put", "patch", "purge", "link", "unlink", "query"]), re = (e, t) => e != null && a.hasOwnProp(e, t) ? e[t] : void 0;
function Ur(e, t, n) {
  if (a.isString(e)) try {
    return (t || JSON.parse)(e), a.trim(e);
  } catch (r) {
    if (r.name !== "SyntaxError") throw r;
  }
  return (n || JSON.stringify)(e);
}
const we = { transitional: Xe, adapter: ["xhr", "http", "fetch"], transformRequest: [function(t, n) {
  const r = n.getContentType() || "", s = r.indexOf("application/json") > -1, o = a.isObject(t);
  if (o && a.isHTMLForm(t) && (t = new FormData(t)), a.isFormData(t)) return s ? JSON.stringify($t(t)) : t;
  if (a.isArrayBuffer(t) || a.isBuffer(t) || a.isStream(t) || a.isFile(t) || a.isBlob(t) || a.isReadableStream(t)) return t;
  if (a.isArrayBufferView(t)) return t.buffer;
  if (a.isURLSearchParams(t)) return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", false), t.toString();
  let c;
  if (o) {
    const l = re(this, "formSerializer");
    if (r.indexOf("application/x-www-form-urlencoded") > -1) return Nr(t, l).toString();
    if ((c = a.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
      const d = re(this, "env"), f = d && d.FormData;
      return Ne(c ? { "files[]": t } : t, f && new f(), l);
    }
  }
  return o || s ? (n.setContentType("application/json", false), Ur(t)) : t;
}], transformResponse: [function(t) {
  const n = re(this, "transitional") || we.transitional, r = n && n.forcedJSONParsing, s = re(this, "responseType"), o = s === "json";
  if (a.isResponse(t) || a.isReadableStream(t)) return t;
  if (t && a.isString(t) && (r && !s || o)) {
    const c = !(n && n.silentJSONParsing) && o;
    try {
      return JSON.parse(t, re(this, "parseReviver"));
    } catch (l) {
      if (c) throw l.name === "SyntaxError" ? h.from(l, h.ERR_BAD_RESPONSE, this, null, re(this, "response")) : l;
    }
  }
  return t;
}], timeout: 0, xsrfCookieName: "XSRF-TOKEN", xsrfHeaderName: "X-XSRF-TOKEN", maxContentLength: -1, maxBodyLength: -1, env: { FormData: x.classes.FormData, Blob: x.classes.Blob }, validateStatus: function(t) {
  return t >= 200 && t < 300;
}, headers: { common: { Accept: "application/json, text/plain, */*", "Content-Type": void 0 } } };
a.forEach(zt, (e) => {
  we.headers[e] = {};
});
function ke(e, t) {
  const n = this || we, r = t || n, s = U.from(r.headers);
  let o = r.data;
  return a.forEach(e, function(c) {
    o = c.call(n, o, s.normalize(), t ? t.status : void 0);
  }), s.normalize(), o;
}
function Wt(e) {
  return !!(e && e.__CANCEL__);
}
let be = class extends h {
  constructor(t, n, r) {
    super(t ?? "canceled", h.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = true;
  }
};
function Vt(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new h("Request failed with status code " + n.status, n.status >= 400 && n.status < 500 ? h.ERR_BAD_REQUEST : h.ERR_BAD_RESPONSE, n.config, n.request, n));
}
const Fr = /[\t\n\r]/g;
function Jt(e) {
  if (typeof e != "string") return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; ) t++;
  return e.slice(t).replace(Fr, "");
}
function qe(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1] || "";
}
function Br(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let s = 0, o = 0, i;
  return t = t !== void 0 ? t : 1e3, function(l) {
    const d = Date.now(), f = r[o];
    i || (i = d), n[s] = l, r[s] = d;
    let p = o, y = 0;
    for (; p !== s; ) y += n[p++], p = p % e;
    if (s = (s + 1) % e, s === o && (o = (o + 1) % e), d - i < t) return;
    const E = f && d - f;
    return E ? Math.round(y * 1e3 / E) : void 0;
  };
}
function jr(e, t) {
  let n = 0, r = 1e3 / t, s, o;
  const i = (f, p = Date.now()) => {
    n = p, s = null, o && (clearTimeout(o), o = null), e(...f);
  };
  return [(...f) => {
    const p = Date.now(), y = p - n;
    y >= r ? i(f, p) : (s = f, o || (o = setTimeout(() => {
      o = null, i(s);
    }, r - y)));
  }, () => s && i(s), (...f) => i(f)];
}
const xe = (e, t, n = 3) => {
  let r = 0;
  const s = Br(50, 250);
  return jr((o) => {
    if (!o || !a.isNumber(o.loaded)) return;
    const i = o.loaded, c = o.lengthComputable ? o.total : void 0, l = Math.max(0, c != null ? Math.min(i, c) : i), d = Math.max(0, l - r), f = s(d);
    r = Math.max(r, l);
    const p = { loaded: l, total: c, progress: c ? l / c : void 0, bytes: d, rate: f || void 0, estimated: f && c ? (c - l) / f : void 0, event: o, lengthComputable: c != null, [t ? "download" : "upload"]: true };
    e(p);
  }, n);
}, dt = (e, t) => {
  const n = e != null;
  return [(r) => t[0]({ lengthComputable: n, total: e, loaded: r }), t[1]];
}, pt = (e, t = a.asap) => (...n) => t(() => e(...n)), Ir = x.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, x.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(new URL(x.origin), x.navigator && /(msie|trident)/i.test(x.navigator.userAgent)) : () => true, kr = x.hasStandardBrowserEnv ? { write(e, t, n, r, s, o, i) {
  if (typeof document > "u") return;
  const c = [`${e}=${encodeURIComponent(t)}`];
  a.isNumber(n) && c.push(`expires=${new Date(n).toUTCString()}`), a.isString(r) && c.push(`path=${r}`), a.isString(s) && c.push(`domain=${s}`), o === true && c.push("secure"), a.isString(i) && c.push(`SameSite=${i}`), document.cookie = c.join("; ");
}, read(e) {
  if (typeof document > "u") return null;
  const t = document.cookie.split(";");
  for (let n = 0; n < t.length; n++) {
    const r = t[n].replace(/^\s+/, ""), s = r.indexOf("=");
    if (s !== -1 && r.slice(0, s) === e) try {
      return decodeURIComponent(r.slice(s + 1));
    } catch {
      return r.slice(s + 1);
    }
  }
  return null;
}, remove(e) {
  this.write(e, "", Date.now() - 864e5, "/");
} } : { write() {
}, read() {
  return null;
}, remove() {
} };
function qr(e) {
  return typeof e != "string" ? false : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Mr(e, t) {
  if (!t) return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; ) n--;
  return e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const Hr = /^https?:(?!\/\/)/i;
function vr(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${Pe}`);
}
function $r(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Pe}@`), n = t.indexOf("#"), s = (n === -1 ? t : t.slice(0, n)).replace(/([?&][^=&#]*=)[^&#]*/g, `$1${Pe}`);
  return n === -1 ? s : `${s}#${vr(t.slice(n + 1))}`;
}
function ht(e, t) {
  if (typeof e == "string") {
    const n = Jt(e);
    if (Hr.test(n)) throw new h(`Invalid URL ${JSON.stringify($r(n))}: missing "//" after protocol`, h.ERR_INVALID_URL, t);
  }
}
function Kt(e, t, n, r) {
  ht(t, r);
  let s = !qr(t);
  return e && (s || n === false) ? (ht(e, r), Mr(e, t)) : t;
}
const mt = (e) => e instanceof U ? { ...e } : e, zr = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(Object.getOwnPropertySymbols(e).filter((t) => Object.getOwnPropertyDescriptor(e, t).enumerable)) : Object.keys(e);
function te(e, t) {
  e = e || {}, t = t || {};
  const n = /* @__PURE__ */ Object.create(null);
  Object.defineProperty(n, "hasOwnProperty", { __proto__: null, value: Object.prototype.hasOwnProperty, enumerable: false, writable: true, configurable: true });
  function r(f, p, y, E) {
    return a.isPlainObject(f) && a.isPlainObject(p) ? a.merge.call({ caseless: E }, f, p) : a.isPlainObject(p) ? a.merge({}, p) : a.isArray(p) ? p.slice() : p;
  }
  function s(f, p, y, E) {
    if (a.isUndefined(p)) {
      if (!a.isUndefined(f)) return r(void 0, f, y, E);
    } else return r(f, p, y, E);
  }
  function o(f, p) {
    if (!a.isUndefined(p)) return r(void 0, p);
  }
  function i(f, p) {
    if (a.isUndefined(p)) {
      if (!a.isUndefined(f)) return r(void 0, f);
    } else return r(void 0, p);
  }
  function c(f) {
    const p = a.hasOwnProp(t, "transitional") ? t.transitional : void 0;
    if (!a.isUndefined(p)) if (a.isPlainObject(p)) {
      if (a.hasOwnProp(p, f)) return p[f];
    } else return;
    const y = a.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (a.isPlainObject(y) && a.hasOwnProp(y, f)) return y[f];
  }
  function l(f, p, y) {
    if (a.hasOwnProp(t, y)) return r(f, p);
    if (a.hasOwnProp(e, y)) return r(void 0, f);
  }
  const d = { url: o, method: o, data: o, baseURL: i, transformRequest: i, transformResponse: i, paramsSerializer: i, timeout: i, timeoutErrorMessage: i, withCredentials: i, withXSRFToken: i, adapter: i, responseType: i, xsrfCookieName: i, xsrfHeaderName: i, onUploadProgress: i, onDownloadProgress: i, decompress: i, maxContentLength: i, maxBodyLength: i, beforeRedirect: i, transport: i, httpAgent: i, httpsAgent: i, cancelToken: i, socketPath: i, allowedSocketPaths: i, responseEncoding: i, validateStatus: l, headers: (f, p, y) => s(mt(f), mt(p), y, true) };
  return a.forEach(zr({ ...e, ...t }), function(p) {
    if (p === "__proto__" || p === "constructor" || p === "prototype") return;
    const y = a.hasOwnProp(d, p) ? d[p] : s, E = a.hasOwnProp(e, p) ? e[p] : void 0, O = a.hasOwnProp(t, p) ? t[p] : void 0, R = y(E, O, p);
    a.isUndefined(R) && y !== l || (n[p] = R);
  }), a.hasOwnProp(t, "validateStatus") && a.isUndefined(t.validateStatus) && c("validateStatusUndefinedResolves") === false && (a.hasOwnProp(e, "validateStatus") ? n.validateStatus = r(void 0, e.validateStatus) : delete n.validateStatus), n;
}
const Wr = ["content-type", "content-length"];
function Vr(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, s]) => {
    Wr.includes(r.toLowerCase()) && e.set(r, s);
  });
}
const Jr = (e) => encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (t, n) => String.fromCharCode(parseInt(n, 16)));
function Xt(e) {
  const t = te({}, e), n = (y) => a.hasOwnProp(t, y) ? t[y] : void 0, r = n("data");
  let s = n("withXSRFToken");
  const o = n("xsrfHeaderName"), i = n("xsrfCookieName");
  let c = n("headers");
  const l = n("auth"), d = n("baseURL"), f = n("allowAbsoluteUrls"), p = n("url");
  if (t.headers = c = U.from(c), t.url = Mt(Kt(d, p, f, t), n("params"), n("paramsSerializer")), l) {
    const y = a.getSafeProp(l, "username") || "", E = a.getSafeProp(l, "password") || "";
    try {
      c.set("Authorization", "Basic " + btoa(y + ":" + (E ? Jr(E) : "")));
    } catch (O) {
      throw h.from(O, h.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (a.isFormData(r)) {
    const y = a.getSafeProp(r, "getHeaders");
    x.hasStandardBrowserEnv || x.hasStandardBrowserWebWorkerEnv || a.isReactNative(r) ? c.setContentType(void 0) : a.isFunction(y) && Vr(c, y.call(r), n("formDataHeaderPolicy"));
  }
  if (x.hasStandardBrowserEnv && (a.isFunction(s) && (s = s(t)), s === true || s == null && Ir(t.url))) {
    const E = o && i && kr.read(i);
    E && c.set(o, E);
  }
  return t;
}
const Kr = typeof XMLHttpRequest < "u", Xr = Kr && function(e) {
  return new Promise(function(n, r) {
    const s = Xt(e);
    let o = s.data;
    const i = U.from(s.headers).normalize();
    let { responseType: c, onUploadProgress: l, onDownloadProgress: d } = s, f, p, y, E, O, R;
    function T() {
      E && E(), O && O(), s.cancelToken && s.cancelToken.unsubscribe(f), s.signal && s.signal.removeEventListener("abort", f);
    }
    let u = new XMLHttpRequest();
    u.open(s.method.toUpperCase(), s.url, true), u.timeout = s.timeout;
    function m(w) {
      if (!u) return;
      if (u.status === 0 && (qe(Jt(s.url)) || qe(x.origin)) !== "file" && !(u.responseURL && u.responseURL.startsWith("file:"))) {
        r(new h("Request aborted", h.ECONNABORTED, e, u)), T(), u = null;
        return;
      }
      try {
        w ? R && R(w) : O && O();
      } catch (k) {
        setTimeout(() => {
          throw k;
        });
      }
      if (!u) return;
      const P = U.from("getAllResponseHeaders" in u && u.getAllResponseHeaders()), A = { data: !c || c === "text" || c === "json" ? u.responseText : u.response, status: u.status, statusText: u.statusText, headers: P, config: e, request: u };
      Vt(function(K) {
        n(K), T();
      }, function(K) {
        r(K), T();
      }, A), u = null;
    }
    "onloadend" in u ? u.onloadend = m : u.onreadystatechange = function() {
      !u || u.readyState !== 4 || u.status === 0 && !(u.responseURL && u.responseURL.startsWith("file:")) || setTimeout(m);
    }, u.onabort = function() {
      u && (r(new h("Request aborted", h.ECONNABORTED, e, u)), T(), u = null);
    }, u.onerror = function(P) {
      const N = P && P.message ? P.message : "Network Error", A = new h(N, h.ERR_NETWORK, e, u);
      A.event = P || null, r(A), T(), u = null;
    }, u.ontimeout = function() {
      let P = s.timeout ? "timeout of " + s.timeout + "ms exceeded" : "timeout exceeded";
      const N = s.transitional || Xe;
      s.timeoutErrorMessage && (P = s.timeoutErrorMessage), r(new h(P, N.clarifyTimeoutError ? h.ETIMEDOUT : h.ECONNABORTED, e, u)), T(), u = null;
    }, o === void 0 && i.setContentType(null), "setRequestHeader" in u && a.forEach(Bt(i), function(P, N) {
      u.setRequestHeader(N, P);
    }), a.isUndefined(s.withCredentials) || (u.withCredentials = !!s.withCredentials), c && c !== "json" && (u.responseType = s.responseType), d && ([y, O, R] = xe(d, true), u.addEventListener("progress", y)), l && u.upload && ([p, E] = xe(l), u.upload.addEventListener("progress", p), u.upload.addEventListener("loadend", E)), (s.cancelToken || s.signal) && (f = (w) => {
      u && (r(!w || w.type ? new be(null, e, u) : w), u.abort(), T(), u = null);
    }, s.cancelToken && s.cancelToken.subscribe(f), s.signal && (s.signal.aborted ? f() : s.signal.addEventListener("abort", f)));
    const g = qe(s.url);
    if (g && !x.protocols.includes(g)) {
      r(new h("Unsupported protocol " + g + ":", h.ERR_BAD_REQUEST, e)), T();
      return;
    }
    u.send(o || null);
  });
}, Gr = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length) return;
  const n = new AbortController();
  let r = false;
  const s = function(l) {
    if (!r) {
      r = true, i();
      const d = l instanceof Error ? l : this.reason;
      n.abort(d instanceof h ? d : new be(d instanceof Error ? d.message : d));
    }
  };
  let o = t && setTimeout(() => {
    o = null, s(new h(`timeout of ${t}ms exceeded`, h.ETIMEDOUT));
  }, t);
  const i = () => {
    e && (o && clearTimeout(o), o = null, e.forEach((l) => {
      l.unsubscribe ? l.unsubscribe(s) : l.removeEventListener("abort", s);
    }), e = null);
  };
  e.forEach((l) => {
    if (!r) {
      if (l.aborted) {
        s.call(l);
        return;
      }
      l.addEventListener("abort", s, { once: true });
    }
  });
  const { signal: c } = n;
  return c.unsubscribe = () => a.asap(i), c;
}, Qr = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, s;
  for (; r < n; ) s = r + t, yield e.slice(r, s), r = s;
}, Zr = async function* (e, t) {
  for await (const n of Yr(e)) yield* Qr(n, t);
}, Yr = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const t = e.getReader();
  try {
    for (; ; ) {
      const { done: n, value: r } = await t.read();
      if (n) break;
      yield r;
    }
  } finally {
    await t.cancel();
  }
}, yt = (e, t, n, r) => {
  const s = Zr(e, t);
  let o = 0, i, c = (l) => {
    i || (i = true, r && r(l));
  };
  return new ReadableStream({ async pull(l) {
    try {
      const { done: d, value: f } = await s.next();
      if (d) {
        c(), l.close();
        return;
      }
      let p = f.byteLength;
      if (n) {
        let y = o += p;
        n(y);
      }
      l.enqueue(new Uint8Array(f));
    } catch (d) {
      throw c(d), d;
    }
  }, cancel(l) {
    return c(l), s.return();
  } }, { highWaterMark: 2 });
}, wt = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, Gt = (e, t, n) => t + 2 < n && wt(e.charCodeAt(t + 1)) && wt(e.charCodeAt(t + 2)), bt = (e) => e <= 57 ? e - 48 : (e & 223) - 55, es = (e) => e >= 65 && e <= 90 || e >= 97 && e <= 122 || e >= 48 && e <= 57 || e === 43 || e === 47 || e === 45 || e === 95, ts = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, ns = (e) => {
  const t = Math.floor(e / 4), n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, rs = (e) => {
  const t = e.length;
  let n = 0;
  return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, ss = (e) => {
  const t = e.length;
  let n = 0, r = 0, s = false;
  for (let o = 0; o < t; o++) {
    let i = e.charCodeAt(o);
    if (i === 37 && Gt(e, o, t) && (i = bt(e.charCodeAt(o + 1)) * 16 + bt(e.charCodeAt(o + 2)), o += 2), !ts(i)) {
      if (i === 61) {
        r++;
        continue;
      }
      if (!es(i) || r > 0) {
        s = true;
        continue;
      }
      n++;
    }
  }
  return s || r > 2 || r > 0 && (n + r) % 4 !== 0 || n % 4 === 1 ? rs(e) : ns(n);
}, os = (e, t) => {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const n = e.indexOf(",");
  if (n < 0) return 0;
  const r = e.slice(5, n), s = e.slice(n + 1);
  if (/;base64/i.test(r)) return t(s);
  let i = 0;
  for (let c = 0, l = s.length; c < l; c++) {
    const d = s.charCodeAt(c);
    if (d === 37 && Gt(s, c, l)) i += 1, c += 2;
    else if (d < 128) i += 1;
    else if (d < 2048) i += 2;
    else if (d >= 55296 && d <= 56319 && c + 1 < l) {
      const f = s.charCodeAt(c + 1);
      f >= 56320 && f <= 57343 ? (i += 4, c++) : i += 3;
    } else i += 3;
  }
  return i;
};
function is(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return os(t === -1 ? e : e.slice(0, t), ss);
}
const Qe = "1.20.0", gt = 64 * 1024, as = { cache: "default", redirect: "follow", referrer: "about:client", referrerPolicy: "", mode: "cors", integrity: "", keepalive: false, priority: "auto", window: null }, { isFunction: Re } = a, cs = (e) => encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (t, n) => String.fromCharCode(parseInt(n, 16))), Et = (e) => {
  if (!a.isString(e)) return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Ot = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return false;
  }
}, ls = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, us = (e) => {
  const t = a.global !== void 0 && a.global !== null ? a.global : globalThis, { ReadableStream: n, TextEncoder: r } = t;
  e = a.merge.call({ skipUndefined: true }, { Request: t.Request, Response: t.Response }, e);
  const { fetch: s, Request: o, Response: i } = e, c = s ? Re(s) : typeof fetch == "function", l = Re(o), d = Re(i);
  if (!c) return false;
  const f = c && Re(n), p = c && (typeof r == "function" ? /* @__PURE__ */ ((u) => (m) => u.encode(m))(new r()) : async (u) => new Uint8Array(await new o(u).arrayBuffer())), y = l && f && Ot(() => {
    let u = false;
    const m = new o(x.origin, { body: new n(), method: "POST", get duplex() {
      return u = true, "half";
    } }), g = m.headers.has("Content-Type");
    return m.body != null && m.body.cancel(), u && !g;
  }), E = d && f && Ot(() => a.isReadableStream(new i("").body)), O = { stream: E && ((u) => u.body) };
  c && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((u) => {
    !O[u] && (O[u] = (m, g) => {
      let w = m && m[u];
      if (w) return w.call(m);
      throw new h(`Response type '${u}' is not supported`, h.ERR_NOT_SUPPORT, g);
    });
  });
  const R = async (u) => {
    if (u == null) return 0;
    if (a.isBlob(u)) return u.size;
    if (a.isSpecCompliantForm(u)) return (await new o(x.origin, { method: "POST", body: u }).arrayBuffer()).byteLength;
    if (a.isArrayBufferView(u) || a.isArrayBuffer(u)) return u.byteLength;
    if (a.isURLSearchParams(u) && (u = u + ""), a.isString(u)) return (await p(u)).byteLength;
  }, T = async (u, m) => {
    const g = a.toFiniteNumber(u.getContentLength());
    return g ?? R(m);
  };
  return async (u) => {
    let { url: m, method: g, data: w, signal: P, cancelToken: N, timeout: A, onDownloadProgress: k, onUploadProgress: K, responseType: $, headers: z, withCredentials: ge = "same-origin", fetchOptions: Le, maxContentLength: q, maxBodyLength: Ee, maxRedirects: rn } = Xt(u);
    const ie = a.isNumber(q) && q > -1, Ue = a.isNumber(Ee) && Ee > -1, sn = (S) => a.hasOwnProp(u, S) ? u[S] : void 0;
    let Ye = s || fetch;
    $ = $ ? ($ + "").toLowerCase() : "text";
    let W = Gr([P, N && N.toAbortSignal()], A), C = null;
    const X = W && W.unsubscribe && (() => {
      W.unsubscribe();
    });
    let ne, ae = null;
    const et = () => new h("Request body larger than maxBodyLength limit", h.ERR_BAD_REQUEST, u, C);
    try {
      let S;
      const B = sn("auth");
      if (B) {
        const b = a.getSafeProp(B, "username") || "", D = a.getSafeProp(B, "password") || "";
        S = { username: b, password: D };
      }
      if (ls(m)) {
        const b = new URL(m, x.origin);
        if (!S && (b.username || b.password)) {
          const D = Et(b.username), V = Et(b.password);
          S = { username: D, password: V };
        }
        (b.username || b.password) && (b.username = "", b.password = "", m = b.href);
      }
      if (S && (z.delete("authorization"), z.set("Authorization", "Basic " + btoa(cs((S.username || "") + ":" + (S.password || ""))))), ie && typeof m == "string" && m.startsWith("data:") && is(m) > q) throw new h("maxContentLength size of " + q + " exceeded", h.ERR_BAD_RESPONSE, u, C);
      if (Ue && g !== "get" && g !== "head") {
        const b = await R(w);
        if (typeof b == "number" && isFinite(b) && (ne = b, b > Ee)) throw et();
      }
      const Oe = Ue && (a.isReadableStream(w) || a.isStream(w)), tt = (b, D, V) => yt(b, gt, (G) => {
        if (Ue && G > Ee) throw ae = et();
        D && D(G);
      }, V);
      if (y && g !== "get" && g !== "head" && (K || Oe)) {
        if (ne = ne ?? await T(z, w), ne !== 0 || Oe) {
          let b = new o(m, { method: "POST", body: w, duplex: "half" }), D;
          if (a.isFormData(w) && (D = b.headers.get("content-type")) && z.setContentType(D), b.body) {
            const [V, G] = K && dt(ne, xe(pt(K))) || [];
            w = tt(b.body, V, G);
          }
        }
      } else if (Oe && !l && f && g !== "get" && g !== "head") w = tt(w);
      else if (Oe && l && !y && g !== "get" && g !== "head") throw new h("Stream request bodies are not supported by the current fetch implementation", h.ERR_NOT_SUPPORT, u, C);
      a.isString(ge) || (ge = ge ? "include" : "omit");
      const on = l && "credentials" in o.prototype;
      if (a.isFormData(w)) {
        const b = z.getContentType();
        b && /^multipart\/form-data/i.test(b) && !/boundary=/i.test(b) && z.delete("content-type");
      }
      z.set("User-Agent", "axios/" + Qe, false);
      const I = Le == null ? Le : Object.assign(/* @__PURE__ */ Object.create(null), Le);
      I && (delete I.body, delete I.headers, delete I.method, delete I.signal, delete I.duplex, delete I.credentials);
      const M = Object.assign(/* @__PURE__ */ Object.create(null), I, { signal: W, method: g.toUpperCase(), headers: Bt(z.normalize()), body: w, duplex: "half", credentials: on ? ge : void 0 });
      l && (a.forEach(as, (b, D) => {
        M[D] === void 0 && (M[D] = b);
      }), M.signal === void 0 && (M.signal = null), M.body === void 0 && (M.body = null)), rn === 0 && (M.redirect = "manual", I && (I.redirect = "manual")), C = l && new o(m, M);
      let H = await (l ? Ye(C, I) : Ye(m, M));
      const nt = U.from(H.headers);
      if (ie) {
        const b = a.toFiniteNumber(nt.getContentLength());
        if (b != null && b > q) throw new h("maxContentLength size of " + q + " exceeded", h.ERR_BAD_RESPONSE, u, C);
      }
      const Fe = E && ($ === "stream" || $ === "response");
      if (E && H.body && (k || ie || Fe && X)) {
        const b = {};
        ["status", "statusText", "headers"].forEach((ce) => {
          b[ce] = H[ce];
        });
        const D = a.toFiniteNumber(nt.getContentLength()), [V, G] = k && dt(D, xe(pt(k), true)) || [];
        let rt = 0;
        const an = (ce) => {
          if (ie && (rt = ce, rt > q)) throw new h("maxContentLength size of " + q + " exceeded", h.ERR_BAD_RESPONSE, u, C);
          V && V(ce);
        };
        H = new i(yt(H.body, gt, an, () => {
          G && G(), X && X();
        }), b);
      }
      $ = $ || "text";
      let v = await O[a.findKey(O, $) || "text"](H, u);
      if (ie && !E && !Fe) {
        let b;
        if (v != null && (typeof v.byteLength == "number" ? b = v.byteLength : typeof v.size == "number" ? b = v.size : typeof v == "string" && (b = typeof r == "function" ? new r().encode(v).byteLength : v.length)), typeof b == "number" && b > q) throw new h("maxContentLength size of " + q + " exceeded", h.ERR_BAD_RESPONSE, u, C);
      }
      return !Fe && X && X(), await new Promise((b, D) => {
        Vt(b, D, { data: v, headers: U.from(H.headers), status: H.status, statusText: H.statusText, config: u, request: C });
      });
    } catch (S) {
      if (X && X(), W && W.aborted && W.reason instanceof h) {
        const B = W.reason;
        throw B.config = u, C && (B.request = C), S !== B && Object.defineProperty(B, "cause", { __proto__: null, value: S, writable: true, enumerable: false, configurable: true }), B;
      }
      if (ae) throw C && !ae.request && (ae.request = C), ae;
      if (S instanceof h) throw C && !S.request && (S.request = C), S;
      if (S && S.name === "TypeError" && /Load failed|fetch/i.test(S.message)) {
        const B = new h("Network Error", h.ERR_NETWORK, u, C, S && S.response);
        throw Object.defineProperty(B, "cause", { __proto__: null, value: S.cause || S, writable: true, enumerable: false, configurable: true }), B;
      }
      throw h.from(S, S && S.code, u, C, S && S.response);
    }
  };
}, fs = /* @__PURE__ */ new Map(), Qt = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: s } = t, o = [r, s, n];
  let i = o.length, c = i, l, d, f = fs;
  for (; c--; ) l = o[c], d = f.get(l), d === void 0 && f.set(l, d = c ? /* @__PURE__ */ new Map() : us(t)), f = d;
  return d;
};
Qt();
const Ze = { http: br, xhr: Xr, fetch: { get: Qt } };
a.forEach(Ze, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const Rt = (e) => `- ${e}`, ds = (e) => a.isFunction(e) || e === null || e === false;
function ps(e, t) {
  e = a.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, s;
  const o = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let c;
    if (s = r, !ds(r) && (s = Ze[(c = String(r)).toLowerCase()], s === void 0)) throw new h(`Unknown adapter '${c}'`);
    if (s && (a.isFunction(s) || (s = s.get(t)))) break;
    o[c || "#" + i] = s;
  }
  if (!s) {
    const i = Object.entries(o).map(([l, d]) => `adapter ${l} ` + (d === false ? "is not supported by the environment" : "is not available in the build"));
    let c = n ? i.length > 1 ? `since :
` + i.map(Rt).join(`
`) : " " + Rt(i[0]) : "as no adapter specified";
    throw new h("There is no suitable adapter to dispatch the request " + c, h.ERR_NOT_SUPPORT);
  }
  return s;
}
const Zt = { getAdapter: ps, adapters: Ze };
function Me(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted) throw new be(null, e);
}
function He(e) {
  const t = a.toSafeFlatObject(e);
  return Me(t), t.headers = U.from(a.getSafeProp(t, "headers")), t.data = ke.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", false), Zt.getAdapter(t.adapter || we.adapter, t)(t).then(function(s) {
    Me(t), t.response = s;
    try {
      s.data = ke.call(t, t.transformResponse, s);
    } finally {
      delete t.response;
    }
    return s.headers = U.from(s.headers), s;
  }, function(s) {
    if (!Wt(s) && (Me(t), s && s.response)) {
      t.response = s.response;
      try {
        s.response.data = ke.call(t, t.transformResponse, s.response);
      } finally {
        delete t.response;
      }
      s.response.headers = U.from(s.response.headers);
    }
    return Promise.reject(s);
  });
}
const De = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  De[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const St = {};
De.transitional = function(t, n, r) {
  function s(o, i) {
    return "[Axios v" + Qe + "] Transitional option '" + o + "'" + i + (r ? ". " + r : "");
  }
  return (o, i, c) => {
    if (t === false) throw new h(s(i, " has been removed" + (n ? " in " + n : "")), h.ERR_DEPRECATED);
    return n && !St[i] && (St[i] = true, console.warn(s(i, " has been deprecated since v" + n + " and will be removed in the near future"))), t ? t(o, i, c) : true;
  };
};
De.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), true);
};
function hs(e, t, n) {
  if (typeof e != "object" || e === null) throw new h("options must be an object", h.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let s = r.length;
  for (; s-- > 0; ) {
    const o = r[s], i = Object.prototype.hasOwnProperty.call(t, o) ? t[o] : void 0;
    if (i) {
      const c = e[o], l = c === void 0 || i(c, o, e);
      if (l !== true) throw new h("option " + o + " must be " + l, h.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (n !== true) throw new h("Unknown option " + o, h.ERR_BAD_OPTION);
  }
}
const Ae = { assertOptions: hs, validators: De }, L = Ae.validators;
let Z = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = { request: new ut(), response: new ut() };
  }
  async request(t, n) {
    try {
      return await this._request(t, n);
    } catch (r) {
      if (r instanceof Error) try {
        let s = {};
        Error.captureStackTrace ? Error.captureStackTrace(s) : s = new Error();
        const o = s.stack;
        let i = "";
        if (typeof o == "string") {
          const c = o.indexOf(`
`);
          i = c === -1 ? "" : o.slice(c + 1);
        }
        if (!r.stack) r.stack = i;
        else if (i) {
          const c = i.indexOf(`
`), l = c === -1 ? -1 : i.indexOf(`
`, c + 1), d = l === -1 ? "" : i.slice(l + 1);
          String(r.stack).endsWith(d) || (r.stack += `
` + i);
        }
      } catch {
      }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = te(this.defaults, n);
    const { transitional: r, paramsSerializer: s, headers: o } = n;
    r !== void 0 && Ae.assertOptions(r, { silentJSONParsing: L.transitional(L.boolean), forcedJSONParsing: L.transitional(L.boolean), clarifyTimeoutError: L.transitional(L.boolean), legacyInterceptorReqResOrdering: L.transitional(L.boolean), advertiseZstdAcceptEncoding: L.transitional(L.boolean), validateStatusUndefinedResolves: L.transitional(L.boolean) }, false), s != null && (a.isFunction(s) ? n.paramsSerializer = { serialize: s } : Ae.assertOptions(s, { encode: L.function, serialize: L.function }, true)), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = true), Ae.assertOptions(n, { baseUrl: L.spelling("baseURL"), withXsrfToken: L.spelling("withXSRFToken") }, true), n.method = (a.getSafeProp(n, "method") || a.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    let i = o && a.merge(o.common, o[n.method]);
    o && a.forEach(zt.concat("common"), (O) => {
      delete o[O];
    }), n.headers = U.concat(i, o);
    const c = [];
    let l = true;
    this.interceptors.request.forEach(function(R) {
      if (typeof R.runWhen == "function" && R.runWhen(n) === false) return;
      l = l && R.synchronous;
      const T = n.transitional || Xe;
      T && T.legacyInterceptorReqResOrdering ? c.unshift(R.fulfilled, R.rejected) : c.push(R.fulfilled, R.rejected);
    });
    const d = [];
    this.interceptors.response.forEach(function(R) {
      d.push(R.fulfilled, R.rejected);
    });
    let f, p = 0, y;
    if (!l) {
      const O = [He.bind(this), void 0];
      for (O.unshift(...c), O.push(...d), y = O.length, f = Promise.resolve(n); p < y; ) f = f.then(O[p++], O[p++]);
      return f;
    }
    y = c.length;
    let E = n;
    for (; p < y; ) {
      const O = c[p++], R = c[p++];
      try {
        E = O ? O(E) : E;
      } catch (T) {
        if (!R) {
          f = Promise.reject(T);
          break;
        }
        try {
          const u = R.call(this, T);
          a.isThenable(u) && (f = Promise.resolve(u).then(() => He.call(this, E)));
        } catch (u) {
          f = Promise.reject(u);
        }
        break;
      }
    }
    if (!f) try {
      f = He.call(this, E);
    } catch (O) {
      f = Promise.reject(O);
    }
    for (p = 0, y = d.length; p < y; ) f = f.then(d[p++], d[p++]);
    return f;
  }
  getUri(t) {
    t = te(this.defaults, t);
    const n = Kt(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return Mt(n, t.params, t.paramsSerializer);
  }
};
a.forEach(["delete", "get", "head", "options"], function(t) {
  Z.prototype[t] = function(n, r) {
    return this.request(te(r || {}, { method: t, url: n, data: r && a.hasOwnProp(r, "data") ? r.data : void 0 }));
  };
});
a.forEach(["post", "put", "patch", "query"], function(t) {
  function n(r) {
    return function(o, i, c) {
      return this.request(te(c || {}, { method: t, headers: r ? { "Content-Type": "multipart/form-data" } : {}, url: o, data: i }));
    };
  }
  Z.prototype[t] = n(), t !== "query" && (Z.prototype[t + "Form"] = n(true));
});
let ms = class Yt {
  constructor(t) {
    if (typeof t != "function") throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(o) {
      n = o;
    });
    const r = this;
    this.promise.then((s) => {
      if (!r._listeners) return;
      let o = r._listeners.length;
      for (; o-- > 0; ) r._listeners[o](s);
      r._listeners = null;
    }), this.promise.then = (s) => {
      let o;
      const i = new Promise((c) => {
        r.subscribe(c), o = c;
      }).then(s);
      return i.cancel = function() {
        r.unsubscribe(o);
      }, i;
    }, t(function(o, i, c) {
      r.reason || (r.reason = new be(o, i, c), n(r.reason));
    });
  }
  throwIfRequested() {
    if (this.reason) throw this.reason;
  }
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : this._listeners = [t];
  }
  unsubscribe(t) {
    if (!this._listeners) return;
    const n = this._listeners.indexOf(t);
    n !== -1 && this._listeners.splice(n, 1);
  }
  toAbortSignal() {
    const t = new AbortController(), n = (r) => {
      t.abort(r);
    };
    return this.subscribe(n), t.signal.unsubscribe = () => this.unsubscribe(n), t.signal;
  }
  static source() {
    let t;
    return { token: new Yt(function(s) {
      t = s;
    }), cancel: t };
  }
};
function ys(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function ws(e) {
  return a.isObject(e) && e.isAxiosError === true;
}
const Te = { Continue: 100, SwitchingProtocols: 101, Processing: 102, EarlyHints: 103, Ok: 200, Created: 201, Accepted: 202, NonAuthoritativeInformation: 203, NoContent: 204, ResetContent: 205, PartialContent: 206, MultiStatus: 207, AlreadyReported: 208, ImUsed: 226, MultipleChoices: 300, MovedPermanently: 301, Found: 302, SeeOther: 303, NotModified: 304, UseProxy: 305, Unused: 306, TemporaryRedirect: 307, PermanentRedirect: 308, BadRequest: 400, Unauthorized: 401, PaymentRequired: 402, Forbidden: 403, NotFound: 404, MethodNotAllowed: 405, NotAcceptable: 406, ProxyAuthenticationRequired: 407, RequestTimeout: 408, Conflict: 409, Gone: 410, LengthRequired: 411, PreconditionFailed: 412, PayloadTooLarge: 413, ContentTooLarge: 413, UriTooLong: 414, UnsupportedMediaType: 415, RangeNotSatisfiable: 416, ExpectationFailed: 417, ImATeapot: 418, MisdirectedRequest: 421, UnprocessableEntity: 422, UnprocessableContent: 422, Locked: 423, FailedDependency: 424, TooEarly: 425, UpgradeRequired: 426, PreconditionRequired: 428, TooManyRequests: 429, RequestHeaderFieldsTooLarge: 431, UnavailableForLegalReasons: 451, InternalServerError: 500, NotImplemented: 501, BadGateway: 502, ServiceUnavailable: 503, GatewayTimeout: 504, HttpVersionNotSupported: 505, VariantAlsoNegotiates: 506, InsufficientStorage: 507, LoopDetected: 508, NotExtended: 510, NetworkAuthenticationRequired: 511, WebServerReturnsAnUnknownError: 520, WebServerIsDown: 521, ConnectionTimedOut: 522, OriginIsUnreachable: 523, TimeoutOccurred: 524, SslHandshakeFailed: 525, InvalidSslCertificate: 526 };
Object.entries(Te).forEach(([e, t]) => {
  Te[t] === void 0 && (Te[t] = e);
});
function en(e) {
  const t = new Z(e), n = _t(Z.prototype.request, t);
  return a.extend(n, Z.prototype, t, { allOwnKeys: true }), a.extend(n, t, null, { allOwnKeys: true }), n.create = function(s) {
    return en(te(e, s));
  }, n;
}
const _ = en(we);
_.Axios = Z;
_.CanceledError = be;
_.CancelToken = ms;
_.isCancel = Wt;
_.VERSION = Qe;
_.toFormData = Ne;
_.AxiosError = h;
_.Cancel = _.CanceledError;
_.all = function(t) {
  return Promise.all(t);
};
_.spread = ys;
_.isAxiosError = ws;
_.mergeConfig = te;
_.AxiosHeaders = U;
_.formToJSON = (e) => $t(a.isHTMLForm(e) ? new FormData(e) : e);
_.getAdapter = Zt.getAdapter;
_.HttpStatusCode = Te;
_.default = _;
const { Axios: xs, AxiosError: Cs, CanceledError: Ns, isCancel: Ds, CancelToken: Ls, VERSION: Us, all: Fs, Cancel: Bs, isAxiosError: js, spread: Is, toFormData: ks, AxiosHeaders: qs, HttpStatusCode: Ms, formToJSON: Hs, getAdapter: vs, mergeConfig: $s, create: zs } = _;
function bs() {
  try {
    const e = localStorage.getItem("at_browser_id");
    if (e && /^[A-Za-z0-9_-]{8,64}$/.test(e)) return e;
    const t = crypto.randomUUID();
    return localStorage.setItem("at_browser_id", t), t;
  } catch {
    return null;
  }
}
const gs = 2e4;
function Ws(e) {
  return _.isAxiosError(e) && ["ECONNABORTED", "ETIMEDOUT"].includes(e.code || "") ? new Error("The invitation request timed out. Please try again.") : void 0;
}
function Vs(e, t) {
  if (!(!_.isAxiosError(e) || !["ECONNABORTED", "ETIMEDOUT"].includes(e.code || ""))) return t === "signup" ? "We could not confirm account creation. Check your email or try signing in before submitting again." : t === "magic_link" ? "We could not confirm the login link was sent. Check your inbox before requesting another link." : t === "reset_email" ? "We could not reach AnswerThis to send the reset link. Check your inbox, then try again or use another network." : t === "password_reset" ? "We could not confirm your new password was saved. Try signing in with it before trying again, or use another network." : "We could not confirm sign-in. Reload to check your session before trying again.";
}
const Es = "https://apiv2.answerthis.io/api", Js = "https://apiv2.answerthis.io/answer", Os = async (e = {}) => {
  const t = bs();
  try {
    const n = await _.get(`${Es}/is_logged_in`, { withCredentials: true, timeout: gs, headers: t ? { "X-AT-Browser-Id": t } : void 0 });
    if (e.throwOnError && (typeof n.data?.logged_in != "boolean" || n.data.logged_in && (!n.data.user || typeof n.data.user != "object"))) throw new Error("Invalid session verification response");
    return n.data;
  } catch (n) {
    if (e.throwOnError) {
      if (_.isAxiosError(n) && (n.response?.status === 401 || n.response?.status === 422)) return { logged_in: false, user: null };
      throw n;
    }
    return console.error("Error:", n), { logged_in: false, user: null };
  }
}, Rs = "answerthis-auth";
function tn() {
  return typeof BroadcastChannel > "u" ? null : new BroadcastChannel(Rs);
}
function Ks(e) {
  const t = tn();
  t && (t.postMessage(e), t.close());
}
function Ss(e) {
  const t = tn();
  return t ? (t.onmessage = (n) => e(n.data), () => t.close()) : () => {
  };
}
const he = () => document.getElementById("account-entry-shell");
function Xs(e) {
  return document.documentElement.dataset.accountEntry === e && he()?.hidden === false;
}
function nn() {
  const e = he();
  e && !e.hidden && (e.replaceChildren(), e.hidden = true, document.getElementById("root")?.removeAttribute("inert")), delete document.documentElement.dataset.accountEntry;
}
function _s(e) {
  const t = () => {
    if (document.documentElement.dataset.accountEntry !== "onboarding") return;
    const n = he(), r = document.getElementById("entry-onboarding");
    if (!n || !(r instanceof HTMLTemplateElement)) return;
    const s = r.content.cloneNode(true);
    s.querySelector(e ? '[data-entry-roles="full"]' : '[data-entry-roles="short"]')?.remove(), n.replaceChildren(s);
    const o = n.querySelector('input[data-entry-field="role"]');
    n.addEventListener("input", (i) => {
      const c = i.target;
      if (!(!(c instanceof HTMLInputElement) || !o)) {
        if (c.type === "radio") o.value = "";
        else if (c === o) {
          const l = n.querySelector("input[type=radio]:checked");
          l && (l.checked = false);
        }
      }
    }), document.getElementById("root")?.setAttribute("inert", ""), n.hidden = false;
  };
  he() ? t() : document.addEventListener("readystatechange", t, { once: true });
}
function Gs(e, t) {
  const n = he();
  if (!n || document.documentElement.dataset.accountEntry !== e) return () => {
  };
  const r = document.querySelector("link[data-entry-app-style]"), s = () => {
    const { scrollX: l, scrollY: d } = window, f = { roleFromCard: false };
    for (const u of n.querySelectorAll("[data-entry-field]")) u.value && (f[u.dataset.entryField] = u.value);
    const p = n.querySelector("input[type=radio]:checked");
    p && !f.role && (f.role = p.value, f.roleFromCard = true);
    const y = document.activeElement, E = y instanceof HTMLInputElement && n.contains(y) ? y : void 0;
    if (r?.media === "print" && (r.media = "all"), nn(), t(f), (window.scrollX !== l || window.scrollY !== d) && window.scrollTo(l, d), !E) return;
    const O = E.type === "radio", R = O ? "data-entry-role" : "data-entry-field", T = O ? E.value : E.getAttribute(R);
    Array.from(document.querySelectorAll(`#root [${R}]`)).find((u) => u.getAttribute(R) === T)?.focus({ preventScroll: true });
  };
  if (!r || r.media !== "print") return s(), () => {
  };
  const o = new AbortController(), i = () => {
    o.abort(), s();
  }, c = { capture: true, signal: o.signal };
  return r.addEventListener("load", i, c), r.addEventListener("error", i, c), () => o.abort();
}
let We;
if (/^\/onboarding\/?$/i.test(window.location.pathname)) {
  let e, t = false;
  const n = new Promise((o) => {
    e = () => {
      t = true, nn(), o(null);
    };
  }), r = Ss(e), s = Os({ throwOnError: true }).catch(() => null);
  s.then((o) => {
    const i = o?.user;
    if (t || !o?.logged_in || !i || i.paywalled && i.signup_onboarding_complete !== false) return;
    const c = i.variants?.onboarding_length;
    _s(c === "occupation_only" || c === "occupation_topic_plan");
  }), We = async () => {
    try {
      const o = await Promise.race([s, n]);
      return t ? null : o;
    } finally {
      r();
    }
  };
}
function Qs() {
  const e = We;
  return We = void 0, e?.();
}
export { gs as A, _ as a, Js as b, Ws as c, Vs as d, Os as e, Ks as f, bs as g, nn as h, js as i, Gs as j, Xs as k, qs as l, Ss as o, Es as s, Qs as t };
