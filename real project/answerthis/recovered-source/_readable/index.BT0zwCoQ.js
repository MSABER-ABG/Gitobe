function N(t2) {
  return t2 != null && typeof t2 == "object" && t2["@@functional/placeholder"] === true;
}
function J(t2) {
  return function e(n) {
    return arguments.length === 0 || N(n) ? e : t2.apply(this, arguments);
  };
}
function ne(t2) {
  return function e(n, s) {
    switch (arguments.length) {
      case 0:
        return e;
      case 1:
        return N(n) ? e : J(function(i) {
          return t2(n, i);
        });
      default:
        return N(n) && N(s) ? e : N(n) ? J(function(i) {
          return t2(i, s);
        }) : N(s) ? J(function(i) {
          return t2(n, i);
        }) : t2(n, s);
    }
  };
}
function Tt(t2) {
  return function e(n, s, i) {
    switch (arguments.length) {
      case 0:
        return e;
      case 1:
        return N(n) ? e : ne(function(r, a) {
          return t2(n, r, a);
        });
      case 2:
        return N(n) && N(s) ? e : N(n) ? ne(function(r, a) {
          return t2(r, s, a);
        }) : N(s) ? ne(function(r, a) {
          return t2(n, r, a);
        }) : J(function(r) {
          return t2(n, s, r);
        });
      default:
        return N(n) && N(s) && N(i) ? e : N(n) && N(s) ? ne(function(r, a) {
          return t2(r, a, i);
        }) : N(n) && N(i) ? ne(function(r, a) {
          return t2(r, s, a);
        }) : N(s) && N(i) ? ne(function(r, a) {
          return t2(n, r, a);
        }) : N(n) ? J(function(r) {
          return t2(r, s, i);
        }) : N(s) ? J(function(r) {
          return t2(n, r, i);
        }) : N(i) ? J(function(r) {
          return t2(n, s, r);
        }) : t2(n, s, i);
    }
  };
}
function ke(t2, e) {
  return Object.prototype.hasOwnProperty.call(e, t2);
}
var Ss = J(function(e) {
  return e === null ? "Null" : e === void 0 ? "Undefined" : Object.prototype.toString.call(e).slice(8, -1);
});
function Ut(t2) {
  return Object.prototype.toString.call(t2) === "[object Object]";
}
const Is = Number.isInteger || function(e) {
  return e << 0 === e;
};
function bs(t2, e) {
  var n = t2 < 0 ? e.length + t2 : t2;
  return e[n];
}
function Ts(t2) {
  return new RegExp(t2.source, t2.flags ? t2.flags : (t2.global ? "g" : "") + (t2.ignoreCase ? "i" : "") + (t2.multiline ? "m" : "") + (t2.sticky ? "y" : "") + (t2.unicode ? "u" : "") + (t2.dotAll ? "s" : ""));
}
function yn(t2, e, n) {
  if (n || (n = new Rs()), As(t2)) return t2;
  var s = function(r) {
    var a = n.get(t2);
    if (a) return a;
    n.set(t2, r);
    for (var l in t2) Object.prototype.hasOwnProperty.call(t2, l) && (r[l] = yn(t2[l], true, n));
    return r;
  };
  switch (Ss(t2)) {
    case "Object":
      return s(Object.create(Object.getPrototypeOf(t2)));
    case "Array":
      return s(Array(t2.length));
    case "Date":
      return new Date(t2.valueOf());
    case "RegExp":
      return Ts(t2);
    case "Int8Array":
    case "Uint8Array":
    case "Uint8ClampedArray":
    case "Int16Array":
    case "Uint16Array":
    case "Int32Array":
    case "Uint32Array":
    case "Float32Array":
    case "Float64Array":
    case "BigInt64Array":
    case "BigUint64Array":
      return t2.slice();
    default:
      return t2;
  }
}
function As(t2) {
  var e = typeof t2;
  return t2 == null || e != "object" && e != "function";
}
var Rs = (function() {
  function t2() {
    this.map = {}, this.length = 0;
  }
  return t2.prototype.set = function(e, n) {
    var s = this.hash(e), i = this.map[s];
    i || (this.map[s] = i = []), i.push([e, n]), this.length += 1;
  }, t2.prototype.hash = function(e) {
    var n = [];
    for (var s in e) n.push(Object.prototype.toString.call(e[s]));
    return n.join();
  }, t2.prototype.get = function(e) {
    if (this.length <= 180) {
      for (var n in this.map) for (var a = this.map[n], s = 0; s < a.length; s += 1) {
        var i = a[s];
        if (i[0] === e) return i[1];
      }
      return;
    }
    var r = this.hash(e), a = this.map[r];
    if (a) for (var s = 0; s < a.length; s += 1) {
      var i = a[s];
      if (i[0] === e) return i[1];
    }
  }, t2;
})(), m = J(function(e) {
  return e != null && typeof e.clone == "function" ? e.clone() : yn(e);
});
function _s(t2, e) {
  for (var n = e, s = 0; s < t2.length; s += 1) {
    if (n == null) return;
    var i = t2[s];
    Is(i) ? n = bs(i, n) : n = n[i];
  }
  return n;
}
var Os = Tt(function(e, n, s) {
  var i = {}, r;
  n = n || {}, s = s || {};
  for (r in n) ke(r, n) && (i[r] = ke(r, s) ? e(r, n[r], s[r]) : n[r]);
  for (r in s) ke(r, s) && !ke(r, i) && (i[r] = s[r]);
  return i;
}), Cs = Tt(function t(e, n, s) {
  return Os(function(i, r, a) {
    return Ut(r) && Ut(a) ? t(e, r, a) : e(i, r, a);
  }, n, s);
}), Ns = Tt(function(e, n, s) {
  return Cs(function(i, r, a) {
    return e(r, a);
  }, n, s);
}), Ps = ne(_s), En = ne(function(e, n) {
  var s = {};
  for (var i in n) e(n[i], i, n) && (s[i] = n[i]);
  return s;
});
const f = (t2) => typeof t2 == "function" && !!(t2.constructor && t2.call && t2.apply), O = (t2) => typeof t2 == "string", x = (t2) => t2 === null, w = (t2) => typeof t2 > "u", K = (t2) => x(t2) || w(t2), Ds = (t2) => typeof t2 == "bigint", A = (t2) => !w(t2), fe = (t2) => !K(t2), ks = (t2) => fe(t2) && t2 !== "", At = (t2) => {
  switch (Object.prototype.toString.call(t2)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
      return true;
    default:
      return t2 instanceof Error;
  }
}, Ls = (t2) => typeof t2 == "boolean", gt = (t2, e) => {
  const n = e.split(".");
  return Ps(n, t2);
}, ws = (t2, e) => !!gt(t2, e), Us = (t2) => typeof t2 == "object", Ms = (t2) => !x(t2) && Us(t2) && !Array.isArray(t2), R = (t2) => !x(t2) && Object.prototype.toString.call(t2) === "[object Object]", $s = (t2, e) => {
  if (!Array.isArray(t2) || !Array.isArray(e)) return m(e);
  const n = m(t2);
  return e.forEach((s, i) => {
    n[i] = Array.isArray(s) || Ms(s) ? D(n[i], s) : s;
  }), n;
}, D = (t2, e) => Ns($s, t2, e), ee = (t2) => R(t2) && Object.keys(t2).length > 0, Ie = (t2) => {
  const e = En(A, t2);
  return Object.keys(e).forEach((n) => {
    const s = e[n];
    R(s) && (e[n] = Ie(s));
  }), e;
}, Ce = (t2) => {
  const e = En(fe, t2);
  return Object.keys(e).forEach((n) => {
    const s = e[n];
    R(s) && (e[n] = Ce(s));
  }), e;
}, X = (t2) => {
  if (ee(t2)) return Ce(t2);
}, W = (t2, e) => typeof t2 == "boolean" ? t2 : e, Rt = (t2) => (Object.getOwnPropertyNames(t2).forEach(function(e) {
  t2[e] && typeof t2[e] == "object" && Rt(t2[e]);
}), Object.freeze(t2)), Bs = (t2) => t2.replace(/^\s+|\s+$/gm, ""), Mt = (t2) => t2.replace(/^\.+/, ""), He = (t2) => {
  let e = t2;
  if (!O(t2) && !K(t2)) try {
    e = JSON.stringify(t2);
  } catch {
    e = null;
  }
  return e;
}, xs = (t2) => {
  const e = Array.from(t2, (n) => String.fromCodePoint(n)).join("");
  return globalThis.btoa(e);
}, Gs = (t2) => xs(new TextEncoder().encode(t2)), Ke = (t2, e, n, s, i) => {
  const r = { category: t2, name: e, properties: n, options: s, callback: void 0 };
  f(i) && (r.callback = i), f(s) && (r.category = t2, r.name = e, r.properties = n, r.options = void 0, r.callback = s), f(n) && (r.category = t2, r.name = e, r.properties = void 0, r.options = void 0, r.callback = n), f(e) && (r.category = t2, r.name = void 0, r.properties = void 0, r.options = void 0, r.callback = e), f(t2) && (r.category = void 0, r.name = void 0, r.properties = void 0, r.options = void 0, r.callback = t2), R(t2) ? (r.name = void 0, r.category = void 0, r.properties = t2, f(e) ? r.options = void 0 : r.options = e) : R(e) && (r.name = void 0, r.properties = e, f(n) ? r.options = void 0 : r.options = n), O(t2) && !O(e) && (r.category = void 0, r.name = t2), A(r.category) || (r.category = void 0), A(r.name) || (r.name = void 0), r.properties = r.properties ? m(r.properties) : {}, A(r.options) ? r.options = m(r.options) : r.options = void 0;
  const a = O(r.name) ? r.name : r.properties.name, l = O(r.category) ? r.category : r.properties.category;
  return r.properties = D(R(r.properties) ? r.properties : {}, { ...a && { name: a }, ...l && { category: l } }), r;
}, _t = (t2, e, n, s) => {
  const i = { name: t2, properties: e, options: n, callback: void 0 };
  return f(s) && (i.callback = s), f(n) && (i.properties = e, i.options = void 0, i.callback = n), f(e) && (i.properties = void 0, i.options = void 0, i.callback = e), i.properties = fe(i.properties) ? m(i.properties) : {}, A(i.options) ? i.options = m(i.options) : i.options = void 0, i;
}, Sn = (t2, e, n, s) => {
  const i = { userId: t2, traits: e, options: n, callback: void 0 };
  return f(s) && (i.callback = s), f(n) && (i.userId = t2, i.traits = e, i.options = void 0, i.callback = n), f(e) && (i.userId = t2, i.traits = void 0, i.options = void 0, i.callback = e), (R(t2) || x(t2)) && (i.userId = null, i.traits = t2, f(e) ? i.options = void 0 : i.options = e), i.userId = He(i.userId), R(i.traits) ? i.traits = m(i.traits) : i.traits = void 0, A(i.options) ? i.options = m(i.options) : i.options = void 0, i;
}, In = (t2, e, n, s) => {
  const i = { to: t2, from: e, options: n, callback: void 0 };
  return f(s) && (i.callback = s), f(n) && (i.to = t2, i.from = e, i.options = void 0, i.callback = n), f(e) ? (i.to = t2, i.from = void 0, i.options = void 0, i.callback = e) : (R(e) || x(e)) && (i.to = t2, i.from = void 0, i.options = e), A(i.to) && (i.to = He(i.to)), A(i.from) ? i.from = He(i.from) : i.from = void 0, A(i.options) ? i.options = m(i.options) : i.options = void 0, i;
}, bn = (t2, e, n, s) => {
  const i = { groupId: t2, traits: e, options: n, callback: void 0 };
  return f(s) && (i.callback = s), f(n) && (i.groupId = t2, i.traits = e, i.options = void 0, i.callback = n), f(e) && (i.groupId = t2, i.traits = void 0, i.options = void 0, i.callback = e), (R(t2) || x(t2)) && (i.groupId = null, i.traits = t2, f(e) ? i.options = void 0 : i.options = e), i.groupId = He(i.groupId), R(i.traits) ? i.traits = m(i.traits) : i.traits = void 0, A(i.options) ? i.options = m(i.options) : i.options = void 0, i;
};
let st = (function(t2) {
  return t2.UNLOADED = "Page Unloaded", t2;
})({});
const Ot = "API", ft = "CapabilitiesManager", V = "ConfigManager", ht = "EventManager", Ee = "PluginsManager", re = "UserSessionManager", be = "ErrorHandler", ce = "PluginEngine", Fs = "StoreManager", it = `Ready${Ot}`, Vs = `Load${Ot}`, js = "HttpClient", Hs = "RudderStackAnalytics", Le = "AnalyticsCore";
function Ks(t2) {
  return crypto.getRandomValues(new Uint8Array(t2));
}
var $t = 4096, Me = [], se = 0, rt;
for (; se < 256; se++) Me[se] = (se + 256).toString(16).substring(1);
function Ws() {
  (!rt || se + 16 > $t) && (rt = Ks($t), se = 0);
  for (var t2 = 0, e, n = ""; t2 < 16; t2++) e = rt[se + t2], t2 == 6 ? n += Me[e & 15 | 64] : t2 == 8 ? n += Me[e & 63 | 128] : n += Me[e], t2 & 1 && t2 > 1 && t2 < 11 && (n += "-");
  return se += 16, n;
}
var ae = 256, $e = [], we;
for (; ae--; ) $e[ae] = (ae + 256).toString(16).substring(1);
function Qs() {
  var t2 = 0, e, n = "";
  if (!we || ae + 16 > 256) {
    for (we = Array(t2 = 256); t2--; ) we[t2] = 256 * Math.random() | 0;
    t2 = ae = 0;
  }
  for (; t2 < 16; t2++) e = we[ae + t2], t2 == 6 ? n += $e[e & 15 | 64] : t2 == 8 ? n += $e[e & 63 | 128] : n += $e[e], t2 & 1 && t2 > 1 && t2 < 11 && (n += "-");
  return ae++, n;
}
const zs = () => !K(globalThis.crypto) && f(globalThis.crypto.getRandomValues), qe = () => zs() ? Ws() : Qs(), Xs = () => !!window.chrome?.runtime?.id, Ys = () => O(globalThis.navigator.userAgent) && /Trident.*rv:11\./.test(globalThis.navigator.userAgent), qs = (t2, e = false) => {
  let n = false, s = false;
  function i() {
    n || (n = true, t2(s), setTimeout(() => {
      n = false;
    }, 0));
  }
  (e || Ys()) && globalThis.addEventListener("beforeunload", () => {
    s = false, i();
  }), globalThis.addEventListener("blur", () => {
    s = true, i();
  }), globalThis.addEventListener("focus", () => {
    n = false;
  }), document.addEventListener("pagehide", () => {
    s = document.visibilityState === "hidden", i();
  }), document.addEventListener("visibilitychange", () => {
    s = true, document.visibilityState === "hidden" ? i() : n = false;
  });
}, Tn = (t2) => t2.toISOString(), Js = () => Tn(/* @__PURE__ */ new Date()), v = ":: ", Zs = (t2) => `A script with the id "${t2}" is already loaded. Skipping the loading of this script to prevent conflicts`, Bt = (t2, e, n) => `Unable to load (${O(n) ? n : n.type}) the script with the id "${t2}" from URL "${e}"`, ei = (t2, e, n) => `A timeout of ${n} ms occurred while trying to load the script with id "${t2}" from URL "${e}"`, ti = (t2, e) => `${t2}${v}A circular reference has been detected in the object and the property "${e}" has been dropped from the output.`, ni = "Failed to convert the value to a JSON string.", xt = (t2, e) => `${t2}${v}A bad data (like circular reference, BigInt) has been detected in the object and the property "${e}" has been dropped from the output.`, si = "Failed to encode the cookie data.", ii = (t2, e) => `${t2}${v}The "${e}" storage type is `, ri = "JSONStringify", Gt = "JSON", oi = "[BigInt]", An = "[Circular Reference]", ai = (t2, e, n) => {
  const s = [];
  return function(i, r) {
    if (!e?.includes(i) && !(t2 && K(r))) {
      if (typeof r != "object" || x(r)) return r;
      for (; s.length > 0 && s[s.length - 1] !== this; ) s.pop();
      return s.includes(r) ? (n?.warn(ti(ri, i)), An) : (s.push(r), r);
    }
  };
}, H = (t2, e, n, s) => {
  try {
    return JSON.stringify(t2, ai(e, n, s));
  } catch (i) {
    return s?.warn(ni, i), null;
  }
}, li = (t2) => {
  const e = [];
  return function(s, i) {
    if (Ds(i)) return t2?.warn(xt(Gt, s)), oi;
    for (; e.length > 0 && e[e.length - 1] !== this; ) e.pop();
    return e.includes(i) ? (t2?.warn(xt(Gt, s)), An) : (e.push(i), i);
  };
}, Rn = (t2, e) => {
  const n = Array.isArray(t2) ? [] : {};
  for (const s in t2) if (Object.hasOwnProperty.call(t2, s)) {
    const i = t2[s], r = e.call(t2, s, i);
    R(r) || Array.isArray(r) ? n[s] = Rn(r, e) : n[s] = r;
  }
  return n;
}, S = (t2, e) => {
  const n = li(e), s = n.call(t2, "", t2);
  return R(t2) || Array.isArray(t2) ? Rn(t2, n) : s;
}, _n = "[SDK DISPATCHED ERROR]", Je = (t2) => {
  const { stack: e } = t2;
  if (typeof e == "string" && e) return e;
}, Ct = (t2, e) => {
  if (!At(t2)) return new Error(`${e}: ${H(t2)}`);
  try {
    const n = t2.constructor, s = new n(`${e}: ${t2.message}`), i = Je(t2);
    return i && (s.stack = i), Object.getOwnPropertyNames(t2).forEach((r) => {
      if (r !== "message" && r !== "stack" && r !== "name") try {
        s[r] = t2[r];
      } catch {
      }
    }), s;
  } catch {
    return new Error(`${e}: ${H(t2)}`);
  }
}, _ = (t2) => {
  if (At(t2)) {
    const e = Je(t2);
    e && (t2.stack = `${e}
${_n}`);
  }
  globalThis.dispatchEvent(new ErrorEvent("error", { error: t2, bubbles: true, cancelable: true, composed: true }));
}, Ft = "RudderLabs JavaScript SDK", Ne = "3.32.0", ci = "com.rudderlabs.javascript", On = "npm", ui = "modern", Vt = "RudderJS-Initiated", di = "ad-block page request", gi = "/ad-blocked", Re = "preloadedEventsBuffer", fi = "Consent Management Interaction", hi = "ajs_trait_", pi = "ajs_prop_", jt = "ajs_aid", vi = "ajs_uid", Ht = "ajs_event", mi = 10 * 1e3, yi = 31536e3 * 1e3, Kt = 12 * 60 * 60 * 1e3, pt = 30 * 60 * 1e3, Wt = 10 * 1e3, Ei = 10 * 1e3, Si = 250, Cn = (t2 = "app") => {
  globalThis.RudderStackGlobals || (globalThis.RudderStackGlobals = {}), globalThis.RudderStackGlobals[t2] || (globalThis.RudderStackGlobals[t2] = {});
}, Pe = (t2, e, n = "app") => {
  Cn(n), globalThis.RudderStackGlobals[n][t2] = e;
}, Nn = (t2, e = "app") => (Cn(e), globalThis.RudderStackGlobals[e][t2]);
function Ii(t2, e, n = Si) {
  let s;
  return (...i) => {
    globalThis.clearTimeout(s), s = globalThis.setTimeout(() => {
      t2.apply(e, i);
    }, n);
  };
}
const Qt = (t2, e) => {
  const n = {};
  return t2.forEach((s, i) => {
    if (i.startsWith(e)) {
      const r = i.substring(e.length);
      n[r] = t2.get(i);
    }
  }), n;
}, bi = (t2 = []) => {
  const e = { trait: hi, properties: pi }, n = new URLSearchParams(globalThis.location.search);
  n.get(Ht) && t2.unshift(["track", n.get(Ht), Qt(n, e.properties)]);
  const s = n.get(vi), i = Qt(n, e.trait);
  if (s || ee(i)) {
    const r = [...s ? [s] : [], i];
    t2.unshift(["identify", ...r]);
  }
  n.get(jt) && t2.unshift(["setAnonymousId", n.get(jt)]);
}, Ti = (t2) => {
  const e = "load";
  let n = [], s = 0;
  for (; s < t2.length; ) {
    if (t2[s] && t2[s][0] === e) {
      n = m(t2[s]), t2.splice(s, 1);
      break;
    }
    s += 1;
  }
  return n;
}, Ai = (t2) => {
  const e = "consent", n = t2.filter((i) => i[0] === e), s = t2.filter((i) => i[0] !== e);
  t2.splice(0, t2.length, ...n, ...s);
}, Ri = (t2) => {
  const e = Nn(Re) || [];
  bi(e), e.length > 0 && (t2.enqueuePreloadBufferEvents(e), Pe(Re, []));
}, _i = (t2, e) => {
  const n = t2.shift();
  let s;
  if (f(e[n])) {
    switch (n) {
      case "page":
        s = Ke(...t2);
        break;
      case "track":
        s = _t(...t2);
        break;
      case "identify":
        s = Sn(...t2);
        break;
      case "alias":
        s = In(...t2);
        break;
      case "group":
        s = bn(...t2);
        break;
      default:
        e[n](...t2);
        break;
    }
    s && e[n](s);
  }
}, Oi = 10 * 1e3, Ci = "RS_JS_SDK", Ni = (t2, e, n = true, s = null, i = null, r = {}) => {
  const a = document.createElement("script");
  return a.type = "text/javascript", a.onload = s, a.onerror = i, a.src = t2, a.id = e, a.async = n, Object.keys(r).forEach((l) => {
    a.setAttribute(l, r[l]);
  }), a.setAttribute("data-loader", Ci), a;
}, Pi = (t2) => {
  const e = document.getElementsByTagName("head");
  if (e.length > 0) {
    e[0]?.insertBefore(t2, e[0]?.firstChild);
    return;
  }
  const n = document.getElementsByTagName("script");
  if (n.length > 0 && n[0]?.parentNode) {
    n[0]?.parentNode.insertBefore(t2, n[0]);
    return;
  }
  const s = document.createElement("head");
  s.appendChild(t2);
  const i = document.getElementsByTagName("html")[0];
  i?.insertBefore(s, i.firstChild);
}, Di = (t2, e, n, s = true, i) => new Promise((r, a) => {
  document.getElementById(e) && a(new Error(Zs(e)));
  try {
    let u;
    Pi(Ni(t2, e, s, () => {
      globalThis.clearTimeout(u), r(e);
    }, (y) => {
      globalThis.clearTimeout(u), a(new Error(Bt(e, t2, y)));
    }, i)), u = globalThis.setTimeout(() => {
      a(new Error(ei(e, t2, n)));
    }, n);
  } catch (u) {
    a(Ct(u, Bt(e, t2, "unknown")));
  }
});
class Pn {
  constructor(e, n = Oi) {
    this.logger = e, this.timeout = n;
  }
  loadJSFile(e) {
    const { url: n, id: s, timeout: i, async: r, callback: a, extraAttributes: l } = e, u = !f(a);
    Di(n, s, i || this.timeout, r, l).then((d) => {
      u || a(d);
    }).catch((d) => {
      u || a(s, d);
    });
  }
}
var ki = /* @__PURE__ */ Symbol.for("preact-signals");
function Ze() {
  if (Z > 1) Z--;
  else {
    var t2, e = false;
    for ((function() {
      var i = Qe;
      for (Qe = void 0; i !== void 0; ) {
        var r = i.S;
        if (r.v === i.v) for (var a = r.t; a !== void 0; a = a.x) a.i === i.i && (a.i = r.i);
        i = i.o;
      }
    })(); Oe !== void 0; ) {
      var n = Oe;
      for (Oe = void 0, We++; n !== void 0; ) {
        var s = n.u;
        if (n.u = void 0, n.f &= -3, !(8 & n.f) && kn(n)) try {
          n.c();
        } catch (i) {
          e || (t2 = i, e = true);
        }
        n = s;
      }
    }
    if (We = 0, Z--, e) throw t2;
  }
}
function L(t2) {
  if (Z > 0) return t2();
  vt = ++Li, Z++;
  try {
    return t2();
  } finally {
    Ze();
  }
}
var _e, C = void 0;
function et(t2) {
  var e = C, n = _e;
  C = void 0, _e = void 0;
  try {
    return t2();
  } finally {
    C = e, _e = n;
  }
}
var Oe = void 0, Z = 0, We = 0, Li = 0, vt = 0, Qe = void 0, ze = 0;
function Dn(t2) {
  if (C !== void 0) {
    var e = t2.n;
    if (e === void 0 || e.t !== C) return e = { i: 0, S: t2, p: C.s, n: void 0, t: C, e: void 0, x: void 0, r: e }, C.s !== void 0 && (C.s.n = e), C.s = e, t2.n = e, 32 & C.f && t2.S(e), e;
    if (e.i === -1) return e.i = 0, e.n !== void 0 && (e.n.p = e.p, e.p !== void 0 && (e.p.n = e.n), e.p = C.s, e.n = void 0, C.s.n = e, C.s = e), e;
  }
}
function U(t2, e) {
  this.v = t2, this.i = 0, this.n = void 0, this.t = void 0, this.l = 0, this.W = e?.watched, this.Z = e?.unwatched, this.name = e?.name;
}
U.prototype.brand = ki;
U.prototype.h = function() {
  return true;
};
U.prototype.S = function(t2) {
  var e = this, n = this.t;
  n !== t2 && t2.e === void 0 && (t2.x = n, this.t = t2, n !== void 0 ? n.e = t2 : et(function() {
    var s;
    (s = e.W) == null || s.call(e);
  }));
};
U.prototype.U = function(t2) {
  var e = this;
  if (this.t !== void 0) {
    var n = t2.e, s = t2.x;
    n !== void 0 && (n.x = s, t2.e = void 0), s !== void 0 && (s.e = n, t2.x = void 0), t2 === this.t && (this.t = s, s === void 0 && et(function() {
      var i;
      (i = e.Z) == null || i.call(e);
    }));
  }
};
U.prototype.subscribe = function(t2) {
  var e = this;
  return z(function() {
    var n = e.value;
    et(function() {
      return t2(n);
    });
  }, { name: "sub" });
};
U.prototype.valueOf = function() {
  return this.value;
};
U.prototype.toString = function() {
  return this.value + "";
};
U.prototype.toJSON = function() {
  return this.value;
};
U.prototype.peek = function() {
  var t2 = this;
  return et(function() {
    return t2.value;
  });
};
Object.defineProperty(U.prototype, "value", { get: function() {
  var t2 = Dn(this);
  return t2 !== void 0 && (t2.i = this.i), this.v;
}, set: function(t2) {
  if (t2 !== this.v) {
    if (We > 100) throw new Error("Cycle detected");
    (function(n) {
      Z !== 0 && We === 0 && n.l !== vt && (n.l = vt, Qe = { S: n, v: n.v, i: n.i, o: Qe });
    })(this), this.v = t2, this.i++, ze++, Z++;
    try {
      for (var e = this.t; e !== void 0; e = e.x) e.t.N();
    } finally {
      Ze();
    }
  }
} });
function c(t2, e) {
  return new U(t2, e);
}
function kn(t2) {
  for (var e = t2.s; e !== void 0; e = e.n) if (e.S.i !== e.i || !e.S.h() || e.S.i !== e.i) return true;
  return false;
}
function Ln(t2) {
  for (var e = t2.s; e !== void 0; e = e.n) {
    var n = e.S.n;
    if (n !== void 0 && (e.r = n), e.S.n = e, e.i = -1, e.n === void 0) {
      t2.s = e;
      break;
    }
  }
}
function wn(t2) {
  for (var e = t2.s, n = void 0; e !== void 0; ) {
    var s = e.p;
    e.i === -1 ? (e.S.U(e), s !== void 0 && (s.n = e.n), e.n !== void 0 && (e.n.p = s)) : n = e, e.S.n = e.r, e.r !== void 0 && (e.r = void 0), e = s;
  }
  t2.s = n;
}
function ve(t2, e) {
  U.call(this, void 0, e), this.x = t2, this.s = void 0, this.g = ze - 1, this.f = 4;
}
ve.prototype = new U();
ve.prototype.h = function() {
  if (this.f &= -3, 1 & this.f) return false;
  if ((36 & this.f) == 32 || (this.f &= -5, this.g === ze)) return true;
  if (this.g = ze, this.f |= 1, this.i > 0 && !kn(this)) return this.f &= -2, true;
  var t2 = C;
  try {
    Ln(this), C = this;
    var e = this.x();
    (16 & this.f || this.v !== e || this.i === 0) && (this.v = e, this.f &= -17, this.i++);
  } catch (n) {
    this.v = n, this.f |= 16, this.i++;
  }
  return C = t2, wn(this), this.f &= -2, true;
};
ve.prototype.S = function(t2) {
  if (this.t === void 0) {
    this.f |= 36;
    for (var e = this.s; e !== void 0; e = e.n) e.S.S(e);
  }
  U.prototype.S.call(this, t2);
};
ve.prototype.U = function(t2) {
  if (this.t !== void 0 && (U.prototype.U.call(this, t2), this.t === void 0)) {
    this.f &= -33;
    for (var e = this.s; e !== void 0; e = e.n) e.S.U(e);
  }
};
ve.prototype.N = function() {
  if (!(2 & this.f)) {
    this.f |= 6;
    for (var t2 = this.t; t2 !== void 0; t2 = t2.x) t2.t.N();
  }
};
Object.defineProperty(ve.prototype, "value", { get: function() {
  if (1 & this.f) throw new Error("Cycle detected");
  var t2 = Dn(this);
  if (this.h(), t2 !== void 0 && (t2.i = this.i), 16 & this.f) throw this.v;
  return this.v;
} });
function Un(t2) {
  var e = t2.m;
  if (t2.m = void 0, typeof e == "function") {
    Z++;
    var n = C;
    C = void 0;
    try {
      e();
    } catch (s) {
      throw t2.f &= -2, t2.f |= 8, Nt(t2), s;
    } finally {
      C = n, Ze();
    }
  }
}
function Nt(t2) {
  for (var e = t2.s; e !== void 0; e = e.n) e.S.U(e);
  t2.x = void 0, t2.s = void 0, Un(t2);
}
function wi(t2) {
  if (C !== this) throw new Error("Out-of-order effect");
  wn(this), C = t2, this.f &= -2, 8 & this.f && Nt(this), Ze();
}
function me(t2, e) {
  this.x = t2, this.m = void 0, this.s = void 0, this.u = void 0, this.f = 32, this.name = e?.name, _e && _e.push(this);
}
me.prototype.c = function() {
  var t2 = this.S();
  try {
    if (8 & this.f || this.x === void 0) return;
    var e = this.x();
    typeof e == "function" && (this.m = e);
  } finally {
    t2();
  }
};
me.prototype.S = function() {
  if (1 & this.f) throw new Error("Cycle detected");
  this.f |= 1, this.f &= -9, Un(this), Ln(this), Z++;
  var t2 = C;
  return C = this, wi.bind(this, t2);
};
me.prototype.N = function() {
  2 & this.f || (this.f |= 2, this.u = Oe, Oe = this);
};
me.prototype.d = function() {
  this.f |= 8, 1 & this.f || Nt(this);
};
me.prototype.dispose = function() {
  this.d();
};
function z(t2, e) {
  var n = new me(t2, e);
  try {
    n.c();
  } catch (i) {
    throw n.d(), i;
  }
  var s = n.d.bind(n);
  return s[Symbol.dispose] = s, s;
}
class Ui {
  constructor() {
    this.items = [];
  }
  enqueue(e) {
    this.items.push(e);
  }
  dequeue() {
    return this.items.length === 0 ? null : this.items.shift();
  }
  isEmpty() {
    return this.items.length === 0;
  }
  size() {
    return this.items.length;
  }
  clear() {
    this.items = [];
  }
}
const Ue = { LOG: 0, INFO: 1, DEBUG: 2, WARN: 3, ERROR: 4, NONE: 5 }, zt = "LOG", Mn = "ERROR", Mi = "RS SDK", $i = "font-weight: bold; background: black; color: white;", Bi = "font-weight: normal;";
class xi {
  constructor(e = zt, n = "", s = console) {
    this.minLogLevel = Ue[e], this.scope = n, this.logProvider = s;
  }
  log(...e) {
    this.outputLog("LOG", e);
  }
  info(...e) {
    this.outputLog("INFO", e);
  }
  debug(...e) {
    this.outputLog("DEBUG", e);
  }
  warn(...e) {
    this.outputLog("WARN", e);
  }
  error(...e) {
    this.outputLog("ERROR", e);
  }
  outputLog(e, n) {
    this.minLogLevel <= Ue[e] && this.logProvider[e.toLowerCase()]?.(...this.formatLogData(n));
  }
  setScope(e) {
    this.scope = e || this.scope;
  }
  setMinLogLevel(e) {
    this.minLogLevel = Ue[e], w(this.minLogLevel) && (this.minLogLevel = Ue[zt]);
  }
  formatLogData(e) {
    if (Array.isArray(e) && e.length > 0) {
      let n = `%c ${Mi}`;
      this.scope && (n = `${n} - ${this.scope}`);
      const s = O(e[0]) ? e[0].trim() : "";
      n = `${n} %c ${s}`;
      const i = [n, $i, Bi];
      return O(e[0]) || i.push(e[0]), i.push(...e.slice(1)), i;
    }
    return e;
  }
}
const te = new xi();
let Y = (function(t2) {
  return t2.HANDLEDEXCEPTION = "handledException", t2.UNHANDLEDEXCEPTION = "unhandledException", t2.UNHANDLEDREJECTION = "unhandledPromiseRejection", t2;
})({});
const $n = ["localStorage", "memoryStorage", "cookieStorage", "sessionStorage", "none"], mt = "cookieStorage", Xt = "Unable to process/parse source configuration response", Gi = "The source is disabled. Please enable the source in the dashboard to send events.", Fi = "Failed to prepare data for the request.", Vi = "Failed to invoke plugin because the extension point name is missing.", ji = "Failed to invoke plugin because the extension point name is invalid.", Hi = (t2) => `${t2}${v}The "getSourceConfig" load API option must be a function that returns valid source configuration data.`, Ki = (t2, e, n) => `${t2}${v}The base URL "${n}" for ${e} is not valid.`, Wi = (t2, e, n) => `${t2}${v}The consent manager "${e}" is not supported. Please choose one of the following supported consent managers: "${Object.keys(n)}".`, Qi = (t2, e) => `${t2}${v}Ignoring a non-error: ${e}.`, Yt = "Failed to log breadcrumb", zi = (t2) => `${t2}${v}Failed to handle the error.`, Xi = (t2) => `${t2}${v}Plugin name is missing.`, Yi = (t2, e) => `${t2}${v}Plugin "${e}" already exists.`, qi = (t2, e) => `${t2}${v}Plugin "${e}" not found.`, Ji = (t2, e) => `${t2}${v}Plugin "${e}" not found in plugins but found in byName. This indicates a bug in the plugin engine. Please report this issue to the development team.`, Zi = (t2, e, n) => `${t2}${v}Plugin "${e}" could not be loaded because some of its dependencies "${n}" do not exist.`, er = (t2, e, n) => `${t2}${v}Failed to invoke the "${e}" extension point of plugin "${n}".`, qt = "Failed to fetch the source config", tr = (t2, e) => `${t2}${v}The write key "${e}" is invalid. It must be a non-empty string. Please check that the write key is correct and try again.`, nr = (t2, e) => `${t2}${v}The data plane URL "${e}" is invalid. It must be a valid URL string. Please check that the data plane URL is correct and try again.`, Bn = (t2) => `${t2}${v}The provided callback parameter is not a function.`, sr = (t2, e, n, s, i) => `${t2} with status ${e} (${n}) for URL: ${s}. Response: ${i.trim()}`, ir = (t2, e, n) => `${t2} due to timeout or no connection (${e ? e.type : ""}) at the client side for URL: ${n}`, rr = (t2, e) => `${t2} for URL: ${e}`, or = (t2) => `Failed to save the value for "${t2}" to storage`, ar = (t2) => `Failed to retrieve or parse data for "${t2}" from storage`, lr = (t2) => `The server responded with status ${t2} while setting the cookies. As a fallback, the cookies will be set client side.`, cr = (t2) => `The server failed to set the ${t2} cookie. As a fallback, the cookies will be set client side.`, Jt = "Failed to set/remove cookies via server. As a fallback, the cookies will be managed client side.", ur = (t2, e, n) => `${t2}${v}The storage type "${e}" is not supported. Please choose one of the following supported types: "${$n}". The default type "${n}" will be used instead.`, dr = (t2, e, n, s) => `${t2}${v}The storage encryption version "${e}" is not supported. Please choose one of the following supported versions: "${Object.keys(n)}". The default version "${s}" will be used instead.`, gr = (t2, e, n) => `${t2}${v}The storage data migration has been disabled because the configured storage encryption version (${e}) is not the latest (${n}). To enable storage data migration, please update the storage encryption version to the latest version.`, fr = (t2, e, n) => `${t2}${v}The provided cookie domain (${e}) does not match the current webpage's domain (${n}). Hence, the cookies will be set client-side.`, hr = (t2, e, n, s) => `${t2}${v}The "${e}" property defined under "${n}" is a reserved keyword. Please choose a different property name to avoid conflicts with reserved keywords (${s}).`, pr = (t2, e) => `${t2}${v}The top-level custom context property "${e}" is reserved and was ignored.`, vr = (t2) => `${t2}${v}Please make sure that the "context" property in the event API's "options" argument is a valid object literal with key-value pairs.`, Be = (t2) => `${t2}${v}Invalid custom context. Use a plain object without prototype pollution keys.`, mr = (t2) => `${t2}${v}The Beacon API is not supported by your browser. The events will be sent using XHR instead.`, yr = (t2, e, n) => `${t2}${v}The session timeout value "${e}" is not a number. The default timeout of ${n} ms will be used instead.`, Er = (t2, e, n) => `${t2}${v}The session cut off duration value "${e}" is not a number. The default cut off duration of ${n} ms will be used instead.`, Sr = (t2, e, n) => `${t2}${v}The session cut off duration value "${e}" ms is less than the session timeout value "${n}" ms. The cut off functionality will be disabled.`, Ir = (t2) => `${t2}${v}The session timeout value is 0, which disables the automatic session tracking feature. If you want to enable session tracking, please provide a positive integer value for the timeout.`, br = (t2, e, n) => `${t2}${v}The session timeout value ${e} ms is less than the recommended minimum of ${n} ms. Please consider increasing the timeout value to ensure optimal performance and reliability.`, Tr = (t2, e, n) => `${t2}${v}The provided session ID (${e}) is either invalid, not a positive integer, or not at least "${n}" digits long. A new session ID will be auto-generated instead.`, Ar = (t2) => `${t2}${v}The storage is either full or unavailable, so the data will not be persisted. Switching to in-memory storage.`, Rr = (t2, e, n, s) => `${t2}${v}The storage type "${n}" is not available for entry "${e}". The SDK will initialize the entry with "${s}" storage type instead.`, _r = (t2) => `${t2}${v}The callback threw an exception`, Or = (t2, e) => `${t2}${v}The provided source config URL "${e}" is invalid. Using the default source config URL instead.`, Cr = (t2, e) => `Failed to load the polyfill script with ID "${t2}" from URL ${e}.`, Nr = (t2, e, n) => `${t2}${v}The pre-consent storage strategy "${e}" is not supported. Please choose one of the following supported strategies: "none, session, anonymousId". The default strategy "${n}" will be used instead.`, Pr = (t2, e, n) => `${t2}${v}The pre-consent events delivery type "${e}" is not supported. Please choose one of the following supported types: "immediate, buffer". The default type "${n}" will be used instead.`, Dr = (t2, e) => `${t2}${v}${e} plugin is deprecated. Please exclude it from the load API options.`, kr = (t2, e, n, s) => {
  const i = n.length === 1, r = i ? ` '${n[0]}' plugin was` : ` ['${n.join("', '")}'] plugins were`, a = `${t2}${v}${e}, but${r} not configured to load.`;
  return s ? `${a} So, ${i ? "the plugin" : "those plugins"} will be loaded automatically.` : `${a} Ignore if this was intentional. Otherwise, consider adding ${i ? "it" : "them"} to the 'plugins' load API option.`;
}, Lr = (t2, e) => `${t2}${v}The provided polyfill URL "${e}" is invalid. The default polyfill URL will be used instead.`, wr = (t2) => `${t2}${v}Page Unloaded event can only be tracked when the Beacon transport is active. Please enable "useBeacon" load API option.`, Ur = (t2, e) => `${t2}${v}Ignoring unknown plugins: ${e.join(", ")}.`, Mr = (t2, e) => `${t2}${v}Failed to load the following unavailable local plugins: ${e.join(", ")}. Some features of the SDK may not work as expected. Make sure you are using the correct SDK bundle variant.`, $r = (t2, e) => `${t2}${v}Cannot add custom integration for destination ID "${e}" after the SDK is loaded.`, xn = { All: true }, tt = "js-integrations", Gn = "plugins", Br = new RegExp("^(https?:\\/\\/)(((([a-zA-Z\\d]([a-zA-Z\\d-]*[a-zA-Z\\d])*)\\.)+[a-zA-Z]{2,}|localhost|((25[0-5]|2[0-4][0-9]|[0-1]?[0-9]?[0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[0-1]?[0-9]?[0-9]?)))(\\:\\d+)?(\\/[-a-zA-Z\\d%_.~+]*)*(\\?[;&a-zA-Z\\d%_.~+=-]*)?(\\#[-a-zA-Z\\d_]*)?$"), De = "modern", nt = "https://cdn.rudderlabs.com", Pt = "v3", Fn = `${nt}/${Pt}/${De}/${tt}`, Vn = `${nt}/${Pt}/${De}/${Gn}`, jn = "https://api.rudderstack.com", oe = "v3", xr = "xhr", yt = { iubenda: "IubendaConsentManager", oneTrust: "OneTrustConsentManager", ketch: "KetchConsentManager", custom: "CustomConsentManager" }, xe = { [oe]: "StorageEncryption", legacy: "StorageEncryptionLegacy" }, Gr = { [xr]: "XhrQueue", beacon: "BeaconQueue" }, Fr = "rsaRequest", Vr = "rsaMetrics", jr = "Custom Device Mode", Hr = { configUrl: jn, loadIntegration: true, sessions: { autoTrack: true, timeout: pt, cutOff: { enabled: false } }, sameSiteCookie: "Lax", polyfillIfRequired: true, integrations: xn, useBeacon: false, beaconQueueOptions: {}, destinationsQueueOptions: {}, queueOptions: {}, lockIntegrationsVersion: true, lockPluginsVersion: true, uaChTrackLevel: "none", plugins: [], useGlobalIntegrationsConfigInEvents: false, bufferDataPlaneEventsUntilReady: false, dataPlaneEventsBufferTimeout: Ei, storage: { encryption: { version: oe }, migrate: true, cookie: {} }, sendAdblockPage: false, sameDomainCookiesOnly: false, secureCookie: false, sendAdblockPageOptions: {}, useServerSideCookies: false }, Kr = c(m(Hr)), b = Rt({ userId: "", userTraits: {}, anonymousId: "", groupId: "", groupTraits: {}, initialReferrer: "", initialReferringDomain: "", sessionInfo: {}, authToken: null }), ot = Rt({ entries: { userId: true, userTraits: true, groupId: true, groupTraits: true, sessionInfo: true, authToken: true, anonymousId: false, initialReferrer: false, initialReferringDomain: false } }), Wr = 10, Qr = { userId: c(b.userId), userTraits: c(b.userTraits), anonymousId: c(b.anonymousId), groupId: c(b.groupId), groupTraits: c(b.groupTraits), initialReferrer: c(b.initialReferrer), initialReferringDomain: c(b.initialReferringDomain), sessionInfo: c(b.sessionInfo), authToken: c(b.authToken) }, zr = { isOnline: c(true), storage: { isLocalStorageAvailable: c(false), isCookieStorageAvailable: c(false), isSessionStorageAvailable: c(false) }, isBeaconAvailable: c(false), isLegacyDOM: c(false), isUaCHAvailable: c(false), isCryptoAvailable: c(false), isAdBlockerDetectionInProgress: c(false), isAdBlocked: c(void 0), cspBlockedURLs: c([]) }, Xr = { isErrorReportingEnabled: c(false), isMetricsReportingEnabled: c(false), breadcrumbs: c([]) }, Yr = c(void 0), qr = { activeDataplaneUrl: c(void 0), integrationsCDNPath: c(Fn), pluginsCDNPath: c(Vn), sourceConfigUrl: c(void 0), status: c(void 0), initialized: c(false), logLevel: c(Mn), loaded: c(false), readyCallbacks: c([]), writeKey: c(void 0), dataPlaneUrl: c(void 0), safeAnalyticsInstance: c(void 0) }, Jr = { enabled: c(false), initialized: c(false), data: c({}), activeConsentManagerPluginName: c(void 0), preConsent: c({ enabled: false }), postConsent: c({}), resolutionStrategy: c("and"), provider: c(void 0), metadata: c(void 0) }, Zr = { retries: c(0), dropped: c(0), sent: c(0), queued: c(0), triggered: c(0), metricsServiceUrl: c(void 0) }, eo = () => ui, to = { app: c({ name: Ft, namespace: ci, version: Ne, installType: On }), traits: c(null), library: c({ name: Ft, version: Ne, snippetVersion: globalThis.RudderSnippetVersion, variant: eo() }), userAgent: c(null), device: c(null), network: c(null), os: c({ name: "", version: "" }), locale: c(null), screen: c({ density: 0, width: 0, height: 0, innerWidth: 0, innerHeight: 0 }), "ua-ch": c(void 0), timezone: c(void 0) }, no = c({}), so = { configuredDestinations: c([]), activeDestinations: c([]), loadOnlyIntegrations: c({}), failedDestinations: c([]), loadIntegration: c(true), initializedDestinations: c([]), clientDestinationsReady: c(false), integrationsConfig: c({}) }, io = { toBeProcessedArray: c([]), readyCallbacksArray: c([]) }, ro = { ready: c(false), loadedPlugins: c([]), failedPlugins: c([]), pluginsToLoadFromConfig: c([]), activePlugins: c([]), totalPluginsToLoad: c(0) }, oo = { encryptionPluginName: c(void 0), migrate: c(false), type: c(void 0), cookie: c(void 0), entries: c({}), trulyAnonymousTracking: c(false) }, ao = { isEnabledServerSideCookies: c(false), dataServiceUrl: c(void 0) }, lo = { eventsQueuePluginName: c(void 0), deliveryEnabled: c(true) }, co = { enabled: c(false), pageLifecycle: { enabled: c(false), pageViewId: c(void 0), pageLoadedTimestamp: c(void 0) } }, uo = { capabilities: zr, consents: Jr, context: to, customContext: no, eventBuffer: io, lifecycle: qr, loadOptions: Kr, metrics: Zr, nativeDestinations: so, plugins: ro, reporting: Xr, session: Qr, source: Yr, storage: oo, serverCookies: ao, dataPlaneEvents: lo, autoTrack: co }, o = { ...m(uo) }, Hn = /^\s*at /, go = /^(eval@)?(\[native code])?$/, fo = /(.+?)(?::(\d+))?(?::(\d+))?$/;
function Kn(t2) {
  if (!t2?.includes(":")) return [t2 || void 0, void 0, void 0];
  const e = t2.startsWith("(") && t2.endsWith(")") ? t2.slice(1, -1) : t2, n = fo.exec(e);
  return n ? [n[1] || void 0, n[2] === void 0 ? void 0 : Number(n[2]), n[3] === void 0 ? void 0 : Number(n[3])] : [void 0, void 0, void 0];
}
function ho(t2) {
  if (!Hn.test(t2)) return null;
  t2.includes("(eval ") && (t2 = t2.replaceAll("eval code", "eval").replaceAll(/(\(eval at [^()]*)|(,.*$)/g, ""));
  const e = t2.replace(/^\s+/, "").replaceAll("(eval code", "(").replace(/^.*?\s+/, ""), n = / (\(.+\)$)/.exec(e), s = n ? e.replace(n[0], "") : e, [i, r, a] = Kn(n ? n[1] : e);
  return { functionName: n && s || void 0, fileName: i === "eval" || i === "<anonymous>" ? void 0 : i, lineNumber: r, columnNumber: a };
}
function po(t2) {
  if (go.test(t2)) return null;
  if (t2.includes(" > eval") && (t2 = t2.replaceAll(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), !t2.includes("@") && !t2.includes(":")) return { functionName: t2, fileName: void 0, lineNumber: void 0, columnNumber: void 0 };
  const e = t2.lastIndexOf("@"), n = e > 0 ? t2.slice(0, e) : void 0, [s, i, r] = Kn(t2.slice(e + 1));
  return { functionName: n, fileName: s, lineNumber: i, columnNumber: r };
}
function vo(t2) {
  if (!t2.stack) throw new Error("Cannot parse given Error object");
  const e = t2.stack.split(`
`);
  return e.some((n) => Hn.test(n)) ? e.map(ho).filter((n) => n !== null) : e.map(po).filter((n) => n !== null);
}
const Wn = "global code", mo = (t2) => A(t2) && /^global code$/i.test(t2) ? Wn : t2, yo = (t2) => {
  const e = { file: t2.fileName, method: mo(t2.functionName), lineNumber: t2.lineNumber, columnNumber: t2.columnNumber };
  return e.lineNumber && e.lineNumber > -1 && !e.file && !e.method && (e.file = Wn), e;
}, Zt = (t2) => O(t2) ? t2 : "";
function en(t2, e, n, s) {
  return { errorClass: Zt(t2), message: `${n}${Zt(e)}`, type: "browserjs", stacktrace: s.reduce((i, r) => {
    const a = yo(r);
    try {
      return JSON.stringify(a) === "{}" ? i : i.concat(a);
    } catch {
      return i;
    }
  }, []) };
}
const Qn = (t2, e) => {
  let n;
  return At(t2) && O(Je(t2)) ? n = t2 : (e.warn(Qi(be, H(t2))), n = void 0), n;
}, Eo = (t2, e) => {
  try {
    const n = vo(t2);
    return en(t2.name, t2.message, e, n);
  } catch {
    return en(t2.name, t2.message, e, []);
  }
}, tn = (t2, e) => {
  try {
    return JSON.parse(t2 || "");
  } catch (n) {
    const s = Ct(n, "Failed to parse response data");
    e(s);
  }
}, Ge = "The request failed", So = [/Failed to fetch dynamically imported module: .*/], Io = [/Unable to load \(.*\) the script with the id .*/, /A timeout of \d+ ms occurred while trying to load the script with id .*/], bo = [new RegExp(`${Ge}.*`), /A script with the id .* is already loaded\./], To = [...So, ...Io], Ao = "integrations", Ro = "sdk", _o = Ro, Oo = { headers: { Accept: "application/json", "Content-Type": "application/json;charset=UTF-8" }, method: "GET" }, nn = (t2, e, n) => {
  const s = D(Oo, e || {});
  return n && (s.headers = D(s.headers, { Authorization: n })), s.url = t2, s;
}, sn = (t2, e = mi, n) => new Promise((s, i) => {
  let r;
  if (t2.sendRawData === true) r = t2.data;
  else if (r = H(t2.data, false, [], n), x(r)) {
    i({ error: new Error(Fi), undefined: void 0, options: t2 });
    return;
  }
  const a = new XMLHttpRequest(), l = (d) => {
    i({ error: new Error(sr(Ge, a.status, a.statusText, t2.url, a.responseText)), xhr: a, options: t2 });
  }, u = (d) => {
    i({ error: new Error(ir(Ge, d, t2.url)), xhr: a, options: t2, ...d?.type === "timeout" ? { timedOut: true } : {} });
  };
  a.ontimeout = u, a.onerror = u, a.onload = () => {
    a.status >= 200 && a.status < 400 ? s({ response: a.responseText, xhr: a, options: t2 }) : l();
  }, a.open(t2.method, t2.url, true), t2.withCredentials === true && (a.withCredentials = true), a.timeout = e, Object.keys(t2.headers).forEach((d) => {
    t2.headers[d] && a.setRequestHeader(d, t2.headers[d]);
  });
  try {
    a.send(r);
  } catch (d) {
    i({ error: Ct(d, rr(Ge, t2.url)), xhr: a, options: t2 });
  }
});
class Co {
  constructor(e) {
    this.logger = e, this.onError = this.onError.bind(this);
  }
  init(e) {
    this.errorHandler = e;
  }
  async getData(e) {
    const { url: n, options: s, timeout: i, isRawResponse: r } = e;
    try {
      const a = await sn(nn(n, s, this.basicAuthHeader), i, this.logger);
      return { data: r ? a.response : tn(a.response, this.onError), details: a };
    } catch (a) {
      return { data: void 0, details: a };
    }
  }
  getAsyncData(e) {
    const { callback: n, url: s, options: i, timeout: r, isRawResponse: a } = e, l = !f(n);
    sn(nn(s, i, this.basicAuthHeader), r, this.logger).then((u) => {
      l || n(a ? u.response : tn(u.response, this.onError), u);
    }).catch((u) => {
      l || n(void 0, u);
    });
  }
  onError(e, n) {
    this.errorHandler?.onError({ error: e, context: js, groupingHash: n });
  }
  setAuthHeader(e, n = false) {
    const s = n ? e : Gs(`${e}:`);
    this.basicAuthHeader = `Basic ${s}`;
  }
  resetAuthHeader() {
    this.basicAuthHeader = void 0;
  }
}
const zn = new Co(te), No = "1", Po = () => ["rsa"], Do = ["www.test-host.com", "localhost", "127.0.0.1", "[::1]"], ko = ["userId", "userTraits", "groupId", "groupTraits", "anonymousId", "config", "integration", "eventBuffer", "customContext", "traits", "authToken"], Lo = "RudderStack JavaScript SDK", wo = "git+https://github.com/rudderlabs/rudder-sdk-js.git", Uo = "js", Xn = (t2) => {
  o.capabilities.isAdBlockerDetectionInProgress.value = true;
  try {
    const e = new URL(o.lifecycle.sourceConfigUrl.value), n = `${e.origin}${e.pathname}?view=ad`;
    t2.getAsyncData({ url: n, options: { method: "HEAD", headers: { "Content-Type": void 0 } }, isRawResponse: true, callback: (s, i) => {
      o.capabilities.isAdBlockerDetectionInProgress.value = false, o.capabilities.isAdBlocked.value = i?.error !== void 0 || i?.xhr?.responseURL !== n;
    } });
  } catch (e) {
    throw o.capabilities.isAdBlockerDetectionInProgress.value = false, e;
  }
}, Mo = (t2, e) => {
  switch (e) {
    case Y.UNHANDLEDEXCEPTION: {
      const { error: n } = t2;
      return n || t2;
    }
    case Y.UNHANDLEDREJECTION:
      return t2.reason;
    case Y.HANDLEDEXCEPTION:
    default:
      return t2;
  }
}, $o = (t2) => ({ type: "manual", name: t2, timestamp: /* @__PURE__ */ new Date(), metaData: {} }), Bo = (t2 = () => window.location.hostname) => {
  const e = t2();
  return !e || e && Do.includes(e) ? "development" : "production";
}, xo = (t2) => {
  const e = H(t2, false, ko);
  return e !== null ? JSON.parse(e) : {};
}, Go = () => globalThis.location.href.split("?")[0], Fo = (t2, e, n, s) => ({ id: `${t2.value?.id ?? n.writeKey.value}..${e.sessionInfo.value.id ?? "NA"}..${s.pageLifecycle.pageViewId.value ?? "NA"}`, name: t2.value?.name ?? "NA" }), Vo = (t2, e) => ({ locale: t2.value ?? "NA", userAgent: e.value ?? "NA", time: /* @__PURE__ */ new Date() }), jo = (t2, e, n, s) => {
  const { context: i, lifecycle: r, session: a, source: l, reporting: u, autoTrack: d } = n, { app: h, locale: y, userAgent: T, timezone: g, screen: p, library: I } = i;
  return { payloadVersion: "5", notifier: { name: Lo, version: h.value.version, url: wo }, events: [{ exceptions: [m(t2)], severity: e.severity, unhandled: e.unhandled, severityReason: e.severityReason, app: { version: h.value.version, releaseStage: Bo(), type: h.value.installType }, device: Vo(y, T), request: { url: Go(), clientIp: "[NOT COLLECTED]" }, breadcrumbs: m(u.breadcrumbs.value), context: t2.message, groupingHash: s, metaData: { app: { snippetVersion: I.value.snippetVersion }, device: { ...p.value, timezone: g.value }, ...xo(n) }, user: Fo(l, a, r, d) }] };
}, Ho = (t2, e, n) => {
  if (w(t2.capabilities.isAdBlocked.value)) {
    t2.capabilities.isAdBlockerDetectionInProgress.value === false && Xn(e);
    const s = z(() => {
      A(t2.capabilities.isAdBlocked.value) && (n(t2.capabilities.isAdBlocked.value === false), s());
    });
  } else n(t2.capabilities.isAdBlocked.value === false);
}, Ko = (t2, e, n) => {
  const s = t2.message;
  return new Promise((i) => {
    if (To.some((r) => r.test(s))) {
      const r = /https?:\/\/[^\s"'(),;<>[\]{}]+/.exec(s)?.[0];
      O(r) ? r.startsWith(nt) ? e.capabilities.cspBlockedURLs.value.includes(r) ? i(false) : Ho(e, n, i) : i(false) : i(true);
    } else i(!bo.some((r) => r.test(s)));
  });
}, Yn = (t2) => t2 ? t2.split("/").at(-2) : void 0, qn = (t2) => {
  const e = t2.stacktrace[0]?.file;
  if (!(!e || typeof e != "string")) return e;
}, Wo = (t2) => {
  const e = qn(t2);
  if (!e) return false;
  const n = e.substring(e.lastIndexOf("/") + 1);
  return Yn(e) === tt || Po().some((i) => n.startsWith(i) && n.endsWith(".js"));
}, Qo = (t2, e) => {
  if (e) return e;
  const n = qn(t2);
  return Yn(n) === tt ? Ao : _o;
}, zo = (t2, e, n) => {
  const s = { version: No, message_id: qe(), source: { name: Uo, sdk_version: e.context.app.value.version, write_key: e.lifecycle.writeKey.value, install_type: e.context.app.value.installType, category: n }, errors: t2 };
  return H(s);
}, Xo = (t2, e, n) => {
  let s;
  if (!A(t2)) s = e;
  else if (O(t2)) s = t2;
  else {
    const i = Qn(t2, n);
    A(i) ? s = i.message : s = e;
  }
  return s;
};
class Yo {
  initialized = false;
  constructor(e, n) {
    this.httpClient = e, this.logger = n;
  }
  init() {
    this.initialized || (this.attachErrorListeners(), this.initialized = true);
  }
  attachErrorListeners() {
    globalThis.addEventListener("error", (e) => {
      this.onError({ error: e, context: be, errorType: Y.UNHANDLEDEXCEPTION });
    }), globalThis.addEventListener("unhandledrejection", (e) => {
      this.onError({ error: e, context: be, errorType: Y.UNHANDLEDREJECTION });
    }), document.addEventListener("securitypolicyviolation", (e) => {
      const n = O(e.blockedURI) ? e.blockedURI : "";
      e.disposition === "enforce" && n.startsWith(nt) && !o.capabilities.cspBlockedURLs.value.includes(n) && (o.capabilities.cspBlockedURLs.value = [...o.capabilities.cspBlockedURLs.value, n]);
    });
  }
  async onError(e) {
    try {
      const { error: n, context: s, customMessage: i, groupingHash: r, category: a } = e, l = e.errorType ?? Y.HANDLEDEXCEPTION, u = Mo(n, l), d = Qn(u, this.logger);
      if (w(d)) return;
      const h = i ? `${i} - ` : "", y = `${s}${v}${h}`, T = Eo(d, y), p = Je(d).includes(_n);
      if (!p && !Wo(T) && l !== Y.HANDLEDEXCEPTION) return;
      if (o.reporting.isErrorReportingEnabled.value && await Ko(T, o, this.httpClient)) {
        const E = { severity: "error", unhandled: l !== Y.HANDLEDEXCEPTION, severityReason: { type: l } }, P = Xo(r, T.message, this.logger), k = jo(T, E, o, P), ye = Qo(T, a);
        this.httpClient.getAsyncData({ url: o.metrics.metricsServiceUrl.value, options: { method: "POST", data: zo(k, o, ye), sendRawData: true }, isRawResponse: true });
      }
      (l === Y.HANDLEDEXCEPTION || p) && this.logger.error(T.message);
    } catch (n) {
      this.logger.error(zi(be), n);
    }
  }
  leaveBreadcrumb(e) {
    try {
      o.reporting.breadcrumbs.value = [...o.reporting.breadcrumbs.value, $o(e)];
    } catch (n) {
      this.onError({ error: n, context: be, customMessage: Yt, groupingHash: Yt });
    }
  }
}
const Jn = new Yo(zn, te);
class qo {
  plugins = [];
  byName = {};
  cache = {};
  config = { throws: true };
  constructor(e, n = {}) {
    this.config = { throws: true, ...n }, this.logger = e;
  }
  register(e, n) {
    if (!e.name) {
      const i = Xi(ce);
      if (this.config.throws) throw new Error(i);
      this.logger.error(i, e);
      return;
    }
    if (this.byName[e.name]) {
      const i = Yi(ce, e.name);
      if (this.config.throws) throw new Error(i);
      this.logger.error(i);
      return;
    }
    this.cache = {}, this.plugins = this.plugins.slice();
    let s = this.plugins.length;
    this.plugins.forEach((i, r) => {
      i.deps?.includes(e.name) && (s = Math.min(s, r));
    }), this.plugins.splice(s, 0, e), this.byName[e.name] = e, f(e.initialize) && e.initialize(n);
  }
  unregister(e) {
    const n = this.byName[e];
    if (!n) {
      const i = qi(ce, e);
      if (this.config.throws) throw new Error(i);
      this.logger.error(i);
      return;
    }
    const s = this.plugins.indexOf(n);
    if (s === -1) {
      const i = Ji(ce, e);
      if (this.config.throws) throw new Error(i);
      this.logger.error(i);
      return;
    }
    this.cache = {}, delete this.byName[e], this.plugins = this.plugins.slice(), this.plugins.splice(s, 1);
  }
  getPlugin(e) {
    return this.byName[e];
  }
  getPlugins(e) {
    const n = e ?? ".";
    return this.cache[n] || (this.cache[n] = this.plugins.filter((s) => {
      if (s.deps?.some((i) => !this.byName[i])) {
        const i = s.deps.filter((r) => !this.byName[r]);
        return this.logger.error(Zi(ce, s.name, i)), false;
      }
      return n === "." ? true : ws(s, n);
    })), this.cache[n];
  }
  processRawPlugins(e) {
    e(this.plugins), this.cache = {};
  }
  invoke(e, n = true, ...s) {
    let i = e;
    if (!i) throw new Error(Vi);
    const r = i.startsWith("!"), a = this.config.throws ?? i.endsWith("!");
    if (i = i.replace(/(^!|!$)/g, ""), !i) throw new Error(ji);
    const l = i.split(".");
    l.pop();
    const u = l.join(".");
    return (n ? this.getPlugins(i) : [this.getPlugins(i)[0]]).map((h) => {
      const y = gt(h, i);
      if (!f(y) || r) return y;
      try {
        return y.apply(gt(h, u), s);
      } catch (T) {
        if (a) throw T;
        this.logger.error(er(ce, i, h.name), T);
      }
      return null;
    });
  }
  invokeSingle(e, ...n) {
    return this.invoke(e, false, ...n)[0];
  }
  invokeMultiple(e, ...n) {
    return this.invoke(e, true, ...n);
  }
}
const Jo = new qo(te, { throws: true }), Zo = (t2) => t2.config.connectionMode !== "cloud" || t2.config.useNativeSDKToSend === true || t2.config.useNativeSDK === true, ea = (t2) => t2.config.connectionMode === "hybrid" || t2.config.useNativeSDKToSend === true, rn = (t2) => t2.filter(Zo), ta = (t2, e) => `${t2.replaceAll(" ", "-")}___${e}`, Zn = ["BeaconQueue", "CustomConsentManager", "DeviceModeDestinations", "DeviceModeTransformation", "ExternalAnonymousId", "GoogleLinker", "IubendaConsentManager", "KetchConsentManager", "NativeDestinationQueue", "OneTrustConsentManager", "StorageEncryption", "StorageEncryptionLegacy", "StorageMigrator", "XhrQueue"], na = ["Bugsnag", "ErrorReporting"], sa = { rudderAnalyticsRemotePlugins: { url: () => Promise.resolve(window.RudderStackGlobals && window.RudderStackGlobals.app && window.RudderStackGlobals.app.pluginsCDNPath ? `${window.RudderStackGlobals.app.pluginsCDNPath}/rsa-plugins.js` : "https://cdn.rudderlabs.com/v3/modern/plugins//rsa-plugins.js"), format: "esm", from: "vite" } };
function es(t2, e) {
  const n = Object.assign(t2, e);
  for (const s of Object.keys(n)) typeof n[s] == "object" && typeof e[s] == "object" && (n[s] = es(n[s], e[s]));
  return n;
}
const ia = (t2) => es({}, (globalThis.__federation_shared__ || {}).default || {});
async function ra(t2) {
  const e = sa[t2];
  if (e.inited) return e.lib;
  if (["esm", "systemjs"].includes(e.format)) return new Promise((n, s) => {
    (typeof e.url == "function" ? e.url : () => Promise.resolve(e.url))().then((r) => {
      import(r).then((a) => {
        if (!e.inited) {
          const l = ia();
          a.init(l), e.lib = a, e.lib.init(l), e.inited = true;
        }
        n(e.lib);
      }).catch(s);
    });
  });
}
function M(t2, e) {
  if (!t2?.default && e) {
    let n = /* @__PURE__ */ Object.create(null);
    return n.default = t2, n.__esModule = true, n;
  }
  return t2;
}
function $(t2, e) {
  return ra(t2).then((n) => n.get(e).then((s) => s()));
}
const oa = (t2) => {
  switch (t2) {
    case "BeaconQueue":
      return () => $("rudderAnalyticsRemotePlugins", "./BeaconQueue").then((e) => M(e, true));
    case "CustomConsentManager":
      return () => $("rudderAnalyticsRemotePlugins", "./CustomConsentManager").then((e) => M(e, true));
    case "DeviceModeDestinations":
      return () => $("rudderAnalyticsRemotePlugins", "./DeviceModeDestinations").then((e) => M(e, true));
    case "DeviceModeTransformation":
      return () => $("rudderAnalyticsRemotePlugins", "./DeviceModeTransformation").then((e) => M(e, true));
    case "ExternalAnonymousId":
      return () => $("rudderAnalyticsRemotePlugins", "./ExternalAnonymousId").then((e) => M(e, true));
    case "GoogleLinker":
      return () => $("rudderAnalyticsRemotePlugins", "./GoogleLinker").then((e) => M(e, true));
    case "KetchConsentManager":
      return () => $("rudderAnalyticsRemotePlugins", "./KetchConsentManager").then((e) => M(e, true));
    case "IubendaConsentManager":
      return () => $("rudderAnalyticsRemotePlugins", "./IubendaConsentManager").then((e) => M(e, true));
    case "NativeDestinationQueue":
      return () => $("rudderAnalyticsRemotePlugins", "./NativeDestinationQueue").then((e) => M(e, true));
    case "OneTrustConsentManager":
      return () => $("rudderAnalyticsRemotePlugins", "./OneTrustConsentManager").then((e) => M(e, true));
    case "StorageEncryption":
      return () => $("rudderAnalyticsRemotePlugins", "./StorageEncryption").then((e) => M(e, true));
    case "StorageEncryptionLegacy":
      return () => $("rudderAnalyticsRemotePlugins", "./StorageEncryptionLegacy").then((e) => M(e, true));
    case "StorageMigrator":
      return () => $("rudderAnalyticsRemotePlugins", "./StorageMigrator").then((e) => M(e, true));
    case "XhrQueue":
      return () => $("rudderAnalyticsRemotePlugins", "./XhrQueue").then((e) => M(e, true));
    default:
      return;
  }
}, aa = (t2) => {
  const e = {};
  return t2.forEach((n) => {
    if (Zn.includes(n)) {
      const s = oa(n);
      s && (e[n] = s);
    }
  }), e;
}, ts = () => ({}), la = () => ({}), ca = (t2) => aa?.(t2) || {}, at = { ...ts(), ...la() }, ua = (t2) => ({ ...ca(t2) });
class da {
  constructor(e, n, s) {
    this.engine = e, this.errorHandler = n, this.logger = s, this.onError = this.onError.bind(this);
  }
  init() {
    o.lifecycle.status.value = "pluginsLoading", Pe("pluginsCDNPath", o.lifecycle.pluginsCDNPath.value), this.setActivePlugins(), this.registerLocalPlugins(), this.registerRemotePlugins(), this.attachEffects();
  }
  attachEffects() {
    z(() => {
      (o.plugins.activePlugins.value.length === 0 || o.plugins.loadedPlugins.value.length + o.plugins.failedPlugins.value.length === o.plugins.totalPluginsToLoad.value) && L(() => {
        o.plugins.ready.value = true, o.lifecycle.status.value = "pluginsReady";
      });
    });
  }
  getPluginsToLoadBasedOnConfig() {
    let e = o.plugins.pluginsToLoadFromConfig.value;
    if (!e) return [];
    e = e.filter((i) => na.includes(i) ? (this.logger.warn(Dr(Ee, i)), false) : true);
    const n = [{ configurationStatus: () => A(o.dataPlaneEvents.eventsQueuePluginName.value), configurationStatusStr: "Data plane events delivery is enabled", activePluginName: o.dataPlaneEvents.eventsQueuePluginName.value, supportedPlugins: Object.values(Gr), shouldAddMissingPlugins: true }, { configurationStatus: () => rn(o.nativeDestinations.configuredDestinations.value).length > 0, configurationStatusStr: "Device mode destinations are connected to the source", supportedPlugins: ["DeviceModeDestinations", "NativeDestinationQueue"] }, { configurationStatus: () => rn(o.nativeDestinations.configuredDestinations.value).some((i) => i.shouldApplyDeviceModeTransformation), configurationStatusStr: "Device mode transformations are enabled for at least one destination", supportedPlugins: ["DeviceModeTransformation"] }, { configurationStatus: () => A(o.consents.activeConsentManagerPluginName.value), configurationStatusStr: "Consent management is enabled", activePluginName: o.consents.activeConsentManagerPluginName.value, supportedPlugins: Object.values(yt) }, { configurationStatus: () => A(o.storage.encryptionPluginName.value), configurationStatusStr: "Storage encryption is enabled", activePluginName: o.storage.encryptionPluginName.value, supportedPlugins: Object.values(xe) }, { configurationStatus: () => o.storage.migrate.value, configurationStatusStr: "Storage migration is enabled", supportedPlugins: ["StorageMigrator"] }], s = false;
    return n.forEach((i) => {
      i.configurationStatus() ? (e = e.filter(i.activePluginName ? (r) => !(r !== i.activePluginName && i.supportedPlugins.includes(r)) : (r) => A(r)), this.addMissingPlugins(i, s, e)) : e = e.filter(i.basePlugins !== void 0 ? (r) => !(i.basePlugins.includes(r) || i.supportedPlugins.includes(r)) : (r) => !i.supportedPlugins.includes(r));
    }), [...Object.keys(ts()), ...e];
  }
  addMissingPlugins(e, n, s) {
    const i = e.shouldAddMissingPlugins || n;
    let r;
    e.activePluginName ? r = [...e.basePlugins || [], e.activePluginName] : r = [...e.supportedPlugins];
    const a = r.filter((l) => !s.includes(l));
    a.length > 0 && (i && s.push(...a), this.logger.warn(kr(Ee, e.configurationStatusStr, a, i)));
  }
  setActivePlugins() {
    const e = this.getPluginsToLoadBasedOnConfig(), n = [...Object.keys(at), ...Zn], s = [], i = [];
    e.forEach((r) => {
      n.includes(r) ? s.push(r) : i.push(r);
    }), i.length > 0 && this.logger.warn(Ur(Ee, i)), L(() => {
      o.plugins.totalPluginsToLoad.value = e.length, o.plugins.activePlugins.value = s, o.plugins.failedPlugins.value = i;
    });
  }
  registerLocalPlugins() {
    const e = [];
    Object.entries(at).forEach(([n, s]) => {
      o.plugins.activePlugins.value.includes(n) && (f(s) ? this.register([s()]) : e.push(n));
    }), e.length > 0 && (o.plugins.failedPlugins.value = [...o.plugins.failedPlugins.value, ...e], this.logger.error(Mr(Ee, e)));
  }
  registerRemotePlugins() {
    const e = ua(o.plugins.activePlugins.value);
    Promise.all(Object.keys(e).map(async (n) => {
      await e[n]().then((s) => this.register([s.default()])).catch((s) => {
        o.plugins.failedPlugins.value = [...o.plugins.failedPlugins.value, n], this.onError(s, `Failed to load plugin "${n}"`, s);
      });
    })).catch((n) => {
      this.onError(n);
    });
  }
  invokeMultiple(e, ...n) {
    try {
      return this.engine.invokeMultiple(e, ...n);
    } catch (s) {
      return this.onError(s, e), [];
    }
  }
  invokeSingle(e, ...n) {
    try {
      return this.engine.invokeSingle(e, ...n);
    } catch (s) {
      return this.onError(s, e), null;
    }
  }
  register(e) {
    e.forEach((n) => {
      try {
        this.engine.register(n, o);
      } catch (s) {
        o.plugins.failedPlugins.value = [...o.plugins.failedPlugins.value, n.name], this.onError(s, `Failed to register plugin "${n.name}"`);
      }
    });
  }
  unregisterLocalPlugins() {
    Object.keys(at).forEach((e) => {
      try {
        this.engine.unregister(e);
      } catch (n) {
        this.onError(n, `Failed to unregister plugin "${e}"`);
      }
    });
  }
  onError(e, n, s) {
    this.errorHandler.onError({ error: e, context: Ee, customMessage: n, groupingHash: s });
  }
}
const B = "cookieStorage", G = "localStorage", F = "sessionStorage", Q = "memoryStorage", le = "none", ga = "test_rudder_cookie", fa = "test_rudder_ls", ha = "test_rudder_ss", pa = "rl_user_id", va = "rl_trait", ma = "rl_anonymous_id", ya = "rl_group_id", Ea = "rl_group_trait", Sa = "rl_page_init_referrer", Ia = "rl_page_init_referring_domain", ba = "rl_session", Ta = "rl_auth_token", ue = { userId: pa, userTraits: va, anonymousId: ma, groupId: ya, groupTraits: Ea, initialReferrer: Sa, initialReferringDomain: Ia, sessionInfo: ba, authToken: Ta }, Aa = "__tld__", ns = "clientDataInCookie", ss = "clientDataInLocalStorage", Ra = "clientDataInMemory", is = "clientDataInSessionStorage", rs = ["userId", "userTraits", "anonymousId", "groupId", "groupTraits", "initialReferrer", "initialReferringDomain", "sessionInfo", "authToken"], de = { [B]: ns, [G]: ss, [Q]: Ra, [F]: is }, on = (t2, e) => {
  try {
    return encodeURIComponent(t2);
  } catch (n) {
    e?.error(si, n);
    return;
  }
}, an = (t2) => {
  try {
    return decodeURIComponent(t2);
  } catch {
    return;
  }
}, _a = (t2) => {
  const e = {}, n = t2.split(/\s*;\s*/);
  let s;
  return n[0] && n.forEach((i) => {
    s = i.split("=");
    const r = s[0] ? an(s[0]) : void 0;
    r && (e[r] = s[1] ? an(s[1]) : void 0);
  }), e;
}, Oa = (t2, e, n, s) => {
  const i = { ...n || {} };
  let r = `${on(t2, s)}=${on(e, s)}`;
  x(e) && (i.maxage = -1), i.maxage && (i.expires = new Date(+/* @__PURE__ */ new Date() + i.maxage)), i.path && (r += `; path=${i.path}`), i.domain && (r += `; domain=${i.domain}`), i.expires && (r += `; expires=${i.expires.toUTCString()}`), i.samesite && (r += `; samesite=${i.samesite}`), i.secure && (r += "; secure"), globalThis.document.cookie = r;
}, Et = () => {
  const t2 = globalThis.document.cookie;
  return _a(t2);
}, Ca = (t2) => Et()[t2], q = function(t2, e, n, s) {
  switch (arguments.length) {
    case 4:
    case 3:
    case 2:
      return Oa(t2, e, n, s);
    case 1:
      return t2 ? Ca(t2) : Et();
    default:
      return Et();
  }
}, Na = (t2) => {
  const e = document.createElement("a");
  return e.href = t2, e.hostname;
}, Pa = (t2) => {
  const n = (typeof globalThis.URL != "function" ? Na(t2) : new URL(t2).hostname)?.split(".") ?? [], s = n[n.length - 1], i = [];
  if (n.length === 4 && s && s === parseInt(s, 10).toString()) return i;
  if (n.length <= 1) return n[0] && n[0].indexOf("localhost") !== -1 ? ["localhost"] : i;
  for (let r = n.length - 2; r >= 0; r -= 1) i.push(n.slice(r).join("."));
  return i;
}, Da = (t2) => {
  const e = Pa(t2);
  for (let n = 0; n < e.length; n += 1) {
    const s = e[n], i = Aa, r = { domain: `${s.indexOf("localhost") !== -1 ? "" : "."}${s}` };
    try {
      if (q(i, 1, r), q(i)) return q(i, null, r), s;
    } catch {
      try {
        q(i, null, r);
      } catch {
      }
    }
  }
  return "";
}, ka = () => {
  const t2 = `.${Da(globalThis.location.href)}`;
  return { maxage: yi, path: "/", domain: !t2 || t2 === "." ? void 0 : t2, samesite: "Lax", enabled: true };
}, La = () => ({ enabled: true }), wa = () => ({ enabled: true }), Ua = () => ({ enabled: true });
class Ma {
  isEnabled = true;
  length = 0;
  data = {};
  constructor(e) {
    this.options = Ua(), this.logger = e;
  }
  configure(e) {
    return this.options = D(this.options, e ?? {}), this.isEnabled = !!this.options.enabled, this.options;
  }
  setItem(e, n) {
    return this.data[e] = n, this.length = Object.keys(this.data).length, n;
  }
  getItem(e) {
    return e in this.data ? this.data[e] : null;
  }
  removeItem(e) {
    return e in this.data && delete this.data[e], this.length = Object.keys(this.data).length, null;
  }
  clear() {
    this.data = {}, this.length = 0;
  }
  key(e) {
    return this.keys()[e] ?? null;
  }
  keys() {
    return Object.keys(this.data);
  }
}
const Xe = new Ma(te);
function $a(t2) {
  return t2 && t2.__esModule && Object.prototype.hasOwnProperty.call(t2, "default") ? t2.default : t2;
}
var Fe = { exports: {} }, Ba = Fe.exports, ln;
function xa() {
  return ln || (ln = 1, (function(t2, e) {
    (function(n, s) {
      t2.exports = s();
    })(Ba, function() {
      function n(g) {
        return g = JSON.stringify(g), !!/^\{[\s\S]*\}$/.test(g);
      }
      function s(g) {
        return g === void 0 || typeof g == "function" ? g + "" : JSON.stringify(g);
      }
      function i(g) {
        if (typeof g == "string") try {
          return JSON.parse(g);
        } catch {
          return g;
        }
      }
      function r(g) {
        return {}.toString.call(g) === "[object Function]";
      }
      function a(g) {
        return Object.prototype.toString.call(g) === "[object Array]";
      }
      function l(g) {
        var p = "_Is_Incognit", I = "yes";
        try {
          g || (g = window.localStorage), g.setItem(p, I), g.removeItem(p);
        } catch {
          var E = {};
          E._data = {}, E.setItem = function(k, ye) {
            return E._data[k] = String(ye);
          }, E.getItem = function(k) {
            return E._data.hasOwnProperty(k) ? E._data[k] : void 0;
          }, E.removeItem = function(k) {
            return delete E._data[k];
          }, E.clear = function() {
            return E._data = {};
          }, g = E;
        } finally {
          g.getItem(p) === I && g.removeItem(p);
        }
        return g;
      }
      var u = l();
      function d() {
        if (!(this instanceof d)) return new d();
      }
      d.prototype = { set: function(p, I) {
        if (p && !n(p)) u.setItem(p, s(I));
        else if (n(p)) for (var E in p) this.set(E, p[E]);
        return this;
      }, get: function(p) {
        if (p === void 0) {
          var I = {};
          return this.forEach(function(ys, Es) {
            return I[ys] = Es;
          }), I;
        }
        if (p.charAt(0) === "?") return this.has(p.substr(1));
        var E = arguments;
        if (E.length > 1) {
          for (var P = {}, k = 0, ye = E.length; k < ye; k++) {
            var ms = i(u.getItem(E[k]));
            this.has(E[k]) && (P[E[k]] = ms);
          }
          return P;
        }
        return i(u.getItem(p));
      }, clear: function() {
        return u.clear(), this;
      }, remove: function(p) {
        var I = this.get(p);
        return u.removeItem(p), I;
      }, has: function(p) {
        return {}.hasOwnProperty.call(this.get(), p);
      }, keys: function() {
        var p = [];
        return this.forEach(function(I) {
          p.push(I);
        }), p;
      }, forEach: function(p) {
        for (var I = 0, E = u.length; I < E; I++) {
          var P = u.key(I);
          p(P, this.get(P));
        }
        return this;
      }, search: function(p) {
        for (var I = this.keys(), E = {}, P = 0, k = I.length; P < k; P++) I[P].indexOf(p) > -1 && (E[I[P]] = this.get(I[P]));
        return E;
      }, len: function() {
        return u.length;
      } };
      var h = null;
      function y(g, p) {
        var I = arguments, E = null;
        if (h || (h = d()), I.length === 0) return h.get();
        if (I.length === 1) {
          if (typeof g == "string") return h.get(g);
          if (n(g)) return h.set(g);
        }
        if (I.length === 2 && typeof g == "string") {
          if (!p) return h.remove(g);
          if (p && typeof p == "string") return h.set(g, p);
          p && r(p) && (E = null, E = p(g, h.get(g)), y.set(g, E));
        }
        if (I.length === 2 && a(g) && r(p)) for (var P = 0, k = g.length; P < k; P++) E = p(g[P], h.get(g[P])), y.set(g[P], E);
        return y;
      }
      for (var T in d.prototype) y[T] = d.prototype[T];
      return y;
    });
  })(Fe)), Fe.exports;
}
var Ga = xa();
const ie = $a(Ga), os = (t2) => {
  const e = ["QuotaExceededError", "NS_ERROR_DOM_QUOTA_REACHED"], n = [22, 1014];
  return t2 instanceof DOMException ? e.includes(t2.name) || n.includes(t2.code) : false;
}, ge = (t2 = G, e, n) => {
  let s, i;
  const r = ii(ft, t2);
  let a = "unavailable", l = true, u;
  try {
    switch (t2) {
      case Q:
        return true;
      case B:
        s = e, i = ga;
        break;
      case G:
        s = e ?? globalThis.localStorage, i = fa;
        break;
      case F:
        s = e ?? globalThis.sessionStorage, i = ha;
        break;
      default:
        return false;
    }
    if (s && (s.setItem(i, "true"), s.getItem(i))) return s.removeItem(i), true;
    l = false;
  } catch (d) {
    l = false, u = d, os(d) && (a = "full");
  }
  return l || n?.warn(`${r}${a}.`, u), false;
};
class Fa {
  isSupportAvailable = true;
  isEnabled = true;
  length = 0;
  constructor(e) {
    this.options = La(), this.logger = e;
  }
  configure(e) {
    return this.options = D(this.options, e ?? {}), this.isSupportAvailable = ge(G), this.isEnabled = !!(this.options.enabled && this.isSupportAvailable), this.options;
  }
  setItem(e, n) {
    ie.set(e, n), this.length = ie.len();
  }
  getItem(e) {
    const n = ie.get(e);
    return w(n) ? null : n;
  }
  removeItem(e) {
    ie.remove(e), this.length = ie.len();
  }
  clear() {
    ie.clear(), this.length = 0;
  }
  key(e) {
    return this.keys()[e] ?? null;
  }
  keys() {
    return ie.keys();
  }
}
const Dt = new Fa(te);
class Va {
  isSupportAvailable = true;
  isEnabled = true;
  length = 0;
  constructor(e) {
    this.options = wa(), this.logger = e;
  }
  configure(e) {
    return this.options = D(this.options, e ?? {}), this.isSupportAvailable = ge(F), this.isSupportAvailable && (this.store = globalThis.sessionStorage), this.isEnabled = !!(this.options.enabled && this.isSupportAvailable), this.options;
  }
  setItem(e, n) {
    this.store && (this.store.setItem(e, n), this.length = this.store.length);
  }
  getItem(e) {
    if (!this.store) return null;
    const n = this.store.getItem(e);
    return w(n) ? null : n;
  }
  removeItem(e) {
    this.store && (this.store.removeItem(e), this.length = this.store.length);
  }
  clear() {
    this.store?.clear(), this.length = 0;
  }
  key(e) {
    return this.store?.key(e) ?? null;
  }
  keys() {
    const e = [];
    if (!this.store) return e;
    for (let n = 0; n < this.store.length; n += 1) {
      const s = this.store.key(n);
      s !== null && e.push(s);
    }
    return e;
  }
}
const kt = new Va(te);
class ja {
  isSupportAvailable = true;
  isEnabled = true;
  length = 0;
  constructor(e) {
    this.logger = e;
  }
  configure(e) {
    return this.options || (this.options = ka()), this.options = D(this.options, e ?? {}), this.options.sameDomainCookiesOnly && delete this.options.domain, this.isSupportAvailable = ge(B, this), this.isEnabled = !!(this.options.enabled && this.isSupportAvailable), this.options;
  }
  setItem(e, n) {
    return q(e, n, this.options, this.logger), this.length = Object.keys(q()).length, true;
  }
  getItem(e) {
    const n = q(e);
    return w(n) ? null : n;
  }
  removeItem(e) {
    const n = this.setItem(e, null);
    return this.length = Object.keys(q()).length, n;
  }
  clear() {
  }
  key(e) {
    return this.keys()[e] ?? null;
  }
  keys() {
    return Object.keys(q());
  }
}
const Lt = new ja(te), j = (t2) => {
  switch (t2) {
    case G:
      return Dt;
    case F:
      return kt;
    case Q:
      return Xe;
    case B:
      return Lt;
    default:
      return Xe;
  }
}, Ha = (t2) => {
  const e = Lt.configure(t2);
  o.storage.cookie.value = { maxage: e.maxage, path: e.path, domain: e.domain, samesite: e.samesite, expires: e.expires, secure: e.secure };
}, Ka = (t2) => {
  Dt.configure(t2);
}, Wa = (t2) => {
  Xe.configure(t2);
}, Qa = (t2) => {
  kt.configure(t2);
}, za = (t2 = {}, e = {}, n = {}, s = {}) => {
  Ha(t2), Ka(e), Wa(n), Qa(s);
};
class Xa {
  constructor(e, n, s) {
    this.id = e.id, this.name = e.name, this.isEncrypted = e.isEncrypted ?? false, this.validKeys = e.validKeys ?? {}, this.engine = n, this.noKeyValidation = Object.keys(this.validKeys).length === 0, this.noCompoundKey = e.noCompoundKey, this.originalEngine = this.engine, this.errorHandler = e.errorHandler, this.logger = e.logger, this.pluginsManager = s;
  }
  createValidKey(e) {
    const { name: n, id: s, validKeys: i, noKeyValidation: r, noCompoundKey: a } = this;
    if (r) return a ? e : [n, s, e].join(".");
    let l;
    return Object.values(i).forEach((u) => {
      u === e && (l = a ? e : [n, s, e].join("."));
    }), l;
  }
  swapQueueStoreToInMemoryEngine() {
    const { name: e, id: n, validKeys: s, noCompoundKey: i } = this, r = j(Q);
    Object.keys(s).forEach((a) => {
      const l = this.get(s[a]), u = i ? a : [e, n, a].join(".");
      r.setItem(u, l), this.remove(a);
    }), this.engine = r;
  }
  set(e, n) {
    const s = this.createValidKey(e);
    if (s) try {
      this.engine.setItem(s, this.encrypt(H(n, false, [], this.logger)));
    } catch (i) {
      if (os(i)) this.logger.warn(Ar(`Store ${this.id}`)), this.swapQueueStoreToInMemoryEngine(), this.set(e, n);
      else {
        const r = or(e);
        this.onError(i, r, r);
      }
    }
  }
  get(e) {
    const n = this.createValidKey(e);
    let s;
    try {
      return !n || (s = this.decrypt(this.engine.getItem(n)), K(s) || s === "") ? null : JSON.parse(s);
    } catch (i) {
      const r = o.storage.encryptionPluginName.value;
      if (!r || !o.plugins.failedPlugins.value.includes(r)) {
        const l = ar(e);
        this.onError(i, l, l);
      }
      return null;
    }
  }
  remove(e) {
    const n = this.createValidKey(e);
    n && this.engine.removeItem(n);
  }
  getOriginalEngine() {
    return this.originalEngine;
  }
  decrypt(e) {
    return K(e) ? null : this.crypto(e, "decrypt");
  }
  encrypt(e) {
    return this.crypto(e, "encrypt");
  }
  crypto(e, n) {
    if (!this.isEncrypted || !e || typeof e != "string" || Bs(e) === "") return e;
    const i = `storage.${n}`, r = this.pluginsManager ? this.pluginsManager.invokeSingle(i, e) : e;
    return typeof r > "u" ? e : r ?? "";
  }
  onError(e, n, s) {
    this.errorHandler.onError({ error: e, context: `Store ${this.id}`, customMessage: n, groupingHash: s });
  }
}
const Ya = (t2, e) => {
  let n;
  if (t2.consents.preConsent.value.enabled) switch (t2.consents.preConsent.value.storage?.strategy) {
    case "none":
      n = le;
      break;
    case "session":
      e !== "sessionInfo" && (n = le);
      break;
    case "anonymousId":
      e !== "anonymousId" && (n = le);
      break;
  }
  return n;
};
class qa {
  stores = {};
  isInitialized = false;
  constructor(e, n, s) {
    this.errorHandler = n, this.logger = s, this.pluginsManager = e;
  }
  init() {
    if (this.isInitialized) return;
    const e = o.loadOptions.value, n = { cookieStorageOptions: { samesite: e.sameSiteCookie, secure: e.secureCookie, domain: e.setCookieDomain, sameDomainCookiesOnly: e.sameDomainCookiesOnly }, localStorageOptions: {}, inMemoryStorageOptions: {}, sessionStorageOptions: {} };
    za(Ie(D(n.cookieStorageOptions ?? {}, o.storage.cookie?.value ?? {})), Ie(n.localStorageOptions), Ie(n.inMemoryStorageOptions), Ie(n.sessionStorageOptions)), this.initClientDataStores(), this.isInitialized = true;
  }
  initClientDataStores() {
    this.initializeStorageState(), [Q, G, B, F].forEach((n) => {
      j(n)?.isEnabled && this.setStore({ id: de[n], name: de[n], isEncrypted: true, noCompoundKey: true, type: n, errorHandler: this.errorHandler, logger: this.logger });
    });
  }
  initializeStorageState() {
    let e = o.storage.type.value, n = o.loadOptions.value.storage?.entries;
    const s = o.consents.postConsent.value.storage;
    (A(s?.type) || A(s?.entries)) && (e = s?.type, n = s?.entries);
    let i = true, r = {};
    rs.forEach((a) => {
      const l = a, u = a, d = n?.[l]?.type, y = Ya(o, a) ?? d ?? e ?? mt, T = this.getResolvedStorageTypeForEntry(y, a);
      T !== le && (i = false), r = { ...r, [a]: { type: T, key: ue[u] } };
    }), L(() => {
      o.storage.type.value = e, o.storage.entries.value = r, o.storage.trulyAnonymousTracking.value = i;
    });
  }
  getResolvedStorageTypeForEntry(e, n) {
    let s = e;
    switch (e) {
      case G:
        j(G)?.isEnabled || (s = Q);
        break;
      case F:
        j(F)?.isEnabled || (s = Q);
        break;
      case Q:
      case le:
        break;
      case B:
      default:
        j(B)?.isEnabled ? s = B : j(G)?.isEnabled ? s = G : j(F)?.isEnabled ? s = F : s = Q;
        break;
    }
    return s !== e && this.logger.warn(Rr(Fs, n, e, s)), s;
  }
  setStore(e) {
    const n = j(e.type);
    return this.stores[e.id] = new Xa(e, n, this.pluginsManager), this.stores[e.id];
  }
  getStore(e) {
    return this.stores[e];
  }
}
const Ja = (t2) => R(t2) && R(t2.source) && !K(t2.source.id) && R(t2.source.config) && Array.isArray(t2.source.destinations), Za = (t2) => typeof t2 == "string" && $n.includes(t2), as = (t2) => {
  const e = new URL(t2), { host: n, protocol: s } = e, i = n.split(".");
  let r;
  return i.length > 2 ? r = `${i[i.length - 2]}.${i[i.length - 1]}` : r = n, { topDomain: r, protocol: s };
}, el = (t2) => {
  const { topDomain: e, protocol: n } = as(t2);
  return `${n}//${e}`;
}, tl = (t2, e) => {
  const n = e ? window.location.origin : el(window.location.href), s = t2.startsWith("/") ? t2.substring(1) : t2;
  return `${n}/${s}`;
}, nl = (t2) => {
  const { topDomain: e } = as(window.location.href);
  return e === t2;
}, he = (t2) => t2?.endsWith("/") ? he(t2.substring(0, t2.length - 1)) : t2, St = (t2) => {
  try {
    return new URL(t2).host;
  } catch {
    return null;
  }
}, ls = (t2) => St(t2) ?? "", sl = (t2) => {
  const e = {};
  try {
    const n = new URL(t2), s = "utm_";
    n.searchParams.forEach((i, r) => {
      if (r.startsWith(s)) {
        let a = r.substring(s.length);
        a === "campaign" && (a = "name"), e[a] = i;
      }
    });
  } catch {
  }
  return e;
}, il = (t2) => {
  let e = t2;
  try {
    const n = new URL(t2);
    e = n.origin + n.pathname + n.search;
  } catch {
  }
  return e;
}, rl = (t2) => t2.replace(/\/{2,}/g, "/"), pe = (t2) => {
  if (!O(t2)) return false;
  try {
    return f(globalThis.URL) && new URL(t2), Br.test(t2);
  } catch {
    return false;
  }
}, lt = "none", ct = "immediate", ol = (t2) => t2?.statsCollection?.errors?.enabled === true, al = (t2) => t2?.statsCollection?.metrics?.enabled === true, ll = (t2) => {
  const e = { sendPageEvent: false, trackConsent: false, discardPreConsentEvents: false };
  if (R(t2)) {
    const n = m(t2);
    e.storage = n.storage, ee(n.integrations) && (e.integrations = n.integrations), e.discardPreConsentEvents = n.discardPreConsentEvents === true, e.sendPageEvent = n.sendPageEvent === true, e.trackConsent = n.trackConsent === true, ee(n.consentManagement) && (e.consentManagement = D(n.consentManagement, { enabled: o.consents.enabled.value }));
  }
  return e;
}, cn = (t2) => ee(t2) || Array.isArray(t2), cl = (t2, e) => {
  let { provider: n } = t2;
  const s = n ? yt[n] : void 0;
  return n && !s && (e.error(Wi(V, n, yt)), n = void 0), { provider: n, consentManagerPluginName: s };
}, cs = (t2, e) => {
  let n, s = [], i = [], r = false, a, l = t2?.enabled === true;
  ee(t2) && l && ({ provider: a, consentManagerPluginName: n } = cl(t2, e), cn(t2.allowedConsentIds) && (s = t2.allowedConsentIds, r = true), cn(t2.deniedConsentIds) && (i = t2.deniedConsentIds, r = true));
  const u = { allowedConsentIds: s, deniedConsentIds: i };
  return l = l && !!n, { provider: a, consentManagerPluginName: n, initialized: r, enabled: l, consentsData: u };
}, ul = () => {
  const t2 = document.querySelector("script[data-rsa-write-key]");
  if (t2 && t2.dataset.rsaWriteKey === o.lifecycle.writeKey.value) return t2.src;
  const e = document.getElementsByTagName("script"), n = /(?:^|\/)rsa(\.min)?\.js$/;
  for (const s of e) {
    const i = s.getAttribute("src");
    if (i && n.test(i)) return i;
  }
}, dl = (t2) => {
  o.reporting.isErrorReportingEnabled.value = ol(t2.source.config) && !Xs(), o.reporting.isMetricsReportingEnabled.value = al(t2.source.config);
}, gl = (t2) => {
  const { useServerSideCookies: e, dataServiceEndpoint: n, storage: s, setCookieDomain: i, sameDomainCookiesOnly: r } = o.loadOptions.value;
  let a = s?.cookie, l = false, u;
  if (e) {
    l = e;
    const d = a.domain ?? i, h = A(d) && !nl(Mt(d)) || r, y = tl(n ?? Fr, h);
    if (pe(y)) {
      u = he(y);
      const T = St(window.location.href), g = St(y);
      T !== g && (a = { ...a, samesite: "None", secure: true }), !r && h && g !== Mt(d) && (l = false, t2.warn(fr(V, d, g)));
    } else l = false;
  }
  return { sscEnabled: l, cookieOptions: a, finalDataServiceUrl: u };
}, fl = (t2) => {
  const { storage: e } = o.loadOptions.value;
  let n = e?.type;
  A(n) && !Za(n) && (t2.warn(ur(V, n, mt)), n = mt);
  let s = e?.encryption?.version;
  const i = s && xe[s];
  !w(s) && w(i) ? (t2.warn(dr(V, s, xe, oe)), s = oe) : w(s) && (s = oe);
  const r = e?.migrate, a = r && s === oe;
  r === true && a !== r && t2.warn(gr(V, s, oe));
  const { sscEnabled: l, finalDataServiceUrl: u, cookieOptions: d } = gl(t2);
  L(() => {
    o.storage.type.value = n, o.storage.cookie.value = d, o.serverCookies.isEnabledServerSideCookies.value = l, o.serverCookies.dataServiceUrl.value = u, o.storage.encryptionPluginName.value = xe[s], o.storage.migrate.value = a;
  });
}, hl = (t2) => {
  const { provider: e, consentManagerPluginName: n, initialized: s, enabled: i, consentsData: r } = cs(o.loadOptions.value.consentManagement, t2), a = o.loadOptions.value.preConsent;
  let l = a?.storage?.strategy ?? lt;
  const u = ["none", "session", "anonymousId"];
  A(l) && !u.includes(l) && (l = lt, t2.warn(Nr(V, a?.storage?.strategy, lt)));
  let d = a?.events?.delivery ?? ct;
  const h = ["immediate", "buffer"];
  A(d) && !h.includes(d) && (d = ct, t2.warn(Pr(V, a?.events?.delivery, ct))), L(() => {
    o.consents.activeConsentManagerPluginName.value = n, o.consents.initialized.value = s, o.consents.enabled.value = i, o.consents.data.value = r, o.consents.provider.value = e, o.consents.preConsent.value = { enabled: o.loadOptions.value.preConsent?.enabled === true && s === false && i === true, storage: { strategy: l }, events: { delivery: d } };
  });
}, pl = (t2) => {
  let e = o.consents.resolutionStrategy.value, n;
  R(t2.consentManagementMetadata) && (o.consents.provider.value && (e = t2.consentManagementMetadata.providers.find((s) => s.provider === o.consents.provider.value)?.resolutionStrategy ?? o.consents.resolutionStrategy.value), n = t2.consentManagementMetadata), o.consents.provider.value === "custom" && (e = void 0), L(() => {
    o.consents.metadata.value = m(n), o.consents.resolutionStrategy.value = e;
  });
}, vl = (t2) => {
  if (o.dataPlaneEvents.deliveryEnabled.value) {
    const e = "XhrQueue";
    let n = e;
    o.loadOptions.value.useBeacon && (o.capabilities.isBeaconAvailable.value ? n = "BeaconQueue" : (n = e, t2.warn(mr(V)))), L(() => {
      o.dataPlaneEvents.eventsQueuePluginName.value = n;
    });
  }
}, ml = (t2, e, n, s, i) => {
  const r = new URLSearchParams({ p: On, v: Ne, build: De, writeKey: e, lockIntegrationsVersion: n.toString(), lockPluginsVersion: s.toString() });
  let a = jn, l = r, u = "/sourceConfig/", d = "";
  if (pe(t2)) {
    const h = new URL(t2);
    he(h.pathname).endsWith("/sourceConfig") || (h.pathname = `${he(h.pathname)}/sourceConfig/`), h.pathname = rl(h.pathname), r.forEach((y, T) => {
      h.searchParams.get(T) === null && h.searchParams.set(T, y);
    }), a = h.origin, u = h.pathname, l = h.searchParams, d = h.hash;
  } else i.warn(Or(V, t2));
  return `${a}${u}?${l}${d}`;
}, yl = (t2) => t2.map((e) => ({ id: e.id, displayName: e.destinationDefinition.displayName, enabled: e.enabled, config: e.config, shouldApplyDeviceModeTransformation: e.shouldApplyDeviceModeTransformation ?? false, propagateEventsUntransformedOnError: e.propagateEventsUntransformedOnError ?? false, userFriendlyId: ta(e.destinationDefinition.displayName, e.id), isCustomIntegration: e.destinationDefinition.displayName === jr })), us = (t2, e, n, s, i, r, a) => {
  let l;
  if (r) {
    if (!pe(r)) return a.error(Ki(V, t2, r)), null;
    l = he(r);
  } else if (l = n, o.context.app.value.installType === "cdn") {
    const u = ul();
    u && (l = u.split("/").slice(0, -1).concat(e).join("/"));
  }
  return i && (l = l.replace(new RegExp(`/${Pt}/${De}/${e}$`), `/${s}/${De}/${e}`)), l;
}, El = (t2, e, n, s) => us("integrations", tt, Fn, t2, e, n, s), Sl = (t2, e, n, s) => us("plugins", Gn, Vn, t2, e, n, s);
class Il {
  constructor(e, n, s) {
    this.errorHandler = n, this.logger = s, this.httpClient = e, this.onError = this.onError.bind(this), this.processConfig = this.processConfig.bind(this);
  }
  attachEffects() {
    z(() => {
      this.logger.setMinLogLevel(o.lifecycle.logLevel.value);
    });
  }
  init() {
    const { logLevel: e, configUrl: n, lockIntegrationsVersion: s, lockPluginsVersion: i, destSDKBaseURL: r, pluginsSDKBaseURL: a, integrations: l } = o.loadOptions.value, u = El(Ne, s, r, this.logger);
    if (x(u)) return;
    let d;
    d = Sl(Ne, i, a, this.logger), d !== null && (this.attachEffects(), o.lifecycle.activeDataplaneUrl.value = he(o.lifecycle.dataPlaneUrl.value), fl(this.logger), hl(this.logger), vl(this.logger), L(() => {
      o.lifecycle.integrationsCDNPath.value = u, o.lifecycle.pluginsCDNPath.value = d, e && (o.lifecycle.logLevel.value = e), o.lifecycle.sourceConfigUrl.value = ml(n, o.lifecycle.writeKey.value, s, i, this.logger), o.metrics.metricsServiceUrl.value = `${o.lifecycle.activeDataplaneUrl.value}/${Vr}`, o.nativeDestinations.loadOnlyIntegrations.value = l;
    }), this.getConfig());
  }
  onError(e, n, s) {
    this.errorHandler.onError({ error: e, context: V, customMessage: n, groupingHash: s });
  }
  processConfig(e, n) {
    if (!A(e)) {
      A(n) ? this.onError(n.error, qt) : this.onError(new Error(qt));
      return;
    }
    let s;
    try {
      O(e) ? s = JSON.parse(e) : s = e;
    } catch (r) {
      this.onError(r, Xt);
      return;
    }
    if (!Ja(s)) {
      this.onError(new Error(Xt));
      return;
    }
    if (s.source.enabled === false) {
      this.logger.error(Gi);
      return;
    }
    dl(s);
    const i = s.source.destinations.length > 0 ? yl(s.source.destinations) : [];
    L(() => {
      o.source.value = { config: s.source.config, name: s.source.name, id: s.source.id, workspaceId: s.source.workspaceId }, o.nativeDestinations.configuredDestinations.value = i, o.plugins.pluginsToLoadFromConfig.value = o.loadOptions.value.plugins ?? [], pl(s), o.lifecycle.status.value = "configured";
    });
  }
  getConfig() {
    const e = o.loadOptions.value.getSourceConfig;
    if (e) {
      if (!f(e)) {
        this.logger.error(Hi(V));
        return;
      }
      const n = e();
      n instanceof Promise ? n.then((s) => this.processConfig(s)).catch((s) => {
        this.onError(s, "SourceConfig");
      }) : this.processConfig(n);
    } else this.httpClient.getAsyncData({ url: o.lifecycle.sourceConfigUrl.value, options: { headers: { "Content-Type": void 0 } }, callback: this.processConfig });
  }
}
const bl = () => {
  const t2 = /([A-Z]+[+-]\d+)/.exec((/* @__PURE__ */ new Date()).toString());
  return t2?.[1] ? t2[1] : "NA";
}, ds = (t2 = () => document) => t2()?.referrer || "$direct", Tl = (t2 = () => document) => {
  const n = t2().getElementsByTagName("link");
  let s = "";
  for (let i = 0; n[i]; i += 1) {
    const r = n[i];
    if (r.getAttribute("rel") === "canonical" && !s) {
      s = r.getAttribute("href") ?? "";
      break;
    }
  }
  return s;
}, Al = (t2 = () => globalThis.navigator) => {
  const e = t2();
  if (w(e)) return null;
  let { userAgent: n } = e;
  const { brave: s } = e;
  if (s && Object.getPrototypeOf(s).isBrave) {
    const i = n.match(/(chrome)\/([\w.]+)/i);
    i && (n = `${n} Brave/${i[2]}`);
  }
  return n;
}, Rl = (t2 = () => globalThis.navigator) => {
  const e = t2();
  return w(e) ? null : e.language ?? e.browserLanguage;
}, gs = (t2 = () => globalThis.location, e = () => document) => {
  const n = t2(), s = Tl(e);
  let i = n.pathname;
  const { href: r } = n;
  let a = r;
  const { search: l } = n;
  if (s) try {
    const y = new URL(s);
    y.search === "" ? a = s + l : a = s, i = y.pathname;
  } catch {
  }
  const u = il(a), { title: d } = e(), h = ds(e);
  return { path: i, referrer: h, referring_domain: ls(h), search: l, title: d, url: u, tab_url: r };
}, _l = (t2, e = "none") => {
  e === "none" && t2(void 0), e === "default" && t2(navigator.userAgentData), e === "full" && navigator.userAgentData?.getHighEntropyValues(["architecture", "bitness", "brands", "mobile", "model", "platform", "platformVersion", "uaFullVersion", "fullVersionList", "wow64"]).then((n) => {
    t2(n);
  }).catch(() => {
    t2();
  });
}, Ol = () => {
  const t2 = globalThis.document.createElement("div");
  return t2.setAttribute("data-a-b", "c"), t2.dataset ? t2.dataset.aB === "c" : false;
}, It = { URL: () => !f(globalThis.URL) || !f(globalThis.URLSearchParams), Promise: () => !f(globalThis.Promise), "Number.isNaN": () => !f(globalThis.Number.isNaN), "Number.isInteger": () => !f(globalThis.Number.isInteger), "Array.from": () => !f(globalThis.Array.from), "Array.prototype.find": () => !f(globalThis.Array.prototype.find), "Array.prototype.includes": () => !f(globalThis.Array.prototype.includes), "String.prototype.endsWith": () => !f(globalThis.String.prototype.endsWith), "String.prototype.startsWith": () => !f(globalThis.String.prototype.startsWith), "String.prototype.includes": () => !f(globalThis.String.prototype.includes), "String.prototype.replaceAll": () => !f(globalThis.String.prototype.replaceAll), "String.fromCodePoint": () => !f(globalThis.String.fromCodePoint), "Object.entries": () => !f(globalThis.Object.entries), "Object.values": () => !f(globalThis.Object.values), "Object.assign": () => !f(globalThis.Object.assign), "Object.fromEntries": () => !f(globalThis.Object.fromEntries), "Element.prototype.dataset": () => !Ol(), TextEncoder: () => !f(globalThis.TextEncoder) || !f(globalThis.TextDecoder), requestAnimationFrame: () => !f(globalThis.requestAnimationFrame) || !f(globalThis.cancelAnimationFrame), CustomEvent: () => !f(globalThis.CustomEvent), "navigator.sendBeacon": () => !f(globalThis.navigator.sendBeacon), ArrayBuffer: () => !f(globalThis.Uint8Array), Set: () => !f(globalThis.Set), atob: () => !f(globalThis.atob) }, Cl = () => {
  const t2 = Object.keys(It);
  let e = false;
  for (let n = 0; n < t2.length; n++) {
    const s = It[t2[n]];
    if (f(s) && s()) {
      e = true;
      break;
    }
  }
  return e;
}, Nl = "https://polyfill-fastly.io/v3/polyfill.min.js", Pl = `${Nl}?version=3.111.0&features=${Object.keys(It).join("%2C")}`, Dl = 10 * 1e3, un = "rudderstackPolyfill", kl = () => !K(globalThis.crypto) && f(globalThis.crypto.getRandomValues), dn = () => !K(globalThis.navigator.userAgentData), Ll = () => !K(globalThis.navigator.sendBeacon) && f(globalThis.navigator.sendBeacon), gn = () => {
  let t2 = { density: 0, width: 0, height: 0, innerWidth: 0, innerHeight: 0 };
  return t2 = { width: globalThis.screen.width, height: globalThis.screen.height, density: globalThis.devicePixelRatio, innerWidth: globalThis.innerWidth, innerHeight: globalThis.innerHeight }, t2;
};
class wl {
  constructor(e, n, s) {
    this.httpClient = e, this.errorHandler = n, this.logger = s, this.externalSrcLoader = new Pn(this.logger), this.onError = this.onError.bind(this), this.onReady = this.onReady.bind(this);
  }
  init() {
    this.prepareBrowserCapabilities(), this.attachWindowListeners();
  }
  detectBrowserCapabilities() {
    L(() => {
      o.capabilities.storage.isCookieStorageAvailable.value = ge(B, j(B), this.logger), o.capabilities.storage.isLocalStorageAvailable.value = ge(G, void 0, this.logger), o.capabilities.storage.isSessionStorageAvailable.value = ge(F, void 0, this.logger), o.capabilities.isBeaconAvailable.value = Ll(), o.capabilities.isUaCHAvailable.value = dn(), o.capabilities.isCryptoAvailable.value = kl(), o.capabilities.isOnline.value = globalThis.navigator.onLine, o.context.userAgent.value = Al(), o.context.locale.value = Rl(), o.context.screen.value = gn(), o.context.timezone.value = bl(), dn() && _l((e) => {
        o.context["ua-ch"].value = e;
      }, o.loadOptions.value.uaChTrackLevel);
    }), z(() => {
      o.loadOptions.value.sendAdblockPage === true && o.lifecycle.sourceConfigUrl.value !== void 0 && Xn(this.httpClient);
    });
  }
  prepareBrowserCapabilities() {
    o.capabilities.isLegacyDOM.value = Cl();
    const e = o.loadOptions.value.polyfillURL;
    let n = Pl;
    if (fe(e) && (pe(e) ? n = e : this.logger.warn(Lr(ft, e))), o.loadOptions.value.polyfillIfRequired && o.capabilities.isLegacyDOM.value && pe(n)) {
      const i = n !== o.loadOptions.value.polyfillURL;
      if (i) {
        const r = `RS_polyfillCallback_${o.lifecycle.writeKey.value}`, a = () => {
          this.onReady(), delete globalThis[r];
        };
        globalThis[r] = a, n = `${n}&callback=${r}`;
      }
      this.externalSrcLoader.loadJSFile({ url: n, id: un, async: true, timeout: Dl, callback: (r) => {
        r ? i || this.onReady() : this.onError(new Error(Cr(un, n)));
      } });
    } else this.onReady();
  }
  attachWindowListeners() {
    globalThis.addEventListener("offline", () => {
      o.capabilities.isOnline.value = false;
    }), globalThis.addEventListener("online", () => {
      o.capabilities.isOnline.value = true;
    }), globalThis.addEventListener("resize", Ii(() => {
      o.context.screen.value = gn();
    }, this));
  }
  onReady() {
    this.detectBrowserCapabilities(), o.lifecycle.status.value = "browserCapabilitiesReady";
  }
  onError(e, n) {
    this.errorHandler.onError({ error: e, context: ft, groupingHash: n });
  }
}
const Ul = "web", Ml = ["integrations", "anonymousId", "originalTimestamp"], $l = ["library", "consentManagement", "userAgent", "ua-ch", "screen"], ut = ["id", "anonymous_id", "user_id", "sent_at", "timestamp", "received_at", "original_timestamp", "event", "event_text", "channel", "context_ip", "context_request_ip", "context_passed_ip", "group_id", "previous_id"], Ve = "CustomContext", Bl = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]), xl = Function.prototype.toString.call(Object), Gl = (t2) => {
  if (!R(t2)) return false;
  const e = Object.getPrototypeOf(t2);
  if (e === null) return true;
  const n = Object.prototype.hasOwnProperty.call(e, "constructor") ? e.constructor : void 0;
  return typeof n == "function" && n.prototype === e && Function.prototype.toString.call(n) === xl;
}, wt = (t2, e = /* @__PURE__ */ new Set()) => {
  if (!R(t2) && !Array.isArray(t2)) return false;
  const n = t2;
  return e.has(n) ? false : (e.add(n), Object.keys(n).some((s) => Bl.has(s) || wt(n[s], e)));
}, fs = (t2, e) => {
  const n = {};
  return Object.keys(t2).forEach((s) => {
    if ($l.includes(s)) {
      e.warn(pr(Ve, s));
      return;
    }
    Object.defineProperty(n, s, { configurable: true, enumerable: true, value: t2[s] === t2 ? n : t2[s], writable: true });
  }), n;
}, hs = (t2, e) => {
  try {
    if (!Gl(t2)) {
      e.warn(Be(Ve));
      return;
    }
    const n = fs(t2, e);
    if (wt(n)) {
      e.warn(Be(Ve));
      return;
    }
    const s = S(n, e);
    return m(s);
  } catch {
    e.warn(Be(Ve));
    return;
  }
};
class Fl {
  constructor(e, n) {
    this.state = e, this.logger = n;
  }
  set(e) {
    const n = hs(e, this.logger);
    if (!n) return;
    const s = D(m(this.state.value), n);
    this.state.value = Ce(s);
  }
  get() {
    return m(this.state.value);
  }
  clear() {
    this.state.value = {};
  }
}
const ps = (t2) => typeof t2 == "number" && !Number.isNaN(t2), Vl = (t2, e) => e.toString().length >= t2, Ye = (t2) => ps(t2) && t2 >= 0 && Number.isInteger(t2), fn = 10, vs = (t2) => {
  const { cutOff: e } = t2, n = Date.now();
  return !!(e?.enabled && e.expiresAt && n > e.expiresAt);
}, hn = (t2) => !t2.expiresAt || Date.now() > t2.expiresAt || vs(t2), jl = () => Date.now(), Hl = (t2, e) => !t2 || !Ye(t2) || !Vl(fn, t2) ? (e.warn(Tr(re, t2, fn)), false) : true, Kl = (t2) => {
  if (t2?.enabled) return t2.expiresAt ?? (Ye(t2.duration) ? Date.now() + t2.duration : void 0);
}, Wl = (t2) => {
  const { timeout: e, cutOff: n } = t2, s = Date.now();
  return { id: s, expiresAt: s + e, timeout: e, autoTrack: true, ...n && { cutOff: n } };
}, Ql = (t2, e) => ({ id: Hl(t2, e) ? t2 : jl(), sessionStart: void 0, manualTrack: true }), Te = (t2) => t2 === B || t2 === G || t2 === F || t2 === Q, bt = () => qe(), zl = (t2) => {
  if (Ls(t2)) {
    const { entries: e, ...n } = ot;
    return { ...n, entries: { ...e, anonymousId: t2 } };
  }
  return R(t2) && R(t2.entries) ? D(ot, t2) : { ...ot };
}, Xl = (t2) => {
  const e = gs(), n = {};
  return Object.keys(e).forEach((s) => {
    n[s] = t2?.[s] || e[s];
  }), n.initial_referrer = t2?.initial_referrer || o.session.initialReferrer.value, n.initial_referring_domain = t2?.initial_referring_domain || o.session.initialReferringDomain.value, n;
}, Yl = (t2, e) => {
  const n = e?.page || {}, s = t2, i = gs();
  return Object.keys(i).forEach((r) => {
    w(s[r]) && (s[r] = n[r] || i[r]);
  }), w(s.initial_referrer) && (s.initial_referrer = n.initial_referrer || o.session.initialReferrer.value), w(s.initial_referring_domain) && (s.initial_referring_domain = n.initial_referring_domain || o.session.initialReferringDomain.value), s;
}, dt = (t2, e, n) => {
  R(t2) && Object.keys(t2).forEach((s) => {
    (ut.includes(s) || ut.includes(s.toLowerCase())) && n.warn(hr(ht, s, e, ut));
  });
}, ql = (t2, e) => {
  const { properties: n, traits: s, context: i } = t2, { traits: r } = i;
  dt(n, "properties", e), dt(s, "traits", e), dt(r, "context.traits", e);
}, Jl = (t2, e) => {
  e.anonymousId && O(e.anonymousId) && (t2.anonymousId = e.anonymousId), ee(e.integrations) && (t2.integrations = e.integrations), e.originalTimestamp && O(e.originalTimestamp) && (t2.originalTimestamp = e.originalTimestamp);
}, Zl = (t2, e, n) => {
  let s = t2;
  const i = (r) => {
    const a = fs(r, n);
    if (wt(a)) {
      n.warn(Be(ht));
      return;
    }
    s = D(s, a);
  };
  return Object.keys(e).forEach((r) => {
    Ml.includes(r) || (r !== "context" ? i({ [r]: e[r] }) : !w(e[r]) && R(e[r]) ? i(e[r]) : n.warn(vr(ht)));
  }), s;
}, ec = (t2, e, n) => {
  R(e) && (Jl(t2, e), t2.context = Zl(t2.context, e, n));
}, tc = (t2) => {
  let e;
  return o.loadOptions.value.useGlobalIntegrationsConfigInEvents ? e = o.consents.postConsent.value.integrations ?? o.nativeDestinations.loadOnlyIntegrations.value : t2 ? e = t2 : e = xn, m(e);
}, Se = (t2, e, n, s, i = {}) => {
  const r = { channel: Ul, context: { traits: m(o.session.userTraits.value), sessionId: o.session.sessionInfo.value.id || void 0, sessionStart: o.session.sessionInfo.value.sessionStart || void 0, ...o.consents.enabled.value && { consentManagement: { deniedConsentIds: m(o.consents.data.value.deniedConsentIds), allowedConsentIds: m(o.consents.data.value.allowedConsentIds), provider: o.consents.provider.value, resolutionStrategy: o.consents.resolutionStrategy.value } }, "ua-ch": o.context["ua-ch"].value, app: o.context.app.value, library: o.context.library.value, userAgent: o.context.userAgent.value, os: o.context.os.value, locale: o.context.locale.value, screen: o.context.screen.value, campaign: sl(globalThis.location.href), page: Xl(n), timezone: o.context.timezone.value, ...o.autoTrack.enabled.value && { autoTrack: { ...o.autoTrack.pageLifecycle.enabled.value && { page: { pageViewId: o.autoTrack.pageLifecycle.pageViewId.value } } } } }, originalTimestamp: Js(), messageId: qe(), userId: t2.userId || o.session.userId.value };
  Te(o.storage.entries.value.anonymousId?.type) ? r.anonymousId = o.session.anonymousId.value : r.anonymousId = bt(), o.storage.trulyAnonymousTracking.value && (r.context.trulyAnonymousTracking = true), t2.type === "identify" && (r.context.traits = o.storage.entries.value.userTraits?.type !== le ? m(o.session.userTraits.value) : t2.context.traits), t2.type === "group" && ((t2.groupId || o.session.groupId.value) && (r.groupId = t2.groupId || o.session.groupId.value), (t2.traits || o.session.groupTraits.value) && (r.traits = o.storage.entries.value.groupTraits?.type !== le ? m(o.session.groupTraits.value) : t2.traits));
  const a = D(t2, r), l = D(a, { context: i });
  return l.event === void 0 && (l.event = null), l.properties === void 0 && (l.properties = null), ec(l, e, s), ql(l, s), l.integrations = tc(l.integrations), l;
};
class nc {
  constructor(e) {
    this.logger = e;
  }
  generatePageEvent(e, n, s, i, r = {}) {
    let a = s ?? {};
    return a = Yl(a, i), Se({ properties: a, name: n, category: e, type: "page" }, i, a, this.logger, r);
  }
  generateTrackEvent(e, n, s, i = {}) {
    return Se({ properties: n, event: e, type: "track" }, s, void 0, this.logger, i);
  }
  generateIdentifyEvent(e, n, s, i = {}) {
    return Se({ userId: e, type: "identify", context: { traits: n } }, s, void 0, this.logger, i);
  }
  generateAliasEvent(e, n, s, i = {}) {
    const a = Se({ previousId: n, type: "alias" }, s, void 0, this.logger, i);
    return a.userId = e ?? a.userId, a;
  }
  generateGroupEvent(e, n, s, i = {}) {
    const r = { type: "group" };
    return e && (r.groupId = e), n && (r.traits = n), Se(r, s, void 0, this.logger, i);
  }
  create(e, n = {}) {
    let s;
    const { type: i, name: r, properties: a, options: l, category: u, userId: d, traits: h, to: y, from: T, groupId: g } = e;
    switch (i) {
      case "page":
        s = this.generatePageEvent(u, r, a, l, n);
        break;
      case "track":
        s = this.generateTrackEvent(r, a, l, n);
        break;
      case "identify":
        s = this.generateIdentifyEvent(d, h, l, n);
        break;
      case "alias":
        s = this.generateAliasEvent(y, T, l, n);
        break;
      case "group":
      default:
        s = this.generateGroupEvent(g, h, l, n);
        break;
    }
    return s;
  }
}
class sc {
  constructor(e, n, s, i) {
    this.eventRepository = e, this.userSessionManager = n, this.errorHandler = s, this.logger = i, this.eventFactory = new nc(this.logger);
  }
  init() {
    this.eventRepository.init();
  }
  resume() {
    this.eventRepository.resume();
  }
  addEvent(e, n) {
    this.userSessionManager.refreshSession();
    const s = this.eventFactory.create(e, n);
    this.eventRepository.enqueue(s, e.callback);
  }
}
class ic {
  constructor(e, n, s, i, r) {
    this.storeManager = n, this.pluginsManager = e, this.logger = r, this.errorHandler = i, this.httpClient = s, this.onError = this.onError.bind(this), this.serverSideCookieDebounceFuncs = {}, this.serverSideCookiesRequestInProgress = {};
  }
  init() {
    this.syncStorageDataToState(), this.registerEffects();
  }
  syncStorageDataToState() {
    this.migrateStorageIfNeeded(), this.migrateDataFromPreviousStorage(), this.setUserId(this.getUserId()), this.setUserTraits(this.getUserTraits()), this.setGroupId(this.getGroupId()), this.setGroupTraits(this.getGroupTraits());
    const { externalAnonymousIdCookieName: e, anonymousIdOptions: n } = o.loadOptions.value;
    let s;
    fe(e) && typeof e == "string" && (s = this.getExternalAnonymousIdByCookieName(e)), this.setAnonymousId(s ?? this.getAnonymousId(n)), this.setAuthToken(this.getAuthToken()), this.setInitialReferrerInfo(), this.configureSessionTracking();
  }
  configureSessionTracking() {
    let e;
    if (this.isPersistenceEnabledForStorageEntry("sessionInfo")) {
      const n = this.getConfiguredSessionTrackingInfo(), s = this.getSessionInfo() ?? b.sessionInfo;
      e = { autoTrack: n.autoTrack && s.manualTrack !== true, timeout: n.timeout, manualTrack: s.manualTrack, expiresAt: s.expiresAt, id: s.id, sessionStart: s.sessionStart }, !e.autoTrack && e.manualTrack !== true ? e = b.sessionInfo : n.cutOff?.enabled === true && (e.cutOff = { enabled: true, duration: n.cutOff.duration, expiresAt: s.cutOff?.expiresAt });
    } else e = b.sessionInfo;
    o.session.sessionInfo.value = e, o.session.sessionInfo.value.autoTrack && this.startOrRenewAutoTracking(o.session.sessionInfo.value);
  }
  setInitialReferrerInfo() {
    const e = this.getInitialReferrer(), n = this.getInitialReferringDomain();
    if (e && n) this.setInitialReferrer(e), this.setInitialReferringDomain(n);
    else {
      const s = e || ds();
      this.setInitialReferrer(s), this.setInitialReferringDomain(ls(s));
    }
  }
  isPersistenceEnabledForStorageEntry(e) {
    return Te(o.storage.entries.value[e]?.type);
  }
  migrateDataFromPreviousStorage() {
    const e = o.storage.entries.value, n = [B, G, F];
    Object.keys(e).forEach((s) => {
      const i = s, r = e[i]?.type, a = this.storeManager?.getStore(de[r]);
      a && n.forEach((l) => {
        const u = this.storeManager?.getStore(de[l]);
        if (u && l !== r) {
          const d = u.get(ue[i]);
          ks(d) && a.set(ue[i], d), u.remove(ue[i]);
        }
      });
    });
  }
  migrateStorageIfNeeded(e, n) {
    if (!o.storage.migrate.value) return;
    let s = e ?? [];
    s.length === 0 && [ns, ss, is].forEach((a) => {
      const l = this.storeManager?.getStore(a);
      l && s.push(l);
    }), (n ?? Object.keys(ue)).forEach((r) => {
      const a = ue[r];
      s.forEach((l) => {
        const u = this.pluginsManager?.invokeSingle("storage.migrate", a, l.engine, this.errorHandler, this.logger);
        K(u) || l.set(a, u);
      });
    });
  }
  getConfiguredSessionTrackingInfo() {
    let e = o.loadOptions.value.sessions.autoTrack !== false;
    if (!e) return { autoTrack: e };
    let n;
    const s = o.loadOptions.value.sessions?.timeout;
    Ye(s) ? n = s : (this.logger.warn(yr(re, s, pt)), n = pt), n === 0 && (this.logger.warn(Ir(re)), e = false), n > 0 && n < Wt && this.logger.warn(br(re, n, Wt));
    const i = this.getCutOffInfo(n);
    return { timeout: n, autoTrack: e, cutOff: i };
  }
  getCutOffInfo(e) {
    const n = o.loadOptions.value.sessions.cutOff;
    let s, i = false;
    return n.enabled === true && (s = n.duration, i = true, Ye(s) ? s < e && (this.logger.warn(Sr(re, s, e)), i = false) : (this.logger.warn(Er(re, s, Kt)), s = Kt)), { enabled: i, duration: s };
  }
  onError(e, n, s) {
    this.errorHandler.onError({ error: e, context: re, customMessage: n, groupingHash: s });
  }
  getEncryptedCookieData(e, n) {
    const s = [];
    return e.forEach((i) => {
      const r = n?.encrypt(H(i.value, false, [], this.logger));
      fe(r) && s.push({ name: i.name, value: r });
    }), s;
  }
  makeRequestToSetCookie(e, n) {
    this.httpClient?.getAsyncData({ url: o.serverCookies.dataServiceUrl.value, options: { method: "POST", data: H({ reqType: "setCookies", workspaceId: o.source.value?.workspaceId, data: { options: { maxAge: o.storage.cookie.value?.maxage, path: o.storage.cookie.value?.path, domain: o.storage.cookie.value?.domain, sameSite: o.storage.cookie.value?.samesite, secure: o.storage.cookie.value?.secure, expires: o.storage.cookie.value?.expires }, cookies: e } }), sendRawData: true, withCredentials: true }, isRawResponse: true, callback: n });
  }
  setServerSideCookies(e, n, s) {
    const i = Object.keys(e), r = () => i.map((d) => ({ name: e[d].name, value: o.session[d].value })), a = {};
    i.forEach((d) => {
      a[e[d].name] = s?.get(e[d].name);
    });
    const l = () => {
      i.forEach((d) => {
        this.serverSideCookiesRequestInProgress[d] = false;
      });
    }, u = () => {
      r().forEach((d) => {
        n && n(d.name, d.value);
      });
    };
    try {
      const d = {};
      i.forEach((y) => {
        d[e[y].name] = o.session[y].value;
      });
      const h = this.getEncryptedCookieData(r(), s);
      h.length > 0 ? this.makeRequestToSetCookie(h, (y, T) => {
        l(), T?.xhr?.status === 200 ? r().forEach((g) => {
          const p = a[g.name], I = s?.get(g.name);
          H(d[g.name], false, []) !== H(I, false, []) && (x(p) && x(I) && this.logger.error(cr(g.name)), n && n(g.name, g.value));
        }) : (this.logger.error(lr(T?.xhr?.status)), u());
      }) : (u(), l());
    } catch (d) {
      this.onError(d, Jt, Jt), u(), l();
    }
  }
  syncValueToStorage(e) {
    const n = o.storage.entries.value, s = n[e]?.type;
    if (Te(s)) {
      const i = this.storeManager.getStore(de[s]), r = n[e]?.key, a = o.session[e].value;
      a && (O(a) || ee(a)) ? o.serverCookies.isEnabledServerSideCookies.value && s === B ? (this.serverSideCookiesRequestInProgress[e] = true, this.serverSideCookieDebounceFuncs[e] && globalThis.clearTimeout(this.serverSideCookieDebounceFuncs[e]), this.serverSideCookieDebounceFuncs[e] = globalThis.setTimeout(() => {
        const l = { [e]: { name: r } };
        this.setServerSideCookies(l, (u, d) => {
          i?.set(u, d);
        }, i);
      }, Wr)) : i?.set(r, a) : i?.remove(r);
    }
  }
  registerEffects() {
    rs.forEach((e) => {
      z(() => {
        this.syncValueToStorage(e);
      });
    });
  }
  setAnonymousId(e, n) {
    let s = e;
    (!O(e) || !s) && (s = void 0), this.isPersistenceEnabledForStorageEntry("anonymousId") ? (!s && n && (s = this.pluginsManager?.invokeSingle("userSession.anonymousIdGoogleLinker", n)), s = s || bt()) : s = b.anonymousId, o.session.anonymousId.value = s;
  }
  getAnonymousId(e) {
    const n = o.storage.entries.value.anonymousId?.type;
    if (Te(n)) {
      let s = o.session.anonymousId.value;
      (!s || s === b.anonymousId) && (s = this.getEntryValue("anonymousId")), !s && e && (s = this.pluginsManager?.invokeSingle("storage.getAnonymousId", j, e)), o.session.anonymousId.value = s || bt();
    }
    return o.session.anonymousId.value;
  }
  getEntryValue(e) {
    const n = o.storage.entries.value, s = n[e]?.type;
    if (Te(s)) {
      const i = this.storeManager?.getStore(de[s]);
      this.migrateStorageIfNeeded([i], [e]);
      const r = n[e]?.key;
      return i?.get(r) ?? null;
    }
    return null;
  }
  getExternalAnonymousIdByCookieName(e) {
    const n = j(B);
    return n?.isEnabled ? n.getItem(e) ?? null : null;
  }
  getUserSessionValue(e) {
    return this.serverSideCookiesRequestInProgress[e] ? o.session[e].value : this.getEntryValue(e);
  }
  getUserId() {
    return this.getUserSessionValue("userId");
  }
  getUserTraits() {
    return this.getUserSessionValue("userTraits");
  }
  getGroupId() {
    return this.getUserSessionValue("groupId");
  }
  getGroupTraits() {
    return this.getUserSessionValue("groupTraits");
  }
  getInitialReferrer() {
    return this.getUserSessionValue("initialReferrer");
  }
  getInitialReferringDomain() {
    return this.getUserSessionValue("initialReferringDomain");
  }
  getSessionInfo() {
    return this.getUserSessionValue("sessionInfo");
  }
  getAuthToken() {
    return this.getUserSessionValue("authToken");
  }
  getSessionId() {
    const e = this.getSessionInfo() ?? b.sessionInfo;
    return e.autoTrack && !hn(e) || e.manualTrack ? e.id ?? null : null;
  }
  refreshSession() {
    let e = this.getSessionInfo() ?? b.sessionInfo;
    (e.autoTrack || e.manualTrack) && (e.autoTrack && (this.startOrRenewAutoTracking(e), e = o.session.sessionInfo.value), e.sessionStart === void 0 ? e = { ...e, sessionStart: true } : e.sessionStart && (e = { ...e, sessionStart: false })), o.session.sessionInfo.value = e, o.lifecycle.status.value !== "readyExecuted" && this.syncValueToStorage("sessionInfo");
  }
  resetAndStartNewSession() {
    const e = o.session, { manualTrack: n, autoTrack: s, timeout: i, cutOff: r } = e.sessionInfo.value;
    if (s) {
      const a = { ...b.sessionInfo, timeout: i };
      r && (a.cutOff = { enabled: r.enabled, duration: r.duration }), e.sessionInfo.value = a, this.startOrRenewAutoTracking(e.sessionInfo.value);
    } else n && this.startManualTrackingInternal();
  }
  reset(e) {
    const { session: n } = o, s = zl(e);
    L(() => {
      Object.keys(b).forEach((i) => {
        const r = i;
        if (s.entries[r] === true) switch (i) {
          case "anonymousId":
            this.setAnonymousId();
            break;
          case "sessionInfo":
            this.resetAndStartNewSession();
            break;
          default:
            n[r].value = b[r];
            break;
        }
      });
    });
  }
  setUserId(e) {
    o.session.userId.value = this.isPersistenceEnabledForStorageEntry("userId") && e ? e : b.userId;
  }
  setUserTraits(e) {
    o.session.userTraits.value = this.isPersistenceEnabledForStorageEntry("userTraits") && R(e) ? D(o.session.userTraits.value ?? b.userTraits, e) : b.userTraits;
  }
  setGroupId(e) {
    o.session.groupId.value = this.isPersistenceEnabledForStorageEntry("groupId") && e ? e : b.groupId;
  }
  setGroupTraits(e) {
    o.session.groupTraits.value = this.isPersistenceEnabledForStorageEntry("groupTraits") && R(e) ? D(o.session.groupTraits.value ?? b.groupTraits, e) : b.groupTraits;
  }
  setInitialReferrer(e) {
    o.session.initialReferrer.value = this.isPersistenceEnabledForStorageEntry("initialReferrer") && e ? e : b.initialReferrer;
  }
  setInitialReferringDomain(e) {
    o.session.initialReferringDomain.value = this.isPersistenceEnabledForStorageEntry("initialReferringDomain") && e ? e : b.initialReferringDomain;
  }
  startOrRenewAutoTracking(e) {
    let n = e;
    if (hn(e)) n = Wl(e);
    else {
      const s = Date.now(), i = e.timeout;
      n.expiresAt = s + i;
    }
    if (vs(n) && (n.cutOff.expiresAt = void 0), n.cutOff) {
      const s = Kl(n.cutOff);
      n.cutOff.expiresAt = s;
    }
    o.session.sessionInfo.value = n;
  }
  start(e) {
    o.session.sessionInfo.value = Ql(e, this.logger);
  }
  startManualTrackingInternal() {
    this.start(Date.now());
  }
  end() {
    o.session.sessionInfo.value = b.sessionInfo;
  }
  setAuthToken(e) {
    o.session.authToken.value = this.isPersistenceEnabledForStorageEntry("authToken") && e ? e : b.authToken;
  }
}
const rc = ["BeaconQueue", "CustomConsentManager", "DeviceModeDestinations", "DeviceModeTransformation", "ExternalAnonymousId", "GoogleLinker", "IubendaConsentManager", "KetchConsentManager", "NativeDestinationQueue", "OneTrustConsentManager", "StorageEncryption", "StorageEncryptionLegacy", "StorageMigrator", "XhrQueue"], oc = rc, ac = (t2, e) => {
  const n = m(e);
  return O(n.setCookieDomain) || (n.setCookieDomain = void 0), ["Strict", "Lax", "None"].includes(n.sameSiteCookie) || (n.sameSiteCookie = void 0), n.secureCookie = W(n.secureCookie, t2.secureCookie), n.sameDomainCookiesOnly = W(n.sameDomainCookiesOnly, t2.sameDomainCookiesOnly), ["none", "default", "full"].includes(n.uaChTrackLevel) || (n.uaChTrackLevel = void 0), n.integrations = X(n.integrations), Array.isArray(n.plugins) || (n.plugins = oc), n.useGlobalIntegrationsConfigInEvents = W(n.useGlobalIntegrationsConfigInEvents, t2.useGlobalIntegrationsConfigInEvents), n.bufferDataPlaneEventsUntilReady = W(n.bufferDataPlaneEventsUntilReady, t2.bufferDataPlaneEventsUntilReady), n.sendAdblockPage = W(n.sendAdblockPage, t2.sendAdblockPage), n.useServerSideCookies = W(n.useServerSideCookies, t2.useServerSideCookies), O(n.dataServiceEndpoint) || (n.dataServiceEndpoint = void 0), n.sendAdblockPageOptions = X(n.sendAdblockPageOptions), n.loadIntegration = W(n.loadIntegration, t2.loadIntegration), ee(n.storage) ? (n.storage.migrate = W(n.storage.migrate, t2.storage?.migrate), n.storage.cookie = X(n.storage.cookie), n.storage.encryption = X(n.storage.encryption), n.storage = Ce(n.storage)) : n.storage = void 0, n.destinationsQueueOptions = X(n.destinationsQueueOptions), n.queueOptions = X(n.queueOptions), n.lockIntegrationsVersion = W(n.lockIntegrationsVersion, t2.lockIntegrationsVersion), n.lockPluginsVersion = W(n.lockPluginsVersion, t2.lockPluginsVersion), ps(n.dataPlaneEventsBufferTimeout) || (n.dataPlaneEventsBufferTimeout = void 0), n.beaconQueueOptions = X(n.beaconQueueOptions), n.preConsent = X(n.preConsent), n.sourceConfigurationOverride = X(n.sourceConfigurationOverride), D(t2, Ce(n));
}, pn = "dataplaneEventsQueue", vn = "destinationsEventsQueue", lc = "transformEvent", cc = (t2, e) => Object.keys(t2).filter((n) => t2[n] !== true || !e[n]).reduce((n, s) => {
  const i = m(n);
  return i[s] = t2[s], i;
}, {}), uc = (t2, e) => {
  const n = m(t2), s = e.nativeDestinations.integrationsConfig.value, i = cc(t2.integrations, s);
  return n.integrations = D(s, i), n;
}, dc = (t2) => t2.consents.preConsent.value.enabled && t2.consents.preConsent.value.events?.delivery === "buffer", je = (t2, e, n, s) => {
  if (A(t2)) if (f(t2)) try {
    t2(...e);
  } catch (i) {
    s.error(_r(n), i);
  }
  else s.error(Bn(n));
};
class gc {
  constructor(e, n, s, i, r) {
    this.pluginsManager = e, this.errorHandler = i, this.httpClient = s, this.logger = r, this.storeManager = n;
  }
  init() {
    this.dataplaneEventsQueue = this.pluginsManager.invokeSingle(`${pn}.init`, o, this.httpClient, this.storeManager, this.errorHandler, this.logger), this.dmtEventsQueue = this.pluginsManager.invokeSingle(`${lc}.init`, o, this.pluginsManager, this.httpClient, this.storeManager, this.errorHandler, this.logger), this.destinationsEventsQueue = this.pluginsManager.invokeSingle(`${vn}.init`, o, this.pluginsManager, this.storeManager, this.dmtEventsQueue, this.errorHandler, this.logger), z(() => {
      o.nativeDestinations.clientDestinationsReady.value === true && (this.destinationsEventsQueue?.start(), this.dmtEventsQueue?.start());
    });
    const e = dc(o);
    let n;
    z(() => {
      const s = o.loadOptions.value.bufferDataPlaneEventsUntilReady === true && o.nativeDestinations.clientDestinationsReady.value === false;
      (o.nativeDestinations.activeDestinations.value.some((r) => ea(r)) === false || s === false) && !e && this.dataplaneEventsQueue?.scheduleTimeoutActive !== true && (globalThis.clearTimeout(n), this.dataplaneEventsQueue?.start());
    }), o.loadOptions.value.bufferDataPlaneEventsUntilReady === true && (n = globalThis.setTimeout(() => {
      this.dataplaneEventsQueue?.scheduleTimeoutActive !== true && this.dataplaneEventsQueue?.start();
    }, o.loadOptions.value.dataPlaneEventsBufferTimeout));
  }
  resume() {
    this.dataplaneEventsQueue?.scheduleTimeoutActive !== true && (o.consents.postConsent.value.discardPreConsentEvents && (this.dataplaneEventsQueue?.clear(), this.destinationsEventsQueue?.clear()), this.dataplaneEventsQueue?.start());
  }
  enqueue(e, n) {
    const s = uc(e, o);
    this.pluginsManager.invokeSingle(`${pn}.enqueue`, o, this.dataplaneEventsQueue, s, this.errorHandler, this.logger);
    const i = m(e);
    this.pluginsManager.invokeSingle(`${vn}.enqueue`, o, this.destinationsEventsQueue, i, this.errorHandler, this.logger);
    const r = `${e.type.charAt(0).toUpperCase()}${e.type.slice(1)}${Ot}`;
    je(n, [s], r, this.logger);
  }
}
const mn = (t2) => {
  const e = new CustomEvent(t2, { detail: { analyticsInstance: globalThis.rudderanalytics }, bubbles: true, cancelable: true, composed: true });
  globalThis.document.dispatchEvent(e);
}, fc = (t2) => O(t2) && t2.trim().length > 0, hc = (t2) => pe(t2);
class pc {
  constructor() {
    this.preloadBuffer = new Ui(), this.initialized = false, this.errorHandler = Jn, this.logger = te, this.customContextStore = new Fl(o.customContext, this.logger), this.externalSrcLoader = new Pn(this.logger), this.httpClient = zn, this.httpClient.init(this.errorHandler), this.capabilitiesManager = new wl(this.httpClient, this.errorHandler, this.logger);
  }
  load(e, n, s = {}) {
    if (o.lifecycle.status.value) return;
    if (!fc(e)) {
      this.logger.error(tr(Le, e));
      return;
    }
    if (!hc(n)) {
      this.logger.error(nr(Le, n));
      return;
    }
    const { context: i, ...r } = s, a = S(r);
    i !== void 0 && this.customContextStore.set(i), L(() => {
      o.lifecycle.writeKey.value = m(e), o.lifecycle.dataPlaneUrl.value = m(n), o.loadOptions.value = ac(o.loadOptions.value, a), o.lifecycle.status.value = "mounted";
    }), this.logger.setMinLogLevel(o.loadOptions.value.logLevel ?? Mn), Pe("state", o, e), this.startLifecycle();
  }
  setCustomContext(e) {
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, ["setCustomContext", e]];
      return;
    }
    this.customContextStore.set(e);
  }
  getCustomContext() {
    return this.customContextStore.get();
  }
  clearCustomContext() {
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, ["clearCustomContext"]];
      return;
    }
    this.customContextStore.clear();
  }
  startLifecycle() {
    z(() => {
      try {
        switch (o.lifecycle.status.value) {
          case "mounted":
            this.onMounted();
            break;
          case "browserCapabilitiesReady":
            this.onBrowserCapabilitiesReady();
            break;
          case "configured":
            this.onConfigured();
            break;
          case "pluginsLoading":
            break;
          case "pluginsReady":
            this.onPluginsReady();
            break;
          case "initialized":
            this.onInitialized();
            break;
          case "loaded":
            this.onLoaded();
            break;
          case "destinationsLoading":
            break;
          case "destinationsReady":
            this.onDestinationsReady();
            break;
          case "ready":
            this.onReady();
            break;
          case "readyExecuted":
          default:
            break;
        }
      } catch (e) {
        const n = "Failed to load the SDK";
        this.errorHandler.onError({ error: e, context: Le, customMessage: n, groupingHash: n });
      }
    });
  }
  onBrowserCapabilitiesReady() {
    Ri(this), this.prepareInternalServices(), this.loadConfig();
  }
  onLoaded() {
    this.processBufferedEvents(), o.consents.preConsent.value.enabled === true ? o.lifecycle.status.value = "ready" : this.loadDestinations();
  }
  onMounted() {
    this.capabilitiesManager.init();
  }
  enqueuePreloadBufferEvents(e) {
    Array.isArray(e) && e.forEach((n) => this.preloadBuffer.enqueue(m(n)));
  }
  processDataInPreloadBuffer() {
    for (; this.preloadBuffer.size() > 0; ) {
      const e = this.preloadBuffer.dequeue();
      e && _i([...e], this);
    }
  }
  prepareInternalServices() {
    this.pluginsManager = new da(Jo, this.errorHandler, this.logger), this.storeManager = new qa(this.pluginsManager, this.errorHandler, this.logger), this.configManager = new Il(this.httpClient, this.errorHandler, this.logger), this.userSessionManager = new ic(this.pluginsManager, this.storeManager, this.httpClient, this.errorHandler, this.logger), this.eventRepository = new gc(this.pluginsManager, this.storeManager, this.httpClient, this.errorHandler, this.logger), this.eventManager = new sc(this.eventRepository, this.userSessionManager, this.errorHandler, this.logger);
  }
  loadConfig() {
    o.lifecycle.writeKey.value && this.httpClient.setAuthHeader(o.lifecycle.writeKey.value), this.configManager?.init();
  }
  onPluginsReady() {
    this.storeManager?.init(), this.userSessionManager?.init(), o.consents.enabled.value && !o.consents.initialized.value && (this.pluginsManager?.invokeSingle("consentManager.init", o, this.logger), o.consents.preConsent.value.enabled === false && this.pluginsManager?.invokeSingle("consentManager.updateConsentsInfo", o, this.storeManager, this.logger)), this.eventManager?.init(), o.lifecycle.status.value = "initialized";
  }
  onConfigured() {
    this.pluginsManager?.init();
  }
  onInitialized() {
    this.processDataInPreloadBuffer(), L(() => {
      o.lifecycle.loaded.value = true, o.lifecycle.status.value = "loaded";
    }), this.initialized = true;
    const e = o.loadOptions.value.onLoaded;
    je(e, [globalThis.rudderanalytics], Vs, this.logger), mn("RSA_Initialised");
  }
  onReady() {
    o.lifecycle.status.value = "readyExecuted", o.eventBuffer.readyCallbacksArray.value.forEach((e) => {
      je(e, [], it, this.logger);
    }), mn("RSA_Ready");
  }
  processBufferedEvents() {
    let e = o.eventBuffer.toBeProcessedArray.value;
    for (; e.length > 0; ) {
      const n = e.shift();
      o.eventBuffer.toBeProcessedArray.value = e, n && this.processBufferedEvent(n), e = o.eventBuffer.toBeProcessedArray.value;
    }
  }
  processBufferedEvent(e) {
    switch (e[0]) {
      case "setCustomContext":
        this.setCustomContext(e[1]);
        break;
      case "clearCustomContext":
        this.clearCustomContext();
        break;
      case "ready":
        this.ready(e[1], true);
        break;
      case "page":
        this.page(e[1], true, e[2]);
        break;
      case "track":
        this.track(e[1], true, e[2]);
        break;
      case "identify":
        this.identify(e[1], true, e[2]);
        break;
      case "alias":
        this.alias(e[1], true, e[2]);
        break;
      case "group":
        this.group(e[1], true, e[2]);
        break;
      case "reset":
        this.reset(e[1], true);
        break;
      case "setAnonymousId":
        this.setAnonymousId(e[1], e[2], true);
        break;
      case "startSession":
        this.startSession(e[1], true);
        break;
      case "endSession":
        this.endSession(true);
        break;
      case "consent":
        this.consent(e[1], true);
        break;
      case "addCustomIntegration":
        this.addCustomIntegration(e[1], e[2], true);
        break;
      default:
        return e;
    }
  }
  getInvocationContext(e) {
    return e === void 0 ? this.customContextStore.get() : hs(e, this.logger) ?? {};
  }
  loadDestinations() {
    if (o.lifecycle.status.value === "destinationsLoading" || o.nativeDestinations.clientDestinationsReady.value === true) return;
    this.pluginsManager?.invokeSingle("nativeDestinations.setActiveDestinations", o, this.pluginsManager, this.errorHandler, this.logger);
    const e = o.nativeDestinations.activeDestinations.value.length;
    if (e === 0) {
      L(() => {
        o.nativeDestinations.clientDestinationsReady.value = true, o.lifecycle.status.value = "destinationsReady";
      });
      return;
    }
    o.lifecycle.status.value = "destinationsLoading", this.pluginsManager?.invokeSingle("nativeDestinations.load", o, this.externalSrcLoader, this.errorHandler, this.logger), z(() => {
      o.nativeDestinations.initializedDestinations.value.length + o.nativeDestinations.failedDestinations.value.length === e && L(() => {
        o.lifecycle.status.value = "destinationsReady", o.nativeDestinations.clientDestinationsReady.value = true;
      });
    });
  }
  onDestinationsReady() {
    o.lifecycle.status.value !== "ready" && L(() => {
      o.lifecycle.status.value = "ready";
    });
  }
  ready(e, n = false) {
    const s = "ready";
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, [s, e]];
      return;
    }
    if (this.errorHandler.leaveBreadcrumb(`New ${s} invocation`), !f(e)) {
      this.logger.error(Bn(it));
      return;
    }
    o.lifecycle.status.value === "readyExecuted" ? je(e, [], it, this.logger) : o.eventBuffer.readyCallbacksArray.value = [...o.eventBuffer.readyCallbacksArray.value, e];
  }
  page(e, n = false, s) {
    const i = "page";
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, [i, e]];
      return;
    }
    const r = this.getInvocationContext(s);
    this.errorHandler.leaveBreadcrumb(`New ${i} event`), o.metrics.triggered.value += 1, this.eventManager?.addEvent({ type: "page", category: e.category, name: e.name, properties: e.properties, options: e.options, callback: e.callback }, r), o.capabilities.isAdBlocked.value === true && e.category !== Vt && this.page(Ke(Vt, di, { path: gi }, o.loadOptions.value.sendAdblockPageOptions), n, r);
  }
  track(e, n = false, s) {
    const i = "track";
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, [i, e]];
      return;
    }
    const r = this.getInvocationContext(s);
    this.errorHandler.leaveBreadcrumb(`New ${i} event - ${e.name}`), o.metrics.triggered.value += 1, this.eventManager?.addEvent({ type: i, name: e.name || void 0, properties: e.properties, options: e.options, callback: e.callback }, r);
  }
  identify(e, n = false, s) {
    const i = "identify";
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, [i, e]];
      return;
    }
    const r = this.getInvocationContext(s);
    this.errorHandler.leaveBreadcrumb(`New ${i} event`), o.metrics.triggered.value += 1, !!(e.userId && o.session.userId.value && e.userId !== o.session.userId.value) && this.reset(), x(e.userId) || this.userSessionManager?.setUserId(e.userId), this.userSessionManager?.setUserTraits(e.traits), this.eventManager?.addEvent({ type: i, userId: e.userId, traits: e.traits, options: e.options, callback: e.callback }, r);
  }
  alias(e, n = false, s) {
    const i = "alias";
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, [i, e]];
      return;
    }
    const r = this.getInvocationContext(s);
    this.errorHandler.leaveBreadcrumb(`New ${i} event`), o.metrics.triggered.value += 1;
    const a = e.from ?? (this.getUserId() || this.userSessionManager?.getAnonymousId());
    this.eventManager?.addEvent({ type: i, to: e.to, from: a, options: e.options, callback: e.callback }, r);
  }
  group(e, n = false, s) {
    const i = "group";
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, [i, e]];
      return;
    }
    const r = this.getInvocationContext(s);
    this.errorHandler.leaveBreadcrumb(`New ${i} event`), o.metrics.triggered.value += 1, x(e.groupId) || this.userSessionManager?.setGroupId(e.groupId), this.userSessionManager?.setGroupTraits(e.traits), this.eventManager?.addEvent({ type: i, groupId: e.groupId, traits: e.traits, options: e.options, callback: e.callback }, r);
  }
  reset(e, n = false) {
    const s = "reset";
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, [s, e]];
      return;
    }
    this.errorHandler.leaveBreadcrumb(`New ${s} invocation`), this.userSessionManager?.reset(e);
  }
  getAnonymousId(e) {
    return this.userSessionManager?.getAnonymousId(e);
  }
  setAnonymousId(e, n, s = false) {
    const i = "setAnonymousId";
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, [i, e, n]];
      return;
    }
    this.errorHandler.leaveBreadcrumb(`New ${i} invocation`), this.userSessionManager?.setAnonymousId(e, n);
  }
  getUserId() {
    return o.session.userId.value;
  }
  getUserTraits() {
    return o.session.userTraits.value;
  }
  getGroupId() {
    return o.session.groupId.value;
  }
  getGroupTraits() {
    return o.session.groupTraits.value;
  }
  startSession(e, n = false) {
    const s = "startSession";
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, [s, e]];
      return;
    }
    this.errorHandler.leaveBreadcrumb(`New ${s} invocation`), this.userSessionManager?.start(e);
  }
  endSession(e = false) {
    const n = "endSession";
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, [n]];
      return;
    }
    this.errorHandler.leaveBreadcrumb(`New ${n} invocation`), this.userSessionManager?.end();
  }
  getSessionId() {
    return this.userSessionManager?.getSessionId() ?? null;
  }
  consent(e, n = false) {
    const s = "consent";
    if (!o.lifecycle.loaded.value) {
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, [s, e]];
      return;
    }
    this.errorHandler.leaveBreadcrumb("New consent invocation"), L(() => {
      o.consents.preConsent.value = { ...o.consents.preConsent.value, enabled: false }, o.consents.postConsent.value = ll(e);
      const { initialized: i, consentsData: r } = cs(o.consents.postConsent.value.consentManagement, this.logger);
      o.consents.initialized.value = i, o.consents.data.value = r;
    }), o.consents.enabled.value && !o.consents.initialized.value && this.pluginsManager?.invokeSingle("consentManager.updateConsentsInfo", o, this.storeManager, this.logger), this.storeManager?.initializeStorageState(), this.userSessionManager?.syncStorageDataToState(), this.eventManager?.resume(), this.loadDestinations(), this.sendTrackingEvents(n);
  }
  sendTrackingEvents(e) {
    if (o.consents.postConsent.value.trackConsent) {
      const n = _t(fi);
      e ? o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, ["track", n, this.customContextStore.get()]] : this.track(n);
    }
    if (o.consents.postConsent.value.sendPageEvent) {
      const n = Ke();
      e ? o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, ["page", n, this.customContextStore.get()]] : this.page(n);
    }
  }
  setAuthToken(e) {
    this.userSessionManager?.setAuthToken(e);
  }
  addCustomIntegration(e, n, s = false) {
    const i = "addCustomIntegration";
    if (s) this.errorHandler.leaveBreadcrumb(`New ${i} invocation`), this.pluginsManager?.invokeSingle("nativeDestinations.addCustomIntegration", e, n, o, this.logger);
    else {
      if (o.lifecycle.loaded.value) {
        this.logger.error($r(Le, e));
        return;
      }
      o.eventBuffer.toBeProcessedArray.value = [...o.eventBuffer.toBeProcessedArray.value, [i, e, n]];
    }
  }
}
class Ae {
  static globalSingleton = null;
  analyticsInstances = {};
  defaultAnalyticsKey = "";
  logger = te;
  constructor() {
    try {
      if (Ae.globalSingleton) return Ae.globalSingleton;
      Ae.initializeGlobalResources(), this.setDefaultInstanceKey = this.setDefaultInstanceKey.bind(this), this.getAnalyticsInstance = this.getAnalyticsInstance.bind(this), this.load = this.load.bind(this), this.ready = this.ready.bind(this), this.triggerBufferedLoadEvent = this.triggerBufferedLoadEvent.bind(this), this.page = this.page.bind(this), this.track = this.track.bind(this), this.identify = this.identify.bind(this), this.alias = this.alias.bind(this), this.group = this.group.bind(this), this.reset = this.reset.bind(this), this.getAnonymousId = this.getAnonymousId.bind(this), this.setAnonymousId = this.setAnonymousId.bind(this), this.getUserId = this.getUserId.bind(this), this.getUserTraits = this.getUserTraits.bind(this), this.getGroupId = this.getGroupId.bind(this), this.getGroupTraits = this.getGroupTraits.bind(this), this.setCustomContext = this.setCustomContext.bind(this), this.getCustomContext = this.getCustomContext.bind(this), this.clearCustomContext = this.clearCustomContext.bind(this), this.startSession = this.startSession.bind(this), this.endSession = this.endSession.bind(this), this.getSessionId = this.getSessionId.bind(this), this.setAuthToken = this.setAuthToken.bind(this), this.consent = this.consent.bind(this), this.addCustomIntegration = this.addCustomIntegration.bind(this), this.createSafeAnalyticsInstance(), Ae.globalSingleton = this, o.autoTrack.pageLifecycle.pageViewId.value = qe(), o.autoTrack.pageLifecycle.pageLoadedTimestamp.value = Date.now(), this.triggerBufferedLoadEvent(), globalThis.rudderanalytics = this;
    } catch (e) {
      _(e);
    }
  }
  createSafeAnalyticsInstance() {
    o.lifecycle.safeAnalyticsInstance.value = { page: this.page.bind(this), track: this.track.bind(this), identify: this.identify.bind(this), alias: this.alias.bind(this), group: this.group.bind(this), getAnonymousId: this.getAnonymousId.bind(this), getUserId: this.getUserId.bind(this), getUserTraits: this.getUserTraits.bind(this), getGroupId: this.getGroupId.bind(this), getGroupTraits: this.getGroupTraits.bind(this), getSessionId: this.getSessionId.bind(this) };
  }
  static initializeGlobalResources() {
    Jn.init(), Lt.configure(), Dt.configure(), kt.configure(), Xe.configure();
  }
  setDefaultInstanceKey(e) {
    O(e) && e && (this.defaultAnalyticsKey = e);
  }
  getAnalyticsInstance(e) {
    try {
      let n = e;
      return (!O(n) || !n) && (n = this.defaultAnalyticsKey), !!this.analyticsInstances[n] || (this.analyticsInstances[n] = new pc()), this.analyticsInstances[n];
    } catch (n) {
      _(n);
      return;
    }
  }
  load(e, n, s) {
    try {
      if (this.analyticsInstances[e]) return;
      this.setDefaultInstanceKey(e), this.trackPageLifecycleEvents(s);
      const i = Nn(Re);
      Ai(i), Pe(Re, m(i)), this.getAnalyticsInstance(e)?.load(e, n, s);
    } catch (i) {
      _(i);
    }
  }
  trackPageLifecycleEvents(e) {
    const { autoTrack: n, useBeacon: s } = e ?? {}, { enabled: i = false, options: r = {}, pageLifecycle: a } = n ?? {}, { events: l = [st.UNLOADED], enabled: u = i, options: d = r } = a ?? {};
    o.autoTrack.pageLifecycle.enabled.value = u, o.autoTrack.enabled.value = i || u, u && this.setupPageUnloadTracking(l, s, d);
  }
  setupPageUnloadTracking(e, n, s) {
    (e.length === 0 || e.includes(st.UNLOADED)) && (n === true ? qs((i) => {
      if (i === false && o.lifecycle.loaded.value) {
        const r = Date.now(), a = r - o.autoTrack.pageLifecycle.pageLoadedTimestamp.value;
        this.track(st.UNLOADED, { timeOnPage: a }, { ...s, originalTimestamp: Tn(new Date(r)) });
      }
    }, true) : this.logger.warn(wr(Hs)));
  }
  triggerBufferedLoadEvent() {
    const e = Array.isArray(globalThis.rudderanalytics) ? globalThis.rudderanalytics : [], n = Ti(e);
    Pe(Re, m([...e])), n.length > 0 && (n.shift(), this.load.apply(null, n));
  }
  ready(e) {
    try {
      this.getAnalyticsInstance()?.ready(S(e));
    } catch (n) {
      _(n);
    }
  }
  page(e, n, s, i, r) {
    try {
      this.getAnalyticsInstance()?.page(Ke(S(e), S(n), S(s), S(i), S(r)));
    } catch (a) {
      _(a);
    }
  }
  track(e, n, s, i) {
    try {
      this.getAnalyticsInstance()?.track(_t(S(e), S(n), S(s), S(i)));
    } catch (r) {
      _(r);
    }
  }
  identify(e, n, s, i) {
    try {
      this.getAnalyticsInstance()?.identify(Sn(S(e), S(n), S(s), S(i)));
    } catch (r) {
      _(r);
    }
  }
  alias(e, n, s, i) {
    try {
      this.getAnalyticsInstance()?.alias(In(S(e), S(n), S(s), S(i)));
    } catch (r) {
      _(r);
    }
  }
  group(e, n, s, i) {
    try {
      this.getAnalyticsInstance()?.group(bn(S(e), S(n), S(s), S(i)));
    } catch (r) {
      _(r);
    }
  }
  reset(e) {
    try {
      this.getAnalyticsInstance()?.reset(S(e));
    } catch (n) {
      _(n);
    }
  }
  getAnonymousId(e) {
    try {
      return this.getAnalyticsInstance()?.getAnonymousId(S(e));
    } catch (n) {
      _(n);
      return;
    }
  }
  setAnonymousId(e, n) {
    try {
      this.getAnalyticsInstance()?.setAnonymousId(S(e), S(n));
    } catch (s) {
      _(s);
    }
  }
  getUserId() {
    try {
      return this.getAnalyticsInstance()?.getUserId();
    } catch (e) {
      _(e);
      return;
    }
  }
  getUserTraits() {
    try {
      return this.getAnalyticsInstance()?.getUserTraits();
    } catch (e) {
      _(e);
      return;
    }
  }
  getGroupId() {
    try {
      return this.getAnalyticsInstance()?.getGroupId();
    } catch (e) {
      _(e);
      return;
    }
  }
  getGroupTraits() {
    try {
      return this.getAnalyticsInstance()?.getGroupTraits();
    } catch (e) {
      _(e);
      return;
    }
  }
  setCustomContext(e) {
    try {
      this.getAnalyticsInstance()?.setCustomContext(e);
    } catch (n) {
      _(n);
    }
  }
  getCustomContext() {
    try {
      return this.getAnalyticsInstance()?.getCustomContext() ?? {};
    } catch (e) {
      return _(e), {};
    }
  }
  clearCustomContext() {
    try {
      this.getAnalyticsInstance()?.clearCustomContext();
    } catch (e) {
      _(e);
    }
  }
  startSession(e) {
    try {
      this.getAnalyticsInstance()?.startSession(S(e));
    } catch (n) {
      _(n);
    }
  }
  endSession() {
    try {
      this.getAnalyticsInstance()?.endSession();
    } catch (e) {
      _(e);
    }
  }
  getSessionId() {
    try {
      return this.getAnalyticsInstance()?.getSessionId();
    } catch (e) {
      _(e);
      return;
    }
  }
  setAuthToken(e) {
    try {
      this.getAnalyticsInstance()?.setAuthToken(S(e));
    } catch (n) {
      _(n);
    }
  }
  consent(e) {
    try {
      this.getAnalyticsInstance()?.consent(S(e));
    } catch (n) {
      _(n);
    }
  }
  addCustomIntegration(e, n) {
    try {
      this.getAnalyticsInstance()?.addCustomIntegration(S(e), S(n));
    } catch (s) {
      _(s);
    }
  }
}
export { Ae as RudderAnalytics };
