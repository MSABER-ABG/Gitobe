!(function() {
  var r = { 21: function(r2, n2, t2) {
    var e;
    r2.exports = (e = e || (function(r3, n3) {
      var e2;
      if ("undefined" != typeof window && window.crypto && (e2 = window.crypto), "undefined" != typeof self && self.crypto && (e2 = self.crypto), "undefined" != typeof globalThis && globalThis.crypto && (e2 = globalThis.crypto), !e2 && "undefined" != typeof window && window.msCrypto && (e2 = window.msCrypto), !e2 && void 0 !== t2.g && t2.g.crypto && (e2 = t2.g.crypto), !e2) try {
        e2 = t2(477);
      } catch (r4) {
      }
      var i = function() {
        if (e2) {
          if ("function" == typeof e2.getRandomValues) try {
            return e2.getRandomValues(new Uint32Array(1))[0];
          } catch (r4) {
          }
          if ("function" == typeof e2.randomBytes) try {
            return e2.randomBytes(4).readInt32LE();
          } catch (r4) {
          }
        }
        throw new Error("Native crypto module could not be used to get secure random number.");
      }, o = Object.create || /* @__PURE__ */ (function() {
        function r4() {
        }
        return function(n4) {
          var t3;
          return r4.prototype = n4, t3 = new r4(), r4.prototype = null, t3;
        };
      })(), u = {}, a = u.lib = {}, f = a.Base = { extend: function(r4) {
        var n4 = o(this);
        return r4 && n4.mixIn(r4), n4.hasOwnProperty("init") && this.init !== n4.init || (n4.init = function() {
          n4.$super.init.apply(this, arguments);
        }), n4.init.prototype = n4, n4.$super = this, n4;
      }, create: function() {
        var r4 = this.extend();
        return r4.init.apply(r4, arguments), r4;
      }, init: function() {
      }, mixIn: function(r4) {
        for (var n4 in r4) r4.hasOwnProperty(n4) && (this[n4] = r4[n4]);
        r4.hasOwnProperty("toString") && (this.toString = r4.toString);
      }, clone: function() {
        return this.init.prototype.extend(this);
      } }, c = a.WordArray = f.extend({ init: function(r4, t3) {
        r4 = this.words = r4 || [], this.sigBytes = t3 != n3 ? t3 : 4 * r4.length;
      }, toString: function(r4) {
        return (r4 || v).stringify(this);
      }, concat: function(r4) {
        var n4 = this.words, t3 = r4.words, e3 = this.sigBytes, i2 = r4.sigBytes;
        if (this.clamp(), e3 % 4) for (var o2 = 0; o2 < i2; o2++) {
          var u2 = t3[o2 >>> 2] >>> 24 - o2 % 4 * 8 & 255;
          n4[e3 + o2 >>> 2] |= u2 << 24 - (e3 + o2) % 4 * 8;
        }
        else for (var a2 = 0; a2 < i2; a2 += 4) n4[e3 + a2 >>> 2] = t3[a2 >>> 2];
        return this.sigBytes += i2, this;
      }, clamp: function() {
        var n4 = this.words, t3 = this.sigBytes;
        n4[t3 >>> 2] &= 4294967295 << 32 - t3 % 4 * 8, n4.length = r3.ceil(t3 / 4);
      }, clone: function() {
        var r4 = f.clone.call(this);
        return r4.words = this.words.slice(0), r4;
      }, random: function(r4) {
        for (var n4 = [], t3 = 0; t3 < r4; t3 += 4) n4.push(i());
        return new c.init(n4, r4);
      } }), l = u.enc = {}, v = l.Hex = { stringify: function(r4) {
        for (var n4 = r4.words, t3 = r4.sigBytes, e3 = [], i2 = 0; i2 < t3; i2++) {
          var o2 = n4[i2 >>> 2] >>> 24 - i2 % 4 * 8 & 255;
          e3.push((o2 >>> 4).toString(16)), e3.push((15 & o2).toString(16));
        }
        return e3.join("");
      }, parse: function(r4) {
        for (var n4 = r4.length, t3 = [], e3 = 0; e3 < n4; e3 += 2) t3[e3 >>> 3] |= parseInt(r4.substr(e3, 2), 16) << 24 - e3 % 8 * 4;
        return new c.init(t3, n4 / 2);
      } }, d = l.Latin1 = { stringify: function(r4) {
        for (var n4 = r4.words, t3 = r4.sigBytes, e3 = [], i2 = 0; i2 < t3; i2++) {
          var o2 = n4[i2 >>> 2] >>> 24 - i2 % 4 * 8 & 255;
          e3.push(String.fromCharCode(o2));
        }
        return e3.join("");
      }, parse: function(r4) {
        for (var n4 = r4.length, t3 = [], e3 = 0; e3 < n4; e3++) t3[e3 >>> 2] |= (255 & r4.charCodeAt(e3)) << 24 - e3 % 4 * 8;
        return new c.init(t3, n4);
      } }, s = l.Utf8 = { stringify: function(r4) {
        try {
          return decodeURIComponent(escape(d.stringify(r4)));
        } catch (r5) {
          throw new Error("Malformed UTF-8 data");
        }
      }, parse: function(r4) {
        return d.parse(unescape(encodeURIComponent(r4)));
      } }, y = a.BufferedBlockAlgorithm = f.extend({ reset: function() {
        this._data = new c.init(), this._nDataBytes = 0;
      }, _append: function(r4) {
        "string" == typeof r4 && (r4 = s.parse(r4)), this._data.concat(r4), this._nDataBytes += r4.sigBytes;
      }, _process: function(n4) {
        var t3, e3 = this._data, i2 = e3.words, o2 = e3.sigBytes, u2 = this.blockSize, a2 = o2 / (4 * u2), f2 = (a2 = n4 ? r3.ceil(a2) : r3.max((0 | a2) - this._minBufferSize, 0)) * u2, l2 = r3.min(4 * f2, o2);
        if (f2) {
          for (var v2 = 0; v2 < f2; v2 += u2) this._doProcessBlock(i2, v2);
          t3 = i2.splice(0, f2), e3.sigBytes -= l2;
        }
        return new c.init(t3, l2);
      }, clone: function() {
        var r4 = f.clone.call(this);
        return r4._data = this._data.clone(), r4;
      }, _minBufferSize: 0 }), m = (a.Hasher = y.extend({ cfg: f.extend(), init: function(r4) {
        this.cfg = this.cfg.extend(r4), this.reset();
      }, reset: function() {
        y.reset.call(this), this._doReset();
      }, update: function(r4) {
        return this._append(r4), this._process(), this;
      }, finalize: function(r4) {
        return r4 && this._append(r4), this._doFinalize();
      }, blockSize: 16, _createHelper: function(r4) {
        return function(n4, t3) {
          return new r4.init(t3).finalize(n4);
        };
      }, _createHmacHelper: function(r4) {
        return function(n4, t3) {
          return new m.HMAC.init(r4, t3).finalize(n4);
        };
      } }), u.algo = {});
      return u;
    })(Math), e);
  }, 956: function(r2, n2, t2) {
    var e;
    r2.exports = (e = t2(21), e.enc.Hex);
  }, 9: function(r2, n2, t2) {
    var e;
    r2.exports = (e = t2(21), (function(r3) {
      var n3 = e, t3 = n3.lib, i = t3.WordArray, o = t3.Hasher, u = n3.algo, a = [], f = [];
      !(function() {
        function n4(n5) {
          for (var t5 = r3.sqrt(n5), e3 = 2; e3 <= t5; e3++) if (!(n5 % e3)) return false;
          return true;
        }
        function t4(r4) {
          return 4294967296 * (r4 - (0 | r4)) | 0;
        }
        for (var e2 = 2, i2 = 0; i2 < 64; ) n4(e2) && (i2 < 8 && (a[i2] = t4(r3.pow(e2, 0.5))), f[i2] = t4(r3.pow(e2, 1 / 3)), i2++), e2++;
      })();
      var c = [], l = u.SHA256 = o.extend({ _doReset: function() {
        this._hash = new i.init(a.slice(0));
      }, _doProcessBlock: function(r4, n4) {
        for (var t4 = this._hash.words, e2 = t4[0], i2 = t4[1], o2 = t4[2], u2 = t4[3], a2 = t4[4], l2 = t4[5], v = t4[6], d = t4[7], s = 0; s < 64; s++) {
          if (s < 16) c[s] = 0 | r4[n4 + s];
          else {
            var y = c[s - 15], m = (y << 25 | y >>> 7) ^ (y << 14 | y >>> 18) ^ y >>> 3, p = c[s - 2], h = (p << 15 | p >>> 17) ^ (p << 13 | p >>> 19) ^ p >>> 10;
            c[s] = m + c[s - 7] + h + c[s - 16];
          }
          var b = e2 & i2 ^ e2 & o2 ^ i2 & o2, w = (e2 << 30 | e2 >>> 2) ^ (e2 << 19 | e2 >>> 13) ^ (e2 << 10 | e2 >>> 22), g = d + ((a2 << 26 | a2 >>> 6) ^ (a2 << 21 | a2 >>> 11) ^ (a2 << 7 | a2 >>> 25)) + (a2 & l2 ^ ~a2 & v) + f[s] + c[s];
          d = v, v = l2, l2 = a2, a2 = u2 + g | 0, u2 = o2, o2 = i2, i2 = e2, e2 = g + (w + b) | 0;
        }
        t4[0] = t4[0] + e2 | 0, t4[1] = t4[1] + i2 | 0, t4[2] = t4[2] + o2 | 0, t4[3] = t4[3] + u2 | 0, t4[4] = t4[4] + a2 | 0, t4[5] = t4[5] + l2 | 0, t4[6] = t4[6] + v | 0, t4[7] = t4[7] + d | 0;
      }, _doFinalize: function() {
        var n4 = this._data, t4 = n4.words, e2 = 8 * this._nDataBytes, i2 = 8 * n4.sigBytes;
        return t4[i2 >>> 5] |= 128 << 24 - i2 % 32, t4[14 + (i2 + 64 >>> 9 << 4)] = r3.floor(e2 / 4294967296), t4[15 + (i2 + 64 >>> 9 << 4)] = e2, n4.sigBytes = 4 * t4.length, this._process(), this._hash;
      }, clone: function() {
        var r4 = o.clone.call(this);
        return r4._hash = this._hash.clone(), r4;
      } });
      n3.SHA256 = o._createHelper(l), n3.HmacSHA256 = o._createHmacHelper(l);
    })(Math), e.SHA256);
  }, 477: function() {
  } }, n = {};
  function t(e) {
    var i = n[e];
    if (void 0 !== i) return i.exports;
    var o = n[e] = { exports: {} };
    return r[e].call(o.exports, o, o.exports, t), o.exports;
  }
  t.n = function(r2) {
    var n2 = r2 && r2.__esModule ? function() {
      return r2.default;
    } : function() {
      return r2;
    };
    return t.d(n2, { a: n2 }), n2;
  }, t.cw = function(r2) {
    var n2;
    return function() {
      if (r2) {
        var t2 = r2;
        r2 = 0, n2 = { exports: {} }, t2.call(n2.exports, n2, n2.exports);
      }
      return n2.exports;
    };
  }, t.d = function(r2, n2) {
    for (var e in n2) t.o(n2, e) && !t.o(r2, e) && Object.defineProperty(r2, e, { enumerable: true, get: n2[e] });
  }, t.g = (function() {
    if ("object" == typeof globalThis) return globalThis;
    try {
      return this || new Function("return this")();
    } catch (r2) {
      if ("object" == typeof window) return window;
    }
  })(), t.o = function(r2, n2) {
    return Object.prototype.hasOwnProperty.call(r2, n2);
  }, (function() {
    "use strict";
    var r2 = t.cw(function() {
      function r3(r4) {
        var n4 = this.constructor;
        return this.then(function(t2) {
          return n4.resolve(r4()).then(function() {
            return t2;
          });
        }, function(t2) {
          return n4.resolve(r4()).then(function() {
            return n4.reject(t2);
          });
        });
      }
      function n3(r4) {
        return new this(function(n4, t2) {
          if (!r4 || void 0 === r4.length) return t2(new TypeError(typeof r4 + " " + r4 + " is not iterable(cannot read property Symbol(Symbol.iterator))"));
          var e3 = Array.prototype.slice.call(r4);
          if (0 === e3.length) return n4([]);
          var i3 = e3.length;
          function o3(r5, t3) {
            if (t3 && ("object" == typeof t3 || "function" == typeof t3)) {
              var u4 = t3.then;
              if ("function" == typeof u4) return void u4.call(t3, function(n5) {
                o3(r5, n5);
              }, function(t4) {
                e3[r5] = { status: "rejected", reason: t4 }, 0 === --i3 && n4(e3);
              });
            }
            e3[r5] = { status: "fulfilled", value: t3 }, 0 === --i3 && n4(e3);
          }
          for (var u3 = 0; u3 < e3.length; u3++) o3(u3, e3[u3]);
        });
      }
      function e2(r4, n4) {
        this.name = "AggregateError", this.errors = r4, this.message = n4 || "";
      }
      function i2(r4) {
        var n4 = this;
        return new n4(function(t2, i3) {
          if (!r4 || void 0 === r4.length) return i3(new TypeError("Promise.any accepts an array"));
          var o3 = Array.prototype.slice.call(r4);
          if (0 === o3.length) return i3();
          for (var u3 = [], a3 = 0; a3 < o3.length; a3++) try {
            n4.resolve(o3[a3]).then(t2).catch(function(r5) {
              u3.push(r5), u3.length === o3.length && i3(new e2(u3, "All promises were rejected"));
            });
          } catch (r5) {
            i3(r5);
          }
        });
      }
      e2.prototype = Error.prototype;
      var o2 = setTimeout;
      function u2(r4) {
        return Boolean(r4 && void 0 !== r4.length);
      }
      function a2() {
      }
      function f2(r4) {
        if (!(this instanceof f2)) throw new TypeError("Promises must be constructed via new");
        if ("function" != typeof r4) throw new TypeError("not a function");
        this._state = 0, this._handled = false, this._value = void 0, this._deferreds = [], y2(r4, this);
      }
      function c2(r4, n4) {
        for (; 3 === r4._state; ) r4 = r4._value;
        0 !== r4._state ? (r4._handled = true, f2._immediateFn(function() {
          var t2 = 1 === r4._state ? n4.onFulfilled : n4.onRejected;
          if (null !== t2) {
            var e3;
            try {
              e3 = t2(r4._value);
            } catch (r5) {
              return void v2(n4.promise, r5);
            }
            l2(n4.promise, e3);
          } else (1 === r4._state ? l2 : v2)(n4.promise, r4._value);
        })) : r4._deferreds.push(n4);
      }
      function l2(r4, n4) {
        try {
          if (n4 === r4) throw new TypeError("A promise cannot be resolved with itself.");
          if (n4 && ("object" == typeof n4 || "function" == typeof n4)) {
            var t2 = n4.then;
            if (n4 instanceof f2) return r4._state = 3, r4._value = n4, void d2(r4);
            if ("function" == typeof t2) return void y2((e3 = t2, i3 = n4, function() {
              e3.apply(i3, arguments);
            }), r4);
          }
          r4._state = 1, r4._value = n4, d2(r4);
        } catch (n5) {
          v2(r4, n5);
        }
        var e3, i3;
      }
      function v2(r4, n4) {
        r4._state = 2, r4._value = n4, d2(r4);
      }
      function d2(r4) {
        2 === r4._state && 0 === r4._deferreds.length && f2._immediateFn(function() {
          r4._handled || f2._unhandledRejectionFn(r4._value);
        });
        for (var n4 = 0, t2 = r4._deferreds.length; n4 < t2; n4++) c2(r4, r4._deferreds[n4]);
        r4._deferreds = null;
      }
      function s2(r4, n4, t2) {
        this.onFulfilled = "function" == typeof r4 ? r4 : null, this.onRejected = "function" == typeof n4 ? n4 : null, this.promise = t2;
      }
      function y2(r4, n4) {
        var t2 = false;
        try {
          r4(function(r5) {
            t2 || (t2 = true, l2(n4, r5));
          }, function(r5) {
            t2 || (t2 = true, v2(n4, r5));
          });
        } catch (r5) {
          if (t2) return;
          t2 = true, v2(n4, r5);
        }
      }
      f2.prototype.catch = function(r4) {
        return this.then(null, r4);
      }, f2.prototype.then = function(r4, n4) {
        var t2 = new this.constructor(a2);
        return c2(this, new s2(r4, n4, t2)), t2;
      }, f2.prototype.finally = r3, f2.all = function(r4) {
        return new f2(function(n4, t2) {
          if (!u2(r4)) return t2(new TypeError("Promise.all accepts an array"));
          var e3 = Array.prototype.slice.call(r4);
          if (0 === e3.length) return n4([]);
          var i3 = e3.length;
          function o3(r5, u3) {
            try {
              if (u3 && ("object" == typeof u3 || "function" == typeof u3)) {
                var a4 = u3.then;
                if ("function" == typeof a4) return void a4.call(u3, function(n5) {
                  o3(r5, n5);
                }, t2);
              }
              e3[r5] = u3, 0 === --i3 && n4(e3);
            } catch (r6) {
              t2(r6);
            }
          }
          for (var a3 = 0; a3 < e3.length; a3++) o3(a3, e3[a3]);
        });
      }, f2.any = i2, f2.allSettled = n3, f2.resolve = function(r4) {
        return r4 && "object" == typeof r4 && r4.constructor === f2 ? r4 : new f2(function(n4) {
          n4(r4);
        });
      }, f2.reject = function(r4) {
        return new f2(function(n4, t2) {
          t2(r4);
        });
      }, f2.race = function(r4) {
        return new f2(function(n4, t2) {
          if (!u2(r4)) return t2(new TypeError("Promise.race accepts an array"));
          for (var e3 = 0, i3 = r4.length; e3 < i3; e3++) f2.resolve(r4[e3]).then(n4, t2);
        });
      }, f2._immediateFn = "function" == typeof setImmediate && function(r4) {
        setImmediate(r4);
      } || function(r4) {
        o2(r4, 0);
      }, f2._unhandledRejectionFn = function(r4) {
        "undefined" != typeof console && console && console.warn("Possible Unhandled Promise Rejection:", r4);
      };
      var m2 = (function() {
        if ("undefined" != typeof self) return self;
        if ("undefined" != typeof window) return window;
        if (void 0 !== t.g) return t.g;
        throw new Error("unable to locate global object");
      })();
      "function" != typeof m2.Promise ? m2.Promise = f2 : (m2.Promise.prototype.finally || (m2.Promise.prototype.finally = r3), m2.Promise.allSettled || (m2.Promise.allSettled = n3), m2.Promise.any || (m2.Promise.any = i2));
    });
    r2();
    var n2 = "rdt_cid", e = "https://alb.reddit.com/rp.gif", i = "https://alb.reddit.com/rp", o = "https://ads.reddit.com", u = "https://www.redditstatic.com/campaign-management/", a = "_rdt_cid", f = "_rdt_em", c = "_rdt_pn", l = "_rdt_uuid", v = ":", d = "reddit", s = "gtm", y = "init", m = "enableFirstPartyCookies", p = "track", h = "disableFirstPartyCookies", b = "value", w = "valueDecimal", g = "transactionId", S = "orderId", E = "customEventName", T = "products", O = "conversionId", _ = ["itemCount", "value", "valueDecimal", "currency", "transactionId", "orderId", "customEventName", "products", "conversionId"], A = ["itemCount", "value", "valueDecimal", "currency", "transactionId", "orderId"], j = 5e3, I = 50, N = { TRIGGER_TYPE: { CLICK: "CLICK", URL: "URL" }, TRIGGER_SELECTOR_TYPE: { CLICK_CSS: "CLICK_CSS", CLICK_TEXT: "CLICK_TEXT", URL_CONTAINS: "URL_CONTAINS", URL_EXACT: "URL_EXACT", CSS: "METADATA_CSS", TEXT: "METADATA_TEXT" }, METADATA_EXTRACTOR_TYPE: { FIXED: "FIXED", SELECTOR: "SELECTOR" } }, x = 0.05, C = 0.25, P = 500, k = 1e4, R = ["support", "help", "contact", "info", "admin", "sales", "billing", "careers", "webmaster", "helpdesk", "inquiry", "marketing", "pr", "feedback"], M = '[class*="email"], [id*="email"], [aria-label*="email"], [name*="email"], [title*="email"]', U = ":", G = 5, F = ",", L = "~", D = "|", z = { LEGACY_COOKIE: 175, INPUT_ELEMENT_WITH_TYPE: 400, INPUT_ELEMENT_WITH_AUTOCOMPLETE: 300, INPUT_ELEMENT: 200, HIGH_LIKELIHOOD: 150, REMAINING_ELEMENT: 100 }, $ = { t: 0.05, i: 0.25, u: 500, l: 1e4, h: 5, S: "|", T: "~", O: ["terms", "privacy", "policy"], _: '[class*="phone-number"], [class*="phone"], [id*="phone-number"], [id*="phone"], [aria-label*="phone-number"], [aria-label*="phone"], [name*="phone-number"], [name*="phone"], [title*="phone-number"], [title*="phone"], [type="tel"]', A: ["2fa", "otp", "verify", "verification", "challenge", "security", "authenticate", "authentication", "two-factor", "one-time-password"], j: ["phone", "contact", "support", "customer", "service"] }, Z = "0000000000000000000000000000000000000000000000000000000000000000", H = "0000000000000000000000000000000000000000000000000000000000000001", X = "0000000000000000000000000000000000000000000000000000000000000002";
    function B(r3) {
      return !!r3 && r3 !== Z && r3 !== H;
    }
    function K(r3) {
      return !!r3 && r3 !== X && r3 !== H;
    }
    var J = ["phone_number", "external_id", "lead_ids"], W = ["custom_event_name", "item_count", "value_decimal", "transaction_id", "order_id", "conversion_id", "phone_number", "external_id", "lead_ids"], Y = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g;
    function q(r3) {
      return r3.replace(Y, "");
    }
    function V(r3, n3) {
      return Boolean(r3 && -1 !== r3.indexOf(n3));
    }
    function Q() {
      return self && self.crypto && "function" == typeof self.crypto.randomUUID ? self.crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(r3) {
        var n3 = 16 * Math.random() | 0;
        return ("x" === r3 ? n3 : 3 & n3 | 8).toString(16);
      });
    }
    var rr = /^[a-f0-9]{64}$/i;
    function nr(r3) {
      if (-1 === r3.indexOf(L) && -1 === r3.indexOf(D)) {
        for (var n3 = r3.split(F), t2 = [], e2 = 0; e2 < n3.length; e2++) {
          var i2 = n3[e2];
          i2 && 64 === i2.length && rr.test(i2) && t2.push(z.LEGACY_COOKIE + L + i2);
        }
        return t2.join(D);
      }
      for (var o2 = [], u2 = r3.split(D), a2 = 0; a2 < u2.length; a2++) {
        var f2 = u2[a2];
        if (!f2) return "";
        var c2 = f2.split(L);
        if (2 !== c2.length || !c2[0] || !c2[1] || isNaN(Number(c2[0]))) return "";
        64 === c2[1].length && rr.test(c2[1]) && o2.push(f2);
      }
      return o2.join(D);
    }
    function tr() {
      return r3 = Q(), (/* @__PURE__ */ new Date()).getTime() + "." + r3;
      var r3;
    }
    function er() {
      try {
        return "string" == typeof document.cookie;
      } catch (r3) {
        return false;
      }
    }
    function ir() {
      try {
        return document.cookie;
      } catch (r3) {
        return "";
      }
    }
    function or(r3) {
      for (var n3 = ir().split(";"), t2 = 0; t2 < n3.length; t2++) {
        var e2 = n3[t2].split("=");
        if (e2.length > 1) {
          var i2 = q(e2[0]), o2 = e2[1];
          if (i2 === r3 && o2.length) return o2;
        }
      }
      return null;
    }
    function ur() {
      var r3, n3, t2, e2 = "config" in rdt ? rdt.config.em : void 0, i2 = "config" in rdt ? rdt.config.auto_em : void 0, o2 = or(f), u2 = !!e2, a2 = !!i2;
      if (!!o2 && o2) {
        var c2 = o2.split(U);
        1 == c2.length ? n3 = o2 : 2 == c2.length && (n3 = c2[0], t2 = c2[1] ? nr(c2[1]) : void 0);
      }
      if (rdt.config = null !== (r3 = rdt.config) && void 0 !== r3 ? r3 : {}, n3 && !u2 && (rdt.emailFromCookie = true, rdt.config.em = n3), t2 && !a2 && (rdt.autoEmailsFromCookie = true, rdt.config.auto_em = t2), rdt.config.em || rdt.config.auto_em) {
        var l2;
        if (rdt.config.em && (l2 = rdt.config.em), rdt.config.auto_em) {
          var v2 = nr(rdt.config.auto_em);
          rdt.config.auto_em = v2, l2 = (l2 || "") + U + v2;
        }
        cr(f, null != l2 ? l2 : "", 90);
      }
    }
    function ar() {
      var r3;
      rdt.config = null !== (r3 = rdt.config) && void 0 !== r3 ? r3 : {};
      var n3 = or(c);
      if (n3) {
        var t2 = "config" in rdt ? rdt.config.pn : null, e2 = "config" in rdt ? rdt.config.auto_pn : null, i2 = n3.split(":");
        if (2 == i2.length) {
          var o2 = i2[0], u2 = i2[1];
          o2 && !t2 && (rdt.phoneNumberFromCookie = true, rdt.config.pn = o2), u2 && !e2 && (rdt.autoPhoneNumbersFromCookie = true, rdt.config.auto_pn = u2);
        }
      }
      if (rdt.config.pn || rdt.config.auto_pn) {
        var a2, f2, l2 = (null !== (a2 = rdt.config.pn) && void 0 !== a2 ? a2 : "") + ":" + (null !== (f2 = rdt.config.auto_pn) && void 0 !== f2 ? f2 : "");
        cr(c, l2, 90);
      }
    }
    function fr(r3, n3, t2, e2) {
      var i2 = r3 + "=" + n3 + ";domain=." + t2 + ";expires=" + e2 + ";path=/;samesite=strict";
      "https:" === window.location.protocol && (i2 += ";secure");
      try {
        return document.cookie = i2, document.cookie.indexOf(r3 + "=" + n3) >= 0;
      } catch (r4) {
        return false;
      }
    }
    function cr(r3, n3, t2) {
      if (false !== rdt.enableFirstPartyCookies) {
        var e2 = /* @__PURE__ */ new Date(), i2 = 24 * t2 * 60 * 60;
        e2.setTime(e2.getTime() + 1e3 * i2);
        var o2 = e2.toUTCString(), u2 = window.location.hostname;
        lr(r3, u2 = "." == u2.slice(-1) ? u2.slice(0, -1) : u2);
        var a2, f2 = u2.split(".");
        if (1 == f2.length || (a2 = f2[f2.length - 1], "" + Number(a2) === a2)) return fr(r3, n3, u2, o2), u2;
        for (u2 = f2.pop(), u2 = f2.pop() + "." + u2; !fr(r3, n3, u2, o2) && f2.length; ) u2 = f2.pop() + "." + u2;
        return u2;
      }
    }
    function lr(r3, n3) {
      for (var t2 = (n3 = n3 || window.location.hostname).split("."); fr(r3, "", t2.join("."), "Thu, 01 Jan 1970 00:00:00 GMT") && t2.length; ) t2.shift();
      return t2.join(".");
    }
    var vr = t(9), dr = t.n(vr), sr = t(956), yr = t.n(sr);
    function mr(r3) {
      return mr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(r4) {
        return typeof r4;
      } : function(r4) {
        return r4 && "function" == typeof Symbol && r4.constructor === Symbol && r4 !== Symbol.prototype ? "symbol" : typeof r4;
      }, mr(r3);
    }
    function pr(r3) {
      return "string" == typeof r3 && (r3 = parseFloat(r3)), "number" == typeof r3 && !isNaN(r3) && isFinite(r3);
    }
    function hr(r3) {
      return "string" == typeof r3;
    }
    function br(r3) {
      return "[object Array]" === Object.prototype.toString.call(r3);
    }
    function wr(r3) {
      return "object" === mr(r3) && null !== r3;
    }
    function gr(r3) {
      return wr(r3) || hr(r3);
    }
    function Sr(r3) {
      return Boolean(r3) ? String(r3) : "";
    }
    function Er(r3) {
      return hr(r3) ? r3 : "";
    }
    function Tr(r3) {
      return "number" == typeof r3 && isFinite(r3) ? String(r3) : Er(r3);
    }
    function Or(r3) {
      return wr(r3) ? r3 : {};
    }
    function _r(r3, n3) {
      var t2 = "undefined" != typeof Symbol && r3[Symbol.iterator] || r3["@@iterator"];
      if (!t2) {
        if (Array.isArray(r3) || (t2 = (function(r4, n4) {
          if (r4) {
            if ("string" == typeof r4) return Ar(r4, n4);
            var t3 = {}.toString.call(r4).slice(8, -1);
            return "Object" === t3 && r4.constructor && (t3 = r4.constructor.name), "Map" === t3 || "Set" === t3 ? Array.from(r4) : "Arguments" === t3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t3) ? Ar(r4, n4) : void 0;
          }
        })(r3)) || n3 && r3 && "number" == typeof r3.length) {
          t2 && (r3 = t2);
          var e2 = 0, i2 = function() {
          };
          return { s: i2, n: function() {
            return e2 >= r3.length ? { done: true } : { done: false, value: r3[e2++] };
          }, e: function(r4) {
            throw r4;
          }, f: i2 };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var o2, u2, a2 = true;
      return { s: function() {
        t2 = t2.call(r3);
      }, n: function() {
        a2 = true;
        var r4 = t2.next();
        return r4.done ? { done: true } : { value: r4.value, done: a2 = false };
      }, e: function(r4) {
        o2 = true, u2 = r4;
      }, f: function() {
        try {
          a2 || null == t2.return || t2.return();
        } finally {
          if (o2) throw u2;
        }
      } };
    }
    function Ar(r3, n3) {
      (null == n3 || n3 > r3.length) && (n3 = r3.length);
      for (var t2 = 0, e2 = Array(n3); t2 < n3; t2++) e2[t2] = r3[t2];
      return e2;
    }
    var jr = "<AAID-HERE>", Ir = "<EMAIL-HERE>", Nr = "<PHONE-NUMBER-HERE>", xr = "<EXTERNAL-ID-HERE>", Cr = "<IDFA-HERE>", Pr = ["ext", "x", "anexo", "#", "poste", "int"], kr = function(r3, n3) {
      return r3.split(n3).join("");
    }, Rr = function(r3, n3) {
      return r3.length == n3 && !isNaN(Number("0x" + r3));
    }, Mr = function(r3) {
      var n3 = kr(r3, "-");
      return Rr(n3, 32) && "00000000000000000000000000000000" !== n3;
    };
    function Ur(r3) {
      var n3, t2;
      if (r3 === Ir) return H;
      var e2 = r3.split("@");
      if (2 != e2.length) return "";
      var i2 = null !== (n3 = e2[0]) && void 0 !== n3 ? n3 : "";
      return e2[0] = null !== (t2 = kr(i2, ".").split("+")[0]) && void 0 !== t2 ? t2 : "", e2.join("@").toLowerCase();
    }
    "undefined" != typeof window && (window.redditNormalizeEmail = Ur);
    var Gr = function(r3) {
      return r3;
    };
    function Fr(r3) {
      if (r3 === Nr) return H;
      var n3 = "";
      (r3 = r3.trim()).length > 0 && "+" === r3[0] && (n3 = "+", r3 = r3.substring(1)), r3 = r3.toLowerCase();
      var t2, e2 = _r(Pr);
      try {
        for (e2.s(); !(t2 = e2.n()).done; ) {
          var i2 = t2.value, o2 = r3.indexOf(i2);
          if (-1 !== o2) {
            r3 = r3.substring(0, o2);
            break;
          }
        }
      } catch (r4) {
        e2.e(r4);
      } finally {
        e2.f();
      }
      var u2, a2 = n3, f2 = _r(r3);
      try {
        for (f2.s(); !(u2 = f2.n()).done; ) {
          var c2 = u2.value;
          c2 >= "0" && c2 <= "9" && (a2 += c2);
        }
      } catch (r4) {
        f2.e(r4);
      } finally {
        f2.f();
      }
      return a2;
    }
    var Lr = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, Dr = /^(?:\+)?\d{4,18}$/;
    function zr(r3) {
      return r3 === Ir || Lr.test(r3);
    }
    function $r(r3) {
      return r3 === H || Dr.test(r3);
    }
    function Zr(r3) {
      return Rr(r3, 64);
    }
    function Hr(r3) {
      return true;
    }
    var Xr = ["aaid", "email", "phoneNumber", "externalId", "idfa", "conversionId"], Br = function(r3) {
      for (var n3 = 0; n3 < Xr.length; n3++) if (r3 === Xr[n3]) return true;
      return false;
    }, Kr = { aaid: function(r3) {
      return r3 === jr ? H : r3.toLowerCase();
    }, email: Ur, phoneNumber: Fr, externalId: function(r3) {
      return r3 === xr ? H : Gr(r3);
    }, idfa: function(r3) {
      return r3 === Cr ? H : r3.toUpperCase();
    }, conversionId: Gr }, Jr = { aaid: function(r3) {
      return r3 === jr || Mr(r3);
    }, email: zr, phoneNumber: $r, externalId: Hr, idfa: function(r3) {
      return r3 === Cr || Mr(r3);
    }, conversionId: Hr }, Wr = ["phoneNumber", "externalId", "conversionId"], Yr = function(r3, n3) {
      if ("number" != typeof r3) return r3;
      for (var t2 = 0; t2 < Wr.length; t2++) if (n3 === Wr[t2]) return Tr(r3);
      return r3;
    };
    function qr(r3, n3) {
      if (!(r3 = Yr(r3, n3)) || "string" != typeof r3 || !Br(n3)) return "";
      if (Zr(r3)) return r3.toLowerCase();
      if (!(0, Jr[n3])(r3)) return "email" === n3 ? Z : "";
      var t2 = (0, Kr[n3])(r3);
      return t2 === H ? t2 : yr().stringify(dr()(t2));
    }
    function Vr(r3, n3) {
      if (!(r3 = Yr(r3, n3)) || "string" != typeof r3 || !Br(n3)) return "";
      if (Zr(r3)) return r3.toLowerCase();
      var t2 = (0, Kr[n3])(r3);
      return (0, Jr[n3])(t2) ? t2 === H ? H : yr().stringify(dr()(t2)) : "email" === n3 ? Z : "phoneNumber" === n3 ? X : "";
    }
    var Qr = "undefined" != typeof window && window.console ? window.console : {}, rn = { error: "Reddit Pixel Error", warn: "Reddit Pixel Warning", info: "Reddit Pixel Info" }, nn = function(r3) {
      return function(n3) {
        window.rdt && window.rdt.debug && r3 in Qr && r3 in rn && Qr[r3](rn[r3] + ":" + n3);
      };
    }, tn = { error: nn("error"), warn: nn("warn"), info: nn("info") };
    function en(r3) {
      "undefined" != typeof window && "postMessage" in window && postMessage(r3, "*");
    }
    function on(r3) {
      if (r3.origin === o && "MOUNT_EST" === r3.data && r3.source === window.opener) {
        try {
          un();
        } catch (r4) {
          console.error("Failed to inject EST script. Error: ", r4);
        }
        removeEventListener("message", on);
      }
    }
    function un() {
      fetch(o + "/public/estManifest").then(function(r3) {
        return r3.json();
      }).then(function(r3) {
        var n3 = r3.assets;
        fetch(u + n3["estStyles.css"]).then(function(r4) {
          r4.text().then(function(r5) {
            var n4 = document.createElement("style");
            n4.innerText = r5, document.head.append(n4);
          });
        });
        var t2 = document.createElement("script");
        t2.src = u + n3["estStyles.js"];
        var e2 = document.createElement("script");
        e2.src = u + n3["eventSetupTool.js"], document.body.append(t2, e2);
      });
    }
    function an() {
      window.location.search.indexOf("reddit_open_est=true") > -1 && !window.opener && "append" in document.body ? un() : null !== window.opener && void 0 !== window.opener && "postMessage" in window.opener != false && "append" in document.body != false && (window.opener.postMessage("PIXEL_READY", o), window.addEventListener("message", on));
    }
    function fn(r3, n3) {
      var t2 = "undefined" != typeof Symbol && r3[Symbol.iterator] || r3["@@iterator"];
      if (!t2) {
        if (Array.isArray(r3) || (t2 = (function(r4, n4) {
          if (r4) {
            if ("string" == typeof r4) return cn(r4, n4);
            var t3 = {}.toString.call(r4).slice(8, -1);
            return "Object" === t3 && r4.constructor && (t3 = r4.constructor.name), "Map" === t3 || "Set" === t3 ? Array.from(r4) : "Arguments" === t3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t3) ? cn(r4, n4) : void 0;
          }
        })(r3)) || n3 && r3 && "number" == typeof r3.length) {
          t2 && (r3 = t2);
          var e2 = 0, i2 = function() {
          };
          return { s: i2, n: function() {
            return e2 >= r3.length ? { done: true } : { done: false, value: r3[e2++] };
          }, e: function(r4) {
            throw r4;
          }, f: i2 };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var o2, u2, a2 = true;
      return { s: function() {
        t2 = t2.call(r3);
      }, n: function() {
        a2 = true;
        var r4 = t2.next();
        return r4.done ? { done: true } : { value: r4.value, done: a2 = false };
      }, e: function(r4) {
        o2 = true, u2 = r4;
      }, f: function() {
        try {
          a2 || null == t2.return || t2.return();
        } finally {
          if (o2) throw u2;
        }
      } };
    }
    function cn(r3, n3) {
      (null == n3 || n3 > r3.length) && (n3 = r3.length);
      for (var t2 = 0, e2 = Array(n3); t2 < n3; t2++) e2[t2] = r3[t2];
      return e2;
    }
    var ln = function(r3, n3, t2) {
      r3 in t2 && (n3[r3] = t2[r3]);
    }, vn = function(r3, n3, t2) {
      if (r3 in t2) {
        var e2 = mn(r3);
        e2 && e2(t2[r3]) && (n3[r3] = t2[r3]);
      }
    }, dn = function(r3) {
      if (b in r3) {
        var n3 = r3[b], t2 = rdt.useDecimalCurrencyValues ? w : b;
        rdt.useDecimalCurrencyValues && delete r3[b], r3[t2] = n3;
      }
      r3[g] = Tr(r3[g]);
      var e2 = Tr(r3[S]);
      r3[S] = e2.slice(0, 100), O in r3 && (r3[O] = qr(r3[O], O));
      var i2 = E;
      r3[i2] = (function(r4) {
        if (!r4) return "";
        var n4 = 0, t3 = 0, e3 = r4.length;
        for (; n4 < e3 && t3 < 128; ) {
          var i3 = r4.charCodeAt(n4);
          if (t3 += 1, n4 += 1, i3 >= 55296 && i3 <= 56319 && n4 < e3) 56320 == (64512 & r4.charCodeAt(n4)) && (n4 += 1);
        }
        return r4.slice(0, n4);
      })(r3[i2]);
      var o2 = T;
      r3[o2] = sn(r3[o2]);
      var u2, a2 = {}, f2 = fn(_);
      try {
        for (f2.s(); !(u2 = f2.n()).done; ) {
          var c2 = u2.value;
          a2[c2] = c2 in r3 ? r3[c2] : "";
        }
      } catch (r4) {
        f2.e(r4);
      } finally {
        f2.f();
      }
      return a2;
    }, sn = function(r3) {
      if (!r3) return "";
      if (hr(r3)) try {
        r3 = JSON.parse(r3);
      } catch (r4) {
        return "";
      }
      br(r3) || (r3 = [r3]);
      for (var n3 = [], t2 = 0; t2 < r3.length; t2++) {
        var e2 = r3[t2], i2 = {};
        e2.id && (pr(e2.id) ? i2.id = e2.id.toString() : hr(e2.id) && (i2.id = e2.id));
        var o2 = Tr(e2.itemGroupId);
        for (var u2 in o2 && (i2.itemGroupId = o2), e2.name && hr(e2.name) && (i2.name = e2.name), e2.category && hr(e2.category) && (i2.category = e2.category), e2.quantity && pr(e2.quantity) && (i2.quantity = e2.quantity), e2.itemPrice && pr(e2.itemPrice) && (i2.itemPrice = e2.itemPrice), i2) {
          n3.push(i2);
          break;
        }
      }
      return 0 !== n3.length ? JSON.stringify(n3) : "";
    };
    function yn(r3) {
      return (br(r3) ? r3 : [r3]).map(function(r4) {
        return q(Tr(r4)).slice(0, 100);
      }).filter(function(r4) {
        return "" !== r4;
      }).slice(0, 10);
    }
    var mn = function(r3) {
      return { products: gr }[r3];
    };
    function pn(r3) {
      return r3 ? gn(r3) || Sn(r3) ? (r3.value || "").trim() : En(r3) ? -1 === r3.selectedIndex ? "" : ((null === (n3 = r3.options[r3.selectedIndex]) || void 0 === n3 ? void 0 : n3.text) || "").trim() : (r3.textContent || "").trim() : "";
      var n3;
    }
    function hn(r3) {
      return r3 ? gn(r3) || Sn(r3) ? (r3.value || "").trim() : En(r3) ? -1 === r3.selectedIndex ? "" : ((null === (n3 = r3.options[r3.selectedIndex]) || void 0 === n3 ? void 0 : n3.text) || "").trim() : (r3.innerText || r3.textContent || "").trim() : "";
      var n3;
    }
    var bn = ["altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "animation", "audio", "canvas", "circle", "clipPath", "color-profile", "cursor", "defs", "discard", "ellipse", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignObject", "g", "glyph", "glyphRef", "handler", "hkern", "iframe", "image", "line", "linearGradient", "listener", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "prefetch", "radialGradient", "rect", "script", "set", "solidColor", "stop", "style", "svg", "switch", "symbol", "tbreak", "textPath", "tref", "unknown", "use", "video", "view", "vkern"];
    function wn(r3) {
      return r3 && r3.tagName ? r3.tagName.toLowerCase() : "";
    }
    function gn(r3) {
      return "input" === wn(r3);
    }
    function Sn(r3) {
      return "textarea" === wn(r3);
    }
    function En(r3) {
      return "select" === wn(r3);
    }
    function Tn(r3) {
      return "script" === wn(r3);
    }
    function On(r3) {
      return "style" === wn(r3);
    }
    function _n(r3) {
      var n3 = wn(r3);
      return -1 !== bn.indexOf(n3);
    }
    function An(r3, n3) {
      var t2 = "undefined" != typeof Symbol && r3[Symbol.iterator] || r3["@@iterator"];
      if (!t2) {
        if (Array.isArray(r3) || (t2 = (function(r4, n4) {
          if (r4) {
            if ("string" == typeof r4) return jn(r4, n4);
            var t3 = {}.toString.call(r4).slice(8, -1);
            return "Object" === t3 && r4.constructor && (t3 = r4.constructor.name), "Map" === t3 || "Set" === t3 ? Array.from(r4) : "Arguments" === t3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t3) ? jn(r4, n4) : void 0;
          }
        })(r3)) || n3 && r3 && "number" == typeof r3.length) {
          t2 && (r3 = t2);
          var e2 = 0, i2 = function() {
          };
          return { s: i2, n: function() {
            return e2 >= r3.length ? { done: true } : { done: false, value: r3[e2++] };
          }, e: function(r4) {
            throw r4;
          }, f: i2 };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var o2, u2, a2 = true;
      return { s: function() {
        t2 = t2.call(r3);
      }, n: function() {
        a2 = true;
        var r4 = t2.next();
        return r4.done ? { done: true } : { value: r4.value, done: a2 = false };
      }, e: function(r4) {
        o2 = true, u2 = r4;
      }, f: function() {
        try {
          a2 || null == t2.return || t2.return();
        } finally {
          if (o2) throw u2;
        }
      } };
    }
    function jn(r3, n3) {
      (null == n3 || n3 > r3.length) && (n3 = r3.length);
      for (var t2 = 0, e2 = Array(n3); t2 < n3; t2++) e2[t2] = r3[t2];
      return e2;
    }
    var In, Nn = N.METADATA_EXTRACTOR_TYPE, xn = N.TRIGGER_SELECTOR_TYPE, Cn = N.TRIGGER_TYPE;
    function Pn(r3, n3) {
      var t2 = Rn(r3.metadata, "ITEM_COUNT"), e2 = Rn(r3.metadata, "VALUE"), i2 = Rn(r3.metadata, "CURRENCY");
      return { metadataArgs: kn({ itemCount: Un(Mn(t2)), value: Un(Mn(e2)), currency: Mn(i2), triggerId: n3.id, customEventName: r3.eventConfigName }), method: p, eventName: r3.trackingType };
    }
    function kn(r3) {
      for (var n3 in r3) r3.hasOwnProperty(n3) && void 0 === r3[n3] && delete r3[n3];
      return r3;
    }
    function Rn(r3, n3) {
      if (r3) {
        var t2, e2 = An(r3);
        try {
          for (e2.s(); !(t2 = e2.n()).done; ) {
            var i2 = t2.value;
            if (i2.metadataType === n3) return i2;
          }
        } catch (r4) {
          e2.e(r4);
        } finally {
          e2.f();
        }
      }
    }
    function Mn(r3) {
      if (r3) {
        if (r3.metadataExtractorType === Nn.FIXED) return r3.metadataFixedValue;
        if (r3.metadataExtractorType === Nn.SELECTOR && r3.metadataSelectorType === xn.CSS) {
          var n3 = document.querySelector(r3.metadataSelectorValue);
          if (n3) return pn(n3);
        }
      }
    }
    function Un(r3) {
      return r3 && "string" == typeof r3 ? r3.replace(/[^0-9\.]/gi, "") : r3;
    }
    function Gn(r3) {
      return !(!r3.triggers || 0 === r3.triggers.length) && r3.triggers[0].triggerType === Cn.CLICK;
    }
    function Fn(r3) {
      return !(!r3.triggers || 0 === r3.triggers.length) && r3.triggers[0].triggerType === Cn.URL;
    }
    function Ln(r3, n3) {
      var t2 = "undefined" != typeof Symbol && r3[Symbol.iterator] || r3["@@iterator"];
      if (!t2) {
        if (Array.isArray(r3) || (t2 = (function(r4, n4) {
          if (r4) {
            if ("string" == typeof r4) return Dn(r4, n4);
            var t3 = {}.toString.call(r4).slice(8, -1);
            return "Object" === t3 && r4.constructor && (t3 = r4.constructor.name), "Map" === t3 || "Set" === t3 ? Array.from(r4) : "Arguments" === t3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t3) ? Dn(r4, n4) : void 0;
          }
        })(r3)) || n3 && r3 && "number" == typeof r3.length) {
          t2 && (r3 = t2);
          var e2 = 0, i2 = function() {
          };
          return { s: i2, n: function() {
            return e2 >= r3.length ? { done: true } : { done: false, value: r3[e2++] };
          }, e: function(r4) {
            throw r4;
          }, f: i2 };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var o2, u2, a2 = true;
      return { s: function() {
        t2 = t2.call(r3);
      }, n: function() {
        a2 = true;
        var r4 = t2.next();
        return r4.done ? { done: true } : { value: r4.value, done: a2 = false };
      }, e: function(r4) {
        o2 = true, u2 = r4;
      }, f: function() {
        try {
          a2 || null == t2.return || t2.return();
        } finally {
          if (o2) throw u2;
        }
      } };
    }
    function Dn(r3, n3) {
      (null == n3 || n3 > r3.length) && (n3 = r3.length);
      for (var t2 = 0, e2 = Array(n3); t2 < n3; t2++) e2[t2] = r3[t2];
      return e2;
    }
    function zn() {
      In = document.body.querySelectorAll("*");
    }
    function $n(r3) {
      zn();
      for (var n3 = 0; n3 < r3.length; n3++) {
        var t2 = r3[n3];
        if (t2) {
          var e2 = null !== t2.target, i2 = document.body.contains(t2.target);
          if (!e2 || !i2) {
            Hn(t2);
            var o2 = Zn(t2.config, t2.trigger);
            r3[n3] = o2;
          }
        }
      }
    }
    function Zn(r3, n3) {
      var t2 = Xn(n3);
      function e2(t3) {
        var e3 = Pn(r3, n3);
        window.rdt.sendEvent(e3.method, e3.eventName, e3.metadataArgs);
      }
      return null !== t2 && t2.addEventListener("click", e2, true), { config: r3, trigger: n3, listener: e2, target: t2 };
    }
    function Hn(r3) {
      try {
        r3.target && r3.target.removeEventListener("click", r3.listener, true);
      } catch (r4) {
      }
    }
    function Xn(r3) {
      var n3 = null;
      if (r3.triggerSelectorType === N.TRIGGER_SELECTOR_TYPE.CLICK_CSS && (n3 = document.querySelector(r3.triggerSelectorValue)), r3.triggerSelectorType === N.TRIGGER_SELECTOR_TYPE.CLICK_TEXT && r3.triggerSelectorValue) for (var t2 = 0; t2 < In.length; t2++) {
        var e2 = In[t2];
        if (e2) {
          if (pn(e2) === r3.triggerSelectorValue.trim()) {
            n3 = e2;
            break;
          }
        }
      }
      return n3;
    }
    function Bn(r3, n3, t2) {
      if (r3 !== t2.path) return false;
      var e2 = Wn(n3);
      return t2.params.every(function(r4) {
        return -1 !== e2.indexOf(r4);
      });
    }
    function Kn(r3, n3, t2, e2) {
      for (var i2 = r3 + n3 + t2, o2 = [], u2 = 0; u2 < e2.keywords.length; u2++) {
        var a2 = e2.keywords[u2];
        if (a2) {
          for (var f2 = [], c2 = i2.indexOf(a2); -1 !== c2; c2 = i2.indexOf(a2, c2 + 1)) f2.push(c2);
          if (0 === f2.length) return null;
          o2.push(f2);
        }
      }
      return o2;
    }
    function Jn(r3) {
      var n3 = (function(r4) {
        var n4 = document.createElement("a");
        return n4.href = r4, { hash: n4.hash, host: n4.host, hostname: n4.hostname, href: n4.href, origin: n4.origin, pathname: n4.pathname, port: n4.port, protocol: n4.protocol, search: n4.search };
      })(r3.triggerSelectorValue), t2 = Wn(n3.search);
      return { type: "EXACT", path: n3.pathname, params: t2 };
    }
    function Wn(r3) {
      var n3 = [];
      return r3.length > 0 && (n3 = r3.split(/[?&]/).filter(function(r4) {
        return "" !== r4;
      })), n3;
    }
    function Yn(r3, n3) {
      var t2 = "undefined" != typeof Symbol && r3[Symbol.iterator] || r3["@@iterator"];
      if (!t2) {
        if (Array.isArray(r3) || (t2 = (function(r4, n4) {
          if (r4) {
            if ("string" == typeof r4) return qn(r4, n4);
            var t3 = {}.toString.call(r4).slice(8, -1);
            return "Object" === t3 && r4.constructor && (t3 = r4.constructor.name), "Map" === t3 || "Set" === t3 ? Array.from(r4) : "Arguments" === t3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t3) ? qn(r4, n4) : void 0;
          }
        })(r3)) || n3 && r3 && "number" == typeof r3.length) {
          t2 && (r3 = t2);
          var e2 = 0, i2 = function() {
          };
          return { s: i2, n: function() {
            return e2 >= r3.length ? { done: true } : { done: false, value: r3[e2++] };
          }, e: function(r4) {
            throw r4;
          }, f: i2 };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var o2, u2, a2 = true;
      return { s: function() {
        t2 = t2.call(r3);
      }, n: function() {
        a2 = true;
        var r4 = t2.next();
        return r4.done ? { done: true } : { value: r4.value, done: a2 = false };
      }, e: function(r4) {
        o2 = true, u2 = r4;
      }, f: function() {
        try {
          a2 || null == t2.return || t2.return();
        } finally {
          if (o2) throw u2;
        }
      } };
    }
    function qn(r3, n3) {
      (null == n3 || n3 > r3.length) && (n3 = r3.length);
      for (var t2 = 0, e2 = Array(n3); t2 < n3; t2++) e2[t2] = r3[t2];
      return e2;
    }
    window.rdt.updatePageElementsList = zn, window.rdt.queryClickTriggerTarget = Xn, window.rdt.getRenderedText = pn, window.rdt.getBestAvailableText = hn;
    var Vn = location.hostname, Qn = location.pathname, rt = location.search, nt = location.hostname, tt = location.pathname, et = location.search;
    function it(r3, n3, t2, e2) {
      var i2 = r3.triggers[0];
      if (!i2) return null;
      var o2 = at(i2, n3, t2, e2), u2 = o2.hasMatched, a2 = o2.matches, f2 = o2.matcher;
      if (u2) {
        var c2 = Pn(r3, i2);
        window.rdt.sendEvent(c2.method, c2.eventName, c2.metadataArgs);
      }
      return { config: r3, hasMatched: u2, matcher: f2, matches: a2 };
    }
    function ot(r3) {
      if (Qn !== location.pathname || rt !== location.search) {
        nt = Vn, tt = Qn, et = rt, Vn = location.hostname, Qn = location.pathname, rt = location.search;
        for (var n3 = 0; n3 < r3.length; n3++) {
          var t2 = r3[n3];
          t2 && (r3[n3] = ut(t2));
        }
      }
    }
    function ut(r3) {
      var n3 = r3.config.triggers[0];
      if (!n3) return { config: r3.config, hasMatched: false, matcher: r3.matcher, matches: void 0 };
      var t2 = r3.matcher, e2 = false, i2 = void 0;
      if ("EXACT" === t2.type && (e2 = Bn(Qn, rt, t2)), "KEYWORDS" === t2.type) {
        var o2 = Kn(Vn, Qn, rt, t2);
        e2 = null !== o2, i2 = o2 || void 0;
      }
      if ((function(r4, n4, t3) {
        if (!n4) return false;
        if (!r4.hasMatched) return true;
        if ("KEYWORDS" === r4.matcher.type && t3 && r4.matches) {
          if (Qn !== tt) return true;
          for (var e3 = Qn + rt, i3 = nt + tt + et, o3 = 0; o3 < t3.length; o3++) {
            var u3 = t3[o3], a2 = r4.matches[o3];
            if (u3 && a2) {
              if (u3.length !== a2.length) return true;
              for (var f2 = 0; f2 < u3.length; f2++) {
                var c2 = u3[f2], l2 = a2[f2];
                if (void 0 !== c2 && void 0 !== l2) {
                  if (c2 !== l2) return true;
                  if (e3.substring(0, c2) !== i3.substring(0, l2)) return true;
                }
              }
            }
          }
        }
        return false;
      })(r3, e2, i2)) {
        var u2 = Pn(r3.config, n3);
        window.rdt.sendEvent(u2.method, u2.eventName, u2.metadataArgs);
      }
      return { config: r3.config, hasMatched: e2, matcher: t2, matches: i2 };
    }
    function at(r3, n3, t2, e2) {
      var i2, o2 = false, u2 = void 0;
      if (r3.triggerSelectorType === N.TRIGGER_SELECTOR_TYPE.URL_EXACT) o2 = Bn(t2, e2, i2 = Jn(r3));
      else if (r3.triggerSelectorType === N.TRIGGER_SELECTOR_TYPE.URL_CONTAINS) {
        i2 = (function(r4) {
          return { type: "KEYWORDS", keywords: JSON.parse(r4.triggerSelectorValue) };
        })(r3);
        var a2 = Kn(n3, t2, e2, i2);
        o2 = null !== a2, u2 = a2 || void 0;
      } else i2 = { type: "EXACT", path: "", params: [] };
      return { hasMatched: o2, matches: u2, matcher: i2 };
    }
    function ft(r3) {
      var n3, t2, e2 = [], i2 = r3.filter(Gn), o2 = r3.filter(Fn);
      if (0 !== i2.length && (e2 = (function(r4) {
        zn();
        var n4, t3 = [], e3 = Ln(r4);
        try {
          for (e3.s(); !(n4 = e3.n()).done; ) {
            var i3, o3 = n4.value, u3 = Ln(o3.triggers);
            try {
              for (u3.s(); !(i3 = u3.n()).done; ) {
                var a2 = i3.value;
                t3.push(Zn(o3, a2));
              }
            } catch (r5) {
              u3.e(r5);
            } finally {
              u3.f();
            }
          }
        } catch (r5) {
          e3.e(r5);
        } finally {
          e3.f();
        }
        return t3;
      })(i2), n3 = setInterval($n, j, e2)), 0 !== o2.length) {
        var u2 = (function(r4) {
          Vn = nt = location.hostname, Qn = tt = location.pathname, rt = et = location.search;
          var n4, t3 = [], e3 = Yn(r4);
          try {
            for (e3.s(); !(n4 = e3.n()).done; ) {
              var i3 = it(n4.value, Vn, Qn, rt);
              i3 && t3.push(i3);
            }
          } catch (r5) {
            e3.e(r5);
          } finally {
            e3.f();
          }
          return t3;
        })(o2);
        t2 = setInterval(ot, I, u2);
      }
      return function() {
        clearInterval(n3), clearInterval(t2), e2.forEach(Hn), e2 = [];
      };
    }
    window.rdt.matchURLTrigger = at, window.rdt.matchURLTriggerVersion = "2";
    var ct = "undefined" != typeof performance && performance && "now" in performance;
    function lt() {
      return ct ? performance.now() : Date.now();
    }
    var vt = {};
    function dt(r3) {
      r3 in vt || (vt[r3] = { cpuTime: 0, startTimestamp: void 0, lastStopTimestamp: void 0, subtaskStartTimestamp: void 0 });
    }
    function st(r3) {
      var n3 = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (r3) {
        var t2 = vt[r3];
        t2 && (t2.cpuTime = 0, t2.startTimestamp = void 0, t2.lastStopTimestamp = void 0, t2.subtaskStartTimestamp = void 0, n3 && yt(r3));
      }
    }
    function yt(r3) {
      if (r3) {
        var n3 = vt[r3];
        if (n3) {
          var t2 = lt();
          void 0 === n3.startTimestamp && (n3.startTimestamp = t2), void 0 === n3.subtaskStartTimestamp && (n3.subtaskStartTimestamp = t2);
        }
      }
    }
    function mt(r3) {
      if (r3) {
        var n3 = lt(), t2 = vt[r3];
        t2 && (void 0 !== t2.subtaskStartTimestamp && (t2.cpuTime += n3 - t2.subtaskStartTimestamp, t2.subtaskStartTimestamp = void 0), void 0 !== t2.startTimestamp && (t2.lastStopTimestamp = n3));
      }
    }
    function pt(r3) {
      return r3.startTimestamp ? r3.lastStopTimestamp ? r3.lastStopTimestamp - r3.startTimestamp : lt() - r3.startTimestamp : 0;
    }
    function ht() {
      var r3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      try {
        return r3.self !== r3.top;
      } catch (r4) {
        return true;
      }
    }
    function bt() {
      var r3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      try {
        var n3 = r3.top;
        return n3 && n3 !== r3 && ("string" == typeof n3.location.href && n3.document) ? n3 : null;
      } catch (r4) {
        return null;
      }
    }
    function wt(r3, n3, t2) {
      var e2 = n3 && n3.body;
      if (!n3 || !e2) return 0;
      if (t2 === 1 / 0) {
        for (var i2 = e2.querySelectorAll("*"), o2 = 0; o2 < i2.length; o2++) {
          var u2 = i2[o2];
          u2 && r3.push(u2);
        }
        return i2.length;
      }
      for (var a2 = 0, f2 = n3.createTreeWalker.call(n3, e2, 1, null, false); a2 < t2; ) {
        var c2 = f2.nextNode();
        if (!c2) break;
        r3.push(c2), a2++;
      }
      return a2;
    }
    function gt(r3) {
      try {
        return r3 && r3.document || null;
      } catch (r4) {
        return null;
      }
    }
    var St = new RegExp("(?:^|;\\s*)" + l + "=([^;]+)");
    function Et(r3) {
      var n3 = r3.match(St);
      return n3 && n3[1] || "";
    }
    function Tt(r3) {
      var n3 = r3 && r3.dpm ? String(r3.dpm) : "";
      return r3 && (r3.opt_out || n3) ? (r3.opt_out ? 1 : 0) + "|" + n3 + "|" + (r3.dpcc || "") + "|" + (r3.dprc || "") : "";
    }
    function Ot(r3, n3) {
      try {
        var t2 = r3 ? r3.rdt : void 0;
        if (!r3 || r3 === window || !t2) return "scan";
        if ("function" != typeof t2.sendEvent) return t2.callQueue ? "pending" : "scan";
        if (false === t2.enableFirstPartyCookies) return "disabled";
        var e2 = Tt(t2.config);
        if (e2 && e2 !== Tt(rdt.config)) return "disabled";
        var i2 = (function(r4) {
          return "function" == typeof r4._getAAMConfig ? r4._getAAMConfig() : r4.aam;
        })(t2);
        if (!i2) return "scan";
        var o2 = i2[n3];
        if (false === o2 || null === o2) return "disabled";
        if (void 0 === o2) return "pending";
        if (!o2 || !t2.__p || !t2.__p.pm || false === rdt.enableFirstPartyCookies) return "scan";
        var u2 = Et(document.cookie);
        return u2 && u2 === Et(r3.document.cookie) ? "delegated" : "scan";
      } catch (r4) {
        return "scan";
      }
    }
    function _t(r3) {
      var n3 = [];
      if (!ht()) return n3;
      for (var t2 = (function() {
        for (var r4 = [], n4 = window, t3 = 0; t3 < 16; t3++) try {
          var e3 = n4.parent;
          if (!e3 || e3 === n4 || e3 === window) break;
          if (-1 !== r4.indexOf(e3)) break;
          r4.push(e3), n4 = e3;
        } catch (r5) {
          break;
        }
        return r4;
      })(), e2 = function(t3, e3) {
        e3 !== document && -1 === n3.indexOf(e3) && n3.length < 9 && "scan" === Ot(t3, r3) && n3.push(e3);
      }, i2 = t2.length - 1; i2 >= 0; i2--) {
        var o2 = gt(t2[i2]);
        if (o2) {
          e2(t2[i2], o2);
          break;
        }
      }
      for (var u2 = 0; u2 < t2.length; u2++) {
        var a2 = gt(t2[u2]);
        if (!a2) break;
        e2(t2[u2], a2);
      }
      return n3;
    }
    function At(r3) {
      var n3 = [];
      try {
        wt(n3, document, 1 / 0);
      } catch (r4) {
        return n3;
      }
      for (var t2 = [document], e2 = _t(r3), i2 = 5e3, o2 = 0; o2 < e2.length && i2 > 0; o2++) {
        var u2 = e2[o2];
        if (!u2) break;
        try {
          i2 -= wt(n3, u2, i2), t2.push(u2);
        } catch (r4) {
          break;
        }
      }
      for (var a2 = (function(r4, n4) {
        for (var t3 = [], e3 = 0, i3 = 0; i3 < r4.length; i3++) {
          var o3 = r4[i3];
          if (o3) try {
            for (var u3 = o3.getElementsByTagName("iframe"), a3 = 0; a3 < u3.length; a3++) {
              if (e3 >= 50 || t3.length >= 10) return t3;
              e3++;
              try {
                var f3 = u3[a3], c3 = f3 && gt(f3.contentWindow || void 0);
                c3 && -1 === r4.indexOf(c3) && -1 === t3.indexOf(c3) && "scan" === Ot(f3.contentWindow, n4) && t3.push(c3);
              } catch (r5) {
              }
            }
          } catch (r5) {
          }
        }
        return t3;
      })(t2, r3), f2 = 2500, c2 = 0; c2 < a2.length && f2 > 0; c2++) try {
        f2 -= wt(n3, a2[c2], f2);
      } catch (r4) {
      }
      return n3;
    }
    function jt(r3) {
      var n3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 16, t2 = arguments.length > 2 ? arguments[2] : void 0;
      return function(e2, i2) {
        var o2 = arguments.length > 1, u2 = It(r3);
        if (u2 === r3.length) return o2 ? Promise.resolve(i2) : Promise.reject(new TypeError("Reduce of empty array with no initial value"));
        var a2 = o2 ? u2 : It(r3, u2 + 1), f2 = o2 ? i2 : r3[u2];
        return new Promise(function(i3) {
          var o3, u3 = a2;
          function c2() {
            for (var t3 = u3 + n3; u3 < t3; u3++) if (u3 in r3 && (f2 = e2(f2, r3[u3], u3, r3)), u3 === r3.length) return i3(f2), void clearInterval(o3);
          }
          if (void 0 === t2) {
            var l2, v2;
            o3 = setInterval(c2, 0);
          } else {
            var d2 = (l2 = t2, v2 = c2, function() {
              yt(l2);
              var r4 = v2.apply(null, arguments);
              return mt(l2), r4;
            });
            o3 = setInterval(d2, 0);
          }
        });
      };
    }
    function It(r3) {
      for (var n3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0; n3 < r3.length && !(n3 in r3); ) n3++;
      return n3;
    }
    function Nt() {
      /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
      var r3, n3, t2 = "function" == typeof Symbol ? Symbol : {}, e2 = t2.iterator || "@@iterator", i2 = t2.toStringTag || "@@toStringTag";
      function o2(t3, e3, i3, o3) {
        var f3 = e3 && e3.prototype instanceof a2 ? e3 : a2, c3 = Object.create(f3.prototype);
        return xt(c3, "_invoke", (function(t4, e4, i4) {
          var o4, a3, f4, c4 = 0, l3 = i4 || [], v3 = false, d3 = { p: 0, n: 0, v: r3, a: s2, f: s2.bind(r3, 4), d: function(n4, t5) {
            return o4 = n4, a3 = 0, f4 = r3, d3.n = t5, u2;
          } };
          function s2(t5, e5) {
            for (a3 = t5, f4 = e5, n3 = 0; !v3 && c4 && !i5 && n3 < l3.length; n3++) {
              var i5, o5 = l3[n3], s3 = d3.p, y2 = o5[2];
              t5 > 3 ? (i5 = y2 === e5) && (f4 = o5[(a3 = o5[4]) ? 5 : (a3 = 3, 3)], o5[4] = o5[5] = r3) : o5[0] <= s3 && ((i5 = t5 < 2 && s3 < o5[1]) ? (a3 = 0, d3.v = e5, d3.n = o5[1]) : s3 < y2 && (i5 = t5 < 3 || o5[0] > e5 || e5 > y2) && (o5[4] = t5, o5[5] = e5, d3.n = y2, a3 = 0));
            }
            if (i5 || t5 > 1) return u2;
            throw v3 = true, e5;
          }
          return function(i5, l4, y2) {
            if (c4 > 1) throw TypeError("Generator is already running");
            for (v3 && 1 === l4 && s2(l4, y2), a3 = l4, f4 = y2; (n3 = a3 < 2 ? r3 : f4) || !v3; ) {
              o4 || (a3 ? (a3 > 1 && (d3.n = a3 < 3 ? -1 : f4), s2(a3, f4)) : d3.v = f4);
              try {
                if (c4 = 2, o4) {
                  if (a3 || (i5 = "next"), n3 = o4[i5]) {
                    if (!(n3 = n3.call(o4, f4))) throw TypeError("iterator result is not an object");
                    if (!n3.done) return n3;
                    f4 = n3.value, a3 < 2 && (a3 = 0);
                  } else 1 === a3 && (n3 = o4.return) && n3.call(o4), a3 < 2 && (f4 = TypeError("The iterator does not provide a '" + i5 + "' method"), a3 = 1);
                  o4 = r3;
                } else if ((n3 = (v3 = d3.n < 0) ? f4 : t4.call(e4, d3)) !== u2) break;
              } catch (n4) {
                o4 = r3, a3 = 1, f4 = n4;
              } finally {
                c4 = 1;
              }
            }
            return { value: n3, done: v3 };
          };
        })(t3, i3, o3), true), c3;
      }
      var u2 = {};
      function a2() {
      }
      function f2() {
      }
      function c2() {
      }
      n3 = Object.getPrototypeOf;
      var l2 = [][e2] ? n3(n3([][e2]())) : (xt(n3 = {}, e2, function() {
        return this;
      }), n3), v2 = c2.prototype = a2.prototype = Object.create(l2);
      function d2(r4) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(r4, c2) : (r4.__proto__ = c2, xt(r4, i2, "GeneratorFunction")), r4.prototype = Object.create(v2), r4;
      }
      return f2.prototype = c2, xt(v2, "constructor", c2), xt(c2, "constructor", f2), f2.displayName = "GeneratorFunction", xt(c2, i2, "GeneratorFunction"), xt(v2), xt(v2, i2, "Generator"), xt(v2, e2, function() {
        return this;
      }), xt(v2, "toString", function() {
        return "[object Generator]";
      }), (Nt = function() {
        return { w: o2, m: d2 };
      })();
    }
    function xt(r3, n3, t2, e2) {
      var i2 = Object.defineProperty;
      try {
        i2({}, "", {});
      } catch (r4) {
        i2 = 0;
      }
      xt = function(r4, n4, t3, e3) {
        function o2(n5, t4) {
          xt(r4, n5, function(r5) {
            return this._invoke(n5, t4, r5);
          });
        }
        n4 ? i2 ? i2(r4, n4, { value: t3, enumerable: !e3, configurable: !e3, writable: !e3 }) : r4[n4] = t3 : (o2("next", 0), o2("throw", 1), o2("return", 2));
      }, xt(r3, n3, t2, e2);
    }
    function Ct(r3) {
      return Ct = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(r4) {
        return typeof r4;
      } : function(r4) {
        return r4 && "function" == typeof Symbol && r4.constructor === Symbol && r4 !== Symbol.prototype ? "symbol" : typeof r4;
      }, Ct(r3);
    }
    function Pt(r3, n3) {
      var t2 = Object.keys(r3);
      if (Object.getOwnPropertySymbols) {
        var e2 = Object.getOwnPropertySymbols(r3);
        n3 && (e2 = e2.filter(function(n4) {
          return Object.getOwnPropertyDescriptor(r3, n4).enumerable;
        })), t2.push.apply(t2, e2);
      }
      return t2;
    }
    function kt(r3, n3) {
      var t2 = "undefined" != typeof Symbol && r3[Symbol.iterator] || r3["@@iterator"];
      if (!t2) {
        if (Array.isArray(r3) || (t2 = (function(r4, n4) {
          if (r4) {
            if ("string" == typeof r4) return Rt(r4, n4);
            var t3 = {}.toString.call(r4).slice(8, -1);
            return "Object" === t3 && r4.constructor && (t3 = r4.constructor.name), "Map" === t3 || "Set" === t3 ? Array.from(r4) : "Arguments" === t3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t3) ? Rt(r4, n4) : void 0;
          }
        })(r3)) || n3 && r3 && "number" == typeof r3.length) {
          t2 && (r3 = t2);
          var e2 = 0, i2 = function() {
          };
          return { s: i2, n: function() {
            return e2 >= r3.length ? { done: true } : { done: false, value: r3[e2++] };
          }, e: function(r4) {
            throw r4;
          }, f: i2 };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var o2, u2, a2 = true;
      return { s: function() {
        t2 = t2.call(r3);
      }, n: function() {
        a2 = true;
        var r4 = t2.next();
        return r4.done ? { done: true } : { value: r4.value, done: a2 = false };
      }, e: function(r4) {
        o2 = true, u2 = r4;
      }, f: function() {
        try {
          a2 || null == t2.return || t2.return();
        } finally {
          if (o2) throw u2;
        }
      } };
    }
    function Rt(r3, n3) {
      (null == n3 || n3 > r3.length) && (n3 = r3.length);
      for (var t2 = 0, e2 = Array(n3); t2 < n3; t2++) e2[t2] = r3[t2];
      return e2;
    }
    function Mt(r3, n3, t2, e2, i2, o2, u2) {
      try {
        var a2 = r3[o2](u2), f2 = a2.value;
      } catch (r4) {
        return void t2(r4);
      }
      a2.done ? n3(f2) : Promise.resolve(f2).then(e2, i2);
    }
    function Ut(r3, n3) {
      for (var t2 = 0; t2 < n3.length; t2++) {
        var e2 = n3[t2];
        e2.enumerable = e2.enumerable || false, e2.configurable = true, "value" in e2 && (e2.writable = true), Object.defineProperty(r3, Ft(e2.key), e2);
      }
    }
    function Gt(r3, n3, t2) {
      return (n3 = Ft(n3)) in r3 ? Object.defineProperty(r3, n3, { value: t2, enumerable: true, configurable: true, writable: true }) : r3[n3] = t2, r3;
    }
    function Ft(r3) {
      var n3 = (function(r4, n4) {
        if ("object" != Ct(r4) || !r4) return r4;
        var t2;
        if ("undefined" != typeof Symbol && void 0 !== (t2 = r4[Symbol.toPrimitive])) {
          var e2 = t2.call(r4, n4 || "default");
          if ("object" != Ct(e2)) return e2;
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return ("string" === n4 ? String : Number)(r4);
      })(r3, "string");
      return "symbol" == Ct(n3) ? n3 : n3 + "";
    }
    var Lt = /(?=[+\d()\[\] \t\-.]*\d)[+\d()\[\] \t\-.]{6,}/g, Dt = 400, zt = 300, $t = 250, Zt = 200, Ht = 150, Xt = 100, Bt = 70, Kt = 50, Jt = 20, Wt = 50, Yt = 25, qt = 25, Vt = 50, Qt = (function() {
      return r3 = function r4() {
        !(function(r5, n4) {
          if (!(r5 instanceof n4)) throw new TypeError("Cannot call a class as a function");
        })(this, r4), Gt(this, "cache", {});
      }, (n3 = [{ key: "isCached", value: function(r4) {
        return !!this.cache[r4];
      } }, { key: "isCachedAndInvalid", value: function(r4) {
        return this.isCached(r4) && -1 === this.get(r4).score;
      } }, { key: "get", value: function(r4) {
        return this.isCached(r4) ? this.cache[r4] : { score: -1, originalPhoneNumber: r4, normalizedPhoneNumber: "", element: null };
      } }, { key: "set", value: function(r4, n4) {
        var t3 = this;
        if (r4) {
          this.cache[r4] = n4;
          var e2 = Object.keys(this.cache);
          e2.length > 1e3 && e2.slice(0, 200).forEach(function(r5) {
            return delete t3.cache[r5];
          });
        }
      } }]) && Ut(r3.prototype, n3), t2 && Ut(r3, t2), Object.defineProperty(r3, "prototype", { writable: false }), r3;
      var r3, n3, t2;
    })(), re = null;
    function ne() {
      return re || (re = new Qt()), re;
    }
    function te(r3) {
      return ee.apply(this, arguments);
    }
    function ee() {
      var r3;
      return r3 = Nt().m(function r4(n3) {
        var t2, e2, i2, o2, u2;
        return Nt().w(function(r5) {
          for (; ; ) switch (r5.n) {
            case 0:
              return t2 = At("phoneNumber"), mt(n3), r5.n = 1, jt(t2, 100, n3)(ie, {});
            case 1:
              for (o2 in e2 = r5.v, yt(n3), i2 = [], e2) e2.hasOwnProperty(o2) && (null === (u2 = e2[o2]) || void 0 === u2 || u2.forEach(function(r6) {
                i2.push(r6);
              }));
              return r5.a(2, ye(i2));
          }
        }, r4);
      }), ee = function() {
        var n3 = this, t2 = arguments;
        return new Promise(function(e2, i2) {
          var o2 = r3.apply(n3, t2);
          function u2(r4) {
            Mt(o2, e2, i2, u2, a2, "next", r4);
          }
          function a2(r4) {
            Mt(o2, e2, i2, u2, a2, "throw", r4);
          }
          u2(void 0);
        });
      }, ee.apply(this, arguments);
    }
    function ie(r3, n3) {
      if (Tn(n3) || On(n3) || _n(n3)) return r3;
      var t2 = n3, e2 = (function(r4, n4) {
        var t3;
        if (r4.length > de) return [];
        var e3 = r4.match(Lt);
        if (!e3) return [];
        var i3 = n4.ownerDocument, o3 = (null === (t3 = i3.location) || void 0 === t3 ? void 0 : t3.pathname) || "", u3 = i3.title || "";
        if (me(n4) || (function(r5) {
          return pe(r5, "HEADER", "header");
        })(n4) || (function(r5, n5) {
          var t4 = $.j, e4 = function(r6) {
            return Boolean(r6 && t4.some(function(n6) {
              return V(r6, n6);
            }));
          };
          return e4(r5) || e4(n5);
        })(o3, u3) || (function(r5, n5) {
          var t4 = $.A, e4 = function(r6) {
            return Boolean(r6 && t4.some(function(n6) {
              return V(r6, n6);
            }));
          };
          return e4(r5) || e4(n5);
        })(o3, u3)) return [];
        var a3, f3 = [], c3 = kt(e3);
        try {
          for (c3.s(); !(a3 = c3.n()).done; ) {
            var l3 = a3.value;
            if (ne().isCached(l3)) {
              var v3 = ne().get(l3);
              if (ne().isCachedAndInvalid(l3)) continue;
              f3.push({ normalizedPhoneNumber: v3.normalizedPhoneNumber || "", originalPhoneNumber: v3.originalPhoneNumber || "" });
            } else if (se(l3).isInvalid) ne().set(l3, { score: -1, originalPhoneNumber: l3, normalizedPhoneNumber: "", element: null });
            else {
              var d3 = Fr(l3) || "";
              !$r(d3) || le(l3) || ae(l3) || ve(d3) || ue(l3) || fe(r4, l3) || ce(r4, l3) || oe(d3) || f3.push({ normalizedPhoneNumber: d3, originalPhoneNumber: l3 });
            }
          }
        } catch (r5) {
          c3.e(r5);
        } finally {
          c3.f();
        }
        return f3;
      })(hn(t2), t2);
      if (0 == e2.length) return r3;
      var i2, o2 = kt(e2);
      try {
        for (o2.s(); !(i2 = o2.n()).done; ) {
          var u2 = i2.value, a2 = u2.normalizedPhoneNumber, f2 = { element: t2, originalPhoneNumber: u2.originalPhoneNumber, normalizedPhoneNumber: a2, score: 0 }, c2 = r3[a2];
          if (!c2) return r3[a2] = [f2], r3;
          for (var l2 = c2.length - 1; l2 >= 0; l2--) {
            var v2, d2 = c2[l2];
            null != d2 && null !== (v2 = d2.element) && void 0 !== v2 && v2.contains(t2) && c2.splice(l2, 1);
          }
          return c2.push(f2), r3[a2] = c2, r3;
        }
      } catch (r4) {
        o2.e(r4);
      } finally {
        o2.f();
      }
      return r3;
    }
    function oe(r3) {
      return (function(r4) {
        if (r4.length < 13 || r4.length > 16) return false;
        for (var n3 = 0, t2 = r4.length % 2 == 0, e2 = 0; e2 < r4.length; e2++) {
          var i2 = Number(r4[e2]);
          if (isNaN(i2)) return false;
          if (e2 % 2 == 0 === t2) {
            var o2 = 2 * i2;
            n3 += o2 > 9 ? o2 - 9 : o2;
          } else n3 += i2;
        }
        return n3 % 10 == 0;
      })(r3);
    }
    function ue(r3) {
      var n3 = q(r3).split(".");
      if (4 !== n3.length) return false;
      for (var t2 = 0; t2 < n3.length; t2++) {
        var e2 = n3[t2];
        if (!e2 || !/^\d+$/.test(e2) || e2.length > 1 && "0" === e2[0]) return false;
        if (parseInt(e2, 10) > 255) return false;
      }
      return true;
    }
    function ae(r3) {
      var n3 = q(r3).split("-");
      if (2 !== n3.length || isNaN(Number(n3[0])) || isNaN(Number(n3[1]))) return false;
      var t2 = n3[0].length, e2 = n3[1].length;
      return 5 === t2 && 4 === e2 || 5 === t2 && 3 === e2 || 3 === t2 && 4 === e2;
    }
    function fe(r3, n3) {
      var t2, e2, i2 = r3.indexOf(n3);
      return !(-1 === i2 || 0 === i2 || null !== (t2 = n3[0]) && void 0 !== t2 && t2.match(/\s/)) && !(null === (e2 = r3[i2 - 1]) || void 0 === e2 || !e2.match(/[a-zA-Z]/));
    }
    function ce(r3, n3) {
      var t2, e2, i2 = r3.indexOf(n3);
      return !(-1 === i2 || i2 + n3.length >= r3.length || null !== (t2 = n3[n3.length - 1]) && void 0 !== t2 && t2.match(/\s/)) && !(null === (e2 = r3[i2 + n3.length]) || void 0 === e2 || !e2.match(/[a-zA-Z]/));
    }
    function le(r3) {
      if (-1 === r3.indexOf("-")) return false;
      var n3 = Date.parse(r3);
      if (isNaN(n3)) return false;
      var t2 = new Date(n3), e2 = (/* @__PURE__ */ new Date()).getFullYear(), i2 = e2 - 80, o2 = e2 + 5, u2 = t2.getFullYear();
      return u2 >= i2 && u2 <= o2;
    }
    function ve(r3) {
      var n3 = "";
      if ("+" === r3[0] && "1" === r3[1] ? n3 = "+1" : "1" === r3[0] && (n3 = "1"), r3.length !== 10 + n3.length) return false;
      for (var t2 = ["800", "888", "877", "866", "855", "844", "833", "822", "811"], e2 = 0; e2 < t2.length; e2++) {
        var i2 = n3 + t2[e2];
        if (0 === r3.indexOf(i2)) return true;
      }
      return false;
    }
    var de = 1e4;
    function se(r3) {
      var n3, t2 = q(r3), e2 = 0, i2 = { "+": 0, "(": 0, ")": 0, "[": 0, "]": 0, "-": 0, ".": 0, " ": 0 }, o2 = false, u2 = kt(t2);
      try {
        for (u2.s(); !(n3 = u2.n()).done; ) {
          var a2 = n3.value;
          a2 >= "0" && a2 <= "9" ? e2++ : (")" === a2 && (i2["("] || 0) - (i2[")"] || 0) !== 1 && (o2 = true), "]" === a2 && (i2["["] || 0) - (i2["]"] || 0) !== 1 && (o2 = true), void 0 !== i2[a2] && (i2[a2] = (i2[a2] || 0) + 1));
        }
      } catch (r4) {
        u2.e(r4);
      } finally {
        u2.f();
      }
      return (i2["("] || 0) === (i2[")"] || 0) && (i2["["] || 0) === (i2["]"] || 0) || (o2 = true), { numberOfDigits: e2, numberOfSpecialCharacters: i2, invalidParentheses: o2, isInvalid: o2 || e2 < 7 || e2 > 15 || 1 === (i2["."] || 0) || (i2["+"] || 0) > 1 || 1 === (i2["+"] || 0) && "+" !== t2[0] };
    }
    function ye(r3) {
      return 0 === r3.length ? [] : (r3.forEach(function(r4) {
        var n3 = r4.originalPhoneNumber, t2 = r4.normalizedPhoneNumber, e2 = r4.score, i2 = ne().get(n3);
        if (ne().isCached(n3) && i2.score > 0 && i2.element === r4.element) r4.score = i2.score;
        else {
          var o2 = r4.element, u2 = null !== o2 && gn(o2), a2 = u2 && o2 ? pe(o2, "LABEL") : null;
          if (u2 && o2 && gn(o2) && "tel" === o2.type) e2 += Dt;
          else if (u2 && o2 && he(o2)) e2 += zt;
          else if (u2 && a2 && he(a2, true)) e2 += $t;
          else if (u2) e2 += Zt;
          else if (o2) {
            var f2, c2 = (function(r5) {
              for (; r5 && 1 === r5.nodeType; ) {
                if (he(r5)) return r5;
                r5 = r5.parentElement || r5.parentNode;
              }
              return null;
            })(o2), l2 = (null === (f2 = o2.parentNode) || void 0 === f2 ? void 0 : f2.querySelector($._)) || null;
            e2 += c2 || l2 ? Ht : Xt;
          }
          var v2 = se(n3), d2 = v2.numberOfDigits, s2 = v2.numberOfSpecialCharacters;
          1 === (s2["+"] || 0) && "+" === t2[0] && (e2 += Bt), 1 === (s2["("] || 0) && (e2 += Kt), 1 === (s2["["] || 0) && (e2 += Jt);
          var y2 = (s2["-"] || 0) + (s2["."] || 0) + (s2[" "] || 0);
          y2 > 0 && y2 === Math.max(s2["-"] || 0, s2["."] || 0, s2[" "] || 0) && (e2 += Wt), e2 += d2 <= 8 ? Yt : d2 >= 12 ? qt : Vt, r4.score = e2, ne().set(n3, (function(r5) {
            for (var n4 = 1; n4 < arguments.length; n4++) {
              var t3 = null != arguments[n4] ? arguments[n4] : {};
              n4 % 2 ? Pt(Object(t3), true).forEach(function(n5) {
                Gt(r5, n5, t3[n5]);
              }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r5, Object.getOwnPropertyDescriptors(t3)) : Pt(Object(t3)).forEach(function(n5) {
                Object.defineProperty(r5, n5, Object.getOwnPropertyDescriptor(t3, n5));
              });
            }
            return r5;
          })({}, r4));
        }
      }), r3);
    }
    function me(r3) {
      return pe(r3, "FOOTER", "footer");
    }
    function pe(r3, n3) {
      for (var t2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null; r3 && 1 === r3.nodeType; ) {
        if (n3 && r3.tagName.toUpperCase() === n3.toUpperCase() || t2 && r3.id === t2) return r3;
        r3 = r3.parentElement || r3.parentNode;
      }
      return null;
    }
    function he(r3) {
      return !!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && V(pn(r3), "phone")) || ["class", "id", "aria-label", "name", "title", "placeholder"].some(function(n3) {
        return V(r3.getAttribute(n3), "phone");
      });
    }
    function be(r3) {
      for (var n3 = [], t2 = 0; t2 < r3.length; t2++) {
        var e2 = r3[t2];
        e2 && n3.push(we(e2));
      }
      return n3;
    }
    function we(r3) {
      if (!r3 || isNaN(Number(r3.score)) || !r3.normalizedPhoneNumber) return "";
      var n3 = Vr(r3.normalizedPhoneNumber || "", "phoneNumber");
      return (r3.score || 0) + $.T + (n3 || "");
    }
    function ge(r3) {
      if ("string" != typeof r3) return null;
      var n3 = r3.split($.T);
      return 2 === n3.length && n3[0] && n3[1] ? { score: isNaN(Number(n3[0])) ? 0 : Number(n3[0]), phoneNumber: n3[1] } : null;
    }
    function Se(r3) {
      return r3 && 0 !== r3.length ? r3.sort(function(r4, n3) {
        var t2, e2, i2 = (null === (t2 = ge(r4)) || void 0 === t2 ? void 0 : t2.score) || 0;
        return ((null === (e2 = ge(n3)) || void 0 === e2 ? void 0 : e2.score) || 0) - i2;
      }) : [];
    }
    function Ee(r3) {
      var n3, t2 = (function() {
        var r4 = or(c);
        if (!r4) return "";
        var n4 = r4.split(v);
        if (2 == n4.length && n4[1]) return n4[1];
        return "";
      })(), e2 = t2 ? t2.split($.S) : [], i2 = {}, o2 = kt(r3.concat(e2));
      try {
        for (o2.s(); !(n3 = o2.n()).done; ) {
          var u2, a2 = n3.value, f2 = ge(a2);
          if (f2 && f2.phoneNumber) {
            var l2 = f2.phoneNumber, d2 = f2.score;
            (!i2[l2] || d2 > ((null === (u2 = i2[l2]) || void 0 === u2 ? void 0 : u2.score) || 0)) && (i2[l2] = { score: d2, originalString: a2 });
          }
        }
      } catch (r4) {
        o2.e(r4);
      } finally {
        o2.f();
      }
      var s2 = [];
      for (var y2 in i2) if (i2.hasOwnProperty(y2)) {
        var m2 = i2[y2];
        m2 && s2.push(m2.originalString);
      }
      return s2;
    }
    function Te(r3) {
      return Te = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(r4) {
        return typeof r4;
      } : function(r4) {
        return r4 && "function" == typeof Symbol && r4.constructor === Symbol && r4 !== Symbol.prototype ? "symbol" : typeof r4;
      }, Te(r3);
    }
    function Oe(r3) {
      if (null != r3) {
        var n3 = r3["function" == typeof Symbol && Symbol.iterator || "@@iterator"], t2 = 0;
        if (n3) return n3.call(r3);
        if ("function" == typeof r3.next) return r3;
        if (!isNaN(r3.length)) return { next: function() {
          return r3 && t2 >= r3.length && (r3 = void 0), { value: r3 && r3[t2++], done: !r3 };
        } };
      }
      throw new TypeError(Te(r3) + " is not iterable");
    }
    function _e(r3) {
      var n3 = Object(r3), t2 = [];
      for (var e2 in n3) t2.unshift(e2);
      return function r4() {
        for (; t2.length; ) if ((e2 = t2.pop()) in n3) return r4.value = e2, r4.done = false, r4;
        return r4.done = true, r4;
      };
    }
    function Ae() {
      /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
      var r3, n3, t2 = "function" == typeof Symbol ? Symbol : {}, e2 = t2.iterator || "@@iterator", i2 = t2.toStringTag || "@@toStringTag";
      function o2(t3, e3, i3, o3) {
        var f3 = e3 && e3.prototype instanceof a2 ? e3 : a2, c3 = Object.create(f3.prototype);
        return je(c3, "_invoke", (function(t4, e4, i4) {
          var o4, a3, f4, c4 = 0, l3 = i4 || [], v3 = false, d3 = { p: 0, n: 0, v: r3, a: s2, f: s2.bind(r3, 4), d: function(n4, t5) {
            return o4 = n4, a3 = 0, f4 = r3, d3.n = t5, u2;
          } };
          function s2(t5, e5) {
            for (a3 = t5, f4 = e5, n3 = 0; !v3 && c4 && !i5 && n3 < l3.length; n3++) {
              var i5, o5 = l3[n3], s3 = d3.p, y2 = o5[2];
              t5 > 3 ? (i5 = y2 === e5) && (f4 = o5[(a3 = o5[4]) ? 5 : (a3 = 3, 3)], o5[4] = o5[5] = r3) : o5[0] <= s3 && ((i5 = t5 < 2 && s3 < o5[1]) ? (a3 = 0, d3.v = e5, d3.n = o5[1]) : s3 < y2 && (i5 = t5 < 3 || o5[0] > e5 || e5 > y2) && (o5[4] = t5, o5[5] = e5, d3.n = y2, a3 = 0));
            }
            if (i5 || t5 > 1) return u2;
            throw v3 = true, e5;
          }
          return function(i5, l4, y2) {
            if (c4 > 1) throw TypeError("Generator is already running");
            for (v3 && 1 === l4 && s2(l4, y2), a3 = l4, f4 = y2; (n3 = a3 < 2 ? r3 : f4) || !v3; ) {
              o4 || (a3 ? (a3 > 1 && (d3.n = a3 < 3 ? -1 : f4), s2(a3, f4)) : d3.v = f4);
              try {
                if (c4 = 2, o4) {
                  if (a3 || (i5 = "next"), n3 = o4[i5]) {
                    if (!(n3 = n3.call(o4, f4))) throw TypeError("iterator result is not an object");
                    if (!n3.done) return n3;
                    f4 = n3.value, a3 < 2 && (a3 = 0);
                  } else 1 === a3 && (n3 = o4.return) && n3.call(o4), a3 < 2 && (f4 = TypeError("The iterator does not provide a '" + i5 + "' method"), a3 = 1);
                  o4 = r3;
                } else if ((n3 = (v3 = d3.n < 0) ? f4 : t4.call(e4, d3)) !== u2) break;
              } catch (n4) {
                o4 = r3, a3 = 1, f4 = n4;
              } finally {
                c4 = 1;
              }
            }
            return { value: n3, done: v3 };
          };
        })(t3, i3, o3), true), c3;
      }
      var u2 = {};
      function a2() {
      }
      function f2() {
      }
      function c2() {
      }
      n3 = Object.getPrototypeOf;
      var l2 = [][e2] ? n3(n3([][e2]())) : (je(n3 = {}, e2, function() {
        return this;
      }), n3), v2 = c2.prototype = a2.prototype = Object.create(l2);
      function d2(r4) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(r4, c2) : (r4.__proto__ = c2, je(r4, i2, "GeneratorFunction")), r4.prototype = Object.create(v2), r4;
      }
      return f2.prototype = c2, je(v2, "constructor", c2), je(c2, "constructor", f2), f2.displayName = "GeneratorFunction", je(c2, i2, "GeneratorFunction"), je(v2), je(v2, i2, "Generator"), je(v2, e2, function() {
        return this;
      }), je(v2, "toString", function() {
        return "[object Generator]";
      }), (Ae = function() {
        return { w: o2, m: d2 };
      })();
    }
    function je(r3, n3, t2, e2) {
      var i2 = Object.defineProperty;
      try {
        i2({}, "", {});
      } catch (r4) {
        i2 = 0;
      }
      je = function(r4, n4, t3, e3) {
        function o2(n5, t4) {
          je(r4, n5, function(r5) {
            return this._invoke(n5, t4, r5);
          });
        }
        n4 ? i2 ? i2(r4, n4, { value: t3, enumerable: !e3, configurable: !e3, writable: !e3 }) : r4[n4] = t3 : (o2("next", 0), o2("throw", 1), o2("return", 2));
      }, je(r3, n3, t2, e2);
    }
    function Ie(r3, n3) {
      var t2 = "undefined" != typeof Symbol && r3[Symbol.iterator] || r3["@@iterator"];
      if (!t2) {
        if (Array.isArray(r3) || (t2 = (function(r4, n4) {
          if (r4) {
            if ("string" == typeof r4) return Ne(r4, n4);
            var t3 = {}.toString.call(r4).slice(8, -1);
            return "Object" === t3 && r4.constructor && (t3 = r4.constructor.name), "Map" === t3 || "Set" === t3 ? Array.from(r4) : "Arguments" === t3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t3) ? Ne(r4, n4) : void 0;
          }
        })(r3)) || n3 && r3 && "number" == typeof r3.length) {
          t2 && (r3 = t2);
          var e2 = 0, i2 = function() {
          };
          return { s: i2, n: function() {
            return e2 >= r3.length ? { done: true } : { done: false, value: r3[e2++] };
          }, e: function(r4) {
            throw r4;
          }, f: i2 };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var o2, u2, a2 = true;
      return { s: function() {
        t2 = t2.call(r3);
      }, n: function() {
        a2 = true;
        var r4 = t2.next();
        return r4.done ? { done: true } : { value: r4.value, done: a2 = false };
      }, e: function(r4) {
        o2 = true, u2 = r4;
      }, f: function() {
        try {
          a2 || null == t2.return || t2.return();
        } finally {
          if (o2) throw u2;
        }
      } };
    }
    function Ne(r3, n3) {
      (null == n3 || n3 > r3.length) && (n3 = r3.length);
      for (var t2 = 0, e2 = Array(n3); t2 < n3; t2++) e2[t2] = r3[t2];
      return e2;
    }
    function xe(r3, n3, t2, e2, i2, o2, u2) {
      try {
        var a2 = r3[o2](u2), f2 = a2.value;
      } catch (r4) {
        return void t2(r4);
      }
      a2.done ? n3(f2) : Promise.resolve(f2).then(e2, i2);
    }
    var Ce = [], Pe = /[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+/g;
    function ke(r3) {
      return Re.apply(this, arguments);
    }
    function Re() {
      var r3;
      return r3 = Ae().m(function r4(n3) {
        var t2, e2, i2, o2, u2, a2, f2;
        return Ae().w(function(r5) {
          for (; ; ) switch (r5.n) {
            case 0:
              return t2 = At("email"), mt(n3), r5.n = 1, jt(t2, 100, n3)(Me, {});
            case 1:
              e2 = r5.v, yt(n3), i2 = [], o2 = Ae().m(function r6(n4) {
                var t3;
                return Ae().w(function(r7) {
                  for (; ; ) switch (r7.n) {
                    case 0:
                      e2.hasOwnProperty(n4) && (t3 = e2[n4]) && t3.forEach(function(r8) {
                        i2.push({ email: n4, element: r8, score: 0 });
                      });
                    case 1:
                      return r7.a(2);
                  }
                }, r6);
              }), a2 = _e(e2);
            case 2:
              if ((f2 = a2()).done) {
                r5.n = 4;
                break;
              }
              return u2 = f2.value, r5.d(Oe(o2(u2)), 3);
            case 3:
              r5.n = 2;
              break;
            case 4:
              return r5.a(2, Ge(i2));
          }
        }, r4);
      }), Re = function() {
        var n3 = this, t2 = arguments;
        return new Promise(function(e2, i2) {
          var o2 = r3.apply(n3, t2);
          function u2(r4) {
            xe(o2, e2, i2, u2, a2, "next", r4);
          }
          function a2(r4) {
            xe(o2, e2, i2, u2, a2, "throw", r4);
          }
          u2(void 0);
        });
      }, Re.apply(this, arguments);
    }
    function Me(r3, n3) {
      if (Tn(n3) || On(n3) || _n(n3)) return r3;
      var t2 = n3, e2 = (function(r4) {
        if (r4.length > Le) return [];
        var n4 = r4.match(Pe);
        if (!n4) return [];
        for (var t3 = [], e3 = 0; e3 < n4.length; e3++) {
          var i3 = n4[e3];
          i3 && zr(i3) && t3.push(i3);
        }
        return t3;
      })(hn(t2));
      if (0 == e2.length) return r3;
      var i2, o2 = Ie(e2);
      try {
        for (o2.s(); !(i2 = o2.n()).done; ) {
          var u2, a2 = Ur(i2.value);
          if (Ue(a2, null === (u2 = t2.ownerDocument.location) || void 0 === u2 ? void 0 : u2.hostname) || me(t2)) return r3;
          var f2 = r3[a2];
          if (!f2) return r3[a2] = [t2], r3;
          for (var c2 = f2.length - 1; c2 >= 0; c2--) {
            var l2 = f2[c2];
            l2 && l2.contains(t2) && f2.splice(c2, 1);
          }
          return f2.push(t2), r3[a2] = f2, r3;
        }
      } catch (r4) {
        o2.e(r4);
      } finally {
        o2.f();
      }
      return r3;
    }
    function Ue(r3) {
      var n3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, t2 = (function(r4) {
        var n4 = r4.split("@"), t3 = n4[0] || "", e3 = n4[1] || "";
        return [t3, e3];
      })(r3), e2 = t2[0], i2 = t2[1], o2 = n3 || window.location.hostname;
      0 === o2.indexOf("www.") && (o2 = o2.substring(4));
      for (var u2 = false, a2 = 0; a2 < R.length; a2++) if (R[a2] === e2) {
        u2 = true;
        break;
      }
      return u2 || -1 !== o2.indexOf(i2) || -1 !== i2.indexOf(o2);
    }
    function Ge(r3) {
      if (0 === r3.length) return [];
      var n3 = [], t2 = [], e2 = [], i2 = [], o2 = [];
      return r3.forEach(function(r4) {
        var u2 = r4.element, a2 = gn(u2);
        if (a2 && "email" === u2.type) r4.score = z.INPUT_ELEMENT_WITH_TYPE, n3.unshift(r4);
        else if (a2 && -1 !== (u2.getAttribute("autocomplete") || "").toLowerCase().split(/\s+/).indexOf("email")) r4.score = z.INPUT_ELEMENT_WITH_AUTOCOMPLETE, t2.push(r4);
        else if (a2) r4.score = z.INPUT_ELEMENT, e2.push(r4);
        else {
          var f2 = (function(r5) {
            var n4 = r5;
            for (; n4 && 1 === n4.nodeType; ) {
              if (Fe(n4)) return n4;
              n4 = n4.parentElement || n4.parentNode;
            }
            return null;
          })(u2), c2 = u2.parentNode, l2 = c2 ? c2.querySelector(M) : null;
          f2 || l2 ? (r4.score = z.HIGH_LIKELIHOOD, i2.push(r4)) : (r4.score = z.REMAINING_ELEMENT, o2.push(r4));
        }
      }), n3.concat(t2, e2, i2, o2);
    }
    function Fe(r3) {
      return ["class", "id", "aria-label", "name", "title"].some(function(n3) {
        var t2 = r3.getAttribute(n3);
        return !!t2 && -1 !== t2.indexOf("email");
      });
    }
    var Le = 1e4;
    function De(r3) {
      for (var n3 = [], t2 = 0; t2 < r3.length; t2++) {
        var e2 = r3[t2];
        e2 && n3.push(ze(e2));
      }
      return n3;
    }
    function ze(r3) {
      if (!r3 || isNaN(Number(r3.score)) || !r3.email) return "";
      var n3 = qr(r3.email, "email");
      return r3.score + L + (n3 || "");
    }
    function $e(r3) {
      for (var n3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], t2 = (function() {
        var r4 = or(f);
        if (!r4) return "";
        var n4 = r4.split(U);
        return 2 == n4.length && n4[1] ? nr(n4[1]) : "";
      })(), e2 = /* @__PURE__ */ Object.create(null), i2 = 0; i2 < n3.length; i2++) {
        var o2 = He(n3[i2] || "");
        o2 && (e2[o2.email] = true);
      }
      for (var u2 = (t2 ? t2.split(D) : []).filter(function(r4) {
        var n4 = He(r4);
        return !n4 || !e2[n4.email];
      }), a2 = /* @__PURE__ */ Object.create(null), c2 = r3.concat(u2), l2 = 0; l2 < c2.length; l2++) {
        var v2 = c2[l2];
        if (v2) {
          var d2 = He(v2);
          if (d2) {
            var s2 = a2[d2.email];
            (!s2 || d2.score > s2.score) && (a2[d2.email] = { score: d2.score, originalString: v2 });
          }
        }
      }
      var y2 = [];
      for (var m2 in a2) if (Object.prototype.hasOwnProperty.call(a2, m2)) {
        var p2 = a2[m2];
        p2 && y2.push(p2.originalString);
      }
      return y2;
    }
    function Ze(r3, n3) {
      for (var t2 = Ce.filter(function(r4) {
        return (function(r5) {
          try {
            if (document.body && document.body.contains(r5)) return true;
            var n4 = r5.ownerDocument;
            return !!n4 && n4 !== document && !!n4.body && (function(r6) {
              var n5 = r6.defaultView;
              if (!n5 || n5.document !== r6) return false;
              for (var t3 = 0; t3 < 16; t3++) {
                var e3 = n5.frameElement;
                if (!e3) return true;
                var i3 = e3.ownerDocument;
                if (!(n5 = i3 && i3.defaultView) || n5.document !== i3 || !i3.documentElement || !i3.documentElement.contains(e3)) return false;
              }
              return true;
            })(n4) && n4.body.contains(r5);
          } catch (r6) {
            return false;
          }
        })(r4.element);
      }), e2 = [], i2 = 0; i2 < r3.length; i2++) {
        var o2 = r3[i2], u2 = n3[i2];
        if (o2 && u2 && gn(o2.element)) {
          for (var a2 = false, f2 = 0; f2 < t2.length; f2++) {
            var c2 = t2[f2];
            if (c2 && c2.element === o2.element) {
              c2.autoEmail !== u2 && e2.push(c2.autoEmail), c2.autoEmail = u2, a2 = true;
              break;
            }
          }
          a2 || t2.push({ element: o2.element, autoEmail: u2 });
        }
      }
      return Ce = t2, e2;
    }
    function He(r3) {
      var n3 = r3.split(L);
      return 1 === n3.length && n3[0] ? { score: z.LEGACY_COOKIE, email: n3[0] } : 2 === n3.length && n3[0] && n3[1] && !isNaN(Number(n3[0])) ? { score: Number(n3[0]), email: n3[1] } : null;
    }
    function Xe(r3) {
      return r3.sort(function(r4, n3) {
        var t2, e2, i2 = (null === (t2 = He(r4)) || void 0 === t2 ? void 0 : t2.score) || 0;
        return ((null === (e2 = He(n3)) || void 0 === e2 ? void 0 : e2.score) || 0) - i2;
      });
    }
    function Be() {
      /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
      var r3, n3, t2 = "function" == typeof Symbol ? Symbol : {}, e2 = t2.iterator || "@@iterator", i2 = t2.toStringTag || "@@toStringTag";
      function o2(t3, e3, i3, o3) {
        var f3 = e3 && e3.prototype instanceof a2 ? e3 : a2, c3 = Object.create(f3.prototype);
        return Ke(c3, "_invoke", (function(t4, e4, i4) {
          var o4, a3, f4, c4 = 0, l3 = i4 || [], v3 = false, d3 = { p: 0, n: 0, v: r3, a: s2, f: s2.bind(r3, 4), d: function(n4, t5) {
            return o4 = n4, a3 = 0, f4 = r3, d3.n = t5, u2;
          } };
          function s2(t5, e5) {
            for (a3 = t5, f4 = e5, n3 = 0; !v3 && c4 && !i5 && n3 < l3.length; n3++) {
              var i5, o5 = l3[n3], s3 = d3.p, y2 = o5[2];
              t5 > 3 ? (i5 = y2 === e5) && (f4 = o5[(a3 = o5[4]) ? 5 : (a3 = 3, 3)], o5[4] = o5[5] = r3) : o5[0] <= s3 && ((i5 = t5 < 2 && s3 < o5[1]) ? (a3 = 0, d3.v = e5, d3.n = o5[1]) : s3 < y2 && (i5 = t5 < 3 || o5[0] > e5 || e5 > y2) && (o5[4] = t5, o5[5] = e5, d3.n = y2, a3 = 0));
            }
            if (i5 || t5 > 1) return u2;
            throw v3 = true, e5;
          }
          return function(i5, l4, y2) {
            if (c4 > 1) throw TypeError("Generator is already running");
            for (v3 && 1 === l4 && s2(l4, y2), a3 = l4, f4 = y2; (n3 = a3 < 2 ? r3 : f4) || !v3; ) {
              o4 || (a3 ? (a3 > 1 && (d3.n = a3 < 3 ? -1 : f4), s2(a3, f4)) : d3.v = f4);
              try {
                if (c4 = 2, o4) {
                  if (a3 || (i5 = "next"), n3 = o4[i5]) {
                    if (!(n3 = n3.call(o4, f4))) throw TypeError("iterator result is not an object");
                    if (!n3.done) return n3;
                    f4 = n3.value, a3 < 2 && (a3 = 0);
                  } else 1 === a3 && (n3 = o4.return) && n3.call(o4), a3 < 2 && (f4 = TypeError("The iterator does not provide a '" + i5 + "' method"), a3 = 1);
                  o4 = r3;
                } else if ((n3 = (v3 = d3.n < 0) ? f4 : t4.call(e4, d3)) !== u2) break;
              } catch (n4) {
                o4 = r3, a3 = 1, f4 = n4;
              } finally {
                c4 = 1;
              }
            }
            return { value: n3, done: v3 };
          };
        })(t3, i3, o3), true), c3;
      }
      var u2 = {};
      function a2() {
      }
      function f2() {
      }
      function c2() {
      }
      n3 = Object.getPrototypeOf;
      var l2 = [][e2] ? n3(n3([][e2]())) : (Ke(n3 = {}, e2, function() {
        return this;
      }), n3), v2 = c2.prototype = a2.prototype = Object.create(l2);
      function d2(r4) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(r4, c2) : (r4.__proto__ = c2, Ke(r4, i2, "GeneratorFunction")), r4.prototype = Object.create(v2), r4;
      }
      return f2.prototype = c2, Ke(v2, "constructor", c2), Ke(c2, "constructor", f2), f2.displayName = "GeneratorFunction", Ke(c2, i2, "GeneratorFunction"), Ke(v2), Ke(v2, i2, "Generator"), Ke(v2, e2, function() {
        return this;
      }), Ke(v2, "toString", function() {
        return "[object Generator]";
      }), (Be = function() {
        return { w: o2, m: d2 };
      })();
    }
    function Ke(r3, n3, t2, e2) {
      var i2 = Object.defineProperty;
      try {
        i2({}, "", {});
      } catch (r4) {
        i2 = 0;
      }
      Ke = function(r4, n4, t3, e3) {
        function o2(n5, t4) {
          Ke(r4, n5, function(r5) {
            return this._invoke(n5, t4, r5);
          });
        }
        n4 ? i2 ? i2(r4, n4, { value: t3, enumerable: !e3, configurable: !e3, writable: !e3 }) : r4[n4] = t3 : (o2("next", 0), o2("throw", 1), o2("return", 2));
      }, Ke(r3, n3, t2, e2);
    }
    function Je(r3, n3, t2, e2, i2, o2, u2) {
      try {
        var a2 = r3[o2](u2), f2 = a2.value;
      } catch (r4) {
        return void t2(r4);
      }
      a2.done ? n3(f2) : Promise.resolve(f2).then(e2, i2);
    }
    function We(r3) {
      return function() {
        var n3 = this, t2 = arguments;
        return new Promise(function(e2, i2) {
          var o2 = r3.apply(n3, t2);
          function u2(r4) {
            Je(o2, e2, i2, u2, a2, "next", r4);
          }
          function a2(r4) {
            Je(o2, e2, i2, u2, a2, "throw", r4);
          }
          u2(void 0);
        });
      };
    }
    function Ye(r3, n3) {
      var t2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, e2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, i2 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1 / 0, o2 = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0, u2 = arguments.length > 6 && void 0 !== arguments[6] && arguments[6], a2 = void 0, f2 = true, c2 = false;
      return (function l2() {
        var v2 = (function(r4) {
          if (r4) {
            var n4 = vt[r4];
            if (n4) return { totalTime: pt(n4), cpuTime: n4.cpuTime };
          }
        })(n3);
        if (v2) {
          var d2 = (function(r4, n4, t3, e3) {
            var i3 = r4.cpuTimePercentage ? n4.cpuTime / r4.cpuTimePercentage : 0, o3 = r4.totalTimePercentage ? n4.totalTime / r4.totalTimePercentage : 0;
            return u3 = Math.max(i3, o3), a3 = t3, f3 = e3, Math.min(f3, Math.max(a3, u3));
            var u3, a3, f3;
          })(t2, v2, e2, i2), s2 = f2 ? o2 : Math.max(d2 - v2.totalTime, 0);
          f2 = false, a2 = setTimeout(We(Be().m(function n4() {
            return Be().w(function(n5) {
              for (; ; ) switch (n5.n) {
                case 0:
                  if (u2) {
                    n5.n = 1;
                    break;
                  }
                  r3(), n5.n = 2;
                  break;
                case 1:
                  return n5.n = 2, r3();
                case 2:
                  c2 || l2();
                case 3:
                  return n5.a(2);
              }
            }, n4);
          })), s2);
        }
      })(), function() {
        c2 = true, clearTimeout(a2);
      };
    }
    function qe(r3, n3) {
      return n3.some(function(n4) {
        return n4 in r3;
      });
    }
    var Ve = "tsc", Qe = "isc", ri = "iframe", ni = "pp", ti = "mo", ei = "srv_cfg", ii = "src_pid", oi = "mpx", ui = "n2s", ai = "drp", fi = "cid_top", ci = "cid_rfr", li = "ifr_cid", vi = "cid_eq", di = "ifr_es", si = "aam_em_xf", yi = "aam_pn_xf", mi = "ck_na", pi = "pms", hi = "fgr";
    function bi() {
      try {
        return (function(r3) {
          try {
            return void 0 !== r3 && -1 !== r3.toString().indexOf("[native code]");
          } catch (r4) {
            return false;
          }
        })(Promise);
      } catch (r3) {
        return false;
      }
    }
    function wi() {
      try {
        return "undefined" != typeof window && "function" == typeof window.MutationObserver;
      } catch (r3) {
        return false;
      }
    }
    function gi() {
      try {
        return window.self !== window.top;
      } catch (r3) {
        return true;
      }
    }
    var Si = "db", Ei = 1, Ti = 2, Oi = 3, _i = 5, Ai = 7, ji = 6, Ii = 4, Ni = 8;
    function xi(r3, n3, t2) {
      var e2 = r3[Si], i2 = n3 + "-" + t2;
      r3[Si] = e2 ? String(e2) + "." + i2 : i2;
    }
    var Ci, Pi, ki = ["externalId", "phoneNumber"], Ri = ["transactionId", "orderId", "conversionId", "externalId", "phoneNumber"];
    function Mi(r3, n3) {
      try {
        for (var t2 = 0; t2 < n3.length; t2++) {
          var e2 = r3[n3[t2]];
          if ("number" == typeof e2 && isFinite(e2)) return true;
        }
        return false;
      } catch (r4) {
        return false;
      }
    }
    function Ui(r3) {
      try {
        var n3 = window.rdt;
        if (!n3) return "";
        var t2 = Ve + "-" + (qe(r3, W) ? 1 : 0);
        if (t2 += "." + ri + "-" + (gi() ? 1 : 0), n3.__p) {
          void 0 !== n3.__p.pb && (t2 += "." + Qe + "-" + (n3.__p.pb ? 1 : 0), delete n3.__p.pb), n3.__p.pa || (n3.__p.pa = true, t2 += "." + [ni + "-" + (bi() ? 0 : 1), ti + "-" + (wi() ? 1 : 0)].join(".")), void 0 !== n3.__p.pc && (t2 += "." + ei + "-" + (n3.__p.pc ? 1 : 0)), void 0 !== n3.__p.pd && (t2 += "." + ii + "-" + (n3.__p.pd ? 1 : 0)), n3.__p.pg && (t2 += "." + oi + "-1"), n3.__p.pk && (t2 += "." + mi + "-1");
          var e2 = (function(r4) {
            if (!r4) return "";
            var n4 = [], t3 = function(r5, t4) {
              void 0 !== t4 && n4.push(r5 + "-" + (t4 ? 1 : 0));
            };
            return t3(fi, r4.pi), t3(ci, r4.pj), t3(vi, r4.pl), delete r4.pi, delete r4.pj, delete r4.pl, n4.join(".");
          })(n3.__p);
          e2 && (t2 += "." + e2);
        }
        return (Mi(r3, Ri) || n3.__p && n3.__p.ph) && (t2 += "." + ui + "-1"), t2;
      } catch (r4) {
        return "";
      }
    }
    function Gi() {
      /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
      var r3, n3, t2 = "function" == typeof Symbol ? Symbol : {}, e2 = t2.iterator || "@@iterator", i2 = t2.toStringTag || "@@toStringTag";
      function o2(t3, e3, i3, o3) {
        var f3 = e3 && e3.prototype instanceof a2 ? e3 : a2, c3 = Object.create(f3.prototype);
        return Fi(c3, "_invoke", (function(t4, e4, i4) {
          var o4, a3, f4, c4 = 0, l3 = i4 || [], v3 = false, d3 = { p: 0, n: 0, v: r3, a: s2, f: s2.bind(r3, 4), d: function(n4, t5) {
            return o4 = n4, a3 = 0, f4 = r3, d3.n = t5, u2;
          } };
          function s2(t5, e5) {
            for (a3 = t5, f4 = e5, n3 = 0; !v3 && c4 && !i5 && n3 < l3.length; n3++) {
              var i5, o5 = l3[n3], s3 = d3.p, y2 = o5[2];
              t5 > 3 ? (i5 = y2 === e5) && (f4 = o5[(a3 = o5[4]) ? 5 : (a3 = 3, 3)], o5[4] = o5[5] = r3) : o5[0] <= s3 && ((i5 = t5 < 2 && s3 < o5[1]) ? (a3 = 0, d3.v = e5, d3.n = o5[1]) : s3 < y2 && (i5 = t5 < 3 || o5[0] > e5 || e5 > y2) && (o5[4] = t5, o5[5] = e5, d3.n = y2, a3 = 0));
            }
            if (i5 || t5 > 1) return u2;
            throw v3 = true, e5;
          }
          return function(i5, l4, y2) {
            if (c4 > 1) throw TypeError("Generator is already running");
            for (v3 && 1 === l4 && s2(l4, y2), a3 = l4, f4 = y2; (n3 = a3 < 2 ? r3 : f4) || !v3; ) {
              o4 || (a3 ? (a3 > 1 && (d3.n = a3 < 3 ? -1 : f4), s2(a3, f4)) : d3.v = f4);
              try {
                if (c4 = 2, o4) {
                  if (a3 || (i5 = "next"), n3 = o4[i5]) {
                    if (!(n3 = n3.call(o4, f4))) throw TypeError("iterator result is not an object");
                    if (!n3.done) return n3;
                    f4 = n3.value, a3 < 2 && (a3 = 0);
                  } else 1 === a3 && (n3 = o4.return) && n3.call(o4), a3 < 2 && (f4 = TypeError("The iterator does not provide a '" + i5 + "' method"), a3 = 1);
                  o4 = r3;
                } else if ((n3 = (v3 = d3.n < 0) ? f4 : t4.call(e4, d3)) !== u2) break;
              } catch (n4) {
                o4 = r3, a3 = 1, f4 = n4;
              } finally {
                c4 = 1;
              }
            }
            return { value: n3, done: v3 };
          };
        })(t3, i3, o3), true), c3;
      }
      var u2 = {};
      function a2() {
      }
      function f2() {
      }
      function c2() {
      }
      n3 = Object.getPrototypeOf;
      var l2 = [][e2] ? n3(n3([][e2]())) : (Fi(n3 = {}, e2, function() {
        return this;
      }), n3), v2 = c2.prototype = a2.prototype = Object.create(l2);
      function d2(r4) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(r4, c2) : (r4.__proto__ = c2, Fi(r4, i2, "GeneratorFunction")), r4.prototype = Object.create(v2), r4;
      }
      return f2.prototype = c2, Fi(v2, "constructor", c2), Fi(c2, "constructor", f2), f2.displayName = "GeneratorFunction", Fi(c2, i2, "GeneratorFunction"), Fi(v2), Fi(v2, i2, "Generator"), Fi(v2, e2, function() {
        return this;
      }), Fi(v2, "toString", function() {
        return "[object Generator]";
      }), (Gi = function() {
        return { w: o2, m: d2 };
      })();
    }
    function Fi(r3, n3, t2, e2) {
      var i2 = Object.defineProperty;
      try {
        i2({}, "", {});
      } catch (r4) {
        i2 = 0;
      }
      Fi = function(r4, n4, t3, e3) {
        function o2(n5, t4) {
          Fi(r4, n5, function(r5) {
            return this._invoke(n5, t4, r5);
          });
        }
        n4 ? i2 ? i2(r4, n4, { value: t3, enumerable: !e3, configurable: !e3, writable: !e3 }) : r4[n4] = t3 : (o2("next", 0), o2("throw", 1), o2("return", 2));
      }, Fi(r3, n3, t2, e2);
    }
    function Li(r3, n3, t2, e2, i2, o2, u2) {
      try {
        var a2 = r3[o2](u2), f2 = a2.value;
      } catch (r4) {
        return void t2(r4);
      }
      a2.done ? n3(f2) : Promise.resolve(f2).then(e2, i2);
    }
    function Di(r3) {
      return function() {
        var n3 = this, t2 = arguments;
        return new Promise(function(e2, i2) {
          var o2 = r3.apply(n3, t2);
          function u2(r4) {
            Li(o2, e2, i2, u2, a2, "next", r4);
          }
          function a2(r4) {
            Li(o2, e2, i2, u2, a2, "throw", r4);
          }
          u2(void 0);
        });
      };
    }
    var zi = 0, $i = 0, Zi = "aam-em", Hi = "aam-pn", Xi = { email: /* @__PURE__ */ Object.create(null), phoneNumber: /* @__PURE__ */ Object.create(null) }, Bi = { email: /* @__PURE__ */ Object.create(null), phoneNumber: /* @__PURE__ */ Object.create(null) };
    function Ki(r3) {
      var n3 = r3.split(L);
      return n3[n3.length - 1] || "";
    }
    function Ji(r3, n3, t2) {
      for (var e2 = Xi[r3], i2 = Bi[r3], o2 = 0; o2 < n3.length; o2++) {
        var u2 = n3[o2], a2 = Ki(t2[o2] || "");
        if (u2 && a2) {
          var f2 = u2.element && u2.element.ownerDocument;
          f2 && f2 !== document ? i2[a2] || (e2[a2] = true) : (i2[a2] = true, delete e2[a2]);
        }
      }
    }
    function Wi(r3, n3, t2, e2) {
      if ("string" == typeof t2 && t2) {
        for (var i2, o2 = t2.split(D), u2 = 0; u2 < o2.length; u2++) {
          var a2 = Ki(o2[u2] || "");
          if (Xi[e2][a2]) {
            i2 = 1;
            break;
          }
          Bi[e2][a2] && (i2 = 0);
        }
        void 0 !== i2 && xi(r3, n3, i2);
      }
    }
    function Yi() {
      dt(Zi), Ci && Ci(), zi++, Ci = Ye(no, Zi, { totalTimePercentage: C, cpuTimePercentage: x }, P, k, 0, true);
    }
    function qi() {
      dt(Hi), Pi && Pi(), $i++, Pi = Ye(eo, Hi, { totalTimePercentage: $.i, cpuTimePercentage: $.t }, $.u, $.l, 0, true);
    }
    function Vi() {
      Ci && Ci(), zi++, Ci = void 0;
    }
    function Qi() {
      Pi && Pi(), $i++, Pi = void 0;
    }
    function ro(r3, n3) {
      for (var t2 = 0; t2 < r3.length; t2++) if (-1 === n3.indexOf(r3[t2] || "")) return true;
      return false;
    }
    function no() {
      return to.apply(this, arguments);
    }
    function to() {
      return (to = Di(Gi().m(function r3() {
        var n3, t2, e2, i2, o2, u2, a2;
        return Gi().w(function(r4) {
          for (; ; ) switch (r4.n) {
            case 0:
              return st(Zi), n3 = zi, r4.n = 1, ke(Zi);
            case 1:
              if (t2 = r4.v, n3 === zi) {
                r4.n = 2;
                break;
              }
              return mt(Zi), r4.a(2);
            case 2:
              e2 = De(t2), Ji("email", t2, e2), i2 = false !== rdt.enableFirstPartyCookies, (0 !== e2.length || i2) && (o2 = Ze(t2, e2), u2 = $e(e2, o2), 0 !== (a2 = Xe(u2).slice(0, G)).length && (rdt.config.auto_em = a2.join(D), ro(a2, e2) && (rdt.autoEmailsFromCookie = true)), 0 !== e2.length && i2 && ur()), mt(Zi);
            case 3:
              return r4.a(2);
          }
        }, r3);
      }))).apply(this, arguments);
    }
    function eo() {
      return io.apply(this, arguments);
    }
    function io() {
      return (io = Di(Gi().m(function r3() {
        var n3, t2, e2, i2, o2, u2, a2;
        return Gi().w(function(r4) {
          for (; ; ) switch (r4.n) {
            case 0:
              return st(Hi), n3 = $i, r4.n = 1, te(Hi);
            case 1:
              if (t2 = r4.v, n3 === $i) {
                r4.n = 2;
                break;
              }
              return mt(Hi), r4.a(2);
            case 2:
              e2 = be(t2), Ji("phoneNumber", t2, e2), i2 = false !== rdt.enableFirstPartyCookies, (0 !== e2.length || i2) && (o2 = Ee(e2), u2 = Se(o2), 0 !== (a2 = u2.slice(0, $.h)).length && (rdt.config.auto_pn = a2.join($.S), ro(a2, e2) && (rdt.autoPhoneNumbersFromCookie = true)), 0 !== e2.length && i2 && ar()), mt(Hi);
            case 3:
              return r4.a(2);
          }
        }, r3);
      }))).apply(this, arguments);
    }
    var oo = 1, uo = 2, ao = 3, fo = 4, co = 5, lo = 6, vo = 7, so = 10, yo = 11, mo = 12, po = 13, ho = 14, bo = 'script[type="application/ld+json"]', wo = { email: 1, phone: 1, telephone: 1, fax: 1, faxnumber: 1, address: 1, zip: 1, postalcode: 1, username: 1, user_id: 1, userid: 1, profile_id: 1, profileid: 1, first_name: 1, firstname: 1, last_name: 1, lastname: 1, gender: 1, birthdate: 1, ip_address: 1, ipaddress: 1, drivers_license: 1, driverslicense: 1, passport: 1, geo: 1, latitude: 1, longitude: 1, location: 1, user: 1, auth: 1, token: 1, session: 1, password: 1 }, go = { Person: 1, UserProfile: 1 }, So = { MedicalCondition: 1, Drug: 1, TherapeuticProcedure: 1 }, Eo = { health: 1, medical: 1, pharma: 1, fitness: 1 }, To = /medical|pharma|health|patient|diagnosis|prescription|treatment|condition|clinical/i, Oo = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, _o = /^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/, Ao = "[0-9a-fA-F]{1,4}", jo = new RegExp("^(?:" + "(?:".concat(Ao, ":){7}").concat(Ao) + "|(?:".concat(Ao, ":){1,6}(?::").concat(Ao, "){1,6}") + "|(?:".concat(Ao, ":){1,7}:") + "|::(?:".concat(Ao, ":){0,6}").concat(Ao) + ")$"), Io = /^\+\d{7,15}$/, No = /^\(?\d{3}\)?[\s\-.]\d{3}[\s\-.]\d{4}$/, xo = /[\s\-.()]/g;
    function Co(r3) {
      if ("string" != typeof r3 || 0 === r3.length) return false;
      var n3 = r3;
      (n3[0] <= " " || n3[n3.length - 1] <= " ") && (n3 = n3.trim());
      var t2 = n3.slice(0, 7).toLowerCase();
      "mailto:" === t2 ? n3 = n3.slice(7) : "tel:" === t2.slice(0, 4) && (n3 = n3.slice(4));
      var e2 = n3.length;
      if (e2 < 7 || e2 > 255) return false;
      for (var i2 = false, o2 = 0, u2 = false, a2 = false, f2 = 0; f2 < e2; f2++) {
        var c2 = n3[f2];
        "@" === c2 ? i2 = true : ":" === c2 ? o2++ : "+" === c2 ? u2 = true : c2 >= "0" && c2 <= "9" && (a2 = true);
      }
      return i2 ? Oo.test(n3) : o2 > 0 ? !(o2 < 3 || o2 > 7 || e2 > 39) && jo.test(n3) : !!a2 && (!!_o.test(n3) || (!(!u2 || !Io.test(n3.replace(xo, ""))) || No.test(n3)));
    }
    function Po(r3, n3) {
      var t2 = "undefined" != typeof Symbol && r3[Symbol.iterator] || r3["@@iterator"];
      if (!t2) {
        if (Array.isArray(r3) || (t2 = (function(r4, n4) {
          if (r4) {
            if ("string" == typeof r4) return ko(r4, n4);
            var t3 = {}.toString.call(r4).slice(8, -1);
            return "Object" === t3 && r4.constructor && (t3 = r4.constructor.name), "Map" === t3 || "Set" === t3 ? Array.from(r4) : "Arguments" === t3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t3) ? ko(r4, n4) : void 0;
          }
        })(r3)) || n3 && r3 && "number" == typeof r3.length) {
          t2 && (r3 = t2);
          var e2 = 0, i2 = function() {
          };
          return { s: i2, n: function() {
            return e2 >= r3.length ? { done: true } : { done: false, value: r3[e2++] };
          }, e: function(r4) {
            throw r4;
          }, f: i2 };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var o2, u2, a2 = true;
      return { s: function() {
        t2 = t2.call(r3);
      }, n: function() {
        a2 = true;
        var r4 = t2.next();
        return r4.done ? { done: true } : { value: r4.value, done: a2 = false };
      }, e: function(r4) {
        o2 = true, u2 = r4;
      }, f: function() {
        try {
          a2 || null == t2.return || t2.return();
        } finally {
          if (o2) throw u2;
        }
      } };
    }
    function ko(r3, n3) {
      (null == n3 || n3 > r3.length) && (n3 = r3.length);
      for (var t2 = 0, e2 = Array(n3); t2 < n3; t2++) e2[t2] = r3[t2];
      return e2;
    }
    function Ro(r3) {
      return Ro = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(r4) {
        return typeof r4;
      } : function(r4) {
        return r4 && "function" == typeof Symbol && r4.constructor === Symbol && r4 !== Symbol.prototype ? "symbol" : typeof r4;
      }, Ro(r3);
    }
    var Mo = /^https?:\/\/schema\.org\//, Uo = /^https?:\/\/schema\.org\/?$/, Go = null, Fo = null, Lo = false;
    function Do() {
      var r3 = (function() {
        for (var r4 = document.querySelectorAll(bo), n4 = "".concat(location.href, "|").concat(document.title, "|").concat(r4.length), t3 = 0; t3 < r4.length; t3++) {
          var e3, i3 = (null === (e3 = r4[t3]) || void 0 === e3 ? void 0 : e3.textContent) || "";
          if (i3) {
            var o3 = i3.length > 40 ? i3.slice(0, 20) + i3.slice(-20) : i3;
            n4 += "|".concat(i3.length, ":").concat(o3);
          } else n4 += "|".concat(0, ":");
        }
        return n4;
      })();
      if (r3 === Go && null !== Fo) return Fo;
      Go = r3;
      var n3 = false, t2 = document.querySelectorAll(bo);
      if (0 === t2.length) return Fo = { ld: [], truncated: false };
      for (var e2 = [], i2 = {}, o2 = 0, u2 = 0; u2 < t2.length; u2++) {
        var a2 = t2[u2];
        if (a2) try {
          var f2 = a2.textContent;
          if (!f2) continue;
          var c2 = JSON.parse(f2.trim()), l2 = void 0, v2 = false;
          if (Array.isArray(c2)) l2 = c2;
          else {
            if (null === c2 || "object" !== Ro(c2)) continue;
            var d2 = c2;
            l2 = (v2 = Xo(d2["@context"])) && Array.isArray(d2["@graph"]) ? d2["@graph"] : [c2];
          }
          var s2, y2 = Po(l2);
          try {
            for (y2.s(); !(s2 = y2.n()).done; ) {
              var m2 = s2.value;
              if (m2 && "object" === Ro(m2) && !Array.isArray(m2)) {
                var p2 = m2;
                if (v2 || Xo(p2["@context"])) {
                  var h2 = zo(p2);
                  if (h2) {
                    var b2 = JSON.stringify(h2);
                    i2[b2] || (b2.length > 1e4 || o2 + b2.length > 5e4 ? n3 = true : (i2[b2] = 1, e2.push(h2), o2 += b2.length));
                  }
                }
              }
            }
          } catch (r4) {
            y2.e(r4);
          } finally {
            y2.f();
          }
        } catch (r4) {
        }
      }
      return Fo = { ld: e2, truncated: n3 };
    }
    function zo(r3) {
      var n3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      if (!(n3 >= 10 || "string" == typeof r3 && Co(r3))) {
        if (Array.isArray(r3)) {
          var t2, e2 = [], i2 = Po(r3);
          try {
            for (i2.s(); !(t2 = i2.n()).done; ) {
              var o2 = zo(t2.value, n3 + 1);
              void 0 !== o2 && e2.push(o2);
            }
          } catch (r4) {
            i2.e(r4);
          } finally {
            i2.f();
          }
          return e2.length > 0 ? e2 : void 0;
        }
        if (null !== r3 && "object" === Ro(r3)) {
          var u2 = r3["@type"];
          if ("string" == typeof u2 && (Ho(u2) && (Lo = true), Zo(u2))) return;
          if (Array.isArray(u2)) {
            var a2, f2 = Po(u2);
            try {
              for (f2.s(); !(a2 = f2.n()).done; ) {
                var c2 = a2.value;
                if ("string" == typeof c2 && (Ho(c2) && (Lo = true), Zo(c2))) return;
              }
            } catch (r4) {
              f2.e(r4);
            } finally {
              f2.f();
            }
          }
          for (var l2 = {}, v2 = false, d2 = 0, s2 = Object.keys(r3); d2 < s2.length; d2++) {
            var y2 = s2[d2];
            if (!wo[y2.toLowerCase()]) {
              var m2 = r3[y2];
              if (void 0 !== m2) {
                var p2 = zo(m2, n3 + 1);
                void 0 !== p2 && (l2[y2] = p2, v2 = true);
              }
            }
          }
          if (v2 && void 0 !== l2["@type"]) {
            var h2 = l2["@type"];
            "string" == typeof h2 ? l2["@type"] = $o(h2) : Array.isArray(h2) && (l2["@type"] = h2.map(function(r4) {
              return "string" == typeof r4 ? $o(r4) : r4;
            }));
          }
          return v2 ? l2 : void 0;
        }
        return r3;
      }
    }
    function $o(r3) {
      var n3 = r3.replace(Mo, ""), t2 = n3.indexOf(":");
      return -1 !== t2 ? n3.substring(t2 + 1) : n3;
    }
    function Zo(r3) {
      return !!go[$o(r3)];
    }
    function Ho(r3) {
      return !!So[$o(r3)];
    }
    function Xo(r3) {
      if ("string" == typeof r3) return Uo.test(r3);
      if (Array.isArray(r3)) {
        var n3, t2 = Po(r3);
        try {
          for (t2.s(); !(n3 = t2.n()).done; ) {
            if (Xo(n3.value)) return true;
          }
        } catch (r4) {
          t2.e(r4);
        } finally {
          t2.f();
        }
        return false;
      }
      if (null !== r3 && "object" === Ro(r3)) {
        var e2 = r3["@vocab"];
        return "string" == typeof e2 && Uo.test(e2);
      }
      return false;
    }
    var Bo = { "og:image": 1, "og:image:url": 1, "og:image:secure_url": 1, "og:video": 1, "og:video:url": 1, "og:video:secure_url": 1, "og:audio": 1, "og:audio:url": 1, "og:audio:secure_url": 1, "og:tag": 1, "og:locale:alternate": 1, "article:tag": 1, "book:tag": 1, "video:tag": 1, "product:image": 1 }, Ko = { og: 1, product: 1, music: 1, video: 1, article: 1, book: 1, website: 1, twitter: 1 };
    function Jo(r3) {
      try {
        for (var n3 = document.querySelectorAll('meta[property="og:type"], meta[name="og:type"]'), t2 = 0; t2 < n3.length; t2++) {
          var e2 = n3[t2];
          if (e2) {
            var i2 = Wo(e2).content.trim().toLowerCase();
            if (i2 && r3(i2)) return true;
          }
        }
        return false;
      } catch (r4) {
        return false;
      }
    }
    function Wo(r3) {
      return { name: r3.getAttribute("property") || r3.getAttribute("name") || "", content: r3.getAttribute("content") || "" };
    }
    function Yo(r3) {
      if (!r3) return false;
      var n3 = r3.toLowerCase();
      if (wo[n3]) return true;
      for (var t2 = r3.split(":"), e2 = 0; e2 < t2.length; e2++) {
        var i2 = t2[e2] || "";
        if (wo[i2.toLowerCase()]) return true;
        for (var o2 = i2.replace(/([a-z])([A-Z])/g, "$1\0$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1\0$2").toLowerCase().split(/[-_.\0]/), u2 = 0; u2 < o2.length; u2++) {
          var a2;
          if (o2[u2] && wo[null !== (a2 = o2[u2]) && void 0 !== a2 ? a2 : ""]) return true;
        }
      }
      return false;
    }
    function qo() {
      return (function() {
        try {
          return To.test(document.title || "");
        } catch (r3) {
          return false;
        }
      })() ? so : Jo(function(r3) {
        return !!Eo[r3];
      }) ? yo : (Do(), Lo ? mo : 0);
    }
    function Vo() {
      var r3, n3;
      if (Jo(function(r4) {
        return "profile" === r4;
      })) return { payload: null, status: po };
      var t2 = qo();
      if (0 !== t2) return { payload: null, status: t2 };
      var e2 = document.title, i2 = (null === (r3 = document.querySelector('meta[name="description"]')) || void 0 === r3 ? void 0 : r3.getAttribute("content")) || "", o2 = (null === (n3 = document.querySelector('meta[name="keywords"]')) || void 0 === n3 ? void 0 : n3.getAttribute("content")) || "", u2 = (function() {
        for (var r4 = document.querySelectorAll("meta"), n4 = {}, t3 = 0, e3 = false, i3 = 0; i3 < r4.length; i3++) {
          var o3 = r4[i3];
          if (o3) {
            var u3 = Wo(o3), a3 = u3.name, f2 = u3.content, c2 = a3.toLowerCase().trim(), l2 = f2.trim();
            if (c2 && l2) {
              var v2 = c2.indexOf(":");
              if (!(v2 <= 0) && Ko[c2.slice(0, v2)] && !Yo(a3.trim()) && (l2.length > 500 && (l2 = l2.slice(0, 500), e3 = true), !Co(l2) && (Bo[c2] || void 0 === n4[c2]))) {
                var d2 = c2.length + l2.length + 8;
                if (t3 + d2 > 1e4) e3 = true;
                else {
                  if (Bo[c2]) if (n4[c2]) {
                    if (!(Array.isArray(n4[c2]) && n4[c2].length < 10)) {
                      e3 = true;
                      continue;
                    }
                    n4[c2].push(l2);
                  } else n4[c2] = [l2];
                  else n4[c2] = l2;
                  t3 += d2;
                }
              }
            }
          }
        }
        return { og: n4, truncated: e3 };
      })(), a2 = Do();
      return { payload: { pm: { meta: { title: e2, description: i2, keywords: o2 }, og: u2.og, ld: a2.ld } }, status: Qo(u2.truncated, a2.truncated) };
    }
    function Qo(r3, n3) {
      return r3 && n3 ? lo : r3 ? fo : n3 ? co : oo;
    }
    function ru(r3) {
      return ru = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(r4) {
        return typeof r4;
      } : function(r4) {
        return r4 && "function" == typeof Symbol && r4.constructor === Symbol && r4 !== Symbol.prototype ? "symbol" : typeof r4;
      }, ru(r3);
    }
    function nu(r3) {
      var n3 = (function(r4) {
        try {
          return window.sessionStorage.getItem(r4);
        } catch (r5) {
          return null;
        }
      })(r3);
      if (!n3) return null;
      try {
        var t2 = JSON.parse(n3);
        return t2 && "object" === ru(t2) ? t2 : null;
      } catch (r4) {
        return null;
      }
    }
    function tu(r3, n3) {
      try {
        return (function(r4, n4) {
          try {
            return window.sessionStorage.setItem(r4, n4), true;
          } catch (r5) {
            return false;
          }
        })(r3, JSON.stringify(n3));
      } catch (r4) {
        return false;
      }
    }
    var eu, iu = "_rdt_cfg";
    function ou() {
      var r3;
      return null !== (r3 = nu(iu)) && void 0 !== r3 ? r3 : null;
    }
    function uu() {
      !(function(r3) {
        try {
          return window.sessionStorage.removeItem(r3), true;
        } catch (r4) {
          return false;
        }
      })(iu);
    }
    function au(r3, n3) {
      if (r3) if (n3.esc) !(function(r4) {
        tu(iu, r4);
      })({ pixelId: r3, esc: n3.esc });
      else {
        var t2 = ou();
        t2 && t2.pixelId === r3 && uu();
      }
    }
    function fu(r3) {
      var n3, t2 = (function(r4) {
        if (!r4) return null;
        var n4 = ou();
        return n4 && n4.pixelId === r4 ? n4.esc && "boolean" == typeof n4.esc.page_metadata ? { esc: n4.esc } : (uu(), null) : null;
      })(r3);
      t2 && t2.esc && lu(null !== (n3 = t2.esc.page_metadata) && void 0 !== n3 ? n3 : null);
    }
    function cu(r3) {
      var n3, t2, e2, i2 = r3.esc;
      (lu(i2 && null !== (n3 = i2.page_metadata) && void 0 !== n3 ? n3 : null), (function(r4) {
        var n4 = eu;
        if (eu = void 0, n4) try {
          n4();
        } catch (r5) {
        }
        r4 && (eu = ft(r4));
      })(r3.pixelEventConfigs), r3.aam) && (function(r4) {
        var n4, t3;
        rdt.aam = { email: null !== (n4 = r4.email) && void 0 !== n4 ? n4 : null, phoneNumber: null !== (t3 = r4.phoneNumber) && void 0 !== t3 ? t3 : null }, rdt.aam.email ? Yi() : Vi();
        rdt.aam.phoneNumber ? qi() : Qi();
      })({ email: null !== (t2 = r3.aam.email) && void 0 !== t2 ? t2 : null, phoneNumber: null !== (e2 = r3.aam.phone_number) && void 0 !== e2 ? e2 : null });
      au(r3.pixelId || rdt.pixelId, { esc: r3.esc });
    }
    function lu(r3) {
      rdt.esc = { pm: r3 }, rdt.esc.pm && Vo(), rdt.__p && (rdt.__p.pe = true);
    }
    function vu(r3) {
      return vu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(r4) {
        return typeof r4;
      } : function(r4) {
        return r4 && "function" == typeof Symbol && r4.constructor === Symbol && r4 !== Symbol.prototype ? "symbol" : typeof r4;
      }, vu(r3);
    }
    function du(r3, n3) {
      var t2 = "undefined" != typeof Symbol && r3[Symbol.iterator] || r3["@@iterator"];
      if (!t2) {
        if (Array.isArray(r3) || (t2 = (function(r4, n4) {
          if (r4) {
            if ("string" == typeof r4) return su(r4, n4);
            var t3 = {}.toString.call(r4).slice(8, -1);
            return "Object" === t3 && r4.constructor && (t3 = r4.constructor.name), "Map" === t3 || "Set" === t3 ? Array.from(r4) : "Arguments" === t3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t3) ? su(r4, n4) : void 0;
          }
        })(r3)) || n3 && r3 && "number" == typeof r3.length) {
          t2 && (r3 = t2);
          var e2 = 0, i2 = function() {
          };
          return { s: i2, n: function() {
            return e2 >= r3.length ? { done: true } : { done: false, value: r3[e2++] };
          }, e: function(r4) {
            throw r4;
          }, f: i2 };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var o2, u2, a2 = true;
      return { s: function() {
        t2 = t2.call(r3);
      }, n: function() {
        a2 = true;
        var r4 = t2.next();
        return r4.done ? { done: true } : { value: r4.value, done: a2 = false };
      }, e: function(r4) {
        o2 = true, u2 = r4;
      }, f: function() {
        try {
          a2 || null == t2.return || t2.return();
        } finally {
          if (o2) throw u2;
        }
      } };
    }
    function su(r3, n3) {
      (null == n3 || n3 > r3.length) && (n3 = r3.length);
      for (var t2 = 0, e2 = Array(n3); t2 < n3; t2++) e2[t2] = r3[t2];
      return e2;
    }
    function yu(r3, n3) {
      for (var t2 = 0; t2 < n3.length; t2++) {
        var e2 = n3[t2];
        e2.enumerable = e2.enumerable || false, e2.configurable = true, "value" in e2 && (e2.writable = true), Object.defineProperty(r3, mu(e2.key), e2);
      }
    }
    function mu(r3) {
      var n3 = (function(r4, n4) {
        if ("object" != vu(r4) || !r4) return r4;
        var t2;
        if ("undefined" != typeof Symbol && void 0 !== (t2 = r4[Symbol.toPrimitive])) {
          var e2 = t2.call(r4, n4 || "default");
          if ("object" != vu(e2)) return e2;
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return ("string" === n4 ? String : Number)(r4);
      })(r3, "string");
      return "symbol" == vu(n3) ? n3 : n3 + "";
    }
    var pu = function(r3, n3) {
      return Object.prototype.hasOwnProperty.call(r3, n3);
    }, hu = (function() {
      return r3 = function r4() {
        var n4, t3, e2;
        !(function(r5, n5) {
          if (!(r5 instanceof n5)) throw new TypeError("Cannot call a class as a function");
        })(this, r4), n4 = this, e2 = void 0, (t3 = mu(t3 = "params")) in n4 ? Object.defineProperty(n4, t3, { value: e2, enumerable: true, configurable: true, writable: true }) : n4[t3] = e2, this.params = {}, this.params.ts = (/* @__PURE__ */ new Date()).valueOf();
      }, (n3 = [{ key: "addParams", value: function(r4) {
        for (var n4 in r4) if (pu(r4, n4)) {
          var t3 = r4[n4];
          void 0 !== t3 && "" !== t3 && (this.isMetadata(n4) ? this.params["m." + n4] = t3 : this.params[n4] = t3);
        }
        return this;
      } }, { key: "isMetadata", value: function(r4) {
        var n4, t3 = du(_);
        try {
          for (t3.s(); !(n4 = t3.n()).done; ) if (r4 === n4.value) return true;
        } catch (r5) {
          t3.e(r5);
        } finally {
          t3.f();
        }
        return false;
      } }, { key: "toQueryString", value: function() {
        var r4 = [];
        for (var n4 in this.params) if (pu(this.params, n4)) {
          var t3 = this.params[n4];
          if (void 0 !== t3) {
            var e2 = "undefined";
            try {
              e2 = Array.isArray(t3) ? encodeURIComponent(t3.join(",")) : encodeURIComponent(t3);
            } catch (r5) {
              tn.warn("unsupported value type for " + n4);
            }
            r4.push(encodeURIComponent(n4) + "=" + e2);
          }
        }
        return "?" + r4.join("&");
      } }]) && yu(r3.prototype, n3), t2 && yu(r3, t2), Object.defineProperty(r3, "prototype", { writable: false }), r3;
      var r3, n3, t2;
    })();
    function bu(r3, n3) {
      if (!r3) return "";
      var t2, e2 = du(r3.slice(1).split("&"));
      try {
        for (e2.s(); !(t2 = e2.n()).done; ) {
          var i2, o2 = t2.value.split("=");
          if (o2[0] === n3) return null !== (i2 = o2[1]) && void 0 !== i2 ? i2 : "";
        }
      } catch (r4) {
        e2.e(r4);
      } finally {
        e2.f();
      }
      return "";
    }
    var wu = ["pm", "partner_ids", "m.products", "auto_pn", "auto_em", "drfr", "esurl", "lead_ids"], gu = ["ts", "id", "event", "uuid", "aaid", "external_id", "idfa", "integration", "opt_out", "sh", "sw", "v", "dpm", "dpcc", "dprc", Si, "mthd", "partner", "partner_version"];
    function Su(r3) {
      for (var n3 = 0, t2 = void 0 !== r3.params.pm; Eu(r3) > 8178 && (n3 = 1, Ou(r3.params) || Tu(r3.params)); ) ;
      return n3 && (xi(r3.params, ai, n3), t2 && void 0 === r3.params.pm && (function(r4, n4, t3) {
        var e2 = r4[Si];
        if (e2) {
          for (var i2 = n4 + "-", o2 = String(e2).split("."), u2 = false, a2 = 0; a2 < o2.length; a2++) {
            var f2 = o2[a2];
            if (void 0 !== f2 && 0 === f2.indexOf(i2)) {
              o2[a2] = i2 + t3, u2 = true;
              break;
            }
          }
          u2 ? r4[Si] = o2.join(".") : xi(r4, n4, t3);
        } else xi(r4, n4, t3);
      })(r3.params, pi, ho)), r3;
    }
    function Eu(r3) {
      return (e + r3.toQueryString()).length;
    }
    function Tu(r3) {
      for (var n3 = Object.keys(r3).reverse(), t2 = wu.concat(n3), e2 = 0; e2 < t2.length; e2++) {
        var i2 = t2[e2];
        if (void 0 !== i2 && -1 === gu.indexOf(i2) && Au(r3, i2)) return true;
      }
      return false;
    }
    function Ou(r3) {
      for (var n3 = Object.keys(r3).reverse(), t2 = 0; t2 < n3.length; t2++) {
        var e2 = n3[t2];
        if (void 0 !== e2 && _u(r3[e2])) return delete r3[e2], true;
      }
      return false;
    }
    function _u(r3) {
      return "" === r3 || Array.isArray(r3) && 0 === r3.length;
    }
    function Au(r3, n3) {
      if (void 0 === n3 || void 0 === r3[n3]) return false;
      var t2 = r3[n3];
      if ("m.products" === n3 && "string" == typeof t2) try {
        var e2 = JSON.parse(t2), i2 = false;
        if (Array.isArray(e2)) for (var o2 = 0; o2 < e2.length; o2++) {
          var u2 = e2[o2];
          u2 && void 0 !== u2.itemGroupId && (delete u2.itemGroupId, i2 = true);
        }
        if (i2) return r3[n3] = JSON.stringify(e2), true;
      } catch (r4) {
      }
      if (Array.isArray(t2)) {
        var a2 = t2.slice(0, t2.length - 1);
        return a2.length ? r3[n3] = a2 : delete r3[n3], true;
      }
      return delete r3[n3], true;
    }
    function ju() {
      /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
      var r3, n3, t2 = "function" == typeof Symbol ? Symbol : {}, e2 = t2.iterator || "@@iterator", i2 = t2.toStringTag || "@@toStringTag";
      function o2(t3, e3, i3, o3) {
        var f3 = e3 && e3.prototype instanceof a2 ? e3 : a2, c3 = Object.create(f3.prototype);
        return Iu(c3, "_invoke", (function(t4, e4, i4) {
          var o4, a3, f4, c4 = 0, l3 = i4 || [], v3 = false, d3 = { p: 0, n: 0, v: r3, a: s2, f: s2.bind(r3, 4), d: function(n4, t5) {
            return o4 = n4, a3 = 0, f4 = r3, d3.n = t5, u2;
          } };
          function s2(t5, e5) {
            for (a3 = t5, f4 = e5, n3 = 0; !v3 && c4 && !i5 && n3 < l3.length; n3++) {
              var i5, o5 = l3[n3], s3 = d3.p, y2 = o5[2];
              t5 > 3 ? (i5 = y2 === e5) && (f4 = o5[(a3 = o5[4]) ? 5 : (a3 = 3, 3)], o5[4] = o5[5] = r3) : o5[0] <= s3 && ((i5 = t5 < 2 && s3 < o5[1]) ? (a3 = 0, d3.v = e5, d3.n = o5[1]) : s3 < y2 && (i5 = t5 < 3 || o5[0] > e5 || e5 > y2) && (o5[4] = t5, o5[5] = e5, d3.n = y2, a3 = 0));
            }
            if (i5 || t5 > 1) return u2;
            throw v3 = true, e5;
          }
          return function(i5, l4, y2) {
            if (c4 > 1) throw TypeError("Generator is already running");
            for (v3 && 1 === l4 && s2(l4, y2), a3 = l4, f4 = y2; (n3 = a3 < 2 ? r3 : f4) || !v3; ) {
              o4 || (a3 ? (a3 > 1 && (d3.n = a3 < 3 ? -1 : f4), s2(a3, f4)) : d3.v = f4);
              try {
                if (c4 = 2, o4) {
                  if (a3 || (i5 = "next"), n3 = o4[i5]) {
                    if (!(n3 = n3.call(o4, f4))) throw TypeError("iterator result is not an object");
                    if (!n3.done) return n3;
                    f4 = n3.value, a3 < 2 && (a3 = 0);
                  } else 1 === a3 && (n3 = o4.return) && n3.call(o4), a3 < 2 && (f4 = TypeError("The iterator does not provide a '" + i5 + "' method"), a3 = 1);
                  o4 = r3;
                } else if ((n3 = (v3 = d3.n < 0) ? f4 : t4.call(e4, d3)) !== u2) break;
              } catch (n4) {
                o4 = r3, a3 = 1, f4 = n4;
              } finally {
                c4 = 1;
              }
            }
            return { value: n3, done: v3 };
          };
        })(t3, i3, o3), true), c3;
      }
      var u2 = {};
      function a2() {
      }
      function f2() {
      }
      function c2() {
      }
      n3 = Object.getPrototypeOf;
      var l2 = [][e2] ? n3(n3([][e2]())) : (Iu(n3 = {}, e2, function() {
        return this;
      }), n3), v2 = c2.prototype = a2.prototype = Object.create(l2);
      function d2(r4) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(r4, c2) : (r4.__proto__ = c2, Iu(r4, i2, "GeneratorFunction")), r4.prototype = Object.create(v2), r4;
      }
      return f2.prototype = c2, Iu(v2, "constructor", c2), Iu(c2, "constructor", f2), f2.displayName = "GeneratorFunction", Iu(c2, i2, "GeneratorFunction"), Iu(v2), Iu(v2, i2, "Generator"), Iu(v2, e2, function() {
        return this;
      }), Iu(v2, "toString", function() {
        return "[object Generator]";
      }), (ju = function() {
        return { w: o2, m: d2 };
      })();
    }
    function Iu(r3, n3, t2, e2) {
      var i2 = Object.defineProperty;
      try {
        i2({}, "", {});
      } catch (r4) {
        i2 = 0;
      }
      Iu = function(r4, n4, t3, e3) {
        function o2(n5, t4) {
          Iu(r4, n5, function(r5) {
            return this._invoke(n5, t4, r5);
          });
        }
        n4 ? i2 ? i2(r4, n4, { value: t3, enumerable: !e3, configurable: !e3, writable: !e3 }) : r4[n4] = t3 : (o2("next", 0), o2("throw", 1), o2("return", 2));
      }, Iu(r3, n3, t2, e2);
    }
    function Nu(r3, n3) {
      var t2 = Object.keys(r3);
      if (Object.getOwnPropertySymbols) {
        var e2 = Object.getOwnPropertySymbols(r3);
        n3 && (e2 = e2.filter(function(n4) {
          return Object.getOwnPropertyDescriptor(r3, n4).enumerable;
        })), t2.push.apply(t2, e2);
      }
      return t2;
    }
    function xu(r3) {
      for (var n3 = 1; n3 < arguments.length; n3++) {
        var t2 = null != arguments[n3] ? arguments[n3] : {};
        n3 % 2 ? Nu(Object(t2), true).forEach(function(n4) {
          Cu(r3, n4, t2[n4]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r3, Object.getOwnPropertyDescriptors(t2)) : Nu(Object(t2)).forEach(function(n4) {
          Object.defineProperty(r3, n4, Object.getOwnPropertyDescriptor(t2, n4));
        });
      }
      return r3;
    }
    function Cu(r3, n3, t2) {
      return (n3 = (function(r4) {
        var n4 = (function(r5, n5) {
          if ("object" != ku(r5) || !r5) return r5;
          var t3;
          if ("undefined" != typeof Symbol && void 0 !== (t3 = r5[Symbol.toPrimitive])) {
            var e2 = t3.call(r5, n5 || "default");
            if ("object" != ku(e2)) return e2;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }
          return ("string" === n5 ? String : Number)(r5);
        })(r4, "string");
        return "symbol" == ku(n4) ? n4 : n4 + "";
      })(n3)) in r3 ? Object.defineProperty(r3, n3, { value: t2, enumerable: true, configurable: true, writable: true }) : r3[n3] = t2, r3;
    }
    function Pu(r3, n3, t2, e2, i2, o2, u2) {
      try {
        var a2 = r3[o2](u2), f2 = a2.value;
      } catch (r4) {
        return void t2(r4);
      }
      a2.done ? n3(f2) : Promise.resolve(f2).then(e2, i2);
    }
    function ku(r3) {
      return ku = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(r4) {
        return typeof r4;
      } : function(r4) {
        return r4 && "function" == typeof Symbol && r4.constructor === Symbol && r4 !== Symbol.prototype ? "symbol" : typeof r4;
      }, ku(r3);
    }
    var Ru = false;
    function Mu(r3, n3) {
      var t2 = (function(r4) {
        if (r4 && r4.pm) try {
          return JSON.stringify(r4.pm);
        } catch (r5) {
        }
      })(n3);
      void 0 !== t2 && r3.addParams({ pm: t2 }), new Image().src = e + Su(r3).toQueryString();
    }
    function Uu(r3) {
      return r3 >= 500 && r3 < 600 ? ji : r3 >= 400 && r3 < 500 ? Ai : Ii;
    }
    function Gu(r3, n3, t2) {
      return r3.addParams({ mthd: "FGET" }), xi(r3.params, hi, t2), Mu(r3, n3), r3.params;
    }
    var Fu = function(r3) {
      var n3 = [];
      return Object.keys(r3).forEach(function(t2) {
        var e2, i2 = r3[t2];
        void 0 !== i2 && n3.push(encodeURIComponent(t2) + "=" + encodeURIComponent((e2 = i2, Array.isArray(e2) ? e2.join(",") : null !== e2 && "object" === ku(e2) ? JSON.stringify(e2) : String(e2))));
      }), n3.join("&");
    }, Lu = ["id", "event", "click_id"], Du = function(r3) {
      var n3 = [];
      return Lu.forEach(function(t2) {
        var e2 = r3[t2];
        "string" == typeof e2 && e2.length && n3.push(t2 + "=" + encodeURIComponent(e2));
      }), n3.length ? i + "?" + n3.join("&") : i;
    };
    function zu() {
      var r3;
      return r3 = ju().m(function r4(n3, t2) {
        var e2, i2, o2, u2, a2, f2, c2, l2, v2, d2, s2, y2;
        return ju().w(function(r5) {
          for (; ; ) switch (r5.p = r5.n) {
            case 0:
              if (!Ru) {
                r5.n = 1;
                break;
              }
              return r5.a(2, Gu(n3, t2, Ti));
            case 1:
              if ("function" == typeof fetch) {
                r5.n = 2;
                break;
              }
              return Ru = true, r5.a(2, Gu(n3, t2, Ei));
            case 2:
              return r5.p = 2, i2 = "function" == typeof AbortController ? new AbortController() : void 0, e2 = i2 ? setTimeout(function() {
                try {
                  i2.abort();
                } catch (r6) {
                }
              }, 8e3) : void 0, o2 = xu(xu({}, n3.params), {}, { mthd: "POST" }, null != t2 ? t2 : {}), u2 = Fu(o2), a2 = u2.length <= 6e4, f2 = Du(n3.params), c2 = fetch(f2, { method: "POST", body: u2, headers: { "Content-Type": "application/x-www-form-urlencoded" }, credentials: "include", keepalive: a2, signal: i2 ? i2.signal : null }), r5.p = 3, r5.n = 4, c2;
            case 4:
              l2 = r5.v, r5.n = 6;
              break;
            case 5:
              return r5.p = 5, s2 = r5.v, Ru = true, v2 = "object" === ku(s2) && null !== s2 && "name" in s2 && "AbortError" === s2.name, d2 = v2 ? _i : s2 instanceof TypeError ? Ni : Oi, tn.error("Failed to send POST request: ".concat(s2)), r5.a(2, Gu(n3, t2, d2));
            case 6:
              if (l2.ok) {
                r5.n = 7;
                break;
              }
              return Ru = true, tn.error("Failed to send POST request: HTTP ".concat(l2.status)), r5.a(2, Gu(n3, t2, Uu(l2.status)));
            case 7:
              return r5.a(2, o2);
            case 8:
              return r5.p = 8, y2 = r5.v, Ru = true, tn.error("Failed to send POST request: ".concat(y2)), r5.a(2, Gu(n3, t2, Oi));
            case 9:
              return r5.p = 9, void 0 !== e2 && clearTimeout(e2), r5.f(9);
            case 10:
              return r5.a(2);
          }
        }, r4, null, [[3, 5], [2, 8, 9, 10]]);
      }), zu = function() {
        var n3 = this, t2 = arguments;
        return new Promise(function(e2, i2) {
          var o2 = r3.apply(n3, t2);
          function u2(r4) {
            Pu(o2, e2, i2, u2, a2, "next", r4);
          }
          function a2(r4) {
            Pu(o2, e2, i2, u2, a2, "throw", r4);
          }
          u2(void 0);
        });
      }, zu.apply(this, arguments);
    }
    function $u(r3, t2) {
      var e2 = bu(r3, n2);
      if (e2) return { clickId: e2, source: t2 };
    }
    function Zu() {
      var r3;
      try {
        if (r3 = $u(window.location.search, "location")) return r3;
      } catch (r4) {
      }
      try {
        if (r3 = $u(rdt.context.window.location.search, "same-page")) return r3;
      } catch (r4) {
      }
      try {
        if (r3 = $u(rdt.context.document.location.search, "same-page")) return r3;
      } catch (r4) {
      }
      try {
        if (self.top && (r3 = $u(self.top.location.search, "same-page"))) return r3;
      } catch (r4) {
      }
      try {
        if (r3 = $u(self.location.search, "same-page")) return r3;
      } catch (r4) {
      }
      var t2 = (function() {
        var r4 = "";
        try {
          r4 = rdt.context.document.referrer;
        } catch (r5) {
        }
        if ("string" != typeof r4 || !r4) try {
          r4 = document.referrer;
        } catch (r5) {
        }
        if ("string" != typeof r4 || !r4) return "";
        var t3 = r4.indexOf("?");
        if (-1 !== t3) return bu(r4.slice(t3), n2);
        return "";
      })();
      return t2 ? { clickId: t2, source: "referrer" } : { clickId: "", source: "" };
    }
    function Hu(r3, n3) {
      var t2 = "undefined" != typeof Symbol && r3[Symbol.iterator] || r3["@@iterator"];
      if (!t2) {
        if (Array.isArray(r3) || (t2 = (function(r4, n4) {
          if (r4) {
            if ("string" == typeof r4) return Xu(r4, n4);
            var t3 = {}.toString.call(r4).slice(8, -1);
            return "Object" === t3 && r4.constructor && (t3 = r4.constructor.name), "Map" === t3 || "Set" === t3 ? Array.from(r4) : "Arguments" === t3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t3) ? Xu(r4, n4) : void 0;
          }
        })(r3)) || n3 && r3 && "number" == typeof r3.length) {
          t2 && (r3 = t2);
          var e2 = 0, i2 = function() {
          };
          return { s: i2, n: function() {
            return e2 >= r3.length ? { done: true } : { done: false, value: r3[e2++] };
          }, e: function(r4) {
            throw r4;
          }, f: i2 };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var o2, u2, a2 = true;
      return { s: function() {
        t2 = t2.call(r3);
      }, n: function() {
        a2 = true;
        var r4 = t2.next();
        return r4.done ? { done: true } : { value: r4.value, done: a2 = false };
      }, e: function(r4) {
        o2 = true, u2 = r4;
      }, f: function() {
        try {
          a2 || null == t2.return || t2.return();
        } finally {
          if (o2) throw u2;
        }
      } };
    }
    function Xu(r3, n3) {
      (null == n3 || n3 > r3.length) && (n3 = r3.length);
      for (var t2 = 0, e2 = Array(n3); t2 < n3; t2++) e2[t2] = r3[t2];
      return e2;
    }
    var Bu = ["rdt_cid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_name"];
    function Ku(r3) {
      if (!r3) return "";
      var n3, t2 = [], e2 = Hu(("?" === r3.charAt(0) ? r3.slice(1) : r3).split("&"));
      try {
        for (e2.s(); !(n3 = e2.n()).done; ) {
          var i2 = n3.value, o2 = i2.split("=")[0];
          void 0 !== o2 && -1 !== Bu.indexOf(o2) && t2.push(i2);
        }
      } catch (r4) {
        e2.e(r4);
      } finally {
        e2.f();
      }
      return 0 === t2.length ? "" : "?" + t2.join("&");
    }
    function Ju(r3) {
      if (!r3 || !/^[a-z][a-z0-9+.-]*:\/\//i.test(r3)) return null;
      try {
        if ("undefined" != typeof document && document.createElement) {
          var n3 = document.createElement("a");
          n3.href = r3;
          var t2 = { protocol: n3.protocol, hostname: n3.hostname, pathname: n3.pathname, search: n3.search };
          if (t2.protocol && t2.hostname) return t2;
        }
      } catch (r4) {
      }
      try {
        if ("undefined" != typeof URL) {
          var e2 = new URL(r3);
          return { protocol: e2.protocol, hostname: e2.hostname, pathname: e2.pathname, search: e2.search };
        }
      } catch (r4) {
      }
      return null;
    }
    function Wu(r3) {
      return Yu((function() {
        try {
          var r4 = rdt.context.document.referrer;
          if ("string" == typeof r4 && r4) return r4;
        } catch (r5) {
        }
        try {
          if ("undefined" != typeof window) {
            var n3 = window.rdt.context.document.referrer;
            if ("string" == typeof n3 && n3) return n3;
          }
        } catch (r5) {
        }
        try {
          var t2 = bt();
          if (t2) {
            var e2 = t2.document.referrer;
            if ("string" == typeof e2) return e2;
          }
        } catch (r5) {
        }
        try {
          return document.referrer || "";
        } catch (r5) {
          return "";
        }
      })(), r3);
    }
    function Yu(r3, n3) {
      var t2 = Ju(r3);
      if (!t2 || !t2.hostname || "http:" !== t2.protocol && "https:" !== t2.protocol) return "";
      var e2 = Ju(n3);
      if (!e2 || e2.hostname !== t2.hostname) return t2.protocol + "//" + t2.hostname + "/";
      var i2 = (function(r4) {
        return r4 ? "/" === r4.charAt(0) ? r4 : "/" + r4 : "/";
      })(t2.pathname);
      return (t2.protocol + "//" + t2.hostname + i2 + Ku(t2.search)).slice(0, 2048);
    }
    var qu = 0, Vu = 1;
    function Qu() {
      try {
        return { url: ra(rdt.context.window.location) };
      } catch (r4) {
      }
      try {
        return { url: ra(rdt.context.document.location) };
      } catch (r4) {
      }
      var r3 = bt();
      if (r3) try {
        return { url: ra(r3.location) };
      } catch (r4) {
      }
      var n3 = (function() {
        try {
          return ra(self.location);
        } catch (r4) {
        }
        try {
          return ra(window.location);
        } catch (r4) {
          return "";
        }
      })();
      if (!ht()) return { url: n3 };
      var t2 = (function() {
        try {
          return document.referrer || "";
        } catch (r4) {
          return "";
        }
      })(), e2 = Ju(t2), i2 = (function() {
        try {
          return self.location.ancestorOrigins[0] || "";
        } catch (r4) {
          return "";
        }
      })(), o2 = Ju(n3), u2 = !i2 || !e2 || 0 !== t2.indexOf(i2 + "/") || o2 && o2.hostname === e2.hostname ? "" : Yu(t2, n3);
      return u2 ? { url: u2, frameUrl: n3, frameStatus: Vu } : { url: n3, frameStatus: qu };
    }
    function ra(r3) {
      return (r3.protocol + "//" + r3.host + r3.pathname + Ku(r3.search)).slice(0, 2048);
    }
    var na = window.rdt;
    na || (tn.error("Pixel was not initialized.Please ensure you have included the correct pixel script in your head tag"), en({ type: "Error", exceptionName: "PixelWasNotInitialised", args: [], timestamp: (/* @__PURE__ */ new Date()).valueOf() }));
    var ta = function() {
      if (false !== na.enableFirstPartyCookies) {
        if (!er()) return na.enableFirstPartyCookies = false, void delete na.uuid;
        var r3, n3, t2 = (function() {
          for (var r4 = ir().split(";"), n4 = "", t3 = 1 / 0, e2 = 0; e2 < r4.length; e2++) {
            var i2 = r4[e2].split("=");
            if (i2.length > 1 && q(i2[0]) === l) {
              var o2 = i2[1].split(".");
              if (o2.length > 1) {
                var u2 = parseInt(o2[0], 10);
                !isNaN(u2) && u2 < t3 && (t3 = u2, n4 = i2[1]);
              }
            }
          }
          return n4;
        })() || tr();
        cr(l, t2, 90), na.uuid = (n3 = (r3 = t2).split(".")).length < 2 ? r3 : n3[1], (function() {
          if (rdt.clickId) cr(a, rdt.clickId, 90);
          else {
            var r4 = or(a);
            r4 && (rdt.clickIdFromCookie = true, rdt.clickId = r4, cr(a, r4, 90));
          }
        })(), ur(), ar(), na.enableFirstPartyCookies = true;
      }
    }, ea = function() {
      er() && (lr(l), lr(a), lr(f), lr(c)), na.enableFirstPartyCookies = false, delete na.uuid, na.emailFromCookie && delete na.config.em, na.autoEmailsFromCookie && delete na.config.auto_em, na.phoneNumberFromCookie && delete na.config.pn, na.autoPhoneNumbersFromCookie && delete na.config.auto_pn, na.clickIdFromCookie && delete na.clickId, na.__p && delete na.__p.pl;
    };
    function ia() {
      for (var r3, n3, t2 = arguments.length, e2 = new Array(t2), i2 = 0; i2 < t2; i2++) e2[i2] = arguments[i2];
      var o2, u2, f2, c2, l2, v2, b2, g2, S2, _2 = void 0, j2 = void 0;
      switch (e2[0]) {
        case y:
          na.pixelId = String(e2[1]);
          var I2 = Or(e2[2]);
          na.debug = true === I2.debug, na.__p = (g2 = na.__p, S2 = {}, g2 ? g2.pg ? (S2.pg = true, S2) : void 0 === g2.pf ? S2 : g2.pf !== na.pixelId ? (S2.pg = true, S2) : (S2.pf = na.pixelId, void 0 !== g2.pe && (S2.pe = g2.pe), void 0 !== g2.pc && (S2.pc = g2.pc), S2) : S2), na.__p.pm = true;
          try {
            na.__p.pd = document.currentScript.src.indexOf("?pixel_id=") > -1;
          } catch (r4) {
            na.__p.pd = false;
          }
          na.__p.pk = !er();
          var N2 = (v2 = 1 * window.screen.width, b2 = 1 * window.screen.height, { sh: Math.max(v2, b2), sw: Math.min(v2, b2) }), x2 = (function(r4, n4, t3) {
            if (hr(r4)) {
              var e3 = q(r4);
              r4 = -1 !== e3.indexOf(",") ? e3.split(",") : e3;
            } else br(r4) || (r4 = "");
            return br(r4) && (r4 = r4.map(function(r5) {
              return hr(r5) ? q(r5) : r5;
            })), { dpm: r4, dpcc: q(Er(n4)), dprc: q(Er(t3)) };
          })(I2.dpm, I2.dpcc, I2.dprc);
          _2 = qr(I2.email, "email"), j2 = Vr(I2.phoneNumber, "phoneNumber"), na.config = { aaid: qr(I2.aaid, "aaid"), external_id: qr(I2.externalId, "externalId"), idfa: qr(I2.idfa, "idfa"), integration: (l2 = I2.integration, l2 === s ? s : d), partner: Sr(I2.partner), partner_version: Sr(I2.partner_version), opt_out: I2.optOut ? 1 : 0, sh: N2.sh, sw: N2.sw, v: "rdt_ee540af4", dpm: x2.dpm, dpcc: x2.dpcc, dprc: x2.dprc }, B(_2) && (na.config.em = _2), K(j2) && (na.config.pn = j2);
          var C2 = yn(I2.leadIds);
          C2.length && (na.config.lead_ids = C2), na.useDecimalCurrencyValues = !("useDecimalCurrencyValues" in I2) || !!I2.useDecimalCurrencyValues, na.aam = null !== (r3 = na.aam) && void 0 !== r3 ? r3 : {}, na.esc = null !== (n3 = na.esc) && void 0 !== n3 ? n3 : {};
          var P2 = (function() {
            var r4 = Zu(), n4 = r4.clickId, t3 = r4.source;
            return (function(r5, n5, t4) {
              r5 && (n5 ? (r5.pi = "same-page" === t4, r5.pj = "referrer" === t4) : (delete r5.pi, delete r5.pj));
            })(na.__p, n4, t3), n4 && (na.clickId = n4), n4;
          })();
          if (I2.disableFirstPartyCookies ? ea() : (P2 && false !== na.enableFirstPartyCookies && !na.__p.pk && (na.__p.pl = or(a) === P2), ta()), na.aam.email ? Yi() : Vi(), na.aam.phoneNumber ? qi() : Qi(), (function(r4, n4) {
            en({ type: "Init", config: r4, args: n4 });
          })(na.config, e2), !na.isESListenerMounted) if (na.isESListenerMounted = true, na.__p.pf = na.pixelId, an(), na._serverConfig && na._serverConfig.pixelId === na.pixelId) na.__p.pc = true, cu(na._serverConfig);
          else {
            na.__p.pc = false, fu(na.pixelId);
            try {
              u2 = na.pixelId, f2 = "".concat("https://pixel-config.reddit.com/pixels", "/").concat(u2, "/config"), (c2 = new XMLHttpRequest()).open("GET", f2), c2.onreadystatechange = function() {
                if (c2.readyState === XMLHttpRequest.DONE && 200 === c2.status && "" !== c2.response) try {
                  cu(JSON.parse(c2.response));
                } catch (r4) {
                  tn.error("Malformed JSON response: ".concat(c2.response));
                }
              }, c2.send();
            } catch (r4) {
              tn.error("Pixel Config error: ".concat(r4));
            }
          }
          return na.__p.pb = (function(r4) {
            try {
              return qe(r4, J);
            } catch (r5) {
              return false;
            }
          })(I2), void (na.__p.ph = Mi(I2, ki));
        case m:
          return na.enableFirstPartyCookies = true, void ta();
        case h:
          return void ea();
        case p:
          var k2 = String(e2[1]), R2 = Or(e2[2]), M2 = Ui(R2);
          if ("email" in R2 && (_2 = qr(R2.email, "email"), delete R2.email, B(_2) && (na.config.em = _2, ur())), "phoneNumber" in R2 && (j2 = Vr(R2.phoneNumber, "phoneNumber"), delete R2.phoneNumber, K(j2) && (na.config.pn = j2, ar())), "externalId" in R2) {
            var U2 = qr(R2.externalId, "externalId");
            delete R2.externalId, U2 && (na.config.external_id = U2);
          }
          if ("leadIds" in R2) {
            var G2 = yn(R2.leadIds);
            delete R2.leadIds, G2.length && (na.config.lead_ids = G2);
          }
          if ("idfa" in R2) {
            var F2 = qr(R2.idfa, "idfa");
            delete R2.idfa, F2 && (na.config.idfa = F2);
          }
          if ("aaid" in R2) {
            var L2 = qr(R2.aaid, "aaid");
            delete R2.aaid, L2 && (na.config.aaid = L2);
          }
          var D2 = "";
          "triggerId" in R2 && (D2 = Sr(R2.triggerId), delete R2.triggerId);
          var z2 = "";
          "partner_version" in R2 && (z2 = Sr(R2.partner_version), delete R2.partner_version);
          var $2 = (function(r4) {
            var n4, t3 = {}, e3 = fn(A);
            try {
              for (e3.s(); !(n4 = e3.n()).done; ) {
                var i3 = n4.value;
                i3 !== w && ln(i3, t3, r4);
              }
            } catch (r5) {
              e3.e(r5);
            } finally {
              e3.f();
            }
            return ln(E, t3, r4), ln(O, t3, r4), vn(T, t3, r4), dn(t3);
          })(R2), Z2 = new hu().addParams({ id: na.pixelId, event: k2 }).addParams($2);
          D2 && Z2.addParams({ trigger_id: D2 }), na.clickId && na.clickId.length && Z2.addParams({ click_id: na.clickId }), na.uuid && na.uuid.length && Z2.addParams({ uuid: na.uuid }), Z2.addParams(na.config), _2 && Z2.addParams({ em: _2 }), j2 && Z2.addParams({ pn: j2 }), z2 && Z2.addParams({ partner_version: z2 });
          var H2 = Qu(), X2 = H2.url;
          Z2.addParams({ esurl: X2 });
          var W2 = Wu(H2.frameUrl || X2);
          W2 && Z2.addParams({ drfr: W2 }), Z2.addParams({ db: M2 }), "string" == typeof (o2 = Z2.params).click_id && o2.click_id.length && xi(o2, li, gi() ? 1 : 0), void 0 !== H2.frameStatus && xi(Z2.params, di, H2.frameStatus), (function(r4) {
            try {
              Wi(r4, si, r4.auto_em, "email"), Wi(r4, yi, r4.auto_pn, "phoneNumber");
            } catch (r5) {
            }
          })(Z2.params);
          var Y2 = null, V2 = na.__p && na.__p.pe ? na.esc.pm ? Vo() : { payload: null, status: ao } : { payload: null, status: na.__p && na.__p.pg ? vo : uo }, Q2 = V2.payload, rr2 = V2.status;
          return Y2 = Q2, xi(Z2.params, pi, rr2), void (function(r4, n4) {
            return zu.apply(this, arguments);
          })(Z2, Y2).then(function(r4) {
            !(function(r5, n4) {
              en({ type: "EventData", eventData: r5, args: n4 });
            })(r4, e2);
          });
      }
    }
    for (na._getAAMConfig = function() {
      return na.aam;
    }, na.sendEvent = ia; na.callQueue.length; ) {
      var oa = na.callQueue.shift();
      oa && ia.apply(na, oa);
    }
  })();
})();
