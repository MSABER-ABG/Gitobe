;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "19f52d6a-615c-01e8-df14-67599708138b");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 85203, (t, e, n) => {
  t.e, e.exports = (function() {
    "use strict";
    var t2 = function() {
      return (t2 = Object.assign || function(t3) {
        for (var e3, n3 = 1, o2 = arguments.length; n3 < o2; n3++) for (var i2 in e3 = arguments[n3]) Object.prototype.hasOwnProperty.call(e3, i2) && (t3[i2] = e3[i2]);
        return t3;
      }).apply(this, arguments);
    }, e2 = !!("u" > typeof window && window.document && window.document.createElement), n2 = !!e2 && window.history && "pushState" in window.history && "file:" !== window.location.protocol, o = (function() {
      var t3 = false;
      if (!e2) return t3;
      try {
        var n3 = window, o2 = Object.defineProperty({}, "passive", { get: function() {
          t3 = true;
        } });
        n3.addEventListener("test", null, o2), n3.removeEventListener("test", null, o2);
      } catch (t4) {
      }
      return t3;
    })(), i = function(t3) {
      return "string" == typeof t3;
    }, r = function(t3) {
      return "function" == typeof t3;
    }, u = function(t3) {
      return Array.isArray(t3);
    }, a = function(t3, e3) {
      return t3 && t3.hasOwnProperty(e3);
    }, l = e2 ? window.requestAnimationFrame.bind(window) : null, s = e2 ? window.cancelAnimationFrame.bind(window) : null, c = Math.cos, f = Math.sin, p = Math.pow, h = Math.sqrt, d = Math.PI, v = { linear: function(t3) {
      return t3;
    }, easeInQuad: function(t3, e3, n3, o2, i2) {
      return o2 * (e3 /= i2) * e3 + n3;
    }, easeOutQuad: function(t3, e3, n3, o2, i2) {
      return -o2 * (e3 /= i2) * (e3 - 2) + n3;
    }, easeInOutQuad: function(t3, e3, n3, o2, i2) {
      return (e3 /= i2 / 2) < 1 ? o2 / 2 * e3 * e3 + n3 : -o2 / 2 * (--e3 * (e3 - 2) - 1) + n3;
    }, easeInCubic: function(t3, e3, n3, o2, i2) {
      return o2 * (e3 /= i2) * e3 * e3 + n3;
    }, easeOutCubic: function(t3, e3, n3, o2, i2) {
      return o2 * ((e3 = e3 / i2 - 1) * e3 * e3 + 1) + n3;
    }, easeInOutCubic: function(t3, e3, n3, o2, i2) {
      return (e3 /= i2 / 2) < 1 ? o2 / 2 * e3 * e3 * e3 + n3 : o2 / 2 * ((e3 -= 2) * e3 * e3 + 2) + n3;
    }, easeInQuart: function(t3, e3, n3, o2, i2) {
      return o2 * (e3 /= i2) * e3 * e3 * e3 + n3;
    }, easeOutQuart: function(t3, e3, n3, o2, i2) {
      return -o2 * ((e3 = e3 / i2 - 1) * e3 * e3 * e3 - 1) + n3;
    }, easeInOutQuart: function(t3, e3, n3, o2, i2) {
      return (e3 /= i2 / 2) < 1 ? o2 / 2 * e3 * e3 * e3 * e3 + n3 : -o2 / 2 * ((e3 -= 2) * e3 * e3 * e3 - 2) + n3;
    }, easeInQuint: function(t3, e3, n3, o2, i2) {
      return o2 * (e3 /= i2) * e3 * e3 * e3 * e3 + n3;
    }, easeOutQuint: function(t3, e3, n3, o2, i2) {
      return o2 * ((e3 = e3 / i2 - 1) * e3 * e3 * e3 * e3 + 1) + n3;
    }, easeInOutQuint: function(t3, e3, n3, o2, i2) {
      return (e3 /= i2 / 2) < 1 ? o2 / 2 * e3 * e3 * e3 * e3 * e3 + n3 : o2 / 2 * ((e3 -= 2) * e3 * e3 * e3 * e3 + 2) + n3;
    }, easeInSine: function(t3, e3, n3, o2, i2) {
      return -o2 * c(e3 / i2 * (d / 2)) + o2 + n3;
    }, easeOutSine: function(t3, e3, n3, o2, i2) {
      return o2 * f(e3 / i2 * (d / 2)) + n3;
    }, easeInOutSine: function(t3, e3, n3, o2, i2) {
      return -o2 / 2 * (c(d * e3 / i2) - 1) + n3;
    }, easeInExpo: function(t3, e3, n3, o2, i2) {
      return 0 === e3 ? n3 : o2 * p(2, 10 * (e3 / i2 - 1)) + n3;
    }, easeOutExpo: function(t3, e3, n3, o2, i2) {
      return e3 === i2 ? n3 + o2 : o2 * (-p(2, -10 * e3 / i2) + 1) + n3;
    }, easeInOutExpo: function(t3, e3, n3, o2, i2) {
      return 0 === e3 ? n3 : e3 === i2 ? n3 + o2 : (e3 /= i2 / 2) < 1 ? o2 / 2 * p(2, 10 * (e3 - 1)) + n3 : o2 / 2 * (-p(2, -10 * --e3) + 2) + n3;
    }, easeInCirc: function(t3, e3, n3, o2, i2) {
      return -o2 * (h(1 - (e3 /= i2) * e3) - 1) + n3;
    }, easeOutCirc: function(t3, e3, n3, o2, i2) {
      return o2 * h(1 - (e3 = e3 / i2 - 1) * e3) + n3;
    }, easeInOutCirc: function(t3, e3, n3, o2, i2) {
      return (e3 /= i2 / 2) < 1 ? -o2 / 2 * (h(1 - e3 * e3) - 1) + n3 : o2 / 2 * (h(1 - (e3 -= 2) * e3) + 1) + n3;
    } }, g = function(t3) {
      return Array.prototype.slice.call(t3 ? document.querySelectorAll(t3) : []);
    }, w = function(t3) {
      return g(t3).shift() || null;
    }, m = function(t3) {
      return t3 instanceof Element;
    }, y = function(t3) {
      return t3 === window;
    }, b = function(t3) {
      return t3 === document.documentElement || t3 === document.body;
    }, x = function(t3, e3) {
      if (m(e3)) return t3 === e3;
      for (var n3 = g(e3), o2 = n3.length; --o2 >= 0 && n3[o2] !== t3; ) ;
      return o2 > -1;
    }, O = function(t3) {
      return Math.max(t3.scrollHeight, t3.clientHeight, t3.offsetHeight);
    }, $ = function(t3) {
      return Math.max(t3.scrollWidth, t3.clientWidth, t3.offsetWidth);
    }, M = function(t3) {
      return { width: $(t3), height: O(t3) };
    }, E = function(t3) {
      var e3 = y(t3) || b(t3);
      return { viewport: { width: e3 ? Math.min(window.innerWidth, document.documentElement.clientWidth) : t3.clientWidth, height: e3 ? window.innerHeight : t3.clientHeight }, size: e3 ? { width: Math.max($(document.body), $(document.documentElement)), height: Math.max(O(document.body), O(document.documentElement)) } : M(t3) };
    }, C = { y: "scrollTop", x: "scrollLeft" }, I = { y: "pageYOffset", x: "pageXOffset" }, S = function(t3, e3) {
      return y(t3) ? t3[I[e3]] : t3[C[e3]];
    }, k = function(t3, e3, n3) {
      if (y(t3)) {
        var o2 = "y" === n3;
        t3.scrollTo(o2 ? t3.pageXOffset : e3, o2 ? e3 : t3.pageYOffset);
      } else t3[C[n3]] = e3;
    }, A = function(t3, e3) {
      var n3 = t3.getBoundingClientRect();
      if (n3.width || n3.height) {
        var o2 = { top: 0, left: 0 }, i2 = void 0;
        if (y(e3) || b(e3)) i2 = document.documentElement, o2.top = window[I.y], o2.left = window[I.x];
        else {
          var r2 = (i2 = e3).getBoundingClientRect();
          o2.top = -1 * r2.top + i2[C.y], o2.left = -1 * r2.left + i2[C.x];
        }
        return { top: n3.top + o2.top - i2.clientTop, left: n3.left + o2.left - i2.clientLeft };
      }
      return n3;
    }, P = e2 ? "onwheel" in document ? "wheel" : "mousewheel" : "wheel", L = function(t3, e3, n3, i2, r2) {
      n3.split(" ").forEach(function(n4) {
        t3[e3]("wheel" === n4 ? P : n4, i2, !!o && { passive: r2 });
      });
    }, Q = function(t3, e3, n3, o2) {
      return L(t3, "addEventListener", e3, n3, o2);
    }, T = function(t3, e3, n3, o2) {
      return L(t3, "removeEventListener", e3, n3, o2);
    }, z = /^(\+|-)=(\d+(?:\.\d+)?)$/, R = function(e3, n3) {
      var o2 = { top: 0, left: 0, relative: false };
      if (a(e3, "top") || a(e3, "left")) o2 = t2({}, o2, e3);
      else if (u(e3)) if (e3.length > 1) o2.top = e3[0], o2.left = e3[1];
      else {
        if (1 !== e3.length) return null;
        o2.top = n3 ? e3[0] : 0, o2.left = n3 ? 0 : e3[0];
      }
      else if (!u(e3) && e3 - parseFloat(e3) + 1 >= 0) n3 ? o2.top = e3 : o2.left = e3;
      else {
        if (!i(e3)) return null;
        var r2 = e3.trim().match(z);
        if (!r2) return null;
        var l2 = r2[1], s2 = parseInt(r2[2], 10);
        "+" === l2 ? (o2.top = n3 ? s2 : 0, o2.left = n3 ? 0 : s2) : (o2.top = n3 ? -s2 : 0, o2.left = n3 ? 0 : -s2), o2.relative = true;
      }
      return o2;
    }, W = { trigger: "[data-scroll]", header: "[data-scroll-header]", duration: 1e3, easing: "easeOutQuint", offset: 0, vertical: true, horizontal: false, cancellable: true, updateURL: false, preventDefault: true, stopPropagation: true, before: null, after: null, cancel: null, complete: null, step: null }, j = "click", B = "wheel touchstart touchmove";
    function H(n3, o2) {
      var i2 = this;
      this.$el = null, this.ctx = { $trigger: null, opts: null, progress: false, pos: null, startPos: null, easing: null, start: 0, id: 0, cancel: false, hash: null }, this.loop = function(t3) {
        var e3 = i2.$el, n4 = i2.ctx;
        if (n4.start || (n4.start = t3), !n4.progress || !e3) return void i2.stop();
        var o3 = n4.opts, r3 = n4.pos, u2 = n4.start, a2 = n4.startPos, l2 = n4.easing, s2 = o3.duration, c2 = { top: "y", left: "x" }, f2 = t3 - u2, p2 = Math.min(1, Math.max(f2 / s2, 0));
        Object.keys(r3).forEach(function(t4) {
          var n5 = r3[t4], o4 = a2[t4], i3 = n5 - o4;
          0 !== i3 && k(e3, Math.round(o4 + i3 * l2(p2, s2 * p2, 0, 1, s2)), c2[t4]);
        }), f2 <= s2 ? (i2.hook(o3, "step", p2), n4.id = H.raf(i2.loop)) : i2.stop(true);
      }, this.handleClick = function(e3) {
        for (var n4 = i2.opts, o3 = e3.target; o3 && o3 !== document; o3 = o3.parentNode) if (x(o3, n4.trigger)) {
          var r3 = JSON.parse(o3.getAttribute("data-scroll-options") || "{}"), u2 = o3.getAttribute("data-scroll") || o3.getAttribute("href"), a2 = t2({}, n4, r3), l2 = a2.preventDefault, s2 = a2.stopPropagation, c2 = a2.vertical, f2 = a2.horizontal;
          l2 && e3.preventDefault(), s2 && e3.stopPropagation(), i2.ctx.$trigger = o3, f2 && c2 ? i2.to(u2, a2) : c2 ? i2.toTop(u2, a2) : f2 && i2.toLeft(u2, a2);
          break;
        }
      }, this.handleStop = function(t3) {
        var e3 = i2.ctx, n4 = e3.opts;
        n4 && n4.cancellable ? (e3.cancel = true, i2.stop()) : t3.preventDefault();
      }, this.opts = t2({}, W, n3 || {});
      var r2 = null;
      e2 && (r2 = "string" == typeof o2 ? w(o2) : null != o2 ? o2 : window), this.$el = r2, r2 && this.bind(true, false);
    }
    return H.create = function(t3, e3) {
      return new H(t3, e3);
    }, H.prototype.to = function(n3, o2) {
      if (e2) {
        var r2 = this.$el, u2 = this.ctx, a2 = this.opts, l2 = u2.$trigger, s2 = t2({}, a2, o2 || {}), c2 = s2.offset, f2 = s2.vertical, p2 = s2.horizontal, h2 = m(s2.header) ? s2.header : w(s2.header), d2 = i(n3) && /^#/.test(n3) ? n3 : null;
        if (u2.opts = s2, u2.cancel = false, u2.hash = d2, this.stop(), r2) {
          var v2 = R(c2, f2), g2 = R(n3, f2), y2 = { top: 0, left: 0 };
          if (g2) if (g2.relative) {
            var b2 = S(r2, f2 ? "y" : "x");
            y2.top = f2 ? b2 + g2.top : g2.top, y2.left = f2 ? g2.left : b2 + g2.left;
          } else y2 = g2;
          else if (i(n3) && "#" !== n3) {
            var x2 = w(n3);
            if (!x2) return;
            y2 = A(x2, r2);
          }
          v2 && (y2.top += v2.top, y2.left += v2.left), h2 && (y2.top = Math.max(0, y2.top - M(h2).height));
          var O2 = E(r2), $2 = O2.viewport, C2 = O2.size;
          if (y2.top = f2 ? Math.max(0, Math.min(C2.height - $2.height, y2.top)) : S(r2, "y"), y2.left = p2 ? Math.max(0, Math.min(C2.width - $2.width, y2.left)) : S(r2, "x"), false === this.hook(s2, "before", y2, l2)) {
            u2.opts = null;
            return;
          }
          u2.pos = y2, this.start(s2), this.bind(false, true);
        }
      }
    }, H.prototype.toTop = function(e3, n3) {
      this.to(e3, t2({}, n3 || {}, { vertical: true, horizontal: false }));
    }, H.prototype.toLeft = function(e3, n3) {
      this.to(e3, t2({}, n3 || {}, { vertical: false, horizontal: true }));
    }, H.prototype.toElement = function(t3, n3) {
      var o2 = this.$el;
      e2 && o2 && this.to(A(t3, o2), n3 || {});
    }, H.prototype.stop = function(t3) {
      void 0 === t3 && (t3 = false);
      var e3 = this.$el, n3 = this.ctx, o2 = n3.pos;
      e3 && n3.progress && (H.caf(n3.id), n3.progress = false, n3.start = 0, n3.id = 0, t3 && o2 && (k(e3, o2.left, "x"), k(e3, o2.top, "y")), this.complete());
    }, H.prototype.update = function(e3) {
      if (this.$el) {
        var n3 = t2({}, this.opts, e3);
        this.stop(), this.unbind(true, true), this.opts = n3, this.bind(true, false);
      }
    }, H.prototype.destroy = function() {
      this.$el && (this.stop(), this.unbind(true, true), this.$el = null);
    }, H.prototype.onBefore = function(t3, e3) {
      return true;
    }, H.prototype.onStep = function(t3) {
    }, H.prototype.onAfter = function(t3, e3) {
    }, H.prototype.onCancel = function() {
    }, H.prototype.onComplete = function(t3) {
    }, H.prototype.start = function(t3) {
      var e3 = this.ctx;
      e3.opts = t3, e3.progress = true, e3.easing = r(t3.easing) ? t3.easing : v[t3.easing];
      var n3 = this.$el;
      e3.startPos = { top: S(n3, "y"), left: S(n3, "x") }, e3.id = H.raf(this.loop);
    }, H.prototype.complete = function() {
      var t3 = this.$el, o2 = this.ctx, i2 = o2.hash, r2 = o2.cancel, u2 = o2.opts, a2 = o2.pos, l2 = o2.$trigger;
      if (t3 && u2) {
        if (null != i2 && i2 !== window.location.hash) {
          var s2 = u2.updateURL;
          e2 && n2 && false !== s2 && window.history["replace" === s2 ? "replaceState" : "pushState"](null, "", i2);
        }
        this.unbind(false, true), o2.opts = null, o2.$trigger = null, r2 ? this.hook(u2, "cancel") : this.hook(u2, "after", a2, l2), this.hook(u2, "complete", r2);
      }
    }, H.prototype.hook = function(t3, e3) {
      for (var n3, o2, i2 = [], u2 = 2; u2 < arguments.length; u2++) i2[u2 - 2] = arguments[u2];
      var a2 = t3[e3];
      return r(a2) && (n3 = a2.apply(this, i2.concat([this]))), o2 = this["on" + (e3[0].toUpperCase() + e3.slice(1))].apply(this, i2), void 0 !== n3 ? n3 : o2;
    }, H.prototype.bind = function(t3, e3) {
      var n3 = this.$el, o2 = this.ctx.opts;
      n3 && (t3 && Q(n3, j, this.handleClick, false), e3 && Q(n3, B, this.handleStop, !o2 || o2.cancellable));
    }, H.prototype.unbind = function(t3, e3) {
      var n3 = this.$el, o2 = this.ctx.opts;
      n3 && (t3 && T(n3, j, this.handleClick, false), e3 && T(n3, B, this.handleStop, !o2 || o2.cancellable));
    }, H.raf = l, H.caf = s, H;
  })();
}]);
