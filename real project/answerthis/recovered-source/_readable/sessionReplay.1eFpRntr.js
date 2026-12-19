import { mb as Mn, mc as Rn, md as Qt, me as Zt, mf as Ot, mg as er, mh as Tn, mi as ae, mj as At, mk as xn, ml as On, mm as Pe, mn as Dt, mo as Or, mp as An, mq as Dn, mr as Nn, ms as Ln, mt as Pn, mu as Bn, mv as Fn, mw as Un, mx as Ar, my as gt, mz as Dr, mA as Wn, mB as zn, mC as Hn, mD as $n, mE as qn, mF as jn, mG as Vn, mH as Kn, mI as Yn, mJ as Gn, mK as Nr, mL as Xn, mM as Jn, mN as Nt, mO as Qn, mP as Zn, mQ as Lr, mR as es, a6 as ts, dK as rs, mS as ns } from "./index.B4KJdnIm.js";
import "./utils.B3KshGJL.js";
import "./vendor.GQQ2lcjK.js";
import "./onboardingSession.BvFeQ556.js";
function ss(e, t, r) {
  let n, s, i;
  const o = r?.maxWait ? Math.max(r.maxWait, t) : 0, c = r?.setTimeoutImpl || setTimeout;
  function a() {
    return l(), n = e(), n;
  }
  function l() {
    s !== void 0 && clearTimeout(s), i !== void 0 && clearTimeout(i), s = i = void 0;
  }
  function d() {
    return s !== void 0 || i !== void 0 ? a() : n;
  }
  function u() {
    return s && clearTimeout(s), s = c(a, t), o && i === void 0 && (i = c(a, o)), n;
  }
  return u.cancel = l, u.flush = d, u;
}
function is(e, t) {
  const r = t?.getDsn(), n = t?.getOptions().tunnel;
  return as(e, r) || os(e, n);
}
function os(e, t) {
  return t ? tr(e) === tr(t) : false;
}
function as(e, t) {
  const r = Mn(e);
  return !r || Rn(r) || !t ? false : cs(r.hostname, t.host) && /(^|&|\?)sentry_key=/.test(r.search);
}
function cs(e, t) {
  return e === t || t.length > 0 && e.endsWith(`.${t}`);
}
function tr(e) {
  return e[e.length - 1] === "/" ? e.slice(0, -1) : e;
}
const B = Ot, Lt = "sentryReplaySession", ls = "replay_event", Pt = "Unable to send Replay", us = 3e5, ds = 9e5, hs = 5e3, fs = 5500, ps = 6e4, ms = 5e3, gs = 3, rr = 15e4, We = 5e3, ys = 3e3, Ss = 300, Bt = 2e7, _s = 4999, vs = 5e4, nr = 36e5, ws = "sentry.segment.name.source";
var bs = Object.defineProperty, Es = (e, t, r) => t in e ? bs(e, t, { enumerable: true, configurable: true, writable: true, value: r }) : e[t] = r, sr = (e, t, r) => Es(e, typeof t != "symbol" ? t + "" : t, r), $ = ((e) => (e[e.Document = 0] = "Document", e[e.DocumentType = 1] = "DocumentType", e[e.Element = 2] = "Element", e[e.Text = 3] = "Text", e[e.CDATA = 4] = "CDATA", e[e.Comment = 5] = "Comment", e))($ || {});
function ks(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function Re(e) {
  return e?.host?.shadowRoot === e;
}
function Te(e) {
  return Object.prototype.toString.call(e) === "[object ShadowRoot]";
}
function Is(e) {
  return e.includes(" background-clip: text;") && !e.includes(" -webkit-background-clip: text;") && (e = e.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), e;
}
function Cs(e) {
  const { cssText: t } = e;
  if (t.split('"').length < 3) return t;
  const r = ["@import", `url(${JSON.stringify(e.href)})`];
  return e.layerName === "" ? r.push("layer") : e.layerName && r.push(`layer(${e.layerName})`), e.supportsText && r.push(`supports(${e.supportsText})`), e.media.length && r.push(e.media.mediaText), r.join(" ") + ";";
}
function Ve(e) {
  try {
    const t = e.rules || e.cssRules;
    return t ? Is(Array.from(t, Pr).join("")) : null;
  } catch {
    return null;
  }
}
function Ms(e) {
  let t = "";
  for (let r = 0; r < e.style.length; r++) {
    const n = e.style, s = n[r], i = n.getPropertyPriority(s);
    t += `${s}:${n.getPropertyValue(s)}${i ? " !important" : ""};`;
  }
  return `${e.selectorText} { ${t} }`;
}
function Pr(e) {
  let t;
  if (Ts(e)) try {
    t = Ve(e.styleSheet) || Cs(e);
  } catch {
  }
  else if (xs(e)) {
    let r = e.cssText;
    const n = e.selectorText.includes(":"), s = typeof e.style.all == "string" && e.style.all;
    if (s && (r = Ms(e)), n && (r = Rs(r)), n || s) return r;
  }
  return t || e.cssText;
}
function Rs(e) {
  const t = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
  return e.replace(t, "$1\\$2");
}
function Ts(e) {
  return "styleSheet" in e;
}
function xs(e) {
  return "selectorText" in e;
}
class Br {
  constructor() {
    sr(this, "idNodeMap", /* @__PURE__ */ new Map()), sr(this, "nodeMetaMap", /* @__PURE__ */ new WeakMap());
  }
  getId(t) {
    return t ? this.getMeta(t)?.id ?? -1 : -1;
  }
  getNode(t) {
    return this.idNodeMap.get(t) || null;
  }
  getIds() {
    return Array.from(this.idNodeMap.keys());
  }
  getMeta(t) {
    return this.nodeMetaMap.get(t) || null;
  }
  removeNodeFromMap(t) {
    const r = this.getId(t);
    this.idNodeMap.delete(r), t.childNodes && t.childNodes.forEach((n) => this.removeNodeFromMap(n));
  }
  has(t) {
    return this.idNodeMap.has(t);
  }
  hasNode(t) {
    return this.nodeMetaMap.has(t);
  }
  add(t, r) {
    const n = r.id;
    this.idNodeMap.set(n, t), this.nodeMetaMap.set(t, r);
  }
  replace(t, r) {
    const n = this.getNode(t);
    if (n) {
      const s = this.nodeMetaMap.get(n);
      s && this.nodeMetaMap.set(r, s);
    }
    this.idNodeMap.set(t, r);
  }
  reset() {
    this.idNodeMap = /* @__PURE__ */ new Map(), this.nodeMetaMap = /* @__PURE__ */ new WeakMap();
  }
}
function Os() {
  return new Br();
}
function rt({ maskInputOptions: e, tagName: t, type: r }) {
  return t === "OPTION" && (t = "SELECT"), !!(e[t.toLowerCase()] || r && e[r] || r === "password" || t === "INPUT" && !r && e.text);
}
function Oe({ isMasked: e, element: t, value: r, maskInputFn: n }) {
  let s = r || "";
  return e ? (n && (s = n(s, t)), "*".repeat(s.length)) : s;
}
function we(e) {
  return e.toLowerCase();
}
function bt(e) {
  return e.toUpperCase();
}
const ir = "__rrweb_original__";
function As(e) {
  const t = e.getContext("2d");
  if (!t) return true;
  const r = 50;
  for (let n = 0; n < e.width; n += r) for (let s = 0; s < e.height; s += r) {
    const i = t.getImageData, o = ir in i ? i[ir] : i;
    if (new Uint32Array(o.call(t, n, s, Math.min(r, e.width - n), Math.min(r, e.height - s)).data.buffer).some((a) => a !== 0)) return false;
  }
  return true;
}
function Ft(e) {
  const t = e.type;
  return e.hasAttribute("data-rr-is-password") ? "password" : t ? we(t) : null;
}
function Ke(e, t, r) {
  return t === "INPUT" && (r === "radio" || r === "checkbox") ? e.getAttribute("value") || "" : e.value;
}
function Fr(e, t) {
  let r;
  try {
    r = new URL(e, t ?? window.location.href);
  } catch {
    return null;
  }
  const n = /\.([0-9a-z]+)(?:$)/i;
  return r.pathname.match(n)?.[1] ?? null;
}
const or = {};
function Ur(e) {
  const t = or[e];
  if (t) return t;
  const r = window.document;
  let n = window[e];
  if (r && typeof r.createElement == "function") try {
    const s = r.createElement("iframe");
    s.hidden = true, r.head.appendChild(s);
    const i = s.contentWindow;
    i && i[e] && (n = i[e]), r.head.removeChild(s);
  } catch {
  }
  return or[e] = n.bind(window);
}
function Et(...e) {
  return Ur("setTimeout")(...e);
}
function Wr(...e) {
  return Ur("clearTimeout")(...e);
}
function zr(e) {
  try {
    return e.contentDocument;
  } catch {
  }
}
function Ds(e) {
  try {
    return e.contentWindow;
  } catch {
  }
}
let Ns = 1;
const Ls = new RegExp("[^a-z0-9-_:]"), Ae = -2;
function Ut() {
  return Ns++;
}
function Ps(e) {
  if (e instanceof HTMLFormElement) return "form";
  const t = we(e.tagName);
  return Ls.test(t) ? "div" : t;
}
function Bs(e) {
  let t = "";
  return e.indexOf("//") > -1 ? t = e.split("/").slice(0, 3).join("/") : t = e.split("/")[0], t = t.split("?")[0], t;
}
let pe, ar;
const Fs = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm, Us = /^(?:[a-z+]+:)?\/\//i, Ws = /^www\..*/i, zs = /^(data:)([^,]*),(.*)/i;
function Hs(e, t) {
  if (!e || t.size === 0) return e;
  try {
    const r = e.split(";"), n = [];
    for (let s of r) {
      if (s = s.trim(), !s) continue;
      const i = s.indexOf(":");
      if (i === -1) {
        n.push(s);
        continue;
      }
      const o = s.slice(0, i).trim();
      t.has(o) || n.push(s);
    }
    return n.join("; ") + (n.length > 0 && e.endsWith(";") ? ";" : "");
  } catch (r) {
    return console.warn("Error filtering CSS properties:", r), e;
  }
}
function Ye(e, t) {
  return (e || "").replace(Fs, (r, n, s, i, o, c) => {
    const a = s || o || c, l = n || i || "";
    if (!a) return r;
    if (Us.test(a) || Ws.test(a)) return `url(${l}${a}${l})`;
    if (zs.test(a)) return `url(${l}${a}${l})`;
    if (a[0] === "/") return `url(${l}${Bs(t) + a}${l})`;
    const d = t.split("/"), u = a.split("/");
    d.pop();
    for (const h of u) h !== "." && (h === ".." ? d.pop() : d.push(h));
    return `url(${l}${d.join("/")}${l})`;
  });
}
const $s = /^[^ \t\n\r\u000c]+/, qs = /^[, \t\n\r\u000c]+/;
function js(e, t) {
  if (t.trim() === "") return t;
  let r = 0;
  function n(i) {
    let o;
    const c = i.exec(t.substring(r));
    return c ? (o = c[0], r += o.length, o) : "";
  }
  const s = [];
  for (; n(qs), !(r >= t.length); ) {
    let i = n($s);
    if (i.slice(-1) === ",") i = ye(e, i.substring(0, i.length - 1)), s.push(i);
    else {
      let o = "";
      i = ye(e, i);
      let c = false;
      for (; ; ) {
        const a = t.charAt(r);
        if (a === "") {
          s.push((i + o).trim());
          break;
        } else if (c) a === ")" && (c = false);
        else if (a === ",") {
          r += 1, s.push((i + o).trim());
          break;
        } else a === "(" && (c = true);
        o += a, r += 1;
      }
    }
  }
  return s.join(", ");
}
const cr = /* @__PURE__ */ new WeakMap();
function ye(e, t) {
  return !t || t.trim() === "" ? t : nt(e, t);
}
function Vs(e) {
  return !!(e.tagName === "svg" || e.ownerSVGElement);
}
function nt(e, t) {
  let r = cr.get(e);
  if (r || (r = e.createElement("a"), cr.set(e, r)), !t) t = "";
  else if (t.startsWith("blob:") || t.startsWith("data:")) return t;
  return r.setAttribute("href", t), r.href;
}
function Hr(e, t, r, n, s, i, o) {
  if (!n) return n;
  if (r === "src" || r === "href" && !(t === "use" && n[0] === "#")) return ye(e, n);
  if (r === "xlink:href" && n[0] !== "#") return ye(e, n);
  if (r === "background" && (t === "table" || t === "td" || t === "th")) return ye(e, n);
  if (r === "srcset") return js(e, n);
  if (r === "style") {
    let c = Ye(n, nt(e));
    return o && o.size > 0 && (c = Hs(c, o)), c;
  } else if (t === "object" && r === "data") return ye(e, n);
  return typeof i == "function" ? i(r, n, s) : n;
}
function $r(e, t, r) {
  return (e === "video" || e === "audio") && t === "autoplay";
}
function Ks(e, t, r, n) {
  try {
    if (n && e.matches(n)) return false;
    if (typeof t == "string") {
      if (e.classList.contains(t)) return true;
    } else for (let s = e.classList.length; s--; ) {
      const i = e.classList[s];
      if (t.test(i)) return true;
    }
    if (r) return e.matches(r);
  } catch {
  }
  return false;
}
function Ys(e, t) {
  for (let r = e.classList.length; r--; ) {
    const n = e.classList[r];
    if (t.test(n)) return true;
  }
  return false;
}
function fe(e, t, r = 1 / 0, n = 0) {
  return !e || e.nodeType !== e.ELEMENT_NODE || n > r ? -1 : t(e) ? n : fe(e.parentNode, t, r, n + 1);
}
function Se(e, t) {
  return (r) => {
    const n = r;
    if (n === null) return false;
    try {
      if (e) {
        if (typeof e == "string") {
          if (n.matches(`.${e}`)) return true;
        } else if (Ys(n, e)) return true;
      }
      return !!(t && n.matches(t));
    } catch {
      return false;
    }
  };
}
function be(e, t, r, n, s, i) {
  try {
    const o = e.nodeType === e.ELEMENT_NODE ? e : e.parentElement;
    if (o === null) return false;
    if (o.tagName === "INPUT") {
      const l = o.getAttribute("autocomplete");
      if (["current-password", "new-password", "cc-number", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-csc"].includes(l)) return true;
    }
    let c = -1, a = -1;
    if (i) {
      if (a = fe(o, Se(n, s)), a < 0) return true;
      c = fe(o, Se(t, r), a >= 0 ? a : 1 / 0);
    } else {
      if (c = fe(o, Se(t, r)), c < 0) return false;
      a = fe(o, Se(n, s), c >= 0 ? c : 1 / 0);
    }
    return c >= 0 ? a >= 0 ? c <= a : true : a >= 0 ? false : !!i;
  } catch {
  }
  return !!i;
}
function Gs(e, t, r) {
  const n = Ds(e);
  if (!n) return;
  let s = false, i;
  try {
    i = n.document.readyState;
  } catch {
    return;
  }
  if (i !== "complete") {
    const c = Et(() => {
      s || (t(), s = true);
    }, r);
    e.addEventListener("load", () => {
      Wr(c), s = true, t();
    });
    return;
  }
  const o = "about:blank";
  if (n.location.href !== o || e.src === o || e.src === "") return Et(t, 0), e.addEventListener("load", t);
  e.addEventListener("load", t);
}
function Xs(e, t, r) {
  let n = false, s;
  try {
    s = e.sheet;
  } catch {
    s = null;
  }
  if (s) return;
  const i = Et(() => {
    n || (t(), n = true);
  }, r);
  e.addEventListener("load", () => {
    Wr(i), n = true, t();
  });
}
function Js(e, t) {
  const { doc: r, mirror: n, blockClass: s, blockSelector: i, unblockSelector: o, maskAllText: c, maskAttributeFn: a, maskTextClass: l, unmaskTextClass: d, maskTextSelector: u, unmaskTextSelector: h, inlineStylesheet: p, maskInputOptions: f = {}, maskTextFn: y, maskInputFn: b, dataURLOptions: S = {}, inlineImages: O, recordCanvas: A, keepIframeSrcFn: D, newlyAddedElement: F = false, ignoreCSSAttributes: k } = t, m = Qs(r, n);
  switch (e.nodeType) {
    case e.DOCUMENT_NODE:
      return e.compatMode !== "CSS1Compat" ? { type: $.Document, childNodes: [], compatMode: e.compatMode } : { type: $.Document, childNodes: [] };
    case e.DOCUMENT_TYPE_NODE:
      return { type: $.DocumentType, name: e.name, publicId: e.publicId, systemId: e.systemId, rootId: m };
    case e.ELEMENT_NODE:
      return ei(e, { doc: r, blockClass: s, blockSelector: i, unblockSelector: o, inlineStylesheet: p, maskAttributeFn: a, maskInputOptions: f, maskInputFn: b, dataURLOptions: S, inlineImages: O, recordCanvas: A, keepIframeSrcFn: D, newlyAddedElement: F, rootId: m, maskTextClass: l, unmaskTextClass: d, maskTextSelector: u, unmaskTextSelector: h, ignoreCSSAttributes: k });
    case e.TEXT_NODE:
      return Zs(e, { doc: r, maskAllText: c, maskTextClass: l, unmaskTextClass: d, maskTextSelector: u, unmaskTextSelector: h, maskTextFn: y, maskInputOptions: f, maskInputFn: b, rootId: m });
    case e.CDATA_SECTION_NODE:
      return { type: $.CDATA, textContent: "", rootId: m };
    case e.COMMENT_NODE:
      return { type: $.Comment, textContent: e.textContent || "", rootId: m };
    default:
      return false;
  }
}
function Qs(e, t) {
  if (!t.hasNode(e)) return;
  const r = t.getId(e);
  return r === 1 ? void 0 : r;
}
function Zs(e, t) {
  const { maskAllText: r, maskTextClass: n, unmaskTextClass: s, maskTextSelector: i, unmaskTextSelector: o, maskTextFn: c, maskInputOptions: a, maskInputFn: l, rootId: d } = t, u = e.parentNode && e.parentNode.tagName;
  let h = e.textContent;
  const p = u === "STYLE" ? true : void 0, f = u === "SCRIPT" ? true : void 0, y = u === "TEXTAREA" ? true : void 0;
  if (p && h) {
    try {
      e.nextSibling || e.previousSibling || e.parentNode.sheet?.cssRules && (h = Ve(e.parentNode.sheet));
    } catch (S) {
      console.warn(`Cannot get CSS styles from text's parentNode. Error: ${S}`, e);
    }
    h = Ye(h, nt(t.doc));
  }
  f && (h = "SCRIPT_PLACEHOLDER");
  const b = be(e, n, i, s, o, r);
  if (!p && !f && !y && h && b && (h = c ? c(h, e.parentElement) : h.replace(/[\S]/g, "*")), y && h && (a.textarea || b) && (h = l ? l(h, e.parentNode) : h.replace(/[\S]/g, "*")), u === "OPTION" && h) {
    const S = rt({ type: null, tagName: u, maskInputOptions: a });
    h = Oe({ isMasked: be(e, n, i, s, o, S), element: e, value: h, maskInputFn: l });
  }
  return { type: $.Text, textContent: h || "", isStyle: p, rootId: d };
}
function ei(e, t) {
  const { doc: r, blockClass: n, blockSelector: s, unblockSelector: i, inlineStylesheet: o, maskInputOptions: c = {}, maskAttributeFn: a, maskInputFn: l, dataURLOptions: d = {}, inlineImages: u, recordCanvas: h, keepIframeSrcFn: p, newlyAddedElement: f = false, rootId: y, maskTextClass: b, unmaskTextClass: S, maskTextSelector: O, unmaskTextSelector: A, ignoreCSSAttributes: D } = t, F = Ks(e, n, s, i), k = Ps(e);
  let m = {};
  const M = e.attributes.length;
  for (let g = 0; g < M; g++) {
    const E = e.attributes[g];
    E.name && !$r(k, E.name, E.value) && (m[E.name] = Hr(r, k, we(E.name), E.value, e, a, D));
  }
  if (k === "link" && o) {
    const g = Array.from(r.styleSheets).find((L) => L.href === e.href);
    let E = null;
    g && (E = Ve(g)), E && (m.rel = null, m.href = null, m.crossorigin = null, m._cssText = Ye(E, g.href));
  }
  if (k === "style" && e.sheet && !(e.innerText || e.textContent || "").trim().length) {
    const g = Ve(e.sheet);
    g && (m._cssText = Ye(g, nt(r)));
  }
  if (k === "input" || k === "textarea" || k === "select" || k === "option") {
    const g = e, E = Ft(g), L = Ke(g, bt(k), E), z = g.checked;
    if (E !== "submit" && E !== "button" && L) {
      const H = be(g, b, O, S, A, rt({ type: E, tagName: bt(k), maskInputOptions: c }));
      m.value = Oe({ isMasked: H, element: g, value: L, maskInputFn: l });
    }
    z && (m.checked = z);
  }
  if (k === "option" && (e.selected && !c.select ? m.selected = true : delete m.selected), k === "canvas" && h) {
    if (e.__context === "2d") As(e) || (m.rr_dataURL = e.toDataURL(d.type, d.quality));
    else if (!("__context" in e)) {
      const g = e.toDataURL(d.type, d.quality), E = r.createElement("canvas");
      E.width = e.width, E.height = e.height;
      const L = E.toDataURL(d.type, d.quality);
      g !== L && (m.rr_dataURL = g);
    }
  }
  if (k === "img" && u) {
    pe || (pe = r.createElement("canvas"), ar = pe.getContext("2d"));
    const g = e, E = g.currentSrc || g.getAttribute("src") || "<unknown-src>", L = g.crossOrigin, z = () => {
      g.removeEventListener("load", z);
      try {
        pe.width = g.naturalWidth, pe.height = g.naturalHeight, ar.drawImage(g, 0, 0), m.rr_dataURL = pe.toDataURL(d.type, d.quality);
      } catch (H) {
        if (g.crossOrigin !== "anonymous") {
          g.crossOrigin = "anonymous", g.complete && g.naturalWidth !== 0 ? z() : g.addEventListener("load", z);
          return;
        } else console.warn(`Cannot inline img src=${E}! Error: ${H}`);
      }
      g.crossOrigin === "anonymous" && (L ? m.crossOrigin = L : g.removeAttribute("crossorigin"));
    };
    g.complete && g.naturalWidth !== 0 ? z() : g.addEventListener("load", z);
  }
  if ((k === "audio" || k === "video") && (m.rr_mediaState = e.paused ? "paused" : "played", m.rr_mediaCurrentTime = e.currentTime), f || (e.scrollLeft && (m.rr_scrollLeft = e.scrollLeft), e.scrollTop && (m.rr_scrollTop = e.scrollTop)), F) {
    const { width: g, height: E } = e.getBoundingClientRect();
    m = { class: m.class, rr_width: `${g}px`, rr_height: `${E}px` };
  }
  k === "iframe" && !p(m.src) && (!F && !zr(e) && (m.rr_src = m.src), delete m.src);
  let q;
  try {
    customElements.get(k) && (q = true);
  } catch {
  }
  return { type: $.Element, tagName: k, attributes: m, childNodes: [], isSVG: Vs(e) || void 0, needBlock: F, rootId: y, isCustom: q };
}
function P(e) {
  return e == null ? "" : e.toLowerCase();
}
function ti(e, t) {
  if (t.comment && e.type === $.Comment) return true;
  if (e.type === $.Element) {
    if (t.script && (e.tagName === "script" || e.tagName === "link" && (e.attributes.rel === "preload" || e.attributes.rel === "modulepreload") || e.tagName === "link" && e.attributes.rel === "prefetch" && typeof e.attributes.href == "string" && Fr(e.attributes.href) === "js")) return true;
    if (t.headFavicon && (e.tagName === "link" && e.attributes.rel === "shortcut icon" || e.tagName === "meta" && (P(e.attributes.name).match(/^msapplication-tile(image|color)$/) || P(e.attributes.name) === "application-name" || P(e.attributes.rel) === "icon" || P(e.attributes.rel) === "apple-touch-icon" || P(e.attributes.rel) === "shortcut icon"))) return true;
    if (e.tagName === "meta") {
      if (t.headMetaDescKeywords && P(e.attributes.name).match(/^description|keywords$/)) return true;
      if (t.headMetaSocial && (P(e.attributes.property).match(/^(og|twitter|fb):/) || P(e.attributes.name).match(/^(og|twitter):/) || P(e.attributes.name) === "pinterest")) return true;
      if (t.headMetaRobots && (P(e.attributes.name) === "robots" || P(e.attributes.name) === "googlebot" || P(e.attributes.name) === "bingbot")) return true;
      if (t.headMetaHttpEquiv && e.attributes["http-equiv"] !== void 0) return true;
      if (t.headMetaAuthorship && (P(e.attributes.name) === "author" || P(e.attributes.name) === "generator" || P(e.attributes.name) === "framework" || P(e.attributes.name) === "publisher" || P(e.attributes.name) === "progid" || P(e.attributes.property).match(/^article:/) || P(e.attributes.property).match(/^product:/))) return true;
      if (t.headMetaVerification && (P(e.attributes.name) === "google-site-verification" || P(e.attributes.name) === "yandex-verification" || P(e.attributes.name) === "csrf-token" || P(e.attributes.name) === "p:domain_verify" || P(e.attributes.name) === "verify-v1" || P(e.attributes.name) === "verification" || P(e.attributes.name) === "shopify-checkout-api-token")) return true;
    }
  }
  return false;
}
function _e(e, t) {
  const { doc: r, mirror: n, blockClass: s, blockSelector: i, unblockSelector: o, maskAllText: c, maskTextClass: a, unmaskTextClass: l, maskTextSelector: d, unmaskTextSelector: u, skipChild: h = false, inlineStylesheet: p = true, maskInputOptions: f = {}, maskAttributeFn: y, maskTextFn: b, maskInputFn: S, slimDOMOptions: O, dataURLOptions: A = {}, inlineImages: D = false, recordCanvas: F = false, onSerialize: k, onIframeLoad: m, iframeLoadTimeout: M = 5e3, onBlockedImageLoad: q, onStylesheetLoad: g, stylesheetLoadTimeout: E = 5e3, keepIframeSrcFn: L = () => false, newlyAddedElement: z = false, ignoreCSSAttributes: H } = t;
  let { preserveWhiteSpace: Z = true } = t;
  const V = Js(e, { doc: r, mirror: n, blockClass: s, blockSelector: i, maskAllText: c, unblockSelector: o, maskTextClass: a, unmaskTextClass: l, maskTextSelector: d, unmaskTextSelector: u, inlineStylesheet: p, maskInputOptions: f, maskAttributeFn: y, maskTextFn: b, maskInputFn: S, dataURLOptions: A, inlineImages: D, recordCanvas: F, keepIframeSrcFn: L, newlyAddedElement: z, ignoreCSSAttributes: H });
  if (!V) return console.warn(e, "not serialized"), null;
  let K;
  n.hasNode(e) ? K = n.getId(e) : ti(V, O) || !Z && V.type === $.Text && !V.isStyle && !V.textContent.trim().length ? K = Ae : K = Ut();
  const C = Object.assign(V, { id: K });
  if (n.add(e, C), K === Ae) return null;
  k && k(e);
  let J = !h;
  if (C.type === $.Element) {
    J = J && !C.needBlock;
    const U = e.shadowRoot;
    U && Te(U) && (C.isShadowHost = true);
  }
  if ((C.type === $.Document || C.type === $.Element) && J) {
    O.headWhitespace && C.type === $.Element && C.tagName === "head" && (Z = false);
    const U = { doc: r, mirror: n, blockClass: s, blockSelector: i, maskAllText: c, unblockSelector: o, maskTextClass: a, unmaskTextClass: l, maskTextSelector: d, unmaskTextSelector: u, skipChild: h, inlineStylesheet: p, maskInputOptions: f, maskAttributeFn: y, maskTextFn: b, maskInputFn: S, slimDOMOptions: O, dataURLOptions: A, inlineImages: D, recordCanvas: F, preserveWhiteSpace: Z, onSerialize: k, onIframeLoad: m, iframeLoadTimeout: M, onBlockedImageLoad: q, onStylesheetLoad: g, stylesheetLoadTimeout: E, keepIframeSrcFn: L, ignoreCSSAttributes: H }, ne = e.childNodes ? Array.from(e.childNodes) : [];
    for (const se of ne) {
      const ee = _e(se, U);
      ee && C.childNodes.push(ee);
    }
    if (ks(e) && e.shadowRoot) for (const se of Array.from(e.shadowRoot.childNodes)) {
      const ee = _e(se, U);
      ee && (Te(e.shadowRoot) && (ee.isShadow = true), C.childNodes.push(ee));
    }
  }
  if (e.parentNode && Re(e.parentNode) && Te(e.parentNode) && (C.isShadow = true), C.type === $.Element && C.tagName === "iframe" && !C.needBlock && Gs(e, () => {
    const U = zr(e);
    if (U && m) {
      const ne = _e(U, { doc: U, mirror: n, blockClass: s, blockSelector: i, unblockSelector: o, maskAllText: c, maskTextClass: a, unmaskTextClass: l, maskTextSelector: d, unmaskTextSelector: u, skipChild: false, inlineStylesheet: p, maskInputOptions: f, maskAttributeFn: y, maskTextFn: b, maskInputFn: S, slimDOMOptions: O, dataURLOptions: A, inlineImages: D, recordCanvas: F, preserveWhiteSpace: Z, onSerialize: k, onIframeLoad: m, iframeLoadTimeout: M, onStylesheetLoad: g, stylesheetLoadTimeout: E, keepIframeSrcFn: L, ignoreCSSAttributes: H });
      ne && m(e, ne);
    }
  }, M), C.type === $.Element && C.tagName === "img" && !e.complete && C.needBlock) {
    const U = e, ne = () => {
      if (U.isConnected && !U.complete && q) try {
        const se = U.getBoundingClientRect();
        se.width > 0 && se.height > 0 && q(U, C, se);
      } catch {
      }
      U.removeEventListener("load", ne);
    };
    U.isConnected && U.addEventListener("load", ne);
  }
  return C.type === $.Element && C.tagName === "link" && typeof C.attributes.rel == "string" && (C.attributes.rel === "stylesheet" || C.attributes.rel === "preload" && typeof C.attributes.href == "string" && Fr(C.attributes.href) === "css") && Xs(e, () => {
    if (g) {
      const U = _e(e, { doc: r, mirror: n, blockClass: s, blockSelector: i, unblockSelector: o, maskAllText: c, maskTextClass: a, unmaskTextClass: l, maskTextSelector: d, unmaskTextSelector: u, skipChild: false, inlineStylesheet: p, maskInputOptions: f, maskAttributeFn: y, maskTextFn: b, maskInputFn: S, slimDOMOptions: O, dataURLOptions: A, inlineImages: D, recordCanvas: F, preserveWhiteSpace: Z, onSerialize: k, onIframeLoad: m, iframeLoadTimeout: M, onStylesheetLoad: g, stylesheetLoadTimeout: E, keepIframeSrcFn: L, ignoreCSSAttributes: H });
      U && g(e, U);
    }
  }, E), C.type === $.Element && delete C.needBlock, C;
}
function ri(e, t) {
  const { mirror: r = new Br(), blockClass: n = "rr-block", blockSelector: s = null, unblockSelector: i = null, maskAllText: o = false, maskTextClass: c = "rr-mask", unmaskTextClass: a = null, maskTextSelector: l = null, unmaskTextSelector: d = null, inlineStylesheet: u = true, inlineImages: h = false, recordCanvas: p = false, maskAllInputs: f = false, maskAttributeFn: y, maskTextFn: b, maskInputFn: S, slimDOM: O = false, dataURLOptions: A, preserveWhiteSpace: D, onSerialize: F, onIframeLoad: k, iframeLoadTimeout: m, onBlockedImageLoad: M, onStylesheetLoad: q, stylesheetLoadTimeout: g, keepIframeSrcFn: E = () => false, ignoreCSSAttributes: L = /* @__PURE__ */ new Set([]) } = t || {};
  return _e(e, { doc: e, mirror: r, blockClass: n, blockSelector: s, unblockSelector: i, maskAllText: o, maskTextClass: c, unmaskTextClass: a, maskTextSelector: l, unmaskTextSelector: d, skipChild: false, inlineStylesheet: u, maskInputOptions: f === true ? { color: true, date: true, "datetime-local": true, email: true, month: true, number: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true, textarea: true, select: true } : f === false ? {} : f, maskAttributeFn: y, maskTextFn: b, maskInputFn: S, slimDOMOptions: O === true || O === "all" ? { script: true, comment: true, headFavicon: true, headWhitespace: true, headMetaDescKeywords: O === "all", headMetaSocial: true, headMetaRobots: true, headMetaHttpEquiv: true, headMetaAuthorship: true, headMetaVerification: true } : O === false ? {} : O, dataURLOptions: A, inlineImages: h, recordCanvas: p, preserveWhiteSpace: D, onSerialize: F, onIframeLoad: k, iframeLoadTimeout: m, onBlockedImageLoad: M, onStylesheetLoad: q, stylesheetLoadTimeout: g, keepIframeSrcFn: E, newlyAddedElement: false, ignoreCSSAttributes: L });
}
function G(e, t, r = document) {
  const n = { capture: true, passive: true };
  return r.addEventListener(e, t, n), () => r.removeEventListener(e, t, n);
}
const me = `Please stop import mirror directly. Instead of that,\r
now you can use replayer.getMirror() to access the mirror instance of a replayer,\r
or you can use record.mirror to access the mirror instance during recording.`;
let lr = { map: {}, getId() {
  return console.error(me), -1;
}, getNode() {
  return console.error(me), null;
}, removeNodeFromMap() {
  console.error(me);
}, has() {
  return console.error(me), false;
}, reset() {
  console.error(me);
} };
typeof window < "u" && window.Proxy && window.Reflect && (lr = new Proxy(lr, { get(e, t, r) {
  return t === "map" && console.error(me), Reflect.get(e, t, r);
} }));
function De(e, t, r = {}) {
  let n = null, s = 0;
  return function(...i) {
    const o = Date.now();
    !s && r.leading === false && (s = o);
    const c = t - (o - s), a = this;
    c <= 0 || c > t ? (n && (li(n), n = null), s = o, e.apply(a, i)) : !n && r.trailing !== false && (n = st(() => {
      s = r.leading === false ? 0 : Date.now(), n = null, e.apply(a, i);
    }, c));
  };
}
function qr(e, t, r, n, s = window) {
  const i = s.Object.getOwnPropertyDescriptor(e, t);
  return s.Object.defineProperty(e, t, n ? r : { set(o) {
    st(() => {
      r.set.call(this, o);
    }, 0), i && i.set && i.set.call(this, o);
  } }), () => qr(e, t, i || {}, true);
}
function Wt(e, t, r) {
  try {
    if (!(t in e)) return () => {
    };
    const n = e[t], s = r(n);
    return typeof s == "function" && (s.prototype = s.prototype || {}, Object.defineProperties(s, { __rrweb_original__: { enumerable: false, value: n } })), e[t] = s, () => {
      e[t] = n;
    };
  } catch {
    return () => {
    };
  }
}
let Ge = Date.now;
/[1-9][0-9]{12}/.test(Date.now().toString()) || (Ge = () => (/* @__PURE__ */ new Date()).getTime());
function jr(e) {
  const t = e.document;
  return { left: t.scrollingElement ? t.scrollingElement.scrollLeft : e.pageXOffset !== void 0 ? e.pageXOffset : t?.documentElement.scrollLeft || t?.body?.parentElement?.scrollLeft || t?.body?.scrollLeft || 0, top: t.scrollingElement ? t.scrollingElement.scrollTop : e.pageYOffset !== void 0 ? e.pageYOffset : t?.documentElement.scrollTop || t?.body?.parentElement?.scrollTop || t?.body?.scrollTop || 0 };
}
function Vr() {
  return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight;
}
function Kr() {
  return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth;
}
function Yr(e) {
  if (!e) return null;
  try {
    return e.nodeType === e.ELEMENT_NODE ? e : e.parentElement;
  } catch {
    return null;
  }
}
function X(e, t, r, n, s) {
  if (!e) return false;
  const i = Yr(e);
  if (!i) return false;
  const o = Se(t, r);
  if (!s) {
    const l = n && i.matches(n);
    return o(i) && !l;
  }
  const c = fe(i, o);
  let a = -1;
  return c < 0 ? false : (n && (a = fe(i, Se(null, n))), c > -1 && a < 0 ? true : c < a);
}
function ni(e, t) {
  return t.getId(e) !== -1;
}
function yt(e, t) {
  return t.getId(e) === Ae;
}
function Gr(e, t) {
  if (Re(e)) return false;
  const r = t.getId(e);
  return t.has(r) ? e.parentNode && e.parentNode.nodeType === e.DOCUMENT_NODE ? false : e.parentNode ? Gr(e.parentNode, t) : true : true;
}
function kt(e) {
  return !!e.changedTouches;
}
function si(e = window) {
  "NodeList" in e && !e.NodeList.prototype.forEach && (e.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in e && !e.DOMTokenList.prototype.forEach && (e.DOMTokenList.prototype.forEach = Array.prototype.forEach), Node.prototype.contains || (Node.prototype.contains = (...t) => {
    let r = t[0];
    if (!(0 in t)) throw new TypeError("1 argument is required");
    do
      if (this === r) return true;
    while (r = r && r.parentNode);
    return false;
  });
}
function Xr(e, t) {
  return !!(e.nodeName === "IFRAME" && t.getMeta(e));
}
function Jr(e, t) {
  return !!(e.nodeName === "LINK" && e.nodeType === e.ELEMENT_NODE && e.getAttribute && e.getAttribute("rel") === "stylesheet" && t.getMeta(e));
}
function It(e) {
  return !!e?.shadowRoot;
}
class ii {
  constructor() {
    this.id = 1, this.styleIDMap = /* @__PURE__ */ new WeakMap(), this.idStyleMap = /* @__PURE__ */ new Map();
  }
  getId(t) {
    return this.styleIDMap.get(t) ?? -1;
  }
  has(t) {
    return this.styleIDMap.has(t);
  }
  add(t, r) {
    if (this.has(t)) return this.getId(t);
    let n;
    return r === void 0 ? n = this.id++ : n = r, this.styleIDMap.set(t, n), this.idStyleMap.set(n, t), n;
  }
  getStyle(t) {
    return this.idStyleMap.get(t) || null;
  }
  reset() {
    this.styleIDMap = /* @__PURE__ */ new WeakMap(), this.idStyleMap = /* @__PURE__ */ new Map(), this.id = 1;
  }
  generateId() {
    return this.id++;
  }
}
function Qr(e) {
  let t = null;
  return e.getRootNode?.()?.nodeType === Node.DOCUMENT_FRAGMENT_NODE && e.getRootNode().host && (t = e.getRootNode().host), t;
}
function oi(e) {
  let t = e, r;
  for (; r = Qr(t); ) t = r;
  return t;
}
function ai(e) {
  const t = e.ownerDocument;
  if (!t) return false;
  const r = oi(e);
  return t.contains(r);
}
function Zr(e) {
  const t = e.ownerDocument;
  return t ? t.contains(e) || ai(e) : false;
}
const ur = {};
function zt(e) {
  const t = ur[e];
  if (t) return t;
  const r = window.document;
  let n = window[e];
  if (r && typeof r.createElement == "function") try {
    const s = r.createElement("iframe");
    s.hidden = true, r.head.appendChild(s);
    const i = s.contentWindow;
    i && i[e] && (n = i[e]), r.head.removeChild(s);
  } catch {
  }
  return ur[e] = n.bind(window);
}
function ci(...e) {
  return zt("requestAnimationFrame")(...e);
}
function st(...e) {
  return zt("setTimeout")(...e);
}
function li(...e) {
  return zt("clearTimeout")(...e);
}
var I = ((e) => (e[e.DomContentLoaded = 0] = "DomContentLoaded", e[e.Load = 1] = "Load", e[e.FullSnapshot = 2] = "FullSnapshot", e[e.IncrementalSnapshot = 3] = "IncrementalSnapshot", e[e.Meta = 4] = "Meta", e[e.Custom = 5] = "Custom", e[e.Plugin = 6] = "Plugin", e))(I || {}), w = ((e) => (e[e.Mutation = 0] = "Mutation", e[e.MouseMove = 1] = "MouseMove", e[e.MouseInteraction = 2] = "MouseInteraction", e[e.Scroll = 3] = "Scroll", e[e.ViewportResize = 4] = "ViewportResize", e[e.Input = 5] = "Input", e[e.TouchMove = 6] = "TouchMove", e[e.MediaInteraction = 7] = "MediaInteraction", e[e.StyleSheetRule = 8] = "StyleSheetRule", e[e.CanvasMutation = 9] = "CanvasMutation", e[e.Font = 10] = "Font", e[e.Log = 11] = "Log", e[e.Drag = 12] = "Drag", e[e.StyleDeclaration = 13] = "StyleDeclaration", e[e.Selection = 14] = "Selection", e[e.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", e[e.CustomElement = 16] = "CustomElement", e))(w || {}), Y = ((e) => (e[e.MouseUp = 0] = "MouseUp", e[e.MouseDown = 1] = "MouseDown", e[e.Click = 2] = "Click", e[e.ContextMenu = 3] = "ContextMenu", e[e.DblClick = 4] = "DblClick", e[e.Focus = 5] = "Focus", e[e.Blur = 6] = "Blur", e[e.TouchStart = 7] = "TouchStart", e[e.TouchMove_Departed = 8] = "TouchMove_Departed", e[e.TouchEnd = 9] = "TouchEnd", e[e.TouchCancel = 10] = "TouchCancel", e))(Y || {}), oe = ((e) => (e[e.Mouse = 0] = "Mouse", e[e.Pen = 1] = "Pen", e[e.Touch = 2] = "Touch", e))(oe || {}), ge = ((e) => (e[e.Play = 0] = "Play", e[e.Pause = 1] = "Pause", e[e.Seeked = 2] = "Seeked", e[e.VolumeChange = 3] = "VolumeChange", e[e.RateChange = 4] = "RateChange", e))(ge || {});
let xe;
function ui(e) {
  xe = e;
}
function di() {
  xe = void 0;
}
const x = (e) => xe ? (...r) => {
  try {
    return e(...r);
  } catch (n) {
    if (xe && xe(n) === true) return () => {
    };
    throw n;
  }
} : e;
var dr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", hi = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (var ze = 0; ze < dr.length; ze++) hi[dr.charCodeAt(ze)] = ze;
class hr {
  reset() {
  }
  freeze() {
  }
  unfreeze() {
  }
  lock() {
  }
  unlock() {
  }
  snapshot() {
  }
  addWindow() {
  }
  addShadowRoot() {
  }
  resetShadowRoots() {
  }
}
function Ht(e) {
  try {
    return e.contentDocument;
  } catch {
  }
}
function Ne(e) {
  try {
    return e.contentWindow;
  } catch {
  }
}
class fi {
  constructor(t) {
    this.doc = t, this.unattachedDoc = null;
  }
  parse(t) {
    return this.parseWithConstructableStylesheet(t) || this.parseWithDetachedElement(t);
  }
  parseWithConstructableStylesheet(t) {
    if (typeof CSSStyleSheet > "u" || typeof CSSStyleSheet.prototype.replaceSync != "function") return null;
    try {
      const r = new CSSStyleSheet();
      r.replaceSync(`x { ${t} }`);
      const n = r.cssRules[0];
      return !n || n.type !== CSSRule.STYLE_RULE ? null : n.style;
    } catch {
      return null;
    }
  }
  parseWithDetachedElement(t) {
    const r = this.getUnattachedDoc().createElement("span");
    return r.setAttribute("style", t), r.style;
  }
  getUnattachedDoc() {
    if (!this.unattachedDoc) try {
      this.unattachedDoc = document.implementation.createHTMLDocument();
    } catch {
      this.unattachedDoc = this.doc;
    }
    return this.unattachedDoc;
  }
}
function fr(e) {
  return "__ln" in e;
}
class pi {
  constructor() {
    this.length = 0, this.head = null, this.tail = null;
  }
  get(t) {
    if (t >= this.length) throw new Error("Position outside of list range");
    let r = this.head;
    for (let n = 0; n < t; n++) r = r?.next || null;
    return r;
  }
  addNode(t) {
    const r = { value: t, previous: null, next: null };
    if (t.__ln = r, t.previousSibling && fr(t.previousSibling)) {
      const n = t.previousSibling.__ln.next;
      r.next = n, r.previous = t.previousSibling.__ln, t.previousSibling.__ln.next = r, n && (n.previous = r);
    } else if (t.nextSibling && fr(t.nextSibling) && t.nextSibling.__ln.previous) {
      const n = t.nextSibling.__ln.previous;
      r.previous = n, r.next = t.nextSibling.__ln, t.nextSibling.__ln.previous = r, n && (n.next = r);
    } else this.head && (this.head.previous = r), r.next = this.head, this.head = r;
    r.next === null && (this.tail = r), this.length++;
  }
  removeNode(t) {
    const r = t.__ln;
    this.head && (r.previous ? (r.previous.next = r.next, r.next ? r.next.previous = r.previous : this.tail = r.previous) : (this.head = r.next, this.head ? this.head.previous = null : this.tail = null), t.__ln && delete t.__ln, this.length--);
  }
}
const pr = (e, t) => `${e}@${t}`;
class mi {
  constructor() {
    this.frozen = false, this.locked = false, this.texts = [], this.attributes = [], this.attributeMap = /* @__PURE__ */ new WeakMap(), this.removes = [], this.mapRemoves = [], this.movedMap = {}, this.addedSet = /* @__PURE__ */ new Set(), this.movedSet = /* @__PURE__ */ new Set(), this.droppedSet = /* @__PURE__ */ new Set(), this.processMutations = (t) => {
      t.forEach(this.processMutation), this.emit();
    }, this.emit = () => {
      if (this.frozen || this.locked) return;
      const t = [], r = /* @__PURE__ */ new Set(), n = new pi(), s = (a) => {
        let l = a, d = Ae;
        for (; d === Ae; ) l = l && l.nextSibling, d = l && this.mirror.getId(l);
        return d;
      }, i = (a) => {
        if (!a.parentNode || !Zr(a)) return;
        const l = Re(a.parentNode) ? this.mirror.getId(Qr(a)) : this.mirror.getId(a.parentNode), d = s(a);
        if (l === -1 || d === -1) return n.addNode(a);
        const u = _e(a, { doc: this.doc, mirror: this.mirror, blockClass: this.blockClass, blockSelector: this.blockSelector, maskAllText: this.maskAllText, unblockSelector: this.unblockSelector, maskTextClass: this.maskTextClass, unmaskTextClass: this.unmaskTextClass, maskTextSelector: this.maskTextSelector, unmaskTextSelector: this.unmaskTextSelector, skipChild: true, newlyAddedElement: true, inlineStylesheet: this.inlineStylesheet, maskInputOptions: this.maskInputOptions, maskAttributeFn: this.maskAttributeFn, maskTextFn: this.maskTextFn, maskInputFn: this.maskInputFn, slimDOMOptions: this.slimDOMOptions, dataURLOptions: this.dataURLOptions, recordCanvas: this.recordCanvas, inlineImages: this.inlineImages, onSerialize: (h) => {
          Xr(h, this.mirror) && !X(h, this.blockClass, this.blockSelector, this.unblockSelector, false) && this.iframeManager.addIframe(h), Jr(h, this.mirror) && this.stylesheetManager.trackLinkElement(h), It(a) && this.shadowDomManager.addShadowRoot(a.shadowRoot, this.doc);
        }, onIframeLoad: (h, p) => {
          if (X(h, this.blockClass, this.blockSelector, this.unblockSelector, false)) return;
          this.iframeManager.attachIframe(h, p);
          const f = Ne(h);
          f && this.canvasManager.addWindow(f), this.shadowDomManager.observeAttachShadow(h);
        }, onStylesheetLoad: (h, p) => {
          this.stylesheetManager.attachLinkElement(h, p);
        }, onBlockedImageLoad: (h, p, { width: f, height: y }) => {
          this.mutationCb({ adds: [], removes: [], texts: [], attributes: [{ id: p.id, attributes: { style: { width: `${f}px`, height: `${y}px` } } }] });
        }, ignoreCSSAttributes: this.ignoreCSSAttributes });
        u && (t.push({ parentId: l, nextId: d, node: u }), r.add(u.id));
      };
      for (; this.mapRemoves.length; ) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
      for (const a of this.movedSet) mr(this.removes, a, this.mirror) && !this.movedSet.has(a.parentNode) || i(a);
      for (const a of this.addedSet) !gr(this.droppedSet, a) && !mr(this.removes, a, this.mirror) || gr(this.movedSet, a) ? i(a) : this.droppedSet.add(a);
      let o = null;
      for (; n.length; ) {
        let a = null;
        if (o) {
          const l = this.mirror.getId(o.value.parentNode), d = s(o.value);
          l !== -1 && d !== -1 && (a = o);
        }
        if (!a) {
          let l = n.tail;
          for (; l; ) {
            const d = l;
            if (l = l.previous, d) {
              const u = this.mirror.getId(d.value.parentNode);
              if (s(d.value) === -1) continue;
              if (u !== -1) {
                a = d;
                break;
              } else {
                const p = d.value;
                if (p.parentNode && p.parentNode.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const f = p.parentNode.host;
                  if (this.mirror.getId(f) !== -1) {
                    a = d;
                    break;
                  }
                }
              }
            }
          }
        }
        if (!a) {
          for (; n.head; ) n.removeNode(n.head.value);
          break;
        }
        o = a.previous, n.removeNode(a.value), i(a.value);
      }
      const c = { texts: this.texts.map((a) => ({ id: this.mirror.getId(a.node), value: a.value })).filter((a) => !r.has(a.id)).filter((a) => this.mirror.has(a.id)), attributes: this.attributes.map((a) => {
        const { attributes: l } = a;
        if (typeof l.style == "string") {
          const d = JSON.stringify(a.styleDiff), u = JSON.stringify(a._unchangedStyles);
          d.length < l.style.length && (d + u).split("var(").length === l.style.split("var(").length && (l.style = a.styleDiff);
        }
        return { id: this.mirror.getId(a.node), attributes: l };
      }).filter((a) => !r.has(a.id)).filter((a) => this.mirror.has(a.id)), removes: this.removes, adds: t };
      !c.texts.length && !c.attributes.length && !c.removes.length && !c.adds.length || (this.texts = [], this.attributes = [], this.attributeMap = /* @__PURE__ */ new WeakMap(), this.removes = [], this.addedSet = /* @__PURE__ */ new Set(), this.movedSet = /* @__PURE__ */ new Set(), this.droppedSet = /* @__PURE__ */ new Set(), this.movedMap = {}, this.mutationCb(c));
    }, this.processMutation = (t) => {
      if (!yt(t.target, this.mirror)) switch (t.type) {
        case "characterData": {
          const r = t.target.textContent;
          !X(t.target, this.blockClass, this.blockSelector, this.unblockSelector, false) && r !== t.oldValue && this.texts.push({ value: be(t.target, this.maskTextClass, this.maskTextSelector, this.unmaskTextClass, this.unmaskTextSelector, this.maskAllText) && r ? this.maskTextFn ? this.maskTextFn(r, Yr(t.target)) : r.replace(/[\S]/g, "*") : r, node: t.target });
          break;
        }
        case "attributes": {
          const r = t.target;
          let n = t.attributeName, s = t.target.getAttribute(n);
          if (n === "value") {
            const o = Ft(r), c = r.tagName;
            s = Ke(r, c, o);
            const a = rt({ maskInputOptions: this.maskInputOptions, tagName: c, type: o }), l = be(t.target, this.maskTextClass, this.maskTextSelector, this.unmaskTextClass, this.unmaskTextSelector, a);
            s = Oe({ isMasked: l, element: r, value: s, maskInputFn: this.maskInputFn });
          }
          if (X(t.target, this.blockClass, this.blockSelector, this.unblockSelector, false) || s === t.oldValue) return;
          let i = this.attributeMap.get(t.target);
          if (r.tagName === "IFRAME" && n === "src" && !this.keepIframeSrcFn(s)) if (!Ht(r)) n = "rr_src";
          else return;
          if (i || (i = { node: t.target, attributes: {}, styleDiff: {}, _unchangedStyles: {} }, this.attributes.push(i), this.attributeMap.set(t.target, i)), n === "type" && r.tagName === "INPUT" && (t.oldValue || "").toLowerCase() === "password" && r.setAttribute("data-rr-is-password", "true"), !$r(r.tagName, n) && (i.attributes[n] = Hr(this.doc, we(r.tagName), we(n), s, r, this.maskAttributeFn), n === "style")) {
            const o = t.oldValue ? this.styleDeclarationParser.parse(t.oldValue) : null;
            for (const c of Array.from(r.style)) {
              const a = r.style.getPropertyValue(c), l = r.style.getPropertyPriority(c);
              a !== (o?.getPropertyValue(c) || "") || l !== (o?.getPropertyPriority(c) || "") ? l === "" ? i.styleDiff[c] = a : i.styleDiff[c] = [a, l] : i._unchangedStyles[c] = [a, l];
            }
            if (o) for (const c of Array.from(o)) r.style.getPropertyValue(c) === "" && (i.styleDiff[c] = false);
          }
          break;
        }
        case "childList": {
          if (X(t.target, this.blockClass, this.blockSelector, this.unblockSelector, true)) return;
          t.addedNodes.forEach((r) => this.genAdds(r, t.target)), t.removedNodes.forEach((r) => {
            const n = this.mirror.getId(r), s = Re(t.target) ? this.mirror.getId(t.target.host) : this.mirror.getId(t.target);
            X(t.target, this.blockClass, this.blockSelector, this.unblockSelector, false) || yt(r, this.mirror) || !ni(r, this.mirror) || (this.addedSet.has(r) ? (Ct(this.addedSet, r), this.droppedSet.add(r)) : this.addedSet.has(t.target) && n === -1 || Gr(t.target, this.mirror) || (this.movedSet.has(r) && this.movedMap[pr(n, s)] ? Ct(this.movedSet, r) : this.removes.push({ parentId: s, id: n, isShadow: Re(t.target) && Te(t.target) ? true : void 0 })), this.mapRemoves.push(r));
          });
          break;
        }
      }
    }, this.genAdds = (t, r) => {
      if (!this.processedNodeManager.inOtherBuffer(t, this) && !(this.addedSet.has(t) || this.movedSet.has(t))) {
        if (this.mirror.hasNode(t)) {
          if (yt(t, this.mirror)) return;
          this.movedSet.add(t);
          let n = null;
          r && this.mirror.hasNode(r) && (n = this.mirror.getId(r)), n && n !== -1 && (this.movedMap[pr(this.mirror.getId(t), n)] = true);
        } else this.addedSet.add(t), this.droppedSet.delete(t);
        X(t, this.blockClass, this.blockSelector, this.unblockSelector, false) || (t.childNodes && t.childNodes.forEach((n) => this.genAdds(n)), It(t) && t.shadowRoot.childNodes.forEach((n) => {
          this.processedNodeManager.add(n, this), this.genAdds(n, t);
        }));
      }
    };
  }
  init(t) {
    ["mutationCb", "blockClass", "blockSelector", "unblockSelector", "maskAllText", "maskTextClass", "unmaskTextClass", "maskTextSelector", "unmaskTextSelector", "inlineStylesheet", "maskInputOptions", "maskAttributeFn", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager", "ignoreCSSAttributes"].forEach((r) => {
      this[r] = t[r];
    }), this.styleDeclarationParser = new fi(this.doc);
  }
  freeze() {
    this.frozen = true, this.canvasManager.freeze();
  }
  unfreeze() {
    this.frozen = false, this.canvasManager.unfreeze(), this.emit();
  }
  isFrozen() {
    return this.frozen;
  }
  lock() {
    this.locked = true, this.canvasManager.lock();
  }
  unlock() {
    this.locked = false, this.canvasManager.unlock(), this.emit();
  }
  reset() {
    this.shadowDomManager.reset(), this.canvasManager.reset();
  }
}
function Ct(e, t) {
  e.delete(t), t.childNodes?.forEach((r) => Ct(e, r));
}
function mr(e, t, r) {
  return e.length === 0 ? false : gi(e, t, r);
}
function gi(e, t, r) {
  let n = t.parentNode;
  for (; n; ) {
    const s = r.getId(n);
    if (e.some((i) => i.id === s)) return true;
    n = n.parentNode;
  }
  return false;
}
function gr(e, t) {
  return e.size === 0 ? false : en(e, t);
}
function en(e, t) {
  const { parentNode: r } = t;
  return r ? e.has(r) ? true : en(e, r) : false;
}
const ve = [];
function Be(e) {
  try {
    if ("composedPath" in e) {
      const t = e.composedPath();
      if (t.length) return t[0];
    } else if ("path" in e && e.path.length) return e.path[0];
  } catch {
  }
  return e && e.target;
}
function tn(e, t) {
  const r = new mi();
  ve.push(r), r.init(e);
  let n = window.MutationObserver || window.__rrMutationObserver;
  const s = window?.Zone?.__symbol__?.("MutationObserver");
  s && window[s] && (n = window[s]);
  const i = new n(x((o) => {
    e.onMutation && e.onMutation(o) === false || r.processMutations.bind(r)(o);
  }));
  return i.observe(t, { attributes: true, attributeOldValue: true, characterData: true, characterDataOldValue: true, childList: true, subtree: true }), i;
}
function yi({ mousemoveCb: e, sampling: t, doc: r, mirror: n }) {
  if (t.mousemove === false) return () => {
  };
  const s = typeof t.mousemove == "number" ? t.mousemove : 50, i = typeof t.mousemoveCallback == "number" ? t.mousemoveCallback : 500;
  let o = [], c;
  const a = De(x((u) => {
    const h = Date.now() - c;
    e(o.map((p) => (p.timeOffset -= h, p)), u), o = [], c = null;
  }), i), l = x(De(x((u) => {
    const h = Be(u), { clientX: p, clientY: f } = kt(u) ? u.changedTouches[0] : u;
    c || (c = Ge()), o.push({ x: p, y: f, id: n.getId(h), timeOffset: Ge() - c }), a(typeof DragEvent < "u" && u instanceof DragEvent ? w.Drag : u instanceof MouseEvent ? w.MouseMove : w.TouchMove);
  }), s, { trailing: false })), d = [G("mousemove", l, r), G("touchmove", l, r), G("drag", l, r)];
  return x(() => {
    d.forEach((u) => u());
  });
}
function Si({ mouseInteractionCb: e, doc: t, mirror: r, blockClass: n, blockSelector: s, unblockSelector: i, sampling: o }) {
  if (o.mouseInteraction === false) return () => {
  };
  const c = o.mouseInteraction === true || o.mouseInteraction === void 0 ? {} : o.mouseInteraction, a = [];
  let l = null;
  const d = (u) => (h) => {
    const p = Be(h);
    if (X(p, n, s, i, true)) return;
    let f = null, y = u;
    if ("pointerType" in h) {
      switch (h.pointerType) {
        case "mouse":
          f = oe.Mouse;
          break;
        case "touch":
          f = oe.Touch;
          break;
        case "pen":
          f = oe.Pen;
          break;
      }
      f === oe.Touch ? Y[u] === Y.MouseDown ? y = "TouchStart" : Y[u] === Y.MouseUp && (y = "TouchEnd") : oe.Pen;
    } else kt(h) && (f = oe.Touch);
    f !== null ? (l = f, (y.startsWith("Touch") && f === oe.Touch || y.startsWith("Mouse") && f === oe.Mouse) && (f = null)) : Y[u] === Y.Click && (f = l, l = null);
    const b = kt(h) ? h.changedTouches[0] : h;
    if (!b) return;
    const S = r.getId(p), { clientX: O, clientY: A } = b;
    x(e)({ type: Y[y], id: S, x: O, y: A, ...f !== null && { pointerType: f } });
  };
  return Object.keys(Y).filter((u) => Number.isNaN(Number(u)) && !u.endsWith("_Departed") && c[u] !== false).forEach((u) => {
    let h = we(u);
    const p = d(u);
    if (window.PointerEvent) switch (Y[u]) {
      case Y.MouseDown:
      case Y.MouseUp:
        h = h.replace("mouse", "pointer");
        break;
      case Y.TouchStart:
      case Y.TouchEnd:
        return;
    }
    a.push(G(h, p, t));
  }), x(() => {
    a.forEach((u) => u());
  });
}
function rn({ scrollCb: e, doc: t, mirror: r, blockClass: n, blockSelector: s, unblockSelector: i, sampling: o }) {
  const c = x(De(x((a) => {
    const l = Be(a);
    if (!l || X(l, n, s, i, true)) return;
    const d = r.getId(l);
    if (l === t && t.defaultView) {
      const u = jr(t.defaultView);
      e({ id: d, x: u.left, y: u.top });
    } else e({ id: d, x: l.scrollLeft, y: l.scrollTop });
  }), o.scroll || 100));
  return G("scroll", c, t);
}
function _i({ viewportResizeCb: e }, { win: t }) {
  let r = -1, n = -1;
  const s = x(De(x(() => {
    const i = Vr(), o = Kr();
    (r !== i || n !== o) && (e({ width: Number(o), height: Number(i) }), r = i, n = o);
  }), 200));
  return G("resize", s, t);
}
const vi = ["INPUT", "TEXTAREA", "SELECT"], yr = /* @__PURE__ */ new WeakMap();
function wi({ inputCb: e, doc: t, mirror: r, blockClass: n, blockSelector: s, unblockSelector: i, ignoreClass: o, ignoreSelector: c, maskInputOptions: a, maskInputFn: l, sampling: d, userTriggeredOnInput: u, maskTextClass: h, unmaskTextClass: p, maskTextSelector: f, unmaskTextSelector: y }) {
  function b(m) {
    let M = Be(m);
    const q = m.isTrusted, g = M && bt(M.tagName);
    if (g === "OPTION" && (M = M.parentElement), !M || !g || vi.indexOf(g) < 0 || X(M, n, s, i, true)) return;
    const E = M;
    if (E.classList.contains(o) || c && E.matches(c)) return;
    const L = Ft(M);
    let z = Ke(E, g, L), H = false;
    const Z = rt({ maskInputOptions: a, tagName: g, type: L }), V = be(M, h, f, p, y, Z);
    (L === "radio" || L === "checkbox") && (H = M.checked), z = Oe({ isMasked: V, element: M, value: z, maskInputFn: l }), S(M, u ? { text: z, isChecked: H, userTriggered: q } : { text: z, isChecked: H });
    const K = M.name;
    L === "radio" && K && H && t.querySelectorAll(`input[type="radio"][name="${K}"]`).forEach((C) => {
      if (C !== M) {
        const J = Oe({ isMasked: V, element: C, value: Ke(C, g, L), maskInputFn: l });
        S(C, u ? { text: J, isChecked: !H, userTriggered: false } : { text: J, isChecked: !H });
      }
    });
  }
  function S(m, M) {
    const q = yr.get(m);
    if (!q || q.text !== M.text || q.isChecked !== M.isChecked) {
      yr.set(m, M);
      const g = r.getId(m);
      x(e)({ ...M, id: g });
    }
  }
  const A = (d.input === "last" ? ["change"] : ["input", "change"]).map((m) => G(m, x(b), t)), D = t.defaultView;
  if (!D) return () => {
    A.forEach((m) => m());
  };
  const F = D.Object.getOwnPropertyDescriptor(D.HTMLInputElement.prototype, "value"), k = [[D.HTMLInputElement.prototype, "value"], [D.HTMLInputElement.prototype, "checked"], [D.HTMLSelectElement.prototype, "value"], [D.HTMLTextAreaElement.prototype, "value"], [D.HTMLSelectElement.prototype, "selectedIndex"], [D.HTMLOptionElement.prototype, "selected"]];
  return F && F.set && A.push(...k.map((m) => qr(m[0], m[1], { set() {
    x(b)({ target: this, isTrusted: false });
  } }, false, D))), x(() => {
    A.forEach((m) => m());
  });
}
function Xe(e) {
  const t = [];
  function r(n, s) {
    if (He("CSSGroupingRule") && n.parentRule instanceof CSSGroupingRule || He("CSSMediaRule") && n.parentRule instanceof CSSMediaRule || He("CSSSupportsRule") && n.parentRule instanceof CSSSupportsRule || He("CSSConditionRule") && n.parentRule instanceof CSSConditionRule) {
      const o = Array.from(n.parentRule.cssRules).indexOf(n);
      s.unshift(o);
    } else if (n.parentStyleSheet) {
      const o = Array.from(n.parentStyleSheet.cssRules).indexOf(n);
      s.unshift(o);
    }
    return s;
  }
  return r(e, t);
}
function ce(e, t, r) {
  let n, s;
  return e ? (e.ownerNode ? n = t.getId(e.ownerNode) : s = r.getId(e), { styleId: s, id: n }) : {};
}
function bi({ styleSheetRuleCb: e, mirror: t, stylesheetManager: r }, { win: n }) {
  if (!n.CSSStyleSheet || !n.CSSStyleSheet.prototype) return () => {
  };
  const s = n.CSSStyleSheet.prototype.insertRule;
  n.CSSStyleSheet.prototype.insertRule = new Proxy(s, { apply: x((d, u, h) => {
    const [p, f] = h, { id: y, styleId: b } = ce(u, t, r.styleMirror);
    return (y && y !== -1 || b && b !== -1) && e({ id: y, styleId: b, adds: [{ rule: p, index: f }] }), d.apply(u, h);
  }) });
  const i = n.CSSStyleSheet.prototype.deleteRule;
  n.CSSStyleSheet.prototype.deleteRule = new Proxy(i, { apply: x((d, u, h) => {
    const [p] = h, { id: f, styleId: y } = ce(u, t, r.styleMirror);
    return (f && f !== -1 || y && y !== -1) && e({ id: f, styleId: y, removes: [{ index: p }] }), d.apply(u, h);
  }) });
  let o;
  n.CSSStyleSheet.prototype.replace && (o = n.CSSStyleSheet.prototype.replace, n.CSSStyleSheet.prototype.replace = new Proxy(o, { apply: x((d, u, h) => {
    const [p] = h, { id: f, styleId: y } = ce(u, t, r.styleMirror);
    return (f && f !== -1 || y && y !== -1) && e({ id: f, styleId: y, replace: p }), d.apply(u, h);
  }) }));
  let c;
  n.CSSStyleSheet.prototype.replaceSync && (c = n.CSSStyleSheet.prototype.replaceSync, n.CSSStyleSheet.prototype.replaceSync = new Proxy(c, { apply: x((d, u, h) => {
    const [p] = h, { id: f, styleId: y } = ce(u, t, r.styleMirror);
    return (f && f !== -1 || y && y !== -1) && e({ id: f, styleId: y, replaceSync: p }), d.apply(u, h);
  }) }));
  const a = {};
  $e("CSSGroupingRule") ? a.CSSGroupingRule = n.CSSGroupingRule : ($e("CSSMediaRule") && (a.CSSMediaRule = n.CSSMediaRule), $e("CSSConditionRule") && (a.CSSConditionRule = n.CSSConditionRule), $e("CSSSupportsRule") && (a.CSSSupportsRule = n.CSSSupportsRule));
  const l = {};
  return Object.entries(a).forEach(([d, u]) => {
    l[d] = { insertRule: u.prototype.insertRule, deleteRule: u.prototype.deleteRule }, u.prototype.insertRule = new Proxy(l[d].insertRule, { apply: x((h, p, f) => {
      const [y, b] = f, { id: S, styleId: O } = ce(p.parentStyleSheet, t, r.styleMirror);
      return (S && S !== -1 || O && O !== -1) && e({ id: S, styleId: O, adds: [{ rule: y, index: [...Xe(p), b || 0] }] }), h.apply(p, f);
    }) }), u.prototype.deleteRule = new Proxy(l[d].deleteRule, { apply: x((h, p, f) => {
      const [y] = f, { id: b, styleId: S } = ce(p.parentStyleSheet, t, r.styleMirror);
      return (b && b !== -1 || S && S !== -1) && e({ id: b, styleId: S, removes: [{ index: [...Xe(p), y] }] }), h.apply(p, f);
    }) });
  }), x(() => {
    n.CSSStyleSheet.prototype.insertRule = s, n.CSSStyleSheet.prototype.deleteRule = i, o && (n.CSSStyleSheet.prototype.replace = o), c && (n.CSSStyleSheet.prototype.replaceSync = c), Object.entries(a).forEach(([d, u]) => {
      u.prototype.insertRule = l[d].insertRule, u.prototype.deleteRule = l[d].deleteRule;
    });
  });
}
function nn({ mirror: e, stylesheetManager: t }, r) {
  let n = null;
  r.nodeName === "#document" ? n = e.getId(r) : n = e.getId(r.host);
  const s = r.nodeName === "#document" ? r.defaultView?.Document : r.ownerDocument?.defaultView?.ShadowRoot, i = s?.prototype ? Object.getOwnPropertyDescriptor(s?.prototype, "adoptedStyleSheets") : void 0;
  return n === null || n === -1 || !s || !i ? () => {
  } : (Object.defineProperty(r, "adoptedStyleSheets", { configurable: i.configurable, enumerable: i.enumerable, get() {
    return i.get?.call(this);
  }, set(o) {
    const c = i.set?.call(this, o);
    if (n !== null && n !== -1) try {
      t.adoptStyleSheets(o, n);
    } catch {
    }
    return c;
  } }), x(() => {
    Object.defineProperty(r, "adoptedStyleSheets", { configurable: i.configurable, enumerable: i.enumerable, get: i.get, set: i.set });
  }));
}
function Ei({ styleDeclarationCb: e, mirror: t, ignoreCSSAttributes: r, stylesheetManager: n }, { win: s }) {
  const i = s.CSSStyleDeclaration.prototype.setProperty;
  s.CSSStyleDeclaration.prototype.setProperty = new Proxy(i, { apply: x((c, a, l) => {
    const [d, u, h] = l;
    if (r.has(d)) return i.apply(a, [d, u, h]);
    const { id: p, styleId: f } = ce(a.parentRule?.parentStyleSheet, t, n.styleMirror);
    return (p && p !== -1 || f && f !== -1) && e({ id: p, styleId: f, set: { property: d, value: u, priority: h }, index: Xe(a.parentRule) }), c.apply(a, l);
  }) });
  const o = s.CSSStyleDeclaration.prototype.removeProperty;
  return s.CSSStyleDeclaration.prototype.removeProperty = new Proxy(o, { apply: x((c, a, l) => {
    const [d] = l;
    if (r.has(d)) return o.apply(a, [d]);
    const { id: u, styleId: h } = ce(a.parentRule?.parentStyleSheet, t, n.styleMirror);
    return (u && u !== -1 || h && h !== -1) && e({ id: u, styleId: h, remove: { property: d }, index: Xe(a.parentRule) }), c.apply(a, l);
  }) }), x(() => {
    s.CSSStyleDeclaration.prototype.setProperty = i, s.CSSStyleDeclaration.prototype.removeProperty = o;
  });
}
function ki({ mediaInteractionCb: e, blockClass: t, blockSelector: r, unblockSelector: n, mirror: s, sampling: i, doc: o }) {
  const c = x((l) => De(x((d) => {
    const u = Be(d);
    if (!u || X(u, t, r, n, true)) return;
    const { currentTime: h, volume: p, muted: f, playbackRate: y } = u;
    e({ type: l, id: s.getId(u), currentTime: h, volume: p, muted: f, playbackRate: y });
  }), i.media || 500)), a = [G("play", c(ge.Play), o), G("pause", c(ge.Pause), o), G("seeked", c(ge.Seeked), o), G("volumechange", c(ge.VolumeChange), o), G("ratechange", c(ge.RateChange), o)];
  return x(() => {
    a.forEach((l) => l());
  });
}
function Ii({ fontCb: e, doc: t }) {
  const r = t.defaultView;
  if (!r) return () => {
  };
  const n = [], s = /* @__PURE__ */ new WeakMap(), i = r.FontFace;
  r.FontFace = function(a, l, d) {
    const u = new i(a, l, d);
    return s.set(u, { family: a, buffer: typeof l != "string", descriptors: d, fontSource: typeof l == "string" ? l : JSON.stringify(Array.from(new Uint8Array(l))) }), u;
  };
  const o = Wt(t.fonts, "add", function(c) {
    return function(a) {
      return st(x(() => {
        const l = s.get(a);
        l && (e(l), s.delete(a));
      }), 0), c.apply(this, [a]);
    };
  });
  return n.push(() => {
    r.FontFace = i;
  }), n.push(o), x(() => {
    n.forEach((c) => c());
  });
}
function Ci(e) {
  const { doc: t, mirror: r, blockClass: n, blockSelector: s, unblockSelector: i, selectionCb: o } = e;
  let c = true;
  const a = x(() => {
    const l = t.getSelection();
    if (!l || c && l?.isCollapsed) return;
    c = l.isCollapsed || false;
    const d = [], u = l.rangeCount || 0;
    for (let h = 0; h < u; h++) {
      const p = l.getRangeAt(h), { startContainer: f, startOffset: y, endContainer: b, endOffset: S } = p;
      X(f, n, s, i, true) || X(b, n, s, i, true) || d.push({ start: r.getId(f), startOffset: y, end: r.getId(b), endOffset: S });
    }
    o({ ranges: d });
  });
  return a(), G("selectionchange", a);
}
function Mi({ doc: e, customElementCb: t }) {
  const r = e.defaultView;
  return !r || !r.customElements ? () => {
  } : Wt(r.customElements, "define", function(s) {
    return function(i, o, c) {
      try {
        t({ define: { name: i } });
      } catch {
      }
      return s.apply(this, [i, o, c]);
    };
  });
}
function Ri(e, t = {}) {
  const r = e.doc.defaultView;
  if (!r) return () => {
  };
  let n;
  e.recordDOM && (n = tn(e, e.doc));
  const s = yi(e), i = Si(e), o = rn(e), c = _i(e, { win: r }), a = wi(e), l = ki(e);
  let d = () => {
  }, u = () => {
  }, h = () => {
  }, p = () => {
  };
  e.recordDOM && (d = bi(e, { win: r }), u = nn(e, e.doc), h = Ei(e, { win: r }), e.collectFonts && (p = Ii(e)));
  const f = Ci(e), y = Mi(e), b = [];
  for (const S of e.plugins) b.push(S.observer(S.callback, r, S.options));
  return x(() => {
    ve.forEach((S) => S.reset()), n?.disconnect(), s(), i(), o(), c(), a(), l(), d(), u(), h(), p(), f(), y(), b.forEach((S) => S());
  });
}
function He(e) {
  return typeof window[e] < "u";
}
function $e(e) {
  return !!(typeof window[e] < "u" && window[e].prototype && "insertRule" in window[e].prototype && "deleteRule" in window[e].prototype);
}
class Mt {
  constructor(t) {
    this.generateIdFn = t, this.iframeIdToRemoteIdMap = /* @__PURE__ */ new WeakMap(), this.iframeRemoteIdToIdMap = /* @__PURE__ */ new WeakMap();
  }
  getId(t, r, n, s) {
    const i = n || this.getIdToRemoteIdMap(t), o = s || this.getRemoteIdToIdMap(t);
    let c = i.get(r);
    return c || (c = this.generateIdFn(), i.set(r, c), o.set(c, r)), c;
  }
  getIds(t, r) {
    const n = this.getIdToRemoteIdMap(t), s = this.getRemoteIdToIdMap(t);
    return r.map((i) => this.getId(t, i, n, s));
  }
  getRemoteId(t, r, n) {
    const s = n || this.getRemoteIdToIdMap(t);
    if (typeof r != "number") return r;
    const i = s.get(r);
    return i || -1;
  }
  getRemoteIds(t, r) {
    const n = this.getRemoteIdToIdMap(t);
    return r.map((s) => this.getRemoteId(t, s, n));
  }
  reset(t) {
    if (!t) {
      this.iframeIdToRemoteIdMap = /* @__PURE__ */ new WeakMap(), this.iframeRemoteIdToIdMap = /* @__PURE__ */ new WeakMap();
      return;
    }
    this.iframeIdToRemoteIdMap.delete(t), this.iframeRemoteIdToIdMap.delete(t);
  }
  getIdToRemoteIdMap(t) {
    let r = this.iframeIdToRemoteIdMap.get(t);
    return r || (r = /* @__PURE__ */ new Map(), this.iframeIdToRemoteIdMap.set(t, r)), r;
  }
  getRemoteIdToIdMap(t) {
    let r = this.iframeRemoteIdToIdMap.get(t);
    return r || (r = /* @__PURE__ */ new Map(), this.iframeRemoteIdToIdMap.set(t, r)), r;
  }
}
class Ti {
  constructor() {
    this.crossOriginIframeMirror = new Mt(Ut), this.crossOriginIframeRootIdMap = /* @__PURE__ */ new WeakMap();
  }
  addIframe() {
  }
  addLoadListener() {
  }
  attachIframe() {
  }
}
class xi {
  constructor(t) {
    this.iframes = /* @__PURE__ */ new WeakMap(), this.crossOriginIframeMap = /* @__PURE__ */ new WeakMap(), this.crossOriginIframeMirror = new Mt(Ut), this.crossOriginIframeRootIdMap = /* @__PURE__ */ new WeakMap(), this.mutationCb = t.mutationCb, this.wrappedEmit = t.wrappedEmit, this.stylesheetManager = t.stylesheetManager, this.recordCrossOriginIframes = t.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Mt(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = t.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this));
  }
  addIframe(t) {
    this.iframes.set(t, true);
    const r = Ne(t);
    r && this.crossOriginIframeMap.set(r, t);
  }
  addLoadListener(t) {
    this.loadListener = t;
  }
  attachIframe(t, r) {
    this.mutationCb({ adds: [{ parentId: this.mirror.getId(t), nextId: null, node: r }], removes: [], texts: [], attributes: [], isAttachIframe: true }), this.recordCrossOriginIframes && Ne(t)?.addEventListener("message", this.handleMessage.bind(this)), this.loadListener?.(t);
    const n = Ht(t);
    n && n.adoptedStyleSheets && n.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(n.adoptedStyleSheets, this.mirror.getId(n));
  }
  handleMessage(t) {
    const r = t;
    if (r.data.type !== "rrweb" || r.origin !== r.data.origin || !t.source) return;
    const s = this.crossOriginIframeMap.get(t.source);
    if (!s) return;
    const i = this.transformCrossOriginEvent(s, r.data.event);
    i && this.wrappedEmit(i, r.data.isCheckout);
  }
  transformCrossOriginEvent(t, r) {
    switch (r.type) {
      case I.FullSnapshot: {
        this.crossOriginIframeMirror.reset(t), this.crossOriginIframeStyleMirror.reset(t), this.replaceIdOnNode(r.data.node, t);
        const n = r.data.node.id;
        return this.crossOriginIframeRootIdMap.set(t, n), this.patchRootIdOnNode(r.data.node, n), { timestamp: r.timestamp, type: I.IncrementalSnapshot, data: { source: w.Mutation, adds: [{ parentId: this.mirror.getId(t), nextId: null, node: r.data.node }], removes: [], texts: [], attributes: [], isAttachIframe: true } };
      }
      case I.Meta:
      case I.Load:
      case I.DomContentLoaded:
        return false;
      case I.Plugin:
        return r;
      case I.Custom:
        return this.replaceIds(r.data.payload, t, ["id", "parentId", "previousId", "nextId"]), r;
      case I.IncrementalSnapshot:
        switch (r.data.source) {
          case w.Mutation:
            return r.data.adds.forEach((n) => {
              this.replaceIds(n, t, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(n.node, t);
              const s = this.crossOriginIframeRootIdMap.get(t);
              s && this.patchRootIdOnNode(n.node, s);
            }), r.data.removes.forEach((n) => {
              this.replaceIds(n, t, ["parentId", "id"]);
            }), r.data.attributes.forEach((n) => {
              this.replaceIds(n, t, ["id"]);
            }), r.data.texts.forEach((n) => {
              this.replaceIds(n, t, ["id"]);
            }), r;
          case w.Drag:
          case w.TouchMove:
          case w.MouseMove:
            return r.data.positions.forEach((n) => {
              this.replaceIds(n, t, ["id"]);
            }), r;
          case w.ViewportResize:
            return false;
          case w.MediaInteraction:
          case w.MouseInteraction:
          case w.Scroll:
          case w.CanvasMutation:
          case w.Input:
            return this.replaceIds(r.data, t, ["id"]), r;
          case w.StyleSheetRule:
          case w.StyleDeclaration:
            return this.replaceIds(r.data, t, ["id"]), this.replaceStyleIds(r.data, t, ["styleId"]), r;
          case w.Font:
            return r;
          case w.Selection:
            return r.data.ranges.forEach((n) => {
              this.replaceIds(n, t, ["start", "end"]);
            }), r;
          case w.AdoptedStyleSheet:
            return this.replaceIds(r.data, t, ["id"]), this.replaceStyleIds(r.data, t, ["styleIds"]), r.data.styles?.forEach((n) => {
              this.replaceStyleIds(n, t, ["styleId"]);
            }), r;
        }
    }
    return false;
  }
  replace(t, r, n, s) {
    for (const i of s) !Array.isArray(r[i]) && typeof r[i] != "number" || (Array.isArray(r[i]) ? r[i] = t.getIds(n, r[i]) : r[i] = t.getId(n, r[i]));
    return r;
  }
  replaceIds(t, r, n) {
    return this.replace(this.crossOriginIframeMirror, t, r, n);
  }
  replaceStyleIds(t, r, n) {
    return this.replace(this.crossOriginIframeStyleMirror, t, r, n);
  }
  replaceIdOnNode(t, r) {
    this.replaceIds(t, r, ["id", "rootId"]), "childNodes" in t && t.childNodes.forEach((n) => {
      this.replaceIdOnNode(n, r);
    });
  }
  patchRootIdOnNode(t, r) {
    t.type !== $.Document && !t.rootId && (t.rootId = r), "childNodes" in t && t.childNodes.forEach((n) => {
      this.patchRootIdOnNode(n, r);
    });
  }
}
class Oi {
  init() {
  }
  addShadowRoot() {
  }
  observeAttachShadow() {
  }
  reset() {
  }
}
class Ai {
  constructor(t) {
    this.shadowDoms = /* @__PURE__ */ new WeakSet(), this.restoreHandlers = [], this.mutationCb = t.mutationCb, this.scrollCb = t.scrollCb, this.bypassOptions = t.bypassOptions, this.mirror = t.mirror, this.init();
  }
  init() {
    this.reset(), this.patchAttachShadow(Element, document);
  }
  addShadowRoot(t, r) {
    if (!Te(t) || this.shadowDoms.has(t)) return;
    this.shadowDoms.add(t), this.bypassOptions.canvasManager.addShadowRoot(t);
    const n = tn({ ...this.bypassOptions, doc: r, mutationCb: this.mutationCb, mirror: this.mirror, shadowDomManager: this }, t);
    this.restoreHandlers.push(() => n.disconnect()), this.restoreHandlers.push(rn({ ...this.bypassOptions, scrollCb: this.scrollCb, doc: t, mirror: this.mirror })), st(() => {
      t.adoptedStyleSheets && t.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(t.adoptedStyleSheets, this.mirror.getId(t.host)), this.restoreHandlers.push(nn({ mirror: this.mirror, stylesheetManager: this.bypassOptions.stylesheetManager }, t));
    }, 0);
  }
  observeAttachShadow(t) {
    const r = Ht(t), n = Ne(t);
    !r || !n || this.patchAttachShadow(n.Element, r);
  }
  patchAttachShadow(t, r) {
    const n = this;
    this.restoreHandlers.push(Wt(t.prototype, "attachShadow", function(s) {
      return function(i) {
        const o = s.call(this, i);
        return this.shadowRoot && Zr(this) && n.addShadowRoot(this.shadowRoot, r), o;
      };
    }));
  }
  reset() {
    this.restoreHandlers.forEach((t) => {
      try {
        t();
      } catch {
      }
    }), this.restoreHandlers = [], this.shadowDoms = /* @__PURE__ */ new WeakSet(), this.bypassOptions.canvasManager.resetShadowRoots();
  }
}
class Di {
  constructor(t) {
    this.trackedLinkElements = /* @__PURE__ */ new WeakSet(), this.styleMirror = new ii(), this.mutationCb = t.mutationCb, this.adoptedStyleSheetCb = t.adoptedStyleSheetCb;
  }
  attachLinkElement(t, r) {
    "_cssText" in r.attributes && this.mutationCb({ adds: [], removes: [], texts: [], attributes: [{ id: r.id, attributes: r.attributes }] }), this.trackLinkElement(t);
  }
  trackLinkElement(t) {
    this.trackedLinkElements.has(t) || (this.trackedLinkElements.add(t), this.trackStylesheetInLinkElement(t));
  }
  adoptStyleSheets(t, r) {
    if (t.length === 0) return;
    const n = { id: r, styleIds: [] }, s = [];
    for (const i of t) {
      let o;
      this.styleMirror.has(i) ? o = this.styleMirror.getId(i) : (o = this.styleMirror.add(i), s.push({ styleId: o, rules: Array.from(i.rules || CSSRule, (c, a) => ({ rule: Pr(c), index: a })) })), n.styleIds.push(o);
    }
    s.length > 0 && (n.styles = s), this.adoptedStyleSheetCb(n);
  }
  reset() {
    this.styleMirror.reset(), this.trackedLinkElements = /* @__PURE__ */ new WeakSet();
  }
  trackStylesheetInLinkElement(t) {
  }
}
class Ni {
  constructor() {
    this.nodeMap = /* @__PURE__ */ new WeakMap(), this.active = false;
  }
  inOtherBuffer(t, r) {
    const n = this.nodeMap.get(t);
    return n && Array.from(n).some((s) => s !== r);
  }
  add(t, r) {
    this.active || (this.active = true, ci(() => {
      this.nodeMap = /* @__PURE__ */ new WeakMap(), this.active = false;
    })), this.nodeMap.set(t, (this.nodeMap.get(t) || /* @__PURE__ */ new Set()).add(r));
  }
  destroy() {
  }
}
let W, Je;
try {
  if (Array.from([1], (e) => e * 2)[0] !== 2) {
    const e = document.createElement("iframe");
    document.body.appendChild(e), Array.from = e.contentWindow?.Array.from || Array.from, document.body.removeChild(e);
  }
} catch (e) {
  console.debug("Unable to override Array.from", e);
}
const re = Os();
function Q(e = {}) {
  const { emit: t, checkoutEveryNms: r, checkoutEveryNth: n, blockClass: s = "rr-block", blockSelector: i = null, unblockSelector: o = null, ignoreClass: c = "rr-ignore", ignoreSelector: a = null, maskAllText: l = false, maskTextClass: d = "rr-mask", unmaskTextClass: u = null, maskTextSelector: h = null, unmaskTextSelector: p = null, inlineStylesheet: f = true, maskAllInputs: y, maskInputOptions: b, slimDOMOptions: S, maskAttributeFn: O, maskInputFn: A, maskTextFn: D, maxCanvasSize: F = null, packFn: k, sampling: m = {}, dataURLOptions: M = {}, mousemoveWait: q, recordDOM: g = true, recordCanvas: E = false, recordCrossOriginIframes: L = false, recordAfter: z = e.recordAfter === "DOMContentLoaded" ? e.recordAfter : "load", userTriggeredOnInput: H = false, collectFonts: Z = false, inlineImages: V = false, plugins: K, keepIframeSrcFn: C = () => false, ignoreCSSAttributes: J = /* @__PURE__ */ new Set([]), errorHandler: U, onMutation: ne, getCanvasManager: se } = e;
  ui(U);
  const ee = L ? window.parent === window : true;
  let ke = false;
  if (!ee) try {
    window.parent.document && (ke = false);
  } catch {
    ke = true;
  }
  if (ee && !t) throw new Error("emit function is required");
  if (!ee && !ke) return () => {
  };
  q !== void 0 && m.mousemove === void 0 && (m.mousemove = q), re.reset();
  const lt = y === true ? { color: true, date: true, "datetime-local": true, email: true, month: true, number: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true, textarea: true, select: true, radio: true, checkbox: true } : b !== void 0 ? b : {}, ut = S === true || S === "all" ? { script: true, comment: true, headFavicon: true, headWhitespace: true, headMetaSocial: true, headMetaRobots: true, headMetaHttpEquiv: true, headMetaVerification: true, headMetaAuthorship: S === "all", headMetaDescKeywords: S === "all" } : S || {};
  si();
  let dt, ht = 0;
  const Xt = (N) => {
    for (const te of K || []) te.eventProcessor && (N = te.eventProcessor(N));
    return k && !ke && (N = k(N)), N;
  };
  W = (N, te) => {
    const R = N;
    if (R.timestamp = Ge(), ve[0]?.isFrozen() && R.type !== I.FullSnapshot && !(R.type === I.IncrementalSnapshot && R.data.source === w.Mutation) && ve.forEach((j) => j.unfreeze()), ee) t?.(Xt(R), te);
    else if (ke) {
      const j = { type: "rrweb", event: Xt(R), origin: window.location.origin, isCheckout: te };
      window.parent.postMessage(j, "*");
    }
    if (R.type === I.FullSnapshot) dt = R, ht = 0;
    else if (R.type === I.IncrementalSnapshot) {
      if (R.data.source === w.Mutation && R.data.isAttachIframe) return;
      ht++;
      const j = n && ht >= n, T = r && dt && R.timestamp - dt.timestamp > r;
      (j || T) && mt(true);
    }
  };
  const Ie = (N) => {
    W({ type: I.IncrementalSnapshot, data: { source: w.Mutation, ...N } });
  }, Jt = (N) => W({ type: I.IncrementalSnapshot, data: { source: w.Scroll, ...N } }), In = (N) => W({ type: I.IncrementalSnapshot, data: { source: w.CanvasMutation, ...N } }), Cn = (N) => W({ type: I.IncrementalSnapshot, data: { source: w.AdoptedStyleSheet, ...N } }), de = new Di({ mutationCb: Ie, adoptedStyleSheetCb: Cn }), he = typeof __RRWEB_EXCLUDE_IFRAME__ == "boolean" && __RRWEB_EXCLUDE_IFRAME__ ? new Ti() : new xi({ mirror: re, mutationCb: Ie, stylesheetManager: de, recordCrossOriginIframes: L, wrappedEmit: W });
  for (const N of K || []) N.getMirror && N.getMirror({ nodeMirror: re, crossOriginIframeMirror: he.crossOriginIframeMirror, crossOriginIframeStyleMirror: he.crossOriginIframeStyleMirror });
  const ft = new Ni(), pt = Pi(se, { mirror: re, win: window, mutationCb: (N) => W({ type: I.IncrementalSnapshot, data: { source: w.CanvasMutation, ...N } }), recordCanvas: E, blockClass: s, blockSelector: i, unblockSelector: o, maxCanvasSize: F, sampling: m.canvas, dataURLOptions: M, errorHandler: U }), Ue = typeof __RRWEB_EXCLUDE_SHADOW_DOM__ == "boolean" && __RRWEB_EXCLUDE_SHADOW_DOM__ ? new Oi() : new Ai({ mutationCb: Ie, scrollCb: Jt, bypassOptions: { onMutation: ne, blockClass: s, blockSelector: i, unblockSelector: o, maskAllText: l, maskTextClass: d, unmaskTextClass: u, maskTextSelector: h, unmaskTextSelector: p, inlineStylesheet: f, maskInputOptions: lt, dataURLOptions: M, maskAttributeFn: O, maskTextFn: D, maskInputFn: A, recordCanvas: E, inlineImages: V, sampling: m, slimDOMOptions: ut, iframeManager: he, stylesheetManager: de, canvasManager: pt, keepIframeSrcFn: C, processedNodeManager: ft, ignoreCSSAttributes: J }, mirror: re }), mt = (N = false) => {
    if (!g) return;
    W({ type: I.Meta, data: { href: window.location.href, width: Kr(), height: Vr() } }, N), de.reset(), Ue.init(), ve.forEach((R) => R.lock());
    const te = ri(document, { mirror: re, blockClass: s, blockSelector: i, unblockSelector: o, maskAllText: l, maskTextClass: d, unmaskTextClass: u, maskTextSelector: h, unmaskTextSelector: p, inlineStylesheet: f, maskAllInputs: lt, maskAttributeFn: O, maskInputFn: A, maskTextFn: D, slimDOM: ut, dataURLOptions: M, recordCanvas: E, inlineImages: V, onSerialize: (R) => {
      Xr(R, re) && he.addIframe(R), Jr(R, re) && de.trackLinkElement(R), It(R) && Ue.addShadowRoot(R.shadowRoot, document);
    }, onIframeLoad: (R, j) => {
      he.attachIframe(R, j);
      const T = Ne(R);
      T && pt.addWindow(T), Ue.observeAttachShadow(R);
    }, onStylesheetLoad: (R, j) => {
      de.attachLinkElement(R, j);
    }, onBlockedImageLoad: (R, j, { width: T, height: Ce }) => {
      Ie({ adds: [], removes: [], texts: [], attributes: [{ id: j.id, attributes: { style: { width: `${T}px`, height: `${Ce}px` } } }] });
    }, keepIframeSrcFn: C, ignoreCSSAttributes: J });
    if (!te) return console.warn("Failed to snapshot the document");
    W({ type: I.FullSnapshot, data: { node: te, initialOffset: jr(window) } }), ve.forEach((R) => R.unlock()), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && de.adoptStyleSheets(document.adoptedStyleSheets, re.getId(document));
  };
  Je = mt;
  try {
    const N = [], te = (j) => x(Ri)({ onMutation: ne, mutationCb: Ie, mousemoveCb: (T, Ce) => W({ type: I.IncrementalSnapshot, data: { source: Ce, positions: T } }), mouseInteractionCb: (T) => W({ type: I.IncrementalSnapshot, data: { source: w.MouseInteraction, ...T } }), scrollCb: Jt, viewportResizeCb: (T) => W({ type: I.IncrementalSnapshot, data: { source: w.ViewportResize, ...T } }), inputCb: (T) => W({ type: I.IncrementalSnapshot, data: { source: w.Input, ...T } }), mediaInteractionCb: (T) => W({ type: I.IncrementalSnapshot, data: { source: w.MediaInteraction, ...T } }), styleSheetRuleCb: (T) => W({ type: I.IncrementalSnapshot, data: { source: w.StyleSheetRule, ...T } }), styleDeclarationCb: (T) => W({ type: I.IncrementalSnapshot, data: { source: w.StyleDeclaration, ...T } }), canvasMutationCb: In, fontCb: (T) => W({ type: I.IncrementalSnapshot, data: { source: w.Font, ...T } }), selectionCb: (T) => {
      W({ type: I.IncrementalSnapshot, data: { source: w.Selection, ...T } });
    }, customElementCb: (T) => {
      W({ type: I.IncrementalSnapshot, data: { source: w.CustomElement, ...T } });
    }, blockClass: s, ignoreClass: c, ignoreSelector: a, maskAllText: l, maskTextClass: d, unmaskTextClass: u, maskTextSelector: h, unmaskTextSelector: p, maskInputOptions: lt, inlineStylesheet: f, sampling: m, recordDOM: g, recordCanvas: E, inlineImages: V, userTriggeredOnInput: H, collectFonts: Z, doc: j, maskAttributeFn: O, maskInputFn: A, maskTextFn: D, keepIframeSrcFn: C, blockSelector: i, unblockSelector: o, slimDOMOptions: ut, dataURLOptions: M, mirror: re, iframeManager: he, stylesheetManager: de, shadowDomManager: Ue, processedNodeManager: ft, canvasManager: pt, ignoreCSSAttributes: J, plugins: K?.filter((T) => T.observer)?.map((T) => ({ observer: T.observer, options: T.options, callback: (Ce) => W({ type: I.Plugin, data: { plugin: T.name, payload: Ce } }) })) || [] }, {});
    he.addLoadListener((j) => {
      try {
        N.push(te(j.contentDocument));
      } catch (T) {
        console.warn(T);
      }
    });
    const R = () => {
      mt(), N.push(te(document));
    };
    return document.readyState === "interactive" || document.readyState === "complete" ? R() : (N.push(G("DOMContentLoaded", () => {
      W({ type: I.DomContentLoaded, data: {} }), z === "DOMContentLoaded" && R();
    })), N.push(G("load", () => {
      W({ type: I.Load, data: {} }), z === "load" && R();
    }, window))), () => {
      N.forEach((j) => j()), ft.destroy(), Je = void 0, di();
    };
  } catch (N) {
    console.warn(N);
  }
}
function Li(e) {
  if (!Je) throw new Error("please take full snapshot after start recording");
  Je(e);
}
Q.mirror = re;
Q.takeFullSnapshot = Li;
function Pi(e, t) {
  try {
    return e ? e(t) : new hr();
  } catch {
    return console.warn("Unable to initialize CanvasManager"), new hr();
  }
}
var Sr;
(function(e) {
  e[e.NotStarted = 0] = "NotStarted", e[e.Running = 1] = "Running", e[e.Stopped = 2] = "Stopped";
})(Sr || (Sr = {}));
const Bi = 3, Fi = 5;
function $t(e) {
  return e > 9999999999 ? e : e * 1e3;
}
function St(e) {
  return e > 9999999999 ? e / 1e3 : e;
}
function Fe(e, t) {
  t.category !== "sentry.transaction" && (["ui.click", "ui.input"].includes(t.category) ? e.triggerUserActivity() : e.checkAndHandleExpiredSession(), e.addUpdate(() => (e.throttledAddEvent({ type: I.Custom, timestamp: (t.timestamp || 0) * 1e3, data: { tag: "breadcrumb", payload: Ar(t, 10, 1e3) } }), t.category === "console")));
}
const Ui = "button,a";
function sn(e) {
  return e.closest(Ui) || e;
}
function on(e) {
  const t = an(e);
  return !t || !(t instanceof Element) ? t : sn(t);
}
function an(e) {
  return Wi(e) ? e.target : e;
}
function Wi(e) {
  return Nt(e) && "target" in e;
}
let le;
function zi(e) {
  return le || (le = [], Hi()), le.push(e), () => {
    const t = le ? le.indexOf(e) : -1;
    t > -1 && le.splice(t, 1);
  };
}
function Hi() {
  Hn(B, "open", function(e) {
    return function(...t) {
      if (le) try {
        le.forEach((r) => r());
      } catch {
      }
      return e.apply(B, t);
    };
  });
}
const $i = /* @__PURE__ */ new Set([w.Mutation, w.StyleSheetRule, w.StyleDeclaration, w.AdoptedStyleSheet, w.CanvasMutation, w.Selection, w.MediaInteraction]);
function qi(e, t, r) {
  e.handleClick(t, r);
}
class ji {
  constructor(t, r, n = Fe) {
    this._lastMutation = 0, this._lastScroll = 0, this._clicks = [], this._timeout = r.timeout / 1e3, this._threshold = r.threshold / 1e3, this._scrollTimeout = r.scrollTimeout / 1e3, this._replay = t, this._ignoreSelector = r.ignoreSelector, this._addBreadcrumbEvent = n;
  }
  addListeners() {
    const t = zi(() => {
      this._lastMutation = _r();
    });
    this._teardown = () => {
      t(), this._clicks = [], this._lastMutation = 0, this._lastScroll = 0;
    };
  }
  removeListeners() {
    this._teardown && this._teardown(), this._checkClickTimeout && clearTimeout(this._checkClickTimeout);
  }
  handleClick(t, r) {
    if (Ki(r, this._ignoreSelector) || !Yi(t)) return;
    const n = { timestamp: St(t.timestamp), clickBreadcrumb: t, clickCount: 0, node: r };
    this._clicks.some((s) => s.node === n.node && Math.abs(s.timestamp - n.timestamp) < 1) || (this._clicks.push(n), this._clicks.length === 1 && this._scheduleCheckClicks());
  }
  registerMutation(t = Date.now()) {
    this._lastMutation = St(t);
  }
  registerScroll(t = Date.now()) {
    this._lastScroll = St(t);
  }
  registerClick(t) {
    const r = sn(t);
    this._handleMultiClick(r);
  }
  _handleMultiClick(t) {
    this._getClicks(t).forEach((r) => {
      r.clickCount++;
    });
  }
  _getClicks(t) {
    return this._clicks.filter((r) => r.node === t);
  }
  _checkClicks() {
    const t = [], r = _r();
    this._clicks.forEach((n) => {
      !n.mutationAfter && this._lastMutation && (n.mutationAfter = n.timestamp <= this._lastMutation ? this._lastMutation - n.timestamp : void 0), !n.scrollAfter && this._lastScroll && (n.scrollAfter = n.timestamp <= this._lastScroll ? this._lastScroll - n.timestamp : void 0), n.timestamp + this._timeout <= r && t.push(n);
    });
    for (const n of t) {
      const s = this._clicks.indexOf(n);
      s > -1 && (this._generateBreadcrumbs(n), this._clicks.splice(s, 1));
    }
    this._clicks.length && this._scheduleCheckClicks();
  }
  _generateBreadcrumbs(t) {
    const r = this._replay, n = t.scrollAfter && t.scrollAfter <= this._scrollTimeout, s = t.mutationAfter && t.mutationAfter <= this._threshold, i = !n && !s, { clickCount: o, clickBreadcrumb: c } = t;
    if (i) {
      const a = Math.min(t.mutationAfter || this._timeout, this._timeout) * 1e3, l = a < this._timeout * 1e3 ? "mutation" : "timeout", d = { type: "default", message: c.message, timestamp: c.timestamp, category: "ui.slowClickDetected", data: { ...c.data, url: B.location.href, route: r.getCurrentRoute(), timeAfterClickMs: a, endReason: l, clickCount: o || 1 } };
      this._addBreadcrumbEvent(r, d);
      return;
    }
    if (o > 1) {
      const a = { type: "default", message: c.message, timestamp: c.timestamp, category: "ui.multiClick", data: { ...c.data, url: B.location.href, route: r.getCurrentRoute(), clickCount: o, metric: true } };
      this._addBreadcrumbEvent(r, a);
    }
  }
  _scheduleCheckClicks() {
    this._checkClickTimeout && clearTimeout(this._checkClickTimeout), this._checkClickTimeout = Pe(() => this._checkClicks(), 1e3);
  }
}
const Vi = ["A", "BUTTON", "INPUT"];
function Ki(e, t) {
  return !!(!Vi.includes(e.tagName) || e.tagName === "INPUT" && !["submit", "button"].includes(e.getAttribute("type") || "") || e.tagName === "A" && (e.hasAttribute("download") || e.hasAttribute("target") && e.getAttribute("target") !== "_self") || t && e.matches(t));
}
function Yi(e) {
  return !!(e.data && typeof e.data.nodeId == "number" && e.timestamp);
}
function _r() {
  return Date.now() / 1e3;
}
function Gi(e, t) {
  try {
    if (!Xi(t)) return;
    const { source: r } = t.data;
    if ($i.has(r) && e.registerMutation(t.timestamp), r === w.Scroll && e.registerScroll(t.timestamp), Ji(t)) {
      const { type: n, id: s } = t.data, i = Q.mirror.getNode(s);
      i instanceof HTMLElement && n === Y.Click && e.registerClick(i);
    }
  } catch {
  }
}
function Xi(e) {
  return e.type === Bi;
}
function Ji(e) {
  return e.data.source === w.MouseInteraction;
}
function ie(e) {
  return { timestamp: Date.now() / 1e3, type: "default", ...e };
}
var it = ((e) => (e[e.Document = 0] = "Document", e[e.DocumentType = 1] = "DocumentType", e[e.Element = 2] = "Element", e[e.Text = 3] = "Text", e[e.CDATA = 4] = "CDATA", e[e.Comment = 5] = "Comment", e))(it || {});
const cn = /* @__PURE__ */ new Set(["id", "class", "aria-label", "role", "name", "alt", "title", "data-test-id", "data-testid", "disabled", "aria-disabled", "data-sentry-component"]), Qi = /* @__PURE__ */ new Set([...cn, "data-sentry-element"]);
function Zi(e) {
  const t = {};
  for (const r in e) if (cn.has(r)) {
    let n = r;
    (r === "data-testid" || r === "data-test-id") && (n = "testId"), t[n] = e[r];
  }
  return !t["data-sentry-component"] && e["data-sentry-element"] && (t["data-sentry-component"] = e["data-sentry-element"]), t;
}
const eo = (e) => (t) => {
  if (!e.isEnabled()) return;
  const r = to(t);
  if (!r) return;
  const n = t.name === "click", s = n ? t.event : void 0;
  n && e.clickDetector && s?.target && !s.altKey && !s.metaKey && !s.ctrlKey && !s.shiftKey && qi(e.clickDetector, r, on(t.event)), Fe(e, r);
};
function ln(e, t) {
  const r = Q.mirror.getId(e), n = r && Q.mirror.getNode(r), s = n && Q.mirror.getMeta(n), i = s && no(s) ? s : null;
  return { message: t, data: i ? { nodeId: r, node: { id: r, tagName: i.tagName, textContent: Array.from(i.childNodes).map((o) => o.type === it.Text && o.textContent).filter(Boolean).map((o) => o.trim()).join(""), attributes: Zi(i.attributes) } } : {} };
}
function to(e) {
  const { target: t, message: r } = ro(e);
  return ie({ category: `ui.${e.name}`, ...ln(t, r) });
}
function ro(e) {
  const t = e.name === "click";
  let r, n = null;
  try {
    n = t ? on(e.event) : an(e.event), r = Dr(n, { maxStringLength: 200 }) || "<unknown>";
  } catch {
    r = "<unknown>";
  }
  return { target: n, message: r };
}
function no(e) {
  return e.type === it.Element;
}
function so(e, t) {
  if (!e.isEnabled()) return;
  e.updateUserActivity();
  const r = io(t);
  r && Fe(e, r);
}
function io(e) {
  const { metaKey: t, shiftKey: r, ctrlKey: n, altKey: s, key: i, target: o } = e;
  if (!o || oo(o) || !i) return null;
  const c = t || n || s, a = i.length === 1;
  if (!c && a) return null;
  const l = Dr(o, { maxStringLength: 200 }) || "<unknown>", d = ln(o, l);
  return ie({ category: "ui.keyDown", message: l, data: { ...d.data, metaKey: t, shiftKey: r, ctrlKey: n, altKey: s, key: i } });
}
function oo(e) {
  return e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable;
}
const ao = { resource: fo, paint: uo, navigation: ho };
function _t(e, t) {
  return ({ metric: r }) => void t.replayPerformanceEntries.push(e(r));
}
function co(e) {
  return e.map(lo).filter(Boolean);
}
function lo(e) {
  const t = ao[e.entryType];
  return t ? t(e) : null;
}
function Ee(e) {
  return ((Xn() || B.performance.timeOrigin) + e) / 1e3;
}
function uo(e) {
  const { duration: t, entryType: r, name: n, startTime: s } = e, i = Ee(s);
  return { type: r, name: n, start: i, end: i + t, data: void 0 };
}
function ho(e) {
  const { entryType: t, name: r, decodedBodySize: n, duration: s, domComplete: i, encodedBodySize: o, domContentLoadedEventStart: c, domContentLoadedEventEnd: a, domInteractive: l, loadEventStart: d, loadEventEnd: u, redirectCount: h, startTime: p, transferSize: f, type: y } = e;
  return s === 0 ? null : { type: `${t}.${y}`, start: Ee(p), end: Ee(i), name: r, data: { size: f, decodedBodySize: n, encodedBodySize: o, duration: s, domInteractive: l, domContentLoadedEventStart: c, domContentLoadedEventEnd: a, loadEventStart: d, loadEventEnd: u, domComplete: i, redirectCount: h } };
}
function fo(e) {
  const { entryType: t, initiatorType: r, name: n, responseEnd: s, startTime: i, decodedBodySize: o, encodedBodySize: c, responseStatus: a, transferSize: l } = e;
  return ["fetch", "xmlhttprequest"].includes(r) ? null : { type: `${t}.${r}`, start: Ee(i), end: Ee(s), name: n, data: { size: l, statusCode: a, decodedBodySize: o, encodedBodySize: c } };
}
function po(e) {
  const t = e.entries[e.entries.length - 1], r = t?.element ? [t.element] : void 0;
  return qt(e, "largest-contentful-paint", r);
}
function mo(e) {
  return e.sources !== void 0;
}
function go(e) {
  const t = [], r = [];
  for (const n of e.entries) if (mo(n)) {
    const s = [];
    for (const i of n.sources) if (i.node) {
      r.push(i.node);
      const o = Q.mirror.getId(i.node);
      o && s.push(o);
    }
    t.push({ value: n.value, nodeIds: s.length ? s : void 0 });
  }
  return qt(e, "cumulative-layout-shift", r, t);
}
function yo(e) {
  const t = e.entries[e.entries.length - 1], r = t?.target ? [t.target] : void 0;
  return qt(e, "interaction-to-next-paint", r);
}
function qt(e, t, r, n) {
  const s = e.value, i = e.rating, o = Ee(s);
  return { type: "web-vital", name: t, start: o, end: o, data: { value: s, size: s, rating: i, nodeIds: r ? r.map((c) => Q.mirror.getId(c)) : void 0, attributions: n } };
}
function So(e) {
  function t(s) {
    e.performanceEntries.includes(s) || e.performanceEntries.push(s);
  }
  function r({ entries: s }) {
    s.forEach(t);
  }
  const n = [];
  return ["navigation", "paint", "resource"].forEach((s) => {
    n.push(Ln(s, r));
  }), n.push(Pn(_t(po, e)), Bn(_t(go, e)), Fn(_t(yo, e))), () => {
    n.forEach((s) => s());
  };
}
const _ = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__, _o = 'var t=Uint8Array,r=Uint16Array,n=Int32Array,e=new t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i=new t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(t,e){for(var i=new r(31),s=0;s<31;++s)i[s]=e+=1<<t[s-1];var a=new n(i[30]);for(s=1;s<30;++s)for(var o=i[s];o<i[s+1];++o)a[o]=o-i[s]<<5|s;return{b:i,r:a}},o=a(e,2),h=o.b,f=o.r;h[28]=258,f[258]=28;for(var l=a(i,0).r,u=new r(32768),c=0;c<32768;++c){var v=(43690&c)>>1|(21845&c)<<1;v=(61680&(v=(52428&v)>>2|(13107&v)<<2))>>4|(3855&v)<<4,u[c]=((65280&v)>>8|(255&v)<<8)>>1}var d=function(t,n,e){for(var i=t.length,s=0,a=new r(n);s<i;++s)t[s]&&++a[t[s]-1];var o,h=new r(n);for(s=1;s<n;++s)h[s]=h[s-1]+a[s-1]<<1;if(e){o=new r(1<<n);var f=15-n;for(s=0;s<i;++s)if(t[s])for(var l=s<<4|t[s],c=n-t[s],v=h[t[s]-1]++<<c,d=v|(1<<c)-1;v<=d;++v)o[u[v]>>f]=l}else for(o=new r(i),s=0;s<i;++s)t[s]&&(o[s]=u[h[t[s]-1]++]>>15-t[s]);return o},p=new t(288);for(c=0;c<144;++c)p[c]=8;for(c=144;c<256;++c)p[c]=9;for(c=256;c<280;++c)p[c]=7;for(c=280;c<288;++c)p[c]=8;var g=new t(32);for(c=0;c<32;++c)g[c]=5;var w=d(p,9,0),y=d(g,5,0),m=function(t){return(t+7)/8|0},b=function(r,n,e){return(null==e||e>r.length)&&(e=r.length),new t(r.subarray(n,e))},M=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],E=function(t,r,n){var e=new Error(r||M[t]);if(e.code=t,Error.captureStackTrace&&Error.captureStackTrace(e,E),!n)throw e;return e},z=function(t,r,n){n<<=7&r;var e=r/8|0;t[e]|=n,t[e+1]|=n>>8},_=function(t,r,n){n<<=7&r;var e=r/8|0;t[e]|=n,t[e+1]|=n>>8,t[e+2]|=n>>16},x=function(n,e){for(var i=[],s=0;s<n.length;++s)n[s]&&i.push({s:s,f:n[s]});var a=i.length,o=i.slice();if(!a)return{t:F,l:0};if(1==a){var h=new t(i[0].s+1);return h[i[0].s]=1,{t:h,l:1}}i.sort(function(t,r){return t.f-r.f}),i.push({s:-1,f:25001});var f=i[0],l=i[1],u=0,c=1,v=2;for(i[0]={s:-1,f:f.f+l.f,l:f,r:l};c!=a-1;)f=i[i[u].f<i[v].f?u++:v++],l=i[u!=c&&i[u].f<i[v].f?u++:v++],i[c++]={s:-1,f:f.f+l.f,l:f,r:l};var d=o[0].s;for(s=1;s<a;++s)o[s].s>d&&(d=o[s].s);var p=new r(d+1),g=A(i[c-1],p,0);if(g>e){s=0;var w=0,y=g-e,m=1<<y;for(o.sort(function(t,r){return p[r.s]-p[t.s]||t.f-r.f});s<a;++s){var b=o[s].s;if(!(p[b]>e))break;w+=m-(1<<g-p[b]),p[b]=e}for(w>>=y;w>0;){var M=o[s].s;p[M]<e?w-=1<<e-p[M]++-1:++s}for(;s>=0&&w;--s){var E=o[s].s;p[E]==e&&(--p[E],++w)}g=e}return{t:new t(p),l:g}},A=function(t,r,n){return-1==t.s?Math.max(A(t.l,r,n+1),A(t.r,r,n+1)):r[t.s]=n},D=function(t){for(var n=t.length;n&&!t[--n];);for(var e=new r(++n),i=0,s=t[0],a=1,o=function(t){e[i++]=t},h=1;h<=n;++h)if(t[h]==s&&h!=n)++a;else{if(!s&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(s),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(s);a=1,s=t[h]}return{c:e.subarray(0,i),n:n}},T=function(t,r){for(var n=0,e=0;e<r.length;++e)n+=t[e]*r[e];return n},k=function(t,r,n){var e=n.length,i=m(r+2);t[i]=255&e,t[i+1]=e>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var s=0;s<e;++s)t[i+s+4]=n[s];return 8*(i+4+e)},U=function(t,n,a,o,h,f,l,u,c,v,m){z(n,m++,a),++h[256];for(var b=x(h,15),M=b.t,E=b.l,A=x(f,15),U=A.t,C=A.l,F=D(M),I=F.c,S=F.n,L=D(U),O=L.c,j=L.n,q=new r(19),B=0;B<I.length;++B)++q[31&I[B]];for(B=0;B<O.length;++B)++q[31&O[B]];for(var G=x(q,7),H=G.t,J=G.l,K=19;K>4&&!H[s[K-1]];--K);var N,P,Q,R,V=v+5<<3,W=T(h,p)+T(f,g)+l,X=T(h,M)+T(f,U)+l+14+3*K+T(q,H)+2*q[16]+3*q[17]+7*q[18];if(c>=0&&V<=W&&V<=X)return k(n,m,t.subarray(c,c+v));if(z(n,m,1+(X<W)),m+=2,X<W){N=d(M,E,0),P=M,Q=d(U,C,0),R=U;var Y=d(H,J,0);z(n,m,S-257),z(n,m+5,j-1),z(n,m+10,K-4),m+=14;for(B=0;B<K;++B)z(n,m+3*B,H[s[B]]);m+=3*K;for(var Z=[I,O],$=0;$<2;++$){var tt=Z[$];for(B=0;B<tt.length;++B){var rt=31&tt[B];z(n,m,Y[rt]),m+=H[rt],rt>15&&(z(n,m,tt[B]>>5&127),m+=tt[B]>>12)}}}else N=w,P=p,Q=y,R=g;for(B=0;B<u;++B){var nt=o[B];if(nt>255){_(n,m,N[(rt=nt>>18&31)+257]),m+=P[rt+257],rt>7&&(z(n,m,nt>>23&31),m+=e[rt]);var et=31&nt;_(n,m,Q[et]),m+=R[et],et>3&&(_(n,m,nt>>5&8191),m+=i[et])}else _(n,m,N[nt]),m+=P[nt]}return _(n,m,N[256]),m+P[256]},C=new n([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),F=new t(0),I=function(){for(var t=new Int32Array(256),r=0;r<256;++r){for(var n=r,e=9;--e;)n=(1&n&&-306674912)^n>>>1;t[r]=n}return t}(),S=function(){var t=1,r=0;return{p:function(n){for(var e=t,i=r,s=0|n.length,a=0;a!=s;){for(var o=Math.min(a+2655,s);a<o;++a)i+=e+=n[a];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,r=i},d:function(){return(255&(t%=65521))<<24|(65280&t)<<8|(255&(r%=65521))<<8|r>>8}}},L=function(s,a,o,h,u){if(!u&&(u={l:1},a.dictionary)){var c=a.dictionary.subarray(-32768),v=new t(c.length+s.length);v.set(c),v.set(s,c.length),s=v,u.w=c.length}return function(s,a,o,h,u,c){var v=c.z||s.length,d=new t(h+v+5*(1+Math.ceil(v/7e3))+u),p=d.subarray(h,d.length-u),g=c.l,w=7&(c.r||0);if(a){w&&(p[0]=c.r>>3);for(var y=C[a-1],M=y>>13,E=8191&y,z=(1<<o)-1,_=c.p||new r(32768),x=c.h||new r(z+1),A=Math.ceil(o/3),D=2*A,T=function(t){return(s[t]^s[t+1]<<A^s[t+2]<<D)&z},F=new n(25e3),I=new r(288),S=new r(32),L=0,O=0,j=c.i||0,q=0,B=c.w||0,G=0;j+2<v;++j){var H=T(j),J=32767&j,K=x[H];if(_[J]=K,x[H]=J,B<=j){var N=v-j;if((L>7e3||q>24576)&&(N>423||!g)){w=U(s,p,0,F,I,S,O,q,G,j-G,w),q=L=O=0,G=j;for(var P=0;P<286;++P)I[P]=0;for(P=0;P<30;++P)S[P]=0}var Q=2,R=0,V=E,W=J-K&32767;if(N>2&&H==T(j-W))for(var X=Math.min(M,N)-1,Y=Math.min(32767,j),Z=Math.min(258,N);W<=Y&&--V&&J!=K;){if(s[j+Q]==s[j+Q-W]){for(var $=0;$<Z&&s[j+$]==s[j+$-W];++$);if($>Q){if(Q=$,R=W,$>X)break;var tt=Math.min(W,$-2),rt=0;for(P=0;P<tt;++P){var nt=j-W+P&32767,et=nt-_[nt]&32767;et>rt&&(rt=et,K=nt)}}}W+=(J=K)-(K=_[J])&32767}if(R){F[q++]=268435456|f[Q]<<18|l[R];var it=31&f[Q],st=31&l[R];O+=e[it]+i[st],++I[257+it],++S[st],B=j+Q,++L}else F[q++]=s[j],++I[s[j]]}}for(j=Math.max(j,B);j<v;++j)F[q++]=s[j],++I[s[j]];w=U(s,p,g,F,I,S,O,q,G,j-G,w),g||(c.r=7&w|p[w/8|0]<<3,w-=7,c.h=x,c.p=_,c.i=j,c.w=B)}else{for(j=c.w||0;j<v+g;j+=65535){var at=j+65535;at>=v&&(p[w/8|0]=g,at=v),w=k(p,w+1,s.subarray(j,at))}c.i=v}return b(d,0,h+m(w)+u)}(s,null==a.level?6:a.level,null==a.mem?u.l?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(s.length)))):20:12+a.mem,o,h,u)},O=function(t,r,n){for(;n;++r)t[r]=n,n>>>=8},j=function(){function r(r,n){if("function"==typeof r&&(n=r,r={}),this.ondata=n,this.o=r||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new t(98304),this.o.dictionary){var e=this.o.dictionary.subarray(-32768);this.b.set(e,32768-e.length),this.s.i=32768-e.length}}return r.prototype.p=function(t,r){this.ondata(L(t,this.o,0,0,this.s),r)},r.prototype.push=function(r,n){this.ondata||E(5),this.s.l&&E(4);var e=r.length+this.s.z;if(e>this.b.length){if(e>2*this.b.length-32768){var i=new t(-32768&e);i.set(this.b.subarray(0,this.s.z)),this.b=i}var s=this.b.length-this.s.z;this.b.set(r.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(r.subarray(s),32768),this.s.z=r.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(r,this.s.z),this.s.z+=r.length;this.s.l=1&n,(this.s.z>this.s.w+8191||n)&&(this.p(this.b,n||!1),this.s.w=this.s.i,this.s.i-=2),n&&(this.s=this.o={},this.b=F)},r.prototype.flush=function(r){if(this.ondata||E(5),this.s.l&&E(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,r){var n=new t(6);n[0]=this.s.r>>3;var e=k(n,this.s.r,F);this.s.r=0,this.ondata(n.subarray(0,e>>3),!1)}},r}();function q(t,r){r||(r={});var n=function(){var t=-1;return{p:function(r){for(var n=t,e=0;e<r.length;++e)n=I[255&n^r[e]]^n>>>8;t=n},d:function(){return~t}}}(),e=t.length;n.p(t);var i,s=L(t,r,10+((i=r).filename?i.filename.length+1:0),8),a=s.length;return function(t,r){var n=r.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=r.level<2?4:9==r.level?2:0,t[9]=3,0!=r.mtime&&O(t,4,Math.floor(new Date(r.mtime||Date.now())/1e3)),n){t[3]=8;for(var e=0;e<=n.length;++e)t[e+10]=n.charCodeAt(e)}}(s,r),O(s,a-8,n.d()),O(s,a-4,e),s}var B=function(){function t(t,r){this.c=S(),this.v=1,j.call(this,t,r)}return t.prototype.push=function(t,r){this.c.p(t),j.prototype.push.call(this,t,r)},t.prototype.p=function(t,r){var n=L(t,this.o,this.v&&(this.o.dictionary?6:2),r&&4,this.s);this.v&&(function(t,r){var n=r.level,e=0==n?0:n<6?1:9==n?3:2;if(t[0]=120,t[1]=e<<6|(r.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,r.dictionary){var i=S();i.p(r.dictionary),O(t,2,i.d())}}(n,this.o),this.v=0),r&&O(n,n.length-4,this.c.d()),this.ondata(n,r)},t.prototype.flush=function(t){j.prototype.flush.call(this,t)},t}(),G="undefined"!=typeof TextEncoder&&new TextEncoder,H="undefined"!=typeof TextDecoder&&new TextDecoder;try{H.decode(F,{stream:!0})}catch(t){}var J=function(){function t(t){this.ondata=t}return t.prototype.push=function(t,r){this.ondata||E(5),this.d&&E(4),this.ondata(K(t),this.d=r||!1)},t}();function K(r,n){if(G)return G.encode(r);for(var e=r.length,i=new t(r.length+(r.length>>1)),s=0,a=function(t){i[s++]=t},o=0;o<e;++o){if(s+5>i.length){var h=new t(s+8+(e-o<<1));h.set(i),i=h}var f=r.charCodeAt(o);f<128||n?a(f):f<2048?(a(192|f>>6),a(128|63&f)):f>55295&&f<57344?(a(240|(f=65536+(1047552&f)|1023&r.charCodeAt(++o))>>18),a(128|f>>12&63),a(128|f>>6&63),a(128|63&f)):(a(224|f>>12),a(128|f>>6&63),a(128|63&f))}return b(i,0,s)}const N=new class{constructor(){this._init()}clear(){this._init()}addEvent(t){if(!t)throw new Error("Adding invalid event");const r=this._hasEvents?",":"";this.stream.push(r+t),this._hasEvents=!0}finish(){this.stream.push("]",!0);const t=function(t){let r=0;for(const n of t)r+=n.length;const n=new Uint8Array(r);for(let r=0,e=0,i=t.length;r<i;r++){const i=t[r];n.set(i,e),e+=i.length}return n}(this._deflatedData);return this._init(),t}_init(){this._hasEvents=!1,this._deflatedData=[],this.deflate=new B,this.deflate.ondata=(t,r)=>{this._deflatedData.push(t)},this.stream=new J((t,r)=>{this.deflate.push(t,r)}),this.stream.push("[")}},P={clear:()=>{N.clear()},addEvent:t=>N.addEvent(t),finish:()=>N.finish(),compress:t=>function(t){return q(K(t))}(t)};addEventListener("message",function(t){const r=t.data.method,n=t.data.id,e=t.data.arg;if(r in P&&"function"==typeof P[r])try{const t=P[r](e);postMessage({id:n,method:r,success:!0,response:t})}catch(t){postMessage({id:n,method:r,success:!1,response:t.message}),console.error(t)}}),postMessage({id:void 0,method:"init",success:!0,response:void 0});';
function vo() {
  const e = new Blob([_o], { type: "text/javascript" });
  return URL.createObjectURL(e);
}
const vr = ["log", "warn", "error"], je = "[Replay] ";
function vt(e, t = "info") {
  rs({ category: "console", data: { logger: "replay" }, level: t, message: `${je}${e}` }, { level: t });
}
function wo() {
  let e = false, t = false;
  const r = { exception: () => {
  }, infoTick: () => {
  }, setConfig: (n) => {
    e = !!n.captureExceptions, t = !!n.traceInternals;
  } };
  return _ ? (vr.forEach((n) => {
    r[n] = (...s) => {
      gt[n](je, ...s), t && vt(s.join(""), ns(n));
    };
  }), r.exception = (n, ...s) => {
    s.length && r.error && r.error(...s), gt.error(je, n), e ? ts(n, { mechanism: { handled: true, type: "auto.function.replay.debug" } }) : t && vt(n, "error");
  }, r.infoTick = (...n) => {
    gt.log(je, ...n), t && setTimeout(() => vt(n[0]), 0);
  }) : vr.forEach((n) => {
    r[n] = () => {
    };
  }), r;
}
const v = wo();
class jt extends Error {
  constructor() {
    super(`Event buffer exceeded maximum size of ${Bt}.`);
  }
}
class un extends Error {
  constructor() {
    super("Worker destroyed");
  }
}
class dn {
  constructor() {
    this.events = [], this._totalSize = 0, this.hasCheckout = false, this.waitForCheckout = false;
  }
  get hasEvents() {
    return this.events.length > 0;
  }
  get type() {
    return "sync";
  }
  destroy() {
    this.events = [];
  }
  async addEvent(t) {
    const r = JSON.stringify(t).length;
    if (this._totalSize += r, this._totalSize > Bt) throw new jt();
    this.events.push(t);
  }
  finish() {
    return new Promise((t) => {
      const r = this.events;
      this.clear(), t(JSON.stringify(r));
    });
  }
  clear() {
    this.events = [], this._totalSize = 0, this.hasCheckout = false;
  }
  getEarliestTimestamp() {
    let t = null;
    for (const { timestamp: r } of this.events) (t === null || r < t) && (t = r);
    return t === null ? t : $t(t);
  }
}
class bo {
  constructor(t) {
    this._onMessage = ({ data: r }) => {
      const n = r;
      if (typeof n.id != "number") return;
      const s = this._pending.get(n.id);
      if (!(!s || s.method !== n.method)) {
        if (this._pending.delete(n.id), !n.success) {
          _ && v.error("Error in compression worker: ", n.response), s.reject(new Error("Error in compression worker"));
          return;
        }
        s.resolve(n.response);
      }
    }, this._worker = t, this._id = 0, this._pending = /* @__PURE__ */ new Map(), this._worker.addEventListener("message", this._onMessage);
  }
  ensureReady() {
    return this._ensureReadyPromise ? this._ensureReadyPromise : (this._ensureReadyPromise = new Promise((t, r) => {
      this._worker.addEventListener("message", ({ data: n }) => {
        n.success ? t() : (_ && v.warn("Received worker message with unsuccessful status", n), r(new Error("Received worker message with unsuccessful status")));
      }, { once: true }), this._worker.addEventListener("error", (n) => {
        _ && v.warn("Failed to load Replay compression worker", n), r(new Error(`Failed to load Replay compression worker: ${n instanceof ErrorEvent && n.message ? n.message : "Unknown error. This can happen due to CSP policy restrictions, network issues, or the worker script failing to load."}`));
      }, { once: true });
    }), this._ensureReadyPromise);
  }
  destroy() {
    _ && v.log("Destroying compression worker"), this._worker.removeEventListener("message", this._onMessage), this._pending.forEach((t) => t.reject(new un())), this._pending.clear(), this._worker.terminate();
  }
  postMessage(t, r) {
    const n = this._getAndIncrementId();
    return new Promise((s, i) => {
      this._pending.set(n, { method: t, resolve: s, reject: i });
      try {
        this._worker.postMessage({ id: n, method: t, arg: r });
      } catch (o) {
        this._pending.delete(n), i(o);
      }
    });
  }
  _getAndIncrementId() {
    return this._id++;
  }
}
class Eo {
  constructor(t) {
    this._worker = new bo(t), this._earliestTimestamp = null, this._totalSize = 0, this.hasCheckout = false, this.waitForCheckout = false;
  }
  get hasEvents() {
    return !!this._earliestTimestamp;
  }
  get type() {
    return "worker";
  }
  ensureReady() {
    return this._worker.ensureReady();
  }
  destroy() {
    this._worker.destroy();
  }
  addEvent(t) {
    const r = $t(t.timestamp);
    (!this._earliestTimestamp || r < this._earliestTimestamp) && (this._earliestTimestamp = r);
    const n = JSON.stringify(t);
    return this._totalSize += n.length, this._totalSize > Bt ? Promise.reject(new jt()) : this._sendEventToWorker(n);
  }
  finish() {
    return this._finishRequest();
  }
  clear() {
    this._earliestTimestamp = null, this._totalSize = 0, this.hasCheckout = false, this._worker.postMessage("clear").then(null, (t) => {
      _ && v.exception(t, 'Sending "clear" message to worker failed', t);
    });
  }
  getEarliestTimestamp() {
    return this._earliestTimestamp;
  }
  _sendEventToWorker(t) {
    return this._worker.postMessage("addEvent", t);
  }
  async _finishRequest() {
    const t = await this._worker.postMessage("finish");
    return this._earliestTimestamp = null, this._totalSize = 0, t;
  }
}
class ko {
  constructor(t) {
    this._fallback = new dn(), this._compression = new Eo(t), this._used = this._fallback, this._ensureWorkerIsLoadedPromise = this._ensureWorkerIsLoaded();
  }
  get waitForCheckout() {
    return this._used.waitForCheckout;
  }
  get type() {
    return this._used.type;
  }
  get hasEvents() {
    return this._used.hasEvents;
  }
  get hasCheckout() {
    return this._used.hasCheckout;
  }
  set hasCheckout(t) {
    this._used.hasCheckout = t;
  }
  set waitForCheckout(t) {
    this._used.waitForCheckout = t;
  }
  destroy() {
    this._fallback.destroy(), this._compression.destroy();
  }
  clear() {
    return this._used.clear();
  }
  getEarliestTimestamp() {
    return this._used.getEarliestTimestamp();
  }
  addEvent(t) {
    return this._used.addEvent(t);
  }
  async finish() {
    return await this.ensureWorkerIsLoaded(), this._used.finish();
  }
  ensureWorkerIsLoaded() {
    return this._ensureWorkerIsLoadedPromise;
  }
  async _ensureWorkerIsLoaded() {
    try {
      await this._compression.ensureReady();
    } catch (t) {
      _ && v.exception(t, "Failed to load the compression worker, falling back to simple buffer");
      return;
    }
    await this._switchToCompressionWorker();
  }
  async _switchToCompressionWorker() {
    const { events: t, hasCheckout: r, waitForCheckout: n } = this._fallback, s = [];
    for (const i of t) s.push(this._compression.addEvent(i));
    this._compression.hasCheckout = r, this._compression.waitForCheckout = n, this._used = this._compression;
    try {
      await Promise.all(s), this._fallback.clear();
    } catch (i) {
      if (i instanceof un) return;
      _ && v.exception(i, "Failed to add events when switching buffers.");
    }
  }
}
function Io({ useCompression: e, workerUrl: t }) {
  if (e && window.Worker) {
    const r = Co(t);
    if (r) return r;
  }
  return _ && v.log("Using simple buffer"), new dn();
}
function Co(e) {
  try {
    const t = e || Mo();
    if (!t) return;
    _ && v.log(`Using compression worker${e ? ` from ${e}` : ""}`);
    const r = new Worker(t);
    return new ko(r);
  } catch (t) {
    _ && v.exception(t, "Failed to create compression worker");
  }
}
function Mo() {
  return typeof __SENTRY_EXCLUDE_REPLAY_WORKER__ > "u" || !__SENTRY_EXCLUDE_REPLAY_WORKER__ ? vo() : "";
}
function Vt() {
  try {
    return "sessionStorage" in B && !!B.sessionStorage;
  } catch {
    return false;
  }
}
function Ro(e) {
  To(), e.session = void 0;
}
function To() {
  if (Vt()) try {
    B.sessionStorage.removeItem(Lt);
  } catch {
  }
}
function hn(e) {
  return e === void 0 ? false : Math.random() < e;
}
function ot(e) {
  if (Vt()) try {
    B.sessionStorage.setItem(Lt, JSON.stringify(e));
  } catch {
  }
}
function fn(e) {
  const t = Date.now(), r = e.id || $n(), n = e.started || t, s = e.lastActivity || t, i = e.segmentId || 0, o = e.sampled, c = e.previousSessionId, a = e.dirty || false;
  return { id: r, started: n, lastActivity: s, segmentId: i, sampled: o, previousSessionId: c, dirty: a };
}
function xo(e, t) {
  return hn(e) ? "session" : t ? "buffer" : false;
}
function wr({ sessionSampleRate: e, allowBuffering: t, stickySession: r = false }, { previousSessionId: n } = {}) {
  const s = xo(e, t), i = fn({ sampled: s, previousSessionId: n });
  return r && ot(i), i;
}
function Oo() {
  if (!Vt()) return null;
  try {
    const e = B.sessionStorage.getItem(Lt);
    if (!e) return null;
    const t = JSON.parse(e);
    return _ && v.infoTick("Loading existing session"), fn(t);
  } catch {
    return null;
  }
}
function Rt(e, t, r = +/* @__PURE__ */ new Date()) {
  return e === null || t === void 0 || t < 0 ? true : t === 0 ? false : e + t <= r;
}
function Ao(e, { maxReplayDuration: t, sessionIdleExpire: r, targetTime: n = Date.now() }) {
  return Rt(e.started, t, n) || Rt(e.lastActivity, r, n);
}
function Qe(e, { sessionIdleExpire: t, maxReplayDuration: r }) {
  return !(!Ao(e, { sessionIdleExpire: t, maxReplayDuration: r }) || e.sampled === "buffer" && e.segmentId === 0);
}
function wt({ sessionIdleExpire: e, maxReplayDuration: t, previousSessionId: r }, n) {
  const s = n.stickySession && Oo();
  return s ? Qe(s, { sessionIdleExpire: e, maxReplayDuration: t }) ? (_ && v.infoTick("Session in sessionStorage is expired, creating new one..."), wr(n, { previousSessionId: s.id })) : s : (_ && v.infoTick("Creating new session"), wr(n, { previousSessionId: r }));
}
function Do(e) {
  return e.type === I.Custom;
}
function Kt(e, t, r) {
  return mn(e, t) ? (pn(e, t, r), true) : false;
}
function No(e, t, r) {
  return mn(e, t) ? pn(e, t, r) : Promise.resolve(null);
}
async function pn(e, t, r) {
  const { eventBuffer: n } = e;
  if (!n || n.waitForCheckout && !r) return null;
  const s = e.recordingMode === "buffer";
  try {
    r && s && n.clear(), r && (n.hasCheckout = true, n.waitForCheckout = false);
    const i = e.getOptions(), o = Lo(t, i.beforeAddRecordingEvent);
    return o ? await n.addEvent(o) : void 0;
  } catch (i) {
    if (!e.isEnabled()) return e.handleException(i), null;
    const o = i && i instanceof jt, c = o ? "eventBufferOverflow" : "eventBufferError", a = ae();
    if (a) {
      const l = o ? "buffer_overflow" : "internal_sdk_error";
      a.recordDroppedEvent(l, "replay");
    }
    if (o && s) return n.clear(), n.waitForCheckout = true, null;
    e.handleException(i), await e.stop({ reason: c });
  }
}
function mn(e, t) {
  if (!e.eventBuffer || e.isPaused() || !e.isEnabled()) return false;
  const r = $t(t.timestamp);
  return r + e.timeouts.sessionIdlePause < Date.now() ? false : r > e.getContext().initialTimestamp + e.getOptions().maxReplayDuration ? (_ && v.infoTick(`Skipping event with timestamp ${r} because it is after maxReplayDuration`), false) : true;
}
function Lo(e, t) {
  try {
    if (typeof t == "function" && Do(e)) return t(e);
  } catch (r) {
    return _ && v.exception(r, "An error occurred in the `beforeAddRecordingEvent` callback, skipping the event..."), null;
  }
  return e;
}
const br = 100;
function gn(e, t, r) {
  const n = e.getContext();
  t && n.traceIds.size < br && n.traceIds.add(t), r && n.segmentNames.size < br && n.segmentNames.add(r);
}
function Po(e) {
  return (t) => {
    e.isEnabled() && gn(e, t.trace_id, t.name || void 0);
  };
}
function Yt(e) {
  return !e.type;
}
function Tt(e) {
  return e.type === "transaction";
}
function Bo(e) {
  return e.type === "replay_event";
}
function Er(e) {
  return e.type === "feedback";
}
function Fo(e) {
  return (t, r) => {
    if (!e.isEnabled() || !Yt(t) && !Tt(t)) return;
    const n = r.statusCode;
    if (!(!n || n < 200 || n >= 300)) {
      if (Tt(t)) {
        Uo(e, t);
        return;
      }
      Wo(e, t);
    }
  };
}
function Uo(e, t) {
  gn(e, t.contexts?.trace?.trace_id, t.transaction);
}
function Wo(e, t) {
  const r = e.getContext();
  if (t.event_id && r.errorIds.size < 100 && r.errorIds.add(t.event_id), e.recordingMode !== "buffer" || !t.tags?.replayId) return;
  const { beforeErrorSampling: n } = e.getOptions();
  typeof n == "function" && !n(t) || Pe(async () => {
    try {
      await e.sendBufferedReplayOrFlush();
    } catch (s) {
      e.handleException(s);
    }
  });
}
function zo(e) {
  return (t) => {
    !e.isEnabled() || !Yt(t) || Ho(e, t);
  };
}
function Ho(e, t) {
  const r = t.exception?.values?.[0]?.value;
  if (typeof r == "string" && (r.match(/(reactjs\.org\/docs\/error-decoder\.html\?invariant=|react\.dev\/errors\/)(418|419|422|423|425)/) || r.match(/(does not match server-rendered HTML|Hydration failed because)/i))) {
    const n = ie({ category: "replay.hydrate-error", data: { url: qn() } });
    Fe(e, n);
  }
}
function $o(e) {
  const t = ae();
  t && t.on("beforeAddBreadcrumb", (r) => qo(e, r));
}
function qo(e, t) {
  if (!e.isEnabled() || !yn(t)) return;
  const r = jo(t);
  r && Fe(e, r);
}
function jo(e) {
  return !yn(e) || ["fetch", "xhr", "sentry.event", "sentry.transaction"].includes(e.category) || e.category.startsWith("ui.") ? null : e.category === "console" ? Vo(e) : ie(e);
}
function Vo(e) {
  const t = e.data?.arguments;
  if (!Array.isArray(t) || t.length === 0) return ie(e);
  let r = false;
  const n = t.map((s) => {
    if (!s) return s;
    if (typeof s == "string") return s.length > We ? (r = true, `${s.slice(0, We)}\u2026`) : s;
    if (typeof s == "object") try {
      const i = Ar(s, 7);
      return JSON.stringify(i).length > We ? (r = true, `${JSON.stringify(i, null, 2).slice(0, We)}\u2026`) : i;
    } catch {
    }
    return s;
  });
  return ie({ ...e, data: { ...e.data, arguments: n, ...r ? { _meta: { warnings: ["CONSOLE_ARG_TRUNCATED"] } } : {} } });
}
function yn(e) {
  return !!e.category;
}
function Ko(e, t) {
  return e.type || !e.exception?.values?.length ? false : !!t.originalException?.__rrweb__;
}
function Ze() {
  const e = Dt().getPropagationContext().dsc;
  e && delete e.replay_id;
  const t = At();
  if (t) {
    const r = Or(t);
    delete r.replay_id;
  }
}
function kr(e) {
  const t = Dt().getPropagationContext().dsc;
  t && (t.replay_id = e);
  const r = At();
  if (r) {
    const n = Or(r);
    n.replay_id = e;
  }
}
function Yo(e, t) {
  e.triggerUserActivity(), e.addUpdate(() => t.timestamp ? (e.throttledAddEvent({ type: I.Custom, timestamp: t.timestamp * 1e3, data: { tag: "breadcrumb", payload: { timestamp: t.timestamp, type: "default", category: "sentry.feedback", data: { feedbackId: t.event_id } } } }), false) : true);
}
function Go(e, t) {
  return e.recordingMode !== "buffer" || t.message === Pt || !t.exception || t.type ? false : hn(e.getOptions().errorSampleRate);
}
function Xo(e) {
  return Object.assign((t, r) => {
    if (e.session && Qe(e.session, { maxReplayDuration: e.getOptions().maxReplayDuration, sessionIdleExpire: e.timeouts.sessionIdleExpire }) && Ze(), !e.isEnabled() || e.isPaused()) return t;
    if (Bo(t)) return delete t.breadcrumbs, t;
    if (!Yt(t) && !Tt(t) && !Er(t)) return t;
    if (!e.checkAndHandleExpiredSession()) return Ze(), t;
    if (Er(t)) {
      const o = e.getSessionId(), c = t.contexts.feedback.replay_id;
      return c && c !== o || (e.flush(), t.contexts.feedback.replay_id = o, Yo(e, t)), t;
    }
    if (Ko(t, r) && !e.getOptions()._experiments.captureExceptions) return _ && v.log("Ignoring error from rrweb internals", t), null;
    const s = Go(e, t);
    if ((s || e.recordingMode === "session") && (t.tags = { ...t.tags, replayId: e.getSessionId() }), s && e.recordingMode === "buffer" && e.session?.sampled === "buffer") {
      const o = e.session;
      o.dirty = true, e.getOptions().stickySession && ot(o);
    }
    return t;
  }, { id: "Replay" });
}
function at(e, t) {
  return t.map(({ type: r, start: n, end: s, name: i, data: o }) => {
    const c = e.throttledAddEvent({ type: I.Custom, timestamp: n, data: { tag: "performanceSpan", payload: { op: r, description: i, startTimestamp: n, endTimestamp: s, data: o } } });
    return typeof c == "string" ? Promise.resolve(null) : c;
  });
}
function Jo(e) {
  const { from: t, to: r } = e, n = Date.now() / 1e3;
  return { type: "navigation.push", start: n, end: n, name: r, data: { previous: t } };
}
function Qo(e) {
  return (t) => {
    if (!e.isEnabled()) return;
    const r = Jo(t);
    r !== null && (e.getContext().urls.push(r.name), e.triggerUserActivity(), e.addUpdate(() => (at(e, [r]), false)));
  };
}
function Zo(e, t) {
  return _ && e.getOptions()._experiments.traceInternals ? false : is(t, ae());
}
function Sn(e, t) {
  e.isEnabled() && t !== null && (Zo(e, t.name) || e.addUpdate(() => (at(e, [t]), true)));
}
function ct(e) {
  if (!e) return;
  const t = new TextEncoder();
  try {
    if (typeof e == "string") return t.encode(e).length;
    if (e instanceof URLSearchParams) return t.encode(e.toString()).length;
    if (e instanceof FormData) {
      const r = Jn(e);
      return t.encode(r).length;
    }
    if (e instanceof Blob) return e.size;
    if (e instanceof ArrayBuffer) return e.byteLength;
  } catch {
  }
}
function _n(e) {
  if (!e) return;
  const t = parseInt(e, 10);
  return isNaN(t) ? void 0 : t;
}
function et(e, t) {
  if (!e) return { headers: {}, size: void 0, _meta: { warnings: [t] } };
  const r = { ...e._meta }, n = r.warnings || [];
  return r.warnings = [...n, t], e._meta = r, e;
}
function vn(e, t) {
  if (!t) return null;
  const { startTimestamp: r, endTimestamp: n, url: s, method: i, statusCode: o, request: c, response: a } = t;
  return { type: e, start: r / 1e3, end: n / 1e3, name: s, data: { method: i, statusCode: o, request: c, response: a } };
}
function Le(e) {
  return { headers: {}, size: e, _meta: { warnings: ["URL_SKIPPED"] } };
}
function ue(e, t, r) {
  if (!t && Object.keys(e).length === 0) return;
  if (!t) return { headers: e };
  if (!r) return { headers: e, size: t };
  const n = { headers: e, size: t }, { body: s, warnings: i } = ea(r);
  return n.body = s, i?.length && (n._meta = { warnings: i }), n;
}
function xt(e, t) {
  return Object.entries(e).reduce((r, [n, s]) => {
    const i = n.toLowerCase();
    return t.includes(i) && e[n] && (r[i] = s), r;
  }, {});
}
function ea(e) {
  if (!e || typeof e != "string") return { body: e };
  const t = e.length > rr, r = ta(e);
  if (t) {
    const n = e.slice(0, rr);
    return r ? { body: n, warnings: ["MAYBE_JSON_TRUNCATED"] } : { body: `${n}\u2026`, warnings: ["TEXT_TRUNCATED"] };
  }
  if (r) try {
    return { body: JSON.parse(e) };
  } catch {
  }
  return { body: e };
}
function ta(e) {
  const t = e[0], r = e[e.length - 1];
  return t === "[" && r === "]" || t === "{" && r === "}";
}
function tt(e, t) {
  const r = ra(e);
  return es(r, t);
}
function ra(e, t = B.document.baseURI) {
  if (e.startsWith("http://") || e.startsWith("https://") || e.startsWith(B.location.origin)) return e;
  const r = new URL(e, t);
  if (r.origin !== new URL(t).origin) return e;
  const n = r.href;
  return !e.endsWith("/") && n.endsWith("/") ? n.slice(0, -1) : n;
}
async function na(e, t, r) {
  try {
    const n = await ia(e, t, r), s = vn("resource.fetch", n);
    Sn(r.replay, s);
  } catch (n) {
    _ && v.exception(n, "Failed to capture fetch breadcrumb");
  }
}
function sa(e, t) {
  const { input: r, response: n } = t, s = r ? Nr(r) : void 0, i = ct(s), o = n ? _n(n.headers.get("content-length")) : void 0;
  i !== void 0 && (e.data.request_body_size = i), o !== void 0 && (e.data.response_body_size = o);
}
async function ia(e, t, r) {
  const n = Date.now(), { startTimestamp: s = n, endTimestamp: i = n } = t, { url: o, method: c, status_code: a = 0, request_body_size: l, response_body_size: d } = e.data, u = tt(o, r.networkDetailAllowUrls) && !tt(o, r.networkDetailDenyUrls), h = u ? oa(r, t.input, l) : Le(l), p = await aa(u, r, t.response, d);
  return { startTimestamp: s, endTimestamp: i, url: o, method: c, statusCode: a, request: h, response: p };
}
function oa({ networkCaptureBodies: e, networkRequestHeaders: t }, r, n) {
  const s = r ? ua(r, t) : {};
  if (!e) return ue(s, n, void 0);
  const i = Nr(r), [o, c] = Lr(i, v), a = ue(s, n, o);
  return c ? et(a, c) : a;
}
async function aa(e, { networkCaptureBodies: t, networkResponseHeaders: r }, n, s) {
  if (!e && s !== void 0) return Le(s);
  const i = n ? wn(n.headers, r) : {};
  if (!n || !t && s !== void 0) return ue(i, s, void 0);
  const [o, c] = await la(n), a = ca(o, { networkCaptureBodies: t, responseBodySize: s, captureDetails: e, headers: i });
  return c ? et(a, c) : a;
}
function ca(e, { networkCaptureBodies: t, responseBodySize: r, captureDetails: n, headers: s }) {
  try {
    const i = e?.length && r === void 0 ? ct(e) : r;
    return n ? t ? ue(s, i, e) : ue(s, i, void 0) : Le(i);
  } catch (i) {
    return _ && v.exception(i, "Failed to serialize response body"), ue(s, r, void 0);
  }
}
async function la(e) {
  const t = da(e);
  if (!t) return [void 0, "BODY_PARSE_ERROR"];
  try {
    return [await ha(t)];
  } catch (r) {
    return r instanceof Error && r.message.indexOf("Timeout") > -1 ? (_ && v.warn("Parsing text body from response timed out"), [void 0, "BODY_PARSE_TIMEOUT"]) : (_ && v.exception(r, "Failed to get text body from response"), [void 0, "BODY_PARSE_ERROR"]);
  }
}
function wn(e, t) {
  const r = {};
  return t.forEach((n) => {
    e.get(n) && (r[n] = e.get(n));
  }), r;
}
function ua(e, t) {
  return e.length === 1 && typeof e[0] != "string" ? Ir(e[0], t) : e.length === 2 ? Ir(e[1], t) : {};
}
function Ir(e, t) {
  if (!e) return {};
  const r = e.headers;
  return r ? r instanceof Headers ? wn(r, t) : Array.isArray(r) ? {} : xt(r, t) : {};
}
function da(e) {
  try {
    return e.clone();
  } catch (t) {
    _ && v.exception(t, "Failed to clone response body");
  }
}
function ha(e) {
  return new Promise((t, r) => {
    const n = Pe(() => r(new Error("Timeout while trying to read response body")), 500);
    fa(e).then((s) => t(s), (s) => r(s)).finally(() => clearTimeout(n));
  });
}
async function fa(e) {
  return e.text();
}
async function pa(e, t, r) {
  try {
    const n = ga(e, t, r), s = vn("resource.xhr", n);
    Sn(r.replay, s);
  } catch (n) {
    _ && v.exception(n, "Failed to capture xhr breadcrumb");
  }
}
function ma(e, t) {
  const { xhr: r, input: n } = t;
  if (!r) return;
  const s = ct(n), i = r.getResponseHeader("content-length") ? _n(r.getResponseHeader("content-length")) : _a(r.response, r.responseType);
  s !== void 0 && (e.data.request_body_size = s), i !== void 0 && (e.data.response_body_size = i);
}
function ga(e, t, r) {
  const n = Date.now(), { startTimestamp: s = n, endTimestamp: i = n, input: o, xhr: c } = t, { url: a, method: l, status_code: d = 0, request_body_size: u, response_body_size: h } = e.data;
  if (!a) return null;
  if (!c || !tt(a, r.networkDetailAllowUrls) || tt(a, r.networkDetailDenyUrls)) {
    const k = Le(u), m = Le(h);
    return { startTimestamp: s, endTimestamp: i, url: a, method: l, statusCode: d, request: k, response: m };
  }
  const p = c[Qn], f = p ? xt(p.request_headers, r.networkRequestHeaders) : {}, y = xt(Zn(c), r.networkResponseHeaders), [b, S] = r.networkCaptureBodies ? Lr(o, v) : [void 0], [O, A] = r.networkCaptureBodies ? ya(c) : [void 0], D = ue(f, u, b), F = ue(y, h, O);
  return { startTimestamp: s, endTimestamp: i, url: a, method: l, statusCode: d, request: S ? et(D, S) : D, response: A ? et(F, A) : F };
}
function ya(e) {
  const t = [];
  try {
    return [e.responseText];
  } catch (r) {
    t.push(r);
  }
  try {
    return Sa(e.response, e.responseType);
  } catch (r) {
    t.push(r);
  }
  return _ && v.warn("Failed to get xhr response body", ...t), [void 0];
}
function Sa(e, t) {
  try {
    if (typeof e == "string") return [e];
    if (e instanceof Document) return [e.body.outerHTML];
    if (t === "json" && Nt(e)) return [JSON.stringify(e)];
    if (!e) return [void 0];
  } catch (r) {
    return _ && v.exception(r, "Failed to serialize body", e), [void 0, "BODY_PARSE_ERROR"];
  }
  return _ && v.log("Skipping network body because of body type", e), [void 0, "UNPARSEABLE_BODY_TYPE"];
}
function _a(e, t) {
  try {
    const r = t === "json" && Nt(e) ? JSON.stringify(e) : e;
    return ct(r);
  } catch {
    return;
  }
}
function va(e) {
  const t = ae();
  try {
    const { networkDetailAllowUrls: r, networkDetailDenyUrls: n, networkCaptureBodies: s, networkRequestHeaders: i, networkResponseHeaders: o } = e.getOptions(), c = { replay: e, networkDetailAllowUrls: r, networkDetailDenyUrls: n, networkCaptureBodies: s, networkRequestHeaders: i, networkResponseHeaders: o };
    t && t.on("beforeAddBreadcrumb", (a, l) => wa(c, a, l));
  } catch {
  }
}
function wa(e, t, r) {
  if (t.data) try {
    ba(t) && ka(r) && (ma(t, r), pa(t, r, e)), Ea(t) && Ia(r) && (sa(t, r), na(t, r, e));
  } catch (n) {
    _ && v.exception(n, "Error when enriching network breadcrumb");
  }
}
function ba(e) {
  return e.category === "xhr";
}
function Ea(e) {
  return e.category === "fetch";
}
function ka(e) {
  return e?.xhr;
}
function Ia(e) {
  return e?.input !== void 0;
}
function Ca(e) {
  const t = ae();
  An(eo(e)), Dn(Qo(e)), $o(e), va(e);
  const r = Xo(e);
  if (Nn(r), t) {
    t.on("beforeSendEvent", zo(e)), t.on("afterSendEvent", Fo(e)), t.on("createDsc", (s) => {
      const i = e.getSessionId();
      i && e.isEnabled() && e.recordingMode === "session" && e.checkAndHandleExpiredSession() && (s.replay_id = i);
    }), t.on("processSegmentSpan", Po(e)), t.on("spanStart", (s) => {
      e.lastActiveSpan = s;
    }), t.on("spanEnd", (s) => {
      e.lastActiveSpan = s;
    });
    let n;
    t.on("beforeSendFeedback", async (s, i) => {
      const o = s.contexts?.feedback;
      if (!i?.includeReplay || !o) return;
      if (o.source === "widget" && n) {
        o.replay_id = n, n = void 0;
        return;
      }
      const c = e.getSessionId();
      e.isEnabled() && c && (o.source === "api" && await e.sendBufferedReplayOrFlush(), o.replay_id = c);
    }), t.on("openFeedbackWidget", async () => {
      n = void 0, await e.sendBufferedReplayOrFlush(), n = e.isEnabled() ? e.getSessionId() : void 0;
    });
  }
}
async function Ma(e) {
  try {
    return await Promise.all(at(e, [Ra(B.performance.memory)]));
  } catch {
    return [];
  }
}
function Ra(e) {
  const { jsHeapSizeLimit: t, totalJSHeapSize: r, usedJSHeapSize: n } = e, s = Date.now() / 1e3;
  return { type: "memory", name: "memory", start: s, end: s, data: { memory: { jsHeapSizeLimit: t, totalJSHeapSize: r, usedJSHeapSize: n } } };
}
function Ta(e, t, r) {
  return ss(e, t, { ...r, setTimeoutImpl: Pe });
}
const qe = Ot.navigator;
function xa() {
  return /iPhone|iPad|iPod/i.test(qe?.userAgent ?? "") || /Macintosh/i.test(qe?.userAgent ?? "") && qe?.maxTouchPoints && qe?.maxTouchPoints > 1 ? { sampling: { mousemove: false } } : {};
}
function Oa(e) {
  let t = false;
  return (r, n) => {
    try {
      if (!e.checkAndHandleExpiredSession()) {
        _ && v.warn("Received replay event after session expired.");
        return;
      }
      const s = n || !t;
      t = true, Aa(r), e.clickDetector && Gi(e.clickDetector, r), e.addUpdate(() => {
        if (e.recordingMode === "buffer" && s && e.setInitialState(), !Kt(e, r, s)) return true;
        if (!s) return false;
        const i = e.session;
        if (Na(e, s), e.recordingMode === "buffer" && i && e.eventBuffer && !i.dirty) {
          const o = e.eventBuffer.getEarliestTimestamp();
          o && (_ && v.log(`Updating session start time to earliest event in buffer to ${new Date(o)}`), i.started = o, e.getOptions().stickySession && ot(i));
        }
        return i?.previousSessionId || e.recordingMode === "session" && e.flush(), true;
      });
    } catch (s) {
      e.handleException(s);
    }
  };
}
function Aa(e) {
  const t = e.data;
  if (!(e.type !== I.IncrementalSnapshot || !t || typeof t != "object" || !("source" in t) || t.source !== w.Mutation || !("attributes" in t) || !Array.isArray(t.attributes))) for (const r of t.attributes) {
    const n = Q.mirror.getNode(r.id), s = n && Q.mirror.getMeta(n);
    if (!n || s?.type !== it.Element) continue;
    const i = { ...s.attributes };
    let o = false;
    for (const [c, a] of Object.entries(r.attributes)) Qi.has(c) && (a === null ? delete i[c] : i[c] = a, o = true);
    o && Q.mirror.add(n, { ...s, attributes: i });
  }
}
function Da(e) {
  const t = e.getOptions();
  return { type: I.Custom, timestamp: Date.now(), data: { tag: "options", payload: { shouldRecordCanvas: e.isRecordingCanvas(), sessionSampleRate: t.sessionSampleRate, errorSampleRate: t.errorSampleRate, useCompressionOption: t.useCompression, blockAllMedia: t.blockAllMedia, maskAllText: t.maskAllText, maskAllInputs: t.maskAllInputs, useCompression: e.eventBuffer ? e.eventBuffer.type === "worker" : false, networkDetailHasUrls: t.networkDetailAllowUrls.length > 0, networkCaptureBodies: t.networkCaptureBodies, networkRequestHasHeaders: t.networkRequestHeaders.length > 0, networkResponseHasHeaders: t.networkResponseHeaders.length > 0 } } };
}
function Na(e, t) {
  !t || e.session?.segmentId !== 0 || Kt(e, Da(e), false);
}
function La(e) {
  if (!e) return null;
  try {
    return e.nodeType === e.ELEMENT_NODE ? e : e.parentElement;
  } catch {
    return null;
  }
}
function Pa(e, t, r, n) {
  return Kn(Yn(e, Gn(e), n, r), [[{ type: "replay_event" }, e], [{ type: "replay_recording", length: typeof t == "string" ? new TextEncoder().encode(t).length : t.length }, t]]);
}
function Ba({ recordingData: e, headers: t }) {
  let r;
  const n = `${JSON.stringify(t)}
`;
  if (typeof e == "string") r = `${n}${e}`;
  else {
    const i = new TextEncoder().encode(n);
    r = new Uint8Array(i.length + e.length), r.set(i), r.set(e, i.length);
  }
  return r;
}
async function Fa({ client: e, scope: t, replayId: r, event: n }) {
  const s = typeof e._integrations == "object" && e._integrations !== null && !Array.isArray(e._integrations) ? Object.keys(e._integrations) : void 0, i = { event_id: r, integrations: s };
  e.emit("preprocessEvent", n, i);
  const o = await jn(e.getOptions(), n, i, t, e, Vn());
  if (!o) return null;
  e.emit("postprocessEvent", o, i), o.platform = o.platform || "javascript";
  const c = e.getSdkMetadata(), { name: a, version: l, settings: d } = c?.sdk || {};
  return o.sdk = { ...o.sdk, name: a || "sentry.javascript.unknown", version: l || "0.0.0", settings: d }, o;
}
async function Ua({ recordingData: e, replayId: t, segmentId: r, eventContext: n, timestamp: s, session: i }) {
  const o = Ba({ recordingData: e, headers: { segment_id: r } }), { urls: c, errorIds: a, traceIds: l, segmentNames: d, initialTimestamp: u } = n, h = ae(), p = Dt(), f = h?.getTransport(), y = h?.getDsn();
  if (!h || !f || !y || !i.sampled) return Promise.resolve({});
  const b = { type: ls, replay_start_timestamp: u / 1e3, timestamp: s / 1e3, error_ids: a, trace_ids: l, segment_names: d, urls: c, replay_id: t, segment_id: r, replay_type: i.sampled }, S = await Fa({ scope: p, client: h, replayId: t, event: b });
  if (!S) return _ && v.log("An event processor returned `null`, will not send event."), Promise.resolve({});
  delete S.sdkProcessingMetadata;
  const O = Pa(S, o, y, h.getOptions().tunnel);
  let A;
  try {
    A = await f.send(O);
  } catch (F) {
    const k = new Error(Pt);
    try {
      k.cause = F;
    } catch {
    }
    throw k;
  }
  const D = Wn({}, A);
  if (zn(D, "replay")) throw new Gt(D);
  if (typeof A.statusCode == "number" && (A.statusCode < 200 || A.statusCode >= 300)) throw new bn(A.statusCode);
  return A;
}
class bn extends Error {
  constructor(t) {
    super(`Transport returned status code ${t}`);
  }
}
class Gt extends Error {
  constructor(t) {
    super("Rate limit hit"), this.rateLimits = t;
  }
}
class Cr extends Error {
  constructor() {
    super("Session is too long, not sending replay");
  }
}
async function En(e, t = { count: 0, interval: ms }) {
  const { recordingData: r, onError: n } = e;
  if (r.length) try {
    return await Ua(e), true;
  } catch (s) {
    if (s instanceof bn || s instanceof Gt) throw s;
    if (Un("Replays", { _retryCount: t.count }), n && n(s), t.count >= gs) {
      const i = new Error(`${Pt} - max retries exceeded`);
      try {
        i.cause = s;
      } catch {
      }
      throw i;
    }
    return t.interval *= ++t.count, new Promise((i, o) => {
      Pe(async () => {
        try {
          await En(e, t), i(true);
        } catch (c) {
          o(c);
        }
      }, t.interval);
    });
  }
}
const kn = "__THROTTLED", Wa = "__SKIPPED";
function za(e, t, r) {
  const n = /* @__PURE__ */ new Map(), s = (c) => {
    const a = c - r;
    n.forEach((l, d) => {
      d < a && n.delete(d);
    });
  }, i = () => [...n.values()].reduce((c, a) => c + a, 0);
  let o = false;
  return (...c) => {
    const a = Math.floor(Date.now() / 1e3);
    if (s(a), i() >= t) {
      const d = o;
      return o = true, d ? Wa : kn;
    }
    o = false;
    const l = n.get(a) || 0;
    return n.set(a, l + 1), e(...c);
  };
}
class Ha {
  constructor({ options: t, recordingOptions: r }) {
    this.eventBuffer = null, this.performanceEntries = [], this.replayPerformanceEntries = [], this.recordingMode = "session", this.timeouts = { sessionIdlePause: us, sessionIdleExpire: ds }, this._lastActivity = Date.now(), this._isEnabled = false, this._isPaused = false, this._requiresManualStart = false, this._hasInitializedCoreListeners = false, this._context = { errorIds: /* @__PURE__ */ new Set(), traceIds: /* @__PURE__ */ new Set(), segmentNames: /* @__PURE__ */ new Set(), urls: [], initialTimestamp: Date.now(), initialUrl: "" }, this._recordingOptions = r, this._options = t, this._debouncedFlush = Ta(() => this._flush(), this._options.flushMinDelay, { maxWait: this._options.flushMaxDelay }), this._throttledAddEvent = za((o, c) => No(this, o, c), 300, 5);
    const { slowClickTimeout: n, slowClickIgnoreSelectors: s } = this.getOptions(), i = n ? { threshold: Math.min(ys, n), timeout: n, scrollTimeout: Ss, ignoreSelector: s ? s.join(",") : "" } : void 0;
    if (i && (this.clickDetector = new ji(this, i)), _) {
      const o = t._experiments;
      v.setConfig({ captureExceptions: !!o.captureExceptions, traceInternals: !!o.traceInternals });
    }
    this._handleVisibilityChange = () => {
      B.document.visibilityState === "visible" ? this._doChangeToForegroundTasks() : this._doChangeToBackgroundTasks();
    }, this._handleWindowBlur = () => {
      const o = ie({ category: "ui.blur" });
      this._doChangeToBackgroundTasks(o);
    }, this._handleWindowFocus = () => {
      const o = ie({ category: "ui.focus" });
      this._doChangeToForegroundTasks(o);
    }, this._handleKeyboardEvent = (o) => {
      so(this, o);
    };
  }
  getContext() {
    return this._context;
  }
  isEnabled() {
    return this._isEnabled;
  }
  isPaused() {
    return this._isPaused;
  }
  isRecordingCanvas() {
    return !!this._canvas;
  }
  getOptions() {
    return this._options;
  }
  handleException(t) {
    _ && v.exception(t), this._options.onError && this._options.onError(t);
  }
  initializeSampling(t) {
    const { errorSampleRate: r, sessionSampleRate: n } = this._options, s = r <= 0 && n <= 0;
    if (this._requiresManualStart = s, !s) {
      if (this._initializeSessionForSampling(t), !this.session) {
        _ && v.exception(new Error("Unable to initialize and create session"));
        return;
      }
      this.session.sampled !== false && (this.recordingMode = this.session.sampled === "buffer" && this.session.segmentId === 0 ? "buffer" : "session", _ && v.infoTick(`Starting replay in ${this.recordingMode} mode`), this._initializeRecording());
    }
  }
  start() {
    if (this._isEnabled && this.recordingMode === "session") {
      _ && v.log("Recording is already in progress");
      return;
    }
    if (this._isEnabled && this.recordingMode === "buffer") {
      _ && v.log("Buffering is in progress, call `flush()` to save the replay");
      return;
    }
    _ && v.infoTick("Starting replay in session mode"), this._updateUserActivity();
    const t = wt({ maxReplayDuration: this._options.maxReplayDuration, sessionIdleExpire: this.timeouts.sessionIdleExpire }, { stickySession: this._options.stickySession, sessionSampleRate: 1, allowBuffering: false });
    this.session = t, this.recordingMode = "session", this._initializeRecording();
  }
  startBuffering() {
    if (this._isEnabled) {
      _ && v.log("Buffering is in progress, call `flush()` to save the replay");
      return;
    }
    _ && v.infoTick("Starting replay in buffer mode");
    const t = wt({ sessionIdleExpire: this.timeouts.sessionIdleExpire, maxReplayDuration: this._options.maxReplayDuration }, { stickySession: this._options.stickySession, sessionSampleRate: 0, allowBuffering: true });
    this.session = t, this.recordingMode = "buffer", this._initializeRecording();
  }
  startRecording() {
    try {
      const t = this._canvas;
      this._stopRecording = Q({ ...this._recordingOptions, ...this.recordingMode === "buffer" ? { checkoutEveryNms: ps } : this._options._experiments.continuousCheckout && { checkoutEveryNms: Math.max(36e4, this._options._experiments.continuousCheckout) }, emit: Oa(this), ...xa(), onMutation: this._onMutationHandler.bind(this), ...t ? { recordCanvas: t.recordCanvas, getCanvasManager: t.getCanvasManager, sampling: t.sampling, dataURLOptions: t.dataURLOptions } : {} });
    } catch (t) {
      this.handleException(t);
    }
  }
  stopRecording() {
    try {
      return this._stopRecording && (this._stopRecording(), this._stopRecording = void 0), true;
    } catch (t) {
      return this.handleException(t), false;
    }
  }
  async stop({ forceFlush: t = false, reason: r } = {}) {
    if (!this._isEnabled) return;
    this._isEnabled = false, this.recordingMode = "buffer";
    const n = r ?? "manual";
    ae()?.emit("replayEnd", { sessionId: this.session?.id, reason: n });
    try {
      _ && v.log(`Stopping Replay triggered by ${n}`), Ze(), this._removeListeners(), this.stopRecording(), this._debouncedFlush.cancel(), t && await this._flush({ force: true }), this.eventBuffer?.destroy(), this.eventBuffer = null, Ro(this);
    } catch (s) {
      this.handleException(s);
    }
  }
  pause() {
    this._isPaused || (this._isPaused = true, this.stopRecording(), _ && v.log("Pausing replay"));
  }
  resume() {
    !this._isPaused || !this._checkSession() || (this._isPaused = false, this.startRecording(), _ && v.log("Resuming replay"));
  }
  async sendBufferedReplayOrFlush({ continueRecording: t = true } = {}) {
    if (this.recordingMode === "session") return this.flushImmediate();
    const r = Date.now();
    _ && v.log("Converting buffer to session"), await this.flushImmediate();
    const n = this.stopRecording();
    !t || !n || this.recordingMode !== "session" && (this.recordingMode = "session", this.session && (this.session.dirty = false, this._updateUserActivity(r), this._updateSessionActivity(r), this._maybeSaveSession(), kr(this.session.id)), this.startRecording());
  }
  addUpdate(t) {
    const r = t();
    this.recordingMode === "buffer" || !this._isEnabled || r !== true && this._debouncedFlush();
  }
  triggerUserActivity() {
    if (this._updateUserActivity(), !this._stopRecording) {
      if (!this._checkSession()) return;
      this.resume();
      return;
    }
    this.checkAndHandleExpiredSession(), this._updateSessionActivity();
  }
  updateUserActivity() {
    this._updateUserActivity(), this._updateSessionActivity();
  }
  conditionalFlush() {
    return this.recordingMode === "buffer" ? Promise.resolve() : this.flushImmediate();
  }
  flush() {
    return this._debouncedFlush();
  }
  flushImmediate() {
    return this._debouncedFlush(), this._debouncedFlush.flush();
  }
  cancelFlush() {
    this._debouncedFlush.cancel();
  }
  getSessionId(t) {
    if (!(t && this.session?.sampled === false)) return this.session?.id;
  }
  checkAndHandleExpiredSession() {
    if (this._lastActivity && Rt(this._lastActivity, this.timeouts.sessionIdlePause) && this.session?.sampled === "session") {
      this.pause();
      return;
    }
    return !!this._checkSession();
  }
  setInitialState() {
    const t = `${B.location.pathname}${B.location.hash}${B.location.search}`, r = `${B.location.origin}${t}`;
    this.performanceEntries = [], this.replayPerformanceEntries = [], this._clearContext(), this._context.initialUrl = r, this._context.initialTimestamp = Date.now(), this._context.urls.push(r);
  }
  throttledAddEvent(t, r) {
    const n = this._throttledAddEvent(t, r);
    if (n === kn) {
      const s = ie({ category: "replay.throttled" });
      this.addUpdate(() => !Kt(this, { type: Fi, timestamp: s.timestamp || 0, data: { tag: "breadcrumb", payload: s, metric: true } }));
    }
    return n;
  }
  getCurrentRoute() {
    const t = this.lastActiveSpan || At(), r = t && xn(t);
    if (!r) return;
    const n = On(r), s = n.attributes[ws];
    if (!(!s || !["route", "custom"].includes(s))) return n.name;
  }
  _initializeRecording() {
    this.setInitialState(), this._updateSessionActivity(), this.eventBuffer = Io({ useCompression: this._options.useCompression, workerUrl: this._options.workerUrl }), this._removeListeners(), this._addListeners(), this._isEnabled = true, this._isPaused = false, this.session && ae()?.emit("replayStart", { sessionId: this.session.id, recordingMode: this.recordingMode }), this.startRecording(), this.recordingMode === "session" && this.session && kr(this.session.id);
  }
  _initializeSessionForSampling(t) {
    const r = this._options.errorSampleRate > 0, n = wt({ sessionIdleExpire: this.timeouts.sessionIdleExpire, maxReplayDuration: this._options.maxReplayDuration, previousSessionId: t }, { stickySession: this._options.stickySession, sessionSampleRate: this._options.sessionSampleRate, allowBuffering: r });
    this.session = n;
  }
  _checkSession() {
    if (!this.session) return false;
    const t = this.session;
    return Qe(t, { sessionIdleExpire: this.timeouts.sessionIdleExpire, maxReplayDuration: this._options.maxReplayDuration }) ? (this._refreshSession(t), false) : true;
  }
  async _refreshSession(t) {
    this._isEnabled && (await this.stop({ reason: "sessionExpired" }), this.initializeSampling(t.id));
  }
  _addListeners() {
    try {
      B.document.addEventListener("visibilitychange", this._handleVisibilityChange), B.addEventListener("blur", this._handleWindowBlur), B.addEventListener("focus", this._handleWindowFocus), B.addEventListener("keydown", this._handleKeyboardEvent), this.clickDetector && this.clickDetector.addListeners(), this._hasInitializedCoreListeners || (Ca(this), this._hasInitializedCoreListeners = true);
    } catch (t) {
      this.handleException(t);
    }
    this._performanceCleanupCallback = So(this);
  }
  _removeListeners() {
    try {
      B.document.removeEventListener("visibilitychange", this._handleVisibilityChange), B.removeEventListener("blur", this._handleWindowBlur), B.removeEventListener("focus", this._handleWindowFocus), B.removeEventListener("keydown", this._handleKeyboardEvent), this.clickDetector && this.clickDetector.removeListeners(), this._performanceCleanupCallback && this._performanceCleanupCallback();
    } catch (t) {
      this.handleException(t);
    }
  }
  _doChangeToBackgroundTasks(t) {
    if (!this.session) return;
    if (Qe(this.session, { maxReplayDuration: this._options.maxReplayDuration, sessionIdleExpire: this.timeouts.sessionIdleExpire })) {
      Ze();
      return;
    }
    t && this._createCustomBreadcrumb(t), this.conditionalFlush();
  }
  _doChangeToForegroundTasks(t) {
    if (!this.session) return;
    if (!this.checkAndHandleExpiredSession()) {
      _ && v.log("Document has become active, but session has expired");
      return;
    }
    t && this._createCustomBreadcrumb(t);
  }
  _updateUserActivity(t = Date.now()) {
    this._lastActivity = t;
  }
  _updateSessionActivity(t = Date.now()) {
    this.session && (this.session.lastActivity = t, this._maybeSaveSession());
  }
  _createCustomBreadcrumb(t) {
    this.addUpdate(() => {
      this.throttledAddEvent({ type: I.Custom, timestamp: t.timestamp || 0, data: { tag: "breadcrumb", payload: t } });
    });
  }
  _addPerformanceEntries() {
    let t = co(this.performanceEntries).concat(this.replayPerformanceEntries);
    if (this.performanceEntries = [], this.replayPerformanceEntries = [], this._requiresManualStart) {
      const r = this._context.initialTimestamp / 1e3;
      t = t.filter((n) => n.start >= r);
    }
    return Promise.all(at(this, t));
  }
  _clearContext() {
    this._context.errorIds.clear(), this._context.traceIds.clear(), this._context.segmentNames.clear(), this._context.urls = [];
  }
  _updateInitialTimestampFromEventBuffer() {
    const { session: t, eventBuffer: r } = this;
    if (!t || !r || this._requiresManualStart || t.segmentId) return;
    const n = r.getEarliestTimestamp();
    n && n < this._context.initialTimestamp && (this._context.initialTimestamp = n);
  }
  _popEventContext() {
    const t = { initialTimestamp: this._context.initialTimestamp, initialUrl: this._context.initialUrl, errorIds: Array.from(this._context.errorIds), traceIds: Array.from(this._context.traceIds), segmentNames: Array.from(this._context.segmentNames), urls: this._context.urls };
    return this._clearContext(), t;
  }
  async _runFlush() {
    const t = this.getSessionId();
    if (!this.session || !this.eventBuffer || !t) {
      _ && v.error("No session or eventBuffer found to flush.");
      return;
    }
    if (await this._addPerformanceEntries(), !!this.eventBuffer?.hasEvents && (await Ma(this), !!this.eventBuffer && t === this.getSessionId())) try {
      this._updateInitialTimestampFromEventBuffer();
      const r = Date.now();
      if (r - this._context.initialTimestamp > this._options.maxReplayDuration + 3e4) throw new Cr();
      const n = this._popEventContext(), s = this.session.segmentId++;
      this._maybeSaveSession();
      const i = await this.eventBuffer.finish();
      await En({ replayId: t, recordingData: i, segmentId: s, eventContext: n, session: this.session, timestamp: r, onError: (o) => this.handleException(o) });
    } catch (r) {
      this.handleException(r), this.stop({ reason: "sendError" });
      const n = ae();
      if (n) {
        let s;
        r instanceof Gt ? s = "ratelimit_backoff" : r instanceof Cr ? s = "invalid" : s = "send_error", n.recordDroppedEvent(s, "replay");
      }
    }
  }
  async _flush({ force: t = false } = {}) {
    if (!this._isEnabled && !t) return;
    if (!this.checkAndHandleExpiredSession()) {
      _ && v.error("Attempting to finish replay event after session expired.");
      return;
    }
    if (!this.session) return;
    const r = this.session.started, s = Date.now() - r;
    this._debouncedFlush.cancel();
    const i = s < this._options.minReplayDuration, o = s > this._options.maxReplayDuration + 5e3;
    if (i || o) {
      _ && v.log(`Session duration (${Math.floor(s / 1e3)}s) is too ${i ? "short" : "long"}, not sending replay.`), i && this._debouncedFlush();
      return;
    }
    const c = this.eventBuffer;
    c && this.session.segmentId === 0 && !c.hasCheckout && _ && v.log("Flushing initial segment without checkout.");
    const a = !!this._flushLock;
    this._flushLock || (this._flushLock = this._runFlush());
    try {
      await this._flushLock;
    } catch (l) {
      this.handleException(l);
    } finally {
      this._flushLock = void 0, a && this._debouncedFlush();
    }
  }
  _maybeSaveSession() {
    this.session && this._options.stickySession && ot(this.session);
  }
  _onMutationHandler(t) {
    const { ignoreMutations: r } = this._options._experiments;
    if (r?.length && t.some((c) => {
      const a = La(c.target), l = r.join(",");
      return a?.matches(l);
    })) return false;
    const n = t.length, s = this._options.mutationLimit, i = this._options.mutationBreadcrumbLimit, o = s && n > s;
    if (n > i || o) {
      const c = ie({ category: "replay.mutations", data: { count: n, limit: o } });
      this._createCustomBreadcrumb(c);
    }
    return o ? (this.stop({ reason: "mutationLimit", forceFlush: this.recordingMode === "session" }), false) : true;
  }
}
function Me(e, t) {
  return [...e, ...t].join(",");
}
function $a({ mask: e, unmask: t, block: r, unblock: n, ignore: s }) {
  const i = ["base", "iframe[srcdoc]:not([src])"], o = Me(e, [".sentry-mask", "[data-sentry-mask]"]), c = Me(t, []);
  return { maskTextSelector: o, unmaskTextSelector: c, blockSelector: Me(r, [".sentry-block", "[data-sentry-block]", ...i]), unblockSelector: Me(n, []), ignoreSelector: Me(s, [".sentry-ignore", "[data-sentry-ignore]", 'input[type="file"]']) };
}
function qa({ el: e, key: t, maskAttributes: r, maskAllText: n, privacyOptions: s, value: i }) {
  if (s.unmaskTextSelector && e.matches(s.unmaskTextSelector)) return i;
  const o = r.includes(t), c = n && t === "value" && e.tagName === "INPUT" && ["submit", "button"].includes(e.getAttribute("type") || "");
  return o || c ? i.replace(/[\S]/g, "*") : i;
}
const Mr = 'img,image,svg,video,object,picture,embed,map,audio,link[rel="icon"],link[rel="apple-touch-icon"]', ja = ["content-length", "content-type", "accept"], Va = /* @__PURE__ */ Symbol.for("sentry__originalRequestBody");
let Rr = false, Tr = false;
function Ka() {
  if (typeof Request > "u" || Tr) return;
  const e = Request;
  try {
    const t = function(r, n) {
      const s = new e(r, n);
      return n?.body != null && (s[Va] = n.body), s;
    };
    t.prototype = e.prototype, Ot.Request = t, Tr = true;
  } catch {
  }
}
const ec = (e) => new Ya(e);
class Ya {
  constructor({ flushMinDelay: t = hs, flushMaxDelay: r = fs, minReplayDuration: n = _s, maxReplayDuration: s = nr, stickySession: i = true, useCompression: o = true, workerUrl: c, _experiments: a = {}, maskAllText: l = true, maskAllInputs: d = true, blockAllMedia: u = true, mutationBreadcrumbLimit: h = 750, mutationLimit: p = 1e4, slowClickTimeout: f = 7e3, slowClickIgnoreSelectors: y = [], networkDetailAllowUrls: b = [], networkDetailDenyUrls: S = [], networkCaptureBodies: O = true, networkRequestHeaders: A = [], networkResponseHeaders: D = [], mask: F = [], maskAttributes: k = ["title", "placeholder", "aria-label"], unmask: m = [], block: M = [], unblock: q = [], ignore: g = [], maskFn: E, beforeAddRecordingEvent: L, beforeErrorSampling: z, onError: H, attachRawBodyFromRequest: Z = false } = {}) {
    this.name = "Replay";
    const V = $a({ mask: F, unmask: m, block: M, unblock: q, ignore: g });
    if (this._recordingOptions = { maskAllInputs: d, maskAllText: l, maskInputOptions: { password: true }, maskTextFn: E, maskInputFn: E, maskAttributeFn: (K, C, J) => qa({ maskAttributes: k, maskAllText: l, privacyOptions: V, key: K, value: C, el: J }), ...V, slimDOMOptions: "all", inlineStylesheet: true, inlineImages: false, collectFonts: true, errorHandler: (K) => {
      try {
        K.__rrweb__ = true;
      } catch {
      }
    }, recordCrossOriginIframes: !!a.recordCrossOriginIframes }, this._initialOptions = { flushMinDelay: t, flushMaxDelay: r, minReplayDuration: Math.min(n, vs), maxReplayDuration: Math.min(s, nr), stickySession: i, useCompression: o, workerUrl: c, blockAllMedia: u, maskAllInputs: d, maskAllText: l, mutationBreadcrumbLimit: h, mutationLimit: p, slowClickTimeout: f, slowClickIgnoreSelectors: y, networkDetailAllowUrls: b, networkDetailDenyUrls: S, networkCaptureBodies: O, networkRequestHeaders: xr(A), networkResponseHeaders: xr(D), beforeAddRecordingEvent: L, beforeErrorSampling: z, onError: H, attachRawBodyFromRequest: Z, _experiments: a }, this._initialOptions.blockAllMedia && (this._recordingOptions.blockSelector = this._recordingOptions.blockSelector ? `${this._recordingOptions.blockSelector},${Mr}` : Mr, this._recordingOptions.ignoreCSSAttributes = /* @__PURE__ */ new Set(["background-image"])), this._isInitialized && Qt()) throw new Error("Multiple Sentry Session Replay instances are not supported");
    this._isInitialized = true;
  }
  get _isInitialized() {
    return Rr;
  }
  set _isInitialized(t) {
    Rr = t;
  }
  afterAllSetup(t) {
    !Qt() || this._replay || (this._initialOptions.attachRawBodyFromRequest && Ka(), this._setup(t), this._initialize(t));
  }
  start() {
    this._replay && this._replay.start();
  }
  startBuffering() {
    this._replay && this._replay.startBuffering();
  }
  stop(t) {
    return this._replay ? this._replay.stop({ forceFlush: t?.flush ?? this._replay.recordingMode === "session", reason: "manual" }) : Promise.resolve();
  }
  flush(t) {
    return this._replay ? this._replay.isEnabled() ? this._replay.sendBufferedReplayOrFlush(t) : (this._replay.start(), Promise.resolve()) : Promise.resolve();
  }
  getReplayId(t) {
    if (this._replay?.isEnabled()) return this._replay.getSessionId(t);
  }
  getRecordingMode() {
    if (this._replay?.isEnabled()) return this._replay.recordingMode;
  }
  processSpan(t) {
    const r = this.getReplayId(true);
    r && (Zt(t, { "sentry.replay_id": r }), this.getRecordingMode() === "buffer" && Zt(t, { "sentry._internal.replay_is_buffering": true }));
  }
  _initialize(t) {
    this._replay && (this._maybeLoadFromReplayCanvasIntegration(t), this._replay.initializeSampling());
  }
  _setup(t) {
    const r = Ga(this._initialOptions, t);
    this._replay = new Ha({ options: r, recordingOptions: this._recordingOptions });
  }
  _maybeLoadFromReplayCanvasIntegration(t) {
    try {
      const r = t.getIntegrationByName("ReplayCanvas");
      if (!r) return;
      this._replay._canvas = r.getOptions();
    } catch {
    }
  }
}
function Ga(e, t) {
  const r = t.getOptions(), n = { sessionSampleRate: 0, errorSampleRate: 0, ...e }, s = er(r.replaysSessionSampleRate), i = er(r.replaysOnErrorSampleRate);
  return s == null && i == null && Tn(() => {
    console.warn("Replay is disabled because neither `replaysSessionSampleRate` nor `replaysOnErrorSampleRate` are set.");
  }), s != null && (n.sessionSampleRate = s), i != null && (n.errorSampleRate = i), n;
}
function xr(e) {
  return [...ja, ...e.map((t) => t.toLowerCase())];
}
export { ec as replayIntegration };
