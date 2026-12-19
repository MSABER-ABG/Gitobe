(() => {
  var e = { 283() {
    let e2 = "sessionStorage";
    try {
      window[e2] ? window.sessionStorageWrapper = window[e2] : n2();
    } catch {
      n2();
    }
    function n2() {
      window.sessionStorageWrapper = { clear() {
      }, getItem() {
      }, remoteItem() {
      }, setItem() {
      } };
    }
  }, 305(e2, n2, t2) {
    var i;
    e2.exports = i || (function(e3) {
      if ("u" > typeof window && window.crypto && (n3 = window.crypto), "u" > typeof self && self.crypto && (n3 = self.crypto), "u" > typeof globalThis && globalThis.crypto && (n3 = globalThis.crypto), !n3 && "u" > typeof window && window.msCrypto && (n3 = window.msCrypto), !n3 && "u" > typeof globalThis && globalThis.crypto && (n3 = globalThis.crypto), !n3) try {
        n3 = t2(686);
      } catch {
      }
      var n3, i2 = function() {
        if (n3) {
          if ("function" == typeof n3.getRandomValues) try {
            return n3.getRandomValues(new Uint32Array(1))[0];
          } catch {
          }
          if ("function" == typeof n3.randomBytes) try {
            return n3.randomBytes(4).readInt32LE();
          } catch {
          }
        }
        throw Error("Native crypto module could not be used to get secure random number.");
      }, o = Object.create || /* @__PURE__ */ (function() {
        function e4() {
        }
        return function(n4) {
          var t3;
          return e4.prototype = n4, t3 = new e4(), e4.prototype = null, t3;
        };
      })(), r = {}, a = r.lib = {}, s = a.Base = { extend: function(e4) {
        var n4 = o(this);
        return e4 && n4.mixIn(e4), n4.hasOwnProperty("init") && this.init !== n4.init || (n4.init = function() {
          n4.$super.init.apply(this, arguments);
        }), n4.init.prototype = n4, n4.$super = this, n4;
      }, create: function() {
        var e4 = this.extend();
        return e4.init.apply(e4, arguments), e4;
      }, init: function() {
      }, mixIn: function(e4) {
        for (var n4 in e4) e4.hasOwnProperty(n4) && (this[n4] = e4[n4]);
        e4.hasOwnProperty("toString") && (this.toString = e4.toString);
      }, clone: function() {
        return this.init.prototype.extend(this);
      } }, l = a.WordArray = s.extend({ init: function(e4, n4) {
        e4 = this.words = e4 || [], void 0 != n4 ? this.sigBytes = n4 : this.sigBytes = 4 * e4.length;
      }, toString: function(e4) {
        return (e4 || d).stringify(this);
      }, concat: function(e4) {
        var n4 = this.words, t3 = e4.words, i3 = this.sigBytes, o2 = e4.sigBytes;
        if (this.clamp(), i3 % 4) for (var r2 = 0; r2 < o2; r2++) {
          var a2 = t3[r2 >>> 2] >>> 24 - r2 % 4 * 8 & 255;
          n4[i3 + r2 >>> 2] |= a2 << 24 - (i3 + r2) % 4 * 8;
        }
        else for (var s2 = 0; s2 < o2; s2 += 4) n4[i3 + s2 >>> 2] = t3[s2 >>> 2];
        return this.sigBytes += o2, this;
      }, clamp: function() {
        var n4 = this.words, t3 = this.sigBytes;
        n4[t3 >>> 2] &= 4294967295 << 32 - t3 % 4 * 8, n4.length = e3.ceil(t3 / 4);
      }, clone: function() {
        var e4 = s.clone.call(this);
        return e4.words = this.words.slice(0), e4;
      }, random: function(e4) {
        for (var n4 = [], t3 = 0; t3 < e4; t3 += 4) n4.push(i2());
        return new l.init(n4, e4);
      } }), c = r.enc = {}, d = c.Hex = { stringify: function(e4) {
        for (var n4 = e4.words, t3 = e4.sigBytes, i3 = [], o2 = 0; o2 < t3; o2++) {
          var r2 = n4[o2 >>> 2] >>> 24 - o2 % 4 * 8 & 255;
          i3.push((r2 >>> 4).toString(16)), i3.push((15 & r2).toString(16));
        }
        return i3.join("");
      }, parse: function(e4) {
        for (var n4 = e4.length, t3 = [], i3 = 0; i3 < n4; i3 += 2) t3[i3 >>> 3] |= parseInt(e4.substr(i3, 2), 16) << 24 - i3 % 8 * 4;
        return new l.init(t3, n4 / 2);
      } }, u = c.Latin1 = { stringify: function(e4) {
        for (var n4 = e4.words, t3 = e4.sigBytes, i3 = [], o2 = 0; o2 < t3; o2++) {
          var r2 = n4[o2 >>> 2] >>> 24 - o2 % 4 * 8 & 255;
          i3.push(String.fromCharCode(r2));
        }
        return i3.join("");
      }, parse: function(e4) {
        for (var n4 = e4.length, t3 = [], i3 = 0; i3 < n4; i3++) t3[i3 >>> 2] |= (255 & e4.charCodeAt(i3)) << 24 - i3 % 4 * 8;
        return new l.init(t3, n4);
      } }, f = c.Utf8 = { stringify: function(e4) {
        try {
          return decodeURIComponent(escape(u.stringify(e4)));
        } catch {
          throw Error("Malformed UTF-8 data");
        }
      }, parse: function(e4) {
        return u.parse(unescape(encodeURIComponent(e4)));
      } }, g = a.BufferedBlockAlgorithm = s.extend({ reset: function() {
        this._data = new l.init(), this._nDataBytes = 0;
      }, _append: function(e4) {
        "string" == typeof e4 && (e4 = f.parse(e4)), this._data.concat(e4), this._nDataBytes += e4.sigBytes;
      }, _process: function(n4) {
        var t3, i3 = this._data, o2 = i3.words, r2 = i3.sigBytes, a2 = this.blockSize, s2 = r2 / (4 * a2), c2 = (s2 = n4 ? e3.ceil(s2) : e3.max((0 | s2) - this._minBufferSize, 0)) * a2, d2 = e3.min(4 * c2, r2);
        if (c2) {
          for (var u2 = 0; u2 < c2; u2 += a2) this._doProcessBlock(o2, u2);
          t3 = o2.splice(0, c2), i3.sigBytes -= d2;
        }
        return new l.init(t3, d2);
      }, clone: function() {
        var e4 = s.clone.call(this);
        return e4._data = this._data.clone(), e4;
      }, _minBufferSize: 0 });
      a.Hasher = g.extend({ cfg: s.extend(), init: function(e4) {
        this.cfg = this.cfg.extend(e4), this.reset();
      }, reset: function() {
        g.reset.call(this), this._doReset();
      }, update: function(e4) {
        return this._append(e4), this._process(), this;
      }, finalize: function(e4) {
        return e4 && this._append(e4), this._doFinalize();
      }, blockSize: 16, _createHelper: function(e4) {
        return function(n4, t3) {
          return new e4.init(t3).finalize(n4);
        };
      }, _createHmacHelper: function(e4) {
        return function(n4, t3) {
          return new h.HMAC.init(e4, t3).finalize(n4);
        };
      } });
      var h = r.algo = {};
      return r;
    })(Math);
  }, 141(e2, n2, t2) {
    var i;
    i = t2(305), (function(e3) {
      var n3 = i.lib, t3 = n3.WordArray, o = n3.Hasher, r = i.algo, a = [], s = [];
      function l(e4) {
        return (e4 - (0 | e4)) * 4294967296 | 0;
      }
      for (var c = 2, d = 0; d < 64; ) (function(n4) {
        for (var t4 = e3.sqrt(n4), i2 = 2; i2 <= t4; i2++) if (!(n4 % i2)) return false;
        return true;
      })(c) && (d < 8 && (a[d] = l(e3.pow(c, 0.5))), s[d] = l(e3.pow(c, 1 / 3)), d++), c++;
      var u = [], f = r.SHA256 = o.extend({ _doReset: function() {
        this._hash = new t3.init(a.slice(0));
      }, _doProcessBlock: function(e4, n4) {
        for (var t4 = this._hash.words, i2 = t4[0], o2 = t4[1], r2 = t4[2], a2 = t4[3], l2 = t4[4], c2 = t4[5], d2 = t4[6], f2 = t4[7], g = 0; g < 64; g++) {
          if (g < 16) u[g] = 0 | e4[n4 + g];
          else {
            var h = u[g - 15], m = (h << 25 | h >>> 7) ^ (h << 14 | h >>> 18) ^ h >>> 3, p = u[g - 2], y = (p << 15 | p >>> 17) ^ (p << 13 | p >>> 19) ^ p >>> 10;
            u[g] = m + u[g - 7] + y + u[g - 16];
          }
          var w = l2 & c2 ^ ~l2 & d2, b = i2 & o2 ^ i2 & r2 ^ o2 & r2, v = (i2 << 30 | i2 >>> 2) ^ (i2 << 19 | i2 >>> 13) ^ (i2 << 10 | i2 >>> 22), C = f2 + ((l2 << 26 | l2 >>> 6) ^ (l2 << 21 | l2 >>> 11) ^ (l2 << 7 | l2 >>> 25)) + w + s[g] + u[g], k = v + b;
          f2 = d2, d2 = c2, c2 = l2, l2 = a2 + C | 0, a2 = r2, r2 = o2, o2 = i2, i2 = C + k | 0;
        }
        t4[0] = t4[0] + i2 | 0, t4[1] = t4[1] + o2 | 0, t4[2] = t4[2] + r2 | 0, t4[3] = t4[3] + a2 | 0, t4[4] = t4[4] + l2 | 0, t4[5] = t4[5] + c2 | 0, t4[6] = t4[6] + d2 | 0, t4[7] = t4[7] + f2 | 0;
      }, _doFinalize: function() {
        var n4 = this._data, t4 = n4.words, i2 = 8 * this._nDataBytes, o2 = 8 * n4.sigBytes;
        return t4[o2 >>> 5] |= 128 << 24 - o2 % 32, t4[(o2 + 64 >>> 9 << 4) + 14] = e3.floor(i2 / 4294967296), t4[(o2 + 64 >>> 9 << 4) + 15] = i2, n4.sigBytes = 4 * t4.length, this._process(), this._hash;
      }, clone: function() {
        var e4 = o.clone.call(this);
        return e4._hash = this._hash.clone(), e4;
      } });
      i.SHA256 = o._createHelper(f), i.HmacSHA256 = o._createHmacHelper(f);
    })(Math), e2.exports = i.SHA256;
  }, 774(e2, n2) {
    var t2, i, o;
    !(function(r) {
      "use strict";
      var a = 0, s = false, l = false, c = "[iFrameSizer]", d = c.length, u = null, f = r.requestAnimationFrame, g = { max: 1, scroll: 1, bodyScroll: 1, documentElementScroll: 1 }, h = {}, m = null, p = { autoResize: true, bodyBackground: null, bodyMargin: null, bodyMarginV1: 8, bodyPadding: null, checkOrigin: true, inPageLinks: false, enablePublicMethods: true, heightCalculationMethod: "bodyOffset", id: "iFrameResizer", interval: 32, log: false, maxHeight: 1 / 0, maxWidth: 1 / 0, minHeight: 0, minWidth: 0, resizeFrom: "parent", scrolling: false, sizeHeight: true, sizeWidth: false, tolerance: 0, widthCalculationMethod: "scroll", closedCallback: function() {
      }, initCallback: function() {
      }, messageCallback: function() {
        k("MessageCallback function not defined");
      }, resizedCallback: function() {
      }, scrollCallback: function() {
        return true;
      } };
      function y(e3, n3, t3) {
        "addEventListener" in r ? e3.addEventListener(n3, t3, false) : "attachEvent" in r && e3.attachEvent("on" + n3, t3);
      }
      function w(e3, n3, t3) {
        "removeEventListener" in r ? e3.removeEventListener(n3, t3, false) : "detachEvent" in r && e3.detachEvent("on" + n3, t3);
      }
      function b(e3) {
        return h[e3] ? h[e3].log : s;
      }
      function v(e3, n3) {
        I("log", e3, n3, b(e3));
      }
      function C(e3, n3) {
        I("info", e3, n3, b(e3));
      }
      function k(e3, n3) {
        I("warn", e3, n3, true);
      }
      function I(e3, n3, t3, i2) {
        var o2;
        true === i2 && "object" == typeof r.console && console[e3](c + "[" + (o2 = "Host page: " + n3, r.top !== r.self && (o2 = r.parentIFrame && r.parentIFrame.getId ? r.parentIFrame.getId() + ": " + n3 : "Nested host page: " + n3), o2) + "]", t3);
      }
      function x(e3) {
        function n3() {
          t3("Height"), t3("Width"), R(function() {
            F(x2), O(M2);
          }, x2, "init");
        }
        function t3(e4) {
          var n4 = Number(h[M2]["max" + e4]), t4 = Number(h[M2]["min" + e4]), i3 = e4.toLowerCase(), o3 = Number(x2[i3]);
          v(M2, "Checking " + i3 + " is in range " + t4 + "-" + n4), o3 < t4 && (o3 = t4, v(M2, "Set " + i3 + " to min value")), o3 > n4 && (o3 = n4, v(M2, "Set " + i3 + " to max value")), x2[i3] = "" + o3;
        }
        function i2(e4) {
          return I2.substr(I2.indexOf(":") + 7 + e4);
        }
        function o2(e4, n4) {
          D(function() {
            var t4, i3;
            N("Send Page Info", "pageInfo:" + (t4 = document.body.getBoundingClientRect(), JSON.stringify({ iframeHeight: (i3 = x2.iframe.getBoundingClientRect()).height, iframeWidth: i3.width, clientHeight: Math.max(document.documentElement.clientHeight, r.innerHeight || 0), clientWidth: Math.max(document.documentElement.clientWidth, r.innerWidth || 0), offsetTop: parseInt(i3.top - t4.top, 10), offsetLeft: parseInt(i3.left - t4.left, 10), scrollTop: r.pageYOffset, scrollLeft: r.pageXOffset })), e4, n4);
          }, 32);
        }
        function a2(e4) {
          var n4 = e4.getBoundingClientRect();
          return S(M2), { x: Math.floor(Number(n4.left) + Number(u.x)), y: Math.floor(Number(n4.top) + Number(u.y)) };
        }
        function s2(e4) {
          var n4 = e4 ? a2(x2.iframe) : { x: 0, y: 0 }, t4 = { x: Number(x2.width) + n4.x, y: Number(x2.height) + n4.y };
          v(M2, "Reposition requested from iFrame (offset x:" + n4.x + " y:" + n4.y + ")"), r.top !== r.self ? r.parentIFrame ? r.parentIFrame["scrollTo" + (e4 ? "Offset" : "")](t4.x, t4.y) : k(M2, "Unable to scroll to requested position, window.parentIFrame not found") : (u = t4, l2(), v(M2, "--"));
        }
        function l2() {
          false !== _(M2, "scrollCallback", u) ? O(M2) : u = null;
        }
        var f2, g2, m2, p2, b2, I2 = e3.data, x2 = {}, M2 = null;
        if ("[iFrameResizerChild]Ready" === I2) for (var L2 in h) N("iFrame requested init", z(L2), document.getElementById(L2), L2);
        else c === ("" + I2).substr(0, d) && I2.substr(d).split(":")[0] in h ? (M2 = (x2 = { iframe: h[(f2 = I2.substr(d).split(":"))[0]].iframe, id: f2[0], height: f2[1], width: f2[2], type: f2[3] }).id, (g2 = x2.type in { true: 1, false: 1, undefined: 1 }) && v(M2, "Ignoring init message from meta parent page"), !g2 && (p2 = true, h[m2 = M2] || (p2 = false, k(x2.type + " No settings for " + m2 + ". Message was: " + I2)), p2) && (v(M2, "Received: " + I2), b2 = true, null === x2.iframe && (k(M2, "IFrame (" + x2.id + ") not found"), b2 = false), b2 && (function() {
          var n4, t4 = e3.origin, i3 = h[M2].checkOrigin;
          if (i3 && "" + t4 != "null" && !(i3.constructor === Array ? (function() {
            var e4 = 0, n5 = false;
            for (v(M2, "Checking connection is from allowed list of origins: " + i3); e4 < i3.length; e4++) if (i3[e4] === t4) {
              n5 = true;
              break;
            }
            return n5;
          })() : (n4 = h[M2].remoteHost, v(M2, "Checking connection is from: " + n4), t4 === n4))) throw Error("Unexpected message received from: " + t4 + " for " + x2.iframe.id + ". Message was: " + e3.data + ". This error can be disabled by setting the checkOrigin: false option or by providing of array of trusted domains.");
          return true;
        })() && (function() {
          switch (h[M2].firstRun && (h[M2].firstRun = false), x2.type) {
            case "close":
              E(x2.iframe);
              break;
            case "message":
              b3 = i2(6), v(M2, "MessageCallback passed: {iframe: " + x2.iframe.id + ", message: " + b3 + "}"), m3 = "messageCallback", p3 = { iframe: x2.iframe, message: JSON.parse(b3) }, _(M2, m3, p3), v(M2, "--");
              break;
            case "scrollTo":
              s2(false);
              break;
            case "scrollToOffset":
              s2(true);
              break;
            case "pageInfo":
              let e4 = function(e5, n4) {
                function i3() {
                  h[k2] ? o2(h[k2].iframe, k2) : t4();
                }
                ["scroll", "resize"].forEach(function(t5) {
                  v(k2, e5 + t5 + " listener for sendPageInfo"), n4(r, t5, i3);
                });
              }, t4 = function() {
                e4("Remove ", w);
              };
              o2(h[M2].iframe, M2);
              var c2, d2, f3, g3, m3, p3, b3, C2, k2 = M2;
              e4("Add ", y), h[k2].stopPageInfo = t4;
              break;
            case "pageInfoStop":
              h[M2] && h[M2].stopPageInfo && (h[M2].stopPageInfo(), delete h[M2].stopPageInfo);
              break;
            case "inPageLink":
              f3 = decodeURIComponent(d2 = i2(9).split("#")[1] || ""), (g3 = document.getElementById(f3) || document.getElementsByName(f3)[0]) ? (c2 = a2(g3), v(M2, "Moving to in page link (#" + d2 + ") at x: " + c2.x + " y: " + c2.y), u = { x: c2.x, y: c2.y }, l2(), v(M2, "--")) : r.top !== r.self ? r.parentIFrame ? r.parentIFrame.moveToAnchor(d2) : v(M2, "In page link #" + d2 + " not found and window.parentIFrame not found") : v(M2, "In page link #" + d2 + " not found");
              break;
            case "reset":
              T(x2);
              break;
            case "init":
              n3(), C2 = x2.iframe, _(M2, "initCallback", C2), _(M2, "resizedCallback", x2);
              break;
            default:
              n3(), _(M2, "resizedCallback", x2);
          }
        })())) : C(M2, "Ignored: " + I2);
      }
      function _(e3, n3, t3) {
        var i2 = null, o2 = null;
        if (h[e3]) if ("function" == typeof (i2 = h[e3][n3])) o2 = i2(t3);
        else throw TypeError(n3 + " on iFrame[" + e3 + "] is not a function");
        return o2;
      }
      function E(e3) {
        var n3 = e3.id;
        v(n3, "Removing iFrame: " + n3), e3.parentNode.removeChild(e3), _(n3, "closedCallback", n3), v(n3, "--"), delete h[n3];
      }
      function S(e3) {
        null === u && v(e3, "Get page position: " + (u = { x: void 0 !== r.pageXOffset ? r.pageXOffset : document.documentElement.scrollLeft, y: void 0 !== r.pageYOffset ? r.pageYOffset : document.documentElement.scrollTop }).x + "," + u.y);
      }
      function O(e3) {
        null !== u && (r.scrollTo(u.x, u.y), v(e3, "Set page position: " + u.x + "," + u.y), u = null);
      }
      function T(e3) {
        v(e3.id, "Size reset requested by " + ("init" === e3.type ? "host page" : "iFrame")), S(e3.id), R(function() {
          F(e3), N("reset", "reset", e3.iframe, e3.id);
        }, e3, "reset");
      }
      function F(e3) {
        function n3(n4) {
          e3.iframe.style[n4] = e3[n4] + "px", v(e3.id, "IFrame (" + t3 + ") " + n4 + " set to " + e3[n4] + "px"), l || "0" !== e3[n4] || (l = true, v(t3, "Hidden iFrame detected, creating visibility listener"), (function() {
            function e4() {
              for (var e5 in h) !(function(e6) {
                function n6(n7) {
                  return "0px" === h[e6].iframe.style[n7];
                }
                null !== h[e6].iframe.offsetParent && (n6("height") || n6("width")) && N("Visibility change", "resize", h[e6].iframe, e6);
              })(e5);
            }
            var n5, t4 = r.MutationObserver || r.WebKitMutationObserver;
            t4 && (n5 = document.querySelector("body"), new t4(function(n6) {
              v("window", "Mutation observed: " + n6[0].target + " " + n6[0].type), D(e4, 16);
            }).observe(n5, { attributes: true, attributeOldValue: false, characterData: true, characterDataOldValue: false, childList: true, subtree: true }));
          })());
        }
        var t3 = e3.iframe.id;
        h[t3] && (h[t3].sizeHeight && n3("height"), h[t3].sizeWidth && n3("width"));
      }
      function R(e3, n3, t3) {
        t3 !== n3.type && f ? (v(n3.id, "Requesting animation frame"), f(e3)) : e3();
      }
      function N(e3, n3, t3, i2) {
        h[i2 = i2 || t3.id] && (function() {
          if (t3 && "contentWindow" in t3 && null !== t3.contentWindow) {
            var o2;
            o2 = h[i2].targetOrigin, v(i2, "[" + e3 + "] Sending msg to iframe[" + i2 + "] (" + n3 + ") targetOrigin: " + o2), t3.contentWindow.postMessage(c + n3, o2);
          } else C(i2, "[" + e3 + "] IFrame(" + i2 + ") not found"), h[i2] && delete h[i2];
        })();
      }
      function z(e3) {
        return e3 + ":" + h[e3].bodyMarginV1 + ":" + h[e3].sizeWidth + ":" + h[e3].log + ":" + h[e3].interval + ":" + h[e3].enablePublicMethods + ":" + h[e3].autoResize + ":" + h[e3].bodyMargin + ":" + h[e3].heightCalculationMethod + ":" + h[e3].bodyBackground + ":" + h[e3].bodyPadding + ":" + h[e3].tolerance + ":" + h[e3].inPageLinks + ":" + h[e3].resizeFrom + ":" + h[e3].widthCalculationMethod;
      }
      function M(e3, n3) {
        var t3 = (function(t4) {
          if ("" === t4) {
            var i3;
            i3 = n3 && n3.id || p.id + a++, null !== document.getElementById(i3) && (i3 += a++), e3.id = t4 = i3, s = (n3 || {}).log, v(t4, "Added missing iframe ID: " + t4 + " (" + e3.src + ")");
          }
          return t4;
        })(e3.id);
        if (t3 in h && "iFrameResizer" in e3) k(t3, "Ignored iFrame, already setup.");
        else {
          let d2 = function(n4) {
            1 / 0 !== h[t3][n4] && 0 !== h[t3][n4] && (e3.style[n4] = h[t3][n4] + "px", v(t3, "Set " + n4 + " = " + h[t3][n4] + "px"));
          }, u2 = function(e4) {
            if (h[t3]["min" + e4] > h[t3]["max" + e4]) throw Error("Value for min" + e4 + " can not be greater than max" + e4);
          };
          var i2, o2, r2 = n3;
          if (r2 = r2 || {}, h[t3] = { firstRun: true, iframe: e3, remoteHost: e3.src.split("/").slice(0, 3).join("/") }, "object" != typeof r2) throw TypeError("Options is not an object");
          var l2 = r2;
          for (var c2 in p) p.hasOwnProperty(c2) && (h[t3][c2] = l2.hasOwnProperty(c2) ? l2[c2] : p[c2]);
          h[t3].targetOrigin = true === h[t3].checkOrigin ? "" === (i2 = h[t3].remoteHost) || "file://" === i2 ? "*" : i2 : "*", v(t3, "IFrame scrolling " + (h[t3].scrolling ? "enabled" : "disabled") + " for " + t3), e3.style.overflow = false === h[t3].scrolling ? "hidden" : "auto", e3.scrolling = false === h[t3].scrolling ? "no" : "yes", u2("Height"), u2("Width"), d2("maxHeight"), d2("minHeight"), d2("maxWidth"), d2("minWidth"), ("number" == typeof h[t3].bodyMargin || "0" === h[t3].bodyMargin) && (h[t3].bodyMarginV1 = h[t3].bodyMargin, h[t3].bodyMargin = "" + h[t3].bodyMargin + "px"), o2 = z(t3), y(e3, "load", function() {
            var n4, i3;
            N("iFrame.onload", o2, e3), n4 = h[t3].firstRun, i3 = h[t3].heightCalculationMethod in g, !n4 && i3 && T({ iframe: e3, height: 0, width: 0, type: "init" });
          }), N("init", o2, e3), Function.prototype.bind && (h[t3].iframe.iFrameResizer = { close: E.bind(null, h[t3].iframe), resize: N.bind(null, "Window resize", "resize", h[t3].iframe), moveToAnchor: function(e4) {
            N("Move to anchor", "inPageLink:" + e4, h[t3].iframe, t3);
          }, sendMessage: function(e4) {
            N("Send Message", "message:" + (e4 = JSON.stringify(e4)), h[t3].iframe, t3);
          } });
        }
      }
      function D(e3, n3) {
        null === m && (m = setTimeout(function() {
          m = null, e3();
        }, n3));
      }
      function L(e3) {
        v("window", "Trigger event: " + e3), D(function() {
          B("Window " + e3, "resize");
        }, 16);
      }
      function H() {
        "hidden" !== document.visibilityState && (v("document", "Trigger event: Visiblity change"), D(function() {
          B("Tab Visable", "resize");
        }, 16));
      }
      function B(e3, n3) {
        for (var t3 in h) "parent" === h[t3].resizeFrom && h[t3].autoResize && !h[t3].firstRun && N(e3, n3, document.getElementById(t3), t3);
      }
      r.jQuery && (jQuery.fn.iFrameResize = function(e3) {
        return this.filter("iframe").each(function(n3, t3) {
          M(t3, e3);
        }).end();
      }), i = [], void 0 === (o = "function" == typeof (t2 = function() {
        function e3(e4, t4) {
          if (t4) {
            if (t4.tagName) {
              if ("IFRAME" !== t4.tagName.toUpperCase()) throw TypeError("Expected <IFRAME> tag, found <" + t4.tagName + ">");
            } else throw TypeError("Object is not a valid DOM element");
            M(t4, e4), n3.push(t4);
          }
        }
        var n3, t3, i2 = ["moz", "webkit", "o", "ms"];
        for (t3 = 0; t3 < i2.length && !f; t3 += 1) f = r[i2[t3] + "RequestAnimationFrame"];
        return f || v("setup", "RequestAnimationFrame not supported"), y(r, "message", x), y(r, "resize", function() {
          L("resize");
        }), y(document, "visibilitychange", H), y(document, "-webkit-visibilitychange", H), y(r, "focusin", function() {
          L("focus");
        }), y(r, "focus", function() {
          L("focus");
        }), function(t4, i3) {
          switch (n3 = [], typeof i3) {
            case "undefined":
            case "string":
              Array.prototype.forEach.call(document.querySelectorAll(i3 || "iframe"), e3.bind(void 0, t4));
              break;
            case "object":
              e3(t4, i3);
              break;
            default:
              throw TypeError("Unexpected data type (" + typeof i3 + ")");
          }
          return n3;
        };
      }) ? t2.apply(n2, i) : t2) || (e2.exports = o);
    })(window || {});
  }, 686() {
  } };
  let n = {};
  function t(i) {
    let o = n[i];
    if (void 0 !== o) return o.exports;
    let r = n[i] = { exports: {} };
    return e[i].call(r.exports, r, r.exports, t), r.exports;
  }
  t.n = (e2) => {
    let n2 = e2 && e2.__esModule ? () => e2.default : () => e2;
    return t.d(n2, { a: n2 }), n2;
  }, t.d = (e2, n2) => {
    for (var i in n2) t.o(n2, i) && !t.o(e2, i) && Object.defineProperty(e2, i, { enumerable: true, get: n2[i] });
  }, t.o = (e2, n2) => Object.hasOwn(e2, n2), (() => {
    "use strict";
    t(283);
    var e2, n2 = t(141), i = t.n(n2), o = t(774), r = t.n(o);
    let a = "[canny]";
    var s = {};
    "u" > typeof window && window.addEventListener("message", function(e3) {
      let n3, t2 = e3.data;
      if ("string" != typeof t2 || 0 !== t2.indexOf(a)) return;
      t2 = t2.replace(a, "");
      try {
        n3 = JSON.parse(t2);
      } catch {
        console.warn("Canny: Invalid message received: " + t2);
        return;
      }
      if (!n3.hasOwnProperty("type") || !n3.hasOwnProperty("data")) return void console.warn("Canny: Malformed message sent: " + t2);
      let i2 = s[n3.type];
      i2 && i2.forEach(function(t3) {
        if (!t3.sourceWindow || e3.source === t3.sourceWindow) {
          if (t3.origin) {
            if (t3.origin instanceof RegExp) {
              if (!t3.origin.test(e3.origin)) return;
            } else if ("string" != typeof t3.origin) return void console.warn("Canny: Invalid subscriber origin: " + JSON.stringify(t3.origin));
            else if (t3.origin !== e3.origin) return;
          }
          t3.callback(n3.data, e3.origin);
        }
      });
    }, false);
    let l = { postMessage(e3, n3, t2, i2 = {}) {
      if (!e3) return;
      let o2 = a + JSON.stringify({ data: i2, type: t2 });
      e3.postMessage(o2, n3);
    }, subscribe: (e3, n3, t2, i2) => (s[t2] || (s[t2] = []), s[t2].push({ callback: i2, origin: n3, sourceWindow: e3 }), function() {
      setTimeout(() => {
        for (let e4 = 0; e4 < s[t2].length; e4++) if (s[t2][e4].callback === i2) return void s[t2].splice(e4, 1);
      }, 0);
    }) };
    function c() {
      try {
        var e3 = window.localStorage, n3 = "__storage_test__";
        return e3.setItem(n3, n3), e3.removeItem(n3), true;
      } catch (n4) {
        return n4 instanceof DOMException && (22 === n4.code || 1014 === n4.code || "QuotaExceededError" === n4.name || "NS_ERROR_DOM_QUOTA_REACHED" === n4.name) && 0 !== e3.length;
      }
    }
    let d = { get: function(e3) {
      return c() ? window.localStorage.getItem(e3) || null : null;
    }, remove: function(e3) {
      if (!c()) return null;
      window.localStorage.removeItem(e3);
    }, set: function(e3, n3) {
      c() && window.localStorage.setItem(e3, n3);
    }, setWithExpiry(e3, n3, t2) {
      if (!c()) return;
      let i2 = { value: n3, expiry: (/* @__PURE__ */ new Date()).getTime() + t2 };
      window.localStorage.setItem(e3, JSON.stringify(i2));
    }, getWithExpiry(e3) {
      if (!c()) return null;
      let n3 = window.localStorage.getItem(e3);
      if (!n3) return null;
      let t2 = JSON.parse(n3);
      return (/* @__PURE__ */ new Date()).getTime() > t2.expiry ? (window.localStorage.removeItem(e3), null) : t2.value;
    } }, u = null;
    function f(e3) {
      let n3 = u;
      return n3 ? e3.replace(/canny\.io/i, n3) : e3;
    }
    function g(e3) {
      let n3 = 0;
      for (; e3 && "body" !== e3.tagName.toLowerCase(); ) n3 += e3.offsetTop, e3 = e3.offsetParent;
      return n3;
    }
    let h = { parse(e3) {
      let n3 = e3.slice(1).split("&"), t2 = [], i2 = [];
      n3.forEach((e4) => {
        if (!e4) return;
        let n4 = e4.split("=");
        t2.push(n4[0]), i2.push(n4[1]);
      });
      let o2 = {};
      return t2.forEach((e4, n4) => {
        if (!e4) return;
        let t3 = i2[n4];
        t3 ? o2[decodeURIComponent(e4)] = decodeURIComponent(t3.replace(/\+/g, " ")) : o2[decodeURIComponent(e4)] = "";
      }), o2;
    }, stringify(e3) {
      let n3 = [];
      for (let t2 in e3) {
        let i2 = e3[t2];
        i2 || 0 === i2 || false === i2 ? n3.push(encodeURIComponent(t2) + "=" + encodeURIComponent(i2)) : n3.push(encodeURIComponent(t2));
      }
      return 0 === n3.length ? "" : "?" + n3.join("&");
    } };
    function m(e3) {
      return +(Math.round(Number.parseFloat(e3.toString() + "e+2")) + "e-2");
    }
    var p = ((e2 = p || {}).dark = "dark", e2.light = "light", e2.auto = "auto", e2);
    let y = (e3) => e3 === p.dark || e3 === p.light || e3 === p.auto;
    function w(e3, n3, t2, i2 = true) {
      let o2 = i2 ? encodeURIComponent(n3) : n3, r2 = i2 ? encodeURIComponent(t2) : t2, [a2, s2] = e3.split("#"), [l2, c2] = a2.split("?"), d2 = new URLSearchParams(c2 && c2.length > 1 ? c2 : "");
      d2.set(o2, r2);
      let u2 = l2 + "?" + d2.toString();
      return s2 ? `${u2}#${s2}` : u2;
    }
    function b(e3, n3 = true) {
      return n3 && (e3.exp = Math.floor(Date.now() / 1e3) + 7200), encodeURIComponent(btoa(encodeURIComponent(JSON.stringify(e3)).replace(/%([0-9A-F]{2})/g, function(e4, n4) {
        return String.fromCharCode(Number("0x" + n4));
      })));
    }
    function v(e3, n3 = false) {
      let t2 = JSON.parse(decodeURIComponent(atob(decodeURIComponent(e3)).split("").map(function(e4) {
        return "%" + ("00" + e4.charCodeAt(0).toString(16)).slice(-2);
      }).join("")));
      if (t2.exp && "number" == typeof t2.exp && Date.now() > 1e3 * t2.exp && !n3) throw Error("Client token expired");
      return t2;
    }
    let C = { _send: function(e3, n3, t2, i2) {
      var o2 = new XMLHttpRequest();
      e3 = f("https://api.canny.io") + e3, o2.open(t2, e3, true), o2.onload = function() {
        200 === o2.status || 304 === o2.status ? n3 && n3(o2.responseText) : n3 && n3("server error");
      }, o2.onerror = function(e4) {
        e4.preventDefault(), n3 && n3("server error");
      }, "POST" === t2 && o2.setRequestHeader("Content-type", "application/x-www-form-urlencoded"), o2.withCredentials = true, o2.send(i2);
    }, get: function(e3, n3, t2) {
      var i2 = [];
      for (var o2 in n3) i2.push(encodeURIComponent(o2) + "=" + encodeURIComponent(n3[o2]));
      C._send(`${e3}?${i2.join("&")}`, t2, "GET");
    }, post: function(e3, n3, t2) {
      var i2 = [];
      for (var o2 in n3) i2.push(encodeURIComponent(o2) + "=" + encodeURIComponent(n3[o2]));
      C._send(e3, t2, "POST", i2.join("&"));
    } };
    function k(e3) {
      let n3;
      try {
        n3 = JSON.parse(JSON.stringify(e3));
      } catch {
        return null;
      }
      return n3;
    }
    let I = { boardToken: null, ssoToken: null, basePath: null, display: null, initialPath: "/", initialQuery: {}, origin: null };
    function x(e3) {
      for (var n3 in this._config = k(I), e3) {
        var t2 = e3[n3];
        if (!(!("object" != typeof t2 || !t2 || Array.isArray(t2)) && 1)) {
          this._config[n3] = t2;
          continue;
        }
        for (var i2 in t2) {
          var o2 = t2[i2];
          this._config[n3][i2] = o2;
        }
      }
    }
    x.prototype.get = function() {
      return k(this._config);
    }, x.prototype.set = function(e3, n3) {
      this._config[e3] = n3;
    };
    let _ = (e3) => "string" == typeof e3 && 24 === e3.length && !!e3.match(/^[a-fA-F0-9]{24}$/), E = (e3) => "top" === e3 || "right" === e3 || "bottom" === e3 || "left" === e3, S = (e3) => "top" === e3 || "right" === e3 || "bottom" === e3 || "left" === e3, O = (e3) => {
      if ("string" != typeof e3) return false;
      let n3 = e3.trim().toLowerCase();
      return 0 !== n3.length && !(n3.length > 253) && /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(n3);
    }, T = (e3) => {
      if ("string" != typeof e3 && "number" != typeof e3) return false;
      let n3 = String(e3);
      return 0 !== n3.length && !(n3.length > 200);
    }, F = function(e3) {
      let n3;
      if ("string" == typeof e3) {
        if (Number.isNaN(n3 = Math.round(100 * Number(e3))) || 0 === e3.trim().length) return false;
      } else {
        if ("number" != typeof e3) return false;
        n3 = Math.round(100 * e3);
      }
      return Number.isInteger(n3) && n3 >= 0;
    }, R = (e3) => "string" == typeof e3 && 0 !== e3.length && !(e3.length > 50), N = (e3) => !Number.isNaN(Date.parse(e3)), z = (e3) => "string" == typeof e3 && 0 !== e3.length && !(e3.length > 50), M = (e3) => "string" == typeof e3, D = (e3) => "string" == typeof e3 && !(e3.length < 5) && !(e3.length > 200) && !!e3.match(/^[-a-z0-9~!$%^&*_=+}{\'?]+(\.[-a-z0-9~!$%^&*_=+}{\'?]+)*@([a-z0-9_][-a-z0-9_]*(\.[-a-z0-9_]+)*\.([a-z]+)|([0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}))(:[0-9]{1,5})?$/i), L = (e3) => {
      if ("string" != typeof e3 && "number" != typeof e3) return false;
      let n3 = String(e3);
      return 0 !== n3.length && !(n3.length > 200);
    }, H = (e3) => {
      if ("string" != typeof e3) return false;
      let n3 = e3.trim();
      return 0 !== n3.length && !(n3.length > 50);
    }, B = "Canny widget", W = "#1c1c1f", A = "white", P = "canny-changelog-read", U = "canny-changelog-seen", $ = "canny-changelog-iframe", q = f("https://changelog-widget.canny.io"), J = "canny-changeloge-style", j = "canny-scroll-element", V = "canny-identify-hash", Y = "canny-iframe", Q = f("https://widget.canny.io"), X = "canny-sso-token";
    l.subscribe(null, Q, "path", function(e3) {
      if (!K._config.get().basePath) return;
      let n3 = K._config.get().basePath;
      "/" === n3[n3.length - 1] && (n3 = n3.substr(0, n3.length - 1));
      let t2 = n3 + e3;
      window.history.replaceState(window.history.state, null, t2);
    }), l.subscribe(null, Q, "redirect", function(e3) {
      window.location.assign(e3);
    }), l.subscribe(null, Q, "refresh", function() {
      window.location.reload();
    });
    let K = { _appID: null, _cache: {}, _clientToken: null, _clientTokenRefreshTimeout: null, _config: null, _domainHashes: {}, _entryIDs: [], _isClickListenerSet: false, _changelogTheme: null, _changelogOpenCallback: null, _authenticateLinks: true, authenticateCannyLink: (e3) => w(e3, "clientToken", b(v(K._clientToken, true), false), false), hasUnseenEntries() {
      let e3 = d.get(U), n3 = e3 ? e3.split(",") : [];
      return K._entryIDs.some((e4) => !n3.includes(e4));
    }, registerOnChangelogOpenCallback(e3) {
      K._changelogOpenCallback = e3;
    }, closeChangelog() {
      let e3 = document.getElementById($);
      e3 && (e3.buttonElement = null, e3.style.visibility = "hidden", setTimeout(() => {
        l.postMessage(e3.contentWindow, q, "changelog-hidden");
      }, 0));
    }, initChangelog(e3, n3) {
      if (!_(e3.appID)) return void console.warn("Canny: Failed to initialize changelog widget because appID is missing or invalid.");
      if (!E(e3.align)) return void console.warn('Canny: Failed to initialize changelog widget because align is missing or invalid (must be "top", "bottom", "left", or "right").');
      if (!S(e3.position)) return void console.warn('Canny: Failed to initialize changelog widget because position is missing or invalid (must be "top", "bottom", "left", or "right").');
      if (["top", "bottom"].includes(e3.align) && ["top", "bottom"].includes(e3.position) || ["left", "right"].includes(e3.align) && ["left", "right"].includes(e3.position)) return void console.warn("Canny: Failed to initialize changelog widget because position and align cannot both be [top, bottom] or [left, right].");
      let t2 = e3.ssoToken || d.get(X), i2 = t2 && "string" == typeof t2, o2 = eo(t2, "changelog widget");
      if (i2 && !o2) return;
      let r2 = n3 ? [n3] : Array.from(document.querySelectorAll("[data-canny-changelog]"));
      if (!r2.reduce((e4, n4) => !!(e4 && n4 && n4 instanceof Element), true)) return void console.warn("Canny: Failed to initialize Canny changelog widget because no valid buttonElement was passed in or found with data-canny-changelog attribute.");
      C.post("/api/changelog/getNewEntryIDs", { companyID: e3.appID, ...e3.omitNonEssentialCookies ? { omitNonEssentialCookies: e3.omitNonEssentialCookies } : {}, ...e3.labelIDs ? { labelIDs: JSON.stringify(e3.labelIDs) } : {} }, (e4) => {
        if ("server error" === e4) return void console.warn("Canny: Something went wrong fetching changelog entries: ", e4);
        try {
          K._entryIDs = JSON.parse(e4).result.entryIDs ?? [];
        } catch {
          console.warn("Canny: Something went wrong fetching changelog entries: ", e4);
          return;
        }
        let n4 = d.get(U), t3 = n4 ? n4.split(",") : [], i3 = K._entryIDs.some((e5) => !t3.includes(e5));
        r2.forEach((e5) => {
          i3 && Z(e5);
        });
      });
      let a2 = () => {
        let n4 = document.getElementById($);
        if (n4) {
          n4.config = e3, ei(n4, n4.buttonElement, e3), n4.loaded && (l.postMessage(n4.contentWindow, q, "calculateHeight", {}), l.postMessage(n4.contentWindow, q, "changelog-opened", {}));
          return;
        }
        let i3 = document.createElement("iframe");
        i3.width = 350, i3.height = 0, i3.config = e3, i3.id = $, i3.setAttribute("allow", "accelerometer; autoplay; encrypted-media; fullscreen; gyroscope; picture-in-picture"), i3.style.animation = "canny-widget-slide-up 0.2s ease", i3.style.background = en(ee(e3)), i3.style.border = "0", i3.style.borderRadius = "8px", i3.style.boxShadow = "0px 2px 10px rgba(0, 0, 0, 0.15)", i3.style.display = "none", i3.style.overflow = "hidden", i3.style.position = "absolute", i3.style.width = "350px", i3.style.zIndex = "999999999";
        let o3 = (e4) => {
          e4.heightAnimationID && (window.cancelAnimationFrame(e4.heightAnimationID), e4.heightAnimationID = null);
        };
        l.subscribe(null, q, "changelog-height", (n5) => {
          et() ? (i3.height = window.innerHeight, i3.style.height = window.innerHeight + "px", o3(i3)) : n5.resize || 0 === Number(i3.height) ? (i3.height = n5.height, i3.style.height = n5.height + "px", o3(i3)) : (function(e4, n6) {
            if (e4.heightAnimationID) {
              if (n6 === e4.desiredHeight) return;
              window.cancelAnimationFrame(e4.heightAnimationID);
            }
            let t3 = /* @__PURE__ */ new Date(), i4 = Number(e4.height);
            e4.desiredHeight = n6;
            let o4 = () => {
              var r4, a3, s3;
              let l2, c2;
              if (/* @__PURE__ */ new Date() - t3 > 250) {
                e4.height = n6, e4.style.height = n6 + "px", e4.heightAnimationID = null, e4.desiredHeight = null, ei(e4, e4.buttonElement, e4.config);
                return;
              }
              let d2 = Math.round((r4 = t3, a3 = i4, s3 = n6, l2 = /* @__PURE__ */ new Date() - r4, c2 = s3 - a3, (l2 /= 125) < 1 ? c2 / 2 * l2 * l2 + a3 : -c2 / 2 * (--l2 * (l2 - 2) - 1) + a3));
              e4.height = d2, e4.style.height = d2 + "px", ei(e4, e4.buttonElement, e4.config), e4.heightAnimationID = window.requestAnimationFrame(o4);
            };
            e4.heightAnimationID = window.requestAnimationFrame(o4);
          })(i3, n5.height), ei(i3, i3.buttonElement, e3);
        }), l.subscribe(null, q, "changelog-loaded", (e4) => {
          let { entryIDs: n5 } = e4;
          i3.entryIDs = n5, i3.loaded = true;
          let t3 = d.get(P), o4 = t3 ? t3.split(",") : [];
          l.postMessage(i3.contentWindow, q, "entry-readIDs", { readIDs: o4 }), i3.fullscreenMode = et(), l.postMessage(i3.contentWindow, q, "set-fullscreen-mode", { fullscreenMode: et() }), l.postMessage(i3.contentWindow, q, "set-theme", { theme: ee(i3.config) });
        }), l.subscribe(null, q, "entry-opened", (e4) => {
          let { entryID: n5 } = e4, t3 = d.get(P), i4 = t3 ? t3.split(",") : [];
          i4.includes(n5) || d.set(P, i4.concat(n5).join(","));
        }), l.subscribe(null, q, "close-changelog", K.closeChangelog, true), l.subscribe(null, q, "close-changelog-cleanup", () => {
          i3.style.display = "none", i3.style.visibility = "visible";
        }), er(e3);
        let r3 = h.stringify({ ...t2 ? { ssoToken: t2 } : {}, ...e3.labelIDs ? { labelIDs: JSON.stringify(e3.labelIDs) } : {}, ...e3.omitNonEssentialCookies ? { omitNonEssentialCookies: e3.omitNonEssentialCookies } : {}, theme: ee(e3) });
        i3.src = `${q}/${e3.appID}${r3}`, document.body.appendChild(i3), window.addEventListener("resize", () => {
          let e4 = document.getElementById("canny-changelog-iframe");
          e4 ? ei(e4, e4.buttonElement, e4.config, { resize: true }) : console.warn("Canny: Our iframe was removed, unable to open changelog widget.");
        }, false), window.addEventListener("scroll", () => {
          let e4 = document.getElementById($);
          e4 && ei(e4, e4.buttonElement, e4.config);
        }, { passive: true }), document.body.addEventListener("click", (e4) => {
          let n5 = "none" === i3.style.display && "visible" === i3.style.visibility;
          (function e5(n6) {
            return !!n6.dataset.cannyChangelog || !!n6.parentElement && e5(n6.parentElement);
          })(e4.target) || i3.contains(e4.target) || n5 || K.closeChangelog();
        }, true);
      };
      if (r2.forEach((e4) => {
        if (e4.hasCannyClickListener) return void console.warn("Canny: You can only initialize the widget once, re-initializations may result in errors or unpredictable behaviour.");
        e4.hasCannyClickListener = true, e4.dataset.cannyChangelog = true, e4.addEventListener("mouseover", function(e5) {
          a2();
        }), e4.addEventListener("click", (function(e5) {
          a2();
          let n5 = document.getElementById($);
          if (!n5) return void console.warn("Canny: Our iframe was removed, unable to open/close changelog widget.");
          if ("block" === n5.style.display) return void (n5.buttonElement && n5.buttonElement !== e5 ? (n5.buttonElement = e5, ei(n5, e5, n5.config)) : K.closeChangelog());
          n5.style.visibility = "hidden", n5.style.display = "block", setTimeout(() => {
            n5.style.visibility = "visible";
          }, 10), n5.buttonElement = e5, n5.hasUnseenEntries = false, ei(n5, e5, n5.config, { resize: true }), Array.from(document.querySelectorAll(".Canny_BadgeContainer")).forEach((e6) => {
            e6 && e6.parentElement && e6.parentElement.removeChild(e6);
          }), K._changelogOpenCallback && K._changelogOpenCallback();
          let t3 = d.get(U), i3 = t3 ? t3.split(",") : [], o3 = K._entryIDs.reduce((e6, n6) => e6.includes(n6) ? e6 : e6.concat(n6), i3);
          d.set(U, o3);
        }).bind(null, e4), false);
        let n4 = document.getElementById($);
        n4 && n4.loaded && n4.hasUnseenEntries && Z(e4);
      }), document.getElementById(J)) return;
      let s2 = document.createElement("style");
      s2.id = J, s2.setAttribute("type", "text/css"), s2.innerHTML = ".Canny_BadgeContainer { position: absolute; top: 0; bottom: 0; left: 0; right: 0; visibility: hidden } .Canny_Badge { position: absolute; top: -1px; right: -1px; border-radius: 10px; background-color: red; padding: 5px; border: 1px solid white; visibility: visible } @keyframes canny-widget-slide-up { from { opacity:0.6; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }", (document.head || document.getElementsByTagName("head")[0]).appendChild(s2);
    }, async identify(e3, n3) {
      if ("function" != typeof n3 && (n3 = function() {
      }), !(function(e4) {
        if ("string" == typeof e4?.user?.name && (e4.user.name = e4.user.name.trim().substring(0, 50)), !e4) return console.warn("Canny: Failed to identify because data parameter is missing."), false;
        if (!_(e4.appID)) return console.warn("Canny: Failed to identify because appID is missing or invalid.", e4.appID), false;
        if (!e4.user) return console.warn("Canny: Failed to identify because user is missing."), false;
        if (!D(e4.user.email)) return console.warn("Canny: Failed to identify because user.email is missing or invalid.", e4.user.email), false;
        if (!L(e4.user.id)) return console.warn("Canny: Failed to identify because user.id is missing or invalid.", e4.user.id), false;
        else if (!H(e4.user.name)) return console.warn("Canny: Failed to identify because user.name is missing or invalid.", e4.user.name), false;
        else if (e4.user.created && !N(e4.user.created)) return console.warn("Canny: Failed to identify because user.created is invalid.", e4.user.created), false;
        else if (e4.user.avatarURL && !M(e4.user.avatarURL)) return console.warn("Canny: Failed to identify because user.avatarURL is invalid. Expected a string but got: ", e4.user.avatarURL), false;
        else if (e4.user.alias && !z(e4.user.alias)) return console.warn("Canny: Failed to identify because user.alias is invalid. Expected a string but got: ", e4.user.alias), false;
        return true;
      })(e3)) return void n3();
      if ((e3.user.companies || []).forEach((e4) => {
        e4.hasOwnProperty("monthlySpend") && (e4.monthlySpend = m(e4.monthlySpend), Number.isNaN(e4.monthlySpend) && delete e4.monthlySpend);
      }), K._appID = e3.appID, K._clientTokenRefreshTimeout && (clearTimeout(K._clientTokenRefreshTimeout), K._clientTokenRefreshTimeout = null), K._domainHashes[e3.appID] || await new Promise((n4, t3) => {
        let i2 = e3.appID;
        C.post(`/api/company/getDomainHashes/${i2}`, {}, (e4) => {
          try {
            let n5 = JSON.parse(e4).domainHashes;
            K._domainHashes[i2] = n5;
          } catch {
          } finally {
            n4();
          }
        });
      }), K._clientToken = b(e3), K._clientTokenRefreshTimeout = setInterval(() => {
        let e4 = v(K._clientToken, true);
        e4 && (K._clientToken = b(e4));
      }, 6e4), K._isClickListenerSet) return void n3();
      K._isClickListenerSet = true, K._authenticateLinks = e3.authenticateLinks ?? true;
      let t2 = (e4) => {
        let n4 = (function(e5) {
          if (window.location.host.match(/canny\.io/)) return null;
          for (let n6 = 0; n6 < 10; n6++) {
            if (!e5) return null;
            if ("A" === e5.tagName) break;
            e5 = e5.parentElement;
          }
          if (!e5 || "A" !== e5.tagName || !e5.href || !e5.hostname) return null;
          let n5 = e5;
          if (!n5?.dataset?.hasOwnProperty?.("cannyLink") && !K._authenticateLinks) return null;
          if (n5?.dataset?.hasOwnProperty?.("cannyLink")) return n5;
          if (K._appID) {
            let e6 = K._domainHashes[K._appID];
            if (e6) {
              let t4 = i()(`${K._appID}:${n5.hostname}`).toString();
              if (e6.includes(t4)) return n5;
            }
          }
          if (!n5.hostname?.endsWith?.(".canny.io")) return null;
          let t3 = n5.hostname?.split?.(".");
          return t3 && 3 === t3.length ? n5 : null;
        })(e4.target);
        n4 && (n4.href = w(n4.href, "clientToken", K._clientToken, false));
      };
      document.body.addEventListener("click", t2, true), document.body.addEventListener("contextmenu", t2, true), document.body.addEventListener("focusin", t2, true), document.body.addEventListener("mousedown", t2, true), await (async function(e4) {
        let n4 = (function(e5) {
          if (0 === e5.length) return "0";
          let n5 = 0;
          for (let t4 = 0; t4 < e5.length; t4++) n5 = (n5 << 5) - n5 + e5.charCodeAt(t4) | 0;
          return n5 < 0 && (n5 *= -1), n5.toString();
        })(JSON.stringify(e4)), t3 = K._cache[n4];
        if (t3) {
          let { timestamp: e5 } = t3, i3 = /* @__PURE__ */ new Date() - e5;
          if (i3 > 0 && i3 < 36e5) return void console.warn("Canny: Skipping identify request because an identical request was made in the past hour");
          delete K._cache[n4];
        }
        let i2 = d.get(V);
        if (i2) {
          let e5 = null;
          try {
            e5 = JSON.parse(i2);
          } catch (e6) {
            console.warn(e6);
          }
          if (e5 && e5.dataHash && e5.timestamp) {
            let t4 = /* @__PURE__ */ new Date() - new Date(e5.timestamp), i3 = e5.dataHash === n4;
            if (t4 > 0 && t4 < 36e5 && i3) return void console.warn("Canny: Skipping identify request because an identical request was made in the past hour");
          }
          d.remove(V);
        }
        return K._cache[n4] = { timestamp: /* @__PURE__ */ new Date() }, d.set(V, JSON.stringify({ dataHash: n4, timestamp: /* @__PURE__ */ new Date() })), new Promise((t4) => {
          C.post("/api/users/identify", { companyID: e4.appID, hash: e4.hash, ...e4.mode ? { mode: e4.mode } : {}, user: JSON.stringify({ ...e4.user.avatarURL && { avatarURL: e4.user.avatarURL }, ...e4.user.companies && { companies: e4.user.companies.filter((e5) => {
            var n5;
            return n5 = e5, T(n5.id) ? R(n5.name) ? n5.created && !N(n5.created) ? (console.warn("Canny: Invalid company, company.created is invalid:", n5.created), false) : !n5.hasOwnProperty("monthlySpend") || !!F(n5.monthlySpend) || (console.warn("Canny: Invalid company, company.monthlySpend is missing or invalid:", n5.monthlySpend), false) : (console.warn("Canny: Invalid company, company.name is missing or invalid:", n5.name), false) : (console.warn("Canny: Invalid company, company.id is missing or invalid:", n5.id), false);
          }).map((e5) => {
            var n5;
            let t5 = (n5 = e5).domain ? O(n5.domain) ? n5.domain.trim().toLowerCase() : (console.warn("Canny: Ignoring invalid company.domain:", n5.domain), null) : null;
            return { id: String(e5.id), name: e5.name, ...e5.created && { created: e5.created }, ...e5.customFields && { customFields: e5.customFields }, ...t5 && { domain: t5 }, ...e5.hasOwnProperty("monthlySpend") && { monthlySpend: m(e5.monthlySpend) } };
          }) }, ...e4.user.created && { created: e4.user.created }, ...e4.user.customFields && { customFields: e4.user.customFields }, email: e4.user.email, id: String(e4.user.id), name: e4.user.name }) }, (e5) => {
            if ("success" === e5) {
              let e6 = JSON.stringify({ dataHash: n4, timestamp: /* @__PURE__ */ new Date() });
              d.set(V, e6);
            } else console.warn("Canny: Something went wrong identifying user: ", e5);
            t4();
          });
        });
      })(e3), n3();
    }, render(e3, n3) {
      let t2;
      if (!n3 && !(n3 = document.querySelectorAll("[data-canny]")[0])) return void console.warn("Canny: Failed to render Canny widget because no containerElement was passed in or found with data-canny attribute.");
      if (document.getElementById(Y)) return void console.warn("Canny: Failed to render Canny widget because there is already an iframe with id canny-iframe.");
      if (!e3.boardToken) return void console.warn("Canny: Failed to render Canny widget because no boardToken was set in config. You can find your board token here: https://developers.canny.io/install/widget/web.");
      if (!("string" == typeof (t2 = e3.boardToken) && 36 === t2.length && t2.match(/^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$/))) return void console.warn("Canny: Failed to render Canny widget because the boardToken supplied was invalid. You can find your board token here: https://developers.canny.io/install/widget/web.");
      let i2 = e3.ssoToken || d.get(X), o2 = i2 && "string" == typeof i2, a2 = eo(i2, B);
      if (o2 && !a2) return;
      let s2 = document.createElement("iframe");
      s2.width = "100%", s2.height = "800px", s2.id = Y, s2.scrolling = "no", s2.style.border = "0";
      let c2 = "/", u2 = { boardToken: e3.boardToken, ...e3.display && { display: e3.display }, ...i2 && { ssoToken: i2 } };
      if (e3.basePath) {
        let n4 = -1 !== e3.basePath.indexOf("#"), t3 = n4 ? window.location.pathname + window.location.hash.split("?")[0] : window.location.pathname, i3 = e3.basePath.endsWith("/") ? e3.basePath.slice(0, -1) : e3.basePath, o3 = window.location.origin;
        if (0 !== t3.indexOf(i3)) console.warn("Canny: Failed to set up URL syncing because basePath (" + i3 + ") not found in pathname (" + t3 + ")."), delete e3.origin;
        else {
          c2 = t3.substr(i3.length, t3.length - i3.length);
          let r2 = n4 ? "?" + (window.location.hash.split("?")[1] || "") : window.location.search;
          u2 = Object.assign(h.parse(r2), u2), e3.initialPath = c2, e3.initialQuery = h.parse(r2), e3.origin = o3;
        }
      }
      s2.src = Q + c2 + h.stringify(u2), n3.appendChild(s2), er(e3), K._config = new x(e3), s2._unsubscribeReady = l.subscribe(null, Q, "ready", function() {
        if (!s2.contentWindow) {
          s2._unsubscribeReady(), window.removeEventListener("scroll", m2);
          return;
        }
        l.postMessage(s2.contentWindow, Q, "config", K._config.get());
      }), s2._unsubscribeToken = l.subscribe(null, Q, "set-auth-token", (e4) => {
        s2.contentWindow || s2._unsubscribeToken(), d.set(X, e4), l.postMessage(s2.contentWindow, Q, "token-set");
      }), s2._unsubscribeLoaded = l.subscribe(null, Q, "loaded", function() {
        s2.contentWindow || s2._unsubscribeLoaded(), "function" == typeof e3.onLoadCallback && e3.onLoadCallback();
      }), r()({ checkOrigin: [Q], heightCalculationMethod: "taggedElementHeight", log: false }, s2);
      let f2 = document.createElement("div");
      f2.id = j, f2.style.position = "relative", f2.style.top = "-100px", f2.style.border = "0", f2.style.margin = "0", f2.style.padding = "0", n3.appendChild(f2);
      let m2 = function() {
        if (!s2 || !s2.contentWindow) return;
        let e4 = document.getElementById(j);
        if (e4) {
          {
            let e5 = g(s2);
            if ("scrollingElement" in document) {
              let { clientHeight: n4, scrollTop: t3 } = document.scrollingElement;
              l.postMessage(s2.contentWindow, Q, "scroll", { clientHeight: n4, scrollTop: t3 > e5 ? t3 - e5 : 0 });
            }
          }
          (function(e5) {
            let n4;
            if (!e5) return false;
            let t3 = (n4 = document.scrollingElement) ? n4.scrollTop + n4.offsetTop : 0, i3 = g(e5), o3 = (function(e6, n5) {
              let { offsetHeight: t4 } = e6;
              return n5 + t4;
            })(e5, i3), r2 = t3 + (function(e6) {
              if (e6) return e6.offsetHeight;
              let { documentElement: n5 } = document, { innerHeight: t4 } = window;
              if (t4) return t4;
              if (!n5) return 0;
              let { clientHeight: i4 } = n5;
              return Number.isNaN(i4) ? 0 : i4;
            })(void 0);
            return !!(i3 < r2) && !!(i3 > t3) || !!(o3 < r2) && !!(o3 > t3) || !!(i3 < t3) && !!(o3 > r2) || false;
          })(e4) && l.postMessage(s2.contentWindow, Q, "scrollBottomDetected", {});
        }
      };
      window.addEventListener("scroll", m2, false);
    }, setTheme(e3) {
      if (!y(e3)) return void console.warn(`Canny: Failed to set theme: ${e3}. We only support 'auto', 'light' and 'dark' theme at the moment.`);
      K._changelogTheme = e3;
      let n3 = document.getElementById($);
      n3 && (n3.style.background = en(e3), n3.loaded && l.postMessage(n3.contentWindow, q, "set-theme", { theme: e3 })), K._config?.set("theme", e3);
      let t2 = document.getElementById(Y);
      t2 && l.postMessage(t2.contentWindow, Q, "set-theme", { theme: e3 });
    } };
    function G() {
      let e3 = arguments[0], n3 = Array.prototype.slice.call(arguments, 1);
      if (!e3) return void console.warn("Canny: No methodName supplied to SDK");
      let t2 = K[e3];
      return t2 ? t2.apply(null, n3) : void console.warn("Canny: Invalid methodName supplied to SDK: " + e3);
    }
    function Z(e3) {
      if (Array.from(e3.children).some((e4) => "Canny_BadgeContainer" === e4.className)) return;
      e3.style.position = "relative";
      let n3 = document.createElement("div");
      n3.className = "Canny_BadgeContainer";
      let t2 = document.createElement("div");
      t2.className = "Canny_Badge", n3.appendChild(t2), e3.appendChild(n3);
    }
    function ee(e3) {
      return K._changelogTheme ?? e3.theme;
    }
    function en(e3) {
      return e3 === p.light ? A : e3 === p.dark ? W : e3 !== p.auto ? A : window.matchMedia("(prefers-color-scheme: dark)").matches ? W : A;
    }
    function et() {
      return window.innerWidth <= 500;
    }
    function ei(e3, n3, t2, i2 = { resize: false }) {
      let o2;
      if (!n3 || !t2 || !e3.loaded || "none" === e3.style.display) return;
      let r2 = et();
      if (e3.fullscreenMode !== r2 && (e3.fullscreenMode = r2, l.postMessage(e3.contentWindow, q, "set-fullscreen-mode", { fullscreenMode: r2 }), l.postMessage(e3.contentWindow, q, "calculateHeight", { resize: i2.resize })), r2) {
        e3.style.position = "fixed", e3.style.top = 0, e3.style.bottom = 0, e3.style.left = 0, e3.style.right = 0, e3.width = window.innerWidth, e3.height = window.innerHeight, e3.style.width = window.innerWidth + "px", e3.style.height = window.innerHeight + "px", e3.style.borderRadius = "0", e3.style.boxShadow = "none";
        return;
      }
      e3.style.position = "absolute", e3.width = 350, e3.style.background = en(ee(t2)), e3.style.width = "350px", e3.style.borderRadius = "8px", e3.style.boxShadow = "0px 2px 10px rgba(0, 0, 0, 0.15)";
      let a2 = { top: (o2 = n3.getBoundingClientRect()).top + window.pageYOffset, bottom: o2.top + window.pageYOffset + n3.offsetHeight, left: o2.left + window.pageXOffset, right: o2.left + window.pageXOffset + n3.offsetWidth };
      "left" === t2.align ? e3.style.left = a2.left + "px" : "right" === t2.align ? e3.style.left = a2.right - 350 + "px" : "top" === t2.align ? e3.style.top = a2.top + "px" : "bottom" === t2.align && (e3.style.top = a2.bottom - e3.height + "px"), "left" === t2.position ? e3.style.left = a2.left - 10 - e3.width + "px" : "top" === t2.position ? e3.style.top = a2.top - 10 - e3.height + "px" : "bottom" === t2.position ? e3.style.top = a2.bottom + 10 + "px" : "right" === t2.position && (e3.style.left = a2.right + 10 + "px");
    }
    function eo(e3, n3 = B) {
      let t2;
      if (!e3 || "string" != typeof e3 || e3.match(/^[a-f0-9]+$/i)) return true;
      if (!((e4) => {
        if ("string" == typeof e4) return e4.match(/^[a-z0-9-_=]+\.[a-z0-9-_=]+\.[a-z0-9-_.+/=]+$/i);
      })(e3)) return console.warn(`Canny: Failed to render ${n3} because the provided ssoToken is invalid. See ssoToken documentation here: https://developers.canny.io/install/widget/sso.`), false;
      let i2 = e3.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"), o2 = decodeURIComponent(escape(window.atob(i2)));
      try {
        t2 = JSON.parse(o2);
      } catch {
        return console.warn(`Canny: Failed to render ${n3} because ssoToken payload was not valid JSON.`), false;
      }
      return ("string" == typeof t2?.name && (t2.name = t2.name.trim().substring(0, 50)), t2.id) ? t2.email ? t2.name ? L(t2.id) ? D(t2.email) ? !!H(t2.name) || (console.warn(`Canny: Failed to render ${n3} because 'name' field in ssoToken payload was present, but invalid.`), false) : (console.warn(`Canny: Failed to render ${n3} because 'email' field in ssoToken payload was present, but invalid.`), false) : (console.warn(`Canny: Failed to render ${n3} because 'id' field in ssoToken payload was present, but invalid.`), false) : (console.warn(`Canny: Failed to render ${n3} because required 'name' field was missing from ssoToken payload.`), false) : (console.warn(`Canny: Failed to render ${n3} because required 'email' field was missing from ssoToken payload.`), false) : (console.warn(`Canny: Failed to render ${n3} because required 'id' field was missing from ssoToken payload.`), false);
    }
    function er(e3) {
      e3.theme && (y(e3.theme) || (console.warn(`Canny: Failed to render Canny widget with theme: ${e3.theme}, widget will be rendered with light theme. Please check the theme you provided in your config. We only support 'auto', 'light' and 'dark' theme at the moment.`), e3.theme = p.light));
    }
    window?.Canny?.initialized || ((window.Canny && window.Canny.q || []).forEach((e3) => {
      G.apply(null, e3);
    }), window.Canny = G, window.Canny.initialized = true);
  })();
})();
