;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "f9a20cb6-5173-f1fd-1a53-339c66aebee4");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 662438, (e) => {
  "use strict";
  let t;
  function a(e2) {
    let a2;
    return t || (t = /* @__PURE__ */ new Map()), t.has(e2) ? a2 = t.get(e2) : (a2 = { records_count: 0, segments_count: 0, segments_total_raw_size: 0 }, t.set(e2, a2), t.size > 1e3 && (function() {
      if (!t) return;
      let e3 = t.keys().next().value;
      e3 && t.delete(e3);
    })()), a2;
  }
  e.s(["e", 0, function(e2) {
    a(e2).records_count += 1;
  }, "Z", 0, function(e2) {
    a(e2).segments_count += 1;
  }, "X", 0, function(e2, t2) {
    a(e2).segments_total_raw_size += t2;
  }, "Y", 0, function(e2) {
    return null == t ? void 0 : t.get(e2);
  }, "V", 0, function(e2) {
    return a(e2).segments_count;
  }]);
}, 165418, (e) => {
  "use strict";
  function t(e2, t2) {
    return new Promise(function(a, r) {
      var s = setTimeout(function() {
        r(Error("Promise timed out"));
      }, t2);
      e2.then(function(e3) {
        return clearTimeout(s), a(e3);
      }).catch(r);
    });
  }
  e.s(["D", 0, function(e2, a, r) {
    var s = function() {
      try {
        return Promise.resolve(a(e2));
      } catch (e3) {
        return Promise.reject(e3);
      }
    };
    return new Promise(function(e3) {
      return setTimeout(e3, r);
    }).then(function() {
      return t(s(), 1e3);
    }).catch(function(t2) {
      null == e2 || e2.log("warn", "Callback Error", { error: t2 }), null == e2 || e2.stats.increment("callback_error");
    }).then(function() {
      return e2;
    });
  }, "P", 0, t]);
}, 145225, (e) => {
  "use strict";
  e.s(["u", 0, function(e2) {
    return null != e2;
  }, "U", 0, function(e2) {
    return "function" == typeof e2;
  }, "H", 0, function(e2) {
    return "number" == typeof e2;
  }, "d", 0, function(e2) {
    return "object" === Object.prototype.toString.call(e2).slice(8, -1).toLowerCase();
  }, "Z", 0, function(e2) {
    return "string" == typeof e2;
  }]);
}, 473216, (e) => {
  "use strict";
  e.s(["f", 0, function(e2) {
    try {
      return decodeURIComponent(e2.replace(/\+/g, " "));
    } catch (t) {
      return e2;
    }
  }]);
}, 610686, (e) => {
  "use strict";
  var t, a = /* @__PURE__ */ Symbol.for("immer-nothing"), r = /* @__PURE__ */ Symbol.for("immer-draftable"), s = /* @__PURE__ */ Symbol.for("immer-state");
  function n(e2) {
    throw Error(`[Immer] minified error nr: ${e2}. Full error at: https://bit.ly/3cXEKWf`);
  }
  var i = Object.getPrototypeOf;
  function o(e2) {
    return !!e2 && !!e2[s];
  }
  function c(e2) {
    return !!e2 && (m(e2) || Array.isArray(e2) || !!e2[r] || !!e2.constructor?.[r] || u(e2) || d(e2));
  }
  var p = Object.prototype.constructor.toString();
  function m(e2) {
    if (!e2 || "object" != typeof e2) return false;
    let t2 = i(e2);
    if (null === t2) return true;
    let a2 = Object.hasOwnProperty.call(t2, "constructor") && t2.constructor;
    return a2 === Object || "function" == typeof a2 && Function.toString.call(a2) === p;
  }
  function l(e2, t2) {
    0 === f(e2) ? Reflect.ownKeys(e2).forEach((a2) => {
      t2(a2, e2[a2], e2);
    }) : e2.forEach((a2, r2) => t2(r2, a2, e2));
  }
  function f(e2) {
    let t2 = e2[s];
    return t2 ? t2.type_ : Array.isArray(e2) ? 1 : u(e2) ? 2 : 3 * !!d(e2);
  }
  function g(e2, t2) {
    return 2 === f(e2) ? e2.has(t2) : Object.prototype.hasOwnProperty.call(e2, t2);
  }
  function _(e2, t2, a2) {
    let r2 = f(e2);
    2 === r2 ? e2.set(t2, a2) : 3 === r2 ? e2.add(a2) : e2[t2] = a2;
  }
  function u(e2) {
    return e2 instanceof Map;
  }
  function d(e2) {
    return e2 instanceof Set;
  }
  function h(e2) {
    return e2.copy_ || e2.base_;
  }
  function y(e2, t2) {
    if (u(e2)) return new Map(e2);
    if (d(e2)) return new Set(e2);
    if (Array.isArray(e2)) return Array.prototype.slice.call(e2);
    let a2 = m(e2);
    if (true !== t2 && ("class_only" !== t2 || a2)) {
      let t3 = i(e2);
      return null !== t3 && a2 ? { ...e2 } : Object.assign(Object.create(t3), e2);
    }
    {
      let t3 = Object.getOwnPropertyDescriptors(e2);
      delete t3[s];
      let a3 = Reflect.ownKeys(t3);
      for (let r2 = 0; r2 < a3.length; r2++) {
        let s2 = a3[r2], n2 = t3[s2];
        false === n2.writable && (n2.writable = true, n2.configurable = true), (n2.get || n2.set) && (t3[s2] = { configurable: true, writable: true, enumerable: n2.enumerable, value: e2[s2] });
      }
      return Object.create(i(e2), t3);
    }
  }
  function b(e2, t2 = false) {
    return O(e2) || o(e2) || !c(e2) || (f(e2) > 1 && (e2.set = e2.add = e2.clear = e2.delete = I), Object.freeze(e2), t2 && Object.entries(e2).forEach(([e3, t3]) => b(t3, true))), e2;
  }
  function I() {
    n(2);
  }
  function O(e2) {
    return Object.isFrozen(e2);
  }
  var j = {};
  function A(e2) {
    let t2 = j[e2];
    return t2 || n(0), t2;
  }
  function w(e2, t2) {
    t2 && (A("Patches"), e2.patches_ = [], e2.inversePatches_ = [], e2.patchListener_ = t2);
  }
  function E(e2) {
    T(e2), e2.drafts_.forEach(S), e2.drafts_ = null;
  }
  function T(e2) {
    e2 === t && (t = e2.parent_);
  }
  function v(e2) {
    return t = { drafts_: [], parent_: t, immer_: e2, canAutoFreeze_: true, unfinalizedDrafts_: 0 };
  }
  function S(e2) {
    let t2 = e2[s];
    0 === t2.type_ || 1 === t2.type_ ? t2.revoke_() : t2.revoked_ = true;
  }
  function P(e2, t2) {
    t2.unfinalizedDrafts_ = t2.drafts_.length;
    let r2 = t2.drafts_[0];
    return void 0 !== e2 && e2 !== r2 ? (r2[s].modified_ && (E(t2), n(4)), c(e2) && (e2 = D(t2, e2), t2.parent_ || R(t2, e2)), t2.patches_ && A("Patches").generateReplacementPatches_(r2[s].base_, e2, t2.patches_, t2.inversePatches_)) : e2 = D(t2, r2, []), E(t2), t2.patches_ && t2.patchListener_(t2.patches_, t2.inversePatches_), e2 !== a ? e2 : void 0;
  }
  function D(e2, t2, a2) {
    if (O(t2)) return t2;
    let r2 = t2[s];
    if (!r2) return l(t2, (s2, n2) => C(e2, r2, t2, s2, n2, a2)), t2;
    if (r2.scope_ !== e2) return t2;
    if (!r2.modified_) return R(e2, r2.base_, true), r2.base_;
    if (!r2.finalized_) {
      r2.finalized_ = true, r2.scope_.unfinalizedDrafts_--;
      let t3 = r2.copy_, s2 = t3, n2 = false;
      3 === r2.type_ && (s2 = new Set(t3), t3.clear(), n2 = true), l(s2, (s3, i2) => C(e2, r2, t3, s3, i2, a2, n2)), R(e2, t3, false), a2 && e2.patches_ && A("Patches").generatePatches_(r2, a2, e2.patches_, e2.inversePatches_);
    }
    return r2.copy_;
  }
  function C(e2, t2, a2, r2, s2, n2, i2) {
    if (o(s2)) {
      let i3 = D(e2, s2, n2 && t2 && 3 !== t2.type_ && !g(t2.assigned_, r2) ? n2.concat(r2) : void 0);
      if (_(a2, r2, i3), !o(i3)) return;
      e2.canAutoFreeze_ = false;
    } else i2 && a2.add(s2);
    if (c(s2) && !O(s2)) {
      if (!e2.immer_.autoFreeze_ && e2.unfinalizedDrafts_ < 1) return;
      D(e2, s2), (!t2 || !t2.scope_.parent_) && "symbol" != typeof r2 && Object.prototype.propertyIsEnumerable.call(a2, r2) && R(e2, s2);
    }
  }
  function R(e2, t2, a2 = false) {
    !e2.parent_ && e2.immer_.autoFreeze_ && e2.canAutoFreeze_ && b(t2, a2);
  }
  var L = { get(e2, t2) {
    if (t2 === s) return e2;
    let a2 = h(e2);
    if (!g(a2, t2)) {
      var r2;
      let s2;
      return r2 = e2, (s2 = M(a2, t2)) ? "value" in s2 ? s2.value : s2.get?.call(r2.draft_) : void 0;
    }
    let n2 = a2[t2];
    return e2.finalized_ || !c(n2) ? n2 : n2 === U(e2.base_, t2) ? (B(e2), e2.copy_[t2] = z(n2, e2)) : n2;
  }, has: (e2, t2) => t2 in h(e2), ownKeys: (e2) => Reflect.ownKeys(h(e2)), set(e2, t2, a2) {
    let r2 = M(h(e2), t2);
    if (r2?.set) return r2.set.call(e2.draft_, a2), true;
    if (!e2.modified_) {
      let r3 = U(h(e2), t2), n2 = r3?.[s];
      if (n2 && n2.base_ === a2) return e2.copy_[t2] = a2, e2.assigned_[t2] = false, true;
      if ((a2 === r3 ? 0 !== a2 || 1 / a2 == 1 / r3 : a2 != a2 && r3 != r3) && (void 0 !== a2 || g(e2.base_, t2))) return true;
      B(e2), k(e2);
    }
    return !!(e2.copy_[t2] === a2 && (void 0 !== a2 || t2 in e2.copy_) || Number.isNaN(a2) && Number.isNaN(e2.copy_[t2])) || (e2.copy_[t2] = a2, e2.assigned_[t2] = true, true);
  }, deleteProperty: (e2, t2) => (void 0 !== U(e2.base_, t2) || t2 in e2.base_ ? (e2.assigned_[t2] = false, B(e2), k(e2)) : delete e2.assigned_[t2], e2.copy_ && delete e2.copy_[t2], true), getOwnPropertyDescriptor(e2, t2) {
    let a2 = h(e2), r2 = Reflect.getOwnPropertyDescriptor(a2, t2);
    return r2 ? { writable: true, configurable: 1 !== e2.type_ || "length" !== t2, enumerable: r2.enumerable, value: a2[t2] } : r2;
  }, defineProperty() {
    n(11);
  }, getPrototypeOf: (e2) => i(e2.base_), setPrototypeOf() {
    n(12);
  } }, N = {};
  function U(e2, t2) {
    let a2 = e2[s];
    return (a2 ? h(a2) : e2)[t2];
  }
  function M(e2, t2) {
    if (!(t2 in e2)) return;
    let a2 = i(e2);
    for (; a2; ) {
      let e3 = Object.getOwnPropertyDescriptor(a2, t2);
      if (e3) return e3;
      a2 = i(a2);
    }
  }
  function k(e2) {
    !e2.modified_ && (e2.modified_ = true, e2.parent_ && k(e2.parent_));
  }
  function B(e2) {
    e2.copy_ || (e2.copy_ = y(e2.base_, e2.scope_.immer_.useStrictShallowCopy_));
  }
  function z(e2, a2) {
    let r2 = u(e2) ? A("MapSet").proxyMap_(e2, a2) : d(e2) ? A("MapSet").proxySet_(e2, a2) : (function(e3, a3) {
      let r3 = Array.isArray(e3), s2 = { type_: +!!r3, scope_: a3 ? a3.scope_ : t, modified_: false, finalized_: false, assigned_: {}, parent_: a3, base_: e3, draft_: null, copy_: null, revoke_: null, isManual_: false }, n2 = s2, i2 = L;
      r3 && (n2 = [s2], i2 = N);
      let { revoke: o2, proxy: c2 } = Proxy.revocable(n2, i2);
      return s2.draft_ = c2, s2.revoke_ = o2, c2;
    })(e2, a2);
    return (a2 ? a2.scope_ : t).drafts_.push(r2), r2;
  }
  function G(e2) {
    return o(e2) || n(10), (function e3(t2) {
      let a2;
      if (!c(t2) || O(t2)) return t2;
      let r2 = t2[s];
      if (r2) {
        if (!r2.modified_) return r2.base_;
        r2.finalized_ = true, a2 = y(t2, r2.scope_.immer_.useStrictShallowCopy_);
      } else a2 = y(t2, true);
      return l(a2, (t3, r3) => {
        _(a2, t3, e3(r3));
      }), r2 && (r2.finalized_ = false), a2;
    })(e2);
  }
  l(L, (e2, t2) => {
    N[e2] = function() {
      return arguments[0] = arguments[0][0], t2.apply(this, arguments);
    };
  }), N.deleteProperty = function(e2, t2) {
    return N.set.call(this, e2, t2, void 0);
  }, N.set = function(e2, t2, a2) {
    return L.set.call(this, e2[0], t2, a2, e2[0]);
  };
  var H = new class {
    constructor(e2) {
      this.autoFreeze_ = true, this.useStrictShallowCopy_ = false, this.produce = (e3, t2, r2) => {
        let s2;
        if ("function" == typeof e3 && "function" != typeof t2) {
          let a2 = t2;
          t2 = e3;
          let r3 = this;
          return function(e4 = a2, ...s3) {
            return r3.produce(e4, (e5) => t2.call(this, e5, ...s3));
          };
        }
        if ("function" != typeof t2 && n(6), void 0 !== r2 && "function" != typeof r2 && n(7), c(e3)) {
          let a2 = v(this), n2 = z(e3, void 0), i2 = true;
          try {
            s2 = t2(n2), i2 = false;
          } finally {
            i2 ? E(a2) : T(a2);
          }
          return w(a2, r2), P(s2, a2);
        }
        if (e3 && "object" == typeof e3) n(1);
        else {
          if (void 0 === (s2 = t2(e3)) && (s2 = e3), s2 === a && (s2 = void 0), this.autoFreeze_ && b(s2, true), r2) {
            let t3 = [], a2 = [];
            A("Patches").generateReplacementPatches_(e3, s2, t3, a2), r2(t3, a2);
          }
          return s2;
        }
      }, this.produceWithPatches = (e3, t2) => {
        let a2, r2;
        return "function" == typeof e3 ? (t3, ...a3) => this.produceWithPatches(t3, (t4) => e3(t4, ...a3)) : [this.produce(e3, t2, (e4, t3) => {
          a2 = e4, r2 = t3;
        }), a2, r2];
      }, "boolean" == typeof e2?.autoFreeze && this.setAutoFreeze(e2.autoFreeze), "boolean" == typeof e2?.useStrictShallowCopy && this.setUseStrictShallowCopy(e2.useStrictShallowCopy);
    }
    createDraft(e2) {
      c(e2) || n(8), o(e2) && (e2 = G(e2));
      let t2 = v(this), a2 = z(e2, void 0);
      return a2[s].isManual_ = true, T(t2), a2;
    }
    finishDraft(e2, t2) {
      let a2 = e2 && e2[s];
      a2 && a2.isManual_ || n(9);
      let { scope_: r2 } = a2;
      return w(r2, t2), P(void 0, r2);
    }
    setAutoFreeze(e2) {
      this.autoFreeze_ = e2;
    }
    setUseStrictShallowCopy(e2) {
      this.useStrictShallowCopy_ = e2;
    }
    applyPatches(e2, t2) {
      let a2;
      for (a2 = t2.length - 1; a2 >= 0; a2--) {
        let r3 = t2[a2];
        if (0 === r3.path.length && "replace" === r3.op) {
          e2 = r3.value;
          break;
        }
      }
      a2 > -1 && (t2 = t2.slice(a2 + 1));
      let r2 = A("Patches").applyPatches_;
      return o(e2) ? r2(e2, t2) : this.produce(e2, (e3) => r2(e3, t2));
    }
  }(), X = H.produce;
  H.produceWithPatches.bind(H), H.setAutoFreeze.bind(H), H.setUseStrictShallowCopy.bind(H), H.applyPatches.bind(H), H.createDraft.bind(H), H.finishDraft.bind(H), e.s(["T", 0, G, "s", 0, b, "p", 0, o, "i", 0, c, "M", 0, function(e2) {
    return o(e2) || n(15), e2[s].base_;
  }, "o", 0, X]);
}, 745725, (e) => {
  "use strict";
  let t = (e2) => crypto.getRandomValues(new Uint8Array(e2));
  e.s(["O", 0, (e2, a = 21) => {
    var r;
    let s, n;
    return r = a, n = -~(1.6 * (s = (2 << Math.log(e2.length - 1) / Math.LN2) - 1) * r / e2.length), (a2 = r) => {
      if (a2 <= 0) return "";
      let i = "";
      for (; ; ) {
        let r2 = t(n), o = 0 | n;
        for (; o--; ) if ((i += e2[r2[o] & s] || "").length === a2) return i;
      }
    };
  }, "t", 0, (e2 = 21) => crypto.getRandomValues(new Uint8Array(e2)).reduce((e3, t2) => ((t2 &= 63) < 36 ? e3 += t2.toString(36) : t2 < 62 ? e3 += (t2 - 26).toString(36).toUpperCase() : t2 > 62 ? e3 += "-" : e3 += "_", e3), "")], 745725);
}, 561466, (e, t, a) => {
  var r = { 221: function(t2) {
    "use strict";
    t2.exports = e.r(388478);
  } }, s = {};
  function n(e2) {
    var t2 = s[e2];
    if (void 0 !== t2) return t2.exports;
    var a2 = s[e2] = { exports: {} }, i2 = true;
    try {
      r[e2](a2, a2.exports, n), i2 = false;
    } finally {
      i2 && delete s[e2];
    }
    return a2.exports;
  }
  n.ab = "/ROOT/node_modules/next/dist/compiled/native-url/";
  var i = {};
  !(function() {
    var e2, t2 = (e2 = n(221)) && "object" == typeof e2 && "default" in e2 ? e2.default : e2, a2 = /https?|ftp|gopher|file/;
    function r2(e3) {
      "string" == typeof e3 && (e3 = h(e3));
      var r3, s3, n2, i2, o2, c2, p2, m2, l2, f2 = (s3 = (r3 = e3).auth, n2 = r3.hostname, i2 = r3.protocol || "", o2 = r3.pathname || "", c2 = r3.hash || "", p2 = r3.query || "", m2 = false, s3 = s3 ? encodeURIComponent(s3).replace(/%3A/i, ":") + "@" : "", r3.host ? m2 = s3 + r3.host : n2 && (m2 = s3 + (~n2.indexOf(":") ? "[" + n2 + "]" : n2), r3.port && (m2 += ":" + r3.port)), p2 && "object" == typeof p2 && (p2 = t2.encode(p2)), l2 = r3.search || p2 && "?" + p2 || "", i2 && ":" !== i2.substr(-1) && (i2 += ":"), r3.slashes || (!i2 || a2.test(i2)) && false !== m2 ? (m2 = "//" + (m2 || ""), o2 && "/" !== o2[0] && (o2 = "/" + o2)) : m2 || (m2 = ""), c2 && "#" !== c2[0] && (c2 = "#" + c2), l2 && "?" !== l2[0] && (l2 = "?" + l2), { protocol: i2, host: m2, pathname: o2 = o2.replace(/[?#]/g, encodeURIComponent), search: l2 = l2.replace("#", "%23"), hash: c2 });
      return "" + f2.protocol + f2.host + f2.pathname + f2.search + f2.hash;
    }
    var s2 = "http://", o = s2 + "w.w", c = /^([a-z0-9.+-]*:\/\/\/)([a-z0-9.+-]:\/*)?/i, p = /https?|ftp|gopher|file/;
    function m(e3, t3) {
      var a3 = "string" == typeof e3 ? h(e3) : e3;
      e3 = "object" == typeof e3 ? r2(e3) : e3;
      var n2 = h(t3), i2 = "";
      a3.protocol && !a3.slashes && (i2 = a3.protocol, e3 = e3.replace(a3.protocol, ""), i2 += "/" === t3[0] || "/" === e3[0] ? "/" : ""), i2 && n2.protocol && (i2 = "", n2.slashes || (i2 = n2.protocol, t3 = t3.replace(n2.protocol, "")));
      var m2 = e3.match(c);
      m2 && !n2.protocol && (e3 = e3.substr((i2 = m2[1] + (m2[2] || "")).length), /^\/\/[^/]/.test(t3) && (i2 = i2.slice(0, -1)));
      var l2 = new URL(e3, o + "/"), f2 = new URL(t3, l2).toString().replace(o, ""), g2 = n2.protocol || a3.protocol;
      return g2 += a3.slashes || n2.slashes ? "//" : "", !i2 && g2 ? f2 = f2.replace(s2, g2) : i2 && (f2 = f2.replace(s2, "")), p.test(f2) || ~t3.indexOf(".") || "/" === e3.slice(-1) || "/" === t3.slice(-1) || "/" !== f2.slice(-1) || (f2 = f2.slice(0, -1)), i2 && (f2 = i2 + ("/" === f2[0] ? f2.substr(1) : f2)), f2;
    }
    function l() {
    }
    l.prototype.parse = h, l.prototype.format = r2, l.prototype.resolve = m, l.prototype.resolveObject = m;
    var f = /^https?|ftp|gopher|file/, g = /^(.*?)([#?].*)/, _ = /^([a-z0-9.+-]*:)(\/{0,3})(.*)/i, u = /^([a-z0-9.+-]*:)?\/\/\/*/i, d = /^([a-z0-9.+-]*:)(\/{0,2})\[(.*)\]$/i;
    function h(e3, a3, s3) {
      if (void 0 === a3 && (a3 = false), void 0 === s3 && (s3 = false), e3 && "object" == typeof e3 && e3 instanceof l) return e3;
      var n2 = (e3 = e3.trim()).match(g);
      e3 = n2 ? n2[1].replace(/\\/g, "/") + n2[2] : e3.replace(/\\/g, "/"), d.test(e3) && "/" !== e3.slice(-1) && (e3 += "/");
      var i2 = !/(^javascript)/.test(e3) && e3.match(_), c2 = u.test(e3), p2 = "";
      i2 && (f.test(i2[1]) || (p2 = i2[1].toLowerCase(), e3 = "" + i2[2] + i2[3]), i2[2] || (c2 = false, f.test(i2[1]) ? (p2 = i2[1], e3 = "" + i2[3]) : e3 = "//" + i2[3]), 3 !== i2[2].length && 1 !== i2[2].length || (p2 = i2[1], e3 = "/" + i2[3]));
      var m2, h2 = (n2 ? n2[1] : e3).match(/^https?:\/\/[^/]+(:[0-9]+)(?=\/|$)/), y = h2 && h2[1], b = new l(), I = "", O = "";
      try {
        m2 = new URL(e3);
      } catch (t3) {
        I = t3, p2 || s3 || !/^\/\//.test(e3) || /^\/\/.+[@.]/.test(e3) || (O = "/", e3 = e3.substr(1));
        try {
          m2 = new URL(e3, o);
        } catch (e4) {
          return b.protocol = p2, b.href = p2, b;
        }
      }
      b.slashes = c2 && !O, b.host = "w.w" === m2.host ? "" : m2.host, b.hostname = "w.w" === m2.hostname ? "" : m2.hostname.replace(/(\[|\])/g, ""), b.protocol = I ? p2 || null : m2.protocol, b.search = m2.search.replace(/\\/g, "%5C"), b.hash = m2.hash.replace(/\\/g, "%5C");
      var j = e3.split("#");
      !b.search && ~j[0].indexOf("?") && (b.search = "?"), b.hash || "" !== j[1] || (b.hash = "#"), b.query = a3 ? t2.decode(m2.search.substr(1)) : b.search.substr(1), b.pathname = O + (i2 ? m2.pathname.replace(/['^|`]/g, function(e4) {
        return "%" + e4.charCodeAt().toString(16).toUpperCase();
      }).replace(/((?:%[0-9A-F]{2})+)/g, function(e4, t3) {
        try {
          return decodeURIComponent(t3).split("").map(function(e5) {
            var t4 = e5.charCodeAt();
            return t4 > 256 || /^[a-z0-9]$/i.test(e5) ? e5 : "%" + t4.toString(16).toUpperCase();
          }).join("");
        } catch (e5) {
          return t3;
        }
      }) : m2.pathname), "about:" === b.protocol && "blank" === b.pathname && (b.protocol = "", b.pathname = ""), I && "/" !== e3[0] && (b.pathname = b.pathname.substr(1)), p2 && !f.test(p2) && "/" !== e3.slice(-1) && "/" === b.pathname && (b.pathname = ""), b.path = b.pathname + b.search, b.auth = [m2.username, m2.password].map(decodeURIComponent).filter(Boolean).join(":"), b.port = m2.port, y && !b.host.endsWith(y) && (b.host += y, b.port = y.slice(1)), b.href = O ? "" + b.pathname + b.search + b.hash : r2(b);
      var A = /^(file)/.test(b.href) ? ["host", "hostname"] : [];
      return Object.keys(b).forEach(function(e4) {
        ~A.indexOf(e4) || (b[e4] = b[e4] || null);
      }), b;
    }
    i.parse = h, i.format = r2, i.resolve = m, i.resolveObject = function(e3, t3) {
      return h(m(e3, t3));
    }, i.Url = l;
  })(), t.exports = i;
}, 388478, (e, t, a) => {
  !(function() {
    "use strict";
    var e2 = { 922: function(e3) {
      e3.exports = function(e4, a3, r2, s2) {
        a3 = a3 || "&", r2 = r2 || "=";
        var n = {};
        if ("string" != typeof e4 || 0 === e4.length) return n;
        var i = /\+/g;
        e4 = e4.split(a3);
        var o = 1e3;
        s2 && "number" == typeof s2.maxKeys && (o = s2.maxKeys);
        var c = e4.length;
        o > 0 && c > o && (c = o);
        for (var p = 0; p < c; ++p) {
          var m, l, f, g, _ = e4[p].replace(i, "%20"), u = _.indexOf(r2);
          (u >= 0 ? (m = _.substr(0, u), l = _.substr(u + 1)) : (m = _, l = ""), f = decodeURIComponent(m), g = decodeURIComponent(l), Object.prototype.hasOwnProperty.call(n, f)) ? t2(n[f]) ? n[f].push(g) : n[f] = [n[f], g] : n[f] = g;
        }
        return n;
      };
      var t2 = Array.isArray || function(e4) {
        return "[object Array]" === Object.prototype.toString.call(e4);
      };
    }, 790: function(e3) {
      var t2 = function(e4) {
        switch (typeof e4) {
          case "string":
            return e4;
          case "boolean":
            return e4 ? "true" : "false";
          case "number":
            return isFinite(e4) ? e4 : "";
          default:
            return "";
        }
      };
      e3.exports = function(e4, n, i, o) {
        return (n = n || "&", i = i || "=", null === e4 && (e4 = void 0), "object" == typeof e4) ? r2(s2(e4), function(s3) {
          var o2 = encodeURIComponent(t2(s3)) + i;
          return a3(e4[s3]) ? r2(e4[s3], function(e5) {
            return o2 + encodeURIComponent(t2(e5));
          }).join(n) : o2 + encodeURIComponent(t2(e4[s3]));
        }).join(n) : o ? encodeURIComponent(t2(o)) + i + encodeURIComponent(t2(e4)) : "";
      };
      var a3 = Array.isArray || function(e4) {
        return "[object Array]" === Object.prototype.toString.call(e4);
      };
      function r2(e4, t3) {
        if (e4.map) return e4.map(t3);
        for (var a4 = [], r3 = 0; r3 < e4.length; r3++) a4.push(t3(e4[r3], r3));
        return a4;
      }
      var s2 = Object.keys || function(e4) {
        var t3 = [];
        for (var a4 in e4) Object.prototype.hasOwnProperty.call(e4, a4) && t3.push(a4);
        return t3;
      };
    } }, a2 = {};
    function r(t2) {
      var s2 = a2[t2];
      if (void 0 !== s2) return s2.exports;
      var n = a2[t2] = { exports: {} }, i = true;
      try {
        e2[t2](n, n.exports, r), i = false;
      } finally {
        i && delete a2[t2];
      }
      return n.exports;
    }
    r.ab = "/ROOT/node_modules/next/dist/compiled/querystring-es3/";
    var s = {};
    s.decode = s.parse = r(922), s.encode = s.stringify = r(790), t.exports = s;
  })();
}, 367792, (e) => {
  "use strict";
  var t = e.i(350461);
  let a = (t.default.env.NEXT_PUBLIC_GAMMA_PUBLIC_HOST_SUFFIX ?? "").toLowerCase(), r = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/, s = (e2, t2) => {
    let a2 = new URL(e2);
    return a2.hostname = t2, a2.origin;
  }, n = () => {
    let e2;
    return ((e3) => {
      if (!a || !e3.endsWith(`.${a}`)) return false;
      let t2 = e3.slice(0, -(a.length + 1));
      return r.test(t2);
    })(e2 = (window.location.host ?? "").replace(/:\d+$/, "").toLowerCase()) ? e2 : void 0;
  }, i = new URLSearchParams(window.location.search).get("EDITOR_ANIMATION_DEBUG_FACTOR"), o = window.Cypress ? window.ANIMATION_DEBUG_FACTOR : null !== i ? Number(i) : void 0, c = document.cookie.includes("gammadebug=gtpwtw"), p = document.cookie.includes("gamma_e2e_user=true"), m = new URLSearchParams(window.location.search).get("token") || "", l = "null" === window.origin, f = "/docs/doc-viewer" === window.location.pathname, g = !!window.gammaPuppeteerService || f, _ = { API_HOST: "https://api.gamma.app", AI_API_HOST: "https://ai.api.gamma.app", AGENT_API_HOST: t.default.env.NEXT_PUBLIC_AGENT_API_HOST || "", APPLICATION_ENVIRONMENT: "production", CHURNKEY_APP_ID: "7blc4aqmp", CHURNKEY_MODE: "live", DATADOG_CLIENT_TOKEN: "pubd1816668e8c2bc25ca86419d71c47f80", DATADOG_APP_ID: t.default.env.NEXT_PUBLIC_DATADOG_APP_ID || "", DATADOG_RUM_CLIENT_TOKEN: t.default.env.NEXT_PUBLIC_DATADOG_RUM_CLIENT_TOKEN || "", DATADOG_RUM_SAMPLE_RATE: Number(t.default.env.NEXT_PUBLIC_DATADOG_RUM_SAMPLE_RATE) || 10, EMBED_PROXY_URL: "https://embed-proxy-prod.gamma-app.workers.dev/", EVENT_TRACKING_ENDPOINT: "events.api.gamma.app/v1", FRONTEND_PORT: t.default.env.NEXT_PUBLIC_FRONTEND_PORT || "", FRONTEND_URL: "https://gamma.app", GOOGLE_DRIVE_IMPORT_CLIENT_ID: "1031118683051-cccir3o5j0qjmbevr11a3tmavlt0qard.apps.googleusercontent.com", GOOGLE_PROJECT_ID: "1031118683051", GOOGLE_API_KEY: "AIza_REDACTED_BY_GITOBE", HIGHLIGHT_PROJECT_ID: t.default.env.NEXT_PUBLIC_HIGHLIGHT_PROJECT_ID || "", IMAGE_WORKER_HOST: "https://imgproxy.gamma.app", INTERCOM_APP_ID: "ihnzqaok", KNOCK_FEED_ID: "9ea342c4-39f2-4432-8331-2ebee95759a8", KNOCK_PUBLIC_KEY: "pk_E0IL_q64ZtJtZbuIWzRxNr4d-NTviUlDi6DW7QjsXC4", LAUNCH_DARKLY_CLIENT_SIDE_ID: "61e83cfd8ac5a016e6f0d0b6", LINKEDIN_CLIENT_ID: "86azhyybctszo6", MULTIPLAYER_WS_URL: "wss://multiplayer.api.gamma.app", NEXT_PUBLIC_GA_ID: "G-JTMLK9TNNV", NEXT_PUBLIC_VERCEL_GIT_COMMIT_MESSAGE: "Merge rc-20261218-3 into prod", NEXT_PUBLIC_VERCEL_URL: "gamma-6pkr99do7-gamma-app.vercel.app", NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: "pk_live_REDACTED_BY_GITOBE", RECAPTCHA_SCORING_KEY: "6LdCntgoAAAAAA-MuuSZIeM7COJCac-Z8wj9Nj2p", RECAPTCHA_CHECKBOX_KEY: "6LcE4OUoAAAAAOruJAwQdjNA7puomGoVVmN0ytZe", SLACK_CLIENT_ID: "1317858430720.3036315640336", TRANSLOADIT_AUTH_KEY: "IDJ6Rr1kqH8DVAKrZ2iFmw95dnPs5b3Y", TRANSLOADIT_IMAGE_TEMPLATE_ID: "6a17f9f7a509468a98329d354a04841f", TRANSLOADIT_THEME_IMAGE_TEMPLATE_ID: "6a17f9f7a509468a98329d354a04841f", TRANSLOADIT_FILE_TEMPLATE_ID: "fc51a03dc6dd4e4d9cf5ee53fffd72ce", TRANSLOADIT_FILE_UPLOAD_WITH_EXPIRE_TEMPLATE_ID: "10bf371581784df8b19c902c38323722", TRANSLOADIT_DESIGN_IMAGE_TEMPLATE_ID: "8df40abc345c45869efe58efc50c073d", TRANSLOADIT_DOC_IMPORT_TEMPLATE_ID: "0ee80b7d8cff4d99966c2943456a1b22", TRANSLOADIT_VIDEO_UPLOAD_TEMPLATE_ID: "d4c21c2910804f9986f3becb42863195", VERCEL_GIT_COMMIT_REF: "prod", VISITOR_ID_COOKIE_DOMAIN: ".gamma.app", CANNY_APP_ID: "62fec2ae4f80df44a5abffe5", CONCEPTUAL_API_KEY: "750dd68bc12b0f01964f5faeadf4367e78943fa05192587667817cf1e134a13e", CONCEPTUAL_TRACKING_HOST: "wandering-swan-gqzvlj.gamma.app", POSTHOG_PROJECT_TOKEN: "phc_BajdHCrUec2PSc9NLt7yajDRGa8RhqMmrznoKN8Yb92b", POSTHOG_API_HOST: "https://eu.posthog.com", DEV_LOCAL_EXPORT: t.default.env.NEXT_PUBLIC_DEV_LOCAL_EXPORT || "", DEPLOYMENT_TIMESTAMP: Number("1797635705067") || 0, GIT_SHA: "cf41c2e7", BUILD_HASH: "6pkr99do7", DEBUG_ENABLED: c, EDITOR_ANIMATION_DEBUG_FACTOR: o, GAMMA_E2E_USER: p, IS_CLIENT_SIDE: true, IS_USER_TESTING_SESSION: false, OG_IMAGE_URL: "https://static.gamma.app/images/gamma-banner-8d71c455.png", OG_IMAGE_URL_REBRAND: "https://static.gamma.app/images/gamma-banner-8d71c455.png", SCHEMA_BUILD: "true" === t.default.env.SCHEMA_BUILD, SHARE_TOKEN: m, IS_OPAQUE_ORIGIN: l, GAMMA_PUPPETEER_SERVICE: g, IS_ADMIN_DOC_VIEWER: f, GAMMA_CYPRESS_TEST: !!window.Cypress };
  if ("dev" === _.APPLICATION_ENVIRONMENT && t.default.env.NEXT_PUBLIC_DEV_PREVIEW_ORIGIN === window.location.origin) {
    let e2 = window.location.origin;
    _.API_HOST = `${e2}/__gamma_api`, _.AI_API_HOST = _.API_HOST, _.FRONTEND_URL = e2, _.MULTIPLAYER_WS_URL = `${e2.replace(/^https:/, "wss:")}/__gamma_multiplayer`, _.VISITOR_ID_COOKIE_DOMAIN = "";
  } else if (t.default.env.NEXT_PUBLIC_GAMMA_PUBLIC_HOST_SUFFIX) {
    for (let e3 of ["API_HOST", "AI_API_HOST", "FRONTEND_URL", "MULTIPLAYER_WS_URL"]) {
      let t2 = _[e3];
      Object.defineProperty(_, e3, { enumerable: true, get: () => {
        let e4 = n();
        return e4 ? s(t2, e4) : t2;
      }, set: (e4) => {
        t2 = e4;
      } });
    }
    let e2 = _.VISITOR_ID_COOKIE_DOMAIN;
    Object.defineProperty(_, "VISITOR_ID_COOKIE_DOMAIN", { enumerable: true, get: () => n() ? "" : e2, set: (t2) => {
      e2 = t2;
    } });
  }
  e.s(["S", 0, _, "w", 0, function(e2, t2) {
    _[e2] = t2;
  }], 367792);
}, 609614, (e) => {
  "use strict";
  e.s(["F", 0, "Made with Gamma. A new medium for presenting ideas, powered by AI.", "U", 0, 300]);
}, 729865, (e) => {
  "use strict";
  var t = e.i(408122);
  let a = { "flat-corporate": { name: () => t.X._({ id: "lJ5-rj" }), previewImages: ["https://static.gamma.app/images/style-references-sm/flat-corporate--thumb--0-5696652e.jpg", "https://static.gamma.app/images/style-references-sm/flat-corporate--ref--0-1a81f0ae.jpg", "https://static.gamma.app/images/style-references-sm/flat-corporate--ref--1-965a794b.jpg", "https://static.gamma.app/images/style-references-sm/flat-corporate--ref--2-81807495.jpg", "https://static.gamma.app/images/style-references-sm/flat-corporate--ref--3-503c8926.jpg"] }, isometric: { name: () => t.X._({ id: "oVCDOY" }), previewImages: ["https://static.gamma.app/images/style-references-sm/isometric--thumb--0-68d2afc7.jpg", "https://static.gamma.app/images/style-references-sm/isometric--ref--0-6f9eac8d.jpg", "https://static.gamma.app/images/style-references-sm/isometric--ref--1-5f57b83f.jpg", "https://static.gamma.app/images/style-references-sm/isometric--ref--2-0485f244.jpg", "https://static.gamma.app/images/style-references-sm/isometric--ref--3-0240d77b.jpg", "https://static.gamma.app/images/style-references-sm/isometric--ref--4-7652b6d8.jpg"] }, bold_poster_design: { name: () => t.X._({ id: "XOpj4K" }), previewImages: ["https://static.gamma.app/images/style-references-sm/bold_poster_design--thumb--0-cc5b2ffc.jpg", "https://static.gamma.app/images/style-references-sm/bold_poster_design--ref--0-072286a5.jpg", "https://static.gamma.app/images/style-references-sm/bold_poster_design--ref--1-9ab905f4.jpg", "https://static.gamma.app/images/style-references-sm/bold_poster_design--ref--2-725ab884.jpg", "https://static.gamma.app/images/style-references-sm/bold_poster_design--ref--3-6d156aff.jpg", "https://static.gamma.app/images/style-references-sm/bold_poster_design--ref--4-1365c0fe.jpg"] }, continuous_line_art: { name: () => t.X._({ id: "ZscGpY" }), previewImages: ["https://static.gamma.app/images/style-references-sm/continuous_line_art--thumb--0-b64ee66a.jpg", "https://static.gamma.app/images/style-references-sm/continuous_line_art--ref--0-6fd29d19.jpg", "https://static.gamma.app/images/style-references-sm/continuous_line_art--ref--1-68277661.jpg", "https://static.gamma.app/images/style-references-sm/continuous_line_art--ref--2-136ade5d.jpg", "https://static.gamma.app/images/style-references-sm/continuous_line_art--ref--3-fd0bc08a.jpg", "https://static.gamma.app/images/style-references-sm/continuous_line_art--ref--4-18a3524b.jpg"] }, doodle: { name: () => t.X._({ id: "nBny1H" }), previewImages: ["https://static.gamma.app/images/style-references-sm/doodle--thumb--0-89f55c1b.jpg", "https://static.gamma.app/images/style-references-sm/doodle--ref--0-0fc7b4d9.jpg", "https://static.gamma.app/images/style-references-sm/doodle--ref--1-63291352.jpg", "https://static.gamma.app/images/style-references-sm/doodle--ref--2-baa8c5f5.jpg", "https://static.gamma.app/images/style-references-sm/doodle--ref--3-8d6aaaa3.jpg", "https://static.gamma.app/images/style-references-sm/doodle--ref--4-cca66c62.jpg"] }, technical_line: { name: () => t.X._({ id: "DaOgRi" }), previewImages: ["https://static.gamma.app/images/style-references-sm/technical_line--thumb--0-df4d3702.jpg", "https://static.gamma.app/images/style-references-sm/technical_line--ref--0-43711bf2.jpg", "https://static.gamma.app/images/style-references-sm/technical_line--ref--1-c71ab635.jpg", "https://static.gamma.app/images/style-references-sm/technical_line--ref--2-df75849a.jpg", "https://static.gamma.app/images/style-references-sm/technical_line--ref--3-963c4143.jpg", "https://static.gamma.app/images/style-references-sm/technical_line--ref--4-ca4dc58b.jpg"] }, spot_color_line_drawing: { name: () => t.X._({ id: "BBq-nu" }), previewImages: ["https://static.gamma.app/images/style-references-sm/spot_color_line_drawing--thumb--0-2461a824.jpg", "https://static.gamma.app/images/style-references-sm/spot_color_line_drawing--ref--0-b968b303.jpg", "https://static.gamma.app/images/style-references-sm/spot_color_line_drawing--ref--1-51c1961f.jpg", "https://static.gamma.app/images/style-references-sm/spot_color_line_drawing--ref--2-9244aea6.jpg", "https://static.gamma.app/images/style-references-sm/spot_color_line_drawing--ref--3-ce74922c.jpg", "https://static.gamma.app/images/style-references-sm/spot_color_line_drawing--ref--4-1d45bfa1.jpg"] } }, r = { "painterly-collage": { name: () => t.X._({ id: "3Vqfc4" }), previewImages: ["https://static.gamma.app/images/style-references-sm/painterly-collage--ref--1-0680a00cfda2.jpg", "https://static.gamma.app/images/style-references-sm/painterly-collage--ref--2-94b1c33fefe4.jpg", "https://static.gamma.app/images/style-references-sm/painterly-collage--ref--3-8ada5204c918.jpg"], removeBackground: false }, gouache_paint: { name: () => t.X._({ id: "Wo9xdl" }), previewImages: ["https://static.gamma.app/images/style-references-sm/gouache_paint--thumb--0-da0effb3.jpg", "https://static.gamma.app/images/style-references-sm/gouache_paint--ref--0-0e64962f.jpg", "https://static.gamma.app/images/style-references-sm/gouache_paint--ref--1-de839a6d.jpg", "https://static.gamma.app/images/style-references-sm/gouache_paint--ref--2-760a8d07.jpg", "https://static.gamma.app/images/style-references-sm/gouache_paint--ref--3-6f806b9d.jpg", "https://static.gamma.app/images/style-references-sm/gouache_paint--ref--4-2abe23b3.jpg"] }, watercolor_neat: { name: () => t.X._({ id: "C1_4SP" }), previewImages: ["https://static.gamma.app/images/style-references-sm/watercolor_neat--thumb--0-76dcf618.jpg", "https://static.gamma.app/images/style-references-sm/watercolor_neat--ref--0-61749a7f.jpg", "https://static.gamma.app/images/style-references-sm/watercolor_neat--ref--1-d3491d15.jpg", "https://static.gamma.app/images/style-references-sm/watercolor_neat--ref--2-e4c72fc7.jpg", "https://static.gamma.app/images/style-references-sm/watercolor_neat--ref--3-33a57326.jpg", "https://static.gamma.app/images/style-references-sm/watercolor_neat--ref--4-e6821751.jpg"] } }, s = { cutout_collage: { name: () => t.X._({ id: "SaHLQI" }), previewImages: ["https://static.gamma.app/images/style-references-sm/cutout_collage--thumb--0-174ee322.jpg", "https://static.gamma.app/images/style-references-sm/cutout_collage--ref--0-05f23f9f.jpg", "https://static.gamma.app/images/style-references-sm/cutout_collage--ref--1-314a6713.jpg", "https://static.gamma.app/images/style-references-sm/cutout_collage--ref--2-0d8c75d1.jpg", "https://static.gamma.app/images/style-references-sm/cutout_collage--ref--3-19e981dc.jpg", "https://static.gamma.app/images/style-references-sm/cutout_collage--ref--4-31be0c71.jpg"] }, bauhaus_photomontage: { name: () => t.X._({ id: "rcL5mj" }), previewImages: ["https://static.gamma.app/images/style-references-sm/bauhaus_photomontage--thumb--0-7358350c.jpg", "https://static.gamma.app/images/style-references-sm/bauhaus_photomontage--ref--0-db587a10.jpg", "https://static.gamma.app/images/style-references-sm/bauhaus_photomontage--ref--1-5278b724.jpg", "https://static.gamma.app/images/style-references-sm/bauhaus_photomontage--ref--2-d7ae1d98.jpg", "https://static.gamma.app/images/style-references-sm/bauhaus_photomontage--ref--3-f7ffc6bb.jpg", "https://static.gamma.app/images/style-references-sm/bauhaus_photomontage--ref--4-0998db89.jpg"] }, magazine_editorial_cutout: { name: () => t.X._({ id: "Ehm90q" }), previewImages: ["https://static.gamma.app/images/style-references-sm/magazine_editorial_cutout--thumb--0-276b3177.jpg", "https://static.gamma.app/images/style-references-sm/magazine_editorial_cutout--ref--0-31e86bc2.jpg", "https://static.gamma.app/images/style-references-sm/magazine_editorial_cutout--ref--1-69f63280.jpg", "https://static.gamma.app/images/style-references-sm/magazine_editorial_cutout--ref--2-52e23f6c.jpg", "https://static.gamma.app/images/style-references-sm/magazine_editorial_cutout--ref--3-8d2f53b4.jpg", "https://static.gamma.app/images/style-references-sm/magazine_editorial_cutout--ref--4-14fcffca.jpg", "https://static.gamma.app/images/style-references-sm/magazine_editorial_cutout--ref--5-bea2bc9e.jpg"] }, digital_collage: { name: () => t.X._({ id: "dYW5ZT" }), previewImages: ["https://static.gamma.app/images/style-references-sm/digital_collage--thumb--0-01d66e35.jpg", "https://static.gamma.app/images/style-references-sm/digital_collage--ref--0-d0bc62c3.jpg", "https://static.gamma.app/images/style-references-sm/digital_collage--ref--1-32081ea5.jpg", "https://static.gamma.app/images/style-references-sm/digital_collage--ref--2-ea71bf15.jpg", "https://static.gamma.app/images/style-references-sm/digital_collage--ref--3-7588b3c3.jpg", "https://static.gamma.app/images/style-references-sm/digital_collage--ref--4-930d1eaa.jpg"] } }, n = { paper_cutout: { name: () => t.X._({ id: "1M74aD" }), previewImages: ["https://static.gamma.app/images/style-references-sm/paper_cutout--thumb--0-7c2bd925.jpg", "https://static.gamma.app/images/style-references-sm/paper_cutout--ref--0-598d1b08.jpg", "https://static.gamma.app/images/style-references-sm/paper_cutout--ref--1-375a651d.jpg", "https://static.gamma.app/images/style-references-sm/paper_cutout--ref--2-1c218129.jpg", "https://static.gamma.app/images/style-references-sm/paper_cutout--ref--3-76e7e387.jpg", "https://static.gamma.app/images/style-references-sm/paper_cutout--ref--4-6efe90ff.jpg"] }, felt_craft_illustration: { name: () => t.X._({ id: "44-Wg2" }), previewImages: ["https://static.gamma.app/images/style-references-sm/felt_craft_illustration--thumb--0-90fc7a6c.jpg", "https://static.gamma.app/images/style-references-sm/felt_craft_illustration--ref--0-268a0b4b.jpg", "https://static.gamma.app/images/style-references-sm/felt_craft_illustration--ref--1-752dde89.jpg", "https://static.gamma.app/images/style-references-sm/felt_craft_illustration--ref--2-be353419.jpg", "https://static.gamma.app/images/style-references-sm/felt_craft_illustration--ref--3-7a4b8479.jpg"] }, foam_board_models: { name: () => t.X._({ id: "y8aUFp" }), previewImages: ["https://static.gamma.app/images/style-references-sm/foam_board_models--thumb--0-d4c022b7.jpg", "https://static.gamma.app/images/style-references-sm/foam_board_models--ref--0-d11de1f7.jpg", "https://static.gamma.app/images/style-references-sm/foam_board_models--ref--1-8d3913c9.jpg", "https://static.gamma.app/images/style-references-sm/foam_board_models--ref--2-ab0c0b26.jpg", "https://static.gamma.app/images/style-references-sm/foam_board_models--ref--3-4199a42a.jpg", "https://static.gamma.app/images/style-references-sm/foam_board_models--ref--4-b625a329.jpg"] }, neon_glow: { name: () => t.X._({ id: "7mriHv" }), removeBackground: false, previewImages: ["https://static.gamma.app/images/style-references-sm/neon_glow--thumb--0-34a72b8d.jpg", "https://static.gamma.app/images/style-references-sm/neon_glow--ref--0-3e670f12.jpg", "https://static.gamma.app/images/style-references-sm/neon_glow--ref--1-40d6bd5e.jpg", "https://static.gamma.app/images/style-references-sm/neon_glow--ref--2-3079b686.jpg", "https://static.gamma.app/images/style-references-sm/neon_glow--ref--3-1a58e30a.jpg"] } }, i = { classic_illustration: { name: () => t.X._({ id: "dxV_hr" }), removeBackground: false, previewImages: ["https://static.gamma.app/images/style-references-sm/classic_illustration--light--0-b3bf73fb.png", "https://static.gamma.app/images/style-references-sm/classic_illustration--light--1-9458c09e.png", "https://static.gamma.app/images/style-references-sm/classic_illustration--light--2-e93c94a3.png", "https://static.gamma.app/images/style-references-sm/classic_illustration--light--3-b88c9b66.png", "https://static.gamma.app/images/style-references-sm/classic_illustration--light--4-90c3128d.png"] }, narrative_illustration: { name: () => t.X._({ id: "4DJew6" }), previewImages: ["https://static.gamma.app/images/style-references-sm/narrative_illustration--thumb--0-5d24f63a.jpg", "https://static.gamma.app/images/style-references-sm/narrative_illustration--ref--1-19233546.jpg", "https://static.gamma.app/images/style-references-sm/narrative_illustration--ref--2-d111b849.jpg", "https://static.gamma.app/images/style-references-sm/narrative_illustration--ref--3-fa78d8fd.jpg", "https://static.gamma.app/images/style-references-sm/narrative_illustration--ref--4-9543e5f2.jpg"], removeBackground: false }, modern_editorial: { name: () => t.X._({ id: "xdF2hj" }), previewImages: ["https://static.gamma.app/images/style-references-sm/modern_editorial--thumb--0-e7762e4f.jpg", "https://static.gamma.app/images/style-references-sm/modern_editorial--ref--1-c0ff0a9b.jpg", "https://static.gamma.app/images/style-references-sm/modern_editorial--ref--2-27ff3db9.jpg", "https://static.gamma.app/images/style-references-sm/modern_editorial--ref--3-3f4b1b97.jpg", "https://static.gamma.app/images/style-references-sm/modern_editorial--ref--4-2ffcebd8.jpg"], removeBackground: false } }, o = { narrative_illustration: i.narrative_illustration, classic_illustration: i.classic_illustration, "flat-corporate": a["flat-corporate"], technical_line: a.technical_line, modern_editorial: i.modern_editorial, magazine_editorial_cutout: s.magazine_editorial_cutout, digital_collage: s.digital_collage, isometric: a.isometric, gouache_paint: r.gouache_paint, spot_color_line_drawing: a.spot_color_line_drawing, doodle: a.doodle, ...a, ...r, ...s, ...n, ...i }, c = { Scenic: Object.keys(i), Vector: Object.keys(a), Brush: Object.keys(r), Collage: Object.keys(s), Realistic: Object.keys(n) };
  Object.keys(o)[0], e.s(["K", 0, r, "I", 0, s, "z", 0, c, "g", 0, o, "F", 0, n, "Y", 0, a, "r", 0, function(e2) {
    if (!o[e2]) return;
    let t2 = e2.replace(/[-_]/g, " ").replace(/\b\w/g, (e3) => e3.toUpperCase()), a2 = Object.entries(c).find(([, t3]) => t3.includes(e2))?.[0];
    return a2 ? `${t2} (${a2} illustration)` : t2;
  }]);
}, 466703, 402801, 89699, 907839, (e) => {
  "use strict";
  let t = (() => {
    try {
      let e2 = "__another_random_key_you_are_not_going_to_use__";
      return localStorage.setItem(e2, e2), localStorage.removeItem(e2), true;
    } catch (e2) {
      return false;
    }
  })();
  e.s(["f", 0, t], 402801);
  let a = (e2) => {
    let a2 = {}, r2 = () => t ? e2() ?? null : null;
    return { getItem: (e3) => {
      let t2 = r2();
      return t2 ? t2.getItem(e3) : Object.prototype.hasOwnProperty.call(a2, e3) ? a2[e3] : null;
    }, setItem: (e3, t2) => {
      let s2 = r2();
      s2 ? (s2.setItem(e3, t2), dispatchEvent(new StorageEvent("storage", { key: e3, newValue: t2 }))) : a2[e3] = String(t2);
    }, removeItem: (e3) => {
      let t2 = r2();
      t2 ? (t2.removeItem(e3), dispatchEvent(new StorageEvent("storage", { key: e3, newValue: null }))) : delete a2[e3];
    }, clear: () => {
      let e3 = r2();
      e3 ? e3.clear() : a2 = {};
    }, key: (e3) => {
      let t2 = r2();
      return t2 ? t2.key(e3) : Object.keys(a2)[e3] || null;
    }, get length() {
      let e3;
      return (e3 = r2()) ? e3.length : Object.keys(a2).length;
    } };
  }, r = a(() => localStorage), s = a(() => sessionStorage);
  e.s(["m", 0, r, "k", 0, s], 89699);
  let n = { backgroundedSince: "backgroundedSince", gammaDocPasswords: "gammaDocPasswords", hasClosedExamplesOnRecentTab: "hasClosedExamplesOnRecentTab", hasDismissedSearchTip: "hasDismissedSearchTip", sessionId: "gammaSessionId", lastDismissedPreferredBrowserMessage: "lastDismissedPreferredBrowserMessage", viewPreferences: "viewPreferences", lastHomeUrl: "lastHomeUrl", hasDismissedDocWorkspaceNotice: "hasDismissedDocWorkspaceNotice", welcomeDocId: "welcomeDocId", lastAdvancedModeInputs: "lastAdvancedModeInputs", generateLanguage: "generateLanguage", referredByUserId: "referredByUserId", gammaLocale: "gammaLocale", isPseudoLocaleActive: "isPseudoLocaleActive", abuseReports: "abuseReports", filmstripViewPreference: "filmstripViewPreference", recentlyUsedCardTemplateIds: "recentlyUsedCardTemplateIds", currentWorkspaceId: "currentWorkspaceId", recentWorkspaceIds: "recentWorkspaceIds", hasSeenPresentModeDblClickNotification: "hasSeenPresentModeDblClickNotification", onboardingChecklistSteps: "onboardingChecklistSteps", lastDismissedRebrandModal: "lastDismissedRebrandModal", showBreakpoint: "showBreakpoint", showDebugCardView: "showDebugCardView", showProsemirrorDevTools: "showProsemirrorDevTools", hasUnreadIntercom: "hasUnreadIntercom", aiImageRatings: "aiImageRatings", recentlySelectedThemes: "recentlySelectedThemes", recentlyUsedIllustrationStyles: "recentlyUsedIllustrationStyles", recentlyUsedInfographicLayouts: "recentlyUsedInfographicLayouts", lastDismissedSeptember2025Modal: "lastDismissedSeptember2025Modal", lastDismissedGammaAgentIntroModal: "lastDismissedGammaAgentIntroModal", lastDismissedSSODomainCaptureWarning: "lastDismissedSSODomainCaptureWarning", lastDismissedSSOWorkspaceCaptureWarning: "lastDismissedSSOWorkspaceCaptureWarning", purchaseIntent: "purchaseIntent", homeSidebarFoldersExpanded: "homeSidebarFoldersExpanded", foldersViewPreference: "foldersViewPreference", workspaceTemplatesSortBy: "workspaceTemplatesSortBy", workspaceTemplatesSortDirection: "workspaceTemplatesSortDirection", gammaTemplatesSortBy: "gammaTemplatesSortBy", filePagesMap: "filePagesMap", exportBadgeUpsellAttempts: "exportBadgeUpsellAttempts", muddyIntroNuxBannerDismissed: "muddyIntroNuxBannerDismissed", presentModeExitUpsellAttempts: "presentModeExitUpsellAttempts", filesFilterPreference: "filesFilterPreference", homeEntryRecentsTab: "homeEntryRecentsTab" };
  e.s(["f", 0, n], 907839);
  let i = () => {
    try {
      let e2 = JSON.parse(r.getItem(n.recentWorkspaceIds) ?? "[]");
      return Array.isArray(e2) ? e2.filter((e3) => "string" == typeof e3) : [];
    } catch {
      return [];
    }
  };
  e.s(["O", 0, i, "_", 0, (e2) => {
    let t2 = [e2, ...i().filter((t3) => t3 !== e2)].slice(0, 50);
    try {
      r.setItem(n.recentWorkspaceIds, JSON.stringify(t2));
    } catch {
    }
  }, "X", 0, (e2, t2, a2) => {
    let r2 = a2 ? [a2, ...t2] : t2, s2 = /* @__PURE__ */ new Map();
    r2.forEach((e3, t3) => {
      s2.has(e3) || s2.set(e3, t3);
    });
    let n2 = (e3) => s2.get(e3.workspace?.id ?? "") ?? 1 / 0;
    return [...e2].sort((e3, t3) => {
      let a3 = n2(e3) - n2(t3);
      return Number.isNaN(a3) ? 0 : a3;
    });
  }], 466703);
}, 688798, (e, t, a) => {
  "use strict";
  function r(e2) {
    for (let t2 of e2.searchParams.keys()) if ("x-amz-signature" === t2.toLowerCase()) return true;
    return false;
  }
  function s(e2) {
    let t2 = Error(i(e2 instanceof Error ? e2.message : String(e2)));
    return e2 instanceof Error && (t2.name = e2.name, t2.stack = e2.stack && i(e2.stack)), t2;
  }
  function n(e2) {
    try {
      let t2 = new URL(e2);
      if (!r(t2)) return l(e2);
      return `${t2.origin}${t2.pathname}`;
    } catch (t2) {
      return i(e2);
    }
  }
  function i(e2) {
    return "string" != typeof e2 ? e2 : l(e2.replace(/\?[^\s"'\\?]*X-Amz-Signature=[^\s"'\\]*/gi, "?[redacted]"));
  }
  Object.defineProperty(a, "__esModule", { value: true }), a.hasSignatureParam = r, a.redactSignedError = s, a.redactSignedUrls = function(e2) {
    return (function e3(t2, a2) {
      if ("string" == typeof t2) return i(t2);
      if (!t2 || "object" != typeof t2) return t2;
      if (t2 instanceof URL) return new URL(n(t2.href));
      if (t2 instanceof Error) return s(t2);
      if (a2.has(t2)) return a2.get(t2);
      if (Array.isArray(t2)) {
        let r3 = [];
        for (let s2 of (a2.set(t2, r3), t2)) r3.push(e3(s2, a2));
        return r3;
      }
      if (Object.getPrototypeOf(t2) !== Object.prototype && null !== Object.getPrototypeOf(t2)) return t2;
      let r2 = /* @__PURE__ */ Object.create(null);
      for (let [s2, n2] of (a2.set(t2, r2), Object.entries(t2))) r2[i(s2)] = e3(n2, a2);
      return r2;
    })(e2, /* @__PURE__ */ new WeakMap());
  }, a.redactSignedUrl = n, a.redactSignedUrlsInText = i;
  let o = String.raw`(?:[?&]|%(?:25)?(?:3F|26))`, c = String.raw`(?:=|%(?:25)?3D)`, p = String.raw`(?:\.|%(?:25)?2E)`, m = RegExp(String.raw`(${o}(?:token|SHARE_TOKEN)${c})[\w-]+${p}[\w-]+${p}[\w-]+`, "gi");
  function l(e2) {
    return e2.replace(m, "$1[redacted]");
  }
}]);
