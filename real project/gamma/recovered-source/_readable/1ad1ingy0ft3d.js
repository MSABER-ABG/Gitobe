;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "7297d478-f7b4-2024-c79a-9b314dfa3363");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 450509, (e) => {
  "use strict";
  var t = { image: /* @__PURE__ */ new Map(), background: /* @__PURE__ */ new Map(), resource: /* @__PURE__ */ new Map(), defaultStyle: /* @__PURE__ */ new Map(), baseStyle: /* @__PURE__ */ new Map(), computedStyle: /* @__PURE__ */ new WeakMap(), font: /* @__PURE__ */ new Set(), session: { styleMap: /* @__PURE__ */ new Map(), styleCache: /* @__PURE__ */ new WeakMap(), nodeMap: /* @__PURE__ */ new Map() } };
  function n(e2 = "soft") {
    switch (e2) {
      case "auto":
        t.session.styleMap = /* @__PURE__ */ new Map(), t.session.nodeMap = /* @__PURE__ */ new Map();
        return;
      case "soft":
      default:
        t.session.styleMap = /* @__PURE__ */ new Map(), t.session.nodeMap = /* @__PURE__ */ new Map(), t.session.styleCache = /* @__PURE__ */ new WeakMap();
        return;
      case "full":
        return;
      case "disabled":
        t.session.styleMap = /* @__PURE__ */ new Map(), t.session.nodeMap = /* @__PURE__ */ new Map(), t.session.styleCache = /* @__PURE__ */ new WeakMap(), t.computedStyle = /* @__PURE__ */ new WeakMap(), t.baseStyle = /* @__PURE__ */ new Map(), t.defaultStyle = /* @__PURE__ */ new Map(), t.image = /* @__PURE__ */ new Map(), t.background = /* @__PURE__ */ new Map(), t.resource = /* @__PURE__ */ new Map(), t.font = /* @__PURE__ */ new Set();
        return;
    }
  }
  function r(e2) {
    let t2 = e2.match(/url\((['"]?)(.*?)(\1)\)/);
    if (!t2) return null;
    let n2 = t2[2].trim();
    return n2.startsWith("#") ? null : n2;
  }
  function o(e2) {
    if (/%[0-9A-Fa-f]{2}/.test(e2)) return e2;
    try {
      return encodeURI(e2);
    } catch {
      return e2;
    }
  }
  var a = (function(e2 = "[snapDOM]", { ttlMs: t2 = 3e5, maxEntries: n2 = 12 } = {}) {
    let r2 = /* @__PURE__ */ new Map(), o2 = 0;
    function a2(a3, i2, l2) {
      if (o2 >= n2) return;
      let s2 = Date.now();
      !((r2.get(i2) || 0) > s2) && (r2.set(i2, s2 + t2), o2++, "warn" === a3 && console && console.warn ? console.warn(`${e2} ${l2}`) : console && console.error && console.error(`${e2} ${l2}`));
    }
    return { warnOnce(e3, t3) {
      a2("warn", e3, t3);
    }, errorOnce(e3, t3) {
      a2("error", e3, t3);
    }, reset() {
      r2.clear(), o2 = 0;
    } };
  })("[snapDOM]", { ttlMs: 18e4, maxEntries: 10 }), i = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  async function s(e2, t2 = {}) {
    var n2;
    let r2 = t2.as ?? "blob", o2 = t2.timeout ?? 3e3, c2 = t2.useProxy || "", d2 = t2.errorTTL ?? 8e3, u2 = t2.headers || {}, f2 = !!t2.silent, h2 = [(n2 = { as: r2, timeout: o2, useProxy: c2, errorTTL: d2 }).as || "blob", n2.timeout ?? 3e3, n2.useProxy || "", n2.errorTTL ?? 8e3, e2].join("|"), m2 = l.get(h2);
    if (m2 && m2.until > Date.now()) return { ...m2.result, fromCache: true };
    m2 && l.delete(h2);
    let p2 = i.get(h2);
    if (p2) return p2;
    let g2 = !(function(e3, t3) {
      if (!t3 || /^data:|^blob:|^about:blank$/.test(e3)) return false;
      try {
        let t4 = "u" > typeof location && location.href ? location.href : "http://localhost/", n3 = new URL(e3, t4);
        return "u" < typeof location || n3.origin !== location.origin;
      } catch {
        return !!t3;
      }
    })(e2, c2) ? e2 : (function(e3, t3) {
      if (!t3) return e3;
      if (t3.includes("{url}")) return t3.replace("{url}", encodeURIComponent(e3));
      let n3 = t3.endsWith("?") ? "" : t3.includes("?") ? "&" : "?";
      return `${t3}${n3}url=${encodeURIComponent(e3)}`;
    })(e2, c2), y2 = t2.credentials;
    if (!y2) try {
      let t3 = "u" > typeof location && location.href ? location.href : "http://localhost/", n3 = new URL(e2, t3);
      y2 = "u" > typeof location && n3.origin === location.origin ? "include" : "omit";
    } catch {
      y2 = "omit";
    }
    let w2 = new AbortController(), b2 = setTimeout(() => w2.abort("timeout"), o2), x2 = (async () => {
      try {
        let n3 = await fetch(g2, { signal: w2.signal, credentials: y2, headers: u2 });
        if (!n3.ok) {
          let o4 = { ok: false, data: null, status: n3.status, url: g2, fromCache: false, reason: "http_error" };
          if (l.set(h2, { until: Date.now() + d2, result: o4 }), !f2) {
            let t3 = `${n3.status} ${n3.statusText || ""}`.trim();
            a.warnOnce(`http:${n3.status}:${r2}:${new URL(e2, location?.href ?? "http://localhost/").origin}`, `HTTP error ${t3} while fetching ${r2} ${e2}`);
          }
          return t2.onError && t2.onError(o4), o4;
        }
        if ("text" === r2) {
          let e3 = await n3.text();
          return { ok: true, data: e3, status: n3.status, url: g2, fromCache: false };
        }
        let o3 = await n3.blob(), i2 = o3.type || n3.headers.get("content-type") || "";
        if ("dataURL" === r2) {
          let e3 = await new Promise((e4, t3) => {
            let n4 = new FileReader();
            n4.onload = () => e4(String(n4.result || "")), n4.onerror = () => t3(Error("read_failed")), n4.readAsDataURL(o3);
          });
          return { ok: true, data: e3, status: n3.status, url: g2, fromCache: false, mime: i2 };
        }
        return { ok: true, data: o3, status: n3.status, url: g2, fromCache: false, mime: i2 };
      } catch (s2) {
        let n3 = s2 && "object" == typeof s2 && "name" in s2 && "AbortError" === s2.name ? String(s2.message || "").includes("timeout") ? "timeout" : "abort" : "network", i2 = { ok: false, data: null, status: 0, url: g2, fromCache: false, reason: n3 };
        if (l.set(h2, { until: Date.now() + d2, result: i2 }), !f2) {
          let t3 = `${n3}:${r2}:${new URL(e2, location?.href ?? "http://localhost/").origin}`, i3 = "timeout" === n3 ? `Timeout after ${o2}ms. Consider increasing timeout or using a proxy for ${e2}` : "abort" === n3 ? `Request aborted while fetching ${r2} ${e2}` : `Network/CORS issue while fetching ${r2} ${e2}. A proxy may be required`;
          a.errorOnce(t3, i3);
        }
        return t2.onError && t2.onError(i2), i2;
      } finally {
        clearTimeout(b2), i.delete(h2);
      }
    })();
    return i.set(h2, x2), x2;
  }
  function c(e2, t2) {
    if (!t2 || !e2.width || !e2.height) return e2;
    let n2 = document.createElement("canvas");
    n2.width = e2.width, n2.height = e2.height;
    let r2 = n2.getContext("2d");
    return r2.fillStyle = t2, r2.fillRect(0, 0, n2.width, n2.height), r2.drawImage(e2, 0, 0), n2;
  }
  async function d(e2, n2 = {}) {
    if (/^((repeating-)?(linear|radial|conic)-gradient)\(/i.test(e2) || "none" === e2.trim()) return e2;
    let a2 = r(e2);
    if (!a2) return e2;
    let i2 = o(a2);
    if (t.background.has(i2)) {
      let e3 = t.background.get(i2);
      return e3 ? `url("${e3}")` : "none";
    }
    try {
      let e3 = await s(i2, { as: "dataURL", useProxy: n2.useProxy });
      if (e3.ok) return t.background.set(i2, e3.data), `url("${e3.data}")`;
      return t.background.set(i2, null), "none";
    } catch {
      return t.background.set(i2, null), "none";
    }
  }
  var u = /* @__PURE__ */ new Set(["meta", "script", "noscript", "title", "link", "template"]), f = /* @__PURE__ */ new Set(["meta", "link", "style", "title", "noscript", "script", "template", "g", "defs", "use", "marker", "mask", "clipPath", "pattern", "path", "polygon", "polyline", "line", "circle", "ellipse", "rect", "filter", "lineargradient", "radialgradient", "stop"]), h = ["div", "span", "p", "a", "img", "ul", "li", "button", "input", "select", "textarea", "label", "section", "article", "header", "footer", "nav", "main", "aside", "h1", "h2", "h3", "h4", "h5", "h6", "table", "thead", "tbody", "tr", "td", "th"];
  function m(e2) {
    if (e2 = String(e2).toLowerCase(), f.has(e2)) {
      let n3 = {};
      return t.defaultStyle.set(e2, n3), n3;
    }
    if (t.defaultStyle.has(e2)) return t.defaultStyle.get(e2);
    let n2 = document.getElementById("snapdom-sandbox");
    n2 || ((n2 = document.createElement("div")).id = "snapdom-sandbox", n2.setAttribute("data-snapdom-sandbox", "true"), n2.setAttribute("aria-hidden", "true"), n2.style.position = "absolute", n2.style.left = "-9999px", n2.style.top = "-9999px", n2.style.width = "0px", n2.style.height = "0px", n2.style.overflow = "hidden", document.body.appendChild(n2));
    let r2 = document.createElement(e2);
    r2.style.all = "initial", n2.appendChild(r2);
    let o2 = getComputedStyle(r2), a2 = {};
    for (let e3 of o2) {
      if (w(e3)) continue;
      let t2 = o2.getPropertyValue(e3);
      a2[e3] = t2;
    }
    return n2.removeChild(r2), t.defaultStyle.set(e2, a2), a2;
  }
  var p = /(?:^|-)(animation|transition)(?:-|$)/i, g = /^(--|view-timeline|scroll-timeline|animation-trigger|offset-|position-try|app-region|interactivity|overlay|view-transition|-webkit-locale|-webkit-user-(?:drag|modify)|-webkit-tap-highlight-color|-webkit-text-security)$/i, y = /* @__PURE__ */ new Set(["cursor", "pointer-events", "touch-action", "user-select", "print-color-adjust", "speak", "reading-flow", "reading-order", "anchor-name", "anchor-scope", "container-name", "container-type", "timeline-scope"]);
  function w(e2) {
    let t2 = String(e2).toLowerCase();
    return !!(y.has(t2) || g.test(t2) || p.test(t2));
  }
  function b(e2, t2) {
    if (t2 = String(t2 || "").toLowerCase(), f.has(t2)) return "";
    let n2 = [], r2 = m(t2);
    for (let [t3, o2] of Object.entries(e2)) {
      if (w(t3)) continue;
      let e3 = r2[t3];
      o2 && o2 !== e3 && n2.push(`${t3}:${o2}`);
    }
    return n2.sort(), n2.join(";");
  }
  function x(e2, n2 = null) {
    if (!(e2 instanceof Element)) return window.getComputedStyle(e2, n2);
    let r2 = t.computedStyle.get(e2);
    if (r2 || (r2 = /* @__PURE__ */ new Map(), t.computedStyle.set(e2, r2)), !r2.has(n2)) {
      let t2 = window.getComputedStyle(e2, n2);
      r2.set(n2, t2);
    }
    return r2.get(n2);
  }
  function S(e2) {
    let t2 = {};
    for (let n2 of e2) t2[n2] = e2.getPropertyValue(n2);
    return t2;
  }
  function C(e2) {
    let t2 = [], n2 = 0, r2 = 0;
    for (let o2 = 0; o2 < e2.length; o2++) {
      let a2 = e2[o2];
      "(" === a2 && n2++, ")" === a2 && n2--, "," === a2 && 0 === n2 && (t2.push(e2.slice(r2, o2).trim()), r2 = o2 + 1);
    }
    return t2.push(e2.slice(r2).trim()), t2;
  }
  function $(e2, { fast: t2 = false } = {}) {
    if (t2) return e2();
    "requestIdleCallback" in window ? requestIdleCallback(e2, { timeout: 50 }) : setTimeout(e2, 1);
  }
  function v() {
    return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  }
  var M = /* @__PURE__ */ new WeakMap(), A = /* @__PURE__ */ new Map(), k = 0;
  function E() {
    k++;
  }
  var L = false, F = /* @__PURE__ */ new WeakMap();
  async function N(e2, n2, r2, o2) {
    let a2;
    if ("STYLE" === e2.tagName) return;
    let i2 = r2 && r2.session && r2.persist ? r2 : r2 && (r2.styleMap || r2.styleCache || r2.nodeMap) ? { session: r2, persist: { snapshotKeyCache: A, defaultStyle: t.defaultStyle, baseStyle: t.baseStyle, image: t.image, resource: t.resource, background: t.background, font: t.font }, options: o2 || {} } : { session: t.session, persist: { snapshotKeyCache: A, defaultStyle: t.defaultStyle, baseStyle: t.baseStyle, image: t.image, resource: t.resource, background: t.background, font: t.font }, options: r2 || o2 || {} }, l2 = i2.options && i2.options.cache || "auto";
    if ("disabled" !== l2 && (function(e3 = document.documentElement) {
      if (!L) {
        L = true;
        try {
          new MutationObserver(() => E()).observe(e3, { subtree: true, childList: true, characterData: true, attributes: true });
        } catch {
        }
        try {
          new MutationObserver(() => E()).observe(document.head, { subtree: true, childList: true, characterData: true, attributes: true });
        } catch {
        }
        try {
          let e4 = document.fonts;
          e4 && (e4.addEventListener?.("loadingdone", E), e4.ready?.then(() => E()).catch(() => {
          }));
        } catch {
        }
      }
    })(document.documentElement), "disabled" !== l2 || i2.session.__bumpedForDisabled || (E(), A.clear(), i2.session.__bumpedForDisabled = true), f.has(e2.tagName?.toLowerCase())) {
      let t2 = e2.getAttribute?.("style");
      t2 && n2.setAttribute("style", t2);
    }
    let { session: s2, persist: c2 } = i2;
    s2.styleCache.has(e2) || s2.styleCache.set(e2, getComputedStyle(e2));
    let d2 = s2.styleCache.get(e2), u2 = (function(e3, t2 = null) {
      let n3 = M.get(e3);
      if (n3 && n3.epoch === k) return n3.snapshot;
      let r3 = (function(e4) {
        let t3 = {}, n4 = e4.getPropertyValue("visibility");
        for (let n5 = 0; n5 < e4.length; n5++) {
          let r4 = e4[n5], o3 = e4.getPropertyValue(r4);
          ("background-image" === r4 || "content" === r4) && o3.includes("url(") && !o3.includes("data:") && (o3 = "none"), t3[r4] = o3;
        }
        return "hidden" === n4 && (t3.opacity = "0"), t3;
      })(t2 || getComputedStyle(e3));
      return M.set(e3, { epoch: k, snapshot: r3 }), r3;
    })(e2, d2), h2 = ((a2 = F.get(u2)) || (a2 = Object.entries(u2).sort((e3, t2) => e3[0] < t2[0] ? -1 : +(e3[0] > t2[0])).map(([e3, t2]) => `${e3}:${t2}`).join(";"), F.set(u2, a2)), a2), m2 = c2.snapshotKeyCache.get(h2);
    m2 || (m2 = b(u2, e2.tagName?.toLowerCase() || "div"), c2.snapshotKeyCache.set(h2, m2)), s2.styleMap.set(n2, m2);
  }
  function T(e2, t2, n2) {
    return Promise.all(e2.map((e3) => new Promise((r2) => {
      !(function o2() {
        $((n3) => {
          !n3 || "function" != typeof n3.timeRemaining || n3.timeRemaining() > 0 ? t2(e3, r2) : o2();
        }, { fast: n2 });
      })();
    })));
  }
  async function P(e2, t2 = 3) {
    let n2 = () => {
      try {
        return e2.contentDocument || e2.contentWindow?.document || null;
      } catch {
        return null;
      }
    }, r2 = n2(), o2 = 0;
    for (; o2 < t2 && (!r2 || !r2.body && !r2.documentElement); ) await new Promise((e3) => setTimeout(e3, 0)), r2 = n2(), o2++;
    return r2 && (r2.body || r2.documentElement) ? r2 : null;
  }
  async function R(e2, t2, n2) {
    let r2, o2, a2 = await P(e2, 3);
    if (!a2) throw Error("iframe document not accessible/ready");
    let { contentWidth: i2, contentHeight: l2, rect: s2 } = (function(e3) {
      let t3 = e3.getBoundingClientRect(), n3 = 0, r3 = 0, o3 = 0, a3 = 0;
      try {
        let t4 = getComputedStyle(e3);
        n3 = parseFloat(t4.borderLeftWidth) || 0, r3 = parseFloat(t4.borderRightWidth) || 0, o3 = parseFloat(t4.borderTopWidth) || 0, a3 = parseFloat(t4.borderBottomWidth) || 0;
      } catch {
      }
      return { contentWidth: Math.max(0, Math.round(t3.width - (n3 + r3))), contentHeight: Math.max(0, Math.round(t3.height - (o3 + a3))), rect: t3 };
    })(e2), c2 = n2?.snap;
    if (!c2 || "function" != typeof c2.toPng) throw Error("snapdom.toPng not available in iframe or window");
    let d2 = { ...n2, scale: 1 }, u2 = ((o2 = a2.createElement("style")).setAttribute("data-sd-iframe-pin", ""), o2.textContent = `html, body {margin: 0 !important;padding: 0 !important;width: ${i2}px !important;height: ${l2}px !important;min-width: ${i2}px !important;min-height: ${l2}px !important;box-sizing: border-box !important;overflow: hidden !important;background-clip: border-box !important;}`, (a2.head || a2.documentElement).appendChild(o2), () => {
      try {
        o2.remove();
      } catch {
      }
    });
    try {
      r2 = await c2.toPng(a2.documentElement, d2);
    } finally {
      u2();
    }
    r2.style.display = "block", r2.style.width = `${i2}px`, r2.style.height = `${l2}px`;
    let f2 = document.createElement("div");
    return t2.nodeMap.set(f2, e2), N(e2, f2, t2, n2), f2.style.overflow = "hidden", f2.style.display = "block", f2.style.width || (f2.style.width = `${Math.round(s2.width)}px`), f2.style.height || (f2.style.height = `${Math.round(s2.height)}px`), f2.appendChild(r2), f2;
  }
  async function W(e2, t2, n2) {
    let r2;
    if (!e2) throw Error("Invalid node");
    let o2 = /* @__PURE__ */ new Set(), a2 = null, i2 = null;
    if (e2.nodeType === Node.ELEMENT_NODE) {
      let t3 = (e2.localName || e2.tagName || "").toLowerCase();
      if ("snapdom-sandbox" === e2.id || e2.hasAttribute("data-snapdom-sandbox") || u.has(t3)) return null;
    }
    if (e2.nodeType === Node.TEXT_NODE || e2.nodeType !== Node.ELEMENT_NODE) return e2.cloneNode(true);
    if ("exclude" === e2.getAttribute("data-capture")) {
      let t3 = document.createElement("div"), n3 = e2.getBoundingClientRect();
      return t3.style.cssText = `display:inline-block;width:${n3.width}px;height:${n3.height}px;visibility:hidden;`, t3;
    }
    if (n2.exclude && Array.isArray(n2.exclude)) for (let t3 of n2.exclude) try {
      if (e2.matches?.(t3)) {
        let t4 = document.createElement("div"), n3 = e2.getBoundingClientRect();
        return t4.style.cssText = `display:inline-block;width:${n3.width}px;height:${n3.height}px;visibility:hidden;`, t4;
      }
    } catch (e3) {
      console.warn(`Invalid selector in exclude option: ${t3}`, e3);
    }
    if ("function" == typeof n2.filter) try {
      if (!n2.filter(e2)) {
        let t3 = document.createElement("div"), n3 = e2.getBoundingClientRect();
        return t3.style.cssText = `display:inline-block;width:${n3.width}px;height:${n3.height}px;visibility:hidden;`, t3;
      }
    } catch (e3) {
      console.warn("Error in filter function:", e3);
    }
    if ("IFRAME" === e2.tagName) {
      let r3 = false;
      try {
        r3 = !!(e2.contentDocument || e2.contentWindow?.document);
      } catch {
        r3 = false;
      }
      if (r3) try {
        return await R(e2, t2, n2);
      } catch (e3) {
        console.warn("[SnapDOM] iframe rasterization failed, fallback:", e3);
      }
      if (n2.placeholders) {
        let r4 = document.createElement("div");
        return r4.style.cssText = `width:${e2.offsetWidth}px;height:${e2.offsetHeight}px;background-image:repeating-linear-gradient(45deg,#ddd,#ddd 5px,#f9f9f9 5px,#f9f9f9 10px);display:flex;align-items:center;justify-content:center;font-size:12px;color:#555;border:1px solid #aaa;`, N(e2, r4, t2, n2), r4;
      }
      {
        let r4 = e2.getBoundingClientRect(), o3 = document.createElement("div");
        return o3.style.cssText = `display:inline-block;width:${r4.width}px;height:${r4.height}px;visibility:hidden;`, N(e2, o3, t2, n2), o3;
      }
    }
    if ("placeholder" === e2.getAttribute("data-capture")) {
      let r3 = e2.cloneNode(false);
      t2.nodeMap.set(r3, e2), N(e2, r3, t2, n2);
      let o3 = document.createElement("div");
      return o3.textContent = e2.getAttribute("data-placeholder-text") || "", o3.style.cssText = "color:#666;font-size:12px;text-align:center;line-height:1.4;padding:0.5em;box-sizing:border-box;", r3.appendChild(o3), r3;
    }
    if ("CANVAS" === e2.tagName) {
      let r3 = e2.toDataURL(), o3 = document.createElement("img");
      return o3.src = r3, o3.width = e2.width, o3.height = e2.height, t2.nodeMap.set(o3, e2), N(e2, o3, t2, n2), o3;
    }
    try {
      if (r2 = e2.cloneNode(false), t2.nodeMap.set(r2, e2), "IMG" === e2.tagName) {
        !(function(e3, t3) {
          try {
            let n3 = e3.currentSrc || e3.src || "";
            if (!n3) return;
            t3.setAttribute("src", n3), t3.removeAttribute("srcset"), t3.removeAttribute("sizes"), t3.loading = "eager", t3.decoding = "sync";
          } catch {
          }
        })(e2, r2);
        try {
          let t3 = e2.getBoundingClientRect(), n3 = Math.round(t3.width || 0), o3 = Math.round(t3.height || 0);
          if (!n3 || !o3) {
            let t4 = window.getComputedStyle(e2), r3 = parseFloat(t4.width) || 0, a3 = parseFloat(t4.height) || 0, i3 = parseInt(e2.getAttribute("width") || "", 10) || 0, l3 = parseInt(e2.getAttribute("height") || "", 10) || 0, s3 = e2.width || e2.naturalWidth || 0, c2 = e2.height || e2.naturalHeight || 0;
            n3 = Math.round(n3 || r3 || i3 || s3 || 0), o3 = Math.round(o3 || a3 || l3 || c2 || 0);
          }
          n3 && (r2.dataset.snapdomWidth = String(n3)), o3 && (r2.dataset.snapdomHeight = String(o3));
        } catch {
        }
      }
    } catch (t3) {
      throw console.error("[Snapdom] Failed to clone node:", e2, t3), t3;
    }
    if (e2 instanceof HTMLTextAreaElement) {
      let t3 = e2.getBoundingClientRect();
      r2.style.width = `${t3.width}px`, r2.style.height = `${t3.height}px`;
    }
    if (e2 instanceof HTMLInputElement && (r2.value = e2.value, r2.setAttribute("value", e2.value), void 0 !== e2.checked && (r2.checked = e2.checked, e2.checked && r2.setAttribute("checked", ""), e2.indeterminate && (r2.indeterminate = e2.indeterminate))), e2 instanceof HTMLSelectElement && (a2 = e2.value), e2 instanceof HTMLTextAreaElement && (i2 = e2.value), N(e2, r2, t2, n2), e2.shadowRoot) {
      var l2;
      try {
        for (let t3 of e2.shadowRoot.querySelectorAll("slot")) {
          let e3 = [];
          try {
            e3 = t3.assignedNodes?.({ flatten: true }) || t3.assignedNodes?.() || [];
          } catch {
            e3 = t3.assignedNodes?.() || [];
          }
          for (let t4 of e3) o2.add(t4);
        }
      } catch {
      }
      let a3 = (t2.shadowScopeSeq = (t2.shadowScopeSeq || 0) + 1, `s${t2.shadowScopeSeq}`), i3 = `[data-sd="${a3}"]`;
      try {
        r2.setAttribute("data-sd", a3);
      } catch {
      }
      let s3 = (function(e3) {
        let t3 = "";
        try {
          for (let n3 of (e3.querySelectorAll("style").forEach((e4) => {
            t3 += (e4.textContent || "") + "\n";
          }), e3.adoptedStyleSheets || [])) try {
            if (n3 && n3.cssRules) for (let e4 of n3.cssRules) t3 += e4.cssText + "\n";
          } catch {
          }
        } catch {
        }
        return t3;
      })(e2.shadowRoot), c2 = (l2 = s3) ? l2 = (l2 = (l2 = (l2 = (l2 = l2.replace(/:host\(([^)]+)\)/g, (e3, t3) => `:where(${i3}:is(${t3.trim()}))`)).replace(/:host\b/g, `:where(${i3})`)).replace(/:host-context\(([^)]+)\)/g, (e3, t3) => `:where(:where(${t3.trim()}) ${i3})`)).replace(/::slotted\(([^)]+)\)/g, (e3, t3) => `:where(${i3} ${t3.trim()})`)).replace(/(^|})(\s*)([^@}{]+){/g, (e3, t3, n3, r3) => {
        let o3 = (function(e4, t4, n4 = true) {
          return e4.split(",").map((e5) => e5.trim()).filter(Boolean).map((e5) => {
            var r4;
            if (e5.startsWith(":where(") || e5.startsWith("@")) return e5;
            let o4 = n4 ? !(r4 = (r4 = e5).trim()) || /\:not\(\s*\[data-sd-slotted\]\s*\)\s*$/.test(r4) ? r4 : `${r4}:not([data-sd-slotted])` : e5;
            return `:where(${t4} ${o4})`;
          }).join(", ");
        })(r3, i3, true);
        return `${t3}${n3}${o3}{`;
      }) : "";
      !(function(e3, t3, n3) {
        if (!t3) return;
        let r3 = document.createElement("style");
        r3.setAttribute("data-sd", n3), r3.textContent = t3, e3.insertBefore(r3, e3.firstChild || null);
      })(r2, (function(e3, t3, n3) {
        let r3 = [];
        for (let n4 of t3) {
          let t4 = (function(e4, t5) {
            try {
              let n5 = getComputedStyle(e4).getPropertyValue(t5).trim();
              if (n5) return n5;
            } catch {
            }
            try {
              let e5 = getComputedStyle(document.documentElement).getPropertyValue(t5).trim();
              if (e5) return e5;
            } catch {
            }
            return "";
          })(e3, n4);
          t4 && r3.push(`${n4}: ${t4};`);
        }
        return r3.length ? `${n3}{${r3.join("")}}
` : "";
      })(e2, (function(e3) {
        let t3, n3 = /* @__PURE__ */ new Set();
        if (!e3) return n3;
        let r3 = /var\(\s*(--[A-Za-z0-9_-]+)\b/g;
        for (; t3 = r3.exec(e3); ) n3.add(t3[1]);
        return n3;
      })(s3), i3) + c2, a3);
      let d2 = document.createDocumentFragment(), u2 = await T(Array.from(e2.shadowRoot.childNodes), function(e3, r3) {
        if (e3.nodeType === Node.ELEMENT_NODE && "STYLE" === e3.tagName) return r3(null);
        W(e3, t2, n2).then((e4) => {
          r3(e4 || null);
        }).catch((e4) => {
          r3(null);
        });
      }, n2.fast);
      d2.append(...u2.filter((e3) => !!e3)), r2.appendChild(d2);
    }
    if ("SLOT" === e2.tagName) {
      let r3 = e2.assignedNodes?.({ flatten: true }) || [], o3 = r3.length > 0 ? r3 : Array.from(e2.childNodes), a3 = document.createDocumentFragment(), i3 = await T(Array.from(o3), function(e3, r4) {
        W(e3, t2, n2).then((e4) => {
          e4 && e4 && (e4.nodeType === Node.ELEMENT_NODE && e4.setAttribute("data-sd-slotted", ""), e4.querySelectorAll && e4.querySelectorAll("*").forEach((e5) => e5.setAttribute("data-sd-slotted", ""))), r4(e4 || null);
        }).catch((e4) => {
          r4(null);
        });
      }, n2.fast);
      return a3.append(...i3.filter((e3) => !!e3)), a3;
    }
    let s2 = await T(Array.from(e2.childNodes), function(e3, r3) {
      if (o2.has(e3)) return r3(null);
      W(e3, t2, n2).then((e4) => {
        r3(e4 || null);
      }).catch((e4) => {
        r3(null);
      });
    }, n2.fast);
    if (r2.append(...s2.filter((e3) => !!e3)), null !== a2 && r2 instanceof HTMLSelectElement) for (let e3 of (r2.value = a2, r2.options)) e3.value === a2 ? e3.setAttribute("selected", "") : e3.removeAttribute("selected");
    return null !== i2 && r2 instanceof HTMLTextAreaElement && (r2.textContent = i2), r2;
  }
  var I = [/font\s*awesome/i, /material\s*icons/i, /ionicons/i, /glyphicons/i, /feather/i, /bootstrap\s*icons/i, /remix\s*icons/i, /heroicons/i, /layui/i, /lucide/i], q = [];
  function O(e2) {
    let t2 = "string" == typeof e2 ? e2 : "";
    for (let e3 of [...I, ...q]) if (e3 instanceof RegExp && e3.test(t2)) return true;
    return !!(/icon/i.test(t2) || /glyph/i.test(t2) || /symbols/i.test(t2) || /feather/i.test(t2) || /fontawesome/i.test(t2));
  }
  async function _(e2, t2, n2, r2 = 32, o2 = "#000") {
    t2 = t2.replace(/^['"]+|['"]+$/g, "");
    let a2 = window.devicePixelRatio || 1;
    await document.fonts.ready;
    let i2 = document.createElement("span");
    i2.textContent = e2, i2.style.position = "absolute", i2.style.visibility = "hidden", i2.style.fontFamily = `"${t2}"`, i2.style.fontWeight = n2 || "normal", i2.style.fontSize = `${r2}px`, i2.style.lineHeight = "1", i2.style.whiteSpace = "nowrap", i2.style.padding = "0", i2.style.margin = "0", document.body.appendChild(i2);
    let l2 = i2.getBoundingClientRect(), s2 = Math.ceil(l2.width), c2 = Math.ceil(l2.height);
    document.body.removeChild(i2);
    let d2 = document.createElement("canvas");
    d2.width = s2 * a2, d2.height = c2 * a2;
    let u2 = d2.getContext("2d");
    return u2.scale(a2, a2), u2.font = n2 ? `${n2} ${r2}px "${t2}"` : `${r2}px "${t2}"`, u2.textAlign = "left", u2.textBaseline = "top", u2.fillStyle = o2, u2.fillText(e2, 0, 0), { dataUrl: d2.toDataURL(), width: s2, height: c2 };
  }
  var j = /* @__PURE__ */ new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "emoji", "math", "fangsong", "ui-serif", "ui-sans-serif", "ui-monospace", "ui-rounded"]);
  function U(e2) {
    if (!e2) return "";
    for (let t2 of e2.split(",")) {
      let e3 = t2.trim().replace(/^['"]+|['"]+$/g, "");
      if (e3 && !j.has(e3.toLowerCase())) return e3;
    }
    return "";
  }
  function D(e2) {
    let t2 = String(e2 ?? "400").trim().toLowerCase();
    if ("normal" === t2) return 400;
    if ("bold" === t2) return 700;
    let n2 = parseInt(t2, 10);
    return Number.isFinite(n2) ? Math.min(900, Math.max(100, n2)) : 400;
  }
  function B(e2) {
    let t2 = String(e2 ?? "normal").trim().toLowerCase();
    return t2.startsWith("italic") ? "italic" : t2.startsWith("oblique") ? "oblique" : "normal";
  }
  async function z({ required: e2, usedCodepoints: n2, exclude: o2, localFonts: a2 = [], useProxy: i2 = "" } = {}) {
    let l2, c2, d2, u2;
    e2 instanceof Set || (e2 = /* @__PURE__ */ new Set()), n2 instanceof Set || (n2 = /* @__PURE__ */ new Set());
    let f2 = /* @__PURE__ */ new Map();
    for (let t2 of e2) {
      let [e3, n3, r2, o3] = String(t2).split("__");
      if (!e3) continue;
      let a3 = f2.get(e3) || [];
      a3.push({ w: parseInt(n3, 10), s: r2, st: parseInt(o3, 10) }), f2.set(e3, a3);
    }
    let h2 = /@import\s+url\(["']?([^"')]+)["']?\)/g, m2 = /url\((["']?)([^"')]+)\1\)/g, p2 = /@font-face[^{}]*\{[^}]*\}/g;
    function g2(e3, t2, n3, r2) {
      let o3;
      if (!f2.has(e3)) return false;
      let a3 = f2.get(e3), i3 = (function(e4) {
        let t3 = String(e4 || "400").trim(), n4 = t3.match(/^(\d{2,3})\s+(\d{2,3})$/);
        if (n4) {
          let e5 = D(n4[1]), t4 = D(n4[2]);
          return { min: Math.min(e5, t4), max: Math.max(e5, t4) };
        }
        let r3 = D(t3);
        return { min: r3, max: r3 };
      })(n3), l3 = "italic" === (o3 = String(t2 || "normal").trim().toLowerCase()) ? { kind: "italic" } : o3.startsWith("oblique") ? { kind: "oblique" } : { kind: "normal" }, s2 = (function(e4) {
        let t3 = String(e4 || "100%").trim(), n4 = t3.match(/(\d+(?:\.\d+)?)\s*%\s+(\d+(?:\.\d+)?)\s*%/);
        if (n4) {
          let e5 = parseFloat(n4[1]), t4 = parseFloat(n4[2]);
          return { min: Math.min(e5, t4), max: Math.max(e5, t4) };
        }
        let r3 = t3.match(/(\d+(?:\.\d+)?)\s*%/), o4 = r3 ? parseFloat(r3[1]) : 100;
        return { min: o4, max: o4 };
      })(r2), c3 = i3.min !== i3.max, d3 = i3.min, u3 = (e4) => "normal" === l3.kind && "normal" === e4 || "normal" !== l3.kind && ("italic" === e4 || "oblique" === e4), h3 = false;
      for (let e4 of a3) {
        let t3 = c3 ? e4.w >= i3.min && e4.w <= i3.max : e4.w === d3, n4 = u3(B(e4.s)), r3 = e4.st >= s2.min && e4.st <= s2.max;
        if (t3 && n4 && r3) {
          h3 = true;
          break;
        }
      }
      if (h3) return true;
      if (!c3) for (let e4 of a3) {
        let t3 = u3(B(e4.s)), n4 = e4.st >= s2.min && e4.st <= s2.max;
        if (300 >= Math.abs(d3 - e4.w) && t3 && n4) return true;
      }
      return false;
    }
    function y2(e3) {
      if (!e3) return [];
      let t2 = [];
      for (let n3 of e3.split(",").map((e4) => e4.trim()).filter(Boolean)) {
        let e4 = n3.match(/^U\+([0-9A-Fa-f?]+)(?:-([0-9A-Fa-f?]+))?$/);
        if (!e4) continue;
        let r2 = e4[1], o3 = e4[2], a3 = (e5) => e5.includes("?") ? [parseInt(e5.replace(/\?/g, "0"), 16), parseInt(e5.replace(/\?/g, "F"), 16)] : parseInt(e5, 16);
        if (o3) {
          let e5 = a3(r2), n4 = a3(o3), i3 = Array.isArray(e5) ? e5[0] : e5, l3 = Array.isArray(n4) ? n4[1] : n4;
          t2.push([Math.min(i3, l3), Math.max(i3, l3)]);
        } else {
          let e5 = a3(r2);
          Array.isArray(e5) ? t2.push([e5[0], e5[1]]) : t2.push([e5, e5]);
        }
      }
      return t2;
    }
    function w2(e3, t2) {
      if (!t2.length || !e3 || 0 === e3.size) return true;
      for (let n3 of e3) for (let [e4, r2] of t2) if (n3 >= e4 && n3 <= r2) return true;
      return false;
    }
    function b2(e3, t2) {
      let n3 = [];
      if (!e3) return n3;
      for (let r2 of e3.matchAll(m2)) {
        let e4 = (r2[2] || "").trim();
        if (!(!e4 || e4.startsWith("data:"))) {
          if (!/^https?:/i.test(e4)) try {
            e4 = new URL(e4, t2 || location.href).href;
          } catch {
          }
          n3.push(e4);
        }
      }
      return n3;
    }
    async function x2(e3, n3) {
      let o3 = e3;
      for (let a3 of e3.matchAll(m2)) {
        let e4 = r(a3[0]);
        if (!e4) continue;
        let l3 = e4;
        if (!l3.startsWith("http") && !l3.startsWith("data:")) try {
          l3 = new URL(l3, n3 || location.href).href;
        } catch {
        }
        if (!O(l3)) {
          if (t.resource?.has(l3)) {
            t.font?.add(l3), o3 = o3.replace(a3[0], `url(${t.resource.get(l3)})`);
            continue;
          }
          if (!t.font?.has(l3)) try {
            let e5 = await s(l3, { as: "dataURL", useProxy: i2, silent: true });
            if (e5.ok && "string" == typeof e5.data) {
              let n4 = e5.data;
              t.resource?.set(l3, n4), t.font?.add(l3), o3 = o3.replace(a3[0], `url(${n4})`);
            }
          } catch {
            console.warn("[snapDOM] Failed to fetch font resource:", l3);
          }
        }
      }
      return o3;
    }
    let S2 = (function(e3 = {}) {
      let t2 = new Set((e3.families || []).map((e4) => String(e4).toLowerCase())), n3 = new Set((e3.domains || []).map((e4) => String(e4).toLowerCase())), r2 = new Set((e3.subsets || []).map((e4) => String(e4).toLowerCase()));
      return (e4, o3) => {
        if (t2.size && t2.has(e4.family.toLowerCase())) return true;
        if (n3.size) for (let t3 of e4.srcUrls) try {
          if (n3.has(new URL(t3).host.toLowerCase())) return true;
        } catch {
        }
        if (r2.size) {
          let e5 = (function(e6) {
            if (!e6.length) return null;
            let t3 = (t4, n5) => e6.some(([e7, r4]) => !(r4 < t4 || e7 > n5)), n4 = t3(0, 255) || t3(305, 305), r3 = t3(256, 591) || t3(7680, 7935), o4 = t3(880, 1023), a3 = t3(1024, 1279);
            return t3(7840, 7929) || t3(258, 259) || t3(416, 417) || t3(431, 432) ? "vietnamese" : a3 ? "cyrillic" : o4 ? "greek" : r3 ? "latin-ext" : n4 ? "latin" : null;
          })(o3);
          if (e5 && r2.has(e5)) return true;
        }
        return false;
      };
    })(o2), C2 = (l2 = Array.from(e2 || []).sort().join("|"), c2 = o2 ? JSON.stringify({ families: (o2.families || []).map((e3) => String(e3).toLowerCase()).sort(), domains: (o2.domains || []).map((e3) => String(e3).toLowerCase()).sort(), subsets: (o2.subsets || []).map((e3) => String(e3).toLowerCase()).sort() }) : "", d2 = (a2 || []).map((e3) => `${(e3.family || "").toLowerCase()}::${e3.weight || "normal"}::${e3.style || "normal"}::${e3.src || ""}`).sort().join("|"), u2 = i2 || "", `fonts-embed-css::req=${l2}::ex=${c2}::lf=${d2}::px=${u2}`);
    if (t.resource?.has(C2)) return t.resource.get(C2);
    let $2 = (function(e3) {
      let t2 = /* @__PURE__ */ new Set();
      for (let n3 of e3 || []) {
        let e4 = String(n3).split("__")[0]?.trim();
        e4 && t2.add(e4);
      }
      return t2;
    })(e2), v2 = [];
    for (let e3 of document.querySelectorAll("style")) for (let t2 of (e3.textContent || "").matchAll(h2)) {
      let e4 = t2[1];
      !(!e4 || O(e4)) && (document.querySelector(`link[rel="stylesheet"][href="${e4}"]`) || v2.push(e4));
    }
    v2.length && await Promise.all(v2.map((e3) => new Promise((t2) => {
      if (document.querySelector(`link[rel="stylesheet"][href="${e3}"]`)) return t2(null);
      let n3 = document.createElement("link");
      n3.rel = "stylesheet", n3.href = e3, n3.setAttribute("data-snapdom", "injected-import"), n3.onload = () => t2(n3), n3.onerror = () => t2(null), document.head.appendChild(n3);
    })));
    let M2 = "", A2 = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).filter((e3) => !!e3.href);
    for (let e3 of A2) try {
      if (O(e3.href)) continue;
      let t2 = "", r2 = false;
      try {
        r2 = new URL(e3.href, location.href).origin === location.origin;
      } catch {
      }
      if (!r2 && !(function(e4, t3) {
        if (!e4) return false;
        try {
          let n3 = new URL(e4, location.href);
          if (n3.origin === location.origin) return true;
          let r3 = n3.host.toLowerCase();
          if (["fonts.googleapis.com", "fonts.gstatic.com", "use.typekit.net", "p.typekit.net", "kit.fontawesome.com", "use.fontawesome.com"].some((e5) => r3.endsWith(e5))) return true;
          let o3 = (n3.pathname + n3.search).toLowerCase();
          if (/\bfont(s)?\b/.test(o3) || /\.woff2?(\b|$)/.test(o3)) return true;
          for (let e5 of t3) {
            let t4 = e5.toLowerCase().replace(/\s+/g, "+"), n4 = e5.toLowerCase().replace(/\s+/g, "-");
            if (o3.includes(t4) || o3.includes(n4)) return true;
          }
          return false;
        } catch {
          return false;
        }
      })(e3.href, $2)) continue;
      if (r2) {
        let n3 = Array.from(document.styleSheets).find((t3) => t3.href === e3.href);
        if (n3) try {
          let e4 = n3.cssRules || [];
          t2 = Array.from(e4).map((e5) => e5.cssText).join("");
        } catch {
        }
      }
      if (!t2 && (t2 = (await s(e3.href, { as: "text", useProxy: i2 })).data, O(e3.href))) continue;
      let a3 = "";
      for (let r3 of t2.match(p2) || []) {
        let t3 = (r3.match(/font-family:\s*([^;]+);/i)?.[1] || "").trim(), i3 = U(t3);
        if (!i3 || O(i3)) continue;
        let l3 = (r3.match(/font-weight:\s*([^;]+);/i)?.[1] || "400").trim(), s2 = (r3.match(/font-style:\s*([^;]+);/i)?.[1] || "normal").trim(), c3 = (r3.match(/font-stretch:\s*([^;]+);/i)?.[1] || "100%").trim(), d3 = (r3.match(/unicode-range:\s*([^;]+);/i)?.[1] || "").trim(), u3 = (r3.match(/src\s*:\s*([^;]+);/i)?.[1] || "").trim(), f3 = b2(u3, e3.href);
        if (!g2(i3, s2, l3, c3)) continue;
        let h3 = y2(d3);
        if (!w2(n2, h3)) continue;
        let m3 = { family: i3, weightSpec: l3, styleSpec: s2, stretchSpec: c3, unicodeRange: d3, srcRaw: u3, srcUrls: f3, href: e3.href };
        if (o2 && S2(m3, h3)) continue;
        let p3 = /url\(/i.test(u3) ? await x2(r3, e3.href) : r3;
        a3 += p3 + "";
      }
      a3.trim() && (M2 += a3 + "");
    } catch (t2) {
      console.warn("[snapdom] Failed to process stylesheet:", e3.href);
    }
    for (let e3 of document.styleSheets) try {
      if (e3.href && A2.some((t2) => t2.href === e3.href)) continue;
      for (let t2 of e3.cssRules || []) {
        if (t2.type !== CSSRule.FONT_FACE_RULE) continue;
        let r2 = (t2.style.getPropertyValue("font-family") || "").trim(), a3 = U(r2);
        if (!a3 || O(a3)) continue;
        let i3 = (t2.style.getPropertyValue("font-weight") || "400").trim(), l3 = (t2.style.getPropertyValue("font-style") || "normal").trim(), s2 = (t2.style.getPropertyValue("font-stretch") || "100%").trim(), c3 = (t2.style.getPropertyValue("src") || "").trim(), d3 = (t2.style.getPropertyValue("unicode-range") || "").trim(), u3 = b2(c3, e3.href || location.href);
        if (!g2(a3, l3, i3, s2)) continue;
        let f3 = y2(d3);
        if (!w2(n2, f3)) continue;
        let h3 = { family: a3, weightSpec: i3, styleSpec: l3, stretchSpec: s2, unicodeRange: d3, srcRaw: c3, srcUrls: u3, href: e3.href || location.href };
        if (!(o2 && S2(h3, f3))) if (/url\(/i.test(c3)) {
          let t3 = await x2(c3, e3.href || location.href);
          M2 += `@font-face{font-family:${a3};src:${t3};font-style:${l3};font-weight:${i3};font-stretch:${s2};${d3 ? `unicode-range:${d3};` : ""}}`;
        } else M2 += `@font-face{font-family:${a3};src:${c3};font-style:${l3};font-weight:${i3};font-stretch:${s2};${d3 ? `unicode-range:${d3};` : ""}}`;
      }
    } catch {
    }
    try {
      for (let e3 of document.fonts || []) {
        if (!e3 || !e3.family || "loaded" !== e3.status || !e3._snapdomSrc) continue;
        let n3 = String(e3.family).replace(/^['"]+|['"]+$/g, "");
        if (O(n3) || !f2.has(n3) || o2?.families && o2.families.some((e4) => String(e4).toLowerCase() === n3.toLowerCase())) continue;
        let r2 = e3._snapdomSrc;
        if (!String(r2).startsWith("data:")) {
          if (t.resource?.has(e3._snapdomSrc)) r2 = t.resource.get(e3._snapdomSrc), t.font?.add(e3._snapdomSrc);
          else if (!t.font?.has(e3._snapdomSrc)) try {
            let n4 = await s(e3._snapdomSrc, { as: "dataURL", useProxy: i2, silent: true });
            if (!n4.ok || "string" != typeof n4.data) continue;
            r2 = n4.data, t.resource?.set(e3._snapdomSrc, r2), t.font?.add(e3._snapdomSrc);
          } catch {
            console.warn("[snapdom] Failed to fetch dynamic font src:", e3._snapdomSrc);
            continue;
          }
        }
        M2 += `@font-face{font-family:'${n3}';src:url(${r2});font-style:${e3.style || "normal"};font-weight:${e3.weight || "normal"};}`;
      }
    } catch {
    }
    for (let e3 of a2) {
      if (!e3 || "object" != typeof e3) continue;
      let n3 = String(e3.family || "").replace(/^['"]+|['"]+$/g, "");
      if (!n3 || O(n3) || !f2.has(n3) || o2?.families && o2.families.some((e4) => String(e4).toLowerCase() === n3.toLowerCase())) continue;
      let r2 = null != e3.weight ? String(e3.weight) : "normal", a3 = null != e3.style ? String(e3.style) : "normal", l3 = null != e3.stretchPct ? `${e3.stretchPct}%` : "100%", c3 = String(e3.src || ""), d3 = c3;
      if (!d3.startsWith("data:")) {
        if (t.resource?.has(c3)) d3 = t.resource.get(c3), t.font?.add(c3);
        else if (!t.font?.has(c3)) try {
          let e4 = await s(c3, { as: "dataURL", useProxy: i2, silent: true });
          if (!e4.ok || "string" != typeof e4.data) continue;
          d3 = e4.data, t.resource?.set(c3, d3), t.font?.add(c3);
        } catch {
          console.warn("[snapdom] Failed to fetch localFonts src:", c3);
          continue;
        }
      }
      M2 += `@font-face{font-family:'${n3}';src:url(${d3});font-style:${a3};font-weight:${r2};font-stretch:${l3};}`;
    }
    return M2 && (M2 = (function(e3) {
      if (!e3) return e3;
      let t2 = /@font-face[^{}]*\{[^}]*\}/gi, n3 = /* @__PURE__ */ new Set(), r2 = [];
      for (let o4 of e3.match(t2) || []) {
        let e4 = U(o4.match(/font-family:\s*([^;]+);/i)?.[1] || ""), t3 = (o4.match(/font-weight:\s*([^;]+);/i)?.[1] || "400").trim(), a3 = (o4.match(/font-style:\s*([^;]+);/i)?.[1] || "normal").trim(), i3 = (o4.match(/font-stretch:\s*([^;]+);/i)?.[1] || "100%").trim(), l3 = (o4.match(/unicode-range:\s*([^;]+);/i)?.[1] || "").trim(), s2 = (o4.match(/src\s*:\s*([^;]+);/i)?.[1] || "").trim(), c3 = b2(s2, location.href), d3 = c3.length ? c3.map((e5) => String(e5).toLowerCase()).sort().join("|") : s2.toLowerCase(), u3 = [String(e4 || "").toLowerCase(), t3, a3, i3, l3.toLowerCase(), d3].join("|");
        n3.has(u3) || (n3.add(u3), r2.push(o4));
      }
      if (0 === r2.length) return e3;
      let o3 = 0;
      return e3.replace(t2, () => r2[o3++] || "");
    })(M2), t.resource?.set(C2, M2)), M2;
  }
  function H(e2) {
    let t2 = /* @__PURE__ */ new Set();
    if (!e2) return t2;
    let n2 = document.createTreeWalker(e2, NodeFilter.SHOW_ELEMENT, null), r2 = (e3) => {
      var n3, r3, o3;
      let a3, i2 = U(e3.fontFamily);
      i2 && t2.add((n3 = e3.fontWeight, r3 = e3.fontStyle, o3 = e3.fontStretch, `${i2}__${D(n3)}__${B(r3)}__${(a3 = String(o3 ?? "100%").match(/(\d+(?:\.\d+)?)\s*%/)) ? Math.max(50, Math.min(200, parseFloat(a3[1]))) : 100}`));
    };
    r2(getComputedStyle(e2));
    let o2 = getComputedStyle(e2, "::before");
    o2 && o2.content && "none" !== o2.content && r2(o2);
    let a2 = getComputedStyle(e2, "::after");
    for (a2 && a2.content && "none" !== a2.content && r2(a2); n2.nextNode(); ) {
      let e3 = n2.currentNode;
      r2(getComputedStyle(e3));
      let t3 = getComputedStyle(e3, "::before");
      t3 && t3.content && "none" !== t3.content && r2(t3);
      let o3 = getComputedStyle(e3, "::after");
      o3 && o3.content && "none" !== o3.content && r2(o3);
    }
    return t2;
  }
  function V(e2) {
    let t2 = /* @__PURE__ */ new Set(), n2 = (e3) => {
      if (e3) for (let n3 of e3) t2.add(n3.codePointAt(0));
    }, r2 = document.createTreeWalker(e2, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
    for (; r2.nextNode(); ) {
      let e3 = r2.currentNode;
      if (e3.nodeType === Node.TEXT_NODE) n2(e3.nodeValue || "");
      else if (e3.nodeType === Node.ELEMENT_NODE) for (let r3 of ["::before", "::after"]) {
        let o2 = getComputedStyle(e3, r3), a2 = o2?.getPropertyValue("content");
        if (a2 && "none" !== a2) if (/^"/.test(a2) || /^'/.test(a2)) n2(a2.slice(1, -1));
        else {
          let e4 = a2.match(/\\[0-9A-Fa-f]{1,6}/g);
          if (e4) for (let n3 of e4) try {
            t2.add(parseInt(n3.slice(1), 16));
          } catch {
          }
        }
      }
    }
    return t2;
  }
  async function X(e2, t2 = 2) {
    try {
      await document.fonts.ready;
    } catch {
    }
    let n2 = Array.from(e2 || []).filter(Boolean);
    if (0 === n2.length) return;
    let r2 = () => {
      let e3 = document.createElement("div");
      for (let t3 of (e3.style.cssText = "position: absolute !important;left: -9999px !important;top: 0 !important;opacity: 0 !important;pointer-events: none !important;contain: layout size style;", n2)) {
        let n3 = document.createElement("span");
        n3.textContent = "AaBbGg1234\xC1\xC9\xCD\xD3\xDA\xE7\xF1\u2014\u221E", n3.style.fontFamily = `"${t3}"`, n3.style.fontWeight = "700", n3.style.fontStyle = "italic", n3.style.fontSize = "32px", n3.style.lineHeight = "1", n3.style.whiteSpace = "nowrap", n3.style.margin = "0", n3.style.padding = "0", e3.appendChild(n3);
      }
      document.body.appendChild(e3), e3.offsetWidth, document.body.removeChild(e3);
    };
    for (let e3 = 0; e3 < Math.max(1, t2); e3++) r2(), await new Promise((e4) => requestAnimationFrame(() => requestAnimationFrame(e4)));
  }
  async function Y(e2, t2, n2, a2) {
    if (!(e2 instanceof Element) || !(t2 instanceof Element)) return;
    for (let i3 of ["::before", "::after", "::first-letter"]) try {
      let l3 = x(e2, i3);
      if (!l3 || "function" != typeof l3[Symbol.iterator] || "none" === l3.content && "none" === l3.backgroundImage && "transparent" === l3.backgroundColor && ("none" === l3.borderStyle || 0 === parseFloat(l3.borderWidth)) && (!l3.transform || "none" === l3.transform) && "inline" === l3.display) continue;
      if ("::first-letter" === i3) {
        let r2 = getComputedStyle(e2);
        if (l3.color === r2.color && l3.fontSize === r2.fontSize && l3.fontWeight === r2.fontWeight) continue;
        let o2 = Array.from(t2.childNodes).find((e3) => e3.nodeType === Node.TEXT_NODE && e3.textContent?.trim().length > 0);
        if (!o2) continue;
        let a3 = o2.textContent, i4 = a3.match(/^([^\p{L}\p{N}\s]*[\p{L}\p{N}](?:['’])?)/u), s2 = i4?.[0], c3 = a3.slice(s2?.length || 0);
        if (!s2 || /[\uD800-\uDFFF]/.test(s2)) continue;
        let d2 = document.createElement("span");
        d2.textContent = s2, d2.dataset.snapdomPseudo = "::first-letter";
        let u3 = S(l3), f3 = b(u3, "span");
        n2.styleMap.set(d2, f3);
        let h3 = document.createTextNode(c3);
        t2.replaceChild(h3, o2), t2.insertBefore(d2, h3);
        continue;
      }
      let c2 = l3.content, u2 = /counter\s*\(|counters\s*\(/.test(c2) ? "- " : (function(e3) {
        let t3 = e3.replace(/^['"]|['"]$/g, "");
        if (t3.startsWith("\\")) try {
          return String.fromCharCode(parseInt(t3.replace("\\", ""), 16));
        } catch {
        }
        return t3;
      })(c2), f2 = l3.backgroundImage, h2 = l3.backgroundColor, m2 = l3.fontFamily, p2 = parseInt(l3.fontSize) || 32, g2 = parseInt(l3.fontWeight) || false, y2 = l3.color || "#000", w2 = l3.display, $2 = parseFloat(l3.width), v2 = parseFloat(l3.height), M2 = l3.borderStyle, A2 = parseFloat(l3.borderWidth), k2 = l3.transform, E2 = O(m2), L2 = "none" !== c2 && "" !== u2, F2 = f2 && "none" !== f2, N2 = h2 && "transparent" !== h2 && "rgba(0, 0, 0, 0)" !== h2, T2 = "inline" !== w2 && ($2 > 0 || v2 > 0), P2 = M2 && "none" !== M2 && A2 > 0, R2 = k2 && "none" !== k2;
      if (!(L2 || F2 || N2 || T2 || P2 || R2)) continue;
      let W2 = document.createElement("span");
      W2.dataset.snapdomPseudo = i3, W2.style.verticalAlign = "middle";
      let I2 = S(l3), q2 = b(I2, "span");
      if (n2.styleMap.set(W2, q2), E2 && 1 === u2.length) {
        let { dataUrl: e3, width: n3, height: r2 } = await _(u2, m2, g2, p2, y2), o2 = document.createElement("img");
        o2.src = e3, o2.style = `height:${p2}px;width:${n3 / r2 * p2}px;object-fit:contain;`, W2.appendChild(o2), t2.dataset.snapdomHasIcon = "true";
      } else if (u2.startsWith("url(")) {
        let t3 = r(u2);
        if (t3?.trim()) try {
          let e3 = document.createElement("img");
          e3.src = (await s(o(t3), { as: "dataURL", useProxy: a2.useProxy })).data, e3.style = `width:${p2}px;height:auto;object-fit:contain;`, W2.appendChild(e3);
        } catch (t4) {
          console.error(`[snapdom] Error in pseudo ${i3} for`, e2, t4);
        }
      } else !E2 && L2 && (W2.textContent = u2);
      if (F2) try {
        let e3 = C(f2), t3 = await Promise.all(e3.map(d));
        W2.style.backgroundImage = t3.join(", ");
      } catch (e3) {
        console.warn(`[snapdom] Failed to inline background-image for ${i3}`, e3);
      }
      if (N2 && (W2.style.backgroundColor = h2), !(W2.childNodes.length > 0 || W2.textContent?.trim() !== "" || F2 || N2 || T2 || P2 || R2)) continue;
      "::before" === i3 ? t2.insertBefore(W2, t2.firstChild) : t2.appendChild(W2);
    } catch (t3) {
      console.warn(`[snapdom] Failed to capture ${i3} for`, e2, t3);
    }
    let i2 = Array.from(e2.children), l2 = Array.from(t2.children).filter((e3) => !e3.dataset.snapdomPseudo);
    for (let e3 = 0; e3 < Math.min(i2.length, l2.length); e3++) await Y(i2[e3], l2[e3], n2, a2);
  }
  async function K(e2, n2 = {}) {
    var r2;
    let o2, a2, i2, l2, s2, c2, d2, u2, f2 = { styleMap: t.session.styleMap, styleCache: t.session.styleCache, nodeMap: t.session.nodeMap }, h2 = "", m2 = "";
    a2 = (o2 = getComputedStyle(r2 = e2)).outlineStyle, i2 = o2.outlineWidth, l2 = o2.borderStyle, s2 = o2.borderWidth, c2 = "none" !== a2 && parseFloat(i2) > 0, d2 = "none" === l2 || 0 === parseFloat(s2), c2 && d2 && (r2.style.border = `${i2} solid transparent`);
    try {
      !(function(e3) {
        if (!e3) return;
        let t2 = /* @__PURE__ */ new Set();
        if (e3.querySelectorAll("use").forEach((e4) => {
          let n4 = e4.getAttribute("xlink:href") || e4.getAttribute("href");
          n4 && n4.startsWith("#") && t2.add(n4.slice(1));
        }), !t2.size) return;
        let n3 = Array.from(document.querySelectorAll("svg > symbol, svg > defs")), r3 = n3.filter((e4) => "symbol" === e4.tagName.toLowerCase()), o3 = n3.filter((e4) => "defs" === e4.tagName.toLowerCase()), a3 = e3.querySelector("svg.inline-defs-container");
        a3 || ((a3 = document.createElementNS("http://www.w3.org/2000/svg", "svg")).setAttribute("aria-hidden", "true"), a3.setAttribute("style", "position: absolute; width: 0; height: 0; overflow: hidden;"), a3.classList.add("inline-defs-container"), e3.insertBefore(a3, e3.firstChild));
        let i3 = /* @__PURE__ */ new Set();
        e3.querySelectorAll("symbol[id], defs > *[id]").forEach((e4) => {
          i3.add(e4.id);
        }), t2.forEach((e4) => {
          if (i3.has(e4)) return;
          let t3 = r3.find((t4) => t4.id === e4);
          if (t3) {
            a3.appendChild(t3.cloneNode(true)), i3.add(e4);
            return;
          }
          for (let t4 of o3) {
            let n4 = t4.querySelector(`#${CSS.escape(e4)}`);
            if (n4) {
              let t5 = a3.querySelector("defs");
              t5 || (t5 = document.createElementNS("http://www.w3.org/2000/svg", "defs"), a3.appendChild(t5)), t5.appendChild(n4.cloneNode(true)), i3.add(e4);
              break;
            }
          }
        });
      })(e2);
    } catch (e3) {
      console.warn("inlineExternal defs or symbol failed:", e3);
    }
    try {
      u2 = await W(e2, f2, n2);
    } catch (e3) {
      throw console.warn("deepClone failed:", e3), e3;
    }
    try {
      await Y(e2, u2, f2, n2);
    } catch (e3) {
      console.warn("inlinePseudoElements failed:", e3);
    }
    await et(u2);
    try {
      for (let e3 of u2.querySelectorAll("style[data-sd]")) m2 += e3.textContent || "", e3.remove();
    } catch {
    }
    let p2 = (function(e3) {
      let t2 = Array.from(new Set(e3.values())).filter(Boolean).sort(), n3 = /* @__PURE__ */ new Map(), r3 = 1;
      for (let e4 of t2) n3.set(e4, `c${r3++}`);
      return n3;
    })(f2.styleMap);
    for (let [e3, t2] of (h2 = m2 + (h2 = Array.from(p2.entries()).map(([e4, t3]) => `.${t3}{${e4}}`).join("")), f2.styleMap.entries())) {
      if ("STYLE" === e3.tagName) continue;
      if (e3.getRootNode && e3.getRootNode() instanceof ShadowRoot) {
        e3.setAttribute("style", t2.replace(/;/g, "; "));
        continue;
      }
      let n3 = p2.get(t2);
      n3 && e3.classList.add(n3);
      let r3 = e3.style?.backgroundImage, o3 = e3.dataset?.snapdomHasIcon;
      r3 && "none" !== r3 && (e3.style.backgroundImage = r3), o3 && (e3.style.verticalAlign = "middle", e3.style.display = "inline");
    }
    for (let [e3, t2] of f2.nodeMap.entries()) {
      let n3 = t2.scrollLeft, r3 = t2.scrollTop;
      if ((n3 || r3) && e3 instanceof HTMLElement) {
        e3.style.overflow = "hidden", e3.style.scrollbarWidth = "none", e3.style.msOverflowStyle = "none";
        let t3 = document.createElement("div");
        for (t3.style.transform = `translate(${-n3}px, ${-r3}px)`, t3.style.willChange = "transform", t3.style.display = "inline-block", t3.style.width = "100%"; e3.firstChild; ) t3.appendChild(e3.firstChild);
        e3.appendChild(t3);
      }
    }
    if (e2 === f2.nodeMap.get(u2)) {
      let t2 = f2.styleCache.get(e2) || window.getComputedStyle(e2);
      f2.styleCache.set(e2, t2);
      let n3 = (function(e3) {
        if (!e3 || "none" === e3) return "";
        let t3 = e3.replace(/translate[XY]?\([^)]*\)/g, "");
        return (t3 = (t3 = t3.replace(/matrix\(([^)]+)\)/g, (e4, t4) => {
          let n4 = t4.split(",").map((e5) => e5.trim());
          return 6 !== n4.length ? `matrix(${t4})` : (n4[4] = "0", n4[5] = "0", `matrix(${n4.join(", ")})`);
        })).replace(/matrix3d\(([^)]+)\)/g, (e4, t4) => {
          let n4 = t4.split(",").map((e5) => e5.trim());
          return 16 !== n4.length ? `matrix3d(${t4})` : (n4[12] = "0", n4[13] = "0", `matrix3d(${n4.join(", ")})`);
        })).trim().replace(/\s{2,}/g, " ");
      })(t2.transform);
      u2.style.margin = "0", u2.style.position = "static", u2.style.top = "auto", u2.style.left = "auto", u2.style.right = "auto", u2.style.bottom = "auto", u2.style.zIndex = "auto", u2.style.float = "none", u2.style.clear = "none", u2.style.transform = n3 || "";
    }
    for (let [e3, t2] of f2.nodeMap.entries()) "PRE" === t2.tagName && (e3.style.marginTop = "0", e3.style.marginBlockStart = "0");
    return { clone: u2, classCSS: h2, styleCache: f2.styleCache };
  }
  var J = /* @__PURE__ */ new Map();
  async function G(e2) {
    if (t.resource?.has(e2)) return t.resource.get(e2);
    if (J.has(e2)) return J.get(e2);
    let n2 = (async () => {
      let n3 = await s(e2, { as: "dataURL", silent: true });
      if (!n3.ok || "string" != typeof n3.data) throw Error(`[snapDOM] Failed to read blob URL: ${e2}`);
      return t.resource?.set(e2, n3.data), n3.data;
    })();
    J.set(e2, n2);
    try {
      let t2 = await n2;
      return J.set(e2, t2), t2;
    } catch (t2) {
      throw J.delete(e2), t2;
    }
  }
  var Z = /\bblob:[^)"'\s]+/g;
  async function Q(e2) {
    if (!e2 || -1 === e2.indexOf("blob:")) return e2;
    let t2 = Array.from(new Set(e2.match(Z) || []));
    if (0 === t2.length) return e2;
    let n2 = e2;
    for (let e3 of t2) try {
      let t3 = await G(e3);
      n2 = n2.split(e3).join(t3);
    } catch {
    }
    return n2;
  }
  function ee(e2) {
    return "string" == typeof e2 && e2.startsWith("blob:");
  }
  async function et(e2) {
    if (e2) {
      for (let t2 of e2.querySelectorAll ? e2.querySelectorAll("img") : []) try {
        let e3 = t2.getAttribute("src") || t2.currentSrc || "";
        if (ee(e3)) {
          let n3 = await G(e3);
          t2.setAttribute("src", n3);
        }
        let n2 = t2.getAttribute("srcset");
        if (n2 && n2.includes("blob:")) {
          let e4 = (n2 || "").split(",").map((e5) => e5.trim()).filter(Boolean).map((e5) => {
            let t3 = e5.match(/^(\S+)(\s+.+)?$/);
            return t3 ? { url: t3[1], desc: t3[2] || "" } : null;
          }).filter(Boolean), r2 = false;
          for (let t3 of e4) if (ee(t3.url)) try {
            t3.url = await G(t3.url), r2 = true;
          } catch {
          }
          r2 && t2.setAttribute("srcset", e4.map((e5) => e5.desc ? `${e5.url} ${e5.desc.trim()}` : e5.url).join(", "));
        }
      } catch {
      }
      for (let t2 of e2.querySelectorAll ? e2.querySelectorAll("image") : []) try {
        let e3 = "http://www.w3.org/1999/xlink", n2 = t2.getAttribute("href") || t2.getAttributeNS?.(e3, "href");
        if (ee(n2)) {
          let r2 = await G(n2);
          t2.setAttribute("href", r2), t2.removeAttributeNS?.(e3, "href");
        }
      } catch {
      }
      for (let t2 of e2.querySelectorAll ? e2.querySelectorAll("[style*='blob:']") : []) try {
        let e3 = t2.getAttribute("style");
        if (e3 && e3.includes("blob:")) {
          let n2 = await Q(e3);
          t2.setAttribute("style", n2);
        }
      } catch {
      }
      for (let t2 of e2.querySelectorAll ? e2.querySelectorAll("style") : []) try {
        let e3 = t2.textContent || "";
        e3.includes("blob:") && (t2.textContent = await Q(e3));
      } catch {
      }
      for (let t2 of ["poster"]) for (let n2 of e2.querySelectorAll ? e2.querySelectorAll(`[${t2}^='blob:']`) : []) try {
        let e3 = n2.getAttribute(t2);
        ee(e3) && n2.setAttribute(t2, await G(e3));
      } catch {
      }
    }
  }
  async function en(e2, t2 = {}) {
    let n2 = Array.from(e2.querySelectorAll("img")), r2 = async (e3) => {
      if (!e3.getAttribute("src")) {
        let t3 = e3.currentSrc || e3.src || "";
        t3 && e3.setAttribute("src", t3);
      }
      e3.removeAttribute("srcset"), e3.removeAttribute("sizes");
      let n3 = e3.src || "";
      if (!n3) return;
      let r3 = await s(n3, { as: "dataURL", useProxy: t2.useProxy });
      if (r3.ok && "string" == typeof r3.data && r3.data.startsWith("data:")) {
        e3.src = r3.data, e3.width || (e3.width = e3.naturalWidth || 100), e3.height || (e3.height = e3.naturalHeight || 100);
        return;
      }
      let { defaultImageUrl: o2 } = t2 || {};
      if (o2) try {
        let r4 = parseInt(e3.dataset?.snapdomWidth || "", 10) || 0, a3 = parseInt(e3.dataset?.snapdomHeight || "", 10) || 0, i3 = parseInt(e3.getAttribute("width") || "", 10) || 0, l2 = parseInt(e3.getAttribute("height") || "", 10) || 0, c2 = parseFloat(e3.style?.width || "") || 0, d2 = parseFloat(e3.style?.height || "") || 0, u2 = r4 || c2 || i3 || e3.width || void 0, f2 = a3 || d2 || l2 || e3.height || void 0, h2 = "function" == typeof o2 ? await o2({ width: u2, height: f2, src: n3, element: e3 }) : o2;
        if (h2) {
          e3.src = (await s(h2, { as: "dataURL", useProxy: t2.useProxy })).data, !e3.width && u2 && (e3.width = u2), !e3.height && f2 && (e3.height = f2), e3.width || (e3.width = e3.naturalWidth || 100), e3.height || (e3.height = e3.naturalHeight || 100);
          return;
        }
      } catch {
      }
      let a2 = e3.width || e3.naturalWidth || 100, i2 = e3.height || e3.naturalHeight || 100;
      if (false !== t2.placeholders) {
        let t3 = document.createElement("div");
        t3.style.cssText = `width:${a2}px;height:${i2}px;background:#ccc;display:inline-block;text-align:center;line-height:${i2}px;color:#666;font-size:12px;overflow:hidden`, t3.textContent = "img", e3.replaceWith(t3);
      } else {
        let t3 = document.createElement("div");
        t3.style.cssText = `display:inline-block;width:${a2}px;height:${i2}px;visibility:hidden;`, e3.replaceWith(t3);
      }
    };
    for (let e3 = 0; e3 < n2.length; e3 += 4) {
      let t3 = n2.slice(e3, e3 + 4).map(r2);
      await Promise.allSettled(t3);
    }
  }
  async function er(e2, t2, n2, r2 = {}) {
    let o2 = [[e2, t2]], a2 = ["background-image", "mask", "mask-image", "-webkit-mask", "-webkit-mask-image", "mask-source", "mask-box-image-source", "mask-border-source", "-webkit-mask-box-image-source", "border-image", "border-image-source"], i2 = ["mask-position", "mask-size", "mask-repeat", "-webkit-mask-position", "-webkit-mask-size", "-webkit-mask-repeat", "mask-origin", "mask-clip", "-webkit-mask-origin", "-webkit-mask-clip", "-webkit-mask-position-x", "-webkit-mask-position-y"], l2 = ["border-image-slice", "border-image-width", "border-image-outset", "border-image-repeat"];
    for (; o2.length; ) {
      let [e3, t3] = o2.shift(), s2 = n2.get(e3) || x(e3);
      n2.has(e3) || n2.set(e3, s2);
      let c2 = (() => {
        let e4 = s2.getPropertyValue("border-image"), t4 = s2.getPropertyValue("border-image-source");
        return e4 && "none" !== e4 || t4 && "none" !== t4;
      })();
      for (let e4 of a2) {
        let n3 = s2.getPropertyValue(e4);
        if (!n3 || "none" === n3) continue;
        let o3 = C(n3), a3 = await Promise.all(o3.map((e5) => d(e5, r2)));
        a3.some((e5) => e5 && "none" !== e5 && !/^url\(undefined/.test(e5)) && t3.style.setProperty(e4, a3.join(", "));
      }
      for (let e4 of i2) {
        let n3 = s2.getPropertyValue(e4);
        n3 && "initial" !== n3 && t3.style.setProperty(e4, n3);
      }
      if (c2) for (let e4 of l2) {
        let n3 = s2.getPropertyValue(e4);
        n3 && "initial" !== n3 && t3.style.setProperty(e4, n3);
      }
      let u2 = Array.from(e3.children), f2 = Array.from(t3.children);
      for (let e4 = 0; e4 < Math.min(u2.length, f2.length); e4++) o2.push([u2[e4], f2[e4]]);
    }
  }
  async function eo(e2, r2) {
    let o2, a2, i2, l2, s2, c2;
    if (!e2) throw Error("Element cannot be null or undefined");
    n(r2.cache);
    let d2 = r2.fast, u2 = "", f2 = "";
    ({ clone: o2, classCSS: a2, styleCache: i2 } = await K(e2, r2)), await new Promise((e3) => {
      $(async () => {
        await en(o2, r2), e3();
      }, { fast: d2 });
    }), await new Promise((t2) => {
      $(async () => {
        await er(e2, o2, i2, r2), t2();
      }, { fast: d2 });
    }), r2.embedFonts && await new Promise((t2) => {
      $(async () => {
        let n2 = H(e2), o3 = V(e2);
        {
          let e3 = new Set(Array.from(n2).map((e4) => String(e4).split("__")[0]).filter(Boolean));
          await X(e3, 5);
        }
        u2 = await z({ required: n2, usedCodepoints: o3, preCached: false, exclude: r2.excludeFonts, useProxy: r2.useProxy }), t2();
      }, { fast: d2 });
    });
    let h2 = (c2 = /* @__PURE__ */ new Set(), o2.nodeType !== Node.ELEMENT_NODE && o2.nodeType !== Node.DOCUMENT_FRAGMENT_NODE ? [] : (o2.tagName && c2.add(o2.tagName.toLowerCase()), "function" == typeof o2.querySelectorAll && o2.querySelectorAll("*").forEach((e3) => c2.add(e3.tagName.toLowerCase())), Array.from(c2))).sort(), m2 = h2.join(",");
    t.baseStyle.has(m2) ? f2 = t.baseStyle.get(m2) : await new Promise((e3) => {
      $(() => {
        f2 = (function(e4) {
          let n2 = /* @__PURE__ */ new Map();
          for (let r4 of e4) {
            let e5 = t.defaultStyle.get(r4);
            if (!e5) continue;
            let o3 = Object.entries(e5).map(([e6, t2]) => `${e6}:${t2};`).sort().join("");
            o3 && (n2.has(o3) || n2.set(o3, []), n2.get(o3).push(r4));
          }
          let r3 = "";
          for (let [e5, t2] of n2.entries()) r3 += `${t2.join(",")} { ${e5} }
`;
          return r3;
        })(h2), t.baseStyle.set(m2, f2), e3();
      }, { fast: d2 });
    }), await new Promise((t2) => {
      $(() => {
        var n2, i3, c3, d3, h3, m3;
        let p3, g2, y2, w2, b2 = (g2 = parseFloat((p3 = getComputedStyle(e2)).width) || 0, y2 = parseFloat(p3.height) || 0, "content-box" === p3.boxSizing && (g2 += (parseFloat(p3.paddingLeft) || 0) + (parseFloat(p3.paddingRight) || 0) + (parseFloat(p3.borderLeftWidth) || 0) + (parseFloat(p3.borderRightWidth) || 0), y2 += (parseFloat(p3.paddingTop) || 0) + (parseFloat(p3.paddingBottom) || 0) + (parseFloat(p3.borderTopWidth) || 0) + (parseFloat(p3.borderBottomWidth) || 0)), { width: g2, height: y2 }), x2 = b2.width, S2 = b2.height, C2 = Number.isFinite(r2.width), $2 = Number.isFinite(r2.height), v2 = r2.scale ?? 1, M2 = "number" == typeof v2 && 1 !== v2;
        if (!M2) {
          let e3 = b2.width / b2.height;
          C2 && $2 ? (x2 = r2.width, S2 = r2.height) : C2 ? S2 = (x2 = r2.width) / e3 : $2 && (x2 = (S2 = r2.height) * e3);
        }
        x2 = Math.max(1, Math.ceil(x2)), S2 = Math.max(1, Math.ceil(S2));
        let A2 = getComputedStyle(e2), k2 = A2.transform && "none" !== A2.transform ? A2.transform : "", E2 = (function(e3) {
          let t3 = { rotate: "0deg", scale: null, translate: null }, n3 = e3.computedStyleMap?.();
          if (n3) {
            let e4 = n3.get("rotate");
            if (e4) {
              let n4 = e4.angle ?? e4;
              n4 && "unit" in n4 ? t3.rotate = "rad" === n4.unit ? 180 * n4.value / Math.PI + "deg" : n4.value + n4.unit : t3.rotate = String(e4);
            }
            let r4 = n3.get("scale");
            if (r4 && r4.length) {
              let e5 = r4[0]?.value ?? 1, n4 = r4[1]?.value ?? e5;
              t3.scale = `${e5} ${n4}`;
            }
            let o3 = n3.get("translate");
            if (o3 && o3.length) {
              let e5 = o3[0]?.value ?? 0, n4 = o3[1]?.value ?? 0, r5 = o3[0]?.unit ?? "px", a3 = o3[1]?.unit ?? "px";
              t3.translate = `${e5}${r5} ${n4}${a3}`;
            }
            return t3;
          }
          let r3 = getComputedStyle(e3);
          return t3.rotate = r3.rotate && "none" !== r3.rotate ? r3.rotate : "0deg", t3.scale = r3.scale && "none" !== r3.scale ? r3.scale : null, t3.translate = r3.translate && "none" !== r3.translate ? r3.translate : null, t3;
        })(e2), L2, F2, N2, T2, P2 = 0, R2 = 0;
        if ("none" === (w2 = getComputedStyle(e2).transform || "none") || "matrix(1, 0, 0, 1, 0, 0)" === w2 || /^matrix\(\s*1\s*,\s*0\s*,\s*0\s*,\s*1\s*,/i.test(w2)) {
          let t3 = e2.getBoundingClientRect(), r3 = (i3 = { top: 0, right: 0, bottom: 0, left: 0 }, { x: Math.floor((n2 = t3).left - i3.left), y: Math.floor(n2.top - i3.top), width: Math.ceil(n2.width + i3.left + i3.right), height: Math.ceil(n2.height + i3.top + i3.bottom) });
          L2 = Math.max(1, r3.width), F2 = Math.max(1, r3.height), N2 = -(r3.x - Math.floor(t3.left)), T2 = -(r3.y - Math.floor(t3.top));
        } else {
          let e3, t3, n3, r3, o3, a3, i4, l3 = (c3 = { baseTransform: k2, rotate: E2.rotate || "0deg", scale: E2.scale, translate: E2.translate }, e3 = (function() {
            if (ei) return ei;
            let e4 = document.createElement("div");
            return e4.id = "snapdom-measure-slot", e4.setAttribute("aria-hidden", "true"), Object.assign(e4.style, { position: "absolute", left: "-99999px", top: "0px", width: "0px", height: "0px", overflow: "hidden", opacity: "0", pointerEvents: "none", contain: "size layout style" }), document.documentElement.appendChild(e4), ei = e4, e4;
          })(), (t3 = document.createElement("div")).style.transformOrigin = "0 0", c3.baseTransform && (t3.style.transform = c3.baseTransform), c3.rotate && (t3.style.rotate = c3.rotate), c3.scale && (t3.style.scale = c3.scale), c3.translate && (t3.style.translate = c3.translate), e3.appendChild(t3), n3 = (function(e4) {
            let t4 = getComputedStyle(e4).transform;
            if (!t4 || "none" === t4) return new DOMMatrix();
            try {
              return new DOMMatrix(t4);
            } catch {
              return new WebKitCSSMatrix(t4);
            }
          })(t3), e3.removeChild(t3), n3), s3 = l3.e ?? l3.m41 ?? 0, u3 = l3.f ?? l3.m42 ?? 0;
          P2 = -s3, R2 = -u3;
          let f3 = (d3 = x2, h3 = S2, m3 = l3.is2D ? ea(l3) : ea(new DOMMatrix(l3.toString())), o3 = Math.min(...(r3 = [{ x: 0, y: 0 }, { x: d3, y: 0 }, { x: 0, y: h3 }, { x: d3, y: h3 }].map((e4) => ({ x: m3.a * e4.x + m3.c * e4.y, y: m3.b * e4.x + m3.d * e4.y }))).map((e4) => e4.x)), a3 = Math.max(...r3.map((e4) => e4.x)), { minX: o3, minY: i4 = Math.min(...r3.map((e4) => e4.y)), width: a3 - o3, height: Math.max(...r3.map((e4) => e4.y)) - i4 });
          L2 = Math.max(1, Math.ceil(f3.width)), F2 = Math.max(1, Math.ceil(f3.height)), N2 = -f3.minX, T2 = -f3.minY;
        }
        let W2 = "http://www.w3.org/2000/svg", I2 = document.createElementNS(W2, "foreignObject");
        I2.setAttribute("width", "100%"), I2.setAttribute("height", "100%"), I2.setAttribute("x", String(N2)), I2.setAttribute("y", String(T2)), I2.style.overflow = "visible";
        let q2 = document.createElement("style");
        q2.textContent = f2 + u2 + "svg{overflow:visible;} foreignObject{overflow:visible;}" + a2, I2.appendChild(q2);
        let O2 = document.createElement("div");
        O2.setAttribute("xmlns", "http://www.w3.org/1999/xhtml"), O2.style.width = `${x2}px`, O2.style.height = `${S2}px`, O2.style.overflow = "visible", O2.style.transformOrigin = "0 0";
        let _2 = [];
        if ((P2 || R2) && _2.push(`translate(${P2}px, ${R2}px)`), !M2 && (C2 || $2)) {
          let e3 = b2.width ? x2 / b2.width : 1, t3 = b2.height ? S2 / b2.height : 1;
          _2.push(`scale(${e3}, ${t3})`);
        } else M2 && _2.push(`scale(${v2})`);
        _2.length && (O2.style.transform = _2.join(" ")), o2.setAttribute("xmlns", "http://www.w3.org/1999/xhtml"), o2.style.transformOrigin = "0 0", o2.style.position = "static", o2.style.left = "0", o2.style.top = "0", k2 && (o2.style.transform = k2), o2.style.rotate = E2.rotate || "0deg", o2.style.scale = E2.scale || "1", o2.style.translate = E2.translate || "0 0", O2.appendChild(o2), I2.appendChild(O2), s2 = `<svg xmlns="${W2}" width="${L2}" height="${F2}" viewBox="0 0 ${L2} ${F2}">` + new XMLSerializer().serializeToString(I2) + "</svg>", l2 = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(s2)}`, t2();
      }, { fast: d2 });
    });
    let p2 = document.getElementById("snapdom-sandbox");
    return p2 && "absolute" === p2.style.position && p2.remove(), l2;
  }
  function ea(e2) {
    return new DOMMatrix([e2.a, e2.b, e2.c, e2.d, 0, 0]);
  }
  var ei = null;
  async function el(e2, t2) {
    let n2 = new Image();
    return n2.src = e2, await n2.decode(), 1 !== t2.scale && (n2.style.width = `${n2.naturalWidth * t2.scale}px`, n2.style.height = `${n2.naturalHeight * t2.scale}px`), n2;
  }
  async function es(e2, t2) {
    let { scale: n2, dpr: r2 } = t2, o2 = v(), a2 = new Image();
    a2.crossOrigin = "anonymous", a2.loading = "eager", a2.decoding = "sync", a2.src = e2;
    let i2 = null;
    o2 && ((i2 = document.createElement("div")).setAttribute("aria-hidden", "true"), i2.style.cssText = "position:absolute;left:-99999px;top:0;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none;contain:size layout style;", document.body.appendChild(i2), i2.appendChild(a2)), await a2.decode(), o2 && await new Promise((e3) => setTimeout(e3, 100));
    let l2 = a2.naturalWidth * n2, s2 = a2.naturalHeight * n2, c2 = document.createElement("canvas");
    c2.width = Math.ceil(l2 * r2), c2.height = Math.ceil(s2 * r2), c2.style.width = `${l2}px`, c2.style.height = `${s2}px`;
    let d2 = c2.getContext("2d");
    if (1 !== r2 && d2.scale(r2, r2), d2.drawImage(a2, 0, 0, l2, s2), i2 && i2.parentNode) try {
      i2.parentNode.removeChild(i2);
    } catch {
    }
    return c2;
  }
  async function ec(e2, t2) {
    let n2 = t2.type;
    if ("svg" === n2) return new Blob([decodeURIComponent(e2.split(",")[1])], { type: "image/svg+xml" });
    let r2 = await es(e2, t2), o2 = t2.backgroundColor ? c(r2, t2.backgroundColor) : r2;
    return new Promise((e3) => o2.toBlob((t3) => e3(t3), `image/${n2}`, t2.quality));
  }
  async function ed(e2, t2) {
    let n2 = await es(e2, t2), r2 = t2.backgroundColor ? c(n2, t2.backgroundColor) : n2, o2 = new Image();
    return o2.src = r2.toDataURL(`image/${t2.format}`, t2.quality), await o2.decode(), o2.style.width = `${r2.width / t2.dpr}px`, o2.style.height = `${r2.height / t2.dpr}px`, o2;
  }
  async function eu(e2, t2) {
    if ("svg" === t2.format) {
      let n3 = await ec(e2, { ...t2, type: "svg" }), r3 = URL.createObjectURL(n3), o3 = document.createElement("a");
      o3.href = r3, o3.download = t2.filename, o3.click(), URL.revokeObjectURL(r3);
      return;
    }
    let n2 = await es(e2, t2), r2 = t2.backgroundColor ? c(n2, t2.backgroundColor) : n2, o2 = document.createElement("a");
    o2.href = r2.toDataURL(`image/${t2.format}`, t2.quality), o2.download = t2.filename, o2.click();
  }
  var ef = /* @__PURE__ */ Symbol("snapdom.internal");
  async function eh(e2, t2) {
    if (!e2) throw Error("Element cannot be null or undefined");
    let n2 = (function(e3 = {}) {
      let t3 = e3.format ?? "png", n3 = (function(e4) {
        if ("string" == typeof e4) {
          let t4 = e4.toLowerCase().trim();
          if ("disabled" === t4 || "full" === t4 || "auto" === t4 || "soft" === t4) return t4;
        }
        return "soft";
      })(e3.cache);
      return { debug: e3.debug ?? false, fast: e3.fast ?? true, scale: e3.scale ?? 1, exclude: e3.exclude ?? [], filter: e3.filter ?? null, placeholders: false !== e3.placeholders, embedFonts: e3.embedFonts ?? false, iconFonts: Array.isArray(e3.iconFonts) ? e3.iconFonts : e3.iconFonts ? [e3.iconFonts] : [], localFonts: Array.isArray(e3.localFonts) ? e3.localFonts : [], excludeFonts: e3.excludeFonts ?? void 0, defaultImageUrl: e3.defaultImageUrl ?? void 0, cache: n3, useProxy: "string" == typeof e3.useProxy ? e3.useProxy : "", width: e3.width ?? null, height: e3.height ?? null, format: t3, type: e3.type ?? "svg", quality: e3.quality ?? 0.92, dpr: e3.dpr ?? (window.devicePixelRatio || 1), backgroundColor: e3.backgroundColor ?? (["jpg", "jpeg", "webp"].includes(t3) ? "#ffffff" : null), filename: e3.filename ?? "snapDOM" };
    })(t2);
    return n2.iconFonts && n2.iconFonts.length > 0 && (function(e3) {
      for (let t3 of Array.isArray(e3) ? e3 : [e3]) t3 instanceof RegExp ? q.push(t3) : "string" == typeof t3 ? q.push(RegExp(t3, "i")) : console.warn("[snapdom] Ignored invalid iconFont value:", t3);
    })(n2.iconFonts), n2.snap || (n2.snap = { toPng: (e3, t3) => eh.toPng(e3, t3), toImg: (e3, t3) => eh.toImg(e3, t3) }), eh.capture(e2, n2, ef);
  }
  async function em(e2 = document, r2 = {}) {
    let { embedFonts: o2 = true, cacheOpt: a2 = "full", useProxy: i2 = "" } = r2;
    n(a2);
    try {
      await document.fonts.ready;
    } catch {
    }
    for (let e3 of h) {
      let t2 = String(e3).toLowerCase();
      !u.has(t2) && (f.has(t2) || m(t2));
    }
    t.session = t.session || {}, t.session.styleCache || (t.session.styleCache = /* @__PURE__ */ new WeakMap());
    try {
      await er(e2, void 0, t.session.styleCache, { useProxy: i2 });
    } catch {
    }
    let l2 = [], c2 = [];
    try {
      e2?.querySelectorAll && (l2 = Array.from(e2.querySelectorAll("img[src]")), c2 = Array.from(e2.querySelectorAll("*")));
    } catch {
    }
    let p2 = [];
    for (let e3 of l2) {
      let n2 = e3?.src;
      if (n2 && !t.image.has(n2)) {
        let e4 = Promise.resolve().then(() => s(n2, { as: "dataURL", useProxy: i2 })).then((e5) => {
          t.image.set(n2, e5);
        }).catch(() => {
        });
        p2.push(e4);
      }
    }
    for (let e3 of c2) {
      let t2 = "";
      try {
        t2 = x(e3).backgroundImage;
      } catch {
      }
      if (t2 && "none" !== t2) {
        for (let e4 of C(t2)) if (e4.startsWith("url(")) {
          let t3 = Promise.resolve().then(() => d(e4, { ...r2, useProxy: i2 })).catch(() => {
          });
          p2.push(t3);
        }
      }
    }
    if (o2) try {
      let t2 = H(e2), n2 = V(e2);
      if (v()) {
        let e3 = new Set(Array.from(t2).map((e4) => String(e4).split("__")[0]).filter(Boolean));
        await X(e3, 2);
      }
      await z({ required: t2, usedCodepoints: n2, exclude: r2.excludeFonts, localFonts: r2.localFonts, useProxy: r2.useProxy ?? i2 });
    } catch {
    }
    await Promise.allSettled(p2);
  }
  eh.capture = async (e2, t2, n2) => {
    if (n2 !== ef) throw Error("[snapdom.capture] is internal. Use snapdom(...) instead.");
    let r2 = await eo(e2, t2), o2 = (e3) => ({ ...t2, ...e3 || {} }), a2 = (e3) => (t3) => {
      let n3 = o2({ ...t3 || {}, format: e3 }), a3 = "jpeg" === e3 || "jpg" === e3, i2 = null == n3.backgroundColor || "transparent" === n3.backgroundColor;
      return a3 && i2 && (n3.backgroundColor = "#ffffff"), ed(r2, n3);
    };
    return { url: r2, toRaw: () => r2, toImg: (e3) => el(r2, o2(e3)), toCanvas: (e3) => es(r2, o2(e3)), toBlob: (e3) => ec(r2, o2(e3)), toPng: a2("png"), toJpg: a2("jpeg"), toWebp: a2("webp"), download: (e3) => eu(r2, o2(e3)) };
  }, eh.toRaw = (e2, t2) => eh(e2, t2).then((e3) => e3.toRaw()), eh.toImg = (e2, t2) => eh(e2, t2).then((e3) => e3.toImg()), eh.toCanvas = (e2, t2) => eh(e2, t2).then((e3) => e3.toCanvas()), eh.toBlob = (e2, t2) => eh(e2, t2).then((e3) => e3.toBlob()), eh.toPng = (e2, t2) => eh(e2, { ...t2, format: "png" }).then((e3) => e3.toPng()), eh.toJpg = (e2, t2) => eh(e2, { ...t2, format: "jpeg" }).then((e3) => e3.toJpg()), eh.toWebp = (e2, t2) => eh(e2, { ...t2, format: "webp" }).then((e3) => e3.toWebp()), eh.download = (e2, t2) => eh(e2, t2).then((e3) => e3.download()), e.s(["preCache", 0, em, "snapdom", 0, eh]);
}]);
