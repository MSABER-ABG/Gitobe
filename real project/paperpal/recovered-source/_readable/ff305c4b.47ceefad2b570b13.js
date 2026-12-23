(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[23412], { 60696: function(module, exports, __webpack_require__) {
  "undefined" != typeof navigator && (function(t, e) {
    module.exports = e();
  })(0, function() {
    "use strict";
    var svgNS = "http://www.w3.org/2000/svg", locationHref = "", _useWebWorker = false, initialDefaultFrame = -999999, setWebWorker = function(t) {
      _useWebWorker = !!t;
    }, getWebWorker = function() {
      return _useWebWorker;
    }, setLocationHref = function(t) {
      locationHref = t;
    }, getLocationHref = function() {
      return locationHref;
    };
    function createTag(t) {
      return document.createElement(t);
    }
    function extendPrototype(t, e) {
      var i, s, r = t.length;
      for (i = 0; i < r; i += 1) for (var a in s = t[i].prototype) Object.prototype.hasOwnProperty.call(s, a) && (e.prototype[a] = s[a]);
    }
    function getDescriptor(t, e) {
      return Object.getOwnPropertyDescriptor(t, e);
    }
    function createProxyFunction(t) {
      function e() {
      }
      return e.prototype = t, e;
    }
    var audioControllerFactory = (function() {
      function t(t2) {
        this.audios = [], this.audioFactory = t2, this._volume = 1, this._isMuted = false;
      }
      return t.prototype = { addAudio: function(t2) {
        this.audios.push(t2);
      }, pause: function() {
        var t2, e = this.audios.length;
        for (t2 = 0; t2 < e; t2 += 1) this.audios[t2].pause();
      }, resume: function() {
        var t2, e = this.audios.length;
        for (t2 = 0; t2 < e; t2 += 1) this.audios[t2].resume();
      }, setRate: function(t2) {
        var e, i = this.audios.length;
        for (e = 0; e < i; e += 1) this.audios[e].setRate(t2);
      }, createAudio: function(t2) {
        return this.audioFactory ? this.audioFactory(t2) : window.Howl ? new window.Howl({ src: [t2] }) : { isPlaying: false, play: function() {
          this.isPlaying = true;
        }, seek: function() {
          this.isPlaying = false;
        }, playing: function() {
        }, rate: function() {
        }, setVolume: function() {
        } };
      }, setAudioFactory: function(t2) {
        this.audioFactory = t2;
      }, setVolume: function(t2) {
        this._volume = t2, this._updateVolume();
      }, mute: function() {
        this._isMuted = true, this._updateVolume();
      }, unmute: function() {
        this._isMuted = false, this._updateVolume();
      }, getVolume: function() {
        return this._volume;
      }, _updateVolume: function() {
        var t2, e = this.audios.length;
        for (t2 = 0; t2 < e; t2 += 1) this.audios[t2].volume(!this._isMuted * this._volume);
      } }, function() {
        return new t();
      };
    })(), createTypedArray = /* @__PURE__ */ (function() {
      function t(t2, e2) {
        var i, s = 0, r = [];
        switch (t2) {
          case "int16":
          case "uint8c":
            i = 1;
            break;
          default:
            i = 1.1;
        }
        for (s = 0; s < e2; s += 1) r.push(i);
        return r;
      }
      function e(e2, i) {
        return "float32" === e2 ? new Float32Array(i) : "int16" === e2 ? new Int16Array(i) : "uint8c" === e2 ? new Uint8ClampedArray(i) : t(e2, i);
      }
      return "function" == typeof Uint8ClampedArray && "function" == typeof Float32Array ? e : t;
    })();
    function createSizedArray(t) {
      return Array.apply(null, { length: t });
    }
    function _typeof$6(t) {
      return (_typeof$6 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t2) {
        return typeof t2;
      } : function(t2) {
        return t2 && "function" == typeof Symbol && t2.constructor === Symbol && t2 !== Symbol.prototype ? "symbol" : typeof t2;
      })(t);
    }
    var subframeEnabled = true, expressionsPlugin = null, expressionsInterfaces = null, idPrefix$1 = "", isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent), _shouldRoundValues = false, bmPow = Math.pow, bmSqrt = Math.sqrt, bmFloor = Math.floor, bmMax = Math.max, bmMin = Math.min, BMMath = {};
    function ProjectInterface$1() {
      return {};
    }
    !(function() {
      var t, e = ["abs", "acos", "acosh", "asin", "asinh", "atan", "atanh", "atan2", "ceil", "cbrt", "expm1", "clz32", "cos", "cosh", "exp", "floor", "fround", "hypot", "imul", "log", "log1p", "log2", "log10", "max", "min", "pow", "random", "round", "sign", "sin", "sinh", "sqrt", "tan", "tanh", "trunc", "E", "LN10", "LN2", "LOG10E", "LOG2E", "PI", "SQRT1_2", "SQRT2"], i = e.length;
      for (t = 0; t < i; t += 1) BMMath[e[t]] = Math[e[t]];
    })(), BMMath.random = Math.random, BMMath.abs = function(t) {
      if ("object" === _typeof$6(t) && t.length) {
        var e, i = createSizedArray(t.length), s = t.length;
        for (e = 0; e < s; e += 1) i[e] = Math.abs(t[e]);
        return i;
      }
      return Math.abs(t);
    };
    var defaultCurveSegments = 150, degToRads = Math.PI / 180, roundCorner = 0.5519;
    function roundValues(t) {
      _shouldRoundValues = !!t;
    }
    function bmRnd(t) {
      return _shouldRoundValues ? Math.round(t) : t;
    }
    function styleDiv(t) {
      t.style.position = "absolute", t.style.top = 0, t.style.left = 0, t.style.display = "block", t.style.transformOrigin = "0 0", t.style.webkitTransformOrigin = "0 0", t.style.backfaceVisibility = "visible", t.style.webkitBackfaceVisibility = "visible", t.style.transformStyle = "preserve-3d", t.style.webkitTransformStyle = "preserve-3d", t.style.mozTransformStyle = "preserve-3d";
    }
    function BMEnterFrameEvent(t, e, i, s) {
      this.type = t, this.currentTime = e, this.totalTime = i, this.direction = s < 0 ? -1 : 1;
    }
    function BMCompleteEvent(t, e) {
      this.type = t, this.direction = e < 0 ? -1 : 1;
    }
    function BMCompleteLoopEvent(t, e, i, s) {
      this.type = t, this.currentLoop = i, this.totalLoops = e, this.direction = s < 0 ? -1 : 1;
    }
    function BMSegmentStartEvent(t, e, i) {
      this.type = t, this.firstFrame = e, this.totalFrames = i;
    }
    function BMDestroyEvent(t, e) {
      this.type = t, this.target = e;
    }
    function BMRenderFrameErrorEvent(t, e) {
      this.type = "renderFrameError", this.nativeError = t, this.currentTime = e;
    }
    function BMConfigErrorEvent(t) {
      this.type = "configError", this.nativeError = t;
    }
    function BMAnimationConfigErrorEvent(t, e) {
      this.type = t, this.nativeError = e;
    }
    var createElementID = /* @__PURE__ */ (function() {
      var t = 0;
      return function() {
        return t += 1, idPrefix$1 + "__lottie_element_" + t;
      };
    })();
    function HSVtoRGB(t, e, i) {
      var s, r, a, n, o, h, l, p;
      switch (n = Math.floor(6 * t), o = 6 * t - n, h = i * (1 - e), l = i * (1 - o * e), p = i * (1 - (1 - o) * e), n % 6) {
        case 0:
          s = i, r = p, a = h;
          break;
        case 1:
          s = l, r = i, a = h;
          break;
        case 2:
          s = h, r = i, a = p;
          break;
        case 3:
          s = h, r = l, a = i;
          break;
        case 4:
          s = p, r = h, a = i;
          break;
        case 5:
          s = i, r = h, a = l;
      }
      return [s, r, a];
    }
    function RGBtoHSV(t, e, i) {
      var s, r = Math.max(t, e, i), a = Math.min(t, e, i), n = r - a, o = 0 === r ? 0 : n / r, h = r / 255;
      switch (r) {
        case a:
          s = 0;
          break;
        case t:
          s = (e - i + 6 * (e < i) * n) / (6 * n);
          break;
        case e:
          s = (i - t + 2 * n) / (6 * n);
          break;
        case i:
          s = (t - e + 4 * n) / (6 * n);
      }
      return [s, o, h];
    }
    function addSaturationToRGB(t, e) {
      var i = RGBtoHSV(255 * t[0], 255 * t[1], 255 * t[2]);
      return i[1] += e, i[1] > 1 ? i[1] = 1 : i[1] <= 0 && (i[1] = 0), HSVtoRGB(i[0], i[1], i[2]);
    }
    function addBrightnessToRGB(t, e) {
      var i = RGBtoHSV(255 * t[0], 255 * t[1], 255 * t[2]);
      return i[2] += e, i[2] > 1 ? i[2] = 1 : i[2] < 0 && (i[2] = 0), HSVtoRGB(i[0], i[1], i[2]);
    }
    function addHueToRGB(t, e) {
      var i = RGBtoHSV(255 * t[0], 255 * t[1], 255 * t[2]);
      return i[0] += e / 360, i[0] > 1 ? i[0] -= 1 : i[0] < 0 && (i[0] += 1), HSVtoRGB(i[0], i[1], i[2]);
    }
    var rgbToHex = (function() {
      var t, e, i = [];
      for (t = 0; t < 256; t += 1) e = t.toString(16), i[t] = 1 === e.length ? "0" + e : e;
      return function(t2, e2, s) {
        return t2 < 0 && (t2 = 0), e2 < 0 && (e2 = 0), s < 0 && (s = 0), "#" + i[t2] + i[e2] + i[s];
      };
    })(), setSubframeEnabled = function(t) {
      subframeEnabled = !!t;
    }, getSubframeEnabled = function() {
      return subframeEnabled;
    }, setExpressionsPlugin = function(t) {
      expressionsPlugin = t;
    }, getExpressionsPlugin = function() {
      return expressionsPlugin;
    }, setExpressionInterfaces = function(t) {
      expressionsInterfaces = t;
    }, getExpressionInterfaces = function() {
      return expressionsInterfaces;
    }, setDefaultCurveSegments = function(t) {
      defaultCurveSegments = t;
    }, getDefaultCurveSegments = function() {
      return defaultCurveSegments;
    }, setIdPrefix = function(t) {
      idPrefix$1 = t;
    }, getIdPrefix = function() {
      return idPrefix$1;
    };
    function createNS(t) {
      return document.createElementNS(svgNS, t);
    }
    function _typeof$5(t) {
      return (_typeof$5 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t2) {
        return typeof t2;
      } : function(t2) {
        return t2 && "function" == typeof Symbol && t2.constructor === Symbol && t2 !== Symbol.prototype ? "symbol" : typeof t2;
      })(t);
    }
    var dataManager = /* @__PURE__ */ (function() {
      var t, e, i = 1, s = [], r = { onmessage: function() {
      }, postMessage: function(e2) {
        t({ data: e2 });
      } }, a = { postMessage: function(t2) {
        r.onmessage({ data: t2 });
      } };
      function n(e2) {
        if (window.Worker && window.Blob && getWebWorker()) {
          var i2 = new Blob(["var _workerSelf = self; self.onmessage = ", e2.toString()], { type: "text/javascript" });
          return new Worker(URL.createObjectURL(i2));
        }
        return t = e2, r;
      }
      function o() {
        e || ((e = n(function(t2) {
          function e2() {
            function t3(e4, i4) {
              var n3, o3, h3, l2, p2, f2, m2 = e4.length;
              for (o3 = 0; o3 < m2; o3 += 1) if ("ks" in (n3 = e4[o3]) && !n3.completed) {
                if (n3.completed = true, n3.hasMask) {
                  var u = n3.masksProperties;
                  for (h3 = 0, l2 = u.length; h3 < l2; h3 += 1) if (u[h3].pt.k.i) a2(u[h3].pt.k);
                  else for (p2 = 0, f2 = u[h3].pt.k.length; p2 < f2; p2 += 1) u[h3].pt.k[p2].s && a2(u[h3].pt.k[p2].s[0]), u[h3].pt.k[p2].e && a2(u[h3].pt.k[p2].e[0]);
                }
                0 === n3.ty ? (n3.layers = s2(n3.refId, i4), t3(n3.layers, i4)) : 4 === n3.ty ? r2(n3.shapes) : 5 === n3.ty && c(n3);
              }
            }
            function e3(e4, i4) {
              if (e4) {
                var r3 = 0, a3 = e4.length;
                for (r3 = 0; r3 < a3; r3 += 1) 1 === e4[r3].t && (e4[r3].data.layers = s2(e4[r3].data.refId, i4), t3(e4[r3].data.layers, i4));
              }
            }
            function i3(t4, e4) {
              for (var i4 = 0, s3 = e4.length; i4 < s3; ) {
                if (e4[i4].id === t4) return e4[i4];
                i4 += 1;
              }
              return null;
            }
            function s2(t4, e4) {
              var s3 = i3(t4, e4);
              return s3 ? s3.layers.__used ? JSON.parse(JSON.stringify(s3.layers)) : (s3.layers.__used = true, s3.layers) : null;
            }
            function r2(t4) {
              var e4, i4, s3;
              for (e4 = t4.length - 1; e4 >= 0; e4 -= 1) if ("sh" === t4[e4].ty) if (t4[e4].ks.k.i) a2(t4[e4].ks.k);
              else for (i4 = 0, s3 = t4[e4].ks.k.length; i4 < s3; i4 += 1) t4[e4].ks.k[i4].s && a2(t4[e4].ks.k[i4].s[0]), t4[e4].ks.k[i4].e && a2(t4[e4].ks.k[i4].e[0]);
              else "gr" === t4[e4].ty && r2(t4[e4].it);
            }
            function a2(t4) {
              var e4, i4 = t4.i.length;
              for (e4 = 0; e4 < i4; e4 += 1) t4.i[e4][0] += t4.v[e4][0], t4.i[e4][1] += t4.v[e4][1], t4.o[e4][0] += t4.v[e4][0], t4.o[e4][1] += t4.v[e4][1];
            }
            function n2(t4, e4) {
              var i4 = e4 ? e4.split(".") : [100, 100, 100];
              return t4[0] > i4[0] || !(i4[0] > t4[0]) && (t4[1] > i4[1] || !(i4[1] > t4[1]) && (t4[2] > i4[2] || !(i4[2] > t4[2]) && null));
            }
            var o2 = /* @__PURE__ */ (function() {
              var t4 = [4, 4, 14];
              function e4(t5) {
                var e5 = t5.t.d;
                t5.t.d = { k: [{ s: e5, t: 0 }] };
              }
              function i4(t5) {
                var i5, s3 = t5.length;
                for (i5 = 0; i5 < s3; i5 += 1) 5 === t5[i5].ty && e4(t5[i5]);
              }
              return function(e5) {
                if (n2(t4, e5.v) && (i4(e5.layers), e5.assets)) {
                  var s3, r3 = e5.assets.length;
                  for (s3 = 0; s3 < r3; s3 += 1) e5.assets[s3].layers && i4(e5.assets[s3].layers);
                }
              };
            })(), h2 = /* @__PURE__ */ (function() {
              var t4 = [4, 7, 99];
              return function(e4) {
                if (e4.chars && !n2(t4, e4.v)) {
                  var i4, s3 = e4.chars.length;
                  for (i4 = 0; i4 < s3; i4 += 1) {
                    var a3 = e4.chars[i4];
                    a3.data && a3.data.shapes && (r2(a3.data.shapes), a3.data.ip = 0, a3.data.op = 99999, a3.data.st = 0, a3.data.sr = 1, a3.data.ks = { p: { k: [0, 0], a: 0 }, s: { k: [100, 100], a: 0 }, a: { k: [0, 0], a: 0 }, r: { k: 0, a: 0 }, o: { k: 100, a: 0 } }, e4.chars[i4].t || (a3.data.shapes.push({ ty: "no" }), a3.data.shapes[0].it.push({ p: { k: [0, 0], a: 0 }, s: { k: [100, 100], a: 0 }, a: { k: [0, 0], a: 0 }, r: { k: 0, a: 0 }, o: { k: 100, a: 0 }, sk: { k: 0, a: 0 }, sa: { k: 0, a: 0 }, ty: "tr" })));
                  }
                }
              };
            })(), l = /* @__PURE__ */ (function() {
              var t4 = [5, 7, 15];
              function e4(t5) {
                var e5 = t5.t.p;
                "number" == typeof e5.a && (e5.a = { a: 0, k: e5.a }), "number" == typeof e5.p && (e5.p = { a: 0, k: e5.p }), "number" == typeof e5.r && (e5.r = { a: 0, k: e5.r });
              }
              function i4(t5) {
                var i5, s3 = t5.length;
                for (i5 = 0; i5 < s3; i5 += 1) 5 === t5[i5].ty && e4(t5[i5]);
              }
              return function(e5) {
                if (n2(t4, e5.v) && (i4(e5.layers), e5.assets)) {
                  var s3, r3 = e5.assets.length;
                  for (s3 = 0; s3 < r3; s3 += 1) e5.assets[s3].layers && i4(e5.assets[s3].layers);
                }
              };
            })(), p = /* @__PURE__ */ (function() {
              var t4 = [4, 1, 9];
              function e4(t5) {
                var i5, s3, r3, a3 = t5.length;
                for (i5 = 0; i5 < a3; i5 += 1) if ("gr" === t5[i5].ty) e4(t5[i5].it);
                else if ("fl" === t5[i5].ty || "st" === t5[i5].ty) if (t5[i5].c.k && t5[i5].c.k[0].i) for (s3 = 0, r3 = t5[i5].c.k.length; s3 < r3; s3 += 1) t5[i5].c.k[s3].s && (t5[i5].c.k[s3].s[0] /= 255, t5[i5].c.k[s3].s[1] /= 255, t5[i5].c.k[s3].s[2] /= 255, t5[i5].c.k[s3].s[3] /= 255), t5[i5].c.k[s3].e && (t5[i5].c.k[s3].e[0] /= 255, t5[i5].c.k[s3].e[1] /= 255, t5[i5].c.k[s3].e[2] /= 255, t5[i5].c.k[s3].e[3] /= 255);
                else t5[i5].c.k[0] /= 255, t5[i5].c.k[1] /= 255, t5[i5].c.k[2] /= 255, t5[i5].c.k[3] /= 255;
              }
              function i4(t5) {
                var i5, s3 = t5.length;
                for (i5 = 0; i5 < s3; i5 += 1) 4 === t5[i5].ty && e4(t5[i5].shapes);
              }
              return function(e5) {
                if (n2(t4, e5.v) && (i4(e5.layers), e5.assets)) {
                  var s3, r3 = e5.assets.length;
                  for (s3 = 0; s3 < r3; s3 += 1) e5.assets[s3].layers && i4(e5.assets[s3].layers);
                }
              };
            })(), f = /* @__PURE__ */ (function() {
              var t4 = [4, 4, 18];
              function e4(t5) {
                var i5, s3, r3;
                for (i5 = t5.length - 1; i5 >= 0; i5 -= 1) if ("sh" === t5[i5].ty) if (t5[i5].ks.k.i) t5[i5].ks.k.c = t5[i5].closed;
                else for (s3 = 0, r3 = t5[i5].ks.k.length; s3 < r3; s3 += 1) t5[i5].ks.k[s3].s && (t5[i5].ks.k[s3].s[0].c = t5[i5].closed), t5[i5].ks.k[s3].e && (t5[i5].ks.k[s3].e[0].c = t5[i5].closed);
                else "gr" === t5[i5].ty && e4(t5[i5].it);
              }
              function i4(t5) {
                var i5, s3, r3, a3, n3, o3, h3 = t5.length;
                for (s3 = 0; s3 < h3; s3 += 1) {
                  if ((i5 = t5[s3]).hasMask) {
                    var l2 = i5.masksProperties;
                    for (r3 = 0, a3 = l2.length; r3 < a3; r3 += 1) if (l2[r3].pt.k.i) l2[r3].pt.k.c = l2[r3].cl;
                    else for (n3 = 0, o3 = l2[r3].pt.k.length; n3 < o3; n3 += 1) l2[r3].pt.k[n3].s && (l2[r3].pt.k[n3].s[0].c = l2[r3].cl), l2[r3].pt.k[n3].e && (l2[r3].pt.k[n3].e[0].c = l2[r3].cl);
                  }
                  4 === i5.ty && e4(i5.shapes);
                }
              }
              return function(e5) {
                if (n2(t4, e5.v) && (i4(e5.layers), e5.assets)) {
                  var s3, r3 = e5.assets.length;
                  for (s3 = 0; s3 < r3; s3 += 1) e5.assets[s3].layers && i4(e5.assets[s3].layers);
                }
              };
            })();
            function c(t4) {
              0 === t4.t.a.length && t4.t.p;
            }
            var m = {};
            return m.completeData = function(i4) {
              i4.__complete || (p(i4), o2(i4), h2(i4), l(i4), f(i4), t3(i4.layers, i4.assets), e3(i4.chars, i4.assets), i4.__complete = true);
            }, m.checkColors = p, m.checkChars = h2, m.checkPathProperties = l, m.checkShapes = f, m.completeLayers = t3, m;
          }
          if (a.dataManager || (a.dataManager = e2()), a.assetLoader || (a.assetLoader = /* @__PURE__ */ (function() {
            function t3(t4) {
              var e3 = t4.getResponseHeader("content-type");
              return e3 && "json" === t4.responseType && -1 !== e3.indexOf("json") || t4.response && "object" === _typeof$5(t4.response) ? t4.response : t4.response && "string" == typeof t4.response ? JSON.parse(t4.response) : t4.responseText ? JSON.parse(t4.responseText) : null;
            }
            return { load: function(e3, i3, s2, r2) {
              var a2, n2 = new XMLHttpRequest();
              try {
                n2.responseType = "json";
              } catch (t4) {
              }
              n2.onreadystatechange = function() {
                if (4 === n2.readyState) if (200 === n2.status) s2(a2 = t3(n2));
                else try {
                  a2 = t3(n2), s2(a2);
                } catch (t4) {
                  r2 && r2(t4);
                }
              };
              try {
                n2.open("GET", e3, true);
              } catch (t4) {
                n2.open("GET", i3 + "/" + e3, true);
              }
              n2.send();
            } };
          })()), "loadAnimation" === t2.data.type) a.assetLoader.load(t2.data.path, t2.data.fullPath, function(e3) {
            a.dataManager.completeData(e3), a.postMessage({ id: t2.data.id, payload: e3, status: "success" });
          }, function() {
            a.postMessage({ id: t2.data.id, status: "error" });
          });
          else if ("complete" === t2.data.type) {
            var i2 = t2.data.animation;
            a.dataManager.completeData(i2), a.postMessage({ id: t2.data.id, payload: i2, status: "success" });
          } else "loadData" === t2.data.type && a.assetLoader.load(t2.data.path, t2.data.fullPath, function(e3) {
            a.postMessage({ id: t2.data.id, payload: e3, status: "success" });
          }, function() {
            a.postMessage({ id: t2.data.id, status: "error" });
          });
        })).onmessage = function(t2) {
          var e2 = t2.data, i2 = e2.id, r2 = s[i2];
          s[i2] = null, "success" === e2.status ? r2.onComplete(e2.payload) : r2.onError && r2.onError();
        });
      }
      function h(t2, e2) {
        var r2 = "processId_" + (i += 1);
        return s[r2] = { onComplete: t2, onError: e2 }, r2;
      }
      return { loadAnimation: function(t2, i2, s2) {
        o();
        var r2 = h(i2, s2);
        e.postMessage({ type: "loadAnimation", path: t2, fullPath: window.location.origin + window.location.pathname, id: r2 });
      }, loadData: function(t2, i2, s2) {
        o();
        var r2 = h(i2, s2);
        e.postMessage({ type: "loadData", path: t2, fullPath: window.location.origin + window.location.pathname, id: r2 });
      }, completeAnimation: function(t2, i2, s2) {
        o();
        var r2 = h(i2, s2);
        e.postMessage({ type: "complete", animation: t2, id: r2 });
      } };
    })(), ImagePreloader = (function() {
      var t = (function() {
        var t2 = createTag("canvas");
        t2.width = 1, t2.height = 1;
        var e2 = t2.getContext("2d");
        return e2.fillStyle = "rgba(0,0,0,0)", e2.fillRect(0, 0, 1, 1), t2;
      })();
      function e() {
        this.loadedAssets += 1, this.loadedAssets === this.totalImages && this.loadedFootagesCount === this.totalFootages && this.imagesLoadedCb && this.imagesLoadedCb(null);
      }
      function i() {
        this.loadedFootagesCount += 1, this.loadedAssets === this.totalImages && this.loadedFootagesCount === this.totalFootages && this.imagesLoadedCb && this.imagesLoadedCb(null);
      }
      function s(t2, e2, i2) {
        var s2 = "";
        if (t2.e) s2 = t2.p;
        else if (e2) {
          var r2 = t2.p;
          -1 !== r2.indexOf("images/") && (r2 = r2.split("/")[1]), s2 = e2 + r2;
        } else s2 = i2 + (t2.u ? t2.u : "") + t2.p;
        return s2;
      }
      function r(t2) {
        var e2 = 0, i2 = setInterval((function() {
          (t2.getBBox().width || e2 > 500) && (this._imageLoaded(), clearInterval(i2)), e2 += 1;
        }).bind(this), 50);
      }
      function a(t2) {
        var e2 = { assetData: t2 }, i2 = s(t2, this.assetsPath, this.path);
        return dataManager.loadData(i2, (function(t3) {
          e2.img = t3, this._footageLoaded();
        }).bind(this), (function() {
          e2.img = {}, this._footageLoaded();
        }).bind(this)), e2;
      }
      function n() {
        this._imageLoaded = e.bind(this), this._footageLoaded = i.bind(this), this.testImageLoaded = r.bind(this), this.createFootageData = a.bind(this), this.assetsPath = "", this.path = "", this.totalImages = 0, this.totalFootages = 0, this.loadedAssets = 0, this.loadedFootagesCount = 0, this.imagesLoadedCb = null, this.images = [];
      }
      return n.prototype = { loadAssets: function(t2, e2) {
        this.imagesLoadedCb = e2;
        var i2, s2 = t2.length;
        for (i2 = 0; i2 < s2; i2 += 1) t2[i2].layers || (t2[i2].t && "seq" !== t2[i2].t ? 3 === t2[i2].t && (this.totalFootages += 1, this.images.push(this.createFootageData(t2[i2]))) : (this.totalImages += 1, this.images.push(this._createImageData(t2[i2]))));
      }, setAssetsPath: function(t2) {
        this.assetsPath = t2 || "";
      }, setPath: function(t2) {
        this.path = t2 || "";
      }, loadedImages: function() {
        return this.totalImages === this.loadedAssets;
      }, loadedFootages: function() {
        return this.totalFootages === this.loadedFootagesCount;
      }, destroy: function() {
        this.imagesLoadedCb = null, this.images.length = 0;
      }, getAsset: function(t2) {
        for (var e2 = 0, i2 = this.images.length; e2 < i2; ) {
          if (this.images[e2].assetData === t2) return this.images[e2].img;
          e2 += 1;
        }
        return null;
      }, createImgData: function(e2) {
        var i2 = s(e2, this.assetsPath, this.path), r2 = createTag("img");
        r2.crossOrigin = "anonymous", r2.addEventListener("load", this._imageLoaded, false), r2.addEventListener("error", (function() {
          a2.img = t, this._imageLoaded();
        }).bind(this), false), r2.src = i2;
        var a2 = { img: r2, assetData: e2 };
        return a2;
      }, createImageData: function(e2) {
        var i2 = s(e2, this.assetsPath, this.path), r2 = createNS("image");
        isSafari ? this.testImageLoaded(r2) : r2.addEventListener("load", this._imageLoaded, false), r2.addEventListener("error", (function() {
          a2.img = t, this._imageLoaded();
        }).bind(this), false), r2.setAttributeNS("http://www.w3.org/1999/xlink", "href", i2), this._elementHelper.append ? this._elementHelper.append(r2) : this._elementHelper.appendChild(r2);
        var a2 = { img: r2, assetData: e2 };
        return a2;
      }, imageLoaded: e, footageLoaded: i, setCacheType: function(t2, e2) {
        "svg" === t2 ? (this._elementHelper = e2, this._createImageData = this.createImageData.bind(this)) : this._createImageData = this.createImgData.bind(this);
      } }, n;
    })();
    function BaseEvent() {
    }
    BaseEvent.prototype = { triggerEvent: function(t, e) {
      if (this._cbs[t]) for (var i = this._cbs[t], s = 0; s < i.length; s += 1) i[s](e);
    }, addEventListener: function(t, e) {
      return this._cbs[t] || (this._cbs[t] = []), this._cbs[t].push(e), (function() {
        this.removeEventListener(t, e);
      }).bind(this);
    }, removeEventListener: function(t, e) {
      if (e) {
        if (this._cbs[t]) {
          for (var i = 0, s = this._cbs[t].length; i < s; ) this._cbs[t][i] === e && (this._cbs[t].splice(i, 1), i -= 1, s -= 1), i += 1;
          this._cbs[t].length || (this._cbs[t] = null);
        }
      } else this._cbs[t] = null;
    } };
    var markerParser = /* @__PURE__ */ (function() {
      function t(t2) {
        for (var e, i = t2.split("\r\n"), s = {}, r = 0, a = 0; a < i.length; a += 1) 2 === (e = i[a].split(":")).length && (s[e[0]] = e[1].trim(), r += 1);
        if (0 === r) throw Error();
        return s;
      }
      return function(e) {
        for (var i = [], s = 0; s < e.length; s += 1) {
          var r = e[s], a = { time: r.tm, duration: r.dr };
          try {
            a.payload = JSON.parse(e[s].cm);
          } catch (i2) {
            try {
              a.payload = t(e[s].cm);
            } catch (t2) {
              a.payload = { name: e[s].cm };
            }
          }
          i.push(a);
        }
        return i;
      };
    })(), ProjectInterface = /* @__PURE__ */ (function() {
      function t(t2) {
        this.compositions.push(t2);
      }
      return function() {
        function e(t2) {
          for (var e2 = 0, i = this.compositions.length; e2 < i; ) {
            if (this.compositions[e2].data && this.compositions[e2].data.nm === t2) return this.compositions[e2].prepareFrame && this.compositions[e2].data.xt && this.compositions[e2].prepareFrame(this.currentFrame), this.compositions[e2].compInterface;
            e2 += 1;
          }
          return null;
        }
        return e.compositions = [], e.currentFrame = 0, e.registerComposition = t, e;
      };
    })(), renderers = {}, registerRenderer = function(t, e) {
      renderers[t] = e;
    };
    function getRenderer(t) {
      return renderers[t];
    }
    function getRegisteredRenderer() {
      if (renderers.canvas) return "canvas";
      for (var t in renderers) if (renderers[t]) return t;
      return "";
    }
    function _typeof$4(t) {
      return (_typeof$4 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t2) {
        return typeof t2;
      } : function(t2) {
        return t2 && "function" == typeof Symbol && t2.constructor === Symbol && t2 !== Symbol.prototype ? "symbol" : typeof t2;
      })(t);
    }
    var AnimationItem = function() {
      this._cbs = [], this.name = "", this.path = "", this.isLoaded = false, this.currentFrame = 0, this.currentRawFrame = 0, this.firstFrame = 0, this.totalFrames = 0, this.frameRate = 0, this.frameMult = 0, this.playSpeed = 1, this.playDirection = 1, this.playCount = 0, this.animationData = {}, this.assets = [], this.isPaused = true, this.autoplay = false, this.loop = true, this.renderer = null, this.animationID = createElementID(), this.assetsPath = "", this.timeCompleted = 0, this.segmentPos = 0, this.isSubframeEnabled = getSubframeEnabled(), this.segments = [], this._idle = true, this._completedLoop = false, this.projectInterface = ProjectInterface(), this.imagePreloader = new ImagePreloader(), this.audioController = audioControllerFactory(), this.markers = [], this.configAnimation = this.configAnimation.bind(this), this.onSetupError = this.onSetupError.bind(this), this.onSegmentComplete = this.onSegmentComplete.bind(this), this.drawnFrameEvent = new BMEnterFrameEvent("drawnFrame", 0, 0, 0), this.expressionsPlugin = getExpressionsPlugin();
    };
    extendPrototype([BaseEvent], AnimationItem), AnimationItem.prototype.setParams = function(t) {
      (t.wrapper || t.container) && (this.wrapper = t.wrapper || t.container);
      var e = "svg";
      t.animType ? e = t.animType : t.renderer && (e = t.renderer);
      var i = getRenderer(e);
      this.renderer = new i(this, t.rendererSettings), this.imagePreloader.setCacheType(e, this.renderer.globalData.defs), this.renderer.setProjectInterface(this.projectInterface), this.animType = e, "" === t.loop || null === t.loop || void 0 === t.loop || true === t.loop ? this.loop = true : false === t.loop ? this.loop = false : this.loop = parseInt(t.loop, 10), this.autoplay = !("autoplay" in t) || t.autoplay, this.name = t.name ? t.name : "", this.autoloadSegments = !Object.prototype.hasOwnProperty.call(t, "autoloadSegments") || t.autoloadSegments, this.assetsPath = t.assetsPath, this.initialSegment = t.initialSegment, t.audioFactory && this.audioController.setAudioFactory(t.audioFactory), t.animationData ? this.setupAnimation(t.animationData) : t.path && (-1 !== t.path.lastIndexOf("\\") ? this.path = t.path.substr(0, t.path.lastIndexOf("\\") + 1) : this.path = t.path.substr(0, t.path.lastIndexOf("/") + 1), this.fileName = t.path.substr(t.path.lastIndexOf("/") + 1), this.fileName = this.fileName.substr(0, this.fileName.lastIndexOf(".json")), dataManager.loadAnimation(t.path, this.configAnimation, this.onSetupError));
    }, AnimationItem.prototype.onSetupError = function() {
      this.trigger("data_failed");
    }, AnimationItem.prototype.setupAnimation = function(t) {
      dataManager.completeAnimation(t, this.configAnimation);
    }, AnimationItem.prototype.setData = function(t, e) {
      e && "object" !== _typeof$4(e) && (e = JSON.parse(e));
      var i = { wrapper: t, animationData: e }, s = t.attributes;
      i.path = s.getNamedItem("data-animation-path") ? s.getNamedItem("data-animation-path").value : s.getNamedItem("data-bm-path") ? s.getNamedItem("data-bm-path").value : s.getNamedItem("bm-path") ? s.getNamedItem("bm-path").value : "", i.animType = s.getNamedItem("data-anim-type") ? s.getNamedItem("data-anim-type").value : s.getNamedItem("data-bm-type") ? s.getNamedItem("data-bm-type").value : s.getNamedItem("bm-type") ? s.getNamedItem("bm-type").value : s.getNamedItem("data-bm-renderer") ? s.getNamedItem("data-bm-renderer").value : s.getNamedItem("bm-renderer") ? s.getNamedItem("bm-renderer").value : getRegisteredRenderer() || "canvas";
      var r = s.getNamedItem("data-anim-loop") ? s.getNamedItem("data-anim-loop").value : s.getNamedItem("data-bm-loop") ? s.getNamedItem("data-bm-loop").value : s.getNamedItem("bm-loop") ? s.getNamedItem("bm-loop").value : "";
      "false" === r ? i.loop = false : "true" === r ? i.loop = true : "" !== r && (i.loop = parseInt(r, 10)), i.autoplay = "false" !== (s.getNamedItem("data-anim-autoplay") ? s.getNamedItem("data-anim-autoplay").value : s.getNamedItem("data-bm-autoplay") ? s.getNamedItem("data-bm-autoplay").value : !s.getNamedItem("bm-autoplay") || s.getNamedItem("bm-autoplay").value), i.name = s.getNamedItem("data-name") ? s.getNamedItem("data-name").value : s.getNamedItem("data-bm-name") ? s.getNamedItem("data-bm-name").value : s.getNamedItem("bm-name") ? s.getNamedItem("bm-name").value : "", "false" === (s.getNamedItem("data-anim-prerender") ? s.getNamedItem("data-anim-prerender").value : s.getNamedItem("data-bm-prerender") ? s.getNamedItem("data-bm-prerender").value : s.getNamedItem("bm-prerender") ? s.getNamedItem("bm-prerender").value : "") && (i.prerender = false), i.path ? this.setParams(i) : this.trigger("destroy");
    }, AnimationItem.prototype.includeLayers = function(t) {
      t.op > this.animationData.op && (this.animationData.op = t.op, this.totalFrames = Math.floor(t.op - this.animationData.ip));
      var e, i, s = this.animationData.layers, r = s.length, a = t.layers, n = a.length;
      for (i = 0; i < n; i += 1) for (e = 0; e < r; ) {
        if (s[e].id === a[i].id) {
          s[e] = a[i];
          break;
        }
        e += 1;
      }
      if ((t.chars || t.fonts) && (this.renderer.globalData.fontManager.addChars(t.chars), this.renderer.globalData.fontManager.addFonts(t.fonts, this.renderer.globalData.defs)), t.assets) for (e = 0, r = t.assets.length; e < r; e += 1) this.animationData.assets.push(t.assets[e]);
      this.animationData.__complete = false, dataManager.completeAnimation(this.animationData, this.onSegmentComplete);
    }, AnimationItem.prototype.onSegmentComplete = function(t) {
      this.animationData = t;
      var e = getExpressionsPlugin();
      e && e.initExpressions(this), this.loadNextSegment();
    }, AnimationItem.prototype.loadNextSegment = function() {
      var t = this.animationData.segments;
      if (!t || 0 === t.length || !this.autoloadSegments) {
        this.trigger("data_ready"), this.timeCompleted = this.totalFrames;
        return;
      }
      var e = t.shift();
      this.timeCompleted = e.time * this.frameRate;
      var i = this.path + this.fileName + "_" + this.segmentPos + ".json";
      this.segmentPos += 1, dataManager.loadData(i, this.includeLayers.bind(this), (function() {
        this.trigger("data_failed");
      }).bind(this));
    }, AnimationItem.prototype.loadSegments = function() {
      this.animationData.segments || (this.timeCompleted = this.totalFrames), this.loadNextSegment();
    }, AnimationItem.prototype.imagesLoaded = function() {
      this.trigger("loaded_images"), this.checkLoaded();
    }, AnimationItem.prototype.preloadImages = function() {
      this.imagePreloader.setAssetsPath(this.assetsPath), this.imagePreloader.setPath(this.path), this.imagePreloader.loadAssets(this.animationData.assets, this.imagesLoaded.bind(this));
    }, AnimationItem.prototype.configAnimation = function(t) {
      if (this.renderer) try {
        this.animationData = t, this.initialSegment ? (this.totalFrames = Math.floor(this.initialSegment[1] - this.initialSegment[0]), this.firstFrame = Math.round(this.initialSegment[0])) : (this.totalFrames = Math.floor(this.animationData.op - this.animationData.ip), this.firstFrame = Math.round(this.animationData.ip)), this.renderer.configAnimation(t), t.assets || (t.assets = []), this.assets = this.animationData.assets, this.frameRate = this.animationData.fr, this.frameMult = this.animationData.fr / 1e3, this.renderer.searchExtraCompositions(t.assets), this.markers = markerParser(t.markers || []), this.trigger("config_ready"), this.preloadImages(), this.loadSegments(), this.updaFrameModifier(), this.waitForFontsLoaded(), this.isPaused && this.audioController.pause();
      } catch (t2) {
        this.triggerConfigError(t2);
      }
    }, AnimationItem.prototype.waitForFontsLoaded = function() {
      this.renderer && (this.renderer.globalData.fontManager.isLoaded ? this.checkLoaded() : setTimeout(this.waitForFontsLoaded.bind(this), 20));
    }, AnimationItem.prototype.checkLoaded = function() {
      if (!this.isLoaded && this.renderer.globalData.fontManager.isLoaded && (this.imagePreloader.loadedImages() || "canvas" !== this.renderer.rendererType) && this.imagePreloader.loadedFootages()) {
        this.isLoaded = true;
        var t = getExpressionsPlugin();
        t && t.initExpressions(this), this.renderer.initItems(), setTimeout((function() {
          this.trigger("DOMLoaded");
        }).bind(this), 0), this.gotoFrame(), this.autoplay && this.play();
      }
    }, AnimationItem.prototype.resize = function(t, e) {
      var i = "number" == typeof t ? t : void 0, s = "number" == typeof e ? e : void 0;
      this.renderer.updateContainerSize(i, s);
    }, AnimationItem.prototype.setSubframe = function(t) {
      this.isSubframeEnabled = !!t;
    }, AnimationItem.prototype.gotoFrame = function() {
      this.currentFrame = this.isSubframeEnabled ? this.currentRawFrame : ~~this.currentRawFrame, this.timeCompleted !== this.totalFrames && this.currentFrame > this.timeCompleted && (this.currentFrame = this.timeCompleted), this.trigger("enterFrame"), this.renderFrame(), this.trigger("drawnFrame");
    }, AnimationItem.prototype.renderFrame = function() {
      if (false !== this.isLoaded && this.renderer) try {
        this.expressionsPlugin && this.expressionsPlugin.resetFrame(), this.renderer.renderFrame(this.currentFrame + this.firstFrame);
      } catch (t) {
        this.triggerRenderFrameError(t);
      }
    }, AnimationItem.prototype.play = function(t) {
      (!t || this.name === t) && true === this.isPaused && (this.isPaused = false, this.trigger("_play"), this.audioController.resume(), this._idle && (this._idle = false, this.trigger("_active")));
    }, AnimationItem.prototype.pause = function(t) {
      t && this.name !== t || false === this.isPaused && (this.isPaused = true, this.trigger("_pause"), this._idle = true, this.trigger("_idle"), this.audioController.pause());
    }, AnimationItem.prototype.togglePause = function(t) {
      t && this.name !== t || (true === this.isPaused ? this.play() : this.pause());
    }, AnimationItem.prototype.stop = function(t) {
      t && this.name !== t || (this.pause(), this.playCount = 0, this._completedLoop = false, this.setCurrentRawFrameValue(0));
    }, AnimationItem.prototype.getMarkerData = function(t) {
      for (var e, i = 0; i < this.markers.length; i += 1) if ((e = this.markers[i]).payload && e.payload.name === t) return e;
      return null;
    }, AnimationItem.prototype.goToAndStop = function(t, e, i) {
      if (!i || this.name === i) {
        var s = Number(t);
        if (isNaN(s)) {
          var r = this.getMarkerData(t);
          r && this.goToAndStop(r.time, true);
        } else e ? this.setCurrentRawFrameValue(t) : this.setCurrentRawFrameValue(t * this.frameModifier);
        this.pause();
      }
    }, AnimationItem.prototype.goToAndPlay = function(t, e, i) {
      if (!i || this.name === i) {
        var s = Number(t);
        if (isNaN(s)) {
          var r = this.getMarkerData(t);
          r && (r.duration ? this.playSegments([r.time, r.time + r.duration], true) : this.goToAndStop(r.time, true));
        } else this.goToAndStop(s, e, i);
        this.play();
      }
    }, AnimationItem.prototype.advanceTime = function(t) {
      if (true !== this.isPaused && false !== this.isLoaded) {
        var e = this.currentRawFrame + t * this.frameModifier, i = false;
        e >= this.totalFrames - 1 && this.frameModifier > 0 ? this.loop && this.playCount !== this.loop ? e >= this.totalFrames ? (this.playCount += 1, this.checkSegments(e % this.totalFrames) || (this.setCurrentRawFrameValue(e % this.totalFrames), this._completedLoop = true, this.trigger("loopComplete"))) : this.setCurrentRawFrameValue(e) : this.checkSegments(e > this.totalFrames ? e % this.totalFrames : 0) || (i = true, e = this.totalFrames - 1) : e < 0 ? this.checkSegments(e % this.totalFrames) || (this.loop && !(this.playCount-- <= 0 && true !== this.loop) ? (this.setCurrentRawFrameValue(this.totalFrames + e % this.totalFrames), this._completedLoop ? this.trigger("loopComplete") : this._completedLoop = true) : (i = true, e = 0)) : this.setCurrentRawFrameValue(e), i && (this.setCurrentRawFrameValue(e), this.pause(), this.trigger("complete"));
      }
    }, AnimationItem.prototype.adjustSegment = function(t, e) {
      this.playCount = 0, t[1] < t[0] ? (this.frameModifier > 0 && (this.playSpeed < 0 ? this.setSpeed(-this.playSpeed) : this.setDirection(-1)), this.totalFrames = t[0] - t[1], this.timeCompleted = this.totalFrames, this.firstFrame = t[1], this.setCurrentRawFrameValue(this.totalFrames - 1e-3 - e)) : t[1] > t[0] && (this.frameModifier < 0 && (this.playSpeed < 0 ? this.setSpeed(-this.playSpeed) : this.setDirection(1)), this.totalFrames = t[1] - t[0], this.timeCompleted = this.totalFrames, this.firstFrame = t[0], this.setCurrentRawFrameValue(1e-3 + e)), this.trigger("segmentStart");
    }, AnimationItem.prototype.setSegment = function(t, e) {
      var i = -1;
      this.isPaused && (this.currentRawFrame + this.firstFrame < t ? i = t : this.currentRawFrame + this.firstFrame > e && (i = e - t)), this.firstFrame = t, this.totalFrames = e - t, this.timeCompleted = this.totalFrames, -1 !== i && this.goToAndStop(i, true);
    }, AnimationItem.prototype.playSegments = function(t, e) {
      if (e && (this.segments.length = 0), "object" === _typeof$4(t[0])) {
        var i, s = t.length;
        for (i = 0; i < s; i += 1) this.segments.push(t[i]);
      } else this.segments.push(t);
      this.segments.length && e && this.adjustSegment(this.segments.shift(), 0), this.isPaused && this.play();
    }, AnimationItem.prototype.resetSegments = function(t) {
      this.segments.length = 0, this.segments.push([this.animationData.ip, this.animationData.op]), t && this.checkSegments(0);
    }, AnimationItem.prototype.checkSegments = function(t) {
      return !!this.segments.length && (this.adjustSegment(this.segments.shift(), t), true);
    }, AnimationItem.prototype.destroy = function(t) {
      (!t || this.name === t) && this.renderer && (this.renderer.destroy(), this.imagePreloader.destroy(), this.trigger("destroy"), this._cbs = null, this.onEnterFrame = null, this.onLoopComplete = null, this.onComplete = null, this.onSegmentStart = null, this.onDestroy = null, this.renderer = null, this.expressionsPlugin = null, this.imagePreloader = null, this.projectInterface = null);
    }, AnimationItem.prototype.setCurrentRawFrameValue = function(t) {
      this.currentRawFrame = t, this.gotoFrame();
    }, AnimationItem.prototype.setSpeed = function(t) {
      this.playSpeed = t, this.updaFrameModifier();
    }, AnimationItem.prototype.setDirection = function(t) {
      this.playDirection = t < 0 ? -1 : 1, this.updaFrameModifier();
    }, AnimationItem.prototype.setLoop = function(t) {
      this.loop = t;
    }, AnimationItem.prototype.setVolume = function(t, e) {
      e && this.name !== e || this.audioController.setVolume(t);
    }, AnimationItem.prototype.getVolume = function() {
      return this.audioController.getVolume();
    }, AnimationItem.prototype.mute = function(t) {
      t && this.name !== t || this.audioController.mute();
    }, AnimationItem.prototype.unmute = function(t) {
      t && this.name !== t || this.audioController.unmute();
    }, AnimationItem.prototype.updaFrameModifier = function() {
      this.frameModifier = this.frameMult * this.playSpeed * this.playDirection, this.audioController.setRate(this.playSpeed * this.playDirection);
    }, AnimationItem.prototype.getPath = function() {
      return this.path;
    }, AnimationItem.prototype.getAssetsPath = function(t) {
      var e = "";
      if (t.e) e = t.p;
      else if (this.assetsPath) {
        var i = t.p;
        -1 !== i.indexOf("images/") && (i = i.split("/")[1]), e = this.assetsPath + i;
      } else e = this.path + (t.u ? t.u : "") + t.p;
      return e;
    }, AnimationItem.prototype.getAssetData = function(t) {
      for (var e = 0, i = this.assets.length; e < i; ) {
        if (t === this.assets[e].id) return this.assets[e];
        e += 1;
      }
      return null;
    }, AnimationItem.prototype.hide = function() {
      this.renderer.hide();
    }, AnimationItem.prototype.show = function() {
      this.renderer.show();
    }, AnimationItem.prototype.getDuration = function(t) {
      return t ? this.totalFrames : this.totalFrames / this.frameRate;
    }, AnimationItem.prototype.updateDocumentData = function(t, e, i) {
      try {
        this.renderer.getElementByPath(t).updateDocumentData(e, i);
      } catch (t2) {
      }
    }, AnimationItem.prototype.trigger = function(t) {
      if (this._cbs && this._cbs[t]) switch (t) {
        case "enterFrame":
          this.triggerEvent(t, new BMEnterFrameEvent(t, this.currentFrame, this.totalFrames, this.frameModifier));
          break;
        case "drawnFrame":
          this.drawnFrameEvent.currentTime = this.currentFrame, this.drawnFrameEvent.totalTime = this.totalFrames, this.drawnFrameEvent.direction = this.frameModifier, this.triggerEvent(t, this.drawnFrameEvent);
          break;
        case "loopComplete":
          this.triggerEvent(t, new BMCompleteLoopEvent(t, this.loop, this.playCount, this.frameMult));
          break;
        case "complete":
          this.triggerEvent(t, new BMCompleteEvent(t, this.frameMult));
          break;
        case "segmentStart":
          this.triggerEvent(t, new BMSegmentStartEvent(t, this.firstFrame, this.totalFrames));
          break;
        case "destroy":
          this.triggerEvent(t, new BMDestroyEvent(t, this));
          break;
        default:
          this.triggerEvent(t);
      }
      "enterFrame" === t && this.onEnterFrame && this.onEnterFrame.call(this, new BMEnterFrameEvent(t, this.currentFrame, this.totalFrames, this.frameMult)), "loopComplete" === t && this.onLoopComplete && this.onLoopComplete.call(this, new BMCompleteLoopEvent(t, this.loop, this.playCount, this.frameMult)), "complete" === t && this.onComplete && this.onComplete.call(this, new BMCompleteEvent(t, this.frameMult)), "segmentStart" === t && this.onSegmentStart && this.onSegmentStart.call(this, new BMSegmentStartEvent(t, this.firstFrame, this.totalFrames)), "destroy" === t && this.onDestroy && this.onDestroy.call(this, new BMDestroyEvent(t, this));
    }, AnimationItem.prototype.triggerRenderFrameError = function(t) {
      var e = new BMRenderFrameErrorEvent(t, this.currentFrame);
      this.triggerEvent("error", e), this.onError && this.onError.call(this, e);
    }, AnimationItem.prototype.triggerConfigError = function(t) {
      var e = new BMConfigErrorEvent(t, this.currentFrame);
      this.triggerEvent("error", e), this.onError && this.onError.call(this, e);
    };
    var animationManager = (function() {
      var t = {}, e = [], i = 0, s = 0, r = 0, a = true, n = false;
      function o(t2) {
        for (var i2 = 0, r2 = t2.target; i2 < s; ) e[i2].animation === r2 && (e.splice(i2, 1), i2 -= 1, s -= 1, r2.isPaused || f()), i2 += 1;
      }
      function h(t2, i2) {
        if (!t2) return null;
        for (var r2 = 0; r2 < s; ) {
          if (e[r2].elem === t2 && null !== e[r2].elem) return e[r2].animation;
          r2 += 1;
        }
        var a2 = new AnimationItem();
        return c(a2, t2), a2.setData(t2, i2), a2;
      }
      function l() {
        var t2, i2 = e.length, s2 = [];
        for (t2 = 0; t2 < i2; t2 += 1) s2.push(e[t2].animation);
        return s2;
      }
      function p() {
        r += 1, w();
      }
      function f() {
        r -= 1;
      }
      function c(t2, i2) {
        t2.addEventListener("destroy", o), t2.addEventListener("_active", p), t2.addEventListener("_idle", f), e.push({ elem: i2, animation: t2 }), s += 1;
      }
      function m(t2) {
        var e2 = new AnimationItem();
        return c(e2, null), e2.setParams(t2), e2;
      }
      function u(t2, i2) {
        var r2;
        for (r2 = 0; r2 < s; r2 += 1) e[r2].animation.setSpeed(t2, i2);
      }
      function d(t2, i2) {
        var r2;
        for (r2 = 0; r2 < s; r2 += 1) e[r2].animation.setDirection(t2, i2);
      }
      function g(t2) {
        var i2;
        for (i2 = 0; i2 < s; i2 += 1) e[i2].animation.play(t2);
      }
      function y(t2) {
        var o2, h2 = t2 - i;
        for (o2 = 0; o2 < s; o2 += 1) e[o2].animation.advanceTime(h2);
        i = t2, r && !n ? window.requestAnimationFrame(y) : a = true;
      }
      function v(t2) {
        i = t2, window.requestAnimationFrame(y);
      }
      function b(t2) {
        var i2;
        for (i2 = 0; i2 < s; i2 += 1) e[i2].animation.pause(t2);
      }
      function x(t2, i2, r2) {
        var a2;
        for (a2 = 0; a2 < s; a2 += 1) e[a2].animation.goToAndStop(t2, i2, r2);
      }
      function _(t2) {
        var i2;
        for (i2 = 0; i2 < s; i2 += 1) e[i2].animation.stop(t2);
      }
      function k(t2) {
        var i2;
        for (i2 = 0; i2 < s; i2 += 1) e[i2].animation.togglePause(t2);
      }
      function C(t2) {
        var i2;
        for (i2 = s - 1; i2 >= 0; i2 -= 1) e[i2].animation.destroy(t2);
      }
      function P(t2, e2, i2) {
        var s2, r2 = [].concat([].slice.call(document.getElementsByClassName("lottie")), [].slice.call(document.getElementsByClassName("bodymovin"))), a2 = r2.length;
        for (s2 = 0; s2 < a2; s2 += 1) i2 && r2[s2].setAttribute("data-bm-type", i2), h(r2[s2], t2);
        if (e2 && 0 === a2) {
          i2 || (i2 = "svg");
          var n2 = document.getElementsByTagName("body")[0];
          n2.innerText = "";
          var o2 = createTag("div");
          o2.style.width = "100%", o2.style.height = "100%", o2.setAttribute("data-bm-type", i2), n2.appendChild(o2), h(o2, t2);
        }
      }
      function A() {
        var t2;
        for (t2 = 0; t2 < s; t2 += 1) e[t2].animation.resize();
      }
      function w() {
        !n && r && a && (window.requestAnimationFrame(v), a = false);
      }
      function S() {
        n = true;
      }
      function D() {
        n = false, w();
      }
      function T(t2, i2) {
        var r2;
        for (r2 = 0; r2 < s; r2 += 1) e[r2].animation.setVolume(t2, i2);
      }
      function M(t2) {
        var i2;
        for (i2 = 0; i2 < s; i2 += 1) e[i2].animation.mute(t2);
      }
      function E(t2) {
        var i2;
        for (i2 = 0; i2 < s; i2 += 1) e[i2].animation.unmute(t2);
      }
      return t.registerAnimation = h, t.loadAnimation = m, t.setSpeed = u, t.setDirection = d, t.play = g, t.pause = b, t.stop = _, t.togglePause = k, t.searchAnimations = P, t.resize = A, t.goToAndStop = x, t.destroy = C, t.freeze = S, t.unfreeze = D, t.setVolume = T, t.mute = M, t.unmute = E, t.getRegisteredAnimations = l, t;
    })(), BezierFactory = (function() {
      var t = {};
      t.getBezierEasing = i;
      var e = {};
      function i(t2, i2, s2, r2, a2) {
        var n2 = a2 || ("bez_" + t2 + "_" + i2 + "_" + s2 + "_" + r2).replace(/\./g, "p");
        if (e[n2]) return e[n2];
        var o2 = new y([t2, i2, s2, r2]);
        return e[n2] = o2, o2;
      }
      var s = 4, r = 1e-3, a = 1e-7, n = 10, o = 11, h = 0.1, l = "function" == typeof Float32Array;
      function p(t2, e2) {
        return 1 - 3 * e2 + 3 * t2;
      }
      function f(t2, e2) {
        return 3 * e2 - 6 * t2;
      }
      function c(t2) {
        return 3 * t2;
      }
      function m(t2, e2, i2) {
        return ((p(e2, i2) * t2 + f(e2, i2)) * t2 + c(e2)) * t2;
      }
      function u(t2, e2, i2) {
        return 3 * p(e2, i2) * t2 * t2 + 2 * f(e2, i2) * t2 + c(e2);
      }
      function d(t2, e2, i2, s2, r2) {
        var o2, h2, l2 = 0;
        do
          (o2 = m(h2 = e2 + (i2 - e2) / 2, s2, r2) - t2) > 0 ? i2 = h2 : e2 = h2;
        while (Math.abs(o2) > a && ++l2 < n);
        return h2;
      }
      function g(t2, e2, i2, r2) {
        for (var a2 = 0; a2 < s; ++a2) {
          var n2 = u(e2, i2, r2);
          if (0 === n2) break;
          var o2 = m(e2, i2, r2) - t2;
          e2 -= o2 / n2;
        }
        return e2;
      }
      function y(t2) {
        this._p = t2, this._mSampleValues = l ? new Float32Array(o) : Array(o), this._precomputed = false, this.get = this.get.bind(this);
      }
      return y.prototype = { get: function(t2) {
        var e2 = this._p[0], i2 = this._p[1], s2 = this._p[2], r2 = this._p[3];
        return (this._precomputed || this._precompute(), e2 === i2 && s2 === r2) ? t2 : 0 === t2 ? 0 : 1 === t2 ? 1 : m(this._getTForX(t2), i2, r2);
      }, _precompute: function() {
        var t2 = this._p[0], e2 = this._p[1], i2 = this._p[2], s2 = this._p[3];
        this._precomputed = true, (t2 !== e2 || i2 !== s2) && this._calcSampleValues();
      }, _calcSampleValues: function() {
        for (var t2 = this._p[0], e2 = this._p[2], i2 = 0; i2 < o; ++i2) this._mSampleValues[i2] = m(i2 * h, t2, e2);
      }, _getTForX: function(t2) {
        for (var e2 = this._p[0], i2 = this._p[2], s2 = this._mSampleValues, a2 = 0, n2 = 1, l2 = o - 1; n2 !== l2 && s2[n2] <= t2; ++n2) a2 += h;
        var p2 = a2 + (t2 - s2[--n2]) / (s2[n2 + 1] - s2[n2]) * h, f2 = u(p2, e2, i2);
        return f2 >= r ? g(t2, p2, e2, i2) : 0 === f2 ? p2 : d(t2, a2, a2 + h, e2, i2);
      } }, t;
    })(), pooling = /* @__PURE__ */ (function() {
      return { double: function(t) {
        return t.concat(createSizedArray(t.length));
      } };
    })(), poolFactory = /* @__PURE__ */ (function() {
      return function(t, e, i) {
        var s = 0, r = t, a = createSizedArray(r);
        return { newElement: function() {
          var t2;
          return s ? (s -= 1, t2 = a[s]) : t2 = e(), t2;
        }, release: function(t2) {
          s === r && (a = pooling.double(a), r *= 2), i && i(t2), a[s] = t2, s += 1;
        } };
      };
    })(), bezierLengthPool = (function() {
      return poolFactory(8, function() {
        return { addedLength: 0, percents: createTypedArray("float32", getDefaultCurveSegments()), lengths: createTypedArray("float32", getDefaultCurveSegments()) };
      });
    })(), segmentsLengthPool = (function() {
      return poolFactory(8, function() {
        return { lengths: [], totalLength: 0 };
      }, function(t) {
        var e, i = t.lengths.length;
        for (e = 0; e < i; e += 1) bezierLengthPool.release(t.lengths[e]);
        t.lengths.length = 0;
      });
    })();
    function bezFunction() {
      var t = Math;
      function e(t2, e2, i2, s2, r2, a2) {
        var n2 = t2 * s2 + e2 * r2 + i2 * a2 - r2 * s2 - a2 * t2 - i2 * e2;
        return n2 > -1e-3 && n2 < 1e-3;
      }
      function i(i2, s2, r2, a2, n2, o2, h2, l2, p2) {
        if (0 === r2 && 0 === o2 && 0 === p2) return e(i2, s2, a2, n2, h2, l2);
        var f, c = t.sqrt(t.pow(a2 - i2, 2) + t.pow(n2 - s2, 2) + t.pow(o2 - r2, 2)), m = t.sqrt(t.pow(h2 - i2, 2) + t.pow(l2 - s2, 2) + t.pow(p2 - r2, 2)), u = t.sqrt(t.pow(h2 - a2, 2) + t.pow(l2 - n2, 2) + t.pow(p2 - o2, 2));
        return (f = c > m ? c > u ? c - m - u : u - m - c : u > m ? u - m - c : m - c - u) > -1e-4 && f < 1e-4;
      }
      var s = /* @__PURE__ */ (function() {
        return function(t2, e2, i2, s2) {
          var r2, a2, n2, o2, h2, l2, p2 = getDefaultCurveSegments(), f = 0, c = [], m = [], u = bezierLengthPool.newElement();
          for (r2 = 0, n2 = i2.length; r2 < p2; r2 += 1) {
            for (a2 = 0, h2 = r2 / (p2 - 1), l2 = 0; a2 < n2; a2 += 1) o2 = bmPow(1 - h2, 3) * t2[a2] + 3 * bmPow(1 - h2, 2) * h2 * i2[a2] + 3 * (1 - h2) * bmPow(h2, 2) * s2[a2] + bmPow(h2, 3) * e2[a2], c[a2] = o2, null !== m[a2] && (l2 += bmPow(c[a2] - m[a2], 2)), m[a2] = c[a2];
            l2 && (f += l2 = bmSqrt(l2)), u.percents[r2] = h2, u.lengths[r2] = f;
          }
          return u.addedLength = f, u;
        };
      })();
      function r(t2) {
        var e2, i2 = segmentsLengthPool.newElement(), r2 = t2.c, a2 = t2.v, n2 = t2.o, o2 = t2.i, h2 = t2._length, l2 = i2.lengths, p2 = 0;
        for (e2 = 0; e2 < h2 - 1; e2 += 1) l2[e2] = s(a2[e2], a2[e2 + 1], n2[e2], o2[e2 + 1]), p2 += l2[e2].addedLength;
        return r2 && h2 && (l2[e2] = s(a2[e2], a2[0], n2[e2], o2[0]), p2 += l2[e2].addedLength), i2.totalLength = p2, i2;
      }
      function a(t2) {
        this.segmentLength = 0, this.points = Array(t2);
      }
      function n(t2, e2) {
        this.partialLength = t2, this.point = e2;
      }
      var o = /* @__PURE__ */ (function() {
        var t2 = {};
        return function(i2, s2, r2, o2) {
          var h2 = (i2[0] + "_" + i2[1] + "_" + s2[0] + "_" + s2[1] + "_" + r2[0] + "_" + r2[1] + "_" + o2[0] + "_" + o2[1]).replace(/\./g, "p");
          if (!t2[h2]) {
            var l2, p2, f, c, m, u, d, g = getDefaultCurveSegments(), y = 0, v = null;
            2 === i2.length && (i2[0] !== s2[0] || i2[1] !== s2[1]) && e(i2[0], i2[1], s2[0], s2[1], i2[0] + r2[0], i2[1] + r2[1]) && e(i2[0], i2[1], s2[0], s2[1], s2[0] + o2[0], s2[1] + o2[1]) && (g = 2);
            var b = new a(g);
            for (l2 = 0, f = r2.length; l2 < g; l2 += 1) {
              for (p2 = 0, d = createSizedArray(f), m = l2 / (g - 1), u = 0; p2 < f; p2 += 1) c = bmPow(1 - m, 3) * i2[p2] + 3 * bmPow(1 - m, 2) * m * (i2[p2] + r2[p2]) + 3 * (1 - m) * bmPow(m, 2) * (s2[p2] + o2[p2]) + bmPow(m, 3) * s2[p2], d[p2] = c, null !== v && (u += bmPow(d[p2] - v[p2], 2));
              y += u = bmSqrt(u), b.points[l2] = new n(u, d), v = d;
            }
            b.segmentLength = y, t2[h2] = b;
          }
          return t2[h2];
        };
      })();
      function h(t2, e2) {
        var i2 = e2.percents, s2 = e2.lengths, r2 = i2.length, a2 = bmFloor((r2 - 1) * t2), n2 = t2 * e2.addedLength, o2 = 0;
        if (a2 === r2 - 1 || 0 === a2 || n2 === s2[a2]) return i2[a2];
        for (var h2 = s2[a2] > n2 ? -1 : 1, l2 = true; l2; ) if (s2[a2] <= n2 && s2[a2 + 1] > n2 ? (o2 = (n2 - s2[a2]) / (s2[a2 + 1] - s2[a2]), l2 = false) : a2 += h2, a2 < 0 || a2 >= r2 - 1) {
          if (a2 === r2 - 1) return i2[a2];
          l2 = false;
        }
        return i2[a2] + (i2[a2 + 1] - i2[a2]) * o2;
      }
      function l(e2, i2, s2, r2, a2, n2) {
        var o2 = h(a2, n2), l2 = 1 - o2;
        return [t.round((l2 * l2 * l2 * e2[0] + (o2 * l2 * l2 + l2 * o2 * l2 + l2 * l2 * o2) * s2[0] + (o2 * o2 * l2 + l2 * o2 * o2 + o2 * l2 * o2) * r2[0] + o2 * o2 * o2 * i2[0]) * 1e3) / 1e3, t.round((l2 * l2 * l2 * e2[1] + (o2 * l2 * l2 + l2 * o2 * l2 + l2 * l2 * o2) * s2[1] + (o2 * o2 * l2 + l2 * o2 * o2 + o2 * l2 * o2) * r2[1] + o2 * o2 * o2 * i2[1]) * 1e3) / 1e3];
      }
      var p = createTypedArray("float32", 8);
      return { getSegmentsLength: r, getNewSegment: function(e2, i2, s2, r2, a2, n2, o2) {
        a2 < 0 ? a2 = 0 : a2 > 1 && (a2 = 1);
        var l2, f = h(a2, o2), c = h(n2 = n2 > 1 ? 1 : n2, o2), m = e2.length, u = 1 - f, d = 1 - c, g = u * u * u, y = f * u * u * 3, v = f * f * u * 3, b = f * f * f, x = u * u * d, _ = f * u * d + u * f * d + u * u * c, k = f * f * d + u * f * c + f * u * c, C = f * f * c, P = u * d * d, A = f * d * d + u * c * d + u * d * c, w = f * c * d + u * c * c + f * d * c, S = f * c * c, D = d * d * d, T = c * d * d + d * c * d + d * d * c, M = c * c * d + d * c * c + c * d * c, E = c * c * c;
        for (l2 = 0; l2 < m; l2 += 1) p[4 * l2] = t.round((g * e2[l2] + y * s2[l2] + v * r2[l2] + b * i2[l2]) * 1e3) / 1e3, p[4 * l2 + 1] = t.round((x * e2[l2] + _ * s2[l2] + k * r2[l2] + C * i2[l2]) * 1e3) / 1e3, p[4 * l2 + 2] = t.round((P * e2[l2] + A * s2[l2] + w * r2[l2] + S * i2[l2]) * 1e3) / 1e3, p[4 * l2 + 3] = t.round((D * e2[l2] + T * s2[l2] + M * r2[l2] + E * i2[l2]) * 1e3) / 1e3;
        return p;
      }, getPointInSegment: l, buildBezierData: o, pointOnLine2D: e, pointOnLine3D: i };
    }
    var bez = bezFunction(), initFrame = initialDefaultFrame, mathAbs = Math.abs;
    function interpolateValue(t, e) {
      var i, s, r, a, n, o = this.offsetTime;
      "multidimensional" === this.propType && (g = createTypedArray("float32", this.pv.length));
      for (var h = e.lastIndex, l = h, p = this.keyframes.length - 1, f = true; f; ) {
        if (y = this.keyframes[l], v = this.keyframes[l + 1], l === p - 1 && t >= v.t - o) {
          y.h && (y = v), h = 0;
          break;
        }
        if (v.t - o > t) {
          h = l;
          break;
        }
        l < p - 1 ? l += 1 : (h = 0, f = false);
      }
      b = this.keyframesMetadata[l] || {};
      var c = v.t - o, m = y.t - o;
      if (y.to) {
        b.bezierData || (b.bezierData = bez.buildBezierData(y.s, v.s || y.e, y.to, y.ti));
        var u = b.bezierData;
        if (t >= c || t < m) {
          var d = t >= c ? u.points.length - 1 : 0;
          for (x = 0, _ = u.points[d].point.length; x < _; x += 1) g[x] = u.points[d].point[x];
        } else {
          b.__fnct ? P = b.__fnct : b.__fnct = P = BezierFactory.getBezierEasing(y.o.x, y.o.y, y.i.x, y.i.y, y.n).get;
          var g, y, v, b, x, _, k, C, P, A, w, S = P((t - m) / (c - m)), D = u.segmentLength * S, T = e.lastFrame < t && e._lastKeyframeIndex === l ? e._lastAddedLength : 0;
          for (C = e.lastFrame < t && e._lastKeyframeIndex === l ? e._lastPoint : 0, f = true, k = u.points.length; f; ) {
            if (T += u.points[C].partialLength, 0 === D || 0 === S || C === u.points.length - 1) {
              for (x = 0, _ = u.points[C].point.length; x < _; x += 1) g[x] = u.points[C].point[x];
              break;
            }
            if (D >= T && D < T + u.points[C + 1].partialLength) {
              for (x = 0, w = (D - T) / u.points[C + 1].partialLength, _ = u.points[C].point.length; x < _; x += 1) g[x] = u.points[C].point[x] + (u.points[C + 1].point[x] - u.points[C].point[x]) * w;
              break;
            }
            C < k - 1 ? C += 1 : f = false;
          }
          e._lastPoint = C, e._lastAddedLength = T - u.points[C].partialLength, e._lastKeyframeIndex = l;
        }
      } else if (p = y.s.length, A = v.s || y.e, this.sh && 1 !== y.h) t >= c ? (g[0] = A[0], g[1] = A[1], g[2] = A[2]) : t <= m ? (g[0] = y.s[0], g[1] = y.s[1], g[2] = y.s[2]) : quaternionToEuler(g, slerp(createQuaternion(y.s), createQuaternion(A), (t - m) / (c - m)));
      else for (l = 0; l < p; l += 1) 1 !== y.h && (t >= c ? S = 1 : t < m ? S = 0 : (y.o.x.constructor === Array ? (b.__fnct || (b.__fnct = []), b.__fnct[l] ? P = b.__fnct[l] : (i = void 0 === y.o.x[l] ? y.o.x[0] : y.o.x[l], s = void 0 === y.o.y[l] ? y.o.y[0] : y.o.y[l], r = void 0 === y.i.x[l] ? y.i.x[0] : y.i.x[l], a = void 0 === y.i.y[l] ? y.i.y[0] : y.i.y[l], P = BezierFactory.getBezierEasing(i, s, r, a).get, b.__fnct[l] = P)) : b.__fnct ? P = b.__fnct : (i = y.o.x, s = y.o.y, r = y.i.x, a = y.i.y, P = BezierFactory.getBezierEasing(i, s, r, a).get, y.keyframeMetadata = P), S = P((t - m) / (c - m)))), A = v.s || y.e, n = 1 === y.h ? y.s[l] : y.s[l] + (A[l] - y.s[l]) * S, "multidimensional" === this.propType ? g[l] = n : g = n;
      return e.lastIndex = h, g;
    }
    function slerp(t, e, i) {
      var s, r, a, n, o, h = [], l = t[0], p = t[1], f = t[2], c = t[3], m = e[0], u = e[1], d = e[2], g = e[3];
      return (r = l * m + p * u + f * d + c * g) < 0 && (r = -r, m = -m, u = -u, d = -d, g = -g), 1 - r > 1e-6 ? (a = Math.sin(s = Math.acos(r)), n = Math.sin((1 - i) * s) / a, o = Math.sin(i * s) / a) : (n = 1 - i, o = i), h[0] = n * l + o * m, h[1] = n * p + o * u, h[2] = n * f + o * d, h[3] = n * c + o * g, h;
    }
    function quaternionToEuler(t, e) {
      var i = e[0], s = e[1], r = e[2], a = e[3], n = Math.atan2(2 * s * a - 2 * i * r, 1 - 2 * s * s - 2 * r * r), o = Math.asin(2 * i * s + 2 * r * a), h = Math.atan2(2 * i * a - 2 * s * r, 1 - 2 * i * i - 2 * r * r);
      t[0] = n / degToRads, t[1] = o / degToRads, t[2] = h / degToRads;
    }
    function createQuaternion(t) {
      var e = t[0] * degToRads, i = t[1] * degToRads, s = t[2] * degToRads, r = Math.cos(e / 2), a = Math.cos(i / 2), n = Math.cos(s / 2), o = Math.sin(e / 2), h = Math.sin(i / 2), l = Math.sin(s / 2), p = r * a * n - o * h * l;
      return [o * h * n + r * a * l, o * a * n + r * h * l, r * h * n - o * a * l, p];
    }
    function getValueAtCurrentTime() {
      var t = this.comp.renderedFrame - this.offsetTime, e = this.keyframes[0].t - this.offsetTime, i = this.keyframes[this.keyframes.length - 1].t - this.offsetTime;
      if (!(t === this._caching.lastFrame || this._caching.lastFrame !== initFrame && (this._caching.lastFrame >= i && t >= i || this._caching.lastFrame < e && t < e))) {
        this._caching.lastFrame >= t && (this._caching._lastKeyframeIndex = -1, this._caching.lastIndex = 0);
        var s = this.interpolateValue(t, this._caching);
        this.pv = s;
      }
      return this._caching.lastFrame = t, this.pv;
    }
    function setVValue(t) {
      var e;
      if ("unidimensional" === this.propType) e = t * this.mult, mathAbs(this.v - e) > 1e-5 && (this.v = e, this._mdf = true);
      else for (var i = 0, s = this.v.length; i < s; ) e = t[i] * this.mult, mathAbs(this.v[i] - e) > 1e-5 && (this.v[i] = e, this._mdf = true), i += 1;
    }
    function processEffectsSequence() {
      if (this.elem.globalData.frameId !== this.frameId && this.effectsSequence.length) {
        if (this.lock) return void this.setVValue(this.pv);
        this.lock = true, this._mdf = this._isFirstFrame;
        var t, e = this.effectsSequence.length, i = this.kf ? this.pv : this.data.k;
        for (t = 0; t < e; t += 1) i = this.effectsSequence[t](i);
        this.setVValue(i), this._isFirstFrame = false, this.lock = false, this.frameId = this.elem.globalData.frameId;
      }
    }
    function addEffect(t) {
      this.effectsSequence.push(t), this.container.addDynamicProperty(this);
    }
    function ValueProperty(t, e, i, s) {
      this.propType = "unidimensional", this.mult = i || 1, this.data = e, this.v = i ? e.k * i : e.k, this.pv = e.k, this._mdf = false, this.elem = t, this.container = s, this.comp = t.comp, this.k = false, this.kf = false, this.vel = 0, this.effectsSequence = [], this._isFirstFrame = true, this.getValue = processEffectsSequence, this.setVValue = setVValue, this.addEffect = addEffect;
    }
    function MultiDimensionalProperty(t, e, i, s) {
      this.propType = "multidimensional", this.mult = i || 1, this.data = e, this._mdf = false, this.elem = t, this.container = s, this.comp = t.comp, this.k = false, this.kf = false, this.frameId = -1;
      var r, a = e.k.length;
      for (r = 0, this.v = createTypedArray("float32", a), this.pv = createTypedArray("float32", a), this.vel = createTypedArray("float32", a); r < a; r += 1) this.v[r] = e.k[r] * this.mult, this.pv[r] = e.k[r];
      this._isFirstFrame = true, this.effectsSequence = [], this.getValue = processEffectsSequence, this.setVValue = setVValue, this.addEffect = addEffect;
    }
    function KeyframedValueProperty(t, e, i, s) {
      this.propType = "unidimensional", this.keyframes = e.k, this.keyframesMetadata = [], this.offsetTime = t.data.st, this.frameId = -1, this._caching = { lastFrame: initFrame, lastIndex: 0, value: 0, _lastKeyframeIndex: -1 }, this.k = true, this.kf = true, this.data = e, this.mult = i || 1, this.elem = t, this.container = s, this.comp = t.comp, this.v = initFrame, this.pv = initFrame, this._isFirstFrame = true, this.getValue = processEffectsSequence, this.setVValue = setVValue, this.interpolateValue = interpolateValue, this.effectsSequence = [getValueAtCurrentTime.bind(this)], this.addEffect = addEffect;
    }
    function KeyframedMultidimensionalProperty(t, e, i, s) {
      this.propType = "multidimensional";
      var r, a, n, o, h, l = e.k.length;
      for (r = 0; r < l - 1; r += 1) e.k[r].to && e.k[r].s && e.k[r + 1] && e.k[r + 1].s && (a = e.k[r].s, n = e.k[r + 1].s, o = e.k[r].to, h = e.k[r].ti, (2 === a.length && (a[0] !== n[0] || a[1] !== n[1]) && bez.pointOnLine2D(a[0], a[1], n[0], n[1], a[0] + o[0], a[1] + o[1]) && bez.pointOnLine2D(a[0], a[1], n[0], n[1], n[0] + h[0], n[1] + h[1]) || 3 === a.length && (a[0] !== n[0] || a[1] !== n[1] || a[2] !== n[2]) && bez.pointOnLine3D(a[0], a[1], a[2], n[0], n[1], n[2], a[0] + o[0], a[1] + o[1], a[2] + o[2]) && bez.pointOnLine3D(a[0], a[1], a[2], n[0], n[1], n[2], n[0] + h[0], n[1] + h[1], n[2] + h[2])) && (e.k[r].to = null, e.k[r].ti = null), a[0] === n[0] && a[1] === n[1] && 0 === o[0] && 0 === o[1] && 0 === h[0] && 0 === h[1] && (2 === a.length || a[2] === n[2] && 0 === o[2] && 0 === h[2]) && (e.k[r].to = null, e.k[r].ti = null));
      this.effectsSequence = [getValueAtCurrentTime.bind(this)], this.data = e, this.keyframes = e.k, this.keyframesMetadata = [], this.offsetTime = t.data.st, this.k = true, this.kf = true, this._isFirstFrame = true, this.mult = i || 1, this.elem = t, this.container = s, this.comp = t.comp, this.getValue = processEffectsSequence, this.setVValue = setVValue, this.interpolateValue = interpolateValue, this.frameId = -1;
      var p = e.k[0].s.length;
      for (r = 0, this.v = createTypedArray("float32", p), this.pv = createTypedArray("float32", p); r < p; r += 1) this.v[r] = initFrame, this.pv[r] = initFrame;
      this._caching = { lastFrame: initFrame, lastIndex: 0, value: createTypedArray("float32", p) }, this.addEffect = addEffect;
    }
    var PropertyFactory = /* @__PURE__ */ (function() {
      return { getProp: function(t, e, i, s, r) {
        var a;
        if (e.sid && (e = t.globalData.slotManager.getProp(e)), e.k.length) if ("number" == typeof e.k[0]) a = new MultiDimensionalProperty(t, e, s, r);
        else switch (i) {
          case 0:
            a = new KeyframedValueProperty(t, e, s, r);
            break;
          case 1:
            a = new KeyframedMultidimensionalProperty(t, e, s, r);
        }
        else a = new ValueProperty(t, e, s, r);
        return a.effectsSequence.length && r.addDynamicProperty(a), a;
      } };
    })();
    function DynamicPropertyContainer() {
    }
    DynamicPropertyContainer.prototype = { addDynamicProperty: function(t) {
      -1 === this.dynamicProperties.indexOf(t) && (this.dynamicProperties.push(t), this.container.addDynamicProperty(this), this._isAnimated = true);
    }, iterateDynamicProperties: function() {
      this._mdf = false;
      var t, e = this.dynamicProperties.length;
      for (t = 0; t < e; t += 1) this.dynamicProperties[t].getValue(), this.dynamicProperties[t]._mdf && (this._mdf = true);
    }, initDynamicPropertyContainer: function(t) {
      this.container = t, this.dynamicProperties = [], this._mdf = false, this._isAnimated = false;
    } };
    var pointPool = (function() {
      return poolFactory(8, function() {
        return createTypedArray("float32", 2);
      });
    })();
    function ShapePath() {
      this.c = false, this._length = 0, this._maxLength = 8, this.v = createSizedArray(this._maxLength), this.o = createSizedArray(this._maxLength), this.i = createSizedArray(this._maxLength);
    }
    ShapePath.prototype.setPathData = function(t, e) {
      this.c = t, this.setLength(e);
      for (var i = 0; i < e; ) this.v[i] = pointPool.newElement(), this.o[i] = pointPool.newElement(), this.i[i] = pointPool.newElement(), i += 1;
    }, ShapePath.prototype.setLength = function(t) {
      for (; this._maxLength < t; ) this.doubleArrayLength();
      this._length = t;
    }, ShapePath.prototype.doubleArrayLength = function() {
      this.v = this.v.concat(createSizedArray(this._maxLength)), this.i = this.i.concat(createSizedArray(this._maxLength)), this.o = this.o.concat(createSizedArray(this._maxLength)), this._maxLength *= 2;
    }, ShapePath.prototype.setXYAt = function(t, e, i, s, r) {
      var a;
      switch (this._length = Math.max(this._length, s + 1), this._length >= this._maxLength && this.doubleArrayLength(), i) {
        case "v":
          a = this.v;
          break;
        case "i":
          a = this.i;
          break;
        case "o":
          a = this.o;
          break;
        default:
          a = [];
      }
      a[s] && (!a[s] || r) || (a[s] = pointPool.newElement()), a[s][0] = t, a[s][1] = e;
    }, ShapePath.prototype.setTripleAt = function(t, e, i, s, r, a, n, o) {
      this.setXYAt(t, e, "v", n, o), this.setXYAt(i, s, "o", n, o), this.setXYAt(r, a, "i", n, o);
    }, ShapePath.prototype.reverse = function() {
      var t, e = new ShapePath();
      e.setPathData(this.c, this._length);
      var i = this.v, s = this.o, r = this.i, a = 0;
      this.c && (e.setTripleAt(i[0][0], i[0][1], r[0][0], r[0][1], s[0][0], s[0][1], 0, false), a = 1);
      var n = this._length - 1, o = this._length;
      for (t = a; t < o; t += 1) e.setTripleAt(i[n][0], i[n][1], r[n][0], r[n][1], s[n][0], s[n][1], t, false), n -= 1;
      return e;
    }, ShapePath.prototype.length = function() {
      return this._length;
    };
    var shapePool = (function() {
      function t(t2) {
        var i, s = e.newElement(), r = void 0 === t2._length ? t2.v.length : t2._length;
        for (s.setLength(r), s.c = t2.c, i = 0; i < r; i += 1) s.setTripleAt(t2.v[i][0], t2.v[i][1], t2.o[i][0], t2.o[i][1], t2.i[i][0], t2.i[i][1], i);
        return s;
      }
      var e = poolFactory(4, function() {
        return new ShapePath();
      }, function(t2) {
        var e2, i = t2._length;
        for (e2 = 0; e2 < i; e2 += 1) pointPool.release(t2.v[e2]), pointPool.release(t2.i[e2]), pointPool.release(t2.o[e2]), t2.v[e2] = null, t2.i[e2] = null, t2.o[e2] = null;
        t2._length = 0, t2.c = false;
      });
      return e.clone = t, e;
    })();
    function ShapeCollection() {
      this._length = 0, this._maxLength = 4, this.shapes = createSizedArray(this._maxLength);
    }
    ShapeCollection.prototype.addShape = function(t) {
      this._length === this._maxLength && (this.shapes = this.shapes.concat(createSizedArray(this._maxLength)), this._maxLength *= 2), this.shapes[this._length] = t, this._length += 1;
    }, ShapeCollection.prototype.releaseShapes = function() {
      var t;
      for (t = 0; t < this._length; t += 1) shapePool.release(this.shapes[t]);
      this._length = 0;
    };
    var shapeCollectionPool = (function() {
      var t = { newShapeCollection: r, release: a }, e = 0, i = 4, s = createSizedArray(4);
      function r() {
        var t2;
        return e ? (e -= 1, t2 = s[e]) : t2 = new ShapeCollection(), t2;
      }
      function a(t2) {
        var r2, a2 = t2._length;
        for (r2 = 0; r2 < a2; r2 += 1) shapePool.release(t2.shapes[r2]);
        t2._length = 0, e === i && (s = pooling.double(s), i *= 2), s[e] = t2, e += 1;
      }
      return t;
    })(), ShapePropertyFactory = (function() {
      var t = -999999;
      function e(t2, e2, i2) {
        var s2 = i2.lastIndex, r2 = this.keyframes;
        if (t2 < r2[0].t - this.offsetTime) a2 = r2[0].s[0], o2 = true, s2 = 0;
        else if (t2 >= r2[r2.length - 1].t - this.offsetTime) a2 = r2[r2.length - 1].s ? r2[r2.length - 1].s[0] : r2[r2.length - 2].e[0], o2 = true;
        else {
          for (var a2, n2, o2, h2, l2, p2, f2, c2, m2, u2, d2, g, y, v = s2, b = r2.length - 1, x = true; x && (u2 = r2[v], !((d2 = r2[v + 1]).t - this.offsetTime > t2)); ) v < b - 1 ? v += 1 : x = false;
          g = this.keyframesMetadata[v] || {}, o2 = 1 === u2.h, s2 = v, o2 || (t2 >= d2.t - this.offsetTime ? c2 = 1 : t2 < u2.t - this.offsetTime ? c2 = 0 : (g.__fnct ? y = g.__fnct : g.__fnct = y = BezierFactory.getBezierEasing(u2.o.x, u2.o.y, u2.i.x, u2.i.y).get, c2 = y((t2 - (u2.t - this.offsetTime)) / (d2.t - this.offsetTime - (u2.t - this.offsetTime)))), n2 = d2.s ? d2.s[0] : u2.e[0]), a2 = u2.s[0];
        }
        for (h2 = 0, p2 = e2._length, f2 = a2.i[0].length, i2.lastIndex = s2; h2 < p2; h2 += 1) for (l2 = 0; l2 < f2; l2 += 1) m2 = o2 ? a2.i[h2][l2] : a2.i[h2][l2] + (n2.i[h2][l2] - a2.i[h2][l2]) * c2, e2.i[h2][l2] = m2, m2 = o2 ? a2.o[h2][l2] : a2.o[h2][l2] + (n2.o[h2][l2] - a2.o[h2][l2]) * c2, e2.o[h2][l2] = m2, m2 = o2 ? a2.v[h2][l2] : a2.v[h2][l2] + (n2.v[h2][l2] - a2.v[h2][l2]) * c2, e2.v[h2][l2] = m2;
      }
      function i() {
        var e2 = this.comp.renderedFrame - this.offsetTime, i2 = this.keyframes[0].t - this.offsetTime, s2 = this.keyframes[this.keyframes.length - 1].t - this.offsetTime, r2 = this._caching.lastFrame;
        return r2 !== t && (r2 < i2 && e2 < i2 || r2 > s2 && e2 > s2) || (this._caching.lastIndex = r2 < e2 ? this._caching.lastIndex : 0, this.interpolateShape(e2, this.pv, this._caching)), this._caching.lastFrame = e2, this.pv;
      }
      function s() {
        this.paths = this.localShapeCollection;
      }
      function r(t2, e2) {
        if (t2._length !== e2._length || t2.c !== e2.c) return false;
        var i2, s2 = t2._length;
        for (i2 = 0; i2 < s2; i2 += 1) if (t2.v[i2][0] !== e2.v[i2][0] || t2.v[i2][1] !== e2.v[i2][1] || t2.o[i2][0] !== e2.o[i2][0] || t2.o[i2][1] !== e2.o[i2][1] || t2.i[i2][0] !== e2.i[i2][0] || t2.i[i2][1] !== e2.i[i2][1]) return false;
        return true;
      }
      function a(t2) {
        r(this.v, t2) || (this.v = shapePool.clone(t2), this.localShapeCollection.releaseShapes(), this.localShapeCollection.addShape(this.v), this._mdf = true, this.paths = this.localShapeCollection);
      }
      function n() {
        if (this.elem.globalData.frameId !== this.frameId) {
          if (!this.effectsSequence.length) {
            this._mdf = false;
            return;
          }
          if (this.lock) return void this.setVValue(this.pv);
          this.lock = true, this._mdf = false, t2 = this.kf ? this.pv : this.data.ks ? this.data.ks.k : this.data.pt.k;
          var t2, e2, i2 = this.effectsSequence.length;
          for (e2 = 0; e2 < i2; e2 += 1) t2 = this.effectsSequence[e2](t2);
          this.setVValue(t2), this.lock = false, this.frameId = this.elem.globalData.frameId;
        }
      }
      function o(t2, e2, i2) {
        this.propType = "shape", this.comp = t2.comp, this.container = t2, this.elem = t2, this.data = e2, this.k = false, this.kf = false, this._mdf = false;
        var r2 = 3 === i2 ? e2.pt.k : e2.ks.k;
        this.v = shapePool.clone(r2), this.pv = shapePool.clone(this.v), this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.paths = this.localShapeCollection, this.paths.addShape(this.v), this.reset = s, this.effectsSequence = [];
      }
      function h(t2) {
        this.effectsSequence.push(t2), this.container.addDynamicProperty(this);
      }
      function l(e2, r2, a2) {
        this.propType = "shape", this.comp = e2.comp, this.elem = e2, this.container = e2, this.offsetTime = e2.data.st, this.keyframes = 3 === a2 ? r2.pt.k : r2.ks.k, this.keyframesMetadata = [], this.k = true, this.kf = true;
        var n2 = this.keyframes[0].s[0].i.length;
        this.v = shapePool.newElement(), this.v.setPathData(this.keyframes[0].s[0].c, n2), this.pv = shapePool.clone(this.v), this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.paths = this.localShapeCollection, this.paths.addShape(this.v), this.lastFrame = t, this.reset = s, this._caching = { lastFrame: t, lastIndex: 0 }, this.effectsSequence = [i.bind(this)];
      }
      o.prototype.interpolateShape = e, o.prototype.getValue = n, o.prototype.setVValue = a, o.prototype.addEffect = h, l.prototype.getValue = n, l.prototype.interpolateShape = e, l.prototype.setVValue = a, l.prototype.addEffect = h;
      var p = (function() {
        var t2 = roundCorner;
        function e2(t3, e3) {
          this.v = shapePool.newElement(), this.v.setPathData(true, 4), this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.paths = this.localShapeCollection, this.localShapeCollection.addShape(this.v), this.d = e3.d, this.elem = t3, this.comp = t3.comp, this.frameId = -1, this.initDynamicPropertyContainer(t3), this.p = PropertyFactory.getProp(t3, e3.p, 1, 0, this), this.s = PropertyFactory.getProp(t3, e3.s, 1, 0, this), this.dynamicProperties.length ? this.k = true : (this.k = false, this.convertEllToPath());
        }
        return e2.prototype = { reset: s, getValue: function() {
          this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties(), this._mdf && this.convertEllToPath());
        }, convertEllToPath: function() {
          var e3 = this.p.v[0], i2 = this.p.v[1], s2 = this.s.v[0] / 2, r2 = this.s.v[1] / 2, a2 = 3 !== this.d, n2 = this.v;
          n2.v[0][0] = e3, n2.v[0][1] = i2 - r2, n2.v[1][0] = a2 ? e3 + s2 : e3 - s2, n2.v[1][1] = i2, n2.v[2][0] = e3, n2.v[2][1] = i2 + r2, n2.v[3][0] = a2 ? e3 - s2 : e3 + s2, n2.v[3][1] = i2, n2.i[0][0] = a2 ? e3 - s2 * t2 : e3 + s2 * t2, n2.i[0][1] = i2 - r2, n2.i[1][0] = a2 ? e3 + s2 : e3 - s2, n2.i[1][1] = i2 - r2 * t2, n2.i[2][0] = a2 ? e3 + s2 * t2 : e3 - s2 * t2, n2.i[2][1] = i2 + r2, n2.i[3][0] = a2 ? e3 - s2 : e3 + s2, n2.i[3][1] = i2 + r2 * t2, n2.o[0][0] = a2 ? e3 + s2 * t2 : e3 - s2 * t2, n2.o[0][1] = i2 - r2, n2.o[1][0] = a2 ? e3 + s2 : e3 - s2, n2.o[1][1] = i2 + r2 * t2, n2.o[2][0] = a2 ? e3 - s2 * t2 : e3 + s2 * t2, n2.o[2][1] = i2 + r2, n2.o[3][0] = a2 ? e3 - s2 : e3 + s2, n2.o[3][1] = i2 - r2 * t2;
        } }, extendPrototype([DynamicPropertyContainer], e2), e2;
      })(), f = (function() {
        function t2(t3, e2) {
          this.v = shapePool.newElement(), this.v.setPathData(true, 0), this.elem = t3, this.comp = t3.comp, this.data = e2, this.frameId = -1, this.d = e2.d, this.initDynamicPropertyContainer(t3), 1 === e2.sy ? (this.ir = PropertyFactory.getProp(t3, e2.ir, 0, 0, this), this.is = PropertyFactory.getProp(t3, e2.is, 0, 0.01, this), this.convertToPath = this.convertStarToPath) : this.convertToPath = this.convertPolygonToPath, this.pt = PropertyFactory.getProp(t3, e2.pt, 0, 0, this), this.p = PropertyFactory.getProp(t3, e2.p, 1, 0, this), this.r = PropertyFactory.getProp(t3, e2.r, 0, degToRads, this), this.or = PropertyFactory.getProp(t3, e2.or, 0, 0, this), this.os = PropertyFactory.getProp(t3, e2.os, 0, 0.01, this), this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.localShapeCollection.addShape(this.v), this.paths = this.localShapeCollection, this.dynamicProperties.length ? this.k = true : (this.k = false, this.convertToPath());
        }
        return t2.prototype = { reset: s, getValue: function() {
          this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties(), this._mdf && this.convertToPath());
        }, convertStarToPath: function() {
          var t3, e2, i2, s2, r2 = 2 * Math.floor(this.pt.v), a2 = 2 * Math.PI / r2, n2 = true, o2 = this.or.v, h2 = this.ir.v, l2 = this.os.v, p2 = this.is.v, f2 = 2 * Math.PI * o2 / (2 * r2), c2 = 2 * Math.PI * h2 / (2 * r2), m2 = -Math.PI / 2;
          m2 += this.r.v;
          var u2 = 3 === this.data.d ? -1 : 1;
          for (t3 = 0, this.v._length = 0; t3 < r2; t3 += 1) {
            e2 = n2 ? o2 : h2, i2 = n2 ? l2 : p2, s2 = n2 ? f2 : c2;
            var d2 = e2 * Math.cos(m2), g = e2 * Math.sin(m2), y = 0 === d2 && 0 === g ? 0 : g / Math.sqrt(d2 * d2 + g * g), v = 0 === d2 && 0 === g ? 0 : -d2 / Math.sqrt(d2 * d2 + g * g);
            d2 += +this.p.v[0], g += +this.p.v[1], this.v.setTripleAt(d2, g, d2 - y * s2 * i2 * u2, g - v * s2 * i2 * u2, d2 + y * s2 * i2 * u2, g + v * s2 * i2 * u2, t3, true), n2 = !n2, m2 += a2 * u2;
          }
        }, convertPolygonToPath: function() {
          var t3, e2 = Math.floor(this.pt.v), i2 = 2 * Math.PI / e2, s2 = this.or.v, r2 = this.os.v, a2 = 2 * Math.PI * s2 / (4 * e2), n2 = -(0.5 * Math.PI), o2 = 3 === this.data.d ? -1 : 1;
          for (n2 += this.r.v, this.v._length = 0, t3 = 0; t3 < e2; t3 += 1) {
            var h2 = s2 * Math.cos(n2), l2 = s2 * Math.sin(n2), p2 = 0 === h2 && 0 === l2 ? 0 : l2 / Math.sqrt(h2 * h2 + l2 * l2), f2 = 0 === h2 && 0 === l2 ? 0 : -h2 / Math.sqrt(h2 * h2 + l2 * l2);
            h2 += +this.p.v[0], l2 += +this.p.v[1], this.v.setTripleAt(h2, l2, h2 - p2 * a2 * r2 * o2, l2 - f2 * a2 * r2 * o2, h2 + p2 * a2 * r2 * o2, l2 + f2 * a2 * r2 * o2, t3, true), n2 += i2 * o2;
          }
          this.paths.length = 0, this.paths[0] = this.v;
        } }, extendPrototype([DynamicPropertyContainer], t2), t2;
      })(), c = (function() {
        function t2(t3, e2) {
          this.v = shapePool.newElement(), this.v.c = true, this.localShapeCollection = shapeCollectionPool.newShapeCollection(), this.localShapeCollection.addShape(this.v), this.paths = this.localShapeCollection, this.elem = t3, this.comp = t3.comp, this.frameId = -1, this.d = e2.d, this.initDynamicPropertyContainer(t3), this.p = PropertyFactory.getProp(t3, e2.p, 1, 0, this), this.s = PropertyFactory.getProp(t3, e2.s, 1, 0, this), this.r = PropertyFactory.getProp(t3, e2.r, 0, 0, this), this.dynamicProperties.length ? this.k = true : (this.k = false, this.convertRectToPath());
        }
        return t2.prototype = { convertRectToPath: function() {
          var t3 = this.p.v[0], e2 = this.p.v[1], i2 = this.s.v[0] / 2, s2 = this.s.v[1] / 2, r2 = bmMin(i2, s2, this.r.v), a2 = r2 * (1 - roundCorner);
          this.v._length = 0, 2 === this.d || 1 === this.d ? (this.v.setTripleAt(t3 + i2, e2 - s2 + r2, t3 + i2, e2 - s2 + r2, t3 + i2, e2 - s2 + a2, 0, true), this.v.setTripleAt(t3 + i2, e2 + s2 - r2, t3 + i2, e2 + s2 - a2, t3 + i2, e2 + s2 - r2, 1, true), 0 !== r2 ? (this.v.setTripleAt(t3 + i2 - r2, e2 + s2, t3 + i2 - r2, e2 + s2, t3 + i2 - a2, e2 + s2, 2, true), this.v.setTripleAt(t3 - i2 + r2, e2 + s2, t3 - i2 + a2, e2 + s2, t3 - i2 + r2, e2 + s2, 3, true), this.v.setTripleAt(t3 - i2, e2 + s2 - r2, t3 - i2, e2 + s2 - r2, t3 - i2, e2 + s2 - a2, 4, true), this.v.setTripleAt(t3 - i2, e2 - s2 + r2, t3 - i2, e2 - s2 + a2, t3 - i2, e2 - s2 + r2, 5, true), this.v.setTripleAt(t3 - i2 + r2, e2 - s2, t3 - i2 + r2, e2 - s2, t3 - i2 + a2, e2 - s2, 6, true), this.v.setTripleAt(t3 + i2 - r2, e2 - s2, t3 + i2 - a2, e2 - s2, t3 + i2 - r2, e2 - s2, 7, true)) : (this.v.setTripleAt(t3 - i2, e2 + s2, t3 - i2 + a2, e2 + s2, t3 - i2, e2 + s2, 2), this.v.setTripleAt(t3 - i2, e2 - s2, t3 - i2, e2 - s2 + a2, t3 - i2, e2 - s2, 3))) : (this.v.setTripleAt(t3 + i2, e2 - s2 + r2, t3 + i2, e2 - s2 + a2, t3 + i2, e2 - s2 + r2, 0, true), 0 !== r2 ? (this.v.setTripleAt(t3 + i2 - r2, e2 - s2, t3 + i2 - r2, e2 - s2, t3 + i2 - a2, e2 - s2, 1, true), this.v.setTripleAt(t3 - i2 + r2, e2 - s2, t3 - i2 + a2, e2 - s2, t3 - i2 + r2, e2 - s2, 2, true), this.v.setTripleAt(t3 - i2, e2 - s2 + r2, t3 - i2, e2 - s2 + r2, t3 - i2, e2 - s2 + a2, 3, true), this.v.setTripleAt(t3 - i2, e2 + s2 - r2, t3 - i2, e2 + s2 - a2, t3 - i2, e2 + s2 - r2, 4, true), this.v.setTripleAt(t3 - i2 + r2, e2 + s2, t3 - i2 + r2, e2 + s2, t3 - i2 + a2, e2 + s2, 5, true), this.v.setTripleAt(t3 + i2 - r2, e2 + s2, t3 + i2 - a2, e2 + s2, t3 + i2 - r2, e2 + s2, 6, true), this.v.setTripleAt(t3 + i2, e2 + s2 - r2, t3 + i2, e2 + s2 - r2, t3 + i2, e2 + s2 - a2, 7, true)) : (this.v.setTripleAt(t3 - i2, e2 - s2, t3 - i2 + a2, e2 - s2, t3 - i2, e2 - s2, 1, true), this.v.setTripleAt(t3 - i2, e2 + s2, t3 - i2, e2 + s2 - a2, t3 - i2, e2 + s2, 2, true), this.v.setTripleAt(t3 + i2, e2 + s2, t3 + i2 - a2, e2 + s2, t3 + i2, e2 + s2, 3, true)));
        }, getValue: function() {
          this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties(), this._mdf && this.convertRectToPath());
        }, reset: s }, extendPrototype([DynamicPropertyContainer], t2), t2;
      })();
      function m() {
        return o;
      }
      function u() {
        return l;
      }
      var d = {};
      return d.getShapeProp = function(t2, e2, i2) {
        var s2;
        return 3 === i2 || 4 === i2 ? s2 = (3 === i2 ? e2.pt : e2.ks).k.length ? new l(t2, e2, i2) : new o(t2, e2, i2) : 5 === i2 ? s2 = new c(t2, e2) : 6 === i2 ? s2 = new p(t2, e2) : 7 === i2 && (s2 = new f(t2, e2)), s2.k && t2.addDynamicProperty(s2), s2;
      }, d.getConstructorFunction = m, d.getKeyframedConstructorFunction = u, d;
    })(), Matrix = /* @__PURE__ */ (function() {
      var t = Math.cos, e = Math.sin, i = Math.tan, s = Math.round;
      function r() {
        return this.props[0] = 1, this.props[1] = 0, this.props[2] = 0, this.props[3] = 0, this.props[4] = 0, this.props[5] = 1, this.props[6] = 0, this.props[7] = 0, this.props[8] = 0, this.props[9] = 0, this.props[10] = 1, this.props[11] = 0, this.props[12] = 0, this.props[13] = 0, this.props[14] = 0, this.props[15] = 1, this;
      }
      function a(i2) {
        if (0 === i2) return this;
        var s2 = t(i2), r2 = e(i2);
        return this._t(s2, -r2, 0, 0, r2, s2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
      }
      function n(i2) {
        if (0 === i2) return this;
        var s2 = t(i2), r2 = e(i2);
        return this._t(1, 0, 0, 0, 0, s2, -r2, 0, 0, r2, s2, 0, 0, 0, 0, 1);
      }
      function o(i2) {
        if (0 === i2) return this;
        var s2 = t(i2), r2 = e(i2);
        return this._t(s2, 0, r2, 0, 0, 1, 0, 0, -r2, 0, s2, 0, 0, 0, 0, 1);
      }
      function h(i2) {
        if (0 === i2) return this;
        var s2 = t(i2), r2 = e(i2);
        return this._t(s2, -r2, 0, 0, r2, s2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
      }
      function l(t2, e2) {
        return this._t(1, e2, t2, 1, 0, 0);
      }
      function p(t2, e2) {
        return this.shear(i(t2), i(e2));
      }
      function f(s2, r2) {
        var a2 = t(r2), n2 = e(r2);
        return this._t(a2, n2, 0, 0, -n2, a2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)._t(1, 0, 0, 0, i(s2), 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)._t(a2, -n2, 0, 0, n2, a2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
      }
      function c(t2, e2, i2) {
        return (i2 || 0 === i2 || (i2 = 1), 1 === t2 && 1 === e2 && 1 === i2) ? this : this._t(t2, 0, 0, 0, 0, e2, 0, 0, 0, 0, i2, 0, 0, 0, 0, 1);
      }
      function m(t2, e2, i2, s2, r2, a2, n2, o2, h2, l2, p2, f2, c2, m2, u2, d2) {
        return this.props[0] = t2, this.props[1] = e2, this.props[2] = i2, this.props[3] = s2, this.props[4] = r2, this.props[5] = a2, this.props[6] = n2, this.props[7] = o2, this.props[8] = h2, this.props[9] = l2, this.props[10] = p2, this.props[11] = f2, this.props[12] = c2, this.props[13] = m2, this.props[14] = u2, this.props[15] = d2, this;
      }
      function u(t2, e2, i2) {
        return (i2 = i2 || 0, 0 !== t2 || 0 !== e2 || 0 !== i2) ? this._t(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, t2, e2, i2, 1) : this;
      }
      function d(t2, e2, i2, s2, r2, a2, n2, o2, h2, l2, p2, f2, c2, m2, u2, d2) {
        var g2 = this.props;
        if (1 === t2 && 0 === e2 && 0 === i2 && 0 === s2 && 0 === r2 && 1 === a2 && 0 === n2 && 0 === o2 && 0 === h2 && 0 === l2 && 1 === p2 && 0 === f2) return g2[12] = g2[12] * t2 + g2[15] * c2, g2[13] = g2[13] * a2 + g2[15] * m2, g2[14] = g2[14] * p2 + g2[15] * u2, g2[15] *= d2, this._identityCalculated = false, this;
        var y2 = g2[0], v2 = g2[1], b2 = g2[2], x2 = g2[3], _2 = g2[4], k2 = g2[5], C2 = g2[6], P2 = g2[7], A2 = g2[8], w2 = g2[9], S2 = g2[10], D2 = g2[11], T2 = g2[12], M2 = g2[13], E2 = g2[14], F2 = g2[15];
        return g2[0] = y2 * t2 + v2 * r2 + b2 * h2 + x2 * c2, g2[1] = y2 * e2 + v2 * a2 + b2 * l2 + x2 * m2, g2[2] = y2 * i2 + v2 * n2 + b2 * p2 + x2 * u2, g2[3] = y2 * s2 + v2 * o2 + b2 * f2 + x2 * d2, g2[4] = _2 * t2 + k2 * r2 + C2 * h2 + P2 * c2, g2[5] = _2 * e2 + k2 * a2 + C2 * l2 + P2 * m2, g2[6] = _2 * i2 + k2 * n2 + C2 * p2 + P2 * u2, g2[7] = _2 * s2 + k2 * o2 + C2 * f2 + P2 * d2, g2[8] = A2 * t2 + w2 * r2 + S2 * h2 + D2 * c2, g2[9] = A2 * e2 + w2 * a2 + S2 * l2 + D2 * m2, g2[10] = A2 * i2 + w2 * n2 + S2 * p2 + D2 * u2, g2[11] = A2 * s2 + w2 * o2 + S2 * f2 + D2 * d2, g2[12] = T2 * t2 + M2 * r2 + E2 * h2 + F2 * c2, g2[13] = T2 * e2 + M2 * a2 + E2 * l2 + F2 * m2, g2[14] = T2 * i2 + M2 * n2 + E2 * p2 + F2 * u2, g2[15] = T2 * s2 + M2 * o2 + E2 * f2 + F2 * d2, this._identityCalculated = false, this;
      }
      function g(t2) {
        var e2 = t2.props;
        return this.transform(e2[0], e2[1], e2[2], e2[3], e2[4], e2[5], e2[6], e2[7], e2[8], e2[9], e2[10], e2[11], e2[12], e2[13], e2[14], e2[15]);
      }
      function y() {
        return this._identityCalculated || (this._identity = 1 === this.props[0] && 0 === this.props[1] && 0 === this.props[2] && 0 === this.props[3] && 0 === this.props[4] && 1 === this.props[5] && 0 === this.props[6] && 0 === this.props[7] && 0 === this.props[8] && 0 === this.props[9] && 1 === this.props[10] && 0 === this.props[11] && 0 === this.props[12] && 0 === this.props[13] && 0 === this.props[14] && 1 === this.props[15], this._identityCalculated = true), this._identity;
      }
      function v(t2) {
        for (var e2 = 0; e2 < 16; ) {
          if (t2.props[e2] !== this.props[e2]) return false;
          e2 += 1;
        }
        return true;
      }
      function b(t2) {
        var e2;
        for (e2 = 0; e2 < 16; e2 += 1) t2.props[e2] = this.props[e2];
        return t2;
      }
      function x(t2) {
        var e2;
        for (e2 = 0; e2 < 16; e2 += 1) this.props[e2] = t2[e2];
      }
      function _(t2, e2, i2) {
        return { x: t2 * this.props[0] + e2 * this.props[4] + i2 * this.props[8] + this.props[12], y: t2 * this.props[1] + e2 * this.props[5] + i2 * this.props[9] + this.props[13], z: t2 * this.props[2] + e2 * this.props[6] + i2 * this.props[10] + this.props[14] };
      }
      function k(t2, e2, i2) {
        return t2 * this.props[0] + e2 * this.props[4] + i2 * this.props[8] + this.props[12];
      }
      function C(t2, e2, i2) {
        return t2 * this.props[1] + e2 * this.props[5] + i2 * this.props[9] + this.props[13];
      }
      function P(t2, e2, i2) {
        return t2 * this.props[2] + e2 * this.props[6] + i2 * this.props[10] + this.props[14];
      }
      function A() {
        var t2 = this.props[0] * this.props[5] - this.props[1] * this.props[4], e2 = this.props[5] / t2, i2 = -this.props[1] / t2, s2 = -this.props[4] / t2, r2 = this.props[0] / t2, a2 = (this.props[4] * this.props[13] - this.props[5] * this.props[12]) / t2, n2 = -(this.props[0] * this.props[13] - this.props[1] * this.props[12]) / t2, o2 = new Matrix();
        return o2.props[0] = e2, o2.props[1] = i2, o2.props[4] = s2, o2.props[5] = r2, o2.props[12] = a2, o2.props[13] = n2, o2;
      }
      function w(t2) {
        return this.getInverseMatrix().applyToPointArray(t2[0], t2[1], t2[2] || 0);
      }
      function S(t2) {
        var e2, i2 = t2.length, s2 = [];
        for (e2 = 0; e2 < i2; e2 += 1) s2[e2] = w(t2[e2]);
        return s2;
      }
      function D(t2, e2, i2) {
        var s2 = createTypedArray("float32", 6);
        if (this.isIdentity()) s2[0] = t2[0], s2[1] = t2[1], s2[2] = e2[0], s2[3] = e2[1], s2[4] = i2[0], s2[5] = i2[1];
        else {
          var r2 = this.props[0], a2 = this.props[1], n2 = this.props[4], o2 = this.props[5], h2 = this.props[12], l2 = this.props[13];
          s2[0] = t2[0] * r2 + t2[1] * n2 + h2, s2[1] = t2[0] * a2 + t2[1] * o2 + l2, s2[2] = e2[0] * r2 + e2[1] * n2 + h2, s2[3] = e2[0] * a2 + e2[1] * o2 + l2, s2[4] = i2[0] * r2 + i2[1] * n2 + h2, s2[5] = i2[0] * a2 + i2[1] * o2 + l2;
        }
        return s2;
      }
      function T(t2, e2, i2) {
        var s2;
        return this.isIdentity() ? [t2, e2, i2] : [t2 * this.props[0] + e2 * this.props[4] + i2 * this.props[8] + this.props[12], t2 * this.props[1] + e2 * this.props[5] + i2 * this.props[9] + this.props[13], t2 * this.props[2] + e2 * this.props[6] + i2 * this.props[10] + this.props[14]];
      }
      function M(t2, e2) {
        if (this.isIdentity()) return t2 + "," + e2;
        var i2 = this.props;
        return Math.round((t2 * i2[0] + e2 * i2[4] + i2[12]) * 100) / 100 + "," + Math.round((t2 * i2[1] + e2 * i2[5] + i2[13]) * 100) / 100;
      }
      function E() {
        for (var t2 = 0, e2 = this.props, i2 = "matrix3d(", r2 = 1e4; t2 < 16; ) i2 += s(e2[t2] * r2) / r2, i2 += 15 === t2 ? ")" : ",", t2 += 1;
        return i2;
      }
      function F(t2) {
        var e2 = 1e4;
        return t2 < 1e-6 && t2 > 0 || t2 > -1e-6 && t2 < 0 ? s(t2 * e2) / e2 : t2;
      }
      function I() {
        var t2 = this.props;
        return "matrix(" + F(t2[0]) + "," + F(t2[1]) + "," + F(t2[4]) + "," + F(t2[5]) + "," + F(t2[12]) + "," + F(t2[13]) + ")";
      }
      return function() {
        this.reset = r, this.rotate = a, this.rotateX = n, this.rotateY = o, this.rotateZ = h, this.skew = p, this.skewFromAxis = f, this.shear = l, this.scale = c, this.setTransform = m, this.translate = u, this.transform = d, this.multiply = g, this.applyToPoint = _, this.applyToX = k, this.applyToY = C, this.applyToZ = P, this.applyToPointArray = T, this.applyToTriplePoints = D, this.applyToPointStringified = M, this.toCSS = E, this.to2dCSS = I, this.clone = b, this.cloneFromProps = x, this.equals = v, this.inversePoints = S, this.inversePoint = w, this.getInverseMatrix = A, this._t = this.transform, this.isIdentity = y, this._identity = true, this._identityCalculated = false, this.props = createTypedArray("float32", 16), this.reset();
      };
    })();
    function _typeof$3(t) {
      return (_typeof$3 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t2) {
        return typeof t2;
      } : function(t2) {
        return t2 && "function" == typeof Symbol && t2.constructor === Symbol && t2 !== Symbol.prototype ? "symbol" : typeof t2;
      })(t);
    }
    var lottie = {}, standalone = "__[STANDALONE]__", animationData = "__[ANIMATIONDATA]__", renderer = "";
    function setLocation(t) {
      setLocationHref(t);
    }
    function searchAnimations() {
      true === standalone ? animationManager.searchAnimations(animationData, standalone, renderer) : animationManager.searchAnimations();
    }
    function setSubframeRendering(t) {
      setSubframeEnabled(t);
    }
    function setPrefix(t) {
      setIdPrefix(t);
    }
    function loadAnimation(t) {
      return true === standalone && (t.animationData = JSON.parse(animationData)), animationManager.loadAnimation(t);
    }
    function setQuality(t) {
      if ("string" == typeof t) switch (t) {
        case "high":
          setDefaultCurveSegments(200);
          break;
        default:
        case "medium":
          setDefaultCurveSegments(50);
          break;
        case "low":
          setDefaultCurveSegments(10);
      }
      else !isNaN(t) && t > 1 && setDefaultCurveSegments(t);
      getDefaultCurveSegments() >= 50 ? roundValues(false) : roundValues(true);
    }
    function inBrowser() {
      return "undefined" != typeof navigator;
    }
    function installPlugin(t, e) {
      "expressions" === t && setExpressionsPlugin(e);
    }
    function getFactory(t) {
      switch (t) {
        case "propertyFactory":
          return PropertyFactory;
        case "shapePropertyFactory":
          return ShapePropertyFactory;
        case "matrix":
          return Matrix;
        default:
          return null;
      }
    }
    function checkReady() {
      "complete" === document.readyState && (clearInterval(readyStateCheckInterval), searchAnimations());
    }
    function getQueryVariable(t) {
      for (var e = queryString.split("&"), i = 0; i < e.length; i += 1) {
        var s = e[i].split("=");
        if (decodeURIComponent(s[0]) == t) return decodeURIComponent(s[1]);
      }
      return null;
    }
    lottie.play = animationManager.play, lottie.pause = animationManager.pause, lottie.setLocationHref = setLocation, lottie.togglePause = animationManager.togglePause, lottie.setSpeed = animationManager.setSpeed, lottie.setDirection = animationManager.setDirection, lottie.stop = animationManager.stop, lottie.searchAnimations = searchAnimations, lottie.registerAnimation = animationManager.registerAnimation, lottie.loadAnimation = loadAnimation, lottie.setSubframeRendering = setSubframeRendering, lottie.resize = animationManager.resize, lottie.goToAndStop = animationManager.goToAndStop, lottie.destroy = animationManager.destroy, lottie.setQuality = setQuality, lottie.inBrowser = inBrowser, lottie.installPlugin = installPlugin, lottie.freeze = animationManager.freeze, lottie.unfreeze = animationManager.unfreeze, lottie.setVolume = animationManager.setVolume, lottie.mute = animationManager.mute, lottie.unmute = animationManager.unmute, lottie.getRegisteredAnimations = animationManager.getRegisteredAnimations, lottie.useWebWorker = setWebWorker, lottie.setIDPrefix = setPrefix, lottie.__getFactory = getFactory, lottie.version = "5.12.2";
    var queryString = "";
    if (standalone) {
      var scripts = document.getElementsByTagName("script"), index = scripts.length - 1, myScript = scripts[index] || { src: "" };
      queryString = myScript.src ? myScript.src.replace(/^[^\?]+\??/, "") : "", renderer = getQueryVariable("renderer");
    }
    var readyStateCheckInterval = setInterval(checkReady, 100);
    try {
      "object" !== _typeof$3(exports) && __webpack_require__.amdO;
    } catch (err) {
    }
    var ShapeModifiers = (function() {
      var t = {}, e = {};
      function i(t2, i2, s) {
        return new e[t2](i2, s);
      }
      return t.registerModifier = function t2(t2, i2) {
        e[t2] || (e[t2] = i2);
      }, t.getModifier = i, t;
    })();
    function ShapeModifier() {
    }
    function TrimModifier() {
    }
    function PuckerAndBloatModifier() {
    }
    ShapeModifier.prototype.initModifierProperties = function() {
    }, ShapeModifier.prototype.addShapeToModifier = function() {
    }, ShapeModifier.prototype.addShape = function(t) {
      if (!this.closed) {
        t.sh.container.addDynamicProperty(t.sh);
        var e = { shape: t.sh, data: t, localShapeCollection: shapeCollectionPool.newShapeCollection() };
        this.shapes.push(e), this.addShapeToModifier(e), this._isAnimated && t.setAsAnimated();
      }
    }, ShapeModifier.prototype.init = function(t, e) {
      this.shapes = [], this.elem = t, this.initDynamicPropertyContainer(t), this.initModifierProperties(t, e), this.frameId = initialDefaultFrame, this.closed = false, this.k = false, this.dynamicProperties.length ? this.k = true : this.getValue(true);
    }, ShapeModifier.prototype.processKeys = function() {
      this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties());
    }, extendPrototype([DynamicPropertyContainer], ShapeModifier), extendPrototype([ShapeModifier], TrimModifier), TrimModifier.prototype.initModifierProperties = function(t, e) {
      this.s = PropertyFactory.getProp(t, e.s, 0, 0.01, this), this.e = PropertyFactory.getProp(t, e.e, 0, 0.01, this), this.o = PropertyFactory.getProp(t, e.o, 0, 0, this), this.sValue = 0, this.eValue = 0, this.getValue = this.processKeys, this.m = e.m, this._isAnimated = !!this.s.effectsSequence.length || !!this.e.effectsSequence.length || !!this.o.effectsSequence.length;
    }, TrimModifier.prototype.addShapeToModifier = function(t) {
      t.pathsData = [];
    }, TrimModifier.prototype.calculateShapeEdges = function(t, e, i, s, r) {
      var a, n, o, h = [];
      e <= 1 ? h.push({ s: t, e }) : t >= 1 ? h.push({ s: t - 1, e: e - 1 }) : (h.push({ s: t, e: 1 }), h.push({ s: 0, e: e - 1 }));
      var l = [], p = h.length;
      for (a = 0; a < p; a += 1) (n = h[a]).e * r < s || n.s * r > s + i || (o = n.s * r <= s ? 0 : (n.s * r - s) / i, l.push([o, n.e * r >= s + i ? 1 : (n.e * r - s) / i]));
      return l.length || l.push([0, 0]), l;
    }, TrimModifier.prototype.releasePathsData = function(t) {
      var e, i = t.length;
      for (e = 0; e < i; e += 1) segmentsLengthPool.release(t[e]);
      return t.length = 0, t;
    }, TrimModifier.prototype.processShapes = function(t) {
      if (this._mdf || t) {
        var e = this.o.v % 360 / 360;
        if (e < 0 && (e += 1), (a = this.s.v > 1 ? 1 + e : this.s.v < 0 ? 0 + e : this.s.v + e) > (n = this.e.v > 1 ? 1 + e : this.e.v < 0 ? 0 + e : this.e.v + e)) {
          var i = a;
          a = n, n = i;
        }
        a = 1e-4 * Math.round(1e4 * a), n = 1e-4 * Math.round(1e4 * n), this.sValue = a, this.eValue = n;
      } else a = this.sValue, n = this.eValue;
      var s = this.shapes.length, r = 0;
      if (n === a) for (h = 0; h < s; h += 1) this.shapes[h].localShapeCollection.releaseShapes(), this.shapes[h].shape._mdf = true, this.shapes[h].shape.paths = this.shapes[h].localShapeCollection, this._mdf && (this.shapes[h].pathsData.length = 0);
      else if ((1 !== n || 0 !== a) && (0 !== n || 1 !== a)) {
        var a, n, o, h, l, p, f, c, m, u, d, g, y = [];
        for (h = 0; h < s; h += 1) if ((u = this.shapes[h]).shape._mdf || this._mdf || t || 2 === this.m) {
          if (p = (o = u.shape.paths)._length, m = 0, !u.shape._mdf && u.pathsData.length) m = u.totalShapeLength;
          else {
            for (l = 0, f = this.releasePathsData(u.pathsData); l < p; l += 1) c = bez.getSegmentsLength(o.shapes[l]), f.push(c), m += c.totalLength;
            u.totalShapeLength = m, u.pathsData = f;
          }
          r += m, u.shape._mdf = true;
        } else u.shape.paths = u.localShapeCollection;
        var v = a, b = n, x = 0;
        for (h = s - 1; h >= 0; h -= 1) if ((u = this.shapes[h]).shape._mdf) {
          for ((d = u.localShapeCollection).releaseShapes(), 2 === this.m && s > 1 ? (g = this.calculateShapeEdges(a, n, u.totalShapeLength, x, r), x += u.totalShapeLength) : g = [[v, b]], p = g.length, l = 0; l < p; l += 1) {
            v = g[l][0], b = g[l][1], y.length = 0, b <= 1 ? y.push({ s: u.totalShapeLength * v, e: u.totalShapeLength * b }) : v >= 1 ? y.push({ s: u.totalShapeLength * (v - 1), e: u.totalShapeLength * (b - 1) }) : (y.push({ s: u.totalShapeLength * v, e: u.totalShapeLength }), y.push({ s: 0, e: u.totalShapeLength * (b - 1) }));
            var _ = this.addShapes(u, y[0]);
            if (y[0].s !== y[0].e) {
              if (y.length > 1) if (u.shape.paths.shapes[u.shape.paths._length - 1].c) {
                var k = _.pop();
                this.addPaths(_, d), _ = this.addShapes(u, y[1], k);
              } else this.addPaths(_, d), _ = this.addShapes(u, y[1]);
              this.addPaths(_, d);
            }
          }
          u.shape.paths = d;
        }
      } else if (this._mdf) for (h = 0; h < s; h += 1) this.shapes[h].pathsData.length = 0, this.shapes[h].shape._mdf = true;
    }, TrimModifier.prototype.addPaths = function(t, e) {
      var i, s = t.length;
      for (i = 0; i < s; i += 1) e.addShape(t[i]);
    }, TrimModifier.prototype.addSegment = function(t, e, i, s, r, a, n) {
      r.setXYAt(e[0], e[1], "o", a), r.setXYAt(i[0], i[1], "i", a + 1), n && r.setXYAt(t[0], t[1], "v", a), r.setXYAt(s[0], s[1], "v", a + 1);
    }, TrimModifier.prototype.addSegmentFromArray = function(t, e, i, s) {
      e.setXYAt(t[1], t[5], "o", i), e.setXYAt(t[2], t[6], "i", i + 1), s && e.setXYAt(t[0], t[4], "v", i), e.setXYAt(t[3], t[7], "v", i + 1);
    }, TrimModifier.prototype.addShapes = function(t, e, i) {
      var s, r, a, n, o, h, l, p, f = t.pathsData, c = t.shape.paths.shapes, m = t.shape.paths._length, u = 0, d = [], g = true;
      for (i ? (o = i._length, p = i._length) : (i = shapePool.newElement(), o = 0, p = 0), d.push(i), s = 0; s < m; s += 1) {
        for (r = 1, h = f[s].lengths, i.c = c[s].c, a = c[s].c ? h.length : h.length + 1; r < a; r += 1) if (u + (n = h[r - 1]).addedLength < e.s) u += n.addedLength, i.c = false;
        else if (u > e.e) {
          i.c = false;
          break;
        } else e.s <= u && e.e >= u + n.addedLength ? (this.addSegment(c[s].v[r - 1], c[s].o[r - 1], c[s].i[r], c[s].v[r], i, o, g), g = false) : (l = bez.getNewSegment(c[s].v[r - 1], c[s].v[r], c[s].o[r - 1], c[s].i[r], (e.s - u) / n.addedLength, (e.e - u) / n.addedLength, h[r - 1]), this.addSegmentFromArray(l, i, o, g), g = false, i.c = false), u += n.addedLength, o += 1;
        if (c[s].c && h.length) {
          if (n = h[r - 1], u <= e.e) {
            var y = h[r - 1].addedLength;
            e.s <= u && e.e >= u + y ? (this.addSegment(c[s].v[r - 1], c[s].o[r - 1], c[s].i[0], c[s].v[0], i, o, g), g = false) : (l = bez.getNewSegment(c[s].v[r - 1], c[s].v[0], c[s].o[r - 1], c[s].i[0], (e.s - u) / y, (e.e - u) / y, h[r - 1]), this.addSegmentFromArray(l, i, o, g), g = false, i.c = false);
          } else i.c = false;
          u += n.addedLength, o += 1;
        }
        if (i._length && (i.setXYAt(i.v[p][0], i.v[p][1], "i", p), i.setXYAt(i.v[i._length - 1][0], i.v[i._length - 1][1], "o", i._length - 1)), u > e.e) break;
        s < m - 1 && (i = shapePool.newElement(), g = true, d.push(i), o = 0);
      }
      return d;
    }, extendPrototype([ShapeModifier], PuckerAndBloatModifier), PuckerAndBloatModifier.prototype.initModifierProperties = function(t, e) {
      this.getValue = this.processKeys, this.amount = PropertyFactory.getProp(t, e.a, 0, null, this), this._isAnimated = !!this.amount.effectsSequence.length;
    }, PuckerAndBloatModifier.prototype.processPath = function(t, e) {
      var i, s, r, a, n, o, h = e / 100, l = [0, 0], p = t._length, f = 0;
      for (f = 0; f < p; f += 1) l[0] += t.v[f][0], l[1] += t.v[f][1];
      l[0] /= p, l[1] /= p;
      var c = shapePool.newElement();
      for (f = 0, c.c = t.c; f < p; f += 1) i = t.v[f][0] + (l[0] - t.v[f][0]) * h, s = t.v[f][1] + (l[1] - t.v[f][1]) * h, r = t.o[f][0] + -((l[0] - t.o[f][0]) * h), a = t.o[f][1] + -((l[1] - t.o[f][1]) * h), n = t.i[f][0] + -((l[0] - t.i[f][0]) * h), o = t.i[f][1] + -((l[1] - t.i[f][1]) * h), c.setTripleAt(i, s, r, a, n, o, f);
      return c;
    }, PuckerAndBloatModifier.prototype.processShapes = function(t) {
      var e, i, s, r, a, n, o = this.shapes.length, h = this.amount.v;
      if (0 !== h) for (i = 0; i < o; i += 1) {
        if (n = (a = this.shapes[i]).localShapeCollection, !(!a.shape._mdf && !this._mdf && !t)) for (n.releaseShapes(), a.shape._mdf = true, e = a.shape.paths.shapes, r = a.shape.paths._length, s = 0; s < r; s += 1) n.addShape(this.processPath(e[s], h));
        a.shape.paths = a.localShapeCollection;
      }
      this.dynamicProperties.length || (this._mdf = false);
    };
    var TransformPropertyFactory = (function() {
      var t = [0, 0];
      function e(t2) {
        this._addDynamicProperty(t2), this.elem.addDynamicProperty(t2), this._isDirty = true;
      }
      function i(t2, e2, i2) {
        if (this.elem = t2, this.frameId = -1, this.propType = "transform", this.data = e2, this.v = new Matrix(), this.pre = new Matrix(), this.appliedTransformations = 0, this.initDynamicPropertyContainer(i2 || t2), e2.p && e2.p.s ? (this.px = PropertyFactory.getProp(t2, e2.p.x, 0, 0, this), this.py = PropertyFactory.getProp(t2, e2.p.y, 0, 0, this), e2.p.z && (this.pz = PropertyFactory.getProp(t2, e2.p.z, 0, 0, this))) : this.p = PropertyFactory.getProp(t2, e2.p || { k: [0, 0, 0] }, 1, 0, this), e2.rx) {
          if (this.rx = PropertyFactory.getProp(t2, e2.rx, 0, degToRads, this), this.ry = PropertyFactory.getProp(t2, e2.ry, 0, degToRads, this), this.rz = PropertyFactory.getProp(t2, e2.rz, 0, degToRads, this), e2.or.k[0].ti) {
            var s, r = e2.or.k.length;
            for (s = 0; s < r; s += 1) e2.or.k[s].to = null, e2.or.k[s].ti = null;
          }
          this.or = PropertyFactory.getProp(t2, e2.or, 1, degToRads, this), this.or.sh = true;
        } else this.r = PropertyFactory.getProp(t2, e2.r || { k: 0 }, 0, degToRads, this);
        e2.sk && (this.sk = PropertyFactory.getProp(t2, e2.sk, 0, degToRads, this), this.sa = PropertyFactory.getProp(t2, e2.sa, 0, degToRads, this)), this.a = PropertyFactory.getProp(t2, e2.a || { k: [0, 0, 0] }, 1, 0, this), this.s = PropertyFactory.getProp(t2, e2.s || { k: [100, 100, 100] }, 1, 0.01, this), e2.o ? this.o = PropertyFactory.getProp(t2, e2.o, 0, 0.01, t2) : this.o = { _mdf: false, v: 1 }, this._isDirty = true, this.dynamicProperties.length || this.getValue(true);
      }
      return i.prototype = { applyToMatrix: function(t2) {
        var e2 = this._mdf;
        this.iterateDynamicProperties(), this._mdf = this._mdf || e2, this.a && t2.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]), this.s && t2.scale(this.s.v[0], this.s.v[1], this.s.v[2]), this.sk && t2.skewFromAxis(-this.sk.v, this.sa.v), this.r ? t2.rotate(-this.r.v) : t2.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]), this.data.p.s ? this.data.p.z ? t2.translate(this.px.v, this.py.v, -this.pz.v) : t2.translate(this.px.v, this.py.v, 0) : t2.translate(this.p.v[0], this.p.v[1], -this.p.v[2]);
      }, getValue: function(e2) {
        if (this.elem.globalData.frameId !== this.frameId) {
          if (this._isDirty && (this.precalculateMatrix(), this._isDirty = false), this.iterateDynamicProperties(), this._mdf || e2) {
            var i2;
            if (this.v.cloneFromProps(this.pre.props), this.appliedTransformations < 1 && this.v.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]), this.appliedTransformations < 2 && this.v.scale(this.s.v[0], this.s.v[1], this.s.v[2]), this.sk && this.appliedTransformations < 3 && this.v.skewFromAxis(-this.sk.v, this.sa.v), this.r && this.appliedTransformations < 4 ? this.v.rotate(-this.r.v) : !this.r && this.appliedTransformations < 4 && this.v.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]), this.autoOriented) {
              if (i2 = this.elem.globalData.frameRate, this.p && this.p.keyframes && this.p.getValueAtTime) this.p._caching.lastFrame + this.p.offsetTime <= this.p.keyframes[0].t ? (s = this.p.getValueAtTime((this.p.keyframes[0].t + 0.01) / i2, 0), r = this.p.getValueAtTime(this.p.keyframes[0].t / i2, 0)) : this.p._caching.lastFrame + this.p.offsetTime >= this.p.keyframes[this.p.keyframes.length - 1].t ? (s = this.p.getValueAtTime(this.p.keyframes[this.p.keyframes.length - 1].t / i2, 0), r = this.p.getValueAtTime((this.p.keyframes[this.p.keyframes.length - 1].t - 0.05) / i2, 0)) : (s = this.p.pv, r = this.p.getValueAtTime((this.p._caching.lastFrame + this.p.offsetTime - 0.01) / i2, this.p.offsetTime));
              else if (this.px && this.px.keyframes && this.py.keyframes && this.px.getValueAtTime && this.py.getValueAtTime) {
                var s = [], r = [], a = this.px, n = this.py;
                a._caching.lastFrame + a.offsetTime <= a.keyframes[0].t ? (s[0] = a.getValueAtTime((a.keyframes[0].t + 0.01) / i2, 0), s[1] = n.getValueAtTime((n.keyframes[0].t + 0.01) / i2, 0), r[0] = a.getValueAtTime(a.keyframes[0].t / i2, 0), r[1] = n.getValueAtTime(n.keyframes[0].t / i2, 0)) : a._caching.lastFrame + a.offsetTime >= a.keyframes[a.keyframes.length - 1].t ? (s[0] = a.getValueAtTime(a.keyframes[a.keyframes.length - 1].t / i2, 0), s[1] = n.getValueAtTime(n.keyframes[n.keyframes.length - 1].t / i2, 0), r[0] = a.getValueAtTime((a.keyframes[a.keyframes.length - 1].t - 0.01) / i2, 0), r[1] = n.getValueAtTime((n.keyframes[n.keyframes.length - 1].t - 0.01) / i2, 0)) : (s = [a.pv, n.pv], r[0] = a.getValueAtTime((a._caching.lastFrame + a.offsetTime - 0.01) / i2, a.offsetTime), r[1] = n.getValueAtTime((n._caching.lastFrame + n.offsetTime - 0.01) / i2, n.offsetTime));
              } else s = r = t;
              this.v.rotate(-Math.atan2(s[1] - r[1], s[0] - r[0]));
            }
            this.data.p && this.data.p.s ? this.data.p.z ? this.v.translate(this.px.v, this.py.v, -this.pz.v) : this.v.translate(this.px.v, this.py.v, 0) : this.v.translate(this.p.v[0], this.p.v[1], -this.p.v[2]);
          }
          this.frameId = this.elem.globalData.frameId;
        }
      }, precalculateMatrix: function() {
        if (this.appliedTransformations = 0, this.pre.reset(), !this.a.effectsSequence.length) {
          if (this.pre.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]), this.appliedTransformations = 1, !this.s.effectsSequence.length) {
            if (this.pre.scale(this.s.v[0], this.s.v[1], this.s.v[2]), this.appliedTransformations = 2, this.sk) if (this.sk.effectsSequence.length || this.sa.effectsSequence.length) return;
            else this.pre.skewFromAxis(-this.sk.v, this.sa.v), this.appliedTransformations = 3;
            this.r ? this.r.effectsSequence.length || (this.pre.rotate(-this.r.v), this.appliedTransformations = 4) : this.rz.effectsSequence.length || this.ry.effectsSequence.length || this.rx.effectsSequence.length || this.or.effectsSequence.length || (this.pre.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]), this.appliedTransformations = 4);
          }
        }
      }, autoOrient: function() {
      } }, extendPrototype([DynamicPropertyContainer], i), i.prototype.addDynamicProperty = e, i.prototype._addDynamicProperty = DynamicPropertyContainer.prototype.addDynamicProperty, { getTransformProperty: function(t2, e2, s) {
        return new i(t2, e2, s);
      } };
    })();
    function RepeaterModifier() {
    }
    function RoundCornersModifier() {
    }
    function floatEqual(t, e) {
      return 1e5 * Math.abs(t - e) <= Math.min(Math.abs(t), Math.abs(e));
    }
    function floatZero(t) {
      return 1e-5 >= Math.abs(t);
    }
    function lerp(t, e, i) {
      return t * (1 - i) + e * i;
    }
    function lerpPoint(t, e, i) {
      return [lerp(t[0], e[0], i), lerp(t[1], e[1], i)];
    }
    function quadRoots(t, e, i) {
      if (0 === t) return [];
      var s = e * e - 4 * t * i;
      if (s < 0) return [];
      var r = -e / (2 * t);
      if (0 === s) return [r];
      var a = Math.sqrt(s) / (2 * t);
      return [r - a, r + a];
    }
    function polynomialCoefficients(t, e, i, s) {
      return [-t + 3 * e - 3 * i + s, 3 * t - 6 * e + 3 * i, -3 * t + 3 * e, t];
    }
    function singlePoint(t) {
      return new PolynomialBezier(t, t, t, t, false);
    }
    function PolynomialBezier(t, e, i, s, r) {
      r && pointEqual(t, e) && (e = lerpPoint(t, s, 1 / 3)), r && pointEqual(i, s) && (i = lerpPoint(t, s, 2 / 3));
      var a = polynomialCoefficients(t[0], e[0], i[0], s[0]), n = polynomialCoefficients(t[1], e[1], i[1], s[1]);
      this.a = [a[0], n[0]], this.b = [a[1], n[1]], this.c = [a[2], n[2]], this.d = [a[3], n[3]], this.points = [t, e, i, s];
    }
    function extrema(t, e) {
      var i = t.points[0][e], s = t.points[t.points.length - 1][e];
      if (i > s) {
        var r = s;
        s = i, i = r;
      }
      for (var a = quadRoots(3 * t.a[e], 2 * t.b[e], t.c[e]), n = 0; n < a.length; n += 1) if (a[n] > 0 && a[n] < 1) {
        var o = t.point(a[n])[e];
        o < i ? i = o : o > s && (s = o);
      }
      return { min: i, max: s };
    }
    function intersectData(t, e, i) {
      var s = t.boundingBox();
      return { cx: s.cx, cy: s.cy, width: s.width, height: s.height, bez: t, t: (e + i) / 2, t1: e, t2: i };
    }
    function splitData(t) {
      var e = t.bez.split(0.5);
      return [intersectData(e[0], t.t1, t.t), intersectData(e[1], t.t, t.t2)];
    }
    function boxIntersect(t, e) {
      return 2 * Math.abs(t.cx - e.cx) < t.width + e.width && 2 * Math.abs(t.cy - e.cy) < t.height + e.height;
    }
    function intersectsImpl(t, e, i, s, r, a) {
      if (boxIntersect(t, e)) {
        if (i >= a || t.width <= s && t.height <= s && e.width <= s && e.height <= s) return void r.push([t.t, e.t]);
        var n = splitData(t), o = splitData(e);
        intersectsImpl(n[0], o[0], i + 1, s, r, a), intersectsImpl(n[0], o[1], i + 1, s, r, a), intersectsImpl(n[1], o[0], i + 1, s, r, a), intersectsImpl(n[1], o[1], i + 1, s, r, a);
      }
    }
    function crossProduct(t, e) {
      return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
    }
    function lineIntersection(t, e, i, s) {
      var r = [t[0], t[1], 1], a = [e[0], e[1], 1], n = [i[0], i[1], 1], o = [s[0], s[1], 1], h = crossProduct(crossProduct(r, a), crossProduct(n, o));
      return floatZero(h[2]) ? null : [h[0] / h[2], h[1] / h[2]];
    }
    function polarOffset(t, e, i) {
      return [t[0] + Math.cos(e) * i, t[1] - Math.sin(e) * i];
    }
    function pointDistance(t, e) {
      return Math.hypot(t[0] - e[0], t[1] - e[1]);
    }
    function pointEqual(t, e) {
      return floatEqual(t[0], e[0]) && floatEqual(t[1], e[1]);
    }
    function ZigZagModifier() {
    }
    function setPoint(t, e, i, s, r, a, n) {
      var o = i - Math.PI / 2, h = i + Math.PI / 2, l = e[0] + Math.cos(i) * s * r, p = e[1] - Math.sin(i) * s * r;
      t.setTripleAt(l, p, l + Math.cos(o) * a, p - Math.sin(o) * a, l + Math.cos(h) * n, p - Math.sin(h) * n, t.length());
    }
    function getPerpendicularVector(t, e) {
      var i = [e[0] - t[0], e[1] - t[1]], s = -(0.5 * Math.PI);
      return [Math.cos(s) * i[0] - Math.sin(s) * i[1], Math.sin(s) * i[0] + Math.cos(s) * i[1]];
    }
    function getProjectingAngle(t, e) {
      var i = 0 === e ? t.length() - 1 : e - 1, s = (e + 1) % t.length(), r = getPerpendicularVector(t.v[i], t.v[s]);
      return Math.atan2(0, 1) - Math.atan2(r[1], r[0]);
    }
    function zigZagCorner(t, e, i, s, r, a, n) {
      var o = getProjectingAngle(e, i), h = e.v[i % e._length], l = e.v[0 === i ? e._length - 1 : i - 1], p = e.v[(i + 1) % e._length], f = 2 === a ? Math.sqrt(Math.pow(h[0] - l[0], 2) + Math.pow(h[1] - l[1], 2)) : 0, c = 2 === a ? Math.sqrt(Math.pow(h[0] - p[0], 2) + Math.pow(h[1] - p[1], 2)) : 0;
      setPoint(t, e.v[i % e._length], o, n, s, c / ((r + 1) * 2), f / ((r + 1) * 2), a);
    }
    function zigZagSegment(t, e, i, s, r, a) {
      for (var n = 0; n < s; n += 1) {
        var o = (n + 1) / (s + 1), h = 2 === r ? Math.sqrt(Math.pow(e.points[3][0] - e.points[0][0], 2) + Math.pow(e.points[3][1] - e.points[0][1], 2)) : 0, l = e.normalAngle(o);
        setPoint(t, e.point(o), l, a, i, h / ((s + 1) * 2), h / ((s + 1) * 2), r), a = -a;
      }
      return a;
    }
    function linearOffset(t, e, i) {
      var s = Math.atan2(e[0] - t[0], e[1] - t[1]);
      return [polarOffset(t, s, i), polarOffset(e, s, i)];
    }
    function offsetSegment(t, e) {
      i = (o = linearOffset(t.points[0], t.points[1], e))[0], s = o[1], r = (o = linearOffset(t.points[1], t.points[2], e))[0], a = o[1], n = (o = linearOffset(t.points[2], t.points[3], e))[0];
      var i, s, r, a, n, o, h = o[1], l = lineIntersection(i, s, r, a);
      null === l && (l = s);
      var p = lineIntersection(n, h, r, a);
      return null === p && (p = n), new PolynomialBezier(i, l, p, h);
    }
    function joinLines(t, e, i, s, r) {
      var a = e.points[3], n = i.points[0];
      if (3 === s || pointEqual(a, n)) return a;
      if (2 === s) {
        var o = -e.tangentAngle(1), h = -i.tangentAngle(0) + Math.PI, l = lineIntersection(a, polarOffset(a, o + Math.PI / 2, 100), n, polarOffset(n, o + Math.PI / 2, 100)), p = l ? pointDistance(l, a) : pointDistance(a, n) / 2, f = polarOffset(a, o, 2 * p * roundCorner);
        return t.setXYAt(f[0], f[1], "o", t.length() - 1), f = polarOffset(n, h, 2 * p * roundCorner), t.setTripleAt(n[0], n[1], n[0], n[1], f[0], f[1], t.length()), n;
      }
      var c = pointEqual(a, e.points[2]) ? e.points[0] : e.points[2], m = pointEqual(n, i.points[1]) ? i.points[3] : i.points[1], u = lineIntersection(c, a, n, m);
      return u && pointDistance(u, a) < r ? (t.setTripleAt(u[0], u[1], u[0], u[1], u[0], u[1], t.length()), u) : a;
    }
    function getIntersection(t, e) {
      var i = t.intersections(e);
      return (i.length && floatEqual(i[0][0], 1) && i.shift(), i.length) ? i[0] : null;
    }
    function pruneSegmentIntersection(t, e) {
      var i = t.slice(), s = e.slice(), r = getIntersection(t[t.length - 1], e[0]);
      return (r && (i[t.length - 1] = t[t.length - 1].split(r[0])[0], s[0] = e[0].split(r[1])[1]), t.length > 1 && e.length > 1 && (r = getIntersection(t[0], e[e.length - 1]))) ? [[t[0].split(r[0])[0]], [e[e.length - 1].split(r[1])[1]]] : [i, s];
    }
    function pruneIntersections(t) {
      for (var e, i = 1; i < t.length; i += 1) e = pruneSegmentIntersection(t[i - 1], t[i]), t[i - 1] = e[0], t[i] = e[1];
      return t.length > 1 && (e = pruneSegmentIntersection(t[t.length - 1], t[0]), t[t.length - 1] = e[0], t[0] = e[1]), t;
    }
    function offsetSegmentSplit(t, e) {
      var i, s, r, a, n = t.inflectionPoints();
      if (0 === n.length) return [offsetSegment(t, e)];
      if (1 === n.length || floatEqual(n[1], 1)) return i = (r = t.split(n[0]))[0], s = r[1], [offsetSegment(i, e), offsetSegment(s, e)];
      i = (r = t.split(n[0]))[0];
      var o = (n[1] - n[0]) / (1 - n[0]);
      return a = (r = r[1].split(o))[0], s = r[1], [offsetSegment(i, e), offsetSegment(a, e), offsetSegment(s, e)];
    }
    function OffsetPathModifier() {
    }
    function getFontProperties(t) {
      for (var e = t.fStyle ? t.fStyle.split(" ") : [], i = "normal", s = "normal", r = e.length, a = 0; a < r; a += 1) switch (e[a].toLowerCase()) {
        case "italic":
          s = "italic";
          break;
        case "bold":
          i = "700";
          break;
        case "black":
          i = "900";
          break;
        case "medium":
          i = "500";
          break;
        case "regular":
        case "normal":
          i = "400";
          break;
        case "light":
        case "thin":
          i = "200";
      }
      return { style: s, weight: t.fWeight || i };
    }
    extendPrototype([ShapeModifier], RepeaterModifier), RepeaterModifier.prototype.initModifierProperties = function(t, e) {
      this.getValue = this.processKeys, this.c = PropertyFactory.getProp(t, e.c, 0, null, this), this.o = PropertyFactory.getProp(t, e.o, 0, null, this), this.tr = TransformPropertyFactory.getTransformProperty(t, e.tr, this), this.so = PropertyFactory.getProp(t, e.tr.so, 0, 0.01, this), this.eo = PropertyFactory.getProp(t, e.tr.eo, 0, 0.01, this), this.data = e, this.dynamicProperties.length || this.getValue(true), this._isAnimated = !!this.dynamicProperties.length, this.pMatrix = new Matrix(), this.rMatrix = new Matrix(), this.sMatrix = new Matrix(), this.tMatrix = new Matrix(), this.matrix = new Matrix();
    }, RepeaterModifier.prototype.applyTransforms = function(t, e, i, s, r, a) {
      var n = a ? -1 : 1, o = s.s.v[0] + (1 - s.s.v[0]) * (1 - r), h = s.s.v[1] + (1 - s.s.v[1]) * (1 - r);
      t.translate(s.p.v[0] * n * r, s.p.v[1] * n * r, s.p.v[2]), e.translate(-s.a.v[0], -s.a.v[1], s.a.v[2]), e.rotate(-s.r.v * n * r), e.translate(s.a.v[0], s.a.v[1], s.a.v[2]), i.translate(-s.a.v[0], -s.a.v[1], s.a.v[2]), i.scale(a ? 1 / o : o, a ? 1 / h : h), i.translate(s.a.v[0], s.a.v[1], s.a.v[2]);
    }, RepeaterModifier.prototype.init = function(t, e, i, s) {
      for (this.elem = t, this.arr = e, this.pos = i, this.elemsData = s, this._currentCopies = 0, this._elements = [], this._groups = [], this.frameId = -1, this.initDynamicPropertyContainer(t), this.initModifierProperties(t, e[i]); i > 0; ) i -= 1, this._elements.unshift(e[i]);
      this.dynamicProperties.length ? this.k = true : this.getValue(true);
    }, RepeaterModifier.prototype.resetElements = function(t) {
      var e, i = t.length;
      for (e = 0; e < i; e += 1) t[e]._processed = false, "gr" === t[e].ty && this.resetElements(t[e].it);
    }, RepeaterModifier.prototype.cloneElements = function(t) {
      var e = JSON.parse(JSON.stringify(t));
      return this.resetElements(e), e;
    }, RepeaterModifier.prototype.changeGroupRender = function(t, e) {
      var i, s = t.length;
      for (i = 0; i < s; i += 1) t[i]._render = e, "gr" === t[i].ty && this.changeGroupRender(t[i].it, e);
    }, RepeaterModifier.prototype.processShapes = function(t) {
      var e = false;
      if (this._mdf || t) {
        var i, s, r, a, n, o, h, l, p = Math.ceil(this.c.v);
        if (this._groups.length < p) {
          for (; this._groups.length < p; ) {
            var f = { it: this.cloneElements(this._elements), ty: "gr" };
            f.it.push({ a: { a: 0, ix: 1, k: [0, 0] }, nm: "Transform", o: { a: 0, ix: 7, k: 100 }, p: { a: 0, ix: 2, k: [0, 0] }, r: { a: 1, ix: 6, k: [{ s: 0, e: 0, t: 0 }, { s: 0, e: 0, t: 1 }] }, s: { a: 0, ix: 3, k: [100, 100] }, sa: { a: 0, ix: 5, k: 0 }, sk: { a: 0, ix: 4, k: 0 }, ty: "tr" }), this.arr.splice(0, 0, f), this._groups.splice(0, 0, f), this._currentCopies += 1;
          }
          this.elem.reloadShapes(), e = true;
        }
        for (r = 0, n = 0; r <= this._groups.length - 1; r += 1) {
          if (o = n < p, this._groups[r]._render = o, this.changeGroupRender(this._groups[r].it, o), !o) {
            var c = this.elemsData[r].it, m = c[c.length - 1];
            0 !== m.transform.op.v ? (m.transform.op._mdf = true, m.transform.op.v = 0) : m.transform.op._mdf = false;
          }
          n += 1;
        }
        this._currentCopies = p;
        var u = this.o.v, d = u % 1, g = u > 0 ? Math.floor(u) : Math.ceil(u), y = this.pMatrix.props, v = this.rMatrix.props, b = this.sMatrix.props;
        this.pMatrix.reset(), this.rMatrix.reset(), this.sMatrix.reset(), this.tMatrix.reset(), this.matrix.reset();
        var x = 0;
        if (u > 0) {
          for (; x < g; ) this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, 1, false), x += 1;
          d && (this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, d, false), x += d);
        } else if (u < 0) {
          for (; x > g; ) this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, 1, true), x -= 1;
          d && (this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, -d, true), x -= d);
        }
        for (r = 1 === this.data.m ? 0 : this._currentCopies - 1, a = 1 === this.data.m ? 1 : -1, n = this._currentCopies; n; ) {
          if (l = (s = (i = this.elemsData[r].it)[i.length - 1].transform.mProps.v.props).length, i[i.length - 1].transform.mProps._mdf = true, i[i.length - 1].transform.op._mdf = true, i[i.length - 1].transform.op.v = 1 === this._currentCopies ? this.so.v : this.so.v + (this.eo.v - this.so.v) * (r / (this._currentCopies - 1)), 0 !== x) {
            for ((0 !== r && 1 === a || r !== this._currentCopies - 1 && -1 === a) && this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, 1, false), this.matrix.transform(v[0], v[1], v[2], v[3], v[4], v[5], v[6], v[7], v[8], v[9], v[10], v[11], v[12], v[13], v[14], v[15]), this.matrix.transform(b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7], b[8], b[9], b[10], b[11], b[12], b[13], b[14], b[15]), this.matrix.transform(y[0], y[1], y[2], y[3], y[4], y[5], y[6], y[7], y[8], y[9], y[10], y[11], y[12], y[13], y[14], y[15]), h = 0; h < l; h += 1) s[h] = this.matrix.props[h];
            this.matrix.reset();
          } else for (this.matrix.reset(), h = 0; h < l; h += 1) s[h] = this.matrix.props[h];
          x += 1, n -= 1, r += a;
        }
      } else for (n = this._currentCopies, r = 0, a = 1; n; ) s = (i = this.elemsData[r].it)[i.length - 1].transform.mProps.v.props, i[i.length - 1].transform.mProps._mdf = false, i[i.length - 1].transform.op._mdf = false, n -= 1, r += a;
      return e;
    }, RepeaterModifier.prototype.addShape = function() {
    }, extendPrototype([ShapeModifier], RoundCornersModifier), RoundCornersModifier.prototype.initModifierProperties = function(t, e) {
      this.getValue = this.processKeys, this.rd = PropertyFactory.getProp(t, e.r, 0, null, this), this._isAnimated = !!this.rd.effectsSequence.length;
    }, RoundCornersModifier.prototype.processPath = function(t, e) {
      var i, s, r, a, n, o, h, l, p, f, c, m, u, d = shapePool.newElement();
      d.c = t.c;
      var g = t._length, y = 0;
      for (i = 0; i < g; i += 1) s = t.v[i], a = t.o[i], r = t.i[i], s[0] === a[0] && s[1] === a[1] && s[0] === r[0] && s[1] === r[1] ? 0 !== i && i !== g - 1 || t.c ? (n = 0 === i ? t.v[g - 1] : t.v[i - 1], h = (o = Math.sqrt(Math.pow(s[0] - n[0], 2) + Math.pow(s[1] - n[1], 2))) ? Math.min(o / 2, e) / o : 0, l = m = s[0] + (n[0] - s[0]) * h, p = u = s[1] - (s[1] - n[1]) * h, f = l - (l - s[0]) * roundCorner, c = p - (p - s[1]) * roundCorner, d.setTripleAt(l, p, f, c, m, u, y), y += 1, n = i === g - 1 ? t.v[0] : t.v[i + 1], h = (o = Math.sqrt(Math.pow(s[0] - n[0], 2) + Math.pow(s[1] - n[1], 2))) ? Math.min(o / 2, e) / o : 0, l = f = s[0] + (n[0] - s[0]) * h, p = c = s[1] + (n[1] - s[1]) * h, m = l - (l - s[0]) * roundCorner, u = p - (p - s[1]) * roundCorner, d.setTripleAt(l, p, f, c, m, u, y)) : d.setTripleAt(s[0], s[1], a[0], a[1], r[0], r[1], y) : d.setTripleAt(t.v[i][0], t.v[i][1], t.o[i][0], t.o[i][1], t.i[i][0], t.i[i][1], y), y += 1;
      return d;
    }, RoundCornersModifier.prototype.processShapes = function(t) {
      var e, i, s, r, a, n, o = this.shapes.length, h = this.rd.v;
      if (0 !== h) for (i = 0; i < o; i += 1) {
        if (n = (a = this.shapes[i]).localShapeCollection, !(!a.shape._mdf && !this._mdf && !t)) for (n.releaseShapes(), a.shape._mdf = true, e = a.shape.paths.shapes, r = a.shape.paths._length, s = 0; s < r; s += 1) n.addShape(this.processPath(e[s], h));
        a.shape.paths = a.localShapeCollection;
      }
      this.dynamicProperties.length || (this._mdf = false);
    }, PolynomialBezier.prototype.point = function(t) {
      return [((this.a[0] * t + this.b[0]) * t + this.c[0]) * t + this.d[0], ((this.a[1] * t + this.b[1]) * t + this.c[1]) * t + this.d[1]];
    }, PolynomialBezier.prototype.derivative = function(t) {
      return [(3 * t * this.a[0] + 2 * this.b[0]) * t + this.c[0], (3 * t * this.a[1] + 2 * this.b[1]) * t + this.c[1]];
    }, PolynomialBezier.prototype.tangentAngle = function(t) {
      var e = this.derivative(t);
      return Math.atan2(e[1], e[0]);
    }, PolynomialBezier.prototype.normalAngle = function(t) {
      var e = this.derivative(t);
      return Math.atan2(e[0], e[1]);
    }, PolynomialBezier.prototype.inflectionPoints = function() {
      var t = this.a[1] * this.b[0] - this.a[0] * this.b[1];
      if (floatZero(t)) return [];
      var e = -0.5 * (this.a[1] * this.c[0] - this.a[0] * this.c[1]) / t, i = e * e - 1 / 3 * (this.b[1] * this.c[0] - this.b[0] * this.c[1]) / t;
      if (i < 0) return [];
      var s = Math.sqrt(i);
      return floatZero(s) ? s > 0 && s < 1 ? [e] : [] : [e - s, e + s].filter(function(t2) {
        return t2 > 0 && t2 < 1;
      });
    }, PolynomialBezier.prototype.split = function(t) {
      if (t <= 0) return [singlePoint(this.points[0]), this];
      if (t >= 1) return [this, singlePoint(this.points[this.points.length - 1])];
      var e = lerpPoint(this.points[0], this.points[1], t), i = lerpPoint(this.points[1], this.points[2], t), s = lerpPoint(this.points[2], this.points[3], t), r = lerpPoint(e, i, t), a = lerpPoint(i, s, t), n = lerpPoint(r, a, t);
      return [new PolynomialBezier(this.points[0], e, r, n, true), new PolynomialBezier(n, a, s, this.points[3], true)];
    }, PolynomialBezier.prototype.bounds = function() {
      return { x: extrema(this, 0), y: extrema(this, 1) };
    }, PolynomialBezier.prototype.boundingBox = function() {
      var t = this.bounds();
      return { left: t.x.min, right: t.x.max, top: t.y.min, bottom: t.y.max, width: t.x.max - t.x.min, height: t.y.max - t.y.min, cx: (t.x.max + t.x.min) / 2, cy: (t.y.max + t.y.min) / 2 };
    }, PolynomialBezier.prototype.intersections = function(t, e, i) {
      void 0 === e && (e = 2), void 0 === i && (i = 7);
      var s = [];
      return intersectsImpl(intersectData(this, 0, 1), intersectData(t, 0, 1), 0, e, s, i), s;
    }, PolynomialBezier.shapeSegment = function(t, e) {
      var i = (e + 1) % t.length();
      return new PolynomialBezier(t.v[e], t.o[e], t.i[i], t.v[i], true);
    }, PolynomialBezier.shapeSegmentInverted = function(t, e) {
      var i = (e + 1) % t.length();
      return new PolynomialBezier(t.v[i], t.i[i], t.o[e], t.v[e], true);
    }, extendPrototype([ShapeModifier], ZigZagModifier), ZigZagModifier.prototype.initModifierProperties = function(t, e) {
      this.getValue = this.processKeys, this.amplitude = PropertyFactory.getProp(t, e.s, 0, null, this), this.frequency = PropertyFactory.getProp(t, e.r, 0, null, this), this.pointsType = PropertyFactory.getProp(t, e.pt, 0, null, this), this._isAnimated = 0 !== this.amplitude.effectsSequence.length || 0 !== this.frequency.effectsSequence.length || 0 !== this.pointsType.effectsSequence.length;
    }, ZigZagModifier.prototype.processPath = function(t, e, i, s) {
      var r = t._length, a = shapePool.newElement();
      if (a.c = t.c, t.c || (r -= 1), 0 === r) return a;
      var n = -1, o = PolynomialBezier.shapeSegment(t, 0);
      zigZagCorner(a, t, 0, e, i, s, n);
      for (var h = 0; h < r; h += 1) n = zigZagSegment(a, o, e, i, s, -n), o = h !== r - 1 || t.c ? PolynomialBezier.shapeSegment(t, (h + 1) % r) : null, zigZagCorner(a, t, h + 1, e, i, s, n);
      return a;
    }, ZigZagModifier.prototype.processShapes = function(t) {
      var e, i, s, r, a, n, o = this.shapes.length, h = this.amplitude.v, l = Math.max(0, Math.round(this.frequency.v)), p = this.pointsType.v;
      if (0 !== h) for (i = 0; i < o; i += 1) {
        if (n = (a = this.shapes[i]).localShapeCollection, !(!a.shape._mdf && !this._mdf && !t)) for (n.releaseShapes(), a.shape._mdf = true, e = a.shape.paths.shapes, r = a.shape.paths._length, s = 0; s < r; s += 1) n.addShape(this.processPath(e[s], h, l, p));
        a.shape.paths = a.localShapeCollection;
      }
      this.dynamicProperties.length || (this._mdf = false);
    }, extendPrototype([ShapeModifier], OffsetPathModifier), OffsetPathModifier.prototype.initModifierProperties = function(t, e) {
      this.getValue = this.processKeys, this.amount = PropertyFactory.getProp(t, e.a, 0, null, this), this.miterLimit = PropertyFactory.getProp(t, e.ml, 0, null, this), this.lineJoin = e.lj, this._isAnimated = 0 !== this.amount.effectsSequence.length;
    }, OffsetPathModifier.prototype.processPath = function(t, e, i, s) {
      var r, a, n, o = shapePool.newElement();
      o.c = t.c;
      var h = t.length();
      t.c || (h -= 1);
      var l = [];
      for (r = 0; r < h; r += 1) n = PolynomialBezier.shapeSegment(t, r), l.push(offsetSegmentSplit(n, e));
      if (!t.c) for (r = h - 1; r >= 0; r -= 1) n = PolynomialBezier.shapeSegmentInverted(t, r), l.push(offsetSegmentSplit(n, e));
      l = pruneIntersections(l);
      var p = null, f = null;
      for (r = 0; r < l.length; r += 1) {
        var c = l[r];
        for (f && (p = joinLines(o, f, c[0], i, s)), f = c[c.length - 1], a = 0; a < c.length; a += 1) n = c[a], p && pointEqual(n.points[0], p) ? o.setXYAt(n.points[1][0], n.points[1][1], "o", o.length() - 1) : o.setTripleAt(n.points[0][0], n.points[0][1], n.points[1][0], n.points[1][1], n.points[0][0], n.points[0][1], o.length()), o.setTripleAt(n.points[3][0], n.points[3][1], n.points[3][0], n.points[3][1], n.points[2][0], n.points[2][1], o.length()), p = n.points[3];
      }
      return l.length && joinLines(o, f, l[0][0], i, s), o;
    }, OffsetPathModifier.prototype.processShapes = function(t) {
      var e, i, s, r, a, n, o = this.shapes.length, h = this.amount.v, l = this.miterLimit.v, p = this.lineJoin;
      if (0 !== h) for (i = 0; i < o; i += 1) {
        if (n = (a = this.shapes[i]).localShapeCollection, !(!a.shape._mdf && !this._mdf && !t)) for (n.releaseShapes(), a.shape._mdf = true, e = a.shape.paths.shapes, r = a.shape.paths._length, s = 0; s < r; s += 1) n.addShape(this.processPath(e[s], h, p, l));
        a.shape.paths = a.localShapeCollection;
      }
      this.dynamicProperties.length || (this._mdf = false);
    };
    var FontManager = (function() {
      var t = 5e3, e = { w: 0, size: 0, shapes: [], data: { shapes: [] } }, i = [];
      i = i.concat([2304, 2305, 2306, 2307, 2362, 2363, 2364, 2364, 2366, 2367, 2368, 2369, 2370, 2371, 2372, 2373, 2374, 2375, 2376, 2377, 2378, 2379, 2380, 2381, 2382, 2383, 2387, 2388, 2389, 2390, 2391, 2402, 2403]);
      var s = 127988, r = 917631, a = 917601, n = 917626, o = 65039, h = 8205, l = 127462, p = 127487, f = ["d83cdffb", "d83cdffc", "d83cdffd", "d83cdffe", "d83cdfff"];
      function c(t2) {
        var e2, i2 = t2.split(","), s2 = i2.length, r2 = [];
        for (e2 = 0; e2 < s2; e2 += 1) "sans-serif" !== i2[e2] && "monospace" !== i2[e2] && r2.push(i2[e2]);
        return r2.join(",");
      }
      function m(t2, e2) {
        var i2 = createTag("span");
        i2.setAttribute("aria-hidden", true), i2.style.fontFamily = e2;
        var s2 = createTag("span");
        s2.innerText = "giItT1WQy@!-/#", i2.style.position = "absolute", i2.style.left = "-10000px", i2.style.top = "-10000px", i2.style.fontSize = "300px", i2.style.fontVariant = "normal", i2.style.fontStyle = "normal", i2.style.fontWeight = "normal", i2.style.letterSpacing = "0", i2.appendChild(s2), document.body.appendChild(i2);
        var r2 = s2.offsetWidth;
        return s2.style.fontFamily = c(t2) + ", " + e2, { node: s2, w: r2, parent: i2 };
      }
      function u() {
        var e2, i2, s2, r2 = this.fonts.length, a2 = r2;
        for (e2 = 0; e2 < r2; e2 += 1) this.fonts[e2].loaded ? a2 -= 1 : "n" === this.fonts[e2].fOrigin || 0 === this.fonts[e2].origin ? this.fonts[e2].loaded = true : (i2 = this.fonts[e2].monoCase.node, s2 = this.fonts[e2].monoCase.w, i2.offsetWidth !== s2 ? (a2 -= 1, this.fonts[e2].loaded = true) : (i2 = this.fonts[e2].sansCase.node, s2 = this.fonts[e2].sansCase.w, i2.offsetWidth !== s2 && (a2 -= 1, this.fonts[e2].loaded = true)), this.fonts[e2].loaded && (this.fonts[e2].sansCase.parent.parentNode.removeChild(this.fonts[e2].sansCase.parent), this.fonts[e2].monoCase.parent.parentNode.removeChild(this.fonts[e2].monoCase.parent)));
        0 !== a2 && Date.now() - this.initTime < t ? setTimeout(this.checkLoadedFontsBinded, 20) : setTimeout(this.setIsLoadedBinded, 10);
      }
      function d(t2, e2) {
        var i2, s2 = document.body && e2 ? "svg" : "canvas", r2 = getFontProperties(t2);
        if ("svg" === s2) {
          var a2 = createNS("text");
          a2.style.fontSize = "100px", a2.setAttribute("font-family", t2.fFamily), a2.setAttribute("font-style", r2.style), a2.setAttribute("font-weight", r2.weight), a2.textContent = "1", t2.fClass ? (a2.style.fontFamily = "inherit", a2.setAttribute("class", t2.fClass)) : a2.style.fontFamily = t2.fFamily, e2.appendChild(a2), i2 = a2;
        } else {
          var n2 = new OffscreenCanvas(500, 500).getContext("2d");
          n2.font = r2.style + " " + r2.weight + " 100px " + t2.fFamily, i2 = n2;
        }
        return { measureText: function(t3) {
          return "svg" === s2 ? (i2.textContent = t3, i2.getComputedTextLength()) : i2.measureText(t3).width;
        } };
      }
      function g(t2, e2) {
        if (!t2) {
          this.isLoaded = true;
          return;
        }
        if (this.chars) {
          this.isLoaded = true, this.fonts = t2.list;
          return;
        }
        if (!document.body) {
          this.isLoaded = true, t2.list.forEach(function(t3) {
            t3.helper = d(t3), t3.cache = {};
          }), this.fonts = t2.list;
          return;
        }
        var i2 = t2.list, s2 = i2.length, r2 = s2;
        for (a2 = 0; a2 < s2; a2 += 1) {
          var a2, n2, o2, h2 = true;
          if (i2[a2].loaded = false, i2[a2].monoCase = m(i2[a2].fFamily, "monospace"), i2[a2].sansCase = m(i2[a2].fFamily, "sans-serif"), i2[a2].fPath) {
            if ("p" === i2[a2].fOrigin || 3 === i2[a2].origin) {
              if ((n2 = document.querySelectorAll('style[f-forigin="p"][f-family="' + i2[a2].fFamily + '"], style[f-origin="3"][f-family="' + i2[a2].fFamily + '"]')).length > 0 && (h2 = false), h2) {
                var l2 = createTag("style");
                l2.setAttribute("f-forigin", i2[a2].fOrigin), l2.setAttribute("f-origin", i2[a2].origin), l2.setAttribute("f-family", i2[a2].fFamily), l2.type = "text/css", l2.innerText = "@font-face {font-family: " + i2[a2].fFamily + "; font-style: normal; src: url('" + i2[a2].fPath + "');}", e2.appendChild(l2);
              }
            } else if ("g" === i2[a2].fOrigin || 1 === i2[a2].origin) {
              for (o2 = 0, n2 = document.querySelectorAll('link[f-forigin="g"], link[f-origin="1"]'); o2 < n2.length; o2 += 1) -1 !== n2[o2].href.indexOf(i2[a2].fPath) && (h2 = false);
              if (h2) {
                var p2 = createTag("link");
                p2.setAttribute("f-forigin", i2[a2].fOrigin), p2.setAttribute("f-origin", i2[a2].origin), p2.type = "text/css", p2.rel = "stylesheet", p2.href = i2[a2].fPath, document.body.appendChild(p2);
              }
            } else if ("t" === i2[a2].fOrigin || 2 === i2[a2].origin) {
              for (o2 = 0, n2 = document.querySelectorAll('script[f-forigin="t"], script[f-origin="2"]'); o2 < n2.length; o2 += 1) i2[a2].fPath === n2[o2].src && (h2 = false);
              if (h2) {
                var f2 = createTag("link");
                f2.setAttribute("f-forigin", i2[a2].fOrigin), f2.setAttribute("f-origin", i2[a2].origin), f2.setAttribute("rel", "stylesheet"), f2.setAttribute("href", i2[a2].fPath), e2.appendChild(f2);
              }
            }
          } else i2[a2].loaded = true, r2 -= 1;
          i2[a2].helper = d(i2[a2], e2), i2[a2].cache = {}, this.fonts.push(i2[a2]);
        }
        0 === r2 ? this.isLoaded = true : setTimeout(this.checkLoadedFonts.bind(this), 100);
      }
      function y(t2) {
        if (t2) {
          this.chars || (this.chars = []);
          var e2, i2, s2, r2 = t2.length, a2 = this.chars.length;
          for (e2 = 0; e2 < r2; e2 += 1) {
            for (i2 = 0, s2 = false; i2 < a2; ) this.chars[i2].style === t2[e2].style && this.chars[i2].fFamily === t2[e2].fFamily && this.chars[i2].ch === t2[e2].ch && (s2 = true), i2 += 1;
            s2 || (this.chars.push(t2[e2]), a2 += 1);
          }
        }
      }
      function v(t2, i2, s2) {
        for (var r2 = 0, a2 = this.chars.length; r2 < a2; ) {
          if (this.chars[r2].ch === t2 && this.chars[r2].style === i2 && this.chars[r2].fFamily === s2) return this.chars[r2];
          r2 += 1;
        }
        return ("string" == typeof t2 && 13 !== t2.charCodeAt(0) || !t2) && console && console.warn && !this._warned && (this._warned = true, console.warn("Missing character from exported characters list: ", t2, i2, s2)), e;
      }
      function b(t2, e2, i2) {
        var s2 = this.getFontByName(e2), r2 = t2;
        if (!s2.cache[r2]) {
          var a2 = s2.helper;
          if (" " === t2) {
            var n2 = a2.measureText("|" + t2 + "|"), o2 = a2.measureText("||");
            s2.cache[r2] = (n2 - o2) / 100;
          } else s2.cache[r2] = a2.measureText(t2) / 100;
        }
        return s2.cache[r2] * i2;
      }
      function x(t2) {
        for (var e2 = 0, i2 = this.fonts.length; e2 < i2; ) {
          if (this.fonts[e2].fName === t2) return this.fonts[e2];
          e2 += 1;
        }
        return this.fonts[0];
      }
      function _(t2) {
        var e2 = 0, i2 = t2.charCodeAt(0);
        if (i2 >= 55296 && i2 <= 56319) {
          var s2 = t2.charCodeAt(1);
          s2 >= 56320 && s2 <= 57343 && (e2 = (i2 - 55296) * 1024 + s2 - 56320 + 65536);
        }
        return e2;
      }
      function k(t2) {
        return t2 === h;
      }
      function C(t2) {
        return t2 === o;
      }
      function P(t2) {
        var e2 = _(t2);
        return !!(e2 >= l) && !!(e2 <= p);
      }
      function A(t2) {
        return P(t2.substr(0, 2)) && P(t2.substr(2, 2));
      }
      function w(t2) {
        return -1 !== i.indexOf(t2);
      }
      function S(t2, e2) {
        var i2 = _(t2.substr(e2, 2));
        if (i2 !== s) return false;
        var o2 = 0;
        for (e2 += 2; o2 < 5; ) {
          if ((i2 = _(t2.substr(e2, 2))) < a || i2 > n) return false;
          o2 += 1, e2 += 2;
        }
        return _(t2.substr(e2, 2)) === r;
      }
      function D() {
        this.isLoaded = true;
      }
      var T = function() {
        this.fonts = [], this.chars = null, this.typekitLoaded = 0, this.isLoaded = false, this._warned = false, this.initTime = Date.now(), this.setIsLoadedBinded = this.setIsLoaded.bind(this), this.checkLoadedFontsBinded = this.checkLoadedFonts.bind(this);
      };
      return T.isModifier = function(t2, e2) {
        var i2 = t2.toString(16) + e2.toString(16);
        return -1 !== f.indexOf(i2);
      }, T.isZeroWidthJoiner = k, T.isFlagEmoji = A, T.isRegionalCode = P, T.isCombinedCharacter = w, T.isRegionalFlag = S, T.isVariationSelector = C, T.BLACK_FLAG_CODE_POINT = s, T.prototype = { addChars: y, addFonts: g, getCharData: v, getFontByName: x, measureText: b, checkLoadedFonts: u, setIsLoaded: D }, T;
    })();
    function SlotManager(t) {
      this.animationData = t;
    }
    function slotFactory(t) {
      return new SlotManager(t);
    }
    function RenderableElement() {
    }
    SlotManager.prototype.getProp = function(t) {
      return this.animationData.slots && this.animationData.slots[t.sid] ? Object.assign(t, this.animationData.slots[t.sid].p) : t;
    }, RenderableElement.prototype = { initRenderable: function() {
      this.isInRange = false, this.hidden = false, this.isTransparent = false, this.renderableComponents = [];
    }, addRenderableComponent: function(t) {
      -1 === this.renderableComponents.indexOf(t) && this.renderableComponents.push(t);
    }, removeRenderableComponent: function(t) {
      -1 !== this.renderableComponents.indexOf(t) && this.renderableComponents.splice(this.renderableComponents.indexOf(t), 1);
    }, prepareRenderableFrame: function(t) {
      this.checkLayerLimits(t);
    }, checkTransparency: function() {
      this.finalTransform.mProp.o.v <= 0 ? !this.isTransparent && this.globalData.renderConfig.hideOnTransparent && (this.isTransparent = true, this.hide()) : this.isTransparent && (this.isTransparent = false, this.show());
    }, checkLayerLimits: function(t) {
      this.data.ip - this.data.st <= t && this.data.op - this.data.st > t ? true !== this.isInRange && (this.globalData._mdf = true, this._mdf = true, this.isInRange = true, this.show()) : false !== this.isInRange && (this.globalData._mdf = true, this.isInRange = false, this.hide());
    }, renderRenderable: function() {
      var t, e = this.renderableComponents.length;
      for (t = 0; t < e; t += 1) this.renderableComponents[t].renderFrame(this._isFirstFrame);
    }, sourceRectAtTime: function() {
      return { top: 0, left: 0, width: 100, height: 100 };
    }, getLayerSize: function() {
      return 5 === this.data.ty ? { w: this.data.textData.width, h: this.data.textData.height } : { w: this.data.width, h: this.data.height };
    } };
    var getBlendMode = /* @__PURE__ */ (function() {
      var t = { 0: "source-over", 1: "multiply", 2: "screen", 3: "overlay", 4: "darken", 5: "lighten", 6: "color-dodge", 7: "color-burn", 8: "hard-light", 9: "soft-light", 10: "difference", 11: "exclusion", 12: "hue", 13: "saturation", 14: "color", 15: "luminosity" };
      return function(e) {
        return t[e] || "";
      };
    })();
    function SliderEffect(t, e, i) {
      this.p = PropertyFactory.getProp(e, t.v, 0, 0, i);
    }
    function AngleEffect(t, e, i) {
      this.p = PropertyFactory.getProp(e, t.v, 0, 0, i);
    }
    function ColorEffect(t, e, i) {
      this.p = PropertyFactory.getProp(e, t.v, 1, 0, i);
    }
    function PointEffect(t, e, i) {
      this.p = PropertyFactory.getProp(e, t.v, 1, 0, i);
    }
    function LayerIndexEffect(t, e, i) {
      this.p = PropertyFactory.getProp(e, t.v, 0, 0, i);
    }
    function MaskIndexEffect(t, e, i) {
      this.p = PropertyFactory.getProp(e, t.v, 0, 0, i);
    }
    function CheckboxEffect(t, e, i) {
      this.p = PropertyFactory.getProp(e, t.v, 0, 0, i);
    }
    function NoValueEffect() {
      this.p = {};
    }
    function EffectsManager(t, e) {
      var i, s, r = t.ef || [];
      this.effectElements = [];
      var a = r.length;
      for (i = 0; i < a; i += 1) s = new GroupEffect(r[i], e), this.effectElements.push(s);
    }
    function GroupEffect(t, e) {
      this.init(t, e);
    }
    function BaseElement() {
    }
    function FrameElement() {
    }
    function FootageElement(t, e, i) {
      this.initFrame(), this.initRenderable(), this.assetData = e.getAssetData(t.refId), this.footageData = e.imageLoader.getAsset(this.assetData), this.initBaseData(t, e, i);
    }
    function AudioElement(t, e, i) {
      this.initFrame(), this.initRenderable(), this.assetData = e.getAssetData(t.refId), this.initBaseData(t, e, i), this._isPlaying = false, this._canPlay = false;
      var s = this.globalData.getAssetsPath(this.assetData);
      this.audio = this.globalData.audioController.createAudio(s), this._currentTime = 0, this.globalData.audioController.addAudio(this), this._volumeMultiplier = 1, this._volume = 1, this._previousVolume = null, this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : { _placeholder: true }, this.lv = PropertyFactory.getProp(this, t.au && t.au.lv ? t.au.lv : { k: [100] }, 1, 0.01, this);
    }
    function BaseRenderer() {
    }
    extendPrototype([DynamicPropertyContainer], GroupEffect), GroupEffect.prototype.getValue = GroupEffect.prototype.iterateDynamicProperties, GroupEffect.prototype.init = function(t, e) {
      this.data = t, this.effectElements = [], this.initDynamicPropertyContainer(e);
      var i, s, r = this.data.ef.length, a = this.data.ef;
      for (i = 0; i < r; i += 1) {
        switch (s = null, a[i].ty) {
          case 0:
            s = new SliderEffect(a[i], e, this);
            break;
          case 1:
            s = new AngleEffect(a[i], e, this);
            break;
          case 2:
            s = new ColorEffect(a[i], e, this);
            break;
          case 3:
            s = new PointEffect(a[i], e, this);
            break;
          case 4:
          case 7:
            s = new CheckboxEffect(a[i], e, this);
            break;
          case 10:
            s = new LayerIndexEffect(a[i], e, this);
            break;
          case 11:
            s = new MaskIndexEffect(a[i], e, this);
            break;
          case 5:
            s = new EffectsManager(a[i], e, this);
            break;
          default:
            s = new NoValueEffect(a[i], e, this);
        }
        s && this.effectElements.push(s);
      }
    }, BaseElement.prototype = { checkMasks: function() {
      if (!this.data.hasMask) return false;
      for (var t = 0, e = this.data.masksProperties.length; t < e; ) {
        if ("n" !== this.data.masksProperties[t].mode && false !== this.data.masksProperties[t].cl) return true;
        t += 1;
      }
      return false;
    }, initExpressions: function() {
      var t = getExpressionInterfaces();
      if (t) {
        var e = t("layer"), i = t("effects"), s = t("shape"), r = t("text"), a = t("comp");
        this.layerInterface = e(this), this.data.hasMask && this.maskManager && this.layerInterface.registerMaskInterface(this.maskManager);
        var n = i.createEffectsInterface(this, this.layerInterface);
        this.layerInterface.registerEffectsInterface(n), 0 === this.data.ty || this.data.xt ? this.compInterface = a(this) : 4 === this.data.ty ? (this.layerInterface.shapeInterface = s(this.shapesData, this.itemsData, this.layerInterface), this.layerInterface.content = this.layerInterface.shapeInterface) : 5 === this.data.ty && (this.layerInterface.textInterface = r(this), this.layerInterface.text = this.layerInterface.textInterface);
      }
    }, setBlendMode: function() {
      var t = getBlendMode(this.data.bm);
      (this.baseElement || this.layerElement).style["mix-blend-mode"] = t;
    }, initBaseData: function(t, e, i) {
      this.globalData = e, this.comp = i, this.data = t, this.layerId = createElementID(), this.data.sr || (this.data.sr = 1), this.effectsManager = new EffectsManager(this.data, this, this.dynamicProperties);
    }, getType: function() {
      return this.type;
    }, sourceRectAtTime: function() {
    } }, FrameElement.prototype = { initFrame: function() {
      this._isFirstFrame = false, this.dynamicProperties = [], this._mdf = false;
    }, prepareProperties: function(t, e) {
      var i, s = this.dynamicProperties.length;
      for (i = 0; i < s; i += 1) (e || this._isParent && "transform" === this.dynamicProperties[i].propType) && (this.dynamicProperties[i].getValue(), this.dynamicProperties[i]._mdf && (this.globalData._mdf = true, this._mdf = true));
    }, addDynamicProperty: function(t) {
      -1 === this.dynamicProperties.indexOf(t) && this.dynamicProperties.push(t);
    } }, FootageElement.prototype.prepareFrame = function() {
    }, extendPrototype([RenderableElement, BaseElement, FrameElement], FootageElement), FootageElement.prototype.getBaseElement = function() {
      return null;
    }, FootageElement.prototype.renderFrame = function() {
    }, FootageElement.prototype.destroy = function() {
    }, FootageElement.prototype.initExpressions = function() {
      var t = getExpressionInterfaces();
      if (t) {
        var e = t("footage");
        this.layerInterface = e(this);
      }
    }, FootageElement.prototype.getFootageData = function() {
      return this.footageData;
    }, AudioElement.prototype.prepareFrame = function(t) {
      if (this.prepareRenderableFrame(t, true), this.prepareProperties(t, true), this.tm._placeholder) this._currentTime = t / this.data.sr;
      else {
        var e = this.tm.v;
        this._currentTime = e;
      }
      this._volume = this.lv.v[0];
      var i = this._volume * this._volumeMultiplier;
      this._previousVolume !== i && (this._previousVolume = i, this.audio.volume(i));
    }, extendPrototype([RenderableElement, BaseElement, FrameElement], AudioElement), AudioElement.prototype.renderFrame = function() {
      this.isInRange && this._canPlay && (this._isPlaying ? (!this.audio.playing() || Math.abs(this._currentTime / this.globalData.frameRate - this.audio.seek()) > 0.1) && this.audio.seek(this._currentTime / this.globalData.frameRate) : (this.audio.play(), this.audio.seek(this._currentTime / this.globalData.frameRate), this._isPlaying = true));
    }, AudioElement.prototype.show = function() {
    }, AudioElement.prototype.hide = function() {
      this.audio.pause(), this._isPlaying = false;
    }, AudioElement.prototype.pause = function() {
      this.audio.pause(), this._isPlaying = false, this._canPlay = false;
    }, AudioElement.prototype.resume = function() {
      this._canPlay = true;
    }, AudioElement.prototype.setRate = function(t) {
      this.audio.rate(t);
    }, AudioElement.prototype.volume = function(t) {
      this._volumeMultiplier = t, this._previousVolume = t * this._volume, this.audio.volume(this._previousVolume);
    }, AudioElement.prototype.getBaseElement = function() {
      return null;
    }, AudioElement.prototype.destroy = function() {
    }, AudioElement.prototype.sourceRectAtTime = function() {
    }, AudioElement.prototype.initExpressions = function() {
    }, BaseRenderer.prototype.checkLayers = function(t) {
      var e, i, s = this.layers.length;
      for (this.completeLayers = true, e = s - 1; e >= 0; e -= 1) !this.elements[e] && (i = this.layers[e]).ip - i.st <= t - this.layers[e].st && i.op - i.st > t - this.layers[e].st && this.buildItem(e), this.completeLayers = !!this.elements[e] && this.completeLayers;
      this.checkPendingElements();
    }, BaseRenderer.prototype.createItem = function(t) {
      switch (t.ty) {
        case 2:
          return this.createImage(t);
        case 0:
          return this.createComp(t);
        case 1:
          return this.createSolid(t);
        case 3:
        default:
          return this.createNull(t);
        case 4:
          return this.createShape(t);
        case 5:
          return this.createText(t);
        case 6:
          return this.createAudio(t);
        case 13:
          return this.createCamera(t);
        case 15:
          return this.createFootage(t);
      }
    }, BaseRenderer.prototype.createCamera = function() {
      throw Error("You're using a 3d camera. Try the html renderer.");
    }, BaseRenderer.prototype.createAudio = function(t) {
      return new AudioElement(t, this.globalData, this);
    }, BaseRenderer.prototype.createFootage = function(t) {
      return new FootageElement(t, this.globalData, this);
    }, BaseRenderer.prototype.buildAllItems = function() {
      var t, e = this.layers.length;
      for (t = 0; t < e; t += 1) this.buildItem(t);
      this.checkPendingElements();
    }, BaseRenderer.prototype.includeLayers = function(t) {
      this.completeLayers = false;
      var e, i, s = t.length, r = this.layers.length;
      for (e = 0; e < s; e += 1) for (i = 0; i < r; ) {
        if (this.layers[i].id === t[e].id) {
          this.layers[i] = t[e];
          break;
        }
        i += 1;
      }
    }, BaseRenderer.prototype.setProjectInterface = function(t) {
      this.globalData.projectInterface = t;
    }, BaseRenderer.prototype.initItems = function() {
      this.globalData.progressiveLoad || this.buildAllItems();
    }, BaseRenderer.prototype.buildElementParenting = function(t, e, i) {
      for (var s = this.elements, r = this.layers, a = 0, n = r.length; a < n; ) r[a].ind == e && (s[a] && true !== s[a] ? (i.push(s[a]), s[a].setAsParent(), void 0 !== r[a].parent ? this.buildElementParenting(t, r[a].parent, i) : t.setHierarchy(i)) : (this.buildItem(a), this.addPendingElement(t))), a += 1;
    }, BaseRenderer.prototype.addPendingElement = function(t) {
      this.pendingElements.push(t);
    }, BaseRenderer.prototype.searchExtraCompositions = function(t) {
      var e, i = t.length;
      for (e = 0; e < i; e += 1) if (t[e].xt) {
        var s = this.createComp(t[e]);
        s.initExpressions(), this.globalData.projectInterface.registerComposition(s);
      }
    }, BaseRenderer.prototype.getElementById = function(t) {
      var e, i = this.elements.length;
      for (e = 0; e < i; e += 1) if (this.elements[e].data.ind === t) return this.elements[e];
      return null;
    }, BaseRenderer.prototype.getElementByPath = function(t) {
      var e = t.shift();
      if ("number" == typeof e) i = this.elements[e];
      else {
        var i, s, r = this.elements.length;
        for (s = 0; s < r; s += 1) if (this.elements[s].data.nm === e) {
          i = this.elements[s];
          break;
        }
      }
      return 0 === t.length ? i : i.getElementByPath(t);
    }, BaseRenderer.prototype.setupGlobalData = function(t, e) {
      this.globalData.fontManager = new FontManager(), this.globalData.slotManager = slotFactory(t), this.globalData.fontManager.addChars(t.chars), this.globalData.fontManager.addFonts(t.fonts, e), this.globalData.getAssetData = this.animationItem.getAssetData.bind(this.animationItem), this.globalData.getAssetsPath = this.animationItem.getAssetsPath.bind(this.animationItem), this.globalData.imageLoader = this.animationItem.imagePreloader, this.globalData.audioController = this.animationItem.audioController, this.globalData.frameId = 0, this.globalData.frameRate = t.fr, this.globalData.nm = t.nm, this.globalData.compSize = { w: t.w, h: t.h };
    };
    var effectTypes = { TRANSFORM_EFFECT: "transformEFfect" };
    function TransformElement() {
    }
    function MaskElement(t, e, i) {
      this.data = t, this.element = e, this.globalData = i, this.storedData = [], this.masksProperties = this.data.masksProperties || [], this.maskElement = null;
      var s = this.globalData.defs, r = this.masksProperties ? this.masksProperties.length : 0;
      this.viewData = createSizedArray(r), this.solidPath = "";
      var a = this.masksProperties, n = 0, o = [], h = createElementID(), l = "clipPath", p = "clip-path";
      for (f = 0; f < r; f += 1) if (("a" !== a[f].mode && "n" !== a[f].mode || a[f].inv || 100 !== a[f].o.k || a[f].o.x) && (l = "mask", p = "mask"), ("s" === a[f].mode || "i" === a[f].mode) && 0 === n ? ((u = createNS("rect")).setAttribute("fill", "#ffffff"), u.setAttribute("width", this.element.comp.data.w || 0), u.setAttribute("height", this.element.comp.data.h || 0), o.push(u)) : u = null, c = createNS("path"), "n" === a[f].mode) this.viewData[f] = { op: PropertyFactory.getProp(this.element, a[f].o, 0, 0.01, this.element), prop: ShapePropertyFactory.getShapeProp(this.element, a[f], 3), elem: c, lastPath: "" }, s.appendChild(c);
      else {
        if (n += 1, c.setAttribute("fill", "s" === a[f].mode ? "#000000" : "#ffffff"), c.setAttribute("clip-rule", "nonzero"), 0 !== a[f].x.k ? (l = "mask", p = "mask", y = PropertyFactory.getProp(this.element, a[f].x, 0, null, this.element), v = createElementID(), (d = createNS("filter")).setAttribute("id", v), (g = createNS("feMorphology")).setAttribute("operator", "erode"), g.setAttribute("in", "SourceGraphic"), g.setAttribute("radius", "0"), d.appendChild(g), s.appendChild(d), c.setAttribute("stroke", "s" === a[f].mode ? "#000000" : "#ffffff")) : (g = null, y = null), this.storedData[f] = { elem: c, x: y, expan: g, lastPath: "", lastOperator: "", filterId: v, lastRadius: 0 }, "i" === a[f].mode) {
          var f, c, m, u, d, g, y, v, b = o.length, x = createNS("g");
          for (m = 0; m < b; m += 1) x.appendChild(o[m]);
          var _ = createNS("mask");
          _.setAttribute("mask-type", "alpha"), _.setAttribute("id", h + "_" + n), _.appendChild(c), s.appendChild(_), x.setAttribute("mask", "url(" + getLocationHref() + "#" + h + "_" + n + ")"), o.length = 0, o.push(x);
        } else o.push(c);
        a[f].inv && !this.solidPath && (this.solidPath = this.createLayerSolidPath()), this.viewData[f] = { elem: c, lastPath: "", op: PropertyFactory.getProp(this.element, a[f].o, 0, 0.01, this.element), prop: ShapePropertyFactory.getShapeProp(this.element, a[f], 3), invRect: u }, this.viewData[f].prop.k || this.drawPath(a[f], this.viewData[f].prop.v, this.viewData[f]);
      }
      for (f = 0, this.maskElement = createNS(l), r = o.length; f < r; f += 1) this.maskElement.appendChild(o[f]);
      n > 0 && (this.maskElement.setAttribute("id", h), this.element.maskedElement.setAttribute(p, "url(" + getLocationHref() + "#" + h + ")"), s.appendChild(this.maskElement)), this.viewData.length && this.element.addRenderableComponent(this);
    }
    TransformElement.prototype = { initTransform: function() {
      var t = new Matrix();
      this.finalTransform = { mProp: this.data.ks ? TransformPropertyFactory.getTransformProperty(this, this.data.ks, this) : { o: 0 }, _matMdf: false, _localMatMdf: false, _opMdf: false, mat: t, localMat: t, localOpacity: 1 }, this.data.ao && (this.finalTransform.mProp.autoOriented = true), this.data.ty;
    }, renderTransform: function() {
      if (this.finalTransform._opMdf = this.finalTransform.mProp.o._mdf || this._isFirstFrame, this.finalTransform._matMdf = this.finalTransform.mProp._mdf || this._isFirstFrame, this.hierarchy) {
        var t, e = this.finalTransform.mat, i = 0, s = this.hierarchy.length;
        if (!this.finalTransform._matMdf) for (; i < s; ) {
          if (this.hierarchy[i].finalTransform.mProp._mdf) {
            this.finalTransform._matMdf = true;
            break;
          }
          i += 1;
        }
        if (this.finalTransform._matMdf) for (t = this.finalTransform.mProp.v.props, e.cloneFromProps(t), i = 0; i < s; i += 1) e.multiply(this.hierarchy[i].finalTransform.mProp.v);
      }
      this.finalTransform._matMdf && (this.finalTransform._localMatMdf = this.finalTransform._matMdf), this.finalTransform._opMdf && (this.finalTransform.localOpacity = this.finalTransform.mProp.o.v);
    }, renderLocalTransform: function() {
      if (this.localTransforms) {
        var t = 0, e = this.localTransforms.length;
        if (this.finalTransform._localMatMdf = this.finalTransform._matMdf, !this.finalTransform._localMatMdf || !this.finalTransform._opMdf) for (; t < e; ) this.localTransforms[t]._mdf && (this.finalTransform._localMatMdf = true), this.localTransforms[t]._opMdf && !this.finalTransform._opMdf && (this.finalTransform.localOpacity = this.finalTransform.mProp.o.v, this.finalTransform._opMdf = true), t += 1;
        if (this.finalTransform._localMatMdf) {
          var i = this.finalTransform.localMat;
          for (this.localTransforms[0].matrix.clone(i), t = 1; t < e; t += 1) {
            var s = this.localTransforms[t].matrix;
            i.multiply(s);
          }
          i.multiply(this.finalTransform.mat);
        }
        if (this.finalTransform._opMdf) {
          var r = this.finalTransform.localOpacity;
          for (t = 0; t < e; t += 1) r *= 0.01 * this.localTransforms[t].opacity;
          this.finalTransform.localOpacity = r;
        }
      }
    }, searchEffectTransforms: function() {
      if (this.renderableEffectsManager) {
        var t = this.renderableEffectsManager.getEffects(effectTypes.TRANSFORM_EFFECT);
        if (t.length) {
          this.localTransforms = [], this.finalTransform.localMat = new Matrix();
          var e = 0, i = t.length;
          for (e = 0; e < i; e += 1) this.localTransforms.push(t[e]);
        }
      }
    }, globalToLocal: function(t) {
      var e, i, s = [];
      s.push(this.finalTransform);
      for (var r = true, a = this.comp; r; ) a.finalTransform ? (a.data.hasMask && s.splice(0, 0, a.finalTransform), a = a.comp) : r = false;
      var n = s.length;
      for (e = 0; e < n; e += 1) i = s[e].mat.applyToPointArray(0, 0, 0), t = [t[0] - i[0], t[1] - i[1], 0];
      return t;
    }, mHelper: new Matrix() }, MaskElement.prototype.getMaskProperty = function(t) {
      return this.viewData[t].prop;
    }, MaskElement.prototype.renderFrame = function(t) {
      var e, i = this.element.finalTransform.mat, s = this.masksProperties.length;
      for (e = 0; e < s; e += 1) if ((this.viewData[e].prop._mdf || t) && this.drawPath(this.masksProperties[e], this.viewData[e].prop.v, this.viewData[e]), (this.viewData[e].op._mdf || t) && this.viewData[e].elem.setAttribute("fill-opacity", this.viewData[e].op.v), "n" !== this.masksProperties[e].mode && (this.viewData[e].invRect && (this.element.finalTransform.mProp._mdf || t) && this.viewData[e].invRect.setAttribute("transform", i.getInverseMatrix().to2dCSS()), this.storedData[e].x && (this.storedData[e].x._mdf || t))) {
        var r = this.storedData[e].expan;
        this.storedData[e].x.v < 0 ? ("erode" !== this.storedData[e].lastOperator && (this.storedData[e].lastOperator = "erode", this.storedData[e].elem.setAttribute("filter", "url(" + getLocationHref() + "#" + this.storedData[e].filterId + ")")), r.setAttribute("radius", -this.storedData[e].x.v)) : ("dilate" !== this.storedData[e].lastOperator && (this.storedData[e].lastOperator = "dilate", this.storedData[e].elem.setAttribute("filter", null)), this.storedData[e].elem.setAttribute("stroke-width", 2 * this.storedData[e].x.v));
      }
    }, MaskElement.prototype.getMaskelement = function() {
      return this.maskElement;
    }, MaskElement.prototype.createLayerSolidPath = function() {
      var t = "M0,0 ";
      return t + (" h" + this.globalData.compSize.w + " v" + this.globalData.compSize.h + " h-" + this.globalData.compSize.w + (" v-" + this.globalData.compSize.h) + " ");
    }, MaskElement.prototype.drawPath = function(t, e, i) {
      var s, r, a = " M" + e.v[0][0] + "," + e.v[0][1];
      for (s = 1, r = e._length; s < r; s += 1) a += " C" + e.o[s - 1][0] + "," + e.o[s - 1][1] + " " + e.i[s][0] + "," + e.i[s][1] + " " + e.v[s][0] + "," + e.v[s][1];
      if (e.c && r > 1 && (a += " C" + e.o[s - 1][0] + "," + e.o[s - 1][1] + " " + e.i[0][0] + "," + e.i[0][1] + " " + e.v[0][0] + "," + e.v[0][1]), i.lastPath !== a) {
        var n = "";
        i.elem && (e.c && (n = t.inv ? this.solidPath + a : a), i.elem.setAttribute("d", n)), i.lastPath = a;
      }
    }, MaskElement.prototype.destroy = function() {
      this.element = null, this.globalData = null, this.maskElement = null, this.data = null, this.masksProperties = null;
    };
    var filtersFactory = (function() {
      var t = {};
      function e() {
        var t2 = createNS("feColorMatrix");
        return t2.setAttribute("type", "matrix"), t2.setAttribute("color-interpolation-filters", "sRGB"), t2.setAttribute("values", "0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 1 1"), t2;
      }
      return t.createFilter = function t2(t2, e2) {
        var i = createNS("filter");
        return i.setAttribute("id", t2), true !== e2 && (i.setAttribute("filterUnits", "objectBoundingBox"), i.setAttribute("x", "0%"), i.setAttribute("y", "0%"), i.setAttribute("width", "100%"), i.setAttribute("height", "100%")), i;
      }, t.createAlphaToLuminanceFilter = e, t;
    })(), featureSupport = (function() {
      var t = { maskType: true, svgLumaHidden: true, offscreenCanvas: "undefined" != typeof OffscreenCanvas };
      return (/MSIE 10/i.test(navigator.userAgent) || /MSIE 9/i.test(navigator.userAgent) || /rv:11.0/i.test(navigator.userAgent) || /Edge\/\d./i.test(navigator.userAgent)) && (t.maskType = false), /firefox/i.test(navigator.userAgent) && (t.svgLumaHidden = false), t;
    })(), registeredEffects$1 = {}, idPrefix = "filter_result_";
    function SVGEffects(t) {
      var e, i, s = "SourceGraphic", r = t.data.ef ? t.data.ef.length : 0, a = createElementID(), n = filtersFactory.createFilter(a, true), o = 0;
      for (e = 0, this.filters = []; e < r; e += 1) {
        i = null;
        var h = t.data.ef[e].ty;
        registeredEffects$1[h] && (i = new registeredEffects$1[h].effect(n, t.effectsManager.effectElements[e], t, idPrefix + o, s), s = idPrefix + o, registeredEffects$1[h].countsAsEffect && (o += 1)), i && this.filters.push(i);
      }
      o && (t.globalData.defs.appendChild(n), t.layerElement.setAttribute("filter", "url(" + getLocationHref() + "#" + a + ")")), this.filters.length && t.addRenderableComponent(this);
    }
    function registerEffect$1(t, e, i) {
      registeredEffects$1[t] = { effect: e, countsAsEffect: i };
    }
    function SVGBaseElement() {
    }
    function HierarchyElement() {
    }
    function RenderableDOMElement() {
    }
    function IImageElement(t, e, i) {
      this.assetData = e.getAssetData(t.refId), this.assetData && this.assetData.sid && (this.assetData = e.slotManager.getProp(this.assetData)), this.initElement(t, e, i), this.sourceRect = { top: 0, left: 0, width: this.assetData.w, height: this.assetData.h };
    }
    function ProcessedElement(t, e) {
      this.elem = t, this.pos = e;
    }
    function IShapeElement() {
    }
    SVGEffects.prototype.renderFrame = function(t) {
      var e, i = this.filters.length;
      for (e = 0; e < i; e += 1) this.filters[e].renderFrame(t);
    }, SVGEffects.prototype.getEffects = function(t) {
      var e, i = this.filters.length, s = [];
      for (e = 0; e < i; e += 1) this.filters[e].type === t && s.push(this.filters[e]);
      return s;
    }, SVGBaseElement.prototype = { initRendererElement: function() {
      this.layerElement = createNS("g");
    }, createContainerElements: function() {
      this.matteElement = createNS("g"), this.transformedElement = this.layerElement, this.maskedElement = this.layerElement, this._sizeChanged = false;
      var t = null;
      if (this.data.td) {
        this.matteMasks = {};
        var e = createNS("g");
        e.setAttribute("id", this.layerId), e.appendChild(this.layerElement), t = e, this.globalData.defs.appendChild(e);
      } else this.data.tt ? (this.matteElement.appendChild(this.layerElement), t = this.matteElement, this.baseElement = this.matteElement) : this.baseElement = this.layerElement;
      if (this.data.ln && this.layerElement.setAttribute("id", this.data.ln), this.data.cl && this.layerElement.setAttribute("class", this.data.cl), 0 === this.data.ty && !this.data.hd) {
        var i = createNS("clipPath"), s = createNS("path");
        s.setAttribute("d", "M0,0 L" + this.data.w + ",0 L" + this.data.w + "," + this.data.h + " L0," + this.data.h + "z");
        var r = createElementID();
        if (i.setAttribute("id", r), i.appendChild(s), this.globalData.defs.appendChild(i), this.checkMasks()) {
          var a = createNS("g");
          a.setAttribute("clip-path", "url(" + getLocationHref() + "#" + r + ")"), a.appendChild(this.layerElement), this.transformedElement = a, t ? t.appendChild(this.transformedElement) : this.baseElement = this.transformedElement;
        } else this.layerElement.setAttribute("clip-path", "url(" + getLocationHref() + "#" + r + ")");
      }
      0 !== this.data.bm && this.setBlendMode();
    }, renderElement: function() {
      this.finalTransform._localMatMdf && this.transformedElement.setAttribute("transform", this.finalTransform.localMat.to2dCSS()), this.finalTransform._opMdf && this.transformedElement.setAttribute("opacity", this.finalTransform.localOpacity);
    }, destroyBaseElement: function() {
      this.layerElement = null, this.matteElement = null, this.maskManager.destroy();
    }, getBaseElement: function() {
      return this.data.hd ? null : this.baseElement;
    }, createRenderableComponents: function() {
      this.maskManager = new MaskElement(this.data, this, this.globalData), this.renderableEffectsManager = new SVGEffects(this), this.searchEffectTransforms();
    }, getMatte: function(t) {
      if (this.matteMasks || (this.matteMasks = {}), !this.matteMasks[t]) {
        var e, i, s, r, a = this.layerId + "_" + t;
        if (1 === t || 3 === t) {
          var n = createNS("mask");
          n.setAttribute("id", a), n.setAttribute("mask-type", 3 === t ? "luminance" : "alpha"), (s = createNS("use")).setAttributeNS("http://www.w3.org/1999/xlink", "href", "#" + this.layerId), n.appendChild(s), this.globalData.defs.appendChild(n), featureSupport.maskType || 1 !== t || (n.setAttribute("mask-type", "luminance"), e = createElementID(), i = filtersFactory.createFilter(e), this.globalData.defs.appendChild(i), i.appendChild(filtersFactory.createAlphaToLuminanceFilter()), (r = createNS("g")).appendChild(s), n.appendChild(r), r.setAttribute("filter", "url(" + getLocationHref() + "#" + e + ")"));
        } else if (2 === t) {
          var o = createNS("mask");
          o.setAttribute("id", a), o.setAttribute("mask-type", "alpha");
          var h = createNS("g");
          o.appendChild(h), e = createElementID(), i = filtersFactory.createFilter(e);
          var l = createNS("feComponentTransfer");
          l.setAttribute("in", "SourceGraphic"), i.appendChild(l);
          var p = createNS("feFuncA");
          p.setAttribute("type", "table"), p.setAttribute("tableValues", "1.0 0.0"), l.appendChild(p), this.globalData.defs.appendChild(i);
          var f = createNS("rect");
          f.setAttribute("width", this.comp.data.w), f.setAttribute("height", this.comp.data.h), f.setAttribute("x", "0"), f.setAttribute("y", "0"), f.setAttribute("fill", "#ffffff"), f.setAttribute("opacity", "0"), h.setAttribute("filter", "url(" + getLocationHref() + "#" + e + ")"), h.appendChild(f), (s = createNS("use")).setAttributeNS("http://www.w3.org/1999/xlink", "href", "#" + this.layerId), h.appendChild(s), featureSupport.maskType || (o.setAttribute("mask-type", "luminance"), i.appendChild(filtersFactory.createAlphaToLuminanceFilter()), r = createNS("g"), h.appendChild(f), r.appendChild(this.layerElement), h.appendChild(r)), this.globalData.defs.appendChild(o);
        }
        this.matteMasks[t] = a;
      }
      return this.matteMasks[t];
    }, setMatte: function(t) {
      this.matteElement && this.matteElement.setAttribute("mask", "url(" + getLocationHref() + "#" + t + ")");
    } }, HierarchyElement.prototype = { initHierarchy: function() {
      this.hierarchy = [], this._isParent = false, this.checkParenting();
    }, setHierarchy: function(t) {
      this.hierarchy = t;
    }, setAsParent: function() {
      this._isParent = true;
    }, checkParenting: function() {
      void 0 !== this.data.parent && this.comp.buildElementParenting(this, this.data.parent, []);
    } }, (function() {
      extendPrototype([RenderableElement, createProxyFunction({ initElement: function(t, e, i) {
        this.initFrame(), this.initBaseData(t, e, i), this.initTransform(t, e, i), this.initHierarchy(), this.initRenderable(), this.initRendererElement(), this.createContainerElements(), this.createRenderableComponents(), this.createContent(), this.hide();
      }, hide: function() {
        this.hidden || this.isInRange && !this.isTransparent || ((this.baseElement || this.layerElement).style.display = "none", this.hidden = true);
      }, show: function() {
        this.isInRange && !this.isTransparent && (this.data.hd || ((this.baseElement || this.layerElement).style.display = "block"), this.hidden = false, this._isFirstFrame = true);
      }, renderFrame: function() {
        this.data.hd || this.hidden || (this.renderTransform(), this.renderRenderable(), this.renderLocalTransform(), this.renderElement(), this.renderInnerContent(), this._isFirstFrame && (this._isFirstFrame = false));
      }, renderInnerContent: function() {
      }, prepareFrame: function(t) {
        this._mdf = false, this.prepareRenderableFrame(t), this.prepareProperties(t, this.isInRange), this.checkTransparency();
      }, destroy: function() {
        this.innerElem = null, this.destroyBaseElement();
      } })], RenderableDOMElement);
    })(), extendPrototype([BaseElement, TransformElement, SVGBaseElement, HierarchyElement, FrameElement, RenderableDOMElement], IImageElement), IImageElement.prototype.createContent = function() {
      var t = this.globalData.getAssetsPath(this.assetData);
      this.innerElem = createNS("image"), this.innerElem.setAttribute("width", this.assetData.w + "px"), this.innerElem.setAttribute("height", this.assetData.h + "px"), this.innerElem.setAttribute("preserveAspectRatio", this.assetData.pr || this.globalData.renderConfig.imagePreserveAspectRatio), this.innerElem.setAttributeNS("http://www.w3.org/1999/xlink", "href", t), this.layerElement.appendChild(this.innerElem);
    }, IImageElement.prototype.sourceRectAtTime = function() {
      return this.sourceRect;
    }, IShapeElement.prototype = { addShapeToModifiers: function(t) {
      var e, i = this.shapeModifiers.length;
      for (e = 0; e < i; e += 1) this.shapeModifiers[e].addShape(t);
    }, isShapeInAnimatedModifiers: function(t) {
      for (var e = 0, i = this.shapeModifiers.length; e < i; ) if (this.shapeModifiers[e].isAnimatedWithShape(t)) return true;
      return false;
    }, renderModifiers: function() {
      if (this.shapeModifiers.length) {
        var t, e = this.shapes.length;
        for (t = 0; t < e; t += 1) this.shapes[t].sh.reset();
        for (e = this.shapeModifiers.length, t = e - 1; t >= 0 && !this.shapeModifiers[t].processShapes(this._isFirstFrame); t -= 1) ;
      }
    }, searchProcessedElement: function(t) {
      for (var e = this.processedElements, i = 0, s = e.length; i < s; ) {
        if (e[i].elem === t) return e[i].pos;
        i += 1;
      }
      return 0;
    }, addProcessedElement: function(t, e) {
      for (var i = this.processedElements, s = i.length; s; ) if (i[s -= 1].elem === t) {
        i[s].pos = e;
        return;
      }
      i.push(new ProcessedElement(t, e));
    }, prepareFrame: function(t) {
      this.prepareRenderableFrame(t), this.prepareProperties(t, this.isInRange);
    } };
    var lineCapEnum = { 1: "butt", 2: "round", 3: "square" }, lineJoinEnum = { 1: "miter", 2: "round", 3: "bevel" };
    function SVGShapeData(t, e, i) {
      this.caches = [], this.styles = [], this.transformers = t, this.lStr = "", this.sh = i, this.lvl = e, this._isAnimated = !!i.k;
      for (var s = 0, r = t.length; s < r; ) {
        if (t[s].mProps.dynamicProperties.length) {
          this._isAnimated = true;
          break;
        }
        s += 1;
      }
    }
    function SVGStyleData(t, e) {
      this.data = t, this.type = t.ty, this.d = "", this.lvl = e, this._mdf = false, this.closed = true === t.hd, this.pElem = createNS("path"), this.msElem = null;
    }
    function DashProperty(t, e, i, s) {
      this.elem = t, this.frameId = -1, this.dataProps = createSizedArray(e.length), this.renderer = i, this.k = false, this.dashStr = "", this.dashArray = createTypedArray("float32", e.length ? e.length - 1 : 0), this.dashoffset = createTypedArray("float32", 1), this.initDynamicPropertyContainer(s);
      var r, a, n = e.length || 0;
      for (r = 0; r < n; r += 1) a = PropertyFactory.getProp(t, e[r].v, 0, 0, this), this.k = a.k || this.k, this.dataProps[r] = { n: e[r].n, p: a };
      this.k || this.getValue(true), this._isAnimated = this.k;
    }
    function SVGStrokeStyleData(t, e, i) {
      this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.o = PropertyFactory.getProp(t, e.o, 0, 0.01, this), this.w = PropertyFactory.getProp(t, e.w, 0, null, this), this.d = new DashProperty(t, e.d || {}, "svg", this), this.c = PropertyFactory.getProp(t, e.c, 1, 255, this), this.style = i, this._isAnimated = !!this._isAnimated;
    }
    function SVGFillStyleData(t, e, i) {
      this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.o = PropertyFactory.getProp(t, e.o, 0, 0.01, this), this.c = PropertyFactory.getProp(t, e.c, 1, 255, this), this.style = i;
    }
    function SVGNoStyleData(t, e, i) {
      this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.style = i;
    }
    function GradientProperty(t, e, i) {
      this.data = e, this.c = createTypedArray("uint8c", 4 * e.p);
      var s = e.k.k[0].s ? e.k.k[0].s.length - 4 * e.p : e.k.k.length - 4 * e.p;
      this.o = createTypedArray("float32", s), this._cmdf = false, this._omdf = false, this._collapsable = this.checkCollapsable(), this._hasOpacity = s, this.initDynamicPropertyContainer(i), this.prop = PropertyFactory.getProp(t, e.k, 1, null, this), this.k = this.prop.k, this.getValue(true);
    }
    function SVGGradientFillStyleData(t, e, i) {
      this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.initGradientData(t, e, i);
    }
    function SVGGradientStrokeStyleData(t, e, i) {
      this.initDynamicPropertyContainer(t), this.getValue = this.iterateDynamicProperties, this.w = PropertyFactory.getProp(t, e.w, 0, null, this), this.d = new DashProperty(t, e.d || {}, "svg", this), this.initGradientData(t, e, i), this._isAnimated = !!this._isAnimated;
    }
    function ShapeGroupData() {
      this.it = [], this.prevViewData = [], this.gr = createNS("g");
    }
    function SVGTransformData(t, e, i) {
      this.transform = { mProps: t, op: e, container: i }, this.elements = [], this._isAnimated = this.transform.mProps.dynamicProperties.length || this.transform.op.effectsSequence.length;
    }
    SVGShapeData.prototype.setAsAnimated = function() {
      this._isAnimated = true;
    }, SVGStyleData.prototype.reset = function() {
      this.d = "", this._mdf = false;
    }, DashProperty.prototype.getValue = function(t) {
      if ((this.elem.globalData.frameId !== this.frameId || t) && (this.frameId = this.elem.globalData.frameId, this.iterateDynamicProperties(), this._mdf = this._mdf || t, this._mdf)) {
        var e = 0, i = this.dataProps.length;
        for ("svg" === this.renderer && (this.dashStr = ""), e = 0; e < i; e += 1) "o" !== this.dataProps[e].n ? "svg" === this.renderer ? this.dashStr += " " + this.dataProps[e].p.v : this.dashArray[e] = this.dataProps[e].p.v : this.dashoffset[0] = this.dataProps[e].p.v;
      }
    }, extendPrototype([DynamicPropertyContainer], DashProperty), extendPrototype([DynamicPropertyContainer], SVGStrokeStyleData), extendPrototype([DynamicPropertyContainer], SVGFillStyleData), extendPrototype([DynamicPropertyContainer], SVGNoStyleData), GradientProperty.prototype.comparePoints = function(t, e) {
      for (var i = 0, s = this.o.length / 2; i < s; ) {
        if (Math.abs(t[4 * i] - t[4 * e + 2 * i]) > 0.01) return false;
        i += 1;
      }
      return true;
    }, GradientProperty.prototype.checkCollapsable = function() {
      if (this.o.length / 2 != this.c.length / 4) return false;
      if (this.data.k.k[0].s) for (var t = 0, e = this.data.k.k.length; t < e; ) {
        if (!this.comparePoints(this.data.k.k[t].s, this.data.p)) return false;
        t += 1;
      }
      else if (!this.comparePoints(this.data.k.k, this.data.p)) return false;
      return true;
    }, GradientProperty.prototype.getValue = function(t) {
      if (this.prop.getValue(), this._mdf = false, this._cmdf = false, this._omdf = false, this.prop._mdf || t) {
        var e, i, s, r = 4 * this.data.p;
        for (e = 0; e < r; e += 1) i = e % 4 == 0 ? 100 : 255, s = Math.round(this.prop.v[e] * i), this.c[e] !== s && (this.c[e] = s, this._cmdf = !t);
        if (this.o.length) for (r = this.prop.v.length, e = 4 * this.data.p; e < r; e += 1) i = e % 2 == 0 ? 100 : 1, s = e % 2 == 0 ? Math.round(100 * this.prop.v[e]) : this.prop.v[e], this.o[e - 4 * this.data.p] !== s && (this.o[e - 4 * this.data.p] = s, this._omdf = !t);
        this._mdf = !t;
      }
    }, extendPrototype([DynamicPropertyContainer], GradientProperty), SVGGradientFillStyleData.prototype.initGradientData = function(t, e, i) {
      this.o = PropertyFactory.getProp(t, e.o, 0, 0.01, this), this.s = PropertyFactory.getProp(t, e.s, 1, null, this), this.e = PropertyFactory.getProp(t, e.e, 1, null, this), this.h = PropertyFactory.getProp(t, e.h || { k: 0 }, 0, 0.01, this), this.a = PropertyFactory.getProp(t, e.a || { k: 0 }, 0, degToRads, this), this.g = new GradientProperty(t, e.g, this), this.style = i, this.stops = [], this.setGradientData(i.pElem, e), this.setGradientOpacity(e, i), this._isAnimated = !!this._isAnimated;
    }, SVGGradientFillStyleData.prototype.setGradientData = function(t, e) {
      var i, s, r, a = createElementID(), n = createNS(1 === e.t ? "linearGradient" : "radialGradient");
      n.setAttribute("id", a), n.setAttribute("spreadMethod", "pad"), n.setAttribute("gradientUnits", "userSpaceOnUse");
      var o = [];
      for (s = 0, r = 4 * e.g.p; s < r; s += 4) i = createNS("stop"), n.appendChild(i), o.push(i);
      t.setAttribute("gf" === e.ty ? "fill" : "stroke", "url(" + getLocationHref() + "#" + a + ")"), this.gf = n, this.cst = o;
    }, SVGGradientFillStyleData.prototype.setGradientOpacity = function(t, e) {
      if (this.g._hasOpacity && !this.g._collapsable) {
        var i, s, r, a = createNS("mask"), n = createNS("path");
        a.appendChild(n);
        var o = createElementID(), h = createElementID();
        a.setAttribute("id", h);
        var l = createNS(1 === t.t ? "linearGradient" : "radialGradient");
        l.setAttribute("id", o), l.setAttribute("spreadMethod", "pad"), l.setAttribute("gradientUnits", "userSpaceOnUse"), r = t.g.k.k[0].s ? t.g.k.k[0].s.length : t.g.k.k.length;
        var p = this.stops;
        for (s = 4 * t.g.p; s < r; s += 2) (i = createNS("stop")).setAttribute("stop-color", "rgb(255,255,255)"), l.appendChild(i), p.push(i);
        n.setAttribute("gf" === t.ty ? "fill" : "stroke", "url(" + getLocationHref() + "#" + o + ")"), "gs" === t.ty && (n.setAttribute("stroke-linecap", lineCapEnum[t.lc || 2]), n.setAttribute("stroke-linejoin", lineJoinEnum[t.lj || 2]), 1 === t.lj && n.setAttribute("stroke-miterlimit", t.ml)), this.of = l, this.ms = a, this.ost = p, this.maskId = h, e.msElem = n;
      }
    }, extendPrototype([DynamicPropertyContainer], SVGGradientFillStyleData), extendPrototype([SVGGradientFillStyleData, DynamicPropertyContainer], SVGGradientStrokeStyleData);
    var buildShapeString = function(t, e, i, s) {
      if (0 === e) return "";
      var r, a = t.o, n = t.i, o = t.v, h = " M" + s.applyToPointStringified(o[0][0], o[0][1]);
      for (r = 1; r < e; r += 1) h += " C" + s.applyToPointStringified(a[r - 1][0], a[r - 1][1]) + " " + s.applyToPointStringified(n[r][0], n[r][1]) + " " + s.applyToPointStringified(o[r][0], o[r][1]);
      return i && e && (h += " C" + s.applyToPointStringified(a[r - 1][0], a[r - 1][1]) + " " + s.applyToPointStringified(n[0][0], n[0][1]) + " " + s.applyToPointStringified(o[0][0], o[0][1]) + "z"), h;
    }, SVGElementsRenderer = (function() {
      var t = new Matrix(), e = new Matrix();
      function i(t2, e2, i2) {
        (i2 || e2.transform.op._mdf) && e2.transform.container.setAttribute("opacity", e2.transform.op.v), (i2 || e2.transform.mProps._mdf) && e2.transform.container.setAttribute("transform", e2.transform.mProps.v.to2dCSS());
      }
      function s() {
      }
      function r(i2, s2, r2) {
        var a2, n2, o2, h2, l, p, f, c, m, u, d = s2.styles.length, g = s2.lvl;
        for (p = 0; p < d; p += 1) {
          if (h2 = s2.sh._mdf || r2, s2.styles[p].lvl < g) {
            for (c = e.reset(), m = g - s2.styles[p].lvl, u = s2.transformers.length - 1; !h2 && m > 0; ) h2 = s2.transformers[u].mProps._mdf || h2, m -= 1, u -= 1;
            if (h2) for (m = g - s2.styles[p].lvl, u = s2.transformers.length - 1; m > 0; ) c.multiply(s2.transformers[u].mProps.v), m -= 1, u -= 1;
          } else c = t;
          if (n2 = (f = s2.sh.paths)._length, h2) {
            for (a2 = 0, o2 = ""; a2 < n2; a2 += 1) (l = f.shapes[a2]) && l._length && (o2 += buildShapeString(l, l._length, l.c, c));
            s2.caches[p] = o2;
          } else o2 = s2.caches[p];
          s2.styles[p].d += true === i2.hd ? "" : o2, s2.styles[p]._mdf = h2 || s2.styles[p]._mdf;
        }
      }
      function a(t2, e2, i2) {
        var s2 = e2.style;
        (e2.c._mdf || i2) && s2.pElem.setAttribute("fill", "rgb(" + bmFloor(e2.c.v[0]) + "," + bmFloor(e2.c.v[1]) + "," + bmFloor(e2.c.v[2]) + ")"), (e2.o._mdf || i2) && s2.pElem.setAttribute("fill-opacity", e2.o.v);
      }
      function n(t2, e2, i2) {
        o(t2, e2, i2), h(t2, e2, i2);
      }
      function o(t2, e2, i2) {
        var s2, r2, a2, n2, o2, h2 = e2.gf, l = e2.g._hasOpacity, p = e2.s.v, f = e2.e.v;
        if (e2.o._mdf || i2) {
          var c = "gf" === t2.ty ? "fill-opacity" : "stroke-opacity";
          e2.style.pElem.setAttribute(c, e2.o.v);
        }
        if (e2.s._mdf || i2) {
          var m = 1 === t2.t ? "x1" : "cx", u = "x1" === m ? "y1" : "cy";
          h2.setAttribute(m, p[0]), h2.setAttribute(u, p[1]), l && !e2.g._collapsable && (e2.of.setAttribute(m, p[0]), e2.of.setAttribute(u, p[1]));
        }
        if (e2.g._cmdf || i2) {
          s2 = e2.cst;
          var d = e2.g.c;
          for (r2 = 0, a2 = s2.length; r2 < a2; r2 += 1) (n2 = s2[r2]).setAttribute("offset", d[4 * r2] + "%"), n2.setAttribute("stop-color", "rgb(" + d[4 * r2 + 1] + "," + d[4 * r2 + 2] + "," + d[4 * r2 + 3] + ")");
        }
        if (l && (e2.g._omdf || i2)) {
          var g = e2.g.o;
          for (r2 = 0, a2 = (s2 = e2.g._collapsable ? e2.cst : e2.ost).length; r2 < a2; r2 += 1) n2 = s2[r2], e2.g._collapsable || n2.setAttribute("offset", g[2 * r2] + "%"), n2.setAttribute("stop-opacity", g[2 * r2 + 1]);
        }
        if (1 === t2.t) (e2.e._mdf || i2) && (h2.setAttribute("x2", f[0]), h2.setAttribute("y2", f[1]), l && !e2.g._collapsable && (e2.of.setAttribute("x2", f[0]), e2.of.setAttribute("y2", f[1])));
        else if ((e2.s._mdf || e2.e._mdf || i2) && (o2 = Math.sqrt(Math.pow(p[0] - f[0], 2) + Math.pow(p[1] - f[1], 2)), h2.setAttribute("r", o2), l && !e2.g._collapsable && e2.of.setAttribute("r", o2)), e2.e._mdf || e2.h._mdf || e2.a._mdf || i2) {
          o2 || (o2 = Math.sqrt(Math.pow(p[0] - f[0], 2) + Math.pow(p[1] - f[1], 2)));
          var y = Math.atan2(f[1] - p[1], f[0] - p[0]), v = e2.h.v;
          v >= 1 ? v = 0.99 : v <= -1 && (v = -0.99);
          var b = o2 * v, x = Math.cos(y + e2.a.v) * b + p[0], _ = Math.sin(y + e2.a.v) * b + p[1];
          h2.setAttribute("fx", x), h2.setAttribute("fy", _), l && !e2.g._collapsable && (e2.of.setAttribute("fx", x), e2.of.setAttribute("fy", _));
        }
      }
      function h(t2, e2, i2) {
        var s2 = e2.style, r2 = e2.d;
        r2 && (r2._mdf || i2) && r2.dashStr && (s2.pElem.setAttribute("stroke-dasharray", r2.dashStr), s2.pElem.setAttribute("stroke-dashoffset", r2.dashoffset[0])), e2.c && (e2.c._mdf || i2) && s2.pElem.setAttribute("stroke", "rgb(" + bmFloor(e2.c.v[0]) + "," + bmFloor(e2.c.v[1]) + "," + bmFloor(e2.c.v[2]) + ")"), (e2.o._mdf || i2) && s2.pElem.setAttribute("stroke-opacity", e2.o.v), (e2.w._mdf || i2) && (s2.pElem.setAttribute("stroke-width", e2.w.v), s2.msElem && s2.msElem.setAttribute("stroke-width", e2.w.v));
      }
      return { createRenderFunction: function(t2) {
        switch (t2.ty) {
          case "fl":
            return a;
          case "gf":
            return o;
          case "gs":
            return n;
          case "st":
            return h;
          case "sh":
          case "el":
          case "rc":
          case "sr":
            return r;
          case "tr":
            return i;
          case "no":
            return s;
          default:
            return null;
        }
      } };
    })();
    function SVGShapeElement(t, e, i) {
      this.shapes = [], this.shapesData = t.shapes, this.stylesList = [], this.shapeModifiers = [], this.itemsData = [], this.processedElements = [], this.animatedContents = [], this.initElement(t, e, i), this.prevViewData = [];
    }
    function LetterProps(t, e, i, s, r, a) {
      this.o = t, this.sw = e, this.sc = i, this.fc = s, this.m = r, this.p = a, this._mdf = { o: true, sw: !!e, sc: !!i, fc: !!s, m: true, p: true };
    }
    function TextProperty(t, e) {
      this._frameId = initialDefaultFrame, this.pv = "", this.v = "", this.kf = false, this._isFirstFrame = true, this._mdf = false, e.d && e.d.sid && (e.d = t.globalData.slotManager.getProp(e.d)), this.data = e, this.elem = t, this.comp = this.elem.comp, this.keysIndex = 0, this.canResize = false, this.minimumFontSize = 1, this.effectsSequence = [], this.currentData = { ascent: 0, boxWidth: this.defaultBoxWidth, f: "", fStyle: "", fWeight: "", fc: "", j: "", justifyOffset: "", l: [], lh: 0, lineWidths: [], ls: "", of: "", s: "", sc: "", sw: 0, t: 0, tr: 0, sz: 0, ps: null, fillColorAnim: false, strokeColorAnim: false, strokeWidthAnim: false, yOffset: 0, finalSize: 0, finalText: [], finalLineHeight: 0, __complete: false }, this.copyData(this.currentData, this.data.d.k[0].s), this.searchProperty() || this.completeTextData(this.currentData);
    }
    extendPrototype([BaseElement, TransformElement, SVGBaseElement, IShapeElement, HierarchyElement, FrameElement, RenderableDOMElement], SVGShapeElement), SVGShapeElement.prototype.initSecondaryElement = function() {
    }, SVGShapeElement.prototype.identityMatrix = new Matrix(), SVGShapeElement.prototype.buildExpressionInterface = function() {
    }, SVGShapeElement.prototype.createContent = function() {
      this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, this.layerElement, 0, [], true), this.filterUniqueShapes();
    }, SVGShapeElement.prototype.filterUniqueShapes = function() {
      var t, e, i, s, r = this.shapes.length, a = this.stylesList.length, n = [], o = false;
      for (i = 0; i < a; i += 1) {
        for (t = 0, s = this.stylesList[i], o = false, n.length = 0; t < r; t += 1) -1 !== (e = this.shapes[t]).styles.indexOf(s) && (n.push(e), o = e._isAnimated || o);
        n.length > 1 && o && this.setShapesAsAnimated(n);
      }
    }, SVGShapeElement.prototype.setShapesAsAnimated = function(t) {
      var e, i = t.length;
      for (e = 0; e < i; e += 1) t[e].setAsAnimated();
    }, SVGShapeElement.prototype.createStyleElement = function(t, e) {
      var i, s = new SVGStyleData(t, e), r = s.pElem;
      return "st" === t.ty ? i = new SVGStrokeStyleData(this, t, s) : "fl" === t.ty ? i = new SVGFillStyleData(this, t, s) : "gf" === t.ty || "gs" === t.ty ? (i = new ("gf" === t.ty ? SVGGradientFillStyleData : SVGGradientStrokeStyleData)(this, t, s), this.globalData.defs.appendChild(i.gf), i.maskId && (this.globalData.defs.appendChild(i.ms), this.globalData.defs.appendChild(i.of), r.setAttribute("mask", "url(" + getLocationHref() + "#" + i.maskId + ")"))) : "no" === t.ty && (i = new SVGNoStyleData(this, t, s)), ("st" === t.ty || "gs" === t.ty) && (r.setAttribute("stroke-linecap", lineCapEnum[t.lc || 2]), r.setAttribute("stroke-linejoin", lineJoinEnum[t.lj || 2]), r.setAttribute("fill-opacity", "0"), 1 === t.lj && r.setAttribute("stroke-miterlimit", t.ml)), 2 === t.r && r.setAttribute("fill-rule", "evenodd"), t.ln && r.setAttribute("id", t.ln), t.cl && r.setAttribute("class", t.cl), t.bm && (r.style["mix-blend-mode"] = getBlendMode(t.bm)), this.stylesList.push(s), this.addToAnimatedContents(t, i), i;
    }, SVGShapeElement.prototype.createGroupElement = function(t) {
      var e = new ShapeGroupData();
      return t.ln && e.gr.setAttribute("id", t.ln), t.cl && e.gr.setAttribute("class", t.cl), t.bm && (e.gr.style["mix-blend-mode"] = getBlendMode(t.bm)), e;
    }, SVGShapeElement.prototype.createTransformElement = function(t, e) {
      var i = TransformPropertyFactory.getTransformProperty(this, t, this), s = new SVGTransformData(i, i.o, e);
      return this.addToAnimatedContents(t, s), s;
    }, SVGShapeElement.prototype.createShapeElement = function(t, e, i) {
      var s = 4;
      "rc" === t.ty ? s = 5 : "el" === t.ty ? s = 6 : "sr" === t.ty && (s = 7);
      var r = new SVGShapeData(e, i, ShapePropertyFactory.getShapeProp(this, t, s, this));
      return this.shapes.push(r), this.addShapeToModifiers(r), this.addToAnimatedContents(t, r), r;
    }, SVGShapeElement.prototype.addToAnimatedContents = function(t, e) {
      for (var i = 0, s = this.animatedContents.length; i < s; ) {
        if (this.animatedContents[i].element === e) return;
        i += 1;
      }
      this.animatedContents.push({ fn: SVGElementsRenderer.createRenderFunction(t), element: e, data: t });
    }, SVGShapeElement.prototype.setElementStyles = function(t) {
      var e, i = t.styles, s = this.stylesList.length;
      for (e = 0; e < s; e += 1) this.stylesList[e].closed || i.push(this.stylesList[e]);
    }, SVGShapeElement.prototype.reloadShapes = function() {
      this._isFirstFrame = true;
      var t, e = this.itemsData.length;
      for (t = 0; t < e; t += 1) this.prevViewData[t] = this.itemsData[t];
      for (this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, this.layerElement, 0, [], true), this.filterUniqueShapes(), e = this.dynamicProperties.length, t = 0; t < e; t += 1) this.dynamicProperties[t].getValue();
      this.renderModifiers();
    }, SVGShapeElement.prototype.searchShapes = function(t, e, i, s, r, a, n) {
      var o, h, l, p, f, c, m = [].concat(a), u = t.length - 1, d = [], g = [];
      for (o = u; o >= 0; o -= 1) {
        if ((c = this.searchProcessedElement(t[o])) ? e[o] = i[c - 1] : t[o]._render = n, "fl" === t[o].ty || "st" === t[o].ty || "gf" === t[o].ty || "gs" === t[o].ty || "no" === t[o].ty) c ? e[o].style.closed = false : e[o] = this.createStyleElement(t[o], r), t[o]._render && e[o].style.pElem.parentNode !== s && s.appendChild(e[o].style.pElem), d.push(e[o].style);
        else if ("gr" === t[o].ty) {
          if (c) for (h = 0, l = e[o].it.length; h < l; h += 1) e[o].prevViewData[h] = e[o].it[h];
          else e[o] = this.createGroupElement(t[o]);
          this.searchShapes(t[o].it, e[o].it, e[o].prevViewData, e[o].gr, r + 1, m, n), t[o]._render && e[o].gr.parentNode !== s && s.appendChild(e[o].gr);
        } else "tr" === t[o].ty ? (c || (e[o] = this.createTransformElement(t[o], s)), p = e[o].transform, m.push(p)) : "sh" === t[o].ty || "rc" === t[o].ty || "el" === t[o].ty || "sr" === t[o].ty ? (c || (e[o] = this.createShapeElement(t[o], m, r)), this.setElementStyles(e[o])) : "tm" === t[o].ty || "rd" === t[o].ty || "ms" === t[o].ty || "pb" === t[o].ty || "zz" === t[o].ty || "op" === t[o].ty ? (c ? (f = e[o]).closed = false : ((f = ShapeModifiers.getModifier(t[o].ty)).init(this, t[o]), e[o] = f, this.shapeModifiers.push(f)), g.push(f)) : "rp" === t[o].ty && (c ? (f = e[o]).closed = true : (f = ShapeModifiers.getModifier(t[o].ty), e[o] = f, f.init(this, t, o, e), this.shapeModifiers.push(f), n = false), g.push(f));
        this.addProcessedElement(t[o], o + 1);
      }
      for (o = 0, u = d.length; o < u; o += 1) d[o].closed = true;
      for (o = 0, u = g.length; o < u; o += 1) g[o].closed = true;
    }, SVGShapeElement.prototype.renderInnerContent = function() {
      this.renderModifiers();
      var t, e = this.stylesList.length;
      for (t = 0; t < e; t += 1) this.stylesList[t].reset();
      for (this.renderShape(), t = 0; t < e; t += 1) (this.stylesList[t]._mdf || this._isFirstFrame) && (this.stylesList[t].msElem && (this.stylesList[t].msElem.setAttribute("d", this.stylesList[t].d), this.stylesList[t].d = "M0 0" + this.stylesList[t].d), this.stylesList[t].pElem.setAttribute("d", this.stylesList[t].d || "M0 0"));
    }, SVGShapeElement.prototype.renderShape = function() {
      var t, e, i = this.animatedContents.length;
      for (t = 0; t < i; t += 1) e = this.animatedContents[t], (this._isFirstFrame || e.element._isAnimated) && true !== e.data && e.fn(e.data, e.element, this._isFirstFrame);
    }, SVGShapeElement.prototype.destroy = function() {
      this.destroyBaseElement(), this.shapesData = null, this.itemsData = null;
    }, LetterProps.prototype.update = function(t, e, i, s, r, a) {
      this._mdf.o = false, this._mdf.sw = false, this._mdf.sc = false, this._mdf.fc = false, this._mdf.m = false, this._mdf.p = false;
      var n = false;
      return this.o !== t && (this.o = t, this._mdf.o = true, n = true), this.sw !== e && (this.sw = e, this._mdf.sw = true, n = true), this.sc !== i && (this.sc = i, this._mdf.sc = true, n = true), this.fc !== s && (this.fc = s, this._mdf.fc = true, n = true), this.m !== r && (this.m = r, this._mdf.m = true, n = true), a.length && (this.p[0] !== a[0] || this.p[1] !== a[1] || this.p[4] !== a[4] || this.p[5] !== a[5] || this.p[12] !== a[12] || this.p[13] !== a[13]) && (this.p = a, this._mdf.p = true, n = true), n;
    }, TextProperty.prototype.defaultBoxWidth = [0, 0], TextProperty.prototype.copyData = function(t, e) {
      for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
      return t;
    }, TextProperty.prototype.setCurrentData = function(t) {
      t.__complete || this.completeTextData(t), this.currentData = t, this.currentData.boxWidth = this.currentData.boxWidth || this.defaultBoxWidth, this._mdf = true;
    }, TextProperty.prototype.searchProperty = function() {
      return this.searchKeyframes();
    }, TextProperty.prototype.searchKeyframes = function() {
      return this.kf = this.data.d.k.length > 1, this.kf && this.addEffect(this.getKeyframeValue.bind(this)), this.kf;
    }, TextProperty.prototype.addEffect = function(t) {
      this.effectsSequence.push(t), this.elem.addDynamicProperty(this);
    }, TextProperty.prototype.getValue = function(t) {
      if (this.elem.globalData.frameId !== this.frameId && this.effectsSequence.length || t) {
        this.currentData.t = this.data.d.k[this.keysIndex].s.t;
        var e, i = this.currentData, s = this.keysIndex;
        if (this.lock) return void this.setCurrentData(this.currentData);
        this.lock = true, this._mdf = false;
        var r = this.effectsSequence.length, a = t || this.data.d.k[this.keysIndex].s;
        for (e = 0; e < r; e += 1) a = s !== this.keysIndex ? this.effectsSequence[e](a, a.t) : this.effectsSequence[e](this.currentData, a.t);
        i !== a && this.setCurrentData(a), this.v = this.currentData, this.pv = this.v, this.lock = false, this.frameId = this.elem.globalData.frameId;
      }
    }, TextProperty.prototype.getKeyframeValue = function() {
      for (var t = this.data.d.k, e = this.elem.comp.renderedFrame, i = 0, s = t.length; i <= s - 1 && i !== s - 1 && !(t[i + 1].t > e); ) i += 1;
      return this.keysIndex !== i && (this.keysIndex = i), this.data.d.k[this.keysIndex].s;
    }, TextProperty.prototype.buildFinalText = function(t) {
      for (var e, i, s = [], r = 0, a = t.length, n = false, o = false, h = ""; r < a; ) n = o, o = false, e = t.charCodeAt(r), h = t.charAt(r), FontManager.isCombinedCharacter(e) ? n = true : e >= 55296 && e <= 56319 ? FontManager.isRegionalFlag(t, r) ? h = t.substr(r, 14) : (i = t.charCodeAt(r + 1)) >= 56320 && i <= 57343 && (FontManager.isModifier(e, i) ? (h = t.substr(r, 2), n = true) : h = FontManager.isFlagEmoji(t.substr(r, 4)) ? t.substr(r, 4) : t.substr(r, 2)) : e > 56319 ? (i = t.charCodeAt(r + 1), FontManager.isVariationSelector(e) && (n = true)) : FontManager.isZeroWidthJoiner(e) && (n = true, o = true), n ? (s[s.length - 1] += h, n = false) : s.push(h), r += h.length;
      return s;
    }, TextProperty.prototype.completeTextData = function(t) {
      t.__complete = true;
      var e = this.elem.globalData.fontManager, i = this.data, s = [], r = 0, a = i.m.g, n = 0, o = 0, h = 0, l = [], p = 0, f = 0, c = e.getFontByName(t.f), m = 0, u = getFontProperties(c);
      t.fWeight = u.weight, t.fStyle = u.style, t.finalSize = t.s, t.finalText = this.buildFinalText(t.t), y = t.finalText.length, t.finalLineHeight = t.lh;
      var d = t.tr / 1e3 * t.finalSize;
      if (t.sz) for (var g, y, v, b, x, _, k, C, P, A, w = true, S = t.sz[0], D = t.sz[1]; w; ) {
        A = this.buildFinalText(t.t), P = 0, p = 0, y = A.length, d = t.tr / 1e3 * t.finalSize;
        var T = -1;
        for (g = 0; g < y; g += 1) C = A[g].charCodeAt(0), v = false, " " === A[g] ? T = g : (13 === C || 3 === C) && (p = 0, v = true, P += t.finalLineHeight || 1.2 * t.finalSize), e.chars ? (k = e.getCharData(A[g], c.fStyle, c.fFamily), m = v ? 0 : k.w * t.finalSize / 100) : m = e.measureText(A[g], t.f, t.finalSize), p + m > S && " " !== A[g] ? (-1 === T ? y += 1 : g = T, P += t.finalLineHeight || 1.2 * t.finalSize, A.splice(g, +(T === g), "\r"), T = -1, p = 0) : (p += m, p += d);
        P += c.ascent * t.finalSize / 100, this.canResize && t.finalSize > this.minimumFontSize && D < P ? (t.finalSize -= 1, t.finalLineHeight = t.finalSize * t.lh / t.s) : (t.finalText = A, y = t.finalText.length, w = false);
      }
      p = -d, m = 0;
      var M = 0;
      for (g = 0; g < y; g += 1) if (v = false, 13 === (C = (I = t.finalText[g]).charCodeAt(0)) || 3 === C ? (M = 0, l.push(p), f = p > f ? p : f, p = -2 * d, b = "", v = true, h += 1) : b = I, e.chars ? (k = e.getCharData(I, c.fStyle, e.getFontByName(t.f).fFamily), m = v ? 0 : k.w * t.finalSize / 100) : m = e.measureText(b, t.f, t.finalSize), " " === I ? M += m + d : (p += m + d + M, M = 0), s.push({ l: m, an: m, add: n, n: v, anIndexes: [], val: b, line: h, animatorJustifyOffset: 0 }), 2 == a) {
        if (n += m, "" === b || " " === b || g === y - 1) {
          for (("" === b || " " === b) && (n -= m); o <= g; ) s[o].an = n, s[o].ind = r, s[o].extra = m, o += 1;
          r += 1, n = 0;
        }
      } else if (3 == a) {
        if (n += m, "" === b || g === y - 1) {
          for ("" === b && (n -= m); o <= g; ) s[o].an = n, s[o].ind = r, s[o].extra = m, o += 1;
          n = 0, r += 1;
        }
      } else s[r].ind = r, s[r].extra = 0, r += 1;
      if (t.l = s, f = p > f ? p : f, l.push(p), t.sz) t.boxWidth = t.sz[0], t.justifyOffset = 0;
      else switch (t.boxWidth = f, t.j) {
        case 1:
          t.justifyOffset = -t.boxWidth;
          break;
        case 2:
          t.justifyOffset = -t.boxWidth / 2;
          break;
        default:
          t.justifyOffset = 0;
      }
      t.lineWidths = l;
      var E = i.a;
      _ = E.length;
      var F = [];
      for (x = 0; x < _; x += 1) {
        for ((L = E[x]).a.sc && (t.strokeColorAnim = true), L.a.sw && (t.strokeWidthAnim = true), (L.a.fc || L.a.fh || L.a.fs || L.a.fb) && (t.fillColorAnim = true), V = 0, R = L.s.b, g = 0; g < y; g += 1) (B = s[g]).anIndexes[x] = V, (1 == R && "" !== B.val || 2 == R && "" !== B.val && " " !== B.val || 3 == R && (B.n || " " == B.val || g == y - 1) || 4 == R && (B.n || g == y - 1)) && (1 === L.s.rn && F.push(V), V += 1);
        i.a[x].s.totalChars = V;
        var I, L, B, R, V, z, O = -1;
        if (1 === L.s.rn) for (g = 0; g < y; g += 1) O != (B = s[g]).anIndexes[x] && (O = B.anIndexes[x], z = F.splice(Math.floor(Math.random() * F.length), 1)[0]), B.anIndexes[x] = z;
      }
      t.yOffset = t.finalLineHeight || 1.2 * t.finalSize, t.ls = t.ls || 0, t.ascent = c.ascent * t.finalSize / 100;
    }, TextProperty.prototype.updateDocumentData = function(t, e) {
      e = void 0 === e ? this.keysIndex : e;
      var i = this.copyData({}, this.data.d.k[e].s);
      i = this.copyData(i, t), this.data.d.k[e].s = i, this.recalculate(e), this.setCurrentData(i), this.elem.addDynamicProperty(this);
    }, TextProperty.prototype.recalculate = function(t) {
      var e = this.data.d.k[t].s;
      e.__complete = false, this.keysIndex = 0, this._isFirstFrame = true, this.getValue(e);
    }, TextProperty.prototype.canResizeFont = function(t) {
      this.canResize = t, this.recalculate(this.keysIndex), this.elem.addDynamicProperty(this);
    }, TextProperty.prototype.setMinimumFontSize = function(t) {
      this.minimumFontSize = Math.floor(t) || 1, this.recalculate(this.keysIndex), this.elem.addDynamicProperty(this);
    };
    var TextSelectorProp = (function() {
      var t = Math.max, e = Math.min, i = Math.floor;
      function s(t2, e2) {
        this._currentTextLength = -1, this.k = false, this.data = e2, this.elem = t2, this.comp = t2.comp, this.finalS = 0, this.finalE = 0, this.initDynamicPropertyContainer(t2), this.s = PropertyFactory.getProp(t2, e2.s || { k: 0 }, 0, 0, this), "e" in e2 ? this.e = PropertyFactory.getProp(t2, e2.e, 0, 0, this) : this.e = { v: 100 }, this.o = PropertyFactory.getProp(t2, e2.o || { k: 0 }, 0, 0, this), this.xe = PropertyFactory.getProp(t2, e2.xe || { k: 0 }, 0, 0, this), this.ne = PropertyFactory.getProp(t2, e2.ne || { k: 0 }, 0, 0, this), this.sm = PropertyFactory.getProp(t2, e2.sm || { k: 100 }, 0, 0, this), this.a = PropertyFactory.getProp(t2, e2.a, 0, 0.01, this), this.dynamicProperties.length || this.getValue();
      }
      return s.prototype = { getMult: function(s2) {
        this._currentTextLength !== this.elem.textProperty.currentData.l.length && this.getValue();
        var r = 0, a = 0, n = 1, o = 1;
        this.ne.v > 0 ? r = this.ne.v / 100 : a = -this.ne.v / 100, this.xe.v > 0 ? n = 1 - this.xe.v / 100 : o = 1 + this.xe.v / 100;
        var h = BezierFactory.getBezierEasing(r, a, n, o).get, l = 0, p = this.finalS, f = this.finalE, c = this.data.sh;
        if (2 === c) l = h(l = f === p ? +(s2 >= f) : t(0, e(0.5 / (f - p) + (s2 - p) / (f - p), 1)));
        else if (3 === c) l = h(l = f === p ? s2 >= f ? 0 : 1 : 1 - t(0, e(0.5 / (f - p) + (s2 - p) / (f - p), 1)));
        else if (4 === c) f === p ? l = 0 : (l = t(0, e(0.5 / (f - p) + (s2 - p) / (f - p), 1))) < 0.5 ? l *= 2 : l = 1 - 2 * (l - 0.5), l = h(l);
        else if (5 === c) {
          if (f === p) l = 0;
          else {
            var m = f - p, u = -m / 2 + (s2 = e(t(0, s2 + 0.5 - p), f - p)), d = m / 2;
            l = Math.sqrt(1 - u * u / (d * d));
          }
          l = h(l);
        } else 6 === c ? l = h(l = f === p ? 0 : (1 + Math.cos(Math.PI + 2 * Math.PI * (s2 = e(t(0, s2 + 0.5 - p), f - p)) / (f - p))) / 2) : (s2 >= i(p) && (l = s2 - p < 0 ? t(0, e(e(f, 1) - (p - s2), 1)) : t(0, e(f - s2, 1))), l = h(l));
        if (100 !== this.sm.v) {
          var g = 0.01 * this.sm.v;
          0 === g && (g = 1e-8);
          var y = 0.5 - 0.5 * g;
          l < y ? l = 0 : (l = (l - y) / g) > 1 && (l = 1);
        }
        return l * this.a.v;
      }, getValue: function(t2) {
        this.iterateDynamicProperties(), this._mdf = t2 || this._mdf, this._currentTextLength = this.elem.textProperty.currentData.l.length || 0, t2 && 2 === this.data.r && (this.e.v = this._currentTextLength);
        var e2 = 2 === this.data.r ? 1 : 100 / this.data.totalChars, i2 = this.o.v / e2, s2 = this.s.v / e2 + i2, r = this.e.v / e2 + i2;
        if (s2 > r) {
          var a = s2;
          s2 = r, r = a;
        }
        this.finalS = s2, this.finalE = r;
      } }, extendPrototype([DynamicPropertyContainer], s), { getTextSelectorProp: function(t2, e2, i2) {
        return new s(t2, e2, i2);
      } };
    })();
    function TextAnimatorDataProperty(t, e, i) {
      var s = { propType: false }, r = PropertyFactory.getProp, a = e.a;
      this.a = { r: a.r ? r(t, a.r, 0, degToRads, i) : s, rx: a.rx ? r(t, a.rx, 0, degToRads, i) : s, ry: a.ry ? r(t, a.ry, 0, degToRads, i) : s, sk: a.sk ? r(t, a.sk, 0, degToRads, i) : s, sa: a.sa ? r(t, a.sa, 0, degToRads, i) : s, s: a.s ? r(t, a.s, 1, 0.01, i) : s, a: a.a ? r(t, a.a, 1, 0, i) : s, o: a.o ? r(t, a.o, 0, 0.01, i) : s, p: a.p ? r(t, a.p, 1, 0, i) : s, sw: a.sw ? r(t, a.sw, 0, 0, i) : s, sc: a.sc ? r(t, a.sc, 1, 0, i) : s, fc: a.fc ? r(t, a.fc, 1, 0, i) : s, fh: a.fh ? r(t, a.fh, 0, 0, i) : s, fs: a.fs ? r(t, a.fs, 0, 0.01, i) : s, fb: a.fb ? r(t, a.fb, 0, 0.01, i) : s, t: a.t ? r(t, a.t, 0, 0, i) : s }, this.s = TextSelectorProp.getTextSelectorProp(t, e.s, i), this.s.t = e.s.t;
    }
    function TextAnimatorProperty(t, e, i) {
      this._isFirstFrame = true, this._hasMaskedPath = false, this._frameId = -1, this._textData = t, this._renderType = e, this._elem = i, this._animatorsData = createSizedArray(this._textData.a.length), this._pathData = {}, this._moreOptions = { alignment: {} }, this.renderedLetters = [], this.lettersChangedFlag = false, this.initDynamicPropertyContainer(i);
    }
    function ITextElement() {
    }
    TextAnimatorProperty.prototype.searchProperties = function() {
      var t, e, i = this._textData.a.length, s = PropertyFactory.getProp;
      for (t = 0; t < i; t += 1) e = this._textData.a[t], this._animatorsData[t] = new TextAnimatorDataProperty(this._elem, e, this);
      this._textData.p && "m" in this._textData.p ? (this._pathData = { a: s(this._elem, this._textData.p.a, 0, 0, this), f: s(this._elem, this._textData.p.f, 0, 0, this), l: s(this._elem, this._textData.p.l, 0, 0, this), r: s(this._elem, this._textData.p.r, 0, 0, this), p: s(this._elem, this._textData.p.p, 0, 0, this), m: this._elem.maskManager.getMaskProperty(this._textData.p.m) }, this._hasMaskedPath = true) : this._hasMaskedPath = false, this._moreOptions.alignment = s(this._elem, this._textData.m.a, 1, 0, this);
    }, TextAnimatorProperty.prototype.getMeasures = function(t, e) {
      if (this.lettersChangedFlag = e, this._mdf || this._isFirstFrame || e || this._hasMaskedPath && this._pathData.m._mdf) {
        this._isFirstFrame = false;
        var i, s, r, a, n, o, h, l, p, f, c, m, u, d, g, y, v, b, x = this._moreOptions.alignment.v, _ = this._animatorsData, k = this._textData, C = this.mHelper, P = this._renderType, A = this.renderedLetters.length, w = t.l;
        if (this._hasMaskedPath) {
          if (Y = this._pathData.m, !this._pathData.n || this._pathData._mdf) {
            var S, D, T, M, E, F, I, L, B, R, V, z, O, N, G, j, q, W, Y, H, X = Y.v;
            for (this._pathData.r.v && (X = X.reverse()), E = { tLength: 0, segments: [] }, M = X._length - 1, j = 0, T = 0; T < M; T += 1) H = bez.buildBezierData(X.v[T], X.v[T + 1], [X.o[T][0] - X.v[T][0], X.o[T][1] - X.v[T][1]], [X.i[T + 1][0] - X.v[T + 1][0], X.i[T + 1][1] - X.v[T + 1][1]]), E.tLength += H.segmentLength, E.segments.push(H), j += H.segmentLength;
            T = M, Y.v.c && (H = bez.buildBezierData(X.v[T], X.v[0], [X.o[T][0] - X.v[T][0], X.o[T][1] - X.v[T][1]], [X.i[0][0] - X.v[0][0], X.i[0][1] - X.v[0][1]]), E.tLength += H.segmentLength, E.segments.push(H), j += H.segmentLength), this._pathData.pi = E;
          }
          if (E = this._pathData.pi, F = this._pathData.f.v, V = 0, R = 1, L = 0, B = true, N = E.segments, F < 0 && Y.v.c) for (E.tLength < Math.abs(F) && (F = -Math.abs(F) % E.tLength), V = N.length - 1, R = (O = N[V].points).length - 1; F < 0; ) F += O[R].partialLength, (R -= 1) < 0 && (V -= 1, R = (O = N[V].points).length - 1);
          z = (O = N[V].points)[R - 1], G = (I = O[R]).partialLength;
        }
        M = w.length, S = 0, D = 0;
        var J = 1.2 * t.finalSize * 0.714, K = true;
        a = _.length;
        var Z = -1, U = F, Q = V, $ = R, tt = -1, te = "", ti = this.defaultPropsArray;
        if (2 === t.j || 1 === t.j) {
          var ts = 0, tr = 0, ta = 2 === t.j ? -0.5 : -1, tn = 0, to = true;
          for (T = 0; T < M; T += 1) if (w[T].n) {
            for (ts && (ts += tr); tn < T; ) w[tn].animatorJustifyOffset = ts, tn += 1;
            ts = 0, to = true;
          } else {
            for (r = 0; r < a; r += 1) (i = _[r].a).t.propType && (to && 2 === t.j && (tr += i.t.v * ta), (o = (s = _[r].s).getMult(w[T].anIndexes[r], k.a[r].s.totalChars)).length ? ts += i.t.v * o[0] * ta : ts += i.t.v * o * ta);
            to = false;
          }
          for (ts && (ts += tr); tn < T; ) w[tn].animatorJustifyOffset = ts, tn += 1;
        }
        for (T = 0; T < M; T += 1) {
          if (C.reset(), f = 1, w[T].n) S = 0, D += t.yOffset, D += +!!K, F = U, K = false, this._hasMaskedPath && (V = Q, R = $, z = (O = N[V].points)[R - 1], G = (I = O[R]).partialLength, L = 0), te = "", v = "", g = "", b = "", ti = this.defaultPropsArray;
          else {
            if (this._hasMaskedPath) {
              if (tt !== w[T].line) {
                switch (t.j) {
                  case 1:
                    F += j - t.lineWidths[w[T].line];
                    break;
                  case 2:
                    F += (j - t.lineWidths[w[T].line]) / 2;
                }
                tt = w[T].line;
              }
              Z !== w[T].ind && (w[Z] && (F += w[Z].extra), F += w[T].an / 2, Z = w[T].ind), F += x[0] * w[T].an * 5e-3;
              var th = 0;
              for (r = 0; r < a; r += 1) (i = _[r].a).p.propType && ((o = (s = _[r].s).getMult(w[T].anIndexes[r], k.a[r].s.totalChars)).length ? th += i.p.v[0] * o[0] : th += i.p.v[0] * o), i.a.propType && ((o = (s = _[r].s).getMult(w[T].anIndexes[r], k.a[r].s.totalChars)).length ? th += i.a.v[0] * o[0] : th += i.a.v[0] * o);
              for (B = true, this._pathData.a.v && (F = 0.5 * w[0].an + (j - this._pathData.f.v - 0.5 * w[0].an - 0.5 * w[w.length - 1].an) * Z / (M - 1) + this._pathData.f.v); B; ) L + G >= F + th || !O ? (q = (F + th - L) / I.partialLength, l = z.point[0] + (I.point[0] - z.point[0]) * q, p = z.point[1] + (I.point[1] - z.point[1]) * q, C.translate(-x[0] * w[T].an * 5e-3, -(0.01 * (x[1] * J))), B = false) : O && (L += I.partialLength, (R += 1) >= O.length && (R = 0, N[V += 1] ? O = N[V].points : Y.v.c ? (R = 0, O = N[V = 0].points) : (L -= I.partialLength, O = null)), O && (z = I, G = (I = O[R]).partialLength));
              h = w[T].an / 2 - w[T].add, C.translate(-h, 0, 0);
            } else h = w[T].an / 2 - w[T].add, C.translate(-h, 0, 0), C.translate(-x[0] * w[T].an * 5e-3, -x[1] * J * 0.01, 0);
            for (r = 0; r < a; r += 1) (i = _[r].a).t.propType && (o = (s = _[r].s).getMult(w[T].anIndexes[r], k.a[r].s.totalChars), (0 !== S || 0 !== t.j) && (this._hasMaskedPath ? o.length ? F += i.t.v * o[0] : F += i.t.v * o : o.length ? S += i.t.v * o[0] : S += i.t.v * o));
            for (t.strokeWidthAnim && (m = t.sw || 0), t.strokeColorAnim && (c = t.sc ? [t.sc[0], t.sc[1], t.sc[2]] : [0, 0, 0]), t.fillColorAnim && t.fc && (u = [t.fc[0], t.fc[1], t.fc[2]]), r = 0; r < a; r += 1) (i = _[r].a).a.propType && ((o = (s = _[r].s).getMult(w[T].anIndexes[r], k.a[r].s.totalChars)).length ? C.translate(-i.a.v[0] * o[0], -i.a.v[1] * o[1], i.a.v[2] * o[2]) : C.translate(-i.a.v[0] * o, -i.a.v[1] * o, i.a.v[2] * o));
            for (r = 0; r < a; r += 1) (i = _[r].a).s.propType && ((o = (s = _[r].s).getMult(w[T].anIndexes[r], k.a[r].s.totalChars)).length ? C.scale(1 + (i.s.v[0] - 1) * o[0], 1 + (i.s.v[1] - 1) * o[1], 1) : C.scale(1 + (i.s.v[0] - 1) * o, 1 + (i.s.v[1] - 1) * o, 1));
            for (r = 0; r < a; r += 1) {
              if (i = _[r].a, o = (s = _[r].s).getMult(w[T].anIndexes[r], k.a[r].s.totalChars), i.sk.propType && (o.length ? C.skewFromAxis(-i.sk.v * o[0], i.sa.v * o[1]) : C.skewFromAxis(-i.sk.v * o, i.sa.v * o)), i.r.propType && (o.length ? C.rotateZ(-i.r.v * o[2]) : C.rotateZ(-i.r.v * o)), i.ry.propType && (o.length ? C.rotateY(i.ry.v * o[1]) : C.rotateY(i.ry.v * o)), i.rx.propType && (o.length ? C.rotateX(i.rx.v * o[0]) : C.rotateX(i.rx.v * o)), i.o.propType && (o.length ? f += (i.o.v * o[0] - f) * o[0] : f += (i.o.v * o - f) * o), t.strokeWidthAnim && i.sw.propType && (o.length ? m += i.sw.v * o[0] : m += i.sw.v * o), t.strokeColorAnim && i.sc.propType) for (d = 0; d < 3; d += 1) o.length ? c[d] += (i.sc.v[d] - c[d]) * o[0] : c[d] += (i.sc.v[d] - c[d]) * o;
              if (t.fillColorAnim && t.fc) {
                if (i.fc.propType) for (d = 0; d < 3; d += 1) o.length ? u[d] += (i.fc.v[d] - u[d]) * o[0] : u[d] += (i.fc.v[d] - u[d]) * o;
                i.fh.propType && (u = o.length ? addHueToRGB(u, i.fh.v * o[0]) : addHueToRGB(u, i.fh.v * o)), i.fs.propType && (u = o.length ? addSaturationToRGB(u, i.fs.v * o[0]) : addSaturationToRGB(u, i.fs.v * o)), i.fb.propType && (u = o.length ? addBrightnessToRGB(u, i.fb.v * o[0]) : addBrightnessToRGB(u, i.fb.v * o));
              }
            }
            for (r = 0; r < a; r += 1) (i = _[r].a).p.propType && (o = (s = _[r].s).getMult(w[T].anIndexes[r], k.a[r].s.totalChars), this._hasMaskedPath ? o.length ? C.translate(0, i.p.v[1] * o[0], -i.p.v[2] * o[1]) : C.translate(0, i.p.v[1] * o, -i.p.v[2] * o) : o.length ? C.translate(i.p.v[0] * o[0], i.p.v[1] * o[1], -i.p.v[2] * o[2]) : C.translate(i.p.v[0] * o, i.p.v[1] * o, -i.p.v[2] * o));
            if (t.strokeWidthAnim && (g = m < 0 ? 0 : m), t.strokeColorAnim && (y = "rgb(" + Math.round(255 * c[0]) + "," + Math.round(255 * c[1]) + "," + Math.round(255 * c[2]) + ")"), t.fillColorAnim && t.fc && (v = "rgb(" + Math.round(255 * u[0]) + "," + Math.round(255 * u[1]) + "," + Math.round(255 * u[2]) + ")"), this._hasMaskedPath) {
              if (C.translate(0, -t.ls), C.translate(0, x[1] * J * 0.01 + D, 0), this._pathData.p.v) {
                var tl = 180 * Math.atan(W = (I.point[1] - z.point[1]) / (I.point[0] - z.point[0])) / Math.PI;
                I.point[0] < z.point[0] && (tl += 180), C.rotate(-tl * Math.PI / 180);
              }
              C.translate(l, p, 0), F -= x[0] * w[T].an * 5e-3, w[T + 1] && Z !== w[T + 1].ind && (F += w[T].an / 2, F += 1e-3 * t.tr * t.finalSize);
            } else {
              switch (C.translate(S, D, 0), t.ps && C.translate(t.ps[0], t.ps[1] + t.ascent, 0), t.j) {
                case 1:
                  C.translate(w[T].animatorJustifyOffset + t.justifyOffset + (t.boxWidth - t.lineWidths[w[T].line]), 0, 0);
                  break;
                case 2:
                  C.translate(w[T].animatorJustifyOffset + t.justifyOffset + (t.boxWidth - t.lineWidths[w[T].line]) / 2, 0, 0);
              }
              C.translate(0, -t.ls), C.translate(h, 0, 0), C.translate(x[0] * w[T].an * 5e-3, x[1] * J * 0.01, 0), S += w[T].l + 1e-3 * t.tr * t.finalSize;
            }
            "html" === P ? te = C.toCSS() : "svg" === P ? te = C.to2dCSS() : ti = [C.props[0], C.props[1], C.props[2], C.props[3], C.props[4], C.props[5], C.props[6], C.props[7], C.props[8], C.props[9], C.props[10], C.props[11], C.props[12], C.props[13], C.props[14], C.props[15]], b = f;
          }
          A <= T ? (n = new LetterProps(b, g, y, v, te, ti), this.renderedLetters.push(n), A += 1, this.lettersChangedFlag = true) : (n = this.renderedLetters[T], this.lettersChangedFlag = n.update(b, g, y, v, te, ti) || this.lettersChangedFlag);
        }
      }
    }, TextAnimatorProperty.prototype.getValue = function() {
      this._elem.globalData.frameId !== this._frameId && (this._frameId = this._elem.globalData.frameId, this.iterateDynamicProperties());
    }, TextAnimatorProperty.prototype.mHelper = new Matrix(), TextAnimatorProperty.prototype.defaultPropsArray = [], extendPrototype([DynamicPropertyContainer], TextAnimatorProperty), ITextElement.prototype.initElement = function(t, e, i) {
      this.lettersChangedFlag = true, this.initFrame(), this.initBaseData(t, e, i), this.textProperty = new TextProperty(this, t.t, this.dynamicProperties), this.textAnimator = new TextAnimatorProperty(t.t, this.renderType, this), this.initTransform(t, e, i), this.initHierarchy(), this.initRenderable(), this.initRendererElement(), this.createContainerElements(), this.createRenderableComponents(), this.createContent(), this.hide(), this.textAnimator.searchProperties(this.dynamicProperties);
    }, ITextElement.prototype.prepareFrame = function(t) {
      this._mdf = false, this.prepareRenderableFrame(t), this.prepareProperties(t, this.isInRange);
    }, ITextElement.prototype.createPathShape = function(t, e) {
      var i, s, r = e.length, a = "";
      for (i = 0; i < r; i += 1) "sh" === e[i].ty && (a += buildShapeString(s = e[i].ks.k, s.i.length, true, t));
      return a;
    }, ITextElement.prototype.updateDocumentData = function(t, e) {
      this.textProperty.updateDocumentData(t, e);
    }, ITextElement.prototype.canResizeFont = function(t) {
      this.textProperty.canResizeFont(t);
    }, ITextElement.prototype.setMinimumFontSize = function(t) {
      this.textProperty.setMinimumFontSize(t);
    }, ITextElement.prototype.applyTextPropertiesToMatrix = function(t, e, i, s, r) {
      switch (t.ps && e.translate(t.ps[0], t.ps[1] + t.ascent, 0), e.translate(0, -t.ls, 0), t.j) {
        case 1:
          e.translate(t.justifyOffset + (t.boxWidth - t.lineWidths[i]), 0, 0);
          break;
        case 2:
          e.translate(t.justifyOffset + (t.boxWidth - t.lineWidths[i]) / 2, 0, 0);
      }
      e.translate(s, r, 0);
    }, ITextElement.prototype.buildColor = function(t) {
      return "rgb(" + Math.round(255 * t[0]) + "," + Math.round(255 * t[1]) + "," + Math.round(255 * t[2]) + ")";
    }, ITextElement.prototype.emptyProp = new LetterProps(), ITextElement.prototype.destroy = function() {
    }, ITextElement.prototype.validateText = function() {
      (this.textProperty._mdf || this.textProperty._isFirstFrame) && (this.buildNewText(), this.textProperty._isFirstFrame = false, this.textProperty._mdf = false);
    };
    var emptyShapeData = { shapes: [] };
    function SVGTextLottieElement(t, e, i) {
      this.textSpans = [], this.renderType = "svg", this.initElement(t, e, i);
    }
    function ISolidElement(t, e, i) {
      this.initElement(t, e, i);
    }
    function NullElement(t, e, i) {
      this.initFrame(), this.initBaseData(t, e, i), this.initFrame(), this.initTransform(t, e, i), this.initHierarchy();
    }
    function SVGRendererBase() {
    }
    function ICompElement() {
    }
    function SVGCompElement(t, e, i) {
      this.layers = t.layers, this.supports3d = true, this.completeLayers = false, this.pendingElements = [], this.elements = this.layers ? createSizedArray(this.layers.length) : [], this.initElement(t, e, i), this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : { _placeholder: true };
    }
    function SVGRenderer(t, e) {
      this.animationItem = t, this.layers = null, this.renderedFrame = -1, this.svgElement = createNS("svg");
      var i = "";
      if (e && e.title) {
        var s = createNS("title"), r = createElementID();
        s.setAttribute("id", r), s.textContent = e.title, this.svgElement.appendChild(s), i += r;
      }
      if (e && e.description) {
        var a = createNS("desc"), n = createElementID();
        a.setAttribute("id", n), a.textContent = e.description, this.svgElement.appendChild(a), i += " " + n;
      }
      i && this.svgElement.setAttribute("aria-labelledby", i);
      var o = createNS("defs");
      this.svgElement.appendChild(o);
      var h = createNS("g");
      this.svgElement.appendChild(h), this.layerElement = h, this.renderConfig = { preserveAspectRatio: e && e.preserveAspectRatio || "xMidYMid meet", imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice", contentVisibility: e && e.contentVisibility || "visible", progressiveLoad: e && e.progressiveLoad || false, hideOnTransparent: !(e && false === e.hideOnTransparent), viewBoxOnly: e && e.viewBoxOnly || false, viewBoxSize: e && e.viewBoxSize || false, className: e && e.className || "", id: e && e.id || "", focusable: e && e.focusable, filterSize: { width: e && e.filterSize && e.filterSize.width || "100%", height: e && e.filterSize && e.filterSize.height || "100%", x: e && e.filterSize && e.filterSize.x || "0%", y: e && e.filterSize && e.filterSize.y || "0%" }, width: e && e.width, height: e && e.height, runExpressions: !e || void 0 === e.runExpressions || e.runExpressions }, this.globalData = { _mdf: false, frameNum: -1, defs: o, renderConfig: this.renderConfig }, this.elements = [], this.pendingElements = [], this.destroyed = false, this.rendererType = "svg";
    }
    function ShapeTransformManager() {
      this.sequences = {}, this.sequenceList = [], this.transform_key_count = 0;
    }
    extendPrototype([BaseElement, TransformElement, SVGBaseElement, HierarchyElement, FrameElement, RenderableDOMElement, ITextElement], SVGTextLottieElement), SVGTextLottieElement.prototype.createContent = function() {
      this.data.singleShape && !this.globalData.fontManager.chars && (this.textContainer = createNS("text"));
    }, SVGTextLottieElement.prototype.buildTextContents = function(t) {
      for (var e = 0, i = t.length, s = [], r = ""; e < i; ) "\r" === t[e] || "" === t[e] ? (s.push(r), r = "") : r += t[e], e += 1;
      return s.push(r), s;
    }, SVGTextLottieElement.prototype.buildShapeData = function(t, e) {
      if (t.shapes && t.shapes.length) {
        var i = t.shapes[0];
        if (i.it) {
          var s = i.it[i.it.length - 1];
          s.s && (s.s.k[0] = e, s.s.k[1] = e);
        }
      }
      return t;
    }, SVGTextLottieElement.prototype.buildNewText = function() {
      this.addDynamicProperty(this);
      var t = this.textProperty.currentData;
      this.renderedLetters = createSizedArray(t ? t.l.length : 0), t.fc ? this.layerElement.setAttribute("fill", this.buildColor(t.fc)) : this.layerElement.setAttribute("fill", "rgba(0,0,0,0)"), t.sc && (this.layerElement.setAttribute("stroke", this.buildColor(t.sc)), this.layerElement.setAttribute("stroke-width", t.sw)), this.layerElement.setAttribute("font-size", t.finalSize);
      var e = this.globalData.fontManager.getFontByName(t.f);
      if (e.fClass) this.layerElement.setAttribute("class", e.fClass);
      else {
        this.layerElement.setAttribute("font-family", e.fFamily);
        var i = t.fWeight, s = t.fStyle;
        this.layerElement.setAttribute("font-style", s), this.layerElement.setAttribute("font-weight", i);
      }
      this.layerElement.setAttribute("aria-label", t.t);
      var r = t.l || [], a = !!this.globalData.fontManager.chars;
      g = r.length;
      var n = this.mHelper, o = "", h = this.data.singleShape, l = 0, p = 0, f = true, c = 1e-3 * t.tr * t.finalSize;
      if (!h || a || t.sz) {
        var m = this.textSpans.length;
        for (d = 0; d < g; d += 1) {
          if (this.textSpans[d] || (this.textSpans[d] = { span: null, childSpan: null, glyph: null }), !a || !h || 0 === d) {
            if (y = m > d ? this.textSpans[d].span : createNS(a ? "g" : "text"), m <= d) {
              if (y.setAttribute("stroke-linecap", "butt"), y.setAttribute("stroke-linejoin", "round"), y.setAttribute("stroke-miterlimit", "4"), this.textSpans[d].span = y, a) {
                var u = createNS("g");
                y.appendChild(u), this.textSpans[d].childSpan = u;
              }
              this.textSpans[d].span = y, this.layerElement.appendChild(y);
            }
            y.style.display = "inherit";
          }
          if (n.reset(), h && (r[d].n && (l = -c, p += t.yOffset, p += +!!f, f = false), this.applyTextPropertiesToMatrix(t, n, r[d].line, l, p), l += r[d].l || 0, l += c), a) {
            if (1 === (v = this.globalData.fontManager.getCharData(t.finalText[d], e.fStyle, this.globalData.fontManager.getFontByName(t.f).fFamily)).t) b = new SVGCompElement(v.data, this.globalData, this);
            else {
              var d, g, y, v, b, x = emptyShapeData;
              v.data && v.data.shapes && (x = this.buildShapeData(v.data, t.finalSize)), b = new SVGShapeElement(x, this.globalData, this);
            }
            if (this.textSpans[d].glyph) {
              var _ = this.textSpans[d].glyph;
              this.textSpans[d].childSpan.removeChild(_.layerElement), _.destroy();
            }
            this.textSpans[d].glyph = b, b._debug = true, b.prepareFrame(0), b.renderFrame(), this.textSpans[d].childSpan.appendChild(b.layerElement), 1 === v.t && this.textSpans[d].childSpan.setAttribute("transform", "scale(" + t.finalSize / 100 + "," + t.finalSize / 100 + ")");
          } else h && y.setAttribute("transform", "translate(" + n.props[12] + "," + n.props[13] + ")"), y.textContent = r[d].val, y.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve");
        }
        h && y && y.setAttribute("d", o);
      } else {
        var k = this.textContainer, C = "start";
        switch (t.j) {
          case 1:
            C = "end";
            break;
          case 2:
            C = "middle";
            break;
          default:
            C = "start";
        }
        k.setAttribute("text-anchor", C), k.setAttribute("letter-spacing", c);
        var P = this.buildTextContents(t.finalText);
        for (d = 0, g = P.length, p = t.ps ? t.ps[1] + t.ascent : 0; d < g; d += 1) (y = this.textSpans[d].span || createNS("tspan")).textContent = P[d], y.setAttribute("x", 0), y.setAttribute("y", p), y.style.display = "inherit", k.appendChild(y), this.textSpans[d] || (this.textSpans[d] = { span: null, glyph: null }), this.textSpans[d].span = y, p += t.finalLineHeight;
        this.layerElement.appendChild(k);
      }
      for (; d < this.textSpans.length; ) this.textSpans[d].span.style.display = "none", d += 1;
      this._sizeChanged = true;
    }, SVGTextLottieElement.prototype.sourceRectAtTime = function() {
      if (this.prepareFrame(this.comp.renderedFrame - this.data.st), this.renderInnerContent(), this._sizeChanged) {
        this._sizeChanged = false;
        var t = this.layerElement.getBBox();
        this.bbox = { top: t.y, left: t.x, width: t.width, height: t.height };
      }
      return this.bbox;
    }, SVGTextLottieElement.prototype.getValue = function() {
      var t, e, i = this.textSpans.length;
      for (t = 0, this.renderedFrame = this.comp.renderedFrame; t < i; t += 1) (e = this.textSpans[t].glyph) && (e.prepareFrame(this.comp.renderedFrame - this.data.st), e._mdf && (this._mdf = true));
    }, SVGTextLottieElement.prototype.renderInnerContent = function() {
      if (this.validateText(), (!this.data.singleShape || this._mdf) && (this.textAnimator.getMeasures(this.textProperty.currentData, this.lettersChangedFlag), this.lettersChangedFlag || this.textAnimator.lettersChangedFlag)) {
        this._sizeChanged = true;
        var t, e, i, s, r, a = this.textAnimator.renderedLetters, n = this.textProperty.currentData.l;
        for (t = 0, e = n.length; t < e; t += 1) !n[t].n && (i = a[t], s = this.textSpans[t].span, (r = this.textSpans[t].glyph) && r.renderFrame(), i._mdf.m && s.setAttribute("transform", i.m), i._mdf.o && s.setAttribute("opacity", i.o), i._mdf.sw && s.setAttribute("stroke-width", i.sw), i._mdf.sc && s.setAttribute("stroke", i.sc), i._mdf.fc && s.setAttribute("fill", i.fc));
      }
    }, extendPrototype([IImageElement], ISolidElement), ISolidElement.prototype.createContent = function() {
      var t = createNS("rect");
      t.setAttribute("width", this.data.sw), t.setAttribute("height", this.data.sh), t.setAttribute("fill", this.data.sc), this.layerElement.appendChild(t);
    }, NullElement.prototype.prepareFrame = function(t) {
      this.prepareProperties(t, true);
    }, NullElement.prototype.renderFrame = function() {
    }, NullElement.prototype.getBaseElement = function() {
      return null;
    }, NullElement.prototype.destroy = function() {
    }, NullElement.prototype.sourceRectAtTime = function() {
    }, NullElement.prototype.hide = function() {
    }, extendPrototype([BaseElement, TransformElement, HierarchyElement, FrameElement], NullElement), extendPrototype([BaseRenderer], SVGRendererBase), SVGRendererBase.prototype.createNull = function(t) {
      return new NullElement(t, this.globalData, this);
    }, SVGRendererBase.prototype.createShape = function(t) {
      return new SVGShapeElement(t, this.globalData, this);
    }, SVGRendererBase.prototype.createText = function(t) {
      return new SVGTextLottieElement(t, this.globalData, this);
    }, SVGRendererBase.prototype.createImage = function(t) {
      return new IImageElement(t, this.globalData, this);
    }, SVGRendererBase.prototype.createSolid = function(t) {
      return new ISolidElement(t, this.globalData, this);
    }, SVGRendererBase.prototype.configAnimation = function(t) {
      this.svgElement.setAttribute("xmlns", "http://www.w3.org/2000/svg"), this.svgElement.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink"), this.renderConfig.viewBoxSize ? this.svgElement.setAttribute("viewBox", this.renderConfig.viewBoxSize) : this.svgElement.setAttribute("viewBox", "0 0 " + t.w + " " + t.h), this.renderConfig.viewBoxOnly || (this.svgElement.setAttribute("width", t.w), this.svgElement.setAttribute("height", t.h), this.svgElement.style.width = "100%", this.svgElement.style.height = "100%", this.svgElement.style.transform = "translate3d(0,0,0)", this.svgElement.style.contentVisibility = this.renderConfig.contentVisibility), this.renderConfig.width && this.svgElement.setAttribute("width", this.renderConfig.width), this.renderConfig.height && this.svgElement.setAttribute("height", this.renderConfig.height), this.renderConfig.className && this.svgElement.setAttribute("class", this.renderConfig.className), this.renderConfig.id && this.svgElement.setAttribute("id", this.renderConfig.id), void 0 !== this.renderConfig.focusable && this.svgElement.setAttribute("focusable", this.renderConfig.focusable), this.svgElement.setAttribute("preserveAspectRatio", this.renderConfig.preserveAspectRatio), this.animationItem.wrapper.appendChild(this.svgElement);
      var e = this.globalData.defs;
      this.setupGlobalData(t, e), this.globalData.progressiveLoad = this.renderConfig.progressiveLoad, this.data = t;
      var i = createNS("clipPath"), s = createNS("rect");
      s.setAttribute("width", t.w), s.setAttribute("height", t.h), s.setAttribute("x", 0), s.setAttribute("y", 0);
      var r = createElementID();
      i.setAttribute("id", r), i.appendChild(s), this.layerElement.setAttribute("clip-path", "url(" + getLocationHref() + "#" + r + ")"), e.appendChild(i), this.layers = t.layers, this.elements = createSizedArray(t.layers.length);
    }, SVGRendererBase.prototype.destroy = function() {
      this.animationItem.wrapper && (this.animationItem.wrapper.innerText = ""), this.layerElement = null, this.globalData.defs = null;
      var t, e = this.layers ? this.layers.length : 0;
      for (t = 0; t < e; t += 1) this.elements[t] && this.elements[t].destroy && this.elements[t].destroy();
      this.elements.length = 0, this.destroyed = true, this.animationItem = null;
    }, SVGRendererBase.prototype.updateContainerSize = function() {
    }, SVGRendererBase.prototype.findIndexByInd = function(t) {
      var e = 0, i = this.layers.length;
      for (e = 0; e < i; e += 1) if (this.layers[e].ind === t) return e;
      return -1;
    }, SVGRendererBase.prototype.buildItem = function(t) {
      var e = this.elements;
      if (!e[t] && 99 !== this.layers[t].ty) {
        e[t] = true;
        var i = this.createItem(this.layers[t]);
        if (e[t] = i, getExpressionsPlugin() && (0 === this.layers[t].ty && this.globalData.projectInterface.registerComposition(i), i.initExpressions()), this.appendElementInPos(i, t), this.layers[t].tt) {
          var s = "tp" in this.layers[t] ? this.findIndexByInd(this.layers[t].tp) : t - 1;
          if (-1 === s) return;
          if (this.elements[s] && true !== this.elements[s]) {
            var r = e[s].getMatte(this.layers[t].tt);
            i.setMatte(r);
          } else this.buildItem(s), this.addPendingElement(i);
        }
      }
    }, SVGRendererBase.prototype.checkPendingElements = function() {
      for (; this.pendingElements.length; ) {
        var t = this.pendingElements.pop();
        if (t.checkParenting(), t.data.tt) for (var e = 0, i = this.elements.length; e < i; ) {
          if (this.elements[e] === t) {
            var s = "tp" in t.data ? this.findIndexByInd(t.data.tp) : e - 1, r = this.elements[s].getMatte(this.layers[e].tt);
            t.setMatte(r);
            break;
          }
          e += 1;
        }
      }
    }, SVGRendererBase.prototype.renderFrame = function(t) {
      if (this.renderedFrame !== t && !this.destroyed) {
        null === t ? t = this.renderedFrame : this.renderedFrame = t, this.globalData.frameNum = t, this.globalData.frameId += 1, this.globalData.projectInterface.currentFrame = t, this.globalData._mdf = false;
        var e, i = this.layers.length;
        for (this.completeLayers || this.checkLayers(t), e = i - 1; e >= 0; e -= 1) (this.completeLayers || this.elements[e]) && this.elements[e].prepareFrame(t - this.layers[e].st);
        if (this.globalData._mdf) for (e = 0; e < i; e += 1) (this.completeLayers || this.elements[e]) && this.elements[e].renderFrame();
      }
    }, SVGRendererBase.prototype.appendElementInPos = function(t, e) {
      var i, s = t.getBaseElement();
      if (s) {
        for (var r = 0; r < e; ) this.elements[r] && true !== this.elements[r] && this.elements[r].getBaseElement() && (i = this.elements[r].getBaseElement()), r += 1;
        i ? this.layerElement.insertBefore(s, i) : this.layerElement.appendChild(s);
      }
    }, SVGRendererBase.prototype.hide = function() {
      this.layerElement.style.display = "none";
    }, SVGRendererBase.prototype.show = function() {
      this.layerElement.style.display = "block";
    }, extendPrototype([BaseElement, TransformElement, HierarchyElement, FrameElement, RenderableDOMElement], ICompElement), ICompElement.prototype.initElement = function(t, e, i) {
      this.initFrame(), this.initBaseData(t, e, i), this.initTransform(t, e, i), this.initRenderable(), this.initHierarchy(), this.initRendererElement(), this.createContainerElements(), this.createRenderableComponents(), (this.data.xt || !e.progressiveLoad) && this.buildAllItems(), this.hide();
    }, ICompElement.prototype.prepareFrame = function(t) {
      if (this._mdf = false, this.prepareRenderableFrame(t), this.prepareProperties(t, this.isInRange), this.isInRange || this.data.xt) {
        if (this.tm._placeholder) this.renderedFrame = t / this.data.sr;
        else {
          var e, i = this.tm.v;
          i === this.data.op && (i = this.data.op - 1), this.renderedFrame = i;
        }
        var s = this.elements.length;
        for (this.completeLayers || this.checkLayers(this.renderedFrame), e = s - 1; e >= 0; e -= 1) (this.completeLayers || this.elements[e]) && (this.elements[e].prepareFrame(this.renderedFrame - this.layers[e].st), this.elements[e]._mdf && (this._mdf = true));
      }
    }, ICompElement.prototype.renderInnerContent = function() {
      var t, e = this.layers.length;
      for (t = 0; t < e; t += 1) (this.completeLayers || this.elements[t]) && this.elements[t].renderFrame();
    }, ICompElement.prototype.setElements = function(t) {
      this.elements = t;
    }, ICompElement.prototype.getElements = function() {
      return this.elements;
    }, ICompElement.prototype.destroyElements = function() {
      var t, e = this.layers.length;
      for (t = 0; t < e; t += 1) this.elements[t] && this.elements[t].destroy();
    }, ICompElement.prototype.destroy = function() {
      this.destroyElements(), this.destroyBaseElement();
    }, extendPrototype([SVGRendererBase, ICompElement, SVGBaseElement], SVGCompElement), SVGCompElement.prototype.createComp = function(t) {
      return new SVGCompElement(t, this.globalData, this);
    }, extendPrototype([SVGRendererBase], SVGRenderer), SVGRenderer.prototype.createComp = function(t) {
      return new SVGCompElement(t, this.globalData, this);
    }, ShapeTransformManager.prototype = { addTransformSequence: function(t) {
      var e, i = t.length, s = "_";
      for (e = 0; e < i; e += 1) s += t[e].transform.key + "_";
      var r = this.sequences[s];
      return r || (r = { transforms: [].concat(t), finalTransform: new Matrix(), _mdf: false }, this.sequences[s] = r, this.sequenceList.push(r)), r;
    }, processSequence: function(t, e) {
      for (var i = 0, s = t.transforms.length, r = e; i < s && !e; ) {
        if (t.transforms[i].transform.mProps._mdf) {
          r = true;
          break;
        }
        i += 1;
      }
      if (r) for (t.finalTransform.reset(), i = s - 1; i >= 0; i -= 1) t.finalTransform.multiply(t.transforms[i].transform.mProps.v);
      t._mdf = r;
    }, processSequences: function(t) {
      var e, i = this.sequenceList.length;
      for (e = 0; e < i; e += 1) this.processSequence(this.sequenceList[e], t);
    }, getNewKey: function() {
      return this.transform_key_count += 1, "_" + this.transform_key_count;
    } };
    var lumaLoader = function() {
      var t = "__lottie_element_luma_buffer", e = null, i = null, s = null;
      function r() {
        var e2 = createNS("svg"), i2 = createNS("filter"), s2 = createNS("feColorMatrix");
        return i2.setAttribute("id", t), s2.setAttribute("type", "matrix"), s2.setAttribute("color-interpolation-filters", "sRGB"), s2.setAttribute("values", "0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0"), i2.appendChild(s2), e2.appendChild(i2), e2.setAttribute("id", t + "_svg"), featureSupport.svgLumaHidden && (e2.style.display = "none"), e2;
      }
      function a() {
        e || (s = r(), document.body.appendChild(s), (i = (e = createTag("canvas")).getContext("2d")).filter = "url(#" + t + ")", i.fillStyle = "rgba(0,0,0,0)", i.fillRect(0, 0, 1, 1));
      }
      function n(s2) {
        return e || a(), e.width = s2.width, e.height = s2.height, i.filter = "url(#" + t + ")", e;
      }
      return { load: a, get: n };
    };
    function createCanvas(t, e) {
      if (featureSupport.offscreenCanvas) return new OffscreenCanvas(t, e);
      var i = createTag("canvas");
      return i.width = t, i.height = e, i;
    }
    var assetLoader = (function() {
      return { loadLumaCanvas: lumaLoader.load, getLumaCanvas: lumaLoader.get, createCanvas };
    })(), registeredEffects = {};
    function CVEffects(t) {
      var e, i, s = t.data.ef ? t.data.ef.length : 0;
      for (e = 0, this.filters = []; e < s; e += 1) {
        i = null;
        var r = t.data.ef[e].ty;
        registeredEffects[r] && (i = new registeredEffects[r].effect(t.effectsManager.effectElements[e], t)), i && this.filters.push(i);
      }
      this.filters.length && t.addRenderableComponent(this);
    }
    function registerEffect(t, e) {
      registeredEffects[t] = { effect: e };
    }
    function CVMaskElement(t, e) {
      this.data = t, this.element = e, this.masksProperties = this.data.masksProperties || [], this.viewData = createSizedArray(this.masksProperties.length);
      var i, s = this.masksProperties.length, r = false;
      for (i = 0; i < s; i += 1) "n" !== this.masksProperties[i].mode && (r = true), this.viewData[i] = ShapePropertyFactory.getShapeProp(this.element, this.masksProperties[i], 3);
      this.hasMasks = r, r && this.element.addRenderableComponent(this);
    }
    function CVBaseElement() {
    }
    CVEffects.prototype.renderFrame = function(t) {
      var e, i = this.filters.length;
      for (e = 0; e < i; e += 1) this.filters[e].renderFrame(t);
    }, CVEffects.prototype.getEffects = function(t) {
      var e, i = this.filters.length, s = [];
      for (e = 0; e < i; e += 1) this.filters[e].type === t && s.push(this.filters[e]);
      return s;
    }, CVMaskElement.prototype.renderFrame = function() {
      if (this.hasMasks) {
        var t = this.element.finalTransform.mat, e = this.element.canvasContext, i = this.masksProperties.length;
        for (e.beginPath(), s = 0; s < i; s += 1) if ("n" !== this.masksProperties[s].mode) {
          this.masksProperties[s].inv && (e.moveTo(0, 0), e.lineTo(this.element.globalData.compSize.w, 0), e.lineTo(this.element.globalData.compSize.w, this.element.globalData.compSize.h), e.lineTo(0, this.element.globalData.compSize.h), e.lineTo(0, 0)), n = this.viewData[s].v, r = t.applyToPointArray(n.v[0][0], n.v[0][1], 0), e.moveTo(r[0], r[1]);
          var s, r, a, n, o, h = n._length;
          for (o = 1; o < h; o += 1) a = t.applyToTriplePoints(n.o[o - 1], n.i[o], n.v[o]), e.bezierCurveTo(a[0], a[1], a[2], a[3], a[4], a[5]);
          a = t.applyToTriplePoints(n.o[o - 1], n.i[0], n.v[0]), e.bezierCurveTo(a[0], a[1], a[2], a[3], a[4], a[5]);
        }
        this.element.globalData.renderer.save(true), e.clip();
      }
    }, CVMaskElement.prototype.getMaskProperty = MaskElement.prototype.getMaskProperty, CVMaskElement.prototype.destroy = function() {
      this.element = null;
    };
    var operationsMap = { 1: "source-in", 2: "source-out", 3: "source-in", 4: "source-out" };
    function CVShapeData(t, e, i, s) {
      this.styledShapes = [], this.tr = [0, 0, 0, 0, 0, 0];
      var r, a, n = 4;
      "rc" === e.ty ? n = 5 : "el" === e.ty ? n = 6 : "sr" === e.ty && (n = 7), this.sh = ShapePropertyFactory.getShapeProp(t, e, n, t);
      var o = i.length;
      for (r = 0; r < o; r += 1) i[r].closed || (a = { transforms: s.addTransformSequence(i[r].transforms), trNodes: [] }, this.styledShapes.push(a), i[r].elements.push(a));
    }
    function CVShapeElement(t, e, i) {
      this.shapes = [], this.shapesData = t.shapes, this.stylesList = [], this.itemsData = [], this.prevViewData = [], this.shapeModifiers = [], this.processedElements = [], this.transformsManager = new ShapeTransformManager(), this.initElement(t, e, i);
    }
    function CVTextElement(t, e, i) {
      this.textSpans = [], this.yOffset = 0, this.fillColorAnim = false, this.strokeColorAnim = false, this.strokeWidthAnim = false, this.stroke = false, this.fill = false, this.justifyOffset = 0, this.currentRender = null, this.renderType = "canvas", this.values = { fill: "rgba(0,0,0,0)", stroke: "rgba(0,0,0,0)", sWidth: 0, fValue: "" }, this.initElement(t, e, i);
    }
    function CVImageElement(t, e, i) {
      this.assetData = e.getAssetData(t.refId), this.img = e.imageLoader.getAsset(this.assetData), this.initElement(t, e, i);
    }
    function CVSolidElement(t, e, i) {
      this.initElement(t, e, i);
    }
    function CanvasRendererBase() {
    }
    function CanvasContext() {
      this.opacity = -1, this.transform = createTypedArray("float32", 16), this.fillStyle = "", this.strokeStyle = "", this.lineWidth = "", this.lineCap = "", this.lineJoin = "", this.miterLimit = "", this.id = Math.random();
    }
    function CVContextData() {
      this.stack = [], this.cArrPos = 0, this.cTr = new Matrix();
      var t, e = 15;
      for (t = 0; t < e; t += 1) {
        var i = new CanvasContext();
        this.stack[t] = i;
      }
      this._length = e, this.nativeContext = null, this.transformMat = new Matrix(), this.currentOpacity = 1, this.currentFillStyle = "", this.appliedFillStyle = "", this.currentStrokeStyle = "", this.appliedStrokeStyle = "", this.currentLineWidth = "", this.appliedLineWidth = "", this.currentLineCap = "", this.appliedLineCap = "", this.currentLineJoin = "", this.appliedLineJoin = "", this.appliedMiterLimit = "", this.currentMiterLimit = "";
    }
    function CVCompElement(t, e, i) {
      this.completeLayers = false, this.layers = t.layers, this.pendingElements = [], this.elements = createSizedArray(this.layers.length), this.initElement(t, e, i), this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : { _placeholder: true };
    }
    function CanvasRenderer(t, e) {
      this.animationItem = t, this.renderConfig = { clearCanvas: !e || void 0 === e.clearCanvas || e.clearCanvas, context: e && e.context || null, progressiveLoad: e && e.progressiveLoad || false, preserveAspectRatio: e && e.preserveAspectRatio || "xMidYMid meet", imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice", contentVisibility: e && e.contentVisibility || "visible", className: e && e.className || "", id: e && e.id || "", runExpressions: !e || void 0 === e.runExpressions || e.runExpressions }, this.renderConfig.dpr = e && e.dpr || 1, this.animationItem.wrapper && (this.renderConfig.dpr = e && e.dpr || window.devicePixelRatio || 1), this.renderedFrame = -1, this.globalData = { frameNum: -1, _mdf: false, renderConfig: this.renderConfig, currentGlobalAlpha: -1 }, this.contextData = new CVContextData(), this.elements = [], this.pendingElements = [], this.transformMat = new Matrix(), this.completeLayers = false, this.rendererType = "canvas", this.renderConfig.clearCanvas && (this.ctxTransform = this.contextData.transform.bind(this.contextData), this.ctxOpacity = this.contextData.opacity.bind(this.contextData), this.ctxFillStyle = this.contextData.fillStyle.bind(this.contextData), this.ctxStrokeStyle = this.contextData.strokeStyle.bind(this.contextData), this.ctxLineWidth = this.contextData.lineWidth.bind(this.contextData), this.ctxLineCap = this.contextData.lineCap.bind(this.contextData), this.ctxLineJoin = this.contextData.lineJoin.bind(this.contextData), this.ctxMiterLimit = this.contextData.miterLimit.bind(this.contextData), this.ctxFill = this.contextData.fill.bind(this.contextData), this.ctxFillRect = this.contextData.fillRect.bind(this.contextData), this.ctxStroke = this.contextData.stroke.bind(this.contextData), this.save = this.contextData.save.bind(this.contextData));
    }
    function HBaseElement() {
    }
    function HSolidElement(t, e, i) {
      this.initElement(t, e, i);
    }
    function HShapeElement(t, e, i) {
      this.shapes = [], this.shapesData = t.shapes, this.stylesList = [], this.shapeModifiers = [], this.itemsData = [], this.processedElements = [], this.animatedContents = [], this.shapesContainer = createNS("g"), this.initElement(t, e, i), this.prevViewData = [], this.currentBBox = { x: 999999, y: -999999, h: 0, w: 0 };
    }
    function HTextElement(t, e, i) {
      this.textSpans = [], this.textPaths = [], this.currentBBox = { x: 999999, y: -999999, h: 0, w: 0 }, this.renderType = "svg", this.isMasked = false, this.initElement(t, e, i);
    }
    function HCameraElement(t, e, i) {
      this.initFrame(), this.initBaseData(t, e, i), this.initHierarchy();
      var s = PropertyFactory.getProp;
      if (this.pe = s(this, t.pe, 0, 0, this), t.ks.p.s ? (this.px = s(this, t.ks.p.x, 1, 0, this), this.py = s(this, t.ks.p.y, 1, 0, this), this.pz = s(this, t.ks.p.z, 1, 0, this)) : this.p = s(this, t.ks.p, 1, 0, this), t.ks.a && (this.a = s(this, t.ks.a, 1, 0, this)), t.ks.or.k.length && t.ks.or.k[0].to) {
        var r, a = t.ks.or.k.length;
        for (r = 0; r < a; r += 1) t.ks.or.k[r].to = null, t.ks.or.k[r].ti = null;
      }
      this.or = s(this, t.ks.or, 1, degToRads, this), this.or.sh = true, this.rx = s(this, t.ks.rx, 0, degToRads, this), this.ry = s(this, t.ks.ry, 0, degToRads, this), this.rz = s(this, t.ks.rz, 0, degToRads, this), this.mat = new Matrix(), this._prevMat = new Matrix(), this._isFirstFrame = true, this.finalTransform = { mProp: this };
    }
    function HImageElement(t, e, i) {
      this.assetData = e.getAssetData(t.refId), this.initElement(t, e, i);
    }
    function HybridRendererBase(t, e) {
      this.animationItem = t, this.layers = null, this.renderedFrame = -1, this.renderConfig = { className: e && e.className || "", imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice", hideOnTransparent: !(e && false === e.hideOnTransparent), filterSize: { width: e && e.filterSize && e.filterSize.width || "400%", height: e && e.filterSize && e.filterSize.height || "400%", x: e && e.filterSize && e.filterSize.x || "-100%", y: e && e.filterSize && e.filterSize.y || "-100%" } }, this.globalData = { _mdf: false, frameNum: -1, renderConfig: this.renderConfig }, this.pendingElements = [], this.elements = [], this.threeDElements = [], this.destroyed = false, this.camera = null, this.supports3d = true, this.rendererType = "html";
    }
    function HCompElement(t, e, i) {
      this.layers = t.layers, this.supports3d = !t.hasMask, this.completeLayers = false, this.pendingElements = [], this.elements = this.layers ? createSizedArray(this.layers.length) : [], this.initElement(t, e, i), this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : { _placeholder: true };
    }
    function HybridRenderer(t, e) {
      this.animationItem = t, this.layers = null, this.renderedFrame = -1, this.renderConfig = { className: e && e.className || "", imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice", hideOnTransparent: !(e && false === e.hideOnTransparent), filterSize: { width: e && e.filterSize && e.filterSize.width || "400%", height: e && e.filterSize && e.filterSize.height || "400%", x: e && e.filterSize && e.filterSize.x || "-100%", y: e && e.filterSize && e.filterSize.y || "-100%" }, runExpressions: !e || void 0 === e.runExpressions || e.runExpressions }, this.globalData = { _mdf: false, frameNum: -1, renderConfig: this.renderConfig }, this.pendingElements = [], this.elements = [], this.threeDElements = [], this.destroyed = false, this.camera = null, this.supports3d = true, this.rendererType = "html";
    }
    CVBaseElement.prototype = { createElements: function() {
    }, initRendererElement: function() {
    }, createContainerElements: function() {
      if (this.data.tt >= 1) {
        this.buffers = [];
        var t = this.globalData.canvasContext, e = assetLoader.createCanvas(t.canvas.width, t.canvas.height);
        this.buffers.push(e);
        var i = assetLoader.createCanvas(t.canvas.width, t.canvas.height);
        this.buffers.push(i), this.data.tt >= 3 && !document._isProxy && assetLoader.loadLumaCanvas();
      }
      this.canvasContext = this.globalData.canvasContext, this.transformCanvas = this.globalData.transformCanvas, this.renderableEffectsManager = new CVEffects(this), this.searchEffectTransforms();
    }, createContent: function() {
    }, setBlendMode: function() {
      var t = this.globalData;
      if (t.blendMode !== this.data.bm) {
        t.blendMode = this.data.bm;
        var e = getBlendMode(this.data.bm);
        t.canvasContext.globalCompositeOperation = e;
      }
    }, createRenderableComponents: function() {
      this.maskManager = new CVMaskElement(this.data, this), this.transformEffects = this.renderableEffectsManager.getEffects(effectTypes.TRANSFORM_EFFECT);
    }, hideElement: function() {
      this.hidden || this.isInRange && !this.isTransparent || (this.hidden = true);
    }, showElement: function() {
      this.isInRange && !this.isTransparent && (this.hidden = false, this._isFirstFrame = true, this.maskManager._isFirstFrame = true);
    }, clearCanvas: function(t) {
      t.clearRect(this.transformCanvas.tx, this.transformCanvas.ty, this.transformCanvas.w * this.transformCanvas.sx, this.transformCanvas.h * this.transformCanvas.sy);
    }, prepareLayer: function() {
      if (this.data.tt >= 1) {
        var t = this.buffers[0].getContext("2d");
        this.clearCanvas(t), t.drawImage(this.canvasContext.canvas, 0, 0), this.currentTransform = this.canvasContext.getTransform(), this.canvasContext.setTransform(1, 0, 0, 1, 0, 0), this.clearCanvas(this.canvasContext), this.canvasContext.setTransform(this.currentTransform);
      }
    }, exitLayer: function() {
      if (this.data.tt >= 1) {
        var t = this.buffers[1], e = t.getContext("2d");
        if (this.clearCanvas(e), e.drawImage(this.canvasContext.canvas, 0, 0), this.canvasContext.setTransform(1, 0, 0, 1, 0, 0), this.clearCanvas(this.canvasContext), this.canvasContext.setTransform(this.currentTransform), this.comp.getElementById("tp" in this.data ? this.data.tp : this.data.ind - 1).renderFrame(true), this.canvasContext.setTransform(1, 0, 0, 1, 0, 0), this.data.tt >= 3 && !document._isProxy) {
          var i = assetLoader.getLumaCanvas(this.canvasContext.canvas);
          i.getContext("2d").drawImage(this.canvasContext.canvas, 0, 0), this.clearCanvas(this.canvasContext), this.canvasContext.drawImage(i, 0, 0);
        }
        this.canvasContext.globalCompositeOperation = operationsMap[this.data.tt], this.canvasContext.drawImage(t, 0, 0), this.canvasContext.globalCompositeOperation = "destination-over", this.canvasContext.drawImage(this.buffers[0], 0, 0), this.canvasContext.setTransform(this.currentTransform), this.canvasContext.globalCompositeOperation = "source-over";
      }
    }, renderFrame: function(t) {
      if (!this.hidden && !this.data.hd && (1 !== this.data.td || t)) {
        this.renderTransform(), this.renderRenderable(), this.renderLocalTransform(), this.setBlendMode();
        var e = 0 === this.data.ty;
        this.prepareLayer(), this.globalData.renderer.save(e), this.globalData.renderer.ctxTransform(this.finalTransform.localMat.props), this.globalData.renderer.ctxOpacity(this.finalTransform.localOpacity), this.renderInnerContent(), this.globalData.renderer.restore(e), this.exitLayer(), this.maskManager.hasMasks && this.globalData.renderer.restore(true), this._isFirstFrame && (this._isFirstFrame = false);
      }
    }, destroy: function() {
      this.canvasContext = null, this.data = null, this.globalData = null, this.maskManager.destroy();
    }, mHelper: new Matrix() }, CVBaseElement.prototype.hide = CVBaseElement.prototype.hideElement, CVBaseElement.prototype.show = CVBaseElement.prototype.showElement, CVShapeData.prototype.setAsAnimated = SVGShapeData.prototype.setAsAnimated, extendPrototype([BaseElement, TransformElement, CVBaseElement, IShapeElement, HierarchyElement, FrameElement, RenderableElement], CVShapeElement), CVShapeElement.prototype.initElement = RenderableDOMElement.prototype.initElement, CVShapeElement.prototype.transformHelper = { opacity: 1, _opMdf: false }, CVShapeElement.prototype.dashResetter = [], CVShapeElement.prototype.createContent = function() {
      this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, true, []);
    }, CVShapeElement.prototype.createStyleElement = function(t, e) {
      var i = { data: t, type: t.ty, preTransforms: this.transformsManager.addTransformSequence(e), transforms: [], elements: [], closed: true === t.hd }, s = {};
      return "fl" === t.ty || "st" === t.ty ? (s.c = PropertyFactory.getProp(this, t.c, 1, 255, this), s.c.k || (i.co = "rgb(" + bmFloor(s.c.v[0]) + "," + bmFloor(s.c.v[1]) + "," + bmFloor(s.c.v[2]) + ")")) : ("gf" === t.ty || "gs" === t.ty) && (s.s = PropertyFactory.getProp(this, t.s, 1, null, this), s.e = PropertyFactory.getProp(this, t.e, 1, null, this), s.h = PropertyFactory.getProp(this, t.h || { k: 0 }, 0, 0.01, this), s.a = PropertyFactory.getProp(this, t.a || { k: 0 }, 0, degToRads, this), s.g = new GradientProperty(this, t.g, this)), s.o = PropertyFactory.getProp(this, t.o, 0, 0.01, this), "st" === t.ty || "gs" === t.ty ? (i.lc = lineCapEnum[t.lc || 2], i.lj = lineJoinEnum[t.lj || 2], 1 == t.lj && (i.ml = t.ml), s.w = PropertyFactory.getProp(this, t.w, 0, null, this), s.w.k || (i.wi = s.w.v), t.d && (s.d = new DashProperty(this, t.d, "canvas", this), s.d.k || (i.da = s.d.dashArray, i.do = s.d.dashoffset[0]))) : i.r = 2 === t.r ? "evenodd" : "nonzero", this.stylesList.push(i), s.style = i, s;
    }, CVShapeElement.prototype.createGroupElement = function() {
      return { it: [], prevViewData: [] };
    }, CVShapeElement.prototype.createTransformElement = function(t) {
      return { transform: { opacity: 1, _opMdf: false, key: this.transformsManager.getNewKey(), op: PropertyFactory.getProp(this, t.o, 0, 0.01, this), mProps: TransformPropertyFactory.getTransformProperty(this, t, this) } };
    }, CVShapeElement.prototype.createShapeElement = function(t) {
      var e = new CVShapeData(this, t, this.stylesList, this.transformsManager);
      return this.shapes.push(e), this.addShapeToModifiers(e), e;
    }, CVShapeElement.prototype.reloadShapes = function() {
      this._isFirstFrame = true;
      var t, e = this.itemsData.length;
      for (t = 0; t < e; t += 1) this.prevViewData[t] = this.itemsData[t];
      for (this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, true, []), e = this.dynamicProperties.length, t = 0; t < e; t += 1) this.dynamicProperties[t].getValue();
      this.renderModifiers(), this.transformsManager.processSequences(this._isFirstFrame);
    }, CVShapeElement.prototype.addTransformToStyleList = function(t) {
      var e, i = this.stylesList.length;
      for (e = 0; e < i; e += 1) this.stylesList[e].closed || this.stylesList[e].transforms.push(t);
    }, CVShapeElement.prototype.removeTransformFromStyleList = function() {
      var t, e = this.stylesList.length;
      for (t = 0; t < e; t += 1) this.stylesList[t].closed || this.stylesList[t].transforms.pop();
    }, CVShapeElement.prototype.closeStyles = function(t) {
      var e, i = t.length;
      for (e = 0; e < i; e += 1) t[e].closed = true;
    }, CVShapeElement.prototype.searchShapes = function(t, e, i, s, r) {
      var a, n, o, h, l, p, f = t.length - 1, c = [], m = [], u = [].concat(r);
      for (a = f; a >= 0; a -= 1) {
        if ((h = this.searchProcessedElement(t[a])) ? e[a] = i[h - 1] : t[a]._shouldRender = s, "fl" === t[a].ty || "st" === t[a].ty || "gf" === t[a].ty || "gs" === t[a].ty) h ? e[a].style.closed = false : e[a] = this.createStyleElement(t[a], u), c.push(e[a].style);
        else if ("gr" === t[a].ty) {
          if (h) for (n = 0, o = e[a].it.length; n < o; n += 1) e[a].prevViewData[n] = e[a].it[n];
          else e[a] = this.createGroupElement(t[a]);
          this.searchShapes(t[a].it, e[a].it, e[a].prevViewData, s, u);
        } else "tr" === t[a].ty ? (h || (p = this.createTransformElement(t[a]), e[a] = p), u.push(e[a]), this.addTransformToStyleList(e[a])) : "sh" === t[a].ty || "rc" === t[a].ty || "el" === t[a].ty || "sr" === t[a].ty ? h || (e[a] = this.createShapeElement(t[a])) : "tm" === t[a].ty || "rd" === t[a].ty || "pb" === t[a].ty || "zz" === t[a].ty || "op" === t[a].ty ? (h ? (l = e[a]).closed = false : ((l = ShapeModifiers.getModifier(t[a].ty)).init(this, t[a]), e[a] = l, this.shapeModifiers.push(l)), m.push(l)) : "rp" === t[a].ty && (h ? (l = e[a]).closed = true : (l = ShapeModifiers.getModifier(t[a].ty), e[a] = l, l.init(this, t, a, e), this.shapeModifiers.push(l), s = false), m.push(l));
        this.addProcessedElement(t[a], a + 1);
      }
      for (this.removeTransformFromStyleList(), this.closeStyles(c), f = m.length, a = 0; a < f; a += 1) m[a].closed = true;
    }, CVShapeElement.prototype.renderInnerContent = function() {
      this.transformHelper.opacity = 1, this.transformHelper._opMdf = false, this.renderModifiers(), this.transformsManager.processSequences(this._isFirstFrame), this.renderShape(this.transformHelper, this.shapesData, this.itemsData, true);
    }, CVShapeElement.prototype.renderShapeTransform = function(t, e) {
      (t._opMdf || e.op._mdf || this._isFirstFrame) && (e.opacity = t.opacity, e.opacity *= e.op.v, e._opMdf = true);
    }, CVShapeElement.prototype.drawLayer = function() {
      var t, e, i, s, r, a, n, o, h, l = this.stylesList.length, p = this.globalData.renderer, f = this.globalData.canvasContext;
      for (t = 0; t < l; t += 1) if (!(("st" === (o = (h = this.stylesList[t]).type) || "gs" === o) && 0 === h.wi || !h.data._shouldRender || 0 === h.coOp || 0 === this.globalData.currentGlobalAlpha)) {
        for (p.save(), a = h.elements, "st" === o || "gs" === o ? (p.ctxStrokeStyle("st" === o ? h.co : h.grd), p.ctxLineWidth(h.wi), p.ctxLineCap(h.lc), p.ctxLineJoin(h.lj), p.ctxMiterLimit(h.ml || 0)) : p.ctxFillStyle("fl" === o ? h.co : h.grd), p.ctxOpacity(h.coOp), "st" !== o && "gs" !== o && f.beginPath(), p.ctxTransform(h.preTransforms.finalTransform.props), i = a.length, e = 0; e < i; e += 1) {
          for (("st" === o || "gs" === o) && (f.beginPath(), h.da && (f.setLineDash(h.da), f.lineDashOffset = h.do)), r = (n = a[e].trNodes).length, s = 0; s < r; s += 1) "m" === n[s].t ? f.moveTo(n[s].p[0], n[s].p[1]) : "c" === n[s].t ? f.bezierCurveTo(n[s].pts[0], n[s].pts[1], n[s].pts[2], n[s].pts[3], n[s].pts[4], n[s].pts[5]) : f.closePath();
          ("st" === o || "gs" === o) && (p.ctxStroke(), h.da && f.setLineDash(this.dashResetter));
        }
        "st" !== o && "gs" !== o && this.globalData.renderer.ctxFill(h.r), p.restore();
      }
    }, CVShapeElement.prototype.renderShape = function(t, e, i, s) {
      var r, a, n = e.length - 1;
      for (a = t, r = n; r >= 0; r -= 1) "tr" === e[r].ty ? (a = i[r].transform, this.renderShapeTransform(t, a)) : "sh" === e[r].ty || "el" === e[r].ty || "rc" === e[r].ty || "sr" === e[r].ty ? this.renderPath(e[r], i[r]) : "fl" === e[r].ty ? this.renderFill(e[r], i[r], a) : "st" === e[r].ty ? this.renderStroke(e[r], i[r], a) : "gf" === e[r].ty || "gs" === e[r].ty ? this.renderGradientFill(e[r], i[r], a) : "gr" === e[r].ty ? this.renderShape(a, e[r].it, i[r].it) : e[r].ty;
      s && this.drawLayer();
    }, CVShapeElement.prototype.renderStyledShape = function(t, e) {
      if (this._isFirstFrame || e._mdf || t.transforms._mdf) {
        var i, s, r, a = t.trNodes, n = e.paths, o = n._length;
        a.length = 0;
        var h = t.transforms.finalTransform;
        for (r = 0; r < o; r += 1) {
          var l = n.shapes[r];
          if (l && l.v) {
            for (i = 1, s = l._length; i < s; i += 1) 1 === i && a.push({ t: "m", p: h.applyToPointArray(l.v[0][0], l.v[0][1], 0) }), a.push({ t: "c", pts: h.applyToTriplePoints(l.o[i - 1], l.i[i], l.v[i]) });
            1 === s && a.push({ t: "m", p: h.applyToPointArray(l.v[0][0], l.v[0][1], 0) }), l.c && s && (a.push({ t: "c", pts: h.applyToTriplePoints(l.o[i - 1], l.i[0], l.v[0]) }), a.push({ t: "z" }));
          }
        }
        t.trNodes = a;
      }
    }, CVShapeElement.prototype.renderPath = function(t, e) {
      if (true !== t.hd && t._shouldRender) {
        var i, s = e.styledShapes.length;
        for (i = 0; i < s; i += 1) this.renderStyledShape(e.styledShapes[i], e.sh);
      }
    }, CVShapeElement.prototype.renderFill = function(t, e, i) {
      var s = e.style;
      (e.c._mdf || this._isFirstFrame) && (s.co = "rgb(" + bmFloor(e.c.v[0]) + "," + bmFloor(e.c.v[1]) + "," + bmFloor(e.c.v[2]) + ")"), (e.o._mdf || i._opMdf || this._isFirstFrame) && (s.coOp = e.o.v * i.opacity);
    }, CVShapeElement.prototype.renderGradientFill = function(t, e, i) {
      var s = e.style;
      if (!s.grd || e.g._mdf || e.s._mdf || e.e._mdf || 1 !== t.t && (e.h._mdf || e.a._mdf)) {
        var r, a, n = this.globalData.canvasContext, o = e.s.v, h = e.e.v;
        if (1 === t.t) r = n.createLinearGradient(o[0], o[1], h[0], h[1]);
        else {
          var l = Math.sqrt(Math.pow(o[0] - h[0], 2) + Math.pow(o[1] - h[1], 2)), p = Math.atan2(h[1] - o[1], h[0] - o[0]), f = e.h.v;
          f >= 1 ? f = 0.99 : f <= -1 && (f = -0.99);
          var c = l * f, m = Math.cos(p + e.a.v) * c + o[0], u = Math.sin(p + e.a.v) * c + o[1];
          r = n.createRadialGradient(m, u, 0, o[0], o[1], l);
        }
        var d = t.g.p, g = e.g.c, y = 1;
        for (a = 0; a < d; a += 1) e.g._hasOpacity && e.g._collapsable && (y = e.g.o[2 * a + 1]), r.addColorStop(g[4 * a] / 100, "rgba(" + g[4 * a + 1] + "," + g[4 * a + 2] + "," + g[4 * a + 3] + "," + y + ")");
        s.grd = r;
      }
      s.coOp = e.o.v * i.opacity;
    }, CVShapeElement.prototype.renderStroke = function(t, e, i) {
      var s = e.style, r = e.d;
      r && (r._mdf || this._isFirstFrame) && (s.da = r.dashArray, s.do = r.dashoffset[0]), (e.c._mdf || this._isFirstFrame) && (s.co = "rgb(" + bmFloor(e.c.v[0]) + "," + bmFloor(e.c.v[1]) + "," + bmFloor(e.c.v[2]) + ")"), (e.o._mdf || i._opMdf || this._isFirstFrame) && (s.coOp = e.o.v * i.opacity), (e.w._mdf || this._isFirstFrame) && (s.wi = e.w.v);
    }, CVShapeElement.prototype.destroy = function() {
      this.shapesData = null, this.globalData = null, this.canvasContext = null, this.stylesList.length = 0, this.itemsData.length = 0;
    }, extendPrototype([BaseElement, TransformElement, CVBaseElement, HierarchyElement, FrameElement, RenderableElement, ITextElement], CVTextElement), CVTextElement.prototype.tHelper = createTag("canvas").getContext("2d"), CVTextElement.prototype.buildNewText = function() {
      var t, e, i, s, r, a, n, o, h, l, p, f, c = this.textProperty.currentData;
      this.renderedLetters = createSizedArray(c.l ? c.l.length : 0);
      var m = false;
      c.fc ? (m = true, this.values.fill = this.buildColor(c.fc)) : this.values.fill = "rgba(0,0,0,0)", this.fill = m;
      var u = false;
      c.sc && (u = true, this.values.stroke = this.buildColor(c.sc), this.values.sWidth = c.sw);
      var d = this.globalData.fontManager.getFontByName(c.f), g = c.l, y = this.mHelper;
      this.stroke = u, this.values.fValue = c.finalSize + "px " + this.globalData.fontManager.getFontByName(c.f).fFamily, e = c.finalText.length;
      var v = this.data.singleShape, b = 1e-3 * c.tr * c.finalSize, x = 0, _ = 0, k = true, C = 0;
      for (t = 0; t < e; t += 1) {
        s = (i = this.globalData.fontManager.getCharData(c.finalText[t], d.fStyle, this.globalData.fontManager.getFontByName(c.f).fFamily)) && i.data || {}, y.reset(), v && g[t].n && (x = -b, _ += c.yOffset, _ += +!!k, k = false), h = (n = s.shapes ? s.shapes[0].it : []).length, y.scale(c.finalSize / 100, c.finalSize / 100), v && this.applyTextPropertiesToMatrix(c, y, g[t].line, x, _), p = createSizedArray(h - 1);
        var P = 0;
        for (o = 0; o < h; o += 1) if ("sh" === n[o].ty) {
          for (r = 1, a = n[o].ks.k.i.length, l = n[o].ks.k, f = []; r < a; r += 1) 1 === r && f.push(y.applyToX(l.v[0][0], l.v[0][1], 0), y.applyToY(l.v[0][0], l.v[0][1], 0)), f.push(y.applyToX(l.o[r - 1][0], l.o[r - 1][1], 0), y.applyToY(l.o[r - 1][0], l.o[r - 1][1], 0), y.applyToX(l.i[r][0], l.i[r][1], 0), y.applyToY(l.i[r][0], l.i[r][1], 0), y.applyToX(l.v[r][0], l.v[r][1], 0), y.applyToY(l.v[r][0], l.v[r][1], 0));
          f.push(y.applyToX(l.o[r - 1][0], l.o[r - 1][1], 0), y.applyToY(l.o[r - 1][0], l.o[r - 1][1], 0), y.applyToX(l.i[0][0], l.i[0][1], 0), y.applyToY(l.i[0][0], l.i[0][1], 0), y.applyToX(l.v[0][0], l.v[0][1], 0), y.applyToY(l.v[0][0], l.v[0][1], 0)), p[P] = f, P += 1;
        }
        v && (x += g[t].l, x += b), this.textSpans[C] ? this.textSpans[C].elem = p : this.textSpans[C] = { elem: p }, C += 1;
      }
    }, CVTextElement.prototype.renderInnerContent = function() {
      this.validateText(), this.canvasContext.font = this.values.fValue, this.globalData.renderer.ctxLineCap("butt"), this.globalData.renderer.ctxLineJoin("miter"), this.globalData.renderer.ctxMiterLimit(4), this.data.singleShape || this.textAnimator.getMeasures(this.textProperty.currentData, this.lettersChangedFlag);
      var t, e, i, s, r, a, n, o, h, l = this.textAnimator.renderedLetters, p = this.textProperty.currentData.l;
      e = p.length;
      var f = null, c = null, m = null, u = this.globalData.renderer;
      for (t = 0; t < e; t += 1) if (!p[t].n) {
        if ((n = l[t]) && (u.save(), u.ctxTransform(n.p), u.ctxOpacity(n.o)), this.fill) {
          for (n && n.fc ? f !== n.fc && (u.ctxFillStyle(n.fc), f = n.fc) : f !== this.values.fill && (f = this.values.fill, u.ctxFillStyle(this.values.fill)), s = (o = this.textSpans[t].elem).length, this.globalData.canvasContext.beginPath(), i = 0; i < s; i += 1) for (a = (h = o[i]).length, this.globalData.canvasContext.moveTo(h[0], h[1]), r = 2; r < a; r += 6) this.globalData.canvasContext.bezierCurveTo(h[r], h[r + 1], h[r + 2], h[r + 3], h[r + 4], h[r + 5]);
          this.globalData.canvasContext.closePath(), u.ctxFill();
        }
        if (this.stroke) {
          for (n && n.sw ? m !== n.sw && (m = n.sw, u.ctxLineWidth(n.sw)) : m !== this.values.sWidth && (m = this.values.sWidth, u.ctxLineWidth(this.values.sWidth)), n && n.sc ? c !== n.sc && (c = n.sc, u.ctxStrokeStyle(n.sc)) : c !== this.values.stroke && (c = this.values.stroke, u.ctxStrokeStyle(this.values.stroke)), s = (o = this.textSpans[t].elem).length, this.globalData.canvasContext.beginPath(), i = 0; i < s; i += 1) for (a = (h = o[i]).length, this.globalData.canvasContext.moveTo(h[0], h[1]), r = 2; r < a; r += 6) this.globalData.canvasContext.bezierCurveTo(h[r], h[r + 1], h[r + 2], h[r + 3], h[r + 4], h[r + 5]);
          this.globalData.canvasContext.closePath(), u.ctxStroke();
        }
        n && this.globalData.renderer.restore();
      }
    }, extendPrototype([BaseElement, TransformElement, CVBaseElement, HierarchyElement, FrameElement, RenderableElement], CVImageElement), CVImageElement.prototype.initElement = SVGShapeElement.prototype.initElement, CVImageElement.prototype.prepareFrame = IImageElement.prototype.prepareFrame, CVImageElement.prototype.createContent = function() {
      if (this.img.width && (this.assetData.w !== this.img.width || this.assetData.h !== this.img.height)) {
        var t, e, i = createTag("canvas");
        i.width = this.assetData.w, i.height = this.assetData.h;
        var s = i.getContext("2d"), r = this.img.width, a = this.img.height, n = r / a, o = this.assetData.w / this.assetData.h, h = this.assetData.pr || this.globalData.renderConfig.imagePreserveAspectRatio;
        n > o && "xMidYMid slice" === h || n < o && "xMidYMid slice" !== h ? t = (e = a) * o : e = (t = r) / o, s.drawImage(this.img, (r - t) / 2, (a - e) / 2, t, e, 0, 0, this.assetData.w, this.assetData.h), this.img = i;
      }
    }, CVImageElement.prototype.renderInnerContent = function() {
      this.canvasContext.drawImage(this.img, 0, 0);
    }, CVImageElement.prototype.destroy = function() {
      this.img = null;
    }, extendPrototype([BaseElement, TransformElement, CVBaseElement, HierarchyElement, FrameElement, RenderableElement], CVSolidElement), CVSolidElement.prototype.initElement = SVGShapeElement.prototype.initElement, CVSolidElement.prototype.prepareFrame = IImageElement.prototype.prepareFrame, CVSolidElement.prototype.renderInnerContent = function() {
      this.globalData.renderer.ctxFillStyle(this.data.sc), this.globalData.renderer.ctxFillRect(0, 0, this.data.sw, this.data.sh);
    }, extendPrototype([BaseRenderer], CanvasRendererBase), CanvasRendererBase.prototype.createShape = function(t) {
      return new CVShapeElement(t, this.globalData, this);
    }, CanvasRendererBase.prototype.createText = function(t) {
      return new CVTextElement(t, this.globalData, this);
    }, CanvasRendererBase.prototype.createImage = function(t) {
      return new CVImageElement(t, this.globalData, this);
    }, CanvasRendererBase.prototype.createSolid = function(t) {
      return new CVSolidElement(t, this.globalData, this);
    }, CanvasRendererBase.prototype.createNull = SVGRenderer.prototype.createNull, CanvasRendererBase.prototype.ctxTransform = function(t) {
      (1 !== t[0] || 0 !== t[1] || 0 !== t[4] || 1 !== t[5] || 0 !== t[12] || 0 !== t[13]) && this.canvasContext.transform(t[0], t[1], t[4], t[5], t[12], t[13]);
    }, CanvasRendererBase.prototype.ctxOpacity = function(t) {
      this.canvasContext.globalAlpha *= t < 0 ? 0 : t;
    }, CanvasRendererBase.prototype.ctxFillStyle = function(t) {
      this.canvasContext.fillStyle = t;
    }, CanvasRendererBase.prototype.ctxStrokeStyle = function(t) {
      this.canvasContext.strokeStyle = t;
    }, CanvasRendererBase.prototype.ctxLineWidth = function(t) {
      this.canvasContext.lineWidth = t;
    }, CanvasRendererBase.prototype.ctxLineCap = function(t) {
      this.canvasContext.lineCap = t;
    }, CanvasRendererBase.prototype.ctxLineJoin = function(t) {
      this.canvasContext.lineJoin = t;
    }, CanvasRendererBase.prototype.ctxMiterLimit = function(t) {
      this.canvasContext.miterLimit = t;
    }, CanvasRendererBase.prototype.ctxFill = function(t) {
      this.canvasContext.fill(t);
    }, CanvasRendererBase.prototype.ctxFillRect = function(t, e, i, s) {
      this.canvasContext.fillRect(t, e, i, s);
    }, CanvasRendererBase.prototype.ctxStroke = function() {
      this.canvasContext.stroke();
    }, CanvasRendererBase.prototype.reset = function() {
      if (!this.renderConfig.clearCanvas) return void this.canvasContext.restore();
      this.contextData.reset();
    }, CanvasRendererBase.prototype.save = function() {
      this.canvasContext.save();
    }, CanvasRendererBase.prototype.restore = function(t) {
      if (!this.renderConfig.clearCanvas) return void this.canvasContext.restore();
      t && (this.globalData.blendMode = "source-over"), this.contextData.restore(t);
    }, CanvasRendererBase.prototype.configAnimation = function(t) {
      if (this.animationItem.wrapper) {
        this.animationItem.container = createTag("canvas");
        var e = this.animationItem.container.style;
        e.width = "100%", e.height = "100%";
        var i = "0px 0px 0px";
        e.transformOrigin = i, e.mozTransformOrigin = i, e.webkitTransformOrigin = i, e["-webkit-transform"] = i, e.contentVisibility = this.renderConfig.contentVisibility, this.animationItem.wrapper.appendChild(this.animationItem.container), this.canvasContext = this.animationItem.container.getContext("2d"), this.renderConfig.className && this.animationItem.container.setAttribute("class", this.renderConfig.className), this.renderConfig.id && this.animationItem.container.setAttribute("id", this.renderConfig.id);
      } else this.canvasContext = this.renderConfig.context;
      this.contextData.setContext(this.canvasContext), this.data = t, this.layers = t.layers, this.transformCanvas = { w: t.w, h: t.h, sx: 0, sy: 0, tx: 0, ty: 0 }, this.setupGlobalData(t, document.body), this.globalData.canvasContext = this.canvasContext, this.globalData.renderer = this, this.globalData.isDashed = false, this.globalData.progressiveLoad = this.renderConfig.progressiveLoad, this.globalData.transformCanvas = this.transformCanvas, this.elements = createSizedArray(t.layers.length), this.updateContainerSize();
    }, CanvasRendererBase.prototype.updateContainerSize = function(t, e) {
      if (this.reset(), t ? (i = t, s = e, this.canvasContext.canvas.width = i, this.canvasContext.canvas.height = s) : (this.animationItem.wrapper && this.animationItem.container ? (i = this.animationItem.wrapper.offsetWidth, s = this.animationItem.wrapper.offsetHeight) : (i = this.canvasContext.canvas.width, s = this.canvasContext.canvas.height), this.canvasContext.canvas.width = i * this.renderConfig.dpr, this.canvasContext.canvas.height = s * this.renderConfig.dpr), -1 !== this.renderConfig.preserveAspectRatio.indexOf("meet") || -1 !== this.renderConfig.preserveAspectRatio.indexOf("slice")) {
        var i, s, r, a, n = this.renderConfig.preserveAspectRatio.split(" "), o = n[1] || "meet", h = n[0] || "xMidYMid", l = h.substr(0, 4), p = h.substr(4);
        r = i / s, (a = this.transformCanvas.w / this.transformCanvas.h) > r && "meet" === o || a < r && "slice" === o ? (this.transformCanvas.sx = i / (this.transformCanvas.w / this.renderConfig.dpr), this.transformCanvas.sy = i / (this.transformCanvas.w / this.renderConfig.dpr)) : (this.transformCanvas.sx = s / (this.transformCanvas.h / this.renderConfig.dpr), this.transformCanvas.sy = s / (this.transformCanvas.h / this.renderConfig.dpr)), "xMid" === l && (a < r && "meet" === o || a > r && "slice" === o) ? this.transformCanvas.tx = (i - this.transformCanvas.w * (s / this.transformCanvas.h)) / 2 * this.renderConfig.dpr : "xMax" === l && (a < r && "meet" === o || a > r && "slice" === o) ? this.transformCanvas.tx = (i - this.transformCanvas.w * (s / this.transformCanvas.h)) * this.renderConfig.dpr : this.transformCanvas.tx = 0, "YMid" === p && (a > r && "meet" === o || a < r && "slice" === o) ? this.transformCanvas.ty = (s - this.transformCanvas.h * (i / this.transformCanvas.w)) / 2 * this.renderConfig.dpr : "YMax" === p && (a > r && "meet" === o || a < r && "slice" === o) ? this.transformCanvas.ty = (s - this.transformCanvas.h * (i / this.transformCanvas.w)) * this.renderConfig.dpr : this.transformCanvas.ty = 0;
      } else "none" === this.renderConfig.preserveAspectRatio ? (this.transformCanvas.sx = i / (this.transformCanvas.w / this.renderConfig.dpr), this.transformCanvas.sy = s / (this.transformCanvas.h / this.renderConfig.dpr)) : (this.transformCanvas.sx = this.renderConfig.dpr, this.transformCanvas.sy = this.renderConfig.dpr), this.transformCanvas.tx = 0, this.transformCanvas.ty = 0;
      this.transformCanvas.props = [this.transformCanvas.sx, 0, 0, 0, 0, this.transformCanvas.sy, 0, 0, 0, 0, 1, 0, this.transformCanvas.tx, this.transformCanvas.ty, 0, 1], this.ctxTransform(this.transformCanvas.props), this.canvasContext.beginPath(), this.canvasContext.rect(0, 0, this.transformCanvas.w, this.transformCanvas.h), this.canvasContext.closePath(), this.canvasContext.clip(), this.renderFrame(this.renderedFrame, true);
    }, CanvasRendererBase.prototype.destroy = function() {
      var t;
      for (this.renderConfig.clearCanvas && this.animationItem.wrapper && (this.animationItem.wrapper.innerText = ""), t = (this.layers ? this.layers.length : 0) - 1; t >= 0; t -= 1) this.elements[t] && this.elements[t].destroy && this.elements[t].destroy();
      this.elements.length = 0, this.globalData.canvasContext = null, this.animationItem.container = null, this.destroyed = true;
    }, CanvasRendererBase.prototype.renderFrame = function(t, e) {
      if ((this.renderedFrame !== t || true !== this.renderConfig.clearCanvas || e) && !this.destroyed && -1 !== t) {
        this.renderedFrame = t, this.globalData.frameNum = t - this.animationItem._isFirstFrame, this.globalData.frameId += 1, this.globalData._mdf = !this.renderConfig.clearCanvas || e, this.globalData.projectInterface.currentFrame = t;
        var i, s = this.layers.length;
        for (this.completeLayers || this.checkLayers(t), i = s - 1; i >= 0; i -= 1) (this.completeLayers || this.elements[i]) && this.elements[i].prepareFrame(t - this.layers[i].st);
        if (this.globalData._mdf) {
          for (true === this.renderConfig.clearCanvas ? this.canvasContext.clearRect(0, 0, this.transformCanvas.w, this.transformCanvas.h) : this.save(), i = s - 1; i >= 0; i -= 1) (this.completeLayers || this.elements[i]) && this.elements[i].renderFrame();
          true !== this.renderConfig.clearCanvas && this.restore();
        }
      }
    }, CanvasRendererBase.prototype.buildItem = function(t) {
      var e = this.elements;
      if (!e[t] && 99 !== this.layers[t].ty) {
        var i = this.createItem(this.layers[t], this, this.globalData);
        e[t] = i, i.initExpressions();
      }
    }, CanvasRendererBase.prototype.checkPendingElements = function() {
      for (; this.pendingElements.length; ) this.pendingElements.pop().checkParenting();
    }, CanvasRendererBase.prototype.hide = function() {
      this.animationItem.container.style.display = "none";
    }, CanvasRendererBase.prototype.show = function() {
      this.animationItem.container.style.display = "block";
    }, CVContextData.prototype.duplicate = function() {
      var t = 2 * this._length, e = 0;
      for (e = this._length; e < t; e += 1) this.stack[e] = new CanvasContext();
      this._length = t;
    }, CVContextData.prototype.reset = function() {
      this.cArrPos = 0, this.cTr.reset(), this.stack[this.cArrPos].opacity = 1;
    }, CVContextData.prototype.restore = function(t) {
      this.cArrPos -= 1;
      var e, i = this.stack[this.cArrPos], s = i.transform, r = this.cTr.props;
      for (e = 0; e < 16; e += 1) r[e] = s[e];
      if (t) {
        this.nativeContext.restore();
        var a = this.stack[this.cArrPos + 1];
        this.appliedFillStyle = a.fillStyle, this.appliedStrokeStyle = a.strokeStyle, this.appliedLineWidth = a.lineWidth, this.appliedLineCap = a.lineCap, this.appliedLineJoin = a.lineJoin, this.appliedMiterLimit = a.miterLimit;
      }
      this.nativeContext.setTransform(s[0], s[1], s[4], s[5], s[12], s[13]), (t || -1 !== i.opacity && this.currentOpacity !== i.opacity) && (this.nativeContext.globalAlpha = i.opacity, this.currentOpacity = i.opacity), this.currentFillStyle = i.fillStyle, this.currentStrokeStyle = i.strokeStyle, this.currentLineWidth = i.lineWidth, this.currentLineCap = i.lineCap, this.currentLineJoin = i.lineJoin, this.currentMiterLimit = i.miterLimit;
    }, CVContextData.prototype.save = function(t) {
      t && this.nativeContext.save();
      var e, i = this.cTr.props;
      this._length <= this.cArrPos && this.duplicate();
      var s = this.stack[this.cArrPos];
      for (e = 0; e < 16; e += 1) s.transform[e] = i[e];
      this.cArrPos += 1;
      var r = this.stack[this.cArrPos];
      r.opacity = s.opacity, r.fillStyle = s.fillStyle, r.strokeStyle = s.strokeStyle, r.lineWidth = s.lineWidth, r.lineCap = s.lineCap, r.lineJoin = s.lineJoin, r.miterLimit = s.miterLimit;
    }, CVContextData.prototype.setOpacity = function(t) {
      this.stack[this.cArrPos].opacity = t;
    }, CVContextData.prototype.setContext = function(t) {
      this.nativeContext = t;
    }, CVContextData.prototype.fillStyle = function(t) {
      this.stack[this.cArrPos].fillStyle !== t && (this.currentFillStyle = t, this.stack[this.cArrPos].fillStyle = t);
    }, CVContextData.prototype.strokeStyle = function(t) {
      this.stack[this.cArrPos].strokeStyle !== t && (this.currentStrokeStyle = t, this.stack[this.cArrPos].strokeStyle = t);
    }, CVContextData.prototype.lineWidth = function(t) {
      this.stack[this.cArrPos].lineWidth !== t && (this.currentLineWidth = t, this.stack[this.cArrPos].lineWidth = t);
    }, CVContextData.prototype.lineCap = function(t) {
      this.stack[this.cArrPos].lineCap !== t && (this.currentLineCap = t, this.stack[this.cArrPos].lineCap = t);
    }, CVContextData.prototype.lineJoin = function(t) {
      this.stack[this.cArrPos].lineJoin !== t && (this.currentLineJoin = t, this.stack[this.cArrPos].lineJoin = t);
    }, CVContextData.prototype.miterLimit = function(t) {
      this.stack[this.cArrPos].miterLimit !== t && (this.currentMiterLimit = t, this.stack[this.cArrPos].miterLimit = t);
    }, CVContextData.prototype.transform = function(t) {
      this.transformMat.cloneFromProps(t);
      var e = this.cTr;
      this.transformMat.multiply(e), e.cloneFromProps(this.transformMat.props);
      var i = e.props;
      this.nativeContext.setTransform(i[0], i[1], i[4], i[5], i[12], i[13]);
    }, CVContextData.prototype.opacity = function(t) {
      var e = this.stack[this.cArrPos].opacity;
      e *= t < 0 ? 0 : t, this.stack[this.cArrPos].opacity !== e && (this.currentOpacity !== t && (this.nativeContext.globalAlpha = t, this.currentOpacity = t), this.stack[this.cArrPos].opacity = e);
    }, CVContextData.prototype.fill = function(t) {
      this.appliedFillStyle !== this.currentFillStyle && (this.appliedFillStyle = this.currentFillStyle, this.nativeContext.fillStyle = this.appliedFillStyle), this.nativeContext.fill(t);
    }, CVContextData.prototype.fillRect = function(t, e, i, s) {
      this.appliedFillStyle !== this.currentFillStyle && (this.appliedFillStyle = this.currentFillStyle, this.nativeContext.fillStyle = this.appliedFillStyle), this.nativeContext.fillRect(t, e, i, s);
    }, CVContextData.prototype.stroke = function() {
      this.appliedStrokeStyle !== this.currentStrokeStyle && (this.appliedStrokeStyle = this.currentStrokeStyle, this.nativeContext.strokeStyle = this.appliedStrokeStyle), this.appliedLineWidth !== this.currentLineWidth && (this.appliedLineWidth = this.currentLineWidth, this.nativeContext.lineWidth = this.appliedLineWidth), this.appliedLineCap !== this.currentLineCap && (this.appliedLineCap = this.currentLineCap, this.nativeContext.lineCap = this.appliedLineCap), this.appliedLineJoin !== this.currentLineJoin && (this.appliedLineJoin = this.currentLineJoin, this.nativeContext.lineJoin = this.appliedLineJoin), this.appliedMiterLimit !== this.currentMiterLimit && (this.appliedMiterLimit = this.currentMiterLimit, this.nativeContext.miterLimit = this.appliedMiterLimit), this.nativeContext.stroke();
    }, extendPrototype([CanvasRendererBase, ICompElement, CVBaseElement], CVCompElement), CVCompElement.prototype.renderInnerContent = function() {
      var t, e = this.canvasContext;
      for (e.beginPath(), e.moveTo(0, 0), e.lineTo(this.data.w, 0), e.lineTo(this.data.w, this.data.h), e.lineTo(0, this.data.h), e.lineTo(0, 0), e.clip(), t = this.layers.length - 1; t >= 0; t -= 1) (this.completeLayers || this.elements[t]) && this.elements[t].renderFrame();
    }, CVCompElement.prototype.destroy = function() {
      var t;
      for (t = this.layers.length - 1; t >= 0; t -= 1) this.elements[t] && this.elements[t].destroy();
      this.layers = null, this.elements = null;
    }, CVCompElement.prototype.createComp = function(t) {
      return new CVCompElement(t, this.globalData, this);
    }, extendPrototype([CanvasRendererBase], CanvasRenderer), CanvasRenderer.prototype.createComp = function(t) {
      return new CVCompElement(t, this.globalData, this);
    }, HBaseElement.prototype = { checkBlendMode: function() {
    }, initRendererElement: function() {
      this.baseElement = createTag(this.data.tg || "div"), this.data.hasMask ? (this.svgElement = createNS("svg"), this.layerElement = createNS("g"), this.maskedElement = this.layerElement, this.svgElement.appendChild(this.layerElement), this.baseElement.appendChild(this.svgElement)) : this.layerElement = this.baseElement, styleDiv(this.baseElement);
    }, createContainerElements: function() {
      this.renderableEffectsManager = new CVEffects(this), this.transformedElement = this.baseElement, this.maskedElement = this.layerElement, this.data.ln && this.layerElement.setAttribute("id", this.data.ln), this.data.cl && this.layerElement.setAttribute("class", this.data.cl), 0 !== this.data.bm && this.setBlendMode();
    }, renderElement: function() {
      var t = this.transformedElement ? this.transformedElement.style : {};
      if (this.finalTransform._matMdf) {
        var e = this.finalTransform.mat.toCSS();
        t.transform = e, t.webkitTransform = e;
      }
      this.finalTransform._opMdf && (t.opacity = this.finalTransform.mProp.o.v);
    }, renderFrame: function() {
      this.data.hd || this.hidden || (this.renderTransform(), this.renderRenderable(), this.renderElement(), this.renderInnerContent(), this._isFirstFrame && (this._isFirstFrame = false));
    }, destroy: function() {
      this.layerElement = null, this.transformedElement = null, this.matteElement && (this.matteElement = null), this.maskManager && (this.maskManager.destroy(), this.maskManager = null);
    }, createRenderableComponents: function() {
      this.maskManager = new MaskElement(this.data, this, this.globalData);
    }, addEffects: function() {
    }, setMatte: function() {
    } }, HBaseElement.prototype.getBaseElement = SVGBaseElement.prototype.getBaseElement, HBaseElement.prototype.destroyBaseElement = HBaseElement.prototype.destroy, HBaseElement.prototype.buildElementParenting = BaseRenderer.prototype.buildElementParenting, extendPrototype([BaseElement, TransformElement, HBaseElement, HierarchyElement, FrameElement, RenderableDOMElement], HSolidElement), HSolidElement.prototype.createContent = function() {
      var t;
      this.data.hasMask ? ((t = createNS("rect")).setAttribute("width", this.data.sw), t.setAttribute("height", this.data.sh), t.setAttribute("fill", this.data.sc), this.svgElement.setAttribute("width", this.data.sw), this.svgElement.setAttribute("height", this.data.sh)) : ((t = createTag("div")).style.width = this.data.sw + "px", t.style.height = this.data.sh + "px", t.style.backgroundColor = this.data.sc), this.layerElement.appendChild(t);
    }, extendPrototype([BaseElement, TransformElement, HSolidElement, SVGShapeElement, HBaseElement, HierarchyElement, FrameElement, RenderableElement], HShapeElement), HShapeElement.prototype._renderShapeFrame = HShapeElement.prototype.renderInnerContent, HShapeElement.prototype.createContent = function() {
      var t;
      if (this.baseElement.style.fontSize = 0, this.data.hasMask) this.layerElement.appendChild(this.shapesContainer), t = this.svgElement;
      else {
        t = createNS("svg");
        var e = this.comp.data ? this.comp.data : this.globalData.compSize;
        t.setAttribute("width", e.w), t.setAttribute("height", e.h), t.appendChild(this.shapesContainer), this.layerElement.appendChild(t);
      }
      this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, this.shapesContainer, 0, [], true), this.filterUniqueShapes(), this.shapeCont = t;
    }, HShapeElement.prototype.getTransformedPoint = function(t, e) {
      var i, s = t.length;
      for (i = 0; i < s; i += 1) e = t[i].mProps.v.applyToPointArray(e[0], e[1], 0);
      return e;
    }, HShapeElement.prototype.calculateShapeBoundingBox = function(t, e) {
      var i, s, r, a, n, o = t.sh.v, h = t.transformers, l = o._length;
      if (!(l <= 1)) {
        for (i = 0; i < l - 1; i += 1) s = this.getTransformedPoint(h, o.v[i]), r = this.getTransformedPoint(h, o.o[i]), a = this.getTransformedPoint(h, o.i[i + 1]), n = this.getTransformedPoint(h, o.v[i + 1]), this.checkBounds(s, r, a, n, e);
        o.c && (s = this.getTransformedPoint(h, o.v[i]), r = this.getTransformedPoint(h, o.o[i]), a = this.getTransformedPoint(h, o.i[0]), n = this.getTransformedPoint(h, o.v[0]), this.checkBounds(s, r, a, n, e));
      }
    }, HShapeElement.prototype.checkBounds = function(t, e, i, s, r) {
      this.getBoundsOfCurve(t, e, i, s);
      var a = this.shapeBoundingBox;
      r.x = bmMin(a.left, r.x), r.xMax = bmMax(a.right, r.xMax), r.y = bmMin(a.top, r.y), r.yMax = bmMax(a.bottom, r.yMax);
    }, HShapeElement.prototype.shapeBoundingBox = { left: 0, right: 0, top: 0, bottom: 0 }, HShapeElement.prototype.tempBoundingBox = { x: 0, xMax: 0, y: 0, yMax: 0, width: 0, height: 0 }, HShapeElement.prototype.getBoundsOfCurve = function(t, e, i, s) {
      for (var r, a, n, o, h, l, p, f = [[t[0], s[0]], [t[1], s[1]]], c = 0; c < 2; ++c) a = 6 * t[c] - 12 * e[c] + 6 * i[c], r = -3 * t[c] + 9 * e[c] - 9 * i[c] + 3 * s[c], n = 3 * e[c] - 3 * t[c], a |= 0, n |= 0, 0 == (r |= 0) && 0 === a || (0 === r ? (o = -n / a) > 0 && o < 1 && f[c].push(this.calculateF(o, t, e, i, s, c)) : (h = a * a - 4 * n * r) >= 0 && ((l = (-a + bmSqrt(h)) / (2 * r)) > 0 && l < 1 && f[c].push(this.calculateF(l, t, e, i, s, c)), (p = (-a - bmSqrt(h)) / (2 * r)) > 0 && p < 1 && f[c].push(this.calculateF(p, t, e, i, s, c))));
      this.shapeBoundingBox.left = bmMin.apply(null, f[0]), this.shapeBoundingBox.top = bmMin.apply(null, f[1]), this.shapeBoundingBox.right = bmMax.apply(null, f[0]), this.shapeBoundingBox.bottom = bmMax.apply(null, f[1]);
    }, HShapeElement.prototype.calculateF = function(t, e, i, s, r, a) {
      return bmPow(1 - t, 3) * e[a] + 3 * bmPow(1 - t, 2) * t * i[a] + 3 * (1 - t) * bmPow(t, 2) * s[a] + bmPow(t, 3) * r[a];
    }, HShapeElement.prototype.calculateBoundingBox = function(t, e) {
      var i, s = t.length;
      for (i = 0; i < s; i += 1) t[i] && t[i].sh ? this.calculateShapeBoundingBox(t[i], e) : t[i] && t[i].it ? this.calculateBoundingBox(t[i].it, e) : t[i] && t[i].style && t[i].w && this.expandStrokeBoundingBox(t[i].w, e);
    }, HShapeElement.prototype.expandStrokeBoundingBox = function(t, e) {
      var i = 0;
      if (t.keyframes) {
        for (var s = 0; s < t.keyframes.length; s += 1) {
          var r = t.keyframes[s].s;
          r > i && (i = r);
        }
        i *= t.mult;
      } else i = t.v * t.mult;
      e.x -= i, e.xMax += i, e.y -= i, e.yMax += i;
    }, HShapeElement.prototype.currentBoxContains = function(t) {
      return this.currentBBox.x <= t.x && this.currentBBox.y <= t.y && this.currentBBox.width + this.currentBBox.x >= t.x + t.width && this.currentBBox.height + this.currentBBox.y >= t.y + t.height;
    }, HShapeElement.prototype.renderInnerContent = function() {
      if (this._renderShapeFrame(), !this.hidden && (this._isFirstFrame || this._mdf)) {
        var t = this.tempBoundingBox, e = 999999;
        if (t.x = 999999, t.xMax = -e, t.y = e, t.yMax = -e, this.calculateBoundingBox(this.itemsData, t), t.width = t.xMax < t.x ? 0 : t.xMax - t.x, t.height = t.yMax < t.y ? 0 : t.yMax - t.y, !this.currentBoxContains(t)) {
          var i = false;
          if (this.currentBBox.w !== t.width && (this.currentBBox.w = t.width, this.shapeCont.setAttribute("width", t.width), i = true), this.currentBBox.h !== t.height && (this.currentBBox.h = t.height, this.shapeCont.setAttribute("height", t.height), i = true), i || this.currentBBox.x !== t.x || this.currentBBox.y !== t.y) {
            this.currentBBox.w = t.width, this.currentBBox.h = t.height, this.currentBBox.x = t.x, this.currentBBox.y = t.y, this.shapeCont.setAttribute("viewBox", this.currentBBox.x + " " + this.currentBBox.y + " " + this.currentBBox.w + " " + this.currentBBox.h);
            var s = this.shapeCont.style, r = "translate(" + this.currentBBox.x + "px," + this.currentBBox.y + "px)";
            s.transform = r, s.webkitTransform = r;
          }
        }
      }
    }, extendPrototype([BaseElement, TransformElement, HBaseElement, HierarchyElement, FrameElement, RenderableDOMElement, ITextElement], HTextElement), HTextElement.prototype.createContent = function() {
      if (this.isMasked = this.checkMasks(), this.isMasked) {
        this.renderType = "svg", this.compW = this.comp.data.w, this.compH = this.comp.data.h, this.svgElement.setAttribute("width", this.compW), this.svgElement.setAttribute("height", this.compH);
        var t = createNS("g");
        this.maskedElement.appendChild(t), this.innerElem = t;
      } else this.renderType = "html", this.innerElem = this.layerElement;
      this.checkParenting();
    }, HTextElement.prototype.buildNewText = function() {
      var t = this.textProperty.currentData;
      this.renderedLetters = createSizedArray(t.l ? t.l.length : 0);
      var e = this.innerElem.style, i = t.fc ? this.buildColor(t.fc) : "rgba(0,0,0,0)";
      e.fill = i, e.color = i, t.sc && (e.stroke = this.buildColor(t.sc), e.strokeWidth = t.sw + "px");
      var s = this.globalData.fontManager.getFontByName(t.f);
      if (!this.globalData.fontManager.chars) if (e.fontSize = t.finalSize + "px", e.lineHeight = t.finalSize + "px", s.fClass) this.innerElem.className = s.fClass;
      else {
        e.fontFamily = s.fFamily;
        var r = t.fWeight;
        e.fontStyle = t.fStyle, e.fontWeight = r;
      }
      var a = t.l;
      p = a.length;
      var n = this.mHelper, o = "", h = 0;
      for (l = 0; l < p; l += 1) {
        if (this.globalData.fontManager.chars ? (this.textPaths[h] ? f = this.textPaths[h] : ((f = createNS("path")).setAttribute("stroke-linecap", lineCapEnum[1]), f.setAttribute("stroke-linejoin", lineJoinEnum[2]), f.setAttribute("stroke-miterlimit", "4")), this.isMasked || (this.textSpans[h] ? m = (c = this.textSpans[h]).children[0] : ((c = createTag("div")).style.lineHeight = 0, (m = createNS("svg")).appendChild(f), styleDiv(c)))) : this.isMasked ? f = this.textPaths[h] ? this.textPaths[h] : createNS("text") : this.textSpans[h] ? (c = this.textSpans[h], f = this.textPaths[h]) : (styleDiv(c = createTag("span")), styleDiv(f = createTag("span")), c.appendChild(f)), this.globalData.fontManager.chars) {
          var l, p, f, c, m, u, d, g = this.globalData.fontManager.getCharData(t.finalText[l], s.fStyle, this.globalData.fontManager.getFontByName(t.f).fFamily);
          if (d = g ? g.data : null, n.reset(), d && d.shapes && d.shapes.length && (u = d.shapes[0].it, n.scale(t.finalSize / 100, t.finalSize / 100), o = this.createPathShape(n, u), f.setAttribute("d", o)), this.isMasked) this.innerElem.appendChild(f);
          else {
            if (this.innerElem.appendChild(c), d && d.shapes) {
              document.body.appendChild(m);
              var y = m.getBBox();
              m.setAttribute("width", y.width + 2), m.setAttribute("height", y.height + 2), m.setAttribute("viewBox", y.x - 1 + " " + (y.y - 1) + " " + (y.width + 2) + " " + (y.height + 2));
              var v = m.style, b = "translate(" + (y.x - 1) + "px," + (y.y - 1) + "px)";
              v.transform = b, v.webkitTransform = b, a[l].yOffset = y.y - 1;
            } else m.setAttribute("width", 1), m.setAttribute("height", 1);
            c.appendChild(m);
          }
        } else if (f.textContent = a[l].val, f.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve"), this.isMasked) this.innerElem.appendChild(f);
        else {
          this.innerElem.appendChild(c);
          var x = f.style, _ = "translate3d(0," + -t.finalSize / 1.2 + "px,0)";
          x.transform = _, x.webkitTransform = _;
        }
        this.isMasked ? this.textSpans[h] = f : this.textSpans[h] = c, this.textSpans[h].style.display = "block", this.textPaths[h] = f, h += 1;
      }
      for (; h < this.textSpans.length; ) this.textSpans[h].style.display = "none", h += 1;
    }, HTextElement.prototype.renderInnerContent = function() {
      if (this.validateText(), this.data.singleShape) {
        if (!this._isFirstFrame && !this.lettersChangedFlag) return;
        if (this.isMasked && this.finalTransform._matMdf) {
          this.svgElement.setAttribute("viewBox", -this.finalTransform.mProp.p.v[0] + " " + -this.finalTransform.mProp.p.v[1] + " " + this.compW + " " + this.compH);
          var t, e, i, s, r, a = this.svgElement.style, n = "translate(" + -this.finalTransform.mProp.p.v[0] + "px," + -this.finalTransform.mProp.p.v[1] + "px)";
          a.transform = n, a.webkitTransform = n;
        }
      }
      if (this.textAnimator.getMeasures(this.textProperty.currentData, this.lettersChangedFlag), this.lettersChangedFlag || this.textAnimator.lettersChangedFlag) {
        var o = 0, h = this.textAnimator.renderedLetters, l = this.textProperty.currentData.l;
        for (t = 0, e = l.length; t < e; t += 1) l[t].n ? o += 1 : (s = this.textSpans[t], r = this.textPaths[t], i = h[o], o += 1, i._mdf.m && (this.isMasked ? s.setAttribute("transform", i.m) : (s.style.webkitTransform = i.m, s.style.transform = i.m)), s.style.opacity = i.o, i.sw && i._mdf.sw && r.setAttribute("stroke-width", i.sw), i.sc && i._mdf.sc && r.setAttribute("stroke", i.sc), i.fc && i._mdf.fc && (r.setAttribute("fill", i.fc), r.style.color = i.fc));
        if (this.innerElem.getBBox && !this.hidden && (this._isFirstFrame || this._mdf)) {
          var p = this.innerElem.getBBox();
          this.currentBBox.w !== p.width && (this.currentBBox.w = p.width, this.svgElement.setAttribute("width", p.width)), this.currentBBox.h !== p.height && (this.currentBBox.h = p.height, this.svgElement.setAttribute("height", p.height));
          var f = 1;
          if (this.currentBBox.w !== p.width + 2 * f || this.currentBBox.h !== p.height + 2 * f || this.currentBBox.x !== p.x - f || this.currentBBox.y !== p.y - f) {
            this.currentBBox.w = p.width + 2 * f, this.currentBBox.h = p.height + 2 * f, this.currentBBox.x = p.x - f, this.currentBBox.y = p.y - f, this.svgElement.setAttribute("viewBox", this.currentBBox.x + " " + this.currentBBox.y + " " + this.currentBBox.w + " " + this.currentBBox.h), a = this.svgElement.style;
            var c = "translate(" + this.currentBBox.x + "px," + this.currentBBox.y + "px)";
            a.transform = c, a.webkitTransform = c;
          }
        }
      }
    }, extendPrototype([BaseElement, FrameElement, HierarchyElement], HCameraElement), HCameraElement.prototype.setup = function() {
      var t, e, i, s, r = this.comp.threeDElements.length;
      for (t = 0; t < r; t += 1) if ("3d" === (e = this.comp.threeDElements[t]).type) {
        i = e.perspectiveElem.style, s = e.container.style;
        var a = this.pe.v + "px", n = "0px 0px 0px", o = "matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";
        i.perspective = a, i.webkitPerspective = a, s.transformOrigin = n, s.mozTransformOrigin = n, s.webkitTransformOrigin = n, i.transform = o, i.webkitTransform = o;
      }
    }, HCameraElement.prototype.createElements = function() {
    }, HCameraElement.prototype.hide = function() {
    }, HCameraElement.prototype.renderFrame = function() {
      var t = this._isFirstFrame;
      if (this.hierarchy) for (i = 0, s = this.hierarchy.length; i < s; i += 1) t = this.hierarchy[i].finalTransform.mProp._mdf || t;
      if (t || this.pe._mdf || this.p && this.p._mdf || this.px && (this.px._mdf || this.py._mdf || this.pz._mdf) || this.rx._mdf || this.ry._mdf || this.rz._mdf || this.or._mdf || this.a && this.a._mdf) {
        if (this.mat.reset(), this.hierarchy) for (i = s = this.hierarchy.length - 1; i >= 0; i -= 1) {
          var e = this.hierarchy[i].finalTransform.mProp;
          this.mat.translate(-e.p.v[0], -e.p.v[1], e.p.v[2]), this.mat.rotateX(-e.or.v[0]).rotateY(-e.or.v[1]).rotateZ(e.or.v[2]), this.mat.rotateX(-e.rx.v).rotateY(-e.ry.v).rotateZ(e.rz.v), this.mat.scale(1 / e.s.v[0], 1 / e.s.v[1], 1 / e.s.v[2]), this.mat.translate(e.a.v[0], e.a.v[1], e.a.v[2]);
        }
        if (this.p ? this.mat.translate(-this.p.v[0], -this.p.v[1], this.p.v[2]) : this.mat.translate(-this.px.v, -this.py.v, this.pz.v), this.a) {
          var i, s, r = this.p ? [this.p.v[0] - this.a.v[0], this.p.v[1] - this.a.v[1], this.p.v[2] - this.a.v[2]] : [this.px.v - this.a.v[0], this.py.v - this.a.v[1], this.pz.v - this.a.v[2]], a = Math.sqrt(Math.pow(r[0], 2) + Math.pow(r[1], 2) + Math.pow(r[2], 2)), n = [r[0] / a, r[1] / a, r[2] / a], o = Math.sqrt(n[2] * n[2] + n[0] * n[0]), h = Math.atan2(n[1], o), l = Math.atan2(n[0], -n[2]);
          this.mat.rotateY(l).rotateX(-h);
        }
        this.mat.rotateX(-this.rx.v).rotateY(-this.ry.v).rotateZ(this.rz.v), this.mat.rotateX(-this.or.v[0]).rotateY(-this.or.v[1]).rotateZ(this.or.v[2]), this.mat.translate(this.globalData.compSize.w / 2, this.globalData.compSize.h / 2, 0), this.mat.translate(0, 0, this.pe.v);
        var p = !this._prevMat.equals(this.mat);
        if ((p || this.pe._mdf) && this.comp.threeDElements) {
          for (i = 0, s = this.comp.threeDElements.length; i < s; i += 1) if ("3d" === (f = this.comp.threeDElements[i]).type) {
            if (p) {
              var f, c, m, u = this.mat.toCSS();
              (m = f.container.style).transform = u, m.webkitTransform = u;
            }
            this.pe._mdf && ((c = f.perspectiveElem.style).perspective = this.pe.v + "px", c.webkitPerspective = this.pe.v + "px");
          }
          this.mat.clone(this._prevMat);
        }
      }
      this._isFirstFrame = false;
    }, HCameraElement.prototype.prepareFrame = function(t) {
      this.prepareProperties(t, true);
    }, HCameraElement.prototype.destroy = function() {
    }, HCameraElement.prototype.getBaseElement = function() {
      return null;
    }, extendPrototype([BaseElement, TransformElement, HBaseElement, HSolidElement, HierarchyElement, FrameElement, RenderableElement], HImageElement), HImageElement.prototype.createContent = function() {
      var t = this.globalData.getAssetsPath(this.assetData), e = new Image();
      this.data.hasMask ? (this.imageElem = createNS("image"), this.imageElem.setAttribute("width", this.assetData.w + "px"), this.imageElem.setAttribute("height", this.assetData.h + "px"), this.imageElem.setAttributeNS("http://www.w3.org/1999/xlink", "href", t), this.layerElement.appendChild(this.imageElem), this.baseElement.setAttribute("width", this.assetData.w), this.baseElement.setAttribute("height", this.assetData.h)) : this.layerElement.appendChild(e), e.crossOrigin = "anonymous", e.src = t, this.data.ln && this.baseElement.setAttribute("id", this.data.ln);
    }, extendPrototype([BaseRenderer], HybridRendererBase), HybridRendererBase.prototype.buildItem = SVGRenderer.prototype.buildItem, HybridRendererBase.prototype.checkPendingElements = function() {
      for (; this.pendingElements.length; ) this.pendingElements.pop().checkParenting();
    }, HybridRendererBase.prototype.appendElementInPos = function(t, e) {
      var i = t.getBaseElement();
      if (i) {
        var s = this.layers[e];
        if (s.ddd && this.supports3d) this.addTo3dContainer(i, e);
        else if (this.threeDElements) this.addTo3dContainer(i, e);
        else {
          for (var r, a, n = 0; n < e; ) this.elements[n] && true !== this.elements[n] && this.elements[n].getBaseElement && (a = this.elements[n], r = (this.layers[n].ddd ? this.getThreeDContainerByPos(n) : a.getBaseElement()) || r), n += 1;
          r ? s.ddd && this.supports3d || this.layerElement.insertBefore(i, r) : s.ddd && this.supports3d || this.layerElement.appendChild(i);
        }
      }
    }, HybridRendererBase.prototype.createShape = function(t) {
      return this.supports3d ? new HShapeElement(t, this.globalData, this) : new SVGShapeElement(t, this.globalData, this);
    }, HybridRendererBase.prototype.createText = function(t) {
      return this.supports3d ? new HTextElement(t, this.globalData, this) : new SVGTextLottieElement(t, this.globalData, this);
    }, HybridRendererBase.prototype.createCamera = function(t) {
      return this.camera = new HCameraElement(t, this.globalData, this), this.camera;
    }, HybridRendererBase.prototype.createImage = function(t) {
      return this.supports3d ? new HImageElement(t, this.globalData, this) : new IImageElement(t, this.globalData, this);
    }, HybridRendererBase.prototype.createSolid = function(t) {
      return this.supports3d ? new HSolidElement(t, this.globalData, this) : new ISolidElement(t, this.globalData, this);
    }, HybridRendererBase.prototype.createNull = SVGRenderer.prototype.createNull, HybridRendererBase.prototype.getThreeDContainerByPos = function(t) {
      for (var e = 0, i = this.threeDElements.length; e < i; ) {
        if (this.threeDElements[e].startPos <= t && this.threeDElements[e].endPos >= t) return this.threeDElements[e].perspectiveElem;
        e += 1;
      }
      return null;
    }, HybridRendererBase.prototype.createThreeDContainer = function(t, e) {
      var i, s, r = createTag("div");
      styleDiv(r);
      var a = createTag("div");
      if (styleDiv(a), "3d" === e) {
        (i = r.style).width = this.globalData.compSize.w + "px", i.height = this.globalData.compSize.h + "px";
        var n = "50% 50%";
        i.webkitTransformOrigin = n, i.mozTransformOrigin = n, i.transformOrigin = n;
        var o = "matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";
        (s = a.style).transform = o, s.webkitTransform = o;
      }
      r.appendChild(a);
      var h = { container: a, perspectiveElem: r, startPos: t, endPos: t, type: e };
      return this.threeDElements.push(h), h;
    }, HybridRendererBase.prototype.build3dContainers = function() {
      var t, e, i = this.layers.length, s = "";
      for (t = 0; t < i; t += 1) this.layers[t].ddd && 3 !== this.layers[t].ty ? "3d" !== s && (s = "3d", e = this.createThreeDContainer(t, "3d")) : "2d" !== s && (s = "2d", e = this.createThreeDContainer(t, "2d")), e.endPos = Math.max(e.endPos, t);
      for (t = (i = this.threeDElements.length) - 1; t >= 0; t -= 1) this.resizerElem.appendChild(this.threeDElements[t].perspectiveElem);
    }, HybridRendererBase.prototype.addTo3dContainer = function(t, e) {
      for (var i = 0, s = this.threeDElements.length; i < s; ) {
        if (e <= this.threeDElements[i].endPos) {
          for (var r, a = this.threeDElements[i].startPos; a < e; ) this.elements[a] && this.elements[a].getBaseElement && (r = this.elements[a].getBaseElement()), a += 1;
          r ? this.threeDElements[i].container.insertBefore(t, r) : this.threeDElements[i].container.appendChild(t);
          break;
        }
        i += 1;
      }
    }, HybridRendererBase.prototype.configAnimation = function(t) {
      var e = createTag("div"), i = this.animationItem.wrapper, s = e.style;
      s.width = t.w + "px", s.height = t.h + "px", this.resizerElem = e, styleDiv(e), s.transformStyle = "flat", s.mozTransformStyle = "flat", s.webkitTransformStyle = "flat", this.renderConfig.className && e.setAttribute("class", this.renderConfig.className), i.appendChild(e), s.overflow = "hidden";
      var r = createNS("svg");
      r.setAttribute("width", "1"), r.setAttribute("height", "1"), styleDiv(r), this.resizerElem.appendChild(r);
      var a = createNS("defs");
      r.appendChild(a), this.data = t, this.setupGlobalData(t, r), this.globalData.defs = a, this.layers = t.layers, this.layerElement = this.resizerElem, this.build3dContainers(), this.updateContainerSize();
    }, HybridRendererBase.prototype.destroy = function() {
      this.animationItem.wrapper && (this.animationItem.wrapper.innerText = ""), this.animationItem.container = null, this.globalData.defs = null;
      var t, e = this.layers ? this.layers.length : 0;
      for (t = 0; t < e; t += 1) this.elements[t] && this.elements[t].destroy && this.elements[t].destroy();
      this.elements.length = 0, this.destroyed = true, this.animationItem = null;
    }, HybridRendererBase.prototype.updateContainerSize = function() {
      var t, e, i, s, r = this.animationItem.wrapper.offsetWidth, a = this.animationItem.wrapper.offsetHeight, n = r / a;
      this.globalData.compSize.w / this.globalData.compSize.h > n ? (t = r / this.globalData.compSize.w, e = r / this.globalData.compSize.w, i = 0, s = (a - this.globalData.compSize.h * (r / this.globalData.compSize.w)) / 2) : (t = a / this.globalData.compSize.h, e = a / this.globalData.compSize.h, i = (r - this.globalData.compSize.w * (a / this.globalData.compSize.h)) / 2, s = 0);
      var o = this.resizerElem.style;
      o.webkitTransform = "matrix3d(" + t + ",0,0,0,0," + e + ",0,0,0,0,1,0," + i + "," + s + ",0,1)", o.transform = o.webkitTransform;
    }, HybridRendererBase.prototype.renderFrame = SVGRenderer.prototype.renderFrame, HybridRendererBase.prototype.hide = function() {
      this.resizerElem.style.display = "none";
    }, HybridRendererBase.prototype.show = function() {
      this.resizerElem.style.display = "block";
    }, HybridRendererBase.prototype.initItems = function() {
      if (this.buildAllItems(), this.camera) this.camera.setup();
      else {
        var t, e = this.globalData.compSize.w, i = this.globalData.compSize.h, s = this.threeDElements.length;
        for (t = 0; t < s; t += 1) {
          var r = this.threeDElements[t].perspectiveElem.style;
          r.webkitPerspective = Math.sqrt(Math.pow(e, 2) + Math.pow(i, 2)) + "px", r.perspective = r.webkitPerspective;
        }
      }
    }, HybridRendererBase.prototype.searchExtraCompositions = function(t) {
      var e, i = t.length, s = createTag("div");
      for (e = 0; e < i; e += 1) if (t[e].xt) {
        var r = this.createComp(t[e], s, this.globalData.comp, null);
        r.initExpressions(), this.globalData.projectInterface.registerComposition(r);
      }
    }, extendPrototype([HybridRendererBase, ICompElement, HBaseElement], HCompElement), HCompElement.prototype._createBaseContainerElements = HCompElement.prototype.createContainerElements, HCompElement.prototype.createContainerElements = function() {
      this._createBaseContainerElements(), this.data.hasMask ? (this.svgElement.setAttribute("width", this.data.w), this.svgElement.setAttribute("height", this.data.h), this.transformedElement = this.baseElement) : this.transformedElement = this.layerElement;
    }, HCompElement.prototype.addTo3dContainer = function(t, e) {
      for (var i, s = 0; s < e; ) this.elements[s] && this.elements[s].getBaseElement && (i = this.elements[s].getBaseElement()), s += 1;
      i ? this.layerElement.insertBefore(t, i) : this.layerElement.appendChild(t);
    }, HCompElement.prototype.createComp = function(t) {
      return this.supports3d ? new HCompElement(t, this.globalData, this) : new SVGCompElement(t, this.globalData, this);
    }, extendPrototype([HybridRendererBase], HybridRenderer), HybridRenderer.prototype.createComp = function(t) {
      return this.supports3d ? new HCompElement(t, this.globalData, this) : new SVGCompElement(t, this.globalData, this);
    };
    var CompExpressionInterface = /* @__PURE__ */ (function() {
      return function(t) {
        function e(e2) {
          for (var i = 0, s = t.layers.length; i < s; ) {
            if (t.layers[i].nm === e2 || t.layers[i].ind === e2) return t.elements[i].layerInterface;
            i += 1;
          }
          return null;
        }
        return Object.defineProperty(e, "_name", { value: t.data.nm }), e.layer = e, e.pixelAspect = 1, e.height = t.data.h || t.globalData.compSize.h, e.width = t.data.w || t.globalData.compSize.w, e.pixelAspect = 1, e.frameDuration = 1 / t.globalData.frameRate, e.displayStartTime = 0, e.numLayers = t.layers.length, e;
      };
    })();
    function _typeof$2(t) {
      return (_typeof$2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t2) {
        return typeof t2;
      } : function(t2) {
        return t2 && "function" == typeof Symbol && t2.constructor === Symbol && t2 !== Symbol.prototype ? "symbol" : typeof t2;
      })(t);
    }
    function seedRandom(t, e) {
      var i, s = this, r = 256, a = 6, n = 52, o = "random", h = e.pow(r, a), l = e.pow(2, n), p = 2 * l, f = r - 1;
      function c(i2, s2, n2) {
        var f2 = [], c2 = g(d((s2 = true === s2 ? { entropy: true } : s2 || {}).entropy ? [i2, v(t)] : null === i2 ? y() : i2, 3), f2), b = new m(f2), x = function() {
          for (var t2 = b.g(a), e2 = h, i3 = 0; t2 < l; ) t2 = (t2 + i3) * r, e2 *= r, i3 = b.g(1);
          for (; t2 >= p; ) t2 /= 2, e2 /= 2, i3 >>>= 1;
          return (t2 + i3) / e2;
        };
        return x.int32 = function() {
          return 0 | b.g(4);
        }, x.quick = function() {
          return b.g(4) / 4294967296;
        }, x.double = x, g(v(b.S), t), (s2.pass || n2 || function(t2, i3, s3, r2) {
          return (r2 && (r2.S && u(r2, b), t2.state = function() {
            return u(b, {});
          }), s3) ? (e[o] = t2, i3) : t2;
        })(x, c2, "global" in s2 ? s2.global : this == e, s2.state);
      }
      function m(t2) {
        var e2, i2 = t2.length, s2 = this, a2 = 0, n2 = s2.i = s2.j = 0, o2 = s2.S = [];
        for (i2 || (t2 = [i2++]); a2 < r; ) o2[a2] = a2++;
        for (a2 = 0; a2 < r; a2++) o2[a2] = o2[n2 = f & n2 + t2[a2 % i2] + (e2 = o2[a2])], o2[n2] = e2;
        s2.g = function(t3) {
          for (var e3, i3 = 0, a3 = s2.i, n3 = s2.j, o3 = s2.S; t3--; ) e3 = o3[a3 = f & a3 + 1], i3 = i3 * r + o3[f & (o3[a3] = o3[n3 = f & n3 + e3]) + (o3[n3] = e3)];
          return s2.i = a3, s2.j = n3, i3;
        };
      }
      function u(t2, e2) {
        return e2.i = t2.i, e2.j = t2.j, e2.S = t2.S.slice(), e2;
      }
      function d(t2, e2) {
        var i2, s2 = [], r2 = _typeof$2(t2);
        if (e2 && "object" == r2) for (i2 in t2) try {
          s2.push(d(t2[i2], e2 - 1));
        } catch (t3) {
        }
        return s2.length ? s2 : "string" == r2 ? t2 : t2 + "\0";
      }
      function g(t2, e2) {
        for (var i2, s2 = t2 + "", r2 = 0; r2 < s2.length; ) e2[f & r2] = f & (i2 ^= 19 * e2[f & r2]) + s2.charCodeAt(r2++);
        return v(e2);
      }
      function y() {
        try {
          if (i) return v(i.randomBytes(r));
          var e2 = new Uint8Array(r);
          return (s.crypto || s.msCrypto).getRandomValues(e2), v(e2);
        } catch (e3) {
          var a2 = s.navigator, n2 = a2 && a2.plugins;
          return [+/* @__PURE__ */ new Date(), s, n2, s.screen, v(t)];
        }
      }
      function v(t2) {
        return String.fromCharCode.apply(0, t2);
      }
      e["seed" + o] = c, g(e.random(), t);
    }
    function initialize$2(t) {
      seedRandom([], t);
    }
    var propTypes = { SHAPE: "shape" };
    function _typeof$1(t) {
      return (_typeof$1 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t2) {
        return typeof t2;
      } : function(t2) {
        return t2 && "function" == typeof Symbol && t2.constructor === Symbol && t2 !== Symbol.prototype ? "symbol" : typeof t2;
      })(t);
    }
    var ExpressionManager = (function() {
      var ob = {}, Math = BMMath, window = null, document = null, XMLHttpRequest = null, fetch = null, frames = null, _lottieGlobal = {};
      function resetFrame() {
        _lottieGlobal = {};
      }
      function $bm_isInstanceOfArray(t) {
        return t.constructor === Array || t.constructor === Float32Array;
      }
      function isNumerable(t, e) {
        return "number" === t || e instanceof Number || "boolean" === t || "string" === t;
      }
      function $bm_neg(t) {
        var e = _typeof$1(t);
        if ("number" === e || t instanceof Number || "boolean" === e) return -t;
        if ($bm_isInstanceOfArray(t)) {
          var i, s = t.length, r = [];
          for (i = 0; i < s; i += 1) r[i] = -t[i];
          return r;
        }
        return t.propType ? t.v : -t;
      }
      initialize$2(BMMath);
      var easeInBez = BezierFactory.getBezierEasing(0.333, 0, 0.833, 0.833, "easeIn").get, easeOutBez = BezierFactory.getBezierEasing(0.167, 0.167, 0.667, 1, "easeOut").get, easeInOutBez = BezierFactory.getBezierEasing(0.33, 0, 0.667, 1, "easeInOut").get;
      function sum(t, e) {
        var i = _typeof$1(t), s = _typeof$1(e);
        if (isNumerable(i, t) && isNumerable(s, e) || "string" === i || "string" === s) return t + e;
        if ($bm_isInstanceOfArray(t) && isNumerable(s, e)) return t = t.slice(0), t[0] += e, t;
        if (isNumerable(i, t) && $bm_isInstanceOfArray(e)) return (e = e.slice(0))[0] = t + e[0], e;
        if ($bm_isInstanceOfArray(t) && $bm_isInstanceOfArray(e)) {
          for (var r = 0, a = t.length, n = e.length, o = []; r < a || r < n; ) ("number" == typeof t[r] || t[r] instanceof Number) && ("number" == typeof e[r] || e[r] instanceof Number) ? o[r] = t[r] + e[r] : o[r] = void 0 === e[r] ? t[r] : t[r] || e[r], r += 1;
          return o;
        }
        return 0;
      }
      var add = sum;
      function sub(t, e) {
        var i = _typeof$1(t), s = _typeof$1(e);
        if (isNumerable(i, t) && isNumerable(s, e)) return "string" === i && (t = parseInt(t, 10)), "string" === s && (e = parseInt(e, 10)), t - e;
        if ($bm_isInstanceOfArray(t) && isNumerable(s, e)) return t = t.slice(0), t[0] -= e, t;
        if (isNumerable(i, t) && $bm_isInstanceOfArray(e)) return (e = e.slice(0))[0] = t - e[0], e;
        if ($bm_isInstanceOfArray(t) && $bm_isInstanceOfArray(e)) {
          for (var r = 0, a = t.length, n = e.length, o = []; r < a || r < n; ) ("number" == typeof t[r] || t[r] instanceof Number) && ("number" == typeof e[r] || e[r] instanceof Number) ? o[r] = t[r] - e[r] : o[r] = void 0 === e[r] ? t[r] : t[r] || e[r], r += 1;
          return o;
        }
        return 0;
      }
      function mul(t, e) {
        var i, s, r, a = _typeof$1(t), n = _typeof$1(e);
        if (isNumerable(a, t) && isNumerable(n, e)) return t * e;
        if ($bm_isInstanceOfArray(t) && isNumerable(n, e)) {
          for (s = 0, i = createTypedArray("float32", r = t.length); s < r; s += 1) i[s] = t[s] * e;
          return i;
        }
        if (isNumerable(a, t) && $bm_isInstanceOfArray(e)) {
          for (s = 0, i = createTypedArray("float32", r = e.length); s < r; s += 1) i[s] = t * e[s];
          return i;
        }
        return 0;
      }
      function div(t, e) {
        var i, s, r, a = _typeof$1(t), n = _typeof$1(e);
        if (isNumerable(a, t) && isNumerable(n, e)) return t / e;
        if ($bm_isInstanceOfArray(t) && isNumerable(n, e)) {
          for (s = 0, i = createTypedArray("float32", r = t.length); s < r; s += 1) i[s] = t[s] / e;
          return i;
        }
        if (isNumerable(a, t) && $bm_isInstanceOfArray(e)) {
          for (s = 0, i = createTypedArray("float32", r = e.length); s < r; s += 1) i[s] = t / e[s];
          return i;
        }
        return 0;
      }
      function mod(t, e) {
        return "string" == typeof t && (t = parseInt(t, 10)), "string" == typeof e && (e = parseInt(e, 10)), t % e;
      }
      var $bm_sum = sum, $bm_sub = sub, $bm_mul = mul, $bm_div = div, $bm_mod = mod;
      function clamp(t, e, i) {
        if (e > i) {
          var s = i;
          i = e, e = s;
        }
        return Math.min(Math.max(t, e), i);
      }
      function radiansToDegrees(t) {
        return t / degToRads;
      }
      var radians_to_degrees = radiansToDegrees;
      function degreesToRadians(t) {
        return t * degToRads;
      }
      var degrees_to_radians = radiansToDegrees, helperLengthArray = [0, 0, 0, 0, 0, 0];
      function length(t, e) {
        if ("number" == typeof t || t instanceof Number) return e = e || 0, Math.abs(t - e);
        e || (e = helperLengthArray);
        var i, s = Math.min(t.length, e.length), r = 0;
        for (i = 0; i < s; i += 1) r += Math.pow(e[i] - t[i], 2);
        return Math.sqrt(r);
      }
      function normalize(t) {
        return div(t, length(t));
      }
      function rgbToHsl(t) {
        var e, i, s = t[0], r = t[1], a = t[2], n = Math.max(s, r, a), o = Math.min(s, r, a), h = (n + o) / 2;
        if (n === o) e = 0, i = 0;
        else {
          var l = n - o;
          switch (i = h > 0.5 ? l / (2 - n - o) : l / (n + o), n) {
            case s:
              e = (r - a) / l + 6 * (r < a);
              break;
            case r:
              e = (a - s) / l + 2;
              break;
            case a:
              e = (s - r) / l + 4;
          }
          e /= 6;
        }
        return [e, i, h, t[3]];
      }
      function hue2rgb(t, e, i) {
        return (i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6) ? t + (e - t) * 6 * i : i < 0.5 ? e : i < 2 / 3 ? t + (e - t) * (2 / 3 - i) * 6 : t;
      }
      function hslToRgb(t) {
        var e, i, s, r = t[0], a = t[1], n = t[2];
        if (0 === a) e = n, s = n, i = n;
        else {
          var o = n < 0.5 ? n * (1 + a) : n + a - n * a, h = 2 * n - o;
          e = hue2rgb(h, o, r + 1 / 3), i = hue2rgb(h, o, r), s = hue2rgb(h, o, r - 1 / 3);
        }
        return [e, i, s, t[3]];
      }
      function linear(t, e, i, s, r) {
        if ((void 0 === s || void 0 === r) && (s = e, r = i, e = 0, i = 1), i < e) {
          var a, n = i;
          i = e, e = n;
        }
        if (t <= e) return s;
        if (t >= i) return r;
        var o = i === e ? 0 : (t - e) / (i - e);
        if (!s.length) return s + (r - s) * o;
        var h = s.length, l = createTypedArray("float32", h);
        for (a = 0; a < h; a += 1) l[a] = s[a] + (r[a] - s[a]) * o;
        return l;
      }
      function random(t, e) {
        if (void 0 === e && (void 0 === t ? (t = 0, e = 1) : (e = t, t = void 0)), e.length) {
          var i, s = e.length;
          t || (t = createTypedArray("float32", s));
          var r = createTypedArray("float32", s), a = BMMath.random();
          for (i = 0; i < s; i += 1) r[i] = t[i] + a * (e[i] - t[i]);
          return r;
        }
        return void 0 === t && (t = 0), t + BMMath.random() * (e - t);
      }
      function createPath(t, e, i, s) {
        var r, a, n, o = t.length, h = shapePool.newElement();
        h.setPathData(!!s, o);
        var l = [0, 0];
        for (r = 0; r < o; r += 1) a = e && e[r] ? e[r] : l, n = i && i[r] ? i[r] : l, h.setTripleAt(t[r][0], t[r][1], n[0] + t[r][0], n[1] + t[r][1], a[0] + t[r][0], a[1] + t[r][1], r, true);
        return h;
      }
      function initiateExpression(elem, data, property) {
        function noOp(t) {
          return t;
        }
        if (!elem.globalData.renderConfig.runExpressions) return noOp;
        var transform, $bm_transform, content, effect, loopIn, loop_in, loopOut, loop_out, smooth, toWorld, fromWorld, fromComp, toComp, fromCompToSurface, position, rotation, anchorPoint, scale, thisLayer, thisComp, mask, valueAtTime, velocityAtTime, scoped_bm_rt, time, velocity, value, text, textIndex, textTotal, selectorValue, parent, val = data.x, needsVelocity = /velocity(?![\w\d])/.test(val), _needsRandom = -1 !== val.indexOf("random"), elemType = elem.data.ty, thisProperty = property;
        thisProperty.valueAtTime = thisProperty.getValueAtTime, Object.defineProperty(thisProperty, "value", { get: function() {
          return thisProperty.v;
        } }), elem.comp.frameDuration = 1 / elem.comp.globalData.frameRate, elem.comp.displayStartTime = 0;
        var inPoint = elem.data.ip / elem.comp.globalData.frameRate, outPoint = elem.data.op / elem.comp.globalData.frameRate, width = elem.data.sw ? elem.data.sw : 0, height = elem.data.sh ? elem.data.sh : 0, name = elem.data.nm, expression_function = eval("[function _expression_function(){" + val + ";scoped_bm_rt=$bm_rt}]")[0], numKeys = property.kf ? data.k.length : 0, active = !this.data || true !== this.data.hd, wiggle = (function(t, e) {
          var i, s, r = this.pv.length ? this.pv.length : 1, a = createTypedArray("float32", r);
          t = 5;
          var n = Math.floor(time * t);
          for (i = 0, s = 0; i < n; ) {
            for (s = 0; s < r; s += 1) a[s] += -e + 2 * e * BMMath.random();
            i += 1;
          }
          var o = time * t, h = o - Math.floor(o), l = createTypedArray("float32", r);
          if (r > 1) {
            for (s = 0; s < r; s += 1) l[s] = this.pv[s] + a[s] + (-e + 2 * e * BMMath.random()) * h;
            return l;
          }
          return this.pv + a[0] + (-e + 2 * e * BMMath.random()) * h;
        }).bind(this);
        function loopInDuration(t, e) {
          return loopIn(t, e, true);
        }
        function loopOutDuration(t, e) {
          return loopOut(t, e, true);
        }
        thisProperty.loopIn && (loop_in = loopIn = thisProperty.loopIn.bind(thisProperty)), thisProperty.loopOut && (loop_out = loopOut = thisProperty.loopOut.bind(thisProperty)), thisProperty.smooth && (smooth = thisProperty.smooth.bind(thisProperty)), this.getValueAtTime && (valueAtTime = this.getValueAtTime.bind(this)), this.getVelocityAtTime && (velocityAtTime = this.getVelocityAtTime.bind(this));
        var comp = elem.comp.globalData.projectInterface.bind(elem.comp.globalData.projectInterface);
        function lookAt(t, e) {
          var i = [e[0] - t[0], e[1] - t[1], e[2] - t[2]], s = Math.atan2(i[0], Math.sqrt(i[1] * i[1] + i[2] * i[2])) / degToRads;
          return [-Math.atan2(i[1], i[2]) / degToRads, s, 0];
        }
        function easeOut(t, e, i, s, r) {
          return applyEase(easeOutBez, t, e, i, s, r);
        }
        function easeIn(t, e, i, s, r) {
          return applyEase(easeInBez, t, e, i, s, r);
        }
        function ease(t, e, i, s, r) {
          return applyEase(easeInOutBez, t, e, i, s, r);
        }
        function applyEase(t, e, i, s, r, a) {
          void 0 === r ? (r = i, a = s) : e = (e - i) / (s - i), e > 1 ? e = 1 : e < 0 && (e = 0);
          var n = t(e);
          if ($bm_isInstanceOfArray(r)) {
            var o, h = r.length, l = createTypedArray("float32", h);
            for (o = 0; o < h; o += 1) l[o] = (a[o] - r[o]) * n + r[o];
            return l;
          }
          return (a - r) * n + r;
        }
        function nearestKey(t) {
          var e, i, s, r = data.k.length;
          if (data.k.length && "number" != typeof data.k[0]) if (i = -1, (t *= elem.comp.globalData.frameRate) < data.k[0].t) i = 1, s = data.k[0].t;
          else {
            for (e = 0; e < r - 1; e += 1) if (t === data.k[e].t) {
              i = e + 1, s = data.k[e].t;
              break;
            } else if (t > data.k[e].t && t < data.k[e + 1].t) {
              t - data.k[e].t > data.k[e + 1].t - t ? (i = e + 2, s = data.k[e + 1].t) : (i = e + 1, s = data.k[e].t);
              break;
            }
            -1 === i && (i = e + 1, s = data.k[e].t);
          }
          else i = 0, s = 0;
          var a = {};
          return a.index = i, a.time = s / elem.comp.globalData.frameRate, a;
        }
        function key(t) {
          if (!data.k.length || "number" == typeof data.k[0]) throw Error("The property has no keyframe at index " + t);
          t -= 1;
          var e, i, s = { time: data.k[t].t / elem.comp.globalData.frameRate, value: [] }, r = Object.prototype.hasOwnProperty.call(data.k[t], "s") ? data.k[t].s : data.k[t - 1].e;
          for (e = 0, i = r.length; e < i; e += 1) s[e] = r[e], s.value[e] = r[e];
          return s;
        }
        function framesToTime(t, e) {
          return e || (e = elem.comp.globalData.frameRate), t / e;
        }
        function timeToFrames(t, e) {
          return t || 0 === t || (t = time), e || (e = elem.comp.globalData.frameRate), t * e;
        }
        function seedRandom(t) {
          BMMath.seedrandom(randSeed + t);
        }
        function sourceRectAtTime() {
          return elem.sourceRectAtTime();
        }
        function substring(t, e) {
          return "string" == typeof value ? void 0 === e ? value.substring(t) : value.substring(t, e) : "";
        }
        function substr(t, e) {
          return "string" == typeof value ? void 0 === e ? value.substr(t) : value.substr(t, e) : "";
        }
        function posterizeTime(t) {
          time = 0 === t ? 0 : Math.floor(time * t) / t, value = valueAtTime(time);
        }
        var index = elem.data.ind, hasParent = !!(elem.hierarchy && elem.hierarchy.length), randSeed = Math.floor(1e6 * Math.random()), globalData = elem.globalData;
        function executeExpression(t) {
          return (value = t, this.frameExpressionId === elem.globalData.frameId && "textSelector" !== this.propType) ? value : ("textSelector" === this.propType && (textIndex = this.textIndex, textTotal = this.textTotal, selectorValue = this.selectorValue), thisLayer || (text = elem.layerInterface.text, thisLayer = elem.layerInterface, thisComp = elem.comp.compInterface, toWorld = thisLayer.toWorld.bind(thisLayer), fromWorld = thisLayer.fromWorld.bind(thisLayer), fromComp = thisLayer.fromComp.bind(thisLayer), toComp = thisLayer.toComp.bind(thisLayer), mask = thisLayer.mask ? thisLayer.mask.bind(thisLayer) : null, fromCompToSurface = fromComp), !transform && ($bm_transform = transform = elem.layerInterface("ADBE Transform Group"), transform && (anchorPoint = transform.anchorPoint)), 4 !== elemType || content || (content = thisLayer("ADBE Root Vectors Group")), effect || (effect = thisLayer(4)), (hasParent = !!(elem.hierarchy && elem.hierarchy.length)) && !parent && (parent = elem.hierarchy[0].layerInterface), time = this.comp.renderedFrame / this.comp.globalData.frameRate, _needsRandom && seedRandom(randSeed + time), needsVelocity && (velocity = velocityAtTime(time)), expression_function(), this.frameExpressionId = elem.globalData.frameId, scoped_bm_rt = scoped_bm_rt.propType === propTypes.SHAPE ? scoped_bm_rt.v : scoped_bm_rt);
        }
        return executeExpression.__preventDeadCodeRemoval = [$bm_transform, anchorPoint, time, velocity, inPoint, outPoint, width, height, name, loop_in, loop_out, smooth, toComp, fromCompToSurface, toWorld, fromWorld, mask, position, rotation, scale, thisComp, numKeys, active, wiggle, loopInDuration, loopOutDuration, comp, lookAt, easeOut, easeIn, ease, nearestKey, key, text, textIndex, textTotal, selectorValue, framesToTime, timeToFrames, sourceRectAtTime, substring, substr, posterizeTime, index, globalData], executeExpression;
      }
      return ob.initiateExpression = initiateExpression, ob.__preventDeadCodeRemoval = [window, document, XMLHttpRequest, fetch, frames, $bm_neg, add, $bm_sum, $bm_sub, $bm_mul, $bm_div, $bm_mod, clamp, radians_to_degrees, degreesToRadians, degrees_to_radians, normalize, rgbToHsl, hslToRgb, linear, random, createPath, _lottieGlobal], ob.resetFrame = resetFrame, ob;
    })(), Expressions = (function() {
      var t = {};
      return t.initExpressions = function t2(t2) {
        var e = 0, i = [];
        function s() {
          e += 1;
        }
        function r() {
          0 == (e -= 1) && n();
        }
        function a(t3) {
          -1 === i.indexOf(t3) && i.push(t3);
        }
        function n() {
          var t3, e2 = i.length;
          for (t3 = 0; t3 < e2; t3 += 1) i[t3].release();
          i.length = 0;
        }
        t2.renderer.compInterface = CompExpressionInterface(t2.renderer), t2.renderer.globalData.projectInterface.registerComposition(t2.renderer), t2.renderer.globalData.pushExpression = s, t2.renderer.globalData.popExpression = r, t2.renderer.globalData.registerExpressionProperty = a;
      }, t.resetFrame = ExpressionManager.resetFrame, t;
    })(), MaskManagerInterface = (function() {
      function t(t2, e) {
        this._mask = t2, this._data = e;
      }
      return Object.defineProperty(t.prototype, "maskPath", { get: function() {
        return this._mask.prop.k && this._mask.prop.getValue(), this._mask.prop;
      } }), Object.defineProperty(t.prototype, "maskOpacity", { get: function() {
        return this._mask.op.k && this._mask.op.getValue(), 100 * this._mask.op.v;
      } }), function(e) {
        var i, s = createSizedArray(e.viewData.length), r = e.viewData.length;
        for (i = 0; i < r; i += 1) s[i] = new t(e.viewData[i], e.masksProperties[i]);
        return function(t2) {
          for (i = 0; i < r; ) {
            if (e.masksProperties[i].nm === t2) return s[i];
            i += 1;
          }
          return null;
        };
      };
    })(), ExpressionPropertyInterface = /* @__PURE__ */ (function() {
      var t = { pv: 0, v: 0, mult: 1 }, e = { pv: [0, 0, 0], v: [0, 0, 0], mult: 1 };
      function i(t2, e2, i2) {
        Object.defineProperty(t2, "velocity", { get: function() {
          return e2.getVelocityAtTime(e2.comp.currentFrame);
        } }), t2.numKeys = e2.keyframes ? e2.keyframes.length : 0, t2.key = function(s2) {
          if (!t2.numKeys) return 0;
          var r2 = "";
          r2 = "s" in e2.keyframes[s2 - 1] ? e2.keyframes[s2 - 1].s : "e" in e2.keyframes[s2 - 2] ? e2.keyframes[s2 - 2].e : e2.keyframes[s2 - 2].s;
          var a2 = "unidimensional" === i2 ? new Number(r2) : Object.assign({}, r2);
          return a2.time = e2.keyframes[s2 - 1].t / e2.elem.comp.globalData.frameRate, a2.value = "unidimensional" === i2 ? r2[0] : r2, a2;
        }, t2.valueAtTime = e2.getValueAtTime, t2.speedAtTime = e2.getSpeedAtTime, t2.velocityAtTime = e2.getVelocityAtTime, t2.propertyGroup = e2.propertyGroup;
      }
      function s(e2) {
        e2 && "pv" in e2 || (e2 = t);
        var s2 = 1 / e2.mult, r2 = e2.pv * s2, a2 = new Number(r2);
        return a2.value = r2, i(a2, e2, "unidimensional"), function() {
          return e2.k && e2.getValue(), r2 = e2.v * s2, a2.value !== r2 && ((a2 = new Number(r2)).value = r2, i(a2, e2, "unidimensional")), a2;
        };
      }
      function r(t2) {
        t2 && "pv" in t2 || (t2 = e);
        var s2 = 1 / t2.mult, r2 = t2.data && t2.data.l || t2.pv.length, a2 = createTypedArray("float32", r2), n = createTypedArray("float32", r2);
        return a2.value = n, i(a2, t2, "multidimensional"), function() {
          t2.k && t2.getValue();
          for (var e2 = 0; e2 < r2; e2 += 1) n[e2] = t2.v[e2] * s2, a2[e2] = n[e2];
          return a2;
        };
      }
      function a() {
        return t;
      }
      return function(t2) {
        return t2 ? "unidimensional" === t2.propType ? s(t2) : r(t2) : a;
      };
    })(), TransformExpressionInterface = /* @__PURE__ */ (function() {
      return function(t) {
        var e, i, s, r;
        function a(t2) {
          switch (t2) {
            case "scale":
            case "Scale":
            case "ADBE Scale":
            case 6:
              return a.scale;
            case "rotation":
            case "Rotation":
            case "ADBE Rotation":
            case "ADBE Rotate Z":
            case 10:
              return a.rotation;
            case "ADBE Rotate X":
              return a.xRotation;
            case "ADBE Rotate Y":
              return a.yRotation;
            case "position":
            case "Position":
            case "ADBE Position":
            case 2:
              return a.position;
            case "ADBE Position_0":
              return a.xPosition;
            case "ADBE Position_1":
              return a.yPosition;
            case "ADBE Position_2":
              return a.zPosition;
            case "anchorPoint":
            case "AnchorPoint":
            case "Anchor Point":
            case "ADBE AnchorPoint":
            case 1:
              return a.anchorPoint;
            case "opacity":
            case "Opacity":
            case 11:
              return a.opacity;
            default:
              return null;
          }
        }
        return Object.defineProperty(a, "rotation", { get: ExpressionPropertyInterface(t.r || t.rz) }), Object.defineProperty(a, "zRotation", { get: ExpressionPropertyInterface(t.rz || t.r) }), Object.defineProperty(a, "xRotation", { get: ExpressionPropertyInterface(t.rx) }), Object.defineProperty(a, "yRotation", { get: ExpressionPropertyInterface(t.ry) }), Object.defineProperty(a, "scale", { get: ExpressionPropertyInterface(t.s) }), t.p ? r = ExpressionPropertyInterface(t.p) : (e = ExpressionPropertyInterface(t.px), i = ExpressionPropertyInterface(t.py), t.pz && (s = ExpressionPropertyInterface(t.pz))), Object.defineProperty(a, "position", { get: function() {
          return t.p ? r() : [e(), i(), s ? s() : 0];
        } }), Object.defineProperty(a, "xPosition", { get: ExpressionPropertyInterface(t.px) }), Object.defineProperty(a, "yPosition", { get: ExpressionPropertyInterface(t.py) }), Object.defineProperty(a, "zPosition", { get: ExpressionPropertyInterface(t.pz) }), Object.defineProperty(a, "anchorPoint", { get: ExpressionPropertyInterface(t.a) }), Object.defineProperty(a, "opacity", { get: ExpressionPropertyInterface(t.o) }), Object.defineProperty(a, "skew", { get: ExpressionPropertyInterface(t.sk) }), Object.defineProperty(a, "skewAxis", { get: ExpressionPropertyInterface(t.sa) }), Object.defineProperty(a, "orientation", { get: ExpressionPropertyInterface(t.or) }), a;
      };
    })(), LayerExpressionInterface = /* @__PURE__ */ (function() {
      function t(t2) {
        var e2 = new Matrix();
        return void 0 !== t2 ? this._elem.finalTransform.mProp.getValueAtTime(t2).clone(e2) : this._elem.finalTransform.mProp.applyToMatrix(e2), e2;
      }
      function e(t2, e2) {
        var i2 = this.getMatrix(e2);
        return i2.props[12] = 0, i2.props[13] = 0, i2.props[14] = 0, this.applyPoint(i2, t2);
      }
      function i(t2, e2) {
        var i2 = this.getMatrix(e2);
        return this.applyPoint(i2, t2);
      }
      function s(t2, e2) {
        var i2 = this.getMatrix(e2);
        return i2.props[12] = 0, i2.props[13] = 0, i2.props[14] = 0, this.invertPoint(i2, t2);
      }
      function r(t2, e2) {
        var i2 = this.getMatrix(e2);
        return this.invertPoint(i2, t2);
      }
      function a(t2, e2) {
        if (this._elem.hierarchy && this._elem.hierarchy.length) {
          var i2, s2 = this._elem.hierarchy.length;
          for (i2 = 0; i2 < s2; i2 += 1) this._elem.hierarchy[i2].finalTransform.mProp.applyToMatrix(t2);
        }
        return t2.applyToPointArray(e2[0], e2[1], e2[2] || 0);
      }
      function n(t2, e2) {
        if (this._elem.hierarchy && this._elem.hierarchy.length) {
          var i2, s2 = this._elem.hierarchy.length;
          for (i2 = 0; i2 < s2; i2 += 1) this._elem.hierarchy[i2].finalTransform.mProp.applyToMatrix(t2);
        }
        return t2.inversePoint(e2);
      }
      function o(t2) {
        var e2 = new Matrix();
        if (e2.reset(), this._elem.finalTransform.mProp.applyToMatrix(e2), this._elem.hierarchy && this._elem.hierarchy.length) {
          var i2, s2 = this._elem.hierarchy.length;
          for (i2 = 0; i2 < s2; i2 += 1) this._elem.hierarchy[i2].finalTransform.mProp.applyToMatrix(e2);
        }
        return e2.inversePoint(t2);
      }
      function h() {
        return [1, 1, 1, 1];
      }
      return function(l) {
        function p(t2) {
          c.mask = new MaskManagerInterface(t2, l);
        }
        function f(t2) {
          c.effect = t2;
        }
        function c(t2) {
          switch (t2) {
            case "ADBE Root Vectors Group":
            case "Contents":
            case 2:
              return c.shapeInterface;
            case 1:
            case 6:
            case "Transform":
            case "transform":
            case "ADBE Transform Group":
              return m;
            case 4:
            case "ADBE Effect Parade":
            case "effects":
            case "Effects":
              return c.effect;
            case "ADBE Text Properties":
              return c.textInterface;
            default:
              return null;
          }
        }
        c.getMatrix = t, c.invertPoint = n, c.applyPoint = a, c.toWorld = i, c.toWorldVec = e, c.fromWorld = r, c.fromWorldVec = s, c.toComp = i, c.fromComp = o, c.sampleImage = h, c.sourceRectAtTime = l.sourceRectAtTime.bind(l), c._elem = l;
        var m = TransformExpressionInterface(l.finalTransform.mProp), u = getDescriptor(m, "anchorPoint");
        return Object.defineProperties(c, { hasParent: { get: function() {
          return l.hierarchy.length;
        } }, parent: { get: function() {
          return l.hierarchy[0].layerInterface;
        } }, rotation: getDescriptor(m, "rotation"), scale: getDescriptor(m, "scale"), position: getDescriptor(m, "position"), opacity: getDescriptor(m, "opacity"), anchorPoint: u, anchor_point: u, transform: { get: function() {
          return m;
        } }, active: { get: function() {
          return l.isInRange;
        } } }), c.startTime = l.data.st, c.index = l.data.ind, c.source = l.data.refId, c.height = 0 === l.data.ty ? l.data.h : 100, c.width = 0 === l.data.ty ? l.data.w : 100, c.inPoint = l.data.ip / l.comp.globalData.frameRate, c.outPoint = l.data.op / l.comp.globalData.frameRate, c._name = l.data.nm, c.registerMaskInterface = p, c.registerEffectsInterface = f, c;
      };
    })(), propertyGroupFactory = /* @__PURE__ */ (function() {
      return function(t, e) {
        return function(i) {
          return (i = void 0 === i ? 1 : i) <= 0 ? t : e(i - 1);
        };
      };
    })(), PropertyInterface = /* @__PURE__ */ (function() {
      return function(t, e) {
        var i = { _name: t };
        return function(t2) {
          return (t2 = void 0 === t2 ? 1 : t2) <= 0 ? i : e(t2 - 1);
        };
      };
    })(), EffectsExpressionInterface = /* @__PURE__ */ (function() {
      function t(i, s, r, a) {
        function n(t2) {
          for (var e2 = i.ef, s2 = 0, r2 = e2.length; s2 < r2; ) {
            if (t2 === e2[s2].nm || t2 === e2[s2].mn || t2 === e2[s2].ix) {
              if (5 === e2[s2].ty) return l[s2];
              return l[s2]();
            }
            s2 += 1;
          }
          throw Error();
        }
        var o, h = propertyGroupFactory(n, r), l = [], p = i.ef.length;
        for (o = 0; o < p; o += 1) 5 === i.ef[o].ty ? l.push(t(i.ef[o], s.effectElements[o], s.effectElements[o].propertyGroup, a)) : l.push(e(s.effectElements[o], i.ef[o].ty, a, h));
        return "ADBE Color Control" === i.mn && Object.defineProperty(n, "color", { get: function() {
          return l[0]();
        } }), Object.defineProperties(n, { numProperties: { get: function() {
          return i.np;
        } }, _name: { value: i.nm }, propertyGroup: { value: h } }), n.enabled = 0 !== i.en, n.active = n.enabled, n;
      }
      function e(t2, e2, i, s) {
        var r = ExpressionPropertyInterface(t2.p);
        function a() {
          return 10 === e2 ? i.comp.compInterface(t2.p.v) : r();
        }
        return t2.p.setGroupProperty && t2.p.setGroupProperty(PropertyInterface("", s)), a;
      }
      return { createEffectsInterface: function(e2, i) {
        if (e2.effectsManager) {
          var s, r = [], a = e2.data.ef, n = e2.effectsManager.effectElements.length;
          for (s = 0; s < n; s += 1) r.push(t(a[s], e2.effectsManager.effectElements[s], i, e2));
          var o = e2.data.ef || [], h = function(t2) {
            for (s = 0, n = o.length; s < n; ) {
              if (t2 === o[s].nm || t2 === o[s].mn || t2 === o[s].ix) return r[s];
              s += 1;
            }
            return null;
          };
          return Object.defineProperty(h, "numProperties", { get: function() {
            return o.length;
          } }), h;
        }
        return null;
      } };
    })(), ShapePathInterface = /* @__PURE__ */ (function() {
      return function(t, e, i) {
        var s = e.sh;
        function r(t2) {
          return "Shape" === t2 || "shape" === t2 || "Path" === t2 || "path" === t2 || "ADBE Vector Shape" === t2 || 2 === t2 ? r.path : null;
        }
        var a = propertyGroupFactory(r, i);
        return s.setGroupProperty(PropertyInterface("Path", a)), Object.defineProperties(r, { path: { get: function() {
          return s.k && s.getValue(), s;
        } }, shape: { get: function() {
          return s.k && s.getValue(), s;
        } }, _name: { value: t.nm }, ix: { value: t.ix }, propertyIndex: { value: t.ix }, mn: { value: t.mn }, propertyGroup: { value: i } }), r;
      };
    })(), ShapeExpressionInterface = /* @__PURE__ */ (function() {
      function t(t2, e2, h2) {
        var u, d = [], g = t2 ? t2.length : 0;
        for (u = 0; u < g; u += 1) "gr" === t2[u].ty ? d.push(i(t2[u], e2[u], h2)) : "fl" === t2[u].ty ? d.push(s(t2[u], e2[u], h2)) : "st" === t2[u].ty ? d.push(n(t2[u], e2[u], h2)) : "tm" === t2[u].ty ? d.push(o(t2[u], e2[u], h2)) : "tr" === t2[u].ty || ("el" === t2[u].ty ? d.push(l(t2[u], e2[u], h2)) : "sr" === t2[u].ty ? d.push(p(t2[u], e2[u], h2)) : "sh" === t2[u].ty ? d.push(ShapePathInterface(t2[u], e2[u], h2)) : "rc" === t2[u].ty ? d.push(f(t2[u], e2[u], h2)) : "rd" === t2[u].ty ? d.push(c(t2[u], e2[u], h2)) : "rp" === t2[u].ty ? d.push(m(t2[u], e2[u], h2)) : "gf" === t2[u].ty ? d.push(r(t2[u], e2[u], h2)) : d.push(a(t2[u], e2[u], h2)));
        return d;
      }
      function e(e2, i2, s2) {
        var r2, a2 = function(t2) {
          for (var e3 = 0, i3 = r2.length; e3 < i3; ) {
            if (r2[e3]._name === t2 || r2[e3].mn === t2 || r2[e3].propertyIndex === t2 || r2[e3].ix === t2 || r2[e3].ind === t2) return r2[e3];
            e3 += 1;
          }
          return "number" == typeof t2 ? r2[t2 - 1] : null;
        };
        a2.propertyGroup = propertyGroupFactory(a2, s2), r2 = t(e2.it, i2.it, a2.propertyGroup), a2.numProperties = r2.length;
        var n2 = h(e2.it[e2.it.length - 1], i2.it[i2.it.length - 1], a2.propertyGroup);
        return a2.transform = n2, a2.propertyIndex = e2.cix, a2._name = e2.nm, a2;
      }
      function i(t2, i2, s2) {
        var r2 = function(t3) {
          switch (t3) {
            case "ADBE Vectors Group":
            case "Contents":
            case 2:
              return r2.content;
            default:
              return r2.transform;
          }
        };
        r2.propertyGroup = propertyGroupFactory(r2, s2);
        var a2 = e(t2, i2, r2.propertyGroup), n2 = h(t2.it[t2.it.length - 1], i2.it[i2.it.length - 1], r2.propertyGroup);
        return r2.content = a2, r2.transform = n2, Object.defineProperty(r2, "_name", { get: function() {
          return t2.nm;
        } }), r2.numProperties = t2.np, r2.propertyIndex = t2.ix, r2.nm = t2.nm, r2.mn = t2.mn, r2;
      }
      function s(t2, e2, i2) {
        function s2(t3) {
          return "Color" === t3 || "color" === t3 ? s2.color : "Opacity" === t3 || "opacity" === t3 ? s2.opacity : null;
        }
        return Object.defineProperties(s2, { color: { get: ExpressionPropertyInterface(e2.c) }, opacity: { get: ExpressionPropertyInterface(e2.o) }, _name: { value: t2.nm }, mn: { value: t2.mn } }), e2.c.setGroupProperty(PropertyInterface("Color", i2)), e2.o.setGroupProperty(PropertyInterface("Opacity", i2)), s2;
      }
      function r(t2, e2, i2) {
        function s2(t3) {
          return "Start Point" === t3 || "start point" === t3 ? s2.startPoint : "End Point" === t3 || "end point" === t3 ? s2.endPoint : "Opacity" === t3 || "opacity" === t3 ? s2.opacity : null;
        }
        return Object.defineProperties(s2, { startPoint: { get: ExpressionPropertyInterface(e2.s) }, endPoint: { get: ExpressionPropertyInterface(e2.e) }, opacity: { get: ExpressionPropertyInterface(e2.o) }, type: { get: function() {
          return "a";
        } }, _name: { value: t2.nm }, mn: { value: t2.mn } }), e2.s.setGroupProperty(PropertyInterface("Start Point", i2)), e2.e.setGroupProperty(PropertyInterface("End Point", i2)), e2.o.setGroupProperty(PropertyInterface("Opacity", i2)), s2;
      }
      function a() {
        return function() {
          return null;
        };
      }
      function n(t2, e2, i2) {
        var s2, r2 = propertyGroupFactory(l2, i2), a2 = propertyGroupFactory(h2, r2);
        function n2(i3) {
          Object.defineProperty(h2, t2.d[i3].nm, { get: ExpressionPropertyInterface(e2.d.dataProps[i3].p) });
        }
        var o2 = t2.d ? t2.d.length : 0, h2 = {};
        for (s2 = 0; s2 < o2; s2 += 1) n2(s2), e2.d.dataProps[s2].p.setGroupProperty(a2);
        function l2(t3) {
          return "Color" === t3 || "color" === t3 ? l2.color : "Opacity" === t3 || "opacity" === t3 ? l2.opacity : "Stroke Width" === t3 || "stroke width" === t3 ? l2.strokeWidth : null;
        }
        return Object.defineProperties(l2, { color: { get: ExpressionPropertyInterface(e2.c) }, opacity: { get: ExpressionPropertyInterface(e2.o) }, strokeWidth: { get: ExpressionPropertyInterface(e2.w) }, dash: { get: function() {
          return h2;
        } }, _name: { value: t2.nm }, mn: { value: t2.mn } }), e2.c.setGroupProperty(PropertyInterface("Color", r2)), e2.o.setGroupProperty(PropertyInterface("Opacity", r2)), e2.w.setGroupProperty(PropertyInterface("Stroke Width", r2)), l2;
      }
      function o(t2, e2, i2) {
        function s2(e3) {
          return e3 === t2.e.ix || "End" === e3 || "end" === e3 ? s2.end : e3 === t2.s.ix ? s2.start : e3 === t2.o.ix ? s2.offset : null;
        }
        var r2 = propertyGroupFactory(s2, i2);
        return s2.propertyIndex = t2.ix, e2.s.setGroupProperty(PropertyInterface("Start", r2)), e2.e.setGroupProperty(PropertyInterface("End", r2)), e2.o.setGroupProperty(PropertyInterface("Offset", r2)), s2.propertyIndex = t2.ix, s2.propertyGroup = i2, Object.defineProperties(s2, { start: { get: ExpressionPropertyInterface(e2.s) }, end: { get: ExpressionPropertyInterface(e2.e) }, offset: { get: ExpressionPropertyInterface(e2.o) }, _name: { value: t2.nm } }), s2.mn = t2.mn, s2;
      }
      function h(t2, e2, i2) {
        function s2(e3) {
          return t2.a.ix === e3 || "Anchor Point" === e3 ? s2.anchorPoint : t2.o.ix === e3 || "Opacity" === e3 ? s2.opacity : t2.p.ix === e3 || "Position" === e3 ? s2.position : t2.r.ix === e3 || "Rotation" === e3 || "ADBE Vector Rotation" === e3 ? s2.rotation : t2.s.ix === e3 || "Scale" === e3 ? s2.scale : t2.sk && t2.sk.ix === e3 || "Skew" === e3 ? s2.skew : t2.sa && t2.sa.ix === e3 || "Skew Axis" === e3 ? s2.skewAxis : null;
        }
        var r2 = propertyGroupFactory(s2, i2);
        return e2.transform.mProps.o.setGroupProperty(PropertyInterface("Opacity", r2)), e2.transform.mProps.p.setGroupProperty(PropertyInterface("Position", r2)), e2.transform.mProps.a.setGroupProperty(PropertyInterface("Anchor Point", r2)), e2.transform.mProps.s.setGroupProperty(PropertyInterface("Scale", r2)), e2.transform.mProps.r.setGroupProperty(PropertyInterface("Rotation", r2)), e2.transform.mProps.sk && (e2.transform.mProps.sk.setGroupProperty(PropertyInterface("Skew", r2)), e2.transform.mProps.sa.setGroupProperty(PropertyInterface("Skew Angle", r2))), e2.transform.op.setGroupProperty(PropertyInterface("Opacity", r2)), Object.defineProperties(s2, { opacity: { get: ExpressionPropertyInterface(e2.transform.mProps.o) }, position: { get: ExpressionPropertyInterface(e2.transform.mProps.p) }, anchorPoint: { get: ExpressionPropertyInterface(e2.transform.mProps.a) }, scale: { get: ExpressionPropertyInterface(e2.transform.mProps.s) }, rotation: { get: ExpressionPropertyInterface(e2.transform.mProps.r) }, skew: { get: ExpressionPropertyInterface(e2.transform.mProps.sk) }, skewAxis: { get: ExpressionPropertyInterface(e2.transform.mProps.sa) }, _name: { value: t2.nm } }), s2.ty = "tr", s2.mn = t2.mn, s2.propertyGroup = i2, s2;
      }
      function l(t2, e2, i2) {
        function s2(e3) {
          return t2.p.ix === e3 ? s2.position : t2.s.ix === e3 ? s2.size : null;
        }
        var r2 = propertyGroupFactory(s2, i2);
        s2.propertyIndex = t2.ix;
        var a2 = "tm" === e2.sh.ty ? e2.sh.prop : e2.sh;
        return a2.s.setGroupProperty(PropertyInterface("Size", r2)), a2.p.setGroupProperty(PropertyInterface("Position", r2)), Object.defineProperties(s2, { size: { get: ExpressionPropertyInterface(a2.s) }, position: { get: ExpressionPropertyInterface(a2.p) }, _name: { value: t2.nm } }), s2.mn = t2.mn, s2;
      }
      function p(t2, e2, i2) {
        function s2(e3) {
          return t2.p.ix === e3 ? s2.position : t2.r.ix === e3 ? s2.rotation : t2.pt.ix === e3 ? s2.points : t2.or.ix === e3 || "ADBE Vector Star Outer Radius" === e3 ? s2.outerRadius : t2.os.ix === e3 ? s2.outerRoundness : t2.ir && (t2.ir.ix === e3 || "ADBE Vector Star Inner Radius" === e3) ? s2.innerRadius : t2.is && t2.is.ix === e3 ? s2.innerRoundness : null;
        }
        var r2 = propertyGroupFactory(s2, i2), a2 = "tm" === e2.sh.ty ? e2.sh.prop : e2.sh;
        return s2.propertyIndex = t2.ix, a2.or.setGroupProperty(PropertyInterface("Outer Radius", r2)), a2.os.setGroupProperty(PropertyInterface("Outer Roundness", r2)), a2.pt.setGroupProperty(PropertyInterface("Points", r2)), a2.p.setGroupProperty(PropertyInterface("Position", r2)), a2.r.setGroupProperty(PropertyInterface("Rotation", r2)), t2.ir && (a2.ir.setGroupProperty(PropertyInterface("Inner Radius", r2)), a2.is.setGroupProperty(PropertyInterface("Inner Roundness", r2))), Object.defineProperties(s2, { position: { get: ExpressionPropertyInterface(a2.p) }, rotation: { get: ExpressionPropertyInterface(a2.r) }, points: { get: ExpressionPropertyInterface(a2.pt) }, outerRadius: { get: ExpressionPropertyInterface(a2.or) }, outerRoundness: { get: ExpressionPropertyInterface(a2.os) }, innerRadius: { get: ExpressionPropertyInterface(a2.ir) }, innerRoundness: { get: ExpressionPropertyInterface(a2.is) }, _name: { value: t2.nm } }), s2.mn = t2.mn, s2;
      }
      function f(t2, e2, i2) {
        function s2(e3) {
          return t2.p.ix === e3 ? s2.position : t2.r.ix === e3 ? s2.roundness : t2.s.ix === e3 || "Size" === e3 || "ADBE Vector Rect Size" === e3 ? s2.size : null;
        }
        var r2 = propertyGroupFactory(s2, i2), a2 = "tm" === e2.sh.ty ? e2.sh.prop : e2.sh;
        return s2.propertyIndex = t2.ix, a2.p.setGroupProperty(PropertyInterface("Position", r2)), a2.s.setGroupProperty(PropertyInterface("Size", r2)), a2.r.setGroupProperty(PropertyInterface("Rotation", r2)), Object.defineProperties(s2, { position: { get: ExpressionPropertyInterface(a2.p) }, roundness: { get: ExpressionPropertyInterface(a2.r) }, size: { get: ExpressionPropertyInterface(a2.s) }, _name: { value: t2.nm } }), s2.mn = t2.mn, s2;
      }
      function c(t2, e2, i2) {
        function s2(e3) {
          return t2.r.ix === e3 || "Round Corners 1" === e3 ? s2.radius : null;
        }
        var r2 = propertyGroupFactory(s2, i2), a2 = e2;
        return s2.propertyIndex = t2.ix, a2.rd.setGroupProperty(PropertyInterface("Radius", r2)), Object.defineProperties(s2, { radius: { get: ExpressionPropertyInterface(a2.rd) }, _name: { value: t2.nm } }), s2.mn = t2.mn, s2;
      }
      function m(t2, e2, i2) {
        function s2(e3) {
          return t2.c.ix === e3 || "Copies" === e3 ? s2.copies : t2.o.ix === e3 || "Offset" === e3 ? s2.offset : null;
        }
        var r2 = propertyGroupFactory(s2, i2), a2 = e2;
        return s2.propertyIndex = t2.ix, a2.c.setGroupProperty(PropertyInterface("Copies", r2)), a2.o.setGroupProperty(PropertyInterface("Offset", r2)), Object.defineProperties(s2, { copies: { get: ExpressionPropertyInterface(a2.c) }, offset: { get: ExpressionPropertyInterface(a2.o) }, _name: { value: t2.nm } }), s2.mn = t2.mn, s2;
      }
      return function(e2, i2, s2) {
        var r2;
        function a2(t2) {
          if ("number" == typeof t2) return 0 === (t2 = void 0 === t2 ? 1 : t2) ? s2 : r2[t2 - 1];
          for (var e3 = 0, i3 = r2.length; e3 < i3; ) {
            if (r2[e3]._name === t2) return r2[e3];
            e3 += 1;
          }
          return null;
        }
        return a2.propertyGroup = propertyGroupFactory(a2, function() {
          return s2;
        }), r2 = t(e2, i2, a2.propertyGroup), a2.numProperties = r2.length, a2._name = "Contents", a2;
      };
    })(), TextExpressionInterface = /* @__PURE__ */ (function() {
      return function(t) {
        var e;
        function i(t2) {
          return "ADBE Text Document" === t2 ? i.sourceText : null;
        }
        return Object.defineProperty(i, "sourceText", { get: function() {
          t.textProperty.getValue();
          var i2 = t.textProperty.currentData.t;
          return e && i2 === e.value || ((e = new String(i2)).value = i2 || new String(i2), Object.defineProperty(e, "style", { get: function() {
            return { fillColor: t.textProperty.currentData.fc };
          } })), e;
        } }), i;
      };
    })();
    function _typeof(t) {
      return (_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t2) {
        return typeof t2;
      } : function(t2) {
        return t2 && "function" == typeof Symbol && t2.constructor === Symbol && t2 !== Symbol.prototype ? "symbol" : typeof t2;
      })(t);
    }
    var FootageInterface = /* @__PURE__ */ (function() {
      var t = function(t2) {
        var e2 = "", i = t2.getFootageData();
        function s(t3) {
          if (i[t3]) return (e2 = t3, i = i[t3], "object" === _typeof(i)) ? s : i;
          var r = t3.indexOf(e2);
          return -1 !== r ? (i = i[parseInt(t3.substr(r + e2.length), 10)], "object" === _typeof(i)) ? s : i : "";
        }
        return function() {
          return e2 = "", i = t2.getFootageData(), s;
        };
      }, e = function(e2) {
        function i(t2) {
          return "Outline" === t2 ? i.outlineInterface() : null;
        }
        return i._name = "Outline", i.outlineInterface = t(e2), i;
      };
      return function(t2) {
        function i(t3) {
          return "Data" === t3 ? i.dataInterface : null;
        }
        return i._name = "Data", i.dataInterface = e(t2), i;
      };
    })(), interfaces = { layer: LayerExpressionInterface, effects: EffectsExpressionInterface, comp: CompExpressionInterface, shape: ShapeExpressionInterface, text: TextExpressionInterface, footage: FootageInterface };
    function getInterface(t) {
      return interfaces[t] || null;
    }
    var expressionHelpers = /* @__PURE__ */ (function() {
      return { searchExpressions: function(t, e, i) {
        e.x && (i.k = true, i.x = true, i.initiateExpression = ExpressionManager.initiateExpression, i.effectsSequence.push(i.initiateExpression(t, e, i).bind(i)));
      }, getSpeedAtTime: function(t) {
        var e, i = -0.01, s = this.getValueAtTime(t), r = this.getValueAtTime(t + i), a = 0;
        if (s.length) {
          for (e = 0; e < s.length; e += 1) a += Math.pow(r[e] - s[e], 2);
          a = 100 * Math.sqrt(a);
        } else a = 0;
        return a;
      }, getVelocityAtTime: function(t) {
        if (void 0 !== this.vel) return this.vel;
        var e, i, s = -1e-3, r = this.getValueAtTime(t), a = this.getValueAtTime(t + s);
        if (r.length) for (i = 0, e = createTypedArray("float32", r.length); i < r.length; i += 1) e[i] = (a[i] - r[i]) / s;
        else e = (a - r) / s;
        return e;
      }, getValueAtTime: function(t) {
        return t *= this.elem.globalData.frameRate, (t -= this.offsetTime) !== this._cachingAtTime.lastFrame && (this._cachingAtTime.lastIndex = this._cachingAtTime.lastFrame < t ? this._cachingAtTime.lastIndex : 0, this._cachingAtTime.value = this.interpolateValue(t, this._cachingAtTime), this._cachingAtTime.lastFrame = t), this._cachingAtTime.value;
      }, getStaticValueAtTime: function() {
        return this.pv;
      }, setGroupProperty: function(t) {
        this.propertyGroup = t;
      } };
    })();
    function addPropertyDecorator() {
      function t(t2, e2, i2) {
        if (!this.k || !this.keyframes) return this.pv;
        t2 = t2 ? t2.toLowerCase() : "";
        var s2, r2, a2, n2, o2, h2 = this.comp.renderedFrame, l2 = this.keyframes, p2 = l2[l2.length - 1].t;
        if (h2 <= p2) return this.pv;
        if (i2 ? (s2 = e2 ? Math.abs(p2 - this.elem.comp.globalData.frameRate * e2) : Math.max(0, p2 - this.elem.data.ip), r2 = p2 - s2) : ((!e2 || e2 > l2.length - 1) && (e2 = l2.length - 1), s2 = p2 - (r2 = l2[l2.length - 1 - e2].t)), "pingpong" === t2) {
          if (Math.floor((h2 - r2) / s2) % 2 != 0) return this.getValueAtTime((s2 - (h2 - r2) % s2 + r2) / this.comp.globalData.frameRate, 0);
        } else if ("offset" === t2) {
          var f2 = this.getValueAtTime(r2 / this.comp.globalData.frameRate, 0), c = this.getValueAtTime(p2 / this.comp.globalData.frameRate, 0), m = this.getValueAtTime(((h2 - r2) % s2 + r2) / this.comp.globalData.frameRate, 0), u = Math.floor((h2 - r2) / s2);
          if (this.pv.length) {
            for (a2 = 0, n2 = (o2 = Array(f2.length)).length; a2 < n2; a2 += 1) o2[a2] = (c[a2] - f2[a2]) * u + m[a2];
            return o2;
          }
          return (c - f2) * u + m;
        } else if ("continue" === t2) {
          var d = this.getValueAtTime(p2 / this.comp.globalData.frameRate, 0), g = this.getValueAtTime((p2 - 1e-3) / this.comp.globalData.frameRate, 0);
          if (this.pv.length) {
            for (a2 = 0, n2 = (o2 = Array(d.length)).length; a2 < n2; a2 += 1) o2[a2] = d[a2] + (d[a2] - g[a2]) * ((h2 - p2) / this.comp.globalData.frameRate) / 5e-4;
            return o2;
          }
          return d + (h2 - p2) / 1e-3 * (d - g);
        }
        return this.getValueAtTime(((h2 - r2) % s2 + r2) / this.comp.globalData.frameRate, 0);
      }
      function e(t2, e2, i2) {
        if (!this.k) return this.pv;
        t2 = t2 ? t2.toLowerCase() : "";
        var s2, r2, a2, n2, o2, h2 = this.comp.renderedFrame, l2 = this.keyframes, p2 = l2[0].t;
        if (h2 >= p2) return this.pv;
        if (i2 ? (s2 = e2 ? Math.abs(this.elem.comp.globalData.frameRate * e2) : Math.max(0, this.elem.data.op - p2), r2 = p2 + s2) : ((!e2 || e2 > l2.length - 1) && (e2 = l2.length - 1), s2 = (r2 = l2[e2].t) - p2), "pingpong" === t2) {
          if (Math.floor((p2 - h2) / s2) % 2 == 0) return this.getValueAtTime(((p2 - h2) % s2 + p2) / this.comp.globalData.frameRate, 0);
        } else if ("offset" === t2) {
          var f2 = this.getValueAtTime(p2 / this.comp.globalData.frameRate, 0), c = this.getValueAtTime(r2 / this.comp.globalData.frameRate, 0), m = this.getValueAtTime((s2 - (p2 - h2) % s2 + p2) / this.comp.globalData.frameRate, 0), u = Math.floor((p2 - h2) / s2) + 1;
          if (this.pv.length) {
            for (a2 = 0, n2 = (o2 = Array(f2.length)).length; a2 < n2; a2 += 1) o2[a2] = m[a2] - (c[a2] - f2[a2]) * u;
            return o2;
          }
          return m - (c - f2) * u;
        } else if ("continue" === t2) {
          var d = this.getValueAtTime(p2 / this.comp.globalData.frameRate, 0), g = this.getValueAtTime((p2 + 1e-3) / this.comp.globalData.frameRate, 0);
          if (this.pv.length) {
            for (a2 = 0, n2 = (o2 = Array(d.length)).length; a2 < n2; a2 += 1) o2[a2] = d[a2] + (d[a2] - g[a2]) * (p2 - h2) / 1e-3;
            return o2;
          }
          return d + (d - g) * (p2 - h2) / 1e-3;
        }
        return this.getValueAtTime((s2 - ((p2 - h2) % s2 + p2)) / this.comp.globalData.frameRate, 0);
      }
      function i(t2, e2) {
        if (!this.k || (t2 = 0.5 * (t2 || 0.4), (e2 = Math.floor(e2 || 5)) <= 1)) return this.pv;
        var i2, s2, r2 = this.comp.renderedFrame / this.comp.globalData.frameRate, a2 = r2 - t2, n2 = r2 + t2, o2 = e2 > 1 ? (n2 - a2) / (e2 - 1) : 1, h2 = 0, l2 = 0;
        for (i2 = this.pv.length ? createTypedArray("float32", this.pv.length) : 0; h2 < e2; ) {
          if (s2 = this.getValueAtTime(a2 + h2 * o2), this.pv.length) for (l2 = 0; l2 < this.pv.length; l2 += 1) i2[l2] += s2[l2];
          else i2 += s2;
          h2 += 1;
        }
        if (this.pv.length) for (l2 = 0; l2 < this.pv.length; l2 += 1) i2[l2] /= e2;
        else i2 /= e2;
        return i2;
      }
      function s(t2) {
        this._transformCachingAtTime || (this._transformCachingAtTime = { v: new Matrix() });
        var e2 = this._transformCachingAtTime.v;
        if (e2.cloneFromProps(this.pre.props), this.appliedTransformations < 1) {
          var i2 = this.a.getValueAtTime(t2);
          e2.translate(-i2[0] * this.a.mult, -i2[1] * this.a.mult, i2[2] * this.a.mult);
        }
        if (this.appliedTransformations < 2) {
          var s2 = this.s.getValueAtTime(t2);
          e2.scale(s2[0] * this.s.mult, s2[1] * this.s.mult, s2[2] * this.s.mult);
        }
        if (this.sk && this.appliedTransformations < 3) {
          var r2 = this.sk.getValueAtTime(t2), a2 = this.sa.getValueAtTime(t2);
          e2.skewFromAxis(-r2 * this.sk.mult, a2 * this.sa.mult);
        }
        if (this.r && this.appliedTransformations < 4) {
          var n2 = this.r.getValueAtTime(t2);
          e2.rotate(-n2 * this.r.mult);
        } else if (!this.r && this.appliedTransformations < 4) {
          var o2 = this.rz.getValueAtTime(t2), h2 = this.ry.getValueAtTime(t2), l2 = this.rx.getValueAtTime(t2), p2 = this.or.getValueAtTime(t2);
          e2.rotateZ(-o2 * this.rz.mult).rotateY(h2 * this.ry.mult).rotateX(l2 * this.rx.mult).rotateZ(-p2[2] * this.or.mult).rotateY(p2[1] * this.or.mult).rotateX(p2[0] * this.or.mult);
        }
        if (this.data.p && this.data.p.s) {
          var f2 = this.px.getValueAtTime(t2), c = this.py.getValueAtTime(t2);
          if (this.data.p.z) {
            var m = this.pz.getValueAtTime(t2);
            e2.translate(f2 * this.px.mult, c * this.py.mult, -m * this.pz.mult);
          } else e2.translate(f2 * this.px.mult, c * this.py.mult, 0);
        } else {
          var u = this.p.getValueAtTime(t2);
          e2.translate(u[0] * this.p.mult, u[1] * this.p.mult, -u[2] * this.p.mult);
        }
        return e2;
      }
      function r() {
        return this.v.clone(new Matrix());
      }
      var a = TransformPropertyFactory.getTransformProperty;
      TransformPropertyFactory.getTransformProperty = function(t2, e2, i2) {
        var n2 = a(t2, e2, i2);
        return n2.dynamicProperties.length ? n2.getValueAtTime = s.bind(n2) : n2.getValueAtTime = r.bind(n2), n2.setGroupProperty = expressionHelpers.setGroupProperty, n2;
      };
      var n = PropertyFactory.getProp;
      function o(t2) {
        return this._cachingAtTime || (this._cachingAtTime = { shapeValue: shapePool.clone(this.pv), lastIndex: 0, lastTime: initialDefaultFrame }), t2 *= this.elem.globalData.frameRate, (t2 -= this.offsetTime) !== this._cachingAtTime.lastTime && (this._cachingAtTime.lastIndex = this._cachingAtTime.lastTime < t2 ? this._caching.lastIndex : 0, this._cachingAtTime.lastTime = t2, this.interpolateShape(t2, this._cachingAtTime.shapeValue, this._cachingAtTime)), this._cachingAtTime.shapeValue;
      }
      PropertyFactory.getProp = function(s2, r2, a2, o2, h2) {
        var l2 = n(s2, r2, a2, o2, h2);
        l2.kf ? l2.getValueAtTime = expressionHelpers.getValueAtTime.bind(l2) : l2.getValueAtTime = expressionHelpers.getStaticValueAtTime.bind(l2), l2.setGroupProperty = expressionHelpers.setGroupProperty, l2.loopOut = t, l2.loopIn = e, l2.smooth = i, l2.getVelocityAtTime = expressionHelpers.getVelocityAtTime.bind(l2), l2.getSpeedAtTime = expressionHelpers.getSpeedAtTime.bind(l2), l2.numKeys = 1 === r2.a ? r2.k.length : 0, l2.propertyIndex = r2.ix;
        var p2 = 0;
        return 0 !== a2 && (p2 = createTypedArray("float32", 1 === r2.a ? r2.k[0].s.length : r2.k.length)), l2._cachingAtTime = { lastFrame: initialDefaultFrame, lastIndex: 0, value: p2 }, expressionHelpers.searchExpressions(s2, r2, l2), l2.k && h2.addDynamicProperty(l2), l2;
      };
      var h = ShapePropertyFactory.getConstructorFunction(), l = ShapePropertyFactory.getKeyframedConstructorFunction();
      function p() {
      }
      p.prototype = { vertices: function(t2, e2) {
        this.k && this.getValue();
        var i2, s2 = this.v;
        void 0 !== e2 && (s2 = this.getValueAtTime(e2, 0));
        var r2 = s2._length, a2 = s2[t2], n2 = s2.v, o2 = createSizedArray(r2);
        for (i2 = 0; i2 < r2; i2 += 1) "i" === t2 || "o" === t2 ? o2[i2] = [a2[i2][0] - n2[i2][0], a2[i2][1] - n2[i2][1]] : o2[i2] = [a2[i2][0], a2[i2][1]];
        return o2;
      }, points: function(t2) {
        return this.vertices("v", t2);
      }, inTangents: function(t2) {
        return this.vertices("i", t2);
      }, outTangents: function(t2) {
        return this.vertices("o", t2);
      }, isClosed: function() {
        return this.v.c;
      }, pointOnPath: function(t2, e2) {
        var i2, s2 = this.v;
        void 0 !== e2 && (s2 = this.getValueAtTime(e2, 0)), this._segmentsLength || (this._segmentsLength = bez.getSegmentsLength(s2));
        for (var r2 = this._segmentsLength, a2 = r2.lengths, n2 = r2.totalLength * t2, o2 = 0, h2 = a2.length, l2 = 0; o2 < h2; ) {
          if (l2 + a2[o2].addedLength > n2) {
            var p2 = o2, f2 = s2.c && o2 === h2 - 1 ? 0 : o2 + 1, c = (n2 - l2) / a2[o2].addedLength;
            i2 = bez.getPointInSegment(s2.v[p2], s2.v[f2], s2.o[p2], s2.i[f2], c, a2[o2]);
            break;
          }
          l2 += a2[o2].addedLength, o2 += 1;
        }
        return i2 || (i2 = s2.c ? [s2.v[0][0], s2.v[0][1]] : [s2.v[s2._length - 1][0], s2.v[s2._length - 1][1]]), i2;
      }, vectorOnPath: function(t2, e2, i2) {
        1 == t2 ? t2 = this.v.c : 0 == t2 && (t2 = 0.999);
        var s2 = this.pointOnPath(t2, e2), r2 = this.pointOnPath(t2 + 1e-3, e2), a2 = r2[0] - s2[0], n2 = r2[1] - s2[1], o2 = Math.sqrt(Math.pow(a2, 2) + Math.pow(n2, 2));
        return 0 === o2 ? [0, 0] : "tangent" === i2 ? [a2 / o2, n2 / o2] : [-n2 / o2, a2 / o2];
      }, tangentOnPath: function(t2, e2) {
        return this.vectorOnPath(t2, e2, "tangent");
      }, normalOnPath: function(t2, e2) {
        return this.vectorOnPath(t2, e2, "normal");
      }, setGroupProperty: expressionHelpers.setGroupProperty, getValueAtTime: expressionHelpers.getStaticValueAtTime }, extendPrototype([p], h), extendPrototype([p], l), l.prototype.getValueAtTime = o, l.prototype.initiateExpression = ExpressionManager.initiateExpression;
      var f = ShapePropertyFactory.getShapeProp;
      ShapePropertyFactory.getShapeProp = function(t2, e2, i2, s2, r2) {
        var a2 = f(t2, e2, i2, s2, r2);
        return a2.propertyIndex = e2.ix, a2.lock = false, 3 === i2 ? expressionHelpers.searchExpressions(t2, e2.pt, a2) : 4 === i2 && expressionHelpers.searchExpressions(t2, e2.ks, a2), a2.k && t2.addDynamicProperty(a2), a2;
      };
    }
    function initialize$1() {
      addPropertyDecorator();
    }
    function addDecorator() {
      function t() {
        return this.data.d.x ? (this.calculateExpression = ExpressionManager.initiateExpression.bind(this)(this.elem, this.data.d, this), this.addEffect(this.getExpressionValue.bind(this)), true) : null;
      }
      TextProperty.prototype.getExpressionValue = function(t2, e) {
        var i = this.calculateExpression(e);
        if (t2.t !== i) {
          var s = {};
          return this.copyData(s, t2), s.t = i.toString(), s.__complete = false, s;
        }
        return t2;
      }, TextProperty.prototype.searchProperty = function() {
        var t2 = this.searchKeyframes(), e = this.searchExpressions();
        return this.kf = t2 || e, this.kf;
      }, TextProperty.prototype.searchExpressions = t;
    }
    function initialize() {
      addDecorator();
    }
    function SVGComposableEffect() {
    }
    SVGComposableEffect.prototype = { createMergeNode: function(t, e) {
      var i, s, r = createNS("feMerge");
      for (r.setAttribute("result", t), s = 0; s < e.length; s += 1) (i = createNS("feMergeNode")).setAttribute("in", e[s]), r.appendChild(i), r.appendChild(i);
      return r;
    } };
    var linearFilterValue = "0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0";
    function SVGTintFilter(t, e, i, s, r) {
      this.filterManager = e;
      var a = createNS("feColorMatrix");
      a.setAttribute("type", "matrix"), a.setAttribute("color-interpolation-filters", "linearRGB"), a.setAttribute("values", linearFilterValue + " 1 0"), this.linearFilter = a, a.setAttribute("result", s + "_tint_1"), t.appendChild(a), (a = createNS("feColorMatrix")).setAttribute("type", "matrix"), a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("values", "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"), a.setAttribute("result", s + "_tint_2"), t.appendChild(a), this.matrixFilter = a;
      var n = this.createMergeNode(s, [r, s + "_tint_1", s + "_tint_2"]);
      t.appendChild(n);
    }
    function SVGFillFilter(t, e, i, s) {
      this.filterManager = e;
      var r = createNS("feColorMatrix");
      r.setAttribute("type", "matrix"), r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("values", "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"), r.setAttribute("result", s), t.appendChild(r), this.matrixFilter = r;
    }
    function SVGStrokeEffect(t, e, i) {
      this.initialized = false, this.filterManager = e, this.elem = i, this.paths = [];
    }
    function SVGTritoneFilter(t, e, i, s) {
      this.filterManager = e;
      var r = createNS("feColorMatrix");
      r.setAttribute("type", "matrix"), r.setAttribute("color-interpolation-filters", "linearRGB"), r.setAttribute("values", "0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0 1 0"), t.appendChild(r);
      var a = createNS("feComponentTransfer");
      a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("result", s), this.matrixFilter = a;
      var n = createNS("feFuncR");
      n.setAttribute("type", "table"), a.appendChild(n), this.feFuncR = n;
      var o = createNS("feFuncG");
      o.setAttribute("type", "table"), a.appendChild(o), this.feFuncG = o;
      var h = createNS("feFuncB");
      h.setAttribute("type", "table"), a.appendChild(h), this.feFuncB = h, t.appendChild(a);
    }
    function SVGProLevelsFilter(t, e, i, s) {
      this.filterManager = e;
      var r = this.filterManager.effectElements, a = createNS("feComponentTransfer");
      (r[10].p.k || 0 !== r[10].p.v || r[11].p.k || 1 !== r[11].p.v || r[12].p.k || 1 !== r[12].p.v || r[13].p.k || 0 !== r[13].p.v || r[14].p.k || 1 !== r[14].p.v) && (this.feFuncR = this.createFeFunc("feFuncR", a)), (r[17].p.k || 0 !== r[17].p.v || r[18].p.k || 1 !== r[18].p.v || r[19].p.k || 1 !== r[19].p.v || r[20].p.k || 0 !== r[20].p.v || r[21].p.k || 1 !== r[21].p.v) && (this.feFuncG = this.createFeFunc("feFuncG", a)), (r[24].p.k || 0 !== r[24].p.v || r[25].p.k || 1 !== r[25].p.v || r[26].p.k || 1 !== r[26].p.v || r[27].p.k || 0 !== r[27].p.v || r[28].p.k || 1 !== r[28].p.v) && (this.feFuncB = this.createFeFunc("feFuncB", a)), (r[31].p.k || 0 !== r[31].p.v || r[32].p.k || 1 !== r[32].p.v || r[33].p.k || 1 !== r[33].p.v || r[34].p.k || 0 !== r[34].p.v || r[35].p.k || 1 !== r[35].p.v) && (this.feFuncA = this.createFeFunc("feFuncA", a)), (this.feFuncR || this.feFuncG || this.feFuncB || this.feFuncA) && (a.setAttribute("color-interpolation-filters", "sRGB"), t.appendChild(a)), (r[3].p.k || 0 !== r[3].p.v || r[4].p.k || 1 !== r[4].p.v || r[5].p.k || 1 !== r[5].p.v || r[6].p.k || 0 !== r[6].p.v || r[7].p.k || 1 !== r[7].p.v) && ((a = createNS("feComponentTransfer")).setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("result", s), t.appendChild(a), this.feFuncRComposed = this.createFeFunc("feFuncR", a), this.feFuncGComposed = this.createFeFunc("feFuncG", a), this.feFuncBComposed = this.createFeFunc("feFuncB", a));
    }
    function SVGDropShadowEffect(t, e, i, s, r) {
      var a = e.container.globalData.renderConfig.filterSize, n = e.data.fs || a;
      t.setAttribute("x", n.x || a.x), t.setAttribute("y", n.y || a.y), t.setAttribute("width", n.width || a.width), t.setAttribute("height", n.height || a.height), this.filterManager = e;
      var o = createNS("feGaussianBlur");
      o.setAttribute("in", "SourceAlpha"), o.setAttribute("result", s + "_drop_shadow_1"), o.setAttribute("stdDeviation", "0"), this.feGaussianBlur = o, t.appendChild(o);
      var h = createNS("feOffset");
      h.setAttribute("dx", "25"), h.setAttribute("dy", "0"), h.setAttribute("in", s + "_drop_shadow_1"), h.setAttribute("result", s + "_drop_shadow_2"), this.feOffset = h, t.appendChild(h);
      var l = createNS("feFlood");
      l.setAttribute("flood-color", "#00ff00"), l.setAttribute("flood-opacity", "1"), l.setAttribute("result", s + "_drop_shadow_3"), this.feFlood = l, t.appendChild(l);
      var p = createNS("feComposite");
      p.setAttribute("in", s + "_drop_shadow_3"), p.setAttribute("in2", s + "_drop_shadow_2"), p.setAttribute("operator", "in"), p.setAttribute("result", s + "_drop_shadow_4"), t.appendChild(p);
      var f = this.createMergeNode(s, [s + "_drop_shadow_4", r]);
      t.appendChild(f);
    }
    extendPrototype([SVGComposableEffect], SVGTintFilter), SVGTintFilter.prototype.renderFrame = function(t) {
      if (t || this.filterManager._mdf) {
        var e = this.filterManager.effectElements[0].p.v, i = this.filterManager.effectElements[1].p.v, s = this.filterManager.effectElements[2].p.v / 100;
        this.linearFilter.setAttribute("values", linearFilterValue + " " + s + " 0"), this.matrixFilter.setAttribute("values", i[0] - e[0] + " 0 0 0 " + e[0] + " " + (i[1] - e[1]) + " 0 0 0 " + e[1] + " " + (i[2] - e[2]) + " 0 0 0 " + e[2] + " 0 0 0 1 0");
      }
    }, SVGFillFilter.prototype.renderFrame = function(t) {
      if (t || this.filterManager._mdf) {
        var e = this.filterManager.effectElements[2].p.v, i = this.filterManager.effectElements[6].p.v;
        this.matrixFilter.setAttribute("values", "0 0 0 0 " + e[0] + " 0 0 0 0 " + e[1] + " 0 0 0 0 " + e[2] + " 0 0 0 " + i + " 0");
      }
    }, SVGStrokeEffect.prototype.initialize = function() {
      var t, e, i, s, r = this.elem.layerElement.children || this.elem.layerElement.childNodes;
      for (1 === this.filterManager.effectElements[1].p.v ? (s = this.elem.maskManager.masksProperties.length, i = 0) : s = (i = this.filterManager.effectElements[0].p.v - 1) + 1, (e = createNS("g")).setAttribute("fill", "none"), e.setAttribute("stroke-linecap", "round"), e.setAttribute("stroke-dashoffset", 1); i < s; i += 1) t = createNS("path"), e.appendChild(t), this.paths.push({ p: t, m: i });
      if (3 === this.filterManager.effectElements[10].p.v) {
        var a = createNS("mask"), n = createElementID();
        a.setAttribute("id", n), a.setAttribute("mask-type", "alpha"), a.appendChild(e), this.elem.globalData.defs.appendChild(a);
        var o = createNS("g");
        for (o.setAttribute("mask", "url(" + getLocationHref() + "#" + n + ")"); r[0]; ) o.appendChild(r[0]);
        this.elem.layerElement.appendChild(o), this.masker = a, e.setAttribute("stroke", "#fff");
      } else if (1 === this.filterManager.effectElements[10].p.v || 2 === this.filterManager.effectElements[10].p.v) {
        if (2 === this.filterManager.effectElements[10].p.v) for (r = this.elem.layerElement.children || this.elem.layerElement.childNodes; r.length; ) this.elem.layerElement.removeChild(r[0]);
        this.elem.layerElement.appendChild(e), this.elem.layerElement.removeAttribute("mask"), e.setAttribute("stroke", "#fff");
      }
      this.initialized = true, this.pathMasker = e;
    }, SVGStrokeEffect.prototype.renderFrame = function(t) {
      this.initialized || this.initialize();
      var e = this.paths.length;
      for (i = 0; i < e; i += 1) if (-1 !== this.paths[i].m && (s = this.elem.maskManager.viewData[this.paths[i].m], r = this.paths[i].p, (t || this.filterManager._mdf || s.prop._mdf) && r.setAttribute("d", s.lastPath), t || this.filterManager.effectElements[9].p._mdf || this.filterManager.effectElements[4].p._mdf || this.filterManager.effectElements[7].p._mdf || this.filterManager.effectElements[8].p._mdf || s.prop._mdf)) {
        if (0 !== this.filterManager.effectElements[7].p.v || 100 !== this.filterManager.effectElements[8].p.v) {
          var i, s, r, a, n, o = 0.01 * Math.min(this.filterManager.effectElements[7].p.v, this.filterManager.effectElements[8].p.v), h = 0.01 * Math.max(this.filterManager.effectElements[7].p.v, this.filterManager.effectElements[8].p.v), l = r.getTotalLength();
          a = "0 0 0 " + l * o + " ";
          var p = Math.floor(l * (h - o) / (1 + 2 * this.filterManager.effectElements[4].p.v * this.filterManager.effectElements[9].p.v * 0.01));
          for (n = 0; n < p; n += 1) a += "1 " + 2 * this.filterManager.effectElements[4].p.v * this.filterManager.effectElements[9].p.v * 0.01 + " ";
          a += "0 " + 10 * l + " 0 0";
        } else a = "1 " + 2 * this.filterManager.effectElements[4].p.v * this.filterManager.effectElements[9].p.v * 0.01;
        r.setAttribute("stroke-dasharray", a);
      }
      if ((t || this.filterManager.effectElements[4].p._mdf) && this.pathMasker.setAttribute("stroke-width", 2 * this.filterManager.effectElements[4].p.v), (t || this.filterManager.effectElements[6].p._mdf) && this.pathMasker.setAttribute("opacity", this.filterManager.effectElements[6].p.v), (1 === this.filterManager.effectElements[10].p.v || 2 === this.filterManager.effectElements[10].p.v) && (t || this.filterManager.effectElements[3].p._mdf)) {
        var f = this.filterManager.effectElements[3].p.v;
        this.pathMasker.setAttribute("stroke", "rgb(" + bmFloor(255 * f[0]) + "," + bmFloor(255 * f[1]) + "," + bmFloor(255 * f[2]) + ")");
      }
    }, SVGTritoneFilter.prototype.renderFrame = function(t) {
      if (t || this.filterManager._mdf) {
        var e = this.filterManager.effectElements[0].p.v, i = this.filterManager.effectElements[1].p.v, s = this.filterManager.effectElements[2].p.v, r = s[0] + " " + i[0] + " " + e[0], a = s[1] + " " + i[1] + " " + e[1], n = s[2] + " " + i[2] + " " + e[2];
        this.feFuncR.setAttribute("tableValues", r), this.feFuncG.setAttribute("tableValues", a), this.feFuncB.setAttribute("tableValues", n);
      }
    }, SVGProLevelsFilter.prototype.createFeFunc = function(t, e) {
      var i = createNS(t);
      return i.setAttribute("type", "table"), e.appendChild(i), i;
    }, SVGProLevelsFilter.prototype.getTableValue = function(t, e, i, s, r) {
      for (var a, n, o = 0, h = 256, l = Math.min(t, e), p = Math.max(t, e), f = Array.call(null, { length: 256 }), c = 0, m = r - s, u = e - t; o <= 256; ) n = (a = o / 256) <= l ? u < 0 ? r : s : a >= p ? u < 0 ? s : r : s + m * Math.pow((a - t) / u, 1 / i), f[c] = n, c += 1, o += 256 / (h - 1);
      return f.join(" ");
    }, SVGProLevelsFilter.prototype.renderFrame = function(t) {
      if (t || this.filterManager._mdf) {
        var e, i = this.filterManager.effectElements;
        this.feFuncRComposed && (t || i[3].p._mdf || i[4].p._mdf || i[5].p._mdf || i[6].p._mdf || i[7].p._mdf) && (e = this.getTableValue(i[3].p.v, i[4].p.v, i[5].p.v, i[6].p.v, i[7].p.v), this.feFuncRComposed.setAttribute("tableValues", e), this.feFuncGComposed.setAttribute("tableValues", e), this.feFuncBComposed.setAttribute("tableValues", e)), this.feFuncR && (t || i[10].p._mdf || i[11].p._mdf || i[12].p._mdf || i[13].p._mdf || i[14].p._mdf) && (e = this.getTableValue(i[10].p.v, i[11].p.v, i[12].p.v, i[13].p.v, i[14].p.v), this.feFuncR.setAttribute("tableValues", e)), this.feFuncG && (t || i[17].p._mdf || i[18].p._mdf || i[19].p._mdf || i[20].p._mdf || i[21].p._mdf) && (e = this.getTableValue(i[17].p.v, i[18].p.v, i[19].p.v, i[20].p.v, i[21].p.v), this.feFuncG.setAttribute("tableValues", e)), this.feFuncB && (t || i[24].p._mdf || i[25].p._mdf || i[26].p._mdf || i[27].p._mdf || i[28].p._mdf) && (e = this.getTableValue(i[24].p.v, i[25].p.v, i[26].p.v, i[27].p.v, i[28].p.v), this.feFuncB.setAttribute("tableValues", e)), this.feFuncA && (t || i[31].p._mdf || i[32].p._mdf || i[33].p._mdf || i[34].p._mdf || i[35].p._mdf) && (e = this.getTableValue(i[31].p.v, i[32].p.v, i[33].p.v, i[34].p.v, i[35].p.v), this.feFuncA.setAttribute("tableValues", e));
      }
    }, extendPrototype([SVGComposableEffect], SVGDropShadowEffect), SVGDropShadowEffect.prototype.renderFrame = function(t) {
      if (t || this.filterManager._mdf) {
        if ((t || this.filterManager.effectElements[4].p._mdf) && this.feGaussianBlur.setAttribute("stdDeviation", this.filterManager.effectElements[4].p.v / 4), t || this.filterManager.effectElements[0].p._mdf) {
          var e = this.filterManager.effectElements[0].p.v;
          this.feFlood.setAttribute("flood-color", rgbToHex(Math.round(255 * e[0]), Math.round(255 * e[1]), Math.round(255 * e[2])));
        }
        if ((t || this.filterManager.effectElements[1].p._mdf) && this.feFlood.setAttribute("flood-opacity", this.filterManager.effectElements[1].p.v / 255), t || this.filterManager.effectElements[2].p._mdf || this.filterManager.effectElements[3].p._mdf) {
          var i = this.filterManager.effectElements[3].p.v, s = (this.filterManager.effectElements[2].p.v - 90) * degToRads, r = i * Math.cos(s), a = i * Math.sin(s);
          this.feOffset.setAttribute("dx", r), this.feOffset.setAttribute("dy", a);
        }
      }
    };
    var _svgMatteSymbols = [];
    function SVGMatte3Effect(t, e, i) {
      this.initialized = false, this.filterManager = e, this.filterElem = t, this.elem = i, i.matteElement = createNS("g"), i.matteElement.appendChild(i.layerElement), i.matteElement.appendChild(i.transformedElement), i.baseElement = i.matteElement;
    }
    function SVGGaussianBlurEffect(t, e, i, s) {
      t.setAttribute("x", "-100%"), t.setAttribute("y", "-100%"), t.setAttribute("width", "300%"), t.setAttribute("height", "300%"), this.filterManager = e;
      var r = createNS("feGaussianBlur");
      r.setAttribute("result", s), t.appendChild(r), this.feGaussianBlur = r;
    }
    function TransformEffect() {
    }
    function SVGTransformEffect(t, e) {
      this.init(e);
    }
    function CVTransformEffect(t) {
      this.init(t);
    }
    return SVGMatte3Effect.prototype.findSymbol = function(t) {
      for (var e = 0, i = _svgMatteSymbols.length; e < i; ) {
        if (_svgMatteSymbols[e] === t) return _svgMatteSymbols[e];
        e += 1;
      }
      return null;
    }, SVGMatte3Effect.prototype.replaceInParent = function(t, e) {
      var i, s = t.layerElement.parentNode;
      if (s) {
        for (var r = s.children, a = 0, n = r.length; a < n && r[a] !== t.layerElement; ) a += 1;
        a <= n - 2 && (i = r[a + 1]);
        var o = createNS("use");
        o.setAttribute("href", "#" + e), i ? s.insertBefore(o, i) : s.appendChild(o);
      }
    }, SVGMatte3Effect.prototype.setElementAsMask = function(t, e) {
      if (!this.findSymbol(e)) {
        var i = createElementID(), s = createNS("mask");
        s.setAttribute("id", e.layerId), s.setAttribute("mask-type", "alpha"), _svgMatteSymbols.push(e);
        var r = t.globalData.defs;
        r.appendChild(s);
        var a = createNS("symbol");
        a.setAttribute("id", i), this.replaceInParent(e, i), a.appendChild(e.layerElement), r.appendChild(a);
        var n = createNS("use");
        n.setAttribute("href", "#" + i), s.appendChild(n), e.data.hd = false, e.show();
      }
      t.setMatte(e.layerId);
    }, SVGMatte3Effect.prototype.initialize = function() {
      for (var t = this.filterManager.effectElements[0].p.v, e = this.elem.comp.elements, i = 0, s = e.length; i < s; ) e[i] && e[i].data.ind === t && this.setElementAsMask(this.elem, e[i]), i += 1;
      this.initialized = true;
    }, SVGMatte3Effect.prototype.renderFrame = function() {
      this.initialized || this.initialize();
    }, SVGGaussianBlurEffect.prototype.renderFrame = function(t) {
      if (t || this.filterManager._mdf) {
        var e = 0.3, i = this.filterManager.effectElements[0].p.v * e, s = this.filterManager.effectElements[1].p.v, r = 3 == s ? 0 : i, a = 2 == s ? 0 : i;
        this.feGaussianBlur.setAttribute("stdDeviation", r + " " + a);
        var n = 1 == this.filterManager.effectElements[2].p.v ? "wrap" : "duplicate";
        this.feGaussianBlur.setAttribute("edgeMode", n);
      }
    }, TransformEffect.prototype.init = function(t) {
      this.effectsManager = t, this.type = effectTypes.TRANSFORM_EFFECT, this.matrix = new Matrix(), this.opacity = -1, this._mdf = false, this._opMdf = false;
    }, TransformEffect.prototype.renderFrame = function(t) {
      if (this._opMdf = false, this._mdf = false, t || this.effectsManager._mdf) {
        var e = this.effectsManager.effectElements, i = e[0].p.v, s = e[1].p.v, r = 1 === e[2].p.v, a = e[3].p.v, n = r ? a : e[4].p.v, o = e[5].p.v, h = e[6].p.v, l = e[7].p.v;
        this.matrix.reset(), this.matrix.translate(-i[0], -i[1], i[2]), this.matrix.scale(0.01 * n, 0.01 * a, 1), this.matrix.rotate(-l * degToRads), this.matrix.skewFromAxis(-o * degToRads, (h + 90) * degToRads), this.matrix.translate(s[0], s[1], 0), this._mdf = true, this.opacity !== e[8].p.v && (this.opacity = e[8].p.v, this._opMdf = true);
      }
    }, extendPrototype([TransformEffect], SVGTransformEffect), extendPrototype([TransformEffect], CVTransformEffect), registerRenderer("canvas", CanvasRenderer), registerRenderer("html", HybridRenderer), registerRenderer("svg", SVGRenderer), ShapeModifiers.registerModifier("tm", TrimModifier), ShapeModifiers.registerModifier("pb", PuckerAndBloatModifier), ShapeModifiers.registerModifier("rp", RepeaterModifier), ShapeModifiers.registerModifier("rd", RoundCornersModifier), ShapeModifiers.registerModifier("zz", ZigZagModifier), ShapeModifiers.registerModifier("op", OffsetPathModifier), setExpressionsPlugin(Expressions), setExpressionInterfaces(getInterface), initialize$1(), initialize(), registerEffect$1(20, SVGTintFilter, true), registerEffect$1(21, SVGFillFilter, true), registerEffect$1(22, SVGStrokeEffect, false), registerEffect$1(23, SVGTritoneFilter, true), registerEffect$1(24, SVGProLevelsFilter, true), registerEffect$1(25, SVGDropShadowEffect, true), registerEffect$1(28, SVGMatte3Effect, false), registerEffect$1(29, SVGGaussianBlurEffect, true), registerEffect$1(35, SVGTransformEffect, false), registerEffect(35, CVTransformEffect), lottie;
  });
} }]);
