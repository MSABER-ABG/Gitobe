import { $a as ue, $b as Er, $c as lt, A as Ie, Aa as sr, Ad as Hr, B as Yn, Ba as Me, Bd as Oe, C as $t, Ca as z, Dd as Br, Ea as ot, Gb as Cr, Hb as Rr, I as J, Ib as Yt, Ja as Vt, Ka as or, Kc as Or, La as qt, Lb as br, M as se, Mb as Ir, N as oe, Na as ar, Oa as ce, P as zt, Pa as F, Q as ae, Qa as Gt, R as Kn, Rd as Vr, Sd as qr, Ta as Wt, Ud as en, V as nt, Va as cr, Vd as Gr, W as Q, Wa as at, Wd as Wr, X as Ft, Xa as ur, Y as Xn, Ya as Te, Yc as ct, Zc as Nr, _ as Jn, _a as Zt, _c as ut, a as Gn, ab as le, ad as Kt, b as Wn, bb as lr, bd as Pr, ca as er, cb as hr, cd as Xt, d as jt, da as L, db as dr, dd as Ur, e as kt, ea as tr, eb as fr, ed as Jt, f as W, fb as pr, fd as ht, g as N, ga as I, gb as gr, gc as Mr, hb as vr, hd as xr, ia as C, ib as ee, ja as Y, jd as dt, kd as Lr, la as y, ld as _r, m as Z, ma as rt, mb as mr, md as ft, na as nr, oa as b, oc as Tr, pa as Ht, pb as Ae, q as T, qa as v, qc as Ar, r as f, ra as p, rb as _, rc as Dr, s as be, sa as Bt, sb as yr, sd as jr, t as Zn, ta as rr, td as pt, u as Qn, ua as Ee, ud as kr, va as ir, vb as Sr, vd as $r, wa as it, wb as Qt, wd as P, x as S, xa as st, xb as wr, xd as zr, y as tt, yd as De, z as A, zd as Fr } from "./chunk-PUA2KXK5.js";
import { a as h, b as M } from "./chunk-UD2GZIDF.js";
var rn = class extends $r {
  constructor() {
    super(...arguments), this.supportsDOMEvents = true;
  }
}, sn = class t extends rn {
  static makeCurrent() {
    kr(new t());
  }
  onAndCancel(r, e, n) {
    return r.addEventListener(e, n), () => {
      r.removeEventListener(e, n);
    };
  }
  dispatchEvent(r, e) {
    r.dispatchEvent(e);
  }
  remove(r) {
    r.remove();
  }
  createElement(r, e) {
    return e = e || this.getDefaultDocument(), e.createElement(r);
  }
  createHtmlDocument() {
    return document.implementation.createHTMLDocument("fakeTitle");
  }
  getDefaultDocument() {
    return document;
  }
  isElementNode(r) {
    return r.nodeType === Node.ELEMENT_NODE;
  }
  isShadowRoot(r) {
    return r instanceof DocumentFragment;
  }
  getGlobalEventTarget(r, e) {
    return e === "window" ? window : e === "document" ? r : e === "body" ? r.body : null;
  }
  getBaseHref(r) {
    let e = Xi();
    return e == null ? null : Ji(e);
  }
  resetBaseElement() {
    Ne = null;
  }
  getUserAgent() {
    return window.navigator.userAgent;
  }
  getCookie(r) {
    return Br(document.cookie, r);
  }
}, Ne = null;
function Xi() {
  return Ne = Ne || document.querySelector("base"), Ne ? Ne.getAttribute("href") : null;
}
function Ji(t3) {
  return new URL(t3, document.baseURI).pathname;
}
var on = class {
  addToWindow(r) {
    Y.getAngularTestability = (n, i = true) => {
      let s = r.findTestabilityInTree(n, i);
      if (s == null) throw new C(5103, false);
      return s;
    }, Y.getAllAngularTestabilities = () => r.getAllTestabilities(), Y.getAllAngularRootElements = () => r.getAllRootElements();
    let e = (n) => {
      let i = Y.getAllAngularTestabilities(), s = i.length, o = function() {
        s--, s == 0 && n();
      };
      i.forEach((c) => {
        c.whenStable(o);
      });
    };
    Y.frameworkStabilizers || (Y.frameworkStabilizers = []), Y.frameworkStabilizers.push(e);
  }
  findTestabilityInTree(r, e, n) {
    if (e == null) return null;
    let i = r.getTestability(e);
    return i ?? (n ? pt().isShadowRoot(e) ? this.findTestabilityInTree(r, e.host, true) : this.findTestabilityInTree(r, e.parentElement, true) : null);
  }
}, es = (() => {
  class t3 {
    build() {
      return new XMLHttpRequest();
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac });
    }
  }
  return t3;
})(), an = new b(""), Kr = (() => {
  class t3 {
    constructor(e, n) {
      this._zone = n, this._eventNameToPlugin = /* @__PURE__ */ new Map(), e.forEach((i) => {
        i.manager = this;
      }), this._plugins = e.slice().reverse();
    }
    addEventListener(e, n, i) {
      return this._findPluginFor(n).addEventListener(e, n, i);
    }
    getZone() {
      return this._zone;
    }
    _findPluginFor(e) {
      let n = this._eventNameToPlugin.get(e);
      if (n) return n;
      if (n = this._plugins.find((s) => s.supports(e)), !n) throw new C(5101, false);
      return this._eventNameToPlugin.set(e, n), n;
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(v(an), v(F));
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac });
    }
  }
  return t3;
})(), gt = class {
  constructor(r) {
    this._doc = r;
  }
}, tn = "ng-app-id", Xr = (() => {
  class t3 {
    constructor(e, n, i, s = {}) {
      this.doc = e, this.appId = n, this.nonce = i, this.platformId = s, this.styleRef = /* @__PURE__ */ new Map(), this.hostNodes = /* @__PURE__ */ new Set(), this.styleNodesInDOM = this.collectServerRenderedStyles(), this.platformIsServer = en(s), this.resetHostNodes();
    }
    addStyles(e) {
      for (let n of e) this.changeUsageCount(n, 1) === 1 && this.onStyleAdded(n);
    }
    removeStyles(e) {
      for (let n of e) this.changeUsageCount(n, -1) <= 0 && this.onStyleRemoved(n);
    }
    ngOnDestroy() {
      let e = this.styleNodesInDOM;
      e && (e.forEach((n) => n.remove()), e.clear());
      for (let n of this.getAllStyles()) this.onStyleRemoved(n);
      this.resetHostNodes();
    }
    addHost(e) {
      this.hostNodes.add(e);
      for (let n of this.getAllStyles()) this.addStyleToHost(e, n);
    }
    removeHost(e) {
      this.hostNodes.delete(e);
    }
    getAllStyles() {
      return this.styleRef.keys();
    }
    onStyleAdded(e) {
      for (let n of this.hostNodes) this.addStyleToHost(n, e);
    }
    onStyleRemoved(e) {
      let n = this.styleRef;
      n.get(e)?.elements?.forEach((i) => i.remove()), n.delete(e);
    }
    collectServerRenderedStyles() {
      let e = this.doc.head?.querySelectorAll(`style[${tn}="${this.appId}"]`);
      if (e?.length) {
        let n = /* @__PURE__ */ new Map();
        return e.forEach((i) => {
          i.textContent != null && n.set(i.textContent, i);
        }), n;
      }
      return null;
    }
    changeUsageCount(e, n) {
      let i = this.styleRef;
      if (i.has(e)) {
        let s = i.get(e);
        return s.usage += n, s.usage;
      }
      return i.set(e, { usage: n, elements: [] }), n;
    }
    getStyleElement(e, n) {
      let i = this.styleNodesInDOM, s = i?.get(n);
      if (s?.parentNode === e) return i.delete(n), s.removeAttribute(tn), s;
      {
        let o = this.doc.createElement("style");
        return this.nonce && o.setAttribute("nonce", this.nonce), o.textContent = n, this.platformIsServer && o.setAttribute(tn, this.appId), e.appendChild(o), o;
      }
    }
    addStyleToHost(e, n) {
      let i = this.getStyleElement(e, n), s = this.styleRef, o = s.get(n)?.elements;
      o ? o.push(i) : s.set(n, { elements: [i], usage: 1 });
    }
    resetHostNodes() {
      let e = this.hostNodes;
      e.clear(), e.add(this.doc.head);
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(v(P), v(at), v(Zt, 8), v(Te));
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac });
    }
  }
  return t3;
})(), nn = { svg: "http://www.w3.org/2000/svg", xhtml: "http://www.w3.org/1999/xhtml", xlink: "http://www.w3.org/1999/xlink", xml: "http://www.w3.org/XML/1998/namespace", xmlns: "http://www.w3.org/2000/xmlns/", math: "http://www.w3.org/1998/Math/MathML" }, un = /%COMP%/g, Jr = "%COMP%", ts = `_nghost-${Jr}`, ns = `_ngcontent-${Jr}`, rs = true, is = new b("", { providedIn: "root", factory: () => rs });
function ss(t3) {
  return ns.replace(un, t3);
}
function os(t3) {
  return ts.replace(un, t3);
}
function ei(t3, r) {
  return r.map((e) => e.replace(un, t3));
}
var Zr = (() => {
  class t3 {
    constructor(e, n, i, s, o, c, a, u = null) {
      this.eventManager = e, this.sharedStylesHost = n, this.appId = i, this.removeStylesOnCompDestroy = s, this.doc = o, this.platformId = c, this.ngZone = a, this.nonce = u, this.rendererByCompId = /* @__PURE__ */ new Map(), this.platformIsServer = en(c), this.defaultRenderer = new Pe(e, o, a, this.platformIsServer);
    }
    createRenderer(e, n) {
      if (!e || !n) return this.defaultRenderer;
      this.platformIsServer && n.encapsulation === Ee.ShadowDom && (n = M(h({}, n), { encapsulation: Ee.Emulated }));
      let i = this.getOrCreateRenderer(e, n);
      return i instanceof vt ? i.applyToHost(e) : i instanceof Ue && i.applyStyles(), i;
    }
    getOrCreateRenderer(e, n) {
      let i = this.rendererByCompId, s = i.get(n.id);
      if (!s) {
        let o = this.doc, c = this.ngZone, a = this.eventManager, u = this.sharedStylesHost, l = this.removeStylesOnCompDestroy, d = this.platformIsServer;
        switch (n.encapsulation) {
          case Ee.Emulated:
            s = new vt(a, u, n, this.appId, l, o, c, d);
            break;
          case Ee.ShadowDom:
            return new cn(a, u, e, n, o, c, this.nonce, d);
          default:
            s = new Ue(a, u, n, l, o, c, d);
            break;
        }
        i.set(n.id, s);
      }
      return s;
    }
    ngOnDestroy() {
      this.rendererByCompId.clear();
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(v(Kr), v(Xr), v(at), v(is), v(P), v(Te), v(F), v(Zt));
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac });
    }
  }
  return t3;
})(), Pe = class {
  constructor(r, e, n, i) {
    this.eventManager = r, this.doc = e, this.ngZone = n, this.platformIsServer = i, this.data = /* @__PURE__ */ Object.create(null), this.throwOnSyntheticProps = true, this.destroyNode = null;
  }
  destroy() {
  }
  createElement(r, e) {
    return e ? this.doc.createElementNS(nn[e] || e, r) : this.doc.createElement(r);
  }
  createComment(r) {
    return this.doc.createComment(r);
  }
  createText(r) {
    return this.doc.createTextNode(r);
  }
  appendChild(r, e) {
    (Qr(r) ? r.content : r).appendChild(e);
  }
  insertBefore(r, e, n) {
    r && (Qr(r) ? r.content : r).insertBefore(e, n);
  }
  removeChild(r, e) {
    e.remove();
  }
  selectRootElement(r, e) {
    let n = typeof r == "string" ? this.doc.querySelector(r) : r;
    if (!n) throw new C(-5104, false);
    return e || (n.textContent = ""), n;
  }
  parentNode(r) {
    return r.parentNode;
  }
  nextSibling(r) {
    return r.nextSibling;
  }
  setAttribute(r, e, n, i) {
    if (i) {
      e = i + ":" + e;
      let s = nn[i];
      s ? r.setAttributeNS(s, e, n) : r.setAttribute(e, n);
    } else r.setAttribute(e, n);
  }
  removeAttribute(r, e, n) {
    if (n) {
      let i = nn[n];
      i ? r.removeAttributeNS(i, e) : r.removeAttribute(`${n}:${e}`);
    } else r.removeAttribute(e);
  }
  addClass(r, e) {
    r.classList.add(e);
  }
  removeClass(r, e) {
    r.classList.remove(e);
  }
  setStyle(r, e, n, i) {
    i & (Ae.DashCase | Ae.Important) ? r.style.setProperty(e, n, i & Ae.Important ? "important" : "") : r.style[e] = n;
  }
  removeStyle(r, e, n) {
    n & Ae.DashCase ? r.style.removeProperty(e) : r.style[e] = "";
  }
  setProperty(r, e, n) {
    r != null && (r[e] = n);
  }
  setValue(r, e) {
    r.nodeValue = e;
  }
  listen(r, e, n) {
    if (typeof r == "string" && (r = pt().getGlobalEventTarget(this.doc, r), !r)) throw new Error(`Unsupported event target ${r} for event ${e}`);
    return this.eventManager.addEventListener(r, e, this.decoratePreventDefault(n));
  }
  decoratePreventDefault(r) {
    return (e) => {
      if (e === "__ngUnwrap__") return r;
      (this.platformIsServer ? this.ngZone.runGuarded(() => r(e)) : r(e)) === false && e.preventDefault();
    };
  }
};
function Qr(t3) {
  return t3.tagName === "TEMPLATE" && t3.content !== void 0;
}
var cn = class extends Pe {
  constructor(r, e, n, i, s, o, c, a) {
    super(r, s, o, a), this.sharedStylesHost = e, this.hostEl = n, this.shadowRoot = n.attachShadow({ mode: "open" }), this.sharedStylesHost.addHost(this.shadowRoot);
    let u = ei(i.id, i.styles);
    for (let l of u) {
      let d = document.createElement("style");
      c && d.setAttribute("nonce", c), d.textContent = l, this.shadowRoot.appendChild(d);
    }
  }
  nodeOrShadowRoot(r) {
    return r === this.hostEl ? this.shadowRoot : r;
  }
  appendChild(r, e) {
    return super.appendChild(this.nodeOrShadowRoot(r), e);
  }
  insertBefore(r, e, n) {
    return super.insertBefore(this.nodeOrShadowRoot(r), e, n);
  }
  removeChild(r, e) {
    return super.removeChild(null, e);
  }
  parentNode(r) {
    return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(r)));
  }
  destroy() {
    this.sharedStylesHost.removeHost(this.shadowRoot);
  }
}, Ue = class extends Pe {
  constructor(r, e, n, i, s, o, c, a) {
    super(r, s, o, c), this.sharedStylesHost = e, this.removeStylesOnCompDestroy = i, this.styles = a ? ei(a, n.styles) : n.styles;
  }
  applyStyles() {
    this.sharedStylesHost.addStyles(this.styles);
  }
  destroy() {
    this.removeStylesOnCompDestroy && this.sharedStylesHost.removeStyles(this.styles);
  }
}, vt = class extends Ue {
  constructor(r, e, n, i, s, o, c, a) {
    let u = i + "-" + n.id;
    super(r, e, n, s, o, c, a, u), this.contentAttr = ss(u), this.hostAttr = os(u);
  }
  applyToHost(r) {
    this.applyStyles(), this.setAttribute(r, this.hostAttr, "");
  }
  createElement(r, e) {
    let n = super.createElement(r, e);
    return super.setAttribute(n, this.contentAttr, ""), n;
  }
}, as = (() => {
  class t3 extends gt {
    constructor(e) {
      super(e);
    }
    supports(e) {
      return true;
    }
    addEventListener(e, n, i) {
      return e.addEventListener(n, i, false), () => this.removeEventListener(e, n, i);
    }
    removeEventListener(e, n, i) {
      return e.removeEventListener(n, i);
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(v(P));
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac });
    }
  }
  return t3;
})(), Yr = ["alt", "control", "meta", "shift"], cs = { "\b": "Backspace", "	": "Tab", "\x7F": "Delete", "\x1B": "Escape", Del: "Delete", Esc: "Escape", Left: "ArrowLeft", Right: "ArrowRight", Up: "ArrowUp", Down: "ArrowDown", Menu: "ContextMenu", Scroll: "ScrollLock", Win: "OS" }, us = { alt: (t3) => t3.altKey, control: (t3) => t3.ctrlKey, meta: (t3) => t3.metaKey, shift: (t3) => t3.shiftKey }, ls = (() => {
  class t3 extends gt {
    constructor(e) {
      super(e);
    }
    supports(e) {
      return t3.parseEventName(e) != null;
    }
    addEventListener(e, n, i) {
      let s = t3.parseEventName(n), o = t3.eventCallback(s.fullKey, i, this.manager.getZone());
      return this.manager.getZone().runOutsideAngular(() => pt().onAndCancel(e, s.domEventName, o));
    }
    static parseEventName(e) {
      let n = e.toLowerCase().split("."), i = n.shift();
      if (n.length === 0 || !(i === "keydown" || i === "keyup")) return null;
      let s = t3._normalizeKey(n.pop()), o = "", c = n.indexOf("code");
      if (c > -1 && (n.splice(c, 1), o = "code."), Yr.forEach((u) => {
        let l = n.indexOf(u);
        l > -1 && (n.splice(l, 1), o += u + ".");
      }), o += s, n.length != 0 || s.length === 0) return null;
      let a = {};
      return a.domEventName = i, a.fullKey = o, a;
    }
    static matchEventFullKeyCode(e, n) {
      let i = cs[e.key] || e.key, s = "";
      return n.indexOf("code.") > -1 && (i = e.code, s = "code."), i == null || !i ? false : (i = i.toLowerCase(), i === " " ? i = "space" : i === "." && (i = "dot"), Yr.forEach((o) => {
        if (o !== i) {
          let c = us[o];
          c(e) && (s += o + ".");
        }
      }), s += i, s === n);
    }
    static eventCallback(e, n, i) {
      return (s) => {
        t3.matchEventFullKeyCode(s, e) && i.runGuarded(() => n(s));
      };
    }
    static _normalizeKey(e) {
      return e === "esc" ? "escape" : e;
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(v(P));
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac });
    }
  }
  return t3;
})();
function hs() {
  sn.makeCurrent();
}
function ds() {
  return new Gt();
}
function fs() {
  return cr(document), document;
}
var ps = [{ provide: Te, useValue: qr }, { provide: ur, useValue: hs, multi: true }, { provide: P, useFactory: fs, deps: [] }], _a = xr(Lr, "browser", ps), gs = new b(""), vs = [{ provide: ut, useClass: on, deps: [] }, { provide: Nr, useClass: lt, deps: [F, Kt, ut] }, { provide: lt, useClass: lt, deps: [F, Kt, ut] }], ms = [{ provide: sr, useValue: "root" }, { provide: Gt, useFactory: ds, deps: [] }, { provide: an, useClass: as, multi: true, deps: [P, F, Te] }, { provide: an, useClass: ls, multi: true, deps: [P] }, Zr, Xr, Kr, { provide: Sr, useExisting: Zr }, { provide: Wr, useClass: es, deps: [] }, []], ja = (() => {
  class t3 {
    constructor(e) {
    }
    static withServerTransition(e) {
      return { ngModule: t3, providers: [{ provide: at, useValue: e.appId }] };
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(v(gs, 12));
      };
    }
    static {
      this.\u0275mod = it({ type: t3 });
    }
    static {
      this.\u0275inj = rt({ providers: [...ms, ...vs], imports: [Vr, _r] });
    }
  }
  return t3;
})();
var ti = (() => {
  class t3 {
    constructor(e) {
      this._doc = e;
    }
    getTitle() {
      return this._doc.title;
    }
    setTitle(e) {
      this._doc.title = e || "";
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(v(P));
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac, providedIn: "root" });
    }
  }
  return t3;
})();
var ys = (() => {
  class t3 {
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: function(n) {
        let i = null;
        return n ? i = new (n || t3)() : i = v(Ss), i;
      }, providedIn: "root" });
    }
  }
  return t3;
})(), Ss = (() => {
  class t3 extends ys {
    constructor(e) {
      super(), this._doc = e;
    }
    sanitize(e, n) {
      if (n == null) return null;
      switch (e) {
        case ee.NONE:
          return n;
        case ee.HTML:
          return le(n, "HTML") ? ue(n) : vr(this._doc, String(n)).toString();
        case ee.STYLE:
          return le(n, "Style") ? ue(n) : n;
        case ee.SCRIPT:
          if (le(n, "Script")) return ue(n);
          throw new C(5200, false);
        case ee.URL:
          return le(n, "URL") ? ue(n) : gr(String(n));
        case ee.RESOURCE_URL:
          if (le(n, "ResourceURL")) return ue(n);
          throw new C(5201, false);
        default:
          throw new C(5202, false);
      }
    }
    bypassSecurityTrustHtml(e) {
      return lr(e);
    }
    bypassSecurityTrustStyle(e) {
      return hr(e);
    }
    bypassSecurityTrustScript(e) {
      return dr(e);
    }
    bypassSecurityTrustUrl(e) {
      return fr(e);
    }
    bypassSecurityTrustResourceUrl(e) {
      return pr(e);
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(v(P));
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac, providedIn: "root" });
    }
  }
  return t3;
})();
var g = "primary", We = /* @__PURE__ */ Symbol("RouteTitle"), pn = class {
  constructor(r) {
    this.params = r || {};
  }
  has(r) {
    return Object.prototype.hasOwnProperty.call(this.params, r);
  }
  get(r) {
    if (this.has(r)) {
      let e = this.params[r];
      return Array.isArray(e) ? e[0] : e;
    }
    return null;
  }
  getAll(r) {
    if (this.has(r)) {
      let e = this.params[r];
      return Array.isArray(e) ? e : [e];
    }
    return [];
  }
  get keys() {
    return Object.keys(this.params);
  }
};
function ve(t3) {
  return new pn(t3);
}
function Cs(t3, r, e) {
  let n = e.path.split("/");
  if (n.length > t3.length || e.pathMatch === "full" && (r.hasChildren() || n.length < t3.length)) return null;
  let i = {};
  for (let s = 0; s < n.length; s++) {
    let o = n[s], c = t3[s];
    if (o[0] === ":") i[o.substring(1)] = c;
    else if (o !== c.path) return null;
  }
  return { consumed: t3.slice(0, n.length), posParams: i };
}
function Rs(t3, r) {
  if (t3.length !== r.length) return false;
  for (let e = 0; e < t3.length; ++e) if (!H(t3[e], r[e])) return false;
  return true;
}
function H(t3, r) {
  let e = t3 ? gn(t3) : void 0, n = r ? gn(r) : void 0;
  if (!e || !n || e.length != n.length) return false;
  let i;
  for (let s = 0; s < e.length; s++) if (i = e[s], !fi(t3[i], r[i])) return false;
  return true;
}
function gn(t3) {
  return [...Object.keys(t3), ...Object.getOwnPropertySymbols(t3)];
}
function fi(t3, r) {
  if (Array.isArray(t3) && Array.isArray(r)) {
    if (t3.length !== r.length) return false;
    let e = [...t3].sort(), n = [...r].sort();
    return e.every((i, s) => n[s] === i);
  } else return t3 === r;
}
function pi(t3) {
  return t3.length > 0 ? t3[t3.length - 1] : null;
}
function X(t3) {
  return Zn(t3) ? t3 : Pr(t3) ? T(Promise.resolve(t3)) : f(t3);
}
var bs = { exact: vi, subset: mi }, gi = { exact: Is, subset: Es, ignored: () => true };
function ni(t3, r, e) {
  return bs[e.paths](t3.root, r.root, e.matrixParams) && gi[e.queryParams](t3.queryParams, r.queryParams) && !(e.fragment === "exact" && t3.fragment !== r.fragment);
}
function Is(t3, r) {
  return H(t3, r);
}
function vi(t3, r, e) {
  if (!ne(t3.segments, r.segments) || !St(t3.segments, r.segments, e) || t3.numberOfChildren !== r.numberOfChildren) return false;
  for (let n in r.children) if (!t3.children[n] || !vi(t3.children[n], r.children[n], e)) return false;
  return true;
}
function Es(t3, r) {
  return Object.keys(r).length <= Object.keys(t3).length && Object.keys(r).every((e) => fi(t3[e], r[e]));
}
function mi(t3, r, e) {
  return yi(t3, r, r.segments, e);
}
function yi(t3, r, e, n) {
  if (t3.segments.length > e.length) {
    let i = t3.segments.slice(0, e.length);
    return !(!ne(i, e) || r.hasChildren() || !St(i, e, n));
  } else if (t3.segments.length === e.length) {
    if (!ne(t3.segments, e) || !St(t3.segments, e, n)) return false;
    for (let i in r.children) if (!t3.children[i] || !mi(t3.children[i], r.children[i], n)) return false;
    return true;
  } else {
    let i = e.slice(0, t3.segments.length), s = e.slice(t3.segments.length);
    return !ne(t3.segments, i) || !St(t3.segments, i, n) || !t3.children[g] ? false : yi(t3.children[g], r, s, n);
  }
}
function St(t3, r, e) {
  return r.every((n, i) => gi[e](t3[i].parameters, n.parameters));
}
var V = class {
  constructor(r = new m([], {}), e = {}, n = null) {
    this.root = r, this.queryParams = e, this.fragment = n;
  }
  get queryParamMap() {
    return this._queryParamMap ??= ve(this.queryParams), this._queryParamMap;
  }
  toString() {
    return As.serialize(this);
  }
}, m = class {
  constructor(r, e) {
    this.segments = r, this.children = e, this.parent = null, Object.values(e).forEach((n) => n.parent = this);
  }
  hasChildren() {
    return this.numberOfChildren > 0;
  }
  get numberOfChildren() {
    return Object.keys(this.children).length;
  }
  toString() {
    return wt(this);
  }
}, te = class {
  constructor(r, e) {
    this.path = r, this.parameters = e;
  }
  get parameterMap() {
    return this._parameterMap ??= ve(this.parameters), this._parameterMap;
  }
  toString() {
    return wi(this);
  }
};
function Ms(t3, r) {
  return ne(t3, r) && t3.every((e, n) => H(e.parameters, r[n].parameters));
}
function ne(t3, r) {
  return t3.length !== r.length ? false : t3.every((e, n) => e.path === r[n].path);
}
function Ts(t3, r) {
  let e = [];
  return Object.entries(t3.children).forEach(([n, i]) => {
    n === g && (e = e.concat(r(i, n)));
  }), Object.entries(t3.children).forEach(([n, i]) => {
    n !== g && (e = e.concat(r(i, n)));
  }), e;
}
var Ze = (() => {
  class t3 {
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: () => new me(), providedIn: "root" });
    }
  }
  return t3;
})(), me = class {
  parse(r) {
    let e = new mn(r);
    return new V(e.parseRootSegment(), e.parseQueryParams(), e.parseFragment());
  }
  serialize(r) {
    let e = `/${xe(r.root, true)}`, n = Ns(r.queryParams), i = typeof r.fragment == "string" ? `#${Ds(r.fragment)}` : "";
    return `${e}${n}${i}`;
  }
}, As = new me();
function wt(t3) {
  return t3.segments.map((r) => wi(r)).join("/");
}
function xe(t3, r) {
  if (!t3.hasChildren()) return wt(t3);
  if (r) {
    let e = t3.children[g] ? xe(t3.children[g], false) : "", n = [];
    return Object.entries(t3.children).forEach(([i, s]) => {
      i !== g && n.push(`${i}:${xe(s, false)}`);
    }), n.length > 0 ? `${e}(${n.join("//")})` : e;
  } else {
    let e = Ts(t3, (n, i) => i === g ? [xe(t3.children[g], false)] : [`${i}:${xe(n, false)}`]);
    return Object.keys(t3.children).length === 1 && t3.children[g] != null ? `${wt(t3)}/${e[0]}` : `${wt(t3)}/(${e.join("//")})`;
  }
}
function Si(t3) {
  return encodeURIComponent(t3).replace(/%40/g, "@").replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",");
}
function mt(t3) {
  return Si(t3).replace(/%3B/gi, ";");
}
function Ds(t3) {
  return encodeURI(t3);
}
function vn(t3) {
  return Si(t3).replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/%26/gi, "&");
}
function Ct(t3) {
  return decodeURIComponent(t3);
}
function ri(t3) {
  return Ct(t3.replace(/\+/g, "%20"));
}
function wi(t3) {
  return `${vn(t3.path)}${Os(t3.parameters)}`;
}
function Os(t3) {
  return Object.entries(t3).map(([r, e]) => `;${vn(r)}=${vn(e)}`).join("");
}
function Ns(t3) {
  let r = Object.entries(t3).map(([e, n]) => Array.isArray(n) ? n.map((i) => `${mt(e)}=${mt(i)}`).join("&") : `${mt(e)}=${mt(n)}`).filter((e) => e);
  return r.length ? `?${r.join("&")}` : "";
}
var Ps = /^[^\/()?;#]+/;
function ln(t3) {
  let r = t3.match(Ps);
  return r ? r[0] : "";
}
var Us = /^[^\/()?;=#]+/;
function xs(t3) {
  let r = t3.match(Us);
  return r ? r[0] : "";
}
var Ls = /^[^=?&#]+/;
function _s(t3) {
  let r = t3.match(Ls);
  return r ? r[0] : "";
}
var js = /^[^&#]+/;
function ks(t3) {
  let r = t3.match(js);
  return r ? r[0] : "";
}
var mn = class {
  constructor(r) {
    this.url = r, this.remaining = r;
  }
  parseRootSegment() {
    return this.consumeOptional("/"), this.remaining === "" || this.peekStartsWith("?") || this.peekStartsWith("#") ? new m([], {}) : new m([], this.parseChildren());
  }
  parseQueryParams() {
    let r = {};
    if (this.consumeOptional("?")) do
      this.parseQueryParam(r);
    while (this.consumeOptional("&"));
    return r;
  }
  parseFragment() {
    return this.consumeOptional("#") ? decodeURIComponent(this.remaining) : null;
  }
  parseChildren() {
    if (this.remaining === "") return {};
    this.consumeOptional("/");
    let r = [];
    for (this.peekStartsWith("(") || r.push(this.parseSegment()); this.peekStartsWith("/") && !this.peekStartsWith("//") && !this.peekStartsWith("/("); ) this.capture("/"), r.push(this.parseSegment());
    let e = {};
    this.peekStartsWith("/(") && (this.capture("/"), e = this.parseParens(true));
    let n = {};
    return this.peekStartsWith("(") && (n = this.parseParens(false)), (r.length > 0 || Object.keys(e).length > 0) && (n[g] = new m(r, e)), n;
  }
  parseSegment() {
    let r = ln(this.remaining);
    if (r === "" && this.peekStartsWith(";")) throw new C(4009, false);
    return this.capture(r), new te(Ct(r), this.parseMatrixParams());
  }
  parseMatrixParams() {
    let r = {};
    for (; this.consumeOptional(";"); ) this.parseParam(r);
    return r;
  }
  parseParam(r) {
    let e = xs(this.remaining);
    if (!e) return;
    this.capture(e);
    let n = "";
    if (this.consumeOptional("=")) {
      let i = ln(this.remaining);
      i && (n = i, this.capture(n));
    }
    r[Ct(e)] = Ct(n);
  }
  parseQueryParam(r) {
    let e = _s(this.remaining);
    if (!e) return;
    this.capture(e);
    let n = "";
    if (this.consumeOptional("=")) {
      let o = ks(this.remaining);
      o && (n = o, this.capture(n));
    }
    let i = ri(e), s = ri(n);
    if (r.hasOwnProperty(i)) {
      let o = r[i];
      Array.isArray(o) || (o = [o], r[i] = o), o.push(s);
    } else r[i] = s;
  }
  parseParens(r) {
    let e = {};
    for (this.capture("("); !this.consumeOptional(")") && this.remaining.length > 0; ) {
      let n = ln(this.remaining), i = this.remaining[n.length];
      if (i !== "/" && i !== ")" && i !== ";") throw new C(4010, false);
      let s;
      n.indexOf(":") > -1 ? (s = n.slice(0, n.indexOf(":")), this.capture(s), this.capture(":")) : r && (s = g);
      let o = this.parseChildren();
      e[s] = Object.keys(o).length === 1 ? o[g] : new m([], o), this.consumeOptional("//");
    }
    return e;
  }
  peekStartsWith(r) {
    return this.remaining.startsWith(r);
  }
  consumeOptional(r) {
    return this.peekStartsWith(r) ? (this.remaining = this.remaining.substring(r.length), true) : false;
  }
  capture(r) {
    if (!this.consumeOptional(r)) throw new C(4011, false);
  }
};
function Ci(t3) {
  return t3.segments.length > 0 ? new m([], { [g]: t3 }) : t3;
}
function Ri(t3) {
  let r = {};
  for (let [n, i] of Object.entries(t3.children)) {
    let s = Ri(i);
    if (n === g && s.segments.length === 0 && s.hasChildren()) for (let [o, c] of Object.entries(s.children)) r[o] = c;
    else (s.segments.length > 0 || s.hasChildren()) && (r[n] = s);
  }
  let e = new m(t3.segments, r);
  return $s(e);
}
function $s(t3) {
  if (t3.numberOfChildren === 1 && t3.children[g]) {
    let r = t3.children[g];
    return new m(t3.segments.concat(r.segments), r.children);
  }
  return t3;
}
function re(t3) {
  return t3 instanceof V;
}
function zs(t3, r, e = null, n = null) {
  let i = bi(t3);
  return Ii(i, r, e, n);
}
function bi(t3) {
  let r;
  function e(s) {
    let o = {};
    for (let a of s.children) {
      let u = e(a);
      o[a.outlet] = u;
    }
    let c = new m(s.url, o);
    return s === t3 && (r = c), c;
  }
  let n = e(t3.root), i = Ci(n);
  return r ?? i;
}
function Ii(t3, r, e, n) {
  let i = t3;
  for (; i.parent; ) i = i.parent;
  if (r.length === 0) return hn(i, i, i, e, n);
  let s = Fs(r);
  if (s.toRoot()) return hn(i, i, new m([], {}), e, n);
  let o = Hs(s, i, t3), c = o.processChildren ? je(o.segmentGroup, o.index, s.commands) : Mi(o.segmentGroup, o.index, s.commands);
  return hn(i, o.segmentGroup, c, e, n);
}
function Rt(t3) {
  return typeof t3 == "object" && t3 != null && !t3.outlets && !t3.segmentPath;
}
function ze(t3) {
  return typeof t3 == "object" && t3 != null && t3.outlets;
}
function hn(t3, r, e, n, i) {
  let s = {};
  n && Object.entries(n).forEach(([a, u]) => {
    s[a] = Array.isArray(u) ? u.map((l) => `${l}`) : `${u}`;
  });
  let o;
  t3 === r ? o = e : o = Ei(t3, r, e);
  let c = Ci(Ri(o));
  return new V(c, s, i);
}
function Ei(t3, r, e) {
  let n = {};
  return Object.entries(t3.children).forEach(([i, s]) => {
    s === r ? n[i] = e : n[i] = Ei(s, r, e);
  }), new m(t3.segments, n);
}
var bt = class {
  constructor(r, e, n) {
    if (this.isAbsolute = r, this.numberOfDoubleDots = e, this.commands = n, r && n.length > 0 && Rt(n[0])) throw new C(4003, false);
    let i = n.find(ze);
    if (i && i !== pi(n)) throw new C(4004, false);
  }
  toRoot() {
    return this.isAbsolute && this.commands.length === 1 && this.commands[0] == "/";
  }
};
function Fs(t3) {
  if (typeof t3[0] == "string" && t3.length === 1 && t3[0] === "/") return new bt(true, 0, t3);
  let r = 0, e = false, n = t3.reduce((i, s, o) => {
    if (typeof s == "object" && s != null) {
      if (s.outlets) {
        let c = {};
        return Object.entries(s.outlets).forEach(([a, u]) => {
          c[a] = typeof u == "string" ? u.split("/") : u;
        }), [...i, { outlets: c }];
      }
      if (s.segmentPath) return [...i, s.segmentPath];
    }
    return typeof s != "string" ? [...i, s] : o === 0 ? (s.split("/").forEach((c, a) => {
      a == 0 && c === "." || (a == 0 && c === "" ? e = true : c === ".." ? r++ : c != "" && i.push(c));
    }), i) : [...i, s];
  }, []);
  return new bt(e, r, n);
}
var fe = class {
  constructor(r, e, n) {
    this.segmentGroup = r, this.processChildren = e, this.index = n;
  }
};
function Hs(t3, r, e) {
  if (t3.isAbsolute) return new fe(r, true, 0);
  if (!e) return new fe(r, false, NaN);
  if (e.parent === null) return new fe(e, true, 0);
  let n = Rt(t3.commands[0]) ? 0 : 1, i = e.segments.length - 1 + n;
  return Bs(e, i, t3.numberOfDoubleDots);
}
function Bs(t3, r, e) {
  let n = t3, i = r, s = e;
  for (; s > i; ) {
    if (s -= i, n = n.parent, !n) throw new C(4005, false);
    i = n.segments.length;
  }
  return new fe(n, false, i - s);
}
function Vs(t3) {
  return ze(t3[0]) ? t3[0].outlets : { [g]: t3 };
}
function Mi(t3, r, e) {
  if (t3 ??= new m([], {}), t3.segments.length === 0 && t3.hasChildren()) return je(t3, r, e);
  let n = qs(t3, r, e), i = e.slice(n.commandIndex);
  if (n.match && n.pathIndex < t3.segments.length) {
    let s = new m(t3.segments.slice(0, n.pathIndex), {});
    return s.children[g] = new m(t3.segments.slice(n.pathIndex), t3.children), je(s, 0, i);
  } else return n.match && i.length === 0 ? new m(t3.segments, {}) : n.match && !t3.hasChildren() ? yn(t3, r, e) : n.match ? je(t3, 0, i) : yn(t3, r, e);
}
function je(t3, r, e) {
  if (e.length === 0) return new m(t3.segments, {});
  {
    let n = Vs(e), i = {};
    if (Object.keys(n).some((s) => s !== g) && t3.children[g] && t3.numberOfChildren === 1 && t3.children[g].segments.length === 0) {
      let s = je(t3.children[g], r, e);
      return new m(t3.segments, s.children);
    }
    return Object.entries(n).forEach(([s, o]) => {
      typeof o == "string" && (o = [o]), o !== null && (i[s] = Mi(t3.children[s], r, o));
    }), Object.entries(t3.children).forEach(([s, o]) => {
      n[s] === void 0 && (i[s] = o);
    }), new m(t3.segments, i);
  }
}
function qs(t3, r, e) {
  let n = 0, i = r, s = { match: false, pathIndex: 0, commandIndex: 0 };
  for (; i < t3.segments.length; ) {
    if (n >= e.length) return s;
    let o = t3.segments[i], c = e[n];
    if (ze(c)) break;
    let a = `${c}`, u = n < e.length - 1 ? e[n + 1] : null;
    if (i > 0 && a === void 0) break;
    if (a && u && typeof u == "object" && u.outlets === void 0) {
      if (!si(a, u, o)) return s;
      n += 2;
    } else {
      if (!si(a, {}, o)) return s;
      n++;
    }
    i++;
  }
  return { match: true, pathIndex: i, commandIndex: n };
}
function yn(t3, r, e) {
  let n = t3.segments.slice(0, r), i = 0;
  for (; i < e.length; ) {
    let s = e[i];
    if (ze(s)) {
      let a = Gs(s.outlets);
      return new m(n, a);
    }
    if (i === 0 && Rt(e[0])) {
      let a = t3.segments[r];
      n.push(new te(a.path, ii(e[0]))), i++;
      continue;
    }
    let o = ze(s) ? s.outlets[g] : `${s}`, c = i < e.length - 1 ? e[i + 1] : null;
    o && c && Rt(c) ? (n.push(new te(o, ii(c))), i += 2) : (n.push(new te(o, {})), i++);
  }
  return new m(n, {});
}
function Gs(t3) {
  let r = {};
  return Object.entries(t3).forEach(([e, n]) => {
    typeof n == "string" && (n = [n]), n !== null && (r[e] = yn(new m([], {}), 0, n));
  }), r;
}
function ii(t3) {
  let r = {};
  return Object.entries(t3).forEach(([e, n]) => r[e] = `${n}`), r;
}
function si(t3, r, e) {
  return t3 == e.path && H(r, e.parameters);
}
var ke = "imperative", R = (function(t3) {
  return t3[t3.NavigationStart = 0] = "NavigationStart", t3[t3.NavigationEnd = 1] = "NavigationEnd", t3[t3.NavigationCancel = 2] = "NavigationCancel", t3[t3.NavigationError = 3] = "NavigationError", t3[t3.RoutesRecognized = 4] = "RoutesRecognized", t3[t3.ResolveStart = 5] = "ResolveStart", t3[t3.ResolveEnd = 6] = "ResolveEnd", t3[t3.GuardsCheckStart = 7] = "GuardsCheckStart", t3[t3.GuardsCheckEnd = 8] = "GuardsCheckEnd", t3[t3.RouteConfigLoadStart = 9] = "RouteConfigLoadStart", t3[t3.RouteConfigLoadEnd = 10] = "RouteConfigLoadEnd", t3[t3.ChildActivationStart = 11] = "ChildActivationStart", t3[t3.ChildActivationEnd = 12] = "ChildActivationEnd", t3[t3.ActivationStart = 13] = "ActivationStart", t3[t3.ActivationEnd = 14] = "ActivationEnd", t3[t3.Scroll = 15] = "Scroll", t3[t3.NavigationSkipped = 16] = "NavigationSkipped", t3;
})(R || {}), U = class {
  constructor(r, e) {
    this.id = r, this.url = e;
  }
}, ye = class extends U {
  constructor(r, e, n = "imperative", i = null) {
    super(r, e), this.type = R.NavigationStart, this.navigationTrigger = n, this.restoredState = i;
  }
  toString() {
    return `NavigationStart(id: ${this.id}, url: '${this.url}')`;
  }
}, k = class extends U {
  constructor(r, e, n) {
    super(r, e), this.urlAfterRedirects = n, this.type = R.NavigationEnd;
  }
  toString() {
    return `NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`;
  }
}, O = (function(t3) {
  return t3[t3.Redirect = 0] = "Redirect", t3[t3.SupersededByNewNavigation = 1] = "SupersededByNewNavigation", t3[t3.NoDataFromResolver = 2] = "NoDataFromResolver", t3[t3.GuardRejected = 3] = "GuardRejected", t3;
})(O || {}), It = (function(t3) {
  return t3[t3.IgnoredSameUrlNavigation = 0] = "IgnoredSameUrlNavigation", t3[t3.IgnoredByUrlHandlingStrategy = 1] = "IgnoredByUrlHandlingStrategy", t3;
})(It || {}), B = class extends U {
  constructor(r, e, n, i) {
    super(r, e), this.reason = n, this.code = i, this.type = R.NavigationCancel;
  }
  toString() {
    return `NavigationCancel(id: ${this.id}, url: '${this.url}')`;
  }
}, K = class extends U {
  constructor(r, e, n, i) {
    super(r, e), this.reason = n, this.code = i, this.type = R.NavigationSkipped;
  }
}, Fe = class extends U {
  constructor(r, e, n, i) {
    super(r, e), this.error = n, this.target = i, this.type = R.NavigationError;
  }
  toString() {
    return `NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`;
  }
}, Et = class extends U {
  constructor(r, e, n, i) {
    super(r, e), this.urlAfterRedirects = n, this.state = i, this.type = R.RoutesRecognized;
  }
  toString() {
    return `RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`;
  }
}, Sn = class extends U {
  constructor(r, e, n, i) {
    super(r, e), this.urlAfterRedirects = n, this.state = i, this.type = R.GuardsCheckStart;
  }
  toString() {
    return `GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`;
  }
}, wn = class extends U {
  constructor(r, e, n, i, s) {
    super(r, e), this.urlAfterRedirects = n, this.state = i, this.shouldActivate = s, this.type = R.GuardsCheckEnd;
  }
  toString() {
    return `GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`;
  }
}, Cn = class extends U {
  constructor(r, e, n, i) {
    super(r, e), this.urlAfterRedirects = n, this.state = i, this.type = R.ResolveStart;
  }
  toString() {
    return `ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`;
  }
}, Rn = class extends U {
  constructor(r, e, n, i) {
    super(r, e), this.urlAfterRedirects = n, this.state = i, this.type = R.ResolveEnd;
  }
  toString() {
    return `ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`;
  }
}, bn = class {
  constructor(r) {
    this.route = r, this.type = R.RouteConfigLoadStart;
  }
  toString() {
    return `RouteConfigLoadStart(path: ${this.route.path})`;
  }
}, In = class {
  constructor(r) {
    this.route = r, this.type = R.RouteConfigLoadEnd;
  }
  toString() {
    return `RouteConfigLoadEnd(path: ${this.route.path})`;
  }
}, En = class {
  constructor(r) {
    this.snapshot = r, this.type = R.ChildActivationStart;
  }
  toString() {
    return `ChildActivationStart(path: '${this.snapshot.routeConfig && this.snapshot.routeConfig.path || ""}')`;
  }
}, Mn = class {
  constructor(r) {
    this.snapshot = r, this.type = R.ChildActivationEnd;
  }
  toString() {
    return `ChildActivationEnd(path: '${this.snapshot.routeConfig && this.snapshot.routeConfig.path || ""}')`;
  }
}, Tn = class {
  constructor(r) {
    this.snapshot = r, this.type = R.ActivationStart;
  }
  toString() {
    return `ActivationStart(path: '${this.snapshot.routeConfig && this.snapshot.routeConfig.path || ""}')`;
  }
}, An = class {
  constructor(r) {
    this.snapshot = r, this.type = R.ActivationEnd;
  }
  toString() {
    return `ActivationEnd(path: '${this.snapshot.routeConfig && this.snapshot.routeConfig.path || ""}')`;
  }
}, Mt = class {
  constructor(r, e, n) {
    this.routerEvent = r, this.position = e, this.anchor = n, this.type = R.Scroll;
  }
  toString() {
    let r = this.position ? `${this.position[0]}, ${this.position[1]}` : null;
    return `Scroll(anchor: '${this.anchor}', position: '${r}')`;
  }
}, He = class {
}, Se = class {
  constructor(r, e) {
    this.url = r, this.navigationBehaviorOptions = e;
  }
};
function Ws(t3, r) {
  return t3.providers && !t3._injector && (t3._injector = Yt(t3.providers, r, `Route: ${t3.path}`)), t3._injector ?? r;
}
function j(t3) {
  return t3.outlet || g;
}
function Zs(t3, r) {
  let e = t3.filter((n) => j(n) === r);
  return e.push(...t3.filter((n) => j(n) !== r)), e;
}
function Qe(t3) {
  if (!t3) return null;
  if (t3.routeConfig?._injector) return t3.routeConfig._injector;
  for (let r = t3.parent; r; r = r.parent) {
    let e = r.routeConfig;
    if (e?._loadedInjector) return e._loadedInjector;
    if (e?._injector) return e._injector;
  }
  return null;
}
var Dn = class {
  get injector() {
    return Qe(this.route?.snapshot) ?? this.rootInjector;
  }
  set injector(r) {
  }
  constructor(r) {
    this.rootInjector = r, this.outlet = null, this.route = null, this.children = new Ye(this.rootInjector), this.attachRef = null;
  }
}, Ye = (() => {
  class t3 {
    constructor(e) {
      this.rootInjector = e, this.contexts = /* @__PURE__ */ new Map();
    }
    onChildOutletCreated(e, n) {
      let i = this.getOrCreateContext(e);
      i.outlet = n, this.contexts.set(e, i);
    }
    onChildOutletDestroyed(e) {
      let n = this.getContext(e);
      n && (n.outlet = null, n.attachRef = null);
    }
    onOutletDeactivated() {
      let e = this.contexts;
      return this.contexts = /* @__PURE__ */ new Map(), e;
    }
    onOutletReAttached(e) {
      this.contexts = e;
    }
    getOrCreateContext(e) {
      let n = this.getContext(e);
      return n || (n = new Dn(this.rootInjector), this.contexts.set(e, n)), n;
    }
    getContext(e) {
      return this.contexts.get(e) || null;
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(v(Me));
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac, providedIn: "root" });
    }
  }
  return t3;
})(), Tt = class {
  constructor(r) {
    this._root = r;
  }
  get root() {
    return this._root.value;
  }
  parent(r) {
    let e = this.pathFromRoot(r);
    return e.length > 1 ? e[e.length - 2] : null;
  }
  children(r) {
    let e = On(r, this._root);
    return e ? e.children.map((n) => n.value) : [];
  }
  firstChild(r) {
    let e = On(r, this._root);
    return e && e.children.length > 0 ? e.children[0].value : null;
  }
  siblings(r) {
    let e = Nn(r, this._root);
    return e.length < 2 ? [] : e[e.length - 2].children.map((i) => i.value).filter((i) => i !== r);
  }
  pathFromRoot(r) {
    return Nn(r, this._root).map((e) => e.value);
  }
};
function On(t3, r) {
  if (t3 === r.value) return r;
  for (let e of r.children) {
    let n = On(t3, e);
    if (n) return n;
  }
  return null;
}
function Nn(t3, r) {
  if (t3 === r.value) return [r];
  for (let e of r.children) {
    let n = Nn(t3, e);
    if (n.length) return n.unshift(r), n;
  }
  return [];
}
var D = class {
  constructor(r, e) {
    this.value = r, this.children = e;
  }
  toString() {
    return `TreeNode(${this.value})`;
  }
};
function de(t3) {
  let r = {};
  return t3 && t3.children.forEach((e) => r[e.value.outlet] = e), r;
}
var At = class extends Tt {
  constructor(r, e) {
    super(r), this.snapshot = e, zn(this, r);
  }
  toString() {
    return this.snapshot.toString();
  }
};
function Ti(t3) {
  let r = Qs(t3), e = new N([new te("", {})]), n = new N({}), i = new N({}), s = new N({}), o = new N(""), c = new ie(e, n, s, o, i, g, t3, r.root);
  return c.snapshot = r.root, new At(new D(c, []), r);
}
function Qs(t3) {
  let r = {}, e = {}, n = {}, i = "", s = new pe([], r, n, i, e, g, t3, null, {});
  return new Ot("", new D(s, []));
}
var ie = class {
  constructor(r, e, n, i, s, o, c, a) {
    this.urlSubject = r, this.paramsSubject = e, this.queryParamsSubject = n, this.fragmentSubject = i, this.dataSubject = s, this.outlet = o, this.component = c, this._futureSnapshot = a, this.title = this.dataSubject?.pipe(S((u) => u[We])) ?? f(void 0), this.url = r, this.params = e, this.queryParams = n, this.fragment = i, this.data = s;
  }
  get routeConfig() {
    return this._futureSnapshot.routeConfig;
  }
  get root() {
    return this._routerState.root;
  }
  get parent() {
    return this._routerState.parent(this);
  }
  get firstChild() {
    return this._routerState.firstChild(this);
  }
  get children() {
    return this._routerState.children(this);
  }
  get pathFromRoot() {
    return this._routerState.pathFromRoot(this);
  }
  get paramMap() {
    return this._paramMap ??= this.params.pipe(S((r) => ve(r))), this._paramMap;
  }
  get queryParamMap() {
    return this._queryParamMap ??= this.queryParams.pipe(S((r) => ve(r))), this._queryParamMap;
  }
  toString() {
    return this.snapshot ? this.snapshot.toString() : `Future(${this._futureSnapshot})`;
  }
};
function Dt(t3, r, e = "emptyOnly") {
  let n, { routeConfig: i } = t3;
  return r !== null && (e === "always" || i?.path === "" || !r.component && !r.routeConfig?.loadComponent) ? n = { params: h(h({}, r.params), t3.params), data: h(h({}, r.data), t3.data), resolve: h(h(h(h({}, t3.data), r.data), i?.data), t3._resolvedData) } : n = { params: h({}, t3.params), data: h({}, t3.data), resolve: h(h({}, t3.data), t3._resolvedData ?? {}) }, i && Di(i) && (n.resolve[We] = i.title), n;
}
var pe = class {
  get title() {
    return this.data?.[We];
  }
  constructor(r, e, n, i, s, o, c, a, u) {
    this.url = r, this.params = e, this.queryParams = n, this.fragment = i, this.data = s, this.outlet = o, this.component = c, this.routeConfig = a, this._resolve = u;
  }
  get root() {
    return this._routerState.root;
  }
  get parent() {
    return this._routerState.parent(this);
  }
  get firstChild() {
    return this._routerState.firstChild(this);
  }
  get children() {
    return this._routerState.children(this);
  }
  get pathFromRoot() {
    return this._routerState.pathFromRoot(this);
  }
  get paramMap() {
    return this._paramMap ??= ve(this.params), this._paramMap;
  }
  get queryParamMap() {
    return this._queryParamMap ??= ve(this.queryParams), this._queryParamMap;
  }
  toString() {
    let r = this.url.map((n) => n.toString()).join("/"), e = this.routeConfig ? this.routeConfig.path : "";
    return `Route(url:'${r}', path:'${e}')`;
  }
}, Ot = class extends Tt {
  constructor(r, e) {
    super(e), this.url = r, zn(this, e);
  }
  toString() {
    return Ai(this._root);
  }
};
function zn(t3, r) {
  r.value._routerState = t3, r.children.forEach((e) => zn(t3, e));
}
function Ai(t3) {
  let r = t3.children.length > 0 ? ` { ${t3.children.map(Ai).join(", ")} } ` : "";
  return `${t3.value}${r}`;
}
function dn(t3) {
  if (t3.snapshot) {
    let r = t3.snapshot, e = t3._futureSnapshot;
    t3.snapshot = e, H(r.queryParams, e.queryParams) || t3.queryParamsSubject.next(e.queryParams), r.fragment !== e.fragment && t3.fragmentSubject.next(e.fragment), H(r.params, e.params) || t3.paramsSubject.next(e.params), Rs(r.url, e.url) || t3.urlSubject.next(e.url), H(r.data, e.data) || t3.dataSubject.next(e.data);
  } else t3.snapshot = t3._futureSnapshot, t3.dataSubject.next(t3._futureSnapshot.data);
}
function Pn(t3, r) {
  let e = H(t3.params, r.params) && Ms(t3.url, r.url), n = !t3.parent != !r.parent;
  return e && !n && (!t3.parent || Pn(t3.parent, r.parent));
}
function Di(t3) {
  return typeof t3.title == "string" || t3.title === null;
}
var Ys = (() => {
  class t3 {
    constructor() {
      this.activated = null, this._activatedRoute = null, this.name = g, this.activateEvents = new ce(), this.deactivateEvents = new ce(), this.attachEvents = new ce(), this.detachEvents = new ce(), this.parentContexts = p(Ye), this.location = p(wr), this.changeDetector = p(dt), this.inputBinder = p(Lt, { optional: true }), this.supportsBindingToComponentInputs = true;
    }
    get activatedComponentRef() {
      return this.activated;
    }
    ngOnChanges(e) {
      if (e.name) {
        let { firstChange: n, previousValue: i } = e.name;
        if (n) return;
        this.isTrackedInParentContexts(i) && (this.deactivate(), this.parentContexts.onChildOutletDestroyed(i)), this.initializeOutletWithName();
      }
    }
    ngOnDestroy() {
      this.isTrackedInParentContexts(this.name) && this.parentContexts.onChildOutletDestroyed(this.name), this.inputBinder?.unsubscribeFromRouteData(this);
    }
    isTrackedInParentContexts(e) {
      return this.parentContexts.getContext(e)?.outlet === this;
    }
    ngOnInit() {
      this.initializeOutletWithName();
    }
    initializeOutletWithName() {
      if (this.parentContexts.onChildOutletCreated(this.name, this), this.activated) return;
      let e = this.parentContexts.getContext(this.name);
      e?.route && (e.attachRef ? this.attach(e.attachRef, e.route) : this.activateWith(e.route, e.injector));
    }
    get isActivated() {
      return !!this.activated;
    }
    get component() {
      if (!this.activated) throw new C(4012, false);
      return this.activated.instance;
    }
    get activatedRoute() {
      if (!this.activated) throw new C(4012, false);
      return this._activatedRoute;
    }
    get activatedRouteData() {
      return this._activatedRoute ? this._activatedRoute.snapshot.data : {};
    }
    detach() {
      if (!this.activated) throw new C(4012, false);
      this.location.detach();
      let e = this.activated;
      return this.activated = null, this._activatedRoute = null, this.detachEvents.emit(e.instance), e;
    }
    attach(e, n) {
      this.activated = e, this._activatedRoute = n, this.location.insert(e.hostView), this.inputBinder?.bindActivatedRouteToOutletComponent(this), this.attachEvents.emit(e.instance);
    }
    deactivate() {
      if (this.activated) {
        let e = this.component;
        this.activated.destroy(), this.activated = null, this._activatedRoute = null, this.deactivateEvents.emit(e);
      }
    }
    activateWith(e, n) {
      if (this.isActivated) throw new C(4013, false);
      this._activatedRoute = e;
      let i = this.location, o = e.snapshot.component, c = this.parentContexts.getOrCreateContext(this.name).children, a = new Un(e, c, i.injector);
      this.activated = i.createComponent(o, { index: i.length, injector: a, environmentInjector: n }), this.changeDetector.markForCheck(), this.inputBinder?.bindActivatedRouteToOutletComponent(this), this.activateEvents.emit(this.activated.instance);
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275dir = st({ type: t3, selectors: [["router-outlet"]], inputs: { name: "name" }, outputs: { activateEvents: "activate", deactivateEvents: "deactivate", attachEvents: "attach", detachEvents: "detach" }, exportAs: ["outlet"], standalone: true, features: [ot] });
    }
  }
  return t3;
})(), Un = class t2 {
  __ngOutletInjector(r) {
    return new t2(this.route, this.childContexts, r);
  }
  constructor(r, e, n) {
    this.route = r, this.childContexts = e, this.parent = n;
  }
  get(r, e) {
    return r === ie ? this.route : r === Ye ? this.childContexts : this.parent.get(r, e);
  }
}, Lt = new b(""), oi = (() => {
  class t3 {
    constructor() {
      this.outletDataSubscriptions = /* @__PURE__ */ new Map();
    }
    bindActivatedRouteToOutletComponent(e) {
      this.unsubscribeFromRouteData(e), this.subscribeToRouteData(e);
    }
    unsubscribeFromRouteData(e) {
      this.outletDataSubscriptions.get(e)?.unsubscribe(), this.outletDataSubscriptions.delete(e);
    }
    subscribeToRouteData(e) {
      let { activatedRoute: n } = e, i = tt([n.queryParams, n.params, n.data]).pipe(L(([s, o, c], a) => (c = h(h(h({}, s), o), c), a === 0 ? f(c) : Promise.resolve(c)))).subscribe((s) => {
        if (!e.isActivated || !e.activatedComponentRef || e.activatedRoute !== n || n.component === null) {
          this.unsubscribeFromRouteData(e);
          return;
        }
        let o = jr(n.component);
        if (!o) {
          this.unsubscribeFromRouteData(e);
          return;
        }
        for (let { templateName: c } of o.inputs) e.activatedComponentRef.setInput(c, s[c]);
      });
      this.outletDataSubscriptions.set(e, i);
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac });
    }
  }
  return t3;
})();
function Ks(t3, r, e) {
  let n = Be(t3, r._root, e ? e._root : void 0);
  return new At(n, r);
}
function Be(t3, r, e) {
  if (e && t3.shouldReuseRoute(r.value, e.value.snapshot)) {
    let n = e.value;
    n._futureSnapshot = r.value;
    let i = Xs(t3, r, e);
    return new D(n, i);
  } else {
    if (t3.shouldAttach(r.value)) {
      let s = t3.retrieve(r.value);
      if (s !== null) {
        let o = s.route;
        return o.value._futureSnapshot = r.value, o.children = r.children.map((c) => Be(t3, c)), o;
      }
    }
    let n = Js(r.value), i = r.children.map((s) => Be(t3, s));
    return new D(n, i);
  }
}
function Xs(t3, r, e) {
  return r.children.map((n) => {
    for (let i of e.children) if (t3.shouldReuseRoute(n.value, i.value.snapshot)) return Be(t3, n, i);
    return Be(t3, n);
  });
}
function Js(t3) {
  return new ie(new N(t3.url), new N(t3.params), new N(t3.queryParams), new N(t3.fragment), new N(t3.data), t3.outlet, t3.component, t3);
}
var Ve = class {
  constructor(r, e) {
    this.redirectTo = r, this.navigationBehaviorOptions = e;
  }
}, Oi = "ngNavigationCancelingError";
function Nt(t3, r) {
  let { redirectTo: e, navigationBehaviorOptions: n } = re(r) ? { redirectTo: r, navigationBehaviorOptions: void 0 } : r, i = Ni(false, O.Redirect);
  return i.url = e, i.navigationBehaviorOptions = n, i;
}
function Ni(t3, r) {
  let e = new Error(`NavigationCancelingError: ${t3 || ""}`);
  return e[Oi] = true, e.cancellationCode = r, e;
}
function eo(t3) {
  return Pi(t3) && re(t3.url);
}
function Pi(t3) {
  return !!t3 && t3[Oi];
}
var to = (t3, r, e, n) => S((i) => (new xn(r, i.targetRouterState, i.currentRouterState, e, n).activate(t3), i)), xn = class {
  constructor(r, e, n, i, s) {
    this.routeReuseStrategy = r, this.futureState = e, this.currState = n, this.forwardEvent = i, this.inputBindingEnabled = s;
  }
  activate(r) {
    let e = this.futureState._root, n = this.currState ? this.currState._root : null;
    this.deactivateChildRoutes(e, n, r), dn(this.futureState.root), this.activateChildRoutes(e, n, r);
  }
  deactivateChildRoutes(r, e, n) {
    let i = de(e);
    r.children.forEach((s) => {
      let o = s.value.outlet;
      this.deactivateRoutes(s, i[o], n), delete i[o];
    }), Object.values(i).forEach((s) => {
      this.deactivateRouteAndItsChildren(s, n);
    });
  }
  deactivateRoutes(r, e, n) {
    let i = r.value, s = e ? e.value : null;
    if (i === s) if (i.component) {
      let o = n.getContext(i.outlet);
      o && this.deactivateChildRoutes(r, e, o.children);
    } else this.deactivateChildRoutes(r, e, n);
    else s && this.deactivateRouteAndItsChildren(e, n);
  }
  deactivateRouteAndItsChildren(r, e) {
    r.value.component && this.routeReuseStrategy.shouldDetach(r.value.snapshot) ? this.detachAndStoreRouteSubtree(r, e) : this.deactivateRouteAndOutlet(r, e);
  }
  detachAndStoreRouteSubtree(r, e) {
    let n = e.getContext(r.value.outlet), i = n && r.value.component ? n.children : e, s = de(r);
    for (let o of Object.values(s)) this.deactivateRouteAndItsChildren(o, i);
    if (n && n.outlet) {
      let o = n.outlet.detach(), c = n.children.onOutletDeactivated();
      this.routeReuseStrategy.store(r.value.snapshot, { componentRef: o, route: r, contexts: c });
    }
  }
  deactivateRouteAndOutlet(r, e) {
    let n = e.getContext(r.value.outlet), i = n && r.value.component ? n.children : e, s = de(r);
    for (let o of Object.values(s)) this.deactivateRouteAndItsChildren(o, i);
    n && (n.outlet && (n.outlet.deactivate(), n.children.onOutletDeactivated()), n.attachRef = null, n.route = null);
  }
  activateChildRoutes(r, e, n) {
    let i = de(e);
    r.children.forEach((s) => {
      this.activateRoutes(s, i[s.value.outlet], n), this.forwardEvent(new An(s.value.snapshot));
    }), r.children.length && this.forwardEvent(new Mn(r.value.snapshot));
  }
  activateRoutes(r, e, n) {
    let i = r.value, s = e ? e.value : null;
    if (dn(i), i === s) if (i.component) {
      let o = n.getOrCreateContext(i.outlet);
      this.activateChildRoutes(r, e, o.children);
    } else this.activateChildRoutes(r, e, n);
    else if (i.component) {
      let o = n.getOrCreateContext(i.outlet);
      if (this.routeReuseStrategy.shouldAttach(i.snapshot)) {
        let c = this.routeReuseStrategy.retrieve(i.snapshot);
        this.routeReuseStrategy.store(i.snapshot, null), o.children.onOutletReAttached(c.contexts), o.attachRef = c.componentRef, o.route = c.route.value, o.outlet && o.outlet.attach(c.componentRef, c.route.value), dn(c.route.value), this.activateChildRoutes(r, null, o.children);
      } else o.attachRef = null, o.route = i, o.outlet && o.outlet.activateWith(i, o.injector), this.activateChildRoutes(r, null, o.children);
    } else this.activateChildRoutes(r, null, n);
  }
}, Pt = class {
  constructor(r) {
    this.path = r, this.route = this.path[this.path.length - 1];
  }
}, ge = class {
  constructor(r, e) {
    this.component = r, this.route = e;
  }
};
function no(t3, r, e) {
  let n = t3._root, i = r ? r._root : null;
  return Le(n, i, e, [n.value]);
}
function ro(t3) {
  let r = t3.routeConfig ? t3.routeConfig.canActivateChild : null;
  return !r || r.length === 0 ? null : { node: t3, guards: r };
}
function Ce(t3, r) {
  let e = /* @__PURE__ */ Symbol(), n = r.get(t3, e);
  return n === e ? typeof t3 == "function" && !nr(t3) ? t3 : r.get(t3) : n;
}
function Le(t3, r, e, n, i = { canDeactivateChecks: [], canActivateChecks: [] }) {
  let s = de(r);
  return t3.children.forEach((o) => {
    io(o, s[o.value.outlet], e, n.concat([o.value]), i), delete s[o.value.outlet];
  }), Object.entries(s).forEach(([o, c]) => $e(c, e.getContext(o), i)), i;
}
function io(t3, r, e, n, i = { canDeactivateChecks: [], canActivateChecks: [] }) {
  let s = t3.value, o = r ? r.value : null, c = e ? e.getContext(t3.value.outlet) : null;
  if (o && s.routeConfig === o.routeConfig) {
    let a = so(o, s, s.routeConfig.runGuardsAndResolvers);
    a ? i.canActivateChecks.push(new Pt(n)) : (s.data = o.data, s._resolvedData = o._resolvedData), s.component ? Le(t3, r, c ? c.children : null, n, i) : Le(t3, r, e, n, i), a && c && c.outlet && c.outlet.isActivated && i.canDeactivateChecks.push(new ge(c.outlet.component, o));
  } else o && $e(r, c, i), i.canActivateChecks.push(new Pt(n)), s.component ? Le(t3, null, c ? c.children : null, n, i) : Le(t3, null, e, n, i);
  return i;
}
function so(t3, r, e) {
  if (typeof e == "function") return e(t3, r);
  switch (e) {
    case "pathParamsChange":
      return !ne(t3.url, r.url);
    case "pathParamsOrQueryParamsChange":
      return !ne(t3.url, r.url) || !H(t3.queryParams, r.queryParams);
    case "always":
      return true;
    case "paramsOrQueryParamsChange":
      return !Pn(t3, r) || !H(t3.queryParams, r.queryParams);
    case "paramsChange":
    default:
      return !Pn(t3, r);
  }
}
function $e(t3, r, e) {
  let n = de(t3), i = t3.value;
  Object.entries(n).forEach(([s, o]) => {
    i.component ? r ? $e(o, r.children.getContext(s), e) : $e(o, null, e) : $e(o, r, e);
  }), i.component ? r && r.outlet && r.outlet.isActivated ? e.canDeactivateChecks.push(new ge(r.outlet.component, i)) : e.canDeactivateChecks.push(new ge(null, i)) : e.canDeactivateChecks.push(new ge(null, i));
}
function Ke(t3) {
  return typeof t3 == "function";
}
function oo(t3) {
  return typeof t3 == "boolean";
}
function ao(t3) {
  return t3 && Ke(t3.canLoad);
}
function co(t3) {
  return t3 && Ke(t3.canActivate);
}
function uo(t3) {
  return t3 && Ke(t3.canActivateChild);
}
function lo(t3) {
  return t3 && Ke(t3.canDeactivate);
}
function ho(t3) {
  return t3 && Ke(t3.canMatch);
}
function Ui(t3) {
  return t3 instanceof Qn || t3?.name === "EmptyError";
}
var yt = /* @__PURE__ */ Symbol("INITIAL_VALUE");
function we() {
  return L((t3) => tt(t3.map((r) => r.pipe(ae(1), er(yt)))).pipe(S((r) => {
    for (let e of r) if (e !== true) {
      if (e === yt) return yt;
      if (e === false || fo(e)) return e;
    }
    return true;
  }), J((r) => r !== yt), ae(1)));
}
function fo(t3) {
  return re(t3) || t3 instanceof Ve;
}
function po(t3, r) {
  return A((e) => {
    let { targetSnapshot: n, currentSnapshot: i, guards: { canActivateChecks: s, canDeactivateChecks: o } } = e;
    return o.length === 0 && s.length === 0 ? f(M(h({}, e), { guardsResult: true })) : go(o, n, i, t3).pipe(A((c) => c && oo(c) ? vo(n, s, t3, r) : f(c)), S((c) => M(h({}, e), { guardsResult: c })));
  });
}
function go(t3, r, e, n) {
  return T(t3).pipe(A((i) => Co(i.component, i.route, e, r, n)), Q((i) => i !== true, true));
}
function vo(t3, r, e, n) {
  return T(r).pipe(oe((i) => Yn(yo(i.route.parent, n), mo(i.route, n), wo(t3, i.path, e), So(t3, i.route, e))), Q((i) => i !== true, true));
}
function mo(t3, r) {
  return t3 !== null && r && r(new Tn(t3)), f(true);
}
function yo(t3, r) {
  return t3 !== null && r && r(new En(t3)), f(true);
}
function So(t3, r, e) {
  let n = r.routeConfig ? r.routeConfig.canActivate : null;
  if (!n || n.length === 0) return f(true);
  let i = n.map((s) => $t(() => {
    let o = Qe(r) ?? e, c = Ce(s, o), a = co(c) ? c.canActivate(r, t3) : z(o, () => c(r, t3));
    return X(a).pipe(Q());
  }));
  return f(i).pipe(we());
}
function wo(t3, r, e) {
  let n = r[r.length - 1], s = r.slice(0, r.length - 1).reverse().map((o) => ro(o)).filter((o) => o !== null).map((o) => $t(() => {
    let c = o.guards.map((a) => {
      let u = Qe(o.node) ?? e, l = Ce(a, u), d = uo(l) ? l.canActivateChild(n, t3) : z(u, () => l(n, t3));
      return X(d).pipe(Q());
    });
    return f(c).pipe(we());
  }));
  return f(s).pipe(we());
}
function Co(t3, r, e, n, i) {
  let s = r && r.routeConfig ? r.routeConfig.canDeactivate : null;
  if (!s || s.length === 0) return f(true);
  let o = s.map((c) => {
    let a = Qe(r) ?? i, u = Ce(c, a), l = lo(u) ? u.canDeactivate(t3, r, e, n) : z(a, () => u(t3, r, e, n));
    return X(l).pipe(Q());
  });
  return f(o).pipe(we());
}
function Ro(t3, r, e, n) {
  let i = r.canLoad;
  if (i === void 0 || i.length === 0) return f(true);
  let s = i.map((o) => {
    let c = Ce(o, t3), a = ao(c) ? c.canLoad(r, e) : z(t3, () => c(r, e));
    return X(a);
  });
  return f(s).pipe(we(), xi(n));
}
function xi(t3) {
  return Wn(I((r) => {
    if (typeof r != "boolean") throw Nt(t3, r);
  }), S((r) => r === true));
}
function bo(t3, r, e, n) {
  let i = r.canMatch;
  if (!i || i.length === 0) return f(true);
  let s = i.map((o) => {
    let c = Ce(o, t3), a = ho(c) ? c.canMatch(r, e) : z(t3, () => c(r, e));
    return X(a);
  });
  return f(s).pipe(we(), xi(n));
}
var qe = class {
  constructor(r) {
    this.segmentGroup = r || null;
  }
}, Ge = class extends Error {
  constructor(r) {
    super(), this.urlTree = r;
  }
};
function he(t3) {
  return be(new qe(t3));
}
function Io(t3) {
  return be(new C(4e3, false));
}
function Eo(t3) {
  return be(Ni(false, O.GuardRejected));
}
var Ln = class {
  constructor(r, e) {
    this.urlSerializer = r, this.urlTree = e;
  }
  lineralizeSegments(r, e) {
    let n = [], i = e.root;
    for (; ; ) {
      if (n = n.concat(i.segments), i.numberOfChildren === 0) return f(n);
      if (i.numberOfChildren > 1 || !i.children[g]) return Io(`${r.redirectTo}`);
      i = i.children[g];
    }
  }
  applyRedirectCommands(r, e, n, i, s) {
    if (typeof e != "string") {
      let c = e, { queryParams: a, fragment: u, routeConfig: l, url: d, outlet: w, params: $, data: E, title: G } = i, x = z(s, () => c({ params: $, data: E, queryParams: a, fragment: u, routeConfig: l, url: d, outlet: w, title: G }));
      if (x instanceof V) throw new Ge(x);
      e = x;
    }
    let o = this.applyRedirectCreateUrlTree(e, this.urlSerializer.parse(e), r, n);
    if (e[0] === "/") throw new Ge(o);
    return o;
  }
  applyRedirectCreateUrlTree(r, e, n, i) {
    let s = this.createSegmentGroup(r, e.root, n, i);
    return new V(s, this.createQueryParams(e.queryParams, this.urlTree.queryParams), e.fragment);
  }
  createQueryParams(r, e) {
    let n = {};
    return Object.entries(r).forEach(([i, s]) => {
      if (typeof s == "string" && s[0] === ":") {
        let c = s.substring(1);
        n[i] = e[c];
      } else n[i] = s;
    }), n;
  }
  createSegmentGroup(r, e, n, i) {
    let s = this.createSegments(r, e.segments, n, i), o = {};
    return Object.entries(e.children).forEach(([c, a]) => {
      o[c] = this.createSegmentGroup(r, a, n, i);
    }), new m(s, o);
  }
  createSegments(r, e, n, i) {
    return e.map((s) => s.path[0] === ":" ? this.findPosParam(r, s, i) : this.findOrReturn(s, n));
  }
  findPosParam(r, e, n) {
    let i = n[e.path.substring(1)];
    if (!i) throw new C(4001, false);
    return i;
  }
  findOrReturn(r, e) {
    let n = 0;
    for (let i of e) {
      if (i.path === r.path) return e.splice(n), i;
      n++;
    }
    return r;
  }
}, _n = { matched: false, consumedSegments: [], remainingSegments: [], parameters: {}, positionalParamSegments: {} };
function Mo(t3, r, e, n, i) {
  let s = Li(t3, r, e);
  return s.matched ? (n = Ws(r, n), bo(n, r, e, i).pipe(S((o) => o === true ? s : h({}, _n)))) : f(s);
}
function Li(t3, r, e) {
  if (r.path === "**") return To(e);
  if (r.path === "") return r.pathMatch === "full" && (t3.hasChildren() || e.length > 0) ? h({}, _n) : { matched: true, consumedSegments: [], remainingSegments: e, parameters: {}, positionalParamSegments: {} };
  let i = (r.matcher || Cs)(e, t3, r);
  if (!i) return h({}, _n);
  let s = {};
  Object.entries(i.posParams ?? {}).forEach(([c, a]) => {
    s[c] = a.path;
  });
  let o = i.consumed.length > 0 ? h(h({}, s), i.consumed[i.consumed.length - 1].parameters) : s;
  return { matched: true, consumedSegments: i.consumed, remainingSegments: e.slice(i.consumed.length), parameters: o, positionalParamSegments: i.posParams ?? {} };
}
function To(t3) {
  return { matched: true, parameters: t3.length > 0 ? pi(t3).parameters : {}, consumedSegments: t3, remainingSegments: [], positionalParamSegments: {} };
}
function ai(t3, r, e, n) {
  return e.length > 0 && Oo(t3, e, n) ? { segmentGroup: new m(r, Do(n, new m(e, t3.children))), slicedSegments: [] } : e.length === 0 && No(t3, e, n) ? { segmentGroup: new m(t3.segments, Ao(t3, e, n, t3.children)), slicedSegments: e } : { segmentGroup: new m(t3.segments, t3.children), slicedSegments: e };
}
function Ao(t3, r, e, n) {
  let i = {};
  for (let s of e) if (_t(t3, r, s) && !n[j(s)]) {
    let o = new m([], {});
    i[j(s)] = o;
  }
  return h(h({}, n), i);
}
function Do(t3, r) {
  let e = {};
  e[g] = r;
  for (let n of t3) if (n.path === "" && j(n) !== g) {
    let i = new m([], {});
    e[j(n)] = i;
  }
  return e;
}
function Oo(t3, r, e) {
  return e.some((n) => _t(t3, r, n) && j(n) !== g);
}
function No(t3, r, e) {
  return e.some((n) => _t(t3, r, n));
}
function _t(t3, r, e) {
  return (t3.hasChildren() || r.length > 0) && e.pathMatch === "full" ? false : e.path === "";
}
function Po(t3, r, e) {
  return r.length === 0 && !t3.children[e];
}
var jn = class {
};
function Uo(t3, r, e, n, i, s, o = "emptyOnly") {
  return new kn(t3, r, e, n, i, o, s).recognize();
}
var xo = 31, kn = class {
  constructor(r, e, n, i, s, o, c) {
    this.injector = r, this.configLoader = e, this.rootComponentType = n, this.config = i, this.urlTree = s, this.paramsInheritanceStrategy = o, this.urlSerializer = c, this.applyRedirects = new Ln(this.urlSerializer, this.urlTree), this.absoluteRedirectCount = 0, this.allowRedirects = true;
  }
  noMatchError(r) {
    return new C(4002, `'${r.segmentGroup}'`);
  }
  recognize() {
    let r = ai(this.urlTree.root, [], [], this.config).segmentGroup;
    return this.match(r).pipe(S(({ children: e, rootSnapshot: n }) => {
      let i = new D(n, e), s = new Ot("", i), o = zs(n, [], this.urlTree.queryParams, this.urlTree.fragment);
      return o.queryParams = this.urlTree.queryParams, s.url = this.urlSerializer.serialize(o), { state: s, tree: o };
    }));
  }
  match(r) {
    let e = new pe([], Object.freeze({}), Object.freeze(h({}, this.urlTree.queryParams)), this.urlTree.fragment, Object.freeze({}), g, this.rootComponentType, null, {});
    return this.processSegmentGroup(this.injector, this.config, r, g, e).pipe(S((n) => ({ children: n, rootSnapshot: e })), se((n) => {
      if (n instanceof Ge) return this.urlTree = n.urlTree, this.match(n.urlTree.root);
      throw n instanceof qe ? this.noMatchError(n) : n;
    }));
  }
  processSegmentGroup(r, e, n, i, s) {
    return n.segments.length === 0 && n.hasChildren() ? this.processChildren(r, e, n, s) : this.processSegment(r, e, n, n.segments, i, true, s).pipe(S((o) => o instanceof D ? [o] : []));
  }
  processChildren(r, e, n, i) {
    let s = [];
    for (let o of Object.keys(n.children)) o === "primary" ? s.unshift(o) : s.push(o);
    return T(s).pipe(oe((o) => {
      let c = n.children[o], a = Zs(e, o);
      return this.processSegmentGroup(r, a, c, o, i);
    }), Jn((o, c) => (o.push(...c), o)), zt(null), Xn(), A((o) => {
      if (o === null) return he(n);
      let c = _i(o);
      return Lo(c), f(c);
    }));
  }
  processSegment(r, e, n, i, s, o, c) {
    return T(e).pipe(oe((a) => this.processSegmentAgainstRoute(a._injector ?? r, e, a, n, i, s, o, c).pipe(se((u) => {
      if (u instanceof qe) return f(null);
      throw u;
    }))), Q((a) => !!a), se((a) => {
      if (Ui(a)) return Po(n, i, s) ? f(new jn()) : he(n);
      throw a;
    }));
  }
  processSegmentAgainstRoute(r, e, n, i, s, o, c, a) {
    return j(n) !== o && (o === g || !_t(i, s, n)) ? he(i) : n.redirectTo === void 0 ? this.matchSegmentAgainstRoute(r, i, n, s, o, a) : this.allowRedirects && c ? this.expandSegmentAgainstRouteUsingRedirect(r, i, e, n, s, o, a) : he(i);
  }
  expandSegmentAgainstRouteUsingRedirect(r, e, n, i, s, o, c) {
    let { matched: a, parameters: u, consumedSegments: l, positionalParamSegments: d, remainingSegments: w } = Li(e, i, s);
    if (!a) return he(e);
    typeof i.redirectTo == "string" && i.redirectTo[0] === "/" && (this.absoluteRedirectCount++, this.absoluteRedirectCount > xo && (this.allowRedirects = false));
    let $ = new pe(s, u, Object.freeze(h({}, this.urlTree.queryParams)), this.urlTree.fragment, ci(i), j(i), i.component ?? i._loadedComponent ?? null, i, ui(i)), E = Dt($, c, this.paramsInheritanceStrategy);
    $.params = Object.freeze(E.params), $.data = Object.freeze(E.data);
    let G = this.applyRedirects.applyRedirectCommands(l, i.redirectTo, d, $, r);
    return this.applyRedirects.lineralizeSegments(i, G).pipe(A((x) => this.processSegment(r, n, e, x.concat(w), o, false, c)));
  }
  matchSegmentAgainstRoute(r, e, n, i, s, o) {
    let c = Mo(e, n, i, r, this.urlSerializer);
    return n.path === "**" && (e.children = {}), c.pipe(L((a) => a.matched ? (r = n._injector ?? r, this.getChildConfig(r, n, i).pipe(L(({ routes: u }) => {
      let l = n._loadedInjector ?? r, { parameters: d, consumedSegments: w, remainingSegments: $ } = a, E = new pe(w, d, Object.freeze(h({}, this.urlTree.queryParams)), this.urlTree.fragment, ci(n), j(n), n.component ?? n._loadedComponent ?? null, n, ui(n)), G = Dt(E, o, this.paramsInheritanceStrategy);
      E.params = Object.freeze(G.params), E.data = Object.freeze(G.data);
      let { segmentGroup: x, slicedSegments: Re } = ai(e, w, $, u);
      if (Re.length === 0 && x.hasChildren()) return this.processChildren(l, u, x, E).pipe(S((et) => new D(E, et)));
      if (u.length === 0 && Re.length === 0) return f(new D(E, []));
      let Wi = j(n) === s;
      return this.processSegment(l, u, x, Re, Wi ? g : s, true, E).pipe(S((et) => new D(E, et instanceof D ? [et] : [])));
    }))) : he(e)));
  }
  getChildConfig(r, e, n) {
    return e.children ? f({ routes: e.children, injector: r }) : e.loadChildren ? e._loadedRoutes !== void 0 ? f({ routes: e._loadedRoutes, injector: e._loadedInjector }) : Ro(r, e, n, this.urlSerializer).pipe(A((i) => i ? this.configLoader.loadChildren(r, e).pipe(I((s) => {
      e._loadedRoutes = s.routes, e._loadedInjector = s.injector;
    })) : Eo(e))) : f({ routes: [], injector: r });
  }
};
function Lo(t3) {
  t3.sort((r, e) => r.value.outlet === g ? -1 : e.value.outlet === g ? 1 : r.value.outlet.localeCompare(e.value.outlet));
}
function _o(t3) {
  let r = t3.value.routeConfig;
  return r && r.path === "";
}
function _i(t3) {
  let r = [], e = /* @__PURE__ */ new Set();
  for (let n of t3) {
    if (!_o(n)) {
      r.push(n);
      continue;
    }
    let i = r.find((s) => n.value.routeConfig === s.value.routeConfig);
    i !== void 0 ? (i.children.push(...n.children), e.add(i)) : r.push(n);
  }
  for (let n of e) {
    let i = _i(n.children);
    r.push(new D(n.value, i));
  }
  return r.filter((n) => !e.has(n));
}
function ci(t3) {
  return t3.data || {};
}
function ui(t3) {
  return t3.resolve || {};
}
function jo(t3, r, e, n, i, s) {
  return A((o) => Uo(t3, r, e, n, o.extractedUrl, i, s).pipe(S(({ state: c, tree: a }) => M(h({}, o), { targetSnapshot: c, urlAfterRedirects: a }))));
}
function ko(t3, r) {
  return A((e) => {
    let { targetSnapshot: n, guards: { canActivateChecks: i } } = e;
    if (!i.length) return f(e);
    let s = new Set(i.map((a) => a.route)), o = /* @__PURE__ */ new Set();
    for (let a of s) if (!o.has(a)) for (let u of ji(a)) o.add(u);
    let c = 0;
    return T(o).pipe(oe((a) => s.has(a) ? $o(a, n, t3, r) : (a.data = Dt(a, a.parent, t3).resolve, f(void 0))), I(() => c++), Ft(1), A((a) => c === o.size ? f(e) : Z));
  });
}
function ji(t3) {
  let r = t3.children.map((e) => ji(e)).flat();
  return [t3, ...r];
}
function $o(t3, r, e, n) {
  let i = t3.routeConfig, s = t3._resolve;
  return i?.title !== void 0 && !Di(i) && (s[We] = i.title), zo(s, t3, r, n).pipe(S((o) => (t3._resolvedData = o, t3.data = Dt(t3, t3.parent, e).resolve, null)));
}
function zo(t3, r, e, n) {
  let i = gn(t3);
  if (i.length === 0) return f({});
  let s = {};
  return T(i).pipe(A((o) => Fo(t3[o], r, e, n).pipe(Q(), I((c) => {
    if (c instanceof Ve) throw Nt(new me(), c);
    s[o] = c;
  }))), Ft(1), Kn(s), se((o) => Ui(o) ? Z : be(o)));
}
function Fo(t3, r, e, n) {
  let i = Qe(r) ?? n, s = Ce(t3, i), o = s.resolve ? s.resolve(r, e) : z(i, () => s(r, e));
  return X(o);
}
function fn(t3) {
  return L((r) => {
    let e = t3(r);
    return e ? T(e).pipe(S(() => r)) : f(r);
  });
}
var ki = (() => {
  class t3 {
    buildTitle(e) {
      let n, i = e.root;
      for (; i !== void 0; ) n = this.getResolvedTitleForRoute(i) ?? n, i = i.children.find((s) => s.outlet === g);
      return n;
    }
    getResolvedTitleForRoute(e) {
      return e.data[We];
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: () => p(Ho), providedIn: "root" });
    }
  }
  return t3;
})(), Ho = (() => {
  class t3 extends ki {
    constructor(e) {
      super(), this.title = e;
    }
    updateTitle(e) {
      let n = this.buildTitle(e);
      n !== void 0 && this.title.setTitle(n);
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(v(ti));
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac, providedIn: "root" });
    }
  }
  return t3;
})(), Xe = new b("", { providedIn: "root", factory: () => ({}) }), Bo = (() => {
  class t3 {
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275cmp = ir({ type: t3, selectors: [["ng-component"]], standalone: true, features: [Or], decls: 1, vars: 0, template: function(n, i) {
        n & 1 && Er(0, "router-outlet");
      }, dependencies: [Ys], encapsulation: 2 });
    }
  }
  return t3;
})();
function Fn(t3) {
  let r = t3.children && t3.children.map(Fn), e = r ? M(h({}, t3), { children: r }) : h({}, t3);
  return !e.component && !e.loadComponent && (r || e.loadChildren) && e.outlet && e.outlet !== g && (e.component = Bo), e;
}
var Ut = new b(""), Hn = (() => {
  class t3 {
    constructor() {
      this.componentLoaders = /* @__PURE__ */ new WeakMap(), this.childrenLoaders = /* @__PURE__ */ new WeakMap(), this.compiler = p(ht);
    }
    loadComponent(e) {
      if (this.componentLoaders.get(e)) return this.componentLoaders.get(e);
      if (e._loadedComponent) return f(e._loadedComponent);
      this.onLoadStartListener && this.onLoadStartListener(e);
      let n = X(e.loadComponent()).pipe(S($i), I((s) => {
        this.onLoadEndListener && this.onLoadEndListener(e), e._loadedComponent = s;
      }), nt(() => {
        this.componentLoaders.delete(e);
      })), i = new kt(n, () => new W()).pipe(jt());
      return this.componentLoaders.set(e, i), i;
    }
    loadChildren(e, n) {
      if (this.childrenLoaders.get(n)) return this.childrenLoaders.get(n);
      if (n._loadedRoutes) return f({ routes: n._loadedRoutes, injector: n._loadedInjector });
      this.onLoadStartListener && this.onLoadStartListener(n);
      let s = Vo(n, this.compiler, e, this.onLoadEndListener).pipe(nt(() => {
        this.childrenLoaders.delete(n);
      })), o = new kt(s, () => new W()).pipe(jt());
      return this.childrenLoaders.set(n, o), o;
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac, providedIn: "root" });
    }
  }
  return t3;
})();
function Vo(t3, r, e, n) {
  return X(t3.loadChildren()).pipe(S($i), A((i) => i instanceof Rr || Array.isArray(i) ? f(i) : T(r.compileModuleAsync(i))), S((i) => {
    n && n(t3);
    let s, o, c = false;
    return Array.isArray(i) ? (o = i, c = true) : (s = i.create(e).injector, o = s.get(Ut, [], { optional: true, self: true }).flat()), { routes: o.map(Fn), injector: s };
  }));
}
function qo(t3) {
  return t3 && typeof t3 == "object" && "default" in t3;
}
function $i(t3) {
  return qo(t3) ? t3.default : t3;
}
var Bn = (() => {
  class t3 {
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: () => p(Go), providedIn: "root" });
    }
  }
  return t3;
})(), Go = (() => {
  class t3 {
    shouldProcessUrl(e) {
      return true;
    }
    extract(e) {
      return e;
    }
    merge(e, n) {
      return e;
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac, providedIn: "root" });
    }
  }
  return t3;
})(), zi = new b(""), Fi = new b("");
function Wo(t3, r, e) {
  let n = t3.get(Fi), i = t3.get(P);
  return t3.get(F).runOutsideAngular(() => {
    if (!i.startViewTransition || n.skipNextTransition) return n.skipNextTransition = false, new Promise((u) => setTimeout(u));
    let s, o = new Promise((u) => {
      s = u;
    }), c = i.startViewTransition(() => (s(), Zo(t3))), { onViewTransitionCreated: a } = n;
    return a && z(t3, () => a({ transition: c, from: r, to: e })), o;
  });
}
function Zo(t3) {
  return new Promise((r) => {
    br({ read: () => setTimeout(r) }, { injector: t3 });
  });
}
var Qo = new b(""), Vn = (() => {
  class t3 {
    get hasRequestedNavigation() {
      return this.navigationId !== 0;
    }
    constructor() {
      this.currentNavigation = null, this.currentTransition = null, this.lastSuccessfulNavigation = null, this.events = new W(), this.transitionAbortSubject = new W(), this.configLoader = p(Hn), this.environmentInjector = p(Me), this.urlSerializer = p(Ze), this.rootContexts = p(Ye), this.location = p(Oe), this.inputBindingEnabled = p(Lt, { optional: true }) !== null, this.titleStrategy = p(ki), this.options = p(Xe, { optional: true }) || {}, this.paramsInheritanceStrategy = this.options.paramsInheritanceStrategy || "emptyOnly", this.urlHandlingStrategy = p(Bn), this.createViewTransition = p(zi, { optional: true }), this.navigationErrorHandler = p(Qo, { optional: true }), this.navigationId = 0, this.afterPreactivation = () => f(void 0), this.rootComponentType = null;
      let e = (i) => this.events.next(new bn(i)), n = (i) => this.events.next(new In(i));
      this.configLoader.onLoadEndListener = n, this.configLoader.onLoadStartListener = e;
    }
    complete() {
      this.transitions?.complete();
    }
    handleNavigationRequest(e) {
      let n = ++this.navigationId;
      this.transitions?.next(M(h(h({}, this.transitions.value), e), { id: n }));
    }
    setupNavigations(e, n, i) {
      return this.transitions = new N({ id: 0, currentUrlTree: n, currentRawUrl: n, extractedUrl: this.urlHandlingStrategy.extract(n), urlAfterRedirects: this.urlHandlingStrategy.extract(n), rawUrl: n, extras: {}, resolve: () => {
      }, reject: () => {
      }, promise: Promise.resolve(true), source: ke, restoredState: null, currentSnapshot: i.snapshot, targetSnapshot: null, currentRouterState: i, targetRouterState: null, guards: { canActivateChecks: [], canDeactivateChecks: [] }, guardsResult: null }), this.transitions.pipe(J((s) => s.id !== 0), S((s) => M(h({}, s), { extractedUrl: this.urlHandlingStrategy.extract(s.rawUrl) })), L((s) => {
        let o = false, c = false;
        return f(s).pipe(L((a) => {
          if (this.navigationId > s.id) return this.cancelNavigationTransition(s, "", O.SupersededByNewNavigation), Z;
          this.currentTransition = s, this.currentNavigation = { id: a.id, initialUrl: a.rawUrl, extractedUrl: a.extractedUrl, targetBrowserUrl: typeof a.extras.browserUrl == "string" ? this.urlSerializer.parse(a.extras.browserUrl) : a.extras.browserUrl, trigger: a.source, extras: a.extras, previousNavigation: this.lastSuccessfulNavigation ? M(h({}, this.lastSuccessfulNavigation), { previousNavigation: null }) : null };
          let u = !e.navigated || this.isUpdatingInternalState() || this.isUpdatedBrowserUrl(), l = a.extras.onSameUrlNavigation ?? e.onSameUrlNavigation;
          if (!u && l !== "reload") {
            let d = "";
            return this.events.next(new K(a.id, this.urlSerializer.serialize(a.rawUrl), d, It.IgnoredSameUrlNavigation)), a.resolve(false), Z;
          }
          if (this.urlHandlingStrategy.shouldProcessUrl(a.rawUrl)) return f(a).pipe(L((d) => {
            let w = this.transitions?.getValue();
            return this.events.next(new ye(d.id, this.urlSerializer.serialize(d.extractedUrl), d.source, d.restoredState)), w !== this.transitions?.getValue() ? Z : Promise.resolve(d);
          }), jo(this.environmentInjector, this.configLoader, this.rootComponentType, e.config, this.urlSerializer, this.paramsInheritanceStrategy), I((d) => {
            s.targetSnapshot = d.targetSnapshot, s.urlAfterRedirects = d.urlAfterRedirects, this.currentNavigation = M(h({}, this.currentNavigation), { finalUrl: d.urlAfterRedirects });
            let w = new Et(d.id, this.urlSerializer.serialize(d.extractedUrl), this.urlSerializer.serialize(d.urlAfterRedirects), d.targetSnapshot);
            this.events.next(w);
          }));
          if (u && this.urlHandlingStrategy.shouldProcessUrl(a.currentRawUrl)) {
            let { id: d, extractedUrl: w, source: $, restoredState: E, extras: G } = a, x = new ye(d, this.urlSerializer.serialize(w), $, E);
            this.events.next(x);
            let Re = Ti(this.rootComponentType).snapshot;
            return this.currentTransition = s = M(h({}, a), { targetSnapshot: Re, urlAfterRedirects: w, extras: M(h({}, G), { skipLocationChange: false, replaceUrl: false }) }), this.currentNavigation.finalUrl = w, f(s);
          } else {
            let d = "";
            return this.events.next(new K(a.id, this.urlSerializer.serialize(a.extractedUrl), d, It.IgnoredByUrlHandlingStrategy)), a.resolve(false), Z;
          }
        }), I((a) => {
          let u = new Sn(a.id, this.urlSerializer.serialize(a.extractedUrl), this.urlSerializer.serialize(a.urlAfterRedirects), a.targetSnapshot);
          this.events.next(u);
        }), S((a) => (this.currentTransition = s = M(h({}, a), { guards: no(a.targetSnapshot, a.currentSnapshot, this.rootContexts) }), s)), po(this.environmentInjector, (a) => this.events.next(a)), I((a) => {
          if (s.guardsResult = a.guardsResult, a.guardsResult && typeof a.guardsResult != "boolean") throw Nt(this.urlSerializer, a.guardsResult);
          let u = new wn(a.id, this.urlSerializer.serialize(a.extractedUrl), this.urlSerializer.serialize(a.urlAfterRedirects), a.targetSnapshot, !!a.guardsResult);
          this.events.next(u);
        }), J((a) => a.guardsResult ? true : (this.cancelNavigationTransition(a, "", O.GuardRejected), false)), fn((a) => {
          if (a.guards.canActivateChecks.length) return f(a).pipe(I((u) => {
            let l = new Cn(u.id, this.urlSerializer.serialize(u.extractedUrl), this.urlSerializer.serialize(u.urlAfterRedirects), u.targetSnapshot);
            this.events.next(l);
          }), L((u) => {
            let l = false;
            return f(u).pipe(ko(this.paramsInheritanceStrategy, this.environmentInjector), I({ next: () => l = true, complete: () => {
              l || this.cancelNavigationTransition(u, "", O.NoDataFromResolver);
            } }));
          }), I((u) => {
            let l = new Rn(u.id, this.urlSerializer.serialize(u.extractedUrl), this.urlSerializer.serialize(u.urlAfterRedirects), u.targetSnapshot);
            this.events.next(l);
          }));
        }), fn((a) => {
          let u = (l) => {
            let d = [];
            l.routeConfig?.loadComponent && !l.routeConfig._loadedComponent && d.push(this.configLoader.loadComponent(l.routeConfig).pipe(I((w) => {
              l.component = w;
            }), S(() => {
            })));
            for (let w of l.children) d.push(...u(w));
            return d;
          };
          return tt(u(a.targetSnapshot.root)).pipe(zt(null), ae(1));
        }), fn(() => this.afterPreactivation()), L(() => {
          let { currentSnapshot: a, targetSnapshot: u } = s, l = this.createViewTransition?.(this.environmentInjector, a.root, u.root);
          return l ? T(l).pipe(S(() => s)) : f(s);
        }), S((a) => {
          let u = Ks(e.routeReuseStrategy, a.targetSnapshot, a.currentRouterState);
          return this.currentTransition = s = M(h({}, a), { targetRouterState: u }), this.currentNavigation.targetRouterState = u, s;
        }), I(() => {
          this.events.next(new He());
        }), to(this.rootContexts, e.routeReuseStrategy, (a) => this.events.next(a), this.inputBindingEnabled), ae(1), I({ next: (a) => {
          o = true, this.lastSuccessfulNavigation = this.currentNavigation, this.events.next(new k(a.id, this.urlSerializer.serialize(a.extractedUrl), this.urlSerializer.serialize(a.urlAfterRedirects))), this.titleStrategy?.updateTitle(a.targetRouterState.snapshot), a.resolve(true);
        }, complete: () => {
          o = true;
        } }), tr(this.transitionAbortSubject.pipe(I((a) => {
          throw a;
        }))), nt(() => {
          !o && !c && this.cancelNavigationTransition(s, "", O.SupersededByNewNavigation), this.currentTransition?.id === s.id && (this.currentNavigation = null, this.currentTransition = null);
        }), se((a) => {
          if (c = true, Pi(a)) this.events.next(new B(s.id, this.urlSerializer.serialize(s.extractedUrl), a.message, a.cancellationCode)), eo(a) ? this.events.next(new Se(a.url, a.navigationBehaviorOptions)) : s.resolve(false);
          else {
            let u = new Fe(s.id, this.urlSerializer.serialize(s.extractedUrl), a, s.targetSnapshot ?? void 0);
            try {
              let l = z(this.environmentInjector, () => this.navigationErrorHandler?.(u));
              if (l instanceof Ve) {
                let { message: d, cancellationCode: w } = Nt(this.urlSerializer, l);
                this.events.next(new B(s.id, this.urlSerializer.serialize(s.extractedUrl), d, w)), this.events.next(new Se(l.redirectTo, l.navigationBehaviorOptions));
              } else {
                this.events.next(u);
                let d = e.errorHandler(a);
                s.resolve(!!d);
              }
            } catch (l) {
              this.options.resolveNavigationPromiseOnError ? s.resolve(false) : s.reject(l);
            }
          }
          return Z;
        }));
      }));
    }
    cancelNavigationTransition(e, n, i) {
      let s = new B(e.id, this.urlSerializer.serialize(e.extractedUrl), n, i);
      this.events.next(s), e.resolve(false);
    }
    isUpdatingInternalState() {
      return this.currentTransition?.extractedUrl.toString() !== this.currentTransition?.currentUrlTree.toString();
    }
    isUpdatedBrowserUrl() {
      let e = this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(true))), n = this.currentNavigation?.targetBrowserUrl ?? this.currentNavigation?.extractedUrl;
      return e.toString() !== n?.toString() && !this.currentNavigation?.extras.skipLocationChange;
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac, providedIn: "root" });
    }
  }
  return t3;
})();
function Yo(t3) {
  return t3 !== ke;
}
var Ko = (() => {
  class t3 {
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: () => p(Xo), providedIn: "root" });
    }
  }
  return t3;
})(), $n = class {
  shouldDetach(r) {
    return false;
  }
  store(r, e) {
  }
  shouldAttach(r) {
    return false;
  }
  retrieve(r) {
    return null;
  }
  shouldReuseRoute(r, e) {
    return r.routeConfig === e.routeConfig;
  }
}, Xo = (() => {
  class t3 extends $n {
    static {
      this.\u0275fac = /* @__PURE__ */ (() => {
        let e;
        return function(i) {
          return (e || (e = Vt(t3)))(i || t3);
        };
      })();
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac, providedIn: "root" });
    }
  }
  return t3;
})(), Hi = (() => {
  class t3 {
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: () => p(Jo), providedIn: "root" });
    }
  }
  return t3;
})(), Jo = (() => {
  class t3 extends Hi {
    constructor() {
      super(...arguments), this.location = p(Oe), this.urlSerializer = p(Ze), this.options = p(Xe, { optional: true }) || {}, this.canceledNavigationResolution = this.options.canceledNavigationResolution || "replace", this.urlHandlingStrategy = p(Bn), this.urlUpdateStrategy = this.options.urlUpdateStrategy || "deferred", this.currentUrlTree = new V(), this.rawUrlTree = this.currentUrlTree, this.currentPageId = 0, this.lastSuccessfulId = -1, this.routerState = Ti(null), this.stateMemento = this.createStateMemento();
    }
    getCurrentUrlTree() {
      return this.currentUrlTree;
    }
    getRawUrlTree() {
      return this.rawUrlTree;
    }
    restoredState() {
      return this.location.getState();
    }
    get browserPageId() {
      return this.canceledNavigationResolution !== "computed" ? this.currentPageId : this.restoredState()?.\u0275routerPageId ?? this.currentPageId;
    }
    getRouterState() {
      return this.routerState;
    }
    createStateMemento() {
      return { rawUrlTree: this.rawUrlTree, currentUrlTree: this.currentUrlTree, routerState: this.routerState };
    }
    registerNonRouterCurrentEntryChangeListener(e) {
      return this.location.subscribe((n) => {
        n.type === "popstate" && e(n.url, n.state);
      });
    }
    handleRouterEvent(e, n) {
      if (e instanceof ye) this.stateMemento = this.createStateMemento();
      else if (e instanceof K) this.rawUrlTree = n.initialUrl;
      else if (e instanceof Et) {
        if (this.urlUpdateStrategy === "eager" && !n.extras.skipLocationChange) {
          let i = this.urlHandlingStrategy.merge(n.finalUrl, n.initialUrl);
          this.setBrowserUrl(n.targetBrowserUrl ?? i, n);
        }
      } else e instanceof He ? (this.currentUrlTree = n.finalUrl, this.rawUrlTree = this.urlHandlingStrategy.merge(n.finalUrl, n.initialUrl), this.routerState = n.targetRouterState, this.urlUpdateStrategy === "deferred" && !n.extras.skipLocationChange && this.setBrowserUrl(n.targetBrowserUrl ?? this.rawUrlTree, n)) : e instanceof B && (e.code === O.GuardRejected || e.code === O.NoDataFromResolver) ? this.restoreHistory(n) : e instanceof Fe ? this.restoreHistory(n, true) : e instanceof k && (this.lastSuccessfulId = e.id, this.currentPageId = this.browserPageId);
    }
    setBrowserUrl(e, n) {
      let i = e instanceof V ? this.urlSerializer.serialize(e) : e;
      if (this.location.isCurrentPathEqualTo(i) || n.extras.replaceUrl) {
        let s = this.browserPageId, o = h(h({}, n.extras.state), this.generateNgRouterState(n.id, s));
        this.location.replaceState(i, "", o);
      } else {
        let s = h(h({}, n.extras.state), this.generateNgRouterState(n.id, this.browserPageId + 1));
        this.location.go(i, "", s);
      }
    }
    restoreHistory(e, n = false) {
      if (this.canceledNavigationResolution === "computed") {
        let i = this.browserPageId, s = this.currentPageId - i;
        s !== 0 ? this.location.historyGo(s) : this.currentUrlTree === e.finalUrl && s === 0 && (this.resetState(e), this.resetUrlToCurrentUrlTree());
      } else this.canceledNavigationResolution === "replace" && (n && this.resetState(e), this.resetUrlToCurrentUrlTree());
    }
    resetState(e) {
      this.routerState = this.stateMemento.routerState, this.currentUrlTree = this.stateMemento.currentUrlTree, this.rawUrlTree = this.urlHandlingStrategy.merge(this.currentUrlTree, e.finalUrl ?? this.rawUrlTree);
    }
    resetUrlToCurrentUrlTree() {
      this.location.replaceState(this.urlSerializer.serialize(this.rawUrlTree), "", this.generateNgRouterState(this.lastSuccessfulId, this.currentPageId));
    }
    generateNgRouterState(e, n) {
      return this.canceledNavigationResolution === "computed" ? { navigationId: e, \u0275routerPageId: n } : { navigationId: e };
    }
    static {
      this.\u0275fac = /* @__PURE__ */ (() => {
        let e;
        return function(i) {
          return (e || (e = Vt(t3)))(i || t3);
        };
      })();
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac, providedIn: "root" });
    }
  }
  return t3;
})(), _e = (function(t3) {
  return t3[t3.COMPLETE = 0] = "COMPLETE", t3[t3.FAILED = 1] = "FAILED", t3[t3.REDIRECTING = 2] = "REDIRECTING", t3;
})(_e || {});
function Bi(t3, r) {
  t3.events.pipe(J((e) => e instanceof k || e instanceof B || e instanceof Fe || e instanceof K), S((e) => e instanceof k || e instanceof K ? _e.COMPLETE : (e instanceof B ? e.code === O.Redirect || e.code === O.SupersededByNewNavigation : false) ? _e.REDIRECTING : _e.FAILED), J((e) => e !== _e.REDIRECTING), ae(1)).subscribe(() => {
    r();
  });
}
function ea(t3) {
  throw t3;
}
var ta = { paths: "exact", fragment: "ignored", matrixParams: "ignored", queryParams: "exact" }, na = { paths: "subset", fragment: "ignored", matrixParams: "ignored", queryParams: "subset" }, q = (() => {
  class t3 {
    get currentUrlTree() {
      return this.stateManager.getCurrentUrlTree();
    }
    get rawUrlTree() {
      return this.stateManager.getRawUrlTree();
    }
    get events() {
      return this._events;
    }
    get routerState() {
      return this.stateManager.getRouterState();
    }
    constructor() {
      this.disposed = false, this.console = p(ct), this.stateManager = p(Hi), this.options = p(Xe, { optional: true }) || {}, this.pendingTasks = p(ar), this.urlUpdateStrategy = this.options.urlUpdateStrategy || "deferred", this.navigationTransitions = p(Vn), this.urlSerializer = p(Ze), this.location = p(Oe), this.urlHandlingStrategy = p(Bn), this._events = new W(), this.errorHandler = this.options.errorHandler || ea, this.navigated = false, this.routeReuseStrategy = p(Ko), this.onSameUrlNavigation = this.options.onSameUrlNavigation || "ignore", this.config = p(Ut, { optional: true })?.flat() ?? [], this.componentInputBindingEnabled = !!p(Lt, { optional: true }), this.eventsSubscription = new Gn(), this.resetConfig(this.config), this.navigationTransitions.setupNavigations(this, this.currentUrlTree, this.routerState).subscribe({ error: (e) => {
        this.console.warn(e);
      } }), this.subscribeToNavigationEvents();
    }
    subscribeToNavigationEvents() {
      let e = this.navigationTransitions.events.subscribe((n) => {
        try {
          let i = this.navigationTransitions.currentTransition, s = this.navigationTransitions.currentNavigation;
          if (i !== null && s !== null) {
            if (this.stateManager.handleRouterEvent(n, s), n instanceof B && n.code !== O.Redirect && n.code !== O.SupersededByNewNavigation) this.navigated = true;
            else if (n instanceof k) this.navigated = true;
            else if (n instanceof Se) {
              let o = n.navigationBehaviorOptions, c = this.urlHandlingStrategy.merge(n.url, i.currentRawUrl), a = h({ browserUrl: i.extras.browserUrl, info: i.extras.info, skipLocationChange: i.extras.skipLocationChange, replaceUrl: i.extras.replaceUrl || this.urlUpdateStrategy === "eager" || Yo(i.source) }, o);
              this.scheduleNavigation(c, ke, null, a, { resolve: i.resolve, reject: i.reject, promise: i.promise });
            }
          }
          ia(n) && this._events.next(n);
        } catch (i) {
          this.navigationTransitions.transitionAbortSubject.next(i);
        }
      });
      this.eventsSubscription.add(e);
    }
    resetRootComponentType(e) {
      this.routerState.root.component = e, this.navigationTransitions.rootComponentType = e;
    }
    initialNavigation() {
      this.setUpLocationChangeListener(), this.navigationTransitions.hasRequestedNavigation || this.navigateToSyncWithBrowser(this.location.path(true), ke, this.stateManager.restoredState());
    }
    setUpLocationChangeListener() {
      this.nonRouterCurrentEntryChangeSubscription ??= this.stateManager.registerNonRouterCurrentEntryChangeListener((e, n) => {
        setTimeout(() => {
          this.navigateToSyncWithBrowser(e, "popstate", n);
        }, 0);
      });
    }
    navigateToSyncWithBrowser(e, n, i) {
      let s = { replaceUrl: true }, o = i?.navigationId ? i : null;
      if (i) {
        let a = h({}, i);
        delete a.navigationId, delete a.\u0275routerPageId, Object.keys(a).length !== 0 && (s.state = a);
      }
      let c = this.parseUrl(e);
      this.scheduleNavigation(c, n, o, s);
    }
    get url() {
      return this.serializeUrl(this.currentUrlTree);
    }
    getCurrentNavigation() {
      return this.navigationTransitions.currentNavigation;
    }
    get lastSuccessfulNavigation() {
      return this.navigationTransitions.lastSuccessfulNavigation;
    }
    resetConfig(e) {
      this.config = e.map(Fn), this.navigated = false;
    }
    ngOnDestroy() {
      this.dispose();
    }
    dispose() {
      this.navigationTransitions.complete(), this.nonRouterCurrentEntryChangeSubscription && (this.nonRouterCurrentEntryChangeSubscription.unsubscribe(), this.nonRouterCurrentEntryChangeSubscription = void 0), this.disposed = true, this.eventsSubscription.unsubscribe();
    }
    createUrlTree(e, n = {}) {
      let { relativeTo: i, queryParams: s, fragment: o, queryParamsHandling: c, preserveFragment: a } = n, u = a ? this.currentUrlTree.fragment : o, l = null;
      switch (c ?? this.options.defaultQueryParamsHandling) {
        case "merge":
          l = h(h({}, this.currentUrlTree.queryParams), s);
          break;
        case "preserve":
          l = this.currentUrlTree.queryParams;
          break;
        default:
          l = s || null;
      }
      l !== null && (l = this.removeEmptyProps(l));
      let d;
      try {
        let w = i ? i.snapshot : this.routerState.snapshot.root;
        d = bi(w);
      } catch {
        (typeof e[0] != "string" || e[0][0] !== "/") && (e = []), d = this.currentUrlTree.root;
      }
      return Ii(d, e, l, u ?? null);
    }
    navigateByUrl(e, n = { skipLocationChange: false }) {
      let i = re(e) ? e : this.parseUrl(e), s = this.urlHandlingStrategy.merge(i, this.rawUrlTree);
      return this.scheduleNavigation(s, ke, null, n);
    }
    navigate(e, n = { skipLocationChange: false }) {
      return ra(e), this.navigateByUrl(this.createUrlTree(e, n), n);
    }
    serializeUrl(e) {
      return this.urlSerializer.serialize(e);
    }
    parseUrl(e) {
      try {
        return this.urlSerializer.parse(e);
      } catch {
        return this.urlSerializer.parse("/");
      }
    }
    isActive(e, n) {
      let i;
      if (n === true ? i = h({}, ta) : n === false ? i = h({}, na) : i = n, re(e)) return ni(this.currentUrlTree, e, i);
      let s = this.parseUrl(e);
      return ni(this.currentUrlTree, s, i);
    }
    removeEmptyProps(e) {
      return Object.entries(e).reduce((n, [i, s]) => (s != null && (n[i] = s), n), {});
    }
    scheduleNavigation(e, n, i, s, o) {
      if (this.disposed) return Promise.resolve(false);
      let c, a, u;
      o ? (c = o.resolve, a = o.reject, u = o.promise) : u = new Promise((d, w) => {
        c = d, a = w;
      });
      let l = this.pendingTasks.add();
      return Bi(this, () => {
        queueMicrotask(() => this.pendingTasks.remove(l));
      }), this.navigationTransitions.handleNavigationRequest({ source: n, restoredState: i, currentUrlTree: this.currentUrlTree, currentRawUrl: this.currentUrlTree, rawUrl: e, extras: s, resolve: c, reject: a, promise: u, currentSnapshot: this.routerState.snapshot, currentRouterState: this.routerState }), u.catch((d) => Promise.reject(d));
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac, providedIn: "root" });
    }
  }
  return t3;
})();
function ra(t3) {
  for (let r = 0; r < t3.length; r++) if (t3[r] == null) throw new C(4008, false);
}
function ia(t3) {
  return !(t3 instanceof He) && !(t3 instanceof Se);
}
var li = (() => {
  class t3 {
    constructor(e, n, i, s, o, c) {
      this.router = e, this.route = n, this.tabIndexAttribute = i, this.renderer = s, this.el = o, this.locationStrategy = c, this.href = null, this.onChanges = new W(), this.preserveFragment = false, this.skipLocationChange = false, this.replaceUrl = false, this.routerLinkInput = null;
      let a = o.nativeElement.tagName?.toLowerCase();
      this.isAnchorElement = a === "a" || a === "area", this.isAnchorElement ? this.subscription = e.events.subscribe((u) => {
        u instanceof k && this.updateHref();
      }) : this.setTabIndexIfNotOnNativeEl("0");
    }
    setTabIndexIfNotOnNativeEl(e) {
      this.tabIndexAttribute != null || this.isAnchorElement || this.applyAttributeValue("tabindex", e);
    }
    ngOnChanges(e) {
      this.isAnchorElement && this.updateHref(), this.onChanges.next(this);
    }
    set routerLink(e) {
      e == null ? (this.routerLinkInput = null, this.setTabIndexIfNotOnNativeEl(null)) : (re(e) ? this.routerLinkInput = e : this.routerLinkInput = Array.isArray(e) ? e : [e], this.setTabIndexIfNotOnNativeEl("0"));
    }
    onClick(e, n, i, s, o) {
      let c = this.urlTree;
      if (c === null || this.isAnchorElement && (e !== 0 || n || i || s || o || typeof this.target == "string" && this.target != "_self")) return true;
      let a = { skipLocationChange: this.skipLocationChange, replaceUrl: this.replaceUrl, state: this.state, info: this.info };
      return this.router.navigateByUrl(c, a), !this.isAnchorElement;
    }
    ngOnDestroy() {
      this.subscription?.unsubscribe();
    }
    updateHref() {
      let e = this.urlTree;
      this.href = e !== null && this.locationStrategy ? this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e)) : null;
      let n = this.href === null ? null : mr(this.href, this.el.nativeElement.tagName.toLowerCase(), "href");
      this.applyAttributeValue("href", n);
    }
    applyAttributeValue(e, n) {
      let i = this.renderer, s = this.el.nativeElement;
      n !== null ? i.setAttribute(s, e, n) : i.removeAttribute(s, e);
    }
    get urlTree() {
      return this.routerLinkInput === null ? null : re(this.routerLinkInput) ? this.routerLinkInput : this.router.createUrlTree(this.routerLinkInput, { relativeTo: this.relativeTo !== void 0 ? this.relativeTo : this.route, queryParams: this.queryParams, fragment: this.fragment, queryParamsHandling: this.queryParamsHandling, preserveFragment: this.preserveFragment });
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(_(q), _(ie), or("tabindex"), _(Qt), _(Wt), _(De));
      };
    }
    static {
      this.\u0275dir = st({ type: t3, selectors: [["", "routerLink", ""]], hostVars: 1, hostBindings: function(n, i) {
        n & 1 && Mr("click", function(o) {
          return i.onClick(o.button, o.ctrlKey, o.shiftKey, o.altKey, o.metaKey);
        }), n & 2 && Ir("target", i.target);
      }, inputs: { target: "target", queryParams: "queryParams", fragment: "fragment", queryParamsHandling: "queryParamsHandling", state: "state", info: "info", relativeTo: "relativeTo", preserveFragment: [2, "preserveFragment", "preserveFragment", ft], skipLocationChange: [2, "skipLocationChange", "skipLocationChange", ft], replaceUrl: [2, "replaceUrl", "replaceUrl", ft], routerLink: "routerLink" }, standalone: true, features: [Cr, ot] });
    }
  }
  return t3;
})(), rc = (() => {
  class t3 {
    get isActive() {
      return this._isActive;
    }
    constructor(e, n, i, s, o) {
      this.router = e, this.element = n, this.renderer = i, this.cdr = s, this.link = o, this.classes = [], this._isActive = false, this.routerLinkActiveOptions = { exact: false }, this.isActiveChange = new ce(), this.routerEventsSubscription = e.events.subscribe((c) => {
        c instanceof k && this.update();
      });
    }
    ngAfterContentInit() {
      f(this.links.changes, f(null)).pipe(Ie()).subscribe((e) => {
        this.update(), this.subscribeToEachLinkOnChanges();
      });
    }
    subscribeToEachLinkOnChanges() {
      this.linkInputChangesSubscription?.unsubscribe();
      let e = [...this.links.toArray(), this.link].filter((n) => !!n).map((n) => n.onChanges);
      this.linkInputChangesSubscription = T(e).pipe(Ie()).subscribe((n) => {
        this._isActive !== this.isLinkActive(this.router)(n) && this.update();
      });
    }
    set routerLinkActive(e) {
      let n = Array.isArray(e) ? e : e.split(" ");
      this.classes = n.filter((i) => !!i);
    }
    ngOnChanges(e) {
      this.update();
    }
    ngOnDestroy() {
      this.routerEventsSubscription.unsubscribe(), this.linkInputChangesSubscription?.unsubscribe();
    }
    update() {
      !this.links || !this.router.navigated || queueMicrotask(() => {
        let e = this.hasActiveLinks();
        this.classes.forEach((n) => {
          e ? this.renderer.addClass(this.element.nativeElement, n) : this.renderer.removeClass(this.element.nativeElement, n);
        }), e && this.ariaCurrentWhenActive !== void 0 ? this.renderer.setAttribute(this.element.nativeElement, "aria-current", this.ariaCurrentWhenActive.toString()) : this.renderer.removeAttribute(this.element.nativeElement, "aria-current"), this._isActive !== e && (this._isActive = e, this.cdr.markForCheck(), this.isActiveChange.emit(e));
      });
    }
    isLinkActive(e) {
      let n = sa(this.routerLinkActiveOptions) ? this.routerLinkActiveOptions : this.routerLinkActiveOptions.exact || false;
      return (i) => {
        let s = i.urlTree;
        return s ? e.isActive(s, n) : false;
      };
    }
    hasActiveLinks() {
      let e = this.isLinkActive(this.router);
      return this.link && e(this.link) || this.links.some(e);
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(_(q), _(Wt), _(Qt), _(dt), _(li, 8));
      };
    }
    static {
      this.\u0275dir = st({ type: t3, selectors: [["", "routerLinkActive", ""]], contentQueries: function(n, i, s) {
        if (n & 1 && Tr(s, li, 5), n & 2) {
          let o;
          Ar(o = Dr()) && (i.links = o);
        }
      }, inputs: { routerLinkActiveOptions: "routerLinkActiveOptions", ariaCurrentWhenActive: "ariaCurrentWhenActive", routerLinkActive: "routerLinkActive" }, outputs: { isActiveChange: "isActiveChange" }, exportAs: ["routerLinkActive"], standalone: true, features: [ot] });
    }
  }
  return t3;
})();
function sa(t3) {
  return !!t3.paths;
}
var xt = class {
};
var oa = (() => {
  class t3 {
    constructor(e, n, i, s, o) {
      this.router = e, this.injector = i, this.preloadingStrategy = s, this.loader = o;
    }
    setUpPreloading() {
      this.subscription = this.router.events.pipe(J((e) => e instanceof k), oe(() => this.preload())).subscribe(() => {
      });
    }
    preload() {
      return this.processRoutes(this.injector, this.router.config);
    }
    ngOnDestroy() {
      this.subscription && this.subscription.unsubscribe();
    }
    processRoutes(e, n) {
      let i = [];
      for (let s of n) {
        s.providers && !s._injector && (s._injector = Yt(s.providers, e, `Route: ${s.path}`));
        let o = s._injector ?? e, c = s._loadedInjector ?? o;
        (s.loadChildren && !s._loadedRoutes && s.canLoad === void 0 || s.loadComponent && !s._loadedComponent) && i.push(this.preloadConfig(o, s)), (s.children || s._loadedRoutes) && i.push(this.processRoutes(c, s.children ?? s._loadedRoutes));
      }
      return T(i).pipe(Ie());
    }
    preloadConfig(e, n) {
      return this.preloadingStrategy.preload(n, () => {
        let i;
        n.loadChildren && n.canLoad === void 0 ? i = this.loader.loadChildren(e, n) : i = f(null);
        let s = i.pipe(A((o) => o === null ? f(void 0) : (n._loadedRoutes = o.routes, n._loadedInjector = o.injector, this.processRoutes(o.injector ?? e, o.routes))));
        if (n.loadComponent && !n._loadedComponent) {
          let o = this.loader.loadComponent(n);
          return T([s, o]).pipe(Ie());
        } else return s;
      });
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(v(q), v(ht), v(Me), v(xt), v(Hn));
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac, providedIn: "root" });
    }
  }
  return t3;
})(), Vi = new b(""), aa = (() => {
  class t3 {
    constructor(e, n, i, s, o = {}) {
      this.urlSerializer = e, this.transitions = n, this.viewportScroller = i, this.zone = s, this.options = o, this.lastId = 0, this.lastSource = "imperative", this.restoredId = 0, this.store = {}, o.scrollPositionRestoration ||= "disabled", o.anchorScrolling ||= "disabled";
    }
    init() {
      this.options.scrollPositionRestoration !== "disabled" && this.viewportScroller.setHistoryScrollRestoration("manual"), this.routerEventsSubscription = this.createScrollEvents(), this.scrollEventsSubscription = this.consumeScrollEvents();
    }
    createScrollEvents() {
      return this.transitions.events.subscribe((e) => {
        e instanceof ye ? (this.store[this.lastId] = this.viewportScroller.getScrollPosition(), this.lastSource = e.navigationTrigger, this.restoredId = e.restoredState ? e.restoredState.navigationId : 0) : e instanceof k ? (this.lastId = e.id, this.scheduleScrollEvent(e, this.urlSerializer.parse(e.urlAfterRedirects).fragment)) : e instanceof K && e.code === It.IgnoredSameUrlNavigation && (this.lastSource = void 0, this.restoredId = 0, this.scheduleScrollEvent(e, this.urlSerializer.parse(e.url).fragment));
      });
    }
    consumeScrollEvents() {
      return this.transitions.events.subscribe((e) => {
        e instanceof Mt && (e.position ? this.options.scrollPositionRestoration === "top" ? this.viewportScroller.scrollToPosition([0, 0]) : this.options.scrollPositionRestoration === "enabled" && this.viewportScroller.scrollToPosition(e.position) : e.anchor && this.options.anchorScrolling === "enabled" ? this.viewportScroller.scrollToAnchor(e.anchor) : this.options.scrollPositionRestoration !== "disabled" && this.viewportScroller.scrollToPosition([0, 0]));
      });
    }
    scheduleScrollEvent(e, n) {
      this.zone.runOutsideAngular(() => {
        setTimeout(() => {
          this.zone.run(() => {
            this.transitions.events.next(new Mt(e, this.lastSource === "popstate" ? this.store[this.restoredId] : null, n));
          });
        }, 0);
      });
    }
    ngOnDestroy() {
      this.routerEventsSubscription?.unsubscribe(), this.scrollEventsSubscription?.unsubscribe();
    }
    static {
      this.\u0275fac = function(n) {
        yr();
      };
    }
    static {
      this.\u0275prov = y({ token: t3, factory: t3.\u0275fac });
    }
  }
  return t3;
})();
function ca(t3) {
  return t3.routerState.root;
}
function Je(t3, r) {
  return { \u0275kind: t3, \u0275providers: r };
}
function ua() {
  let t3 = p(qt);
  return (r) => {
    let e = t3.get(Jt);
    if (r !== e.components[0]) return;
    let n = t3.get(q), i = t3.get(qi);
    t3.get(qn) === 1 && n.initialNavigation(), t3.get(Gi, null, Ht.Optional)?.setUpPreloading(), t3.get(Vi, null, Ht.Optional)?.init(), n.resetRootComponentType(e.componentTypes[0]), i.closed || (i.next(), i.complete(), i.unsubscribe());
  };
}
var qi = new b("", { factory: () => new W() }), qn = new b("", { providedIn: "root", factory: () => 1 });
function la() {
  return Je(2, [{ provide: qn, useValue: 0 }, { provide: Xt, multi: true, deps: [qt], useFactory: (r) => {
    let e = r.get(zr, Promise.resolve());
    return () => e.then(() => new Promise((n) => {
      let i = r.get(q), s = r.get(qi);
      Bi(i, () => {
        n(true);
      }), r.get(Vn).afterPreactivation = () => (n(true), s.closed ? f(void 0) : s), i.initialNavigation();
    }));
  } }]);
}
function ha() {
  return Je(3, [{ provide: Xt, multi: true, useFactory: () => {
    let r = p(q);
    return () => {
      r.setUpLocationChangeListener();
    };
  } }, { provide: qn, useValue: 2 }]);
}
var Gi = new b("");
function da(t3) {
  return Je(0, [{ provide: Gi, useExisting: oa }, { provide: xt, useExisting: t3 }]);
}
function fa() {
  return Je(8, [oi, { provide: Lt, useExisting: oi }]);
}
function pa(t3) {
  let r = [{ provide: zi, useValue: Wo }, { provide: Fi, useValue: h({ skipNextTransition: !!t3?.skipInitialTransition }, t3) }];
  return Je(9, r);
}
var hi = new b("ROUTER_FORROOT_GUARD"), ga = [Oe, { provide: Ze, useClass: me }, q, Ye, { provide: ie, useFactory: ca, deps: [q] }, Hn, []], ic = (() => {
  class t3 {
    constructor(e) {
    }
    static forRoot(e, n) {
      return { ngModule: t3, providers: [ga, [], { provide: Ut, multi: true, useValue: e }, { provide: hi, useFactory: Sa, deps: [[q, new Bt(), new rr()]] }, { provide: Xe, useValue: n || {} }, n?.useHash ? ma() : ya(), va(), n?.preloadingStrategy ? da(n.preloadingStrategy).\u0275providers : [], n?.initialNavigation ? wa(n) : [], n?.bindToComponentInputs ? fa().\u0275providers : [], n?.enableViewTransitions ? pa().\u0275providers : [], Ca()] };
    }
    static forChild(e) {
      return { ngModule: t3, providers: [{ provide: Ut, multi: true, useValue: e }] };
    }
    static {
      this.\u0275fac = function(n) {
        return new (n || t3)(v(hi, 8));
      };
    }
    static {
      this.\u0275mod = it({ type: t3 });
    }
    static {
      this.\u0275inj = rt({});
    }
  }
  return t3;
})();
function va() {
  return { provide: Vi, useFactory: () => {
    let t3 = p(Gr), r = p(F), e = p(Xe), n = p(Vn), i = p(Ze);
    return e.scrollOffset && t3.setOffset(e.scrollOffset), new aa(i, n, t3, r, e);
  } };
}
function ma() {
  return { provide: De, useClass: Hr };
}
function ya() {
  return { provide: De, useClass: Fr };
}
function Sa(t3) {
  return "guarded";
}
function wa(t3) {
  return [t3.initialNavigation === "disabled" ? ha().\u0275providers : [], t3.initialNavigation === "enabledBlocking" ? la().\u0275providers : []];
}
var di = new b("");
function Ca() {
  return [{ provide: di, useFactory: ua }, { provide: Ur, multi: true, useExisting: di }];
}
export { Zr as a, _a as b, ja as c, ys as d, k as e, Fe as f, ie as g, Ys as h, q as i, li as j, rc as k, ic as l };
