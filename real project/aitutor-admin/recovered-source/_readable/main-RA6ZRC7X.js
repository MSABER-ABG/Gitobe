import { a as _t } from "./chunk-LPM7ZKB3.js";
import { b as ce } from "./chunk-7WX5TWQS.js";
import { c as Ci, d as Ti, e as Mi } from "./chunk-4XSBQIQD.js";
import { a as Ai } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as M } from "./chunk-PTT3WOP2.js";
import { $a as qe, B as Ee, C as pi, D as hi, E as gi, F as nn, Fa as ut, G as fi, Ke as wi, Ra as _i, S as yi, Wa as je, Xa as pt, Za as vi, a as E, ab as ht, b as ae, e as li, f as Jt, i as ze, ib as bi, j as en, k as dt, kf as yt, ob as gt, qb as Si, tb as Ei, x as He, xb as ft, y as ui, z as mt } from "./chunk-5S4GQOVQ.js";
import { a as si, b as oi, c as ct, e as ci, f as di, h as mi, i as ue, l as tn } from "./chunk-TUP6XBKB.js";
import { E as ai } from "./chunk-DHALEJER.js";
import { $b as O, $d as Xt, Bd as ti, Fa as te, Fd as st, Ga as ne, Gd as Fe, I as Qe, Jb as Q, Kc as rt, Kd as ni, M as We, Mb as be, Nb as B, Oa as Qn, Pa as Re, Pb as Le, Pd as ii, Q as Wt, Rd as ot, Uc as D, V as it, Vc as R, Xd as at, Za as Zt, Zb as f, _b as b, ae as Be, be as lt, cd as Jn, ce as ri, da as Yt, dc as Se, f as Vn, g as $n, gc as U, ia as C, ic as z, la as N, ma as Ie, nb as Wn, ob as Yn, qa as T, qb as _, rb as k, s as ve, v as Kn, va as Oe, vb as Zn, wa as De, wb as Xn, wc as x, wd as ei, xa as Gn, xc as oe, yc as W } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as q, b as Ne, d as qn, j as Un, k as _e } from "./chunk-UD2GZIDF.js";
function Pi(i18) {
  return new C(3e3, false);
}
function hr() {
  return new C(3100, false);
}
function gr() {
  return new C(3101, false);
}
function fr(i18) {
  return new C(3001, false);
}
function yr(i18) {
  return new C(3003, false);
}
function _r(i18) {
  return new C(3004, false);
}
function vr(i18, e) {
  return new C(3005, false);
}
function br() {
  return new C(3006, false);
}
function Sr() {
  return new C(3007, false);
}
function Er(i18, e) {
  return new C(3008, false);
}
function wr(i18) {
  return new C(3002, false);
}
function Cr(i18, e, t, n, r) {
  return new C(3010, false);
}
function Tr() {
  return new C(3011, false);
}
function Mr() {
  return new C(3012, false);
}
function Ar() {
  return new C(3200, false);
}
function Pr() {
  return new C(3202, false);
}
function kr() {
  return new C(3013, false);
}
function xr(i18) {
  return new C(3014, false);
}
function Nr(i18) {
  return new C(3015, false);
}
function Ir(i18) {
  return new C(3016, false);
}
function Or(i18, e) {
  return new C(3404, false);
}
function Dr(i18) {
  return new C(3502, false);
}
function Rr(i18) {
  return new C(3503, false);
}
function Lr() {
  return new C(3300, false);
}
function Fr(i18) {
  return new C(3504, false);
}
function Br(i18) {
  return new C(3301, false);
}
function zr(i18, e) {
  return new C(3302, false);
}
function Hr(i18) {
  return new C(3303, false);
}
function jr(i18, e) {
  return new C(3400, false);
}
function qr(i18) {
  return new C(3401, false);
}
function Ur(i18) {
  return new C(3402, false);
}
function Vr(i18, e) {
  return new C(3505, false);
}
function pe(i18) {
  switch (i18.length) {
    case 0:
      return new ze();
    case 1:
      return i18[0];
    default:
      return new en(i18);
  }
}
function qi(i18, e, t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map()) {
  let r = [], s = [], o = -1, a = null;
  if (e.forEach((l) => {
    let c = l.get("offset"), d = c == o, m = d && a || /* @__PURE__ */ new Map();
    l.forEach((S, v) => {
      let p = v, y = S;
      if (v !== "offset") switch (p = i18.normalizePropertyName(p, r), y) {
        case dt:
          y = t.get(v);
          break;
        case ae:
          y = n.get(v);
          break;
        default:
          y = i18.normalizeStyleValue(v, p, y, r);
          break;
      }
      m.set(p, y);
    }), d || s.push(m), a = m, o = c;
  }), r.length) throw Dr(r);
  return s;
}
function Mn(i18, e, t, n) {
  switch (e) {
    case "start":
      i18.onStart(() => n(t && rn(t, "start", i18)));
      break;
    case "done":
      i18.onDone(() => n(t && rn(t, "done", i18)));
      break;
    case "destroy":
      i18.onDestroy(() => n(t && rn(t, "destroy", i18)));
      break;
  }
}
function rn(i18, e, t) {
  let n = t.totalTime, r = !!t.disabled, s = An(i18.element, i18.triggerName, i18.fromState, i18.toState, e || i18.phaseName, n ?? i18.totalTime, r), o = i18._data;
  return o != null && (s._data = o), s;
}
function An(i18, e, t, n, r = "", s = 0, o) {
  return { element: i18, triggerName: e, fromState: t, toState: n, phaseName: r, totalTime: s, disabled: !!o };
}
function X(i18, e, t) {
  let n = i18.get(e);
  return n || i18.set(e, n = t), n;
}
function ki(i18) {
  let e = i18.indexOf(":"), t = i18.substring(1, e), n = i18.slice(e + 1);
  return [t, n];
}
var $r = typeof document > "u" ? null : document.documentElement;
function Pn(i18) {
  let e = i18.parentNode || i18.host || null;
  return e === $r ? null : e;
}
function Kr(i18) {
  return i18.substring(1, 6) == "ebkit";
}
var we = null, xi = false;
function Gr(i18) {
  we || (we = Qr() || {}, xi = we.style ? "WebkitAppearance" in we.style : false);
  let e = true;
  return we.style && !Kr(i18) && (e = i18 in we.style, !e && xi && (e = "Webkit" + i18.charAt(0).toUpperCase() + i18.slice(1) in we.style)), e;
}
function Qr() {
  return typeof document < "u" ? document.body : null;
}
function Ui(i18, e) {
  for (; e; ) {
    if (e === i18) return true;
    e = Pn(e);
  }
  return false;
}
function Vi(i18, e, t) {
  if (t) return Array.from(i18.querySelectorAll(e));
  let n = i18.querySelector(e);
  return n ? [n] : [];
}
var kn = (() => {
  class i18 {
    validateStyleProperty(t) {
      return Gr(t);
    }
    containsElement(t, n) {
      return Ui(t, n);
    }
    getParentElement(t) {
      return Pn(t);
    }
    query(t, n, r) {
      return Vi(t, n, r);
    }
    computeStyle(t, n, r) {
      return r || "";
    }
    animate(t, n, r, s, o, a = [], l) {
      return new ze(r, s);
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || i18)();
      };
    }
    static {
      this.\u0275prov = N({ token: i18, factory: i18.\u0275fac });
    }
  }
  return i18;
})(), Me = class {
  static {
    this.NOOP = new kn();
  }
}, Ae = class {
};
var Wr = 1e3, $i = "{{", Yr = "}}", Ki = "ng-enter", dn = "ng-leave", vt = "ng-trigger", Ct = ".ng-trigger", Ni = "ng-animating", mn = ".ng-animating";
function de(i18) {
  if (typeof i18 == "number") return i18;
  let e = i18.match(/^(-?[\.\d]+)(m?s)/);
  return !e || e.length < 2 ? 0 : un(parseFloat(e[1]), e[2]);
}
function un(i18, e) {
  switch (e) {
    case "s":
      return i18 * Wr;
    default:
      return i18;
  }
}
function Tt(i18, e, t) {
  return i18.hasOwnProperty("duration") ? i18 : Zr(i18, e, t);
}
function Zr(i18, e, t) {
  let n = /^(-?[\.\d]+)(m?s)(?:\s+(-?[\.\d]+)(m?s))?(?:\s+([-a-z]+(?:\(.+?\))?))?$/i, r, s = 0, o = "";
  if (typeof i18 == "string") {
    let a = i18.match(n);
    if (a === null) return e.push(Pi(i18)), { duration: 0, delay: 0, easing: "" };
    r = un(parseFloat(a[1]), a[2]);
    let l = a[3];
    l != null && (s = un(parseFloat(l), a[4]));
    let c = a[5];
    c && (o = c);
  } else r = i18;
  if (!t) {
    let a = false, l = e.length;
    r < 0 && (e.push(hr()), a = true), s < 0 && (e.push(gr()), a = true), a && e.splice(l, 0, Pi(i18));
  }
  return { duration: r, delay: s, easing: o };
}
function Xr(i18) {
  return i18.length ? i18[0] instanceof Map ? i18 : i18.map((e) => new Map(Object.entries(e))) : [];
}
function le(i18, e, t) {
  e.forEach((n, r) => {
    let s = xn(r);
    t && !t.has(r) && t.set(r, i18.style[s]), i18.style[s] = n;
  });
}
function Te(i18, e) {
  e.forEach((t, n) => {
    let r = xn(n);
    i18.style[r] = "";
  });
}
function Ye(i18) {
  return Array.isArray(i18) ? i18.length == 1 ? i18[0] : li(i18) : i18;
}
function Jr(i18, e, t) {
  let n = e.params || {}, r = Gi(i18);
  r.length && r.forEach((s) => {
    n.hasOwnProperty(s) || t.push(fr(s));
  });
}
var pn = new RegExp(`${$i}\\s*(.+?)\\s*${Yr}`, "g");
function Gi(i18) {
  let e = [];
  if (typeof i18 == "string") {
    let t;
    for (; t = pn.exec(i18); ) e.push(t[1]);
    pn.lastIndex = 0;
  }
  return e;
}
function Xe(i18, e, t) {
  let n = `${i18}`, r = n.replace(pn, (s, o) => {
    let a = e[o];
    return a == null && (t.push(yr(o)), a = ""), a.toString();
  });
  return r == n ? i18 : r;
}
var es = /-+([a-z0-9])/g;
function xn(i18) {
  return i18.replace(es, (...e) => e[1].toUpperCase());
}
function ts(i18, e) {
  return i18 === 0 || e === 0;
}
function ns(i18, e, t) {
  if (t.size && e.length) {
    let n = e[0], r = [];
    if (t.forEach((s, o) => {
      n.has(o) || r.push(o), n.set(o, s);
    }), r.length) for (let s = 1; s < e.length; s++) {
      let o = e[s];
      r.forEach((a) => o.set(a, Nn(i18, a)));
    }
  }
  return e;
}
function Z(i18, e, t) {
  switch (e.type) {
    case E.Trigger:
      return i18.visitTrigger(e, t);
    case E.State:
      return i18.visitState(e, t);
    case E.Transition:
      return i18.visitTransition(e, t);
    case E.Sequence:
      return i18.visitSequence(e, t);
    case E.Group:
      return i18.visitGroup(e, t);
    case E.Animate:
      return i18.visitAnimate(e, t);
    case E.Keyframes:
      return i18.visitKeyframes(e, t);
    case E.Style:
      return i18.visitStyle(e, t);
    case E.Reference:
      return i18.visitReference(e, t);
    case E.AnimateChild:
      return i18.visitAnimateChild(e, t);
    case E.AnimateRef:
      return i18.visitAnimateRef(e, t);
    case E.Query:
      return i18.visitQuery(e, t);
    case E.Stagger:
      return i18.visitStagger(e, t);
    default:
      throw _r(e.type);
  }
}
function Nn(i18, e) {
  return window.getComputedStyle(i18)[e];
}
var is = /* @__PURE__ */ new Set(["width", "height", "minWidth", "minHeight", "maxWidth", "maxHeight", "left", "top", "bottom", "right", "fontSize", "outlineWidth", "outlineOffset", "paddingTop", "paddingLeft", "paddingBottom", "paddingRight", "marginTop", "marginLeft", "marginBottom", "marginRight", "borderRadius", "borderWidth", "borderTopWidth", "borderLeftWidth", "borderRightWidth", "borderBottomWidth", "textIndent", "perspective"]), Mt = class extends Ae {
  normalizePropertyName(e, t) {
    return xn(e);
  }
  normalizeStyleValue(e, t, n, r) {
    let s = "", o = n.toString().trim();
    if (is.has(t) && n !== 0 && n !== "0") if (typeof n == "number") s = "px";
    else {
      let a = n.match(/^[+-]?[\d\.]+([a-z]*)$/);
      a && a[1].length == 0 && r.push(vr(e, n));
    }
    return o + s;
  }
};
var At = "*";
function rs(i18, e) {
  let t = [];
  return typeof i18 == "string" ? i18.split(/\s*,\s*/).forEach((n) => ss(n, t, e)) : t.push(i18), t;
}
function ss(i18, e, t) {
  if (i18[0] == ":") {
    let l = os(i18, t);
    if (typeof l == "function") {
      e.push(l);
      return;
    }
    i18 = l;
  }
  let n = i18.match(/^(\*|[-\w]+)\s*(<?[=-]>)\s*(\*|[-\w]+)$/);
  if (n == null || n.length < 4) return t.push(Nr(i18)), e;
  let r = n[1], s = n[2], o = n[3];
  e.push(Ii(r, o));
  let a = r == At && o == At;
  s[0] == "<" && !a && e.push(Ii(o, r));
}
function os(i18, e) {
  switch (i18) {
    case ":enter":
      return "void => *";
    case ":leave":
      return "* => void";
    case ":increment":
      return (t, n) => parseFloat(n) > parseFloat(t);
    case ":decrement":
      return (t, n) => parseFloat(n) < parseFloat(t);
    default:
      return e.push(Ir(i18)), "* => *";
  }
}
var bt = /* @__PURE__ */ new Set(["true", "1"]), St = /* @__PURE__ */ new Set(["false", "0"]);
function Ii(i18, e) {
  let t = bt.has(i18) || St.has(i18), n = bt.has(e) || St.has(e);
  return (r, s) => {
    let o = i18 == At || i18 == r, a = e == At || e == s;
    return !o && t && typeof r == "boolean" && (o = r ? bt.has(i18) : St.has(i18)), !a && n && typeof s == "boolean" && (a = s ? bt.has(e) : St.has(e)), o && a;
  };
}
var Qi = ":self", as = new RegExp(`s*${Qi}s*,?`, "g");
function Wi(i18, e, t, n) {
  return new hn(i18).build(e, t, n);
}
var Oi = "", hn = class {
  constructor(e) {
    this._driver = e;
  }
  build(e, t, n) {
    let r = new gn(t);
    return this._resetContextStyleTimingState(r), Z(this, Ye(e), r);
  }
  _resetContextStyleTimingState(e) {
    e.currentQuerySelector = Oi, e.collectedStyles = /* @__PURE__ */ new Map(), e.collectedStyles.set(Oi, /* @__PURE__ */ new Map()), e.currentTime = 0;
  }
  visitTrigger(e, t) {
    let n = t.queryCount = 0, r = t.depCount = 0, s = [], o = [];
    return e.name.charAt(0) == "@" && t.errors.push(br()), e.definitions.forEach((a) => {
      if (this._resetContextStyleTimingState(t), a.type == E.State) {
        let l = a, c = l.name;
        c.toString().split(/\s*,\s*/).forEach((d) => {
          l.name = d, s.push(this.visitState(l, t));
        }), l.name = c;
      } else if (a.type == E.Transition) {
        let l = this.visitTransition(a, t);
        n += l.queryCount, r += l.depCount, o.push(l);
      } else t.errors.push(Sr());
    }), { type: E.Trigger, name: e.name, states: s, transitions: o, queryCount: n, depCount: r, options: null };
  }
  visitState(e, t) {
    let n = this.visitStyle(e.styles, t), r = e.options && e.options.params || null;
    if (n.containsDynamicStyles) {
      let s = /* @__PURE__ */ new Set(), o = r || {};
      n.styles.forEach((a) => {
        a instanceof Map && a.forEach((l) => {
          Gi(l).forEach((c) => {
            o.hasOwnProperty(c) || s.add(c);
          });
        });
      }), s.size && t.errors.push(Er(e.name, [...s.values()]));
    }
    return { type: E.State, name: e.name, style: n, options: r ? { params: r } : null };
  }
  visitTransition(e, t) {
    t.queryCount = 0, t.depCount = 0;
    let n = Z(this, Ye(e.animation), t), r = rs(e.expr, t.errors);
    return { type: E.Transition, matchers: r, animation: n, queryCount: t.queryCount, depCount: t.depCount, options: Ce(e.options) };
  }
  visitSequence(e, t) {
    return { type: E.Sequence, steps: e.steps.map((n) => Z(this, n, t)), options: Ce(e.options) };
  }
  visitGroup(e, t) {
    let n = t.currentTime, r = 0, s = e.steps.map((o) => {
      t.currentTime = n;
      let a = Z(this, o, t);
      return r = Math.max(r, t.currentTime), a;
    });
    return t.currentTime = r, { type: E.Group, steps: s, options: Ce(e.options) };
  }
  visitAnimate(e, t) {
    let n = ms(e.timings, t.errors);
    t.currentAnimateTimings = n;
    let r, s = e.styles ? e.styles : Jt({});
    if (s.type == E.Keyframes) r = this.visitKeyframes(s, t);
    else {
      let o = e.styles, a = false;
      if (!o) {
        a = true;
        let c = {};
        n.easing && (c.easing = n.easing), o = Jt(c);
      }
      t.currentTime += n.duration + n.delay;
      let l = this.visitStyle(o, t);
      l.isEmptyStep = a, r = l;
    }
    return t.currentAnimateTimings = null, { type: E.Animate, timings: n, style: r, options: null };
  }
  visitStyle(e, t) {
    let n = this._makeStyleAst(e, t);
    return this._validateStyleAst(n, t), n;
  }
  _makeStyleAst(e, t) {
    let n = [], r = Array.isArray(e.styles) ? e.styles : [e.styles];
    for (let a of r) typeof a == "string" ? a === ae ? n.push(a) : t.errors.push(wr(a)) : n.push(new Map(Object.entries(a)));
    let s = false, o = null;
    return n.forEach((a) => {
      if (a instanceof Map && (a.has("easing") && (o = a.get("easing"), a.delete("easing")), !s)) {
        for (let l of a.values()) if (l.toString().indexOf($i) >= 0) {
          s = true;
          break;
        }
      }
    }), { type: E.Style, styles: n, easing: o, offset: e.offset, containsDynamicStyles: s, options: null };
  }
  _validateStyleAst(e, t) {
    let n = t.currentAnimateTimings, r = t.currentTime, s = t.currentTime;
    n && s > 0 && (s -= n.duration + n.delay), e.styles.forEach((o) => {
      typeof o != "string" && o.forEach((a, l) => {
        let c = t.collectedStyles.get(t.currentQuerySelector), d = c.get(l), m = true;
        d && (s != r && s >= d.startTime && r <= d.endTime && (t.errors.push(Cr(l, d.startTime, d.endTime, s, r)), m = false), s = d.startTime), m && c.set(l, { startTime: s, endTime: r }), t.options && Jr(a, t.options, t.errors);
      });
    });
  }
  visitKeyframes(e, t) {
    let n = { type: E.Keyframes, styles: [], options: null };
    if (!t.currentAnimateTimings) return t.errors.push(Tr()), n;
    let r = 1, s = 0, o = [], a = false, l = false, c = 0, d = e.steps.map((I) => {
      let L = this._makeStyleAst(I, t), V = L.offset != null ? L.offset : ds(L.styles), H = 0;
      return V != null && (s++, H = L.offset = V), l = l || H < 0 || H > 1, a = a || H < c, c = H, o.push(H), L;
    });
    l && t.errors.push(Mr()), a && t.errors.push(Ar());
    let m = e.steps.length, S = 0;
    s > 0 && s < m ? t.errors.push(Pr()) : s == 0 && (S = r / (m - 1));
    let v = m - 1, p = t.currentTime, y = t.currentAnimateTimings, A = y.duration;
    return d.forEach((I, L) => {
      let V = S > 0 ? L == v ? 1 : S * L : o[L], H = V * A;
      t.currentTime = p + y.delay + H, y.duration = H, this._validateStyleAst(I, t), I.offset = V, n.styles.push(I);
    }), n;
  }
  visitReference(e, t) {
    return { type: E.Reference, animation: Z(this, Ye(e.animation), t), options: Ce(e.options) };
  }
  visitAnimateChild(e, t) {
    return t.depCount++, { type: E.AnimateChild, options: Ce(e.options) };
  }
  visitAnimateRef(e, t) {
    return { type: E.AnimateRef, animation: this.visitReference(e.animation, t), options: Ce(e.options) };
  }
  visitQuery(e, t) {
    let n = t.currentQuerySelector, r = e.options || {};
    t.queryCount++, t.currentQuery = e;
    let [s, o] = ls(e.selector);
    t.currentQuerySelector = n.length ? n + " " + s : s, X(t.collectedStyles, t.currentQuerySelector, /* @__PURE__ */ new Map());
    let a = Z(this, Ye(e.animation), t);
    return t.currentQuery = null, t.currentQuerySelector = n, { type: E.Query, selector: s, limit: r.limit || 0, optional: !!r.optional, includeSelf: o, animation: a, originalSelector: e.selector, options: Ce(e.options) };
  }
  visitStagger(e, t) {
    t.currentQuery || t.errors.push(kr());
    let n = e.timings === "full" ? { duration: 0, delay: 0, easing: "full" } : Tt(e.timings, t.errors, true);
    return { type: E.Stagger, animation: Z(this, Ye(e.animation), t), timings: n, options: null };
  }
};
function ls(i18) {
  let e = !!i18.split(/\s*,\s*/).find((t) => t == Qi);
  return e && (i18 = i18.replace(as, "")), i18 = i18.replace(/@\*/g, Ct).replace(/@\w+/g, (t) => Ct + "-" + t.slice(1)).replace(/:animating/g, mn), [i18, e];
}
function cs(i18) {
  return i18 ? q({}, i18) : null;
}
var gn = class {
  constructor(e) {
    this.errors = e, this.queryCount = 0, this.depCount = 0, this.currentTransition = null, this.currentQuery = null, this.currentQuerySelector = null, this.currentAnimateTimings = null, this.currentTime = 0, this.collectedStyles = /* @__PURE__ */ new Map(), this.options = null, this.unsupportedCSSPropertiesFound = /* @__PURE__ */ new Set();
  }
};
function ds(i18) {
  if (typeof i18 == "string") return null;
  let e = null;
  if (Array.isArray(i18)) i18.forEach((t) => {
    if (t instanceof Map && t.has("offset")) {
      let n = t;
      e = parseFloat(n.get("offset")), n.delete("offset");
    }
  });
  else if (i18 instanceof Map && i18.has("offset")) {
    let t = i18;
    e = parseFloat(t.get("offset")), t.delete("offset");
  }
  return e;
}
function ms(i18, e) {
  if (i18.hasOwnProperty("duration")) return i18;
  if (typeof i18 == "number") {
    let s = Tt(i18, e).duration;
    return sn(s, 0, "");
  }
  let t = i18;
  if (t.split(/\s+/).some((s) => s.charAt(0) == "{" && s.charAt(1) == "{")) {
    let s = sn(0, 0, "");
    return s.dynamic = true, s.strValue = t, s;
  }
  let r = Tt(t, e);
  return sn(r.duration, r.delay, r.easing);
}
function Ce(i18) {
  return i18 ? (i18 = q({}, i18), i18.params && (i18.params = cs(i18.params))) : i18 = {}, i18;
}
function sn(i18, e, t) {
  return { duration: i18, delay: e, easing: t };
}
function In(i18, e, t, n, r, s, o = null, a = false) {
  return { type: 1, element: i18, keyframes: e, preStyleProps: t, postStyleProps: n, duration: r, delay: s, totalTime: r + s, easing: o, subTimeline: a };
}
var Je = class {
  constructor() {
    this._map = /* @__PURE__ */ new Map();
  }
  get(e) {
    return this._map.get(e) || [];
  }
  append(e, t) {
    let n = this._map.get(e);
    n || this._map.set(e, n = []), n.push(...t);
  }
  has(e) {
    return this._map.has(e);
  }
  clear() {
    this._map.clear();
  }
}, us = 1, ps = ":enter", hs = new RegExp(ps, "g"), gs = ":leave", fs = new RegExp(gs, "g");
function Yi(i18, e, t, n, r, s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), a, l, c = []) {
  return new fn().buildKeyframes(i18, e, t, n, r, s, o, a, l, c);
}
var fn = class {
  buildKeyframes(e, t, n, r, s, o, a, l, c, d = []) {
    c = c || new Je();
    let m = new yn(e, t, c, r, s, d, []);
    m.options = l;
    let S = l.delay ? de(l.delay) : 0;
    m.currentTimeline.delayNextStep(S), m.currentTimeline.setStyles([o], null, m.errors, l), Z(this, n, m);
    let v = m.timelines.filter((p) => p.containsAnimation());
    if (v.length && a.size) {
      let p;
      for (let y = v.length - 1; y >= 0; y--) {
        let A = v[y];
        if (A.element === t) {
          p = A;
          break;
        }
      }
      p && !p.allowOnlyTimelineStyles() && p.setStyles([a], null, m.errors, l);
    }
    return v.length ? v.map((p) => p.buildKeyframes()) : [In(t, [], [], [], 0, S, "", false)];
  }
  visitTrigger(e, t) {
  }
  visitState(e, t) {
  }
  visitTransition(e, t) {
  }
  visitAnimateChild(e, t) {
    let n = t.subInstructions.get(t.element);
    if (n) {
      let r = t.createSubContext(e.options), s = t.currentTimeline.currentTime, o = this._visitSubInstructions(n, r, r.options);
      s != o && t.transformIntoNewTimeline(o);
    }
    t.previousNode = e;
  }
  visitAnimateRef(e, t) {
    let n = t.createSubContext(e.options);
    n.transformIntoNewTimeline(), this._applyAnimationRefDelays([e.options, e.animation.options], t, n), this.visitReference(e.animation, n), t.transformIntoNewTimeline(n.currentTimeline.currentTime), t.previousNode = e;
  }
  _applyAnimationRefDelays(e, t, n) {
    for (let r of e) {
      let s = r?.delay;
      if (s) {
        let o = typeof s == "number" ? s : de(Xe(s, r?.params ?? {}, t.errors));
        n.delayNextStep(o);
      }
    }
  }
  _visitSubInstructions(e, t, n) {
    let s = t.currentTimeline.currentTime, o = n.duration != null ? de(n.duration) : null, a = n.delay != null ? de(n.delay) : null;
    return o !== 0 && e.forEach((l) => {
      let c = t.appendInstructionToTimeline(l, o, a);
      s = Math.max(s, c.duration + c.delay);
    }), s;
  }
  visitReference(e, t) {
    t.updateOptions(e.options, true), Z(this, e.animation, t), t.previousNode = e;
  }
  visitSequence(e, t) {
    let n = t.subContextCount, r = t, s = e.options;
    if (s && (s.params || s.delay) && (r = t.createSubContext(s), r.transformIntoNewTimeline(), s.delay != null)) {
      r.previousNode.type == E.Style && (r.currentTimeline.snapshotCurrentStyles(), r.previousNode = Pt);
      let o = de(s.delay);
      r.delayNextStep(o);
    }
    e.steps.length && (e.steps.forEach((o) => Z(this, o, r)), r.currentTimeline.applyStylesToKeyframe(), r.subContextCount > n && r.transformIntoNewTimeline()), t.previousNode = e;
  }
  visitGroup(e, t) {
    let n = [], r = t.currentTimeline.currentTime, s = e.options && e.options.delay ? de(e.options.delay) : 0;
    e.steps.forEach((o) => {
      let a = t.createSubContext(e.options);
      s && a.delayNextStep(s), Z(this, o, a), r = Math.max(r, a.currentTimeline.currentTime), n.push(a.currentTimeline);
    }), n.forEach((o) => t.currentTimeline.mergeTimelineCollectedStyles(o)), t.transformIntoNewTimeline(r), t.previousNode = e;
  }
  _visitTiming(e, t) {
    if (e.dynamic) {
      let n = e.strValue, r = t.params ? Xe(n, t.params, t.errors) : n;
      return Tt(r, t.errors);
    } else return { duration: e.duration, delay: e.delay, easing: e.easing };
  }
  visitAnimate(e, t) {
    let n = t.currentAnimateTimings = this._visitTiming(e.timings, t), r = t.currentTimeline;
    n.delay && (t.incrementTime(n.delay), r.snapshotCurrentStyles());
    let s = e.style;
    s.type == E.Keyframes ? this.visitKeyframes(s, t) : (t.incrementTime(n.duration), this.visitStyle(s, t), r.applyStylesToKeyframe()), t.currentAnimateTimings = null, t.previousNode = e;
  }
  visitStyle(e, t) {
    let n = t.currentTimeline, r = t.currentAnimateTimings;
    !r && n.hasCurrentStyleProperties() && n.forwardFrame();
    let s = r && r.easing || e.easing;
    e.isEmptyStep ? n.applyEmptyStep(s) : n.setStyles(e.styles, s, t.errors, t.options), t.previousNode = e;
  }
  visitKeyframes(e, t) {
    let n = t.currentAnimateTimings, r = t.currentTimeline.duration, s = n.duration, a = t.createSubContext().currentTimeline;
    a.easing = n.easing, e.styles.forEach((l) => {
      let c = l.offset || 0;
      a.forwardTime(c * s), a.setStyles(l.styles, l.easing, t.errors, t.options), a.applyStylesToKeyframe();
    }), t.currentTimeline.mergeTimelineCollectedStyles(a), t.transformIntoNewTimeline(r + s), t.previousNode = e;
  }
  visitQuery(e, t) {
    let n = t.currentTimeline.currentTime, r = e.options || {}, s = r.delay ? de(r.delay) : 0;
    s && (t.previousNode.type === E.Style || n == 0 && t.currentTimeline.hasCurrentStyleProperties()) && (t.currentTimeline.snapshotCurrentStyles(), t.previousNode = Pt);
    let o = n, a = t.invokeQuery(e.selector, e.originalSelector, e.limit, e.includeSelf, !!r.optional, t.errors);
    t.currentQueryTotal = a.length;
    let l = null;
    a.forEach((c, d) => {
      t.currentQueryIndex = d;
      let m = t.createSubContext(e.options, c);
      s && m.delayNextStep(s), c === t.element && (l = m.currentTimeline), Z(this, e.animation, m), m.currentTimeline.applyStylesToKeyframe();
      let S = m.currentTimeline.currentTime;
      o = Math.max(o, S);
    }), t.currentQueryIndex = 0, t.currentQueryTotal = 0, t.transformIntoNewTimeline(o), l && (t.currentTimeline.mergeTimelineCollectedStyles(l), t.currentTimeline.snapshotCurrentStyles()), t.previousNode = e;
  }
  visitStagger(e, t) {
    let n = t.parentContext, r = t.currentTimeline, s = e.timings, o = Math.abs(s.duration), a = o * (t.currentQueryTotal - 1), l = o * t.currentQueryIndex;
    switch (s.duration < 0 ? "reverse" : s.easing) {
      case "reverse":
        l = a - l;
        break;
      case "full":
        l = n.currentStaggerTime;
        break;
    }
    let d = t.currentTimeline;
    l && d.delayNextStep(l);
    let m = d.currentTime;
    Z(this, e.animation, t), t.previousNode = e, n.currentStaggerTime = r.currentTime - m + (r.startTime - n.currentTimeline.startTime);
  }
}, Pt = {}, yn = class i {
  constructor(e, t, n, r, s, o, a, l) {
    this._driver = e, this.element = t, this.subInstructions = n, this._enterClassName = r, this._leaveClassName = s, this.errors = o, this.timelines = a, this.parentContext = null, this.currentAnimateTimings = null, this.previousNode = Pt, this.subContextCount = 0, this.options = {}, this.currentQueryIndex = 0, this.currentQueryTotal = 0, this.currentStaggerTime = 0, this.currentTimeline = l || new kt(this._driver, t, 0), a.push(this.currentTimeline);
  }
  get params() {
    return this.options.params;
  }
  updateOptions(e, t) {
    if (!e) return;
    let n = e, r = this.options;
    n.duration != null && (r.duration = de(n.duration)), n.delay != null && (r.delay = de(n.delay));
    let s = n.params;
    if (s) {
      let o = r.params;
      o || (o = this.options.params = {}), Object.keys(s).forEach((a) => {
        (!t || !o.hasOwnProperty(a)) && (o[a] = Xe(s[a], o, this.errors));
      });
    }
  }
  _copyOptions() {
    let e = {};
    if (this.options) {
      let t = this.options.params;
      if (t) {
        let n = e.params = {};
        Object.keys(t).forEach((r) => {
          n[r] = t[r];
        });
      }
    }
    return e;
  }
  createSubContext(e = null, t, n) {
    let r = t || this.element, s = new i(this._driver, r, this.subInstructions, this._enterClassName, this._leaveClassName, this.errors, this.timelines, this.currentTimeline.fork(r, n || 0));
    return s.previousNode = this.previousNode, s.currentAnimateTimings = this.currentAnimateTimings, s.options = this._copyOptions(), s.updateOptions(e), s.currentQueryIndex = this.currentQueryIndex, s.currentQueryTotal = this.currentQueryTotal, s.parentContext = this, this.subContextCount++, s;
  }
  transformIntoNewTimeline(e) {
    return this.previousNode = Pt, this.currentTimeline = this.currentTimeline.fork(this.element, e), this.timelines.push(this.currentTimeline), this.currentTimeline;
  }
  appendInstructionToTimeline(e, t, n) {
    let r = { duration: t ?? e.duration, delay: this.currentTimeline.currentTime + (n ?? 0) + e.delay, easing: "" }, s = new _n(this._driver, e.element, e.keyframes, e.preStyleProps, e.postStyleProps, r, e.stretchStartingKeyframe);
    return this.timelines.push(s), r;
  }
  incrementTime(e) {
    this.currentTimeline.forwardTime(this.currentTimeline.duration + e);
  }
  delayNextStep(e) {
    e > 0 && this.currentTimeline.delayNextStep(e);
  }
  invokeQuery(e, t, n, r, s, o) {
    let a = [];
    if (r && a.push(this.element), e.length > 0) {
      e = e.replace(hs, "." + this._enterClassName), e = e.replace(fs, "." + this._leaveClassName);
      let l = n != 1, c = this._driver.query(this.element, e, l);
      n !== 0 && (c = n < 0 ? c.slice(c.length + n, c.length) : c.slice(0, n)), a.push(...c);
    }
    return !s && a.length == 0 && o.push(xr(t)), a;
  }
}, kt = class i2 {
  constructor(e, t, n, r) {
    this._driver = e, this.element = t, this.startTime = n, this._elementTimelineStylesLookup = r, this.duration = 0, this.easing = null, this._previousKeyframe = /* @__PURE__ */ new Map(), this._currentKeyframe = /* @__PURE__ */ new Map(), this._keyframes = /* @__PURE__ */ new Map(), this._styleSummary = /* @__PURE__ */ new Map(), this._localTimelineStyles = /* @__PURE__ */ new Map(), this._pendingStyles = /* @__PURE__ */ new Map(), this._backFill = /* @__PURE__ */ new Map(), this._currentEmptyStepKeyframe = null, this._elementTimelineStylesLookup || (this._elementTimelineStylesLookup = /* @__PURE__ */ new Map()), this._globalTimelineStyles = this._elementTimelineStylesLookup.get(t), this._globalTimelineStyles || (this._globalTimelineStyles = this._localTimelineStyles, this._elementTimelineStylesLookup.set(t, this._localTimelineStyles)), this._loadKeyframe();
  }
  containsAnimation() {
    switch (this._keyframes.size) {
      case 0:
        return false;
      case 1:
        return this.hasCurrentStyleProperties();
      default:
        return true;
    }
  }
  hasCurrentStyleProperties() {
    return this._currentKeyframe.size > 0;
  }
  get currentTime() {
    return this.startTime + this.duration;
  }
  delayNextStep(e) {
    let t = this._keyframes.size === 1 && this._pendingStyles.size;
    this.duration || t ? (this.forwardTime(this.currentTime + e), t && this.snapshotCurrentStyles()) : this.startTime += e;
  }
  fork(e, t) {
    return this.applyStylesToKeyframe(), new i2(this._driver, e, t || this.currentTime, this._elementTimelineStylesLookup);
  }
  _loadKeyframe() {
    this._currentKeyframe && (this._previousKeyframe = this._currentKeyframe), this._currentKeyframe = this._keyframes.get(this.duration), this._currentKeyframe || (this._currentKeyframe = /* @__PURE__ */ new Map(), this._keyframes.set(this.duration, this._currentKeyframe));
  }
  forwardFrame() {
    this.duration += us, this._loadKeyframe();
  }
  forwardTime(e) {
    this.applyStylesToKeyframe(), this.duration = e, this._loadKeyframe();
  }
  _updateStyle(e, t) {
    this._localTimelineStyles.set(e, t), this._globalTimelineStyles.set(e, t), this._styleSummary.set(e, { time: this.currentTime, value: t });
  }
  allowOnlyTimelineStyles() {
    return this._currentEmptyStepKeyframe !== this._currentKeyframe;
  }
  applyEmptyStep(e) {
    e && this._previousKeyframe.set("easing", e);
    for (let [t, n] of this._globalTimelineStyles) this._backFill.set(t, n || ae), this._currentKeyframe.set(t, ae);
    this._currentEmptyStepKeyframe = this._currentKeyframe;
  }
  setStyles(e, t, n, r) {
    t && this._previousKeyframe.set("easing", t);
    let s = r && r.params || {}, o = ys(e, this._globalTimelineStyles);
    for (let [a, l] of o) {
      let c = Xe(l, s, n);
      this._pendingStyles.set(a, c), this._localTimelineStyles.has(a) || this._backFill.set(a, this._globalTimelineStyles.get(a) ?? ae), this._updateStyle(a, c);
    }
  }
  applyStylesToKeyframe() {
    this._pendingStyles.size != 0 && (this._pendingStyles.forEach((e, t) => {
      this._currentKeyframe.set(t, e);
    }), this._pendingStyles.clear(), this._localTimelineStyles.forEach((e, t) => {
      this._currentKeyframe.has(t) || this._currentKeyframe.set(t, e);
    }));
  }
  snapshotCurrentStyles() {
    for (let [e, t] of this._localTimelineStyles) this._pendingStyles.set(e, t), this._updateStyle(e, t);
  }
  getFinalKeyframe() {
    return this._keyframes.get(this.duration);
  }
  get properties() {
    let e = [];
    for (let t in this._currentKeyframe) e.push(t);
    return e;
  }
  mergeTimelineCollectedStyles(e) {
    e._styleSummary.forEach((t, n) => {
      let r = this._styleSummary.get(n);
      (!r || t.time > r.time) && this._updateStyle(n, t.value);
    });
  }
  buildKeyframes() {
    this.applyStylesToKeyframe();
    let e = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set(), n = this._keyframes.size === 1 && this.duration === 0, r = [];
    this._keyframes.forEach((a, l) => {
      let c = new Map([...this._backFill, ...a]);
      c.forEach((d, m) => {
        d === dt ? e.add(m) : d === ae && t.add(m);
      }), n || c.set("offset", l / this.duration), r.push(c);
    });
    let s = [...e.values()], o = [...t.values()];
    if (n) {
      let a = r[0], l = new Map(a);
      a.set("offset", 0), l.set("offset", 1), r = [a, l];
    }
    return In(this.element, r, s, o, this.duration, this.startTime, this.easing, false);
  }
}, _n = class extends kt {
  constructor(e, t, n, r, s, o, a = false) {
    super(e, t, o.delay), this.keyframes = n, this.preStyleProps = r, this.postStyleProps = s, this._stretchStartingKeyframe = a, this.timings = { duration: o.duration, delay: o.delay, easing: o.easing };
  }
  containsAnimation() {
    return this.keyframes.length > 1;
  }
  buildKeyframes() {
    let e = this.keyframes, { delay: t, duration: n, easing: r } = this.timings;
    if (this._stretchStartingKeyframe && t) {
      let s = [], o = n + t, a = t / o, l = new Map(e[0]);
      l.set("offset", 0), s.push(l);
      let c = new Map(e[0]);
      c.set("offset", Di(a)), s.push(c);
      let d = e.length - 1;
      for (let m = 1; m <= d; m++) {
        let S = new Map(e[m]), v = S.get("offset"), p = t + v * n;
        S.set("offset", Di(p / o)), s.push(S);
      }
      n = o, t = 0, r = "", e = s;
    }
    return In(this.element, e, this.preStyleProps, this.postStyleProps, n, t, r, true);
  }
};
function Di(i18, e = 3) {
  let t = Math.pow(10, e - 1);
  return Math.round(i18 * t) / t;
}
function ys(i18, e) {
  let t = /* @__PURE__ */ new Map(), n;
  return i18.forEach((r) => {
    if (r === "*") {
      n ??= e.keys();
      for (let s of n) t.set(s, ae);
    } else for (let [s, o] of r) t.set(s, o);
  }), t;
}
function Ri(i18, e, t, n, r, s, o, a, l, c, d, m, S) {
  return { type: 0, element: i18, triggerName: e, isRemovalTransition: r, fromState: t, fromStyles: s, toState: n, toStyles: o, timelines: a, queriedElements: l, preStyleProps: c, postStyleProps: d, totalTime: m, errors: S };
}
var on = {}, xt = class {
  constructor(e, t, n) {
    this._triggerName = e, this.ast = t, this._stateStyles = n;
  }
  match(e, t, n, r) {
    return _s(this.ast.matchers, e, t, n, r);
  }
  buildStyles(e, t, n) {
    let r = this._stateStyles.get("*");
    return e !== void 0 && (r = this._stateStyles.get(e?.toString()) || r), r ? r.buildStyles(t, n) : /* @__PURE__ */ new Map();
  }
  build(e, t, n, r, s, o, a, l, c, d) {
    let m = [], S = this.ast.options && this.ast.options.params || on, v = a && a.params || on, p = this.buildStyles(n, v, m), y = l && l.params || on, A = this.buildStyles(r, y, m), I = /* @__PURE__ */ new Set(), L = /* @__PURE__ */ new Map(), V = /* @__PURE__ */ new Map(), H = r === "void", ke = { params: Zi(y, S), delay: this.ast.options?.delay }, re = d ? [] : Yi(e, t, this.ast.animation, s, o, p, A, ke, c, m), $ = 0;
    return re.forEach((G) => {
      $ = Math.max(G.duration + G.delay, $);
    }), m.length ? Ri(t, this._triggerName, n, r, H, p, A, [], [], L, V, $, m) : (re.forEach((G) => {
      let ge = G.element, xe = X(L, ge, /* @__PURE__ */ new Set());
      G.preStyleProps.forEach((fe) => xe.add(fe));
      let Bn = X(V, ge, /* @__PURE__ */ new Set());
      G.postStyleProps.forEach((fe) => Bn.add(fe)), ge !== t && I.add(ge);
    }), Ri(t, this._triggerName, n, r, H, p, A, re, [...I.values()], L, V, $));
  }
};
function _s(i18, e, t, n, r) {
  return i18.some((s) => s(e, t, n, r));
}
function Zi(i18, e) {
  let t = q({}, e);
  return Object.entries(i18).forEach(([n, r]) => {
    r != null && (t[n] = r);
  }), t;
}
var vn = class {
  constructor(e, t, n) {
    this.styles = e, this.defaultParams = t, this.normalizer = n;
  }
  buildStyles(e, t) {
    let n = /* @__PURE__ */ new Map(), r = Zi(e, this.defaultParams);
    return this.styles.styles.forEach((s) => {
      typeof s != "string" && s.forEach((o, a) => {
        o && (o = Xe(o, r, t));
        let l = this.normalizer.normalizePropertyName(a, t);
        o = this.normalizer.normalizeStyleValue(a, l, o, t), n.set(a, o);
      });
    }), n;
  }
};
function vs(i18, e, t) {
  return new bn(i18, e, t);
}
var bn = class {
  constructor(e, t, n) {
    this.name = e, this.ast = t, this._normalizer = n, this.transitionFactories = [], this.states = /* @__PURE__ */ new Map(), t.states.forEach((r) => {
      let s = r.options && r.options.params || {};
      this.states.set(r.name, new vn(r.style, s, n));
    }), Li(this.states, "true", "1"), Li(this.states, "false", "0"), t.transitions.forEach((r) => {
      this.transitionFactories.push(new xt(e, r, this.states));
    }), this.fallbackTransition = bs(e, this.states, this._normalizer);
  }
  get containsQueries() {
    return this.ast.queryCount > 0;
  }
  matchTransition(e, t, n, r) {
    return this.transitionFactories.find((o) => o.match(e, t, n, r)) || null;
  }
  matchStyles(e, t, n) {
    return this.fallbackTransition.buildStyles(e, t, n);
  }
};
function bs(i18, e, t) {
  let n = [(o, a) => true], r = { type: E.Sequence, steps: [], options: null }, s = { type: E.Transition, animation: r, matchers: n, options: null, queryCount: 0, depCount: 0 };
  return new xt(i18, s, e);
}
function Li(i18, e, t) {
  i18.has(e) ? i18.has(t) || i18.set(t, i18.get(e)) : i18.has(t) && i18.set(e, i18.get(t));
}
var Ss = new Je(), Sn = class {
  constructor(e, t, n) {
    this.bodyNode = e, this._driver = t, this._normalizer = n, this._animations = /* @__PURE__ */ new Map(), this._playersById = /* @__PURE__ */ new Map(), this.players = [];
  }
  register(e, t) {
    let n = [], r = [], s = Wi(this._driver, t, n, r);
    if (n.length) throw Rr(n);
    r.length && void 0, this._animations.set(e, s);
  }
  _buildPlayer(e, t, n) {
    let r = e.element, s = qi(this._normalizer, e.keyframes, t, n);
    return this._driver.animate(r, s, e.duration, e.delay, e.easing, [], true);
  }
  create(e, t, n = {}) {
    let r = [], s = this._animations.get(e), o, a = /* @__PURE__ */ new Map();
    if (s ? (o = Yi(this._driver, t, s, Ki, dn, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), n, Ss, r), o.forEach((d) => {
      let m = X(a, d.element, /* @__PURE__ */ new Map());
      d.postStyleProps.forEach((S) => m.set(S, null));
    })) : (r.push(Lr()), o = []), r.length) throw Fr(r);
    a.forEach((d, m) => {
      d.forEach((S, v) => {
        d.set(v, this._driver.computeStyle(m, v, ae));
      });
    });
    let l = o.map((d) => {
      let m = a.get(d.element);
      return this._buildPlayer(d, /* @__PURE__ */ new Map(), m);
    }), c = pe(l);
    return this._playersById.set(e, c), c.onDestroy(() => this.destroy(e)), this.players.push(c), c;
  }
  destroy(e) {
    let t = this._getPlayer(e);
    t.destroy(), this._playersById.delete(e);
    let n = this.players.indexOf(t);
    n >= 0 && this.players.splice(n, 1);
  }
  _getPlayer(e) {
    let t = this._playersById.get(e);
    if (!t) throw Br(e);
    return t;
  }
  listen(e, t, n, r) {
    let s = An(t, "", "", "");
    return Mn(this._getPlayer(e), n, s, r), () => {
    };
  }
  command(e, t, n, r) {
    if (n == "register") {
      this.register(e, r[0]);
      return;
    }
    if (n == "create") {
      let o = r[0] || {};
      this.create(e, t, o);
      return;
    }
    let s = this._getPlayer(e);
    switch (n) {
      case "play":
        s.play();
        break;
      case "pause":
        s.pause();
        break;
      case "reset":
        s.reset();
        break;
      case "restart":
        s.restart();
        break;
      case "finish":
        s.finish();
        break;
      case "init":
        s.init();
        break;
      case "setPosition":
        s.setPosition(parseFloat(r[0]));
        break;
      case "destroy":
        this.destroy(e);
        break;
    }
  }
}, Fi = "ng-animate-queued", Es = ".ng-animate-queued", an = "ng-animate-disabled", ws = ".ng-animate-disabled", Cs = "ng-star-inserted", Ts = ".ng-star-inserted", Ms = [], Xi = { namespaceId: "", setForRemoval: false, setForMove: false, hasAnimation: false, removedBeforeQueried: false }, As = { namespaceId: "", setForMove: false, setForRemoval: false, hasAnimation: false, removedBeforeQueried: true }, ie = "__ng_removed", et = class {
  get params() {
    return this.options.params;
  }
  constructor(e, t = "") {
    this.namespaceId = t;
    let n = e && e.hasOwnProperty("value"), r = n ? e.value : e;
    if (this.value = ks(r), n) {
      let s = e, { value: o } = s, a = qn(s, ["value"]);
      this.options = a;
    } else this.options = {};
    this.options.params || (this.options.params = {});
  }
  absorbOptions(e) {
    let t = e.params;
    if (t) {
      let n = this.options.params;
      Object.keys(t).forEach((r) => {
        n[r] == null && (n[r] = t[r]);
      });
    }
  }
}, Ze = "void", ln = new et(Ze), En = class {
  constructor(e, t, n) {
    this.id = e, this.hostElement = t, this._engine = n, this.players = [], this._triggers = /* @__PURE__ */ new Map(), this._queue = [], this._elementListeners = /* @__PURE__ */ new Map(), this._hostClassName = "ng-tns-" + e, ee(t, this._hostClassName);
  }
  listen(e, t, n, r) {
    if (!this._triggers.has(t)) throw zr(n, t);
    if (n == null || n.length == 0) throw Hr(t);
    if (!xs(n)) throw jr(n, t);
    let s = X(this._elementListeners, e, []), o = { name: t, phase: n, callback: r };
    s.push(o);
    let a = X(this._engine.statesByElement, e, /* @__PURE__ */ new Map());
    return a.has(t) || (ee(e, vt), ee(e, vt + "-" + t), a.set(t, ln)), () => {
      this._engine.afterFlush(() => {
        let l = s.indexOf(o);
        l >= 0 && s.splice(l, 1), this._triggers.has(t) || a.delete(t);
      });
    };
  }
  register(e, t) {
    return this._triggers.has(e) ? false : (this._triggers.set(e, t), true);
  }
  _getTrigger(e) {
    let t = this._triggers.get(e);
    if (!t) throw qr(e);
    return t;
  }
  trigger(e, t, n, r = true) {
    let s = this._getTrigger(t), o = new tt(this.id, t, e), a = this._engine.statesByElement.get(e);
    a || (ee(e, vt), ee(e, vt + "-" + t), this._engine.statesByElement.set(e, a = /* @__PURE__ */ new Map()));
    let l = a.get(t), c = new et(n, this.id);
    if (!(n && n.hasOwnProperty("value")) && l && c.absorbOptions(l.options), a.set(t, c), l || (l = ln), !(c.value === Ze) && l.value === c.value) {
      if (!Os(l.params, c.params)) {
        let y = [], A = s.matchStyles(l.value, l.params, y), I = s.matchStyles(c.value, c.params, y);
        y.length ? this._engine.reportError(y) : this._engine.afterFlush(() => {
          Te(e, A), le(e, I);
        });
      }
      return;
    }
    let S = X(this._engine.playersByElement, e, []);
    S.forEach((y) => {
      y.namespaceId == this.id && y.triggerName == t && y.queued && y.destroy();
    });
    let v = s.matchTransition(l.value, c.value, e, c.params), p = false;
    if (!v) {
      if (!r) return;
      v = s.fallbackTransition, p = true;
    }
    return this._engine.totalQueuedPlayers++, this._queue.push({ element: e, triggerName: t, transition: v, fromState: l, toState: c, player: o, isFallbackTransition: p }), p || (ee(e, Fi), o.onStart(() => {
      Ue(e, Fi);
    })), o.onDone(() => {
      let y = this.players.indexOf(o);
      y >= 0 && this.players.splice(y, 1);
      let A = this._engine.playersByElement.get(e);
      if (A) {
        let I = A.indexOf(o);
        I >= 0 && A.splice(I, 1);
      }
    }), this.players.push(o), S.push(o), o;
  }
  deregister(e) {
    this._triggers.delete(e), this._engine.statesByElement.forEach((t) => t.delete(e)), this._elementListeners.forEach((t, n) => {
      this._elementListeners.set(n, t.filter((r) => r.name != e));
    });
  }
  clearElementCache(e) {
    this._engine.statesByElement.delete(e), this._elementListeners.delete(e);
    let t = this._engine.playersByElement.get(e);
    t && (t.forEach((n) => n.destroy()), this._engine.playersByElement.delete(e));
  }
  _signalRemovalForInnerTriggers(e, t) {
    let n = this._engine.driver.query(e, Ct, true);
    n.forEach((r) => {
      if (r[ie]) return;
      let s = this._engine.fetchNamespacesByElement(r);
      s.size ? s.forEach((o) => o.triggerLeaveAnimation(r, t, false, true)) : this.clearElementCache(r);
    }), this._engine.afterFlushAnimationsDone(() => n.forEach((r) => this.clearElementCache(r)));
  }
  triggerLeaveAnimation(e, t, n, r) {
    let s = this._engine.statesByElement.get(e), o = /* @__PURE__ */ new Map();
    if (s) {
      let a = [];
      if (s.forEach((l, c) => {
        if (o.set(c, l.value), this._triggers.has(c)) {
          let d = this.trigger(e, c, Ze, r);
          d && a.push(d);
        }
      }), a.length) return this._engine.markElementAsRemoved(this.id, e, true, t, o), n && pe(a).onDone(() => this._engine.processLeaveNode(e)), true;
    }
    return false;
  }
  prepareLeaveAnimationListeners(e) {
    let t = this._elementListeners.get(e), n = this._engine.statesByElement.get(e);
    if (t && n) {
      let r = /* @__PURE__ */ new Set();
      t.forEach((s) => {
        let o = s.name;
        if (r.has(o)) return;
        r.add(o);
        let l = this._triggers.get(o).fallbackTransition, c = n.get(o) || ln, d = new et(Ze), m = new tt(this.id, o, e);
        this._engine.totalQueuedPlayers++, this._queue.push({ element: e, triggerName: o, transition: l, fromState: c, toState: d, player: m, isFallbackTransition: true });
      });
    }
  }
  removeNode(e, t) {
    let n = this._engine;
    if (e.childElementCount && this._signalRemovalForInnerTriggers(e, t), this.triggerLeaveAnimation(e, t, true)) return;
    let r = false;
    if (n.totalAnimations) {
      let s = n.players.length ? n.playersByQueriedElement.get(e) : [];
      if (s && s.length) r = true;
      else {
        let o = e;
        for (; o = o.parentNode; ) if (n.statesByElement.get(o)) {
          r = true;
          break;
        }
      }
    }
    if (this.prepareLeaveAnimationListeners(e), r) n.markElementAsRemoved(this.id, e, false, t);
    else {
      let s = e[ie];
      (!s || s === Xi) && (n.afterFlush(() => this.clearElementCache(e)), n.destroyInnerAnimations(e), n._onRemovalComplete(e, t));
    }
  }
  insertNode(e, t) {
    ee(e, this._hostClassName);
  }
  drainQueuedTransitions(e) {
    let t = [];
    return this._queue.forEach((n) => {
      let r = n.player;
      if (r.destroyed) return;
      let s = n.element, o = this._elementListeners.get(s);
      o && o.forEach((a) => {
        if (a.name == n.triggerName) {
          let l = An(s, n.triggerName, n.fromState.value, n.toState.value);
          l._data = e, Mn(n.player, a.phase, l, a.callback);
        }
      }), r.markedForDestroy ? this._engine.afterFlush(() => {
        r.destroy();
      }) : t.push(n);
    }), this._queue = [], t.sort((n, r) => {
      let s = n.transition.ast.depCount, o = r.transition.ast.depCount;
      return s == 0 || o == 0 ? s - o : this._engine.driver.containsElement(n.element, r.element) ? 1 : -1;
    });
  }
  destroy(e) {
    this.players.forEach((t) => t.destroy()), this._signalRemovalForInnerTriggers(this.hostElement, e);
  }
}, wn = class {
  _onRemovalComplete(e, t) {
    this.onRemovalComplete(e, t);
  }
  constructor(e, t, n) {
    this.bodyNode = e, this.driver = t, this._normalizer = n, this.players = [], this.newHostElements = /* @__PURE__ */ new Map(), this.playersByElement = /* @__PURE__ */ new Map(), this.playersByQueriedElement = /* @__PURE__ */ new Map(), this.statesByElement = /* @__PURE__ */ new Map(), this.disabledNodes = /* @__PURE__ */ new Set(), this.totalAnimations = 0, this.totalQueuedPlayers = 0, this._namespaceLookup = {}, this._namespaceList = [], this._flushFns = [], this._whenQuietFns = [], this.namespacesByHostElement = /* @__PURE__ */ new Map(), this.collectedEnterElements = [], this.collectedLeaveElements = [], this.onRemovalComplete = (r, s) => {
    };
  }
  get queuedPlayers() {
    let e = [];
    return this._namespaceList.forEach((t) => {
      t.players.forEach((n) => {
        n.queued && e.push(n);
      });
    }), e;
  }
  createNamespace(e, t) {
    let n = new En(e, t, this);
    return this.bodyNode && this.driver.containsElement(this.bodyNode, t) ? this._balanceNamespaceList(n, t) : (this.newHostElements.set(t, n), this.collectEnterElement(t)), this._namespaceLookup[e] = n;
  }
  _balanceNamespaceList(e, t) {
    let n = this._namespaceList, r = this.namespacesByHostElement;
    if (n.length - 1 >= 0) {
      let o = false, a = this.driver.getParentElement(t);
      for (; a; ) {
        let l = r.get(a);
        if (l) {
          let c = n.indexOf(l);
          n.splice(c + 1, 0, e), o = true;
          break;
        }
        a = this.driver.getParentElement(a);
      }
      o || n.unshift(e);
    } else n.push(e);
    return r.set(t, e), e;
  }
  register(e, t) {
    let n = this._namespaceLookup[e];
    return n || (n = this.createNamespace(e, t)), n;
  }
  registerTrigger(e, t, n) {
    let r = this._namespaceLookup[e];
    r && r.register(t, n) && this.totalAnimations++;
  }
  destroy(e, t) {
    e && (this.afterFlush(() => {
    }), this.afterFlushAnimationsDone(() => {
      let n = this._fetchNamespace(e);
      this.namespacesByHostElement.delete(n.hostElement);
      let r = this._namespaceList.indexOf(n);
      r >= 0 && this._namespaceList.splice(r, 1), n.destroy(t), delete this._namespaceLookup[e];
    }));
  }
  _fetchNamespace(e) {
    return this._namespaceLookup[e];
  }
  fetchNamespacesByElement(e) {
    let t = /* @__PURE__ */ new Set(), n = this.statesByElement.get(e);
    if (n) {
      for (let r of n.values()) if (r.namespaceId) {
        let s = this._fetchNamespace(r.namespaceId);
        s && t.add(s);
      }
    }
    return t;
  }
  trigger(e, t, n, r) {
    if (Et(t)) {
      let s = this._fetchNamespace(e);
      if (s) return s.trigger(t, n, r), true;
    }
    return false;
  }
  insertNode(e, t, n, r) {
    if (!Et(t)) return;
    let s = t[ie];
    if (s && s.setForRemoval) {
      s.setForRemoval = false, s.setForMove = true;
      let o = this.collectedLeaveElements.indexOf(t);
      o >= 0 && this.collectedLeaveElements.splice(o, 1);
    }
    if (e) {
      let o = this._fetchNamespace(e);
      o && o.insertNode(t, n);
    }
    r && this.collectEnterElement(t);
  }
  collectEnterElement(e) {
    this.collectedEnterElements.push(e);
  }
  markElementAsDisabled(e, t) {
    t ? this.disabledNodes.has(e) || (this.disabledNodes.add(e), ee(e, an)) : this.disabledNodes.has(e) && (this.disabledNodes.delete(e), Ue(e, an));
  }
  removeNode(e, t, n) {
    if (Et(t)) {
      let r = e ? this._fetchNamespace(e) : null;
      r ? r.removeNode(t, n) : this.markElementAsRemoved(e, t, false, n);
      let s = this.namespacesByHostElement.get(t);
      s && s.id !== e && s.removeNode(t, n);
    } else this._onRemovalComplete(t, n);
  }
  markElementAsRemoved(e, t, n, r, s) {
    this.collectedLeaveElements.push(t), t[ie] = { namespaceId: e, setForRemoval: r, hasAnimation: n, removedBeforeQueried: false, previousTriggersValues: s };
  }
  listen(e, t, n, r, s) {
    return Et(t) ? this._fetchNamespace(e).listen(t, n, r, s) : () => {
    };
  }
  _buildInstruction(e, t, n, r, s) {
    return e.transition.build(this.driver, e.element, e.fromState.value, e.toState.value, n, r, e.fromState.options, e.toState.options, t, s);
  }
  destroyInnerAnimations(e) {
    let t = this.driver.query(e, Ct, true);
    t.forEach((n) => this.destroyActiveAnimationsForElement(n)), this.playersByQueriedElement.size != 0 && (t = this.driver.query(e, mn, true), t.forEach((n) => this.finishActiveQueriedAnimationOnElement(n)));
  }
  destroyActiveAnimationsForElement(e) {
    let t = this.playersByElement.get(e);
    t && t.forEach((n) => {
      n.queued ? n.markedForDestroy = true : n.destroy();
    });
  }
  finishActiveQueriedAnimationOnElement(e) {
    let t = this.playersByQueriedElement.get(e);
    t && t.forEach((n) => n.finish());
  }
  whenRenderingDone() {
    return new Promise((e) => {
      if (this.players.length) return pe(this.players).onDone(() => e());
      e();
    });
  }
  processLeaveNode(e) {
    let t = e[ie];
    if (t && t.setForRemoval) {
      if (e[ie] = Xi, t.namespaceId) {
        this.destroyInnerAnimations(e);
        let n = this._fetchNamespace(t.namespaceId);
        n && n.clearElementCache(e);
      }
      this._onRemovalComplete(e, t.setForRemoval);
    }
    e.classList?.contains(an) && this.markElementAsDisabled(e, false), this.driver.query(e, ws, true).forEach((n) => {
      this.markElementAsDisabled(n, false);
    });
  }
  flush(e = -1) {
    let t = [];
    if (this.newHostElements.size && (this.newHostElements.forEach((n, r) => this._balanceNamespaceList(n, r)), this.newHostElements.clear()), this.totalAnimations && this.collectedEnterElements.length) for (let n = 0; n < this.collectedEnterElements.length; n++) {
      let r = this.collectedEnterElements[n];
      ee(r, Cs);
    }
    if (this._namespaceList.length && (this.totalQueuedPlayers || this.collectedLeaveElements.length)) {
      let n = [];
      try {
        t = this._flushAnimations(n, e);
      } finally {
        for (let r = 0; r < n.length; r++) n[r]();
      }
    } else for (let n = 0; n < this.collectedLeaveElements.length; n++) {
      let r = this.collectedLeaveElements[n];
      this.processLeaveNode(r);
    }
    if (this.totalQueuedPlayers = 0, this.collectedEnterElements.length = 0, this.collectedLeaveElements.length = 0, this._flushFns.forEach((n) => n()), this._flushFns = [], this._whenQuietFns.length) {
      let n = this._whenQuietFns;
      this._whenQuietFns = [], t.length ? pe(t).onDone(() => {
        n.forEach((r) => r());
      }) : n.forEach((r) => r());
    }
  }
  reportError(e) {
    throw Ur(e);
  }
  _flushAnimations(e, t) {
    let n = new Je(), r = [], s = /* @__PURE__ */ new Map(), o = [], a = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set();
    this.disabledNodes.forEach((u) => {
      d.add(u);
      let h = this.driver.query(u, Es, true);
      for (let g = 0; g < h.length; g++) d.add(h[g]);
    });
    let m = this.bodyNode, S = Array.from(this.statesByElement.keys()), v = Hi(S, this.collectedEnterElements), p = /* @__PURE__ */ new Map(), y = 0;
    v.forEach((u, h) => {
      let g = Ki + y++;
      p.set(h, g), u.forEach((w) => ee(w, g));
    });
    let A = [], I = /* @__PURE__ */ new Set(), L = /* @__PURE__ */ new Set();
    for (let u = 0; u < this.collectedLeaveElements.length; u++) {
      let h = this.collectedLeaveElements[u], g = h[ie];
      g && g.setForRemoval && (A.push(h), I.add(h), g.hasAnimation ? this.driver.query(h, Ts, true).forEach((w) => I.add(w)) : L.add(h));
    }
    let V = /* @__PURE__ */ new Map(), H = Hi(S, Array.from(I));
    H.forEach((u, h) => {
      let g = dn + y++;
      V.set(h, g), u.forEach((w) => ee(w, g));
    }), e.push(() => {
      v.forEach((u, h) => {
        let g = p.get(h);
        u.forEach((w) => Ue(w, g));
      }), H.forEach((u, h) => {
        let g = V.get(h);
        u.forEach((w) => Ue(w, g));
      }), A.forEach((u) => {
        this.processLeaveNode(u);
      });
    });
    let ke = [], re = [];
    for (let u = this._namespaceList.length - 1; u >= 0; u--) this._namespaceList[u].drainQueuedTransitions(t).forEach((g) => {
      let w = g.player, F = g.element;
      if (ke.push(w), this.collectedEnterElements.length) {
        let j = F[ie];
        if (j && j.setForMove) {
          if (j.previousTriggersValues && j.previousTriggersValues.has(g.triggerName)) {
            let ye = j.previousTriggersValues.get(g.triggerName), J = this.statesByElement.get(g.element);
            if (J && J.has(g.triggerName)) {
              let nt = J.get(g.triggerName);
              nt.value = ye, J.set(g.triggerName, nt);
            }
          }
          w.destroy();
          return;
        }
      }
      let se = !m || !this.driver.containsElement(m, F), Y = V.get(F), me = p.get(F), P = this._buildInstruction(g, n, me, Y, se);
      if (P.errors && P.errors.length) {
        re.push(P);
        return;
      }
      if (se) {
        w.onStart(() => Te(F, P.fromStyles)), w.onDestroy(() => le(F, P.toStyles)), r.push(w);
        return;
      }
      if (g.isFallbackTransition) {
        w.onStart(() => Te(F, P.fromStyles)), w.onDestroy(() => le(F, P.toStyles)), r.push(w);
        return;
      }
      let jn = [];
      P.timelines.forEach((j) => {
        j.stretchStartingKeyframe = true, this.disabledNodes.has(j.element) || jn.push(j);
      }), P.timelines = jn, n.append(F, P.timelines);
      let pr = { instruction: P, player: w, element: F };
      o.push(pr), P.queriedElements.forEach((j) => X(a, j, []).push(w)), P.preStyleProps.forEach((j, ye) => {
        if (j.size) {
          let J = l.get(ye);
          J || l.set(ye, J = /* @__PURE__ */ new Set()), j.forEach((nt, Qt) => J.add(Qt));
        }
      }), P.postStyleProps.forEach((j, ye) => {
        let J = c.get(ye);
        J || c.set(ye, J = /* @__PURE__ */ new Set()), j.forEach((nt, Qt) => J.add(Qt));
      });
    });
    if (re.length) {
      let u = [];
      re.forEach((h) => {
        u.push(Vr(h.triggerName, h.errors));
      }), ke.forEach((h) => h.destroy()), this.reportError(u);
    }
    let $ = /* @__PURE__ */ new Map(), G = /* @__PURE__ */ new Map();
    o.forEach((u) => {
      let h = u.element;
      n.has(h) && (G.set(h, h), this._beforeAnimationBuild(u.player.namespaceId, u.instruction, $));
    }), r.forEach((u) => {
      let h = u.element;
      this._getPreviousPlayers(h, false, u.namespaceId, u.triggerName, null).forEach((w) => {
        X($, h, []).push(w), w.destroy();
      });
    });
    let ge = A.filter((u) => ji(u, l, c)), xe = /* @__PURE__ */ new Map();
    zi(xe, this.driver, L, c, ae).forEach((u) => {
      ji(u, l, c) && ge.push(u);
    });
    let fe = /* @__PURE__ */ new Map();
    v.forEach((u, h) => {
      zi(fe, this.driver, new Set(u), l, dt);
    }), ge.forEach((u) => {
      let h = xe.get(u), g = fe.get(u);
      xe.set(u, new Map([...h?.entries() ?? [], ...g?.entries() ?? []]));
    });
    let Gt = [], zn = [], Hn = {};
    o.forEach((u) => {
      let { element: h, player: g, instruction: w } = u;
      if (n.has(h)) {
        if (d.has(h)) {
          g.onDestroy(() => le(h, w.toStyles)), g.disabled = true, g.overrideTotalTime(w.totalTime), r.push(g);
          return;
        }
        let F = Hn;
        if (G.size > 1) {
          let Y = h, me = [];
          for (; Y = Y.parentNode; ) {
            let P = G.get(Y);
            if (P) {
              F = P;
              break;
            }
            me.push(Y);
          }
          me.forEach((P) => G.set(P, F));
        }
        let se = this._buildAnimation(g.namespaceId, w, $, s, fe, xe);
        if (g.setRealPlayer(se), F === Hn) Gt.push(g);
        else {
          let Y = this.playersByElement.get(F);
          Y && Y.length && (g.parentPlayer = pe(Y)), r.push(g);
        }
      } else Te(h, w.fromStyles), g.onDestroy(() => le(h, w.toStyles)), zn.push(g), d.has(h) && r.push(g);
    }), zn.forEach((u) => {
      let h = s.get(u.element);
      if (h && h.length) {
        let g = pe(h);
        u.setRealPlayer(g);
      }
    }), r.forEach((u) => {
      u.parentPlayer ? u.syncPlayerEvents(u.parentPlayer) : u.destroy();
    });
    for (let u = 0; u < A.length; u++) {
      let h = A[u], g = h[ie];
      if (Ue(h, dn), g && g.hasAnimation) continue;
      let w = [];
      if (a.size) {
        let se = a.get(h);
        se && se.length && w.push(...se);
        let Y = this.driver.query(h, mn, true);
        for (let me = 0; me < Y.length; me++) {
          let P = a.get(Y[me]);
          P && P.length && w.push(...P);
        }
      }
      let F = w.filter((se) => !se.destroyed);
      F.length ? Ns(this, h, F) : this.processLeaveNode(h);
    }
    return A.length = 0, Gt.forEach((u) => {
      this.players.push(u), u.onDone(() => {
        u.destroy();
        let h = this.players.indexOf(u);
        this.players.splice(h, 1);
      }), u.play();
    }), Gt;
  }
  afterFlush(e) {
    this._flushFns.push(e);
  }
  afterFlushAnimationsDone(e) {
    this._whenQuietFns.push(e);
  }
  _getPreviousPlayers(e, t, n, r, s) {
    let o = [];
    if (t) {
      let a = this.playersByQueriedElement.get(e);
      a && (o = a);
    } else {
      let a = this.playersByElement.get(e);
      if (a) {
        let l = !s || s == Ze;
        a.forEach((c) => {
          c.queued || !l && c.triggerName != r || o.push(c);
        });
      }
    }
    return (n || r) && (o = o.filter((a) => !(n && n != a.namespaceId || r && r != a.triggerName))), o;
  }
  _beforeAnimationBuild(e, t, n) {
    let r = t.triggerName, s = t.element, o = t.isRemovalTransition ? void 0 : e, a = t.isRemovalTransition ? void 0 : r;
    for (let l of t.timelines) {
      let c = l.element, d = c !== s, m = X(n, c, []);
      this._getPreviousPlayers(c, d, o, a, t.toState).forEach((v) => {
        let p = v.getRealPlayer();
        p.beforeDestroy && p.beforeDestroy(), v.destroy(), m.push(v);
      });
    }
    Te(s, t.fromStyles);
  }
  _buildAnimation(e, t, n, r, s, o) {
    let a = t.triggerName, l = t.element, c = [], d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), S = t.timelines.map((p) => {
      let y = p.element;
      d.add(y);
      let A = y[ie];
      if (A && A.removedBeforeQueried) return new ze(p.duration, p.delay);
      let I = y !== l, L = Is((n.get(y) || Ms).map(($) => $.getRealPlayer())).filter(($) => {
        let G = $;
        return G.element ? G.element === y : false;
      }), V = s.get(y), H = o.get(y), ke = qi(this._normalizer, p.keyframes, V, H), re = this._buildPlayer(p, ke, L);
      if (p.subTimeline && r && m.add(y), I) {
        let $ = new tt(e, a, y);
        $.setRealPlayer(re), c.push($);
      }
      return re;
    });
    c.forEach((p) => {
      X(this.playersByQueriedElement, p.element, []).push(p), p.onDone(() => Ps(this.playersByQueriedElement, p.element, p));
    }), d.forEach((p) => ee(p, Ni));
    let v = pe(S);
    return v.onDestroy(() => {
      d.forEach((p) => Ue(p, Ni)), le(l, t.toStyles);
    }), m.forEach((p) => {
      X(r, p, []).push(v);
    }), v;
  }
  _buildPlayer(e, t, n) {
    return t.length > 0 ? this.driver.animate(e.element, t, e.duration, e.delay, e.easing, n) : new ze(e.duration, e.delay);
  }
}, tt = class {
  constructor(e, t, n) {
    this.namespaceId = e, this.triggerName = t, this.element = n, this._player = new ze(), this._containsRealPlayer = false, this._queuedCallbacks = /* @__PURE__ */ new Map(), this.destroyed = false, this.parentPlayer = null, this.markedForDestroy = false, this.disabled = false, this.queued = true, this.totalTime = 0;
  }
  setRealPlayer(e) {
    this._containsRealPlayer || (this._player = e, this._queuedCallbacks.forEach((t, n) => {
      t.forEach((r) => Mn(e, n, void 0, r));
    }), this._queuedCallbacks.clear(), this._containsRealPlayer = true, this.overrideTotalTime(e.totalTime), this.queued = false);
  }
  getRealPlayer() {
    return this._player;
  }
  overrideTotalTime(e) {
    this.totalTime = e;
  }
  syncPlayerEvents(e) {
    let t = this._player;
    t.triggerCallback && e.onStart(() => t.triggerCallback("start")), e.onDone(() => this.finish()), e.onDestroy(() => this.destroy());
  }
  _queueEvent(e, t) {
    X(this._queuedCallbacks, e, []).push(t);
  }
  onDone(e) {
    this.queued && this._queueEvent("done", e), this._player.onDone(e);
  }
  onStart(e) {
    this.queued && this._queueEvent("start", e), this._player.onStart(e);
  }
  onDestroy(e) {
    this.queued && this._queueEvent("destroy", e), this._player.onDestroy(e);
  }
  init() {
    this._player.init();
  }
  hasStarted() {
    return this.queued ? false : this._player.hasStarted();
  }
  play() {
    !this.queued && this._player.play();
  }
  pause() {
    !this.queued && this._player.pause();
  }
  restart() {
    !this.queued && this._player.restart();
  }
  finish() {
    this._player.finish();
  }
  destroy() {
    this.destroyed = true, this._player.destroy();
  }
  reset() {
    !this.queued && this._player.reset();
  }
  setPosition(e) {
    this.queued || this._player.setPosition(e);
  }
  getPosition() {
    return this.queued ? 0 : this._player.getPosition();
  }
  triggerCallback(e) {
    let t = this._player;
    t.triggerCallback && t.triggerCallback(e);
  }
};
function Ps(i18, e, t) {
  let n = i18.get(e);
  if (n) {
    if (n.length) {
      let r = n.indexOf(t);
      n.splice(r, 1);
    }
    n.length == 0 && i18.delete(e);
  }
  return n;
}
function ks(i18) {
  return i18 ?? null;
}
function Et(i18) {
  return i18 && i18.nodeType === 1;
}
function xs(i18) {
  return i18 == "start" || i18 == "done";
}
function Bi(i18, e) {
  let t = i18.style.display;
  return i18.style.display = e ?? "none", t;
}
function zi(i18, e, t, n, r) {
  let s = [];
  t.forEach((l) => s.push(Bi(l)));
  let o = [];
  n.forEach((l, c) => {
    let d = /* @__PURE__ */ new Map();
    l.forEach((m) => {
      let S = e.computeStyle(c, m, r);
      d.set(m, S), (!S || S.length == 0) && (c[ie] = As, o.push(c));
    }), i18.set(c, d);
  });
  let a = 0;
  return t.forEach((l) => Bi(l, s[a++])), o;
}
function Hi(i18, e) {
  let t = /* @__PURE__ */ new Map();
  if (i18.forEach((a) => t.set(a, [])), e.length == 0) return t;
  let n = 1, r = new Set(e), s = /* @__PURE__ */ new Map();
  function o(a) {
    if (!a) return n;
    let l = s.get(a);
    if (l) return l;
    let c = a.parentNode;
    return t.has(c) ? l = c : r.has(c) ? l = n : l = o(c), s.set(a, l), l;
  }
  return e.forEach((a) => {
    let l = o(a);
    l !== n && t.get(l).push(a);
  }), t;
}
function ee(i18, e) {
  i18.classList?.add(e);
}
function Ue(i18, e) {
  i18.classList?.remove(e);
}
function Ns(i18, e, t) {
  pe(t).onDone(() => i18.processLeaveNode(e));
}
function Is(i18) {
  let e = [];
  return Ji(i18, e), e;
}
function Ji(i18, e) {
  for (let t = 0; t < i18.length; t++) {
    let n = i18[t];
    n instanceof en ? Ji(n.players, e) : e.push(n);
  }
}
function Os(i18, e) {
  let t = Object.keys(i18), n = Object.keys(e);
  if (t.length != n.length) return false;
  for (let r = 0; r < t.length; r++) {
    let s = t[r];
    if (!e.hasOwnProperty(s) || i18[s] !== e[s]) return false;
  }
  return true;
}
function ji(i18, e, t) {
  let n = t.get(i18);
  if (!n) return false;
  let r = e.get(i18);
  return r ? n.forEach((s) => r.add(s)) : e.set(i18, n), t.delete(i18), true;
}
var Ve = class {
  constructor(e, t, n) {
    this._driver = t, this._normalizer = n, this._triggerCache = {}, this.onRemovalComplete = (r, s) => {
    }, this._transitionEngine = new wn(e.body, t, n), this._timelineEngine = new Sn(e.body, t, n), this._transitionEngine.onRemovalComplete = (r, s) => this.onRemovalComplete(r, s);
  }
  registerTrigger(e, t, n, r, s) {
    let o = e + "-" + r, a = this._triggerCache[o];
    if (!a) {
      let l = [], c = [], d = Wi(this._driver, s, l, c);
      if (l.length) throw Or(r, l);
      c.length && void 0, a = vs(r, d, this._normalizer), this._triggerCache[o] = a;
    }
    this._transitionEngine.registerTrigger(t, r, a);
  }
  register(e, t) {
    this._transitionEngine.register(e, t);
  }
  destroy(e, t) {
    this._transitionEngine.destroy(e, t);
  }
  onInsert(e, t, n, r) {
    this._transitionEngine.insertNode(e, t, n, r);
  }
  onRemove(e, t, n) {
    this._transitionEngine.removeNode(e, t, n);
  }
  disableAnimations(e, t) {
    this._transitionEngine.markElementAsDisabled(e, t);
  }
  process(e, t, n, r) {
    if (n.charAt(0) == "@") {
      let [s, o] = ki(n), a = r;
      this._timelineEngine.command(s, t, o, a);
    } else this._transitionEngine.trigger(e, t, n, r);
  }
  listen(e, t, n, r, s) {
    if (n.charAt(0) == "@") {
      let [o, a] = ki(n);
      return this._timelineEngine.listen(o, t, a, s);
    }
    return this._transitionEngine.listen(e, t, n, r, s);
  }
  flush(e = -1) {
    this._transitionEngine.flush(e);
  }
  get players() {
    return [...this._transitionEngine.players, ...this._timelineEngine.players];
  }
  whenRenderingDone() {
    return this._transitionEngine.whenRenderingDone();
  }
  afterFlushAnimationsDone(e) {
    this._transitionEngine.afterFlushAnimationsDone(e);
  }
};
function Ds(i18, e) {
  let t = null, n = null;
  return Array.isArray(e) && e.length ? (t = cn(e[0]), e.length > 1 && (n = cn(e[e.length - 1]))) : e instanceof Map && (t = cn(e)), t || n ? new Cn(i18, t, n) : null;
}
var Cn = class i3 {
  static {
    this.initialStylesByElement = /* @__PURE__ */ new WeakMap();
  }
  constructor(e, t, n) {
    this._element = e, this._startStyles = t, this._endStyles = n, this._state = 0;
    let r = i3.initialStylesByElement.get(e);
    r || i3.initialStylesByElement.set(e, r = /* @__PURE__ */ new Map()), this._initialStyles = r;
  }
  start() {
    this._state < 1 && (this._startStyles && le(this._element, this._startStyles, this._initialStyles), this._state = 1);
  }
  finish() {
    this.start(), this._state < 2 && (le(this._element, this._initialStyles), this._endStyles && (le(this._element, this._endStyles), this._endStyles = null), this._state = 1);
  }
  destroy() {
    this.finish(), this._state < 3 && (i3.initialStylesByElement.delete(this._element), this._startStyles && (Te(this._element, this._startStyles), this._endStyles = null), this._endStyles && (Te(this._element, this._endStyles), this._endStyles = null), le(this._element, this._initialStyles), this._state = 3);
  }
};
function cn(i18) {
  let e = null;
  return i18.forEach((t, n) => {
    Rs(n) && (e = e || /* @__PURE__ */ new Map(), e.set(n, t));
  }), e;
}
function Rs(i18) {
  return i18 === "display" || i18 === "position";
}
var Nt = class {
  constructor(e, t, n, r) {
    this.element = e, this.keyframes = t, this.options = n, this._specialStyles = r, this._onDoneFns = [], this._onStartFns = [], this._onDestroyFns = [], this._initialized = false, this._finished = false, this._started = false, this._destroyed = false, this._originalOnDoneFns = [], this._originalOnStartFns = [], this.time = 0, this.parentPlayer = null, this.currentSnapshot = /* @__PURE__ */ new Map(), this._duration = n.duration, this._delay = n.delay || 0, this.time = this._duration + this._delay;
  }
  _onFinish() {
    this._finished || (this._finished = true, this._onDoneFns.forEach((e) => e()), this._onDoneFns = []);
  }
  init() {
    this._buildPlayer(), this._preparePlayerBeforeStart();
  }
  _buildPlayer() {
    if (this._initialized) return;
    this._initialized = true;
    let e = this.keyframes;
    this.domPlayer = this._triggerWebAnimation(this.element, e, this.options), this._finalKeyframe = e.length ? e[e.length - 1] : /* @__PURE__ */ new Map();
    let t = () => this._onFinish();
    this.domPlayer.addEventListener("finish", t), this.onDestroy(() => {
      this.domPlayer.removeEventListener("finish", t);
    });
  }
  _preparePlayerBeforeStart() {
    this._delay ? this._resetDomPlayerState() : this.domPlayer.pause();
  }
  _convertKeyframesToObject(e) {
    let t = [];
    return e.forEach((n) => {
      t.push(Object.fromEntries(n));
    }), t;
  }
  _triggerWebAnimation(e, t, n) {
    return e.animate(this._convertKeyframesToObject(t), n);
  }
  onStart(e) {
    this._originalOnStartFns.push(e), this._onStartFns.push(e);
  }
  onDone(e) {
    this._originalOnDoneFns.push(e), this._onDoneFns.push(e);
  }
  onDestroy(e) {
    this._onDestroyFns.push(e);
  }
  play() {
    this._buildPlayer(), this.hasStarted() || (this._onStartFns.forEach((e) => e()), this._onStartFns = [], this._started = true, this._specialStyles && this._specialStyles.start()), this.domPlayer.play();
  }
  pause() {
    this.init(), this.domPlayer.pause();
  }
  finish() {
    this.init(), this._specialStyles && this._specialStyles.finish(), this._onFinish(), this.domPlayer.finish();
  }
  reset() {
    this._resetDomPlayerState(), this._destroyed = false, this._finished = false, this._started = false, this._onStartFns = this._originalOnStartFns, this._onDoneFns = this._originalOnDoneFns;
  }
  _resetDomPlayerState() {
    this.domPlayer && this.domPlayer.cancel();
  }
  restart() {
    this.reset(), this.play();
  }
  hasStarted() {
    return this._started;
  }
  destroy() {
    this._destroyed || (this._destroyed = true, this._resetDomPlayerState(), this._onFinish(), this._specialStyles && this._specialStyles.destroy(), this._onDestroyFns.forEach((e) => e()), this._onDestroyFns = []);
  }
  setPosition(e) {
    this.domPlayer === void 0 && this.init(), this.domPlayer.currentTime = e * this.time;
  }
  getPosition() {
    return +(this.domPlayer.currentTime ?? 0) / this.time;
  }
  get totalTime() {
    return this._delay + this._duration;
  }
  beforeDestroy() {
    let e = /* @__PURE__ */ new Map();
    this.hasStarted() && this._finalKeyframe.forEach((n, r) => {
      r !== "offset" && e.set(r, this._finished ? n : Nn(this.element, r));
    }), this.currentSnapshot = e;
  }
  triggerCallback(e) {
    let t = e === "start" ? this._onStartFns : this._onDoneFns;
    t.forEach((n) => n()), t.length = 0;
  }
}, It = class {
  validateStyleProperty(e) {
    return true;
  }
  validateAnimatableStyleProperty(e) {
    return true;
  }
  containsElement(e, t) {
    return Ui(e, t);
  }
  getParentElement(e) {
    return Pn(e);
  }
  query(e, t, n) {
    return Vi(e, t, n);
  }
  computeStyle(e, t, n) {
    return Nn(e, t);
  }
  animate(e, t, n, r, s, o = []) {
    let a = r == 0 ? "both" : "forwards", l = { duration: n, delay: r, fill: a };
    s && (l.easing = s);
    let c = /* @__PURE__ */ new Map(), d = o.filter((v) => v instanceof Nt);
    ts(n, r) && d.forEach((v) => {
      v.currentSnapshot.forEach((p, y) => c.set(y, p));
    });
    let m = Xr(t).map((v) => new Map(v));
    m = ns(e, m, c);
    let S = Ds(e, m);
    return new Nt(e, m, l, S);
  }
};
var wt = "@", er = "@.disabled", Ot = class {
  constructor(e, t, n, r) {
    this.namespaceId = e, this.delegate = t, this.engine = n, this._onDestroy = r, this.\u0275type = 0;
  }
  get data() {
    return this.delegate.data;
  }
  destroyNode(e) {
    this.delegate.destroyNode?.(e);
  }
  destroy() {
    this.engine.destroy(this.namespaceId, this.delegate), this.engine.afterFlushAnimationsDone(() => {
      queueMicrotask(() => {
        this.delegate.destroy();
      });
    }), this._onDestroy?.();
  }
  createElement(e, t) {
    return this.delegate.createElement(e, t);
  }
  createComment(e) {
    return this.delegate.createComment(e);
  }
  createText(e) {
    return this.delegate.createText(e);
  }
  appendChild(e, t) {
    this.delegate.appendChild(e, t), this.engine.onInsert(this.namespaceId, t, e, false);
  }
  insertBefore(e, t, n, r = true) {
    this.delegate.insertBefore(e, t, n), this.engine.onInsert(this.namespaceId, t, e, r);
  }
  removeChild(e, t, n) {
    this.parentNode(t) && this.engine.onRemove(this.namespaceId, t, this.delegate);
  }
  selectRootElement(e, t) {
    return this.delegate.selectRootElement(e, t);
  }
  parentNode(e) {
    return this.delegate.parentNode(e);
  }
  nextSibling(e) {
    return this.delegate.nextSibling(e);
  }
  setAttribute(e, t, n, r) {
    this.delegate.setAttribute(e, t, n, r);
  }
  removeAttribute(e, t, n) {
    this.delegate.removeAttribute(e, t, n);
  }
  addClass(e, t) {
    this.delegate.addClass(e, t);
  }
  removeClass(e, t) {
    this.delegate.removeClass(e, t);
  }
  setStyle(e, t, n, r) {
    this.delegate.setStyle(e, t, n, r);
  }
  removeStyle(e, t, n) {
    this.delegate.removeStyle(e, t, n);
  }
  setProperty(e, t, n) {
    t.charAt(0) == wt && t == er ? this.disableAnimations(e, !!n) : this.delegate.setProperty(e, t, n);
  }
  setValue(e, t) {
    this.delegate.setValue(e, t);
  }
  listen(e, t, n) {
    return this.delegate.listen(e, t, n);
  }
  disableAnimations(e, t) {
    this.engine.disableAnimations(e, t);
  }
}, Tn = class extends Ot {
  constructor(e, t, n, r, s) {
    super(t, n, r, s), this.factory = e, this.namespaceId = t;
  }
  setProperty(e, t, n) {
    t.charAt(0) == wt ? t.charAt(1) == "." && t == er ? (n = n === void 0 ? true : !!n, this.disableAnimations(e, n)) : this.engine.process(this.namespaceId, e, t.slice(1), n) : this.delegate.setProperty(e, t, n);
  }
  listen(e, t, n) {
    if (t.charAt(0) == wt) {
      let r = Ls(e), s = t.slice(1), o = "";
      return s.charAt(0) != wt && ([s, o] = Fs(s)), this.engine.listen(this.namespaceId, r, s, o, (a) => {
        let l = a._data || -1;
        this.factory.scheduleListenerCallback(l, n, a);
      });
    }
    return this.delegate.listen(e, t, n);
  }
};
function Ls(i18) {
  switch (i18) {
    case "body":
      return document.body;
    case "document":
      return document;
    case "window":
      return window;
    default:
      return i18;
  }
}
function Fs(i18) {
  let e = i18.indexOf("."), t = i18.substring(0, e), n = i18.slice(e + 1);
  return [t, n];
}
var Dt = class {
  constructor(e, t, n) {
    this.delegate = e, this.engine = t, this._zone = n, this._currentId = 0, this._microtaskId = 1, this._animationCallbacksBuffer = [], this._rendererCache = /* @__PURE__ */ new Map(), this._cdRecurDepth = 0, t.onRemovalComplete = (r, s) => {
      s?.removeChild(null, r);
    };
  }
  createRenderer(e, t) {
    let n = "", r = this.delegate.createRenderer(e, t);
    if (!e || !t?.data?.animation) {
      let c = this._rendererCache, d = c.get(r);
      if (!d) {
        let m = () => c.delete(r);
        d = new Ot(n, r, this.engine, m), c.set(r, d);
      }
      return d;
    }
    let s = t.id, o = t.id + "-" + this._currentId;
    this._currentId++, this.engine.register(o, e);
    let a = (c) => {
      Array.isArray(c) ? c.forEach(a) : this.engine.registerTrigger(s, o, e, c.name, c);
    };
    return t.data.animation.forEach(a), new Tn(this, o, r, this.engine);
  }
  begin() {
    this._cdRecurDepth++, this.delegate.begin && this.delegate.begin();
  }
  _scheduleCountTask() {
    queueMicrotask(() => {
      this._microtaskId++;
    });
  }
  scheduleListenerCallback(e, t, n) {
    if (e >= 0 && e < this._microtaskId) {
      this._zone.run(() => t(n));
      return;
    }
    let r = this._animationCallbacksBuffer;
    r.length == 0 && queueMicrotask(() => {
      this._zone.run(() => {
        r.forEach((s) => {
          let [o, a] = s;
          o(a);
        }), this._animationCallbacksBuffer = [];
      });
    }), r.push([t, n]);
  }
  end() {
    this._cdRecurDepth--, this._cdRecurDepth == 0 && this._zone.runOutsideAngular(() => {
      this._scheduleCountTask(), this.engine.flush(this._microtaskId);
    }), this.delegate.end && this.delegate.end();
  }
  whenRenderingDone() {
    return this.engine.whenRenderingDone();
  }
};
var zs = (() => {
  class i18 extends Ve {
    constructor(t, n, r) {
      super(t, n, r);
    }
    ngOnDestroy() {
      this.flush();
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || i18)(T(ei), T(Me), T(Ae));
      };
    }
    static {
      this.\u0275prov = N({ token: i18, factory: i18.\u0275fac });
    }
  }
  return i18;
})();
function Hs() {
  return new Mt();
}
function js(i18, e, t) {
  return new Dt(i18, e, t);
}
var nr = [{ provide: Ae, useFactory: Hs }, { provide: Ve, useClass: zs }, { provide: Zn, useFactory: js, deps: [si, Ve, Re] }], tr = [{ provide: Me, useFactory: () => new It() }, { provide: Zt, useValue: "BrowserAnimations" }, ...nr], qs = [{ provide: Me, useClass: kn }, { provide: Zt, useValue: "NoopAnimations" }, ...nr], ir = (() => {
  class i18 {
    static withConfig(t) {
      return { ngModule: i18, providers: t.disableAnimations ? qs : tr };
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || i18)();
      };
    }
    static {
      this.\u0275mod = De({ type: i18 });
    }
    static {
      this.\u0275inj = Ie({ providers: tr, imports: [ct] });
    }
  }
  return i18;
})();
var Rt = class i4 {
  constructor(e) {
    this.systemFeaturesStore = e;
  }
  resolve() {
    return this.systemFeaturesStore.load();
  }
  static \u0275fac = function(t) {
    return new (t || i4)(T(ce));
  };
  static \u0275prov = N({ token: i4, factory: i4.\u0275fac, providedIn: "root" });
};
var Us = [{ path: "login", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.LoginModule) }, { path: "forgot-password", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.ForgotPasswordModule) }, { path: "reset-password", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.ResetPasswordModule) }, { path: "", redirectTo: "login", pathMatch: "full" }, { path: "docs-drawer", loadComponent: () => import("./chunk-UL7MSZ4W.js").then((i18) => i18.DocsDrawerComponent) }, { path: "main", component: Si, resolve: { systemFeatures: Rt }, children: [{ path: "", redirectTo: "landing-page", pathMatch: "full" }, { path: "landing-page", loadChildren: () => import("./chunk-RCH5JZ2S.js").then((i18) => i18.LandingPageModule) }, { path: "noise-word-handling", loadChildren: () => import("./chunk-GIOZ2S4K.js").then((i18) => i18.NoiseWordHandlingModule) }, { path: "noise-management", redirectTo: "noise-word-handling", pathMatch: "full" }, { path: "noise-management/noise-dictionary-list", redirectTo: "noise-word-handling/library", pathMatch: "full" }, { path: "noise-management/noise-word-logs", redirectTo: "noise-word-handling/logs", pathMatch: "full" }, { path: "out-of-scope", loadChildren: () => import("./chunk-ZLG7SKZJ.js").then((i18) => i18.OutOfScopeQuestionsModule) }, { path: "session-drop-off", loadChildren: () => import("./chunk-JLYYJ7HM.js").then((i18) => i18.SessionDropOffModule) }, { path: "chatbot-interactions", loadChildren: () => import("./chunk-IZGXRAUH.js").then((i18) => i18.ChatbotInteractionsModule) }, { path: "reported-messages", loadChildren: () => import("./chunk-UMXBED53.js").then((i18) => i18.ReportedMessagesModule) }, { path: "user-experience", loadChildren: () => import("./chunk-77AHYWER.js").then((i18) => i18.UserExperienceModule) }, { path: "knowledge-intake", loadComponent: () => import("./chunk-W7F4XO3G.js").then((i18) => i18.KnowledgeIntakeComponent) }, { path: "chatbot-configuration/knowledge-sources", loadComponent: () => import("./chunk-VFMK4DIH.js").then((i18) => i18.KnowledgeSourcesComponent) }, { path: "avatar-configuration", loadChildren: () => import("./chunk-HA77MADR.js").then((i18) => i18.AvatarConfigurationModule) }, { path: "camera-settings", loadComponent: () => import("./chunk-2P5EXF6T.js").then((i18) => i18.CameraSettingsComponent) }, { path: "program-management", loadChildren: () => import("./chunk-UE2YE6OD.js").then((i18) => i18.ProgramManagementModule) }, { path: "learner-management", loadChildren: () => import("./chunk-H2UU6WUJ.js").then((i18) => i18.LearnerManagementModule) }, { path: "guardian-management", canActivate: [_t], data: { platformFeature: "parentPortal" }, loadChildren: () => import("./chunk-HANB74YH.js").then((i18) => i18.GuardianManagementModule) }, { path: "company-management", canActivate: [_t], data: { platformFeature: "companyPortal" }, loadChildren: () => import("./chunk-IF4QUDYQ.js").then((i18) => i18.CompanyManagementModule) }, { path: "instructor-management", loadChildren: () => import("./chunk-ZLC4ZMWF.js").then((i18) => i18.InstructorManagementModule) }, { path: "school-management", loadChildren: () => import("./chunk-TLJSKHIY.js").then((i18) => i18.SchoolManagementModule) }, { path: "academic-configuration", loadChildren: () => import("./chunk-ECNRUBEC.js").then((i18) => i18.AcademicConfigurationModule) }, { path: "system-configuration", loadChildren: () => import("./chunk-Y46RWOKM.js").then((i18) => i18.SystemConfigurationModule) }, { path: "course-management", loadChildren: () => import("./chunk-JOAVPLOG.js").then((i18) => i18.CourseManagementModule) }, { path: "students-exams", canActivate: [_t], data: { platformFeature: "assessment" }, loadChildren: () => import("./chunk-OPJ2DL63.js").then((i18) => i18.StudentsExamsModule) }, { path: "class-management", loadChildren: () => import("./chunk-E4ARTEQO.js").then((i18) => i18.ClassManagementModule) }, { path: "daily-quotes", loadComponent: () => import("./chunk-XQ2O5G2R.js").then((i18) => i18.DailyQuotesComponent) }, { path: "general-settings", loadComponent: () => import("./chunk-EK5CSUHW.js").then((i18) => i18.GeneralSettingsComponent) }, { path: "terms", redirectTo: "academic-configuration/terms", pathMatch: "full" }, { path: "faq", loadComponent: () => import("./chunk-HW24SYGM.js").then((i18) => i18.FaqsComponent) }, { path: "faq-categories", loadComponent: () => import("./chunk-VNNUDEXQ.js").then((i18) => i18.FaqCategoriesComponent) }, { path: "master-management", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.MasterManagementV2Module) }, { path: "language-settings", loadComponent: () => import("./chunk-ES336SCO.js").then((i18) => i18.LanguageSettingsComponent) }, { path: "master-management-v2", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.MasterManagementV2Module) }, { path: "user-logging", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.UserLoggingModule) }, { path: "inquiries", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.InquiriesModule) }, { path: "alerts", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.AlertsModule) }, { path: "landing-list/:moduleId", loadComponent: () => import("./chunk-ES336SCO.js").then((i18) => i18.DynamicLandingListComponent) }, { path: ":moduleId/form/:action", children: [{ path: ":id", loadComponent: () => import("./chunk-ES336SCO.js").then((i18) => i18.FormHandlingComponent) }, { path: "", loadComponent: () => import("./chunk-ES336SCO.js").then((i18) => i18.FormHandlingComponent) }] }, { path: "case-details", loadComponent: () => import("./chunk-ES336SCO.js").then((i18) => i18.CaseDetailsComponent) }, { path: "casedetails", loadComponent: () => import("./chunk-ES336SCO.js").then((i18) => i18.CaseDetailsComponent) }, { path: "tasks", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.TasksModule) }, { path: "system-reports-v2", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.SystemReportsV2Module) }, { path: "audit-trail", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.AuditTrailModule) }, { path: "user-management", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.UserManagementModule) }, { path: "configuration", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.ConfigurationModule) }, { path: "querybuilder", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.QuerybuilderModule) }, { path: "data-integration", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.DataIntegrationModule) }, { path: "smtp-configuration", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.SmtpConfigurationModule) }, { path: "security", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.SecurityModule) }, { path: "active-dir-management", loadChildren: () => import("./chunk-ES336SCO.js").then((i18) => i18.ActiveDirManagementModule) }], canActivate: [Ei] }], Lt = class i5 {
  static \u0275fac = function(t) {
    return new (t || i5)();
  };
  static \u0275mod = De({ type: i5 });
  static \u0275inj = Ie({ imports: [tn.forRoot(Us), tn] });
};
var sr = "ait-accessibility-settings", Vs = "ait-accessibility-settings-changed", On = { textSpacing: 0, dyslexiaFont: false, lineHeight: 0, bigText: 0 }, $e = class i6 {
  getSettings() {
    try {
      let e = localStorage.getItem(sr);
      return e ? this.normalizeSettings(JSON.parse(e)) : q({}, On);
    } catch {
      return q({}, On);
    }
  }
  updateSettings(e) {
    let t = this.normalizeSettings(q(q({}, this.getSettings()), e));
    return this.saveSettings(t), t;
  }
  resetSettings() {
    let e = q({}, On);
    return this.saveSettings(e), e;
  }
  applyCurrentSettings() {
    this.applySettings(this.getSettings());
  }
  saveSettings(e) {
    localStorage.setItem(sr, JSON.stringify(e)), this.applySettings(e), window.dispatchEvent(new CustomEvent(Vs));
  }
  applySettings(e) {
    let t = document.documentElement;
    t.setAttribute("data-a11y-text-spacing", String(e.textSpacing)), t.setAttribute("data-a11y-line-height", String(e.lineHeight)), t.setAttribute("data-a11y-big-text", String(e.bigText)), t.setAttribute("data-a11y-dyslexia", e.dyslexiaFont ? "on" : "off");
  }
  normalizeSettings(e) {
    return { textSpacing: this.normalizeLevel(e.textSpacing, 3), dyslexiaFont: e.dyslexiaFont === true, lineHeight: this.normalizeLevel(e.lineHeight, 2), bigText: this.normalizeLevel(e.bigText, 3) };
  }
  normalizeLevel(e, t) {
    return typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= t ? e : 0;
  }
  static \u0275fac = function(t) {
    return new (t || i6)();
  };
  static \u0275prov = N({ token: i6, factory: i6.\u0275fac, providedIn: "root" });
};
function $s(i18, e) {
  i18 & 1 && (f(0, "div", 5), O(1, "span", 6), b());
}
function Ks(i18, e) {
  i18 & 1 && (f(0, "div", 5), O(1, "i", 7), f(2, "p", 8), x(3), D(4, "aceTranslate"), b()()), i18 & 2 && (_(3), oe(R(4, 1, "No notifications yet")));
}
function Gs(i18, e) {
  if (i18 & 1 && (f(0, "small"), x(1), b()), i18 & 2) {
    let t = z().$implicit;
    _(), oe(t.createdDate);
  }
}
function Qs(i18, e) {
  if (i18 & 1 && (f(0, "div", 11), O(1, "span", 12), f(2, "div", 13)(3, "p"), x(4), b(), Q(5, Gs, 2, 1, "small", 14), b()()), i18 & 2) {
    let t = e.$implicit;
    _(4), oe(t.notificationMessage), _(), B("ngIf", t.createdDate);
  }
}
function Ws(i18, e) {
  if (i18 & 1 && (f(0, "div", 9), Q(1, Qs, 6, 2, "div", 10), b()), i18 & 2) {
    let t = z(2);
    _(), B("ngForOf", t.notifications);
  }
}
function Ys(i18, e) {
  if (i18 & 1) {
    let t = Se();
    f(0, "section", 1), U("click", function(r) {
      return te(t), ne(r.stopPropagation());
    }), f(1, "header", 2), x(2), D(3, "aceTranslate"), b(), Q(4, $s, 2, 0, "div", 3)(5, Ks, 5, 3, "div", 3)(6, Ws, 2, 1, "div", 4), b();
  }
  if (i18 & 2) {
    let t = z();
    B("ngStyle", t.dropdownStyle), _(2), W(" ", R(3, 5, "Notifications"), " "), _(2), B("ngIf", t.loading), _(), B("ngIf", !t.loading && t.notifications.length === 0), _(), B("ngIf", !t.loading && t.notifications.length > 0);
  }
}
var Ke = class i7 {
  constructor(e, t, n, r) {
    this.caseDetailsService = e;
    this.cookieService = t;
    this.sharedService = n;
    this.zone = r;
    document.addEventListener("click", this.clickHandler, true);
  }
  visible = false;
  loading = false;
  notifications = [];
  dropdownStyle = {};
  clickHandler = (e) => this.onDocumentClick(e);
  ngOnDestroy() {
    document.removeEventListener("click", this.clickHandler, true);
  }
  closeOnResize() {
    this.close();
  }
  close() {
    this.visible = false, this.loading = false;
  }
  onDocumentClick(e) {
    let t = e.target instanceof Element ? e.target : null, n = t?.closest(".topbar-notification-trigger");
    if (n) {
      if (this.getBadgeCount(n) > 0) {
        this.zone.run(() => this.close());
        return;
      }
      e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation(), this.zone.run(() => this.toggleDropdown(n));
      return;
    }
    !t?.closest(".notification-empty-dropdown") && this.visible && this.zone.run(() => this.close());
  }
  toggleDropdown(e) {
    if (this.visible && !this.loading) {
      this.close();
      return;
    }
    this.positionDropdown(e), this.visible = true, this.loading = true, this.fetchNotifications();
  }
  positionDropdown(e) {
    let t = e.getBoundingClientRect(), n = Math.min(400, window.innerWidth - 16), r = Math.max(8, Math.min(t.right - n, window.innerWidth - n - 8));
    this.dropdownStyle = { top: `${t.bottom + 8}px`, left: `${r}px`, width: `${n}px` };
  }
  fetchNotifications() {
    let e = this.getCurrentUserId();
    if (!e || !this.hasAccessToken()) {
      this.notifications = [], this.loading = false;
      return;
    }
    this.caseDetailsService.getNotifications({ enityId: null, notificationChannels: ["IN_APP"], toInAppId: [e], status: null }).pipe(it(() => this.loading = false)).subscribe({ next: (t) => {
      this.notifications = Array.isArray(t?.data) ? t.data : [];
    }, error: () => {
      this.notifications = [];
    } });
  }
  getCurrentUserId() {
    return this.sharedService.getUserIdentifier?.() || this.sharedService.userId || this.cookieService.getCookie(`${M.appVar}_identity`) || this.cookieService.getCookie("identity") || "";
  }
  hasAccessToken() {
    return !!(this.cookieService.getCookie(`${M.appVar}_accessToken`) || this.cookieService.getCookie("accessToken"));
  }
  getBadgeCount(e) {
    let t = e.querySelector(".notification-badge")?.textContent?.trim() ?? "0", n = Number.parseInt(t, 10);
    return Number.isFinite(n) ? n : 0;
  }
  static \u0275fac = function(t) {
    return new (t || i7)(k(vi), k(je), k(pt), k(Re));
  };
  static \u0275cmp = Oe({ type: i7, selectors: [["app-notification-empty-dropdown"]], hostBindings: function(t, n) {
    t & 1 && U("resize", function() {
      return n.closeOnResize();
    }, false, Wn);
  }, standalone: true, features: [rt], decls: 1, vars: 1, consts: [["class", "notification-empty-dropdown", 3, "ngStyle", "click", 4, "ngIf"], [1, "notification-empty-dropdown", 3, "click", "ngStyle"], [1, "notification-empty-dropdown__header"], ["class", "notification-empty-dropdown__body", 4, "ngIf"], ["class", "notification-empty-dropdown__list", 4, "ngIf"], [1, "notification-empty-dropdown__body"], ["aria-hidden", "true", 1, "spinner-border", "spinner-border-sm"], ["aria-hidden", "true", 1, "fa-regular", "fa-bell", "notification-empty-dropdown__icon"], [1, "notification-empty-dropdown__message"], [1, "notification-empty-dropdown__list"], ["class", "notification-empty-dropdown__item", 4, "ngFor", "ngForOf"], [1, "notification-empty-dropdown__item"], [1, "notification-empty-dropdown__item-dot"], [1, "notification-empty-dropdown__item-content"], [4, "ngIf"]], template: function(t, n) {
    t & 1 && Q(0, Ys, 7, 7, "section", 0), t & 2 && B("ngIf", n.visible);
  }, dependencies: [ot, st, Fe, ni, yt], styles: [`

.notification-empty-dropdown[_ngcontent-%COMP%] {
  position: fixed;
  z-index: 1400;
  max-height: min(28rem, 100vh - 6rem);
  overflow: hidden;
  border-radius: 1rem;
  background: #fff;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.18);
  border: 1px solid rgba(148, 163, 184, 0.2);
}
.notification-empty-dropdown__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.9rem 1rem;
  font-size: 0.95rem;
  font-weight: 700;
  color: #0f172a;
  border-bottom: 1px solid rgba(226, 232, 240, 0.9);
}
.notification-empty-dropdown__body[_ngcontent-%COMP%] {
  min-height: 8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.5rem;
  text-align: center;
}
.notification-empty-dropdown__icon[_ngcontent-%COMP%] {
  font-size: 1.5rem;
  color: #94a3b8;
}
.notification-empty-dropdown__message[_ngcontent-%COMP%] {
  margin: 0;
  color: #64748b;
  font-size: 0.92rem;
}
.notification-empty-dropdown__list[_ngcontent-%COMP%] {
  max-height: min(24rem, 100vh - 10rem);
  overflow: auto;
}
.notification-empty-dropdown__item[_ngcontent-%COMP%] {
  display: flex;
  gap: 0.75rem;
  padding: 0.9rem 1rem;
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
}
.notification-empty-dropdown__item[_ngcontent-%COMP%]:last-child {
  border-bottom: 0;
}
.notification-empty-dropdown__item-dot[_ngcontent-%COMP%] {
  width: 0.6rem;
  height: 0.6rem;
  margin-top: 0.35rem;
  flex: 0 0 0.6rem;
  border-radius: 999px;
  background: #3b82f6;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.12);
}
.notification-empty-dropdown__item-content[_ngcontent-%COMP%] {
  min-width: 0;
}
.notification-empty-dropdown__item-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
  color: #0f172a;
  font-size: 0.9rem;
  line-height: 1.45;
  word-break: break-word;
}
.notification-empty-dropdown__item-content[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {
  display: inline-block;
  margin-top: 0.3rem;
  color: #64748b;
  font-size: 0.76rem;
}
html[dir=rtl][_nghost-%COMP%]   .notification-empty-dropdown[_ngcontent-%COMP%], html[dir=rtl]   [_nghost-%COMP%]   .notification-empty-dropdown[_ngcontent-%COMP%] {
  direction: rtl;
}`] });
};
function Xs(i18, e) {
  if (i18 & 1) {
    let t = Se();
    f(0, "button", 11), U("click", function() {
      let r = te(t).$implicit, s = z();
      return ne(s.setActiveTab(r.id));
    }), x(1), D(2, "aceTranslate"), b();
  }
  if (i18 & 2) {
    let t = e.$implicit, n = z();
    Le("settings-modal__tab--active", n.activeTab === t.id), _(), W(" ", R(2, 3, t.label), " ");
  }
}
function Js(i18, e) {
  if (i18 & 1 && O(0, "span", 33), i18 & 2) {
    let t = e.index, n = z(2);
    Le("settings-accessibility__progress-dot--filled", t <= n.accessibilitySettings.textSpacing);
  }
}
function eo(i18, e) {
  if (i18 & 1 && O(0, "span", 33), i18 & 2) {
    let t = e.index, n = z(2);
    Le("settings-accessibility__progress-dot--filled", t <= n.accessibilitySettings.bigText);
  }
}
function to(i18, e) {
  if (i18 & 1 && O(0, "span", 33), i18 & 2) {
    let t = e.index, n = z(2);
    Le("settings-accessibility__progress-dot--filled", t <= n.accessibilitySettings.lineHeight);
  }
}
function no(i18, e) {
  if (i18 & 1) {
    let t = Se();
    f(0, "div", 12)(1, "p", 13), x(2), D(3, "aceTranslate"), b(), f(4, "div", 14)(5, "button", 15), U("click", function() {
      te(t);
      let r = z();
      return ne(r.cycleAccessibilityLevel("textSpacing", r.textSpacingLevelCount));
    }), f(6, "div", 16)(7, "span", 17), O(8, "i", 18), b(), f(9, "span", 19), x(10), D(11, "aceTranslate"), b()(), f(12, "div", 20), x(13), D(14, "aceTranslate"), b(), f(15, "div", 21)(16, "span", 22), x(17), b(), f(18, "div", 23), Q(19, Js, 1, 2, "span", 24), b()()(), f(20, "button", 15), U("click", function() {
      te(t);
      let r = z();
      return ne(r.cycleAccessibilityLevel("bigText", r.bigTextLevelCount));
    }), f(21, "div", 16)(22, "span", 17), O(23, "i", 25), b(), f(24, "span", 19), x(25), D(26, "aceTranslate"), b()(), f(27, "div", 20), x(28), D(29, "aceTranslate"), b(), f(30, "div", 21)(31, "span", 22), x(32), b(), f(33, "div", 23), Q(34, eo, 1, 2, "span", 24), b()()(), f(35, "button", 15), U("click", function() {
      te(t);
      let r = z();
      return ne(r.cycleAccessibilityLevel("lineHeight", r.lineHeightLevelCount));
    }), f(36, "div", 16)(37, "span", 17), O(38, "i", 26), b(), f(39, "span", 19), x(40), D(41, "aceTranslate"), b()(), f(42, "div", 20), x(43), D(44, "aceTranslate"), b(), f(45, "div", 21)(46, "span", 22), x(47), b(), f(48, "div", 23), Q(49, to, 1, 2, "span", 24), b()()(), f(50, "button", 15), U("click", function() {
      te(t);
      let r = z();
      return ne(r.toggleDyslexiaFont());
    }), f(51, "div", 16)(52, "span", 17), O(53, "i", 27), b(), f(54, "span", 19), x(55), D(56, "aceTranslate"), b()(), f(57, "div", 20), x(58), D(59, "aceTranslate"), b(), f(60, "div", 21)(61, "span", 22), x(62), D(63, "aceTranslate"), b(), f(64, "span", 28), O(65, "span", 29), b()()()(), f(66, "div", 30)(67, "button", 31), U("click", function() {
      te(t);
      let r = z();
      return ne(r.resetAccessibility());
    }), O(68, "i", 32), x(69), D(70, "aceTranslate"), b()()();
  }
  if (i18 & 2) {
    let t = z();
    _(2), W(" ", R(3, 23, "Fine-tune reading comfort across the admin portal."), " "), _(8), oe(R(11, 25, "Text Spacing")), _(2), be("data-a11y-preview-text-spacing", t.accessibilitySettings.textSpacing), _(), W(" ", R(14, 27, "Reading sample text"), " "), _(4), W(" ", t.getAccessibilityLevelLabel(t.accessibilitySettings.textSpacing, t.textSpacingLevelCount), " "), _(2), B("ngForOf", t.textSpacingProgress), _(6), oe(R(26, 29, "Bigger Text")), _(2), be("data-a11y-preview-big-text", t.accessibilitySettings.bigText), _(), W(" ", R(29, 31, "Reading sample text"), " "), _(4), W(" ", t.getAccessibilityLevelLabel(t.accessibilitySettings.bigText, t.bigTextLevelCount), " "), _(2), B("ngForOf", t.bigTextProgress), _(6), oe(R(41, 33, "Line Height")), _(2), be("data-a11y-preview-line-height", t.accessibilitySettings.lineHeight), _(), W(" ", R(44, 35, "Comfortable line spacing makes longer paragraphs easier to read."), " "), _(4), W(" ", t.getAccessibilityLevelLabel(t.accessibilitySettings.lineHeight, t.lineHeightLevelCount), " "), _(2), B("ngForOf", t.lineHeightProgress), _(6), oe(R(56, 37, "Dyslexia Font")), _(2), be("data-a11y-preview-dyslexia", t.accessibilitySettings.dyslexiaFont ? "on" : "off"), _(), W(" ", R(59, 39, "An accessible typeface designed for clearer reading."), " "), _(4), W(" ", R(63, 41, t.accessibilitySettings.dyslexiaFont ? "On" : "Off"), " "), _(2), Le("settings-accessibility__toggle--on", t.accessibilitySettings.dyslexiaFont), _(5), W(" ", R(70, 43, "Reset"), " ");
  }
}
var Ge = class i8 {
  constructor(e, t, n) {
    this.translationService = e;
    this.accessibilitySettingsService = t;
    this.location = n;
  }
  closeMode = "back";
  closed = new Qn();
  textSpacingLevelCount = 4;
  bigTextLevelCount = 4;
  lineHeightLevelCount = 3;
  textSpacingProgress = Array.from({ length: this.textSpacingLevelCount });
  bigTextProgress = Array.from({ length: this.bigTextLevelCount });
  lineHeightProgress = Array.from({ length: this.lineHeightLevelCount });
  tabs = [{ id: "accessibility", label: "Accessibility" }];
  activeTab = "accessibility";
  accessibilitySettings = { textSpacing: 0, dyslexiaFont: false, lineHeight: 0, bigText: 0 };
  ngOnInit() {
    document.body.style.overflow = "hidden", this.accessibilitySettings = this.accessibilitySettingsService.getSettings();
  }
  ngOnDestroy() {
    document.body.style.overflow = "";
  }
  closeSettings() {
    this.closed.emit(), this.closeMode === "back" && this.location.back();
  }
  setActiveTab(e) {
    this.activeTab = e;
  }
  cycleAccessibilityLevel(e, t) {
    let r = (this.accessibilitySettings[e] + 1) % t;
    this.accessibilitySettings = this.accessibilitySettingsService.updateSettings({ [e]: r });
  }
  toggleDyslexiaFont() {
    this.accessibilitySettings = this.accessibilitySettingsService.updateSettings({ dyslexiaFont: !this.accessibilitySettings.dyslexiaFont });
  }
  resetAccessibility() {
    this.accessibilitySettings = this.accessibilitySettingsService.resetSettings();
  }
  getAccessibilityLevelLabel(e, t) {
    return `${this.translationService.translate("Level")} ${e + 1}/${t}`;
  }
  static \u0275fac = function(t) {
    return new (t || i8)(k(qe), k($e), k(ti));
  };
  static \u0275cmp = Oe({ type: i8, selectors: [["app-settings"]], hostBindings: function(t, n) {
    t & 1 && U("keydown.escape", function() {
      return n.closeSettings();
    }, false, Yn);
  }, inputs: { closeMode: "closeMode" }, outputs: { closed: "closed" }, standalone: true, features: [rt], decls: 15, vars: 11, consts: [[1, "settings-modal__overlay", 3, "click"], [1, "settings-modal", 3, "click"], [1, "settings-modal__header"], [1, "settings-modal__title"], ["type", "button", 1, "settings-modal__close", 3, "click"], ["aria-hidden", "true", 1, "mdi", "mdi-close"], [1, "settings-modal__body"], [1, "settings-modal__sidebar"], ["type", "button", "class", "settings-modal__tab", 3, "settings-modal__tab--active", "click", 4, "ngFor", "ngForOf"], [1, "settings-modal__content"], ["class", "settings-accessibility", 4, "ngIf"], ["type", "button", 1, "settings-modal__tab", 3, "click"], [1, "settings-accessibility"], [1, "settings-accessibility__subtitle"], [1, "settings-accessibility__grid"], ["type", "button", 1, "settings-accessibility__card", 3, "click"], [1, "settings-accessibility__card-header"], [1, "settings-accessibility__card-icon"], ["aria-hidden", "true", 1, "mdi", "mdi-format-letter-spacing"], [1, "settings-accessibility__card-label"], [1, "settings-accessibility__preview"], [1, "settings-accessibility__card-footer"], [1, "settings-accessibility__card-meta"], [1, "settings-accessibility__progress"], ["class", "settings-accessibility__progress-dot", 3, "settings-accessibility__progress-dot--filled", 4, "ngFor", "ngForOf"], ["aria-hidden", "true", 1, "mdi", "mdi-format-size"], ["aria-hidden", "true", 1, "mdi", "mdi-format-line-spacing"], ["aria-hidden", "true", 1, "mdi", "mdi-book-open-variant"], [1, "settings-accessibility__toggle"], [1, "settings-accessibility__toggle-knob"], [1, "settings-accessibility__footer"], ["type", "button", 1, "settings-accessibility__reset", 3, "click"], ["aria-hidden", "true", 1, "mdi", "mdi-restore"], [1, "settings-accessibility__progress-dot"]], template: function(t, n) {
    t & 1 && (f(0, "div", 0), U("click", function() {
      return n.closeSettings();
    }), f(1, "section", 1), U("click", function(s) {
      return s.stopPropagation();
    }), f(2, "div", 2)(3, "h2", 3), x(4), D(5, "aceTranslate"), b(), f(6, "button", 4), D(7, "aceTranslate"), U("click", function() {
      return n.closeSettings();
    }), O(8, "i", 5), b()(), f(9, "div", 6)(10, "nav", 7), D(11, "aceTranslate"), Q(12, Xs, 3, 5, "button", 8), b(), f(13, "div", 9), Q(14, no, 71, 45, "div", 10), b()()()()), t & 2 && (_(4), oe(R(5, 5, "Settings")), _(2), be("aria-label", R(7, 7, "Close")), _(4), be("aria-label", R(11, 9, "Settings")), _(2), B("ngForOf", n.tabs), _(2), B("ngIf", n.activeTab === "accessibility"));
  }, dependencies: [ot, st, Fe, yt], styles: [`

[_nghost-%COMP%] {
  display: block;
  color: var(--bs-body-color, #1f2937);
}
.settings-modal__overlay[_ngcontent-%COMP%] {
  position: fixed;
  inset: 70px 0 0;
  z-index: 1090;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 16px;
  background: rgba(18, 23, 38, 0.35);
}
.settings-modal[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  width: min(780px, 92vw);
  max-height: calc(100dvh - 94px);
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border-radius: 14px;
  background: var(--bs-card-bg, #fff);
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.2);
}
.settings-modal__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-width: 0;
  padding: 14px 18px;
  border-bottom: 1px solid var(--bs-border-color, #eee);
}
.settings-modal__title[_ngcontent-%COMP%] {
  margin: 0;
  min-width: 0;
  color: var(--bs-heading-color, #111827);
  font-size: 18px;
  font-weight: 700;
  overflow-wrap: anywhere;
}
.settings-modal__close[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 8px;
  color: var(--bs-secondary-color, #6b7280);
  background: transparent;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.settings-modal__close[_ngcontent-%COMP%]:hover {
  color: var(--bs-heading-color, #111827);
  background: var(--bs-tertiary-bg, #f3f4f6);
}
.settings-modal__body[_ngcontent-%COMP%] {
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.settings-modal__sidebar[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 158px;
  min-width: 0;
  padding-top: 8px;
  border-inline-end: 1px solid var(--bs-border-color, #eee);
}
.settings-modal__tab[_ngcontent-%COMP%] {
  border: 0;
  padding: 12px 16px;
  color: var(--bs-secondary-color, #4b5563);
  background: transparent;
  cursor: pointer;
  font-size: 14px;
  text-align: start;
  transition: background-color 0.15s ease, color 0.15s ease;
  overflow-wrap: anywhere;
}
.settings-modal__tab[_ngcontent-%COMP%]:hover {
  background: var(--bs-tertiary-bg, #f9fafb);
}
.settings-modal__tab--active[_ngcontent-%COMP%] {
  border-inline-start: 3px solid var(--default-color, #3333ff);
  color: var(--default-color, #3333ff);
  background: rgba(51, 51, 255, 0.06);
  font-weight: 600;
}
.settings-modal__content[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  padding: 18px 22px;
}
.settings-modal__loading[_ngcontent-%COMP%], 
.settings-modal__error-state[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  gap: 16px;
  color: var(--bs-secondary-color, #6b7280);
  text-align: center;
}
.settings-modal__spinner[_ngcontent-%COMP%] {
  width: 36px;
  height: 36px;
  border: 3px solid var(--bs-tertiary-bg, #e5e7eb);
  border-top-color: var(--default-color, #3333ff);
  border-radius: 50%;
  animation: _ngcontent-%COMP%_settings-spin 0.7s linear infinite;
}
@keyframes _ngcontent-%COMP%_settings-spin {
  to {
    transform: rotate(360deg);
  }
}
.settings-modal__footer[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 16px;
  min-width: 0;
  padding: 12px 18px;
  border-top: 1px solid var(--bs-border-color, #eee);
}
.settings-general[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}
.settings-field[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin: 0;
  color: var(--bs-heading-color, #0f172a);
  font-size: 14px;
  font-weight: 600;
}
.settings-field[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%] {
  min-height: 42px;
  border-radius: 8px;
  border-color: var(--bs-border-color, #cfd6df);
  color: var(--bs-body-color, #334155);
  background-color: var(--bs-body-bg, #fff);
}
.settings-field[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%]:focus {
  border-color: var(--default-color, #3333ff);
  box-shadow: 0 0 0 0.18rem rgba(51, 51, 255, 0.16);
}
.settings-field[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%]:disabled {
  cursor: not-allowed;
  color: var(--bs-secondary-color, #64748b);
  background-color: var(--bs-tertiary-bg, #f8fafc);
}
.settings-accessibility[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}
.settings-accessibility__subtitle[_ngcontent-%COMP%] {
  margin: 0 0 4px;
  color: var(--bs-secondary-color, #64748b);
  font-size: 14px;
  overflow-wrap: anywhere;
}
.settings-accessibility__grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  min-width: 0;
}
.settings-accessibility__card[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding: 16px;
  border: 1px solid var(--bs-border-color, #e5e7eb);
  border-radius: 8px;
  color: inherit;
  background: var(--bs-card-bg, #fff);
  cursor: pointer;
  font-family: inherit;
  text-align: start;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    color 0.2s ease;
}
.settings-accessibility__card[_ngcontent-%COMP%]:hover {
  border-color: var(--default-color, #3333ff);
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
}
.settings-accessibility__card[_ngcontent-%COMP%]:hover   .settings-accessibility__card-label[_ngcontent-%COMP%] {
  color: var(--default-color, #3333ff);
}
.settings-accessibility__card-header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.settings-accessibility__card-icon[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  color: var(--default-color, #3333ff);
  background: rgba(51, 51, 255, 0.08);
}
.settings-accessibility__card-label[_ngcontent-%COMP%] {
  color: var(--bs-heading-color, #111827);
  font-size: 14px;
  font-weight: 600;
  transition: color 0.2s ease;
  overflow-wrap: anywhere;
}
.settings-accessibility__preview[_ngcontent-%COMP%] {
  min-height: 56px;
  color: var(--bs-body-color, #374151);
  font-size: 14px;
  transition: all 0.2s ease;
  overflow-wrap: anywhere;
}
.settings-accessibility__card-footer[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
}
.settings-accessibility__card-meta[_ngcontent-%COMP%] {
  color: var(--bs-secondary-color, #9ca3af);
  font-size: 12px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.settings-accessibility__toggle[_ngcontent-%COMP%] {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  width: 44px;
  height: 24px;
  border-radius: 9999px;
  background: var(--bs-tertiary-bg, #e5e7eb);
  transition: background-color 0.2s ease;
}
.settings-accessibility__toggle--on[_ngcontent-%COMP%] {
  background: var(--default-color, #3333ff);
}
.settings-accessibility__toggle-knob[_ngcontent-%COMP%] {
  position: absolute;
  top: 2px;
  inset-inline-start: 2px;
  width: 20px;
  height: 20px;
  border-radius: 9999px;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
  transition: transform 0.2s ease;
}
.settings-accessibility__toggle--on[_ngcontent-%COMP%]   .settings-accessibility__toggle-knob[_ngcontent-%COMP%] {
  transform: translateX(20px);
}
[dir=rtl][_ngcontent-%COMP%]   .settings-accessibility__toggle--on[_ngcontent-%COMP%]   .settings-accessibility__toggle-knob[_ngcontent-%COMP%] {
  transform: translateX(-20px);
}
.settings-accessibility__progress[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 6px;
}
.settings-accessibility__progress-dot[_ngcontent-%COMP%] {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background: var(--bs-tertiary-bg, #e5e7eb);
  transition: all 0.2s ease;
}
.settings-accessibility__progress-dot--filled[_ngcontent-%COMP%] {
  width: 20px;
  background: var(--default-color, #3333ff);
}
.settings-accessibility__footer[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  padding-top: 16px;
  border-top: 1px solid var(--bs-border-color, #f3f4f6);
}
.settings-accessibility__reset[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 0;
  border-radius: 8px;
  padding: 8px 12px;
  color: var(--bs-secondary-color, #4b5563);
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s ease, background-color 0.2s ease;
}
.settings-accessibility__reset[_ngcontent-%COMP%]:hover {
  color: var(--default-color, #3333ff);
  background: rgba(51, 51, 255, 0.06);
}
@media (max-width: 760px) {
  .settings-modal__overlay[_ngcontent-%COMP%] {
    padding: 12px;
  }
  .settings-modal[_ngcontent-%COMP%] {
    width: 100%;
    max-height: calc(100dvh - 85px);
  }
  .settings-modal__body[_ngcontent-%COMP%] {
    flex-direction: column;
  }
  .settings-modal__sidebar[_ngcontent-%COMP%] {
    flex-direction: row;
    width: 100%;
    padding: 8px;
    overflow-x: auto;
    border-inline-end: 0;
    border-bottom: 1px solid var(--bs-border-color, #eee);
    -webkit-overflow-scrolling: touch;
  }
  .settings-modal__tab[_ngcontent-%COMP%] {
    flex: 0 0 auto;
    border-radius: 8px;
    padding: 10px 14px;
    white-space: nowrap;
  }
  .settings-modal__tab--active[_ngcontent-%COMP%] {
    border-inline-start: 0;
    background: rgba(51, 51, 255, 0.08);
  }
  .settings-modal__content[_ngcontent-%COMP%] {
    padding: 16px;
  }
  .settings-modal__footer[_ngcontent-%COMP%] {
    padding: 14px 16px;
  }
}
@media (max-width: 620px) {
  .settings-accessibility__grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .settings-accessibility__card-footer[_ngcontent-%COMP%] {
    align-items: flex-start;
    flex-direction: column;
  }
}`] });
};
function ro(i18, e) {
  if (i18 & 1) {
    let t = Se();
    f(0, "app-settings", 3), U("closed", function() {
      te(t);
      let r = z();
      return ne(r.closeSettingsModal());
    }), b();
  }
}
function so(i18, e) {
  i18 & 1 && (f(0, "div", 4), O(1, "div", 5), b());
}
var Bt = class i9 {
  constructor(e, t, n, r, s, o, a, l, c) {
    this.renderer = e;
    this.translationService = t;
    this.ngxTranslateService = n;
    this.sharedService = r;
    this.router = s;
    this.appLanguageService = o;
    this.systemFeaturesStore = a;
    this.pageRefreshService = l;
    this.accessibilitySettingsService = c;
    let d = this.sharedService.setCurrentMenuContext.bind(this.sharedService);
    this.sharedService.setCurrentMenuContext = (m, S = "") => {
      d(m, S), this.pageRefreshService.requestRefresh(m, this.router.url);
    };
  }
  chunkReloadKey = "abg:lazy-chunk-reload";
  menu;
  title = "ABG";
  isLoading = false;
  isSettingsModalOpen = false;
  unlistenProfileIconClick;
  profileSettingsLinkAttribute = "data-admin-settings-link";
  applyLanguage(e) {
    return _e(this, null, function* () {
      yield this.translationService.init(e), this.applyBrandingTranslations(e);
    });
  }
  applyBrandingTranslations(e) {
    let t = Mi(M);
    Object.keys(t).length !== 0 && this.ngxTranslateService.setTranslation(e, t, true);
  }
  ngOnInit() {
    if (this.accessibilitySettingsService.applyCurrentSettings(), this.syncAceUserIdentity(), this.handleLazyChunkNavigationErrors(), this.router.events.pipe(Qe((n) => n instanceof ci)).subscribe((n) => _e(this, null, function* () {
      if (n.urlAfterRedirects === "/login") this.renderer.setAttribute(document.documentElement, "dir", "ltr");
      else {
        let s = localStorage.getItem("appLang") || "en";
        this.renderer.setAttribute(document.documentElement, "dir", s === "ar" ? "rtl" : "ltr"), yield this.applyLanguage(s), setTimeout(() => this.ensureProfileSettingsMenuItem(), 0);
      }
    })), this.router.url === "/login") this.renderer.setAttribute(document.documentElement, "dir", "ltr");
    else {
      let n = localStorage.getItem("appLang") || "en";
      this.renderer.setAttribute(document.documentElement, "dir", n === "ar" ? "rtl" : "ltr"), this.applyLanguage(n), setTimeout(() => this.ensureProfileSettingsMenuItem(), 0);
    }
    this.loadTheme(), this.sharedService.isLoading.subscribe((n) => this.isLoading = n);
    let t = null;
    this.appLanguageService.selectedLanguage$.subscribe((n) => {
      let r = n?.isoCode || null;
      if (r) {
        if (t === null) {
          t = r;
          return;
        }
        r !== t && (t = r, localStorage.setItem("appLang", r), location.reload());
      }
    }), this.bindProfileIconNavigation();
  }
  ngOnDestroy() {
    this.unlistenProfileIconClick?.();
  }
  openSettingsModal() {
    this.isSettingsModalOpen = true;
  }
  closeSettingsModal() {
    this.isSettingsModalOpen = false, setTimeout(() => this.ensureProfileSettingsMenuItem(), 0);
  }
  loadTheme() {
    let e = localStorage.getItem("selectedTheme"), t = e === "theme2";
    if (this.renderer.setAttribute(document.documentElement, "data-bs-theme", t ? "dark" : "light"), this.renderer.setAttribute(document.body, "data-layout-color", t ? "dark" : "light"), e == "theme1") {
      let n = getComputedStyle(document.documentElement).getPropertyValue("--primary-light"), r = getComputedStyle(document.documentElement).getPropertyValue("--primary-light-1"), s = getComputedStyle(document.documentElement).getPropertyValue("--primary-light-2"), o = getComputedStyle(document.documentElement).getPropertyValue("--white-color"), a = getComputedStyle(document.documentElement).getPropertyValue("--light-grey-color"), l = getComputedStyle(document.documentElement).getPropertyValue("--dark-red"), c = getComputedStyle(document.documentElement).getPropertyValue("--black-color");
      document.documentElement.style.setProperty("--default-color", n), document.documentElement.style.setProperty("--default-color-1", r), document.documentElement.style.setProperty("--default-color-2", s), document.documentElement.style.setProperty("--grid-icon-color", n), document.documentElement.style.setProperty("--grid-bg-color", o), document.documentElement.style.setProperty("--grid-text-color", a), document.documentElement.style.setProperty("--grid-del-icon", l), document.documentElement.style.setProperty("--grid-view-icon", n), document.documentElement.style.setProperty("--grid-edit-icon", n), document.documentElement.style.setProperty("--grid-download-icon", n), document.documentElement.style.setProperty("--grid-column-name-color", c), document.documentElement.style.setProperty("--sidebar-bg-color", o), document.documentElement.style.setProperty("--sidebar-icon-color", a), document.documentElement.style.setProperty("--sidebar-selected-icon-color", n), document.documentElement.style.setProperty("--box-bg-color", o), document.documentElement.style.setProperty("--box-text-color", c);
    } else if (e == "theme2") {
      let n = getComputedStyle(document.documentElement).getPropertyValue("--primary-dark"), r = getComputedStyle(document.documentElement).getPropertyValue("--primary-dark-1"), s = getComputedStyle(document.documentElement).getPropertyValue("--primary-dark-2"), o = getComputedStyle(document.documentElement).getPropertyValue("--white-color"), a = getComputedStyle(document.documentElement).getPropertyValue("--light-grey-color");
      document.documentElement.style.setProperty("--default-color", n), document.documentElement.style.setProperty("--default-color-1", r), document.documentElement.style.setProperty("--default-color-2", s), document.documentElement.style.setProperty("--grid-icon-color", o), document.documentElement.style.setProperty("--grid-bg-color", n), document.documentElement.style.setProperty("--grid-text-color", o), document.documentElement.style.setProperty("--grid-del-icon", o), document.documentElement.style.setProperty("--grid-view-icon", o), document.documentElement.style.setProperty("--grid-edit-icon", o), document.documentElement.style.setProperty("--grid-download-icon", o), document.documentElement.style.setProperty("--grid-column-name-color", o), document.documentElement.style.setProperty("--sidebar-bg-color", n), document.documentElement.style.setProperty("--sidebar-icon-color", a), document.documentElement.style.setProperty("--sidebar-selected-icon-color", o), document.documentElement.style.setProperty("--box-bg-color", n), document.documentElement.style.setProperty("--box-text-color", o);
    } else this.renderer.setAttribute(document.documentElement, "data-bs-theme", "light"), this.renderer.setAttribute(document.body, "data-layout-color", "light");
  }
  bindProfileIconNavigation() {
    let e = (t) => {
      this.ensureProfileSettingsMenuItem(), this.getEventElement(t.target)?.closest(`[${this.profileSettingsLinkAttribute}]`) && (t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation(), this.openSettingsModal());
    };
    document.addEventListener("click", e, true), this.unlistenProfileIconClick = () => {
      document.removeEventListener("click", e, true);
    };
  }
  ensureProfileSettingsMenuItem() {
    let e = Array.from(document.querySelectorAll(".user-menu-dropdown .profile-dropdown")), t = this.translationService.translate("Settings") || "Settings";
    e.forEach((n) => {
      let r = n.querySelector(`[${this.profileSettingsLinkAttribute}]`);
      if (r) {
        let d = r.querySelector("span");
        d && (d.textContent = t);
        return;
      }
      let s = document.createElement("button");
      s.type = "button", s.className = "dropdown-item notify-item", s.setAttribute(this.profileSettingsLinkAttribute, "true");
      let o = document.createElement("i");
      o.className = "mdi mdi-cog-outline fs-16 align-middle", o.setAttribute("aria-hidden", "true");
      let a = document.createElement("span");
      a.textContent = t, s.appendChild(o), s.appendChild(a);
      let c = n.querySelector(".fa-user, .mdi-account")?.closest(".dropdown-item")?.nextSibling ?? n.firstChild;
      n.insertBefore(s, c);
    });
  }
  getEventElement(e) {
    return e instanceof Element ? e : null;
  }
  syncAceUserIdentity() {
    let e = document.cookie.split("; ").find((t) => t.startsWith(`${M.appVar}_identity=`))?.split("=")[1] || document.cookie.split("; ").find((t) => t.startsWith("identity="))?.split("=")[1] || "";
    e && (this.sharedService.userId = decodeURIComponent(e));
  }
  handleLazyChunkNavigationErrors() {
    this.router.events.pipe(Qe((e) => e instanceof di)).subscribe((e) => {
      if (!this.isLazyChunkLoadError(e.error)) {
        sessionStorage.removeItem(this.chunkReloadKey);
        return;
      }
      sessionStorage.getItem(this.chunkReloadKey) !== "1" && (sessionStorage.setItem(this.chunkReloadKey, "1"), location.reload());
    });
  }
  isLazyChunkLoadError(e) {
    let n = (e instanceof Error ? e.message : typeof e == "string" ? e : "").toLowerCase();
    return n.includes("failed to fetch dynamically imported module") || n.includes("loading chunk") || n.includes("chunkloaderror");
  }
  static \u0275fac = function(t) {
    return new (t || i9)(k(Xn), k(qe), k(gi), k(pt), k(ue), k(bi), k(ce), k(Ai), k($e));
  };
  static \u0275cmp = Oe({ type: i9, selectors: [["app-root"]], decls: 6, vars: 3, consts: [["closeMode", "emit", 3, "closed", 4, "ngIf"], [3, "isNotificationBarVisible"], ["class", "loader-overlay", 4, "ngIf"], ["closeMode", "emit", 3, "closed"], [1, "loader-overlay"], [1, "loader"]], template: function(t, n) {
    t & 1 && (O(0, "app-loader")(1, "router-outlet"), Q(2, ro, 1, 0, "app-settings", 0), O(3, "app-notifications", 1)(4, "app-notification-empty-dropdown"), Q(5, so, 2, 0, "div", 2)), t & 2 && (_(2), B("ngIf", n.isSettingsModalOpen), _(), B("isNotificationBarVisible", false), _(2), B("ngIf", n.isLoading));
  }, dependencies: [Fe, mi, ft, ht, Ke, Ge] });
};
var zt = class i10 {
  constructor(e, t) {
    this.toastr = e;
    this.route = t;
  }
  DEFAULT_ERROR_MSG = "Something went wrong... Please try again later.";
  DEFAULT_REF_DIV_ID = "errorhandler";
  DEFAULT_ERROR_DIV_ID = "errorMsg";
  DANGER = "errorMsgDanger";
  SUCCESS = "success-msg";
  subscriptions = [];
  getErrorCode(e) {
    let t, n = "";
    try {
      t = JSON.parse(e.error.message);
    } catch {
      return n;
    }
    let r = [];
    if (t?.errorIds !== null && t.errorIds !== "") for (let s = 0; s < t.errorIds.length; s++) r.push(t.errorIds[s]);
    return r.length > 0 && (n = r[0].errorCode), n;
  }
  getMessage(e) {
    let t = [], n = [];
    if (!e?.error?.message && (e.error.status === 401 || e.error.httpStatus === "UNAUTHORIZED" || e.error.status === 403)) {
      let r = e?.error?.error;
      this.toastr.error(r), e.error.status === 401 && this.route.navigateByUrl("login");
      return;
    }
    this.displayError(e, n, t);
  }
  showErrorMessage(e, t) {
    this.removeErrorMessage();
    let n = this.DEFAULT_ERROR_DIV_ID, r = this.DANGER;
    e == null && (e = this.DEFAULT_ERROR_MSG), (t === void 0 || document.getElementById(t) === null) && (t = this.DEFAULT_REF_DIV_ID);
    let s = document.createElement("div");
    s.innerHTML = ' <i class="fa fa-times" style="margin:5px;" onclick="document.getElementById(' + n + '.id).remove();"></i><span><b>' + e + "</b></span>", s.setAttribute("class", r), s.setAttribute("id", n);
  }
  unsubscribe() {
    for (let e = 0; e < this.subscriptions.length; e++) {
      let t = this.subscriptions[e];
      t && (t.unsubscribe(), this.subscriptions.splice(e, 1));
    }
  }
  removeErrorMessage() {
    let e = this.DEFAULT_ERROR_DIV_ID;
    return e !== void 0 && document.getElementById(e) !== null && document.getElementById(e)?.remove(), this.DEFAULT_REF_DIV_ID;
  }
  displayError(e, t, n) {
    let r;
    try {
      e.error.status === 500 ? r = "" : r = JSON.parse(e.error.message);
    } catch {
      t.push({ errorMessage: "Something went wrong.." }), this.getErrorMessage({ fatalErrorList: n, generalErrorList: t });
    }
    if (r?.errorIds !== null && r.errorIds !== "") {
      for (let s = 0; s < r.errorIds.length; s++) r.errorIds[s].severity === "FATAL" ? n.push(r.errorIds[s]) : t.push(r.errorIds[s]);
      this.getErrorMessage({ fatalErrorList: n, generalErrorList: t });
    }
  }
  getErrorMessage = (e) => {
    let t = this.DEFAULT_ERROR_MSG;
    if (e?.generalErrorList) if (e.generalErrorList[0] !== void 0 && e.generalErrorList[0].errorMessage !== void 0) {
      if (t = e.generalErrorList[0].errorMessage, e.generalErrorList[0].hints !== void 0 && e.generalErrorList[0].hints.length > 0) for (let n = 0; n < e.generalErrorList[0].hints.length; n++) t = t + ". " + e.generalErrorList[0].hints[n].hintKey + " " + e.generalErrorList[0].hints[n].hintValue;
    } else e.fatalErrorList[0] !== void 0 && e.fatalErrorList[0].errorMessage !== void 0 && (t = e.fatalErrorList[0].errorMessage);
    t && t !== "" && this.toastr.error(t, "", { timeOut: 2e3 });
  };
  static \u0275fac = function(t) {
    return new (t || i10)(k(He), k(ue));
  };
  static \u0275dir = Gn({ type: i10, selectors: [["", "ErrorHandler", ""]] });
};
var Ht = class {
  static USER_ROUTE_URL = "/user";
  static CREATE_USER = "/user";
  static BULK_UPLOAD = "/user/user-config/user-manage/bulk-upload/user-upload";
  static BULK_UPLOAD_HISTORY = "/user/user-config/user-manage/bulk-upload/upload-history";
  static EDIT_USER = "/main/user-management/user-edit/";
  static VIEW_USER = "/main/user-management/user-view/";
  static EDIT_ROLE = "/main/user-management/role-edit/";
  static FORBIDDEN = "/user/forbidden";
  static FORCE_CHANGE_PASSWORD = "changepassword";
  static UPDATE_PASSWORD = "/api/user/force-update-password";
  static LOGIN = "/login";
};
function Ln(i18) {
  let e = i18, t = e?.error, n = he(t) || co(e?.status), r = new Error(n);
  return r.status = e?.status, r.error = Ne(q({}, Rn(t) ? t : {}), { message: n, devMessage: n }), r.originalError = i18, r;
}
function he(i18, e = 0) {
  if (e > 5) return "";
  if (typeof i18 == "string") {
    let a = oo(i18);
    return a ? he(a, e + 1) : ao(i18);
  }
  if (!Rn(i18)) return "";
  let t = [i18.error, i18.cause, i18.data].map((a) => he(a, e + 1)).find(Boolean);
  if (t) return t;
  let n = he(i18.message, e + 1), r = he(i18.devMessage, e + 1);
  if (r && lo(n)) return r;
  let s = [n, he(i18.detail, e + 1), he(i18.title, e + 1), r].find(Boolean);
  return s || ([i18.errors, i18.fieldErrors, i18.violations, i18.errorIds].flatMap((a) => Array.isArray(a) ? a : []).map((a) => Rn(a) ? a.message ?? a.defaultMessage ?? a.errorMessage : a).map((a) => he(a, e + 1)).filter(Boolean)[0] ?? "");
}
function oo(i18) {
  let e = i18.trim(), t = e.indexOf("{"), n = t >= 0 ? e.slice(t) : e;
  try {
    return JSON.parse(n);
  } catch {
    return null;
  }
}
function ao(i18) {
  let e = i18.trim();
  return !e || /http failure response|unknown error|internal server error|stack trace|exception|\bhttps?:\/\//i.test(e) ? "" : e;
}
function lo(i18) {
  return /^(something went wrong|please try again|internal server error|error)$/i.test(i18.trim());
}
function co(i18) {
  return i18 === 0 ? "Unable to reach the server. Check your connection and try again." : i18 === 400 ? "The request could not be processed. Check the entered information and try again." : i18 === 404 ? "The requested item could not be found." : i18 === 409 ? "This action conflicts with an existing record. Refresh and try again." : i18 === 422 ? "Some entered information is invalid. Please review it and try again." : i18 === 429 ? "Too many requests. Please wait a moment and try again." : i18 != null && i18 >= 500 ? "The service is temporarily unavailable. Please try again later." : "Something went wrong. Please try again.";
}
function Rn(i18) {
  return !!i18 && typeof i18 == "object" && !Array.isArray(i18);
}
var jt = class i11 {
  constructor(e, t) {
    this.http = e;
    this.cookie = t;
  }
  defaultHeaders = new at();
  logout() {
    return this.http.get(`${M.baseUrl}${M.auth.logout}`);
  }
  loginldap(e) {
    return this.http.post(`${M.baseUrl}${M.auth.login}`, e);
  }
  login(e) {
    let t = "JWT", n = e ? new at({ Authorization: "Basic " + btoa(e.username + ":" + e.password), authType: t }) : new at();
    return this.http.post(`${M.baseUrl}${M.auth.login}`, {}, { headers: n });
  }
  sendOtp(e, t) {
    return this.http.post(e, t);
  }
  resendOtp(e, t) {
    return this.http.post(e, t);
  }
  verifyOtp(e, t) {
    return this.http.post(e, t);
  }
  oauth() {
    return this.http.get(`${M.baseUrl}${M.auth.oauth}`);
  }
  refreshToken(e) {
    return this.http.get(`${M.baseUrl}${M.auth.refreshToken}?refreshToken=${e}`, { headers: { skipAuthHeaders: "true" } });
  }
  isLoggedIn() {
    return !!this.cookie.get("accessToken");
  }
  static \u0275fac = function(t) {
    return new (t || i11)(T(Be), T(mt));
  };
  static \u0275prov = N({ token: i11, factory: i11.\u0275fac, providedIn: "root" });
};
var qt = class i12 {
  loader = new Vn();
  constructor() {
  }
  showLoader() {
    this.loader.next({ load: false }), this.loader.next({ load: true });
  }
  hideLoader() {
    this.loader.next({ load: false });
  }
  getLoaderState() {
    return this.loader.asObservable();
  }
  static \u0275fac = function(t) {
    return new (t || i12)();
  };
  static \u0275prov = N({ token: i12, factory: i12.\u0275fac, providedIn: "root" });
};
var ho = "authorization", Pe = (i18) => `${M.appVar}_${i18}`, Fn = class i13 {
  constructor(e, t, n, r, s, o) {
    this.cookieService = e;
    this.authService = t;
    this.route = n;
    this.loader = r;
    this.toastr = s;
    this.translationService = o;
  }
  isRefreshTokenSent;
  isRefreshTokenFetched;
  refreshTokenSubject = new $n(null);
  intercept(e, t) {
    this.loader.showLoader();
    let n = e, r = e.headers.get("skipAuthHeaders");
    if (e = e.clone({ headers: e.headers.delete("skipAuthHeaders") }), !r) {
      let s = this.cookieService.getCookie(Pe("accessToken")) || this.cookieService.getCookie("accessToken"), o = this.cookieService.getCookie(Pe("identity")) || this.cookieService.getCookie("identity");
      s && s !== null && (n = this.addTokenHeader(e, s)), o && (n = n.clone({ setHeaders: { "X-User-Id": o } }));
    }
    if (this.isNotificationServiceRequest(n.url)) {
      let s = { "Content-Type": "application/json" }, o = String(M.appVar || "").trim();
      o && (s["x-app-var"] = o), n = n.clone({ setHeaders: s });
    }
    return this.handleCall(e, t, n);
  }
  isNotificationServiceRequest(e) {
    return e.includes("/notification-service/");
  }
  handleCall(e, t, n) {
    return t.handle(n).pipe(We((r) => r?.error?.httpStatus === "UNAUTHORIZED" || r instanceof Xt && !n.url.includes("auth") && r.status === 401 ? this.handle401Error(n, t) : (r.status === 403 && this.route.navigateByUrl(Ht.FORBIDDEN), ve(() => Ln(r)))), it(() => {
      this.loader.hideLoader();
    }));
  }
  handle401Error(e, t) {
    let n = this.cookieService.getCookie(Pe("refreshToken")) || this.cookieService.getCookie("refreshToken");
    return this.isRefreshTokenFetched ? this.refreshTokenSubject.pipe(Qe((r) => r !== null), Wt(1), Yt((r) => this.handleCall(e, t, this.addTokenHeader(e, r)))) : n ? (this.clearCookie(), this.isRefreshTokenSent = true, this.isRefreshTokenFetched = true, this.authService.refreshToken(n).pipe(Wt(1), Yt((r) => (this.cookieService.setCookie(Pe("accessToken"), r.content.accessToken, { path: "/" }), this.cookieService.setCookie(Pe("refreshToken"), n, { path: "/" }), this.isRefreshTokenFetched = false, this.refreshTokenSubject.next(r.content.accessToken), this.handleCall(e, t, this.addTokenHeader(e, r.content.accessToken)))), We((r) => ((r?.error?.httpStatus === "UNAUTHORIZED" || r instanceof Xt && !e.url.includes("auth") && r.status === 401) && (this.isRefreshTokenFetched = false, this.clearCookie(), this.logout()), ve(() => Ln(r)))))) : this.isRefreshTokenSent ? ve(() => new Error("Unhandled error scenario in handle401Error.")) : (this.clearCookie(), this.isRefreshTokenFetched = false, this.logout(), this.toastr.error(this.translationService.translate("Your session has expired. Please log in again to continue")), ve(() => new Error(this.translationService.translate("Your session has expired. Please log in again to continue"))));
  }
  logout() {
    this.route.navigateByUrl("login");
  }
  clearCookie() {
    this.cookieService.deleteCookie(Pe("accessToken")), this.cookieService.deleteCookie(Pe("refreshToken")), this.cookieService.deleteCookie("accessToken"), this.cookieService.deleteCookie("refreshToken");
  }
  addTokenHeader(e, t) {
    let n;
    return t ? (t.startsWith("Bearer ") ? n = t : n = "Bearer " + t, e.clone({ setHeaders: { Authorization: `${n}` } })) : e.clone({ headers: e.headers.set(ho, "") });
  }
  static \u0275fac = function(t) {
    return new (t || i13)(T(je), T(jt), T(ue), T(qt), T(He), T(qe));
  };
  static \u0275prov = N({ token: i13, factory: i13.\u0275fac });
}, dr = [{ provide: lt, useClass: Fn, multi: true }];
var Ut = class i14 {
  constructor(e, t) {
    this.snackbar = e;
    this.zone = t;
  }
  show(e, t) {
    this.zone.run(() => {
      this.snackbar.open(e, "x", { panelClass: ["snackbar-container", t] });
    });
  }
  static \u0275fac = function(t) {
    return new (t || i14)(T(yi), T(Re));
  };
  static \u0275prov = N({ token: i14, factory: i14.\u0275fac, providedIn: "root" });
};
var Vt = class i15 {
  constructor(e, t, n) {
    this.router = e;
    this.alert = t;
    this.toastr = n;
  }
  intercept(e, t) {
    return t.handle(e).pipe(We((n) => (this.surfaceErrorToast(n), ve(() => n))));
  }
  static FALLBACK_MESSAGE = "Something went wrong. Please try again.";
  surfaceErrorToast(e) {
    if (e?.status !== 400) return;
    let t = this.pickMessage(e.error);
    this.toastr.error(t, "", { timeOut: 4500, closeButton: true, progressBar: true, tapToDismiss: true, positionClass: "toast-top-right" });
  }
  pickMessage(e) {
    let t = typeof e?.message == "string" ? e.message.trim() : "", n = typeof e?.devMessage == "string" ? e.devMessage.trim() : "";
    if (this.isGenericErrorMessage(t) && this.isSafeUserMessage(n)) return n;
    if (this.isSafeUserMessage(t)) return t;
    if (this.isSafeUserMessage(n)) return n;
    let r = Array.isArray(e?.errors) ? e.errors.map((s) => typeof s == "string" ? s.trim() : typeof s?.message == "string" ? s.message.trim() : "").filter((s) => this.isSafeUserMessage(s)) : [];
    return r.length ? r.join(", ") : i15.FALLBACK_MESSAGE;
  }
  isGenericErrorMessage(e) {
    return /^(something went wrong|please try again|internal server error|error)$/i.test(e.trim());
  }
  isSafeUserMessage(e) {
    if (!e) return false;
    let t = e.trim();
    return !(!t || t.startsWith("{") || t.startsWith("[") || t.startsWith("<") || /exception|stack trace|org\.|java\.|http:\/\/|https:\/\//i.test(t));
  }
  static \u0275fac = function(t) {
    return new (t || i15)(T(ue), T(Ut), T(He));
  };
  static \u0275prov = N({ token: i15, factory: i15.\u0275fac, providedIn: "root" });
};
var mr = [{ pageName: "Dashboard", hasChildren: false, route: "/main/landing-page", icon: "landing-page", ref: "landing-page", menuGroup: "menu" }, { pageName: "Noise Word Handling", hasChildren: true, route: "/main/noise-word-handling", icon: "screening", ref: "noise-word-handling", menuGroup: "pages", children: [{ pageName: "Library", hasChildren: false, route: "/main/noise-word-handling/library", icon: "list", ref: "noise-word-library" }, { pageName: "Logs", hasChildren: false, route: "/main/noise-word-handling/logs", icon: "file", ref: "noise-word-logs" }] }, { pageName: "Out of Scope Questions", hasChildren: false, route: "/main/out-of-scope-questions", icon: "alerts", ref: "out-of-scope-questions", menuGroup: "pages" }, { pageName: "User Experience", hasChildren: false, route: "/main/user-experience", icon: "feedback", ref: "user-experience", menuGroup: "pages" }, { pageName: "Avatar Configuration", hasChildren: true, isActive: true, route: "/main/avatar-configuration", icon: "accounts", ref: "avatar-configuration", menuGroup: "pages", children: [{ pageName: "Personalization", ref: "avatar-configuration/personalization", route: "/main/avatar-configuration/personalization" }, { pageName: "Camera Settings", ref: "camera-settings", route: "/main/camera-settings" }, { pageName: "Language Definition", ref: "avatar-configuration/language-definition", route: "/main/avatar-configuration/language-definition" }] }, { pageName: "Configuration", hasChildren: true, route: "/main/academic-configuration", icon: "workflow", ref: "academic-configuration", menuGroup: "pages", children: [{ pageName: "Academic Years", hasChildren: false, route: "/main/academic-configuration/academic-years", icon: "list", ref: "academic-years" }, { pageName: "Terms", hasChildren: false, route: "/main/academic-configuration/terms", icon: "list", ref: "terms" }, { pageName: "Platform Features", hasChildren: false, route: "/main/system-configuration/platform-features", icon: "list", ref: "platform-features" }] }, { pageName: "User Guide Library", hasChildren: false, route: "/main/faq", icon: "feedback", ref: "faq", menuGroup: "pages" }, { pageName: "User Guide Library Categories", hasChildren: false, route: "/main/faq-categories", icon: "category", ref: "faq-categories", menuGroup: "pages" }, { pageName: "Program Management", hasChildren: true, route: "/main/program-management", icon: "workflow", ref: "program-management", menuGroup: "pages", children: [{ pageName: "Programs", hasChildren: false, route: "/main/program-management/programs", icon: "list", ref: "program" }, { pageName: "Programs Stages", hasChildren: false, route: "/main/program-management/program-stages", icon: "list", ref: "program-stages" }, { pageName: "Subjects", hasChildren: false, route: "/main/program-management/subjects", icon: "list", ref: "subjects" }, { pageName: "Topics", hasChildren: false, route: "/main/program-management/topics", icon: "list", ref: "topics" }, { pageName: "Lessons", hasChildren: false, route: "/main/program-management/lessons", icon: "list", ref: "lessons" }, { pageName: "Learning Objectives", hasChildren: false, route: "/main/program-management/learning-objectives", icon: "list", ref: "learning-objectives" }, { pageName: "Game Content", hasChildren: false, route: "/main/program-management/game-content", icon: "list", ref: "game-content" }] }, { pageName: "Learner Management", hasChildren: true, route: "/main/learner-management", icon: "accounts", ref: "learner-management", menuGroup: "pages", children: [{ pageName: "Learners", hasChildren: false, route: "/main/learner-management/learners", icon: "list", ref: "learners" }, { pageName: "Program Enrollments", hasChildren: false, route: "/main/learner-management/program-enrollments", icon: "list", ref: "program-enrollments" }, { pageName: "Course Enrollments", hasChildren: false, route: "/main/learner-management/course-enrollments", icon: "list", ref: "course-enrollments" }] }, { pageName: "Course Management", hasChildren: true, route: "/main/course-management", icon: "analytics", ref: "course-management", menuGroup: "pages", children: [{ pageName: "Courses", hasChildren: false, route: "/main/course-management/courses", icon: "list", ref: "courses" }] }, { pageName: "Students Exams", hasChildren: true, route: "/main/students-exams", icon: "case-management", ref: "students-exams", menuGroup: "pages", children: [{ pageName: "Exams List", hasChildren: false, route: "/main/students-exams/list", icon: "list", ref: "students-exams-list" }, { pageName: "Exam Grade Discrepancies", hasChildren: false, route: "/main/students-exams/discrepancies", icon: "alerts", ref: "students-exams-discrepancies" }] }, { pageName: "Guardian Management", hasChildren: true, route: "/main/guardian-management", icon: "accounts", ref: "guardian-management", menuGroup: "pages", children: [{ pageName: "Guardians", hasChildren: false, route: "/main/guardian-management/guardians", icon: "list", ref: "guardians" }, { pageName: "Relationships", hasChildren: false, route: "/main/guardian-management/learner-guardian-relationships", icon: "list", ref: "learner-guardian-relationships" }] }, { pageName: "Company Management", hasChildren: true, route: "/main/company-management", icon: "case-management", ref: "company-management", menuGroup: "pages", children: [{ pageName: "Companies", hasChildren: false, route: "/main/company-management/company-list", icon: "list", ref: "companies" }, { pageName: "Interns", hasChildren: false, route: "/main/company-management/intern-list", icon: "list", ref: "intern-list" }, { pageName: "Intern Company List", hasChildren: false, route: "/main/company-management/intern-company-list", icon: "list", ref: "intern-company-list" }] }, { pageName: "Instructor Management", hasChildren: true, route: "/main/instructor-management", icon: "accounts", ref: "instructor-management", menuGroup: "pages", children: [{ pageName: "Instructors", hasChildren: false, route: "/main/instructor-management/instructors", icon: "list", ref: "instructors" }, { pageName: "Guidance", hasChildren: false, route: "/main/instructor-management/guidance", icon: "list", ref: "guidance" }] }, { pageName: "Class Management", hasChildren: true, route: "/main/class-management", icon: "case-management", ref: "class-management", menuGroup: "pages", children: [{ pageName: "Classes", hasChildren: false, route: "/main/class-management/classes", icon: "list", ref: "classes" }] }, { pageName: "School Management", hasChildren: true, route: "/main/school-management", icon: "case-management", ref: "school-management", menuGroup: "pages", children: [{ pageName: "Schools", hasChildren: false, route: "/main/school-management/schools", icon: "list", ref: "schools" }] }, { pageName: "User Management", hasChildren: true, route: null, icon: "user-management", ref: "user-management", menuGroup: "general", children: [{ pageName: "User", ref: "user-management/user-list", route: "/main/user-management/user-list" }, { pageName: "Role", ref: "user-management/roles", route: "/main/user-management/roles" }, { pageName: "User Role Mapping", ref: "user-management/user-role-mapping", route: "/main/user-management/user-role-mapping" }, { pageName: "User Group", ref: "user-management/user", route: "/main/user-management/user-groups" }, { pageName: "Master Management", ref: "master-management-v2", route: "/main/master-management-v2" }] }];
var $t = class i16 extends gt {
  constructor(t, n, r, s, o) {
    super(t, n, r, s);
    this.systemFeaturesStore = o;
  }
  getData(t, n, r, s) {
    return _e(this, null, function* () {
      let o = yield Un(i16.prototype, this, "getData").call(this, t, n, r, s);
      return this.isMenuRequest(t) ? Ti(this.filterMenus(o), M) : o;
    });
  }
  isMenuRequest(t) {
    let n = String(t ?? "");
    return n.includes("/ace-common/api/menus") && !n.includes("/portal-order") && !n.includes("/config");
  }
  filterMenus(t, n) {
    return Array.isArray(t) ? t.filter((r) => this.isMenuEnabled(r, n)).map((r) => Ne(q({}, r), { children: this.filterMenus(r.children, r) })) : t;
  }
  isMenuEnabled(t, n) {
    let r = (...s) => this.matchesMenu(t, s);
    return r("knowledge-base", "knowledge base") || r("question-library", "question library", "questions-library", "questions library") || r("course-enrollments", "course enrollments") || r("conversation-mode", "conversation mode", "language-definitions", "language definitions") || n && this.matchesMenu(n, ["program-management", "program management"]) && r("classes") ? false : r("company-management") ? this.systemFeaturesStore.isEnabled("companyPortal") : r("guardian-management") ? this.systemFeaturesStore.isEnabled("parentPortal") : r("students-exams", "student exams", "students exams", "students assessments") ? this.systemFeaturesStore.isEnabled("assessment") : r("game-content") ? this.systemFeaturesStore.isEnabled("gamification") : true;
  }
  matchesMenu(t, n) {
    let r = String(t?.ref ?? "").trim().toLowerCase(), s = String(t?.route ?? "").trim().toLowerCase(), o = String(t?.pageName ?? "").trim().toLowerCase();
    return n.some((a) => r === a || r.startsWith(`${a}-`) || s.endsWith(`/${a}`) || s.includes(`/${a}/`) || o === a);
  }
  static \u0275fac = function(n) {
    return new (n || i16)(T(ut), T(_i), T(Be), T(je), T(ce));
  };
  static \u0275prov = N({ token: i16, factory: i16.\u0275fac });
};
function yo(i18) {
  let e = "./assets/i18n/";
  return new fi(i18, e, ".json");
}
function _o(i18) {
  let e = (n, r) => {
    let s = String(n?.ref ?? "").trim().toLowerCase(), o = String(n?.route ?? "").trim().toLowerCase(), a = String(n?.pageName ?? "").trim().toLowerCase();
    return r.some((l) => s === l || s.startsWith(`${l}-`) || o.endsWith(`/${l}`) || o.includes(`/${l}/`) || a === l);
  }, t = (n, r) => n.filter((s) => e(s, ["knowledge-base", "knowledge base"]) || e(s, ["question-library", "question library", "questions-library", "questions library"]) || e(s, ["course-enrollments", "course enrollments"]) || e(s, ["conversation-mode", "conversation mode", "language-definitions", "language definitions"]) || r && e(r, ["program-management", "program management"]) && e(s, ["classes"]) ? false : e(s, ["company-management"]) ? i18.isEnabled("companyPortal") : e(s, ["guardian-management"]) ? i18.isEnabled("parentPortal") : e(s, ["students-exams", "student exams", "students exams", "students assessments"]) ? i18.isEnabled("assessment") : e(s, ["game-content"]) ? i18.isEnabled("gamification") : true).map((s) => Ne(q({}, s), { children: Array.isArray(s.children) ? t(s.children, s) : s.children }));
  return t(Ci(mr, M));
}
function vo(i18) {
  return () => Kn(i18.load());
}
var Kt = class i17 {
  static \u0275fac = function(t) {
    return new (t || i17)();
  };
  static \u0275mod = De({ type: i17, bootstrap: [Bt] });
  static \u0275inj = Ie({ providers: [dr, mt, { provide: gt, useClass: $t }, zt, { provide: lt, useClass: Vt, multi: true }, { provide: ut, useValue: M }, { provide: Jn, useFactory: vo, deps: [ce], multi: true }, { provide: wi, useFactory: _o, deps: [ce] }, ii], imports: [ai, ct, Lt, ri, ir, ft, ht, Ke, Ge, ui.forRoot(), nn.forRoot({ loader: { provide: hi, useFactory: yo, deps: [Be] } }), nn] });
};
function ur(i18) {
  return _e(this, null, function* () {
    if (i18.response && i18.response.status === 500 && !i18.config._retry) {
      console.warn("HTTP 500: Attempting token refresh and one retry..."), i18.config._retry = true;
      let t = bo().refreshToken;
      if (!t) return console.error("No refresh token found. Cannot attempt refresh."), Promise.reject(i18);
      try {
        document.cookie = "accessToken=; path=/";
        let r = (yield Ee.get("/ace/sc/api/auth/refreshToken?refreshToken=" + t)).data.content.accessToken;
        return document.cookie = `accessToken=${r}; path=/`, document.cookie = `refreshToken=${t}; path=/`, i18.config.headers.Authorization = `Bearer ${r}`, Ee(i18.config);
      } catch (n) {
        return console.error("Failed to refresh token:", n), window.location.href = "/login", Promise.reject(n);
      }
    } else return console.error("Error response:", i18.response?.data || i18.message), Promise.reject(i18);
  });
}
function bo() {
  return document.cookie.split(";").reduce((i18, e) => {
    let [t, n] = e.split("=").map((r) => r.trim());
    return i18[t] = n, i18;
  }, {});
}
Ee.defaults.baseURL = M.baseUrl;
Ee.interceptors.request.use((i18) => {
  i18.headers = pi.from(i18.headers);
  let e = localStorage.getItem("token");
  return e && i18.headers.set("Authorization", `Bearer ${e}`), i18;
});
Ee.interceptors.response.use((i18) => i18, (i18) => ur(i18));
oi().bootstrapModule(Kt, { ngZoneEventCoalescing: true }).catch((i18) => console.error(i18));
