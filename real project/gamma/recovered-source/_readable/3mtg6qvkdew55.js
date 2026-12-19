;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "f4d595fa-4fd2-7e31-f4bf-5595dedb37bc");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 662892, (t) => {
  "use strict";
  let e;
  var n = t.i(221168);
  let r = "function" == typeof atob, o = "function" == typeof btoa, i = "function" == typeof n.Buffer, l = ("function" == typeof TextDecoder && new TextDecoder(), "function" == typeof TextEncoder && new TextEncoder(), [..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="]), a = (e = {}, l.forEach((t2, n2) => e[t2] = n2), e), u = /^(?:[A-Za-z\d+\/]{4})*?(?:[A-Za-z\d+\/]{2}(?:==)?|[A-Za-z\d+\/]{3}=?)?$/, c = String.fromCharCode.bind(String), s = "function" == typeof Uint8Array.from ? Uint8Array.from.bind(Uint8Array) : (t2, e2 = (t3) => t3) => new Uint8Array(Array.prototype.slice.call(t2, 0).map(e2)), f = o ? (t2) => btoa(t2) : i ? (t2) => n.Buffer.from(t2, "binary").toString("base64") : (t2) => {
    let e2, n2, r2, o2, i2 = "", a2 = t2.length % 3;
    for (let a3 = 0; a3 < t2.length; ) {
      if ((n2 = t2.charCodeAt(a3++)) > 255 || (r2 = t2.charCodeAt(a3++)) > 255 || (o2 = t2.charCodeAt(a3++)) > 255) throw TypeError("invalid character found");
      i2 += l[(e2 = n2 << 16 | r2 << 8 | o2) >> 18 & 63] + l[e2 >> 12 & 63] + l[e2 >> 6 & 63] + l[63 & e2];
    }
    return a2 ? i2.slice(0, a2 - 3) + "===".substring(a2) : i2;
  }, p = i ? (t2) => n.Buffer.from(t2).toString("base64") : (t2) => {
    let e2 = [];
    for (let n2 = 0, r2 = t2.length; n2 < r2; n2 += 4096) e2.push(c.apply(null, t2.subarray(n2, n2 + 4096)));
    return f(e2.join(""));
  }, m = r ? (t2) => atob(t2.replace(/[^A-Za-z0-9\+\/]/g, "")) : i ? (t2) => n.Buffer.from(t2, "base64").toString("binary") : (t2) => {
    if (t2 = t2.replace(/\s+/g, ""), !u.test(t2)) throw TypeError("malformed base64.");
    t2 += "==".slice(2 - (3 & t2.length));
    let e2, n2 = "", r2, o2;
    for (let i2 = 0; i2 < t2.length; ) e2 = a[t2.charAt(i2++)] << 18 | a[t2.charAt(i2++)] << 12 | (r2 = a[t2.charAt(i2++)]) << 6 | (o2 = a[t2.charAt(i2++)]), n2 += 64 === r2 ? c(e2 >> 16 & 255) : 64 === o2 ? c(e2 >> 16 & 255, e2 >> 8 & 255) : c(e2 >> 16 & 255, e2 >> 8 & 255, 255 & e2);
    return n2;
  }, d = i ? (t2) => s(n.Buffer.from(t2, "base64")) : (t2) => s(m(t2), (t3) => t3.charCodeAt(0));
  t.s(["H", 0, (t2, e2 = false) => e2 ? p(t2).replace(/[+\/]/g, (t3) => "+" == t3 ? "-" : "_").replace(/=+$/m, "") : p(t2), "m", 0, (t2) => d(t2.replace(/[-_]/g, (t3) => "-" == t3 ? "+" : "/").replace(/[^A-Za-z0-9\+\/]/g, ""))]);
}, 47621, (t) => {
  "use strict";
  let e;
  function n(t2, e2) {
    this.v = t2, this.k = e2;
  }
  function r(t2, e2) {
    (null == e2 || e2 > t2.length) && (e2 = t2.length);
    for (var n2 = 0, r2 = Array(e2); n2 < e2; n2++) r2[n2] = t2[n2];
    return r2;
  }
  function o(t2) {
    var e2, r2;
    function o2(e3, r3) {
      try {
        var l2 = t2[e3](r3), a2 = l2.value, u2 = a2 instanceof n;
        Promise.resolve(u2 ? a2.v : a2).then(function(n2) {
          if (u2) {
            var r4 = "return" === e3 && a2.k ? e3 : "next";
            if (!a2.k || n2.done) return o2(r4, n2);
            n2 = t2[r4](n2).value;
          }
          i2(!!l2.done, n2);
        }, function(t3) {
          o2("throw", t3);
        });
      } catch (t3) {
        i2(2, t3);
      }
    }
    function i2(t3, n2) {
      2 === t3 ? e2.reject(n2) : e2.resolve({ value: n2, done: t3 }), (e2 = e2.next) ? o2(e2.key, e2.arg) : r2 = null;
    }
    this._invoke = function(t3, n2) {
      return new Promise(function(i3, l2) {
        var a2 = { key: t3, arg: n2, resolve: i3, reject: l2, next: null };
        r2 ? r2 = r2.next = a2 : (e2 = r2 = a2, o2(t3, n2));
      });
    }, "function" != typeof t2.return && (this.return = void 0);
  }
  o.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function() {
    return this;
  }, o.prototype.next = function(t2) {
    return this._invoke("next", t2);
  }, o.prototype.throw = function(t2) {
    return this._invoke("throw", t2);
  }, o.prototype.return = function(t2) {
    return this._invoke("return", t2);
  };
  let i = Object.entries, l = Object.keys, a = Object.setPrototypeOf, u = Object.isFrozen, c = Object.getPrototypeOf, s = Object.getOwnPropertyDescriptor, f = Object.freeze, p = Object.seal, m = Object.create, d = "u" > typeof Reflect && Reflect, h = d.apply, y = d.construct;
  f || (f = function(t2) {
    return t2;
  }), p || (p = function(t2) {
    return t2;
  }), h || (h = function(t2, e2) {
    for (var n2 = arguments.length, r2 = Array(n2 > 2 ? n2 - 2 : 0), o2 = 2; o2 < n2; o2++) r2[o2 - 2] = arguments[o2];
    return t2.apply(e2, r2);
  }), y || (y = function(t2) {
    for (var e2 = arguments.length, n2 = Array(e2 > 1 ? e2 - 1 : 0), r2 = 1; r2 < e2; r2++) n2[r2 - 1] = arguments[r2];
    return new t2(...n2);
  });
  let g = q(Array.prototype.forEach), b = q(Array.prototype.lastIndexOf), A = q(Array.prototype.pop), T = q(Array.prototype.push), v = q(Array.prototype.slice), S = q(Array.prototype.splice), w = Array.isArray, E = $(Set), _ = q(Set.prototype.add), x = q(Set.prototype.has), O = q(Set.prototype.delete), k = $(Map), D = q(Map.prototype.get), C = q(Map.prototype.set), N = q(String.prototype.toLowerCase), R = q(String.prototype.toString), L = q(String.prototype.match), I = q(String.prototype.replace), M = q(String.prototype.indexOf), P = q(String.prototype.trim), z = q(Number.prototype.toString), U = q(Boolean.prototype.toString), F = "u" < typeof BigInt ? null : q(BigInt.prototype.toString), j = "u" < typeof Symbol ? null : q(Symbol.prototype.toString), B = q(Object.prototype.hasOwnProperty), H = q(Object.prototype.toString), W = RegExp.prototype.test, Y = function(t2, e2) {
    return t2 instanceof RegExp && (t2.lastIndex = 0), h(W, t2, [e2]);
  }, G = $(TypeError);
  function q(t2) {
    return function(e2) {
      for (var n2 = arguments.length, r2 = Array(n2 > 1 ? n2 - 1 : 0), o2 = 1; o2 < n2; o2++) r2[o2 - 1] = arguments[o2];
      return h(t2, e2, r2);
    };
  }
  function $(t2) {
    return function() {
      for (var e2 = arguments.length, n2 = Array(e2), r2 = 0; r2 < e2; r2++) n2[r2] = arguments[r2];
      return y(t2, n2);
    };
  }
  function K(t2, e2) {
    let n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : N;
    if (a && a(t2, null), !w(e2)) return t2;
    let r2 = e2.length;
    for (; r2--; ) {
      let o2 = e2[r2];
      if ("string" == typeof o2) {
        let t3 = n2(o2);
        t3 !== o2 && (u(e2) || (e2[r2] = t3), o2 = t3);
      }
      t2[o2] = true;
    }
    return t2;
  }
  function Z(t2) {
    let e2 = m(null);
    for (let o2 of i(t2)) {
      var n2 = (function(t3) {
        var e3 = null == t3 ? null : "u" > typeof Symbol && t3[Symbol.iterator] || t3["@@iterator"];
        if (Array.isArray(t3) && (null == e3 || e3 === ("u" > typeof Symbol && [][Symbol.iterator]) || void 0 === e3)) return t3;
        if (null != e3) {
          var n3, r2, o3, i3, l3 = [], a2 = true, u2 = false;
          try {
            o3 = (e3 = e3.call(t3)).next, false;
            for (; !(a2 = (n3 = o3.call(e3)).done) && (l3.push(n3.value), 2 !== l3.length); a2 = true) ;
          } catch (t4) {
            u2 = true, r2 = t4;
          } finally {
            try {
              if (!a2 && null != e3.return && (i3 = e3.return(), Object(i3) !== i3)) return;
            } finally {
              if (u2) throw r2;
            }
          }
          return l3;
        }
      })(o2) || (function(t3) {
        if (t3) {
          if ("string" == typeof t3) return r(t3, 2);
          var e3 = {}.toString.call(t3).slice(8, -1);
          return "Object" === e3 && t3.constructor && (e3 = t3.constructor.name), "Map" === e3 || "Set" === e3 ? Array.from(t3) : "Arguments" === e3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e3) ? r(t3, 2) : void 0;
        }
      })(o2) || (function() {
        throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      })();
      let i2 = n2[0], l2 = n2[1];
      B(t2, i2) && (w(l2) ? e2[i2] = (function(t3) {
        for (let e3 = 0; e3 < t3.length; e3++) B(t3, e3) || (t3[e3] = null);
        return t3;
      })(l2) : l2 && "object" == typeof l2 && l2.constructor === Object ? e2[i2] = Z(l2) : e2[i2] = l2);
    }
    return e2;
  }
  function X(t2) {
    let e2 = m(null), n2 = l(t2), r2 = n2.length;
    for (; r2--; ) e2[n2[r2]] = t2[n2[r2]];
    return e2;
  }
  function V(t2, e2) {
    for (; null !== t2; ) {
      let n2 = s(t2, e2);
      if (n2) {
        if (n2.get) return q(n2.get);
        if ("function" == typeof n2.value) return q(n2.value);
      }
      t2 = c(t2);
    }
    return function() {
      return null;
    };
  }
  let J = f(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "shadow", "slot", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), Q = f(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), tt = f(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), te = f(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), tn = f(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]), tr = f(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), to = f(["#text"]), ti = f(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "command", "commandfor", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "exportparts", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inert", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "part", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "slot", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns"]), tl = f(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dominant-baseline", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "mask-type", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "pointer-events", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-orientation", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "vector-effect", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), ta = f(["accent", "accentunder", "align", "bevelled", "close", "columnalign", "columnlines", "columnspacing", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lquote", "lspace", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), tu = f(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), tc = p(/{{[\w\W]*|^[\w\W]*}}/g), ts = p(/<%[\w\W]*|^[\w\W]*%>/g), tf = p(/\${[\w\W]*/g), tp = p(/{{|}}|\${|<%|%>/), tm = p(/[^\t\n\f\r ]/), td = p(/\u0000/g), th = p(/^data-[\-\w.\u00B7-\uFFFF]+$/), ty = p(/^aria-[\-\w]+$/), tg = p(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), tb = p(/^(?:\w+script|data):/i), tA = p(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), tT = p(/^html$/i), tv = p(/^[a-z][.\w]*(-[.\w]+)+$/i), tS = p(/<[/\w!]/g), tw = p(/<[/\w]/g), tE = p(/<[/\w]|^-?>|--!?>|<!-$/g), t_ = p(/<\/no(script|embed|frames)/i), tx = p(/\/>/i), tO = p(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), tk = p(/^[\r\n\t ]+/), tD = f(K({}, ["style", "script", "xmp", "iframe", "noembed", "noframes", "plaintext", "noscript"])), tC = f(K({}, ["textarea", "title"])), tN = f(K({}, ["area", "base", "basefont", "bgsound", "br", "col", "embed", "frame", "hr", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"])), tR = function(t2, e2) {
    if ("object" != typeof t2 || "function" != typeof t2.createPolicy) return null;
    let n2 = null, r2 = "data-tt-policy-suffix";
    e2 && e2.hasAttribute(r2) && (n2 = e2.getAttribute(r2));
    let o2 = "dompurify" + (n2 ? "#" + n2 : "");
    try {
      return t2.createPolicy(o2, { createHTML: (t3) => t3, createScriptURL: (t3) => t3 });
    } catch (t3) {
      return console.warn("TrustedTypes policy " + o2 + " could not be created."), null;
    }
  }, tL = function() {
    return { afterSanitizeAttributes: [], afterSanitizeElements: [], afterSanitizeShadowDOM: [], beforeSanitizeAttributes: [], beforeSanitizeElements: [], beforeSanitizeShadowDOM: [], uponSanitizeAttribute: [], uponSanitizeElement: [], uponSanitizeShadowNode: [] };
  }, tI = function(t2, e2, n2, r2) {
    return B(t2, e2) && w(t2[e2]) ? K(r2.base ? X(r2.base) : {}, t2[e2], r2.transform) : n2;
  }, tM = function(t2, e2, n2) {
    let r2 = B(t2, e2) ? t2[e2] : void 0;
    return r2 && "object" == typeof r2 ? Z(r2) : n2;
  }, tP = (function t2() {
    let e2, n2, r2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "u" < typeof window ? null : window, o2 = (e10) => t2(e10);
    if (o2.version = "3.5.1", o2.removed = [], !r2 || !r2.document || 9 !== r2.document.nodeType || !r2.Element) return o2.isSupported = false, o2;
    let l2 = r2.document, a2 = l2, u2 = a2.currentScript, d2 = r2.HTMLTemplateElement, h2 = r2.Node, y2 = r2.Element, W2 = r2.NodeFilter, $2 = r2.DOMParser, tP2 = r2.MutationObserver, tz = r2.trustedTypes, tU = y2.prototype, tF = V(tU, "remove"), tj = V(tU, "removeChild"), tB = V(tU, "removeAttributeNode"), tH = V(tU, "nextSibling"), tW = V(tU, "childNodes"), tY = V(tU, "parentNode"), tG = V(tU, "shadowRoot"), tq = V(tU, "attributes"), t$ = h2 && h2.prototype ? V(h2.prototype, "nodeType") : null, tK = h2 && h2.prototype ? V(h2.prototype, "nodeName") : null, tZ = h2 && h2.prototype ? V(h2.prototype, "ownerDocument") : null, tX = function(t10) {
      return t$ ? t$(t10) : t10.nodeType;
    }, tV = function(t10) {
      return tK ? tK(t10) : t10.nodeName;
    }, tJ = (function(t10, e10) {
      for (; null !== t10; ) {
        let n3 = s(t10, e10);
        if (n3) return n3.get ? q(n3.get) : null;
        t10 = c(t10);
      }
      return null;
    })(tU, "namespaceURI"), tQ = function(t10) {
      return tJ ? tJ(t10) : t10.namespaceURI;
    };
    if ("function" == typeof d2) {
      let t10 = l2.createElement("template");
      t10.content && t10.content.ownerDocument && (l2 = t10.content.ownerDocument);
    }
    let t0 = "", t1 = false, t22 = 0, t6 = function() {
      if (t22 > 0) throw G('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
    }, t5 = function(t10) {
      t6(), t22++;
      try {
        return e2.createHTML(t10);
      } finally {
        t22--;
      }
    }, t3 = function(t10) {
      return e2 && ex ? t5(t10) : t10;
    }, t8 = function(t10) {
      t6(), t22++;
      try {
        return e2.createScriptURL(t10);
      } finally {
        t22--;
      }
    }, t9 = l2, t4 = t9.implementation, t7 = t9.createNodeIterator, et = t9.createDocumentFragment, ee = t9.getElementsByTagName, en = a2.importNode, er = tL();
    o2.isSupported = "function" == typeof i && "function" == typeof tY && t4 && void 0 !== t4.createHTMLDocument;
    let eo = tg, ei = null, el = K({}, [...J, ...Q, ...tt, ...tn, ...to]), ea = null, eu = K({}, [...ti, ...tl, ...ta, ...tu]), ec = null, es = null, ef = null, ep = Object.seal(m(null, { tagCheck: { writable: true, configurable: false, enumerable: true, value: null }, attributeCheck: { writable: true, configurable: false, enumerable: true, value: null } })), em = true, ed = true, eh = false, ey = true, eg = false, eb = true, eA = false, eT = false, ev = null, eS = null, ew = false, eE = false, e_ = false, ex = false, eO = true, ek = false, eD = "user-content-", eC = true, eN = false, eR = null, eL = null, eI = false, eM = null, eP = K({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "selectedcontent", "style", "svg", "template", "thead", "title", "video", "xmp"]), ez = null, eU = K({}, ["audio", "video", "img", "source", "image", "track"]), eF = null, ej = K({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]), eB = "http://www.w3.org/1998/Math/MathML", eH = "http://www.w3.org/2000/svg", eW = "http://www.w3.org/1999/xhtml", eY = eW, eG = false, eq = null, e$ = K({}, [eB, eH, eW], R), eK = f(K({}, ["mi", "mo", "mn", "ms", "mtext"])), eZ = null, eX = f(K({}, ["annotation-xml"])), eV = null, eJ = f(m(null)), eQ = K({}, ["title", "style", "font", "a", "script"]), e0 = null, e1 = ["application/xhtml+xml", "text/html"], e22 = null, e6 = null, e5 = null, e3 = l2.createElement("form"), e8 = function(t10) {
      return t10 instanceof RegExp || t10 instanceof Function;
    }, e9 = function() {
      let t10 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      t10 && "object" == typeof t10 || (t10 = {}), t10 = Z(t10), e22 = "application/xhtml+xml" === (e0 = -1 === e1.indexOf(t10.PARSER_MEDIA_TYPE) ? "text/html" : t10.PARSER_MEDIA_TYPE) ? R : N, ei = tI(t10, "ALLOWED_TAGS", el, { transform: e22 }), ea = tI(t10, "ALLOWED_ATTR", eu, { transform: e22 }), eq = tI(t10, "ALLOWED_NAMESPACES", e$, { transform: R }), eF = tI(t10, "ADD_URI_SAFE_ATTR", ej, { transform: e22, base: ej }), ez = tI(t10, "ADD_DATA_URI_TAGS", eU, { transform: e22, base: eU }), eM = tI(t10, "FORBID_CONTENTS", eP, { transform: e22 }), es = tI(t10, "FORBID_TAGS", m(null), { transform: e22 }), ef = tI(t10, "FORBID_ATTR", m(null), { transform: e22 }), eI = !!B(t10, "USE_PROFILES") && (t10.USE_PROFILES && "object" == typeof t10.USE_PROFILES ? Z(t10.USE_PROFILES) : t10.USE_PROFILES), em = false !== t10.ALLOW_ARIA_ATTR, ed = false !== t10.ALLOW_DATA_ATTR, eh = t10.ALLOW_UNKNOWN_PROTOCOLS || false, ey = false !== t10.ALLOW_SELF_CLOSE_IN_ATTR, eg = t10.SAFE_FOR_TEMPLATES || false, eb = false !== t10.SAFE_FOR_XML, eA = t10.WHOLE_DOCUMENT || false, eE = t10.RETURN_DOM || false, e_ = t10.RETURN_DOM_FRAGMENT || false, ex = t10.RETURN_TRUSTED_TYPE || false, ew = t10.FORCE_BODY || false, eO = false !== t10.SANITIZE_DOM, ek = t10.SANITIZE_NAMED_PROPS || false, eC = false !== t10.KEEP_CONTENT, eN = t10.IN_PLACE || false, eo = !(function(t11) {
        if (!t11) return false;
        try {
          return Y(t11, ""), true;
        } catch (t12) {
          return false;
        }
      })(t10.ALLOWED_URI_REGEXP) ? tg : t10.ALLOWED_URI_REGEXP, eY = "string" == typeof t10.NAMESPACE ? t10.NAMESPACE : eW, eZ = tM(t10, "MATHML_TEXT_INTEGRATION_POINTS", eK), eV = tM(t10, "HTML_INTEGRATION_POINTS", eX);
      let r3 = tM(t10, "CUSTOM_ELEMENT_HANDLING", eJ);
      if (ec = m(null), B(r3, "tagNameCheck") && e8(r3.tagNameCheck) && (ec.tagNameCheck = r3.tagNameCheck), B(r3, "attributeNameCheck") && e8(r3.attributeNameCheck) && (ec.attributeNameCheck = r3.attributeNameCheck), B(r3, "allowCustomizedBuiltInElements") && "boolean" == typeof r3.allowCustomizedBuiltInElements && (ec.allowCustomizedBuiltInElements = r3.allowCustomizedBuiltInElements), p(ec), eg && (ed = false), e_ && (eE = true), eI && ((B(t10, "ALLOWED_TAGS") || B(t10, "ALLOWED_ATTR")) && "u" > typeof console && "function" == typeof console.warn && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), ei = K({}, to), ea = m(null), true === eI.html && (K(ei, J), K(ea, ti)), true === eI.svg && (K(ei, Q), K(ea, tl), K(ea, tu)), true === eI.svgFilters && (K(ei, tt), K(ea, tl), K(ea, tu)), true === eI.mathMl && (K(ei, tn), K(ea, ta), K(ea, tu))), ep.tagCheck = null, ep.attributeCheck = null, B(t10, "ADD_TAGS") && ("function" == typeof t10.ADD_TAGS ? ep.tagCheck = t10.ADD_TAGS : w(t10.ADD_TAGS) && (ei === el && (ei = X(ei)), K(ei, t10.ADD_TAGS, e22))), B(t10, "ADD_ATTR") && ("function" == typeof t10.ADD_ATTR ? ep.attributeCheck = t10.ADD_ATTR : w(t10.ADD_ATTR) && (ea === eu && (ea = X(ea)), K(ea, t10.ADD_ATTR, e22))), B(t10, "ADD_FORBID_CONTENTS") && w(t10.ADD_FORBID_CONTENTS) && (eM === eP && (eM = X(eM)), K(eM, t10.ADD_FORBID_CONTENTS, e22)), eC && (ei["#text"] = true), eA && K(ei, ["html", "head", "body"]), ei.table && (ei.tbody = true, delete es.tbody), t10.TRUSTED_TYPES_POLICY) {
        if ("function" != typeof t10.TRUSTED_TYPES_POLICY.createHTML) throw G('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if ("function" != typeof t10.TRUSTED_TYPES_POLICY.createScriptURL) throw G('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        let n3 = e2;
        e2 = t10.TRUSTED_TYPES_POLICY;
        try {
          t0 = t5("");
        } catch (t11) {
          throw e2 = n3, t11;
        }
      } else null === t10.TRUSTED_TYPES_POLICY ? (e2 = void 0, t0 = "") : (void 0 === e2 && (t1 || (n2 = tR(tz, u2), t1 = true), e2 = n2), e2 && "string" == typeof t0 && (t0 = t5("")));
      e6 = f(t10);
    }, e4 = K({}, [...Q, ...tt, ...te]), e7 = K({}, [...tn, ...tr]), nt = function(t10) {
      var e10, n3, r3, o3, i2, l3;
      let a3 = tQ(t10), u3 = N(tV(t10)), c2 = tY(t10), s2 = eY, f2 = "template";
      return c2 && 1 === tX(c2) && (s2 = tQ(c2), f2 = N(tV(c2))), !!eq[a3] && (a3 === eH ? (e10 = s2, n3 = f2, e10 === eW ? "svg" === u3 : e10 === eB ? "svg" === u3 && ("annotation-xml" === n3 || eZ[n3]) : !!e4[u3]) : a3 === eB ? (r3 = s2, o3 = f2, r3 === eW ? "math" === u3 : r3 === eH ? "math" === u3 && eV[o3] : !!e7[u3]) : a3 === eW ? (i2 = s2, l3 = f2, (i2 !== eH || !!eV[l3]) && (i2 !== eB || !!eZ[l3]) && !e7[u3] && (eQ[u3] || !e4[u3])) : "application/xhtml+xml" === e0);
    }, ne = function(t10) {
      T(o2.removed, { element: t10 }), ng(t10);
      try {
        tY(t10).removeChild(t10);
      } catch (e10) {
        if (tF(t10), !tY(t10)) throw G("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
      }
    }, nn = function(t10, e10, n3) {
      try {
        tB(t10, e10);
      } catch (e11) {
        try {
          t10.removeAttribute(n3);
        } catch (t11) {
        }
      }
    }, nr = function(t10) {
      na(t10);
      let e10 = tW(t10);
      e10 && g(v(e10), (e11) => {
        try {
          tj(t10, e11);
        } catch (t11) {
        }
      }), 1 === tX(t10) && ni(t10, false);
    }, no = function(t10, e10, n3) {
      if (!n3) try {
        n3 = e10.getAttributeNode(t10);
      } catch (t11) {
        n3 = null;
      }
      if (T(o2.removed, { attribute: n3 || null, from: e10 }), n3) nn(e10, n3, t10);
      else try {
        e10.removeAttribute(t10);
      } catch (t11) {
      }
      if ("is" === t10) if (eE || e_) try {
        ne(e10);
      } catch (t11) {
      }
      else try {
        e10.setAttribute(t10, "");
      } catch (t11) {
      }
    }, ni = function(t10, e10) {
      let n3 = tq(t10);
      if (n3) for (let r3 = n3.length - 1; r3 >= 0; --r3) {
        let o3 = n3[r3], i2 = o3 && o3.name;
        "string" != typeof i2 || e10 && ea[e22(i2)] || nn(t10, o3, i2);
      }
    }, nl = function(t10, e10) {
      let n3 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], r3 = [t10];
      for (; r3.length > 0; ) {
        let t11 = r3.pop();
        if (false === e10(t11)) continue;
        if (n3 && 1 === tX(t11)) {
          let e11 = tG(t11);
          nD(e11) && r3.push(e11);
        }
        let o3 = tW(t11);
        if (o3) for (let t12 = o3.length - 1; t12 >= 0; --t12) r3.push(o3[t12]);
      }
    }, na = function(t10) {
      nl(t10, (t11) => {
        1 === tX(t11) && ni(t11, true);
      });
    }, nu = function(t10) {
      let e10 = [];
      return nl(t10, (t11) => {
        e10.push(t11);
      }, true), e10;
    }, nc = function(t10) {
      let e10 = null;
      return tP2 && g(t10, (t11) => {
        1 === tX(t11) && "selectedcontent" === e22(tV(t11)) && (e10 = e10 || new tP2(() => void 0)).observe(t11, { childList: true });
      }), e10;
    }, ns = function(t10) {
      g(t10.takeRecords(), (t11) => {
        g(t11.addedNodes, na), g(t11.removedNodes, na);
      }), t10.disconnect();
    }, nf = function(t10, e10) {
      let n3 = E();
      g(nu(t10), (t11) => {
        1 === tX(t11) && _(n3, t11);
      }), g(e10, (t11) => {
        1 !== tX(t11) || x(n3, t11) || ni(t11, true);
      });
    }, np = function(t10, e10) {
      let n3 = false;
      return g(o2.removed, (e11) => {
        e11.element && (n3 = n3 || e11.element === t10, na(e11.element));
      }), nf(t10, e10), n3;
    }, nm = function(t10, e10) {
      nr(t10), np(t10, e10);
    }, nd = function(t10, e10) {
      let n3 = eR, r3 = null, o3 = () => (r3 || (r3 = E(), g(e10, (t11) => {
        _(r3, t11);
      })), r3);
      for (let e11 = 0; ; e11++) {
        let r4 = nu(t10), i2 = [t10], l3 = false;
        if (g(r4, (t11) => {
          11 === tX(t11) ? T(i2, t11) : l3 || x(n3, t11) || (l3 = x(o3(), t11));
        }), !l3) return;
        if (e11 >= 8) throw G("the tree kept changing during in-place sanitization; refusing to return it");
        g(i2, (e12, n4) => {
          nh(e12, n4 > 0, t10, o3());
        });
      }
    }, nh = function(t10, e10, n3, r3) {
      let o3, i2 = nv(t10);
      for (; o3 = i2.nextNode(); ) !x(r3, o3) || x(eR, o3) || (e10 && nN(er.uponSanitizeShadowNode, o3, null), nG(o3, n3));
    }, ny = function(t10) {
      if (!eR) return;
      _(eR, t10);
      let e10 = D(eL, t10);
      if (void 0 !== e10) {
        if (e10 >= 8) throw G("the tree kept changing during in-place sanitization; refusing to return it");
        C(eL, t10, e10 + 1);
      }
    }, ng = function(t10) {
      eR && (O(eR, t10), void 0 === D(eL, t10) && C(eL, t10, 0));
    }, nb = function(t10, e10) {
      return !!eb && ("patchsrc" === t10 || "for" === t10 && "label" !== e10 && "output" !== e10);
    }, nA = function(t10) {
      eb && nl(t10, (t11) => {
        let e10 = tX(t11);
        if (7 === e10 || 8 === e10 && Y(tw, t11.data)) {
          try {
            tF(t11);
          } catch (t12) {
          }
          return false;
        }
        if (1 === e10) {
          let e11 = e22(tV(t11));
          try {
            t11.hasAttribute && t11.hasAttribute("patchsrc") && t11.removeAttribute("patchsrc"), t11.hasAttribute && t11.hasAttribute("for") && nb("for", e11) && t11.removeAttribute("for");
          } catch (t12) {
          }
        }
        return true;
      });
    }, nT = function(t10) {
      let n3 = null, r3 = null;
      if (ew) t10 = "<remove></remove>" + t10;
      else {
        let e10 = L(t10, tk);
        r3 = e10 && e10[0];
      }
      "application/xhtml+xml" === e0 && eY === eW && (t10 = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + t10 + "</body></html>");
      let o3 = e2 ? t5(t10) : t10;
      if (eY === eW) try {
        n3 = new $2().parseFromString(o3, e0);
      } catch (t11) {
      }
      if (!n3 || !n3.documentElement) {
        n3 = t4.createDocument(eY, "template", null);
        try {
          n3.documentElement.innerHTML = eG ? t0 : o3;
        } catch (t11) {
        }
      }
      let i2 = n3.body || n3.documentElement;
      return (t10 && r3 && i2.insertBefore(l2.createTextNode(r3), i2.childNodes[0] || null), eY === eW) ? ee.call(n3, eA ? "html" : "body")[0] : eA ? n3.documentElement : i2;
    }, nv = function(t10) {
      let e10 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], n3 = tZ ? tZ(t10) : t10.ownerDocument;
      return t7.call(n3 || t10, t10, (e10 ? 0 : W2.SHOW_ELEMENT) | W2.SHOW_COMMENT | W2.SHOW_TEXT | W2.SHOW_PROCESSING_INSTRUCTION | W2.SHOW_CDATA_SECTION, null);
    }, nS = function(t10) {
      return t10 = I(t10, tc, " "), t10 = I(t10, ts, " "), t10 = I(t10, tf, " ");
    }, nw = function(t10) {
      var e10;
      nx(t10);
      let n3 = null == (e10 = t10.querySelectorAll) ? void 0 : e10.call(t10, "template");
      n3 && g(n3, (t11) => {
        nD(t11.content) && nw(t11.content);
      });
    }, nE = K({}, ["caption", "colgroup", "col", "thead", "tbody", "tfoot", "tr", "td", "th", "style", "script", "template"]), n_ = function(t10) {
      var e10;
      if ("application/xhtml+xml" === e0) return;
      let n3 = null == (e10 = t10.querySelectorAll) ? void 0 : e10.call(t10, "table,tbody,thead,tfoot,tr,colgroup");
      n3 && 0 !== n3.length && g(n3, (e11) => {
        g(v(tW(e11)), (n4) => {
          let r3 = tX(n4);
          if (!(3 === r3 ? Y(tm, n4.data) : 1 === r3 && !nE[N(tV(n4))])) return;
          let o3 = e11;
          for (; o3 && "table" !== N(tV(o3)); ) o3 = o3 === t10 ? null : tY(o3);
          let i2 = o3 && o3 !== t10 ? tY(o3) : null;
          if (i2) try {
            i2.insertBefore(n4, o3);
          } catch (t11) {
          }
        });
      });
    }, nx = function(t10) {
      n_(t10), t10.normalize();
      let e10 = nv(t10, true), n3 = null, r3 = e10.nextNode();
      for (; r3; ) {
        let t11 = r3.data;
        if (Y(td, t11) && (t11 = I(t11, td, ""), r3.data = t11), Y(tp, t11) && (t11 = nS(t11), r3.data = t11), t11 && 3 === tX(r3)) {
          if (n3) {
            let e11 = n3.data;
            Y(tp, e11[e11.length - 1] + t11[0]) && (n3.data = nS(e11 + t11[0]));
          }
          n3 = r3;
        }
        r3 = e10.nextNode();
      }
    }, nO = function(t10) {
      let e10 = tK ? tK(t10) : null;
      return "string" == typeof e10 && "form" === e22(e10) && ("string" != typeof t10.nodeName || "string" != typeof t10.textContent || "function" != typeof t10.removeChild || t10.attributes !== tq(t10) || "function" != typeof t10.removeAttribute || "function" != typeof t10.removeAttributeNode || "function" != typeof t10.getAttributeNode || "function" != typeof t10.setAttribute || "string" != typeof t10.namespaceURI || "function" != typeof t10.insertBefore || "function" != typeof t10.hasChildNodes || t10.nodeType !== t$(t10) || t10.childNodes !== tW(t10));
    }, nk = function(t10) {
      if (!t$ || "object" != typeof t10 || null === t10) return null;
      try {
        let e10 = t$(t10);
        return "number" == typeof e10 ? e10 : null;
      } catch (t11) {
        return null;
      }
    }, nD = function(t10) {
      return 11 === nk(t10);
    }, nC = function(t10) {
      return null !== nk(t10);
    };
    function nN(t10, e10, n3) {
      0 !== t10.length && g(t10, (t11) => {
        t11.call(o2, e10, n3, e6);
      });
    }
    let nR = function(t10, e10) {
      let n3 = !!tN[e10], r3 = !!tD[e10];
      return (!!n3 || !!r3 || !!tC[e10]) && tQ(t10) === eW && (n3 ? t10.hasChildNodes() : !!nC(t10.firstElementChild) || r3 && "string" == typeof t10.textContent && Y(tS, t10.textContent));
    }, nL = function(t10, e10) {
      if (t10 instanceof RegExp) return Y(t10, e10);
      if (t10 instanceof Function) {
        for (var n3 = arguments.length, r3 = Array(n3 > 2 ? n3 - 2 : 0), o3 = 2; o3 < n3; o3++) r3[o3 - 2] = arguments[o3];
        return !!t10(e10, ...r3);
      }
      return false;
    }, nI = function(t10, e10, n3) {
      if (!es[e10] && nj(e10) && nL(ec.tagNameCheck, e10)) return false;
      if (eC && !eM[e10] && !eM[N(e10)]) {
        let e11 = tY(t10), r3 = tW(t10);
        if (r3 && e11 && t10 !== n3) {
          let n4 = r3.length;
          for (let o3 = n4 - 1; o3 >= 0; --o3) e11.insertBefore(r3[o3], tH(t10));
        }
      }
      return ne(t10), true;
    }, nM = function(t10, e10, n3, r3) {
      return 0 === t10.length ? e10 : e10 === n3 || e10 === r3 ? X(e10) : e10;
    }, nP = function(t10, e10) {
      return t10 !== e10 && null === tY(t10) && (eN && na(t10), ng(t10), true);
    }, nz = function(t10, e10) {
      if (ny(t10), nN(er.beforeSanitizeElements, t10, null), nP(t10, e10)) return true;
      if (nO(t10)) return ne(t10), true;
      let n3 = e22(tV(t10)), r3 = tX(t10);
      if (ei = nM(er.uponSanitizeElement, ei, el, ev), nN(er.uponSanitizeElement, t10, { tagName: n3, allowedTags: ei }), nP(t10, e10)) return true;
      if (eb && 1 === r3 && ("body" !== n3 || tY(t10) !== e10) && t10.hasChildNodes() && !nC(t10.firstElementChild) && Y(tS, t10.textContent) && Y(tS, t10.innerHTML) || eb && 1 === r3 && nR(t10, n3) || 7 === r3 || eb && 8 === r3 && Y(tE, t10.data)) return ne(t10), true;
      if ((es[n3] || !(ep.tagCheck instanceof Function && ep.tagCheck(n3)) && !ei[n3]) && nI(t10, n3, e10)) return true;
      if (1 === r3 && !nt(t10) || ("noscript" === n3 || "noembed" === n3 || "noframes" === n3) && Y(t_, t10.innerHTML)) return ne(t10), true;
      if (eg && 3 === r3) {
        let e11 = t10.textContent, n4 = nS(e11);
        e11 !== n4 && (T(o2.removed, { element: t10.cloneNode() }), t10.textContent = n4);
      }
      return nN(er.afterSanitizeElements, t10, null), nP(t10, e10);
    }, nU = function(t10, e10, n3) {
      if (ef[e10] || nb(e10, t10) || eO && ("id" === e10 || "name" === e10) && (n3 in l2 || n3 in e3)) return false;
      let r3 = ea[e10] || ep.attributeCheck instanceof Function && ep.attributeCheck(e10, t10);
      if (ed && Y(th, e10) || em && Y(ty, e10)) return true;
      if (!r3) return nj(t10) && nL(ec.tagNameCheck, t10) && nL(ec.attributeNameCheck, e10, t10) || "is" === e10 && ec.allowCustomizedBuiltInElements && nL(ec.tagNameCheck, n3);
      if (eF[e10]) return true;
      let o3 = I(n3, tA, "");
      return !(!Y(eo, o3) && ("src" !== e10 && "xlink:href" !== e10 && "href" !== e10 || "script" === t10 || 0 !== M(n3, "data:") || !ez[t10]) && (!eh || Y(tb, o3))) || !n3;
    }, nF = K({}, ["annotation-xml", "color-profile", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "missing-glyph"]), nj = function(t10) {
      return !nF[N(t10)] && Y(tv, t10);
    }, nB = function(t10, n3, r3, o3) {
      if (e2 && "object" == typeof tz && "function" == typeof tz.getAttributeType && !r3) switch (tz.getAttributeType(t10, n3)) {
        case "TrustedHTML":
          return t5(o3);
        case "TrustedScriptURL":
          return t8(o3);
      }
      return o3;
    }, nH = function(t10, e10, n3, r3) {
      try {
        if (n3 ? t10.setAttributeNS(n3, e10, r3) : t10.setAttribute(e10, r3), nO(t10)) return ne(t10), false;
        return true;
      } catch (n4) {
        return no(e10, t10), false;
      }
    }, nW = function(t10, e10) {
      return !!(eb && Y(tO, e10)) || "attributename" === N(t10) && -1 !== M(e10, "href");
    }, nY = function(t10, e10) {
      if (nN(er.beforeSanitizeAttributes, t10, null), nP(t10, e10)) return;
      let n3 = 1 === tX(t10) ? tq(t10) : null;
      if (!n3 || nO(t10)) return;
      let r3 = { attrName: "", attrValue: "", keepAttr: true, allowedAttributes: ea = nM(er.uponSanitizeAttribute, ea, eu, eS), forceKeepAttr: void 0 }, i2 = n3.length, l3 = e22(tV(t10));
      for (; i2--; ) {
        let e11 = n3[i2];
        if (!e11) continue;
        let a3 = e11.name, u3 = e11.namespaceURI, c2 = e11.value, s2 = e22(a3), f2 = "value" === a3 ? c2 : P(c2), p2 = false;
        if (r3.attrName = s2, r3.attrValue = f2, r3.keepAttr = true, r3.forceKeepAttr = void 0, nN(er.uponSanitizeAttribute, t10, r3), f2 = r3.attrValue, ek && ("id" === s2 || "name" === s2) && 0 !== M(f2, eD) && (no(a3, t10, e11), f2 = eD + f2, p2 = true), nW(a3, f2)) {
          no(a3, t10, e11);
          continue;
        }
        if (!r3.forceKeepAttr) {
          if (!r3.keepAttr || !ey && Y(tx, f2) || (eg && (f2 = nS(f2)), !nU(l3, s2, f2))) {
            no(a3, t10, e11);
            continue;
          }
          (f2 = nB(l3, s2, u3, f2)) !== c2 && nH(t10, a3, u3, f2) && p2 && A(o2.removed);
        }
      }
      nN(er.afterSanitizeAttributes, t10, null), nP(t10, e10);
    }, nG = function(t10, e10) {
      nz(t10, e10), nY(t10, e10), nD(t10.content) && nq(t10.content);
    }, nq = function(t10) {
      let e10 = null, n3 = nv(t10);
      for (nN(er.beforeSanitizeShadowDOM, t10, null); e10 = n3.nextNode(); ) if (nN(er.uponSanitizeShadowNode, e10, null), nG(e10, t10), 1 === tX(e10)) {
        let t11 = tG(e10);
        nD(t11) && (n$(t11), nq(t11));
      }
      eg && nx(t10), nN(er.afterSanitizeShadowDOM, t10, null);
    }, n$ = function(t10) {
      let e10 = [{ node: t10, shadow: null }];
      for (; e10.length > 0; ) {
        let t11 = e10.pop();
        if (t11.shadow) {
          nq(t11.shadow);
          continue;
        }
        let n3 = t11.node, r3 = 1 === tX(n3), o3 = tW(n3);
        if (o3) for (let t12 = o3.length - 1; t12 >= 0; --t12) e10.push({ node: o3[t12], shadow: null });
        if (r3) {
          let t12 = tK ? tK(n3) : null;
          if ("string" == typeof t12 && "template" === e22(t12)) {
            let t13 = n3.content;
            nD(t13) && e10.push({ node: t13, shadow: null });
          }
        }
        if (r3) {
          let t12 = tG(n3);
          nD(t12) && e10.push({ node: null, shadow: t12 }, { node: t12, shadow: null });
        }
      }
    }, nK = function(t10) {
      let e10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n3 = null, r3 = null, i2 = null, l3 = null;
      if ((eG = !t10) && (t10 = "<!-->"), "string" != typeof t10 && !nC(t10) && "string" != typeof (t10 = (function(t11) {
        switch (typeof t11) {
          case "string":
            return t11;
          case "number":
            return z(t11);
          case "boolean":
            return U(t11);
          case "bigint":
            return F ? F(t11) : "0";
          case "symbol":
            return j ? j(t11) : "Symbol()";
          case "undefined":
          default:
            return H(t11);
          case "function":
          case "object": {
            if (null === t11) return H(t11);
            let e11 = V(t11, "toString");
            if ("function" == typeof e11) {
              let n4 = e11(t11);
              return "string" == typeof n4 ? n4 : H(n4);
            }
            return H(t11);
          }
        }
      })(t10))) throw G("dirty is not a string, aborting");
      if (!o2.isSupported) return t10;
      eT ? (ei = ev, ea = eS) : e9(e10), e5 = e6, o2.removed = [];
      let u3 = eN && "string" != typeof t10 && nC(t10), c2 = [], s2 = eR, f2 = eL;
      if (u3) {
        nA(t10), c2 = nu(t10);
        let e11 = tV(t10);
        if ("string" == typeof e11) {
          let n4 = e22(e11);
          if (!ei[n4] || es[n4]) throw nm(t10, c2), G("root node is forbidden and cannot be sanitized in-place");
        }
        if (nO(t10)) throw nm(t10, c2), G("root node is clobbered and cannot be sanitized in-place");
        eR = E(), eL = k();
      } else if (nC(t10)) {
        let e11 = (n3 = nT("<!---->")).ownerDocument, o3 = 1 === (r3 = e11.importNode(t10, true)).nodeType && tQ(r3) === eW;
        o3 && e11.body && "BODY" === r3.nodeName ? (e11.documentElement.replaceChild(r3, e11.body), n3 = r3) : o3 && "HTML" === r3.nodeName ? (e11.replaceChild(r3, e11.documentElement), n3 = r3) : n3.appendChild(r3), n$(n3);
      } else {
        if (!eE && !eg && !eA && -1 === t10.indexOf("<")) return t3(t10);
        if (!(n3 = nT(t10))) return eE ? null : ex ? t0 : "";
      }
      n3 && ew && ne(n3.firstChild);
      let p2 = u3 ? t10 : n3, m2 = null;
      try {
        u3 && (m2 = nc(c2), n$(t10));
        let e11 = nv(p2);
        for (; i2 = e11.nextNode(); ) nG(i2, p2);
        u3 && nd(t10, c2);
      } catch (e11) {
        throw u3 && nm(t10, c2), e11;
      } finally {
        m2 && ns(m2), eR = s2, eL = f2;
      }
      if (u3) {
        if (np(t10, c2)) throw G("a node selected for removal could not be safely returned; refusing to sanitize in place");
        return eg && nw(t10), t10;
      }
      if (eE) {
        if (eg && nw(n3), e_) for (l3 = et.call(n3.ownerDocument); n3.firstChild; ) l3.appendChild(n3.firstChild);
        else l3 = n3;
        return (ea.shadowroot || ea.shadowrootmode) && (l3 = en.call(a2, l3, true)), l3;
      }
      eg && nx(n3);
      let d3 = eA ? n3.outerHTML : n3.innerHTML;
      return eA && ei["!doctype"] && n3.ownerDocument && n3.ownerDocument.doctype && n3.ownerDocument.doctype.name && Y(tT, n3.ownerDocument.doctype.name) && (d3 = "<!DOCTYPE " + n3.ownerDocument.doctype.name + ">\n" + d3), t3(d3);
    };
    return o2.sanitize = function(t10) {
      let e10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n3 = e5, r3 = ei, i2 = ea, l3 = o2.removed;
      e5 = null;
      try {
        return nK(t10, e10);
      } finally {
        e5 = n3, n3 && (eT || e9(n3), ei = r3, ea = i2, o2.removed = l3);
      }
    }, o2.setConfig = function() {
      let t10 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      e9(t10), eT = true, ev = ei, eS = ea;
    }, o2.clearConfig = function() {
      e6 = null, eT = false, ev = null, eS = null, e2 = n2, t0 = "";
    }, o2.isValidAttribute = function(t10, e10, n3) {
      e6 || e9({});
      let r3 = e22(t10), o3 = e22(e10);
      return !("string" == typeof n3 && (nW(e10, n3) || !ey && Y(tx, n3))) && nU(r3, o3, n3);
    }, o2.addHook = function(t10, e10) {
      "function" != typeof e10 || B(er, t10) && T(er[t10], e10);
    }, o2.removeHook = function(t10, e10) {
      if (B(er, t10)) {
        if (void 0 !== e10) {
          let n3 = b(er[t10], e10);
          return -1 === n3 ? void 0 : S(er[t10], n3, 1)[0];
        }
        return A(er[t10]);
      }
    }, o2.removeHooks = function(t10) {
      B(er, t10) && (er[t10] = []);
    }, o2.removeAllHooks = function() {
      er = tL();
    }, o2;
  })()(e);
  t.s(["f", 0, tP], 47621);
}]);
