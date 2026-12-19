import { g as Qn } from "./utils.B3KshGJL.js";
function wt(e2) {
  if (e2) throw e2;
}
var Me = Object.prototype.hasOwnProperty, Jt = Object.prototype.toString, St = Object.defineProperty, Ct = Object.getOwnPropertyDescriptor, It = function(n) {
  return typeof Array.isArray == "function" ? Array.isArray(n) : Jt.call(n) === "[object Array]";
}, Et = function(n) {
  if (!n || Jt.call(n) !== "[object Object]") return false;
  var t = Me.call(n, "constructor"), r = n.constructor && n.constructor.prototype && Me.call(n.constructor.prototype, "isPrototypeOf");
  if (n.constructor && !t && !r) return false;
  var u;
  for (u in n) ;
  return typeof u > "u" || Me.call(n, u);
}, zt = function(n, t) {
  St && t.name === "__proto__" ? St(n, t.name, { enumerable: true, configurable: true, value: t.newValue, writable: true }) : n[t.name] = t.newValue;
}, At = function(n, t) {
  if (t === "__proto__") if (Me.call(n, t)) {
    if (Ct) return Ct(n, t).value;
  } else return;
  return n[t];
}, Yn = function e() {
  var n, t, r, u, l, i, o = arguments[0], a = 1, s = arguments.length, f = false;
  for (typeof o == "boolean" && (f = o, o = arguments[1] || {}, a = 2), (o == null || typeof o != "object" && typeof o != "function") && (o = {}); a < s; ++a) if (n = arguments[a], n != null) for (t in n) r = At(o, t), u = At(n, t), o !== u && (f && u && (Et(u) || (l = It(u))) ? (l ? (l = false, i = r && It(r) ? r : []) : i = r && Et(r) ? r : {}, zt(o, { name: t, newValue: e(f, i, u) })) : typeof u < "u" && zt(o, { name: t, newValue: u }));
  return o;
};
const ve = Qn(Yn);
function Ro() {
}
function Mo() {
}
function nt(e2) {
  if (typeof e2 != "object" || e2 === null) return false;
  const n = Object.getPrototypeOf(e2);
  return (n === null || n === Object.prototype || Object.getPrototypeOf(n) === null) && !(Symbol.toStringTag in e2) && !(Symbol.iterator in e2);
}
function Gn() {
  const e2 = [], n = { run: t, use: r };
  return n;
  function t(...u) {
    let l = -1;
    const i = u.pop();
    if (typeof i != "function") throw new TypeError("Expected function as last argument, not " + i);
    o(null, ...u);
    function o(a, ...s) {
      const f = e2[++l];
      let c = -1;
      if (a) {
        i(a);
        return;
      }
      for (; ++c < u.length; ) (s[c] === null || s[c] === void 0) && (s[c] = u[c]);
      u = s, f ? Zn(f, o)(...s) : i(null, ...s);
    }
  }
  function r(u) {
    if (typeof u != "function") throw new TypeError("Expected `middelware` to be a function, not " + u);
    return e2.push(u), n;
  }
}
function Zn(e2, n) {
  let t;
  return r;
  function r(...i) {
    const o = e2.length > i.length;
    let a;
    o && i.push(u);
    try {
      a = e2.apply(this, i);
    } catch (s) {
      const f = s;
      if (o && t) throw f;
      return u(f);
    }
    o || (a && a.then && typeof a.then == "function" ? a.then(l, u) : a instanceof Error ? u(a) : l(a));
  }
  function u(i, ...o) {
    t || (t = true, n(i, ...o));
  }
  function l(i) {
    u(null, i);
  }
}
function Ae(e2) {
  return !e2 || typeof e2 != "object" ? "" : "position" in e2 || "type" in e2 ? Tt(e2.position) : "start" in e2 || "end" in e2 ? Tt(e2) : "line" in e2 || "column" in e2 ? rt(e2) : "";
}
function rt(e2) {
  return Ft(e2 && e2.line) + ":" + Ft(e2 && e2.column);
}
function Tt(e2) {
  return rt(e2 && e2.start) + "-" + rt(e2 && e2.end);
}
function Ft(e2) {
  return e2 && typeof e2 == "number" ? e2 : 1;
}
class G extends Error {
  constructor(n, t, r) {
    super(), typeof t == "string" && (r = t, t = void 0);
    let u = "", l = {}, i = false;
    if (t && ("line" in t && "column" in t ? l = { place: t } : "start" in t && "end" in t ? l = { place: t } : "type" in t ? l = { ancestors: [t], place: t.position } : l = { ...t }), typeof n == "string" ? u = n : !l.cause && n && (i = true, u = n.message, l.cause = n), !l.ruleId && !l.source && typeof r == "string") {
      const a = r.indexOf(":");
      a === -1 ? l.ruleId = r : (l.source = r.slice(0, a), l.ruleId = r.slice(a + 1));
    }
    if (!l.place && l.ancestors && l.ancestors) {
      const a = l.ancestors[l.ancestors.length - 1];
      a && (l.place = a.position);
    }
    const o = l.place && "start" in l.place ? l.place.start : l.place;
    this.ancestors = l.ancestors || void 0, this.cause = l.cause || void 0, this.column = o ? o.column : void 0, this.fatal = void 0, this.file = "", this.message = u, this.line = o ? o.line : void 0, this.name = Ae(l.place) || "1:1", this.place = l.place || void 0, this.reason = this.message, this.ruleId = l.ruleId || void 0, this.source = l.source || void 0, this.stack = i && l.cause && typeof l.cause.stack == "string" ? l.cause.stack : "", this.actual = void 0, this.expected = void 0, this.note = void 0, this.url = void 0;
  }
}
G.prototype.file = "";
G.prototype.name = "";
G.prototype.reason = "";
G.prototype.message = "";
G.prototype.stack = "";
G.prototype.column = void 0;
G.prototype.line = void 0;
G.prototype.ancestors = void 0;
G.prototype.cause = void 0;
G.prototype.fatal = void 0;
G.prototype.place = void 0;
G.prototype.ruleId = void 0;
G.prototype.source = void 0;
const ie = { basename: Jn, dirname: Kn, extname: Xn, join: er, sep: "/" };
function Jn(e2, n) {
  if (n !== void 0 && typeof n != "string") throw new TypeError('"ext" argument must be a string');
  Le(e2);
  let t = 0, r = -1, u = e2.length, l;
  if (n === void 0 || n.length === 0 || n.length > e2.length) {
    for (; u--; ) if (e2.codePointAt(u) === 47) {
      if (l) {
        t = u + 1;
        break;
      }
    } else r < 0 && (l = true, r = u + 1);
    return r < 0 ? "" : e2.slice(t, r);
  }
  if (n === e2) return "";
  let i = -1, o = n.length - 1;
  for (; u--; ) if (e2.codePointAt(u) === 47) {
    if (l) {
      t = u + 1;
      break;
    }
  } else i < 0 && (l = true, i = u + 1), o > -1 && (e2.codePointAt(u) === n.codePointAt(o--) ? o < 0 && (r = u) : (o = -1, r = i));
  return t === r ? r = i : r < 0 && (r = e2.length), e2.slice(t, r);
}
function Kn(e2) {
  if (Le(e2), e2.length === 0) return ".";
  let n = -1, t = e2.length, r;
  for (; --t; ) if (e2.codePointAt(t) === 47) {
    if (r) {
      n = t;
      break;
    }
  } else r || (r = true);
  return n < 0 ? e2.codePointAt(0) === 47 ? "/" : "." : n === 1 && e2.codePointAt(0) === 47 ? "//" : e2.slice(0, n);
}
function Xn(e2) {
  Le(e2);
  let n = e2.length, t = -1, r = 0, u = -1, l = 0, i;
  for (; n--; ) {
    const o = e2.codePointAt(n);
    if (o === 47) {
      if (i) {
        r = n + 1;
        break;
      }
      continue;
    }
    t < 0 && (i = true, t = n + 1), o === 46 ? u < 0 ? u = n : l !== 1 && (l = 1) : u > -1 && (l = -1);
  }
  return u < 0 || t < 0 || l === 0 || l === 1 && u === t - 1 && u === r + 1 ? "" : e2.slice(u, t);
}
function er(...e2) {
  let n = -1, t;
  for (; ++n < e2.length; ) Le(e2[n]), e2[n] && (t = t === void 0 ? e2[n] : t + "/" + e2[n]);
  return t === void 0 ? "." : tr(t);
}
function tr(e2) {
  Le(e2);
  const n = e2.codePointAt(0) === 47;
  let t = nr(e2, !n);
  return t.length === 0 && !n && (t = "."), t.length > 0 && e2.codePointAt(e2.length - 1) === 47 && (t += "/"), n ? "/" + t : t;
}
function nr(e2, n) {
  let t = "", r = 0, u = -1, l = 0, i = -1, o, a;
  for (; ++i <= e2.length; ) {
    if (i < e2.length) o = e2.codePointAt(i);
    else {
      if (o === 47) break;
      o = 47;
    }
    if (o === 47) {
      if (!(u === i - 1 || l === 1)) if (u !== i - 1 && l === 2) {
        if (t.length < 2 || r !== 2 || t.codePointAt(t.length - 1) !== 46 || t.codePointAt(t.length - 2) !== 46) {
          if (t.length > 2) {
            if (a = t.lastIndexOf("/"), a !== t.length - 1) {
              a < 0 ? (t = "", r = 0) : (t = t.slice(0, a), r = t.length - 1 - t.lastIndexOf("/")), u = i, l = 0;
              continue;
            }
          } else if (t.length > 0) {
            t = "", r = 0, u = i, l = 0;
            continue;
          }
        }
        n && (t = t.length > 0 ? t + "/.." : "..", r = 2);
      } else t.length > 0 ? t += "/" + e2.slice(u + 1, i) : t = e2.slice(u + 1, i), r = i - u - 1;
      u = i, l = 0;
    } else o === 46 && l > -1 ? l++ : l = -1;
  }
  return t;
}
function Le(e2) {
  if (typeof e2 != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(e2));
}
const rr = { cwd: ir };
function ir() {
  return "/";
}
function it(e2) {
  return !!(e2 !== null && typeof e2 == "object" && "href" in e2 && e2.href && "protocol" in e2 && e2.protocol && e2.auth === void 0);
}
function ur(e2) {
  if (typeof e2 == "string") e2 = new URL(e2);
  else if (!it(e2)) {
    const n = new TypeError('The "path" argument must be of type string or an instance of URL. Received `' + e2 + "`");
    throw n.code = "ERR_INVALID_ARG_TYPE", n;
  }
  if (e2.protocol !== "file:") {
    const n = new TypeError("The URL must be of scheme file");
    throw n.code = "ERR_INVALID_URL_SCHEME", n;
  }
  return lr(e2);
}
function lr(e2) {
  if (e2.hostname !== "") {
    const r = new TypeError('File URL host must be "localhost" or empty on darwin');
    throw r.code = "ERR_INVALID_FILE_URL_HOST", r;
  }
  const n = e2.pathname;
  let t = -1;
  for (; ++t < n.length; ) if (n.codePointAt(t) === 37 && n.codePointAt(t + 1) === 50) {
    const r = n.codePointAt(t + 2);
    if (r === 70 || r === 102) {
      const u = new TypeError("File URL path must not include encoded / characters");
      throw u.code = "ERR_INVALID_FILE_URL_PATH", u;
    }
  }
  return decodeURIComponent(n);
}
const $e = ["history", "path", "basename", "stem", "extname", "dirname"];
class or {
  constructor(n) {
    let t;
    n ? it(n) ? t = { path: n } : typeof n == "string" || ar(n) ? t = { value: n } : t = n : t = {}, this.cwd = "cwd" in t ? "" : rr.cwd(), this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
    let r = -1;
    for (; ++r < $e.length; ) {
      const l = $e[r];
      l in t && t[l] !== void 0 && t[l] !== null && (this[l] = l === "history" ? [...t[l]] : t[l]);
    }
    let u;
    for (u in t) $e.includes(u) || (this[u] = t[u]);
  }
  get basename() {
    return typeof this.path == "string" ? ie.basename(this.path) : void 0;
  }
  set basename(n) {
    We(n, "basename"), Ue(n, "basename"), this.path = ie.join(this.dirname || "", n);
  }
  get dirname() {
    return typeof this.path == "string" ? ie.dirname(this.path) : void 0;
  }
  set dirname(n) {
    Lt(this.basename, "dirname"), this.path = ie.join(n || "", this.basename);
  }
  get extname() {
    return typeof this.path == "string" ? ie.extname(this.path) : void 0;
  }
  set extname(n) {
    if (Ue(n, "extname"), Lt(this.dirname, "extname"), n) {
      if (n.codePointAt(0) !== 46) throw new Error("`extname` must start with `.`");
      if (n.includes(".", 1)) throw new Error("`extname` cannot contain multiple dots");
    }
    this.path = ie.join(this.dirname, this.stem + (n || ""));
  }
  get path() {
    return this.history[this.history.length - 1];
  }
  set path(n) {
    it(n) && (n = ur(n)), We(n, "path"), this.path !== n && this.history.push(n);
  }
  get stem() {
    return typeof this.path == "string" ? ie.basename(this.path, this.extname) : void 0;
  }
  set stem(n) {
    We(n, "stem"), Ue(n, "stem"), this.path = ie.join(this.dirname || "", n + (this.extname || ""));
  }
  fail(n, t, r) {
    const u = this.message(n, t, r);
    throw u.fatal = true, u;
  }
  info(n, t, r) {
    const u = this.message(n, t, r);
    return u.fatal = void 0, u;
  }
  message(n, t, r) {
    const u = new G(n, t, r);
    return this.path && (u.name = this.path + ":" + u.name, u.file = this.path), u.fatal = false, this.messages.push(u), u;
  }
  toString(n) {
    return this.value === void 0 ? "" : typeof this.value == "string" ? this.value : new TextDecoder(n || void 0).decode(this.value);
  }
}
function Ue(e2, n) {
  if (e2 && e2.includes(ie.sep)) throw new Error("`" + n + "` cannot be a path: did not expect `" + ie.sep + "`");
}
function We(e2, n) {
  if (!e2) throw new Error("`" + n + "` cannot be empty");
}
function Lt(e2, n) {
  if (!e2) throw new Error("Setting `" + n + "` requires `path` to be set too");
}
function ar(e2) {
  return !!(e2 && typeof e2 == "object" && "byteLength" in e2 && "byteOffset" in e2);
}
const sr = function(e2) {
  const r = this.constructor.prototype, u = r[e2], l = function() {
    return u.apply(l, arguments);
  };
  return Object.setPrototypeOf(l, r), l;
}, cr = {}.hasOwnProperty;
class st extends sr {
  constructor() {
    super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = Gn();
  }
  copy() {
    const n = new st();
    let t = -1;
    for (; ++t < this.attachers.length; ) {
      const r = this.attachers[t];
      n.use(...r);
    }
    return n.data(ve(true, {}, this.namespace)), n;
  }
  data(n, t) {
    return typeof n == "string" ? arguments.length === 2 ? (Ge("data", this.frozen), this.namespace[n] = t, this) : cr.call(this.namespace, n) && this.namespace[n] || void 0 : n ? (Ge("data", this.frozen), this.namespace = n, this) : this.namespace;
  }
  freeze() {
    if (this.frozen) return this;
    const n = this;
    for (; ++this.freezeIndex < this.attachers.length; ) {
      const [t, ...r] = this.attachers[this.freezeIndex];
      if (r[0] === false) continue;
      r[0] === true && (r[0] = void 0);
      const u = t.call(n, ...r);
      typeof u == "function" && this.transformers.use(u);
    }
    return this.frozen = true, this.freezeIndex = Number.POSITIVE_INFINITY, this;
  }
  parse(n) {
    this.freeze();
    const t = De(n), r = this.parser || this.Parser;
    return Qe("parse", r), r(String(t), t);
  }
  process(n, t) {
    const r = this;
    return this.freeze(), Qe("process", this.parser || this.Parser), Ye("process", this.compiler || this.Compiler), t ? u(void 0, t) : new Promise(u);
    function u(l, i) {
      const o = De(n), a = r.parse(o);
      r.run(a, o, function(f, c, p) {
        if (f || !c || !p) return s(f);
        const h = c, k = r.stringify(h, p);
        hr(k) ? p.value = k : p.result = k, s(f, p);
      });
      function s(f, c) {
        f || !c ? i(f) : l ? l(c) : t(void 0, c);
      }
    }
  }
  processSync(n) {
    let t = false, r;
    return this.freeze(), Qe("processSync", this.parser || this.Parser), Ye("processSync", this.compiler || this.Compiler), this.process(n, u), _t("processSync", "process", t), r;
    function u(l, i) {
      t = true, wt(l), r = i;
    }
  }
  run(n, t, r) {
    Pt(n), this.freeze();
    const u = this.transformers;
    return !r && typeof t == "function" && (r = t, t = void 0), r ? l(void 0, r) : new Promise(l);
    function l(i, o) {
      const a = De(t);
      u.run(n, a, s);
      function s(f, c, p) {
        const h = c || n;
        f ? o(f) : i ? i(h) : r(void 0, h, p);
      }
    }
  }
  runSync(n, t) {
    let r = false, u;
    return this.run(n, t, l), _t("runSync", "run", r), u;
    function l(i, o) {
      wt(i), u = o, r = true;
    }
  }
  stringify(n, t) {
    this.freeze();
    const r = De(t), u = this.compiler || this.Compiler;
    return Ye("stringify", u), Pt(n), u(n, r);
  }
  use(n, ...t) {
    const r = this.attachers, u = this.namespace;
    if (Ge("use", this.frozen), n != null) if (typeof n == "function") a(n, t);
    else if (typeof n == "object") Array.isArray(n) ? o(n) : i(n);
    else throw new TypeError("Expected usable value, not `" + n + "`");
    return this;
    function l(s) {
      if (typeof s == "function") a(s, []);
      else if (typeof s == "object") if (Array.isArray(s)) {
        const [f, ...c] = s;
        a(f, c);
      } else i(s);
      else throw new TypeError("Expected usable value, not `" + s + "`");
    }
    function i(s) {
      if (!("plugins" in s) && !("settings" in s)) throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
      o(s.plugins), s.settings && (u.settings = ve(true, u.settings, s.settings));
    }
    function o(s) {
      let f = -1;
      if (s != null) if (Array.isArray(s)) for (; ++f < s.length; ) {
        const c = s[f];
        l(c);
      }
      else throw new TypeError("Expected a list of plugins, not `" + s + "`");
    }
    function a(s, f) {
      let c = -1, p = -1;
      for (; ++c < r.length; ) if (r[c][0] === s) {
        p = c;
        break;
      }
      if (p === -1) r.push([s, ...f]);
      else if (f.length > 0) {
        let [h, ...k] = f;
        const C = r[p][1];
        nt(C) && nt(h) && (h = ve(true, C, h)), r[p] = [s, h, ...k];
      }
    }
  }
}
const Bo = new st().freeze();
function Qe(e2, n) {
  if (typeof n != "function") throw new TypeError("Cannot `" + e2 + "` without `parser`");
}
function Ye(e2, n) {
  if (typeof n != "function") throw new TypeError("Cannot `" + e2 + "` without `compiler`");
}
function Ge(e2, n) {
  if (n) throw new Error("Cannot call `" + e2 + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.");
}
function Pt(e2) {
  if (!nt(e2) || typeof e2.type != "string") throw new TypeError("Expected node, got `" + e2 + "`");
}
function _t(e2, n, t) {
  if (!t) throw new Error("`" + e2 + "` finished async. Use `" + n + "` instead");
}
function De(e2) {
  return fr(e2) ? e2 : new or(e2);
}
function fr(e2) {
  return !!(e2 && typeof e2 == "object" && "message" in e2 && "messages" in e2);
}
function hr(e2) {
  return typeof e2 == "string" || pr(e2);
}
function pr(e2) {
  return !!(e2 && typeof e2 == "object" && "byteLength" in e2 && "byteOffset" in e2);
}
const mr = {};
function ct(e2, n) {
  const t = mr, r = typeof t.includeImageAlt == "boolean" ? t.includeImageAlt : true, u = typeof t.includeHtml == "boolean" ? t.includeHtml : true;
  return Kt(e2, r, u);
}
function Kt(e2, n, t) {
  if (gr(e2)) {
    if ("value" in e2) return e2.type === "html" && !t ? "" : e2.value;
    if (n && "alt" in e2 && e2.alt) return e2.alt;
    if ("children" in e2) return Dt(e2.children, n, t);
  }
  return Array.isArray(e2) ? Dt(e2, n, t) : "";
}
function Dt(e2, n, t) {
  const r = [];
  let u = -1;
  for (; ++u < e2.length; ) r[u] = Kt(e2[u], n, t);
  return r.join("");
}
function gr(e2) {
  return !!(e2 && typeof e2 == "object");
}
const Rt = document.createElement("i");
function ft(e2) {
  const n = "&" + e2 + ";";
  Rt.innerHTML = n;
  const t = Rt.textContent;
  return t.charCodeAt(t.length - 1) === 59 && e2 !== "semi" || t === n ? false : t;
}
function J(e2, n, t, r) {
  const u = e2.length;
  let l = 0, i;
  if (n < 0 ? n = -n > u ? 0 : u + n : n = n > u ? u : n, t = t > 0 ? t : 0, r.length < 1e4) i = Array.from(r), i.unshift(n, t), e2.splice(...i);
  else for (t && e2.splice(n, t); l < r.length; ) i = r.slice(l, l + 1e4), i.unshift(n, 0), e2.splice(...i), l += 1e4, n += 1e4;
}
function K(e2, n) {
  return e2.length > 0 ? (J(e2, e2.length, 0, n), e2) : n;
}
const Mt = {}.hasOwnProperty;
function Xt(e2) {
  const n = {};
  let t = -1;
  for (; ++t < e2.length; ) kr(n, e2[t]);
  return n;
}
function kr(e2, n) {
  let t;
  for (t in n) {
    const u = (Mt.call(e2, t) ? e2[t] : void 0) || (e2[t] = {}), l = n[t];
    let i;
    if (l) for (i in l) {
      Mt.call(u, i) || (u[i] = []);
      const o = l[i];
      dr(u[i], Array.isArray(o) ? o : o ? [o] : []);
    }
  }
}
function dr(e2, n) {
  let t = -1;
  const r = [];
  for (; ++t < n.length; ) (n[t].add === "after" ? e2 : r).push(n[t]);
  J(e2, 0, 0, r);
}
function en(e2, n) {
  const t = Number.parseInt(e2, n);
  return t < 9 || t === 11 || t > 13 && t < 32 || t > 126 && t < 160 || t > 55295 && t < 57344 || t > 64975 && t < 65008 || (t & 65535) === 65535 || (t & 65535) === 65534 || t > 1114111 ? "\uFFFD" : String.fromCodePoint(t);
}
function re(e2) {
  return e2.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
const W = pe(/[A-Za-z]/), Y = pe(/[\dA-Za-z]/), xr = pe(/[#-'*+\--9=?A-Z^-~]/);
function Oe(e2) {
  return e2 !== null && (e2 < 32 || e2 === 127);
}
const ut = pe(/\d/), br = pe(/[\dA-Fa-f]/), yr = pe(/[!-/:-@[-`{-~]/);
function T(e2) {
  return e2 !== null && e2 < -2;
}
function q(e2) {
  return e2 !== null && (e2 < 0 || e2 === 32);
}
function _(e2) {
  return e2 === -2 || e2 === -1 || e2 === 32;
}
const je = pe(/\p{P}|\p{S}/u), de = pe(/\s/);
function pe(e2) {
  return n;
  function n(t) {
    return t !== null && t > -1 && e2.test(String.fromCharCode(t));
  }
}
function R(e2, n, t, r) {
  const u = r ? r - 1 : Number.POSITIVE_INFINITY;
  let l = 0;
  return i;
  function i(a) {
    return _(a) ? (e2.enter(t), o(a)) : n(a);
  }
  function o(a) {
    return _(a) && l++ < u ? (e2.consume(a), o) : (e2.exit(t), n(a));
  }
}
const wr = { tokenize: Sr };
function Sr(e2) {
  const n = e2.attempt(this.parser.constructs.contentInitial, r, u);
  let t;
  return n;
  function r(o) {
    if (o === null) {
      e2.consume(o);
      return;
    }
    return e2.enter("lineEnding"), e2.consume(o), e2.exit("lineEnding"), R(e2, n, "linePrefix");
  }
  function u(o) {
    return e2.enter("paragraph"), l(o);
  }
  function l(o) {
    const a = e2.enter("chunkText", { contentType: "text", previous: t });
    return t && (t.next = a), t = a, i(o);
  }
  function i(o) {
    if (o === null) {
      e2.exit("chunkText"), e2.exit("paragraph"), e2.consume(o);
      return;
    }
    return T(o) ? (e2.consume(o), e2.exit("chunkText"), l) : (e2.consume(o), i);
  }
}
const Cr = { tokenize: Ir }, Bt = { tokenize: Er };
function Ir(e2) {
  const n = this, t = [];
  let r = 0, u, l, i;
  return o;
  function o(w) {
    if (r < t.length) {
      const L = t[r];
      return n.containerState = L[1], e2.attempt(L[0].continuation, a, s)(w);
    }
    return s(w);
  }
  function a(w) {
    if (r++, n.containerState._closeFlow) {
      n.containerState._closeFlow = void 0, u && E();
      const L = n.events.length;
      let P = L, y;
      for (; P--; ) if (n.events[P][0] === "exit" && n.events[P][1].type === "chunkFlow") {
        y = n.events[P][1].end;
        break;
      }
      x(r);
      let M = L;
      for (; M < n.events.length; ) n.events[M][1].end = { ...y }, M++;
      return J(n.events, P + 1, 0, n.events.slice(L)), n.events.length = M, s(w);
    }
    return o(w);
  }
  function s(w) {
    if (r === t.length) {
      if (!u) return p(w);
      if (u.currentConstruct && u.currentConstruct.concrete) return k(w);
      n.interrupt = !!(u.currentConstruct && !u._gfmTableDynamicInterruptHack);
    }
    return n.containerState = {}, e2.check(Bt, f, c)(w);
  }
  function f(w) {
    return u && E(), x(r), p(w);
  }
  function c(w) {
    return n.parser.lazy[n.now().line] = r !== t.length, i = n.now().offset, k(w);
  }
  function p(w) {
    return n.containerState = {}, e2.attempt(Bt, h, k)(w);
  }
  function h(w) {
    return r++, t.push([n.currentConstruct, n.containerState]), p(w);
  }
  function k(w) {
    if (w === null) {
      u && E(), x(0), e2.consume(w);
      return;
    }
    return u = u || n.parser.flow(n.now()), e2.enter("chunkFlow", { _tokenizer: u, contentType: "flow", previous: l }), C(w);
  }
  function C(w) {
    if (w === null) {
      I(e2.exit("chunkFlow"), true), x(0), e2.consume(w);
      return;
    }
    return T(w) ? (e2.consume(w), I(e2.exit("chunkFlow")), r = 0, n.interrupt = void 0, o) : (e2.consume(w), C);
  }
  function I(w, L) {
    const P = n.sliceStream(w);
    if (L && P.push(null), w.previous = l, l && (l.next = w), l = w, u.defineSkip(w.start), u.write(P), n.parser.lazy[w.start.line]) {
      let y = u.events.length;
      for (; y--; ) if (u.events[y][1].start.offset < i && (!u.events[y][1].end || u.events[y][1].end.offset > i)) return;
      const M = n.events.length;
      let H = M, O, d;
      for (; H--; ) if (n.events[H][0] === "exit" && n.events[H][1].type === "chunkFlow") {
        if (O) {
          d = n.events[H][1].end;
          break;
        }
        O = true;
      }
      for (x(r), y = M; y < n.events.length; ) n.events[y][1].end = { ...d }, y++;
      J(n.events, H + 1, 0, n.events.slice(M)), n.events.length = y;
    }
  }
  function x(w) {
    let L = t.length;
    for (; L-- > w; ) {
      const P = t[L];
      n.containerState = P[1], P[0].exit.call(n, e2);
    }
    t.length = w;
  }
  function E() {
    u.write([null]), l = void 0, u = void 0, n.containerState._closeFlow = void 0;
  }
}
function Er(e2, n, t) {
  return R(e2, e2.attempt(this.parser.constructs.document, n, t), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}
function Se(e2) {
  if (e2 === null || q(e2) || de(e2)) return 1;
  if (je(e2)) return 2;
}
function qe(e2, n, t) {
  const r = [];
  let u = -1;
  for (; ++u < e2.length; ) {
    const l = e2[u].resolveAll;
    l && !r.includes(l) && (n = l(n, t), r.push(l));
  }
  return n;
}
const lt = { name: "attention", resolveAll: zr, tokenize: Ar };
function zr(e2, n) {
  let t = -1, r, u, l, i, o, a, s, f;
  for (; ++t < e2.length; ) if (e2[t][0] === "enter" && e2[t][1].type === "attentionSequence" && e2[t][1]._close) {
    for (r = t; r--; ) if (e2[r][0] === "exit" && e2[r][1].type === "attentionSequence" && e2[r][1]._open && n.sliceSerialize(e2[r][1]).charCodeAt(0) === n.sliceSerialize(e2[t][1]).charCodeAt(0)) {
      if ((e2[r][1]._close || e2[t][1]._open) && (e2[t][1].end.offset - e2[t][1].start.offset) % 3 && !((e2[r][1].end.offset - e2[r][1].start.offset + e2[t][1].end.offset - e2[t][1].start.offset) % 3)) continue;
      a = e2[r][1].end.offset - e2[r][1].start.offset > 1 && e2[t][1].end.offset - e2[t][1].start.offset > 1 ? 2 : 1;
      const c = { ...e2[r][1].end }, p = { ...e2[t][1].start };
      Ot(c, -a), Ot(p, a), i = { type: a > 1 ? "strongSequence" : "emphasisSequence", start: c, end: { ...e2[r][1].end } }, o = { type: a > 1 ? "strongSequence" : "emphasisSequence", start: { ...e2[t][1].start }, end: p }, l = { type: a > 1 ? "strongText" : "emphasisText", start: { ...e2[r][1].end }, end: { ...e2[t][1].start } }, u = { type: a > 1 ? "strong" : "emphasis", start: { ...i.start }, end: { ...o.end } }, e2[r][1].end = { ...i.start }, e2[t][1].start = { ...o.end }, s = [], e2[r][1].end.offset - e2[r][1].start.offset && (s = K(s, [["enter", e2[r][1], n], ["exit", e2[r][1], n]])), s = K(s, [["enter", u, n], ["enter", i, n], ["exit", i, n], ["enter", l, n]]), s = K(s, qe(n.parser.constructs.insideSpan.null, e2.slice(r + 1, t), n)), s = K(s, [["exit", l, n], ["enter", o, n], ["exit", o, n], ["exit", u, n]]), e2[t][1].end.offset - e2[t][1].start.offset ? (f = 2, s = K(s, [["enter", e2[t][1], n], ["exit", e2[t][1], n]])) : f = 0, J(e2, r - 1, t - r + 3, s), t = r + s.length - f - 2;
      break;
    }
  }
  for (t = -1; ++t < e2.length; ) e2[t][1].type === "attentionSequence" && (e2[t][1].type = "data");
  return e2;
}
function Ar(e2, n) {
  const t = this.parser.constructs.attentionMarkers.null, r = this.previous, u = Se(r);
  let l;
  return i;
  function i(a) {
    return l = a, e2.enter("attentionSequence"), o(a);
  }
  function o(a) {
    if (a === l) return e2.consume(a), o;
    const s = e2.exit("attentionSequence"), f = Se(a), c = !f || f === 2 && u || t.includes(a), p = !u || u === 2 && f || t.includes(r);
    return s._open = !!(l === 42 ? c : c && (u || !p)), s._close = !!(l === 42 ? p : p && (f || !c)), n(a);
  }
}
function Ot(e2, n) {
  e2.column += n, e2.offset += n, e2._bufferIndex += n;
}
const Tr = { name: "autolink", tokenize: Fr };
function Fr(e2, n, t) {
  let r = 0;
  return u;
  function u(h) {
    return e2.enter("autolink"), e2.enter("autolinkMarker"), e2.consume(h), e2.exit("autolinkMarker"), e2.enter("autolinkProtocol"), l;
  }
  function l(h) {
    return W(h) ? (e2.consume(h), i) : h === 64 ? t(h) : s(h);
  }
  function i(h) {
    return h === 43 || h === 45 || h === 46 || Y(h) ? (r = 1, o(h)) : s(h);
  }
  function o(h) {
    return h === 58 ? (e2.consume(h), r = 0, a) : (h === 43 || h === 45 || h === 46 || Y(h)) && r++ < 32 ? (e2.consume(h), o) : (r = 0, s(h));
  }
  function a(h) {
    return h === 62 ? (e2.exit("autolinkProtocol"), e2.enter("autolinkMarker"), e2.consume(h), e2.exit("autolinkMarker"), e2.exit("autolink"), n) : h === null || h === 32 || h === 60 || Oe(h) ? t(h) : (e2.consume(h), a);
  }
  function s(h) {
    return h === 64 ? (e2.consume(h), f) : xr(h) ? (e2.consume(h), s) : t(h);
  }
  function f(h) {
    return Y(h) ? c(h) : t(h);
  }
  function c(h) {
    return h === 46 ? (e2.consume(h), r = 0, f) : h === 62 ? (e2.exit("autolinkProtocol").type = "autolinkEmail", e2.enter("autolinkMarker"), e2.consume(h), e2.exit("autolinkMarker"), e2.exit("autolink"), n) : p(h);
  }
  function p(h) {
    if ((h === 45 || Y(h)) && r++ < 63) {
      const k = h === 45 ? p : c;
      return e2.consume(h), k;
    }
    return t(h);
  }
}
const Pe = { partial: true, tokenize: Lr };
function Lr(e2, n, t) {
  return r;
  function r(l) {
    return _(l) ? R(e2, u, "linePrefix")(l) : u(l);
  }
  function u(l) {
    return l === null || T(l) ? n(l) : t(l);
  }
}
const tn = { continuation: { tokenize: _r }, exit: Dr, name: "blockQuote", tokenize: Pr };
function Pr(e2, n, t) {
  const r = this;
  return u;
  function u(i) {
    if (i === 62) {
      const o = r.containerState;
      return o.open || (e2.enter("blockQuote", { _container: true }), o.open = true), e2.enter("blockQuotePrefix"), e2.enter("blockQuoteMarker"), e2.consume(i), e2.exit("blockQuoteMarker"), l;
    }
    return t(i);
  }
  function l(i) {
    return _(i) ? (e2.enter("blockQuotePrefixWhitespace"), e2.consume(i), e2.exit("blockQuotePrefixWhitespace"), e2.exit("blockQuotePrefix"), n) : (e2.exit("blockQuotePrefix"), n(i));
  }
}
function _r(e2, n, t) {
  const r = this;
  return u;
  function u(i) {
    return _(i) ? R(e2, l, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(i) : l(i);
  }
  function l(i) {
    return e2.attempt(tn, n, t)(i);
  }
}
function Dr(e2) {
  e2.exit("blockQuote");
}
const nn = { name: "characterEscape", tokenize: Rr };
function Rr(e2, n, t) {
  return r;
  function r(l) {
    return e2.enter("characterEscape"), e2.enter("escapeMarker"), e2.consume(l), e2.exit("escapeMarker"), u;
  }
  function u(l) {
    return yr(l) ? (e2.enter("characterEscapeValue"), e2.consume(l), e2.exit("characterEscapeValue"), e2.exit("characterEscape"), n) : t(l);
  }
}
const rn = { name: "characterReference", tokenize: Mr };
function Mr(e2, n, t) {
  const r = this;
  let u = 0, l, i;
  return o;
  function o(c) {
    return e2.enter("characterReference"), e2.enter("characterReferenceMarker"), e2.consume(c), e2.exit("characterReferenceMarker"), a;
  }
  function a(c) {
    return c === 35 ? (e2.enter("characterReferenceMarkerNumeric"), e2.consume(c), e2.exit("characterReferenceMarkerNumeric"), s) : (e2.enter("characterReferenceValue"), l = 31, i = Y, f(c));
  }
  function s(c) {
    return c === 88 || c === 120 ? (e2.enter("characterReferenceMarkerHexadecimal"), e2.consume(c), e2.exit("characterReferenceMarkerHexadecimal"), e2.enter("characterReferenceValue"), l = 6, i = br, f) : (e2.enter("characterReferenceValue"), l = 7, i = ut, f(c));
  }
  function f(c) {
    if (c === 59 && u) {
      const p = e2.exit("characterReferenceValue");
      return i === Y && !ft(r.sliceSerialize(p)) ? t(c) : (e2.enter("characterReferenceMarker"), e2.consume(c), e2.exit("characterReferenceMarker"), e2.exit("characterReference"), n);
    }
    return i(c) && u++ < l ? (e2.consume(c), f) : t(c);
  }
}
const Nt = { partial: true, tokenize: Or }, jt = { concrete: true, name: "codeFenced", tokenize: Br };
function Br(e2, n, t) {
  const r = this, u = { partial: true, tokenize: P };
  let l = 0, i = 0, o;
  return a;
  function a(y) {
    return s(y);
  }
  function s(y) {
    const M = r.events[r.events.length - 1];
    return l = M && M[1].type === "linePrefix" ? M[2].sliceSerialize(M[1], true).length : 0, o = y, e2.enter("codeFenced"), e2.enter("codeFencedFence"), e2.enter("codeFencedFenceSequence"), f(y);
  }
  function f(y) {
    return y === o ? (i++, e2.consume(y), f) : i < 3 ? t(y) : (e2.exit("codeFencedFenceSequence"), _(y) ? R(e2, c, "whitespace")(y) : c(y));
  }
  function c(y) {
    return y === null || T(y) ? (e2.exit("codeFencedFence"), r.interrupt ? n(y) : e2.check(Nt, C, L)(y)) : (e2.enter("codeFencedFenceInfo"), e2.enter("chunkString", { contentType: "string" }), p(y));
  }
  function p(y) {
    return y === null || T(y) ? (e2.exit("chunkString"), e2.exit("codeFencedFenceInfo"), c(y)) : _(y) ? (e2.exit("chunkString"), e2.exit("codeFencedFenceInfo"), R(e2, h, "whitespace")(y)) : y === 96 && y === o ? t(y) : (e2.consume(y), p);
  }
  function h(y) {
    return y === null || T(y) ? c(y) : (e2.enter("codeFencedFenceMeta"), e2.enter("chunkString", { contentType: "string" }), k(y));
  }
  function k(y) {
    return y === null || T(y) ? (e2.exit("chunkString"), e2.exit("codeFencedFenceMeta"), c(y)) : y === 96 && y === o ? t(y) : (e2.consume(y), k);
  }
  function C(y) {
    return e2.attempt(u, L, I)(y);
  }
  function I(y) {
    return e2.enter("lineEnding"), e2.consume(y), e2.exit("lineEnding"), x;
  }
  function x(y) {
    return l > 0 && _(y) ? R(e2, E, "linePrefix", l + 1)(y) : E(y);
  }
  function E(y) {
    return y === null || T(y) ? e2.check(Nt, C, L)(y) : (e2.enter("codeFlowValue"), w(y));
  }
  function w(y) {
    return y === null || T(y) ? (e2.exit("codeFlowValue"), E(y)) : (e2.consume(y), w);
  }
  function L(y) {
    return e2.exit("codeFenced"), n(y);
  }
  function P(y, M, H) {
    let O = 0;
    return d;
    function d(B) {
      return y.enter("lineEnding"), y.consume(B), y.exit("lineEnding"), z;
    }
    function z(B) {
      return y.enter("codeFencedFence"), _(B) ? R(y, A, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(B) : A(B);
    }
    function A(B) {
      return B === o ? (y.enter("codeFencedFenceSequence"), N(B)) : H(B);
    }
    function N(B) {
      return B === o ? (O++, y.consume(B), N) : O >= i ? (y.exit("codeFencedFenceSequence"), _(B) ? R(y, V, "whitespace")(B) : V(B)) : H(B);
    }
    function V(B) {
      return B === null || T(B) ? (y.exit("codeFencedFence"), M(B)) : H(B);
    }
  }
}
function Or(e2, n, t) {
  const r = this;
  return u;
  function u(i) {
    return i === null ? t(i) : (e2.enter("lineEnding"), e2.consume(i), e2.exit("lineEnding"), l);
  }
  function l(i) {
    return r.parser.lazy[r.now().line] ? t(i) : n(i);
  }
}
const Ze = { name: "codeIndented", tokenize: jr }, Nr = { partial: true, tokenize: qr };
function jr(e2, n, t) {
  const r = this;
  return u;
  function u(s) {
    return e2.enter("codeIndented"), R(e2, l, "linePrefix", 5)(s);
  }
  function l(s) {
    const f = r.events[r.events.length - 1];
    return f && f[1].type === "linePrefix" && f[2].sliceSerialize(f[1], true).length >= 4 ? i(s) : t(s);
  }
  function i(s) {
    return s === null ? a(s) : T(s) ? e2.attempt(Nr, i, a)(s) : (e2.enter("codeFlowValue"), o(s));
  }
  function o(s) {
    return s === null || T(s) ? (e2.exit("codeFlowValue"), i(s)) : (e2.consume(s), o);
  }
  function a(s) {
    return e2.exit("codeIndented"), n(s);
  }
}
function qr(e2, n, t) {
  const r = this;
  return u;
  function u(i) {
    return r.parser.lazy[r.now().line] ? t(i) : T(i) ? (e2.enter("lineEnding"), e2.consume(i), e2.exit("lineEnding"), u) : R(e2, l, "linePrefix", 5)(i);
  }
  function l(i) {
    const o = r.events[r.events.length - 1];
    return o && o[1].type === "linePrefix" && o[2].sliceSerialize(o[1], true).length >= 4 ? n(i) : T(i) ? u(i) : t(i);
  }
}
const Hr = { name: "codeText", previous: vr, resolve: Vr, tokenize: $r };
function Vr(e2) {
  let n = e2.length - 4, t = 3, r, u;
  if ((e2[t][1].type === "lineEnding" || e2[t][1].type === "space") && (e2[n][1].type === "lineEnding" || e2[n][1].type === "space")) {
    for (r = t; ++r < n; ) if (e2[r][1].type === "codeTextData") {
      e2[t][1].type = "codeTextPadding", e2[n][1].type = "codeTextPadding", t += 2, n -= 2;
      break;
    }
  }
  for (r = t - 1, n++; ++r <= n; ) u === void 0 ? r !== n && e2[r][1].type !== "lineEnding" && (u = r) : (r === n || e2[r][1].type === "lineEnding") && (e2[u][1].type = "codeTextData", r !== u + 2 && (e2[u][1].end = e2[r - 1][1].end, e2.splice(u + 2, r - u - 2), n -= r - u - 2, r = u + 2), u = void 0);
  return e2;
}
function vr(e2) {
  return e2 !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function $r(e2, n, t) {
  let r = 0, u, l;
  return i;
  function i(c) {
    return e2.enter("codeText"), e2.enter("codeTextSequence"), o(c);
  }
  function o(c) {
    return c === 96 ? (e2.consume(c), r++, o) : (e2.exit("codeTextSequence"), a(c));
  }
  function a(c) {
    return c === null ? t(c) : c === 32 ? (e2.enter("space"), e2.consume(c), e2.exit("space"), a) : c === 96 ? (l = e2.enter("codeTextSequence"), u = 0, f(c)) : T(c) ? (e2.enter("lineEnding"), e2.consume(c), e2.exit("lineEnding"), a) : (e2.enter("codeTextData"), s(c));
  }
  function s(c) {
    return c === null || c === 32 || c === 96 || T(c) ? (e2.exit("codeTextData"), a(c)) : (e2.consume(c), s);
  }
  function f(c) {
    return c === 96 ? (e2.consume(c), u++, f) : u === r ? (e2.exit("codeTextSequence"), e2.exit("codeText"), n(c)) : (l.type = "codeTextData", s(c));
  }
}
class Ur {
  constructor(n) {
    this.left = n ? [...n] : [], this.right = [];
  }
  get(n) {
    if (n < 0 || n >= this.left.length + this.right.length) throw new RangeError("Cannot access index `" + n + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
    return n < this.left.length ? this.left[n] : this.right[this.right.length - n + this.left.length - 1];
  }
  get length() {
    return this.left.length + this.right.length;
  }
  shift() {
    return this.setCursor(0), this.right.pop();
  }
  slice(n, t) {
    const r = t ?? Number.POSITIVE_INFINITY;
    return r < this.left.length ? this.left.slice(n, r) : n > this.left.length ? this.right.slice(this.right.length - r + this.left.length, this.right.length - n + this.left.length).reverse() : this.left.slice(n).concat(this.right.slice(this.right.length - r + this.left.length).reverse());
  }
  splice(n, t, r) {
    const u = t || 0;
    this.setCursor(Math.trunc(n));
    const l = this.right.splice(this.right.length - u, Number.POSITIVE_INFINITY);
    return r && ze(this.left, r), l.reverse();
  }
  pop() {
    return this.setCursor(Number.POSITIVE_INFINITY), this.left.pop();
  }
  push(n) {
    this.setCursor(Number.POSITIVE_INFINITY), this.left.push(n);
  }
  pushMany(n) {
    this.setCursor(Number.POSITIVE_INFINITY), ze(this.left, n);
  }
  unshift(n) {
    this.setCursor(0), this.right.push(n);
  }
  unshiftMany(n) {
    this.setCursor(0), ze(this.right, n.reverse());
  }
  setCursor(n) {
    if (!(n === this.left.length || n > this.left.length && this.right.length === 0 || n < 0 && this.left.length === 0)) if (n < this.left.length) {
      const t = this.left.splice(n, Number.POSITIVE_INFINITY);
      ze(this.right, t.reverse());
    } else {
      const t = this.right.splice(this.left.length + this.right.length - n, Number.POSITIVE_INFINITY);
      ze(this.left, t.reverse());
    }
  }
}
function ze(e2, n) {
  let t = 0;
  if (n.length < 1e4) e2.push(...n);
  else for (; t < n.length; ) e2.push(...n.slice(t, t + 1e4)), t += 1e4;
}
function un(e2) {
  const n = {};
  let t = -1, r, u, l, i, o, a, s;
  const f = new Ur(e2);
  for (; ++t < f.length; ) {
    for (; t in n; ) t = n[t];
    if (r = f.get(t), t && r[1].type === "chunkFlow" && f.get(t - 1)[1].type === "listItemPrefix" && (a = r[1]._tokenizer.events, l = 0, l < a.length && a[l][1].type === "lineEndingBlank" && (l += 2), l < a.length && a[l][1].type === "content")) for (; ++l < a.length && a[l][1].type !== "content"; ) a[l][1].type === "chunkText" && (a[l][1]._isInFirstContentOfListItem = true, l++);
    if (r[0] === "enter") r[1].contentType && (Object.assign(n, Wr(f, t)), t = n[t], s = true);
    else if (r[1]._container) {
      for (l = t, u = void 0; l--; ) if (i = f.get(l), i[1].type === "lineEnding" || i[1].type === "lineEndingBlank") i[0] === "enter" && (u && (f.get(u)[1].type = "lineEndingBlank"), i[1].type = "lineEnding", u = l);
      else if (!(i[1].type === "linePrefix" || i[1].type === "listItemIndent")) break;
      u && (r[1].end = { ...f.get(u)[1].start }, o = f.slice(u, t), o.unshift(r), f.splice(u, t - u + 1, o));
    }
  }
  return J(e2, 0, Number.POSITIVE_INFINITY, f.slice(0)), !s;
}
function Wr(e2, n) {
  const t = e2.get(n)[1], r = e2.get(n)[2];
  let u = n - 1;
  const l = [];
  let i = t._tokenizer;
  i || (i = r.parser[t.contentType](t.start), t._contentTypeTextTrailing && (i._contentTypeTextTrailing = true));
  const o = i.events, a = [], s = {};
  let f, c, p = -1, h = t, k = 0, C = 0;
  const I = [C];
  for (; h; ) {
    for (; e2.get(++u)[1] !== h; ) ;
    l.push(u), h._tokenizer || (f = r.sliceStream(h), h.next || f.push(null), c && i.defineSkip(h.start), h._isInFirstContentOfListItem && (i._gfmTasklistFirstContentOfListItem = true), i.write(f), h._isInFirstContentOfListItem && (i._gfmTasklistFirstContentOfListItem = void 0)), c = h, h = h.next;
  }
  for (h = t; ++p < o.length; ) o[p][0] === "exit" && o[p - 1][0] === "enter" && o[p][1].type === o[p - 1][1].type && o[p][1].start.line !== o[p][1].end.line && (C = p + 1, I.push(C), h._tokenizer = void 0, h.previous = void 0, h = h.next);
  for (i.events = [], h ? (h._tokenizer = void 0, h.previous = void 0) : I.pop(), p = I.length; p--; ) {
    const x = o.slice(I[p], I[p + 1]), E = l.pop();
    a.push([E, E + x.length - 1]), e2.splice(E, 2, x);
  }
  for (a.reverse(), p = -1; ++p < a.length; ) s[k + a[p][0]] = k + a[p][1], k += a[p][1] - a[p][0] - 1;
  return s;
}
const Qr = { resolve: Gr, tokenize: Zr }, Yr = { partial: true, tokenize: Jr };
function Gr(e2) {
  return un(e2), e2;
}
function Zr(e2, n) {
  let t;
  return r;
  function r(o) {
    return e2.enter("content"), t = e2.enter("chunkContent", { contentType: "content" }), u(o);
  }
  function u(o) {
    return o === null ? l(o) : T(o) ? e2.check(Yr, i, l)(o) : (e2.consume(o), u);
  }
  function l(o) {
    return e2.exit("chunkContent"), e2.exit("content"), n(o);
  }
  function i(o) {
    return e2.consume(o), e2.exit("chunkContent"), t.next = e2.enter("chunkContent", { contentType: "content", previous: t }), t = t.next, u;
  }
}
function Jr(e2, n, t) {
  const r = this;
  return u;
  function u(i) {
    return e2.exit("chunkContent"), e2.enter("lineEnding"), e2.consume(i), e2.exit("lineEnding"), R(e2, l, "linePrefix");
  }
  function l(i) {
    if (i === null || T(i)) return t(i);
    const o = r.events[r.events.length - 1];
    return !r.parser.constructs.disable.null.includes("codeIndented") && o && o[1].type === "linePrefix" && o[2].sliceSerialize(o[1], true).length >= 4 ? n(i) : e2.interrupt(r.parser.constructs.flow, t, n)(i);
  }
}
function ln(e2, n, t, r, u, l, i, o, a) {
  const s = a || Number.POSITIVE_INFINITY;
  let f = 0;
  return c;
  function c(x) {
    return x === 60 ? (e2.enter(r), e2.enter(u), e2.enter(l), e2.consume(x), e2.exit(l), p) : x === null || x === 32 || x === 41 || Oe(x) ? t(x) : (e2.enter(r), e2.enter(i), e2.enter(o), e2.enter("chunkString", { contentType: "string" }), C(x));
  }
  function p(x) {
    return x === 62 ? (e2.enter(l), e2.consume(x), e2.exit(l), e2.exit(u), e2.exit(r), n) : (e2.enter(o), e2.enter("chunkString", { contentType: "string" }), h(x));
  }
  function h(x) {
    return x === 62 ? (e2.exit("chunkString"), e2.exit(o), p(x)) : x === null || x === 60 || T(x) ? t(x) : (e2.consume(x), x === 92 ? k : h);
  }
  function k(x) {
    return x === 60 || x === 62 || x === 92 ? (e2.consume(x), h) : h(x);
  }
  function C(x) {
    return !f && (x === null || x === 41 || q(x)) ? (e2.exit("chunkString"), e2.exit(o), e2.exit(i), e2.exit(r), n(x)) : f < s && x === 40 ? (e2.consume(x), f++, C) : x === 41 ? (e2.consume(x), f--, C) : x === null || x === 32 || x === 40 || Oe(x) ? t(x) : (e2.consume(x), x === 92 ? I : C);
  }
  function I(x) {
    return x === 40 || x === 41 || x === 92 ? (e2.consume(x), C) : C(x);
  }
}
function on(e2, n, t, r, u, l) {
  const i = this;
  let o = 0, a;
  return s;
  function s(h) {
    return e2.enter(r), e2.enter(u), e2.consume(h), e2.exit(u), e2.enter(l), f;
  }
  function f(h) {
    return o > 999 || h === null || h === 91 || h === 93 && !a || h === 94 && !o && "_hiddenFootnoteSupport" in i.parser.constructs ? t(h) : h === 93 ? (e2.exit(l), e2.enter(u), e2.consume(h), e2.exit(u), e2.exit(r), n) : T(h) ? (e2.enter("lineEnding"), e2.consume(h), e2.exit("lineEnding"), f) : (e2.enter("chunkString", { contentType: "string" }), c(h));
  }
  function c(h) {
    return h === null || h === 91 || h === 93 || T(h) || o++ > 999 ? (e2.exit("chunkString"), f(h)) : (e2.consume(h), a || (a = !_(h)), h === 92 ? p : c);
  }
  function p(h) {
    return h === 91 || h === 92 || h === 93 ? (e2.consume(h), o++, c) : c(h);
  }
}
function an(e2, n, t, r, u, l) {
  let i;
  return o;
  function o(p) {
    return p === 34 || p === 39 || p === 40 ? (e2.enter(r), e2.enter(u), e2.consume(p), e2.exit(u), i = p === 40 ? 41 : p, a) : t(p);
  }
  function a(p) {
    return p === i ? (e2.enter(u), e2.consume(p), e2.exit(u), e2.exit(r), n) : (e2.enter(l), s(p));
  }
  function s(p) {
    return p === i ? (e2.exit(l), a(i)) : p === null ? t(p) : T(p) ? (e2.enter("lineEnding"), e2.consume(p), e2.exit("lineEnding"), R(e2, s, "linePrefix")) : (e2.enter("chunkString", { contentType: "string" }), f(p));
  }
  function f(p) {
    return p === i || p === null || T(p) ? (e2.exit("chunkString"), s(p)) : (e2.consume(p), p === 92 ? c : f);
  }
  function c(p) {
    return p === i || p === 92 ? (e2.consume(p), f) : f(p);
  }
}
function Te(e2, n) {
  let t;
  return r;
  function r(u) {
    return T(u) ? (e2.enter("lineEnding"), e2.consume(u), e2.exit("lineEnding"), t = true, r) : _(u) ? R(e2, r, t ? "linePrefix" : "lineSuffix")(u) : n(u);
  }
}
const Kr = { name: "definition", tokenize: ei }, Xr = { partial: true, tokenize: ti };
function ei(e2, n, t) {
  const r = this;
  let u;
  return l;
  function l(h) {
    return e2.enter("definition"), i(h);
  }
  function i(h) {
    return on.call(r, e2, o, t, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(h);
  }
  function o(h) {
    return u = re(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)), h === 58 ? (e2.enter("definitionMarker"), e2.consume(h), e2.exit("definitionMarker"), a) : t(h);
  }
  function a(h) {
    return q(h) ? Te(e2, s)(h) : s(h);
  }
  function s(h) {
    return ln(e2, f, t, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(h);
  }
  function f(h) {
    return e2.attempt(Xr, c, c)(h);
  }
  function c(h) {
    return _(h) ? R(e2, p, "whitespace")(h) : p(h);
  }
  function p(h) {
    return h === null || T(h) ? (e2.exit("definition"), r.parser.defined.push(u), n(h)) : t(h);
  }
}
function ti(e2, n, t) {
  return r;
  function r(o) {
    return q(o) ? Te(e2, u)(o) : t(o);
  }
  function u(o) {
    return an(e2, l, t, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(o);
  }
  function l(o) {
    return _(o) ? R(e2, i, "whitespace")(o) : i(o);
  }
  function i(o) {
    return o === null || T(o) ? n(o) : t(o);
  }
}
const ni = { name: "hardBreakEscape", tokenize: ri };
function ri(e2, n, t) {
  return r;
  function r(l) {
    return e2.enter("hardBreakEscape"), e2.consume(l), u;
  }
  function u(l) {
    return T(l) ? (e2.exit("hardBreakEscape"), n(l)) : t(l);
  }
}
const ii = { name: "headingAtx", resolve: ui, tokenize: li };
function ui(e2, n) {
  let t = e2.length - 2, r = 3, u, l;
  return e2[r][1].type === "whitespace" && (r += 2), t - 2 > r && e2[t][1].type === "whitespace" && (t -= 2), e2[t][1].type === "atxHeadingSequence" && (r === t - 1 || t - 4 > r && e2[t - 2][1].type === "whitespace") && (t -= r + 1 === t ? 2 : 4), t > r && (u = { type: "atxHeadingText", start: e2[r][1].start, end: e2[t][1].end }, l = { type: "chunkText", start: e2[r][1].start, end: e2[t][1].end, contentType: "text" }, J(e2, r, t - r + 1, [["enter", u, n], ["enter", l, n], ["exit", l, n], ["exit", u, n]])), e2;
}
function li(e2, n, t) {
  let r = 0;
  return u;
  function u(f) {
    return e2.enter("atxHeading"), l(f);
  }
  function l(f) {
    return e2.enter("atxHeadingSequence"), i(f);
  }
  function i(f) {
    return f === 35 && r++ < 6 ? (e2.consume(f), i) : f === null || q(f) ? (e2.exit("atxHeadingSequence"), o(f)) : t(f);
  }
  function o(f) {
    return f === 35 ? (e2.enter("atxHeadingSequence"), a(f)) : f === null || T(f) ? (e2.exit("atxHeading"), n(f)) : _(f) ? R(e2, o, "whitespace")(f) : (e2.enter("atxHeadingText"), s(f));
  }
  function a(f) {
    return f === 35 ? (e2.consume(f), a) : (e2.exit("atxHeadingSequence"), o(f));
  }
  function s(f) {
    return f === null || f === 35 || q(f) ? (e2.exit("atxHeadingText"), o(f)) : (e2.consume(f), s);
  }
}
const oi = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "search", "section", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"], qt = ["pre", "script", "style", "textarea"], ai = { concrete: true, name: "htmlFlow", resolveTo: fi, tokenize: hi }, si = { partial: true, tokenize: mi }, ci = { partial: true, tokenize: pi };
function fi(e2) {
  let n = e2.length;
  for (; n-- && !(e2[n][0] === "enter" && e2[n][1].type === "htmlFlow"); ) ;
  return n > 1 && e2[n - 2][1].type === "linePrefix" && (e2[n][1].start = e2[n - 2][1].start, e2[n + 1][1].start = e2[n - 2][1].start, e2.splice(n - 2, 2)), e2;
}
function hi(e2, n, t) {
  const r = this;
  let u, l, i, o, a;
  return s;
  function s(g) {
    return f(g);
  }
  function f(g) {
    return e2.enter("htmlFlow"), e2.enter("htmlFlowData"), e2.consume(g), c;
  }
  function c(g) {
    return g === 33 ? (e2.consume(g), p) : g === 47 ? (e2.consume(g), l = true, C) : g === 63 ? (e2.consume(g), u = 3, r.interrupt ? n : m) : W(g) ? (e2.consume(g), i = String.fromCharCode(g), I) : t(g);
  }
  function p(g) {
    return g === 45 ? (e2.consume(g), u = 2, h) : g === 91 ? (e2.consume(g), u = 5, o = 0, k) : W(g) ? (e2.consume(g), u = 4, r.interrupt ? n : m) : t(g);
  }
  function h(g) {
    return g === 45 ? (e2.consume(g), r.interrupt ? n : m) : t(g);
  }
  function k(g) {
    const te = "CDATA[";
    return g === te.charCodeAt(o++) ? (e2.consume(g), o === te.length ? r.interrupt ? n : A : k) : t(g);
  }
  function C(g) {
    return W(g) ? (e2.consume(g), i = String.fromCharCode(g), I) : t(g);
  }
  function I(g) {
    if (g === null || g === 47 || g === 62 || q(g)) {
      const te = g === 47, me = i.toLowerCase();
      return !te && !l && qt.includes(me) ? (u = 1, r.interrupt ? n(g) : A(g)) : oi.includes(i.toLowerCase()) ? (u = 6, te ? (e2.consume(g), x) : r.interrupt ? n(g) : A(g)) : (u = 7, r.interrupt && !r.parser.lazy[r.now().line] ? t(g) : l ? E(g) : w(g));
    }
    return g === 45 || Y(g) ? (e2.consume(g), i += String.fromCharCode(g), I) : t(g);
  }
  function x(g) {
    return g === 62 ? (e2.consume(g), r.interrupt ? n : A) : t(g);
  }
  function E(g) {
    return _(g) ? (e2.consume(g), E) : d(g);
  }
  function w(g) {
    return g === 47 ? (e2.consume(g), d) : g === 58 || g === 95 || W(g) ? (e2.consume(g), L) : _(g) ? (e2.consume(g), w) : d(g);
  }
  function L(g) {
    return g === 45 || g === 46 || g === 58 || g === 95 || Y(g) ? (e2.consume(g), L) : P(g);
  }
  function P(g) {
    return g === 61 ? (e2.consume(g), y) : _(g) ? (e2.consume(g), P) : w(g);
  }
  function y(g) {
    return g === null || g === 60 || g === 61 || g === 62 || g === 96 ? t(g) : g === 34 || g === 39 ? (e2.consume(g), a = g, M) : _(g) ? (e2.consume(g), y) : H(g);
  }
  function M(g) {
    return g === a ? (e2.consume(g), a = null, O) : g === null || T(g) ? t(g) : (e2.consume(g), M);
  }
  function H(g) {
    return g === null || g === 34 || g === 39 || g === 47 || g === 60 || g === 61 || g === 62 || g === 96 || q(g) ? P(g) : (e2.consume(g), H);
  }
  function O(g) {
    return g === 47 || g === 62 || _(g) ? w(g) : t(g);
  }
  function d(g) {
    return g === 62 ? (e2.consume(g), z) : t(g);
  }
  function z(g) {
    return g === null || T(g) ? A(g) : _(g) ? (e2.consume(g), z) : t(g);
  }
  function A(g) {
    return g === 45 && u === 2 ? (e2.consume(g), U) : g === 60 && u === 1 ? (e2.consume(g), v) : g === 62 && u === 4 ? (e2.consume(g), ee) : g === 63 && u === 3 ? (e2.consume(g), m) : g === 93 && u === 5 ? (e2.consume(g), le) : T(g) && (u === 6 || u === 7) ? (e2.exit("htmlFlowData"), e2.check(si, oe, N)(g)) : g === null || T(g) ? (e2.exit("htmlFlowData"), N(g)) : (e2.consume(g), A);
  }
  function N(g) {
    return e2.check(ci, V, oe)(g);
  }
  function V(g) {
    return e2.enter("lineEnding"), e2.consume(g), e2.exit("lineEnding"), B;
  }
  function B(g) {
    return g === null || T(g) ? N(g) : (e2.enter("htmlFlowData"), A(g));
  }
  function U(g) {
    return g === 45 ? (e2.consume(g), m) : A(g);
  }
  function v(g) {
    return g === 47 ? (e2.consume(g), i = "", X) : A(g);
  }
  function X(g) {
    if (g === 62) {
      const te = i.toLowerCase();
      return qt.includes(te) ? (e2.consume(g), ee) : A(g);
    }
    return W(g) && i.length < 8 ? (e2.consume(g), i += String.fromCharCode(g), X) : A(g);
  }
  function le(g) {
    return g === 93 ? (e2.consume(g), m) : A(g);
  }
  function m(g) {
    return g === 62 ? (e2.consume(g), ee) : g === 45 && u === 2 ? (e2.consume(g), m) : A(g);
  }
  function ee(g) {
    return g === null || T(g) ? (e2.exit("htmlFlowData"), oe(g)) : (e2.consume(g), ee);
  }
  function oe(g) {
    return e2.exit("htmlFlow"), n(g);
  }
}
function pi(e2, n, t) {
  const r = this;
  return u;
  function u(i) {
    return T(i) ? (e2.enter("lineEnding"), e2.consume(i), e2.exit("lineEnding"), l) : t(i);
  }
  function l(i) {
    return r.parser.lazy[r.now().line] ? t(i) : n(i);
  }
}
function mi(e2, n, t) {
  return r;
  function r(u) {
    return e2.enter("lineEnding"), e2.consume(u), e2.exit("lineEnding"), e2.attempt(Pe, n, t);
  }
}
const gi = { name: "htmlText", tokenize: ki };
function ki(e2, n, t) {
  const r = this;
  let u, l, i;
  return o;
  function o(m) {
    return e2.enter("htmlText"), e2.enter("htmlTextData"), e2.consume(m), a;
  }
  function a(m) {
    return m === 33 ? (e2.consume(m), s) : m === 47 ? (e2.consume(m), P) : m === 63 ? (e2.consume(m), w) : W(m) ? (e2.consume(m), H) : t(m);
  }
  function s(m) {
    return m === 45 ? (e2.consume(m), f) : m === 91 ? (e2.consume(m), l = 0, k) : W(m) ? (e2.consume(m), E) : t(m);
  }
  function f(m) {
    return m === 45 ? (e2.consume(m), h) : t(m);
  }
  function c(m) {
    return m === null ? t(m) : m === 45 ? (e2.consume(m), p) : T(m) ? (i = c, v(m)) : (e2.consume(m), c);
  }
  function p(m) {
    return m === 45 ? (e2.consume(m), h) : c(m);
  }
  function h(m) {
    return m === 62 ? U(m) : m === 45 ? p(m) : c(m);
  }
  function k(m) {
    const ee = "CDATA[";
    return m === ee.charCodeAt(l++) ? (e2.consume(m), l === ee.length ? C : k) : t(m);
  }
  function C(m) {
    return m === null ? t(m) : m === 93 ? (e2.consume(m), I) : T(m) ? (i = C, v(m)) : (e2.consume(m), C);
  }
  function I(m) {
    return m === 93 ? (e2.consume(m), x) : C(m);
  }
  function x(m) {
    return m === 62 ? U(m) : m === 93 ? (e2.consume(m), x) : C(m);
  }
  function E(m) {
    return m === null || m === 62 ? U(m) : T(m) ? (i = E, v(m)) : (e2.consume(m), E);
  }
  function w(m) {
    return m === null ? t(m) : m === 63 ? (e2.consume(m), L) : T(m) ? (i = w, v(m)) : (e2.consume(m), w);
  }
  function L(m) {
    return m === 62 ? U(m) : w(m);
  }
  function P(m) {
    return W(m) ? (e2.consume(m), y) : t(m);
  }
  function y(m) {
    return m === 45 || Y(m) ? (e2.consume(m), y) : M(m);
  }
  function M(m) {
    return T(m) ? (i = M, v(m)) : _(m) ? (e2.consume(m), M) : U(m);
  }
  function H(m) {
    return m === 45 || Y(m) ? (e2.consume(m), H) : m === 47 || m === 62 || q(m) ? O(m) : t(m);
  }
  function O(m) {
    return m === 47 ? (e2.consume(m), U) : m === 58 || m === 95 || W(m) ? (e2.consume(m), d) : T(m) ? (i = O, v(m)) : _(m) ? (e2.consume(m), O) : U(m);
  }
  function d(m) {
    return m === 45 || m === 46 || m === 58 || m === 95 || Y(m) ? (e2.consume(m), d) : z(m);
  }
  function z(m) {
    return m === 61 ? (e2.consume(m), A) : T(m) ? (i = z, v(m)) : _(m) ? (e2.consume(m), z) : O(m);
  }
  function A(m) {
    return m === null || m === 60 || m === 61 || m === 62 || m === 96 ? t(m) : m === 34 || m === 39 ? (e2.consume(m), u = m, N) : T(m) ? (i = A, v(m)) : _(m) ? (e2.consume(m), A) : (e2.consume(m), V);
  }
  function N(m) {
    return m === u ? (e2.consume(m), u = void 0, B) : m === null ? t(m) : T(m) ? (i = N, v(m)) : (e2.consume(m), N);
  }
  function V(m) {
    return m === null || m === 34 || m === 39 || m === 60 || m === 61 || m === 96 ? t(m) : m === 47 || m === 62 || q(m) ? O(m) : (e2.consume(m), V);
  }
  function B(m) {
    return m === 47 || m === 62 || q(m) ? O(m) : t(m);
  }
  function U(m) {
    return m === 62 ? (e2.consume(m), e2.exit("htmlTextData"), e2.exit("htmlText"), n) : t(m);
  }
  function v(m) {
    return e2.exit("htmlTextData"), e2.enter("lineEnding"), e2.consume(m), e2.exit("lineEnding"), X;
  }
  function X(m) {
    return _(m) ? R(e2, le, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(m) : le(m);
  }
  function le(m) {
    return e2.enter("htmlTextData"), i(m);
  }
}
const ht = { name: "labelEnd", resolveAll: yi, resolveTo: wi, tokenize: Si }, di = { tokenize: Ci }, xi = { tokenize: Ii }, bi = { tokenize: Ei };
function yi(e2) {
  let n = -1;
  const t = [];
  for (; ++n < e2.length; ) {
    const r = e2[n][1];
    if (t.push(e2[n]), r.type === "labelImage" || r.type === "labelLink" || r.type === "labelEnd") {
      const u = r.type === "labelImage" ? 4 : 2;
      r.type = "data", n += u;
    }
  }
  return e2.length !== t.length && J(e2, 0, e2.length, t), e2;
}
function wi(e2, n) {
  let t = e2.length, r = 0, u, l, i, o;
  for (; t--; ) if (u = e2[t][1], l) {
    if (u.type === "link" || u.type === "labelLink" && u._inactive) break;
    e2[t][0] === "enter" && u.type === "labelLink" && (u._inactive = true);
  } else if (i) {
    if (e2[t][0] === "enter" && (u.type === "labelImage" || u.type === "labelLink") && !u._balanced && (l = t, u.type !== "labelLink")) {
      r = 2;
      break;
    }
  } else u.type === "labelEnd" && (i = t);
  const a = { type: e2[l][1].type === "labelLink" ? "link" : "image", start: { ...e2[l][1].start }, end: { ...e2[e2.length - 1][1].end } }, s = { type: "label", start: { ...e2[l][1].start }, end: { ...e2[i][1].end } }, f = { type: "labelText", start: { ...e2[l + r + 2][1].end }, end: { ...e2[i - 2][1].start } };
  return o = [["enter", a, n], ["enter", s, n]], o = K(o, e2.slice(l + 1, l + r + 3)), o = K(o, [["enter", f, n]]), o = K(o, qe(n.parser.constructs.insideSpan.null, e2.slice(l + r + 4, i - 3), n)), o = K(o, [["exit", f, n], e2[i - 2], e2[i - 1], ["exit", s, n]]), o = K(o, e2.slice(i + 1)), o = K(o, [["exit", a, n]]), J(e2, l, e2.length, o), e2;
}
function Si(e2, n, t) {
  const r = this;
  let u = r.events.length, l, i;
  for (; u--; ) if ((r.events[u][1].type === "labelImage" || r.events[u][1].type === "labelLink") && !r.events[u][1]._balanced) {
    l = r.events[u][1];
    break;
  }
  return o;
  function o(p) {
    return l ? l._inactive ? c(p) : (i = r.parser.defined.includes(re(r.sliceSerialize({ start: l.end, end: r.now() }))), e2.enter("labelEnd"), e2.enter("labelMarker"), e2.consume(p), e2.exit("labelMarker"), e2.exit("labelEnd"), a) : t(p);
  }
  function a(p) {
    return p === 40 ? e2.attempt(di, f, i ? f : c)(p) : p === 91 ? e2.attempt(xi, f, i ? s : c)(p) : i ? f(p) : c(p);
  }
  function s(p) {
    return e2.attempt(bi, f, c)(p);
  }
  function f(p) {
    return n(p);
  }
  function c(p) {
    return l._balanced = true, t(p);
  }
}
function Ci(e2, n, t) {
  return r;
  function r(c) {
    return e2.enter("resource"), e2.enter("resourceMarker"), e2.consume(c), e2.exit("resourceMarker"), u;
  }
  function u(c) {
    return q(c) ? Te(e2, l)(c) : l(c);
  }
  function l(c) {
    return c === 41 ? f(c) : ln(e2, i, o, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(c);
  }
  function i(c) {
    return q(c) ? Te(e2, a)(c) : f(c);
  }
  function o(c) {
    return t(c);
  }
  function a(c) {
    return c === 34 || c === 39 || c === 40 ? an(e2, s, t, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(c) : f(c);
  }
  function s(c) {
    return q(c) ? Te(e2, f)(c) : f(c);
  }
  function f(c) {
    return c === 41 ? (e2.enter("resourceMarker"), e2.consume(c), e2.exit("resourceMarker"), e2.exit("resource"), n) : t(c);
  }
}
function Ii(e2, n, t) {
  const r = this;
  return u;
  function u(o) {
    return on.call(r, e2, l, i, "reference", "referenceMarker", "referenceString")(o);
  }
  function l(o) {
    return r.parser.defined.includes(re(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? n(o) : t(o);
  }
  function i(o) {
    return t(o);
  }
}
function Ei(e2, n, t) {
  return r;
  function r(l) {
    return e2.enter("reference"), e2.enter("referenceMarker"), e2.consume(l), e2.exit("referenceMarker"), u;
  }
  function u(l) {
    return l === 93 ? (e2.enter("referenceMarker"), e2.consume(l), e2.exit("referenceMarker"), e2.exit("reference"), n) : t(l);
  }
}
const zi = { name: "labelStartImage", resolveAll: ht.resolveAll, tokenize: Ai };
function Ai(e2, n, t) {
  const r = this;
  return u;
  function u(o) {
    return e2.enter("labelImage"), e2.enter("labelImageMarker"), e2.consume(o), e2.exit("labelImageMarker"), l;
  }
  function l(o) {
    return o === 91 ? (e2.enter("labelMarker"), e2.consume(o), e2.exit("labelMarker"), e2.exit("labelImage"), i) : t(o);
  }
  function i(o) {
    return o === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? t(o) : n(o);
  }
}
const Ti = { name: "labelStartLink", resolveAll: ht.resolveAll, tokenize: Fi };
function Fi(e2, n, t) {
  const r = this;
  return u;
  function u(i) {
    return e2.enter("labelLink"), e2.enter("labelMarker"), e2.consume(i), e2.exit("labelMarker"), e2.exit("labelLink"), l;
  }
  function l(i) {
    return i === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? t(i) : n(i);
  }
}
const Je = { name: "lineEnding", tokenize: Li };
function Li(e2, n) {
  return t;
  function t(r) {
    return e2.enter("lineEnding"), e2.consume(r), e2.exit("lineEnding"), R(e2, n, "linePrefix");
  }
}
const Be = { name: "thematicBreak", tokenize: Pi };
function Pi(e2, n, t) {
  let r = 0, u;
  return l;
  function l(s) {
    return e2.enter("thematicBreak"), i(s);
  }
  function i(s) {
    return u = s, o(s);
  }
  function o(s) {
    return s === u ? (e2.enter("thematicBreakSequence"), a(s)) : r >= 3 && (s === null || T(s)) ? (e2.exit("thematicBreak"), n(s)) : t(s);
  }
  function a(s) {
    return s === u ? (e2.consume(s), r++, a) : (e2.exit("thematicBreakSequence"), _(s) ? R(e2, o, "whitespace")(s) : o(s));
  }
}
const Q = { continuation: { tokenize: Mi }, exit: Oi, name: "list", tokenize: Ri }, _i = { partial: true, tokenize: Ni }, Di = { partial: true, tokenize: Bi };
function Ri(e2, n, t) {
  const r = this, u = r.events[r.events.length - 1];
  let l = u && u[1].type === "linePrefix" ? u[2].sliceSerialize(u[1], true).length : 0, i = 0;
  return o;
  function o(h) {
    const k = r.containerState.type || (h === 42 || h === 43 || h === 45 ? "listUnordered" : "listOrdered");
    if (k === "listUnordered" ? !r.containerState.marker || h === r.containerState.marker : ut(h)) {
      if (r.containerState.type || (r.containerState.type = k, e2.enter(k, { _container: true })), k === "listUnordered") return e2.enter("listItemPrefix"), h === 42 || h === 45 ? e2.check(Be, t, s)(h) : s(h);
      if (!r.interrupt || h === 49) return e2.enter("listItemPrefix"), e2.enter("listItemValue"), a(h);
    }
    return t(h);
  }
  function a(h) {
    return ut(h) && ++i < 10 ? (e2.consume(h), a) : (!r.interrupt || i < 2) && (r.containerState.marker ? h === r.containerState.marker : h === 41 || h === 46) ? (e2.exit("listItemValue"), s(h)) : t(h);
  }
  function s(h) {
    return e2.enter("listItemMarker"), e2.consume(h), e2.exit("listItemMarker"), r.containerState.marker = r.containerState.marker || h, e2.check(Pe, r.interrupt ? t : f, e2.attempt(_i, p, c));
  }
  function f(h) {
    return r.containerState.initialBlankLine = true, l++, p(h);
  }
  function c(h) {
    return _(h) ? (e2.enter("listItemPrefixWhitespace"), e2.consume(h), e2.exit("listItemPrefixWhitespace"), p) : t(h);
  }
  function p(h) {
    return r.containerState.size = l + r.sliceSerialize(e2.exit("listItemPrefix"), true).length, n(h);
  }
}
function Mi(e2, n, t) {
  const r = this;
  return r.containerState._closeFlow = void 0, e2.check(Pe, u, l);
  function u(o) {
    return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine, R(e2, n, "listItemIndent", r.containerState.size + 1)(o);
  }
  function l(o) {
    return r.containerState.furtherBlankLines || !_(o) ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, i(o)) : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, e2.attempt(Di, n, i)(o));
  }
  function i(o) {
    return r.containerState._closeFlow = true, r.interrupt = void 0, R(e2, e2.attempt(Q, n, t), "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(o);
  }
}
function Bi(e2, n, t) {
  const r = this;
  return R(e2, u, "listItemIndent", r.containerState.size + 1);
  function u(l) {
    const i = r.events[r.events.length - 1];
    return i && i[1].type === "listItemIndent" && i[2].sliceSerialize(i[1], true).length === r.containerState.size ? n(l) : t(l);
  }
}
function Oi(e2) {
  e2.exit(this.containerState.type);
}
function Ni(e2, n, t) {
  const r = this;
  return R(e2, u, "listItemPrefixWhitespace", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
  function u(l) {
    const i = r.events[r.events.length - 1];
    return !_(l) && i && i[1].type === "listItemPrefixWhitespace" ? n(l) : t(l);
  }
}
const Ht = { name: "setextUnderline", resolveTo: ji, tokenize: qi };
function ji(e2, n) {
  let t = e2.length, r, u, l;
  for (; t--; ) if (e2[t][0] === "enter") {
    if (e2[t][1].type === "content") {
      r = t;
      break;
    }
    e2[t][1].type === "paragraph" && (u = t);
  } else e2[t][1].type === "content" && e2.splice(t, 1), !l && e2[t][1].type === "definition" && (l = t);
  const i = { type: "setextHeading", start: { ...e2[r][1].start }, end: { ...e2[e2.length - 1][1].end } };
  return e2[u][1].type = "setextHeadingText", l ? (e2.splice(u, 0, ["enter", i, n]), e2.splice(l + 1, 0, ["exit", e2[r][1], n]), e2[r][1].end = { ...e2[l][1].end }) : e2[r][1] = i, e2.push(["exit", i, n]), e2;
}
function qi(e2, n, t) {
  const r = this;
  let u;
  return l;
  function l(s) {
    let f = r.events.length, c;
    for (; f--; ) if (r.events[f][1].type !== "lineEnding" && r.events[f][1].type !== "linePrefix" && r.events[f][1].type !== "content") {
      c = r.events[f][1].type === "paragraph";
      break;
    }
    return !r.parser.lazy[r.now().line] && (r.interrupt || c) ? (e2.enter("setextHeadingLine"), u = s, i(s)) : t(s);
  }
  function i(s) {
    return e2.enter("setextHeadingLineSequence"), o(s);
  }
  function o(s) {
    return s === u ? (e2.consume(s), o) : (e2.exit("setextHeadingLineSequence"), _(s) ? R(e2, a, "lineSuffix")(s) : a(s));
  }
  function a(s) {
    return s === null || T(s) ? (e2.exit("setextHeadingLine"), n(s)) : t(s);
  }
}
const Hi = { tokenize: Vi };
function Vi(e2) {
  const n = this, t = e2.attempt(Pe, r, e2.attempt(this.parser.constructs.flowInitial, u, R(e2, e2.attempt(this.parser.constructs.flow, u, e2.attempt(Qr, u)), "linePrefix")));
  return t;
  function r(l) {
    if (l === null) {
      e2.consume(l);
      return;
    }
    return e2.enter("lineEndingBlank"), e2.consume(l), e2.exit("lineEndingBlank"), n.currentConstruct = void 0, t;
  }
  function u(l) {
    if (l === null) {
      e2.consume(l);
      return;
    }
    return e2.enter("lineEnding"), e2.consume(l), e2.exit("lineEnding"), n.currentConstruct = void 0, t;
  }
}
const vi = { resolveAll: cn() }, $i = sn("string"), Ui = sn("text");
function sn(e2) {
  return { resolveAll: cn(e2 === "text" ? Wi : void 0), tokenize: n };
  function n(t) {
    const r = this, u = this.parser.constructs[e2], l = t.attempt(u, i, o);
    return i;
    function i(f) {
      return s(f) ? l(f) : o(f);
    }
    function o(f) {
      if (f === null) {
        t.consume(f);
        return;
      }
      return t.enter("data"), t.consume(f), a;
    }
    function a(f) {
      return s(f) ? (t.exit("data"), l(f)) : (t.consume(f), a);
    }
    function s(f) {
      if (f === null) return true;
      const c = u[f];
      let p = -1;
      if (c) for (; ++p < c.length; ) {
        const h = c[p];
        if (!h.previous || h.previous.call(r, r.previous)) return true;
      }
      return false;
    }
  }
}
function cn(e2) {
  return n;
  function n(t, r) {
    let u = -1, l;
    for (; ++u <= t.length; ) l === void 0 ? t[u] && t[u][1].type === "data" && (l = u, u++) : (!t[u] || t[u][1].type !== "data") && (u !== l + 2 && (t[l][1].end = t[u - 1][1].end, t.splice(l + 2, u - l - 2), u = l + 2), l = void 0);
    return e2 ? e2(t, r) : t;
  }
}
function Wi(e2, n) {
  let t = 0;
  for (; ++t <= e2.length; ) if ((t === e2.length || e2[t][1].type === "lineEnding") && e2[t - 1][1].type === "data") {
    const r = e2[t - 1][1], u = n.sliceStream(r);
    let l = u.length, i = -1, o = 0, a;
    for (; l--; ) {
      const s = u[l];
      if (typeof s == "string") {
        for (i = s.length; s.charCodeAt(i - 1) === 32; ) o++, i--;
        if (i) break;
        i = -1;
      } else if (s === -2) a = true, o++;
      else if (s !== -1) {
        l++;
        break;
      }
    }
    if (n._contentTypeTextTrailing && t === e2.length && (o = 0), o) {
      const s = { type: t === e2.length || a || o < 2 ? "lineSuffix" : "hardBreakTrailing", start: { _bufferIndex: l ? i : r.start._bufferIndex + i, _index: r.start._index + l, line: r.end.line, column: r.end.column - o, offset: r.end.offset - o }, end: { ...r.end } };
      r.end = { ...s.start }, r.start.offset === r.end.offset ? Object.assign(r, s) : (e2.splice(t, 0, ["enter", s, n], ["exit", s, n]), t += 2);
    }
    t++;
  }
  return e2;
}
const Qi = { 42: Q, 43: Q, 45: Q, 48: Q, 49: Q, 50: Q, 51: Q, 52: Q, 53: Q, 54: Q, 55: Q, 56: Q, 57: Q, 62: tn }, Yi = { 91: Kr }, Gi = { [-2]: Ze, [-1]: Ze, 32: Ze }, Zi = { 35: ii, 42: Be, 45: [Ht, Be], 60: ai, 61: Ht, 95: Be, 96: jt, 126: jt }, Ji = { 38: rn, 92: nn }, Ki = { [-5]: Je, [-4]: Je, [-3]: Je, 33: zi, 38: rn, 42: lt, 60: [Tr, gi], 91: Ti, 92: [ni, nn], 93: ht, 95: lt, 96: Hr }, Xi = { null: [lt, vi] }, eu = { null: [42, 95] }, tu = { null: [] }, nu = Object.freeze(Object.defineProperty({ __proto__: null, attentionMarkers: eu, contentInitial: Yi, disable: tu, document: Qi, flow: Zi, flowInitial: Gi, insideSpan: Xi, string: Ji, text: Ki }, Symbol.toStringTag, { value: "Module" }));
function ru(e2, n, t) {
  let r = { _bufferIndex: -1, _index: 0, line: t && t.line || 1, column: t && t.column || 1, offset: t && t.offset || 0 };
  const u = {}, l = [];
  let i = [], o = [];
  const a = { attempt: M(P), check: M(y), consume: E, enter: w, exit: L, interrupt: M(y, { interrupt: true }) }, s = { code: null, containerState: {}, defineSkip: C, events: [], now: k, parser: e2, previous: null, sliceSerialize: p, sliceStream: h, write: c };
  let f = n.tokenize.call(s, a);
  return n.resolveAll && l.push(n), s;
  function c(z) {
    return i = K(i, z), I(), i[i.length - 1] !== null ? [] : (H(n, 0), s.events = qe(l, s.events, s), s.events);
  }
  function p(z, A) {
    return uu(h(z), A);
  }
  function h(z) {
    return iu(i, z);
  }
  function k() {
    const { _bufferIndex: z, _index: A, line: N, column: V, offset: B } = r;
    return { _bufferIndex: z, _index: A, line: N, column: V, offset: B };
  }
  function C(z) {
    u[z.line] = z.column, d();
  }
  function I() {
    let z;
    for (; r._index < i.length; ) {
      const A = i[r._index];
      if (typeof A == "string") for (z = r._index, r._bufferIndex < 0 && (r._bufferIndex = 0); r._index === z && r._bufferIndex < A.length; ) x(A.charCodeAt(r._bufferIndex));
      else x(A);
    }
  }
  function x(z) {
    f = f(z);
  }
  function E(z) {
    T(z) ? (r.line++, r.column = 1, r.offset += z === -3 ? 2 : 1, d()) : z !== -1 && (r.column++, r.offset++), r._bufferIndex < 0 ? r._index++ : (r._bufferIndex++, r._bufferIndex === i[r._index].length && (r._bufferIndex = -1, r._index++)), s.previous = z;
  }
  function w(z, A) {
    const N = A || {};
    return N.type = z, N.start = k(), s.events.push(["enter", N, s]), o.push(N), N;
  }
  function L(z) {
    const A = o.pop();
    return A.end = k(), s.events.push(["exit", A, s]), A;
  }
  function P(z, A) {
    H(z, A.from);
  }
  function y(z, A) {
    A.restore();
  }
  function M(z, A) {
    return N;
    function N(V, B, U) {
      let v, X, le, m;
      return Array.isArray(V) ? oe(V) : "tokenize" in V ? oe([V]) : ee(V);
      function ee($) {
        return Ce;
        function Ce(fe) {
          const xe = fe !== null && $[fe], be = fe !== null && $.null, _e = [...Array.isArray(xe) ? xe : xe ? [xe] : [], ...Array.isArray(be) ? be : be ? [be] : []];
          return oe(_e)(fe);
        }
      }
      function oe($) {
        return v = $, X = 0, $.length === 0 ? U : g($[X]);
      }
      function g($) {
        return Ce;
        function Ce(fe) {
          return m = O(), le = $, $.partial || (s.currentConstruct = $), $.name && s.parser.constructs.disable.null.includes($.name) ? me() : $.tokenize.call(A ? Object.assign(Object.create(s), A) : s, a, te, me)(fe);
        }
      }
      function te($) {
        return z(le, m), B;
      }
      function me($) {
        return m.restore(), ++X < v.length ? g(v[X]) : U;
      }
    }
  }
  function H(z, A) {
    z.resolveAll && !l.includes(z) && l.push(z), z.resolve && J(s.events, A, s.events.length - A, z.resolve(s.events.slice(A), s)), z.resolveTo && (s.events = z.resolveTo(s.events, s));
  }
  function O() {
    const z = k(), A = s.previous, N = s.currentConstruct, V = s.events.length, B = Array.from(o);
    return { from: V, restore: U };
    function U() {
      r = z, s.previous = A, s.currentConstruct = N, s.events.length = V, o = B, d();
    }
  }
  function d() {
    r.line in u && r.column < 2 && (r.column = u[r.line], r.offset += u[r.line] - 1);
  }
}
function iu(e2, n) {
  const t = n.start._index, r = n.start._bufferIndex, u = n.end._index, l = n.end._bufferIndex;
  let i;
  if (t === u) i = [e2[t].slice(r, l)];
  else {
    if (i = e2.slice(t, u), r > -1) {
      const o = i[0];
      typeof o == "string" ? i[0] = o.slice(r) : i.shift();
    }
    l > 0 && i.push(e2[u].slice(0, l));
  }
  return i;
}
function uu(e2, n) {
  let t = -1;
  const r = [];
  let u;
  for (; ++t < e2.length; ) {
    const l = e2[t];
    let i;
    if (typeof l == "string") i = l;
    else switch (l) {
      case -5: {
        i = "\r";
        break;
      }
      case -4: {
        i = `
`;
        break;
      }
      case -3: {
        i = `\r
`;
        break;
      }
      case -2: {
        i = n ? " " : "	";
        break;
      }
      case -1: {
        if (!n && u) continue;
        i = " ";
        break;
      }
      default:
        i = String.fromCharCode(l);
    }
    u = l === -2, r.push(i);
  }
  return r.join("");
}
function lu(e2) {
  const r = { constructs: Xt([nu, ...(e2 || {}).extensions || []]), content: u(wr), defined: [], document: u(Cr), flow: u(Hi), lazy: {}, string: u($i), text: u(Ui) };
  return r;
  function u(l) {
    return i;
    function i(o) {
      return ru(r, l, o);
    }
  }
}
function ou(e2) {
  for (; !un(e2); ) ;
  return e2;
}
const Vt = /[\0\t\n\r]/g;
function au() {
  let e2 = 1, n = "", t = true, r;
  return u;
  function u(l, i, o) {
    const a = [];
    let s, f, c, p, h;
    for (l = n + (typeof l == "string" ? l.toString() : new TextDecoder(i || void 0).decode(l)), c = 0, n = "", t && (l.charCodeAt(0) === 65279 && c++, t = void 0); c < l.length; ) {
      if (Vt.lastIndex = c, s = Vt.exec(l), p = s && s.index !== void 0 ? s.index : l.length, h = l.charCodeAt(p), !s) {
        n = l.slice(c);
        break;
      }
      if (h === 10 && c === p && r) a.push(-3), r = void 0;
      else switch (r && (a.push(-5), r = void 0), c < p && (a.push(l.slice(c, p)), e2 += p - c), h) {
        case 0: {
          a.push(65533), e2++;
          break;
        }
        case 9: {
          for (f = Math.ceil(e2 / 4) * 4, a.push(-2); e2++ < f; ) a.push(-1);
          break;
        }
        case 10: {
          a.push(-4), e2 = 1;
          break;
        }
        default:
          r = true, e2 = 1;
      }
      c = p + 1;
    }
    return o && (r && a.push(-5), n && a.push(n), a.push(null)), a;
  }
}
const su = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function cu(e2) {
  return e2.replace(su, fu);
}
function fu(e2, n, t) {
  if (n) return n;
  if (t.charCodeAt(0) === 35) {
    const u = t.charCodeAt(1), l = u === 120 || u === 88;
    return en(t.slice(l ? 2 : 1), l ? 16 : 10);
  }
  return ft(t) || e2;
}
const fn = {}.hasOwnProperty;
function hu(e2, n, t) {
  return n && typeof n == "object" && (t = n, n = void 0), pu(t)(ou(lu(t).document().write(au()(e2, n, true))));
}
function pu(e2) {
  const n = { transforms: [], canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"], enter: { autolink: l(bt), autolinkProtocol: O, autolinkEmail: O, atxHeading: l(kt), blockQuote: l(be), characterEscape: O, characterReference: O, codeFenced: l(_e), codeFencedFenceInfo: i, codeFencedFenceMeta: i, codeIndented: l(_e, i), codeText: l(Nn, i), codeTextData: O, data: O, codeFlowValue: O, definition: l(jn), definitionDestinationString: i, definitionLabelString: i, definitionTitleString: i, emphasis: l(qn), hardBreakEscape: l(dt), hardBreakTrailing: l(dt), htmlFlow: l(xt, i), htmlFlowData: O, htmlText: l(xt, i), htmlTextData: O, image: l(Hn), label: i, link: l(bt), listItem: l(Vn), listItemValue: p, listOrdered: l(yt, c), listUnordered: l(yt), paragraph: l(vn), reference: g, referenceString: i, resourceDestinationString: i, resourceTitleString: i, setextHeading: l(kt), strong: l($n), thematicBreak: l(Wn) }, exit: { atxHeading: a(), atxHeadingSequence: P, autolink: a(), autolinkEmail: xe, autolinkProtocol: fe, blockQuote: a(), characterEscapeValue: d, characterReferenceMarkerHexadecimal: me, characterReferenceMarkerNumeric: me, characterReferenceValue: $, characterReference: Ce, codeFenced: a(I), codeFencedFence: C, codeFencedFenceInfo: h, codeFencedFenceMeta: k, codeFlowValue: d, codeIndented: a(x), codeText: a(B), codeTextData: d, data: d, definition: a(), definitionDestinationString: L, definitionLabelString: E, definitionTitleString: w, emphasis: a(), hardBreakEscape: a(A), hardBreakTrailing: a(A), htmlFlow: a(N), htmlFlowData: d, htmlText: a(V), htmlTextData: d, image: a(v), label: le, labelText: X, lineEnding: z, link: a(U), listItem: a(), listOrdered: a(), listUnordered: a(), paragraph: a(), referenceString: te, resourceDestinationString: m, resourceTitleString: ee, resource: oe, setextHeading: a(H), setextHeadingLineSequence: M, setextHeadingText: y, strong: a(), thematicBreak: a() } };
  hn(n, (e2 || {}).mdastExtensions || []);
  const t = {};
  return r;
  function r(b) {
    let S = { type: "root", children: [] };
    const F = { stack: [S], tokenStack: [], config: n, enter: o, exit: s, buffer: i, resume: f, data: t }, D = [];
    let j = -1;
    for (; ++j < b.length; ) if (b[j][1].type === "listOrdered" || b[j][1].type === "listUnordered") if (b[j][0] === "enter") D.push(j);
    else {
      const ne = D.pop();
      j = u(b, ne, j);
    }
    for (j = -1; ++j < b.length; ) {
      const ne = n[b[j][0]];
      fn.call(ne, b[j][1].type) && ne[b[j][1].type].call(Object.assign({ sliceSerialize: b[j][2].sliceSerialize }, F), b[j][1]);
    }
    if (F.tokenStack.length > 0) {
      const ne = F.tokenStack[F.tokenStack.length - 1];
      (ne[1] || vt).call(F, void 0, ne[0]);
    }
    for (S.position = { start: he(b.length > 0 ? b[0][1].start : { line: 1, column: 1, offset: 0 }), end: he(b.length > 0 ? b[b.length - 2][1].end : { line: 1, column: 1, offset: 0 }) }, j = -1; ++j < n.transforms.length; ) S = n.transforms[j](S) || S;
    return S;
  }
  function u(b, S, F) {
    let D = S - 1, j = -1, ne = false, ge, ae, Ie, Ee;
    for (; ++D <= F; ) {
      const Z = b[D];
      switch (Z[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote": {
          Z[0] === "enter" ? j++ : j--, Ee = void 0;
          break;
        }
        case "lineEndingBlank": {
          Z[0] === "enter" && (ge && !Ee && !j && !Ie && (Ie = D), Ee = void 0);
          break;
        }
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace":
          break;
        default:
          Ee = void 0;
      }
      if (!j && Z[0] === "enter" && Z[1].type === "listItemPrefix" || j === -1 && Z[0] === "exit" && (Z[1].type === "listUnordered" || Z[1].type === "listOrdered")) {
        if (ge) {
          let ye = D;
          for (ae = void 0; ye--; ) {
            const se = b[ye];
            if (se[1].type === "lineEnding" || se[1].type === "lineEndingBlank") {
              if (se[0] === "exit") continue;
              ae && (b[ae][1].type = "lineEndingBlank", ne = true), se[1].type = "lineEnding", ae = ye;
            } else if (!(se[1].type === "linePrefix" || se[1].type === "blockQuotePrefix" || se[1].type === "blockQuotePrefixWhitespace" || se[1].type === "blockQuoteMarker" || se[1].type === "listItemIndent")) break;
          }
          Ie && (!ae || Ie < ae) && (ge._spread = true), ge.end = Object.assign({}, ae ? b[ae][1].start : Z[1].end), b.splice(ae || D, 0, ["exit", ge, Z[2]]), D++, F++;
        }
        if (Z[1].type === "listItemPrefix") {
          const ye = { type: "listItem", _spread: false, start: Object.assign({}, Z[1].start), end: void 0 };
          ge = ye, b.splice(D, 0, ["enter", ye, Z[2]]), D++, F++, Ie = void 0, Ee = true;
        }
      }
    }
    return b[S][1]._spread = ne, F;
  }
  function l(b, S) {
    return F;
    function F(D) {
      o.call(this, b(D), D), S && S.call(this, D);
    }
  }
  function i() {
    this.stack.push({ type: "fragment", children: [] });
  }
  function o(b, S, F) {
    this.stack[this.stack.length - 1].children.push(b), this.stack.push(b), this.tokenStack.push([S, F || void 0]), b.position = { start: he(S.start), end: void 0 };
  }
  function a(b) {
    return S;
    function S(F) {
      b && b.call(this, F), s.call(this, F);
    }
  }
  function s(b, S) {
    const F = this.stack.pop(), D = this.tokenStack.pop();
    if (D) D[0].type !== b.type && (S ? S.call(this, b, D[0]) : (D[1] || vt).call(this, b, D[0]));
    else throw new Error("Cannot close `" + b.type + "` (" + Ae({ start: b.start, end: b.end }) + "): it\u2019s not open");
    F.position.end = he(b.end);
  }
  function f() {
    return ct(this.stack.pop());
  }
  function c() {
    this.data.expectingFirstListItemValue = true;
  }
  function p(b) {
    if (this.data.expectingFirstListItemValue) {
      const S = this.stack[this.stack.length - 2];
      S.start = Number.parseInt(this.sliceSerialize(b), 10), this.data.expectingFirstListItemValue = void 0;
    }
  }
  function h() {
    const b = this.resume(), S = this.stack[this.stack.length - 1];
    S.lang = b;
  }
  function k() {
    const b = this.resume(), S = this.stack[this.stack.length - 1];
    S.meta = b;
  }
  function C() {
    this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = true);
  }
  function I() {
    const b = this.resume(), S = this.stack[this.stack.length - 1];
    S.value = b.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0;
  }
  function x() {
    const b = this.resume(), S = this.stack[this.stack.length - 1];
    S.value = b.replace(/(\r?\n|\r)$/g, "");
  }
  function E(b) {
    const S = this.resume(), F = this.stack[this.stack.length - 1];
    F.label = S, F.identifier = re(this.sliceSerialize(b)).toLowerCase();
  }
  function w() {
    const b = this.resume(), S = this.stack[this.stack.length - 1];
    S.title = b;
  }
  function L() {
    const b = this.resume(), S = this.stack[this.stack.length - 1];
    S.url = b;
  }
  function P(b) {
    const S = this.stack[this.stack.length - 1];
    if (!S.depth) {
      const F = this.sliceSerialize(b).length;
      S.depth = F;
    }
  }
  function y() {
    this.data.setextHeadingSlurpLineEnding = true;
  }
  function M(b) {
    const S = this.stack[this.stack.length - 1];
    S.depth = this.sliceSerialize(b).codePointAt(0) === 61 ? 1 : 2;
  }
  function H() {
    this.data.setextHeadingSlurpLineEnding = void 0;
  }
  function O(b) {
    const F = this.stack[this.stack.length - 1].children;
    let D = F[F.length - 1];
    (!D || D.type !== "text") && (D = Un(), D.position = { start: he(b.start), end: void 0 }, F.push(D)), this.stack.push(D);
  }
  function d(b) {
    const S = this.stack.pop();
    S.value += this.sliceSerialize(b), S.position.end = he(b.end);
  }
  function z(b) {
    const S = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const F = S.children[S.children.length - 1];
      F.position.end = he(b.end), this.data.atHardBreak = void 0;
      return;
    }
    !this.data.setextHeadingSlurpLineEnding && n.canContainEols.includes(S.type) && (O.call(this, b), d.call(this, b));
  }
  function A() {
    this.data.atHardBreak = true;
  }
  function N() {
    const b = this.resume(), S = this.stack[this.stack.length - 1];
    S.value = b;
  }
  function V() {
    const b = this.resume(), S = this.stack[this.stack.length - 1];
    S.value = b;
  }
  function B() {
    const b = this.resume(), S = this.stack[this.stack.length - 1];
    S.value = b;
  }
  function U() {
    const b = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const S = this.data.referenceType || "shortcut";
      b.type += "Reference", b.referenceType = S, delete b.url, delete b.title;
    } else delete b.identifier, delete b.label;
    this.data.referenceType = void 0;
  }
  function v() {
    const b = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const S = this.data.referenceType || "shortcut";
      b.type += "Reference", b.referenceType = S, delete b.url, delete b.title;
    } else delete b.identifier, delete b.label;
    this.data.referenceType = void 0;
  }
  function X(b) {
    const S = this.sliceSerialize(b), F = this.stack[this.stack.length - 2];
    F.label = cu(S), F.identifier = re(S).toLowerCase();
  }
  function le() {
    const b = this.stack[this.stack.length - 1], S = this.resume(), F = this.stack[this.stack.length - 1];
    if (this.data.inReference = true, F.type === "link") {
      const D = b.children;
      F.children = D;
    } else F.alt = S;
  }
  function m() {
    const b = this.resume(), S = this.stack[this.stack.length - 1];
    S.url = b;
  }
  function ee() {
    const b = this.resume(), S = this.stack[this.stack.length - 1];
    S.title = b;
  }
  function oe() {
    this.data.inReference = void 0;
  }
  function g() {
    this.data.referenceType = "collapsed";
  }
  function te(b) {
    const S = this.resume(), F = this.stack[this.stack.length - 1];
    F.label = S, F.identifier = re(this.sliceSerialize(b)).toLowerCase(), this.data.referenceType = "full";
  }
  function me(b) {
    this.data.characterReferenceType = b.type;
  }
  function $(b) {
    const S = this.sliceSerialize(b), F = this.data.characterReferenceType;
    let D;
    F ? (D = en(S, F === "characterReferenceMarkerNumeric" ? 10 : 16), this.data.characterReferenceType = void 0) : D = ft(S);
    const j = this.stack[this.stack.length - 1];
    j.value += D;
  }
  function Ce(b) {
    const S = this.stack.pop();
    S.position.end = he(b.end);
  }
  function fe(b) {
    d.call(this, b);
    const S = this.stack[this.stack.length - 1];
    S.url = this.sliceSerialize(b);
  }
  function xe(b) {
    d.call(this, b);
    const S = this.stack[this.stack.length - 1];
    S.url = "mailto:" + this.sliceSerialize(b);
  }
  function be() {
    return { type: "blockquote", children: [] };
  }
  function _e() {
    return { type: "code", lang: null, meta: null, value: "" };
  }
  function Nn() {
    return { type: "inlineCode", value: "" };
  }
  function jn() {
    return { type: "definition", identifier: "", label: null, title: null, url: "" };
  }
  function qn() {
    return { type: "emphasis", children: [] };
  }
  function kt() {
    return { type: "heading", depth: 0, children: [] };
  }
  function dt() {
    return { type: "break" };
  }
  function xt() {
    return { type: "html", value: "" };
  }
  function Hn() {
    return { type: "image", title: null, url: "", alt: null };
  }
  function bt() {
    return { type: "link", title: null, url: "", children: [] };
  }
  function yt(b) {
    return { type: "list", ordered: b.type === "listOrdered", start: null, spread: b._spread, children: [] };
  }
  function Vn(b) {
    return { type: "listItem", spread: b._spread, checked: null, children: [] };
  }
  function vn() {
    return { type: "paragraph", children: [] };
  }
  function $n() {
    return { type: "strong", children: [] };
  }
  function Un() {
    return { type: "text", value: "" };
  }
  function Wn() {
    return { type: "thematicBreak" };
  }
}
function he(e2) {
  return { line: e2.line, column: e2.column, offset: e2.offset };
}
function hn(e2, n) {
  let t = -1;
  for (; ++t < n.length; ) {
    const r = n[t];
    Array.isArray(r) ? hn(e2, r) : mu(e2, r);
  }
}
function mu(e2, n) {
  let t;
  for (t in n) if (fn.call(n, t)) switch (t) {
    case "canContainEols": {
      const r = n[t];
      r && e2[t].push(...r);
      break;
    }
    case "transforms": {
      const r = n[t];
      r && e2[t].push(...r);
      break;
    }
    case "enter":
    case "exit": {
      const r = n[t];
      r && Object.assign(e2[t], r);
      break;
    }
  }
}
function vt(e2, n) {
  throw e2 ? new Error("Cannot close `" + e2.type + "` (" + Ae({ start: e2.start, end: e2.end }) + "): a different token (`" + n.type + "`, " + Ae({ start: n.start, end: n.end }) + ") is open") : new Error("Cannot close document, a token (`" + n.type + "`, " + Ae({ start: n.start, end: n.end }) + ") is still open");
}
function Oo(e2) {
  const n = this;
  n.parser = t;
  function t(r) {
    return hu(r, { ...n.data("settings"), ...e2, extensions: n.data("micromarkExtensions") || [], mdastExtensions: n.data("fromMarkdownExtensions") || [] });
  }
}
function $t(e2, n) {
  const t = String(e2);
  if (typeof n != "string") throw new TypeError("Expected character");
  let r = 0, u = t.indexOf(n);
  for (; u !== -1; ) r++, u = t.indexOf(n, u + n.length);
  return r;
}
function gu(e2) {
  if (typeof e2 != "string") throw new TypeError("Expected a string");
  return e2.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
const He = function(e2) {
  if (e2 == null) return bu;
  if (typeof e2 == "function") return Ve(e2);
  if (typeof e2 == "object") return Array.isArray(e2) ? ku(e2) : du(e2);
  if (typeof e2 == "string") return xu(e2);
  throw new Error("Expected function, string, or object as test");
};
function ku(e2) {
  const n = [];
  let t = -1;
  for (; ++t < e2.length; ) n[t] = He(e2[t]);
  return Ve(r);
  function r(...u) {
    let l = -1;
    for (; ++l < n.length; ) if (n[l].apply(this, u)) return true;
    return false;
  }
}
function du(e2) {
  const n = e2;
  return Ve(t);
  function t(r) {
    const u = r;
    let l;
    for (l in e2) if (u[l] !== n[l]) return false;
    return true;
  }
}
function xu(e2) {
  return Ve(n);
  function n(t) {
    return t && t.type === e2;
  }
}
function Ve(e2) {
  return n;
  function n(t, r, u) {
    return !!(yu(t) && e2.call(this, t, typeof r == "number" ? r : void 0, u || void 0));
  }
}
function bu() {
  return true;
}
function yu(e2) {
  return e2 !== null && typeof e2 == "object" && "type" in e2;
}
const pn = [], wu = true, ot = false, Su = "skip";
function mn(e2, n, t, r) {
  let u;
  typeof n == "function" && typeof t != "function" ? (r = t, t = n) : u = n;
  const l = He(u), i = r ? -1 : 1;
  o(e2, void 0, [])();
  function o(a, s, f) {
    const c = a && typeof a == "object" ? a : {};
    if (typeof c.type == "string") {
      const h = typeof c.tagName == "string" ? c.tagName : typeof c.name == "string" ? c.name : void 0;
      Object.defineProperty(p, "name", { value: "node (" + (a.type + (h ? "<" + h + ">" : "")) + ")" });
    }
    return p;
    function p() {
      let h = pn, k, C, I;
      if ((!n || l(a, s, f[f.length - 1] || void 0)) && (h = Cu(t(a, f)), h[0] === ot)) return h;
      if ("children" in a && a.children) {
        const x = a;
        if (x.children && h[0] !== Su) for (C = (r ? x.children.length : -1) + i, I = f.concat(x); C > -1 && C < x.children.length; ) {
          const E = x.children[C];
          if (k = o(E, C, I)(), k[0] === ot) return k;
          C = typeof k[1] == "number" ? k[1] : C + i;
        }
      }
      return h;
    }
  }
}
function Cu(e2) {
  return Array.isArray(e2) ? e2 : typeof e2 == "number" ? [wu, e2] : e2 == null ? pn : [e2];
}
function Iu(e2, n, t) {
  const u = He((t || {}).ignore || []), l = Eu(n);
  let i = -1;
  for (; ++i < l.length; ) mn(e2, "text", o);
  function o(s, f) {
    let c = -1, p;
    for (; ++c < f.length; ) {
      const h = f[c], k = p ? p.children : void 0;
      if (u(h, k ? k.indexOf(h) : void 0, p)) return;
      p = h;
    }
    if (p) return a(s, f);
  }
  function a(s, f) {
    const c = f[f.length - 1], p = l[i][0], h = l[i][1];
    let k = 0;
    const I = c.children.indexOf(s);
    let x = false, E = [];
    p.lastIndex = 0;
    let w = p.exec(s.value);
    for (; w; ) {
      const L = w.index, P = { index: w.index, input: w.input, stack: [...f, s] };
      let y = h(...w, P);
      if (typeof y == "string" && (y = y.length > 0 ? { type: "text", value: y } : void 0), y === false ? p.lastIndex = L + 1 : (k !== L && E.push({ type: "text", value: s.value.slice(k, L) }), Array.isArray(y) ? E.push(...y) : y && E.push(y), k = L + w[0].length, x = true), !p.global) break;
      w = p.exec(s.value);
    }
    return x ? (k < s.value.length && E.push({ type: "text", value: s.value.slice(k) }), c.children.splice(I, 1, ...E)) : E = [s], I + E.length;
  }
}
function Eu(e2) {
  const n = [];
  if (!Array.isArray(e2)) throw new TypeError("Expected find and replace tuple or list of tuples");
  const t = !e2[0] || Array.isArray(e2[0]) ? e2 : [e2];
  let r = -1;
  for (; ++r < t.length; ) {
    const u = t[r];
    n.push([zu(u[0]), Au(u[1])]);
  }
  return n;
}
function zu(e2) {
  return typeof e2 == "string" ? new RegExp(gu(e2), "g") : e2;
}
function Au(e2) {
  return typeof e2 == "function" ? e2 : function() {
    return e2;
  };
}
const Ke = "phrasing", Xe = ["autolink", "link", "image", "label"];
function Tu() {
  return { transforms: [Mu], enter: { literalAutolink: Lu, literalAutolinkEmail: et, literalAutolinkHttp: et, literalAutolinkWww: et }, exit: { literalAutolink: Ru, literalAutolinkEmail: Du, literalAutolinkHttp: Pu, literalAutolinkWww: _u } };
}
function Fu() {
  return { unsafe: [{ character: "@", before: "[+\\-.\\w]", after: "[\\-.\\w]", inConstruct: Ke, notInConstruct: Xe }, { character: ".", before: "[Ww]", after: "[\\-.\\w]", inConstruct: Ke, notInConstruct: Xe }, { character: ":", before: "[ps]", after: "\\/", inConstruct: Ke, notInConstruct: Xe }] };
}
function Lu(e2) {
  this.enter({ type: "link", title: null, url: "", children: [] }, e2);
}
function et(e2) {
  this.config.enter.autolinkProtocol.call(this, e2);
}
function Pu(e2) {
  this.config.exit.autolinkProtocol.call(this, e2);
}
function _u(e2) {
  this.config.exit.data.call(this, e2);
  const n = this.stack[this.stack.length - 1];
  n.type, n.url = "http://" + this.sliceSerialize(e2);
}
function Du(e2) {
  this.config.exit.autolinkEmail.call(this, e2);
}
function Ru(e2) {
  this.exit(e2);
}
function Mu(e2) {
  Iu(e2, [[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, Bu], [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, Ou]], { ignore: ["link", "linkReference"] });
}
function Bu(e2, n, t, r, u) {
  let l = "";
  if (!gn(u) || (/^w/i.test(n) && (t = n + t, n = "", l = "http://"), !Nu(t))) return false;
  const i = ju(t + r);
  if (!i[0]) return false;
  const o = { type: "link", title: null, url: l + n + i[0], children: [{ type: "text", value: n + i[0] }] };
  return i[1] ? [o, { type: "text", value: i[1] }] : o;
}
function Ou(e2, n, t, r) {
  return !gn(r, true) || /[-\d_]$/.test(t) ? false : { type: "link", title: null, url: "mailto:" + n + "@" + t, children: [{ type: "text", value: n + "@" + t }] };
}
function Nu(e2) {
  const n = e2.split(".");
  return !(n.length < 2 || n[n.length - 1] && (/_/.test(n[n.length - 1]) || !/[a-zA-Z\d]/.test(n[n.length - 1])) || n[n.length - 2] && (/_/.test(n[n.length - 2]) || !/[a-zA-Z\d]/.test(n[n.length - 2])));
}
function ju(e2) {
  const n = /[!"&'),.:;<>?\]}]+$/.exec(e2);
  if (!n) return [e2, void 0];
  e2 = e2.slice(0, n.index);
  let t = n[0], r = t.indexOf(")");
  const u = $t(e2, "(");
  let l = $t(e2, ")");
  for (; r !== -1 && u > l; ) e2 += t.slice(0, r + 1), t = t.slice(r + 1), r = t.indexOf(")"), l++;
  return [e2, t];
}
function gn(e2, n) {
  const t = e2.input.charCodeAt(e2.index - 1);
  return (e2.index === 0 || de(t) || je(t)) && (!n || t !== 47);
}
kn.peek = Yu;
function qu() {
  this.buffer();
}
function Hu(e2) {
  this.enter({ type: "footnoteReference", identifier: "", label: "" }, e2);
}
function Vu() {
  this.buffer();
}
function vu(e2) {
  this.enter({ type: "footnoteDefinition", identifier: "", label: "", children: [] }, e2);
}
function $u(e2) {
  const n = this.resume(), t = this.stack[this.stack.length - 1];
  t.type, t.identifier = re(this.sliceSerialize(e2)).toLowerCase(), t.label = n;
}
function Uu(e2) {
  this.exit(e2);
}
function Wu(e2) {
  const n = this.resume(), t = this.stack[this.stack.length - 1];
  t.type, t.identifier = re(this.sliceSerialize(e2)).toLowerCase(), t.label = n;
}
function Qu(e2) {
  this.exit(e2);
}
function Yu() {
  return "[";
}
function kn(e2, n, t, r) {
  const u = t.createTracker(r);
  let l = u.move("[^");
  const i = t.enter("footnoteReference"), o = t.enter("reference");
  return l += u.move(t.safe(t.associationId(e2), { after: "]", before: l })), o(), i(), l += u.move("]"), l;
}
function Gu() {
  return { enter: { gfmFootnoteCallString: qu, gfmFootnoteCall: Hu, gfmFootnoteDefinitionLabelString: Vu, gfmFootnoteDefinition: vu }, exit: { gfmFootnoteCallString: $u, gfmFootnoteCall: Uu, gfmFootnoteDefinitionLabelString: Wu, gfmFootnoteDefinition: Qu } };
}
function Zu(e2) {
  let n = false;
  return e2 && e2.firstLineBlank && (n = true), { handlers: { footnoteDefinition: t, footnoteReference: kn }, unsafe: [{ character: "[", inConstruct: ["label", "phrasing", "reference"] }] };
  function t(r, u, l, i) {
    const o = l.createTracker(i);
    let a = o.move("[^");
    const s = l.enter("footnoteDefinition"), f = l.enter("label");
    return a += o.move(l.safe(l.associationId(r), { before: a, after: "]" })), f(), a += o.move("]:"), r.children && r.children.length > 0 && (o.shift(4), a += o.move((n ? `
` : " ") + l.indentLines(l.containerFlow(r, o.current()), n ? dn : Ju))), s(), a;
  }
}
function Ju(e2, n, t) {
  return n === 0 ? e2 : dn(e2, n, t);
}
function dn(e2, n, t) {
  return (t ? "" : "    ") + e2;
}
const Ku = ["autolink", "destinationLiteral", "destinationRaw", "reference", "titleQuote", "titleApostrophe"];
xn.peek = rl;
function Xu() {
  return { canContainEols: ["delete"], enter: { strikethrough: tl }, exit: { strikethrough: nl } };
}
function el() {
  return { unsafe: [{ character: "~", inConstruct: "phrasing", notInConstruct: Ku }], handlers: { delete: xn } };
}
function tl(e2) {
  this.enter({ type: "delete", children: [] }, e2);
}
function nl(e2) {
  this.exit(e2);
}
function xn(e2, n, t, r) {
  const u = t.createTracker(r), l = t.enter("strikethrough");
  let i = u.move("~~");
  return i += t.containerPhrasing(e2, { ...u.current(), before: i, after: "~" }), i += u.move("~~"), l(), i;
}
function rl() {
  return "~";
}
function il(e2) {
  return e2.length;
}
function ul(e2, n) {
  const t = n || {}, r = (t.align || []).concat(), u = t.stringLength || il, l = [], i = [], o = [], a = [];
  let s = 0, f = -1;
  for (; ++f < e2.length; ) {
    const C = [], I = [];
    let x = -1;
    for (e2[f].length > s && (s = e2[f].length); ++x < e2[f].length; ) {
      const E = ll(e2[f][x]);
      if (t.alignDelimiters !== false) {
        const w = u(E);
        I[x] = w, (a[x] === void 0 || w > a[x]) && (a[x] = w);
      }
      C.push(E);
    }
    i[f] = C, o[f] = I;
  }
  let c = -1;
  if (typeof r == "object" && "length" in r) for (; ++c < s; ) l[c] = Ut(r[c]);
  else {
    const C = Ut(r);
    for (; ++c < s; ) l[c] = C;
  }
  c = -1;
  const p = [], h = [];
  for (; ++c < s; ) {
    const C = l[c];
    let I = "", x = "";
    C === 99 ? (I = ":", x = ":") : C === 108 ? I = ":" : C === 114 && (x = ":");
    let E = t.alignDelimiters === false ? 1 : Math.max(1, a[c] - I.length - x.length);
    const w = I + "-".repeat(E) + x;
    t.alignDelimiters !== false && (E = I.length + E + x.length, E > a[c] && (a[c] = E), h[c] = E), p[c] = w;
  }
  i.splice(1, 0, p), o.splice(1, 0, h), f = -1;
  const k = [];
  for (; ++f < i.length; ) {
    const C = i[f], I = o[f];
    c = -1;
    const x = [];
    for (; ++c < s; ) {
      const E = C[c] || "";
      let w = "", L = "";
      if (t.alignDelimiters !== false) {
        const P = a[c] - (I[c] || 0), y = l[c];
        y === 114 ? w = " ".repeat(P) : y === 99 ? P % 2 ? (w = " ".repeat(P / 2 + 0.5), L = " ".repeat(P / 2 - 0.5)) : (w = " ".repeat(P / 2), L = w) : L = " ".repeat(P);
      }
      t.delimiterStart !== false && !c && x.push("|"), t.padding !== false && !(t.alignDelimiters === false && E === "") && (t.delimiterStart !== false || c) && x.push(" "), t.alignDelimiters !== false && x.push(w), x.push(E), t.alignDelimiters !== false && x.push(L), t.padding !== false && x.push(" "), (t.delimiterEnd !== false || c !== s - 1) && x.push("|");
    }
    k.push(t.delimiterEnd === false ? x.join("").replace(/ +$/, "") : x.join(""));
  }
  return k.join(`
`);
}
function ll(e2) {
  return e2 == null ? "" : String(e2);
}
function Ut(e2) {
  const n = typeof e2 == "string" ? e2.codePointAt(0) : 0;
  return n === 67 || n === 99 ? 99 : n === 76 || n === 108 ? 108 : n === 82 || n === 114 ? 114 : 0;
}
function ol(e2, n, t, r) {
  const u = t.enter("blockquote"), l = t.createTracker(r);
  l.move("> "), l.shift(2);
  const i = t.indentLines(t.containerFlow(e2, l.current()), al);
  return u(), i;
}
function al(e2, n, t) {
  return ">" + (t ? "" : " ") + e2;
}
function sl(e2, n) {
  return Wt(e2, n.inConstruct, true) && !Wt(e2, n.notInConstruct, false);
}
function Wt(e2, n, t) {
  if (typeof n == "string" && (n = [n]), !n || n.length === 0) return t;
  let r = -1;
  for (; ++r < n.length; ) if (e2.includes(n[r])) return true;
  return false;
}
function Qt(e2, n, t, r) {
  let u = -1;
  for (; ++u < t.unsafe.length; ) if (t.unsafe[u].character === `
` && sl(t.stack, t.unsafe[u])) return /[ \t]/.test(r.before) ? "" : " ";
  return `\\
`;
}
function cl(e2, n) {
  const t = String(e2);
  let r = t.indexOf(n), u = r, l = 0, i = 0;
  if (typeof n != "string") throw new TypeError("Expected substring");
  for (; r !== -1; ) r === u ? ++l > i && (i = l) : l = 1, u = r + n.length, r = t.indexOf(n, u);
  return i;
}
function fl(e2, n) {
  return !!(n.options.fences === false && e2.value && !e2.lang && /[^ \r\n]/.test(e2.value) && !/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e2.value));
}
function hl(e2) {
  const n = e2.options.fence || "`";
  if (n !== "`" && n !== "~") throw new Error("Cannot serialize code with `" + n + "` for `options.fence`, expected `` ` `` or `~`");
  return n;
}
function pl(e2, n, t, r) {
  const u = hl(t), l = e2.value || "", i = u === "`" ? "GraveAccent" : "Tilde";
  if (fl(e2, t)) {
    const c = t.enter("codeIndented"), p = t.indentLines(l, ml);
    return c(), p;
  }
  const o = t.createTracker(r), a = u.repeat(Math.max(cl(l, u) + 1, 3)), s = t.enter("codeFenced");
  let f = o.move(a);
  if (e2.lang) {
    const c = t.enter(`codeFencedLang${i}`);
    f += o.move(t.safe(e2.lang, { before: f, after: " ", encode: ["`"], ...o.current() })), c();
  }
  if (e2.lang && e2.meta) {
    const c = t.enter(`codeFencedMeta${i}`);
    f += o.move(" "), f += o.move(t.safe(e2.meta, { before: f, after: `
`, encode: ["`"], ...o.current() })), c();
  }
  return f += o.move(`
`), l && (f += o.move(l + `
`)), f += o.move(a), s(), f;
}
function ml(e2, n, t) {
  return (t ? "" : "    ") + e2;
}
function pt(e2) {
  const n = e2.options.quote || '"';
  if (n !== '"' && n !== "'") throw new Error("Cannot serialize title with `" + n + "` for `options.quote`, expected `\"`, or `'`");
  return n;
}
function gl(e2, n, t, r) {
  const u = pt(t), l = u === '"' ? "Quote" : "Apostrophe", i = t.enter("definition");
  let o = t.enter("label");
  const a = t.createTracker(r);
  let s = a.move("[");
  return s += a.move(t.safe(t.associationId(e2), { before: s, after: "]", ...a.current() })), s += a.move("]: "), o(), !e2.url || /[\0- \u007F]/.test(e2.url) ? (o = t.enter("destinationLiteral"), s += a.move("<"), s += a.move(t.safe(e2.url, { before: s, after: ">", ...a.current() })), s += a.move(">")) : (o = t.enter("destinationRaw"), s += a.move(t.safe(e2.url, { before: s, after: e2.title ? " " : `
`, ...a.current() }))), o(), e2.title && (o = t.enter(`title${l}`), s += a.move(" " + u), s += a.move(t.safe(e2.title, { before: s, after: u, ...a.current() })), s += a.move(u), o()), i(), s;
}
function kl(e2) {
  const n = e2.options.emphasis || "*";
  if (n !== "*" && n !== "_") throw new Error("Cannot serialize emphasis with `" + n + "` for `options.emphasis`, expected `*`, or `_`");
  return n;
}
function Fe(e2) {
  return "&#x" + e2.toString(16).toUpperCase() + ";";
}
function Ne(e2, n, t) {
  const r = Se(e2), u = Se(n);
  return r === void 0 ? u === void 0 ? t === "_" ? { inside: true, outside: true } : { inside: false, outside: false } : u === 1 ? { inside: true, outside: true } : { inside: false, outside: true } : r === 1 ? u === void 0 ? { inside: false, outside: false } : u === 1 ? { inside: true, outside: true } : { inside: false, outside: false } : u === void 0 ? { inside: false, outside: false } : u === 1 ? { inside: true, outside: false } : { inside: false, outside: false };
}
bn.peek = dl;
function bn(e2, n, t, r) {
  const u = kl(t), l = t.enter("emphasis"), i = t.createTracker(r), o = i.move(u);
  let a = i.move(t.containerPhrasing(e2, { after: u, before: o, ...i.current() }));
  const s = a.charCodeAt(0), f = Ne(r.before.charCodeAt(r.before.length - 1), s, u);
  f.inside && (a = Fe(s) + a.slice(1));
  const c = a.charCodeAt(a.length - 1), p = Ne(r.after.charCodeAt(0), c, u);
  p.inside && (a = a.slice(0, -1) + Fe(c));
  const h = i.move(u);
  return l(), t.attentionEncodeSurroundingInfo = { after: p.outside, before: f.outside }, o + a + h;
}
function dl(e2, n, t) {
  return t.options.emphasis || "*";
}
function xl(e2, n, t, r) {
  let u, l, i;
  typeof n == "function" && typeof t != "function" ? (l = void 0, i = n, u = t) : (l = n, i = t, u = r), mn(e2, l, o, u);
  function o(a, s) {
    const f = s[s.length - 1], c = f ? f.children.indexOf(a) : void 0;
    return i(a, c, f);
  }
}
function bl(e2, n) {
  let t = false;
  return xl(e2, function(r) {
    if ("value" in r && /\r?\n|\r/.test(r.value) || r.type === "break") return t = true, ot;
  }), !!((!e2.depth || e2.depth < 3) && ct(e2) && (n.options.setext || t));
}
function yl(e2, n, t, r) {
  const u = Math.max(Math.min(6, e2.depth || 1), 1), l = t.createTracker(r);
  if (bl(e2, t)) {
    const f = t.enter("headingSetext"), c = t.enter("phrasing"), p = t.containerPhrasing(e2, { ...l.current(), before: `
`, after: `
` });
    return c(), f(), p + `
` + (u === 1 ? "=" : "-").repeat(p.length - (Math.max(p.lastIndexOf("\r"), p.lastIndexOf(`
`)) + 1));
  }
  const i = "#".repeat(u), o = t.enter("headingAtx"), a = t.enter("phrasing");
  l.move(i + " ");
  let s = t.containerPhrasing(e2, { before: "# ", after: `
`, ...l.current() });
  return /^[\t ]/.test(s) && (s = Fe(s.charCodeAt(0)) + s.slice(1)), s = s ? i + " " + s : i, t.options.closeAtx && (s += " " + i), a(), o(), s;
}
yn.peek = wl;
function yn(e2) {
  return e2.value || "";
}
function wl() {
  return "<";
}
wn.peek = Sl;
function wn(e2, n, t, r) {
  const u = pt(t), l = u === '"' ? "Quote" : "Apostrophe", i = t.enter("image");
  let o = t.enter("label");
  const a = t.createTracker(r);
  let s = a.move("![");
  return s += a.move(t.safe(e2.alt, { before: s, after: "]", ...a.current() })), s += a.move("]("), o(), !e2.url && e2.title || /[\0- \u007F]/.test(e2.url) ? (o = t.enter("destinationLiteral"), s += a.move("<"), s += a.move(t.safe(e2.url, { before: s, after: ">", ...a.current() })), s += a.move(">")) : (o = t.enter("destinationRaw"), s += a.move(t.safe(e2.url, { before: s, after: e2.title ? " " : ")", ...a.current() }))), o(), e2.title && (o = t.enter(`title${l}`), s += a.move(" " + u), s += a.move(t.safe(e2.title, { before: s, after: u, ...a.current() })), s += a.move(u), o()), s += a.move(")"), i(), s;
}
function Sl() {
  return "!";
}
Sn.peek = Cl;
function Sn(e2, n, t, r) {
  const u = e2.referenceType, l = t.enter("imageReference");
  let i = t.enter("label");
  const o = t.createTracker(r);
  let a = o.move("![");
  const s = t.safe(e2.alt, { before: a, after: "]", ...o.current() });
  a += o.move(s + "]["), i();
  const f = t.stack;
  t.stack = [], i = t.enter("reference");
  const c = t.safe(t.associationId(e2), { before: a, after: "]", ...o.current() });
  return i(), t.stack = f, l(), u === "full" || !s || s !== c ? a += o.move(c + "]") : u === "shortcut" ? a = a.slice(0, -1) : a += o.move("]"), a;
}
function Cl() {
  return "!";
}
Cn.peek = Il;
function Cn(e2, n, t) {
  let r = e2.value || "", u = "`", l = -1;
  for (; new RegExp("(^|[^`])" + u + "([^`]|$)").test(r); ) u += "`";
  for (/[^ \r\n]/.test(r) && (/^[ \r\n]/.test(r) && /[ \r\n]$/.test(r) || /^`|`$/.test(r)) && (r = " " + r + " "); ++l < t.unsafe.length; ) {
    const i = t.unsafe[l], o = t.compilePattern(i);
    let a;
    if (i.atBreak) for (; a = o.exec(r); ) {
      let s = a.index;
      r.charCodeAt(s) === 10 && r.charCodeAt(s - 1) === 13 && s--, r = r.slice(0, s) + " " + r.slice(a.index + 1);
    }
  }
  return u + r + u;
}
function Il() {
  return "`";
}
function In(e2, n) {
  const t = ct(e2);
  return !!(!n.options.resourceLink && e2.url && !e2.title && e2.children && e2.children.length === 1 && e2.children[0].type === "text" && (t === e2.url || "mailto:" + t === e2.url) && /^[a-z][a-z+.-]+:/i.test(e2.url) && !/[\0- <>\u007F]/.test(e2.url));
}
En.peek = El;
function En(e2, n, t, r) {
  const u = pt(t), l = u === '"' ? "Quote" : "Apostrophe", i = t.createTracker(r);
  let o, a;
  if (In(e2, t)) {
    const f = t.stack;
    t.stack = [], o = t.enter("autolink");
    let c = i.move("<");
    return c += i.move(t.containerPhrasing(e2, { before: c, after: ">", ...i.current() })), c += i.move(">"), o(), t.stack = f, c;
  }
  o = t.enter("link"), a = t.enter("label");
  let s = i.move("[");
  return s += i.move(t.containerPhrasing(e2, { before: s, after: "](", ...i.current() })), s += i.move("]("), a(), !e2.url && e2.title || /[\0- \u007F]/.test(e2.url) ? (a = t.enter("destinationLiteral"), s += i.move("<"), s += i.move(t.safe(e2.url, { before: s, after: ">", ...i.current() })), s += i.move(">")) : (a = t.enter("destinationRaw"), s += i.move(t.safe(e2.url, { before: s, after: e2.title ? " " : ")", ...i.current() }))), a(), e2.title && (a = t.enter(`title${l}`), s += i.move(" " + u), s += i.move(t.safe(e2.title, { before: s, after: u, ...i.current() })), s += i.move(u), a()), s += i.move(")"), o(), s;
}
function El(e2, n, t) {
  return In(e2, t) ? "<" : "[";
}
zn.peek = zl;
function zn(e2, n, t, r) {
  const u = e2.referenceType, l = t.enter("linkReference");
  let i = t.enter("label");
  const o = t.createTracker(r);
  let a = o.move("[");
  const s = t.containerPhrasing(e2, { before: a, after: "]", ...o.current() });
  a += o.move(s + "]["), i();
  const f = t.stack;
  t.stack = [], i = t.enter("reference");
  const c = t.safe(t.associationId(e2), { before: a, after: "]", ...o.current() });
  return i(), t.stack = f, l(), u === "full" || !s || s !== c ? a += o.move(c + "]") : u === "shortcut" ? a = a.slice(0, -1) : a += o.move("]"), a;
}
function zl() {
  return "[";
}
function mt(e2) {
  const n = e2.options.bullet || "*";
  if (n !== "*" && n !== "+" && n !== "-") throw new Error("Cannot serialize items with `" + n + "` for `options.bullet`, expected `*`, `+`, or `-`");
  return n;
}
function Al(e2) {
  const n = mt(e2), t = e2.options.bulletOther;
  if (!t) return n === "*" ? "-" : "*";
  if (t !== "*" && t !== "+" && t !== "-") throw new Error("Cannot serialize items with `" + t + "` for `options.bulletOther`, expected `*`, `+`, or `-`");
  if (t === n) throw new Error("Expected `bullet` (`" + n + "`) and `bulletOther` (`" + t + "`) to be different");
  return t;
}
function Tl(e2) {
  const n = e2.options.bulletOrdered || ".";
  if (n !== "." && n !== ")") throw new Error("Cannot serialize items with `" + n + "` for `options.bulletOrdered`, expected `.` or `)`");
  return n;
}
function An(e2) {
  const n = e2.options.rule || "*";
  if (n !== "*" && n !== "-" && n !== "_") throw new Error("Cannot serialize rules with `" + n + "` for `options.rule`, expected `*`, `-`, or `_`");
  return n;
}
function Fl(e2, n, t, r) {
  const u = t.enter("list"), l = t.bulletCurrent;
  let i = e2.ordered ? Tl(t) : mt(t);
  const o = e2.ordered ? i === "." ? ")" : "." : Al(t);
  let a = n && t.bulletLastUsed ? i === t.bulletLastUsed : false;
  if (!e2.ordered) {
    const f = e2.children ? e2.children[0] : void 0;
    if ((i === "*" || i === "-") && f && (!f.children || !f.children[0]) && t.stack[t.stack.length - 1] === "list" && t.stack[t.stack.length - 2] === "listItem" && t.stack[t.stack.length - 3] === "list" && t.stack[t.stack.length - 4] === "listItem" && t.indexStack[t.indexStack.length - 1] === 0 && t.indexStack[t.indexStack.length - 2] === 0 && t.indexStack[t.indexStack.length - 3] === 0 && (a = true), An(t) === i && f) {
      let c = -1;
      for (; ++c < e2.children.length; ) {
        const p = e2.children[c];
        if (p && p.type === "listItem" && p.children && p.children[0] && p.children[0].type === "thematicBreak") {
          a = true;
          break;
        }
      }
    }
  }
  a && (i = o), t.bulletCurrent = i;
  const s = t.containerFlow(e2, r);
  return t.bulletLastUsed = i, t.bulletCurrent = l, u(), s;
}
function Ll(e2) {
  const n = e2.options.listItemIndent || "one";
  if (n !== "tab" && n !== "one" && n !== "mixed") throw new Error("Cannot serialize items with `" + n + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");
  return n;
}
function Pl(e2, n, t, r) {
  const u = Ll(t);
  let l = t.bulletCurrent || mt(t);
  n && n.type === "list" && n.ordered && (l = (typeof n.start == "number" && n.start > -1 ? n.start : 1) + (t.options.incrementListMarker === false ? 0 : n.children.indexOf(e2)) + l);
  let i = l.length + 1;
  (u === "tab" || u === "mixed" && (n && n.type === "list" && n.spread || e2.spread)) && (i = Math.ceil(i / 4) * 4);
  const o = t.createTracker(r);
  o.move(l + " ".repeat(i - l.length)), o.shift(i);
  const a = t.enter("listItem"), s = t.indentLines(t.containerFlow(e2, o.current()), f);
  return a(), s;
  function f(c, p, h) {
    return p ? (h ? "" : " ".repeat(i)) + c : (h ? l : l + " ".repeat(i - l.length)) + c;
  }
}
function _l(e2, n, t, r) {
  const u = t.enter("paragraph"), l = t.enter("phrasing"), i = t.containerPhrasing(e2, r);
  return l(), u(), i;
}
const Dl = He(["break", "delete", "emphasis", "footnote", "footnoteReference", "image", "imageReference", "inlineCode", "inlineMath", "link", "linkReference", "mdxJsxTextElement", "mdxTextExpression", "strong", "text", "textDirective"]);
function Rl(e2, n, t, r) {
  return (e2.children.some(function(i) {
    return Dl(i);
  }) ? t.containerPhrasing : t.containerFlow).call(t, e2, r);
}
function Ml(e2) {
  const n = e2.options.strong || "*";
  if (n !== "*" && n !== "_") throw new Error("Cannot serialize strong with `" + n + "` for `options.strong`, expected `*`, or `_`");
  return n;
}
Tn.peek = Bl;
function Tn(e2, n, t, r) {
  const u = Ml(t), l = t.enter("strong"), i = t.createTracker(r), o = i.move(u + u);
  let a = i.move(t.containerPhrasing(e2, { after: u, before: o, ...i.current() }));
  const s = a.charCodeAt(0), f = Ne(r.before.charCodeAt(r.before.length - 1), s, u);
  f.inside && (a = Fe(s) + a.slice(1));
  const c = a.charCodeAt(a.length - 1), p = Ne(r.after.charCodeAt(0), c, u);
  p.inside && (a = a.slice(0, -1) + Fe(c));
  const h = i.move(u + u);
  return l(), t.attentionEncodeSurroundingInfo = { after: p.outside, before: f.outside }, o + a + h;
}
function Bl(e2, n, t) {
  return t.options.strong || "*";
}
function Ol(e2, n, t, r) {
  return t.safe(e2.value, r);
}
function Nl(e2) {
  const n = e2.options.ruleRepetition || 3;
  if (n < 3) throw new Error("Cannot serialize rules with repetition `" + n + "` for `options.ruleRepetition`, expected `3` or more");
  return n;
}
function jl(e2, n, t) {
  const r = (An(t) + (t.options.ruleSpaces ? " " : "")).repeat(Nl(t));
  return t.options.ruleSpaces ? r.slice(0, -1) : r;
}
const Fn = { blockquote: ol, break: Qt, code: pl, definition: gl, emphasis: bn, hardBreak: Qt, heading: yl, html: yn, image: wn, imageReference: Sn, inlineCode: Cn, link: En, linkReference: zn, list: Fl, listItem: Pl, paragraph: _l, root: Rl, strong: Tn, text: Ol, thematicBreak: jl };
function ql() {
  return { enter: { table: Hl, tableData: Yt, tableHeader: Yt, tableRow: vl }, exit: { codeText: $l, table: Vl, tableData: tt, tableHeader: tt, tableRow: tt } };
}
function Hl(e2) {
  const n = e2._align;
  this.enter({ type: "table", align: n.map(function(t) {
    return t === "none" ? null : t;
  }), children: [] }, e2), this.data.inTable = true;
}
function Vl(e2) {
  this.exit(e2), this.data.inTable = void 0;
}
function vl(e2) {
  this.enter({ type: "tableRow", children: [] }, e2);
}
function tt(e2) {
  this.exit(e2);
}
function Yt(e2) {
  this.enter({ type: "tableCell", children: [] }, e2);
}
function $l(e2) {
  let n = this.resume();
  this.data.inTable && (n = n.replace(/\\([\\|])/g, Ul));
  const t = this.stack[this.stack.length - 1];
  t.type, t.value = n, this.exit(e2);
}
function Ul(e2, n) {
  return n === "|" ? n : e2;
}
function Wl(e2) {
  const n = e2 || {}, t = n.tableCellPadding, r = n.tablePipeAlign, u = n.stringLength, l = t ? " " : "|";
  return { unsafe: [{ character: "\r", inConstruct: "tableCell" }, { character: `
`, inConstruct: "tableCell" }, { atBreak: true, character: "|", after: "[	 :-]" }, { character: "|", inConstruct: "tableCell" }, { atBreak: true, character: ":", after: "-" }, { atBreak: true, character: "-", after: "[:|-]" }], handlers: { inlineCode: p, table: i, tableCell: a, tableRow: o } };
  function i(h, k, C, I) {
    return s(f(h, C, I), h.align);
  }
  function o(h, k, C, I) {
    const x = c(h, C, I), E = s([x]);
    return E.slice(0, E.indexOf(`
`));
  }
  function a(h, k, C, I) {
    const x = C.enter("tableCell"), E = C.enter("phrasing"), w = C.containerPhrasing(h, { ...I, before: l, after: l });
    return E(), x(), w;
  }
  function s(h, k) {
    return ul(h, { align: k, alignDelimiters: r, padding: t, stringLength: u });
  }
  function f(h, k, C) {
    const I = h.children;
    let x = -1;
    const E = [], w = k.enter("table");
    for (; ++x < I.length; ) E[x] = c(I[x], k, C);
    return w(), E;
  }
  function c(h, k, C) {
    const I = h.children;
    let x = -1;
    const E = [], w = k.enter("tableRow");
    for (; ++x < I.length; ) E[x] = a(I[x], h, k, C);
    return w(), E;
  }
  function p(h, k, C) {
    let I = Fn.inlineCode(h, k, C);
    return C.stack.includes("tableCell") && (I = I.replace(/\|/g, "\\$&")), I;
  }
}
function Ql() {
  return { exit: { taskListCheckValueChecked: Gt, taskListCheckValueUnchecked: Gt, paragraph: Gl } };
}
function Yl() {
  return { unsafe: [{ atBreak: true, character: "-", after: "[:|-]" }], handlers: { listItem: Zl } };
}
function Gt(e2) {
  const n = this.stack[this.stack.length - 2];
  n.type, n.checked = e2.type === "taskListCheckValueChecked";
}
function Gl(e2) {
  const n = this.stack[this.stack.length - 2];
  if (n && n.type === "listItem" && typeof n.checked == "boolean") {
    const t = this.stack[this.stack.length - 1];
    t.type;
    const r = t.children[0];
    if (r && r.type === "text") {
      const u = n.children;
      let l = -1, i;
      for (; ++l < u.length; ) {
        const o = u[l];
        if (o.type === "paragraph") {
          i = o;
          break;
        }
      }
      i === t && (r.value = r.value.slice(1), r.value.length === 0 ? t.children.shift() : t.position && r.position && typeof r.position.start.offset == "number" && (r.position.start.column++, r.position.start.offset++, t.position.start = Object.assign({}, r.position.start)));
    }
  }
  this.exit(e2);
}
function Zl(e2, n, t, r) {
  const u = e2.children[0], l = typeof e2.checked == "boolean" && u && u.type === "paragraph", i = "[" + (e2.checked ? "x" : " ") + "] ", o = t.createTracker(r);
  l && o.move(i);
  let a = Fn.listItem(e2, n, t, { ...r, ...o.current() });
  return l && (a = a.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, s)), a;
  function s(f) {
    return f + i;
  }
}
function Jl() {
  return [Tu(), Gu(), Xu(), ql(), Ql()];
}
function Kl(e2) {
  return { extensions: [Fu(), Zu(e2), el(), Wl(e2), Yl()] };
}
const Xl = { tokenize: uo, partial: true }, Ln = { tokenize: lo, partial: true }, Pn = { tokenize: oo, partial: true }, _n = { tokenize: ao, partial: true }, eo = { tokenize: so, partial: true }, Dn = { name: "wwwAutolink", tokenize: ro, previous: Mn }, Rn = { name: "protocolAutolink", tokenize: io, previous: Bn }, ce = { name: "emailAutolink", tokenize: no, previous: On }, ue = {};
function to() {
  return { text: ue };
}
let ke = 48;
for (; ke < 123; ) ue[ke] = ce, ke++, ke === 58 ? ke = 65 : ke === 91 && (ke = 97);
ue[43] = ce;
ue[45] = ce;
ue[46] = ce;
ue[95] = ce;
ue[72] = [ce, Rn];
ue[104] = [ce, Rn];
ue[87] = [ce, Dn];
ue[119] = [ce, Dn];
function no(e2, n, t) {
  const r = this;
  let u, l;
  return i;
  function i(c) {
    return !at(c) || !On.call(r, r.previous) || gt(r.events) ? t(c) : (e2.enter("literalAutolink"), e2.enter("literalAutolinkEmail"), o(c));
  }
  function o(c) {
    return at(c) ? (e2.consume(c), o) : c === 64 ? (e2.consume(c), a) : t(c);
  }
  function a(c) {
    return c === 46 ? e2.check(eo, f, s)(c) : c === 45 || c === 95 || Y(c) ? (l = true, e2.consume(c), a) : f(c);
  }
  function s(c) {
    return e2.consume(c), u = true, a;
  }
  function f(c) {
    return l && u && W(r.previous) ? (e2.exit("literalAutolinkEmail"), e2.exit("literalAutolink"), n(c)) : t(c);
  }
}
function ro(e2, n, t) {
  const r = this;
  return u;
  function u(i) {
    return i !== 87 && i !== 119 || !Mn.call(r, r.previous) || gt(r.events) ? t(i) : (e2.enter("literalAutolink"), e2.enter("literalAutolinkWww"), e2.check(Xl, e2.attempt(Ln, e2.attempt(Pn, l), t), t)(i));
  }
  function l(i) {
    return e2.exit("literalAutolinkWww"), e2.exit("literalAutolink"), n(i);
  }
}
function io(e2, n, t) {
  const r = this;
  let u = "", l = false;
  return i;
  function i(c) {
    return (c === 72 || c === 104) && Bn.call(r, r.previous) && !gt(r.events) ? (e2.enter("literalAutolink"), e2.enter("literalAutolinkHttp"), u += String.fromCodePoint(c), e2.consume(c), o) : t(c);
  }
  function o(c) {
    if (W(c) && u.length < 5) return u += String.fromCodePoint(c), e2.consume(c), o;
    if (c === 58) {
      const p = u.toLowerCase();
      if (p === "http" || p === "https") return e2.consume(c), a;
    }
    return t(c);
  }
  function a(c) {
    return c === 47 ? (e2.consume(c), l ? s : (l = true, a)) : t(c);
  }
  function s(c) {
    return c === null || Oe(c) || q(c) || de(c) || je(c) ? t(c) : e2.attempt(Ln, e2.attempt(Pn, f), t)(c);
  }
  function f(c) {
    return e2.exit("literalAutolinkHttp"), e2.exit("literalAutolink"), n(c);
  }
}
function uo(e2, n, t) {
  let r = 0;
  return u;
  function u(i) {
    return (i === 87 || i === 119) && r < 3 ? (r++, e2.consume(i), u) : i === 46 && r === 3 ? (e2.consume(i), l) : t(i);
  }
  function l(i) {
    return i === null ? t(i) : n(i);
  }
}
function lo(e2, n, t) {
  let r, u, l;
  return i;
  function i(s) {
    return s === 46 || s === 95 ? e2.check(_n, a, o)(s) : s === null || q(s) || de(s) || s !== 45 && je(s) ? a(s) : (l = true, e2.consume(s), i);
  }
  function o(s) {
    return s === 95 ? r = true : (u = r, r = void 0), e2.consume(s), i;
  }
  function a(s) {
    return u || r || !l ? t(s) : n(s);
  }
}
function oo(e2, n) {
  let t = 0, r = 0;
  return u;
  function u(i) {
    return i === 40 ? (t++, e2.consume(i), u) : i === 41 && r < t ? l(i) : i === 33 || i === 34 || i === 38 || i === 39 || i === 41 || i === 42 || i === 44 || i === 46 || i === 58 || i === 59 || i === 60 || i === 63 || i === 93 || i === 95 || i === 126 ? e2.check(_n, n, l)(i) : i === null || q(i) || de(i) ? n(i) : (e2.consume(i), u);
  }
  function l(i) {
    return i === 41 && r++, e2.consume(i), u;
  }
}
function ao(e2, n, t) {
  return r;
  function r(o) {
    return o === 33 || o === 34 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 63 || o === 95 || o === 126 ? (e2.consume(o), r) : o === 38 ? (e2.consume(o), l) : o === 93 ? (e2.consume(o), u) : o === 60 || o === null || q(o) || de(o) ? n(o) : t(o);
  }
  function u(o) {
    return o === null || o === 40 || o === 91 || q(o) || de(o) ? n(o) : r(o);
  }
  function l(o) {
    return W(o) ? i(o) : t(o);
  }
  function i(o) {
    return o === 59 ? (e2.consume(o), r) : W(o) ? (e2.consume(o), i) : t(o);
  }
}
function so(e2, n, t) {
  return r;
  function r(l) {
    return e2.consume(l), u;
  }
  function u(l) {
    return Y(l) ? t(l) : n(l);
  }
}
function Mn(e2) {
  return e2 === null || e2 === 40 || e2 === 42 || e2 === 95 || e2 === 91 || e2 === 93 || e2 === 126 || q(e2);
}
function Bn(e2) {
  return !W(e2);
}
function On(e2) {
  return !(e2 === 47 || at(e2));
}
function at(e2) {
  return e2 === 43 || e2 === 45 || e2 === 46 || e2 === 95 || Y(e2);
}
function gt(e2) {
  let n = e2.length, t = false;
  for (; n--; ) {
    const r = e2[n][1];
    if ((r.type === "labelLink" || r.type === "labelImage") && !r._balanced) {
      t = true;
      break;
    }
    if (r._gfmAutolinkLiteralWalkedInto) {
      t = false;
      break;
    }
  }
  return e2.length > 0 && !t && (e2[e2.length - 1][1]._gfmAutolinkLiteralWalkedInto = true), t;
}
const co = { tokenize: bo, partial: true };
function fo() {
  return { document: { 91: { name: "gfmFootnoteDefinition", tokenize: go, continuation: { tokenize: ko }, exit: xo } }, text: { 91: { name: "gfmFootnoteCall", tokenize: mo }, 93: { name: "gfmPotentialFootnoteCall", add: "after", tokenize: ho, resolveTo: po } } };
}
function ho(e2, n, t) {
  const r = this;
  let u = r.events.length;
  const l = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []);
  let i;
  for (; u--; ) {
    const a = r.events[u][1];
    if (a.type === "labelImage") {
      i = a;
      break;
    }
    if (a.type === "gfmFootnoteCall" || a.type === "labelLink" || a.type === "label" || a.type === "image" || a.type === "link") break;
  }
  return o;
  function o(a) {
    if (!i || !i._balanced) return t(a);
    const s = re(r.sliceSerialize({ start: i.end, end: r.now() }));
    return s.codePointAt(0) !== 94 || !l.includes(s.slice(1)) ? t(a) : (e2.enter("gfmFootnoteCallLabelMarker"), e2.consume(a), e2.exit("gfmFootnoteCallLabelMarker"), n(a));
  }
}
function po(e2, n) {
  let t = e2.length;
  for (; t--; ) if (e2[t][1].type === "labelImage" && e2[t][0] === "enter") {
    e2[t][1];
    break;
  }
  e2[t + 1][1].type = "data", e2[t + 3][1].type = "gfmFootnoteCallLabelMarker";
  const r = { type: "gfmFootnoteCall", start: Object.assign({}, e2[t + 3][1].start), end: Object.assign({}, e2[e2.length - 1][1].end) }, u = { type: "gfmFootnoteCallMarker", start: Object.assign({}, e2[t + 3][1].end), end: Object.assign({}, e2[t + 3][1].end) };
  u.end.column++, u.end.offset++, u.end._bufferIndex++;
  const l = { type: "gfmFootnoteCallString", start: Object.assign({}, u.end), end: Object.assign({}, e2[e2.length - 1][1].start) }, i = { type: "chunkString", contentType: "string", start: Object.assign({}, l.start), end: Object.assign({}, l.end) }, o = [e2[t + 1], e2[t + 2], ["enter", r, n], e2[t + 3], e2[t + 4], ["enter", u, n], ["exit", u, n], ["enter", l, n], ["enter", i, n], ["exit", i, n], ["exit", l, n], e2[e2.length - 2], e2[e2.length - 1], ["exit", r, n]];
  return e2.splice(t, e2.length - t + 1, ...o), e2;
}
function mo(e2, n, t) {
  const r = this, u = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []);
  let l = 0, i;
  return o;
  function o(c) {
    return e2.enter("gfmFootnoteCall"), e2.enter("gfmFootnoteCallLabelMarker"), e2.consume(c), e2.exit("gfmFootnoteCallLabelMarker"), a;
  }
  function a(c) {
    return c !== 94 ? t(c) : (e2.enter("gfmFootnoteCallMarker"), e2.consume(c), e2.exit("gfmFootnoteCallMarker"), e2.enter("gfmFootnoteCallString"), e2.enter("chunkString").contentType = "string", s);
  }
  function s(c) {
    if (l > 999 || c === 93 && !i || c === null || c === 91 || q(c)) return t(c);
    if (c === 93) {
      e2.exit("chunkString");
      const p = e2.exit("gfmFootnoteCallString");
      return u.includes(re(r.sliceSerialize(p))) ? (e2.enter("gfmFootnoteCallLabelMarker"), e2.consume(c), e2.exit("gfmFootnoteCallLabelMarker"), e2.exit("gfmFootnoteCall"), n) : t(c);
    }
    return q(c) || (i = true), l++, e2.consume(c), c === 92 ? f : s;
  }
  function f(c) {
    return c === 91 || c === 92 || c === 93 ? (e2.consume(c), l++, s) : s(c);
  }
}
function go(e2, n, t) {
  const r = this, u = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []);
  let l, i = 0, o;
  return a;
  function a(k) {
    return e2.enter("gfmFootnoteDefinition")._container = true, e2.enter("gfmFootnoteDefinitionLabel"), e2.enter("gfmFootnoteDefinitionLabelMarker"), e2.consume(k), e2.exit("gfmFootnoteDefinitionLabelMarker"), s;
  }
  function s(k) {
    return k === 94 ? (e2.enter("gfmFootnoteDefinitionMarker"), e2.consume(k), e2.exit("gfmFootnoteDefinitionMarker"), e2.enter("gfmFootnoteDefinitionLabelString"), e2.enter("chunkString").contentType = "string", f) : t(k);
  }
  function f(k) {
    if (i > 999 || k === 93 && !o || k === null || k === 91 || q(k)) return t(k);
    if (k === 93) {
      e2.exit("chunkString");
      const C = e2.exit("gfmFootnoteDefinitionLabelString");
      return l = re(r.sliceSerialize(C)), e2.enter("gfmFootnoteDefinitionLabelMarker"), e2.consume(k), e2.exit("gfmFootnoteDefinitionLabelMarker"), e2.exit("gfmFootnoteDefinitionLabel"), p;
    }
    return q(k) || (o = true), i++, e2.consume(k), k === 92 ? c : f;
  }
  function c(k) {
    return k === 91 || k === 92 || k === 93 ? (e2.consume(k), i++, f) : f(k);
  }
  function p(k) {
    return k === 58 ? (e2.enter("definitionMarker"), e2.consume(k), e2.exit("definitionMarker"), u.includes(l) || u.push(l), R(e2, h, "gfmFootnoteDefinitionWhitespace")) : t(k);
  }
  function h(k) {
    return n(k);
  }
}
function ko(e2, n, t) {
  return e2.check(Pe, n, e2.attempt(co, n, t));
}
function xo(e2) {
  e2.exit("gfmFootnoteDefinition");
}
function bo(e2, n, t) {
  const r = this;
  return R(e2, u, "gfmFootnoteDefinitionIndent", 5);
  function u(l) {
    const i = r.events[r.events.length - 1];
    return i && i[1].type === "gfmFootnoteDefinitionIndent" && i[2].sliceSerialize(i[1], true).length === 4 ? n(l) : t(l);
  }
}
function yo(e2) {
  let t = (e2 || {}).singleTilde;
  const r = { name: "strikethrough", tokenize: l, resolveAll: u };
  return t == null && (t = true), { text: { 126: r }, insideSpan: { null: [r] }, attentionMarkers: { null: [126] } };
  function u(i, o) {
    let a = -1;
    for (; ++a < i.length; ) if (i[a][0] === "enter" && i[a][1].type === "strikethroughSequenceTemporary" && i[a][1]._close) {
      let s = a;
      for (; s--; ) if (i[s][0] === "exit" && i[s][1].type === "strikethroughSequenceTemporary" && i[s][1]._open && i[a][1].end.offset - i[a][1].start.offset === i[s][1].end.offset - i[s][1].start.offset) {
        i[a][1].type = "strikethroughSequence", i[s][1].type = "strikethroughSequence";
        const f = { type: "strikethrough", start: Object.assign({}, i[s][1].start), end: Object.assign({}, i[a][1].end) }, c = { type: "strikethroughText", start: Object.assign({}, i[s][1].end), end: Object.assign({}, i[a][1].start) }, p = [["enter", f, o], ["enter", i[s][1], o], ["exit", i[s][1], o], ["enter", c, o]], h = o.parser.constructs.insideSpan.null;
        h && J(p, p.length, 0, qe(h, i.slice(s + 1, a), o)), J(p, p.length, 0, [["exit", c, o], ["enter", i[a][1], o], ["exit", i[a][1], o], ["exit", f, o]]), J(i, s - 1, a - s + 3, p), a = s + p.length - 2;
        break;
      }
    }
    for (a = -1; ++a < i.length; ) i[a][1].type === "strikethroughSequenceTemporary" && (i[a][1].type = "data");
    return i;
  }
  function l(i, o, a) {
    const s = this.previous, f = this.events;
    let c = 0;
    return p;
    function p(k) {
      return s === 126 && f[f.length - 1][1].type !== "characterEscape" ? a(k) : (i.enter("strikethroughSequenceTemporary"), h(k));
    }
    function h(k) {
      const C = Se(s);
      if (k === 126) return c > 1 ? a(k) : (i.consume(k), c++, h);
      if (c < 2 && !t) return a(k);
      const I = i.exit("strikethroughSequenceTemporary"), x = Se(k);
      return I._open = !x || x === 2 && !!C, I._close = !C || C === 2 && !!x, o(k);
    }
  }
}
class wo {
  constructor() {
    this.map = [], this.index = /* @__PURE__ */ new Map();
  }
  add(n, t, r) {
    So(this, n, t, r);
  }
  consume(n) {
    if (this.map.sort(function(l, i) {
      return l[0] - i[0];
    }), this.map.length === 0) return;
    let t = this.map.length;
    const r = [];
    for (; t > 0; ) t -= 1, r.push(n.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), n.length = this.map[t][0];
    r.push(n.slice()), n.length = 0;
    let u = r.pop();
    for (; u; ) {
      for (const l of u) n.push(l);
      u = r.pop();
    }
    this.map.length = 0, this.index.clear();
  }
}
function So(e2, n, t, r) {
  if (t === 0 && r.length === 0) return;
  const u = e2.index.get(n);
  if (u) {
    u[1] += t, u[2].push(...r);
    return;
  }
  const l = [n, t, r];
  e2.map.push(l), e2.index.set(n, l);
}
function Co(e2, n) {
  let t = false;
  const r = [];
  for (; n < e2.length; ) {
    const u = e2[n];
    if (t) {
      if (u[0] === "enter") u[1].type === "tableContent" && r.push(e2[n + 1][1].type === "tableDelimiterMarker" ? "left" : "none");
      else if (u[1].type === "tableContent") {
        if (e2[n - 1][1].type === "tableDelimiterMarker") {
          const l = r.length - 1;
          r[l] = r[l] === "left" ? "center" : "right";
        }
      } else if (u[1].type === "tableDelimiterRow") break;
    } else u[0] === "enter" && u[1].type === "tableDelimiterRow" && (t = true);
    n += 1;
  }
  return r;
}
function Io() {
  return { flow: { null: { name: "table", tokenize: Eo, resolveAll: zo } } };
}
function Eo(e2, n, t) {
  const r = this;
  let u = 0, l = 0, i;
  return o;
  function o(d) {
    let z = r.events.length - 1;
    for (; z > -1; ) {
      const { type: V } = r.events[z][1];
      if (V === "lineEnding" || V === "linePrefix") z--;
      else break;
    }
    const A = z > -1 ? r.events[z][1].type : null, N = A === "tableHead" || A === "tableRow" ? y : a;
    return N === y && r.parser.lazy[r.now().line] ? t(d) : N(d);
  }
  function a(d) {
    return e2.enter("tableHead"), e2.enter("tableRow"), s(d);
  }
  function s(d) {
    return d === 124 || (i = true, l += 1), f(d);
  }
  function f(d) {
    return d === null ? t(d) : T(d) ? l > 1 ? (l = 0, r.interrupt = true, e2.exit("tableRow"), e2.enter("lineEnding"), e2.consume(d), e2.exit("lineEnding"), h) : t(d) : _(d) ? R(e2, f, "whitespace")(d) : (l += 1, i && (i = false, u += 1), d === 124 ? (e2.enter("tableCellDivider"), e2.consume(d), e2.exit("tableCellDivider"), i = true, f) : (e2.enter("data"), c(d)));
  }
  function c(d) {
    return d === null || d === 124 || q(d) ? (e2.exit("data"), f(d)) : (e2.consume(d), d === 92 ? p : c);
  }
  function p(d) {
    return d === 92 || d === 124 ? (e2.consume(d), c) : c(d);
  }
  function h(d) {
    return r.interrupt = false, r.parser.lazy[r.now().line] ? t(d) : (e2.enter("tableDelimiterRow"), i = false, _(d) ? R(e2, k, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(d) : k(d));
  }
  function k(d) {
    return d === 45 || d === 58 ? I(d) : d === 124 ? (i = true, e2.enter("tableCellDivider"), e2.consume(d), e2.exit("tableCellDivider"), C) : P(d);
  }
  function C(d) {
    return _(d) ? R(e2, I, "whitespace")(d) : I(d);
  }
  function I(d) {
    return d === 58 ? (l += 1, i = true, e2.enter("tableDelimiterMarker"), e2.consume(d), e2.exit("tableDelimiterMarker"), x) : d === 45 ? (l += 1, x(d)) : d === null || T(d) ? L(d) : P(d);
  }
  function x(d) {
    return d === 45 ? (e2.enter("tableDelimiterFiller"), E(d)) : P(d);
  }
  function E(d) {
    return d === 45 ? (e2.consume(d), E) : d === 58 ? (i = true, e2.exit("tableDelimiterFiller"), e2.enter("tableDelimiterMarker"), e2.consume(d), e2.exit("tableDelimiterMarker"), w) : (e2.exit("tableDelimiterFiller"), w(d));
  }
  function w(d) {
    return _(d) ? R(e2, L, "whitespace")(d) : L(d);
  }
  function L(d) {
    return d === 124 ? k(d) : d === null || T(d) ? !i || u !== l ? P(d) : (e2.exit("tableDelimiterRow"), e2.exit("tableHead"), n(d)) : P(d);
  }
  function P(d) {
    return t(d);
  }
  function y(d) {
    return e2.enter("tableRow"), M(d);
  }
  function M(d) {
    return d === 124 ? (e2.enter("tableCellDivider"), e2.consume(d), e2.exit("tableCellDivider"), M) : d === null || T(d) ? (e2.exit("tableRow"), n(d)) : _(d) ? R(e2, M, "whitespace")(d) : (e2.enter("data"), H(d));
  }
  function H(d) {
    return d === null || d === 124 || q(d) ? (e2.exit("data"), M(d)) : (e2.consume(d), d === 92 ? O : H);
  }
  function O(d) {
    return d === 92 || d === 124 ? (e2.consume(d), H) : H(d);
  }
}
function zo(e2, n) {
  let t = -1, r = true, u = 0, l = [0, 0, 0, 0], i = [0, 0, 0, 0], o = false, a = 0, s, f, c;
  const p = new wo();
  for (; ++t < e2.length; ) {
    const h = e2[t], k = h[1];
    h[0] === "enter" ? k.type === "tableHead" ? (o = false, a !== 0 && (Zt(p, n, a, s, f), f = void 0, a = 0), s = { type: "table", start: Object.assign({}, k.start), end: Object.assign({}, k.end) }, p.add(t, 0, [["enter", s, n]])) : k.type === "tableRow" || k.type === "tableDelimiterRow" ? (r = true, c = void 0, l = [0, 0, 0, 0], i = [0, t + 1, 0, 0], o && (o = false, f = { type: "tableBody", start: Object.assign({}, k.start), end: Object.assign({}, k.end) }, p.add(t, 0, [["enter", f, n]])), u = k.type === "tableDelimiterRow" ? 2 : f ? 3 : 1) : u && (k.type === "data" || k.type === "tableDelimiterMarker" || k.type === "tableDelimiterFiller") ? (r = false, i[2] === 0 && (l[1] !== 0 && (i[0] = i[1], c = Re(p, n, l, u, void 0, c), l = [0, 0, 0, 0]), i[2] = t)) : k.type === "tableCellDivider" && (r ? r = false : (l[1] !== 0 && (i[0] = i[1], c = Re(p, n, l, u, void 0, c)), l = i, i = [l[1], t, 0, 0])) : k.type === "tableHead" ? (o = true, a = t) : k.type === "tableRow" || k.type === "tableDelimiterRow" ? (a = t, l[1] !== 0 ? (i[0] = i[1], c = Re(p, n, l, u, t, c)) : i[1] !== 0 && (c = Re(p, n, i, u, t, c)), u = 0) : u && (k.type === "data" || k.type === "tableDelimiterMarker" || k.type === "tableDelimiterFiller") && (i[3] = t);
  }
  for (a !== 0 && Zt(p, n, a, s, f), p.consume(n.events), t = -1; ++t < n.events.length; ) {
    const h = n.events[t];
    h[0] === "enter" && h[1].type === "table" && (h[1]._align = Co(n.events, t));
  }
  return e2;
}
function Re(e2, n, t, r, u, l) {
  const i = r === 1 ? "tableHeader" : r === 2 ? "tableDelimiter" : "tableData", o = "tableContent";
  t[0] !== 0 && (l.end = Object.assign({}, we(n.events, t[0])), e2.add(t[0], 0, [["exit", l, n]]));
  const a = we(n.events, t[1]);
  if (l = { type: i, start: Object.assign({}, a), end: Object.assign({}, a) }, e2.add(t[1], 0, [["enter", l, n]]), t[2] !== 0) {
    const s = we(n.events, t[2]), f = we(n.events, t[3]), c = { type: o, start: Object.assign({}, s), end: Object.assign({}, f) };
    if (e2.add(t[2], 0, [["enter", c, n]]), r !== 2) {
      const p = n.events[t[2]], h = n.events[t[3]];
      if (p[1].end = Object.assign({}, h[1].end), p[1].type = "chunkText", p[1].contentType = "text", t[3] > t[2] + 1) {
        const k = t[2] + 1, C = t[3] - t[2] - 1;
        e2.add(k, C, []);
      }
    }
    e2.add(t[3] + 1, 0, [["exit", c, n]]);
  }
  return u !== void 0 && (l.end = Object.assign({}, we(n.events, u)), e2.add(u, 0, [["exit", l, n]]), l = void 0), l;
}
function Zt(e2, n, t, r, u) {
  const l = [], i = we(n.events, t);
  u && (u.end = Object.assign({}, i), l.push(["exit", u, n])), r.end = Object.assign({}, i), l.push(["exit", r, n]), e2.add(t + 1, 0, l);
}
function we(e2, n) {
  const t = e2[n], r = t[0] === "enter" ? "start" : "end";
  return t[1][r];
}
const Ao = { name: "tasklistCheck", tokenize: Fo };
function To() {
  return { text: { 91: Ao } };
}
function Fo(e2, n, t) {
  const r = this;
  return u;
  function u(a) {
    return r.previous !== null || !r._gfmTasklistFirstContentOfListItem ? t(a) : (e2.enter("taskListCheck"), e2.enter("taskListCheckMarker"), e2.consume(a), e2.exit("taskListCheckMarker"), l);
  }
  function l(a) {
    return q(a) ? (e2.enter("taskListCheckValueUnchecked"), e2.consume(a), e2.exit("taskListCheckValueUnchecked"), i) : a === 88 || a === 120 ? (e2.enter("taskListCheckValueChecked"), e2.consume(a), e2.exit("taskListCheckValueChecked"), i) : t(a);
  }
  function i(a) {
    return a === 93 ? (e2.enter("taskListCheckMarker"), e2.consume(a), e2.exit("taskListCheckMarker"), e2.exit("taskListCheck"), o) : t(a);
  }
  function o(a) {
    return T(a) ? n(a) : _(a) ? e2.check({ tokenize: Lo }, n, t)(a) : t(a);
  }
}
function Lo(e2, n, t) {
  return R(e2, r, "whitespace");
  function r(u) {
    return u === null ? t(u) : n(u);
  }
}
function Po(e2) {
  return Xt([to(), fo(), yo(e2), Io(), To()]);
}
const _o = {};
function No(e2) {
  const n = this, t = e2 || _o, r = n.data(), u = r.micromarkExtensions || (r.micromarkExtensions = []), l = r.fromMarkdownExtensions || (r.fromMarkdownExtensions = []), i = r.toMarkdownExtensions || (r.toMarkdownExtensions = []);
  u.push(Po(t)), l.push(Jl()), i.push(Kl(t));
}
export { ot as E, Su as S, G as V, Y as a, or as b, Mo as c, No as d, mn as e, R as f, He as g, fl as h, bl as i, cu as j, Fe as k, cl as l, T as m, Fn as n, Ro as o, sl as p, Dl as q, Oo as r, ct as t, Bo as u, xl as v };
