!(function() {
  var d = { 302: function(d2, e2, t2) {
    var n;
    d2.exports = n || (function(d3, e3) {
      if ("undefined" != typeof window && window.crypto && (n2 = window.crypto), "undefined" != typeof self && self.crypto && (n2 = self.crypto), "undefined" != typeof globalThis && globalThis.crypto && (n2 = globalThis.crypto), !n2 && "undefined" != typeof window && window.msCrypto && (n2 = window.msCrypto), !n2 && void 0 !== t2.g && t2.g.crypto && (n2 = t2.g.crypto), !n2) try {
        n2 = t2(882);
      } catch (d4) {
      }
      var n2, r = function() {
        if (n2) {
          if ("function" == typeof n2.getRandomValues) try {
            return n2.getRandomValues(new Uint32Array(1))[0];
          } catch (d4) {
          }
          if ("function" == typeof n2.randomBytes) try {
            return n2.randomBytes(4).readInt32LE();
          } catch (d4) {
          }
        }
        throw Error("Native crypto module could not be used to get secure random number.");
      }, $ = Object.create || /* @__PURE__ */ (function() {
        function d4() {
        }
        return function(e4) {
          var t3;
          return d4.prototype = e4, t3 = new d4(), d4.prototype = null, t3;
        };
      })(), a = {}, i = a.lib = {}, o = i.Base = { extend: function(d4) {
        var e4 = $(this);
        return d4 && e4.mixIn(d4), e4.hasOwnProperty("init") && this.init !== e4.init || (e4.init = function() {
          e4.$super.init.apply(this, arguments);
        }), e4.init.prototype = e4, e4.$super = this, e4;
      }, create: function() {
        var d4 = this.extend();
        return d4.init.apply(d4, arguments), d4;
      }, init: function() {
      }, mixIn: function(d4) {
        for (var e4 in d4) d4.hasOwnProperty(e4) && (this[e4] = d4[e4]);
        d4.hasOwnProperty("toString") && (this.toString = d4.toString);
      }, clone: function() {
        return this.init.prototype.extend(this);
      } }, u = i.WordArray = o.extend({ init: function(d4, t3) {
        d4 = this.words = d4 || [], e3 != t3 ? this.sigBytes = t3 : this.sigBytes = 4 * d4.length;
      }, toString: function(d4) {
        return (d4 || s).stringify(this);
      }, concat: function(d4) {
        var e4 = this.words, t3 = d4.words, n3 = this.sigBytes, r2 = d4.sigBytes;
        if (this.clamp(), n3 % 4) for (var $2 = 0; $2 < r2; $2++) {
          var a2 = t3[$2 >>> 2] >>> 24 - $2 % 4 * 8 & 255;
          e4[n3 + $2 >>> 2] |= a2 << 24 - (n3 + $2) % 4 * 8;
        }
        else for (var i2 = 0; i2 < r2; i2 += 4) e4[n3 + i2 >>> 2] = t3[i2 >>> 2];
        return this.sigBytes += r2, this;
      }, clamp: function() {
        var e4 = this.words, t3 = this.sigBytes;
        e4[t3 >>> 2] &= 4294967295 << 32 - t3 % 4 * 8, e4.length = d3.ceil(t3 / 4);
      }, clone: function() {
        var d4 = o.clone.call(this);
        return d4.words = this.words.slice(0), d4;
      }, random: function(d4) {
        for (var e4 = [], t3 = 0; t3 < d4; t3 += 4) e4.push(r());
        return new u.init(e4, d4);
      } }), l = a.enc = {}, s = l.Hex = { stringify: function(d4) {
        for (var e4 = d4.words, t3 = d4.sigBytes, n3 = [], r2 = 0; r2 < t3; r2++) {
          var $2 = e4[r2 >>> 2] >>> 24 - r2 % 4 * 8 & 255;
          n3.push(($2 >>> 4).toString(16)), n3.push((15 & $2).toString(16));
        }
        return n3.join("");
      }, parse: function(d4) {
        for (var e4 = d4.length, t3 = [], n3 = 0; n3 < e4; n3 += 2) t3[n3 >>> 3] |= parseInt(d4.substr(n3, 2), 16) << 24 - n3 % 8 * 4;
        return new u.init(t3, e4 / 2);
      } }, c = l.Latin1 = { stringify: function(d4) {
        for (var e4 = d4.words, t3 = d4.sigBytes, n3 = [], r2 = 0; r2 < t3; r2++) {
          var $2 = e4[r2 >>> 2] >>> 24 - r2 % 4 * 8 & 255;
          n3.push(String.fromCharCode($2));
        }
        return n3.join("");
      }, parse: function(d4) {
        for (var e4 = d4.length, t3 = [], n3 = 0; n3 < e4; n3++) t3[n3 >>> 2] |= (255 & d4.charCodeAt(n3)) << 24 - n3 % 4 * 8;
        return new u.init(t3, e4);
      } }, f = l.Utf8 = { stringify: function(d4) {
        try {
          return decodeURIComponent(escape(c.stringify(d4)));
        } catch (d5) {
          throw Error("Malformed UTF-8 data");
        }
      }, parse: function(d4) {
        return c.parse(unescape(encodeURIComponent(d4)));
      } }, h = i.BufferedBlockAlgorithm = o.extend({ reset: function() {
        this._data = new u.init(), this._nDataBytes = 0;
      }, _append: function(d4) {
        "string" == typeof d4 && (d4 = f.parse(d4)), this._data.concat(d4), this._nDataBytes += d4.sigBytes;
      }, _process: function(e4) {
        var t3, n3 = this._data, r2 = n3.words, $2 = n3.sigBytes, a2 = this.blockSize, i2 = $2 / (4 * a2), o2 = (i2 = e4 ? d3.ceil(i2) : d3.max((0 | i2) - this._minBufferSize, 0)) * a2, l2 = d3.min(4 * o2, $2);
        if (o2) {
          for (var s2 = 0; s2 < o2; s2 += a2) this._doProcessBlock(r2, s2);
          t3 = r2.splice(0, o2), n3.sigBytes -= l2;
        }
        return new u.init(t3, l2);
      }, clone: function() {
        var d4 = o.clone.call(this);
        return d4._data = this._data.clone(), d4;
      }, _minBufferSize: 0 });
      i.Hasher = h.extend({ cfg: o.extend(), init: function(d4) {
        this.cfg = this.cfg.extend(d4), this.reset();
      }, reset: function() {
        h.reset.call(this), this._doReset();
      }, update: function(d4) {
        return this._append(d4), this._process(), this;
      }, finalize: function(d4) {
        return d4 && this._append(d4), this._doFinalize();
      }, blockSize: 16, _createHelper: function(d4) {
        return function(e4, t3) {
          return new d4.init(t3).finalize(e4);
        };
      }, _createHmacHelper: function(d4) {
        return function(e4, t3) {
          return new m.HMAC.init(d4, t3).finalize(e4);
        };
      } });
      var m = a.algo = {};
      return a;
    })(Math);
  }, 674: function(d2, e2, t2) {
    var n;
    n = t2(302), (function(d3) {
      var e3 = n.lib, t3 = e3.WordArray, r = e3.Hasher, $ = n.algo, a = [], i = [];
      function o(d4) {
        return (d4 - (0 | d4)) * 4294967296 | 0;
      }
      for (var u = 2, l = 0; l < 64; ) (function(e4) {
        for (var t4 = d3.sqrt(e4), n2 = 2; n2 <= t4; n2++) if (!(e4 % n2)) return false;
        return true;
      })(u) && (l < 8 && (a[l] = o(d3.pow(u, 0.5))), i[l] = o(d3.pow(u, 1 / 3)), l++), u++;
      var s = [], c = $.SHA256 = r.extend({ _doReset: function() {
        this._hash = new t3.init(a.slice(0));
      }, _doProcessBlock: function(d4, e4) {
        for (var t4 = this._hash.words, n2 = t4[0], r2 = t4[1], $2 = t4[2], a2 = t4[3], o2 = t4[4], u2 = t4[5], l2 = t4[6], c2 = t4[7], f = 0; f < 64; f++) {
          if (f < 16) s[f] = 0 | d4[e4 + f];
          else {
            var h = s[f - 15], m = (h << 25 | h >>> 7) ^ (h << 14 | h >>> 18) ^ h >>> 3, y = s[f - 2], p = (y << 15 | y >>> 17) ^ (y << 13 | y >>> 19) ^ y >>> 10;
            s[f] = m + s[f - 7] + p + s[f - 16];
          }
          var g = o2 & u2 ^ ~o2 & l2, b = n2 & r2 ^ n2 & $2 ^ r2 & $2, v = (n2 << 30 | n2 >>> 2) ^ (n2 << 19 | n2 >>> 13) ^ (n2 << 10 | n2 >>> 22), _ = c2 + ((o2 << 26 | o2 >>> 6) ^ (o2 << 21 | o2 >>> 11) ^ (o2 << 7 | o2 >>> 25)) + g + i[f] + s[f], O = v + b;
          c2 = l2, l2 = u2, u2 = o2, o2 = a2 + _ | 0, a2 = $2, $2 = r2, r2 = n2, n2 = _ + O | 0;
        }
        t4[0] = t4[0] + n2 | 0, t4[1] = t4[1] + r2 | 0, t4[2] = t4[2] + $2 | 0, t4[3] = t4[3] + a2 | 0, t4[4] = t4[4] + o2 | 0, t4[5] = t4[5] + u2 | 0, t4[6] = t4[6] + l2 | 0, t4[7] = t4[7] + c2 | 0;
      }, _doFinalize: function() {
        var e4 = this._data, t4 = e4.words, n2 = 8 * this._nDataBytes, r2 = 8 * e4.sigBytes;
        return t4[r2 >>> 5] |= 128 << 24 - r2 % 32, t4[(r2 + 64 >>> 9 << 4) + 14] = d3.floor(n2 / 4294967296), t4[(r2 + 64 >>> 9 << 4) + 15] = n2, e4.sigBytes = 4 * t4.length, this._process(), this._hash;
      }, clone: function() {
        var d4 = r.clone.call(this);
        return d4._hash = this._hash.clone(), d4;
      } });
      n.SHA256 = r._createHelper(c), n.HmacSHA256 = r._createHmacHelper(c);
    })(Math), d2.exports = n.SHA256;
  }, 616: function() {
  }, 882: function() {
  } }, e = {};
  function t(n) {
    var r = e[n];
    if (void 0 !== r) return r.exports;
    var $ = e[n] = { exports: {} };
    return d[n].call($.exports, $, $.exports, t), $.exports;
  }
  t.n = function(d2) {
    var e2 = d2 && d2.__esModule ? function() {
      return d2.default;
    } : function() {
      return d2;
    };
    return t.d(e2, { a: e2 }), e2;
  }, t.d = function(d2, e2) {
    for (var n in e2) t.o(e2, n) && !t.o(d2, n) && Object.defineProperty(d2, n, { enumerable: true, get: e2[n] });
  }, t.g = (function() {
    if ("object" == typeof globalThis) return globalThis;
    try {
      return this || Function("return this")();
    } catch (d2) {
      if ("object" == typeof window) return window;
    }
  })(), t.o = function(d2, e2) {
    return Object.prototype.hasOwnProperty.call(d2, e2);
  }, t.rv = function() {
    return "1.3.15";
  }, t.ruid = "bundler=rspack@1.3.15", (function() {
    "use strict";
    (S = y || (y = {})).WINDOWS_PHONE = "Windows Phone", S.ANDROID = "android", S.IOS = "ios", S.PC = "pc", (A = p || (p = {})).MUSICAL_LY = "musical_ly", A.MUSICALLY_GO = "musically_go", A.TRILL = "trill", A.ULTRALITE = "ultralite", A.LEMON8 = "lemon8", A.TTLINK = "ttlink", (m = {})[p.LEMON8] = {}, m[p.TTLINK] = {}, m[p.MUSICAL_LY] = ((f = {})[y.IOS] = "33.4.0", f[y.ANDROID] = "23.1.0", f), m[p.TRILL] = ((h = {})[y.IOS] = "33.4.0", h[y.ANDROID] = "23.1.0", h), (T = g || (g = {})).STANDARD = "standard", T.AGENT = "agent";
    var d2, e2, n, r, $, a, i, o, u, l, s, c, f, h, m, y, p, g, b, v, _, O, N, P, C, I, E, S, A, T, w, L, D, x, R, j, M, F, k, B, H, G, U, V, K, W, Z, Y, z, J, X = function() {
      return "undefined" != typeof window ? window : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : void 0 !== t.g ? t.g : Function("return this")();
    }, Q = function() {
      return X().TiktokAnalyticsObject || "ttq";
    }, q = function() {
      return X()[Q()];
    }, dd = function(d10) {
      try {
        var e5 = q()._plugins || {};
        if (null != e5[d10]) return !!e5[d10];
        return true;
      } catch (d11) {
        return true;
      }
    }, de = /^\w[-\w.+]*@([A-Za-z0-9][-A-Za-z0-9]+\.)+[A-Za-z]{2,14}$/, dt = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, dn = function(d10) {
      return !(d10.length > 128) && !(d10.length < 6) && de.test(d10);
    }, dr = function(d10) {
      return !!d10.toLowerCase().match(/^([a-f0-9]{64})$/);
    }, d$ = function(d10) {
      if (0 === d10.length) return null;
      if ("=" === d10.charAt(d10.length - 1)) try {
        var e5 = atob(d10), t2 = dr(e5);
        return true === t2 ? e5 : null;
      } catch (d11) {
      }
      return null;
    }, da = function(d10) {
      if (0 === d10.length) return null;
      if ("=" === d10.charAt(d10.length - 1)) try {
        for (var e5 = atob(d10), t2 = "", n2 = 0; n2 < e5.length; n2++) {
          var r2 = e5.charCodeAt(n2).toString(16);
          t2 += 2 === r2.length ? r2 : "0" + r2;
        }
        var $2 = dr(t2);
        return true === $2 ? t2 : null;
      } catch (d11) {
      }
      return null;
    }, di = function(d10) {
      return !(d10.length < 3) && dt.test(d10);
    };
    (w = b || (b = {})).EMPTY_VALUE = "empty_value", w.WRONG_FORMAT = "wrong_format", w.CORRECT_FORMAT = "correct_format", w.HASHED = "hashed", w.HASHED_ERR = "hashed_err", w.HASHED_CORRECT = "hashed_correct", w.PLAINTEXT_EMAIL = "plaintext_email", w.PLAINTEXT_PHONE = "plaintext_phone", (L = v || (v = {})).EMPTY_VALUE = "empty_value", L.PLAIN_EMAIL = "plain_email", L.PLAIN_PHONE = "plain_phone", L.HASHED = "hashed", L.FILTER_EVENTS = "filter_events", L.UNKNOWN_INVALID = "unknown_invalid", L.BASE64_STRING_HASHED = "base64_string_hashed", L.BASE64_HEX_HASHED = "base64_hex_hashed", L.PLAIN_MDN_EMAIL = "plain_mdn_email", L.ZIP_CODE_IS_NOT_HASHED = "zip_code_is_not_hashed", L.ZIP_CODE_IS_NOT_US = "zip_code_is_not_us", L.ZIP_CODE_IS_HASHED = "zip_code_is_hashed", L.ZIP_CODE_IS_US = "zip_code_is_us", (D = _ || (_ = {})).Manual = "manual", D.ManualV2 = "manual_v2", D.Auto = "auto", D.EBManual = "eb_manual", (x = O || (O = {})).empty = "empty", x.whitespace = "whitespace", x.hardcode = "hardcode", x.encode = "encode", (R = N || (N = {})).letterCase = "letter_case", R.isNotValidEmail = "is_not_valid_email", R.isNotPossibleEmail = "is_not_possible_email", R.domainTypo = "domain_typo", R.addressFormat = "address_format", (j = P || (P = {})).invalidCountry = "invalid_country", j.notANumber = "not_a_number", j.tooShort = "too_short", j.tooLong = "too_long", j.invalidLength = "invalid_length", j.emptyCountryCodeThroughIP = "empty_country_code_through_ip", j.invalidCountryAfterInjectPlus = "invalid_country_after_inject_plus", j.notANumberAfterInjectPlus = "not_a_number_after_inject_plus", j.tooShortAfterInjectPlus = "too_short_after_inject_plus", j.tooLongAfterInjectPlus = "too_long_after_inject_plus", j.invalidLengthAfterInjectPlus = "invalid_length_after_inject_plus", j.invalidCountryAfterInjectCountry = "invalid_country_after_inject_country", j.notANumberAfterInjectCountry = "not_a_number_after_inject_country", j.tooShortAfterInjectCountry = "too_short_after_inject_country", j.tooLongAfterInjectCountry = "too_long_after_inject_country", j.invalidLengthAfterInjectCountry = "invalid_length_after_inject_country", (M = C || (C = {})).missing = "missing", M.valid = "valid", M.invalid = "invalid";
    var du = { raw_email: { label: C.missing }, raw_auto_email: { label: C.missing }, raw_phone: { label: C.missing }, raw_auto_phone: { label: C.missing }, hashed_email: { label: C.missing }, hashed_phone: { label: C.missing }, raw_eb_email: { label: C.missing }, raw_eb_phone: { label: C.missing }, hashed_eb_email: { label: C.missing }, hashed_eb_phone: { label: C.missing } };
    (F = I || (I = {}))[F.UNKNOWN = 0] = "UNKNOWN", F[F.HOLD = 1] = "HOLD", F[F.REVOKE = 2] = "REVOKE", F[F.GRANT = 3] = "GRANT";
    var dl = { email: "raw_email", eb_email: "raw_eb_email", phone_number: "raw_phone", auto_email: "raw_auto_email", auto_phone_number: "raw_auto_phone", sha256_email: "hashed_email", sha256_phone_number: "hashed_phone" }, ds = { error: [] };
    (k = E || (E = {})).LOAD_START = "load_start", k.LOAD_END = "load_end", k.BEFORE_INIT = "before_init", k.INIT_START = "init_start", k.INIT_END = "init_end", k.JSB_INIT_START = "jsb_init_start", k.JSB_INIT_END = "jsb_init_end", k.BEFORE_AD_INFO_INIT_START = "before_ad_info_init_start", k.AD_INFO_INIT_START = "ad_info_init_start", k.AD_INFO_INIT_END = "ad_info_init_end", k.IDENTIFY_INIT_START = "identify_init_start", k.IDENTIFY_INIT_END = "identify_init_end", k.PLUGIN_INIT_START = "_init_start", k.PLUGIN_INIT_END = "_init_end", k.PIXEL_SEND = "pixel_send", k.PIXEL_SEND_PCM = "pixel_send_PCM", k.JSB_SEND = "jsb_send", k.HTTP_SEND = "http_send", k.HANDLE_CACHE = "handle_cache", k.INIT_ERROR = "init_error", k.PIXEL_EMPTY = "pixel_empty", k.JSB_ERROR = "jsb_error", k.API_ERROR = "api_error", k.PLUGIN_ERROR = "plugin_error", k.CUSTOM_INFO = "custom_info", k.CUSTOM_ERROR = "custom_error", k.CUSTOM_TIMER = "custom_timer", B || (B = (function() {
      var d10, e5 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], n2 = arguments[1];
      n2 || (n2 = "undefined" != typeof window ? window : null);
      var r2 = n2 && (n2.crypto || n2.msCrypto);
      if (r2) return function() {
        var d11 = new Uint8Array(1);
        return r2.getRandomValues(d11), d11[0] / 255;
      };
      try {
        var $2 = t(616);
        return function() {
          return $2.randomBytes(1).readUInt8() / 255;
        };
      } catch (d11) {
      }
      if (e5) return function() {
        return Math.random();
      };
      throw (d10 = Error("secure crypto unusable, insecure Math.random not allowed")).source = "ulid", d10;
    })());
    var dc = function(d10) {
      return d10;
    };
    /function WeakSet\(\) \{[\s\S]*\[native code\][\s\S]*\}/.test(WeakSet.toString()), /function WeakMap\(\) \{[\s\S]*\[native code\][\s\S]*\}/.test(WeakMap.toString()), /function Date\(\) \{[\s\S]*\[native code\][\s\S]*\}/.test(Date.toString());
    var df = { missing: 1, valid: 2, invalid: 3 }, dh = { hit: false, labelName: C.valid }, dm = function() {
      return Object.assign({}, { label: C.valid });
    }, dy = function(d10, e5, t2) {
      void 0 === t2 && (t2 = dm());
      var n2, r2 = [[]];
      e5.forEach(function(d11) {
        if (Array.isArray(d11)) {
          var e7 = [];
          d11.forEach(function(d12) {
            r2.forEach(function(t3) {
              e7.push([].concat(t3, [d12]));
            });
          }), r2 = e7;
        } else r2.forEach(function(e10) {
          e10.push(d11);
        });
      });
      var $2 = [];
      (null == t2 ? void 0 : t2.suggested_values) && t2.suggested_values.length > 0 && (n2 = t2.suggested_values[0]), r2.forEach(function(e7) {
        for (var t3 = [], r3 = Object.assign({}, dh), a3 = n2, i2 = 0; i2 < e7.length; i2++) {
          var o2 = e7[i2], u2 = a3 || d10, l2 = o2.execute(u2, r3);
          if (l2.suggestedValue && (a3 = l2.suggestedValue), t3.push(l2), r3 = l2, !o2.next(l2)) break;
        }
        $2.push(t3);
      });
      var a2 = [];
      return $2.forEach(function(d11) {
        var e7;
        d11.forEach(function(d12) {
          var n3, r3, $3;
          t2.label = df[d12.labelName] > df[t2.label] ? d12.labelName : t2.label, d12.abnormalType && !(null == (n3 = t2.abnormal_types) ? void 0 : n3.includes(d12.abnormalType)) && ((null == (r3 = t2.abnormal_types) ? void 0 : r3.push(d12.abnormalType)) || (t2.abnormal_types = [d12.abnormalType])), d12.suggestedValue && ($3 = d12.suggestedValue, e7 = dc($3));
        }), e7 && a2.push(e7);
      }), a2.length > 0 && (t2.suggested_values = Array.from(new Set(a2))), t2;
    }, dp = { isHash: function(d10) {
      return false;
    }, genIdentifierLabelByUserProperties: function(d10) {
      return {};
    } }, dg = { validatePhoneNumberLength: function(d10) {
    }, parsePhoneNumberFromString: function(d10) {
    } }, db = { tryDecodeHashedBase64String: function(d10) {
      return null;
    }, tryDecodeHashedBase64Hex: function(d10) {
      return null;
    } }, dv = { checkEmailFormat: function(d10) {
      return false;
    }, checkMDNEmailFormat: function(d10) {
      return false;
    } }, d_ = ["", "undefined", "null", "0"], dO = function(d10, e5) {
      void 0 === e5 && (e5 = dh);
      var t2 = false, n2 = d10.replace(/&.*;/, ""), r2 = db.tryDecodeHashedBase64Hex(n2), $2 = db.tryDecodeHashedBase64String(n2);
      return ((r2 || $2) && (t2 = true, n2 = r2 || $2), t2 = n2 !== d10) ? { hit: t2, labelName: C.invalid, abnormalType: O.encode, suggestedValue: n2 } : { hit: t2, labelName: e5.labelName };
    }, dN = /\+.*$/, dP = /\.|\+.*$/g, dC = { "gmail.com": { cut: dP }, "googlemail.com": { cut: dP, aliasOf: "gmail.com" }, "hotmail.com": { cut: dN }, "live.com": { cut: dP }, "outlook.com": { cut: dN } }, dI = function(d10) {
      if ("string" != typeof d10) return d10;
      var e5 = d10.toLowerCase().split(/@/);
      if (2 !== e5.length) return d10;
      var t2 = e5[0], n2 = e5[1];
      return dC.hasOwnProperty(n2) && (dC[n2].hasOwnProperty("cut") && (t2 = t2.replace(dC[n2].cut, "")), dC[n2].hasOwnProperty("aliasOf") && (n2 = dC[n2].aliasOf)), t2 + "@" + n2;
    }, dE = { domainThreshold: 2, secondLevelThreshold: 2, topLevelThreshold: 2, defaultDomains: ["msn.com", "bellsouth.net", "telus.net", "comcast.net", "optusnet.com.au", "earthlink.net", "sky.com", "icloud.com", "mac.com", "sympatico.ca", "googlemail.com", "att.net", "xtra.co.nz", "web.de", "cox.net", "gmail.com", "ymail.com", "aim.com", "rogers.com", "verizo.net", "rocketmail.com", "google.com", "optonline.net", "sbcglobal.net", "aol.com", "me.com", "btinternet.com", "charter.net", "shaw.ca"], defaultSecondLevelDomains: ["yahoo", "hotmail", "mail", "live", "outlook", "gmx"], defaultTopLevelDomains: ["com", "com.au", "com.tw", "ca", "co.nz", "co.uk", "de", "fr", "it", "ru", "net", "org", "edu", "gov", "jp", "nl", "kr", "se", "eu", "ie", "co.il", "us", "at", "be", "dk", "hk", "es", "gr", "ch", "no", "cz", "in", "net", "net.au", "info", "biz", "mil", "co.jp", "sg", "hu"], run: function(d10) {
      d10.domains = d10.domains || dE.defaultDomains, d10.secondLevelDomains = d10.secondLevelDomains || dE.defaultSecondLevelDomains, d10.topLevelDomains = d10.topLevelDomains || dE.defaultTopLevelDomains, d10.distanceFunction = d10.distanceFunction || dE.sift3Distance;
      var e5 = function(d11) {
        return d11;
      }, t2 = d10.suggested || e5, n2 = d10.empty || e5, r2 = dE.suggest(dE.encodeEmail(d10.email), d10.domains, d10.secondLevelDomains, d10.topLevelDomains, d10.distanceFunction);
      return r2 ? t2(r2) : n2();
    }, suggest: function(d10, e5, t2, n2, r2) {
      d10 = d10.toLowerCase();
      var $2 = this.splitEmail(d10);
      if (!$2 || t2 && n2 && -1 !== t2.indexOf($2.secondLevelDomain) && -1 !== n2.indexOf($2.topLevelDomain)) return false;
      var a2 = this.findClosestDomain($2.domain, e5, r2, this.domainThreshold);
      if (a2) if (a2 == $2.domain) return false;
      else return { address: $2.address, domain: a2, full: $2.address + "@" + a2 };
      var i2 = this.findClosestDomain($2.secondLevelDomain, t2, r2, this.secondLevelThreshold), o2 = this.findClosestDomain($2.topLevelDomain, n2, r2, this.topLevelThreshold);
      if ($2.domain) {
        var u2 = $2.domain, l2 = false;
        if (i2 && i2 != $2.secondLevelDomain && (u2 = u2.replace($2.secondLevelDomain, i2), l2 = true), o2 && o2 != $2.topLevelDomain && (u2 = u2.replace($2.topLevelDomain, o2), l2 = true), true == l2) return { address: $2.address, domain: u2, full: $2.address + "@" + u2 };
      }
      return false;
    }, findClosestDomain: function(d10, e5, t2, n2) {
      n2 = n2 || this.topLevelThreshold;
      var r2, $2 = 99, a2 = null;
      if (!d10 || !e5) return false;
      t2 || (t2 = this.sift3Distance);
      for (var i2 = 0; i2 < e5.length; i2++) {
        if (d10 === e5[i2]) return d10;
        (r2 = t2(d10, e5[i2])) < $2 && ($2 = r2, a2 = e5[i2]);
      }
      return $2 <= n2 && null !== a2 && a2;
    }, sift3Distance: function(d10, e5) {
      if (null == d10 || 0 === d10.length) if (null == e5 || 0 === e5.length) return 0;
      else return e5.length;
      if (null == e5 || 0 === e5.length) return d10.length;
      for (var t2 = 0, n2 = 0, r2 = 0, $2 = 0; t2 + n2 < d10.length && t2 + r2 < e5.length; ) {
        if (d10.charAt(t2 + n2) == e5.charAt(t2 + r2)) $2++;
        else {
          n2 = 0, r2 = 0;
          for (var a2 = 0; a2 < 5; a2++) {
            if (t2 + a2 < d10.length && d10.charAt(t2 + a2) == e5.charAt(t2)) {
              n2 = a2;
              break;
            }
            if (t2 + a2 < e5.length && d10.charAt(t2) == e5.charAt(t2 + a2)) {
              r2 = a2;
              break;
            }
          }
        }
        t2++;
      }
      return (d10.length + e5.length) / 2 - $2;
    }, splitEmail: function(d10) {
      var e5 = d10.trim().split("@");
      if (e5.length < 2) return false;
      for (var t2 = 0; t2 < e5.length; t2++) if ("" === e5[t2]) return false;
      var n2 = e5.pop();
      if (!n2) return false;
      var r2 = n2.split("."), $2 = "", a2 = "";
      if (0 == r2.length) return false;
      if (1 == r2.length) a2 = r2[0];
      else {
        $2 = r2[0];
        for (var t2 = 1; t2 < r2.length; t2++) a2 += r2[t2] + ".";
        a2 = a2.substring(0, a2.length - 1);
      }
      return { topLevelDomain: a2, secondLevelDomain: $2, domain: n2, address: e5.join("@") };
    }, encodeEmail: function(d10) {
      var e5 = encodeURI(d10);
      return e5.replace("%20", " ").replace("%25", "%").replace("%5E", "^").replace("%60", "`").replace("%7B", "{").replace("%7C", "|").replace("%7D", "}");
    } }, dS = /^[^@]+@[^@]+$/, dA = [{ name: "empty", execute: function(d10, e5) {
      var t2 = d_.indexOf(d10) > -1;
      return t2 ? { hit: t2, labelName: C.invalid, abnormalType: O.empty } : { hit: t2, labelName: e5.labelName };
    }, next: function(d10) {
      return !d10.hit;
    } }, { name: "whitespace", execute: function(d10, e5) {
      var t2 = d10.replace(/\s/, "");
      return t2 === d10 ? { hit: false, labelName: e5.labelName } : { hit: true, labelName: C.invalid, abnormalType: O.whitespace, suggestedValue: t2 };
    }, next: function() {
      return true;
    } }, { name: "is_not_valid_email", execute: function(d10, e5) {
      var t2 = !dv.checkMDNEmailFormat(d10);
      return t2 ? { hit: t2, labelName: C.invalid, abnormalType: N.isNotValidEmail } : { hit: t2, labelName: e5.labelName };
    }, next: function() {
      return true;
    } }, { name: "letter_case", execute: function(d10, e5) {
      var t2 = d10.toLowerCase(), n2 = t2 !== d10;
      return n2 ? { hit: n2, labelName: e5.labelName, abnormalType: N.letterCase, suggestedValue: t2 } : { hit: n2, labelName: e5.labelName };
    }, next: function() {
      return true;
    } }, { name: "is_not_possible_email", execute: function(d10, e5) {
      var t2 = !dS.test(d10);
      return t2 ? { hit: t2, labelName: C.invalid, abnormalType: N.isNotPossibleEmail } : { hit: t2, labelName: e5.labelName };
    }, next: function(d10) {
      return !d10.hit;
    } }, { name: "domain_typo", execute: function(d10, e5) {
      var t2 = "";
      dE.run({ email: d10, suggested: function(d11) {
        t2 = d11.full;
      }, empty: function() {
      } });
      var n2 = !!t2 && t2 !== d10;
      return n2 ? { hit: n2, labelName: e5.labelName, abnormalType: N.domainTypo, suggestedValue: t2 } : { hit: n2, labelName: e5.labelName };
    }, next: function() {
      return true;
    } }, { name: "address_format", execute: function(d10, e5) {
      var t2 = dI(d10), n2 = t2 !== d10;
      return n2 ? { hit: n2, labelName: C.invalid, abnormalType: N.addressFormat, suggestedValue: t2 } : { hit: n2, labelName: e5.labelName };
    }, next: function() {
      return true;
    } }], dT = function(d10, e5, t2) {
      void 0 === e5 && (e5 = ""), void 0 === t2 && (t2 = dg.parsePhoneNumberFromString);
      var n2 = d10, r2 = e5 ? t2(d10, e5) : t2(d10);
      return r2 ? n2 = "86" === r2.countryCallingCode ? r2.nationalNumber : r2.number : d10.replace(/[^0-9]/g, "").length > 0 && (n2 = d10.replace(/[^0-9]/g, "")), n2;
    }, dw = { NOT_A_NUMBER: P.notANumber, INVALID_COUNTRY: P.invalidCountry, TOO_SHORT: P.tooShort, TOO_LONG: P.tooLong, INVALID_LENGTH: P.invalidLength }, dL = { INVALID_COUNTRY: P.invalidCountryAfterInjectPlus, TOO_SHORT: P.tooShortAfterInjectPlus, TOO_LONG: P.tooLongAfterInjectPlus, INVALID_LENGTH: P.invalidLengthAfterInjectPlus, NOT_A_NUMBER: P.notANumberAfterInjectPlus }, dD = { EMPTY_COUNTRY_CODE_THROUGH_IP: P.emptyCountryCodeThroughIP, INVALID_COUNTRY: P.invalidCountryAfterInjectCountry, TOO_SHORT: P.tooShortAfterInjectCountry, TOO_LONG: P.tooLongAfterInjectCountry, INVALID_LENGTH: P.invalidLengthAfterInjectCountry, NOT_A_NUMBER: P.notANumberAfterInjectCountry }, dx = [{ name: "lib_rule", execute: function(d10, e5) {
      var t2 = dg.validatePhoneNumberLength(d10), n2 = { hit: false, labelName: e5.labelName };
      t2 && (n2.hit = true, n2.labelName = C.invalid, n2.abnormalType = dw[t2]);
      var r2 = dT(d10);
      return r2 !== d10 && (n2.suggestedValue = r2), n2;
    }, next: function(d10) {
      return d10.hit && d10.abnormalType === P.invalidCountry;
    } }, [{ name: "lib_rule_after_inject_plus", execute: function(d10, e5) {
      var t2 = "+" + d10, n2 = dg.validatePhoneNumberLength(t2);
      return n2 ? { hit: true, labelName: C.invalid, abnormalType: dL[n2] } : (t2 = dT(t2), { hit: false, labelName: e5.labelName, suggestedValue: t2 });
    }, next: function() {
      return true;
    } }, { name: "lib_rule_after_inject_country", execute: function(d10, e5) {
      var t2 = ((q() || [])._cc || "").toUpperCase();
      if (!t2) return { hit: true, labelName: C.invalid, abnormalType: dD.EMPTY_COUNTRY_CODE_THROUGH_IP };
      var n2 = dg.validatePhoneNumberLength(d10, t2);
      if (n2) return { hit: true, labelName: C.invalid, abnormalType: dD[n2] };
      var r2 = dT(d10, t2);
      return { hit: false, labelName: e5.labelName, suggestedValue: r2 };
    }, next: function() {
      return true;
    } }]], dR = { raw_email: dA, raw_eb_email: dA, raw_eb_phone: dx, raw_auto_email: dA, raw_phone: dx, raw_auto_phone: dx, hashed_email: [], hashed_phone: [], hashed_eb_email: [], hashed_eb_phone: [] }, dj = function(d10, e5, t2) {
      return void 0 === t2 && (t2 = dm()), dy(d10, dR[e5], t2);
    }, dM = function(d10, e5, t2) {
      var n2 = {}, r2 = dO(d10, dh), $2 = { label: r2.labelName };
      return r2.abnormalType && ($2.abnormal_types = [r2.abnormalType]), r2.suggestedValue && ($2.suggested_values = [r2.suggestedValue]), dp.isHash(d10) ? n2[t2] = dj(d10, t2, $2) : n2[e5] = dj(d10, e5, $2), n2;
    }, dF = function(d10, e5) {
      return Object.assign(d10, e5);
    }, dk = function(d10) {
      var e5 = {};
      try {
        if (!d10) return e5;
        Object.entries(d10).forEach(function(d11) {
          var t2, n2, r2, $2, a2, i2, o2 = d11[0], u2 = d11[1];
          if (void 0 === u2) {
            var l2, s2 = dl[o2];
            e5 = dF(e5, ((l2 = {})[s2] = du[s2], l2));
            return;
          }
          switch (o2) {
            case "email":
            case "sha256_email":
              e5 = dF(e5, (t2 = String(u2), dM(t2, "raw_email", "hashed_email")));
              break;
            case "auto_email":
              e5 = dF(e5, (n2 = String(u2), dM(n2, "raw_auto_email", "hashed_email")));
              break;
            case "phone_number":
            case "sha256_phone_number":
              e5 = dF(e5, (r2 = String(u2), dM(r2, "raw_phone", "hashed_phone")));
              break;
            case "eb_phone_number":
              e5 = dF(e5, ($2 = String(u2), dM($2, "raw_eb_phone", "hashed_eb_phone")));
              break;
            case "auto_phone_number":
              e5 = dF(e5, (a2 = String(u2), dM(a2, "raw_auto_phone", "hashed_phone")));
              break;
            case "eb_email":
              e5 = dF(e5, (i2 = String(u2), dM(i2, "raw_eb_email", "hashed_eb_email")));
          }
          return e5;
        });
      } catch (d11) {
        !(function(d12, e7, t2, n2) {
          void 0 === t2 && (t2 = {}), void 0 === n2 && (n2 = false);
          try {
            var r2 = q(), $2 = null == r2.getPlugin ? void 0 : r2.getPlugin("Monitor");
            $2 && $2.error && "function" == typeof $2.error ? $2.error.call($2, d12, e7, t2, n2) : dd("Monitor") && ds.error.push({ event: d12, err: e7, detail: t2, withoutJSB: n2 });
          } catch (d13) {
          }
        })(E.CUSTOM_ERROR, d11, { custom_name: "gen_identifier_label_error" });
      }
      return e5;
    }, dB = { version: 4, country_calling_codes: { 1: ["US", "AG", "AI", "AS", "BB", "BM", "BS", "CA", "DM", "DO", "GD", "GU", "JM", "KN", "KY", "LC", "MP", "MS", "PR", "SX", "TC", "TT", "VC", "VG", "VI"], 7: ["RU", "KZ"], 20: ["EG"], 27: ["ZA"], 30: ["GR"], 31: ["NL"], 32: ["BE"], 33: ["FR"], 34: ["ES"], 36: ["HU"], 39: ["IT", "VA"], 40: ["RO"], 41: ["CH"], 43: ["AT"], 44: ["GB", "GG", "IM", "JE"], 45: ["DK"], 46: ["SE"], 47: ["NO", "SJ"], 48: ["PL"], 49: ["DE"], 51: ["PE"], 52: ["MX"], 53: ["CU"], 54: ["AR"], 55: ["BR"], 56: ["CL"], 57: ["CO"], 58: ["VE"], 60: ["MY"], 61: ["AU", "CC", "CX"], 62: ["ID"], 63: ["PH"], 64: ["NZ"], 65: ["SG"], 66: ["TH"], 81: ["JP"], 82: ["KR"], 84: ["VN"], 86: ["CN"], 90: ["TR"], 91: ["IN"], 92: ["PK"], 93: ["AF"], 94: ["LK"], 95: ["MM"], 98: ["IR"], 211: ["SS"], 212: ["MA", "EH"], 213: ["DZ"], 216: ["TN"], 218: ["LY"], 220: ["GM"], 221: ["SN"], 222: ["MR"], 223: ["ML"], 224: ["GN"], 225: ["CI"], 226: ["BF"], 227: ["NE"], 228: ["TG"], 229: ["BJ"], 230: ["MU"], 231: ["LR"], 232: ["SL"], 233: ["GH"], 234: ["NG"], 235: ["TD"], 236: ["CF"], 237: ["CM"], 238: ["CV"], 239: ["ST"], 240: ["GQ"], 241: ["GA"], 242: ["CG"], 243: ["CD"], 244: ["AO"], 245: ["GW"], 246: ["IO"], 247: ["AC"], 248: ["SC"], 249: ["SD"], 250: ["RW"], 251: ["ET"], 252: ["SO"], 253: ["DJ"], 254: ["KE"], 255: ["TZ"], 256: ["UG"], 257: ["BI"], 258: ["MZ"], 260: ["ZM"], 261: ["MG"], 262: ["RE", "YT"], 263: ["ZW"], 264: ["NA"], 265: ["MW"], 266: ["LS"], 267: ["BW"], 268: ["SZ"], 269: ["KM"], 290: ["SH", "TA"], 291: ["ER"], 297: ["AW"], 298: ["FO"], 299: ["GL"], 350: ["GI"], 351: ["PT"], 352: ["LU"], 353: ["IE"], 354: ["IS"], 355: ["AL"], 356: ["MT"], 357: ["CY"], 358: ["FI", "AX"], 359: ["BG"], 370: ["LT"], 371: ["LV"], 372: ["EE"], 373: ["MD"], 374: ["AM"], 375: ["BY"], 376: ["AD"], 377: ["MC"], 378: ["SM"], 380: ["UA"], 381: ["RS"], 382: ["ME"], 383: ["XK"], 385: ["HR"], 386: ["SI"], 387: ["BA"], 389: ["MK"], 420: ["CZ"], 421: ["SK"], 423: ["LI"], 500: ["FK"], 501: ["BZ"], 502: ["GT"], 503: ["SV"], 504: ["HN"], 505: ["NI"], 506: ["CR"], 507: ["PA"], 508: ["PM"], 509: ["HT"], 590: ["GP", "BL", "MF"], 591: ["BO"], 592: ["GY"], 593: ["EC"], 594: ["GF"], 595: ["PY"], 596: ["MQ"], 597: ["SR"], 598: ["UY"], 599: ["CW", "BQ"], 670: ["TL"], 672: ["NF"], 673: ["BN"], 674: ["NR"], 675: ["PG"], 676: ["TO"], 677: ["SB"], 678: ["VU"], 679: ["FJ"], 680: ["PW"], 681: ["WF"], 682: ["CK"], 683: ["NU"], 685: ["WS"], 686: ["KI"], 687: ["NC"], 688: ["TV"], 689: ["PF"], 690: ["TK"], 691: ["FM"], 692: ["MH"], 850: ["KP"], 852: ["HK"], 853: ["MO"], 855: ["KH"], 856: ["LA"], 880: ["BD"], 886: ["TW"], 960: ["MV"], 961: ["LB"], 962: ["JO"], 963: ["SY"], 964: ["IQ"], 965: ["KW"], 966: ["SA"], 967: ["YE"], 968: ["OM"], 970: ["PS"], 971: ["AE"], 972: ["IL"], 973: ["BH"], 974: ["QA"], 975: ["BT"], 976: ["MN"], 977: ["NP"], 992: ["TJ"], 993: ["TM"], 994: ["AZ"], 995: ["GE"], 996: ["KG"], 998: ["UZ"] }, countries: { AC: ["247", "00", "(?:[01589]\\d|[46])\\d{4}", [5, 6]], AD: ["376", "00", "(?:1|6\\d)\\d{7}|[135-9]\\d{5}", [6, 8, 9], [["(\\d{3})(\\d{3})", "$1 $2", ["[135-9]"]], ["(\\d{4})(\\d{4})", "$1 $2", ["1"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["6"]]]], AE: ["971", "00", "(?:[4-7]\\d|9[0-689])\\d{7}|800\\d{2,9}|[2-4679]\\d{7}", [5, 6, 7, 8, 9, 10, 11, 12], [["(\\d{3})(\\d{2,9})", "$1 $2", ["60|8"]], ["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["[236]|[479][2-8]"], "0$1"], ["(\\d{3})(\\d)(\\d{5})", "$1 $2 $3", ["[479]"]], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["5"], "0$1"]], "0"], AF: ["93", "00", "[2-7]\\d{8}", [9], [["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[2-7]"], "0$1"]], "0"], AG: ["1", "011", "(?:268|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "1|([457]\\d{6})$", "268$1", 0, "268"], AI: ["1", "011", "(?:264|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "1|([2457]\\d{6})$", "264$1", 0, "264"], AL: ["355", "00", "(?:700\\d\\d|900)\\d{3}|8\\d{5,7}|(?:[2-5]|6\\d)\\d{7}", [6, 7, 8, 9], [["(\\d{3})(\\d{3,4})", "$1 $2", ["80|9"], "0$1"], ["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["4[2-6]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[2358][2-5]|4"], "0$1"], ["(\\d{3})(\\d{5})", "$1 $2", ["[23578]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["6"], "0$1"]], "0"], AM: ["374", "00", "(?:[1-489]\\d|55|60|77)\\d{6}", [8], [["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["[89]0"], "0 $1"], ["(\\d{3})(\\d{5})", "$1 $2", ["2|3[12]"], "(0$1)"], ["(\\d{2})(\\d{6})", "$1 $2", ["1|47"], "(0$1)"], ["(\\d{2})(\\d{6})", "$1 $2", ["[3-9]"], "0$1"]], "0"], AO: ["244", "00", "[29]\\d{8}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[29]"]]]], AR: ["54", "00", "(?:11|[89]\\d\\d)\\d{8}|[2368]\\d{9}", [10, 11], [["(\\d{4})(\\d{2})(\\d{4})", "$1 $2-$3", ["2(?:2[024-9]|3[0-59]|47|6[245]|9[02-8])|3(?:3[28]|4[03-9]|5[2-46-8]|7[1-578]|8[2-9])", "2(?:[23]02|6(?:[25]|4[6-8])|9(?:[02356]|4[02568]|72|8[23]))|3(?:3[28]|4(?:[04679]|3[5-8]|5[4-68]|8[2379])|5(?:[2467]|3[237]|8[2-5])|7[1-578]|8(?:[2469]|3[2578]|5[4-8]|7[36-8]|8[5-8]))|2(?:2[24-9]|3[1-59]|47)", "2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3[78]|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8[23])|7[1-578]|8(?:[2469]|3[278]|5[56][46]|86[3-6]))|2(?:2[24-9]|3[1-59]|47)|38(?:[58][78]|7[378])|3(?:4[35][56]|58[45]|8(?:[38]5|54|76))[4-6]", "2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3(?:5(?:4[0-25689]|[56])|[78])|58|8[2379])|5(?:[2467]|3[237]|8(?:[23]|4(?:[45]|60)|5(?:4[0-39]|5|64)))|7[1-578]|8(?:[2469]|3[278]|54(?:4|5[13-7]|6[89])|86[3-6]))|2(?:2[24-9]|3[1-59]|47)|38(?:[58][78]|7[378])|3(?:454|85[56])[46]|3(?:4(?:36|5[56])|8(?:[38]5|76))[4-6]"], "0$1", 1], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2-$3", ["1"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{4})", "$1-$2-$3", ["[68]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2-$3", ["[23]"], "0$1", 1], ["(\\d)(\\d{4})(\\d{2})(\\d{4})", "$2 15-$3-$4", ["9(?:2[2-469]|3[3-578])", "9(?:2(?:2[024-9]|3[0-59]|47|6[245]|9[02-8])|3(?:3[28]|4[03-9]|5[2-46-8]|7[1-578]|8[2-9]))", "9(?:2(?:[23]02|6(?:[25]|4[6-8])|9(?:[02356]|4[02568]|72|8[23]))|3(?:3[28]|4(?:[04679]|3[5-8]|5[4-68]|8[2379])|5(?:[2467]|3[237]|8[2-5])|7[1-578]|8(?:[2469]|3[2578]|5[4-8]|7[36-8]|8[5-8])))|92(?:2[24-9]|3[1-59]|47)", "9(?:2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3[78]|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8[23])|7[1-578]|8(?:[2469]|3[278]|5(?:[56][46]|[78])|7[378]|8(?:6[3-6]|[78]))))|92(?:2[24-9]|3[1-59]|47)|93(?:4[35][56]|58[45]|8(?:[38]5|54|76))[4-6]", "9(?:2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3(?:5(?:4[0-25689]|[56])|[78])|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8(?:[23]|4(?:[45]|60)|5(?:4[0-39]|5|64)))|7[1-578]|8(?:[2469]|3[278]|5(?:4(?:4|5[13-7]|6[89])|[56][46]|[78])|7[378]|8(?:6[3-6]|[78]))))|92(?:2[24-9]|3[1-59]|47)|93(?:4(?:36|5[56])|8(?:[38]5|76))[4-6]"], "0$1", 0, "$1 $2 $3-$4"], ["(\\d)(\\d{2})(\\d{4})(\\d{4})", "$2 15-$3-$4", ["91"], "0$1", 0, "$1 $2 $3-$4"], ["(\\d{3})(\\d{3})(\\d{5})", "$1-$2-$3", ["8"], "0$1"], ["(\\d)(\\d{3})(\\d{3})(\\d{4})", "$2 15-$3-$4", ["9"], "0$1", 0, "$1 $2 $3-$4"]], "0", 0, "0?(?:(11|2(?:2(?:02?|[13]|2[13-79]|4[1-6]|5[2457]|6[124-8]|7[1-4]|8[13-6]|9[1267])|3(?:02?|1[467]|2[03-6]|3[13-8]|[49][2-6]|5[2-8]|[67])|4(?:7[3-578]|9)|6(?:[0136]|2[24-6]|4[6-8]?|5[15-8])|80|9(?:0[1-3]|[19]|2\\d|3[1-6]|4[02568]?|5[2-4]|6[2-46]|72?|8[23]?))|3(?:3(?:2[79]|6|8[2578])|4(?:0[0-24-9]|[12]|3[5-8]?|4[24-7]|5[4-68]?|6[02-9]|7[126]|8[2379]?|9[1-36-8])|5(?:1|2[1245]|3[237]?|4[1-46-9]|6[2-4]|7[1-6]|8[2-5]?)|6[24]|7(?:[069]|1[1568]|2[15]|3[145]|4[13]|5[14-8]|7[2-57]|8[126])|8(?:[01]|2[15-7]|3[2578]?|4[13-6]|5[4-8]?|6[1-357-9]|7[36-8]?|8[5-8]?|9[124])))15)?", "9$1"], AS: ["1", "011", "(?:[58]\\d\\d|684|900)\\d{7}", [10], 0, "1", 0, "1|([267]\\d{6})$", "684$1", 0, "684"], AT: ["43", "00", "1\\d{3,12}|2\\d{6,12}|43(?:(?:0\\d|5[02-9])\\d{3,9}|2\\d{4,5}|[3467]\\d{4}|8\\d{4,6}|9\\d{4,7})|5\\d{4,12}|8\\d{7,12}|9\\d{8,12}|(?:[367]\\d|4[0-24-9])\\d{4,11}", [4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [["(\\d)(\\d{3,12})", "$1 $2", ["1(?:11|[2-9])"], "0$1"], ["(\\d{3})(\\d{2})", "$1 $2", ["517"], "0$1"], ["(\\d{2})(\\d{3,5})", "$1 $2", ["5[079]"], "0$1"], ["(\\d{3})(\\d{3,10})", "$1 $2", ["(?:31|4)6|51|6(?:5[0-3579]|[6-9])|7(?:20|32|8)|[89]"], "0$1"], ["(\\d{4})(\\d{3,9})", "$1 $2", ["[2-467]|5[2-6]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["5"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4,7})", "$1 $2 $3", ["5"], "0$1"]], "0"], AU: ["61", "001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011", "1(?:[0-79]\\d{7}(?:\\d(?:\\d{2})?)?|8[0-24-9]\\d{7})|[2-478]\\d{8}|1\\d{4,7}", [5, 6, 7, 8, 9, 10, 12], [["(\\d{2})(\\d{3,4})", "$1 $2", ["16"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2,4})", "$1 $2 $3", ["16"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["14|4"], "0$1"], ["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["[2378]"], "(0$1)"], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["1(?:30|[89])"]]], "0", 0, "0|(183[12])", 0, 0, 0, [["(?:(?:2(?:[0-26-9]\\d|3[0-8]|4[02-9]|5[0135-9])|3(?:[0-3589]\\d|4[0-578]|6[1-9]|7[0-35-9])|7(?:[013-57-9]\\d|2[0-8]))\\d{3}|8(?:51(?:0(?:0[03-9]|[12479]\\d|3[2-9]|5[0-8]|6[1-9]|8[0-7])|1(?:[0235689]\\d|1[0-69]|4[0-589]|7[0-47-9])|2(?:0[0-79]|[18][13579]|2[14-9]|3[0-46-9]|[4-6]\\d|7[89]|9[0-4]))|(?:6[0-8]|[78]\\d)\\d{3}|9(?:[02-9]\\d{3}|1(?:(?:[0-58]\\d|6[0135-9])\\d|7(?:0[0-24-9]|[1-9]\\d)|9(?:[0-46-9]\\d|5[0-79])))))\\d{3}", [9]], ["4(?:83[0-38]|93[0-6])\\d{5}|4(?:[0-3]\\d|4[047-9]|5[0-25-9]|6[016-9]|7[02-9]|8[0-24-9]|9[0-27-9])\\d{6}", [9]], ["180(?:0\\d{3}|2)\\d{3}", [7, 10]], ["190[0-26]\\d{6}", [10]], 0, 0, 0, ["163\\d{2,6}", [5, 6, 7, 8, 9]], ["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}", [9]], ["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}", [6, 8, 10, 12]]], "0011"], AW: ["297", "00", "(?:[25-79]\\d\\d|800)\\d{4}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[25-9]"]]]], AX: ["358", "00|99(?:[01469]|5(?:[14]1|3[23]|5[59]|77|88|9[09]))", "2\\d{4,9}|35\\d{4,5}|(?:60\\d\\d|800)\\d{4,6}|7\\d{5,11}|(?:[14]\\d|3[0-46-9]|50)\\d{4,8}", [5, 6, 7, 8, 9, 10, 11, 12], 0, "0", 0, 0, 0, 0, "18", 0, "00"], AZ: ["994", "00", "365\\d{6}|(?:[124579]\\d|60|88)\\d{7}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["90"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["1[28]|2|365|46", "1[28]|2|365[45]|46", "1[28]|2|365(?:4|5[02])|46"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[13-9]"], "0$1"]], "0"], BA: ["387", "00", "6\\d{8}|(?:[35689]\\d|49|70)\\d{6}", [8, 9], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["6[1-3]|[7-9]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2-$3", ["[3-5]|6[56]"], "0$1"], ["(\\d{2})(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3 $4", ["6"], "0$1"]], "0"], BB: ["1", "011", "(?:246|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "1|([2-9]\\d{6})$", "246$1", 0, "246"], BD: ["880", "00", "[1-469]\\d{9}|8[0-79]\\d{7,8}|[2-79]\\d{8}|[2-9]\\d{7}|[3-9]\\d{6}|[57-9]\\d{5}", [6, 7, 8, 9, 10], [["(\\d{2})(\\d{4,6})", "$1-$2", ["31[5-8]|[459]1"], "0$1"], ["(\\d{3})(\\d{3,7})", "$1-$2", ["3(?:[67]|8[013-9])|4(?:6[168]|7|[89][18])|5(?:6[128]|9)|6(?:28|4[14]|5)|7[2-589]|8(?:0[014-9]|[12])|9[358]|(?:3[2-5]|4[235]|5[2-578]|6[0389]|76|8[3-7]|9[24])1|(?:44|66)[01346-9]"], "0$1"], ["(\\d{4})(\\d{3,6})", "$1-$2", ["[13-9]|22"], "0$1"], ["(\\d)(\\d{7,8})", "$1-$2", ["2"], "0$1"]], "0"], BE: ["32", "00", "4\\d{8}|[1-9]\\d{7}", [8, 9], [["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["(?:80|9)0"], "0$1"], ["(\\d)(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[239]|4[23]"], "0$1"], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[15-8]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["4"], "0$1"]], "0"], BF: ["226", "00", "[025-7]\\d{7}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[025-7]"]]]], BG: ["359", "00", "[2-7]\\d{6,7}|[89]\\d{6,8}|2\\d{5}", [6, 7, 8, 9], [["(\\d)(\\d)(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["2"], "0$1"], ["(\\d{3})(\\d{4})", "$1 $2", ["43[1-6]|70[1-9]"], "0$1"], ["(\\d)(\\d{3})(\\d{3,4})", "$1 $2 $3", ["2"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2,3})", "$1 $2 $3", ["[356]|4[124-7]|7[1-9]|8[1-6]|9[1-7]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["(?:70|8)0"], "0$1"], ["(\\d{3})(\\d{3})(\\d{2})", "$1 $2 $3", ["43[1-7]|7"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[48]|9[08]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["9"], "0$1"]], "0"], BH: ["973", "00", "[136-9]\\d{7}", [8], [["(\\d{4})(\\d{4})", "$1 $2", ["[13679]|8[047]"]]]], BI: ["257", "00", "(?:[267]\\d|31)\\d{6}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2367]"]]]], BJ: ["229", "00", "(?:[25689]\\d|40)\\d{6}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[24-689]"]]]], BL: ["590", "00", "(?:590|(?:69|80)\\d|976)\\d{6}", [9], 0, "0", 0, 0, 0, 0, 0, [["590(?:2[7-9]|5[12]|87)\\d{4}"], ["69(?:0\\d\\d|1(?:2[2-9]|3[0-5]))\\d{4}"], ["80[0-5]\\d{6}"], 0, 0, 0, 0, 0, ["976[01]\\d{5}"]]], BM: ["1", "011", "(?:441|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "1|([2-8]\\d{6})$", "441$1", 0, "441"], BN: ["673", "00", "[2-578]\\d{6}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[2-578]"]]]], BO: ["591", "00(?:1\\d)?", "(?:[2-467]\\d\\d|8001)\\d{5}", [8, 9], [["(\\d)(\\d{7})", "$1 $2", ["[23]|4[46]"]], ["(\\d{8})", "$1", ["[67]"]], ["(\\d{3})(\\d{2})(\\d{4})", "$1 $2 $3", ["8"]]], "0", 0, "0(1\\d)?"], BQ: ["599", "00", "(?:[34]1|7\\d)\\d{5}", [7], 0, 0, 0, 0, 0, 0, "[347]"], BR: ["55", "00(?:1[245]|2[1-35]|31|4[13]|[56]5|99)", "(?:[1-46-9]\\d\\d|5(?:[0-46-9]\\d|5[0-46-9]))\\d{8}|[1-9]\\d{9}|[3589]\\d{8}|[34]\\d{7}", [8, 9, 10, 11], [["(\\d{4})(\\d{4})", "$1-$2", ["300|4(?:0[02]|37)", "4(?:02|37)0|[34]00"]], ["(\\d{3})(\\d{2,3})(\\d{4})", "$1 $2 $3", ["(?:[358]|90)0"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2-$3", ["(?:[14689][1-9]|2[12478]|3[1-578]|5[13-5]|7[13-579])[2-57]"], "($1)"], ["(\\d{2})(\\d{5})(\\d{4})", "$1 $2-$3", ["[16][1-9]|[2-57-9]"], "($1)"]], "0", 0, "(?:0|90)(?:(1[245]|2[1-35]|31|4[13]|[56]5|99)(\\d{10,11}))?", "$2"], BS: ["1", "011", "(?:242|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "1|([3-8]\\d{6})$", "242$1", 0, "242"], BT: ["975", "00", "[17]\\d{7}|[2-8]\\d{6}", [7, 8], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["[2-68]|7[246]"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["1[67]|7"]]]], BW: ["267", "00", "(?:0800|(?:[37]|800)\\d)\\d{6}|(?:[2-6]\\d|90)\\d{5}", [7, 8, 10], [["(\\d{2})(\\d{5})", "$1 $2", ["90"]], ["(\\d{3})(\\d{4})", "$1 $2", ["[24-6]|3[15-79]"]], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[37]"]], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["0"]], ["(\\d{3})(\\d{4})(\\d{3})", "$1 $2 $3", ["8"]]]], BY: ["375", "810", "(?:[12]\\d|33|44|902)\\d{7}|8(?:0[0-79]\\d{5,7}|[1-7]\\d{9})|8(?:1[0-489]|[5-79]\\d)\\d{7}|8[1-79]\\d{6,7}|8[0-79]\\d{5}|8\\d{5}", [6, 7, 8, 9, 10, 11], [["(\\d{3})(\\d{3})", "$1 $2", ["800"], "8 $1"], ["(\\d{3})(\\d{2})(\\d{2,4})", "$1 $2 $3", ["800"], "8 $1"], ["(\\d{4})(\\d{2})(\\d{3})", "$1 $2-$3", ["1(?:5[169]|6[3-5]|7[179])|2(?:1[35]|2[34]|3[3-5])", "1(?:5[169]|6(?:3[1-3]|4|5[125])|7(?:1[3-9]|7[0-24-6]|9[2-7]))|2(?:1[35]|2[34]|3[3-5])"], "8 0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2-$3-$4", ["1(?:[56]|7[467])|2[1-3]"], "8 0$1"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2-$3-$4", ["[1-4]"], "8 0$1"], ["(\\d{3})(\\d{3,4})(\\d{4})", "$1 $2 $3", ["[89]"], "8 $1"]], "8", 0, "0|80?", 0, 0, 0, 0, "8~10"], BZ: ["501", "00", "(?:0800\\d|[2-8])\\d{6}", [7, 11], [["(\\d{3})(\\d{4})", "$1-$2", ["[2-8]"]], ["(\\d)(\\d{3})(\\d{4})(\\d{3})", "$1-$2-$3-$4", ["0"]]]], CA: ["1", "011", "(?:[2-8]\\d|90)\\d{8}|3\\d{6}", [7, 10], 0, "1", 0, 0, 0, 0, 0, [["(?:2(?:04|[23]6|[48]9|50|63)|3(?:06|43|6[578])|4(?:03|1[68]|3[178]|50|68|74)|5(?:06|1[49]|48|79|8[147])|6(?:04|13|39|47|72)|7(?:0[59]|42|53|78|8[02])|8(?:[06]7|19|25|73)|90[25])[2-9]\\d{6}", [10]], ["", [10]], ["8(?:00|33|44|55|66|77|88)[2-9]\\d{6}", [10]], ["900[2-9]\\d{6}", [10]], ["52(?:3(?:[2-46-9][02-9]\\d|5(?:[02-46-9]\\d|5[0-46-9]))|4(?:[2-478][02-9]\\d|5(?:[034]\\d|2[024-9]|5[0-46-9])|6(?:0[1-9]|[2-9]\\d)|9(?:[05-9]\\d|2[0-5]|49)))\\d{4}|52[34][2-9]1[02-9]\\d{4}|(?:5(?:00|2[125-7]|33|44|66|77|88)|622)[2-9]\\d{6}", [10]], 0, ["310\\d{4}", [7]], 0, ["600[2-9]\\d{6}", [10]]]], CC: ["61", "001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011", "1(?:[0-79]\\d{8}(?:\\d{2})?|8[0-24-9]\\d{7})|[148]\\d{8}|1\\d{5,7}", [6, 7, 8, 9, 10, 12], 0, "0", 0, "0|([59]\\d{7})$", "8$1", 0, 0, [["8(?:51(?:0(?:02|31|60|89)|1(?:18|76)|223)|91(?:0(?:1[0-2]|29)|1(?:[28]2|50|79)|2(?:10|64)|3(?:[06]8|22)|4[29]8|62\\d|70[23]|959))\\d{3}", [9]], ["4(?:83[0-38]|93[0-6])\\d{5}|4(?:[0-3]\\d|4[047-9]|5[0-25-9]|6[016-9]|7[02-9]|8[0-24-9]|9[0-27-9])\\d{6}", [9]], ["180(?:0\\d{3}|2)\\d{3}", [7, 10]], ["190[0-26]\\d{6}", [10]], 0, 0, 0, 0, ["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}", [9]], ["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}", [6, 8, 10, 12]]], "0011"], CD: ["243", "00", "[189]\\d{8}|[1-68]\\d{6}", [7, 9], [["(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3", ["88"], "0$1"], ["(\\d{2})(\\d{5})", "$1 $2", ["[1-6]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[89]"], "0$1"]], "0"], CF: ["236", "00", "(?:[27]\\d{3}|8776)\\d{4}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[278]"]]]], CG: ["242", "00", "222\\d{6}|(?:0\\d|80)\\d{7}", [9], [["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["8"]], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[02]"]]]], CH: ["41", "00", "8\\d{11}|[2-9]\\d{8}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["8[047]|90"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2-79]|81"], "0$1"], ["(\\d{3})(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4 $5", ["8"], "0$1"]], "0"], CI: ["225", "00", "[02]\\d{9}", [10], [["(\\d{2})(\\d{2})(\\d)(\\d{5})", "$1 $2 $3 $4", ["2"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{4})", "$1 $2 $3 $4", ["0"]]]], CK: ["682", "00", "[2-578]\\d{4}", [5], [["(\\d{2})(\\d{3})", "$1 $2", ["[2-578]"]]]], CL: ["56", "(?:0|1(?:1[0-69]|2[02-5]|5[13-58]|69|7[0167]|8[018]))0", "12300\\d{6}|6\\d{9,10}|[2-9]\\d{8}", [9, 10, 11], [["(\\d{5})(\\d{4})", "$1 $2", ["219", "2196"], "($1)"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["44"]], ["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["2[1-36]"], "($1)"], ["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["9[2-9]"]], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["3[2-5]|[47]|5[1-3578]|6[13-57]|8(?:0[1-9]|[1-9])"], "($1)"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["60|8"]], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"]], ["(\\d{3})(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3 $4", ["60"]]]], CM: ["237", "00", "[26]\\d{8}|88\\d{6,7}", [8, 9], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["88"]], ["(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4 $5", ["[26]|88"]]]], CN: ["86", "00|1(?:[12]\\d|79)\\d\\d00", "1[127]\\d{8,9}|2\\d{9}(?:\\d{2})?|[12]\\d{6,7}|86\\d{6}|(?:1[03-689]\\d|6)\\d{7,9}|(?:[3-579]\\d|8[0-57-9])\\d{6,9}", [7, 8, 9, 10, 11, 12], [["(\\d{2})(\\d{5,6})", "$1 $2", ["(?:10|2[0-57-9])[19]", "(?:10|2[0-57-9])(?:10|9[56])", "(?:10|2[0-57-9])(?:100|9[56])"], "0$1"], ["(\\d{3})(\\d{5,6})", "$1 $2", ["3(?:[157]|35|49|9[1-68])|4(?:[17]|2[179]|6[47-9]|8[23])|5(?:[1357]|2[37]|4[36]|6[1-46]|80)|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]|4[13]|5[1-5])|(?:4[35]|59|85)[1-9]", "(?:3(?:[157]\\d|35|49|9[1-68])|4(?:[17]\\d|2[179]|[35][1-9]|6[47-9]|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))[19]", "85[23](?:10|95)|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:[17]\\d|2[179]|[35][1-9]|6[47-9]|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))(?:10|9[56])", "85[23](?:100|95)|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:[17]\\d|2[179]|[35][1-9]|6[47-9]|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))(?:100|9[56])"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["(?:4|80)0"]], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["10|2(?:[02-57-9]|1[1-9])", "10|2(?:[02-57-9]|1[1-9])", "10[0-79]|2(?:[02-57-9]|1[1-79])|(?:10|21)8(?:0[1-9]|[1-9])"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["3(?:[3-59]|7[02-68])|4(?:[26-8]|3[3-9]|5[2-9])|5(?:3[03-9]|[468]|7[028]|9[2-46-9])|6|7(?:[0-247]|3[04-9]|5[0-4689]|6[2368])|8(?:[1-358]|9[1-7])|9(?:[013479]|5[1-5])|(?:[34]1|55|79|87)[02-9]"], "0$1", 1], ["(\\d{3})(\\d{7,8})", "$1 $2", ["9"]], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["80"], "0$1", 1], ["(\\d{3})(\\d{4})(\\d{4})", "$1 $2 $3", ["[3-578]"], "0$1", 1], ["(\\d{3})(\\d{4})(\\d{4})", "$1 $2 $3", ["1[3-9]"]], ["(\\d{2})(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3 $4", ["[12]"], "0$1", 1]], "0", 0, "0|(1(?:[12]\\d|79)\\d\\d)", 0, 0, 0, 0, "00"], CO: ["57", "00(?:4(?:[14]4|56)|[579])", "(?:60\\d\\d|9101)\\d{6}|(?:1\\d|3)\\d{9}", [10, 11], [["(\\d{3})(\\d{7})", "$1 $2", ["6"], "($1)"], ["(\\d{3})(\\d{7})", "$1 $2", ["3[0-357]|91"]], ["(\\d)(\\d{3})(\\d{7})", "$1-$2-$3", ["1"], "0$1", 0, "$1 $2 $3"]], "0", 0, "0(4(?:[14]4|56)|[579])?"], CR: ["506", "00", "(?:8\\d|90)\\d{8}|(?:[24-8]\\d{3}|3005)\\d{4}", [8, 10], [["(\\d{4})(\\d{4})", "$1 $2", ["[2-7]|8[3-9]"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1-$2-$3", ["[89]"]]], 0, 0, "(19(?:0[0-2468]|1[09]|20|66|77|99))"], CU: ["53", "119", "[27]\\d{6,7}|[34]\\d{5,7}|(?:5|8\\d\\d)\\d{7}", [6, 7, 8, 10], [["(\\d{2})(\\d{4,6})", "$1 $2", ["2[1-4]|[34]"], "(0$1)"], ["(\\d)(\\d{6,7})", "$1 $2", ["7"], "(0$1)"], ["(\\d)(\\d{7})", "$1 $2", ["5"], "0$1"], ["(\\d{3})(\\d{7})", "$1 $2", ["8"], "0$1"]], "0"], CV: ["238", "0", "(?:[2-59]\\d\\d|800)\\d{4}", [7], [["(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3", ["[2-589]"]]]], CW: ["599", "00", "(?:[34]1|60|(?:7|9\\d)\\d)\\d{5}", [7, 8], [["(\\d{3})(\\d{4})", "$1 $2", ["[3467]"]], ["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["9[4-8]"]]], 0, 0, 0, 0, 0, "[69]"], CX: ["61", "001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011", "1(?:[0-79]\\d{8}(?:\\d{2})?|8[0-24-9]\\d{7})|[148]\\d{8}|1\\d{5,7}", [6, 7, 8, 9, 10, 12], 0, "0", 0, "0|([59]\\d{7})$", "8$1", 0, 0, [["8(?:51(?:0(?:01|30|59|88)|1(?:17|46|75)|2(?:22|35))|91(?:00[6-9]|1(?:[28]1|49|78)|2(?:09|63)|3(?:12|26|75)|4(?:56|97)|64\\d|7(?:0[01]|1[0-2])|958))\\d{3}", [9]], ["4(?:83[0-38]|93[0-6])\\d{5}|4(?:[0-3]\\d|4[047-9]|5[0-25-9]|6[016-9]|7[02-9]|8[0-24-9]|9[0-27-9])\\d{6}", [9]], ["180(?:0\\d{3}|2)\\d{3}", [7, 10]], ["190[0-26]\\d{6}", [10]], 0, 0, 0, 0, ["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}", [9]], ["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}", [6, 8, 10, 12]]], "0011"], CY: ["357", "00", "(?:[279]\\d|[58]0)\\d{6}", [8], [["(\\d{2})(\\d{6})", "$1 $2", ["[257-9]"]]]], CZ: ["420", "00", "(?:[2-578]\\d|60)\\d{7}|9\\d{8,11}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[2-8]|9[015-7]"]], ["(\\d{2})(\\d{3})(\\d{3})(\\d{2})", "$1 $2 $3 $4", ["96"]], ["(\\d{2})(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["9"]], ["(\\d{3})(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["9"]]]], DE: ["49", "00", "[2579]\\d{5,14}|49(?:[34]0|69|8\\d)\\d\\d?|49(?:37|49|60|7[089]|9\\d)\\d{1,3}|49(?:2[024-9]|3[2-689]|7[1-7])\\d{1,8}|(?:1|[368]\\d|4[0-8])\\d{3,13}|49(?:[015]\\d|2[13]|31|[46][1-8])\\d{1,9}", [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [["(\\d{2})(\\d{3,13})", "$1 $2", ["3[02]|40|[68]9"], "0$1"], ["(\\d{3})(\\d{3,12})", "$1 $2", ["2(?:0[1-389]|1[124]|2[18]|3[14])|3(?:[35-9][15]|4[015])|906|(?:2[4-9]|4[2-9]|[579][1-9]|[68][1-8])1", "2(?:0[1-389]|12[0-8])|3(?:[35-9][15]|4[015])|906|2(?:[13][14]|2[18])|(?:2[4-9]|4[2-9]|[579][1-9]|[68][1-8])1"], "0$1"], ["(\\d{4})(\\d{2,11})", "$1 $2", ["[24-6]|3(?:[3569][02-46-9]|4[2-4679]|7[2-467]|8[2-46-8])|70[2-8]|8(?:0[2-9]|[1-8])|90[7-9]|[79][1-9]", "[24-6]|3(?:3(?:0[1-467]|2[127-9]|3[124578]|7[1257-9]|8[1256]|9[145])|4(?:2[135]|4[13578]|9[1346])|5(?:0[14]|2[1-3589]|6[1-4]|7[13468]|8[13568])|6(?:2[1-489]|3[124-6]|6[13]|7[12579]|8[1-356]|9[135])|7(?:2[1-7]|4[145]|6[1-5]|7[1-4])|8(?:21|3[1468]|6|7[1467]|8[136])|9(?:0[12479]|2[1358]|4[134679]|6[1-9]|7[136]|8[147]|9[1468]))|70[2-8]|8(?:0[2-9]|[1-8])|90[7-9]|[79][1-9]|3[68]4[1347]|3(?:47|60)[1356]|3(?:3[46]|46|5[49])[1246]|3[4579]3[1357]"], "0$1"], ["(\\d{3})(\\d{4})", "$1 $2", ["138"], "0$1"], ["(\\d{5})(\\d{2,10})", "$1 $2", ["3"], "0$1"], ["(\\d{3})(\\d{5,11})", "$1 $2", ["181"], "0$1"], ["(\\d{3})(\\d)(\\d{4,10})", "$1 $2 $3", ["1(?:3|80)|9"], "0$1"], ["(\\d{3})(\\d{7,8})", "$1 $2", ["1[67]"], "0$1"], ["(\\d{3})(\\d{7,12})", "$1 $2", ["8"], "0$1"], ["(\\d{5})(\\d{6})", "$1 $2", ["185", "1850", "18500"], "0$1"], ["(\\d{3})(\\d{4})(\\d{4})", "$1 $2 $3", ["7"], "0$1"], ["(\\d{4})(\\d{7})", "$1 $2", ["18[68]"], "0$1"], ["(\\d{5})(\\d{6})", "$1 $2", ["15[0568]"], "0$1"], ["(\\d{4})(\\d{7})", "$1 $2", ["15[1279]"], "0$1"], ["(\\d{3})(\\d{8})", "$1 $2", ["18"], "0$1"], ["(\\d{3})(\\d{2})(\\d{7,8})", "$1 $2 $3", ["1(?:6[023]|7)"], "0$1"], ["(\\d{4})(\\d{2})(\\d{7})", "$1 $2 $3", ["15[279]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{8})", "$1 $2 $3", ["15"], "0$1"]], "0"], DJ: ["253", "00", "(?:2\\d|77)\\d{6}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[27]"]]]], DK: ["45", "00", "[2-9]\\d{7}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2-9]"]]]], DM: ["1", "011", "(?:[58]\\d\\d|767|900)\\d{7}", [10], 0, "1", 0, "1|([2-7]\\d{6})$", "767$1", 0, "767"], DO: ["1", "011", "(?:[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, 0, 0, 0, "8001|8[024]9"], DZ: ["213", "00", "(?:[1-4]|[5-79]\\d|80)\\d{7}", [8, 9], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[1-4]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["9"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[5-8]"], "0$1"]], "0"], EC: ["593", "00", "1\\d{9,10}|(?:[2-7]|9\\d)\\d{7}", [8, 9, 10, 11], [["(\\d)(\\d{3})(\\d{4})", "$1 $2-$3", ["[2-7]"], "(0$1)", 0, "$1-$2-$3"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["9"], "0$1"], ["(\\d{4})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["1"]]], "0"], EE: ["372", "00", "8\\d{9}|[4578]\\d{7}|(?:[3-8]\\d|90)\\d{5}", [7, 8, 10], [["(\\d{3})(\\d{4})", "$1 $2", ["[369]|4[3-8]|5(?:[0-2]|5[0-478]|6[45])|7[1-9]|88", "[369]|4[3-8]|5(?:[02]|1(?:[0-8]|95)|5[0-478]|6(?:4[0-4]|5[1-589]))|7[1-9]|88"]], ["(\\d{4})(\\d{3,4})", "$1 $2", ["[45]|8(?:00|[1-49])", "[45]|8(?:00[1-9]|[1-49])"]], ["(\\d{2})(\\d{2})(\\d{4})", "$1 $2 $3", ["7"]], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["8"]]]], EG: ["20", "00", "[189]\\d{8,9}|[24-6]\\d{8}|[135]\\d{7}", [8, 9, 10], [["(\\d)(\\d{7,8})", "$1 $2", ["[23]"], "0$1"], ["(\\d{2})(\\d{6,7})", "$1 $2", ["1[35]|[4-6]|8[2468]|9[235-7]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["[189]"], "0$1"]], "0"], EH: ["212", "00", "[5-8]\\d{8}", [9], 0, "0", 0, 0, 0, 0, "528[89]"], ER: ["291", "00", "[178]\\d{6}", [7], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["[178]"], "0$1"]], "0"], ES: ["34", "00", "[5-9]\\d{8}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[89]00"]], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[5-9]"]]]], ET: ["251", "00", "(?:11|[2-579]\\d)\\d{7}", [9], [["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[1-579]"], "0$1"]], "0"], FI: ["358", "00|99(?:[01469]|5(?:[14]1|3[23]|5[59]|77|88|9[09]))", "[1-35689]\\d{4}|7\\d{10,11}|(?:[124-7]\\d|3[0-46-9])\\d{8}|[1-9]\\d{5,8}", [5, 6, 7, 8, 9, 10, 11, 12], [["(\\d)(\\d{4,9})", "$1 $2", ["[2568][1-8]|3(?:0[1-9]|[1-9])|9"], "0$1"], ["(\\d{3})(\\d{3,7})", "$1 $2", ["[12]00|[368]|70[07-9]"], "0$1"], ["(\\d{2})(\\d{4,8})", "$1 $2", ["[1245]|7[135]"], "0$1"], ["(\\d{2})(\\d{6,10})", "$1 $2", ["7"], "0$1"]], "0", 0, 0, 0, 0, "1[03-79]|[2-9]", 0, "00"], FJ: ["679", "0(?:0|52)", "45\\d{5}|(?:0800\\d|[235-9])\\d{6}", [7, 11], [["(\\d{3})(\\d{4})", "$1 $2", ["[235-9]|45"]], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["0"]]], 0, 0, 0, 0, 0, 0, 0, "00"], FK: ["500", "00", "[2-7]\\d{4}", [5]], FM: ["691", "00", "(?:[39]\\d\\d|820)\\d{4}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[389]"]]]], FO: ["298", "00", "[2-9]\\d{5}", [6], [["(\\d{6})", "$1", ["[2-9]"]]], 0, 0, "(10(?:01|[12]0|88))"], FR: ["33", "00", "[1-9]\\d{8}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"], "0 $1"], ["(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4 $5", ["[1-79]"], "0$1"]], "0"], GA: ["241", "00", "(?:[067]\\d|11)\\d{6}|[2-7]\\d{6}", [7, 8], [["(\\d)(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2-7]"], "0$1"], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["0"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["11|[67]"], "0$1"]], 0, 0, "0(11\\d{6}|60\\d{6}|61\\d{6}|6[256]\\d{6}|7[467]\\d{6})", "$1"], GB: ["44", "00", "[1-357-9]\\d{9}|[18]\\d{8}|8\\d{6}", [7, 9, 10], [["(\\d{3})(\\d{4})", "$1 $2", ["800", "8001", "80011", "800111", "8001111"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3", ["845", "8454", "84546", "845464"], "0$1"], ["(\\d{3})(\\d{6})", "$1 $2", ["800"], "0$1"], ["(\\d{5})(\\d{4,5})", "$1 $2", ["1(?:38|5[23]|69|76|94)", "1(?:(?:38|69)7|5(?:24|39)|768|946)", "1(?:3873|5(?:242|39[4-6])|(?:697|768)[347]|9467)"], "0$1"], ["(\\d{4})(\\d{5,6})", "$1 $2", ["1(?:[2-69][02-9]|[78])"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["[25]|7(?:0|6[02-9])", "[25]|7(?:0|6(?:[03-9]|2[356]))"], "0$1"], ["(\\d{4})(\\d{6})", "$1 $2", ["7"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["[1389]"], "0$1"]], "0", 0, 0, 0, 0, 0, [["(?:1(?:1(?:3(?:[0-58]\\d\\d|73[0235])|4(?:[0-5]\\d\\d|69[7-9]|70[013579])|(?:(?:5[0-26-9]|[78][0-49])\\d|6(?:[0-4]\\d|50))\\d)|2(?:(?:0[024-9]|2[3-9]|3[3-79]|4[1-689]|[58][02-9]|6[0-47-9]|7[013-9]|9\\d)\\d\\d|1(?:[0-7]\\d\\d|8(?:[02]\\d|1[0-246-9])))|(?:3(?:0\\d|1[0-8]|[25][02-9]|3[02-579]|[468][0-46-9]|7[1-35-79]|9[2-578])|4(?:0[03-9]|[137]\\d|[28][02-57-9]|4[02-69]|5[0-8]|[69][0-79])|5(?:0[1-35-9]|[16]\\d|2[024-9]|3[015689]|4[02-9]|5[03-9]|7[0-35-9]|8[0-468]|9[0-57-9])|6(?:0[034689]|1\\d|2[0-35689]|[38][013-9]|4[1-467]|5[0-69]|6[13-9]|7[0-8]|9[0-24578])|7(?:0[0246-9]|2\\d|3[0236-8]|4[03-9]|5[0-46-9]|6[013-9]|7[0-35-9]|8[024-9]|9[02-9])|8(?:0[35-9]|2[1-57-9]|3[02-578]|4[0-578]|5[124-9]|6[2-69]|7\\d|8[02-9]|9[02569])|9(?:0[02-589]|[18]\\d|2[02-689]|3[1-57-9]|4[2-9]|5[0-579]|6[2-47-9]|7[0-24578]|9[2-57]))\\d\\d)|2(?:0[013478]|3[0189]|4[017]|8[0-46-9]|9[0-2])\\d{3})\\d{4}|1(?:2(?:0(?:46[1-4]|87[2-9])|545[1-79]|76(?:2\\d|3[1-8]|6[1-6])|9(?:7(?:2[0-4]|3[2-5])|8(?:2[2-8]|7[0-47-9]|8[3-5])))|3(?:6(?:38[2-5]|47[23])|8(?:47[04-9]|64[0157-9]))|4(?:044[1-7]|20(?:2[23]|8\\d)|6(?:0(?:30|5[2-57]|6[1-8]|7[2-8])|140)|8(?:052|87[1-3]))|5(?:2(?:4(?:3[2-79]|6\\d)|76\\d)|6(?:26[06-9]|686))|6(?:06(?:4\\d|7[4-79])|295[5-7]|35[34]\\d|47(?:24|61)|59(?:5[08]|6[67]|74)|9(?:55[0-4]|77[23]))|7(?:26(?:6[13-9]|7[0-7])|(?:442|688)\\d|50(?:2[0-3]|[3-68]2|76))|8(?:27[56]\\d|37(?:5[2-5]|8[239])|843[2-58])|9(?:0(?:0(?:6[1-8]|85)|52\\d)|3583|4(?:66[1-8]|9(?:2[01]|81))|63(?:23|3[1-4])|9561))\\d{3}", [9, 10]], ["7(?:457[0-57-9]|700[01]|911[028])\\d{5}|7(?:[1-3]\\d\\d|4(?:[0-46-9]\\d|5[0-689])|5(?:0[0-8]|[13-9]\\d|2[0-35-9])|7(?:0[1-9]|[1-7]\\d|8[02-9]|9[0-689])|8(?:[014-9]\\d|[23][0-8])|9(?:[024-9]\\d|1[02-9]|3[0-689]))\\d{6}", [10]], ["80[08]\\d{7}|800\\d{6}|8001111"], ["(?:8(?:4[2-5]|7[0-3])|9(?:[01]\\d|8[2-49]))\\d{7}|845464\\d", [7, 10]], ["70\\d{8}", [10]], 0, ["(?:3[0347]|55)\\d{8}", [10]], ["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}", [10]], ["56\\d{8}", [10]]], 0, " x"], GD: ["1", "011", "(?:473|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "1|([2-9]\\d{6})$", "473$1", 0, "473"], GE: ["995", "00", "(?:[3-57]\\d\\d|800)\\d{6}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["70"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["32"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[57]"]], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[348]"], "0$1"]], "0"], GF: ["594", "00", "(?:[56]94|80\\d|976)\\d{6}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[569]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"], "0$1"]], "0"], GG: ["44", "00", "(?:1481|[357-9]\\d{3})\\d{6}|8\\d{6}(?:\\d{2})?", [7, 9, 10], 0, "0", 0, "0|([25-9]\\d{5})$", "1481$1", 0, 0, [["1481[25-9]\\d{5}", [10]], ["7(?:(?:781|839)\\d|911[17])\\d{5}", [10]], ["80[08]\\d{7}|800\\d{6}|8001111"], ["(?:8(?:4[2-5]|7[0-3])|9(?:[01]\\d|8[0-3]))\\d{7}|845464\\d", [7, 10]], ["70\\d{8}", [10]], 0, ["(?:3[0347]|55)\\d{8}", [10]], ["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}", [10]], ["56\\d{8}", [10]]]], GH: ["233", "00", "(?:[235]\\d{3}|800)\\d{5}", [8, 9], [["(\\d{3})(\\d{5})", "$1 $2", ["8"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[235]"], "0$1"]], "0"], GI: ["350", "00", "(?:[25]\\d\\d|606)\\d{5}", [8], [["(\\d{3})(\\d{5})", "$1 $2", ["2"]]]], GL: ["299", "00", "(?:19|[2-689]\\d|70)\\d{4}", [6], [["(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3", ["19|[2-9]"]]]], GM: ["220", "00", "[2-9]\\d{6}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[2-9]"]]]], GN: ["224", "00", "722\\d{6}|(?:3|6\\d)\\d{7}", [8, 9], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["3"]], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[67]"]]]], GP: ["590", "00", "(?:590|(?:69|80)\\d|976)\\d{6}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[569]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"], "0$1"]], "0", 0, 0, 0, 0, 0, [["590(?:0[1-68]|[14][0-24-9]|2[0-68]|3[1289]|5[3-579]|6[0-289]|7[08]|8[0-689]|9\\d)\\d{4}"], ["69(?:0\\d\\d|1(?:2[2-9]|3[0-5]))\\d{4}"], ["80[0-5]\\d{6}"], 0, 0, 0, 0, 0, ["976[01]\\d{5}"]]], GQ: ["240", "00", "222\\d{6}|(?:3\\d|55|[89]0)\\d{7}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[235]"]], ["(\\d{3})(\\d{6})", "$1 $2", ["[89]"]]]], GR: ["30", "00", "5005000\\d{3}|8\\d{9,11}|(?:[269]\\d|70)\\d{8}", [10, 11, 12], [["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["21|7"]], ["(\\d{4})(\\d{6})", "$1 $2", ["2(?:2|3[2-57-9]|4[2-469]|5[2-59]|6[2-9]|7[2-69]|8[2-49])|5"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["[2689]"]], ["(\\d{3})(\\d{3,4})(\\d{5})", "$1 $2 $3", ["8"]]]], GT: ["502", "00", "(?:1\\d{3}|[2-7])\\d{7}", [8, 11], [["(\\d{4})(\\d{4})", "$1 $2", ["[2-7]"]], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"]]]], GU: ["1", "011", "(?:[58]\\d\\d|671|900)\\d{7}", [10], 0, "1", 0, "1|([3-9]\\d{6})$", "671$1", 0, "671"], GW: ["245", "00", "[49]\\d{8}|4\\d{6}", [7, 9], [["(\\d{3})(\\d{4})", "$1 $2", ["40"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[49]"]]]], GY: ["592", "001", "9008\\d{3}|(?:[2-467]\\d\\d|862)\\d{4}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[2-46-9]"]]]], HK: ["852", "00(?:30|5[09]|[126-9]?)", "8[0-46-9]\\d{6,7}|9\\d{4,7}|(?:[2-7]|9\\d{3})\\d{7}", [5, 6, 7, 8, 9, 11], [["(\\d{3})(\\d{2,5})", "$1 $2", ["900", "9003"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[2-7]|8[1-4]|9(?:0[1-9]|[1-8])"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["8"]], ["(\\d{3})(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["9"]]], 0, 0, 0, 0, 0, 0, 0, "00"], HN: ["504", "00", "8\\d{10}|[237-9]\\d{7}", [8, 11], [["(\\d{4})(\\d{4})", "$1-$2", ["[237-9]"]]]], HR: ["385", "00", "(?:[24-69]\\d|3[0-79])\\d{7}|80\\d{5,7}|[1-79]\\d{7}|6\\d{5,6}", [6, 7, 8, 9], [["(\\d{2})(\\d{2})(\\d{2,3})", "$1 $2 $3", ["6[01]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2,3})", "$1 $2 $3", ["8"], "0$1"], ["(\\d)(\\d{4})(\\d{3})", "$1 $2 $3", ["1"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[67]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["9"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[2-5]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["8"], "0$1"]], "0"], HT: ["509", "00", "[2-489]\\d{7}", [8], [["(\\d{2})(\\d{2})(\\d{4})", "$1 $2 $3", ["[2-489]"]]]], HU: ["36", "00", "[235-7]\\d{8}|[1-9]\\d{7}", [8, 9], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["1"], "(06 $1)"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[27][2-9]|3[2-7]|4[24-9]|5[2-79]|6|8[2-57-9]|9[2-69]"], "(06 $1)"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[2-9]"], "06 $1"]], "06"], ID: ["62", "00[89]", "(?:(?:00[1-9]|8\\d)\\d{4}|[1-36])\\d{6}|00\\d{10}|[1-9]\\d{8,10}|[2-9]\\d{7}", [7, 8, 9, 10, 11, 12, 13], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["15"]], ["(\\d{2})(\\d{5,9})", "$1 $2", ["2[124]|[36]1"], "(0$1)"], ["(\\d{3})(\\d{5,7})", "$1 $2", ["800"], "0$1"], ["(\\d{3})(\\d{5,8})", "$1 $2", ["[2-79]"], "(0$1)"], ["(\\d{3})(\\d{3,4})(\\d{3})", "$1-$2-$3", ["8[1-35-9]"], "0$1"], ["(\\d{3})(\\d{6,8})", "$1 $2", ["1"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["804"], "0$1"], ["(\\d{3})(\\d)(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["80"], "0$1"], ["(\\d{3})(\\d{4})(\\d{4,5})", "$1-$2-$3", ["8"], "0$1"]], "0"], IE: ["353", "00", "(?:1\\d|[2569])\\d{6,8}|4\\d{6,9}|7\\d{8}|8\\d{8,9}", [7, 8, 9, 10], [["(\\d{2})(\\d{5})", "$1 $2", ["2[24-9]|47|58|6[237-9]|9[35-9]"], "(0$1)"], ["(\\d{3})(\\d{5})", "$1 $2", ["[45]0"], "(0$1)"], ["(\\d)(\\d{3,4})(\\d{4})", "$1 $2 $3", ["1"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[2569]|4[1-69]|7[14]"], "(0$1)"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["70"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["81"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[78]"], "0$1"], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["1"]], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["4"], "(0$1)"], ["(\\d{2})(\\d)(\\d{3})(\\d{4})", "$1 $2 $3 $4", ["8"], "0$1"]], "0"], IL: ["972", "0(?:0|1[2-9])", "1\\d{6}(?:\\d{3,5})?|[57]\\d{8}|[1-489]\\d{7}", [7, 8, 9, 10, 11, 12], [["(\\d{4})(\\d{3})", "$1-$2", ["125"]], ["(\\d{4})(\\d{2})(\\d{2})", "$1-$2-$3", ["121"]], ["(\\d)(\\d{3})(\\d{4})", "$1-$2-$3", ["[2-489]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1-$2-$3", ["[57]"], "0$1"], ["(\\d{4})(\\d{3})(\\d{3})", "$1-$2-$3", ["12"]], ["(\\d{4})(\\d{6})", "$1-$2", ["159"]], ["(\\d)(\\d{3})(\\d{3})(\\d{3})", "$1-$2-$3-$4", ["1[7-9]"]], ["(\\d{3})(\\d{1,2})(\\d{3})(\\d{4})", "$1-$2 $3-$4", ["15"]]], "0"], IM: ["44", "00", "1624\\d{6}|(?:[3578]\\d|90)\\d{8}", [10], 0, "0", 0, "0|([25-8]\\d{5})$", "1624$1", 0, "74576|(?:16|7[56])24"], IN: ["91", "00", "(?:000800|[2-9]\\d\\d)\\d{7}|1\\d{7,12}", [8, 9, 10, 11, 12, 13], [["(\\d{8})", "$1", ["5(?:0|2[23]|3[03]|[67]1|88)", "5(?:0|2(?:21|3)|3(?:0|3[23])|616|717|888)", "5(?:0|2(?:21|3)|3(?:0|3[23])|616|717|8888)"], 0, 1], ["(\\d{4})(\\d{4,5})", "$1 $2", ["180", "1800"], 0, 1], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["140"], 0, 1], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["11|2[02]|33|4[04]|79[1-7]|80[2-46]", "11|2[02]|33|4[04]|79(?:[1-6]|7[19])|80(?:[2-4]|6[0-589])", "11|2[02]|33|4[04]|79(?:[124-6]|3(?:[02-9]|1[0-24-9])|7(?:1|9[1-6]))|80(?:[2-4]|6[0-589])"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["1(?:2[0-249]|3[0-25]|4[145]|[68]|7[1257])|2(?:1[257]|3[013]|4[01]|5[0137]|6[0158]|78|8[1568])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|5[12]|[78]1)|6(?:12|[2-4]1|5[17]|6[13]|80)|7(?:12|3[134]|4[47]|61|88)|8(?:16|2[014]|3[126]|6[136]|7[078]|8[34]|91)|(?:43|59|75)[15]|(?:1[59]|29|67|72)[14]", "1(?:2[0-24]|3[0-25]|4[145]|[59][14]|6[1-9]|7[1257]|8[1-57-9])|2(?:1[257]|3[013]|4[01]|5[0137]|6[058]|78|8[1568]|9[14])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|3[15]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|[578]1|9[15])|674|7(?:(?:2[14]|3[34]|5[15])[2-6]|61[346]|88[0-8])|8(?:70[2-6]|84[235-7]|91[3-7])|(?:1(?:29|60|8[06])|261|552|6(?:12|[2-47]1|5[17]|6[13]|80)|7(?:12|31|4[47])|8(?:16|2[014]|3[126]|6[136]|7[78]|83))[2-7]", "1(?:2[0-24]|3[0-25]|4[145]|[59][14]|6[1-9]|7[1257]|8[1-57-9])|2(?:1[257]|3[013]|4[01]|5[0137]|6[058]|78|8[1568]|9[14])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|3[15]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|[578]1|9[15])|6(?:12(?:[2-6]|7[0-8])|74[2-7])|7(?:(?:2[14]|5[15])[2-6]|3171|61[346]|88(?:[2-7]|82))|8(?:70[2-6]|84(?:[2356]|7[19])|91(?:[3-6]|7[19]))|73[134][2-6]|(?:74[47]|8(?:16|2[014]|3[126]|6[136]|7[78]|83))(?:[2-6]|7[19])|(?:1(?:29|60|8[06])|261|552|6(?:[2-4]1|5[17]|6[13]|7(?:1|4[0189])|80)|7(?:12|88[01]))[2-7]"], "0$1", 1], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["1(?:[2-479]|5[0235-9])|[2-5]|6(?:1[1358]|2[2457-9]|3[2-5]|4[235-7]|5[2-689]|6[24578]|7[235689]|8[1-6])|7(?:1[013-9]|28|3[129]|4[1-35689]|5[29]|6[02-5]|70)|807", "1(?:[2-479]|5[0235-9])|[2-5]|6(?:1[1358]|2(?:[2457]|84|95)|3(?:[2-4]|55)|4[235-7]|5[2-689]|6[24578]|7[235689]|8[1-6])|7(?:1(?:[013-8]|9[6-9])|28[6-8]|3(?:17|2[0-49]|9[2-57])|4(?:1[2-4]|[29][0-7]|3[0-8]|[56]|8[0-24-7])|5(?:2[1-3]|9[0-6])|6(?:0[5689]|2[5-9]|3[02-8]|4|5[0-367])|70[13-7])|807[19]", "1(?:[2-479]|5(?:[0236-9]|5[013-9]))|[2-5]|6(?:2(?:84|95)|355|83)|73179|807(?:1|9[1-3])|(?:1552|6(?:1[1358]|2[2457]|3[2-4]|4[235-7]|5[2-689]|6[24578]|7[235689]|8[124-6])\\d|7(?:1(?:[013-8]\\d|9[6-9])|28[6-8]|3(?:2[0-49]|9[2-57])|4(?:1[2-4]|[29][0-7]|3[0-8]|[56]\\d|8[0-24-7])|5(?:2[1-3]|9[0-6])|6(?:0[5689]|2[5-9]|3[02-8]|4\\d|5[0-367])|70[13-7]))[2-7]"], "0$1", 1], ["(\\d{5})(\\d{5})", "$1 $2", ["[6-9]"], "0$1", 1], ["(\\d{4})(\\d{2,4})(\\d{4})", "$1 $2 $3", ["1(?:6|8[06])", "1(?:6|8[06]0)"], 0, 1], ["(\\d{4})(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["18"], 0, 1]], "0"], IO: ["246", "00", "3\\d{6}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["3"]]]], IQ: ["964", "00", "(?:1|7\\d\\d)\\d{7}|[2-6]\\d{7,8}", [8, 9, 10], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["1"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[2-6]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["7"], "0$1"]], "0"], IR: ["98", "00", "[1-9]\\d{9}|(?:[1-8]\\d\\d|9)\\d{3,4}", [4, 5, 6, 7, 10], [["(\\d{4,5})", "$1", ["96"], "0$1"], ["(\\d{2})(\\d{4,5})", "$1 $2", ["(?:1[137]|2[13-68]|3[1458]|4[145]|5[1468]|6[16]|7[1467]|8[13467])[12689]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["9"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["[1-8]"], "0$1"]], "0"], IS: ["354", "00|1(?:0(?:01|[12]0)|100)", "(?:38\\d|[4-9])\\d{6}", [7, 9], [["(\\d{3})(\\d{4})", "$1 $2", ["[4-9]"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["3"]]], 0, 0, 0, 0, 0, 0, 0, "00"], IT: ["39", "00", "0\\d{5,10}|1\\d{8,10}|3(?:[0-8]\\d{7,10}|9\\d{7,8})|(?:55|70)\\d{8}|8\\d{5}(?:\\d{2,4})?", [6, 7, 8, 9, 10, 11], [["(\\d{2})(\\d{4,6})", "$1 $2", ["0[26]"]], ["(\\d{3})(\\d{3,6})", "$1 $2", ["0[13-57-9][0159]|8(?:03|4[17]|9[2-5])", "0[13-57-9][0159]|8(?:03|4[17]|9(?:2|3[04]|[45][0-4]))"]], ["(\\d{4})(\\d{2,6})", "$1 $2", ["0(?:[13-579][2-46-8]|8[236-8])"]], ["(\\d{4})(\\d{4})", "$1 $2", ["894"]], ["(\\d{2})(\\d{3,4})(\\d{4})", "$1 $2 $3", ["0[26]|5"]], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["1(?:44|[679])|[378]"]], ["(\\d{3})(\\d{3,4})(\\d{4})", "$1 $2 $3", ["0[13-57-9][0159]|14"]], ["(\\d{2})(\\d{4})(\\d{5})", "$1 $2 $3", ["0[26]"]], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["0"]], ["(\\d{3})(\\d{4})(\\d{4,5})", "$1 $2 $3", ["3"]]], 0, 0, 0, 0, 0, 0, [["0669[0-79]\\d{1,6}|0(?:1(?:[0159]\\d|[27][1-5]|31|4[1-4]|6[1356]|8[2-57])|2\\d\\d|3(?:[0159]\\d|2[1-4]|3[12]|[48][1-6]|6[2-59]|7[1-7])|4(?:[0159]\\d|[23][1-9]|4[245]|6[1-5]|7[1-4]|81)|5(?:[0159]\\d|2[1-5]|3[2-6]|4[1-79]|6[4-6]|7[1-578]|8[3-8])|6(?:[0-57-9]\\d|6[0-8])|7(?:[0159]\\d|2[12]|3[1-7]|4[2-46]|6[13569]|7[13-6]|8[1-59])|8(?:[0159]\\d|2[3-578]|3[1-356]|[6-8][1-5])|9(?:[0159]\\d|[238][1-5]|4[12]|6[1-8]|7[1-6]))\\d{2,7}"], ["3[1-9]\\d{8}|3[2-9]\\d{7}", [9, 10]], ["80(?:0\\d{3}|3)\\d{3}", [6, 9]], ["(?:0878\\d{3}|89(?:2\\d|3[04]|4(?:[0-4]|[5-9]\\d\\d)|5[0-4]))\\d\\d|(?:1(?:44|6[346])|89(?:38|5[5-9]|9))\\d{6}", [6, 8, 9, 10]], ["1(?:78\\d|99)\\d{6}", [9, 10]], 0, 0, 0, ["55\\d{8}", [10]], ["84(?:[08]\\d{3}|[17])\\d{3}", [6, 9]]]], JE: ["44", "00", "1534\\d{6}|(?:[3578]\\d|90)\\d{8}", [10], 0, "0", 0, "0|([0-24-8]\\d{5})$", "1534$1", 0, 0, [["1534[0-24-8]\\d{5}"], ["7(?:(?:(?:50|82)9|937)\\d|7(?:00[378]|97[7-9]))\\d{5}"], ["80(?:07(?:35|81)|8901)\\d{4}"], ["(?:8(?:4(?:4(?:4(?:05|42|69)|703)|5(?:041|800))|7(?:0002|1206))|90(?:066[59]|1810|71(?:07|55)))\\d{4}"], ["701511\\d{4}"], 0, ["(?:3(?:0(?:07(?:35|81)|8901)|3\\d{4}|4(?:4(?:4(?:05|42|69)|703)|5(?:041|800))|7(?:0002|1206))|55\\d{4})\\d{4}"], ["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}"], ["56\\d{8}"]]], JM: ["1", "011", "(?:[58]\\d\\d|658|900)\\d{7}", [10], 0, "1", 0, 0, 0, 0, "658|876"], JO: ["962", "00", "(?:(?:[2689]|7\\d)\\d|32|53)\\d{6}", [8, 9], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["[2356]|87"], "(0$1)"], ["(\\d{3})(\\d{5,6})", "$1 $2", ["[89]"], "0$1"], ["(\\d{2})(\\d{7})", "$1 $2", ["70"], "0$1"], ["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["7"], "0$1"]], "0"], JP: ["81", "010", "00[1-9]\\d{6,14}|[257-9]\\d{9}|(?:00|[1-9]\\d\\d)\\d{6}", [8, 9, 10, 11, 12, 13, 14, 15, 16, 17], [["(\\d{3})(\\d{3})(\\d{3})", "$1-$2-$3", ["(?:12|57|99)0"], "0$1"], ["(\\d{4})(\\d)(\\d{4})", "$1-$2-$3", ["1(?:26|3[79]|4[56]|5[4-68]|6[3-5])|499|5(?:76|97)|746|8(?:3[89]|47|51|63)|9(?:80|9[16])", "1(?:267|3(?:7[247]|9[278])|466|5(?:47|58|64)|6(?:3[245]|48|5[4-68]))|499[2468]|5(?:76|97)9|7468|8(?:3(?:8[7-9]|96)|477|51[2-9]|636)|9(?:802|9(?:1[23]|69))|1(?:45|58)[67]", "1(?:267|3(?:7[247]|9[278])|466|5(?:47|58|64)|6(?:3[245]|48|5[4-68]))|499[2468]|5(?:769|979[2-69])|7468|8(?:3(?:8[7-9]|96[2457-9])|477|51[2-9]|636[457-9])|9(?:802|9(?:1[23]|69))|1(?:45|58)[67]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1-$2-$3", ["60"], "0$1"], ["(\\d)(\\d{4})(\\d{4})", "$1-$2-$3", ["[36]|4(?:2[09]|7[01])", "[36]|4(?:2(?:0|9[02-69])|7(?:0[019]|1))"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1-$2-$3", ["1(?:1|5[45]|77|88|9[69])|2(?:2[1-37]|3[0-269]|4[59]|5|6[24]|7[1-358]|8[1369]|9[0-38])|4(?:[28][1-9]|3[0-57]|[45]|6[248]|7[2-579]|9[29])|5(?:2|3[045]|4[0-369]|5[29]|8[02389]|9[0-389])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9[2-6])|8(?:2[124589]|3[27-9]|49|51|6|7[0-468]|8[68]|9[019])|9(?:[23][1-9]|4[15]|5[138]|6[1-3]|7[156]|8[189]|9[1-489])", "1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2(?:[127]|3[014-9])|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|9[19])|62|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|8[1-9])|5(?:2|3[045]|4[0-369]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9[0-2469])|49|51|6(?:[0-24]|36|5[0-3589]|72|9[01459])|7[0-468]|8[68])|9(?:[23][1-9]|4[15]|5[138]|6[1-3]|7[156]|8[189]|9(?:[1289]|3[34]|4[0178]))|(?:49|55|83)[29]|(?:264|837)[016-9]|2(?:57|93)[015-9]|(?:25[0468]|422|838)[01]|(?:47[59]|59[89]|8(?:6[68]|9))[019]", "1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2[127]|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|9(?:17|99))|6(?:2|4[016-9])|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|9[29])|5(?:2|3[045]|4[0-369]|5[29]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9[0169])|3(?:[29]|7(?:[017-9]|6[6-8]))|49|51|6(?:[0-24]|36[23]|5(?:[0-389]|5[23])|6(?:[01]|9[178])|72|9[0145])|7[0-468]|8[68])|9(?:4[15]|5[138]|7[156]|8[189]|9(?:[1289]|3(?:31|4[357])|4[0178]))|(?:8294|96)[1-3]|2(?:57|93)[015-9]|(?:223|8699)[014-9]|(?:25[0468]|422|838)[01]|(?:48|8292|9[23])[1-9]|(?:47[59]|59[89]|8(?:68|9))[019]", "1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2[127]|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|7[015-9]|9(?:17|99))|6(?:2|4[016-9])|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17|3[015-9]))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|9[29])|5(?:2|3[045]|4[0-369]|5[29]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9(?:[019]|4[1-3]|6(?:[0-47-9]|5[01346-9])))|3(?:[29]|7(?:[017-9]|6[6-8]))|49|51|6(?:[0-24]|36[23]|5(?:[0-389]|5[23])|6(?:[01]|9[178])|72|9[0145])|7[0-468]|8[68])|9(?:4[15]|5[138]|6[1-3]|7[156]|8[189]|9(?:[1289]|3(?:31|4[357])|4[0178]))|(?:223|8699)[014-9]|(?:25[0468]|422|838)[01]|(?:48|829(?:2|66)|9[23])[1-9]|(?:47[59]|59[89]|8(?:68|9))[019]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{4})", "$1-$2-$3", ["[14]|[289][2-9]|5[3-9]|7[2-4679]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1-$2-$3", ["800"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4})", "$1-$2-$3", ["[257-9]"], "0$1"]], "0"], KE: ["254", "000", "(?:[17]\\d\\d|900)\\d{6}|(?:2|80)0\\d{6,7}|[4-6]\\d{6,8}", [7, 8, 9, 10], [["(\\d{2})(\\d{5,7})", "$1 $2", ["[24-6]"], "0$1"], ["(\\d{3})(\\d{6})", "$1 $2", ["[17]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[89]"], "0$1"]], "0"], KG: ["996", "00", "8\\d{9}|(?:[235-8]\\d|99)\\d{7}", [9, 10], [["(\\d{4})(\\d{5})", "$1 $2", ["3(?:1[346]|[24-79])"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[235-79]|88"], "0$1"], ["(\\d{3})(\\d{3})(\\d)(\\d{2,3})", "$1 $2 $3 $4", ["8"], "0$1"]], "0"], KH: ["855", "00[14-9]", "1\\d{9}|[1-9]\\d{7,8}", [8, 9, 10], [["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[1-9]"], "0$1"], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["1"]]], "0"], KI: ["686", "00", "(?:[37]\\d|6[0-79])\\d{6}|(?:[2-48]\\d|50)\\d{3}", [5, 8], 0, "0"], KM: ["269", "00", "[3478]\\d{6}", [7], [["(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3", ["[3478]"]]]], KN: ["1", "011", "(?:[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "1|([2-7]\\d{6})$", "869$1", 0, "869"], KP: ["850", "00|99", "85\\d{6}|(?:19\\d|[2-7])\\d{7}", [8, 10], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["8"], "0$1"], ["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["[2-7]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"], "0$1"]], "0"], KR: ["82", "00(?:[125689]|3(?:[46]5|91)|7(?:00|27|3|55|6[126]))", "00[1-9]\\d{8,11}|(?:[12]|5\\d{3})\\d{7}|[13-6]\\d{9}|(?:[1-6]\\d|80)\\d{7}|[3-6]\\d{4,5}|(?:00|7)0\\d{8}", [5, 6, 8, 9, 10, 11, 12, 13, 14], [["(\\d{2})(\\d{3,4})", "$1-$2", ["(?:3[1-3]|[46][1-4]|5[1-5])1"], "0$1"], ["(\\d{4})(\\d{4})", "$1-$2", ["1"]], ["(\\d)(\\d{3,4})(\\d{4})", "$1-$2-$3", ["2"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1-$2-$3", ["60|8"], "0$1"], ["(\\d{2})(\\d{3,4})(\\d{4})", "$1-$2-$3", ["[1346]|5[1-5]"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4})", "$1-$2-$3", ["[57]"], "0$1"], ["(\\d{2})(\\d{5})(\\d{4})", "$1-$2-$3", ["5"], "0$1"]], "0", 0, "0(8(?:[1-46-8]|5\\d\\d))?"], KW: ["965", "00", "18\\d{5}|(?:[2569]\\d|41)\\d{6}", [7, 8], [["(\\d{4})(\\d{3,4})", "$1 $2", ["[169]|2(?:[235]|4[1-35-9])|52"]], ["(\\d{3})(\\d{5})", "$1 $2", ["[245]"]]]], KY: ["1", "011", "(?:345|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "1|([2-9]\\d{6})$", "345$1", 0, "345"], KZ: ["7", "810", "(?:33622|8\\d{8})\\d{5}|[78]\\d{9}", [10, 14], 0, "8", 0, 0, 0, 0, "33|7", 0, "8~10"], LA: ["856", "00", "[23]\\d{9}|3\\d{8}|(?:[235-8]\\d|41)\\d{6}", [8, 9, 10], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["2[13]|3[14]|[4-8]"], "0$1"], ["(\\d{2})(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3 $4", ["30[013-9]"], "0$1"], ["(\\d{2})(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["[23]"], "0$1"]], "0"], LB: ["961", "00", "[27-9]\\d{7}|[13-9]\\d{6}", [7, 8], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["[13-69]|7(?:[2-57]|62|8[0-7]|9[04-9])|8[02-9]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[27-9]"]]], "0"], LC: ["1", "011", "(?:[58]\\d\\d|758|900)\\d{7}", [10], 0, "1", 0, "1|([2-8]\\d{6})$", "758$1", 0, "758"], LI: ["423", "00", "[68]\\d{8}|(?:[2378]\\d|90)\\d{5}", [7, 9], [["(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3", ["[2379]|8(?:0[09]|7)", "[2379]|8(?:0(?:02|9)|7)"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["8"]], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["69"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["6"]]], "0", 0, "0|(1001)"], LK: ["94", "00", "[1-9]\\d{8}", [9], [["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["7"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[1-689]"], "0$1"]], "0"], LR: ["231", "00", "(?:2|33|5\\d|77|88)\\d{7}|[4-6]\\d{6}", [7, 8, 9], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["[4-6]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["2"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[3578]"], "0$1"]], "0"], LS: ["266", "00", "(?:[256]\\d\\d|800)\\d{5}", [8], [["(\\d{4})(\\d{4})", "$1 $2", ["[2568]"]]]], LT: ["370", "00", "(?:[3469]\\d|52|[78]0)\\d{6}", [8], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["52[0-7]"], "(8-$1)", 1], ["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["[7-9]"], "8 $1", 1], ["(\\d{2})(\\d{6})", "$1 $2", ["37|4(?:[15]|6[1-8])"], "(8-$1)", 1], ["(\\d{3})(\\d{5})", "$1 $2", ["[3-6]"], "(8-$1)", 1]], "8", 0, "[08]"], LU: ["352", "00", "35[013-9]\\d{4,8}|6\\d{8}|35\\d{2,4}|(?:[2457-9]\\d|3[0-46-9])\\d{2,9}", [4, 5, 6, 7, 8, 9, 10, 11], [["(\\d{2})(\\d{3})", "$1 $2", ["2(?:0[2-689]|[2-9])|[3-57]|8(?:0[2-9]|[13-9])|9(?:0[89]|[2-579])"]], ["(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3", ["2(?:0[2-689]|[2-9])|[3-57]|8(?:0[2-9]|[13-9])|9(?:0[89]|[2-579])"]], ["(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3", ["20[2-689]"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{1,2})", "$1 $2 $3 $4", ["2(?:[0367]|4[3-8])"]], ["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["80[01]|90[015]"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3 $4", ["20"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["6"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})(\\d{1,2})", "$1 $2 $3 $4 $5", ["2(?:[0367]|4[3-8])"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{1,5})", "$1 $2 $3 $4", ["[3-57]|8[13-9]|9(?:0[89]|[2-579])|(?:2|80)[2-9]"]]], 0, 0, "(15(?:0[06]|1[12]|[35]5|4[04]|6[26]|77|88|99)\\d)"], LV: ["371", "00", "(?:[268]\\d|90)\\d{6}", [8], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[269]|8[01]"]]]], LY: ["218", "00", "[2-9]\\d{8}", [9], [["(\\d{2})(\\d{7})", "$1-$2", ["[2-9]"], "0$1"]], "0"], MA: ["212", "00", "[5-8]\\d{8}", [9], [["(\\d{5})(\\d{4})", "$1-$2", ["5(?:29|38)", "5(?:29[89]|389)", "5(?:29[89]|389)0"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["5[45]"], "0$1"], ["(\\d{4})(\\d{5})", "$1-$2", ["5(?:2[2-489]|3[5-9]|9)|892", "5(?:2(?:[2-49]|8[235-9])|3[5-9]|9)|892"], "0$1"], ["(\\d{2})(\\d{7})", "$1-$2", ["8"], "0$1"], ["(\\d{3})(\\d{6})", "$1-$2", ["[5-7]"], "0$1"]], "0", 0, 0, 0, 0, 0, [["5(?:29(?:[189][05]|2[29]|3[01])|389[05])\\d{4}|5(?:2(?:[0-25-7]\\d|3[1-578]|4[02-46-8]|8[0235-7]|90)|3(?:[0-47]\\d|5[02-9]|6[02-8]|8[08]|9[3-9])|(?:4[067]|5[03])\\d)\\d{5}"], ["(?:6(?:[0-79]\\d|8[0-247-9])|7(?:[017]\\d|2[0-2]|6[0-8]|8[0-3]))\\d{6}"], ["80\\d{7}"], ["89\\d{7}"], 0, 0, 0, 0, ["592(?:4[0-2]|93)\\d{4}"]]], MC: ["377", "00", "(?:[3489]|6\\d)\\d{7}", [8, 9], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["4"], "0$1"], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[389]"]], ["(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4 $5", ["6"], "0$1"]], "0"], MD: ["373", "00", "(?:[235-7]\\d|[89]0)\\d{6}", [8], [["(\\d{3})(\\d{5})", "$1 $2", ["[89]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["22|3"], "0$1"], ["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["[25-7]"], "0$1"]], "0"], ME: ["382", "00", "(?:20|[3-79]\\d)\\d{6}|80\\d{6,7}", [8, 9], [["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[2-9]"], "0$1"]], "0"], MF: ["590", "00", "(?:590|(?:69|80)\\d|976)\\d{6}", [9], 0, "0", 0, 0, 0, 0, 0, [["590(?:0[079]|[14]3|[27][79]|30|5[0-268]|87)\\d{4}"], ["69(?:0\\d\\d|1(?:2[2-9]|3[0-5]))\\d{4}"], ["80[0-5]\\d{6}"], 0, 0, 0, 0, 0, ["976[01]\\d{5}"]]], MG: ["261", "00", "[23]\\d{8}", [9], [["(\\d{2})(\\d{2})(\\d{3})(\\d{2})", "$1 $2 $3 $4", ["[23]"], "0$1"]], "0", 0, "0|([24-9]\\d{6})$", "20$1"], MH: ["692", "011", "329\\d{4}|(?:[256]\\d|45)\\d{5}", [7], [["(\\d{3})(\\d{4})", "$1-$2", ["[2-6]"]]], "1"], MK: ["389", "00", "[2-578]\\d{7}", [8], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["2|34[47]|4(?:[37]7|5[47]|64)"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[347]"], "0$1"], ["(\\d{3})(\\d)(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[58]"], "0$1"]], "0"], ML: ["223", "00", "[24-9]\\d{7}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[24-9]"]]]], MM: ["95", "00", "1\\d{5,7}|95\\d{6}|(?:[4-7]|9[0-46-9])\\d{6,8}|(?:2|8\\d)\\d{5,8}", [6, 7, 8, 9, 10], [["(\\d)(\\d{2})(\\d{3})", "$1 $2 $3", ["16|2"], "0$1"], ["(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3", ["[45]|6(?:0[23]|[1-689]|7[235-7])|7(?:[0-4]|5[2-7])|8[1-6]"], "0$1"], ["(\\d)(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[12]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[4-7]|8[1-35]"], "0$1"], ["(\\d)(\\d{3})(\\d{4,6})", "$1 $2 $3", ["9(?:2[0-4]|[35-9]|4[137-9])"], "0$1"], ["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["2"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["8"], "0$1"], ["(\\d)(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["92"], "0$1"], ["(\\d)(\\d{5})(\\d{4})", "$1 $2 $3", ["9"], "0$1"]], "0"], MN: ["976", "001", "[12]\\d{7,9}|[5-9]\\d{7}", [8, 9, 10], [["(\\d{2})(\\d{2})(\\d{4})", "$1 $2 $3", ["[12]1"], "0$1"], ["(\\d{4})(\\d{4})", "$1 $2", ["[5-9]"]], ["(\\d{3})(\\d{5,6})", "$1 $2", ["[12]2[1-3]"], "0$1"], ["(\\d{4})(\\d{5,6})", "$1 $2", ["[12](?:27|3[2-8]|4[2-68]|5[1-4689])", "[12](?:27|3[2-8]|4[2-68]|5[1-4689])[0-3]"], "0$1"], ["(\\d{5})(\\d{4,5})", "$1 $2", ["[12]"], "0$1"]], "0"], MO: ["853", "00", "0800\\d{3}|(?:28|[68]\\d)\\d{6}", [7, 8], [["(\\d{4})(\\d{3})", "$1 $2", ["0"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[268]"]]]], MP: ["1", "011", "[58]\\d{9}|(?:67|90)0\\d{7}", [10], 0, "1", 0, "1|([2-9]\\d{6})$", "670$1", 0, "670"], MQ: ["596", "00", "(?:69|80)\\d{7}|(?:59|97)6\\d{6}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[569]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"], "0$1"]], "0"], MR: ["222", "00", "(?:[2-4]\\d\\d|800)\\d{5}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2-48]"]]]], MS: ["1", "011", "(?:[58]\\d\\d|664|900)\\d{7}", [10], 0, "1", 0, "1|([34]\\d{6})$", "664$1", 0, "664"], MT: ["356", "00", "3550\\d{4}|(?:[2579]\\d\\d|800)\\d{5}", [8], [["(\\d{4})(\\d{4})", "$1 $2", ["[2357-9]"]]]], MU: ["230", "0(?:0|[24-7]0|3[03])", "(?:5|8\\d\\d)\\d{7}|[2-468]\\d{6}", [7, 8, 10], [["(\\d{3})(\\d{4})", "$1 $2", ["[2-46]|8[013]"]], ["(\\d{4})(\\d{4})", "$1 $2", ["5"]], ["(\\d{5})(\\d{5})", "$1 $2", ["8"]]], 0, 0, 0, 0, 0, 0, 0, "020"], MV: ["960", "0(?:0|19)", "(?:800|9[0-57-9]\\d)\\d{7}|[34679]\\d{6}", [7, 10], [["(\\d{3})(\\d{4})", "$1-$2", ["[3467]|9[13-9]"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["[89]"]]], 0, 0, 0, 0, 0, 0, 0, "00"], MW: ["265", "00", "(?:[1289]\\d|31|77)\\d{7}|1\\d{6}", [7, 9], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["1[2-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["2"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[137-9]"], "0$1"]], "0"], MX: ["52", "0[09]", "1(?:(?:44|99)[1-9]|65[0-689])\\d{7}|(?:1(?:[017]\\d|[235][1-9]|4[0-35-9]|6[0-46-9]|8[1-79]|9[1-8])|[2-9]\\d)\\d{8}", [10, 11], [["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["33|5[56]|81"], 0, 1], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["[2-9]"], 0, 1], ["(\\d)(\\d{2})(\\d{4})(\\d{4})", "$2 $3 $4", ["1(?:33|5[56]|81)"], 0, 1], ["(\\d)(\\d{3})(\\d{3})(\\d{4})", "$2 $3 $4", ["1"], 0, 1]], "01", 0, "0(?:[12]|4[45])|1", 0, 0, 0, 0, "00"], MY: ["60", "00", "1\\d{8,9}|(?:3\\d|[4-9])\\d{7}", [8, 9, 10], [["(\\d)(\\d{3})(\\d{4})", "$1-$2 $3", ["[4-79]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1-$2 $3", ["1(?:[02469]|[378][1-9]|53)|8", "1(?:[02469]|[37][1-9]|53|8(?:[1-46-9]|5[7-9]))|8"], "0$1"], ["(\\d)(\\d{4})(\\d{4})", "$1-$2 $3", ["3"], "0$1"], ["(\\d)(\\d{3})(\\d{2})(\\d{4})", "$1-$2-$3-$4", ["1(?:[367]|80)"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1-$2 $3", ["15"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4})", "$1-$2 $3", ["1"], "0$1"]], "0"], MZ: ["258", "00", "(?:2|8\\d)\\d{7}", [8, 9], [["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["2|8[2-79]"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["8"]]]], NA: ["264", "00", "[68]\\d{7,8}", [8, 9], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["88"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["6"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["87"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["8"], "0$1"]], "0"], NC: ["687", "00", "(?:050|[2-57-9]\\d\\d)\\d{3}", [6], [["(\\d{2})(\\d{2})(\\d{2})", "$1.$2.$3", ["[02-57-9]"]]]], NE: ["227", "00", "[027-9]\\d{7}", [8], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["08"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[089]|2[013]|7[04]"]]]], NF: ["672", "00", "[13]\\d{5}", [6], [["(\\d{2})(\\d{4})", "$1 $2", ["1[0-3]"]], ["(\\d)(\\d{5})", "$1 $2", ["[13]"]]], 0, 0, "([0-258]\\d{4})$", "3$1"], NG: ["234", "009", "(?:[124-7]|9\\d{3})\\d{6}|[1-9]\\d{7}|[78]\\d{9,13}", [7, 8, 10, 11, 12, 13, 14], [["(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3", ["78"], "0$1"], ["(\\d)(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[12]|9(?:0[3-9]|[1-9])"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2,3})", "$1 $2 $3", ["[3-7]|8[2-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[7-9]"], "0$1"], ["(\\d{3})(\\d{4})(\\d{4,5})", "$1 $2 $3", ["[78]"], "0$1"], ["(\\d{3})(\\d{5})(\\d{5,6})", "$1 $2 $3", ["[78]"], "0$1"]], "0"], NI: ["505", "00", "(?:1800|[25-8]\\d{3})\\d{4}", [8], [["(\\d{4})(\\d{4})", "$1 $2", ["[125-8]"]]]], NL: ["31", "00", "(?:[124-7]\\d\\d|3(?:[02-9]\\d|1[0-8]))\\d{6}|8\\d{6,9}|9\\d{6,10}|1\\d{4,5}", [5, 6, 7, 8, 9, 10, 11], [["(\\d{3})(\\d{4,7})", "$1 $2", ["[89]0"], "0$1"], ["(\\d{2})(\\d{7})", "$1 $2", ["66"], "0$1"], ["(\\d)(\\d{8})", "$1 $2", ["6"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["1[16-8]|2[259]|3[124]|4[17-9]|5[124679]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[1-578]|91"], "0$1"], ["(\\d{3})(\\d{3})(\\d{5})", "$1 $2 $3", ["9"], "0$1"]], "0"], NO: ["47", "00", "(?:0|[2-9]\\d{3})\\d{4}", [5, 8], [["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["[489]|59"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[235-7]"]]], 0, 0, 0, 0, 0, "[02-689]|7[0-8]"], NP: ["977", "00", "(?:1\\d|9)\\d{9}|[1-9]\\d{7}", [8, 10, 11], [["(\\d)(\\d{7})", "$1-$2", ["1[2-6]"], "0$1"], ["(\\d{2})(\\d{6})", "$1-$2", ["1[01]|[2-8]|9(?:[1-59]|[67][2-6])"], "0$1"], ["(\\d{3})(\\d{7})", "$1-$2", ["9"]]], "0"], NR: ["674", "00", "(?:444|(?:55|8\\d)\\d|666)\\d{4}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[4-68]"]]]], NU: ["683", "00", "(?:[47]|888\\d)\\d{3}", [4, 7], [["(\\d{3})(\\d{4})", "$1 $2", ["8"]]]], NZ: ["64", "0(?:0|161)", "[29]\\d{7,9}|50\\d{5}(?:\\d{2,3})?|6[0-35-9]\\d{6}|7\\d{7,8}|8\\d{4,9}|(?:11\\d|[34])\\d{7}", [5, 6, 7, 8, 9, 10], [["(\\d{2})(\\d{3,8})", "$1 $2", ["8[1-579]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2,3})", "$1 $2 $3", ["50[036-8]|[89]0", "50(?:[0367]|88)|[89]0"], "0$1"], ["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["24|[346]|7[2-57-9]|9[2-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["2(?:10|74)|[59]|80"], "0$1"], ["(\\d{2})(\\d{3,4})(\\d{4})", "$1 $2 $3", ["1|2[028]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,5})", "$1 $2 $3", ["2(?:[169]|7[0-35-9])|7|86"], "0$1"]], "0", 0, 0, 0, 0, 0, 0, "00"], OM: ["968", "00", "(?:1505|[279]\\d{3}|500)\\d{4}|800\\d{5,6}", [7, 8, 9], [["(\\d{3})(\\d{4,6})", "$1 $2", ["[58]"]], ["(\\d{2})(\\d{6})", "$1 $2", ["2"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[179]"]]]], PA: ["507", "00", "(?:00800|8\\d{3})\\d{6}|[68]\\d{7}|[1-57-9]\\d{6}", [7, 8, 10, 11], [["(\\d{3})(\\d{4})", "$1-$2", ["[1-57-9]"]], ["(\\d{4})(\\d{4})", "$1-$2", ["[68]"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["8"]]]], PE: ["51", "00|19(?:1[124]|77|90)00", "(?:[14-8]|9\\d)\\d{7}", [8, 9], [["(\\d{3})(\\d{5})", "$1 $2", ["80"], "(0$1)"], ["(\\d)(\\d{7})", "$1 $2", ["1"], "(0$1)"], ["(\\d{2})(\\d{6})", "$1 $2", ["[4-8]"], "(0$1)"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["9"]]], "0", 0, 0, 0, 0, 0, 0, "00", " Anexo "], PF: ["689", "00", "4\\d{5}(?:\\d{2})?|8\\d{7,8}", [6, 8, 9], [["(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3", ["44"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["4|8[7-9]"]], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"]]]], PG: ["675", "00|140[1-3]", "(?:180|[78]\\d{3})\\d{4}|(?:[2-589]\\d|64)\\d{5}", [7, 8], [["(\\d{3})(\\d{4})", "$1 $2", ["18|[2-69]|85"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[78]"]]], 0, 0, 0, 0, 0, 0, 0, "00"], PH: ["63", "00", "(?:[2-7]|9\\d)\\d{8}|2\\d{5}|(?:1800|8)\\d{7,9}", [6, 8, 9, 10, 11, 12, 13], [["(\\d)(\\d{5})", "$1 $2", ["2"], "(0$1)"], ["(\\d{4})(\\d{4,6})", "$1 $2", ["3(?:23|39|46)|4(?:2[3-6]|[35]9|4[26]|76)|544|88[245]|(?:52|64|86)2", "3(?:230|397|461)|4(?:2(?:35|[46]4|51)|396|4(?:22|63)|59[347]|76[15])|5(?:221|446)|642[23]|8(?:622|8(?:[24]2|5[13]))"], "(0$1)"], ["(\\d{5})(\\d{4})", "$1 $2", ["346|4(?:27|9[35])|883", "3469|4(?:279|9(?:30|56))|8834"], "(0$1)"], ["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["2"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[3-7]|8[2-8]"], "(0$1)"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["[89]"], "0$1"], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"]], ["(\\d{4})(\\d{1,2})(\\d{3})(\\d{4})", "$1 $2 $3 $4", ["1"]]], "0"], PK: ["92", "00", "122\\d{6}|[24-8]\\d{10,11}|9(?:[013-9]\\d{8,10}|2(?:[01]\\d\\d|2(?:[06-8]\\d|1[01]))\\d{7})|(?:[2-8]\\d{3}|92(?:[0-7]\\d|8[1-9]))\\d{6}|[24-9]\\d{8}|[89]\\d{7}", [8, 9, 10, 11, 12], [["(\\d{3})(\\d{3})(\\d{2,7})", "$1 $2 $3", ["[89]0"], "0$1"], ["(\\d{4})(\\d{5})", "$1 $2", ["1"]], ["(\\d{3})(\\d{6,7})", "$1 $2", ["2(?:3[2358]|4[2-4]|9[2-8])|45[3479]|54[2-467]|60[468]|72[236]|8(?:2[2-689]|3[23578]|4[3478]|5[2356])|9(?:2[2-8]|3[27-9]|4[2-6]|6[3569]|9[25-8])", "9(?:2[3-8]|98)|(?:2(?:3[2358]|4[2-4]|9[2-8])|45[3479]|54[2-467]|60[468]|72[236]|8(?:2[2-689]|3[23578]|4[3478]|5[2356])|9(?:22|3[27-9]|4[2-6]|6[3569]|9[25-7]))[2-9]"], "(0$1)"], ["(\\d{2})(\\d{7,8})", "$1 $2", ["(?:2[125]|4[0-246-9]|5[1-35-7]|6[1-8]|7[14]|8[16]|91)[2-9]"], "(0$1)"], ["(\\d{5})(\\d{5})", "$1 $2", ["58"], "(0$1)"], ["(\\d{3})(\\d{7})", "$1 $2", ["3"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["2[125]|4[0-246-9]|5[1-35-7]|6[1-8]|7[14]|8[16]|91"], "(0$1)"], ["(\\d{3})(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["[24-9]"], "(0$1)"]], "0"], PL: ["48", "00", "(?:6|8\\d\\d)\\d{7}|[1-9]\\d{6}(?:\\d{2})?|[26]\\d{5}", [6, 7, 8, 9, 10], [["(\\d{5})", "$1", ["19"]], ["(\\d{3})(\\d{3})", "$1 $2", ["11|20|64"]], ["(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3", ["(?:1[2-8]|2[2-69]|3[2-4]|4[1-468]|5[24-689]|6[1-3578]|7[14-7]|8[1-79]|9[145])1", "(?:1[2-8]|2[2-69]|3[2-4]|4[1-468]|5[24-689]|6[1-3578]|7[14-7]|8[1-79]|9[145])19"]], ["(\\d{3})(\\d{2})(\\d{2,3})", "$1 $2 $3", ["64"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["21|39|45|5[0137]|6[0469]|7[02389]|8(?:0[14]|8)"]], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["1[2-8]|[2-7]|8[1-79]|9[145]"]], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["8"]]]], PM: ["508", "00", "(?:[45]|80\\d\\d)\\d{5}", [6, 9], [["(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3", ["[45]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"], "0$1"]], "0"], PR: ["1", "011", "(?:[589]\\d\\d|787)\\d{7}", [10], 0, "1", 0, 0, 0, 0, "787|939"], PS: ["970", "00", "[2489]2\\d{6}|(?:1\\d|5)\\d{8}", [8, 9, 10], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["[2489]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["5"], "0$1"], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["1"]]], "0"], PT: ["351", "00", "1693\\d{5}|(?:[26-9]\\d|30)\\d{7}", [9], [["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["2[12]"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["16|[236-9]"]]]], PW: ["680", "01[12]", "(?:[24-8]\\d\\d|345|900)\\d{4}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[2-9]"]]]], PY: ["595", "00", "59\\d{4,6}|9\\d{5,10}|(?:[2-46-8]\\d|5[0-8])\\d{4,7}", [6, 7, 8, 9, 10, 11], [["(\\d{3})(\\d{3,6})", "$1 $2", ["[2-9]0"], "0$1"], ["(\\d{2})(\\d{5})", "$1 $2", ["[26]1|3[289]|4[1246-8]|7[1-3]|8[1-36]"], "(0$1)"], ["(\\d{3})(\\d{4,5})", "$1 $2", ["2[279]|3[13-5]|4[359]|5|6(?:[34]|7[1-46-8])|7[46-8]|85"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["2[14-68]|3[26-9]|4[1246-8]|6(?:1|75)|7[1-35]|8[1-36]"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["87"]], ["(\\d{3})(\\d{6})", "$1 $2", ["9(?:[5-79]|8[1-6])"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[2-8]"], "0$1"], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["9"]]], "0"], QA: ["974", "00", "[2-7]\\d{7}|800\\d{4}(?:\\d{2})?|2\\d{6}", [7, 8, 9], [["(\\d{3})(\\d{4})", "$1 $2", ["2[126]|8"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[2-7]"]]]], RE: ["262", "00", "976\\d{6}|(?:26|[68]\\d)\\d{7}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2689]"], "0$1"]], "0", 0, 0, 0, 0, "26[23]|69|[89]"], RO: ["40", "00", "(?:[2378]\\d|90)\\d{7}|[23]\\d{5}", [6, 9], [["(\\d{3})(\\d{3})", "$1 $2", ["2[3-6]", "2[3-6]\\d9"], "0$1"], ["(\\d{2})(\\d{4})", "$1 $2", ["219|31"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[23]1"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[237-9]"], "0$1"]], "0", 0, 0, 0, 0, 0, 0, 0, " int "], RS: ["381", "00", "38[02-9]\\d{6,9}|6\\d{7,9}|90\\d{4,8}|38\\d{5,6}|(?:7\\d\\d|800)\\d{3,9}|(?:[12]\\d|3[0-79])\\d{5,10}", [6, 7, 8, 9, 10, 11, 12], [["(\\d{3})(\\d{3,9})", "$1 $2", ["(?:2[389]|39)0|[7-9]"], "0$1"], ["(\\d{2})(\\d{5,10})", "$1 $2", ["[1-36]"], "0$1"]], "0"], RU: ["7", "810", "8\\d{13}|[347-9]\\d{9}", [10, 14], [["(\\d{4})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["7(?:1[0-8]|2[1-9])", "7(?:1(?:[0-6]2|7|8[27])|2(?:1[23]|[2-9]2))", "7(?:1(?:[0-6]2|7|8[27])|2(?:13[03-69]|62[013-9]))|72[1-57-9]2"], "8 ($1)", 1], ["(\\d{5})(\\d)(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["7(?:1[0-68]|2[1-9])", "7(?:1(?:[06][3-6]|[18]|2[35]|[3-5][3-5])|2(?:[13][3-5]|[24-689]|7[457]))", "7(?:1(?:0(?:[356]|4[023])|[18]|2(?:3[013-9]|5)|3[45]|43[013-79]|5(?:3[1-8]|4[1-7]|5)|6(?:3[0-35-9]|[4-6]))|2(?:1(?:3[178]|[45])|[24-689]|3[35]|7[457]))|7(?:14|23)4[0-8]|71(?:33|45)[1-79]"], "8 ($1)", 1], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["7"], "8 ($1)", 1], ["(\\d{3})(\\d{3})(\\d{2})(\\d{2})", "$1 $2-$3-$4", ["[349]|8(?:[02-7]|1[1-8])"], "8 ($1)", 1], ["(\\d{4})(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["8"], "8 ($1)"]], "8", 0, 0, 0, 0, "3[04-689]|[489]", 0, "8~10"], RW: ["250", "00", "(?:06|[27]\\d\\d|[89]00)\\d{6}", [8, 9], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["0"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[7-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["2"]]], "0"], SA: ["966", "00", "92\\d{7}|(?:[15]|8\\d)\\d{8}", [9, 10], [["(\\d{4})(\\d{5})", "$1 $2", ["9"]], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["5"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["81"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["8"]]], "0"], SB: ["677", "0[01]", "(?:[1-6]|[7-9]\\d\\d)\\d{4}", [5, 7], [["(\\d{2})(\\d{5})", "$1 $2", ["7|8[4-9]|9(?:[1-8]|9[0-8])"]]]], SC: ["248", "010|0[0-2]", "800\\d{4}|(?:[249]\\d|64)\\d{5}", [7], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["[246]|9[57]"]]], 0, 0, 0, 0, 0, 0, 0, "00"], SD: ["249", "00", "[19]\\d{8}", [9], [["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[19]"], "0$1"]], "0"], SE: ["46", "00", "(?:[26]\\d\\d|9)\\d{9}|[1-9]\\d{8}|[1-689]\\d{7}|[1-4689]\\d{6}|2\\d{5}", [6, 7, 8, 9, 10], [["(\\d{2})(\\d{2,3})(\\d{2})", "$1-$2 $3", ["20"], "0$1", 0, "$1 $2 $3"], ["(\\d{3})(\\d{4})", "$1-$2", ["9(?:00|39|44|9)"], "0$1", 0, "$1 $2"], ["(\\d{2})(\\d{3})(\\d{2})", "$1-$2 $3", ["[12][136]|3[356]|4[0246]|6[03]|90[1-9]"], "0$1", 0, "$1 $2 $3"], ["(\\d)(\\d{2,3})(\\d{2})(\\d{2})", "$1-$2 $3 $4", ["8"], "0$1", 0, "$1 $2 $3 $4"], ["(\\d{3})(\\d{2,3})(\\d{2})", "$1-$2 $3", ["1[2457]|2(?:[247-9]|5[0138])|3[0247-9]|4[1357-9]|5[0-35-9]|6(?:[125689]|4[02-57]|7[0-2])|9(?:[125-8]|3[02-5]|4[0-3])"], "0$1", 0, "$1 $2 $3"], ["(\\d{3})(\\d{2,3})(\\d{3})", "$1-$2 $3", ["9(?:00|39|44)"], "0$1", 0, "$1 $2 $3"], ["(\\d{2})(\\d{2,3})(\\d{2})(\\d{2})", "$1-$2 $3 $4", ["1[13689]|2[0136]|3[1356]|4[0246]|54|6[03]|90[1-9]"], "0$1", 0, "$1 $2 $3 $4"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1-$2 $3 $4", ["10|7"], "0$1", 0, "$1 $2 $3 $4"], ["(\\d)(\\d{3})(\\d{3})(\\d{2})", "$1-$2 $3 $4", ["8"], "0$1", 0, "$1 $2 $3 $4"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1-$2 $3 $4", ["[13-5]|2(?:[247-9]|5[0138])|6(?:[124-689]|7[0-2])|9(?:[125-8]|3[02-5]|4[0-3])"], "0$1", 0, "$1 $2 $3 $4"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{3})", "$1-$2 $3 $4", ["9"], "0$1", 0, "$1 $2 $3 $4"], ["(\\d{3})(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1-$2 $3 $4 $5", ["[26]"], "0$1", 0, "$1 $2 $3 $4 $5"]], "0"], SG: ["65", "0[0-3]\\d", "(?:(?:1\\d|8)\\d\\d|7000)\\d{7}|[3689]\\d{7}", [8, 10, 11], [["(\\d{4})(\\d{4})", "$1 $2", ["[369]|8(?:0[1-5]|[1-9])"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["8"]], ["(\\d{4})(\\d{4})(\\d{3})", "$1 $2 $3", ["7"]], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"]]]], SH: ["290", "00", "(?:[256]\\d|8)\\d{3}", [4, 5], 0, 0, 0, 0, 0, 0, "[256]"], SI: ["386", "00|10(?:22|66|88|99)", "[1-7]\\d{7}|8\\d{4,7}|90\\d{4,6}", [5, 6, 7, 8], [["(\\d{2})(\\d{3,6})", "$1 $2", ["8[09]|9"], "0$1"], ["(\\d{3})(\\d{5})", "$1 $2", ["59|8"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[37][01]|4[0139]|51|6"], "0$1"], ["(\\d)(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[1-57]"], "(0$1)"]], "0", 0, 0, 0, 0, 0, 0, "00"], SJ: ["47", "00", "0\\d{4}|(?:[489]\\d|[57]9)\\d{6}", [5, 8], 0, 0, 0, 0, 0, 0, "79"], SK: ["421", "00", "[2-689]\\d{8}|[2-59]\\d{6}|[2-5]\\d{5}", [6, 7, 9], [["(\\d)(\\d{2})(\\d{3,4})", "$1 $2 $3", ["21"], "0$1"], ["(\\d{2})(\\d{2})(\\d{2,3})", "$1 $2 $3", ["[3-5][1-8]1", "[3-5][1-8]1[67]"], "0$1"], ["(\\d)(\\d{3})(\\d{3})(\\d{2})", "$1/$2 $3 $4", ["2"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[689]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1/$2 $3 $4", ["[3-5]"], "0$1"]], "0"], SL: ["232", "00", "(?:[237-9]\\d|66)\\d{6}", [8], [["(\\d{2})(\\d{6})", "$1 $2", ["[236-9]"], "(0$1)"]], "0"], SM: ["378", "00", "(?:0549|[5-7]\\d)\\d{6}", [8, 10], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[5-7]"]], ["(\\d{4})(\\d{6})", "$1 $2", ["0"]]], 0, 0, "([89]\\d{5})$", "0549$1"], SN: ["221", "00", "(?:[378]\\d|93)\\d{7}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"]], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[379]"]]]], SO: ["252", "00", "[346-9]\\d{8}|[12679]\\d{7}|[1-5]\\d{6}|[1348]\\d{5}", [6, 7, 8, 9], [["(\\d{2})(\\d{4})", "$1 $2", ["8[125]"]], ["(\\d{6})", "$1", ["[134]"]], ["(\\d)(\\d{6})", "$1 $2", ["[15]|2[0-79]|3[0-46-8]|4[0-7]"]], ["(\\d)(\\d{7})", "$1 $2", ["24|[67]"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[3478]|64|90"]], ["(\\d{2})(\\d{5,7})", "$1 $2", ["1|28|6(?:0[5-7]|[1-35-9])|9[2-9]"]]], "0"], SR: ["597", "00", "(?:[2-5]|68|[78]\\d)\\d{5}", [6, 7], [["(\\d{2})(\\d{2})(\\d{2})", "$1-$2-$3", ["56"]], ["(\\d{3})(\\d{3})", "$1-$2", ["[2-5]"]], ["(\\d{3})(\\d{4})", "$1-$2", ["[6-8]"]]]], SS: ["211", "00", "[19]\\d{8}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[19]"], "0$1"]], "0"], ST: ["239", "00", "(?:22|9\\d)\\d{5}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[29]"]]]], SV: ["503", "00", "[267]\\d{7}|[89]00\\d{4}(?:\\d{4})?", [7, 8, 11], [["(\\d{3})(\\d{4})", "$1 $2", ["[89]"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[267]"]], ["(\\d{3})(\\d{4})(\\d{4})", "$1 $2 $3", ["[89]"]]]], SX: ["1", "011", "7215\\d{6}|(?:[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "1|(5\\d{6})$", "721$1", 0, "721"], SY: ["963", "00", "[1-39]\\d{8}|[1-5]\\d{7}", [8, 9], [["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[1-5]"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["9"], "0$1", 1]], "0"], SZ: ["268", "00", "0800\\d{4}|(?:[237]\\d|900)\\d{6}", [8, 9], [["(\\d{4})(\\d{4})", "$1 $2", ["[0237]"]], ["(\\d{5})(\\d{4})", "$1 $2", ["9"]]]], TA: ["290", "00", "8\\d{3}", [4], 0, 0, 0, 0, 0, 0, "8"], TC: ["1", "011", "(?:[58]\\d\\d|649|900)\\d{7}", [10], 0, "1", 0, "1|([2-479]\\d{6})$", "649$1", 0, "649"], TD: ["235", "00|16", "(?:22|[69]\\d|77)\\d{6}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2679]"]]], 0, 0, 0, 0, 0, 0, 0, "00"], TG: ["228", "00", "[279]\\d{7}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[279]"]]]], TH: ["66", "00[1-9]", "(?:001800|[2-57]|[689]\\d)\\d{7}|1\\d{7,9}", [8, 9, 10, 13], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["2"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[13-9]"], "0$1"], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["1"]]], "0"], TJ: ["992", "810", "(?:00|[1-57-9]\\d)\\d{7}", [9], [["(\\d{6})(\\d)(\\d{2})", "$1 $2 $3", ["331", "3317"]], ["(\\d{3})(\\d{2})(\\d{4})", "$1 $2 $3", ["[34]7|91[78]"]], ["(\\d{4})(\\d)(\\d{4})", "$1 $2 $3", ["3[1-5]"]], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[0-57-9]"]]], 0, 0, 0, 0, 0, 0, 0, "8~10"], TK: ["690", "00", "[2-47]\\d{3,6}", [4, 5, 6, 7]], TL: ["670", "00", "7\\d{7}|(?:[2-47]\\d|[89]0)\\d{5}", [7, 8], [["(\\d{3})(\\d{4})", "$1 $2", ["[2-489]|70"]], ["(\\d{4})(\\d{4})", "$1 $2", ["7"]]]], TM: ["993", "810", "[1-6]\\d{7}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2-$3-$4", ["12"], "(8 $1)"], ["(\\d{3})(\\d)(\\d{2})(\\d{2})", "$1 $2-$3-$4", ["[1-5]"], "(8 $1)"], ["(\\d{2})(\\d{6})", "$1 $2", ["6"], "8 $1"]], "8", 0, 0, 0, 0, 0, 0, "8~10"], TN: ["216", "00", "[2-57-9]\\d{7}", [8], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[2-57-9]"]]]], TO: ["676", "00", "(?:0800|(?:[5-8]\\d\\d|999)\\d)\\d{3}|[2-8]\\d{4}", [5, 7], [["(\\d{2})(\\d{3})", "$1-$2", ["[2-4]|50|6[09]|7[0-24-69]|8[05]"]], ["(\\d{4})(\\d{3})", "$1 $2", ["0"]], ["(\\d{3})(\\d{4})", "$1 $2", ["[5-9]"]]]], TR: ["90", "00", "4\\d{6}|8\\d{11,12}|(?:[2-58]\\d\\d|900)\\d{7}", [7, 10, 12, 13], [["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["512|8[01589]|90"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["5(?:[0-59]|61)", "5(?:[0-59]|616)", "5(?:[0-59]|6161)"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[24][1-8]|3[1-9]"], "(0$1)", 1], ["(\\d{3})(\\d{3})(\\d{6,7})", "$1 $2 $3", ["80"], "0$1", 1]], "0"], TT: ["1", "011", "(?:[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "1|([2-46-8]\\d{6})$", "868$1", 0, "868"], TV: ["688", "00", "(?:2|7\\d\\d|90)\\d{4}", [5, 6, 7], [["(\\d{2})(\\d{3})", "$1 $2", ["2"]], ["(\\d{2})(\\d{4})", "$1 $2", ["90"]], ["(\\d{2})(\\d{5})", "$1 $2", ["7"]]]], TW: ["886", "0(?:0[25-79]|19)", "[2-689]\\d{8}|7\\d{9,10}|[2-8]\\d{7}|2\\d{6}", [7, 8, 9, 10, 11], [["(\\d{2})(\\d)(\\d{4})", "$1 $2 $3", ["202"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[258]0"], "0$1"], ["(\\d)(\\d{3,4})(\\d{4})", "$1 $2 $3", ["[23568]|4(?:0[02-48]|[1-47-9])|7[1-9]", "[23568]|4(?:0[2-48]|[1-47-9])|(?:400|7)[1-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[49]"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4,5})", "$1 $2 $3", ["7"], "0$1"]], "0", 0, 0, 0, 0, 0, 0, 0, "#"], TZ: ["255", "00[056]", "(?:[25-8]\\d|41|90)\\d{7}", [9], [["(\\d{3})(\\d{2})(\\d{4})", "$1 $2 $3", ["[89]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[24]"], "0$1"], ["(\\d{2})(\\d{7})", "$1 $2", ["5"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[67]"], "0$1"]], "0"], UA: ["380", "00", "[89]\\d{9}|[3-9]\\d{8}", [9, 10], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["6[12][29]|(?:3[1-8]|4[136-8]|5[12457]|6[49])2|(?:56|65)[24]", "6[12][29]|(?:35|4[1378]|5[12457]|6[49])2|(?:56|65)[24]|(?:3[1-46-8]|46)2[013-9]"], "0$1"], ["(\\d{4})(\\d{5})", "$1 $2", ["3[1-8]|4(?:[1367]|[45][6-9]|8[4-6])|5(?:[1-5]|6[0135689]|7[4-6])|6(?:[12][3-7]|[459])", "3[1-8]|4(?:[1367]|[45][6-9]|8[4-6])|5(?:[1-5]|6(?:[015689]|3[02389])|7[4-6])|6(?:[12][3-7]|[459])"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[3-7]|89|9[1-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[89]"], "0$1"]], "0", 0, 0, 0, 0, 0, 0, "0~0"], UG: ["256", "00[057]", "800\\d{6}|(?:[29]0|[347]\\d)\\d{7}", [9], [["(\\d{4})(\\d{5})", "$1 $2", ["202", "2024"], "0$1"], ["(\\d{3})(\\d{6})", "$1 $2", ["[27-9]|4(?:6[45]|[7-9])"], "0$1"], ["(\\d{2})(\\d{7})", "$1 $2", ["[34]"], "0$1"]], "0"], US: ["1", "011", "[2-9]\\d{9}|3\\d{6}", [10], [["(\\d{3})(\\d{4})", "$1-$2", ["310"], 0, 1], ["(\\d{3})(\\d{3})(\\d{4})", "($1) $2-$3", ["[2-9]"], 0, 1, "$1-$2-$3"]], "1", 0, 0, 0, 0, 0, [["505(?:[2-57-9]\\d\\d|6(?:[0-35-9]\\d|44))\\d{4}|(?:2(?:0[1-35-9]|1[02-9]|2[03-589]|3[149]|4[08]|5[1-46]|6[0279]|7[0269]|8[13])|3(?:0[1-57-9]|1[02-9]|2[01356]|3[0-24679]|4[167]|5[12]|6[014]|8[056])|4(?:0[124-9]|1[02-579]|2[3-5]|3[0245]|4[023578]|58|6[349]|7[0589]|8[04])|5(?:0[1-47-9]|1[0235-8]|20|3[0149]|4[01]|5[19]|6[1-47]|7[0-5]|8[0256])|6(?:0[1-35-9]|1[024-9]|2[03689]|[34][016]|5[01679]|6[0-279]|78|8[0-29])|7(?:0[1-46-8]|1[2-9]|2[04-7]|3[1247]|4[037]|5[47]|6[02359]|7[0-59]|8[156])|8(?:0[1-68]|1[02-8]|2[068]|3[0-289]|4[03578]|5[046-9]|6[02-5]|7[028])|9(?:0[1346-9]|1[02-9]|2[0589]|3[0146-8]|4[01357-9]|5[12469]|7[0-389]|8[04-69]))[2-9]\\d{6}"], [""], ["8(?:00|33|44|55|66|77|88)[2-9]\\d{6}"], ["900[2-9]\\d{6}"], ["52(?:3(?:[2-46-9][02-9]\\d|5(?:[02-46-9]\\d|5[0-46-9]))|4(?:[2-478][02-9]\\d|5(?:[034]\\d|2[024-9]|5[0-46-9])|6(?:0[1-9]|[2-9]\\d)|9(?:[05-9]\\d|2[0-5]|49)))\\d{4}|52[34][2-9]1[02-9]\\d{4}|5(?:00|2[125-7]|33|44|66|77|88)[2-9]\\d{6}"]]], UY: ["598", "0(?:0|1[3-9]\\d)", "4\\d{9}|[1249]\\d{7}|(?:[49]\\d|80)\\d{5}", [7, 8, 10], [["(\\d{3})(\\d{4})", "$1 $2", ["405|8|90"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["9"], "0$1"], ["(\\d{4})(\\d{4})", "$1 $2", ["[124]"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["4"], "0$1"]], "0", 0, 0, 0, 0, 0, 0, "00", " int. "], UZ: ["998", "810", "(?:33|55|[679]\\d|88)\\d{7}", [9], [["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[35-9]"], "8 $1"]], "8", 0, 0, 0, 0, 0, 0, "8~10"], VA: ["39", "00", "0\\d{5,10}|3[0-8]\\d{7,10}|55\\d{8}|8\\d{5}(?:\\d{2,4})?|(?:1\\d|39)\\d{7,8}", [6, 7, 8, 9, 10, 11], 0, 0, 0, 0, 0, 0, "06698"], VC: ["1", "011", "(?:[58]\\d\\d|784|900)\\d{7}", [10], 0, "1", 0, "1|([2-7]\\d{6})$", "784$1", 0, "784"], VE: ["58", "00", "[68]00\\d{7}|(?:[24]\\d|[59]0)\\d{8}", [10], [["(\\d{3})(\\d{7})", "$1-$2", ["[24-689]"], "0$1"]], "0"], VG: ["1", "011", "(?:284|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "1|([2-578]\\d{6})$", "284$1", 0, "284"], VI: ["1", "011", "[58]\\d{9}|(?:34|90)0\\d{7}", [10], 0, "1", 0, "1|([2-9]\\d{6})$", "340$1", 0, "340"], VN: ["84", "00", "[12]\\d{9}|[135-9]\\d{8}|[16]\\d{7}|[16-8]\\d{6}", [7, 8, 9, 10], [["(\\d{2})(\\d{5})", "$1 $2", ["80"], "0$1", 1], ["(\\d{4})(\\d{4,6})", "$1 $2", ["1"], 0, 1], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[69]"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[3578]"], "0$1", 1], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["2[48]"], "0$1", 1], ["(\\d{3})(\\d{4})(\\d{3})", "$1 $2 $3", ["2"], "0$1", 1]], "0"], VU: ["678", "00", "[57-9]\\d{6}|(?:[238]\\d|48)\\d{3}", [5, 7], [["(\\d{3})(\\d{4})", "$1 $2", ["[57-9]"]]]], WF: ["681", "00", "(?:40|72)\\d{4}|8\\d{5}(?:\\d{3})?", [6, 9], [["(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3", ["[478]"]], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"]]]], WS: ["685", "0", "(?:[2-6]|8\\d{5})\\d{4}|[78]\\d{6}|[68]\\d{5}", [5, 6, 7, 10], [["(\\d{5})", "$1", ["[2-5]|6[1-9]"]], ["(\\d{3})(\\d{3,7})", "$1 $2", ["[68]"]], ["(\\d{2})(\\d{5})", "$1 $2", ["7"]]]], XK: ["383", "00", "[23]\\d{7,8}|(?:4\\d\\d|[89]00)\\d{5}", [8, 9], [["(\\d{3})(\\d{5})", "$1 $2", ["[89]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[2-4]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[23]"], "0$1"]], "0"], YE: ["967", "00", "(?:1|7\\d)\\d{7}|[1-7]\\d{6}", [7, 8, 9], [["(\\d)(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[1-6]|7[24-68]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["7"], "0$1"]], "0"], YT: ["262", "00", "80\\d{7}|(?:26|63)9\\d{6}", [9], 0, "0", 0, 0, 0, 0, "269|63"], ZA: ["27", "00", "[1-79]\\d{8}|8\\d{4,9}", [5, 6, 7, 8, 9, 10], [["(\\d{2})(\\d{3,4})", "$1 $2", ["8[1-4]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2,3})", "$1 $2 $3", ["8[1-4]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["860"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[1-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["8"], "0$1"]], "0"], ZM: ["260", "00", "800\\d{6}|(?:21|63|[79]\\d)\\d{7}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[28]"], "0$1"], ["(\\d{2})(\\d{7})", "$1 $2", ["[79]"], "0$1"]], "0"], ZW: ["263", "00", "2(?:[0-57-9]\\d{6,8}|6[0-24-9]\\d{6,7})|[38]\\d{9}|[35-8]\\d{8}|[3-6]\\d{7}|[1-689]\\d{6}|[1-3569]\\d{5}|[1356]\\d{4}", [5, 6, 7, 8, 9, 10], [["(\\d{3})(\\d{3,5})", "$1 $2", ["2(?:0[45]|2[278]|[49]8)|3(?:[09]8|17)|6(?:[29]8|37|75)|[23][78]|(?:33|5[15]|6[68])[78]"], "0$1"], ["(\\d)(\\d{3})(\\d{2,4})", "$1 $2 $3", ["[49]"], "0$1"], ["(\\d{3})(\\d{4})", "$1 $2", ["80"], "0$1"], ["(\\d{2})(\\d{7})", "$1 $2", ["24|8[13-59]|(?:2[05-79]|39|5[45]|6[15-8])2", "2(?:02[014]|4|[56]20|[79]2)|392|5(?:42|525)|6(?:[16-8]21|52[013])|8[13-59]"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["7"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["2(?:1[39]|2[0157]|[378]|[56][14])|3(?:12|29)", "2(?:1[39]|2[0157]|[378]|[56][14])|3(?:123|29)"], "0$1"], ["(\\d{4})(\\d{6})", "$1 $2", ["8"], "0$1"], ["(\\d{2})(\\d{3,5})", "$1 $2", ["1|2(?:0[0-36-9]|12|29|[56])|3(?:1[0-689]|[24-6])|5(?:[0236-9]|1[2-4])|6(?:[013-59]|7[0-46-9])|(?:33|55|6[68])[0-69]|(?:29|3[09]|62)[0-79]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["29[013-9]|39|54"], "0$1"], ["(\\d{4})(\\d{3,5})", "$1 $2", ["(?:25|54)8", "258|5483"], "0$1"]], "0"] }, nonGeographic: { 800: ["800", 0, "(?:00|[1-9]\\d)\\d{6}", [8], [["(\\d{4})(\\d{4})", "$1 $2", ["\\d"]]], 0, 0, 0, 0, 0, 0, [0, 0, ["(?:00|[1-9]\\d)\\d{6}"]]], 808: ["808", 0, "[1-9]\\d{7}", [8], [["(\\d{4})(\\d{4})", "$1 $2", ["[1-9]"]]], 0, 0, 0, 0, 0, 0, [0, 0, 0, 0, 0, 0, 0, 0, 0, ["[1-9]\\d{7}"]]], 870: ["870", 0, "7\\d{11}|[35-7]\\d{8}", [9, 12], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[35-7]"]]], 0, 0, 0, 0, 0, 0, [0, ["(?:[356]|774[45])\\d{8}|7[6-8]\\d{7}"]]], 878: ["878", 0, "10\\d{10}", [12], [["(\\d{2})(\\d{5})(\\d{5})", "$1 $2 $3", ["1"]]], 0, 0, 0, 0, 0, 0, [0, 0, 0, 0, 0, 0, 0, 0, ["10\\d{10}"]]], 881: ["881", 0, "[0-36-9]\\d{8}", [9], [["(\\d)(\\d{3})(\\d{5})", "$1 $2 $3", ["[0-36-9]"]]], 0, 0, 0, 0, 0, 0, [0, ["[0-36-9]\\d{8}"]]], 882: ["882", 0, "[13]\\d{6}(?:\\d{2,5})?|285\\d{9}|(?:[19]\\d|49)\\d{6}", [7, 8, 9, 10, 11, 12], [["(\\d{2})(\\d{5})", "$1 $2", ["16|342"]], ["(\\d{2})(\\d{6})", "$1 $2", ["4"]], ["(\\d{2})(\\d{2})(\\d{4})", "$1 $2 $3", ["[19]"]], ["(\\d{2})(\\d{4})(\\d{3})", "$1 $2 $3", ["3[23]"]], ["(\\d{2})(\\d{3,4})(\\d{4})", "$1 $2 $3", ["1"]], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["34[57]"]], ["(\\d{3})(\\d{4})(\\d{4})", "$1 $2 $3", ["34"]], ["(\\d{2})(\\d{4,5})(\\d{5})", "$1 $2 $3", ["[1-3]"]]], 0, 0, 0, 0, 0, 0, [0, ["342\\d{4}|(?:337|49)\\d{6}|3(?:2|47|7\\d{3})\\d{7}", [7, 8, 9, 10, 12]], 0, 0, 0, 0, 0, 0, ["1(?:3(?:0[0347]|[13][0139]|2[035]|4[013568]|6[0459]|7[06]|8[15-8]|9[0689])\\d{4}|6\\d{5,10})|(?:(?:285\\d\\d|3(?:45|[69]\\d{3}))\\d|9[89])\\d{6}"]]], 883: ["883", 0, "(?:210|370\\d\\d)\\d{7}|51\\d{7}(?:\\d{3})?", [9, 10, 12], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["510"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["2"]], ["(\\d{4})(\\d{4})(\\d{4})", "$1 $2 $3", ["51[13]"]], ["(\\d{3})(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["[35]"]]], 0, 0, 0, 0, 0, 0, [0, 0, 0, 0, 0, 0, 0, 0, ["(?:210|(?:370[1-9]|51[013]0)\\d)\\d{7}|5100\\d{5}"]]], 888: ["888", 0, "\\d{11}", [11], [["(\\d{3})(\\d{3})(\\d{5})", "$1 $2 $3"]], 0, 0, 0, 0, 0, 0, [0, 0, 0, 0, 0, 0, ["\\d{11}"]]], 979: ["979", 0, "[1359]\\d{8}", [9], [["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["[1359]"]]], 0, 0, 0, 0, 0, 0, [0, 0, 0, ["[1359]\\d{8}"]]] } };
    function dH(d10, e5) {
      var t2 = Array.prototype.slice.call(e5);
      return t2.push(dB), d10.apply(this, t2);
    }
    function dG(d10) {
      return (dG = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(d11) {
        return typeof d11;
      } : function(d11) {
        return d11 && "function" == typeof Symbol && d11.constructor === Symbol && d11 !== Symbol.prototype ? "symbol" : typeof d11;
      })(d10);
    }
    function dU(d10, e5) {
      var t2 = Object.keys(d10);
      if (Object.getOwnPropertySymbols) {
        var n2 = Object.getOwnPropertySymbols(d10);
        e5 && (n2 = n2.filter(function(e7) {
          return Object.getOwnPropertyDescriptor(d10, e7).enumerable;
        })), t2.push.apply(t2, n2);
      }
      return t2;
    }
    function dV(d10, e5) {
      (null == e5 || e5 > d10.length) && (e5 = d10.length);
      for (var t2 = 0, n2 = Array(e5); t2 < e5; t2++) n2[t2] = d10[t2];
      return n2;
    }
    function dK(d10) {
      var e5, t2, n2, r2, $2 = (function(d11) {
        if (Array.isArray(d11)) return d11;
      })(e5 = Array.prototype.slice.call(d10)) || (function(d11, e7) {
        var t3, n3, r3 = null == d11 ? null : "undefined" != typeof Symbol && d11[Symbol.iterator] || d11["@@iterator"];
        if (null != r3) {
          var $3 = [], a3 = true, i3 = false;
          try {
            for (r3 = r3.call(d11); !(a3 = (t3 = r3.next()).done) && ($3.push(t3.value), $3.length !== e7); a3 = true) ;
          } catch (d12) {
            i3 = true, n3 = d12;
          } finally {
            try {
              a3 || null == r3.return || r3.return();
            } finally {
              if (i3) throw n3;
            }
          }
          return $3;
        }
      })(e5, 4) || (function(d11, e7) {
        if (d11) {
          if ("string" == typeof d11) return dV(d11, 4);
          var t3 = Object.prototype.toString.call(d11).slice(8, -1);
          if ("Object" === t3 && d11.constructor && (t3 = d11.constructor.name), "Map" === t3 || "Set" === t3) return Array.from(d11);
          if ("Arguments" === t3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t3)) return dV(d11, e7);
        }
      })(e5, 4) || (function() {
        throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      })(), a2 = $2[0], i2 = $2[1], o2 = $2[2], u2 = $2[3];
      if ("string" == typeof a2) t2 = a2;
      else throw TypeError("A text for parsing must be a string.");
      if (i2 && "string" != typeof i2) if (dW(i2)) o2 ? (n2 = i2, r2 = o2) : r2 = i2;
      else throw Error("Invalid second argument: ".concat(i2));
      else u2 ? (n2 = o2, r2 = u2) : (n2 = void 0, r2 = o2), i2 && (n2 = (function(d11) {
        for (var e7 = 1; e7 < arguments.length; e7++) {
          var t3 = null != arguments[e7] ? arguments[e7] : {};
          e7 % 2 ? dU(Object(t3), true).forEach(function(e10) {
            var n3, r3, $3;
            n3 = d11, r3 = e10, $3 = t3[e10], r3 in n3 ? Object.defineProperty(n3, r3, { value: $3, enumerable: true, configurable: true, writable: true }) : n3[r3] = $3;
          }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(d11, Object.getOwnPropertyDescriptors(t3)) : dU(Object(t3)).forEach(function(e10) {
            Object.defineProperty(d11, e10, Object.getOwnPropertyDescriptor(t3, e10));
          });
        }
        return d11;
      })({ defaultCountry: i2 }, n2));
      return { text: t2, options: n2, metadata: r2 };
    }
    var dW = function(d10) {
      return "object" === dG(d10);
    }, dZ = "0-9\uFF10-\uFF19\u0660-\u0669\u06F0-\u06F9", dY = "".concat("-\u2010-\u2015\u2212\u30FC\uFF0D").concat("\uFF0F/").concat("\uFF0E.").concat(" \xA0\xAD\u200B\u2060\u3000").concat("()\uFF08\uFF09\uFF3B\uFF3D\\[\\]").concat("~\u2053\u223C\uFF5E"), dz = "+\uFF0B";
    function dJ(d10) {
      return (dJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(d11) {
        return typeof d11;
      } : function(d11) {
        return d11 && "function" == typeof Symbol && d11.constructor === Symbol && d11 !== Symbol.prototype ? "symbol" : typeof d11;
      })(d10);
    }
    function dX(d10) {
      if (void 0 === d10) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
      return d10;
    }
    function dQ(d10) {
      var e5 = "function" == typeof Map ? new (window[window.TiktokAnalyticsObject || "ttq"]?._ttq_map || Map)() : void 0;
      return (dQ = function(d11) {
        var t2;
        if (null === d11 || (t2 = d11, -1 === Function.toString.call(t2).indexOf("[native code]"))) return d11;
        if ("function" != typeof d11) throw TypeError("Super expression must either be null or a function");
        if (void 0 !== e5) {
          if (e5.has(d11)) return e5.get(d11);
          e5.set(d11, n2);
        }
        function n2() {
          return dq(d11, arguments, d22(this).constructor);
        }
        return n2.prototype = Object.create(d11.prototype, { constructor: { value: n2, enumerable: false, writable: true, configurable: true } }), d1(n2, d11);
      })(d10);
    }
    function dq(d10, e5, t2) {
      return (dq = d0() ? Reflect.construct : function(d11, e7, t3) {
        var n2 = [null];
        n2.push.apply(n2, e7);
        var r2 = new (Function.bind.apply(d11, n2))();
        return t3 && d1(r2, t3.prototype), r2;
      }).apply(null, arguments);
    }
    function d0() {
      if ("undefined" == typeof Reflect || !Reflect.construct || Reflect.construct.sham) return false;
      if ("function" == typeof Proxy) return true;
      try {
        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
        })), true;
      } catch (d10) {
        return false;
      }
    }
    function d1(d10, e5) {
      return (d1 = Object.setPrototypeOf || function(d11, e7) {
        return d11.__proto__ = e7, d11;
      })(d10, e5);
    }
    function d22(d10) {
      return (d22 = Object.setPrototypeOf ? Object.getPrototypeOf : function(d11) {
        return d11.__proto__ || Object.getPrototypeOf(d11);
      })(d10);
    }
    var d3 = (function(d10) {
      if ("function" != typeof d10 && null !== d10) throw TypeError("Super expression must either be null or a function");
      n2.prototype = Object.create(d10 && d10.prototype, { constructor: { value: n2, writable: true, configurable: true } }), Object.defineProperty(n2, "prototype", { writable: false }), d10 && d1(n2, d10);
      var e5, t2 = (e5 = d0(), function() {
        var d11, t3 = d22(n2);
        return d11 = e5 ? Reflect.construct(t3, arguments, d22(this).constructor) : t3.apply(this, arguments), (function(d12, e7) {
          if (e7 && ("object" === dJ(e7) || "function" == typeof e7)) return e7;
          if (void 0 !== e7) throw TypeError("Derived constructors may only return object or undefined");
          return dX(d12);
        })(this, d11);
      });
      function n2(d11) {
        var e7;
        if (!(this instanceof n2)) throw TypeError("Cannot call a class as a function");
        return Object.setPrototypeOf(dX(e7 = t2.call(this, d11)), n2.prototype), e7.name = e7.constructor.name, e7;
      }
      return Object.defineProperty(n2, "prototype", { writable: false }), n2;
    })(dQ(Error));
    function d4(d10, e5) {
      d10 = d10.split("-"), e5 = e5.split("-");
      for (var t2 = d10[0].split("."), n2 = e5[0].split("."), r2 = 0; r2 < 3; r2++) {
        var $2 = Number(t2[r2]), a2 = Number(n2[r2]);
        if ($2 > a2) return 1;
        if (a2 > $2) return -1;
        if (!isNaN($2) && isNaN(a2)) return 1;
        if (isNaN($2) && !isNaN(a2)) return -1;
      }
      return d10[1] && e5[1] ? d10[1] > e5[1] ? 1 : d10[1] < e5[1] ? -1 : 0 : !d10[1] && e5[1] ? 1 : d10[1] && !e5[1] ? -1 : 0;
    }
    function d9(d10) {
      return (d9 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(d11) {
        return typeof d11;
      } : function(d11) {
        return d11 && "function" == typeof Symbol && d11.constructor === Symbol && d11 !== Symbol.prototype ? "symbol" : typeof d11;
      })(d10);
    }
    function d8(d10, e5) {
      if (!(d10 instanceof e5)) throw TypeError("Cannot call a class as a function");
    }
    function d6(d10, e5) {
      for (var t2 = 0; t2 < e5.length; t2++) {
        var n2 = e5[t2];
        n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(d10, n2.key, n2);
      }
    }
    function d5(d10, e5, t2) {
      return e5 && d6(d10.prototype, e5), t2 && d6(d10, t2), Object.defineProperty(d10, "prototype", { writable: false }), d10;
    }
    var d7 = " ext. ", ed = /^\d+$/, ee = (function() {
      function d10(e5) {
        d8(this, d10), (function(d11) {
          if (!d11) throw Error("[libphonenumber-js] `metadata` argument not passed. Check your arguments.");
          if (!ei(d11) || !ei(d11.countries)) throw Error("[libphonenumber-js] `metadata` argument was passed but it's not a valid metadata. Must be an object having `.countries` child object property. Got ".concat(ei(d11) ? "an object of shape: { " + Object.keys(d11).join(", ") + " }" : "a " + eo(d11) + ": " + d11, "."));
        })(e5), this.metadata = e5, el.call(this, e5);
      }
      return d5(d10, [{ key: "getCountries", value: function() {
        return Object.keys(this.metadata.countries).filter(function(d11) {
          return "001" !== d11;
        });
      } }, { key: "getCountryMetadata", value: function(d11) {
        return this.metadata.countries[d11];
      } }, { key: "nonGeographic", value: function() {
        if (!this.v1 && !this.v2 && !this.v3) return this.metadata.nonGeographic || this.metadata.nonGeographical;
      } }, { key: "hasCountry", value: function(d11) {
        return void 0 !== this.getCountryMetadata(d11);
      } }, { key: "hasCallingCode", value: function(d11) {
        if (this.getCountryCodesForCallingCode(d11)) return true;
        if (this.nonGeographic()) {
          if (this.nonGeographic()[d11]) return true;
        } else {
          var e5 = this.countryCallingCodes()[d11];
          if (e5 && 1 === e5.length && "001" === e5[0]) return true;
        }
      } }, { key: "isNonGeographicCallingCode", value: function(d11) {
        return this.nonGeographic() ? !!this.nonGeographic()[d11] : !this.getCountryCodesForCallingCode(d11);
      } }, { key: "country", value: function(d11) {
        return this.selectNumberingPlan(d11);
      } }, { key: "selectNumberingPlan", value: function(d11, e5) {
        if (d11 && ed.test(d11) && (e5 = d11, d11 = null), d11 && "001" !== d11) {
          if (!this.hasCountry(d11)) throw Error("Unknown country: ".concat(d11));
          this.numberingPlan = new et(this.getCountryMetadata(d11), this);
        } else if (e5) {
          if (!this.hasCallingCode(e5)) throw Error("Unknown calling code: ".concat(e5));
          this.numberingPlan = new et(this.getNumberingPlanMetadata(e5), this);
        } else this.numberingPlan = void 0;
        return this;
      } }, { key: "getCountryCodesForCallingCode", value: function(d11) {
        var e5 = this.countryCallingCodes()[d11];
        if (e5) {
          if (1 === e5.length && 3 === e5[0].length) return;
          return e5;
        }
      } }, { key: "getCountryCodeForCallingCode", value: function(d11) {
        var e5 = this.getCountryCodesForCallingCode(d11);
        if (e5) return e5[0];
      } }, { key: "getNumberingPlanMetadata", value: function(d11) {
        var e5 = this.getCountryCodeForCallingCode(d11);
        if (e5) return this.getCountryMetadata(e5);
        if (this.nonGeographic()) {
          var t2 = this.nonGeographic()[d11];
          if (t2) return t2;
        } else {
          var n2 = this.countryCallingCodes()[d11];
          if (n2 && 1 === n2.length && "001" === n2[0]) return this.metadata.countries["001"];
        }
      } }, { key: "countryCallingCode", value: function() {
        return this.numberingPlan.callingCode();
      } }, { key: "IDDPrefix", value: function() {
        return this.numberingPlan.IDDPrefix();
      } }, { key: "defaultIDDPrefix", value: function() {
        return this.numberingPlan.defaultIDDPrefix();
      } }, { key: "nationalNumberPattern", value: function() {
        return this.numberingPlan.nationalNumberPattern();
      } }, { key: "possibleLengths", value: function() {
        return this.numberingPlan.possibleLengths();
      } }, { key: "formats", value: function() {
        return this.numberingPlan.formats();
      } }, { key: "nationalPrefixForParsing", value: function() {
        return this.numberingPlan.nationalPrefixForParsing();
      } }, { key: "nationalPrefixTransformRule", value: function() {
        return this.numberingPlan.nationalPrefixTransformRule();
      } }, { key: "leadingDigits", value: function() {
        return this.numberingPlan.leadingDigits();
      } }, { key: "hasTypes", value: function() {
        return this.numberingPlan.hasTypes();
      } }, { key: "type", value: function(d11) {
        return this.numberingPlan.type(d11);
      } }, { key: "ext", value: function() {
        return this.numberingPlan.ext();
      } }, { key: "countryCallingCodes", value: function() {
        return this.v1 ? this.metadata.country_phone_code_to_countries : this.metadata.country_calling_codes;
      } }, { key: "chooseCountryByCountryCallingCode", value: function(d11) {
        return this.selectNumberingPlan(d11);
      } }, { key: "hasSelectedNumberingPlan", value: function() {
        return void 0 !== this.numberingPlan;
      } }]), d10;
    })(), et = (function() {
      function d10(e5, t2) {
        d8(this, d10), this.globalMetadataObject = t2, this.metadata = e5, el.call(this, t2.metadata);
      }
      return d5(d10, [{ key: "callingCode", value: function() {
        return this.metadata[0];
      } }, { key: "getDefaultCountryMetadataForRegion", value: function() {
        return this.globalMetadataObject.getNumberingPlanMetadata(this.callingCode());
      } }, { key: "IDDPrefix", value: function() {
        if (!this.v1 && !this.v2) return this.metadata[1];
      } }, { key: "defaultIDDPrefix", value: function() {
        if (!this.v1 && !this.v2) return this.metadata[12];
      } }, { key: "nationalNumberPattern", value: function() {
        return this.v1 || this.v2 ? this.metadata[1] : this.metadata[2];
      } }, { key: "possibleLengths", value: function() {
        if (!this.v1) return this.metadata[this.v2 ? 2 : 3];
      } }, { key: "_getFormats", value: function(d11) {
        return d11[this.v1 ? 2 : this.v2 ? 3 : 4];
      } }, { key: "formats", value: function() {
        var d11 = this;
        return (this._getFormats(this.metadata) || this._getFormats(this.getDefaultCountryMetadataForRegion()) || []).map(function(e5) {
          return new en(e5, d11);
        });
      } }, { key: "nationalPrefix", value: function() {
        return this.metadata[this.v1 ? 3 : this.v2 ? 4 : 5];
      } }, { key: "_getNationalPrefixFormattingRule", value: function(d11) {
        return d11[this.v1 ? 4 : this.v2 ? 5 : 6];
      } }, { key: "nationalPrefixFormattingRule", value: function() {
        return this._getNationalPrefixFormattingRule(this.metadata) || this._getNationalPrefixFormattingRule(this.getDefaultCountryMetadataForRegion());
      } }, { key: "_nationalPrefixForParsing", value: function() {
        return this.metadata[this.v1 ? 5 : this.v2 ? 6 : 7];
      } }, { key: "nationalPrefixForParsing", value: function() {
        return this._nationalPrefixForParsing() || this.nationalPrefix();
      } }, { key: "nationalPrefixTransformRule", value: function() {
        return this.metadata[this.v1 ? 6 : this.v2 ? 7 : 8];
      } }, { key: "_getNationalPrefixIsOptionalWhenFormatting", value: function() {
        return !!this.metadata[this.v1 ? 7 : this.v2 ? 8 : 9];
      } }, { key: "nationalPrefixIsOptionalWhenFormattingInNationalFormat", value: function() {
        return this._getNationalPrefixIsOptionalWhenFormatting(this.metadata) || this._getNationalPrefixIsOptionalWhenFormatting(this.getDefaultCountryMetadataForRegion());
      } }, { key: "leadingDigits", value: function() {
        return this.metadata[this.v1 ? 8 : this.v2 ? 9 : 10];
      } }, { key: "types", value: function() {
        return this.metadata[this.v1 ? 9 : this.v2 ? 10 : 11];
      } }, { key: "hasTypes", value: function() {
        return (!this.types() || 0 !== this.types().length) && !!this.types();
      } }, { key: "type", value: function(d11) {
        if (this.hasTypes() && ea(this.types(), d11)) return new e$(ea(this.types(), d11), this);
      } }, { key: "ext", value: function() {
        return this.v1 || this.v2 ? d7 : this.metadata[13] || d7;
      } }]), d10;
    })(), en = (function() {
      function d10(e5, t2) {
        d8(this, d10), this._format = e5, this.metadata = t2;
      }
      return d5(d10, [{ key: "pattern", value: function() {
        return this._format[0];
      } }, { key: "format", value: function() {
        return this._format[1];
      } }, { key: "leadingDigitsPatterns", value: function() {
        return this._format[2] || [];
      } }, { key: "nationalPrefixFormattingRule", value: function() {
        return this._format[3] || this.metadata.nationalPrefixFormattingRule();
      } }, { key: "nationalPrefixIsOptionalWhenFormattingInNationalFormat", value: function() {
        return !!this._format[4] || this.metadata.nationalPrefixIsOptionalWhenFormattingInNationalFormat();
      } }, { key: "nationalPrefixIsMandatoryWhenFormattingInNationalFormat", value: function() {
        return this.usesNationalPrefix() && !this.nationalPrefixIsOptionalWhenFormattingInNationalFormat();
      } }, { key: "usesNationalPrefix", value: function() {
        return !(!this.nationalPrefixFormattingRule() || er.test(this.nationalPrefixFormattingRule()));
      } }, { key: "internationalFormat", value: function() {
        return this._format[5] || this.format();
      } }]), d10;
    })(), er = /^\(?\$1\)?$/, e$ = (function() {
      function d10(e5, t2) {
        d8(this, d10), this.type = e5, this.metadata = t2;
      }
      return d5(d10, [{ key: "pattern", value: function() {
        return this.metadata.v1 ? this.type : this.type[0];
      } }, { key: "possibleLengths", value: function() {
        if (!this.metadata.v1) return this.type[1] || this.metadata.possibleLengths();
      } }]), d10;
    })();
    function ea(d10, e5) {
      switch (e5) {
        case "FIXED_LINE":
          return d10[0];
        case "MOBILE":
          return d10[1];
        case "TOLL_FREE":
          return d10[2];
        case "PREMIUM_RATE":
          return d10[3];
        case "PERSONAL_NUMBER":
          return d10[4];
        case "VOICEMAIL":
          return d10[5];
        case "UAN":
          return d10[6];
        case "PAGER":
          return d10[7];
        case "VOIP":
          return d10[8];
        case "SHARED_COST":
          return d10[9];
      }
    }
    var ei = function(d10) {
      return "object" === d9(d10);
    }, eo = function(d10) {
      return d9(d10);
    };
    function eu(d10, e5) {
      if ((e5 = new ee(e5)).hasCountry(d10)) return e5.country(d10).countryCallingCode();
      throw Error("Unknown country: ".concat(d10));
    }
    function el(d10) {
      var e5 = d10.version;
      "number" == typeof e5 ? (this.v1 = 1 === e5, this.v2 = 2 === e5, this.v3 = 3 === e5, this.v4 = 4 === e5) : e5 ? -1 === d4(e5, "1.2.0") ? this.v2 = true : -1 === d4(e5, "1.7.35") ? this.v3 = true : this.v4 = true : this.v1 = true;
    }
    var es = function(d10) {
      return "([".concat(dZ, "]{1,").concat(d10, "})");
    };
    function ec(d10) {
      var e5 = "[ \xA0\\t,]*", t2 = "[:\\.\uFF0E]?[ \xA0\\t,-]*", n2 = "[ \xA0\\t]*";
      return ";ext=" + es("20") + "|" + (e5 + "(?:e?xt(?:ensi(?:o\u0301?|\xF3))?n?|\uFF45?\uFF58\uFF54\uFF4E?|\u0434\u043E\u0431|anexo)" + t2 + es("20")) + "#?|" + (e5 + "(?:[x\uFF58#\uFF03~\uFF5E]|int|\uFF49\uFF4E\uFF54)" + t2 + es("9")) + "#?|" + ("[- ]+" + es("6")) + "#|" + (n2 + "(?:,{2}|;)" + t2 + es("15")) + "#?|" + (n2 + "(?:,)+" + t2 + es("9")) + "#?";
    }
    var ef = "[" + dz + "]{0,1}(?:[" + dY + "]*[" + dZ + "]){3,}[" + dY + dZ + "]*", eh = RegExp("^[" + dz + "]{0,1}(?:[" + dY + "]*[" + dZ + "]){1,2}$", "i"), em = RegExp("^[" + dZ + "]{2}$|^" + (ef + "(?:" + ec()) + ")?$", "i");
    function ey(d10) {
      return d10.length >= 2 && em.test(d10);
    }
    var ep = RegExp("(?:" + ec() + ")$", "i"), eg = { 0: "0", 1: "1", 2: "2", 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8", 9: "9", "\uFF10": "0", "\uFF11": "1", "\uFF12": "2", "\uFF13": "3", "\uFF14": "4", "\uFF15": "5", "\uFF16": "6", "\uFF17": "7", "\uFF18": "8", "\uFF19": "9", "\u0660": "0", "\u0661": "1", "\u0662": "2", "\u0663": "3", "\u0664": "4", "\u0665": "5", "\u0666": "6", "\u0667": "7", "\u0668": "8", "\u0669": "9", "\u06F0": "0", "\u06F1": "1", "\u06F2": "2", "\u06F3": "3", "\u06F4": "4", "\u06F5": "5", "\u06F6": "6", "\u06F7": "7", "\u06F8": "8", "\u06F9": "9" };
    function eb(d10, e5) {
      (null == e5 || e5 > d10.length) && (e5 = d10.length);
      for (var t2 = 0, n2 = Array(e5); t2 < e5; t2++) n2[t2] = d10[t2];
      return n2;
    }
    function ev(d10) {
      for (var e5, t2 = "", n2 = (function(d11, e7) {
        var t3 = "undefined" != typeof Symbol && d11[Symbol.iterator] || d11["@@iterator"];
        if (t3) return (t3 = t3.call(d11)).next.bind(t3);
        if (Array.isArray(d11) || (t3 = (function(d12, e10) {
          if (d12) {
            if ("string" == typeof d12) return eb(d12, void 0);
            var t4 = Object.prototype.toString.call(d12).slice(8, -1);
            if ("Object" === t4 && d12.constructor && (t4 = d12.constructor.name), "Map" === t4 || "Set" === t4) return Array.from(d12);
            if ("Arguments" === t4 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t4)) return eb(d12, e10);
          }
        })(d11))) {
          t3 && (d11 = t3);
          var n3 = 0;
          return function() {
            return n3 >= d11.length ? { done: true } : { done: false, value: d11[n3++] };
          };
        }
        throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      })(d10.split("")); !(e5 = n2()).done; ) {
        var r2 = e5.value;
        t2 += (function(d11, e7) {
          if ("+" === d11) {
            if (e7) return;
            return "+";
          }
          return eg[d11];
        })(r2, t2) || "";
      }
      return t2;
    }
    function e_(d10, e5) {
      (null == e5 || e5 > d10.length) && (e5 = d10.length);
      for (var t2 = 0, n2 = Array(e5); t2 < e5; t2++) n2[t2] = d10[t2];
      return n2;
    }
    function eO(d10, e5) {
      return (function d11(e7, t2, n2) {
        var r2 = n2.type(t2), $2 = r2 && r2.possibleLengths() || n2.possibleLengths();
        if (!$2) return "IS_POSSIBLE";
        if ("FIXED_LINE_OR_MOBILE" === t2) {
          if (!n2.type("FIXED_LINE")) return d11(e7, "MOBILE", n2);
          var a2 = n2.type("MOBILE");
          a2 && ($2 = (function(d12, e10) {
            for (var t3, n3 = d12.slice(), r3 = (function(d13, e11) {
              var t4 = "undefined" != typeof Symbol && d13[Symbol.iterator] || d13["@@iterator"];
              if (t4) return (t4 = t4.call(d13)).next.bind(t4);
              if (Array.isArray(d13) || (t4 = (function(d14, e12) {
                if (d14) {
                  if ("string" == typeof d14) return e_(d14, void 0);
                  var t5 = Object.prototype.toString.call(d14).slice(8, -1);
                  if ("Object" === t5 && d14.constructor && (t5 = d14.constructor.name), "Map" === t5 || "Set" === t5) return Array.from(d14);
                  if ("Arguments" === t5 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t5)) return e_(d14, e12);
                }
              })(d13))) {
                t4 && (d13 = t4);
                var n4 = 0;
                return function() {
                  return n4 >= d13.length ? { done: true } : { done: false, value: d13[n4++] };
                };
              }
              throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
            })(e10); !(t3 = r3()).done; ) {
              var $3 = t3.value;
              0 > d12.indexOf($3) && n3.push($3);
            }
            return n3.sort(function(d13, e11) {
              return d13 - e11;
            });
          })($2, a2.possibleLengths()));
        } else if (t2 && !r2) return "INVALID_LENGTH";
        var i2 = e7.length, o2 = $2[0];
        return o2 === i2 ? "IS_POSSIBLE" : o2 > i2 ? "TOO_SHORT" : $2[$2.length - 1] < i2 ? "TOO_LONG" : $2.indexOf(i2, 1) >= 0 ? "IS_POSSIBLE" : "INVALID_LENGTH";
      })(d10, void 0, e5);
    }
    function eN(d10, e5) {
      return "IS_POSSIBLE" === eO(d10, e5);
    }
    function eP(d10, e5) {
      if (d10) {
        if ("string" == typeof d10) return eC(d10, e5);
        var t2 = Object.prototype.toString.call(d10).slice(8, -1);
        if ("Object" === t2 && d10.constructor && (t2 = d10.constructor.name), "Map" === t2 || "Set" === t2) return Array.from(d10);
        if ("Arguments" === t2 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t2)) return eC(d10, e5);
      }
    }
    function eC(d10, e5) {
      (null == e5 || e5 > d10.length) && (e5 = d10.length);
      for (var t2 = 0, n2 = Array(e5); t2 < e5; t2++) n2[t2] = d10[t2];
      return n2;
    }
    function eI(d10, e5) {
      return d10 = d10 || "", RegExp("^(?:" + e5 + ")$").test(d10);
    }
    function eE(d10, e5) {
      (null == e5 || e5 > d10.length) && (e5 = d10.length);
      for (var t2 = 0, n2 = Array(e5); t2 < e5; t2++) n2[t2] = d10[t2];
      return n2;
    }
    var eS = ["MOBILE", "PREMIUM_RATE", "TOLL_FREE", "SHARED_COST", "VOIP", "PERSONAL_NUMBER", "PAGER", "UAN", "VOICEMAIL"];
    function eA(d10, e5, t2) {
      if (e5 = e5 || {}, d10.country) {
        (t2 = new ee(t2)).selectNumberingPlan(d10.country, d10.countryCallingCode);
        var n2 = e5.v2 ? d10.nationalNumber : d10.phone;
        if (eI(n2, t2.nationalNumberPattern())) {
          if (eT(n2, "FIXED_LINE", t2)) return t2.type("MOBILE") && "" === t2.type("MOBILE").pattern() || !t2.type("MOBILE") || eT(n2, "MOBILE", t2) ? "FIXED_LINE_OR_MOBILE" : "FIXED_LINE";
          for (var r2, $2 = (function(d11, e7) {
            var t3 = "undefined" != typeof Symbol && d11[Symbol.iterator] || d11["@@iterator"];
            if (t3) return (t3 = t3.call(d11)).next.bind(t3);
            if (Array.isArray(d11) || (t3 = (function(d12, e10) {
              if (d12) {
                if ("string" == typeof d12) return eE(d12, void 0);
                var t4 = Object.prototype.toString.call(d12).slice(8, -1);
                if ("Object" === t4 && d12.constructor && (t4 = d12.constructor.name), "Map" === t4 || "Set" === t4) return Array.from(d12);
                if ("Arguments" === t4 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t4)) return eE(d12, e10);
              }
            })(d11))) {
              t3 && (d11 = t3);
              var n3 = 0;
              return function() {
                return n3 >= d11.length ? { done: true } : { done: false, value: d11[n3++] };
              };
            }
            throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          })(eS); !(r2 = $2()).done; ) {
            var a2 = r2.value;
            if (eT(n2, a2, t2)) return a2;
          }
        }
      }
    }
    function eT(d10, e5, t2) {
      return !(!(e5 = t2.type(e5)) || !e5.pattern() || e5.possibleLengths() && 0 > e5.possibleLengths().indexOf(d10.length)) && eI(d10, e5.pattern());
    }
    var ew = /(\$\d)/, eL = /^[\d]+(?:[~\u2053\u223C\uFF5E][\d]+)?$/;
    function eD(d10, e5) {
      (null == e5 || e5 > d10.length) && (e5 = d10.length);
      for (var t2 = 0, n2 = Array(e5); t2 < e5; t2++) n2[t2] = d10[t2];
      return n2;
    }
    function ex(d10, e5) {
      var t2 = Object.keys(d10);
      if (Object.getOwnPropertySymbols) {
        var n2 = Object.getOwnPropertySymbols(d10);
        e5 && (n2 = n2.filter(function(e7) {
          return Object.getOwnPropertyDescriptor(d10, e7).enumerable;
        })), t2.push.apply(t2, n2);
      }
      return t2;
    }
    function eR(d10) {
      for (var e5 = 1; e5 < arguments.length; e5++) {
        var t2 = null != arguments[e5] ? arguments[e5] : {};
        e5 % 2 ? ex(Object(t2), true).forEach(function(e7) {
          var n2, r2, $2;
          n2 = d10, r2 = e7, $2 = t2[e7], r2 in n2 ? Object.defineProperty(n2, r2, { value: $2, enumerable: true, configurable: true, writable: true }) : n2[r2] = $2;
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(d10, Object.getOwnPropertyDescriptors(t2)) : ex(Object(t2)).forEach(function(e7) {
          Object.defineProperty(d10, e7, Object.getOwnPropertyDescriptor(t2, e7));
        });
      }
      return d10;
    }
    var ej = { formatExtension: function(d10, e5, t2) {
      return "".concat(d10).concat(t2.ext()).concat(e5);
    } };
    function eM(d10, e5, t2, n2, r2) {
      var $2, a2, i2, o2, u2, l2, s2 = (function(d11, e7) {
        for (var t3, n3 = (function(d12, e10) {
          var t4 = "undefined" != typeof Symbol && d12[Symbol.iterator] || d12["@@iterator"];
          if (t4) return (t4 = t4.call(d12)).next.bind(t4);
          if (Array.isArray(d12) || (t4 = (function(d13, e11) {
            if (d13) {
              if ("string" == typeof d13) return eD(d13, void 0);
              var t5 = Object.prototype.toString.call(d13).slice(8, -1);
              if ("Object" === t5 && d13.constructor && (t5 = d13.constructor.name), "Map" === t5 || "Set" === t5) return Array.from(d13);
              if ("Arguments" === t5 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t5)) return eD(d13, e11);
            }
          })(d12))) {
            t4 && (d12 = t4);
            var n4 = 0;
            return function() {
              return n4 >= d12.length ? { done: true } : { done: false, value: d12[n4++] };
            };
          }
          throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        })(d11); !(t3 = n3()).done; ) {
          var r3 = t3.value;
          if (r3.leadingDigitsPatterns().length > 0) {
            var $3 = r3.leadingDigitsPatterns()[r3.leadingDigitsPatterns().length - 1];
            if (0 !== e7.search($3)) continue;
          }
          if (eI(e7, r3.pattern())) return r3;
        }
      })(n2.formats(), d10);
      return s2 ? ($2 = d10, a2 = s2, o2 = (i2 = { useInternationalFormat: "INTERNATIONAL" === t2, withNationalPrefix: !s2.nationalPrefixIsOptionalWhenFormattingInNationalFormat() || !r2 || false !== r2.nationalPrefix, carrierCode: e5, metadata: n2 }).useInternationalFormat, u2 = i2.withNationalPrefix, i2.carrierCode, i2.metadata, l2 = $2.replace(new RegExp(a2.pattern()), o2 ? a2.internationalFormat() : u2 && a2.nationalPrefixFormattingRule() ? a2.format().replace(ew, a2.nationalPrefixFormattingRule()) : a2.format()), o2 ? l2.replace(RegExp("[".concat(dY, "]+"), "g"), " ").trim() : l2) : d10;
    }
    function eF(d10, e5) {
      var t2 = Object.keys(d10);
      if (Object.getOwnPropertySymbols) {
        var n2 = Object.getOwnPropertySymbols(d10);
        e5 && (n2 = n2.filter(function(e7) {
          return Object.getOwnPropertyDescriptor(d10, e7).enumerable;
        })), t2.push.apply(t2, n2);
      }
      return t2;
    }
    function ek(d10) {
      for (var e5 = 1; e5 < arguments.length; e5++) {
        var t2 = null != arguments[e5] ? arguments[e5] : {};
        e5 % 2 ? eF(Object(t2), true).forEach(function(e7) {
          var n2, r2, $2;
          n2 = d10, r2 = e7, $2 = t2[e7], r2 in n2 ? Object.defineProperty(n2, r2, { value: $2, enumerable: true, configurable: true, writable: true }) : n2[r2] = $2;
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(d10, Object.getOwnPropertyDescriptors(t2)) : eF(Object(t2)).forEach(function(e7) {
          Object.defineProperty(d10, e7, Object.getOwnPropertyDescriptor(t2, e7));
        });
      }
      return d10;
    }
    var eB = (function() {
      var d10;
      function e5(d11, t2, n2) {
        if (!(this instanceof e5)) throw TypeError("Cannot call a class as a function");
        if (!d11) throw TypeError("`country` or `countryCallingCode` not passed");
        if (!t2) throw TypeError("`nationalNumber` not passed");
        if (!n2) throw TypeError("`metadata` not passed");
        var r2 = new ee(n2);
        eH(d11) && (this.country = d11, r2.country(d11), d11 = r2.countryCallingCode()), this.countryCallingCode = d11, this.nationalNumber = t2, this.number = "+" + this.countryCallingCode + this.nationalNumber, this.metadata = n2;
      }
      return d10 = [{ key: "setExt", value: function(d11) {
        this.ext = d11;
      } }, { key: "isPossible", value: function() {
        return (function(d11, e7, t2) {
          if (void 0 === e7 && (e7 = {}), t2 = new ee(t2), e7.v2) {
            if (!d11.countryCallingCode) throw Error("Invalid phone number object passed");
            t2.selectNumberingPlan(d11.countryCallingCode);
          } else {
            if (!d11.phone) return false;
            if (d11.country) {
              if (!t2.hasCountry(d11.country)) throw Error("Unknown country: ".concat(d11.country));
              t2.country(d11.country);
            } else {
              if (!d11.countryCallingCode) throw Error("Invalid phone number object passed");
              t2.selectNumberingPlan(d11.countryCallingCode);
            }
          }
          if (t2.possibleLengths()) return eN(d11.phone || d11.nationalNumber, t2);
          if (d11.countryCallingCode && t2.isNonGeographicCallingCode(d11.countryCallingCode)) return true;
          throw Error('Missing "possibleLengths" in metadata. Perhaps the metadata has been generated before v1.0.18.');
        })(this, { v2: true }, this.metadata);
      } }, { key: "isValid", value: function() {
        var d11, e7;
        return d11 = d11 = { v2: true }, e7 = new ee(e7 = this.metadata), !!this.country && ((e7.selectNumberingPlan(this.country, this.countryCallingCode), e7.hasTypes()) ? void 0 !== eA(this, d11, e7.metadata) : eI(d11.v2 ? this.nationalNumber : this.phone, e7.nationalNumberPattern()));
      } }, { key: "isNonGeographic", value: function() {
        return new ee(this.metadata).isNonGeographicCallingCode(this.countryCallingCode);
      } }, { key: "isEqual", value: function(d11) {
        return this.number === d11.number && this.ext === d11.ext;
      } }, { key: "getType", value: function() {
        return eA(this, { v2: true }, this.metadata);
      } }, { key: "format", value: function(d11, e7) {
        return (function(d12, e10, t2, n2) {
          if (t2 = t2 ? eR(eR({}, ej), t2) : ej, n2 = new ee(n2), d12.country && "001" !== d12.country) {
            if (!n2.hasCountry(d12.country)) throw Error("Unknown country: ".concat(d12.country));
            n2.country(d12.country);
          } else {
            if (!d12.countryCallingCode) return d12.phone || "";
            n2.selectNumberingPlan(d12.countryCallingCode);
          }
          var r2, $2, a2, i2, o2, u2, l2, s2, c2, f2, h2, m2, y2, p2 = n2.countryCallingCode(), g2 = t2.v2 ? d12.nationalNumber : d12.phone;
          switch (e10) {
            case "NATIONAL":
              if (!g2) return "";
              return r2 = y2 = eM(g2, d12.carrierCode, "NATIONAL", n2, t2), $2 = d12.ext, a2 = n2, i2 = t2.formatExtension, $2 ? i2(r2, $2, a2) : r2;
            case "INTERNATIONAL":
              if (!g2) return "+".concat(p2);
              return y2 = eM(g2, null, "INTERNATIONAL", n2, t2), o2 = y2 = "+".concat(p2, " ").concat(y2), u2 = d12.ext, l2 = n2, s2 = t2.formatExtension, u2 ? s2(o2, u2, l2) : o2;
            case "E.164":
              return "+".concat(p2).concat(g2);
            case "RFC3966":
              var b2 = { number: "+".concat(p2).concat(g2), ext: d12.ext }, v2 = b2.number, _2 = b2.ext;
              if (!v2) return "";
              if ("+" !== v2[0]) throw Error('"formatRFC3966()" expects "number" to be in E.164 format.');
              return "tel:".concat(v2).concat(_2 ? ";ext=" + _2 : "");
            case "IDD":
              if (!t2.fromCountry) return;
              return c2 = (function(d13, e11, t3, n3, r3) {
                if (eu(n3, r3.metadata) === t3) {
                  var $3, a3, i3 = eM(d13, e11, "NATIONAL", r3);
                  return "1" === t3 ? t3 + " " + i3 : i3;
                }
                var o3 = ($3 = void 0, ((a3 = new ee(r3.metadata)).selectNumberingPlan(n3, $3), a3.defaultIDDPrefix()) ? a3.defaultIDDPrefix() : eL.test(a3.IDDPrefix()) ? a3.IDDPrefix() : void 0);
                if (o3) return "".concat(o3, " ").concat(t3, " ").concat(eM(d13, null, "INTERNATIONAL", r3));
              })(g2, d12.carrierCode, p2, t2.fromCountry, n2), f2 = d12.ext, h2 = n2, m2 = t2.formatExtension, f2 ? m2(c2, f2, h2) : c2;
            default:
              throw Error('Unknown "format" argument passed to "formatNumber()": "'.concat(e10, '"'));
          }
        })(this, d11, e7 ? ek(ek({}, e7), {}, { v2: true }) : { v2: true }, this.metadata);
      } }, { key: "formatNational", value: function(d11) {
        return this.format("NATIONAL", d11);
      } }, { key: "formatInternational", value: function(d11) {
        return this.format("INTERNATIONAL", d11);
      } }, { key: "getURI", value: function(d11) {
        return this.format("RFC3966", d11);
      } }], (function(d11, e7) {
        for (var t2 = 0; t2 < e7.length; t2++) {
          var n2 = e7[t2];
          n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(d11, n2.key, n2);
        }
      })(e5.prototype, d10), Object.defineProperty(e5, "prototype", { writable: false }), e5;
    })(), eH = function(d10) {
      return /^[A-Z]{2}$/.test(d10);
    }, eG = RegExp("([" + dZ + "])");
    function eU(d10, e5) {
      var t2, n2, r2, $2 = (function(d11, e7) {
        if (d11 && e7.numberingPlan.nationalPrefixForParsing()) {
          var t3 = RegExp("^(?:" + e7.numberingPlan.nationalPrefixForParsing() + ")"), n3 = t3.exec(d11);
          if (n3) {
            var r3, $3, a3, i3 = n3.length - 1, o2 = i3 > 0 && n3[i3];
            if (e7.nationalPrefixTransformRule() && o2) r3 = d11.replace(t3, e7.nationalPrefixTransformRule()), i3 > 1 && ($3 = n3[1]);
            else {
              var u2 = n3[0];
              r3 = d11.slice(u2.length), o2 && ($3 = n3[1]);
            }
            if (o2) {
              var l2 = d11.indexOf(n3[1]);
              d11.slice(0, l2) === e7.numberingPlan.nationalPrefix() && (a3 = e7.numberingPlan.nationalPrefix());
            } else a3 = n3[0];
            return { nationalNumber: r3, nationalPrefix: a3, carrierCode: $3 };
          }
        }
        return { nationalNumber: d11 };
      })(d10, e5), a2 = $2.carrierCode, i2 = $2.nationalNumber;
      return i2 !== d10 && (t2 = d10, n2 = i2, !(!eI(t2, (r2 = e5).nationalNumberPattern()) || eI(n2, r2.nationalNumberPattern())) || e5.possibleLengths() && !(function(d11, e7) {
        switch (eO(d11, e7)) {
          case "TOO_SHORT":
          case "INVALID_LENGTH":
            return false;
          default:
            return true;
        }
      })(i2, e5)) ? { nationalNumber: d10 } : { nationalNumber: i2, carrierCode: a2 };
    }
    function eV(d10, e5) {
      (null == e5 || e5 > d10.length) && (e5 = d10.length);
      for (var t2 = 0, n2 = Array(e5); t2 < e5; t2++) n2[t2] = d10[t2];
      return n2;
    }
    var eK = RegExp("[" + dz + dZ + "]"), eW = RegExp("[^" + dZ + "#]+$");
    function eZ(d10, e5) {
      var t2 = Object.keys(d10);
      if (Object.getOwnPropertySymbols) {
        var n2 = Object.getOwnPropertySymbols(d10);
        e5 && (n2 = n2.filter(function(e7) {
          return Object.getOwnPropertyDescriptor(d10, e7).enumerable;
        })), t2.push.apply(t2, n2);
      }
      return t2;
    }
    function eY(d10) {
      for (var e5 = 1; e5 < arguments.length; e5++) {
        var t2 = null != arguments[e5] ? arguments[e5] : {};
        e5 % 2 ? eZ(Object(t2), true).forEach(function(e7) {
          var n2, r2, $2;
          n2 = d10, r2 = e7, $2 = t2[e7], r2 in n2 ? Object.defineProperty(n2, r2, { value: $2, enumerable: true, configurable: true, writable: true }) : n2[r2] = $2;
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(d10, Object.getOwnPropertyDescriptors(t2)) : eZ(Object(t2)).forEach(function(e7) {
          Object.defineProperty(d10, e7, Object.getOwnPropertyDescriptor(t2, e7));
        });
      }
      return d10;
    }
    function ez(d10, e5, t2) {
      return (function(d11, e7, t3) {
        if (e7 = e7 || {}, t3 = new ee(t3), e7.defaultCountry && !t3.hasCountry(e7.defaultCountry)) {
          if (e7.v2) throw new d3("INVALID_COUNTRY");
          throw Error("Unknown country: ".concat(e7.defaultCountry));
        }
        var n2, r2, $2, a2, i2 = (function(d12, e10, t4) {
          if (d12 && 0 === d12.indexOf("tel:")) return (function(d13) {
            d13 = d13.replace(/^tel:/, "tel=");
            for (var e11, t5, n4, r4 = (function(d14, e12) {
              var t6 = "undefined" != typeof Symbol && d14[Symbol.iterator] || d14["@@iterator"];
              if (t6) return (t6 = t6.call(d14)).next.bind(t6);
              if (Array.isArray(d14) || (t6 = eP(d14))) {
                t6 && (d14 = t6);
                var n5 = 0;
                return function() {
                  return n5 >= d14.length ? { done: true } : { done: false, value: d14[n5++] };
                };
              }
              throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
            })(d13.split(";")); !(n4 = r4()).done; ) {
              var $3, a3 = (function(d14) {
                if (Array.isArray(d14)) return d14;
              })($3 = n4.value.split("=")) || (function(d14, e12) {
                var t6, n5, r5 = null == d14 ? null : "undefined" != typeof Symbol && d14[Symbol.iterator] || d14["@@iterator"];
                if (null != r5) {
                  var $4 = [], a4 = true, i4 = false;
                  try {
                    for (r5 = r5.call(d14); !(a4 = (t6 = r5.next()).done) && ($4.push(t6.value), $4.length !== e12); a4 = true) ;
                  } catch (d15) {
                    i4 = true, n5 = d15;
                  } finally {
                    try {
                      a4 || null == r5.return || r5.return();
                    } finally {
                      if (i4) throw n5;
                    }
                  }
                  return $4;
                }
              })($3, 2) || eP($3, 2) || (function() {
                throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              })(), i3 = a3[0], o3 = a3[1];
              switch (i3) {
                case "tel":
                  e11 = o3;
                  break;
                case "ext":
                  t5 = o3;
                  break;
                case "phone-context":
                  "+" === o3[0] && (e11 = o3 + e11);
              }
            }
            if (!ey(e11)) return {};
            var u3 = { number: e11 };
            return t5 && (u3.ext = t5), u3;
          })(d12);
          var n3 = (function(d13, e11, t5) {
            if (d13) {
              if (d13.length > 250) {
                if (t5) throw new d3("TOO_LONG");
                return;
              }
              if (false === e11) return d13;
              var n4 = d13.search(eK);
              if (!(n4 < 0)) return d13.slice(n4).replace(eW, "");
            }
          })(d12, t4, e10);
          if (!n3) return {};
          if (!ey(n3)) return eh.test(n3) ? { error: "TOO_SHORT" } : {};
          var r3 = (function(d13) {
            var e11 = d13.search(ep);
            if (e11 < 0) return {};
            for (var t5 = d13.slice(0, e11), n4 = d13.match(ep), r4 = 1; r4 < n4.length; ) {
              if (n4[r4]) return { number: t5, ext: n4[r4] };
              r4++;
            }
          })(n3);
          return r3.ext ? r3 : { number: n3 };
        })(d11, e7.v2, e7.extract), o2 = i2.number, u2 = i2.ext, l2 = i2.error;
        if (!o2) {
          if (e7.v2) {
            if ("TOO_SHORT" === l2) throw new d3("TOO_SHORT");
            throw new d3("NOT_A_NUMBER");
          }
          return {};
        }
        var s2 = (function(d12, e10, t4, n3) {
          var r3, $3 = (function(d13, e11, t5, n4) {
            if (!d13) return {};
            if ("+" !== d13[0]) {
              var r4 = (function(d14, e12, t6, n5) {
                if (e12) {
                  var r5 = new ee(n5);
                  r5.selectNumberingPlan(e12, t6);
                  var $5 = new RegExp(r5.IDDPrefix());
                  if (0 === d14.search($5)) {
                    var a5 = (d14 = d14.slice(d14.match($5)[0].length)).match(eG);
                    if (!a5 || null == a5[1] || !(a5[1].length > 0) || "0" !== a5[1]) return d14;
                  }
                }
              })(d13, e11, t5, n4);
              if (r4 && r4 !== d13) d13 = "+" + r4;
              else {
                if (e11 || t5) {
                  var $4 = (function(d14, e12, t6, n5) {
                    var r5 = e12 ? eu(e12, n5) : t6;
                    if (0 === d14.indexOf(r5)) {
                      (n5 = new ee(n5)).selectNumberingPlan(e12, t6);
                      var $5 = d14.slice(r5.length), a5 = eU($5, n5).nationalNumber, i5 = eU(d14, n5).nationalNumber;
                      if (!eI(i5, n5.nationalNumberPattern()) && eI(a5, n5.nationalNumberPattern()) || "TOO_LONG" === eO(i5, n5)) return { countryCallingCode: r5, number: $5 };
                    }
                    return { number: d14 };
                  })(d13, e11, t5, n4), a4 = $4.countryCallingCode, i4 = $4.number;
                  if (a4) return { countryCallingCode: a4, number: i4 };
                }
                return { number: d13 };
              }
            }
            if ("0" === d13[1]) return {};
            n4 = new ee(n4);
            for (var o4 = 2; o4 - 1 <= 3 && o4 <= d13.length; ) {
              var u4 = d13.slice(1, o4);
              if (n4.hasCallingCode(u4)) return n4.selectNumberingPlan(u4), { countryCallingCode: u4, number: d13.slice(o4) };
              o4++;
            }
            return {};
          })(ev(d12), e10, t4, n3.metadata), a3 = $3.countryCallingCode, i3 = $3.number;
          if (a3) n3.selectNumberingPlan(a3);
          else {
            if (!i3 || !e10 && !t4) return {};
            n3.selectNumberingPlan(e10, t4), e10 && (r3 = e10), a3 = t4 || eu(e10, n3.metadata);
          }
          if (!i3) return { countryCallingCode: a3 };
          var o3 = eU(ev(i3), n3), u3 = o3.nationalNumber, l3 = o3.carrierCode, s3 = (function(d13, e11, t5) {
            var n4 = t5.getCountryCodesForCallingCode(d13);
            if (n4) return 1 === n4.length ? n4[0] : (function(d14, e12, t6) {
              t6 = new ee(t6);
              for (var n5, r4 = (function(d15, e13) {
                var t7 = "undefined" != typeof Symbol && d15[Symbol.iterator] || d15["@@iterator"];
                if (t7) return (t7 = t7.call(d15)).next.bind(t7);
                if (Array.isArray(d15) || (t7 = (function(d16, e14) {
                  if (d16) {
                    if ("string" == typeof d16) return eV(d16, void 0);
                    var t8 = Object.prototype.toString.call(d16).slice(8, -1);
                    if ("Object" === t8 && d16.constructor && (t8 = d16.constructor.name), "Map" === t8 || "Set" === t8) return Array.from(d16);
                    if ("Arguments" === t8 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t8)) return eV(d16, e14);
                  }
                })(d15))) {
                  t7 && (d15 = t7);
                  var n6 = 0;
                  return function() {
                    return n6 >= d15.length ? { done: true } : { done: false, value: d15[n6++] };
                  };
                }
                throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              })(d14); !(n5 = r4()).done; ) {
                var $4 = n5.value;
                if (t6.country($4), t6.leadingDigits()) {
                  if (e12 && 0 === e12.search(t6.leadingDigits())) return $4;
                } else if (eA({ phone: e12, country: $4 }, void 0, t6.metadata)) return $4;
              }
            })(n4, e11, t5.metadata);
          })(a3, u3, n3);
          return s3 && (r3 = s3, "001" === s3 || n3.country(r3)), { country: r3, countryCallingCode: a3, nationalNumber: u3, carrierCode: l3 };
        })(o2, e7.defaultCountry, e7.defaultCallingCode, t3), c2 = s2.country, f2 = s2.nationalNumber, h2 = s2.countryCallingCode, m2 = s2.carrierCode;
        if (!t3.hasSelectedNumberingPlan()) {
          if (e7.v2) throw new d3("INVALID_COUNTRY");
          return {};
        }
        if (!f2 || f2.length < 2) {
          if (e7.v2) throw new d3("TOO_SHORT");
          return {};
        }
        if (f2.length > 17) {
          if (e7.v2) throw new d3("TOO_LONG");
          return {};
        }
        if (e7.v2) {
          var y2 = new eB(h2, f2, t3.metadata);
          return c2 && (y2.country = c2), m2 && (y2.carrierCode = m2), u2 && (y2.ext = u2), y2;
        }
        var p2 = (e7.extended ? !!t3.hasSelectedNumberingPlan() : !!c2) && eI(f2, t3.nationalNumberPattern());
        return e7.extended ? { country: c2, countryCallingCode: h2, carrierCode: m2, valid: p2, possible: !!p2 || !!(true === e7.extended && t3.possibleLengths() && eN(f2, t3)), phone: f2, ext: u2 } : p2 ? (n2 = c2, r2 = f2, $2 = u2, a2 = { country: n2, phone: r2 }, $2 && (a2.ext = $2), a2) : {};
      })(d10, eY(eY({}, e5), {}, { v2: true }), t2);
    }
    function eJ(d10, e5) {
      var t2 = Object.keys(d10);
      if (Object.getOwnPropertySymbols) {
        var n2 = Object.getOwnPropertySymbols(d10);
        e5 && (n2 = n2.filter(function(e7) {
          return Object.getOwnPropertyDescriptor(d10, e7).enumerable;
        })), t2.push.apply(t2, n2);
      }
      return t2;
    }
    function eX(d10) {
      for (var e5 = 1; e5 < arguments.length; e5++) {
        var t2 = null != arguments[e5] ? arguments[e5] : {};
        e5 % 2 ? eJ(Object(t2), true).forEach(function(e7) {
          var n2, r2, $2;
          n2 = d10, r2 = e7, $2 = t2[e7], r2 in n2 ? Object.defineProperty(n2, r2, { value: $2, enumerable: true, configurable: true, writable: true }) : n2[r2] = $2;
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(d10, Object.getOwnPropertyDescriptors(t2)) : eJ(Object(t2)).forEach(function(e7) {
          Object.defineProperty(d10, e7, Object.getOwnPropertyDescriptor(t2, e7));
        });
      }
      return d10;
    }
    function eQ() {
      var d10, e5 = dK(arguments), t2 = e5.text, n2 = e5.options, r2 = e5.metadata, $2 = n2;
      $2 && $2.defaultCountry && (d10 = $2.defaultCountry, void 0 === r2.countries[d10]) && ($2 = eX(eX({}, $2), {}, { defaultCountry: void 0 }));
      try {
        return ez(t2, $2, r2);
      } catch (d11) {
        if (d11 instanceof d3) ;
        else throw d11;
      }
    }
    function eq() {
      return dH(eQ, arguments);
    }
    function e0(d10, e5) {
      var t2 = Object.keys(d10);
      if (Object.getOwnPropertySymbols) {
        var n2 = Object.getOwnPropertySymbols(d10);
        e5 && (n2 = n2.filter(function(e7) {
          return Object.getOwnPropertyDescriptor(d10, e7).enumerable;
        })), t2.push.apply(t2, n2);
      }
      return t2;
    }
    function e1(d10) {
      for (var e5 = 1; e5 < arguments.length; e5++) {
        var t2 = null != arguments[e5] ? arguments[e5] : {};
        e5 % 2 ? e0(Object(t2), true).forEach(function(e7) {
          var n2, r2, $2;
          n2 = d10, r2 = e7, $2 = t2[e7], r2 in n2 ? Object.defineProperty(n2, r2, { value: $2, enumerable: true, configurable: true, writable: true }) : n2[r2] = $2;
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(d10, Object.getOwnPropertyDescriptors(t2)) : e0(Object(t2)).forEach(function(e7) {
          Object.defineProperty(d10, e7, Object.getOwnPropertyDescriptor(t2, e7));
        });
      }
      return d10;
    }
    function e22() {
      var d10 = dK(arguments), e5 = d10.text, t2 = d10.options, n2 = d10.metadata;
      t2 = e1(e1({}, t2), {}, { extract: false });
      try {
        var r2 = ez(e5, t2, n2);
        (n2 = new ee(n2)).selectNumberingPlan(r2.countryCallingCode);
        var $2 = eO(r2.nationalNumber, n2);
        if ("IS_POSSIBLE" !== $2) return $2;
      } catch (d11) {
        if (d11 instanceof d3) return d11.message;
        throw d11;
      }
    }
    function e3() {
      return dH(e22, arguments);
    }
    var e4 = t(674), e9 = t.n(e4), e8 = function(d10) {
      return e9()(d10).toString();
    }, e6 = Q();
    if ("object" == typeof window && window[e6] && window[e6].getPlugin && window[e6].getPlugin("Identify")) {
      window[e6].getPlugin("Identify").setIdentifyUtils({ isHash: dr, genIdentifierLabelByUserProperties: dk, tryDecodeHashedBase64Hex: da, tryDecodeHashedBase64String: d$, parsePhoneNumberFromString: eq, validatePhoneNumberLength: e3, checkEmailFormat: dn, checkMDNEmailFormat: di, sha256: e8 }), G = (H = { isHash: dr, genIdentifierLabelByUserProperties: dk, tryDecodeHashedBase64Hex: da, tryDecodeHashedBase64String: d$, parsePhoneNumberFromString: eq, validatePhoneNumberLength: e3, checkEmailFormat: dn, checkMDNEmailFormat: di, sha256: e8 }).parsePhoneNumberFromString, U = H.validatePhoneNumberLength, V = H.isHash, K = H.genIdentifierLabelByUserProperties, W = H.tryDecodeHashedBase64String, Z = H.tryDecodeHashedBase64Hex, Y = H.checkEmailFormat, z = H.checkMDNEmailFormat, J = H.sha256, e2 = (d2 = { checkEmailFormat: Y, checkMDNEmailFormat: z }).checkEmailFormat, n = d2.checkMDNEmailFormat, dv.checkEmailFormat = e2, dv.checkMDNEmailFormat = n, $ = (r = { tryDecodeHashedBase64String: W, tryDecodeHashedBase64Hex: Z }).tryDecodeHashedBase64String, a = r.tryDecodeHashedBase64Hex, db.tryDecodeHashedBase64String = $, db.tryDecodeHashedBase64Hex = a, o = (i = { isHash: V, genIdentifierLabelByUserProperties: K }).isHash, u = i.genIdentifierLabelByUserProperties, dp.isHash = o, dp.genIdentifierLabelByUserProperties = u, s = (l = { parsePhoneNumberFromString: G, validatePhoneNumberLength: U }).parsePhoneNumberFromString, c = l.validatePhoneNumberLength, dg.parsePhoneNumberFromString = s, dg.validatePhoneNumberLength = c, dc = J;
    }
  })();
})();
