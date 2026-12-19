!(function() {
  "use strict";
  function t() {
    return t = Object.assign ? Object.assign.bind() : function(t2) {
      for (var i2 = 1; arguments.length > i2; i2++) {
        var r2 = arguments[i2];
        for (var e2 in r2) ({}).hasOwnProperty.call(r2, e2) && (t2[e2] = r2[e2]);
      }
      return t2;
    }, t.apply(null, arguments);
  }
  var i = "undefined" != typeof window ? window : void 0, r = "undefined" != typeof globalThis ? globalThis : i, e = null == r ? void 0 : r.document;
  null != r && r.XMLHttpRequest && new r.XMLHttpRequest();
  var n = "undefined" != typeof globalThis ? globalThis : i;
  n && "undefined" == typeof self && (n.self = n), n && "undefined" == typeof File && (n.File = function() {
  });
  var a = null != i ? i : {};
  function s(t2, i2) {
    return -1 !== t2.indexOf(i2);
  }
  var o = function(t2) {
    return t2.trim();
  }, u = Object.prototype, l = u.hasOwnProperty, c = u.toString, h = Array.isArray || function(t2) {
    return "[object Array]" === c.call(t2);
  }, v = (t2) => "function" == typeof t2, f = (t2) => void 0 === t2, d = (t2) => "[object String]" == c.call(t2), _ = (t2) => null === t2, p = (t2) => f(t2) || _(t2), b = (t2) => "[object Number]" == c.call(t2) && t2 == t2, g = (t2) => t2 instanceof FormData;
  function m(t2) {
    return t2 ? t2.split("#")[0] : t2;
  }
  var w = function(t2, r2) {
    var e2 = (void 0 === r2 ? {} : r2).debugEnabled, n2 = { q(r3) {
      if (i && (i.POSTHOG_DEBUG || e2) && !f(i.console) && i.console) {
        for (var n3 = ("__rrweb_original__" in i.console[r3]) ? i.console[r3].__rrweb_original__ : i.console[r3], a2 = arguments.length, s2 = new Array(a2 > 1 ? a2 - 1 : 0), o2 = 1; a2 > o2; o2++) s2[o2 - 1] = arguments[o2];
        n3(t2, ...s2);
      }
    }, debug() {
      for (var t3 = arguments.length, i2 = new Array(t3), r3 = 0; t3 > r3; r3++) i2[r3] = arguments[r3];
      n2.q("debug", ...i2);
    }, info() {
      for (var t3 = arguments.length, i2 = new Array(t3), r3 = 0; t3 > r3; r3++) i2[r3] = arguments[r3];
      n2.q("log", ...i2);
    }, warn() {
      for (var t3 = arguments.length, i2 = new Array(t3), r3 = 0; t3 > r3; r3++) i2[r3] = arguments[r3];
      n2.q("warn", ...i2);
    }, error() {
      for (var t3 = arguments.length, i2 = new Array(t3), r3 = 0; t3 > r3; r3++) i2[r3] = arguments[r3];
      n2.q("error", ...i2);
    }, critical() {
      for (var i2 = arguments.length, r3 = new Array(i2), e3 = 0; i2 > e3; e3++) r3[e3] = arguments[e3];
      console.error(t2, ...r3);
    }, uninitializedWarning(t3) {
      n2.error("You must initialize PostHog before calling " + t3);
    }, createLogger: (i2, r3) => w(t2 + " " + i2, r3) };
    return n2;
  }, y = w("[PostHog.js]"), k = y.createLogger;
  function A(t2, i2) {
    if (!p(t2)) if (h(t2)) t2.forEach(i2);
    else if (g(t2)) t2.forEach(((t3, r3) => i2(t3, r3)));
    else for (var r2 in t2) l.call(t2, r2) && i2(t2[r2], r2);
  }
  function x(t2) {
    for (var i2 = Object.keys(t2), r2 = i2.length, e2 = new Array(r2); r2--; ) e2[r2] = [i2[r2], t2[i2[r2]]];
    return e2;
  }
  function C(t2, i2, r2, e2) {
    var n2 = null != e2 ? e2 : {}, a2 = n2.capture, s2 = n2.passive;
    null == t2 || t2.addEventListener(i2, r2, { capture: void 0 !== a2 && a2, passive: void 0 === s2 || s2 });
  }
  var D = 1, O = 3, j = 11;
  function M(t2) {
    return !!t2 && t2.nodeType === D;
  }
  function E(t2, i2) {
    return !!t2 && !!t2.tagName && t2.tagName.toLowerCase() === i2.toLowerCase();
  }
  function S(t2) {
    return !!t2 && t2.nodeType === j && M(t2.host);
  }
  var T = 1e3;
  function L(t2) {
    return t2 ? o(t2).split(/\s+/) : [];
  }
  function z(t2) {
    var i2 = "";
    switch (typeof t2.className) {
      case "string":
        i2 = t2.className;
        break;
      case "object":
        i2 = (t2.className && "baseVal" in t2.className ? t2.className.baseVal : null) || t2.getAttribute("class") || "";
        break;
      default:
        i2 = "";
    }
    return L(i2);
  }
  function H(t2) {
    var i2 = "";
    return I(t2) && !W(t2) && t2.childNodes && t2.childNodes.length && A(t2.childNodes, (function(t3) {
      var r2, e2;
      (function(t4) {
        return !!t4 && t4.nodeType === O;
      })(t3) && t3.textContent && (i2 += null !== (r2 = p(e2 = t3.textContent) ? null : o(e2).split(/(\s+)/).filter(((t4) => J(t4))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)) && void 0 !== r2 ? r2 : "");
    })), o(i2);
  }
  var R = ["a", "button", "form", "input", "select", "textarea", "label"];
  function P(t2) {
    var i2 = t2.parentNode;
    return !(!i2 || !M(i2)) && i2;
  }
  var U = [".ph-no-deadclick", ".ph-no-capture"];
  var Z = (t2) => !t2 || E(t2, "html") || !M(t2), F = (t2, r2) => {
    if (!i || Z(t2)) return { parentIsUsefulElement: false, targetElementList: [] };
    for (var e2 = false, n2 = [t2], a2 = t2; a2.parentNode && !E(a2, "body"); ) if (S(a2.parentNode)) n2.push(a2.parentNode.host), a2 = a2.parentNode.host;
    else {
      var s2 = P(a2);
      if (!s2) break;
      if (R.indexOf(s2.tagName.toLowerCase()) > -1) e2 = true;
      else try {
        var o2 = i.getComputedStyle(s2);
        o2 && "pointer" === o2.getPropertyValue("cursor") && (e2 = true);
      } catch (t3) {
      }
      n2.push(s2), a2 = s2;
    }
    return { parentIsUsefulElement: e2, targetElementList: n2 };
  };
  function I(t2) {
    for (var i2 = /* @__PURE__ */ new Set(), r2 = 0, e2 = t2; e2.parentNode && !E(e2, "body"); e2 = e2.parentNode) {
      if (r2++ >= T || i2.has(e2)) return false;
      i2.add(e2);
      var n2 = z(e2);
      if (s(n2, "ph-sensitive") || s(n2, "ph-no-capture")) return false;
    }
    if (s(z(t2), "ph-include")) return true;
    var a2 = t2.type || "";
    if (d(a2)) switch (a2.toLowerCase()) {
      case "hidden":
      case "password":
        return false;
    }
    var o2 = t2.name || t2.id || "";
    return !d(o2) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(o2.replace(/[^a-zA-Z0-9]/g, ""));
  }
  function W(t2) {
    return !!(E(t2, "input") && !["button", "checkbox", "submit", "reset"].includes(t2.type) || E(t2, "select") || E(t2, "textarea") || "true" === t2.getAttribute("contenteditable"));
  }
  var q = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"), B = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g, N = [16, 15, 14, 13], V = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"), G = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"), K = /[0-9A-Za-z_]/;
  function Y(t2) {
    for (var i2 = 0, r2 = false, e2 = t2.length - 1; e2 >= 0; e2--) {
      var n2 = t2.charCodeAt(e2) - 48;
      r2 && (n2 *= 2) > 9 && (n2 -= 9), i2 += n2, r2 = !r2;
    }
    return i2 % 10 == 0;
  }
  function J(t2, i2) {
    if (void 0 === i2 && (i2 = true), p(t2)) return false;
    if (d(t2)) {
      t2 = o(t2);
      var r2 = i2 ? q.test((t2 || "").replace(/[- ]/g, "")) : (function(t3) {
        var i3;
        for (B.lastIndex = 0; i3 = B.exec(t3); ) {
          var r3 = i3[2];
          if (r3) for (var e3 = r3.replace(/[- ]/g, ""), n2 = 0; e3.length > n2; n2++) for (var a2 of N) {
            var s2 = n2 + a2;
            if (e3.length >= s2) {
              var o2 = e3.slice(n2, s2);
              if (q.test(o2) && Y(o2)) return true;
            }
          }
        }
        return false;
      })(t2);
      if (r2) return false;
      var e2 = i2 ? V.test(t2) : (function(t3) {
        var i3;
        for (G.lastIndex = 0; i3 = G.exec(t3); ) {
          var r3 = i3[1], e3 = i3[3];
          if (!(r3 && e3 && K.test(r3) && K.test(e3))) return true;
        }
        return false;
      })(t2);
      if (e2) return false;
    }
    return true;
  }
  function Q(t2) {
    var i2 = H(t2);
    return J(i2 = (i2 + " " + X(t2)).trim()) ? i2 : "";
  }
  function X(t2) {
    var i2 = "";
    return t2 && t2.childNodes && t2.childNodes.length && A(t2.childNodes, (function(t3) {
      var r2;
      if (t3 && "span" === (null == (r2 = t3.tagName) ? void 0 : r2.toLowerCase())) try {
        var e2 = H(t3);
        i2 = (i2 + " " + e2).trim(), t3.childNodes && t3.childNodes.length && (i2 = (i2 + " " + X(t3)).trim());
      } catch (t4) {
        y.error("[AutoCapture]", t4);
      }
    })), i2;
  }
  function tt(t2) {
    return t2.replace(/"|\\"/g, '\\"');
  }
  function it(t2) {
    var i2 = t2.attr__class;
    if (i2) return h(i2) ? i2 : L(i2);
  }
  function rt(t2, i2) {
    return i2.length > t2 ? i2.slice(0, t2) + "..." : i2;
  }
  function et(t2) {
    if (t2.previousElementSibling) return t2.previousElementSibling;
    var i2 = t2;
    do {
      i2 = i2.previousSibling;
    } while (i2 && !M(i2));
    return i2;
  }
  function nt(r2, n2) {
    var a2, o2, u2 = n2.e, l2 = n2.maskAllElementAttributes, c2 = n2.maskAllText, v2 = n2.elementAttributeIgnoreList, _2 = n2.disableCaptureUrlHashes;
    if (!M(r2)) return { props: {} };
    for (var p2 = [r2], b2 = /* @__PURE__ */ new Set([r2]), g2 = r2; g2.parentNode && !E(g2, "body") && T > p2.length; ) if (S(g2.parentNode)) {
      var w2 = g2.parentNode.host;
      if (b2.has(w2)) break;
      b2.add(w2), p2.push(w2), g2 = w2;
    } else {
      if (!M(g2.parentNode)) break;
      if (b2.has(g2.parentNode)) break;
      b2.add(g2.parentNode), p2.push(g2.parentNode), g2 = g2.parentNode;
    }
    var y2, k2, C2, D2 = [], O2 = {}, j2 = false, P2 = false;
    if (A(p2, ((t2) => {
      var i2 = I(t2);
      if (E(t2, "a")) {
        var r3 = t2.getAttribute("href");
        j2 = !!(i2 && r3 && J(r3)) && (_2 ? m(r3) : r3);
      }
      s(z(t2), "ph-no-capture") && (P2 = true), D2.push((function(t3, i3, r4, e3, n3) {
        void 0 === n3 && (n3 = false);
        var a3 = t3.tagName.toLowerCase(), s2 = { tag_name: a3 };
        R.indexOf(a3) > -1 && !r4 && (s2.$el_text = "a" === a3.toLowerCase() || "button" === a3.toLowerCase() ? rt(1024, Q(t3)) : rt(1024, H(t3)));
        var o3 = z(t3);
        o3.length > 0 && (s2.classes = o3.filter((function(t4) {
          return "" !== t4;
        }))), A(t3.attributes, (function(r5) {
          var a4;
          if ((!W(t3) || -1 !== ["name", "id", "class", "aria-label"].indexOf(r5.name)) && (null == e3 || !e3.includes(r5.name)) && !i3 && J(r5.value) && (!d(a4 = r5.name) || "_ngcontent" !== a4.substring(0, 10) && "_nghost" !== a4.substring(0, 7))) {
            var o4 = r5.value;
            "class" === r5.name && (o4 = L(o4).join(" ")), s2["attr__" + r5.name] = rt(1024, "href" === r5.name && n3 ? m(o4) : o4);
          }
        }));
        for (var u3 = 1, l3 = 1, c3 = t3; c3 = et(c3); ) u3++, c3.tagName === t3.tagName && l3++;
        return s2.nth_child = u3, s2.nth_of_type = l3, s2;
      })(t2, l2, c2, v2, _2));
      var e2 = (function(t3) {
        if (!I(t3)) return {};
        var i3 = {};
        return A(t3.attributes, (function(t4) {
          if (t4.name && 0 === t4.name.indexOf("data-ph-capture-attribute")) {
            var r4 = t4.name.replace("data-ph-capture-attribute-", ""), e3 = t4.value;
            r4 && e3 && J(e3) && (i3[r4] = e3);
          }
        })), i3;
      })(t2);
      A(e2, ((t3, i3) => {
        ({}).hasOwnProperty.call(O2, i3) || (O2[i3] = t3);
      }));
    })), P2) return { props: {}, explicitNoCapture: P2 };
    if (c2 || (D2[0].$el_text = E(r2, "a") || E(r2, "button") ? Q(r2) : H(r2)), j2) {
      var U2, Z2;
      D2[0].attr__href = j2;
      var F2 = null == (k2 = j2, C2 = null == e ? void 0 : e.createElement("a"), U2 = f(C2) ? null : (C2.href = k2, C2)) ? void 0 : U2.host, q2 = null == i || null == (Z2 = i.location) ? void 0 : Z2.host;
      F2 && q2 && F2 !== q2 && (y2 = j2);
    }
    var B2, N2 = (function(t2) {
      for (var i2 = arguments.length, r3 = new Array(i2 > 1 ? i2 - 1 : 0), e2 = 1; i2 > e2; e2++) r3[e2 - 1] = arguments[e2];
      for (var n3 of r3) for (var a3 in n3) void 0 !== n3[a3] && (t2[a3] = n3[a3]);
      return t2;
    })({ $event_type: u2.type, $ce_version: 1 }, { $elements: D2 }, { $elements_chain: (B2 = D2, h(B2) ? (function(i2) {
      return i2.map(((i3) => {
        var r3, e2, n3 = "";
        if (i3.tag_name && (n3 += i3.tag_name), i3.attr_class) for (var a3 of (i3.attr_class.sort(), i3.attr_class)) n3 += "." + a3.replace(/"/g, "");
        var s2 = t({}, i3.text ? { text: i3.text } : {}, { "nth-child": null !== (r3 = i3.nth_child) && void 0 !== r3 ? r3 : 0, "nth-of-type": null !== (e2 = i3.nth_of_type) && void 0 !== e2 ? e2 : 0 }, i3.href ? { href: i3.href } : {}, i3.attr_id ? { attr_id: i3.attr_id } : {}, i3.attributes), o3 = {};
        return x(s2).sort(((t2, i4) => {
          return (e3 = i4[0]) > (r4 = t2[0]) ? -1 : r4 > e3 ? 1 : 0;
          var r4, e3;
        })).forEach(((t2) => {
          var i4 = t2[1];
          return o3[tt(t2[0].toString())] = tt(i4.toString());
        })), (n3 += ":") + x(o3).map(((t2) => t2[0] + '="' + t2[1] + '"')).join("");
      })).join(";");
    })((function(t2) {
      return t2.map(((t3) => {
        var i2, r3, e2 = { text: null == (i2 = t3.$el_text) ? void 0 : i2.slice(0, 400), tag_name: t3.tag_name, href: null == (r3 = t3.attr__href) ? void 0 : r3.slice(0, 2048), attr_class: it(t3), attr_id: t3.attr__id, nth_child: t3.nth_child, nth_of_type: t3.nth_of_type, attributes: {} };
        return x(t3).filter(((t4) => 0 === t4[0].indexOf("attr__"))).forEach(((t4) => e2.attributes[t4[0]] = t4[1])), e2;
      }));
    })(B2)) : "") }, null != (a2 = D2[0]) && a2.$el_text ? { $el_text: null == (o2 = D2[0]) ? void 0 : o2.$el_text } : {}, y2 && "click" === u2.type ? { $external_click_url: y2 } : {}, O2);
    return { props: N2 };
  }
  k("[AutoCapture]");
  var at = {};
  function st(t2, r2) {
    var e2 = at[t2];
    if (e2) return e2;
    var n2, a2 = r2[t2];
    if (v(n2 = a2) && -1 !== n2.toString().indexOf("[native code]") && (null == i || !i.Zone)) return at[t2] = a2.bind(r2);
    var o2, u2 = r2.document;
    if (u2 && v(u2.createElement)) {
      var l2, c2 = false;
      try {
        (l2 = u2.createElement("iframe")).hidden = true, u2.head.appendChild(l2);
        var h2, f2, d2 = l2.contentWindow;
        d2 && d2[t2] && (a2 = d2[t2], "MutationObserver" === t2 && s(o2 = null !== (h2 = null == (f2 = r2.navigator) ? void 0 : f2.userAgent) && void 0 !== h2 ? h2 : "", "AppleWebKit") && !s(o2, "Chrome") && (l2.classList.add("rr-block", "ph-no-capture"), c2 = true));
      } catch (i2) {
        y.warn("Could not create sandbox iframe for " + t2 + " check, bailing to assignableWindow." + t2 + ": ", i2);
      } finally {
        var _2;
        !c2 && null != (_2 = l2) && _2.parentNode && l2.parentNode.removeChild(l2);
      }
    }
    return a2 && v(a2) ? at[t2] = a2.bind(r2) : a2;
  }
  function ot(i2, r2) {
    var e2, n2, a2 = f((e2 = i2).target) ? e2.srcElement || null : null != (n2 = e2.target) && n2.shadowRoot ? e2.composedPath()[0] || null : e2.target || null;
    return a2 ? t({ node: a2, originalEvent: i2, timestamp: Date.now() }, r2) : null;
  }
  function ut(t2, i2) {
    return Math.abs(t2) < Math.abs(i2) ? 0 > i2 ? "up" : "down" : 0 > t2 ? "left" : "right";
  }
  function lt(t2) {
    return "swipe" === t2.type ? "$dead_swipe" : "$dead_click";
  }
  var ct = "canvas,video,audio,embed,object", ht = 1e3;
  function vt(t2, i2) {
    return b(t2) && t2 >= i2;
  }
  function ft(t2) {
    return t2 >= 0 && ht > t2 ? t2 : void 0;
  }
  function dt(t2, i2) {
    return i2 ? ft(t2 - i2) : void 0;
  }
  class _t {
    Zi(t2) {
      var i2, r2, e2, n2, a2, s2, o2, u2, l2 = this.Gi((null == t2 ? void 0 : t2.__onCapture) || this.Qi.bind(this));
      return { element_attribute_ignorelist: null !== (i2 = null == t2 ? void 0 : t2.element_attribute_ignorelist) && void 0 !== i2 ? i2 : l2.element_attribute_ignorelist, scroll_threshold_ms: null !== (r2 = null == t2 ? void 0 : t2.scroll_threshold_ms) && void 0 !== r2 ? r2 : l2.scroll_threshold_ms, selection_change_threshold_ms: null !== (e2 = null == t2 ? void 0 : t2.selection_change_threshold_ms) && void 0 !== e2 ? e2 : l2.selection_change_threshold_ms, mutation_threshold_ms: null !== (n2 = null == t2 ? void 0 : t2.mutation_threshold_ms) && void 0 !== n2 ? n2 : l2.mutation_threshold_ms, capture_clicks_with_modifier_keys: null !== (a2 = null == t2 ? void 0 : t2.capture_clicks_with_modifier_keys) && void 0 !== a2 ? a2 : l2.capture_clicks_with_modifier_keys, capture_dead_swipes: null !== (s2 = null == t2 ? void 0 : t2.capture_dead_swipes) && void 0 !== s2 ? s2 : l2.capture_dead_swipes, swipe_threshold_px: null !== (o2 = null == t2 ? void 0 : t2.swipe_threshold_px) && void 0 !== o2 ? o2 : l2.swipe_threshold_px, max_dead_swipes_per_page_load: null !== (u2 = null == t2 ? void 0 : t2.max_dead_swipes_per_page_load) && void 0 !== u2 ? u2 : l2.max_dead_swipes_per_page_load, css_selector_ignorelist: null == t2 ? void 0 : t2.css_selector_ignorelist, __onCapture: l2.__onCapture };
    }
    constructor(t2, i2) {
      this.Ji = [], this.Yi = 0, this.Gi = (t3) => ({ element_attribute_ignorelist: [], scroll_threshold_ms: 100, selection_change_threshold_ms: 100, mutation_threshold_ms: 2500, capture_clicks_with_modifier_keys: false, capture_dead_swipes: true, swipe_threshold_px: 30, max_dead_swipes_per_page_load: 10, __onCapture: t3 }), this.Ki = (t3) => {
        var i3 = ot(t3, { type: "click" });
        _(i3) || this.Xi(i3) || this.en(i3), this.tn();
      }, this.rn = () => {
        var t3 = Date.now();
        this.nn = t3, t3 % 50 == 0 && this.Ji.forEach(((i3) => {
          f(i3.scrollDelayMs) && (i3.scrollDelayMs = t3 - i3.timestamp);
        }));
      }, this.an = () => {
        this.sn = Date.now();
      }, this.Wt = () => {
        var t3 = Date.now();
        this.un = t3, this.ln("visibilityChangedDelayMs", t3);
      }, this.hn = () => {
        var t3 = Date.now();
        this.cn = t3, this.ln("focusChangedDelayMs", t3);
      }, this.dn = (t3) => {
        var i3 = t3.touches, r2 = 1 === (null == i3 ? void 0 : i3.length) ? i3[0] : void 0;
        this.vn = r2 ? { x: r2.clientX, y: r2.clientY, timestamp: Date.now() } : void 0;
      }, this.fn = () => {
        this.vn = void 0;
      }, this.pn = (t3) => {
        var i3, r2 = this.vn;
        if (this.vn = void 0, !f(r2) && this.gn.max_dead_swipes_per_page_load > this.Yi) {
          var n2 = t3, a2 = null == (i3 = n2.changedTouches) ? void 0 : i3[0];
          if (a2) {
            var s2 = a2.clientX - r2.x, o2 = a2.clientY - r2.y, u2 = s2 * s2 + o2 * o2, l2 = this.gn.swipe_threshold_px;
            if (u2 >= l2 * l2 && ![this.nn, this.mn, this.sn].some(((t4) => b(t4) && t4 >= r2.timestamp))) {
              var c2;
              if (this.yn() && (null !== (c2 = null == e || null == e.elementsFromPoint ? void 0 : e.elementsFromPoint(r2.x, r2.y)) && void 0 !== c2 ? c2 : []).some(((t4) => null == t4.matches ? void 0 : t4.matches(ct)))) return;
              var h2 = ot(n2, { type: "swipe", swipeDirection: ut(s2, o2), swipeDistancePx: Math.round(Math.sqrt(u2)) });
              _(h2) || this.Xi(h2) || this.en(h2), this.tn();
            }
          }
        }
      }, this.instance = t2, this.gn = this.Zi(i2), this._onCapture = this.gn.__onCapture;
    }
    start(t2) {
      this.bn(), this.wn(), this.kn(), this._n(), this.Sn(), this.xn(t2), this.gn.capture_dead_swipes && this.Cn();
    }
    xn(t2) {
      if (!this.Mn) {
        var i2 = (function(t3) {
          return st("MutationObserver", t3);
        })(a);
        this.Mn = new i2(((t3) => {
          this.Tn(t3);
        })), this.Mn.observe(t2, { attributes: true, characterData: true, childList: true, subtree: true });
      }
    }
    stop() {
      var t2;
      null == (t2 = this.Mn) || t2.disconnect(), this.Mn = void 0, a.removeEventListener("click", this.Ki), a.removeEventListener("scroll", this.rn, { capture: true }), a.removeEventListener("selectionchange", this.an), a.removeEventListener("touchstart", this.dn, { capture: true }), a.removeEventListener("touchend", this.pn, { capture: true }), a.removeEventListener("touchcancel", this.fn, { capture: true }), null == e || e.removeEventListener("visibilitychange", this.Wt), a.removeEventListener("blur", this.hn), a.removeEventListener("focus", this.hn), this.vn = void 0;
    }
    Tn(t2) {
      this.mn = Date.now();
    }
    bn() {
      C(a, "click", this.Ki);
    }
    en(t2) {
      t2.visibilityChangedDelayMs = dt(t2.timestamp, this.un), t2.focusChangedDelayMs = dt(t2.timestamp, this.cn), this.Ji.push(t2);
    }
    tn() {
      this.Ji.length && f(this.In) && (this.In = a.setTimeout((() => {
        this.Rn();
      }), 1e3));
    }
    wn() {
      C(a, "scroll", this.rn, { capture: true });
    }
    kn() {
      C(a, "selectionchange", this.an);
    }
    _n() {
      C(e, "visibilitychange", this.Wt);
    }
    Sn() {
      C(a, "blur", this.hn), C(a, "focus", this.hn);
    }
    ln(t2, i2) {
      this.Ji.forEach(((r2) => {
        var e2 = ft(i2 - r2.timestamp);
        b(e2) && (f(r2[t2]) || r2[t2] > e2) && (r2[t2] = e2);
      }));
    }
    Cn() {
      C(a, "touchstart", this.dn, { capture: true, passive: true }), C(a, "touchend", this.pn, { capture: true, passive: true }), C(a, "touchcancel", this.fn, { capture: true, passive: true });
    }
    yn() {
      var t2 = f(this.An) || b(this.mn) && this.mn > this.An;
      return (f(this.En) || t2) && (this.An = Date.now(), this.En = !(null == e || !e.querySelector(ct))), !!this.En;
    }
    Xi(t2) {
      return !t2 || ("swipe" === t2.type ? this.Ln(t2) : this.On(t2));
    }
    Ln(t2) {
      return !(!((r2 = t2.node) instanceof Element && ("__POSTHOG_TOOLBAR__" === r2.id || null != r2.closest && r2.closest(".toolbar-global-fade-container"))) && !this.Ji.some(((i2) => i2.type === t2.type && i2.node === t2.node && 1e3 > Math.abs(i2.timestamp - t2.timestamp))) && !E(t2.node, "html") && M(t2.node) && (function(t3, r3) {
        var e2;
        if (!i || Z(t3)) return false;
        var n2 = "[object Boolean]" === c.call(r3) ? U : null !== (e2 = null == r3 ? void 0 : r3.css_selector_ignorelist) && void 0 !== e2 ? e2 : U;
        return !(function(t4, i2) {
          if (f(i2)) return true;
          var r4, e3 = function(t5) {
            if (i2.some(((i3) => (function(t6, i4) {
              var r5 = t6.matches || t6.matchesSelector || t6.msMatchesSelector || t6.mozMatchesSelector || t6.webkitMatchesSelector || t6.oMatchesSelector;
              try {
                return !!r5 && r5.call(t6, i4);
              } catch (t7) {
                return false;
              }
            })(t5, i3)))) return { v: true };
          };
          for (var n3 of t4) if (r4 = e3(n3)) return r4.v;
          return false;
        })(F(t3).targetElementList, n2);
      })(t2.node, { css_selector_ignorelist: this.gn.css_selector_ignorelist }));
      var r2;
    }
    On(t2) {
      return !(this.gn.capture_clicks_with_modifier_keys || (r2 = t2.originalEvent, !(r2.ctrlKey || r2.metaKey || r2.altKey || r2.shiftKey))) || !!this.Ln(t2) || (e2 = t2.node, !(!i || Z(e2)) && F(e2).targetElementList.some(((t3) => E(t3, "a"))));
      var r2, e2;
    }
    Rn() {
      if (this.Ji.length) {
        clearTimeout(this.In), this.In = void 0;
        var t2 = this.Ji;
        for (var i2 of (this.Ji = [], t2)) {
          var r2;
          i2.mutationDelayMs = null !== (r2 = i2.mutationDelayMs) && void 0 !== r2 ? r2 : this.mn && this.mn >= i2.timestamp ? this.mn - i2.timestamp : void 0, i2.absoluteDelayMs = Date.now() - i2.timestamp, i2.selectionChangedDelayMs = this.sn && this.sn >= i2.timestamp ? this.sn - i2.timestamp : void 0;
          var e2 = vt(i2.scrollDelayMs, this.gn.scroll_threshold_ms), n2 = vt(i2.selectionChangedDelayMs, this.gn.selection_change_threshold_ms), a2 = vt(i2.mutationDelayMs, this.gn.mutation_threshold_ms), s2 = vt(i2.absoluteDelayMs, 1.1 * this.gn.mutation_threshold_ms), o2 = b(i2.scrollDelayMs) && this.gn.scroll_threshold_ms > i2.scrollDelayMs, u2 = b(i2.mutationDelayMs) && this.gn.mutation_threshold_ms > i2.mutationDelayMs, l2 = b(i2.selectionChangedDelayMs) && this.gn.selection_change_threshold_ms > i2.selectionChangedDelayMs, c2 = b(i2.visibilityChangedDelayMs), h2 = b(i2.focusChangedDelayMs);
          if (!(o2 || u2 || l2 || c2 || h2)) if (e2 || a2 || s2 || n2) {
            var v2 = lt(i2);
            if ("$dead_swipe" === v2) {
              if (this.Yi >= this.gn.max_dead_swipes_per_page_load) continue;
              this.Yi++;
            }
            this._onCapture(i2, { [v2 + "_last_mutation_timestamp"]: this.mn, [v2 + "_event_timestamp"]: i2.timestamp, [v2 + "_scroll_timeout"]: e2, [v2 + "_mutation_timeout"]: a2, [v2 + "_absolute_timeout"]: s2, [v2 + "_selection_changed_timeout"]: n2, [v2 + "_visibility_changed_timeout"]: false });
          } else this.gn.mutation_threshold_ms > i2.absoluteDelayMs && this.Ji.push(i2);
        }
        this.tn();
      }
    }
    Qi(i2, r2) {
      var e2 = lt(i2);
      this.instance.capture(e2, t({}, r2, nt(i2.node, { e: i2.originalEvent, maskAllElementAttributes: this.instance.config.mask_all_element_attributes, maskAllText: this.instance.config.mask_all_text, elementAttributeIgnoreList: this.gn.element_attribute_ignorelist, disableCaptureUrlHashes: this.instance.config.disable_capture_url_hashes }).props, { [e2 + "_scroll_delay_ms"]: i2.scrollDelayMs, [e2 + "_mutation_delay_ms"]: i2.mutationDelayMs, [e2 + "_absolute_delay_ms"]: i2.absoluteDelayMs, [e2 + "_selection_changed_delay_ms"]: i2.selectionChangedDelayMs, [e2 + "_visibility_changed_delay_ms"]: i2.visibilityChangedDelayMs, [e2 + "_focus_changed_delay_ms"]: i2.focusChangedDelayMs, $dead_swipe_direction: i2.swipeDirection, $dead_swipe_distance_px: i2.swipeDistancePx }), { timestamp: new Date(i2.timestamp) });
    }
  }
  a.__PosthogExtensions__ = a.__PosthogExtensions__ || {}, a.__PosthogExtensions__.initDeadClicksAutocapture = (t2, i2) => new _t(t2, i2);
})();
