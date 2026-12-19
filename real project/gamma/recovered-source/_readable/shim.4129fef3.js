!(function() {
  "use strict";
  function t() {
    return !!n().userAgent.match("Firefox");
  }
  function e() {
    var t2 = n().vendor || "", e2 = n().userAgent || "";
    return 0 === t2.indexOf("Apple") && /\sSafari\//.test(e2);
  }
  function n() {
    return navigator || {};
  }
  var o = ["turbo:visit", "turbolinks:visit", "page:before-change"], r = ["turbolinks:before-cache"], i = ["turbo:load", "turbolinks:load", "page:change"];
  var a = function(t2, e2, n2) {
    void 0 === n2 && (n2 = false);
    var o2 = document.createElement("script");
    return o2.type = "text/javascript", o2.charset = "utf-8", o2.src = t2, e2 && !n2 && (o2.integrity = e2, o2.crossOrigin = "anonymous"), o2;
  }, d = "https://static.gamma.app/js/vendor/intercom/2b657b81d9/", c = "sha384-IP9+IzNgAIkZXP0k7YBDn9W/JMj2OOW/KhzJtVA7QVsEDESeJ2gz2djCPISjZ1VM", u = "sha384-osYL8oSTv8WqfMw6MUK3+5pIikMRJAdXcPaIAWVvJGZpyRL4/evENpNH9R+MJf20", s = "sha384-lqJMRFAUfU8PL3Fj3pif3EIR+S4I7rwAgp5yskbw7xgV1ZwK8DQowRvk5jZUTVkz", m = "sha384-vuypNrrVBSxiQygqDp4AMp3ORYIdXc/uaqCH8/n2YkbVh0eEmd19rwEI8vDVeBwm", f = d + "frame.69e3e914.js", l = d + "vendor.6e1355a1.js", w = d + "frame-modern.e4744cd4.js", h = d + "vendor-modern.8174c6e4.js", p = "Intercom", v = /bot|googlebot|crawler|spider|robot|crawling|facebookexternalhit|cefsharp|headlesschrome|phantomjs/i, g = function() {
    return window[p] && window[p].booted;
  }, b = function() {
    var t2, e2 = !!(t2 = navigator.userAgent.match(/Chrom(?:e|ium)\/([0-9\.]+)/)) && t2[1];
    return !!e2 && e2.split(".").map((function(t3) {
      return parseInt(t3);
    }));
  }, E = /* @__PURE__ */ new Set(["no-referrer", "no-referrer-when-downgrade", "same-origin", "origin", "strict-origin", "origin-when-cross-origin", "strict-origin-when-cross-origin", "unsafe-url"]);
  var _, A, y = function() {
    var n2 = document.createElement("iframe");
    n2.id = "intercom-frame", n2.setAttribute("style", "position: absolute !important; opacity: 0 !important; width: 1px !important; height: 1px !important; top: 0 !important; left: 0 !important; border: none !important; display: block !important; z-index: -1 !important; pointer-events: none;"), e() && n2.setAttribute("style", n2.getAttribute("style") + "visibility: hidden;"), n2.setAttribute("aria-hidden", "true"), n2.setAttribute("tabIndex", "-1"), n2.setAttribute("title", "Intercom"), document.body.appendChild(n2), (function(e2, n3, o3) {
      if (void 0 === o3 && (o3 = "en"), e2.contentDocument) {
        if (t()) {
          var r3 = e2.contentDocument.open();
          r3.write("<!DOCTYPE html>"), r3.close();
        }
        !(function(t2, e3, n4) {
          void 0 === n4 && (n4 = "en"), t2.documentElement.innerHTML = e3, t2.documentElement.setAttribute("lang", n4);
        })(e2.contentDocument, n3, o3);
      }
    })(n2, '<!DOCTYPE html>\n    <html lang="en">\n      <head></head>\n      <body>\n      </body>\n    </html>'), (function(t2, e2) {
      var n3 = e2.querySelector('meta[name="referrer"]');
      if (n3) {
        var o3 = (n3.getAttribute("content") || "").trim().toLowerCase();
        if (E.has(o3)) {
          var r3 = t2.createElement("meta");
          r3.setAttribute("name", "referrer"), r3.setAttribute("content", o3), t2.head.appendChild(r3);
        }
      }
    })(n2.contentDocument, document);
    var o2, r2 = !!(o2 = b()) && o2[0] >= 120, i2 = r2 ? m : u, d2 = false, p2 = a(r2 ? w : f, r2 ? s : c, d2), v2 = a(r2 ? h : l, i2, d2);
    return n2.contentDocument.head.appendChild(p2), n2.contentDocument.head.appendChild(v2), window.__intercomAssignLocation = function(t2) {
      window.location.assign(t2);
    }, window.__intercomReloadLocation = function() {
      window.location.reload();
    }, n2;
  }, I = function() {
    var t2 = document.getElementById("intercom-frame");
    t2 && t2.parentNode && t2.parentNode.removeChild(t2), delete window.__intercomAssignLocation, delete window.__intercomReloadLocation;
  }, L = function() {
    if (!window[p]) {
      var t2 = function t3() {
        for (var e2 = arguments.length, n2 = new Array(e2), o2 = 0; o2 < e2; o2++) n2[o2] = arguments[o2];
        t3.q.push(n2);
      };
      t2.q = [], window[p] = t2;
    }
  }, D = function() {
    g() || (L(), y(), window[p].booted = true);
  }, R = function() {
    g() && (window[p]("shutdown", false), delete window[p], I(), L());
  };
  "attachEvent" in window && !window.addEventListener || navigator && navigator.userAgent && /MSIE 9\.0/.test(navigator.userAgent) && window.addEventListener && !window.atob || "onpropertychange" in document && window.matchMedia && /MSIE 10\.0/.test(navigator.userAgent) || (void 0 === _ && (_ = null == (A = navigator) ? void 0 : A.userAgent), _ && v.test(_)) || window.isIntercomMessengerSheet || g() || (D(), (function(t2, e2, n2) {
    i.forEach((function(e3) {
      document.addEventListener(e3, t2);
    })), r.forEach((function(t3) {
      document.addEventListener(t3, e2);
    })), o.forEach((function(t3) {
      document.addEventListener(t3, n2);
    }));
  })(D, I, R), (function(t2, e2) {
    document.addEventListener("turbo:before-render", e2), document.addEventListener("turbo:render", (function(e3) {
      document.documentElement.hasAttribute("data-turbo-preview") || t2(e3);
    }));
  })(D, R));
})();
