/*! For license information please see vendor-modern.8174c6e4.js.LICENSE.txt */
(globalThis.webpackChunkintercom_js ||= []).push([[4121], { 97160(e) {
  e.exports = (function() {
    "use strict";
    function e2(e3, t2) {
      (null == t2 || t2 > e3.length) && (t2 = e3.length);
      for (var r2 = 0, n2 = Array(t2); r2 < t2; r2++) n2[r2] = e3[r2];
      return n2;
    }
    function t(t2) {
      if (Array.isArray(t2)) return e2(t2);
    }
    function r(e3, t2, r2) {
      return (t2 = l(t2)) in e3 ? Object.defineProperty(e3, t2, { value: r2, enumerable: true, configurable: true, writable: true }) : e3[t2] = r2, e3;
    }
    function n(e3) {
      if ("undefined" != typeof Symbol && null != e3[Symbol.iterator] || null != e3["@@iterator"]) return Array.from(e3);
    }
    function o() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function i(e3, t2) {
      var r2 = Object.keys(e3);
      if (Object.getOwnPropertySymbols) {
        var n2 = Object.getOwnPropertySymbols(e3);
        t2 && (n2 = n2.filter((function(t3) {
          return Object.getOwnPropertyDescriptor(e3, t3).enumerable;
        }))), r2.push.apply(r2, n2);
      }
      return r2;
    }
    function a(e3) {
      for (var t2 = 1; t2 < arguments.length; t2++) {
        var n2 = null != arguments[t2] ? arguments[t2] : {};
        t2 % 2 ? i(Object(n2), true).forEach((function(t3) {
          r(e3, t3, n2[t3]);
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e3, Object.getOwnPropertyDescriptors(n2)) : i(Object(n2)).forEach((function(t3) {
          Object.defineProperty(e3, t3, Object.getOwnPropertyDescriptor(n2, t3));
        }));
      }
      return e3;
    }
    function s(e3) {
      return t(e3) || n(e3) || u(e3) || o();
    }
    function c(e3, t2) {
      if ("object" != typeof e3 || !e3) return e3;
      var r2 = e3[Symbol.toPrimitive];
      if (void 0 !== r2) {
        var n2 = r2.call(e3, t2);
        if ("object" != typeof n2) return n2;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === t2 ? String : Number)(e3);
    }
    function l(e3) {
      var t2 = c(e3, "string");
      return "symbol" == typeof t2 ? t2 : t2 + "";
    }
    function u(t2, r2) {
      if (t2) {
        if ("string" == typeof t2) return e2(t2, r2);
        var n2 = {}.toString.call(t2).slice(8, -1);
        return "Object" === n2 && t2.constructor && (n2 = t2.constructor.name), "Map" === n2 || "Set" === n2 ? Array.from(t2) : "Arguments" === n2 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n2) ? e2(t2, r2) : void 0;
      }
    }
    function _(e3, t2) {
      return e3(t2 = { exports: {} }, t2.exports), t2.exports;
    }
    var d = _((function(e3) {
      !(function(t2) {
        var r2 = /^\s+/, n2 = /\s+$/, o2 = 0, i2 = t2.round, a2 = t2.min, s2 = t2.max, c2 = t2.random;
        function l2(e4, t3) {
          if (t3 = t3 || {}, (e4 = e4 || "") instanceof l2) return e4;
          if (!(this instanceof l2)) return new l2(e4, t3);
          var r3 = u2(e4);
          this._originalInput = e4, this._r = r3.r, this._g = r3.g, this._b = r3.b, this._a = r3.a, this._roundA = i2(100 * this._a) / 100, this._format = t3.format || r3.format, this._gradientType = t3.gradientType, this._r < 1 && (this._r = i2(this._r)), this._g < 1 && (this._g = i2(this._g)), this._b < 1 && (this._b = i2(this._b)), this._ok = r3.ok, this._tc_id = o2++;
        }
        function u2(e4) {
          var t3 = { r: 0, g: 0, b: 0 }, r3 = 1, n3 = null, o3 = null, i3 = null, c3 = false, l3 = false;
          return "string" == typeof e4 && (e4 = X(e4)), "object" == typeof e4 && (K(e4.r) && K(e4.g) && K(e4.b) ? (t3 = _2(e4.r, e4.g, e4.b), c3 = true, l3 = "%" === String(e4.r).substr(-1) ? "prgb" : "rgb") : K(e4.h) && K(e4.s) && K(e4.v) ? (n3 = q(e4.s), o3 = q(e4.v), t3 = h2(e4.h, n3, o3), c3 = true, l3 = "hsv") : K(e4.h) && K(e4.s) && K(e4.l) && (n3 = q(e4.s), i3 = q(e4.l), t3 = p2(e4.h, n3, i3), c3 = true, l3 = "hsl"), e4.hasOwnProperty("a") && (r3 = e4.a)), r3 = F2(r3), { ok: c3, format: e4.format || l3, r: a2(255, s2(t3.r, 0)), g: a2(255, s2(t3.g, 0)), b: a2(255, s2(t3.b, 0)), a: r3 };
        }
        function _2(e4, t3, r3) {
          return { r: 255 * D2(e4, 255), g: 255 * D2(t3, 255), b: 255 * D2(r3, 255) };
        }
        function d2(e4, t3, r3) {
          e4 = D2(e4, 255), t3 = D2(t3, 255), r3 = D2(r3, 255);
          var n3, o3, i3 = s2(e4, t3, r3), c3 = a2(e4, t3, r3), l3 = (i3 + c3) / 2;
          if (i3 == c3) n3 = o3 = 0;
          else {
            var u3 = i3 - c3;
            switch (o3 = l3 > 0.5 ? u3 / (2 - i3 - c3) : u3 / (i3 + c3), i3) {
              case e4:
                n3 = (t3 - r3) / u3 + (t3 < r3 ? 6 : 0);
                break;
              case t3:
                n3 = (r3 - e4) / u3 + 2;
                break;
              case r3:
                n3 = (e4 - t3) / u3 + 4;
            }
            n3 /= 6;
          }
          return { h: n3, s: o3, l: l3 };
        }
        function p2(e4, t3, r3) {
          var n3, o3, i3;
          function a3(e5, t4, r4) {
            return r4 < 0 && (r4 += 1), r4 > 1 && (r4 -= 1), r4 < 1 / 6 ? e5 + 6 * (t4 - e5) * r4 : r4 < 0.5 ? t4 : r4 < 2 / 3 ? e5 + (t4 - e5) * (2 / 3 - r4) * 6 : e5;
          }
          if (e4 = D2(e4, 360), t3 = D2(t3, 100), r3 = D2(r3, 100), 0 === t3) n3 = o3 = i3 = r3;
          else {
            var s3 = r3 < 0.5 ? r3 * (1 + t3) : r3 + t3 - r3 * t3, c3 = 2 * r3 - s3;
            n3 = a3(c3, s3, e4 + 1 / 3), o3 = a3(c3, s3, e4), i3 = a3(c3, s3, e4 - 1 / 3);
          }
          return { r: 255 * n3, g: 255 * o3, b: 255 * i3 };
        }
        function f2(e4, t3, r3) {
          e4 = D2(e4, 255), t3 = D2(t3, 255), r3 = D2(r3, 255);
          var n3, o3, i3 = s2(e4, t3, r3), c3 = a2(e4, t3, r3), l3 = i3, u3 = i3 - c3;
          if (o3 = 0 === i3 ? 0 : u3 / i3, i3 == c3) n3 = 0;
          else {
            switch (i3) {
              case e4:
                n3 = (t3 - r3) / u3 + (t3 < r3 ? 6 : 0);
                break;
              case t3:
                n3 = (r3 - e4) / u3 + 2;
                break;
              case r3:
                n3 = (e4 - t3) / u3 + 4;
            }
            n3 /= 6;
          }
          return { h: n3, s: o3, v: l3 };
        }
        function h2(e4, r3, n3) {
          e4 = 6 * D2(e4, 360), r3 = D2(r3, 100), n3 = D2(n3, 100);
          var o3 = t2.floor(e4), i3 = e4 - o3, a3 = n3 * (1 - r3), s3 = n3 * (1 - i3 * r3), c3 = n3 * (1 - (1 - i3) * r3), l3 = o3 % 6;
          return { r: 255 * [n3, s3, a3, a3, c3, n3][l3], g: 255 * [c3, n3, n3, s3, a3, a3][l3], b: 255 * [a3, a3, c3, n3, n3, s3][l3] };
        }
        function m2(e4, t3, r3, n3) {
          var o3 = [H(i2(e4).toString(16)), H(i2(t3).toString(16)), H(i2(r3).toString(16))];
          return n3 && o3[0].charAt(0) == o3[0].charAt(1) && o3[1].charAt(0) == o3[1].charAt(1) && o3[2].charAt(0) == o3[2].charAt(1) ? o3[0].charAt(0) + o3[1].charAt(0) + o3[2].charAt(0) : o3.join("");
        }
        function y2(e4, t3, r3, n3, o3) {
          var a3 = [H(i2(e4).toString(16)), H(i2(t3).toString(16)), H(i2(r3).toString(16)), H(U(n3))];
          return o3 && a3[0].charAt(0) == a3[0].charAt(1) && a3[1].charAt(0) == a3[1].charAt(1) && a3[2].charAt(0) == a3[2].charAt(1) && a3[3].charAt(0) == a3[3].charAt(1) ? a3[0].charAt(0) + a3[1].charAt(0) + a3[2].charAt(0) + a3[3].charAt(0) : a3.join("");
        }
        function g2(e4, t3, r3, n3) {
          return [H(U(n3)), H(i2(e4).toString(16)), H(i2(t3).toString(16)), H(i2(r3).toString(16))].join("");
        }
        function v2(e4, t3) {
          t3 = 0 === t3 ? 0 : t3 || 10;
          var r3 = l2(e4).toHsl();
          return r3.s -= t3 / 100, r3.s = j2(r3.s), l2(r3);
        }
        function b2(e4, t3) {
          t3 = 0 === t3 ? 0 : t3 || 10;
          var r3 = l2(e4).toHsl();
          return r3.s += t3 / 100, r3.s = j2(r3.s), l2(r3);
        }
        function w2(e4) {
          return l2(e4).desaturate(100);
        }
        function k2(e4, t3) {
          t3 = 0 === t3 ? 0 : t3 || 10;
          var r3 = l2(e4).toHsl();
          return r3.l += t3 / 100, r3.l = j2(r3.l), l2(r3);
        }
        function S2(e4, t3) {
          t3 = 0 === t3 ? 0 : t3 || 10;
          var r3 = l2(e4).toRgb();
          return r3.r = s2(0, a2(255, r3.r - i2(-t3 / 100 * 255))), r3.g = s2(0, a2(255, r3.g - i2(-t3 / 100 * 255))), r3.b = s2(0, a2(255, r3.b - i2(-t3 / 100 * 255))), l2(r3);
        }
        function x2(e4, t3) {
          t3 = 0 === t3 ? 0 : t3 || 10;
          var r3 = l2(e4).toHsl();
          return r3.l -= t3 / 100, r3.l = j2(r3.l), l2(r3);
        }
        function C2(e4, t3) {
          var r3 = l2(e4).toHsl(), n3 = (r3.h + t3) % 360;
          return r3.h = n3 < 0 ? 360 + n3 : n3, l2(r3);
        }
        function E2(e4) {
          var t3 = l2(e4).toHsl();
          return t3.h = (t3.h + 180) % 360, l2(t3);
        }
        function T2(e4) {
          var t3 = l2(e4).toHsl(), r3 = t3.h;
          return [l2(e4), l2({ h: (r3 + 120) % 360, s: t3.s, l: t3.l }), l2({ h: (r3 + 240) % 360, s: t3.s, l: t3.l })];
        }
        function A2(e4) {
          var t3 = l2(e4).toHsl(), r3 = t3.h;
          return [l2(e4), l2({ h: (r3 + 90) % 360, s: t3.s, l: t3.l }), l2({ h: (r3 + 180) % 360, s: t3.s, l: t3.l }), l2({ h: (r3 + 270) % 360, s: t3.s, l: t3.l })];
        }
        function R2(e4) {
          var t3 = l2(e4).toHsl(), r3 = t3.h;
          return [l2(e4), l2({ h: (r3 + 72) % 360, s: t3.s, l: t3.l }), l2({ h: (r3 + 216) % 360, s: t3.s, l: t3.l })];
        }
        function O2(e4, t3, r3) {
          t3 = t3 || 6, r3 = r3 || 30;
          var n3 = l2(e4).toHsl(), o3 = 360 / r3, i3 = [l2(e4)];
          for (n3.h = (n3.h - (o3 * t3 >> 1) + 720) % 360; --t3; ) n3.h = (n3.h + o3) % 360, i3.push(l2(n3));
          return i3;
        }
        function P2(e4, t3) {
          t3 = t3 || 6;
          for (var r3 = l2(e4).toHsv(), n3 = r3.h, o3 = r3.s, i3 = r3.v, a3 = [], s3 = 1 / t3; t3--; ) a3.push(l2({ h: n3, s: o3, v: i3 })), i3 = (i3 + s3) % 1;
          return a3;
        }
        l2.prototype = { isDark: function() {
          return this.getBrightness() < 128;
        }, isLight: function() {
          return !this.isDark();
        }, isValid: function() {
          return this._ok;
        }, getOriginalInput: function() {
          return this._originalInput;
        }, getFormat: function() {
          return this._format;
        }, getAlpha: function() {
          return this._a;
        }, getBrightness: function() {
          var e4 = this.toRgb();
          return (299 * e4.r + 587 * e4.g + 114 * e4.b) / 1e3;
        }, getLuminance: function() {
          var e4, r3, n3, o3 = this.toRgb();
          return e4 = o3.r / 255, r3 = o3.g / 255, n3 = o3.b / 255, 0.2126 * (e4 <= 0.03928 ? e4 / 12.92 : t2.pow((e4 + 0.055) / 1.055, 2.4)) + 0.7152 * (r3 <= 0.03928 ? r3 / 12.92 : t2.pow((r3 + 0.055) / 1.055, 2.4)) + 0.0722 * (n3 <= 0.03928 ? n3 / 12.92 : t2.pow((n3 + 0.055) / 1.055, 2.4));
        }, setAlpha: function(e4) {
          return this._a = F2(e4), this._roundA = i2(100 * this._a) / 100, this;
        }, toHsv: function() {
          var e4 = f2(this._r, this._g, this._b);
          return { h: 360 * e4.h, s: e4.s, v: e4.v, a: this._a };
        }, toHsvString: function() {
          var e4 = f2(this._r, this._g, this._b), t3 = i2(360 * e4.h), r3 = i2(100 * e4.s), n3 = i2(100 * e4.v);
          return 1 == this._a ? "hsv(" + t3 + ", " + r3 + "%, " + n3 + "%)" : "hsva(" + t3 + ", " + r3 + "%, " + n3 + "%, " + this._roundA + ")";
        }, toHsl: function() {
          var e4 = d2(this._r, this._g, this._b);
          return { h: 360 * e4.h, s: e4.s, l: e4.l, a: this._a };
        }, toHslString: function() {
          var e4 = d2(this._r, this._g, this._b), t3 = i2(360 * e4.h), r3 = i2(100 * e4.s), n3 = i2(100 * e4.l);
          return 1 == this._a ? "hsl(" + t3 + ", " + r3 + "%, " + n3 + "%)" : "hsla(" + t3 + ", " + r3 + "%, " + n3 + "%, " + this._roundA + ")";
        }, toHex: function(e4) {
          return m2(this._r, this._g, this._b, e4);
        }, toHexString: function(e4) {
          return "#" + this.toHex(e4);
        }, toHex8: function(e4) {
          return y2(this._r, this._g, this._b, this._a, e4);
        }, toHex8String: function(e4) {
          return "#" + this.toHex8(e4);
        }, toRgb: function() {
          return { r: i2(this._r), g: i2(this._g), b: i2(this._b), a: this._a };
        }, toRgbString: function() {
          return 1 == this._a ? "rgb(" + i2(this._r) + ", " + i2(this._g) + ", " + i2(this._b) + ")" : "rgba(" + i2(this._r) + ", " + i2(this._g) + ", " + i2(this._b) + ", " + this._roundA + ")";
        }, toPercentageRgb: function() {
          return { r: i2(100 * D2(this._r, 255)) + "%", g: i2(100 * D2(this._g, 255)) + "%", b: i2(100 * D2(this._b, 255)) + "%", a: this._a };
        }, toPercentageRgbString: function() {
          return 1 == this._a ? "rgb(" + i2(100 * D2(this._r, 255)) + "%, " + i2(100 * D2(this._g, 255)) + "%, " + i2(100 * D2(this._b, 255)) + "%)" : "rgba(" + i2(100 * D2(this._r, 255)) + "%, " + i2(100 * D2(this._g, 255)) + "%, " + i2(100 * D2(this._b, 255)) + "%, " + this._roundA + ")";
        }, toName: function() {
          return 0 === this._a ? "transparent" : !(this._a < 1) && (M2[m2(this._r, this._g, this._b, true)] || false);
        }, toFilter: function(e4) {
          var t3 = "#" + g2(this._r, this._g, this._b, this._a), r3 = t3, n3 = this._gradientType ? "GradientType = 1, " : "";
          if (e4) {
            var o3 = l2(e4);
            r3 = "#" + g2(o3._r, o3._g, o3._b, o3._a);
          }
          return "progid:DXImageTransform.Microsoft.gradient(" + n3 + "startColorstr=" + t3 + ",endColorstr=" + r3 + ")";
        }, toString: function(e4) {
          var t3 = !!e4;
          e4 = e4 || this._format;
          var r3 = false, n3 = this._a < 1 && this._a >= 0;
          return t3 || !n3 || "hex" !== e4 && "hex6" !== e4 && "hex3" !== e4 && "hex4" !== e4 && "hex8" !== e4 && "name" !== e4 ? ("rgb" === e4 && (r3 = this.toRgbString()), "prgb" === e4 && (r3 = this.toPercentageRgbString()), "hex" !== e4 && "hex6" !== e4 || (r3 = this.toHexString()), "hex3" === e4 && (r3 = this.toHexString(true)), "hex4" === e4 && (r3 = this.toHex8String(true)), "hex8" === e4 && (r3 = this.toHex8String()), "name" === e4 && (r3 = this.toName()), "hsl" === e4 && (r3 = this.toHslString()), "hsv" === e4 && (r3 = this.toHsvString()), r3 || this.toHexString()) : "name" === e4 && 0 === this._a ? this.toName() : this.toRgbString();
        }, clone: function() {
          return l2(this.toString());
        }, _applyModification: function(e4, t3) {
          var r3 = e4.apply(null, [this].concat([].slice.call(t3)));
          return this._r = r3._r, this._g = r3._g, this._b = r3._b, this.setAlpha(r3._a), this;
        }, lighten: function() {
          return this._applyModification(k2, arguments);
        }, brighten: function() {
          return this._applyModification(S2, arguments);
        }, darken: function() {
          return this._applyModification(x2, arguments);
        }, desaturate: function() {
          return this._applyModification(v2, arguments);
        }, saturate: function() {
          return this._applyModification(b2, arguments);
        }, greyscale: function() {
          return this._applyModification(w2, arguments);
        }, spin: function() {
          return this._applyModification(C2, arguments);
        }, _applyCombination: function(e4, t3) {
          return e4.apply(null, [this].concat([].slice.call(t3)));
        }, analogous: function() {
          return this._applyCombination(O2, arguments);
        }, complement: function() {
          return this._applyCombination(E2, arguments);
        }, monochromatic: function() {
          return this._applyCombination(P2, arguments);
        }, splitcomplement: function() {
          return this._applyCombination(R2, arguments);
        }, triad: function() {
          return this._applyCombination(T2, arguments);
        }, tetrad: function() {
          return this._applyCombination(A2, arguments);
        } }, l2.fromRatio = function(e4, t3) {
          if ("object" == typeof e4) {
            var r3 = {};
            for (var n3 in e4) e4.hasOwnProperty(n3) && (r3[n3] = "a" === n3 ? e4[n3] : q(e4[n3]));
            e4 = r3;
          }
          return l2(e4, t3);
        }, l2.equals = function(e4, t3) {
          return !(!e4 || !t3) && l2(e4).toRgbString() == l2(t3).toRgbString();
        }, l2.random = function() {
          return l2.fromRatio({ r: c2(), g: c2(), b: c2() });
        }, l2.mix = function(e4, t3, r3) {
          r3 = 0 === r3 ? 0 : r3 || 50;
          var n3 = l2(e4).toRgb(), o3 = l2(t3).toRgb(), i3 = r3 / 100;
          return l2({ r: (o3.r - n3.r) * i3 + n3.r, g: (o3.g - n3.g) * i3 + n3.g, b: (o3.b - n3.b) * i3 + n3.b, a: (o3.a - n3.a) * i3 + n3.a });
        }, l2.readability = function(e4, r3) {
          var n3 = l2(e4), o3 = l2(r3);
          return (t2.max(n3.getLuminance(), o3.getLuminance()) + 0.05) / (t2.min(n3.getLuminance(), o3.getLuminance()) + 0.05);
        }, l2.isReadable = function(e4, t3, r3) {
          var n3, o3, i3 = l2.readability(e4, t3);
          switch (o3 = false, (n3 = J(r3)).level + n3.size) {
            case "AAsmall":
            case "AAAlarge":
              o3 = i3 >= 4.5;
              break;
            case "AAlarge":
              o3 = i3 >= 3;
              break;
            case "AAAsmall":
              o3 = i3 >= 7;
          }
          return o3;
        }, l2.mostReadable = function(e4, t3, r3) {
          var n3, o3, i3, a3, s3 = null, c3 = 0;
          o3 = (r3 = r3 || {}).includeFallbackColors, i3 = r3.level, a3 = r3.size;
          for (var u3 = 0; u3 < t3.length; u3++) (n3 = l2.readability(e4, t3[u3])) > c3 && (c3 = n3, s3 = l2(t3[u3]));
          return l2.isReadable(e4, s3, { level: i3, size: a3 }) || !o3 ? s3 : (r3.includeFallbackColors = false, l2.mostReadable(e4, ["#fff", "#000"], r3));
        };
        var I2 = l2.names = { aliceblue: "f0f8ff", antiquewhite: "faebd7", aqua: "0ff", aquamarine: "7fffd4", azure: "f0ffff", beige: "f5f5dc", bisque: "ffe4c4", black: "000", blanchedalmond: "ffebcd", blue: "00f", blueviolet: "8a2be2", brown: "a52a2a", burlywood: "deb887", burntsienna: "ea7e5d", cadetblue: "5f9ea0", chartreuse: "7fff00", chocolate: "d2691e", coral: "ff7f50", cornflowerblue: "6495ed", cornsilk: "fff8dc", crimson: "dc143c", cyan: "0ff", darkblue: "00008b", darkcyan: "008b8b", darkgoldenrod: "b8860b", darkgray: "a9a9a9", darkgreen: "006400", darkgrey: "a9a9a9", darkkhaki: "bdb76b", darkmagenta: "8b008b", darkolivegreen: "556b2f", darkorange: "ff8c00", darkorchid: "9932cc", darkred: "8b0000", darksalmon: "e9967a", darkseagreen: "8fbc8f", darkslateblue: "483d8b", darkslategray: "2f4f4f", darkslategrey: "2f4f4f", darkturquoise: "00ced1", darkviolet: "9400d3", deeppink: "ff1493", deepskyblue: "00bfff", dimgray: "696969", dimgrey: "696969", dodgerblue: "1e90ff", firebrick: "b22222", floralwhite: "fffaf0", forestgreen: "228b22", fuchsia: "f0f", gainsboro: "dcdcdc", ghostwhite: "f8f8ff", gold: "ffd700", goldenrod: "daa520", gray: "808080", green: "008000", greenyellow: "adff2f", grey: "808080", honeydew: "f0fff0", hotpink: "ff69b4", indianred: "cd5c5c", indigo: "4b0082", ivory: "fffff0", khaki: "f0e68c", lavender: "e6e6fa", lavenderblush: "fff0f5", lawngreen: "7cfc00", lemonchiffon: "fffacd", lightblue: "add8e6", lightcoral: "f08080", lightcyan: "e0ffff", lightgoldenrodyellow: "fafad2", lightgray: "d3d3d3", lightgreen: "90ee90", lightgrey: "d3d3d3", lightpink: "ffb6c1", lightsalmon: "ffa07a", lightseagreen: "20b2aa", lightskyblue: "87cefa", lightslategray: "789", lightslategrey: "789", lightsteelblue: "b0c4de", lightyellow: "ffffe0", lime: "0f0", limegreen: "32cd32", linen: "faf0e6", magenta: "f0f", maroon: "800000", mediumaquamarine: "66cdaa", mediumblue: "0000cd", mediumorchid: "ba55d3", mediumpurple: "9370db", mediumseagreen: "3cb371", mediumslateblue: "7b68ee", mediumspringgreen: "00fa9a", mediumturquoise: "48d1cc", mediumvioletred: "c71585", midnightblue: "191970", mintcream: "f5fffa", mistyrose: "ffe4e1", moccasin: "ffe4b5", navajowhite: "ffdead", navy: "000080", oldlace: "fdf5e6", olive: "808000", olivedrab: "6b8e23", orange: "ffa500", orangered: "ff4500", orchid: "da70d6", palegoldenrod: "eee8aa", palegreen: "98fb98", paleturquoise: "afeeee", palevioletred: "db7093", papayawhip: "ffefd5", peachpuff: "ffdab9", peru: "cd853f", pink: "ffc0cb", plum: "dda0dd", powderblue: "b0e0e6", purple: "800080", rebeccapurple: "663399", red: "f00", rosybrown: "bc8f8f", royalblue: "4169e1", saddlebrown: "8b4513", salmon: "fa8072", sandybrown: "f4a460", seagreen: "2e8b57", seashell: "fff5ee", sienna: "a0522d", silver: "c0c0c0", skyblue: "87ceeb", slateblue: "6a5acd", slategray: "708090", slategrey: "708090", snow: "fffafa", springgreen: "00ff7f", steelblue: "4682b4", tan: "d2b48c", teal: "008080", thistle: "d8bfd8", tomato: "ff6347", turquoise: "40e0d0", violet: "ee82ee", wheat: "f5deb3", white: "fff", whitesmoke: "f5f5f5", yellow: "ff0", yellowgreen: "9acd32" }, M2 = l2.hexNames = N2(I2);
        function N2(e4) {
          var t3 = {};
          for (var r3 in e4) e4.hasOwnProperty(r3) && (t3[e4[r3]] = r3);
          return t3;
        }
        function F2(e4) {
          return e4 = parseFloat(e4), (isNaN(e4) || e4 < 0 || e4 > 1) && (e4 = 1), e4;
        }
        function D2(e4, r3) {
          W2(e4) && (e4 = "100%");
          var n3 = z2(e4);
          return e4 = a2(r3, s2(0, parseFloat(e4))), n3 && (e4 = parseInt(e4 * r3, 10) / 100), t2.abs(e4 - r3) < 1e-6 ? 1 : e4 % r3 / parseFloat(r3);
        }
        function j2(e4) {
          return a2(1, s2(0, e4));
        }
        function L2(e4) {
          return parseInt(e4, 16);
        }
        function W2(e4) {
          return "string" == typeof e4 && -1 != e4.indexOf(".") && 1 === parseFloat(e4);
        }
        function z2(e4) {
          return "string" == typeof e4 && -1 != e4.indexOf("%");
        }
        function H(e4) {
          return 1 == e4.length ? "0" + e4 : "" + e4;
        }
        function q(e4) {
          return e4 <= 1 && (e4 = 100 * e4 + "%"), e4;
        }
        function U(e4) {
          return t2.round(255 * parseFloat(e4)).toString(16);
        }
        function B(e4) {
          return L2(e4) / 255;
        }
        var $, G, V, Y = (G = "[\\s|\\(]+(" + ($ = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)") + ")[,|\\s]+(" + $ + ")[,|\\s]+(" + $ + ")\\s*\\)?", V = "[\\s|\\(]+(" + $ + ")[,|\\s]+(" + $ + ")[,|\\s]+(" + $ + ")[,|\\s]+(" + $ + ")\\s*\\)?", { CSS_UNIT: new RegExp($), rgb: new RegExp("rgb" + G), rgba: new RegExp("rgba" + V), hsl: new RegExp("hsl" + G), hsla: new RegExp("hsla" + V), hsv: new RegExp("hsv" + G), hsva: new RegExp("hsva" + V), hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/, hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/, hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/, hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/ });
        function K(e4) {
          return !!Y.CSS_UNIT.exec(e4);
        }
        function X(e4) {
          e4 = e4.replace(r2, "").replace(n2, "").toLowerCase();
          var t3, o3 = false;
          if (I2[e4]) e4 = I2[e4], o3 = true;
          else if ("transparent" == e4) return { r: 0, g: 0, b: 0, a: 0, format: "name" };
          return (t3 = Y.rgb.exec(e4)) ? { r: t3[1], g: t3[2], b: t3[3] } : (t3 = Y.rgba.exec(e4)) ? { r: t3[1], g: t3[2], b: t3[3], a: t3[4] } : (t3 = Y.hsl.exec(e4)) ? { h: t3[1], s: t3[2], l: t3[3] } : (t3 = Y.hsla.exec(e4)) ? { h: t3[1], s: t3[2], l: t3[3], a: t3[4] } : (t3 = Y.hsv.exec(e4)) ? { h: t3[1], s: t3[2], v: t3[3] } : (t3 = Y.hsva.exec(e4)) ? { h: t3[1], s: t3[2], v: t3[3], a: t3[4] } : (t3 = Y.hex8.exec(e4)) ? { r: L2(t3[1]), g: L2(t3[2]), b: L2(t3[3]), a: B(t3[4]), format: o3 ? "name" : "hex8" } : (t3 = Y.hex6.exec(e4)) ? { r: L2(t3[1]), g: L2(t3[2]), b: L2(t3[3]), format: o3 ? "name" : "hex" } : (t3 = Y.hex4.exec(e4)) ? { r: L2(t3[1] + "" + t3[1]), g: L2(t3[2] + "" + t3[2]), b: L2(t3[3] + "" + t3[3]), a: B(t3[4] + "" + t3[4]), format: o3 ? "name" : "hex8" } : !!(t3 = Y.hex3.exec(e4)) && { r: L2(t3[1] + "" + t3[1]), g: L2(t3[2] + "" + t3[2]), b: L2(t3[3] + "" + t3[3]), format: o3 ? "name" : "hex" };
        }
        function J(e4) {
          var t3, r3;
          return "AA" !== (t3 = ((e4 = e4 || { level: "AA", size: "small" }).level || "AA").toUpperCase()) && "AAA" !== t3 && (t3 = "AA"), "small" !== (r3 = (e4.size || "small").toLowerCase()) && "large" !== r3 && (r3 = "small"), { level: t3, size: r3 };
        }
        e3.exports ? e3.exports = l2 : window.tinycolor = l2;
      })(Math);
    })), p = d("#14161a").setAlpha(0.5).toRgbString(), f = d("#14161a").toRgbString(), h = 10, m = 0.6, y = 21.5, g = 3, v = 3, b = 4.5, w = 2, k = { light: { background: d("#ffffff").toRgbString(), foreground: d("#14161a").toRgbString(), default_large_content_text: d("#14161a").setAlpha(0.7).toRgbString(), fallback_large_content_text: d("#FFFFFF").setAlpha(0.7).toRgbString(), primary_button_text: d("#14161a").setAlpha(0.5).toRgbString(), background_hover: d("#1a1a1a").toRgbString(), background_active: d("#333333").toRgbString() }, dark: { background: d("#14161a").toRgbString(), foreground: d("#f7f7f7").toRgbString(), default_large_content_text: d("#f7f7f7").setAlpha(0.4).toRgbString(), fallback_large_content_text: d("#14161a").setAlpha(0.4).toRgbString(), primary_button_text: d("#f7f7f7").toRgbString(), background_hover: d("#f7f7f7").toRgbString(), background_active: d("#f7f7f7").toRgbString() } };
    function S(e3, t2, r2) {
      return d.readability(e3, t2) >= 4.5 ? t2 : r2;
    }
    function x(e3) {
      var t2 = d(e3).toHsl(), r2 = k.light.background, n2 = d({ h: t2.h, s: t2.s, l: 85 }).toRgbString();
      return E(n2, e3, g) || (n2 = k.light.background), { greeting_text_color: n2, introduction_text_color: r2, secondary_type: "dark" };
    }
    function C(e3) {
      var t2 = d(e3).toHsl(), r2 = k.light.foreground, n2 = d({ h: t2.h, s: 5, l: 50 }).toRgbString();
      return E(n2, e3, g) || (n2 = k.light.foreground), { greeting_text_color: n2, introduction_text_color: r2, secondary_type: "light" };
    }
    function E(e3, t2) {
      var r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : v;
      return d.readability(t2, e3) >= r2;
    }
    function T(e3, t2) {
      var r2 = k[t2].background;
      if (E(e3, r2, w)) return null;
      for (var n2 = "light" === t2, o2 = d(e3), i2 = 5; i2 <= 60; i2 += 5) {
        var a2 = n2 ? o2.clone().darken(i2) : o2.clone().lighten(i2);
        if (E(a2.toRgbString(), r2, w)) return a2;
      }
      return d(n2 ? k.light.foreground : k.light.background);
    }
    function A(e3, t2) {
      return E(e3, t2, w) ? e3 : d.readability(t2, "#ffffff") > d.readability(t2, "#000000") ? k.light.background : k.light.foreground;
    }
    function R(e3) {
      var t2 = d(e3).toHsl().l, r2 = 100 * (0.95 - t2), n2 = d(e3).lighten(r2).toRgbString(), o2 = 100 * (t2 - 0.85), i2 = d(e3).darken(o2).toRgbString(), a2 = 100 * (t2 - 0.3), s2 = d(e3).darken(a2).toRgbString(), c2 = 100 * (t2 - 0.25), l2 = d(e3).darken(c2).toRgbString();
      return t2 < 0.35 ? { light: n2, dark: e3 } : t2 > 0.9 ? { light: i2, dark: S(i2, s2, l2) } : { light: n2, dark: S(n2, s2, l2) };
    }
    function O(e3) {
      var t2 = d(e3).toHsl().l, r2 = 120 * (0.85 - t2), n2 = d(e3).lighten(r2).toRgbString(), o2 = 80 * (t2 - 0.75), i2 = d(e3).darken(o2).toRgbString(), a2 = 90 * (t2 - 0.4), s2 = d(e3).darken(a2).toRgbString(), c2 = 95 * (t2 - 0.35), l2 = d(e3).darken(c2).toRgbString();
      return t2 < 0.25 ? { light: n2, dark: e3 } : t2 > 0.8 ? { light: e3, dark: S(n2, s2, l2) } : { light: n2, dark: S(n2, i2, s2) };
    }
    function P(e3, t2, r2, n2, o2) {
      var i2 = arguments.length > 5 && void 0 !== arguments[5] && arguments[5], s2 = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "light";
      this.primary = e3.toRgbString(), this.secondary = t2.toRgbString(), this.primaryVariant = r2.toRgbString(), this.secondaryVariant = n2.toRgbString(), this.gradientEnd = o2.toRgbString();
      var c2 = e3.getLuminance() < 0.2 ? "lighten" : "darken", l2 = e3.clone(), u2 = e3.clone();
      this.primaryHover = l2[c2](10).toRgbString(), this.primaryActive = u2[c2](20).toRgbString();
      var _2 = "light" === s2, h2 = _2 ? R(this.primary) : O(this.primary), m2 = T(this.primary, s2), g2 = m2 ? m2.toRgbString() : this.primary, v2 = this.primaryHover, b2 = this.primaryActive;
      if (m2) {
        var w2 = m2.getLuminance() < 0.2 ? "lighten" : "darken";
        v2 = m2.clone()[w2](10).toRgbString(), b2 = m2.clone()[w2](20).toRgbString();
      }
      var S2 = { gradient_start_color: this.secondary, gradient_end_color: this.gradientEnd, card_border_top_color: this.primaryVariant, button_background_color: g2, button_background_color_hover: v2, button_background_color_active: b2, primary_on_white_contrast: Math.round(1e3 * d.readability(k[s2].background, this.primary)) / 1e3, secondary_on_white_contrast: Math.round(1e3 * d.readability(k[s2].background, this.secondary)) / 1e3, quick_reply_text_color: _2 ? h2.dark : h2.light, quick_reply_background_color: _2 ? h2.light : h2.dark, avatar_background_color: d(this.primary).darken(y).toRgbString() };
      this.generateLightPrimaryLightSecondary = function() {
        return a(a(a({}, S2), C(this.secondary)), {}, { header_title_color: k[s2].foreground, header_text_color: k[s2].default_large_content_text, launcher_icon_color: i2 ? f : p, button_text_color: A(i2 ? f : p, S2.button_background_color), link_color: _2 ? k[s2].foreground : this.primary, link_color_hover: _2 ? k[s2].background_hover : this.primaryHover, link_color_active: _2 ? k[s2].background_active : this.primaryActive, primary_type: "light", secondary_type: "light" });
      }, this.generateLightPrimaryDarkSecondary = function() {
        return a(a(a({}, S2), x(this.secondary)), {}, { header_title_color: k[s2].background, header_text_color: k[s2].fallback_large_content_text, launcher_icon_color: i2 ? f : k[s2].primary_button_text, button_text_color: A(i2 ? f : k[s2].primary_button_text, S2.button_background_color), link_color: _2 ? k[s2].foreground : this.primary, link_color_hover: _2 ? k[s2].background_hover : this.primaryHover, link_color_active: _2 ? k[s2].background_active : this.primaryActive, primary_type: "light", secondary_type: "dark" });
      }, this.generateDarkPrimaryLightSecondary = function() {
        return a(a(a({}, S2), C(this.secondary)), {}, { header_title_color: k[s2].foreground, header_text_color: k[s2].default_large_content_text, launcher_icon_color: _2 ? k[s2].background : k[s2].foreground, button_text_color: A(_2 ? k[s2].background : k[s2].foreground, S2.button_background_color), link_color: _2 ? this.primary : k[s2].foreground, link_color_hover: _2 ? this.primaryHover : k[s2].background_hover, link_color_active: _2 ? this.primaryActive : k[s2].background_active, primary_type: "dark", secondary_type: "light" });
      }, this.generateDarkPrimaryDarkSecondary = function() {
        return a(a(a({}, S2), x(this.secondary)), {}, { header_title_color: k[s2].background, header_text_color: k[s2].fallback_large_content_text, launcher_icon_color: _2 ? k[s2].background : k[s2].foreground, button_text_color: A(_2 ? k[s2].background : k[s2].foreground, S2.button_background_color), link_color: _2 ? this.primary : k[s2].foreground, link_color_hover: _2 ? this.primaryHover : k[s2].background_hover, link_color_active: _2 ? this.primaryActive : k[s2].background_active, primary_type: "dark", secondary_type: "dark" });
      };
    }
    function I(e3, t2, r2) {
      var n2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : m;
      switch (r2) {
        case "contrast-ratio-4.5":
          return !E(k[t2].background, e3, b);
        case "contrast-ratio-3.0":
          return !E(k[t2].background, e3, v);
        default:
          return e3.getLuminance() > n2;
      }
    }
    function M(e3) {
      if (!Boolean(e3.primaryColor)) throw "A primary color was not provided to the color calculation";
      var t2 = e3.themeMode || "light", r2 = d(e3.primaryColor), n2 = r2.clone().setAlpha(0.5), o2 = d(e3.secondaryColor || e3.primaryColor), i2 = o2.toHsv(), a2 = d({ h: i2.h, s: Math.min(i2.s, 0.12), v: 1 }), s2 = o2.clone();
      s2.darken(e3.darkenAmount || h);
      var c2 = I(r2, "light", e3.contrastCheckMethod, e3.brightnessCutoff), l2 = I(o2, "light", e3.contrastCheckMethod, e3.brightnessCutoff), u2 = "contrast-ratio-4.5" === e3.contrastCheckMethod || "contrast-ratio-3.0" === e3.contrastCheckMethod, _2 = new P(r2, o2, n2, a2, s2, "pureBlackActionColors" in e3 ? e3.pureBlackActionColors : u2, t2);
      return c2 && l2 ? _2.generateLightPrimaryLightSecondary() : c2 && !l2 ? _2.generateLightPrimaryDarkSecondary() : !c2 && l2 ? _2.generateDarkPrimaryLightSecondary() : c2 || l2 ? void 0 : _2.generateDarkPrimaryDarkSecondary();
    }
    M.tinycolor = d;
    var N = function(e3, t2) {
      var r2 = d(t2);
      return [r2.clone().lighten(10).desaturate(e3), r2.clone().lighten(20).desaturate(e3), r2.clone().lighten(30).desaturate(e3), r2.clone().lighten(40).desaturate(e3), r2.clone().lighten(50).desaturate(e3), r2.clone().lighten(60).desaturate(e3), r2.clone().lighten(70).desaturate(e3), r2.clone().lighten(80).desaturate(e3), r2.clone().lighten(90).desaturate(e3), r2.clone().lighten(100).desaturate(e3)];
    }, F = function(e3, t2) {
      var r2 = d(t2);
      return [r2.clone().darken(10).desaturate(e3), r2.clone().darken(20).desaturate(e3), r2.clone().darken(30).desaturate(e3), r2.clone().darken(40).desaturate(e3), r2.clone().darken(50).desaturate(e3), r2.clone().darken(60).desaturate(e3), r2.clone().darken(70).desaturate(e3), r2.clone().darken(80).desaturate(e3), r2.clone().darken(90).desaturate(e3), r2.clone().darken(100).desaturate(e3)];
    }, D = 0.5, j = 0.15, L = 50, W = function(e3) {
      return d(e3).toHsl().l;
    }, z = function(e3) {
      var t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : L, r2 = W(e3), n2 = r2 > D, o2 = N(r2 < j ? 1.5 * t2 : t2, e3), i2 = F(t2, e3), a2 = (n2 ? [].concat(s(i2), s(o2)) : [].concat(s(o2), s(i2))).find((function(t3) {
        return E(t3, e3, b);
      }));
      if (!a2) return { foregroundColor: null, isLightColor: false };
      var c2 = W(a2) > r2;
      return { foregroundColor: a2.toHexString(), isLightColor: c2 };
    };
    return M.getAccessibleForegroundColorForBackground = z, M;
  })();
}, 13560(e) {
  var t;
  globalThis, t = () => (() => {
    "use strict";
    var e2 = { d: (t3, r2) => {
      for (var n2 in r2) e2.o(r2, n2) && !e2.o(t3, n2) && Object.defineProperty(t3, n2, { enumerable: true, get: r2[n2] });
    }, o: (e3, t3) => Object.prototype.hasOwnProperty.call(e3, t3), r: (e3) => {
      "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e3, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e3, "__esModule", { value: true });
    } }, t2 = {};
    e2.r(t2), e2.d(t2, { default: () => S });
    var r = { NEXUS_CLIENT_VERSION: "0.21.0", IS_TYPING_THROTTLE: 1e3, PRESENCE_INTERVAL: 12e4, PRESENCE_ENABLED: true, PING_TIMEOUT: 45e3, PONG_TIMEOUT: 1e4, WEBSOCKET_CONNECT_TIMEOUT: 3e4, EVENT_BUFFER_TTL: 3e4 };
    const n = new ((function() {
      function e3() {
        Object.assign(this, r);
      }
      return e3.prototype.reset = function() {
        Object.assign(this, r);
      }, e3.prototype.setOptions = function(e4) {
        Object.assign(this, e4);
      }, e3;
    })())();
    var o = "NexusClient - ";
    const i = new ((function() {
      function e3() {
        this.logger = console;
      }
      return e3.prototype.destroy = function() {
        this.logger = null;
      }, e3.prototype.setLogger = function(e4) {
        this.logger = e4;
      }, e3.prototype.info = function(e4) {
        window.NEXUS_DEBUG_LOGGING && console.log(o + e4), this.logger && this.logger.info(o + e4);
      }, e3.prototype.error = function(e4) {
        window.NEXUS_DEBUG_LOGGING && console.error(o + e4), this.logger && this.logger.error(o + e4);
      }, e3;
    })())();
    var a = "nexusclient-js.", s = { increment: function(e3) {
    }, timing: function(e3, t3) {
    } };
    const c = new ((function() {
      function e3() {
        this._sink = s;
      }
      return e3.prototype.setSink = function(e4) {
        this._sink = e4;
      }, e3.prototype.reset = function() {
        this._sink = s;
      }, e3.prototype.increment = function(e4) {
        this._sink.increment(a + e4);
      }, e3.prototype.timing = function(e4, t3) {
        this._sink.timing(a + e4, t3);
      }, e3;
    })())(), l = (function() {
      function e3(e4, t3, r2, n2, o2) {
        this.initialBaseDelay = e4, this.maxBaseDelay = t3, this.backoffMultiplier = r2, this.minRandom = n2, this.maxRandom = o2, this.reset();
      }
      return e3.prototype.reset = function() {
        this.nextInitialBaseDelay = this.initialBaseDelay;
      }, e3.prototype.next = function() {
        if (this.nextInitialBaseDelay > this.maxBaseDelay) return this.reset(), Math.floor(this.maxBaseDelay * this.randomFloat(this.minRandom, this.maxRandom));
        var e4 = Math.floor(this.nextInitialBaseDelay * this.randomFloat(this.minRandom, this.maxRandom));
        return this.nextInitialBaseDelay = this.nextInitialBaseDelay * this.backoffMultiplier, e4;
      }, e3.prototype.randomFloat = function(e4, t3) {
        return Math.random() * (t3 - e4) + e4;
      }, e3;
    })();
    function u(e3, t3) {
      for (var r2 in e3) e3.hasOwnProperty(r2) && t3(r2, e3[r2]);
    }
    function _(e3, t3) {
      return [].concat(e3, t3).filter((function(e4, t4, r2) {
        return r2.indexOf(e4) === t4;
      }));
    }
    function d(e3, t3) {
      return e3.filter((function(e4) {
        return !t3.includes(e4);
      }));
    }
    function p() {
      var e3 = document;
      return void 0 !== e3.hidden || void 0 !== e3.mozHidden || void 0 !== e3.msHidden || void 0 !== e3.webkitHidden;
    }
    const f = (function() {
      function e3(e4) {
        this._nexusWebSocket = e4, this._topics = [];
      }
      return e3.prototype.subscribe = function(e4) {
        this._topics = _(this._topics, e4), this._publish_event("nx.Subscribe", e4);
      }, e3.prototype.unsubscribe = function(e4) {
        this._topics = d(this._topics, e4), this._publish_event("nx.Unsubscribe", e4);
      }, e3.prototype.hasNoSubscriptions = function() {
        return 0 === this._topics.length;
      }, e3.prototype.flush = function() {
        this._topics.length > 0 && this.subscribe(this._topics);
      }, e3.prototype.destroy = function() {
        this._nexusWebSocket = null, this._topics = [];
      }, e3.setEventTopics = function(e4) {
        var t3 = this._event_topics(e4.eventName, e4.eventData);
        return t3 && (e4["nx.Topics"] = t3), e4;
      }, e3.isTopicEvent = function(e4) {
        return ["nx.Subscribe", "nx.Unsubscribe"].includes(e4.eventName);
      }, e3._event_topics = function(e4, t3) {
        switch (e4) {
          case "AdminIsTyping":
          case "UserIsTyping":
          case "ConversationSeen":
          case "AdminIsTypingANote":
          case "UserContentSeenByAdmin":
          case "NewComment":
            return t3.conversationId ? ["conversation/".concat(t3.conversationId)] : ["conversation/new"];
          default:
            return false;
        }
      }, e3.prototype._publish_event = function(e4, t3) {
        this._nexusWebSocket && this._nexusWebSocket.isWebsocketTransport() && this._nexusWebSocket.publish({ eventName: e4, "nx.Topics": t3 });
      }, e3;
    })(), h = (function() {
      function e3(e4) {
        this._publish = e4, this._events = {}, this._conversationEvents = {};
      }
      return e3.prototype.getEvents = function() {
        return { events: this._events, conversationEvents: this._conversationEvents };
      }, e3.prototype.pushEvent = function(e4) {
        if (!f.isTopicEvent(e4)) {
          var t3 = e4.eventData && e4.eventData.conversationId;
          t3 ? this._pushConversationEvent(t3, e4) : this._pushEvent(e4);
        }
      }, e3.prototype.flush = function() {
        this._flushEvents(this._events), this._events = {}, this._flushConversationEvents(), this._conversationEvents = {};
      }, e3.prototype._pushEvent = function(e4) {
        var t3 = (/* @__PURE__ */ new Date()).getTime();
        this._events[t3] = e4;
      }, e3.prototype._pushConversationEvent = function(e4, t3) {
        var r2 = (/* @__PURE__ */ new Date()).getTime(), n2 = this._conversationEvents[e4] || {};
        n2[r2] = t3, this._conversationEvents[e4] = n2;
      }, e3.prototype._flushEvents = function(e4) {
        var t3 = this, r2 = (/* @__PURE__ */ new Date()).getTime();
        u(e4, (function(e5, o2) {
          r2 - e5 < n.EVENT_BUFFER_TTL && t3._publish(o2);
        }));
      }, e3.prototype._flushConversationEvents = function() {
        var e4 = this;
        u(this._conversationEvents, (function(t3, r2) {
          return e4._flushEvents(r2);
        }));
      }, e3;
    })(), m = function(e3, t3, r2) {
      var n2 = null, o2 = -1, i2 = null, a2 = null, s2 = false !== (null == r2 ? void 0 : r2.trailing), c2 = function() {
        if (o2 = Date.now(), n2 = null, i2) try {
          e3.apply(a2, i2);
        } finally {
          i2 = null, a2 = null;
        }
      }, l2 = function() {
        for (var r3 = [], l3 = 0; l3 < arguments.length; l3++) r3[l3] = arguments[l3];
        var u2 = Date.now();
        if (a2 = this, i2 = r3, o2 < 0 || u2 - o2 >= t3) {
          n2 && (clearTimeout(n2), n2 = null), o2 = u2;
          try {
            e3.apply(a2, i2);
          } finally {
            i2 = null, a2 = null;
          }
        } else !n2 && s2 && (n2 = setTimeout(c2, t3 - (u2 - o2)));
      };
      return l2.cancel = function() {
        n2 && (clearTimeout(n2), n2 = null), o2 = -1, i2 = null, a2 = null;
      }, l2;
    }, y = (function() {
      function e3(e4) {
        this._throttlePresenceEvent = this._createSendPresenceEventThrottle(), this._nexusWebSocket = e4, this._initPageVisibilityListenners();
      }
      return e3.prototype.start = function() {
        var e4 = this;
        this._presenceInterval || (this._throttlePresenceEvent(), this._presenceInterval = setInterval((function() {
          e4._throttlePresenceEvent();
        }), n.PRESENCE_INTERVAL));
      }, e3.prototype.stop = function() {
        this._presenceInterval && clearInterval(this._presenceInterval), this._presenceInterval = null;
      }, e3.prototype.destroy = function() {
        this.stop(), this._teardownPageVisibilityListeners(), this._nexusWebSocket = null;
      }, e3.prototype.reset = function() {
        this.stop(), this._throttlePresenceEvent.cancel(), this.start();
      }, e3.prototype._sendPresenceEvent = function() {
        n.PRESENCE_ENABLED && this._nexusWebSocket && this._nexusWebSocket.publish({ eventName: "nx.UserPresence" });
      }, e3.prototype._createSendPresenceEventThrottle = function() {
        return m(this._sendPresenceEvent.bind(this), n.PRESENCE_INTERVAL);
      }, e3.prototype._initPageVisibilityListenners = function() {
        var e4, t3;
        p() && (this._visibilityEvent = (void 0 !== (t3 = document).hidden ? e4 = "visibilitychange" : void 0 !== t3.mozHidden ? e4 = "mozvisibilitychange" : void 0 !== t3.msHidden ? e4 = "msvisibilitychange" : void 0 !== t3.webkitHidden && (e4 = "webkitvisibilitychange"), e4), this._onPageVisibleBound = this._onPageVisibilityChange.bind(this), window.addEventListener(this._visibilityEvent, this._onPageVisibleBound));
      }, e3.prototype._teardownPageVisibilityListeners = function() {
        p() && window.removeEventListener(this._visibilityEvent, this._onPageVisibleBound);
      }, e3.prototype._onPageVisibilityChange = function() {
        var e4;
        (void 0 !== (e4 = document).hidden ? e4.hidden : void 0 !== e4.mozHidden ? e4.mozHidden : void 0 !== e4.msHidden ? e4.msHidden : void 0 !== e4.webkitHidden && e4.webkitHidden) ? this.stop() : this.start();
      }, e3;
    })(), g = (function() {
      function e3(e4, t3) {
        this.nexusWebSocket = e4, this.onError = t3;
      }
      return e3.prototype.start = function() {
        var e4 = this;
        this._pingTestTimer = setTimeout((function() {
          e4._ping(), e4._pongTestTimer = setTimeout((function() {
            e4.onError();
          }), n.PONG_TIMEOUT);
        }), n.PING_TIMEOUT);
      }, e3.prototype.ack = function() {
        this.reset();
      }, e3.prototype.reset = function() {
        this._stopPingPong(), this.start();
      }, e3.prototype.destroy = function() {
        this._stopPingPong(), this.nexusWebSocket = null, this.onError = null;
      }, e3.prototype.healthCheck = function() {
        var e4 = this;
        this._pongHealthCheckTimer || (this._ping(), this._pongHealthCheckTimer = setTimeout((function() {
          e4.onError();
        }), n.PONG_TIMEOUT));
      }, e3.prototype._stopPingPong = function() {
        this._pingTestTimer && clearTimeout(this._pingTestTimer), this._pongTestTimer && clearTimeout(this._pongTestTimer), this._resetPongHCTimer();
      }, e3.prototype._ping = function() {
        var e4 = (/* @__PURE__ */ new Date()).getTime(), t3 = { eventName: "nx.Ping", eventGuid: e4.toString(), eventData: { sendTime: e4, endpoint: this.nexusWebSocket.endpoint } };
        this.nexusWebSocket.publish(t3);
      }, e3.prototype._resetPongHCTimer = function() {
        this._pongHealthCheckTimer && clearTimeout(this._pongHealthCheckTimer), this._pongHealthCheckTimer = null;
      }, e3;
    })(), v = (function() {
      function e3(e4) {
        this.nexusWebSocket = e4, this._initOnlineOfflineListeners();
      }
      return e3.prototype.destroy = function() {
        this._teardownOnlineOfflineListeners(), this.nexusWebSocket = null;
      }, e3.prototype._initOnlineOfflineListeners = function() {
        this._cameOnlineBound = this._cameOnline.bind(this), this._wentOfflineBound = this._wentOffline.bind(this), window.addEventListener("online", this._cameOnlineBound), window.addEventListener("offline", this._wentOfflineBound);
      }, e3.prototype._teardownOnlineOfflineListeners = function() {
        window.removeEventListener("online", this._cameOnlineBound), window.removeEventListener("offline", this._wentOfflineBound);
      }, e3.prototype._cameOnline = function() {
        this.nexusWebSocket.reconnectNow();
      }, e3.prototype._wentOffline = function() {
        this.nexusWebSocket.destroyWebSocket();
      }, e3;
    })(), b = (function() {
      function e3(e4, t3, r2, n2, o2) {
        void 0 === t3 && (t3 = function() {
        }), void 0 === r2 && (r2 = function() {
        }), void 0 === n2 && (n2 = function(e5) {
        }), this.endpoint = e4, this.onConnect = t3, this.onDisconnect = r2, this.onFailedToEstablishNewWebsocketConnection = n2, this._userRole = o2, this._calledOnConnectSinceLastDisconnect = false, this.numberOfConsecutiveFailedRetriesToConnect = 0, this._listeners = {}, this._globalListeners = [], this.retryCounter = new l(2e3, 3e5, 2, 0.5, 2.5), this._initBuffer(), this._initWebSocket() ? (this._reachability = new v(this), this._presence = new y(this), this._topicManager = new f(this)) : this.onFailedToEstablishNewWebsocketConnection("websocket_not_supported");
      }
      return e3.prototype.addListener = function(e4, t3) {
        void 0 === this._listeners[e4] ? this._listeners[e4] = [t3] : this._listeners[e4].push(t3);
      }, e3.prototype.removeListener = function(e4, t3) {
        var r2 = this._listeners[e4];
        if (r2) {
          var n2 = r2.indexOf(t3);
          n2 >= 0 && r2.splice(n2, 1);
        }
      }, e3.prototype.addGlobalListener = function(e4) {
        this._globalListeners.push(e4);
      }, e3.prototype.publish = function(e4) {
        if (this.isOpen()) try {
          this.webSocket.send(JSON.stringify(e4));
        } catch (e5) {
          i.error("Error with publishing a message: ".concat(JSON.stringify(e5))), this.webSocket && this.webSocket.close && this.webSocket.close(1e3);
        }
        else this._buffer.pushEvent(e4);
      }, e3.prototype.subscribeToTopics = function(e4) {
        this._topicManager.subscribe(e4);
      }, e3.prototype.unsubscribeFromTopics = function(e4) {
        this._topicManager.unsubscribe(e4);
      }, e3.prototype.shutdown = function() {
        this._destroyPinger(), this._reachability.destroy(), this._presence.destroy(), this._topicManager.destroy(), this.destroyWebSocket(), this._listeners = {}, this._globalListeners = [], this._initBuffer(), this._clearConnectTimeout(), this._clearScheduledReconnect();
      }, e3.prototype.isOpen = function() {
        return this.webSocket && this.webSocket.readyState === this.webSocket.OPEN;
      }, e3.prototype.isConnecting = function() {
        return this.webSocket && this.webSocket.readyState === this.webSocket.CONNECTING;
      }, e3.prototype.isWebsocketTransport = function() {
        return true;
      }, e3.prototype.scheduleReconnect = function(e4) {
        var t3 = this;
        this._clearScheduledReconnect(), this._scheduledReconnect = setTimeout((function() {
          t3.reconnectNow();
        }), e4);
      }, e3.prototype.reconnectNow = function() {
        this._clearScheduledReconnect(), this.destroyWebSocket(), this._topicManager.hasNoSubscriptions() && c.increment("reconnect_no_subscriptions"), this._initWebSocket();
      }, e3.prototype.eagerReconnect = function(e4) {
        var t3 = this, r2 = this.webSocket, n2 = r2 ? r2.readyState : "null";
        i.info("Starting eager reconnect. Old connection: ".concat(this._getReadyStateString(n2))), e4 && (this.endpoint = e4);
        var o2 = this._webSocketUrl(this.endpoint), a2 = new WebSocket(o2);
        i.info("Created new WebSocket for eager reconnect"), a2.onmessage = this._onMessage.bind(this), a2.onerror = function(e5) {
          i.error("New connection error during eager reconnect: ".concat(e5)), t3._onError(e5);
        }, a2.onclose = function(e5) {
          i.info("New connection closed during eager reconnect. Code: ".concat(e5.code, ", Reason: ").concat(e5.reason)), t3._onClose(e5);
        }, a2.onopen = function(e5) {
          i.info("New connection opened. Active connections - Old: ".concat(t3._getReadyStateString(null == r2 ? void 0 : r2.readyState), ", New: ").concat(t3._getReadyStateString(a2.readyState))), t3.webSocket = a2, t3._onOpen(), r2 && (r2.onopen = null, r2.onmessage = null, r2.onerror = null, r2.onclose = function(e6) {
            i.info("Old connection closed. Eager reconnect complete");
          }, r2.readyState !== WebSocket.OPEN && r2.readyState !== WebSocket.CONNECTING || (i.info("Closing old connection: ".concat(t3._getReadyStateString(r2.readyState))), r2.close(1e3, "Eager reconnect")));
        };
      }, e3.prototype._getReadyStateString = function(e4) {
        switch (e4) {
          case WebSocket.CONNECTING:
            return "CONNECTING (0)";
          case WebSocket.OPEN:
            return "OPEN (1)";
          case WebSocket.CLOSING:
            return "CLOSING (2)";
          case WebSocket.CLOSED:
            return "CLOSED (3)";
          default:
            return "UNKNOWN (".concat(e4, ")");
        }
      }, e3.prototype.destroyWebSocket = function() {
        this._clearConnectTimeout(), this._calledOnConnectSinceLastDisconnect && (this.onDisconnect(), this._calledOnConnectSinceLastDisconnect = false), this.webSocket && (this.webSocket.onopen = null, this.webSocket.onmessage = null, this.webSocket.onerror = null, this.webSocket.onclose = null, this.isOpen() ? this.webSocket && this.webSocket.close && this.webSocket.close(1e3) : this.isConnecting() && i.info("Destroying a websocket that is still in the connecting state"), this.webSocket = null), this._destroyPinger();
      }, e3.prototype.performHealthCheck = function() {
        this._pinger && this._pinger.healthCheck(), this.isOpen() || this.reconnectNow();
      }, e3.prototype._onOpen = function() {
        this.retryCounter.reset(), this._clearConnectTimeout(), this.numberOfConsecutiveFailedRetriesToConnect = 0, this._initPinger(), this._calledOnConnectSinceLastDisconnect = true, this.onConnect(), this._presence.start(), this._buffer.flush(), this._topicManager.flush();
      }, e3.prototype._onMessage = function(e4) {
        var t3 = this._parseMessage(e4);
        t3 && (this._callListeners(t3), "ACK" === t3.eventName && this._pinger.ack());
      }, e3.prototype._onError = function(e4) {
        c.increment("error"), i.error("Websocket _onError called: ".concat(JSON.stringify(e4)));
      }, e3.prototype._onClose = function(e4) {
        this.destroyWebSocket(), i.error("Websocket closed: code: ".concat(e4.code, ", reason: ").concat(e4.reason, ", wasClean: ").concat(e4.wasClean)), navigator.onLine ? (this.numberOfConsecutiveFailedRetriesToConnect++, this.numberOfConsecutiveFailedRetriesToConnect >= 5 ? this.onFailedToEstablishNewWebsocketConnection("max_retries_to_connect_failed") : this.scheduleReconnect(this.retryCounter.next())) : this.scheduleReconnect(this.retryCounter.next());
      }, e3.prototype._onPingTimeout = function() {
        c.increment("ping_timeout"), this.webSocket && this.webSocket.close && this.webSocket.close(1e3);
      }, e3.prototype._callListeners = function(e4) {
        var t3 = e4.eventName;
        this._listeners[t3] && this._listeners[t3].forEach((function(t4) {
          return t4(e4);
        })), this._globalListeners.forEach((function(t4) {
          return t4(e4);
        }));
      }, e3.prototype._clearScheduledReconnect = function() {
        this._scheduledReconnect && (clearTimeout(this._scheduledReconnect), this._scheduledReconnect = null);
      }, e3.prototype._initBuffer = function() {
        this._buffer = new h(this.publish.bind(this));
      }, e3.prototype._initWebSocket = function() {
        var e4 = this._webSocketUrl(this.endpoint);
        return this._startConnectTimeout(), window.WebSocket ? (this.webSocket = new WebSocket(e4), this.webSocket.onopen = this._onOpen.bind(this), this.webSocket.onmessage = this._onMessage.bind(this), this.webSocket.onerror = this._onError.bind(this), this.webSocket.onclose = this._onClose.bind(this), true) : (this._clearConnectTimeout(), false);
      }, e3.prototype._initPinger = function() {
        this._destroyPinger(), this._pinger = new g(this, this._onPingTimeout.bind(this)), this._pinger.start();
      }, e3.prototype._destroyPinger = function() {
        this._pinger && (this._pinger.destroy(), this._pinger = null);
      }, e3.prototype._startConnectTimeout = function() {
        var e4 = this;
        this._clearConnectTimeout(), n.WEBSOCKET_CONNECT_TIMEOUT > 0 && (this._connectTimeout = setTimeout((function() {
          c.increment("connect_timeout"), e4.webSocket && e4.webSocket.close && e4.webSocket.close(1e3);
        }), n.WEBSOCKET_CONNECT_TIMEOUT));
      }, e3.prototype._clearConnectTimeout = function() {
        this._connectTimeout && (clearTimeout(this._connectTimeout), this._connectTimeout = null);
      }, e3.prototype._addQueryParam = function(e4, t3, r2) {
        var n2 = t3 + "=" + r2;
        return e4 + (e4.split("?")[1] ? "&" : "?") + n2;
      }, e3.prototype._webSocketUrl = function(e4) {
        var t3 = e4;
        return t3 = this._addQueryParam(t3, "X-Nexus-New-Client", true), t3 = this._addQueryParam(t3, "X-Nexus-Version", n.NEXUS_CLIENT_VERSION), (t3 = this._addQueryParam(t3, "user_role", this._userRole)).replace(/^http/, "ws");
      }, e3.prototype._parseMessage = function(e4) {
        if (e4.data && "" !== e4.data.trim()) try {
          return JSON.parse(e4.data);
        } catch (e5) {
          return;
        }
      }, e3;
    })();
    var w = function() {
    }, k = function() {
      return [];
    };
    const S = (function() {
      function e3(e4, t3, r2, o2, a2, s2, l2, u2, _2) {
        void 0 === o2 && (o2 = w), void 0 === a2 && (a2 = w), void 0 === s2 && (s2 = k), void 0 === l2 && (l2 = w), void 0 === u2 && (u2 = {}), this._endpoints = e4, this._onNexusAvailable = o2, this._onNexusNotAvailable = a2, this._onChannelExpired = s2, this._onFailureToEstablishConnection = l2, this._userRole = _2, n.setOptions(u2), c.setSink(r2), i.setLogger(t3), this.activeConnections = 0, this._firstConnectDone = false, this._registeredListeners = {}, this._registeredGlobalListeners = [], this._subscribedTopics = [], this._buffer = this._createBuffer(), this.connections = this._createConnections(), this.throttleSendEvent = this._createSendEventThrottle(), this.throttleSendUserEvent = this._createSendUserEventThrottle(), this.addListener("EXP", this._onExpired.bind(this)), this.addListener("nx.eagerReconnect", this._onEagerReconnect.bind(this));
      }
      return e3.prototype.addListener = function(e4, t3) {
        this._registeredListeners[e4] || (this._registeredListeners[e4] = []), this._registeredListeners[e4].push(t3), this.connections.forEach((function(r2) {
          return r2.addListener(e4, t3);
        }));
      }, e3.prototype.addGlobalListener = function(e4) {
        this._registeredGlobalListeners.push(e4), this.connections.forEach((function(t3) {
          return t3.addGlobalListener(e4);
        }));
      }, e3.prototype.setListener = function(e4, t3) {
        this.addListener(e4, t3);
      }, e3.prototype.sendEvent = function(e4, t3) {
        var r2 = { eventName: e4, eventData: t3 };
        r2 = f.setEventTopics(r2), this._publish(r2);
      }, e3.prototype.sendUserEvent = function(e4, t3, r2) {
        var n2 = { "nx.ToUser": e4, eventName: t3, eventData: r2 };
        n2 = f.setEventTopics(n2), this._publish(n2);
      }, e3.prototype.subscribeTopics = function(e4) {
        this._subscribedTopics = _(this._subscribedTopics, e4), this.connections.forEach((function(t3) {
          return t3.subscribeToTopics(e4);
        }));
      }, e3.prototype.subscribeToAllTopics = function() {
        this.subscribeTopics(["*"]);
      }, e3.prototype.unsubscribeTopics = function(e4) {
        this._subscribedTopics = d(this._subscribedTopics, e4), this.connections.forEach((function(t3) {
          return t3.unsubscribeFromTopics(e4);
        }));
      }, e3.prototype.newMessage = function(e4) {
        this.sendEvent("NewMessage", e4);
      }, e3.prototype.newComment = function(e4) {
        this.sendEvent("NewComment", e4);
      }, e3.prototype.getEndpoints = function() {
        return this._endpoints;
      }, e3.prototype.shutdown = function() {
        this.connections.forEach((function(e4) {
          return e4.shutdown();
        })), i.destroy(), c.reset(), this.activeConnections = 0;
      }, e3.prototype.retryConnection = function() {
        this.connections.forEach((function(e4) {
          return e4.reconnectNow();
        }));
      }, e3.prototype.eagerReconnect = function(e4) {
        e4 && e4.length > 0 && (this._endpoints = e4), this.connections.forEach((function(t3, r2) {
          var n2 = null == e4 ? void 0 : e4[r2];
          t3.eagerReconnect(n2);
        }));
      }, e3.prototype.unsubscribe = function() {
        this.shutdown();
      }, e3.prototype.onFailedToEstablishNewWebsocketConnection = function(e4) {
        void 0 === e4 && (e4 = ""), c.increment("unable_to_establish_new_websocket_because_".concat(e4)), this._onFailureToEstablishConnection(e4), this._resetConnections();
      }, e3.prototype.performHealthCheck = function() {
        this.connections.forEach((function(e4) {
          return e4.performHealthCheck();
        }));
      }, e3.prototype._onConnect = function() {
        this.activeConnections++, 1 === this.activeConnections ? (this._onNexusAvailable(), void 0 !== this._lastDisconnectAt && (c.timing("offline", (/* @__PURE__ */ new Date()).getTime() - this._lastDisconnectAt), this._lastDisconnectAt = void 0)) : c.increment("more-than-one-connection");
      }, e3.prototype._onDisconnect = function() {
        this.activeConnections = this.activeConnections > 0 ? this.activeConnections - 1 : 0, this.activeConnections < 1 && (this._lastDisconnectAt = (/* @__PURE__ */ new Date()).getTime(), this._onNexusNotAvailable());
      }, e3.prototype._onFirstConnect = function() {
        this._firstConnectDone = true, this._buffer.flush();
      }, e3.prototype._onExpired = function(e4) {
        return t3 = this, n2 = function() {
          var e5, t4;
          return (function(e6, t5) {
            var r3, n3, o2, i2 = { label: 0, sent: function() {
              if (1 & o2[0]) throw o2[1];
              return o2[1];
            }, trys: [], ops: [] }, a2 = Object.create(("function" == typeof Iterator ? Iterator : Object).prototype);
            return a2.next = s2(0), a2.throw = s2(1), a2.return = s2(2), "function" == typeof Symbol && (a2[Symbol.iterator] = function() {
              return this;
            }), a2;
            function s2(s3) {
              return function(c2) {
                return (function(s4) {
                  if (r3) throw new TypeError("Generator is already executing.");
                  for (; a2 && (a2 = 0, s4[0] && (i2 = 0)), i2; ) try {
                    if (r3 = 1, n3 && (o2 = 2 & s4[0] ? n3.return : s4[0] ? n3.throw || ((o2 = n3.return) && o2.call(n3), 0) : n3.next) && !(o2 = o2.call(n3, s4[1])).done) return o2;
                    switch (n3 = 0, o2 && (s4 = [2 & s4[0], o2.value]), s4[0]) {
                      case 0:
                      case 1:
                        o2 = s4;
                        break;
                      case 4:
                        return i2.label++, { value: s4[1], done: false };
                      case 5:
                        i2.label++, n3 = s4[1], s4 = [0];
                        continue;
                      case 7:
                        s4 = i2.ops.pop(), i2.trys.pop();
                        continue;
                      default:
                        if (!((o2 = (o2 = i2.trys).length > 0 && o2[o2.length - 1]) || 6 !== s4[0] && 2 !== s4[0])) {
                          i2 = 0;
                          continue;
                        }
                        if (3 === s4[0] && (!o2 || s4[1] > o2[0] && s4[1] < o2[3])) {
                          i2.label = s4[1];
                          break;
                        }
                        if (6 === s4[0] && i2.label < o2[1]) {
                          i2.label = o2[1], o2 = s4;
                          break;
                        }
                        if (o2 && i2.label < o2[2]) {
                          i2.label = o2[2], i2.ops.push(s4);
                          break;
                        }
                        o2[2] && i2.ops.pop(), i2.trys.pop();
                        continue;
                    }
                    s4 = t5.call(e6, i2);
                  } catch (e7) {
                    s4 = [6, e7], n3 = 0;
                  } finally {
                    r3 = o2 = 0;
                  }
                  if (5 & s4[0]) throw s4[1];
                  return { value: s4[0] ? s4[1] : void 0, done: true };
                })([s3, c2]);
              };
            }
          })(this, (function(r3) {
            switch (r3.label) {
              case 0:
                return r3.trys.push([0, 2, , 3]), console.log("Channel expired, requesting new endpoints"), [4, this._onChannelExpired()];
              case 1:
                return (e5 = r3.sent()) && Array.isArray(e5) && 0 !== e5.length ? (console.log("Received ".concat(e5.length, " new endpoint(s), performing hot-swap")), this.eagerReconnect(e5), [3, 3]) : (console.log("No valid endpoints returned from onChannelExpired callback, cannot reconnect, shutting down"), c.increment("onChannelExpired_no_valid_endpoints"), this.shutdown(), [2]);
              case 2:
                return t4 = r3.sent(), console.error("Error in onChannelExpired callback, cannot reconnect, shutting down", t4), c.increment("onChannelExpired_callback_error"), this.shutdown(), [3, 3];
              case 3:
                return [2];
            }
          }));
        }, new ((r2 = void 0) || (r2 = Promise))((function(e5, o2) {
          function i2(e6) {
            try {
              s2(n2.next(e6));
            } catch (e7) {
              o2(e7);
            }
          }
          function a2(e6) {
            try {
              s2(n2.throw(e6));
            } catch (e7) {
              o2(e7);
            }
          }
          function s2(t4) {
            var n3;
            t4.done ? e5(t4.value) : (n3 = t4.value, n3 instanceof r2 ? n3 : new r2((function(e6) {
              e6(n3);
            }))).then(i2, a2);
          }
          s2((n2 = n2.apply(t3, [])).next());
        }));
        var t3, r2, n2;
      }, e3.prototype._onEagerReconnect = function() {
        this.eagerReconnect();
      }, e3.prototype._publish = function(e4) {
        e4.eventGuid = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (function(e5) {
          var t3 = 16 * Math.random() | 0;
          return ("x" === e5 ? t3 : 3 & t3 | 8).toString(16);
        })), this.useNewWebSockets || this._firstConnectDone || this._buffer.pushEvent(e4), this.connections.forEach((function(t3) {
          return t3.publish(e4);
        }));
      }, e3.prototype._createBuffer = function() {
        return new h(this._publish.bind(this));
      }, e3.prototype._resetConnections = function() {
        this.connections.forEach((function(e4) {
          return e4.shutdown();
        })), this.connections = this._createConnections(), this._rehydrateConnections();
      }, e3.prototype._rehydrateConnections = function() {
        for (var e4 = this, t3 = function(e5, t4) {
          for (var n3 = function(t5) {
            r2.connections.forEach((function(r3) {
              return r3.addListener(e5, t5);
            }));
          }, o3 = 0, i3 = t4; o3 < i3.length; o3++) n3(i3[o3]);
        }, r2 = this, n2 = 0, o2 = Object.entries(this._registeredListeners); n2 < o2.length; n2++) {
          var i2 = o2[n2];
          t3(i2[0], i2[1]);
        }
        this._registeredGlobalListeners.forEach((function(t4) {
          e4.connections.forEach((function(e5) {
            return e5.addGlobalListener(t4);
          }));
        })), this._subscribedTopics.length > 0 && this.connections.forEach((function(t4) {
          return t4.subscribeToTopics(e4._subscribedTopics);
        }));
      }, e3.prototype._createConnections = function() {
        var e4 = this;
        return this._endpoints.map((function(t3) {
          return new b(t3, e4._onConnect.bind(e4), e4._onDisconnect.bind(e4), e4.onFailedToEstablishNewWebsocketConnection.bind(e4), e4._userRole);
        })).filter(Boolean);
      }, e3.prototype._createSendEventThrottle = function() {
        return m(this.sendEvent.bind(this), n.IS_TYPING_THROTTLE);
      }, e3.prototype._createSendUserEventThrottle = function() {
        return m(this.sendUserEvent.bind(this), n.IS_TYPING_THROTTLE, { trailing: false });
      }, e3;
    })();
    return t2;
  })(), e.exports = t();
}, 79100(e, t, r) {
  "use strict";
  r.d(t, { _: () => p });
  var n = r(38729), o = function(e2, t2) {
    var r2 = "function" == typeof Symbol && e2[Symbol.iterator];
    if (!r2) return e2;
    var n2, o2, i2 = r2.call(e2), a2 = [];
    try {
      for (; (void 0 === t2 || t2-- > 0) && !(n2 = i2.next()).done; ) a2.push(n2.value);
    } catch (e3) {
      o2 = { error: e3 };
    } finally {
      try {
        n2 && !n2.done && (r2 = i2.return) && r2.call(i2);
      } finally {
        if (o2) throw o2.error;
      }
    }
    return a2;
  }, i = function(e2, t2, r2) {
    if (r2 || 2 === arguments.length) for (var n2, o2 = 0, i2 = t2.length; o2 < i2; o2++) !n2 && o2 in t2 || (n2 || (n2 = Array.prototype.slice.call(t2, 0, o2)), n2[o2] = t2[o2]);
    return e2.concat(n2 || Array.prototype.slice.call(t2));
  }, a = (function() {
    function e2() {
    }
    return e2.prototype.active = function() {
      return n.l;
    }, e2.prototype.with = function(e3, t2, r2) {
      for (var n2 = [], a2 = 3; a2 < arguments.length; a2++) n2[a2 - 3] = arguments[a2];
      return t2.call.apply(t2, i([r2], o(n2), false));
    }, e2.prototype.bind = function(e3, t2) {
      return t2;
    }, e2.prototype.enable = function() {
      return this;
    }, e2.prototype.disable = function() {
      return this;
    }, e2;
  })(), s = r(75158), c = r(44892), l = function(e2, t2) {
    var r2 = "function" == typeof Symbol && e2[Symbol.iterator];
    if (!r2) return e2;
    var n2, o2, i2 = r2.call(e2), a2 = [];
    try {
      for (; (void 0 === t2 || t2-- > 0) && !(n2 = i2.next()).done; ) a2.push(n2.value);
    } catch (e3) {
      o2 = { error: e3 };
    } finally {
      try {
        n2 && !n2.done && (r2 = i2.return) && r2.call(i2);
      } finally {
        if (o2) throw o2.error;
      }
    }
    return a2;
  }, u = function(e2, t2, r2) {
    if (r2 || 2 === arguments.length) for (var n2, o2 = 0, i2 = t2.length; o2 < i2; o2++) !n2 && o2 in t2 || (n2 || (n2 = Array.prototype.slice.call(t2, 0, o2)), n2[o2] = t2[o2]);
    return e2.concat(n2 || Array.prototype.slice.call(t2));
  }, _ = "context", d = new a(), p = (function() {
    function e2() {
    }
    return e2.getInstance = function() {
      return this._instance || (this._instance = new e2()), this._instance;
    }, e2.prototype.setGlobalContextManager = function(e3) {
      return (0, s.$G)(_, e3, c.K.instance());
    }, e2.prototype.active = function() {
      return this._getContextManager().active();
    }, e2.prototype.with = function(e3, t2, r2) {
      for (var n2, o2 = [], i2 = 3; i2 < arguments.length; i2++) o2[i2 - 3] = arguments[i2];
      return (n2 = this._getContextManager()).with.apply(n2, u([e3, t2, r2], l(o2), false));
    }, e2.prototype.bind = function(e3, t2) {
      return this._getContextManager().bind(e3, t2);
    }, e2.prototype._getContextManager = function() {
      return (0, s.mS)(_) || d;
    }, e2.prototype.disable = function() {
      this._getContextManager().disable(), (0, s.kv)(_, c.K.instance());
    }, e2;
  })();
}, 44892(e, t, r) {
  "use strict";
  r.d(t, { K: () => _ });
  var n = r(75158), o = function(e2, t2) {
    var r2 = "function" == typeof Symbol && e2[Symbol.iterator];
    if (!r2) return e2;
    var n2, o2, i2 = r2.call(e2), a2 = [];
    try {
      for (; (void 0 === t2 || t2-- > 0) && !(n2 = i2.next()).done; ) a2.push(n2.value);
    } catch (e3) {
      o2 = { error: e3 };
    } finally {
      try {
        n2 && !n2.done && (r2 = i2.return) && r2.call(i2);
      } finally {
        if (o2) throw o2.error;
      }
    }
    return a2;
  }, i = function(e2, t2, r2) {
    if (r2 || 2 === arguments.length) for (var n2, o2 = 0, i2 = t2.length; o2 < i2; o2++) !n2 && o2 in t2 || (n2 || (n2 = Array.prototype.slice.call(t2, 0, o2)), n2[o2] = t2[o2]);
    return e2.concat(n2 || Array.prototype.slice.call(t2));
  }, a = (function() {
    function e2(e3) {
      this._namespace = e3.namespace || "DiagComponentLogger";
    }
    return e2.prototype.debug = function() {
      for (var e3 = [], t2 = 0; t2 < arguments.length; t2++) e3[t2] = arguments[t2];
      return s("debug", this._namespace, e3);
    }, e2.prototype.error = function() {
      for (var e3 = [], t2 = 0; t2 < arguments.length; t2++) e3[t2] = arguments[t2];
      return s("error", this._namespace, e3);
    }, e2.prototype.info = function() {
      for (var e3 = [], t2 = 0; t2 < arguments.length; t2++) e3[t2] = arguments[t2];
      return s("info", this._namespace, e3);
    }, e2.prototype.warn = function() {
      for (var e3 = [], t2 = 0; t2 < arguments.length; t2++) e3[t2] = arguments[t2];
      return s("warn", this._namespace, e3);
    }, e2.prototype.verbose = function() {
      for (var e3 = [], t2 = 0; t2 < arguments.length; t2++) e3[t2] = arguments[t2];
      return s("verbose", this._namespace, e3);
    }, e2;
  })();
  function s(e2, t2, r2) {
    var a2 = (0, n.mS)("diag");
    if (a2) return r2.unshift(t2), a2[e2].apply(a2, i([], o(r2), false));
  }
  var c = r(76733);
  var l = function(e2, t2) {
    var r2 = "function" == typeof Symbol && e2[Symbol.iterator];
    if (!r2) return e2;
    var n2, o2, i2 = r2.call(e2), a2 = [];
    try {
      for (; (void 0 === t2 || t2-- > 0) && !(n2 = i2.next()).done; ) a2.push(n2.value);
    } catch (e3) {
      o2 = { error: e3 };
    } finally {
      try {
        n2 && !n2.done && (r2 = i2.return) && r2.call(i2);
      } finally {
        if (o2) throw o2.error;
      }
    }
    return a2;
  }, u = function(e2, t2, r2) {
    if (r2 || 2 === arguments.length) for (var n2, o2 = 0, i2 = t2.length; o2 < i2; o2++) !n2 && o2 in t2 || (n2 || (n2 = Array.prototype.slice.call(t2, 0, o2)), n2[o2] = t2[o2]);
    return e2.concat(n2 || Array.prototype.slice.call(t2));
  }, _ = (function() {
    function e2() {
      function e3(e4) {
        return function() {
          for (var t3 = [], r2 = 0; r2 < arguments.length; r2++) t3[r2] = arguments[r2];
          var o2 = (0, n.mS)("diag");
          if (o2) return o2[e4].apply(o2, u([], l(t3), false));
        };
      }
      var t2 = this;
      t2.setLogger = function(e4, r2) {
        var o2, i2, a2;
        if (void 0 === r2 && (r2 = { logLevel: c.u.INFO }), e4 === t2) {
          var s2 = new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
          return t2.error(null !== (o2 = s2.stack) && void 0 !== o2 ? o2 : s2.message), false;
        }
        "number" == typeof r2 && (r2 = { logLevel: r2 });
        var l2 = (0, n.mS)("diag"), u2 = (function(e5, t3) {
          function r3(r4, n2) {
            var o3 = t3[r4];
            return "function" == typeof o3 && e5 >= n2 ? o3.bind(t3) : function() {
            };
          }
          return e5 < c.u.NONE ? e5 = c.u.NONE : e5 > c.u.ALL && (e5 = c.u.ALL), t3 = t3 || {}, { error: r3("error", c.u.ERROR), warn: r3("warn", c.u.WARN), info: r3("info", c.u.INFO), debug: r3("debug", c.u.DEBUG), verbose: r3("verbose", c.u.VERBOSE) };
        })(null !== (i2 = r2.logLevel) && void 0 !== i2 ? i2 : c.u.INFO, e4);
        if (l2 && !r2.suppressOverrideMessage) {
          var _2 = null !== (a2 = new Error().stack) && void 0 !== a2 ? a2 : "<failed to generate stacktrace>";
          l2.warn("Current logger will be overwritten from " + _2), u2.warn("Current logger will overwrite one already registered from " + _2);
        }
        return (0, n.$G)("diag", u2, t2, true);
      }, t2.disable = function() {
        (0, n.kv)("diag", t2);
      }, t2.createComponentLogger = function(e4) {
        return new a(e4);
      }, t2.verbose = e3("verbose"), t2.debug = e3("debug"), t2.info = e3("info"), t2.warn = e3("warn"), t2.error = e3("error");
    }
    return e2.instance = function() {
      return this._instance || (this._instance = new e2()), this._instance;
    }, e2;
  })();
}, 41844(e, t, r) {
  "use strict";
  r.d(t, { _: () => n });
  var n = r(79100)._.getInstance();
}, 38729(e, t, r) {
  "use strict";
  function n(e2) {
    return Symbol.for(e2);
  }
  r.d(t, { l: () => o, n: () => n });
  var o = new function e2(t2) {
    var r2 = this;
    r2._currentContext = t2 ? new Map(t2) : /* @__PURE__ */ new Map(), r2.getValue = function(e3) {
      return r2._currentContext.get(e3);
    }, r2.setValue = function(t3, n2) {
      var o2 = new e2(r2._currentContext);
      return o2._currentContext.set(t3, n2), o2;
    }, r2.deleteValue = function(t3) {
      var n2 = new e2(r2._currentContext);
      return n2._currentContext.delete(t3), n2;
    };
  }();
}, 76733(e, t, r) {
  "use strict";
  var n;
  r.d(t, { u: () => n }), (function(e2) {
    e2[e2.NONE = 0] = "NONE", e2[e2.ERROR = 30] = "ERROR", e2[e2.WARN = 50] = "WARN", e2[e2.INFO = 60] = "INFO", e2[e2.DEBUG = 70] = "DEBUG", e2[e2.VERBOSE = 80] = "VERBOSE", e2[e2.ALL = 9999] = "ALL";
  })(n || (n = {}));
}, 75158(e, t, r) {
  "use strict";
  r.d(t, { mS: () => _, $G: () => u, kv: () => d });
  var n = "object" == typeof globalThis ? globalThis : "object" == typeof self ? self : "object" == typeof window ? window : "object" == typeof globalThis ? globalThis : {}, o = "1.9.0", i = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
  var a = (function(e2) {
    var t2 = /* @__PURE__ */ new Set([e2]), r2 = /* @__PURE__ */ new Set(), n2 = e2.match(i);
    if (!n2) return function() {
      return false;
    };
    var o2 = +n2[1], a2 = +n2[2], s2 = +n2[3];
    if (null != n2[4]) return function(t3) {
      return t3 === e2;
    };
    function c2(e3) {
      return r2.add(e3), false;
    }
    function l2(e3) {
      return t2.add(e3), true;
    }
    return function(e3) {
      if (t2.has(e3)) return true;
      if (r2.has(e3)) return false;
      var n3 = e3.match(i);
      if (!n3) return c2(e3);
      var u2 = +n3[1], _2 = +n3[2], d2 = +n3[3];
      return null != n3[4] || o2 !== u2 ? c2(e3) : 0 === o2 ? a2 === _2 && s2 <= d2 ? l2(e3) : c2(e3) : a2 <= _2 ? l2(e3) : c2(e3);
    };
  })(o), s = o.split(".")[0], c = /* @__PURE__ */ Symbol.for("opentelemetry.js.api." + s), l = n;
  function u(e2, t2, r2, n2) {
    var i2;
    void 0 === n2 && (n2 = false);
    var a2 = l[c] = null !== (i2 = l[c]) && void 0 !== i2 ? i2 : { version: o };
    if (!n2 && a2[e2]) {
      var s2 = new Error("@opentelemetry/api: Attempted duplicate registration of API: " + e2);
      return r2.error(s2.stack || s2.message), false;
    }
    if (a2.version !== o) {
      s2 = new Error("@opentelemetry/api: Registration of version v" + a2.version + " for " + e2 + " does not match previously registered API v" + o);
      return r2.error(s2.stack || s2.message), false;
    }
    return a2[e2] = t2, r2.debug("@opentelemetry/api: Registered a global for " + e2 + " v" + o + "."), true;
  }
  function _(e2) {
    var t2, r2, n2 = null === (t2 = l[c]) || void 0 === t2 ? void 0 : t2.version;
    if (n2 && a(n2)) return null === (r2 = l[c]) || void 0 === r2 ? void 0 : r2[e2];
  }
  function d(e2, t2) {
    t2.debug("@opentelemetry/api: Unregistering a global for " + e2 + " v" + o + ".");
    var r2 = l[c];
    r2 && delete r2[e2];
  }
}, 73096(e, t, r) {
  "use strict";
  r.d(t, { u: () => S });
  var n = r(75158), o = r(79100), i = r(38729), a = r(31440), s = (0, i.n)("OpenTelemetry Context Key SPAN");
  function c(e2) {
    return e2.getValue(s) || void 0;
  }
  function l() {
    return c(o._.getInstance().active());
  }
  function u(e2, t2) {
    return e2.setValue(s, t2);
  }
  function _(e2) {
    return e2.deleteValue(s);
  }
  function d(e2, t2) {
    return u(e2, new a.d(t2));
  }
  function p(e2) {
    var t2;
    return null === (t2 = c(e2)) || void 0 === t2 ? void 0 : t2.spanContext();
  }
  var f = r(67823), h = o._.getInstance(), m = (function() {
    function e2() {
    }
    return e2.prototype.startSpan = function(e3, t2, r2) {
      if (void 0 === r2 && (r2 = h.active()), Boolean(null == t2 ? void 0 : t2.root)) return new a.d();
      var n2, o2 = r2 && p(r2);
      return "object" == typeof (n2 = o2) && "string" == typeof n2.spanId && "string" == typeof n2.traceId && "number" == typeof n2.traceFlags && (0, f.YA)(o2) ? new a.d(o2) : new a.d();
    }, e2.prototype.startActiveSpan = function(e3, t2, r2, n2) {
      var o2, i2, a2;
      if (!(arguments.length < 2)) {
        2 === arguments.length ? a2 = t2 : 3 === arguments.length ? (o2 = t2, a2 = r2) : (o2 = t2, i2 = r2, a2 = n2);
        var s2 = null != i2 ? i2 : h.active(), c2 = this.startSpan(e3, o2, s2), l2 = u(s2, c2);
        return h.with(l2, a2, void 0, c2);
      }
    }, e2;
  })();
  var y = new m(), g = (function() {
    function e2(e3, t2, r2, n2) {
      this._provider = e3, this.name = t2, this.version = r2, this.options = n2;
    }
    return e2.prototype.startSpan = function(e3, t2, r2) {
      return this._getTracer().startSpan(e3, t2, r2);
    }, e2.prototype.startActiveSpan = function(e3, t2, r2, n2) {
      var o2 = this._getTracer();
      return Reflect.apply(o2.startActiveSpan, o2, arguments);
    }, e2.prototype._getTracer = function() {
      if (this._delegate) return this._delegate;
      var e3 = this._provider.getDelegateTracer(this.name, this.version, this.options);
      return e3 ? (this._delegate = e3, this._delegate) : y;
    }, e2;
  })(), v = new ((function() {
    function e2() {
    }
    return e2.prototype.getTracer = function(e3, t2, r2) {
      return new m();
    }, e2;
  })())(), b = (function() {
    function e2() {
    }
    return e2.prototype.getTracer = function(e3, t2, r2) {
      var n2;
      return null !== (n2 = this.getDelegateTracer(e3, t2, r2)) && void 0 !== n2 ? n2 : new g(this, e3, t2, r2);
    }, e2.prototype.getDelegate = function() {
      var e3;
      return null !== (e3 = this._delegate) && void 0 !== e3 ? e3 : v;
    }, e2.prototype.setDelegate = function(e3) {
      this._delegate = e3;
    }, e2.prototype.getDelegateTracer = function(e3, t2, r2) {
      var n2;
      return null === (n2 = this._delegate) || void 0 === n2 ? void 0 : n2.getTracer(e3, t2, r2);
    }, e2;
  })(), w = r(44892), k = "trace", S = (function() {
    function e2() {
      this._proxyTracerProvider = new b(), this.wrapSpanContext = f.IP, this.isSpanContextValid = f.YA, this.deleteSpan = _, this.getSpan = c, this.getActiveSpan = l, this.getSpanContext = p, this.setSpan = u, this.setSpanContext = d;
    }
    return e2.getInstance = function() {
      return this._instance || (this._instance = new e2()), this._instance;
    }, e2.prototype.setGlobalTracerProvider = function(e3) {
      var t2 = (0, n.$G)(k, this._proxyTracerProvider, w.K.instance());
      return t2 && this._proxyTracerProvider.setDelegate(e3), t2;
    }, e2.prototype.getTracerProvider = function() {
      return (0, n.mS)(k) || this._proxyTracerProvider;
    }, e2.prototype.getTracer = function(e3, t2) {
      return this.getTracerProvider().getTracer(e3, t2);
    }, e2.prototype.disable = function() {
      (0, n.kv)(k, w.K.instance()), this._proxyTracerProvider = new b();
    }, e2;
  })().getInstance();
}, 31440(e, t, r) {
  "use strict";
  r.d(t, { d: () => o });
  var n = r(97872), o = (function() {
    function e2(e3) {
      void 0 === e3 && (e3 = n.dM), this._spanContext = e3;
    }
    return e2.prototype.spanContext = function() {
      return this._spanContext;
    }, e2.prototype.setAttribute = function(e3, t2) {
      return this;
    }, e2.prototype.setAttributes = function(e3) {
      return this;
    }, e2.prototype.addEvent = function(e3, t2) {
      return this;
    }, e2.prototype.addLink = function(e3) {
      return this;
    }, e2.prototype.addLinks = function(e3) {
      return this;
    }, e2.prototype.setStatus = function(e3) {
      return this;
    }, e2.prototype.updateName = function(e3) {
      return this;
    }, e2.prototype.end = function(e3) {
    }, e2.prototype.isRecording = function() {
      return false;
    }, e2.prototype.recordException = function(e3, t2) {
    }, e2;
  })();
}, 97872(e, t, r) {
  "use strict";
  r.d(t, { RH: () => i, dM: () => a, w9: () => o });
  var n = r(47397), o = "0000000000000000", i = "00000000000000000000000000000000", a = { traceId: i, spanId: o, traceFlags: n.X.NONE };
}, 67823(e, t, r) {
  "use strict";
  r.d(t, { IP: () => l, YA: () => c, hX: () => s });
  var n = r(97872), o = r(31440), i = /^([0-9a-f]{32})$/i, a = /^[0-9a-f]{16}$/i;
  function s(e2) {
    return i.test(e2) && e2 !== n.RH;
  }
  function c(e2) {
    return s(e2.traceId) && (t2 = e2.spanId, a.test(t2) && t2 !== n.w9);
    var t2;
  }
  function l(e2) {
    return new o.d(e2);
  }
}, 47397(e, t, r) {
  "use strict";
  var n;
  r.d(t, { X: () => n }), (function(e2) {
    e2[e2.NONE = 0] = "NONE", e2[e2.SAMPLED = 1] = "SAMPLED";
  })(n || (n = {}));
}, 45588(e, t, r) {
  "use strict";
  function n() {
    return n = Object.assign ? Object.assign.bind() : function(e2) {
      for (var t2 = 1; t2 < arguments.length; t2++) {
        var r2 = arguments[t2];
        for (var n2 in r2) ({}).hasOwnProperty.call(r2, n2) && (e2[n2] = r2[n2]);
      }
      return e2;
    }, n.apply(null, arguments);
  }
  var o;
  r.d(t, { AO: () => l, B6: () => k, Gh: () => R, Oi: () => a, RO: () => S, Rr: () => u, aE: () => Y, pX: () => F, pb: () => x, rc: () => o, sC: () => i, tH: () => AbortedDeferredError, ue: () => f, yD: () => A }), (function(e2) {
    e2.Pop = "POP", e2.Push = "PUSH", e2.Replace = "REPLACE";
  })(o || (o = {}));
  function i(e2) {
    void 0 === e2 && (e2 = {});
    let t2, { initialEntries: r2 = ["/"], initialIndex: n2, v5Compat: i2 = false } = e2;
    t2 = r2.map(((e3, t3) => h2(e3, "string" == typeof e3 ? null : e3.state, 0 === t3 ? "default" : void 0)));
    let a2 = p2(null == n2 ? t2.length - 1 : n2), _2 = o.Pop, d2 = null;
    function p2(e3) {
      return Math.min(Math.max(e3, 0), t2.length - 1);
    }
    function f2() {
      return t2[a2];
    }
    function h2(e3, r3, n3) {
      void 0 === r3 && (r3 = null);
      let o2 = c(t2 ? f2().pathname : "/", e3, r3, n3);
      return s("/" === o2.pathname.charAt(0), "relative pathnames are not supported in memory history: " + JSON.stringify(e3)), o2;
    }
    function m2(e3) {
      return "string" == typeof e3 ? e3 : l(e3);
    }
    return { get index() {
      return a2;
    }, get action() {
      return _2;
    }, get location() {
      return f2();
    }, createHref: m2, createURL(e3) {
      return new URL(m2(e3), "http://localhost");
    }, encodeLocation(e3) {
      let t3 = "string" == typeof e3 ? u(e3) : e3;
      return { pathname: t3.pathname || "", search: t3.search || "", hash: t3.hash || "" };
    }, push(e3, r3) {
      _2 = o.Push;
      let n3 = h2(e3, r3);
      a2 += 1, t2.splice(a2, t2.length, n3), i2 && d2 && d2({ action: _2, location: n3, delta: 1 });
    }, replace(e3, r3) {
      _2 = o.Replace;
      let n3 = h2(e3, r3);
      t2[a2] = n3, i2 && d2 && d2({ action: _2, location: n3, delta: 0 });
    }, go(e3) {
      _2 = o.Pop;
      let r3 = p2(a2 + e3), n3 = t2[r3];
      a2 = r3, d2 && d2({ action: _2, location: n3, delta: e3 });
    }, listen(e3) {
      return d2 = e3, () => {
        d2 = null;
      };
    } };
  }
  function a(e2, t2) {
    if (false === e2 || null == e2) throw new Error(t2);
  }
  function s(e2, t2) {
    if (!e2) {
      "undefined" != typeof console && console.warn(t2);
      try {
        throw new Error(t2);
      } catch (e3) {
      }
    }
  }
  function c(e2, t2, r2, o2) {
    return void 0 === r2 && (r2 = null), n({ pathname: "string" == typeof e2 ? e2 : e2.pathname, search: "", hash: "" }, "string" == typeof t2 ? u(t2) : t2, { state: r2, key: t2 && t2.key || o2 || Math.random().toString(36).substr(2, 8) });
  }
  function l(e2) {
    let { pathname: t2 = "/", search: r2 = "", hash: n2 = "" } = e2;
    return r2 && "?" !== r2 && (t2 += "?" === r2.charAt(0) ? r2 : "?" + r2), n2 && "#" !== n2 && (t2 += "#" === n2.charAt(0) ? n2 : "#" + n2), t2;
  }
  function u(e2) {
    let t2 = {};
    if (e2) {
      let r2 = e2.indexOf("#");
      r2 >= 0 && (t2.hash = e2.substr(r2), e2 = e2.substr(0, r2));
      let n2 = e2.indexOf("?");
      n2 >= 0 && (t2.search = e2.substr(n2), e2 = e2.substr(0, n2)), e2 && (t2.pathname = e2);
    }
    return t2;
  }
  var _;
  !(function(e2) {
    e2.data = "data", e2.deferred = "deferred", e2.redirect = "redirect", e2.error = "error";
  })(_ || (_ = {}));
  const d = /* @__PURE__ */ new Set(["lazy", "caseSensitive", "path", "id", "index", "children"]);
  function p(e2, t2, r2, o2) {
    return void 0 === r2 && (r2 = []), void 0 === o2 && (o2 = {}), e2.map(((e3, i2) => {
      let s2 = [...r2, String(i2)], c2 = "string" == typeof e3.id ? e3.id : s2.join("-");
      if (a(true !== e3.index || !e3.children, "Cannot specify children on an index route"), a(!o2[c2], 'Found a route id collision on id "' + c2 + `".  Route id's must be globally unique within Data Router usages`), (function(e4) {
        return true === e4.index;
      })(e3)) {
        let r3 = n({}, e3, t2(e3), { id: c2 });
        return o2[c2] = r3, r3;
      }
      {
        let r3 = n({}, e3, t2(e3), { id: c2, children: void 0 });
        return o2[c2] = r3, e3.children && (r3.children = p(e3.children, t2, s2, o2)), r3;
      }
    }));
  }
  function f(e2, t2, r2) {
    return void 0 === r2 && (r2 = "/"), h(e2, t2, r2, false);
  }
  function h(e2, t2, r2, n2) {
    let o2 = x(("string" == typeof t2 ? u(t2) : t2).pathname || "/", r2);
    if (null == o2) return null;
    let i2 = m(e2);
    !(function(e3) {
      e3.sort(((e4, t3) => e4.score !== t3.score ? t3.score - e4.score : (function(e5, t4) {
        let r3 = e5.length === t4.length && e5.slice(0, -1).every(((e6, r4) => e6 === t4[r4]));
        return r3 ? e5[e5.length - 1] - t4[t4.length - 1] : 0;
      })(e4.routesMeta.map(((e5) => e5.childrenIndex)), t3.routesMeta.map(((e5) => e5.childrenIndex)))));
    })(i2);
    let a2 = null, s2 = S(o2);
    for (let e3 = 0; null == a2 && e3 < i2.length; ++e3) a2 = w(i2[e3], s2, n2);
    return a2;
  }
  function m(e2, t2, r2, n2) {
    void 0 === t2 && (t2 = []), void 0 === r2 && (r2 = []), void 0 === n2 && (n2 = "");
    let o2 = (e3, o3, i2) => {
      let s2 = { relativePath: void 0 === i2 ? e3.path || "" : i2, caseSensitive: true === e3.caseSensitive, childrenIndex: o3, route: e3 };
      s2.relativePath.startsWith("/") && (a(s2.relativePath.startsWith(n2), 'Absolute route path "' + s2.relativePath + '" nested under path "' + n2 + '" is not valid. An absolute child route path must start with the combined path of all its parent routes.'), s2.relativePath = s2.relativePath.slice(n2.length));
      let c2 = P([n2, s2.relativePath]), l2 = r2.concat(s2);
      e3.children && e3.children.length > 0 && (a(true !== e3.index, 'Index routes must not have child routes. Please remove all child routes from route path "' + c2 + '".'), m(e3.children, t2, l2, c2)), (null != e3.path || e3.index) && t2.push({ path: c2, score: b(c2, e3.index), routesMeta: l2 });
    };
    return e2.forEach(((e3, t3) => {
      var r3;
      if ("" !== e3.path && null != (r3 = e3.path) && r3.includes("?")) for (let r4 of y(e3.path)) o2(e3, t3, r4);
      else o2(e3, t3);
    })), t2;
  }
  function y(e2) {
    let t2 = e2.split("/");
    if (0 === t2.length) return [];
    let [r2, ...n2] = t2, o2 = r2.endsWith("?"), i2 = r2.replace(/\?$/, "");
    if (0 === n2.length) return o2 ? [i2, ""] : [i2];
    let a2 = y(n2.join("/")), s2 = [];
    return s2.push(...a2.map(((e3) => "" === e3 ? i2 : [i2, e3].join("/")))), o2 && s2.push(...a2), s2.map(((t3) => e2.startsWith("/") && "" === t3 ? "/" : t3));
  }
  const g = /^:[\w-]+$/, v = (e2) => "*" === e2;
  function b(e2, t2) {
    let r2 = e2.split("/"), n2 = r2.length;
    return r2.some(v) && (n2 += -2), t2 && (n2 += 2), r2.filter(((e3) => !v(e3))).reduce(((e3, t3) => e3 + (g.test(t3) ? 3 : "" === t3 ? 1 : 10)), n2);
  }
  function w(e2, t2, r2) {
    void 0 === r2 && (r2 = false);
    let { routesMeta: n2 } = e2, o2 = {}, i2 = "/", a2 = [];
    for (let e3 = 0; e3 < n2.length; ++e3) {
      let s2 = n2[e3], c2 = e3 === n2.length - 1, l2 = "/" === i2 ? t2 : t2.slice(i2.length) || "/", u2 = k({ path: s2.relativePath, caseSensitive: s2.caseSensitive, end: c2 }, l2), _2 = s2.route;
      if (!u2 && c2 && r2 && !n2[n2.length - 1].route.index && (u2 = k({ path: s2.relativePath, caseSensitive: s2.caseSensitive, end: false }, l2)), !u2) return null;
      Object.assign(o2, u2.params), a2.push({ params: o2, pathname: P([i2, u2.pathname]), pathnameBase: I(P([i2, u2.pathnameBase])), route: _2 }), "/" !== u2.pathnameBase && (i2 = P([i2, u2.pathnameBase]));
    }
    return a2;
  }
  function k(e2, t2) {
    "string" == typeof e2 && (e2 = { path: e2, caseSensitive: false, end: true });
    let [r2, n2] = (function(e3, t3, r3) {
      void 0 === t3 && (t3 = false);
      void 0 === r3 && (r3 = true);
      s("*" === e3 || !e3.endsWith("*") || e3.endsWith("/*"), 'Route path "' + e3 + '" will be treated as if it were "' + e3.replace(/\*$/, "/*") + '" because the `*` character must always follow a `/` in the pattern. To get rid of this warning, please change the route path to "' + e3.replace(/\*$/, "/*") + '".');
      let n3 = [], o3 = "^" + e3.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, ((e4, t4, r4) => (n3.push({ paramName: t4, isOptional: null != r4 }), r4 ? "/?([^\\/]+)?" : "/([^\\/]+)")));
      e3.endsWith("*") ? (n3.push({ paramName: "*" }), o3 += "*" === e3 || "/*" === e3 ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : r3 ? o3 += "\\/*$" : "" !== e3 && "/" !== e3 && (o3 += "(?:(?=\\/|$))");
      let i3 = new RegExp(o3, t3 ? void 0 : "i");
      return [i3, n3];
    })(e2.path, e2.caseSensitive, e2.end), o2 = t2.match(r2);
    if (!o2) return null;
    let i2 = o2[0], a2 = i2.replace(/(.)\/+$/, "$1"), c2 = o2.slice(1);
    return { params: n2.reduce(((e3, t3, r3) => {
      let { paramName: n3, isOptional: o3 } = t3;
      if ("*" === n3) {
        let e4 = c2[r3] || "";
        a2 = i2.slice(0, i2.length - e4.length).replace(/(.)\/+$/, "$1");
      }
      const s2 = c2[r3];
      return e3[n3] = o3 && !s2 ? void 0 : (s2 || "").replace(/%2F/g, "/"), e3;
    }), {}), pathname: i2, pathnameBase: a2, pattern: e2 };
  }
  function S(e2) {
    try {
      return e2.split("/").map(((e3) => decodeURIComponent(e3).replace(/\//g, "%2F"))).join("/");
    } catch (t2) {
      return s(false, 'The URL path "' + e2 + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent encoding (' + t2 + ")."), e2;
    }
  }
  function x(e2, t2) {
    if ("/" === t2) return e2;
    if (!e2.toLowerCase().startsWith(t2.toLowerCase())) return null;
    let r2 = t2.endsWith("/") ? t2.length - 1 : t2.length, n2 = e2.charAt(r2);
    return n2 && "/" !== n2 ? null : e2.slice(r2) || "/";
  }
  function C(e2, t2) {
    let r2 = t2.replace(/\/+$/, "").split("/");
    return e2.split("/").forEach(((e3) => {
      ".." === e3 ? r2.length > 1 && r2.pop() : "." !== e3 && r2.push(e3);
    })), r2.length > 1 ? r2.join("/") : "/";
  }
  function E(e2, t2, r2, n2) {
    return "Cannot include a '" + e2 + "' character in a manually specified `to." + t2 + "` field [" + JSON.stringify(n2) + "].  Please separate it out to the `to." + r2 + '` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.';
  }
  function T(e2) {
    return e2.filter(((e3, t2) => 0 === t2 || e3.route.path && e3.route.path.length > 0));
  }
  function A(e2, t2) {
    let r2 = T(e2);
    return t2 ? r2.map(((e3, t3) => t3 === r2.length - 1 ? e3.pathname : e3.pathnameBase)) : r2.map(((e3) => e3.pathnameBase));
  }
  function R(e2, t2, r2, o2) {
    let i2;
    void 0 === o2 && (o2 = false), "string" == typeof e2 ? i2 = u(e2) : (i2 = n({}, e2), a(!i2.pathname || !i2.pathname.includes("?"), E("?", "pathname", "search", i2)), a(!i2.pathname || !i2.pathname.includes("#"), E("#", "pathname", "hash", i2)), a(!i2.search || !i2.search.includes("#"), E("#", "search", "hash", i2)));
    let s2, c2 = "" === e2 || "" === i2.pathname, l2 = c2 ? "/" : i2.pathname;
    if (null == l2) s2 = r2;
    else {
      let e3 = t2.length - 1;
      if (!o2 && l2.startsWith("..")) {
        let t3 = l2.split("/");
        for (; ".." === t3[0]; ) t3.shift(), e3 -= 1;
        i2.pathname = t3.join("/");
      }
      s2 = e3 >= 0 ? t2[e3] : "/";
    }
    let _2 = (function(e3, t3) {
      void 0 === t3 && (t3 = "/");
      let r3, { pathname: n2, search: o3 = "", hash: i3 = "" } = "string" == typeof e3 ? u(e3) : e3;
      return n2 ? (n2 = O(n2), r3 = n2.startsWith("/") ? C(n2.substring(1), "/") : C(n2, t3)) : r3 = t3, { pathname: r3, search: M(o3), hash: N(i3) };
    })(i2, s2), d2 = l2 && "/" !== l2 && l2.endsWith("/"), p2 = (c2 || "." === l2) && r2.endsWith("/");
    return _2.pathname.endsWith("/") || !d2 && !p2 || (_2.pathname += "/"), _2;
  }
  const O = (e2) => e2.replace(/\/\/+/g, "/"), P = (e2) => O(e2.join("/")), I = (e2) => e2.replace(/\/+$/, "").replace(/^\/*/, "/"), M = (e2) => e2 && "?" !== e2 ? e2.startsWith("?") ? e2 : "?" + e2 : "", N = (e2) => e2 && "#" !== e2 ? e2.startsWith("#") ? e2 : "#" + e2 : "";
  class AbortedDeferredError extends Error {
  }
  class ErrorResponseImpl {
    constructor(e2, t2, r2, n2) {
      void 0 === n2 && (n2 = false), this.status = e2, this.statusText = t2 || "", this.internal = n2, r2 instanceof Error ? (this.data = r2.toString(), this.error = r2) : this.data = r2;
    }
  }
  function F(e2) {
    return null != e2 && "number" == typeof e2.status && "string" == typeof e2.statusText && "boolean" == typeof e2.internal && "data" in e2;
  }
  const D = ["post", "put", "patch", "delete"], j = new Set(D), L = ["get", ...D], W = new Set(L), z = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]), H = /* @__PURE__ */ new Set([307, 308]), q = { state: "idle", location: void 0, formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0 }, U = { state: "idle", data: void 0, formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0 }, B = { state: "unblocked", proceed: void 0, reset: void 0, location: void 0 }, $ = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i, G = (e2) => ({ hasErrorBoundary: Boolean(e2.hasErrorBoundary) }), V = "remix-router-transitions";
  function Y(e2) {
    const t2 = e2.window ? e2.window : "undefined" != typeof window ? window : void 0, r2 = void 0 !== t2 && void 0 !== t2.document && void 0 !== t2.document.createElement, i2 = !r2;
    let l2;
    if (a(e2.routes.length > 0, "You must provide a non-empty routes array to createRouter"), e2.mapRouteProperties) l2 = e2.mapRouteProperties;
    else if (e2.detectErrorBoundary) {
      let t3 = e2.detectErrorBoundary;
      l2 = (e3) => ({ hasErrorBoundary: t3(e3) });
    } else l2 = G;
    let u2, d2, m2, y2 = {}, g2 = p(e2.routes, l2, void 0, y2), v2 = e2.basename || "/", b2 = e2.dataStrategy || oe, w2 = e2.patchRoutesOnNavigation, k2 = n({ v7_fetcherPersist: false, v7_normalizeFormMethod: false, v7_partialHydration: false, v7_prependBasename: false, v7_relativeSplatPath: false, v7_skipActionErrorRevalidation: false }, e2.future), S2 = null, C2 = /* @__PURE__ */ new Set(), E2 = null, T2 = null, A2 = null, R2 = null != e2.hydrationData, O2 = f(g2, e2.history.location, v2), P2 = false, I2 = null;
    if (null == O2 && !w2) {
      let t3 = ge(404, { pathname: e2.history.location.pathname }), { matches: r3, route: n2 } = ye(g2);
      O2 = r3, I2 = { [n2.id]: t3 };
    }
    if (O2 && !e2.hydrationData) {
      lt(O2, g2, e2.history.location.pathname).active && (O2 = null);
    }
    if (O2) if (O2.some(((e3) => e3.route.lazy))) d2 = false;
    else if (O2.some(((e3) => e3.route.loader))) if (k2.v7_partialHydration) {
      let t3 = e2.hydrationData ? e2.hydrationData.loaderData : null, r3 = e2.hydrationData ? e2.hydrationData.errors : null;
      if (r3) {
        let e3 = O2.findIndex(((e4) => void 0 !== r3[e4.route.id]));
        d2 = O2.slice(0, e3 + 1).every(((e4) => !Z(e4.route, t3, r3)));
      } else d2 = O2.every(((e3) => !Z(e3.route, t3, r3)));
    } else d2 = null != e2.hydrationData;
    else d2 = true;
    else if (d2 = false, O2 = [], k2.v7_partialHydration) {
      let t3 = lt(null, g2, e2.history.location.pathname);
      t3.active && t3.matches && (P2 = true, O2 = t3.matches);
    }
    let M2, N2, D2 = { historyAction: e2.history.action, location: e2.history.location, matches: O2, initialized: d2, navigation: q, restoreScrollPosition: null == e2.hydrationData && null, preventScrollReset: false, revalidation: "idle", loaderData: e2.hydrationData && e2.hydrationData.loaderData || {}, actionData: e2.hydrationData && e2.hydrationData.actionData || null, errors: e2.hydrationData && e2.hydrationData.errors || I2, fetchers: /* @__PURE__ */ new Map(), blockers: /* @__PURE__ */ new Map() }, j2 = o.Pop, L2 = false, W2 = false, z2 = /* @__PURE__ */ new Map(), Y2 = null, J2 = false, ee2 = false, te2 = [], ne2 = /* @__PURE__ */ new Set(), ue2 = /* @__PURE__ */ new Map(), _e2 = 0, de2 = -1, be2 = /* @__PURE__ */ new Map(), Ce2 = /* @__PURE__ */ new Set(), Ee2 = /* @__PURE__ */ new Map(), Te2 = /* @__PURE__ */ new Map(), Ie2 = /* @__PURE__ */ new Set(), Le = /* @__PURE__ */ new Map(), We = /* @__PURE__ */ new Map();
    function ze(e3, t3) {
      void 0 === t3 && (t3 = {}), D2 = n({}, D2, e3);
      let r3 = [], o2 = [];
      k2.v7_fetcherPersist && D2.fetchers.forEach(((e4, t4) => {
        "idle" === e4.state && (Ie2.has(t4) ? o2.push(t4) : r3.push(t4));
      })), Ie2.forEach(((e4) => {
        D2.fetchers.has(e4) || ue2.has(e4) || o2.push(e4);
      })), [...C2].forEach(((e4) => e4(D2, { deletedFetchers: o2, viewTransitionOpts: t3.viewTransitionOpts, flushSync: true === t3.flushSync }))), k2.v7_fetcherPersist ? (r3.forEach(((e4) => D2.fetchers.delete(e4))), o2.forEach(((e4) => Je(e4)))) : o2.forEach(((e4) => Ie2.delete(e4)));
    }
    function He(t3, r3, i3) {
      var a2, s2;
      let c2, { flushSync: l3 } = void 0 === i3 ? {} : i3, _2 = null != D2.actionData && null != D2.navigation.formMethod && Ae(D2.navigation.formMethod) && "loading" === D2.navigation.state && true !== (null == (a2 = t3.state) ? void 0 : a2._isRedirect);
      c2 = r3.actionData ? Object.keys(r3.actionData).length > 0 ? r3.actionData : null : _2 ? D2.actionData : null;
      let d3 = r3.loaderData ? fe(D2.loaderData, r3.loaderData, r3.matches || [], r3.errors) : D2.loaderData, p2 = D2.blockers;
      p2.size > 0 && (p2 = new Map(p2), p2.forEach(((e3, t4) => p2.set(t4, B))));
      let f2, h2 = true === L2 || null != D2.navigation.formMethod && Ae(D2.navigation.formMethod) && true !== (null == (s2 = t3.state) ? void 0 : s2._isRedirect);
      if (u2 && (g2 = u2, u2 = void 0), J2 || j2 === o.Pop || (j2 === o.Push ? e2.history.push(t3, t3.state) : j2 === o.Replace && e2.history.replace(t3, t3.state)), j2 === o.Pop) {
        let e3 = z2.get(D2.location.pathname);
        e3 && e3.has(t3.pathname) ? f2 = { currentLocation: D2.location, nextLocation: t3 } : z2.has(t3.pathname) && (f2 = { currentLocation: t3, nextLocation: D2.location });
      } else if (W2) {
        let e3 = z2.get(D2.location.pathname);
        e3 ? e3.add(t3.pathname) : (e3 = /* @__PURE__ */ new Set([t3.pathname]), z2.set(D2.location.pathname, e3)), f2 = { currentLocation: D2.location, nextLocation: t3 };
      }
      ze(n({}, r3, { actionData: c2, loaderData: d3, historyAction: j2, location: t3, initialized: true, navigation: q, revalidation: "idle", restoreScrollPosition: ct(t3, r3.matches || D2.matches), preventScrollReset: h2, blockers: p2 }), { viewTransitionOpts: f2, flushSync: true === l3 }), j2 = o.Pop, L2 = false, W2 = false, J2 = false, ee2 = false, te2 = [];
    }
    async function qe(t3, r3, i3) {
      M2 && M2.abort(), M2 = null, j2 = t3, J2 = true === (i3 && i3.startUninterruptedRevalidation), (function(e3, t4) {
        if (E2 && A2) {
          let r4 = st(e3, t4);
          E2[r4] = A2();
        }
      })(D2.location, D2.matches), L2 = true === (i3 && i3.preventScrollReset), W2 = true === (i3 && i3.enableViewTransition);
      let a2 = u2 || g2, s2 = i3 && i3.overrideNavigation, c2 = null != i3 && i3.initialHydration && D2.matches && D2.matches.length > 0 && !P2 ? D2.matches : f(a2, r3, v2), l3 = true === (i3 && i3.flushSync);
      if (c2 && D2.initialized && !ee2 && (function(e3, t4) {
        if (e3.pathname !== t4.pathname || e3.search !== t4.search) return false;
        if ("" === e3.hash) return "" !== t4.hash;
        if (e3.hash === t4.hash) return true;
        if ("" !== t4.hash) return true;
        return false;
      })(D2.location, r3) && !(i3 && i3.submission && Ae(i3.submission.formMethod))) return void He(r3, { matches: c2 }, { flushSync: l3 });
      let d3 = lt(c2, a2, r3.pathname);
      if (d3.active && d3.matches && (c2 = d3.matches), !c2) {
        let { error: e3, notFoundMatches: t4, route: n2 } = it(r3.pathname);
        return void He(r3, { matches: t4, loaderData: {}, errors: { [n2.id]: e3 } }, { flushSync: l3 });
      }
      M2 = new AbortController();
      let p2, h2 = le(e2.history, r3, M2.signal, i3 && i3.submission);
      if (i3 && i3.pendingError) p2 = [me(c2).route.id, { type: _.error, error: i3.pendingError }];
      else if (i3 && i3.submission && Ae(i3.submission.formMethod)) {
        let t4 = await (async function(t5, r4, n2, i4, a3, s3) {
          void 0 === s3 && (s3 = {});
          Ve();
          let c3, l4 = (function(e3, t6) {
            let r5 = { state: "submitting", location: e3, formMethod: t6.formMethod, formAction: t6.formAction, formEncType: t6.formEncType, formData: t6.formData, json: t6.json, text: t6.text };
            return r5;
          })(r4, n2);
          if (ze({ navigation: l4 }, { flushSync: true === s3.flushSync }), a3) {
            let e3 = await ut(i4, r4.pathname, t5.signal);
            if ("aborted" === e3.type) return { shortCircuited: true };
            if ("error" === e3.type) {
              let t6 = me(e3.partialMatches).route.id;
              return { matches: e3.partialMatches, pendingActionResult: [t6, { type: _.error, error: e3.error }] };
            }
            if (!e3.matches) {
              let { notFoundMatches: e4, error: t6, route: n3 } = it(r4.pathname);
              return { matches: e4, pendingActionResult: [n3.id, { type: _.error, error: t6 }] };
            }
            i4 = e3.matches;
          }
          let u3 = Me(i4, r4);
          if (u3.route.action || u3.route.lazy) {
            if (c3 = (await $e("action", D2, t5, [u3], i4, null))[u3.route.id], t5.signal.aborted) return { shortCircuited: true };
          } else c3 = { type: _.error, error: ge(405, { method: t5.method, pathname: r4.pathname, routeId: u3.route.id }) };
          if (xe(c3)) {
            let r5;
            if (s3 && null != s3.replace) r5 = s3.replace;
            else {
              r5 = ce(c3.response.headers.get("Location"), new URL(t5.url), v2, e2.history) === D2.location.pathname + D2.location.search;
            }
            return await Be(t5, c3, true, { submission: n2, replace: r5 }), { shortCircuited: true };
          }
          if (ke(c3)) throw ge(400, { type: "defer-action" });
          if (Se(c3)) {
            let e3 = me(i4, u3.route.id);
            return true !== (s3 && s3.replace) && (j2 = o.Push), { matches: i4, pendingActionResult: [e3.route.id, c3] };
          }
          return { matches: i4, pendingActionResult: [u3.route.id, c3] };
        })(h2, r3, i3.submission, c2, d3.active, { replace: i3.replace, flushSync: l3 });
        if (t4.shortCircuited) return;
        if (t4.pendingActionResult) {
          let [e3, n2] = t4.pendingActionResult;
          if (Se(n2) && F(n2.error) && 404 === n2.error.status) return M2 = null, void He(r3, { matches: t4.matches, loaderData: {}, errors: { [e3]: n2.error } });
        }
        c2 = t4.matches || c2, p2 = t4.pendingActionResult, s2 = Fe(r3, i3.submission), l3 = false, d3.active = false, h2 = le(e2.history, h2.url, h2.signal);
      }
      let { shortCircuited: m3, matches: y3, loaderData: b3, errors: w3 } = await (async function(t4, r4, o2, i4, a3, s3, c3, l4, _2, d4, p3) {
        let f2 = a3 || Fe(r4, s3), h3 = s3 || c3 || Ne(f2), m4 = !(J2 || k2.v7_partialHydration && _2);
        if (i4) {
          if (m4) {
            let e4 = Ue(p3);
            ze(n({ navigation: f2 }, void 0 !== e4 ? { actionData: e4 } : {}), { flushSync: d4 });
          }
          let e3 = await ut(o2, r4.pathname, t4.signal);
          if ("aborted" === e3.type) return { shortCircuited: true };
          if ("error" === e3.type) {
            let t5 = me(e3.partialMatches).route.id;
            return { matches: e3.partialMatches, loaderData: {}, errors: { [t5]: e3.error } };
          }
          if (!e3.matches) {
            let { error: e4, notFoundMatches: t5, route: n2 } = it(r4.pathname);
            return { matches: t5, loaderData: {}, errors: { [n2.id]: e4 } };
          }
          o2 = e3.matches;
        }
        let y4 = u2 || g2, [b4, w4] = Q(e2.history, D2, o2, h3, r4, k2.v7_partialHydration && true === _2, k2.v7_skipActionErrorRevalidation, ee2, te2, ne2, Ie2, Ee2, Ce2, y4, v2, p3);
        if (at(((e3) => !(o2 && o2.some(((t5) => t5.route.id === e3))) || b4 && b4.some(((t5) => t5.route.id === e3)))), de2 = ++_e2, 0 === b4.length && 0 === w4.length) {
          let e3 = et();
          return He(r4, n({ matches: o2, loaderData: {}, errors: p3 && Se(p3[1]) ? { [p3[0]]: p3[1].error } : null }, he(p3), e3 ? { fetchers: new Map(D2.fetchers) } : {}), { flushSync: d4 }), { shortCircuited: true };
        }
        if (m4) {
          let e3 = {};
          if (!i4) {
            e3.navigation = f2;
            let t5 = Ue(p3);
            void 0 !== t5 && (e3.actionData = t5);
          }
          w4.length > 0 && (e3.fetchers = (function(e4) {
            return e4.forEach(((e5) => {
              let t5 = D2.fetchers.get(e5.key), r5 = De(void 0, t5 ? t5.data : void 0);
              D2.fetchers.set(e5.key, r5);
            })), new Map(D2.fetchers);
          })(w4)), ze(e3, { flushSync: d4 });
        }
        w4.forEach(((e3) => {
          Qe(e3.key), e3.controller && ue2.set(e3.key, e3.controller);
        }));
        let S3 = () => w4.forEach(((e3) => Qe(e3.key)));
        M2 && M2.signal.addEventListener("abort", S3);
        let { loaderResults: x2, fetcherResults: C3 } = await Ge(D2, o2, b4, w4, t4);
        if (t4.signal.aborted) return { shortCircuited: true };
        M2 && M2.signal.removeEventListener("abort", S3);
        w4.forEach(((e3) => ue2.delete(e3.key)));
        let E3 = ve(x2);
        if (E3) return await Be(t4, E3.result, true, { replace: l4 }), { shortCircuited: true };
        if (E3 = ve(C3), E3) return Ce2.add(E3.key), await Be(t4, E3.result, true, { replace: l4 }), { shortCircuited: true };
        let { loaderData: T3, errors: A3 } = pe(D2, o2, x2, p3, w4, C3, Le);
        Le.forEach(((e3, t5) => {
          e3.subscribe(((r5) => {
            (r5 || e3.done) && Le.delete(t5);
          }));
        })), k2.v7_partialHydration && _2 && D2.errors && (A3 = n({}, D2.errors, A3));
        let R3 = et(), O3 = tt(de2), P3 = R3 || O3 || w4.length > 0;
        return n({ matches: o2, loaderData: T3, errors: A3 }, P3 ? { fetchers: new Map(D2.fetchers) } : {});
      })(h2, r3, c2, d3.active, s2, i3 && i3.submission, i3 && i3.fetcherSubmission, i3 && i3.replace, i3 && true === i3.initialHydration, l3, p2);
      m3 || (M2 = null, He(r3, n({ matches: y3 || c2 }, he(p2), { loaderData: b3, errors: w3 })));
    }
    function Ue(e3) {
      return e3 && !Se(e3[1]) ? { [e3[0]]: e3[1].data } : D2.actionData ? 0 === Object.keys(D2.actionData).length ? null : D2.actionData : void 0;
    }
    async function Be(i3, s2, l3, u3) {
      let { submission: _2, fetcherSubmission: d3, preventScrollReset: p2, replace: f2 } = void 0 === u3 ? {} : u3;
      s2.response.headers.has("X-Remix-Revalidate") && (ee2 = true);
      let h2 = s2.response.headers.get("Location");
      a(h2, "Expected a Location header on the redirect Response"), h2 = ce(h2, new URL(i3.url), v2, e2.history);
      let m3 = c(D2.location, h2, { _isRedirect: true });
      if (r2) {
        let r3 = false;
        if (s2.response.headers.has("X-Remix-Reload-Document")) r3 = true;
        else if ($.test(h2)) {
          const n2 = e2.history.createURL(h2);
          r3 = n2.origin !== t2.location.origin || null == x(n2.pathname, v2);
        }
        if (r3) return void (f2 ? t2.location.replace(h2) : t2.location.assign(h2));
      }
      M2 = null;
      let y3 = true === f2 || s2.response.headers.has("X-Remix-Replace") ? o.Replace : o.Push, { formMethod: g3, formAction: b3, formEncType: w3 } = D2.navigation;
      !_2 && !d3 && g3 && b3 && w3 && (_2 = Ne(D2.navigation));
      let k3 = _2 || d3;
      if (H.has(s2.response.status) && k3 && Ae(k3.formMethod)) await qe(y3, m3, { submission: n({}, k3, { formAction: h2 }), preventScrollReset: p2 || L2, enableViewTransition: l3 ? W2 : void 0 });
      else {
        let e3 = Fe(m3, _2);
        await qe(y3, m3, { overrideNavigation: e3, fetcherSubmission: d3, preventScrollReset: p2 || L2, enableViewTransition: l3 ? W2 : void 0 });
      }
    }
    async function $e(e3, t3, r3, n2, o2, i3) {
      let a2, s2 = {};
      try {
        a2 = await ie(b2, e3, t3, r3, n2, o2, i3, y2, l2);
      } catch (e4) {
        return n2.forEach(((t4) => {
          s2[t4.route.id] = { type: _.error, error: e4 };
        })), s2;
      }
      for (let [e4, t4] of Object.entries(a2)) if (we(t4)) {
        let n3 = t4.result;
        s2[e4] = { type: _.redirect, response: se(n3, r3, e4, o2, v2, k2.v7_relativeSplatPath) };
      } else s2[e4] = await ae(t4);
      return s2;
    }
    async function Ge(t3, r3, n2, o2, i3) {
      let a2 = t3.matches, s2 = $e("loader", t3, i3, n2, r3, null), c2 = Promise.all(o2.map((async (r4) => {
        if (r4.matches && r4.match && r4.controller) {
          let n3 = (await $e("loader", t3, le(e2.history, r4.path, r4.controller.signal), [r4.match], r4.matches, r4.key))[r4.match.route.id];
          return { [r4.key]: n3 };
        }
        return Promise.resolve({ [r4.key]: { type: _.error, error: ge(404, { pathname: r4.path }) } });
      }))), l3 = await s2, u3 = (await c2).reduce(((e3, t4) => Object.assign(e3, t4)), {});
      return await Promise.all([Re(r3, l3, i3.signal, a2, t3.loaderData), Oe(r3, u3, o2)]), { loaderResults: l3, fetcherResults: u3 };
    }
    function Ve() {
      ee2 = true, te2.push(...at()), Ee2.forEach(((e3, t3) => {
        ue2.has(t3) && ne2.add(t3), Qe(t3);
      }));
    }
    function Ye(e3, t3, r3) {
      void 0 === r3 && (r3 = {}), D2.fetchers.set(e3, t3), ze({ fetchers: new Map(D2.fetchers) }, { flushSync: true === (r3 && r3.flushSync) });
    }
    function Ke(e3, t3, r3, n2) {
      void 0 === n2 && (n2 = {});
      let o2 = me(D2.matches, t3);
      Je(e3), ze({ errors: { [o2.route.id]: r3 }, fetchers: new Map(D2.fetchers) }, { flushSync: true === (n2 && n2.flushSync) });
    }
    function Xe(e3) {
      return Te2.set(e3, (Te2.get(e3) || 0) + 1), Ie2.has(e3) && Ie2.delete(e3), D2.fetchers.get(e3) || U;
    }
    function Je(e3) {
      let t3 = D2.fetchers.get(e3);
      !ue2.has(e3) || t3 && "loading" === t3.state && be2.has(e3) || Qe(e3), Ee2.delete(e3), be2.delete(e3), Ce2.delete(e3), k2.v7_fetcherPersist && Ie2.delete(e3), ne2.delete(e3), D2.fetchers.delete(e3);
    }
    function Qe(e3) {
      let t3 = ue2.get(e3);
      t3 && (t3.abort(), ue2.delete(e3));
    }
    function Ze(e3) {
      for (let t3 of e3) {
        let e4 = je(Xe(t3).data);
        D2.fetchers.set(t3, e4);
      }
    }
    function et() {
      let e3 = [], t3 = false;
      for (let r3 of Ce2) {
        let n2 = D2.fetchers.get(r3);
        a(n2, "Expected fetcher: " + r3), "loading" === n2.state && (Ce2.delete(r3), e3.push(r3), t3 = true);
      }
      return Ze(e3), t3;
    }
    function tt(e3) {
      let t3 = [];
      for (let [r3, n2] of be2) if (n2 < e3) {
        let e4 = D2.fetchers.get(r3);
        a(e4, "Expected fetcher: " + r3), "loading" === e4.state && (Qe(r3), be2.delete(r3), t3.push(r3));
      }
      return Ze(t3), t3.length > 0;
    }
    function rt(e3) {
      D2.blockers.delete(e3), We.delete(e3);
    }
    function nt(e3, t3) {
      let r3 = D2.blockers.get(e3) || B;
      a("unblocked" === r3.state && "blocked" === t3.state || "blocked" === r3.state && "blocked" === t3.state || "blocked" === r3.state && "proceeding" === t3.state || "blocked" === r3.state && "unblocked" === t3.state || "proceeding" === r3.state && "unblocked" === t3.state, "Invalid blocker state transition: " + r3.state + " -> " + t3.state);
      let n2 = new Map(D2.blockers);
      n2.set(e3, t3), ze({ blockers: n2 });
    }
    function ot(e3) {
      let { currentLocation: t3, nextLocation: r3, historyAction: n2 } = e3;
      if (0 === We.size) return;
      We.size > 1 && s(false, "A router only supports one blocker at a time");
      let o2 = Array.from(We.entries()), [i3, a2] = o2[o2.length - 1], c2 = D2.blockers.get(i3);
      return c2 && "proceeding" === c2.state ? void 0 : a2({ currentLocation: t3, nextLocation: r3, historyAction: n2 }) ? i3 : void 0;
    }
    function it(e3) {
      let t3 = ge(404, { pathname: e3 }), r3 = u2 || g2, { matches: n2, route: o2 } = ye(r3);
      return at(), { notFoundMatches: n2, route: o2, error: t3 };
    }
    function at(e3) {
      let t3 = [];
      return Le.forEach(((r3, n2) => {
        e3 && !e3(n2) || (r3.cancel(), t3.push(n2), Le.delete(n2));
      })), t3;
    }
    function st(e3, t3) {
      if (T2) {
        return T2(e3, t3.map(((e4) => (function(e5, t4) {
          let { route: r3, pathname: n2, params: o2 } = e5;
          return { id: r3.id, pathname: n2, params: o2, data: t4[r3.id], handle: r3.handle };
        })(e4, D2.loaderData)))) || e3.key;
      }
      return e3.key;
    }
    function ct(e3, t3) {
      if (E2) {
        let r3 = st(e3, t3), n2 = E2[r3];
        if ("number" == typeof n2) return n2;
      }
      return null;
    }
    function lt(e3, t3, r3) {
      if (w2) {
        if (!e3) {
          return { active: true, matches: h(t3, r3, v2, true) || [] };
        }
        if (Object.keys(e3[0].params).length > 0) {
          return { active: true, matches: h(t3, r3, v2, true) };
        }
      }
      return { active: false, matches: null };
    }
    async function ut(e3, t3, r3, n2) {
      if (!w2) return { type: "success", matches: e3 };
      let o2 = e3;
      for (; ; ) {
        let e4 = null == u2, i3 = u2 || g2, a2 = y2;
        try {
          await w2({ signal: r3, path: t3, matches: o2, fetcherKey: n2, patch: (e5, t4) => {
            r3.aborted || re(e5, t4, i3, a2, l2);
          } });
        } catch (e5) {
          return { type: "error", error: e5, partialMatches: o2 };
        } finally {
          e4 && !r3.aborted && (g2 = [...g2]);
        }
        if (r3.aborted) return { type: "aborted" };
        let s2 = f(i3, t3, v2);
        if (s2) return { type: "success", matches: s2 };
        let c2 = h(i3, t3, v2, true);
        if (!c2 || o2.length === c2.length && o2.every(((e5, t4) => e5.route.id === c2[t4].route.id))) return { type: "success", matches: null };
        o2 = c2;
      }
    }
    return m2 = { get basename() {
      return v2;
    }, get future() {
      return k2;
    }, get state() {
      return D2;
    }, get routes() {
      return g2;
    }, get window() {
      return t2;
    }, initialize: function() {
      if (S2 = e2.history.listen(((t3) => {
        let { action: r3, location: n2, delta: o2 } = t3;
        if (N2) return N2(), void (N2 = void 0);
        s(0 === We.size || null != o2, "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.");
        let i3 = ot({ currentLocation: D2.location, nextLocation: n2, historyAction: r3 });
        if (i3 && null != o2) {
          let t4 = new Promise(((e3) => {
            N2 = e3;
          }));
          return e2.history.go(-1 * o2), void nt(i3, { state: "blocked", location: n2, proceed() {
            nt(i3, { state: "proceeding", proceed: void 0, reset: void 0, location: n2 }), t4.then((() => e2.history.go(o2)));
          }, reset() {
            let e3 = new Map(D2.blockers);
            e3.set(i3, B), ze({ blockers: e3 });
          } });
        }
        return qe(r3, n2);
      })), r2) {
        !(function(e4, t3) {
          try {
            let r3 = e4.sessionStorage.getItem(V);
            if (r3) {
              let e5 = JSON.parse(r3);
              for (let [r4, n2] of Object.entries(e5 || {})) n2 && Array.isArray(n2) && t3.set(r4, new Set(n2 || []));
            }
          } catch (e5) {
          }
        })(t2, z2);
        let e3 = () => (function(e4, t3) {
          if (t3.size > 0) {
            let r3 = {};
            for (let [e5, n2] of t3) r3[e5] = [...n2];
            try {
              e4.sessionStorage.setItem(V, JSON.stringify(r3));
            } catch (e5) {
              s(false, "Failed to save applied view transitions in sessionStorage (" + e5 + ").");
            }
          }
        })(t2, z2);
        t2.addEventListener("pagehide", e3), Y2 = () => t2.removeEventListener("pagehide", e3);
      }
      return D2.initialized || qe(o.Pop, D2.location, { initialHydration: true }), m2;
    }, subscribe: function(e3) {
      return C2.add(e3), () => C2.delete(e3);
    }, enableScrollRestoration: function(e3, t3, r3) {
      if (E2 = e3, A2 = t3, T2 = r3 || null, !R2 && D2.navigation === q) {
        R2 = true;
        let e4 = ct(D2.location, D2.matches);
        null != e4 && ze({ restoreScrollPosition: e4 });
      }
      return () => {
        E2 = null, A2 = null, T2 = null;
      };
    }, navigate: async function t3(r3, i3) {
      if ("number" == typeof r3) return void e2.history.go(r3);
      let a2 = K(D2.location, D2.matches, v2, k2.v7_prependBasename, r3, k2.v7_relativeSplatPath, null == i3 ? void 0 : i3.fromRouteId, null == i3 ? void 0 : i3.relative), { path: s2, submission: l3, error: u3 } = X(k2.v7_normalizeFormMethod, false, a2, i3), _2 = D2.location, d3 = c(D2.location, s2, i3 && i3.state);
      d3 = n({}, d3, e2.history.encodeLocation(d3));
      let p2 = i3 && null != i3.replace ? i3.replace : void 0, f2 = o.Push;
      true === p2 ? f2 = o.Replace : false === p2 || null != l3 && Ae(l3.formMethod) && l3.formAction === D2.location.pathname + D2.location.search && (f2 = o.Replace);
      let h2 = i3 && "preventScrollReset" in i3 ? true === i3.preventScrollReset : void 0, m3 = true === (i3 && i3.flushSync), y3 = ot({ currentLocation: _2, nextLocation: d3, historyAction: f2 });
      if (!y3) return await qe(f2, d3, { submission: l3, pendingError: u3, preventScrollReset: h2, replace: i3 && i3.replace, enableViewTransition: i3 && i3.viewTransition, flushSync: m3 });
      nt(y3, { state: "blocked", location: d3, proceed() {
        nt(y3, { state: "proceeding", proceed: void 0, reset: void 0, location: d3 }), t3(r3, i3);
      }, reset() {
        let e3 = new Map(D2.blockers);
        e3.set(y3, B), ze({ blockers: e3 });
      } });
    }, fetch: function(t3, r3, n2, o2) {
      if (i2) throw new Error("router.fetch() was called during the server render, but it shouldn't be. You are likely calling a useFetcher() method in the body of your component. Try moving it to a useEffect or a callback.");
      Qe(t3);
      let s2 = true === (o2 && o2.flushSync), c2 = u2 || g2, l3 = K(D2.location, D2.matches, v2, k2.v7_prependBasename, n2, k2.v7_relativeSplatPath, r3, null == o2 ? void 0 : o2.relative), _2 = f(c2, l3, v2), d3 = lt(_2, c2, l3);
      if (d3.active && d3.matches && (_2 = d3.matches), !_2) return void Ke(t3, r3, ge(404, { pathname: l3 }), { flushSync: s2 });
      let { path: p2, submission: h2, error: m3 } = X(k2.v7_normalizeFormMethod, true, l3, o2);
      if (m3) return void Ke(t3, r3, m3, { flushSync: s2 });
      let y3 = Me(_2, p2), b3 = true === (o2 && o2.preventScrollReset);
      h2 && Ae(h2.formMethod) ? (async function(t4, r4, n3, o3, i3, s3, c3, l4, _3) {
        function d4(e3) {
          if (!e3.route.action && !e3.route.lazy) {
            let e4 = ge(405, { method: _3.formMethod, pathname: n3, routeId: r4 });
            return Ke(t4, r4, e4, { flushSync: c3 }), true;
          }
          return false;
        }
        if (Ve(), Ee2.delete(t4), !s3 && d4(o3)) return;
        let p3 = D2.fetchers.get(t4);
        Ye(t4, (function(e3, t5) {
          let r5 = { state: "submitting", formMethod: e3.formMethod, formAction: e3.formAction, formEncType: e3.formEncType, formData: e3.formData, json: e3.json, text: e3.text, data: t5 ? t5.data : void 0 };
          return r5;
        })(_3, p3), { flushSync: c3 });
        let h3 = new AbortController(), m4 = le(e2.history, n3, h3.signal, _3);
        if (s3) {
          let e3 = await ut(i3, new URL(m4.url).pathname, m4.signal, t4);
          if ("aborted" === e3.type) return;
          if ("error" === e3.type) return void Ke(t4, r4, e3.error, { flushSync: c3 });
          if (!e3.matches) return void Ke(t4, r4, ge(404, { pathname: n3 }), { flushSync: c3 });
          if (d4(o3 = Me(i3 = e3.matches, n3))) return;
        }
        ue2.set(t4, h3);
        let y4 = _e2, b4 = await $e("action", D2, m4, [o3], i3, t4), w3 = b4[o3.route.id];
        if (m4.signal.aborted) return void (ue2.get(t4) === h3 && ue2.delete(t4));
        if (k2.v7_fetcherPersist && Ie2.has(t4)) {
          if (xe(w3) || Se(w3)) return void Ye(t4, je(void 0));
        } else {
          if (xe(w3)) return ue2.delete(t4), de2 > y4 ? void Ye(t4, je(void 0)) : (Ce2.add(t4), Ye(t4, De(_3)), Be(m4, w3, false, { fetcherSubmission: _3, preventScrollReset: l4 }));
          if (Se(w3)) return void Ke(t4, r4, w3.error);
        }
        if (ke(w3)) throw ge(400, { type: "defer-action" });
        let S3 = D2.navigation.location || D2.location, x2 = le(e2.history, S3, h3.signal), C3 = u2 || g2, E3 = "idle" !== D2.navigation.state ? f(C3, D2.navigation.location, v2) : D2.matches;
        a(E3, "Didn't find any matches after fetcher action");
        let T3 = ++_e2;
        be2.set(t4, T3);
        let A3 = De(_3, w3.data);
        D2.fetchers.set(t4, A3);
        let [R3, O3] = Q(e2.history, D2, E3, _3, S3, false, k2.v7_skipActionErrorRevalidation, ee2, te2, ne2, Ie2, Ee2, Ce2, C3, v2, [o3.route.id, w3]);
        O3.filter(((e3) => e3.key !== t4)).forEach(((e3) => {
          let t5 = e3.key, r5 = D2.fetchers.get(t5), n4 = De(void 0, r5 ? r5.data : void 0);
          D2.fetchers.set(t5, n4), Qe(t5), e3.controller && ue2.set(t5, e3.controller);
        })), ze({ fetchers: new Map(D2.fetchers) });
        let P3 = () => O3.forEach(((e3) => Qe(e3.key)));
        h3.signal.addEventListener("abort", P3);
        let { loaderResults: I3, fetcherResults: N3 } = await Ge(D2, E3, R3, O3, x2);
        if (h3.signal.aborted) return;
        h3.signal.removeEventListener("abort", P3), be2.delete(t4), ue2.delete(t4), O3.forEach(((e3) => ue2.delete(e3.key)));
        let F2 = ve(I3);
        if (F2) return Be(x2, F2.result, false, { preventScrollReset: l4 });
        if (F2 = ve(N3), F2) return Ce2.add(F2.key), Be(x2, F2.result, false, { preventScrollReset: l4 });
        let { loaderData: L3, errors: W3 } = pe(D2, E3, I3, void 0, O3, N3, Le);
        if (D2.fetchers.has(t4)) {
          let e3 = je(w3.data);
          D2.fetchers.set(t4, e3);
        }
        tt(T3), "loading" === D2.navigation.state && T3 > de2 ? (a(j2, "Expected pending action"), M2 && M2.abort(), He(D2.navigation.location, { matches: E3, loaderData: L3, errors: W3, fetchers: new Map(D2.fetchers) })) : (ze({ errors: W3, loaderData: fe(D2.loaderData, L3, E3, W3), fetchers: new Map(D2.fetchers) }), ee2 = false);
      })(t3, r3, p2, y3, _2, d3.active, s2, b3, h2) : (Ee2.set(t3, { routeId: r3, path: p2 }), (async function(t4, r4, n3, o3, i3, s3, c3, l4, u3) {
        let _3 = D2.fetchers.get(t4);
        Ye(t4, De(u3, _3 ? _3.data : void 0), { flushSync: c3 });
        let d4 = new AbortController(), p3 = le(e2.history, n3, d4.signal);
        if (s3) {
          let e3 = await ut(i3, new URL(p3.url).pathname, p3.signal, t4);
          if ("aborted" === e3.type) return;
          if ("error" === e3.type) return void Ke(t4, r4, e3.error, { flushSync: c3 });
          if (!e3.matches) return void Ke(t4, r4, ge(404, { pathname: n3 }), { flushSync: c3 });
          o3 = Me(i3 = e3.matches, n3);
        }
        ue2.set(t4, d4);
        let f2 = _e2, h3 = await $e("loader", D2, p3, [o3], i3, t4), m4 = h3[o3.route.id];
        ke(m4) && (m4 = await Pe(m4, p3.signal, true) || m4);
        ue2.get(t4) === d4 && ue2.delete(t4);
        if (p3.signal.aborted) return;
        if (Ie2.has(t4)) return void Ye(t4, je(void 0));
        if (xe(m4)) return de2 > f2 ? void Ye(t4, je(void 0)) : (Ce2.add(t4), void await Be(p3, m4, false, { preventScrollReset: l4 }));
        if (Se(m4)) return void Ke(t4, r4, m4.error);
        a(!ke(m4), "Unhandled fetcher deferred data"), Ye(t4, je(m4.data));
      })(t3, r3, p2, y3, _2, d3.active, s2, b3, h2));
    }, revalidate: function() {
      Ve(), ze({ revalidation: "loading" }), "submitting" !== D2.navigation.state && ("idle" !== D2.navigation.state ? qe(j2 || D2.historyAction, D2.navigation.location, { overrideNavigation: D2.navigation, enableViewTransition: true === W2 }) : qe(D2.historyAction, D2.location, { startUninterruptedRevalidation: true }));
    }, createHref: (t3) => e2.history.createHref(t3), encodeLocation: (t3) => e2.history.encodeLocation(t3), getFetcher: Xe, deleteFetcher: function(e3) {
      let t3 = (Te2.get(e3) || 0) - 1;
      t3 <= 0 ? (Te2.delete(e3), Ie2.add(e3), k2.v7_fetcherPersist || Je(e3)) : Te2.set(e3, t3), ze({ fetchers: new Map(D2.fetchers) });
    }, dispose: function() {
      S2 && S2(), Y2 && Y2(), C2.clear(), M2 && M2.abort(), D2.fetchers.forEach(((e3, t3) => Je(t3))), D2.blockers.forEach(((e3, t3) => rt(t3)));
    }, getBlocker: function(e3, t3) {
      let r3 = D2.blockers.get(e3) || B;
      return We.get(e3) !== t3 && We.set(e3, t3), r3;
    }, deleteBlocker: rt, patchRoutes: function(e3, t3) {
      let r3 = null == u2;
      re(e3, t3, u2 || g2, y2, l2), r3 && (g2 = [...g2], ze({}));
    }, _internalFetchControllers: ue2, _internalActiveDeferreds: Le, _internalSetRoutes: function(e3) {
      y2 = {}, u2 = p(e3, l2, void 0, y2);
    } }, m2;
  }
  /* @__PURE__ */ Symbol("deferred");
  function K(e2, t2, r2, n2, o2, i2, a2, s2) {
    let c2, u2;
    if (a2) {
      c2 = [];
      for (let e3 of t2) if (c2.push(e3), e3.route.id === a2) {
        u2 = e3;
        break;
      }
    } else c2 = t2, u2 = t2[t2.length - 1];
    let _2 = R(o2 || ".", A(c2, i2), x(e2.pathname, r2) || e2.pathname, "path" === s2);
    if (null == o2 && (_2.search = e2.search, _2.hash = e2.hash), (null == o2 || "" === o2 || "." === o2) && u2) {
      let e3 = Ie(_2.search);
      if (u2.route.index && !e3) _2.search = _2.search ? _2.search.replace(/^\?/, "?index&") : "?index";
      else if (!u2.route.index && e3) {
        let e4 = new URLSearchParams(_2.search), t3 = e4.getAll("index");
        e4.delete("index"), t3.filter(((e5) => e5)).forEach(((t4) => e4.append("index", t4)));
        let r3 = e4.toString();
        _2.search = r3 ? "?" + r3 : "";
      }
    }
    return n2 && "/" !== r2 && (_2.pathname = "/" === _2.pathname ? r2 : P([r2, _2.pathname])), l(_2);
  }
  function X(e2, t2, r2, n2) {
    if (!n2 || !(function(e3) {
      return null != e3 && ("formData" in e3 && null != e3.formData || "body" in e3 && void 0 !== e3.body);
    })(n2)) return { path: r2 };
    if (n2.formMethod && !Te(n2.formMethod)) return { path: r2, error: ge(405, { method: n2.formMethod }) };
    let o2, i2, s2 = () => ({ path: r2, error: ge(400, { type: "invalid-body" }) }), c2 = n2.formMethod || "get", _2 = e2 ? c2.toUpperCase() : c2.toLowerCase(), d2 = be(r2);
    if (void 0 !== n2.body) {
      if ("text/plain" === n2.formEncType) {
        if (!Ae(_2)) return s2();
        let e3 = "string" == typeof n2.body ? n2.body : n2.body instanceof FormData || n2.body instanceof URLSearchParams ? Array.from(n2.body.entries()).reduce(((e4, t3) => {
          let [r3, n3] = t3;
          return "" + e4 + r3 + "=" + n3 + "\n";
        }), "") : String(n2.body);
        return { path: r2, submission: { formMethod: _2, formAction: d2, formEncType: n2.formEncType, formData: void 0, json: void 0, text: e3 } };
      }
      if ("application/json" === n2.formEncType) {
        if (!Ae(_2)) return s2();
        try {
          let e3 = "string" == typeof n2.body ? JSON.parse(n2.body) : n2.body;
          return { path: r2, submission: { formMethod: _2, formAction: d2, formEncType: n2.formEncType, formData: void 0, json: e3, text: void 0 } };
        } catch (e3) {
          return s2();
        }
      }
    }
    if (a("function" == typeof FormData, "FormData is not available in this environment"), n2.formData) o2 = ue(n2.formData), i2 = n2.formData;
    else if (n2.body instanceof FormData) o2 = ue(n2.body), i2 = n2.body;
    else if (n2.body instanceof URLSearchParams) o2 = n2.body, i2 = _e(o2);
    else if (null == n2.body) o2 = new URLSearchParams(), i2 = new FormData();
    else try {
      o2 = new URLSearchParams(n2.body), i2 = _e(o2);
    } catch (e3) {
      return s2();
    }
    let p2 = { formMethod: _2, formAction: d2, formEncType: n2 && n2.formEncType || "application/x-www-form-urlencoded", formData: i2, json: void 0, text: void 0 };
    if (Ae(p2.formMethod)) return { path: r2, submission: p2 };
    let f2 = u(r2);
    return t2 && f2.search && Ie(f2.search) && o2.append("index", ""), f2.search = "?" + o2, { path: l(f2), submission: p2 };
  }
  function J(e2, t2, r2) {
    void 0 === r2 && (r2 = false);
    let n2 = e2.findIndex(((e3) => e3.route.id === t2));
    return n2 >= 0 ? e2.slice(0, r2 ? n2 + 1 : n2) : e2;
  }
  function Q(e2, t2, r2, o2, i2, a2, s2, c2, l2, u2, _2, d2, p2, h2, m2, y2) {
    let g2 = y2 ? Se(y2[1]) ? y2[1].error : y2[1].data : void 0, v2 = e2.createURL(t2.location), b2 = e2.createURL(i2), w2 = r2;
    a2 && t2.errors ? w2 = J(r2, Object.keys(t2.errors)[0], true) : y2 && Se(y2[1]) && (w2 = J(r2, y2[0]));
    let k2 = y2 ? y2[1].statusCode : void 0, S2 = s2 && k2 && k2 >= 400, x2 = w2.filter(((e3, r3) => {
      let { route: i3 } = e3;
      if (i3.lazy) return true;
      if (null == i3.loader) return false;
      if (a2) return Z(i3, t2.loaderData, t2.errors);
      if ((function(e4, t3, r4) {
        let n2 = !t3 || r4.route.id !== t3.route.id, o3 = void 0 === e4[r4.route.id];
        return n2 || o3;
      })(t2.loaderData, t2.matches[r3], e3) || l2.some(((t3) => t3 === e3.route.id))) return true;
      let s3 = t2.matches[r3], u3 = e3;
      return te(e3, n({ currentUrl: v2, currentParams: s3.params, nextUrl: b2, nextParams: u3.params }, o2, { actionResult: g2, actionStatus: k2, defaultShouldRevalidate: !S2 && (c2 || v2.pathname + v2.search === b2.pathname + b2.search || v2.search !== b2.search || ee(s3, u3)) }));
    })), C2 = [];
    return d2.forEach(((e3, i3) => {
      if (a2 || !r2.some(((t3) => t3.route.id === e3.routeId)) || _2.has(i3)) return;
      let s3 = f(h2, e3.path, m2);
      if (!s3) return void C2.push({ key: i3, routeId: e3.routeId, path: e3.path, matches: null, match: null, controller: null });
      let l3 = t2.fetchers.get(i3), d3 = Me(s3, e3.path), y3 = false;
      p2.has(i3) ? y3 = false : u2.has(i3) ? (u2.delete(i3), y3 = true) : y3 = l3 && "idle" !== l3.state && void 0 === l3.data ? c2 : te(d3, n({ currentUrl: v2, currentParams: t2.matches[t2.matches.length - 1].params, nextUrl: b2, nextParams: r2[r2.length - 1].params }, o2, { actionResult: g2, actionStatus: k2, defaultShouldRevalidate: !S2 && c2 })), y3 && C2.push({ key: i3, routeId: e3.routeId, path: e3.path, matches: s3, match: d3, controller: new AbortController() });
    })), [x2, C2];
  }
  function Z(e2, t2, r2) {
    if (e2.lazy) return true;
    if (!e2.loader) return false;
    let n2 = null != t2 && void 0 !== t2[e2.id], o2 = null != r2 && void 0 !== r2[e2.id];
    return !(!n2 && o2) && ("function" == typeof e2.loader && true === e2.loader.hydrate || !n2 && !o2);
  }
  function ee(e2, t2) {
    let r2 = e2.route.path;
    return e2.pathname !== t2.pathname || null != r2 && r2.endsWith("*") && e2.params["*"] !== t2.params["*"];
  }
  function te(e2, t2) {
    if (e2.route.shouldRevalidate) {
      let r2 = e2.route.shouldRevalidate(t2);
      if ("boolean" == typeof r2) return r2;
    }
    return t2.defaultShouldRevalidate;
  }
  function re(e2, t2, r2, n2, o2) {
    var i2;
    let s2;
    if (e2) {
      let t3 = n2[e2];
      a(t3, "No route found to patch children into: routeId = " + e2), t3.children || (t3.children = []), s2 = t3.children;
    } else s2 = r2;
    let c2 = p(t2.filter(((e3) => !s2.some(((t3) => ne(e3, t3))))), o2, [e2 || "_", "patch", String((null == (i2 = s2) ? void 0 : i2.length) || "0")], n2);
    s2.push(...c2);
  }
  function ne(e2, t2) {
    return "id" in e2 && "id" in t2 && e2.id === t2.id || e2.index === t2.index && e2.path === t2.path && e2.caseSensitive === t2.caseSensitive && (!(e2.children && 0 !== e2.children.length || t2.children && 0 !== t2.children.length) || e2.children.every(((e3, r2) => {
      var n2;
      return null == (n2 = t2.children) ? void 0 : n2.some(((t3) => ne(e3, t3)));
    })));
  }
  async function oe(e2) {
    let { matches: t2 } = e2, r2 = t2.filter(((e3) => e3.shouldLoad));
    return (await Promise.all(r2.map(((e3) => e3.resolve())))).reduce(((e3, t3, n2) => Object.assign(e3, { [r2[n2].route.id]: t3 })), {});
  }
  async function ie(e2, t2, r2, o2, i2, c2, l2, u2, p2, f2) {
    let h2 = c2.map(((e3) => e3.route.lazy ? (async function(e4, t3, r3) {
      if (!e4.lazy) return;
      let o3 = await e4.lazy();
      if (!e4.lazy) return;
      let i3 = r3[e4.id];
      a(i3, "No route found in manifest");
      let c3 = {};
      for (let e5 in o3) {
        let t4 = void 0 !== i3[e5] && "hasErrorBoundary" !== e5;
        s(!t4, 'Route "' + i3.id + '" has a static property "' + e5 + '" defined but its lazy function is also returning a value for this property. The lazy route property "' + e5 + '" will be ignored.'), t4 || d.has(e5) || (c3[e5] = o3[e5]);
      }
      Object.assign(i3, c3), Object.assign(i3, n({}, t3(i3), { lazy: void 0 }));
    })(e3.route, p2, u2) : void 0)), m2 = c2.map(((e3, r3) => {
      let s2 = h2[r3], c3 = i2.some(((t3) => t3.route.id === e3.route.id));
      return n({}, e3, { shouldLoad: c3, resolve: async (r4) => (r4 && "GET" === o2.method && (e3.route.lazy || e3.route.loader) && (c3 = true), c3 ? (async function(e4, t3, r5, n2, o3, i3) {
        let s3, c4, l3 = (n3) => {
          let a2, s4 = new Promise(((e5, t4) => a2 = t4));
          c4 = () => a2(), t3.signal.addEventListener("abort", c4);
          let l4 = (o4) => "function" != typeof n3 ? Promise.reject(new Error('You cannot call the handler for a route which defines a boolean "' + e4 + '" [routeId: ' + r5.route.id + "]")) : n3({ request: t3, params: r5.params, context: i3 }, ...void 0 !== o4 ? [o4] : []), u3 = (async () => {
            try {
              return { type: "data", result: await (o3 ? o3(((e5) => l4(e5))) : l4()) };
            } catch (e5) {
              return { type: "error", result: e5 };
            }
          })();
          return Promise.race([u3, s4]);
        };
        try {
          let o4 = r5.route[e4];
          if (n2) if (o4) {
            let e5, [t4] = await Promise.all([l3(o4).catch(((t5) => {
              e5 = t5;
            })), n2]);
            if (void 0 !== e5) throw e5;
            s3 = t4;
          } else {
            if (await n2, o4 = r5.route[e4], !o4) {
              if ("action" === e4) {
                let e5 = new URL(t3.url), n3 = e5.pathname + e5.search;
                throw ge(405, { method: t3.method, pathname: n3, routeId: r5.route.id });
              }
              return { type: _.data, result: void 0 };
            }
            s3 = await l3(o4);
          }
          else {
            if (!o4) {
              let e5 = new URL(t3.url);
              throw ge(404, { pathname: e5.pathname + e5.search });
            }
            s3 = await l3(o4);
          }
          a(void 0 !== s3.result, "You defined " + ("action" === e4 ? "an action" : "a loader") + ' for route "' + r5.route.id + "\" but didn't return anything from your `" + e4 + "` function. Please return a value or `null`.");
        } catch (e5) {
          return { type: _.error, result: e5 };
        } finally {
          c4 && t3.signal.removeEventListener("abort", c4);
        }
        return s3;
      })(t2, o2, e3, s2, r4, f2) : Promise.resolve({ type: _.data, result: void 0 })) });
    })), y2 = await e2({ matches: m2, request: o2, params: c2[0].params, fetcherKey: l2, context: f2 });
    try {
      await Promise.all(h2);
    } catch (e3) {
    }
    return y2;
  }
  async function ae(e2) {
    let { result: t2, type: r2 } = e2;
    if (Ee(t2)) {
      let e3;
      try {
        let r3 = t2.headers.get("Content-Type");
        e3 = r3 && /\bapplication\/json\b/.test(r3) ? null == t2.body ? null : await t2.json() : await t2.text();
      } catch (e4) {
        return { type: _.error, error: e4 };
      }
      return r2 === _.error ? { type: _.error, error: new ErrorResponseImpl(t2.status, t2.statusText, e3), statusCode: t2.status, headers: t2.headers } : { type: _.data, data: e3, statusCode: t2.status, headers: t2.headers };
    }
    var n2, o2, i2, a2, s2, c2, l2, u2;
    return r2 === _.error ? Ce(t2) ? t2.data instanceof Error ? { type: _.error, error: t2.data, statusCode: null == (i2 = t2.init) ? void 0 : i2.status, headers: null != (a2 = t2.init) && a2.headers ? new Headers(t2.init.headers) : void 0 } : { type: _.error, error: new ErrorResponseImpl((null == (n2 = t2.init) ? void 0 : n2.status) || 500, void 0, t2.data), statusCode: F(t2) ? t2.status : void 0, headers: null != (o2 = t2.init) && o2.headers ? new Headers(t2.init.headers) : void 0 } : { type: _.error, error: t2, statusCode: F(t2) ? t2.status : void 0 } : (function(e3) {
      let t3 = e3;
      return t3 && "object" == typeof t3 && "object" == typeof t3.data && "function" == typeof t3.subscribe && "function" == typeof t3.cancel && "function" == typeof t3.resolveData;
    })(t2) ? { type: _.deferred, deferredData: t2, statusCode: null == (s2 = t2.init) ? void 0 : s2.status, headers: (null == (c2 = t2.init) ? void 0 : c2.headers) && new Headers(t2.init.headers) } : Ce(t2) ? { type: _.data, data: t2.data, statusCode: null == (l2 = t2.init) ? void 0 : l2.status, headers: null != (u2 = t2.init) && u2.headers ? new Headers(t2.init.headers) : void 0 } : { type: _.data, data: t2 };
  }
  function se(e2, t2, r2, n2, o2, i2) {
    let s2 = e2.headers.get("Location");
    if (a(s2, "Redirects returned/thrown from loaders/actions must have a Location header"), !$.test(s2)) {
      let a2 = n2.slice(0, n2.findIndex(((e3) => e3.route.id === r2)) + 1);
      s2 = K(new URL(t2.url), a2, o2, true, s2, i2), e2.headers.set("Location", s2);
    }
    return e2;
  }
  function ce(e2, t2, r2, n2) {
    let o2 = ["about:", "blob:", "chrome:", "chrome-untrusted:", "content:", "data:", "devtools:", "file:", "filesystem:", "javascript:"];
    if ($.test(e2)) {
      let n3 = e2, i2 = n3.startsWith("//") ? new URL(t2.protocol + n3) : new URL(n3);
      if (o2.includes(i2.protocol)) throw new Error("Invalid redirect location");
      let a2 = null != x(i2.pathname, r2);
      if (i2.origin === t2.origin && a2) return O(i2.pathname) + i2.search + i2.hash;
    }
    try {
      let t3 = n2.createURL(e2);
      if (o2.includes(t3.protocol)) throw new Error("Invalid redirect location");
    } catch (e3) {
    }
    return e2;
  }
  function le(e2, t2, r2, n2) {
    let o2 = e2.createURL(be(t2)).toString(), i2 = { signal: r2 };
    if (n2 && Ae(n2.formMethod)) {
      let { formMethod: e3, formEncType: t3 } = n2;
      i2.method = e3.toUpperCase(), "application/json" === t3 ? (i2.headers = new Headers({ "Content-Type": t3 }), i2.body = JSON.stringify(n2.json)) : "text/plain" === t3 ? i2.body = n2.text : "application/x-www-form-urlencoded" === t3 && n2.formData ? i2.body = ue(n2.formData) : i2.body = n2.formData;
    }
    return new Request(o2, i2);
  }
  function ue(e2) {
    let t2 = new URLSearchParams();
    for (let [r2, n2] of e2.entries()) t2.append(r2, "string" == typeof n2 ? n2 : n2.name);
    return t2;
  }
  function _e(e2) {
    let t2 = new FormData();
    for (let [r2, n2] of e2.entries()) t2.append(r2, n2);
    return t2;
  }
  function de(e2, t2, r2, n2, o2) {
    let i2, s2 = {}, c2 = null, l2 = false, u2 = {}, _2 = r2 && Se(r2[1]) ? r2[1].error : void 0;
    return e2.forEach(((r3) => {
      if (!(r3.route.id in t2)) return;
      let d2 = r3.route.id, p2 = t2[d2];
      if (a(!xe(p2), "Cannot handle redirect results in processLoaderData"), Se(p2)) {
        let t3 = p2.error;
        if (void 0 !== _2 && (t3 = _2, _2 = void 0), c2 = c2 || {}, o2) c2[d2] = t3;
        else {
          let r4 = me(e2, d2);
          null == c2[r4.route.id] && (c2[r4.route.id] = t3);
        }
        s2[d2] = void 0, l2 || (l2 = true, i2 = F(p2.error) ? p2.error.status : 500), p2.headers && (u2[d2] = p2.headers);
      } else ke(p2) ? (n2.set(d2, p2.deferredData), s2[d2] = p2.deferredData.data, null == p2.statusCode || 200 === p2.statusCode || l2 || (i2 = p2.statusCode), p2.headers && (u2[d2] = p2.headers)) : (s2[d2] = p2.data, p2.statusCode && 200 !== p2.statusCode && !l2 && (i2 = p2.statusCode), p2.headers && (u2[d2] = p2.headers));
    })), void 0 !== _2 && r2 && (c2 = { [r2[0]]: _2 }, s2[r2[0]] = void 0), { loaderData: s2, errors: c2, statusCode: i2 || 200, loaderHeaders: u2 };
  }
  function pe(e2, t2, r2, o2, i2, s2, c2) {
    let { loaderData: l2, errors: u2 } = de(t2, r2, o2, c2, false);
    return i2.forEach(((t3) => {
      let { key: r3, match: o3, controller: i3 } = t3, c3 = s2[r3];
      if (a(c3, "Did not find corresponding fetcher result"), !i3 || !i3.signal.aborted) if (Se(c3)) {
        let t4 = me(e2.matches, null == o3 ? void 0 : o3.route.id);
        u2 && u2[t4.route.id] || (u2 = n({}, u2, { [t4.route.id]: c3.error })), e2.fetchers.delete(r3);
      } else if (xe(c3)) a(false, "Unhandled fetcher revalidation redirect");
      else if (ke(c3)) a(false, "Unhandled fetcher deferred data");
      else {
        let t4 = je(c3.data);
        e2.fetchers.set(r3, t4);
      }
    })), { loaderData: l2, errors: u2 };
  }
  function fe(e2, t2, r2, o2) {
    let i2 = n({}, t2);
    for (let n2 of r2) {
      let r3 = n2.route.id;
      if (t2.hasOwnProperty(r3) ? void 0 !== t2[r3] && (i2[r3] = t2[r3]) : void 0 !== e2[r3] && n2.route.loader && (i2[r3] = e2[r3]), o2 && o2.hasOwnProperty(r3)) break;
    }
    return i2;
  }
  function he(e2) {
    return e2 ? Se(e2[1]) ? { actionData: {} } : { actionData: { [e2[0]]: e2[1].data } } : {};
  }
  function me(e2, t2) {
    return (t2 ? e2.slice(0, e2.findIndex(((e3) => e3.route.id === t2)) + 1) : [...e2]).reverse().find(((e3) => true === e3.route.hasErrorBoundary)) || e2[0];
  }
  function ye(e2) {
    let t2 = 1 === e2.length ? e2[0] : e2.find(((e3) => e3.index || !e3.path || "/" === e3.path)) || { id: "__shim-error-route__" };
    return { matches: [{ params: {}, pathname: "", pathnameBase: "", route: t2 }], route: t2 };
  }
  function ge(e2, t2) {
    let { pathname: r2, routeId: n2, method: o2, type: i2, message: a2 } = void 0 === t2 ? {} : t2, s2 = "Unknown Server Error", c2 = "Unknown @remix-run/router error";
    return 400 === e2 ? (s2 = "Bad Request", o2 && r2 && n2 ? c2 = "You made a " + o2 + ' request to "' + r2 + '" but did not provide a `loader` for route "' + n2 + '", so there is no way to handle the request.' : "defer-action" === i2 ? c2 = "defer() is not supported in actions" : "invalid-body" === i2 && (c2 = "Unable to encode submission body")) : 403 === e2 ? (s2 = "Forbidden", c2 = 'Route "' + n2 + '" does not match URL "' + r2 + '"') : 404 === e2 ? (s2 = "Not Found", c2 = 'No route matches URL "' + r2 + '"') : 405 === e2 && (s2 = "Method Not Allowed", o2 && r2 && n2 ? c2 = "You made a " + o2.toUpperCase() + ' request to "' + r2 + '" but did not provide an `action` for route "' + n2 + '", so there is no way to handle the request.' : o2 && (c2 = 'Invalid request method "' + o2.toUpperCase() + '"')), new ErrorResponseImpl(e2 || 500, s2, new Error(c2), true);
  }
  function ve(e2) {
    let t2 = Object.entries(e2);
    for (let e3 = t2.length - 1; e3 >= 0; e3--) {
      let [r2, n2] = t2[e3];
      if (xe(n2)) return { key: r2, result: n2 };
    }
  }
  function be(e2) {
    return l(n({}, "string" == typeof e2 ? u(e2) : e2, { hash: "" }));
  }
  function we(e2) {
    return Ee(e2.result) && z.has(e2.result.status);
  }
  function ke(e2) {
    return e2.type === _.deferred;
  }
  function Se(e2) {
    return e2.type === _.error;
  }
  function xe(e2) {
    return (e2 && e2.type) === _.redirect;
  }
  function Ce(e2) {
    return "object" == typeof e2 && null != e2 && "type" in e2 && "data" in e2 && "init" in e2 && "DataWithResponseInit" === e2.type;
  }
  function Ee(e2) {
    return null != e2 && "number" == typeof e2.status && "string" == typeof e2.statusText && "object" == typeof e2.headers && void 0 !== e2.body;
  }
  function Te(e2) {
    return W.has(e2.toLowerCase());
  }
  function Ae(e2) {
    return j.has(e2.toLowerCase());
  }
  async function Re(e2, t2, r2, n2, o2) {
    let i2 = Object.entries(t2);
    for (let a2 = 0; a2 < i2.length; a2++) {
      let [s2, c2] = i2[a2], l2 = e2.find(((e3) => (null == e3 ? void 0 : e3.route.id) === s2));
      if (!l2) continue;
      let u2 = n2.find(((e3) => e3.route.id === l2.route.id)), _2 = null != u2 && !ee(u2, l2) && void 0 !== (o2 && o2[l2.route.id]);
      ke(c2) && _2 && await Pe(c2, r2, false).then(((e3) => {
        e3 && (t2[s2] = e3);
      }));
    }
  }
  async function Oe(e2, t2, r2) {
    for (let n2 = 0; n2 < r2.length; n2++) {
      let { key: o2, routeId: i2, controller: s2 } = r2[n2], c2 = t2[o2];
      e2.find(((e3) => (null == e3 ? void 0 : e3.route.id) === i2)) && (ke(c2) && (a(s2, "Expected an AbortController for revalidating fetcher deferred result"), await Pe(c2, s2.signal, true).then(((e3) => {
        e3 && (t2[o2] = e3);
      }))));
    }
  }
  async function Pe(e2, t2, r2) {
    if (void 0 === r2 && (r2 = false), !await e2.deferredData.resolveData(t2)) {
      if (r2) try {
        return { type: _.data, data: e2.deferredData.unwrappedData };
      } catch (e3) {
        return { type: _.error, error: e3 };
      }
      return { type: _.data, data: e2.deferredData.data };
    }
  }
  function Ie(e2) {
    return new URLSearchParams(e2).getAll("index").some(((e3) => "" === e3));
  }
  function Me(e2, t2) {
    let r2 = "string" == typeof t2 ? u(t2).search : t2.search;
    if (e2[e2.length - 1].route.index && Ie(r2 || "")) return e2[e2.length - 1];
    let n2 = T(e2);
    return n2[n2.length - 1];
  }
  function Ne(e2) {
    let { formMethod: t2, formAction: r2, formEncType: n2, text: o2, formData: i2, json: a2 } = e2;
    if (t2 && r2 && n2) return null != o2 ? { formMethod: t2, formAction: r2, formEncType: n2, formData: void 0, json: void 0, text: o2 } : null != i2 ? { formMethod: t2, formAction: r2, formEncType: n2, formData: i2, json: void 0, text: void 0 } : void 0 !== a2 ? { formMethod: t2, formAction: r2, formEncType: n2, formData: void 0, json: a2, text: void 0 } : void 0;
  }
  function Fe(e2, t2) {
    if (t2) {
      return { state: "loading", location: e2, formMethod: t2.formMethod, formAction: t2.formAction, formEncType: t2.formEncType, formData: t2.formData, json: t2.json, text: t2.text };
    }
    return { state: "loading", location: e2, formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0 };
  }
  function De(e2, t2) {
    if (e2) {
      return { state: "loading", formMethod: e2.formMethod, formAction: e2.formAction, formEncType: e2.formEncType, formData: e2.formData, json: e2.json, text: e2.text, data: t2 };
    }
    return { state: "loading", formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0, data: t2 };
  }
  function je(e2) {
    return { state: "idle", formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0, data: e2 };
  }
  r.d(t, ["HS", 0, P]);
}, 17336(e, t, r) {
  var n = r(75617);
  e.exports = function(e2, t2) {
    return new Promise((function(r2, o) {
      var i, a = t2 || {};
      function s(e3) {
        o(e3 || new Error("Aborted"));
      }
      function c(e3, t3) {
        e3.bail ? s(e3) : i.retry(e3) ? a.onRetry && a.onRetry(e3, t3) : o(i.mainError());
      }
      "randomize" in a || (a.randomize = true), (i = n.operation(a)).attempt((function(t3) {
        var n2;
        try {
          n2 = e2(s, t3);
        } catch (e3) {
          return void c(e3, t3);
        }
        Promise.resolve(n2).then(r2).catch((function(e3) {
          c(e3, t3);
        }));
      }));
    }));
  };
}, 24601(e, t, r) {
  "use strict";
  var n = r(78420), o = r(13838), i = TypeError;
  e.exports = function(e2) {
    if (n(e2)) return e2;
    throw i(o(e2) + " is not a function");
  };
}, 7473(e, t, r) {
  "use strict";
  var n = r(78420), o = String, i = TypeError;
  e.exports = function(e2) {
    if ("object" == typeof e2 || n(e2)) return e2;
    throw i("Can't set " + o(e2) + " as a prototype");
  };
}, 65190(e, t, r) {
  "use strict";
  var n = r(47658), o = TypeError;
  e.exports = function(e2, t2) {
    if (n(t2, e2)) return e2;
    throw o("Incorrect invocation");
  };
}, 73938(e, t, r) {
  "use strict";
  var n = r(65335), o = String, i = TypeError;
  e.exports = function(e2) {
    if (n(e2)) return e2;
    throw i(o(e2) + " is not an object");
  };
}, 58186(e, t, r) {
  "use strict";
  var n = r(5476), o = r(6539), i = r(23493), a = function(e2) {
    return function(t2, r2, a2) {
      var s, c = n(t2), l = i(c), u = o(a2, l);
      if (e2 && r2 != r2) {
        for (; l > u; ) if ((s = c[u++]) != s) return true;
      } else for (; l > u; u++) if ((e2 || u in c) && c[u] === r2) return e2 || u || 0;
      return !e2 && -1;
    };
  };
  e.exports = { ...void a(true), q: a(false) };
}, 18569(e, t, r) {
  "use strict";
  var n = r(30281), o = n({}.toString), i = n("".slice);
  e.exports = function(e2) {
    return i(o(e2), 8, -1);
  };
}, 83062(e, t, r) {
  "use strict";
  var n = r(43129), o = r(78420), i = r(18569), a = r(31602)("toStringTag"), s = Object, c = "Arguments" === i(/* @__PURE__ */ (function() {
    return arguments;
  })());
  e.exports = n ? i : function(e2) {
    var t2, r2, n2;
    return void 0 === e2 ? "Undefined" : null === e2 ? "Null" : "string" == typeof (r2 = (function(e3, t3) {
      try {
        return e3[t3];
      } catch (e4) {
      }
    })(t2 = s(e2), a)) ? r2 : c ? i(t2) : "Object" === (n2 = i(t2)) && o(t2.callee) ? "Arguments" : n2;
  };
}, 84361(e, t, r) {
  "use strict";
  var n = r(36490), o = r(15816), i = r(97632), a = r(43610);
  e.exports = function(e2, t2, r2) {
    for (var s = o(t2), c = a.f, l = i.f, u = 0; u < s.length; u++) {
      var _ = s[u];
      n(e2, _) || r2 && n(r2, _) || c(e2, _, l(t2, _));
    }
  };
}, 97712(e, t, r) {
  "use strict";
  var n = r(65077), o = r(43610), i = r(66843);
  e.exports = n ? function(e2, t2, r2) {
    return o.f(e2, t2, i(1, r2));
  } : function(e2, t2, r2) {
    return e2[t2] = r2, e2;
  };
}, 66843(e) {
  "use strict";
  e.exports = function(e2, t) {
    return { enumerable: !(1 & e2), configurable: !(2 & e2), writable: !(4 & e2), value: t };
  };
}, 7485(e, t, r) {
  "use strict";
  var n = r(78420), o = r(43610), i = r(48218), a = r(59430);
  e.exports = function(e2, t2, r2, s) {
    s || (s = {});
    var c = s.enumerable, l = void 0 !== s.name ? s.name : t2;
    if (n(r2) && i(r2, l, s), s.global) c ? e2[t2] = r2 : a(t2, r2);
    else {
      try {
        s.unsafe ? e2[t2] && (c = true) : delete e2[t2];
      } catch (e3) {
      }
      c ? e2[t2] = r2 : o.f(e2, t2, { value: r2, enumerable: false, configurable: !s.nonConfigurable, writable: !s.nonWritable });
    }
    return e2;
  };
}, 59430(e, t, r) {
  "use strict";
  var n = r(30200), o = Object.defineProperty;
  e.exports = function(e2, t2) {
    try {
      o(n, e2, { value: t2, configurable: true, writable: true });
    } catch (r2) {
      n[e2] = t2;
    }
    return t2;
  };
}, 65077(e, t, r) {
  "use strict";
  var n = r(92074);
  e.exports = !n((function() {
    return 7 !== Object.defineProperty({}, 1, { get: function() {
      return 7;
    } })[1];
  }));
}, 96568(e) {
  "use strict";
  var t = "object" == typeof document && document.all, r = void 0 === t && void 0 !== t;
  e.exports = { all: t, IS_HTMLDDA: r };
}, 23262(e, t, r) {
  "use strict";
  var n = r(30200), o = r(65335), i = n.document, a = o(i) && o(i.createElement);
  e.exports = function(e2) {
    return a ? i.createElement(e2) : {};
  };
}, 26567(e) {
  "use strict";
  e.exports = { IndexSizeError: { s: "INDEX_SIZE_ERR", c: 1, m: 1 }, DOMStringSizeError: { s: "DOMSTRING_SIZE_ERR", c: 2, m: 0 }, HierarchyRequestError: { s: "HIERARCHY_REQUEST_ERR", c: 3, m: 1 }, WrongDocumentError: { s: "WRONG_DOCUMENT_ERR", c: 4, m: 1 }, InvalidCharacterError: { s: "INVALID_CHARACTER_ERR", c: 5, m: 1 }, NoDataAllowedError: { s: "NO_DATA_ALLOWED_ERR", c: 6, m: 0 }, NoModificationAllowedError: { s: "NO_MODIFICATION_ALLOWED_ERR", c: 7, m: 1 }, NotFoundError: { s: "NOT_FOUND_ERR", c: 8, m: 1 }, NotSupportedError: { s: "NOT_SUPPORTED_ERR", c: 9, m: 1 }, InUseAttributeError: { s: "INUSE_ATTRIBUTE_ERR", c: 10, m: 1 }, InvalidStateError: { s: "INVALID_STATE_ERR", c: 11, m: 1 }, SyntaxError: { s: "SYNTAX_ERR", c: 12, m: 1 }, InvalidModificationError: { s: "INVALID_MODIFICATION_ERR", c: 13, m: 1 }, NamespaceError: { s: "NAMESPACE_ERR", c: 14, m: 1 }, InvalidAccessError: { s: "INVALID_ACCESS_ERR", c: 15, m: 1 }, ValidationError: { s: "VALIDATION_ERR", c: 16, m: 0 }, TypeMismatchError: { s: "TYPE_MISMATCH_ERR", c: 17, m: 1 }, SecurityError: { s: "SECURITY_ERR", c: 18, m: 1 }, NetworkError: { s: "NETWORK_ERR", c: 19, m: 1 }, AbortError: { s: "ABORT_ERR", c: 20, m: 1 }, URLMismatchError: { s: "URL_MISMATCH_ERR", c: 21, m: 1 }, QuotaExceededError: { s: "QUOTA_EXCEEDED_ERR", c: 22, m: 1 }, TimeoutError: { s: "TIMEOUT_ERR", c: 23, m: 1 }, InvalidNodeTypeError: { s: "INVALID_NODE_TYPE_ERR", c: 24, m: 1 }, DataCloneError: { s: "DATA_CLONE_ERR", c: 25, m: 1 } };
}, 47061(e) {
  "use strict";
  e.exports = "undefined" != typeof navigator && String(navigator.userAgent) || "";
}, 6845(e, t, r) {
  "use strict";
  var n, o, i = r(30200), a = r(47061), s = i.process, c = i.Deno, l = s && s.versions || c && c.version, u = l && l.v8;
  u && (o = (n = u.split("."))[0] > 0 && n[0] < 4 ? 1 : +(n[0] + n[1])), !o && a && (!(n = a.match(/Edge\/(\d+)/)) || n[1] >= 74) && (n = a.match(/Chrome\/(\d+)/)) && (o = +n[1]), e.exports = o;
}, 30290(e) {
  "use strict";
  e.exports = ["constructor", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "toLocaleString", "toString", "valueOf"];
}, 46452(e, t, r) {
  "use strict";
  var n = r(30281), o = Error, i = n("".replace), a = String(o("zxcasd").stack), s = /\n\s*at [^:]*:[^\n]*/, c = s.test(a);
  e.exports = function(e2, t2) {
    if (c && "string" == typeof e2 && !o.prepareStackTrace) for (; t2--; ) e2 = i(e2, s, "");
    return e2;
  };
}, 51605(e, t, r) {
  "use strict";
  var n = r(30200), o = r(97632).f, i = r(97712), a = r(7485), s = r(59430), c = r(84361), l = r(84977);
  e.exports = function(e2, t2) {
    var r2, u, _, d, p, f = e2.target, h = e2.global, m = e2.stat;
    if (r2 = h ? n : m ? n[f] || s(f, {}) : (n[f] || {}).prototype) for (u in t2) {
      if (d = t2[u], _ = e2.dontCallGetSet ? (p = o(r2, u)) && p.value : r2[u], !l(h ? u : f + (m ? "." : "#") + u, e2.forced) && void 0 !== _) {
        if (typeof d == typeof _) continue;
        c(d, _);
      }
      (e2.sham || _ && _.sham) && i(d, "sham", true), a(r2, u, d, e2);
    }
  };
}, 92074(e) {
  "use strict";
  e.exports = function(e2) {
    try {
      return !!e2();
    } catch (e3) {
      return true;
    }
  };
}, 38823(e, t, r) {
  "use strict";
  var n = r(92074);
  e.exports = !n((function() {
    var e2 = function() {
    }.bind();
    return "function" != typeof e2 || e2.hasOwnProperty("prototype");
  }));
}, 72368(e, t, r) {
  "use strict";
  var n = r(38823), o = Function.prototype.call;
  e.exports = n ? o.bind(o) : function() {
    return o.apply(o, arguments);
  };
}, 12071(e, t, r) {
  "use strict";
  var n = r(65077), o = r(36490), i = Function.prototype, a = n && Object.getOwnPropertyDescriptor, s = o(i, "name"), c = s && (!n || n && a(i, "name").configurable);
  e.exports = { i2: c };
}, 11385(e, t, r) {
  "use strict";
  var n = r(30281), o = r(24601);
  e.exports = function(e2, t2, r2) {
    try {
      return n(o(Object.getOwnPropertyDescriptor(e2, t2)[r2]));
    } catch (e3) {
    }
  };
}, 30281(e, t, r) {
  "use strict";
  var n = r(38823), o = Function.prototype, i = o.call, a = n && o.bind.bind(i, i);
  e.exports = n ? a : function(e2) {
    return function() {
      return i.apply(e2, arguments);
    };
  };
}, 56492(e, t, r) {
  "use strict";
  var n = r(30200), o = r(78420);
  e.exports = function(e2, t2) {
    return arguments.length < 2 ? (r2 = n[e2], o(r2) ? r2 : void 0) : n[e2] && n[e2][t2];
    var r2;
  };
}, 46457(e, t, r) {
  "use strict";
  var n = r(24601), o = r(88406);
  e.exports = function(e2, t2) {
    var r2 = e2[t2];
    return o(r2) ? void 0 : n(r2);
  };
}, 30200(e) {
  "use strict";
  var t = function(e2) {
    return e2 && e2.Math === Math && e2;
  };
  e.exports = t("object" == typeof globalThis && globalThis) || t("object" == typeof window && window) || t("object" == typeof self && self) || t("object" == typeof globalThis && globalThis) || /* @__PURE__ */ (function() {
    return this;
  })() || this || Function("return this")();
}, 36490(e, t, r) {
  "use strict";
  var n = r(30281), o = r(92612), i = n({}.hasOwnProperty);
  e.exports = Object.hasOwn || function(e2, t2) {
    return i(o(e2), t2);
  };
}, 67708(e) {
  "use strict";
  e.exports = {};
}, 87694(e, t, r) {
  "use strict";
  var n = r(65077), o = r(92074), i = r(23262);
  e.exports = !n && !o((function() {
    return 7 !== Object.defineProperty(i("div"), "a", { get: function() {
      return 7;
    } }).a;
  }));
}, 48664(e, t, r) {
  "use strict";
  var n = r(30281), o = r(92074), i = r(18569), a = Object, s = n("".split);
  e.exports = o((function() {
    return !a("z").propertyIsEnumerable(0);
  })) ? function(e2) {
    return "String" === i(e2) ? s(e2, "") : a(e2);
  } : a;
}, 93054(e, t, r) {
  "use strict";
  var n = r(78420), o = r(65335), i = r(39686);
  e.exports = function(e2, t2, r2) {
    var a, s;
    return i && n(a = t2.constructor) && a !== r2 && o(s = a.prototype) && s !== r2.prototype && i(e2, s), e2;
  };
}, 69965(e, t, r) {
  "use strict";
  var n = r(30281), o = r(78420), i = r(49310), a = n(Function.toString);
  o(i.inspectSource) || (i.inspectSource = function(e2) {
    return a(e2);
  }), e.exports = i.inspectSource;
}, 99206(e, t, r) {
  "use strict";
  var n, o, i, a = r(8369), s = r(30200), c = r(65335), l = r(97712), u = r(36490), _ = r(49310), d = r(25904), p = r(67708), f = "Object already initialized", h = s.TypeError, m = s.WeakMap;
  if (a || _.state) {
    var y = _.state || (_.state = new m());
    y.get = y.get, y.has = y.has, y.set = y.set, n = function(e2, t2) {
      if (y.has(e2)) throw h(f);
      return t2.facade = e2, y.set(e2, t2), t2;
    }, o = function(e2) {
      return y.get(e2) || {};
    }, i = function(e2) {
      return y.has(e2);
    };
  } else {
    var g = d("state");
    p[g] = true, n = function(e2, t2) {
      if (u(e2, g)) throw h(f);
      return t2.facade = e2, l(e2, g, t2), t2;
    }, o = function(e2) {
      return u(e2, g) ? e2[g] : {};
    }, i = function(e2) {
      return u(e2, g);
    };
  }
  e.exports = { set: n, get: o, has: i, enforce: function(e2) {
    return i(e2) ? o(e2) : n(e2, {});
  }, getterFor: function(e2) {
    return function(t2) {
      var r2;
      if (!c(t2) || (r2 = o(t2)).type !== e2) throw h("Incompatible receiver, " + e2 + " required");
      return r2;
    };
  } };
}, 78420(e, t, r) {
  "use strict";
  var n = r(96568), o = n.all;
  e.exports = n.IS_HTMLDDA ? function(e2) {
    return "function" == typeof e2 || e2 === o;
  } : function(e2) {
    return "function" == typeof e2;
  };
}, 84977(e, t, r) {
  "use strict";
  var n = r(92074), o = r(78420), i = /#|\.prototype\./, a = function(e2, t2) {
    var r2 = c[s(e2)];
    return r2 === u || r2 !== l && (o(t2) ? n(t2) : !!t2);
  }, s = a.normalize = function(e2) {
    return String(e2).replace(i, ".").toLowerCase();
  }, c = a.data = {}, l = a.NATIVE = "N", u = a.POLYFILL = "P";
  e.exports = a;
}, 88406(e) {
  "use strict";
  e.exports = function(e2) {
    return null == e2;
  };
}, 65335(e, t, r) {
  "use strict";
  var n = r(78420), o = r(96568), i = o.all;
  e.exports = o.IS_HTMLDDA ? function(e2) {
    return "object" == typeof e2 ? null !== e2 : n(e2) || e2 === i;
  } : function(e2) {
    return "object" == typeof e2 ? null !== e2 : n(e2);
  };
}, 6926(e) {
  "use strict";
  e.exports = false;
}, 32328(e, t, r) {
  "use strict";
  var n = r(56492), o = r(78420), i = r(47658), a = r(5225), s = Object;
  e.exports = a ? function(e2) {
    return "symbol" == typeof e2;
  } : function(e2) {
    var t2 = n("Symbol");
    return o(t2) && i(t2.prototype, s(e2));
  };
}, 23493(e, t, r) {
  "use strict";
  var n = r(33747);
  e.exports = function(e2) {
    return n(e2.length);
  };
}, 48218(e, t, r) {
  "use strict";
  var n = r(30281), o = r(92074), i = r(78420), a = r(36490), s = r(65077), c = r(12071).i2, l = r(69965), u = r(99206), _ = u.enforce, d = u.get, p = String, f = Object.defineProperty, h = n("".slice), m = n("".replace), y = n([].join), g = s && !o((function() {
    return 8 !== f((function() {
    }), "length", { value: 8 }).length;
  })), v = String(String).split("String"), b = e.exports = function(e2, t2, r2) {
    "Symbol(" === h(p(t2), 0, 7) && (t2 = "[" + m(p(t2), /^Symbol\(([^)]*)\)/, "$1") + "]"), r2 && r2.getter && (t2 = "get " + t2), r2 && r2.setter && (t2 = "set " + t2), (!a(e2, "name") || c && e2.name !== t2) && (s ? f(e2, "name", { value: t2, configurable: true }) : e2.name = t2), g && r2 && a(r2, "arity") && e2.length !== r2.arity && f(e2, "length", { value: r2.arity });
    try {
      r2 && a(r2, "constructor") && r2.constructor ? s && f(e2, "prototype", { writable: false }) : e2.prototype && (e2.prototype = void 0);
    } catch (e3) {
    }
    var n2 = _(e2);
    return a(n2, "source") || (n2.source = y(v, "string" == typeof t2 ? t2 : "")), e2;
  };
  Function.prototype.toString = b((function() {
    return i(this) && d(this).source || l(this);
  }), "toString");
}, 19830(e) {
  "use strict";
  var t = Math.ceil, r = Math.floor;
  e.exports = Math.trunc || function(e2) {
    var n = +e2;
    return (n > 0 ? r : t)(n);
  };
}, 20610(e, t, r) {
  "use strict";
  var n = r(95362);
  e.exports = function(e2, t2) {
    return void 0 === e2 ? arguments.length < 2 ? "" : t2 : n(e2);
  };
}, 43610(e, t, r) {
  "use strict";
  var n = r(65077), o = r(87694), i = r(94491), a = r(73938), s = r(86032), c = TypeError, l = Object.defineProperty, u = Object.getOwnPropertyDescriptor, _ = "enumerable", d = "configurable", p = "writable";
  t.f = n ? i ? function(e2, t2, r2) {
    if (a(e2), t2 = s(t2), a(r2), "function" == typeof e2 && "prototype" === t2 && "value" in r2 && p in r2 && !r2[p]) {
      var n2 = u(e2, t2);
      n2 && n2[p] && (e2[t2] = r2.value, r2 = { configurable: d in r2 ? r2[d] : n2[d], enumerable: _ in r2 ? r2[_] : n2[_], writable: false });
    }
    return l(e2, t2, r2);
  } : l : function(e2, t2, r2) {
    if (a(e2), t2 = s(t2), a(r2), o) try {
      return l(e2, t2, r2);
    } catch (e3) {
    }
    if ("get" in r2 || "set" in r2) throw c("Accessors not supported");
    return "value" in r2 && (e2[t2] = r2.value), e2;
  };
}, 97632(e, t, r) {
  "use strict";
  var n = r(65077), o = r(72368), i = r(9304), a = r(66843), s = r(5476), c = r(86032), l = r(36490), u = r(87694), _ = Object.getOwnPropertyDescriptor;
  t.f = n ? _ : function(e2, t2) {
    if (e2 = s(e2), t2 = c(t2), u) try {
      return _(e2, t2);
    } catch (e3) {
    }
    if (l(e2, t2)) return a(!o(i.f, e2, t2), e2[t2]);
  };
}, 64789(e, t, r) {
  "use strict";
  var n = r(16347), o = r(30290).concat("length", "prototype");
  t.f = Object.getOwnPropertyNames || function(e2) {
    return n(e2, o);
  };
}, 18916(e, t) {
  "use strict";
  t.f = Object.getOwnPropertySymbols;
}, 47658(e, t, r) {
  "use strict";
  var n = r(30281);
  e.exports = n({}.isPrototypeOf);
}, 16347(e, t, r) {
  "use strict";
  var n = r(30281), o = r(36490), i = r(5476), a = r(58186).q, s = r(67708), c = n([].push);
  e.exports = function(e2, t2) {
    var r2, n2 = i(e2), l = 0, u = [];
    for (r2 in n2) !o(s, r2) && o(n2, r2) && c(u, r2);
    for (; t2.length > l; ) o(n2, r2 = t2[l++]) && (~a(u, r2) || c(u, r2));
    return u;
  };
}, 9304(e, t) {
  "use strict";
  var r = {}.propertyIsEnumerable, n = Object.getOwnPropertyDescriptor, o = n && !r.call({ 1: 2 }, 1);
  t.f = o ? function(e2) {
    var t2 = n(this, e2);
    return !!t2 && t2.enumerable;
  } : r;
}, 39686(e, t, r) {
  "use strict";
  var n = r(11385), o = r(73938), i = r(7473);
  e.exports = Object.setPrototypeOf || ("__proto__" in {} ? (function() {
    var e2, t2 = false, r2 = {};
    try {
      (e2 = n(Object.prototype, "__proto__", "set"))(r2, []), t2 = r2 instanceof Array;
    } catch (e3) {
    }
    return function(r3, n2) {
      return o(r3), i(n2), t2 ? e2(r3, n2) : r3.__proto__ = n2, r3;
    };
  })() : void 0);
}, 69751(e, t, r) {
  "use strict";
  var n = r(72368), o = r(78420), i = r(65335), a = TypeError;
  e.exports = function(e2, t2) {
    var r2, s;
    if ("string" === t2 && o(r2 = e2.toString) && !i(s = n(r2, e2))) return s;
    if (o(r2 = e2.valueOf) && !i(s = n(r2, e2))) return s;
    if ("string" !== t2 && o(r2 = e2.toString) && !i(s = n(r2, e2))) return s;
    throw a("Can't convert object to primitive value");
  };
}, 15816(e, t, r) {
  "use strict";
  var n = r(56492), o = r(30281), i = r(64789), a = r(18916), s = r(73938), c = o([].concat);
  e.exports = n("Reflect", "ownKeys") || function(e2) {
    var t2 = i.f(s(e2)), r2 = a.f;
    return r2 ? c(t2, r2(e2)) : t2;
  };
}, 71229(e, t, r) {
  "use strict";
  var n = r(88406), o = TypeError;
  e.exports = function(e2) {
    if (n(e2)) throw o("Can't call method on " + e2);
    return e2;
  };
}, 25904(e, t, r) {
  "use strict";
  var n = r(50002), o = r(50665), i = n("keys");
  e.exports = function(e2) {
    return i[e2] || (i[e2] = o(e2));
  };
}, 49310(e, t, r) {
  "use strict";
  var n = r(30200), o = r(59430), i = "__core-js_shared__", a = n[i] || o(i, {});
  e.exports = a;
}, 50002(e, t, r) {
  "use strict";
  var n = r(6926), o = r(49310);
  (e.exports = function(e2, t2) {
    return o[e2] || (o[e2] = void 0 !== t2 ? t2 : {});
  })("versions", []).push({ version: "3.32.1", mode: n ? "pure" : "global", copyright: "\xA9 2014-2023 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.32.1/LICENSE", source: "https://github.com/zloirock/core-js" });
}, 82072(e, t, r) {
  "use strict";
  var n = r(6845), o = r(92074), i = r(30200).String;
  e.exports = !!Object.getOwnPropertySymbols && !o((function() {
    var e2 = /* @__PURE__ */ Symbol("symbol detection");
    return !i(e2) || !(Object(e2) instanceof Symbol) || !Symbol.sham && n && n < 41;
  }));
}, 6539(e, t, r) {
  "use strict";
  var n = r(79328), o = Math.max, i = Math.min;
  e.exports = function(e2, t2) {
    var r2 = n(e2);
    return r2 < 0 ? o(r2 + t2, 0) : i(r2, t2);
  };
}, 5476(e, t, r) {
  "use strict";
  var n = r(48664), o = r(71229);
  e.exports = function(e2) {
    return n(o(e2));
  };
}, 79328(e, t, r) {
  "use strict";
  var n = r(19830);
  e.exports = function(e2) {
    var t2 = +e2;
    return t2 != t2 || 0 === t2 ? 0 : n(t2);
  };
}, 33747(e, t, r) {
  "use strict";
  var n = r(79328), o = Math.min;
  e.exports = function(e2) {
    return e2 > 0 ? o(n(e2), 9007199254740991) : 0;
  };
}, 92612(e, t, r) {
  "use strict";
  var n = r(71229), o = Object;
  e.exports = function(e2) {
    return o(n(e2));
  };
}, 50874(e, t, r) {
  "use strict";
  var n = r(72368), o = r(65335), i = r(32328), a = r(46457), s = r(69751), c = r(31602), l = TypeError, u = c("toPrimitive");
  e.exports = function(e2, t2) {
    if (!o(e2) || i(e2)) return e2;
    var r2, c2 = a(e2, u);
    if (c2) {
      if (void 0 === t2 && (t2 = "default"), r2 = n(c2, e2, t2), !o(r2) || i(r2)) return r2;
      throw l("Can't convert object to primitive value");
    }
    return void 0 === t2 && (t2 = "number"), s(e2, t2);
  };
}, 86032(e, t, r) {
  "use strict";
  var n = r(50874), o = r(32328);
  e.exports = function(e2) {
    var t2 = n(e2, "string");
    return o(t2) ? t2 : t2 + "";
  };
}, 43129(e, t, r) {
  "use strict";
  var n = {};
  n[r(31602)("toStringTag")] = "z", e.exports = "[object z]" === String(n);
}, 95362(e, t, r) {
  "use strict";
  var n = r(83062), o = String;
  e.exports = function(e2) {
    if ("Symbol" === n(e2)) throw TypeError("Cannot convert a Symbol value to a string");
    return o(e2);
  };
}, 13838(e) {
  "use strict";
  var t = String;
  e.exports = function(e2) {
    try {
      return t(e2);
    } catch (e3) {
      return "Object";
    }
  };
}, 50665(e, t, r) {
  "use strict";
  var n = r(30281), o = 0, i = Math.random(), a = n(1 .toString);
  e.exports = function(e2) {
    return "Symbol(" + (void 0 === e2 ? "" : e2) + ")_" + a(++o + i, 36);
  };
}, 5225(e, t, r) {
  "use strict";
  var n = r(82072);
  e.exports = n && !Symbol.sham && "symbol" == typeof Symbol.iterator;
}, 94491(e, t, r) {
  "use strict";
  var n = r(65077), o = r(92074);
  e.exports = n && o((function() {
    return 42 !== Object.defineProperty((function() {
    }), "prototype", { value: 42, writable: false }).prototype;
  }));
}, 8369(e, t, r) {
  "use strict";
  var n = r(30200), o = r(78420), i = n.WeakMap;
  e.exports = o(i) && /native code/.test(String(i));
}, 31602(e, t, r) {
  "use strict";
  var n = r(30200), o = r(50002), i = r(36490), a = r(50665), s = r(82072), c = r(5225), l = n.Symbol, u = o("wks"), _ = c ? l.for || l : l && l.withoutSetter || a;
  e.exports = function(e2) {
    return i(u, e2) || (u[e2] = s && i(l, e2) ? l[e2] : _("Symbol." + e2)), u[e2];
  };
}, 99078(e, t, r) {
  "use strict";
  var n = r(51605), o = r(30200), i = r(56492), a = r(66843), s = r(43610).f, c = r(36490), l = r(65190), u = r(93054), _ = r(20610), d = r(26567), p = r(46452), f = r(65077), h = r(6926), m = "DOMException", y = i("Error"), g = i(m), v = function() {
    l(this, b);
    var e2 = arguments.length, t2 = _(e2 < 1 ? void 0 : arguments[0]), r2 = _(e2 < 2 ? void 0 : arguments[1], "Error"), n2 = new g(t2, r2), o2 = y(t2);
    return o2.name = m, s(n2, "stack", a(1, p(o2.stack, 1))), u(n2, this, v), n2;
  }, b = v.prototype = g.prototype, w = "stack" in y(m), k = "stack" in new g(1, 2), S = g && f && Object.getOwnPropertyDescriptor(o, m), x = !(!S || S.writable && S.configurable), C = w && !x && !k;
  n({ global: true, constructor: true, forced: h || C }, { DOMException: C ? v : g });
  var E = i(m), T = E.prototype;
  if (T.constructor !== E) {
    for (var A in h || s(T, "constructor", a(1, E)), d) if (c(d, A)) {
      var R = d[A], O = R.s;
      c(E, O) || s(E, O, a(6, R.c));
    }
  }
}, 28e3(e) {
  var t = 1e3, r = 60 * t, n = 60 * r, o = 24 * n, i = 7 * o, a = 365.25 * o;
  function s(e2, t2, r2, n2) {
    var o2 = t2 >= 1.5 * r2;
    return Math.round(e2 / r2) + " " + n2 + (o2 ? "s" : "");
  }
  e.exports = function(e2, c) {
    c = c || {};
    var l = typeof e2;
    if ("string" === l && e2.length > 0) return (function(e3) {
      if ((e3 = String(e3)).length > 100) return;
      var s2 = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(e3);
      if (!s2) return;
      var c2 = parseFloat(s2[1]);
      switch ((s2[2] || "ms").toLowerCase()) {
        case "years":
        case "year":
        case "yrs":
        case "yr":
        case "y":
          return c2 * a;
        case "weeks":
        case "week":
        case "w":
          return c2 * i;
        case "days":
        case "day":
        case "d":
          return c2 * o;
        case "hours":
        case "hour":
        case "hrs":
        case "hr":
        case "h":
          return c2 * n;
        case "minutes":
        case "minute":
        case "mins":
        case "min":
        case "m":
          return c2 * r;
        case "seconds":
        case "second":
        case "secs":
        case "sec":
        case "s":
          return c2 * t;
        case "milliseconds":
        case "millisecond":
        case "msecs":
        case "msec":
        case "ms":
          return c2;
        default:
          return;
      }
    })(e2);
    if ("number" === l && isFinite(e2)) return c.long ? (function(e3) {
      var i2 = Math.abs(e3);
      if (i2 >= o) return s(e3, i2, o, "day");
      if (i2 >= n) return s(e3, i2, n, "hour");
      if (i2 >= r) return s(e3, i2, r, "minute");
      if (i2 >= t) return s(e3, i2, t, "second");
      return e3 + " ms";
    })(e2) : (function(e3) {
      var i2 = Math.abs(e3);
      if (i2 >= o) return Math.round(e3 / o) + "d";
      if (i2 >= n) return Math.round(e3 / n) + "h";
      if (i2 >= r) return Math.round(e3 / r) + "m";
      if (i2 >= t) return Math.round(e3 / t) + "s";
      return e3 + "ms";
    })(e2);
    throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(e2));
  };
}, 17833(e, t, r) {
  t.formatArgs = function(t2) {
    if (t2[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + t2[0] + (this.useColors ? "%c " : " ") + "+" + e.exports.humanize(this.diff), !this.useColors) return;
    const r2 = "color: " + this.color;
    t2.splice(1, 0, r2, "color: inherit");
    let n2 = 0, o = 0;
    t2[0].replace(/%[a-zA-Z%]/g, ((e2) => {
      "%%" !== e2 && (n2++, "%c" === e2 && (o = n2));
    })), t2.splice(o, 0, r2);
  }, t.save = function(e2) {
    try {
      e2 ? t.storage.setItem("debug", e2) : t.storage.removeItem("debug");
    } catch (e3) {
    }
  }, t.load = function() {
    let e2;
    try {
      e2 = t.storage.getItem("debug");
    } catch (e3) {
    }
    !e2 && "undefined" != typeof process && "env" in process && (e2 = process.env.DEBUG);
    return e2;
  }, t.useColors = function() {
    if ("undefined" != typeof window && window.process && ("renderer" === window.process.type || window.process.__nwjs)) return true;
    if ("undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) return false;
    return "undefined" != typeof document && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || "undefined" != typeof window && window.console && (window.console.firebug || window.console.exception && window.console.table) || "undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || "undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
  }, t.storage = (function() {
    try {
      return localStorage;
    } catch (e2) {
    }
  })(), t.destroy = /* @__PURE__ */ (() => {
    let e2 = false;
    return () => {
      e2 || (e2 = true, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."));
    };
  })(), t.colors = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"], t.log = console.debug || console.log || (() => {
  }), e.exports = r(40736)(t);
  const { formatters: n } = e.exports;
  n.j = function(e2) {
    try {
      return JSON.stringify(e2);
    } catch (e3) {
      return "[UnexpectedJSONParseError]: " + e3.message;
    }
  };
}, 40736(e, t, r) {
  e.exports = function(e2) {
    function t2(e3) {
      let r2, o2, i, a = null;
      function s(...e4) {
        if (!s.enabled) return;
        const n2 = s, o3 = Number(/* @__PURE__ */ new Date()), i2 = o3 - (r2 || o3);
        n2.diff = i2, n2.prev = r2, n2.curr = o3, r2 = o3, e4[0] = t2.coerce(e4[0]), "string" != typeof e4[0] && e4.unshift("%O");
        let a2 = 0;
        e4[0] = e4[0].replace(/%([a-zA-Z%])/g, ((r3, o4) => {
          if ("%%" === r3) return "%";
          a2++;
          const i3 = t2.formatters[o4];
          if ("function" == typeof i3) {
            const t3 = e4[a2];
            r3 = i3.call(n2, t3), e4.splice(a2, 1), a2--;
          }
          return r3;
        })), t2.formatArgs.call(n2, e4);
        (n2.log || t2.log).apply(n2, e4);
      }
      return s.namespace = e3, s.useColors = t2.useColors(), s.color = t2.selectColor(e3), s.extend = n, s.destroy = t2.destroy, Object.defineProperty(s, "enabled", { enumerable: true, configurable: false, get: () => null !== a ? a : (o2 !== t2.namespaces && (o2 = t2.namespaces, i = t2.enabled(e3)), i), set: (e4) => {
        a = e4;
      } }), "function" == typeof t2.init && t2.init(s), s;
    }
    function n(e3, r2) {
      const n2 = t2(this.namespace + (void 0 === r2 ? ":" : r2) + e3);
      return n2.log = this.log, n2;
    }
    function o(e3) {
      return e3.toString().substring(2, e3.toString().length - 2).replace(/\.\*\?$/, "*");
    }
    return t2.debug = t2, t2.default = t2, t2.coerce = function(e3) {
      if (e3 instanceof Error) return e3.stack || e3.message;
      return e3;
    }, t2.disable = function() {
      const e3 = [...t2.names.map(o), ...t2.skips.map(o).map(((e4) => "-" + e4))].join(",");
      return t2.enable(""), e3;
    }, t2.enable = function(e3) {
      let r2;
      t2.save(e3), t2.namespaces = e3, t2.names = [], t2.skips = [];
      const n2 = ("string" == typeof e3 ? e3 : "").split(/[\s,]+/), o2 = n2.length;
      for (r2 = 0; r2 < o2; r2++) n2[r2] && ("-" === (e3 = n2[r2].replace(/\*/g, ".*?"))[0] ? t2.skips.push(new RegExp("^" + e3.slice(1) + "$")) : t2.names.push(new RegExp("^" + e3 + "$")));
    }, t2.enabled = function(e3) {
      if ("*" === e3[e3.length - 1]) return true;
      let r2, n2;
      for (r2 = 0, n2 = t2.skips.length; r2 < n2; r2++) if (t2.skips[r2].test(e3)) return false;
      for (r2 = 0, n2 = t2.names.length; r2 < n2; r2++) if (t2.names[r2].test(e3)) return true;
      return false;
    }, t2.humanize = r(28e3), t2.destroy = function() {
      console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    }, Object.keys(e2).forEach(((r2) => {
      t2[r2] = e2[r2];
    })), t2.names = [], t2.skips = [], t2.formatters = {}, t2.selectColor = function(e3) {
      let r2 = 0;
      for (let t3 = 0; t3 < e3.length; t3++) r2 = (r2 << 5) - r2 + e3.charCodeAt(t3), r2 |= 0;
      return t2.colors[Math.abs(r2) % t2.colors.length];
    }, t2.enable(t2.load()), t2;
  };
}, 29698(e, t) {
  "use strict";
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), n = /* @__PURE__ */ Symbol.for("react.fragment");
  function o(e2, t2, n2) {
    var o2 = null;
    if (void 0 !== n2 && (o2 = "" + n2), void 0 !== t2.key && (o2 = "" + t2.key), "key" in t2) for (var i in n2 = {}, t2) "key" !== i && (n2[i] = t2[i]);
    else n2 = t2;
    return t2 = n2.ref, { $$typeof: r, type: e2, key: o2, ref: void 0 !== t2 ? t2 : null, props: n2 };
  }
  t.Fragment = n, t.jsx = o, t.jsxs = o;
}, 29869(e, t) {
  "use strict";
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), n = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), i = /* @__PURE__ */ Symbol.for("react.strict_mode"), a = /* @__PURE__ */ Symbol.for("react.profiler"), s = /* @__PURE__ */ Symbol.for("react.consumer"), c = /* @__PURE__ */ Symbol.for("react.context"), l = /* @__PURE__ */ Symbol.for("react.forward_ref"), u = /* @__PURE__ */ Symbol.for("react.suspense"), _ = /* @__PURE__ */ Symbol.for("react.memo"), d = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), f = Symbol.iterator;
  var h = { isMounted: function() {
    return false;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, m = Object.assign, y = {};
  function g(e2, t2, r2) {
    this.props = e2, this.context = t2, this.refs = y, this.updater = r2 || h;
  }
  function v() {
  }
  function b(e2, t2, r2) {
    this.props = e2, this.context = t2, this.refs = y, this.updater = r2 || h;
  }
  g.prototype.isReactComponent = {}, g.prototype.setState = function(e2, t2) {
    if ("object" != typeof e2 && "function" != typeof e2 && null != e2) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e2, t2, "setState");
  }, g.prototype.forceUpdate = function(e2) {
    this.updater.enqueueForceUpdate(this, e2, "forceUpdate");
  }, v.prototype = g.prototype;
  var w = b.prototype = new v();
  w.constructor = b, m(w, g.prototype), w.isPureReactComponent = true;
  var k = Array.isArray;
  function S() {
  }
  var x = { H: null, A: null, T: null, S: null }, C = Object.prototype.hasOwnProperty;
  function E(e2, t2, n2) {
    var o2 = n2.ref;
    return { $$typeof: r, type: e2, key: t2, ref: void 0 !== o2 ? o2 : null, props: n2 };
  }
  function T(e2) {
    return "object" == typeof e2 && null !== e2 && e2.$$typeof === r;
  }
  var A = /\/+/g;
  function R(e2, t2) {
    return "object" == typeof e2 && null !== e2 && null != e2.key ? (r2 = "" + e2.key, n2 = { "=": "=0", ":": "=2" }, "$" + r2.replace(/[=:]/g, (function(e3) {
      return n2[e3];
    }))) : t2.toString(36);
    var r2, n2;
  }
  function O(e2, t2, o2, i2, a2) {
    var s2 = typeof e2;
    "undefined" !== s2 && "boolean" !== s2 || (e2 = null);
    var c2, l2, u2 = false;
    if (null === e2) u2 = true;
    else switch (s2) {
      case "bigint":
      case "string":
      case "number":
        u2 = true;
        break;
      case "object":
        switch (e2.$$typeof) {
          case r:
          case n:
            u2 = true;
            break;
          case d:
            return O((u2 = e2._init)(e2._payload), t2, o2, i2, a2);
        }
    }
    if (u2) return a2 = a2(e2), u2 = "" === i2 ? "." + R(e2, 0) : i2, k(a2) ? (o2 = "", null != u2 && (o2 = u2.replace(A, "$&/") + "/"), O(a2, t2, o2, "", (function(e3) {
      return e3;
    }))) : null != a2 && (T(a2) && (c2 = a2, l2 = o2 + (null == a2.key || e2 && e2.key === a2.key ? "" : ("" + a2.key).replace(A, "$&/") + "/") + u2, a2 = E(c2.type, l2, c2.props)), t2.push(a2)), 1;
    u2 = 0;
    var _2, p2 = "" === i2 ? "." : i2 + ":";
    if (k(e2)) for (var h2 = 0; h2 < e2.length; h2++) u2 += O(i2 = e2[h2], t2, o2, s2 = p2 + R(i2, h2), a2);
    else if ("function" == typeof (h2 = null === (_2 = e2) || "object" != typeof _2 ? null : "function" == typeof (_2 = f && _2[f] || _2["@@iterator"]) ? _2 : null)) for (e2 = h2.call(e2), h2 = 0; !(i2 = e2.next()).done; ) u2 += O(i2 = i2.value, t2, o2, s2 = p2 + R(i2, h2++), a2);
    else if ("object" === s2) {
      if ("function" == typeof e2.then) return O((function(e3) {
        switch (e3.status) {
          case "fulfilled":
            return e3.value;
          case "rejected":
            throw e3.reason;
          default:
            switch ("string" == typeof e3.status ? e3.then(S, S) : (e3.status = "pending", e3.then((function(t3) {
              "pending" === e3.status && (e3.status = "fulfilled", e3.value = t3);
            }), (function(t3) {
              "pending" === e3.status && (e3.status = "rejected", e3.reason = t3);
            }))), e3.status) {
              case "fulfilled":
                return e3.value;
              case "rejected":
                throw e3.reason;
            }
        }
        throw e3;
      })(e2), t2, o2, i2, a2);
      throw t2 = String(e2), Error("Objects are not valid as a React child (found: " + ("[object Object]" === t2 ? "object with keys {" + Object.keys(e2).join(", ") + "}" : t2) + "). If you meant to render a collection of children, use an array instead.");
    }
    return u2;
  }
  function P(e2, t2, r2) {
    if (null == e2) return e2;
    var n2 = [], o2 = 0;
    return O(e2, n2, "", "", (function(e3) {
      return t2.call(r2, e3, o2++);
    })), n2;
  }
  function I(e2) {
    if (-1 === e2._status) {
      var t2 = e2._result;
      (t2 = t2()).then((function(t3) {
        0 !== e2._status && -1 !== e2._status || (e2._status = 1, e2._result = t3);
      }), (function(t3) {
        0 !== e2._status && -1 !== e2._status || (e2._status = 2, e2._result = t3);
      })), -1 === e2._status && (e2._status = 0, e2._result = t2);
    }
    if (1 === e2._status) return e2._result.default;
    throw e2._result;
  }
  var M = "function" == typeof reportError ? reportError : function(e2) {
    if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
      var t2 = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: "object" == typeof e2 && null !== e2 && "string" == typeof e2.message ? String(e2.message) : String(e2), error: e2 });
      if (!window.dispatchEvent(t2)) return;
    } else if ("object" == typeof process && "function" == typeof process.emit) return void process.emit("uncaughtException", e2);
    console.error(e2);
  }, N = { map: P, forEach: function(e2, t2, r2) {
    P(e2, (function() {
      t2.apply(this, arguments);
    }), r2);
  }, count: function(e2) {
    var t2 = 0;
    return P(e2, (function() {
      t2++;
    })), t2;
  }, toArray: function(e2) {
    return P(e2, (function(e3) {
      return e3;
    })) || [];
  }, only: function(e2) {
    if (!T(e2)) throw Error("React.Children.only expected to receive a single React element child.");
    return e2;
  } };
  t.Activity = p, t.Children = N, t.Component = g, t.Fragment = o, t.Profiler = a, t.PureComponent = b, t.StrictMode = i, t.Suspense = u, t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = x, t.__COMPILER_RUNTIME = { __proto__: null, c: function(e2) {
    return x.H.useMemoCache(e2);
  } }, t.cache = function(e2) {
    return function() {
      return e2.apply(null, arguments);
    };
  }, t.cacheSignal = function() {
    return null;
  }, t.cloneElement = function(e2, t2, r2) {
    if (null == e2) throw Error("The argument must be a React element, but you passed " + e2 + ".");
    var n2 = m({}, e2.props), o2 = e2.key;
    if (null != t2) for (i2 in void 0 !== t2.key && (o2 = "" + t2.key), t2) !C.call(t2, i2) || "key" === i2 || "__self" === i2 || "__source" === i2 || "ref" === i2 && void 0 === t2.ref || (n2[i2] = t2[i2]);
    var i2 = arguments.length - 2;
    if (1 === i2) n2.children = r2;
    else if (1 < i2) {
      for (var a2 = Array(i2), s2 = 0; s2 < i2; s2++) a2[s2] = arguments[s2 + 2];
      n2.children = a2;
    }
    return E(e2.type, o2, n2);
  }, t.createContext = function(e2) {
    return (e2 = { $$typeof: c, _currentValue: e2, _currentValue2: e2, _threadCount: 0, Provider: null, Consumer: null }).Provider = e2, e2.Consumer = { $$typeof: s, _context: e2 }, e2;
  }, t.createElement = function(e2, t2, r2) {
    var n2, o2 = {}, i2 = null;
    if (null != t2) for (n2 in void 0 !== t2.key && (i2 = "" + t2.key), t2) C.call(t2, n2) && "key" !== n2 && "__self" !== n2 && "__source" !== n2 && (o2[n2] = t2[n2]);
    var a2 = arguments.length - 2;
    if (1 === a2) o2.children = r2;
    else if (1 < a2) {
      for (var s2 = Array(a2), c2 = 0; c2 < a2; c2++) s2[c2] = arguments[c2 + 2];
      o2.children = s2;
    }
    if (e2 && e2.defaultProps) for (n2 in a2 = e2.defaultProps) void 0 === o2[n2] && (o2[n2] = a2[n2]);
    return E(e2, i2, o2);
  }, t.createRef = function() {
    return { current: null };
  }, t.forwardRef = function(e2) {
    return { $$typeof: l, render: e2 };
  }, t.isValidElement = T, t.lazy = function(e2) {
    return { $$typeof: d, _payload: { _status: -1, _result: e2 }, _init: I };
  }, t.memo = function(e2, t2) {
    return { $$typeof: _, type: e2, compare: void 0 === t2 ? null : t2 };
  }, t.startTransition = function(e2) {
    var t2 = x.T, r2 = {};
    x.T = r2;
    try {
      var n2 = e2(), o2 = x.S;
      null !== o2 && o2(r2, n2), "object" == typeof n2 && null !== n2 && "function" == typeof n2.then && n2.then(S, M);
    } catch (e3) {
      M(e3);
    } finally {
      null !== t2 && null !== r2.types && (t2.types = r2.types), x.T = t2;
    }
  }, t.unstable_useCacheRefresh = function() {
    return x.H.useCacheRefresh();
  }, t.use = function(e2) {
    return x.H.use(e2);
  }, t.useActionState = function(e2, t2, r2) {
    return x.H.useActionState(e2, t2, r2);
  }, t.useCallback = function(e2, t2) {
    return x.H.useCallback(e2, t2);
  }, t.useContext = function(e2) {
    return x.H.useContext(e2);
  }, t.useDebugValue = function() {
  }, t.useDeferredValue = function(e2, t2) {
    return x.H.useDeferredValue(e2, t2);
  }, t.useEffect = function(e2, t2) {
    return x.H.useEffect(e2, t2);
  }, t.useEffectEvent = function(e2) {
    return x.H.useEffectEvent(e2);
  }, t.useId = function() {
    return x.H.useId();
  }, t.useImperativeHandle = function(e2, t2, r2) {
    return x.H.useImperativeHandle(e2, t2, r2);
  }, t.useInsertionEffect = function(e2, t2) {
    return x.H.useInsertionEffect(e2, t2);
  }, t.useLayoutEffect = function(e2, t2) {
    return x.H.useLayoutEffect(e2, t2);
  }, t.useMemo = function(e2, t2) {
    return x.H.useMemo(e2, t2);
  }, t.useOptimistic = function(e2, t2) {
    return x.H.useOptimistic(e2, t2);
  }, t.useReducer = function(e2, t2, r2) {
    return x.H.useReducer(e2, t2, r2);
  }, t.useRef = function(e2) {
    return x.H.useRef(e2);
  }, t.useState = function(e2) {
    return x.H.useState(e2);
  }, t.useSyncExternalStore = function(e2, t2, r2) {
    return x.H.useSyncExternalStore(e2, t2, r2);
  }, t.useTransition = function() {
    return x.H.useTransition();
  }, t.version = "19.2.9";
}, 96540(e, t, r) {
  "use strict";
  e.exports = r(29869);
}, 74848(e, t, r) {
  "use strict";
  e.exports = r(29698);
}, 10661(e, t) {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: true }), t.createCacheKeyComparator = o, t.defaultEqualityCheck = void 0, t.defaultMemoize = function(e2, t2) {
    var i = "object" == typeof t2 ? t2 : { equalityCheck: t2 }, a = i.equalityCheck, s = void 0 === a ? n : a, c = i.maxSize, l = void 0 === c ? 1 : c, u = i.resultEqualityCheck, _ = o(s), d = 1 === l ? (p = _, { get: function(e3) {
      return f && p(f.key, e3) ? f.value : r;
    }, put: function(e3, t3) {
      f = { key: e3, value: t3 };
    }, getEntries: function() {
      return f ? [f] : [];
    }, clear: function() {
      f = void 0;
    } }) : /* @__PURE__ */ (function(e3, t3) {
      var n2 = [];
      function o2(e4) {
        var o3 = n2.findIndex((function(r2) {
          return t3(e4, r2.key);
        }));
        if (o3 > -1) {
          var i3 = n2[o3];
          return o3 > 0 && (n2.splice(o3, 1), n2.unshift(i3)), i3.value;
        }
        return r;
      }
      function i2(t4, i3) {
        o2(t4) === r && (n2.unshift({ key: t4, value: i3 }), n2.length > e3 && n2.pop());
      }
      function a2() {
        return n2;
      }
      function s2() {
        n2 = [];
      }
      return { get: o2, put: i2, getEntries: a2, clear: s2 };
    })(l, _);
    var p, f;
    function h() {
      var t3 = d.get(arguments);
      if (t3 === r) {
        if (t3 = e2.apply(null, arguments), u) {
          var n2 = d.getEntries().find((function(e3) {
            return u(e3.value, t3);
          }));
          n2 && (t3 = n2.value);
        }
        d.put(arguments, t3);
      }
      return t3;
    }
    return h.clearCache = function() {
      return d.clear();
    }, h;
  };
  var r = "NOT_FOUND";
  var n = function(e2, t2) {
    return e2 === t2;
  };
  function o(e2) {
    return function(t2, r2) {
      if (null === t2 || null === r2 || t2.length !== r2.length) return false;
      for (var n2 = t2.length, o2 = 0; o2 < n2; o2++) if (!e2(t2[o2], r2[o2])) return false;
      return true;
    };
  }
  t.defaultEqualityCheck = n;
}, 97132(e, t, r) {
  "use strict";
  t.Mz = void 0, t.j8 = void 0;
  var n = r(10661);
  function o(e2) {
    for (var t2 = arguments.length, r2 = new Array(t2 > 1 ? t2 - 1 : 0), n2 = 1; n2 < t2; n2++) r2[n2 - 1] = arguments[n2];
    return function() {
      for (var t3 = arguments.length, n3 = new Array(t3), o2 = 0; o2 < t3; o2++) n3[o2] = arguments[o2];
      var i2, a = 0, s = { memoizeOptions: void 0 }, c = n3.pop();
      if ("object" == typeof c && (s = c, c = n3.pop()), "function" != typeof c) throw new Error("createSelector expects an output function after the inputs, but received: [" + typeof c + "]");
      var l = s.memoizeOptions, u = void 0 === l ? r2 : l, _ = Array.isArray(u) ? u : [u], d = (function(e3) {
        var t4 = Array.isArray(e3[0]) ? e3[0] : e3;
        if (!t4.every((function(e4) {
          return "function" == typeof e4;
        }))) {
          var r3 = t4.map((function(e4) {
            return "function" == typeof e4 ? "function " + (e4.name || "unnamed") + "()" : typeof e4;
          })).join(", ");
          throw new Error("createSelector expects all input-selectors to be functions, but received the following types: [" + r3 + "]");
        }
        return t4;
      })(n3), p = e2.apply(void 0, [function() {
        return a++, c.apply(null, arguments);
      }].concat(_)), f = e2((function() {
        for (var e3 = [], t4 = d.length, r3 = 0; r3 < t4; r3++) e3.push(d[r3].apply(null, arguments));
        return i2 = p.apply(null, e3);
      }));
      return Object.assign(f, { resultFunc: c, memoizedResultFunc: p, dependencies: d, lastResult: function() {
        return i2;
      }, recomputations: function() {
        return a;
      }, resetRecomputations: function() {
        return a = 0;
      } }), f;
    };
  }
  var i = o(n.defaultMemoize);
  t.Mz = i;
  t.j8 = function(e2, t2) {
    if (void 0 === t2 && (t2 = i), "object" != typeof e2) throw new Error("createStructuredSelector expects first argument to be an object where each property is a selector, instead received a " + typeof e2);
    var r2 = Object.keys(e2), n2 = t2(r2.map((function(t3) {
      return e2[t3];
    })), (function() {
      for (var e3 = arguments.length, t3 = new Array(e3), n3 = 0; n3 < e3; n3++) t3[n3] = arguments[n3];
      return t3.reduce((function(e4, t4, n4) {
        return e4[r2[n4]] = t4, e4;
      }), {});
    }));
    return n2;
  };
}, 75617(e, t, r) {
  e.exports = r(58303);
}, 58303(e, t, r) {
  var n = r(93961);
  t.operation = function(e2) {
    var r2 = t.timeouts(e2);
    return new n(r2, { forever: e2 && (e2.forever || e2.retries === 1 / 0), unref: e2 && e2.unref, maxRetryTime: e2 && e2.maxRetryTime });
  }, t.timeouts = function(e2) {
    if (e2 instanceof Array) return [].concat(e2);
    var t2 = { retries: 10, factor: 2, minTimeout: 1e3, maxTimeout: 1 / 0, randomize: false };
    for (var r2 in e2) t2[r2] = e2[r2];
    if (t2.minTimeout > t2.maxTimeout) throw new Error("minTimeout is greater than maxTimeout");
    for (var n2 = [], o = 0; o < t2.retries; o++) n2.push(this.createTimeout(o, t2));
    return e2 && e2.forever && !n2.length && n2.push(this.createTimeout(o, t2)), n2.sort((function(e3, t3) {
      return e3 - t3;
    })), n2;
  }, t.createTimeout = function(e2, t2) {
    var r2 = t2.randomize ? Math.random() + 1 : 1, n2 = Math.round(r2 * Math.max(t2.minTimeout, 1) * Math.pow(t2.factor, e2));
    return n2 = Math.min(n2, t2.maxTimeout);
  }, t.wrap = function(e2, r2, n2) {
    if (r2 instanceof Array && (n2 = r2, r2 = null), !n2) for (var o in n2 = [], e2) "function" == typeof e2[o] && n2.push(o);
    for (var i = 0; i < n2.length; i++) {
      var a = n2[i], s = e2[a];
      e2[a] = function(n3) {
        var o2 = t.operation(r2), i2 = Array.prototype.slice.call(arguments, 1), a2 = i2.pop();
        i2.push((function(e3) {
          o2.retry(e3) || (e3 && (arguments[0] = o2.mainError()), a2.apply(this, arguments));
        })), o2.attempt((function() {
          n3.apply(e2, i2);
        }));
      }.bind(e2, s), e2[a].options = r2;
    }
  };
}, 93961(e) {
  function t(e2, t2) {
    "boolean" == typeof t2 && (t2 = { forever: t2 }), this._originalTimeouts = JSON.parse(JSON.stringify(e2)), this._timeouts = e2, this._options = t2 || {}, this._maxRetryTime = t2 && t2.maxRetryTime || 1 / 0, this._fn = null, this._errors = [], this._attempts = 1, this._operationTimeout = null, this._operationTimeoutCb = null, this._timeout = null, this._operationStart = null, this._timer = null, this._options.forever && (this._cachedTimeouts = this._timeouts.slice(0));
  }
  e.exports = t, t.prototype.reset = function() {
    this._attempts = 1, this._timeouts = this._originalTimeouts.slice(0);
  }, t.prototype.stop = function() {
    this._timeout && clearTimeout(this._timeout), this._timer && clearTimeout(this._timer), this._timeouts = [], this._cachedTimeouts = null;
  }, t.prototype.retry = function(e2) {
    if (this._timeout && clearTimeout(this._timeout), !e2) return false;
    var t2 = (/* @__PURE__ */ new Date()).getTime();
    if (e2 && t2 - this._operationStart >= this._maxRetryTime) return this._errors.push(e2), this._errors.unshift(new Error("RetryOperation timeout occurred")), false;
    this._errors.push(e2);
    var r = this._timeouts.shift();
    if (void 0 === r) {
      if (!this._cachedTimeouts) return false;
      this._errors.splice(0, this._errors.length - 1), r = this._cachedTimeouts.slice(-1);
    }
    var n = this;
    return this._timer = setTimeout((function() {
      n._attempts++, n._operationTimeoutCb && (n._timeout = setTimeout((function() {
        n._operationTimeoutCb(n._attempts);
      }), n._operationTimeout), n._options.unref && n._timeout.unref()), n._fn(n._attempts);
    }), r), this._options.unref && this._timer.unref(), true;
  }, t.prototype.attempt = function(e2, t2) {
    this._fn = e2, t2 && (t2.timeout && (this._operationTimeout = t2.timeout), t2.cb && (this._operationTimeoutCb = t2.cb));
    var r = this;
    this._operationTimeoutCb && (this._timeout = setTimeout((function() {
      r._operationTimeoutCb();
    }), r._operationTimeout)), this._operationStart = (/* @__PURE__ */ new Date()).getTime(), this._fn(this._attempts);
  }, t.prototype.try = function(e2) {
    console.log("Using RetryOperation.try() is deprecated"), this.attempt(e2);
  }, t.prototype.start = function(e2) {
    console.log("Using RetryOperation.start() is deprecated"), this.attempt(e2);
  }, t.prototype.start = t.prototype.try, t.prototype.errors = function() {
    return this._errors;
  }, t.prototype.attempts = function() {
    return this._attempts;
  }, t.prototype.mainError = function() {
    if (0 === this._errors.length) return null;
    for (var e2 = {}, t2 = null, r = 0, n = 0; n < this._errors.length; n++) {
      var o = this._errors[n], i = o.message, a = (e2[i] || 0) + 1;
      e2[i] = a, a >= r && (t2 = o, r = a);
    }
    return t2;
  };
}, 67098(e, t, r) {
  "use strict";
  var n;
  !(function() {
    if ("function" != typeof o) {
      var o = function(e2) {
        return e2;
      };
      o.nonNative = true;
    }
    const i = o("plaintext"), a = o("html"), s = o("comment"), c = /<(\w*)>/g, l = /<\/?([^\s\/>]+)/;
    function u(e2, t2, r2) {
      return d(e2 = e2 || "", _(t2 = t2 || [], r2 = r2 || ""));
    }
    function _(e2, t2) {
      return { allowable_tags: e2 = (function(e3) {
        let t3 = /* @__PURE__ */ new Set();
        if ("string" == typeof e3) {
          let r2;
          for (; r2 = c.exec(e3); ) t3.add(r2[1]);
        } else o.nonNative || "function" != typeof e3[o.iterator] ? "function" == typeof e3.forEach && e3.forEach(t3.add, t3) : t3 = new Set(e3);
        return t3;
      })(e2), tag_replacement: t2, state: i, tag_buffer: "", depth: 0, in_quote_char: "" };
    }
    function d(e2, t2) {
      if ("string" != typeof e2) throw new TypeError("'html' parameter must be a string");
      let r2 = t2.allowable_tags, n2 = t2.tag_replacement, o2 = t2.state, c2 = t2.tag_buffer, l2 = t2.depth, u2 = t2.in_quote_char, _2 = "";
      for (let t3 = 0, d2 = e2.length; t3 < d2; t3++) {
        let d3 = e2[t3];
        if (o2 === i) if ("<" === d3) o2 = a, c2 += d3;
        else _2 += d3;
        else if (o2 === a) switch (d3) {
          case "<":
            if (u2) break;
            l2++;
            break;
          case ">":
            if (u2) break;
            if (l2) {
              l2--;
              break;
            }
            u2 = "", o2 = i, c2 += ">", r2.has(p(c2)) ? _2 += c2 : _2 += n2, c2 = "";
            break;
          case '"':
          case "'":
            u2 = d3 === u2 ? "" : u2 || d3, c2 += d3;
            break;
          case "-":
            "<!-" === c2 && (o2 = s), c2 += d3;
            break;
          case " ":
          case "\n":
            if ("<" === c2) {
              o2 = i, _2 += "< ", c2 = "";
              break;
            }
            c2 += d3;
            break;
          default:
            c2 += d3;
        }
        else if (o2 === s) if (">" === d3) "--" == c2.slice(-2) && (o2 = i), c2 = "";
        else c2 += d3;
      }
      return t2.state = o2, t2.tag_buffer = c2, t2.depth = l2, t2.in_quote_char = u2, _2;
    }
    function p(e2) {
      let t2 = l.exec(e2);
      return t2 ? t2[1].toLowerCase() : null;
    }
    u.init_streaming_mode = function(e2, t2) {
      let r2 = _(e2 = e2 || [], t2 = t2 || "");
      return function(e3) {
        return d(e3 || "", r2);
      };
    }, void 0 === (n = function() {
      return u;
    }.call(t, r, t, e)) || (e.exports = n);
  })();
}, 15452(e, t, r) {
  "use strict";
  r.d(t, { ch: () => kt, U1: () => Ae, VP: () => we, zD: () => qe, Nc: () => Et, vy: () => Oe, Z0: () => Ye, i0: () => Ie, sf: () => Fe });
  var n = /* @__PURE__ */ Symbol.for("immer-nothing"), o = /* @__PURE__ */ Symbol.for("immer-draftable"), i = /* @__PURE__ */ Symbol.for("immer-state");
  function a(e2, ...t2) {
    throw new Error(`[Immer] minified error nr: ${e2}. Full error at: https://bit.ly/3cXEKWf`);
  }
  var s = Object, c = s.getPrototypeOf, l = "constructor", u = "prototype", _ = "configurable", d = "enumerable", p = "writable", f = "value", h = (e2) => !!e2 && !!e2[i];
  function m(e2) {
    return !!e2 && (v(e2) || C(e2) || !!e2[o] || !!e2[l]?.[o] || E(e2) || T(e2));
  }
  var y = s[u][l].toString(), g = /* @__PURE__ */ new WeakMap();
  function v(e2) {
    if (!e2 || !A(e2)) return false;
    const t2 = c(e2);
    if (null === t2 || t2 === s[u]) return true;
    const r2 = s.hasOwnProperty.call(t2, l) && t2[l];
    if (r2 === Object) return true;
    if (!R(r2)) return false;
    let n2 = g.get(r2);
    return void 0 === n2 && (n2 = Function.toString.call(r2), g.set(r2, n2)), n2 === y;
  }
  function b(e2, t2, r2 = true) {
    if (0 === w(e2)) {
      (r2 ? Reflect.ownKeys(e2) : s.keys(e2)).forEach(((r3) => {
        t2(r3, e2[r3], e2);
      }));
    } else e2.forEach(((r3, n2) => t2(n2, r3, e2)));
  }
  function w(e2) {
    const t2 = e2[i];
    return t2 ? t2.type_ : C(e2) ? 1 : E(e2) ? 2 : T(e2) ? 3 : 0;
  }
  var k = (e2, t2, r2 = w(e2)) => 2 === r2 ? e2.has(t2) : s[u].hasOwnProperty.call(e2, t2), S = (e2, t2, r2 = w(e2)) => 2 === r2 ? e2.get(t2) : e2[t2], x = (e2, t2, r2, n2 = w(e2)) => {
    2 === n2 ? e2.set(t2, r2) : 3 === n2 ? e2.add(r2) : e2[t2] = r2;
  };
  var C = Array.isArray, E = (e2) => e2 instanceof Map, T = (e2) => e2 instanceof Set, A = (e2) => "object" == typeof e2, R = (e2) => "function" == typeof e2, O = (e2) => "boolean" == typeof e2;
  var P = (e2) => e2.copy_ || e2.base_, I = (e2) => e2.modified_ ? e2.copy_ : e2.base_;
  function M(e2, t2) {
    if (E(e2)) return new Map(e2);
    if (T(e2)) return new Set(e2);
    if (C(e2)) return Array[u].slice.call(e2);
    const r2 = v(e2);
    if (true === t2 || "class_only" === t2 && !r2) {
      const t3 = s.getOwnPropertyDescriptors(e2);
      delete t3[i];
      let r3 = Reflect.ownKeys(t3);
      for (let n2 = 0; n2 < r3.length; n2++) {
        const o2 = r3[n2], i2 = t3[o2];
        false === i2[p] && (i2[p] = true, i2[_] = true), (i2.get || i2.set) && (t3[o2] = { [_]: true, [p]: true, [d]: i2[d], [f]: e2[o2] });
      }
      return s.create(c(e2), t3);
    }
    {
      const t3 = c(e2);
      if (null !== t3 && r2) return { ...e2 };
      const n2 = s.create(t3);
      return s.assign(n2, e2);
    }
  }
  function N(e2, t2 = false) {
    return D(e2) || h(e2) || !m(e2) || (w(e2) > 1 && s.defineProperties(e2, { set: F, add: F, clear: F, delete: F }), s.freeze(e2), t2 && b(e2, ((e3, t3) => {
      N(t3, true);
    }), false)), e2;
  }
  var F = { [f]: function() {
    a(2);
  } };
  function D(e2) {
    return null === e2 || !A(e2) || s.isFrozen(e2);
  }
  var j = "MapSet", L = "Patches", W = "ArrayMethods", z = {};
  function H(e2) {
    const t2 = z[e2];
    return t2 || a(0), t2;
  }
  var q, U = (e2) => !!z[e2];
  var B = () => q;
  function $(e2, t2) {
    t2 && (e2.patchPlugin_ = H(L), e2.patches_ = [], e2.inversePatches_ = [], e2.patchListener_ = t2);
  }
  function G(e2) {
    V(e2), e2.drafts_.forEach(K), e2.drafts_ = null;
  }
  function V(e2) {
    e2 === q && (q = e2.parent_);
  }
  var Y = (e2) => q = { drafts_: [], parent_: q, immer_: e2, canAutoFreeze_: true, unfinalizedDrafts_: 0, handledSet_: /* @__PURE__ */ new Set(), processedForPatches_: /* @__PURE__ */ new Set(), mapSetPlugin_: U(j) ? H(j) : void 0, arrayMethodsPlugin_: U(W) ? H(W) : void 0 };
  function K(e2) {
    const t2 = e2[i];
    0 === t2.type_ || 1 === t2.type_ ? t2.revoke_() : t2.revoked_ = true;
  }
  function X(e2, t2) {
    t2.unfinalizedDrafts_ = t2.drafts_.length;
    const r2 = t2.drafts_[0];
    if (void 0 !== e2 && e2 !== r2) {
      r2[i].modified_ && (G(t2), a(4)), m(e2) && (e2 = J(t2, e2));
      const { patchPlugin_: n2 } = t2;
      n2 && n2.generateReplacementPatches_(r2[i].base_, e2, t2);
    } else e2 = J(t2, r2);
    return (function(e3, t3, r3 = false) {
      !e3.parent_ && e3.immer_.autoFreeze_ && e3.canAutoFreeze_ && N(t3, r3);
    })(t2, e2, true), G(t2), t2.patches_ && t2.patchListener_(t2.patches_, t2.inversePatches_), e2 !== n ? e2 : void 0;
  }
  function J(e2, t2) {
    if (D(t2)) return t2;
    const r2 = t2[i];
    if (!r2) {
      return oe(t2, e2.handledSet_, e2);
    }
    if (!Z(r2, e2)) return t2;
    if (!r2.modified_) return r2.base_;
    if (!r2.finalized_) {
      const { callbacks_: t3 } = r2;
      if (t3) for (; t3.length > 0; ) {
        t3.pop()(e2);
      }
      re(r2, e2);
    }
    return r2.copy_;
  }
  function Q(e2) {
    e2.finalized_ = true, e2.scope_.unfinalizedDrafts_--;
  }
  var Z = (e2, t2) => e2.scope_ === t2, ee = [];
  function te(e2, t2, r2, n2) {
    const o2 = P(e2), i2 = e2.type_;
    if (void 0 !== n2) {
      if (S(o2, n2, i2) === t2) return void x(o2, n2, r2, i2);
    }
    if (!e2.draftLocations_) {
      const t3 = e2.draftLocations_ = /* @__PURE__ */ new Map();
      b(o2, ((e3, r3) => {
        if (h(r3)) {
          const n3 = t3.get(r3) || [];
          n3.push(e3), t3.set(r3, n3);
        }
      }));
    }
    const a2 = e2.draftLocations_.get(t2) ?? ee;
    for (const e3 of a2) x(o2, e3, r2, i2);
  }
  function re(e2, t2) {
    if (e2.modified_ && !e2.finalized_ && (3 === e2.type_ || 1 === e2.type_ && e2.allIndicesReassigned_ || (e2.assigned_?.size ?? 0) > 0)) {
      const { patchPlugin_: r2 } = t2;
      if (r2) {
        const n2 = r2.getPath(e2);
        n2 && r2.generatePatches_(e2, n2, t2);
      }
      Q(e2);
    }
  }
  function ne(e2, t2, r2) {
    const { scope_: n2 } = e2;
    if (h(r2)) {
      const o2 = r2[i];
      Z(o2, n2) && o2.callbacks_.push((function() {
        ue(e2);
        const n3 = I(o2);
        te(e2, r2, n3, t2);
      }));
    } else m(r2) && e2.callbacks_.push((function() {
      const o2 = P(e2);
      3 === e2.type_ ? o2.has(r2) && oe(r2, n2.handledSet_, n2) : S(o2, t2, e2.type_) === r2 && n2.drafts_.length > 1 && true === (e2.assigned_.get(t2) ?? false) && e2.copy_ && oe(S(e2.copy_, t2, e2.type_), n2.handledSet_, n2);
    }));
  }
  function oe(e2, t2, r2) {
    return !r2.immer_.autoFreeze_ && r2.unfinalizedDrafts_ < 1 || h(e2) || t2.has(e2) || !m(e2) || D(e2) || (t2.add(e2), b(e2, ((n2, o2) => {
      if (h(o2)) {
        const t3 = o2[i];
        if (Z(t3, r2)) {
          const r3 = I(t3);
          x(e2, n2, r3, e2.type_), Q(t3);
        }
      } else m(o2) && oe(o2, t2, r2);
    }))), e2;
  }
  var ie = { get(e2, t2) {
    if (t2 === i) return e2;
    let r2 = e2.scope_.arrayMethodsPlugin_;
    const n2 = 1 === e2.type_ && "string" == typeof t2;
    if (n2 && r2?.isArrayOperationMethod(t2)) return r2.createMethodInterceptor(e2, t2);
    const o2 = P(e2);
    if (!k(o2, t2, e2.type_)) return (function(e3, t3, r3) {
      const n3 = ce(t3, r3);
      return n3 ? f in n3 ? n3[f] : n3.get?.call(e3.draft_) : void 0;
    })(e2, o2, t2);
    const a2 = o2[t2];
    if (e2.finalized_ || !m(a2)) return a2;
    if (n2 && e2.operationMethod && r2?.isMutatingArrayMethod(e2.operationMethod) && (function(e3) {
      const t3 = +e3;
      return Number.isInteger(t3) && String(t3) === e3;
    })(t2)) return a2;
    if (a2 === se(e2.base_, t2)) {
      ue(e2);
      const r3 = 1 === e2.type_ ? +t2 : t2, n3 = _e(e2.scope_, a2, e2, r3);
      return e2.copy_[r3] = n3;
    }
    return a2;
  }, has(e2, t2) {
    return t2 in P(e2);
  }, ownKeys(e2) {
    return Reflect.ownKeys(P(e2));
  }, set(e2, t2, r2) {
    const n2 = ce(P(e2), t2);
    if (n2?.set) return n2.set.call(e2.draft_, r2), true;
    if (!e2.modified_) {
      const n3 = se(P(e2), t2), s2 = n3?.[i];
      if (s2 && s2.base_ === r2) return e2.copy_[t2] = r2, e2.assigned_.set(t2, false), true;
      if (((o2 = r2) === (a2 = n3) ? 0 !== o2 || 1 / o2 == 1 / a2 : o2 != o2 && a2 != a2) && (void 0 !== r2 || k(e2.base_, t2, e2.type_))) return true;
      ue(e2), le(e2);
    }
    var o2, a2;
    return e2.copy_[t2] === r2 && (void 0 !== r2 || t2 in e2.copy_) || Number.isNaN(r2) && Number.isNaN(e2.copy_[t2]) || (e2.copy_[t2] = r2, e2.assigned_.set(t2, true), ne(e2, t2, r2)), true;
  }, deleteProperty(e2, t2) {
    return ue(e2), void 0 !== se(e2.base_, t2) || t2 in e2.base_ ? (e2.assigned_.set(t2, false), le(e2)) : e2.assigned_.delete(t2), e2.copy_ && delete e2.copy_[t2], true;
  }, getOwnPropertyDescriptor(e2, t2) {
    const r2 = P(e2), n2 = Reflect.getOwnPropertyDescriptor(r2, t2);
    return n2 ? { [p]: true, [_]: 1 !== e2.type_ || "length" !== t2, [d]: n2[d], [f]: r2[t2] } : n2;
  }, defineProperty() {
    a(11);
  }, getPrototypeOf(e2) {
    return c(e2.base_);
  }, setPrototypeOf() {
    a(12);
  } }, ae = {};
  for (let e2 in ie) {
    let t2 = ie[e2];
    ae[e2] = function() {
      const e3 = arguments;
      return e3[0] = e3[0][0], t2.apply(this, e3);
    };
  }
  function se(e2, t2) {
    const r2 = e2[i];
    return (r2 ? P(r2) : e2)[t2];
  }
  function ce(e2, t2) {
    if (!(t2 in e2)) return;
    let r2 = c(e2);
    for (; r2; ) {
      const e3 = Object.getOwnPropertyDescriptor(r2, t2);
      if (e3) return e3;
      r2 = c(r2);
    }
  }
  function le(e2) {
    e2.modified_ || (e2.modified_ = true, e2.parent_ && le(e2.parent_));
  }
  function ue(e2) {
    e2.copy_ || (e2.assigned_ = /* @__PURE__ */ new Map(), e2.copy_ = M(e2.base_, e2.scope_.immer_.useStrictShallowCopy_));
  }
  ae.deleteProperty = function(e2, t2) {
    return ae.set.call(this, e2, t2, void 0);
  }, ae.set = function(e2, t2, r2) {
    return ie.set.call(this, e2[0], t2, r2, e2[0]);
  };
  function _e(e2, t2, r2, n2) {
    const [o2, i2] = E(t2) ? H(j).proxyMap_(t2, r2) : T(t2) ? H(j).proxySet_(t2, r2) : (function(e3, t3) {
      const r3 = C(e3), n3 = { type_: r3 ? 1 : 0, scope_: t3 ? t3.scope_ : B(), modified_: false, finalized_: false, assigned_: void 0, parent_: t3, base_: e3, draft_: null, copy_: null, revoke_: null, isManual_: false, callbacks_: void 0 };
      let o3 = n3, i3 = ie;
      r3 && (o3 = [n3], i3 = ae);
      const { revoke: a2, proxy: s2 } = Proxy.revocable(o3, i3);
      return n3.draft_ = s2, n3.revoke_ = a2, [s2, n3];
    })(t2, r2);
    return (r2?.scope_ ?? B()).drafts_.push(o2), i2.callbacks_ = r2?.callbacks_ ?? [], i2.key_ = n2, r2 && void 0 !== n2 ? (function(e3, t3, r3) {
      e3.callbacks_.push((function(n3) {
        const o3 = t3;
        if (!o3 || !Z(o3, n3)) return;
        n3.mapSetPlugin_?.fixSetContents(o3);
        const i3 = I(o3);
        te(e3, o3.draft_ ?? o3, i3, r3), re(o3, n3);
      }));
    })(r2, i2, n2) : i2.callbacks_.push((function(e3) {
      e3.mapSetPlugin_?.fixSetContents(i2);
      const { patchPlugin_: t3 } = e3;
      i2.modified_ && t3 && t3.generatePatches_(i2, [], e3);
    })), o2;
  }
  function de(e2) {
    if (!m(e2) || D(e2)) return e2;
    const t2 = e2[i];
    let r2, n2 = true;
    if (t2) {
      if (!t2.modified_) return t2.base_;
      t2.finalized_ = true, r2 = M(e2, t2.scope_.immer_.useStrictShallowCopy_), n2 = t2.scope_.immer_.shouldUseStrictIteration();
    } else r2 = M(e2, true);
    return b(r2, ((e3, t3) => {
      x(r2, e3, de(t3));
    }), n2), t2 && (t2.finalized_ = false), r2;
  }
  var pe = new class {
    constructor(e2) {
      this.autoFreeze_ = true, this.useStrictShallowCopy_ = false, this.useStrictIteration_ = false, this.produce = (e3, t2, r2) => {
        if (R(e3) && !R(t2)) {
          const r3 = t2;
          t2 = e3;
          const n2 = this;
          return function(e4 = r3, ...o3) {
            return n2.produce(e4, ((e5) => t2.call(this, e5, ...o3)));
          };
        }
        let o2;
        if (R(t2) || a(6), void 0 === r2 || R(r2) || a(7), m(e3)) {
          const n2 = Y(this), i2 = _e(n2, e3, void 0);
          let a2 = true;
          try {
            o2 = t2(i2), a2 = false;
          } finally {
            a2 ? G(n2) : V(n2);
          }
          return $(n2, r2), X(o2, n2);
        }
        if (!e3 || !A(e3)) {
          if (o2 = t2(e3), void 0 === o2 && (o2 = e3), o2 === n && (o2 = void 0), this.autoFreeze_ && N(o2, true), r2) {
            const t3 = [], n2 = [];
            H(L).generateReplacementPatches_(e3, o2, { patches_: t3, inversePatches_: n2 }), r2(t3, n2);
          }
          return o2;
        }
        a(1);
      }, this.produceWithPatches = (e3, t2) => {
        if (R(e3)) return (t3, ...r3) => this.produceWithPatches(t3, ((t4) => e3(t4, ...r3)));
        let r2, n2;
        return [this.produce(e3, t2, ((e4, t3) => {
          r2 = e4, n2 = t3;
        })), r2, n2];
      }, O(e2?.autoFreeze) && this.setAutoFreeze(e2.autoFreeze), O(e2?.useStrictShallowCopy) && this.setUseStrictShallowCopy(e2.useStrictShallowCopy), O(e2?.useStrictIteration) && this.setUseStrictIteration(e2.useStrictIteration);
    }
    createDraft(e2) {
      m(e2) || a(8), h(e2) && (e2 = (function(e3) {
        h(e3) || a(10);
        return de(e3);
      })(e2));
      const t2 = Y(this), r2 = _e(t2, e2, void 0);
      return r2[i].isManual_ = true, V(t2), r2;
    }
    finishDraft(e2, t2) {
      const r2 = e2 && e2[i];
      r2 && r2.isManual_ || a(9);
      const { scope_: n2 } = r2;
      return $(n2, t2), X(void 0, n2);
    }
    setAutoFreeze(e2) {
      this.autoFreeze_ = e2;
    }
    setUseStrictShallowCopy(e2) {
      this.useStrictShallowCopy_ = e2;
    }
    setUseStrictIteration(e2) {
      this.useStrictIteration_ = e2;
    }
    shouldUseStrictIteration() {
      return this.useStrictIteration_;
    }
    applyPatches(e2, t2) {
      let r2;
      for (r2 = t2.length - 1; r2 >= 0; r2--) {
        const n3 = t2[r2];
        if (0 === n3.path.length && "replace" === n3.op) {
          e2 = n3.value;
          break;
        }
      }
      r2 > -1 && (t2 = t2.slice(r2 + 1));
      const n2 = H(L).applyPatches_;
      return h(e2) ? n2(e2, t2) : this.produce(e2, ((e3) => n2(e3, t2)));
    }
  }(), fe = pe.produce, he = r(14644);
  function me(e2) {
    return ({ dispatch: t2, getState: r2 }) => (n2) => (o2) => "function" == typeof o2 ? o2(t2, r2, e2) : n2(o2);
  }
  var ye = me(), ge = me, ve = "undefined" != typeof window && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
    if (0 !== arguments.length) return "object" == typeof arguments[0] ? he.Zz : he.Zz.apply(null, arguments);
  }, be = ("undefined" != typeof window && window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__, (e2) => e2 && "function" == typeof e2.match);
  function we(e2, t2) {
    function r2(...r3) {
      if (t2) {
        let n2 = t2(...r3);
        if (!n2) throw new Error(Tt(0));
        return { type: e2, payload: n2.payload, ..."meta" in n2 && { meta: n2.meta }, ..."error" in n2 && { error: n2.error } };
      }
      return { type: e2, payload: r3[0] };
    }
    return r2.toString = () => `${e2}`, r2.type = e2, r2.match = (t3) => (0, he.ve)(t3) && t3.type === e2, r2;
  }
  var ke = class _Tuple extends Array {
    constructor(...e2) {
      super(...e2), Object.setPrototypeOf(this, _Tuple.prototype);
    }
    static get [Symbol.species]() {
      return _Tuple;
    }
    concat(...e2) {
      return super.concat.apply(this, e2);
    }
    prepend(...e2) {
      return 1 === e2.length && Array.isArray(e2[0]) ? new _Tuple(...e2[0].concat(this)) : new _Tuple(...e2.concat(this));
    }
  };
  function Se(e2) {
    return m(e2) ? fe(e2, (() => {
    })) : e2;
  }
  function xe(e2, t2, r2) {
    return e2.has(t2) ? e2.get(t2) : e2.set(t2, r2(t2)).get(t2);
  }
  var Ce = "RTK_autoBatch", Ee = (e2) => (t2) => {
    setTimeout(t2, e2);
  }, Te = (e2 = { type: "raf" }) => (t2) => (...r2) => {
    const n2 = t2(...r2);
    let o2 = true, i2 = false, a2 = false;
    const s2 = /* @__PURE__ */ new Set(), c2 = "tick" === e2.type ? queueMicrotask : "raf" === e2.type ? "undefined" != typeof window && window.requestAnimationFrame ? (l2 = window.requestAnimationFrame, u2 = 100, (e3) => {
      let t3 = false;
      const r3 = () => {
        t3 || (t3 = true, cancelAnimationFrame(n3), clearTimeout(o3), e3());
      }, n3 = l2(r3), o3 = setTimeout(r3, u2);
    }) : Ee(10) : "callback" === e2.type ? e2.queueNotification : Ee(e2.timeout);
    var l2, u2;
    const _2 = () => {
      a2 = false, i2 && (i2 = false, s2.forEach(((e3) => e3())));
    };
    return Object.assign({}, n2, { subscribe(e3) {
      const t3 = n2.subscribe((() => o2 && e3()));
      return s2.add(e3), () => {
        t3(), s2.delete(e3);
      };
    }, dispatch(e3) {
      try {
        return o2 = !e3?.meta?.[Ce], i2 = !o2, i2 && (a2 || (a2 = true, c2(_2))), n2.dispatch(e3);
      } finally {
        o2 = true;
      }
    } });
  };
  function Ae(e2) {
    const t2 = function(e3) {
      const { thunk: t3 = true, immutableCheck: r3 = true, serializableCheck: n3 = true, actionCreatorCheck: o3 = true } = e3 ?? {};
      let i3 = new ke();
      return t3 && ("boolean" == typeof t3 ? i3.push(ye) : i3.push(ge(t3.extraArgument))), i3;
    }, { reducer: r2, middleware: n2, devTools: o2 = true, duplicateMiddlewareCheck: i2 = true, preloadedState: a2, enhancers: s2 } = e2 || {};
    let c2, l2;
    if ("function" == typeof r2) c2 = r2;
    else {
      if (!(0, he.Qd)(r2)) throw new Error(Tt(1));
      c2 = (0, he.HY)(r2);
    }
    l2 = "function" == typeof n2 ? n2(t2) : t2();
    let u2 = he.Zz;
    o2 && (u2 = ve({ trace: false, ..."object" == typeof o2 && o2 }));
    const _2 = /* @__PURE__ */ ((e3) => function(t3) {
      const { autoBatch: r3 = true } = t3 ?? {};
      let n3 = new ke(e3);
      return r3 && n3.push(Te("object" == typeof r3 ? r3 : void 0)), n3;
    })((0, he.Tw)(...l2));
    const d2 = u2(..."function" == typeof s2 ? s2(_2) : _2());
    return (0, he.y$)(c2, a2, d2);
  }
  function Re(e2) {
    const t2 = {}, r2 = [];
    let n2;
    const o2 = { addCase(e3, r3) {
      const n3 = "string" == typeof e3 ? e3 : e3.type;
      if (!n3) throw new Error(Tt(28));
      if (n3 in t2) throw new Error(Tt(29));
      return t2[n3] = r3, o2;
    }, addAsyncThunk(e3, n3) {
      return n3.pending && (t2[e3.pending.type] = n3.pending), n3.rejected && (t2[e3.rejected.type] = n3.rejected), n3.fulfilled && (t2[e3.fulfilled.type] = n3.fulfilled), n3.settled && r2.push({ matcher: e3.settled, reducer: n3.settled }), o2;
    }, addMatcher(e3, t3) {
      return r2.push({ matcher: e3, reducer: t3 }), o2;
    }, addDefaultCase(e3) {
      return n2 = e3, o2;
    } };
    return e2(o2), [t2, r2, n2];
  }
  function Oe(e2, t2) {
    let r2, [n2, o2, i2] = Re(t2);
    if ("function" == typeof e2) r2 = () => Se(e2());
    else {
      const t3 = Se(e2);
      r2 = () => t3;
    }
    function a2(e3 = r2(), t3) {
      let a3 = [n2[t3.type], ...o2.filter((({ matcher: e4 }) => e4(t3))).map((({ reducer: e4 }) => e4))];
      return 0 === a3.filter(((e4) => !!e4)).length && (a3 = [i2]), a3.reduce(((e4, r3) => {
        if (r3) {
          if (h(e4)) {
            const n3 = r3(e4, t3);
            return void 0 === n3 ? e4 : n3;
          }
          if (m(e4)) return fe(e4, ((e5) => r3(e5, t3)));
          {
            const n3 = r3(e4, t3);
            if (void 0 === n3) {
              if (null === e4) return e4;
              throw Error("A case reducer on a non-draftable value must not return undefined");
            }
            return n3;
          }
        }
        return e4;
      }), e3);
    }
    return a2.getInitialState = r2, a2;
  }
  var Pe = (e2, t2) => be(e2) ? e2.match(t2) : e2(t2);
  function Ie(...e2) {
    return (t2) => e2.some(((e3) => Pe(e3, t2)));
  }
  function Me(e2, t2) {
    if (!e2 || !e2.meta) return false;
    const r2 = "string" == typeof e2.meta.requestId, n2 = t2.indexOf(e2.meta.requestStatus) > -1;
    return r2 && n2;
  }
  function Ne(e2) {
    return "function" == typeof e2[0] && "pending" in e2[0] && "fulfilled" in e2[0] && "rejected" in e2[0];
  }
  function Fe(...e2) {
    return 0 === e2.length ? (e3) => Me(e3, ["fulfilled"]) : Ne(e2) ? Ie(...e2.map(((e3) => e3.fulfilled))) : Fe()(e2[0]);
  }
  var De = (e2 = 21) => {
    let t2 = "", r2 = e2;
    for (; r2--; ) t2 += "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[64 * Math.random() | 0];
    return t2;
  }, je = ["name", "message", "stack", "code"], Le = class {
    constructor(e2, t2) {
      this.payload = e2, this.meta = t2;
    }
    payload;
    meta;
    _type;
  }, We = class {
    constructor(e2, t2) {
      this.payload = e2, this.meta = t2;
    }
    payload;
    meta;
    _type;
  }, ze = (e2) => {
    if ("object" == typeof e2 && null !== e2) {
      const t2 = {};
      for (const r2 of je) "string" == typeof e2[r2] && (t2[r2] = e2[r2]);
      return t2;
    }
    return { message: String(e2) };
  }, He = "External signal was aborted", qe = (() => {
    function e2(e3, t2, r2) {
      const n2 = we(e3 + "/fulfilled", ((e4, t3, r3, n3) => ({ payload: e4, meta: { ...n3 || {}, arg: r3, requestId: t3, requestStatus: "fulfilled" } }))), o2 = we(e3 + "/pending", ((e4, t3, r3) => ({ payload: void 0, meta: { ...r3 || {}, arg: t3, requestId: e4, requestStatus: "pending" } }))), i2 = we(e3 + "/rejected", ((e4, t3, n3, o3, i3) => ({ payload: o3, error: (r2 && r2.serializeError || ze)(e4 || "Rejected"), meta: { ...i3 || {}, arg: n3, requestId: t3, rejectedWithValue: !!o3, requestStatus: "rejected", aborted: "AbortError" === e4?.name, condition: "ConditionError" === e4?.name } })));
      return Object.assign((function(e4, { signal: a2 } = {}) {
        return (s2, c2, l2) => {
          const u2 = r2?.idGenerator ? r2.idGenerator(e4) : De(), _2 = new AbortController();
          let d2, p2;
          function f2(e5) {
            p2 = e5, _2.abort();
          }
          a2 && (a2.aborted ? f2(He) : a2.addEventListener("abort", (() => f2(He)), { once: true }));
          const h2 = (async function() {
            let a3;
            try {
              let i3 = r2?.condition?.(e4, { getState: c2, extra: l2 });
              if (null !== (h3 = i3) && "object" == typeof h3 && "function" == typeof h3.then && (i3 = await i3), false === i3 || _2.signal.aborted) throw { name: "ConditionError", message: "Aborted due to condition callback returning false." };
              const m2 = new Promise(((e5, t3) => {
                d2 = () => {
                  t3({ name: "AbortError", message: p2 || "Aborted" });
                }, _2.signal.addEventListener("abort", d2, { once: true });
              }));
              s2(o2(u2, e4, r2?.getPendingMeta?.({ requestId: u2, arg: e4 }, { getState: c2, extra: l2 }))), a3 = await Promise.race([m2, Promise.resolve(t2(e4, { dispatch: s2, getState: c2, extra: l2, requestId: u2, signal: _2.signal, abort: f2, rejectWithValue: (e5, t3) => new Le(e5, t3), fulfillWithValue: (e5, t3) => new We(e5, t3) })).then(((t3) => {
                if (t3 instanceof Le) throw t3;
                return t3 instanceof We ? n2(t3.payload, u2, e4, t3.meta) : n2(t3, u2, e4);
              }))]);
            } catch (t3) {
              a3 = t3 instanceof Le ? i2(null, u2, e4, t3.payload, t3.meta) : i2(t3, u2, e4);
            } finally {
              d2 && _2.signal.removeEventListener("abort", d2);
            }
            var h3;
            return r2 && !r2.dispatchConditionRejection && i2.match(a3) && a3.meta.condition || s2(a3), a3;
          })();
          return Object.assign(h2, { abort: f2, requestId: u2, arg: e4, unwrap() {
            return h2.then(Ue);
          } });
        };
      }), { pending: o2, rejected: i2, fulfilled: n2, settled: Ie(i2, n2), typePrefix: e3 });
    }
    return e2.withTypes = () => e2, e2;
  })();
  function Ue(e2) {
    if (e2.meta && e2.meta.rejectedWithValue) throw e2.payload;
    if (e2.error) throw e2.error;
    return e2.payload;
  }
  var Be = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
  function $e(e2, t2) {
    return `${e2}/${t2}`;
  }
  function Ge({ creators: e2 } = {}) {
    const t2 = e2?.asyncThunk?.[Be];
    return function(e3) {
      const { name: r2, reducerPath: n2 = r2 } = e3;
      if (!r2) throw new Error(Tt(11));
      const o2 = ("function" == typeof e3.reducers ? e3.reducers((function() {
        function e4(e5, t3) {
          return { _reducerDefinitionType: "asyncThunk", payloadCreator: e5, ...t3 };
        }
        return e4.withTypes = () => e4, { reducer(e5) {
          return Object.assign({ [e5.name](...t3) {
            return e5(...t3);
          } }[e5.name], { _reducerDefinitionType: "reducer" });
        }, preparedReducer(e5, t3) {
          return { _reducerDefinitionType: "reducerWithPrepare", prepare: e5, reducer: t3 };
        }, asyncThunk: e4 };
      })()) : e3.reducers) || {}, i2 = Object.keys(o2), a2 = { sliceCaseReducersByName: {}, sliceCaseReducersByType: {}, actionCreators: {}, sliceMatchers: [] }, s2 = { addCase(e4, t3) {
        const r3 = "string" == typeof e4 ? e4 : e4.type;
        if (!r3) throw new Error(Tt(12));
        if (r3 in a2.sliceCaseReducersByType) throw new Error(Tt(13));
        return a2.sliceCaseReducersByType[r3] = t3, s2;
      }, addMatcher(e4, t3) {
        return a2.sliceMatchers.push({ matcher: e4, reducer: t3 }), s2;
      }, exposeAction(e4, t3) {
        return a2.actionCreators[e4] = t3, s2;
      }, exposeCaseReducer(e4, t3) {
        return a2.sliceCaseReducersByName[e4] = t3, s2;
      } };
      function c2() {
        const [t3 = {}, r3 = [], n3] = "function" == typeof e3.extraReducers ? Re(e3.extraReducers) : [e3.extraReducers], o3 = { ...t3, ...a2.sliceCaseReducersByType };
        return Oe(e3.initialState, ((e4) => {
          for (let t4 in o3) e4.addCase(t4, o3[t4]);
          for (let t4 of a2.sliceMatchers) e4.addMatcher(t4.matcher, t4.reducer);
          for (let t4 of r3) e4.addMatcher(t4.matcher, t4.reducer);
          n3 && e4.addDefaultCase(n3);
        }));
      }
      i2.forEach(((n3) => {
        const i3 = o2[n3], a3 = { reducerName: n3, type: $e(r2, n3), createNotation: "function" == typeof e3.reducers };
        !(function(e4) {
          return "asyncThunk" === e4._reducerDefinitionType;
        })(i3) ? (function({ type: e4, reducerName: t3, createNotation: r3 }, n4, o3) {
          let i4, a4;
          if ("reducer" in n4) {
            if (r3 && !(function(e5) {
              return "reducerWithPrepare" === e5._reducerDefinitionType;
            })(n4)) throw new Error(Tt(17));
            i4 = n4.reducer, a4 = n4.prepare;
          } else i4 = n4;
          o3.addCase(e4, i4).exposeCaseReducer(t3, i4).exposeAction(t3, a4 ? we(e4, a4) : we(e4));
        })(a3, i3, s2) : (function({ type: e4, reducerName: t3 }, r3, n4, o3) {
          if (!o3) throw new Error(Tt(18));
          const { payloadCreator: i4, fulfilled: a4, pending: s3, rejected: c3, settled: l3, options: u3 } = r3, _3 = o3(e4, i4, u3);
          n4.exposeAction(t3, _3), a4 && n4.addCase(_3.fulfilled, a4);
          s3 && n4.addCase(_3.pending, s3);
          c3 && n4.addCase(_3.rejected, c3);
          l3 && n4.addMatcher(_3.settled, l3);
          n4.exposeCaseReducer(t3, { fulfilled: a4 || Ke, pending: s3 || Ke, rejected: c3 || Ke, settled: l3 || Ke });
        })(a3, i3, s2, t2);
      }));
      const l2 = (e4) => e4, u2 = /* @__PURE__ */ new Map(), _2 = /* @__PURE__ */ new WeakMap();
      let d2;
      function p2(e4, t3) {
        return d2 || (d2 = c2()), d2(e4, t3);
      }
      function f2() {
        return d2 || (d2 = c2()), d2.getInitialState();
      }
      function h2(t3, r3 = false) {
        function n3(e4) {
          let o4 = e4[t3];
          return void 0 === o4 && r3 && (o4 = xe(_2, n3, f2)), o4;
        }
        function o3(t4 = l2) {
          const n4 = xe(u2, r3, (() => /* @__PURE__ */ new WeakMap()));
          return xe(n4, t4, (() => {
            const n5 = {};
            for (const [o4, i3] of Object.entries(e3.selectors ?? {})) n5[o4] = Ve(i3, t4, (() => xe(_2, t4, f2)), r3);
            return n5;
          }));
        }
        return { reducerPath: t3, getSelectors: o3, get selectors() {
          return o3(n3);
        }, selectSlice: n3 };
      }
      const m2 = { name: r2, reducer: p2, actions: a2.actionCreators, caseReducers: a2.sliceCaseReducersByName, getInitialState: f2, ...h2(n2), injectInto(e4, { reducerPath: t3, ...r3 } = {}) {
        const o3 = t3 ?? n2;
        return e4.inject({ reducerPath: o3, reducer: p2 }, r3), { ...m2, ...h2(o3, true) };
      } };
      return m2;
    };
  }
  function Ve(e2, t2, r2, n2) {
    function o2(o3, ...i2) {
      let a2 = t2(o3);
      return void 0 === a2 && n2 && (a2 = r2()), e2(a2, ...i2);
    }
    return o2.unwrapped = e2, o2;
  }
  var Ye = Ge();
  function Ke() {
  }
  var Xe = "listener", Je = "completed", Qe = "cancelled", Ze = `task-${Qe}`, et = `task-${Je}`, tt = `${Xe}-${Qe}`, rt = `${Xe}-${Je}`, nt = class {
    constructor(e2) {
      this.code = e2, this.message = `task ${Qe} (reason: ${e2})`;
    }
    code;
    name = "TaskAbortError";
    message;
  }, ot = (e2, t2) => {
    if ("function" != typeof e2) throw new TypeError(Tt(32));
  }, it = () => {
  }, at = (e2, t2 = it) => (e2.catch(t2), e2), st = (e2, t2) => (e2.addEventListener("abort", t2, { once: true }), () => e2.removeEventListener("abort", t2)), ct = (e2) => {
    if (e2.aborted) throw new nt(e2.reason);
  };
  function lt(e2, t2) {
    let r2 = it;
    return new Promise(((n2, o2) => {
      const i2 = () => o2(new nt(e2.reason));
      e2.aborted ? i2() : (r2 = st(e2, i2), t2.finally((() => r2())).then(n2, o2));
    })).finally((() => {
      r2 = it;
    }));
  }
  var ut = (e2) => (t2) => at(lt(e2, t2).then(((t3) => (ct(e2), t3)))), _t = (e2) => {
    const t2 = ut(e2);
    return (e3) => t2(new Promise(((t3) => setTimeout(t3, e3))));
  }, { assign: dt } = Object, pt = {}, ft = "listenerMiddleware", ht = (e2, t2) => (r2, n2) => {
    ot(r2);
    const o2 = new AbortController();
    var i2;
    i2 = o2, st(e2, (() => i2.abort(e2.reason)));
    const a2 = (async (e3, t3) => {
      try {
        return await Promise.resolve(), { status: "ok", value: await e3() };
      } catch (e4) {
        return { status: e4 instanceof nt ? "cancelled" : "rejected", error: e4 };
      } finally {
        t3?.();
      }
    })((async () => {
      ct(e2), ct(o2.signal);
      const t3 = await r2({ pause: ut(o2.signal), delay: _t(o2.signal), signal: o2.signal });
      return ct(o2.signal), t3;
    }), (() => o2.abort(et)));
    return n2?.autoJoin && t2.push(a2.catch(it)), { result: ut(e2)(a2), cancel() {
      o2.abort(Ze);
    } };
  }, mt = (e2, t2) => (r2, n2) => at((async (r3, n3) => {
    ct(t2);
    let o2 = () => {
    };
    const i2 = [new Promise(((t3, n4) => {
      let i3 = e2({ predicate: r3, effect: (e3, r4) => {
        r4.unsubscribe(), t3([e3, r4.getState(), r4.getOriginalState()]);
      } });
      o2 = () => {
        i3(), n4();
      };
    }))];
    null != n3 && i2.push(new Promise(((e3) => setTimeout(e3, n3, null))));
    try {
      const e3 = await lt(t2, Promise.race(i2));
      return ct(t2), e3;
    } finally {
      o2();
    }
  })(r2, n2)), yt = (e2) => {
    let { type: t2, actionCreator: r2, matcher: n2, predicate: o2, effect: i2 } = e2;
    if (t2) o2 = we(t2).match;
    else if (r2) t2 = r2.type, o2 = r2.match;
    else if (n2) o2 = n2;
    else if (!o2) throw new Error(Tt(21));
    return ot(i2), { predicate: o2, type: t2, effect: i2 };
  }, gt = dt(((e2) => {
    const { type: t2, predicate: r2, effect: n2 } = yt(e2);
    return { id: De(), effect: n2, type: t2, predicate: r2, pending: /* @__PURE__ */ new Set(), unsubscribe: () => {
      throw new Error(Tt(22));
    } };
  }), { withTypes: () => gt }), vt = (e2, t2) => {
    const { type: r2, effect: n2, predicate: o2 } = yt(t2);
    return Array.from(e2.values()).find(((e3) => ("string" == typeof r2 ? e3.type === r2 : e3.predicate === o2) && e3.effect === n2));
  }, bt = (e2) => {
    e2.pending.forEach(((e3) => {
      e3.abort(tt);
    }));
  }, wt = (e2, t2, r2) => {
    try {
      e2(t2, r2);
    } catch (e3) {
      setTimeout((() => {
        throw e3;
      }), 0);
    }
  }, kt = dt(we(`${ft}/add`), { withTypes: () => kt }), St = we(`${ft}/removeAll`), xt = dt(we(`${ft}/remove`), { withTypes: () => xt }), Ct = (...e2) => {
    console.error(`${ft}/error`, ...e2);
  }, Et = (e2 = {}) => {
    const t2 = /* @__PURE__ */ new Map(), r2 = /* @__PURE__ */ new Map(), { extra: n2, onError: o2 = Ct } = e2;
    ot(o2);
    const i2 = (e3) => ((e4) => (e4.unsubscribe = () => t2.delete(e4.id), t2.set(e4.id, e4), (t3) => {
      e4.unsubscribe(), t3?.cancelActive && bt(e4);
    }))(vt(t2, e3) ?? gt(e3));
    dt(i2, { withTypes: () => i2 });
    const a2 = (e3) => {
      const r3 = vt(t2, e3);
      return r3 && (r3.unsubscribe(), e3.cancelActive && bt(r3)), !!r3;
    };
    dt(a2, { withTypes: () => a2 });
    const s2 = async (e3, a3, s3, c3) => {
      const l2 = new AbortController(), u2 = mt(i2, l2.signal), _2 = [];
      try {
        e3.pending.add(l2), ((e4) => {
          const t3 = r2.get(e4) ?? 0;
          r2.set(e4, t3 + 1);
        })(e3), await Promise.resolve(e3.effect(a3, dt({}, s3, { getOriginalState: c3, condition: (e4, t3) => u2(e4, t3).then(Boolean), take: u2, delay: _t(l2.signal), pause: ut(l2.signal), extra: n2, signal: l2.signal, fork: ht(l2.signal, _2), unsubscribe: e3.unsubscribe, subscribe: () => {
          t2.set(e3.id, e3);
        }, cancelActiveListeners: () => {
          e3.pending.forEach(((e4, t3, r3) => {
            e4 !== l2 && (e4.abort(tt), r3.delete(e4));
          }));
        }, cancel: () => {
          l2.abort(tt), e3.pending.delete(l2);
        }, throwIfCancelled: () => {
          ct(l2.signal);
        } })));
      } catch (e4) {
        e4 instanceof nt || wt(o2, e4, { raisedBy: "effect" });
      } finally {
        await Promise.all(_2), l2.abort(rt), ((e4) => {
          const t3 = r2.get(e4) ?? 1;
          1 === t3 ? r2.delete(e4) : r2.set(e4, t3 - 1);
        })(e3), e3.pending.delete(l2);
      }
    }, c2 = /* @__PURE__ */ ((e3, t3) => () => {
      for (const e4 of t3.keys()) bt(e4);
      e3.clear();
    })(t2, r2);
    return { middleware: (e3) => (r3) => (n3) => {
      if (!(0, he.ve)(n3)) return r3(n3);
      if (kt.match(n3)) return i2(n3.payload);
      if (St.match(n3)) return void c2();
      if (xt.match(n3)) return a2(n3.payload);
      let l2 = e3.getState();
      const u2 = () => {
        if (l2 === pt) throw new Error(Tt(23));
        return l2;
      };
      let _2;
      try {
        if (_2 = r3(n3), t2.size > 0) {
          const r4 = e3.getState(), i3 = Array.from(t2.values());
          for (const t3 of i3) {
            let i4 = false;
            try {
              i4 = t3.predicate(n3, r4, l2);
            } catch (e4) {
              i4 = false, wt(o2, e4, { raisedBy: "predicate" });
            }
            i4 && s2(t3, n3, e3, u2);
          }
        }
      } finally {
        l2 = pt;
      }
      return _2;
    }, startListening: i2, stopListening: a2, clearListeners: c2 };
  };
  function Tt(e2) {
    return `Minified Redux Toolkit error #${e2}; visit https://redux-toolkit.js.org/Errors?code=${e2} for the full message or use the non-minified dev environment for full errors. `;
  }
}, 8120(e, t, r) {
  "use strict";
  r.d(t, { Mz: () => l });
  function n(e2, t2 = "expected a function, instead received " + typeof e2) {
    if ("function" != typeof e2) throw new TypeError(t2);
  }
  var o = (e2) => Array.isArray(e2) ? e2 : [e2];
  function i(e2) {
    const t2 = Array.isArray(e2[0]) ? e2[0] : e2;
    return (function(e3, t3 = "expected all items to be functions, instead received the following types: ") {
      if (!e3.every(((e4) => "function" == typeof e4))) {
        const r2 = e3.map(((e4) => "function" == typeof e4 ? `function ${e4.name || "unnamed"}()` : typeof e4)).join(", ");
        throw new TypeError(`${t3}[${r2}]`);
      }
    })(t2, "createSelector expects all input-selectors to be functions, but received the following types: "), t2;
  }
  /* @__PURE__ */ Symbol(), Object.getPrototypeOf({});
  var a = "undefined" != typeof WeakRef ? WeakRef : class {
    constructor(e2) {
      this.value = e2;
    }
    deref() {
      return this.value;
    }
  };
  function s(e2, t2 = {}) {
    let r2 = { s: 0, v: void 0, o: null, p: null };
    const { resultEqualityCheck: n2 } = t2;
    let o2, i2 = 0;
    function s2() {
      let t3 = r2;
      const { length: s3 } = arguments;
      for (let e3 = 0, r3 = s3; e3 < r3; e3++) {
        const r4 = arguments[e3];
        if ("function" == typeof r4 || "object" == typeof r4 && null !== r4) {
          let e4 = t3.o;
          null === e4 && (t3.o = e4 = /* @__PURE__ */ new WeakMap());
          const n3 = e4.get(r4);
          void 0 === n3 ? (t3 = { s: 0, v: void 0, o: null, p: null }, e4.set(r4, t3)) : t3 = n3;
        } else {
          let e4 = t3.p;
          null === e4 && (t3.p = e4 = /* @__PURE__ */ new Map());
          const n3 = e4.get(r4);
          void 0 === n3 ? (t3 = { s: 0, v: void 0, o: null, p: null }, e4.set(r4, t3)) : t3 = n3;
        }
      }
      const c2 = t3;
      let l2;
      if (1 === t3.s) l2 = t3.v;
      else if (l2 = e2.apply(null, arguments), i2++, n2) {
        const e3 = o2?.deref?.() ?? o2;
        null != e3 && n2(e3, l2) && (l2 = e3, 0 !== i2 && i2--);
        o2 = "object" == typeof l2 && null !== l2 || "function" == typeof l2 ? new a(l2) : l2;
      }
      return c2.s = 1, c2.v = l2, l2;
    }
    return s2.clearCache = () => {
      r2 = { s: 0, v: void 0, o: null, p: null }, s2.resetResultsCount();
    }, s2.resultsCount = () => i2, s2.resetResultsCount = () => {
      i2 = 0;
    }, s2;
  }
  function c(e2, ...t2) {
    const r2 = "function" == typeof e2 ? { memoize: e2, memoizeOptions: t2 } : e2, a2 = (...e3) => {
      let t3, a3 = 0, c2 = 0, l2 = {}, u2 = e3.pop();
      "object" == typeof u2 && (l2 = u2, u2 = e3.pop()), n(u2, `createSelector expects an output function after the inputs, but received: [${typeof u2}]`);
      const _ = { ...r2, ...l2 }, { memoize: d, memoizeOptions: p = [], argsMemoize: f = s, argsMemoizeOptions: h = [], devModeChecks: m = {} } = _, y = o(p), g = o(h), v = i(e3), b = d((function() {
        return a3++, u2.apply(null, arguments);
      }), ...y);
      const w = f((function() {
        c2++;
        const e4 = (function(e5, t4) {
          const r3 = [], { length: n2 } = e5;
          for (let o2 = 0; o2 < n2; o2++) r3.push(e5[o2].apply(null, t4));
          return r3;
        })(v, arguments);
        return t3 = b.apply(null, e4), t3;
      }), ...g);
      return Object.assign(w, { resultFunc: u2, memoizedResultFunc: b, dependencies: v, dependencyRecomputations: () => c2, resetDependencyRecomputations: () => {
        c2 = 0;
      }, lastResult: () => t3, recomputations: () => a3, resetRecomputations: () => {
        a3 = 0;
      }, memoize: d, argsMemoize: f });
    };
    return Object.assign(a2, { withTypes: () => a2 }), a2;
  }
  var l = c(s), u = Object.assign(((e2, t2 = l) => {
    !(function(e3, t3 = "expected an object, instead received " + typeof e3) {
      if ("object" != typeof e3) throw new TypeError(t3);
    })(e2, "createStructuredSelector expects first argument to be an object where each property is a selector, instead received a " + typeof e2);
    const r2 = Object.keys(e2);
    return t2(r2.map(((t3) => e2[t3])), ((...e3) => e3.reduce(((e4, t3, n2) => (e4[r2[n2]] = t3, e4)), {})));
  }), { withTypes: () => u });
}, 82513(e, t, r) {
  "use strict";
  r.d(t, { G: () => EventSource });
  class ParseError extends Error {
    constructor(e2, t2) {
      super(e2), this.name = "ParseError", this.type = t2.type, this.field = t2.field, this.value = t2.value, this.line = t2.line;
    }
  }
  function n(e2) {
  }
  function o(e2) {
    if ("function" == typeof e2) throw new TypeError("`callbacks` must be an object, got a function instead. Did you mean `{onEvent: fn}`?");
    const { onEvent: t2 = n, onError: r2 = n, onRetry: o2 = n, onComment: i2 } = e2;
    let a2, s2 = "", c2 = true, l2 = "", u2 = "";
    function _2(e3) {
      if ("" === e3) return l2.length > 0 && t2({ id: a2, event: u2 || void 0, data: l2.endsWith("\n") ? l2.slice(0, -1) : l2 }), a2 = void 0, l2 = "", void (u2 = "");
      if (e3.startsWith(":")) return void (i2 && i2(e3.slice(e3.startsWith(": ") ? 2 : 1)));
      const r3 = e3.indexOf(":");
      if (-1 === r3) d2(e3, "", e3);
      else {
        const t3 = e3.slice(0, r3), n2 = " " === e3[r3 + 1] ? 2 : 1;
        d2(t3, e3.slice(r3 + n2), e3);
      }
    }
    function d2(e3, t3, n2) {
      switch (e3) {
        case "event":
          u2 = t3;
          break;
        case "data":
          l2 = `${l2}${t3}
`;
          break;
        case "id":
          a2 = t3.includes("\0") ? void 0 : t3;
          break;
        case "retry":
          /^\d+$/.test(t3) ? o2(parseInt(t3, 10)) : r2(new ParseError(`Invalid \`retry\` value: "${t3}"`, { type: "invalid-retry", value: t3, line: n2 }));
          break;
        default:
          r2(new ParseError(`Unknown field "${e3.length > 20 ? `${e3.slice(0, 20)}\u2026` : e3}"`, { type: "unknown-field", field: e3, value: t3, line: n2 }));
      }
    }
    return { feed: function(e3) {
      const t3 = c2 ? e3.replace(/^\xEF\xBB\xBF/, "") : e3, [r3, n2] = (function(e4) {
        const t4 = [];
        let r4 = "", n3 = 0;
        for (; n3 < e4.length; ) {
          const o3 = e4.indexOf("\r", n3), i3 = e4.indexOf("\n", n3);
          let a3 = -1;
          if (-1 !== o3 && -1 !== i3 ? a3 = Math.min(o3, i3) : -1 !== o3 ? a3 = o3 === e4.length - 1 ? -1 : o3 : -1 !== i3 && (a3 = i3), -1 === a3) {
            r4 = e4.slice(n3);
            break;
          }
          {
            const r5 = e4.slice(n3, a3);
            t4.push(r5), n3 = a3 + 1, "\r" === e4[n3 - 1] && "\n" === e4[n3] && n3++;
          }
        }
        return [t4, r4];
      })(`${s2}${t3}`);
      for (const e4 of r3) _2(e4);
      s2 = n2, c2 = false;
    }, reset: function(e3 = {}) {
      s2 && e3.consume && _2(s2), c2 = true, a2 = void 0, l2 = "", u2 = "", s2 = "";
    } };
  }
  class ErrorEvent extends Event {
    constructor(e2, t2) {
      var r2, n2;
      super(e2), this.code = null != (r2 = null == t2 ? void 0 : t2.code) ? r2 : void 0, this.message = null != (n2 = null == t2 ? void 0 : t2.message) ? n2 : void 0;
    }
    [/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")](e2, t2, r2) {
      return r2(a(this), t2);
    }
    [/* @__PURE__ */ Symbol.for("Deno.customInspect")](e2, t2) {
      return e2(a(this), t2);
    }
  }
  function i(e2) {
    return e2 instanceof Error ? "errors" in e2 && Array.isArray(e2.errors) ? e2.errors.map(i).join(", ") : "cause" in e2 && e2.cause instanceof Error ? `${e2}: ${i(e2.cause)}` : e2.message : `${e2}`;
  }
  function a(e2) {
    return { type: e2.type, message: e2.message, code: e2.code, defaultPrevented: e2.defaultPrevented, cancelable: e2.cancelable, timeStamp: e2.timeStamp };
  }
  var s, c, l, u, _, d, p, f, h, m, y, g, v, b, w, k, S, x, C, E, T, A, R, O = (e2) => {
    throw TypeError(e2);
  }, P = (e2, t2, r2) => t2.has(e2) || O("Cannot " + r2), I = (e2, t2, r2) => (P(e2, t2, "read from private field"), r2 ? r2.call(e2) : t2.get(e2)), M = (e2, t2, r2) => t2.has(e2) ? O("Cannot add the same private member more than once") : t2 instanceof WeakSet ? t2.add(e2) : t2.set(e2, r2), N = (e2, t2, r2, n2) => (P(e2, t2, "write to private field"), t2.set(e2, r2), r2), F = (e2, t2, r2) => (P(e2, t2, "access private method"), r2);
  class EventSource extends EventTarget {
    constructor(e2, t2) {
      var r2, n2;
      super(), M(this, b), this.CONNECTING = 0, this.OPEN = 1, this.CLOSED = 2, M(this, s), M(this, c), M(this, l), M(this, u), M(this, _), M(this, d), M(this, p), M(this, f, null), M(this, h), M(this, m), M(this, y, null), M(this, g, null), M(this, v, null), M(this, k, (async (e3) => {
        var t3;
        I(this, m).reset();
        const { body: r3, redirected: n3, status: o2, headers: i2 } = e3;
        if (204 === o2) return F(this, b, T).call(this, "Server sent HTTP 204, not reconnecting", 204), void this.close();
        if (N(this, l, n3 ? new URL(e3.url) : void 0), 200 !== o2) return void F(this, b, T).call(this, `Non-200 status code (${o2})`, o2);
        if (!(i2.get("content-type") || "").startsWith("text/event-stream")) return void F(this, b, T).call(this, 'Invalid content type, expected "text/event-stream"', o2);
        if (I(this, s) === this.CLOSED) return;
        N(this, s, this.OPEN);
        const a2 = new Event("open");
        if (null == (t3 = I(this, v)) || t3.call(this, a2), this.dispatchEvent(a2), "object" != typeof r3 || !r3 || !("getReader" in r3)) return F(this, b, T).call(this, "Invalid response body, expected a web ReadableStream", o2), void this.close();
        const c2 = new TextDecoder(), u2 = r3.getReader();
        let _2 = true;
        do {
          const { done: e4, value: t4 } = await u2.read();
          t4 && I(this, m).feed(c2.decode(t4, { stream: !e4 })), e4 && (_2 = false, I(this, m).reset(), F(this, b, A).call(this));
        } while (_2);
      })), M(this, S, ((e3) => {
        N(this, h, void 0), "AbortError" !== e3.name && "aborted" !== e3.type && F(this, b, A).call(this, i(e3));
      })), M(this, C, ((e3) => {
        "string" == typeof e3.id && N(this, f, e3.id);
        const t3 = new MessageEvent(e3.event || "message", { data: e3.data, origin: I(this, l) ? I(this, l).origin : I(this, c).origin, lastEventId: e3.id || "" });
        I(this, g) && (!e3.event || "message" === e3.event) && I(this, g).call(this, t3), this.dispatchEvent(t3);
      })), M(this, E, ((e3) => {
        N(this, d, e3);
      })), M(this, R, (() => {
        N(this, p, void 0), I(this, s) === this.CONNECTING && F(this, b, w).call(this);
      }));
      try {
        if (e2 instanceof URL) N(this, c, e2);
        else {
          if ("string" != typeof e2) throw new Error("Invalid URL");
          N(this, c, new URL(e2, (function() {
            const e3 = "document" in globalThis ? globalThis.document : void 0;
            return e3 && "object" == typeof e3 && "baseURI" in e3 && "string" == typeof e3.baseURI ? e3.baseURI : void 0;
          })()));
        }
      } catch {
        throw (function(e3) {
          const t3 = globalThis.DOMException;
          return "function" == typeof t3 ? new t3(e3, "SyntaxError") : new SyntaxError(e3);
        })("An invalid or illegal string was specified");
      }
      N(this, m, o({ onEvent: I(this, C), onRetry: I(this, E) })), N(this, s, this.CONNECTING), N(this, d, 3e3), N(this, _, null != (r2 = null == t2 ? void 0 : t2.fetch) ? r2 : globalThis.fetch), N(this, u, null != (n2 = null == t2 ? void 0 : t2.withCredentials) && n2), F(this, b, w).call(this);
    }
    get readyState() {
      return I(this, s);
    }
    get url() {
      return I(this, c).href;
    }
    get withCredentials() {
      return I(this, u);
    }
    get onerror() {
      return I(this, y);
    }
    set onerror(e2) {
      N(this, y, e2);
    }
    get onmessage() {
      return I(this, g);
    }
    set onmessage(e2) {
      N(this, g, e2);
    }
    get onopen() {
      return I(this, v);
    }
    set onopen(e2) {
      N(this, v, e2);
    }
    addEventListener(e2, t2, r2) {
      const n2 = t2;
      super.addEventListener(e2, n2, r2);
    }
    removeEventListener(e2, t2, r2) {
      const n2 = t2;
      super.removeEventListener(e2, n2, r2);
    }
    close() {
      I(this, p) && clearTimeout(I(this, p)), I(this, s) !== this.CLOSED && (I(this, h) && I(this, h).abort(), N(this, s, this.CLOSED), N(this, h, void 0));
    }
  }
  s = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new WeakMap(), _ = /* @__PURE__ */ new WeakMap(), d = /* @__PURE__ */ new WeakMap(), p = /* @__PURE__ */ new WeakMap(), f = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new WeakMap(), m = /* @__PURE__ */ new WeakMap(), y = /* @__PURE__ */ new WeakMap(), g = /* @__PURE__ */ new WeakMap(), v = /* @__PURE__ */ new WeakMap(), b = /* @__PURE__ */ new WeakSet(), w = function() {
    N(this, s, this.CONNECTING), N(this, h, new AbortController()), I(this, _)(I(this, c), F(this, b, x).call(this)).then(I(this, k)).catch(I(this, S));
  }, k = /* @__PURE__ */ new WeakMap(), S = /* @__PURE__ */ new WeakMap(), x = function() {
    var e2;
    const t2 = { mode: "cors", redirect: "follow", headers: { Accept: "text/event-stream", ...I(this, f) ? { "Last-Event-ID": I(this, f) } : void 0 }, cache: "no-store", signal: null == (e2 = I(this, h)) ? void 0 : e2.signal };
    return "window" in globalThis && (t2.credentials = this.withCredentials ? "include" : "same-origin"), t2;
  }, C = /* @__PURE__ */ new WeakMap(), E = /* @__PURE__ */ new WeakMap(), T = function(e2, t2) {
    var r2;
    I(this, s) !== this.CLOSED && N(this, s, this.CLOSED);
    const n2 = new ErrorEvent("error", { code: t2, message: e2 });
    null == (r2 = I(this, y)) || r2.call(this, n2), this.dispatchEvent(n2);
  }, A = function(e2, t2) {
    var r2;
    if (I(this, s) === this.CLOSED) return;
    N(this, s, this.CONNECTING);
    const n2 = new ErrorEvent("error", { code: t2, message: e2 });
    null == (r2 = I(this, y)) || r2.call(this, n2), this.dispatchEvent(n2), N(this, p, setTimeout(I(this, R), I(this, d)));
  }, R = /* @__PURE__ */ new WeakMap(), EventSource.CONNECTING = 0, EventSource.OPEN = 1, EventSource.CLOSED = 2;
}, 97965(e, t, r) {
  "use strict";
  r.d(t, { Kq: () => re, Ng: () => te, wA: () => ce, d4: () => _e, Pj: () => ae });
  var n = () => r(96540), o = r.cw((function(e2, t2) {
    var r2 = n();
    var o2 = "function" == typeof Object.is ? Object.is : function(e3, t3) {
      return e3 === t3 && (0 !== e3 || 1 / e3 == 1 / t3) || e3 != e3 && t3 != t3;
    }, i2 = r2.useSyncExternalStore, a2 = r2.useRef, s2 = r2.useEffect, c2 = r2.useMemo, l2 = r2.useDebugValue;
    t2.useSyncExternalStoreWithSelector = function(e3, t3, r3, n2, u2) {
      var _2 = a2(null);
      if (null === _2.current) {
        var d2 = { hasValue: false, value: null };
        _2.current = d2;
      } else d2 = _2.current;
      _2 = c2((function() {
        function e4(e5) {
          if (!s3) {
            if (s3 = true, i3 = e5, e5 = n2(e5), void 0 !== u2 && d2.hasValue) {
              var t4 = d2.value;
              if (u2(t4, e5)) return a3 = t4;
            }
            return a3 = e5;
          }
          if (t4 = a3, o2(i3, e5)) return t4;
          var r4 = n2(e5);
          return void 0 !== u2 && u2(t4, r4) ? (i3 = e5, t4) : (i3 = e5, a3 = r4);
        }
        var i3, a3, s3 = false, c3 = void 0 === r3 ? null : r3;
        return [function() {
          return e4(t3());
        }, null === c3 ? void 0 : function() {
          return e4(c3());
        }];
      }), [t3, r3, n2, u2]);
      var p2 = i2(e3, _2[0], _2[1]);
      return s2((function() {
        d2.hasValue = true, d2.value = p2;
      }), [p2]), l2(p2), p2;
    };
  })), i = r.cw((function(e2, t2) {
    e2.exports = o();
  }));
  n(), i();
  var a = n().version.startsWith("19"), s = /* @__PURE__ */ Symbol.for(a ? "react.transitional.element" : "react.element"), c = /* @__PURE__ */ Symbol.for("react.portal"), l = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), _ = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), p = /* @__PURE__ */ Symbol.for("react.context"), f = /* @__PURE__ */ Symbol.for("react.forward_ref"), h = /* @__PURE__ */ Symbol.for("react.suspense"), m = /* @__PURE__ */ Symbol.for("react.suspense_list"), y = /* @__PURE__ */ Symbol.for("react.memo"), g = /* @__PURE__ */ Symbol.for("react.lazy"), v = f, b = y;
  function w(e2) {
    if ("object" == typeof e2 && null !== e2) {
      const { $$typeof: t2 } = e2;
      switch (t2) {
        case s:
          switch (e2 = e2.type) {
            case l:
            case _:
            case u:
            case h:
            case m:
              return e2;
            default:
              switch (e2 = e2 && e2.$$typeof) {
                case p:
                case f:
                case g:
                case y:
                case d:
                  return e2;
                default:
                  return t2;
              }
          }
        case c:
          return t2;
      }
    }
  }
  function k(e2, t2, r2, n2, { areStatesEqual: o2, areOwnPropsEqual: i2, areStatePropsEqual: a2 }) {
    let s2, c2, l2, u2, _2, d2 = false;
    function p2(d3, p3) {
      const f2 = !i2(p3, c2), h2 = !o2(d3, s2, p3, c2);
      return s2 = d3, c2 = p3, f2 && h2 ? (l2 = e2(s2, c2), t2.dependsOnOwnProps && (u2 = t2(n2, c2)), _2 = r2(l2, u2, c2), _2) : f2 ? (e2.dependsOnOwnProps && (l2 = e2(s2, c2)), t2.dependsOnOwnProps && (u2 = t2(n2, c2)), _2 = r2(l2, u2, c2), _2) : h2 ? (function() {
        const t3 = e2(s2, c2), n3 = !a2(t3, l2);
        return l2 = t3, n3 && (_2 = r2(l2, u2, c2)), _2;
      })() : _2;
    }
    return function(o3, i3) {
      return d2 ? p2(o3, i3) : (s2 = o3, c2 = i3, l2 = e2(s2, c2), u2 = t2(n2, c2), _2 = r2(l2, u2, c2), d2 = true, _2);
    };
  }
  function S(e2) {
    return function(t2) {
      const r2 = e2(t2);
      function n2() {
        return r2;
      }
      return n2.dependsOnOwnProps = false, n2;
    };
  }
  function x(e2) {
    return e2.dependsOnOwnProps ? Boolean(e2.dependsOnOwnProps) : 1 !== e2.length;
  }
  function C(e2, t2) {
    return function(t3, { displayName: r2 }) {
      const n2 = function(e3, t4) {
        return n2.dependsOnOwnProps ? n2.mapToProps(e3, t4) : n2.mapToProps(e3, void 0);
      };
      return n2.dependsOnOwnProps = true, n2.mapToProps = function(t4, r3) {
        n2.mapToProps = e2, n2.dependsOnOwnProps = x(e2);
        let o2 = n2(t4, r3);
        return "function" == typeof o2 && (n2.mapToProps = o2, n2.dependsOnOwnProps = x(o2), o2 = n2(t4, r3)), o2;
      }, n2;
    };
  }
  function E(e2, t2) {
    return (r2, n2) => {
      throw new Error(`Invalid value of type ${typeof e2} for ${t2} argument when connecting component ${n2.wrappedComponentName}.`);
    };
  }
  function T(e2, t2, r2) {
    return { ...r2, ...e2, ...t2 };
  }
  function A(e2) {
    e2();
  }
  var R = { notify() {
  }, get: () => [] };
  function O(e2, t2) {
    let r2, n2 = R, o2 = 0, i2 = false;
    function a2() {
      l2.onStateChange && l2.onStateChange();
    }
    function s2() {
      o2++, r2 || (r2 = t2 ? t2.addNestedSub(a2) : e2.subscribe(a2), n2 = /* @__PURE__ */ (function() {
        let e3 = null, t3 = null;
        return { clear() {
          e3 = null, t3 = null;
        }, notify() {
          A((() => {
            let t4 = e3;
            for (; t4; ) t4.callback(), t4 = t4.next;
          }));
        }, get() {
          const t4 = [];
          let r3 = e3;
          for (; r3; ) t4.push(r3), r3 = r3.next;
          return t4;
        }, subscribe(r3) {
          let n3 = true;
          const o3 = t3 = { callback: r3, next: null, prev: t3 };
          return o3.prev ? o3.prev.next = o3 : e3 = o3, function() {
            n3 && null !== e3 && (n3 = false, o3.next ? o3.next.prev = o3.prev : t3 = o3.prev, o3.prev ? o3.prev.next = o3.next : e3 = o3.next);
          };
        } };
      })());
    }
    function c2() {
      o2--, r2 && 0 === o2 && (r2(), r2 = void 0, n2.clear(), n2 = R);
    }
    const l2 = { addNestedSub: function(e3) {
      s2();
      const t3 = n2.subscribe(e3);
      let r3 = false;
      return () => {
        r3 || (r3 = true, t3(), c2());
      };
    }, notifyNestedSubs: function() {
      n2.notify();
    }, handleChangeWrapper: a2, isSubscribed: function() {
      return i2;
    }, trySubscribe: function() {
      i2 || (i2 = true, s2());
    }, tryUnsubscribe: function() {
      i2 && (i2 = false, c2());
    }, getListeners: () => n2 };
    return l2;
  }
  var P = (() => !("undefined" == typeof window || void 0 === window.document || void 0 === window.document.createElement))(), I = (() => "undefined" != typeof navigator && "ReactNative" === navigator.product)(), M = (() => P || I ? n().useLayoutEffect : n().useEffect)();
  function N(e2, t2) {
    return e2 === t2 ? 0 !== e2 || 0 !== t2 || 1 / e2 == 1 / t2 : e2 != e2 && t2 != t2;
  }
  function F(e2, t2) {
    if (N(e2, t2)) return true;
    if ("object" != typeof e2 || null === e2 || "object" != typeof t2 || null === t2) return false;
    const r2 = Object.keys(e2), n2 = Object.keys(t2);
    if (r2.length !== n2.length) return false;
    for (let n3 = 0; n3 < r2.length; n3++) if (!Object.prototype.hasOwnProperty.call(t2, r2[n3]) || !N(e2[r2[n3]], t2[r2[n3]])) return false;
    return true;
  }
  var D = { childContextTypes: true, contextType: true, contextTypes: true, defaultProps: true, displayName: true, getDefaultProps: true, getDerivedStateFromError: true, getDerivedStateFromProps: true, mixins: true, propTypes: true, type: true }, j = { name: true, length: true, prototype: true, caller: true, callee: true, arguments: true, arity: true }, L = { $$typeof: true, compare: true, defaultProps: true, displayName: true, propTypes: true, type: true }, W = { [v]: { $$typeof: true, render: true, defaultProps: true, displayName: true, propTypes: true }, [b]: L };
  function z(e2) {
    return w(e2) === y ? L : W[e2.$$typeof] || D;
  }
  var H = Object.defineProperty, q = Object.getOwnPropertyNames, U = Object.getOwnPropertySymbols, B = Object.getOwnPropertyDescriptor, $ = Object.getPrototypeOf, G = Object.prototype;
  function V(e2, t2) {
    if ("string" != typeof t2) {
      if (G) {
        const r3 = $(t2);
        r3 && r3 !== G && V(e2, r3);
      }
      let r2 = q(t2);
      U && (r2 = r2.concat(U(t2)));
      const n2 = z(e2), o2 = z(t2);
      for (let i2 = 0; i2 < r2.length; ++i2) {
        const a2 = r2[i2];
        if (!(j[a2] || o2 && o2[a2] || n2 && n2[a2])) {
          const r3 = B(t2, a2);
          try {
            H(e2, a2, r3);
          } catch (e3) {
          }
        }
      }
    }
    return e2;
  }
  var Y = /* @__PURE__ */ Symbol.for("react-redux-context"), K = "undefined" != typeof globalThis ? globalThis : {};
  function X() {
    if (!n().createContext) return {};
    const e2 = K[Y] ??= /* @__PURE__ */ new Map();
    let t2 = e2.get(n().createContext);
    return t2 || (t2 = n().createContext(null), e2.set(n().createContext, t2)), t2;
  }
  var J = X(), Q = [null, null];
  function Z(e2, t2, r2, n2, o2, i2) {
    e2.current = n2, r2.current = false, o2.current && (o2.current = null, i2());
  }
  function ee(e2, t2) {
    return e2 === t2;
  }
  var te = function(e2, t2, r2, { pure: o2, areStatesEqual: i2 = ee, areOwnPropsEqual: a2 = F, areStatePropsEqual: s2 = F, areMergedPropsEqual: c2 = F, forwardRef: l2 = false, context: u2 = J } = {}) {
    const _2 = u2, d2 = (function(e3) {
      return e3 ? "function" == typeof e3 ? C(e3) : E(e3, "mapStateToProps") : S((() => ({})));
    })(e2), p2 = (function(e3) {
      return e3 && "object" == typeof e3 ? S(((t3) => (function(e4, t4) {
        const r3 = {};
        for (const n2 in e4) {
          const o3 = e4[n2];
          "function" == typeof o3 && (r3[n2] = (...e5) => t4(o3(...e5)));
        }
        return r3;
      })(e3, t3))) : e3 ? "function" == typeof e3 ? C(e3) : E(e3, "mapDispatchToProps") : S(((e4) => ({ dispatch: e4 })));
    })(t2), f2 = (function(e3) {
      return e3 ? "function" == typeof e3 ? /* @__PURE__ */ (function(e4) {
        return function(t3, { displayName: r3, areMergedPropsEqual: n2 }) {
          let o3, i3 = false;
          return function(t4, r4, a3) {
            const s3 = e4(t4, r4, a3);
            return i3 ? n2(s3, o3) || (o3 = s3) : (i3 = true, o3 = s3), o3;
          };
        };
      })(e3) : E(e3, "mergeProps") : () => T;
    })(r2), h2 = Boolean(e2);
    return (e3) => {
      const t3 = e3.displayName || e3.name || "Component", r3 = `Connect(${t3})`, o3 = { shouldHandleStateChanges: h2, displayName: r3, wrappedComponentName: t3, WrappedComponent: e3, initMapStateToProps: d2, initMapDispatchToProps: p2, initMergeProps: f2, areStatesEqual: i2, areStatePropsEqual: s2, areOwnPropsEqual: a2, areMergedPropsEqual: c2 };
      function u3(t4) {
        const [r4, i3, a3] = n().useMemo((() => {
          const { reactReduxForwardedRef: e4, ...r5 } = t4;
          return [t4.context, e4, r5];
        }), [t4]), s3 = n().useMemo((() => _2), [r4, _2]), c3 = n().useContext(s3), l3 = Boolean(t4.store) && Boolean(t4.store.getState) && Boolean(t4.store.dispatch), u4 = Boolean(c3) && Boolean(c3.store);
        const d3 = l3 ? t4.store : c3.store, p3 = u4 ? c3.getServerState : d3.getState, f3 = n().useMemo((() => (function(e4, { initMapStateToProps: t5, initMapDispatchToProps: r5, initMergeProps: n2, ...o4 }) {
          return k(t5(e4, o4), r5(e4, o4), n2(e4, o4), e4, o4);
        })(d3.dispatch, o3)), [d3]), [m3, y2] = n().useMemo((() => {
          if (!h2) return Q;
          const e4 = O(d3, l3 ? void 0 : c3.subscription), t5 = e4.notifyNestedSubs.bind(e4);
          return [e4, t5];
        }), [d3, l3, c3]), g2 = n().useMemo((() => l3 ? c3 : { ...c3, subscription: m3 }), [l3, c3, m3]), v2 = n().useRef(void 0), b2 = n().useRef(a3), w2 = n().useRef(void 0), S2 = n().useRef(false), x2 = n().useRef(false), C2 = n().useRef(void 0);
        M((() => (x2.current = true, () => {
          x2.current = false;
        })), []);
        const E2 = n().useMemo((() => () => w2.current && a3 === b2.current ? w2.current : f3(d3.getState(), a3)), [d3, a3]), T2 = n().useMemo((() => (e4) => m3 ? (function(e5, t5, r5, n2, o4, i4, a4, s4, c4, l4, u5) {
          if (!e5) return () => {
          };
          let _3 = false, d4 = null;
          const p4 = () => {
            if (_3 || !s4.current) return;
            const e6 = t5.getState();
            let r6, p5;
            try {
              r6 = n2(e6, o4.current);
            } catch (e7) {
              p5 = e7, d4 = e7;
            }
            p5 || (d4 = null), r6 === i4.current ? a4.current || l4() : (i4.current = r6, c4.current = r6, a4.current = true, u5());
          };
          return r5.onStateChange = p4, r5.trySubscribe(), p4(), () => {
            if (_3 = true, r5.tryUnsubscribe(), r5.onStateChange = null, d4) throw d4;
          };
        })(h2, d3, m3, f3, b2, v2, S2, x2, w2, y2, e4) : () => {
        }), [m3]);
        var A2, R2, P2;
        let I2;
        A2 = Z, R2 = [b2, v2, S2, a3, w2, y2], M((() => A2(...R2)), P2);
        try {
          I2 = n().useSyncExternalStore(T2, E2, p3 ? () => f3(p3(), a3) : E2);
        } catch (e4) {
          throw C2.current && (e4.message += `
The error may be correlated with this previous error:
${C2.current.stack}

`), e4;
        }
        M((() => {
          C2.current = void 0, w2.current = void 0, v2.current = I2;
        }));
        const N2 = n().useMemo((() => n().createElement(e3, { ...I2, ref: i3 })), [i3, e3, I2]);
        return n().useMemo((() => h2 ? n().createElement(s3.Provider, { value: g2 }, N2) : N2), [s3, N2, g2]);
      }
      const m2 = n().memo(u3);
      if (m2.WrappedComponent = e3, m2.displayName = u3.displayName = r3, l2) {
        const t4 = n().forwardRef((function(e4, t5) {
          return n().createElement(m2, { ...e4, reactReduxForwardedRef: t5 });
        }));
        return t4.displayName = r3, t4.WrappedComponent = e3, V(t4, e3);
      }
      return V(m2, e3);
    };
  };
  var re = function(e2) {
    const { children: t2, context: r2, serverState: o2, store: i2 } = e2, a2 = n().useMemo((() => {
      const e3 = O(i2);
      return { store: i2, subscription: e3, getServerState: o2 ? () => o2 : void 0 };
    }), [i2, o2]), s2 = n().useMemo((() => i2.getState()), [i2]);
    M((() => {
      const { subscription: e3 } = a2;
      return e3.onStateChange = e3.notifyNestedSubs, e3.trySubscribe(), s2 !== i2.getState() && e3.notifyNestedSubs(), () => {
        e3.tryUnsubscribe(), e3.onStateChange = void 0;
      };
    }), [a2, s2]);
    const c2 = r2 || J;
    return n().createElement(c2.Provider, { value: a2 }, t2);
  };
  function ne(e2 = J) {
    return function() {
      return n().useContext(e2);
    };
  }
  var oe = ne();
  function ie(e2 = J) {
    const t2 = e2 === J ? oe : ne(e2), r2 = () => {
      const { store: e3 } = t2();
      return e3;
    };
    return Object.assign(r2, { withTypes: () => r2 }), r2;
  }
  var ae = ie();
  function se(e2 = J) {
    const t2 = e2 === J ? ae : ie(e2), r2 = () => t2().dispatch;
    return Object.assign(r2, { withTypes: () => r2 }), r2;
  }
  var ce = se(), le = (e2, t2) => e2 === t2;
  function ue(e2 = J) {
    const t2 = e2 === J ? oe : ne(e2), r2 = (e3, r3 = {}) => {
      const { equalityFn: i2 = le } = "function" == typeof r3 ? { equalityFn: r3 } : r3;
      const a2 = t2(), { store: s2, subscription: c2, getServerState: l2 } = a2, u2 = (n().useRef(true), n().useCallback({ [e3.name](t3) {
        return e3(t3);
      } }[e3.name], [e3])), _2 = (0, o().useSyncExternalStoreWithSelector)(c2.addNestedSub, s2.getState, l2 || s2.getState, u2, i2);
      return n().useDebugValue(_2), _2;
    };
    return Object.assign(r2, { withTypes: () => r2 }), r2;
  }
  var _e = ue();
}, 14644(e, t, r) {
  "use strict";
  function n(e2) {
    return `Minified Redux error #${e2}; visit https://redux.js.org/Errors?code=${e2} for the full message or use the non-minified dev environment for full errors. `;
  }
  r.d(t, { HY: () => l, Qd: () => s, Tw: () => p, Zz: () => d, ve: () => f, y$: () => c, zH: () => _ });
  var o = (() => "function" == typeof Symbol && Symbol.observable || "@@observable")(), i = () => Math.random().toString(36).substring(7).split("").join("."), a = { INIT: `@@redux/INIT${i()}`, REPLACE: `@@redux/REPLACE${i()}`, PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${i()}` };
  function s(e2) {
    if ("object" != typeof e2 || null === e2) return false;
    let t2 = e2;
    for (; null !== Object.getPrototypeOf(t2); ) t2 = Object.getPrototypeOf(t2);
    return Object.getPrototypeOf(e2) === t2 || null === Object.getPrototypeOf(e2);
  }
  function c(e2, t2, r2) {
    if ("function" != typeof e2) throw new Error(n(2));
    if ("function" == typeof t2 && "function" == typeof r2 || "function" == typeof r2 && "function" == typeof arguments[3]) throw new Error(n(0));
    if ("function" == typeof t2 && void 0 === r2 && (r2 = t2, t2 = void 0), void 0 !== r2) {
      if ("function" != typeof r2) throw new Error(n(1));
      return r2(c)(e2, t2);
    }
    let i2 = e2, l2 = t2, u2 = /* @__PURE__ */ new Map(), _2 = u2, d2 = 0, p2 = false;
    function f2() {
      _2 === u2 && (_2 = /* @__PURE__ */ new Map(), u2.forEach(((e3, t3) => {
        _2.set(t3, e3);
      })));
    }
    function h() {
      if (p2) throw new Error(n(3));
      return l2;
    }
    function m(e3) {
      if ("function" != typeof e3) throw new Error(n(4));
      if (p2) throw new Error(n(5));
      let t3 = true;
      f2();
      const r3 = d2++;
      return _2.set(r3, e3), function() {
        if (t3) {
          if (p2) throw new Error(n(6));
          t3 = false, f2(), _2.delete(r3), u2 = null;
        }
      };
    }
    function y(e3) {
      if (!s(e3)) throw new Error(n(7));
      if (void 0 === e3.type) throw new Error(n(8));
      if ("string" != typeof e3.type) throw new Error(n(17));
      if (p2) throw new Error(n(9));
      try {
        p2 = true, l2 = i2(l2, e3);
      } finally {
        p2 = false;
      }
      return (u2 = _2).forEach(((e4) => {
        e4();
      })), e3;
    }
    y({ type: a.INIT });
    return { dispatch: y, subscribe: m, getState: h, replaceReducer: function(e3) {
      if ("function" != typeof e3) throw new Error(n(10));
      i2 = e3, y({ type: a.REPLACE });
    }, [o]: function() {
      const e3 = m;
      return { subscribe(t3) {
        if ("object" != typeof t3 || null === t3) throw new Error(n(11));
        function r3() {
          const e4 = t3;
          e4.next && e4.next(h());
        }
        r3();
        return { unsubscribe: e3(r3) };
      }, [o]() {
        return this;
      } };
    } };
  }
  function l(e2) {
    const t2 = Object.keys(e2), r2 = {};
    for (let n2 = 0; n2 < t2.length; n2++) {
      const o3 = t2[n2];
      0, "function" == typeof e2[o3] && (r2[o3] = e2[o3]);
    }
    const o2 = Object.keys(r2);
    let i2;
    try {
      !(function(e3) {
        Object.keys(e3).forEach(((t3) => {
          const r3 = e3[t3];
          if (void 0 === r3(void 0, { type: a.INIT })) throw new Error(n(12));
          if (void 0 === r3(void 0, { type: a.PROBE_UNKNOWN_ACTION() })) throw new Error(n(13));
        }));
      })(r2);
    } catch (e3) {
      i2 = e3;
    }
    return function(e3 = {}, t3) {
      if (i2) throw i2;
      let a2 = false;
      const s2 = {};
      for (let i3 = 0; i3 < o2.length; i3++) {
        const c2 = o2[i3], l2 = r2[c2], u2 = e3[c2], _2 = l2(u2, t3);
        if (void 0 === _2) {
          t3 && t3.type;
          throw new Error(n(14));
        }
        s2[c2] = _2, a2 = a2 || _2 !== u2;
      }
      return a2 = a2 || o2.length !== Object.keys(e3).length, a2 ? s2 : e3;
    };
  }
  function u(e2, t2) {
    return function(...r2) {
      return t2(e2.apply(this, r2));
    };
  }
  function _(e2, t2) {
    if ("function" == typeof e2) return u(e2, t2);
    if ("object" != typeof e2 || null === e2) throw new Error(n(16));
    const r2 = {};
    for (const n2 in e2) {
      const o2 = e2[n2];
      "function" == typeof o2 && (r2[n2] = u(o2, t2));
    }
    return r2;
  }
  function d(...e2) {
    return 0 === e2.length ? (e3) => e3 : 1 === e2.length ? e2[0] : e2.reduce(((e3, t2) => (...r2) => e3(t2(...r2))));
  }
  function p(...e2) {
    return (t2) => (r2, o2) => {
      const i2 = t2(r2, o2);
      let a2 = () => {
        throw new Error(n(15));
      };
      const s2 = { getState: i2.getState, dispatch: (e3, ...t3) => a2(e3, ...t3) }, c2 = e2.map(((e3) => e3(s2)));
      return a2 = d(...c2)(i2.dispatch), { ...i2, dispatch: a2 };
    };
  }
  function f(e2) {
    return s(e2) && "type" in e2 && "string" == typeof e2.type;
  }
}, 26765(e) {
  "use strict";
  e.exports = JSON.parse(`{"a_b_testing_feature_description":"Test different message variations and choose the winning variable.","a_b_testing_feature_short_title":"A/B testing","a_b_testing_feature_title":"A/B testing","a_day":"A day","a_few_hours":"A few hours","a_few_minutes":"A few minutes","a_week":"A week","account_ownership_feature_description":"Set an owner for your leads and users so you can auto-assign messages to owners, get alerts, and easily monitor and message accounts.","account_ownership_feature_short_title":"Account ownership","account_ownership_feature_title":"Account ownership","action_templates_feature_description":"Connect Fin to the data sources and systems you use daily\u2014no code required\u2014with ready-made templates for Stripe, Shopify and more.","action_templates_feature_short_title":"Action templates","action_templates_feature_title":"Action templates","active_15m_ago":"Active in the last {minutes}m","active_day_ago":"Active {days}d ago","active_hour_ago":"Active {hours}h ago","active_minute_ago":"Active {minutes}m ago","active_state":"Active","active_week_ago":"Active over 1w ago","activities":"Activities","add_participant":"Add participant","add_person":"Add person","advanced_qualification_feature_description":"Categorize leads based on different rules so you can follow up with each category differently.","advanced_qualification_feature_short_title":"Advanced qualification","advanced_qualification_feature_title":"Advanced qualification","agree_to_privacy_policy":"By chatting with us, you agree to our {privacy_policy}.","ai_answer":"AI Answer","ai_answer_information":"AI Answer, information","ai_autofill_feature_description":"Automatically populate key information from conversations for ticket attributes.","ai_autofill_feature_short_title":"AI Autofill","ai_autofill_feature_title":"AI Autofill","ai_bot":"AI Bot","ai_category_detection_feature_description":"Fin can categorize conversations by topics in order to optimize workflows and streamlining conversation routing to your team.","ai_category_detection_feature_short_title":"AI Category Detection","ai_category_detection_feature_title":"AI Category Detection","ai_compose_feature_description":"Expand replies, rephrase answers, or change tone using AI.","ai_compose_feature_short_title":"AI Compose","ai_compose_feature_title":"AI Compose","ai_compose_my_tone_of_voice_feature_description":"Rewrites replies in your tone of voice based on your previous responses.","ai_compose_my_tone_of_voice_feature_short_title":"AI Compose (my tone of voice)","ai_compose_my_tone_of_voice_feature_title":"AI Compose (my tone of voice)","ai_generated_csat_feature_description":"For the first time ever, you can get CSAT scores across 100% of your customer conversations using AI-generated analysis.","ai_generated_csat_feature_short_title":"CX Score","ai_generated_csat_feature_title":"CX Score","ai_recommendations_feature_description":"Actionable AI-generated recommendations you can approve in one click to improve Fin\u2019s performance.","ai_recommendations_feature_short_title":"AI Recommendations","ai_recommendations_feature_title":"AI Recommendations","ai_summarize_feature_description":"Summarize conversations in the Inbox using AI.","ai_summarize_feature_short_title":"AI Summarize","ai_summarize_feature_title":"AI Summarize","ai_summarize_workflow_feature_description":"Allow teammates to use AI Summarize to summarize conversations in workflows.","ai_summarize_workflow_feature_short_title":"AI Summarize (Workflows)","ai_summarize_workflow_feature_title":"AI Summarize (Workflows)","ai_topics_feature_description":"Automatically categorize all your support conversations into topics and suptopics.","ai_topics_feature_short_title":"AI Topics","ai_topics_feature_title":"AI Topics","alexandria_unauthorized":"You can try sending us a message or logging in at {app_name}","almost_there":"Almost there...","also_in_this_conversation":"Also in this conversation","amazing":"Amazing","animals_nature":"Animals & Nature","answer":"Answer","answer_inspection_feature_description":"See the sources and settings that shape Fin's responses.","answer_inspection_feature_short_title":"Answer inspection","answer_inspection_feature_title":"Answer inspection","answer_is_generated_with_ai":"This answer is based only on content specified by {company_name}. It is AI generated so may not be fully correct.","answer_is_generated_with_ai_may_be_incorrect":"This answer was auto generated using AI. There\u2019s a chance it may not be fully correct.","answer_is_generated_with_ai_sources":"AI answers are generated based on both public and private sources provided by {company_name}.","answer_length_feature_description":"You can choose how long Fin's answers are, from shorter and concise, to longer and more thorough.","answer_length_feature_short_title":"Answer length","answer_length_feature_title":"Answer length","answer_rating_feature_description":"Review and rate each of Fin's answers.","answer_rating_feature_short_title":"Answer rating","answer_rating_feature_title":"Answer rating","app_permissions_feature_description":"Set permissions for who can install, configure, and delete apps.","app_permissions_feature_short_title":"App permissions","app_permissions_feature_title":"App permissions","april_date":"April {date}","article":"article","article_double_author":"By {author_first_name1} and {author_first_name2}","article_multiple_authors":"By {author_first_name1} and {number_of_other_authors} others","article_question":"Did this answer your question?","article_search_hint_text":"Search articles...","article_search_no_results_for_query":"No results for \\"{query}\\"","article_search_search_results":"Search results","article_search_search_results_for_query":"Search results for \\"{query}\\"","article_single_author":"By {author_first_name}","ask_a_question":"Ask a question","ask_a_question_placeholder":"Ask a question\u2026","ask_a_question_with_ellipsis":"Ask a question...","ask_another_question_with_ellipsis":"Ask another question...","ask_anything_placeholder":"Ask anything\u2026","ask_fin_sdr_something_to_start":"Ask Fin a question your customers might ask, to preview its response.","ask_fin_something_to_start":"Ask Fin a question your customers might ask, to preview its response.","ask_our_bot_a_question":"Ask our bot a question","asked_about":"Asked about","assign_and_snooze_conversations_feature_description":"Automatically assign conversations to the right team or teammate.","assign_and_snooze_conversations_feature_short_title":"Assign and snooze conversations","assign_and_snooze_conversations_feature_title":"Assign and snooze conversations","assigned_to_admin":"Assigned to {admin}","attach_images_or_files":"Attach images or files","attachments":"Attachments","attribute_collector_negative":"No","attribute_collector_positive":"Yes","audience_rules_not_applied":"Note: This preview does not apply audience rules","audience_testing_feature_description":"Test how Fin answers vary by audience types.","audience_testing_feature_short_title":"Audience testing","audience_testing_feature_title":"Audience testing","august_date":"August {date}","avatar":"Avatar","avatars":"Avatars","away_state":"Away","bad":"Bad","banner":"banner","banner_messages_feature_description":"Highlight important information with persistent banners in your app or website.","banner_messages_feature_short_title":"Banner messages","banner_messages_feature_title":"Banner messages","basic_chatbots_and_automations_feature_description":"Simple bots and automations for triaging conversations, qualifying leads, and gathering customer information.","basic_chatbots_and_automations_feature_short_title":"Basic automation","basic_chatbots_and_automations_feature_title":"Basic chatbots and automations","batch_testing_feature_description":"Import conversations from your support inbox, other sources to test how ready your content is for Fin.","batch_testing_feature_short_title":"Batch testing","batch_testing_feature_title":"Batch testing","bold":"Bold","book_a_meeting":"Book a meeting","bot":"Bot","bot_answers_instantly":"Bot answers instantly","bot_expectation_text":"Our bot can answer many common questions","bot_is_still_thinking":"Bot is still thinking...","bot_is_thinking":"Bot is thinking...","browse_collections":"Browse collections","bulk_whatsapp_feature_description":"WhatsApp conversations sent via the Outbound section or series, regardless of audience size.","bulk_whatsapp_feature_short_title":"WhatsApp","bulk_whatsapp_feature_title":"Bulk WhatsApp","bulleted_list":"Bulleted list","by_email":"By email","by_web_notification":"By web notification","calendar_back":"Back","calendar_booking_confirmed":"Booking confirmed","calendar_booking_failed_retry":"Booking failed - Retry","calendar_booking_unavailable":"Booking isn't available","calendar_confirm_booking":"Confirm booking","calendar_existing_meeting":"You already have a meeting","calendar_expired":"Calendar expired","calendar_next_month":"Next month","calendar_no_date_selected":"No date selected","calendar_no_times_available":"No times available","calendar_please_try_again":"Please try again.","calendar_previous_month":"Previous month","calendar_select_date":"Select a date","calendar_slot_taken":"That time is no longer available. Please pick another.","calendar_something_went_wrong":"Something went wrong","calendar_try_again":"Please try again.","call_barging_feature_description":"Managers can jump in during a call to help out with customer requests.","call_barging_feature_short_title":"Call barging","call_barging_feature_title":"Call barging","call_csat_feature_description":"Capture customer satisfaction ratings after the call ends.","call_csat_feature_short_title":"Call CSAT","call_csat_feature_title":"Call CSAT","call_live_monitoring_feature_description":"Managers can listen in during a call and coach agents.","call_live_monitoring_feature_short_title":"Call live monitoring","call_live_monitoring_feature_title":"Call live monitoring","call_overflow_feature_description":"Route calls to a secondary team or configure one of our call deflection options.","call_overflow_feature_short_title":"Call overflow","call_overflow_feature_title":"Call overflow","call_wrap_up_time_feature_description":"Set the amount of time agents have after a call to wrap-up before accepting new calls.","call_wrap_up_time_feature_short_title":"Call wrap-up time","call_wrap_up_time_feature_title":"Call wrap-up time","caller_id_feature_description":"Automatically identify the customer and have full context before the call starts.","caller_id_feature_short_title":"Caller ID","caller_id_feature_title":"Caller ID","can_continue_whatsapp":"You can continue your conversation on WhatsApp","cancel":"Cancel","cancel_transcription":"Cancel transcription","cant_load_new_messages":"Can't load new messages","captions":"Captions","carousel_add_to_cart":"Add to cart","carousel_add_to_cart_message":"Can you add {product} to my cart please","channels_category_description":"Deliver conversational support where it works best for your customers.","channels_category_title":"Channels","chat_with":"Chat with {assignee_name}","chat_with_us":"Chat with us","chats_feature_description":"Send one-off messages to specific customers.","chats_feature_short_title":"Chats","chats_feature_title":"Chats","check_later_for_updates":"Check back later for updates.","checklist_card_first_step":"First step","checklist_card_next_step":"Next step","checklist_completed":"Completed","checklist_in_progress_time_remaining_plural":"About {minutes} minutes left","checklist_in_progress_time_remaining_singular":"About 1 minute left","checklist_mark_step_as_complete":"Mark as completed","checklist_not_started_time_remaining_plural":"About {minutes} minutes","checklist_not_started_time_remaining_singular":"About 1 minute","checklist_number_of_steps_plural":"{number_of_steps} steps","checklist_number_of_steps_progress_plural":"{steps_completed} of {total_steps} done","checklist_number_of_steps_progress_singular":"1 of {total_steps} done","checklist_number_of_steps_singular":"1 step","checklist_progress":"Checklist progress: {completedChecklistTasks} of {checklistTasks} tasks completed","checklist_sender_name":"Shared by {name}","checklist_step_action_button":"Step action button","checklist_step_completed":"Completed","checklist_toggle_task_details":"Toggle task details","checklists_feature_description":"In-product message that allows you to deliver contextual and personalized lists of tasks to customers.","checklists_feature_short_title":"Checklists","checklists_feature_title":"Checklists","choose_date":"Choose date","choose_one":"Choose one\u2026","clear":"Clear","clear_all":"Clear All","clear_recording":"Clear recording","clearbit_integration_feature_description":"Use Clearbit data to identify, target, and route website visitors.","clearbit_integration_feature_short_title":"Clearbit integration","clearbit_integration_feature_title":"Clearbit integration","click_open_whatsapp":"Click here to open WhatsApp","click_to_unmute":"Click to unmute","clickable_button":"Clickable button","close":"Close","close_intercom_messenger":"Close Intercom Messenger","code_block":"Code block","code_block_label":"Code","component":"Component","connecting":"Connecting...","contact_support":"Contact support","contact_us":"Contact us","continue_conversation":"Continue conversation","continue_on_whatsapp":"Continue on WhatsApp","continue_the_conversation":"Continue the conversation","continue_whatsapp_instead":"You can continue the conversation on WhatsApp instead.","conversation_card_office_hours_header":"We'll be back online","conversation_card_reply_time_header":"Our usual reply time","conversation_card_reply_time_header_m5":"Usual reply time","conversation_card_unknown_response_time":"We\u2019ll reply as soon as we can","conversation_data_attributes_feature_description":"Categorize all of your conversations for reporting purposes, e.g. by type, urgency, product area etc.","conversation_data_attributes_feature_short_title":"Conversation data attributes","conversation_data_attributes_feature_title":"Conversation data attributes","conversation_has_ended":"Your conversation has ended","conversation_history_feature_description":"Copilot uses your team's past conversation history to give your team the best possible answer.","conversation_history_feature_short_title":"Conversation history","conversation_history_feature_title":"Conversation history","conversation_history_no_recent_text":"Your recent conversations will appear here.","conversation_history_no_recent_title":"No recent conversations","conversation_monitoring_feature_description":"Easily review Fin conversations in real time right within the Inbox.","conversation_monitoring_feature_short_title":"Conversation monitoring","conversation_monitoring_feature_title":"Conversation monitoring","conversation_moved_whatsapp":"Your conversation has moved to WhatsApp","conversation_options":"Conversation options","conversation_overview":"Info","conversation_quality_feature_description":"Quickly identify areas of poor quality across all your support to understand where you need to improve.","conversation_quality_feature_short_title":"AI Insights","conversation_quality_feature_title":"AI Insights","conversation_ratings_feature_description":"Ask your customers for feedback after a conversation is closed.","conversation_ratings_feature_short_title":"Conversation ratings","conversation_ratings_feature_title":"Conversation ratings","conversation_topics_feature_description":"Define a set of keywords and phrases to include (or exclude) and any matching conversation will be automatically added to a topic.","conversation_topics_feature_short_title":"Conversation topics","conversation_topics_feature_title":"Conversation topics","conversations":"Conversations","conversations_empty_state_text":"Previous conversations will be shown here","conversations_portal_card_link_title":"Go to customer portal","conversations_portal_card_title":"Looking for your company\u2019s conversations?","conversations_portal_card_title_restricted":"Looking for your conversations?","conversations_space_title":"Conversations","copilot_category_description":"Increase agent efficiency by 31% with a personal AI assistant in the Inbox.","copilot_category_title":"Copilot","copilot_multilingual_feature_description":"Use Copilot in 45 different languages.","copilot_multilingual_feature_short_title":"Multilingual","copilot_multilingual_feature_title":"Multilingual","copy":"Copy","copy_to_clipboard":"Copy this code block to your clipboard.","couldnt_load_app":"Couldn't load the app.","couldnt_load_apps":"Couldn't load apps.","couldnt_load_content":"Couldn't load the content","count_more":"{count} more","create_a_ticket":"Create a ticket","currently_no_help_articles":"There\u2019s currently no help articles available.","custom_actions_feature_description":"Call external APIs with custom actions.","custom_actions_feature_short_title":"Custom actions","custom_actions_feature_title":"Custom actions","custom_ai_scorecards_feature_description":"Evaluate conversations against your own quality standards and business context.","custom_ai_scorecards_feature_short_title":"Custom AI Scorecards","custom_ai_scorecards_feature_title":"Custom AI Scorecards","custom_answers_feature_description":"Fin can use human-written answers with embedded rich media like maps, external data, and custom actions to give you complete control over exactly how specific, high priority or critical questions should be answered.","custom_answers_feature_short_title":"Custom Answers","custom_answers_feature_title":"Custom Answers","custom_call_reports_feature_description":"Create custom reports to dive deeper into call volume and performance data.","custom_call_reports_feature_short_title":"Custom call reports","custom_call_reports_feature_title":"Custom call reports","custom_emojis":"Custom emojis","custom_events_feature_description":"Track activity and changing data with custom events.","custom_events_feature_short_title":"Custom events","custom_events_feature_title":"Custom events","custom_objects_feature_description":"Bring in business-critical data to power automated Workflows.","custom_objects_feature_short_title":"Custom objects","custom_objects_feature_title":"Custom objects","custom_reports_feature_description":"Create custom reports and build charts using our extensive metric library and chart-building tools.","custom_reports_feature_short_title":"Advanced custom reports","custom_reports_feature_title":"Advanced custom reports","custom_response_delay_0":"Typically replies in a few minutes","custom_response_delay_1":"Typically replies in a few hours","custom_response_delay_2":"Typically replies in a day","custom_response_delay_3":"Typically replies in a week","custom_response_delay_unknown":"Will reply as soon as they can.","custom_roles_feature_description":"Create custom roles to assign consistent permissions to your team.","custom_roles_feature_short_title":"Custom roles","custom_roles_feature_title":"Custom roles","customizable_charts_feature_description":"Customizable charts used to analyze and display data on reports.","customizable_charts_feature_short_title":"Customizable charts","customizable_charts_feature_title":"Customizable charts","customizable_report_layout_feature_description":"Customize your report by resizing visuals and arranging layouts.","customizable_report_layout_feature_short_title":"Customizable report layout","customizable_report_layout_feature_title":"Customizable report layout","customize_launcher_logo_feature_description":"Display your logo on the Messenger launcher.","customize_launcher_logo_feature_short_title":"Customize launcher logo","customize_launcher_logo_feature_title":"Customize launcher logo","customized_greetings_feature_description":"Generate greetings with text to speech or upload custom audio for branded or localized messages.","customized_greetings_feature_short_title":"Customized greetings","customized_greetings_feature_title":"Customized greetings","cx_score_feature_description":"An AI-generated metric that scores the customer experience across all of your conversations.","cx_score_feature_short_title":"CX Score","cx_score_feature_title":"CX Score","data_export_feature_description":"Export Intercom data to a data warehouse.","data_export_feature_short_title":"Data export","data_export_feature_title":"Data export","data_table":"Data table","december_date":"December {date}","dictate":"Dictate","discord_feature_description":"Support customers in Discord servers from the Inbox.","discord_feature_short_title":"Discord","discord_feature_title":"Discord","discovery_launcher":"discovery launcher","discovery_mode_entry_text":"Need help?","dismiss":"Dismiss","dont_show_suggestions":"Don\u2019t show suggestions","download_transcript":"Download transcript","download_transcript_failed":"Couldn\u2019t download the transcript. Please try again.","drag_drop_overlay_subtitle":"They'll be added to your conversation","drag_drop_overlay_title":"Drop files or images here","effectiveness_report_feature_description":"Get insight into your support team's effectiveness and identify inefficiencies.","effectiveness_report_feature_short_title":"Effectiveness report","effectiveness_report_feature_title":"Effectiveness report","email":"Email","email_campaigns_feature_description":"Create and send targeted emails to customers.","email_campaigns_feature_short_title":"Email campaigns","email_campaigns_feature_title":"Email campaigns","emoji_picker":"Emoji picker","empty_conversations":"Messages from the team will be shown here","empty_suggestion_prompt":"No related suggestions","enable_microphone_for_voice_features":"Enable microphone access in your browser settings to use voice features.","enter_fullscreen":"Enter fullscreen","enter_text_placeholder":"Enter text\u2026","enter_your_email":"Enter your email","exit_fullscreen":"Exit fullscreen","expand_header":"Expand header","expanded":"Expanded","expanded_mode_disable":"Collapse window","expanded_mode_enable":"Expand window","expected_response_delay_10800":"under 3 hours","expected_response_delay_120":"under 2 minutes","expected_response_delay_1200":"under 20 minutes","expected_response_delay_14400":"under 4 hours","expected_response_delay_172800":"2 days","expected_response_delay_180":"under 3 minutes","expected_response_delay_1800":"under 30 minutes","expected_response_delay_18000":"under 5 hours","expected_response_delay_21600":"under 6 hours","expected_response_delay_240":"under 4 minutes","expected_response_delay_259200":"3 days","expected_response_delay_300":"under 5 minutes","expected_response_delay_345600":"4 days","expected_response_delay_3600":"under 1 hour","expected_response_delay_43200":"under 12 hours","expected_response_delay_432000":"5 days","expected_response_delay_518400":"6 days","expected_response_delay_60":"under 1 minute","expected_response_delay_600":"under 10 minutes","expected_response_delay_604800":"under 1 week","expected_response_delay_7200":"under 2 hours","expected_response_delay_86400":"1 day","expected_response_delay_900":"under 15 minutes","export_conversation_data_feature_description":"Easily export your conversation and message data to further analyze your team's performance.","export_conversation_data_feature_short_title":"Export conversation data","export_conversation_data_feature_title":"Export conversation data","extended_api_limit_feature_description":"Companies requiring more API volume can extend to 30,000 calls per minute.","extended_api_limit_feature_short_title":"Extended API limit","extended_api_limit_feature_title":"Extended API limit","external_and_internal_sources_feature_description":"Copilot connects to external content (articles, public URLs, PDFs) and internal content (articles or syncs with Confluence, Notion, or Guru).","external_and_internal_sources_feature_short_title":"External & internal sources","external_and_internal_sources_feature_title":"External & internal sources","extra_labels_count":"+ {labels_count} labels","failed_message":"Failed message","failed_to_send":"Couldn't send","february_date":"February {date}","field_is_required":"Field {field_name} is required","file":"File","file_max_limit":"Maximum {limit} files","file_too_big":"Can't send files over {limit}MB","file_too_large_to_transcribe":"File too large to transcribe","file_type_not_allowed":"File type is not allowed","files":"Files","fin_ai_agent_category_description":"Service, Sales and Ecommerce from $0.99 per outcome","fin_ai_agent_category_title":"Fin AI Agent","fin_feature_description":"Fin is the most sophisticated AI agent in customer service, handling all of your frontline support while delivering human-quality service.","fin_feature_short_title":"Fin AI Agent","fin_feature_title":"Fin AI Agent","fin_guidance_feature_description":"Fin can learn your support policies or instructions in natural language, ensuring it always follows the correct processes with customers.","fin_guidance_feature_short_title":"Fin Guidance","fin_guidance_feature_title":"Fin Guidance","fin_knowledge_management_feature_description":"Fin's industry leading Knowledge Hub makes it easy for your team to control, update and maintain all of the knowledge Fin learns from in a centralized location.","fin_knowledge_management_feature_short_title":"Fin knowledge management","fin_knowledge_management_feature_title":"Fin knowledge management","fin_knowledge_sources_feature_description":"Fin instantly learns from a variety of public and private knowledge sources, including Help Center articles, internal support content, PDFs, and URLs.","fin_knowledge_sources_feature_short_title":"Knowledge sources","fin_knowledge_sources_feature_title":"Knowledge sources","fin_multi_source_generative_answers_feature_description":"Fin can construct an answer using multiple content sources, enhancing its ability to solve complex questions by using the most relevant information from each source to create a more thorough and comprehensive response.","fin_multi_source_generative_answers_feature_short_title":"Multi-source generative answers","fin_multi_source_generative_answers_feature_title":"Multi-source generative answers","fin_multilingual_feature_description":"Fin can automatically detect and resolve issues in more than 45 languages, giving you complete control over which of those languages you would like to support.","fin_multilingual_feature_short_title":"Multilingual","fin_multilingual_feature_title":"Multilingual","fin_over_api_feature_description":"Integrate Fin almost anywhere using an API connection.","fin_over_api_feature_short_title":"Fin over API","fin_over_api_feature_title":"Fin over API","fin_over_chat_email_whatsapp_sms_social_feature_description":"Fin can deliver conversational support across chat, email, WhatsApp, SMS and social channels, including Telegram and Discord.","fin_over_chat_email_whatsapp_sms_social_feature_short_title":"Fin over chat, email, WhatsApp, SMS and social","fin_over_chat_email_whatsapp_sms_social_feature_title":"Fin over chat, email, WhatsApp, SMS and social","fin_over_email_feature_description":"Fin can respond to customers over email, with responses structured in a way that feels natural to the channel. At the same time, Fin filters out phishing attempts, spam, and other threats.","fin_over_email_feature_short_title":"Fin over email","fin_over_email_feature_title":"Fin over email","fin_over_slack_feature_description":"Deliver instant, accurate answers on Slack.","fin_over_slack_feature_short_title":"Fin over Slack","fin_over_slack_feature_title":"Fin over Slack","fin_over_social_feature_description":"Fin can deliver conversational support across social channels, including Facebook and Instagram.","fin_over_social_feature_short_title":"Fin over social","fin_over_social_feature_title":"Fin over social","fin_over_whatsapp_and_sms_feature_description":"Fin can deliver conversational support across Whatsapp and SMS.","fin_over_whatsapp_and_sms_feature_short_title":"Fin over Whatsapp & SMS","fin_over_whatsapp_and_sms_feature_title":"Fin over Whatsapp & SMS","fin_over_whatsapp_feature_description":"Fin can respond to customers over WhatsApp, with responses structured in a way that feels natural to the channel.","fin_over_whatsapp_feature_short_title":"Fin over WhatsApp","fin_over_whatsapp_feature_title":"Fin over WhatsApp","fin_preview_feature_description":"See how updates to guidance, deployment settings will appear to customers in real time.","fin_preview_feature_short_title":"Fin preview","fin_preview_feature_title":"Fin preview","fin_preview_handover_message_part_one":"At this point, I\u2019d hand the conversation over to a teammate. However this is just a preview. You can control handovers from <a href=\\"{deploy_url}\\" rel=\\"nofollow noopener noreferrer\\" target=\\"_blank\\">Deploy</a>.","fin_preview_handover_message_part_two":"To keep going, ask me another question.","fin_procedures_feature_description":"Procedures combine the flexibility of natural language with the reliability of deterministic controls, enabling Fin to resolve complex customer queries from start to finish.","fin_procedures_feature_short_title":"Fin Procedures","fin_procedures_feature_title":"Fin Procedures","fin_reply_reviewed_by":"Reviewed by {name}","fin_vision_feature_description":"Fin can read, analyze and understand images \u2014 like screenshots, invoices, and error messages.","fin_vision_feature_short_title":"Fin Vision","fin_vision_feature_title":"Fin Vision","fin_voice_feature_description":"Fin Voice is Intercom\u2019s AI Agent for phone support.","fin_voice_feature_short_title":"Fin Voice","fin_voice_feature_title":"Fin Voice","fin_voice_self_serve_feature_description":"Fin Voice is Intercom\u2019s AI Agent for phone support.","fin_voice_self_serve_feature_short_title":"Fin Voice","fin_voice_self_serve_feature_title":"Fin Voice","flags":"Flags","food_drink":"Food & Drink","formatting":"Formatting","forward_to_external_number_feature_description":"Forward calls to external numbers when out of office or to connect customers with a partner.","forward_to_external_number_feature_short_title":"Forward to external number","forward_to_external_number_feature_title":"Forward to external number","frequently_used":"Frequently used","from_app":"from {app_name}","from_name":"from {name}","full_page_embedded_welcome_title":"How can Fin help?","full_page_help_article_title":"Help center article","full_page_new_conversation_label":"New conversation","full_page_no_conversations_yet":"No conversations yet","full_page_resources_section_title":"Resources","full_page_welcome_subtitle":"Your step-by-step setup guide","full_page_welcome_title":"Get started","gallery_next_image":"Next image","gallery_previous_image":"Previous image","generating_answer":"Generating answer...","generating_table":"Generating table\u2026","generic_notification_response":"You'll get a notification when they reply.","get_an_instant_answer":"Get an instant answer","get_help":"Get help","get_notified":"Get notified","get_notified_by_email":"Get notified by email","get_responses_by_email":"Get replies by email","gif_attribution":"via {providername}","gif_picker":"Gif picker","gifs_load_error":"Couldn't load GIFs","github_integration_feature_description":"Sync GitHub issues with your conversations.","github_integration_feature_short_title":"GitHub integration","github_integration_feature_title":"GitHub integration","go_back":"Go back","go_back_to":"Go back, {destination}","go_to":"Go to {app_name}","great":"Great","group_conversation_1_other_participant_count_short":"+1 other","group_conversation_multiple_other_participant_count_short":"+{other_participant_count} others","group_conversation_multiple_person_also_participating":"{other_participant_count} others are also participating","group_conversation_name_also_participating":"{participant_name} is also participating","group_conversation_name_and_1_other_also_particiapting":"{participant_name} and 1 other are also participating","group_conversation_name_and_multiple_others_also_participating":"{participant_name} and {other_participant_count} others are also participating","group_conversation_one_person_also_participating":"1 other is also participating","handover_context_from_conversation":"Context from {conversation}","handover_context_source_conversation":"other conversation","handover_cta_conversation_created":"Separate conversation created","handover_cta_error":"Something went wrong. Please try again.","handover_cta_talk_to_team":"Talk to team","help_center_article":"Help Center Article","help_center_customization_feature_description":"Customize the visual appearance of your Help Center to keep it looking on brand.","help_center_customization_feature_short_title":"Help Center customization","help_center_customization_feature_title":"Help Center customization","help_desk_category_description":"Connect your Inbox, tickets, and help center in one central, AI-enhanced workspace.","help_desk_category_title":"Helpdesk","help_space_title":"Help","hi_name":"Hi {first_name} \u{1F44B}","hi_there":"Hi <imt>first_name | fallback: 'there'</imt> \u{1F44B}","hide_messenger_feature_description":"Choose whether to hide the Messenger.","hide_messenger_feature_short_title":"Hide Messenger","hide_messenger_feature_title":"Hide Messenger","hipaa_support_feature_description":"Intercom is HIPAA compliant.","hipaa_support_feature_short_title":"HIPAA support","hipaa_support_feature_title":"HIPAA support","home_space_title":"Home","how_can_we_help":"How can we help?","how_would_you_rate_this":"How would you rate this?","hubspot_integration_feature_description":"See HubSpot data in Intercom's Inbox and sync leads and conversations.","hubspot_integration_feature_short_title":"HubSpot integration","hubspot_integration_feature_title":"HubSpot integration","human_handoff_feature_description":"Configure how and when Fin triages conversations or hands off to your human support team. Fin will always automatically handoff when that is the safest option for the customer.","human_handoff_feature_short_title":"Human handoff","human_handoff_feature_title":"Human handoff","image_gallery":"Image gallery","image_preview_alt":"Image preview {index} of {total}","image_previews":"Image previews","images":"Images","inbound_and_outbound_phone_calls_feature_description":"Customers can reach you by phone and agents receive or place in-browser through the Intercom Inbox.","inbound_and_outbound_phone_calls_feature_short_title":"Inbound and outbound phone calls","inbound_and_outbound_phone_calls_feature_title":"Inbound and outbound phone calls","inbound_email_feature_description":"Receive and reply to support emails from the Inbox, free of charge.","inbound_email_feature_short_title":"Inbound email","inbound_email_feature_title":"Inbound email","inbox_views_feature_description":"Build custom filtered views to monitor conversations in real time.","inbox_views_feature_short_title":"Inbox views","inbox_views_feature_title":"Inbox views","incident_detection_feature_description":"Surfaces emerging customer problems as they happen, so your team can respond before they escalate.","incident_detection_feature_short_title":"Incident detection","incident_detection_feature_title":"Incident detection","included_usage_feature_description":"Monthly Copilot Usage included in every core plan.","included_usage_feature_short_title":"Included usage","included_usage_feature_title":"Included usage","inline_code":"Inline code","integrated_calls_and_conversations_inbox_feature_description":"Save time by handling calls within the Intercom Inbox. Quickly follow up with customers through tickets or messaging across various channels.","integrated_calls_and_conversations_inbox_feature_short_title":"Integrated calls and conversations Inbox","integrated_calls_and_conversations_inbox_feature_title":"Integrated calls and conversations Inbox","intercom_messenger_feature_description":"Give proactive help, self-serve options, and personal assistance through chat on your website or mobile app.","intercom_messenger_feature_short_title":"Intercom Messenger","intercom_messenger_feature_title":"Intercom Messenger","italic":"Italic","january_date":"January {date}","join_conversation":"Join conversation","july_date":"July {date}","june_date":"June {date}","last_active_hours_ago":"Last active {mins} hours ago","last_active_mins_ago":"Last active {mins} mins ago","last_active_over_a_week":"Last active over 1w ago","launcher_new_message_singular":"{count} new message","launcher_new_messages_plural":"{count} new messages","learn_more":"Learn more","leave_us_a_message":"Leave us a message","leave_your_email":"Leave your email...","link":"Link","link_url":"Link URL","link_url_error":"Enter a valid URL, like https://example.com","list_placeholder":"List","lite_seats_feature_description":"Back-office teams can access Intercom as a collaborator at no extra cost.","lite_seats_feature_short_title":"Lite seats","lite_seats_feature_title":"Lite seats","live_chat_feature_description":"Support customers via live chat on the Messenger (web, iOS, Android).","live_chat_feature_short_title":"Live chat","live_chat_feature_title":"Live chat","loading":"Loading","local_and_toll_free_numbers_feature_description":"Set-up a new number or port over your existing number.","local_and_toll_free_numbers_feature_short_title":"Local and toll-free numbers","local_and_toll_free_numbers_feature_title":"Local and toll-free numbers","macros_feature_description":"Save time on repetitive tasks by creating saved replies and actions for your team.","macros_feature_short_title":"Macros","macros_feature_title":"Macros","march_date":"March {date}","marketo_integration_feature_description":"Automatically send leads and conversations to Marketo.","marketo_integration_feature_short_title":"Marketo integration","marketo_integration_feature_title":"Marketo integration","maximum_attachment_limit_reached":"Maximum attachment limit reached","may_date":"May {date}","media":"Media","message":"message","message_placeholder":"Message\u2026","message_seen":"Seen","message_sent":"Message sent.","message_state_sending":"Sending\u2026","message_unseen":"Not seen yet","messages_browse_articles_btn":"Browse for help","messages_empty_state_text":"Messages from the team will be shown here","messages_empty_state_title":"No messages","messages_space_title":"Messages","messenger":"messenger","messenger_app_targeting_feature_description":"Configure your Messenger's home screen with apps and apply targeting to different users.","messenger_app_targeting_feature_short_title":"Messenger app targeting","messenger_app_targeting_feature_title":"Messenger app targeting","messenger_bot_reply_time":"Our bot will reply instantly","messenger_calls_feature_description":"Agents can go from a live chat to a voice or video call in the Messenger for richer customer interactions.","messenger_calls_feature_short_title":"Messenger calls","messenger_calls_feature_title":"Messenger calls","messenger_screen_sharing_feature_description":"Customers can share their screen to have complex problems solved in context.","messenger_screen_sharing_feature_short_title":"Messenger screen sharing","messenger_screen_sharing_feature_title":"Messenger screen sharing","mobile_carousels_feature_description":"Highlight the best parts of your mobile app with simple-to-create, fully customizable screens.","mobile_carousels_feature_short_title":"Mobile Carousels","mobile_carousels_feature_title":"Mobile Carousels","monitors_feature_description":"Define and monitor the conversations to review quality, oversee high-risk scenarios, and track critical business moments.","monitors_feature_short_title":"Monitors","monitors_feature_title":"Monitors","more_actions":"More actions","multi_brand_email_feature_description":"Manage email settings, signatures, and notifications for multiple brands.","multi_brand_email_feature_short_title":"Multi-brand email","multi_brand_email_feature_title":"Multi-brand email","multibrand_messenger_feature_description":"Create different Messenger styles for each of your unique brands.","multibrand_messenger_feature_short_title":"Multibrand Messenger","multibrand_messenger_feature_title":"Multibrand Messenger","multilingual_help_center_feature_description":"Configure your Help Center to work in multiple languages, so you can provide self-service support in the languages your customers speak.","multilingual_help_center_feature_short_title":"Multilingual Help Center","multilingual_help_center_feature_title":"Multilingual Help Center","multiple_articles":"{total_articles} articles","multiple_collections":"{total_collection} collections","multiple_help_centers_feature_description":"Create separate knowledge bases for your different products or brands.","multiple_help_centers_feature_short_title":"Multiple Help Centers","multiple_help_centers_feature_title":"Multiple Help Centers","multiple_team_inboxes_feature_description":"Provide multiple Inboxes per team from the same workspace.","multiple_team_inboxes_feature_short_title":"Team Inboxes","multiple_team_inboxes_feature_title":"Multiple team Inboxes","mute_hold_transfer_calls_feature_description":"Mute, hold and transfer calls to other teams as needed.","mute_hold_transfer_calls_feature_short_title":"Mute, hold & transfer calls","mute_hold_transfer_calls_feature_title":"Mute, hold & transfer calls","mute_sound":"Mute sound","name_and_1_other":"{name} and 1 other","name_and_one_other":"{name} and one other","name_and_two_others":"{name} and 2 others","name_and_x_others":"{name} and {count} others","nature":"Nature","navigation_back":"Back","new":"New","new_chat":"New chat","new_conversation":"New conversation","new_message":"New message","news":"News","news_empty_title":"No news yet","news_items_feature_description":"Share contextual and relevant announcements with your customers directly in the Messenger.","news_items_feature_short_title":"News items","news_items_feature_title":"News items","news_latest_subtitle":"From Team {team_name}","news_latest_title":"Latest","news_older_title":"Older","news_space_title":"News","newsfeed":"Newsfeed","next_match":"Next match","no_articles_to_display":"No articles yet","no_conversations":"No conversations","no_emoji_found":"No emoji could be found","no_gifs_found":"No GIFs found","no_help_articles_to_display":"No help articles","no_messages_from_the_team":"No messages from the team","no_results_for_searchterm":"No results for {searchTerm}","no_tasks":"No tasks","no_tasks_available_currently":"There are currently no tasks available.","nothing_to_see_here_yet":"Nothing to see here yet","notification":"notification","november_date":"November {date}","number_is_incorrect":"That number doesn't look quite right","numbered_list":"Numbered list","objects":"Objects","october_date":"October {date}","office_hours_and_reply_time_feature_description":"Set office hours and reply time so customers know when to expect a reply and when you're out of office.","office_hours_and_reply_time_feature_short_title":"Office hours and reply time","office_hours_and_reply_time_feature_title":"Office hours and reply time","office_hours_client_response_1h":"Back in 1h","office_hours_client_response_2h":"Back in 2h","office_hours_client_response_30m":"Back in 30m","office_hours_client_response_3h":"Back in 3h","office_hours_client_response_day_0":"Back on Mon","office_hours_client_response_day_1":"Back on Tue","office_hours_client_response_day_2":"Back on Wed","office_hours_client_response_day_3":"Back on Thu","office_hours_client_response_day_4":"Back on Fri","office_hours_client_response_day_5":"Back on Sat","office_hours_client_response_day_6":"Back on Sun","office_hours_client_response_later_today":"Back later today","office_hours_client_response_next_week":"Back next week","office_hours_client_response_tomorrow":"Back tomorrow","ok_description":"OK","on_behalf_of_app":"on behalf of {app_name}","open_article_in_help_center":"Open in help center","open_conversation_and_reply":"Open conversation and reply","open_file":"Open {filename}","open_intercom_messenger":"Open Intercom Messenger","opens_in_new_tab":"opens in new tab","operator_asked_for_attribute":"Asked for {attribute}","operator_feature_description":"An agent for your customer operations. It gives your team a conversational interface for managing and improving not only Fin, but your entire customer operation.","operator_feature_short_title":"Operator","operator_feature_title":"Operator","optimize_feature_description":"Understand where Fin can resolve more conversations, and take instant action to improve performance.","optimize_feature_short_title":"Optimize Dashboard","optimize_feature_title":"Optimize Dashboard","or_click_open_whatsapp":"Or click here to open WhatsApp","or_continue_on_whatsapp_web":"Or continue on WhatsApp web","our_bot_answers_instantly":"Our bot answers instantly","overview_report_feature_description":"Analyze how Fin is impacting your resolution rates and CSAT, with a complete overview of Fin's performance in a pre-built, customizable report.","overview_report_feature_short_title":"Fin performance report","overview_report_feature_title":"Fin performance report","pause":"Pause","people":"People","people_body":"People & Body","performance_pro_category_description":"Add to any plan for $99/mo.","performance_pro_category_title":"Pro","personalized_answers_feature_description":"Fin uses customer information from external systems - including account, purchase and subscription history - to personalize answers for each individual customer.","personalized_answers_feature_short_title":"Personalized answers","personalized_answers_feature_title":"Personalized answers","phone_availability_controls_feature_description":"Manage team phone 'availability' to meet phone volume.","phone_availability_controls_feature_short_title":"Phone 'availability' controls","phone_availability_controls_feature_title":"Phone 'availability' controls","phone_feature_description":"Make every call count. Solve customer problems faster with phone calls, video calls, and screen sharing. All within Intercom.","phone_feature_short_title":"Phone","phone_feature_title":"Phone","phone_integrations_feature_description":"Already using a call center you want to keep? Integrate your call center with Intercom so all data is synced and agents can work out of one tool.","phone_integrations_feature_short_title":"Phone integrations","phone_integrations_feature_title":"Phone integrations","phone_number":"Phone number","pipedrive_integration_feature_description":"Boost your sales by creating and tracking Pipedrive deals while you chat.","pipedrive_integration_feature_short_title":"Pipedrive integration","pipedrive_integration_feature_title":"Pipedrive integration","placeholder_datepicker":"DD-MM-YYYY","placeholder_email_input":"Enter email here...","placeholder_numerical_inputs":"Enter number here...","placeholder_text_inputs":"Enter text here...","places":"Places","plan_card_error_text":"Couldn't load plan.","plan_card_loading_text":"Loading plan\u2026","plan_card_outdated_suffix":"outdated","plan_card_skeleton_subtitle":"Fin will create a tailored onboarding plan","plan_card_skeleton_title":"Setup plan","plan_card_title":"Onboarding Plan","plan_card_title_success":"Success Plan","plan_card_updated_suffix":"updated plan below","platform_category_description":"One central platform connecting everything together, from apps and automations to customer data and reporting.","platform_category_title":"Platform","play":"Play","play_sound":"Play sound","play_video":"Play video","please_select":"Please select...","plus_x_participants":"+ {count}","pointer":"pointer","post":"post","posts_feature_description":"Proactively send customers pop-up messages in your app.","posts_feature_short_title":"Posts","posts_feature_title":"Posts","powered_by_fin_ai_agent":"Powered by Fin","powered_by_intercom":"Powered by Intercom","pre_built_reports_feature_description":"Inbox comes with reports like conversations, customer satisfaction, and more.","pre_built_reports_feature_short_title":"Pre-built reports","pre_built_reports_feature_title":"Pre-built reports","preview_customer_view_empty_state_subtext":"Note: You won't be charged for preview conversations.","previous_match":"Previous match","privacy_policy":"Privacy Policy","private_help_center_feature_description":"Keep articles private or define a set of audience rules to control which customers can see which articles.","private_help_center_feature_short_title":"Private Help Center","private_help_center_feature_title":"Private Help Center","proactive_expected_response_delay_10800":"Typically replies in under 3h","proactive_expected_response_delay_120":"Typically replies in under 2m","proactive_expected_response_delay_1200":"Typically replies in under 20m","proactive_expected_response_delay_14400":"Typically replies in under 4h","proactive_expected_response_delay_172800":"Typically replies in 2d","proactive_expected_response_delay_180":"Typically replies in under 3m","proactive_expected_response_delay_1800":"Typically replies in under 30m","proactive_expected_response_delay_18000":"Typically replies in under 5h","proactive_expected_response_delay_21600":"Typically replies in under 6h","proactive_expected_response_delay_240":"Typically replies in under 4m","proactive_expected_response_delay_259200":"Typically replies in 3d","proactive_expected_response_delay_300":"Typically replies in under 5m","proactive_expected_response_delay_345600":"Typically replies in 4d","proactive_expected_response_delay_3600":"Typically replies in under 1h","proactive_expected_response_delay_43200":"Typically replies in 12h","proactive_expected_response_delay_432000":"Typically replies in 5d","proactive_expected_response_delay_518400":"Typically replies in 6d","proactive_expected_response_delay_60":"Typically replies in under 1m","proactive_expected_response_delay_600":"Typically replies in under 10m","proactive_expected_response_delay_604800":"Typically replies in under 1w","proactive_expected_response_delay_7200":"Typically replies in under 2h","proactive_expected_response_delay_86400":"Typically replies in 1d","proactive_expected_response_delay_900":"Typically replies in under 15m","proactive_expected_response_delay_unknown":"Will reply as soon as they can","proactive_support_category_description":"Give customers the support they need before they need it with in-context automated messages.","proactive_support_category_title":"Proactive Support","proactive_support_plus_category_description":"Give customers the support they need before they need it with in-context automated messages.","proactive_support_plus_category_title":"Proactive Support Plus","processing_recording":"Processing recording","product_tours_author":"By {name} from {company}","product_tours_done":"Done","product_tours_error":"We\u2019re sorry, there was an unexpected issue with this tour","product_tours_error_cta":"Talk to the team","product_tours_feature_description":"Make it easy for new users to get started with automated, interactive onboarding.","product_tours_feature_short_title":"Product tours","product_tours_feature_title":"Product tours","product_tours_name":"Product tour","product_tours_next":"Next","product_tours_restart":"Restart","product_tours_snooze":"Snooze","product_tours_tour_step_number":"{start_number} of {end_number}","product_tours_view":"View tour","profile_location":"{time} in {location}","public_help_center_feature_description":"A web page for your customers to quickly and reliably find support content.","public_help_center_feature_short_title":"Public Help Center","public_help_center_feature_title":"Public Help Center","push_notifications_feature_description":"Send contextual push messages and bring customers directly into your mobile app.","push_notifications_feature_short_title":"Push notifications","push_notifications_feature_title":"Push notifications","rate_your_conversation":"Rate your conversation","rating_window_closed":"This conversation can no longer be rated","real_time_call_agent_dashboard_feature_description":"Monitor agent phone volume and performance in real-time.","real_time_call_agent_dashboard_feature_short_title":"Real-time call agent dashboard","real_time_call_agent_dashboard_feature_title":"Real-time call agent dashboard","real_time_call_team_dashboard_feature_description":"Monitor team phone volume and performance in real-time.","real_time_call_team_dashboard_feature_short_title":"Real-time call team dashboard","real_time_call_team_dashboard_feature_title":"Real-time call team dashboard","real_time_dashboard_feature_description":"Monitor your team's workload and capacity in real time.","real_time_dashboard_feature_short_title":"Real-time dashboard","real_time_dashboard_feature_title":"Real-time dashboard","real_time_translations_feature_description":"Fin can automatically translate support content written in any language and reply to each customer in the language they are speaking in.","real_time_translations_feature_short_title":"Real-time translations","real_time_translations_feature_title":"Real-time translations","receive_replies_there":"You'll receive replies there when the team replies","recent_ticket":"Recent ticket","recent_ticket_case":"Recent case","recent_tickets":"Recent tickets","recent_tickets_case":"Recent cases","reconnect":"Reconnect","recorded_days_ago":"Recorded {days} days ago","recorded_over_week_ago":"Recorded over a week ago","recorded_today":"Recorded today","recorded_yesterday":"Recorded yesterday","recordings_feature_description":"Enable call recordings for quick reference and quality assurance.","recordings_feature_short_title":"Call recordings","recordings_feature_title":"Call recordings","remove_file":"Remove file","remove_image":"Remove image {index}","remove_participant":"Remove participant","remove_person":"Remove person","reply":"Reply","reply_from":"Reply from","reply_to_conversation":"Write a reply\u2026","reply_to_name":"Reply to {name}\u2026","report_ai_answer":"Report AI answer","report_builder_feature_description":"Create unique reports from scratch with your choice of charts from our template library.","report_builder_feature_short_title":"Report builder","report_builder_feature_title":"Report builder","reporting_drill_downs_feature_description":"Customizable reporting drill-downs that allow use of filters.","reporting_drill_downs_feature_short_title":"Reporting drill-downs","reporting_drill_downs_feature_title":"Reporting drill-downs","reporting_feature_description":"Get insights on how many conversations are using Copilot, track teammate usage, and review the quality of Fin's answers.","reporting_feature_short_title":"Reporting","reporting_feature_title":"Reporting","request_callback_feature_description":"Allow customers to request a callback at a convenient time instead of waiting on hold.","request_callback_feature_short_title":"Request callback","request_callback_feature_title":"Request callback","require_email_to_chat_feature_description":"Require an email for new conversations.","require_email_to_chat_feature_short_title":"Require email to chat","require_email_to_chat_feature_title":"Require email to chat","required_fields_asterisk_explanation":"Asterisks (*) indicate required fields.","round_robin_assignment_feature_description":"Share new inbound conversations evenly among your team.","round_robin_assignment_feature_short_title":"Round-robin assignment","round_robin_assignment_feature_title":"Round-robin assignment","sales_lead_qualification_feature_description":"Fin asks qualification questions while answering, then routes each lead to the right outcome based on your sales playbook.","sales_lead_qualification_feature_short_title":"Sales lead qualification","sales_lead_qualification_feature_title":"Sales lead qualification","sales_reports_feature_description":"Track your sales team's performance and Intercom's impact on your revenue.","sales_reports_feature_short_title":"Sales reports","sales_reports_feature_title":"Sales reports","salesforce_integration_feature_description":"2-way sync of Contact, Account, and Case data between Salesforce and Intercom.","salesforce_integration_feature_short_title":"Salesforce integration","salesforce_integration_feature_title":"Salesforce integration","save":"Save","scan_qr":"Scan the QR with your phone","search":"Search","search_browse_empty_state_text":"Sorry, we couldn\u2019t find any results for that. Try rewording your search.","search_conversation":"Search conversation","search_for_answers":"Search for answers\u2026","search_for_emoji":"Search emoji\u2026","search_for_help":"Search for help","search_gif":"Search GIFs\u2026","see_all":"See all","see_all_conversations":"See all your conversations","see_past_conversations":"See previous","see_previous_conversations":"See your previous conversations","seek_video":"Seek video","select_an_option":"Please select an option:","send":"Send","send_a_message":"Send a message\u2026","send_a_message_reply_time":"Usual reply time is","send_a_message_reply_time_card":"Usual reply time is {replyTime}","send_a_voice_note":"Send a voice note\u2026","send_prefilled_message":"When WhatsApp opens, send the pre-filled message to continue the conversation","send_us_a_message":"Send us a message","send_us_a_message_bot":"Send us a message and our bot will reply instantly","sent_a_video":"sent a video","sent_a_voice_note":"Sent a voice note","sent_an_app":"sent an app","sent_an_attachment":"sent an attachment","sent_an_image":"sent an image","sent_you_a_video":"Sent you a video","sent_you_a_video_reply":"Sent you a video reply","sent_you_a_voice_note":"Sent you a voice note","sent_you_an_app":"Sent you an app","sent_you_an_attachment":"Sent you an attachment","sent_you_an_image":"Sent you an image","sent_you_an_interactive_message":"Sent you an interactive message","september_date":"September {date}","series_campaign_builder_feature_description":"Create cohesive targeted message sequences across channels with a no-code visual builder.","series_campaign_builder_feature_short_title":"Series campaign builder","series_campaign_builder_feature_title":"Series campaign builder","service_level_agreements_slas_feature_description":"Automatically apply SLAs to inbound conversations using rules.","service_level_agreements_slas_feature_short_title":"Service level agreements (SLAs)","service_level_agreements_slas_feature_title":"Service level agreements (SLAs)","shared_by":"Shared by","shared_inbox_feature_description":"Manage conversations from a single, collaborative Inbox.","shared_inbox_feature_short_title":"Shared Inbox","shared_inbox_feature_title":"Shared Inbox","show_admin_name":"Show admin name","show_count_more":"Show {count} more","show_less":"Show less","show_more":"Show more","side_conversations_feature_description":"Collaborate with external partners by starting a side conversation from the ticket.","side_conversations_feature_short_title":"Side conversations","side_conversations_feature_title":"Side conversations","side_panel_empty_conversation_title":"What can I help you with?","simulations_feature_description":"Simulations are a scalable way to test, evaluate, and refine Fin\u2019s behavior and actions.","simulations_feature_short_title":"Simulations","simulations_feature_title":"Simulations","single_article":"1 article","single_collection":"1 collection","slack_integration_feature_description":"Automatically send notifications to Slack channels using Workflows.","slack_integration_feature_short_title":"Slack integration","slack_integration_feature_title":"Slack integration","smileys_emotion":"Smileys & Emotion","sms":"SMS","sms_feature_description":"Send and receive SMS text messages from the Inbox.","sms_feature_short_title":"SMS","sms_feature_title":"SMS","social_feature_description":"Integrate with Facebook and Instagram.","social_feature_short_title":"Social","social_feature_title":"Social","social_integrations_feature_description":"Integrate with Facebook and Instagram.","social_integrations_feature_short_title":"Social integrations","social_integrations_feature_title":"Social integrations","some_things_failed_to_load":"Some things failed to load. Try again.","something_is_wrong":"Something's wrong","sophisticated_interactive_voice_response_trees_feature_description":"Route, assign or automate calls based on user data with fully customizable multi-level IVR trees.","sophisticated_interactive_voice_response_trees_feature_short_title":"Sophisticated interactive voice response trees","sophisticated_interactive_voice_response_trees_feature_title":"Sophisticated interactive voice response trees","source":"Source","sources":"Sources","spaces_error_description":"Content could not be loaded","spaces_error_title":"Something's gone wrong","sso_identity_management_feature_description":"Log in to Intercom with SAML SSO using Okta, OneLogin, or another identity provider.","sso_identity_management_feature_short_title":"Single sign-on","sso_identity_management_feature_title":"SSO & identity management","standard_call_reports_feature_description":"Analyze call volume and performance trends with out-of-the-box reports.","standard_call_reports_feature_short_title":"Standard call reports","standard_call_reports_feature_title":"Standard call reports","start_a_conversation":"Start a conversation","start_another_conversation":"Start another conversation","start_dictating":"Start dictating","start_recording":"Start recording","start_recording_with_shortcut":"Start recording (hold {shortcut})","start_typing":"Start typing...","status":"Status","still_generating_answer":"Still generating answer...","still_thinking":"Still thinking...","still_working_on_it":"Still working on it...","stop_dictating":"Stop dictating","stop_recording":"Stop recording","string_is_incorrect":"That doesn't look quite right","submit":"Submit","successfully_reconnected":"Successfully reconnected","suggested_articles":"Suggested articles","suggested_content_prompt":"Are any of these related to your question?","suggestions_feature_description":"Actionable AI-generated suggestions you can approve in one click to improve Fin's performance.","suggestions_feature_short_title":"Suggestions","suggestions_feature_title":"Suggestions","survey":"Survey","surveys_all_options_response_hint":"Please select all options that apply","surveys_close_survey":"Close survey","surveys_done_button":"Done","surveys_dropdown_default_option":"Please select a response...","surveys_email_error":"Please enter a valid email address","surveys_feature_description":"Capture customer feedback and use it to create a better customer experience.","surveys_feature_short_title":"Surveys","surveys_feature_title":"Surveys","surveys_fixed_response_count_response_hint":"Please select {response_count} options","surveys_from_company":"Survey from {company}","surveys_from_teammate":"Survey by {sender_name} from {company}","surveys_multi_select_too_few_responses":"This question requires at least {response_count} options to be selected","surveys_multi_select_too_many_responses":"This question requires {response_count} options to be selected","surveys_multiselect_other_option":"Other (Please specify)","surveys_multiselect_other_option_input_label":"Please specify","surveys_multiselect_other_option_input_placeholder":"Enter response","surveys_multiselect_other_option_value":"Other","surveys_next_button":"Next","surveys_nps_lower_label":"Not likely","surveys_nps_upper_label":"Very likely","surveys_number_error":"Please enter a number","surveys_required_question":"This is a required question","surveys_required_response":"This is a required response","surveys_response_range_response_hint":"Please select a minimum of {minimum_response_count} and a maximum of {maximum_response_count} options","surveys_response_too_long":"Please keep answers to a maximum of {character_count} characters","surveys_single_response_hint":"Please select 1 option","surveys_submit_response":"Submit your response","surveys_telephone_error":"Please enter a valid telephone number","surveys_text_input_question_placeholder":"Please type your response here...","switch_phone_deflection_to_messenger_feature_description":"Reduce wait times by giving your customers the choice to switch to messaging mid-call.","switch_phone_deflection_to_messenger_feature_short_title":"Switch: phone deflection to Messenger","switch_phone_deflection_to_messenger_feature_title":"Switch: phone deflection to Messenger","symbols":"Symbols","targeting_and_scheduling_feature_description":"Decide how and Fin can show up for your customers based on audience, region, channel, and more\u2014helping you control and maintain your support availability even when you're out of office.","targeting_and_scheduling_feature_short_title":"Targeting & scheduling","targeting_and_scheduling_feature_title":"Targeting & scheduling","tasks_feature_description":"Connect Fin to your data sources and systems so it can update data, enabling it to perform complex tasks on behalf of your customers.","tasks_feature_short_title":"Fin Tasks","tasks_feature_title":"Fin Tasks","tasks_space_title":"Tasks","team_name_custom_response_delay_2":"{app_name} typically replies in a day","team_name_custom_response_delay_3":"{app_name} typically replies in a week","team_name_proactive_expected_response_delay_one_business_day":"{app_name} typically replies in one business day","team_name_proactive_expected_response_delay_two_business_days":"{app_name} typically replies in two business days","team_office_hours_and_reply_time_feature_description":"Set unique office hours and reply times for each team to better set customer expectations.","team_office_hours_and_reply_time_feature_short_title":"Team office hours and reply time","team_office_hours_and_reply_time_feature_title":"Team office hours and reply time","team_performance_reports_feature_description":"Easily measure and compare your team's performance.","team_performance_reports_feature_short_title":"Team performance reports","team_performance_reports_feature_title":"Team performance reports","team_routing_feature_description":"Specify the teams for call routing to ensure customers connect with the right agent.","team_routing_feature_short_title":"Team routing","team_routing_feature_title":"Team routing","teammate_calendar_link":"Teammate calendar","teammate_inactivity_feature_description":"Trigger rules when a teammate hasn't replied to a new conversation in a specified time.","teammate_inactivity_feature_short_title":"Teammate inactivity","teammate_inactivity_feature_title":"Teammate inactivity","teammate_profile":"{provider} teammate profile","telegram_feature_description":"Send and receive Telegram messages from the Inbox.","telegram_feature_short_title":"Telegram","telegram_feature_title":"Telegram","tell_us_more":"Tell us more\u2026","tell_us_what_you_need":"Tell us what you need help with and our bot will do its best to answer","terrible":"Terrible","thank_you":"Thank you","thanks_custom_response_delay_one_business_day":"Thanks! The team will reply in one business day","thanks_custom_response_delay_two_business_days":"Thanks! The team will reply in two business days","thanks_for_letting_us_know":"Thanks for letting us know","thanks_proactive_expected_response_delay_unknown":"Thanks! The team will reply as soon as they can","that_country_code_doesnt_look_quite_right":"That country code doesn't look quite right","that_email_address_doesnt_look_quite_right":"That email doesn't look quite right","that_number_doesnt_look_quite_right":"That number doesn't look quite right","that_number_has_too_many_digits":"That number has too many digits","that_number_is_missing_a_few_digits":"That number is missing a few digits","that_number_needs_a_prefix":"That number needs a prefix (+ or 00)","the_team_can_help_if_needed":"The team can help if needed","the_team_typically_replies_in_10800":"The team typically replies in under 3h","the_team_typically_replies_in_120":"The team typically replies in under 2m","the_team_typically_replies_in_1200":"The team typically replies in under 20m","the_team_typically_replies_in_14400":"The team typically replies in under 4h","the_team_typically_replies_in_172800":"The team typically replies in 2d","the_team_typically_replies_in_180":"The team typically replies in under 3m","the_team_typically_replies_in_1800":"The team typically replies in under 30m","the_team_typically_replies_in_18000":"The team typically replies in under 5h","the_team_typically_replies_in_21600":"The team typically replies in under 6h","the_team_typically_replies_in_240":"The team typically replies in under 4m","the_team_typically_replies_in_259200":"The team typically replies in 3d","the_team_typically_replies_in_300":"The team typically replies in under 5m","the_team_typically_replies_in_345600":"The team typically replies in 4d","the_team_typically_replies_in_3600":"The team typically replies in under 1h","the_team_typically_replies_in_43200":"The team typically replies in under 12h","the_team_typically_replies_in_432000":"The team typically replies in 5d","the_team_typically_replies_in_518400":"The team typically replies in 6d","the_team_typically_replies_in_60":"The team typically replies in under 1m","the_team_typically_replies_in_600":"The team typically replies in under 10m","the_team_typically_replies_in_604800":"The team typically replies in under 1w","the_team_typically_replies_in_7200":"The team typically replies in under 2h","the_team_typically_replies_in_86400":"The team typically replies in 1d","the_team_typically_replies_in_900":"The team typically replies in under 15m","the_team_typically_replies_in_day":"The team typically replies in a day.","the_team_typically_replies_in_hours":"The team typically replies in a few hours.","the_team_typically_replies_in_minutes":"The team typically replies in a few minutes.","the_team_typically_replies_in_one_business_day":"The team typically replies in one business day.","the_team_typically_replies_in_two_business_days":"The team typically replies in two business days","the_team_typically_replies_in_under_n_hours":"The team typically replies in under {hours}h.","the_team_typically_replies_in_under_n_min":"The team typically replies in under {minutes}m.","the_team_typically_replies_in_unknown":"The team will reply as soon as they can","the_team_typically_replies_in_week":"The team typically replies in a week.","thinking":"Thinking...","this_chat_is_powered_by_intercom":"This chat is powered by Intercom","ticket_could_not_be_created":"Ticket could not be created","ticket_create_ticket_with_type_title":"Create {ticket_type_title} ticket","ticket_current_status":"Current status: {current_status_title}","ticket_current_status_with_date":"Current status: {current_status_title}, {date}","ticket_data_attributes_feature_description":"Create ticket types and attributes.","ticket_data_attributes_feature_short_title":"Ticket data attributes","ticket_data_attributes_feature_title":"Ticket data attributes","ticket_details_attributes_accessibility_text":"Ticket attributes;","ticket_details_for_title":"Ticket details for {title}","ticket_details_notification_detail":"You will be notified here and via email at","ticket_forms_feature_description":"Collect information upfront through a bot in Messenger or directly in your product.","ticket_forms_feature_short_title":"Ticket forms","ticket_forms_feature_title":"Ticket forms","ticket_has_been_created":"Ticket has been created","ticket_has_been_created_case":"Case has been created","ticket_has_been_updated":"Ticket has been updated","ticket_has_been_updated_case":"Case has been updated","ticket_portal_card_link_title":"Go to ticket portal","ticket_portal_card_title":"Looking for your company\u2019s tickets?","ticket_portal_card_title_case":"Looking for your company\u2019s cases?","ticket_portal_card_title_restricted":"Looking for your tickets?","ticket_sla_details":"SLA details: {sla_details}","ticket_status_details":"Status details: {status_details}","ticket_status_event_moved_automation_with_bullet_point":"Ticket moved into {status} \u2022 {timestamp}","ticket_status_event_moved_with_bullet_point":"{teammate} moved ticket into {status} \u2022 {timestamp}","ticket_update_icon_aria_label":"Ticket update icon","ticket_update_icon_aria_label_case":"Case update icon","ticket_update_notification_aria_label":"Ticket update from {name}, {timestamp}. {message_preview}","ticket_update_notification_aria_label_case":"Case update from {name}, {timestamp}. {message_preview}","ticket_update_notification_role":"ticket update","ticket_update_notification_role_case":"case update","ticket_update_notification_title":"Ticket update","ticket_update_notification_title_case":"Case update","ticketing_system_feature_description":"Tickets optimized for team collaboration and real-time customer updates.","ticketing_system_feature_short_title":"Ticketing system","ticketing_system_feature_title":"Ticketing system","tickets_add_file":"Add file","tickets_add_files":"Add files","tickets_create_ticket":"Create ticket","tickets_create_ticket_case":"Create case","tickets_create_ticket_fallback":"Please reply with the following information and someone will get back to you soon.","tickets_created_confirmation_header":"Ticket is created","tickets_created_confirmation_header_case":"Case is created","tickets_cta_text":"Have a question about this ticket?","tickets_cta_text_case":"Have a question about this case?","tickets_email_copy":"Replies and ticket updates will be sent to this email","tickets_email_copy_case":"Replies and case updates will be sent to this email","tickets_email_subject":"Your {ticket_type_name} ticket","tickets_email_subject_with_ticket_id":"Your {ticket_type_name} ticket #{ticket_id}","tickets_estimated_resolution":"Estimated time to resolution: {duration}","tickets_files_added":"Files added","tickets_have_a_question":"Have a question about this issue?","tickets_in_progress_status_detail":"We\u2019re working on this \u{1F64C}","tickets_in_progress_status_detail_with_assignee":"{first_name} is working on this!","tickets_is_resolved":"Is this ticket resolved?","tickets_log_a_ticket":"Log a ticket","tickets_portal_feature_description":"Allow business customers to view and track all their team's tickets in one place.","tickets_portal_feature_short_title":"Tickets portal","tickets_portal_feature_title":"Tickets portal","tickets_resolved_status_detail":"We\u2019ve completed your ticket","tickets_resolved_status_detail_case":"We\u2019ve resolved your case","tickets_resolved_status_detail_with_assignee":"{first_name} has completed your ticket","tickets_resolved_status_detail_with_assignee_case":"{first_name} has resolved your case","tickets_sla":"Estimated to be resolved {time}","tickets_space_load_error":"Something went wrong loading your tickets","tickets_space_load_error_case":"Something went wrong loading your cases","tickets_space_title":"Tickets","tickets_space_title_case":"Cases","tickets_status_change_event":"Ticket is now {status} \u2022 {timestamp}","tickets_status_change_event_case":"Case is now {status} \u2022 {timestamp}","tickets_status_description_completed":"We've completed your ticket","tickets_status_description_completed_case":"We've resolved your case","tickets_status_description_more_info":"We need more information","tickets_status_description_well_pick_up_soon":"We'll pick up your ticket soon","tickets_status_description_well_pick_up_soon_case":"We'll pick up your case soon","tickets_status_description_working_on":"We're working on your ticket","tickets_status_description_working_on_case":"We're working on your case","tickets_status_event_moved":"{teammate} moved ticket into {status} {timestamp}","tickets_status_event_moved_automation":"Ticket moved into {status} {timestamp}","tickets_status_event_submitted":"Ticket has been {submitted_status} \u2022 {timestamp}","tickets_status_event_submitted_case":"Case has been {submitted_status} \u2022 {timestamp}","tickets_status_in_progress":"In progress","tickets_status_resolved":"Resolved","tickets_status_submitted":"Submitted","tickets_status_waiting_on_you":"Waiting on you","tickets_submitted_confirmation_header":"Ticket is submitted","tickets_submitted_confirmation_header_case":"Case is submitted","tickets_submitted_confirmation_paragraph":"We'll notify you once your ticket has an update","tickets_submitted_confirmation_paragraph_case":"We'll notify you once your case has an update","tickets_submitted_status_detail":"We\u2019ll pick this up soon","tickets_submitted_status_detail_with_assignee":"{first_name} will pick this up soon","tickets_updates_prompt":"You will receive updates in the Messenger and via email","tickets_view_ticket":"View ticket details","tickets_view_ticket_case":"View case details","tickets_waiting_on_customer_status_detail":"We need more information from you","tickets_waiting_on_customer_status_detail_with_assignee":"{first_name} needs more information","time_day_ago":"{delta}d","time_future_1h":"In 1 hour","time_future_2h":"In 2 hours","time_future_30m":"In 30 minutes","time_future_3h":"In 3 hours","time_future_day_0":"Monday","time_future_day_1":"Tuesday","time_future_day_2":"Wednesday","time_future_day_3":"Thursday","time_future_day_4":"Friday","time_future_day_5":"Saturday","time_future_day_6":"Sunday","time_future_later_today":"Later today","time_future_next_week":"Next week","time_future_tomorrow":"Tomorrow","time_hour_ago":"{delta}h","time_just_now":"Just now","time_minute_ago":"{delta}m","time_month_ago":"{delta}mo","time_week_ago":"{delta}w","time_year_ago":"{delta}y","time_yesterday":"yesterday","tone_of_voice_feature_description":"Fin can incorporate your support tone of voice preferences, allowing you to customize your own, or choose from a selection of options like professional, friendly, humorous, and more.","tone_of_voice_feature_short_title":"Tone of voice","tone_of_voice_feature_title":"Tone of voice","tooltip_anchor":"Tooltip anchor","tooltips_feature_description":"Highlight features with a label that draws attention to a specific area of your product.","tooltips_feature_short_title":"Tooltips","tooltips_feature_title":"Tooltips","topics_explorer_feature_description":"Visualize support volume and key performance metrics by topic and subtopic.","topics_explorer_feature_short_title":"Topics Explorer","topics_explorer_feature_title":"Topics Explorer","tour":"tour","transcribing":"Transcribing...","transcription_failed":"Transcription failed","transcripts_feature_description":"Enable call transcripts for quick reference and quality assurance.","transcripts_feature_short_title":"Call transcripts","transcripts_feature_title":"Call transcripts","travel_places":"Travel & Places","trending_topics_feature_description":"Automatically detect meaningful changes in support activity and performance.","trending_topics_feature_short_title":"Trends","trending_topics_feature_title":"Trends","try_again":"Try Again","try_help_center":"Try our Help Center","try_use_different_keywords":"Try different keywords or type your full question","two_business_days":"Two business days","type_a_number":"Type a number\u2026","typically_replies_in_one_business_day":"Typically replies in one business day","typically_replies_in_two_business_days":"Typically replies in two business days","typing":"Typing","unable_to_load_the_messenger":"We're unable to load the messenger","unbranded_help_center_feature_description":"A Help Center that will not include 'Built by Intercom' in the footer.","unbranded_help_center_feature_short_title":"Unbranded Help Center","unbranded_help_center_feature_title":"Unbranded Help Center","unlimited_articles_and_collections_feature_description":"Publish an unlimited amount of articles and organize them by topic in collections.","unlimited_articles_and_collections_feature_short_title":"Unlimited articles","unlimited_articles_and_collections_feature_title":"Unlimited articles & collections","unlimited_usage_feature_description":"Unlimited Copilot usage.","unlimited_usage_feature_short_title":"Copilot","unlimited_usage_feature_title":"Unlimited usage","unread_messages":"Unread messages","unsubscribe_sync_feature_description":"Keep your customers' subscription choices in sync across Intercom and Mailchimp/Marketo.","unsubscribe_sync_feature_short_title":"Unsubscribe sync","unsubscribe_sync_feature_title":"Unsubscribe sync","updated_in_the_last_15m":"Updated in the last 15 minutes","updated_in_the_last_hour":"Updated in the last hour","updated_multiple_months_ago":"Updated over {count} months ago","updated_multiple_weeks_ago":"Updated over {count} weeks ago","updated_multiple_years_ago":"Updated over {count} years ago","updated_over_a_month_ago ":"Updated over a month ago","updated_over_a_week_ago":"Updated over a week ago","updated_over_a_year_ago":"Updated over a year ago","updated_this_week":"Updated this week","updated_today":"Updated today","updated_yesterday":"Updated yesterday","upfront_collection_form_close_out":"You can return here anytime to see responses and send updates.","upfront_collection_form_introduction":"Share some context to help the team respond better and faster.","upfront_collection_form_submission_confirmation":"Thanks for sending that context. To save time later, feel free to add more details now.","upfront_collection_form_subtitle":"Send the team some context","upfront_collection_form_subtitle_submitted":"They'll keep this context in mind","upfront_collection_form_title":"Get help faster","upfront_collection_form_title_submitted":"Sent to the team!","upload_attachment":"Upload attachment","upload_failed":"Upload failed","upload_max_files_allowed":"Maximum {limit} files allowed","upload_max_files_size":"Maximum file size is {limit}MB","upload_retry":"Retry upload","user_company_segments_feature_description":"Filter and group users and companies with segments.","user_company_segments_feature_short_title":"User & company segments","user_company_segments_feature_title":"User & company segments","user_says":"{firstName} says\u2026","usual_reply_time_header_label":"Usual reply time","view_all":"View all","view_attachments":"View attachments","view_conversation":"View conversation","view_more":"View more","view_more_details":"View more details","view_post":"View post","view_shared_media":"View shared media","voice_shortcut_hint":"Record a voice note \u2014 hold {shortcut} while the composer is empty.","voicemail_feature_description":"Turn on transcribed voicemails to easily return customer calls.","voicemail_feature_short_title":"Voicemail","voicemail_feature_title":"Voicemail","we_run_on_fin":"We run on Fin","we_run_on_intercom":"We run on Intercom","webhooks_feature_description":"Subscribe to real-time notifications of events happening in Intercom.","webhooks_feature_short_title":"Webhooks","webhooks_feature_title":"Webhooks","welcome_messages_feature_description":"Automatically message new users and visitors with a personalized greeting.","welcome_messages_feature_short_title":"Welcome messages","welcome_messages_feature_title":"Welcome messages","whatsapp_feature_description":"Send and receive WhatsApp messages from the Inbox.","whatsapp_feature_short_title":"WhatsApp","whatsapp_feature_title":"WhatsApp","whatsapp_inbound_feature_description":"WhatsApp conversations in the Inbox and sent from Workflows, free of charge.","whatsapp_inbound_feature_short_title":"Inbound WhatsApp","whatsapp_inbound_feature_title":"Inbound WhatsApp","with_teamname":"with {teamname}","within_custom_response_delay_0":"a few minutes","within_custom_response_delay_1":"a few hours","within_custom_response_delay_2":"a day","within_custom_response_delay_3":"a week","within_expected_response_delay_10800":"3 hours","within_expected_response_delay_120":"2 minutes","within_expected_response_delay_1200":"20 minutes","within_expected_response_delay_14400":"4 hours","within_expected_response_delay_172800":"2 days","within_expected_response_delay_180":"3 minutes","within_expected_response_delay_1800":"30 minutes","within_expected_response_delay_18000":"5 hours","within_expected_response_delay_21600":"6 hours","within_expected_response_delay_240":"4 minutes","within_expected_response_delay_259200":"3 days","within_expected_response_delay_300":"5 minutes","within_expected_response_delay_345600":"4 days","within_expected_response_delay_3600":"1 hour","within_expected_response_delay_43200":"12 hours","within_expected_response_delay_432000":"5 days","within_expected_response_delay_518400":"6 days","within_expected_response_delay_60":"1 minute","within_expected_response_delay_600":"10 minutes","within_expected_response_delay_604800":"1 week","within_expected_response_delay_7200":"2 hours","within_expected_response_delay_86400":"1 day","within_expected_response_delay_900":"15 minutes","workflows_for_advanced_automations_feature_description":"Automatically assign, close, and prioritize conversations and tickets, and do more with our visual automation builder.","workflows_for_advanced_automations_feature_short_title":"Workflows for advanced automation","workflows_for_advanced_automations_feature_title":"Workflows for advanced automations","workflows_for_fin_feature_description":"Add Fin to sophisticated Workflows automations to triage, handle complex customer queries and generate answers when customers take specific actions.","workflows_for_fin_feature_short_title":"Workflows for Fin","workflows_for_fin_feature_title":"Workflows for Fin","workforce_management_feature_description":"Forecast, schedule and manage your support team.","workforce_management_feature_short_title":"Workforce Management","workforce_management_feature_title":"Workforce Management","working_on_it":"Working on it...","workload_management_feature_description":"Assign the most critical conversations from various team Inboxes to the most available and relevant teammate.","workload_management_feature_short_title":"Workload management","workload_management_feature_title":"Workload management","workspace_sandbox_feature_description":"Sandbox to test features and Workflows without impacting the live workspace.","workspace_sandbox_feature_short_title":"Workspace sandbox","workspace_sandbox_feature_title":"Workspace sandbox","write_your_message":"Write your message...","written_by":"Written by","you":"You","you_are_all_up_to_date":"You're all caught up!","you_have_new_messages":"You have new messages.","you_rated_the_conversation":"You rated the conversation","you_will_get_a_reply_here_and_at_email":"You'll get a reply here and at {email}","youll_be_notified_here_and_by_email":"You will be notified here and by email","youll_be_notified_here_and_by_sms":"You'll be notified here and by SMS","your_checklists":"Your checklists","your_conversations":"Your conversations","your_email":"Your email","your_message":"Your message","your_recent_conversations":"Recent conversations","your_recent_message":"Recent message","your_recent_messages":"Recent messages","your_ticket":"Your ticket","your_ticket_case":"Your case","zendesk_support_integration_feature_description":"View Zendesk tickets or create new ones without leaving your Inbox.","zendesk_support_integration_feature_short_title":"Zendesk Support integration","zendesk_support_integration_feature_title":"Zendesk Support integration"}`);
} }]);
