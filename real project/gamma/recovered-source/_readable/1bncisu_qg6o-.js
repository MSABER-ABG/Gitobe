;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "4b1018d7-4017-1ca4-dc29-22dfcc4d8867");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 503896, (e) => {
  "use strict";
  let t, r, n, i, s, o, a, l, c;
  var u, d, h, p, f, m, y, g, v, S = e.i(410544), w = e.i(878174), _ = e.i(914046), b = e.i(899619), k = e.i(226029), E = e.i(182021), M = e.i(131713), I = e.i(275885), C = e.i(460077), R = e.i(387395), x = e.i(451048), T = e.i(893859), D = e.i(540735), O = e.i(758893);
  function A(e10) {
    return "/" === e10[e10.length - 1] ? e10.slice(0, -1) : e10;
  }
  var N = e.i(399677), L = e.i(357082), P = e.i(929203), F = e.i(440616), B = e.i(170887), U = e.i(275287), z = e.i(958927), W = e.i(53052), j = e.i(200928), $ = e.i(184165), H = e.i(384219), q = e.i(814193), V = e.i(372386), K = e.i(225472), J = e.i(872336);
  let G = S.f, Y = "sentryReplaySession", X = "Unable to send Replay";
  var Q = Object.defineProperty, Z = (e10, t10, r10) => {
    let n2;
    return (n2 = "symbol" != typeof t10 ? t10 + "" : t10) in e10 ? Q(e10, n2, { enumerable: true, configurable: true, writable: true, value: r10 }) : e10[n2] = r10;
  }, ee = ((u = ee || {})[u.Document = 0] = "Document", u[u.DocumentType = 1] = "DocumentType", u[u.Element = 2] = "Element", u[u.Text = 3] = "Text", u[u.CDATA = 4] = "CDATA", u[u.Comment = 5] = "Comment", u);
  function et(e10) {
    return e10.nodeType === e10.ELEMENT_NODE;
  }
  function er(e10) {
    let t10 = e10?.host;
    return t10?.shadowRoot === e10;
  }
  function en(e10) {
    return "[object ShadowRoot]" === Object.prototype.toString.call(e10);
  }
  function ei(e10) {
    try {
      var t10;
      let r10 = e10.rules || e10.cssRules;
      return r10 ? ((t10 = Array.from(r10, es).join("")).includes(" background-clip: text;") && !t10.includes(" -webkit-background-clip: text;") && (t10 = t10.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), t10) : null;
    } catch (e11) {
      return null;
    }
  }
  function es(e10) {
    let t10;
    if ("styleSheet" in e10) try {
      t10 = ei(e10.styleSheet) || (function(e11) {
        let { cssText: t11 } = e11;
        if (t11.split('"').length < 3) return t11;
        let r10 = ["@import", `url(${JSON.stringify(e11.href)})`];
        return "" === e11.layerName ? r10.push("layer") : e11.layerName && r10.push(`layer(${e11.layerName})`), e11.supportsText && r10.push(`supports(${e11.supportsText})`), e11.media.length && r10.push(e11.media.mediaText), r10.join(" ") + ";";
      })(e10);
    } catch (e11) {
    }
    else if ("selectorText" in e10) {
      let t11 = e10.cssText, r10 = e10.selectorText.includes(":"), n2 = "string" == typeof e10.style.all && e10.style.all;
      if (n2 && (t11 = (function(e11) {
        let t12 = "";
        for (let r11 = 0; r11 < e11.style.length; r11++) {
          let n3 = e11.style, i2 = n3[r11], s2 = n3.getPropertyPriority(i2);
          t12 += `${i2}:${n3.getPropertyValue(i2)}${s2 ? " !important" : ""};`;
        }
        return `${e11.selectorText} { ${t12} }`;
      })(e10)), r10 && (t11 = t11.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")), r10 || n2) return t11;
    }
    return t10 || e10.cssText;
  }
  class eo {
    constructor() {
      Z(this, "idNodeMap", /* @__PURE__ */ new Map()), Z(this, "nodeMetaMap", /* @__PURE__ */ new WeakMap());
    }
    getId(e10) {
      return e10 ? this.getMeta(e10)?.id ?? -1 : -1;
    }
    getNode(e10) {
      return this.idNodeMap.get(e10) || null;
    }
    getIds() {
      return Array.from(this.idNodeMap.keys());
    }
    getMeta(e10) {
      return this.nodeMetaMap.get(e10) || null;
    }
    removeNodeFromMap(e10) {
      let t10 = this.getId(e10);
      this.idNodeMap.delete(t10), e10.childNodes && e10.childNodes.forEach((e11) => this.removeNodeFromMap(e11)), et(e10) && e10.shadowRoot && this.removeNodeFromMap(e10.shadowRoot);
    }
    has(e10) {
      return this.idNodeMap.has(e10);
    }
    hasNode(e10) {
      return this.nodeMetaMap.has(e10);
    }
    add(e10, t10) {
      let r10 = t10.id;
      this.idNodeMap.set(r10, e10), this.nodeMetaMap.set(e10, t10);
    }
    replace(e10, t10) {
      let r10 = this.getNode(e10);
      if (r10) {
        let e11 = this.nodeMetaMap.get(r10);
        e11 && this.nodeMetaMap.set(t10, e11);
      }
      this.idNodeMap.set(e10, t10);
    }
    reset() {
      this.idNodeMap = /* @__PURE__ */ new Map(), this.nodeMetaMap = /* @__PURE__ */ new WeakMap();
    }
  }
  function ea({ maskInputOptions: e10, tagName: t10, type: r10 }) {
    return "OPTION" === t10 && (t10 = "SELECT"), !!(e10[t10.toLowerCase()] || r10 && e10[r10] || "password" === r10 || "INPUT" === t10 && !r10 && e10.text);
  }
  function el({ isMasked: e10, element: t10, value: r10, maskInputFn: n2 }) {
    let i2 = r10 || "";
    return e10 ? (n2 && (i2 = n2(i2, t10)), "*".repeat(i2.length)) : i2;
  }
  function ec(e10) {
    return e10.toLowerCase();
  }
  function eu(e10) {
    return e10.toUpperCase();
  }
  let ed = "__rrweb_original__";
  function eh(e10) {
    let t10 = e10.type;
    return e10.hasAttribute("data-rr-is-password") ? "password" : t10 ? ec(t10) : null;
  }
  function ep(e10, t10, r10) {
    return "INPUT" === t10 && ("radio" === r10 || "checkbox" === r10) ? e10.getAttribute("value") || "" : e10.value;
  }
  function ef(e10, t10) {
    let r10;
    try {
      r10 = new URL(e10, t10 ?? window.location.href);
    } catch (e11) {
      return null;
    }
    let n2 = r10.pathname.match(/\.([0-9a-z]+)(?:$)/i);
    return n2?.[1] ?? null;
  }
  let em = {};
  function ey(e10) {
    let t10 = em[e10];
    if (t10) return t10;
    let r10 = window[e10].bind(window), n2 = r10, i2 = window.document;
    if (i2 && "function" == typeof i2.createElement) try {
      let t11 = i2.createElement("iframe");
      t11.hidden = true, i2.head.appendChild(t11);
      let s2 = t11.contentWindow;
      if (s2 && s2[e10]) {
        let t12 = s2[e10].bind(window);
        n2 = (...n3) => {
          try {
            return t12(...n3);
          } catch {
            return em[e10] = r10, r10(...n3);
          }
        };
      }
      i2.head.removeChild(t11);
    } catch (e11) {
    }
    return em[e10] = n2;
  }
  function eg(...e10) {
    return ey("setTimeout")(...e10);
  }
  function ev(...e10) {
    return ey("clearTimeout")(...e10);
  }
  function eS(e10) {
    try {
      return e10.contentDocument;
    } catch {
    }
  }
  let ew = 1, e_ = RegExp("[^a-z0-9-_:]");
  function eb() {
    return ew++;
  }
  let ek = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm, eE = /^(?:[a-z+]+:)?\/\//i, eM = /^www\..*/i, eI = /^(data:)([^,]*),(.*)/i;
  function eC(e10, t10) {
    return (e10 || "").replace(ek, (e11, r10, n2, i2, s2, o2) => {
      let a2 = n2 || s2 || o2, l2 = r10 || i2 || "";
      if (!a2) return e11;
      if (eE.test(a2) || eM.test(a2) || eI.test(a2)) return `url(${l2}${a2}${l2})`;
      if ("/" === a2[0]) return `url(${l2}${(t10.indexOf("//") > -1 ? t10.split("/").slice(0, 3).join("/") : t10.split("/")[0]).split("?")[0] + a2}${l2})`;
      let c2 = t10.split("/"), u2 = a2.split("/");
      for (let e12 of (c2.pop(), u2)) if ("." === e12) continue;
      else ".." === e12 ? c2.pop() : c2.push(e12);
      return `url(${l2}${c2.join("/")}${l2})`;
    });
  }
  let eR = /^[^ \t\n\r\u000c]+/, ex = /^[, \t\n\r\u000c]+/, eT = /* @__PURE__ */ new WeakMap();
  function eD(e10, t10) {
    return t10 && "" !== t10.trim() ? eO(e10, t10) : t10;
  }
  function eO(e10, t10) {
    let r10 = eT.get(e10);
    if (r10 || (r10 = e10.createElement("a"), eT.set(e10, r10)), t10) {
      if (t10.startsWith("blob:") || t10.startsWith("data:")) return t10;
    } else t10 = "";
    return r10.setAttribute("href", t10), r10.href;
  }
  function eA(e10, t10, r10, n2, i2, s2, o2) {
    if (!n2) return n2;
    if ("src" === r10 || "href" === r10 && ("use" !== t10 || "#" !== n2[0]) || "xlink:href" === r10 && "#" !== n2[0]) return eD(e10, n2);
    if ("background" === r10 && ("table" === t10 || "td" === t10 || "th" === t10)) return eD(e10, n2);
    if ("srcset" === r10) return (function(e11, t11) {
      if ("" === t11.trim()) return t11;
      let r11 = 0;
      function n3(e12) {
        let n4, i4 = e12.exec(t11.substring(r11));
        return i4 ? (n4 = i4[0], r11 += n4.length, n4) : "";
      }
      let i3 = [];
      for (; n3(ex), !(r11 >= t11.length); ) {
        let s3 = n3(eR);
        if ("," === s3.slice(-1)) s3 = eD(e11, s3.substring(0, s3.length - 1)), i3.push(s3);
        else {
          let n4 = "";
          s3 = eD(e11, s3);
          let o3 = false;
          for (; ; ) {
            let e12 = t11.charAt(r11);
            if ("" === e12) {
              i3.push((s3 + n4).trim());
              break;
            }
            if (o3) ")" === e12 && (o3 = false);
            else if ("," === e12) {
              r11 += 1, i3.push((s3 + n4).trim());
              break;
            } else "(" === e12 && (o3 = true);
            n4 += e12, r11 += 1;
          }
        }
      }
      return i3.join(", ");
    })(e10, n2);
    if ("style" === r10) {
      let t11 = eC(n2, eO(e10));
      return o2 && o2.size > 0 && (t11 = (function(e11, t12) {
        if (!e11 || 0 === t12.size) return e11;
        try {
          let r11 = e11.split(";"), n3 = [];
          for (let e12 of r11) {
            if (!(e12 = e12.trim())) continue;
            let r12 = e12.indexOf(":");
            if (-1 === r12) {
              n3.push(e12);
              continue;
            }
            let i3 = e12.slice(0, r12).trim();
            t12.has(i3) || n3.push(e12);
          }
          return n3.join("; ") + (n3.length > 0 && e11.endsWith(";") ? ";" : "");
        } catch (t13) {
          return console.warn("Error filtering CSS properties:", t13), e11;
        }
      })(t11, o2)), t11;
    } else if ("object" === t10 && "data" === r10) return eD(e10, n2);
    return "function" == typeof s2 ? s2(r10, n2, i2) : n2;
  }
  function eN(e10, t10, r10) {
    return ("video" === e10 || "audio" === e10) && "autoplay" === t10;
  }
  function eL(e10, t10, r10 = 1 / 0, n2 = 0) {
    return e10 ? er(e10) ? eL(e10.host, t10, r10, n2 + 1) : e10.nodeType !== e10.ELEMENT_NODE || n2 > r10 ? -1 : t10(e10) ? n2 : eL(e10.parentNode, t10, r10, n2 + 1) : -1;
  }
  function eP(e10, t10) {
    return (r10) => {
      if (null === r10) return false;
      try {
        if (e10) {
          if ("string" == typeof e10) {
            if (r10.matches(`.${e10}`)) return true;
          } else if ((function(e11, t11) {
            for (let r11 = e11.classList.length; r11--; ) {
              let n2 = e11.classList[r11];
              if (t11.test(n2)) return true;
            }
            return false;
          })(r10, e10)) return true;
        }
        if (t10 && r10.matches(t10)) return true;
        return false;
      } catch {
        return false;
      }
    };
  }
  function eF(e10, t10, r10, n2, i2, s2) {
    try {
      let o2 = e10.nodeType === e10.ELEMENT_NODE ? e10 : e10.parentElement;
      if (null === o2) return false;
      if ("INPUT" === o2.tagName) {
        let e11 = o2.getAttribute("autocomplete");
        if (["current-password", "new-password", "cc-number", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-csc"].includes(e11)) return true;
      }
      let a2 = -1, l2 = -1;
      if (s2) {
        if ((l2 = eL(o2, eP(n2, i2))) < 0) return true;
        a2 = eL(o2, eP(t10, r10), l2 >= 0 ? l2 : 1 / 0);
      } else {
        if ((a2 = eL(o2, eP(t10, r10))) < 0) return false;
        l2 = eL(o2, eP(n2, i2), a2 >= 0 ? a2 : 1 / 0);
      }
      return a2 >= 0 ? !(l2 >= 0) || a2 <= l2 : !(l2 >= 0) && !!s2;
    } catch (e11) {
    }
    return !!s2;
  }
  function eB(e10) {
    return null == e10 ? "" : e10.toLowerCase();
  }
  function eU(e10, n2) {
    let i2, { doc: s2, mirror: o2, blockClass: a2, blockSelector: l2, unblockSelector: c2, maskAllText: u2, maskTextClass: d2, unmaskTextClass: h2, maskTextSelector: p2, unmaskTextSelector: f2, skipChild: m2 = false, inlineStylesheet: y2 = true, maskInputOptions: g2 = {}, maskAttributeFn: v2, maskTextFn: S2, maskInputFn: w2, slimDOMOptions: _2, dataURLOptions: b2 = {}, inlineImages: k2 = false, recordCanvas: E2 = false, onSerialize: M2, onIframeLoad: I2, iframeLoadTimeout: C2 = 5e3, onBlockedImageLoad: R2, onStylesheetLoad: x2, stylesheetLoadTimeout: T2 = 5e3, keepIframeSrcFn: D2 = () => false, newlyAddedElement: O2 = false, ignoreCSSAttributes: A2 } = n2, { preserveWhiteSpace: N2 = true } = n2, L2 = (function(e11, n3) {
      let { doc: i3, mirror: s3, blockClass: o3, blockSelector: a3, unblockSelector: l3, maskAllText: c3, maskAttributeFn: u3, maskTextClass: d3, unmaskTextClass: h3, maskTextSelector: p3, unmaskTextSelector: f3, inlineStylesheet: m3, maskInputOptions: y3 = {}, maskTextFn: g3, maskInputFn: v3, dataURLOptions: S3 = {}, inlineImages: w3, recordCanvas: _3, keepIframeSrcFn: b3, newlyAddedElement: k3 = false, ignoreCSSAttributes: E3 } = n3, M3 = (function(e12, t10) {
        if (!t10.hasNode(e12)) return;
        let r10 = t10.getId(e12);
        return 1 === r10 ? void 0 : r10;
      })(i3, s3);
      switch (e11.nodeType) {
        case e11.DOCUMENT_NODE:
          if ("CSS1Compat" !== e11.compatMode) return { type: ee.Document, childNodes: [], compatMode: e11.compatMode };
          return { type: ee.Document, childNodes: [] };
        case e11.DOCUMENT_TYPE_NODE:
          return { type: ee.DocumentType, name: e11.name, publicId: e11.publicId, systemId: e11.systemId, rootId: M3 };
        case e11.ELEMENT_NODE:
          return (function(e12, n4) {
            let i4, { doc: s4, blockClass: o4, blockSelector: a4, unblockSelector: l4, inlineStylesheet: c4, maskInputOptions: u4 = {}, maskAttributeFn: d4, maskInputFn: h4, dataURLOptions: p4 = {}, inlineImages: f4, recordCanvas: m4, keepIframeSrcFn: y4, newlyAddedElement: g4 = false, rootId: v4, maskTextClass: S4, unmaskTextClass: w4, maskTextSelector: _4, unmaskTextSelector: b4, ignoreCSSAttributes: k4 } = n4, E4 = (function(e13, t10, r10, n5) {
              try {
                if (n5 && e13.matches(n5)) return false;
                if ("string" == typeof t10) {
                  if (e13.classList.contains(t10)) return true;
                } else for (let r11 = e13.classList.length; r11--; ) {
                  let n6 = e13.classList[r11];
                  if (t10.test(n6)) return true;
                }
                if (r10) return e13.matches(r10);
              } catch (e14) {
              }
              return false;
            })(e12, o4, a4, l4), M4 = (function(e13) {
              if (e13 instanceof HTMLFormElement) return "form";
              let t10 = ec(e13.tagName);
              return e_.test(t10) ? "div" : t10;
            })(e12), I3 = {}, C3 = e12.attributes.length;
            for (let t10 = 0; t10 < C3; t10++) {
              let r10 = e12.attributes[t10];
              r10.name && !eN(M4, r10.name, r10.value) && (I3[r10.name] = eA(s4, M4, ec(r10.name), r10.value, e12, d4, k4));
            }
            if ("link" === M4 && c4) {
              let t10 = Array.from(s4.styleSheets).find((t11) => t11.href === e12.href), r10 = null;
              t10 && (r10 = ei(t10)), r10 && (I3.rel = null, I3.href = null, I3.crossorigin = null, I3._cssText = eC(r10, t10.href));
            }
            if ("style" === M4 && e12.sheet && !(e12.innerText || e12.textContent || "").trim().length) {
              let t10 = ei(e12.sheet);
              t10 && (I3._cssText = eC(t10, eO(s4)));
            }
            if ("input" === M4 || "textarea" === M4 || "select" === M4 || "option" === M4) {
              let t10 = eh(e12), r10 = ep(e12, eu(M4), t10), n5 = e12.checked;
              if ("submit" !== t10 && "button" !== t10 && r10) {
                let n6 = eF(e12, S4, _4, w4, b4, ea({ type: t10, tagName: eu(M4), maskInputOptions: u4 }));
                I3.value = el({ isMasked: n6, element: e12, value: r10, maskInputFn: h4 });
              }
              n5 && (I3.checked = n5);
            }
            if ("option" === M4 && (e12.selected && !u4.select ? I3.selected = true : delete I3.selected), "canvas" === M4 && m4) {
              if ("2d" === e12.__context) !(function(e13) {
                let t10 = e13.getContext("2d");
                if (!t10) return true;
                for (let r10 = 0; r10 < e13.width; r10 += 50) for (let n5 = 0; n5 < e13.height; n5 += 50) {
                  let i5 = t10.getImageData;
                  if (new Uint32Array((ed in i5 ? i5[ed] : i5).call(t10, r10, n5, Math.min(50, e13.width - r10), Math.min(50, e13.height - n5)).data.buffer).some((e14) => 0 !== e14)) return false;
                }
                return true;
              })(e12) && (I3.rr_dataURL = e12.toDataURL(p4.type, p4.quality));
              else if (!("__context" in e12)) {
                let t10 = e12.toDataURL(p4.type, p4.quality), r10 = s4.createElement("canvas");
                r10.width = e12.width, r10.height = e12.height, t10 !== r10.toDataURL(p4.type, p4.quality) && (I3.rr_dataURL = t10);
              }
            }
            if ("img" === M4 && f4) {
              t || (r = (t = s4.createElement("canvas")).getContext("2d"));
              let n5 = e12.currentSrc || e12.getAttribute("src") || "<unknown-src>", i5 = e12.crossOrigin, o5 = () => {
                e12.removeEventListener("load", o5);
                try {
                  t.width = e12.naturalWidth, t.height = e12.naturalHeight, r.drawImage(e12, 0, 0), I3.rr_dataURL = t.toDataURL(p4.type, p4.quality);
                } catch (t10) {
                  if ("anonymous" !== e12.crossOrigin) {
                    e12.crossOrigin = "anonymous", e12.complete && 0 !== e12.naturalWidth ? o5() : e12.addEventListener("load", o5);
                    return;
                  }
                  console.warn(`Cannot inline img src=${n5}! Error: ${t10}`);
                }
                "anonymous" === e12.crossOrigin && (i5 ? I3.crossOrigin = i5 : e12.removeAttribute("crossorigin"));
              };
              e12.complete && 0 !== e12.naturalWidth ? o5() : e12.addEventListener("load", o5);
            }
            if (("audio" === M4 || "video" === M4) && (I3.rr_mediaState = e12.paused ? "paused" : "played", I3.rr_mediaCurrentTime = e12.currentTime), !g4 && (e12.scrollLeft && (I3.rr_scrollLeft = e12.scrollLeft), e12.scrollTop && (I3.rr_scrollTop = e12.scrollTop)), E4) {
              let { width: t10, height: r10 } = e12.getBoundingClientRect();
              I3 = { class: I3.class, rr_width: `${t10}px`, rr_height: `${r10}px` };
            }
            "iframe" !== M4 || y4(I3.src) || (E4 || eS(e12) || (I3.rr_src = I3.src), delete I3.src);
            try {
              customElements.get(M4) && (i4 = true);
            } catch (e13) {
            }
            return { type: ee.Element, tagName: M4, attributes: I3, childNodes: [], isSVG: !!("svg" === e12.tagName || e12.ownerSVGElement) || void 0, needBlock: E4, rootId: v4, isCustom: i4 };
          })(e11, { doc: i3, blockClass: o3, blockSelector: a3, unblockSelector: l3, inlineStylesheet: m3, maskAttributeFn: u3, maskInputOptions: y3, maskInputFn: v3, dataURLOptions: S3, inlineImages: w3, recordCanvas: _3, keepIframeSrcFn: b3, newlyAddedElement: k3, rootId: M3, maskTextClass: d3, unmaskTextClass: h3, maskTextSelector: p3, unmaskTextSelector: f3, ignoreCSSAttributes: E3 });
        case e11.TEXT_NODE:
          return (function(e12, t10) {
            let { maskAllText: r10, maskTextClass: n4, unmaskTextClass: i4, maskTextSelector: s4, unmaskTextSelector: o4, maskTextFn: a4, maskInputOptions: l4, maskInputFn: c4, rootId: u4 } = t10, d4 = e12.parentNode && e12.parentNode.tagName, h4 = e12.textContent, p4 = "STYLE" === d4 || void 0, f4 = "SCRIPT" === d4 || void 0, m4 = "TEXTAREA" === d4 || void 0;
            if (p4 && h4) {
              try {
                e12.nextSibling || e12.previousSibling || e12.parentNode.sheet?.cssRules && (h4 = ei(e12.parentNode.sheet));
              } catch (t11) {
                console.warn(`Cannot get CSS styles from text's parentNode. Error: ${t11}`, e12);
              }
              h4 = eC(h4, eO(t10.doc));
            }
            f4 && (h4 = "SCRIPT_PLACEHOLDER");
            let y4 = eF(e12, n4, s4, i4, o4, r10);
            return p4 || f4 || m4 || !h4 || !y4 || (h4 = a4 ? a4(h4, e12.parentElement) : h4.replace(/[\S]/g, "*")), m4 && h4 && (l4.textarea || y4) && (h4 = c4 ? c4(h4, e12.parentNode) : h4.replace(/[\S]/g, "*")), "OPTION" === d4 && h4 && (h4 = el({ isMasked: eF(e12, n4, s4, i4, o4, ea({ type: null, tagName: d4, maskInputOptions: l4 })), element: e12, value: h4, maskInputFn: c4 })), { type: ee.Text, textContent: h4 || "", isStyle: p4, rootId: u4 };
          })(e11, { doc: i3, maskAllText: c3, maskTextClass: d3, unmaskTextClass: h3, maskTextSelector: p3, unmaskTextSelector: f3, maskTextFn: g3, maskInputOptions: y3, maskInputFn: v3, rootId: M3 });
        case e11.CDATA_SECTION_NODE:
          return { type: ee.CDATA, textContent: "", rootId: M3 };
        case e11.COMMENT_NODE:
          return { type: ee.Comment, textContent: e11.textContent || "", rootId: M3 };
        default:
          return false;
      }
    })(e10, { doc: s2, mirror: o2, blockClass: a2, blockSelector: l2, maskAllText: u2, unblockSelector: c2, maskTextClass: d2, unmaskTextClass: h2, maskTextSelector: p2, unmaskTextSelector: f2, inlineStylesheet: y2, maskInputOptions: g2, maskAttributeFn: v2, maskTextFn: S2, maskInputFn: w2, dataURLOptions: b2, inlineImages: k2, recordCanvas: E2, keepIframeSrcFn: D2, newlyAddedElement: O2, ignoreCSSAttributes: A2 });
    if (!L2) return console.warn(e10, "not serialized"), null;
    i2 = o2.hasNode(e10) ? o2.getId(e10) : !(function(e11, t10) {
      if (t10.comment && e11.type === ee.Comment) return true;
      if (e11.type === ee.Element) {
        if (t10.script && ("script" === e11.tagName || "link" === e11.tagName && ("preload" === e11.attributes.rel || "modulepreload" === e11.attributes.rel) || "link" === e11.tagName && "prefetch" === e11.attributes.rel && "string" == typeof e11.attributes.href && "js" === ef(e11.attributes.href))) return true;
        else if (t10.headFavicon && ("link" === e11.tagName && "shortcut icon" === e11.attributes.rel || "meta" === e11.tagName && (eB(e11.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === eB(e11.attributes.name) || "icon" === eB(e11.attributes.rel) || "apple-touch-icon" === eB(e11.attributes.rel) || "shortcut icon" === eB(e11.attributes.rel)))) return true;
        else if ("meta" === e11.tagName) {
          if (t10.headMetaDescKeywords && eB(e11.attributes.name).match(/^description|keywords$/)) return true;
          else if (t10.headMetaSocial && (eB(e11.attributes.property).match(/^(og|twitter|fb):/) || eB(e11.attributes.name).match(/^(og|twitter):/) || "pinterest" === eB(e11.attributes.name))) return true;
          else if (t10.headMetaRobots && ("robots" === eB(e11.attributes.name) || "googlebot" === eB(e11.attributes.name) || "bingbot" === eB(e11.attributes.name))) return true;
          else if (t10.headMetaHttpEquiv && void 0 !== e11.attributes["http-equiv"]) return true;
          else if (t10.headMetaAuthorship && ("author" === eB(e11.attributes.name) || "generator" === eB(e11.attributes.name) || "framework" === eB(e11.attributes.name) || "publisher" === eB(e11.attributes.name) || "progid" === eB(e11.attributes.name) || eB(e11.attributes.property).match(/^article:/) || eB(e11.attributes.property).match(/^product:/))) return true;
          else if (t10.headMetaVerification && ("google-site-verification" === eB(e11.attributes.name) || "yandex-verification" === eB(e11.attributes.name) || "csrf-token" === eB(e11.attributes.name) || "p:domain_verify" === eB(e11.attributes.name) || "verify-v1" === eB(e11.attributes.name) || "verification" === eB(e11.attributes.name) || "shopify-checkout-api-token" === eB(e11.attributes.name))) return true;
        }
      }
      return false;
    })(L2, _2) && (N2 || L2.type !== ee.Text || L2.isStyle || L2.textContent.trim().length) ? eb() : -2;
    let P2 = Object.assign(L2, { id: i2 });
    if (o2.add(e10, P2), -2 === i2) return null;
    M2 && M2(e10);
    let F2 = !m2;
    if (P2.type === ee.Element) {
      F2 = F2 && !P2.needBlock;
      let t10 = e10.shadowRoot;
      t10 && en(t10) && (P2.isShadowHost = true);
    }
    if ((P2.type === ee.Document || P2.type === ee.Element) && F2) {
      _2.headWhitespace && P2.type === ee.Element && "head" === P2.tagName && (N2 = false);
      let t10 = { doc: s2, mirror: o2, blockClass: a2, blockSelector: l2, maskAllText: u2, unblockSelector: c2, maskTextClass: d2, unmaskTextClass: h2, maskTextSelector: p2, unmaskTextSelector: f2, skipChild: m2, inlineStylesheet: y2, maskInputOptions: g2, maskAttributeFn: v2, maskTextFn: S2, maskInputFn: w2, slimDOMOptions: _2, dataURLOptions: b2, inlineImages: k2, recordCanvas: E2, preserveWhiteSpace: N2, onSerialize: M2, onIframeLoad: I2, iframeLoadTimeout: C2, onBlockedImageLoad: R2, onStylesheetLoad: x2, stylesheetLoadTimeout: T2, keepIframeSrcFn: D2, ignoreCSSAttributes: A2 };
      for (let r10 of e10.childNodes ? Array.from(e10.childNodes) : []) {
        let e11 = eU(r10, t10);
        e11 && P2.childNodes.push(e11);
      }
      if (et(e10) && e10.shadowRoot) for (let r10 of Array.from(e10.shadowRoot.childNodes)) {
        let n3 = eU(r10, t10);
        n3 && (en(e10.shadowRoot) && (n3.isShadow = true), P2.childNodes.push(n3));
      }
    }
    if (e10.parentNode && er(e10.parentNode) && en(e10.parentNode) && (P2.isShadow = true), P2.type !== ee.Element || "iframe" !== P2.tagName || P2.needBlock || (function(e11, t10, r10) {
      let n3, i3 = (function(e12) {
        try {
          return e12.contentWindow;
        } catch {
        }
      })(e11);
      if (!i3) return;
      let s3 = false;
      try {
        n3 = i3.document.readyState;
      } catch (e12) {
        return;
      }
      if ("complete" !== n3) {
        let n4 = eg(() => {
          s3 || (t10(), s3 = true);
        }, r10);
        e11.addEventListener("load", () => {
          ev(n4), s3 = true, t10();
        });
        return;
      }
      let o3 = "about:blank";
      if (i3.location.href !== o3 || e11.src === o3 || "" === e11.src) return eg(t10, 0), e11.addEventListener("load", t10);
      e11.addEventListener("load", t10);
    })(e10, () => {
      let t10 = eS(e10);
      if (t10 && I2) {
        let r10 = eU(t10, { doc: t10, mirror: o2, blockClass: a2, blockSelector: l2, unblockSelector: c2, maskAllText: u2, maskTextClass: d2, unmaskTextClass: h2, maskTextSelector: p2, unmaskTextSelector: f2, skipChild: false, inlineStylesheet: y2, maskInputOptions: g2, maskAttributeFn: v2, maskTextFn: S2, maskInputFn: w2, slimDOMOptions: _2, dataURLOptions: b2, inlineImages: k2, recordCanvas: E2, preserveWhiteSpace: N2, onSerialize: M2, onIframeLoad: I2, iframeLoadTimeout: C2, onStylesheetLoad: x2, stylesheetLoadTimeout: T2, keepIframeSrcFn: D2, ignoreCSSAttributes: A2 });
        r10 && I2(e10, r10);
      }
    }, C2), P2.type === ee.Element && "img" === P2.tagName && !e10.complete && P2.needBlock) {
      let t10 = () => {
        if (e10.isConnected && !e10.complete && R2) try {
          let t11 = e10.getBoundingClientRect();
          t11.width > 0 && t11.height > 0 && R2(e10, P2, t11);
        } catch (e11) {
        }
        e10.removeEventListener("load", t10);
      };
      e10.isConnected && e10.addEventListener("load", t10);
    }
    return P2.type === ee.Element && "link" === P2.tagName && "string" == typeof P2.attributes.rel && ("stylesheet" === P2.attributes.rel || "preload" === P2.attributes.rel && "string" == typeof P2.attributes.href && "css" === ef(P2.attributes.href)) && (function(e11, t10, r10) {
      let n3, i3 = false;
      try {
        n3 = e11.sheet;
      } catch (e12) {
        n3 = null;
      }
      if (n3) return;
      let s3 = eg(() => {
        i3 || (t10(), i3 = true);
      }, r10);
      e11.addEventListener("load", () => {
        ev(s3), i3 = true, t10();
      });
    })(e10, () => {
      if (x2) {
        let t10 = eU(e10, { doc: s2, mirror: o2, blockClass: a2, blockSelector: l2, unblockSelector: c2, maskAllText: u2, maskTextClass: d2, unmaskTextClass: h2, maskTextSelector: p2, unmaskTextSelector: f2, skipChild: false, inlineStylesheet: y2, maskInputOptions: g2, maskAttributeFn: v2, maskTextFn: S2, maskInputFn: w2, slimDOMOptions: _2, dataURLOptions: b2, inlineImages: k2, recordCanvas: E2, preserveWhiteSpace: N2, onSerialize: M2, onIframeLoad: I2, iframeLoadTimeout: C2, onStylesheetLoad: x2, stylesheetLoadTimeout: T2, keepIframeSrcFn: D2, ignoreCSSAttributes: A2 });
        t10 && x2(e10, t10);
      }
    }, T2), P2.type === ee.Element && delete P2.needBlock, P2;
  }
  function ez(e10, t10, r10 = document) {
    let n2 = { capture: true, passive: true };
    return r10.addEventListener(e10, t10, n2), () => r10.removeEventListener(e10, t10, n2);
  }
  let eW = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.", ej = { map: {}, getId: () => (console.error(eW), -1), getNode: () => (console.error(eW), null), removeNodeFromMap() {
    console.error(eW);
  }, has: () => (console.error(eW), false), reset() {
    console.error(eW);
  } };
  function e$(e10, t10, r10 = {}) {
    let n2 = null, i2 = 0;
    return function(...s2) {
      let o2 = Date.now();
      i2 || false !== r10.leading || (i2 = o2);
      let a2 = t10 - (o2 - i2), l2 = this;
      a2 <= 0 || a2 > t10 ? (n2 && ((function(...e11) {
        e6("clearTimeout")(...e11);
      })(n2), n2 = null), i2 = o2, e10.apply(l2, s2)) : n2 || false === r10.trailing || (n2 = e4(() => {
        i2 = false === r10.leading ? 0 : Date.now(), n2 = null, e10.apply(l2, s2);
      }, a2));
    };
  }
  function eH(e10, t10, r10) {
    try {
      if (!(t10 in e10)) return () => {
      };
      let n2 = e10[t10], i2 = r10(n2);
      return "function" == typeof i2 && (i2.prototype = i2.prototype || {}, Object.defineProperties(i2, { __rrweb_original__: { enumerable: false, value: n2 } })), e10[t10] = i2, () => {
        e10[t10] = n2;
      };
    } catch {
      return () => {
      };
    }
  }
  "u" > typeof window && window.Proxy && window.Reflect && (ej = new Proxy(ej, { get: (e10, t10, r10) => ("map" === t10 && console.error(eW), Reflect.get(e10, t10, r10)) }));
  let eq = Date.now;
  function eV(e10) {
    let t10 = e10.document;
    return { left: t10.scrollingElement ? t10.scrollingElement.scrollLeft : void 0 !== e10.pageXOffset ? e10.pageXOffset : t10?.documentElement.scrollLeft || t10?.body?.parentElement?.scrollLeft || t10?.body?.scrollLeft || 0, top: t10.scrollingElement ? t10.scrollingElement.scrollTop : void 0 !== e10.pageYOffset ? e10.pageYOffset : t10?.documentElement.scrollTop || t10?.body?.parentElement?.scrollTop || t10?.body?.scrollTop || 0 };
  }
  function eK() {
    return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight;
  }
  function eJ() {
    return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth;
  }
  function eG(e10) {
    if (!e10) return null;
    try {
      return e10.nodeType === e10.ELEMENT_NODE ? e10 : e10.parentElement;
    } catch (e11) {
      return null;
    }
  }
  function eY(e10, t10, r10, n2, i2) {
    if (!e10) return false;
    let s2 = eG(e10);
    if (!s2) return false;
    let o2 = eP(t10, r10);
    if (!i2) {
      let e11 = n2 && s2.matches(n2);
      return o2(s2) && !e11;
    }
    let a2 = eL(s2, o2), l2 = -1;
    return !(a2 < 0) && (n2 && (l2 = eL(s2, eP(null, n2))), a2 > -1 && l2 < 0 || a2 < l2);
  }
  function eX(e10, t10) {
    return -2 === t10.getId(e10);
  }
  function eQ(e10) {
    return !!e10.changedTouches;
  }
  function eZ(e10, t10) {
    return !!("IFRAME" === e10.nodeName && t10.getMeta(e10));
  }
  function e0(e10, t10) {
    return !!("LINK" === e10.nodeName && e10.nodeType === e10.ELEMENT_NODE && e10.getAttribute && "stylesheet" === e10.getAttribute("rel") && t10.getMeta(e10));
  }
  function e1(e10) {
    return !!e10?.shadowRoot;
  }
  /[1-9][0-9]{12}/.test(Date.now().toString()) || (eq = () => (/* @__PURE__ */ new Date()).getTime());
  class e2 {
    constructor() {
      this.id = 1, this.styleIDMap = /* @__PURE__ */ new WeakMap(), this.idStyleMap = /* @__PURE__ */ new Map();
    }
    getId(e10) {
      return this.styleIDMap.get(e10) ?? -1;
    }
    has(e10) {
      return this.styleIDMap.has(e10);
    }
    add(e10, t10) {
      let r10;
      return this.has(e10) ? this.getId(e10) : (r10 = void 0 === t10 ? this.id++ : t10, this.styleIDMap.set(e10, r10), this.idStyleMap.set(r10, e10), r10);
    }
    getStyle(e10) {
      return this.idStyleMap.get(e10) || null;
    }
    reset() {
      this.styleIDMap = /* @__PURE__ */ new WeakMap(), this.idStyleMap = /* @__PURE__ */ new Map(), this.id = 1;
    }
    generateId() {
      return this.id++;
    }
  }
  function e3(e10) {
    let t10 = null;
    return e10.getRootNode?.()?.nodeType === Node.DOCUMENT_FRAGMENT_NODE && e10.getRootNode().host && (t10 = e10.getRootNode().host), t10;
  }
  function e5(e10) {
    let t10 = e10.ownerDocument;
    return !!t10 && (t10.contains(e10) || (function(e11) {
      let t11 = e11.ownerDocument;
      if (!t11) return false;
      let r10 = (function(e12) {
        let t12, r11 = e12;
        for (; t12 = e3(r11); ) r11 = t12;
        return r11;
      })(e11);
      return t11.contains(r10);
    })(e10));
  }
  let e8 = {};
  function e6(e10) {
    let t10 = e8[e10];
    if (t10) return t10;
    let r10 = window[e10].bind(window), n2 = r10, i2 = window.document;
    if (i2 && "function" == typeof i2.createElement) try {
      let t11 = i2.createElement("iframe");
      t11.hidden = true, i2.head.appendChild(t11);
      let s2 = t11.contentWindow;
      if (s2 && s2[e10]) {
        let t12 = s2[e10].bind(window);
        n2 = (...n3) => {
          try {
            return t12(...n3);
          } catch {
            return e8[e10] = r10, r10(...n3);
          }
        };
      }
      i2.head.removeChild(t11);
    } catch (e11) {
    }
    return e8[e10] = n2;
  }
  function e4(...e10) {
    return e6("setTimeout")(...e10);
  }
  var e7 = ((d = e7 || {})[d.DomContentLoaded = 0] = "DomContentLoaded", d[d.Load = 1] = "Load", d[d.FullSnapshot = 2] = "FullSnapshot", d[d.IncrementalSnapshot = 3] = "IncrementalSnapshot", d[d.Meta = 4] = "Meta", d[d.Custom = 5] = "Custom", d[d.Plugin = 6] = "Plugin", d), e9 = ((h = e9 || {})[h.Mutation = 0] = "Mutation", h[h.MouseMove = 1] = "MouseMove", h[h.MouseInteraction = 2] = "MouseInteraction", h[h.Scroll = 3] = "Scroll", h[h.ViewportResize = 4] = "ViewportResize", h[h.Input = 5] = "Input", h[h.TouchMove = 6] = "TouchMove", h[h.MediaInteraction = 7] = "MediaInteraction", h[h.StyleSheetRule = 8] = "StyleSheetRule", h[h.CanvasMutation = 9] = "CanvasMutation", h[h.Font = 10] = "Font", h[h.Log = 11] = "Log", h[h.Drag = 12] = "Drag", h[h.StyleDeclaration = 13] = "StyleDeclaration", h[h.Selection = 14] = "Selection", h[h.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", h[h.CustomElement = 16] = "CustomElement", h), te = ((p = te || {})[p.MouseUp = 0] = "MouseUp", p[p.MouseDown = 1] = "MouseDown", p[p.Click = 2] = "Click", p[p.ContextMenu = 3] = "ContextMenu", p[p.DblClick = 4] = "DblClick", p[p.Focus = 5] = "Focus", p[p.Blur = 6] = "Blur", p[p.TouchStart = 7] = "TouchStart", p[p.TouchMove_Departed = 8] = "TouchMove_Departed", p[p.TouchEnd = 9] = "TouchEnd", p[p.TouchCancel = 10] = "TouchCancel", p), tt = ((f = tt || {})[f.Mouse = 0] = "Mouse", f[f.Pen = 1] = "Pen", f[f.Touch = 2] = "Touch", f), tr = ((m = tr || {})[m.Play = 0] = "Play", m[m.Pause = 1] = "Pause", m[m.Seeked = 2] = "Seeked", m[m.VolumeChange = 3] = "VolumeChange", m[m.RateChange = 4] = "RateChange", m);
  let tn = (e10) => n ? (...t10) => {
    try {
      return e10(...t10);
    } catch (e11) {
      if (n && true === n(e11)) return () => {
      };
      throw e11;
    }
  } : e10;
  for (var ti = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ts = "u" < typeof Uint8Array ? [] : new Uint8Array(256), to = 0; to < ti.length; to++) ts[ti.charCodeAt(to)] = to;
  class ta {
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
  function tl(e10) {
    try {
      return e10.contentDocument;
    } catch (e11) {
    }
  }
  function tc(e10) {
    try {
      return e10.contentWindow;
    } catch (e11) {
    }
  }
  class tu {
    constructor(e10) {
      this.doc = e10, this.unattachedDoc = null;
    }
    parse(e10) {
      return this.parseWithConstructableStylesheet(e10) || this.parseWithDetachedElement(e10);
    }
    parseWithConstructableStylesheet(e10) {
      if ("u" < typeof CSSStyleSheet || "function" != typeof CSSStyleSheet.prototype.replaceSync) return null;
      try {
        let t10 = new CSSStyleSheet();
        t10.replaceSync(`x { ${e10} }`);
        let r10 = t10.cssRules[0];
        if (!r10 || r10.type !== CSSRule.STYLE_RULE) return null;
        return r10.style;
      } catch {
        return null;
      }
    }
    parseWithDetachedElement(e10) {
      let t10 = this.getUnattachedDoc().createElement("span");
      return t10.setAttribute("style", e10), t10.style;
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
  class td {
    constructor() {
      this.length = 0, this.head = null, this.tail = null;
    }
    get(e10) {
      if (e10 >= this.length) throw Error("Position outside of list range");
      let t10 = this.head;
      for (let r10 = 0; r10 < e10; r10++) t10 = t10?.next || null;
      return t10;
    }
    addNode(e10) {
      let t10 = { value: e10, previous: null, next: null };
      if (e10.__ln = t10, e10.previousSibling && "__ln" in e10.previousSibling) {
        let r10 = e10.previousSibling.__ln.next;
        t10.next = r10, t10.previous = e10.previousSibling.__ln, e10.previousSibling.__ln.next = t10, r10 && (r10.previous = t10);
      } else if (e10.nextSibling && "__ln" in e10.nextSibling && e10.nextSibling.__ln.previous) {
        let r10 = e10.nextSibling.__ln.previous;
        t10.previous = r10, t10.next = e10.nextSibling.__ln, e10.nextSibling.__ln.previous = t10, r10 && (r10.next = t10);
      } else this.head && (this.head.previous = t10), t10.next = this.head, this.head = t10;
      null === t10.next && (this.tail = t10), this.length++;
    }
    removeNode(e10) {
      let t10 = e10.__ln;
      this.head && (t10.previous ? (t10.previous.next = t10.next, t10.next ? t10.next.previous = t10.previous : this.tail = t10.previous) : (this.head = t10.next, this.head ? this.head.previous = null : this.tail = null), e10.__ln && delete e10.__ln, this.length--);
    }
  }
  let th = (e10, t10) => `${e10}@${t10}`;
  class tp {
    constructor() {
      this.frozen = false, this.locked = false, this.texts = [], this.attributes = [], this.attributeMap = /* @__PURE__ */ new WeakMap(), this.removes = [], this.mapRemoves = [], this.movedMap = {}, this.addedSet = /* @__PURE__ */ new Set(), this.movedSet = /* @__PURE__ */ new Set(), this.droppedSet = /* @__PURE__ */ new Set(), this.processMutations = (e10) => {
        e10.forEach(this.processMutation), this.emit();
      }, this.emit = () => {
        if (this.frozen || this.locked) return;
        let e10 = [], t10 = /* @__PURE__ */ new Set(), r10 = new td(), n2 = (e11) => {
          let t11 = e11, r11 = -2;
          for (; -2 === r11; ) r11 = (t11 = t11 && t11.nextSibling) && this.mirror.getId(t11);
          return r11;
        }, i2 = (i3) => {
          if (!i3.parentNode || !e5(i3)) return;
          let s3 = er(i3.parentNode) ? this.mirror.getId(e3(i3)) : this.mirror.getId(i3.parentNode), o3 = n2(i3);
          if (-1 === s3 || -1 === o3) return r10.addNode(i3);
          let a2 = eU(i3, { doc: this.doc, mirror: this.mirror, blockClass: this.blockClass, blockSelector: this.blockSelector, maskAllText: this.maskAllText, unblockSelector: this.unblockSelector, maskTextClass: this.maskTextClass, unmaskTextClass: this.unmaskTextClass, maskTextSelector: this.maskTextSelector, unmaskTextSelector: this.unmaskTextSelector, skipChild: true, newlyAddedElement: true, inlineStylesheet: this.inlineStylesheet, maskInputOptions: this.maskInputOptions, maskAttributeFn: this.maskAttributeFn, maskTextFn: this.maskTextFn, maskInputFn: this.maskInputFn, slimDOMOptions: this.slimDOMOptions, dataURLOptions: this.dataURLOptions, recordCanvas: this.recordCanvas, inlineImages: this.inlineImages, onSerialize: (e11) => {
            eZ(e11, this.mirror) && !eY(e11, this.blockClass, this.blockSelector, this.unblockSelector, false) && this.iframeManager.addIframe(e11), e0(e11, this.mirror) && this.stylesheetManager.trackLinkElement(e11), e1(i3) && this.shadowDomManager.addShadowRoot(i3.shadowRoot, this.doc);
          }, onIframeLoad: (e11, t11) => {
            if (eY(e11, this.blockClass, this.blockSelector, this.unblockSelector, false)) return;
            this.iframeManager.attachIframe(e11, t11);
            let r11 = tc(e11);
            r11 && this.canvasManager.addWindow(r11), this.shadowDomManager.observeAttachShadow(e11);
          }, onStylesheetLoad: (e11, t11) => {
            this.stylesheetManager.attachLinkElement(e11, t11);
          }, onBlockedImageLoad: (e11, t11, { width: r11, height: n3 }) => {
            this.mutationCb({ adds: [], removes: [], texts: [], attributes: [{ id: t11.id, attributes: { style: { width: `${r11}px`, height: `${n3}px` } } }] });
          }, ignoreCSSAttributes: this.ignoreCSSAttributes });
          a2 && (e10.push({ parentId: s3, nextId: o3, node: a2 }), t10.add(a2.id));
        };
        for (; this.mapRemoves.length; ) {
          let e11 = this.mapRemoves.shift();
          this.mirror.removeNodeFromMap(e11), this.shadowDomManager.removeShadowRootsFor(e11);
        }
        for (let e11 of this.movedSet) (!tm(this.removes, e11, this.mirror) || this.movedSet.has(e11.parentNode)) && i2(e11);
        for (let e11 of this.addedSet) ty(this.droppedSet, e11) || tm(this.removes, e11, this.mirror) ? ty(this.movedSet, e11) ? i2(e11) : this.droppedSet.add(e11) : i2(e11);
        let s2 = null;
        for (; r10.length; ) {
          let e11 = null;
          if (s2) {
            let t11 = this.mirror.getId(s2.value.parentNode), r11 = n2(s2.value);
            -1 !== t11 && -1 !== r11 && (e11 = s2);
          }
          if (!e11) {
            let t11 = r10.tail;
            for (; t11; ) {
              let r11 = t11;
              if (t11 = t11.previous, r11) {
                let t12 = this.mirror.getId(r11.value.parentNode);
                if (-1 === n2(r11.value)) continue;
                if (-1 !== t12) {
                  e11 = r11;
                  break;
                }
                {
                  let t13 = r11.value;
                  if (t13.parentNode && t13.parentNode.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                    let n3 = t13.parentNode.host;
                    if (-1 !== this.mirror.getId(n3)) {
                      e11 = r11;
                      break;
                    }
                  }
                }
              }
            }
          }
          if (!e11) {
            for (; r10.head; ) r10.removeNode(r10.head.value);
            break;
          }
          s2 = e11.previous, r10.removeNode(e11.value), i2(e11.value);
        }
        let o2 = { texts: this.texts.map((e11) => ({ id: this.mirror.getId(e11.node), value: e11.value })).filter((e11) => !t10.has(e11.id)).filter((e11) => this.mirror.has(e11.id)), attributes: this.attributes.map((e11) => {
          let { attributes: t11 } = e11;
          if ("string" == typeof t11.style) {
            let r11 = JSON.stringify(e11.styleDiff), n3 = JSON.stringify(e11._unchangedStyles);
            r11.length < t11.style.length && (r11 + n3).split("var(").length === t11.style.split("var(").length && (t11.style = e11.styleDiff);
          }
          return { id: this.mirror.getId(e11.node), attributes: t11 };
        }).filter((e11) => !t10.has(e11.id)).filter((e11) => this.mirror.has(e11.id)), removes: this.removes, adds: e10 };
        (o2.texts.length || o2.attributes.length || o2.removes.length || o2.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = /* @__PURE__ */ new WeakMap(), this.removes = [], this.addedSet = /* @__PURE__ */ new Set(), this.movedSet = /* @__PURE__ */ new Set(), this.droppedSet = /* @__PURE__ */ new Set(), this.movedMap = {}, this.mutationCb(o2));
      }, this.processMutation = (e10) => {
        if (!eX(e10.target, this.mirror)) switch (e10.type) {
          case "characterData": {
            let t10 = e10.target.textContent;
            eY(e10.target, this.blockClass, this.blockSelector, this.unblockSelector, false) || t10 === e10.oldValue || this.texts.push({ value: eF(e10.target, this.maskTextClass, this.maskTextSelector, this.unmaskTextClass, this.unmaskTextSelector, this.maskAllText) && t10 ? this.maskTextFn ? this.maskTextFn(t10, eG(e10.target)) : t10.replace(/[\S]/g, "*") : t10, node: e10.target });
            break;
          }
          case "attributes": {
            let t10 = e10.target, r10 = e10.attributeName, n2 = e10.target.getAttribute(r10);
            if ("value" === r10) {
              let r11 = eh(t10), i3 = t10.tagName;
              n2 = ep(t10, i3, r11);
              let s2 = ea({ maskInputOptions: this.maskInputOptions, tagName: i3, type: r11 });
              n2 = el({ isMasked: eF(e10.target, this.maskTextClass, this.maskTextSelector, this.unmaskTextClass, this.unmaskTextSelector, s2), element: t10, value: n2, maskInputFn: this.maskInputFn });
            }
            if (eY(e10.target, this.blockClass, this.blockSelector, this.unblockSelector, false) || n2 === e10.oldValue) return;
            let i2 = this.attributeMap.get(e10.target);
            if ("IFRAME" === t10.tagName && "src" === r10 && !this.keepIframeSrcFn(n2)) {
              if (tl(t10)) return;
              r10 = "rr_src";
            }
            if (i2 || (i2 = { node: e10.target, attributes: {}, styleDiff: {}, _unchangedStyles: {} }, this.attributes.push(i2), this.attributeMap.set(e10.target, i2)), "type" === r10 && "INPUT" === t10.tagName && "password" === (e10.oldValue || "").toLowerCase() && t10.setAttribute("data-rr-is-password", "true"), !eN(t10.tagName, r10) && (i2.attributes[r10] = eA(this.doc, ec(t10.tagName), ec(r10), n2, t10, this.maskAttributeFn), "style" === r10)) {
              let r11 = e10.oldValue ? this.styleDeclarationParser.parse(e10.oldValue) : null;
              for (let e11 of Array.from(t10.style)) {
                let n3 = t10.style.getPropertyValue(e11), s2 = t10.style.getPropertyPriority(e11);
                n3 !== (r11?.getPropertyValue(e11) || "") || s2 !== (r11?.getPropertyPriority(e11) || "") ? "" === s2 ? i2.styleDiff[e11] = n3 : i2.styleDiff[e11] = [n3, s2] : i2._unchangedStyles[e11] = [n3, s2];
              }
              if (r11) for (let e11 of Array.from(r11)) "" === t10.style.getPropertyValue(e11) && (i2.styleDiff[e11] = false);
            }
            break;
          }
          case "childList":
            if (eY(e10.target, this.blockClass, this.blockSelector, this.unblockSelector, true)) return;
            e10.addedNodes.forEach((t10) => this.genAdds(t10, e10.target)), e10.removedNodes.forEach((t10) => {
              let r10 = this.mirror.getId(t10), n2 = er(e10.target) ? this.mirror.getId(e10.target.host) : this.mirror.getId(e10.target);
              eY(e10.target, this.blockClass, this.blockSelector, this.unblockSelector, false) || eX(t10, this.mirror) || -1 === this.mirror.getId(t10) || (this.addedSet.has(t10) ? (tf(this.addedSet, t10), this.droppedSet.add(t10)) : this.addedSet.has(e10.target) && -1 === r10 || (function e11(t11, r11) {
                if (er(t11)) return false;
                let n3 = r11.getId(t11);
                return !r11.has(n3) || (!t11.parentNode || t11.parentNode.nodeType !== t11.DOCUMENT_NODE) && (!t11.parentNode || e11(t11.parentNode, r11));
              })(e10.target, this.mirror) || (this.movedSet.has(t10) && this.movedMap[th(r10, n2)] ? tf(this.movedSet, t10) : this.removes.push({ parentId: n2, id: r10, isShadow: !!(er(e10.target) && en(e10.target)) || void 0 })), this.mapRemoves.push(t10));
            });
        }
      }, this.genAdds = (e10, t10) => {
        if (!this.processedNodeManager.inOtherBuffer(e10, this) && !(this.addedSet.has(e10) || this.movedSet.has(e10))) {
          if (this.mirror.hasNode(e10)) {
            if (eX(e10, this.mirror)) return;
            this.movedSet.add(e10);
            let r10 = null;
            t10 && this.mirror.hasNode(t10) && (r10 = this.mirror.getId(t10)), r10 && -1 !== r10 && (this.movedMap[th(this.mirror.getId(e10), r10)] = true);
          } else this.addedSet.add(e10), this.droppedSet.delete(e10);
          !eY(e10, this.blockClass, this.blockSelector, this.unblockSelector, false) && (e10.childNodes && e10.childNodes.forEach((e11) => this.genAdds(e11)), e1(e10) && e10.shadowRoot.childNodes.forEach((t11) => {
            this.processedNodeManager.add(t11, this), this.genAdds(t11, e10);
          }));
        }
      };
    }
    init(e10) {
      ["mutationCb", "blockClass", "blockSelector", "unblockSelector", "maskAllText", "maskTextClass", "unmaskTextClass", "maskTextSelector", "unmaskTextSelector", "inlineStylesheet", "maskInputOptions", "maskAttributeFn", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager", "ignoreCSSAttributes"].forEach((t10) => {
        this[t10] = e10[t10];
      }), this.styleDeclarationParser = new tu(this.doc);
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
    release(e10) {
      for (e10.forEach((e11) => {
        "childList" === e11.type && e11.removedNodes.forEach((e12) => this.mapRemoves.push(e12));
      }); this.mapRemoves.length; ) {
        let e11 = this.mapRemoves.shift();
        e5(e11) || (this.mirror.removeNodeFromMap(e11), this.shadowDomManager.removeShadowRootsFor(e11));
      }
    }
  }
  function tf(e10, t10) {
    e10.delete(t10), t10.childNodes?.forEach((t11) => tf(e10, t11));
  }
  function tm(e10, t10, r10) {
    return 0 !== e10.length && (function(e11, t11, r11) {
      let n2 = t11.parentNode;
      for (; n2; ) {
        let t12 = r11.getId(n2);
        if (e11.some((e12) => e12.id === t12)) return true;
        n2 = n2.parentNode;
      }
      return false;
    })(e10, t10, r10);
  }
  function ty(e10, t10) {
    return 0 !== e10.size && (function e11(t11, r10) {
      let { parentNode: n2 } = r10;
      return !!n2 && (!!t11.has(n2) || e11(t11, n2));
    })(e10, t10);
  }
  let tg = [];
  function tv(e10) {
    [...tg].forEach(e10);
  }
  let tS = /* @__PURE__ */ new WeakMap();
  function tw(e10) {
    try {
      if ("composedPath" in e10) {
        let t10 = e10.composedPath();
        if (t10.length) return t10[0];
      } else if ("path" in e10 && e10.path.length) return e10.path[0];
    } catch {
    }
    return e10 && e10.target;
  }
  function t_(e10, t10) {
    let r10 = new tp();
    tg.push(r10), r10.init(e10);
    let n2 = window.MutationObserver || window.__rrMutationObserver, i2 = window?.Zone?.__symbol__?.("MutationObserver");
    i2 && window[i2] && (n2 = window[i2]);
    let { onMutation: s2, blockClass: o2, blockSelector: a2, unblockSelector: l2 } = e10, c2 = { isBlocked: (e11) => eY(e11, o2, a2, l2, true) }, u2 = new n2(tn((e11) => {
      let t11 = e11;
      if (s2) {
        let r11 = s2(e11, c2);
        if (false === r11) return;
        Array.isArray(r11) && (t11 = r11);
      }
      r10.processMutations(t11);
    }));
    return u2.observe(t10, { attributes: true, attributeOldValue: true, characterData: true, characterDataOldValue: true, childList: true, subtree: true }), tS.set(u2, r10), u2;
  }
  function tb({ scrollCb: e10, doc: t10, mirror: r10, blockClass: n2, blockSelector: i2, unblockSelector: s2, sampling: o2 }) {
    return ez("scroll", tn(e$(tn((o3) => {
      let a2 = tw(o3);
      if (!a2 || eY(a2, n2, i2, s2, true)) return;
      let l2 = r10.getId(a2);
      if (a2 === t10 && t10.defaultView) {
        let r11 = eV(t10.defaultView);
        e10({ id: l2, x: r11.left, y: r11.top });
      } else e10({ id: l2, x: a2.scrollLeft, y: a2.scrollTop });
    }), o2.scroll || 100)), t10);
  }
  let tk = ["INPUT", "TEXTAREA", "SELECT"], tE = /* @__PURE__ */ new WeakMap();
  function tM(e10) {
    var t10 = [];
    if (tx("CSSGroupingRule") && e10.parentRule instanceof CSSGroupingRule || tx("CSSMediaRule") && e10.parentRule instanceof CSSMediaRule || tx("CSSSupportsRule") && e10.parentRule instanceof CSSSupportsRule || tx("CSSConditionRule") && e10.parentRule instanceof CSSConditionRule) {
      let r10 = Array.from(e10.parentRule.cssRules).indexOf(e10);
      t10.unshift(r10);
    } else if (e10.parentStyleSheet) {
      let r10 = Array.from(e10.parentStyleSheet.cssRules).indexOf(e10);
      t10.unshift(r10);
    }
    return t10;
  }
  function tI(e10, t10, r10) {
    let n2, i2;
    return e10 ? (e10.ownerNode ? n2 = t10.getId(e10.ownerNode) : i2 = r10.getId(e10), { styleId: i2, id: n2 }) : {};
  }
  function tC({ mirror: e10, stylesheetManager: t10 }, r10) {
    let n2 = null;
    n2 = "#document" === r10.nodeName ? e10.getId(r10) : e10.getId(r10.host);
    let i2 = "#document" === r10.nodeName ? r10.defaultView?.Document : r10.ownerDocument?.defaultView?.ShadowRoot, s2 = i2?.prototype ? Object.getOwnPropertyDescriptor(i2?.prototype, "adoptedStyleSheets") : void 0;
    return null !== n2 && -1 !== n2 && i2 && s2 ? (Object.defineProperty(r10, "adoptedStyleSheets", { configurable: s2.configurable, enumerable: s2.enumerable, get() {
      return s2.get?.call(this);
    }, set(e11) {
      let r11 = s2.set?.call(this, e11);
      if (null !== n2 && -1 !== n2) try {
        t10.adoptStyleSheets(e11, n2);
      } catch (e12) {
      }
      return r11;
    } }), tn(() => {
      Object.defineProperty(r10, "adoptedStyleSheets", { configurable: s2.configurable, enumerable: s2.enumerable, get: s2.get, set: s2.set });
    })) : () => {
    };
  }
  function tR(e10, t10 = {}) {
    let r10, n2 = e10.doc.defaultView;
    if (!n2) return () => {
    };
    e10.recordDOM && (r10 = t_(e10, e10.doc));
    let i2 = (function({ mousemoveCb: e11, sampling: t11, doc: r11, mirror: n3 }) {
      let i3;
      if (false === t11.mousemove) return () => {
      };
      let s3 = "number" == typeof t11.mousemove ? t11.mousemove : 50, o3 = "number" == typeof t11.mousemoveCallback ? t11.mousemoveCallback : 500, a3 = [], l3 = e$(tn((t12) => {
        let r12 = Date.now() - i3;
        e11(a3.map((e12) => (e12.timeOffset -= r12, e12)), t12), a3 = [], i3 = null;
      }), o3), c3 = tn(e$(tn((e12) => {
        let t12 = tw(e12), { clientX: r12, clientY: s4 } = eQ(e12) ? e12.changedTouches[0] : e12;
        i3 || (i3 = eq()), a3.push({ x: r12, y: s4, id: n3.getId(t12), timeOffset: eq() - i3 }), l3("u" > typeof DragEvent && e12 instanceof DragEvent ? e9.Drag : e12 instanceof MouseEvent ? e9.MouseMove : e9.TouchMove);
      }), s3, { trailing: false })), u3 = [ez("mousemove", c3, r11), ez("touchmove", c3, r11), ez("drag", c3, r11)];
      return tn(() => {
        u3.forEach((e12) => e12());
      });
    })(e10), s2 = (function({ mouseInteractionCb: e11, doc: t11, mirror: r11, blockClass: n3, blockSelector: i3, unblockSelector: s3, sampling: o3 }) {
      if (false === o3.mouseInteraction) return () => {
      };
      let a3 = true === o3.mouseInteraction || void 0 === o3.mouseInteraction ? {} : o3.mouseInteraction, l3 = [], c3 = null;
      return Object.keys(te).filter((e12) => Number.isNaN(Number(e12)) && !e12.endsWith("_Departed") && false !== a3[e12]).forEach((o4) => {
        let a4 = ec(o4), u3 = (t12) => {
          let a5 = tw(t12);
          if (eY(a5, n3, i3, s3, true)) return;
          let l4 = null, u4 = o4;
          if ("pointerType" in t12) {
            switch (t12.pointerType) {
              case "mouse":
                l4 = tt.Mouse;
                break;
              case "touch":
                l4 = tt.Touch;
                break;
              case "pen":
                l4 = tt.Pen;
            }
            l4 === tt.Touch ? te[o4] === te.MouseDown ? u4 = "TouchStart" : te[o4] === te.MouseUp && (u4 = "TouchEnd") : tt.Pen;
          } else eQ(t12) && (l4 = tt.Touch);
          null !== l4 ? (c3 = l4, (u4.startsWith("Touch") && l4 === tt.Touch || u4.startsWith("Mouse") && l4 === tt.Mouse) && (l4 = null)) : te[o4] === te.Click && (l4 = c3, c3 = null);
          let d3 = eQ(t12) ? t12.changedTouches[0] : t12;
          if (!d3) return;
          let h3 = r11.getId(a5), { clientX: p3, clientY: f3 } = d3;
          tn(e11)({ type: te[u4], id: h3, x: p3, y: f3, ...null !== l4 && { pointerType: l4 } });
        };
        if (window.PointerEvent) switch (te[o4]) {
          case te.MouseDown:
          case te.MouseUp:
            a4 = a4.replace("mouse", "pointer");
            break;
          case te.TouchStart:
          case te.TouchEnd:
            return;
        }
        l3.push(ez(a4, u3, t11));
      }), tn(() => {
        l3.forEach((e12) => e12());
      });
    })(e10), o2 = tb(e10), a2 = (function({ viewportResizeCb: e11 }, { win: t11 }) {
      let r11 = -1, n3 = -1;
      return ez("resize", tn(e$(tn(() => {
        let t12 = eK(), i3 = eJ();
        (r11 !== t12 || n3 !== i3) && (e11({ width: Number(i3), height: Number(t12) }), r11 = t12, n3 = i3);
      }), 200)), t11);
    })(e10, { win: n2 }), l2 = (function({ inputCb: e11, doc: t11, mirror: r11, blockClass: n3, blockSelector: i3, unblockSelector: s3, ignoreClass: o3, ignoreSelector: a3, maskInputOptions: l3, maskInputFn: c3, sampling: u3, userTriggeredOnInput: d3, maskTextClass: h3, unmaskTextClass: p3, maskTextSelector: f3, unmaskTextSelector: m3 }) {
      function y3(e12) {
        let r12 = tw(e12), u4 = e12.isTrusted, y4 = r12 && eu(r12.tagName);
        if ("OPTION" === y4 && (r12 = r12.parentElement), !r12 || !y4 || 0 > tk.indexOf(y4) || eY(r12, n3, i3, s3, true)) return;
        let v3 = r12;
        if (v3.classList.contains(o3) || a3 && v3.matches(a3)) return;
        let S3 = eh(r12), w3 = ep(v3, y4, S3), _3 = false, b2 = ea({ maskInputOptions: l3, tagName: y4, type: S3 }), k2 = eF(r12, h3, f3, p3, m3, b2);
        ("radio" === S3 || "checkbox" === S3) && (_3 = r12.checked), w3 = el({ isMasked: k2, element: r12, value: w3, maskInputFn: c3 }), g2(r12, d3 ? { text: w3, isChecked: _3, userTriggered: u4 } : { text: w3, isChecked: _3 });
        let E2 = r12.name;
        "radio" === S3 && E2 && _3 && t11.querySelectorAll(`input[type="radio"][name="${E2}"]`).forEach((e13) => {
          if (e13 !== r12) {
            let t12 = el({ isMasked: k2, element: e13, value: ep(e13, y4, S3), maskInputFn: c3 });
            g2(e13, d3 ? { text: t12, isChecked: !_3, userTriggered: false } : { text: t12, isChecked: !_3 });
          }
        });
      }
      function g2(t12, n4) {
        let i4 = tE.get(t12);
        if (!i4 || i4.text !== n4.text || i4.isChecked !== n4.isChecked) {
          tE.set(t12, n4);
          let i5 = r11.getId(t12);
          tn(e11)({ ...n4, id: i5 });
        }
      }
      let v2 = ("last" === u3.input ? ["change"] : ["input", "change"]).map((e12) => ez(e12, tn(y3), t11)), S2 = t11.defaultView;
      if (!S2) return () => {
        v2.forEach((e12) => e12());
      };
      let w2 = S2.Object.getOwnPropertyDescriptor(S2.HTMLInputElement.prototype, "value"), _2 = [[S2.HTMLInputElement.prototype, "value"], [S2.HTMLInputElement.prototype, "checked"], [S2.HTMLSelectElement.prototype, "value"], [S2.HTMLTextAreaElement.prototype, "value"], [S2.HTMLSelectElement.prototype, "selectedIndex"], [S2.HTMLOptionElement.prototype, "selected"]];
      return w2 && w2.set && v2.push(..._2.map((e12) => (function e13(t12, r12, n4, i4, s4 = window) {
        let o4 = s4.Object.getOwnPropertyDescriptor(t12, r12);
        return s4.Object.defineProperty(t12, r12, i4 ? n4 : { set(e14) {
          e4(() => {
            n4.set.call(this, e14);
          }, 0), o4 && o4.set && o4.set.call(this, e14);
        } }), () => e13(t12, r12, o4 || {}, true);
      })(e12[0], e12[1], { set() {
        tn(y3)({ target: this, isTrusted: false });
      } }, false, S2))), tn(() => {
        v2.forEach((e12) => e12());
      });
    })(e10), c2 = (function({ mediaInteractionCb: e11, blockClass: t11, blockSelector: r11, unblockSelector: n3, mirror: i3, sampling: s3, doc: o3 }) {
      let a3 = tn((o4) => e$(tn((s4) => {
        let a4 = tw(s4);
        if (!a4 || eY(a4, t11, r11, n3, true)) return;
        let { currentTime: l4, volume: c3, muted: u3, playbackRate: d3 } = a4;
        e11({ type: o4, id: i3.getId(a4), currentTime: l4, volume: c3, muted: u3, playbackRate: d3 });
      }), s3.media || 500)), l3 = [ez("play", a3(tr.Play), o3), ez("pause", a3(tr.Pause), o3), ez("seeked", a3(tr.Seeked), o3), ez("volumechange", a3(tr.VolumeChange), o3), ez("ratechange", a3(tr.RateChange), o3)];
      return tn(() => {
        l3.forEach((e12) => e12());
      });
    })(e10), u2 = () => {
    }, d2 = () => {
    }, h2 = () => {
    }, p2 = () => {
    };
    e10.recordDOM && (u2 = (function({ styleSheetRuleCb: e11, mirror: t11, stylesheetManager: r11 }, { win: n3 }) {
      let i3, s3;
      if (!n3.CSSStyleSheet || !n3.CSSStyleSheet.prototype) return () => {
      };
      let o3 = n3.CSSStyleSheet.prototype.insertRule;
      n3.CSSStyleSheet.prototype.insertRule = new Proxy(o3, { apply: tn((n4, i4, s4) => {
        let [o4, a4] = s4, { id: l4, styleId: c4 } = tI(i4, t11, r11.styleMirror);
        return (l4 && -1 !== l4 || c4 && -1 !== c4) && e11({ id: l4, styleId: c4, adds: [{ rule: o4, index: a4 }] }), n4.apply(i4, s4);
      }) });
      let a3 = n3.CSSStyleSheet.prototype.deleteRule;
      n3.CSSStyleSheet.prototype.deleteRule = new Proxy(a3, { apply: tn((n4, i4, s4) => {
        let [o4] = s4, { id: a4, styleId: l4 } = tI(i4, t11, r11.styleMirror);
        return (a4 && -1 !== a4 || l4 && -1 !== l4) && e11({ id: a4, styleId: l4, removes: [{ index: o4 }] }), n4.apply(i4, s4);
      }) }), n3.CSSStyleSheet.prototype.replace && (i3 = n3.CSSStyleSheet.prototype.replace, n3.CSSStyleSheet.prototype.replace = new Proxy(i3, { apply: tn((n4, i4, s4) => {
        let [o4] = s4, { id: a4, styleId: l4 } = tI(i4, t11, r11.styleMirror);
        return (a4 && -1 !== a4 || l4 && -1 !== l4) && e11({ id: a4, styleId: l4, replace: o4 }), n4.apply(i4, s4);
      }) })), n3.CSSStyleSheet.prototype.replaceSync && (s3 = n3.CSSStyleSheet.prototype.replaceSync, n3.CSSStyleSheet.prototype.replaceSync = new Proxy(s3, { apply: tn((n4, i4, s4) => {
        let [o4] = s4, { id: a4, styleId: l4 } = tI(i4, t11, r11.styleMirror);
        return (a4 && -1 !== a4 || l4 && -1 !== l4) && e11({ id: a4, styleId: l4, replaceSync: o4 }), n4.apply(i4, s4);
      }) }));
      let l3 = {};
      tT("CSSGroupingRule") ? l3.CSSGroupingRule = n3.CSSGroupingRule : (tT("CSSMediaRule") && (l3.CSSMediaRule = n3.CSSMediaRule), tT("CSSConditionRule") && (l3.CSSConditionRule = n3.CSSConditionRule), tT("CSSSupportsRule") && (l3.CSSSupportsRule = n3.CSSSupportsRule));
      let c3 = {};
      return Object.entries(l3).forEach(([n4, i4]) => {
        c3[n4] = { insertRule: i4.prototype.insertRule, deleteRule: i4.prototype.deleteRule }, i4.prototype.insertRule = new Proxy(c3[n4].insertRule, { apply: tn((n5, i5, s4) => {
          let [o4, a4] = s4, { id: l4, styleId: c4 } = tI(i5.parentStyleSheet, t11, r11.styleMirror);
          return (l4 && -1 !== l4 || c4 && -1 !== c4) && e11({ id: l4, styleId: c4, adds: [{ rule: o4, index: [...tM(i5), a4 || 0] }] }), n5.apply(i5, s4);
        }) }), i4.prototype.deleteRule = new Proxy(c3[n4].deleteRule, { apply: tn((n5, i5, s4) => {
          let [o4] = s4, { id: a4, styleId: l4 } = tI(i5.parentStyleSheet, t11, r11.styleMirror);
          return (a4 && -1 !== a4 || l4 && -1 !== l4) && e11({ id: a4, styleId: l4, removes: [{ index: [...tM(i5), o4] }] }), n5.apply(i5, s4);
        }) });
      }), tn(() => {
        n3.CSSStyleSheet.prototype.insertRule = o3, n3.CSSStyleSheet.prototype.deleteRule = a3, i3 && (n3.CSSStyleSheet.prototype.replace = i3), s3 && (n3.CSSStyleSheet.prototype.replaceSync = s3), Object.entries(l3).forEach(([e12, t12]) => {
          t12.prototype.insertRule = c3[e12].insertRule, t12.prototype.deleteRule = c3[e12].deleteRule;
        });
      });
    })(e10, { win: n2 }), d2 = tC(e10, e10.doc), h2 = (function({ styleDeclarationCb: e11, mirror: t11, ignoreCSSAttributes: r11, stylesheetManager: n3 }, { win: i3 }) {
      let s3 = i3.CSSStyleDeclaration.prototype.setProperty;
      i3.CSSStyleDeclaration.prototype.setProperty = new Proxy(s3, { apply: tn((i4, o4, a3) => {
        let [l3, c3, u3] = a3;
        if (r11.has(l3)) return s3.apply(o4, [l3, c3, u3]);
        let { id: d3, styleId: h3 } = tI(o4.parentRule?.parentStyleSheet, t11, n3.styleMirror);
        return (d3 && -1 !== d3 || h3 && -1 !== h3) && e11({ id: d3, styleId: h3, set: { property: l3, value: c3, priority: u3 }, index: tM(o4.parentRule) }), i4.apply(o4, a3);
      }) });
      let o3 = i3.CSSStyleDeclaration.prototype.removeProperty;
      return i3.CSSStyleDeclaration.prototype.removeProperty = new Proxy(o3, { apply: tn((i4, s4, a3) => {
        let [l3] = a3;
        if (r11.has(l3)) return o3.apply(s4, [l3]);
        let { id: c3, styleId: u3 } = tI(s4.parentRule?.parentStyleSheet, t11, n3.styleMirror);
        return (c3 && -1 !== c3 || u3 && -1 !== u3) && e11({ id: c3, styleId: u3, remove: { property: l3 }, index: tM(s4.parentRule) }), i4.apply(s4, a3);
      }) }), tn(() => {
        i3.CSSStyleDeclaration.prototype.setProperty = s3, i3.CSSStyleDeclaration.prototype.removeProperty = o3;
      });
    })(e10, { win: n2 }), e10.collectFonts && (p2 = (function({ fontCb: e11, doc: t11 }) {
      let r11 = t11.defaultView;
      if (!r11) return () => {
      };
      let n3 = [], i3 = /* @__PURE__ */ new WeakMap(), s3 = r11.FontFace;
      r11.FontFace = function(e12, t12, r12) {
        let n4 = new s3(e12, t12, r12);
        return i3.set(n4, { family: e12, buffer: "string" != typeof t12, descriptors: r12, fontSource: "string" == typeof t12 ? t12 : JSON.stringify(Array.from(new Uint8Array(t12))) }), n4;
      };
      let o3 = eH(t11.fonts, "add", function(t12) {
        return function(r12) {
          return e4(tn(() => {
            let t13 = i3.get(r12);
            t13 && (e11(t13), i3.delete(r12));
          }), 0), t12.apply(this, [r12]);
        };
      });
      return n3.push(() => {
        r11.FontFace = s3;
      }), n3.push(o3), tn(() => {
        n3.forEach((e12) => e12());
      });
    })(e10)));
    let f2 = (function(e11) {
      let { doc: t11, mirror: r11, blockClass: n3, blockSelector: i3, unblockSelector: s3, selectionCb: o3 } = e11, a3 = true, l3 = tn(() => {
        let e12 = t11.getSelection();
        if (!e12 || a3 && e12?.isCollapsed) return;
        a3 = e12.isCollapsed || false;
        let l4 = [], c3 = e12.rangeCount || 0;
        for (let t12 = 0; t12 < c3; t12++) {
          let { startContainer: o4, startOffset: a4, endContainer: c4, endOffset: u3 } = e12.getRangeAt(t12);
          eY(o4, n3, i3, s3, true) || eY(c4, n3, i3, s3, true) || l4.push({ start: r11.getId(o4), startOffset: a4, end: r11.getId(c4), endOffset: u3 });
        }
        o3({ ranges: l4 });
      });
      return l3(), ez("selectionchange", l3);
    })(e10), m2 = (function({ doc: e11, customElementCb: t11 }) {
      let r11 = e11.defaultView;
      return r11 && r11.customElements ? eH(r11.customElements, "define", function(e12) {
        return function(r12, n3, i3) {
          try {
            t11({ define: { name: r12 } });
          } catch (e13) {
          }
          return e12.apply(this, [r12, n3, i3]);
        };
      }) : () => {
      };
    })(e10), y2 = [];
    for (let t11 of e10.plugins) y2.push(t11.observer(t11.callback, n2, t11.options));
    return tn(() => {
      tv((e11) => e11.reset()), r10?.disconnect(), i2(), s2(), o2(), a2(), l2(), c2(), u2(), d2(), h2(), p2(), f2(), m2(), y2.forEach((e11) => e11());
    });
  }
  function tx(e10) {
    return void 0 !== window[e10];
  }
  function tT(e10) {
    return !!(void 0 !== window[e10] && window[e10].prototype && "insertRule" in window[e10].prototype && "deleteRule" in window[e10].prototype);
  }
  class tD {
    constructor(e10) {
      this.generateIdFn = e10, this.iframeIdToRemoteIdMap = /* @__PURE__ */ new WeakMap(), this.iframeRemoteIdToIdMap = /* @__PURE__ */ new WeakMap();
    }
    getId(e10, t10, r10, n2) {
      let i2 = r10 || this.getIdToRemoteIdMap(e10), s2 = n2 || this.getRemoteIdToIdMap(e10), o2 = i2.get(t10);
      return o2 || (o2 = this.generateIdFn(), i2.set(t10, o2), s2.set(o2, t10)), o2;
    }
    getIds(e10, t10) {
      let r10 = this.getIdToRemoteIdMap(e10), n2 = this.getRemoteIdToIdMap(e10);
      return t10.map((t11) => this.getId(e10, t11, r10, n2));
    }
    getRemoteId(e10, t10, r10) {
      let n2 = r10 || this.getRemoteIdToIdMap(e10);
      if ("number" != typeof t10) return t10;
      let i2 = n2.get(t10);
      return i2 || -1;
    }
    getRemoteIds(e10, t10) {
      let r10 = this.getRemoteIdToIdMap(e10);
      return t10.map((t11) => this.getRemoteId(e10, t11, r10));
    }
    reset(e10) {
      if (!e10) {
        this.iframeIdToRemoteIdMap = /* @__PURE__ */ new WeakMap(), this.iframeRemoteIdToIdMap = /* @__PURE__ */ new WeakMap();
        return;
      }
      this.iframeIdToRemoteIdMap.delete(e10), this.iframeRemoteIdToIdMap.delete(e10);
    }
    getIdToRemoteIdMap(e10) {
      let t10 = this.iframeIdToRemoteIdMap.get(e10);
      return t10 || (t10 = /* @__PURE__ */ new Map(), this.iframeIdToRemoteIdMap.set(e10, t10)), t10;
    }
    getRemoteIdToIdMap(e10) {
      let t10 = this.iframeRemoteIdToIdMap.get(e10);
      return t10 || (t10 = /* @__PURE__ */ new Map(), this.iframeRemoteIdToIdMap.set(e10, t10)), t10;
    }
  }
  class tO {
    constructor() {
      this.crossOriginIframeMirror = new tD(eb), this.crossOriginIframeRootIdMap = /* @__PURE__ */ new WeakMap();
    }
    addIframe() {
    }
    addLoadListener() {
    }
    attachIframe() {
    }
  }
  class tA {
    constructor(e10) {
      this.iframes = /* @__PURE__ */ new WeakMap(), this.crossOriginIframeMap = /* @__PURE__ */ new WeakMap(), this.crossOriginIframeMirror = new tD(eb), this.crossOriginIframeRootIdMap = /* @__PURE__ */ new WeakMap(), this.mutationCb = e10.mutationCb, this.wrappedEmit = e10.wrappedEmit, this.stylesheetManager = e10.stylesheetManager, this.recordCrossOriginIframes = e10.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new tD(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = e10.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this));
    }
    addIframe(e10) {
      this.iframes.set(e10, true);
      let t10 = tc(e10);
      t10 && this.crossOriginIframeMap.set(t10, e10);
    }
    addLoadListener(e10) {
      this.loadListener = e10;
    }
    attachIframe(e10, t10) {
      this.mutationCb({ adds: [{ parentId: this.mirror.getId(e10), nextId: null, node: t10 }], removes: [], texts: [], attributes: [], isAttachIframe: true }), this.recordCrossOriginIframes && tc(e10)?.addEventListener("message", this.handleMessage.bind(this)), this.loadListener?.(e10);
      let r10 = tl(e10);
      r10 && r10.adoptedStyleSheets && r10.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(r10.adoptedStyleSheets, this.mirror.getId(r10));
    }
    handleMessage(e10) {
      if ("rrweb" !== e10.data.type || e10.origin !== e10.data.origin || !e10.source) return;
      let t10 = this.crossOriginIframeMap.get(e10.source);
      if (!t10) return;
      let r10 = this.transformCrossOriginEvent(t10, e10.data.event);
      r10 && this.wrappedEmit(r10, e10.data.isCheckout);
    }
    transformCrossOriginEvent(e10, t10) {
      switch (t10.type) {
        case e7.FullSnapshot: {
          this.crossOriginIframeMirror.reset(e10), this.crossOriginIframeStyleMirror.reset(e10), this.replaceIdOnNode(t10.data.node, e10);
          let r10 = t10.data.node.id;
          return this.crossOriginIframeRootIdMap.set(e10, r10), this.patchRootIdOnNode(t10.data.node, r10), { timestamp: t10.timestamp, type: e7.IncrementalSnapshot, data: { source: e9.Mutation, adds: [{ parentId: this.mirror.getId(e10), nextId: null, node: t10.data.node }], removes: [], texts: [], attributes: [], isAttachIframe: true } };
        }
        case e7.Meta:
        case e7.Load:
        case e7.DomContentLoaded:
          break;
        case e7.Plugin:
          return t10;
        case e7.Custom:
          return this.replaceIds(t10.data.payload, e10, ["id", "parentId", "previousId", "nextId"]), t10;
        case e7.IncrementalSnapshot:
          switch (t10.data.source) {
            case e9.Mutation:
              return t10.data.adds.forEach((t11) => {
                this.replaceIds(t11, e10, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(t11.node, e10);
                let r10 = this.crossOriginIframeRootIdMap.get(e10);
                r10 && this.patchRootIdOnNode(t11.node, r10);
              }), t10.data.removes.forEach((t11) => {
                this.replaceIds(t11, e10, ["parentId", "id"]);
              }), t10.data.attributes.forEach((t11) => {
                this.replaceIds(t11, e10, ["id"]);
              }), t10.data.texts.forEach((t11) => {
                this.replaceIds(t11, e10, ["id"]);
              }), t10;
            case e9.Drag:
            case e9.TouchMove:
            case e9.MouseMove:
              return t10.data.positions.forEach((t11) => {
                this.replaceIds(t11, e10, ["id"]);
              }), t10;
            case e9.ViewportResize:
              return false;
            case e9.MediaInteraction:
            case e9.MouseInteraction:
            case e9.Scroll:
            case e9.CanvasMutation:
            case e9.Input:
              return this.replaceIds(t10.data, e10, ["id"]), t10;
            case e9.StyleSheetRule:
            case e9.StyleDeclaration:
              return this.replaceIds(t10.data, e10, ["id"]), this.replaceStyleIds(t10.data, e10, ["styleId"]), t10;
            case e9.Font:
              return t10;
            case e9.Selection:
              return t10.data.ranges.forEach((t11) => {
                this.replaceIds(t11, e10, ["start", "end"]);
              }), t10;
            case e9.AdoptedStyleSheet:
              return this.replaceIds(t10.data, e10, ["id"]), this.replaceStyleIds(t10.data, e10, ["styleIds"]), t10.data.styles?.forEach((t11) => {
                this.replaceStyleIds(t11, e10, ["styleId"]);
              }), t10;
          }
      }
      return false;
    }
    replace(e10, t10, r10, n2) {
      for (let i2 of n2) (Array.isArray(t10[i2]) || "number" == typeof t10[i2]) && (Array.isArray(t10[i2]) ? t10[i2] = e10.getIds(r10, t10[i2]) : t10[i2] = e10.getId(r10, t10[i2]));
      return t10;
    }
    replaceIds(e10, t10, r10) {
      return this.replace(this.crossOriginIframeMirror, e10, t10, r10);
    }
    replaceStyleIds(e10, t10, r10) {
      return this.replace(this.crossOriginIframeStyleMirror, e10, t10, r10);
    }
    replaceIdOnNode(e10, t10) {
      this.replaceIds(e10, t10, ["id", "rootId"]), "childNodes" in e10 && e10.childNodes.forEach((e11) => {
        this.replaceIdOnNode(e11, t10);
      });
    }
    patchRootIdOnNode(e10, t10) {
      e10.type === ee.Document || e10.rootId || (e10.rootId = t10), "childNodes" in e10 && e10.childNodes.forEach((e11) => {
        this.patchRootIdOnNode(e11, t10);
      });
    }
  }
  class tN {
    init() {
    }
    addShadowRoot() {
    }
    observeAttachShadow() {
    }
    removeShadowRootsFor() {
    }
    reset() {
    }
  }
  class tL {
    constructor(e10) {
      this.shadowDoms = /* @__PURE__ */ new WeakSet(), this.shadowRootTeardowns = /* @__PURE__ */ new Map(), this.restoreHandlers = [], this.mutationCb = e10.mutationCb, this.scrollCb = e10.scrollCb, this.bypassOptions = e10.bypassOptions, this.mirror = e10.mirror, this.init();
    }
    init() {
      this.reset(), this.patchAttachShadow(Element, document);
    }
    addShadowRoot(e10, t10) {
      if (!en(e10) || this.shadowDoms.has(e10)) return;
      this.shadowDoms.add(e10);
      let r10 = [];
      this.shadowRootTeardowns.set(e10, r10), this.bypassOptions.canvasManager.addShadowRoot(e10);
      let n2 = t_({ ...this.bypassOptions, doc: t10, mutationCb: this.mutationCb, mirror: this.mirror, shadowDomManager: this }, e10);
      r10.push(() => (function(e11) {
        let t11 = e11.takeRecords();
        e11.disconnect();
        let r11 = tS.get(e11);
        if (r11) {
          r11.release(t11);
          let n3 = tg.indexOf(r11);
          -1 !== n3 && tg.splice(n3, 1), tS.delete(e11);
        }
      })(n2)), r10.push(tb({ ...this.bypassOptions, scrollCb: this.scrollCb, doc: e10, mirror: this.mirror })), e4(() => {
        this.shadowRootTeardowns.get(e10) === r10 && (e10.adoptedStyleSheets && e10.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(e10.adoptedStyleSheets, this.mirror.getId(e10.host)), r10.push(tC({ mirror: this.mirror, stylesheetManager: this.bypassOptions.stylesheetManager }, e10)));
      }, 0);
    }
    removeShadowRoot(e10) {
      let t10 = this.shadowRootTeardowns.get(e10);
      t10 && (t10.forEach((e11) => {
        try {
          e11();
        } catch (e12) {
        }
      }), this.shadowRootTeardowns.delete(e10)), this.shadowDoms.delete(e10);
    }
    removeShadowRootsFor(e10) {
      if (0 !== this.shadowRootTeardowns.size) {
        if (e1(e10)) {
          let t10 = e10.shadowRoot;
          this.shadowDoms.has(t10) && !e5(e10) && this.removeShadowRoot(t10), this.removeShadowRootsFor(t10);
        }
        e10.childNodes?.forEach((e11) => this.removeShadowRootsFor(e11));
      }
    }
    observeAttachShadow(e10) {
      let t10, r10 = tl(e10), n2 = tc(e10);
      if (r10 && n2) {
        try {
          t10 = n2.Element;
        } catch (e11) {
          return;
        }
        t10 && this.patchAttachShadow(t10, r10);
      }
    }
    patchAttachShadow(e10, t10) {
      let r10 = this;
      this.restoreHandlers.push(eH(e10.prototype, "attachShadow", function(e11) {
        return function(n2) {
          let i2 = e11.call(this, n2);
          return this.shadowRoot && e5(this) && r10.addShadowRoot(this.shadowRoot, t10), i2;
        };
      }));
    }
    reset() {
      this.restoreHandlers.forEach((e10) => {
        try {
          e10();
        } catch (e11) {
        }
      }), this.restoreHandlers = [], this.shadowRootTeardowns.forEach((e10) => {
        e10.forEach((e11) => {
          try {
            e11();
          } catch (e12) {
          }
        });
      }), this.shadowRootTeardowns = /* @__PURE__ */ new Map(), this.shadowDoms = /* @__PURE__ */ new WeakSet(), this.bypassOptions.canvasManager.resetShadowRoots();
    }
  }
  class tP {
    constructor(e10) {
      this.trackedLinkElements = /* @__PURE__ */ new WeakSet(), this.styleMirror = new e2(), this.mutationCb = e10.mutationCb, this.adoptedStyleSheetCb = e10.adoptedStyleSheetCb;
    }
    attachLinkElement(e10, t10) {
      "_cssText" in t10.attributes && this.mutationCb({ adds: [], removes: [], texts: [], attributes: [{ id: t10.id, attributes: t10.attributes }] }), this.trackLinkElement(e10);
    }
    trackLinkElement(e10) {
      this.trackedLinkElements.has(e10) || (this.trackedLinkElements.add(e10), this.trackStylesheetInLinkElement(e10));
    }
    adoptStyleSheets(e10, t10) {
      if (0 === e10.length) return;
      let r10 = { id: t10, styleIds: [] }, n2 = [];
      for (let t11 of e10) {
        let e11;
        this.styleMirror.has(t11) ? e11 = this.styleMirror.getId(t11) : (e11 = this.styleMirror.add(t11), n2.push({ styleId: e11, rules: Array.from(t11.rules || CSSRule, (e12, t12) => ({ rule: es(e12), index: t12 })) })), r10.styleIds.push(e11);
      }
      n2.length > 0 && (r10.styles = n2), this.adoptedStyleSheetCb(r10);
    }
    reset() {
      this.styleMirror.reset(), this.trackedLinkElements = /* @__PURE__ */ new WeakSet();
    }
    trackStylesheetInLinkElement(e10) {
    }
  }
  class tF {
    constructor() {
      this.nodeMap = /* @__PURE__ */ new WeakMap(), this.active = false;
    }
    inOtherBuffer(e10, t10) {
      let r10 = this.nodeMap.get(e10);
      return r10 && Array.from(r10).some((e11) => e11 !== t10);
    }
    add(e10, t10) {
      this.active || (this.active = true, (function(...e11) {
        e6("requestAnimationFrame")(...e11);
      })(() => {
        this.nodeMap = /* @__PURE__ */ new WeakMap(), this.active = false;
      })), this.nodeMap.set(e10, (this.nodeMap.get(e10) || /* @__PURE__ */ new Set()).add(t10));
    }
    destroy() {
    }
  }
  try {
    if (2 !== Array.from([1], (e10) => 2 * e10)[0]) {
      let e10 = document.createElement("iframe");
      document.body.appendChild(e10), Array.from = e10.contentWindow?.Array.from || Array.from, document.body.removeChild(e10);
    }
  } catch (e10) {
    console.debug("Unable to override Array.from", e10);
  }
  let tB = new eo();
  function tU(e10 = {}) {
    let { emit: t10, checkoutEveryNms: r10, checkoutEveryNth: o2, blockClass: a2 = "rr-block", blockSelector: l2 = null, unblockSelector: c2 = null, ignoreClass: u2 = "rr-ignore", ignoreSelector: d2 = null, maskAllText: h2 = false, maskTextClass: p2 = "rr-mask", unmaskTextClass: f2 = null, maskTextSelector: m2 = null, unmaskTextSelector: y2 = null, inlineStylesheet: g2 = true, maskAllInputs: v2, maskInputOptions: S2, slimDOMOptions: w2, maskAttributeFn: _2, maskInputFn: b2, maskTextFn: k2, maxCanvasSize: E2 = null, packFn: M2, sampling: I2 = {}, dataURLOptions: C2 = {}, mousemoveWait: R2, recordDOM: x2 = true, recordCanvas: T2 = false, recordCrossOriginIframes: D2 = false, recordAfter: O2 = "DOMContentLoaded" === e10.recordAfter ? e10.recordAfter : "load", userTriggeredOnInput: A2 = false, collectFonts: N2 = false, inlineImages: L2 = false, plugins: P2, keepIframeSrcFn: F2 = () => false, ignoreCSSAttributes: B2 = /* @__PURE__ */ new Set([]), errorHandler: U2, onMutation: z2, getCanvasManager: W2 } = e10;
    n = U2;
    let j2 = !D2 || window.parent === window, $2 = false;
    if (!j2) try {
      window.parent.document && ($2 = false);
    } catch (e11) {
      $2 = true;
    }
    if (j2 && !t10) throw Error("emit function is required");
    if (!j2 && !$2) return () => {
    };
    void 0 !== R2 && void 0 === I2.mousemove && (I2.mousemove = R2), tB.reset();
    let H2 = true === v2 ? { color: true, date: true, "datetime-local": true, email: true, month: true, number: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true, hidden: true, textarea: true, select: true, radio: true, checkbox: true } : void 0 !== S2 ? S2 : {}, q2 = true === w2 || "all" === w2 ? { script: true, comment: true, headFavicon: true, headWhitespace: true, headMetaSocial: true, headMetaRobots: true, headMetaHttpEquiv: true, headMetaVerification: true, headMetaAuthorship: "all" === w2, headMetaDescKeywords: "all" === w2 } : w2 || {};
    !(function(e11 = window) {
      "NodeList" in e11 && !e11.NodeList.prototype.forEach && (e11.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in e11 && !e11.DOMTokenList.prototype.forEach && (e11.DOMTokenList.prototype.forEach = Array.prototype.forEach), Node.prototype.contains || (Node.prototype.contains = (...e12) => {
        let t11 = e12[0];
        if (!(0 in e12)) throw TypeError("1 argument is required");
        do
          if (this === t11) return true;
        while (t11 = t11 && t11.parentNode);
        return false;
      });
    })();
    let V2 = 0, K2 = 0, J2 = 0, G2 = (e11) => {
      for (let t11 of P2 || []) t11.eventProcessor && (e11 = t11.eventProcessor(e11));
      return M2 && !$2 && (e11 = M2(e11)), e11;
    };
    i = (e11, n2) => {
      if (e11.timestamp = eq(), tg[0]?.isFrozen() && e11.type !== e7.FullSnapshot && (e11.type !== e7.IncrementalSnapshot || e11.data.source !== e9.Mutation) && tv((e12) => e12.unfreeze()), j2) t10?.(G2(e11), n2);
      else if ($2) {
        let t11 = { type: "rrweb", event: G2(e11), origin: window.location.origin, isCheckout: n2 };
        window.parent.postMessage(t11, "*");
      }
      if (e11.type === e7.FullSnapshot) V2 = e11.timestamp, K2 = 0, J2 = 0;
      else if (e11.type === e7.IncrementalSnapshot) {
        if (e11.data.source === e9.Mutation && e11.data.isAttachIframe) return;
        K2++;
        let t11 = o2 && K2 >= o2, n3 = r10 && V2 && e11.timestamp - V2 > r10;
        (t11 || n3) && ei2(true);
      }
    };
    let Y2 = (e11) => {
      i({ type: e7.IncrementalSnapshot, data: { source: e9.Mutation, ...e11 } });
    }, X2 = (e11) => i({ type: e7.IncrementalSnapshot, data: { source: e9.Scroll, ...e11 } }), Q2 = (e11) => i({ type: e7.IncrementalSnapshot, data: { source: e9.CanvasMutation, ...e11 } }), Z2 = new tP({ mutationCb: Y2, adoptedStyleSheetCb: (e11) => i({ type: e7.IncrementalSnapshot, data: { source: e9.AdoptedStyleSheet, ...e11 } }) }), ee2 = "boolean" == typeof __RRWEB_EXCLUDE_IFRAME__ && __RRWEB_EXCLUDE_IFRAME__ ? new tO() : new tA({ mirror: tB, mutationCb: Y2, stylesheetManager: Z2, recordCrossOriginIframes: D2, wrappedEmit: i });
    for (let e11 of P2 || []) e11.getMirror && e11.getMirror({ nodeMirror: tB, crossOriginIframeMirror: ee2.crossOriginIframeMirror, crossOriginIframeStyleMirror: ee2.crossOriginIframeStyleMirror });
    let et2 = new tF(), er2 = (function(e11, t11) {
      try {
        return e11 ? e11(t11) : new ta();
      } catch {
        return console.warn("Unable to initialize CanvasManager"), new ta();
      }
    })(W2, { mirror: tB, win: window, mutationCb: (e11) => i({ type: e7.IncrementalSnapshot, data: { source: e9.CanvasMutation, ...e11 } }), recordCanvas: T2, blockClass: a2, blockSelector: l2, unblockSelector: c2, maxCanvasSize: E2, sampling: I2.canvas, dataURLOptions: C2, errorHandler: U2 }), en2 = "boolean" == typeof __RRWEB_EXCLUDE_SHADOW_DOM__ && __RRWEB_EXCLUDE_SHADOW_DOM__ ? new tN() : new tL({ mutationCb: Y2, scrollCb: X2, bypassOptions: { onMutation: z2, blockClass: a2, blockSelector: l2, unblockSelector: c2, maskAllText: h2, maskTextClass: p2, unmaskTextClass: f2, maskTextSelector: m2, unmaskTextSelector: y2, inlineStylesheet: g2, maskInputOptions: H2, dataURLOptions: C2, maskAttributeFn: _2, maskTextFn: k2, maskInputFn: b2, recordCanvas: T2, inlineImages: L2, sampling: I2, slimDOMOptions: q2, iframeManager: ee2, stylesheetManager: Z2, canvasManager: er2, keepIframeSrcFn: F2, processedNodeManager: et2, ignoreCSSAttributes: B2 }, mirror: tB }), ei2 = (e11 = false) => {
      if (!x2) return;
      i({ type: e7.Meta, data: { href: window.location.href, width: eJ(), height: eK() } }, e11), Z2.reset(), en2.init(), tv((e12) => e12.lock());
      let t11 = false;
      try {
        let e12 = (function(e13, t12) {
          let { mirror: r11 = new eo(), blockClass: n2 = "rr-block", blockSelector: i2 = null, unblockSelector: s2 = null, maskAllText: o3 = false, maskTextClass: a3 = "rr-mask", unmaskTextClass: l3 = null, maskTextSelector: c3 = null, unmaskTextSelector: u3 = null, inlineStylesheet: d3 = true, inlineImages: h3 = false, recordCanvas: p3 = false, maskAllInputs: f3 = false, maskAttributeFn: m3, maskTextFn: y3, maskInputFn: g3, slimDOM: v3 = false, dataURLOptions: S3, preserveWhiteSpace: w3, onSerialize: _3, onIframeLoad: b3, iframeLoadTimeout: k3, onBlockedImageLoad: E3, onStylesheetLoad: M3, stylesheetLoadTimeout: I3, keepIframeSrcFn: C3 = () => false, ignoreCSSAttributes: R3 = /* @__PURE__ */ new Set([]) } = t12 || {};
          return eU(e13, { doc: e13, mirror: r11, blockClass: n2, blockSelector: i2, unblockSelector: s2, maskAllText: o3, maskTextClass: a3, unmaskTextClass: l3, maskTextSelector: c3, unmaskTextSelector: u3, skipChild: false, inlineStylesheet: d3, maskInputOptions: true === f3 ? { color: true, date: true, "datetime-local": true, email: true, month: true, number: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true, hidden: true, textarea: true, select: true } : false === f3 ? {} : f3, maskAttributeFn: m3, maskTextFn: y3, maskInputFn: g3, slimDOMOptions: true === v3 || "all" === v3 ? { script: true, comment: true, headFavicon: true, headWhitespace: true, headMetaDescKeywords: "all" === v3, headMetaSocial: true, headMetaRobots: true, headMetaHttpEquiv: true, headMetaAuthorship: true, headMetaVerification: true } : false === v3 ? {} : v3, dataURLOptions: S3, inlineImages: h3, recordCanvas: p3, preserveWhiteSpace: w3, onSerialize: _3, onIframeLoad: b3, iframeLoadTimeout: k3, onBlockedImageLoad: E3, onStylesheetLoad: M3, stylesheetLoadTimeout: I3, keepIframeSrcFn: C3, newlyAddedElement: false, ignoreCSSAttributes: R3 });
        })(document, { mirror: tB, blockClass: a2, blockSelector: l2, unblockSelector: c2, maskAllText: h2, maskTextClass: p2, unmaskTextClass: f2, maskTextSelector: m2, unmaskTextSelector: y2, inlineStylesheet: g2, maskAllInputs: H2, maskAttributeFn: _2, maskInputFn: b2, maskTextFn: k2, slimDOM: q2, dataURLOptions: C2, recordCanvas: T2, inlineImages: L2, onSerialize: (e13) => {
          eZ(e13, tB) && ee2.addIframe(e13), e0(e13, tB) && Z2.trackLinkElement(e13), e1(e13) && en2.addShadowRoot(e13.shadowRoot, document);
        }, onIframeLoad: (e13, t12) => {
          ee2.attachIframe(e13, t12);
          let r11 = tc(e13);
          r11 && er2.addWindow(r11), en2.observeAttachShadow(e13);
        }, onStylesheetLoad: (e13, t12) => {
          Z2.attachLinkElement(e13, t12);
        }, onBlockedImageLoad: (e13, t12, { width: r11, height: n2 }) => {
          Y2({ adds: [], removes: [], texts: [], attributes: [{ id: t12.id, attributes: { style: { width: `${r11}px`, height: `${n2}px` } } }] });
        }, keepIframeSrcFn: F2, ignoreCSSAttributes: B2 });
        if (!e12) return console.warn("Failed to snapshot the document");
        i({ type: e7.FullSnapshot, data: { node: e12, initialOffset: eV(window) } }), t11 = true;
      } finally {
        if (!t11) {
          if (J2++, r10) {
            let e12 = Math.min(1e3 * 2 ** (J2 - 1), r10);
            V2 = eq() - r10 + e12;
          }
          K2 = 0;
        }
        tv((e12) => e12.unlock());
      }
      document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Z2.adoptStyleSheets(document.adoptedStyleSheets, tB.getId(document));
    };
    s = ei2;
    try {
      let e11 = [], t11 = (e12) => tn(tR)({ onMutation: z2, mutationCb: Y2, mousemoveCb: (e13, t12) => i({ type: e7.IncrementalSnapshot, data: { source: t12, positions: e13 } }), mouseInteractionCb: (e13) => i({ type: e7.IncrementalSnapshot, data: { source: e9.MouseInteraction, ...e13 } }), scrollCb: X2, viewportResizeCb: (e13) => i({ type: e7.IncrementalSnapshot, data: { source: e9.ViewportResize, ...e13 } }), inputCb: (e13) => i({ type: e7.IncrementalSnapshot, data: { source: e9.Input, ...e13 } }), mediaInteractionCb: (e13) => i({ type: e7.IncrementalSnapshot, data: { source: e9.MediaInteraction, ...e13 } }), styleSheetRuleCb: (e13) => i({ type: e7.IncrementalSnapshot, data: { source: e9.StyleSheetRule, ...e13 } }), styleDeclarationCb: (e13) => i({ type: e7.IncrementalSnapshot, data: { source: e9.StyleDeclaration, ...e13 } }), canvasMutationCb: Q2, fontCb: (e13) => i({ type: e7.IncrementalSnapshot, data: { source: e9.Font, ...e13 } }), selectionCb: (e13) => {
        i({ type: e7.IncrementalSnapshot, data: { source: e9.Selection, ...e13 } });
      }, customElementCb: (e13) => {
        i({ type: e7.IncrementalSnapshot, data: { source: e9.CustomElement, ...e13 } });
      }, blockClass: a2, ignoreClass: u2, ignoreSelector: d2, maskAllText: h2, maskTextClass: p2, unmaskTextClass: f2, maskTextSelector: m2, unmaskTextSelector: y2, maskInputOptions: H2, inlineStylesheet: g2, sampling: I2, recordDOM: x2, recordCanvas: T2, inlineImages: L2, userTriggeredOnInput: A2, collectFonts: N2, doc: e12, maskAttributeFn: _2, maskInputFn: b2, maskTextFn: k2, keepIframeSrcFn: F2, blockSelector: l2, unblockSelector: c2, slimDOMOptions: q2, dataURLOptions: C2, mirror: tB, iframeManager: ee2, stylesheetManager: Z2, shadowDomManager: en2, processedNodeManager: et2, canvasManager: er2, ignoreCSSAttributes: B2, plugins: P2?.filter((e13) => e13.observer)?.map((e13) => ({ observer: e13.observer, options: e13.options, callback: (t12) => i({ type: e7.Plugin, data: { plugin: e13.name, payload: t12 } }) })) || [] }, {});
      ee2.addLoadListener((r12) => {
        try {
          e11.push(t11(r12.contentDocument));
        } catch (e12) {
          console.warn(e12);
        }
      });
      let r11 = () => {
        ei2(), e11.push(t11(document));
      };
      return "interactive" === document.readyState || "complete" === document.readyState ? r11() : (e11.push(ez("DOMContentLoaded", () => {
        i({ type: e7.DomContentLoaded, data: {} }), "DOMContentLoaded" === O2 && r11();
      })), e11.push(ez("load", () => {
        i({ type: e7.Load, data: {} }), "load" === O2 && r11();
      }, window))), () => {
        e11.forEach((e12) => e12()), et2.destroy(), s = void 0, n = void 0;
      };
    } catch (e11) {
      console.warn(e11);
    }
  }
  function tz(e10) {
    return e10 > 9999999999 ? e10 : 1e3 * e10;
  }
  function tW(e10) {
    return e10 > 9999999999 ? e10 / 1e3 : e10;
  }
  function tj(e10, t10) {
    "sentry.transaction" !== t10.category && (["ui.click", "ui.input"].includes(t10.category) ? e10.triggerUserActivity() : e10.checkAndHandleExpiredSession(), e10.addUpdate(() => (e10.throttledAddEvent({ type: e7.Custom, timestamp: 1e3 * (t10.timestamp || 0), data: { tag: "breadcrumb", payload: (0, w.S)(t10, 10, 1e3) } }), "console" === t10.category)));
  }
  function t$(e10) {
    return e10.closest("button,a") || e10;
  }
  function tH(e10) {
    let t10 = tq(e10);
    return t10 && t10 instanceof Element ? t$(t10) : t10;
  }
  function tq(e10) {
    var t10;
    return (t10 = e10, (0, _.t)(t10) && "target" in t10) ? e10.target : e10;
  }
  tU.mirror = tB, tU.takeFullSnapshot = function(e10) {
    if (!s) throw Error("please take full snapshot after start recording");
    s(e10);
  }, (y = v || (v = {}))[y.NotStarted = 0] = "NotStarted", y[y.Running = 1] = "Running", y[y.Stopped = 2] = "Stopped";
  let tV = /* @__PURE__ */ new Set([e9.Mutation, e9.StyleSheetRule, e9.StyleDeclaration, e9.AdoptedStyleSheet, e9.CanvasMutation, e9.Selection, e9.MediaInteraction]);
  class tK {
    constructor(e10, t10, r10 = tj) {
      this._lastMutation = 0, this._lastScroll = 0, this._clicks = [], this._timeout = t10.timeout / 1e3, this._threshold = t10.threshold / 1e3, this._scrollTimeout = t10.scrollTimeout / 1e3, this._replay = e10, this._ignoreSelector = t10.ignoreSelector, this._addBreadcrumbEvent = r10;
    }
    addListeners() {
      var e10;
      let t10 = (e10 = () => {
        this._lastMutation = tG();
      }, o || (o = [], (0, b.Q)(G, "open", function(e11) {
        return function(...t11) {
          if (o) try {
            o.forEach((e12) => e12());
          } catch {
          }
          return e11.apply(G, t11);
        };
      })), o.push(e10), () => {
        let t11 = o ? o.indexOf(e10) : -1;
        t11 > -1 && o.splice(t11, 1);
      });
      this._teardown = () => {
        t10(), this._clicks = [], this._lastMutation = 0, this._lastScroll = 0;
      };
    }
    removeListeners() {
      this._teardown && this._teardown(), this._checkClickTimeout && clearTimeout(this._checkClickTimeout);
    }
    handleClick(e10, t10) {
      var r10, n2, i2;
      if (r10 = t10, n2 = this._ignoreSelector, !tJ.includes(r10.tagName) || "INPUT" === r10.tagName && !["submit", "button"].includes(r10.getAttribute("type") || "") || "A" === r10.tagName && (r10.hasAttribute("download") || r10.hasAttribute("target") && "_self" !== r10.getAttribute("target")) || n2 && r10.matches(n2) || !((i2 = e10).data && "number" == typeof i2.data.nodeId && i2.timestamp)) return;
      let s2 = { timestamp: tW(e10.timestamp), clickBreadcrumb: e10, clickCount: 0, node: t10 };
      this._clicks.some((e11) => e11.node === s2.node && 1 > Math.abs(e11.timestamp - s2.timestamp)) || (this._clicks.push(s2), 1 === this._clicks.length && this._scheduleCheckClicks());
    }
    registerMutation(e10 = Date.now()) {
      this._lastMutation = tW(e10);
    }
    registerScroll(e10 = Date.now()) {
      this._lastScroll = tW(e10);
    }
    registerClick(e10) {
      let t10 = t$(e10);
      this._handleMultiClick(t10);
    }
    _handleMultiClick(e10) {
      this._getClicks(e10).forEach((e11) => {
        e11.clickCount++;
      });
    }
    _getClicks(e10) {
      return this._clicks.filter((t10) => t10.node === e10);
    }
    _checkClicks() {
      let e10 = [], t10 = tG();
      for (let r10 of (this._clicks.forEach((r11) => {
        void 0 === r11.mutationAfter && this._lastMutation && (r11.mutationAfter = r11.timestamp <= this._lastMutation ? this._lastMutation - r11.timestamp : void 0), void 0 === r11.scrollAfter && this._lastScroll && (r11.scrollAfter = r11.timestamp <= this._lastScroll ? this._lastScroll - r11.timestamp : void 0), r11.timestamp + this._timeout <= t10 && e10.push(r11);
      }), e10)) {
        let e11 = this._clicks.indexOf(r10);
        e11 > -1 && (this._generateBreadcrumbs(r10), this._clicks.splice(e11, 1));
      }
      this._clicks.length && this._scheduleCheckClicks();
    }
    _generateBreadcrumbs(e10) {
      let t10 = this._replay, r10 = void 0 !== e10.scrollAfter && e10.scrollAfter <= this._scrollTimeout, n2 = void 0 !== e10.mutationAfter && e10.mutationAfter <= this._threshold, { clickCount: i2, clickBreadcrumb: s2 } = e10;
      if (!r10 && !n2) {
        let r11 = 1e3 * Math.min(e10.mutationAfter || this._timeout, this._timeout), n3 = r11 < 1e3 * this._timeout ? "mutation" : "timeout", o2 = { type: "default", message: s2.message, timestamp: s2.timestamp, category: "ui.slowClickDetected", data: { ...s2.data, url: G.location.href, route: t10.getCurrentRoute(), timeAfterClickMs: r11, endReason: n3, clickCount: i2 || 1 } };
        this._addBreadcrumbEvent(t10, o2);
        return;
      }
      if (i2 > 1) {
        let e11 = { type: "default", message: s2.message, timestamp: s2.timestamp, category: "ui.multiClick", data: { ...s2.data, url: G.location.href, route: t10.getCurrentRoute(), clickCount: i2, metric: true } };
        this._addBreadcrumbEvent(t10, e11);
      }
    }
    _scheduleCheckClicks() {
      this._checkClickTimeout && clearTimeout(this._checkClickTimeout), this._checkClickTimeout = (0, W.Q)(() => this._checkClicks(), 1e3);
    }
  }
  let tJ = ["A", "BUTTON", "INPUT"];
  function tG() {
    return Date.now() / 1e3;
  }
  function tY(e10) {
    return { timestamp: Date.now() / 1e3, type: "default", ...e10 };
  }
  var tX = ((g = tX || {})[g.Document = 0] = "Document", g[g.DocumentType = 1] = "DocumentType", g[g.Element = 2] = "Element", g[g.Text = 3] = "Text", g[g.CDATA = 4] = "CDATA", g[g.Comment = 5] = "Comment", g);
  let tQ = /* @__PURE__ */ new Set(["id", "class", "aria-label", "role", "name", "alt", "title", "data-test-id", "data-testid", "disabled", "aria-disabled", "data-sentry-component"]), tZ = /* @__PURE__ */ new Set([...tQ, "data-sentry-element"]);
  function t0(e10, t10) {
    let r10 = tU.mirror.getId(e10), n2 = r10 && tU.mirror.getNode(r10), i2 = n2 && tU.mirror.getMeta(n2), s2 = i2 && i2.type === tX.Element ? i2 : null;
    return { message: t10, data: s2 ? { nodeId: r10, node: { id: r10, tagName: s2.tagName, textContent: Array.from(s2.childNodes).map((e11) => e11.type === tX.Text && e11.textContent).filter(Boolean).map((e11) => e11.trim()).join(""), attributes: (function(e11) {
      let t11 = {};
      for (let r11 in e11) if (tQ.has(r11)) {
        let n3 = r11;
        ("data-testid" === r11 || "data-test-id" === r11) && (n3 = "testId"), t11[n3] = e11[r11];
      }
      return !t11["data-sentry-component"] && e11["data-sentry-element"] && (t11["data-sentry-component"] = e11["data-sentry-element"]), t11;
    })(s2.attributes) } } : {} };
  }
  let t1 = { resource: function(e10) {
    let { entryType: t10, initiatorType: r10, name: n2, responseEnd: i2, startTime: s2, decodedBodySize: o2, encodedBodySize: a2, responseStatus: l2, transferSize: c2 } = e10;
    return ["fetch", "xmlhttprequest"].includes(r10) ? null : { type: `${t10}.${r10}`, start: t5(s2), end: t5(i2, s2), name: n2, data: { size: c2, statusCode: l2, decodedBodySize: o2, encodedBodySize: a2 } };
  }, paint: function(e10) {
    let { duration: t10, entryType: r10, name: n2, startTime: i2 } = e10, s2 = t5(i2);
    return { type: r10, name: n2, start: s2, end: s2 + t10, data: void 0 };
  }, navigation: function(e10) {
    let { entryType: t10, name: r10, decodedBodySize: n2, duration: i2, domComplete: s2, encodedBodySize: o2, domContentLoadedEventStart: a2, domContentLoadedEventEnd: l2, domInteractive: c2, loadEventStart: u2, loadEventEnd: d2, redirectCount: h2, startTime: p2, transferSize: f2, type: m2 } = e10;
    return 0 === i2 ? null : { type: `${t10}.${m2}`, start: t5(p2), end: t5(s2, p2), name: r10, data: { size: f2, decodedBodySize: n2, encodedBodySize: o2, duration: i2, domInteractive: c2, domContentLoadedEventStart: a2, domContentLoadedEventEnd: l2, loadEventStart: u2, loadEventEnd: d2, domComplete: s2, redirectCount: h2 } };
  } };
  function t2(e10, t10) {
    return ({ metric: r10 }) => void t10.replayPerformanceEntries.push(e10(r10));
  }
  function t3(e10) {
    let t10 = t1[e10.entryType];
    return t10 ? t10(e10) : null;
  }
  function t5(e10, t10 = e10) {
    return (0, k.f)(e10, t10);
  }
  function t8(e10) {
    let t10 = e10.entries[e10.entries.length - 1];
    return t7(e10, "largest-contentful-paint", t10?.element ? [t10.element] : void 0);
  }
  function t6(e10) {
    let t10 = [], r10 = [];
    for (let n2 of e10.entries) if (void 0 !== n2.sources) {
      let e11 = [];
      for (let t11 of n2.sources) if (t11.node) {
        r10.push(t11.node);
        let n3 = tU.mirror.getId(t11.node);
        n3 && e11.push(n3);
      }
      t10.push({ value: n2.value, nodeIds: e11.length ? e11 : void 0 });
    }
    return t7(e10, "cumulative-layout-shift", r10, t10);
  }
  function t4(e10) {
    let t10 = e10.entries[e10.entries.length - 1];
    return t7(e10, "interaction-to-next-paint", t10?.target ? [t10.target] : void 0);
  }
  function t7(e10, t10, r10, n2) {
    let i2 = e10.value, s2 = e10.rating, o2 = e10.entries[e10.entries.length - 1], a2 = t5(o2?.startTime ?? (e10.navigationStartTime ?? 0) + i2);
    return { type: "web-vital", name: t10, start: a2, end: a2, data: { value: i2, size: i2, rating: s2, nodeIds: r10 ? r10.map((e11) => tU.mirror.getId(e11)) : void 0, attributions: n2 } };
  }
  let t9 = "u" < typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__, re = ["log", "warn", "error"], rt = "[Replay] ";
  function rr(e10, t10 = "info") {
    (0, C.f)({ category: "console", data: { logger: "replay" }, level: t10, message: `${rt}${e10}` }, { level: t10 });
  }
  let rn = (a = false, l = false, c = { exception: () => void 0, infoTick: () => void 0, setConfig: (e10) => {
    a = !!e10.captureExceptions, l = !!e10.traceInternals;
  } }, t9 ? (re.forEach((e10) => {
    c[e10] = (...t10) => {
      E.h[e10](rt, ...t10), l && rr(t10.join(""), (0, M.f)(e10));
    };
  }), c.exception = (e10, ...t10) => {
    t10.length && c.error && c.error(...t10), E.h.error(rt, e10), a ? (0, I.y)(e10, { mechanism: { handled: true, type: "auto.function.replay.debug" } }) : l && rr(e10, "error");
  }, c.infoTick = (...e10) => {
    E.h.log(rt, ...e10), l && setTimeout(() => rr(e10[0]), 0);
  }) : re.forEach((e10) => {
    c[e10] = () => void 0;
  }), c);
  class ri extends Error {
    constructor() {
      super("Event buffer exceeded maximum size of 20000000.");
    }
  }
  class rs extends Error {
    constructor() {
      super("Worker destroyed");
    }
  }
  class ro {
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
    async addEvent(e10) {
      let t10 = JSON.stringify(e10).length;
      if (this._totalSize += t10, this._totalSize > 2e7) throw new ri();
      this.events.push(e10);
    }
    finish() {
      return new Promise((e10) => {
        let t10 = this.events;
        this.clear(), e10(JSON.stringify(t10));
      });
    }
    clear() {
      this.events = [], this._totalSize = 0, this.hasCheckout = false;
    }
    getEarliestTimestamp() {
      let e10 = null;
      for (let { timestamp: t10 } of this.events) (null === e10 || t10 < e10) && (e10 = t10);
      return null === e10 ? e10 : tz(e10);
    }
  }
  class ra {
    constructor(e10) {
      this._onMessage = ({ data: e11 }) => {
        if ("number" != typeof e11.id) return;
        let t10 = this._pending.get(e11.id);
        if (t10 && t10.method === e11.method) {
          if (this._pending.delete(e11.id), !e11.success) {
            t9 && rn.error("Error in compression worker: ", e11.response), t10.reject(Error("Error in compression worker"));
            return;
          }
          t10.resolve(e11.response);
        }
      }, this._worker = e10, this._id = 0, this._pending = /* @__PURE__ */ new Map(), this._worker.addEventListener("message", this._onMessage);
    }
    ensureReady() {
      return this._ensureReadyPromise || (this._ensureReadyPromise = new Promise((e10, t10) => {
        this._worker.addEventListener("message", ({ data: r10 }) => {
          r10.success ? e10() : (t9 && rn.warn("Received worker message with unsuccessful status", r10), t10(Error("Received worker message with unsuccessful status")));
        }, { once: true }), this._worker.addEventListener("error", (e11) => {
          t9 && rn.warn("Failed to load Replay compression worker", e11), t10(Error(`Failed to load Replay compression worker: ${e11 instanceof ErrorEvent && e11.message ? e11.message : "Unknown error. This can happen due to CSP policy restrictions, network issues, or the worker script failing to load."}`));
        }, { once: true });
      })), this._ensureReadyPromise;
    }
    destroy() {
      t9 && rn.log("Destroying compression worker"), this._worker.removeEventListener("message", this._onMessage), this._pending.forEach((e10) => e10.reject(new rs())), this._pending.clear(), this._worker.terminate();
    }
    postMessage(e10, t10) {
      let r10 = this._getAndIncrementId();
      return new Promise((n2, i2) => {
        this._pending.set(r10, { method: e10, resolve: n2, reject: i2 });
        try {
          this._worker.postMessage({ id: r10, method: e10, arg: t10 });
        } catch (e11) {
          this._pending.delete(r10), i2(e11);
        }
      });
    }
    _getAndIncrementId() {
      return this._id++;
    }
  }
  class rl {
    constructor(e10) {
      this._worker = new ra(e10), this._earliestTimestamp = null, this._totalSize = 0, this.hasCheckout = false, this.waitForCheckout = false;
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
    addEvent(e10) {
      let t10 = tz(e10.timestamp);
      (!this._earliestTimestamp || t10 < this._earliestTimestamp) && (this._earliestTimestamp = t10);
      let r10 = JSON.stringify(e10);
      return (this._totalSize += r10.length, this._totalSize > 2e7) ? Promise.reject(new ri()) : this._sendEventToWorker(r10);
    }
    finish() {
      return this._finishRequest();
    }
    clear() {
      this._earliestTimestamp = null, this._totalSize = 0, this.hasCheckout = false, this._worker.postMessage("clear").then(null, (e10) => {
        t9 && rn.exception(e10, 'Sending "clear" message to worker failed', e10);
      });
    }
    getEarliestTimestamp() {
      return this._earliestTimestamp;
    }
    _sendEventToWorker(e10) {
      return this._worker.postMessage("addEvent", e10);
    }
    async _finishRequest() {
      let e10 = await this._worker.postMessage("finish");
      return this._earliestTimestamp = null, this._totalSize = 0, e10;
    }
  }
  class rc {
    constructor(e10) {
      this._fallback = new ro(), this._compression = new rl(e10), this._used = this._fallback, this._ensureWorkerIsLoadedPromise = this._ensureWorkerIsLoaded();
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
    set hasCheckout(e10) {
      this._used.hasCheckout = e10;
    }
    set waitForCheckout(e10) {
      this._used.waitForCheckout = e10;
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
    addEvent(e10) {
      return this._used.addEvent(e10);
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
      } catch (e10) {
        t9 && rn.exception(e10, "Failed to load the compression worker, falling back to simple buffer");
        return;
      }
      await this._switchToCompressionWorker();
    }
    async _switchToCompressionWorker() {
      let { events: e10, hasCheckout: t10, waitForCheckout: r10 } = this._fallback, n2 = [];
      for (let t11 of e10) n2.push(this._compression.addEvent(t11));
      this._compression.hasCheckout = t10, this._compression.waitForCheckout = r10, this._used = this._compression;
      try {
        await Promise.all(n2), this._fallback.clear();
      } catch (e11) {
        if (e11 instanceof rs) return;
        t9 && rn.exception(e11, "Failed to add events when switching buffers.");
      }
    }
  }
  function ru() {
    try {
      return "sessionStorage" in G && !!G.sessionStorage;
    } catch {
      return false;
    }
  }
  function rd(e10) {
    return void 0 !== e10 && Math.random() < e10;
  }
  function rh(e10) {
    if (ru()) try {
      G.sessionStorage.setItem(Y, JSON.stringify(e10));
    } catch {
    }
  }
  function rp(e10) {
    let t10 = Date.now(), r10 = e10.id || (0, R.c)(), n2 = e10.started || t10, i2 = e10.lastActivity || t10, s2 = e10.segmentId || 0, o2 = e10.sampled;
    return { id: r10, started: n2, lastActivity: i2, segmentId: s2, sampled: o2, previousSessionId: e10.previousSessionId, dirty: e10.dirty || false };
  }
  function rf({ sessionSampleRate: e10, allowBuffering: t10, stickySession: r10 = false }, { previousSessionId: n2 } = {}) {
    let i2 = rp({ sampled: rd(e10) ? "session" : !!t10 && "buffer", previousSessionId: n2 });
    return r10 && rh(i2), i2;
  }
  function rm(e10, t10, r10 = +/* @__PURE__ */ new Date()) {
    return null === e10 || void 0 === t10 || t10 < 0 || 0 !== t10 && e10 + t10 <= r10;
  }
  function ry(e10, { sessionIdleExpire: t10, maxReplayDuration: r10 }) {
    return !!(function(e11, { maxReplayDuration: t11, sessionIdleExpire: r11, targetTime: n2 = Date.now() }) {
      return rm(e11.started, t11, n2) || rm(e11.lastActivity, r11, n2);
    })(e10, { sessionIdleExpire: t10, maxReplayDuration: r10 }) && ("buffer" !== e10.sampled || 0 !== e10.segmentId);
  }
  function rg({ sessionIdleExpire: e10, maxReplayDuration: t10, previousSessionId: r10 }, n2) {
    let i2 = n2.stickySession && (function() {
      if (!ru()) return null;
      try {
        let e11 = G.sessionStorage.getItem(Y);
        if (!e11) return null;
        let t11 = JSON.parse(e11);
        return t9 && rn.infoTick("Loading existing session"), rp(t11);
      } catch {
        return null;
      }
    })();
    return i2 ? ry(i2, { sessionIdleExpire: e10, maxReplayDuration: t10 }) ? (t9 && rn.infoTick("Session in sessionStorage is expired, creating new one..."), rf(n2, { previousSessionId: i2.id })) : i2 : (t9 && rn.infoTick("Creating new session"), rf(n2, { previousSessionId: r10 }));
  }
  function rv(e10, t10, r10) {
    return !!rw(e10, t10) && (rS(e10, t10, r10), true);
  }
  async function rS(e10, t10, r10) {
    let { eventBuffer: n2 } = e10;
    if (!n2 || n2.waitForCheckout && !r10) return null;
    let i2 = "buffer" === e10.recordingMode;
    try {
      r10 && i2 && n2.clear(), r10 && (n2.hasCheckout = true, n2.waitForCheckout = false);
      let s2 = e10.getOptions(), o2 = (function(e11, t11) {
        try {
          if ("function" == typeof t11 && e11.type === e7.Custom) return t11(e11);
        } catch (e12) {
          return t9 && rn.exception(e12, "An error occurred in the `beforeAddRecordingEvent` callback, skipping the event..."), null;
        }
        return e11;
      })(t10, s2.beforeAddRecordingEvent);
      if (!o2) return;
      return await n2.addEvent(o2);
    } catch (s2) {
      if (!e10.isEnabled()) return e10.handleException(s2), null;
      let t11 = s2 && s2 instanceof ri, r11 = (0, x.l)();
      if (r11 && r11.recordDroppedEvent(t11 ? "buffer_overflow" : "internal_sdk_error", "replay"), t11 && i2) return n2.clear(), n2.waitForCheckout = true, null;
      e10.handleException(s2), await e10.stop({ reason: t11 ? "eventBufferOverflow" : "eventBufferError" });
    }
  }
  function rw(e10, t10) {
    if (!e10.eventBuffer || e10.isPaused() || !e10.isEnabled()) return false;
    let r10 = tz(t10.timestamp);
    return !(r10 + e10.timeouts.sessionIdlePause < Date.now()) && (!(r10 > e10.getContext().initialTimestamp + e10.getOptions().maxReplayDuration) || (t9 && rn.infoTick(`Skipping event with timestamp ${r10} because it is after maxReplayDuration`), false));
  }
  function r_(e10, t10, r10) {
    let n2 = e10.getContext();
    t10 && n2.traceIds.size < 100 && n2.traceIds.add(t10), r10 && n2.segmentNames.size < 100 && n2.segmentNames.add(r10);
  }
  function rb(e10) {
    return "transaction" === e10.type;
  }
  function rk(e10) {
    return "feedback" === e10.type;
  }
  function rE(e10) {
    return !!e10.category;
  }
  function rM() {
    let e10 = (0, x.d)().getPropagationContext().dsc;
    e10 && delete e10.replay_id;
    let t10 = (0, T.j)();
    if (t10) {
      let e11 = (0, D.O)(t10);
      delete e11.replay_id;
    }
  }
  function rI(e10) {
    let t10 = (0, x.d)().getPropagationContext().dsc;
    t10 && (t10.replay_id = e10);
    let r10 = (0, T.j)();
    r10 && ((0, D.O)(r10).replay_id = e10);
  }
  function rC(e10, t10) {
    return t10.map(({ type: t11, start: r10, end: n2, name: i2, data: s2 }) => {
      let o2 = e10.throttledAddEvent({ type: e7.Custom, timestamp: r10, data: { tag: "performanceSpan", payload: { op: t11, description: i2, startTimestamp: r10, endTimestamp: n2, data: s2 } } });
      return "string" == typeof o2 ? Promise.resolve(null) : o2;
    });
  }
  function rR(e10, t10) {
    e10.isEnabled() && null !== t10 && !(function(e11, t11) {
      var r10, n2, i2, s2, o2, a2, l2;
      let c2, u2, d2;
      if (t9 && e11.getOptions()._experiments.traceInternals) return false;
      return r10 = (0, x.l)(), c2 = r10?.getDsn(), u2 = r10?.getOptions().tunnel, n2 = t11, i2 = c2, !(!(d2 = (0, O.X)(n2)) || (0, O.x)(d2)) && !!i2 && (s2 = d2.hostname, s2 === (o2 = i2.host) || o2.length > 0 && s2.endsWith(`.${o2}`)) && /(^|&|\?)sentry_key=/.test(d2.search) || (a2 = t11, !!(l2 = u2) && A(a2) === A(l2));
    })(e10, t10.name) && e10.addUpdate(() => (rC(e10, [t10]), true));
  }
  function rx(e10) {
    if (!e10) return;
    let t10 = new TextEncoder();
    try {
      if ("string" == typeof e10) return t10.encode(e10).length;
      if (e10 instanceof URLSearchParams) return t10.encode(e10.toString()).length;
      if (e10 instanceof FormData) {
        let r10 = (0, q.t)(e10);
        return t10.encode(r10).length;
      }
      if (e10 instanceof Blob) return e10.size;
      if (e10 instanceof ArrayBuffer) return e10.byteLength;
    } catch {
    }
  }
  function rT(e10) {
    if (!e10) return;
    let t10 = parseInt(e10, 10);
    return isNaN(t10) ? void 0 : t10;
  }
  function rD(e10, t10) {
    if (!e10) return { headers: {}, size: void 0, _meta: { warnings: [t10] } };
    let r10 = { ...e10._meta }, n2 = r10.warnings || [];
    return r10.warnings = [...n2, t10], e10._meta = r10, e10;
  }
  function rO(e10, t10) {
    if (!t10) return null;
    let { startTimestamp: r10, endTimestamp: n2, url: i2, method: s2, statusCode: o2, request: a2, response: l2 } = t10;
    return { type: e10, start: r10 / 1e3, end: n2 / 1e3, name: i2, data: { method: s2, statusCode: o2, request: a2, response: l2 } };
  }
  function rA(e10) {
    return { headers: {}, size: e10, _meta: { warnings: ["URL_SKIPPED"] } };
  }
  function rN(e10, t10, r10) {
    if (!t10 && 0 === Object.keys(e10).length) return;
    if (!t10) return { headers: e10 };
    if (!r10) return { headers: e10, size: t10 };
    let n2 = { headers: e10, size: t10 }, { body: i2, warnings: s2 } = (function(e11) {
      var t11;
      let r11, n3;
      if (!e11 || "string" != typeof e11) return { body: e11 };
      let i3 = e11.length > 15e4, s3 = (r11 = (t11 = e11)[0], n3 = t11[t11.length - 1], "[" === r11 && "]" === n3 || "{" === r11 && "}" === n3);
      if (i3) {
        let t12 = e11.slice(0, 15e4);
        return s3 ? { body: t12, warnings: ["MAYBE_JSON_TRUNCATED"] } : { body: `${t12}\u2026`, warnings: ["TEXT_TRUNCATED"] };
      }
      if (s3) try {
        return { body: JSON.parse(e11) };
      } catch {
      }
      return { body: e11 };
    })(r10);
    return n2.body = i2, s2?.length && (n2._meta = { warnings: s2 }), n2;
  }
  function rL(e10, t10) {
    return Object.entries(e10).reduce((r10, [n2, i2]) => {
      let s2 = n2.toLowerCase();
      return t10.includes(s2) && e10[n2] && (r10[s2] = i2), r10;
    }, {});
  }
  function rP(e10, t10) {
    let r10 = (function(e11, t11 = G.document.baseURI) {
      if (e11.startsWith("http://") || e11.startsWith("https://") || e11.startsWith(G.location.origin)) return e11;
      let r11 = new URL(e11, t11);
      if (r11.origin !== new URL(t11).origin) return e11;
      let n2 = r11.href;
      return !e11.endsWith("/") && n2.endsWith("/") ? n2.slice(0, -1) : n2;
    })(e10);
    return (0, N.$)(r10, t10);
  }
  async function rF(e10, t10, r10) {
    try {
      let n2 = await rB(e10, t10, r10), i2 = rO("resource.fetch", n2);
      rR(r10.replay, i2);
    } catch (e11) {
      t9 && rn.exception(e11, "Failed to capture fetch breadcrumb");
    }
  }
  async function rB(e10, t10, r10) {
    let n2 = Date.now(), { startTimestamp: i2 = n2, endTimestamp: s2 = n2 } = t10, { url: o2, method: a2, status_code: l2 = 0, request_body_size: c2, response_body_size: u2 } = e10.data, d2 = rP(o2, r10.networkDetailAllowUrls) && !rP(o2, r10.networkDetailDenyUrls);
    return { startTimestamp: i2, endTimestamp: s2, url: o2, method: a2, statusCode: l2, request: d2 ? (function({ networkCaptureBodies: e11, networkRequestHeaders: t11 }, r11, n3) {
      var i3, s3;
      let o3 = r11 ? (i3 = r11, s3 = t11, 1 === i3.length && "string" != typeof i3[0] ? rj(i3[0], s3) : 2 === i3.length ? rj(i3[1], s3) : {}) : {};
      if (!e11) return rN(o3, n3, void 0);
      let a3 = (0, q._)(r11), [l3, c3] = (0, q.a)(a3, rn), u3 = rN(o3, n3, l3);
      return c3 ? rD(u3, c3) : u3;
    })(r10, t10.input, c2) : rA(c2), response: await rU(d2, r10, t10.response, u2) };
  }
  async function rU(e10, { networkCaptureBodies: t10, networkResponseHeaders: r10 }, n2, i2) {
    if (!e10 && void 0 !== i2) return rA(i2);
    let s2 = n2 ? rW(n2.headers, r10) : {};
    if (!n2 || !t10 && void 0 !== i2) return rN(s2, i2, void 0);
    let [o2, a2] = await rz(n2), l2 = (function(e11, { networkCaptureBodies: t11, responseBodySize: r11, captureDetails: n3, headers: i3 }) {
      try {
        let s3 = e11?.length && void 0 === r11 ? rx(e11) : r11;
        if (!n3) return rA(s3);
        if (t11) return rN(i3, s3, e11);
        return rN(i3, s3, void 0);
      } catch (e12) {
        return t9 && rn.exception(e12, "Failed to serialize response body"), rN(i3, r11, void 0);
      }
    })(o2, { networkCaptureBodies: t10, responseBodySize: i2, captureDetails: e10, headers: s2 });
    return a2 ? rD(l2, a2) : l2;
  }
  async function rz(e10) {
    let t10 = (function(e11) {
      try {
        return e11.clone();
      } catch (e12) {
        t9 && rn.exception(e12, "Failed to clone response body");
      }
    })(e10);
    if (!t10) return [void 0, "BODY_PARSE_ERROR"];
    try {
      var r10;
      return [await (r10 = t10, new Promise((e11, t11) => {
        let n2 = (0, W.Q)(() => t11(Error("Timeout while trying to read response body")), 500);
        r$(r10).then((t12) => e11(t12), (e12) => t11(e12)).finally(() => clearTimeout(n2));
      }))];
    } catch (e11) {
      if (e11 instanceof Error && e11.message.indexOf("Timeout") > -1) return t9 && rn.warn("Parsing text body from response timed out"), [void 0, "BODY_PARSE_TIMEOUT"];
      return t9 && rn.exception(e11, "Failed to get text body from response"), [void 0, "BODY_PARSE_ERROR"];
    }
  }
  function rW(e10, t10) {
    let r10 = {};
    return t10.forEach((t11) => {
      e10.get(t11) && (r10[t11] = e10.get(t11));
    }), r10;
  }
  function rj(e10, t10) {
    if (!e10) return {};
    let r10 = e10.headers;
    return r10 ? r10 instanceof Headers ? rW(r10, t10) : Array.isArray(r10) ? {} : rL(r10, t10) : {};
  }
  async function r$(e10) {
    return e10.text();
  }
  async function rH(e10, t10, r10) {
    try {
      let n2 = (function(e11, t11, r11) {
        let n3 = Date.now(), { startTimestamp: i3 = n3, endTimestamp: s2 = n3, input: o2, xhr: a2 } = t11, { url: l2, method: c2, status_code: u2 = 0, request_body_size: d2, response_body_size: h2 } = e11.data;
        if (!l2) return null;
        if (!a2 || !rP(l2, r11.networkDetailAllowUrls) || rP(l2, r11.networkDetailDenyUrls)) return { startTimestamp: i3, endTimestamp: s2, url: l2, method: c2, statusCode: u2, request: rA(d2), response: rA(h2) };
        let p2 = a2[V.H], f2 = p2 ? rL(p2.request_headers, r11.networkRequestHeaders) : {}, m2 = rL((0, q.K)(a2), r11.networkResponseHeaders), [y2, g2] = r11.networkCaptureBodies ? (0, q.a)(o2, rn) : [void 0], [v2, S2] = r11.networkCaptureBodies ? (function(e12) {
          let t12 = [];
          try {
            return [e12.responseText];
          } catch (e13) {
            t12.push(e13);
          }
          try {
            var r12 = e12.response, n4 = e12.responseType;
            try {
              if ("string" == typeof r12) return [r12];
              if (r12 instanceof Document) return [r12.body.outerHTML];
              if ("json" === n4 && (0, _.t)(r12)) return [JSON.stringify(r12)];
              if (!r12) return [void 0];
            } catch (e13) {
              return t9 && rn.exception(e13, "Failed to serialize body", r12), [void 0, "BODY_PARSE_ERROR"];
            }
            return t9 && rn.log("Skipping network body because of body type", r12), [void 0, "UNPARSEABLE_BODY_TYPE"];
          } catch (e13) {
            t12.push(e13);
          }
          return t9 && rn.warn("Failed to get xhr response body", ...t12), [void 0];
        })(a2) : [void 0], w2 = rN(f2, d2, y2), b2 = rN(m2, h2, v2);
        return { startTimestamp: i3, endTimestamp: s2, url: l2, method: c2, statusCode: u2, request: g2 ? rD(w2, g2) : w2, response: S2 ? rD(b2, S2) : b2 };
      })(e10, t10, r10), i2 = rO("resource.xhr", n2);
      rR(r10.replay, i2);
    } catch (e11) {
      t9 && rn.exception(e11, "Failed to capture xhr breadcrumb");
    }
  }
  async function rq(e10) {
    try {
      return await Promise.all(rC(e10, [(function(e11) {
        let { jsHeapSizeLimit: t10, totalJSHeapSize: r10, usedJSHeapSize: n2 } = e11, i2 = Date.now() / 1e3;
        return { type: "memory", name: "memory", start: i2, end: i2, data: { memory: { jsHeapSizeLimit: t10, totalJSHeapSize: r10, usedJSHeapSize: n2 } } };
      })(G.performance.memory)]));
    } catch {
      return [];
    }
  }
  let rV = S.f.navigator;
  async function rK({ client: e10, scope: t10, replayId: r10, event: n2 }) {
    let i2 = { event_id: r10, integrations: "object" != typeof e10._integrations || null === e10._integrations || Array.isArray(e10._integrations) ? void 0 : Object.keys(e10._integrations) };
    e10.emit("preprocessEvent", n2, i2);
    let s2 = await (0, P.H)(e10.getOptions(), n2, i2, t10, e10, (0, x.V)());
    if (!s2) return null;
    e10.emit("postprocessEvent", s2, i2), s2.platform = s2.platform || "javascript";
    let o2 = e10.getSdkMetadata(), { name: a2, version: l2, settings: c2 } = o2?.sdk || {};
    return s2.sdk = { ...s2.sdk, name: a2 || "sentry.javascript.unknown", version: l2 || "0.0.0", settings: c2 }, s2;
  }
  async function rJ({ recordingData: e10, replayId: t10, segmentId: r10, eventContext: n2, timestamp: i2, session: s2 }) {
    var o2;
    let a2, l2 = (function({ recordingData: e11, headers: t11 }) {
      let r11, n3 = `${JSON.stringify(t11)}
`;
      if ("string" == typeof e11) r11 = `${n3}${e11}`;
      else {
        let t12 = new TextEncoder().encode(n3);
        (r11 = new Uint8Array(t12.length + e11.length)).set(t12), r11.set(e11, t12.length);
      }
      return r11;
    })({ recordingData: e10, headers: { segment_id: r10 } }), { urls: c2, errorIds: u2, traceIds: d2, segmentNames: h2, initialTimestamp: p2 } = n2, f2 = (0, x.l)(), m2 = (0, x.d)(), y2 = f2?.getTransport(), g2 = f2?.getDsn();
    if (!f2 || !y2 || !g2 || !s2.sampled) return Promise.resolve({});
    let v2 = { type: "replay_event", replay_start_timestamp: p2 / 1e3, timestamp: i2 / 1e3, error_ids: u2, trace_ids: d2, segment_names: h2, urls: c2, replay_id: t10, segment_id: r10, replay_type: s2.sampled }, S2 = await rK({ scope: m2, client: f2, replayId: t10, event: v2 });
    if (!S2) return t9 && rn.log("An event processor returned `null`, will not send event."), Promise.resolve({});
    delete S2.sdkProcessingMetadata;
    let w2 = (o2 = f2.getOptions().tunnel, (0, L.H)((0, L.w)(S2, (0, L.X)(S2), o2, g2), [[{ type: "replay_event" }, S2], [{ type: "replay_recording", length: "string" == typeof l2 ? new TextEncoder().encode(l2).length : l2.length }, l2]]));
    try {
      a2 = await y2.send(w2);
    } catch (t11) {
      let e11 = Error(X);
      try {
        e11.cause = t11;
      } catch {
      }
      throw e11;
    }
    let _2 = (0, F.Q)({}, a2);
    if ((0, F.D)(_2, "replay")) throw new rY(_2);
    if ("number" == typeof a2.statusCode && (a2.statusCode < 200 || a2.statusCode >= 300)) throw new rG(a2.statusCode);
    return a2;
  }
  class rG extends Error {
    constructor(e10) {
      super(`Transport returned status code ${e10}`);
    }
  }
  class rY extends Error {
    constructor(e10) {
      super("Rate limit hit"), this.rateLimits = e10;
    }
  }
  class rX extends Error {
    constructor() {
      super("Session is too long, not sending replay");
    }
  }
  async function rQ(e10, t10 = { count: 0, interval: 5e3 }) {
    let { recordingData: r10, onError: n2 } = e10;
    if (r10.length) try {
      return await rJ(e10), true;
    } catch (r11) {
      if (r11 instanceof rG || r11 instanceof rY) throw r11;
      if ((0, I.g)("Replays", { _retryCount: t10.count }), n2 && n2(r11), t10.count >= 3) {
        let e11 = Error(`${X} - max retries exceeded`);
        try {
          e11.cause = r11;
        } catch {
        }
        throw e11;
      }
      return t10.interval *= ++t10.count, new Promise((r12, n3) => {
        (0, W.Q)(async () => {
          try {
            await rQ(e10, t10), r12(true);
          } catch (e11) {
            n3(e11);
          }
        }, t10.interval);
      });
    }
  }
  let rZ = "__THROTTLED";
  class r0 {
    constructor({ options: e10, recordingOptions: t10 }) {
      var r10;
      let n2, i2;
      this.eventBuffer = null, this.performanceEntries = [], this.replayPerformanceEntries = [], this.recordingMode = "session", this.timeouts = { sessionIdlePause: 3e5, sessionIdleExpire: 9e5 }, this._lastActivity = Date.now(), this._isEnabled = false, this._isPaused = false, this._requiresManualStart = false, this._hasInitializedCoreListeners = false, this._context = { errorIds: /* @__PURE__ */ new Set(), traceIds: /* @__PURE__ */ new Set(), segmentNames: /* @__PURE__ */ new Set(), urls: [], initialTimestamp: Date.now(), initialUrl: "" }, this._recordingOptions = t10, this._options = e10, this._debouncedFlush = (function(e11, t11, r11) {
        let n3, i3, s3, o3 = r11?.maxWait ? Math.max(r11.maxWait, t11) : 0, a3 = r11?.setTimeoutImpl || setTimeout;
        function l2() {
          return c2(), n3 = e11();
        }
        function c2() {
          void 0 !== i3 && clearTimeout(i3), void 0 !== s3 && clearTimeout(s3), i3 = s3 = void 0;
        }
        function u2() {
          return i3 && clearTimeout(i3), i3 = a3(l2, t11), o3 && void 0 === s3 && (s3 = a3(l2, o3)), n3;
        }
        return u2.cancel = c2, u2.flush = function() {
          return void 0 !== i3 || void 0 !== s3 ? l2() : n3;
        }, u2;
      })(() => this._flush(), this._options.flushMinDelay, { ...{ maxWait: this._options.flushMaxDelay }, setTimeoutImpl: W.Q }), this._throttledAddEvent = (r10 = (e11, t11) => rw(this, e11) ? rS(this, e11, t11) : Promise.resolve(null), n2 = /* @__PURE__ */ new Map(), i2 = false, (...e11) => {
        let t11, s3 = Math.floor(Date.now() / 1e3);
        if (t11 = s3 - 5, n2.forEach((e12, r11) => {
          r11 < t11 && n2.delete(r11);
        }), [...n2.values()].reduce((e12, t12) => e12 + t12, 0) >= 300) {
          let e12 = i2;
          return i2 = true, e12 ? "__SKIPPED" : rZ;
        }
        i2 = false;
        let o3 = n2.get(s3) || 0;
        return n2.set(s3, o3 + 1), r10(...e11);
      });
      let { slowClickTimeout: s2, slowClickIgnoreSelectors: o2 } = this.getOptions(), a2 = s2 ? { threshold: Math.min(3e3, s2), timeout: s2, scrollTimeout: 300, ignoreSelector: o2 ? o2.join(",") : "" } : void 0;
      if (a2 && (this.clickDetector = new tK(this, a2)), t9) {
        let t11 = e10._experiments;
        rn.setConfig({ captureExceptions: !!t11.captureExceptions, traceInternals: !!t11.traceInternals });
      }
      this._handleVisibilityChange = () => {
        "visible" === G.document.visibilityState ? this._doChangeToForegroundTasks() : this._doChangeToBackgroundTasks();
      }, this._handleWindowBlur = () => {
        let e11 = tY({ category: "ui.blur" });
        this._doChangeToBackgroundTasks(e11);
      }, this._handleWindowFocus = () => {
        let e11 = tY({ category: "ui.focus" });
        this._doChangeToForegroundTasks(e11);
      }, this._handleKeyboardEvent = (e11) => {
        !(function(e12, t11) {
          if (!e12.isEnabled()) return;
          e12.updateUserActivity();
          let r11 = (function(e13, t12) {
            var r12;
            let { metaKey: n3, shiftKey: i3, ctrlKey: s3, altKey: o3, key: a3, target: l2 } = e13;
            if (!l2 || "INPUT" === (r12 = l2).tagName || "TEXTAREA" === r12.tagName || r12.isContentEditable || !a3) return null;
            let c2 = n3 || s3 || o3, u2 = 1 === a3.length;
            if (!c2 && u2) return null;
            let d2 = (0, j.f)(l2, { maxStringLength: 200, maskAttributeFn: t12 }) || "<unknown>", h2 = t0(l2, d2);
            return tY({ category: "ui.keyDown", message: d2, data: { ...h2.data, metaKey: n3, shiftKey: i3, ctrlKey: s3, altKey: o3, key: a3 } });
          })(t11, e12.getMaskAttributeFn());
          r11 && tj(e12, r11);
        })(this, e11);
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
    getMaskAttributeFn() {
      return this._recordingOptions.maskAttributeFn;
    }
    handleException(e10) {
      t9 && rn.exception(e10), this._options.onError && this._options.onError(e10);
    }
    initializeSampling(e10) {
      let { errorSampleRate: t10, sessionSampleRate: r10 } = this._options, n2 = t10 <= 0 && r10 <= 0;
      if (this._requiresManualStart = n2, !n2) {
        if (this._initializeSessionForSampling(e10), !this.session) {
          t9 && rn.exception(Error("Unable to initialize and create session"));
          return;
        }
        false !== this.session.sampled && (this.recordingMode = "buffer" === this.session.sampled && 0 === this.session.segmentId ? "buffer" : "session", t9 && rn.infoTick(`Starting replay in ${this.recordingMode} mode`), this._initializeRecording());
      }
    }
    start() {
      if (this._isEnabled && "session" === this.recordingMode) {
        t9 && rn.log("Recording is already in progress");
        return;
      }
      if (this._isEnabled && "buffer" === this.recordingMode) {
        t9 && rn.log("Buffering is in progress, call `flush()` to save the replay");
        return;
      }
      t9 && rn.infoTick("Starting replay in session mode"), this._updateUserActivity();
      let e10 = rg({ maxReplayDuration: this._options.maxReplayDuration, sessionIdleExpire: this.timeouts.sessionIdleExpire }, { stickySession: this._options.stickySession, sessionSampleRate: 1, allowBuffering: false });
      this.session = e10, this.recordingMode = "session", this._initializeRecording();
    }
    startBuffering() {
      if (this._isEnabled) {
        t9 && rn.log("Buffering is in progress, call `flush()` to save the replay");
        return;
      }
      t9 && rn.infoTick("Starting replay in buffer mode");
      let e10 = rg({ sessionIdleExpire: this.timeouts.sessionIdleExpire, maxReplayDuration: this._options.maxReplayDuration }, { stickySession: this._options.stickySession, sessionSampleRate: 0, allowBuffering: true });
      this.session = e10, this.recordingMode = "buffer", this._initializeRecording();
    }
    startRecording() {
      try {
        var e10;
        let t10, r10 = this._canvas;
        this._stopRecording = tU({ ...this._recordingOptions, ..."buffer" === this.recordingMode ? { checkoutEveryNms: 6e4 } : this._options._experiments.continuousCheckout && { checkoutEveryNms: Math.max(36e4, this._options._experiments.continuousCheckout) }, emit: (e10 = this, t10 = false, (r11, n2) => {
          try {
            if (!e10.checkAndHandleExpiredSession()) {
              t9 && rn.warn("Received replay event after session expired.");
              return;
            }
            let i2 = n2 || !t10;
            t10 = true, (function(e11) {
              let t11 = e11.data;
              if (e11.type === e7.IncrementalSnapshot && t11 && "object" == typeof t11 && "source" in t11 && t11.source === e9.Mutation && "attributes" in t11 && Array.isArray(t11.attributes)) for (let e12 of t11.attributes) {
                let t12 = tU.mirror.getNode(e12.id), r12 = t12 && tU.mirror.getMeta(t12);
                if (!t12 || r12?.type !== tX.Element) continue;
                let n3 = { ...r12.attributes }, i3 = false;
                for (let [t13, r13] of Object.entries(e12.attributes)) tZ.has(t13) && (null === r13 ? delete n3[t13] : n3[t13] = r13, i3 = true);
                i3 && tU.mirror.add(t12, { ...r12, attributes: n3 });
              }
            })(r11), e10.clickDetector && (function(e11, t11) {
              try {
                var r12;
                if (r12 = t11, 3 !== r12.type) return;
                let { source: n3 } = t11.data;
                if (tV.has(n3) && e11.registerMutation(t11.timestamp), n3 === e9.Scroll && e11.registerScroll(t11.timestamp), t11.data.source === e9.MouseInteraction) {
                  let { type: r13, id: n4 } = t11.data, i3 = tU.mirror.getNode(n4);
                  i3 instanceof HTMLElement && r13 === te.Click && e11.registerClick(i3);
                }
              } catch {
              }
            })(e10.clickDetector, r11), e10.addUpdate(() => {
              if ("buffer" === e10.recordingMode && i2 && e10.setInitialState(), !rv(e10, r11, i2)) return true;
              if (!i2) return false;
              let t11 = e10.session;
              if ((function(e11, t12) {
                if (t12 && e11.session?.segmentId === 0) {
                  let t13;
                  rv(e11, (t13 = e11.getOptions(), { type: e7.Custom, timestamp: Date.now(), data: { tag: "options", payload: { shouldRecordCanvas: e11.isRecordingCanvas(), sessionSampleRate: t13.sessionSampleRate, errorSampleRate: t13.errorSampleRate, useCompressionOption: t13.useCompression, blockAllMedia: t13.blockAllMedia, maskAllText: t13.maskAllText, maskAllInputs: t13.maskAllInputs, useCompression: !!e11.eventBuffer && "worker" === e11.eventBuffer.type, networkDetailHasUrls: t13.networkDetailAllowUrls.length > 0, networkCaptureBodies: t13.networkCaptureBodies, networkRequestHasHeaders: t13.networkRequestHeaders.length > 0, networkResponseHasHeaders: t13.networkResponseHeaders.length > 0 } } }), false);
                }
              })(e10, i2), "buffer" === e10.recordingMode && t11 && e10.eventBuffer && !t11.dirty) {
                let r12 = e10.eventBuffer.getEarliestTimestamp();
                r12 && (t9 && rn.log(`Updating session start time to earliest event in buffer to ${new Date(r12)}`), t11.started = r12, e10.getOptions().stickySession && rh(t11));
              }
              return !!t11?.previousSessionId || ("session" === e10.recordingMode && e10.flush(), true);
            });
          } catch (t11) {
            e10.handleException(t11);
          }
        }), .../iPhone|iPad|iPod/i.test(rV?.userAgent ?? "") || /Macintosh/i.test(rV?.userAgent ?? "") && rV?.maxTouchPoints && rV?.maxTouchPoints > 1 ? { sampling: { mousemove: false } } : {}, onMutation: this._onMutationHandler.bind(this), ...r10 ? { recordCanvas: r10.recordCanvas, getCanvasManager: r10.getCanvasManager, sampling: r10.sampling, dataURLOptions: r10.dataURLOptions } : {} });
      } catch (e11) {
        this.handleException(e11);
      }
    }
    stopRecording() {
      try {
        return this._stopRecording && (this._stopRecording(), this._stopRecording = void 0), true;
      } catch (e10) {
        return this.handleException(e10), false;
      }
    }
    async stop({ forceFlush: e10 = false, reason: t10 } = {}) {
      if (!this._isEnabled) return;
      this._isEnabled = false, this.recordingMode = "buffer";
      let r10 = t10 ?? "manual";
      (0, x.l)()?.emit("replayEnd", { sessionId: this.session?.id, reason: r10 });
      try {
        t9 && rn.log(`Stopping Replay triggered by ${r10}`), rM(), this._removeListeners(), this.stopRecording(), this._debouncedFlush.cancel(), e10 && await this._flush({ force: true }), this.eventBuffer?.destroy(), this.eventBuffer = null, (function() {
          if (ru()) try {
            G.sessionStorage.removeItem(Y);
          } catch {
          }
        })(), this.session = void 0;
      } catch (e11) {
        this.handleException(e11);
      }
    }
    pause() {
      !this._isPaused && (this._isPaused = true, this.stopRecording(), t9 && rn.log("Pausing replay"));
    }
    resume() {
      this._isPaused && this._checkSession() && (this._isPaused = false, this.startRecording(), t9 && rn.log("Resuming replay"));
    }
    async sendBufferedReplayOrFlush({ continueRecording: e10 = true } = {}) {
      if ("session" === this.recordingMode) return this.flushImmediate();
      let t10 = Date.now();
      t9 && rn.log("Converting buffer to session"), await this.flushImmediate();
      let r10 = this.stopRecording();
      e10 && r10 && "session" !== this.recordingMode && (this.recordingMode = "session", this.session && (this.session.dirty = false, this._updateUserActivity(t10), this._updateSessionActivity(t10), this._maybeSaveSession(), rI(this.session.id)), this.startRecording());
    }
    addUpdate(e10) {
      let t10 = e10();
      "buffer" !== this.recordingMode && this._isEnabled && true !== t10 && this._debouncedFlush();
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
      return "buffer" === this.recordingMode ? Promise.resolve() : this.flushImmediate();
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
    getSessionId(e10) {
      if (!e10 || this.session?.sampled !== false) return this.session?.id;
    }
    checkAndHandleExpiredSession() {
      return this._lastActivity && rm(this._lastActivity, this.timeouts.sessionIdlePause) && this.session?.sampled === "session" ? void this.pause() : !!this._checkSession();
    }
    setInitialState() {
      let e10 = `${G.location.pathname}${G.location.hash}${G.location.search}`, t10 = `${G.location.origin}${e10}`;
      this.performanceEntries = [], this.replayPerformanceEntries = [], this._clearContext(), this._context.initialUrl = t10, this._context.initialTimestamp = Date.now(), this._context.urls.push(t10);
    }
    throttledAddEvent(e10, t10) {
      let r10 = this._throttledAddEvent(e10, t10);
      if (r10 === rZ) {
        let e11 = tY({ category: "replay.throttled" });
        this.addUpdate(() => !rv(this, { type: 5, timestamp: e11.timestamp || 0, data: { tag: "breadcrumb", payload: e11, metric: true } }));
      }
      return r10;
    }
    getCurrentRoute() {
      let e10 = this.lastActiveSpan || (0, T.j)(), t10 = e10 && (0, T.e)(e10);
      if (!t10) return;
      let r10 = (0, T.l)(t10), n2 = r10.attributes["sentry.segment.name.source"];
      if (n2 && ["route", "custom"].includes(n2)) return r10.name;
    }
    _initializeRecording() {
      this.setInitialState(), this._updateSessionActivity(), this.eventBuffer = (function({ useCompression: e10, workerUrl: t10 }) {
        if (e10 && window.Worker) {
          let e11 = (function(e12) {
            try {
              let t11 = e12 || (function() {
                if ("u" < typeof __SENTRY_EXCLUDE_REPLAY_WORKER__ || !__SENTRY_EXCLUDE_REPLAY_WORKER__) {
                  let e13;
                  return e13 = new Blob(['var t=Uint8Array,r=Uint16Array,n=Int32Array,e=new t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i=new t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(t,e){for(var i=new r(31),s=0;s<31;++s)i[s]=e+=1<<t[s-1];var a=new n(i[30]);for(s=1;s<30;++s)for(var o=i[s];o<i[s+1];++o)a[o]=o-i[s]<<5|s;return{b:i,r:a}},o=a(e,2),h=o.b,f=o.r;h[28]=258,f[258]=28;for(var l=a(i,0).r,u=new r(32768),c=0;c<32768;++c){var v=(43690&c)>>1|(21845&c)<<1;v=(61680&(v=(52428&v)>>2|(13107&v)<<2))>>4|(3855&v)<<4,u[c]=((65280&v)>>8|(255&v)<<8)>>1}var d=function(t,n,e){for(var i=t.length,s=0,a=new r(n);s<i;++s)t[s]&&++a[t[s]-1];var o,h=new r(n);for(s=1;s<n;++s)h[s]=h[s-1]+a[s-1]<<1;if(e){o=new r(1<<n);var f=15-n;for(s=0;s<i;++s)if(t[s])for(var l=s<<4|t[s],c=n-t[s],v=h[t[s]-1]++<<c,d=v|(1<<c)-1;v<=d;++v)o[u[v]>>f]=l}else for(o=new r(i),s=0;s<i;++s)t[s]&&(o[s]=u[h[t[s]-1]++]>>15-t[s]);return o},p=new t(288);for(c=0;c<144;++c)p[c]=8;for(c=144;c<256;++c)p[c]=9;for(c=256;c<280;++c)p[c]=7;for(c=280;c<288;++c)p[c]=8;var g=new t(32);for(c=0;c<32;++c)g[c]=5;var w=d(p,9,0),y=d(g,5,0),m=function(t){return(t+7)/8|0},b=function(r,n,e){return(null==e||e>r.length)&&(e=r.length),new t(r.subarray(n,e))},M=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],E=function(t,r,n){var e=new Error(r||M[t]);if(e.code=t,Error.captureStackTrace&&Error.captureStackTrace(e,E),!n)throw e;return e},z=function(t,r,n){n<<=7&r;var e=r/8|0;t[e]|=n,t[e+1]|=n>>8},_=function(t,r,n){n<<=7&r;var e=r/8|0;t[e]|=n,t[e+1]|=n>>8,t[e+2]|=n>>16},x=function(n,e){for(var i=[],s=0;s<n.length;++s)n[s]&&i.push({s:s,f:n[s]});var a=i.length,o=i.slice();if(!a)return{t:F,l:0};if(1==a){var h=new t(i[0].s+1);return h[i[0].s]=1,{t:h,l:1}}i.sort(function(t,r){return t.f-r.f}),i.push({s:-1,f:25001});var f=i[0],l=i[1],u=0,c=1,v=2;for(i[0]={s:-1,f:f.f+l.f,l:f,r:l};c!=a-1;)f=i[i[u].f<i[v].f?u++:v++],l=i[u!=c&&i[u].f<i[v].f?u++:v++],i[c++]={s:-1,f:f.f+l.f,l:f,r:l};var d=o[0].s;for(s=1;s<a;++s)o[s].s>d&&(d=o[s].s);var p=new r(d+1),g=A(i[c-1],p,0);if(g>e){s=0;var w=0,y=g-e,m=1<<y;for(o.sort(function(t,r){return p[r.s]-p[t.s]||t.f-r.f});s<a;++s){var b=o[s].s;if(!(p[b]>e))break;w+=m-(1<<g-p[b]),p[b]=e}for(w>>=y;w>0;){var M=o[s].s;p[M]<e?w-=1<<e-p[M]++-1:++s}for(;s>=0&&w;--s){var E=o[s].s;p[E]==e&&(--p[E],++w)}g=e}return{t:new t(p),l:g}},A=function(t,r,n){return-1==t.s?Math.max(A(t.l,r,n+1),A(t.r,r,n+1)):r[t.s]=n},D=function(t){for(var n=t.length;n&&!t[--n];);for(var e=new r(++n),i=0,s=t[0],a=1,o=function(t){e[i++]=t},h=1;h<=n;++h)if(t[h]==s&&h!=n)++a;else{if(!s&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(s),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(s);a=1,s=t[h]}return{c:e.subarray(0,i),n:n}},T=function(t,r){for(var n=0,e=0;e<r.length;++e)n+=t[e]*r[e];return n},k=function(t,r,n){var e=n.length,i=m(r+2);t[i]=255&e,t[i+1]=e>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var s=0;s<e;++s)t[i+s+4]=n[s];return 8*(i+4+e)},U=function(t,n,a,o,h,f,l,u,c,v,m){z(n,m++,a),++h[256];for(var b=x(h,15),M=b.t,E=b.l,A=x(f,15),U=A.t,C=A.l,F=D(M),I=F.c,S=F.n,L=D(U),O=L.c,j=L.n,q=new r(19),B=0;B<I.length;++B)++q[31&I[B]];for(B=0;B<O.length;++B)++q[31&O[B]];for(var G=x(q,7),H=G.t,J=G.l,K=19;K>4&&!H[s[K-1]];--K);var N,P,Q,R,V=v+5<<3,W=T(h,p)+T(f,g)+l,X=T(h,M)+T(f,U)+l+14+3*K+T(q,H)+2*q[16]+3*q[17]+7*q[18];if(c>=0&&V<=W&&V<=X)return k(n,m,t.subarray(c,c+v));if(z(n,m,1+(X<W)),m+=2,X<W){N=d(M,E,0),P=M,Q=d(U,C,0),R=U;var Y=d(H,J,0);z(n,m,S-257),z(n,m+5,j-1),z(n,m+10,K-4),m+=14;for(B=0;B<K;++B)z(n,m+3*B,H[s[B]]);m+=3*K;for(var Z=[I,O],$=0;$<2;++$){var tt=Z[$];for(B=0;B<tt.length;++B){var rt=31&tt[B];z(n,m,Y[rt]),m+=H[rt],rt>15&&(z(n,m,tt[B]>>5&127),m+=tt[B]>>12)}}}else N=w,P=p,Q=y,R=g;for(B=0;B<u;++B){var nt=o[B];if(nt>255){_(n,m,N[(rt=nt>>18&31)+257]),m+=P[rt+257],rt>7&&(z(n,m,nt>>23&31),m+=e[rt]);var et=31&nt;_(n,m,Q[et]),m+=R[et],et>3&&(_(n,m,nt>>5&8191),m+=i[et])}else _(n,m,N[nt]),m+=P[nt]}return _(n,m,N[256]),m+P[256]},C=new n([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),F=new t(0),I=function(){for(var t=new Int32Array(256),r=0;r<256;++r){for(var n=r,e=9;--e;)n=(1&n&&-306674912)^n>>>1;t[r]=n}return t}(),S=function(){var t=1,r=0;return{p:function(n){for(var e=t,i=r,s=0|n.length,a=0;a!=s;){for(var o=Math.min(a+2655,s);a<o;++a)i+=e+=n[a];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,r=i},d:function(){return(255&(t%=65521))<<24|(65280&t)<<8|(255&(r%=65521))<<8|r>>8}}},L=function(s,a,o,h,u){if(!u&&(u={l:1},a.dictionary)){var c=a.dictionary.subarray(-32768),v=new t(c.length+s.length);v.set(c),v.set(s,c.length),s=v,u.w=c.length}return function(s,a,o,h,u,c){var v=c.z||s.length,d=new t(h+v+5*(1+Math.ceil(v/7e3))+u),p=d.subarray(h,d.length-u),g=c.l,w=7&(c.r||0);if(a){w&&(p[0]=c.r>>3);for(var y=C[a-1],M=y>>13,E=8191&y,z=(1<<o)-1,_=c.p||new r(32768),x=c.h||new r(z+1),A=Math.ceil(o/3),D=2*A,T=function(t){return(s[t]^s[t+1]<<A^s[t+2]<<D)&z},F=new n(25e3),I=new r(288),S=new r(32),L=0,O=0,j=c.i||0,q=0,B=c.w||0,G=0;j+2<v;++j){var H=T(j),J=32767&j,K=x[H];if(_[J]=K,x[H]=J,B<=j){var N=v-j;if((L>7e3||q>24576)&&(N>423||!g)){w=U(s,p,0,F,I,S,O,q,G,j-G,w),q=L=O=0,G=j;for(var P=0;P<286;++P)I[P]=0;for(P=0;P<30;++P)S[P]=0}var Q=2,R=0,V=E,W=J-K&32767;if(N>2&&H==T(j-W))for(var X=Math.min(M,N)-1,Y=Math.min(32767,j),Z=Math.min(258,N);W<=Y&&--V&&J!=K;){if(s[j+Q]==s[j+Q-W]){for(var $=0;$<Z&&s[j+$]==s[j+$-W];++$);if($>Q){if(Q=$,R=W,$>X)break;var tt=Math.min(W,$-2),rt=0;for(P=0;P<tt;++P){var nt=j-W+P&32767,et=nt-_[nt]&32767;et>rt&&(rt=et,K=nt)}}}W+=(J=K)-(K=_[J])&32767}if(R){F[q++]=268435456|f[Q]<<18|l[R];var it=31&f[Q],st=31&l[R];O+=e[it]+i[st],++I[257+it],++S[st],B=j+Q,++L}else F[q++]=s[j],++I[s[j]]}}for(j=Math.max(j,B);j<v;++j)F[q++]=s[j],++I[s[j]];w=U(s,p,g,F,I,S,O,q,G,j-G,w),g||(c.r=7&w|p[w/8|0]<<3,w-=7,c.h=x,c.p=_,c.i=j,c.w=B)}else{for(j=c.w||0;j<v+g;j+=65535){var at=j+65535;at>=v&&(p[w/8|0]=g,at=v),w=k(p,w+1,s.subarray(j,at))}c.i=v}return b(d,0,h+m(w)+u)}(s,null==a.level?6:a.level,null==a.mem?u.l?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(s.length)))):20:12+a.mem,o,h,u)},O=function(t,r,n){for(;n;++r)t[r]=n,n>>>=8},j=function(){function r(r,n){if("function"==typeof r&&(n=r,r={}),this.ondata=n,this.o=r||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new t(98304),this.o.dictionary){var e=this.o.dictionary.subarray(-32768);this.b.set(e,32768-e.length),this.s.i=32768-e.length}}return r.prototype.p=function(t,r){this.ondata(L(t,this.o,0,0,this.s),r)},r.prototype.push=function(r,n){this.ondata||E(5),this.s.l&&E(4);var e=r.length+this.s.z;if(e>this.b.length){if(e>2*this.b.length-32768){var i=new t(-32768&e);i.set(this.b.subarray(0,this.s.z)),this.b=i}var s=this.b.length-this.s.z;this.b.set(r.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(r.subarray(s),32768),this.s.z=r.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(r,this.s.z),this.s.z+=r.length;this.s.l=1&n,(this.s.z>this.s.w+8191||n)&&(this.p(this.b,n||!1),this.s.w=this.s.i,this.s.i-=2),n&&(this.s=this.o={},this.b=F)},r.prototype.flush=function(r){if(this.ondata||E(5),this.s.l&&E(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,r){var n=new t(6);n[0]=this.s.r>>3;var e=k(n,this.s.r,F);this.s.r=0,this.ondata(n.subarray(0,e>>3),!1)}},r}();function q(t,r){r||(r={});var n=function(){var t=-1;return{p:function(r){for(var n=t,e=0;e<r.length;++e)n=I[255&n^r[e]]^n>>>8;t=n},d:function(){return~t}}}(),e=t.length;n.p(t);var i,s=L(t,r,10+((i=r).filename?i.filename.length+1:0),8),a=s.length;return function(t,r){var n=r.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=r.level<2?4:9==r.level?2:0,t[9]=3,0!=r.mtime&&O(t,4,Math.floor(new Date(r.mtime||Date.now())/1e3)),n){t[3]=8;for(var e=0;e<=n.length;++e)t[e+10]=n.charCodeAt(e)}}(s,r),O(s,a-8,n.d()),O(s,a-4,e),s}var B=function(){function t(t,r){this.c=S(),this.v=1,j.call(this,t,r)}return t.prototype.push=function(t,r){this.c.p(t),j.prototype.push.call(this,t,r)},t.prototype.p=function(t,r){var n=L(t,this.o,this.v&&(this.o.dictionary?6:2),r&&4,this.s);this.v&&(function(t,r){var n=r.level,e=0==n?0:n<6?1:9==n?3:2;if(t[0]=120,t[1]=e<<6|(r.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,r.dictionary){var i=S();i.p(r.dictionary),O(t,2,i.d())}}(n,this.o),this.v=0),r&&O(n,n.length-4,this.c.d()),this.ondata(n,r)},t.prototype.flush=function(t){j.prototype.flush.call(this,t)},t}(),G="undefined"!=typeof TextEncoder&&new TextEncoder,H="undefined"!=typeof TextDecoder&&new TextDecoder;try{H.decode(F,{stream:!0})}catch(t){}var J=function(){function t(t){this.ondata=t}return t.prototype.push=function(t,r){this.ondata||E(5),this.d&&E(4),this.ondata(K(t),this.d=r||!1)},t}();function K(r,n){if(G)return G.encode(r);for(var e=r.length,i=new t(r.length+(r.length>>1)),s=0,a=function(t){i[s++]=t},o=0;o<e;++o){if(s+5>i.length){var h=new t(s+8+(e-o<<1));h.set(i),i=h}var f=r.charCodeAt(o);f<128||n?a(f):f<2048?(a(192|f>>6),a(128|63&f)):f>55295&&f<57344?(a(240|(f=65536+(1047552&f)|1023&r.charCodeAt(++o))>>18),a(128|f>>12&63),a(128|f>>6&63),a(128|63&f)):(a(224|f>>12),a(128|f>>6&63),a(128|63&f))}return b(i,0,s)}const N=new class{constructor(){this._init()}clear(){this._init()}addEvent(t){if(!t)throw new Error("Adding invalid event");const r=this._hasEvents?",":"";this.stream.push(r+t),this._hasEvents=!0}finish(){this.stream.push("]",!0);const t=function(t){let r=0;for(const n of t)r+=n.length;const n=new Uint8Array(r);for(let r=0,e=0,i=t.length;r<i;r++){const i=t[r];n.set(i,e),e+=i.length}return n}(this._deflatedData);return this._init(),t}_init(){this._hasEvents=!1,this._deflatedData=[],this.deflate=new B,this.deflate.ondata=(t,r)=>{this._deflatedData.push(t)},this.stream=new J((t,r)=>{this.deflate.push(t,r)}),this.stream.push("[")}},P={clear:()=>{N.clear()},addEvent:t=>N.addEvent(t),finish:()=>N.finish(),compress:t=>function(t){return q(K(t))}(t)};addEventListener("message",function(t){const r=t.data.method,n=t.data.id,e=t.data.arg;if(r in P&&"function"==typeof P[r])try{const t=P[r](e);postMessage({id:n,method:r,success:!0,response:t})}catch(t){postMessage({id:n,method:r,success:!1,response:t.message}),console.error(t)}}),postMessage({id:void 0,method:"init",success:!0,response:void 0});'], { type: "text/javascript" }), URL.createObjectURL(e13);
                }
                return "";
              })();
              if (!t11) return;
              t9 && rn.log(`Using compression worker${e12 ? ` from ${e12}` : ""}`);
              let r10 = new Worker(t11);
              return new rc(r10);
            } catch (e13) {
              t9 && rn.exception(e13, "Failed to create compression worker");
            }
          })(t10);
          if (e11) return e11;
        }
        return t9 && rn.log("Using simple buffer"), new ro();
      })({ useCompression: this._options.useCompression, workerUrl: this._options.workerUrl }), this._removeListeners(), this._addListeners(), this._isEnabled = true, this._isPaused = false, this.session && (0, x.l)()?.emit("replayStart", { sessionId: this.session.id, recordingMode: this.recordingMode }), this.startRecording(), "session" === this.recordingMode && this.session && rI(this.session.id);
    }
    _initializeSessionForSampling(e10) {
      let t10 = this._options.errorSampleRate > 0, r10 = rg({ sessionIdleExpire: this.timeouts.sessionIdleExpire, maxReplayDuration: this._options.maxReplayDuration, previousSessionId: e10 }, { stickySession: this._options.stickySession, sessionSampleRate: this._options.sessionSampleRate, allowBuffering: t10 });
      this.session = r10;
    }
    _checkSession() {
      if (!this.session) return false;
      let e10 = this.session;
      return !ry(e10, { sessionIdleExpire: this.timeouts.sessionIdleExpire, maxReplayDuration: this._options.maxReplayDuration }) || (this._refreshSession(e10), false);
    }
    async _refreshSession(e10) {
      this._isEnabled && (await this.stop({ reason: "sessionExpired" }), this.initializeSampling(e10.id));
    }
    _addListeners() {
      try {
        G.document.addEventListener("visibilitychange", this._handleVisibilityChange), G.addEventListener("blur", this._handleWindowBlur), G.addEventListener("focus", this._handleWindowFocus), G.addEventListener("keydown", this._handleKeyboardEvent), this.clickDetector && this.clickDetector.addListeners(), this._hasInitializedCoreListeners || (!(function(e10) {
          let t10, r10 = (0, x.l)();
          (0, K.f)((t11) => {
            var r11, n3;
            if (!e10.isEnabled()) return;
            let i3 = (function(e11, t12) {
              let { target: r12, message: n4 } = (function(e12, t13) {
                let r13, n5 = "click" === e12.name, i4 = null;
                try {
                  i4 = n5 ? tH(e12.event) : tq(e12.event), r13 = (0, j.f)(i4, { maxStringLength: 200, maskAttributeFn: t13 }) || "<unknown>";
                } catch {
                  r13 = "<unknown>";
                }
                return { target: i4, message: r13 };
              })(e11, t12);
              return tY({ category: `ui.${e11.name}`, ...t0(r12, n4) });
            })(t11, e10.getMaskAttributeFn());
            if (!i3) return;
            let s2 = "click" === t11.name, o2 = s2 ? t11.event : void 0;
            s2 && e10.clickDetector && o2?.target && !o2.altKey && !o2.metaKey && !o2.ctrlKey && !o2.shiftKey && (r11 = e10.clickDetector, n3 = tH(t11.event), r11.handleClick(i3, n3)), tj(e10, i3);
          }), (0, J.f)((t11) => {
            if (!e10.isEnabled()) return;
            let r11 = (function(e11) {
              let { from: t12, to: r12 } = e11, n3 = Date.now() / 1e3;
              return { type: "navigation.push", start: n3, end: n3, name: r12, data: { previous: t12 } };
            })(t11);
            null !== r11 && (e10.getContext().urls.push(r11.name), e10.triggerUserActivity(), e10.addUpdate(() => (rC(e10, [r11]), false)));
          }), (t10 = (0, x.l)()) && t10.on("beforeAddBreadcrumb", (t11) => (function(e11, t12) {
            var r11;
            if (!e11.isEnabled() || !rE(t12)) return;
            let n3 = !rE(r11 = t12) || ["fetch", "xhr", "sentry.event", "sentry.transaction"].includes(r11.category) || r11.category.startsWith("ui.") ? null : "console" === r11.category ? (function(e12) {
              let t13 = e12.data?.arguments;
              if (!Array.isArray(t13) || 0 === t13.length) return tY(e12);
              let r12 = false, n4 = t13.map((e13) => {
                if (!e13) return e13;
                if ("string" == typeof e13) return e13.length > 5e3 ? (r12 = true, `${e13.slice(0, 5e3)}\u2026`) : e13;
                if ("object" == typeof e13) try {
                  let t14 = (0, w.S)(e13, 7);
                  if (JSON.stringify(t14).length > 5e3) return r12 = true, `${JSON.stringify(t14, null, 2).slice(0, 5e3)}\u2026`;
                  return t14;
                } catch {
                }
                return e13;
              });
              return tY({ ...e12, data: { ...e12.data, arguments: n4, ...r12 ? { _meta: { warnings: ["CONSOLE_ARG_TRUNCATED"] } } : {} } });
            })(r11) : tY(r11);
            n3 && tj(e11, n3);
          })(e10, t11));
          let n2 = (0, x.l)();
          try {
            let { networkDetailAllowUrls: t11, networkDetailDenyUrls: r11, networkCaptureBodies: i3, networkRequestHeaders: s2, networkResponseHeaders: o2 } = e10.getOptions(), a2 = { replay: e10, networkDetailAllowUrls: t11, networkDetailDenyUrls: r11, networkCaptureBodies: i3, networkRequestHeaders: s2, networkResponseHeaders: o2 };
            n2 && n2.on("beforeAddBreadcrumb", (e11, t12) => (function(e12, t13, r12) {
              if (t13.data) try {
                var n3, i4, s3, o3;
                n3 = t13, "xhr" === n3.category && (i4 = r12, i4?.xhr) && (!(function(e13, t14) {
                  let { xhr: r13, input: n4 } = t14;
                  if (!r13) return;
                  let i5 = rx(n4), s4 = r13.getResponseHeader("content-length") ? rT(r13.getResponseHeader("content-length")) : (function(e14, t15) {
                    try {
                      let r14 = "json" === t15 && (0, _.t)(e14) ? JSON.stringify(e14) : e14;
                      return rx(r14);
                    } catch {
                      return;
                    }
                  })(r13.response, r13.responseType);
                  void 0 !== i5 && (e13.data.request_body_size = i5), void 0 !== s4 && (e13.data.response_body_size = s4);
                })(t13, r12), rH(t13, r12, e12)), s3 = t13, "fetch" === s3.category && (o3 = r12, o3?.input !== void 0) && (!(function(e13, t14) {
                  let { input: r13, response: n4 } = t14, i5 = rx(r13 ? (0, q._)(r13) : void 0), s4 = n4 ? rT(n4.headers.get("content-length")) : void 0;
                  void 0 !== i5 && (e13.data.request_body_size = i5), void 0 !== s4 && (e13.data.response_body_size = s4);
                })(t13, r12), rF(t13, r12, e12));
              } catch (e13) {
                t9 && rn.exception(e13, "Error when enriching network breadcrumb");
              }
            })(a2, e11, t12));
          } catch {
          }
          let i2 = Object.assign((t11, r11) => {
            if (e10.session && ry(e10.session, { maxReplayDuration: e10.getOptions().maxReplayDuration, sessionIdleExpire: e10.timeouts.sessionIdleExpire }) && rM(), !e10.isEnabled() || e10.isPaused()) return t11;
            if ("replay_event" === t11.type) return delete t11.breadcrumbs, t11;
            if (t11.type && !rb(t11) && !rk(t11)) return t11;
            if (!e10.checkAndHandleExpiredSession()) return rM(), t11;
            if (rk(t11)) {
              let r12 = e10.getSessionId(), n4 = t11.contexts.feedback.replay_id;
              return n4 && n4 !== r12 ? t11 : (e10.flush(), t11.contexts.feedback.replay_id = r12, e10.triggerUserActivity(), e10.addUpdate(() => !t11.timestamp || (e10.throttledAddEvent({ type: e7.Custom, timestamp: 1e3 * t11.timestamp, data: { tag: "breadcrumb", payload: { timestamp: t11.timestamp, type: "default", category: "sentry.feedback", data: { feedbackId: t11.event_id } } } }), false)), t11);
            }
            if (!t11.type && t11.exception?.values?.length && r11.originalException?.__rrweb__ && !e10.getOptions()._experiments.captureExceptions) return t9 && rn.log("Ignoring error from rrweb internals", t11), null;
            let n3 = !("buffer" !== e10.recordingMode || t11.message === X || !t11.exception || t11.type || t11.sdkProcessingMetadata?.hasDefaultSyntheticStacktrace) && rd(e10.getOptions().errorSampleRate);
            if ((n3 || "session" === e10.recordingMode) && (t11.tags = { ...t11.tags, replayId: e10.getSessionId() }), n3 && "buffer" === e10.recordingMode && e10.session?.sampled === "buffer") {
              let t12 = e10.session;
              t12.dirty = true, e10.getOptions().stickySession && rh(t12);
            }
            return t11;
          }, { id: "Replay" });
          if ((0, I.A)(i2), r10) {
            let t11;
            r10.on("beforeSendEvent", (t12) => {
              var r11, n3;
              let i3;
              e10.isEnabled() && !t12.type && (r11 = e10, n3 = t12, "string" == typeof (i3 = n3.exception?.values?.[0]?.value) && (i3.match(/(reactjs\.org\/docs\/error-decoder\.html\?invariant=|react\.dev\/errors\/)(418|419|422|423|425)/) || i3.match(/(does not match server-rendered HTML|Hydration failed because)/i)) && tj(r11, tY({ category: "replay.hydrate-error", data: { url: (0, H.f)() } })));
            }), r10.on("afterSendEvent", (t12, r11) => {
              if (!e10.isEnabled() || t12.type && !rb(t12)) return;
              let n3 = r11.statusCode;
              if (n3 && !(n3 < 200) && !(n3 >= 300)) {
                if (rb(t12)) {
                  var i3, s2;
                  return void (i3 = e10, s2 = t12, r_(i3, s2.contexts?.trace?.trace_id, s2.transaction));
                }
                !(function(e11, t13) {
                  let r12 = e11.getContext();
                  if (t13.event_id && r12.errorIds.size < 100 && r12.errorIds.add(t13.event_id), "buffer" !== e11.recordingMode || !t13.tags?.replayId) return;
                  let { beforeErrorSampling: n4 } = e11.getOptions();
                  ("function" != typeof n4 || n4(t13)) && (0, W.Q)(async () => {
                    try {
                      await e11.sendBufferedReplayOrFlush();
                    } catch (t14) {
                      e11.handleException(t14);
                    }
                  });
                })(e10, t12);
              }
            }), r10.on("createDsc", (t12) => {
              let r11 = e10.getSessionId();
              r11 && e10.isEnabled() && "session" === e10.recordingMode && e10.checkAndHandleExpiredSession() && (t12.replay_id = r11);
            }), r10.on("processSegmentSpan", (t12) => {
              e10.isEnabled() && r_(e10, t12.trace_id, t12.name || void 0);
            }), r10.on("spanStart", (t12) => {
              e10.lastActiveSpan = t12;
            }), r10.on("spanEnd", (t12) => {
              e10.lastActiveSpan = t12;
            }), r10.on("beforeSendFeedback", async (r11, n3) => {
              let i3 = r11.contexts?.feedback;
              if (!n3?.includeReplay || !i3) return;
              if ("widget" === i3.source && t11) {
                i3.replay_id = t11, t11 = void 0;
                return;
              }
              let s2 = e10.getSessionId();
              e10.isEnabled() && s2 && ("api" === i3.source && await e10.sendBufferedReplayOrFlush(), i3.replay_id = s2);
            }), r10.on("openFeedbackWidget", async () => {
              t11 = void 0, await e10.sendBufferedReplayOrFlush(), t11 = e10.isEnabled() ? e10.getSessionId() : void 0;
            });
          }
        })(this), this._hasInitializedCoreListeners = true);
      } catch (e10) {
        this.handleException(e10);
      }
      this._performanceCleanupCallback = (function(e10) {
        function t10(t11) {
          e10.performanceEntries.includes(t11) || e10.performanceEntries.push(t11);
        }
        function r10({ entries: e11 }) {
          e11.forEach(t10);
        }
        let n2 = [];
        return ["navigation", "paint", "resource"].forEach((e11) => {
          n2.push((0, $.c)(e11, r10));
        }), n2.push((0, $.O)(t2(t8, e10)), (0, $.u)(t2(t6, e10)), (0, $.w)(t2(t4, e10))), () => {
          n2.forEach((e11) => e11());
        };
      })(this);
    }
    _removeListeners() {
      try {
        G.document.removeEventListener("visibilitychange", this._handleVisibilityChange), G.removeEventListener("blur", this._handleWindowBlur), G.removeEventListener("focus", this._handleWindowFocus), G.removeEventListener("keydown", this._handleKeyboardEvent), this.clickDetector && this.clickDetector.removeListeners(), this._performanceCleanupCallback && this._performanceCleanupCallback();
      } catch (e10) {
        this.handleException(e10);
      }
    }
    _doChangeToBackgroundTasks(e10) {
      this.session && (ry(this.session, { maxReplayDuration: this._options.maxReplayDuration, sessionIdleExpire: this.timeouts.sessionIdleExpire }) ? rM() : (e10 && this._createCustomBreadcrumb(e10), this.conditionalFlush()));
    }
    _doChangeToForegroundTasks(e10) {
      if (this.session) {
        if (!this.checkAndHandleExpiredSession()) {
          t9 && rn.log("Document has become active, but session has expired");
          return;
        }
        e10 && this._createCustomBreadcrumb(e10);
      }
    }
    _updateUserActivity(e10 = Date.now()) {
      this._lastActivity = e10;
    }
    _updateSessionActivity(e10 = Date.now()) {
      this.session && (this.session.lastActivity = e10, this._maybeSaveSession());
    }
    _createCustomBreadcrumb(e10) {
      this.addUpdate(() => {
        this.throttledAddEvent({ type: e7.Custom, timestamp: e10.timestamp || 0, data: { tag: "breadcrumb", payload: e10 } });
      });
    }
    _addPerformanceEntries() {
      let e10 = this.performanceEntries.map(t3).filter(Boolean).concat(this.replayPerformanceEntries);
      if (this.performanceEntries = [], this.replayPerformanceEntries = [], this._requiresManualStart) {
        let t10 = this._context.initialTimestamp / 1e3;
        e10 = e10.filter((e11) => e11.start >= t10);
      }
      return Promise.all(rC(this, e10));
    }
    _clearContext() {
      this._context.errorIds.clear(), this._context.traceIds.clear(), this._context.segmentNames.clear(), this._context.urls = [];
    }
    _updateInitialTimestampFromEventBuffer() {
      let { session: e10, eventBuffer: t10 } = this;
      if (!e10 || !t10 || this._requiresManualStart || e10.segmentId) return;
      let r10 = t10.getEarliestTimestamp();
      r10 && r10 < this._context.initialTimestamp && (this._context.initialTimestamp = r10);
    }
    _popEventContext() {
      let e10 = { initialTimestamp: this._context.initialTimestamp, initialUrl: this._context.initialUrl, errorIds: Array.from(this._context.errorIds), traceIds: Array.from(this._context.traceIds), segmentNames: Array.from(this._context.segmentNames), urls: this._context.urls };
      return this._clearContext(), e10;
    }
    async _runFlush() {
      let e10 = this.getSessionId();
      if (!this.session || !this.eventBuffer || !e10) {
        t9 && rn.error("No session or eventBuffer found to flush.");
        return;
      }
      if (await this._addPerformanceEntries(), this.eventBuffer?.hasEvents) {
        if ((await rq(this), this.eventBuffer) && e10 === this.getSessionId()) try {
          this._updateInitialTimestampFromEventBuffer();
          let t10 = Date.now();
          if (t10 - this._context.initialTimestamp > this._options.maxReplayDuration + 3e4) throw new rX();
          let r10 = this._popEventContext(), n2 = this.session.segmentId++;
          this._maybeSaveSession();
          let i2 = await this.eventBuffer.finish();
          await rQ({ replayId: e10, recordingData: i2, segmentId: n2, eventContext: r10, session: this.session, timestamp: t10, onError: (e11) => this.handleException(e11) });
        } catch (t10) {
          this.handleException(t10), this.stop({ reason: "sendError" });
          let e11 = (0, x.l)();
          e11 && e11.recordDroppedEvent(t10 instanceof rY ? "ratelimit_backoff" : t10 instanceof rX ? "invalid" : "send_error", "replay");
        }
      }
    }
    async _flush({ force: e10 = false } = {}) {
      if (!this._isEnabled && !e10) return;
      if (!this.checkAndHandleExpiredSession()) {
        t9 && rn.error("Attempting to finish replay event after session expired.");
        return;
      }
      if (!this.session) return;
      let t10 = this.session.started, r10 = Date.now() - t10;
      this._debouncedFlush.cancel();
      let n2 = r10 < this._options.minReplayDuration, i2 = r10 > this._options.maxReplayDuration + 5e3;
      if (n2 || i2) {
        t9 && rn.log(`Session duration (${Math.floor(r10 / 1e3)}s) is too ${n2 ? "short" : "long"}, not sending replay.`), n2 && this._debouncedFlush();
        return;
      }
      let s2 = this.eventBuffer;
      s2 && 0 === this.session.segmentId && !s2.hasCheckout && t9 && rn.log("Flushing initial segment without checkout.");
      let o2 = !!this._flushLock;
      this._flushLock || (this._flushLock = this._runFlush());
      try {
        await this._flushLock;
      } catch (e11) {
        this.handleException(e11);
      } finally {
        this._flushLock = void 0, o2 && this._debouncedFlush();
      }
    }
    _maybeSaveSession() {
      this.session && this._options.stickySession && rh(this.session);
    }
    _onMutationHandler(e10) {
      let { ignoreMutations: t10 } = this._options._experiments;
      if (t10?.length && e10.some((e11) => {
        let r11 = (function(e12) {
          if (!e12) return null;
          try {
            return e12.nodeType === e12.ELEMENT_NODE ? e12 : e12.parentElement;
          } catch {
            return null;
          }
        })(e11.target), n3 = t10.join(",");
        return r11?.matches(n3);
      })) return false;
      let r10 = e10.length, n2 = this._options.mutationLimit, i2 = this._options.mutationBreadcrumbLimit, s2 = n2 && r10 > n2;
      if (r10 > i2 || s2) {
        let e11 = tY({ category: "replay.mutations", data: { count: r10, limit: s2 } });
        this._createCustomBreadcrumb(e11);
      }
      return !s2 || (this.stop({ reason: "mutationLimit", forceFlush: "session" === this.recordingMode }), false);
    }
  }
  function r1(e10, t10) {
    return [...e10, ...t10].join(",");
  }
  let r2 = 'img,image,svg,video,object,picture,embed,map,audio,link[rel="icon"],link[rel="apple-touch-icon"]', r3 = ["content-length", "content-type", "accept"], r5 = /* @__PURE__ */ Symbol.for("sentry__originalRequestBody"), r8 = false, r6 = false, r4 = (e10) => new r7(e10);
  class r7 {
    constructor({ flushMinDelay: e10 = 5e3, flushMaxDelay: t10 = 5500, minReplayDuration: r10 = 4999, maxReplayDuration: n2 = 36e5, stickySession: i2 = true, useCompression: s2 = true, workerUrl: o2, _experiments: a2 = {}, maskAllText: l2 = true, maskAllInputs: c2 = true, blockAllMedia: u2 = true, mutationBreadcrumbLimit: d2 = 750, mutationLimit: h2 = 1e4, slowClickTimeout: p2 = 7e3, slowClickIgnoreSelectors: f2 = [], networkDetailAllowUrls: m2 = [], networkDetailDenyUrls: y2 = [], networkCaptureBodies: g2 = true, networkRequestHeaders: v2 = [], networkResponseHeaders: S2 = [], mask: w2 = [], maskAttributes: _2 = ["title", "placeholder", "aria-label"], unmask: b2 = [], block: k2 = [], unblock: E2 = [], ignore: M2 = [], maskFn: I2, beforeAddRecordingEvent: C2, beforeErrorSampling: R2, onError: x2, attachRawBodyFromRequest: T2 = false } = {}) {
      this.name = "Replay";
      let D2 = (function({ mask: e11, unmask: t11, block: r11, unblock: n3, ignore: i3 }) {
        return { maskTextSelector: r1(e11, [".sentry-mask", "[data-sentry-mask]"]), unmaskTextSelector: r1(t11, []), blockSelector: r1(r11, [".sentry-block", "[data-sentry-block]", "base", "iframe[srcdoc]:not([src])"]), unblockSelector: r1(n3, []), ignoreSelector: r1(i3, [".sentry-ignore", "[data-sentry-ignore]", 'input[type="file"]']) };
      })({ mask: w2, unmask: b2, block: k2, unblock: E2, ignore: M2 });
      if (this._recordingOptions = { maskAllInputs: c2, maskAllText: l2, maskInputOptions: { password: true }, maskTextFn: I2, maskInputFn: I2, maskAttributeFn: (e11, t11, r11) => (function({ el: e12, key: t12, maskAttributes: r12, maskAllText: n3, privacyOptions: i3, value: s3 }) {
        if (i3.unmaskTextSelector && e12.matches(i3.unmaskTextSelector)) return s3;
        let o3 = r12.includes(t12), a3 = n3 && "value" === t12 && "INPUT" === e12.tagName && ["submit", "button"].includes(e12.getAttribute("type") || "");
        return o3 || a3 ? s3.replace(/[\S]/g, "*") : s3;
      })({ maskAttributes: _2, maskAllText: l2, privacyOptions: D2, key: e11, value: t11, el: r11 }), ...D2, slimDOMOptions: "all", inlineStylesheet: true, inlineImages: false, collectFonts: true, errorHandler: (e11) => {
        try {
          e11.__rrweb__ = true;
        } catch {
        }
      }, recordCrossOriginIframes: !!a2.recordCrossOriginIframes }, this._initialOptions = { flushMinDelay: e10, flushMaxDelay: t10, minReplayDuration: Math.min(r10, 5e4), maxReplayDuration: Math.min(n2, 36e5), stickySession: i2, useCompression: s2, workerUrl: o2, blockAllMedia: u2, maskAllInputs: c2, maskAllText: l2, mutationBreadcrumbLimit: d2, mutationLimit: h2, slowClickTimeout: p2, slowClickIgnoreSelectors: f2, networkDetailAllowUrls: m2, networkDetailDenyUrls: y2, networkCaptureBodies: g2, networkRequestHeaders: r9(v2), networkResponseHeaders: r9(S2), beforeAddRecordingEvent: C2, beforeErrorSampling: R2, onError: x2, attachRawBodyFromRequest: T2, _experiments: a2 }, this._initialOptions.blockAllMedia && (this._recordingOptions.blockSelector = this._recordingOptions.blockSelector ? `${this._recordingOptions.blockSelector},${r2}` : r2, this._recordingOptions.ignoreCSSAttributes = /* @__PURE__ */ new Set(["background-image"])), this._isInitialized && (0, B.f)()) throw Error("Multiple Sentry Session Replay instances are not supported");
      this._isInitialized = true;
    }
    get _isInitialized() {
      return r8;
    }
    set _isInitialized(e10) {
      r8 = e10;
    }
    afterAllSetup(e10) {
      (0, B.f)() && !this._replay && (this._initialOptions.attachRawBodyFromRequest && (function() {
        if ("u" < typeof Request || r6) return;
        let e11 = Request;
        try {
          let t10 = function(t11, r10) {
            let n2 = new e11(t11, r10);
            return r10?.body != null && (n2[r5] = r10.body), n2;
          };
          t10.prototype = e11.prototype, S.f.Request = t10, r6 = true;
        } catch {
        }
      })(), this._setup(e10), this._initialize(e10));
    }
    start() {
      this._replay && this._replay.start();
    }
    startBuffering() {
      this._replay && this._replay.startBuffering();
    }
    stop(e10) {
      return this._replay ? this._replay.stop({ forceFlush: e10?.flush ?? "session" === this._replay.recordingMode, reason: "manual" }) : Promise.resolve();
    }
    flush(e10) {
      return this._replay ? this._replay.isEnabled() ? this._replay.sendBufferedReplayOrFlush(e10) : (this._replay.start(), Promise.resolve()) : Promise.resolve();
    }
    getReplayId(e10) {
      if (this._replay?.isEnabled()) return this._replay.getSessionId(e10);
    }
    getRecordingMode() {
      if (this._replay?.isEnabled()) return this._replay.recordingMode;
    }
    processSpan(e10) {
      let t10 = this.getReplayId(true);
      t10 && ((0, U.D)(e10, { "sentry.replay_id": t10 }), "buffer" === this.getRecordingMode() && (0, U.D)(e10, { "sentry._internal.replay_is_buffering": true }));
    }
    _initialize(e10) {
      this._replay && (this._maybeLoadFromReplayCanvasIntegration(e10), this._replay.initializeSampling());
    }
    _setup(e10) {
      var t10;
      let r10, n2, i2, s2, o2 = (t10 = this._initialOptions, r10 = e10.getOptions(), n2 = { sessionSampleRate: 0, errorSampleRate: 0, ...t10 }, i2 = (0, z.f)(r10.replaysSessionSampleRate), s2 = (0, z.f)(r10.replaysOnErrorSampleRate), null == i2 && null == s2 && (0, E.D)(() => {
        console.warn("Replay is disabled because neither `replaysSessionSampleRate` nor `replaysOnErrorSampleRate` are set.");
      }), null != i2 && (n2.sessionSampleRate = i2), null != s2 && (n2.errorSampleRate = s2), n2);
      this._replay = new r0({ options: o2, recordingOptions: this._recordingOptions });
    }
    _maybeLoadFromReplayCanvasIntegration(e10) {
      try {
        let t10 = e10.getIntegrationByName("ReplayCanvas");
        if (!t10) return;
        this._replay._canvas = t10.getOptions();
      } catch {
      }
    }
  }
  function r9(e10) {
    return [...r3, ...e10.map((e11) => e11.toLowerCase())];
  }
  e.s(["replayIntegration", 0, r4], 148132), e.i(148132), e.s(["replayIntegration", 0, r4], 351955), e.i(351955), e.s(["replayIntegration", 0, r4], 503896);
}]);
