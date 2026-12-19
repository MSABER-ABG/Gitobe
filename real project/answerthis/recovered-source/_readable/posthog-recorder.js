!(function() {
  "use strict";
  function t(t2, e2, r2, i2, n2, s2, a2) {
    try {
      var o2 = t2[s2](a2), u2 = o2.value;
    } catch (t3) {
      return void r2(t3);
    }
    o2.done ? e2(u2) : Promise.resolve(u2).then(i2, n2);
  }
  function e(e2) {
    return function() {
      var r2 = this, i2 = arguments;
      return new Promise((function(n2, s2) {
        var a2 = e2.apply(r2, i2);
        function o2(e3) {
          t(a2, n2, s2, o2, u2, "next", e3);
        }
        function u2(e3) {
          t(a2, n2, s2, o2, u2, "throw", e3);
        }
        o2(void 0);
      }));
    };
  }
  function r() {
    return r = Object.assign ? Object.assign.bind() : function(t2) {
      for (var e2 = 1; arguments.length > e2; e2++) {
        var r2 = arguments[e2];
        for (var i2 in r2) ({}).hasOwnProperty.call(r2, i2) && (t2[i2] = r2[i2]);
      }
      return t2;
    }, r.apply(null, arguments);
  }
  var i, n = ["type"], s = Object.defineProperty, a = (t2, e2, r2) => ((t3, e3, r3) => e3 in t3 ? s(t3, e3, { enumerable: true, configurable: true, writable: true, value: r3 }) : t3[e3] = r3)(t2, "symbol" != typeof e2 ? e2 + "" : e2, r2), o = ((t2) => (t2[t2.DomContentLoaded = 0] = "DomContentLoaded", t2[t2.Load = 1] = "Load", t2[t2.FullSnapshot = 2] = "FullSnapshot", t2[t2.IncrementalSnapshot = 3] = "IncrementalSnapshot", t2[t2.Meta = 4] = "Meta", t2[t2.Custom = 5] = "Custom", t2[t2.Plugin = 6] = "Plugin", t2))(o || {}), u = ((t2) => (t2[t2.Mutation = 0] = "Mutation", t2[t2.MouseMove = 1] = "MouseMove", t2[t2.MouseInteraction = 2] = "MouseInteraction", t2[t2.Scroll = 3] = "Scroll", t2[t2.ViewportResize = 4] = "ViewportResize", t2[t2.Input = 5] = "Input", t2[t2.TouchMove = 6] = "TouchMove", t2[t2.MediaInteraction = 7] = "MediaInteraction", t2[t2.StyleSheetRule = 8] = "StyleSheetRule", t2[t2.CanvasMutation = 9] = "CanvasMutation", t2[t2.Font = 10] = "Font", t2[t2.Log = 11] = "Log", t2[t2.Drag = 12] = "Drag", t2[t2.StyleDeclaration = 13] = "StyleDeclaration", t2[t2.Selection = 14] = "Selection", t2[t2.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", t2[t2.CustomElement = 16] = "CustomElement", t2))(u || {}), l = ((t2) => (t2[t2.MouseUp = 0] = "MouseUp", t2[t2.MouseDown = 1] = "MouseDown", t2[t2.Click = 2] = "Click", t2[t2.ContextMenu = 3] = "ContextMenu", t2[t2.DblClick = 4] = "DblClick", t2[t2.Focus = 5] = "Focus", t2[t2.Blur = 6] = "Blur", t2[t2.TouchStart = 7] = "TouchStart", t2[t2.TouchMove_Departed = 8] = "TouchMove_Departed", t2[t2.TouchEnd = 9] = "TouchEnd", t2[t2.TouchCancel = 10] = "TouchCancel", t2))(l || {}), h = ((t2) => (t2[t2.Mouse = 0] = "Mouse", t2[t2.Pen = 1] = "Pen", t2[t2.Touch = 2] = "Touch", t2))(h || {}), d = ((t2) => (t2[t2["2D"] = 0] = "2D", t2[t2.WebGL = 1] = "WebGL", t2[t2.WebGL2 = 2] = "WebGL2", t2))(d || {}), c = ((t2) => (t2[t2.Play = 0] = "Play", t2[t2.Pause = 1] = "Pause", t2[t2.Seeked = 2] = "Seeked", t2[t2.VolumeChange = 3] = "VolumeChange", t2[t2.RateChange = 4] = "RateChange", t2))(c || {}), v = ((t2) => (t2[t2.Document = 0] = "Document", t2[t2.DocumentType = 1] = "DocumentType", t2[t2.Element = 2] = "Element", t2[t2.Text = 3] = "Text", t2[t2.CDATA = 4] = "CDATA", t2[t2.Comment = 5] = "Comment", t2))(v || {});
  function f(t2, e2) {
    return -1 !== t2.indexOf(e2);
  }
  var p = { Node: ["childNodes", "parentNode", "parentElement", "textContent"], ShadowRoot: ["host", "styleSheets"], Element: ["shadowRoot"], MutationObserver: [] }, g = { Node: ["contains", "getRootNode"], ShadowRoot: ["getSelection"], Element: ["querySelector", "querySelectorAll"], MutationObserver: ["constructor"] }, m = {};
  function y(t2) {
    if (m[t2]) return m[t2];
    var e2 = (function(t3) {
      var e3, r3, i3 = null == (r3 = null == (e3 = null == globalThis ? void 0 : globalThis.Zone) ? void 0 : e3.__symbol__) ? void 0 : r3.call(e3, t3);
      return i3 && globalThis[i3] ? globalThis[i3] : void 0;
    })(t2) || globalThis[t2], r2 = e2.prototype, i2 = t2 in p ? p[t2] : void 0, n2 = Boolean(i2 && i2.every(((t3) => {
      var e3, i3;
      return Boolean(null == (i3 = null == (e3 = Object.getOwnPropertyDescriptor(r2, t3)) ? void 0 : e3.get) ? void 0 : i3.toString().includes("[native code]"));
    }))), s2 = t2 in g ? g[t2] : void 0, a2 = Boolean(s2 && s2.every(((t3) => {
      var e3;
      return "function" == typeof r2[t3] && (null == (e3 = r2[t3]) ? void 0 : e3.toString().includes("[native code]"));
    })));
    if (n2 && a2) return m[t2] = e2.prototype, e2.prototype;
    var o2 = document.createElement("iframe");
    o2.style.display = "none";
    var u2, l2 = false;
    try {
      document.body.appendChild(o2);
      var h2 = o2.contentWindow;
      if (!h2) return e2.prototype;
      var d2 = h2[t2].prototype;
      return d2 ? (f(u2 = navigator.userAgent, "AppleWebKit") && !f(u2, "Chrome") && (o2.classList.add("rr-block", "ph-no-capture"), o2.setAttribute("__rrwebUntaintedPrototype", t2), l2 = true), m[t2] = d2) : r2;
    } catch (t3) {
      return r2;
    } finally {
      !l2 && o2.parentNode && document.body.removeChild(o2);
    }
  }
  var b = {};
  function w(t2, e2, r2) {
    var i2, n2 = t2 + "." + String(r2);
    if (b[n2]) return b[n2].call(e2);
    var s2 = y(t2), a2 = null == (i2 = Object.getOwnPropertyDescriptor(s2, r2)) ? void 0 : i2.get;
    return a2 ? (b[n2] = a2, a2.call(e2)) : e2[r2];
  }
  var k = {};
  function _(t2, e2, r2) {
    var i2 = t2 + "." + String(r2);
    if (k[i2]) return k[i2].bind(e2);
    var n2 = y(t2)[r2];
    return "function" != typeof n2 ? e2[r2] : (k[i2] = n2, n2.bind(e2));
  }
  function S() {
    return y("MutationObserver").constructor;
  }
  function M(t2, e2, r2) {
    try {
      if (!(e2 in t2)) return () => {
      };
      var i2 = t2[e2], n2 = { next: i2 }, s2 = r2((function() {
        for (var t3 = arguments.length, e3 = new Array(t3), r3 = 0; t3 > r3; r3++) e3[r3] = arguments[r3];
        return n2.next.apply(this, e3);
      }));
      return "function" == typeof s2 && (s2.prototype = s2.prototype || {}, Object.defineProperties(s2, { __rrweb_original__: { enumerable: false, value: i2 }, __rrweb_layer__: { enumerable: false, value: n2 } })), t2[e2] = s2, () => {
        if (t2[e2] !== s2) for (var r3 = (t3) => {
          var e3;
          return "function" == typeof t3 ? null !== (e3 = t3.__rrweb_layer__) && void 0 !== e3 ? e3 : t3.__posthog_layer__ : void 0;
        }, i3 = t2[e2], a2 = r3(i3); a2; ) {
          if (a2.next === s2) return void (a2.next = n2.next);
          a2 = r3(i3 = a2.next);
        }
        else t2[e2] = n2.next;
      };
    } catch (t3) {
      return () => {
      };
    }
  }
  var C = { childNodes: (t2) => w("Node", t2, "childNodes"), parentNode: (t2) => w("Node", t2, "parentNode"), parentElement: (t2) => w("Node", t2, "parentElement"), textContent: (t2) => w("Node", t2, "textContent"), contains: (t2, e2) => _("Node", t2, "contains")(e2), getRootNode: (t2) => _("Node", t2, "getRootNode")(), host: (t2) => t2 && "host" in t2 ? w("ShadowRoot", t2, "host") : null, styleSheets: (t2) => t2.styleSheets, shadowRoot: (t2) => t2 && "shadowRoot" in t2 ? w("Element", t2, "shadowRoot") : null, querySelector: (t2, e2) => _("Element", t2, "querySelector")(e2), querySelectorAll: (t2, e2) => _("Element", t2, "querySelectorAll")(e2), mutationObserver: S, patch: M }, I = () => ({ durationMs: 0, stylesheetMs: 0, nodeCount: 0, cssRuleCount: 0, nonDeferrableCssRuleCount: 0, deferredStylesheetCount: 0 });
  function A() {
    try {
      if ("undefined" != typeof performance && performance.now) return performance.now();
    } catch (t2) {
    }
    return Date.now();
  }
  var R = 0, T = 0, x = 6e4;
  function E() {
    R += 1;
  }
  function O() {
    return R;
  }
  function F(t2, e2) {
    return (e2 !== R || t2 > x) && (T += 1, true);
  }
  var D = 0, L = 0, N = 0, P = I(), B = null, W = null, z = [], j = 0, U = 0, H = { slowestBatchMs: 0 }, q = { deferredCount: 0, failedCount: 0, abandonedCount: 0, totalMs: 0, slowestSliceMs: 0 }, G = (t2) => t2 && t2 > 0 ? t2 : null;
  function V(t2) {
    (D += 1) > 1 || (P = I(), z = [], j = 0, W = G(t2), L = A(), N = R);
  }
  function Z() {
    return 0 === D ? B || I() : (D -= 1) > 0 ? P : (P.durationMs = A() - L, P.deferredStylesheetCount = j, q.deferredCount += j, W = null, F(P.durationMs, N) ? P : B = P);
  }
  var J = 32;
  function Q(t2, e2, r2) {
    var i2 = t2.length;
    if (r2 >= J) return i2;
    for (var n2 = 0; t2.length > n2; n2++) {
      var s2 = t2[n2];
      try {
        var a2 = s2.cssRules;
        if (a2 && a2.length) i2 += Q(a2, e2, r2 + 1);
        else if (e2 && s2.styleSheet) {
          var o2 = s2.styleSheet;
          if (!e2.has(o2)) {
            e2.add(o2);
            var u2 = o2.rules || o2.cssRules;
            u2 && (i2 += Q(u2, e2, r2 + 1));
          }
        }
      } catch (t3) {
      }
    }
    return i2;
  }
  function X(t2) {
    if (0 !== D) {
      var e2 = Q(t2, null, 0);
      P.cssRuleCount += e2, U > 0 && (P.nonDeferrableCssRuleCount += e2);
    }
  }
  function K(t2) {
    U += 1;
    try {
      return t2();
    } finally {
      U -= 1;
    }
  }
  function Y(t2) {
    D > 0 && (P.stylesheetMs += t2);
  }
  function tt(t2) {
    if (0 === D || null === W) return false;
    var e2 = P.cssRuleCount - P.nonDeferrableCssRuleCount;
    return e2 >= W || e2 + (function(t3) {
      try {
        var e3 = t3 && (t3.rules || t3.cssRules);
        if (!e3) return 0;
        var r2 = /* @__PURE__ */ new WeakSet();
        return r2.add(t3), Q(e3, r2, 0);
      } catch (t4) {
        return 0;
      }
    })(t2) > W;
  }
  function et() {
    q.failedCount += 1;
  }
  function rt(t2) {
    t2 > 0 && (q.abandonedCount += t2);
  }
  function it(t2) {
    return t2.nodeType === t2.ELEMENT_NODE;
  }
  function nt(t2) {
    var e2 = t2 && "host" in t2 && "mode" in t2 && C.host(t2) || null;
    return Boolean(e2 && "shadowRoot" in e2 && C.shadowRoot(e2) === t2);
  }
  function st(t2) {
    return "[object ShadowRoot]" === {}.toString.call(t2);
  }
  function at(t2) {
    return t2.includes(" background-clip: text;") && !t2.includes(" -webkit-background-clip: text;") && (t2 = t2.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), t2;
  }
  function ot(t2) {
    var e2 = t2.cssText;
    if (3 > e2.split('"').length) return e2;
    var r2 = ["@import", "url(" + JSON.stringify(t2.href) + ")"];
    return "" === t2.layerName ? r2.push("layer") : t2.layerName && r2.push("layer(" + t2.layerName + ")"), t2.supportsText && r2.push("supports(" + t2.supportsText + ")"), t2.media.length && r2.push(t2.media.mediaText), r2.join(" ") + ";";
  }
  var ut = 0;
  function lt(t2) {
    var e2 = 0 === ut, r2 = e2 ? A() : 0;
    ut += 1;
    try {
      var i2 = t2.rules || t2.cssRules;
      if (!i2) return null;
      X(i2);
      var n2 = t2.href;
      return !n2 && t2.ownerNode && (n2 = t2.ownerNode.baseURI), at(Array.from(i2, ((t3) => ht(t3, n2))).join(""));
    } catch (t3) {
      return null;
    } finally {
      ut -= 1, e2 && Y(A() - r2);
    }
  }
  function ht(t2, e2) {
    var r2;
    if (ct(t2)) {
      var i2;
      try {
        i2 = lt(t2.styleSheet) || ot(t2);
      } catch (e3) {
        i2 = t2.cssText;
      }
      try {
        if (i2 && (null == (r2 = t2.styleSheet) ? void 0 : r2.href)) return Rt(i2, t2.styleSheet.href);
      } catch (t3) {
      }
      return i2;
    }
    var n2 = t2.cssText;
    return vt(t2) && t2.selectorText.includes(":") && (n2 = dt(n2)), e2 ? Rt(n2, e2) : n2;
  }
  function dt(t2) {
    return t2.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2");
  }
  function ct(t2) {
    return "styleSheet" in t2;
  }
  function vt(t2) {
    return "selectorText" in t2;
  }
  var ft = /^-?[A-Za-z_][\w-]*$/, pt = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
  function gt(t2) {
    var e2 = [], r2 = false, i2 = null, n2 = /* @__PURE__ */ new Map();
    function s2(t3) {
      var n3 = e2.pop();
      if ("group" === n3.kind) {
        if (null === t3) {
          for (; e2.length > 0 && "group" === e2[e2.length - 1].kind; ) e2.pop();
          return void s2(null);
        }
        var o3 = e2[e2.length - 1];
        return o3.parts.push(t3), void (o3.index += 1);
      }
      if (!n3.importRule) return r2 = true, void (i2 = t3);
      a2(e2[e2.length - 1], n3.importRule, t3);
    }
    function a2(t3, e3, r3) {
      var i3;
      try {
        var n3;
        try {
          n3 = r3 || ot(e3);
        } catch (t4) {
          n3 = e3.cssText;
        }
        try {
          n3 && (null == (i3 = e3.styleSheet) ? void 0 : i3.href) && (n3 = Rt(n3, e3.styleSheet.href));
        } catch (t4) {
        }
        n3 && t3.parts.push(n3), t3.index += 1;
      } catch (t4) {
        s2(null);
      }
    }
    function o2(t3) {
      var r3 = t3.rules[t3.index];
      if ("sheet" === t3.kind && ct(r3)) {
        var i3 = n2.get(r3);
        return null === i3 ? (t3.parts.push(r3.cssText), void (t3.index += 1)) : i3 ? void e2.push({ kind: "sheet", sheet: i3.sheet, rules: i3.rules, sheetHref: i3.sheetHref, index: 0, parts: [], importRule: r3 }) : void a2(t3, r3, null);
      }
      if (!(function(t4, r4) {
        try {
          var i4 = (function(t5) {
            var e3, r5 = t5;
            if (!r5.cssRules || 0 === r5.cssRules.length) return null;
            if (r5.media && "string" == typeof r5.media.mediaText) return "@media " + r5.media.mediaText + " {";
            if (vt(t5)) {
              if ("number" == typeof r5.type && 1 !== r5.type) return null;
              var i5 = r5.style ? r5.style.cssText : "";
              return t5.selectorText + " {" + (i5 ? " " + i5 : "");
            }
            if ("containerName" in r5) return "string" != typeof r5.containerQuery || r5.containerName && !ft.test(r5.containerName) ? null : "@container " + (r5.containerName ? r5.containerName + " " : "") + r5.containerQuery + " {";
            if ("string" == typeof r5.conditionText) {
              var n4 = "";
              try {
                n4 = (null == (e3 = t5.constructor) ? void 0 : e3.name) || "";
              } catch (t6) {
                return null;
              }
              return "" === n4 || "Object" === n4 || "CSSSupportsRule" === n4 ? "@supports " + r5.conditionText + " {" : null;
            }
            return "string" == typeof r5.name ? "keyText" in r5.cssRules[0] ? ft.test(r5.name) ? "@keyframes " + r5.name + " {" : null : "" === r5.name ? "@layer {" : pt.test(r5.name) ? "@layer " + r5.name + " {" : null : null;
          })(t4);
          if (null === i4) return false;
          var n3 = r4.sheetHref;
          return e2.push({ kind: "group", rules: Array.from(t4.cssRules), sheetHref: n3, index: 0, parts: [], prelude: n3 ? Rt(i4, n3) : i4, fixColons: "sheet" === r4.kind && vt(t4) && t4.selectorText.includes(":") }), true;
        } catch (t5) {
          return false;
        }
      })(r3, t3)) {
        var s3 = r3.cssText;
        "sheet" === t3.kind && vt(r3) && r3.selectorText.includes(":") && (s3 = dt(s3)), t3.parts.push(t3.sheetHref ? Rt(s3, t3.sheetHref) : s3), t3.index += 1;
      }
    }
    return (function(t3) {
      try {
        var r3 = t3.rules || t3.cssRules;
        if (!r3) return false;
        X(r3);
        var i3 = t3.href;
        !i3 && t3.ownerNode && (i3 = t3.ownerNode.baseURI);
        var s3 = Array.from(r3);
        return e2.push({ kind: "sheet", sheet: t3, rules: s3, sheetHref: i3, index: 0, parts: [], importRule: null }), (function(t4, e3) {
          for (var r4 = [{ sheet: e3, rules: t4, index: 0 }], i4 = function() {
            var t5 = r4[r4.length - 1];
            if (t5.index >= t5.rules.length) return r4.pop(), 0;
            var e4 = t5.rules[t5.index];
            if (t5.index += 1, !ct(e4) || n2.has(e4)) return 0;
            var i5 = null;
            try {
              i5 = e4.styleSheet;
            } catch (t6) {
              return n2.set(e4, null), 0;
            }
            if (!i5 || r4.some(((t6) => t6.sheet === i5))) return 0;
            try {
              var s4 = i5.rules || i5.cssRules;
              if (!s4) return 0;
              X(s4);
              var a3 = i5.href;
              !a3 && i5.ownerNode && (a3 = i5.ownerNode.baseURI);
              var o3 = Array.from(s4);
              n2.set(e4, { sheet: i5, rules: o3, sheetHref: a3 }), r4.push({ sheet: i5, rules: o3, index: 0 });
            } catch (t6) {
            }
          }; r4.length > 0; ) i4();
        })(s3, t3), true;
      } catch (t4) {
        return false;
      }
    })(t2) || (r2 = true), { advance(t3) {
      if (r2) return true;
      var n3 = A(), a3 = t3 > 0 ? t3 : 1;
      try {
        for (; !r2 && a3 > 0; ) {
          var u2 = e2[e2.length - 1];
          if (u2.rules.length > u2.index) {
            a3 -= 1;
            try {
              o2(u2);
            } catch (t4) {
              s2(null);
            }
          } else {
            var l2 = null;
            try {
              if ("group" === u2.kind) {
                var h2 = u2.prelude + u2.parts.join("") + "}";
                l2 = u2.fixColons ? dt(h2) : h2;
              } else l2 = at(u2.parts.join(""));
            } catch (t4) {
            }
            s2(l2);
          }
        }
      } catch (t4) {
        r2 = true, i2 = null;
      } finally {
        Y(A() - n3);
      }
      return r2;
    }, text: () => r2 ? i2 : null, remainingRules() {
      if (r2) return 0;
      var t3 = 0;
      for (var i3 of e2) t3 += i3.rules.length - i3.index;
      return t3;
    } };
  }
  class mt {
    constructor() {
      a(this, "idNodeMap", /* @__PURE__ */ new Map()), a(this, "nodeMetaMap", /* @__PURE__ */ new WeakMap());
    }
    getId(t2) {
      var e2;
      if (!t2) return -1;
      var r2 = null == (e2 = this.getMeta(t2)) ? void 0 : e2.id;
      return null != r2 ? r2 : -1;
    }
    getNode(t2) {
      return this.idNodeMap.get(t2) || null;
    }
    getIds() {
      return Array.from(this.idNodeMap.keys());
    }
    getMeta(t2) {
      return this.nodeMetaMap.get(t2) || null;
    }
    removeNodeFromMap(t2) {
      var e2 = this.getId(t2);
      if (this.idNodeMap.delete(e2), t2.childNodes && t2.childNodes.forEach(((t3) => this.removeNodeFromMap(t3))), it(t2)) {
        var r2 = C.shadowRoot(t2);
        r2 && this.removeNodeFromMap(r2), "IFRAME" === t2.nodeName && t2.contentDocument && this.removeNodeFromMap(t2.contentDocument);
      }
    }
    has(t2) {
      return this.idNodeMap.has(t2);
    }
    hasNode(t2) {
      return this.nodeMetaMap.has(t2);
    }
    add(t2, e2) {
      this.idNodeMap.set(e2.id, t2), this.nodeMetaMap.set(t2, e2);
    }
    replace(t2, e2) {
      var r2 = this.getNode(t2);
      if (r2) {
        var i2 = this.nodeMetaMap.get(r2);
        i2 && this.nodeMetaMap.set(e2, i2);
      }
      this.idNodeMap.set(t2, e2);
    }
    reset() {
      this.idNodeMap = /* @__PURE__ */ new Map(), this.nodeMetaMap = /* @__PURE__ */ new WeakMap();
    }
  }
  function yt(t2) {
    var e2 = t2.element, r2 = t2.maskInputOptions, i2 = t2.tagName, n2 = t2.type, s2 = t2.maskInputFn, a2 = t2.value || "", o2 = n2 && bt(n2);
    return (r2[i2.toLowerCase()] || o2 && r2[o2]) && (a2 = s2 ? s2(a2, e2) : "*".repeat(a2.length)), a2;
  }
  function bt(t2) {
    return t2.toLowerCase();
  }
  var wt = /* @__PURE__ */ new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);
  function kt(t2) {
    var e2 = t2.element, r2 = t2.name, i2 = t2.value, n2 = t2.maskAttributeFn, s2 = t2.isGenerated;
    return i2 ? t2.maskAllElementAttributes ? void 0 !== s2 && s2 && wt.has(bt(r2)) ? i2 : "*".repeat(i2.length) : n2 ? n2(r2, i2, e2) : i2 : i2;
  }
  var _t = "__rrweb_original__";
  function St(t2) {
    try {
      var e2 = t2.type;
      return t2.hasAttribute("data-rr-is-password") ? "password" : e2 ? bt(e2) : null;
    } catch (t3) {
      return null;
    }
  }
  var Mt = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm, Ct = /^(?:[a-z+]+:)?\/\//i, It = /^www\..*/i, At = /^(data:)([^,]*),(.*)/i;
  function Rt(t2, e2) {
    return (t2 || "").replace(Mt, ((t3, r2, i2, n2, s2, a2) => {
      var o2, u2 = i2 || s2 || a2, l2 = r2 || n2 || "";
      if (!u2) return t3;
      if (Ct.test(u2) || It.test(u2)) return "url(" + l2 + u2 + l2 + ")";
      if (At.test(u2)) return "url(" + l2 + u2 + l2 + ")";
      if ("/" === u2[0]) return "url(" + l2 + (((o2 = e2).indexOf("//") > -1 ? o2.split("/").slice(0, 3).join("/") : o2.split("/")[0]).split("?")[0] + u2) + l2 + ")";
      var h2 = e2.split("/"), d2 = u2.split("/");
      for (var c2 of (h2.pop(), d2)) "." !== c2 && (".." === c2 ? h2.pop() : h2.push(c2));
      return "url(" + l2 + h2.join("/") + l2 + ")";
    }));
  }
  var Tt, xt, Et = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==", Ot = 4096, Ft = 1e5, Dt = 10, Lt = /* @__PURE__ */ new Map(), Nt = 1, Pt = new RegExp("[^a-z0-9-_:]"), Bt = -2;
  function $t() {
    return Nt++;
  }
  var Wt = /^[^ \t\n\r\u000c]+/, zt = /^[, \t\n\r\u000c]+/, jt = /* @__PURE__ */ new WeakMap();
  function Ut(t2, e2) {
    return e2 && "" !== e2.trim() ? Ht(t2, e2) : e2;
  }
  function Ht(t2, e2) {
    var r2 = jt.get(t2);
    if (r2 || (r2 = t2.createElement("a"), jt.set(t2, r2)), e2) {
      if (e2.startsWith("blob:") || e2.startsWith("data:")) return e2;
    } else e2 = "";
    return r2.setAttribute("href", e2), r2.href;
  }
  function qt(t2, e2) {
    return (null == e2 ? void 0 : e2.maxBase64ImageLength) ? (function(t3, e3) {
      return e3 && t3.length > e3 ? Et : t3;
    })(t2, e2.maxBase64ImageLength) : t2;
  }
  function Gt(t2, e2, r2, i2, n2, s2) {
    var a2;
    if (!i2) return i2;
    if ("src" === r2 || "href" === r2 && ("use" !== e2 || "#" !== i2[0])) {
      if ("link" === e2 && n2) {
        var o2 = null == (a2 = n2.sheet) ? void 0 : a2.href;
        if (o2) return o2;
      }
      var u2 = Ut(t2, i2);
      if (u2.startsWith("data:")) {
        if ("img" === e2 && n2) {
          var l2 = u2;
          return ((null == s2 ? void 0 : s2.type) || void 0 !== (null == s2 ? void 0 : s2.quality)) && (l2 = (function(t3, e3, r3, i3) {
            if (Ft > e3.length) return e3;
            if (!t3.complete || 0 === t3.naturalWidth) return e3;
            if (t3.naturalWidth > Ot || t3.naturalHeight > Ot) return e3;
            var n3 = Lt.get(e3);
            if (n3 && n3.type === r3 && n3.quality === i3) return n3.result;
            try {
              var s3 = document.createElement("canvas");
              s3.width = t3.naturalWidth, s3.height = t3.naturalHeight;
              var a3 = s3.getContext("2d");
              if (!a3) return e3;
              a3.drawImage(t3, 0, 0);
              var o3 = s3.toDataURL(r3 || "image/webp", null != i3 ? i3 : 0.4), u3 = e3.length > o3.length ? o3 : e3;
              if (Lt.size >= Dt) {
                var l3 = Lt.keys().next().value;
                void 0 !== l3 && Lt.delete(l3);
              }
              return Lt.set(e3, { type: r3, quality: i3, result: u3 }), u3;
            } catch (t4) {
              return e3;
            }
          })(n2, u2, s2.type, s2.quality)), qt(l2, s2);
        }
        if ("image" === e2) return qt(u2, s2);
      }
      return u2;
    }
    if ("xlink:href" === r2 && "#" !== i2[0]) {
      var h2 = Ut(t2, i2);
      return "image" === e2 && h2.startsWith("data:") ? qt(h2, s2) : h2;
    }
    return "background" !== r2 || "table" !== e2 && "td" !== e2 && "th" !== e2 ? "srcset" === r2 ? (function(t3, e3) {
      if ("" === e3.trim()) return e3;
      var r3 = 0;
      function i3(t4) {
        var i4, n4 = t4.exec(e3.substring(r3));
        return n4 ? (r3 += (i4 = n4[0]).length, i4) : "";
      }
      for (var n3 = []; i3(zt), e3.length > r3; ) {
        var s3 = i3(Wt);
        if ("," === s3.slice(-1)) s3 = Ut(t3, s3.substring(0, s3.length - 1)), n3.push(s3);
        else {
          var a3 = "";
          s3 = Ut(t3, s3);
          for (var o3 = false; ; ) {
            var u3 = e3.charAt(r3);
            if ("" === u3) {
              n3.push((s3 + a3).trim());
              break;
            }
            if (o3) ")" === u3 && (o3 = false);
            else {
              if ("," === u3) {
                r3 += 1, n3.push((s3 + a3).trim());
                break;
              }
              "(" === u3 && (o3 = true);
            }
            a3 += u3, r3 += 1;
          }
        }
      }
      return n3.join(", ");
    })(t2, i2) : "style" === r2 ? Rt(i2, Ht(t2)) : "object" === e2 && "data" === r2 ? Ut(t2, i2) : i2 : Ut(t2, i2);
  }
  function Vt(t2, e2, r2) {
    return ("video" === t2 || "audio" === t2) && "autoplay" === e2;
  }
  function Zt(t2, e2, r2) {
    if (!t2) return false;
    if (t2.nodeType !== t2.ELEMENT_NODE) return !!r2 && Zt(C.parentNode(t2), e2, r2);
    for (var i2 = t2.classList.length; i2--; ) if (e2.test(t2.classList[i2])) return true;
    return !!r2 && Zt(C.parentNode(t2), e2, r2);
  }
  function Jt(t2, e2, r2, i2) {
    var n2;
    if (it(t2)) {
      if (!C.childNodes(n2 = t2).length) return false;
    } else {
      if (null === C.parentElement(t2)) return false;
      n2 = C.parentElement(t2);
    }
    try {
      if ("string" == typeof e2) {
        if (i2) {
          if (n2.closest("." + e2)) return true;
        } else if (n2.classList.contains(e2)) return true;
      } else if (Zt(n2, e2, i2)) return true;
      if (r2) {
        if (i2) {
          if (n2.closest(r2)) return true;
        } else if (n2.matches(r2)) return true;
      }
    } catch (t3) {
    }
    return false;
  }
  function Qt(t2, e2, r2) {
    var i2 = t2.removeEventListener;
    "function" == typeof i2 && i2.call(t2, e2, r2);
  }
  var Xt = /* @__PURE__ */ new Map();
  function Kt(t2, e2) {
    return Array.from(t2.styleSheets).find(((t3) => t3.href === e2));
  }
  function Yt(t2) {
    return null == t2 ? "" : t2.toLowerCase();
  }
  var te = 50, ee = false, re = false;
  function ie(t2, e2) {
    var r2 = e2.doc, i2 = e2.mirror, n2 = e2.blockClass, s2 = e2.blockSelector, a2 = e2.maskTextClass, o2 = e2.maskTextSelector, u2 = e2.skipChild, l2 = void 0 !== u2 && u2, h2 = e2.inlineStylesheet, d2 = void 0 === h2 || h2, c2 = e2.maskInputOptions, f2 = void 0 === c2 ? {} : c2, p2 = e2.maskTextFn, g2 = e2.maskInputFn, m2 = e2.maskAllElementAttributes, y2 = void 0 !== m2 && m2, b2 = e2.maskAttributeFn, w2 = e2.slimDOMOptions, k2 = e2.dataURLOptions, _2 = void 0 === k2 ? {} : k2, S2 = e2.inlineImages, M2 = void 0 !== S2 && S2, I2 = e2.recordCanvas, A2 = void 0 !== I2 && I2, R2 = e2.canvasMaskingConfigured, T2 = e2.onSerialize, x2 = e2.onIframeLoad, E2 = e2.iframeLoadTimeout, O2 = void 0 === E2 ? 5e3 : E2, F2 = e2.onIframeListenerRegistered, L2 = e2.onStylesheetLoad, N2 = e2.stylesheetLoadTimeout, B2 = void 0 === N2 ? 5e3 : N2, W2 = e2.keepIframeSrcFn, U2 = void 0 === W2 ? () => false : W2, H2 = e2.newlyAddedElement, q2 = void 0 !== H2 && H2, G2 = e2.depth, V2 = void 0 === G2 ? 0 : G2, Z2 = e2.maxDepth, J2 = void 0 === Z2 ? te : Z2, Q2 = e2.needsMask, X2 = e2.preserveWhiteSpace, Y2 = void 0 === X2 || X2;
    if (V2 >= J2) return re = true, ee || (ee = true, console.warn("[rrweb-snapshot] DOM tree depth exceeded max depth of " + J2 + ". Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.")), null;
    Q2 || (Q2 = Jt(t2, a2, o2, void 0 === Q2)), D > 0 && (P.nodeCount += 1);
    var et2, rt2 = (function(t3, e3) {
      var r3 = e3.doc, i3 = e3.blockClass, n3 = e3.blockSelector, s3 = e3.needsMask, a3 = e3.inlineStylesheet, o3 = e3.maskInputOptions, u3 = void 0 === o3 ? {} : o3, l3 = e3.maskTextFn, h3 = e3.maskInputFn, d3 = e3.maskAllElementAttributes, c3 = void 0 !== d3 && d3, f3 = e3.maskAttributeFn, p3 = e3.dataURLOptions, g3 = void 0 === p3 ? {} : p3, m3 = e3.inlineImages, y3 = e3.recordCanvas, b3 = e3.canvasMaskingConfigured, w3 = e3.keepIframeSrcFn, k3 = e3.newlyAddedElement, _3 = void 0 !== k3 && k3, S3 = (function(t4, e4) {
        if (e4.hasNode(t4)) {
          var r4 = e4.getId(t4);
          return 1 === r4 ? void 0 : r4;
        }
      })(r3, e3.mirror);
      switch (t3.nodeType) {
        case t3.DOCUMENT_NODE:
          return "CSS1Compat" !== t3.compatMode ? { type: v.Document, childNodes: [], compatMode: t3.compatMode } : { type: v.Document, childNodes: [] };
        case t3.DOCUMENT_TYPE_NODE:
          return { type: v.DocumentType, name: t3.name, publicId: t3.publicId, systemId: t3.systemId, rootId: S3 };
        case t3.ELEMENT_NODE:
          return (function(t4, e4) {
            for (var r4, i4, n4, s4 = e4.doc, a4 = e4.inlineStylesheet, o4 = e4.maskInputOptions, u4 = void 0 === o4 ? {} : o4, l4 = e4.maskInputFn, h4 = e4.maskAllElementAttributes, d4 = void 0 !== h4 && h4, c4 = e4.maskAttributeFn, f4 = e4.dataURLOptions, p4 = void 0 === f4 ? {} : f4, g4 = e4.inlineImages, m4 = e4.recordCanvas, y4 = e4.canvasMaskingConfigured, b4 = e4.keepIframeSrcFn, w4 = e4.newlyAddedElement, k4 = void 0 !== w4 && w4, _4 = e4.rootId, S4 = (function(t5, e5, r5) {
              try {
                if ("string" == typeof e5) {
                  if (t5.classList.contains(e5)) return true;
                } else for (var i5 = t5.classList.length; i5--; ) if (e5.test(t5.classList[i5])) return true;
                if (r5) return t5.matches(r5);
              } catch (t6) {
              }
              return false;
            })(t4, e4.blockClass, e4.blockSelector), M3 = (function(t5) {
              if (t5 instanceof HTMLFormElement) return "form";
              var e5 = bt(t5.tagName);
              return Pt.test(e5) ? "div" : e5;
            })(t4), I3 = /* @__PURE__ */ new Set(), A3 = {}, R3 = t4.attributes.length, T3 = 0; R3 > T3; T3++) {
              var x3 = t4.attributes[T3];
              Vt(M3, x3.name) || (A3[x3.name] = Gt(s4, M3, bt(x3.name), x3.value, t4, p4));
            }
            if ("link" === M3 && a4 && !S4) {
              var E3 = t4.sheet;
              if (!E3) {
                var O3 = (function(t5) {
                  return t5.href;
                })(t4);
                O3 && !(E3 = Kt(s4, O3)) && O3.includes(".css") && (E3 = Kt(s4, window.location.origin + "/" + O3.replace(window.location.href, "")));
              }
              var F3 = null;
              E3 && (tt(E3) ? D > 0 && (z.push(t4), j += 1) : F3 = lt(E3)), F3 && (delete A3.rel, delete A3.href, A3._cssText = F3);
            }
            if ("style" === M3 && t4.sheet && !(t4.innerText || C.textContent(t4) || "").trim().length) {
              var L3 = K((() => lt(t4.sheet)));
              L3 && (A3._cssText = L3);
            }
            if ("input" === M3 || "textarea" === M3 || "select" === M3) {
              var N3 = t4.value, P2 = t4.checked;
              "radio" !== A3.type && "checkbox" !== A3.type && "submit" !== A3.type && "button" !== A3.type && N3 ? A3.value = yt({ element: t4, type: St(t4), tagName: M3, value: N3, maskInputOptions: u4, maskInputFn: l4 }) : P2 && (A3.checked = P2);
            }
            if ("option" === M3 && (t4.selected && !u4.select ? A3.selected = true : delete A3.selected), "dialog" === M3 && t4.open) {
              try {
                A3.rr_open_mode = t4.matches("dialog:modal") ? "modal" : "non-modal";
              } catch (t5) {
                A3.rr_open_mode = "modal", A3.ph_rr_could_not_detect_modal = true;
              }
              I3.add("rr_open_mode");
            }
            if ("canvas" === M3 && m4 && !(null == y4 ? void 0 : y4())) {
              if ("2d" === t4.__context) (function(t5) {
                var e5 = t5.getContext("2d");
                if (!e5) return true;
                for (var r5 = 0; t5.width > r5; r5 += 50) for (var i5 = 0; t5.height > i5; i5 += 50) {
                  var n5 = e5.getImageData;
                  if (new Uint32Array((_t in n5 ? n5[_t] : n5).call(e5, r5, i5, Math.min(50, t5.width - r5), Math.min(50, t5.height - i5)).data.buffer).some(((t6) => 0 !== t6))) return false;
                }
                return true;
              })(t4) || (A3.rr_dataURL = t4.toDataURL(p4.type, p4.quality));
              else if (!("__context" in t4)) {
                var B3 = t4.toDataURL(p4.type, p4.quality), W3 = s4.createElement("canvas");
                W3.width = t4.width, W3.height = t4.height, B3 !== W3.toDataURL(p4.type, p4.quality) && (A3.rr_dataURL = B3);
              }
            }
            var U3, H3, q3 = false;
            if ("img" === M3 && g4) {
              Tt || (Tt = s4.createElement("canvas"), xt = Tt.getContext("2d"));
              var G3 = t4, V3 = G3.currentSrc || G3.getAttribute("src") || "<unknown-src>", Z3 = G3.crossOrigin, J3 = (e5, r5) => q3 ? kt({ element: t4, name: e5, value: r5, maskAllElementAttributes: d4, maskAttributeFn: c4 }) : r5, Q3 = () => {
                Qt(G3, "load", Q3);
                try {
                  Tt.width = G3.naturalWidth, Tt.height = G3.naturalHeight, xt.drawImage(G3, 0, 0);
                  var t5 = Tt.toDataURL(p4.type, p4.quality);
                  A3.rr_dataURL = J3("rr_dataURL", t5);
                } catch (t6) {
                  if ("anonymous" !== G3.crossOrigin) return G3.crossOrigin = "anonymous", void (G3.complete && 0 !== G3.naturalWidth ? Q3() : G3.addEventListener("load", Q3));
                  console.warn("Cannot inline img src=" + V3 + "! Error: " + t6);
                }
                "anonymous" === G3.crossOrigin && (Z3 ? A3.crossOrigin = J3("crossOrigin", Z3) : G3.removeAttribute("crossorigin"));
              };
              G3.complete && 0 !== G3.naturalWidth ? Q3() : G3.addEventListener("load", Q3);
            }
            if ("audio" === M3 || "video" === M3) {
              var X3 = A3;
              X3.rr_mediaState = t4.paused ? "paused" : "played", I3.add("rr_mediaState"), X3.rr_mediaCurrentTime = t4.currentTime, X3.rr_mediaPlaybackRate = t4.playbackRate, X3.rr_mediaMuted = t4.muted, X3.rr_mediaLoop = t4.loop, X3.rr_mediaVolume = t4.volume;
            }
            if (k4 || (t4.scrollLeft && (A3.rr_scrollLeft = t4.scrollLeft), t4.scrollTop && (A3.rr_scrollTop = t4.scrollTop)), S4) {
              var Y3 = t4.getBoundingClientRect(), et3 = Y3.width, rt3 = Y3.height, it2 = Y3.left, nt2 = Y3.top, st2 = null == (r4 = s4.defaultView) ? void 0 : r4.getComputedStyle(t4);
              A3 = { class: A3.class, rr_width: et3 + "px", rr_height: rt3 + "px", rr_left: Math.floor(it2 + ((null == (i4 = s4.defaultView) ? void 0 : i4.scrollX) || 0)) + "px", rr_top: Math.floor(nt2 + ((null == (n4 = s4.defaultView) ? void 0 : n4.scrollY) || 0)) + "px" }, I3.add("rr_width"), I3.add("rr_height"), I3.add("rr_left"), I3.add("rr_top"), st2 && (A3.rr_position = st2.position || "static", I3.add("rr_position"), st2.transform && "none" !== st2.transform && (A3.rr_transform = st2.transform, I3.add("rr_transform")), st2.display && st2.display.startsWith("inline") && (A3.rr_display = st2.display, I3.add("rr_display")));
            }
            if ("iframe" !== M3 || b4(A3.src) || (t4.contentDocument || (A3.rr_src = A3.src), delete A3.src), d4 || c4) for (var at3 of Object.entries(A3)) {
              var ot3 = at3[0], ut3 = at3[1];
              "string" != typeof ut3 && null !== ut3 || (A3[ot3] = kt({ element: t4, name: ot3, value: ut3, maskAllElementAttributes: d4, maskAttributeFn: c4, isGenerated: I3.has(ot3) }));
            }
            q3 = true;
            try {
              customElements.get(M3) && (U3 = true);
            } catch (t5) {
            }
            return { type: v.Element, tagName: M3, attributes: A3, childNodes: [], isSVG: (H3 = t4, Boolean("svg" === H3.tagName || H3.ownerSVGElement) || void 0), needBlock: S4, rootId: _4, isCustom: U3 };
          })(t3, { doc: r3, blockClass: i3, blockSelector: n3, inlineStylesheet: a3, maskInputOptions: u3, maskInputFn: h3, maskAllElementAttributes: c3, maskAttributeFn: f3, dataURLOptions: g3, inlineImages: m3, recordCanvas: y3, canvasMaskingConfigured: b3, keepIframeSrcFn: w3, newlyAddedElement: _3, rootId: S3 });
        case t3.TEXT_NODE:
          return (function(t4, e4) {
            var r4, i4 = e4.needsMask, n4 = e4.maskTextFn, s4 = e4.rootId, a4 = C.parentNode(t4), o4 = a4 && a4.tagName, u4 = C.textContent(t4), l4 = "STYLE" === o4 || void 0, h4 = "SCRIPT" === o4 || void 0;
            if (l4 && u4) {
              try {
                if (t4.nextSibling || t4.previousSibling) ;
                else if (tt(a4.sheet)) ;
                else if (null == (r4 = a4.sheet) ? void 0 : r4.cssRules) {
                  var d4 = lt(a4.sheet);
                  d4 && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(d4) && (u4 = d4);
                }
              } catch (e5) {
                console.warn("Cannot get CSS styles from text's parentNode. Error: " + e5, t4);
              }
              u4 = Rt(u4, Ht(e4.doc));
            }
            return h4 && (u4 = "SCRIPT_PLACEHOLDER"), !l4 && !h4 && u4 && i4 && (u4 = n4 ? n4(u4, C.parentElement(t4)) : u4.replace(/[\S]/g, "*")), { type: v.Text, textContent: u4 || "", isStyle: l4, rootId: s4 };
          })(t3, { doc: r3, needsMask: s3, maskTextFn: l3, rootId: S3 });
        case t3.CDATA_SECTION_NODE:
          return { type: v.CDATA, textContent: "", rootId: S3 };
        case t3.COMMENT_NODE:
          return { type: v.Comment, textContent: C.textContent(t3) || "", rootId: S3 };
        default:
          return false;
      }
    })(t2, { doc: r2, mirror: i2, blockClass: n2, blockSelector: s2, needsMask: Q2, inlineStylesheet: d2, maskInputOptions: f2, maskTextFn: p2, maskInputFn: g2, maskAllElementAttributes: y2, maskAttributeFn: b2, dataURLOptions: _2, inlineImages: M2, recordCanvas: A2, canvasMaskingConfigured: R2, keepIframeSrcFn: U2, newlyAddedElement: q2 });
    if (!rt2) return console.warn(t2, "not serialized"), null;
    et2 = i2.hasNode(t2) ? i2.getId(t2) : (function(t3, e3) {
      if (e3.comment && t3.type === v.Comment) return true;
      if (t3.type === v.Element) {
        if (e3.script && ("script" === t3.tagName || "link" === t3.tagName && ("preload" === t3.attributes.rel && "script" === t3.attributes.as || "modulepreload" === t3.attributes.rel) || "link" === t3.tagName && "prefetch" === t3.attributes.rel && "string" == typeof t3.attributes.href && "js" === (function(t4, e4) {
          var r3, i3;
          try {
            i3 = new URL(t4, window.location.href);
          } catch (t5) {
            return null;
          }
          var n3 = i3.pathname.match(/\.([0-9a-z]+)(?:$)/i);
          return null !== (r3 = null == n3 ? void 0 : n3[1]) && void 0 !== r3 ? r3 : null;
        })(t3.attributes.href))) return true;
        if (e3.headFavicon && ("link" === t3.tagName && "shortcut icon" === t3.attributes.rel || "meta" === t3.tagName && (Yt(t3.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Yt(t3.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(Yt(t3.attributes.rel))))) return true;
        if ("meta" === t3.tagName) {
          if (e3.headMetaDescKeywords && Yt(t3.attributes.name).match(/^description|keywords$/)) return true;
          if (e3.headMetaSocial && (Yt(t3.attributes.property).match(/^(og|twitter|fb):/) || Yt(t3.attributes.name).match(/^(og|twitter):/) || "pinterest" === Yt(t3.attributes.name))) return true;
          if (e3.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(Yt(t3.attributes.name))) return true;
          if (e3.headMetaHttpEquiv && void 0 !== t3.attributes["http-equiv"]) return true;
          if (e3.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(Yt(t3.attributes.name)) || Yt(t3.attributes.property).match(/^article:/) || Yt(t3.attributes.property).match(/^product:/))) return true;
          if (e3.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(Yt(t3.attributes.name))) return true;
        }
      }
      return false;
    })(rt2, w2) || !Y2 && rt2.type === v.Text && !rt2.isStyle && !rt2.textContent.replace(/^\s+|\s+$/gm, "").length ? Bt : $t();
    var at2 = Object.assign(rt2, { id: et2 });
    if (i2.add(t2, at2), et2 === Bt) return null;
    T2 && T2(t2);
    var ot2 = !l2;
    if (at2.type === v.Element) {
      ot2 = ot2 && !at2.needBlock, delete at2.needBlock;
      var ut2 = C.shadowRoot(t2);
      ut2 && st(ut2) && (at2.isShadowHost = true);
    }
    if ((at2.type === v.Document || at2.type === v.Element) && ot2) {
      w2.headWhitespace && at2.type === v.Element && "head" === at2.tagName && (Y2 = false);
      var ht2 = { doc: r2, mirror: i2, blockClass: n2, blockSelector: s2, needsMask: Q2, maskTextClass: a2, maskTextSelector: o2, skipChild: l2, inlineStylesheet: d2, maskInputOptions: f2, maskTextFn: p2, maskInputFn: g2, maskAllElementAttributes: y2, maskAttributeFn: b2, slimDOMOptions: w2, dataURLOptions: _2, inlineImages: M2, recordCanvas: A2, canvasMaskingConfigured: R2, preserveWhiteSpace: Y2, onSerialize: T2, onIframeLoad: x2, iframeLoadTimeout: O2, onIframeListenerRegistered: F2, onStylesheetLoad: L2, stylesheetLoadTimeout: B2, keepIframeSrcFn: U2, depth: V2 + 1, maxDepth: J2 };
      if (at2.type === v.Element && "textarea" === at2.tagName && void 0 !== at2.attributes.value) ;
      else for (var dt2 of Array.from(C.childNodes(t2))) {
        var ct2 = ie(dt2, ht2);
        ct2 && at2.childNodes.push(ct2);
      }
      var vt2 = null;
      if (it(t2) && (vt2 = C.shadowRoot(t2))) for (var ft2 of Array.from(C.childNodes(vt2))) {
        var pt2 = ie(ft2, ht2);
        pt2 && (st(vt2) && (pt2.isShadow = true), at2.childNodes.push(pt2));
      }
    }
    var gt2 = C.parentNode(t2);
    if (gt2 && nt(gt2) && st(gt2) && (at2.isShadow = true), at2.type === v.Element && "iframe" === at2.tagName) {
      var mt2 = (function(t3, e3, r3) {
        var i3, n3 = () => {
        }, s3 = t3.contentWindow;
        if (!s3) return n3;
        try {
          i3 = s3.document.readyState;
        } catch (t4) {
          return n3;
        }
        var a3 = () => e3();
        if ("complete" !== i3) {
          var o3 = false, u3 = null, l3 = () => {
            o3 || (o3 = true, null !== u3 && (clearTimeout(u3), u3 = null), Qt(t3, "load", h3), t3.addEventListener("load", a3), e3());
          }, h3 = () => l3();
          return u3 = setTimeout(l3, r3), t3.addEventListener("load", h3), () => {
            null !== u3 && (clearTimeout(u3), u3 = null), o3 ? Qt(t3, "load", a3) : (o3 = true, Qt(t3, "load", h3));
          };
        }
        var d3, c3 = "about:blank";
        try {
          d3 = s3.location.href;
        } catch (t4) {
          return n3;
        }
        if (d3 !== c3 || t3.src === c3 || "" === t3.src) {
          var v2 = setTimeout(e3, 0);
          return t3.addEventListener("load", a3), () => {
            clearTimeout(v2), Qt(t3, "load", a3);
          };
        }
        return t3.addEventListener("load", a3), () => {
          Qt(t3, "load", a3);
        };
      })(t2, (() => {
        var e3 = t2.contentDocument;
        if (e3 && x2) {
          var r3 = ie(e3, { doc: e3, mirror: i2, blockClass: n2, blockSelector: s2, needsMask: Q2, maskTextClass: a2, maskTextSelector: o2, skipChild: false, inlineStylesheet: d2, maskInputOptions: f2, maskTextFn: p2, maskInputFn: g2, maskAllElementAttributes: y2, maskAttributeFn: b2, slimDOMOptions: w2, dataURLOptions: _2, inlineImages: M2, recordCanvas: A2, canvasMaskingConfigured: R2, preserveWhiteSpace: Y2, onSerialize: T2, onIframeLoad: x2, iframeLoadTimeout: O2, onIframeListenerRegistered: F2, onStylesheetLoad: L2, stylesheetLoadTimeout: B2, keepIframeSrcFn: U2, depth: V2 + 1, maxDepth: J2 });
          r3 && x2(t2, r3);
        }
      }), O2);
      null == F2 || F2(t2, mt2);
    }
    return at2.type === v.Element && "link" === at2.tagName && "stylesheet" === at2.attributes.rel && (function(e3, u3, l3) {
      if (!Xt.has(e3)) {
        var h3;
        try {
          h3 = e3.sheet;
        } catch (t3) {
          return;
        }
        if (!h3) {
          var c3 = new AbortController(), v2 = false, m3 = () => {
            if (!v2) {
              v2 = true;
              try {
                (() => {
                  if (L2) {
                    var e4 = ie(t2, { doc: r2, mirror: i2, blockClass: n2, blockSelector: s2, needsMask: Q2, maskTextClass: a2, maskTextSelector: o2, skipChild: false, inlineStylesheet: d2, maskInputOptions: f2, maskTextFn: p2, maskInputFn: g2, maskAllElementAttributes: y2, maskAttributeFn: b2, slimDOMOptions: w2, dataURLOptions: _2, inlineImages: M2, recordCanvas: A2, canvasMaskingConfigured: R2, preserveWhiteSpace: Y2, onSerialize: T2, onIframeLoad: x2, iframeLoadTimeout: O2, onStylesheetLoad: L2, stylesheetLoadTimeout: B2, keepIframeSrcFn: U2, depth: V2, maxDepth: J2 });
                    e4 && L2(t2, e4);
                  }
                })();
              } finally {
                Xt.delete(e3), c3.abort();
              }
            }
          }, k3 = setTimeout(m3, l3);
          c3.signal.addEventListener("abort", (() => clearTimeout(k3)), { once: true }), e3.addEventListener("load", m3, { signal: c3.signal, once: true }), Xt.set(e3, c3);
        }
      }
    })(t2, 0, B2), at2;
  }
  function ne(t2) {
    return true === t2 || "all" === t2 ? { script: true, comment: true, headFavicon: true, headWhitespace: true, headMetaSocial: true, headMetaRobots: true, headMetaHttpEquiv: true, headMetaVerification: true, headMetaAuthorship: "all" === t2, headMetaDescKeywords: "all" === t2, headTitleMutations: "all" === t2 } : false === t2 ? {} : t2;
  }
  class se {
    constructor() {
      a(this, "parentElement", null), a(this, "parentNode", null), a(this, "ownerDocument"), a(this, "firstChild", null), a(this, "lastChild", null), a(this, "previousSibling", null), a(this, "nextSibling", null), a(this, "ELEMENT_NODE", 1), a(this, "TEXT_NODE", 3), a(this, "nodeType"), a(this, "nodeName"), a(this, "RRNodeType");
    }
    get childNodes() {
      for (var t2 = [], e2 = this.firstChild; e2; ) t2.push(e2), e2 = e2.nextSibling;
      return t2;
    }
    contains(t2) {
      if (!(t2 instanceof se)) return false;
      if (t2.ownerDocument !== this.ownerDocument) return false;
      if (t2 === this) return true;
      for (; t2.parentNode; ) {
        if (t2.parentNode === this) return true;
        t2 = t2.parentNode;
      }
      return false;
    }
    appendChild(t2) {
      throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.");
    }
    insertBefore(t2, e2) {
      throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.");
    }
    removeChild(t2) {
      throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.");
    }
    toString() {
      return "RRNode";
    }
  }
  function ae(t2, e2, r2) {
    void 0 === r2 && (r2 = document);
    var i2 = { capture: true, passive: true };
    return r2.addEventListener(t2, e2, i2), () => oe(r2, t2, e2, i2);
  }
  function oe(t2, e2, r2, i2) {
    ue((() => {
      var n2 = t2.removeEventListener;
      "function" == typeof n2 && (void 0 !== i2 ? n2.call(t2, e2, r2, i2) : n2.call(t2, e2, r2));
    }));
  }
  function ue(t2) {
    try {
      t2();
    } catch (t3) {
      if (!(t3 instanceof DOMException && "SecurityError" === t3.name)) throw t3;
    }
  }
  var le = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.", he = { map: {}, getId() {
    return console.error(le), -1;
  }, getNode() {
    return console.error(le), null;
  }, removeNodeFromMap() {
    console.error(le);
  }, has() {
    return console.error(le), false;
  }, reset() {
    console.error(le);
  } };
  function de(t2, e2, r2) {
    void 0 === r2 && (r2 = {});
    var i2 = null, n2 = 0;
    return function() {
      for (var s2 = arguments.length, a2 = new Array(s2), o2 = 0; s2 > o2; o2++) a2[o2] = arguments[o2];
      var u2 = Date.now();
      n2 || false !== r2.leading || (n2 = u2);
      var l2 = e2 - (u2 - n2), h2 = this;
      0 >= l2 || l2 > e2 ? (i2 && (clearTimeout(i2), i2 = null), n2 = u2, t2.apply(h2, a2)) : i2 || false === r2.trailing || (i2 = setTimeout((() => {
        n2 = false === r2.leading ? 0 : Date.now(), i2 = null, t2.apply(h2, a2);
      }), l2));
    };
  }
  function ce(t2, e2, r2, i2, n2) {
    void 0 === n2 && (n2 = window);
    var s2 = n2.Object.getOwnPropertyDescriptor(t2, e2);
    return n2.Object.defineProperty(t2, e2, i2 ? r2 : { set(t3) {
      if (setTimeout((() => {
        try {
          r2.set.call(this, t3);
        } catch (t4) {
        }
      }), 0), s2 && s2.set) {
        if (s2.get) try {
          s2.get.call(this);
        } catch (t4) {
          return;
        }
        s2.set.call(this, t3);
      }
    } }), () => ce(t2, e2, s2 || {}, true);
  }
  "undefined" != typeof window && window.Proxy && window.Reflect && (he = new Proxy(he, { get(t2, e2, r2) {
    return "map" === e2 && console.error(le), Reflect.get(t2, e2, r2);
  } }));
  var ve = Date.now;
  function fe(t2) {
    var e2, r2, i2, n2, s2 = t2.document;
    return { left: s2.scrollingElement ? s2.scrollingElement.scrollLeft : void 0 !== t2.pageXOffset ? t2.pageXOffset : s2.documentElement.scrollLeft || (null == s2 ? void 0 : s2.body) && (null == (e2 = C.parentElement(s2.body)) ? void 0 : e2.scrollLeft) || (null == (r2 = null == s2 ? void 0 : s2.body) ? void 0 : r2.scrollLeft) || 0, top: s2.scrollingElement ? s2.scrollingElement.scrollTop : void 0 !== t2.pageYOffset ? t2.pageYOffset : (null == s2 ? void 0 : s2.documentElement.scrollTop) || (null == s2 ? void 0 : s2.body) && (null == (i2 = C.parentElement(s2.body)) ? void 0 : i2.scrollTop) || (null == (n2 = null == s2 ? void 0 : s2.body) ? void 0 : n2.scrollTop) || 0 };
  }
  function pe() {
    return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight;
  }
  function ge() {
    return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth;
  }
  function me(t2) {
    return t2 ? t2.nodeType === t2.ELEMENT_NODE ? t2 : C.parentElement(t2) : null;
  }
  function ye(t2, e2, r2, i2) {
    if (!t2) return false;
    var n2 = me(t2);
    if (!n2) return false;
    try {
      if ("string" == typeof e2) {
        if (n2.classList.contains(e2)) return true;
        if (i2 && null !== n2.closest("." + e2)) return true;
      } else if (Zt(n2, e2, i2)) return true;
    } catch (t3) {
    }
    if (r2) {
      if (n2.matches(r2)) return true;
      if (i2 && null !== n2.closest(r2)) return true;
    }
    return false;
  }
  function be(t2, e2, r2) {
    return !("TITLE" !== t2.tagName || !r2.headTitleMutations) || e2.getId(t2) === Bt;
  }
  function we(t2, e2) {
    if (nt(t2)) return false;
    var r2 = e2.getId(t2);
    if (!e2.has(r2)) return true;
    var i2 = C.parentNode(t2);
    return (!i2 || i2.nodeType !== t2.DOCUMENT_NODE) && (!i2 || we(i2, e2));
  }
  function ke(t2) {
    return Boolean(t2.changedTouches);
  }
  function _e(t2, e2) {
    return Boolean("IFRAME" === t2.nodeName && e2.getMeta(t2));
  }
  function Se(t2, e2) {
    return Boolean("LINK" === t2.nodeName && t2.nodeType === t2.ELEMENT_NODE && t2.getAttribute && "stylesheet" === t2.getAttribute("rel") && e2.getMeta(t2));
  }
  function Me(t2) {
    return !!t2 && (t2 instanceof se && "shadowRoot" in t2 ? Boolean(t2.shadowRoot) : Boolean(C.shadowRoot(t2)));
  }
  /[1-9][0-9]{12}/.test(Date.now().toString()) || (ve = () => (/* @__PURE__ */ new Date()).getTime());
  class Ce {
    constructor() {
      a(this, "id", 1), a(this, "styleIDMap", /* @__PURE__ */ new WeakMap()), a(this, "idStyleMap", /* @__PURE__ */ new Map());
    }
    getId(t2) {
      var e2;
      return null !== (e2 = this.styleIDMap.get(t2)) && void 0 !== e2 ? e2 : -1;
    }
    has(t2) {
      return this.styleIDMap.has(t2);
    }
    add(t2, e2) {
      return this.has(t2) ? this.getId(t2) : (r2 = void 0 === e2 ? this.id++ : e2, this.styleIDMap.set(t2, r2), this.idStyleMap.set(r2, t2), r2);
      var r2;
    }
    getStyle(t2) {
      return this.idStyleMap.get(t2) || null;
    }
    reset() {
      this.styleIDMap = /* @__PURE__ */ new WeakMap(), this.idStyleMap = /* @__PURE__ */ new Map(), this.id = 1;
    }
    generateId() {
      return this.id++;
    }
  }
  function Ie(t2) {
    var e2, r2 = null;
    return "getRootNode" in t2 && (null == (e2 = C.getRootNode(t2)) ? void 0 : e2.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && C.host(C.getRootNode(t2)) && (r2 = C.host(C.getRootNode(t2))), r2;
  }
  function Ae(t2) {
    var e2 = t2.ownerDocument;
    return !!e2 && (C.contains(e2, t2) || (function(t3) {
      var e3 = t3.ownerDocument;
      if (!e3) return false;
      var r2 = (function(t4) {
        for (var e4, r3 = t4; e4 = Ie(r3); ) r3 = e4;
        return r3;
      })(t3);
      return C.contains(e3, r2);
    })(t2));
  }
  function Re(t2) {
    return "__ln" in t2;
  }
  class Te {
    constructor() {
      a(this, "length", 0), a(this, "head", null), a(this, "tail", null);
    }
    get(t2) {
      if (t2 >= this.length) throw new Error("Position outside of list range");
      for (var e2 = this.head, r2 = 0; t2 > r2; r2++) e2 = (null == e2 ? void 0 : e2.next) || null;
      return e2;
    }
    addNode(t2) {
      var e2 = { value: t2, previous: null, next: null };
      if (t2.__ln = e2, t2.previousSibling && Re(t2.previousSibling)) {
        var r2 = t2.previousSibling.__ln.next;
        e2.next = r2, e2.previous = t2.previousSibling.__ln, t2.previousSibling.__ln.next = e2, r2 && (r2.previous = e2);
      } else if (t2.nextSibling && Re(t2.nextSibling) && t2.nextSibling.__ln.previous) {
        var i2 = t2.nextSibling.__ln.previous;
        e2.previous = i2, e2.next = t2.nextSibling.__ln, t2.nextSibling.__ln.previous = e2, i2 && (i2.next = e2);
      } else this.head && (this.head.previous = e2), e2.next = this.head, this.head = e2;
      null === e2.next && (this.tail = e2), this.length++;
    }
    removeNode(t2) {
      var e2 = t2.__ln;
      this.head && (e2.previous ? (e2.previous.next = e2.next, e2.next ? e2.next.previous = e2.previous : this.tail = e2.previous) : (this.head = e2.next, this.head ? this.head.previous = null : this.tail = null), t2.__ln && delete t2.__ln, this.length--);
    }
  }
  var xe, Ee = (t2, e2) => t2 + "@" + e2;
  class Oe {
    constructor() {
      a(this, "frozen", false), a(this, "locked", false), a(this, "texts", []), a(this, "attributes", []), a(this, "attributeMap", /* @__PURE__ */ new WeakMap()), a(this, "generatedAttributes", /* @__PURE__ */ new WeakMap()), a(this, "removes", []), a(this, "mapRemoves", []), a(this, "movedMap", {}), a(this, "addedSet", /* @__PURE__ */ new Set()), a(this, "movedSet", /* @__PURE__ */ new Set()), a(this, "droppedSet", /* @__PURE__ */ new Set()), a(this, "removesSubTreeCache", /* @__PURE__ */ new Set()), a(this, "mutationCb"), a(this, "blockClass"), a(this, "blockSelector"), a(this, "maskTextClass"), a(this, "maskTextSelector"), a(this, "inlineStylesheet"), a(this, "maskInputOptions"), a(this, "maskTextFn"), a(this, "maskInputFn"), a(this, "maskAllElementAttributes"), a(this, "maskAttributeFn"), a(this, "keepIframeSrcFn"), a(this, "recordCanvas"), a(this, "canvasMaskingConfigured"), a(this, "inlineImages"), a(this, "slimDOMOptions"), a(this, "dataURLOptions"), a(this, "doc"), a(this, "mirror"), a(this, "iframeManager"), a(this, "stylesheetManager"), a(this, "shadowDomManager"), a(this, "canvasManager"), a(this, "processedNodeManager"), a(this, "unattachedDoc"), a(this, "canvasManagerReleased", false), a(this, "processMutations", ((t2) => {
        t2.forEach(this.processMutation), this.emit();
      })), a(this, "emit", (() => {
        if (!this.frozen && !this.locked) {
          var t2, e2, r2 = A(), i2 = O();
          try {
            this.processBufferedMutations();
          } finally {
            t2 = A() - r2, e2 = i2, D > 0 || F(t2, null != e2 ? e2 : R) || t2 > H.slowestBatchMs && (H.slowestBatchMs = t2);
          }
        }
      })), a(this, "processBufferedMutations", (() => {
        for (var t2 = [], e2 = /* @__PURE__ */ new Set(), r2 = new Te(), i2 = (t3) => {
          for (var e3 = t3, r3 = Bt; r3 === Bt; ) r3 = (e3 = e3 && e3.nextSibling) && this.mirror.getId(e3);
          return r3;
        }, n2 = (n3) => {
          var s3 = C.parentNode(n3);
          if (s3 && Ae(n3) && "TEXTAREA" !== s3.tagName) {
            var a3 = nt(s3) ? this.mirror.getId(Ie(n3)) : this.mirror.getId(s3), o3 = i2(n3);
            if (-1 === a3 || -1 === o3) return r2.addNode(n3);
            var u3 = ie(n3, { doc: this.doc, mirror: this.mirror, blockClass: this.blockClass, blockSelector: this.blockSelector, maskTextClass: this.maskTextClass, maskTextSelector: this.maskTextSelector, skipChild: true, newlyAddedElement: true, inlineStylesheet: this.inlineStylesheet, maskInputOptions: this.maskInputOptions, maskTextFn: this.maskTextFn, maskInputFn: this.maskInputFn, maskAllElementAttributes: this.maskAllElementAttributes, maskAttributeFn: this.maskAttributeFn, slimDOMOptions: this.slimDOMOptions, dataURLOptions: this.dataURLOptions, recordCanvas: this.recordCanvas, canvasMaskingConfigured: this.canvasMaskingConfigured, inlineImages: this.inlineImages, onSerialize: (t3) => {
              _e(t3, this.mirror) && this.iframeManager.addIframe(t3), Se(t3, this.mirror) && this.stylesheetManager.trackLinkElement(t3), Me(t3) && !ye(t3, this.blockClass, this.blockSelector, true) && this.shadowDomManager.addShadowRoot(C.shadowRoot(t3), this.doc);
            }, onIframeLoad: (t3, e3) => {
              this.iframeManager.attachIframe(t3, e3), this.shadowDomManager.observeAttachShadow(t3);
            }, onIframeListenerRegistered: (t3, e3) => {
              this.iframeManager.registerLoadListenerDisposer(t3, e3);
            }, onStylesheetLoad: (t3, e3) => {
              this.stylesheetManager.attachLinkElement(t3, e3);
            } });
            u3 && (t2.push({ parentId: a3, nextId: o3, node: u3 }), e2.add(u3.id));
          }
        }; this.mapRemoves.length; ) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
        for (var s2 of this.movedSet) De(this.removesSubTreeCache, s2) && !this.movedSet.has(C.parentNode(s2)) || n2(s2);
        for (var a2 of this.addedSet) Le(this.droppedSet, a2) || De(this.removesSubTreeCache, a2) ? Le(this.movedSet, a2) ? n2(a2) : this.droppedSet.add(a2) : n2(a2);
        for (var o2 = null; r2.length; ) {
          var u2 = null;
          if (o2) {
            var l2 = this.mirror.getId(C.parentNode(o2.value)), h2 = i2(o2.value);
            -1 !== l2 && -1 !== h2 && (u2 = o2);
          }
          if (!u2) for (var d2 = r2.tail; d2; ) {
            var c2 = d2;
            if (d2 = d2.previous, c2) {
              var v2 = this.mirror.getId(C.parentNode(c2.value));
              if (-1 === i2(c2.value)) continue;
              if (-1 !== v2) {
                u2 = c2;
                break;
              }
              var f2 = C.parentNode(c2.value);
              if (f2 && f2.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                var p2 = C.host(f2);
                if (-1 !== this.mirror.getId(p2)) {
                  u2 = c2;
                  break;
                }
              }
            }
          }
          if (!u2) {
            for (; r2.head; ) r2.removeNode(r2.head.value);
            break;
          }
          o2 = u2.previous, r2.removeNode(u2.value), n2(u2.value);
        }
        var g2 = { texts: this.texts.map(((t3) => {
          var e3 = t3.node, r3 = C.parentNode(e3);
          return r3 && "TEXTAREA" === r3.tagName && this.genTextAreaValueMutation(r3), { id: this.mirror.getId(e3), value: t3.value };
        })).filter(((t3) => !e2.has(t3.id))).filter(((t3) => this.mirror.has(t3.id))), attributes: this.attributes.map(((t3) => {
          var e3, r3 = t3.attributes;
          if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof r3.style) {
            var i3 = JSON.stringify(t3.styleDiff), n3 = JSON.stringify(t3._unchangedStyles);
            r3.style.length > i3.length && (i3 + n3).split("var(").length === r3.style.split("var(").length && (r3.style = t3.styleDiff);
          }
          if (this.maskAllElementAttributes || this.maskAttributeFn) for (var s3 of Object.entries(r3)) {
            var a3 = s3[0], o3 = s3[1];
            "string" != typeof o3 && null !== o3 || (r3[a3] = kt({ element: t3.node, name: a3, value: o3, maskAllElementAttributes: this.maskAllElementAttributes, maskAttributeFn: this.maskAttributeFn, isGenerated: null == (e3 = this.generatedAttributes.get(t3.node)) ? void 0 : e3.has(a3) }));
          }
          return { id: this.mirror.getId(t3.node), attributes: r3 };
        })).filter(((t3) => !e2.has(t3.id))).filter(((t3) => this.mirror.has(t3.id))), removes: this.removes, adds: t2 };
        this.texts = [], this.attributes = [], this.attributeMap = /* @__PURE__ */ new WeakMap(), this.generatedAttributes = /* @__PURE__ */ new WeakMap(), this.removes = [], this.addedSet = /* @__PURE__ */ new Set(), this.movedSet = /* @__PURE__ */ new Set(), this.droppedSet = /* @__PURE__ */ new Set(), this.removesSubTreeCache = /* @__PURE__ */ new Set(), this.movedMap = {}, (g2.texts.length || g2.attributes.length || g2.removes.length || g2.adds.length) && this.mutationCb(g2);
      })), a(this, "bufferBelongsToIframe", ((t2) => this.doc === t2.contentDocument)), a(this, "genTextAreaValueMutation", ((t2) => {
        var e2 = this.attributeMap.get(t2);
        e2 || (this.attributes.push(e2 = { node: t2, attributes: {}, styleDiff: {}, _unchangedStyles: {} }), this.attributeMap.set(t2, e2));
        var r2 = Array.from(C.childNodes(t2), ((t3) => C.textContent(t3) || "")).join("");
        e2.attributes.value = yt({ element: t2, maskInputOptions: this.maskInputOptions, tagName: t2.tagName, type: St(t2), value: r2, maskInputFn: this.maskInputFn });
      })), a(this, "processMutation", ((t2) => {
        var e2;
        if (!be(t2.target, this.mirror, this.slimDOMOptions)) switch (t2.type) {
          case "characterData":
            var r2 = C.textContent(t2.target);
            ye(t2.target, this.blockClass, this.blockSelector, false) || r2 === t2.oldValue || this.texts.push({ value: Jt(t2.target, this.maskTextClass, this.maskTextSelector, true) && r2 ? this.maskTextFn ? this.maskTextFn(r2, me(t2.target)) : r2.replace(/[\S]/g, "*") : r2, node: t2.target });
            break;
          case "attributes":
            var i2, n2 = t2.target, s2 = t2.attributeName, a2 = null !== (i2 = t2.attributeNamespace) && void 0 !== i2 ? i2 : null, o2 = (function(t3, e3, r3) {
              if (!r3) return e3;
              var i3 = t3.getAttributeNodeNS(r3, e3);
              if (i3) return i3.name;
              if ("http://www.w3.org/1999/xlink" === r3) return "xlink:" + e3;
              if ("http://www.w3.org/XML/1998/namespace" === r3) return "xml:" + e3;
              if ("http://www.w3.org/2000/xmlns/" === r3) return "xmlns" === e3 ? e3 : "xmlns:" + e3;
              var n3 = t3.lookupPrefix(r3);
              return n3 ? n3 + ":" + e3 : e3;
            })(n2, s2, a2), u2 = a2 ? n2.getAttributeNS(a2, s2) : t2.target.getAttribute(s2);
            if ("value" === o2) {
              var l2 = n2, h2 = St(l2);
              u2 = yt({ element: l2, maskInputOptions: this.maskInputOptions, tagName: n2.tagName, type: h2, value: u2, maskInputFn: this.maskInputFn });
            }
            if (ye(t2.target, this.blockClass, this.blockSelector, false) || u2 === t2.oldValue) return;
            var d2 = this.attributeMap.get(t2.target), c2 = "IFRAME" === n2.tagName && "src" === o2;
            if (c2 && !this.keepIframeSrcFn(u2) && n2.contentDocument) return;
            if (d2 || (this.attributes.push(d2 = { node: t2.target, attributes: {}, styleDiff: {}, _unchangedStyles: {} }), this.attributeMap.set(t2.target, d2)), "type" === o2 && "INPUT" === n2.tagName && "password" === (t2.oldValue || "").toLowerCase() && n2.setAttribute("data-rr-is-password", "true"), !Vt(n2.tagName, o2)) {
              var v2 = Gt(this.doc, bt(n2.tagName), bt(o2), u2, n2, this.dataURLOptions);
              if (c2 && !this.keepIframeSrcFn(u2) && (o2 = "rr_src"), d2.attributes[o2] = v2, null == (e2 = this.generatedAttributes.get(t2.target)) || e2.delete(o2), "style" === o2) {
                if (!this.unattachedDoc) try {
                  this.unattachedDoc = document.implementation.createHTMLDocument();
                } catch (t3) {
                  this.unattachedDoc = this.doc;
                }
                var f2 = this.unattachedDoc.createElement("span"), p2 = n2.style;
                for (var g2 of (t2.oldValue && (f2.style.cssText = t2.oldValue), Array.from(p2))) {
                  var m2 = p2.getPropertyValue(g2), y2 = p2.getPropertyPriority(g2);
                  m2 !== f2.style.getPropertyValue(g2) || y2 !== f2.style.getPropertyPriority(g2) ? d2.styleDiff[g2] = "" === y2 ? m2 : [m2, y2] : d2._unchangedStyles[g2] = [m2, y2];
                }
                for (var b2 of Array.from(f2.style)) "" === p2.getPropertyValue(b2) && (d2.styleDiff[b2] = false);
              } else if ("open" === o2 && "DIALOG" === n2.tagName) {
                d2.attributes.rr_open_mode = n2.matches("dialog:modal") ? "modal" : "non-modal";
                var w2 = this.generatedAttributes.get(t2.target);
                w2 || this.generatedAttributes.set(t2.target, w2 = /* @__PURE__ */ new Set()), w2.add("rr_open_mode");
              }
            }
            break;
          case "childList":
            if (ye(t2.target, this.blockClass, this.blockSelector, true)) return;
            if ("TEXTAREA" === t2.target.tagName) return void this.genTextAreaValueMutation(t2.target);
            t2.addedNodes.forEach(((e3) => this.genAdds(e3, t2.target))), t2.removedNodes.forEach(((e3) => {
              var r3 = this.mirror.getId(e3), i3 = nt(t2.target) ? this.mirror.getId(C.host(t2.target)) : this.mirror.getId(t2.target);
              ye(t2.target, this.blockClass, this.blockSelector, false) || be(e3, this.mirror, this.slimDOMOptions) || !(function(t3, e4) {
                return -1 !== e4.getId(t3);
              })(e3, this.mirror) || (this.addedSet.has(e3) ? (Fe(this.addedSet, e3), this.droppedSet.add(e3)) : this.addedSet.has(t2.target) && -1 === r3 || we(t2.target, this.mirror) || (this.movedSet.has(e3) && this.movedMap[Ee(r3, i3)] ? Fe(this.movedSet, e3) : (this.removes.push({ parentId: i3, id: r3, isShadow: !(!nt(t2.target) || !st(t2.target)) || void 0 }), (function(t3, e4) {
                for (var r4 = [t3]; r4.length; ) {
                  var i4 = r4.pop();
                  e4.has(i4) || (e4.add(i4), C.childNodes(i4).forEach(((t4) => r4.push(t4))));
                }
              })(e3, this.removesSubTreeCache))), this.mapRemoves.push(e3));
            }));
        }
      })), a(this, "genAdds", ((t2, e2) => {
        if (!this.processedNodeManager.inOtherBuffer(t2, this)) {
          if (this.addedSet.has(t2)) return this.addedSet.delete(t2), void this.addedSet.add(t2);
          if (!this.movedSet.has(t2)) {
            if (this.mirror.hasNode(t2)) {
              if (be(t2, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(t2);
              var r2 = null;
              e2 && this.mirror.hasNode(e2) && (r2 = this.mirror.getId(e2)), r2 && -1 !== r2 && (this.movedMap[Ee(this.mirror.getId(t2), r2)] = true);
            } else this.addedSet.add(t2), this.droppedSet.delete(t2);
            ye(t2, this.blockClass, this.blockSelector, false) || (C.childNodes(t2).forEach(((t3) => this.genAdds(t3))), Me(t2) && C.childNodes(C.shadowRoot(t2)).forEach(((e3) => {
              this.processedNodeManager.add(e3, this), this.genAdds(e3, t2);
            })));
          }
        }
      }));
    }
    init(t2) {
      ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach(((e2) => {
        this[e2] = t2[e2];
      })), this.canvasManager.acquire();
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
      this.releaseCanvasManager();
    }
    releaseCanvasManager() {
      this.canvasManagerReleased || (this.canvasManagerReleased = true, this.canvasManager.reset());
    }
    bufferDoc() {
      return this.doc;
    }
    destroy() {
      for (; this.mapRemoves.length; ) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
    }
  }
  function Fe(t2, e2) {
    for (var r2 = [e2]; r2.length; ) {
      var i2 = r2.pop();
      t2.delete(i2), C.childNodes(i2).forEach(((t3) => r2.push(t3)));
    }
  }
  function De(t2, e2, r2) {
    return 0 !== t2.size && (function(t3, e3, r3) {
      var i2 = C.parentNode(e3);
      return !!i2 && t3.has(i2);
    })(t2, e2);
  }
  function Le(t2, e2) {
    if (0 === t2.size) return false;
    for (var r2 = C.parentNode(e2); r2; ) {
      if (t2.has(r2)) return true;
      r2 = C.parentNode(r2);
    }
    return false;
  }
  var Ne = function(t2, e2) {
    return void 0 === e2 && (e2 = "rrweb"), xe ? function() {
      try {
        return t2(...arguments);
      } catch (t3) {
        if (xe && true === xe(t3, e2)) return;
        throw t3;
      }
    } : t2;
  }, Pe = [];
  function Be(t2) {
    try {
      if ("composedPath" in t2) {
        var e2 = t2.composedPath();
        if (e2.length) return e2[0];
      } else if ("path" in t2 && t2.path.length) return t2.path[0];
    } catch (t3) {
    }
    return t2 && t2.target;
  }
  function $e(t2, e2) {
    var r2, i2 = new Oe();
    i2.init(t2);
    try {
      r2 = new (S())(Ne(i2.processMutations.bind(i2)));
      var n2 = { attributes: true, attributeOldValue: true, characterData: true, characterDataOldValue: true, childList: true, subtree: true };
      return t2.attributeFilter && t2.attributeFilter.length > 0 && (n2.attributeFilter = t2.attributeFilter), r2.observe(e2, n2), Pe.push(i2), { observer: r2, buffer: i2 };
    } catch (t3) {
      try {
        null == r2 || r2.disconnect(), i2.destroy(), i2.reset();
      } catch (t4) {
      }
      throw t3;
    }
  }
  function We(t2) {
    var e2 = t2.scrollCb, r2 = t2.doc, i2 = t2.mirror, n2 = t2.blockClass, s2 = t2.blockSelector, a2 = t2.sampling, o2 = /* @__PURE__ */ new Map(), u2 = (t3) => {
      var a3 = Be(t3);
      if (a3 && !ye(a3, n2, s2, true)) {
        var u3, l3, h2 = i2.getId(a3);
        if (a3 === r2 && r2.defaultView) {
          var d2 = fe(r2.defaultView);
          u3 = d2.left, l3 = d2.top;
        } else u3 = a3.scrollLeft, l3 = a3.scrollTop;
        var c2 = u3 + "," + l3;
        o2.get(h2) !== c2 && (o2.set(h2, c2), e2({ id: h2, x: u3, y: l3 }));
      }
    }, l2 = [ae("scroll", Ne(de(Ne(((t3) => u2(t3))), a2.scroll || 100)), r2)];
    return "onscrollend" in r2 && l2.push(ae("scrollend", Ne(u2), r2)), () => l2.forEach(((t3) => t3()));
  }
  function ze(t2, e2) {
    for (var r2 = Pe.length - 1; r2 >= 0; r2--) {
      var i2 = Pe[r2];
      if (i2) {
        var n2 = i2.bufferBelongsToIframe(t2);
        !n2 && e2 && e2.has(i2.bufferDoc()) && (n2 = true), n2 && (i2.reset(), Pe.splice(r2, 1));
      }
    }
  }
  var je = ["INPUT", "TEXTAREA", "SELECT"], Ue = /* @__PURE__ */ new WeakMap();
  function He(t2) {
    return (function t3(e2, r2) {
      if (Je("CSSGroupingRule") && e2.parentRule instanceof CSSGroupingRule || Je("CSSMediaRule") && e2.parentRule instanceof CSSMediaRule || Je("CSSSupportsRule") && e2.parentRule instanceof CSSSupportsRule || Je("CSSConditionRule") && e2.parentRule instanceof CSSConditionRule) {
        var i2 = Array.from(e2.parentRule.cssRules).indexOf(e2);
        return r2.unshift(i2), t3(e2.parentRule, r2);
      }
      if (e2.parentStyleSheet) {
        var n2 = Array.from(e2.parentStyleSheet.cssRules).indexOf(e2);
        r2.unshift(n2);
      }
      return r2;
    })(t2, []);
  }
  function qe(t2, e2, r2) {
    var i2, n2;
    return t2 ? (t2.ownerNode ? i2 = e2.getId(t2.ownerNode) : n2 = r2.getId(t2), { styleId: n2, id: i2 }) : {};
  }
  var Ge = 5e3;
  function Ve(t2, e2) {
    var r2, i2, n2, s2, a2 = t2.stylesheetManager;
    s2 = t2.mirror.getId("#document" === e2.nodeName ? e2 : C.host(e2));
    var o2 = "#document" === e2.nodeName ? null == (r2 = e2.defaultView) ? void 0 : r2.Document : null == (n2 = null == (i2 = e2.ownerDocument) ? void 0 : i2.defaultView) ? void 0 : n2.ShadowRoot, u2 = (null == o2 ? void 0 : o2.prototype) ? Object.getOwnPropertyDescriptor(null == o2 ? void 0 : o2.prototype, "adoptedStyleSheets") : void 0;
    return null !== s2 && -1 !== s2 && o2 && u2 ? (Object.defineProperty(e2, "adoptedStyleSheets", { configurable: u2.configurable, enumerable: u2.enumerable, get() {
      var t3;
      return null == (t3 = u2.get) ? void 0 : t3.call(this);
    }, set(t3) {
      var e3, r3;
      try {
        r3 = null == (e3 = u2.set) ? void 0 : e3.call(this, t3);
      } catch (t4) {
        if (t4 && "object" == typeof t4 && "NotAllowedError" === t4.name) return;
        throw t4;
      }
      if (null !== s2 && -1 !== s2) try {
        a2.adoptStyleSheets(t3, s2);
      } catch (t4) {
      }
      return r3;
    } }), Ne((() => {
      Object.defineProperty(e2, "adoptedStyleSheets", { configurable: u2.configurable, enumerable: u2.enumerable, get: u2.get, set: u2.set });
    }))) : () => {
    };
  }
  function Ze(t2, e2) {
    void 0 === e2 && (e2 = {});
    var i2, n2, s2 = t2.doc.defaultView;
    if (!s2) return () => {
    };
    !(function(t3, e3) {
      var r2 = t3.mutationCb, i3 = t3.mousemoveCb, n3 = t3.mouseInteractionCb, s3 = t3.scrollCb, a3 = t3.viewportResizeCb, o3 = t3.inputCb, u2 = t3.mediaInteractionCb, l2 = t3.styleSheetRuleCb, h2 = t3.styleDeclarationCb, d3 = t3.canvasMutationCb, c2 = t3.fontCb, v3 = t3.selectionCb, f3 = t3.customElementCb;
      t3.mutationCb = function() {
        e3.mutation && e3.mutation(...arguments), r2(...arguments);
      }, t3.mousemoveCb = function() {
        e3.mousemove && e3.mousemove(...arguments), i3(...arguments);
      }, t3.mouseInteractionCb = function() {
        e3.mouseInteraction && e3.mouseInteraction(...arguments), n3(...arguments);
      }, t3.scrollCb = function() {
        e3.scroll && e3.scroll(...arguments), s3(...arguments);
      }, t3.viewportResizeCb = function() {
        e3.viewportResize && e3.viewportResize(...arguments), a3(...arguments);
      }, t3.inputCb = function() {
        e3.input && e3.input(...arguments), o3(...arguments);
      }, t3.mediaInteractionCb = function() {
        e3.mediaInteaction && e3.mediaInteaction(...arguments), u2(...arguments);
      }, t3.styleSheetRuleCb = function() {
        e3.styleSheetRule && e3.styleSheetRule(...arguments), l2(...arguments);
      }, t3.styleDeclarationCb = function() {
        e3.styleDeclaration && e3.styleDeclaration(...arguments), h2(...arguments);
      }, t3.canvasMutationCb = function() {
        e3.canvasMutation && e3.canvasMutation(...arguments), d3(...arguments);
      }, t3.fontCb = function() {
        e3.font && e3.font(...arguments), c2(...arguments);
      }, t3.selectionCb = function() {
        e3.selection && e3.selection(...arguments), v3(...arguments);
      }, t3.customElementCb = function() {
        e3.customElement && e3.customElement(...arguments), f3(...arguments);
      };
    })(t2, e2);
    var a2, o2, d2, v2, f2, p2, g2, m2, y2 = [], b2 = Ne((() => {
      if (n2) {
        n2.destroy(), n2.reset();
        var e3 = Pe.indexOf(n2);
        -1 !== e3 && Pe.splice(e3, 1);
      }
      t2.shadowDomManager.resetForDoc(t2.doc), null == i2 || i2.disconnect(), y2.forEach(((t3) => t3()));
    }));
    try {
      if (t2.recordDOM) {
        var w2 = $e(t2, t2.doc);
        i2 = w2.observer, n2 = w2.buffer;
      }
      if (y2.push((function(t3) {
        var e3 = t3.mousemoveCb, r2 = t3.sampling, i3 = t3.doc, n3 = t3.mirror;
        if (false === r2.mousemove) return () => {
        };
        var s3, a3 = "number" == typeof r2.mousemove ? r2.mousemove : 50, o3 = "number" == typeof r2.mousemoveCallback ? r2.mousemoveCallback : 500, l2 = [], h2 = de(Ne(((t4) => {
          var r3 = Date.now() - s3;
          e3(l2.map(((t5) => (t5.timeOffset -= r3, t5))), t4), l2 = [], s3 = null;
        })), o3), d3 = Ne(de(Ne(((t4) => {
          var e4 = Be(t4), r3 = ke(t4) ? t4.changedTouches[0] : t4, i4 = r3.clientX, a4 = r3.clientY;
          s3 || (s3 = ve()), l2.push({ x: i4, y: a4, id: n3.getId(e4), timeOffset: ve() - s3 }), h2("undefined" != typeof DragEvent && t4 instanceof DragEvent ? u.Drag : t4 instanceof MouseEvent ? u.MouseMove : u.TouchMove);
        })), a3, { trailing: false })), c2 = [ae("mousemove", d3, i3), ae("touchmove", d3, i3), ae("drag", d3, i3)];
        return Ne((() => {
          c2.forEach(((t4) => t4()));
        }));
      })(t2)), y2.push((function(t3) {
        var e3 = t3.mouseInteractionCb, i3 = t3.doc, n3 = t3.mirror, s3 = t3.blockClass, a3 = t3.blockSelector, o3 = t3.sampling;
        if (false === o3.mouseInteraction) return () => {
        };
        var u2 = true === o3.mouseInteraction || void 0 === o3.mouseInteraction ? {} : o3.mouseInteraction, d3 = [], c2 = null;
        return Object.keys(l).filter(((t4) => Number.isNaN(Number(t4)) && !t4.endsWith("_Departed") && false !== u2[t4])).forEach(((t4) => {
          var o4 = bt(t4), u3 = /* @__PURE__ */ ((t5) => (i4) => {
            var o5 = Be(i4);
            if (!ye(o5, s3, a3, true)) {
              var u4 = null, d4 = t5;
              if ("pointerType" in i4) {
                switch (i4.pointerType) {
                  case "mouse":
                    u4 = h.Mouse;
                    break;
                  case "touch":
                    u4 = h.Touch;
                    break;
                  case "pen":
                    u4 = h.Pen;
                }
                u4 === h.Touch && (l[t5] === l.MouseDown ? d4 = "TouchStart" : l[t5] === l.MouseUp && (d4 = "TouchEnd"));
              } else ke(i4) && (u4 = h.Touch);
              null !== u4 ? (c2 = u4, (d4.startsWith("Touch") && u4 === h.Touch || d4.startsWith("Mouse") && u4 === h.Mouse) && (u4 = null)) : l[t5] === l.Click && (u4 = c2, c2 = null);
              var v3 = ke(i4) ? i4.changedTouches[0] : i4;
              if (v3) {
                var f3 = n3.getId(o5), p3 = v3.clientX, g3 = v3.clientY;
                Ne(e3)(r({ type: l[d4], id: f3, x: p3, y: g3 }, null !== u4 && { pointerType: u4 }));
              }
            }
          })(t4);
          if (window.PointerEvent) switch (l[t4]) {
            case l.MouseDown:
            case l.MouseUp:
              o4 = o4.replace("mouse", "pointer");
              break;
            case l.TouchStart:
            case l.TouchEnd:
              return;
          }
          d3.push(ae(o4, u3, i3));
        })), Ne((() => {
          d3.forEach(((t4) => t4()));
        }));
      })(t2)), y2.push(We(t2)), y2.push((function(t3, e3) {
        var r2 = t3.viewportResizeCb, i3 = e3.win, n3 = -1, s3 = -1;
        return ae("resize", Ne(de(Ne((() => {
          var t4 = pe(), e4 = ge();
          n3 === t4 && s3 === e4 || (r2({ width: Number(e4), height: Number(t4) }), n3 = t4, s3 = e4);
        })), 200)), i3);
      })(t2, { win: s2 })), y2.push((function(t3) {
        var e3 = t3.inputCb, i3 = t3.doc, n3 = t3.mirror, s3 = t3.blockClass, a3 = t3.blockSelector, o3 = t3.ignoreClass, u2 = t3.ignoreSelector, l2 = t3.maskInputOptions, h2 = t3.maskInputFn, d3 = t3.userTriggeredOnInput;
        function c2(t4) {
          var e4 = Be(t4), r2 = t4.isTrusted, n4 = i3.defaultView;
          if (!e4 || !n4 || e4 instanceof n4.HTMLElement) {
            var c3 = e4 && e4.tagName;
            if (e4 && "OPTION" === c3 && (e4 = C.parentElement(e4)), e4 && c3 && je.indexOf(c3) >= 0 && !ye(e4, s3, a3, true) && !(e4.classList.contains(o3) || u2 && e4.matches(u2))) {
              var f4 = e4.value, p4 = false, g4 = St(e4) || "";
              "radio" === g4 || "checkbox" === g4 ? p4 = e4.checked : (l2[c3.toLowerCase()] || l2[g4]) && (f4 = yt({ element: e4, maskInputOptions: l2, tagName: c3, type: g4, value: f4, maskInputFn: h2 })), v3(e4, d3 ? { text: f4, isChecked: p4, userTriggered: r2 } : { text: f4, isChecked: p4 });
              var m3 = e4.name;
              "radio" === g4 && m3 && p4 && i3.querySelectorAll('input[type="radio"][name="' + m3 + '"]').forEach(((t5) => {
                if (t5 !== e4) {
                  var r3 = t5.value;
                  v3(t5, d3 ? { text: r3, isChecked: !p4, userTriggered: false } : { text: r3, isChecked: !p4 });
                }
              }));
            }
          }
        }
        function v3(t4, i4) {
          var s4 = Ue.get(t4);
          if (!s4 || s4.text !== i4.text || s4.isChecked !== i4.isChecked) {
            Ue.set(t4, i4);
            var a4 = n3.getId(t4);
            Ne(e3)(r({}, i4, { id: a4 }));
          }
        }
        var f3 = ("last" === t3.sampling.input ? ["change"] : ["input", "change"]).map(((t4) => ae(t4, Ne(c2), i3))), p3 = i3.defaultView;
        if (!p3) return () => {
          f3.forEach(((t4) => t4()));
        };
        var g3 = p3.Object.getOwnPropertyDescriptor(p3.HTMLInputElement.prototype, "value");
        return g3 && g3.set && f3.push(...[[p3.HTMLInputElement.prototype, "value"], [p3.HTMLInputElement.prototype, "checked"], [p3.HTMLSelectElement.prototype, "value"], [p3.HTMLTextAreaElement.prototype, "value"], [p3.HTMLSelectElement.prototype, "selectedIndex"], [p3.HTMLOptionElement.prototype, "selected"]].map(((t4) => ce(t4[0], t4[1], { set() {
          Ne(c2)({ target: this, isTrusted: false });
        } }, false, p3)))), Ne((() => {
          f3.forEach(((t4) => t4()));
        }));
      })(t2)), y2.push((function(t3) {
        var e3 = t3.mediaInteractionCb, r2 = t3.blockClass, i3 = t3.blockSelector, n3 = t3.mirror, s3 = t3.sampling, a3 = t3.doc, o3 = Ne(((t4) => de(Ne(((s4) => {
          var a4 = Be(s4);
          if (a4 && !ye(a4, r2, i3, true)) {
            var o4 = a4.currentTime, u3 = a4.volume, l2 = a4.muted, h2 = a4.playbackRate, d3 = a4.loop;
            e3({ type: t4, id: n3.getId(a4), currentTime: o4, volume: u3, muted: l2, playbackRate: h2, loop: d3 });
          }
        })), s3.media || 500))), u2 = [ae("play", o3(c.Play), a3), ae("pause", o3(c.Pause), a3), ae("seeked", o3(c.Seeked), a3), ae("volumechange", o3(c.VolumeChange), a3), ae("ratechange", o3(c.RateChange), a3)];
        return Ne((() => {
          u2.forEach(((t4) => t4()));
        }));
      })(t2)), t2.recordDOM) {
        var k2 = /* @__PURE__ */ (function(t3) {
          var e3 = /* @__PURE__ */ new Map(), r2 = /* @__PURE__ */ new Set(), i3 = true, n3 = (t4) => {
            if (i3) try {
              t4();
            } catch (t5) {
            }
          }, s3 = (t4) => {
            var r3, i4 = e3.get(t4);
            if (i4) {
              for (; null == (r3 = i4[0]) ? void 0 : r3.ready; ) {
                var s4 = i4.shift();
                (null == s4 ? void 0 : s4.emit) && n3(s4.emit);
              }
              0 === i4.length && e3.delete(t4);
            }
          };
          return { queueMutation(t4, r3) {
            if (t4) {
              var i4 = e3.get(t4);
              i4 ? (i4.push({ emit: r3, ready: true }), s3(t4)) : n3(r3);
            } else n3(r3);
          }, queuePendingMutation(a3, o3, u2) {
            if (!i3) return () => {
            };
            var l2 = e3.get(a3);
            l2 || e3.set(a3, l2 = []);
            var h2 = { emit: o3, ready: false };
            l2.push(h2);
            var d3, c2 = false, v3 = false, f3 = () => {
              c2 || v3 || (c2 = true, void 0 !== d3 && r2.delete(d3), h2.ready = true, h2.emit = void 0, s3(a3));
            };
            try {
              d3 = t3.setTimeout(f3, Ge), c2 || v3 ? t3.clearTimeout(d3) : r2.add(d3);
            } catch (t4) {
              f3();
            }
            return (e4) => {
              !v3 && i3 && (v3 = true, void 0 !== d3 && (t3.clearTimeout(d3), r2.delete(d3)), c2 ? e4 && n3(u2) : (h2.ready = true, e4 || (h2.emit = void 0), s3(a3)));
            };
          }, reset() {
            i3 = false, r2.forEach(((e4) => t3.clearTimeout(e4))), r2.clear(), e3.clear();
          } };
        })(s2);
        y2.push(k2.reset), y2.push((function(t3, e3) {
          var r2 = t3.styleSheetRuleCb, i3 = t3.mirror, n3 = t3.stylesheetManager, s3 = e3.win, a3 = e3.mutationQueue;
          if (!s3.CSSStyleSheet || !s3.CSSStyleSheet.prototype) return () => {
          };
          var o3 = s3.CSSStyleSheet.prototype.insertRule;
          s3.CSSStyleSheet.prototype.insertRule = new Proxy(o3, { apply: Ne(((t4, e4, s4) => {
            var o4 = s4[0], u3 = t4.apply(e4, s4);
            n3.onCssomSheetMutation(e4);
            var l3 = qe(e4, i3, n3.styleMirror), h3 = l3.id, d4 = l3.styleId;
            return (h3 && -1 !== h3 || d4 && -1 !== d4) && a3.queueMutation(e4, (() => r2({ id: h3, styleId: d4, adds: [{ rule: o4, index: u3 }] }))), u3;
          }), "host") }), s3.CSSStyleSheet.prototype.addRule = function(t4, e4, r3) {
            return void 0 === r3 && (r3 = this.cssRules.length), s3.CSSStyleSheet.prototype.insertRule.apply(this, [t4 + " { " + e4 + " }", r3]);
          };
          var u2, l2, h2 = s3.CSSStyleSheet.prototype.deleteRule;
          s3.CSSStyleSheet.prototype.deleteRule = new Proxy(h2, { apply: Ne(((t4, e4, s4) => {
            var o4 = s4[0], u3 = t4.apply(e4, s4);
            n3.onCssomSheetMutation(e4);
            var l3 = qe(e4, i3, n3.styleMirror), h3 = l3.id, d4 = l3.styleId;
            return (h3 && -1 !== h3 || d4 && -1 !== d4) && a3.queueMutation(e4, (() => r2({ id: h3, styleId: d4, removes: [{ index: o4 }] }))), u3;
          }), "host") }), s3.CSSStyleSheet.prototype.removeRule = function(t4) {
            return s3.CSSStyleSheet.prototype.deleteRule.apply(this, [t4]);
          }, s3.CSSStyleSheet.prototype.replace && (u2 = s3.CSSStyleSheet.prototype.replace, s3.CSSStyleSheet.prototype.replace = new Proxy(u2, { apply: Ne(((t4, e4, s4) => {
            var o4 = s4[0], u3 = t4.apply(e4, s4);
            try {
              var l3 = null == u3 ? void 0 : u3.then;
              if (e4.ownerNode || !u3 || "function" != typeof l3) return u3;
              n3.onCssomSheetMutation(e4);
              var h3 = qe(e4, i3, n3.styleMirror), d4 = h3.id, c3 = h3.styleId;
              if (!(d4 && -1 !== d4 || c3 && -1 !== c3)) return u3;
              var v3 = a3.queuePendingMutation(e4, (() => r2({ id: d4, styleId: c3, replace: o4 })), (() => {
                var t5 = lt(e4);
                null !== t5 && r2({ id: d4, styleId: c3, replace: t5 });
              }));
              try {
                l3.call(u3, (() => v3(true)), (() => v3(false)));
              } catch (t5) {
                v3(false);
              }
            } catch (t5) {
            }
            return u3;
          }), "host") })), s3.CSSStyleSheet.prototype.replaceSync && (l2 = s3.CSSStyleSheet.prototype.replaceSync, s3.CSSStyleSheet.prototype.replaceSync = new Proxy(l2, { apply: Ne(((t4, e4, s4) => {
            var o4 = s4[0], u3 = t4.apply(e4, s4);
            n3.onCssomSheetMutation(e4);
            var l3 = qe(e4, i3, n3.styleMirror), h3 = l3.id, d4 = l3.styleId;
            return (h3 && -1 !== h3 || d4 && -1 !== d4) && a3.queueMutation(e4, (() => r2({ id: h3, styleId: d4, replaceSync: o4 }))), u3;
          }), "host") }));
          var d3 = {};
          Qe("CSSGroupingRule") ? d3.CSSGroupingRule = s3.CSSGroupingRule : (Qe("CSSMediaRule") && (d3.CSSMediaRule = s3.CSSMediaRule), Qe("CSSConditionRule") && (d3.CSSConditionRule = s3.CSSConditionRule), Qe("CSSSupportsRule") && (d3.CSSSupportsRule = s3.CSSSupportsRule));
          var c2 = {};
          return Object.entries(d3).forEach(((t4) => {
            var e4 = t4[0], s4 = t4[1];
            c2[e4] = { insertRule: s4.prototype.insertRule, deleteRule: s4.prototype.deleteRule }, s4.prototype.insertRule = new Proxy(c2[e4].insertRule, { apply: Ne(((t5, e5, s5) => {
              var o4 = s5[0], u3 = t5.apply(e5, s5);
              n3.onCssomSheetMutation(e5.parentStyleSheet);
              var l3 = qe(e5.parentStyleSheet, i3, n3.styleMirror), h3 = l3.id, d4 = l3.styleId;
              if (e5.parentStyleSheet && (h3 && -1 !== h3 || d4 && -1 !== d4)) {
                var c3 = [...He(e5), u3];
                a3.queueMutation(e5.parentStyleSheet, (() => r2({ id: h3, styleId: d4, adds: [{ rule: o4, index: c3 }] })));
              }
              return u3;
            }), "host") }), s4.prototype.deleteRule = new Proxy(c2[e4].deleteRule, { apply: Ne(((t5, e5, s5) => {
              var o4 = s5[0], u3 = t5.apply(e5, s5);
              n3.onCssomSheetMutation(e5.parentStyleSheet);
              var l3 = qe(e5.parentStyleSheet, i3, n3.styleMirror), h3 = l3.id, d4 = l3.styleId;
              if (e5.parentStyleSheet && (h3 && -1 !== h3 || d4 && -1 !== d4)) {
                var c3 = [...He(e5), o4];
                a3.queueMutation(e5.parentStyleSheet, (() => r2({ id: h3, styleId: d4, removes: [{ index: c3 }] })));
              }
              return u3;
            }), "host") });
          })), Ne((() => {
            s3.CSSStyleSheet.prototype.insertRule = o3, s3.CSSStyleSheet.prototype.deleteRule = h2, u2 && (s3.CSSStyleSheet.prototype.replace = u2), l2 && (s3.CSSStyleSheet.prototype.replaceSync = l2), Object.entries(d3).forEach(((t4) => {
              var e4 = t4[0], r3 = t4[1];
              r3.prototype.insertRule = c2[e4].insertRule, r3.prototype.deleteRule = c2[e4].deleteRule;
            }));
          }));
        })(t2, { win: s2, mutationQueue: k2 })), y2.push(Ve(t2, t2.doc)), y2.push((function(t3, e3) {
          var r2 = t3.styleDeclarationCb, i3 = t3.mirror, n3 = t3.ignoreCSSAttributes, s3 = t3.stylesheetManager, a3 = e3.win, o3 = e3.mutationQueue, u2 = a3.CSSStyleDeclaration.prototype.setProperty;
          a3.CSSStyleDeclaration.prototype.setProperty = new Proxy(u2, { apply: Ne(((t4, e4, a4) => {
            var u3, l3 = a4[0], h2 = a4[1], d3 = a4[2], c2 = t4.apply(e4, a4);
            if (n3.has(l3)) return c2;
            var v3 = null == (u3 = e4.parentRule) ? void 0 : u3.parentStyleSheet;
            s3.onCssomSheetMutation(v3);
            var f3 = qe(v3, i3, s3.styleMirror), p3 = f3.id, g3 = f3.styleId;
            if (p3 && -1 !== p3 || g3 && -1 !== g3) {
              var m3 = He(e4.parentRule);
              o3.queueMutation(v3, (() => r2({ id: p3, styleId: g3, set: { property: l3, value: h2, priority: d3 }, index: m3 })));
            }
            return c2;
          }), "host") });
          var l2 = a3.CSSStyleDeclaration.prototype.removeProperty;
          return a3.CSSStyleDeclaration.prototype.removeProperty = new Proxy(l2, { apply: Ne(((t4, e4, a4) => {
            var u3, l3 = a4[0], h2 = t4.apply(e4, a4);
            if (n3.has(l3)) return h2;
            var d3 = null == (u3 = e4.parentRule) ? void 0 : u3.parentStyleSheet;
            s3.onCssomSheetMutation(d3);
            var c2 = qe(d3, i3, s3.styleMirror), v3 = c2.id, f3 = c2.styleId;
            if (v3 && -1 !== v3 || f3 && -1 !== f3) {
              var p3 = He(e4.parentRule);
              o3.queueMutation(d3, (() => r2({ id: v3, styleId: f3, remove: { property: l3 }, index: p3 })));
            }
            return h2;
          }), "host") }), Ne((() => {
            a3.CSSStyleDeclaration.prototype.setProperty = u2, a3.CSSStyleDeclaration.prototype.removeProperty = l2;
          }));
        })(t2, { win: s2, mutationQueue: k2 })), t2.collectFonts && y2.push((function(t3) {
          var e3 = t3.fontCb, r2 = t3.doc, i3 = r2.defaultView;
          if (!i3) return () => {
          };
          var n3 = [], s3 = /* @__PURE__ */ new WeakMap(), a3 = i3.FontFace;
          i3.FontFace = function(t4, e4, r3) {
            var i4 = new a3(t4, e4, r3);
            return s3.set(i4, { family: t4, buffer: "string" != typeof e4, descriptors: r3, fontSource: "string" == typeof e4 ? e4 : JSON.stringify(Array.from(new Uint8Array(e4))) }), i4;
          };
          var o3 = M(r2.fonts, "add", (function(t4) {
            return function(r3) {
              return setTimeout(Ne((() => {
                var t5 = s3.get(r3);
                t5 && (e3(t5), s3.delete(r3));
              })), 0), t4.apply(this, [r3]);
            };
          }));
          return n3.push((() => {
            i3.FontFace = a3;
          })), n3.push(o3), Ne((() => {
            n3.forEach(((t4) => t4()));
          }));
        })(t2));
      }
      for (var _2 of (y2.push((o2 = (a2 = t2).doc, d2 = a2.mirror, v2 = a2.blockClass, f2 = a2.blockSelector, p2 = a2.selectionCb, g2 = true, (m2 = Ne((() => {
        var t3 = o2.getSelection();
        if (!(!t3 || g2 && (null == t3 ? void 0 : t3.isCollapsed))) {
          g2 = t3.isCollapsed || false;
          for (var e3 = [], r2 = t3.rangeCount || 0, i3 = 0; r2 > i3; i3++) {
            var n3 = t3.getRangeAt(i3), s3 = n3.startContainer, a3 = n3.startOffset, u2 = n3.endContainer, l2 = n3.endOffset;
            ye(s3, v2, f2, true) || ye(u2, v2, f2, true) || e3.push({ start: d2.getId(s3), startOffset: a3, end: d2.getId(u2), endOffset: l2 });
          }
          p2({ ranges: e3 });
        }
      })))(), ae("selectionchange", m2))), y2.push((function(t3) {
        var e3 = t3.customElementCb, r2 = t3.doc.defaultView;
        return r2 && r2.customElements ? M(r2.customElements, "define", (function(t4) {
          return function(r3, i3, n3) {
            try {
              e3({ define: { name: r3 } });
            } catch (t5) {
              console.warn("Custom element callback failed for " + r3);
            }
            return t4.apply(this, [r3, i3, n3]);
          };
        })) : () => {
        };
      })(t2)), t2.plugins)) y2.push(_2.observer(_2.callback, s2, _2.options));
    } catch (t3) {
      try {
        b2();
      } catch (t4) {
      }
      throw t3;
    }
    return b2;
  }
  function Je(t2) {
    return void 0 !== window[t2];
  }
  function Qe(t2) {
    return Boolean(void 0 !== window[t2] && window[t2].prototype && "insertRule" in window[t2].prototype && "deleteRule" in window[t2].prototype);
  }
  class Xe {
    constructor(t2) {
      a(this, "iframeRemoteIdToLocalIdMap", /* @__PURE__ */ new WeakMap()), a(this, "iframeLocalIdToRemoteIdMap", /* @__PURE__ */ new WeakMap()), this.generateIdFn = t2;
    }
    getId(t2, e2, r2, i2) {
      if (0 > e2) return e2;
      var n2 = r2 || this.getRemoteIdToLocalIdMap(t2), s2 = i2 || this.getLocalIdToRemoteIdMap(t2), a2 = n2.get(e2);
      return void 0 === a2 && (a2 = this.generateIdFn(), n2.set(e2, a2), s2.set(a2, e2)), a2;
    }
    getIds(t2, e2) {
      var r2 = this.getRemoteIdToLocalIdMap(t2), i2 = this.getLocalIdToRemoteIdMap(t2);
      return e2.map(((e3) => this.getId(t2, e3, r2, i2)));
    }
    getRemoteId(t2, e2, r2) {
      var i2;
      return "number" != typeof e2 || 0 > e2 ? e2 : null !== (i2 = (r2 || this.getLocalIdToRemoteIdMap(t2)).get(e2)) && void 0 !== i2 ? i2 : -1;
    }
    getRemoteIds(t2, e2) {
      var r2 = this.getLocalIdToRemoteIdMap(t2);
      return e2.map(((e3) => this.getRemoteId(t2, e3, r2)));
    }
    reset(t2) {
      if (!t2) return this.iframeRemoteIdToLocalIdMap = /* @__PURE__ */ new WeakMap(), void (this.iframeLocalIdToRemoteIdMap = /* @__PURE__ */ new WeakMap());
      this.iframeRemoteIdToLocalIdMap.delete(t2), this.iframeLocalIdToRemoteIdMap.delete(t2);
    }
    getRemoteIdToLocalIdMap(t2) {
      var e2 = this.iframeRemoteIdToLocalIdMap.get(t2);
      return e2 || this.iframeRemoteIdToLocalIdMap.set(t2, e2 = /* @__PURE__ */ new Map()), e2;
    }
    getLocalIdToRemoteIdMap(t2) {
      var e2 = this.iframeLocalIdToRemoteIdMap.get(t2);
      return e2 || this.iframeLocalIdToRemoteIdMap.set(t2, e2 = /* @__PURE__ */ new Map()), e2;
    }
  }
  class Ke {
    constructor(t2) {
      a(this, "iframes", /* @__PURE__ */ new WeakMap()), a(this, "crossOriginIframeMap", /* @__PURE__ */ new WeakMap()), a(this, "crossOriginIframeMirror", new Xe($t)), a(this, "crossOriginIframeStyleMirror"), a(this, "crossOriginIframeRootIdMap", /* @__PURE__ */ new WeakMap()), a(this, "mirror"), a(this, "mutationCb"), a(this, "wrappedEmit"), a(this, "loadListener"), a(this, "pageHideListener"), a(this, "stylesheetManager"), a(this, "recordCrossOriginIframes"), a(this, "messageHandler"), a(this, "nestedIframeListeners", /* @__PURE__ */ new Map()), a(this, "attachedWindows", /* @__PURE__ */ new WeakMap()), a(this, "attachedDocuments", /* @__PURE__ */ new WeakMap()), a(this, "attachedIframes", /* @__PURE__ */ new Map()), a(this, "loadListenerDisposers", /* @__PURE__ */ new WeakMap()), a(this, "iframeElementsById", /* @__PURE__ */ new Map()), a(this, "pageHideHandlers", /* @__PURE__ */ new WeakMap()), this.mutationCb = t2.mutationCb, this.wrappedEmit = t2.wrappedEmit, this.stylesheetManager = t2.stylesheetManager, this.recordCrossOriginIframes = t2.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Xe(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = t2.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler);
    }
    addIframe(t2) {
      this.iframes.set(t2, true), t2.contentWindow && this.crossOriginIframeMap.set(t2.contentWindow, t2);
    }
    registerLoadListenerDisposer(t2, e2) {
      var r2 = this.loadListenerDisposers.get(t2);
      r2 || this.loadListenerDisposers.set(t2, r2 = /* @__PURE__ */ new Set()), r2.add(e2);
      var i2 = this.mirror.getId(t2);
      -1 !== i2 && this.iframeElementsById.set(i2, t2);
    }
    getIframeElementById(t2) {
      var e2, r2, i2;
      return null !== (e2 = null !== (r2 = null == (i2 = this.attachedIframes.get(t2)) ? void 0 : i2.element) && void 0 !== r2 ? r2 : this.iframeElementsById.get(t2)) && void 0 !== e2 ? e2 : null;
    }
    forgetIframeId(t2) {
      this.attachedIframes.delete(t2), this.iframeElementsById.delete(t2);
    }
    disposeLoadListeners(t2) {
      var e2 = this.loadListenerDisposers.get(t2);
      e2 && (e2.forEach(((t3) => ue(t3))), this.loadListenerDisposers.delete(t2));
    }
    removePageHideListener(t2) {
      var e2 = this.pageHideHandlers.get(t2);
      e2 && (e2.forEach(((t3) => {
        oe(t3.win, "pagehide", t3.handler);
      })), this.pageHideHandlers.delete(t2));
    }
    addLoadListener(t2) {
      this.loadListener = t2;
    }
    addPageHideListener(t2) {
      this.pageHideListener = t2;
    }
    removeLoadListener() {
      this.loadListener = void 0;
    }
    trackIframeContent(t2, e2) {
      var r2 = this.mirror.getId(t2);
      return this.attachedIframes.set(r2, { element: t2, content: e2 }), r2;
    }
    attachIframe(t2, e2) {
      var r2, i2 = this.trackIframeContent(t2, e2);
      if (t2.contentDocument) {
        var n2 = this.attachedDocuments.get(t2);
        n2 || this.attachedDocuments.set(t2, n2 = /* @__PURE__ */ new Set()), n2.add(t2.contentDocument);
      }
      this.mutationCb({ adds: [{ parentId: i2, nextId: null, node: e2 }], removes: [], texts: [], attributes: [], isAttachIframe: true });
      var s2 = t2.contentWindow;
      if (this.recordCrossOriginIframes && s2 && !this.nestedIframeListeners.has(s2)) {
        var a2 = this.handleMessage.bind(this);
        ue((() => {
          s2.addEventListener("message", a2), this.nestedIframeListeners.set(s2, a2);
          var e3 = this.attachedWindows.get(t2);
          e3 || this.attachedWindows.set(t2, e3 = /* @__PURE__ */ new Set()), e3.add(s2);
        }));
      }
      ue((() => {
        var e3 = t2.contentWindow;
        if (e3) {
          var r3 = this.pageHideHandlers.get(t2);
          if (r3) {
            for (var i3 of r3) if (i3.win === e3) return;
          }
          var n3 = () => {
            var e4;
            null == (e4 = this.pageHideListener) || e4.call(this, t2), t2.contentDocument && this.mirror.removeNodeFromMap(t2.contentDocument), t2.contentWindow && this.crossOriginIframeMap.delete(t2.contentWindow);
          };
          e3.addEventListener("pagehide", n3), r3 || this.pageHideHandlers.set(t2, r3 = /* @__PURE__ */ new Set()), r3.add({ win: e3, handler: n3 });
        }
      })), null == (r2 = this.loadListener) || r2.call(this, t2), t2.contentDocument && t2.contentDocument.adoptedStyleSheets && t2.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(t2.contentDocument.adoptedStyleSheets, this.mirror.getId(t2.contentDocument));
    }
    handleMessage(t2) {
      var e2 = t2;
      if ("rrweb" === e2.data.type && e2.origin === e2.data.origin && t2.source) {
        var r2 = this.crossOriginIframeMap.get(t2.source);
        if (r2) {
          var i2 = this.transformCrossOriginEvent(r2, e2.data.event);
          i2 && this.wrappedEmit(i2, e2.data.isCheckout);
        }
      }
    }
    transformCrossOriginEvent(t2, e2) {
      var r2;
      switch (e2.type) {
        case o.FullSnapshot:
          this.crossOriginIframeMirror.reset(t2), this.crossOriginIframeStyleMirror.reset(t2), this.replaceIdOnNode(e2.data.node, t2);
          var i2 = e2.data.node.id;
          return this.crossOriginIframeRootIdMap.set(t2, i2), this.patchRootIdOnNode(e2.data.node, i2), this.trackIframeContent(t2, e2.data.node), { timestamp: e2.timestamp, type: o.IncrementalSnapshot, data: { source: u.Mutation, adds: [{ parentId: this.mirror.getId(t2), nextId: null, node: e2.data.node }], removes: [], texts: [], attributes: [], isAttachIframe: true } };
        case o.Meta:
        case o.Load:
        case o.DomContentLoaded:
          return false;
        case o.Plugin:
          return e2;
        case o.Custom:
          return this.replaceIds(e2.data.payload, t2, ["id", "parentId", "previousId", "nextId"]), e2;
        case o.IncrementalSnapshot:
          switch (e2.data.source) {
            case u.Mutation:
              return e2.data.adds.forEach(((e3) => {
                this.replaceIds(e3, t2, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(e3.node, t2);
                var r3 = this.crossOriginIframeRootIdMap.get(t2);
                r3 && this.patchRootIdOnNode(e3.node, r3);
              })), e2.data.removes.forEach(((e3) => {
                this.replaceIds(e3, t2, ["parentId", "id"]);
              })), e2.data.attributes.forEach(((e3) => {
                this.replaceIds(e3, t2, ["id"]);
              })), e2.data.texts.forEach(((e3) => {
                this.replaceIds(e3, t2, ["id"]);
              })), e2;
            case u.Drag:
            case u.TouchMove:
            case u.MouseMove:
              return e2.data.positions.forEach(((e3) => {
                this.replaceIds(e3, t2, ["id"]);
              })), e2;
            case u.ViewportResize:
              return false;
            case u.MediaInteraction:
            case u.MouseInteraction:
            case u.Scroll:
            case u.CanvasMutation:
            case u.Input:
              return this.replaceIds(e2.data, t2, ["id"]), e2;
            case u.StyleSheetRule:
            case u.StyleDeclaration:
              return this.replaceIds(e2.data, t2, ["id"]), this.replaceStyleIds(e2.data, t2, ["styleId"]), e2;
            case u.Font:
              return e2;
            case u.Selection:
              return e2.data.ranges.forEach(((e3) => {
                this.replaceIds(e3, t2, ["start", "end"]);
              })), e2;
            case u.AdoptedStyleSheet:
              return this.replaceIds(e2.data, t2, ["id"]), this.replaceStyleIds(e2.data, t2, ["styleIds"]), null == (r2 = e2.data.styles) || r2.forEach(((e3) => {
                this.replaceStyleIds(e3, t2, ["styleId"]);
              })), e2;
          }
      }
      return false;
    }
    replace(t2, e2, r2, i2) {
      for (var n2 of i2) (Array.isArray(e2[n2]) || "number" == typeof e2[n2]) && (e2[n2] = Array.isArray(e2[n2]) ? t2.getIds(r2, e2[n2]) : t2.getId(r2, e2[n2]));
      return e2;
    }
    replaceIds(t2, e2, r2) {
      return this.replace(this.crossOriginIframeMirror, t2, e2, r2);
    }
    replaceStyleIds(t2, e2, r2) {
      return this.replace(this.crossOriginIframeStyleMirror, t2, e2, r2);
    }
    replaceIdOnNode(t2, e2) {
      this.replaceIds(t2, e2, ["id", "rootId"]), "childNodes" in t2 && t2.childNodes.forEach(((t3) => {
        this.replaceIdOnNode(t3, e2);
      }));
    }
    patchRootIdOnNode(t2, e2) {
      t2.type === v.Document || t2.rootId || (t2.rootId = e2), "childNodes" in t2 && t2.childNodes.forEach(((t3) => {
        this.patchRootIdOnNode(t3, e2);
      }));
    }
    removeIframeById(t2) {
      var e2 = this.attachedIframes.get(t2), r2 = (null == e2 ? void 0 : e2.element) || this.iframeElementsById.get(t2) || this.mirror.getNode(t2);
      if (this.iframeElementsById.delete(t2), r2) {
        var i2 = r2.contentWindow, n2 = this.attachedWindows.get(r2);
        n2 && (n2.forEach(((t3) => {
          var e3 = this.nestedIframeListeners.get(t3);
          e3 && (oe(t3, "message", e3), this.nestedIframeListeners.delete(t3)), this.crossOriginIframeMap.delete(t3);
        })), this.attachedWindows.delete(r2)), i2 && this.nestedIframeListeners.has(i2) && (oe(i2, "message", this.nestedIframeListeners.get(i2)), this.nestedIframeListeners.delete(i2)), i2 && this.crossOriginIframeMap.delete(i2), this.iframes.delete(r2), this.disposeLoadListeners(r2), this.removePageHideListener(r2);
        var s2 = this.attachedDocuments.get(r2);
        s2 && (s2.forEach(((t3) => {
          ue((() => this.mirror.removeNodeFromMap(t3)));
        })), ue((() => ze(r2, s2))), this.attachedDocuments.delete(r2));
      }
      e2 && this.attachedIframes.delete(t2);
    }
    cleanupDetachedIframes() {
      if (0 !== this.attachedIframes.size) {
        var t2 = [];
        this.attachedIframes.forEach(((e2, r2) => {
          this.mirror.has(r2) || t2.push(r2);
        })), t2.forEach(((t3) => this.removeIframeById(t3)));
      }
    }
    reattachIframes() {
      this.attachedIframes.forEach(((t2, e2) => {
        var r2 = t2.content;
        this.mirror.has(e2) ? this.mutationCb({ adds: [{ parentId: e2, nextId: null, node: r2 }], removes: [], texts: [], attributes: [], isAttachIframe: true }) : this.attachedIframes.delete(e2);
      }));
    }
    destroy() {
      this.recordCrossOriginIframes && oe(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((t3, e2) => {
        oe(e2, "message", t3);
      })), this.nestedIframeListeners.clear();
      var t2 = /* @__PURE__ */ new Set();
      this.iframeElementsById.forEach(((e2) => t2.add(e2))), this.attachedIframes.forEach(((e2) => t2.add(e2.element))), t2.forEach(((t3) => {
        this.disposeLoadListeners(t3), this.removePageHideListener(t3);
      })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = /* @__PURE__ */ new WeakMap(), this.iframes = /* @__PURE__ */ new WeakMap(), this.crossOriginIframeRootIdMap = /* @__PURE__ */ new WeakMap(), this.loadListenerDisposers = /* @__PURE__ */ new WeakMap(), this.pageHideHandlers = /* @__PURE__ */ new WeakMap(), this.attachedDocuments = /* @__PURE__ */ new WeakMap(), this.attachedWindows = /* @__PURE__ */ new WeakMap(), this.iframeElementsById = /* @__PURE__ */ new Map();
    }
  }
  class Ye {
    constructor(t2) {
      a(this, "shadowDoms", /* @__PURE__ */ new WeakSet()), a(this, "mutationCb"), a(this, "scrollCb"), a(this, "bypassOptions"), a(this, "mirror"), a(this, "restoreHandlers", []), this.mutationCb = t2.mutationCb, this.scrollCb = t2.scrollCb, this.bypassOptions = t2.bypassOptions, this.mirror = t2.mirror, this.init();
    }
    init() {
      this.reset(), this.patchAttachShadow(Element, document);
    }
    addShadowRoot(t2, e2) {
      var i2, n2;
      if (st(t2) && !this.shadowDoms.has(t2)) {
        this.shadowDoms.add(t2);
        var s2 = null !== (i2 = null == (n2 = C.host(t2)) ? void 0 : n2.ownerDocument) && void 0 !== i2 ? i2 : e2, a2 = $e(r({}, this.bypassOptions, { doc: s2, mutationCb: this.mutationCb, mirror: this.mirror, shadowDomManager: this }), t2), o2 = a2.observer, u2 = a2.buffer;
        this.restoreHandlers.push({ doc: s2, handler() {
          o2.disconnect(), u2.destroy(), u2.releaseCanvasManager();
          var t3 = Pe.indexOf(u2);
          -1 !== t3 && Pe.splice(t3, 1);
        } }), this.restoreHandlers.push({ doc: s2, handler: We(r({}, this.bypassOptions, { scrollCb: this.scrollCb, doc: t2, mirror: this.mirror })) }), setTimeout((() => {
          t2.adoptedStyleSheets && t2.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(t2.adoptedStyleSheets, this.mirror.getId(C.host(t2))), this.restoreHandlers.push({ doc: s2, handler: Ve({ mirror: this.mirror, stylesheetManager: this.bypassOptions.stylesheetManager }, t2) });
        }), 0);
      }
    }
    observeAttachShadow(t2) {
      t2.contentWindow && t2.contentDocument && this.patchAttachShadow(t2.contentWindow.Element, t2.contentDocument);
    }
    patchAttachShadow(t2, e2) {
      var r2 = this;
      this.restoreHandlers.push({ doc: e2, handler: M(t2.prototype, "attachShadow", (function(t3) {
        return function(i2) {
          var n2 = t3.call(this, i2), s2 = C.shadowRoot(this);
          return s2 && Ae(this) && r2.addShadowRoot(s2, e2), n2;
        };
      })) });
    }
    reset() {
      this.restoreHandlers.forEach(((t2) => {
        var e2 = t2.handler;
        try {
          e2();
        } catch (t3) {
        }
      })), this.restoreHandlers = [], this.shadowDoms = /* @__PURE__ */ new WeakSet();
    }
    resetForDoc(t2) {
      var e2 = [];
      for (var r2 of this.restoreHandlers) if (r2.doc === t2) try {
        r2.handler();
      } catch (t3) {
      }
      else e2.push(r2);
      this.restoreHandlers = e2;
    }
  }
  var tr = "skip-frame";
  function er(t2) {
    if ("object" != typeof t2 || null === t2) return false;
    var e2 = t2.y, r2 = t2.width, i2 = t2.height;
    return Number.isFinite(t2.x) && Number.isFinite(e2) && Number.isFinite(r2) && Number.isFinite(i2) && r2 >= 0 && i2 >= 0;
  }
  for (var rr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ir = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), nr = 0; 64 > nr; nr++) ir[rr.charCodeAt(nr)] = nr;
  var sr = /* @__PURE__ */ new Map(), ar = (t2, e2, r2) => {
    if (t2 && (lr(t2, e2) || "object" == typeof t2)) {
      var i2 = (function(t3, e3) {
        var r3 = sr.get(t3);
        return r3 || sr.set(t3, r3 = /* @__PURE__ */ new Map()), r3.has(e3) || r3.set(e3, []), r3.get(e3);
      })(r2, t2.constructor.name), n2 = i2.indexOf(t2);
      return -1 === n2 && (n2 = i2.length, i2.push(t2)), n2;
    }
  };
  function or(t2, e2, r2, i2) {
    if (t2 instanceof Array) return t2.map(((t3) => or(t3, e2, r2, i2)));
    if (null === t2) return t2;
    if (t2 instanceof Float32Array || t2 instanceof Float64Array || t2 instanceof Int32Array || t2 instanceof Uint32Array || t2 instanceof Uint8Array || t2 instanceof Uint16Array || t2 instanceof Int16Array || t2 instanceof Int8Array || t2 instanceof Uint8ClampedArray) return { rr_type: t2.constructor.name, args: [Object.values(t2)] };
    if (t2 instanceof ArrayBuffer) {
      var n2 = t2.constructor.name, s2 = (function(t3) {
        var e3, r3 = new Uint8Array(t3), i3 = r3.length, n3 = "";
        for (e3 = 0; i3 > e3; e3 += 3) n3 += rr[r3[e3] >> 2], n3 += rr[(3 & r3[e3]) << 4 | r3[e3 + 1] >> 4], n3 += rr[(15 & r3[e3 + 1]) << 2 | r3[e3 + 2] >> 6], n3 += rr[63 & r3[e3 + 2]];
        return i3 % 3 == 2 ? n3 = n3.substring(0, n3.length - 1) + "=" : i3 % 3 == 1 && (n3 = n3.substring(0, n3.length - 2) + "=="), n3;
      })(t2);
      return { rr_type: n2, base64: s2 };
    }
    return t2 instanceof DataView ? { rr_type: t2.constructor.name, args: [or(t2.buffer, e2, r2, i2), t2.byteOffset, t2.byteLength] } : t2 instanceof HTMLImageElement ? { rr_type: t2.constructor.name, src: t2.src } : t2 instanceof HTMLCanvasElement ? { rr_type: "HTMLImageElement", src: t2.toDataURL(i2.type, i2.quality) } : t2 instanceof ImageData ? { rr_type: t2.constructor.name, args: [or(t2.data, e2, r2, i2), t2.width, t2.height] } : lr(t2, e2) || "object" == typeof t2 ? { rr_type: t2.constructor.name, index: ar(t2, e2, r2) } : t2;
  }
  var ur = (t2, e2, r2, i2) => t2.map(((t3) => or(t3, e2, r2, i2))), lr = (t2, e2) => {
    var r2 = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter(((t3) => "function" == typeof e2[t3]));
    return Boolean(r2.find(((r3) => t2 instanceof e2[r3])));
  }, hr = ["webgl", "webgl2"];
  function dr(t2) {
    return "nodeType" in t2;
  }
  function cr(t2, e2, i2, n2) {
    var s2 = [];
    try {
      if (n2) {
        var a2 = (function(t3, e3, i3) {
          var n3 = t3.GPUCanvasContext;
          if ((null == n3 ? void 0 : n3.prototype) && "function" == typeof n3.prototype.configure) return M(n3.prototype, "configure", (function(n4) {
            return function(s3) {
              var a3 = (function(t4) {
                var e4 = t4.canvas;
                return e4 && "object" == typeof e4 ? e4 : null;
              })(this);
              if (!a3 || dr(a3) && ye(a3, e3, i3, true)) return n4.call(this, s3);
              dr(a3) && !("__context" in a3) && (a3.__context = "webgpu");
              var o3 = (function(t4) {
                var e4 = t4.GPUTextureUsage;
                return e4 ? e4.COPY_SRC | e4.RENDER_ATTACHMENT : null;
              })(t3);
              return n4.call(this, null !== o3 && s3 ? r({}, s3, { usage: "number" == typeof s3.usage ? s3.usage | o3 : o3 }) : s3);
            };
          }));
        })(t2, e2, i2);
        a2 && s2.push(a2);
      }
      var o2 = M(t2.HTMLCanvasElement.prototype, "getContext", (function(t3) {
        return function(r2) {
          for (var s3 = /* @__PURE__ */ (function(t4) {
            return "experimental-webgl" === t4 ? "webgl" : t4;
          })(r2), a3 = arguments.length, o3 = new Array(a3 > 1 ? a3 - 1 : 0), u2 = 1; a3 > u2; u2++) o3[u2 - 1] = arguments[u2];
          if (!ye(this, e2, i2, true) && ("__context" in this || (this.__context = s3), n2 && hr.includes(s3))) if (o3[0] && "object" == typeof o3[0]) {
            var l2 = o3[0];
            l2.preserveDrawingBuffer || (l2.preserveDrawingBuffer = true);
          } else o3.splice(0, 1, { preserveDrawingBuffer: true });
          return t3.apply(this, [r2, ...o3]);
        };
      }));
      s2.push(o2);
    } catch (t3) {
      console.error("failed to patch HTMLCanvasElement.prototype.getContext");
    }
    return () => {
      s2.forEach(((t3) => t3()));
    };
  }
  function vr(t2, e2, r2, i2, n2, s2, a2) {
    var o2 = [], u2 = Object.getOwnPropertyNames(t2), l2 = function(u3) {
      if (["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(u3)) return 0;
      try {
        if ("function" != typeof t2[u3]) return 0;
        var l3 = M(t2, u3, (function(t3) {
          return function() {
            for (var o3 = arguments.length, l4 = new Array(o3), h4 = 0; o3 > h4; h4++) l4[h4] = arguments[h4];
            var d2 = t3.apply(this, l4);
            if (ar(d2, s2, this), this.canvas && "tagName" in this.canvas && !ye(this.canvas, i2, n2, true)) {
              var c2 = ur(l4, s2, this, a2);
              r2(this.canvas, { type: e2, property: u3, args: c2 });
            }
            return d2;
          };
        }));
        o2.push(l3);
      } catch (s3) {
        var h3 = ce(t2, u3, { set(t3) {
          this.canvas && "tagName" in this.canvas && !ye(this.canvas, i2, n2, true) && r2(this.canvas, { type: e2, property: u3, args: [t3], setter: true });
        } });
        o2.push(h3);
      }
    };
    for (var h2 of u2) l2(h2);
    return o2;
  }
  var fr, pr, gr, mr = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastFingerprintMap = /* @__PURE__ */ new Map();\n  const transparentFingerprintMap = /* @__PURE__ */ new Map();\n  const lastSentAtMap = /* @__PURE__ */ new Map();\n  const PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n  function hashPixels(data) {\n    const view = new Uint32Array(\n      data.buffer,\n      data.byteOffset,\n      data.byteLength >>> 2\n    );\n    let primaryHash = 2166136261;\n    let secondaryHash = 2654435769;\n    for (let i2 = 0; i2 < view.length; i2++) {\n      primaryHash ^= view[i2];\n      primaryHash = Math.imul(primaryHash, 16777619);\n      secondaryHash ^= view[i2];\n      secondaryHash = Math.imul(secondaryHash, 2246822507);\n    }\n    return `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n  }\n  function frameFingerprint(width, height, data) {\n    return `${width}x${height}:${hashPixels(data)}`;\n  }\n  function transparentFingerprint(width, height) {\n    const pixelCount = width * height;\n    let hash = transparentFingerprintMap.get(pixelCount);\n    if (hash === void 0) {\n      hash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n      transparentFingerprintMap.set(pixelCount, hash);\n    }\n    return `${width}x${height}:${hash}`;\n  }\n  const worker = self;\n  let reusableCanvas = null;\n  let reusableCtx = null;\n  worker.onmessage = async function(e) {\n    if ("resetFrameDedup" in e.data) {\n      lastFingerprintMap.clear();\n      return;\n    }\n    if ("OffscreenCanvas" in globalThis) {\n      const {\n        id,\n        bitmap,\n        width,\n        height,\n        displayWidth,\n        displayHeight,\n        dataURLOptions,\n        maskRegions\n      } = e.data;\n      try {\n        if (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n          reusableCanvas = new OffscreenCanvas(width, height);\n          reusableCtx = reusableCanvas.getContext("2d", {\n            willReadFrequently: true\n          });\n        }\n        const ctx = reusableCtx;\n        ctx.clearRect(0, 0, width, height);\n        ctx.drawImage(bitmap, 0, 0);\n        bitmap.close();\n        if (maskRegions) {\n          ctx.fillStyle = "black";\n          for (const region of maskRegions) {\n            ctx.fillRect(region.x, region.y, region.width, region.height);\n          }\n        }\n        const fingerprint = frameFingerprint(\n          width,\n          height,\n          ctx.getImageData(0, 0, width, height).data\n        );\n        const lastFingerprint = lastFingerprintMap.get(id) ?? transparentFingerprint(width, height);\n        if (fingerprint === lastFingerprint) {\n          const lastSentAt = lastSentAtMap.get(id);\n          const keyframeDue = maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS;\n          if (!keyframeDue) {\n            return worker.postMessage({ id });\n          }\n        }\n        const blob = await reusableCanvas.convertToBlob(dataURLOptions);\n        const arrayBuffer = await blob.arrayBuffer();\n        worker.postMessage({\n          id,\n          type: blob.type,\n          base64: encode(arrayBuffer),\n          // cpu intensive\n          displayWidth,\n          displayHeight\n        });\n        lastFingerprintMap.set(id, fingerprint);\n        lastSentAtMap.set(id, Date.now());\n      } catch {\n        worker.postMessage({ id });\n      }\n    } else {\n      e.data.bitmap.close();\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n', yr = "undefined" != typeof self && self.Blob && new Blob([mr], { type: "text/javascript;charset=utf-8" });
  function br(t2) {
    var e2;
    try {
      if (!(e2 = yr && (self.URL || self.webkitURL).createObjectURL(yr))) throw "";
      var r2 = new Worker(e2, { name: null == t2 ? void 0 : t2.name });
      return r2.addEventListener("error", (() => {
        (self.URL || self.webkitURL).revokeObjectURL(e2);
      })), r2;
    } catch (e3) {
      return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(mr), { name: null == t2 ? void 0 : t2.name });
    } finally {
      e2 && (self.URL || self.webkitURL).revokeObjectURL(e2);
    }
  }
  class wr {
    constructor(t2) {
      a(this, "pendingCanvasMutations", /* @__PURE__ */ new Map()), a(this, "rafStamps", { latestId: 0, invokeId: null }), a(this, "mirror"), a(this, "mutationCb"), a(this, "resetObservers"), a(this, "frozen", false), a(this, "locked", false), a(this, "rafIdTimestamp", null), a(this, "rafIdFlush", null), a(this, "refCount", 0), a(this, "torndown", false), a(this, "resetFrameDedup", null), a(this, "processMutation", ((t3, e3) => {
        !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(t3) || this.pendingCanvasMutations.set(t3, []), this.pendingCanvasMutations.get(t3).push(e3);
      }));
      var e2 = t2.sampling, r2 = void 0 === e2 ? "all" : e2, i2 = t2.win, n2 = t2.blockClass, s2 = t2.blockSelector, o2 = t2.recordCanvas, u2 = t2.dataURLOptions, l2 = t2.resolutionScale, h2 = t2.canvasMasking;
      this.mutationCb = t2.mutationCb, this.mirror = t2.mirror, o2 && "all" === r2 && this.initCanvasMutationObserver(i2, n2, s2, u2), o2 && "number" == typeof r2 && this.initCanvasFPSObserver(r2, i2, n2, s2, { dataURLOptions: u2, resolutionScale: l2, canvasMasking: h2 });
    }
    onFullSnapshot() {
      var t2;
      null == (t2 = this.resetFrameDedup) || t2.call(this);
    }
    acquire() {
      this.refCount += 1;
    }
    reset() {
      this.refCount > 0 && (this.refCount -= 1), this.refCount > 0 || this.teardown();
    }
    teardown() {
      this.torndown || (this.torndown = true, this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers(), null !== this.rafIdTimestamp && (cancelAnimationFrame(this.rafIdTimestamp), this.rafIdTimestamp = null), null !== this.rafIdFlush && (cancelAnimationFrame(this.rafIdFlush), this.rafIdFlush = null));
    }
    freeze() {
      this.frozen = true;
    }
    unfreeze() {
      this.frozen = false;
    }
    lock() {
      this.locked = true;
    }
    unlock() {
      this.locked = false;
    }
    initCanvasFPSObserver(t2, r2, i2, n2, s2) {
      var a2 = this;
      if ("OffscreenCanvas" in r2) {
        var o2, u2 = "number" == typeof s2.resolutionScale && Number.isFinite(s2.resolutionScale) ? Math.min(1, Math.max(0.1, s2.resolutionScale)) : 1, l2 = cr(r2, i2, n2, true), h2 = /* @__PURE__ */ new Map();
        try {
          o2 = new br();
        } catch (t3) {
          return;
        }
        var c2 = false;
        o2.onerror = () => {
          var t3;
          c2 = true, cancelAnimationFrame(v2), null == (t3 = o2.terminate) || t3.call(o2), this.resetFrameDedup = null;
        }, this.resetFrameDedup = () => {
          o2.postMessage({ resetFrameDedup: true });
        }, o2.onmessage = (t3) => {
          var e2 = t3.data.id;
          if (h2.set(e2, false), "base64" in t3.data) {
            var r3 = t3.data, i3 = r3.displayWidth, n3 = r3.displayHeight;
            this.mutationCb({ id: e2, type: d["2D"], commands: [{ property: "clearRect", args: [0, 0, i3, n3] }, { property: "drawImage", args: [{ rr_type: "ImageBitmap", args: [{ rr_type: "Blob", data: [{ rr_type: "ArrayBuffer", base64: r3.base64 }], type: r3.type }] }, 0, 0, i3, n3] }], displayWidth: i3, displayHeight: n3 });
          }
        };
        var v2, f2 = 1e3 / t2, p2 = 0, g2 = (t3) => {
          var l3, d2;
          c2 || (p2 && f2 > t3 - p2 || (p2 = t3, (l3 = [], d2 = (t4) => {
            try {
              t4.querySelectorAll("canvas").forEach(((t5) => {
                ye(t5, i2, n2, true) || l3.push(t5);
              })), t4.querySelectorAll("*").forEach(((t5) => {
                t5.shadowRoot && d2(t5.shadowRoot);
              }));
            } catch (t5) {
            }
          }, d2(r2.document), l3).forEach((function() {
            var t4 = e((function* (t5) {
              var e2, r3, i3 = a2.mirror.getId(t5);
              if (!h2.get(i3) && 0 !== t5.width && 0 !== t5.height) {
                h2.set(i3, true);
                try {
                  if (["webgl", "webgl2"].includes(t5.__context)) {
                    var n3 = t5.getContext(t5.__context);
                    if (null == (e2 = null == n3 ? void 0 : n3.isContextLost) ? void 0 : e2.call(n3)) return void h2.set(i3, false);
                    false === (null == (r3 = null == n3 ? void 0 : n3.getContextAttributes()) ? void 0 : r3.preserveDrawingBuffer) && n3.clear(n3.COLOR_BUFFER_BIT);
                  }
                  var l4 = t5.clientWidth || t5.width, d3 = t5.clientHeight || t5.height, c3 = Math.max(1, Math.round(l4 * u2)), v3 = Math.max(1, Math.round(d3 * u2)), f3 = (function(t6, e3, r4, i4, n4, s3) {
                    if (t6 && "function" == typeof t6.regionsFn) {
                      var a3;
                      try {
                        a3 = t6.regionsFn(e3);
                      } catch (t7) {
                        return tr;
                      }
                      if (void 0 !== a3) {
                        if (!Array.isArray(a3) || !a3.every(er)) return tr;
                        var o3 = r4 / n4, u3 = i4 / s3;
                        return a3.filter(((t7) => t7.width > 0 && t7.height > 0)).map(((t7) => {
                          var e4 = Math.floor(t7.x * o3), r5 = Math.floor(t7.y * u3);
                          return { x: e4, y: r5, width: Math.ceil((t7.x + t7.width) * o3) - e4, height: Math.ceil((t7.y + t7.height) * u3) - r5 };
                        }));
                      }
                    }
                  })(s2.canvasMasking, t5, c3, v3, l4, d3);
                  if (f3 === tr) return void h2.set(i3, false);
                  var p3 = yield createImageBitmap(t5, 1 > u2 ? { resizeWidth: c3, resizeHeight: v3, resizeQuality: "medium" } : { resizeWidth: c3, resizeHeight: v3 });
                  o2.postMessage({ id: i3, bitmap: p3, width: c3, height: v3, displayWidth: l4, displayHeight: d3, dataURLOptions: s2.dataURLOptions, maskRegions: f3 }, [p3]);
                } catch (t6) {
                  h2.set(i3, false);
                }
              }
            }));
            return function(e2) {
              return t4.apply(this, arguments);
            };
          })())), v2 = requestAnimationFrame(g2));
        };
        v2 = requestAnimationFrame(g2), this.resetObservers = () => {
          var t3;
          l2(), cancelAnimationFrame(v2), null == (t3 = o2.terminate) || t3.call(o2), this.resetFrameDedup = null;
        };
      }
    }
    initCanvasMutationObserver(t2, e2, r2, i2) {
      this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
      var n2 = cr(t2, e2, r2, false), s2 = (function(t3, e3, r3, i3, n3) {
        var s3 = [], a3 = Object.getOwnPropertyNames(e3.CanvasRenderingContext2D.prototype), o2 = function(a4) {
          try {
            if ("function" != typeof e3.CanvasRenderingContext2D.prototype[a4]) return 1;
            var o3 = M(e3.CanvasRenderingContext2D.prototype, a4, (function(s4) {
              return function() {
                for (var o4 = arguments.length, u4 = new Array(o4), l2 = 0; o4 > l2; l2++) u4[l2] = arguments[l2];
                return ye(this.canvas, r3, i3, true) || setTimeout((() => {
                  var r4 = ur(u4, e3, this, n3);
                  t3(this.canvas, { type: d["2D"], property: a4, args: r4 });
                }), 0), s4.apply(this, u4);
              };
            }));
            s3.push(o3);
          } catch (n4) {
            var u3 = ce(e3.CanvasRenderingContext2D.prototype, a4, { set(e4) {
              ye(this.canvas, r3, i3, true) || t3(this.canvas, { type: d["2D"], property: a4, args: [e4], setter: true });
            } });
            s3.push(u3);
          }
        };
        for (var u2 of a3) o2(u2);
        return () => {
          s3.forEach(((t4) => t4()));
        };
      })(this.processMutation.bind(this), t2, e2, r2, i2), a2 = (function(t3, e3, r3, i3, n3) {
        var s3 = [];
        return void 0 !== e3.WebGLRenderingContext && s3.push(...vr(e3.WebGLRenderingContext.prototype, d.WebGL, t3, r3, i3, e3, n3)), void 0 !== e3.WebGL2RenderingContext && s3.push(...vr(e3.WebGL2RenderingContext.prototype, d.WebGL2, t3, r3, i3, e3, n3)), () => {
          s3.forEach(((t4) => t4()));
        };
      })(this.processMutation.bind(this), t2, e2, r2, i2);
      this.resetObservers = () => {
        n2(), s2(), a2();
      };
    }
    startPendingCanvasMutationFlusher() {
      this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()));
    }
    startRAFTimestamping() {
      var t2 = (e2) => {
        this.rafStamps.latestId = e2, this.rafIdTimestamp = requestAnimationFrame(t2);
      };
      this.rafIdTimestamp = requestAnimationFrame(t2);
    }
    flushPendingCanvasMutations() {
      this.pendingCanvasMutations.forEach(((t2, e2) => {
        var r2 = this.mirror.getId(e2);
        this.flushPendingCanvasMutationFor(e2, r2);
      })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()));
    }
    flushPendingCanvasMutationFor(t2, e2) {
      if (!this.frozen && !this.locked) {
        var r2 = this.pendingCanvasMutations.get(t2);
        if (r2 && -1 !== e2) {
          var i2 = r2.map(((t3) => (function(t4, e3) {
            if (null == t4) return {};
            var r3 = {};
            for (var i3 in t4) if ({}.hasOwnProperty.call(t4, i3)) {
              if (-1 !== e3.indexOf(i3)) continue;
              r3[i3] = t4[i3];
            }
            return r3;
          })(t3, n)));
          this.mutationCb({ id: e2, type: r2[0].type, commands: i2 }), this.pendingCanvasMutations.delete(t2);
        }
      }
    }
  }
  class kr {
    constructor(t2) {
      var e2;
      a(this, "trackedLinkElements", /* @__PURE__ */ new WeakSet()), a(this, "pendingDeferredSheets", /* @__PURE__ */ new Set()), a(this, "mutationCb"), a(this, "adoptedStyleSheetCb"), a(this, "maskAllElementAttributes"), a(this, "maskAttributeFn"), a(this, "styleMirror", new Ce()), this.mutationCb = t2.mutationCb, this.adoptedStyleSheetCb = t2.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (e2 = t2.maskAllElementAttributes) && void 0 !== e2 && e2, this.maskAttributeFn = t2.maskAttributeFn;
    }
    attachLinkElement(t2, e2) {
      "_cssText" in e2.attributes && this.mutationCb({ adds: [], removes: [], texts: [], attributes: [{ id: e2.id, attributes: e2.attributes }] }), this.trackLinkElement(t2);
    }
    beginDeferredLinkInlining(t2, e2) {
      if (-1 === e2 || !t2.isConnected) return null;
      var r2 = null, i2 = null;
      try {
        (i2 = t2.sheet) && (r2 = gt(i2));
      } catch (t3) {
      }
      if (!r2 || !i2) return et(), null;
      var n2 = r2, s2 = false, a2 = { sheet: i2, invalidate() {
        s2 = true;
      } };
      this.pendingDeferredSheets.add(a2);
      var o2 = false;
      return { advance: (r3) => {
        if (o2) return true;
        var u2, l2, h2 = A(), d2 = O(), c2 = true;
        try {
          if (s2) return o2 = true, et(), true;
          if (!n2.advance(r3)) return c2 = false, false;
          o2 = true;
          var v2 = n2.text();
          if (!t2.isConnected) return true;
          var f2 = null;
          try {
            f2 = t2.sheet;
          } catch (t3) {
          }
          return f2 !== i2 ? (et(), true) : v2 ? (this.emitCssTextMutation(t2, e2, v2), true) : (et(), true);
        } finally {
          c2 && this.pendingDeferredSheets.delete(a2), F(u2 = A() - h2, null != (l2 = d2) ? l2 : R) || (q.totalMs += u2, u2 > q.slowestSliceMs && (q.slowestSliceMs = u2));
        }
      }, remainingRules: () => n2.remainingRules(), discard: () => {
        this.pendingDeferredSheets.delete(a2);
      } };
    }
    onCssomSheetMutation(t2) {
      if (t2 && 0 !== this.pendingDeferredSheets.size) for (var e2 of this.pendingDeferredSheets) e2.sheet === t2 && (this.pendingDeferredSheets.delete(e2), e2.invalidate());
    }
    inlineDeferredLinkElement(t2, e2) {
      var r2;
      null == (r2 = this.beginDeferredLinkInlining(t2, e2)) || r2.advance(1 / 0);
    }
    emitCssTextMutation(t2, e2, r2) {
      this.mutationCb({ adds: [], removes: [], texts: [], attributes: [{ id: e2, attributes: { _cssText: kt({ element: t2, name: "_cssText", value: r2, maskAllElementAttributes: this.maskAllElementAttributes, maskAttributeFn: this.maskAttributeFn }) } }] });
    }
    trackLinkElement(t2) {
      this.trackedLinkElements.has(t2) || (this.trackedLinkElements.add(t2), this.trackStylesheetInLinkElement(t2));
    }
    adoptStyleSheets(t2, e2) {
      var r2 = this;
      if (0 !== t2.length) {
        var i2 = { id: e2, styleIds: [] }, n2 = [], s2 = function(t3) {
          var e3;
          if (r2.styleMirror.has(t3)) e3 = r2.styleMirror.getId(t3);
          else {
            var s3 = r2.styleMirror.add(t3);
            e3 = s3;
            var a3 = A();
            try {
              K((() => {
                try {
                  var e4 = t3.rules || t3.cssRules;
                  e4 && X(e4);
                } catch (t4) {
                }
                n2.push({ styleId: s3, rules: Array.from(t3.rules || CSSRule, ((e5, r3) => ({ rule: ht(e5, t3.href), index: r3 }))) });
              }));
            } finally {
              Y(A() - a3);
            }
          }
          i2.styleIds.push(e3);
        };
        for (var a2 of t2) s2(a2);
        n2.length > 0 && (i2.styles = n2), this.adoptedStyleSheetCb(i2);
      }
    }
    reset() {
      this.styleMirror.reset(), this.trackedLinkElements = /* @__PURE__ */ new WeakSet(), this.pendingDeferredSheets.clear(), Xt.forEach(((t2) => t2.abort())), Xt.clear();
    }
    trackStylesheetInLinkElement(t2) {
    }
  }
  class _r {
    constructor() {
      a(this, "nodeMap", /* @__PURE__ */ new WeakMap()), a(this, "active", false);
    }
    inOtherBuffer(t2, e2) {
      var r2 = this.nodeMap.get(t2);
      return r2 && Array.from(r2).some(((t3) => t3 !== e2));
    }
    add(t2, e2) {
      this.active || (this.active = true, requestAnimationFrame((() => {
        this.nodeMap = /* @__PURE__ */ new WeakMap(), this.active = false;
      }))), this.nodeMap.set(t2, (this.nodeMap.get(t2) || /* @__PURE__ */ new Set()).add(e2));
    }
    destroy() {
    }
  }
  var Sr = false;
  try {
    if (2 !== Array.from([1], ((t2) => 2 * t2))[0]) {
      var Mr = document.createElement("iframe");
      document.body.appendChild(Mr), Array.from = (null == (i = Mr.contentWindow) ? void 0 : i.Array.from) || Array.from, document.body.removeChild(Mr);
    }
  } catch (t2) {
    console.debug("Unable to override Array.from", t2);
  }
  var Cr = new mt(), Ir = /* @__PURE__ */ new Set([u.Mutation, u.MediaInteraction, u.StyleSheetRule, u.CanvasMutation, u.Font, u.Log, u.StyleDeclaration, u.AdoptedStyleSheet]);
  function Ar(t2) {
    var e2 = window;
    if ("function" == typeof e2.requestIdleCallback) {
      var r2 = e2.requestIdleCallback(t2, { timeout: 2e3 });
      return { cancel() {
        var t3;
        return null == (t3 = e2.cancelIdleCallback) ? void 0 : t3.call(e2, r2);
      } };
    }
    var i2 = setTimeout(t2, 250);
    return { cancel: () => clearTimeout(i2) };
  }
  function Rr(t2) {
    var e2;
    void 0 === t2 && (t2 = {});
    var i2 = t2, n2 = i2.emit, s2 = i2.checkoutEveryNms, a2 = i2.checkoutEveryNth, l2 = i2.blockClass, h2 = void 0 === l2 ? "rr-block" : l2, d2 = i2.blockSelector, c2 = void 0 === d2 ? null : d2, v2 = i2.ignoreClass, f2 = void 0 === v2 ? "rr-ignore" : v2, p2 = i2.ignoreSelector, g2 = void 0 === p2 ? null : p2, m2 = i2.maskTextClass, y2 = void 0 === m2 ? "rr-mask" : m2, b2 = i2.maskTextSelector, w2 = void 0 === b2 ? null : b2, k2 = i2.inlineStylesheet, _2 = void 0 === k2 || k2, S2 = i2.inlineStylesheetBudgetRules, M2 = i2.maskAllInputs, I2 = i2.maskInputOptions, A2 = i2.slimDOMOptions, R2 = i2.maskInputFn, T2 = i2.maskTextFn, x2 = i2.maskAllElementAttributes, O2 = void 0 !== x2 && x2, F2 = i2.maskAttributeFn, D2 = i2.hooks, L2 = i2.packFn, N2 = i2.sampling, P2 = void 0 === N2 ? {} : N2, B2 = i2.dataURLOptions, W2 = void 0 === B2 ? {} : B2, j2 = i2.canvasResolutionScale, U2 = i2.canvasMasking, H2 = i2.mousemoveWait, q2 = i2.recordDOM, G2 = void 0 === q2 || q2, J2 = i2.recordCanvas, Q2 = void 0 !== J2 && J2, X2 = i2.recordCrossOriginIframes, K2 = void 0 !== X2 && X2, Y2 = i2.recordAfter, tt2 = void 0 === Y2 ? "DOMContentLoaded" === t2.recordAfter ? t2.recordAfter : "load" : Y2, et2 = i2.userTriggeredOnInput, it2 = void 0 !== et2 && et2, nt2 = i2.collectFonts, st2 = void 0 !== nt2 && nt2, at2 = i2.inlineImages, ot2 = void 0 !== at2 && at2, ut2 = i2.plugins, lt2 = i2.keepIframeSrcFn, ht2 = void 0 === lt2 ? () => false : lt2, dt2 = i2.ignoreCSSAttributes, ct2 = void 0 === dt2 ? /* @__PURE__ */ new Set([]) : dt2, vt2 = i2.attributeFilter;
    xe = i2.errorHandler;
    var ft2 = r({ type: "image/webp", quality: 0.4, maxBase64ImageLength: 1048576 }, W2), pt2 = !K2 || window.parent === window, gt2 = false;
    if (!pt2) try {
      window.parent.document && (gt2 = false);
    } catch (t3) {
      gt2 = true;
    }
    if (pt2 && !n2) throw new Error("emit function is required");
    if (!pt2 && !gt2) return () => {
    };
    void 0 !== H2 && void 0 === P2.mousemove && (P2.mousemove = H2), Cr.reset();
    var yt2, bt2 = true === M2 ? { color: true, date: true, "datetime-local": true, email: true, month: true, number: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true, textarea: true, select: true, password: true } : void 0 !== I2 ? I2 : { password: true }, wt2 = ne(void 0 !== A2 && A2);
    !(function(t3) {
      void 0 === t3 && (t3 = window), "NodeList" in t3 && !t3.NodeList.prototype.forEach && (t3.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in t3 && !t3.DOMTokenList.prototype.forEach && (t3.DOMTokenList.prototype.forEach = [].forEach);
    })();
    var kt2, _t2, St2 = 0, Mt2 = /* @__PURE__ */ new Map(), Ct2 = (t3) => {
      for (var e3 of ut2 || []) e3.eventProcessor && (t3 = e3.eventProcessor(t3));
      return L2 && !gt2 && (t3 = L2(t3)), t3;
    };
    fr = (t3, e3) => {
      var r2, i3 = t3;
      if (i3.timestamp = ve(), !(null == (r2 = Pe[0]) ? void 0 : r2.isFrozen()) || i3.type === o.FullSnapshot || i3.type === o.IncrementalSnapshot && Ir.has(i3.data.source) || Pe.forEach(((t4) => t4.unfreeze())), pt2) null == n2 || n2(Ct2(i3), e3);
      else if (gt2) {
        var l3 = { type: "rrweb", event: Ct2(i3), origin: window.location.origin, isCheckout: e3 };
        window.parent.postMessage(l3, "*");
      }
      if (i3.type === o.FullSnapshot) yt2 = i3, St2 = 0;
      else if (i3.type === o.IncrementalSnapshot) {
        if (i3.data.source === u.Mutation && i3.data.isAttachIframe) return;
        St2++, (a2 && St2 >= a2 || s2 && i3.timestamp - yt2.timestamp > s2) && pr(true);
      }
    };
    var It2 = (t3) => {
      if (t3.removes && t3.removes.length > 0) {
        var e3 = t3.adds.length > 0 ? new Set(t3.adds.map(((t4) => t4.node.id))) : null, i3 = /* @__PURE__ */ new Set();
        if (t3.adds.length > 0) for (var n3 of t3.adds) {
          var s3 = Cr.getNode(n3.node.id);
          s3 && "IFRAME" === s3.nodeName && i3.add(s3);
        }
        t3.removes.forEach(((t4) => {
          var r2 = t4.id;
          if (!e3 || !e3.has(r2)) {
            var n4 = xt2.getIframeElementById(r2);
            n4 && i3.has(n4) ? xt2.forgetIframeId(r2) : (null == kt2 || kt2(r2), xt2.removeIframeById(r2));
          }
        })), null == _t2 || _t2(), xt2.cleanupDetachedIframes();
      }
      fr({ type: o.IncrementalSnapshot, data: r({ source: u.Mutation }, t3) });
    }, At2 = (t3) => fr({ type: o.IncrementalSnapshot, data: r({ source: u.Scroll }, t3) }), Rt2 = (t3) => fr({ type: o.IncrementalSnapshot, data: r({ source: u.CanvasMutation }, t3) }), Tt2 = new kr({ mutationCb: It2, adoptedStyleSheetCb: (t3) => fr({ type: o.IncrementalSnapshot, data: r({ source: u.AdoptedStyleSheet }, t3) }), maskAllElementAttributes: O2, maskAttributeFn: F2 }), xt2 = new Ke({ mirror: Cr, mutationCb: It2, stylesheetManager: Tt2, recordCrossOriginIframes: K2, wrappedEmit: fr });
    for (var Et2 of ut2 || []) Et2.getMirror && Et2.getMirror({ nodeMirror: Cr, crossOriginIframeMirror: xt2.crossOriginIframeMirror, crossOriginIframeStyleMirror: xt2.crossOriginIframeStyleMirror });
    var Ot2 = new _r(), Ft2 = null == U2 ? void 0 : U2.configured;
    gr = new wr({ recordCanvas: Q2, mutationCb: Rt2, win: window, blockClass: h2, blockSelector: c2, mirror: Cr, sampling: P2.canvas, dataURLOptions: ft2, resolutionScale: j2, canvasMasking: U2 });
    var Dt2 = new Ye({ mutationCb: It2, scrollCb: At2, bypassOptions: { blockClass: h2, blockSelector: c2, maskTextClass: y2, maskTextSelector: w2, inlineStylesheet: _2, maskInputOptions: bt2, dataURLOptions: ft2, maskTextFn: T2, maskInputFn: R2, maskAllElementAttributes: O2, maskAttributeFn: F2, recordCanvas: Q2, canvasMaskingConfigured: Ft2, inlineImages: ot2, sampling: P2, slimDOMOptions: wt2, iframeManager: xt2, stylesheetManager: Tt2, canvasManager: gr, keepIframeSrcFn: ht2, processedNodeManager: Ot2, attributeFilter: vt2 }, mirror: Cr });
    pr = function(t3) {
      if (void 0 === t3 && (t3 = false), G2) {
        V(S2);
        try {
          fr({ type: o.Meta, data: { href: window.location.href, width: ge(), height: pe() } }, t3), null == e2 || e2.cancel(), e2 = void 0, Tt2.reset(), Dt2.init(), Pe.forEach(((t4) => t4.lock()));
          var r2, i3 = null;
          try {
            i3 = (function(t4, e3) {
              var r3 = e3 || {}, i4 = r3.mirror, n4 = void 0 === i4 ? new mt() : i4, s4 = r3.blockClass, a3 = void 0 === s4 ? "rr-block" : s4, o2 = r3.blockSelector, u2 = void 0 === o2 ? null : o2, l3 = r3.maskTextClass, h3 = void 0 === l3 ? "rr-mask" : l3, d3 = r3.maskTextSelector, c3 = void 0 === d3 ? null : d3, v3 = r3.inlineStylesheet, f3 = void 0 === v3 || v3, p3 = r3.inlineImages, g3 = void 0 !== p3 && p3, m3 = r3.recordCanvas, y3 = void 0 !== m3 && m3, b3 = r3.canvasMaskingConfigured, w3 = r3.maskAllInputs, k3 = void 0 !== w3 && w3, _3 = r3.maskTextFn, S3 = r3.maskInputFn, M3 = r3.maskAllElementAttributes, C2 = void 0 !== M3 && M3, I3 = r3.maskAttributeFn, A3 = r3.slimDOM, R3 = r3.dataURLOptions, T3 = r3.preserveWhiteSpace, x3 = r3.onSerialize, E2 = r3.onIframeLoad, O3 = r3.iframeLoadTimeout, F3 = r3.onIframeListenerRegistered, D3 = r3.onStylesheetLoad, L3 = r3.stylesheetLoadTimeout, N3 = r3.keepIframeSrcFn, P3 = void 0 === N3 ? () => false : N3, B3 = r3.maxDepth, W3 = r3.inlineStylesheetBudgetRules, z2 = true === k3 ? { color: true, date: true, "datetime-local": true, email: true, month: true, number: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true, textarea: true, select: true, password: true } : false === k3 ? { password: true } : k3, j3 = ne(void 0 !== A3 && A3);
              V(W3);
              try {
                return ie(t4, { doc: t4, mirror: n4, blockClass: a3, blockSelector: u2, maskTextClass: h3, maskTextSelector: c3, skipChild: false, inlineStylesheet: f3, maskInputOptions: z2, maskTextFn: _3, maskInputFn: S3, maskAllElementAttributes: C2, maskAttributeFn: I3, slimDOMOptions: j3, dataURLOptions: R3, inlineImages: g3, recordCanvas: y3, canvasMaskingConfigured: b3, preserveWhiteSpace: T3, onSerialize: x3, onIframeLoad: E2, iframeLoadTimeout: O3, onIframeListenerRegistered: F3, onStylesheetLoad: D3, stylesheetLoadTimeout: L3, keepIframeSrcFn: P3, newlyAddedElement: false, maxDepth: B3 });
              } finally {
                Z();
              }
            })(document, { mirror: Cr, blockClass: h2, blockSelector: c2, maskTextClass: y2, maskTextSelector: w2, inlineStylesheet: _2, maskAllInputs: bt2, inlineStylesheetBudgetRules: S2, maskTextFn: T2, maskInputFn: R2, maskAllElementAttributes: O2, maskAttributeFn: F2, slimDOM: wt2, dataURLOptions: ft2, recordCanvas: Q2, canvasMaskingConfigured: Ft2, inlineImages: ot2, onSerialize(t4) {
              _e(t4, Cr) && xt2.addIframe(t4), Se(t4, Cr) && Tt2.trackLinkElement(t4), Me(t4) && Dt2.addShadowRoot(C.shadowRoot(t4), document);
            }, onIframeLoad(t4, e3) {
              xt2.attachIframe(t4, e3), Dt2.observeAttachShadow(t4);
            }, onIframeListenerRegistered(t4, e3) {
              xt2.registerLoadListenerDisposer(t4, e3);
            }, onStylesheetLoad(t4, e3) {
              Tt2.attachLinkElement(t4, e3);
            }, keepIframeSrcFn: ht2 });
          } finally {
            s3 = z, z = [], r2 = s3;
          }
          if (!i3) return console.warn("Failed to snapshot the document");
          if (fr({ type: o.FullSnapshot, data: { node: i3, initialOffset: fe(window) } }, t3), Pe.forEach(((t4) => t4.unlock())), gr.onFullSnapshot(), r2.length) {
            var n3 = (function(t4, e3, r3) {
              var i4 = false, n4 = null, s4 = 0, a3 = null, o2 = () => null !== a3 || t4.length > s4, u2 = () => {
                var r4 = t4[s4];
                t4[s4] = null, s4 += 1, r4 && ue((() => {
                  a3 = e3.beginDeferredLinkInlining(r4, Cr.getId(r4));
                }));
              }, l3 = () => {
                if (a3) {
                  var t5 = a3, e4 = true;
                  ue((() => {
                    e4 = t5.advance(200);
                  })), e4 && (a3 = null);
                }
              }, h3 = (t5) => {
                if (n4 = null, !i4) {
                  var e4 = 0;
                  do {
                    try {
                      a3 || u2(), l3();
                    } catch (t6) {
                      null == a3 || a3.discard(), a3 = null, rt(1);
                    }
                    e4 += 1;
                  } while (!i4 && o2() && (t5 ? !t5.didTimeout && t5.timeRemaining() > 5 : 10 > e4));
                  i4 || (o2() ? n4 = Ar(h3) : r3());
                }
              };
              return n4 = Ar(h3), { cancel() {
                i4 = true, null == a3 || a3.discard(), a3 = null, null == n4 || n4.cancel(), n4 = null;
              }, flush() {
                if (!i4) {
                  i4 = true, null == n4 || n4.cancel(), n4 = null;
                  for (var e4 = 0, h4 = 0; o2() && 50 > e4; ) {
                    a3 || u2();
                    var d3 = a3;
                    if (d3) if (Math.floor(d3.remainingRules() / 200) + 1 > 50 - e4) d3.discard(), a3 = null, h4 += 1;
                    else {
                      try {
                        l3();
                      } catch (t5) {
                        null == a3 || a3.discard(), a3 = null, h4 += 1;
                      }
                      e4 += 1;
                    }
                  }
                  if (o2() || h4 > 0) {
                    for (var c3 = h4 + (null !== a3 ? 1 : 0), v3 = s4; t4.length > v3; v3++) null !== t4[v3] && (c3 += 1);
                    rt(c3), null == a3 || a3.discard(), a3 = null;
                  }
                  r3();
                }
              } };
            })(r2, Tt2, (() => {
              e2 === n3 && (e2 = void 0);
            }));
            e2 = n3;
          }
          K2 && xt2.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Tt2.adoptStyleSheets(document.adoptedStyleSheets, Cr.getId(document));
        } finally {
          Z();
        }
        var s3;
      }
    };
    try {
      var Lt2 = [];
      for (var Nt2 of (Lt2.push(ae("pagehide", (() => {
        try {
          null == e2 || e2.flush();
        } catch (t3) {
        }
        e2 = void 0;
      }), window)), ["visibilitychange", "freeze", "resume"])) Lt2.push(ae(Nt2, E, document));
      kt2 = (t3) => {
        var e3 = Mt2.get(t3);
        e3 && (e3.forEach(((t4) => {
          ue(t4);
          var e4 = Lt2.indexOf(t4);
          -1 !== e4 && Lt2.splice(e4, 1);
        })), Mt2.delete(t3));
      }, _t2 = () => {
        for (var t3 of Mt2) {
          var e3 = t3[0], r2 = Cr.getNode(e3);
          if (r2) try {
            r2.contentDocument && r2.contentDocument.defaultView || null == kt2 || kt2(e3);
          } catch (t4) {
            null == kt2 || kt2(e3);
          }
          else null == kt2 || kt2(e3);
        }
      };
      var Pt2 = (t3) => {
        var e3;
        return Ne(Ze)({ mutationCb: It2, mousemoveCb: (t4, e4) => fr({ type: o.IncrementalSnapshot, data: { source: e4, positions: t4 } }), mouseInteractionCb: (t4) => fr({ type: o.IncrementalSnapshot, data: r({ source: u.MouseInteraction }, t4) }), scrollCb: At2, viewportResizeCb: (t4) => fr({ type: o.IncrementalSnapshot, data: r({ source: u.ViewportResize }, t4) }), inputCb: (t4) => fr({ type: o.IncrementalSnapshot, data: r({ source: u.Input }, t4) }), mediaInteractionCb: (t4) => fr({ type: o.IncrementalSnapshot, data: r({ source: u.MediaInteraction }, t4) }), styleSheetRuleCb: (t4) => fr({ type: o.IncrementalSnapshot, data: r({ source: u.StyleSheetRule }, t4) }), styleDeclarationCb: (t4) => fr({ type: o.IncrementalSnapshot, data: r({ source: u.StyleDeclaration }, t4) }), canvasMutationCb: Rt2, fontCb: (t4) => fr({ type: o.IncrementalSnapshot, data: r({ source: u.Font }, t4) }), selectionCb(t4) {
          fr({ type: o.IncrementalSnapshot, data: r({ source: u.Selection }, t4) });
        }, customElementCb(t4) {
          fr({ type: o.IncrementalSnapshot, data: r({ source: u.CustomElement }, t4) });
        }, blockClass: h2, ignoreClass: f2, ignoreSelector: g2, maskTextClass: y2, maskTextSelector: w2, maskInputOptions: bt2, inlineStylesheet: _2, sampling: P2, recordDOM: G2, recordCanvas: Q2, canvasMaskingConfigured: Ft2, inlineImages: ot2, userTriggeredOnInput: it2, collectFonts: st2, doc: t3, maskInputFn: R2, maskTextFn: T2, maskAllElementAttributes: O2, maskAttributeFn: F2, keepIframeSrcFn: ht2, blockSelector: c2, slimDOMOptions: wt2, dataURLOptions: ft2, mirror: Cr, iframeManager: xt2, stylesheetManager: Tt2, shadowDomManager: Dt2, processedNodeManager: Ot2, canvasManager: gr, ignoreCSSAttributes: ct2, attributeFilter: vt2, plugins: (null == (e3 = null == ut2 ? void 0 : ut2.filter(((t4) => t4.observer))) ? void 0 : e3.map(((t4) => ({ observer: t4.observer, options: t4.options, callback: (e4) => fr({ type: o.Plugin, data: { plugin: t4.name, payload: e4 } }) })))) || [] }, D2);
      };
      xt2.addLoadListener(((t3) => {
        try {
          var e3 = Cr.getId(t3), r2 = Pt2(t3.contentDocument);
          if ("function" == typeof r2 && (Lt2.push(r2), -1 !== e3)) {
            var i3 = Mt2.get(e3);
            i3 || Mt2.set(e3, i3 = /* @__PURE__ */ new Set()), i3.add(r2);
          }
        } catch (t4) {
          console.warn(t4);
        }
      })), xt2.addPageHideListener(((t3) => {
        var e3 = Cr.getId(t3);
        null == kt2 || kt2(e3), ze(t3);
      }));
      var Bt2 = -1, $t2 = (t3) => fr({ type: o.Custom, data: { tag: "rrweb/fullscreen", payload: t3 } }), Wt2 = () => {
        var t3, e3, r2, i3, n3 = document, s3 = null !== (t3 = null !== (e3 = null !== (r2 = null !== (i3 = n3.fullscreenElement) && void 0 !== i3 ? i3 : n3.webkitFullscreenElement) && void 0 !== r2 ? r2 : n3.mozFullScreenElement) && void 0 !== e3 ? e3 : n3.msFullscreenElement) && void 0 !== t3 ? t3 : null, a3 = s3 ? Cr.getId(s3) : -1;
        a3 !== Bt2 && (-1 !== Bt2 && $t2({ id: Bt2, enter: false }), Bt2 = a3, -1 !== a3 && $t2({ id: a3, enter: true }));
      }, zt2 = () => {
        pr();
        var t3 = Pt2(document);
        "function" == typeof t3 && Lt2.push(t3), Lt2.push(ae("fullscreenchange", Wt2)), Lt2.push(ae("webkitfullscreenchange", Wt2)), Lt2.push(ae("mozfullscreenchange", Wt2)), Lt2.push(ae("MSFullscreenChange", Wt2)), Sr = true;
      };
      return ["interactive", "complete"].includes(document.readyState) ? zt2() : (Lt2.push(ae("DOMContentLoaded", (() => {
        fr({ type: o.DomContentLoaded, data: {} }), "DOMContentLoaded" === tt2 && zt2();
      }))), Lt2.push(ae("load", (() => {
        fr({ type: o.Load, data: {} }), "load" === tt2 && zt2();
      }), window))), () => {
        try {
          null == e2 || e2.flush();
        } catch (t3) {
        }
        e2 = void 0, Lt2.forEach(((t3) => ue(t3))), Ot2.destroy(), xt2.removeLoadListener(), xt2.destroy(), Mt2.clear(), Dt2.reset(), Cr.reset(), Sr = false, xe = void 0;
      };
    } catch (t3) {
      console.warn(t3);
    }
  }
  Rr.addCustomEvent = (t2, e2) => {
    if (!Sr) throw new Error("please add custom event after start recording");
    fr({ type: o.Custom, data: { tag: t2, payload: e2 } });
  }, Rr.freezePage = () => {
    Pe.forEach(((t2) => t2.freeze()));
  }, Rr.takeFullSnapshot = (t2) => {
    if (!Sr) throw new Error("please take full snapshot after start recording");
    pr(t2);
  }, Rr.mirror = Cr;
  var Tr = Object.defineProperty, xr = (t2, e2, r2) => ((t3, e3, r3) => e3 in t3 ? Tr(t3, e3, { enumerable: true, configurable: true, writable: true, value: r3 }) : t3[e3] = r3)(t2, "symbol" != typeof e2 ? e2 + "" : e2, r2);
  class Er {
    constructor(t2) {
      xr(this, "fileName"), xr(this, "functionName"), xr(this, "lineNumber"), xr(this, "columnNumber"), this.fileName = t2.fileName || "", this.functionName = t2.functionName || "", this.lineNumber = t2.lineNumber, this.columnNumber = t2.columnNumber;
    }
    toString() {
      var t2 = this.lineNumber || "", e2 = this.columnNumber || "";
      return this.functionName ? this.functionName + " (" + this.fileName + ":" + t2 + ":" + e2 + ")" : this.fileName + ":" + t2 + ":" + e2;
    }
  }
  var Or = /(^|@)\S+:\d+/, Fr = /^\s*at .*(\S+:\d+|\(native\))/m, Dr = /^(eval@)?(\[native code])?$/, Lr = { parse(t2) {
    return t2 ? void 0 !== t2.stacktrace || void 0 !== t2["opera#sourceloc"] ? this.parseOpera(t2) : t2.stack && t2.stack.match(Fr) ? this.parseV8OrIE(t2) : t2.stack ? this.parseFFOrSafari(t2) : [] : [];
  }, extractLocation(t2) {
    if (-1 === t2.indexOf(":")) return [t2];
    var e2 = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(t2.replace(/[()]/g, ""));
    if (!e2) throw new Error("Cannot parse given url: " + t2);
    return [e2[1], e2[2] || void 0, e2[3] || void 0];
  }, parseV8OrIE(t2) {
    return t2.stack.split("\n").filter((function(t3) {
      return !!t3.match(Fr);
    }), this).map((function(t3) {
      t3.indexOf("(eval ") > -1 && (t3 = t3.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
      var e2 = t3.replace(/^\s+/, "").replace(/\(eval code/g, "("), r2 = e2.match(/ (\((.+):(\d+):(\d+)\)$)/), i2 = (e2 = r2 ? e2.replace(r2[0], "") : e2).split(/\s+/).slice(1), n2 = this.extractLocation(r2 ? r2[1] : i2.pop()), s2 = i2.join(" ") || void 0, a2 = ["eval", "<anonymous>"].indexOf(n2[0]) > -1 ? void 0 : n2[0];
      return new Er({ functionName: s2, fileName: a2, lineNumber: n2[1], columnNumber: n2[2] });
    }), this);
  }, parseFFOrSafari(t2) {
    return t2.stack.split("\n").filter((function(t3) {
      return !t3.match(Dr);
    }), this).map((function(t3) {
      if (t3.indexOf(" > eval") > -1 && (t3 = t3.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === t3.indexOf("@") && -1 === t3.indexOf(":")) return new Er({ functionName: t3 });
      var e2 = /((.*".+"[^@]*)?[^@]*)(?:@)/, r2 = t3.match(e2), i2 = r2 && r2[1] ? r2[1] : void 0, n2 = this.extractLocation(t3.replace(e2, ""));
      return new Er({ functionName: i2, fileName: n2[0], lineNumber: n2[1], columnNumber: n2[2] });
    }), this);
  }, parseOpera(t2) {
    return !t2.stacktrace || t2.message.indexOf("\n") > -1 && t2.message.split("\n").length > t2.stacktrace.split("\n").length ? this.parseOpera9(t2) : t2.stack ? this.parseOpera11(t2) : this.parseOpera10(t2);
  }, parseOpera9(t2) {
    for (var e2 = /Line (\d+).*script (?:in )?(\S+)/i, r2 = t2.message.split("\n"), i2 = [], n2 = 2, s2 = r2.length; s2 > n2; n2 += 2) {
      var a2 = e2.exec(r2[n2]);
      a2 && i2.push(new Er({ fileName: a2[2], lineNumber: parseFloat(a2[1]) }));
    }
    return i2;
  }, parseOpera10(t2) {
    for (var e2 = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i, r2 = t2.stacktrace.split("\n"), i2 = [], n2 = 0, s2 = r2.length; s2 > n2; n2 += 2) {
      var a2 = e2.exec(r2[n2]);
      a2 && i2.push(new Er({ functionName: a2[3] || void 0, fileName: a2[2], lineNumber: parseFloat(a2[1]) }));
    }
    return i2;
  }, parseOpera11(t2) {
    return t2.stack.split("\n").filter((function(t3) {
      return !!t3.match(Or) && !t3.match(/^Error created at/);
    }), this).map((function(t3) {
      var e2 = t3.split("@"), r2 = this.extractLocation(e2.pop()), i2 = (e2.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0;
      return new Er({ functionName: i2, fileName: r2[0], lineNumber: r2[1], columnNumber: r2[2] });
    }), this);
  } };
  function Nr(t2) {
    if (!t2 || !t2.outerHTML) return "";
    for (var e2 = ""; t2.parentElement; ) {
      var r2 = t2.localName;
      if (!r2) break;
      r2 = r2.toLowerCase();
      var i2 = t2.parentElement, n2 = [];
      if (i2.children && i2.children.length > 0) for (var s2 = 0; i2.children.length > s2; s2++) {
        var a2 = i2.children[s2];
        a2.localName && a2.localName.toLowerCase && a2.localName.toLowerCase() === r2 && n2.push(a2);
      }
      n2.length > 1 && (r2 += ":eq(" + n2.indexOf(t2) + ")"), e2 = r2 + (e2 ? ">" + e2 : ""), t2 = i2;
    }
    return e2;
  }
  function Pr(t2) {
    return Array.isArray(t2);
  }
  function Br(t2) {
    return "object" == typeof t2 && null !== t2 && !Pr(t2);
  }
  function $r(t2, e2) {
    if (0 === e2) return true;
    var r2 = Object.keys(t2);
    for (var i2 of r2) if (Br(t2[i2]) && $r(t2[i2], e2 - 1)) return true;
    return false;
  }
  function Wr(t2, e2) {
    var r2 = { numOfKeysLimit: 50, depthOfLimit: 4 };
    Object.assign(r2, e2);
    var i2 = [], n2 = [];
    return JSON.stringify(t2, (function(t3, e3) {
      if (i2.length > 0) {
        var s2 = i2.indexOf(this);
        ~s2 ? i2.splice(s2 + 1) : i2.push(this), ~s2 ? n2.splice(s2, 1 / 0, t3) : n2.push(t3), ~i2.indexOf(e3) && (e3 = i2[0] === e3 ? "[Circular ~]" : "[Circular ~." + n2.slice(0, i2.indexOf(e3)).join(".") + "]");
      } else i2.push(e3);
      if (null === e3) return e3;
      if (void 0 === e3) return "undefined";
      if (Br(a2 = e3) && Object.keys(a2).length > r2.numOfKeysLimit || "function" == typeof a2 || Br(a2) && $r(a2, r2.depthOfLimit)) return (function(t4) {
        var e4 = t4.toString();
        return r2.stringLengthLimit && e4.length > r2.stringLengthLimit && (e4 = e4.slice(0, r2.stringLengthLimit) + "..."), e4;
      })(e3);
      var a2;
      if ("bigint" == typeof e3) return e3.toString() + "n";
      if (e3 instanceof Event) {
        var o2 = {};
        for (var u2 in e3) {
          var l2 = e3[u2];
          o2[u2] = Pr(l2) ? Nr(l2.length ? l2[0] : null) : l2;
        }
        return o2;
      }
      return e3 instanceof Node ? e3 instanceof HTMLElement ? e3 ? e3.outerHTML : "" : e3.nodeName : e3 instanceof Error ? e3.stack ? e3.stack + "\nEnd of stack for Error object" : e3.name + ": " + e3.message : e3;
    }));
  }
  var zr = { level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"], lengthThreshold: 1e3, logger: "console" };
  function jr(t2, e2, r2) {
    var i2, n2 = r2 ? Object.assign({}, zr, r2) : zr, s2 = n2.logger;
    if (!s2) return () => {
    };
    i2 = "string" == typeof s2 ? e2[s2] : s2;
    var a2 = 0, o2 = false, u2 = [];
    if (n2.level.includes("error")) {
      var l2 = (e3) => {
        var r3 = e3.message, i3 = Lr.parse(e3.error).map(((t3) => t3.toString())), s3 = [Wr(r3, n2.stringifyOptions)];
        t2({ level: "error", trace: i3, payload: s3 });
      };
      e2.addEventListener("error", l2), u2.push((() => {
        e2.removeEventListener("error", l2);
      }));
      var h2 = (e3) => {
        var r3, i3;
        e3.reason instanceof Error ? i3 = [Wr("Uncaught (in promise) " + (r3 = e3.reason).name + ": " + r3.message, n2.stringifyOptions)] : (r3 = new Error(), i3 = [Wr("Uncaught (in promise)", n2.stringifyOptions), Wr(e3.reason, n2.stringifyOptions)]);
        var s3 = Lr.parse(r3).map(((t3) => t3.toString()));
        t2({ level: "error", trace: s3, payload: i3 });
      };
      e2.addEventListener("unhandledrejection", h2), u2.push((() => {
        e2.removeEventListener("unhandledrejection", h2);
      }));
    }
    for (var d2 of n2.level) u2.push(c2(i2, d2));
    return () => {
      u2.forEach(((t3) => t3()));
    };
    function c2(e3, r3) {
      var i3 = this;
      return e3[r3] ? (function(e4, s3, u3) {
        try {
          if (!(s3 in e4)) return () => {
          };
          var l3 = e4[s3], h3 = { next: l3 }, d3 = /* @__PURE__ */ ((e5) => function() {
            for (var s4 = arguments.length, u4 = new Array(s4), l4 = 0; s4 > l4; l4++) u4[l4] = arguments[l4];
            if (e5.apply(i3, u4), !("assert" === r3 && u4[0] || o2)) {
              o2 = true;
              try {
                var h4 = Lr.parse(new Error()).map(((t3) => t3.toString())).splice(1), d4 = ("assert" === r3 ? u4.slice(1) : u4).map(((t3) => Wr(t3, n2.stringifyOptions)));
                a2++, n2.lengthThreshold > a2 ? t2({ level: r3, trace: h4, payload: d4 }) : a2 === n2.lengthThreshold && t2({ level: "warn", trace: [], payload: [Wr("The number of log records reached the threshold.")] });
              } catch (t3) {
                e5("rrweb logger error:", t3, ...u4);
              } finally {
                o2 = false;
              }
            }
          })((function() {
            for (var t3 = arguments.length, e5 = new Array(t3), r4 = 0; t3 > r4; r4++) e5[r4] = arguments[r4];
            return h3.next.apply(this, e5);
          }));
          return "function" == typeof d3 && (d3.prototype = d3.prototype || {}, Object.defineProperties(d3, { __rrweb_original__: { enumerable: false, value: l3 }, __rrweb_layer__: { enumerable: false, value: h3 } })), e4[s3] = d3, () => {
            if (e4[s3] !== d3) for (var t3 = (t4) => {
              var e5;
              return "function" == typeof t4 ? null !== (e5 = t4.__rrweb_layer__) && void 0 !== e5 ? e5 : t4.__posthog_layer__ : void 0;
            }, r4 = e4[s3], i4 = t3(r4); i4; ) {
              if (i4.next === d3) return void (i4.next = h3.next);
              i4 = t3(r4 = i4.next);
            }
            else e4[s3] = h3.next;
          };
        } catch (t3) {
          return () => {
          };
        }
      })(e3, r3) : () => {
      };
    }
  }
  var Ur = "undefined" != typeof window ? window : void 0, Hr = "undefined" != typeof globalThis ? globalThis : Ur, qr = null == Hr ? void 0 : Hr.document, Gr = null == Hr ? void 0 : Hr.location;
  null != Hr && Hr.XMLHttpRequest && new Hr.XMLHttpRequest();
  var Vr = "undefined" != typeof globalThis ? globalThis : Ur;
  Vr && "undefined" == typeof self && (Vr.self = Vr), Vr && "undefined" == typeof File && (Vr.File = function() {
  });
  var Zr = null != Ur ? Ur : {}, Jr = function(t2) {
    return t2.trim();
  }, Qr = Object.prototype, Xr = Qr.hasOwnProperty, Kr = Qr.toString, Yr = Array.isArray || function(t2) {
    return "[object Array]" === Kr.call(t2);
  }, ti = (t2) => "function" == typeof t2, ei = (t2) => t2 === Object(t2) && !Yr(t2), ri = (t2) => void 0 === t2, ii = (t2) => "[object String]" == Kr.call(t2), ni = (t2) => null === t2, si = (t2) => ri(t2) || ni(t2), ai = (t2) => "[object Number]" == Kr.call(t2) && t2 == t2, oi = (t2) => "[object Boolean]" === Kr.call(t2), ui = (t2) => t2 instanceof FormData;
  function li(t2, e2, r2, i2, n2) {
    return e2 > r2 && (i2.warn("min cannot be greater than max."), e2 = r2), ai(t2) ? t2 > r2 ? (i2.warn(" cannot be  greater than max: " + r2 + ". Using max value instead."), r2) : e2 > t2 ? (i2.warn(" cannot be less than min: " + e2 + ". Using min value instead."), e2) : t2 : (i2.warn(" must be a number. using max or fallback. max: " + r2 + ", fallback: " + n2), li(n2 || r2, e2, r2, i2));
  }
  class hi {
    constructor(t2) {
      this.C = {}, this.I = t2.I, this.R = li(t2.bucketSize, 0, 100, t2.A), this.O = li(t2.refillRate, 0, this.R, t2.A), this.N = li(t2.refillInterval, 0, 864e5, t2.A);
    }
    F(t2, e2) {
      var r2 = Math.floor((e2 - t2.lastAccess) / this.N);
      r2 > 0 && (t2.tokens = Math.min(t2.tokens + r2 * this.O, this.R), t2.lastAccess = t2.lastAccess + r2 * this.N);
    }
    consumeRateLimit(t2) {
      var e2, r2 = Date.now(), i2 = String(t2), n2 = this.C[i2];
      return n2 ? this.F(n2, r2) : this.C[i2] = n2 = { tokens: this.R, lastAccess: r2 }, 0 === n2.tokens || (n2.tokens--, 0 === n2.tokens && (null == (e2 = this.I) || e2.call(this, t2)), 0 === n2.tokens);
    }
    stop() {
      this.C = {};
    }
  }
  function di(t2) {
    return t2 ? t2.split("#")[0] : t2;
  }
  var ci, vi = "NativeGzipValidationError", fi = (t2) => {
    throw (function(t3, e2) {
      var r2 = new Error(e2);
      try {
        Object.defineProperty(r2, "name", { value: t3, writable: true, enumerable: true, configurable: true });
      } catch (t4) {
      }
      return r2;
    })(vi, "Native gzip produced invalid output: " + t2);
  }, pi = (function() {
    var t2 = e((function* (t3, e2) {
      18 > t3.size && fi("too-short");
      var r2, i2 = new Uint8Array(yield t3.slice(0, 10).arrayBuffer());
      (2 > (r2 = i2).length || 31 !== r2[0] || 139 !== r2[1] || 8 !== i2[2]) && fi("invalid-header");
      var n2 = new DataView(yield t3.slice(t3.size - 8).arrayBuffer());
      n2.getUint32(0, true) !== ((t4) => {
        for (var e3 = (() => {
          if (ci) return ci;
          ci = [];
          for (var t5 = 0; 256 > t5; t5++) {
            for (var e4 = t5, r4 = 0; 8 > r4; r4++) e4 = 1 & e4 ? 3988292384 ^ e4 >>> 1 : e4 >>> 1;
            ci[t5] = e4 >>> 0;
          }
          return ci;
        })(), r3 = 4294967295, i3 = 0; t4.length > i3; i3++) r3 = e3[255 & (r3 ^ t4[i3])] ^ r3 >>> 8;
        return (4294967295 ^ r3) >>> 0;
      })(e2) && fi("invalid-crc");
      var s2 = e2.length >>> 0;
      n2.getUint32(4, true) !== s2 && fi("invalid-size");
    }));
    return function(e2, r2) {
      return t2.apply(this, arguments);
    };
  })();
  function gi() {
    return gi = e((function* (t2, r2, i2) {
      void 0 === r2 && (r2 = true);
      try {
        var n2 = new TextEncoder().encode(t2), s2 = new globalThis.CompressionStream("gzip"), a2 = s2.writable.getWriter(), o2 = a2.write(n2).then((() => a2.close())).catch((function() {
          var t3 = e((function* (t4) {
            try {
              yield a2.abort(t4);
            } catch (t5) {
            }
            throw t4;
          }));
          return function(e2) {
            return t3.apply(this, arguments);
          };
        })()), u2 = new Response(s2.readable).blob(), l2 = (yield Promise.all([u2, o2]))[0];
        return yield pi(l2, n2), l2;
      } catch (t3) {
        if (null != i2 && i2.rethrow) throw t3;
        return r2 && console.error("Failed to gzip compress data", t3), null;
      }
    })), gi.apply(this, arguments);
  }
  var mi = (t2) => "undefined" != typeof Document && t2 instanceof Document, yi = { DEBUG: false, LIB_VERSION: "0.7.1", LIB_NAME: "browser-common" }, bi = function(t2, e2) {
    var r2 = (void 0 === e2 ? {} : e2).debugEnabled, i2 = { q(e3) {
      if (Ur && (yi.DEBUG || Ur.POSTHOG_DEBUG || r2) && !ri(Ur.console) && Ur.console) {
        for (var i3 = ("__rrweb_original__" in Ur.console[e3]) ? Ur.console[e3].__rrweb_original__ : Ur.console[e3], n2 = arguments.length, s2 = new Array(n2 > 1 ? n2 - 1 : 0), a2 = 1; n2 > a2; a2++) s2[a2 - 1] = arguments[a2];
        i3(t2, ...s2);
      }
    }, debug() {
      for (var t3 = arguments.length, e3 = new Array(t3), r3 = 0; t3 > r3; r3++) e3[r3] = arguments[r3];
      i2.q("debug", ...e3);
    }, info() {
      for (var t3 = arguments.length, e3 = new Array(t3), r3 = 0; t3 > r3; r3++) e3[r3] = arguments[r3];
      i2.q("log", ...e3);
    }, warn() {
      for (var t3 = arguments.length, e3 = new Array(t3), r3 = 0; t3 > r3; r3++) e3[r3] = arguments[r3];
      i2.q("warn", ...e3);
    }, error() {
      for (var t3 = arguments.length, e3 = new Array(t3), r3 = 0; t3 > r3; r3++) e3[r3] = arguments[r3];
      i2.q("error", ...e3);
    }, critical() {
      for (var e3 = arguments.length, r3 = new Array(e3), i3 = 0; e3 > i3; i3++) r3[i3] = arguments[i3];
      console.error(t2, ...r3);
    }, uninitializedWarning(t3) {
      i2.error("You must initialize PostHog before calling " + t3);
    }, createLogger: (e3, r3) => bi(t2 + " " + e3, r3) };
    return i2;
  }, wi = bi("[PostHog.js]"), ki = wi.createLogger;
  function _i(t2, e2) {
    if (!si(t2)) if (Yr(t2)) t2.forEach(e2);
    else if (ui(t2)) t2.forEach(((t3, r3) => e2(t3, r3)));
    else for (var r2 in t2) Xr.call(t2, r2) && e2(t2[r2], r2);
  }
  function Si(t2, e2, r2, i2) {
    var n2 = {}, s2 = n2.capture, a2 = n2.passive;
    null == t2 || t2.addEventListener(e2, r2, { capture: void 0 !== s2 && s2, passive: void 0 === a2 || a2 });
  }
  var Mi = ["localhost", "127.0.0.1"], Ci = (t2) => {
    var e2 = null == qr ? void 0 : qr.createElement("a");
    return ri(e2) ? null : (e2.href = t2, e2);
  }, Ii = function(t2, e2) {
    var r2, i2;
    void 0 === e2 && (e2 = "&");
    var n2 = [];
    return _i(t2, (function(t3, e3) {
      ri(t3) || ri(e3) || "undefined" === e3 || (r2 = encodeURIComponent(((t4) => t4 instanceof File)(t3) ? t3.name : t3.toString()), i2 = encodeURIComponent(e3), n2[n2.length] = i2 + "=" + r2);
    })), n2.join(e2);
  }, Ai = () => {
  }, Ri = (t2) => {
    var e2;
    if (ti(t2)) return null !== (e2 = t2.__posthog_layer__) && void 0 !== e2 ? e2 : t2.__rrweb_layer__;
  };
  function Ti(t2, e2, r2) {
    try {
      if (!(e2 in t2)) return Ai;
      var i2 = { next: t2[e2] }, n2 = r2((function() {
        for (var t3 = arguments.length, e3 = new Array(t3), r3 = 0; t3 > r3; r3++) e3[r3] = arguments[r3];
        return i2.next.apply(this, e3);
      }));
      return ti(n2) && (n2.prototype = n2.prototype || {}, Object.defineProperties(n2, { __posthog_wrapped__: { enumerable: false, value: true }, __posthog_layer__: { enumerable: false, value: i2 } })), t2[e2] = n2, () => {
        if (t2[e2] !== n2) for (var r3 = t2[e2], s2 = Ri(r3); s2; ) {
          if (s2.next === n2) return void (s2.next = i2.next);
          s2 = Ri(r3 = s2.next);
        }
        else t2[e2] = i2.next;
      };
    } catch (t3) {
      return Ai;
    }
  }
  function xi(t2, e2) {
    var r2, i2 = (function(t3) {
      try {
        return "string" == typeof t3 ? new URL(t3).hostname : "url" in t3 ? new URL(t3.url).hostname : t3.hostname;
      } catch (t4) {
        return null;
      }
    })(t2), n2 = { hostname: i2, isHostDenied: false };
    if (null == (r2 = e2.payloadHostDenyList) || !r2.length || null == i2 || !i2.trim().length) return n2;
    for (var s2 of e2.payloadHostDenyList) if (i2.endsWith(s2)) return { hostname: i2, isHostDenied: true };
    return n2;
  }
  function Ei(t2) {
    var e2, r2 = null == Ur || null == (e2 = Ur.location) ? void 0 : e2.href;
    return ri(r2) ? void 0 : (function(t3, e3) {
      var r3, i2 = null == t3 || null == (r3 = t3.config) ? void 0 : r3.get_current_url;
      if (!ti(i2)) return e3;
      try {
        var n2 = i2(e3);
        return ii(n2) && n2 ? n2 : e3;
      } catch (t4) {
        return wi.error("Error in get_current_url, falling back to window.location.href", t4), e3;
      }
    })(t2, r2);
  }
  var Oi = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"), Fi = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g, Di = [16, 15, 14, 13], Li = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"), Ni = /[0-9A-Za-z_]/;
  function Pi(t2) {
    for (var e2 = 0, r2 = false, i2 = t2.length - 1; i2 >= 0; i2--) {
      var n2 = t2.charCodeAt(i2) - 48;
      r2 && (n2 *= 2) > 9 && (n2 -= 9), e2 += n2, r2 = !r2;
    }
    return e2 % 10 == 0;
  }
  var Bi = "[SessionRecording]", $i = "redacted", Wi = 1e6;
  function zi(t2) {
    var e2;
    return Math.min(Wi, null !== (e2 = t2.payloadSizeLimitBytes) && void 0 !== e2 ? e2 : Wi);
  }
  var ji = { initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"], maskRequestFn: (t2) => t2, recordHeaders: false, recordBody: false, recordInitialRequests: false, recordPerformance: false, performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"], payloadSizeLimitBytes: Wi, payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"], streamNetworkBody: false }, Ui = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"], Hi = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"], qi = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"], Gi = (t2) => {
    si(t2) || _i(Object.keys(t2), ((e2) => {
      ((t3) => {
        var e3 = t3.toLowerCase();
        return Ui.includes(e3) || qi.some(((t4) => e3.includes(t4)));
      })(e2) && (t2[e2] = $i);
    }));
  }, Vi = ["/s/", "/e/", "/i/"];
  function Zi(t2, e2, r2, i2) {
    if (si(t2)) return t2;
    var n2 = (null == e2 ? void 0 : e2["content-length"]) || (function(t3) {
      return new Blob([t3]).size;
    })(t2);
    return ii(n2) && (n2 = parseInt(n2)), n2 > r2 ? Bi + " " + i2 + " body too large to record (" + n2 + " bytes)" : t2;
  }
  function Ji(t2, e2) {
    if (si(t2)) return t2;
    var r2 = t2;
    return (function(t3, e3) {
      if (si(t3)) return false;
      if (ii(t3)) {
        if ((function(t4) {
          var e4;
          for (Fi.lastIndex = 0; e4 = Fi.exec(t4); ) {
            var r4 = e4[2];
            if (r4) for (var i2 = r4.replace(/[- ]/g, ""), n2 = 0; i2.length > n2; n2++) for (var s2 of Di) {
              var a2 = n2 + s2;
              if (i2.length >= a2) {
                var o2 = i2.slice(n2, a2);
                if (Oi.test(o2) && Pi(o2)) return true;
              }
            }
          }
          return false;
        })(t3 = Jr(t3))) return false;
        var r3 = (function(t4) {
          var e4;
          for (Li.lastIndex = 0; e4 = Li.exec(t4); ) {
            var r4 = e4[1], i2 = e4[3];
            if (!(r4 && i2 && Ni.test(r4) && Ni.test(i2))) return true;
          }
          return false;
        })(t3);
        if (r3) return false;
      }
      return true;
    })(r2) || (r2 = Bi + " " + e2 + " body " + $i), _i(Hi, ((t3) => {
      var i2, n2;
      null != (i2 = r2) && i2.length && -1 !== (null == (n2 = r2) ? void 0 : n2.indexOf(t3)) && (r2 = Bi + " " + e2 + " body " + $i + " as might contain: " + t3);
    })), r2;
  }
  var Qi = /* @__PURE__ */ new WeakSet(), Xi = ki("[Recorder]"), Ki = (t2) => "navigation" === t2.entryType, Yi = (t2) => "resource" === t2.entryType;
  function tn(t2, e2) {
    return !!e2 && (oi(e2) || e2[t2]);
  }
  function en(t2) {
    if ("undefined" == typeof Request) return false;
    if (t2 instanceof Request) return true;
    try {
      return "[object Request]" === {}.toString.call(t2);
    } catch (t3) {
      return false;
    }
  }
  var rn = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];
  function nn(t2) {
    var e2 = t2.type, r2 = t2.recordBody, i2 = t2.headers;
    function n2(t3) {
      var e3 = Object.keys(i2).find(((t4) => "content-type" === t4.toLowerCase())), r3 = e3 && i2[e3];
      return t3.some(((t4) => null == r3 ? void 0 : r3.toLowerCase().includes(t4)));
    }
    if (!r2) return false;
    if ((function t3(e3) {
      try {
        return "string" == typeof e3 ? e3.startsWith("blob:") : e3 instanceof URL ? "blob:" === e3.protocol : !!en(e3) && t3(e3.url);
      } catch (t4) {
        return false;
      }
    })(t2.url)) return false;
    if (n2(rn)) return false;
    if (oi(r2)) return true;
    if (Yr(r2)) return n2(r2);
    var s2 = r2[e2];
    return oi(s2) ? s2 : n2(s2);
  }
  function sn(t2, e2, r2, i2, n2, s2) {
    return an.apply(this, arguments);
  }
  function an() {
    return an = e((function* (t2, e2, r2, i2, n2, s2) {
      if (void 0 === s2 && (s2 = 0), s2 > 10) return Xi.warn("Failed to get performance entry for request", { url: r2, initiatorType: e2 }), null;
      var a2 = (function(t3, r3) {
        for (var s3 = t3.length - 1; s3 >= 0; s3 -= 1) if (Yi(a3 = t3[s3]) && a3.initiatorType === e2 && (ri(i2) || a3.startTime >= i2) && (ri(n2) || n2 >= a3.startTime)) return t3[s3];
        var a3;
      })(t2.performance.getEntriesByName(r2));
      return a2 || (yield new Promise(((t3) => setTimeout(t3, 50 * s2))), sn(t2, e2, r2, i2, n2, s2 + 1));
    })), an.apply(this, arguments);
  }
  function on(t2) {
    var e2 = t2.body, r2 = t2.options, i2 = t2.url;
    if (si(e2)) return null;
    var n2 = xi(i2, r2);
    if (n2.isHostDenied) return n2.hostname + " is in deny list";
    if (ii(e2)) return e2;
    if (mi(e2)) return e2.textContent;
    if (ui(e2)) return Ii(e2);
    if (ei(e2)) try {
      return JSON.stringify(e2);
    } catch (t3) {
      return "[SessionReplay] Failed to stringify response object";
    }
    return "[SessionReplay] Cannot read body of type " + toString.call(e2);
  }
  var un = (t2) => !ni(t2) && ("navigation" === t2.entryType || "resource" === t2.entryType);
  function ln(t2) {
    var e2 = t2.entry, i2 = t2.method, n2 = t2.status, s2 = t2.networkRequest, a2 = t2.isInitial, o2 = t2.start, u2 = t2.end, l2 = t2.url, h2 = t2.initiatorType;
    o2 = e2 ? e2.startTime : o2, u2 = e2 ? e2.responseEnd : u2;
    var d2 = Math.floor(Date.now() - performance.now()), c2 = Math.floor(d2 + (o2 || 0)), v2 = [r({}, e2 ? e2.toJSON() : { name: l2 }, { startTime: ri(o2) ? void 0 : Math.round(o2), endTime: ri(u2) ? void 0 : Math.round(u2), timeOrigin: d2, timestamp: c2, method: i2, initiatorType: h2 || (e2 ? e2.initiatorType : void 0), status: n2, requestHeaders: s2.requestHeaders, requestBody: s2.requestBody, responseHeaders: s2.responseHeaders, responseBody: s2.responseBody, isInitial: a2 })];
    if (un(e2)) for (var f2 of e2.serverTiming || []) v2.push({ timeOrigin: d2, timestamp: c2, startTime: Math.round(e2.startTime), name: f2.name, duration: f2.duration, entryType: "serverTiming" });
    return v2;
  }
  var hn = ["video/", "audio/"];
  function dn(t2) {
    return ei(t2) && ti(t2.getReader) && ti(t2.tee);
  }
  var cn = 500, vn = "[SessionReplay] Timeout while trying to read body", fn = "[SessionReplay] Failed to read body";
  function pn(t2) {
    return fn + ": " + t2;
  }
  function gn(t2) {
    return "[SessionReplay] Body too large to record (> " + t2 + " bytes)";
  }
  function mn(t2, e2) {
    if (!e2.streamNetworkBody) return (function(t3) {
      return new Promise(((e3) => {
        var r3 = setTimeout((() => e3(vn)), cn);
        try {
          t3.clone().text().then(((t4) => e3(t4)), ((t4) => e3(pn(t4)))).finally((() => clearTimeout(r3)));
        } catch (t4) {
          clearTimeout(r3), e3(fn);
        }
      }));
    })(t2);
    var r2 = zi(e2);
    return (function(t3, e3) {
      try {
        var r3, i2 = null == (r3 = t3.headers) || null == r3.get ? void 0 : r3.get("content-length");
        if (!i2) return false;
        var n2 = parseInt(i2, 10);
        return Number.isFinite(n2) && n2 > e3;
      } catch (t4) {
        return false;
      }
    })(t2, r2) ? Promise.resolve(gn(r2)) : (function(t3, e3) {
      return new Promise(((r3) => {
        var i2, n2 = false;
        function s2() {
          try {
            var t4;
            null == (t4 = i2) || t4.cancel().catch((() => {
            }));
          } catch (t5) {
          }
        }
        function a2(t4) {
          n2 || (n2 = true, clearTimeout(u2), s2(), r3(t4));
        }
        var o2, u2 = setTimeout((() => a2(vn)), cn);
        try {
          o2 = t3.clone();
        } catch (t4) {
          return void a2(fn);
        }
        var l2 = o2.body;
        if (dn(l2) && "undefined" != typeof TextDecoder) {
          try {
            i2 = l2.getReader();
          } catch (t4) {
            return void a2(fn);
          }
          var h2 = [], d2 = 0;
          !(function t4() {
            i2.read().then(((r4) => {
              var i3 = r4.done, o3 = r4.value;
              if (n2) s2();
              else if (i3) a2(new TextDecoder().decode((function(t5, e4) {
                var r5 = new Uint8Array(e4), i4 = 0;
                for (var n3 of t5) r5.set(n3, i4), i4 += n3.byteLength;
                return r5;
              })(h2, d2)));
              else {
                if (o3) {
                  if (d2 + o3.byteLength > e3) return void a2(gn(e3));
                  d2 += o3.byteLength, h2.push(o3);
                }
                t4();
              }
            }), ((t5) => a2(pn(t5))));
          })();
        } else try {
          o2.text().then(((t4) => a2(t4)), ((t4) => a2(pn(t4))));
        } catch (t4) {
          a2(fn);
        }
      }));
    })(t2, r2);
  }
  function yn() {
    return (yn = e((function* (t2) {
      var e2 = t2.r, r2 = t2.options, i2 = xi(t2.url, r2);
      return i2.isHostDenied ? Promise.resolve(i2.hostname + " is in deny list") : mn(e2, r2);
    }))).apply(this, arguments);
  }
  function bn() {
    return (bn = e((function* (t2) {
      var e2 = t2.r, r2 = t2.options, i2 = (function(t3) {
        var e3, r3 = t3.r, i3 = t3.options, n2 = t3.url;
        if ("chunked" === r3.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
        var s2 = null == (e3 = r3.headers.get("Content-Type")) ? void 0 : e3.toLowerCase(), a2 = hn.some(((t4) => null == s2 ? void 0 : s2.startsWith(t4)));
        if (s2 && a2) return "Content-Type " + s2 + " is not supported";
        var o2 = xi(n2, i3);
        return o2.isHostDenied ? o2.hostname + " is in deny list" : null;
      })({ r: e2, options: r2, url: t2.url });
      return ni(i2) ? mn(e2, r2) : Promise.resolve(i2);
    }))).apply(this, arguments);
  }
  var wn = null;
  function kn(t2, i2, n2) {
    if (!("performance" in i2)) return () => {
    };
    if (wn) return Xi.warn("Network observer already initialised, doing nothing"), () => {
    };
    var s2 = n2 ? Object.assign({}, ji, n2) : ji, a2 = (e2) => {
      var i3 = [], n3 = false;
      e2.requests.forEach(((t3) => {
        var e3 = "serverTiming" === t3.entryType;
        if (!e3 || !n3) {
          var r2 = s2.maskRequestFn(t3);
          e3 || (n3 = !r2 || ((t4) => !!t4 && Qi.has(t4))(r2)), r2 && i3.push(r2);
        }
      })), i3.length > 0 && t2(r({}, e2, { requests: i3 }));
    }, o2 = (function(t3, e2, r2) {
      if (r2.recordInitialRequests) {
        var i3 = e2.performance.getEntries().filter(((t4) => Ki(t4) || Yi(t4) && r2.initiatorTypes.includes(t4.initiatorType)));
        t3({ requests: i3.flatMap(((t4) => ln({ entry: t4, method: void 0, status: void 0, networkRequest: {}, isInitial: true }))), isInitial: true });
      }
      var n3 = new e2.PerformanceObserver(((e3) => {
        var i4 = e3.getEntries().filter(((t4) => Ki(t4) || Yi(t4) && r2.initiatorTypes.includes(t4.initiatorType) && ((t5) => !r2.recordBody && !r2.recordHeaders || "xmlhttprequest" !== t5.initiatorType && "fetch" !== t5.initiatorType)(t4)));
        t3({ requests: i4.flatMap(((t4) => ln({ entry: t4, method: void 0, status: void 0, networkRequest: {} }))) });
      })), s3 = PerformanceObserver.supportedEntryTypes.filter(((t4) => r2.performanceEntryTypeToObserve.includes(t4)));
      return n3.observe({ entryTypes: s3 }), () => {
        n3.disconnect();
      };
    })(a2, i2, s2), u2 = () => {
    }, l2 = () => {
    };
    return (s2.recordHeaders || s2.recordBody) && (u2 = (function(t3, e2, r2) {
      if (!r2.initiatorTypes.includes("xmlhttprequest")) return () => {
      };
      var i3 = tn("request", r2.recordHeaders), n3 = tn("response", r2.recordHeaders), s3 = Ti(e2.XMLHttpRequest.prototype, "open", ((s4) => function(a3, o3, u3, l3, h2) {
        void 0 === u3 && (u3 = true);
        var d2 = this;
        try {
          var c2, v2, f2 = new Request(o3), p2 = {}, g2 = {}, m2 = d2.setRequestHeader.bind(d2);
          d2.setRequestHeader = (t4, e3) => (g2[t4] = e3, m2(t4, e3)), i3 && (p2.requestHeaders = g2);
          var y2 = d2.send.bind(d2);
          d2.send = (t4) => (nn({ type: "request", headers: g2, url: o3, recordBody: r2.recordBody }) && (p2.requestBody = on({ body: t4, options: r2, url: o3 })), c2 = e2.performance.now(), y2(t4));
          var b2 = () => {
            d2.removeEventListener("readystatechange", w2), d2.removeEventListener("error", b2), d2.removeEventListener("abort", b2), d2.removeEventListener("timeout", b2);
          }, w2 = () => {
            if (d2.readyState === d2.DONE) {
              b2(), v2 = e2.performance.now();
              var i4 = {};
              d2.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach(((t4) => {
                var e3 = t4.split(": "), r3 = e3.shift(), n4 = e3.join(": ");
                r3 && (i4[r3] = n4);
              })), n3 && (p2.responseHeaders = i4), nn({ type: "response", headers: i4, url: o3, recordBody: r2.recordBody }) && (p2.responseBody = on({ body: d2.response, options: r2, url: o3 })), sn(e2, "xmlhttprequest", f2.url, c2, v2).then(((e3) => {
                var r3 = ln({ entry: e3, method: a3, status: null == d2 ? void 0 : d2.status, networkRequest: p2, start: c2, end: v2, url: o3.toString(), initiatorType: "xmlhttprequest" });
                t3({ requests: r3 });
              })).catch((() => {
              }));
            }
          };
          d2.addEventListener("readystatechange", w2), d2.addEventListener("error", b2), d2.addEventListener("abort", b2), d2.addEventListener("timeout", b2);
        } catch (t4) {
          Xi.error("Failed to instrument XHR for network capture", t4);
        }
        s4.call(d2, a3, o3.toString(), u3, l3, h2);
      }));
      return () => {
        s3();
      };
    })(a2, i2, s2), l2 = (function(t3, r2, i3) {
      if (!i3.initiatorTypes.includes("fetch")) return () => {
      };
      var n3 = tn("request", i3.recordHeaders), s3 = tn("response", i3.recordHeaders), a3 = Ti(r2, "fetch", ((a4) => (function() {
        var o3 = e((function* (e2, o4) {
          var u3, l3;
          try {
            u3 = new Request(e2, o4);
          } catch (t4) {
            return Xi.error("Failed to instrument fetch for network capture", t4), a4(e2, o4);
          }
          var h2, d2, c2 = {};
          try {
            try {
              var v2 = {};
              u3.headers.forEach(((t4, e3) => {
                v2[e3] = t4;
              })), n3 && (c2.requestHeaders = v2), !dn(null == o4 ? void 0 : o4.body) && nn({ type: "request", headers: v2, url: e2, recordBody: i3.recordBody }) && (c2.requestBody = yield (function(t4) {
                return yn.apply(this, arguments);
              })({ r: u3, options: i3, url: e2 }));
            } catch (t4) {
              Xi.error("Failed to record fetch request for network capture", t4);
            }
            h2 = r2.performance.now(), l3 = en(e2) ? yield a4(u3) : yield a4(e2, o4), d2 = r2.performance.now();
            var f2 = {};
            l3.headers.forEach(((t4, e3) => {
              f2[e3] = t4;
            })), s3 && (c2.responseHeaders = f2);
            try {
              nn({ type: "response", headers: f2, url: e2, recordBody: i3.recordBody }) && (c2.responseBody = yield (function(t4) {
                return bn.apply(this, arguments);
              })({ r: l3, options: i3, url: e2 }));
            } catch (t4) {
              Xi.error("Failed to record fetch response for network capture", t4);
            }
            return l3;
          } finally {
            sn(r2, "fetch", u3.url, h2, d2).then(((e3) => {
              var r3, i4 = ln({ entry: e3, method: u3.method, status: null == (r3 = l3) ? void 0 : r3.status, networkRequest: c2, start: h2, end: d2, url: u3.url, initiatorType: "fetch" });
              t3({ requests: i4 });
            })).catch((() => {
            }));
          }
        }));
        return function(t4, e2) {
          return o3.apply(this, arguments);
        };
      })()));
      return () => {
        a3();
      };
    })(a2, i2, s2)), wn = () => {
      o2(), u2(), l2(), wn = null;
    };
  }
  var _n = { DomContentLoaded: 0, Load: 1, FullSnapshot: 2, IncrementalSnapshot: 3, Meta: 4, Custom: 5, Plugin: 6 }, Sn = { Mutation: 0, MouseMove: 1, MouseInteraction: 2, Scroll: 3, ViewportResize: 4, Input: 5, TouchMove: 6, MediaInteraction: 7, StyleSheetRule: 8, CanvasMutation: 9, Font: 10, Log: 11, Drag: 12, StyleDeclaration: 13, Selection: 14, AdoptedStyleSheet: 15, CustomElement: 16 }, Mn = "$session_recording_remote_config", Cn = "$replay_sample_rate", In = "$replay_override_sampling", An = "$replay_override_linked_flag", Rn = "$replay_override_url_trigger", Tn = "$replay_override_event_trigger", xn = "$session_is_sampled", En = "$session_past_minimum_duration", On = "$session_recording_url_trigger_activated_session", Fn = "$session_recording_event_trigger_activated_session", Dn = "$posthog_sr_group_event_trigger_", Ln = "$posthog_sr_group_url_trigger_", Nn = "$posthog_sr_group_sampling_", Pn = "$debug_first_full_snapshot_timestamp", Bn = "$sess_rec_flush_size", $n = "$stored_person_properties", Wn = "$sdk_debug_replay_pending_trigger_conditions", zn = "$sdk_debug_replay_remote_trigger_matching_config", jn = "disabled", Un = "sampled", Hn = "active", qn = "buffering", Gn = "paused", Vn = "rrweb_error", Zn = "trigger", Jn = Zn + "_activated", Qn = Zn + "_pending", Xn = Zn + "_" + jn;
  function Kn(t2, e2, r2, i2, n2, s2) {
    return 0 === e2 ? Xn : (null == t2 ? void 0 : t2.get_property(r2 ? i2 + r2 : n2)) === s2 ? Jn : Qn;
  }
  function Yn(t2, e2, r2) {
    return e2.some(((e3) => {
      var i2;
      return "regex" === e3.matching && (null !== (i2 = null == r2 ? void 0 : r2.get(e3.url)) && void 0 !== i2 ? i2 : new RegExp(e3.url)).test(t2);
    }));
  }
  function ts(t2) {
    return t2.includes(Jn) ? Jn : t2.includes(Qn) ? Qn : Xn;
  }
  function es(t2) {
    var e2 = new Set(t2);
    switch (e2.delete(Xn), e2.size) {
      case 0:
        return Xn;
      case 1:
        return Array.from(e2)[0];
      default:
        return Qn;
    }
  }
  class rs {
    constructor(t2) {
      this.j = t2;
    }
    triggerStatus(t2) {
      return ts(this.j.map(((e2) => e2.triggerStatus(t2))));
    }
    triggerStatusNoSideEffects(t2) {
      return ts(this.j.map(((e2) => e2.triggerStatusNoSideEffects(t2))));
    }
    stop() {
      this.j.forEach(((t2) => t2.stop()));
    }
  }
  class is {
    constructor(t2) {
      this.j = t2;
    }
    triggerStatus(t2) {
      return es(this.j.map(((e2) => e2.triggerStatus(t2))));
    }
    triggerStatusNoSideEffects(t2) {
      return es(this.j.map(((e2) => e2.triggerStatusNoSideEffects(t2))));
    }
    stop() {
      this.j.forEach(((t2) => t2.stop()));
    }
  }
  class ns {
    triggerStatus() {
      return this.triggerStatusNoSideEffects();
    }
    triggerStatusNoSideEffects() {
      return Jn;
    }
    stop() {
    }
  }
  var ss = (t2) => "sessionRecording" in t2;
  class as {
    constructor(t2, e2) {
      this.B = [], this.H = [], this.$ = /* @__PURE__ */ new Map(), this.U = /* @__PURE__ */ new Map(), this.W = "", this.urlBlocked = false, this._instance = t2, this.V = e2;
    }
    onConfig(t2) {
      var e2, r2;
      this.B = (ss(t2) ? ei(t2.sessionRecording) ? null == (e2 = t2.sessionRecording) ? void 0 : e2.urlTriggers : [] : null == t2 ? void 0 : t2.urlTriggers) || [], this.H = (ss(t2) ? ei(t2.sessionRecording) ? null == (r2 = t2.sessionRecording) ? void 0 : r2.urlBlocklist : [] : null == t2 ? void 0 : t2.urlBlocklist) || [], this.Z();
    }
    Z() {
      for (var t2 of (this.$.clear(), this.U.clear(), this.B)) if ("regex" === t2.matching && !this.$.has(t2.url)) try {
        this.$.set(t2.url, new RegExp(t2.url));
      } catch (e3) {
        wi.error("Invalid URL trigger regex pattern:", t2.url, e3);
      }
      for (var e2 of this.H) if ("regex" === e2.matching && !this.U.has(e2.url)) try {
        this.U.set(e2.url, new RegExp(e2.url));
      } catch (t3) {
        wi.error("Invalid URL blocklist regex pattern:", e2.url, t3);
      }
    }
    onRemoteConfig(t2) {
      this.onConfig(t2);
    }
    G(t2) {
      return Kn(this._instance, this.B.length, this.V, Ln, On, t2);
    }
    triggerStatus(t2) {
      var e2 = this.triggerStatusNoSideEffects(t2);
      return this._instance.register_for_session({ $sdk_debug_replay_url_trigger_status: e2 }), e2;
    }
    triggerStatusNoSideEffects(t2) {
      return this.G(t2);
    }
    isCurrentUrlBlocked() {
      var t2 = Ei(this._instance);
      if (!t2) return false;
      try {
        return Yn(t2, this.H, this.U);
      } catch (t3) {
        return true;
      }
    }
    checkUrlBlocklist(t2, e2) {
      var r2 = Ei(this._instance);
      if (r2 && r2 !== this.W) {
        this.W = r2;
        var i2 = this.urlBlocked, n2 = Yn(r2, this.H, this.U);
        i2 && n2 || (n2 && !i2 ? t2() : !n2 && i2 && e2());
      }
    }
    checkUrlTriggerConditions(t2, e2, r2, i2) {
      var n2 = Ei(this._instance);
      if (n2 && n2 !== this.W) {
        this.W = n2;
        var s2 = this.urlBlocked, a2 = Yn(n2, this.H, this.U);
        a2 && !s2 ? t2() : !a2 && s2 && e2();
        var o2 = this.G(i2) === Jn, u2 = Yn(n2, this.B, this.$);
        !o2 && u2 && r2("url", n2);
      }
    }
    stop() {
      this.W = "";
    }
  }
  class os {
    constructor(t2) {
      this.linkedFlag = null, this.linkedFlagSeen = false, this.J = () => {
      }, this._instance = t2;
    }
    triggerStatus() {
      var t2 = this.triggerStatusNoSideEffects();
      return this._instance.register_for_session({ $sdk_debug_replay_linked_flag_trigger_status: t2 }), t2;
    }
    triggerStatusNoSideEffects() {
      var t2 = Qn;
      return si(this.linkedFlag) && (t2 = Xn), this.linkedFlagSeen && (t2 = Jn), t2;
    }
    onConfig(t2, e2) {
      var r2;
      if (this.linkedFlag = (ss(t2) ? ei(t2.sessionRecording) ? null == (r2 = t2.sessionRecording) ? void 0 : r2.linkedFlag : null : null == t2 ? void 0 : t2.linkedFlag) || null, !si(this.linkedFlag) && !this.linkedFlagSeen) {
        var i2 = ii(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag, n2 = ii(this.linkedFlag) ? null : this.linkedFlag.variant;
        this.J = this._instance.onFeatureFlags(((t3, r3) => {
          var s2 = false;
          if (ei(r3) && i2 in r3) {
            var a2 = r3[i2];
            s2 = oi(a2) ? true === a2 : n2 ? a2 === n2 : !!a2;
          }
          var o2 = s2 && !this.linkedFlagSeen;
          this.linkedFlagSeen = s2, o2 && e2(i2, n2);
        }));
      }
    }
    onRemoteConfig(t2, e2) {
      this.onConfig(t2, e2);
    }
    stop() {
      this.J();
    }
  }
  class us {
    constructor(t2, e2) {
      this.Y = [], this._instance = t2, this.V = e2;
    }
    onConfig(t2) {
      var e2;
      this.Y = (ss(t2) ? ei(t2.sessionRecording) ? null == (e2 = t2.sessionRecording) ? void 0 : e2.eventTriggers : [] : null == t2 ? void 0 : t2.eventTriggers) || [];
    }
    onRemoteConfig(t2) {
      this.onConfig(t2);
    }
    K(t2) {
      return Kn(this._instance, this.Y.length, this.V, Dn, Fn, t2);
    }
    triggerStatus(t2) {
      var e2 = this.triggerStatusNoSideEffects(t2);
      return this._instance.register_for_session({ $sdk_debug_replay_event_trigger_status: e2 }), e2;
    }
    triggerStatusNoSideEffects(t2) {
      return this.K(t2);
    }
    checkEventTriggerConditions(t2, e2, r2) {
      if (0 !== this.Y.length) {
        var i2 = this.K(r2) === Jn, n2 = this.Y.includes(t2);
        !i2 && n2 && e2("event", t2);
      }
    }
    stop() {
    }
  }
  class ls {
    constructor(t2, e2, r2) {
      if (this._instance = t2, this.group = e2, this.X = new as(t2, e2.id), this.ee = new us(t2, e2.id), this.te = new os(t2), e2.conditions.events && e2.conditions.events.length > 0 || e2.conditions.urls && e2.conditions.urls.length > 0 || e2.conditions.flag) {
        var i2 = (e2.conditions.events || []).map(((t3) => t3.name)), n2 = { urlTriggers: e2.conditions.urls || [], eventTriggers: i2, linkedFlag: e2.conditions.flag || null, urlBlocklist: [] };
        this.X.onConfig(n2), this.ee.onConfig(n2), this.te.onConfig(n2, r2);
        var s2 = [this.ee, this.X, this.te];
        this.re = "any" === e2.conditions.matchType ? new rs(s2) : new is(s2);
      } else this.re = new ns();
    }
    triggerStatus(t2) {
      return this.re.triggerStatus(t2);
    }
    triggerStatusNoSideEffects(t2) {
      return this.re.triggerStatusNoSideEffects(t2);
    }
    getPendingTriggerConditions(t2) {
      return this.triggerStatusNoSideEffects(t2) !== Qn ? [] : [{ label: "URL condition not matched", status: this.X.triggerStatusNoSideEffects(t2) }, { label: "event condition not matched", status: this.ee.triggerStatusNoSideEffects(t2) }, { label: "linked flag condition not matched", status: this.te.triggerStatusNoSideEffects() }].filter(((t3) => t3.status === Qn)).map(((t3) => t3.label));
    }
    checkEventTriggerConditions(t2, e2, r2) {
      this.ee.checkEventTriggerConditions(t2, e2, r2);
    }
    checkUrlTriggerConditions(t2, e2, r2, i2) {
      this.X.checkUrlTriggerConditions(t2, e2, r2, i2);
    }
    activateTrigger(t2, e2) {
      var r2;
      null == (r2 = this._instance.persistence) || r2.register({ ["url" === t2 ? Ln + this.group.id : Dn + this.group.id]: e2 });
    }
    stop() {
      this.X.stop(), this.ee.stop(), this.te.stop();
    }
  }
  function hs(t2) {
    if (t2.rrwebError) return Vn;
    if (!t2.receivedFlags) return qn;
    if (!t2.isRecordingEnabled) return jn;
    if (t2.urlTriggerMatching.urlBlocked) return Gn;
    var e2 = true === t2.isSampled, r2 = new rs([t2.eventTriggerMatching, t2.urlTriggerMatching, t2.linkedFlagMatching]).triggerStatus(t2.sessionId);
    return e2 ? Un : r2 === Jn ? Hn : r2 === Qn ? qn : false === t2.isSampled ? jn : Hn;
  }
  function ds(t2) {
    if (t2.rrwebError) return Vn;
    if (!t2.receivedFlags) return qn;
    if (!t2.isRecordingEnabled) return jn;
    if (t2.urlTriggerMatching.urlBlocked) return Gn;
    var e2 = new is([t2.eventTriggerMatching, t2.urlTriggerMatching, t2.linkedFlagMatching]).triggerStatus(t2.sessionId), r2 = e2 !== Xn, i2 = oi(t2.isSampled);
    return r2 && e2 === Qn ? qn : r2 && e2 === Xn || i2 && !t2.isSampled ? jn : true === t2.isSampled ? Un : Hn;
  }
  function cs() {
    var t2 = [];
    return function(e2, r2) {
      if (ei(r2) || Yr(r2)) {
        for (; t2.length > 0 && t2[t2.length - 1] !== this; ) t2.pop();
        return t2.includes(r2) ? "[Circular]" : (t2.push(r2), r2);
      }
      return r2;
    };
  }
  function vs(t2) {
    var e2 = JSON.stringify(t2, cs());
    return e2 ? new Blob([e2]).size : 0;
  }
  function fs(t2) {
    if (ni(t2)) return 4;
    if (ri(t2)) return 0;
    switch (typeof t2) {
      case "string":
        return t2.length + 2;
      case "number":
        return String(t2).length;
      case "boolean":
        return t2 ? 4 : 5;
      case "object":
        if (Yr(t2)) {
          for (var e2 = 2, r2 = 0; t2.length > r2; r2++) {
            r2 > 0 && (e2 += 1);
            var i2 = t2[r2];
            e2 += ri(i2) || ni(i2) ? 4 : fs(i2);
          }
          return e2;
        }
        var n2 = t2, s2 = 2, a2 = true;
        for (var o2 in n2) if ({}.hasOwnProperty.call(n2, o2)) {
          var u2 = n2[o2];
          ri(u2) || (a2 || (s2 += 1), a2 = false, s2 += o2.length + 3 + fs(u2));
        }
        return s2;
      default:
        return 0;
    }
  }
  function ps(t2, e2) {
    if (void 0 === e2 && (e2 = 66060288e-1), t2.size >= e2 && t2.data.length > 1) {
      var r2 = Math.floor(t2.data.length / 2), i2 = t2.sizes.slice(0, r2), n2 = t2.sizes.slice(r2);
      return [ps({ size: i2.reduce(((t3, e3) => t3 + e3), 0), data: t2.data.slice(0, r2), sizes: i2, sessionId: t2.sessionId, windowId: t2.windowId }), ps({ size: n2.reduce(((t3, e3) => t3 + e3), 0), data: t2.data.slice(r2), sizes: n2, sessionId: t2.sessionId, windowId: t2.windowId })].flatMap(((t3) => t3));
    }
    return [t2];
  }
  var gs = Uint8Array, ms = Uint16Array, ys = Uint32Array, bs = new gs([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]), ws = new gs([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]), ks = new gs([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), _s = function(t2, e2) {
    for (var r2 = new ms(31), i2 = 0; 31 > i2; ++i2) r2[i2] = e2 += 1 << t2[i2 - 1];
    var n2 = new ys(r2[30]);
    for (i2 = 1; 30 > i2; ++i2) for (var s2 = r2[i2]; r2[i2 + 1] > s2; ++s2) n2[s2] = s2 - r2[i2] << 5 | i2;
    return [r2, n2];
  }, Ss = _s(bs, 2), Ms = Ss[1];
  Ss[0][28] = 258, Ms[258] = 28;
  for (var Cs = _s(ws, 0)[1], Is = new ms(32768), As = 0; 32768 > As; ++As) {
    var Rs = (43690 & As) >>> 1 | (21845 & As) << 1;
    Is[As] = ((65280 & (Rs = (61680 & (Rs = (52428 & Rs) >>> 2 | (13107 & Rs) << 2)) >>> 4 | (3855 & Rs) << 4)) >>> 8 | (255 & Rs) << 8) >>> 1;
  }
  var Ts = function(t2, e2, r2) {
    for (var i2 = t2.length, n2 = 0, s2 = new ms(e2); i2 > n2; ++n2) ++s2[t2[n2] - 1];
    var a2, o2 = new ms(e2);
    for (n2 = 0; e2 > n2; ++n2) o2[n2] = o2[n2 - 1] + s2[n2 - 1] << 1;
    if (r2) {
      a2 = new ms(1 << e2);
      var u2 = 15 - e2;
      for (n2 = 0; i2 > n2; ++n2) if (t2[n2]) for (var l2 = n2 << 4 | t2[n2], h2 = e2 - t2[n2], d2 = o2[t2[n2] - 1]++ << h2, c2 = d2 | (1 << h2) - 1; c2 >= d2; ++d2) a2[Is[d2] >>> u2] = l2;
    } else for (a2 = new ms(i2), n2 = 0; i2 > n2; ++n2) a2[n2] = Is[o2[t2[n2] - 1]++] >>> 15 - t2[n2];
    return a2;
  }, xs = new gs(288);
  for (As = 0; 144 > As; ++As) xs[As] = 8;
  for (As = 144; 256 > As; ++As) xs[As] = 9;
  for (As = 256; 280 > As; ++As) xs[As] = 7;
  for (As = 280; 288 > As; ++As) xs[As] = 8;
  var Es = new gs(32);
  for (As = 0; 32 > As; ++As) Es[As] = 5;
  var Os = Ts(xs, 9, 0), Fs = Ts(Es, 5, 0), Ds = function(t2) {
    return (t2 / 8 >> 0) + (7 & t2 && 1);
  }, Ls = function(t2, e2, r2) {
    (null == r2 || r2 > t2.length) && (r2 = t2.length);
    var i2 = new (t2 instanceof ms ? ms : t2 instanceof ys ? ys : gs)(r2 - e2);
    return i2.set(t2.subarray(e2, r2)), i2;
  }, Ns = function(t2, e2, r2) {
    var i2 = e2 / 8 >> 0;
    t2[i2] |= r2 <<= 7 & e2, t2[i2 + 1] |= r2 >>> 8;
  }, Ps = function(t2, e2, r2) {
    var i2 = e2 / 8 >> 0;
    t2[i2] |= r2 <<= 7 & e2, t2[i2 + 1] |= r2 >>> 8, t2[i2 + 2] |= r2 >>> 16;
  }, Bs = function(t2, e2) {
    for (var r2 = [], i2 = 0; t2.length > i2; ++i2) t2[i2] && r2.push({ s: i2, f: t2[i2] });
    var n2 = r2.length, s2 = r2.slice();
    if (!n2) return [new gs(0), 0];
    if (1 == n2) {
      var a2 = new gs(r2[0].s + 1);
      return a2[r2[0].s] = 1, [a2, 1];
    }
    r2.sort((function(t3, e3) {
      return t3.f - e3.f;
    })), r2.push({ s: -1, f: 25001 });
    var o2 = r2[0], u2 = r2[1], l2 = 0, h2 = 1, d2 = 2;
    for (r2[0] = { s: -1, f: o2.f + u2.f, l: o2, r: u2 }; h2 != n2 - 1; ) o2 = r2[r2[d2].f > r2[l2].f ? l2++ : d2++], u2 = r2[l2 != h2 && r2[d2].f > r2[l2].f ? l2++ : d2++], r2[h2++] = { s: -1, f: o2.f + u2.f, l: o2, r: u2 };
    var c2 = s2[0].s;
    for (i2 = 1; n2 > i2; ++i2) s2[i2].s > c2 && (c2 = s2[i2].s);
    var v2 = new ms(c2 + 1), f2 = $s(r2[h2 - 1], v2, 0);
    if (f2 > e2) {
      i2 = 0;
      var p2 = 0, g2 = f2 - e2, m2 = 1 << g2;
      for (s2.sort((function(t3, e3) {
        return v2[e3.s] - v2[t3.s] || t3.f - e3.f;
      })); n2 > i2; ++i2) {
        var y2 = s2[i2].s;
        if (e2 >= v2[y2]) break;
        p2 += m2 - (1 << f2 - v2[y2]), v2[y2] = e2;
      }
      for (p2 >>>= g2; p2 > 0; ) {
        var b2 = s2[i2].s;
        e2 > v2[b2] ? p2 -= 1 << e2 - v2[b2]++ - 1 : ++i2;
      }
      for (; i2 >= 0 && p2; --i2) {
        var w2 = s2[i2].s;
        v2[w2] == e2 && (--v2[w2], ++p2);
      }
      f2 = e2;
    }
    return [new gs(v2), f2];
  }, $s = function(t2, e2, r2) {
    return -1 == t2.s ? Math.max($s(t2.l, e2, r2 + 1), $s(t2.r, e2, r2 + 1)) : e2[t2.s] = r2;
  }, Ws = function(t2) {
    for (var e2 = t2.length; e2 && !t2[--e2]; ) ;
    for (var r2 = new ms(++e2), i2 = 0, n2 = t2[0], s2 = 1, a2 = function(t3) {
      r2[i2++] = t3;
    }, o2 = 1; e2 >= o2; ++o2) if (t2[o2] == n2 && o2 != e2) ++s2;
    else {
      if (!n2 && s2 > 2) {
        for (; s2 > 138; s2 -= 138) a2(32754);
        s2 > 2 && (a2(s2 > 10 ? s2 - 11 << 5 | 28690 : s2 - 3 << 5 | 12305), s2 = 0);
      } else if (s2 > 3) {
        for (a2(n2), --s2; s2 > 6; s2 -= 6) a2(8304);
        s2 > 2 && (a2(s2 - 3 << 5 | 8208), s2 = 0);
      }
      for (; s2--; ) a2(n2);
      s2 = 1, n2 = t2[o2];
    }
    return [r2.subarray(0, i2), e2];
  }, zs = function(t2, e2) {
    for (var r2 = 0, i2 = 0; e2.length > i2; ++i2) r2 += t2[i2] * e2[i2];
    return r2;
  }, js = function(t2, e2, r2) {
    var i2 = r2.length, n2 = Ds(e2 + 2);
    t2[n2] = 255 & i2, t2[n2 + 1] = i2 >>> 8, t2[n2 + 2] = 255 ^ t2[n2], t2[n2 + 3] = 255 ^ t2[n2 + 1];
    for (var s2 = 0; i2 > s2; ++s2) t2[n2 + s2 + 4] = r2[s2];
    return 8 * (n2 + 4 + i2);
  }, Us = function(t2, e2, r2, i2, n2, s2, a2, o2, u2, l2, h2) {
    Ns(e2, h2++, r2), ++n2[256];
    for (var d2 = Bs(n2, 15), c2 = d2[0], v2 = d2[1], f2 = Bs(s2, 15), p2 = f2[0], g2 = f2[1], m2 = Ws(c2), y2 = m2[0], b2 = m2[1], w2 = Ws(p2), k2 = w2[0], _2 = w2[1], S2 = new ms(19), M2 = 0; y2.length > M2; ++M2) S2[31 & y2[M2]]++;
    for (M2 = 0; k2.length > M2; ++M2) S2[31 & k2[M2]]++;
    for (var C2 = Bs(S2, 7), I2 = C2[0], A2 = C2[1], R2 = 19; R2 > 4 && !I2[ks[R2 - 1]]; --R2) ;
    var T2, x2, E2, O2, F2 = l2 + 5 << 3, D2 = zs(n2, xs) + zs(s2, Es) + a2, L2 = zs(n2, c2) + zs(s2, p2) + a2 + 14 + 3 * R2 + zs(S2, I2) + (2 * S2[16] + 3 * S2[17] + 7 * S2[18]);
    if (D2 >= F2 && L2 >= F2) return js(e2, h2, t2.subarray(u2, u2 + l2));
    if (Ns(e2, h2, 1 + (D2 > L2)), h2 += 2, D2 > L2) {
      T2 = Ts(c2, v2, 0), x2 = c2, E2 = Ts(p2, g2, 0), O2 = p2;
      var N2 = Ts(I2, A2, 0);
      for (Ns(e2, h2, b2 - 257), Ns(e2, h2 + 5, _2 - 1), Ns(e2, h2 + 10, R2 - 4), h2 += 14, M2 = 0; R2 > M2; ++M2) Ns(e2, h2 + 3 * M2, I2[ks[M2]]);
      h2 += 3 * R2;
      for (var P2 = [y2, k2], B2 = 0; 2 > B2; ++B2) {
        var W2 = P2[B2];
        for (M2 = 0; W2.length > M2; ++M2) Ns(e2, h2, N2[z2 = 31 & W2[M2]]), h2 += I2[z2], z2 > 15 && (Ns(e2, h2, W2[M2] >>> 5 & 127), h2 += W2[M2] >>> 12);
      }
    } else T2 = Os, x2 = xs, E2 = Fs, O2 = Es;
    for (M2 = 0; o2 > M2; ++M2) if (i2[M2] > 255) {
      var z2;
      Ps(e2, h2, T2[257 + (z2 = i2[M2] >>> 18 & 31)]), h2 += x2[z2 + 257], z2 > 7 && (Ns(e2, h2, i2[M2] >>> 23 & 31), h2 += bs[z2]);
      var j2 = 31 & i2[M2];
      Ps(e2, h2, E2[j2]), h2 += O2[j2], j2 > 3 && (Ps(e2, h2, i2[M2] >>> 5 & 8191), h2 += ws[j2]);
    } else Ps(e2, h2, T2[i2[M2]]), h2 += x2[i2[M2]];
    return Ps(e2, h2, T2[256]), h2 + x2[256];
  }, Hs = new ys([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), qs = (function() {
    for (var t2 = new ys(256), e2 = 0; 256 > e2; ++e2) {
      for (var r2 = e2, i2 = 9; --i2; ) r2 = (1 & r2 && 3988292384) ^ r2 >>> 1;
      t2[e2] = r2;
    }
    return t2;
  })(), Gs = function() {
    var t2 = 4294967295;
    return { p(e2) {
      for (var r2 = t2, i2 = 0; e2.length > i2; ++i2) r2 = qs[255 & r2 ^ e2[i2]] ^ r2 >>> 8;
      t2 = r2;
    }, d: () => 4294967295 ^ t2 };
  }, Vs = function(t2, e2, r2, i2, n2) {
    return (function(t3, e3, r3, i3, n3, s2) {
      var a2 = t3.length, o2 = new gs(i3 + a2 + 5 * (1 + Math.floor(a2 / 7e3)) + n3), u2 = o2.subarray(i3, o2.length - n3), l2 = 0;
      if (!e3 || 8 > a2) for (var h2 = 0; a2 >= h2; h2 += 65535) {
        var d2 = h2 + 65535;
        a2 > d2 ? l2 = js(u2, l2, t3.subarray(h2, d2)) : (u2[h2] = true, l2 = js(u2, l2, t3.subarray(h2, a2)));
      }
      else {
        for (var c2 = Hs[e3 - 1], v2 = c2 >>> 13, f2 = 8191 & c2, p2 = (1 << r3) - 1, g2 = new ms(32768), m2 = new ms(p2 + 1), y2 = Math.ceil(r3 / 3), b2 = 2 * y2, w2 = function(e4) {
          return (t3[e4] ^ t3[e4 + 1] << y2 ^ t3[e4 + 2] << b2) & p2;
        }, k2 = new ys(25e3), _2 = new ms(288), S2 = new ms(32), M2 = 0, C2 = 0, I2 = (h2 = 0, 0), A2 = 0, R2 = 0; a2 > h2; ++h2) {
          var T2 = w2(h2), x2 = 32767 & h2, E2 = m2[T2];
          if (g2[x2] = E2, m2[T2] = x2, h2 >= A2) {
            var O2 = a2 - h2;
            if ((M2 > 7e3 || I2 > 24576) && O2 > 423) {
              l2 = Us(t3, u2, 0, k2, _2, S2, C2, I2, R2, h2 - R2, l2), I2 = M2 = C2 = 0, R2 = h2;
              for (var F2 = 0; 286 > F2; ++F2) _2[F2] = 0;
              for (F2 = 0; 30 > F2; ++F2) S2[F2] = 0;
            }
            var D2 = 2, L2 = 0, N2 = f2, P2 = x2 - E2 & 32767;
            if (O2 > 2 && T2 == w2(h2 - P2)) for (var B2 = Math.min(v2, O2) - 1, W2 = Math.min(32767, h2), z2 = Math.min(258, O2); W2 >= P2 && --N2 && x2 != E2; ) {
              if (t3[h2 + D2] == t3[h2 + D2 - P2]) {
                for (var j2 = 0; z2 > j2 && t3[h2 + j2] == t3[h2 + j2 - P2]; ++j2) ;
                if (j2 > D2) {
                  if (D2 = j2, L2 = P2, j2 > B2) break;
                  var U2 = Math.min(P2, j2 - 2), H2 = 0;
                  for (F2 = 0; U2 > F2; ++F2) {
                    var q2 = h2 - P2 + F2 + 32768 & 32767, G2 = q2 - g2[q2] + 32768 & 32767;
                    G2 > H2 && (H2 = G2, E2 = q2);
                  }
                }
              }
              P2 += (x2 = E2) - (E2 = g2[x2]) + 32768 & 32767;
            }
            if (L2) {
              k2[I2++] = 268435456 | Ms[D2] << 18 | Cs[L2];
              var V2 = 31 & Ms[D2], Z2 = 31 & Cs[L2];
              C2 += bs[V2] + ws[Z2], ++_2[257 + V2], ++S2[Z2], A2 = h2 + D2, ++M2;
            } else k2[I2++] = t3[h2], ++_2[t3[h2]];
          }
        }
        l2 = Us(t3, u2, true, k2, _2, S2, C2, I2, R2, h2 - R2, l2);
      }
      return Ls(o2, 0, i3 + Ds(l2) + n3);
    })(t2, null == e2.level ? 6 : e2.level, null == e2.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(t2.length)))) : 12 + e2.mem, r2, i2);
  }, Zs = function(t2, e2, r2) {
    for (; r2; ++e2) t2[e2] = r2, r2 >>>= 8;
  }, Js = function(t2, e2) {
    var r2 = e2.filename;
    if (t2[0] = 31, t2[1] = 139, t2[2] = 8, t2[8] = 2 > e2.level ? 4 : 9 == e2.level ? 2 : 0, t2[9] = 3, 0 != e2.mtime && Zs(t2, 4, Math.floor(new Date(e2.mtime || Date.now()) / 1e3)), r2) {
      t2[3] = 8;
      for (var i2 = 0; r2.length >= i2; ++i2) t2[i2 + 10] = r2.charCodeAt(i2);
    }
  }, Qs = function(t2) {
    return 10 + (t2.filename && t2.filename.length + 1 || 0);
  };
  function Xs(t2, e2) {
    for (var r2 = "", i2 = 0; t2.length > i2; ) {
      var n2 = t2[i2++];
      r2 += String.fromCharCode(n2);
    }
    return r2;
  }
  class Ks {
    constructor(t2, e2) {
      var r2, i2, n2, s2;
      void 0 === e2 && (e2 = {}), this.ie = {}, this.ne = Date.now(), this.ae = -1 / 0, this.oe = () => {
        var t3 = Date.now(), e3 = t3 - this.ne;
        e3 > 0 ? (this.se = Math.min(this.ue, this.se + e3 / 1e3 * this.le), this.ne = t3) : this.ne = t3;
      }, this.he = (t3) => {
        if (!this.ie[t3]) {
          var e3, r3;
          this.ie[t3] = true;
          var i3 = this.ce(t3);
          null == (e3 = (r3 = this.de).onBlockedNode) || e3.call(r3, t3, i3);
        }
      }, this.ve = (t3) => {
        var e3 = this.ce(t3);
        if ("svg" !== (null == e3 ? void 0 : e3.nodeName) && e3 instanceof Element) {
          var r3 = e3.closest("svg");
          if (r3) return [this._rrweb.mirror.getId(r3), r3];
        }
        return [t3, e3];
      }, this.ce = (t3) => this._rrweb.mirror.getNode(t3), this.fe = (t3) => {
        var e3, r3, i3, n3, s3, a3, o2, u2;
        return (null !== (e3 = null == (r3 = t3.removes) ? void 0 : r3.length) && void 0 !== e3 ? e3 : 0) + (null !== (i3 = null == (n3 = t3.attributes) ? void 0 : n3.length) && void 0 !== i3 ? i3 : 0) + (null !== (s3 = null == (a3 = t3.texts) ? void 0 : a3.length) && void 0 !== s3 ? s3 : 0) + (null !== (o2 = null == (u2 = t3.adds) ? void 0 : u2.length) && void 0 !== o2 ? o2 : 0);
      }, this.throttleMutations = (t3) => {
        if (3 !== t3.type || 0 !== t3.data.source) return t3;
        var e3 = t3.data, r3 = this.fe(e3);
        if (e3.attributes) {
          var i3 = e3.attributes.length;
          e3.attributes = e3.attributes.filter(((t4) => {
            var e4 = this.ve(t4.id);
            return !this.pe.consumeRateLimit(e4[0]) && t4;
          }));
          var n3, s3, a3 = i3 - e3.attributes.length;
          a3 > 0 && (null == (n3 = (s3 = this.de).onDroppedAttributeMutations) || n3.call(s3, a3));
        }
        var o2 = this.fe(e3);
        if (0 !== o2 || r3 === o2) {
          if (this.ge) return t3;
          this.oe();
          var u2, l2, h2 = fs(t3);
          return h2 > this.se ? (null == (u2 = (l2 = this.de).onDroppedOversizedMutation) || u2.call(l2, h2), void this.me()) : (this.se -= h2, t3);
        }
      }, this.me = () => {
        if (!this.ye) {
          var t3 = Math.max(0, this.be - (Date.now() - this.ae));
          this.ye = setTimeout((() => {
            var t4, e3;
            this.ye = void 0, this.ae = Date.now(), null == (t4 = (e3 = this.de).requestFullSnapshot) || t4.call(e3);
          }), t3);
        }
      }, this._rrweb = t2, this.de = e2, this.pe = new hi({ bucketSize: null !== (r2 = this.de.bucketSize) && void 0 !== r2 ? r2 : 100, refillRate: null !== (i2 = this.de.refillRate) && void 0 !== i2 ? i2 : 10, refillInterval: 1e3, I: this.he, A: wi }), this.ue = null !== (n2 = this.de.bytesBucketSize) && void 0 !== n2 ? n2 : 0, this.le = null !== (s2 = this.de.bytesRefillRate) && void 0 !== s2 ? s2 : 25600, this.ge = !Number.isFinite(this.ue) || 0 >= this.ue, this.se = this.ue;
      var a2 = this.de.resyncIntervalMs;
      this.be = ai(a2) && Number.isFinite(a2) && a2 > 0 ? a2 : 3e5;
    }
    reset() {
      this.ie = {}, this.ye && (clearTimeout(this.ye), this.ye = void 0), this.ae = Date.now();
    }
    stop() {
      this.pe.stop(), this.reset(), this.se = this.ue, this.ne = Date.now(), this.ae = -1 / 0;
    }
  }
  yi.DEBUG = false, yi.LIB_VERSION = "1.424.1", yi.LIB_NAME = "web";
  class Ys {
    constructor(t2) {
      if (!t2.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
      this.we = t2.get_property.bind(t2), this.ke = t2.persistence.set_property.bind(t2.persistence);
    }
    trackSize(t2, e2) {
      this.ke(Bn, { sessionId: t2, size: this.currentTrackedSize(t2) + e2 });
    }
    currentTrackedSize(t2) {
      var e2, r2 = this.we(Bn);
      return ei(e2 = r2) && ii(e2.sessionId) && ai(e2.size) && r2.sessionId === t2 ? r2.size : 0;
    }
  }
  function ta(t2, e2) {
    return (function(t3) {
      for (var e3 = 0, r2 = 0; t3.length > r2; r2++) e3 = (e3 << 5) - e3 + t3.charCodeAt(r2), e3 |= 0;
      return Math.abs(e3);
    })(t2) % 100 < li(100 * e2, 0, 100, wi);
  }
  var ea = (t2, e2) => {
    if (!((t3) => {
      try {
        new RegExp(t3);
      } catch (t4) {
        return false;
      }
      return true;
    })(e2)) return false;
    try {
      return new RegExp(e2).test(t2);
    } catch (t3) {
      return false;
    }
  }, ra = (t2) => t2.toLowerCase(), ia = { exact: (t2, e2) => e2.some(((e3) => t2.some(((t3) => e3 === t3)))), is_not: (t2, e2) => e2.every(((e3) => t2.every(((t3) => e3 !== t3)))), regex: (t2, e2) => e2.some(((e3) => t2.some(((t3) => ea(e3, t3))))), not_regex: (t2, e2) => e2.every(((e3) => t2.every(((t3) => !ea(e3, t3))))), icontains: (t2, e2) => e2.map(ra).some(((e3) => t2.map(ra).some(((t3) => e3.includes(t3))))), not_icontains: (t2, e2) => e2.map(ra).every(((e3) => t2.map(ra).every(((t3) => !e3.includes(t3))))), gt: (t2, e2) => e2.some(((e3) => {
    var r2 = parseFloat(e3);
    return !isNaN(r2) && t2.some(((t3) => r2 > parseFloat(t3)));
  })), lt: (t2, e2) => e2.some(((e3) => {
    var r2 = parseFloat(e3);
    return !isNaN(r2) && t2.some(((t3) => r2 < parseFloat(t3)));
  })) }, na = /* @__PURE__ */ new Set(["is_not", "not_icontains", "not_regex"]);
  function sa(t2, e2, r2) {
    return !t2 || 0 === t2.length || t2.every(((t3) => {
      var i2 = "person" === t3.type ? r2 : e2, n2 = null == i2 ? void 0 : i2[t3.key], s2 = t3.operator || "exact";
      if (ri(n2) || ni(n2)) return na.has(s2);
      var a2 = ia[s2];
      return !!a2 && !ri(t3.value) && !ni(t3.value) && a2(Yr(t3.value) ? t3.value.map(String) : [String(t3.value)], Yr(n2) ? n2.map(String) : [String(n2)]);
    }));
  }
  var aa = ki("[SessionRecording]");
  function oa(t2, e2) {
    return e2 ? t2 : "!" + t2;
  }
  function ua(t2, e2) {
    return t2 === e2 || t2 !== "!" + e2 && null;
  }
  class la {
    constructor(t2, e2, r2, i2, n2, s2, a2) {
      this._e = null, this.Se = ds, this._instance = t2, this.X = e2, this.ee = r2, this.te = i2, this.xe = n2, this.Ce = s2, this.Me = a2;
    }
    onRemoteConfig(t2) {
      this._e = ai(t2.sampleRate) ? t2.sampleRate : null, "any" === t2.triggerMatchType ? (this.Te = new rs([this.ee, this.X]), this.Se = hs) : (this.Te = new is([this.ee, this.X]), this.Se = ds), this._instance.register_for_session({ [zn]: t2.triggerMatchType }), this.X.onConfig(t2), this.ee.onConfig(t2), this.te.onConfig(t2, ((t3, e2) => {
        this.xe("linked_flag_matched", { flag: t3, variant: e2 }), this.Me();
      }));
    }
    getStatus(t2) {
      return this.Se({ receivedFlags: true, isRecordingEnabled: true, isSampled: t2.isSampled, rrwebError: t2.rrwebError, urlTriggerMatching: t2.urlTriggerMatching, eventTriggerMatching: t2.eventTriggerMatching, linkedFlagMatching: t2.linkedFlagMatching, sessionId: t2.sessionId });
    }
    getMinimumDuration(t2) {
      var e2 = this._instance.get_property("$session_recording_remote_config"), r2 = null == e2 ? void 0 : e2.minimumDurationMilliseconds;
      return ai(r2) ? r2 : null;
    }
    checkUrlTriggers(t2, e2, r2, i2) {
      this.X.checkUrlTriggerConditions(e2, r2, i2, t2);
    }
    setupEventTriggerListeners(t2, e2, r2) {
      if (0 !== this.ee.Y.length && si(this.Ie)) return this.Ie = t2(((t3) => {
        try {
          this.ee.checkEventTriggerConditions(t3.event, r2, e2);
        } catch (t4) {
          aa.error("Could not activate event trigger", t4);
        }
      })), this.Ie;
    }
    makeSamplingDecisions(t2) {
      var e2, r2, i2, n2 = this._e;
      if (!ai(n2)) return null == (r2 = this._instance.persistence) || r2.unregister(xn), void (null == (i2 = this._instance.persistence) || i2.unregister(Cn));
      var s2 = this._instance.get_property(xn), a2 = this._instance.get_property(Cn), o2 = ua(s2, t2), u2 = ai(a2) && a2 !== n2, l2 = ri(a2) && s2 === t2, h2 = u2 || l2 || !oi(o2), d2 = h2 ? ta(t2, n2) : o2;
      h2 && (d2 ? this.xe("sampled") : aa.warn("Sample rate (" + n2 + ") has determined that this sessionId (" + t2 + ") will not be sent to the server.")), null == (e2 = this._instance.persistence) || e2.register({ [xn]: oa(t2, d2), [Cn]: ni(a2) && s2 === t2 ? null : n2 });
    }
    ensureSamplingDecision(t2) {
      if (ai(this._e)) {
        var e2 = this._instance.get_property(xn);
        oi(ua(e2, t2)) || this.makeSamplingDecisions(t2);
      }
    }
    onFlushComplete() {
    }
    clearConditionalRecordingPersistence() {
      var t2, e2, r2, i2, n2;
      null == (t2 = this._instance.persistence) || t2.unregister(Fn), null == (e2 = this._instance.persistence) || e2.unregister(On), null == (r2 = this._instance.persistence) || r2.unregister(xn), null == (i2 = this._instance.persistence) || i2.unregister(Cn), null == (n2 = this._instance.persistence) || n2.unregister(En);
    }
    updateActiveTriggers(t2) {
    }
    hasPendingTriggers(t2) {
      var e2;
      return (null == (e2 = this.Te) ? void 0 : e2.triggerStatus(t2)) === Qn;
    }
    getPendingTriggerConditions(t2) {
      return [{ label: "URL condition not matched", status: this.X.triggerStatusNoSideEffects(t2) }, { label: "event condition not matched", status: this.ee.triggerStatusNoSideEffects(t2) }, { label: "linked flag condition not matched", status: this.te.triggerStatusNoSideEffects() }].filter(((t3) => t3.status === Qn)).map(((t3) => t3.label));
    }
    stop() {
      var t2;
      null == (t2 = this.Ie) || t2.call(this), this.Ie = void 0, this.ee.stop(), this.X.stop(), this.te.stop();
    }
  }
  class ha {
    constructor(t2, e2, r2, i2, n2) {
      this.Re = [], this.Ae = /* @__PURE__ */ new Map(), this.Ee = false, this._instance = t2, this.X = e2, this.xe = r2, this.Le = i2, this.Me = n2;
    }
    onRemoteConfig(t2) {
      t2.triggerGroups && 0 !== t2.triggerGroups.length ? (this.Oe(t2.triggerGroups), this._instance.register_for_session({ [zn]: "v2_trigger_groups", $sdk_debug_replay_trigger_groups_count: t2.triggerGroups.length }), this.X.onConfig(t2)) : aa.warn("[V2Strategy] No trigger groups configured");
    }
    getStatus(t2) {
      return (function(t3) {
        if (t3.rrwebError) return Vn;
        if (t3.urlTriggerMatching.urlBlocked) return Gn;
        var e2 = t3.triggerGroupMatchers, r2 = t3.triggerGroupSamplingResults;
        if (0 === e2.length) return jn;
        var i2 = false, n2 = false;
        for (var s2 of e2) {
          var a2 = s2.triggerStatus(t3.sessionId);
          if (a2 === Jn) {
            var o2 = s2.group.id, u2 = r2.get(o2);
            ri(u2) ? wi.warn("[V2 Triggers] Group activated but no sampling decision found", { groupId: o2 }) : true === u2 && (n2 = true);
          } else a2 === Qn && (i2 = true);
        }
        return n2 ? Un : i2 ? qn : jn;
      })({ isSampled: t2.isSampled, rrwebError: t2.rrwebError, urlTriggerMatching: t2.urlTriggerMatching, eventTriggerMatching: t2.eventTriggerMatching, linkedFlagMatching: t2.linkedFlagMatching, sessionId: t2.sessionId, triggerGroupMatchers: this.Re, triggerGroupSamplingResults: this.Ae, minimumDuration: this.getMinimumDuration(t2.sessionId) });
    }
    getMinimumDuration(t2) {
      var e2 = null;
      for (var r2 of this.Re) if ("trigger_activated" === r2.triggerStatus(t2)) {
        var i2 = r2.group.minDurationMs;
        ai(i2) && (ni(e2) || e2 > i2) && (e2 = i2);
      }
      return e2;
    }
    checkUrlTriggers(t2, e2, r2, i2) {
      var n2 = this;
      this.X.checkUrlBlocklist(e2, r2);
      var s2 = function(i3) {
        i3.checkUrlTriggerConditions(e2, r2, ((e3) => {
          n2.De(i3, void 0) && (i3.activateTrigger(e3, t2), n2.updateActiveTriggers(t2), n2.Me(e3));
        }), t2);
      };
      for (var a2 of this.Re) s2(a2);
    }
    setupEventTriggerListeners(t2, e2, r2) {
      var i2 = this;
      return this.Ie = t2(((t3) => {
        var r3;
        if (this.Ee) return aa.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null == (r3 = this.Ie) || r3.call(this), void (this.Ie = void 0);
        try {
          var n2 = function(r4) {
            r4.checkEventTriggerConditions(t3.event, ((n3) => {
              if (i2.De(r4, t3.properties)) {
                var s3 = (r4.group.conditions.events || []).filter(((e3) => e3.name === t3.event)), a2 = i2._instance.get_property($n);
                s3.some(((e3) => !e3.properties || 0 === e3.properties.length || sa(e3.properties, t3.properties, a2))) && (r4.activateTrigger(n3, e2), i2.updateActiveTriggers(e2), i2.Me(n3));
              }
            }), e2);
          };
          for (var s2 of this.Re) n2(s2);
        } catch (t4) {
          aa.error("Could not activate event trigger for trigger groups", t4);
        }
      })), this.Ie;
    }
    makeSamplingDecisions(t2) {
      for (var e2 of this.Re) {
        var r2, i2 = e2.group, n2 = i2.id, s2 = i2.sampleRate, a2 = Nn + n2, o2 = this._instance.get_property(a2), u2 = null, l2 = false, h2 = false, d2 = false;
        if (ei(o2)) {
          var c2 = o2.sessionId, v2 = o2.sampleRate, f2 = o2.sampled;
          l2 = "string" == typeof c2 && c2 !== t2, h2 = ai(v2) && v2 !== s2, u2 = c2 === t2 && ai(v2) && v2 === s2 && oi(f2) ? f2 : null;
        } else u2 = o2 === t2 || null, l2 = "string" == typeof o2 && o2 !== t2, d2 = o2 === t2;
        var p2 = l2 || h2 || d2 || !oi(u2), g2 = p2 ? ta(t2 + n2, s2) : u2;
        p2 && this.Le("triggerGroupSamplingDecisionMade", { group_id: n2, group_name: i2.name, sampleRate: s2, isSampled: g2 }), this.Ae.set(n2, g2), null == (r2 = this._instance.persistence) || r2.register({ [a2]: { sessionId: t2, sampleRate: s2, sampled: g2 } });
      }
      this.updateActiveTriggers(t2);
    }
    ensureSamplingDecision(t2) {
    }
    onFlushComplete() {
      this.Ee = true;
    }
    clearConditionalRecordingPersistence() {
      var t2, e2, r2;
      for (var i2 of (null == (t2 = this._instance.persistence) || t2.unregister(xn), null == (e2 = this._instance.persistence) || e2.unregister(Cn), null == (r2 = this._instance.persistence) || r2.unregister(En), this.Re)) {
        var n2, s2, a2, o2 = i2.group.id;
        null == (n2 = this._instance.persistence) || n2.unregister(Dn + o2), null == (s2 = this._instance.persistence) || s2.unregister(Ln + o2), null == (a2 = this._instance.persistence) || a2.unregister(Nn + o2);
      }
    }
    updateActiveTriggers(t2) {
      var e2 = [];
      for (var r2 of this.Re) {
        var i2 = r2.group, n2 = i2.id, s2 = "trigger_activated" === r2.triggerStatus(t2), a2 = true === this.Ae.get(n2);
        s2 && e2.push({ id: n2, name: i2.name, matched: true, sampled: a2 });
      }
      this._instance.register_for_session({ $sdk_debug_replay_matched_recording_trigger_groups: e2 });
    }
    hasPendingTriggers(t2) {
      for (var e2 of this.Re) if (e2.triggerStatus(t2) === Qn) return true;
      return false;
    }
    getPendingTriggerConditions(t2) {
      return this.Re.flatMap(((e2) => e2.triggerStatusNoSideEffects(t2) !== Qn ? [] : e2.getPendingTriggerConditions(t2).map(((t3) => 'trigger group "' + e2.group.name + '": ' + t3))));
    }
    stop() {
      var t2;
      null == (t2 = this.Ie) || t2.call(this), this.Ie = void 0, this.Re.forEach(((t3) => t3.stop())), this.Re = [], this.Ae.clear(), this.X.stop();
    }
    De(t2, e2) {
      var r2 = t2.group.conditions.properties;
      return !r2 || 0 === r2.length || sa(r2, e2, this._instance.get_property($n));
    }
    Oe(t2) {
      var e2 = this;
      this.Re.forEach(((t3) => t3.stop())), this.Re = [], this.Ae.clear();
      var r2 = function(t3) {
        var r3 = new ls(e2._instance, t3, ((r4, i3) => {
          e2.xe("linked_flag_matched", { flag: r4, variant: i3, group_id: t3.id, group_name: t3.name }), e2.Me();
        }));
        e2.Re.push(r3);
      };
      for (var i2 of t2) r2(i2);
    }
  }
  var da = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "irclid", "_kx"], ca = 1e5, va = "https://schema.org", fa = [], pa = "actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "), ga = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "), ma = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "), ya = "Accommodation AdministrativeArea Country Place State".split(" "), ba = { AggregateOffer: { offers: ["Offer"] }, Brand: { name: true }, BreadcrumbList: { itemListElement: ["ListItem"] }, CreativeWork: { genre: true, dateCreated: true, dateModified: true, datePublished: true, expires: true, learningResourceType: true, educationalLevel: true, educationalUse: true, interactivityType: true, aggregateRating: ["AggregateRating"], potentialAction: ga, publisher: ma }, Event: { startDate: true, endDate: true, previousStartDate: true, aggregateRating: ["AggregateRating"], offers: ["AggregateOffer", "Offer"] }, ItemList: { itemListElement: ["ListItem"] }, ListItem: { item: fa }, Offer: { seller: ma }, Organization: { name: true, legalName: true, foundingDate: true, dissolutionDate: true, aggregateRating: ["AggregateRating"], brand: ["Brand"] }, Person: {}, Place: { aggregateRating: ["AggregateRating"] }, Product: { name: true, sku: true, mpn: true, gtin: true, gtin8: true, gtin12: true, gtin13: true, gtin14: true, productID: true, productGroupID: true, asin: true, model: true, category: true, color: true, material: true, pattern: true, size: true, productionDate: true, releaseDate: true, brand: ["Brand", "Organization"], manufacturer: ma, offers: ["Offer", "AggregateOffer"], aggregateRating: ["AggregateRating"] }, Service: { name: true, serviceType: true, category: true, provider: ma, areaServed: ya, offers: ["AggregateOffer", "Offer"], aggregateRating: ["AggregateRating"] }, OfferCatalog: { name: true, itemListElement: fa } }, wa = {}, ka = [[ga, wa], ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), ba.CreativeWork], ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), ba.Event], [ma, ba.Organization], [ya, ba.Place], ["Car IndividualProduct ProductGroup ProductModel".split(" "), ba.Product], ["AggregateRating EmployerAggregateRating Rating".split(" "), wa]], _a = "AlignmentObject BedDetails Certification ContactPoint CreditCard DefinedRegion EducationalOccupationalCredential EntryPoint GeoCoordinates GeoShape InteractionCounter JobPosting LocationFeatureSpecification MathSolver MemberProgram MemberProgramTier MerchantReturnPolicy MerchantReturnPolicySeasonalOverride MonetaryAmount NutritionInformation OccupationalExperienceRequirements OfferShippingDetails OpeningHoursSpecification PeopleAudience PostalAddress PriceSpecification PropertyValue QuantitativeValue ServicePeriod ShippingConditions ShippingDeliveryTime ShippingRateSettings ShippingService SpeakableSpecification Thing UnitPriceSpecification".split(" ");
  function Sa(t2, e2) {
    return Xr.call(t2, e2) ? t2[e2] : void 0;
  }
  function Ma(t2) {
    var e2 = typeof t2;
    return ni(t2) || "string" === e2 || "number" === e2 || "boolean" === e2;
  }
  function Ca(t2) {
    return Ma(t2) || Yr(t2) && t2.every(Ma) ? t2 : void 0;
  }
  function Ia(t2) {
    if (Xr.call(ba, t2)) return ba[t2];
    for (var e2 of ka) {
      var r2 = e2[1];
      if (e2[0].includes(t2)) return r2;
    }
    return _a.includes(t2) ? wa : void 0;
  }
  function Aa(t2, e2) {
    if (!ei(t2)) return null;
    var r2 = Sa(t2, "@type"), i2 = (function(t3) {
      return ("string" == typeof t3 ? [t3] : Yr(t3) ? t3 : []).filter(((t4) => "string" == typeof t4)).map(((t4) => t4.replace(/^https?:\/\/schema\.org\//, ""))).filter(((t4) => !!Ia(t4)));
    })(r2).filter(((t3) => !e2 || !e2.length || e2.includes(t3)));
    if (!i2.length) return null;
    var n2 = { "@type": "string" == typeof r2 ? i2[0] : i2 }, s2 = Ca(Sa(t2, "@id"));
    for (var a2 of (ri(s2) || (n2["@id"] = s2), pa)) {
      var o2 = Ca(Sa(t2, a2));
      ri(o2) || (n2[a2] = o2);
    }
    for (var u2 of i2) {
      var l2 = Ia(u2), h2 = function() {
        var e3 = Sa(t2, d2), r3 = l2[d2];
        if (true === r3) {
          var i3 = Ca(e3);
          ri(i3) || (n2[d2] = i3);
        } else if (Yr(e3)) {
          var s3 = e3.map(((t3) => Aa(t3, r3))).filter(ei);
          s3.length && (n2[d2] = s3);
        } else {
          var a3 = Aa(e3, r3);
          a3 && (n2[d2] = a3);
        }
      };
      for (var d2 of Object.keys(l2)) h2();
    }
    return n2;
  }
  function Ra(t2) {
    if (!ei(t2)) return null;
    var e2 = Sa(t2, "@context");
    if ("string" != typeof e2 || !/^https?:\/\/schema\.org\/?$/.test(e2)) return null;
    var i2 = Aa(t2);
    if (i2) return r({ "@context": va }, i2);
    var n2 = Sa(t2, "@graph");
    if (!Yr(n2)) return null;
    var s2 = n2.map(((t3) => Aa(t3))).filter(ei);
    return s2.length ? { "@context": va, "@graph": s2 } : null;
  }
  function Ta(t2) {
    var e2;
    return "SCRIPT" === t2.nodeName && "application/ld+json" === (null == (e2 = t2.getAttribute("type")) ? void 0 : e2.trim().toLowerCase());
  }
  function xa(t2, e2, r2) {
    if ("string" == typeof e2 ? t2.classList.contains(e2) : e2 && Array.from(t2.classList).some(((t3) => (e2.lastIndex = 0, e2.test(t3))))) return true;
    try {
      return !!r2 && t2.matches(r2);
    } catch (t3) {
      return false;
    }
  }
  function Ea(t2) {
    return Ta(t2) ? [t2] : t2.nodeType !== t2.ELEMENT_NODE ? [] : Array.from(t2.querySelectorAll("script")).filter(Ta);
  }
  function Oa(t2) {
    return ri(t2) ? void 0 : Math.round(t2);
  }
  function Fa(t2) {
    return ei(t2) ? t2.network_timing : t2;
  }
  var Da, La, Na = 943718.4, Pa = "[SessionRecording]", Ba = ki(Pa), $a = [Sn.MouseMove, Sn.MouseInteraction, Sn.Scroll, Sn.ViewportResize, Sn.Input, Sn.TouchMove, Sn.MediaInteraction, Sn.Drag], Wa = (t2) => ({ rrwebMethod: t2, enqueuedAt: Date.now(), attempt: 1 });
  function za() {
    var t2;
    return null == Zr || null == (t2 = Zr.__PosthogExtensions__) ? void 0 : t2.rrweb;
  }
  function ja() {
    var t2;
    return null == (t2 = za()) ? void 0 : t2.record;
  }
  function Ua(t2) {
    try {
      return JSON.stringify(t2);
    } catch (e2) {
      return JSON.stringify(t2, cs());
    }
  }
  function Ha(t2) {
    return Xs((function(t3, e2) {
      void 0 === e2 && (e2 = {});
      var r2 = Gs(), i2 = t3.length;
      r2.p(t3);
      var n2 = Vs(t3, e2, Qs(e2), 8), s2 = n2.length;
      return Js(n2, e2), Zs(n2, s2 - 8, r2.d()), Zs(n2, s2 - 4, i2), n2;
    })((function(t3, e2) {
      var r2 = t3.length;
      if ("undefined" != typeof TextEncoder) return new TextEncoder().encode(t3);
      for (var i2 = new gs(t3.length + (t3.length >>> 1)), n2 = 0, s2 = function(t4) {
        i2[n2++] = t4;
      }, a2 = 0; r2 > a2; ++a2) {
        if (n2 + 5 > i2.length) {
          var o2 = new gs(n2 + 8 + (r2 - a2 << 1));
          o2.set(i2), i2 = o2;
        }
        var u2 = t3.charCodeAt(a2);
        128 > u2 ? s2(u2) : 2048 > u2 ? (s2(192 | u2 >>> 6), s2(128 | 63 & u2)) : u2 > 55295 && 57344 > u2 ? (s2(240 | (u2 = 65536 + (1047552 & u2) | 1023 & t3.charCodeAt(++a2)) >>> 18), s2(128 | u2 >>> 12 & 63), s2(128 | u2 >>> 6 & 63), s2(128 | 63 & u2)) : (s2(224 | u2 >>> 12), s2(128 | u2 >>> 6 & 63), s2(128 | 63 & u2));
      }
      return Ls(i2, 0, n2);
    })(Ua(t2))));
  }
  function qa(t2) {
    return Ga.apply(this, arguments);
  }
  function Ga() {
    return Ga = e((function* (t2) {
      var e2 = Ua(t2), r2 = yield (function(t3, e3, r3) {
        return gi.apply(this, arguments);
      })(e2, yi.DEBUG, { rethrow: true });
      return Xs(new Uint8Array(yield r2.arrayBuffer()));
    })), Ga.apply(this, arguments);
  }
  var Va = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob, Za = false;
  function Ja(t2) {
    return Yr(t2) && 0 === t2.length ? Da = null != Da ? Da : Ha([]) : Ha(t2);
  }
  function Qa(t2) {
    return Xa.apply(this, arguments);
  }
  function Xa() {
    return (Xa = e((function* (t2) {
      return Yr(t2) && 0 === t2.length ? Da || (La = null != La ? La : qa([]).then(((t3) => (Da = t3, t3))).catch(((t3) => {
        throw Da = void 0, La = void 0, t3;
      }))) : qa(t2);
    }))).apply(this, arguments);
  }
  function Ka(t2) {
    return Va && !Za && (function(t3) {
      return t3.type === _n.FullSnapshot || t3.type === _n.IncrementalSnapshot && (t3.data.source === Sn.Mutation || t3.data.source === Sn.StyleSheetRule);
    })(t2);
  }
  function Ya(t2) {
    return { event: t2, size: fs(t2) };
  }
  function to(t2, e2) {
    return r({}, t2, { data: e2, cv: "2024-10" });
  }
  function eo(t2, e2) {
    return r({}, t2, { cv: "2024-10", data: r({}, t2.data, e2) });
  }
  function ro(t2) {
    try {
      if (t2.type === _n.FullSnapshot) return Ya(to(t2, Ha(t2.data)));
      if (t2.type === _n.IncrementalSnapshot && t2.data.source === Sn.Mutation) return Ya(eo(t2, { texts: Ja(t2.data.texts), attributes: Ja(t2.data.attributes), removes: Ja(t2.data.removes), adds: Ja(t2.data.adds) }));
      if (t2.type === _n.IncrementalSnapshot && t2.data.source === Sn.StyleSheetRule) return Ya(eo(t2, { adds: t2.data.adds ? Ha(t2.data.adds) : void 0, removes: t2.data.removes ? Ha(t2.data.removes) : void 0 }));
    } catch (t3) {
      Ba.error("could not compress event - will use uncompressed event", t3);
    }
    return { event: t2, size: vs(t2) };
  }
  function io() {
    return (io = e((function* (t2) {
      try {
        if (t2.type === _n.FullSnapshot) return Ya(to(t2, yield qa(t2.data)));
        if (t2.type === _n.IncrementalSnapshot && t2.data.source === Sn.Mutation) {
          var e2 = yield Promise.all([Qa(t2.data.texts), Qa(t2.data.attributes), Qa(t2.data.removes), Qa(t2.data.adds)]);
          return Ya(eo(t2, { texts: e2[0], attributes: e2[1], removes: e2[2], adds: e2[3] }));
        }
        if (t2.type === _n.IncrementalSnapshot && t2.data.source === Sn.StyleSheetRule) {
          var r2 = yield Promise.all([t2.data.adds ? qa(t2.data.adds) : void 0, t2.data.removes ? qa(t2.data.removes) : void 0]);
          return Ya(eo(t2, { adds: r2[0], removes: r2[1] }));
        }
      } catch (e3) {
        return ((t3) => {
          if (!t3 || "object" != typeof t3) return false;
          var e4 = "name" in t3 ? String(t3.name) : "";
          return ((t4) => !(!t4 || "object" != typeof t4) && "NotReadableError" === ("name" in t4 ? String(t4.name) : ""))(t3) || e4 === vi;
        })(e3) && (Za = true), Ba.error("could not compress event asynchronously - trying synchronous compression", e3), ro(t2);
      }
      return { event: t2, size: vs(t2) };
    }))).apply(this, arguments);
  }
  function no(t2, e2) {
    return t2.type === _n.Custom && t2.data.tag === e2;
  }
  function so(t2) {
    return no(t2, "sessionIdle");
  }
  function ao(t2) {
    return no(t2, "$session_ending");
  }
  function oo(t2) {
    return no(t2, "$session_starting");
  }
  class uo {
    get sessionId() {
      return this.Pe;
    }
    get Ne() {
      if (!this._instance.sessionManager) throw new Error(Pa + " must be started with a valid sessionManager.");
      return this._instance.sessionManager;
    }
    get Fe() {
      return this._instance.config.session_recording.session_idle_threshold_ms || 3e5;
    }
    get qe() {
      return ua(this._instance.get_property(xn), this.sessionId);
    }
    get _e() {
      var t2, e2 = null == (t2 = this.je) ? void 0 : t2.sampleRate;
      return ai(e2) ? e2 : null;
    }
    get Be() {
      var t2, e2;
      return null !== (t2 = null == (e2 = this.He) ? void 0 : e2.getMinimumDuration(this.sessionId)) && void 0 !== t2 ? t2 : null;
    }
    constructor(t2, e2) {
      this.$e = "/s/", this._forceAllowLocalhostNetworkCapture = false, this.Ue = void 0, this.ze = false, this.We = Date.now(), this.Ve = false, this.Ze = [], this.Ge = "unknown", this.Qe = 0, this.Je = 0, this.Ye = 0, this.Ke = 0, this.Xe = false, this.et = false, this.tt = false, this.rt = false, this.it = false, this.nt = false, this.ot = false, this.st = false, this.ut = false, this.ht = false, this.ct = false, this.dt = false, this.vt = [], this.ft = void 0, this.yt = void 0, this.bt = [], this.wt = 0, this.kt = 0, this._t = false, this.St = void 0, this.Ie = void 0, this.xt = void 0, this.Ct = void 0, this.Mt = void 0, this.Tt = (t3, e3, r3) => {
        var i3, n2, s2;
        if (r3 && (t3 !== this.Pe || e3 !== this.It)) {
          var a2, o2 = !r3.noSessionId && (r3.activityTimeout || r3.sessionPastMaximumLength), u2 = this.Pe, l2 = this.It;
          if (o2 && this.Le("$session_ending", { currentSessionId: u2, currentWindowId: l2, nextSessionId: t3, nextWindowId: e3, changeReason: r3, lastActivityTimestamp: this.We, flushed_size: null == (a2 = this.Rt) ? void 0 : a2.currentTrackedSize(u2) }), null == (i3 = this._instance.persistence) || i3.unregister(Pn), this.ot = false, null == (n2 = za()) || null == n2.resetMaxDepthState || n2.resetMaxDepthState(), this.Le("$session_id_change", { sessionId: t3, windowId: e3, changeReason: r3 }), this.At(), !(false === this.Ge && this.isStarted || this.Pe === t3 && this.It === e3)) {
            var h2 = this.Pe !== t3 && false !== this.Ge;
            this.Ge = "unknown", this.Et(h2);
          }
          o2 && this.Le("$session_starting", { previousSessionId: u2, previousWindowId: l2, nextSessionId: t3, nextWindowId: e3, changeReason: r3, lastActivityTimestamp: this.We }), null == (s2 = this.He) || s2.makeSamplingDecisions(t3);
        }
      }, this.Lt = () => {
        var t3;
        return (null == (t3 = this._instance.persistence) ? void 0 : t3.props[En]) === this.Pe;
      }, this.Ot = () => {
        var t3, e3;
        if (0 === this.Dt.data.length) return null;
        var r3 = null == (t3 = this.Dt.data[0]) ? void 0 : t3.timestamp, i3 = null == (e3 = this.Dt.data[this.Dt.data.length - 1]) ? void 0 : e3.timestamp;
        return ai(r3) && ai(i3) ? i3 - r3 : null;
      }, this.Pt = () => {
        var t3, e3, r3 = this.Be;
        if (!ai(r3)) return false;
        if (null === (t3 = null == (e3 = this._instance.config.session_recording) ? void 0 : e3.strictMinimumDuration) || void 0 === t3 || !t3) {
          var i3 = this.Nt;
          return ai(i3) && i3 >= 0 && r3 > i3;
        }
        if (this.Lt()) return false;
        var n2, s2 = this.Ot();
        return !!ni(s2) || r3 > s2 || (null == (n2 = this._instance.persistence) || n2.register({ [En]: this.Pe }), false);
      }, this.Ft = () => {
        this.status !== qn ? (this.Xe && this.et && this.qt && !this.tt && (this.Xe = false), this.jt(), this.Bt()) : this.Ht();
      }, this.$t = () => {
        this.Ft();
      }, this.Ut = () => {
        this.Le("browser offline", {});
      }, this.zt = () => {
        this.Le("browser online", {});
      }, this.Wt = () => {
        null != qr && qr.visibilityState && ("visible" === qr.visibilityState && (this.qt = true), this.Le("window " + qr.visibilityState, {}));
      }, this._instance = t2, this.qt = null == e2 || e2;
      var r2 = this.Ne.checkAndGetSessionAndWindowId(), i2 = r2.windowId;
      this.Pe = r2.sessionId, this.It = i2, this.te = new os(this._instance), this.X = new as(this._instance), this.ee = new us(this._instance), this.Dt = this.Ht(), this.Ne.sessionTimeoutMs > this.Fe || Ba.warn("session_idle_threshold_ms (" + this.Fe + ") is greater than the session timeout (" + this.Ne.sessionTimeoutMs + "). Session will never be detected as idle"), this.Rt = new Ys(this._instance);
    }
    setDocumentWasEverVisible(t2) {
      t2 && (this.qt = true);
    }
    get Vt() {
      var t2, e2, r2, i2, n2, s2, a2, o2, u2, l2 = null == (t2 = this.je) ? void 0 : t2.masking, h2 = { maskAllInputs: null == (e2 = this._instance.config.session_recording) ? void 0 : e2.maskAllInputs, maskTextSelector: null == (r2 = this._instance.config.session_recording) ? void 0 : r2.maskTextSelector, blockSelector: null == (i2 = this._instance.config.session_recording) ? void 0 : i2.blockSelector, maskAllElementAttributes: null == (n2 = this._instance.config.session_recording) ? void 0 : n2.maskAllElementAttributes }, d2 = null !== (s2 = null == h2 ? void 0 : h2.maskAllInputs) && void 0 !== s2 ? s2 : null == l2 ? void 0 : l2.maskAllInputs, c2 = null !== (a2 = null == h2 ? void 0 : h2.maskTextSelector) && void 0 !== a2 ? a2 : null == l2 ? void 0 : l2.maskTextSelector, v2 = null !== (o2 = null == h2 ? void 0 : h2.blockSelector) && void 0 !== o2 ? o2 : null == l2 ? void 0 : l2.blockSelector, f2 = null !== (u2 = null == h2 ? void 0 : h2.maskAllElementAttributes) && void 0 !== u2 ? u2 : null == l2 ? void 0 : l2.maskAllElementAttributes;
      return ri(d2) && ri(c2) && ri(v2) && ri(f2) ? void 0 : { maskAllInputs: null == d2 || d2, maskTextSelector: c2, blockSelector: v2, maskAllElementAttributes: f2 };
    }
    Zt() {
      var t2;
      if (!this.ut) {
        var e2 = null == (t2 = this.je) ? void 0 : t2.masking;
        if (!si(e2)) {
          var r2 = this._instance.config.session_recording, i2 = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter(((t3) => {
            var i3 = null == r2 ? void 0 : r2[t3], n2 = e2[t3];
            return !ri(i3) && i3 !== n2;
          }));
          0 !== i2.length && (this.ut = true, Ba.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + i2.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", { client: { maskAllInputs: null == r2 ? void 0 : r2.maskAllInputs, maskTextSelector: null == r2 ? void 0 : r2.maskTextSelector, blockSelector: null == r2 ? void 0 : r2.blockSelector, maskAllElementAttributes: null == r2 ? void 0 : r2.maskAllElementAttributes }, project: e2 }));
        }
      }
    }
    get Gt() {
      var t2;
      return li(null == (t2 = this._instance.config.session_recording.canvasCapture) ? void 0 : t2.resolutionScale, 0.1, 1, ki("canvas recording resolution scale"), 1);
    }
    get Qt() {
      var t2, e2, r2, i2, n2, s2, a2, o2 = this._instance.config.session_recording.captureCanvas, u2 = null == (t2 = this.je) ? void 0 : t2.canvasRecording, l2 = null !== (e2 = null !== (r2 = null == o2 ? void 0 : o2.recordCanvas) && void 0 !== r2 ? r2 : null == u2 ? void 0 : u2.enabled) && void 0 !== e2 && e2, h2 = null !== (i2 = null !== (n2 = null == o2 ? void 0 : o2.canvasFps) && void 0 !== n2 ? n2 : null == u2 ? void 0 : u2.fps) && void 0 !== i2 ? i2 : 4, d2 = null !== (s2 = null !== (a2 = null == o2 ? void 0 : o2.canvasQuality) && void 0 !== a2 ? a2 : null == u2 ? void 0 : u2.quality) && void 0 !== s2 ? s2 : 0.4;
      if ("string" == typeof d2) {
        var c2 = parseFloat(d2);
        d2 = isNaN(c2) ? 0.4 : c2;
      }
      return { enabled: l2, fps: li(h2, 0, 12, ki("canvas recording fps"), 4), quality: li(d2, 0, 1, ki("canvas recording quality"), 0.4) };
    }
    get Jt() {
      var t2, e2 = !(null == (t2 = this.je) || !t2.consoleLogRecordingEnabled), r2 = this._instance.config.enable_recording_console_log;
      return null != r2 ? r2 : e2;
    }
    get Yt() {
      var t2, e2, r2, i2 = null == (t2 = this.je) ? void 0 : t2.networkPayloadCapture, n2 = { recordHeaders: null == (e2 = this._instance.config.session_recording) ? void 0 : e2.recordHeaders, recordBody: null == (r2 = this._instance.config.session_recording) ? void 0 : r2.recordBody }, s2 = (null == n2 ? void 0 : n2.recordHeaders) || (null == i2 ? void 0 : i2.recordHeaders), a2 = (null == n2 ? void 0 : n2.recordBody) || (null == i2 ? void 0 : i2.recordBody), o2 = Fa(this._instance.config.capture_performance), u2 = Fa(null == i2 ? void 0 : i2.capturePerformance), l2 = !!(oi(o2) ? o2 : u2);
      return s2 || a2 || l2 ? { recordHeaders: s2, recordBody: a2, recordPerformance: l2 } : void 0;
    }
    Kt() {
      var t2, e2, i2 = [], n2 = null == (t2 = Zr.__PosthogExtensions__) || null == (t2 = t2.rrwebPlugins) ? void 0 : t2.getRecordConsolePlugin;
      n2 && this.Jt && i2.push(n2());
      var s2 = null == (e2 = Zr.__PosthogExtensions__) || null == (e2 = e2.rrwebPlugins) ? void 0 : e2.getRecordNetworkPlugin;
      if (this.Yt && ti(s2)) if (!Mi.includes(Gr.hostname) || this._forceAllowLocalhostNetworkCapture) {
        var a2 = ti(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
        i2.push(s2(((t3, e3, i3) => {
          var n3, s3 = { payloadSizeLimitBytes: ji.payloadSizeLimitBytes, performanceEntryTypeToObserve: [...ji.performanceEntryTypeToObserve], payloadHostDenyList: [...e3.payloadHostDenyList || [], ...ji.payloadHostDenyList] }, a3 = false !== t3.session_recording.recordHeaders && e3.recordHeaders, o2 = false !== t3.session_recording.recordBody && e3.recordBody, u2 = false !== t3.capture_performance && e3.recordPerformance, l2 = (n3 = zi(s3), (t4) => (null != t4 && t4.requestBody && (t4.requestBody = Zi(t4.requestBody, t4.requestHeaders, n3, "Request")), null != t4 && t4.responseBody && (t4.responseBody = Zi(t4.responseBody, t4.responseHeaders, n3, "Response")), t4)), h2 = (e4) => {
            return l2(((t4, e5, r3) => {
              var i4;
              if (null == r3 || !r3(t4.name)) {
                var n4 = Ci(t4.name), s4 = 0 === e5.indexOf("http") ? null == (i4 = Ci(e5)) ? void 0 : i4.pathname : e5;
                "/" === s4 && (s4 = "");
                var a4 = null == n4 ? void 0 : n4.pathname.replace(s4 || "", "");
                if (!(n4 && a4 && Vi.some(((t5) => 0 === a4.indexOf(t5))))) return t4;
              }
            })((Gi((r2 = e4).requestHeaders), Gi(r2.responseHeaders), r2), t3.api_host, i3));
            var r2;
          }, d2 = ti(t3.session_recording.maskNetworkRequestFn);
          return d2 && ti(t3.session_recording.maskCapturedNetworkRequestFn) && wi.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored."), d2 && (t3.session_recording.maskCapturedNetworkRequestFn = (e4) => {
            var i4 = t3.session_recording.maskNetworkRequestFn({ url: e4.name });
            return !i4 && e4.isInitial ? i4 : r({}, e4, { name: null == i4 ? void 0 : i4.url });
          }), s3.maskRequestFn = ti(t3.session_recording.maskCapturedNetworkRequestFn) ? (e4) => {
            var r2 = h2(e4);
            if (r2) {
              var i4 = r2.isInitial ? { name: "", entryType: r2.entryType, startTime: r2.startTime, duration: r2.duration, endTime: r2.endTime, timeOrigin: r2.timeOrigin, timestamp: r2.timestamp, isInitial: true } : void 0, n4 = null == t3.session_recording.maskCapturedNetworkRequestFn ? void 0 : t3.session_recording.maskCapturedNetworkRequestFn(r2);
              return si(n4) && i4 ? (Qi.add(i4), i4) : null != n4 ? n4 : void 0;
            }
          } : (t4) => (function(t5) {
            if (!ri(t5)) return t5.requestBody = Ji(t5.requestBody, "Request"), t5.responseBody = Ji(t5.responseBody, "Response"), t5;
          })(h2(t4)), r({}, ji, s3, { recordHeaders: a3, recordBody: o2, recordPerformance: u2, recordInitialRequests: u2, streamNetworkBody: true === t3.session_recording.streamNetworkBody });
        })(this._instance.config, this.Yt, a2)));
      } else Ba.info("NetworkCapture not started because we are on localhost.");
      return i2;
    }
    Xt(t2) {
      return this._instance.config.disable_capture_url_hashes ? di(t2) : t2;
    }
    er(t2, e2) {
      void 0 === e2 && (e2 = false);
      var r2 = e2 ? di(t2) : this.Xt(t2), i2 = this._instance.config.mask_personal_data_properties ? [...da, ...this._instance.config.custom_personal_data_properties || []] : [];
      return this.tr((function(t3, e3, r3) {
        if (!t3 || !e3 || !e3.length) return t3;
        for (var i3 = t3.split("#"), n2 = i3[1], s2 = (i3[0] || "").split("?"), a2 = s2[1], o2 = s2[0], u2 = (a2 || "").split("&"), l2 = [], h2 = 0; u2.length > h2; h2++) {
          var d2 = u2[h2].split("=");
          Yr(d2) && (e3.includes(d2[0]) ? l2.push(d2[0] + "=<masked>") : l2.push(u2[h2]));
        }
        var c2 = o2;
        return null != a2 && (c2 += "?" + l2.join("&")), null != n2 && (c2 += "#" + n2), c2;
      })(r2, i2));
    }
    tr(t2) {
      var e2 = this._instance.config.session_recording;
      if (e2.maskCapturedNetworkRequestFn) {
        var r2, i2 = e2.maskCapturedNetworkRequestFn({ name: t2 });
        return null !== (r2 = null == i2 ? void 0 : i2.name) && void 0 !== r2 ? r2 : null == i2 ? void 0 : i2.url;
      }
      if (e2.maskNetworkRequestFn) {
        var n2 = e2.maskNetworkRequestFn({ url: t2 });
        return null == n2 ? void 0 : n2.url;
      }
      return t2;
    }
    rr(t2) {
      try {
        return t2.rrwebMethod(), true;
      } catch (e2) {
        return 10 > this.Ze.length ? this.Ze.push({ enqueuedAt: t2.enqueuedAt || Date.now(), attempt: t2.attempt + 1, rrwebMethod: t2.rrwebMethod }) : Ba.warn("could not emit queued rrweb event.", e2, t2), false;
      }
    }
    Le(t2, e2) {
      return this.rr(Wa((() => ja().addCustomEvent(t2, e2))));
    }
    ir() {
      var t2;
      return this.ze && true === (null == (t2 = this._instance.config.session_recording) ? void 0 : t2.captureJsonLd) && !this.X.urlBlocked && true !== this.Ge;
    }
    nr(t2) {
      if (!this.ir()) return false;
      try {
        var e2 = ja();
        return !!e2 && (e2.addCustomEvent("$json_ld", t2), this.ir());
      } catch (t3) {
        return false;
      }
    }
    ar(t2) {
      void 0 === t2 && (t2 = false), Promise.resolve().then((() => {
        var e2;
        return null == (e2 = this.sr) ? void 0 : e2.scan(t2);
      }));
    }
    ur() {
      try {
        if (this._instance.config.capture_pageview || !Ur) return;
        var t2 = new URL(Ur.location.href), e2 = this.er(t2.origin + t2.pathname + t2.search);
        this.lr !== e2 && (this.lr = e2, this.Le("$url_changed", { href: e2 }));
      } catch (t3) {
      }
    }
    hr() {
      if (this.Ze.length) {
        var t2 = [...this.Ze];
        this.Ze = [], t2.forEach(((t3) => {
          Date.now() - t3.enqueuedAt > 2e3 || this.rr(t3);
        }));
      }
    }
    Ce() {
      return this.rr(Wa((() => ja().takeFullSnapshot())));
    }
    get cr() {
      var t2, e2, r2;
      if (null != (t2 = this.He) && t2.hasPendingTriggers(this.sessionId) && !["sampled", "active"].includes(this.status)) {
        var i2, n2 = null == (i2 = this._instance.config.session_recording) ? void 0 : i2.trigger_pending_buffer_interval_millis;
        return ai(n2) && Number.isFinite(n2) && n2 >= 1e3 && 36e5 >= n2 ? n2 : 6e4;
      }
      return null !== (e2 = null == (r2 = this._instance.config.session_recording) ? void 0 : r2.full_snapshot_interval_millis) && void 0 !== e2 ? e2 : 3e5;
    }
    dr() {
      if (this.vr && clearInterval(this.vr), true !== this.Ge) {
        var t2 = this.cr;
        t2 && (this.vr = setInterval((() => {
          this.Ce();
        }), t2));
      }
    }
    Me(t2) {
      "event" === t2 && this.pr(), !this.X.urlBlocked && ["sampled", "active"].includes(this.status) && this.dr();
    }
    gr() {
      var t2;
      this.X.urlBlocked || (this.X.urlBlocked = true, null == (t2 = this.sr) || t2.scan(), clearInterval(this.vr), Ba.info("recording paused due to URL blocker"), this.Le("recording paused", { reason: "url blocker" }));
    }
    mr() {
      var t2;
      this.X.urlBlocked && (null == (t2 = this.sr) || t2.scan(), this.X.urlBlocked = false, this.Ce(), this.ar(), this.dr(), this.Le("recording resumed", { reason: "left blocked url" }), Ba.info("recording resumed"));
    }
    yr(t2, e2) {
      var r2;
      if ("event" === t2 && this.pr(), !this.Ve && null != (r2 = this.He) && r2.hasPendingTriggers(this.sessionId)) {
        this.Ve = true;
        try {
          var i2, n2;
          null == (i2 = this._instance.persistence) || i2.register({ ["url" === t2 ? On : Fn]: this.sessionId }), null == (n2 = this.He) || n2.updateActiveTriggers(this.sessionId), this.Me(), this.Bt(), this.xe(t2 + "_trigger_matched", { ["url" === t2 ? "matchedUrl" : "matchedEvent"]: e2 });
        } finally {
          this.Ve = false;
        }
      }
    }
    get isStarted() {
      return !!this.Ue;
    }
    get je() {
      var t2 = this._instance.get_property(Mn);
      if (t2) {
        var e2;
        try {
          e2 = ei(t2) ? t2 : JSON.parse(t2);
        } catch (t3) {
          return void Ba.warn("persisted remote config for session recording is invalid and will be ignored", t3);
        }
        if (!this.isStarted) {
          var r2, i2, n2 = null !== (r2 = e2.cache_timestamp) && void 0 !== r2 ? r2 : Date.now();
          if (Date.now() - n2 > 36e5) return Ba.info("persisted remote config for session recording is stale and will be ignored", { cacheTimestamp: n2, persistedConfig: t2 }), void (null == (i2 = this._instance.persistence) || i2.unregister(Mn));
        }
        return e2;
      }
    }
    br(t2, e2, r2) {
      this._instance.get_property(t2) && (e2(), r2());
    }
    start(t2) {
      var e2, r2, i2 = this.je;
      if (i2) {
        this.isStarted || (this.Xe = false !== this.Ge && !this.rt, this.rt = false, this.et = this.Xe, this.tt = false), this._t && (this.wr(), this.Ht());
        var n2 = this.Ne.checkAndGetSessionAndWindowId(), s2 = n2.windowId;
        this.Pe = n2.sessionId, this.It = s2, null == (e2 = this._instance.persistence) || e2.unregister(Pn), null != i2 && i2.endpoint && (this.$e = null == i2 ? void 0 : i2.endpoint), this.He = 2 === (null == i2 ? void 0 : i2.version) && (null == i2 ? void 0 : i2.triggerGroups) && i2.triggerGroups.length > 0 ? new ha(this._instance, this.X, this.xe.bind(this), this.Le.bind(this), this.Me.bind(this)) : new la(this._instance, this.X, this.ee, this.te, this.xe.bind(this), this.Ce.bind(this), this.Me.bind(this)), this.He.onRemoteConfig(i2), null == (r2 = this.Ie) || r2.call(this), this.Ie = this.He.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((t3, e3) => this.yr(t3, e3))), this.br(In, (() => {
          this.overrideSampling();
        }), (() => {
          var t3;
          return null == (t3 = this._instance.persistence) ? void 0 : t3.unregister(In);
        })), this.br(An, (() => {
          this.overrideLinkedFlag();
        }), (() => {
          var t3;
          return null == (t3 = this._instance.persistence) ? void 0 : t3.unregister(An);
        })), this.br(Tn, (() => {
          this.overrideTrigger("event");
        }), (() => {
          var t3;
          return null == (t3 = this._instance.persistence) ? void 0 : t3.unregister(Tn);
        })), this.br(Rn, (() => {
          this.overrideTrigger("url");
        }), (() => {
          var t3;
          return null == (t3 = this._instance.persistence) ? void 0 : t3.unregister(Rn);
        })), this.He.makeSamplingDecisions(this.sessionId), this.kr(), this.it || (Si(Ur, "beforeunload", this.Ft), Si(Ur, "pagehide", this.$t), Si(Ur, "offline", this.Ut), Si(Ur, "online", this.zt), Si(qr, "visibilitychange", this.Wt), !this.xt && ti(this.Ne.onSessionId) && (this.xt = this.Ne.onSessionId(this.Tt)), !this.Ct && ti(this.Ne.on) ? this.Ct = this.Ne.on("forcedIdleReset", (() => {
          this.At(), this.Ge = "unknown", this.stop(), this.Mt = this.Ne.onSessionId(((t3, e3, r3) => {
            var i3;
            null == (i3 = this.Mt) || i3.call(this), this.Mt = void 0, this.Tt(t3, e3, r3);
          }));
        })) : ti(this.Ne.on) || Ba.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), si(this.St) && (this.St = this._instance.on("eventCaptured", ((t3) => {
          try {
            if ("$pageview" === t3.event) {
              var e3 = null != t3 && t3.properties.$current_url ? this.er(t3.properties.$current_url) : "";
              if (!e3) return;
              this.Le("$pageview", { href: e3 });
            }
          } catch (t4) {
            Ba.error("Could not add $pageview to rrweb session", t4);
          }
        }))), this.status === Hn && this.xe(t2 || "recording_initialized"));
      } else Ba.info("remote config must be stored in persistence before recording can start");
    }
    _r() {
      var t2, e2, r2, i2, n2, s2;
      null == Ur || Ur.removeEventListener("beforeunload", this.Ft), null == Ur || Ur.removeEventListener("pagehide", this.$t), null == Ur || Ur.removeEventListener("offline", this.Ut), null == Ur || Ur.removeEventListener("online", this.zt), null == qr || qr.removeEventListener("visibilitychange", this.Wt), clearInterval(this.vr), this.Sr(), null == (t2 = this.St) || t2.call(this), this.St = void 0, null == (e2 = this.Ie) || e2.call(this), this.Ie = void 0, null == (r2 = this.xt) || r2.call(this), this.xt = void 0, null == (i2 = this.Ct) || i2.call(this), this.Ct = void 0, null == (n2 = this.Mt) || n2.call(this), this.Mt = void 0, null == (s2 = this.He) || s2.stop(), this.Cr(), this.wr();
    }
    wr() {
      this.kt += 1, this.bt = [], this.wt = 0, this.Mr = void 0, this._t = false;
    }
    Cr() {
      var t2, e2, r2;
      null == (t2 = this.Tr) || t2.stop(), this.Ze = [], null == (e2 = this.sr) || e2.stop(), this.sr = void 0, this.ze = false, null == (r2 = this.Ue) || r2.call(this), this.Ue = void 0;
    }
    Ir() {
      if (!this.Mr || 0 === this.wt) return false;
      if (this._t) return true;
      this._t = true;
      var t2 = this.kt;
      return this.Sr(), this.Cr(), this.Mr.catch((() => {
      })).then((() => {
        t2 === this.kt && (this._t = false, this.Bt(), this.Ht(), this._r(), Ba.info("stopped"));
      })).catch((() => {
        this._t = false, this._r(), Ba.info("stopped");
      })), true;
    }
    stop() {
      this.Cr(), this.Ir() || (this.Bt(), this.Ht(), this._r(), Ba.info("stopped"));
    }
    Et(t2) {
      var e2;
      this.stop(), this.Rr = void 0, this.Ar = void 0, this.Je = 0, this.Ye = 0, this.Ke = 0, null == (e2 = za()) || null == e2.resetSnapshotCostState || e2.resetSnapshotCostState(), this.start("session_id_changed"), this.Xe = t2, this.et = false;
    }
    pr() {
      this.isStarted || (this.rt = true), this.Xe && (this.Xe = false, this.et = false, this.tt && (this.tt = false, this.Ce()), this.Er());
    }
    discard(t2) {
      var e2 = (void 0 === t2 ? {} : t2).discardProducerEvents;
      void 0 !== e2 && e2 && (this.Ht(), this.Cr()), this.Ht(), this._r(), Ba.info("discarded");
    }
    Lr(t2, e2, r2, i2, n2) {
      var s2 = { $snapshot_bytes: r2, $snapshot_data: e2, $session_id: i2, $window_id: n2 };
      this.status !== jn ? (this.Or(t2, i2), this.Dr(s2)) : this.Ht();
    }
    Pr() {
      try {
        this.Nr();
      } catch (t2) {
        this.st || (this.st = true, Ba.error("could not track full snapshot cost", t2));
      }
    }
    Nr() {
      var t2, e2 = null == (t2 = za()) || null == t2.getLastSnapshotCost ? void 0 : t2.getLastSnapshotCost();
      e2 && e2 !== this.Ar && (this.Ar = e2, this.Rr && this.Rr.durationMs >= e2.durationMs || (this.Rr = e2), 500 > e2.durationMs || Ba.warn("full snapshot was slow, the page may have been unresponsive while it ran", { durationMs: Math.round(e2.durationMs), stylesheetMs: Math.round(e2.stylesheetMs), nodeCount: e2.nodeCount, cssRuleCount: e2.cssRuleCount, nonDeferrableCssRuleCount: e2.nonDeferrableCssRuleCount, deferredStylesheetCount: e2.deferredStylesheetCount }));
    }
    Or(t2, e2) {
      t2.type !== _n.FullSnapshot ? t2.type === _n.IncrementalSnapshot && (ri(this.ft) || this.ft === e2 || this.yt === e2 || (this.yt = e2, Ba.info("incremental snapshot for a session with no full snapshot - requesting one", { sessionId: e2 }), this.Ce())) : this.ft = e2;
    }
    Fr(t2) {
      t2.counted && t2.generation === this.kt && (this.wt = Math.max(0, this.wt - 1)), t2.counted = false, this.bt = this.bt.filter(((e2) => e2 !== t2));
    }
    qr(t2, e2, r2) {
      t2.processed || t2.generation !== this.kt || (t2.processed = true, this.Lr(t2.event, e2, r2, t2.targetSessionId, t2.targetWindowId));
    }
    jr(t2) {
      try {
        var e2 = t2.compressionEnabled ? ro(t2.event) : { event: t2.event, size: vs(t2.event) };
        this.qr(t2, e2.event, e2.size);
      } finally {
        this.Fr(t2);
      }
    }
    jt() {
      [...this.bt].forEach(((t2) => {
        this.jr(t2);
      }));
    }
    Br(t2, r2, i2, n2) {
      var s2 = this, a2 = { event: t2, compressionEnabled: r2, targetSessionId: i2, targetWindowId: n2, generation: this.kt, processed: false, counted: true };
      this.bt.push(a2), this.wt += 1;
      var o2 = (function() {
        var i3 = e((function* () {
          try {
            if (a2.processed) return;
            var e2, i4;
            try {
              var n3 = r2 ? Ka(t2) ? yield (function(t3) {
                return io.apply(this, arguments);
              })(t2) : ro(t2) : { event: t2, size: vs(t2) };
              e2 = n3.event, i4 = n3.size;
            } catch (r3) {
              Ba.error("could not process queued compression event - will use uncompressed event", r3), e2 = t2, i4 = vs(t2);
            }
            s2.qr(a2, e2, i4);
          } finally {
            s2.Fr(a2);
          }
        }));
        return function() {
          return i3.apply(this, arguments);
        };
      })();
      this.Mr = this.Mr ? this.Mr.catch((() => {
      })).then(o2) : o2();
    }
    onRRwebEmit(t2) {
      var e2, r2, i2, n2, s2, a2, o2, u2, l2;
      if (this._instance.sessionManager && (this.hr(), t2 && ei(t2))) {
        if (t2.type === _n.Meta) {
          var h2 = this.er(t2.data.href);
          if (this.lr = h2, !h2) return;
          t2.data.href = h2;
        } else this.ur();
        if (null == (e2 = this.He) || e2.checkUrlTriggers(this.sessionId, (() => this.gr()), (() => this.mr()), ((t3, e3) => this.yr(t3, e3))), !this.X.urlBlocked || (d2 = t2).type === _n.Custom && "recording paused" === d2.data.tag) {
          var d2, c2, v2, f2;
          t2.type === _n.FullSnapshot && (null != (c2 = za()) && null != c2.wasMaxDepthReached && c2.wasMaxDepthReached() && (this.ot = true), this.Pr(), Promise.resolve().then((() => this.Pr())), this.dr(), null == (v2 = this.Tr) || v2.reset(), null == (f2 = this._instance.persistence) || f2.register_once({ [Pn]: t2.timestamp }, void 0));
          var p2 = t2.type === _n.FullSnapshot && (null == (r2 = this.He) ? void 0 : r2.hasPendingTriggers(this.sessionId));
          p2 && this.Hr();
          var g2 = this.Tr ? this.Tr.throttleMutations(t2) : t2;
          if (g2) {
            var m2 = (function(t3) {
              var e3 = t3;
              if (e3 && ei(e3) && 6 === e3.type && ei(e3.data) && "rrweb/console@1" === e3.data.plugin) {
                e3.data.payload.payload.length > 10 && (e3.data.payload.payload = e3.data.payload.payload.slice(0, 10), e3.data.payload.payload.push("...[truncated]"));
                for (var r3 = [], i3 = 0; e3.data.payload.payload.length > i3; i3++) r3.push(e3.data.payload.payload[i3] && e3.data.payload.payload[i3].length > 2e3 ? e3.data.payload.payload[i3].slice(0, 2e3) + "...[truncated]" : e3.data.payload.payload[i3]);
                return e3.data.payload.payload = r3, t3;
              }
              return t3;
            })(g2), y2 = (function(t3) {
              return ao(t3) ? t3.data.payload : null;
            })(m2), b2 = (function(t3) {
              return oo(t3) ? t3.data.payload : null;
            })(m2), w2 = (function(t3) {
              return so(t3) ? t3.data.payload : null;
            })(m2);
            y2 || b2 ? null != y2 && y2.lastActivityTimestamp && (m2.timestamp = y2.lastActivityTimestamp) : null != w2 && w2.sessionId || this.$r(m2), t2.type === _n.FullSnapshot && (this.vt.push([this.Pe, t2.timestamp]), this.vt.length > 6 && (this.vt = this.vt.slice(-6)));
            var k2 = null !== (i2 = null !== (n2 = null !== (s2 = null == y2 ? void 0 : y2.currentSessionId) && void 0 !== s2 ? s2 : null == b2 ? void 0 : b2.nextSessionId) && void 0 !== n2 ? n2 : null == w2 ? void 0 : w2.sessionId) && void 0 !== i2 ? i2 : this.Pe, _2 = null !== (a2 = null !== (o2 = null !== (u2 = null == y2 ? void 0 : y2.currentWindowId) && void 0 !== u2 ? u2 : null == b2 ? void 0 : b2.nextWindowId) && void 0 !== o2 ? o2 : null == w2 ? void 0 : w2.windowId) && void 0 !== a2 ? a2 : this.It;
            if (true !== this.Ge || (function(t3) {
              return so(t3) || ao(t3) || oo(t3);
            })(m2)) {
              m2.type === _n.FullSnapshot && (this.Qe = 0), w2 && (m2.timestamp = w2.lastActivityTimestamp + w2.threshold);
              var S2 = this.ze;
              this.ze = true, p2 ? this.ar(true) : S2 || this.ar();
              var M2 = null === (l2 = this._instance.config.session_recording.compress_events) || void 0 === l2 || l2;
              if (this.wt > 0 || M2 && Ka(m2)) this.Br(m2, M2, k2, _2);
              else {
                var C2 = M2 ? ro(m2) : { event: m2, size: vs(m2) };
                this.Lr(m2, C2.event, C2.size, k2, _2);
              }
            } else (function(t3) {
              return t3.type === _n.FullSnapshot || t3.type === _n.Meta || t3.type === _n.IncrementalSnapshot && t3.data.source !== Sn.CanvasMutation;
            })(m2) && this.Qe++;
          } else true === this.Ge && this.Qe++;
        }
      }
    }
    get status() {
      return this.He ? this.He.getStatus({ instance: this._instance, sessionId: this.sessionId, isSampled: this.qe, rrwebError: this.it, urlTriggerMatching: this.X, eventTriggerMatching: this.ee, linkedFlagMatching: this.te, remoteConfig: this.je }) : jn;
    }
    log(t2, e2) {
      var r2;
      void 0 === e2 && (e2 = "log"), null == (r2 = this._instance.sessionRecording) || r2.onRRwebEmit({ type: 6, data: { plugin: "rrweb/console@1", payload: { level: e2, trace: [], payload: [JSON.stringify(t2)] } }, timestamp: Date.now() });
    }
    overrideLinkedFlag() {
      this.te.linkedFlagSeen = true, this.Ce(), this.pr(), this.xe("linked_flag_overridden");
    }
    overrideSampling() {
      var t2;
      null == (t2 = this._instance.persistence) || t2.register({ [xn]: this.sessionId, [Cn]: null }), this.Ce(), this.pr(), this.xe("sampling_overridden");
    }
    overrideTrigger(t2) {
      this.yr(t2), this.pr();
    }
    Ur() {
      try {
        var t2, e2 = null == Ur || null == (t2 = Ur.location) ? void 0 : t2.href;
        if (!e2) return;
        var r2 = this.er(e2);
        if (!r2) return;
        return new URL(r2).hostname || void 0;
      } catch (t3) {
        return;
      }
    }
    Sr() {
      this.zr && (clearTimeout(this.zr), this.zr = void 0);
    }
    Er() {
      this.zr || (this.zr = setTimeout((() => {
        this.Bt();
      }), 2e3));
    }
    Wr() {
      return this.ft !== this.Dt.sessionId && 0 !== this.Dt.data.length && this.Dt.data.every(((t2) => (null == t2 ? void 0 : t2.type) === _n.Custom && !ao(t2) && !oo(t2)));
    }
    Vr() {
      var t2, e2;
      return null !== (t2 = null == (e2 = this.He) ? void 0 : e2.getPendingTriggerConditions(this.sessionId)) && void 0 !== t2 ? t2 : [];
    }
    Zr(t2) {
      if (t2 !== qn) return ri(this.Gr) || this._instance.register_for_session({ [Wn]: [] }), void (this.Gr = void 0);
      var e2 = this.Vr();
      if (0 === e2.length) return ri(this.Gr) || this._instance.register_for_session({ [Wn]: [] }), void (this.Gr = void 0);
      var r2 = e2.join(", "), i2 = this.sessionId + ":" + r2;
      i2 !== this.Gr && (this.Gr = i2, this._instance.register_for_session({ [Wn]: e2 }), Ba.info("buffering: " + r2));
    }
    Bt() {
      var t2;
      if (this.Sr(), this.Xe) return this.Dt;
      if (this.Wr()) return this.Dt.size > Na ? this.Ht() : this.Dt;
      var e2 = this.Dt;
      null == (t2 = this.He) || t2.ensureSamplingDecision(this.sessionId);
      var r2 = this.Pt(), i2 = this.status;
      if (this.Zr(i2), i2 === qn || i2 === Gn || i2 === jn || r2) return this.Er(), this.Dt;
      if (this.Dt !== e2) return this.Dt;
      if (e2.data.length > 0) {
        var n2, s2 = this.Ur();
        ps(e2).forEach(((t3) => {
          var e3;
          null == (e3 = this.Rt) || e3.trackSize(t3.sessionId, t3.size), this.Qr({ $snapshot_bytes: t3.size, $snapshot_data: t3.data, $session_id: t3.sessionId, $window_id: t3.windowId, $lib: yi.LIB_NAME, $lib_version: yi.LIB_VERSION, $snapshot_host: s2 });
        })), null == (n2 = this.He) || n2.onFlushComplete();
      }
      return this.Ht();
    }
    Dr(t2) {
      var e2, r2 = 2 + ((null == (e2 = this.Dt) ? void 0 : e2.data.length) || 0), i2 = t2.$session_id, n2 = this.Dt.sessionId !== i2;
      if (n2 || true !== this.Ge && !this.Xe && this.Dt.size + t2.$snapshot_bytes + r2 > Na) {
        var s2 = this.Pe;
        if (this.Dt = this.Bt(), this.Pe !== s2) return;
        n2 && this.Dt.data.length > 0 && (this.Dt = this.Ht()), this.Dt.sessionId = i2, this.Dt.windowId = t2.$window_id;
      }
      this.Xe && (this.tt || this.Dt.size + t2.$snapshot_bytes + r2 > Na) ? this.tt || (this.tt = true, this.Dt = this.Ht()) : (this.Dt.size += t2.$snapshot_bytes, this.Dt.data.push(t2.$snapshot_data), this.Dt.sizes.push(t2.$snapshot_bytes), true === this.Ge || this.Xe || this.Er());
    }
    Qr(t2) {
      this._instance.capture("$snapshot", t2, { _url: this._instance.requestRouter.endpointFor("api", this.$e), _noTruncate: true, _batchKey: "recordings", skip_client_rate_limiting: true });
    }
    get Nt() {
      var t2, e2, r2 = null == (t2 = this.Dt) ? void 0 : t2.data[(null == (e2 = this.Dt) ? void 0 : e2.data.length) - 1], i2 = this.Ne.checkAndGetSessionAndWindowId(true);
      return r2 ? r2.timestamp - i2.sessionStartTimestamp : null;
    }
    Hr() {
      if (!this.Dt || 0 === this.Dt.data.length) return this.Ht();
      for (var t2 = -1, e2 = this.Dt.data.length - 1; e2 >= 0; e2--) if (this.Dt.data[e2].type === _n.Meta) {
        t2 = e2;
        break;
      }
      return 0 > t2 ? this.Ht() : (this.Dt.data = this.Dt.data.slice(t2), this.Dt.sizes = this.Dt.sizes.slice(t2), this.Dt.size = this.Dt.sizes.reduce(((t3, e3) => t3 + e3), 0), this.Dt);
    }
    Ht() {
      return this.Dt = { size: 0, data: [], sizes: [], sessionId: this.Pe, windowId: this.It }, this.Dt;
    }
    xe(t2, e2) {
      this._instance.register_for_session({ $session_recording_start_reason: t2 }), Ba.info(t2.replace("_", " "), e2), "session_id_changed" !== t2 && this.Le("$recording_started", r({ reason: t2 }, e2));
    }
    Jr(t2) {
      var e2;
      return 3 === t2.type && -1 !== $a.indexOf(null == (e2 = t2.data) ? void 0 : e2.source);
    }
    $r(t2) {
      var e2 = this.Jr(t2);
      e2 || true === this.Ge || t2.timestamp - this.We > this.Fe && (this.Ge = true, clearInterval(this.vr), this.Le("sessionIdle", { eventTimestamp: t2.timestamp, lastActivityTimestamp: this.We, threshold: this.Fe, bufferLength: this.Dt.data.length, bufferSize: this.Dt.size, sessionId: this.Pe, windowId: this.It }), this.Bt());
      var r2 = false;
      if (e2 && (this.We = t2.timestamp, this.Ge)) {
        var i2 = "unknown" === this.Ge;
        this.Ge = false, i2 || (this.Le("sessionNoLongerIdle", { reason: "user activity", type: t2.type }), r2 = true);
      }
      var n2 = this.Ne.checkAndGetSessionAndWindowId(!e2, t2.timestamp), s2 = n2.windowId, a2 = n2.sessionId, o2 = this.Pe !== a2, u2 = this.It !== s2;
      if (this.It = s2, this.Pe = a2, o2 || u2) {
        var l2 = o2 && false !== this.Ge;
        l2 && (this.Ge = "unknown"), this.Et(l2);
      } else if (e2 && this.pr(), r2) {
        var h2, d2 = ["sampled", "active"].includes(this.status) || (null == (h2 = this.He) ? void 0 : h2.hasPendingTriggers(this.sessionId));
        this.Qe > 0 && d2 && this.Ce(), this.ar(), this.dr();
      }
    }
    At() {
      var t2;
      null == (t2 = this.He) || t2.clearConditionalRecordingPersistence();
    }
    get sdkDebugProperties() {
      var t2, e2, r2, i2, n2, s2, a2, o2, u2, l2 = this.Ne.checkAndGetSessionAndWindowId(true).sessionStartTimestamp, h2 = null == (t2 = za()) || null == t2.getDeferredStylesheetStats ? void 0 : t2.getDeferredStylesheetStats();
      return { $recording_status: this.status, $sdk_debug_replay_internal_buffer_length: this.Dt.data.length, $sdk_debug_replay_internal_buffer_size: this.Dt.size, $sdk_debug_current_session_duration: this.Nt, $sdk_debug_session_start: l2, $sdk_debug_replay_flushed_size: null == (e2 = this.Rt) ? void 0 : e2.currentTrackedSize(this.sessionId), $sdk_debug_replay_full_snapshots: this.vt, $snapshot_max_depth_exceeded: this.ot, $sdk_debug_replay_slowest_full_snapshot_ms: Oa(null == (r2 = this.Rr) ? void 0 : r2.durationMs), $sdk_debug_replay_slowest_full_snapshot_stylesheet_ms: Oa(null == (i2 = this.Rr) ? void 0 : i2.stylesheetMs), $sdk_debug_replay_slowest_full_snapshot_nodes: null == (n2 = this.Rr) ? void 0 : n2.nodeCount, $sdk_debug_replay_slowest_full_snapshot_css_rules: null == (s2 = this.Rr) ? void 0 : s2.cssRuleCount, $sdk_debug_replay_slowest_full_snapshot_css_rules_non_deferrable: null == (a2 = this.Rr) ? void 0 : a2.nonDeferrableCssRuleCount, $sdk_debug_replay_deferred_stylesheets: null == h2 ? void 0 : h2.deferredCount, $sdk_debug_replay_deferred_stylesheets_failed: null == h2 ? void 0 : h2.failedCount, $sdk_debug_replay_deferred_stylesheets_abandoned: null == h2 ? void 0 : h2.abandonedCount, $sdk_debug_replay_deferred_stylesheet_ms: Oa(null == h2 ? void 0 : h2.totalMs), $sdk_debug_replay_deferred_stylesheet_slowest_slice_ms: Oa(null == h2 ? void 0 : h2.slowestSliceMs), $sdk_debug_replay_slowest_mutation_batch_ms: Oa(null == (o2 = za()) || null == o2.getMutationCost || null == (o2 = o2.getMutationCost()) ? void 0 : o2.slowestBatchMs), $sdk_debug_replay_discarded_duration_samples: null == (u2 = za()) || null == u2.getDiscardedDurationSamples ? void 0 : u2.getDiscardedDurationSamples(), $sdk_debug_replay_throttled_mutations_dropped: this.Je, $sdk_debug_replay_oversized_mutations_dropped: this.Ye, $sdk_debug_replay_oversized_mutation_bytes_dropped: this.Ke, $sdk_debug_replay_rrweb_error: this.it, $sdk_debug_rrweb_attached: !!this.Ue, $sdk_debug_rrweb_start_attempted: this.nt };
    }
    kr() {
      var t2;
      if (!this.Ue) {
        this.nt = true;
        var e2, i2, n2, s2, a2 = { blockClass: "ph-no-capture", blockSelector: void 0, ignoreClass: "ph-ignore-input", maskTextClass: "ph-mask", maskTextSelector: void 0, maskTextFn: void 0, maskAllInputs: true, maskInputOptions: { password: true }, maskInputFn: void 0, maskAllElementAttributes: false, maskAttributeFn: void 0, slimDOMOptions: {}, collectFonts: false, inlineStylesheet: true, inlineStylesheetBudgetRules: 1e4, recordCrossOriginIframes: false, sampling: void 0, attributeFilter: void 0 }, o2 = this._instance.config.session_recording;
        for (var u2 of Object.entries(o2 || {})) {
          var l2 = u2[0], h2 = u2[1];
          if (l2 in a2) if ("maskInputOptions" === l2) a2.maskInputOptions = r({ password: true }, h2);
          else if ("sampling" === l2) {
            var d2 = null != h2 ? h2 : {}, c2 = {};
            ri(d2.mousemove) || (c2.mousemove = d2.mousemove), ri(d2.mouseInteraction) || (c2.mouseInteraction = d2.mouseInteraction), a2.sampling = c2;
          } else a2[l2] = h2;
        }
        true === (null == o2 ? void 0 : o2.captureJsonLd) && true !== a2.slimDOMOptions && "all" !== a2.slimDOMOptions && (a2.slimDOMOptions = r({}, a2.slimDOMOptions, { script: true })), this.Qt && this.Qt.enabled && (a2.recordCanvas = true, a2.sampling = r({}, a2.sampling, { canvas: this.Qt.fps }), a2.dataURLOptions = { type: "image/webp", quality: this.Qt.quality }, a2.canvasResolutionScale = this.Gt, a2.canvasMasking = { configured: () => {
          var t3;
          return ti(null == (t3 = this._instance.config.session_recording) || null == (t3 = t3.canvasCapture) ? void 0 : t3.maskRegionsFn);
        }, regionsFn: (t3) => {
          var e3, r2 = null == (e3 = this._instance.config.session_recording) || null == (e3 = e3.canvasCapture) ? void 0 : e3.maskRegionsFn;
          if (ti(r2)) try {
            var i3;
            return null !== (i3 = r2(t3)) && void 0 !== i3 ? i3 : null;
          } catch (t4) {
            return this.ct || (this.ct = true, Ba.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", t4)), null;
          }
        } }), this.Vt && (a2.maskAllInputs = null === (e2 = this.Vt.maskAllInputs) || void 0 === e2 || e2, a2.maskTextSelector = null !== (i2 = this.Vt.maskTextSelector) && void 0 !== i2 ? i2 : void 0, a2.blockSelector = null !== (n2 = this.Vt.blockSelector) && void 0 !== n2 ? n2 : void 0, a2.maskAllElementAttributes = null !== (s2 = this.Vt.maskAllElementAttributes) && void 0 !== s2 && s2), a2.maskAllElementAttributes && a2.maskAttributeFn && (a2.maskAttributeFn = void 0, this.ht || (this.ht = true, Ba.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.Zt();
        var v2 = ja();
        if (v2) {
          this.Tr = null !== (t2 = this.Tr) && void 0 !== t2 ? t2 : new Ks(v2, { refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate, bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize, onBlockedNode: (t3, e3) => {
            var r2 = "Too many mutations on node '" + t3 + "'. Rate limiting. This could be due to SVG animations or something similar";
            Ba.info(r2, { node: e3 }), this.log(Pa + " " + r2, "warn");
          }, onDroppedAttributeMutations: (t3) => this.Je += t3, bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate, bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize, resyncIntervalMs: this.cr, onDroppedOversizedMutation: (t3) => {
            0 === this.Ye && this.log(Pa + " Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.Ye += 1, this.Ke += t3;
          }, requestFullSnapshot: () => this.Ce() });
          var f2 = this.Kt();
          if (this.Ue = v2(r({ emit: (t3) => {
            this.onRRwebEmit(t3);
          }, plugins: f2, errorHandler: (t3, e3) => "rrweb" === e3 && (this.dt || (this.dt = true, Ba.error("rrweb internal error - recording will continue but may be incomplete", t3)), true) }, a2)), !this.Ue) return this.it = true, void Ba.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.it = false, true === (null == o2 ? void 0 : o2.captureJsonLd) && qr && null != Ur && Ur.MutationObserver && !this.sr && (this.sr = (function(t3, e3, r2) {
            var i3 = /* @__PURE__ */ new WeakMap(), n3 = r2.getCaptureState || (() => true), s3 = ca, a3 = (e4) => {
              try {
                var a4 = n3();
                if (!s3 || false === a4 || !e4.isConnected || e4.ownerDocument !== t3 || (function(t4, e5) {
                  for (var r3 = t4; r3; ) {
                    if (xa(r3, e5.blockClass, e5.blockSelector) || xa(r3, e5.maskTextClass, e5.maskTextSelector)) return true;
                    var i4 = r3.parentNode;
                    r3 = r3.parentElement || (i4 && i4.nodeType === i4.DOCUMENT_FRAGMENT_NODE ? i4.host : null);
                  }
                  return false;
                })(e4, r2)) return;
                var o4 = (function(t4) {
                  if (!t4 || t4.length > ca) return null;
                  try {
                    var e5 = JSON.parse(t4), r3 = Yr(e5) ? e5.map(Ra) : Ra(e5);
                    if (ni(r3) || Yr(r3) && (!r3.length || r3.some(ni))) return null;
                    var i4 = JSON.stringify(r3);
                    return i4.length > 2e4 ? null : [r3, i4];
                  } catch (t5) {
                    return null;
                  }
                })(e4.text);
                if (!o4) return void i3.delete(e4);
                var u3 = o4[0], l3 = o4[1];
                if (ni(a4)) return void i3.set(e4, l3);
                if (i3.get(e4) !== l3) {
                  if (l3.length > s3) return void (s3 = 0);
                  r2.emit(u3) && (i3.set(e4, l3), s3 -= l3.length);
                }
              } catch (t4) {
                return;
              }
            };
            try {
              var o3 = new e3(((t4) => {
                try {
                  if (!s3 || false === n3()) return;
                  var e4 = (t5) => {
                    for (var e5 of Ea(t5)) a3(e5);
                  };
                  for (var r3 of t4) if ("childList" === r3.type) Ta(r3.target) && a3(r3.target), r3.addedNodes.forEach(e4);
                  else if ("characterData" === r3.type) {
                    var i4 = r3.target.parentNode;
                    i4 && Ta(i4) && a3(i4);
                  } else "attributes" === r3.type && Ta(r3.target) && a3(r3.target);
                } catch (t5) {
                  return;
                }
              }));
              return o3.observe(t3, { attributes: true, attributeFilter: ["type"], characterData: true, childList: true, subtree: true }), { scan(e4) {
                void 0 === e4 && (e4 = false), s3 && false !== n3() && Ea(t3.documentElement).forEach(((t4) => {
                  e4 && i3.delete(t4), a3(t4);
                }));
              }, stop() {
                return o3.disconnect();
              } };
            } catch (t4) {
              return { scan() {
              }, stop() {
              } };
            }
          })(qr, Ur.MutationObserver, { blockClass: a2.blockClass, blockSelector: a2.blockSelector, maskTextClass: a2.maskTextClass, maskTextSelector: a2.maskTextSelector, getCaptureState: () => {
            var t3;
            return true !== (null == (t3 = this._instance.config.session_recording) ? void 0 : t3.captureJsonLd) || this.X.urlBlocked || this.X.isCurrentUrlBlocked() ? null : this.ir();
          }, emit: (t3) => this.nr(t3) }), this.X.isCurrentUrlBlocked() && this.sr.scan()), this.We = Date.now(), this.Ge = oi(this.Ge) ? this.Ge : "unknown", this.tryAddCustomEvent("$remote_config_received", this.je), this.Le("$session_options", { sessionRecordingOptions: a2, activePlugins: f2.map(((t3) => null == t3 ? void 0 : t3.name)) }), this.Le("$posthog_config", { config: this._instance.config });
        } else Ba.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
      }
    }
    tryAddCustomEvent(t2, e2) {
      return this.Le(t2, e2);
    }
  }
  Zr.__PosthogExtensions__ = Zr.__PosthogExtensions__ || {}, Zr.__PosthogExtensions__.rrwebPlugins = { getRecordConsolePlugin: (t2) => ({ name: "rrweb/console@1", observer: jr, options: t2 }), getRecordNetworkPlugin: (t2) => ({ name: "rrweb/network@1", observer: kn, options: t2 }) }, Zr.__PosthogExtensions__.rrweb = { record: Rr, version: "v2", wasMaxDepthReached: () => re, resetMaxDepthState() {
    re = false, ee = false;
  }, getLastSnapshotCost: () => B, getMutationCost: () => r({}, H), getDeferredStylesheetStats: () => r({}, q), getDiscardedDurationSamples: () => T, resetSnapshotCostState() {
    D = 0, L = 0, N = 0, R = 0, T = 0, P = I(), B = null, W = null, z = [], j = 0, U = 0, H = { slowestBatchMs: 0 }, q = { deferredCount: 0, failedCount: 0, abandonedCount: 0, totalMs: 0, slowestSliceMs: 0 };
  } }, Zr.__PosthogExtensions__.initSessionRecording = (t2, e2) => new uo(t2, e2);
})();
