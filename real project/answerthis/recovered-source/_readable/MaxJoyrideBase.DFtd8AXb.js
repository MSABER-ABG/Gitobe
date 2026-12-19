import { a3 as y, A as br, j as de } from "./index.B4KJdnIm.js";
import { g as De, c as wr, R as P, r as S } from "./utils.B3KshGJL.js";
import { R as ke, r as Ae } from "./vendor.GQQ2lcjK.js";
import { u as Or } from "./useIsMobile.DBACiKZV.js";
function _t(e) {
  return (t) => typeof t === e;
}
var Er = _t("function"), Sr = (e) => e === null, it = (e) => Object.prototype.toString.call(e).slice(8, -1) === "RegExp", st = (e) => !Tr(e) && !Sr(e) && (Er(e) || typeof e == "object"), Tr = _t("undefined");
function xr(e, t) {
  const { length: r } = e;
  if (r !== t.length) return false;
  for (let o = r; o-- !== 0; ) if (!j(e[o], t[o])) return false;
  return true;
}
function Pr(e, t) {
  if (e.byteLength !== t.byteLength) return false;
  const r = new DataView(e.buffer), o = new DataView(t.buffer);
  let n = e.byteLength;
  for (; n--; ) if (r.getUint8(n) !== o.getUint8(n)) return false;
  return true;
}
function Cr(e, t) {
  if (e.size !== t.size) return false;
  for (const r of e.entries()) if (!t.has(r[0])) return false;
  for (const r of e.entries()) if (!j(r[1], t.get(r[0]))) return false;
  return true;
}
function Rr(e, t) {
  if (e.size !== t.size) return false;
  for (const r of e.entries()) if (!t.has(r[0])) return false;
  return true;
}
function j(e, t) {
  if (e === t) return true;
  if (e && st(e) && t && st(t)) {
    if (e.constructor !== t.constructor) return false;
    if (Array.isArray(e) && Array.isArray(t)) return xr(e, t);
    if (e instanceof Map && t instanceof Map) return Cr(e, t);
    if (e instanceof Set && t instanceof Set) return Rr(e, t);
    if (ArrayBuffer.isView(e) && ArrayBuffer.isView(t)) return Pr(e, t);
    if (it(e) && it(t)) return e.source === t.source && e.flags === t.flags;
    if (e.valueOf !== Object.prototype.valueOf) return e.valueOf() === t.valueOf();
    if (e.toString !== Object.prototype.toString) return e.toString() === t.toString();
    const r = Object.keys(e), o = Object.keys(t);
    if (r.length !== o.length) return false;
    for (let n = r.length; n-- !== 0; ) if (!Object.prototype.hasOwnProperty.call(t, r[n])) return false;
    for (let n = r.length; n-- !== 0; ) {
      const i = r[n];
      if (!(i === "_owner" && e.$$typeof) && !j(e[i], t[i])) return false;
    }
    return true;
  }
  return Number.isNaN(e) && Number.isNaN(t) ? true : e === t;
}
var Nr = ["Array", "ArrayBuffer", "AsyncFunction", "AsyncGenerator", "AsyncGeneratorFunction", "Date", "Error", "Function", "Generator", "GeneratorFunction", "HTMLElement", "Map", "Object", "Promise", "RegExp", "Set", "WeakMap", "WeakSet"], Ir = ["bigint", "boolean", "null", "number", "string", "symbol", "undefined"];
function Be(e) {
  const t = Object.prototype.toString.call(e).slice(8, -1);
  if (/HTML\w+Element/.test(t)) return "HTMLElement";
  if (kr(t)) return t;
}
function $(e) {
  return (t) => Be(t) === e;
}
function kr(e) {
  return Nr.includes(e);
}
function ue(e) {
  return (t) => typeof t === e;
}
function Ar(e) {
  return Ir.includes(e);
}
var Lr = ["innerHTML", "ownerDocument", "style", "attributes", "nodeValue"];
function b(e) {
  if (e === null) return "null";
  switch (typeof e) {
    case "bigint":
      return "bigint";
    case "boolean":
      return "boolean";
    case "number":
      return "number";
    case "string":
      return "string";
    case "symbol":
      return "symbol";
    case "undefined":
      return "undefined";
  }
  if (b.array(e)) return "Array";
  if (b.plainFunction(e)) return "Function";
  const t = Be(e);
  return t || "Object";
}
b.array = Array.isArray;
b.arrayOf = (e, t) => !b.array(e) && !b.function(t) ? false : e.every((r) => t(r));
b.asyncGeneratorFunction = (e) => Be(e) === "AsyncGeneratorFunction";
b.asyncFunction = $("AsyncFunction");
b.bigint = ue("bigint");
b.boolean = (e) => e === true || e === false;
b.date = $("Date");
b.defined = (e) => !b.undefined(e);
b.domElement = (e) => b.object(e) && !b.plainObject(e) && e.nodeType === 1 && b.string(e.nodeName) && Lr.every((t) => t in e);
b.empty = (e) => b.string(e) && e.length === 0 || b.array(e) && e.length === 0 || b.object(e) && !b.map(e) && !b.set(e) && Object.keys(e).length === 0 || b.set(e) && e.size === 0 || b.map(e) && e.size === 0;
b.error = $("Error");
b.function = ue("function");
b.generator = (e) => b.iterable(e) && b.function(e.next) && b.function(e.throw);
b.generatorFunction = $("GeneratorFunction");
b.instanceOf = (e, t) => !e || !t ? false : Object.getPrototypeOf(e) === t.prototype;
b.iterable = (e) => !b.nullOrUndefined(e) && b.function(e[Symbol.iterator]);
b.map = $("Map");
b.nan = (e) => Number.isNaN(e);
b.null = (e) => e === null;
b.nullOrUndefined = (e) => b.null(e) || b.undefined(e);
b.number = (e) => ue("number")(e) && !b.nan(e);
b.numericString = (e) => b.string(e) && e.length > 0 && !Number.isNaN(Number(e));
b.object = (e) => !b.nullOrUndefined(e) && (b.function(e) || typeof e == "object");
b.oneOf = (e, t) => b.array(e) ? e.indexOf(t) > -1 : false;
b.plainFunction = $("Function");
b.plainObject = (e) => {
  if (Be(e) !== "Object") return false;
  const t = Object.getPrototypeOf(e);
  return t === null || t === Object.getPrototypeOf({});
};
b.primitive = (e) => b.null(e) || Ar(typeof e);
b.promise = $("Promise");
b.propertyOf = (e, t, r) => {
  if (!b.object(e) || !t) return false;
  const o = e[t];
  return b.function(r) ? r(o) : b.defined(o);
};
b.regexp = $("RegExp");
b.set = $("Set");
b.string = ue("string");
b.symbol = ue("symbol");
b.undefined = ue("undefined");
b.weakMap = $("WeakMap");
b.weakSet = $("WeakSet");
var w = b;
function jr(...e) {
  return e.every((t) => w.string(t) || w.array(t) || w.plainObject(t));
}
function Fr(e, t, r) {
  return Mt(e, t) ? [e, t].every(w.array) ? !e.some(ft(r)) && t.some(ft(r)) : [e, t].every(w.plainObject) ? !Object.entries(e).some(ut(r)) && Object.entries(t).some(ut(r)) : t === r : false;
}
function at(e, t, r) {
  const { actual: o, key: n, previous: i, type: s } = r, a = q(e, n), l = q(t, n);
  let u = [a, l].every(w.number) && (s === "increased" ? a < l : a > l);
  return w.undefined(o) || (u = u && l === o), w.undefined(i) || (u = u && a === i), u;
}
function lt(e, t, r) {
  const { key: o, type: n, value: i } = r, s = q(e, o), a = q(t, o), l = n === "added" ? s : a, u = n === "added" ? a : s;
  if (!w.nullOrUndefined(i)) {
    if (w.defined(l)) {
      if (w.array(l) || w.plainObject(l)) return Fr(l, u, i);
    } else return j(u, i);
    return false;
  }
  return [s, a].every(w.array) ? !u.every(Xe(l)) : [s, a].every(w.plainObject) ? _r(Object.keys(l), Object.keys(u)) : ![s, a].every((f) => w.primitive(f) && w.defined(f)) && (n === "added" ? !w.defined(s) && w.defined(a) : w.defined(s) && !w.defined(a));
}
function ct(e, t, { key: r } = {}) {
  let o = q(e, r), n = q(t, r);
  if (!Mt(o, n)) throw new TypeError("Inputs have different types");
  if (!jr(o, n)) throw new TypeError("Inputs don't have length");
  return [o, n].every(w.plainObject) && (o = Object.keys(o), n = Object.keys(n)), [o, n];
}
function ut(e) {
  return ([t, r]) => w.array(e) ? j(e, r) || e.some((o) => j(o, r) || w.array(r) && Xe(r)(o)) : w.plainObject(e) && e[t] ? !!e[t] && j(e[t], r) : j(e, r);
}
function _r(e, t) {
  return t.some((r) => !e.includes(r));
}
function ft(e) {
  return (t) => w.array(e) ? e.some((r) => j(r, t) || w.array(t) && Xe(t)(r)) : j(e, t);
}
function he(e, t) {
  return w.array(e) ? e.some((r) => j(r, t)) : j(e, t);
}
function Xe(e) {
  return (t) => e.some((r) => j(r, t));
}
function Mt(...e) {
  return e.every(w.array) || e.every(w.number) || e.every(w.plainObject) || e.every(w.string);
}
function q(e, t) {
  return w.plainObject(e) || w.array(e) ? w.string(t) ? t.split(".").reduce((o, n) => o && o[n], e) : w.number(t) ? e[t] : e : e;
}
function je(e, t) {
  if ([e, t].some(w.nullOrUndefined)) throw new Error("Missing required parameters");
  if (![e, t].every((f) => w.plainObject(f) || w.array(f))) throw new Error("Expected plain objects or array");
  return { added: (f, c) => {
    try {
      return lt(e, t, { key: f, type: "added", value: c });
    } catch {
      return false;
    }
  }, changed: (f, c, p) => {
    try {
      const h = q(e, f), m = q(t, f), g = w.defined(c), E = w.defined(p);
      if (g || E) {
        const T = E ? he(p, h) : !he(c, h), v = he(c, m);
        return T && v;
      }
      return [h, m].every(w.array) || [h, m].every(w.plainObject) ? !j(h, m) : h !== m;
    } catch {
      return false;
    }
  }, changedFrom: (f, c, p) => {
    if (!w.defined(f)) return false;
    try {
      const h = q(e, f), m = q(t, f), g = w.defined(p);
      return he(c, h) && (g ? he(p, m) : !g);
    } catch {
      return false;
    }
  }, decreased: (f, c, p) => {
    if (!w.defined(f)) return false;
    try {
      return at(e, t, { key: f, actual: c, previous: p, type: "decreased" });
    } catch {
      return false;
    }
  }, emptied: (f) => {
    try {
      const [c, p] = ct(e, t, { key: f });
      return !!c.length && !p.length;
    } catch {
      return false;
    }
  }, filled: (f) => {
    try {
      const [c, p] = ct(e, t, { key: f });
      return !c.length && !!p.length;
    } catch {
      return false;
    }
  }, increased: (f, c, p) => {
    if (!w.defined(f)) return false;
    try {
      return at(e, t, { key: f, actual: c, previous: p, type: "increased" });
    } catch {
      return false;
    }
  }, removed: (f, c) => {
    try {
      return lt(e, t, { key: f, type: "removed", value: c });
    } catch {
      return false;
    }
  } };
}
var Mr = new Error("Element already at target scroll position"), Dr = new Error("Scroll cancelled"), Br = Math.min, pt = Date.now, Wr = { left: dt("scrollLeft"), top: dt("scrollTop") };
function dt(e) {
  return function(r, o, n, i) {
    n = n || {}, typeof n == "function" && (i = n, n = {}), typeof i != "function" && (i = Ur);
    var s = pt(), a = r[e], l = n.ease || $r, u = isNaN(n.duration) ? 350 : +n.duration, f = false;
    return a === o ? i(Mr, r[e]) : requestAnimationFrame(p), c;
    function c() {
      f = true;
    }
    function p(h) {
      if (f) return i(Dr, r[e]);
      var m = pt(), g = Br(1, (m - s) / u), E = l(g);
      r[e] = E * (o - a) + a, g < 1 ? requestAnimationFrame(p) : requestAnimationFrame(function() {
        i(null, r[e]);
      });
    }
  };
}
function $r(e) {
  return 0.5 * (1 - Math.cos(Math.PI * e));
}
function Ur() {
}
const Hr = De(Wr);
var Dt = { exports: {} };
(function(e) {
  (function(t, r) {
    e.exports ? e.exports = r() : t.Scrollparent = r();
  })(wr, function() {
    function t(o) {
      var n = getComputedStyle(o, null).getPropertyValue("overflow");
      return n.indexOf("scroll") > -1 || n.indexOf("auto") > -1;
    }
    function r(o) {
      if (o instanceof HTMLElement || o instanceof SVGElement) {
        for (var n = o.parentNode; n.parentNode; ) {
          if (t(n)) return n;
          n = n.parentNode;
        }
        return document.scrollingElement || document.documentElement;
      }
    }
    return r;
  });
})(Dt);
var zr = Dt.exports;
const Bt = De(zr);
var Gr = function(e) {
  return Object.prototype.hasOwnProperty.call(e, "props");
}, qr = function(e, t) {
  return e + be(t);
}, be = function(e) {
  return e === null || typeof e == "boolean" || typeof e > "u" ? "" : typeof e == "number" ? e.toString() : typeof e == "string" ? e : Array.isArray(e) ? e.reduce(qr, "") : Gr(e) && Object.prototype.hasOwnProperty.call(e.props, "children") ? be(e.props.children) : "";
};
be.default = be;
var Vr = be;
const ht = De(Vr);
var Kr = function(t) {
  return Yr(t) && !Jr(t);
};
function Yr(e) {
  return !!e && typeof e == "object";
}
function Jr(e) {
  var t = Object.prototype.toString.call(e);
  return t === "[object RegExp]" || t === "[object Date]" || Qr(e);
}
var Xr = typeof Symbol == "function" && Symbol.for, Zr = Xr ? /* @__PURE__ */ Symbol.for("react.element") : 60103;
function Qr(e) {
  return e.$$typeof === Zr;
}
function en(e) {
  return Array.isArray(e) ? [] : {};
}
function we(e, t) {
  return t.clone !== false && t.isMergeableObject(e) ? ie(en(e), e, t) : e;
}
function tn(e, t, r) {
  return e.concat(t).map(function(o) {
    return we(o, r);
  });
}
function rn(e, t) {
  if (!t.customMerge) return ie;
  var r = t.customMerge(e);
  return typeof r == "function" ? r : ie;
}
function nn(e) {
  return Object.getOwnPropertySymbols ? Object.getOwnPropertySymbols(e).filter(function(t) {
    return Object.propertyIsEnumerable.call(e, t);
  }) : [];
}
function mt(e) {
  return Object.keys(e).concat(nn(e));
}
function Wt(e, t) {
  try {
    return t in e;
  } catch {
    return false;
  }
}
function on(e, t) {
  return Wt(e, t) && !(Object.hasOwnProperty.call(e, t) && Object.propertyIsEnumerable.call(e, t));
}
function sn(e, t, r) {
  var o = {};
  return r.isMergeableObject(e) && mt(e).forEach(function(n) {
    o[n] = we(e[n], r);
  }), mt(t).forEach(function(n) {
    on(e, n) || (Wt(e, n) && r.isMergeableObject(t[n]) ? o[n] = rn(n, r)(e[n], t[n], r) : o[n] = we(t[n], r));
  }), o;
}
function ie(e, t, r) {
  r = r || {}, r.arrayMerge = r.arrayMerge || tn, r.isMergeableObject = r.isMergeableObject || Kr, r.cloneUnlessOtherwiseSpecified = we;
  var o = Array.isArray(t), n = Array.isArray(e), i = o === n;
  return i ? o ? r.arrayMerge(e, t, r) : sn(e, t, r) : we(t, r);
}
ie.all = function(t, r) {
  if (!Array.isArray(t)) throw new Error("first argument should be an array");
  return t.reduce(function(o, n) {
    return ie(o, n, r);
  }, {});
};
var an = ie, ln = an;
const W = De(ln);
/**!
* @fileOverview Kickass library to create and place poppers near their reference elements.
* @version 1.16.1
* @license
* Copyright (c) 2016 Federico Zivolo and contributors
*
* Permission is hereby granted, free of charge, to any person obtaining a copy
* of this software and associated documentation files (the "Software"), to deal
* in the Software without restriction, including without limitation the rights
* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
* copies of the Software, and to permit persons to whom the Software is
* furnished to do so, subject to the following conditions:
*
* The above copyright notice and this permission notice shall be included in all
* copies or substantial portions of the Software.
*
* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
* SOFTWARE.
*/
var Se = typeof window < "u" && typeof document < "u" && typeof navigator < "u", cn = (function() {
  for (var e = ["Edge", "Trident", "Firefox"], t = 0; t < e.length; t += 1) if (Se && navigator.userAgent.indexOf(e[t]) >= 0) return 1;
  return 0;
})();
function un(e) {
  var t = false;
  return function() {
    t || (t = true, window.Promise.resolve().then(function() {
      t = false, e();
    }));
  };
}
function fn(e) {
  var t = false;
  return function() {
    t || (t = true, setTimeout(function() {
      t = false, e();
    }, cn));
  };
}
var pn = Se && window.Promise, dn = pn ? un : fn;
function $t(e) {
  var t = {};
  return e && t.toString.call(e) === "[object Function]";
}
function te(e, t) {
  if (e.nodeType !== 1) return [];
  var r = e.ownerDocument.defaultView, o = r.getComputedStyle(e, null);
  return t ? o[t] : o;
}
function Ze(e) {
  return e.nodeName === "HTML" ? e : e.parentNode || e.host;
}
function Te(e) {
  if (!e) return document.body;
  switch (e.nodeName) {
    case "HTML":
    case "BODY":
      return e.ownerDocument.body;
    case "#document":
      return e.body;
  }
  var t = te(e), r = t.overflow, o = t.overflowX, n = t.overflowY;
  return /(auto|scroll|overlay)/.test(r + n + o) ? e : Te(Ze(e));
}
function Ut(e) {
  return e && e.referenceNode ? e.referenceNode : e;
}
var gt = Se && !!(window.MSInputMethodContext && document.documentMode), yt = Se && /MSIE 10/.test(navigator.userAgent);
function fe(e) {
  return e === 11 ? gt : e === 10 ? yt : gt || yt;
}
function se(e) {
  if (!e) return document.documentElement;
  for (var t = fe(10) ? document.body : null, r = e.offsetParent || null; r === t && e.nextElementSibling; ) r = (e = e.nextElementSibling).offsetParent;
  var o = r && r.nodeName;
  return !o || o === "BODY" || o === "HTML" ? e ? e.ownerDocument.documentElement : document.documentElement : ["TH", "TD", "TABLE"].indexOf(r.nodeName) !== -1 && te(r, "position") === "static" ? se(r) : r;
}
function hn(e) {
  var t = e.nodeName;
  return t === "BODY" ? false : t === "HTML" || se(e.firstElementChild) === e;
}
function Ge(e) {
  return e.parentNode !== null ? Ge(e.parentNode) : e;
}
function Fe(e, t) {
  if (!e || !e.nodeType || !t || !t.nodeType) return document.documentElement;
  var r = e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING, o = r ? e : t, n = r ? t : e, i = document.createRange();
  i.setStart(o, 0), i.setEnd(n, 0);
  var s = i.commonAncestorContainer;
  if (e !== s && t !== s || o.contains(n)) return hn(s) ? s : se(s);
  var a = Ge(e);
  return a.host ? Fe(a.host, t) : Fe(e, Ge(t).host);
}
function ae(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "top", r = t === "top" ? "scrollTop" : "scrollLeft", o = e.nodeName;
  if (o === "BODY" || o === "HTML") {
    var n = e.ownerDocument.documentElement, i = e.ownerDocument.scrollingElement || n;
    return i[r];
  }
  return e[r];
}
function mn(e, t) {
  var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false, o = ae(t, "top"), n = ae(t, "left"), i = r ? -1 : 1;
  return e.top += o * i, e.bottom += o * i, e.left += n * i, e.right += n * i, e;
}
function vt(e, t) {
  var r = t === "x" ? "Left" : "Top", o = r === "Left" ? "Right" : "Bottom";
  return parseFloat(e["border" + r + "Width"]) + parseFloat(e["border" + o + "Width"]);
}
function bt(e, t, r, o) {
  return Math.max(t["offset" + e], t["scroll" + e], r["client" + e], r["offset" + e], r["scroll" + e], fe(10) ? parseInt(r["offset" + e]) + parseInt(o["margin" + (e === "Height" ? "Top" : "Left")]) + parseInt(o["margin" + (e === "Height" ? "Bottom" : "Right")]) : 0);
}
function Ht(e) {
  var t = e.body, r = e.documentElement, o = fe(10) && getComputedStyle(r);
  return { height: bt("Height", t, r, o), width: bt("Width", t, r, o) };
}
var gn = function(e, t) {
  if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
}, yn = /* @__PURE__ */ (function() {
  function e(t, r) {
    for (var o = 0; o < r.length; o++) {
      var n = r[o];
      n.enumerable = n.enumerable || false, n.configurable = true, "value" in n && (n.writable = true), Object.defineProperty(t, n.key, n);
    }
  }
  return function(t, r, o) {
    return r && e(t.prototype, r), o && e(t, o), t;
  };
})(), le = function(e, t, r) {
  return t in e ? Object.defineProperty(e, t, { value: r, enumerable: true, configurable: true, writable: true }) : e[t] = r, e;
}, B = Object.assign || function(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t];
    for (var o in r) Object.prototype.hasOwnProperty.call(r, o) && (e[o] = r[o]);
  }
  return e;
};
function X(e) {
  return B({}, e, { right: e.left + e.width, bottom: e.top + e.height });
}
function qe(e) {
  var t = {};
  try {
    if (fe(10)) {
      t = e.getBoundingClientRect();
      var r = ae(e, "top"), o = ae(e, "left");
      t.top += r, t.left += o, t.bottom += r, t.right += o;
    } else t = e.getBoundingClientRect();
  } catch {
  }
  var n = { left: t.left, top: t.top, width: t.right - t.left, height: t.bottom - t.top }, i = e.nodeName === "HTML" ? Ht(e.ownerDocument) : {}, s = i.width || e.clientWidth || n.width, a = i.height || e.clientHeight || n.height, l = e.offsetWidth - s, u = e.offsetHeight - a;
  if (l || u) {
    var f = te(e);
    l -= vt(f, "x"), u -= vt(f, "y"), n.width -= l, n.height -= u;
  }
  return X(n);
}
function Qe(e, t) {
  var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false, o = fe(10), n = t.nodeName === "HTML", i = qe(e), s = qe(t), a = Te(e), l = te(t), u = parseFloat(l.borderTopWidth), f = parseFloat(l.borderLeftWidth);
  r && n && (s.top = Math.max(s.top, 0), s.left = Math.max(s.left, 0));
  var c = X({ top: i.top - s.top - u, left: i.left - s.left - f, width: i.width, height: i.height });
  if (c.marginTop = 0, c.marginLeft = 0, !o && n) {
    var p = parseFloat(l.marginTop), h = parseFloat(l.marginLeft);
    c.top -= u - p, c.bottom -= u - p, c.left -= f - h, c.right -= f - h, c.marginTop = p, c.marginLeft = h;
  }
  return (o && !r ? t.contains(a) : t === a && a.nodeName !== "BODY") && (c = mn(c, t)), c;
}
function vn(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false, r = e.ownerDocument.documentElement, o = Qe(e, r), n = Math.max(r.clientWidth, window.innerWidth || 0), i = Math.max(r.clientHeight, window.innerHeight || 0), s = t ? 0 : ae(r), a = t ? 0 : ae(r, "left"), l = { top: s - o.top + o.marginTop, left: a - o.left + o.marginLeft, width: n, height: i };
  return X(l);
}
function zt(e) {
  var t = e.nodeName;
  if (t === "BODY" || t === "HTML") return false;
  if (te(e, "position") === "fixed") return true;
  var r = Ze(e);
  return r ? zt(r) : false;
}
function Gt(e) {
  if (!e || !e.parentElement || fe()) return document.documentElement;
  for (var t = e.parentElement; t && te(t, "transform") === "none"; ) t = t.parentElement;
  return t || document.documentElement;
}
function et(e, t, r, o) {
  var n = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : false, i = { top: 0, left: 0 }, s = n ? Gt(e) : Fe(e, Ut(t));
  if (o === "viewport") i = vn(s, n);
  else {
    var a = void 0;
    o === "scrollParent" ? (a = Te(Ze(t)), a.nodeName === "BODY" && (a = e.ownerDocument.documentElement)) : o === "window" ? a = e.ownerDocument.documentElement : a = o;
    var l = Qe(a, s, n);
    if (a.nodeName === "HTML" && !zt(s)) {
      var u = Ht(e.ownerDocument), f = u.height, c = u.width;
      i.top += l.top - l.marginTop, i.bottom = f + l.top, i.left += l.left - l.marginLeft, i.right = c + l.left;
    } else i = l;
  }
  r = r || 0;
  var p = typeof r == "number";
  return i.left += p ? r : r.left || 0, i.top += p ? r : r.top || 0, i.right -= p ? r : r.right || 0, i.bottom -= p ? r : r.bottom || 0, i;
}
function bn(e) {
  var t = e.width, r = e.height;
  return t * r;
}
function qt(e, t, r, o, n) {
  var i = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : 0;
  if (e.indexOf("auto") === -1) return e;
  var s = et(r, o, i, n), a = { top: { width: s.width, height: t.top - s.top }, right: { width: s.right - t.right, height: s.height }, bottom: { width: s.width, height: s.bottom - t.bottom }, left: { width: t.left - s.left, height: s.height } }, l = Object.keys(a).map(function(p) {
    return B({ key: p }, a[p], { area: bn(a[p]) });
  }).sort(function(p, h) {
    return h.area - p.area;
  }), u = l.filter(function(p) {
    var h = p.width, m = p.height;
    return h >= r.clientWidth && m >= r.clientHeight;
  }), f = u.length > 0 ? u[0].key : l[0].key, c = e.split("-")[1];
  return f + (c ? "-" + c : "");
}
function Vt(e, t, r) {
  var o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : null, n = o ? Gt(t) : Fe(t, Ut(r));
  return Qe(r, n, o);
}
function Kt(e) {
  var t = e.ownerDocument.defaultView, r = t.getComputedStyle(e), o = parseFloat(r.marginTop || 0) + parseFloat(r.marginBottom || 0), n = parseFloat(r.marginLeft || 0) + parseFloat(r.marginRight || 0), i = { width: e.offsetWidth + n, height: e.offsetHeight + o };
  return i;
}
function _e(e) {
  var t = { left: "right", right: "left", bottom: "top", top: "bottom" };
  return e.replace(/left|right|bottom|top/g, function(r) {
    return t[r];
  });
}
function Yt(e, t, r) {
  r = r.split("-")[0];
  var o = Kt(e), n = { width: o.width, height: o.height }, i = ["right", "left"].indexOf(r) !== -1, s = i ? "top" : "left", a = i ? "left" : "top", l = i ? "height" : "width", u = i ? "width" : "height";
  return n[s] = t[s] + t[l] / 2 - o[l] / 2, r === a ? n[a] = t[a] - o[u] : n[a] = t[_e(a)], n;
}
function xe(e, t) {
  return Array.prototype.find ? e.find(t) : e.filter(t)[0];
}
function wn(e, t, r) {
  if (Array.prototype.findIndex) return e.findIndex(function(n) {
    return n[t] === r;
  });
  var o = xe(e, function(n) {
    return n[t] === r;
  });
  return e.indexOf(o);
}
function Jt(e, t, r) {
  var o = r === void 0 ? e : e.slice(0, wn(e, "name", r));
  return o.forEach(function(n) {
    n.function && console.warn("`modifier.function` is deprecated, use `modifier.fn`!");
    var i = n.function || n.fn;
    n.enabled && $t(i) && (t.offsets.popper = X(t.offsets.popper), t.offsets.reference = X(t.offsets.reference), t = i(t, n));
  }), t;
}
function On() {
  if (!this.state.isDestroyed) {
    var e = { instance: this, styles: {}, arrowStyles: {}, attributes: {}, flipped: false, offsets: {} };
    e.offsets.reference = Vt(this.state, this.popper, this.reference, this.options.positionFixed), e.placement = qt(this.options.placement, e.offsets.reference, this.popper, this.reference, this.options.modifiers.flip.boundariesElement, this.options.modifiers.flip.padding), e.originalPlacement = e.placement, e.positionFixed = this.options.positionFixed, e.offsets.popper = Yt(this.popper, e.offsets.reference, e.placement), e.offsets.popper.position = this.options.positionFixed ? "fixed" : "absolute", e = Jt(this.modifiers, e), this.state.isCreated ? this.options.onUpdate(e) : (this.state.isCreated = true, this.options.onCreate(e));
  }
}
function Xt(e, t) {
  return e.some(function(r) {
    var o = r.name, n = r.enabled;
    return n && o === t;
  });
}
function tt(e) {
  for (var t = [false, "ms", "Webkit", "Moz", "O"], r = e.charAt(0).toUpperCase() + e.slice(1), o = 0; o < t.length; o++) {
    var n = t[o], i = n ? "" + n + r : e;
    if (typeof document.body.style[i] < "u") return i;
  }
  return null;
}
function En() {
  return this.state.isDestroyed = true, Xt(this.modifiers, "applyStyle") && (this.popper.removeAttribute("x-placement"), this.popper.style.position = "", this.popper.style.top = "", this.popper.style.left = "", this.popper.style.right = "", this.popper.style.bottom = "", this.popper.style.willChange = "", this.popper.style[tt("transform")] = ""), this.disableEventListeners(), this.options.removeOnDestroy && this.popper.parentNode.removeChild(this.popper), this;
}
function Zt(e) {
  var t = e.ownerDocument;
  return t ? t.defaultView : window;
}
function Qt(e, t, r, o) {
  var n = e.nodeName === "BODY", i = n ? e.ownerDocument.defaultView : e;
  i.addEventListener(t, r, { passive: true }), n || Qt(Te(i.parentNode), t, r, o), o.push(i);
}
function Sn(e, t, r, o) {
  r.updateBound = o, Zt(e).addEventListener("resize", r.updateBound, { passive: true });
  var n = Te(e);
  return Qt(n, "scroll", r.updateBound, r.scrollParents), r.scrollElement = n, r.eventsEnabled = true, r;
}
function Tn() {
  this.state.eventsEnabled || (this.state = Sn(this.reference, this.options, this.state, this.scheduleUpdate));
}
function xn(e, t) {
  return Zt(e).removeEventListener("resize", t.updateBound), t.scrollParents.forEach(function(r) {
    r.removeEventListener("scroll", t.updateBound);
  }), t.updateBound = null, t.scrollParents = [], t.scrollElement = null, t.eventsEnabled = false, t;
}
function Pn() {
  this.state.eventsEnabled && (cancelAnimationFrame(this.scheduleUpdate), this.state = xn(this.reference, this.state));
}
function rt(e) {
  return e !== "" && !isNaN(parseFloat(e)) && isFinite(e);
}
function Ve(e, t) {
  Object.keys(t).forEach(function(r) {
    var o = "";
    ["width", "height", "top", "right", "bottom", "left"].indexOf(r) !== -1 && rt(t[r]) && (o = "px"), e.style[r] = t[r] + o;
  });
}
function Cn(e, t) {
  Object.keys(t).forEach(function(r) {
    var o = t[r];
    o !== false ? e.setAttribute(r, t[r]) : e.removeAttribute(r);
  });
}
function Rn(e) {
  return Ve(e.instance.popper, e.styles), Cn(e.instance.popper, e.attributes), e.arrowElement && Object.keys(e.arrowStyles).length && Ve(e.arrowElement, e.arrowStyles), e;
}
function Nn(e, t, r, o, n) {
  var i = Vt(n, t, e, r.positionFixed), s = qt(r.placement, i, t, e, r.modifiers.flip.boundariesElement, r.modifiers.flip.padding);
  return t.setAttribute("x-placement", s), Ve(t, { position: r.positionFixed ? "fixed" : "absolute" }), r;
}
function In(e, t) {
  var r = e.offsets, o = r.popper, n = r.reference, i = Math.round, s = Math.floor, a = function(T) {
    return T;
  }, l = i(n.width), u = i(o.width), f = ["left", "right"].indexOf(e.placement) !== -1, c = e.placement.indexOf("-") !== -1, p = l % 2 === u % 2, h = l % 2 === 1 && u % 2 === 1, m = t ? f || c || p ? i : s : a, g = t ? i : a;
  return { left: m(h && !c && t ? o.left - 1 : o.left), top: g(o.top), bottom: g(o.bottom), right: m(o.right) };
}
var kn = Se && /Firefox/i.test(navigator.userAgent);
function An(e, t) {
  var r = t.x, o = t.y, n = e.offsets.popper, i = xe(e.instance.modifiers, function(A) {
    return A.name === "applyStyle";
  }).gpuAcceleration;
  i !== void 0 && console.warn("WARNING: `gpuAcceleration` option moved to `computeStyle` modifier and will not be supported in future versions of Popper.js!");
  var s = i !== void 0 ? i : t.gpuAcceleration, a = se(e.instance.popper), l = qe(a), u = { position: n.position }, f = In(e, window.devicePixelRatio < 2 || !kn), c = r === "bottom" ? "top" : "bottom", p = o === "right" ? "left" : "right", h = tt("transform"), m = void 0, g = void 0;
  if (c === "bottom" ? a.nodeName === "HTML" ? g = -a.clientHeight + f.bottom : g = -l.height + f.bottom : g = f.top, p === "right" ? a.nodeName === "HTML" ? m = -a.clientWidth + f.right : m = -l.width + f.right : m = f.left, s && h) u[h] = "translate3d(" + m + "px, " + g + "px, 0)", u[c] = 0, u[p] = 0, u.willChange = "transform";
  else {
    var E = c === "bottom" ? -1 : 1, T = p === "right" ? -1 : 1;
    u[c] = g * E, u[p] = m * T, u.willChange = c + ", " + p;
  }
  var v = { "x-placement": e.placement };
  return e.attributes = B({}, v, e.attributes), e.styles = B({}, u, e.styles), e.arrowStyles = B({}, e.offsets.arrow, e.arrowStyles), e;
}
function er(e, t, r) {
  var o = xe(e, function(a) {
    var l = a.name;
    return l === t;
  }), n = !!o && e.some(function(a) {
    return a.name === r && a.enabled && a.order < o.order;
  });
  if (!n) {
    var i = "`" + t + "`", s = "`" + r + "`";
    console.warn(s + " modifier is required by " + i + " modifier in order to work, be sure to include it before " + i + "!");
  }
  return n;
}
function Ln(e, t) {
  var r;
  if (!er(e.instance.modifiers, "arrow", "keepTogether")) return e;
  var o = t.element;
  if (typeof o == "string") {
    if (o = e.instance.popper.querySelector(o), !o) return e;
  } else if (!e.instance.popper.contains(o)) return console.warn("WARNING: `arrow.element` must be child of its popper element!"), e;
  var n = e.placement.split("-")[0], i = e.offsets, s = i.popper, a = i.reference, l = ["left", "right"].indexOf(n) !== -1, u = l ? "height" : "width", f = l ? "Top" : "Left", c = f.toLowerCase(), p = l ? "left" : "top", h = l ? "bottom" : "right", m = Kt(o)[u];
  a[h] - m < s[c] && (e.offsets.popper[c] -= s[c] - (a[h] - m)), a[c] + m > s[h] && (e.offsets.popper[c] += a[c] + m - s[h]), e.offsets.popper = X(e.offsets.popper);
  var g = a[c] + a[u] / 2 - m / 2, E = te(e.instance.popper), T = parseFloat(E["margin" + f]), v = parseFloat(E["border" + f + "Width"]), A = g - e.offsets.popper[c] - T - v;
  return A = Math.max(Math.min(s[u] - m, A), 0), e.arrowElement = o, e.offsets.arrow = (r = {}, le(r, c, Math.round(A)), le(r, p, ""), r), e;
}
function jn(e) {
  return e === "end" ? "start" : e === "start" ? "end" : e;
}
var tr = ["auto-start", "auto", "auto-end", "top-start", "top", "top-end", "right-start", "right", "right-end", "bottom-end", "bottom", "bottom-start", "left-end", "left", "left-start"], Ue = tr.slice(3);
function wt(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false, r = Ue.indexOf(e), o = Ue.slice(r + 1).concat(Ue.slice(0, r));
  return t ? o.reverse() : o;
}
var He = { FLIP: "flip", CLOCKWISE: "clockwise", COUNTERCLOCKWISE: "counterclockwise" };
function Fn(e, t) {
  if (Xt(e.instance.modifiers, "inner") || e.flipped && e.placement === e.originalPlacement) return e;
  var r = et(e.instance.popper, e.instance.reference, t.padding, t.boundariesElement, e.positionFixed), o = e.placement.split("-")[0], n = _e(o), i = e.placement.split("-")[1] || "", s = [];
  switch (t.behavior) {
    case He.FLIP:
      s = [o, n];
      break;
    case He.CLOCKWISE:
      s = wt(o);
      break;
    case He.COUNTERCLOCKWISE:
      s = wt(o, true);
      break;
    default:
      s = t.behavior;
  }
  return s.forEach(function(a, l) {
    if (o !== a || s.length === l + 1) return e;
    o = e.placement.split("-")[0], n = _e(o);
    var u = e.offsets.popper, f = e.offsets.reference, c = Math.floor, p = o === "left" && c(u.right) > c(f.left) || o === "right" && c(u.left) < c(f.right) || o === "top" && c(u.bottom) > c(f.top) || o === "bottom" && c(u.top) < c(f.bottom), h = c(u.left) < c(r.left), m = c(u.right) > c(r.right), g = c(u.top) < c(r.top), E = c(u.bottom) > c(r.bottom), T = o === "left" && h || o === "right" && m || o === "top" && g || o === "bottom" && E, v = ["top", "bottom"].indexOf(o) !== -1, A = !!t.flipVariations && (v && i === "start" && h || v && i === "end" && m || !v && i === "start" && g || !v && i === "end" && E), F = !!t.flipVariationsByContent && (v && i === "start" && m || v && i === "end" && h || !v && i === "start" && E || !v && i === "end" && g), D = A || F;
    (p || T || D) && (e.flipped = true, (p || T) && (o = s[l + 1]), D && (i = jn(i)), e.placement = o + (i ? "-" + i : ""), e.offsets.popper = B({}, e.offsets.popper, Yt(e.instance.popper, e.offsets.reference, e.placement)), e = Jt(e.instance.modifiers, e, "flip"));
  }), e;
}
function _n(e) {
  var t = e.offsets, r = t.popper, o = t.reference, n = e.placement.split("-")[0], i = Math.floor, s = ["top", "bottom"].indexOf(n) !== -1, a = s ? "right" : "bottom", l = s ? "left" : "top", u = s ? "width" : "height";
  return r[a] < i(o[l]) && (e.offsets.popper[l] = i(o[l]) - r[u]), r[l] > i(o[a]) && (e.offsets.popper[l] = i(o[a])), e;
}
function Mn(e, t, r, o) {
  var n = e.match(/((?:\-|\+)?\d*\.?\d*)(.*)/), i = +n[1], s = n[2];
  if (!i) return e;
  if (s.indexOf("%") === 0) {
    var a = void 0;
    switch (s) {
      case "%p":
        a = r;
        break;
      case "%":
      case "%r":
      default:
        a = o;
    }
    var l = X(a);
    return l[t] / 100 * i;
  } else if (s === "vh" || s === "vw") {
    var u = void 0;
    return s === "vh" ? u = Math.max(document.documentElement.clientHeight, window.innerHeight || 0) : u = Math.max(document.documentElement.clientWidth, window.innerWidth || 0), u / 100 * i;
  } else return i;
}
function Dn(e, t, r, o) {
  var n = [0, 0], i = ["right", "left"].indexOf(o) !== -1, s = e.split(/(\+|\-)/).map(function(f) {
    return f.trim();
  }), a = s.indexOf(xe(s, function(f) {
    return f.search(/,|\s/) !== -1;
  }));
  s[a] && s[a].indexOf(",") === -1 && console.warn("Offsets separated by white space(s) are deprecated, use a comma (,) instead.");
  var l = /\s*,\s*|\s+/, u = a !== -1 ? [s.slice(0, a).concat([s[a].split(l)[0]]), [s[a].split(l)[1]].concat(s.slice(a + 1))] : [s];
  return u = u.map(function(f, c) {
    var p = (c === 1 ? !i : i) ? "height" : "width", h = false;
    return f.reduce(function(m, g) {
      return m[m.length - 1] === "" && ["+", "-"].indexOf(g) !== -1 ? (m[m.length - 1] = g, h = true, m) : h ? (m[m.length - 1] += g, h = false, m) : m.concat(g);
    }, []).map(function(m) {
      return Mn(m, p, t, r);
    });
  }), u.forEach(function(f, c) {
    f.forEach(function(p, h) {
      rt(p) && (n[c] += p * (f[h - 1] === "-" ? -1 : 1));
    });
  }), n;
}
function Bn(e, t) {
  var r = t.offset, o = e.placement, n = e.offsets, i = n.popper, s = n.reference, a = o.split("-")[0], l = void 0;
  return rt(+r) ? l = [+r, 0] : l = Dn(r, i, s, a), a === "left" ? (i.top += l[0], i.left -= l[1]) : a === "right" ? (i.top += l[0], i.left += l[1]) : a === "top" ? (i.left += l[0], i.top -= l[1]) : a === "bottom" && (i.left += l[0], i.top += l[1]), e.popper = i, e;
}
function Wn(e, t) {
  var r = t.boundariesElement || se(e.instance.popper);
  e.instance.reference === r && (r = se(r));
  var o = tt("transform"), n = e.instance.popper.style, i = n.top, s = n.left, a = n[o];
  n.top = "", n.left = "", n[o] = "";
  var l = et(e.instance.popper, e.instance.reference, t.padding, r, e.positionFixed);
  n.top = i, n.left = s, n[o] = a, t.boundaries = l;
  var u = t.priority, f = e.offsets.popper, c = { primary: function(h) {
    var m = f[h];
    return f[h] < l[h] && !t.escapeWithReference && (m = Math.max(f[h], l[h])), le({}, h, m);
  }, secondary: function(h) {
    var m = h === "right" ? "left" : "top", g = f[m];
    return f[h] > l[h] && !t.escapeWithReference && (g = Math.min(f[m], l[h] - (h === "right" ? f.width : f.height))), le({}, m, g);
  } };
  return u.forEach(function(p) {
    var h = ["left", "top"].indexOf(p) !== -1 ? "primary" : "secondary";
    f = B({}, f, c[h](p));
  }), e.offsets.popper = f, e;
}
function $n(e) {
  var t = e.placement, r = t.split("-")[0], o = t.split("-")[1];
  if (o) {
    var n = e.offsets, i = n.reference, s = n.popper, a = ["bottom", "top"].indexOf(r) !== -1, l = a ? "left" : "top", u = a ? "width" : "height", f = { start: le({}, l, i[l]), end: le({}, l, i[l] + i[u] - s[u]) };
    e.offsets.popper = B({}, s, f[o]);
  }
  return e;
}
function Un(e) {
  if (!er(e.instance.modifiers, "hide", "preventOverflow")) return e;
  var t = e.offsets.reference, r = xe(e.instance.modifiers, function(o) {
    return o.name === "preventOverflow";
  }).boundaries;
  if (t.bottom < r.top || t.left > r.right || t.top > r.bottom || t.right < r.left) {
    if (e.hide === true) return e;
    e.hide = true, e.attributes["x-out-of-boundaries"] = "";
  } else {
    if (e.hide === false) return e;
    e.hide = false, e.attributes["x-out-of-boundaries"] = false;
  }
  return e;
}
function Hn(e) {
  var t = e.placement, r = t.split("-")[0], o = e.offsets, n = o.popper, i = o.reference, s = ["left", "right"].indexOf(r) !== -1, a = ["top", "left"].indexOf(r) === -1;
  return n[s ? "left" : "top"] = i[r] - (a ? n[s ? "width" : "height"] : 0), e.placement = _e(t), e.offsets.popper = X(n), e;
}
var zn = { shift: { order: 100, enabled: true, fn: $n }, offset: { order: 200, enabled: true, fn: Bn, offset: 0 }, preventOverflow: { order: 300, enabled: true, fn: Wn, priority: ["left", "right", "top", "bottom"], padding: 5, boundariesElement: "scrollParent" }, keepTogether: { order: 400, enabled: true, fn: _n }, arrow: { order: 500, enabled: true, fn: Ln, element: "[x-arrow]" }, flip: { order: 600, enabled: true, fn: Fn, behavior: "flip", padding: 5, boundariesElement: "viewport", flipVariations: false, flipVariationsByContent: false }, inner: { order: 700, enabled: false, fn: Hn }, hide: { order: 800, enabled: true, fn: Un }, computeStyle: { order: 850, enabled: true, fn: An, gpuAcceleration: true, x: "bottom", y: "right" }, applyStyle: { order: 900, enabled: true, fn: Rn, onLoad: Nn, gpuAcceleration: void 0 } }, Gn = { placement: "bottom", positionFixed: false, eventsEnabled: true, removeOnDestroy: false, onCreate: function() {
}, onUpdate: function() {
}, modifiers: zn }, Oe = (function() {
  function e(t, r) {
    var o = this, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    gn(this, e), this.scheduleUpdate = function() {
      return requestAnimationFrame(o.update);
    }, this.update = dn(this.update.bind(this)), this.options = B({}, e.Defaults, n), this.state = { isDestroyed: false, isCreated: false, scrollParents: [] }, this.reference = t && t.jquery ? t[0] : t, this.popper = r && r.jquery ? r[0] : r, this.options.modifiers = {}, Object.keys(B({}, e.Defaults.modifiers, n.modifiers)).forEach(function(s) {
      o.options.modifiers[s] = B({}, e.Defaults.modifiers[s] || {}, n.modifiers ? n.modifiers[s] : {});
    }), this.modifiers = Object.keys(this.options.modifiers).map(function(s) {
      return B({ name: s }, o.options.modifiers[s]);
    }).sort(function(s, a) {
      return s.order - a.order;
    }), this.modifiers.forEach(function(s) {
      s.enabled && $t(s.onLoad) && s.onLoad(o.reference, o.popper, o.options, s, o.state);
    }), this.update();
    var i = this.options.eventsEnabled;
    i && this.enableEventListeners(), this.state.eventsEnabled = i;
  }
  return yn(e, [{ key: "update", value: function() {
    return On.call(this);
  } }, { key: "destroy", value: function() {
    return En.call(this);
  } }, { key: "enableEventListeners", value: function() {
    return Tn.call(this);
  } }, { key: "disableEventListeners", value: function() {
    return Pn.call(this);
  } }]), e;
})();
Oe.Utils = (typeof window < "u" ? window : global).PopperUtils;
Oe.placements = tr;
Oe.Defaults = Gn;
var qn = ["innerHTML", "ownerDocument", "style", "attributes", "nodeValue"], Vn = ["Array", "ArrayBuffer", "AsyncFunction", "AsyncGenerator", "AsyncGeneratorFunction", "Date", "Error", "Function", "Generator", "GeneratorFunction", "HTMLElement", "Map", "Object", "Promise", "RegExp", "Set", "WeakMap", "WeakSet"], Kn = ["bigint", "boolean", "null", "number", "string", "symbol", "undefined"];
function We(e) {
  var t = Object.prototype.toString.call(e).slice(8, -1);
  if (/HTML\w+Element/.test(t)) return "HTMLElement";
  if (Yn(t)) return t;
}
function U(e) {
  return function(t) {
    return We(t) === e;
  };
}
function Yn(e) {
  return Vn.includes(e);
}
function pe(e) {
  return function(t) {
    return typeof t === e;
  };
}
function Jn(e) {
  return Kn.includes(e);
}
function d(e) {
  if (e === null) return "null";
  switch (typeof e) {
    case "bigint":
      return "bigint";
    case "boolean":
      return "boolean";
    case "number":
      return "number";
    case "string":
      return "string";
    case "symbol":
      return "symbol";
    case "undefined":
      return "undefined";
  }
  if (d.array(e)) return "Array";
  if (d.plainFunction(e)) return "Function";
  var t = We(e);
  return t || "Object";
}
d.array = Array.isArray;
d.arrayOf = function(e, t) {
  return !d.array(e) && !d.function(t) ? false : e.every(function(r) {
    return t(r);
  });
};
d.asyncGeneratorFunction = function(e) {
  return We(e) === "AsyncGeneratorFunction";
};
d.asyncFunction = U("AsyncFunction");
d.bigint = pe("bigint");
d.boolean = function(e) {
  return e === true || e === false;
};
d.date = U("Date");
d.defined = function(e) {
  return !d.undefined(e);
};
d.domElement = function(e) {
  return d.object(e) && !d.plainObject(e) && e.nodeType === 1 && d.string(e.nodeName) && qn.every(function(t) {
    return t in e;
  });
};
d.empty = function(e) {
  return d.string(e) && e.length === 0 || d.array(e) && e.length === 0 || d.object(e) && !d.map(e) && !d.set(e) && Object.keys(e).length === 0 || d.set(e) && e.size === 0 || d.map(e) && e.size === 0;
};
d.error = U("Error");
d.function = pe("function");
d.generator = function(e) {
  return d.iterable(e) && d.function(e.next) && d.function(e.throw);
};
d.generatorFunction = U("GeneratorFunction");
d.instanceOf = function(e, t) {
  return !e || !t ? false : Object.getPrototypeOf(e) === t.prototype;
};
d.iterable = function(e) {
  return !d.nullOrUndefined(e) && d.function(e[Symbol.iterator]);
};
d.map = U("Map");
d.nan = function(e) {
  return Number.isNaN(e);
};
d.null = function(e) {
  return e === null;
};
d.nullOrUndefined = function(e) {
  return d.null(e) || d.undefined(e);
};
d.number = function(e) {
  return pe("number")(e) && !d.nan(e);
};
d.numericString = function(e) {
  return d.string(e) && e.length > 0 && !Number.isNaN(Number(e));
};
d.object = function(e) {
  return !d.nullOrUndefined(e) && (d.function(e) || typeof e == "object");
};
d.oneOf = function(e, t) {
  return d.array(e) ? e.indexOf(t) > -1 : false;
};
d.plainFunction = U("Function");
d.plainObject = function(e) {
  if (We(e) !== "Object") return false;
  var t = Object.getPrototypeOf(e);
  return t === null || t === Object.getPrototypeOf({});
};
d.primitive = function(e) {
  return d.null(e) || Jn(typeof e);
};
d.promise = U("Promise");
d.propertyOf = function(e, t, r) {
  if (!d.object(e) || !t) return false;
  var o = e[t];
  return d.function(r) ? r(o) : d.defined(o);
};
d.regexp = U("RegExp");
d.set = U("Set");
d.string = pe("string");
d.symbol = pe("symbol");
d.undefined = pe("undefined");
d.weakMap = U("WeakMap");
d.weakSet = U("WeakSet");
function rr(e) {
  return function(t) {
    return typeof t === e;
  };
}
var Xn = rr("function"), Zn = function(e) {
  return e === null;
}, Ot = function(e) {
  return Object.prototype.toString.call(e).slice(8, -1) === "RegExp";
}, Et = function(e) {
  return !Qn(e) && !Zn(e) && (Xn(e) || typeof e == "object");
}, Qn = rr("undefined"), Ke = function(e) {
  var t = typeof Symbol == "function" && Symbol.iterator, r = t && e[t], o = 0;
  if (r) return r.call(e);
  if (e && typeof e.length == "number") return { next: function() {
    return e && o >= e.length && (e = void 0), { value: e && e[o++], done: !e };
  } };
  throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
function eo(e, t) {
  var r = e.length;
  if (r !== t.length) return false;
  for (var o = r; o-- !== 0; ) if (!M(e[o], t[o])) return false;
  return true;
}
function to(e, t) {
  if (e.byteLength !== t.byteLength) return false;
  for (var r = new DataView(e.buffer), o = new DataView(t.buffer), n = e.byteLength; n--; ) if (r.getUint8(n) !== o.getUint8(n)) return false;
  return true;
}
function ro(e, t) {
  var r, o, n, i;
  if (e.size !== t.size) return false;
  try {
    for (var s = Ke(e.entries()), a = s.next(); !a.done; a = s.next()) {
      var l = a.value;
      if (!t.has(l[0])) return false;
    }
  } catch (c) {
    r = { error: c };
  } finally {
    try {
      a && !a.done && (o = s.return) && o.call(s);
    } finally {
      if (r) throw r.error;
    }
  }
  try {
    for (var u = Ke(e.entries()), f = u.next(); !f.done; f = u.next()) {
      var l = f.value;
      if (!M(l[1], t.get(l[0]))) return false;
    }
  } catch (c) {
    n = { error: c };
  } finally {
    try {
      f && !f.done && (i = u.return) && i.call(u);
    } finally {
      if (n) throw n.error;
    }
  }
  return true;
}
function no(e, t) {
  var r, o;
  if (e.size !== t.size) return false;
  try {
    for (var n = Ke(e.entries()), i = n.next(); !i.done; i = n.next()) {
      var s = i.value;
      if (!t.has(s[0])) return false;
    }
  } catch (a) {
    r = { error: a };
  } finally {
    try {
      i && !i.done && (o = n.return) && o.call(n);
    } finally {
      if (r) throw r.error;
    }
  }
  return true;
}
function M(e, t) {
  if (e === t) return true;
  if (e && Et(e) && t && Et(t)) {
    if (e.constructor !== t.constructor) return false;
    if (Array.isArray(e) && Array.isArray(t)) return eo(e, t);
    if (e instanceof Map && t instanceof Map) return ro(e, t);
    if (e instanceof Set && t instanceof Set) return no(e, t);
    if (ArrayBuffer.isView(e) && ArrayBuffer.isView(t)) return to(e, t);
    if (Ot(e) && Ot(t)) return e.source === t.source && e.flags === t.flags;
    if (e.valueOf !== Object.prototype.valueOf) return e.valueOf() === t.valueOf();
    if (e.toString !== Object.prototype.toString) return e.toString() === t.toString();
    var r = Object.keys(e), o = Object.keys(t);
    if (r.length !== o.length) return false;
    for (var n = r.length; n-- !== 0; ) if (!Object.prototype.hasOwnProperty.call(t, r[n])) return false;
    for (var n = r.length; n-- !== 0; ) {
      var i = r[n];
      if (!(i === "_owner" && e.$$typeof) && !M(e[i], t[i])) return false;
    }
    return true;
  }
  return Number.isNaN(e) && Number.isNaN(t) ? true : e === t;
}
function oo() {
  for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
  return e.every(function(r) {
    return d.string(r) || d.array(r) || d.plainObject(r);
  });
}
function io(e, t, r) {
  return nr(e, t) ? [e, t].every(d.array) ? !e.some(Ct(r)) && t.some(Ct(r)) : [e, t].every(d.plainObject) ? !Object.entries(e).some(Pt(r)) && Object.entries(t).some(Pt(r)) : t === r : false;
}
function St(e, t, r) {
  var o = r.actual, n = r.key, i = r.previous, s = r.type, a = V(e, n), l = V(t, n), u = [a, l].every(d.number) && (s === "increased" ? a < l : a > l);
  return d.undefined(o) || (u = u && l === o), d.undefined(i) || (u = u && a === i), u;
}
function Tt(e, t, r) {
  var o = r.key, n = r.type, i = r.value, s = V(e, o), a = V(t, o), l = n === "added" ? s : a, u = n === "added" ? a : s;
  if (!d.nullOrUndefined(i)) {
    if (d.defined(l)) {
      if (d.array(l) || d.plainObject(l)) return io(l, u, i);
    } else return M(u, i);
    return false;
  }
  return [s, a].every(d.array) ? !u.every(nt(l)) : [s, a].every(d.plainObject) ? so(Object.keys(l), Object.keys(u)) : ![s, a].every(function(f) {
    return d.primitive(f) && d.defined(f);
  }) && (n === "added" ? !d.defined(s) && d.defined(a) : d.defined(s) && !d.defined(a));
}
function xt(e, t, r) {
  var o = r === void 0 ? {} : r, n = o.key, i = V(e, n), s = V(t, n);
  if (!nr(i, s)) throw new TypeError("Inputs have different types");
  if (!oo(i, s)) throw new TypeError("Inputs don't have length");
  return [i, s].every(d.plainObject) && (i = Object.keys(i), s = Object.keys(s)), [i, s];
}
function Pt(e) {
  return function(t) {
    var r = t[0], o = t[1];
    return d.array(e) ? M(e, o) || e.some(function(n) {
      return M(n, o) || d.array(o) && nt(o)(n);
    }) : d.plainObject(e) && e[r] ? !!e[r] && M(e[r], o) : M(e, o);
  };
}
function so(e, t) {
  return t.some(function(r) {
    return !e.includes(r);
  });
}
function Ct(e) {
  return function(t) {
    return d.array(e) ? e.some(function(r) {
      return M(r, t) || d.array(t) && nt(t)(r);
    }) : M(e, t);
  };
}
function me(e, t) {
  return d.array(e) ? e.some(function(r) {
    return M(r, t);
  }) : M(e, t);
}
function nt(e) {
  return function(t) {
    return e.some(function(r) {
      return M(r, t);
    });
  };
}
function nr() {
  for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
  return e.every(d.array) || e.every(d.number) || e.every(d.plainObject) || e.every(d.string);
}
function V(e, t) {
  if (d.plainObject(e) || d.array(e)) {
    if (d.string(t)) {
      var r = t.split(".");
      return r.reduce(function(o, n) {
        return o && o[n];
      }, e);
    }
    return d.number(t) ? e[t] : e;
  }
  return e;
}
function ao(e, t) {
  if ([e, t].some(d.nullOrUndefined)) throw new Error("Missing required parameters");
  if (![e, t].every(function(c) {
    return d.plainObject(c) || d.array(c);
  })) throw new Error("Expected plain objects or array");
  var r = function(c, p) {
    try {
      return Tt(e, t, { key: c, type: "added", value: p });
    } catch {
      return false;
    }
  }, o = function(c, p, h) {
    try {
      var m = V(e, c), g = V(t, c), E = d.defined(p), T = d.defined(h);
      if (E || T) {
        var v = T ? me(h, m) : !me(p, m), A = me(p, g);
        return v && A;
      }
      return [m, g].every(d.array) || [m, g].every(d.plainObject) ? !M(m, g) : m !== g;
    } catch {
      return false;
    }
  }, n = function(c, p, h) {
    if (!d.defined(c)) return false;
    try {
      var m = V(e, c), g = V(t, c), E = d.defined(h);
      return me(p, m) && (E ? me(h, g) : !E);
    } catch {
      return false;
    }
  }, i = function(c, p) {
    return d.defined(c) ? o(c, p) : false;
  }, s = function(c, p, h) {
    if (!d.defined(c)) return false;
    try {
      return St(e, t, { key: c, actual: p, previous: h, type: "decreased" });
    } catch {
      return false;
    }
  }, a = function(c) {
    try {
      var p = xt(e, t, { key: c }), h = p[0], m = p[1];
      return !!h.length && !m.length;
    } catch {
      return false;
    }
  }, l = function(c) {
    try {
      var p = xt(e, t, { key: c }), h = p[0], m = p[1];
      return !h.length && !!m.length;
    } catch {
      return false;
    }
  }, u = function(c, p, h) {
    if (!d.defined(c)) return false;
    try {
      return St(e, t, { key: c, actual: p, previous: h, type: "increased" });
    } catch {
      return false;
    }
  }, f = function(c, p) {
    try {
      return Tt(e, t, { key: c, type: "removed", value: p });
    } catch {
      return false;
    }
  };
  return { added: r, changed: o, changedFrom: n, changedTo: i, decreased: s, emptied: a, filled: l, increased: u, removed: f };
}
function Rt(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), r.push.apply(r, o);
  }
  return r;
}
function k(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Rt(Object(r), true).forEach(function(o) {
      L(e, o, r[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Rt(Object(r)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(r, o));
    });
  }
  return e;
}
function Pe(e, t) {
  if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
}
function lo(e, t) {
  for (var r = 0; r < t.length; r++) {
    var o = t[r];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, ir(o.key), o);
  }
}
function Ce(e, t, r) {
  return t && lo(e.prototype, t), Object.defineProperty(e, "prototype", { writable: false }), e;
}
function L(e, t, r) {
  return t = ir(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: true, configurable: true, writable: true }) : e[t] = r, e;
}
function Re(e, t) {
  if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: true, configurable: true } }), Object.defineProperty(e, "prototype", { writable: false }), t && Ye(e, t);
}
function Me(e) {
  return Me = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, Me(e);
}
function Ye(e, t) {
  return Ye = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(o, n) {
    return o.__proto__ = n, o;
  }, Ye(e, t);
}
function co() {
  if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return false;
  if (typeof Proxy == "function") return true;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    })), true;
  } catch {
    return false;
  }
}
function uo(e, t) {
  if (e == null) return {};
  var r = {}, o = Object.keys(e), n, i;
  for (i = 0; i < o.length; i++) n = o[i], !(t.indexOf(n) >= 0) && (r[n] = e[n]);
  return r;
}
function or(e, t) {
  if (e == null) return {};
  var r = uo(e, t), o, n;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (n = 0; n < i.length; n++) o = i[n], !(t.indexOf(o) >= 0) && Object.prototype.propertyIsEnumerable.call(e, o) && (r[o] = e[o]);
  }
  return r;
}
function K(e) {
  if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function fo(e, t) {
  if (t && (typeof t == "object" || typeof t == "function")) return t;
  if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
  return K(e);
}
function Ne(e) {
  var t = co();
  return function() {
    var o = Me(e), n;
    if (t) {
      var i = Me(this).constructor;
      n = Reflect.construct(o, arguments, i);
    } else n = o.apply(this, arguments);
    return fo(this, n);
  };
}
function po(e, t) {
  if (typeof e != "object" || e === null) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var o = r.call(e, t);
    if (typeof o != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ir(e) {
  var t = po(e, "string");
  return typeof t == "symbol" ? t : String(t);
}
var ho = { flip: { padding: 20 }, preventOverflow: { padding: 10 } }, mo = "The typeValidator argument must be a function with the signature function(props, propName, componentName).", go = "The error message is optional, but must be a string if provided.";
function yo(e, t, r, o) {
  return typeof e == "boolean" ? e : typeof e == "function" ? e(t, r, o) : e ? !!e : false;
}
function vo(e, t) {
  return Object.hasOwnProperty.call(e, t);
}
function bo(e, t, r, o) {
  return new Error("Required ".concat(e[t], " `").concat(t, "` was not specified in `").concat(r, "`."));
}
function wo(e, t) {
  if (typeof e != "function") throw new TypeError(mo);
  if (t && typeof t != "string") throw new TypeError(go);
}
function Nt(e, t, r) {
  return wo(e, r), function(o, n, i) {
    for (var s = arguments.length, a = new Array(s > 3 ? s - 3 : 0), l = 3; l < s; l++) a[l - 3] = arguments[l];
    return yo(t, o, n, i) ? vo(o, n) ? e.apply(void 0, [o, n, i].concat(a)) : bo(o, n, i) : e.apply(void 0, [o, n, i].concat(a));
  };
}
var R = { INIT: "init", IDLE: "idle", OPENING: "opening", OPEN: "open", CLOSING: "closing" }, ge = ke.createPortal !== void 0;
function z() {
  return !!(typeof window < "u" && window.document && window.document.createElement);
}
function ze() {
  return "ontouchstart" in window && /Mobi/.test(navigator.userAgent);
}
function Ie(e) {
  var t = e.title, r = e.data, o = e.warn, n = o === void 0 ? false : o, i = e.debug, s = i === void 0 ? false : i, a = n ? console.warn || console.error : console.log;
  s && t && r && (console.groupCollapsed("%creact-floater: ".concat(t), "color: #9b00ff; font-weight: bold; font-size: 12px;"), Array.isArray(r) ? r.forEach(function(l) {
    d.plainObject(l) && l.key ? a.apply(console, [l.key, l.value]) : a.apply(console, [l]);
  }) : a.apply(console, [r]), console.groupEnd());
}
function Oo(e, t, r) {
  var o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
  e.addEventListener(t, r, o);
}
function Eo(e, t, r) {
  var o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
  e.removeEventListener(t, r, o);
}
function So(e, t, r) {
  var o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false, n;
  n = function(s) {
    r(s), Eo(e, t, n);
  }, Oo(e, t, n, o);
}
function It() {
}
var sr = (function(e) {
  Re(r, e);
  var t = Ne(r);
  function r() {
    return Pe(this, r), t.apply(this, arguments);
  }
  return Ce(r, [{ key: "componentDidMount", value: function() {
    z() && (this.node || this.appendNode(), ge || this.renderPortal());
  } }, { key: "componentDidUpdate", value: function() {
    z() && (ge || this.renderPortal());
  } }, { key: "componentWillUnmount", value: function() {
    !z() || !this.node || (ge || ke.unmountComponentAtNode(this.node), this.node && this.node.parentNode === document.body && (document.body.removeChild(this.node), this.node = void 0));
  } }, { key: "appendNode", value: function() {
    var n = this.props, i = n.id, s = n.zIndex;
    this.node || (this.node = document.createElement("div"), i && (this.node.id = i), s && (this.node.style.zIndex = s), document.body.appendChild(this.node));
  } }, { key: "renderPortal", value: function() {
    if (!z()) return null;
    var n = this.props, i = n.children, s = n.setRef;
    if (this.node || this.appendNode(), ge) return ke.createPortal(i, this.node);
    var a = ke.unstable_renderSubtreeIntoContainer(this, i.length > 1 ? P.createElement("div", null, i) : i[0], this.node);
    return s(a), null;
  } }, { key: "renderReact16", value: function() {
    var n = this.props, i = n.hasChildren, s = n.placement, a = n.target;
    return i ? this.renderPortal() : a || s === "center" ? this.renderPortal() : null;
  } }, { key: "render", value: function() {
    return ge ? this.renderReact16() : null;
  } }]), r;
})(P.Component);
L(sr, "propTypes", { children: y.oneOfType([y.element, y.array]), hasChildren: y.bool, id: y.oneOfType([y.string, y.number]), placement: y.string, setRef: y.func.isRequired, target: y.oneOfType([y.object, y.string]), zIndex: y.number });
var ar = (function(e) {
  Re(r, e);
  var t = Ne(r);
  function r() {
    return Pe(this, r), t.apply(this, arguments);
  }
  return Ce(r, [{ key: "parentStyle", get: function() {
    var n = this.props, i = n.placement, s = n.styles, a = s.arrow.length, l = { pointerEvents: "none", position: "absolute", width: "100%" };
    return i.startsWith("top") ? (l.bottom = 0, l.left = 0, l.right = 0, l.height = a) : i.startsWith("bottom") ? (l.left = 0, l.right = 0, l.top = 0, l.height = a) : i.startsWith("left") ? (l.right = 0, l.top = 0, l.bottom = 0) : i.startsWith("right") && (l.left = 0, l.top = 0), l;
  } }, { key: "render", value: function() {
    var n = this.props, i = n.placement, s = n.setArrowRef, a = n.styles, l = a.arrow, u = l.color, f = l.display, c = l.length, p = l.margin, h = l.position, m = l.spread, g = { display: f, position: h }, E, T = m, v = c;
    return i.startsWith("top") ? (E = "0,0 ".concat(T / 2, ",").concat(v, " ").concat(T, ",0"), g.bottom = 0, g.marginLeft = p, g.marginRight = p) : i.startsWith("bottom") ? (E = "".concat(T, ",").concat(v, " ").concat(T / 2, ",0 0,").concat(v), g.top = 0, g.marginLeft = p, g.marginRight = p) : i.startsWith("left") ? (v = m, T = c, E = "0,0 ".concat(T, ",").concat(v / 2, " 0,").concat(v), g.right = 0, g.marginTop = p, g.marginBottom = p) : i.startsWith("right") && (v = m, T = c, E = "".concat(T, ",").concat(v, " ").concat(T, ",0 0,").concat(v / 2), g.left = 0, g.marginTop = p, g.marginBottom = p), P.createElement("div", { className: "__floater__arrow", style: this.parentStyle }, P.createElement("span", { ref: s, style: g }, P.createElement("svg", { width: T, height: v, version: "1.1", xmlns: "http://www.w3.org/2000/svg" }, P.createElement("polygon", { points: E, fill: u }))));
  } }]), r;
})(P.Component);
L(ar, "propTypes", { placement: y.string.isRequired, setArrowRef: y.func.isRequired, styles: y.object.isRequired });
var To = ["color", "height", "width"];
function lr(e) {
  var t = e.handleClick, r = e.styles, o = r.color, n = r.height, i = r.width, s = or(r, To);
  return P.createElement("button", { "aria-label": "close", onClick: t, style: s, type: "button" }, P.createElement("svg", { width: "".concat(i, "px"), height: "".concat(n, "px"), viewBox: "0 0 18 18", version: "1.1", xmlns: "http://www.w3.org/2000/svg", preserveAspectRatio: "xMidYMid" }, P.createElement("g", null, P.createElement("path", { d: "M8.13911129,9.00268191 L0.171521827,17.0258467 C-0.0498027049,17.248715 -0.0498027049,17.6098394 0.171521827,17.8327545 C0.28204354,17.9443526 0.427188206,17.9998706 0.572051765,17.9998706 C0.71714958,17.9998706 0.862013139,17.9443526 0.972581703,17.8327545 L9.0000937,9.74924618 L17.0276057,17.8327545 C17.1384085,17.9443526 17.2832721,17.9998706 17.4281356,17.9998706 C17.5729992,17.9998706 17.718097,17.9443526 17.8286656,17.8327545 C18.0499901,17.6098862 18.0499901,17.2487618 17.8286656,17.0258467 L9.86135722,9.00268191 L17.8340066,0.973848225 C18.0553311,0.750979934 18.0553311,0.389855532 17.8340066,0.16694039 C17.6126821,-0.0556467968 17.254037,-0.0556467968 17.0329467,0.16694039 L9.00042166,8.25611765 L0.967006424,0.167268345 C0.745681892,-0.0553188426 0.387317931,-0.0553188426 0.165993399,0.167268345 C-0.0553311331,0.390136635 -0.0553311331,0.751261038 0.165993399,0.974176179 L8.13920499,9.00268191 L8.13911129,9.00268191 Z", fill: o }))));
}
lr.propTypes = { handleClick: y.func.isRequired, styles: y.object.isRequired };
function cr(e) {
  var t = e.content, r = e.footer, o = e.handleClick, n = e.open, i = e.positionWrapper, s = e.showCloseButton, a = e.title, l = e.styles, u = { content: P.isValidElement(t) ? t : P.createElement("div", { className: "__floater__content", style: l.content }, t) };
  return a && (u.title = P.isValidElement(a) ? a : P.createElement("div", { className: "__floater__title", style: l.title }, a)), r && (u.footer = P.isValidElement(r) ? r : P.createElement("div", { className: "__floater__footer", style: l.footer }, r)), (s || i) && !d.boolean(n) && (u.close = P.createElement(lr, { styles: l.close, handleClick: o })), P.createElement("div", { className: "__floater__container", style: l.container }, u.close, u.title, u.content, u.footer);
}
cr.propTypes = { content: y.node.isRequired, footer: y.node, handleClick: y.func.isRequired, open: y.bool, positionWrapper: y.bool.isRequired, showCloseButton: y.bool.isRequired, styles: y.object.isRequired, title: y.node };
var ur = (function(e) {
  Re(r, e);
  var t = Ne(r);
  function r() {
    return Pe(this, r), t.apply(this, arguments);
  }
  return Ce(r, [{ key: "style", get: function() {
    var n = this.props, i = n.disableAnimation, s = n.component, a = n.placement, l = n.hideArrow, u = n.status, f = n.styles, c = f.arrow.length, p = f.floater, h = f.floaterCentered, m = f.floaterClosing, g = f.floaterOpening, E = f.floaterWithAnimation, T = f.floaterWithComponent, v = {};
    return l || (a.startsWith("top") ? v.padding = "0 0 ".concat(c, "px") : a.startsWith("bottom") ? v.padding = "".concat(c, "px 0 0") : a.startsWith("left") ? v.padding = "0 ".concat(c, "px 0 0") : a.startsWith("right") && (v.padding = "0 0 0 ".concat(c, "px"))), [R.OPENING, R.OPEN].indexOf(u) !== -1 && (v = k(k({}, v), g)), u === R.CLOSING && (v = k(k({}, v), m)), u === R.OPEN && !i && (v = k(k({}, v), E)), a === "center" && (v = k(k({}, v), h)), s && (v = k(k({}, v), T)), k(k({}, p), v);
  } }, { key: "render", value: function() {
    var n = this.props, i = n.component, s = n.handleClick, a = n.hideArrow, l = n.setFloaterRef, u = n.status, f = {}, c = ["__floater"];
    return i ? P.isValidElement(i) ? f.content = P.cloneElement(i, { closeFn: s }) : f.content = i({ closeFn: s }) : f.content = P.createElement(cr, this.props), u === R.OPEN && c.push("__floater__open"), a || (f.arrow = P.createElement(ar, this.props)), P.createElement("div", { ref: l, className: c.join(" "), style: this.style }, P.createElement("div", { className: "__floater__body" }, f.content, f.arrow));
  } }]), r;
})(P.Component);
L(ur, "propTypes", { component: y.oneOfType([y.func, y.element]), content: y.node, disableAnimation: y.bool.isRequired, footer: y.node, handleClick: y.func.isRequired, hideArrow: y.bool.isRequired, open: y.bool, placement: y.string.isRequired, positionWrapper: y.bool.isRequired, setArrowRef: y.func.isRequired, setFloaterRef: y.func.isRequired, showCloseButton: y.bool, status: y.string.isRequired, styles: y.object.isRequired, title: y.node });
var fr = (function(e) {
  Re(r, e);
  var t = Ne(r);
  function r() {
    return Pe(this, r), t.apply(this, arguments);
  }
  return Ce(r, [{ key: "render", value: function() {
    var n = this.props, i = n.children, s = n.handleClick, a = n.handleMouseEnter, l = n.handleMouseLeave, u = n.setChildRef, f = n.setWrapperRef, c = n.style, p = n.styles, h;
    if (i) if (P.Children.count(i) === 1) if (!P.isValidElement(i)) h = P.createElement("span", null, i);
    else {
      var m = d.function(i.type) ? "innerRef" : "ref";
      h = P.cloneElement(P.Children.only(i), L({}, m, u));
    }
    else h = i;
    return h ? P.createElement("span", { ref: f, style: k(k({}, p), c), onClick: s, onMouseEnter: a, onMouseLeave: l }, h) : null;
  } }]), r;
})(P.Component);
L(fr, "propTypes", { children: y.node, handleClick: y.func.isRequired, handleMouseEnter: y.func.isRequired, handleMouseLeave: y.func.isRequired, setChildRef: y.func.isRequired, setWrapperRef: y.func.isRequired, style: y.object, styles: y.object.isRequired });
var xo = { zIndex: 100 };
function Po(e) {
  var t = W(xo, e.options || {});
  return { wrapper: { cursor: "help", display: "inline-flex", flexDirection: "column", zIndex: t.zIndex }, wrapperPosition: { left: -1e3, position: "absolute", top: -1e3, visibility: "hidden" }, floater: { display: "inline-block", filter: "drop-shadow(0 0 3px rgba(0, 0, 0, 0.3))", maxWidth: 300, opacity: 0, position: "relative", transition: "opacity 0.3s", visibility: "hidden", zIndex: t.zIndex }, floaterOpening: { opacity: 1, visibility: "visible" }, floaterWithAnimation: { opacity: 1, transition: "opacity 0.3s, transform 0.2s", visibility: "visible" }, floaterWithComponent: { maxWidth: "100%" }, floaterClosing: { opacity: 0, visibility: "visible" }, floaterCentered: { left: "50%", position: "fixed", top: "50%", transform: "translate(-50%, -50%)" }, container: { backgroundColor: "#fff", color: "#666", minHeight: 60, minWidth: 200, padding: 20, position: "relative", zIndex: 10 }, title: { borderBottom: "1px solid #555", color: "#555", fontSize: 18, marginBottom: 5, paddingBottom: 6, paddingRight: 18 }, content: { fontSize: 15 }, close: { backgroundColor: "transparent", border: 0, borderRadius: 0, color: "#555", fontSize: 0, height: 15, outline: "none", padding: 10, position: "absolute", right: 0, top: 0, width: 15, WebkitAppearance: "none" }, footer: { borderTop: "1px solid #ccc", fontSize: 13, marginTop: 10, paddingTop: 5 }, arrow: { color: "#fff", display: "inline-flex", length: 16, margin: 8, position: "absolute", spread: 32 }, options: t };
}
var Co = ["arrow", "flip", "offset"], Ro = ["position", "top", "right", "bottom", "left"], ot = (function(e) {
  Re(r, e);
  var t = Ne(r);
  function r(o) {
    var n;
    return Pe(this, r), n = t.call(this, o), L(K(n), "setArrowRef", function(i) {
      n.arrowRef = i;
    }), L(K(n), "setChildRef", function(i) {
      n.childRef = i;
    }), L(K(n), "setFloaterRef", function(i) {
      n.floaterRef = i;
    }), L(K(n), "setWrapperRef", function(i) {
      n.wrapperRef = i;
    }), L(K(n), "handleTransitionEnd", function() {
      var i = n.state.status, s = n.props.callback;
      n.wrapperPopper && n.wrapperPopper.instance.update(), n.setState({ status: i === R.OPENING ? R.OPEN : R.IDLE }, function() {
        var a = n.state.status;
        s(a === R.OPEN ? "open" : "close", n.props);
      });
    }), L(K(n), "handleClick", function() {
      var i = n.props, s = i.event, a = i.open;
      if (!d.boolean(a)) {
        var l = n.state, u = l.positionWrapper, f = l.status;
        (n.event === "click" || n.event === "hover" && u) && (Ie({ title: "click", data: [{ event: s, status: f === R.OPEN ? "closing" : "opening" }], debug: n.debug }), n.toggle());
      }
    }), L(K(n), "handleMouseEnter", function() {
      var i = n.props, s = i.event, a = i.open;
      if (!(d.boolean(a) || ze())) {
        var l = n.state.status;
        n.event === "hover" && l === R.IDLE && (Ie({ title: "mouseEnter", data: [{ key: "originalEvent", value: s }], debug: n.debug }), clearTimeout(n.eventDelayTimeout), n.toggle());
      }
    }), L(K(n), "handleMouseLeave", function() {
      var i = n.props, s = i.event, a = i.eventDelay, l = i.open;
      if (!(d.boolean(l) || ze())) {
        var u = n.state, f = u.status, c = u.positionWrapper;
        n.event === "hover" && (Ie({ title: "mouseLeave", data: [{ key: "originalEvent", value: s }], debug: n.debug }), a ? [R.OPENING, R.OPEN].indexOf(f) !== -1 && !c && !n.eventDelayTimeout && (n.eventDelayTimeout = setTimeout(function() {
          delete n.eventDelayTimeout, n.toggle();
        }, a * 1e3)) : n.toggle(R.IDLE));
      }
    }), n.state = { currentPlacement: o.placement, needsUpdate: false, positionWrapper: o.wrapperOptions.position && !!o.target, status: R.INIT, statusWrapper: R.INIT }, n._isMounted = false, n.hasMounted = false, z() && window.addEventListener("load", function() {
      n.popper && n.popper.instance.update(), n.wrapperPopper && n.wrapperPopper.instance.update();
    }), n;
  }
  return Ce(r, [{ key: "componentDidMount", value: function() {
    if (z()) {
      var n = this.state.positionWrapper, i = this.props, s = i.children, a = i.open, l = i.target;
      this._isMounted = true, Ie({ title: "init", data: { hasChildren: !!s, hasTarget: !!l, isControlled: d.boolean(a), positionWrapper: n, target: this.target, floater: this.floaterRef }, debug: this.debug }), this.hasMounted || (this.initPopper(), this.hasMounted = true), !s && l && d.boolean(a);
    }
  } }, { key: "componentDidUpdate", value: function(n, i) {
    if (z()) {
      var s = this.props, a = s.autoOpen, l = s.open, u = s.target, f = s.wrapperOptions, c = ao(i, this.state), p = c.changedFrom, h = c.changed;
      if (n.open !== l) {
        var m;
        d.boolean(l) && (m = l ? R.OPENING : R.CLOSING), this.toggle(m);
      }
      (n.wrapperOptions.position !== f.position || n.target !== u) && this.changeWrapperPosition(this.props), h("status", R.IDLE) && l ? this.toggle(R.OPEN) : p("status", R.INIT, R.IDLE) && a && this.toggle(R.OPEN), this.popper && h("status", R.OPENING) && this.popper.instance.update(), this.floaterRef && (h("status", R.OPENING) || h("status", R.CLOSING)) && So(this.floaterRef, "transitionend", this.handleTransitionEnd), h("needsUpdate", true) && this.rebuildPopper();
    }
  } }, { key: "componentWillUnmount", value: function() {
    z() && (this._isMounted = false, this.popper && this.popper.instance.destroy(), this.wrapperPopper && this.wrapperPopper.instance.destroy());
  } }, { key: "initPopper", value: function() {
    var n = this, i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : this.target, s = this.state.positionWrapper, a = this.props, l = a.disableFlip, u = a.getPopper, f = a.hideArrow, c = a.offset, p = a.placement, h = a.wrapperOptions, m = p === "top" || p === "bottom" ? "flip" : ["right", "bottom-end", "top-end", "left", "top-start", "bottom-start"];
    if (p === "center") this.setState({ status: R.IDLE });
    else if (i && this.floaterRef) {
      var g = this.options, E = g.arrow, T = g.flip, v = g.offset, A = or(g, Co);
      new Oe(i, this.floaterRef, { placement: p, modifiers: k({ arrow: k({ enabled: !f, element: this.arrowRef }, E), flip: k({ enabled: !l, behavior: m }, T), offset: k({ offset: "0, ".concat(c, "px") }, v) }, A), onCreate: function(I) {
        var H;
        if (n.popper = I, !((H = n.floaterRef) !== null && H !== void 0 && H.isConnected)) {
          n.setState({ needsUpdate: true });
          return;
        }
        u(I, "floater"), n._isMounted && n.setState({ currentPlacement: I.placement, status: R.IDLE }), p !== I.placement && setTimeout(function() {
          I.instance.update();
        }, 1);
      }, onUpdate: function(I) {
        n.popper = I;
        var H = n.state.currentPlacement;
        n._isMounted && I.placement !== H && n.setState({ currentPlacement: I.placement });
      } });
    }
    if (s) {
      var F = d.undefined(h.offset) ? 0 : h.offset;
      new Oe(this.target, this.wrapperRef, { placement: h.placement || p, modifiers: { arrow: { enabled: false }, offset: { offset: "0, ".concat(F, "px") }, flip: { enabled: false } }, onCreate: function(I) {
        n.wrapperPopper = I, n._isMounted && n.setState({ statusWrapper: R.IDLE }), u(I, "wrapper"), p !== I.placement && setTimeout(function() {
          I.instance.update();
        }, 1);
      } });
    }
  } }, { key: "rebuildPopper", value: function() {
    var n = this;
    this.floaterRefInterval = setInterval(function() {
      var i;
      (i = n.floaterRef) !== null && i !== void 0 && i.isConnected && (clearInterval(n.floaterRefInterval), n.setState({ needsUpdate: false }), n.initPopper());
    }, 50);
  } }, { key: "changeWrapperPosition", value: function(n) {
    var i = n.target, s = n.wrapperOptions;
    this.setState({ positionWrapper: s.position && !!i });
  } }, { key: "toggle", value: function(n) {
    var i = this.state.status, s = i === R.OPEN ? R.CLOSING : R.OPENING;
    d.undefined(n) || (s = n), this.setState({ status: s });
  } }, { key: "debug", get: function() {
    var n = this.props.debug;
    return n || z() && "ReactFloaterDebug" in window && !!window.ReactFloaterDebug;
  } }, { key: "event", get: function() {
    var n = this.props, i = n.disableHoverToClick, s = n.event;
    return s === "hover" && ze() && !i ? "click" : s;
  } }, { key: "options", get: function() {
    var n = this.props.options;
    return W(ho, n || {});
  } }, { key: "styles", get: function() {
    var n = this, i = this.state, s = i.status, a = i.positionWrapper, l = i.statusWrapper, u = this.props.styles, f = W(Po(u), u);
    if (a) {
      var c;
      [R.IDLE].indexOf(s) === -1 || [R.IDLE].indexOf(l) === -1 ? c = f.wrapperPosition : c = this.wrapperPopper.styles, f.wrapper = k(k({}, f.wrapper), c);
    }
    if (this.target) {
      var p = window.getComputedStyle(this.target);
      this.wrapperStyles ? f.wrapper = k(k({}, f.wrapper), this.wrapperStyles) : ["relative", "static"].indexOf(p.position) === -1 && (this.wrapperStyles = {}, a || (Ro.forEach(function(h) {
        n.wrapperStyles[h] = p[h];
      }), f.wrapper = k(k({}, f.wrapper), this.wrapperStyles), this.target.style.position = "relative", this.target.style.top = "auto", this.target.style.right = "auto", this.target.style.bottom = "auto", this.target.style.left = "auto"));
    }
    return f;
  } }, { key: "target", get: function() {
    if (!z()) return null;
    var n = this.props.target;
    return n ? d.domElement(n) ? n : document.querySelector(n) : this.childRef || this.wrapperRef;
  } }, { key: "render", value: function() {
    var n = this.state, i = n.currentPlacement, s = n.positionWrapper, a = n.status, l = this.props, u = l.children, f = l.component, c = l.content, p = l.disableAnimation, h = l.footer, m = l.hideArrow, g = l.id, E = l.open, T = l.showCloseButton, v = l.style, A = l.target, F = l.title, D = P.createElement(fr, { handleClick: this.handleClick, handleMouseEnter: this.handleMouseEnter, handleMouseLeave: this.handleMouseLeave, setChildRef: this.setChildRef, setWrapperRef: this.setWrapperRef, style: v, styles: this.styles.wrapper }, u), I = {};
    return s ? I.wrapperInPortal = D : I.wrapperAsChildren = D, P.createElement("span", null, P.createElement(sr, { hasChildren: !!u, id: g, placement: i, setRef: this.setFloaterRef, target: A, zIndex: this.styles.options.zIndex }, P.createElement(ur, { component: f, content: c, disableAnimation: p, footer: h, handleClick: this.handleClick, hideArrow: m || i === "center", open: E, placement: i, positionWrapper: s, setArrowRef: this.setArrowRef, setFloaterRef: this.setFloaterRef, showCloseButton: T, status: a, styles: this.styles, title: F }), I.wrapperInPortal), I.wrapperAsChildren);
  } }]), r;
})(P.Component);
L(ot, "propTypes", { autoOpen: y.bool, callback: y.func, children: y.node, component: Nt(y.oneOfType([y.func, y.element]), function(e) {
  return !e.content;
}), content: Nt(y.node, function(e) {
  return !e.component;
}), debug: y.bool, disableAnimation: y.bool, disableFlip: y.bool, disableHoverToClick: y.bool, event: y.oneOf(["hover", "click"]), eventDelay: y.number, footer: y.node, getPopper: y.func, hideArrow: y.bool, id: y.oneOfType([y.string, y.number]), offset: y.number, open: y.bool, options: y.object, placement: y.oneOf(["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end", "auto", "center"]), showCloseButton: y.bool, style: y.object, styles: y.object, target: y.oneOfType([y.object, y.string]), title: y.node, wrapperOptions: y.shape({ offset: y.number, placement: y.oneOf(["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end", "auto"]), position: y.bool }) });
L(ot, "defaultProps", { autoOpen: false, callback: It, debug: false, disableAnimation: false, disableFlip: false, disableHoverToClick: false, event: "click", eventDelay: 0.4, getPopper: It, hideArrow: false, offset: 15, placement: "bottom", showCloseButton: false, styles: {}, target: null, wrapperOptions: { position: false } });
var No = Object.defineProperty, Io = (e, t, r) => t in e ? No(e, t, { enumerable: true, configurable: true, writable: true, value: r }) : e[t] = r, O = (e, t, r) => Io(e, typeof t != "symbol" ? t + "" : t, r), N = { INIT: "init", START: "start", STOP: "stop", RESET: "reset", PREV: "prev", NEXT: "next", GO: "go", CLOSE: "close", SKIP: "skip", UPDATE: "update" }, _ = { TOUR_START: "tour:start", STEP_BEFORE: "step:before", BEACON: "beacon", TOOLTIP: "tooltip", STEP_AFTER: "step:after", TOUR_END: "tour:end", TOUR_STATUS: "tour:status", TARGET_NOT_FOUND: "error:target_not_found" }, x = { INIT: "init", READY: "ready", BEACON: "beacon", TOOLTIP: "tooltip", COMPLETE: "complete", ERROR: "error" }, C = { IDLE: "idle", READY: "ready", WAITING: "waiting", RUNNING: "running", PAUSED: "paused", SKIPPED: "skipped", FINISHED: "finished" };
function J() {
  var e;
  return !!(typeof window < "u" && ((e = window.document) != null && e.createElement));
}
function pr(e) {
  return e ? e.getBoundingClientRect() : null;
}
function ko(e = false) {
  const { body: t, documentElement: r } = document;
  if (!t || !r) return 0;
  if (e) {
    const o = [t.scrollHeight, t.offsetHeight, r.clientHeight, r.scrollHeight, r.offsetHeight].sort((i, s) => i - s), n = Math.floor(o.length / 2);
    return o.length % 2 === 0 ? (o[n - 1] + o[n]) / 2 : o[n];
  }
  return Math.max(t.scrollHeight, t.offsetHeight, r.clientHeight, r.scrollHeight, r.offsetHeight);
}
function Y(e) {
  if (typeof e == "string") try {
    return document.querySelector(e);
  } catch {
    return null;
  }
  return e;
}
function Ao(e) {
  return !e || e.nodeType !== 1 ? null : getComputedStyle(e);
}
function Ee(e, t, r) {
  if (!e) return Q();
  const o = Bt(e);
  if (o) {
    if (o.isSameNode(Q())) return r ? document : Q();
    if (!(o.scrollHeight > o.offsetHeight) && !t) return o.style.overflow = "initial", Q();
  }
  return o;
}
function $e(e, t) {
  if (!e) return false;
  const r = Ee(e, t);
  return r ? !r.isSameNode(Q()) : false;
}
function Lo(e) {
  return e.offsetParent !== document.body;
}
function ce(e, t = "fixed") {
  if (!e || !(e instanceof HTMLElement)) return false;
  const { nodeName: r } = e, o = Ao(e);
  return r === "BODY" || r === "HTML" ? false : o && o.position === t ? true : e.parentNode ? ce(e.parentNode, t) : false;
}
function jo(e) {
  var t;
  if (!e) return false;
  let r = e;
  for (; r && r !== document.body; ) {
    if (r instanceof HTMLElement) {
      const { display: o, visibility: n } = getComputedStyle(r);
      if (o === "none" || n === "hidden") return false;
    }
    r = (t = r.parentElement) != null ? t : null;
  }
  return true;
}
function Fo(e, t, r) {
  var o, n, i;
  const s = pr(e), a = Ee(e, r), l = $e(e, r), u = ce(e);
  let f = 0, c = (o = s?.top) != null ? o : 0;
  if (l && u) {
    const p = (n = e?.offsetTop) != null ? n : 0, h = (i = a?.scrollTop) != null ? i : 0;
    c = p - h;
  } else a instanceof HTMLElement && (f = a.scrollTop, !l && !ce(e) && (c += f), a.isSameNode(Q()) || (c += Q().scrollTop));
  return Math.floor(c - t);
}
function _o(e, t, r) {
  var o;
  if (!e) return 0;
  const { offsetTop: n = 0, scrollTop: i = 0 } = (o = Bt(e)) != null ? o : {};
  let s = e.getBoundingClientRect().top + i;
  n && ($e(e, r) || Lo(e)) && (s -= n);
  const a = Math.floor(s - t);
  return a < 0 ? 0 : a;
}
function Q() {
  var e;
  return (e = document.scrollingElement) != null ? e : document.documentElement;
}
function Mo(e, t) {
  const { duration: r, element: o } = t;
  return new Promise((n, i) => {
    const { scrollTop: s } = o, a = e > s ? e - s : s - e;
    Hr.top(o, e, { duration: a < 100 ? 50 : r }, (l) => l && l.message !== "Element already at target scroll position" ? i(l) : n());
  });
}
var ye = Ae.createPortal !== void 0;
function dr(e = navigator.userAgent) {
  let t = e;
  return typeof window > "u" ? t = "node" : document.documentMode ? t = "ie" : /Edge/.test(e) ? t = "edge" : window.opera || e.includes(" OPR/") ? t = "opera" : typeof window.InstallTrigger < "u" ? t = "firefox" : window.chrome ? t = "chrome" : /(Version\/([\d._]+).*Safari|CriOS|FxiOS| Mobile\/)/.test(e) && (t = "safari"), t;
}
function Le(e) {
  return Object.prototype.toString.call(e).slice(8, -1).toLowerCase();
}
function G(e, t = {}) {
  const { defaultValue: r, step: o, steps: n } = t;
  let i = ht(e);
  if (i) (i.includes("{step}") || i.includes("{steps}")) && o && n && (i = i.replace("{step}", o.toString()).replace("{steps}", n.toString()));
  else if (S.isValidElement(e) && !Object.values(e.props).length && Le(e.type) === "function") {
    const s = e.type({});
    i = G(s, t);
  } else i = ht(r);
  return i;
}
function Do(e, t) {
  return !w.plainObject(e) || !w.array(t) ? false : Object.keys(e).every((r) => t.includes(r));
}
function Bo(e) {
  const t = /^#?([\da-f])([\da-f])([\da-f])$/i, r = e.replace(t, (n, i, s, a) => i + i + s + s + a + a), o = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(r);
  return o ? [parseInt(o[1], 16), parseInt(o[2], 16), parseInt(o[3], 16)] : [];
}
function kt(e) {
  return e.disableBeacon || e.placement === "center";
}
function At() {
  return !["chrome", "safari", "firefox", "opera"].includes(dr());
}
function ee({ data: e, debug: t = false, title: r, warn: o = false }) {
  const n = o ? console.warn || console.error : console.log;
  t && (r && e ? (console.groupCollapsed(`%creact-joyride: ${r}`, "color: #ff0044; font-weight: bold; font-size: 12px;"), Array.isArray(e) ? e.forEach((i) => {
    w.plainObject(i) && i.key ? n.apply(console, [i.key, i.value]) : n.apply(console, [i]);
  }) : n.apply(console, [e]), console.groupEnd()) : console.error("Missing title or data props"));
}
function Wo(e) {
  return Object.keys(e);
}
function hr(e, ...t) {
  if (!w.plainObject(e)) throw new TypeError("Expected an object");
  const r = {};
  for (const o in e) ({}).hasOwnProperty.call(e, o) && (t.includes(o) || (r[o] = e[o]));
  return r;
}
function $o(e, ...t) {
  if (!w.plainObject(e)) throw new TypeError("Expected an object");
  if (!t.length) return e;
  const r = {};
  for (const o in e) ({}).hasOwnProperty.call(e, o) && t.includes(o) && (r[o] = e[o]);
  return r;
}
function Je(e, t, r) {
  const o = (i) => i.replace("{step}", String(t)).replace("{steps}", String(r));
  if (Le(e) === "string") return o(e);
  if (!S.isValidElement(e)) return e;
  const { children: n } = e.props;
  if (Le(n) === "string" && n.includes("{step}")) return S.cloneElement(e, { children: o(n) });
  if (Array.isArray(n)) return S.cloneElement(e, { children: n.map((i) => typeof i == "string" ? o(i) : Je(i, t, r)) });
  if (Le(e.type) === "function" && !Object.values(e.props).length) {
    const i = e.type({});
    return Je(i, t, r);
  }
  return e;
}
function Uo(e) {
  const { isFirstStep: t, lifecycle: r, previousLifecycle: o, scrollToFirstStep: n, step: i, target: s } = e;
  return !i.disableScrolling && (!t || n || r === x.TOOLTIP) && i.placement !== "center" && (!i.isFixed || !ce(s)) && o !== r && [x.BEACON, x.TOOLTIP].includes(r);
}
var Ho = { options: { preventOverflow: { boundariesElement: "scrollParent" } }, wrapperOptions: { offset: -18, position: true } }, mr = { back: "Back", close: "Close", last: "Last", next: "Next", nextLabelWithProgress: "Next (Step {step} of {steps})", open: "Open the dialog", skip: "Skip" }, zo = { event: "click", placement: "bottom", offset: 10, disableBeacon: false, disableCloseOnEsc: false, disableOverlay: false, disableOverlayClose: false, disableScrollParentFix: false, disableScrolling: false, hideBackButton: false, hideCloseButton: false, hideFooter: false, isFixed: false, locale: mr, showProgress: false, showSkipButton: false, spotlightClicks: false, spotlightPadding: 10 }, Go = { continuous: false, debug: false, disableCloseOnEsc: false, disableOverlay: false, disableOverlayClose: false, disableScrolling: false, disableScrollParentFix: false, getHelpers: void 0, hideBackButton: false, run: true, scrollOffset: 20, scrollDuration: 300, scrollToFirstStep: false, showSkipButton: false, showProgress: false, spotlightClicks: false, spotlightPadding: 10, steps: [] }, qo = { arrowColor: "#fff", backgroundColor: "#fff", beaconSize: 36, overlayColor: "rgba(0, 0, 0, 0.5)", primaryColor: "#f04", spotlightShadow: "0 0 15px rgba(0, 0, 0, 0.5)", textColor: "#333", width: 380, zIndex: 100 }, ve = { backgroundColor: "transparent", border: 0, borderRadius: 0, color: "#555", cursor: "pointer", fontSize: 16, lineHeight: 1, padding: 8, WebkitAppearance: "none" }, Lt = { borderRadius: 4, position: "absolute" };
function Vo(e, t) {
  var r, o, n, i, s;
  const { floaterProps: a, styles: l } = e, u = W((r = t.floaterProps) != null ? r : {}, a ?? {}), f = W(l ?? {}, (o = t.styles) != null ? o : {}), c = W(qo, f.options || {}), p = t.placement === "center" || t.disableBeacon;
  let { width: h } = c;
  window.innerWidth > 480 && (h = 380), "width" in c && (h = typeof c.width == "number" && window.innerWidth < c.width ? window.innerWidth - 30 : c.width);
  const m = { bottom: 0, left: 0, overflow: "hidden", position: "absolute", right: 0, top: 0, zIndex: c.zIndex }, g = { beacon: { ...ve, display: p ? "none" : "inline-block", height: c.beaconSize, position: "relative", width: c.beaconSize, zIndex: c.zIndex }, beaconInner: { animation: "joyride-beacon-inner 1.2s infinite ease-in-out", backgroundColor: c.primaryColor, borderRadius: "50%", display: "block", height: "50%", left: "50%", opacity: 0.7, position: "absolute", top: "50%", transform: "translate(-50%, -50%)", width: "50%" }, beaconOuter: { animation: "joyride-beacon-outer 1.2s infinite ease-in-out", backgroundColor: `rgba(${Bo(c.primaryColor).join(",")}, 0.2)`, border: `2px solid ${c.primaryColor}`, borderRadius: "50%", boxSizing: "border-box", display: "block", height: "100%", left: 0, opacity: 0.9, position: "absolute", top: 0, transformOrigin: "center", width: "100%" }, tooltip: { backgroundColor: c.backgroundColor, borderRadius: 5, boxSizing: "border-box", color: c.textColor, fontSize: 16, maxWidth: "100%", padding: 15, position: "relative", width: h }, tooltipContainer: { lineHeight: 1.4, textAlign: "center" }, tooltipTitle: { fontSize: 18, margin: 0 }, tooltipContent: { padding: "20px 10px" }, tooltipFooter: { alignItems: "center", display: "flex", justifyContent: "flex-end", marginTop: 15 }, tooltipFooterSpacer: { flex: 1 }, buttonNext: { ...ve, backgroundColor: c.primaryColor, borderRadius: 4, color: "#fff" }, buttonBack: { ...ve, color: c.primaryColor, marginLeft: "auto", marginRight: 5 }, buttonClose: { ...ve, color: c.textColor, height: 14, padding: 15, position: "absolute", right: 0, top: 0, width: 14 }, buttonSkip: { ...ve, color: c.textColor, fontSize: 14 }, overlay: { ...m, backgroundColor: c.overlayColor, mixBlendMode: "hard-light" }, overlayLegacy: { ...m }, overlayLegacyCenter: { ...m, backgroundColor: c.overlayColor }, spotlight: { ...Lt, backgroundColor: "gray" }, spotlightLegacy: { ...Lt, boxShadow: `0 0 0 9999px ${c.overlayColor}, ${c.spotlightShadow}` }, floaterStyles: { arrow: { color: (s = (i = (n = u?.styles) == null ? void 0 : n.arrow) == null ? void 0 : i.color) != null ? s : c.arrowColor }, options: { zIndex: c.zIndex + 100 } }, options: c };
  return W(g, f);
}
function Ko(e) {
  return $o(e, "beaconComponent", "disableCloseOnEsc", "disableOverlay", "disableOverlayClose", "disableScrolling", "disableScrollParentFix", "floaterProps", "hideBackButton", "hideCloseButton", "locale", "showProgress", "showSkipButton", "spotlightClicks", "spotlightPadding", "styles", "tooltipComponent");
}
function ne(e, t) {
  var r, o, n, i, s, a;
  const l = t ?? {}, u = W.all([zo, Ko(e), l], { isMergeableObject: w.plainObject }), f = Vo(e, u), c = $e(Y(u.target), u.disableScrollParentFix), p = W.all([Ho, (r = e.floaterProps) != null ? r : {}, (o = u.floaterProps) != null ? o : {}]);
  return p.offset = u.offset, p.styles = W((n = p.styles) != null ? n : {}, f.floaterStyles), p.offset += (s = (i = e.spotlightPadding) != null ? i : u.spotlightPadding) != null ? s : 0, u.placementBeacon && p.wrapperOptions && (p.wrapperOptions.placement = u.placementBeacon), c && p.options.preventOverflow && (p.options.preventOverflow.boundariesElement = "window"), { ...u, locale: W.all([mr, (a = e.locale) != null ? a : {}, u.locale || {}]), floaterProps: p, styles: hr(f, "floaterStyles") };
}
function gr(e, t = false) {
  return w.plainObject(e) ? e.target ? true : (ee({ title: "validateStep", data: "target is missing from the step", warn: true, debug: t }), false) : (ee({ title: "validateStep", data: "step must be an object", warn: true, debug: t }), false);
}
function jt(e, t = false) {
  return w.array(e) ? e.every((r) => gr(r, t)) : (ee({ title: "validateSteps", data: "steps must be an array", warn: true, debug: t }), false);
}
var yr = { action: "init", controlled: false, index: 0, lifecycle: x.INIT, origin: null, size: 0, status: C.IDLE }, Ft = Wo(hr(yr, "controlled", "size")), Yo = class {
  constructor(e) {
    O(this, "beaconPopper"), O(this, "tooltipPopper"), O(this, "data", /* @__PURE__ */ new Map()), O(this, "listener"), O(this, "store", /* @__PURE__ */ new Map()), O(this, "addListener", (n) => {
      this.listener = n;
    }), O(this, "setSteps", (n) => {
      const { size: i, status: s } = this.getState(), a = { size: n.length, status: s };
      this.data.set("steps", n), s === C.WAITING && !i && n.length && (a.status = C.RUNNING), this.setState(a);
    }), O(this, "getPopper", (n) => n === "beacon" ? this.beaconPopper : this.tooltipPopper), O(this, "setPopper", (n, i) => {
      n === "beacon" ? this.beaconPopper = i : this.tooltipPopper = i;
    }), O(this, "cleanupPoppers", () => {
      this.beaconPopper = null, this.tooltipPopper = null;
    }), O(this, "close", (n = null) => {
      const { index: i, status: s } = this.getState();
      s === C.RUNNING && this.setState({ ...this.getNextState({ action: N.CLOSE, index: i + 1, origin: n }) });
    }), O(this, "go", (n) => {
      const { controlled: i, status: s } = this.getState();
      if (i || s !== C.RUNNING) return;
      const a = this.getSteps()[n];
      this.setState({ ...this.getNextState({ action: N.GO, index: n }), status: a ? s : C.FINISHED });
    }), O(this, "info", () => this.getState()), O(this, "next", () => {
      const { index: n, status: i } = this.getState();
      i === C.RUNNING && this.setState(this.getNextState({ action: N.NEXT, index: n + 1 }));
    }), O(this, "open", () => {
      const { status: n } = this.getState();
      n === C.RUNNING && this.setState({ ...this.getNextState({ action: N.UPDATE, lifecycle: x.TOOLTIP }) });
    }), O(this, "prev", () => {
      const { index: n, status: i } = this.getState();
      i === C.RUNNING && this.setState({ ...this.getNextState({ action: N.PREV, index: n - 1 }) });
    }), O(this, "reset", (n = false) => {
      const { controlled: i } = this.getState();
      i || this.setState({ ...this.getNextState({ action: N.RESET, index: 0 }), status: n ? C.RUNNING : C.READY });
    }), O(this, "skip", () => {
      const { status: n } = this.getState();
      n === C.RUNNING && this.setState({ action: N.SKIP, lifecycle: x.INIT, status: C.SKIPPED });
    }), O(this, "start", (n) => {
      const { index: i, size: s } = this.getState();
      this.setState({ ...this.getNextState({ action: N.START, index: w.number(n) ? n : i }, true), status: s ? C.RUNNING : C.WAITING });
    }), O(this, "stop", (n = false) => {
      const { index: i, status: s } = this.getState();
      [C.FINISHED, C.SKIPPED].includes(s) || this.setState({ ...this.getNextState({ action: N.STOP, index: i + (n ? 1 : 0) }), status: C.PAUSED });
    }), O(this, "update", (n) => {
      var i, s;
      if (!Do(n, Ft)) throw new Error(`State is not valid. Valid keys: ${Ft.join(", ")}`);
      this.setState({ ...this.getNextState({ ...this.getState(), ...n, action: (i = n.action) != null ? i : N.UPDATE, origin: (s = n.origin) != null ? s : null }, true) });
    });
    const { continuous: t = false, stepIndex: r, steps: o = [] } = e ?? {};
    this.setState({ action: N.INIT, controlled: w.number(r), continuous: t, index: w.number(r) ? r : 0, lifecycle: x.INIT, origin: null, status: o.length ? C.READY : C.IDLE }, true), this.beaconPopper = null, this.tooltipPopper = null, this.listener = null, this.setSteps(o);
  }
  getState() {
    return this.store.size ? { action: this.store.get("action") || "", controlled: this.store.get("controlled") || false, index: parseInt(this.store.get("index"), 10), lifecycle: this.store.get("lifecycle") || "", origin: this.store.get("origin") || null, size: this.store.get("size") || 0, status: this.store.get("status") || "" } : { ...yr };
  }
  getNextState(e, t = false) {
    var r, o, n, i, s;
    const { action: a, controlled: l, index: u, size: f, status: c } = this.getState(), p = w.number(e.index) ? e.index : u, h = l && !t ? u : Math.min(Math.max(p, 0), f);
    return { action: (r = e.action) != null ? r : a, controlled: l, index: h, lifecycle: (o = e.lifecycle) != null ? o : x.INIT, origin: (n = e.origin) != null ? n : null, size: (i = e.size) != null ? i : f, status: h === f ? C.FINISHED : (s = e.status) != null ? s : c };
  }
  getSteps() {
    const e = this.data.get("steps");
    return Array.isArray(e) ? e : [];
  }
  hasUpdatedState(e) {
    const t = JSON.stringify(e), r = JSON.stringify(this.getState());
    return t !== r;
  }
  setState(e, t = false) {
    const r = this.getState(), { action: o, index: n, lifecycle: i, origin: s = null, size: a, status: l } = { ...r, ...e };
    this.store.set("action", o), this.store.set("index", n), this.store.set("lifecycle", i), this.store.set("origin", s), this.store.set("size", a), this.store.set("status", l), t && (this.store.set("controlled", e.controlled), this.store.set("continuous", e.continuous)), this.listener && this.hasUpdatedState(r) && this.listener(this.getState());
  }
  getHelpers() {
    return { close: this.close, go: this.go, info: this.info, next: this.next, open: this.open, prev: this.prev, reset: this.reset, skip: this.skip };
  }
};
function Jo(e) {
  return new Yo(e);
}
function Xo({ styles: e }) {
  return S.createElement("div", { key: "JoyrideSpotlight", className: "react-joyride__spotlight", "data-test-id": "spotlight", style: e });
}
var Zo = Xo, Qo = class extends S.Component {
  constructor() {
    super(...arguments), O(this, "isActive", false), O(this, "resizeTimeout"), O(this, "scrollTimeout"), O(this, "scrollParent"), O(this, "state", { isScrolling: false, mouseOverSpotlight: false, showSpotlight: true }), O(this, "hideSpotlight", () => {
      const { continuous: e, disableOverlay: t, lifecycle: r } = this.props, o = [x.INIT, x.BEACON, x.COMPLETE, x.ERROR];
      return t || (e ? o.includes(r) : r !== x.TOOLTIP);
    }), O(this, "handleMouseMove", (e) => {
      const { mouseOverSpotlight: t } = this.state, { height: r, left: o, position: n, top: i, width: s } = this.spotlightStyles, a = n === "fixed" ? e.clientY : e.pageY, l = n === "fixed" ? e.clientX : e.pageX, u = a >= i && a <= i + r, c = l >= o && l <= o + s && u;
      c !== t && this.updateState({ mouseOverSpotlight: c });
    }), O(this, "handleScroll", () => {
      const { target: e } = this.props, t = Y(e);
      if (this.scrollParent !== document) {
        const { isScrolling: r } = this.state;
        r || this.updateState({ isScrolling: true, showSpotlight: false }), clearTimeout(this.scrollTimeout), this.scrollTimeout = window.setTimeout(() => {
          this.updateState({ isScrolling: false, showSpotlight: true });
        }, 50);
      } else ce(t, "sticky") && this.updateState({});
    }), O(this, "handleResize", () => {
      clearTimeout(this.resizeTimeout), this.resizeTimeout = window.setTimeout(() => {
        this.isActive && this.forceUpdate();
      }, 100);
    });
  }
  componentDidMount() {
    const { debug: e, disableScrolling: t, disableScrollParentFix: r = false, target: o } = this.props, n = Y(o);
    this.scrollParent = Ee(n ?? document.body, r, true), this.isActive = true, window.addEventListener("resize", this.handleResize);
  }
  componentDidUpdate(e) {
    var t;
    const { disableScrollParentFix: r, lifecycle: o, spotlightClicks: n, target: i } = this.props, { changed: s } = je(e, this.props);
    if (s("target") || s("disableScrollParentFix")) {
      const a = Y(i);
      this.scrollParent = Ee(a ?? document.body, r, true);
    }
    s("lifecycle", x.TOOLTIP) && ((t = this.scrollParent) == null || t.addEventListener("scroll", this.handleScroll, { passive: true }), setTimeout(() => {
      const { isScrolling: a } = this.state;
      a || this.updateState({ showSpotlight: true });
    }, 100)), (s("spotlightClicks") || s("disableOverlay") || s("lifecycle")) && (n && o === x.TOOLTIP ? window.addEventListener("mousemove", this.handleMouseMove, false) : o !== x.TOOLTIP && window.removeEventListener("mousemove", this.handleMouseMove));
  }
  componentWillUnmount() {
    var e;
    this.isActive = false, window.removeEventListener("mousemove", this.handleMouseMove), window.removeEventListener("resize", this.handleResize), clearTimeout(this.resizeTimeout), clearTimeout(this.scrollTimeout), (e = this.scrollParent) == null || e.removeEventListener("scroll", this.handleScroll);
  }
  get overlayStyles() {
    const { mouseOverSpotlight: e } = this.state, { disableOverlayClose: t, placement: r, styles: o } = this.props;
    let n = o.overlay;
    return At() && (n = r === "center" ? o.overlayLegacyCenter : o.overlayLegacy), { cursor: t ? "default" : "pointer", height: ko(), pointerEvents: e ? "none" : "auto", ...n };
  }
  get spotlightStyles() {
    var e, t, r;
    const { showSpotlight: o } = this.state, { disableScrollParentFix: n = false, spotlightClicks: i, spotlightPadding: s = 0, styles: a, target: l } = this.props, u = Y(l), f = pr(u), c = ce(u), p = Fo(u, s, n);
    return { ...At() ? a.spotlightLegacy : a.spotlight, height: Math.round(((e = f?.height) != null ? e : 0) + s * 2), left: Math.round(((t = f?.left) != null ? t : 0) - s), opacity: o ? 1 : 0, pointerEvents: i ? "none" : "auto", position: c ? "fixed" : "absolute", top: p, transition: "opacity 0.2s", width: Math.round(((r = f?.width) != null ? r : 0) + s * 2) };
  }
  updateState(e) {
    this.isActive && this.setState((t) => ({ ...t, ...e }));
  }
  render() {
    const { showSpotlight: e } = this.state, { onClickOverlay: t, placement: r } = this.props, { hideSpotlight: o, overlayStyles: n, spotlightStyles: i } = this;
    if (o()) return null;
    let s = r !== "center" && e && S.createElement(Zo, { styles: i });
    if (dr() === "safari") {
      const { mixBlendMode: a, zIndex: l, ...u } = n;
      s = S.createElement("div", { style: { ...u } }, s), delete n.backgroundColor;
    }
    return S.createElement("div", { className: "react-joyride__overlay", "data-test-id": "overlay", onClick: t, role: "presentation", style: n }, s);
  }
}, ei = class extends S.Component {
  constructor() {
    super(...arguments), O(this, "node", null);
  }
  componentDidMount() {
    const { id: e } = this.props;
    J() && (this.node = document.createElement("div"), this.node.id = e, document.body.appendChild(this.node), ye || this.renderReact15());
  }
  componentDidUpdate() {
    J() && (ye || this.renderReact15());
  }
  componentWillUnmount() {
    !J() || !this.node || (ye || Ae.unmountComponentAtNode(this.node), this.node.parentNode === document.body && (document.body.removeChild(this.node), this.node = null));
  }
  renderReact15() {
    if (!J()) return;
    const { children: e } = this.props;
    this.node && Ae.unstable_renderSubtreeIntoContainer(this, e, this.node);
  }
  renderReact16() {
    if (!J() || !ye) return null;
    const { children: e } = this.props;
    return this.node ? Ae.createPortal(e, this.node) : null;
  }
  render() {
    return ye ? this.renderReact16() : null;
  }
}, ti = class {
  constructor(e, t) {
    if (O(this, "element"), O(this, "options"), O(this, "canBeTabbed", (r) => {
      const { tabIndex: o } = r;
      return o === null || o < 0 ? false : this.canHaveFocus(r);
    }), O(this, "canHaveFocus", (r) => {
      const o = /input|select|textarea|button|object/, n = r.nodeName.toLowerCase();
      return (o.test(n) && !r.getAttribute("disabled") || n === "a" && !!r.getAttribute("href")) && this.isVisible(r);
    }), O(this, "findValidTabElements", () => [].slice.call(this.element.querySelectorAll("*"), 0).filter(this.canBeTabbed)), O(this, "handleKeyDown", (r) => {
      const { code: o = "Tab" } = this.options;
      r.code === o && this.interceptTab(r);
    }), O(this, "interceptTab", (r) => {
      r.preventDefault();
      const o = this.findValidTabElements(), { shiftKey: n } = r;
      if (!o.length) return;
      let i = document.activeElement ? o.indexOf(document.activeElement) : 0;
      i === -1 || !n && i + 1 === o.length ? i = 0 : n && i === 0 ? i = o.length - 1 : i += n ? -1 : 1, o[i].focus();
    }), O(this, "isHidden", (r) => {
      const o = r.offsetWidth <= 0 && r.offsetHeight <= 0, n = window.getComputedStyle(r);
      return o && !r.innerHTML ? true : o && n.getPropertyValue("overflow") !== "visible" || n.getPropertyValue("display") === "none";
    }), O(this, "isVisible", (r) => {
      let o = r;
      for (; o; ) if (o instanceof HTMLElement) {
        if (o === document.body) break;
        if (this.isHidden(o)) return false;
        o = o.parentNode;
      }
      return true;
    }), O(this, "removeScope", () => {
      window.removeEventListener("keydown", this.handleKeyDown);
    }), O(this, "checkFocus", (r) => {
      document.activeElement !== r && (r.focus(), window.requestAnimationFrame(() => this.checkFocus(r)));
    }), O(this, "setFocus", () => {
      const { selector: r } = this.options;
      if (!r) return;
      const o = this.element.querySelector(r);
      o && window.requestAnimationFrame(() => this.checkFocus(o));
    }), !(e instanceof HTMLElement)) throw new TypeError("Invalid parameter: element must be an HTMLElement");
    this.element = e, this.options = t, window.addEventListener("keydown", this.handleKeyDown, false), this.setFocus();
  }
}, ri = class extends S.Component {
  constructor(e) {
    if (super(e), O(this, "beacon", null), O(this, "setBeaconRef", (n) => {
      this.beacon = n;
    }), e.beaconComponent) return;
    const t = document.head || document.getElementsByTagName("head")[0], r = document.createElement("style");
    r.id = "joyride-beacon-animation", e.nonce && r.setAttribute("nonce", e.nonce), r.appendChild(document.createTextNode(`
        @keyframes joyride-beacon-inner {
          20% {
            opacity: 0.9;
          }
        
          90% {
            opacity: 0.7;
          }
        }
        
        @keyframes joyride-beacon-outer {
          0% {
            transform: scale(1);
          }
        
          45% {
            opacity: 0.7;
            transform: scale(0.75);
          }
        
          100% {
            opacity: 0.9;
            transform: scale(1);
          }
        }
      `)), t.appendChild(r);
  }
  componentDidMount() {
    const { shouldFocus: e } = this.props;
    setTimeout(() => {
      w.domElement(this.beacon) && e && this.beacon.focus();
    }, 0);
  }
  componentWillUnmount() {
    const e = document.getElementById("joyride-beacon-animation");
    e?.parentNode && e.parentNode.removeChild(e);
  }
  render() {
    const { beaconComponent: e, continuous: t, index: r, isLastStep: o, locale: n, onClickOrHover: i, size: s, step: a, styles: l } = this.props, u = G(n.open), f = { "aria-label": u, onClick: i, onMouseEnter: i, ref: this.setBeaconRef, title: u };
    let c;
    if (e) {
      const p = e;
      c = S.createElement(p, { continuous: t, index: r, isLastStep: o, size: s, step: a, ...f });
    } else c = S.createElement("button", { key: "JoyrideBeacon", className: "react-joyride__beacon", "data-test-id": "button-beacon", style: l.beacon, type: "button", ...f }, S.createElement("span", { style: l.beaconInner }), S.createElement("span", { style: l.beaconOuter }));
    return c;
  }
};
function ni({ styles: e, ...t }) {
  const { color: r, height: o, width: n, ...i } = e;
  return P.createElement("button", { style: i, type: "button", ...t }, P.createElement("svg", { height: typeof o == "number" ? `${o}px` : o, preserveAspectRatio: "xMidYMid", version: "1.1", viewBox: "0 0 18 18", width: typeof n == "number" ? `${n}px` : n, xmlns: "http://www.w3.org/2000/svg" }, P.createElement("g", null, P.createElement("path", { d: "M8.13911129,9.00268191 L0.171521827,17.0258467 C-0.0498027049,17.248715 -0.0498027049,17.6098394 0.171521827,17.8327545 C0.28204354,17.9443526 0.427188206,17.9998706 0.572051765,17.9998706 C0.71714958,17.9998706 0.862013139,17.9443526 0.972581703,17.8327545 L9.0000937,9.74924618 L17.0276057,17.8327545 C17.1384085,17.9443526 17.2832721,17.9998706 17.4281356,17.9998706 C17.5729992,17.9998706 17.718097,17.9443526 17.8286656,17.8327545 C18.0499901,17.6098862 18.0499901,17.2487618 17.8286656,17.0258467 L9.86135722,9.00268191 L17.8340066,0.973848225 C18.0553311,0.750979934 18.0553311,0.389855532 17.8340066,0.16694039 C17.6126821,-0.0556467968 17.254037,-0.0556467968 17.0329467,0.16694039 L9.00042166,8.25611765 L0.967006424,0.167268345 C0.745681892,-0.0553188426 0.387317931,-0.0553188426 0.165993399,0.167268345 C-0.0553311331,0.390136635 -0.0553311331,0.751261038 0.165993399,0.974176179 L8.13920499,9.00268191 L8.13911129,9.00268191 Z", fill: r }))));
}
var oi = ni;
function ii(e) {
  const { backProps: t, closeProps: r, index: o, isLastStep: n, primaryProps: i, skipProps: s, step: a, tooltipProps: l } = e, { content: u, hideBackButton: f, hideCloseButton: c, hideFooter: p, showSkipButton: h, styles: m, title: g } = a, E = {};
  return E.primary = S.createElement("button", { "data-test-id": "button-primary", style: m.buttonNext, type: "button", ...i }), h && !n && (E.skip = S.createElement("button", { "aria-live": "off", "data-test-id": "button-skip", style: m.buttonSkip, type: "button", ...s })), !f && o > 0 && (E.back = S.createElement("button", { "data-test-id": "button-back", style: m.buttonBack, type: "button", ...t })), E.close = !c && S.createElement(oi, { "data-test-id": "button-close", styles: m.buttonClose, ...r }), S.createElement("div", { key: "JoyrideTooltip", "aria-label": G(g ?? u), className: "react-joyride__tooltip", style: m.tooltip, ...l }, S.createElement("div", { style: m.tooltipContainer }, g && S.createElement("h1", { "aria-label": G(g), style: m.tooltipTitle }, g), S.createElement("div", { style: m.tooltipContent }, u)), !p && S.createElement("div", { style: m.tooltipFooter }, S.createElement("div", { style: m.tooltipFooterSpacer }, E.skip), E.back, E.primary), E.close);
}
var si = ii, ai = class extends S.Component {
  constructor() {
    super(...arguments), O(this, "handleClickBack", (e) => {
      e.preventDefault();
      const { helpers: t } = this.props;
      t.prev();
    }), O(this, "handleClickClose", (e) => {
      e.preventDefault();
      const { helpers: t } = this.props;
      t.close("button_close");
    }), O(this, "handleClickPrimary", (e) => {
      e.preventDefault();
      const { continuous: t, helpers: r } = this.props;
      if (!t) {
        r.close("button_primary");
        return;
      }
      r.next();
    }), O(this, "handleClickSkip", (e) => {
      e.preventDefault();
      const { helpers: t } = this.props;
      t.skip();
    }), O(this, "getElementsProps", () => {
      const { continuous: e, index: t, isLastStep: r, setTooltipRef: o, size: n, step: i } = this.props, { back: s, close: a, last: l, next: u, nextLabelWithProgress: f, skip: c } = i.locale, p = G(s), h = G(a), m = G(l), g = G(u), E = G(c);
      let T = a, v = h;
      if (e) {
        if (T = u, v = g, i.showProgress && !r) {
          const A = G(f, { step: t + 1, steps: n });
          T = Je(f, t + 1, n), v = A;
        }
        r && (T = l, v = m);
      }
      return { backProps: { "aria-label": p, children: s, "data-action": "back", onClick: this.handleClickBack, role: "button", title: p }, closeProps: { "aria-label": h, children: a, "data-action": "close", onClick: this.handleClickClose, role: "button", title: h }, primaryProps: { "aria-label": v, children: T, "data-action": "primary", onClick: this.handleClickPrimary, role: "button", title: v }, skipProps: { "aria-label": E, children: c, "data-action": "skip", onClick: this.handleClickSkip, role: "button", title: E }, tooltipProps: { "aria-modal": true, ref: o, role: "alertdialog" } };
    });
  }
  render() {
    const { continuous: e, index: t, isLastStep: r, setTooltipRef: o, size: n, step: i } = this.props, { beaconComponent: s, tooltipComponent: a, ...l } = i;
    let u;
    if (a) {
      const f = { ...this.getElementsProps(), continuous: e, index: t, isLastStep: r, size: n, step: l, setTooltipRef: o }, c = a;
      u = S.createElement(c, { ...f });
    } else u = S.createElement(si, { ...this.getElementsProps(), continuous: e, index: t, isLastStep: r, size: n, step: i });
    return u;
  }
}, li = class extends S.Component {
  constructor() {
    super(...arguments), O(this, "scope", null), O(this, "tooltip", null), O(this, "handleClickHoverBeacon", (e) => {
      const { step: t, store: r } = this.props;
      e.type === "mouseenter" && t.event !== "hover" || r.update({ lifecycle: x.TOOLTIP });
    }), O(this, "setTooltipRef", (e) => {
      this.tooltip = e;
    }), O(this, "setPopper", (e, t) => {
      var r;
      const { action: o, lifecycle: n, step: i, store: s } = this.props;
      t === "wrapper" ? s.setPopper("beacon", e) : s.setPopper("tooltip", e), s.getPopper("beacon") && (s.getPopper("tooltip") || i.placement === "center") && n === x.INIT && s.update({ action: o, lifecycle: x.READY }), (r = i.floaterProps) != null && r.getPopper && i.floaterProps.getPopper(e, t);
    }), O(this, "renderTooltip", (e) => {
      const { continuous: t, helpers: r, index: o, size: n, step: i } = this.props;
      return S.createElement(ai, { continuous: t, helpers: r, index: o, isLastStep: o + 1 === n, setTooltipRef: this.setTooltipRef, size: n, step: i, ...e });
    });
  }
  componentDidMount() {
    const { debug: e, index: t } = this.props;
    ee({ title: `step:${t}`, data: [{ key: "props", value: this.props }], debug: e });
  }
  componentDidUpdate(e) {
    var t;
    const { action: r, callback: o, continuous: n, controlled: i, debug: s, helpers: a, index: l, lifecycle: u, shouldScroll: f, status: c, step: p, store: h } = this.props, { changed: m, changedFrom: g } = je(e, this.props), E = a.info(), T = n && r !== N.CLOSE && (l > 0 || r === N.PREV), v = m("action") || m("index") || m("lifecycle") || m("status"), A = g("lifecycle", [x.TOOLTIP, x.INIT], x.INIT), F = m("action", [N.NEXT, N.PREV, N.SKIP, N.CLOSE]), D = i && l === e.index;
    if (F && (A || D) && o({ ...E, index: e.index, lifecycle: x.COMPLETE, step: e.step, type: _.STEP_AFTER }), p.placement === "center" && c === C.RUNNING && m("index") && r !== N.START && u === x.INIT && h.update({ lifecycle: x.READY }), v) {
      const I = Y(p.target), H = !!I;
      H && jo(I) ? (g("status", C.READY, C.RUNNING) || g("lifecycle", x.INIT, x.READY)) && o({ ...E, step: p, type: _.STEP_BEFORE }) : (console.warn(H ? "Target not visible" : "Target not mounted", p), o({ ...E, type: _.TARGET_NOT_FOUND, step: p }), i || h.update({ index: l + (r === N.PREV ? -1 : 1) }));
    }
    g("lifecycle", x.INIT, x.READY) && h.update({ lifecycle: kt(p) || T ? x.TOOLTIP : x.BEACON }), m("index") && ee({ title: `step:${u}`, data: [{ key: "props", value: this.props }], debug: s }), m("lifecycle", x.BEACON) && o({ ...E, step: p, type: _.BEACON }), m("lifecycle", x.TOOLTIP) && (o({ ...E, step: p, type: _.TOOLTIP }), f && this.tooltip && (this.scope = new ti(this.tooltip, { selector: "[data-action=primary]" }), this.scope.setFocus())), g("lifecycle", [x.TOOLTIP, x.INIT], x.INIT) && ((t = this.scope) == null || t.removeScope(), h.cleanupPoppers());
  }
  componentWillUnmount() {
    var e;
    (e = this.scope) == null || e.removeScope();
  }
  get open() {
    const { lifecycle: e, step: t } = this.props;
    return kt(t) || e === x.TOOLTIP;
  }
  render() {
    const { continuous: e, debug: t, index: r, nonce: o, shouldScroll: n, size: i, step: s } = this.props, a = Y(s.target);
    return !gr(s) || !w.domElement(a) ? null : S.createElement("div", { key: `JoyrideStep-${r}`, className: "react-joyride__step" }, S.createElement(ot, { ...s.floaterProps, component: this.renderTooltip, debug: t, getPopper: this.setPopper, id: `react-joyride-step-${r}`, open: this.open, placement: s.placement, target: s.target }, S.createElement(ri, { beaconComponent: s.beaconComponent, continuous: e, index: r, isLastStep: r + 1 === i, locale: s.locale, nonce: o, onClickOrHover: this.handleClickHoverBeacon, shouldFocus: n, size: i, step: s, styles: s.styles })));
  }
}, vr = class extends S.Component {
  constructor(e) {
    super(e), O(this, "helpers"), O(this, "store"), O(this, "callback", (s) => {
      const { callback: a } = this.props;
      w.function(a) && a(s);
    }), O(this, "handleKeyboard", (s) => {
      const { index: a, lifecycle: l } = this.state, { steps: u } = this.props, f = u[a];
      l === x.TOOLTIP && s.code === "Escape" && f && !f.disableCloseOnEsc && this.store.close("keyboard");
    }), O(this, "handleClickOverlay", () => {
      const { index: s } = this.state, { steps: a } = this.props;
      ne(this.props, a[s]).disableOverlayClose || this.helpers.close("overlay");
    }), O(this, "syncState", (s) => {
      this.setState(s);
    });
    const { debug: t, getHelpers: r, run: o = true, stepIndex: n } = e;
    this.store = Jo({ ...e, controlled: o && w.number(n) }), this.helpers = this.store.getHelpers();
    const { addListener: i } = this.store;
    ee({ title: "init", data: [{ key: "props", value: this.props }, { key: "state", value: this.state }], debug: t }), i(this.syncState), r && r(this.helpers), this.state = this.store.getState();
  }
  componentDidMount() {
    if (!J()) return;
    const { debug: e, disableCloseOnEsc: t, run: r, steps: o } = this.props, { start: n } = this.store;
    jt(o, e) && r && n(), t || document.body.addEventListener("keydown", this.handleKeyboard, { passive: true });
  }
  componentDidUpdate(e, t) {
    if (!J()) return;
    const { action: r, controlled: o, index: n, status: i } = this.state, { debug: s, run: a, stepIndex: l, steps: u } = this.props, { stepIndex: f, steps: c } = e, { reset: p, setSteps: h, start: m, stop: g, update: E } = this.store, { changed: T } = je(e, this.props), { changed: v, changedFrom: A } = je(t, this.state), F = ne(this.props, u[n]), D = !j(c, u), I = w.number(l) && T("stepIndex"), H = Y(F.target);
    if (D && (jt(u, s) ? h(u) : console.warn("Steps are not valid", u)), T("run") && (a ? m(l) : g()), I) {
      let Z = w.number(f) && f < l ? N.NEXT : N.PREV;
      r === N.STOP && (Z = N.START), [C.FINISHED, C.SKIPPED].includes(i) || E({ action: r === N.CLOSE ? N.CLOSE : Z, index: l, lifecycle: x.INIT });
    }
    !o && i === C.RUNNING && n === 0 && !H && (this.store.update({ index: n + 1 }), this.callback({ ...this.state, type: _.TARGET_NOT_FOUND, step: F }));
    const re = { ...this.state, index: n, step: F };
    if (v("action", [N.NEXT, N.PREV, N.SKIP, N.CLOSE]) && v("status", C.PAUSED)) {
      const Z = ne(this.props, u[t.index]);
      this.callback({ ...re, index: t.index, lifecycle: x.COMPLETE, step: Z, type: _.STEP_AFTER });
    }
    if (v("status", [C.FINISHED, C.SKIPPED])) {
      const Z = ne(this.props, u[t.index]);
      o || this.callback({ ...re, index: t.index, lifecycle: x.COMPLETE, step: Z, type: _.STEP_AFTER }), this.callback({ ...re, type: _.TOUR_END, step: Z, index: t.index }), p();
    } else A("status", [C.IDLE, C.READY], C.RUNNING) ? this.callback({ ...re, type: _.TOUR_START }) : (v("status") || v("action", N.RESET)) && this.callback({ ...re, type: _.TOUR_STATUS });
    this.scrollToStep(t);
  }
  componentWillUnmount() {
    const { disableCloseOnEsc: e } = this.props;
    e || document.body.removeEventListener("keydown", this.handleKeyboard);
  }
  scrollToStep(e) {
    const { index: t, lifecycle: r, status: o } = this.state, { debug: n, disableScrollParentFix: i = false, scrollDuration: s, scrollOffset: a = 20, scrollToFirstStep: l = false, steps: u } = this.props, f = ne(this.props, u[t]), c = Y(f.target), p = Uo({ isFirstStep: t === 0, lifecycle: r, previousLifecycle: e.lifecycle, scrollToFirstStep: l, step: f, target: c });
    if (o === C.RUNNING && p) {
      const h = $e(c, i), m = Ee(c, i);
      let g = Math.floor(_o(c, a, i)) || 0;
      ee({ title: "scrollToStep", data: [{ key: "index", value: t }, { key: "lifecycle", value: r }, { key: "status", value: o }], debug: n });
      const E = this.store.getPopper("beacon"), T = this.store.getPopper("tooltip");
      if (r === x.BEACON && E) {
        const { offsets: v, placement: A } = E;
        !["bottom"].includes(A) && !h && (g = Math.floor(v.popper.top - a));
      } else if (r === x.TOOLTIP && T) {
        const { flipped: v, offsets: A, placement: F } = T;
        ["top", "right", "left"].includes(F) && !v && !h ? g = Math.floor(A.popper.top - a) : g -= f.spotlightPadding;
      }
      g = g >= 0 ? g : 0, o === C.RUNNING && Mo(g, { element: m, duration: s }).then(() => {
        setTimeout(() => {
          var v;
          (v = this.store.getPopper("tooltip")) == null || v.instance.update();
        }, 10);
      });
    }
  }
  render() {
    if (!J()) return null;
    const { index: e, lifecycle: t, status: r } = this.state, { continuous: o = false, debug: n = false, nonce: i, scrollToFirstStep: s = false, steps: a } = this.props, l = r === C.RUNNING, u = {};
    if (l && a[e]) {
      const f = ne(this.props, a[e]);
      u.step = S.createElement(li, { ...this.state, callback: this.callback, continuous: o, debug: n, helpers: this.helpers, nonce: i, shouldScroll: !f.disableScrolling && (e !== 0 || s), step: f, store: this.store }), u.overlay = S.createElement(ei, { id: "react-joyride-portal" }, S.createElement(Qo, { ...f, continuous: o, debug: n, lifecycle: t, onClickOverlay: this.handleClickOverlay }));
    }
    return S.createElement("div", { className: "react-joyride" }, u.step, u.overlay);
  }
};
O(vr, "defaultProps", Go);
var ci = vr;
const oe = "data-tour-highlight", ui = 200, fi = 50;
function pi(e) {
  const t = Or();
  return S.useMemo(() => t ? e.map((r) => ({ ...r, placement: "bottom" })) : e, [e, t]);
}
function di(e, t, r) {
  const [o, n] = S.useState(false);
  return S.useEffect(() => {
    if (!e || t.length === 0) {
      n(false);
      return;
    }
    const i = t[0].target;
    if (typeof i != "string") {
      n(true);
      return;
    }
    let s = 0;
    const a = setInterval(() => {
      document.querySelector(i) ? (n(true), clearInterval(a)) : (s++, s >= fi && (n(false), clearInterval(a), br.error("Could not start this tour \u2014 page elements are still loading. Please try again."), r()));
    }, ui);
    return () => clearInterval(a);
  }, [e, t, r]), o;
}
function hi(e, t, r) {
  S.useEffect(() => {
    if (document.querySelectorAll(`[${oe}]`).forEach((i) => {
      i.removeAttribute(oe);
    }), !e) return;
    const o = t[r];
    if (!o || typeof o.target != "string") return;
    const n = document.querySelector(o.target);
    return n && n.setAttribute(oe, "true"), () => {
      document.querySelectorAll(`[${oe}]`).forEach((i) => {
        i.removeAttribute(oe);
      });
    };
  }, [e, t, r]);
}
function mi(e, t, r) {
  const [o, n] = S.useState(0);
  S.useEffect(() => {
    e || n(0);
  }, [e]);
  const { onFinish: i, onSkip: s, onClose: a } = r, l = t.length, u = S.useCallback((f) => {
    const { action: c, index: p, status: h, type: m } = f;
    if (h === C.FINISHED) {
      i();
      return;
    }
    if (h === C.SKIPPED) {
      s();
      return;
    }
    if (c === N.CLOSE) {
      a();
      return;
    }
    if (m === _.STEP_AFTER || m === _.TARGET_NOT_FOUND) {
      const E = m === _.TARGET_NOT_FOUND || c !== N.PREV ? p + 1 : p - 1;
      E >= l ? i() : E < 0 ? n(0) : n(E);
    }
  }, [l, i, s, a]);
  return { stepIndex: o, handleCallback: u };
}
function Oi({ isActive: e, steps: t, onClose: r }) {
  const o = pi(t), n = di(e, o, r), { stepIndex: i, handleCallback: s } = mi(e, o, { onFinish: r, onSkip: r, onClose: r });
  return hi(e && n, o, i), !e || !n || o.length === 0 ? null : de.jsxs(de.Fragment, { children: [de.jsx("div", { style: { position: "fixed", inset: 0, background: "rgba(0, 0, 0, 0.15)", zIndex: 9998, pointerEvents: "none" } }), de.jsx("style", { children: `
        [${oe}] {
          outline: 3px solid #A53E5A !important;
          outline-offset: 4px !important;
          box-shadow: 0 0 0 8px rgba(165, 62, 90, 0.08) !important;
          border-radius: 6px !important;
          transition: outline-color 200ms ease, box-shadow 200ms ease !important;
        }
      ` }), de.jsx(ci, { run: true, stepIndex: i, steps: o, continuous: true, disableOverlay: true, disableScrollParentFix: true, scrollOffset: 100, showProgress: true, showSkipButton: true, callback: s, floaterProps: { disableAnimation: true, styles: { floater: { filter: "drop-shadow(0 20px 40px rgba(9, 30, 66, 0.18)) drop-shadow(0 4px 12px rgba(165, 62, 90, 0.10))" } } }, styles: { options: { arrowColor: "#FFFFFF", backgroundColor: "#FFFFFF", primaryColor: "#A53E5A", textColor: "#091E42", zIndex: 1e4 }, tooltip: { borderRadius: "14px", padding: "18px 20px 14px 20px", border: "1px solid #E9D6DE", fontFamily: "Geist, sans-serif" }, tooltipContainer: { textAlign: "left" }, tooltipContent: { padding: "0" }, tooltipFooter: { marginTop: "14px", paddingTop: "12px", borderTop: "1px dashed #E9D6DE" }, buttonNext: { backgroundColor: "#A53E5A", color: "#FFFFFF", borderRadius: "8px", padding: "7px 14px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.01em", boxShadow: "0 4px 12px -4px rgba(165, 62, 90, 0.5)" }, buttonBack: { color: "#626F86", fontSize: "12px", fontWeight: 600, marginRight: "8px" }, buttonSkip: { color: "#8993A4", fontSize: "11px", fontWeight: 600 }, buttonClose: { color: "#A53E5A", height: "10px", width: "10px", right: "12px", top: "12px" } }, locale: { last: "Done", skip: "Skip tour" } })] });
}
export { Oi as M };
